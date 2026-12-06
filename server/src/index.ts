import fs from 'node:fs';
import path from 'node:path';
import { createAppServer } from './app.ts';
import {
  createDatabase,
  DEFAULT_QUIZ_DOC_DIR,
  PROJECT_ROOT,
} from './db/connection.ts';
import { syncQuizDocDirectory } from './services/syncService.ts';

function loadEnvFile(): void {
  const envPath = path.join(PROJECT_ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      if (!key || process.env[key] !== undefined) continue;
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
        (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
      ) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  } catch {
    // Ignore unreadable .env file
  }
}

loadEnvFile();

const PORT = Number.parseInt(process.env.PORT || '3000', 10);
const HOST = process.env.HOST || '0.0.0.0';

const db = createDatabase();

// Sync any new or changed files in quiz_doc/ on startup
const report = syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
console.log(
  `[Sync] Môn học: ${report.subjectsTotal} | Bộ đề: ${report.quizzesProcessed} (mới: ${report.quizzesCreated}, cập nhật: ${report.quizzesUpdated}, lỗi: ${report.quizzesFailed}) | Câu hỏi: ${report.questionsTotal}`
);

const server = createAppServer({ db, quizDocDir: DEFAULT_QUIZ_DOC_DIR });

server.listen(PORT, HOST, () => {
  console.log(`Quiz Host Server đang chạy tại http://localhost:${PORT}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
