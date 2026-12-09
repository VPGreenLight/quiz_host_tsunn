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
import type { MediaRuntimeHooks } from '../src/services/mediaService.ts';
import { syncQuizDocDirectory } from '../src/services/syncService.ts';

async function startTestContext(opts?: {
  mediaRuntime?: Partial<MediaRuntimeHooks>;
}) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'quiz-host-test-'));
  const tmpQuizDoc = path.join(tmpDir, 'quiz_doc');
  const tmpMediaDir = path.join(tmpDir, 'media');
  fs.mkdirSync(tmpQuizDoc, { recursive: true });
  fs.mkdirSync(tmpMediaDir, { recursive: true });

  const db = createDatabase(':memory:');
  const server = createAppServer({
    db,
    quizDocDir: tmpQuizDoc,
    mediaDir: tmpMediaDir,
    mediaRuntime: opts?.mediaRuntime,
  });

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
    tmpMediaDir,
    async cleanup() {
      const closePromise = new Promise<void>((resolve) =>
        server.close(() => resolve())
      );
      server.closeAllConnections?.();
      await closePromise;
      db.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

function getSetCookies(res: Response): string[] {
  const hdrs = res.headers as Headers & { getSetCookie?: () => string[] };
  if (typeof hdrs.getSetCookie === 'function') {
    return hdrs.getSetCookie();
  }
  const single = res.headers.get('set-cookie');
  return single ? [single] : [];
}

function extractCookieRaw(res: Response, name: string): string {
  for (const sc of getSetCookies(res)) {
    const first = sc.split(';', 1)[0] || '';
    if (first.startsWith(`${name}=`)) {
      return sc;
    }
  }
  return '';
}

function extractCookiePair(res: Response, name: string): string {
  const raw = extractCookieRaw(res, name);
  return raw ? raw.split(';', 1)[0] || '' : '';
}

function mergeCookies(...pairs: string[]): string {
  const map = new Map<string, string>();
  for (const entry of pairs) {
    if (!entry) continue;
    for (const part of entry.split(';')) {
      const trimmed = part.trim();
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim();
      if (v === '') {
        map.delete(k);
      } else {
        map.set(k, trimmed);
      }
    }
  }
  return Array.from(map.values()).join('; ');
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
    assert.equal(first.subjectsTotal, 6);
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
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
      { headers: { Cookie: guestCookie } }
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
      { headers: { Cookie: guestCookie } }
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
      { headers: { Cookie: guestCookie } }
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
        Cookie: guestCookie,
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
          Cookie: guestCookie,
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
        Cookie: guestCookie,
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
        headers: { Cookie: guestCookie },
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
        Cookie: guestCookie,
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
          Cookie: guestCookie,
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
    const loginData = (await loginRes.json()) as Record<string, unknown>;
    assert.equal(loginData.ok, true);
    assert.equal('token' in loginData, false);
    const adminCookie = extractCookiePair(loginRes, 'qh_admin');
    assert.ok(adminCookie.startsWith('qh_admin='));

    const authHeaders = {
      'Content-Type': 'application/json',
      Cookie: adminCookie,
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { Cookie: guestCookie } }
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
        Cookie: guestCookie,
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
        Cookie: guestCookie,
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { Cookie: guestCookie } }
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
        Cookie: guestCookie,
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
        Cookie: guestCookie,
      },
      body: JSON.stringify({ quizId, mode: 'practice', fromQuestion: 1, toQuestion: 3 }),
    });
    const s2 = (await s2Res.json()) as { id: string };

    // Trả lời 1 câu và nộp bài ở s1
    await fetch(`${ctx.baseUrl}/api/sessions/${s1.id}/answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: guestCookie,
      },
      body: JSON.stringify({
        questionId: s1.questions[0].questionId,
        selectedOptionIds: [s1.questions[0].options[0].optionId],
      }),
    });
    await fetch(`${ctx.baseUrl}/api/sessions/${s1.id}/submit`, {
      method: 'POST',
      headers: { Cookie: guestCookie },
    });

    // Đặt lại s1 -> answeredCount = 0, submittedAt = null, score = null
    const resetRes = await fetch(`${ctx.baseUrl}/api/sessions/${s1.id}/reset`, {
      method: 'POST',
      headers: { Cookie: guestCookie },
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
      headers: { Cookie: guestCookie },
    });
    assert.equal(delS2Res.status, 200);

    const histAfterDel = (await (
      await fetch(`${ctx.baseUrl}/api/history`, {
        headers: { Cookie: guestCookie },
      })
    ).json()) as { sessions: Array<{ id: string }> };
    assert.equal(histAfterDel.sessions.length, 1);
    assert.equal(histAfterDel.sessions[0].id, s1.id);

    // Xóa toàn bộ lịch sử & thống kê
    const clearRes = await fetch(`${ctx.baseUrl}/api/history?resetStats=true`, {
      method: 'DELETE',
      headers: { Cookie: guestCookie },
    });
    assert.equal(clearRes.status, 200);

    const histFinal = (await (
      await fetch(`${ctx.baseUrl}/api/history`, {
        headers: { Cookie: guestCookie },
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { Cookie: guestCookie } }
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
        Cookie: guestCookie,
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
      headers: { Cookie: guestCookie },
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
      headers: { Cookie: guestCookie },
    });
    const histData = (await histRes.json()) as {
      sessions: Array<{ id: string; checkin?: { status: string } }>;
    };
    assert.equal(histData.sessions.length, 1);
    assert.equal(histData.sessions[0].checkin?.status, session.checkin.status);

    // Xóa 1 phiên -> log check-in vẫn được giữ lại (session_id về null)
    const delRes = await fetch(`${ctx.baseUrl}/api/sessions/${session.id}`, {
      method: 'DELETE',
      headers: { Cookie: guestCookie },
    });
    assert.equal(delRes.status, 200);

    const checkinsAfterDel = (await (
      await fetch(`${ctx.baseUrl}/api/checkins`, {
        headers: { Cookie: guestCookie },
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
        headers: { Cookie: guestCookie },
      }
    );
    assert.equal(clearAllRes.status, 200);

    const checkinsFinal = (await (
      await fetch(`${ctx.baseUrl}/api/checkins`, {
        headers: { Cookie: guestCookie },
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { Cookie: guestCookie } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number }>;
    };
    const quizId = quizzesData.quizzes[0].id;

    // Lần 1 ấn nút check-in -> 201
    const c1Res = await fetch(`${ctx.baseUrl}/api/checkins`, {
      method: 'POST',
      headers: { Cookie: guestCookie },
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
      headers: { Cookie: guestCookie },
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
        Cookie: guestCookie,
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { Cookie: guestCookie } }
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
        Cookie: guestCookie,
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
            Cookie: guestCookie,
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
        headers: { Cookie: guestCookie },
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
        headers: { Cookie: guestCookie },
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
        headers: { Cookie: guestCookie },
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`,
      { headers: { Cookie: guestCookie } }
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
        Cookie: guestCookie,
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
          Cookie: guestCookie,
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));
    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`,
      { headers: { Cookie: guestCookie } }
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
        Cookie: guestCookie,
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
          Cookie: guestCookie,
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
      headers: { Cookie: guestCookie },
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
        Cookie: guestCookie,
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
        Cookie: guestCookie,
      },
      body: JSON.stringify({
        questionId: q2.questionId,
        selectedOptionIds: [q2WrongOpt.optionId],
      }),
    });

    const after2Quizzes = (await (
      await fetch(`${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`, {
        headers: { Cookie: guestCookie },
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
        Cookie: guestCookie,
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
        Cookie: guestCookie,
      },
      body: JSON.stringify({
        questionId: wrongQ1.questionId,
        selectedOptionIds: wrongQ1.correctOptionIds,
      }),
    });

    const afterFixQuizzes = (await (
      await fetch(`${ctx.baseUrl}/api/subjects/co-so-du-lieu/quizzes`, {
        headers: { Cookie: guestCookie },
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
        Cookie: guestCookie,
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
        Cookie: guestCookie,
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
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));

    // 1. Các môn khác KHÔNG có tính năng Timeline -> 404
    const csdlTimelineRes = await fetch(
      `${ctx.baseUrl}/api/subjects/co-so-du-lieu/timeline`,
      { headers: { Cookie: guestCookie } }
    );
    assert.equal(csdlTimelineRes.status, 404);

    const cryptoTimelineRes = await fetch(
      `${ctx.baseUrl}/api/subjects/mat-ma-hoc-co-so/timeline`,
      { headers: { Cookie: guestCookie } }
    );
    assert.equal(cryptoTimelineRes.status, 404);

    // 2. Môn Lịch sử Đảng trả về đầy đủ dữ liệu Phương án C
    const lsdTimelineRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/timeline`,
      { headers: { Cookie: guestCookie } }
    );
    assert.equal(lsdTimelineRes.status, 200);
    const tl = (await lsdTimelineRes.json()) as {
      subject: { slug: string; name: string; totalQuestions: number };
      eras: Array<{ id: string }>;
      categories: Array<{ id: string; icon: string }>;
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
        Cookie: guestCookie,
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
        headers: { Cookie: guestCookie },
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

test('SQL Server Practice Lab (Hybrid Engine): bài tập, chấm tự động, cô lập RAM & bảo vệ remote', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestCookie = extractCookiePair(subjRes, 'qh_guest');
    assert.equal(subjRes.headers.get('x-guest-token'), null);
    assert.ok(guestCookie.startsWith('qh_guest='));

    // 1. Chỉ hỗ trợ môn Cơ sở dữ liệu
    const wrongSubjRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/sql-lab`,
      { headers: { Cookie: guestCookie } }
    );
    assert.equal(wrongSubjRes.status, 404);

    // 2. Lấy dữ liệu SQL Lab cho Cơ sở dữ liệu
    const labRes = await fetch(
      `${ctx.baseUrl}/api/subjects/co-so-du-lieu/sql-lab`,
      { headers: { Cookie: guestCookie } }
    );
    assert.equal(labRes.status, 200);
    const labData = (await labRes.json()) as {
      subject: { slug: string };
      engineStatus: { defaultEngine: string; mssqlAllowedHere: boolean };
      datasets: Array<{
        id: string;
        tables: Array<{ name: string; preview: { rows: unknown[] } }>;
      }>;
      exercises: Array<{
        id: string;
        starterSql: string;
        solutionSql: string;
        requiresMssql: boolean;
      }>;
      summary: { total: number; solved: number };
    };
    assert.equal(labData.subject.slug, 'co-so-du-lieu');
    assert.equal(labData.engineStatus.defaultEngine, 'sqlite-tsql');
    assert.equal(labData.datasets.length, 5);
    assert.equal(labData.exercises.length, 39);
    assert.equal(labData.summary.total, 39);
    assert.equal(labData.summary.solved, 0);
    assert.ok(labData.datasets[0].tables[0].preview.rows.length > 0);
    for (const ex of labData.exercises) {
      assert.equal(ex.starterSql, '', `${ex.id} must start empty without pre-filled SQL`);
    }

    // 3. Tự kiểm chứng toàn bộ 35 bài cross-engine (ex-01..ex-24, ex-29..ex-39) qua API submit
    const crossEngineExercises = labData.exercises.filter(
      (e) => !e.requiresMssql
    );
    assert.equal(crossEngineExercises.length, 35);
    for (const ex of crossEngineExercises) {
      const subRes = await fetch(`${ctx.baseUrl}/api/sql-lab/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          exerciseId: ex.id,
          sql: ex.solutionSql,
          engine: 'sqlite-tsql',
        }),
      });
      assert.equal(subRes.status, 200);
      const subJson = (await subRes.json()) as {
        passed: boolean;
        feedback: string;
        actual: { ok: boolean; rowCount: number };
      };
      assert.equal(
        subJson.passed,
        true,
        `Bài ${ex.id} bị fail khi nộp đáp án chuẩn: ${subJson.feedback}`
      );
      assert.ok(subJson.actual.ok && subJson.actual.rowCount > 0);
    }

    // 4. Kiểm tra tiến độ đã lưu (35/39)
    const afterOverview = (await (
      await fetch(`${ctx.baseUrl}/api/subjects/co-so-du-lieu/sql-lab`, {
        headers: { Cookie: guestCookie },
      })
    ).json()) as { summary: { solved: number } };
    assert.equal(afterOverview.summary.solved, 35);

    // 4b. Kiểm tra Chạy thử (run) cho bài DDL và bắt lỗi thiếu ràng buộc ở submit DDL
    const ddlRunRes = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/run`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          datasetId: 'qlsx',
          exerciseId: 'ex-37',
          sql: "CREATE TABLE ASSIGN (EmpID NVARCHAR(10) NOT NULL REFERENCES EMPLOYEE(EmpID), MachineID NVARCHAR(10) NOT NULL REFERENCES MACHINE(MachineID), ShiftID NVARCHAR(10) NOT NULL REFERENCES SHIFT(ShiftID), Hours INT NOT NULL, PRIMARY KEY (EmpID, MachineID, ShiftID)); INSERT INTO ASSIGN VALUES (N'E01', N'M01', N'S01', 4); SELECT * FROM ASSIGN;",
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { ok: boolean; rowCount: number };
    assert.equal(ddlRunRes.ok, true);
    assert.equal(ddlRunRes.rowCount, 1);

    const missingNotNullSub = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          exerciseId: 'ex-36',
          sql: "CREATE TABLE WORKSHOP (WorkshopID NVARCHAR(10) PRIMARY KEY, Name NVARCHAR(100) NOT NULL); CREATE TABLE MACHINE (MachineID NVARCHAR(10) PRIMARY KEY, Model NVARCHAR(100) NOT NULL, WorkshopID NVARCHAR(10) REFERENCES WORKSHOP(WorkshopID)); INSERT INTO WORKSHOP VALUES (N'W01', N'Xưởng A'), (N'W02', N'Xưởng B'); INSERT INTO MACHINE VALUES (N'M01', N'CNC-200', N'W01'), (N'M02', N'Laser-Pro', N'W02');",
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { passed: boolean; feedback: string };
    assert.equal(missingNotNullSub.passed, false);
    assert.match(missingNotNullSub.feedback, /NOT NULL/);

    const badTernaryPkSub = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          exerciseId: 'ex-37',
          sql: "CREATE TABLE ASSIGN (EmpID NVARCHAR(10) NOT NULL REFERENCES EMPLOYEE(EmpID), MachineID NVARCHAR(10) NOT NULL REFERENCES MACHINE(MachineID), ShiftID NVARCHAR(10) NOT NULL REFERENCES SHIFT(ShiftID), Hours INT NOT NULL, PRIMARY KEY (EmpID, ShiftID)); INSERT INTO ASSIGN VALUES (N'E01', N'M01', N'S01', 4), (N'E01', N'M02', N'S02', 6), (N'E02', N'M01', N'S01', 8), (N'E02', N'M01', N'S02', 5);",
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { passed: boolean; feedback: string };
    assert.equal(badTernaryPkSub.passed, false);

    const missingAttendsFkSub = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          exerciseId: 'ex-39',
          sql: "CREATE TABLE ATTENDANCE_RECORD (SID NVARCHAR(10) NOT NULL REFERENCES STUDENT(SID), EID NVARCHAR(10) NOT NULL REFERENCES EVENT(EID), TimeIn VARCHAR(10) NOT NULL, TimeOut VARCHAR(10) NOT NULL, PRIMARY KEY (SID, EID, TimeIn)); INSERT INTO ATTENDANCE_RECORD VALUES (N'S01', N'E01', '08:00', '10:00'), (N'S01', N'E01', '13:00', '15:00'), (N'S02', N'E01', '08:10', '11:00');",
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { passed: boolean; feedback: string };
    assert.equal(missingAttendsFkSub.passed, false);
    assert.match(missingAttendsFkSub.feedback, /ATTENDS/);

    // 5. Kiểm tra cô lập RAM: DELETE ở lượt chạy 1 không ảnh hưởng lượt chạy 2
    const delRun = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/run`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          datasetId: 'qlsv',
          sql: 'DELETE FROM KetQua; DELETE FROM SinhVien;',
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { ok: boolean };
    assert.equal(delRun.ok, true);

    const checkRun = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/run`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          datasetId: 'qlsv',
          sql: 'SELECT COUNT(*) AS TotalSV FROM SinhVien;',
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { ok: boolean; rows: Array<[number]> };
    assert.equal(checkRun.ok, true);
    assert.equal(checkRun.rows[0][0], 6);

    // 6. Chấm sai trả passed=false & chặn lệnh nguy hiểm
    const wrongSub = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          exerciseId: 'ex-01',
          sql: 'SELECT MaSV, HoTen FROM SinhVien;',
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { passed: boolean; feedback: string };
    assert.equal(wrongSub.passed, false);
    assert.match(wrongSub.feedback, /Số cột chưa khớp/);

    const blockedRun = (await (
      await fetch(`${ctx.baseUrl}/api/sql-lab/run`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: guestCookie,
        },
        body: JSON.stringify({
          datasetId: 'qlsv',
          sql: 'PRAGMA table_info(SinhVien);',
          engine: 'sqlite-tsql',
        }),
      })
    ).json()) as { ok: boolean; error: string };
    assert.equal(blockedRun.ok, false);
    assert.match(blockedRun.error, /bị chặn/);

    // 7. Chặn remote MSSQL khi qua proxy/ngrok (x-forwarded-for)
    const remoteMssqlRes = await fetch(`${ctx.baseUrl}/api/sql-lab/run`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: guestCookie,
        'x-forwarded-for': '203.0.113.10',
      },
      body: JSON.stringify({
        datasetId: 'qlsv',
        sql: 'SELECT 1;',
        engine: 'mssql',
      }),
    });
    assert.equal(remoteMssqlRes.status, 403);

    // 8. Reset toàn bộ tiến độ qua /api/history?resetStats=true cũng reset sql_lab_progress
    await fetch(`${ctx.baseUrl}/api/history?resetStats=true`, {
      method: 'DELETE',
      headers: { Cookie: guestCookie },
    });
    const resetOverview = (await (
      await fetch(`${ctx.baseUrl}/api/subjects/co-so-du-lieu/sql-lab`, {
        headers: { Cookie: guestCookie },
      })
    ).json()) as { summary: { solved: number } };
    assert.equal(resetOverview.summary.solved, 0);

    // 9. Smoke test SPA route, JS syntax & CSS
    const spaHtml = await (
      await fetch(`${ctx.baseUrl}/subjects/co-so-du-lieu/sql-lab`)
    ).text();
    assert.match(spaHtml, /\/dialog\.js/);
    assert.match(spaHtml, /\/sql-lab\.js/);
    assert.match(spaHtml, /\/tasks\.js/);
    assert.match(spaHtml, /\/media\.js/);
    assert.match(spaHtml, /\/audio-review\.js/);
    assert.match(spaHtml, /\/ascii-bg\.js/);
    assert.match(spaHtml, /navCheckinBtn[\s\S]*navMediaBtn[\s\S]*navTaskBtn[\s\S]*navHomeBtn/);
    assert.doesNotMatch(spaHtml, /<span[^>]*class="nav-task-label"[^>]*>Task<\/span>/);
    assert.match(spaHtml, /id="navTaskBadge"[^>]*hidden/);
    assert.match(spaHtml, /navAsciiBtn/);
    assert.match(spaHtml, /asciiBgCanvas/);
    assert.match(spaHtml, /asciiBgHud/);
    assert.match(spaHtml, /asciiHudActions/);
    assert.match(spaHtml, /asciiHudToggleBtn/);
    assert.match(spaHtml, /asciiSceneBtn/);
    assert.match(spaHtml, /asciiStyleBtn/);
    assert.match(spaHtml, /Hồ &amp; Xích đu|Hồ & Xích đu/);

    const dialogJs = await (await fetch(`${ctx.baseUrl}/dialog.js`)).text();
    const sqlLabJs = await (await fetch(`${ctx.baseUrl}/sql-lab.js`)).text();
    const tasksJs = await (await fetch(`${ctx.baseUrl}/tasks.js`)).text();
    const mediaJs = await (await fetch(`${ctx.baseUrl}/media.js`)).text();
    const audioRevJs = await (await fetch(`${ctx.baseUrl}/audio-review.js`)).text();
    const stylesCss = await (await fetch(`${ctx.baseUrl}/styles.css`)).text();
    const asciiBgJs = await (await fetch(`${ctx.baseUrl}/ascii-bg.js`)).text();
    const appJs = await (await fetch(`${ctx.baseUrl}/app.js`)).text();
    new vm.Script(dialogJs, { filename: 'dialog.js' });
    new vm.Script(sqlLabJs, { filename: 'sql-lab.js' });
    new vm.Script(tasksJs, { filename: 'tasks.js' });
    new vm.Script(mediaJs, { filename: 'media.js' });
    new vm.Script(audioRevJs, { filename: 'audio-review.js' });
    new vm.Script(asciiBgJs, { filename: 'ascii-bg.js' });
    new vm.Script(appJs, { filename: 'app.js' });
    assert.match(dialogJs, /window\.QuizDialog/);
    assert.match(dialogJs, /window\.QuizToast/);
    assert.match(tasksJs, /window\.QuizTasks/);
    assert.match(mediaJs, /window\.QuizMedia/);
    assert.match(audioRevJs, /window\.QuizAudioReview/);
    assert.match(audioRevJs, /ar-study-toggle/);
    assert.match(audioRevJs, /ar-view-active/);
    assert.match(audioRevJs, /ar-audio-deck/);
    assert.match(audioRevJs, /arPlayPauseBtn/);
    assert.match(audioRevJs, /arSeekRange/);
    assert.match(audioRevJs, /ar-autoplay-btn/);
    assert.match(audioRevJs, /ar-search-field/);
    assert.match(stylesCss, /input\[type="search"\]/);
    assert.match(stylesCss, /\.ar-audio-deck\s*\{/);
    assert.match(stylesCss, /\.ar-player-card\s*>\s*\*\s*\{[^}]*flex-shrink:\s*0/);
    assert.match(stylesCss, /body\.ar-view-active\s+\.container/);
    assert.match(stylesCss, /@media\s*\(max-height:\s*540px\)/);
    assert.match(stylesCss, /\(max-width:\s*960px\)\s*and\s*\(max-height:\s*540px\)/);
    assert.match(stylesCss, /\.nav-dropdown-menu\s*\{[^}]*overflow-y:\s*auto/);
    assert.match(stylesCss, /\.quiz-dialog-card\s*\{[^}]*overflow-y:\s*auto/);
    assert.equal(
      (stylesCss.match(/\{/g) || []).length,
      (stylesCss.match(/\}/g) || []).length,
      'styles.css should have balanced braces'
    );
    assert.match(asciiBgJs, /window\.QuizAsciiBg/);
    assert.match(asciiBgJs, /lakeside/);
    assert.doesNotMatch(asciiBgJs, /rebuildWaterfallScene/);
    assert.match(asciiBgJs, /setScene/);
    assert.match(asciiBgJs, /setStyle/);
    assert.match(asciiBgJs, /summer/);
    assert.match(asciiBgJs, /autumn/);
    assert.match(sqlLabJs, /Hiện đáp án/);
    assert.match(sqlLabJs, /Đặt lại/);
    assert.match(sqlLabJs, /sqlFillSolutionBtn/);
    assert.match(sqlLabJs, /sqlExerciseSelect/);
    assert.match(appJs, /co-so-du-lieu/);
    assert.match(appJs, /QuizToast\.show/);
    assert.doesNotMatch(appJs, /renderToast/);
    assert.match(appJs, /qh_quiz_page_size/);
    assert.match(appJs, /data-page-size-select/);
    assert.match(appJs, /data-page-size-custom/);
    assert.match(appJs, /renderPaginationBar\('top'\)/);
    assert.match(appJs, /renderPaginationBar\('bottom'\)/);
    assert.match(appJs, /pagination-\$\{position\}/);
    assert.match(appJs, /buildPaginationWindow/);

    const timelineJs = await (await fetch(`${ctx.baseUrl}/timeline.js`)).text();
    const tlApiData = (await (
      await fetch(`${ctx.baseUrl}/api/subjects/lich-su-dang/timeline`, {
        headers: { Cookie: guestCookie },
      })
    ).json()) as { categories: Array<{ icon: string }> };
    for (const cat of tlApiData.categories) {
      assert.equal(cat.icon, '');
    }
    const emojiRe = /\p{Extended_Pictographic}|[\u2600-\u27BF]|\uFE0F/u;
    const nativeDialogRe = /(?:^|[^\w.])(?:window\.)?(?:confirm|alert|prompt)\s*\((?!\s*options\s*\))/m;
    for (const [label, src] of [
      ['index.html', spaHtml],
      ['dialog.js', dialogJs],
      ['app.js', appJs],
      ['sql-lab.js', sqlLabJs],
      ['tasks.js', tasksJs],
      ['media.js', mediaJs],
      ['audio-review.js', audioRevJs],
      ['ascii-bg.js', asciiBgJs],
      ['timeline.js', timelineJs],
    ]) {
      assert.equal(emojiRe.test(src), false, `${label} must not contain emoji/dingbat icons`);
      if (label !== 'index.html') {
        assert.equal(
          nativeDialogRe.test(src),
          false,
          `${label} must use QuizDialog popup instead of native confirm/alert/prompt`
        );
      }
    }

    const cssText = await (await fetch(`${ctx.baseUrl}/styles.css`)).text();
    assert.match(cssText, /\.sql-lab-shell/);
    assert.match(cssText, /\.sql-editor-textarea/);
    assert.match(cssText, /\.pagination-bar/);
    assert.match(cssText, /\.page-size-select/);
    assert.match(cssText, /\.quiz-dialog-backdrop/);
    assert.match(cssText, /\.quiz-dialog-card/);
    assert.match(cssText, /\.quiz-toast-container/);
    assert.match(cssText, /\.quiz-toast/);
    assert.match(cssText, /\.ascii-bg-canvas/);
    assert.match(cssText, /\.ascii-bg-hud/);
    assert.match(cssText, /\.ascii-hud-toggle-btn/);
    assert.match(cssText, /\.cal-shell/);
    assert.match(cssText, /\.cal-week-wrap/);
    assert.match(cssText, /\.cal-modal/);
  } finally {
    await ctx.cleanup();
  }
});

test('Clean Session URL (/session), Cookie-backed APIs & Security Hardening', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    // 1. Security headers + SPA route /session + HTTPS Secure cookie detection
    const spaRes = await fetch(`${ctx.baseUrl}/session`);
    assert.equal(spaRes.status, 200);
    assert.equal(spaRes.headers.get('referrer-policy'), 'no-referrer');
    assert.equal(spaRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(spaRes.headers.get('x-frame-options'), 'SAMEORIGIN');
    assert.match(spaRes.headers.get('content-type') || '', /text\/html/);
    await spaRes.text();

    const httpsSubjRes = await fetch(`${ctx.baseUrl}/api/subjects`, {
      headers: { 'x-forwarded-proto': 'https' },
    });
    assert.equal(httpsSubjRes.status, 200);
    assert.equal(httpsSubjRes.headers.get('x-guest-token'), null);
    assert.equal(httpsSubjRes.headers.get('referrer-policy'), 'no-referrer');
    assert.equal(httpsSubjRes.headers.get('x-content-type-options'), 'nosniff');
    const httpsGuestRaw = extractCookieRaw(httpsSubjRes, 'qh_guest');
    assert.match(httpsGuestRaw, /HttpOnly/i);
    assert.match(httpsGuestRaw, /SameSite=Lax/i);
    assert.match(httpsGuestRaw, /Secure/i);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestCookieRaw = extractCookieRaw(subjRes, 'qh_guest');
    assert.doesNotMatch(guestCookieRaw, /;\s*Secure\b/i);
    const guestA = extractCookiePair(subjRes, 'qh_guest');
    assert.ok(guestA);

    const quizzesRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/quizzes`,
      { headers: { Cookie: guestA } }
    );
    const quizzesData = (await quizzesRes.json()) as {
      quizzes: Array<{ id: number }>;
    };
    const quizId = quizzesData.quizzes[0].id;

    // 2. Tạo 2 phiên cho Guest A; POST /api/sessions tự gắn qh_active_session (cùng với qh_guest nếu guest mới)
    const freshCreateRes = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-proto': 'https',
      },
      body: JSON.stringify({
        quizId,
        mode: 'practice',
        fromQuestion: 1,
        toQuestion: 2,
      }),
    });
    assert.equal(freshCreateRes.status, 201);
    const setCookiesOnFresh = getSetCookies(freshCreateRes);
    assert.equal(setCookiesOnFresh.length, 2);
    assert.ok(extractCookieRaw(freshCreateRes, 'qh_guest').includes('Secure'));
    assert.ok(extractCookieRaw(freshCreateRes, 'qh_active_session').includes('Secure'));

    const s1Res = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        quizId,
        mode: 'practice',
        fromQuestion: 1,
        toQuestion: 3,
      }),
    });
    assert.equal(s1Res.status, 201);
    const s1 = (await s1Res.json()) as {
      id: string;
      questions: Array<{ questionId: number; options: Array<{ optionId: string }> }>;
    };
    let cookieA = mergeCookies(guestA, extractCookiePair(s1Res, 'qh_active_session'));
    assert.ok(cookieA.includes('qh_active_session='));

    const s2Res = await fetch(`${ctx.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        quizId,
        mode: 'practice',
        fromQuestion: 4,
        toQuestion: 5,
      }),
    });
    assert.equal(s2Res.status, 201);
    const s2 = (await s2Res.json()) as { id: string };
    cookieA = mergeCookies(cookieA, extractCookiePair(s2Res, 'qh_active_session'));

    // GET /api/session/current phải trả s2 (phiên đang active trong cookie)
    const curRes1 = await fetch(`${ctx.baseUrl}/api/session/current`, {
      headers: { Cookie: cookieA },
    });
    assert.equal(curRes1.status, 200);
    const cur1 = (await curRes1.json()) as { id: string };
    assert.equal(cur1.id, s2.id);

    // POST /api/session/open chuyển active cookie sang s1
    const openRes = await fetch(`${ctx.baseUrl}/api/session/open`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({ sessionId: s1.id }),
    });
    assert.equal(openRes.status, 200);
    const opened = (await openRes.json()) as { id: string };
    assert.equal(opened.id, s1.id);
    cookieA = mergeCookies(cookieA, extractCookiePair(openRes, 'qh_active_session'));

    // Trả lời, nộp, đặt lại KHÔNG cần truyền sessionId trong URL hay body
    const ansRes = await fetch(`${ctx.baseUrl}/api/session/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({
        questionId: s1.questions[0].questionId,
        selectedOptionIds: [s1.questions[0].options[0].optionId],
      }),
    });
    assert.equal(ansRes.status, 200);

    const subRes = await fetch(`${ctx.baseUrl}/api/session/submit`, {
      method: 'POST',
      headers: { Cookie: cookieA },
    });
    assert.equal(subRes.status, 200);
    const subData = (await subRes.json()) as { id: string; submittedAt: string | null };
    assert.equal(subData.id, s1.id);
    assert.ok(subData.submittedAt);

    const resetRes = await fetch(`${ctx.baseUrl}/api/session/reset`, {
      method: 'POST',
      headers: { Cookie: cookieA },
    });
    assert.equal(resetRes.status, 200);
    const resetData = (await resetRes.json()) as {
      id: string;
      answeredCount: number;
      submittedAt: string | null;
    };
    assert.equal(resetData.id, s1.id);
    assert.equal(resetData.answeredCount, 0);
    assert.equal(resetData.submittedAt, null);

    // Xóa s1 (đang active) -> xóa cookie qh_active_session -> GET /api/session/current trả 404
    const delActiveRes = await fetch(`${ctx.baseUrl}/api/session/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({ sessionId: s1.id }),
    });
    assert.equal(delActiveRes.status, 200);
    const delSetCookie = extractCookieRaw(delActiveRes, 'qh_active_session');
    assert.match(delSetCookie, /Max-Age=0/i);
    cookieA = mergeCookies(cookieA, extractCookiePair(delActiveRes, 'qh_active_session'));

    const afterDelCur = await fetch(`${ctx.baseUrl}/api/session/current`, {
      headers: { Cookie: cookieA },
    });
    assert.equal(afterDelCur.status, 404);

    // 3. Anti-enumeration: Guest B nhận 404 (KHÔNG bao giờ 403) khi chạm vào phiên s2 của Guest A
    const guestBSubj = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestB = extractCookiePair(guestBSubj, 'qh_guest');
    const aActiveCookieOnly = extractCookiePair(s2Res, 'qh_active_session');

    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/session/open`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: guestB },
          body: JSON.stringify({ sessionId: s2.id }),
        })
      ).status,
      404
    );
    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/sessions/${s2.id}`, {
          headers: { Cookie: guestB },
        })
      ).status,
      404
    );
    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/session/answer`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: guestB },
          body: JSON.stringify({
            sessionId: s2.id,
            questionId: 1,
            selectedOptionIds: ['opt_A'],
          }),
        })
      ).status,
      404
    );
    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/session/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: guestB },
          body: JSON.stringify({ sessionId: s2.id }),
        })
      ).status,
      404
    );
    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/session/reset`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: guestB },
          body: JSON.stringify({ sessionId: s2.id }),
        })
      ).status,
      404
    );
    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/session/delete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: guestB },
          body: JSON.stringify({ sessionId: s2.id }),
        })
      ).status,
      404
    );
    // Replay cookie qh_active_session của A kèm qh_guest của B hoặc chữ ký giả mạo -> 404
    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/session/current`, {
          headers: { Cookie: mergeCookies(guestB, aActiveCookieOnly) },
        })
      ).status,
      404
    );
    assert.equal(
      (
        await fetch(`${ctx.baseUrl}/api/session/current`, {
          headers: { Cookie: `${guestA}; qh_active_session=tampered.signature` },
        })
      ).status,
      404
    );

    // POST /api/history/clear xóa lịch sử & clear cookie
    const clearPostRes = await fetch(`${ctx.baseUrl}/api/history/clear`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({ resetStats: false }),
    });
    assert.equal(clearPostRes.status, 200);
    assert.match(extractCookieRaw(clearPostRes, 'qh_active_session'), /Max-Age=0/i);

    // 4. Admin login với Secure qua HTTPS + API search/update sạch
    const adminLoginRes = await fetch(`${ctx.baseUrl}/api/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-proto': 'https',
      },
      body: JSON.stringify({ username: 'admin', password: 'admin123' }),
    });
    assert.equal(adminLoginRes.status, 200);
    const adminLoginBody = (await adminLoginRes.json()) as Record<string, unknown>;
    assert.equal('token' in adminLoginBody, false);
    const adminRaw = extractCookieRaw(adminLoginRes, 'qh_admin');
    assert.match(adminRaw, /HttpOnly/i);
    assert.match(adminRaw, /Secure/i);
    const adminCookie = extractCookiePair(adminLoginRes, 'qh_admin');

    const searchQRes = await fetch(`${ctx.baseUrl}/api/admin/questions/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      body: JSON.stringify({ quizId, q: '1' }),
    });
    assert.equal(searchQRes.status, 200);
    const searchQData = (await searchQRes.json()) as {
      questions: Array<{ id: number; stemMd: string }>;
    };
    assert.ok(searchQData.questions.length > 0);
    const targetQ = searchQData.questions[0];

    const updQRes = await fetch(`${ctx.baseUrl}/api/admin/questions/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      body: JSON.stringify({
        questionId: targetQ.id,
        stemMd: targetQ.stemMd,
      }),
    });
    assert.equal(updQRes.status, 200);

    // 5. Static guard: app.js không đẩy UUID lên URL bar hoặc URL gọi API session
    const appJsSrc = await (await fetch(`${ctx.baseUrl}/app.js`)).text();
    assert.doesNotMatch(appJsSrc, /\/api\/sessions\/\$\{/);
    assert.doesNotMatch(appJsSrc, /replaceState\([^)]*\/sessions\//);
    assert.match(appJsSrc, /replaceState\(null,\s*'',\s*'\/session'\)/);
  } finally {
    await ctx.cleanup();
  }
});

test('Study Tasks & Yesterday Review Calendar API: tạo lịch, checklist, nhắc ôn bài hôm qua & bảo mật chéo', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestA = extractCookiePair(subjRes, 'qh_guest');
    assert.ok(guestA);

    const guestBRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestB = extractCookiePair(guestBRes, 'qh_guest');
    assert.ok(guestB);

    const userARow = ctx.db
      .prepare('SELECT id FROM users WHERE guest_token = ?')
      .get(decodeURIComponent(guestA.slice('qh_guest='.length))) as { id: number };
    const quizRow = ctx.db
      .prepare('SELECT id, title FROM quizzes ORDER BY id ASC LIMIT 1')
      .get() as { id: number; title: string };

    // Tính hôm nay / hôm qua / ngày mai theo giờ Việt Nam
    const todayVn = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
    const shiftDay = (base: string, delta: number) => {
      const dt = new Date(`${base}T12:00:00Z`);
      dt.setUTCDate(dt.getUTCDate() + delta);
      return dt.toISOString().slice(0, 10);
    };
    const yesterdayVn = shiftDay(todayVn, -1);
    const tomorrowVn = shiftDay(todayVn, 1);

    // 1. Tạo 1 phiên làm bài vào ngày hôm qua -> phải xuất hiện trong yesterdayReminders
    const yesterdaySess = createSession(ctx.db, userARow.id, {
      quizId: quizRow.id,
      mode: 'practice',
      limit: 5,
      startedAt: new Date(`${yesterdayVn}T10:15:00+07:00`),
    });

    // Tạo 1 task hôm qua đã xong (remindTomorrow: true) và 1 task hôm qua chưa xong
    const yDoneRes = await fetch(`${ctx.baseUrl}/api/tasks/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        title: 'Học Chương 1 hôm qua',
        taskDate: yesterdayVn,
        startTime: '19:00',
        endTime: '20:00',
        subjectSlug: 'lich-su-dang',
        remindTomorrow: true,
        isCompleted: true,
      }),
    });
    assert.equal(yDoneRes.status, 201);

    const yPendingRes = await fetch(`${ctx.baseUrl}/api/tasks/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        title: 'Đọc lại bài thi thử hôm qua',
        taskDate: yesterdayVn,
        allDay: true,
        isCompleted: false,
      }),
    });
    assert.equal(yPendingRes.status, 201);

    // 2. Lấy GET /api/tasks và kiểm tra yesterdayReminders + badgeCount
    const ovRes = await fetch(`${ctx.baseUrl}/api/tasks`, {
      headers: { Cookie: guestA },
    });
    assert.equal(ovRes.status, 200);
    const ov = (await ovRes.json()) as {
      todayDate: string;
      yesterdayDate: string;
      dailySessions: Array<{ id: string }>;
      yesterdayReminders: Array<{
        kind: string;
        title: string;
        sourceSessionId: string | null;
        sourceTaskId: number | null;
        alreadyScheduledToday: boolean;
      }>;
      summary: {
        overdueCount: number;
        yesterdayReminderCount: number;
        badgeCount: number;
      };
    };
    assert.equal(ov.todayDate, todayVn);
    assert.equal(ov.yesterdayDate, yesterdayVn);
    assert.ok(ov.dailySessions.some((s) => s.id === yesterdaySess.id));
    assert.ok(ov.yesterdayReminders.some((r) => r.kind === 'session' && r.sourceSessionId === yesterdaySess.id));
    assert.ok(ov.yesterdayReminders.some((r) => r.kind === 'task_review'));
    assert.ok(ov.yesterdayReminders.some((r) => r.kind === 'task_carryover'));
    assert.equal(ov.summary.overdueCount, 1);
    assert.ok(ov.summary.yesterdayReminderCount >= 3);
    assert.ok(ov.summary.badgeCount >= 3);

    // 3. Tạo task hôm nay với repeat next_day_review -> tạo 2 task (hôm nay + ôn lại ngày mai)
    const createMainRes = await fetch(`${ctx.baseUrl}/api/tasks/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        title: 'Làm 50 câu Mật mã',
        taskDate: todayVn,
        startTime: '14:00',
        endTime: '15:30',
        color: 'purple',
        taskType: 'exam',
        repeatRule: 'next_day_review',
        subjectSlug: 'mat-ma-hoc-co-so',
        targetQuestions: 50,
      }),
    });
    assert.equal(createMainRes.status, 201);
    const createdMain = (await createMainRes.json()) as {
      createdCount: number;
      task: { id: number; taskDate: string; color: string; startTime: string };
    };
    assert.equal(createdMain.createdCount, 2);
    assert.equal(createdMain.task.color, 'purple');
    assert.equal(createdMain.task.startTime, '14:00');

    // Repeat daily -> tạo 7 task
    const dailyRes = await fetch(`${ctx.baseUrl}/api/tasks/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        title: 'Ôn nhanh 15p buổi sáng',
        taskDate: todayVn,
        startTime: '07:30',
        endTime: '07:45',
        repeatRule: 'daily',
      }),
    });
    assert.equal(dailyRes.status, 201);
    const dailyData = (await dailyRes.json()) as { createdCount: number; task: { id: number } };
    assert.equal(dailyData.createdCount, 7);

    // 4. Cập nhật task
    const updRes = await fetch(`${ctx.baseUrl}/api/tasks/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        id: createdMain.task.id,
        title: 'Làm 60 câu Mật mã',
        color: 'teal',
        startTime: '15:00',
        endTime: '16:30',
      }),
    });
    assert.equal(updRes.status, 200);
    const updData = (await updRes.json()) as {
      task: { title: string; color: string; startTime: string };
    };
    assert.equal(updData.task.title, 'Làm 60 câu Mật mã');
    assert.equal(updData.task.color, 'teal');
    assert.equal(updData.task.startTime, '15:00');

    // 5. Toggle hoàn thành task (remindTomorrow = true) -> tự tạo followUpTask cho ngày mai nếu chưa có
    const toggleRes = await fetch(`${ctx.baseUrl}/api/tasks/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({ id: dailyData.task.id, isCompleted: true }),
    });
    assert.equal(toggleRes.status, 200);
    const toggleData = (await toggleRes.json()) as {
      task: { isCompleted: boolean };
      followUpTask: { taskDate: string; taskType: string; title: string } | null;
    };
    assert.equal(toggleData.task.isCompleted, true);
    assert.ok(toggleData.followUpTask);
    assert.equal(toggleData.followUpTask?.taskDate, tomorrowVn);
    assert.equal(toggleData.followUpTask?.taskType, 'review_yesterday');
    assert.match(toggleData.followUpTask?.title || '', /Ôn tập lại/);

    // 6. Đưa nhắc nhở phiên hôm qua vào lịch hôm nay (idempotent: 201 rồi 200)
    const sched1 = await fetch(`${ctx.baseUrl}/api/tasks/schedule-review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        title: `Ôn tập: ${quizRow.title}`,
        subjectSlug: 'lich-su-dang',
        quizId: quizRow.id,
        sourceSessionId: yesterdaySess.id,
      }),
    });
    assert.equal(sched1.status, 201);
    const sched1Data = (await sched1.json()) as { alreadyExists: boolean };
    assert.equal(sched1Data.alreadyExists, false);

    const sched2 = await fetch(`${ctx.baseUrl}/api/tasks/schedule-review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        title: `Ôn tập: ${quizRow.title}`,
        subjectSlug: 'lich-su-dang',
        quizId: quizRow.id,
        sourceSessionId: yesterdaySess.id,
      }),
    });
    assert.equal(sched2.status, 200);
    const sched2Data = (await sched2.json()) as { alreadyExists: boolean };
    assert.equal(sched2Data.alreadyExists, true);

    // 7. Chặn truy cập chéo user -> 404
    for (const ep of ['/api/tasks/update', '/api/tasks/toggle', '/api/tasks/delete']) {
      const crossRes = await fetch(`${ctx.baseUrl}${ep}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: guestB },
        body: JSON.stringify({ id: createdMain.task.id, title: 'Hack' }),
      });
      assert.equal(crossRes.status, 404);
    }

    // 8. Xóa task & kiểm tra SPA /tasks + /api/tasks/badge
    const delRes = await fetch(`${ctx.baseUrl}/api/tasks/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({ id: createdMain.task.id }),
    });
    assert.equal(delRes.status, 200);

    const badgeRes = await fetch(`${ctx.baseUrl}/api/tasks/badge`, {
      headers: { Cookie: guestA },
    });
    assert.equal(badgeRes.status, 200);

    const tasksSpaRes = await fetch(`${ctx.baseUrl}/tasks`);
    assert.equal(tasksSpaRes.status, 200);
    assert.match(tasksSpaRes.headers.get('content-type') || '', /text\/html/);
    await tasksSpaRes.text();
  } finally {
    await ctx.cleanup();
  }
});

test('Video to Audio & Gemini Speech-to-Text API: cấu hình key an toàn, upload stream, tách audio, chép lời SRT, Range audio & bảo mật chéo', async () => {
  const fakeMp3Bytes = Buffer.from('ID3FAKE-MP3-AUDIO-PAYLOAD-0123456789', 'utf8');
  const ctx = await startTestContext({
    mediaRuntime: {
      extractAudio: async (_inputPath, outputMp3Path) => {
        fs.writeFileSync(outputMp3Path, fakeMp3Bytes);
      },
      probeDuration: async () => 42.5,
      transcribeAudio: async ({ language, model }) => ({
        transcriptText: `Xin chào (${language}, ${model}). Nội dung ôn tập Chương 1.`,
        segments: [
          { startSec: 0, endSec: 3.5, text: 'Xin chào các bạn.' },
          { startSec: 3.5, endSec: 8, text: 'Nội dung ôn tập Chương 1.' },
        ],
        transcriptSrt:
          '1\n00:00:00,000 --> 00:00:03,500\nXin chào các bạn.\n\n2\n00:00:03,500 --> 00:00:08,000\nNội dung ôn tập Chương 1.',
      }),
    },
  });

  try {
    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestA = extractCookiePair(subjRes, 'qh_guest');
    assert.ok(guestA);

    const guestBRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestB = extractCookiePair(guestBRes, 'qh_guest');
    assert.ok(guestB);

    // 1. Lưu cấu hình Gemini API Key -> phải mask key, không bao giờ trả raw key
    const fakeSecretKey = 'AIzaSyFakeSecretTestKey1234567890ABCD';
    const saveCfgRes = await fetch(`${ctx.baseUrl}/api/media/config`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        apiKey: fakeSecretKey,
        model: 'gemini-2.5-flash',
      }),
    });
    assert.equal(saveCfgRes.status, 200);
    const savedCfg = (await saveCfgRes.json()) as {
      hasApiKey: boolean;
      maskedKey: string | null;
      model: string;
    };
    assert.equal(savedCfg.hasApiKey, true);
    assert.equal(savedCfg.model, 'gemini-2.5-flash');
    assert.ok(savedCfg.maskedKey && savedCfg.maskedKey.startsWith('AIza'));
    assert.ok(!JSON.stringify(savedCfg).includes(fakeSecretKey));

    // 2. Upload stream video.mp4
    const fakeVideoPayload = 'FAKE_MP4_VIDEO_BYTES_FOR_STREAM_TEST';
    const uploadRes = await fetch(
      `${ctx.baseUrl}/api/media/upload?filename=${encodeURIComponent(
        'bai-giang-chuong-1.mp4'
      )}&mode=audio_and_text&language=vi&model=gemini-2.5-flash`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          Cookie: guestA,
        },
        body: fakeVideoPayload,
      }
    );
    assert.equal(uploadRes.status, 201);
    const uploadData = (await uploadRes.json()) as { job: { id: string } };
    const jobId = uploadData.job.id;
    assert.ok(jobId);

    // Chờ worker nền xử lý xong
    type MediaJobTestDetail = {
      status: string;
      hasAudio: boolean;
      hasTranscript: boolean;
      durationSec: number | null;
      transcriptText: string;
      segments: Array<{ startSec: number; endSec: number; text: string }>;
      transcriptSrt: string;
    };
    let finalJob: MediaJobTestDetail | null = null;

    for (let i = 0; i < 40; i++) {
      await new Promise((r) => setTimeout(r, 40));
      const detailRes = await fetch(`${ctx.baseUrl}/api/media/jobs/${jobId}`, {
        headers: { Cookie: guestA },
      });
      assert.equal(detailRes.status, 200);
      const detailJson = (await detailRes.json()) as {
        job: MediaJobTestDetail | null;
      };
      if (
        detailJson.job &&
        (detailJson.job.status === 'done' || detailJson.job.status === 'failed')
      ) {
        finalJob = detailJson.job;
        break;
      }
    }

    assert.ok(finalJob);
    assert.equal(finalJob?.status, 'done');
    assert.equal(finalJob?.hasAudio, true);
    assert.equal(finalJob?.hasTranscript, true);
    assert.equal(finalJob?.durationSec, 42.5);
    assert.match(finalJob?.transcriptText || '', /Nội dung ôn tập Chương 1/);
    assert.equal(finalJob?.segments.length, 2);

    // 3. Stream Audio hỗ trợ Range header (206 Partial Content)
    const rangeRes = await fetch(`${ctx.baseUrl}/api/media/audio/${jobId}`, {
      headers: {
        Cookie: guestA,
        Range: 'bytes=0-14',
      },
    });
    assert.equal(rangeRes.status, 206);
    assert.equal(
      rangeRes.headers.get('content-range'),
      `bytes 0-14/${fakeMp3Bytes.length}`
    );
    const partialBuf = Buffer.from(await rangeRes.arrayBuffer());
    assert.equal(
      partialBuf.toString('utf8'),
      Buffer.from(fakeMp3Bytes.subarray(0, 15)).toString('utf8')
    );

    // 4. Tải xuống .txt, .srt, .mp3
    const txtRes = await fetch(
      `${ctx.baseUrl}/api/media/download/${jobId}?format=txt`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(txtRes.status, 200);
    assert.match(await txtRes.text(), /Nội dung ôn tập Chương 1/);

    const srtRes = await fetch(
      `${ctx.baseUrl}/api/media/download/${jobId}?format=srt`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(srtRes.status, 200);
    assert.match(await srtRes.text(), /00:00:00,000 --> 00:00:03,500/);

    const mp3DlRes = await fetch(
      `${ctx.baseUrl}/api/media/download/${jobId}?format=mp3`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(mp3DlRes.status, 200);
    const dlBuf = Buffer.from(await mp3DlRes.arrayBuffer());
    assert.equal(dlBuf.equals(fakeMp3Bytes), true);

    // 5. Đính kèm ảnh sơ đồ minh họa (kiểm tra định dạng, magic bytes, lấy ảnh & bảo mật chéo)
    const badSvgRes = await fetch(
      `${ctx.baseUrl}/api/media/jobs/${jobId}/diagrams?filename=${encodeURIComponent('evil.svg')}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', Cookie: guestA },
        body: '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
      }
    );
    assert.equal(badSvgRes.status, 400);

    const badMagicRes = await fetch(
      `${ctx.baseUrl}/api/media/jobs/${jobId}/diagrams?filename=${encodeURIComponent('fake.png')}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', Cookie: guestA },
        body: 'NOT_A_REAL_PNG_FILE',
      }
    );
    assert.equal(badMagicRes.status, 400);

    const pngHeader1 = Buffer.from(
      '89504e470d0a1a0a0000000d4948445200000001000000010802000000907753de',
      'hex'
    );
    const pngHeader2 = Buffer.from(
      '89504e470d0a1a0a0000000d4948445200000002000000020802000000fd6472aa',
      'hex'
    );

    const diagUpload1 = await fetch(
      `${ctx.baseUrl}/api/media/jobs/${jobId}/diagrams?filename=${encodeURIComponent(
        'so-do-anh-xa.png'
      )}&caption=${encodeURIComponent('Sơ đồ ánh xạ địa chỉ')}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', Cookie: guestA },
        body: pngHeader1,
      }
    );
    assert.equal(diagUpload1.status, 201);
    const diag1Data = (await diagUpload1.json()) as {
      diagram: { id: string; caption: string; imageUrl: string };
      job: { diagramCount: number; diagrams: Array<{ id: string }> };
    };
    assert.equal(diag1Data.diagram.caption, 'Sơ đồ ánh xạ địa chỉ');
    assert.equal(diag1Data.job.diagramCount, 1);

    const diagUpload2 = await fetch(
      `${ctx.baseUrl}/api/media/jobs/${jobId}/diagrams?filename=${encodeURIComponent(
        'so-do-luong-xu-ly.png'
      )}&caption=${encodeURIComponent('Luồng xử lý')}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', Cookie: guestA },
        body: pngHeader2,
      }
    );
    assert.equal(diagUpload2.status, 201);
    const diag2Data = (await diagUpload2.json()) as {
      diagram: { id: string };
      job: { diagramCount: number; diagrams: Array<{ id: string }> };
    };
    assert.equal(diag2Data.job.diagramCount, 2);
    assert.equal(diag2Data.job.diagrams.length, 2);

    const listJobsRes = await fetch(`${ctx.baseUrl}/api/media/jobs`, {
      headers: { Cookie: guestA },
    });
    assert.equal(listJobsRes.status, 200);
    const listJobsData = (await listJobsRes.json()) as {
      jobs: Array<{ id: string; diagramCount: number }>;
    };
    assert.equal(
      listJobsData.jobs.find((j) => j.id === jobId)?.diagramCount,
      2
    );

    const fetchDiag1 = await fetch(
      `${ctx.baseUrl}/api/media/diagrams/${diag1Data.diagram.id}`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(fetchDiag1.status, 200);
    assert.equal(fetchDiag1.headers.get('content-type'), 'image/png');
    assert.equal(fetchDiag1.headers.get('x-content-type-options'), 'nosniff');
    const fetchedBuf1 = Buffer.from(await fetchDiag1.arrayBuffer());
    assert.equal(fetchedBuf1.equals(pngHeader1), true);

    const dlDiag1 = await fetch(
      `${ctx.baseUrl}/api/media/diagrams/${diag1Data.diagram.id}?download=1`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(dlDiag1.status, 200);
    assert.match(dlDiag1.headers.get('content-disposition') || '', /^attachment;/);
    await dlDiag1.arrayBuffer();

    // 6. Chặn truy cập chéo user -> 404 (cả job lẫn ảnh sơ đồ)
    const crossGetRes = await fetch(`${ctx.baseUrl}/api/media/jobs/${jobId}`, {
      headers: { Cookie: guestB },
    });
    assert.equal(crossGetRes.status, 404);

    const crossAudioRes = await fetch(`${ctx.baseUrl}/api/media/audio/${jobId}`, {
      headers: { Cookie: guestB },
    });
    assert.equal(crossAudioRes.status, 404);

    const crossDiagUpload = await fetch(
      `${ctx.baseUrl}/api/media/jobs/${jobId}/diagrams?filename=hack.png`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream', Cookie: guestB },
        body: pngHeader1,
      }
    );
    assert.equal(crossDiagUpload.status, 404);

    const crossDiagGet = await fetch(
      `${ctx.baseUrl}/api/media/diagrams/${diag1Data.diagram.id}`,
      { headers: { Cookie: guestB } }
    );
    assert.equal(crossDiagGet.status, 404);

    const crossDiagDel = await fetch(`${ctx.baseUrl}/api/media/jobs/diagrams/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestB },
      body: JSON.stringify({ id: diag1Data.diagram.id }),
    });
    assert.equal(crossDiagDel.status, 404);

    const crossDelRes = await fetch(`${ctx.baseUrl}/api/media/jobs/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestB },
      body: JSON.stringify({ id: jobId }),
    });
    assert.equal(crossDelRes.status, 404);

    // 7. Xóa riêng 1 ảnh sơ đồ -> file trên đĩa bị xóa, ảnh thứ 2 vẫn còn
    const delDiag1Res = await fetch(`${ctx.baseUrl}/api/media/jobs/diagrams/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({ id: diag1Data.diagram.id }),
    });
    assert.equal(delDiag1Res.status, 200);
    const delDiag1Json = (await delDiag1Res.json()) as {
      deleted: boolean;
      job: { diagramCount: number };
    };
    assert.equal(delDiag1Json.deleted, true);
    assert.equal(delDiag1Json.job.diagramCount, 1);
    assert.equal(
      fs.existsSync(
        path.join(ctx.tmpMediaDir, `${jobId}_diag_${diag1Data.diagram.id}.png`)
      ),
      false
    );

    const goneDiag1Res = await fetch(
      `${ctx.baseUrl}/api/media/diagrams/${diag1Data.diagram.id}`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(goneDiag1Res.status, 404);

    // 8. Xóa job -> file MP3 và toàn bộ ảnh sơ đồ trên đĩa cũng được dọn sạch & SPA /media hoạt động
    const delRes = await fetch(`${ctx.baseUrl}/api/media/jobs/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({ id: jobId }),
    });
    assert.equal(delRes.status, 200);
    assert.equal(fs.existsSync(path.join(ctx.tmpMediaDir, `${jobId}.mp3`)), false);
    assert.equal(
      fs.existsSync(
        path.join(ctx.tmpMediaDir, `${jobId}_diag_${diag2Data.diagram.id}.png`)
      ),
      false
    );

    const mediaSpaRes = await fetch(`${ctx.baseUrl}/media`);
    assert.equal(mediaSpaRes.status, 200);
    assert.match(mediaSpaRes.headers.get('content-type') || '', /text\/html/);
    await mediaSpaRes.text();
  } finally {
    await ctx.cleanup();
  }
});

test('OS Audio Review: 50 câu tự luận Hệ điều hành, tiến độ đã thuộc/lượt nghe, static Range 206 MP3 & bảo mật route', async () => {
  const ctx = await startTestContext();
  try {
    syncQuizDocDirectory(ctx.db, DEFAULT_QUIZ_DOC_DIR);

    const subjRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestA = extractCookiePair(subjRes, 'qh_guest');
    assert.ok(guestA);

    const guestBRes = await fetch(`${ctx.baseUrl}/api/subjects`);
    const guestB = extractCookiePair(guestBRes, 'qh_guest');
    assert.ok(guestB);

    // 1. Môn khác (kể cả Hệ điều hành Win&Linux) trả 404
    const wrongSubjRes = await fetch(
      `${ctx.baseUrl}/api/subjects/lich-su-dang/audio-review`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(wrongSubjRes.status, 404);

    const winLinuxRes = await fetch(
      `${ctx.baseUrl}/api/subjects/he-dieu-hanh-win-linux/audio-review`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(winLinuxRes.status, 404);

    // 2. Lấy đủ 50 bài ôn tập môn Hệ điều hành (he-dieu-hanh) và xác nhận toàn bộ file MP3 tồn tại
    const allSubjectsData = (await (
      await fetch(`${ctx.baseUrl}/api/subjects`, { headers: { Cookie: guestA } })
    ).json()) as { subjects: Array<{ slug: string; name: string }> };
    const osSubj = allSubjectsData.subjects.find((s) => s.slug === 'he-dieu-hanh');
    assert.ok(osSubj);
    assert.equal(osSubj.name, 'Hệ điều hành');

    const ovRes = await fetch(
      `${ctx.baseUrl}/api/subjects/he-dieu-hanh/audio-review`,
      { headers: { Cookie: guestA } }
    );
    assert.equal(ovRes.status, 200);
    const ov = (await ovRes.json()) as {
      subjectSlug: string;
      categories: Array<{ id: string }>;
      items: Array<{
        id: string;
        code: string;
        prompt: string;
        audioUrl: string;
        transcript: string;
        diagrams: Array<{ title: string; imageUrl: string; caption?: string }>;
        mastered: boolean;
        playCount: number;
      }>;
      summary: { total: number; masteredCount: number; totalPlays: number };
    };
    assert.equal(ov.subjectSlug, 'he-dieu-hanh');
    assert.equal(ov.categories.length, 3);
    assert.deepEqual(
      ov.categories.map((c) => c.id),
      ['part1', 'part2', 'part3']
    );
    assert.equal(ov.items.length, 50);
    assert.equal(ov.summary.total, 50);
    assert.equal(ov.summary.masteredCount, 0);

    for (const item of ov.items) {
      const diskPath = path.join(
        PROJECT_ROOT,
        'web',
        'public',
        item.audioUrl.replace(/^\/+/, '')
      );
      assert.equal(fs.existsSync(diskPath), true, `Missing asset: ${diskPath}`);
      assert.ok(
        typeof item.transcript === 'string' && item.transcript.trim().length > 20,
        `Missing transcript for ${item.id}`
      );
      assert.ok(Array.isArray(item.diagrams), `Missing diagrams array for ${item.id}`);
      for (const diag of item.diagrams) {
        const diagDiskPath = path.join(
          PROJECT_ROOT,
          'web',
          'public',
          diag.imageUrl.replace(/^\/+/, '')
        );
        assert.equal(fs.existsSync(diagDiskPath), true, `Missing diagram: ${diagDiskPath}`);
      }
    }

    const byId = new Map(ov.items.map((x) => [x.id, x]));
    assert.match(byId.get('cau-1-13')?.prompt || '', /bế tắc/i);
    assert.match(byId.get('cau-1-14')?.prompt || '', /địa chỉ lô gic/i);
    assert.match(byId.get('cau-2-3')?.prompt || '', /cấu trúc/i);
    assert.match(byId.get('cau-2-5')?.prompt || '', /5 trạng thái/i);
    assert.match(byId.get('cau-2-6')?.prompt || '', /Điều độ tiến trình/i);
    assert.match(byId.get('cau-2-20')?.prompt || '', /thư mục 1 mức và 2 mức/i);
    assert.match(byId.get('cau-2-22')?.prompt || '', /không gian trống/i);

    assert.match(byId.get('cau-1-16')?.diagrams[0]?.imageUrl || '', /hinh-1-16-anh-xa-phan-chuong\.png$/);
    assert.match(byId.get('cau-1-18')?.diagrams[0]?.imageUrl || '', /hinh-1-18-anh-xa-phan-doan\.png$/);
    assert.equal(byId.get('cau-2-3')?.diagrams.length, 3);
    assert.match(byId.get('cau-2-3')?.diagrams[0]?.imageUrl || '', /hinh-2-3-cau-truc-nguyen-khoi\.png$/);
    assert.match(byId.get('cau-2-3')?.diagrams[1]?.imageUrl || '', /hinh-2-3-cau-truc-phan-lop\.png$/);
    assert.match(byId.get('cau-2-3')?.diagrams[2]?.imageUrl || '', /hinh-2-3-cau-truc-vi-phan\.png$/);
    assert.match(byId.get('cau-2-4')?.diagrams[0]?.imageUrl || '', /hinh-2-4-don-va-da-chuong-trinh\.png$/);
    assert.match(byId.get('cau-2-5')?.diagrams[0]?.imageUrl || '', /hinh-2-5-5-trang-thai-tien-trinh\.png$/);
    assert.match(byId.get('cau-2-14')?.diagrams[0]?.imageUrl || '', /hinh-2-14-phan-doan-va-phan-trang\.png$/);
    assert.match(byId.get('cau-2-21')?.diagrams[0]?.imageUrl || '', /hinh-2-21-cap-phat-file-lien-tiep\.png$/);

    for (const noDiagId of ['cau-1-15', 'cau-1-17', 'cau-2-17']) {
      assert.equal(byId.get(noDiagId)?.diagrams.length, 0, `${noDiagId} should not have a diagram`);
    }
    for (const removedId of ['tong-hop-1', 'tong-hop-2', 'chuyen-de-5-trang-thai', 'chuyen-de-be-tac']) {
      assert.equal(byId.has(removedId), false, `${removedId} should be removed`);
    }

    const diagRes = await fetch(
      `${ctx.baseUrl}${byId.get('cau-1-16')!.diagrams[0].imageUrl}`
    );
    assert.equal(diagRes.status, 200);
    assert.equal(diagRes.headers.get('content-type'), 'image/png');
    assert.ok((await diagRes.arrayBuffer()).byteLength > 1000);

    // 3. Static MP3 hỗ trợ HTTP Range (206 Partial Content) và full 200
    const firstAudioUrl = `${ctx.baseUrl}${ov.items[0].audioUrl}`;
    const fullAudioRes = await fetch(firstAudioUrl);
    assert.equal(fullAudioRes.status, 200);
    assert.equal(fullAudioRes.headers.get('accept-ranges'), 'bytes');
    assert.equal(fullAudioRes.headers.get('content-type'), 'audio/mpeg');
    const fullBuf = await fullAudioRes.arrayBuffer();
    assert.ok(fullBuf.byteLength > 1000);

    const rangeAudioRes = await fetch(firstAudioUrl, {
      headers: { Range: 'bytes=0-127' },
    });
    assert.equal(rangeAudioRes.status, 206);
    assert.match(rangeAudioRes.headers.get('content-range') || '', /^bytes 0-127\/\d+$/);
    const rangeBuf = await rangeAudioRes.arrayBuffer();
    assert.equal(rangeBuf.byteLength, 128);

    // 4. Đánh dấu đã thuộc, ghi nhận lượt nghe & cô lập theo user
    const mRes = await fetch(`${ctx.baseUrl}/api/audio-review/mastered`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        subjectSlug: 'he-dieu-hanh',
        itemId: 'cau-1-1',
        mastered: true,
      }),
    });
    assert.equal(mRes.status, 200);
    const mData = (await mRes.json()) as {
      item: { mastered: boolean };
      summary: { masteredCount: number };
    };
    assert.equal(mData.item.mastered, true);
    assert.equal(mData.summary.masteredCount, 1);

    const pRes = await fetch(`${ctx.baseUrl}/api/audio-review/played`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({
        subjectSlug: 'he-dieu-hanh',
        itemId: 'cau-1-1',
      }),
    });
    assert.equal(pRes.status, 200);
    const pData = (await pRes.json()) as {
      item: { playCount: number };
      summary: { totalPlays: number };
    };
    assert.equal(pData.item.playCount, 1);
    assert.equal(pData.summary.totalPlays, 1);

    // Guest B vẫn là 0 đã thuộc
    const ovBRes = await fetch(
      `${ctx.baseUrl}/api/subjects/he-dieu-hanh/audio-review`,
      { headers: { Cookie: guestB } }
    );
    const ovB = (await ovBRes.json()) as { summary: { masteredCount: number } };
    assert.equal(ovB.summary.masteredCount, 0);

    // 5. Đặt lại tiến độ & kiểm tra SPA route
    const resetRes = await fetch(`${ctx.baseUrl}/api/audio-review/reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: guestA },
      body: JSON.stringify({ subjectSlug: 'he-dieu-hanh' }),
    });
    assert.equal(resetRes.status, 200);
    const resetOv = (await resetRes.json()) as {
      summary: { masteredCount: number; totalPlays: number };
    };
    assert.equal(resetOv.summary.masteredCount, 0);
    assert.equal(resetOv.summary.totalPlays, 0);

    const spaRes = await fetch(
      `${ctx.baseUrl}/subjects/he-dieu-hanh/audio-review`
    );
    assert.equal(spaRes.status, 200);
    assert.match(spaRes.headers.get('content-type') || '', /text\/html/);
    await spaRes.text();
  } finally {
    await ctx.cleanup();
  }
});
