import { createAppServer } from './app.ts';
import { createDatabase, DEFAULT_QUIZ_DOC_DIR } from './db/connection.ts';
import { syncQuizDocDirectory } from './services/syncService.ts';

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
