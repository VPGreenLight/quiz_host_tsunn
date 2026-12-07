import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import type http from 'node:http';
import path from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { HttpError } from './sessionService.ts';
import type {
  MediaConfigView,
  MediaJobDetail,
  MediaJobDiagram,
  MediaJobMode,
  MediaJobStatus,
  MediaJobSummary,
  MediaModelOption,
  MediaTranscriptSegment,
} from '../types.ts';

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com';
const SETTING_GEMINI_API_KEY = 'gemini_api_key';
const SETTING_GEMINI_MODEL = 'gemini_model';
const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
const INLINE_AUDIO_LIMIT_BYTES = 10 * 1024 * 1024;
const DEFAULT_MAX_UPLOAD_MB = 300;
const MAX_DIAGRAM_BYTES = 15 * 1024 * 1024;
const MAX_DIAGRAMS_PER_JOB = 12;

const DIAGRAM_IMAGE_MIMES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

export const AVAILABLE_GEMINI_MODELS: MediaModelOption[] = [
  {
    id: 'gemini-2.5-flash',
    label: 'Gemini 2.5 Flash (Khuyên dùng)',
    note: 'Nhanh, nhận tiếng Việt chuẩn, hỗ trợ Free Tier',
  },
  {
    id: 'gemini-2.5-flash-lite',
    label: 'Gemini 2.5 Flash Lite',
    note: 'Siêu nhanh, tiết kiệm hạn mức API',
  },
  {
    id: 'gemini-2.5-pro',
    label: 'Gemini 2.5 Pro',
    note: 'Độ chính xác cao cho bài giảng chuyên sâu',
  },
  {
    id: 'gemini-3.5-transcribe',
    label: 'Gemini 3.5 Transcribe',
    note: 'Chuyên biệt Speech-to-Text',
  },
];

const VIDEO_EXTENSIONS = new Set([
  '.mp4',
  '.mov',
  '.mkv',
  '.webm',
  '.avi',
  '.m4v',
  '.mpeg',
  '.mpg',
]);

const AUDIO_EXTENSIONS = new Set([
  '.mp3',
  '.wav',
  '.m4a',
  '.ogg',
  '.flac',
  '.aac',
  '.opus',
]);

export interface MediaTranscribeResult {
  transcriptText: string;
  segments: MediaTranscriptSegment[];
  transcriptSrt: string;
}

export interface MediaRuntimeHooks {
  extractAudio: (inputPath: string, outputMp3Path: string) => Promise<void>;
  probeDuration: (filePath: string) => Promise<number | null>;
  transcribeAudio: (opts: {
    audioPath: string;
    language: string;
    model: string;
    apiKey: string;
    durationSec: number | null;
  }) => Promise<MediaTranscribeResult>;
  fetchImpl: typeof fetch;
}

interface RawMediaJobRow {
  id: string;
  user_id: number;
  original_name: string;
  media_kind: string;
  mode: string;
  language: string;
  model: string;
  status: string;
  progress: number;
  stage_label: string;
  source_path: string | null;
  source_size_bytes: number;
  audio_path: string | null;
  audio_size_bytes: number;
  duration_sec: number | null;
  transcript_text: string;
  transcript_segments_json: string;
  transcript_srt: string;
  error_message: string;
  created_at: string;
  updated_at: string;
}

interface RawMediaDiagramRow {
  id: string;
  job_id: string;
  user_id: number;
  original_name: string;
  caption: string;
  file_path: string;
  mime_type: string;
  size_bytes: number;
  sort_order: number;
  created_at: string;
}

const JOB_SELECT = `
  SELECT
    id, user_id, original_name, media_kind, mode, language, model,
    status, progress, stage_label, source_path, source_size_bytes,
    audio_path, audio_size_bytes, duration_sec,
    transcript_text, transcript_segments_json, transcript_srt,
    error_message, created_at, updated_at
  FROM media_jobs
`;

function findExeInDirTree(rootDir: string, exeName: string, maxDepth: number): string | null {
  if (maxDepth < 0 || !fs.existsSync(rootDir)) return null;
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(rootDir, { withFileTypes: true });
  } catch {
    return null;
  }
  for (const ent of entries) {
    if (ent.isFile() && ent.name.toLowerCase() === exeName.toLowerCase()) {
      return path.join(rootDir, ent.name);
    }
  }
  if (maxDepth === 0) return null;
  for (const ent of entries) {
    if (ent.isDirectory()) {
      const hit = findExeInDirTree(path.join(rootDir, ent.name), exeName, maxDepth - 1);
      if (hit) return hit;
    }
  }
  return null;
}

const resolvedBinaryCache = new Map<
  'ffmpeg' | 'ffprobe',
  { path: string | null; checkedAt: number }
>();

export function resolveMediaBinary(tool: 'ffmpeg' | 'ffprobe'): string | null {
  const envKey = tool === 'ffmpeg' ? 'FFMPEG_PATH' : 'FFPROBE_PATH';
  const fromEnv = process.env[envKey]?.trim();
  if (fromEnv && fs.existsSync(fromEnv)) {
    return fromEnv;
  }

  const cached = resolvedBinaryCache.get(tool);
  if (cached) {
    if (cached.path && fs.existsSync(cached.path)) {
      return cached.path;
    }
    if (!cached.path && Date.now() - cached.checkedAt < 30_000) {
      return null;
    }
  }

  const isWin = process.platform === 'win32';
  const exeName = isWin ? `${tool}.exe` : tool;
  const pathSep = isWin ? ';' : ':';
  const pathDirs = (process.env.PATH || '')
    .split(pathSep)
    .map((d) => d.trim().replace(/^"(.*)"$/, '$1'))
    .filter(Boolean);

  let found: string | null = null;
  for (const dir of pathDirs) {
    const candidate = path.join(dir, exeName);
    if (fs.existsSync(candidate)) {
      found = candidate;
      break;
    }
  }

  if (!found && isWin) {
    const localAppData = process.env.LOCALAPPDATA || '';
    const directCandidates = [
      localAppData
        ? path.join(localAppData, 'Microsoft', 'WinGet', 'Links', exeName)
        : '',
      path.join('C:\\ffmpeg\\bin', exeName),
      path.join('C:\\Program Files\\ffmpeg\\bin', exeName),
    ].filter(Boolean);

    for (const candidate of directCandidates) {
      if (fs.existsSync(candidate)) {
        found = candidate;
        break;
      }
    }

    if (!found && localAppData) {
      const wingetPkgs = path.join(
        localAppData,
        'Microsoft',
        'WinGet',
        'Packages'
      );
      if (fs.existsSync(wingetPkgs)) {
        try {
          const pkgDirs = fs.readdirSync(wingetPkgs, { withFileTypes: true });
          for (const d of pkgDirs) {
            if (
              d.isDirectory() &&
              d.name.toLowerCase().includes('ffmpeg')
            ) {
              const hit = findExeInDirTree(
                path.join(wingetPkgs, d.name),
                exeName,
                3
              );
              if (hit) {
                found = hit;
                break;
              }
            }
          }
        } catch {
          // Ignore directory read error
        }
      }
    }
  } else if (!found) {
    for (const candidate of [
      `/usr/bin/${tool}`,
      `/usr/local/bin/${tool}`,
      `/opt/homebrew/bin/${tool}`,
    ]) {
      if (fs.existsSync(candidate)) {
        found = candidate;
        break;
      }
    }
  }

  resolvedBinaryCache.set(tool, { path: found, checkedAt: Date.now() });
  return found;
}

function getSettingValue(db: DatabaseSync, key: string): string | null {
  const row = db
    .prepare('SELECT value FROM app_settings WHERE key = ?')
    .get(key) as { value: string } | undefined;
  return row ? row.value : null;
}

function setSettingValue(db: DatabaseSync, key: string, value: string): void {
  db.prepare(
    'INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  ).run(key, value);
}

function deleteSettingValue(db: DatabaseSync, key: string): void {
  db.prepare('DELETE FROM app_settings WHERE key = ?').run(key);
}

export function maskApiKey(key: string): string {
  const trimmed = key.trim();
  if (trimmed.length <= 8) {
    return `${trimmed.slice(0, 2)}****`;
  }
  return `${trimmed.slice(0, 4)}...${trimmed.slice(-4)}`;
}

export function normalizeModelId(raw: unknown): string {
  const val = typeof raw === 'string' ? raw.trim() : '';
  if (AVAILABLE_GEMINI_MODELS.some((m) => m.id === val)) {
    return val;
  }
  return DEFAULT_GEMINI_MODEL;
}

export function resolveGeminiCredentials(db: DatabaseSync): {
  apiKey: string;
  source: 'db' | 'env' | 'none';
  model: string;
} {
  const dbKey = getSettingValue(db, SETTING_GEMINI_API_KEY)?.trim() || '';
  const envKey = process.env.GEMINI_API_KEY?.trim() || '';
  const savedModel = getSettingValue(db, SETTING_GEMINI_MODEL);
  const model = normalizeModelId(savedModel || process.env.GEMINI_MODEL);

  if (dbKey) {
    return { apiKey: dbKey, source: 'db', model };
  }
  if (envKey) {
    return { apiKey: envKey, source: 'env', model };
  }
  return { apiKey: '', source: 'none', model };
}

export function getMaxUploadMb(): number {
  const raw = Number(process.env.MEDIA_MAX_UPLOAD_MB);
  if (Number.isFinite(raw) && raw >= 5 && raw <= 2048) {
    return Math.round(raw);
  }
  return DEFAULT_MAX_UPLOAD_MB;
}

export function getMediaConfig(db: DatabaseSync): MediaConfigView {
  const creds = resolveGeminiCredentials(db);
  return {
    hasApiKey: Boolean(creds.apiKey),
    maskedKey: creds.apiKey ? maskApiKey(creds.apiKey) : null,
    keySource: creds.source,
    model: creds.model,
    availableModels: AVAILABLE_GEMINI_MODELS,
    ffmpegAvailable: resolveMediaBinary('ffmpeg') !== null,
    ffprobeAvailable: resolveMediaBinary('ffprobe') !== null,
    maxUploadMb: getMaxUploadMb(),
  };
}

export function saveMediaConfig(
  db: DatabaseSync,
  body: {
    apiKey?: string | null;
    clearApiKey?: boolean;
    model?: string;
  }
): MediaConfigView {
  if (body.clearApiKey) {
    deleteSettingValue(db, SETTING_GEMINI_API_KEY);
  } else if (typeof body.apiKey === 'string') {
    const trimmed = body.apiKey.trim();
    if (trimmed) {
      if (trimmed.length < 16 || /\s/.test(trimmed)) {
        throw new HttpError(
          400,
          'Gemini API Key không hợp lệ (kiểm tra lại chuỗi key từ Google AI Studio).'
        );
      }
      setSettingValue(db, SETTING_GEMINI_API_KEY, trimmed);
    }
  }

  if (typeof body.model === 'string' && body.model.trim()) {
    const model = body.model.trim();
    if (!AVAILABLE_GEMINI_MODELS.some((m) => m.id === model)) {
      throw new HttpError(400, 'Model Gemini không được hỗ trợ.');
    }
    setSettingValue(db, SETTING_GEMINI_MODEL, model);
  }

  return getMediaConfig(db);
}

export async function testGeminiConnection(
  db: DatabaseSync,
  override?: { apiKey?: string; model?: string },
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: boolean; model: string; message: string }> {
  const creds = resolveGeminiCredentials(db);
  const apiKey =
    typeof override?.apiKey === 'string' && override.apiKey.trim()
      ? override.apiKey.trim()
      : creds.apiKey;
  const model = override?.model ? normalizeModelId(override.model) : creds.model;

  if (!apiKey) {
    throw new HttpError(400, 'Chưa có Gemini API Key để kiểm tra.');
  }

  const endpoint = `${GEMINI_API_BASE}/v1beta/models/${encodeURIComponent(model)}`;
  let resp: Response;
  try {
    resp = await fetchImpl(endpoint, {
      method: 'GET',
      headers: {
        'x-goog-api-key': apiKey,
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new HttpError(502, `Không kết nối được tới Gemini API: ${msg}`);
  }

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    let detail = `HTTP ${resp.status}`;
    try {
      const parsed = JSON.parse(errText) as { error?: { message?: string } };
      if (parsed?.error?.message) detail = parsed.error.message;
    } catch {
      if (errText) detail = errText.slice(0, 180);
    }
    throw new HttpError(400, `Gemini API từ chối key/model: ${detail}`);
  }

  return {
    ok: true,
    model,
    message: `Kết nối Gemini API thành công (${model}).`,
  };
}

function sanitizeOriginalFilename(rawName: string): string {
  const base = path.basename(rawName || 'video.mp4').replace(/[\u0000-\u001f]/g, '');
  const cleaned = base.trim();
  return cleaned ? cleaned.slice(0, 160) : 'video.mp4';
}

export function formatSrtTimestamp(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? totalSeconds : 0;
  const totalMs = Math.round(safe * 1000);
  const ms = totalMs % 1000;
  const secTotal = Math.floor(totalMs / 1000);
  const s = secTotal % 60;
  const m = Math.floor(secTotal / 60) % 60;
  const h = Math.floor(secTotal / 3600);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

export function buildSrtFromSegments(segments: MediaTranscriptSegment[]): string {
  if (!segments.length) return '';
  return segments
    .map((seg, idx) => {
      const start = Math.max(0, Number(seg.startSec) || 0);
      const rawEnd = Number(seg.endSec);
      const end =
        Number.isFinite(rawEnd) && rawEnd > start ? rawEnd : start + 3;
      const text = String(seg.text || '').trim();
      return `${idx + 1}\n${formatSrtTimestamp(start)} --> ${formatSrtTimestamp(end)}\n${text}`;
    })
    .filter((block) => !block.endsWith('\n'))
    .join('\n\n');
}

function normalizeSegments(
  rawSegments: unknown,
  durationSec: number | null
): MediaTranscriptSegment[] {
  if (!Array.isArray(rawSegments)) return [];
  const out: MediaTranscriptSegment[] = [];
  for (const item of rawSegments) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const text = typeof rec.text === 'string' ? rec.text.trim() : '';
    if (!text) continue;
    const startSec = Math.max(0, Number(rec.startSec) || 0);
    let endSec = Number(rec.endSec);
    if (!Number.isFinite(endSec) || endSec <= startSec) {
      endSec = startSec + 4;
    }
    if (durationSec && durationSec > 0 && endSec > durationSec + 2) {
      endSec = Math.round(durationSec * 10) / 10;
    }
    out.push({
      startSec: Math.round(startSec * 10) / 10,
      endSec: Math.round(Math.max(endSec, startSec + 0.5) * 10) / 10,
      text,
    });
  }
  out.sort((a, b) => a.startSec - b.startSec);
  return out;
}

function parseGeminiTranscriptResponse(
  rawText: string,
  durationSec: number | null
): MediaTranscribeResult {
  let cleaned = (rawText || '').trim();
  const fenceMatch = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }

  try {
    const parsed = JSON.parse(cleaned) as {
      fullText?: unknown;
      segments?: unknown;
    };
    const segments = normalizeSegments(parsed.segments, durationSec);
    let fullText =
      typeof parsed.fullText === 'string' ? parsed.fullText.trim() : '';
    if (!fullText && segments.length > 0) {
      fullText = segments.map((s) => s.text).join(' ').trim();
    }
    if (fullText || segments.length > 0) {
      return {
        transcriptText: fullText,
        segments,
        transcriptSrt: buildSrtFromSegments(segments),
      };
    }
  } catch {
    // Plain text fallback below
  }

  return {
    transcriptText: rawText.trim(),
    segments: rawText.trim()
      ? [
          {
            startSec: 0,
            endSec: durationSec && durationSec > 1 ? Math.round(durationSec) : 10,
            text: rawText.trim(),
          },
        ]
      : [],
    transcriptSrt: rawText.trim()
      ? buildSrtFromSegments([
          {
            startSec: 0,
            endSec: durationSec && durationSec > 1 ? Math.round(durationSec) : 10,
            text: rawText.trim(),
          },
        ])
      : '',
  };
}

function runProcess(binPath: string, args: string[]): Promise<{ stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(binPath, args, {
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });
    let stdout = '';
    let stderr = '';
    child.stdout?.on('data', (chunk: Buffer) => {
      stdout += chunk.toString('utf8');
    });
    child.stderr?.on('data', (chunk: Buffer) => {
      if (stderr.length < 16384) {
        stderr += chunk.toString('utf8');
      }
    });
    child.on('error', (err) => reject(err));
    child.on('close', (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        const tail = stderr.trim().split(/\r?\n/).slice(-4).join(' | ');
        reject(new Error(tail || `Tiến trình ${path.basename(binPath)} thoát với mã ${code}`));
      }
    });
  });
}

async function defaultExtractAudio(inputPath: string, outputMp3Path: string): Promise<void> {
  const ffmpeg = resolveMediaBinary('ffmpeg');
  if (!ffmpeg) {
    throw new Error(
      'Chưa tìm thấy FFmpeg trên máy. Hãy cài FFmpeg (winget install Gyan.FFmpeg) rồi khởi động lại server.'
    );
  }
  await runProcess(ffmpeg, [
    '-y',
    '-i',
    inputPath,
    '-vn',
    '-ac',
    '1',
    '-ar',
    '16000',
    '-b:a',
    '64k',
    outputMp3Path,
  ]);
}

async function defaultProbeDuration(filePath: string): Promise<number | null> {
  const ffprobe = resolveMediaBinary('ffprobe');
  if (!ffprobe) return null;
  try {
    const { stdout } = await runProcess(ffprobe, [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=noprint_wrappers=1:nokey=1',
      filePath,
    ]);
    const val = Number.parseFloat(stdout.trim());
    return Number.isFinite(val) && val > 0 ? Math.round(val * 10) / 10 : null;
  } catch {
    return null;
  }
}

async function extractGeminiErrorMessage(resp: Response): Promise<string> {
  const raw = await resp.text().catch(() => '');
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string } };
    if (parsed?.error?.message) return parsed.error.message;
  } catch {
    // Ignore non-JSON error body
  }
  return raw ? raw.slice(0, 240) : `HTTP ${resp.status}`;
}

async function uploadToGeminiFilesApi(opts: {
  audioPath: string;
  apiKey: string;
  displayName: string;
  fetchImpl: typeof fetch;
}): Promise<{ fileUri: string; fileName: string }> {
  const stat = fs.statSync(opts.audioPath);
  const audioBuffer = await fs.promises.readFile(opts.audioPath);

  const startResp = await opts.fetchImpl(
    `${GEMINI_API_BASE}/upload/v1beta/files`,
    {
      method: 'POST',
      headers: {
        'x-goog-api-key': opts.apiKey,
        'X-Goog-Upload-Protocol': 'resumable',
        'X-Goog-Upload-Command': 'start',
        'X-Goog-Upload-Header-Content-Length': String(stat.size),
        'X-Goog-Upload-Header-Content-Type': 'audio/mp3',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        file: {
          displayName: opts.displayName,
        },
      }),
    }
  );

  if (!startResp.ok) {
    throw new Error(`Gemini Files upload init thất bại: ${await extractGeminiErrorMessage(startResp)}`);
  }

  const uploadUrl = startResp.headers.get('x-goog-upload-url');
  if (!uploadUrl) {
    throw new Error('Gemini Files API không trả về upload URL.');
  }

  const uploadBody = new Uint8Array(audioBuffer.byteLength);
  uploadBody.set(audioBuffer);

  const finishResp = await opts.fetchImpl(uploadUrl, {
    method: 'POST',
    headers: {
      'Content-Length': String(stat.size),
      'X-Goog-Upload-Offset': '0',
      'X-Goog-Upload-Command': 'upload, finalize',
    },
    body: uploadBody,
  });

  if (!finishResp.ok) {
    throw new Error(`Gemini Files upload thất bại: ${await extractGeminiErrorMessage(finishResp)}`);
  }

  const uploaded = (await finishResp.json()) as {
    file?: { name?: string; uri?: string; state?: string };
  };
  const fileName = uploaded.file?.name || '';
  let fileUri = uploaded.file?.uri || '';
  let state = uploaded.file?.state || 'ACTIVE';

  if (!fileName || !fileUri) {
    throw new Error('Phản hồi Gemini Files API thiếu metadata tệp.');
  }

  let polls = 0;
  while (state === 'PROCESSING' && polls < 30) {
    polls += 1;
    await new Promise((r) => setTimeout(r, 1500));
    const checkResp = await opts.fetchImpl(
      `${GEMINI_API_BASE}/v1beta/${fileName}`,
      {
        method: 'GET',
        headers: { 'x-goog-api-key': opts.apiKey },
      }
    );
    if (checkResp.ok) {
      const meta = (await checkResp.json()) as {
        uri?: string;
        state?: string;
      };
      if (meta.uri) fileUri = meta.uri;
      state = meta.state || 'ACTIVE';
      if (state === 'FAILED') {
        throw new Error('Gemini không thể xử lý file âm thanh đã tải lên.');
      }
    }
  }

  return { fileUri, fileName };
}

function buildLanguageInstruction(language: string): string {
  if (language === 'vi') {
    return 'Ngôn ngữ chính là tiếng Việt (có thể xen thuật ngữ chuyên ngành). Hãy giữ nguyên chính xác dấu câu, tên riêng và thuật ngữ.';
  }
  if (language === 'en') {
    return 'Primary spoken language is English. Keep accurate punctuation and technical terms.';
  }
  return 'Tự động nhận diện ngôn ngữ được nói trong đoạn ghi âm và chép đúng ngôn ngữ đó với dấu câu tự nhiên.';
}

async function defaultTranscribeAudioWithGemini(
  opts: {
    audioPath: string;
    language: string;
    model: string;
    apiKey: string;
    durationSec: number | null;
  },
  fetchImpl: typeof fetch = fetch
): Promise<MediaTranscribeResult> {
  const stat = fs.statSync(opts.audioPath);
  const modelId = normalizeModelId(opts.model);
  const isTranscribeSpecialized = modelId.includes('transcribe');

  let uploadedFileName: string | null = null;
  let audioPart:
    | { inlineData: { mimeType: string; data: string } }
    | { fileData: { mimeType: string; fileUri: string } };

  try {
    if (stat.size <= INLINE_AUDIO_LIMIT_BYTES) {
      const buf = await fs.promises.readFile(opts.audioPath);
      audioPart = {
        inlineData: {
          mimeType: 'audio/mp3',
          data: buf.toString('base64'),
        },
      };
    } else {
      const uploaded = await uploadToGeminiFilesApi({
        audioPath: opts.audioPath,
        apiKey: opts.apiKey,
        displayName: path.basename(opts.audioPath),
        fetchImpl,
      });
      uploadedFileName = uploaded.fileName;
      audioPart = {
        fileData: {
          mimeType: 'audio/mp3',
          fileUri: uploaded.fileUri,
        },
      };
    }

    const endpoint = `${GEMINI_API_BASE}/v1beta/models/${encodeURIComponent(modelId)}:generateContent`;

    const requestBody = isTranscribeSpecialized
      ? {
          contents: [{ parts: [audioPart] }],
        }
      : {
          contents: [
            {
              parts: [
                {
                  text: [
                    'Bạn là công cụ chép lời bài giảng và hội thoại chính xác (Speech-to-Text).',
                    buildLanguageInstruction(opts.language),
                    'Hãy chép lại TOÀN BỘ nội dung lời nói thành văn bản có dấu câu rõ ràng và chia thành các phân đoạn theo mốc thời gian (tính bằng giây, chính xác theo audio).',
                    'Không tóm tắt hay lược bỏ nội dung. Chỉ trả về đúng JSON theo schema yêu cầu.',
                  ].join(' '),
                },
                audioPart,
              ],
            },
          ],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: 'application/json',
            responseSchema: {
              type: 'OBJECT',
              properties: {
                fullText: { type: 'STRING' },
                segments: {
                  type: 'ARRAY',
                  items: {
                    type: 'OBJECT',
                    properties: {
                      startSec: { type: 'NUMBER' },
                      endSec: { type: 'NUMBER' },
                      text: { type: 'STRING' },
                    },
                    required: ['startSec', 'endSec', 'text'],
                  },
                },
              },
              required: ['fullText', 'segments'],
            },
          },
        };

    const genResp = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'x-goog-api-key': opts.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!genResp.ok) {
      throw new Error(`Gemini API lỗi: ${await extractGeminiErrorMessage(genResp)}`);
    }

    const payload = (await genResp.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const rawText = (payload.candidates || [])
      .flatMap((c) => c.content?.parts || [])
      .map((p) => p.text || '')
      .join('\n')
      .trim();

    if (!rawText) {
      throw new Error('Gemini API không trả về nội dung văn bản nào.');
    }

    return parseGeminiTranscriptResponse(rawText, opts.durationSec);
  } finally {
    if (uploadedFileName) {
      await fetchImpl(`${GEMINI_API_BASE}/v1beta/${uploadedFileName}`, {
        method: 'DELETE',
        headers: { 'x-goog-api-key': opts.apiKey },
      }).catch(() => {});
    }
  }
}

function mapJobDiagram(row: RawMediaDiagramRow): MediaJobDiagram {
  return {
    id: row.id,
    jobId: row.job_id,
    originalName: row.original_name,
    caption: row.caption || '',
    imageUrl: `/api/media/diagrams/${encodeURIComponent(row.id)}`,
    mimeType: row.mime_type,
    sizeBytes: row.size_bytes || 0,
    createdAt: row.created_at,
  };
}

function isValidRasterImageHeader(filePath: string, ext: string): boolean {
  let fd: number | null = null;
  try {
    fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(12);
    const bytesRead = fs.readSync(fd, buf, 0, 12, 0);
    if (ext === '.png') {
      return (
        bytesRead >= 4 &&
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
      );
    }
    if (ext === '.jpg' || ext === '.jpeg') {
      return (
        bytesRead >= 3 &&
        buf[0] === 0xff &&
        buf[1] === 0xd8 &&
        buf[2] === 0xff
      );
    }
    if (ext === '.gif') {
      if (bytesRead < 6) return false;
      const sig = buf.subarray(0, 6).toString('ascii');
      return sig === 'GIF87a' || sig === 'GIF89a';
    }
    if (ext === '.webp') {
      return (
        bytesRead >= 12 &&
        buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buf.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    }
    return false;
  } catch {
    return false;
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd);
      } catch {
        // Ignore close error
      }
    }
  }
}

async function streamRequestToFile(opts: {
  req: http.IncomingMessage;
  targetPath: string;
  maxBytes: number;
  limitErrorMessage: string;
  emptyErrorMessage: string;
}): Promise<number> {
  const { req, targetPath, maxBytes, limitErrorMessage, emptyErrorMessage } = opts;
  const contentLen = Number(req.headers['content-length'] || 0);
  if (Number.isFinite(contentLen) && contentLen > maxBytes) {
    throw new HttpError(413, limitErrorMessage);
  }

  let totalBytes = 0;
  await new Promise<void>((resolve, reject) => {
    const writeStream = fs.createWriteStream(targetPath);
    let settled = false;

    const fail = (err: Error) => {
      if (settled) return;
      settled = true;
      writeStream.destroy();
      removeFileQuietly(targetPath);
      reject(err);
    };

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        fail(new HttpError(413, limitErrorMessage));
        req.destroy();
      }
    });

    req.on('error', (err) => fail(err));
    req.on('aborted', () =>
      fail(new HttpError(400, 'Quá trình tải tệp lên bị ngắt giữa chừng.'))
    );
    writeStream.on('error', (err) => fail(err));
    writeStream.on('finish', () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    });

    req.pipe(writeStream);
  });

  if (totalBytes <= 0) {
    removeFileQuietly(targetPath);
    throw new HttpError(400, emptyErrorMessage);
  }
  return totalBytes;
}

function mapJobSummary(row: RawMediaJobRow, diagramCount = 0): MediaJobSummary {
  const hasAudio = Boolean(row.audio_path && fs.existsSync(row.audio_path));
  return {
    id: row.id,
    originalName: row.original_name,
    mediaKind: row.media_kind === 'audio' ? 'audio' : 'video',
    mode: row.mode === 'audio_only' ? 'audio_only' : 'audio_and_text',
    language: row.language || 'vi',
    model: row.model || DEFAULT_GEMINI_MODEL,
    status: row.status as MediaJobStatus,
    progress: row.progress,
    stageLabel: row.stage_label,
    sourceSizeBytes: row.source_size_bytes || 0,
    hasAudio,
    audioSizeBytes: row.audio_size_bytes || 0,
    durationSec: row.duration_sec ?? null,
    hasTranscript: Boolean(row.transcript_text && row.transcript_text.trim()),
    diagramCount,
    errorMessage: row.error_message || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapJobDetail(
  row: RawMediaJobRow,
  diagrams: MediaJobDiagram[] = []
): MediaJobDetail {
  let segments: MediaTranscriptSegment[] = [];
  try {
    segments = JSON.parse(row.transcript_segments_json || '[]') as MediaTranscriptSegment[];
  } catch {
    segments = [];
  }
  return {
    ...mapJobSummary(row, diagrams.length),
    transcriptText: row.transcript_text || '',
    segments,
    transcriptSrt: row.transcript_srt || '',
    diagrams,
  };
}

function removeFileQuietly(filePath: string | null | undefined): void {
  if (!filePath) return;
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch {
    // Ignore cleanup errors
  }
}

export interface MediaManager {
  listJobs: (userId: number) => {
    jobs: MediaJobSummary[];
    activeCount: number;
    totalCount: number;
  };
  getJob: (userId: number, jobId: string) => MediaJobDetail;
  uploadAndQueue: (opts: {
    userId: number;
    req: http.IncomingMessage;
    filename: string;
    mode?: MediaJobMode;
    language?: string;
    model?: string;
  }) => Promise<MediaJobDetail>;
  retryTranscribe: (
    userId: number,
    jobId: string,
    opts?: { language?: string; model?: string }
  ) => MediaJobDetail;
  deleteJob: (userId: number, jobId: string) => { deleted: boolean; id: string };
  getJobAudioFile: (
    userId: number,
    jobId: string
  ) => { filePath: string; downloadName: string; sizeBytes: number };
  addJobDiagram: (opts: {
    userId: number;
    jobId: string;
    req: http.IncomingMessage;
    filename: string;
    caption?: string;
  }) => Promise<{ diagram: MediaJobDiagram; job: MediaJobDetail }>;
  deleteJobDiagram: (
    userId: number,
    diagramId: string
  ) => { deleted: boolean; id: string; jobId: string; job: MediaJobDetail };
  getJobDiagramFile: (
    userId: number,
    diagramId: string
  ) => { filePath: string; mimeType: string; downloadName: string; sizeBytes: number };
}

export function createMediaManager(options: {
  db: DatabaseSync;
  mediaDir: string;
  runtime?: Partial<MediaRuntimeHooks>;
}): MediaManager {
  const { db, mediaDir } = options;
  const fetchImpl = options.runtime?.fetchImpl ?? fetch;
  const hooks: MediaRuntimeHooks = {
    extractAudio: options.runtime?.extractAudio ?? defaultExtractAudio,
    probeDuration: options.runtime?.probeDuration ?? defaultProbeDuration,
    transcribeAudio:
      options.runtime?.transcribeAudio ??
      ((opts) => defaultTranscribeAudioWithGemini(opts, fetchImpl)),
    fetchImpl,
  };

  fs.mkdirSync(mediaDir, { recursive: true });

  const pendingQueue: Array<{ jobId: string; skipExtract?: boolean }> = [];
  let processing = false;

  const getOwnedRow = (userId: number, jobId: string): RawMediaJobRow => {
    const cleanId = String(jobId || '').trim();
    if (!cleanId) {
      throw new HttpError(400, 'Thiếu mã job media.');
    }
    const row = db
      .prepare(`${JOB_SELECT} WHERE id = ?`)
      .get(cleanId) as RawMediaJobRow | undefined;
    if (!row || row.user_id !== userId) {
      throw new HttpError(404, 'Không tìm thấy tác vụ xử lý media.');
    }
    return row;
  };

  const updateJobFields = (
    jobId: string,
    fields: Record<string, string | number | null>
  ): void => {
    const entries = Object.entries(fields);
    if (entries.length === 0) return;
    const setSql = entries
      .map(([k]) => `${k} = ?`)
      .concat("updated_at = datetime('now')")
      .join(', ');
    db.prepare(`UPDATE media_jobs SET ${setSql} WHERE id = ?`).run(
      ...entries.map(([, v]) => v),
      jobId
    );
  };

  const runNextInQueue = (): void => {
    if (processing) return;
    const next = pendingQueue.shift();
    if (!next) return;
    processing = true;

    void processSingleJob(next.jobId, Boolean(next.skipExtract))
      .catch(() => {
        // Error already persisted on job row
      })
      .finally(() => {
        processing = false;
        if (pendingQueue.length > 0) {
          setImmediate(runNextInQueue);
        }
      });
  };

  const processSingleJob = async (
    jobId: string,
    skipExtract: boolean
  ): Promise<void> => {
    const row = db
      .prepare(`${JOB_SELECT} WHERE id = ?`)
      .get(jobId) as RawMediaJobRow | undefined;
    if (!row) return;

    let audioPath = row.audio_path || path.join(mediaDir, `${jobId}.mp3`);
    let durationSec = row.duration_sec ?? null;

    try {
      if (!skipExtract || !fs.existsSync(audioPath)) {
        if (!row.source_path || !fs.existsSync(row.source_path)) {
          throw new Error('Không tìm thấy file nguồn trên server.');
        }
        updateJobFields(jobId, {
          status: 'extracting',
          progress: 22,
          stage_label: 'Đang tách Audio (.mp3) bằng FFmpeg...',
          error_message: '',
        });

        await hooks.extractAudio(row.source_path, audioPath);
        if (!fs.existsSync(audioPath)) {
          throw new Error('FFmpeg không tạo được file Audio đầu ra.');
        }

        const audioStat = fs.statSync(audioPath);
        durationSec = await hooks.probeDuration(audioPath);
        updateJobFields(jobId, {
          audio_path: audioPath,
          audio_size_bytes: audioStat.size,
          duration_sec: durationSec,
          progress: row.mode === 'audio_only' ? 95 : 48,
        });

        // Clean up original video file to save disk space once .mp3 is extracted
        removeFileQuietly(row.source_path);
        updateJobFields(jobId, { source_path: null });
      }

      if (row.mode === 'audio_only') {
        updateJobFields(jobId, {
          status: 'done',
          progress: 100,
          stage_label: 'Đã tách xong Audio (.mp3)',
          error_message: '',
        });
        return;
      }

      const creds = resolveGeminiCredentials(db);
      if (!creds.apiKey) {
        throw new Error(
          'Chưa cấu hình Gemini API Key. File Audio (.mp3) đã tách sẵn — hãy nhập API key rồi bấm "Chuyển thành văn bản".'
        );
      }

      const modelToUse = normalizeModelId(row.model || creds.model);
      updateJobFields(jobId, {
        status: 'transcribing',
        progress: 65,
        stage_label: `Đang chép lời sang văn bản bằng ${modelToUse}...`,
        error_message: '',
      });

      const transcribed = await hooks.transcribeAudio({
        audioPath,
        language: row.language || 'vi',
        model: modelToUse,
        apiKey: creds.apiKey,
        durationSec,
      });

      updateJobFields(jobId, {
        status: 'done',
        progress: 100,
        stage_label: 'Hoàn tất Audio & Văn bản',
        transcript_text: transcribed.transcriptText,
        transcript_segments_json: JSON.stringify(transcribed.segments),
        transcript_srt: transcribed.transcriptSrt,
        error_message: '',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const stillExists = db
        .prepare('SELECT id FROM media_jobs WHERE id = ?')
        .get(jobId);
      if (stillExists) {
        updateJobFields(jobId, {
          status: 'failed',
          stage_label: 'Xử lý chưa hoàn tất',
          error_message: msg.slice(0, 600),
        });
      }
    }
  };

  const enqueue = (jobId: string, skipExtract = false): void => {
    pendingQueue.push({ jobId, skipExtract });
    setImmediate(runNextInQueue);
  };

  const listDiagramsForJob = (jobId: string): MediaJobDiagram[] => {
    const rows = db
      .prepare(
        `SELECT id, job_id, user_id, original_name, caption, file_path, mime_type, size_bytes, sort_order, created_at
         FROM media_job_diagrams
         WHERE job_id = ?
         ORDER BY sort_order ASC, created_at ASC`
      )
      .all(jobId) as RawMediaDiagramRow[];
    return rows
      .filter((r) => Boolean(r.file_path && fs.existsSync(r.file_path)))
      .map(mapJobDiagram);
  };

  return {
    listJobs(userId) {
      const rows = db
        .prepare(`${JOB_SELECT} WHERE user_id = ? ORDER BY created_at DESC LIMIT 40`)
        .all(userId) as RawMediaJobRow[];
      const countRows = db
        .prepare(
          'SELECT job_id, COUNT(*) AS cnt FROM media_job_diagrams WHERE user_id = ? GROUP BY job_id'
        )
        .all(userId) as Array<{ job_id: string; cnt: number }>;
      const diagramCountMap = new Map(countRows.map((r) => [r.job_id, Number(r.cnt || 0)]));
      const jobs = rows.map((row) => mapJobSummary(row, diagramCountMap.get(row.id) || 0));
      const activeCount = jobs.filter(
        (j) =>
          j.status === 'queued' ||
          j.status === 'extracting' ||
          j.status === 'transcribing'
      ).length;
      return {
        jobs,
        activeCount,
        totalCount: jobs.length,
      };
    },

    getJob(userId, jobId) {
      const row = getOwnedRow(userId, jobId);
      return mapJobDetail(row, listDiagramsForJob(row.id));
    },

    async uploadAndQueue({ userId, req, filename, mode, language, model }) {
      const originalName = sanitizeOriginalFilename(filename);
      const ext = path.extname(originalName).toLowerCase();
      const isVideo = VIDEO_EXTENSIONS.has(ext);
      const isAudio = AUDIO_EXTENSIONS.has(ext);

      if (!isVideo && !isAudio) {
        throw new HttpError(
          400,
          'Định dạng tệp chưa được hỗ trợ. Hỗ trợ Video (.mp4, .mov, .mkv, .webm, .avi) và Audio (.mp3, .wav, .m4a, .ogg, .flac, .aac).'
        );
      }

      const maxBytes = getMaxUploadMb() * 1024 * 1024;
      const jobId = crypto.randomUUID();
      const tempSourcePath = path.join(mediaDir, `${jobId}_src${ext}`);

      const totalBytes = await streamRequestToFile({
        req,
        targetPath: tempSourcePath,
        maxBytes,
        limitErrorMessage: `Tệp vượt quá giới hạn dung lượng (${getMaxUploadMb()} MB).`,
        emptyErrorMessage: 'Tệp tải lên đang bị rỗng.',
      });

      const resolvedMode: MediaJobMode =
        mode === 'audio_only' ? 'audio_only' : 'audio_and_text';
      const resolvedLang =
        language === 'en' || language === 'auto' ? language : 'vi';
      const creds = resolveGeminiCredentials(db);
      const resolvedModel = normalizeModelId(model || creds.model);

      db.prepare(
        `INSERT INTO media_jobs (
           id, user_id, original_name, media_kind, mode, language, model,
           status, progress, stage_label, source_path, source_size_bytes
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        jobId,
        userId,
        originalName,
        isVideo ? 'video' : 'audio',
        resolvedMode,
        resolvedLang,
        resolvedModel,
        'queued',
        8,
        'Đã nhận tệp, đang đưa vào hàng đợi...',
        tempSourcePath,
        totalBytes
      );

      enqueue(jobId, false);
      const createdRow = getOwnedRow(userId, jobId);
      return mapJobDetail(createdRow, listDiagramsForJob(createdRow.id));
    },

    retryTranscribe(userId, jobId, opts) {
      const row = getOwnedRow(userId, jobId);
      if (!row.audio_path || !fs.existsSync(row.audio_path)) {
        throw new HttpError(
          400,
          'Chưa có file Audio (.mp3) cho tác vụ này để chuyển thành văn bản.'
        );
      }

      const creds = resolveGeminiCredentials(db);
      if (!creds.apiKey) {
        throw new HttpError(
          400,
          'Bạn chưa nhập Gemini API Key. Hãy cấu hình key ở bảng phía trên trước.'
        );
      }

      const nextLang =
        opts?.language === 'en' || opts?.language === 'auto' || opts?.language === 'vi'
          ? opts.language
          : row.language || 'vi';
      const nextModel = opts?.model
        ? normalizeModelId(opts.model)
        : row.model || creds.model;

      updateJobFields(row.id, {
        mode: 'audio_and_text',
        language: nextLang,
        model: nextModel,
        status: 'queued',
        progress: 55,
        stage_label: 'Đang chờ Gemini API chép lời...',
        error_message: '',
      });

      enqueue(row.id, true);
      const updatedRow = getOwnedRow(userId, row.id);
      return mapJobDetail(updatedRow, listDiagramsForJob(updatedRow.id));
    },

    deleteJob(userId, jobId) {
      const row = getOwnedRow(userId, jobId);
      const diagramRows = db
        .prepare('SELECT file_path FROM media_job_diagrams WHERE job_id = ? AND user_id = ?')
        .all(row.id, userId) as Array<{ file_path: string }>;
      db.prepare('DELETE FROM media_jobs WHERE id = ? AND user_id = ?').run(
        row.id,
        userId
      );
      removeFileQuietly(row.source_path);
      removeFileQuietly(row.audio_path);
      for (const diag of diagramRows) {
        removeFileQuietly(diag.file_path);
      }
      return { deleted: true, id: row.id };
    },

    getJobAudioFile(userId, jobId) {
      const row = getOwnedRow(userId, jobId);
      if (!row.audio_path || !fs.existsSync(row.audio_path)) {
        throw new HttpError(404, 'File Audio chưa sẵn sàng hoặc đã bị xóa.');
      }
      const stat = fs.statSync(row.audio_path);
      const baseName = path.basename(
        row.original_name,
        path.extname(row.original_name)
      );
      return {
        filePath: row.audio_path,
        downloadName: `${baseName || 'audio'}.mp3`,
        sizeBytes: stat.size,
      };
    },

    async addJobDiagram({ userId, jobId, req, filename, caption }) {
      const row = getOwnedRow(userId, jobId);
      const countRow = db
        .prepare('SELECT COUNT(*) AS cnt FROM media_job_diagrams WHERE job_id = ?')
        .get(row.id) as { cnt: number };
      if (Number(countRow?.cnt || 0) >= MAX_DIAGRAMS_PER_JOB) {
        throw new HttpError(
          400,
          `Mỗi tác vụ chỉ hỗ trợ tối đa ${MAX_DIAGRAMS_PER_JOB} ảnh sơ đồ.`
        );
      }

      const originalName = sanitizeOriginalFilename(filename || 'diagram.png');
      const ext = path.extname(originalName).toLowerCase();
      const mimeType = DIAGRAM_IMAGE_MIMES[ext];
      if (!mimeType) {
        throw new HttpError(
          400,
          'Định dạng ảnh sơ đồ chưa hỗ trợ. Chỉ hỗ trợ PNG, JPG, JPEG, WEBP, GIF.'
        );
      }

      const diagramId = crypto.randomUUID();
      const targetPath = path.join(mediaDir, `${row.id}_diag_${diagramId}${ext}`);
      const sizeBytes = await streamRequestToFile({
        req,
        targetPath,
        maxBytes: MAX_DIAGRAM_BYTES,
        limitErrorMessage: 'Ảnh sơ đồ vượt quá giới hạn 15 MB.',
        emptyErrorMessage: 'Tệp ảnh sơ đồ đang bị rỗng.',
      });

      if (!isValidRasterImageHeader(targetPath, ext)) {
        removeFileQuietly(targetPath);
        throw new HttpError(400, 'Tệp ảnh sơ đồ không hợp lệ hoặc bị hỏng.');
      }

      const cleanCaption = String(caption || '')
        .replace(/[\u0000-\u001f]/g, '')
        .trim()
        .slice(0, 200);
      const maxOrderRow = db
        .prepare(
          'SELECT COALESCE(MAX(sort_order), -1) AS maxOrder FROM media_job_diagrams WHERE job_id = ?'
        )
        .get(row.id) as { maxOrder: number };
      const sortOrder = Number(maxOrderRow?.maxOrder ?? -1) + 1;

      db.prepare(
        `INSERT INTO media_job_diagrams (
           id, job_id, user_id, original_name, caption, file_path, mime_type, size_bytes, sort_order
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        diagramId,
        row.id,
        userId,
        originalName,
        cleanCaption,
        targetPath,
        mimeType,
        sizeBytes,
        sortOrder
      );

      const inserted = db
        .prepare(
          `SELECT id, job_id, user_id, original_name, caption, file_path, mime_type, size_bytes, sort_order, created_at
           FROM media_job_diagrams WHERE id = ?`
        )
        .get(diagramId) as RawMediaDiagramRow;

      return {
        diagram: mapJobDiagram(inserted),
        job: mapJobDetail(row, listDiagramsForJob(row.id)),
      };
    },

    deleteJobDiagram(userId, diagramId) {
      const cleanId = String(diagramId || '').trim();
      if (!cleanId) {
        throw new HttpError(400, 'Thiếu mã ảnh sơ đồ.');
      }
      const diag = db
        .prepare(
          `SELECT id, job_id, user_id, original_name, caption, file_path, mime_type, size_bytes, sort_order, created_at
           FROM media_job_diagrams WHERE id = ?`
        )
        .get(cleanId) as RawMediaDiagramRow | undefined;
      if (!diag || diag.user_id !== userId) {
        throw new HttpError(404, 'Không tìm thấy ảnh sơ đồ.');
      }

      db.prepare('DELETE FROM media_job_diagrams WHERE id = ? AND user_id = ?').run(
        diag.id,
        userId
      );
      removeFileQuietly(diag.file_path);

      const parentRow = getOwnedRow(userId, diag.job_id);
      return {
        deleted: true,
        id: diag.id,
        jobId: diag.job_id,
        job: mapJobDetail(parentRow, listDiagramsForJob(parentRow.id)),
      };
    },

    getJobDiagramFile(userId, diagramId) {
      const cleanId = String(diagramId || '').trim();
      if (!cleanId) {
        throw new HttpError(400, 'Thiếu mã ảnh sơ đồ.');
      }
      const diag = db
        .prepare(
          `SELECT id, job_id, user_id, original_name, caption, file_path, mime_type, size_bytes, sort_order, created_at
           FROM media_job_diagrams WHERE id = ?`
        )
        .get(cleanId) as RawMediaDiagramRow | undefined;
      if (!diag || diag.user_id !== userId || !diag.file_path || !fs.existsSync(diag.file_path)) {
        throw new HttpError(404, 'Không tìm thấy ảnh sơ đồ.');
      }
      const stat = fs.statSync(diag.file_path);
      return {
        filePath: diag.file_path,
        mimeType: diag.mime_type,
        downloadName: diag.original_name || 'diagram.png',
        sizeBytes: stat.size,
      };
    },
  };
}
