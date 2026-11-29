import fs from 'node:fs';
import path from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { DEFAULT_QUIZ_DOC_DIR } from '../db/connection.ts';
import { parseQuizMarkdown } from '../parser/markdownParser.ts';
import type {
  ParsedQuizDocument,
  SyncQuizResult,
  SyncReport,
} from '../types.ts';
import { toSlug } from '../utils/slug.ts';

export function ensureSubject(
  db: DatabaseSync,
  name: string,
  description = ''
): { id: number; slug: string; name: string; created: boolean } {
  const trimmedName = name.trim();
  const slug = toSlug(trimmedName);

  const existing = db
    .prepare('SELECT id, slug, name FROM subjects WHERE slug = ? OR name = ?')
    .get(slug, trimmedName) as { id: number; slug: string; name: string } | undefined;

  if (existing) {
    return { ...existing, created: false };
  }

  const maxSort = db
    .prepare('SELECT COALESCE(MAX(sort_order), 0) AS max_sort FROM subjects')
    .get() as { max_sort: number };

  const res = db
    .prepare(
      'INSERT INTO subjects (slug, name, description, sort_order) VALUES (?, ?, ?, ?)'
    )
    .run(slug, trimmedName, description, maxSort.max_sort + 1);

  return {
    id: Number(res.lastInsertRowid),
    slug,
    name: trimmedName,
    created: true,
  };
}

export function upsertParsedQuiz(
  db: DatabaseSync,
  subjectId: number,
  parsed: ParsedQuizDocument,
  sourcePath: string
): {
  quizId: number;
  status: 'created' | 'updated' | 'unchanged';
} {
  const existingQuiz = db
    .prepare(
      'SELECT id, content_hash FROM quizzes WHERE subject_id = ? AND slug = ?'
    )
    .get(subjectId, parsed.slug) as
    | { id: number; content_hash: string }
    | undefined;

  if (existingQuiz && existingQuiz.content_hash === parsed.contentHash) {
    return { quizId: existingQuiz.id, status: 'unchanged' };
  }

  db.exec('BEGIN IMMEDIATE');
  try {
    let quizId: number;
    let status: 'created' | 'updated';

    if (existingQuiz) {
      quizId = existingQuiz.id;
      status = 'updated';
      db.prepare(
        `UPDATE quizzes
         SET title = ?, source_path = ?, content_hash = ?, exam_question_count = ?, time_limit_sec = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(
        parsed.title,
        sourcePath,
        parsed.contentHash,
        parsed.examQuestionCount,
        parsed.timeLimitSec,
        quizId
      );
    } else {
      status = 'created';
      const ins = db
        .prepare(
          `INSERT INTO quizzes (subject_id, slug, title, source_path, content_hash, exam_question_count, time_limit_sec)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          subjectId,
          parsed.slug,
          parsed.title,
          sourcePath,
          parsed.contentHash,
          parsed.examQuestionCount,
          parsed.timeLimitSec
        );
      quizId = Number(ins.lastInsertRowid);
    }

    // Upsert chapters
    const chapterIdByIndex = new Map<number, number>();
    const upsertChapterStmt = db.prepare(
      `INSERT INTO chapters (quiz_id, chapter_index, title)
       VALUES (?, ?, ?)
       ON CONFLICT(quiz_id, chapter_index) DO UPDATE SET title = excluded.title
       RETURNING id`
    );

    for (const ch of parsed.chapters) {
      const row = upsertChapterStmt.get(quizId, ch.chapterIndex, ch.title) as {
        id: number;
      };
      chapterIdByIndex.set(ch.chapterIndex, row.id);
    }

    // Soft-deactivate old questions first, then upsert active ones preserving question IDs
    db.prepare('UPDATE questions SET is_active = 0 WHERE quiz_id = ?').run(
      quizId
    );

    const upsertQuestionStmt = db.prepare(
      `INSERT INTO questions (
        quiz_id, chapter_id, num, question_type, stem_md,
        options_json, correct_option_ids_json, ref_md,
        natural_key, content_hash, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
      ON CONFLICT(quiz_id, natural_key) DO UPDATE SET
        chapter_id = excluded.chapter_id,
        num = excluded.num,
        question_type = excluded.question_type,
        stem_md = excluded.stem_md,
        options_json = excluded.options_json,
        correct_option_ids_json = excluded.correct_option_ids_json,
        ref_md = excluded.ref_md,
        content_hash = excluded.content_hash,
        is_active = 1`
    );

    for (const q of parsed.questions) {
      const chapterId = chapterIdByIndex.get(q.chapterIndex);
      if (!chapterId) continue;
      upsertQuestionStmt.run(
        quizId,
        chapterId,
        q.num,
        q.questionType,
        q.stemMd,
        JSON.stringify(q.options),
        JSON.stringify(q.correctOptionIds),
        q.refMd,
        q.naturalKey,
        q.contentHash
      );
    }

    db.exec('COMMIT');
    return { quizId, status };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function syncQuizDocDirectory(
  db: DatabaseSync,
  quizDocDir: string = DEFAULT_QUIZ_DOC_DIR
): SyncReport {
  const report: SyncReport = {
    subjectsCreated: 0,
    subjectsTotal: 0,
    quizzesProcessed: 0,
    quizzesCreated: 0,
    quizzesUpdated: 0,
    quizzesUnchanged: 0,
    quizzesFailed: 0,
    questionsTotal: 0,
    details: [],
  };

  if (!fs.existsSync(quizDocDir)) {
    return report;
  }

  const entries = fs
    .readdirSync(quizDocDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name, 'vi'));

  for (const dirEntry of entries) {
    const subjectName = dirEntry.name;
    const subj = ensureSubject(db, subjectName);
    if (subj.created) report.subjectsCreated += 1;
    report.subjectsTotal += 1;

    const subjectDir = path.join(quizDocDir, subjectName);
    const mdFiles = fs
      .readdirSync(subjectDir, { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.toLowerCase().endsWith('.md'))
      .sort((a, b) => a.name.localeCompare(b.name, 'vi'));

    for (const mdFile of mdFiles) {
      report.quizzesProcessed += 1;
      const fullPath = path.join(subjectDir, mdFile.name);
      const rawContent = fs.readFileSync(fullPath, 'utf8');
      const parsed = parseQuizMarkdown(rawContent, { filename: mdFile.name });

      const errorIssues = parsed.issues.filter((i) => i.level === 'error');
      const warningIssues = parsed.issues.filter((i) => i.level === 'warning');

      if (errorIssues.length > 0) {
        report.quizzesFailed += 1;
        report.details.push({
          subjectName,
          quizSlug: parsed.slug,
          title: parsed.title,
          status: 'error',
          totalQuestions: parsed.questions.length,
          errors: errorIssues.length,
          warnings: warningIssues.length,
          message: errorIssues.map((e) => e.message).slice(0, 3).join('; '),
        });
        continue;
      }

      const relSource = path.relative(path.dirname(quizDocDir), fullPath);
      const res = upsertParsedQuiz(db, subj.id, parsed, relSource);

      if (res.status === 'created') report.quizzesCreated += 1;
      else if (res.status === 'updated') report.quizzesUpdated += 1;
      else report.quizzesUnchanged += 1;

      const detail: SyncQuizResult = {
        subjectName,
        quizSlug: parsed.slug,
        title: parsed.title,
        status: res.status,
        totalQuestions: parsed.questions.length,
        errors: 0,
        warnings: warningIssues.length,
      };
      report.details.push(detail);
    }
  }

  const countRow = db
    .prepare('SELECT COUNT(*) AS cnt FROM questions WHERE is_active = 1')
    .get() as { cnt: number };
  report.questionsTotal = countRow.cnt;

  return report;
}
