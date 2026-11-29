import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createAppServer } from '../src/app.ts';
import { createDatabase, DEFAULT_QUIZ_DOC_DIR } from '../src/db/connection.ts';
import { parseQuizMarkdown } from '../src/parser/markdownParser.ts';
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

test('Sync Service: đồng bộ 100% kho quiz_doc thực tế (5 môn, 10 bộ đề, 1511 câu)', () => {
  const db = createDatabase(':memory:');
  try {
    const first = syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
    assert.equal(first.subjectsTotal, 5);
    assert.equal(first.quizzesProcessed, 10);
    assert.equal(first.quizzesCreated, 10);
    assert.equal(first.quizzesFailed, 0);
    assert.equal(first.questionsTotal, 1511);

    // Lần 2 không đổi -> unchanged toàn bộ
    const second = syncQuizDocDirectory(db, DEFAULT_QUIZ_DOC_DIR);
    assert.equal(second.quizzesUnchanged, 10);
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
    assert.equal(lsd.questionCount, 1070);

    const linuxSubj = subjData.subjects.find(
      (s) => s.slug === 'he-dieu-hanh-win-linux'
    );
    assert.ok(linuxSubj);
    assert.equal(linuxSubj.questionCount, 441);

    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { 'x-guest-token': guestToken } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number; slug: string; totalQuestions: number }>;
    };
    const q270 = quizzesData.quizzes.find((q) =>
      q.slug.includes('270-cau-lich-su-dang')
    );
    assert.ok(q270);
    assert.equal(q270.totalQuestions, 270);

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

test('Practice Range & Data Fix: hỗ trợ chọn khoảng câu (fromQuestion–toQuestion) và đáp án Chương 1/2 đã chuẩn hóa', async () => {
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
      quizzes: Array<{ id: number; slug: string }>;
    };
    const ch1 = quizzesData.quizzes.find((q) => q.slug.includes('chuong-1'));
    assert.ok(ch1);

    // Tạo phiên Ôn tập từ câu 107 đến câu 120 (14 câu)
    const sessionRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-guest-token': guestToken,
      },
      body: JSON.stringify({
        quizId: ch1.id,
        mode: 'practice',
        fromQuestion: 107,
        toQuestion: 120,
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

    assert.equal(session.totalQuestions, 14);
    assert.equal(session.questions[0].num, 107);
    assert.equal(session.questions[13].num, 120);

    // Practice trả sẵn correctOptionIds để UI highlight 0ms
    const q107 = session.questions.find((q) => q.num === 107)!;
    assert.deepEqual(q107.correctOptionIds, ['opt_A']);
    const q112 = session.questions.find((q) => q.num === 112)!;
    assert.equal(
      q112.options.find((o) => o.optionId === 'opt_C')?.textMd,
      '11/1929'
    );
    const q113 = session.questions.find((q) => q.num === 113)!;
    assert.equal(
      q113.options.find((o) => o.optionId === 'opt_B')?.textMd,
      '9/1929'
    );
    const q117 = session.questions.find((q) => q.num === 117)!;
    assert.deepEqual(q117.correctOptionIds, ['opt_B']);
    const q120 = session.questions.find((q) => q.num === 120)!;
    assert.deepEqual(q120.correctOptionIds, ['opt_A']);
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
