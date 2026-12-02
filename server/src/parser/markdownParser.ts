import crypto from 'node:crypto';
import type {
  ParsedQuestion,
  ParsedQuizDocument,
  QuizOption,
  ValidationIssue,
} from '../types.ts';
import { toSlug } from '../utils/slug.ts';

export interface ParseMarkdownOptions {
  filename?: string;
  slug?: string;
}

const LSD_270_CHAPTERS = [
  { index: 0, min: 1, max: 10, title: 'Chương mở đầu (Câu 1 – 10)' },
  { index: 1, min: 11, max: 84, title: 'Chương 1: 1930 – 1945 (Câu 11 – 84)' },
  { index: 2, min: 85, max: 198, title: 'Chương 2: 1945 – 1975 (Câu 85 – 198)' },
  { index: 3, min: 199, max: 265, title: 'Chương 3: 1975 – nay (Câu 199 – 265)' },
  { index: 4, min: 266, max: 999999, title: 'Câu bổ sung cuối đề (Câu 266 – 270)' },
];

function sha256(text: string): string {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function parseFrontmatter(content: string): {
  meta: Record<string, string>;
  body: string;
} {
  if (!content.startsWith('---\n')) {
    return { meta: {}, body: content };
  }
  const endIdx = content.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { meta: {}, body: content };
  }
  const rawMeta = content.slice(4, endIdx);
  const meta: Record<string, string> = {};
  for (const line of rawMeta.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim().toLowerCase();
    const val = line.slice(colonIdx + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key) meta[key] = val;
  }
  return { meta, body: content.slice(endIdx + 5) };
}

function parseOptionLine(line: string): {
  origKey: string;
  textMd: string;
  isBoldMarked: boolean;
} | null {
  // Pattern 1: - **B. Option text**
  let m = line.match(/^-\s+\*\*([A-H])\.\s+(.+?)\*\*\s*$/);
  if (m) {
    return {
      origKey: m[1].toUpperCase(),
      textMd: m[2].trim(),
      isBoldMarked: true,
    };
  }

  // Pattern 2: - **B.** Option text
  m = line.match(/^-\s+\*\*([A-H])\.\*\*\s+(.+)$/);
  if (m) {
    return {
      origKey: m[1].toUpperCase(),
      textMd: m[2].trim(),
      isBoldMarked: true,
    };
  }

  // Pattern 3: - B. Option text (or - B. **Option text**)
  m = line.match(/^-\s+([A-H])\.\s+(.+)$/);
  if (m) {
    const rawText = m[2].trim();
    const boldWrap = rawText.match(/^\*\*(.+)\*\*$/);
    return {
      origKey: m[1].toUpperCase(),
      textMd: boldWrap ? boldWrap[1].trim() : rawText,
      isBoldMarked: Boolean(boldWrap),
    };
  }

  return null;
}

function extractAnswerKeysFromLine(rawAnswer: string): string[] {
  // Match leading key(s) like "**B.** ...", "**A, C.** ...", "B.", "A, B"
  const cleaned = rawAnswer.replace(/\*\*/g, '').trim();
  // Check multi-key prefix: e.g. "A, C." or "A & C." or "A, C:"
  const multiPrefix = cleaned.match(/^([A-H](?:\s*[,&/]\s*[A-H])+)\s*[.:]?/);
  if (multiPrefix) {
    return Array.from(
      new Set(
        multiPrefix[1]
          .split(/[,&/]/)
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean)
      )
    );
  }
  const singlePrefix = cleaned.match(/^([A-H])(?:\.|\b)/i);
  if (singlePrefix) {
    return [singlePrefix[1].toUpperCase()];
  }
  return [];
}

function getLsd270Chapter(num: number): { index: number; title: string } {
  for (const ch of LSD_270_CHAPTERS) {
    if (num >= ch.min && num <= ch.max) {
      return { index: ch.index, title: ch.title };
    }
  }
  return { index: 0, title: 'Chương mở đầu' };
}

export interface UpdateQuestionMarkdownInput {
  filename?: string;
  slug?: string;
  naturalKey: string;
  stemMd: string;
  options: QuizOption[];
  correctOptionIds: string[];
  refMd: string;
}

export interface UpdateQuestionMarkdownResult {
  updated: boolean;
  content: string;
  contentHash: string;
}

export function updateQuestionInMarkdown(
  rawContent: string,
  input: UpdateQuestionMarkdownInput
): UpdateQuestionMarkdownResult {
  const eol = rawContent.includes('\r\n') ? '\r\n' : '\n';
  const hasBom = rawContent.startsWith('\uFEFF');
  const normalized = rawContent.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');

  let bodyStartOffset = 0;
  if (normalized.startsWith('---\n')) {
    const endIdx = normalized.indexOf('\n---\n', 4);
    if (endIdx !== -1) {
      bodyStartOffset = endIdx + 5;
    }
  }

  const prefixText = normalized.slice(0, bodyStartOffset);
  const body = normalized.slice(bodyStartOffset);
  const lines = body.split('\n');

  const fallbackName = input.filename
    ? input.filename.replace(/\.md$/i, '')
    : 'bo-de-quiz';
  const slug = input.slug || toSlug(fallbackName);
  const parsed = parseQuizMarkdown(normalized, {
    filename: input.filename,
    slug,
  });

  // Locate each ### Câu block's line boundaries in `lines`
  interface BlockSpan {
    startLine: number;
    endLine: number;
    num: number;
    chapterIndex: number;
  }

  const spans: BlockSpan[] = [];
  let hasExplicitH2 = false;
  let currentChapterIndex = 0;
  let explicitChapterCount = 0;
  let activeSpan: { startLine: number; num: number; chapterIndex: number } | null =
    null;
  let inCodeFence = false;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (/^```/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    if (/^##\s+(.+)$/.test(trimmed)) {
      if (activeSpan) {
        spans.push({ ...activeSpan, endLine: i });
        activeSpan = null;
      }
      hasExplicitH2 = true;
      explicitChapterCount += 1;
      currentChapterIndex = explicitChapterCount;
      continue;
    }

    const h3Match = trimmed.match(/^###\s+Câu\s+(\d+)(?:\s*\(#(\d+)\))?.*$/i);
    if (h3Match) {
      if (activeSpan) {
        spans.push({ ...activeSpan, endLine: i });
      }
      activeSpan = {
        startLine: i,
        num: Number.parseInt(h3Match[1], 10),
        chapterIndex: currentChapterIndex,
      };
    }
  }

  if (activeSpan) {
    spans.push({ ...activeSpan, endLine: lines.length });
  }

  const isLsd270Special =
    !hasExplicitH2 &&
    (slug.includes('270-cau-lich-su-dang') ||
      (spans.length === 270 && parsed.title.toLowerCase().includes('270')));

  const naturalKeyCounts = new Map<string, number>();
  let targetSpan: BlockSpan | null = null;

  for (const sp of spans) {
    let chIndex = sp.chapterIndex;
    if (isLsd270Special) {
      chIndex = getLsd270Chapter(sp.num).index;
    } else if (!hasExplicitH2) {
      chIndex = 0;
    }
    const baseNatKey = `ch${chIndex}_q${sp.num}`;
    const occ = (naturalKeyCounts.get(baseNatKey) ?? 0) + 1;
    naturalKeyCounts.set(baseNatKey, occ);
    const natKey = occ === 1 ? baseNatKey : `${baseNatKey}_v${occ}`;

    if (natKey === input.naturalKey) {
      targetSpan = sp;
      break;
    }
  }

  if (!targetSpan) {
    return {
      updated: false,
      content: rawContent,
      contentHash: sha256(normalized),
    };
  }

  const correctSet = new Set(input.correctOptionIds);
  const correctOpts = input.options.filter((o) => correctSet.has(o.id));
  const correctKeysStr = correctOpts.map((o) => o.origKey).join(', ');

  const optLines = input.options.map((o) => {
    if (correctSet.has(o.id)) {
      const needsKeyOnlyBold =
        o.textMd.includes('**') || o.textMd.includes('![') || o.textMd.includes('$');
      return !needsKeyOnlyBold
        ? `- **${o.origKey}. ${o.textMd}**`
        : `- **${o.origKey}.** ${o.textMd}`;
    }
    return `- ${o.origKey}. ${o.textMd}`;
  });

  const answerSummary =
    correctOpts.length === 1
      ? `> **Đáp án đúng:** **${correctOpts[0].origKey}.** ${correctOpts[0].textMd}`
      : `> **Đáp án đúng:** **${correctKeysStr}.**`;

  const refLines: string[] = [];
  const trimmedRef = input.refMd.trim();
  if (trimmedRef) {
    const splitRef = trimmedRef.split('\n');
    refLines.push(`> *Căn cứ:* ${splitRef[0]}`);
    for (let r = 1; r < splitRef.length; r++) {
      refLines.push(`> ${splitRef[r]}`);
    }
  }

  // Preserve trailing separator line (`---`) if the original block ended with one
  const origBlockLines = lines.slice(targetSpan.startLine, targetSpan.endLine);
  let hasTrailingHr = false;
  for (let idx = origBlockLines.length - 1; idx >= 1; idx--) {
    const t = origBlockLines[idx].trim();
    if (t === '') continue;
    if (t === '---') hasTrailingHr = true;
    break;
  }

  const replacementBlock: string[] = [
    lines[targetSpan.startLine],
    '',
    input.stemMd.trim(),
    '',
    ...optLines,
    '',
    answerSummary,
    ...refLines,
    ...(hasTrailingHr ? ['', '---'] : []),
    '',
  ];

  const updatedLines = [
    ...lines.slice(0, targetSpan.startLine),
    ...replacementBlock,
    ...lines.slice(targetSpan.endLine),
  ];

  // Ensure file ends with a single trailing newline if original had one and didn't add extra
  let updatedNormalized = prefixText + updatedLines.join('\n');
  if (normalized.endsWith('\n') && !updatedNormalized.endsWith('\n')) {
    updatedNormalized += '\n';
  } else if (updatedNormalized.endsWith('\n\n') && !normalized.endsWith('\n\n')) {
    updatedNormalized = updatedNormalized.slice(0, -1);
  }

  const finalContent =
    (hasBom ? '\uFEFF' : '') +
    (eol === '\r\n' ? updatedNormalized.replace(/\n/g, '\r\n') : updatedNormalized);

  return {
    updated: true,
    content: finalContent,
    contentHash: sha256(updatedNormalized),
  };
}

export function parseQuizMarkdown(
  rawContent: string,
  opts: ParseMarkdownOptions = {}
): ParsedQuizDocument {
  const normalized = rawContent.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const { meta, body } = parseFrontmatter(normalized);
  const lines = body.split('\n');

  const fallbackName = opts.filename
    ? opts.filename.replace(/\.md$/i, '')
    : 'bo-de-quiz';
  const slug = opts.slug || toSlug(fallbackName);

  let docTitle = meta.title || '';
  const examQuestionCount = Math.max(
    1,
    Number.parseInt(meta.exam_question_count || '40', 10) || 40
  );
  const timeLimitMinutes =
    Number.parseInt(meta.time_limit_minutes || '45', 10) || 45;
  const timeLimitSec =
    Number.parseInt(meta.time_limit_sec || '', 10) || timeLimitMinutes * 60;

  interface RawSectionQuestion {
    lineNum: number;
    num: number;
    gid: number;
    chapterIndex: number;
    chapterTitle: string;
    lines: string[];
  }

  let hasExplicitH2 = false;
  let currentChapterIndex = 0;
  let currentChapterTitle = 'Toàn bộ câu hỏi';
  const explicitChapters = new Map<number, string>();
  const rawQuestions: RawSectionQuestion[] = [];
  let activeQuestion: RawSectionQuestion | null = null;
  let inCodeFence = false;
  let seqGid = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (/^```/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      if (activeQuestion) {
        activeQuestion.lines.push(line);
      }
      continue;
    }

    if (!inCodeFence) {
      if (!docTitle && /^#\s+(.+)$/.test(trimmed)) {
        const h1Match = trimmed.match(/^#\s+(.+)$/);
        if (h1Match) {
          docTitle = h1Match[1].trim();
          continue;
        }
      }

      const h2Match = trimmed.match(/^##\s+(.+)$/);
      if (h2Match) {
        if (activeQuestion) {
          rawQuestions.push(activeQuestion);
          activeQuestion = null;
        }
        hasExplicitH2 = true;
        currentChapterIndex = explicitChapters.size + 1;
        currentChapterTitle = h2Match[1].trim();
        explicitChapters.set(currentChapterIndex, currentChapterTitle);
        continue;
      }

      const h3Match = trimmed.match(/^###\s+Câu\s+(\d+)(?:\s*\(#(\d+)\))?.*$/i);
      if (h3Match) {
        if (activeQuestion) {
          rawQuestions.push(activeQuestion);
        }
        seqGid += 1;
        const num = Number.parseInt(h3Match[1], 10);
        const gid = h3Match[2] ? Number.parseInt(h3Match[2], 10) : seqGid;
        activeQuestion = {
          lineNum: i + 1,
          num,
          gid,
          chapterIndex: currentChapterIndex,
          chapterTitle: currentChapterTitle,
          lines: [],
        };
        continue;
      }
    }

    if (activeQuestion) {
      activeQuestion.lines.push(line);
    }
  }

  if (activeQuestion) {
    rawQuestions.push(activeQuestion);
  }

  if (!docTitle) {
    docTitle = fallbackName;
  }

  const isLsd270Special =
    !hasExplicitH2 &&
    (slug.includes('270-cau-lich-su-dang') ||
      rawQuestions.length === 270 && docTitle.toLowerCase().includes('270'));

  const chaptersMap = new Map<number, string>();
  const questions: ParsedQuestion[] = [];
  const issues: ValidationIssue[] = [];
  const naturalKeyCounts = new Map<string, number>();

  for (const rq of rawQuestions) {
    let chIndex = rq.chapterIndex;
    let chTitle = rq.chapterTitle;

    if (isLsd270Special) {
      const ch = getLsd270Chapter(rq.num);
      chIndex = ch.index;
      chTitle = ch.title;
    } else if (!hasExplicitH2) {
      chIndex = 0;
      chTitle = 'Toàn bộ câu hỏi';
    }
    chaptersMap.set(chIndex, chTitle);

    const stemLines: string[] = [];
    const options: QuizOption[] = [];
    const boldKeys: string[] = [];
    let explicitAnsKeys: string[] = [];
    const refParts: string[] = [];

    let parsingOptionsStarted = false;
    let blockInFence = false;
    const seenKeys = new Set<string>();

    for (const qLine of rq.lines) {
      const qTrim = qLine.trim();
      if (/^```/.test(qTrim)) {
        blockInFence = !blockInFence;
        if (!parsingOptionsStarted) {
          stemLines.push(qLine);
        }
        continue;
      }

      if (!blockInFence) {
        if (qTrim === '---' && parsingOptionsStarted) {
          continue;
        }

        const optParsed = parseOptionLine(qTrim);
        if (optParsed) {
          parsingOptionsStarted = true;
          if (seenKeys.has(optParsed.origKey)) {
            issues.push({
              level: 'error',
              questionNum: rq.num,
              line: rq.lineNum,
              message: `Câu ${rq.num}: Trùng phương án ${optParsed.origKey}.`,
            });
          } else {
            seenKeys.add(optParsed.origKey);
            options.push({
              id: `opt_${optParsed.origKey}`,
              origKey: optParsed.origKey,
              textMd: optParsed.textMd,
            });
            if (optParsed.isBoldMarked) {
              boldKeys.push(optParsed.origKey);
            }
          }
          continue;
        }

        const ansMatch = qTrim.match(
          /^>\s*\*\*(?:Đáp án(?:\s+đúng|\s+chính xác)?)\s*:?\*\*\s*:?\s*(.+)$/i
        );
        if (ansMatch) {
          parsingOptionsStarted = true;
          explicitAnsKeys = extractAnswerKeysFromLine(ansMatch[1]);
          continue;
        }

        const refMatch = qTrim.match(
          /^>\s*(?:\*(?:Căn cứ|Giải thích)\s*:?\*|\*\*(?:Căn cứ|Giải thích)\s*:?\*\*|(?:Căn cứ|Giải thích)\s*:)\s*(.+)$/i
        );
        if (refMatch) {
          parsingOptionsStarted = true;
          refParts.push(refMatch[1].trim());
          continue;
        }
      }

      if (!parsingOptionsStarted) {
        stemLines.push(qLine);
      } else if (qTrim.startsWith('>') && refParts.length > 0) {
        refParts.push(qTrim.replace(/^>\s*/, '').trim());
      }
    }

    // Trim leading/trailing empty lines or trailing --- in stem
    while (stemLines.length > 0 && stemLines[0].trim() === '') {
      stemLines.shift();
    }
    while (
      stemLines.length > 0 &&
      (stemLines[stemLines.length - 1].trim() === '' ||
        stemLines[stemLines.length - 1].trim() === '---')
    ) {
      stemLines.pop();
    }

    const stemMd = stemLines.join('\n').trim();
    if (!stemMd) {
      issues.push({
        level: 'error',
        questionNum: rq.num,
        line: rq.lineNum,
        message: `Câu ${rq.num}: Thiếu nội dung đề bài.`,
      });
    }

    if (options.length < 2) {
      issues.push({
        level: 'error',
        questionNum: rq.num,
        line: rq.lineNum,
        message: `Câu ${rq.num}: Chỉ tìm thấy ${options.length} phương án (cần ít nhất 2 phương án).`,
      });
    }

    let finalCorrectKeys = explicitAnsKeys;
    if (finalCorrectKeys.length === 0 && boldKeys.length > 0) {
      finalCorrectKeys = [...boldKeys];
    } else if (
      explicitAnsKeys.length > 0 &&
      boldKeys.length > 0 &&
      (explicitAnsKeys.length !== boldKeys.length ||
        !explicitAnsKeys.every((k) => boldKeys.includes(k)))
    ) {
      issues.push({
        level: 'error',
        questionNum: rq.num,
        line: rq.lineNum,
        message: `Câu ${rq.num}: Mâu thuẫn giữa phương án in đậm (${boldKeys.join(',')}) và dòng Đáp án đúng (${explicitAnsKeys.join(',')}).`,
      });
    }

    if (finalCorrectKeys.length === 0) {
      issues.push({
        level: 'error',
        questionNum: rq.num,
        line: rq.lineNum,
        message: `Câu ${rq.num}: Chưa xác định được đáp án đúng.`,
      });
    } else {
      for (const k of finalCorrectKeys) {
        if (!seenKeys.has(k)) {
          issues.push({
            level: 'error',
            questionNum: rq.num,
            line: rq.lineNum,
            message: `Câu ${rq.num}: Đáp án đúng "${k}" không tồn tại trong danh sách phương án.`,
          });
        }
      }
    }

    const refMd = refParts.join('\n').trim();
    const correctOptionIds = finalCorrectKeys.map((k) => `opt_${k}`);
    const questionType = finalCorrectKeys.length > 1 ? 'multiple' : 'single';

    const baseNatKey = `ch${chIndex}_q${rq.num}`;
    const occ = (naturalKeyCounts.get(baseNatKey) ?? 0) + 1;
    naturalKeyCounts.set(baseNatKey, occ);
    const naturalKey = occ === 1 ? baseNatKey : `${baseNatKey}_v${occ}`;

    const qHash = sha256(
      JSON.stringify({
        num: rq.num,
        chIndex,
        stemMd,
        options,
        correctOptionIds,
        refMd,
      })
    );

    questions.push({
      num: rq.num,
      gid: rq.gid,
      chapterIndex: chIndex,
      chapterTitle: chTitle,
      questionType,
      stemMd,
      options,
      correctOptionIds,
      correctOrigKeys: finalCorrectKeys,
      refMd,
      naturalKey,
      contentHash: qHash,
    });
  }

  if (questions.length === 0) {
    issues.push({
      level: 'error',
      message:
        'Không tìm thấy câu hỏi nào theo định dạng "### Câu <số>".',
    });
  }

  const chapters = Array.from(chaptersMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([chapterIndex, title]) => ({ chapterIndex, title }));

  return {
    title: docTitle,
    slug,
    examQuestionCount,
    timeLimitSec,
    chapters,
    questions,
    issues,
    contentHash: sha256(normalized),
  };
}
