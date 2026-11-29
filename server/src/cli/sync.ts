import { createDatabase, DEFAULT_QUIZ_DOC_DIR } from '../db/connection.ts';
import { syncQuizDocDirectory } from '../services/syncService.ts';

const db = createDatabase();
try {
  const report = syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
  console.log('=== Quiz Sync Report ===');
  console.log(
    `Môn học: ${report.subjectsTotal} (mới: ${report.subjectsCreated})`
  );
  console.log(
    `Bộ đề đã quét: ${report.quizzesProcessed} | Tạo mới: ${report.quizzesCreated} | Cập nhật: ${report.quizzesUpdated} | Không đổi: ${report.quizzesUnchanged} | Lỗi: ${report.quizzesFailed}`
  );
  console.log(`Tổng số câu hỏi hoạt động trong DB: ${report.questionsTotal}`);
  for (const item of report.details) {
    console.log(
      `- [${item.status.toUpperCase()}] ${item.subjectName} / ${item.title} (${item.totalQuestions} câu)${item.message ? ` -> ${item.message}` : ''}`
    );
  }
  if (report.quizzesFailed > 0) {
    process.exitCode = 1;
  }
} finally {
  db.close();
}
