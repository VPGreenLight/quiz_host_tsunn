import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { createAppServer } from '../src/app.ts';
import {
  createDatabase,
  DEFAULT_QUIZ_DOC_DIR,
  PROJECT_ROOT,
} from '../src/db/connection.ts';
import { parseQuizMarkdown } from '../src/parser/markdownParser.ts';
import {
  evaluateMorningCheckin,
  getMorningCheckinSummary,
  recordManualCheckin,
} from '../src/services/checkinService.ts';
import { createSession } from '../src/services/sessionService.ts';
import { syncQuizDocDirectory } from '../src/services/syncService.ts';

async function startTestContext() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'quiz-host-test-'));
  const tmpQuizDoc = path.join(tmpDir, 'quiz_doc');
  fs.mkdirSync(tmpQuizDoc, { recursive: true });

  const db = createDatabase(':memory:');
  const server = createAppServer({ db, quizDocDir: tmpQuizDoc });

  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve());
  });

  const addr = server.address();
  if (!addr || typeof addr === 'string') {
    throw new Error('Failed to bind test server');
  }
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  return {
    db,
    server,
    baseUrl,
    tmpQuizDoc,
    async cleanup() {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      db.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

test('Markdown Parser: đọc đúng định dạng câu hỏi kỹ thuật có SQL và LaTeX', () => {
  const md = `---
title: Kiểm tra CSDL & Mật mã
exam_question_count: 20
time_limit_minutes: 30
---

# Kiểm tra CSDL & Mật mã

## Phần 1: Cơ sở dữ liệu

### Câu 1

Cho truy vấn SQL sau:

\`\`\`sql
SELECT * FROM users WHERE balance > 100;
\`\`\`

Lệnh trên thực hiện điều gì?

- A. Xóa bảng users
- **B. Lấy các dòng có balance lớn hơn 100**
- C. Cập nhật balance
- D. Tạo chỉ mục mới

> **Đáp án đúng:** **B.** Lấy các dòng có balance lớn hơn 100
> *Căn cứ:* Giáo trình CSDL chương 3.

## Phần 2: Mật mã học

### Câu 2

Tính $\\phi(15)$ trong hệ mật RSA ($p=3, q=5$):

- A. 15
- B. 10
- **C. 8**
- D. 12

> **Đáp án đúng:** **C.** 8
> *Căn cứ:* $\\phi(n) = (p-1)(q-1) = 2 \\times 4 = 8$.
`;

  const parsed = parseQuizMarkdown(md, { filename: 'csdl-crypto.md' });
  assert.equal(parsed.title, 'Kiểm tra CSDL & Mật mã');
  assert.equal(parsed.examQuestionCount, 20);
  assert.equal(parsed.timeLimitSec, 1800);
  assert.equal(parsed.chapters.length, 2);
  assert.equal(parsed.questions.length, 2);
  assert.equal(parsed.issues.filter((i) => i.level === 'error').length, 0);
  assert.deepEqual(parsed.questions[0].correctOptionIds, ['opt_B']);
  assert.deepEqual(parsed.questions[1].correctOptionIds, ['opt_C']);
  assert.match(parsed.questions[0].stemMd, /SELECT \* FROM users/);
  assert.match(parsed.questions[1].stemMd, /\\phi\(15\)/);
});

test('Markdown Parser: phát hiện lỗi mâu thuẫn đáp án và thiếu phương án', () => {
  const badMd = `# Đề lỗi

### Câu 1
Câu hỏi bị mâu thuẫn đáp án?
- **A. Đúng theo in đậm**
- B. Sai

> **Đáp án đúng:** **B.** Sai

### Câu 2
Câu hỏi thiếu lựa chọn?
- A. Chỉ có 1 lựa chọn

> **Đáp án đúng:** **A.** Chỉ có 1 lựa chọn
`;

  const parsed = parseQuizMarkdown(badMd);
  const errors = parsed.issues.filter((i) => i.level === 'error');
  assert.ok(errors.length >= 2);
  assert.ok(errors.some((e) => e.message.includes('Mâu thuẫn')));
  assert.ok(errors.some((e) => e.message.includes('ít nhất 2 phương án')));
});

test('Sync Service: đồng bộ 100% kho quiz_doc thực tế không lỗi và idempotent', () => {
  const db = createDatabase(':memory:');
  try {
    const first = syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
    assert.equal(first.subjectsTotal, 5);
    assert.ok(first.quizzesProcessed >= 8);
    assert.equal(first.quizzesCreated, first.quizzesProcessed);
    assert.equal(first.quizzesFailed, 0);
    assert.ok(first.questionsTotal >= 2123);

    // Lần 2 không đổi -> unchanged toàn bộ
    const second = syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
    assert.equal(second.quizzesUnchanged, first.quizzesProcessed);
    assert.equal(second.quizzesUpdated, 0);
  } finally {
    db.close();
  }
});

test('Server API: Exam ẩn đáp án trước khi nộp, đảo A/B/C/D vẫn chấm chính xác, hỗ trợ Practice & Wrong Review', async () => {
  const ctx = await startTestContext();
  try {
    // Sync dữ liệu thật vào DB test
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    // 1. Lấy danh sách môn & bộ đề
    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    assert.ok(guestToken);
    const subjData = (await subjRes.json()) as {
      subjects: Array<{ slug: string; questionCount: number }>;
    };
    const lsd = subjData.subjects.find((s) => s.slug === 'lich-su-dang');
    assert.ok(lsd);
    assert.equal(lsd.questionCount, 1097);

    const linuxSubj = subjData.subjects.find(
      (s) => s.slug === 'he-dieu-hanh-win-linux'
    );
    assert.ok(linuxSubj);
    assert.equal(linuxSubj.questionCount, 420);

    const linuxQuizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/he-dieu-hanh-win-linux/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    assert.equal(linuxQuizzesRes.status, 200);
    const linuxQuizzesData = (await linuxQuizzesRes.json()) as {
      quizzes: Array<{
        slug: string;
        totalQuestions: number;
        chapters: Array<{ id: number }>;
      }>;
    };
    assert.deepEqual(
      linuxQuizzesData.quizzes.map((q) => q.slug).sort(),
      [
        'he-dieu-hanh-window-linux-nhom-c101-45-cau',
        'he-dieu-hanh-windows-linux-ngan-hang-chuong-1-8',
      ]
    );
    const osBank = linuxQuizzesData.quizzes.find(
      (q) => q.slug === 'he-dieu-hanh-windows-linux-ngan-hang-chuong-1-8'
    )!;
    assert.equal(osBank.totalQuestions, 375);
    assert.equal(osBank.chapters.length, 8);

    const cryptoSubj = subjData.subjects.find(
      (s) => s.slug === 'mat-ma-hoc-co-so'
    );
    assert.ok(cryptoSubj);
    assert.equal(cryptoSubj.questionCount, 173);

    const cryptoQuizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/mat-ma-hoc-co-so/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    assert.equal(cryptoQuizzesRes.status, 200);
    const cryptoQuizzesData = (await cryptoQuizzesRes.json()) as {
      quizzes: Array<{
        slug: string;
        totalQuestions: number;
        chapters: Array<{ chapterIndex: number; questionCount: number }>;
      }>;
    };
    assert.deepEqual(
      cryptoQuizzesData.quizzes.map((q) => q.slug),
      ['mat-ma-hoc-co-so-ngan-hang-chuong-1-3']
    );
    const cryptoBank = cryptoQuizzesData.quizzes[0];
    assert.equal(cryptoBank.totalQuestions, 173);
    assert.deepEqual(
      cryptoBank.chapters.map((c) => c.questionCount),
      [30, 74, 69]
    );

    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number; slug: string; totalQuestions: number }>;
    };
    assert.deepEqual(
      quizzesData.quizzes.map((q) => q.slug).sort(),
      [
        '270-cau-lich-su-dang-chuan',
        'lich-su-dang-ngan-hang-chuong-1-3',
        'lms',
        'lsd-gui-sv-bo-sung',
        'ptit-2025-trac-nghiem-lich-su-dang',
      ]
    );
    const q270 = quizzesData.quizzes.find((q) =>
      q.slug.includes('270-cau-lich-su-dang')
    );
    assert.ok(q270);
    assert.equal(q270.totalQuestions, 270);
    const qPtit = quizzesData.quizzes.find(
      (q) => q.slug === 'ptit-2025-trac-nghiem-lich-su-dang'
    );
    assert.ok(qPtit);
    assert.equal(qPtit.totalQuestions, 86);
    const qBoSung = quizzesData.quizzes.find(
      (q) => q.slug === 'lsd-gui-sv-bo-sung'
    );
    assert.ok(qBoSung);
    assert.equal(qBoSung.totalQuestions, 28);

    // 2. Tạo phiên Thi thử (random 5 câu, đảo đáp án)
    const createExamRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: q270.id,
        mode: 'random',
        limit: 5,
        shuffleQuestions: true,
        shuffleOptions: true,
        timeLimitSec: 600,
      }),
    });
    assert.equal(createExamRes.status, 201);
    const examSession = (await createExamRes.json()) as {
      id: string;
      totalQuestions: number;
      questions: Array<{
        questionId: number;
        options: Array<{ optionId: string; displayKey: string }>;
        correctOptionIds?: string[];
        refMd?: string;
        isCorrect?: boolean | null;
      }>;
    };
    assert.equal(examSession.totalQuestions, 5);

    // Đảm bảo không rò rỉ đáp án hay giải thích khi đang thi thử
    for (const q of examSession.questions) {
      assert.equal(q.correctOptionIds, undefined);
      assert.equal(q.refMd, undefined);
      assert.equal(q.isCorrect, undefined);
    }

    // Lấy đáp án đúng thực tế từ DB để kiểm chứng server chấm đúng dù đã đảo option
    const dbCorrectRow = ctx.db
      .prepare('SELECT correct_option_ids_json FROM questions WHERE id = ?')
      .get(examSession.questions[0].questionId) as {
      correct_option_ids_json: string;
    };
    const firstTrueOptId = (
      JSON.parse(dbCorrectRow.correct_option_ids_json) as string[]
    )[0];

    // Chọn đúng câu 1
    const ans1Res = await fetch(
      `${ctx.baseUrl}/api/sessions/${examSession.id}/answer`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-guest-token': guestToken,
        },
        body: JSON.stringify({
          questionId: examSession.questions[0].questionId,
          selectedOptionIds: [firstTrueOptId],
        }),
      }
    );
    const ans1Data = (await ans1Res.json()) as Record<string, unknown>;
    assert.equal(ans1Data.saved, true);
    assert.equal('isCorrect' in ans1Data, false);
    assert.equal('correctOptionIds' in ans1Data, false);

    // Chọn sai câu 2
    const dbCorrectRow2 = ctx.db
      .prepare('SELECT correct_option_ids_json FROM questions WHERE id = ?')
      .get(examSession.questions[1].questionId) as {
      correct_option_ids_json: string;
    };
    const secondTrueOptId = (
      JSON.parse(dbCorrectRow2.correct_option_ids_json) as string[]
    )[0];
    const wrongOpt = examSession.questions[1].options.find(
      (o) => o.optionId !== secondTrueOptId
    )!;

    await fetch(`${ctx.baseUrl}/api/sessions/${examSession.id}/answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        questionId: examSession.questions[1].questionId,
        selectedOptionIds: [wrongOpt.optionId],
      }),
    });

    // Nộp bài
    const submitRes = await fetch(
      `${ctx.baseUrl}/api/sessions/${examSession.id}/submit`,
      {
        method: 'POST',
        headers: { 'x-guest-token': guestToken },
      }
    );
    const submitted = (await submitRes.json()) as {
      correctCount: number;
      wrongCount: number;
      score: number;
      questions: Array<{ isCorrect?: boolean | null; correctOptionIds?: string[] }>;
    };
    assert.equal(submitted.correctCount, 1);
    assert.equal(submitted.wrongCount, 1);
    assert.equal(submitted.score, 2); // 1/5 * 10 = 2
    assert.equal(submitted.questions[0].isCorrect, true);
    assert.equal(submitted.questions[1].isCorrect, false);
    assert.ok(Array.isArray(submitted.questions[0].correctOptionIds));

    // 3. Tạo phiên Ôn tập câu sai (wrong_review) -> phải ra đúng 1 câu vừa làm sai
    const reviewRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        subjectSlug: 'lich-su-dang',
        mode: 'wrong_review',
        shuffleOptions: true,
      }),
    });
    assert.equal(reviewRes.status, 201);
    const reviewSession = (await reviewRes.json()) as {
      id: string;
      totalQuestions: number;
      questions: Array<{ questionId: number }>;
    };
    assert.equal(reviewSession.totalQuestions, 1);
    assert.equal(
      reviewSession.questions[0].questionId,
      examSession.questions[1].questionId
    );

    // Làm đúng câu đó trong practice/wrong_review -> trả kết quả ngay
    const fixRes = await fetch(
      `${ctx.baseUrl}/api/sessions/${reviewSession.id}/answer`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-guest-token': guestToken,
        },
        body: JSON.stringify({
          questionId: reviewSession.questions[0].questionId,
          selectedOptionIds: [secondTrueOptId],
        }),
      }
    );
    const fixData = (await fixRes.json()) as {
      isCorrect: boolean;
      correctOptionIds: string[];
    };
    assert.equal(fixData.isCorrect, true);
    assert.deepEqual(fixData.correctOptionIds, [secondTrueOptId]);
  } finally {
    await ctx.cleanup();
  }
});

test('Admin API: đăng nhập, preview, publish đề mới và sửa nhanh câu hỏi', async () => {
  const ctx = await startTestContext();
  try {
    // Chưa login -> 401
    const unauthRes = await fetch(`${ctx.baseUrl}/api/admin/sync`, {
      method: 'POST',
    });
    assert.equal(unauthRes.status, 401);

    // Login
    const loginRes = await fetch(`${ctx.baseUrl}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' }),
    });
    assert.equal(loginRes.status, 200);
    const loginData = (await loginRes.json()) as { token: string };
    assert.ok(loginData.token);

    const authHeaders = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${loginData.token}`,
    };

    // Tạo môn mới
    const subjRes = await fetch(`${ctx.baseUrl}/api/admin/subjects`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ name: 'Cơ sở dữ liệu' }),
    });
    assert.equal(subjRes.status, 201);

    const mdContent = `# Đề ôn SQL cơ bản

### Câu 1
Lệnh nào dùng để lọc kết quả sau khi GROUP BY?
- A. WHERE
- **B. HAVING**
- C. ORDER BY
- D. DISTINCT

> **Đáp án đúng:** **B.** HAVING
> *Căn cứ:* SQL Standard.
`;

    // Preview
    const prevRes = await fetch(`${ctx.baseUrl}/api/admin/quizzes/preview`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ filename: 'sql-co-ban.md', content: mdContent }),
    });
    const prevData = (await prevRes.json()) as {
      canPublish: boolean;
      totalQuestions: number;
    };
    assert.equal(prevData.canPublish, true);
    assert.equal(prevData.totalQuestions, 1);

    // Publish
    const pubRes = await fetch(`${ctx.baseUrl}/api/admin/quizzes/publish`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        subjectSlug: 'co-so-du-lieu',
        filename: 'sql-co-ban.md',
        content: mdContent,
        saveToDisk: true,
      }),
    });
    assert.equal(pubRes.status, 200);
    const pubData = (await pubRes.json()) as { quizId: number };
    assert.ok(
      fs.existsSync(
        path.join(ctx.tmpQuizDoc, 'Cơ sở dữ liệu', 'sql-co-ban.md')
      )
    );

    // Lấy câu hỏi để sửa nhanh
    const listQRes = await fetch(
      `${ctx.baseUrl}/api/admin/quizzes/${pubData.quizId}/questions`,
      { headers: authHeaders }
    );
    const listQData = (await listQRes.json()) as {
      questions: Array<{ id: number }>;
    };
    const qId = listQData.questions[0].id;

    const patchRes = await fetch(`${ctx.baseUrl}/api/admin/questions/${qId}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({
        stemMd: 'Lệnh SQL nào lọc nhóm sau khi GROUP BY?',
        correctOptionIds: ['opt_C'],
        refMd: 'Đã cập nhật căn cứ mới.',
      }),
    });
    assert.equal(patchRes.status, 200);
    const patchData = (await patchRes.json()) as {
      fileSynced: boolean;
      question: {
        stemMd: string;
        correctOptionIds: string[];
        refMd: string;
      };
    };
    assert.equal(patchData.fileSynced, true);
    assert.equal(patchData.question.stemMd, 'Lệnh SQL nào lọc nhóm sau khi GROUP BY?');
    assert.deepEqual(patchData.question.correctOptionIds, ['opt_C']);
    assert.equal(patchData.question.refMd, 'Đã cập nhật căn cứ mới.');

    const updatedMd = fs.readFileSync(
      path.join(ctx.tmpQuizDoc, 'Cơ sở dữ liệu', 'sql-co-ban.md'),
      'utf8'
    );
    assert.match(updatedMd, /Lệnh SQL nào lọc nhóm sau khi GROUP BY\?/);
    assert.match(updatedMd, /- \*\*C\. ORDER BY\*\*/);
    assert.match(updatedMd, /> \*\*Đáp án đúng:\*\* \*\*C\.\*\* ORDER BY/);
    assert.match(updatedMd, /> \*Căn cứ:\* Đã cập nhật căn cứ mới\./);

    // Chạy lại sync phải nhận diện là unchanged (không ghi đè ngược)
    const syncRes = await fetch(`${ctx.baseUrl}/api/admin/sync`, {
      method: 'POST',
      headers: authHeaders,
    });
    assert.equal(syncRes.status, 200);
    const syncReport = (await syncRes.json()) as {
      quizzesUnchanged: number;
      quizzesUpdated: number;
    };
    assert.equal(syncReport.quizzesUnchanged, 1);
    assert.equal(syncReport.quizzesUpdated, 0);
  } finally {
    await ctx.cleanup();
  }
});

test('Practice Range & Data Fix: hỗ trợ chọn khoảng câu (fromQuestion–toQuestion) và đáp án Chương 1–3 đã chuẩn hóa', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{
        id: number;
        slug: string;
        totalQuestions: number;
        chapters: Array<{ id: number }>;
      }>;
    };
    const lsdBank = quizzesData.quizzes.find(
      (q) => q.slug === 'lich-su-dang-ngan-hang-chuong-1-3'
    );
    assert.ok(lsdBank);
    assert.equal(lsdBank.totalQuestions, 614);
    assert.equal(lsdBank.chapters.length, 3);

    // Tạo phiên Ôn tập từ câu 27 đến câu 44 (18 câu)
    const sessionRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: lsdBank.id,
        mode: 'practice',
        fromQuestion: 27,
        toQuestion: 44,
        shuffleQuestions: false,
        shuffleOptions: false,
      }),
    });
    assert.equal(sessionRes.status, 201);
    const session = (await sessionRes.json()) as {
      totalQuestions: number;
      questions: Array<{
        num: number;
        correctOptionIds?: string[];
        options: Array<{ optionId: string; textMd: string }>;
      }>;
    };

    assert.equal(session.totalQuestions, 18);
    assert.equal(session.questions[0].num, 27);
    assert.equal(session.questions[17].num, 44);

    // Practice trả sẵn correctOptionIds để UI highlight 0ms
    const q27 = session.questions.find((q) => q.num === 27)!;
    assert.deepEqual(q27.correctOptionIds, ['opt_A']);
    const q36 = session.questions.find((q) => q.num === 36)!;
    assert.equal(
      q36.options.find((o) => o.optionId === 'opt_C')?.textMd,
      '11/1929'
    );
    const q37 = session.questions.find((q) => q.num === 37)!;
    assert.equal(
      q37.options.find((o) => o.optionId === 'opt_B')?.textMd,
      '9/1929'
    );
    const q41 = session.questions.find((q) => q.num === 41)!;
    assert.deepEqual(q41.correctOptionIds, ['opt_B']);
    const q44 = session.questions.find((q) => q.num === 44)!;
    assert.deepEqual(q44.correctOptionIds, ['opt_A']);

    // Kiểm tra 2 câu Chương 3 (#511 và #519) đã đồng bộ đáp án mới (A và C)
    const ch3SessionRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: lsdBank.id,
        mode: 'practice',
        fromQuestion: 511,
        toQuestion: 519,
        shuffleQuestions: false,
        shuffleOptions: false,
      }),
    });
    assert.equal(ch3SessionRes.status, 201);
    const ch3Session = (await ch3SessionRes.json()) as {
      questions: Array<{
        num: number;
        correctOptionIds?: string[];
        options: Array<{ optionId: string; textMd: string }>;
      }>;
    };
    const q511 = ch3Session.questions.find((q) => q.num === 511)!;
    assert.deepEqual(q511.correctOptionIds, ['opt_A']);
    assert.match(
      q511.options.find((o) => o.optionId === 'opt_A')?.textMd || '',
      /Không tạo được động lực phát triển/
    );
    const q519 = ch3Session.questions.find((q) => q.num === 519)!;
    assert.deepEqual(q519.correctOptionIds, ['opt_C']);
    assert.match(
      q519.options.find((o) => o.optionId === 'opt_C')?.textMd || '',
      /Làm giảm năng suất, chất lượng, hiệu quả/
    );
  } finally {
    await ctx.cleanup();
  }
});

test('Session Reset & Delete History: đặt lại ca thi, xóa từng phiên và xóa toàn bộ lịch sử', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number }>;
    };
    const quizId = quizzesData.quizzes[0].id;

    // Tạo 2 phiên
    const s1Res = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({ quizId, mode: 'exam', limit: 3, timeLimitSec: 300 }),
    });
    const s1 = (await s1Res.json()) as {
      id: string;
      questions: Array<{ questionId: number; options: Array<{ optionId: string }> }>;
    };

    const s2Res = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({ quizId, mode: 'practice', fromQuestion: 1, toQuestion: 3 }),
    });
    const s2 = (await s2Res.json()) as { id: string };

    // Trả lời 1 câu và nộp bài ở s1
    await fetch(`${ctx.baseUrl}/api/sessions/${s1.id}/answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        questionId: s1.questions[0].questionId,
        selectedOptionIds: [s1.questions[0].options[0].optionId],
      }),
    });
    await fetch(`${ctx.baseUrl}/api/sessions/${s1.id}/submit`, {
      method: 'POST',
      headers: { 'x-guest-token': guestToken },
    });

    // Đặt lại s1 -> answeredCount = 0, submittedAt = null, score = null
    const resetRes = await fetch(`${ctx.baseUrl}/api/sessions/${s1.id}/reset`, {
      method: 'POST',
      headers: { 'x-guest-token': guestToken },
    });
    assert.equal(resetRes.status, 200);
    const resetData = (await resetRes.json()) as {
      answeredCount: number;
      submittedAt: string | null;
      score: number | null;
      expiresAt: string | null;
    };
    assert.equal(resetData.answeredCount, 0);
    assert.equal(resetData.submittedAt, null);
    assert.equal(resetData.score, null);
    assert.ok(resetData.expiresAt);

    // Xóa riêng phiên s2
    const delS2Res = await fetch(`${ctx.baseUrl}/api/sessions/${s2.id}`, {
      method: 'DELETE',
      headers: { 'x-guest-token': guestToken },
    });
    assert.equal(delS2Res.status, 200);

    const histAfterDel = (await (
      await fetch(`${ctx.baseUrl}/api/history`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as { sessions: Array<{ id: string }> };
    assert.equal(histAfterDel.sessions.length, 1);
    assert.equal(histAfterDel.sessions[0].id, s1.id);

    // Xóa toàn bộ lịch sử & thống kê
    const clearRes = await fetch(`${ctx.baseUrl}/api/history?resetStats=true`, {
      method: 'DELETE',
      headers: { 'x-guest-token': guestToken },
    });
    assert.equal(clearRes.status, 200);

    const histFinal = (await (
      await fetch(`${ctx.baseUrl}/api/history`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as { sessions: Array<{ id: string }> };
    assert.equal(histFinal.sessions.length, 0);
  } finally {
    await ctx.cleanup();
  }
});

test('Morning Check-in 8h sáng: phân loại chính xác Trước / Đúng lúc / Sau 8h sáng theo giờ VN', () => {
  const beforeEarly = evaluateMorningCheckin('2026-12-01T07:30:00+07:00');
  assert.equal(beforeEarly.status, 'before');
  assert.equal(beforeEarly.checkinDate, '2026-12-01');
  assert.equal(beforeEarly.localTime, '07:30:00');
  assert.equal(beforeEarly.deltaSeconds, -1800);
  assert.equal(beforeEarly.statusLabel, 'Trước 8h sáng');
  assert.equal(beforeEarly.deltaLabel, 'Sớm 30 phút');

  const beforeBoundary = evaluateMorningCheckin('2026-12-01T07:59:59+07:00');
  assert.equal(beforeBoundary.status, 'before');
  assert.equal(beforeBoundary.deltaSeconds, -1);
  assert.equal(beforeBoundary.deltaLabel, 'Sớm 1 giây');

  const exactEight = evaluateMorningCheckin('2026-12-01T08:00:00+07:00');
  assert.equal(exactEight.status, 'on_time');
  assert.equal(exactEight.deltaSeconds, 0);
  assert.equal(exactEight.statusLabel, 'Đúng lúc 8h sáng');
  assert.equal(exactEight.deltaLabel, 'Chuẩn 08:00');

  const onTimeEnd = evaluateMorningCheckin('2026-12-01T08:05:00+07:00');
  assert.equal(onTimeEnd.status, 'on_time');
  assert.equal(onTimeEnd.deltaSeconds, 300);
  assert.equal(onTimeEnd.deltaLabel, 'Đúng khung 08:00–08:05');

  const justAfter = evaluateMorningCheckin('2026-12-01T08:05:01+07:00');
  assert.equal(justAfter.status, 'after');
  assert.equal(justAfter.deltaSeconds, 301);
  assert.equal(justAfter.statusLabel, 'Sau 8h sáng');
  assert.equal(justAfter.deltaLabel, 'Sau 8h sáng 5 phút');

  const lateMorning = evaluateMorningCheckin('2026-12-01T10:15:00+07:00');
  assert.equal(lateMorning.status, 'after');
  assert.equal(lateMorning.deltaSeconds, 8100);
  assert.equal(lateMorning.deltaLabel, 'Sau 8h sáng 2 giờ 15 phút');
});

test('Morning Check-in Service: ghi nhận lượt đầu ngày, chuỗi dậy sớm (streak) và bộ lọc', () => {
  const db = createDatabase(':memory:');
  try {
    syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
    const insUser = db
      .prepare('INSERT INTO users (role, guest_token) VALUES (?, ?)')
      .run('guest', 'checkin-streak-tester');
    const userId = Number(insUser.lastInsertRowid);

    const quizRow = db.prepare('SELECT id FROM quizzes LIMIT 1').get() as {
      id: number;
    };

    // Ngày 28/11: Sau 8h -> chưa đạt chuỗi
    createSession(db, userId, {
      quizId: quizRow.id,
      mode: 'practice',
      limit: 2,
      startedAt: new Date('2026-11-28T09:10:00+07:00'),
    });
    // Ngày 29/11: Trước 8h -> streak 1
    createSession(db, userId, {
      quizId: quizRow.id,
      mode: 'practice',
      limit: 2,
      startedAt: new Date('2026-11-29T07:45:00+07:00'),
    });
    // Ngày 30/11: Đúng lúc 8h -> streak 2
    createSession(db, userId, {
      quizId: quizRow.id,
      mode: 'practice',
      limit: 2,
      startedAt: new Date('2026-11-30T08:03:00+07:00'),
    });
    // Ngày 01/12 lượt 1: Trước 8h -> streak 3 (giữ thành tích trong ngày)
    const firstDec = createSession(db, userId, {
      quizId: quizRow.id,
      mode: 'practice',
      limit: 2,
      startedAt: new Date('2026-12-01T07:50:00+07:00'),
    });
    assert.equal(firstDec.checkin.isFirstOfDay, true);
    assert.equal(firstDec.checkin.status, 'before');

    // Ngày 01/12 lượt 2 (chiều): Sau 8h -> isFirstOfDay = false, không làm mất thành tích sáng 01/12
    const secondDec = createSession(db, userId, {
      quizId: quizRow.id,
      mode: 'exam',
      limit: 2,
      startedAt: new Date('2026-12-01T14:20:00+07:00'),
    });
    assert.equal(secondDec.checkin.isFirstOfDay, false);
    assert.equal(secondDec.checkin.status, 'after');

    const summaryDec1 = getMorningCheckinSummary(db, userId, {
      now: new Date('2026-12-01T15:00:00+07:00'),
    });
    assert.equal(summaryDec1.todayDate, '2026-12-01');
    assert.equal(summaryDec1.targetTime, '08:00');
    assert.equal(summaryDec1.todayCheckin?.status, 'before');
    assert.equal(summaryDec1.streak.current, 3);
    assert.equal(summaryDec1.streak.best, 3);
    assert.deepEqual(summaryDec1.stats, {
      totalDays: 4,
      beforeDays: 2,
      onTimeDays: 1,
      afterDays: 1,
      totalLogs: 5,
    });

    // Sang 02/12 chưa check-in vẫn giữ chuỗi 3 từ hôm qua
    const summaryDec2Morning = getMorningCheckinSummary(db, userId, {
      now: new Date('2026-12-02T07:55:00+07:00'),
    });
    assert.equal(summaryDec2Morning.todayCheckin, null);
    assert.equal(summaryDec2Morning.streak.current, 3);
    assert.equal(summaryDec2Morning.streak.best, 3);

    // Bộ lọc firstOnly & status
    const firstOnlySummary = getMorningCheckinSummary(db, userId, {
      firstOnly: true,
      now: new Date('2026-12-01T15:00:00+07:00'),
    });
    assert.equal(firstOnlySummary.logs.length, 4);

    const beforeOnlySummary = getMorningCheckinSummary(db, userId, {
      status: 'before',
      now: new Date('2026-12-01T15:00:00+07:00'),
    });
    assert.equal(beforeOnlySummary.logs.length, 2);
    assert.ok(beforeOnlySummary.logs.every((l) => l.status === 'before'));

    // Nếu 02/12 lượt đầu làm bài sau 8h -> current streak về 0, best vẫn là 3
    createSession(db, userId, {
      quizId: quizRow.id,
      mode: 'practice',
      limit: 2,
      startedAt: new Date('2026-12-02T09:00:00+07:00'),
    });
    const summaryDec2Broken = getMorningCheckinSummary(db, userId, {
      now: new Date('2026-12-02T09:05:00+07:00'),
    });
    assert.equal(summaryDec2Broken.streak.current, 0);
    assert.equal(summaryDec2Broken.streak.best, 3);
  } finally {
    db.close();
  }
});

test('Morning Check-in API: tự log khi bắt đầu làm bài, giữ log khi xóa 1 phiên và xóa sạch khi reset toàn bộ tiến độ', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number }>;
    };
    const quizId = quizzesData.quizzes[0].id;

    // Tạo phiên làm bài -> SessionView trả về checkin
    const sRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({ quizId, mode: 'practice', fromQuestion: 1, toQuestion: 3 }),
    });
    assert.equal(sRes.status, 201);
    const session = (await sRes.json()) as {
      id: string;
      checkin: {
        checkinDate: string;
        localTime: string;
        status: string;
        statusLabel: string;
        isFirstOfDay: boolean;
      };
    };
    assert.ok(session.checkin);
    assert.match(session.checkin.checkinDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(session.checkin.localTime, /^\d{2}:\d{2}:\d{2}$/);
    assert.ok(['before', 'on_time', 'after'].includes(session.checkin.status));
    assert.equal(session.checkin.isFirstOfDay, true);

    // GET /api/checkins trả về log đã ghi
    const checkinsRes = await fetch(`${ctx.baseUrl}/api/checkins`, {
      headers: { 'x-guest-token': guestToken },
    });
    assert.equal(checkinsRes.status, 200);
    const checkinsData = (await checkinsRes.json()) as {
      stats: { totalLogs: number; totalDays: number };
      todayCheckin: { sessionId: string | null } | null;
      logs: Array<{ sessionId: string | null }>;
    };
    assert.equal(checkinsData.stats.totalLogs, 1);
    assert.equal(checkinsData.stats.totalDays, 1);
    assert.equal(checkinsData.todayCheckin?.sessionId, session.id);
    assert.equal(checkinsData.logs.length, 1);

    // GET /api/history cũng gắn kèm thông tin checkin
    const histRes = await fetch(`${ctx.baseUrl}/api/history`, {
      headers: { 'x-guest-token': guestToken },
    });
    const histData = (await histRes.json()) as {
      sessions: Array<{ id: string; checkin?: { status: string } }>;
    };
    assert.equal(histData.sessions.length, 1);
    assert.equal(histData.sessions[0].checkin?.status, session.checkin.status);

    // Xóa 1 phiên -> log check-in vẫn được giữ lại (session_id về null)
    const delRes = await fetch(`${ctx.baseUrl}/api/sessions/${session.id}`, {
      method: 'DELETE',
      headers: { 'x-guest-token': guestToken },
    });
    assert.equal(delRes.status, 200);

    const checkinsAfterDel = (await (
      await fetch(`${ctx.baseUrl}/api/checkins`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as {
      stats: { totalLogs: number };
      logs: Array<{ sessionId: string | null }>;
    };
    assert.equal(checkinsAfterDel.stats.totalLogs, 1);
    assert.equal(checkinsAfterDel.logs[0].sessionId, null);

    // Đặt lại toàn bộ tiến độ (resetStats=true) -> xóa sạch log check-in
    const clearAllRes = await fetch(
      `${ctx.baseUrl}/api/history?resetStats=true`,
      {
        method: 'DELETE',
        headers: { 'x-guest-token': guestToken },
      }
    );
    assert.equal(clearAllRes.status, 200);

    const checkinsFinal = (await (
      await fetch(`${ctx.baseUrl}/api/checkins`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as {
      stats: { totalLogs: number; totalDays: number };
      logs: Array<unknown>;
    };
    assert.equal(checkinsFinal.stats.totalLogs, 0);
    assert.equal(checkinsFinal.stats.totalDays, 0);
    assert.equal(checkinsFinal.logs.length, 0);
  } finally {
    await ctx.cleanup();
  }
});

test('Morning Check-in Manual Button: ấn nút điểm danh trước khi làm bài giữ nguyên thành tích trước 8h', () => {
  const db = createDatabase(':memory:');
  try {
    syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
    const insUser = db
      .prepare('INSERT INTO users (role, guest_token) VALUES (?, ?)')
      .run('guest', 'manual-checkin-tester');
    const userId = Number(insUser.lastInsertRowid);

    const quizRow = db.prepare('SELECT id FROM quizzes LIMIT 1').get() as {
      id: number;
    };

    // 1. Người học ấn nút check-in lúc 07:55 trước khi ngồi làm đề dài 50 câu
    const firstClick = recordManualCheckin(
      db,
      userId,
      new Date('2026-12-01T07:55:00+07:00')
    );
    assert.equal(firstClick.created, true);
    assert.equal(firstClick.alreadyCheckedIn, false);
    assert.equal(firstClick.checkin.source, 'manual');
    assert.equal(firstClick.checkin.status, 'before');
    assert.equal(firstClick.checkin.isFirstOfDay, true);
    assert.equal(firstClick.summary.streak.current, 1);
    assert.equal(firstClick.summary.stats.totalLogs, 1);

    // 2. Ấn lại lần 2 cùng ngày -> không tạo bản ghi trùng
    const secondClick = recordManualCheckin(
      db,
      userId,
      new Date('2026-12-01T08:02:00+07:00')
    );
    assert.equal(secondClick.created, false);
    assert.equal(secondClick.alreadyCheckedIn, true);
    assert.equal(secondClick.checkin.localTime, '07:55:00');
    assert.equal(secondClick.summary.stats.totalLogs, 1);

    // 3. Làm đề lúc 08:10 -> không ghi đè thành tích trước 8h từ nút check-in
    const lateSession = createSession(db, userId, {
      quizId: quizRow.id,
      mode: 'practice',
      limit: 3,
      startedAt: new Date('2026-12-01T08:10:00+07:00'),
    });
    assert.equal(lateSession.checkin.isFirstOfDay, false);
    assert.equal(lateSession.checkin.status, 'after');

    const summary = getMorningCheckinSummary(db, userId, {
      now: new Date('2026-12-01T08:30:00+07:00'),
    });
    assert.equal(summary.todayCheckin?.status, 'before');
    assert.equal(summary.todayCheckin?.source, 'manual');
    assert.equal(summary.streak.current, 1);
    assert.equal(summary.stats.totalDays, 1);
    assert.equal(summary.stats.beforeDays, 1);
    assert.equal(summary.stats.totalLogs, 2);
    assert.equal(summary.logs[0].source, 'session');
    assert.equal(summary.logs[1].source, 'manual');
  } finally {
    db.close();
  }
});

test('POST /api/checkins: HTTP 201 lần đầu, HTTP 200 nếu hôm nay đã check-in và không trùng với lượt vào làm bài', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number }>;
    };
    const quizId = quizzesData.quizzes[0].id;

    // Lần 1 ấn nút check-in -> 201
    const c1Res = await fetch(`${ctx.baseUrl}/api/checkins`, {
      method: 'POST',
      headers: { 'x-guest-token': guestToken },
    });
    assert.equal(c1Res.status, 201);
    const c1 = (await c1Res.json()) as {
      created: boolean;
      alreadyCheckedIn: boolean;
      checkin: { source: string; isFirstOfDay: boolean };
      summary: { stats: { totalDays: number; totalLogs: number } };
    };
    assert.equal(c1.created, true);
    assert.equal(c1.alreadyCheckedIn, false);
    assert.equal(c1.checkin.source, 'manual');
    assert.equal(c1.checkin.isFirstOfDay, true);
    assert.equal(c1.summary.stats.totalDays, 1);
    assert.equal(c1.summary.stats.totalLogs, 1);

    // Lần 2 ấn lại trong ngày -> 200
    const c2Res = await fetch(`${ctx.baseUrl}/api/checkins`, {
      method: 'POST',
      headers: { 'x-guest-token': guestToken },
    });
    assert.equal(c2Res.status, 200);
    const c2 = (await c2Res.json()) as {
      created: boolean;
      alreadyCheckedIn: boolean;
      summary: { stats: { totalLogs: number } };
    };
    assert.equal(c2.created, false);
    assert.equal(c2.alreadyCheckedIn, true);
    assert.equal(c2.summary.stats.totalLogs, 1);

    // Tạo phiên làm bài sau đó -> isFirstOfDay = false
    const sRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({ quizId, mode: 'practice', fromQuestion: 1, toQuestion: 2 }),
    });
    assert.equal(sRes.status, 201);
    const session = (await sRes.json()) as {
      checkin: { isFirstOfDay: boolean };
    };
    assert.equal(session.checkin.isFirstOfDay, false);
  } finally {
    await ctx.cleanup();
  }
});

test('Practice Session Completion: chốt hoàn thành phiên ôn tập, tính điểm lịch sử và không đúp thống kê', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number }>;
    };
    const quizId = quizzesData.quizzes[0].id;

    // Tạo phiên Ôn tập (practice) 3 câu
    const createRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId,
        mode: 'practice',
        fromQuestion: 1,
        toQuestion: 3,
      }),
    });
    assert.equal(createRes.status, 201);
    const session = (await createRes.json()) as {
      id: string;
      totalQuestions: number;
      questions: Array<{
        questionId: number;
        options: Array<{ optionId: string }>;
      }>;
    };
    assert.equal(session.totalQuestions, 3);

    // Trả lời 2 câu đúng, 1 câu sai
    for (let i = 0; i < 3; i++) {
      const q = session.questions[i];
      const row = ctx.db
        .prepare('SELECT correct_option_ids_json FROM questions WHERE id = ?')
        .get(q.questionId) as { correct_option_ids_json: string };
      const trueOptId = (JSON.parse(row.correct_option_ids_json) as string[])[0];
      const pickedOptId =
        i < 2
          ? trueOptId
          : q.options.find((o) => o.optionId !== trueOptId)!.optionId;

      const ansRes = await fetch(
        `${ctx.baseUrl}/api/sessions/${session.id}/answer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-guest-token': guestToken,
          },
          body: JSON.stringify({
            questionId: q.questionId,
            selectedOptionIds: [pickedOptId],
          }),
        }
      );
      assert.equal(ansRes.status, 200);
    }

    // Trước khi bấm Hoàn thành: history vẫn ở trạng thái Đang làm (submittedAt = null, score = null)
    const histBefore = (await (
      await fetch(`${ctx.baseUrl}/api/history`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as {
      sessions: Array<{
        id: string;
        answeredCount: number;
        submittedAt: string | null;
        score: number | null;
      }>;
    };
    assert.equal(histBefore.sessions[0].id, session.id);
    assert.equal(histBefore.sessions[0].answeredCount, 3);
    assert.equal(histBefore.sessions[0].submittedAt, null);
    assert.equal(histBefore.sessions[0].score, null);

    // Bấm Hoàn thành (POST /submit)
    const finishRes = await fetch(
      `${ctx.baseUrl}/api/sessions/${session.id}/submit`,
      {
        method: 'POST',
        headers: { 'x-guest-token': guestToken },
      }
    );
    assert.equal(finishRes.status, 200);
    const finished = (await finishRes.json()) as {
      submittedAt: string | null;
      score: number | null;
      correctCount: number | null;
      wrongCount: number | null;
    };
    assert.ok(finished.submittedAt);
    assert.equal(finished.correctCount, 2);
    assert.equal(finished.wrongCount, 1);
    assert.equal(finished.score, 6.67);

    // Không đúp attempts trong user_question_stats
    const statRow = ctx.db
      .prepare(
        'SELECT attempts FROM user_question_stats WHERE question_id = ? LIMIT 1'
      )
      .get(session.questions[0].questionId) as { attempts: number };
    assert.equal(statRow.attempts, 1);

    // Sau khi bấm Hoàn thành: history cập nhật ngay submittedAt và điểm 6.67
    const histAfter = (await (
      await fetch(`${ctx.baseUrl}/api/history`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as {
      sessions: Array<{
        id: string;
        submittedAt: string | null;
        score: number | null;
      }>;
    };
    assert.ok(histAfter.sessions[0].submittedAt);
    assert.equal(histAfter.sessions[0].score, 6.67);
  } finally {
    await ctx.cleanup();
  }
});

test('INT1313 Ngân hàng 447 câu & Image Assets: sync 447 câu, phục vụ 150 ảnh PNG, chặn traversal và render ảnh/LaTeX an toàn', async () => {
  const ctx = await startTestContext();
  try {
    const syncReport = syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);
    assert.equal(syncReport.quizzesFailed, 0);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    assert.equal(quizzesRes.status, 200);
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{
        id: number;
        slug: string;
        totalQuestions: number;
        examQuestionCount: number;
        timeLimitSec: number;
        chapters: Array<{ id: number }>;
      }>;
    };

    const slugs = quizzesData.quizzes.map((q) => q.slug).sort();
    assert.deepEqual(slugs, [
      'int1313-ngan-hang-co-so-du-lieu-447-cau',
      'trac-nghiem-co-so-du-lieu-100-cau',
    ]);

    const bank447 = quizzesData.quizzes.find(
      (q) => q.slug === 'int1313-ngan-hang-co-so-du-lieu-447-cau'
    )!;
    assert.ok(bank447);
    assert.equal(bank447.totalQuestions, 447);
    assert.equal(bank447.examQuestionCount, 60);
    assert.equal(bank447.timeLimitSec, 3600);
    assert.equal(bank447.chapters.length, 9);

    const qRows = ctx.db
      .prepare(
        `SELECT num, question_type AS questionType, stem_md AS stemMd,
                options_json AS optionsJson, correct_option_ids_json AS correctOptionIdsJson
         FROM questions WHERE quiz_id = ? AND is_active = 1 ORDER BY num ASC`
      )
      .all(bank447.id) as Array<{
      num: number;
      questionType: string;
      stemMd: string;
      optionsJson: string;
      correctOptionIdsJson: string;
    }>;
    assert.equal(qRows.length, 447);

    // 1. Trích toàn bộ URL /quiz-assets/co-so-du-lieu/int1313-447/... từ DB và kiểm tra HTTP 200 image/png
    const assetUrls = new Set<string>();
    for (const r of qRows) {
      const combined =
        r.stemMd +
        '\n' +
        (JSON.parse(r.optionsJson) as Array<{ textMd: string }>)
          .map((o) => o.textMd)
          .join('\n');
      for (const m of combined.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
        assert.ok(
          m[1].startsWith('/quiz-assets/co-so-du-lieu/int1313-447/'),
          `Unexpected asset prefix: ${m[1]}`
        );
        assetUrls.add(m[1]);
      }
    }
    assert.equal(assetUrls.size, 150);

    const urlList = Array.from(assetUrls);
    for (let i = 0; i < urlList.length; i += 20) {
      const chunk = urlList.slice(i, i + 20);
      await Promise.all(
        chunk.map(async (assetUrl) => {
          const assetRes = await fetch(`${ctx.baseUrl}${assetUrl}`);
          assert.equal(assetRes.status, 200, `Asset not served: ${assetUrl}`);
          assert.equal(assetRes.headers.get('content-type'), 'image/png');
          const buf = Buffer.from(await assetRes.arrayBuffer());
          assert.ok(buf.length > 0);
        })
      );
    }

    // 2. Ảnh không tồn tại & path traversal không fallback HTML và phải trả 404
    const missingAssetRes = await fetch(
      `${ctx.baseUrl}/quiz-assets/does-not-exist.png`
    );
    assert.equal(missingAssetRes.status, 404);

    const traversalRes = await fetch(
      `${ctx.baseUrl}/quiz-assets/..%2F..%2Fpackage.json`
    );
    assert.equal(traversalRes.status, 404);

    // 3. Kiểm tra dữ liệu các câu đặc biệt trong DB
    const row274 = qRows.find((r) => r.num === 274)!;
    assert.equal(row274.questionType, 'multiple');
    assert.deepEqual(JSON.parse(row274.correctOptionIdsJson), ['opt_A', 'opt_B']);

    const row180 = qRows.find((r) => r.num === 180)!;
    assert.ok(row180.stemMd.includes('GPA < 2.0'));

    const row268 = qRows.find((r) => r.num === 268)!;
    assert.ok(row268.stemMd.includes('GPA < 2.0'));

    const row60 = qRows.find((r) => r.num === 60)!;
    assert.equal(row60.optionsJson.includes('.svg'), false);

    const row149 = qRows.find((r) => r.num === 149)!;
    assert.equal(/!\[[^\]]*\]\([^)]*De_A\.2\.c\.\.png\)/.test(row149.optionsJson), false);

    // 4. Tạo session ôn tập (đảo phương án) và chấm câu hình ảnh (#149), multi-choice (#274) và câu mới gộp (#446, #447)
    const sessionRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: bank447.id,
        mode: 'practice',
        shuffleQuestions: false,
        shuffleOptions: true,
      }),
    });
    assert.equal(sessionRes.status, 201);
    const session = (await sessionRes.json()) as {
      id: string;
      questions: Array<{
        questionId: number;
        num: number;
        options: Array<{ optionId: string; textMd: string }>;
      }>;
    };

    const submitAndCheck = async (num: number, selectedOptionIds: string[]) => {
      const q = session.questions.find((item) => item.num === num)!;
      const res = await fetch(`${ctx.baseUrl}/api/sessions/${session.id}/answer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-guest-token': guestToken,
        },
        body: JSON.stringify({
          questionId: q.questionId,
          selectedOptionIds,
        }),
      });
      return (await res.json()) as { isCorrect: boolean };
    };

    assert.equal((await submitAndCheck(274, ['opt_A'])).isCorrect, false);
    assert.equal((await submitAndCheck(274, ['opt_A', 'opt_B'])).isCorrect, true);

    const q149 = session.questions.find((q) => q.num === 149)!;
    const q149Correct = q149.options.find((o) =>
      o.textMd.includes('1765551395968_De_A.2.a.png')
    )!;
    assert.equal((await submitAndCheck(149, [q149Correct.optionId])).isCorrect, true);

    assert.equal((await submitAndCheck(446, ['opt_B'])).isCorrect, true);
    assert.equal((await submitAndCheck(447, ['opt_A'])).isCorrect, true);

    // 5. Kiểm tra web/public/markdown.js render ảnh, chặn javascript: URL và fallback LaTeX
    const markdownJsSrc = fs.readFileSync(
      path.join(PROJECT_ROOT, 'web', 'public', 'markdown.js'),
      'utf8'
    );
    const sandboxWindow: {
      QuizMarkdown?: {
        renderMarkdown: (md: string) => string;
      };
    } = {};
    vm.runInNewContext(markdownJsSrc, { window: sandboxWindow });
    assert.ok(sandboxWindow.QuizMarkdown);

    const renderedImg = sandboxWindow.QuizMarkdown.renderMarkdown(
      '![Sơ đồ](/quiz-assets/co-so-du-lieu/int1313-447/1766547755695_11-A.png)'
    );
    assert.match(
      renderedImg,
      /<img class="md-img" src="\/quiz-assets\/co-so-du-lieu\/int1313-447\/1766547755695_11-A\.png"/
    );

    const blockedXss = sandboxWindow.QuizMarkdown.renderMarkdown(
      '![XSS](javascript:alert(1))'
    );
    assert.equal(blockedXss.includes('<img'), false);

    const renderedMath = sandboxWindow.QuizMarkdown.renderMarkdown(
      "$\\pi_{Name}(\\sigma_{Major<>'CS' \\land Dept='CS'}(STUDENT \\bowtie ENROLL \\bowtie COURSE))$"
    );
    assert.match(renderedMath, /π<sub>Name<\/sub>/);
    assert.match(renderedMath, /σ/);
    assert.match(renderedMath, /∧/);
    assert.match(renderedMath, /⋈/);
  } finally {
    await ctx.cleanup();
  }
});

test('Practice Reveal, Wrong Review Scope & Theme Toggle: xem đáp án, tổng hợp câu sai theo bộ đề và nền Sáng/Tối', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{
        id: number;
        slug: string;
        wrongCount: number;
        everWrongCount: number;
      }>;
    };
    const int1313 = quizzesData.quizzes.find(
      (q) => q.slug === 'int1313-ngan-hang-co-so-du-lieu-447-cau'
    )!;
    assert.ok(int1313);
    assert.equal(int1313.wrongCount, 0);
    assert.equal(int1313.everWrongCount, 0);

    // 1. Chế độ practice_reveal trả sẵn đáp án + căn cứ và không đúp attempts khi submit
    const revealRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: int1313.id,
        mode: 'practice_reveal',
        fromQuestion: 1,
        toQuestion: 5,
        shuffleQuestions: false,
        shuffleOptions: false,
      }),
    });
    assert.equal(revealRes.status, 201);
    const revealSession = (await revealRes.json()) as {
      id: string;
      mode: string;
      totalQuestions: number;
      questions: Array<{
        questionId: number;
        num: number;
        correctOptionIds?: string[];
        refMd?: string;
        options: Array<{ optionId: string }>;
      }>;
    };
    assert.equal(revealSession.mode, 'practice_reveal');
    assert.equal(revealSession.totalQuestions, 5);
    assert.ok(Array.isArray(revealSession.questions[0].correctOptionIds));
    assert.ok((revealSession.questions[0].refMd || '').length > 0);

    // Làm sai Câu 1 trong phiên practice_reveal
    const q1 = revealSession.questions[0];
    const q1WrongOpt = q1.options.find(
      (o) => !q1.correctOptionIds!.includes(o.optionId)
    )!;
    const ans1Res = await fetch(
      `${ctx.baseUrl}/api/sessions/${revealSession.id}/answer`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-guest-token': guestToken,
        },
        body: JSON.stringify({
          questionId: q1.questionId,
          selectedOptionIds: [q1WrongOpt.optionId],
        }),
      }
    );
    assert.equal(ans1Res.status, 200);
    const ans1Data = (await ans1Res.json()) as {
      isCorrect: boolean;
      correctOptionIds: string[];
      refMd: string;
    };
    assert.equal(ans1Data.isCorrect, false);
    assert.deepEqual(ans1Data.correctOptionIds, q1.correctOptionIds);
    assert.ok(ans1Data.refMd.length > 0);

    await fetch(`${ctx.baseUrl}/api/sessions/${revealSession.id}/submit`, {
      method: 'POST',
      headers: { 'x-guest-token': guestToken },
    });
    const statQ1 = ctx.db
      .prepare(
        'SELECT attempts, wrong_count FROM user_question_stats WHERE question_id = ? LIMIT 1'
      )
      .get(q1.questionId) as { attempts: number; wrong_count: number };
    assert.equal(statQ1.attempts, 1);
    assert.equal(statQ1.wrong_count, 1);

    // 2. Làm sai Câu 2 ở một phiên thứ 2 cùng bộ đề
    const practice2Res = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: int1313.id,
        mode: 'practice',
        fromQuestion: 2,
        toQuestion: 2,
      }),
    });
    const practice2 = (await practice2Res.json()) as {
      id: string;
      questions: Array<{
        questionId: number;
        correctOptionIds: string[];
        options: Array<{ optionId: string }>;
      }>;
    };
    const q2 = practice2.questions[0];
    const q2WrongOpt = q2.options.find(
      (o) => !q2.correctOptionIds.includes(o.optionId)
    )!;
    await fetch(`${ctx.baseUrl}/api/sessions/${practice2.id}/answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        questionId: q2.questionId,
        selectedOptionIds: [q2WrongOpt.optionId],
      }),
    });

    const after2Quizzes = (await (
      await fetch(`${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as {
      quizzes: Array<{ id: number; wrongCount: number; everWrongCount: number }>;
    };
    const statsAfter2 = after2Quizzes.quizzes.find((q) => q.id === int1313.id)!;
    assert.equal(statsAfter2.wrongCount, 2);
    assert.equal(statsAfter2.everWrongCount, 2);

    // 3. Ôn tập các câu sai cùng bộ đề gom đủ cả Câu 1 & Câu 2
    const wrongCurRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: int1313.id,
        mode: 'wrong_review',
        wrongScope: 'current',
        shuffleQuestions: false,
      }),
    });
    assert.equal(wrongCurRes.status, 201);
    const wrongCurSession = (await wrongCurRes.json()) as {
      id: string;
      totalQuestions: number;
      questions: Array<{
        questionId: number;
        correctOptionIds: string[];
      }>;
    };
    assert.equal(wrongCurSession.totalQuestions, 2);

    // Trả lời đúng lại Câu 1 -> current giảm còn 1, all_history vẫn giữ đủ 2 câu
    const wrongQ1 = wrongCurSession.questions.find(
      (q) => q.questionId === q1.questionId
    )!;
    await fetch(`${ctx.baseUrl}/api/sessions/${wrongCurSession.id}/answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        questionId: wrongQ1.questionId,
        selectedOptionIds: wrongQ1.correctOptionIds,
      }),
    });

    const afterFixQuizzes = (await (
      await fetch(`${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as {
      quizzes: Array<{ id: number; wrongCount: number; everWrongCount: number }>;
    };
    const statsAfterFix = afterFixQuizzes.quizzes.find(
      (q) => q.id === int1313.id
    )!;
    assert.equal(statsAfterFix.wrongCount, 1);
    assert.equal(statsAfterFix.everWrongCount, 2);

    const curOnlyRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: int1313.id,
        mode: 'wrong_review',
        wrongScope: 'current',
      }),
    });
    const curOnly = (await curOnlyRes.json()) as { totalQuestions: number };
    assert.equal(curOnly.totalQuestions, 1);

    const allHistRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: int1313.id,
        mode: 'wrong_review',
        wrongScope: 'all_history',
      }),
    });
    const allHist = (await allHistRes.json()) as { totalQuestions: number };
    assert.equal(allHist.totalQuestions, 2);

    // 4. Smoke test giao diện Sáng/Tối
    const html = await (await fetch(`${ctx.baseUrl}/`)).text();
    assert.match(html, /id="navThemeBtn"/);
    assert.match(html, /data-theme/);
    const css = await (await fetch(`${ctx.baseUrl}/styles.css`)).text();
    assert.match(css, /:root\[data-theme="dark"\]/);
  } finally {
    await ctx.cleanup();
  }
});

test('Party History Timeline: chỉ hỗ trợ môn Lịch sử Đảng, đủ 67 mốc/13 Đại hội/6 bảng so sánh & luyện câu liên quan', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestToken = subjRes.headers.get('x-guest-token') || '';
    assert.ok(guestToken);

    // 1. Các môn khác KHÔNG có tính năng Timeline -> 404
    const csdlTimelineRes = await fetch(
      `${ctx.baseUrl}/api/subjects/co-so-du-lieu/timeline`,
      { headers: { 'x-guest-token': guestToken } }
    );
    assert.equal(csdlTimelineRes.status, 404);

    const cryptoTimelineRes = await fetch(
      `${ctx.baseUrl}/api/subjects/mat-ma-hoc-co-so/timeline`,
      { headers: { 'x-guest-token': guestToken } }
    );
    assert.equal(cryptoTimelineRes.status, 404);

    // 2. Môn Lịch sử Đảng trả về đầy đủ dữ liệu Phương án C
    const lsdTimelineRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/timeline`,
      { headers: { 'x-guest-token': guestToken } }
    );
    assert.equal(lsdTimelineRes.status, 200);
    const tl = (await lsdTimelineRes.json()) as {
      subject: { slug: string; name: string; totalQuestions: number };
      eras: Array<{ id: string }>;
      categories: Array<{ id: string }>;
      milestones: Array<{
        id: string;
        year: number;
        eraId: string;
        category: string;
        relatedQuestionIds: number[];
        relatedQuestionCount: number;
      }>;
      congresses: Array<{ numberRoman: string; milestoneId: string }>;
      comparisons: Array<{ id: string; rows: unknown[] }>;
    };

    assert.equal(tl.subject.slug, 'lich-su-dang');
    assert.equal(tl.subject.totalQuestions, 1097);
    assert.equal(tl.eras.length, 4);
    assert.equal(tl.categories.length, 4);
    assert.equal(tl.milestones.length, 67);
    assert.equal(tl.congresses.length, 13);
    assert.equal(tl.comparisons.length, 6);

    const milestoneIds = new Set(tl.milestones.map((m) => m.id));
    assert.equal(milestoneIds.size, 67);
    for (let i = 1; i < tl.milestones.length; i++) {
      assert.ok(
        tl.milestones[i].year >= tl.milestones[i - 1].year,
        `Milestone ${tl.milestones[i].id} bị ngược năm`
      );
    }
    for (const c of tl.congresses) {
      assert.ok(
        milestoneIds.has(c.milestoneId),
        `Thiếu milestone cho Đại hội ${c.numberRoman}`
      );
    }

    const linkedMilestones = tl.milestones.filter(
      (m) => m.relatedQuestionCount > 0
    );
    assert.ok(linkedMilestones.length >= 60);

    const dh6 = tl.milestones.find((m) => m.id === '1986-12-dh6')!;
    assert.ok(dh6 && dh6.relatedQuestionCount > 10);
    const tw8 = tl.milestones.find((m) => m.id === '1941-05-hntw8-pac-bo')!;
    assert.ok(tw8 && tw8.relatedQuestionCount > 10);

    // 3. Tạo phiên luyện tập từ mốc Timeline và kiểm tra tên hiển thị
    const practiceRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        subjectSlug: 'lich-su-dang',
        questionIds: dh6.relatedQuestionIds,
        limit: 10,
        mode: 'practice',
        shuffleQuestions: true,
        shuffleOptions: true,
      }),
    });
    assert.equal(practiceRes.status, 201);
    const practiceSession = (await practiceRes.json()) as {
      quizTitle: string;
      totalQuestions: number;
    };
    assert.equal(practiceSession.totalQuestions, 10);
    assert.match(practiceSession.quizTitle, /Timeline/);
    assert.doesNotMatch(practiceSession.quizTitle, /câu sai/);

    const histData = (await (
      await fetch(`${ctx.baseUrl}/api/history`, {
        headers: { 'x-guest-token': guestToken },
      })
    ).json()) as { sessions: Array<{ quizTitle: string }> };
    assert.match(histData.sessions[0].quizTitle, /Timeline/);

    // 4. Smoke test SPA route, JS syntax & CSS Phương án C
    const spaHtml = await (
      await fetch(`${ctx.baseUrl}/subjects/lich-su-dang/timeline`)
    ).text();
    assert.match(spaHtml, /\/timeline\.js/);

    const timelineJs = await (await fetch(`${ctx.baseUrl}/timeline.js`)).text();
    const appJs = await (await fetch(`${ctx.baseUrl}/app.js`)).text();
    new vm.Script(timelineJs, { filename: 'timeline.js' });
    new vm.Script(appJs, { filename: 'app.js' });
    assert.match(appJs, /lich-su-dang/);

    const cssText = await (await fetch(`${ctx.baseUrl}/styles.css`)).text();
    assert.match(cssText, /\.tl-tabs/);
    assert.match(cssText, /\.tl-fc-card/);
  } finally {
    await ctx.cleanup();
  }
});
