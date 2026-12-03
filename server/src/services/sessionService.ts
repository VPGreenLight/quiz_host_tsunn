import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import {
  deleteUserCheckins,
  evaluateMorningCheckin,
  getSessionCheckinFlag,
  recordSessionCheckin,
} from './checkinService.ts';
import type {
  QuizMode,
  QuizOption,
  SessionChapterSummary,
  SessionView,
  SessionViewQuestion,
  WrongReviewScope,
} from '../types.ts';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function sameIdSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setA = new Set(a);
  if (setA.size !== b.length) return false;
  return b.every((item) => setA.has(item));
}

export class HttpError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function listSubjects(db: DatabaseSync, userId: number) {
  const subjects = db
    .prepare(
      `SELECT
         s.id,
         s.slug,
         s.name,
         s.description,
         s.sort_order AS sortOrder,
         COUNT(DISTINCT qz.id) AS quizCount,
         COUNT(DISTINCT CASE WHEN qu.is_active = 1 THEN qu.id END) AS questionCount,
         COUNT(DISTINCT CASE WHEN qu.is_active = 1 AND st.last_is_correct = 0 AND st.attempts > 0 THEN qu.id END) AS wrongQuestionCount,
         COUNT(DISTINCT CASE WHEN qu.is_active = 1 AND st.attempts > 0 THEN qu.id END) AS attemptedQuestionCount
       FROM subjects s
       LEFT JOIN quizzes qz ON qz.subject_id = s.id
       LEFT JOIN questions qu ON qu.quiz_id = qz.id
       LEFT JOIN user_question_stats st ON st.question_id = qu.id AND st.user_id = ?
       GROUP BY s.id
       ORDER BY s.sort_order ASC, s.name ASC`
    )
    .all(userId);

  return subjects;
}

export function listQuizzesBySubject(
  db: DatabaseSync,
  subjectSlug: string,
  userId: number
) {
  const subject = db
    .prepare(
      'SELECT id, slug, name, description, sort_order AS sortOrder FROM subjects WHERE slug = ?'
    )
    .get(subjectSlug) as
    | {
        id: number;
        slug: string;
        name: string;
        description: string;
        sortOrder: number;
      }
    | undefined;

  if (!subject) {
    throw new HttpError(404, `Không tìm thấy môn học "${subjectSlug}".`);
  }

  const quizzes = db
    .prepare(
      `SELECT
         qz.id,
         qz.slug,
         qz.title,
         qz.exam_question_count AS examQuestionCount,
         qz.time_limit_sec AS timeLimitSec,
         qz.updated_at AS updatedAt,
         COUNT(DISTINCT CASE WHEN qu.is_active = 1 THEN qu.id END) AS totalQuestions,
         COUNT(DISTINCT CASE WHEN qu.is_active = 1 AND st.attempts > 0 THEN qu.id END) AS attemptedCount,
         COUNT(DISTINCT CASE WHEN qu.is_active = 1 AND st.last_is_correct = 0 AND st.attempts > 0 THEN qu.id END) AS wrongCount,
         COUNT(DISTINCT CASE WHEN qu.is_active = 1 AND st.wrong_count > 0 THEN qu.id END) AS everWrongCount
       FROM quizzes qz
       LEFT JOIN questions qu ON qu.quiz_id = qz.id
       LEFT JOIN user_question_stats st ON st.question_id = qu.id AND st.user_id = ?
       WHERE qz.subject_id = ?
       GROUP BY qz.id
       ORDER BY qz.id ASC`
    )
    .all(userId, subject.id) as Array<{
    id: number;
    slug: string;
    title: string;
    examQuestionCount: number;
    timeLimitSec: number;
    updatedAt: string;
    totalQuestions: number;
    attemptedCount: number;
    wrongCount: number;
    everWrongCount: number;
  }>;

  const chaptersStmt = db.prepare(
    `SELECT
       c.id,
       c.chapter_index AS chapterIndex,
       c.title,
       COUNT(CASE WHEN q.is_active = 1 THEN 1 END) AS questionCount
     FROM chapters c
     LEFT JOIN questions q ON q.chapter_id = c.id
     WHERE c.quiz_id = ?
     GROUP BY c.id
     HAVING questionCount > 0
     ORDER BY c.chapter_index ASC`
  );

  const enrichedQuizzes = quizzes.map((qz) => ({
    ...qz,
    chapters: chaptersStmt.all(qz.id),
  }));

  return { subject, quizzes: enrichedQuizzes };
}

export function listWrongQuestionsBySubject(
  db: DatabaseSync,
  subjectSlug: string,
  userId: number
) {
  const subject = db
    .prepare('SELECT id, slug, name FROM subjects WHERE slug = ?')
    .get(subjectSlug) as { id: number; slug: string; name: string } | undefined;

  if (!subject) {
    throw new HttpError(404, `Không tìm thấy môn học "${subjectSlug}".`);
  }

  const rows = db
    .prepare(
      `SELECT
         qu.id AS questionId,
         qu.num,
         qu.stem_md AS stemMd,
         qz.id AS quizId,
         qz.title AS quizTitle,
         ch.title AS chapterTitle,
         st.wrong_count AS wrongCount,
         st.attempts,
         st.updated_at AS lastAttemptAt
       FROM user_question_stats st
       JOIN questions qu ON qu.id = st.question_id
       JOIN quizzes qz ON qz.id = qu.quiz_id
       JOIN chapters ch ON ch.id = qu.chapter_id
       WHERE st.user_id = ?
         AND qz.subject_id = ?
         AND qu.is_active = 1
         AND st.last_is_correct = 0
         AND st.attempts > 0
       ORDER BY st.wrong_count DESC, st.updated_at DESC`
    )
    .all(userId, subject.id);

  return { subject, questions: rows };
}

export function listRecentSessions(db: DatabaseSync, userId: number, limit = 15) {
  const rows = db
    .prepare(
      `SELECT
         qs.id,
         qs.mode,
         qs.started_at AS startedAt,
         qs.expires_at AS expiresAt,
         qs.submitted_at AS submittedAt,
         qs.score,
         qs.total_questions AS totalQuestions,
         s.slug AS subjectSlug,
         s.name AS subjectName,
         COALESCE(
           qz.title,
           CASE
             WHEN qs.mode = 'wrong_review' THEN 'Ôn tập câu sai toàn môn'
             ELSE 'Ôn tập theo mốc Timeline'
           END
         ) AS quizTitle,
         (SELECT COUNT(*) FROM session_answers sa WHERE sa.session_id = qs.id) AS answeredCount
       FROM quiz_sessions qs
       JOIN subjects s ON s.id = qs.subject_id
       LEFT JOIN quizzes qz ON qz.id = qs.quiz_id
       WHERE qs.user_id = ?
       ORDER BY qs.started_at DESC
       LIMIT ?`
    )
    .all(userId, limit) as Array<{
    id: string;
    mode: QuizMode;
    startedAt: string;
    expiresAt: string | null;
    submittedAt: string | null;
    score: number | null;
    totalQuestions: number;
    subjectSlug: string;
    subjectName: string;
    quizTitle: string;
    answeredCount: number;
  }>;

  return rows.map((row) => ({
    ...row,
    checkin: evaluateMorningCheckin(row.startedAt),
  }));
}

export interface CreateSessionInput {
  quizId?: number;
  subjectSlug?: string;
  chapterIds?: number[];
  questionIds?: number[];
  mode: QuizMode;
  wrongScope?: WrongReviewScope;
  fromQuestion?: number;
  toQuestion?: number;
  limit?: number;
  shuffleQuestions?: boolean;
  shuffleOptions?: boolean;
  timeLimitSec?: number | null;
  startedAt?: Date;
}

export function createSession(
  db: DatabaseSync,
  userId: number,
  input: CreateSessionInput
): SessionView {
  const mode = input.mode;
  let subjectId: number;
  let quizId: number | null = input.quizId ?? null;
  let defaultTimeLimitSec = 0;

  if (quizId !== null) {
    const quizRow = db
      .prepare('SELECT id, subject_id, time_limit_sec FROM quizzes WHERE id = ?')
      .get(quizId) as
      | { id: number; subject_id: number; time_limit_sec: number }
      | undefined;
    if (!quizRow) {
      throw new HttpError(404, 'Không tìm thấy bộ đề.');
    }
    subjectId = quizRow.subject_id;
    defaultTimeLimitSec = quizRow.time_limit_sec;
  } else if (input.subjectSlug) {
    const subjRow = db
      .prepare('SELECT id FROM subjects WHERE slug = ?')
      .get(input.subjectSlug) as { id: number } | undefined;
    if (!subjRow) {
      throw new HttpError(404, `Không tìm thấy môn học "${input.subjectSlug}".`);
    }
    subjectId = subjRow.id;
  } else {
    throw new HttpError(400, 'Cần truyền quizId hoặc subjectSlug.');
  }

  let candidateQuestions: Array<{
    id: number;
    options_json: string;
  }> = [];

  if (input.questionIds && input.questionIds.length > 0) {
    const placeholders = input.questionIds.map(() => '?').join(',');
    candidateQuestions = db
      .prepare(
        `SELECT q.id, q.options_json
         FROM questions q
         JOIN quizzes qz ON qz.id = q.quiz_id
         WHERE q.id IN (${placeholders})
           AND q.is_active = 1
           AND qz.subject_id = ?
         ORDER BY q.id ASC`
      )
      .all(...input.questionIds, subjectId) as Array<{
      id: number;
      options_json: string;
    }>;
  } else if (mode === 'wrong_review') {
    const params: Array<number> = [userId, subjectId];
    let quizFilterSql = '';
    if (quizId !== null) {
      quizFilterSql = 'AND q.quiz_id = ?';
      params.push(quizId);
    }
    let chapterFilterSql = '';
    if (input.chapterIds && input.chapterIds.length > 0) {
      const placeholders = input.chapterIds.map(() => '?').join(',');
      chapterFilterSql = `AND q.chapter_id IN (${placeholders})`;
      params.push(...input.chapterIds);
    }
    const wrongCondition =
      input.wrongScope === 'all_history'
        ? 'AND st.wrong_count > 0'
        : 'AND st.last_is_correct = 0 AND st.attempts > 0';

    candidateQuestions = db
      .prepare(
        `SELECT q.id, q.options_json
         FROM user_question_stats st
         JOIN questions q ON q.id = st.question_id
         JOIN quizzes qz ON qz.id = q.quiz_id
         JOIN chapters c ON c.id = q.chapter_id
         WHERE st.user_id = ?
           AND qz.subject_id = ?
           ${quizFilterSql}
           ${chapterFilterSql}
           AND q.is_active = 1
           ${wrongCondition}
         ORDER BY st.wrong_count DESC, c.chapter_index ASC, q.num ASC, q.id ASC`
      )
      .all(...params) as Array<{ id: number; options_json: string }>;
  } else {
    if (quizId === null) {
      throw new HttpError(400, 'Chế độ này yêu cầu chọn một bộ đề cụ thể.');
    }
    const params: Array<number> = [quizId];
    let chapterSql = '';
    if (input.chapterIds && input.chapterIds.length > 0) {
      const placeholders = input.chapterIds.map(() => '?').join(',');
      chapterSql = `AND q.chapter_id IN (${placeholders})`;
      params.push(...input.chapterIds);
    }
    candidateQuestions = db
      .prepare(
        `SELECT q.id, q.options_json
         FROM questions q
         JOIN chapters c ON c.id = q.chapter_id
         WHERE q.quiz_id = ?
           AND q.is_active = 1
           ${chapterSql}
         ORDER BY c.chapter_index ASC, q.num ASC, q.id ASC`
      )
      .all(...params) as Array<{ id: number; options_json: string }>;
  }

  if (candidateQuestions.length === 0) {
    throw new HttpError(
      400,
      mode === 'wrong_review'
        ? input.wrongScope === 'all_history'
          ? 'Bạn chưa có câu hỏi nào từng làm sai trong phạm vi đã chọn để ôn lại.'
          : 'Hiện chưa có câu hỏi nào đang sai trong phạm vi đã chọn (bạn có thể chọn "Tổng hợp tất cả câu từng sai" hoặc làm thêm câu hỏi trước).'
        : 'Không có câu hỏi phù hợp trong bộ lọc đã chọn.'
    );
  }

  let rangedCandidates = candidateQuestions;
  if (
    !input.questionIds?.length &&
    mode !== 'wrong_review' &&
    (input.fromQuestion !== undefined || input.toQuestion !== undefined)
  ) {
    const total = candidateQuestions.length;
    const fromIdx = Math.max(
      1,
      Math.min(total, Number(input.fromQuestion) || 1)
    );
    const toIdx = Math.max(
      fromIdx,
      Math.min(total, Number(input.toQuestion) || total)
    );
    rangedCandidates = candidateQuestions.slice(fromIdx - 1, toIdx);
  }

  const shouldShuffleQuestions =
    Boolean(input.shuffleQuestions) || mode === 'random';
  let selected = shouldShuffleQuestions
    ? shuffleArray(rangedCandidates)
    : [...rangedCandidates];

  if (input.limit && input.limit > 0 && input.limit < selected.length) {
    selected = selected.slice(0, input.limit);
  }

  const shouldShuffleOptions = Boolean(input.shuffleOptions);
  const questionOrder = selected.map((q) => q.id);
  const optionOrders: Record<string, string[]> = {};

  for (const q of selected) {
    const opts = JSON.parse(q.options_json) as QuizOption[];
    const ids = opts.map((o) => o.id);
    optionOrders[String(q.id)] = shouldShuffleOptions ? shuffleArray(ids) : ids;
  }

  const sessionId = crypto.randomUUID();
  const now = input.startedAt ?? new Date();
  const startedAt = now.toISOString();

  let expiresAt: string | null = null;
  const effectiveTimeSec =
    input.timeLimitSec !== undefined
      ? input.timeLimitSec
      : mode === 'exam' || mode === 'random'
        ? defaultTimeLimitSec
        : null;

  if (effectiveTimeSec && effectiveTimeSec > 0) {
    expiresAt = new Date(now.getTime() + effectiveTimeSec * 1000).toISOString();
  }

  db.prepare(
    `INSERT INTO quiz_sessions (
       id, user_id, subject_id, quiz_id, mode, shuffle_options,
       question_order_json, option_orders_json, started_at, expires_at,
       submitted_at, score, total_questions
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, NULL, ?)`
  ).run(
    sessionId,
    userId,
    subjectId,
    quizId,
    mode,
    shouldShuffleOptions ? 1 : 0,
    JSON.stringify(questionOrder),
    JSON.stringify(optionOrders),
    startedAt,
    expiresAt,
    questionOrder.length
  );

  recordSessionCheckin(db, {
    userId,
    sessionId,
    subjectId,
    quizId,
    mode,
    startedAt: now,
  });

  return getSessionView(db, sessionId, userId);
}

function finalizeExpiredSessionIfNeeded(
  db: DatabaseSync,
  sessionRow: {
    id: string;
    expires_at: string | null;
    submitted_at: string | null;
  },
  userId: number
): boolean {
  if (sessionRow.submitted_at !== null || !sessionRow.expires_at) {
    return false;
  }
  if (Date.now() <= Date.parse(sessionRow.expires_at)) {
    return false;
  }
  performSubmit(db, sessionRow.id, userId, true);
  return true;
}

export function getSessionView(
  db: DatabaseSync,
  sessionId: string,
  userId: number
): SessionView {
  let session = db
    .prepare(
      `SELECT
         qs.*,
         s.slug AS subject_slug,
         s.name AS subject_name,
         COALESCE(
           qz.title,
           CASE
             WHEN qs.mode = 'wrong_review' THEN 'Ôn tập câu sai: ' || s.name
             ELSE 'Ôn tập theo mốc Timeline: ' || s.name
           END
         ) AS quiz_title
       FROM quiz_sessions qs
       JOIN subjects s ON s.id = qs.subject_id
       LEFT JOIN quizzes qz ON qz.id = qs.quiz_id
       WHERE qs.id = ?`
    )
    .get(sessionId) as
    | {
        id: string;
        user_id: number;
        subject_id: number;
        quiz_id: number | null;
        mode: QuizMode;
        shuffle_options: number;
        question_order_json: string;
        option_orders_json: string;
        started_at: string;
        expires_at: string | null;
        submitted_at: string | null;
        score: number | null;
        total_questions: number;
        subject_slug: string;
        subject_name: string;
        quiz_title: string;
      }
    | undefined;

  if (!session) {
    throw new HttpError(404, 'Không tìm thấy phiên làm bài.');
  }
  if (session.user_id !== userId) {
    throw new HttpError(403, 'Bạn không có quyền truy cập phiên làm bài này.');
  }

  const autoSubmitted = finalizeExpiredSessionIfNeeded(db, session, userId);
  if (autoSubmitted) {
    session = db
      .prepare(
        `SELECT
           qs.*,
           s.slug AS subject_slug,
           s.name AS subject_name,
           COALESCE(
           qz.title,
           CASE
             WHEN qs.mode = 'wrong_review' THEN 'Ôn tập câu sai: ' || s.name
             ELSE 'Ôn tập theo mốc Timeline: ' || s.name
           END
         ) AS quiz_title
         FROM quiz_sessions qs
         JOIN subjects s ON s.id = qs.subject_id
         LEFT JOIN quizzes qz ON qz.id = qs.quiz_id
         WHERE qs.id = ?`
      )
      .get(sessionId) as typeof session;
  }

  const questionOrder = JSON.parse(session.question_order_json) as number[];
  const optionOrders = JSON.parse(session.option_orders_json) as Record<
    string,
    string[]
  >;

  const answersRows = db
    .prepare(
      'SELECT question_id, selected_option_ids_json, is_correct FROM session_answers WHERE session_id = ?'
    )
    .all(sessionId) as Array<{
    question_id: number;
    selected_option_ids_json: string;
    is_correct: number | null;
  }>;

  const answerMap = new Map<
    number,
    { selectedIds: string[]; isCorrect: boolean | null }
  >();
  for (const row of answersRows) {
    answerMap.set(row.question_id, {
      selectedIds: JSON.parse(row.selected_option_ids_json) as string[],
      isCorrect: row.is_correct === null ? null : row.is_correct === 1,
    });
  }

  const placeholders = questionOrder.map(() => '?').join(',');
  const qRows = db
    .prepare(
      `SELECT
         q.id, q.num, q.chapter_id, q.question_type, q.stem_md,
         q.options_json, q.correct_option_ids_json, q.ref_md,
         c.title AS chapter_title
       FROM questions q
       JOIN chapters c ON c.id = q.chapter_id
       WHERE q.id IN (${placeholders})`
    )
    .all(...questionOrder) as Array<{
    id: number;
    num: number;
    chapter_id: number;
    question_type: 'single' | 'multiple';
    stem_md: string;
    options_json: string;
    correct_option_ids_json: string;
    ref_md: string;
    chapter_title: string;
  }>;

  const qById = new Map(qRows.map((r) => [r.id, r]));
  const isExamHidden =
    (session.mode === 'exam' || session.mode === 'random') &&
    session.submitted_at === null;
  const isPracticeLike =
    session.mode === 'practice' ||
    session.mode === 'practice_reveal' ||
    session.mode === 'wrong_review';

  const displayLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const chapterSummaryMap = new Map<number, SessionChapterSummary>();

  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;

  const viewQuestions: SessionViewQuestion[] = [];

  questionOrder.forEach((qid, idx) => {
    const q = qById.get(qid);
    if (!q) return;

    const rawOptions = JSON.parse(q.options_json) as QuizOption[];
    const optById = new Map(rawOptions.map((o) => [o.id, o]));
    const orderedIds =
      optionOrders[String(q.id)] ?? rawOptions.map((o) => o.id);

    const mappedOptions = orderedIds
      .map((optId, optIdx) => {
        const opt = optById.get(optId);
        if (!opt) return null;
        return {
          displayKey: displayLabels[optIdx] || String(optIdx + 1),
          optionId: opt.id,
          textMd: opt.textMd,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const ansEntry = answerMap.get(q.id);
    const pickedOptionIds = ansEntry?.selectedIds ?? [];
    if (pickedOptionIds.length > 0) {
      answeredCount += 1;
    }

    let summary = chapterSummaryMap.get(q.chapter_id);
    if (!summary) {
      summary = {
        chapterId: q.chapter_id,
        chapterTitle: q.chapter_title,
        total: 0,
        answered: 0,
        correct: 0,
        wrong: 0,
      };
      chapterSummaryMap.set(q.chapter_id, summary);
    }
    summary.total += 1;
    if (pickedOptionIds.length > 0) summary.answered += 1;

    const item: SessionViewQuestion = {
      index: idx + 1,
      questionId: q.id,
      num: q.num,
      chapterId: q.chapter_id,
      chapterTitle: q.chapter_title,
      questionType: q.question_type,
      stemMd: q.stem_md,
      options: mappedOptions,
      pickedOptionIds,
    };

    if ((session.submitted_at !== null || isPracticeLike) && !isExamHidden) {
      const correctIds = JSON.parse(q.correct_option_ids_json) as string[];
      item.correctOptionIds = correctIds;
      item.refMd = q.ref_md;
      if (pickedOptionIds.length > 0) {
        const isOk = sameIdSet(pickedOptionIds, correctIds);
        item.isCorrect = isOk;
        if (isOk) {
          correctCount += 1;
          summary.correct += 1;
        } else {
          wrongCount += 1;
          summary.wrong += 1;
        }
      } else {
        item.isCorrect = null;
      }
    }

    viewQuestions.push(item);
  });

  const isExpired = Boolean(
    session.expires_at && Date.now() > Date.parse(session.expires_at)
  );
  const showTotals = session.submitted_at !== null || isPracticeLike;
  const checkin = evaluateMorningCheckin(session.started_at);
  const isFirstOfDay = getSessionCheckinFlag(db, session.id);
  if (isFirstOfDay !== undefined) {
    checkin.isFirstOfDay = isFirstOfDay;
  }

  return {
    id: session.id,
    quizId: session.quiz_id ?? 0,
    quizTitle: session.quiz_title,
    subjectSlug: session.subject_slug,
    subjectName: session.subject_name,
    mode: session.mode,
    shuffleOptions: session.shuffle_options === 1,
    startedAt: session.started_at,
    expiresAt: session.expires_at,
    submittedAt: session.submitted_at,
    serverTime: new Date().toISOString(),
    totalQuestions: viewQuestions.length,
    answeredCount,
    correctCount: showTotals ? correctCount : null,
    wrongCount: showTotals ? wrongCount : null,
    score: session.score,
    isExpired,
    checkin,
    chapters: Array.from(chapterSummaryMap.values()),
    questions: viewQuestions,
  };
}

function upsertQuestionStat(
  db: DatabaseSync,
  userId: number,
  questionId: number,
  isCorrect: boolean
): void {
  db.prepare(
    `INSERT INTO user_question_stats (user_id, question_id, attempts, wrong_count, last_is_correct, updated_at)
     VALUES (?, ?, 1, ?, ?, datetime('now'))
     ON CONFLICT(user_id, question_id) DO UPDATE SET
       attempts = user_question_stats.attempts + 1,
       wrong_count = user_question_stats.wrong_count + excluded.wrong_count,
       last_is_correct = excluded.last_is_correct,
       updated_at = datetime('now')`
  ).run(userId, questionId, isCorrect ? 0 : 1, isCorrect ? 1 : 0);
}

export function submitAnswer(
  db: DatabaseSync,
  sessionId: string,
  userId: number,
  questionId: number,
  selectedOptionIds: string[]
) {
  const session = db
    .prepare(
      'SELECT id, user_id, mode, question_order_json, expires_at, submitted_at FROM quiz_sessions WHERE id = ?'
    )
    .get(sessionId) as
    | {
        id: string;
        user_id: number;
        mode: QuizMode;
        question_order_json: string;
        expires_at: string | null;
        submitted_at: string | null;
      }
    | undefined;

  if (!session) {
    throw new HttpError(404, 'Không tìm thấy phiên làm bài.');
  }
  if (session.user_id !== userId) {
    throw new HttpError(403, 'Bạn không có quyền thao tác phiên này.');
  }
  if (session.submitted_at !== null) {
    throw new HttpError(409, 'Phiên làm bài đã được nộp.');
  }
  if (
    session.expires_at &&
    Date.now() > Date.parse(session.expires_at) + 5000
  ) {
    performSubmit(db, sessionId, userId, true);
    throw new HttpError(409, 'Đã hết thời gian làm bài, hệ thống đã tự chốt bài.');
  }

  const allowedQuestionIds = JSON.parse(
    session.question_order_json
  ) as number[];
  if (!allowedQuestionIds.includes(questionId)) {
    throw new HttpError(400, 'Câu hỏi không thuộc phiên làm bài này.');
  }

  const question = db
    .prepare(
      'SELECT options_json, correct_option_ids_json, ref_md FROM questions WHERE id = ?'
    )
    .get(questionId) as
    | {
        options_json: string;
        correct_option_ids_json: string;
        ref_md: string;
      }
    | undefined;

  if (!question) {
    throw new HttpError(404, 'Không tìm thấy câu hỏi.');
  }

  const validOptionIds = new Set(
    (JSON.parse(question.options_json) as QuizOption[]).map((o) => o.id)
  );
  const uniqueSelected = Array.from(new Set(selectedOptionIds)).filter((id) =>
    validOptionIds.has(id)
  );

  if (uniqueSelected.length === 0) {
    throw new HttpError(400, 'Danh sách lựa chọn không hợp lệ.');
  }

  const correctIds = JSON.parse(question.correct_option_ids_json) as string[];
  const isCorrect = sameIdSet(uniqueSelected, correctIds);
  const nowIso = new Date().toISOString();

  db.prepare(
    `INSERT INTO session_answers (session_id, question_id, selected_option_ids_json, is_correct, answered_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(session_id, question_id) DO UPDATE SET
       selected_option_ids_json = excluded.selected_option_ids_json,
       is_correct = excluded.is_correct,
       answered_at = excluded.answered_at`
  ).run(
    sessionId,
    questionId,
    JSON.stringify(uniqueSelected),
    isCorrect ? 1 : 0,
    nowIso
  );

  if (
    session.mode === 'practice' ||
    session.mode === 'practice_reveal' ||
    session.mode === 'wrong_review'
  ) {
    upsertQuestionStat(db, userId, questionId, isCorrect);
    return {
      saved: true,
      questionId,
      pickedOptionIds: uniqueSelected,
      isCorrect,
      correctOptionIds: correctIds,
      refMd: question.ref_md,
    };
  }

  return {
    saved: true,
    questionId,
    pickedOptionIds: uniqueSelected,
  };
}

function performSubmit(
  db: DatabaseSync,
  sessionId: string,
  userId: number,
  useExpiryTimestamp = false
): void {
  const session = db
    .prepare(
      'SELECT id, user_id, mode, question_order_json, expires_at, submitted_at, total_questions FROM quiz_sessions WHERE id = ?'
    )
    .get(sessionId) as
    | {
        id: string;
        user_id: number;
        mode: QuizMode;
        question_order_json: string;
        expires_at: string | null;
        submitted_at: string | null;
        total_questions: number;
      }
    | undefined;

  if (!session) throw new HttpError(404, 'Không tìm thấy phiên làm bài.');
  if (session.user_id !== userId)
    throw new HttpError(403, 'Bạn không có quyền nộp phiên này.');
  if (session.submitted_at !== null) return;

  const questionOrder = JSON.parse(session.question_order_json) as number[];
  const placeholders = questionOrder.map(() => '?').join(',');

  const qRows = db
    .prepare(
      `SELECT id, correct_option_ids_json FROM questions WHERE id IN (${placeholders})`
    )
    .all(...questionOrder) as Array<{
    id: number;
    correct_option_ids_json: string;
  }>;
  const correctMap = new Map(
    qRows.map((r) => [r.id, JSON.parse(r.correct_option_ids_json) as string[]])
  );

  const ansRows = db
    .prepare(
      'SELECT question_id, selected_option_ids_json FROM session_answers WHERE session_id = ?'
    )
    .all(sessionId) as Array<{
    question_id: number;
    selected_option_ids_json: string;
  }>;

  let correctCount = 0;

  db.exec('BEGIN IMMEDIATE');
  try {
    const updateAnsStmt = db.prepare(
      'UPDATE session_answers SET is_correct = ? WHERE session_id = ? AND question_id = ?'
    );

    for (const ans of ansRows) {
      const selectedIds = JSON.parse(ans.selected_option_ids_json) as string[];
      const correctIds = correctMap.get(ans.question_id) ?? [];
      const isOk = sameIdSet(selectedIds, correctIds);
      if (isOk) correctCount += 1;

      updateAnsStmt.run(isOk ? 1 : 0, sessionId, ans.question_id);

      if (session.mode === 'exam' || session.mode === 'random') {
        upsertQuestionStat(db, userId, ans.question_id, isOk);
      }
    }

    const total = Math.max(1, session.total_questions);
    const score = Math.round((correctCount / total) * 1000) / 100;
    const submittedAt =
      useExpiryTimestamp && session.expires_at
        ? session.expires_at
        : new Date().toISOString();

    db.prepare(
      'UPDATE quiz_sessions SET submitted_at = ?, score = ? WHERE id = ?'
    ).run(submittedAt, score, sessionId);

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function submitSession(
  db: DatabaseSync,
  sessionId: string,
  userId: number
): SessionView {
  performSubmit(db, sessionId, userId, false);
  return getSessionView(db, sessionId, userId);
}

export function resetSession(
  db: DatabaseSync,
  sessionId: string,
  userId: number
): SessionView {
  const session = db
    .prepare(
      'SELECT id, user_id, started_at, expires_at FROM quiz_sessions WHERE id = ?'
    )
    .get(sessionId) as
    | {
        id: string;
        user_id: number;
        started_at: string;
        expires_at: string | null;
      }
    | undefined;

  if (!session) {
    throw new HttpError(404, 'Không tìm thấy phiên làm bài.');
  }
  if (session.user_id !== userId) {
    throw new HttpError(403, 'Bạn không có quyền đặt lại phiên này.');
  }

  const now = new Date();
  const nextStartedAt = now.toISOString();
  let nextExpiresAt: string | null = null;
  if (session.expires_at) {
    const durationMs = Math.max(
      0,
      Date.parse(session.expires_at) - Date.parse(session.started_at)
    );
    if (durationMs > 0) {
      nextExpiresAt = new Date(now.getTime() + durationMs).toISOString();
    }
  }

  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('DELETE FROM session_answers WHERE session_id = ?').run(
      sessionId
    );
    db.prepare(
      `UPDATE quiz_sessions
       SET started_at = ?, expires_at = ?, submitted_at = NULL, score = NULL
       WHERE id = ?`
    ).run(nextStartedAt, nextExpiresAt, sessionId);
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return getSessionView(db, sessionId, userId);
}

export function deleteSession(
  db: DatabaseSync,
  sessionId: string,
  userId: number
): { ok: true; deletedId: string } {
  const session = db
    .prepare('SELECT id, user_id FROM quiz_sessions WHERE id = ?')
    .get(sessionId) as { id: string; user_id: number } | undefined;

  if (!session) {
    throw new HttpError(404, 'Không tìm thấy phiên làm bài.');
  }
  if (session.user_id !== userId) {
    throw new HttpError(403, 'Bạn không có quyền xóa phiên này.');
  }

  db.prepare('DELETE FROM quiz_sessions WHERE id = ?').run(sessionId);
  return { ok: true, deletedId: sessionId };
}

export function clearUserHistory(
  db: DatabaseSync,
  userId: number,
  resetStats = false
): { ok: true; deletedSessions: number; resetStats: boolean } {
  db.exec('BEGIN IMMEDIATE');
  try {
    const delRes = db
      .prepare('DELETE FROM quiz_sessions WHERE user_id = ?')
      .run(userId);
    if (resetStats) {
      db.prepare('DELETE FROM user_question_stats WHERE user_id = ?').run(
        userId
      );
      deleteUserCheckins(db, userId);
    }
    db.exec('COMMIT');
    return {
      ok: true,
      deletedSessions: Number(delRes.changes),
      resetStats,
    };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
