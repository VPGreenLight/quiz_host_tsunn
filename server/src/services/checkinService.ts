import type { DatabaseSync } from 'node:sqlite';
import type {
  CheckinStatus,
  ManualCheckinResult,
  MorningCheckinMeta,
  MorningCheckinRecord,
  MorningCheckinSummary,
  QuizMode,
} from '../types.ts';

export const CHECKIN_TIMEZONE =
  process.env.CHECKIN_TIMEZONE || 'Asia/Ho_Chi_Minh';
export const CHECKIN_TARGET_HOUR = 8;
export const CHECKIN_ON_TIME_WINDOW_MINUTES = 5;

const TARGET_HOUR_PAD = String(CHECKIN_TARGET_HOUR).padStart(2, '0');
const ON_TIME_END_PAD = String(CHECKIN_ON_TIME_WINDOW_MINUTES).padStart(2, '0');
const TARGET_TIME_STR = `${TARGET_HOUR_PAD}:00`;
const ON_TIME_WINDOW_STR = `${TARGET_HOUR_PAD}:00–${TARGET_HOUR_PAD}:${ON_TIME_END_PAD}`;
const TARGET_HOUR_VI = `${CHECKIN_TARGET_HOUR}h`;

const TARGET_SECONDS_OF_DAY = CHECKIN_TARGET_HOUR * 3600;
const ON_TIME_END_SECONDS_OF_DAY =
  TARGET_SECONDS_OF_DAY + CHECKIN_ON_TIME_WINDOW_MINUTES * 60;

interface RawCheckinRow {
  id: number;
  sessionId: string | null;
  subjectId: number | null;
  subjectSlug: string | null;
  subjectName: string;
  quizId: number | null;
  quizTitle: string;
  mode: QuizMode | 'manual';
  checkinDate: string;
  checkedInAt: string;
  localTime: string;
  status: CheckinStatus;
  deltaSeconds: number;
  isFirstOfDay: number;
}

const CHECKIN_ROW_SELECT = `
  SELECT
    mc.id,
    mc.session_id AS sessionId,
    mc.subject_id AS subjectId,
    s.slug AS subjectSlug,
    COALESCE(
      s.name,
      CASE
        WHEN mc.mode = 'manual' THEN 'Điểm danh ${TARGET_HOUR_VI} sáng'
        ELSE 'Môn học đã xóa'
      END
    ) AS subjectName,
    mc.quiz_id AS quizId,
    COALESCE(
      qz.title,
      CASE
        WHEN mc.mode = 'manual' THEN 'Ấn nút Check-in thủ công'
        WHEN mc.mode = 'wrong_review' THEN 'Ôn tập câu sai toàn môn'
        WHEN mc.session_id IS NOT NULL THEN 'Ôn tập theo mốc Timeline'
        ELSE 'Bộ đề đã cập nhật'
      END
    ) AS quizTitle,
    mc.mode,
    mc.checkin_date AS checkinDate,
    mc.checked_in_at AS checkedInAt,
    mc.local_time AS localTime,
    mc.status,
    mc.delta_seconds AS deltaSeconds,
    mc.is_first_of_day AS isFirstOfDay
  FROM morning_checkins mc
  LEFT JOIN subjects s ON s.id = mc.subject_id
  LEFT JOIN quizzes qz ON qz.id = mc.quiz_id
`;

function getLocalParts(
  date: Date,
  timeZone: string
): { dateStr: string; timeStr: string; secondsOfDay: number } {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  }

  const hour = Number(map.hour ?? '0');
  const minute = Number(map.minute ?? '0');
  const second = Number(map.second ?? '0');

  return {
    dateStr: `${map.year}-${map.month}-${map.day}`,
    timeStr: `${map.hour}:${map.minute}:${map.second}`,
    secondsOfDay: hour * 3600 + minute * 60 + second,
  };
}

export function formatVietnameseDuration(totalSeconds: number): string {
  const secs = Math.max(0, Math.round(totalSeconds));
  if (secs < 60) {
    return `${secs} giây`;
  }
  const hours = Math.floor(secs / 3600);
  const mins = Math.floor((secs % 3600) / 60);
  if (hours === 0) {
    return `${mins} phút`;
  }
  if (mins === 0) {
    return `${hours} giờ`;
  }
  return `${hours} giờ ${mins} phút`;
}

function getStatusLabel(status: CheckinStatus): string {
  if (status === 'before') return `Trước ${TARGET_HOUR_VI} sáng`;
  if (status === 'on_time') return `Đúng lúc ${TARGET_HOUR_VI} sáng`;
  return `Sau ${TARGET_HOUR_VI} sáng`;
}

function getDeltaLabel(status: CheckinStatus, deltaSeconds: number): string {
  if (status === 'before') {
    return `Sớm ${formatVietnameseDuration(Math.abs(deltaSeconds))}`;
  }
  if (status === 'on_time') {
    return deltaSeconds === 0
      ? `Chuẩn ${TARGET_TIME_STR}`
      : `Đúng khung ${ON_TIME_WINDOW_STR}`;
  }
  return `Sau ${TARGET_HOUR_VI} sáng ${formatVietnameseDuration(Math.max(1, deltaSeconds))}`;
}

export function evaluateMorningCheckin(
  input: Date | string,
  timeZone = CHECKIN_TIMEZONE
): MorningCheckinMeta {
  const date = input instanceof Date ? input : new Date(input);
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  const { dateStr, timeStr, secondsOfDay } = getLocalParts(safeDate, timeZone);

  const deltaSeconds = secondsOfDay - TARGET_SECONDS_OF_DAY;
  let status: CheckinStatus = 'after';
  if (secondsOfDay < TARGET_SECONDS_OF_DAY) {
    status = 'before';
  } else if (secondsOfDay <= ON_TIME_END_SECONDS_OF_DAY) {
    status = 'on_time';
  }

  return {
    checkinDate: dateStr,
    checkedInAt: safeDate.toISOString(),
    localTime: timeStr,
    status,
    statusLabel: getStatusLabel(status),
    deltaSeconds,
    deltaLabel: getDeltaLabel(status, deltaSeconds),
  };
}

function mapCheckinRow(row: RawCheckinRow): MorningCheckinRecord {
  return {
    id: row.id,
    sessionId: row.sessionId,
    subjectId: row.subjectId,
    subjectSlug: row.subjectSlug,
    subjectName: row.subjectName,
    quizId: row.quizId,
    quizTitle: row.quizTitle,
    mode: row.mode,
    source: row.mode === 'manual' ? 'manual' : 'session',
    checkinDate: row.checkinDate,
    checkedInAt: row.checkedInAt,
    localTime: row.localTime,
    status: row.status,
    statusLabel: getStatusLabel(row.status),
    deltaSeconds: row.deltaSeconds,
    deltaLabel: getDeltaLabel(row.status, row.deltaSeconds),
    isFirstOfDay: row.isFirstOfDay === 1,
  };
}

function addDaysIso(dateStr: string, offsetDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const yy = String(dt.getUTCFullYear()).padStart(4, '0');
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function recordSessionCheckin(
  db: DatabaseSync,
  params: {
    userId: number;
    sessionId: string;
    subjectId: number;
    quizId: number | null;
    mode: QuizMode;
    startedAt: Date | string;
  }
): MorningCheckinMeta {
  const meta = evaluateMorningCheckin(params.startedAt);

  const existingDay = db
    .prepare(
      'SELECT id FROM morning_checkins WHERE user_id = ? AND checkin_date = ? LIMIT 1'
    )
    .get(params.userId, meta.checkinDate) as { id: number } | undefined;

  const isFirstOfDay = !existingDay;

  db.prepare(
    `INSERT INTO morning_checkins (
       user_id, session_id, subject_id, quiz_id, mode,
       checkin_date, checked_in_at, local_time, status, delta_seconds, is_first_of_day
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    params.userId,
    params.sessionId,
    params.subjectId,
    params.quizId,
    params.mode,
    meta.checkinDate,
    meta.checkedInAt,
    meta.localTime,
    meta.status,
    meta.deltaSeconds,
    isFirstOfDay ? 1 : 0
  );

  return {
    ...meta,
    isFirstOfDay,
  };
}

export function getSessionCheckinFlag(
  db: DatabaseSync,
  sessionId: string
): boolean | undefined {
  const row = db
    .prepare(
      'SELECT is_first_of_day AS isFirstOfDay FROM morning_checkins WHERE session_id = ? LIMIT 1'
    )
    .get(sessionId) as { isFirstOfDay: number } | undefined;

  return row ? row.isFirstOfDay === 1 : undefined;
}

function buildEncouragementMessage(
  todayCheckin: MorningCheckinRecord | null,
  currentStreak: number,
  nowMeta: MorningCheckinMeta
): string {
  if (todayCheckin) {
    const timeShort = todayCheckin.localTime.slice(0, 5);
    if (todayCheckin.status === 'before') {
      return currentStreak > 1
        ? `Tuyệt vời! Hôm nay bạn check-in lúc ${timeShort} (${todayCheckin.deltaLabel}) — giữ vững chuỗi ${currentStreak} ngày dậy sớm liên tiếp!`
        : `Tuyệt vời! Bạn đã dậy học trước ${TARGET_HOUR_VI} sáng lúc ${timeShort} (${todayCheckin.deltaLabel}). Khởi đầu ngày mới rất năng suất!`;
    }
    if (todayCheckin.status === 'on_time') {
      return currentStreak > 1
        ? `Chuẩn giờ vàng ${TARGET_HOUR_VI} sáng! Bạn check-in lúc ${timeShort}, nối dài chuỗi ${currentStreak} ngày dậy sớm!`
        : `Chuẩn giờ vàng! Bạn đã check-in đúng lúc ${TARGET_HOUR_VI} sáng (${timeShort}). Tiếp tục phát huy nhé!`;
    }
    return `Hôm nay bạn bắt đầu làm bài lúc ${timeShort} (${todayCheckin.deltaLabel}). Ngày mai thử đặt báo thức sớm hơn để mở bài trong khung ${ON_TIME_WINDOW_STR} nhé!`;
  }

  if (nowMeta.status === 'before') {
    return `Đang là ${nowMeta.localTime.slice(0, 5)} (trước ${TARGET_HOUR_VI} sáng). Ấn nút Check-in ngay trước khi bắt đầu làm bài để giữ chuỗi dậy sớm!`;
  }
  if (nowMeta.status === 'on_time') {
    return `Đang trong khung giờ vàng ${ON_TIME_WINDOW_STR}! Ấn nút Check-in ngay để ghi nhận Đúng lúc ${TARGET_HOUR_VI} sáng trước khi vào làm đề.`;
  }
  return `Hôm nay bạn chưa check-in. Ấn nút Check-in ngay để ghi nhận giờ học (mục tiêu ngày mai: bấm check-in trước hoặc đúng ${TARGET_TIME_STR} trước khi làm đề).`;
}

export function recordManualCheckin(
  db: DatabaseSync,
  userId: number,
  now?: Date
): ManualCheckinResult {
  const nowDate = now ?? new Date();
  const meta = evaluateMorningCheckin(nowDate);

  const existingToday = db
    .prepare(
      `${CHECKIN_ROW_SELECT}
       WHERE mc.user_id = ? AND mc.checkin_date = ? AND mc.is_first_of_day = 1
       LIMIT 1`
    )
    .get(userId, meta.checkinDate) as RawCheckinRow | undefined;

  if (existingToday) {
    return {
      created: false,
      alreadyCheckedIn: true,
      checkin: mapCheckinRow(existingToday),
      summary: getMorningCheckinSummary(db, userId, { now: nowDate }),
    };
  }

  const ins = db
    .prepare(
      `INSERT INTO morning_checkins (
         user_id, session_id, subject_id, quiz_id, mode,
         checkin_date, checked_in_at, local_time, status, delta_seconds, is_first_of_day
       ) VALUES (?, NULL, NULL, NULL, 'manual', ?, ?, ?, ?, ?, 1)`
    )
    .run(
      userId,
      meta.checkinDate,
      meta.checkedInAt,
      meta.localTime,
      meta.status,
      meta.deltaSeconds
    );

  const insertedRow = db
    .prepare(`${CHECKIN_ROW_SELECT} WHERE mc.id = ?`)
    .get(Number(ins.lastInsertRowid)) as RawCheckinRow;

  return {
    created: true,
    alreadyCheckedIn: false,
    checkin: mapCheckinRow(insertedRow),
    summary: getMorningCheckinSummary(db, userId, { now: nowDate }),
  };
}

export function getMorningCheckinSummary(
  db: DatabaseSync,
  userId: number,
  options: {
    limit?: number;
    firstOnly?: boolean;
    status?: CheckinStatus;
    now?: Date;
  } = {}
): MorningCheckinSummary {
  const nowDate = options.now ?? new Date();
  const nowMeta = evaluateMorningCheckin(nowDate);
  const limit = Math.max(1, Math.min(100, Number(options.limit) || 30));

  const dailyRows = db
    .prepare(
      `SELECT checkin_date AS checkinDate, status
       FROM morning_checkins
       WHERE user_id = ? AND is_first_of_day = 1
       ORDER BY checkin_date ASC`
    )
    .all(userId) as Array<{ checkinDate: string; status: CheckinStatus }>;

  let beforeDays = 0;
  let onTimeDays = 0;
  let afterDays = 0;
  const dayStatusMap = new Map<string, CheckinStatus>();

  let bestStreak = 0;
  let runningStreak = 0;
  let prevQualifyingDate: string | null = null;

  for (const row of dailyRows) {
    dayStatusMap.set(row.checkinDate, row.status);
    if (row.status === 'before') beforeDays += 1;
    else if (row.status === 'on_time') onTimeDays += 1;
    else afterDays += 1;

    if (row.status === 'before' || row.status === 'on_time') {
      if (
        prevQualifyingDate &&
        addDaysIso(prevQualifyingDate, 1) === row.checkinDate
      ) {
        runningStreak += 1;
      } else {
        runningStreak = 1;
      }
      prevQualifyingDate = row.checkinDate;
      if (runningStreak > bestStreak) bestStreak = runningStreak;
    } else {
      runningStreak = 0;
      prevQualifyingDate = null;
    }
  }

  let currentStreak = 0;
  const todayStatus = dayStatusMap.get(nowMeta.checkinDate);
  if (todayStatus !== 'after') {
    let cursor = todayStatus
      ? nowMeta.checkinDate
      : addDaysIso(nowMeta.checkinDate, -1);
    while (true) {
      const st = dayStatusMap.get(cursor);
      if (st === 'before' || st === 'on_time') {
        currentStreak += 1;
        cursor = addDaysIso(cursor, -1);
      } else {
        break;
      }
    }
  }

  const totalRow = db
    .prepare('SELECT COUNT(*) AS cnt FROM morning_checkins WHERE user_id = ?')
    .get(userId) as { cnt: number };

  const todayRow = db
    .prepare(
      `${CHECKIN_ROW_SELECT}
       WHERE mc.user_id = ? AND mc.checkin_date = ? AND mc.is_first_of_day = 1
       LIMIT 1`
    )
    .get(userId, nowMeta.checkinDate) as RawCheckinRow | undefined;

  const todayCheckin = todayRow ? mapCheckinRow(todayRow) : null;

  const whereParts = ['mc.user_id = ?'];
  const params: Array<string | number> = [userId];

  if (options.firstOnly) {
    whereParts.push('mc.is_first_of_day = 1');
  }
  if (options.status) {
    whereParts.push('mc.status = ?');
    params.push(options.status);
  }
  params.push(limit);

  const logRows = db
    .prepare(
      `${CHECKIN_ROW_SELECT}
       WHERE ${whereParts.join(' AND ')}
       ORDER BY mc.checked_in_at DESC, mc.id DESC
       LIMIT ?`
    )
    .all(...params) as RawCheckinRow[];

  return {
    timezone: CHECKIN_TIMEZONE,
    targetTime: `${String(CHECKIN_TARGET_HOUR).padStart(2, '0')}:00`,
    onTimeWindowMinutes: CHECKIN_ON_TIME_WINDOW_MINUTES,
    todayDate: nowMeta.checkinDate,
    serverNowLocal: nowMeta.localTime,
    todayCheckin,
    streak: {
      current: currentStreak,
      best: bestStreak,
    },
    stats: {
      totalDays: dailyRows.length,
      beforeDays,
      onTimeDays,
      afterDays,
      totalLogs: Number(totalRow.cnt),
    },
    encouragement: buildEncouragementMessage(
      todayCheckin,
      currentStreak,
      nowMeta
    ),
    logs: logRows.map(mapCheckinRow),
  };
}

export function deleteUserCheckins(db: DatabaseSync, userId: number): number {
  const res = db
    .prepare('DELETE FROM morning_checkins WHERE user_id = ?')
    .run(userId);
  return Number(res.changes);
}
