import type { DatabaseSync } from 'node:sqlite';
import {
  LICH_SU_DANG_CATEGORIES,
  LICH_SU_DANG_COMPARISONS,
  LICH_SU_DANG_CONGRESSES,
  LICH_SU_DANG_ERAS,
  LICH_SU_DANG_MILESTONES,
  TIMELINE_SUPPORTED_SUBJECT_SLUG,
} from '../data/lichSuDangTimeline.ts';
import type {
  QuizOption,
  SubjectTimelinePayload,
  TimelineMilestoneView,
} from '../types.ts';
import { HttpError } from './sessionService.ts';

function compilePatterns(patterns: string[]): RegExp[] {
  const compiled: RegExp[] = [];
  for (const pat of patterns) {
    if (!pat) continue;
    try {
      compiled.push(new RegExp(pat, 'i'));
    } catch {
      // Ignore malformed pattern rather than failing the endpoint
    }
  }
  return compiled;
}

export function getSubjectTimeline(
  db: DatabaseSync,
  subjectSlug: string
): SubjectTimelinePayload {
  if (subjectSlug !== TIMELINE_SUPPORTED_SUBJECT_SLUG) {
    throw new HttpError(
      404,
      'Tính năng Timeline hiện chỉ hỗ trợ riêng cho môn Lịch sử Đảng.'
    );
  }

  const subject = db
    .prepare('SELECT id, slug, name FROM subjects WHERE slug = ?')
    .get(subjectSlug) as
    | { id: number; slug: string; name: string }
    | undefined;

  if (!subject) {
    throw new HttpError(404, `Không tìm thấy môn học "${subjectSlug}".`);
  }

  const questionRows = db
    .prepare(
      `SELECT q.id, q.stem_md AS stemMd, q.options_json AS optionsJson, q.ref_md AS refMd
       FROM questions q
       JOIN quizzes qz ON qz.id = q.quiz_id
       WHERE qz.subject_id = ? AND q.is_active = 1
       ORDER BY q.id ASC`
    )
    .all(subject.id) as Array<{
    id: number;
    stemMd: string;
    optionsJson: string;
    refMd: string;
  }>;

  const searchableQuestions = questionRows.map((row) => {
    let optionsText = '';
    try {
      const opts = JSON.parse(row.optionsJson) as QuizOption[];
      optionsText = opts.map((o) => o.textMd).join(' ');
    } catch {
      optionsText = '';
    }
    return {
      id: row.id,
      text: `${row.stemMd} ${optionsText} ${row.refMd || ''}`.replace(
        /\s+/g,
        ' '
      ),
    };
  });

  const milestones: TimelineMilestoneView[] = LICH_SU_DANG_MILESTONES.map(
    (seed) => {
      const regexes = compilePatterns(seed.quizMatchPatterns);
      const relatedIds: number[] = [];

      if (regexes.length > 0) {
        for (const q of searchableQuestions) {
          if (regexes.some((rx) => rx.test(q.text))) {
            relatedIds.push(q.id);
          }
        }
      }

      const { quizMatchPatterns: _omit, ...rest } = seed;
      return {
        ...rest,
        relatedQuestionIds: relatedIds,
        relatedQuestionCount: relatedIds.length,
      };
    }
  );

  return {
    subject: {
      slug: subject.slug,
      name: subject.name,
      totalQuestions: questionRows.length,
    },
    eras: LICH_SU_DANG_ERAS,
    categories: LICH_SU_DANG_CATEGORIES,
    milestones,
    congresses: LICH_SU_DANG_CONGRESSES,
    comparisons: LICH_SU_DANG_COMPARISONS,
  };
}
