import type { DatabaseSync } from 'node:sqlite';
import { CHECKIN_TIMEZONE } from './checkinService.ts';
import { HttpError } from './sessionService.ts';
import type {
  DailyStudySessionSummary,
  QuizMode,
  StudyTaskRecord,
  TaskColor,
  TaskRepeatRule,
  TasksOverviewPayload,
  TasksSummaryCounts,
  TaskType,
  YesterdayReviewItem,
} from '../types.ts';

const VALID_COLORS = new Set<TaskColor>([
  'blue',
  'green',
  'amber',
  'red',
  'purple',
  'teal',
]);

const VALID_TASK_TYPES = new Set<TaskType>([
  'study',
  'review_yesterday',
  'wrong_review',
  'exam',
  'custom',
]);

const VALID_REPEAT_RULES = new Set<TaskRepeatRule>([
  'none',
  'daily',
  'next_day_review',
  'weekly',
]);

interface RawTaskRow {
  id: number;
  user_id: number;
  title: string;
  description: string;
  task_date: string;
  start_time: string | null;
  end_time: string | null;
  all_day: number;
  color: string;
  task_type: string;
  repeat_rule: string;
  subject_slug: string | null;
  subject_name: string | null;
  quiz_id: number | null;
  quiz_title: string | null;
  target_questions: number | null;
  is_completed: number;
  completed_at: string | null;
  source_session_id: string | null;
  source_task_id: number | null;
  remind_tomorrow: number;
  created_at: string;
  updated_at: string;
}

const TASK_SELECT = `
  SELECT
    t.id,
    t.user_id,
    t.title,
    t.description,
    t.task_date,
    t.start_time,
    t.end_time,
    t.all_day,
    t.color,
    t.task_type,
    t.repeat_rule,
    t.subject_slug,
    s.name AS subject_name,
    t.quiz_id,
    qz.title AS quiz_title,
    t.target_questions,
    t.is_completed,
    t.completed_at,
    t.source_session_id,
    t.source_task_id,
    t.remind_tomorrow,
    t.created_at,
    t.updated_at
  FROM study_tasks t
  LEFT JOIN subjects s ON s.slug = t.subject_slug
  LEFT JOIN quizzes qz ON qz.id = t.quiz_id
`;

function getLocalDateAndTime(
  date: Date = new Date(),
  timeZone: string = CHECKIN_TIMEZONE
): { dateStr: string; timeStr: string } {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  }
  const hour = map.hour === '24' ? '00' : (map.hour ?? '00');
  return {
    dateStr: `${map.year}-${map.month}-${map.day}`,
    timeStr: `${hour}:${map.minute ?? '00'}`,
  };
}

function shiftDateStr(dateStr: string, deltaDays: number): string {
  const dt = new Date(`${dateStr}T12:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidDateStr(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;
  const [y, m, d] = val.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function assertValidDate(val: unknown, fieldName = 'taskDate'): string {
  if (!isValidDateStr(val)) {
    throw new HttpError(400, `Ngày ${fieldName} không hợp lệ (YYYY-MM-DD).`);
  }
  return val;
}

function normalizeTime(val: unknown): string | null {
  if (val === null || val === undefined) return null;
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  if (!trimmed) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!m) {
    throw new HttpError(400, 'Giờ không hợp lệ (định dạng HH:MM).');
  }
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) {
    throw new HttpError(400, 'Giờ phải nằm trong khoảng 00:00 – 23:59.');
  }
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function addOneHour(hhmm: string): string {
  const [hh, mm] = hhmm.split(':').map(Number);
  const total = Math.min(23 * 60 + 59, hh * 60 + mm + 60);
  const nextH = String(Math.floor(total / 60)).padStart(2, '0');
  const nextM = String(total % 60).padStart(2, '0');
  return `${nextH}:${nextM}`;
}

function normalizeColor(val: unknown, fallback: TaskColor = 'blue'): TaskColor {
  if (typeof val === 'string' && VALID_COLORS.has(val as TaskColor)) {
    return val as TaskColor;
  }
  return fallback;
}

function normalizeTaskType(
  val: unknown,
  fallback: TaskType = 'study'
): TaskType {
  if (typeof val === 'string' && VALID_TASK_TYPES.has(val as TaskType)) {
    return val as TaskType;
  }
  return fallback;
}

function normalizeRepeatRule(
  val: unknown,
  fallback: TaskRepeatRule = 'none'
): TaskRepeatRule {
  if (typeof val === 'string' && VALID_REPEAT_RULES.has(val as TaskRepeatRule)) {
    return val as TaskRepeatRule;
  }
  return fallback;
}

function mapTaskRow(row: RawTaskRow): StudyTaskRecord {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    taskDate: row.task_date,
    startTime: row.start_time,
    endTime: row.end_time,
    allDay: row.all_day === 1,
    color: normalizeColor(row.color),
    taskType: normalizeTaskType(row.task_type),
    repeatRule: normalizeRepeatRule(row.repeat_rule),
    subjectSlug: row.subject_slug,
    subjectName: row.subject_name,
    quizId: row.quiz_id,
    quizTitle: row.quiz_title,
    targetQuestions: row.target_questions,
    isCompleted: row.is_completed === 1,
    completedAt: row.completed_at,
    sourceSessionId: row.source_session_id,
    sourceTaskId: row.source_task_id,
    remindTomorrow: row.remind_tomorrow === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function getTaskByIdForUser(
  db: DatabaseSync,
  userId: number,
  taskId: number
): StudyTaskRecord | null {
  const row = db
    .prepare(`${TASK_SELECT} WHERE t.id = ? AND t.user_id = ?`)
    .get(taskId, userId) as RawTaskRow | undefined;
  return row ? mapTaskRow(row) : null;
}

function resolveTimesForTask(
  allDay: boolean,
  rawStart: unknown,
  rawEnd: unknown
): { startTime: string | null; endTime: string | null } {
  if (allDay) {
    return { startTime: null, endTime: null };
  }
  const startTime = normalizeTime(rawStart) ?? '09:00';
  let endTime = normalizeTime(rawEnd);
  if (!endTime || endTime <= startTime) {
    endTime = addOneHour(startTime);
  }
  return { startTime, endTime };
}

function resolveSubjectAndQuizLinks(
  db: DatabaseSync,
  rawSubjectSlug: unknown,
  rawQuizId: unknown
): { subjectSlug: string | null; quizId: number | null } {
  let subjectSlug: string | null = null;
  if (typeof rawSubjectSlug === 'string' && rawSubjectSlug.trim()) {
    const subj = db
      .prepare('SELECT slug FROM subjects WHERE slug = ?')
      .get(rawSubjectSlug.trim()) as { slug: string } | undefined;
    if (subj) {
      subjectSlug = subj.slug;
    }
  }

  let quizId: number | null = null;
  if (rawQuizId !== null && rawQuizId !== undefined && rawQuizId !== '') {
    const parsedId = Number(rawQuizId);
    if (Number.isInteger(parsedId) && parsedId > 0) {
      const qz = db
        .prepare(
          `SELECT qz.id, s.slug AS subject_slug
           FROM quizzes qz
           JOIN subjects s ON s.id = qz.subject_id
           WHERE qz.id = ?`
        )
        .get(parsedId) as { id: number; subject_slug: string } | undefined;
      if (qz) {
        quizId = qz.id;
        if (!subjectSlug) {
          subjectSlug = qz.subject_slug;
        }
      }
    }
  }

  return { subjectSlug, quizId };
}

function buildYesterdayReminders(
  db: DatabaseSync,
  userId: number,
  todayDate: string,
  yesterdayDate: string,
  allSessions: DailyStudySessionSummary[],
  todayTasks: StudyTaskRecord[]
): YesterdayReviewItem[] {
  const reminders: YesterdayReviewItem[] = [];

  const todayStudiedQuizzes = new Set<number>();
  const todayStudiedSubjects = new Set<string>();
  for (const s of allSessions) {
    if (s.date === todayDate) {
      if (s.quizId) todayStudiedQuizzes.add(s.quizId);
      todayStudiedSubjects.add(s.subjectSlug);
    }
  }

  const wrongCountByQuizStmt = db.prepare(
    `SELECT COUNT(*) AS cnt
     FROM user_question_stats st
     JOIN questions qu ON qu.id = st.question_id
     WHERE st.user_id = ? AND qu.quiz_id = ? AND qu.is_active = 1
       AND st.last_is_correct = 0 AND st.attempts > 0`
  );
  const wrongCountBySubjectStmt = db.prepare(
    `SELECT COUNT(*) AS cnt
     FROM user_question_stats st
     JOIN questions qu ON qu.id = st.question_id
     JOIN quizzes qz ON qz.id = qu.quiz_id
     JOIN subjects s ON s.id = qz.subject_id
     WHERE st.user_id = ? AND s.slug = ? AND qu.is_active = 1
       AND st.last_is_correct = 0 AND st.attempts > 0`
  );

  // 1. Nhắc ôn tập từ các phiên đã làm hôm qua (gom theo quizId hoặc subjectSlug)
  const yesterdaySessions = allSessions.filter((s) => s.date === yesterdayDate);
  const groupedYesterday = new Map<string, DailyStudySessionSummary>();
  for (const s of yesterdaySessions) {
    const key = s.quizId ? `quiz:${s.quizId}` : `subj:${s.subjectSlug}`;
    if (!groupedYesterday.has(key)) {
      groupedYesterday.set(key, s);
    }
  }

  for (const [groupKey, s] of groupedYesterday.entries()) {
    const wrongRow = (
      s.quizId
        ? wrongCountByQuizStmt.get(userId, s.quizId)
        : wrongCountBySubjectStmt.get(userId, s.subjectSlug)
    ) as { cnt: number } | undefined;
    const wrongCount = Number(wrongRow?.cnt ?? 0);

    const matchedTask = todayTasks.find(
      (t) =>
        t.sourceSessionId === s.id ||
        (t.taskType === 'review_yesterday' &&
          (s.quizId
            ? t.quizId === s.quizId
            : t.subjectSlug === s.subjectSlug))
    );

    const studiedSameToday = s.quizId
      ? todayStudiedQuizzes.has(s.quizId)
      : todayStudiedSubjects.has(s.subjectSlug);

    const alreadyScheduledToday = Boolean(matchedTask);
    const reviewedToday =
      Boolean(matchedTask?.isCompleted) || studiedSameToday;

    const scorePart =
      s.score !== null ? ` • Điểm: ${s.score}/10` : '';
    const wrongPart =
      wrongCount > 0 ? ` • ${wrongCount} câu đang sai` : '';

    reminders.push({
      key: `sess:${groupKey}`,
      kind: 'session',
      title: `Ôn tập: ${s.quizTitle}`,
      subtitle: `${s.subjectName} • Đã làm ${s.answeredCount}/${s.totalQuestions} câu hôm qua${scorePart}${wrongPart}`,
      subjectSlug: s.subjectSlug,
      subjectName: s.subjectName,
      quizId: s.quizId,
      quizTitle: s.quizTitle,
      sourceSessionId: s.id,
      sourceTaskId: null,
      wrongCount,
      answeredCount: s.answeredCount,
      totalQuestions: s.totalQuestions,
      score: s.score,
      alreadyScheduledToday,
      reviewedToday,
      scheduledTaskId: matchedTask?.id ?? null,
    });
  }

  // 2. Nhắc từ Task hôm qua (chưa xong -> làm tiếp; đã xong có remind_tomorrow=1 -> ôn tập lại)
  const yesterdayTaskRows = db
    .prepare(
      `${TASK_SELECT}
       WHERE t.user_id = ? AND t.task_date = ?
       ORDER BY t.is_completed ASC, t.all_day DESC, COALESCE(t.start_time, '99:99') ASC, t.id ASC`
    )
    .all(userId, yesterdayDate) as unknown as RawTaskRow[];

  for (const raw of yesterdayTaskRows) {
    const t = mapTaskRow(raw);
    if (t.isCompleted && (!t.remindTomorrow || t.taskType === 'review_yesterday')) {
      continue;
    }

    const kind = t.isCompleted ? 'task_review' : 'task_carryover';
    const matchedTask = todayTasks.find((tt) => tt.sourceTaskId === t.id);

    let wrongCount = 0;
    if (t.quizId) {
      const wr = wrongCountByQuizStmt.get(userId, t.quizId) as
        | { cnt: number }
        | undefined;
      wrongCount = Number(wr?.cnt ?? 0);
    } else if (t.subjectSlug) {
      const wr = wrongCountBySubjectStmt.get(userId, t.subjectSlug) as
        | { cnt: number }
        | undefined;
      wrongCount = Number(wr?.cnt ?? 0);
    }

    const prefix = t.isCompleted ? 'Ôn tập lại: ' : 'Làm tiếp: ';
    const cleanBaseTitle = t.title.replace(/^(Ôn tập lại|Làm tiếp):\s*/i, '');
    const title = `${prefix}${cleanBaseTitle}`;
    const subjectLabel = t.subjectName || 'Kế hoạch cá nhân';
    const detail = t.isCompleted
      ? `${subjectLabel} • Hoàn thành hôm qua — nên ôn lại hôm nay`
      : `${subjectLabel} • Task chưa hoàn thành từ hôm qua`;

    reminders.push({
      key: `task:${t.id}`,
      kind,
      title,
      subtitle: wrongCount > 0 ? `${detail} (${wrongCount} câu đang sai)` : detail,
      subjectSlug: t.subjectSlug,
      subjectName: t.subjectName,
      quizId: t.quizId,
      quizTitle: t.quizTitle,
      sourceSessionId: null,
      sourceTaskId: t.id,
      wrongCount,
      answeredCount: 0,
      totalQuestions: t.targetQuestions ?? 0,
      score: null,
      alreadyScheduledToday: Boolean(matchedTask),
      reviewedToday: Boolean(matchedTask?.isCompleted),
      scheduledTaskId: matchedTask?.id ?? null,
    });
  }

  return reminders;
}

function loadUserSessionSummaries(
  db: DatabaseSync,
  userId: number
): DailyStudySessionSummary[] {
  const rows = db
    .prepare(
      `SELECT
         qs.id,
         qs.started_at AS startedAt,
         qs.submitted_at AS submittedAt,
         qs.score,
         qs.total_questions AS totalQuestions,
         qs.mode,
         qs.quiz_id AS quizId,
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
       ORDER BY qs.started_at DESC`
    )
    .all(userId) as Array<{
    id: string;
    startedAt: string;
    submittedAt: string | null;
    score: number | null;
    totalQuestions: number;
    mode: QuizMode;
    quizId: number | null;
    subjectSlug: string;
    subjectName: string;
    quizTitle: string;
    answeredCount: number;
  }>;

  return rows.map((r) => {
    const parsed = new Date(r.startedAt);
    const local = getLocalDateAndTime(
      Number.isNaN(parsed.getTime()) ? new Date() : parsed,
      CHECKIN_TIMEZONE
    );
    return {
      id: r.id,
      date: local.dateStr,
      startTime: local.timeStr,
      subjectSlug: r.subjectSlug,
      subjectName: r.subjectName,
      quizId: r.quizId,
      quizTitle: r.quizTitle,
      mode: r.mode,
      answeredCount: Number(r.answeredCount),
      totalQuestions: Number(r.totalQuestions),
      score: r.score,
      submittedAt: r.submittedAt,
    };
  });
}

export function getTasksOverview(
  db: DatabaseSync,
  userId: number,
  opts?: { from?: string; to?: string; now?: Date }
): TasksOverviewPayload {
  const now = opts?.now ?? new Date();
  const { dateStr: todayDate, timeStr: nowLocalTime } = getLocalDateAndTime(
    now,
    CHECKIN_TIMEZONE
  );
  const yesterdayDate = shiftDateStr(todayDate, -1);

  const from = isValidDateStr(opts?.from)
    ? opts.from
    : shiftDateStr(todayDate, -21);
  const to = isValidDateStr(opts?.to) ? opts.to : shiftDateStr(todayDate, 35);

  const taskRows = db
    .prepare(
      `${TASK_SELECT}
       WHERE t.user_id = ? AND t.task_date >= ? AND t.task_date <= ?
       ORDER BY t.task_date ASC, t.all_day DESC, COALESCE(t.start_time, '99:99') ASC, t.id ASC`
    )
    .all(userId, from, to) as unknown as RawTaskRow[];
  const tasks = taskRows.map(mapTaskRow);

  const todayTaskRows = db
    .prepare(
      `${TASK_SELECT}
       WHERE t.user_id = ? AND t.task_date = ?
       ORDER BY t.all_day DESC, COALESCE(t.start_time, '99:99') ASC, t.id ASC`
    )
    .all(userId, todayDate) as unknown as RawTaskRow[];
  const todayTasks = todayTaskRows.map(mapTaskRow);

  const allSessions = loadUserSessionSummaries(db, userId);
  const dailySessions = allSessions.filter(
    (s) => s.date >= from && s.date <= to
  );

  const yesterdayReminders = buildYesterdayReminders(
    db,
    userId,
    todayDate,
    yesterdayDate,
    allSessions,
    todayTasks
  );

  const todayTotal = todayTasks.length;
  const todayCompleted = todayTasks.filter((t) => t.isCompleted).length;
  const todayPending = todayTotal - todayCompleted;

  const overdueRow = db
    .prepare(
      'SELECT COUNT(*) AS cnt FROM study_tasks WHERE user_id = ? AND is_completed = 0 AND task_date < ?'
    )
    .get(userId, todayDate) as { cnt: number } | undefined;
  const overdueCount = Number(overdueRow?.cnt ?? 0);

  const yesterdayReminderCount = yesterdayReminders.filter(
    (r) => !r.reviewedToday
  ).length;
  const unscheduledReminders = yesterdayReminders.filter(
    (r) => !r.reviewedToday && !r.alreadyScheduledToday
  ).length;

  return {
    timezone: CHECKIN_TIMEZONE,
    todayDate,
    yesterdayDate,
    nowLocalTime,
    range: { from, to },
    tasks,
    dailySessions,
    yesterdayReminders,
    summary: {
      todayTotal,
      todayCompleted,
      todayPending,
      overdueCount,
      yesterdayReminderCount,
      badgeCount: todayPending + unscheduledReminders,
    },
  };
}

export function getTaskBadgeSummary(
  db: DatabaseSync,
  userId: number,
  now: Date = new Date()
): TasksSummaryCounts {
  return getTasksOverview(db, userId, { now }).summary;
}

export interface CreateTaskInput {
  title?: string;
  description?: string;
  taskDate?: string;
  startTime?: string | null;
  endTime?: string | null;
  allDay?: boolean;
  color?: TaskColor;
  taskType?: TaskType;
  repeatRule?: TaskRepeatRule;
  subjectSlug?: string | null;
  quizId?: number | null;
  targetQuestions?: number | null;
  remindTomorrow?: boolean;
  isCompleted?: boolean;
}

export function createTask(
  db: DatabaseSync,
  userId: number,
  input: CreateTaskInput,
  now: Date = new Date()
): { task: StudyTaskRecord; createdCount: number } {
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  if (!title) {
    throw new HttpError(400, 'Tiêu đề task không được để trống.');
  }
  if (title.length > 160) {
    throw new HttpError(400, 'Tiêu đề task tối đa 160 ký tự.');
  }

  const description =
    typeof input.description === 'string' ? input.description.trim() : '';
  const defaultToday = getLocalDateAndTime(now, CHECKIN_TIMEZONE).dateStr;
  const taskDate = input.taskDate
    ? assertValidDate(input.taskDate, 'taskDate')
    : defaultToday;

  const allDay = Boolean(input.allDay);
  const { startTime, endTime } = resolveTimesForTask(
    allDay,
    input.startTime,
    input.endTime
  );

  const taskType = normalizeTaskType(input.taskType, 'study');
  const defaultColor: TaskColor =
    taskType === 'review_yesterday'
      ? 'amber'
      : taskType === 'wrong_review'
        ? 'red'
        : taskType === 'exam'
          ? 'purple'
          : 'blue';
  const color = normalizeColor(input.color, defaultColor);
  const repeatRule = normalizeRepeatRule(input.repeatRule, 'none');

  const { subjectSlug, quizId } = resolveSubjectAndQuizLinks(
    db,
    input.subjectSlug,
    input.quizId
  );

  let targetQuestions: number | null = null;
  if (
    input.targetQuestions !== null &&
    input.targetQuestions !== undefined &&
    input.targetQuestions !== ('' as unknown as number)
  ) {
    const parsedTarget = Number(input.targetQuestions);
    if (Number.isFinite(parsedTarget) && parsedTarget > 0) {
      targetQuestions = Math.min(2000, Math.round(parsedTarget));
    }
  }

  const remindTomorrow =
    input.remindTomorrow === undefined
      ? taskType !== 'review_yesterday'
      : Boolean(input.remindTomorrow);
  const isCompleted = input.isCompleted ? 1 : 0;
  const completedAt = isCompleted ? new Date().toISOString() : null;

  const insertStmt = db.prepare(
    `INSERT INTO study_tasks (
       user_id, title, description, task_date, start_time, end_time, all_day,
       color, task_type, repeat_rule, subject_slug, quiz_id, target_questions,
       is_completed, completed_at, source_session_id, source_task_id, remind_tomorrow
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  let mainId = 0;
  let createdCount = 1;

  db.exec('BEGIN IMMEDIATE');
  try {
    const mainRes = insertStmt.run(
      userId,
      title,
      description,
      taskDate,
      startTime,
      endTime,
      allDay ? 1 : 0,
      color,
      taskType,
      repeatRule,
      subjectSlug,
      quizId,
      targetQuestions,
      isCompleted,
      completedAt,
      null,
      null,
      remindTomorrow ? 1 : 0
    );
    mainId = Number(mainRes.lastInsertRowid);

    if (repeatRule === 'next_day_review') {
      const reviewTitle = `Ôn tập lại: ${title.replace(/^Ôn tập lại:\s*/i, '')}`;
      insertStmt.run(
        userId,
        reviewTitle.slice(0, 160),
        description,
        shiftDateStr(taskDate, 1),
        null,
        null,
        1,
        'amber',
        'review_yesterday',
        'none',
        subjectSlug,
        quizId,
        targetQuestions,
        0,
        null,
        null,
        mainId,
        0
      );
      createdCount += 1;
    } else if (repeatRule === 'daily') {
      for (let d = 1; d <= 6; d++) {
        insertStmt.run(
          userId,
          title,
          description,
          shiftDateStr(taskDate, d),
          startTime,
          endTime,
          allDay ? 1 : 0,
          color,
          taskType,
          'none',
          subjectSlug,
          quizId,
          targetQuestions,
          0,
          null,
          null,
          mainId,
          remindTomorrow ? 1 : 0
        );
        createdCount += 1;
      }
    } else if (repeatRule === 'weekly') {
      for (let w = 1; w <= 3; w++) {
        insertStmt.run(
          userId,
          title,
          description,
          shiftDateStr(taskDate, w * 7),
          startTime,
          endTime,
          allDay ? 1 : 0,
          color,
          taskType,
          'none',
          subjectSlug,
          quizId,
          targetQuestions,
          0,
          null,
          null,
          mainId,
          remindTomorrow ? 1 : 0
        );
        createdCount += 1;
      }
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  const createdTask = getTaskByIdForUser(db, userId, mainId);
  if (!createdTask) {
    throw new HttpError(500, 'Không thể tạo task.');
  }
  return { task: createdTask, createdCount };
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  taskDate?: string;
  startTime?: string | null;
  endTime?: string | null;
  allDay?: boolean;
  color?: TaskColor;
  taskType?: TaskType;
  repeatRule?: TaskRepeatRule;
  subjectSlug?: string | null;
  quizId?: number | null;
  targetQuestions?: number | null;
  remindTomorrow?: boolean;
  isCompleted?: boolean;
}

export function updateTask(
  db: DatabaseSync,
  userId: number,
  taskId: number,
  input: UpdateTaskInput
): StudyTaskRecord {
  if (!Number.isInteger(taskId) || taskId <= 0) {
    throw new HttpError(400, 'id task không hợp lệ.');
  }

  const existing = db
    .prepare('SELECT * FROM study_tasks WHERE id = ? AND user_id = ?')
    .get(taskId, userId) as
    | {
        id: number;
        user_id: number;
        title: string;
        description: string;
        task_date: string;
        start_time: string | null;
        end_time: string | null;
        all_day: number;
        color: string;
        task_type: string;
        repeat_rule: string;
        subject_slug: string | null;
        quiz_id: number | null;
        target_questions: number | null;
        is_completed: number;
        completed_at: string | null;
        remind_tomorrow: number;
      }
    | undefined;

  if (!existing) {
    throw new HttpError(404, 'Không tìm thấy task.');
  }

  const nextTitle =
    input.title !== undefined ? input.title.trim() : existing.title;
  if (!nextTitle) {
    throw new HttpError(400, 'Tiêu đề task không được để trống.');
  }
  if (nextTitle.length > 160) {
    throw new HttpError(400, 'Tiêu đề task tối đa 160 ký tự.');
  }

  const nextDesc =
    input.description !== undefined
      ? input.description.trim()
      : existing.description;
  const nextDate =
    input.taskDate !== undefined
      ? assertValidDate(input.taskDate, 'taskDate')
      : existing.task_date;
  const nextAllDay =
    input.allDay !== undefined ? Boolean(input.allDay) : existing.all_day === 1;
  const { startTime: nextStart, endTime: nextEnd } = resolveTimesForTask(
    nextAllDay,
    input.startTime !== undefined ? input.startTime : existing.start_time,
    input.endTime !== undefined ? input.endTime : existing.end_time
  );

  const nextType =
    input.taskType !== undefined
      ? normalizeTaskType(input.taskType, existing.task_type as TaskType)
      : (existing.task_type as TaskType);
  const nextColor =
    input.color !== undefined
      ? normalizeColor(input.color, existing.color as TaskColor)
      : (existing.color as TaskColor);
  const nextRepeat =
    input.repeatRule !== undefined
      ? normalizeRepeatRule(input.repeatRule, existing.repeat_rule as TaskRepeatRule)
      : (existing.repeat_rule as TaskRepeatRule);

  const rawSlug =
    input.subjectSlug !== undefined ? input.subjectSlug : existing.subject_slug;
  const rawQuizId =
    input.quizId !== undefined ? input.quizId : existing.quiz_id;
  const { subjectSlug: nextSlug, quizId: nextQuizId } =
    resolveSubjectAndQuizLinks(db, rawSlug, rawQuizId);

  let nextTarget = existing.target_questions;
  if (input.targetQuestions !== undefined) {
    if (
      input.targetQuestions === null ||
      input.targetQuestions === ('' as unknown as number)
    ) {
      nextTarget = null;
    } else {
      const parsedTarget = Number(input.targetQuestions);
      nextTarget =
        Number.isFinite(parsedTarget) && parsedTarget > 0
          ? Math.min(2000, Math.round(parsedTarget))
          : null;
    }
  }

  const nextRemind =
    input.remindTomorrow !== undefined
      ? input.remindTomorrow
        ? 1
        : 0
      : existing.remind_tomorrow;

  let nextCompleted = existing.is_completed;
  let nextCompletedAt = existing.completed_at;
  if (input.isCompleted !== undefined) {
    nextCompleted = input.isCompleted ? 1 : 0;
    nextCompletedAt = nextCompleted ? new Date().toISOString() : null;
  }

  db.prepare(
    `UPDATE study_tasks
     SET title = ?, description = ?, task_date = ?, start_time = ?, end_time = ?,
         all_day = ?, color = ?, task_type = ?, repeat_rule = ?,
         subject_slug = ?, quiz_id = ?, target_questions = ?,
         is_completed = ?, completed_at = ?, remind_tomorrow = ?,
         updated_at = datetime('now')
     WHERE id = ? AND user_id = ?`
  ).run(
    nextTitle,
    nextDesc,
    nextDate,
    nextStart,
    nextEnd,
    nextAllDay ? 1 : 0,
    nextColor,
    nextType,
    nextRepeat,
    nextSlug,
    nextQuizId,
    nextTarget,
    nextCompleted,
    nextCompletedAt,
    nextRemind,
    taskId,
    userId
  );

  const updated = getTaskByIdForUser(db, userId, taskId);
  if (!updated) {
    throw new HttpError(404, 'Không tìm thấy task.');
  }
  return updated;
}

export function toggleTaskComplete(
  db: DatabaseSync,
  userId: number,
  taskId: number,
  explicitCompleted?: boolean
): { task: StudyTaskRecord; followUpTask: StudyTaskRecord | null } {
  if (!Number.isInteger(taskId) || taskId <= 0) {
    throw new HttpError(400, 'id task không hợp lệ.');
  }

  const existing = db
    .prepare('SELECT * FROM study_tasks WHERE id = ? AND user_id = ?')
    .get(taskId, userId) as
    | {
        id: number;
        title: string;
        description: string;
        task_date: string;
        task_type: string;
        subject_slug: string | null;
        quiz_id: number | null;
        target_questions: number | null;
        is_completed: number;
        remind_tomorrow: number;
      }
    | undefined;

  if (!existing) {
    throw new HttpError(404, 'Không tìm thấy task.');
  }

  const nextCompleted =
    typeof explicitCompleted === 'boolean'
      ? explicitCompleted
        ? 1
        : 0
      : existing.is_completed === 1
        ? 0
        : 1;
  const completedAt = nextCompleted ? new Date().toISOString() : null;

  let followUpId: number | null = null;

  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare(
      `UPDATE study_tasks
       SET is_completed = ?, completed_at = ?, updated_at = datetime('now')
       WHERE id = ? AND user_id = ?`
    ).run(nextCompleted, completedAt, taskId, userId);

    if (
      nextCompleted === 1 &&
      existing.remind_tomorrow === 1 &&
      existing.task_type !== 'review_yesterday'
    ) {
      const tomorrowDate = shiftDateStr(existing.task_date, 1);
      const alreadyChild = db
        .prepare(
          `SELECT id FROM study_tasks
           WHERE user_id = ? AND task_date = ? AND source_task_id = ? AND task_type = 'review_yesterday'`
        )
        .get(userId, tomorrowDate, existing.id) as { id: number } | undefined;

      if (!alreadyChild) {
        const cleanBase = existing.title.replace(/^Ôn tập lại:\s*/i, '');
        const followTitle = `Ôn tập lại: ${cleanBase}`.slice(0, 160);
        const ins = db
          .prepare(
            `INSERT INTO study_tasks (
               user_id, title, description, task_date, start_time, end_time, all_day,
               color, task_type, repeat_rule, subject_slug, quiz_id, target_questions,
               is_completed, completed_at, source_session_id, source_task_id, remind_tomorrow
             ) VALUES (?, ?, ?, ?, NULL, NULL, 1, 'amber', 'review_yesterday', 'none', ?, ?, ?, 0, NULL, NULL, ?, 0)`
          )
          .run(
            userId,
            followTitle,
            existing.description,
            tomorrowDate,
            existing.subject_slug,
            existing.quiz_id,
            existing.target_questions,
            existing.id
          );
        followUpId = Number(ins.lastInsertRowid);
      }
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  const task = getTaskByIdForUser(db, userId, taskId);
  if (!task) {
    throw new HttpError(404, 'Không tìm thấy task.');
  }
  const followUpTask = followUpId
    ? getTaskByIdForUser(db, userId, followUpId)
    : null;

  return { task, followUpTask };
}

export interface ScheduleReviewInput {
  title?: string;
  description?: string;
  subjectSlug?: string | null;
  quizId?: number | null;
  sourceSessionId?: string | null;
  sourceTaskId?: number | null;
  allDay?: boolean;
  startTime?: string | null;
  endTime?: string | null;
}

export function scheduleYesterdayReminder(
  db: DatabaseSync,
  userId: number,
  input: ScheduleReviewInput,
  now: Date = new Date()
): { task: StudyTaskRecord; alreadyExists: boolean } {
  const todayDate = getLocalDateAndTime(now, CHECKIN_TIMEZONE).dateStr;

  const sourceSessionId =
    typeof input.sourceSessionId === 'string' && input.sourceSessionId.trim()
      ? input.sourceSessionId.trim()
      : null;
  const sourceTaskId =
    input.sourceTaskId !== null &&
    input.sourceTaskId !== undefined &&
    Number.isInteger(Number(input.sourceTaskId)) &&
    Number(input.sourceTaskId) > 0
      ? Number(input.sourceTaskId)
      : null;

  if (sourceSessionId) {
    const sess = db
      .prepare('SELECT id FROM quiz_sessions WHERE id = ? AND user_id = ?')
      .get(sourceSessionId, userId) as { id: string } | undefined;
    if (!sess) {
      throw new HttpError(404, 'Không tìm thấy phiên làm bài.');
    }
    const existingBySess = db
      .prepare(
        `SELECT id FROM study_tasks
         WHERE user_id = ? AND task_date = ? AND source_session_id = ?`
      )
      .get(userId, todayDate, sourceSessionId) as { id: number } | undefined;
    if (existingBySess) {
      const task = getTaskByIdForUser(db, userId, existingBySess.id);
      if (task) return { task, alreadyExists: true };
    }
  }

  if (sourceTaskId) {
    const srcTask = db
      .prepare('SELECT id FROM study_tasks WHERE id = ? AND user_id = ?')
      .get(sourceTaskId, userId) as { id: number } | undefined;
    if (!srcTask) {
      throw new HttpError(404, 'Không tìm thấy task.');
    }
    const existingByTask = db
      .prepare(
        `SELECT id FROM study_tasks
         WHERE user_id = ? AND task_date = ? AND source_task_id = ?`
      )
      .get(userId, todayDate, sourceTaskId) as { id: number } | undefined;
    if (existingByTask) {
      const task = getTaskByIdForUser(db, userId, existingByTask.id);
      if (task) return { task, alreadyExists: true };
    }
  }

  const title =
    typeof input.title === 'string' && input.title.trim()
      ? input.title.trim().slice(0, 160)
      : 'Ôn tập lại bài hôm qua';
  const description =
    typeof input.description === 'string' ? input.description.trim() : '';

  const allDay = input.allDay === undefined ? true : Boolean(input.allDay);
  const { startTime, endTime } = resolveTimesForTask(
    allDay,
    input.startTime,
    input.endTime
  );

  const { subjectSlug, quizId } = resolveSubjectAndQuizLinks(
    db,
    input.subjectSlug,
    input.quizId
  );

  const ins = db
    .prepare(
      `INSERT INTO study_tasks (
         user_id, title, description, task_date, start_time, end_time, all_day,
         color, task_type, repeat_rule, subject_slug, quiz_id, target_questions,
         is_completed, completed_at, source_session_id, source_task_id, remind_tomorrow
       ) VALUES (?, ?, ?, ?, ?, ?, ?, 'amber', 'review_yesterday', 'none', ?, ?, NULL, 0, NULL, ?, ?, 0)`
    )
    .run(
      userId,
      title,
      description,
      todayDate,
      startTime,
      endTime,
      allDay ? 1 : 0,
      subjectSlug,
      quizId,
      sourceSessionId,
      sourceTaskId
    );

  const created = getTaskByIdForUser(db, userId, Number(ins.lastInsertRowid));
  if (!created) {
    throw new HttpError(500, 'Không thể lên lịch ôn tập.');
  }
  return { task: created, alreadyExists: false };
}

export function deleteTask(
  db: DatabaseSync,
  userId: number,
  taskId: number
): { ok: true; deletedId: number } {
  if (!Number.isInteger(taskId) || taskId <= 0) {
    throw new HttpError(400, 'id task không hợp lệ.');
  }
  const existing = db
    .prepare('SELECT id FROM study_tasks WHERE id = ? AND user_id = ?')
    .get(taskId, userId) as { id: number } | undefined;
  if (!existing) {
    throw new HttpError(404, 'Không tìm thấy task.');
  }
  db.prepare('DELETE FROM study_tasks WHERE id = ? AND user_id = ?').run(
    taskId,
    userId
  );
  return { ok: true, deletedId: taskId };
}
