import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '..', '..', '..');
export const DEFAULT_DB_PATH = path.join(PROJECT_ROOT, 'data', 'quiz_host.db');
export const DEFAULT_QUIZ_DOC_DIR = path.join(PROJECT_ROOT, 'quiz_doc');
export const DEFAULT_MEDIA_DIR = path.join(PROJECT_ROOT, 'data', 'media');

export function hashPassword(password: string, existingSalt?: string): string {
  const salt = existingSalt ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, hashHex] = storedHash.split(':');
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hashHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

export function createDatabase(dbPath?: string): DatabaseSync {
  const resolvedPath = dbPath ?? process.env.QUIZ_DB_PATH ?? DEFAULT_DB_PATH;
  if (resolvedPath !== ':memory:') {
    fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
  }

  const db = new DatabaseSync(resolvedPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  initSchema(db);
  seedDefaultAdmin(db);
  return db;
}

export function initSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS subjects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS quizzes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      slug TEXT NOT NULL,
      title TEXT NOT NULL,
      source_path TEXT NOT NULL DEFAULT '',
      content_hash TEXT NOT NULL DEFAULT '',
      exam_question_count INTEGER NOT NULL DEFAULT 40,
      time_limit_sec INTEGER NOT NULL DEFAULT 2700,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(subject_id, slug)
    );

    CREATE TABLE IF NOT EXISTS chapters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
      chapter_index INTEGER NOT NULL,
      title TEXT NOT NULL,
      UNIQUE(quiz_id, chapter_index)
    );

    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
      chapter_id INTEGER NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
      num INTEGER NOT NULL,
      question_type TEXT NOT NULL DEFAULT 'single',
      stem_md TEXT NOT NULL,
      options_json TEXT NOT NULL,
      correct_option_ids_json TEXT NOT NULL,
      ref_md TEXT NOT NULL DEFAULT '',
      natural_key TEXT NOT NULL,
      content_hash TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      UNIQUE(quiz_id, natural_key)
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password_hash TEXT,
      role TEXT NOT NULL DEFAULT 'guest',
      guest_token TEXT UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS quiz_sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
      mode TEXT NOT NULL,
      shuffle_options INTEGER NOT NULL DEFAULT 0,
      question_order_json TEXT NOT NULL,
      option_orders_json TEXT NOT NULL,
      started_at TEXT NOT NULL,
      expires_at TEXT,
      submitted_at TEXT,
      score REAL,
      total_questions INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS session_answers (
      session_id TEXT NOT NULL REFERENCES quiz_sessions(id) ON DELETE CASCADE,
      question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
      selected_option_ids_json TEXT NOT NULL,
      is_correct INTEGER,
      answered_at TEXT NOT NULL,
      PRIMARY KEY (session_id, question_id)
    );

    CREATE TABLE IF NOT EXISTS user_question_stats (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
      attempts INTEGER NOT NULL DEFAULT 0,
      wrong_count INTEGER NOT NULL DEFAULT 0,
      last_is_correct INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, question_id)
    );

    CREATE TABLE IF NOT EXISTS morning_checkins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      session_id TEXT REFERENCES quiz_sessions(id) ON DELETE SET NULL,
      subject_id INTEGER REFERENCES subjects(id) ON DELETE SET NULL,
      quiz_id INTEGER REFERENCES quizzes(id) ON DELETE SET NULL,
      mode TEXT NOT NULL DEFAULT 'practice',
      checkin_date TEXT NOT NULL,
      checked_in_at TEXT NOT NULL,
      local_time TEXT NOT NULL,
      status TEXT NOT NULL,
      delta_seconds INTEGER NOT NULL,
      is_first_of_day INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS sql_lab_progress (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      exercise_id TEXT NOT NULL,
      passed INTEGER NOT NULL DEFAULT 0,
      attempts INTEGER NOT NULL DEFAULT 0,
      last_sql TEXT NOT NULL DEFAULT '',
      last_engine TEXT NOT NULL DEFAULT 'sqlite-tsql',
      solved_at TEXT,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, exercise_id)
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS study_tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      task_date TEXT NOT NULL,
      start_time TEXT,
      end_time TEXT,
      all_day INTEGER NOT NULL DEFAULT 0,
      color TEXT NOT NULL DEFAULT 'blue',
      task_type TEXT NOT NULL DEFAULT 'study',
      repeat_rule TEXT NOT NULL DEFAULT 'none',
      subject_slug TEXT,
      quiz_id INTEGER REFERENCES quizzes(id) ON DELETE SET NULL,
      target_questions INTEGER,
      is_completed INTEGER NOT NULL DEFAULT 0,
      completed_at TEXT,
      source_session_id TEXT REFERENCES quiz_sessions(id) ON DELETE SET NULL,
      source_task_id INTEGER REFERENCES study_tasks(id) ON DELETE SET NULL,
      remind_tomorrow INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS media_job_diagrams (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL REFERENCES media_jobs(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      original_name TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      file_path TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS media_jobs (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      original_name TEXT NOT NULL,
      media_kind TEXT NOT NULL DEFAULT 'video',
      mode TEXT NOT NULL DEFAULT 'audio_and_text',
      language TEXT NOT NULL DEFAULT 'vi',
      model TEXT NOT NULL DEFAULT 'gemini-2.5-flash',
      status TEXT NOT NULL DEFAULT 'queued',
      progress INTEGER NOT NULL DEFAULT 0,
      stage_label TEXT NOT NULL DEFAULT 'Đang chờ xử lý...',
      source_path TEXT,
      source_size_bytes INTEGER NOT NULL DEFAULT 0,
      audio_path TEXT,
      audio_size_bytes INTEGER NOT NULL DEFAULT 0,
      duration_sec REAL,
      transcript_text TEXT NOT NULL DEFAULT '',
      transcript_segments_json TEXT NOT NULL DEFAULT '[]',
      transcript_srt TEXT NOT NULL DEFAULT '',
      error_message TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS media_job_diagrams (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL REFERENCES media_jobs(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      original_name TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      file_path TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audio_review_progress (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject_slug TEXT NOT NULL,
      item_id TEXT NOT NULL,
      mastered INTEGER NOT NULL DEFAULT 0,
      play_count INTEGER NOT NULL DEFAULT 0,
      last_played_at TEXT,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, subject_slug, item_id)
    );

    CREATE INDEX IF NOT EXISTS idx_quizzes_subject ON quizzes(subject_id);
    CREATE INDEX IF NOT EXISTS idx_questions_quiz_active ON questions(quiz_id, is_active);
    CREATE INDEX IF NOT EXISTS idx_questions_chapter ON questions(chapter_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON quiz_sessions(user_id, started_at DESC);
    CREATE INDEX IF NOT EXISTS idx_stats_user_wrong ON user_question_stats(user_id, last_is_correct, wrong_count);
    CREATE INDEX IF NOT EXISTS idx_checkins_user_date ON morning_checkins(user_id, checkin_date DESC, checked_in_at DESC);
    CREATE INDEX IF NOT EXISTS idx_sql_lab_progress_user ON sql_lab_progress(user_id, passed);
    CREATE INDEX IF NOT EXISTS idx_tasks_user_date ON study_tasks(user_id, task_date ASC, all_day DESC, start_time ASC);
    CREATE INDEX IF NOT EXISTS idx_media_jobs_user ON media_jobs(user_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_media_diagrams_job ON media_job_diagrams(job_id, sort_order, created_at);
    CREATE INDEX IF NOT EXISTS idx_audio_review_user_subj ON audio_review_progress(user_id, subject_slug);

    INSERT OR IGNORE INTO audio_review_progress (
      user_id, subject_slug, item_id, mastered, play_count, last_played_at, updated_at
    )
    SELECT
      user_id, 'he-dieu-hanh', item_id, mastered, play_count, last_played_at, updated_at
    FROM audio_review_progress
    WHERE subject_slug = 'he-dieu-hanh-win-linux';

    DELETE FROM audio_review_progress
    WHERE subject_slug = 'he-dieu-hanh-win-linux';
  `);
}

function seedDefaultAdmin(db: DatabaseSync): void {
  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get('admin') as { id: number } | undefined;
  if (existing) return;

  const defaultPass = process.env.ADMIN_PASSWORD || 'admin123';
  const passHash = hashPassword(defaultPass);
  db.prepare(
    'INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)'
  ).run('admin', passHash, 'admin');
}
