import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import {
  resolveGuestUser,
  signAdminToken,
  verifyAdminToken,
} from './auth/tokens.ts';
import {
  DEFAULT_QUIZ_DOC_DIR,
  PROJECT_ROOT,
  verifyPassword,
} from './db/connection.ts';
import {
  parseQuizMarkdown,
  updateQuestionInMarkdown,
} from './parser/markdownParser.ts';
import {
  clearUserHistory,
  createSession,
  deleteSession,
  getSessionView,
  HttpError,
  listQuizzesBySubject,
  listRecentSessions,
  listSubjects,
  listWrongQuestionsBySubject,
  resetSession,
  submitAnswer,
  submitSession,
} from './services/sessionService.ts';
import {
  getMorningCheckinSummary,
  recordManualCheckin,
} from './services/checkinService.ts';
import {
  ensureSubject,
  syncQuizDocDirectory,
  upsertParsedQuiz,
} from './services/syncService.ts';
import { getSubjectTimeline } from './services/timelineService.ts';
import type {
  CheckinStatus,
  QuizMode,
  QuizOption,
  WrongReviewScope,
} from './types.ts';
import { toSlug } from './utils/slug.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PUBLIC_DIR = path.join(PROJECT_ROOT, 'web', 'public');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function sendJson(
  res: http.ServerResponse,
  statusCode: number,
  data: unknown
): void {
  const payload = JSON.stringify(data);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(payload);
}

async function readJsonBody<T = Record<string, unknown>>(
  req: http.IncomingMessage
): Promise<T> {
  const chunks: Buffer[] = [];
  let totalBytes = 0;
  const MAX_BYTES = 5 * 1024 * 1024;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BYTES) {
      throw new HttpError(413, 'Dữ liệu gửi lên vượt quá giới hạn 5MB.');
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {} as T;
  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new HttpError(400, 'Body JSON không hợp lệ.');
  }
}

function serveStaticFile(
  publicDir: string,
  reqPath: string,
  res: http.ServerResponse
): void {
  const resolvedPublicDir = path.resolve(publicDir);
  const cleanPath = reqPath === '/' ? '/index.html' : reqPath;
  const relPath = cleanPath.replace(/^[/\\]+/, '');
  let targetFile = path.resolve(resolvedPublicDir, relPath);
  const isInsidePublic =
    targetFile === resolvedPublicDir ||
    targetFile.startsWith(resolvedPublicDir + path.sep);
  const isAssetRequest =
    cleanPath.startsWith('/quiz-assets/') ||
    /\.(png|jpe?g|gif|webp|svg|ico|css|js|map)$/i.test(cleanPath);

  if (
    !isInsidePublic ||
    !fs.existsSync(targetFile) ||
    fs.statSync(targetFile).isDirectory()
  ) {
    if (isAssetRequest) {
      res.statusCode = 404;
      res.end('Not Found');
      return;
    }
    // SPA fallback to index.html for client-side routes
    targetFile = path.join(resolvedPublicDir, 'index.html');
  }

  if (!fs.existsSync(targetFile)) {
    res.statusCode = 404;
    res.end('Not Found');
    return;
  }

  const ext = path.extname(targetFile).toLowerCase();
  res.statusCode = 200;
  res.setHeader(
    'Content-Type',
    MIME_TYPES[ext] || 'application/octet-stream'
  );
  if (cleanPath.startsWith('/quiz-assets/')) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  }
  fs.createReadStream(targetFile).pipe(res);
}

export interface AppServerOptions {
  db: DatabaseSync;
  quizDocDir?: string;
  publicDir?: string;
}

export function createAppServer(options: AppServerOptions): http.Server {
  const {
    db,
    quizDocDir = DEFAULT_QUIZ_DOC_DIR,
    publicDir = DEFAULT_PUBLIC_DIR,
  } = options;

  return http.createServer(async (req, res) => {
    try {
      const method = (req.method || 'GET').toUpperCase();
      const urlObj = new URL(req.url || '/', 'http://localhost');
      const pathname = decodeURIComponent(urlObj.pathname);

      if (!pathname.startsWith('/api/')) {
        serveStaticFile(publicDir, pathname, res);
        return;
      }

      if (method === 'GET' && pathname === '/api/health') {
        const counts = db
          .prepare(
            `SELECT
               (SELECT COUNT(*) FROM subjects) AS subjects,
               (SELECT COUNT(*) FROM quizzes) AS quizzes,
               (SELECT COUNT(*) FROM questions WHERE is_active = 1) AS questions`
          )
          .get();
        sendJson(res, 200, { ok: true, counts });
        return;
      }

      // Admin login does not require guest token
      if (method === 'POST' && pathname === '/api/admin/login') {
        const body = await readJsonBody<{ username?: string; password?: string }>(
          req
        );
        const username = (body.username || 'admin').trim();
        const password = body.password || '';
        const adminRow = db
          .prepare(
            'SELECT id, username, password_hash, role FROM users WHERE username = ? AND role = ?'
          )
          .get(username, 'admin') as
          | {
              id: number;
              username: string;
              password_hash: string;
              role: string;
            }
          | undefined;

        if (!adminRow || !verifyPassword(password, adminRow.password_hash)) {
          throw new HttpError(401, 'Sai tên đăng nhập hoặc mật khẩu Admin.');
        }

        const token = signAdminToken(adminRow.id, adminRow.username);
        res.setHeader(
          'Set-Cookie',
          `qh_admin=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
        );
        sendJson(res, 200, {
          ok: true,
          token,
          username: adminRow.username,
        });
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/me') {
        const admin = verifyAdminToken(req);
        if (!admin) {
          sendJson(res, 200, { authenticated: false });
          return;
        }
        sendJson(res, 200, {
          authenticated: true,
          username: admin.username,
        });
        return;
      }

      if (method === 'POST' && pathname === '/api/admin/logout') {
        res.setHeader(
          'Set-Cookie',
          'qh_admin=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0'
        );
        sendJson(res, 200, { ok: true });
        return;
      }

      // Admin protected routes
      if (pathname.startsWith('/api/admin/')) {
        const admin = verifyAdminToken(req);
        if (!admin) {
          throw new HttpError(401, 'Yêu cầu đăng nhập Admin.');
        }

        if (method === 'POST' && pathname === '/api/admin/sync') {
          const report = syncQuizDocDirectory(db, quizDocDir);
          sendJson(res, 200, report);
          return;
        }

        if (method === 'POST' && pathname === '/api/admin/subjects') {
          const body = await readJsonBody<{
            name?: string;
            description?: string;
          }>(req);
          if (!body.name || !body.name.trim()) {
            throw new HttpError(400, 'Tên môn học không được để trống.');
          }
          const subject = ensureSubject(
            db,
            body.name.trim(),
            (body.description || '').trim()
          );
          fs.mkdirSync(path.join(quizDocDir, subject.name), { recursive: true });
          sendJson(res, subject.created ? 201 : 200, subject);
          return;
        }

        if (method === 'POST' && pathname === '/api/admin/quizzes/preview') {
          const body = await readJsonBody<{
            filename?: string;
            content?: string;
          }>(req);
          if (!body.content || !body.content.trim()) {
            throw new HttpError(400, 'Nội dung file Markdown bị trống.');
          }
          const filename = (body.filename || 'quiz-upload.md').trim();
          const parsed = parseQuizMarkdown(body.content, { filename });
          const errorCount = parsed.issues.filter(
            (i) => i.level === 'error'
          ).length;
          sendJson(res, 200, {
            canPublish: errorCount === 0 && parsed.questions.length > 0,
            title: parsed.title,
            slug: parsed.slug,
            examQuestionCount: parsed.examQuestionCount,
            timeLimitSec: parsed.timeLimitSec,
            chapters: parsed.chapters,
            totalQuestions: parsed.questions.length,
            issues: parsed.issues,
            previewQuestions: parsed.questions.slice(0, 50),
          });
          return;
        }

        if (method === 'POST' && pathname === '/api/admin/quizzes/publish') {
          const body = await readJsonBody<{
            subjectName?: string;
            subjectSlug?: string;
            filename?: string;
            content?: string;
            saveToDisk?: boolean;
          }>(req);

          if (!body.content || !body.content.trim()) {
            throw new HttpError(400, 'Nội dung Markdown không được để trống.');
          }

          let targetSubject:
            | { id: number; name: string; slug: string }
            | undefined;

          if (body.subjectSlug) {
            targetSubject = db
              .prepare('SELECT id, name, slug FROM subjects WHERE slug = ?')
              .get(body.subjectSlug) as typeof targetSubject;
          }
          if (!targetSubject && body.subjectName) {
            const created = ensureSubject(db, body.subjectName);
            targetSubject = {
              id: created.id,
              name: created.name,
              slug: created.slug,
            };
          }
          if (!targetSubject) {
            throw new HttpError(400, 'Cần chọn hoặc nhập tên môn học.');
          }

          const rawFilename = (body.filename || `${toSlug(targetSubject.name)}-quiz.md`).trim();
          const safeFileName = path.basename(
            rawFilename.toLowerCase().endsWith('.md')
              ? rawFilename
              : `${rawFilename}.md`
          );

          const parsed = parseQuizMarkdown(body.content, {
            filename: safeFileName,
          });
          const errors = parsed.issues.filter((i) => i.level === 'error');
          if (errors.length > 0) {
            sendJson(res, 400, {
              error: 'File Markdown còn lỗi định dạng, chưa thể Publish.',
              issues: parsed.issues,
            });
            return;
          }

          let sourceRel = `upload/${safeFileName}`;
          if (body.saveToDisk !== false) {
            const subjDir = path.join(quizDocDir, targetSubject.name);
            fs.mkdirSync(subjDir, { recursive: true });
            const destPath = path.join(subjDir, safeFileName);
            fs.writeFileSync(destPath, body.content, 'utf8');
            sourceRel = path.relative(path.dirname(quizDocDir), destPath);
          }

          const resUpsert = upsertParsedQuiz(
            db,
            targetSubject.id,
            parsed,
            sourceRel
          );

          sendJson(res, 200, {
            ok: true,
            subject: targetSubject,
            quizId: resUpsert.quizId,
            status: resUpsert.status,
            title: parsed.title,
            totalQuestions: parsed.questions.length,
          });
          return;
        }

        const adminQuestionsMatch = pathname.match(
          /^\/api\/admin\/quizzes\/(\d+)\/questions$/
        );
        if (method === 'GET' && adminQuestionsMatch) {
          const quizId = Number(adminQuestionsMatch[1]);
          const qSearch = (urlObj.searchParams.get('q') || '').trim().toLowerCase();
          const rows = db
            .prepare(
              `SELECT
                 q.id, q.num, q.question_type AS questionType,
                 q.stem_md AS stemMd, q.options_json AS optionsJson,
                 q.correct_option_ids_json AS correctOptionIdsJson,
                 q.ref_md AS refMd, c.title AS chapterTitle
               FROM questions q
               JOIN chapters c ON c.id = q.chapter_id
               WHERE q.quiz_id = ? AND q.is_active = 1
               ORDER BY c.chapter_index ASC, q.num ASC`
            )
            .all(quizId) as Array<{
            id: number;
            num: number;
            questionType: string;
            stemMd: string;
            optionsJson: string;
            correctOptionIdsJson: string;
            refMd: string;
            chapterTitle: string;
          }>;

          const items = rows
            .map((r) => ({
              id: r.id,
              num: r.num,
              questionType: r.questionType,
              chapterTitle: r.chapterTitle,
              stemMd: r.stemMd,
              options: JSON.parse(r.optionsJson) as QuizOption[],
              correctOptionIds: JSON.parse(r.correctOptionIdsJson) as string[],
              refMd: r.refMd,
            }))
            .filter((item) => {
              if (!qSearch) return true;
              return (
                item.stemMd.toLowerCase().includes(qSearch) ||
                `câu ${item.num}`.includes(qSearch) ||
                String(item.num) === qSearch
              );
            });

          sendJson(res, 200, { questions: items });
          return;
        }

        const patchQuestionMatch = pathname.match(
          /^\/api\/admin\/questions\/(\d+)$/
        );
        if (method === 'PATCH' && patchQuestionMatch) {
          const questionId = Number(patchQuestionMatch[1]);
          const existing = db
            .prepare(
              `SELECT
                 q.id, q.quiz_id, q.num, q.natural_key,
                 q.stem_md, q.options_json, q.correct_option_ids_json, q.ref_md,
                 qz.slug AS quiz_slug, qz.source_path, s.name AS subject_name
               FROM questions q
               JOIN quizzes qz ON qz.id = q.quiz_id
               JOIN subjects s ON s.id = qz.subject_id
               WHERE q.id = ?`
            )
            .get(questionId) as
            | {
                id: number;
                quiz_id: number;
                num: number;
                natural_key: string;
                stem_md: string;
                options_json: string;
                correct_option_ids_json: string;
                ref_md: string;
                quiz_slug: string;
                source_path: string;
                subject_name: string;
              }
            | undefined;

          if (!existing) {
            throw new HttpError(404, 'Không tìm thấy câu hỏi.');
          }

          const body = await readJsonBody<{
            stemMd?: string;
            options?: QuizOption[];
            correctOptionIds?: string[];
            refMd?: string;
          }>(req);

          const nextStem =
            body.stemMd !== undefined ? body.stemMd.trim() : existing.stem_md;
          const nextOptions =
            body.options !== undefined
              ? body.options
              : (JSON.parse(existing.options_json) as QuizOption[]);
          const nextCorrectIds =
            body.correctOptionIds !== undefined
              ? body.correctOptionIds
              : (JSON.parse(existing.correct_option_ids_json) as string[]);
          const nextRef =
            body.refMd !== undefined ? body.refMd.trim() : existing.ref_md;

          if (!nextStem) {
            throw new HttpError(400, 'Nội dung câu hỏi không được để trống.');
          }
          if (nextOptions.length < 2 || nextCorrectIds.length === 0) {
            throw new HttpError(400, 'Cần ít nhất 2 phương án và 1 đáp án đúng.');
          }

          const validOptIds = new Set(nextOptions.map((o) => o.id));
          if (!nextCorrectIds.every((id) => validOptIds.has(id))) {
            throw new HttpError(400, 'Đáp án đúng không khớp với danh sách phương án.');
          }

          const questionType =
            nextCorrectIds.length > 1 ? 'multiple' : 'single';

          let fileSynced = false;
          let resolvedMdPath = '';

          if (existing.source_path) {
            const candidateFromRoot = path.resolve(
              path.dirname(quizDocDir),
              existing.source_path
            );
            const candidateFromSubject = path.join(
              quizDocDir,
              existing.subject_name,
              path.basename(existing.source_path)
            );
            if (fs.existsSync(candidateFromRoot)) {
              resolvedMdPath = candidateFromRoot;
            } else if (fs.existsSync(candidateFromSubject)) {
              resolvedMdPath = candidateFromSubject;
            }
          }

          let nextQuizHash: string | null = null;
          let nextQuestionHash: string | null = null;

          if (resolvedMdPath) {
            const rawMd = fs.readFileSync(resolvedMdPath, 'utf8');
            const mdUpdate = updateQuestionInMarkdown(rawMd, {
              filename: path.basename(resolvedMdPath),
              slug: existing.quiz_slug,
              naturalKey: existing.natural_key,
              stemMd: nextStem,
              options: nextOptions,
              correctOptionIds: nextCorrectIds,
              refMd: nextRef,
            });
            if (mdUpdate.updated) {
              fs.writeFileSync(resolvedMdPath, mdUpdate.content, 'utf8');
              fileSynced = true;
              nextQuizHash = mdUpdate.contentHash;
              const reparsed = parseQuizMarkdown(mdUpdate.content, {
                filename: path.basename(resolvedMdPath),
                slug: existing.quiz_slug,
              });
              const matchedQ = reparsed.questions.find(
                (q) => q.naturalKey === existing.natural_key
              );
              if (matchedQ) {
                nextQuestionHash = matchedQ.contentHash;
              }
            }
          }

          db.exec('BEGIN IMMEDIATE');
          try {
            db.prepare(
              `UPDATE questions
               SET stem_md = ?, options_json = ?, correct_option_ids_json = ?, ref_md = ?, question_type = ?,
                   content_hash = COALESCE(?, content_hash)
               WHERE id = ?`
            ).run(
              nextStem,
              JSON.stringify(nextOptions),
              JSON.stringify(nextCorrectIds),
              nextRef,
              questionType,
              nextQuestionHash,
              questionId
            );

            if (nextQuizHash) {
              db.prepare(
                `UPDATE quizzes SET content_hash = ?, updated_at = datetime('now') WHERE id = ?`
              ).run(nextQuizHash, existing.quiz_id);
            }
            db.exec('COMMIT');
          } catch (dbErr) {
            db.exec('ROLLBACK');
            throw dbErr;
          }

          sendJson(res, 200, {
            ok: true,
            fileSynced,
            question: {
              id: questionId,
              stemMd: nextStem,
              options: nextOptions,
              correctOptionIds: nextCorrectIds,
              refMd: nextRef,
              questionType,
            },
          });
          return;
        }

        throw new HttpError(404, 'Không tìm thấy API Admin.');
      }

      // Student / Guest APIs
      const user = resolveGuestUser(db, req, res);

      if (method === 'GET' && pathname === '/api/subjects') {
        sendJson(res, 200, { subjects: listSubjects(db, user.id) });
        return;
      }

      const subjectQuizzesMatch = pathname.match(
        /^\/api\/subjects\/([^/]+)\/quizzes$/
      );
      if (method === 'GET' && subjectQuizzesMatch) {
        const slug = subjectQuizzesMatch[1];
        sendJson(res, 200, listQuizzesBySubject(db, slug, user.id));
        return;
      }

      const subjectWrongMatch = pathname.match(
        /^\/api\/subjects\/([^/]+)\/wrong-questions$/
      );
      if (method === 'GET' && subjectWrongMatch) {
        const slug = subjectWrongMatch[1];
        sendJson(res, 200, listWrongQuestionsBySubject(db, slug, user.id));
        return;
      }

      const subjectTimelineMatch = pathname.match(
        /^\/api\/subjects\/([^/]+)\/timeline$/
      );
      if (method === 'GET' && subjectTimelineMatch) {
        const slug = subjectTimelineMatch[1];
        sendJson(res, 200, getSubjectTimeline(db, slug));
        return;
      }

      if (method === 'GET' && pathname === '/api/history') {
        sendJson(res, 200, { sessions: listRecentSessions(db, user.id, 20) });
        return;
      }

      if (method === 'DELETE' && pathname === '/api/history') {
        const resetStats = urlObj.searchParams.get('resetStats') === 'true';
        sendJson(res, 200, clearUserHistory(db, user.id, resetStats));
        return;
      }

      if (method === 'GET' && pathname === '/api/checkins') {
        const limitParam = Number(urlObj.searchParams.get('limit') || 30);
        const limit = Math.max(
          1,
          Math.min(100, Number.isFinite(limitParam) ? limitParam : 30)
        );
        const firstOnly = urlObj.searchParams.get('firstOnly') === 'true';
        const rawStatus = urlObj.searchParams.get('status');
        const status: CheckinStatus | undefined =
          rawStatus === 'before' ||
          rawStatus === 'on_time' ||
          rawStatus === 'after'
            ? rawStatus
            : undefined;
        sendJson(
          res,
          200,
          getMorningCheckinSummary(db, user.id, { limit, firstOnly, status })
        );
        return;
      }

      if (method === 'POST' && pathname === '/api/checkins') {
        const result = recordManualCheckin(db, user.id);
        sendJson(res, result.created ? 201 : 200, result);
        return;
      }

      if (method === 'POST' && pathname === '/api/sessions') {
        const body = await readJsonBody<{
          quizId?: number;
          subjectSlug?: string;
          chapterIds?: number[];
          questionIds?: number[];
          mode?: QuizMode;
          wrongScope?: WrongReviewScope;
          fromQuestion?: number;
          toQuestion?: number;
          limit?: number;
          shuffleQuestions?: boolean;
          shuffleOptions?: boolean;
          timeLimitSec?: number | null;
        }>(req);

        const validModes: QuizMode[] = [
          'practice',
          'practice_reveal',
          'exam',
          'random',
          'wrong_review',
        ];
        const mode: QuizMode = validModes.includes(body.mode as QuizMode)
          ? (body.mode as QuizMode)
          : 'practice';
        const wrongScope: WrongReviewScope =
          body.wrongScope === 'all_history' ? 'all_history' : 'current';

        const session = createSession(db, user.id, {
          quizId: body.quizId,
          subjectSlug: body.subjectSlug,
          chapterIds: body.chapterIds,
          questionIds: body.questionIds,
          mode,
          wrongScope,
          fromQuestion: body.fromQuestion,
          toQuestion: body.toQuestion,
          limit: body.limit,
          shuffleQuestions: body.shuffleQuestions,
          shuffleOptions: body.shuffleOptions,
          timeLimitSec: body.timeLimitSec,
        });
        sendJson(res, 201, session);
        return;
      }

      const sessionGetMatch = pathname.match(/^\/api\/sessions\/([^/]+)$/);
      if (method === 'GET' && sessionGetMatch) {
        const sessionId = sessionGetMatch[1];
        sendJson(res, 200, getSessionView(db, sessionId, user.id));
        return;
      }

      if (method === 'DELETE' && sessionGetMatch) {
        const sessionId = sessionGetMatch[1];
        sendJson(res, 200, deleteSession(db, sessionId, user.id));
        return;
      }

      const sessionResetMatch = pathname.match(
        /^\/api\/sessions\/([^/]+)\/reset$/
      );
      if (method === 'POST' && sessionResetMatch) {
        const sessionId = sessionResetMatch[1];
        sendJson(res, 200, resetSession(db, sessionId, user.id));
        return;
      }

      const sessionAnswerMatch = pathname.match(
        /^\/api\/sessions\/([^/]+)\/answer$/
      );
      if (method === 'POST' && sessionAnswerMatch) {
        const sessionId = sessionAnswerMatch[1];
        const body = await readJsonBody<{
          questionId?: number;
          selectedOptionIds?: string[];
        }>(req);

        if (
          typeof body.questionId !== 'number' ||
          !Array.isArray(body.selectedOptionIds)
        ) {
          throw new HttpError(
            400,
            'Thiếu questionId hoặc danh sách selectedOptionIds.'
          );
        }

        const result = submitAnswer(
          db,
          sessionId,
          user.id,
          body.questionId,
          body.selectedOptionIds
        );
        sendJson(res, 200, result);
        return;
      }

      const sessionSubmitMatch = pathname.match(
        /^\/api\/sessions\/([^/]+)\/submit$/
      );
      if (method === 'POST' && sessionSubmitMatch) {
        const sessionId = sessionSubmitMatch[1];
        const result = submitSession(db, sessionId, user.id);
        sendJson(res, 200, result);
        return;
      }

      throw new HttpError(404, 'API endpoint không tồn tại.');
    } catch (err) {
      if (err instanceof HttpError) {
        sendJson(res, err.statusCode, { error: err.message });
        return;
      }
      console.error('[Server Error]', err);
      sendJson(res, 500, { error: 'Lỗi hệ thống nội bộ.' });
    }
  });
}
