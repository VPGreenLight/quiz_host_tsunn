import type { DatabaseSync } from 'node:sqlite';
import { HttpError } from './sessionService.ts';
import type {
  AudioReviewCategory,
  AudioReviewCategoryId,
  AudioReviewItem,
  AudioReviewOverview,
  AudioReviewSummary,
} from '../types.ts';

export const AUDIO_REVIEW_SUBJECT_SLUG = 'he-dieu-hanh';
const AUDIO_BASE_URL = '/quiz-assets/he-dieu-hanh-audio';

interface AudioReviewSeed {
  id: string;
  code: string;
  categoryId: AudioReviewCategoryId;
  prompt: string;
  fileName: string;
  durationSec: number;
  note?: string;
  transcript?: string;
}

const CATEGORIES: AudioReviewCategory[] = [
  {
    id: 'part1',
    label: 'Loại 1 điểm',
    description: '20 câu lý thuyết trọng tâm (Câu 1.1 – 1.20)',
  },
  {
    id: 'part2',
    label: 'Loại 2 điểm',
    description: '19 câu phân tích sâu theo mục lục (Câu 2.1 – 2.22)',
  },
  {
    id: 'topic',
    label: 'Chuyên đề tự luận',
    description: '5 câu chuyên đề tiến trình, bế tắc & hệ thống file',
  },
  {
    id: 'mix',
    label: 'Tổng hợp dài',
    description: '2 bài audio tổng hợp kiến thức Hệ điều hành',
  },
];

const OS_AUDIO_ITEMS: AudioReviewSeed[] = [
  // Phần 1: Câu 1.1 -> 1.20 (Loại 1 điểm)
  {
    id: 'cau-1-1',
    code: 'Câu 1.1',
    categoryId: 'part1',
    prompt: 'Trình bày về giao diện lập trình của hệ điều hành?',
    fileName: 'cau-1-1.mp3',
    durationSec: 24.9,
  },
  {
    id: 'cau-1-2',
    code: 'Câu 1.2',
    categoryId: 'part1',
    prompt:
      'Trình bày kỹ thuật xử lý theo mẻ (lô) và ưu điểm của kỹ thuật này. Hệ thống xử lý theo mẻ có cần hệ điều hành không?',
    fileName: 'cau-1-2.mp3',
    durationSec: 56.8,
  },
  {
    id: 'cau-1-3',
    code: 'Câu 1.3',
    categoryId: 'part1',
    prompt:
      'Đa chương trình là gì? Lý do sử dụng đa chương trình trong máy tính? Yêu cầu đối với phần cứng khi sử dụng đa chương trình?',
    fileName: 'cau-1-3.mp3',
    durationSec: 58.7,
  },
  {
    id: 'cau-1-4',
    code: 'Câu 1.4',
    categoryId: 'part1',
    prompt:
      'Trình bày về các thành phần của hệ thống máy tính và vai trò của hệ điều hành trong đó.',
    fileName: 'cau-1-4.mp3',
    durationSec: 27.3,
  },
  {
    id: 'cau-1-5',
    code: 'Câu 1.5',
    categoryId: 'part1',
    prompt: 'Trình bày về hệ điều hành chia sẻ thời gian.',
    fileName: 'cau-1-5.mp3',
    durationSec: 31,
  },
  {
    id: 'cau-1-6',
    code: 'Câu 1.6',
    categoryId: 'part1',
    prompt:
      'Trình bày khái niệm tiến trình và chỉ rõ điểm khác nhau giữa tiến trình với chương trình. Nêu tên ít nhất bốn thao tác liên quan tới quản lý tiến trình (chỉ cần nêu tên, không cần trình bày chi tiết).',
    fileName: 'cau-1-6.mp3',
    durationSec: 39.2,
  },
  {
    id: 'cau-1-7',
    code: 'Câu 1.7',
    categoryId: 'part1',
    prompt:
      'Trình bày về thao tác tạo mới tiến trình. Tiến trình có thể bị kết thúc trong những trường hợp nào?',
    fileName: 'cau-1-7.mp3',
    durationSec: 42.5,
  },
  {
    id: 'cau-1-8',
    code: 'Câu 1.8',
    categoryId: 'part1',
    prompt:
      'Trình bày về khái niệm dòng (thread) thực hiện. Thế nào là dòng mức người dùng và mức nhân?',
    fileName: 'cau-1-8.mp3',
    durationSec: 90,
  },
  {
    id: 'cau-1-9',
    code: 'Câu 1.9',
    categoryId: 'part1',
    prompt:
      'Trình bày về điều độ quay vòng. Cho ví dụ minh họa về tính thời gian chờ đợi trung bình khi điều độ theo kiểu này.',
    fileName: 'cau-1-9.mp3',
    durationSec: 80.4,
  },
  {
    id: 'cau-1-10',
    code: 'Câu 1.10',
    categoryId: 'part1',
    prompt: 'Các thông tin nào được lưu trữ trong khối quản lý tiến trình PCB?',
    fileName: 'cau-1-10.mp3',
    durationSec: 64.4,
  },
  {
    id: 'cau-1-11',
    code: 'Câu 1.11',
    categoryId: 'part1',
    prompt: 'Trình bày về các tiêu chí đánh giá thuật toán điều độ tiến trình.',
    fileName: 'cau-1-11.mp3',
    durationSec: 56.6,
  },
  {
    id: 'cau-1-12',
    code: 'Câu 1.12',
    categoryId: 'part1',
    prompt:
      'Trình bày về điều độ đến trước phục vụ trước FCFS. Cho ví dụ minh họa về tính thời gian chờ đợi trung bình khi theo điều độ kiểu này.',
    fileName: 'cau-1-12.mp3',
    durationSec: 48.4,
  },
  {
    id: 'cau-1-13',
    code: 'Câu 1.13',
    categoryId: 'part1',
    prompt: 'Thế nào là địa chỉ lô gic và địa chỉ vật lý?',
    fileName: 'cau-1-13.mp3',
    durationSec: 34.3,
  },
  {
    id: 'cau-1-14',
    code: 'Câu 1.14',
    categoryId: 'part1',
    prompt: 'Trình bày kỹ thuật phân chương cố định bộ nhớ.',
    fileName: 'cau-1-14.mp3',
    durationSec: 62.2,
  },
  {
    id: 'cau-1-15',
    code: 'Câu 1.15',
    categoryId: 'part1',
    prompt:
      'Trình bày cơ chế ánh xạ địa chỉ khi sử dụng kỹ thuật phân chương bộ nhớ.',
    fileName: 'cau-1-15.mp3',
    durationSec: 53.1,
  },
  {
    id: 'cau-1-16',
    code: 'Câu 1.16',
    categoryId: 'part1',
    prompt:
      'Trình bày về khái niệm phân đoạn bộ nhớ và ưu nhược điểm của phương pháp này.',
    fileName: 'cau-1-16.mp3',
    durationSec: 42.4,
  },
  {
    id: 'cau-1-17',
    code: 'Câu 1.17',
    categoryId: 'part1',
    prompt:
      'Trình bày về cơ chế ánh xạ địa chỉ khi sử dụng kỹ thuật phân đoạn bộ nhớ.',
    fileName: 'cau-1-17.mp3',
    durationSec: 57.2,
  },
  {
    id: 'cau-1-18',
    code: 'Câu 1.18',
    categoryId: 'part1',
    prompt:
      'Việc định nghĩa và sử dụng khái niệm file đem lại những ưu điểm gì? Khi đặt tên cho file cần quan tâm tới những quy định gì?',
    fileName: 'cau-1-18.mp3',
    durationSec: 97,
  },
  {
    id: 'cau-1-19',
    code: 'Câu 1.19',
    categoryId: 'part1',
    prompt:
      'Trình bày khái niệm thư mục? Thông tin trong các khoản mục có nhất thiết phải lưu trữ gần nhau không?',
    fileName: 'cau-1-19.mp3',
    durationSec: 68.3,
  },
  {
    id: 'cau-1-20',
    code: 'Câu 1.20',
    categoryId: 'part1',
    prompt:
      'Hệ điều hành có cần biết và hỗ trợ các kiểu cấu trúc file hay không? Tại sao?',
    fileName: 'cau-1-20.mp3',
    durationSec: 47.4,
  },

  // Phần 2: Câu 2.1 -> 2.22 (Loại 2 điểm)
  {
    id: 'cau-2-1',
    code: 'Câu 2.1',
    categoryId: 'part2',
    prompt: 'Trình bày ngắn gọn về các thành phần cơ bản của hệ điều hành.',
    fileName: 'cau-2-1.mp3',
    durationSec: 114.5,
  },
  {
    id: 'cau-2-2',
    code: 'Câu 2.2',
    categoryId: 'part2',
    prompt:
      'Trình bày về nhân của hệ điều hành? Thế nào là chế độ nhân và chế độ người dùng?',
    fileName: 'cau-2-2.mp3',
    durationSec: 49.1,
  },
  {
    id: 'cau-2-3',
    code: 'Câu 2.3',
    categoryId: 'part2',
    prompt:
      'Trình bày về cấu trúc nguyên khối và cấu trúc phân lớp của hệ điều hành. Phân tích so sánh ưu nhược điểm hai kiểu cấu trúc này.',
    fileName: 'cau-2-3-va-2-4.mp3',
    durationSec: 53.5,
    note: 'Gộp chung audio với Câu 2.4',
  },
  {
    id: 'cau-2-4',
    code: 'Câu 2.4',
    categoryId: 'part2',
    prompt:
      'Trình bày về cấu trúc vi nhân của hệ điều hành. So sánh ưu nhược điểm của cấu trúc này với cấu trúc nguyên khối và cấu trúc phân lớp.',
    fileName: 'cau-2-3-va-2-4.mp3',
    durationSec: 53.5,
    note: 'Gộp chung audio với Câu 2.3',
  },
  {
    id: 'cau-2-5',
    code: 'Câu 2.5',
    categoryId: 'part2',
    prompt:
      'Trình bày về hệ điều hành đa chương trình. Lấy ví dụ minh họa để phân tích hiệu suất sử dụng CPU của hệ điều hành đa chương trình cao hơn so với hệ điều hành đơn chương trình.',
    fileName: 'cau-2-5.mp3',
    durationSec: 44.9,
  },
  {
    id: 'cau-2-8',
    code: 'Câu 2.8',
    categoryId: 'part2',
    prompt:
      'Điều độ tiến trình là gì? Điều độ dòng có khác điều độ tiến trình không? Trình bày về điều độ có phân phối lại và không phân phối lại.',
    fileName: 'cau-2-8.mp3',
    durationSec: 68.8,
  },
  {
    id: 'cau-2-9',
    code: 'Câu 2.9',
    categoryId: 'part2',
    prompt:
      'Trình bày một giải pháp giúp không xảy ra bế tắc khi sử dụng cờ hiệu cho bài toán triết gia ăn cơm.',
    fileName: 'cau-2-9.mp3',
    durationSec: 105.2,
  },
  {
    id: 'cau-2-10',
    code: 'Câu 2.10',
    categoryId: 'part2',
    prompt:
      'Trình bày về thao tác và quá trình chuyển đổi giữa các tiến trình.',
    fileName: 'cau-2-10.mp3',
    durationSec: 69.7,
  },
  {
    id: 'cau-2-12',
    code: 'Câu 2.12',
    categoryId: 'part2',
    prompt:
      'Trình bày về giải pháp sử dụng lệnh máy Test_and_Set cho vấn đề trừ tương hỗ và đoạn nguy hiểm. Ưu nhược điểm của giải pháp này là gì?',
    fileName: 'cau-2-12.mp3',
    durationSec: 88.4,
  },
  {
    id: 'cau-2-13',
    code: 'Câu 2.13',
    categoryId: 'part2',
    prompt:
      'Trình bày kỹ thuật giúp tăng tốc độ truy cập bảng trang và bảng trang nhiều mức.',
    fileName: 'cau-2-13.mp3',
    durationSec: 56.1,
  },
  {
    id: 'cau-2-14',
    code: 'Câu 2.14',
    categoryId: 'part2',
    prompt:
      'Trình bày lý do phải đổi trang, và các bước tiến hành khi đổi trang.',
    fileName: 'cau-2-14.mp3',
    durationSec: 65.8,
  },
  {
    id: 'cau-2-15',
    code: 'Câu 2.15',
    categoryId: 'part2',
    prompt:
      'Trình bày kỹ thuật đổi trang tối ưu và đổi trang vào trước ra trước.',
    fileName: 'cau-2-15.mp3',
    durationSec: 36.9,
  },
  {
    id: 'cau-2-16',
    code: 'Câu 2.16',
    categoryId: 'part2',
    prompt:
      'Trình bày các phương pháp xác định số lượng khung trang tối đa cấp cho mỗi tiến trình và xác định phạm vi cấp phát.',
    fileName: 'cau-2-16.mp3',
    durationSec: 75.4,
  },
  {
    id: 'cau-2-17',
    code: 'Câu 2.17',
    categoryId: 'part2',
    prompt:
      'Trình bày phương pháp kết hợp phân trang với phân đoạn, vẽ sơ đồ và giải thích cơ chế ánh xạ địa chỉ.',
    fileName: 'cau-2-17.mp3',
    durationSec: 59.1,
  },
  {
    id: 'cau-2-18',
    code: 'Câu 2.18',
    categoryId: 'part2',
    prompt: 'Trình bày về tình trạng trì trệ (Thrashing).',
    fileName: 'cau-2-18.mp3',
    durationSec: 51.1,
  },
  {
    id: 'cau-2-19',
    code: 'Câu 2.19',
    categoryId: 'part2',
    prompt: 'Trình bày về kỹ thuật sử dụng đệm trang và ưu điểm.',
    fileName: 'cau-2-19.mp3',
    durationSec: 62.3,
  },
  {
    id: 'cau-2-20',
    code: 'Câu 2.20',
    categoryId: 'part2',
    prompt:
      'Trình bày các cấu trúc dữ liệu dùng cho tổ chức bên trong của thư mục.',
    fileName: 'cau-2-20.mp3',
    durationSec: 55.6,
  },
  {
    id: 'cau-2-21',
    code: 'Câu 2.21',
    categoryId: 'part2',
    prompt:
      'Trình bày cách kiểm soát truy cập file sử dụng mật khẩu và sử dụng danh sách truy cập.',
    fileName: 'cau-2-21.mp3',
    durationSec: 47.5,
  },
  {
    id: 'cau-2-22',
    code: 'Câu 2.22',
    categoryId: 'part2',
    prompt:
      'Trình bày các thao tác cơ bản với file, phân tích rõ một hệ thống file có nhất thiết phải có thao tác mở file hay không.',
    fileName: 'cau-2-22.mp3',
    durationSec: 58.8,
  },

  // Phần 3: 5 Chuyên đề tự luận đặt tên theo nội dung
  {
    id: 'chuyen-de-5-trang-thai',
    code: 'Chuyên đề 1',
    categoryId: 'topic',
    prompt:
      'Trình bày về 5 trạng thái của tiến trình, vẽ sơ đồ và giải thích 5 trạng thái này.',
    fileName: 'chuyen-de-5-trang-thai.mp3',
    durationSec: 75.7,
    note: 'Nhóm Quản lý tiến trình',
  },
  {
    id: 'chuyen-de-be-tac',
    code: 'Chuyên đề 2',
    categoryId: 'topic',
    prompt: 'Thế nào là bế tắc, điều kiện xảy ra bế tắc là gì?',
    fileName: 'chuyen-de-be-tac.mp3',
    durationSec: 57.3,
    note: 'Nhóm Bế tắc (Deadlock)',
  },
  {
    id: 'chuyen-de-thu-muc-1-2-muc',
    code: 'Chuyên đề 3',
    categoryId: 'topic',
    prompt: 'Trình bày về cấu trúc thư mục 1 mức và 2 mức.',
    fileName: 'chuyen-de-thu-muc-1-2-muc.mp3',
    durationSec: 33.5,
    note: 'Nhóm Hệ thống file & Thư mục',
  },
  {
    id: 'chuyen-de-cap-phat-lien-tiep',
    code: 'Chuyên đề 4',
    categoryId: 'topic',
    prompt:
      'Trình bày về phương pháp cấp không gian file bằng các khối liên tiếp, cho ví dụ ưu nhược điểm.',
    fileName: 'chuyen-de-cap-phat-lien-tiep.mp3',
    durationSec: 47,
    note: 'Nhóm Cấp phát không gian file',
  },
  {
    id: 'chuyen-de-quan-ly-khong-gian-trong',
    code: 'Chuyên đề 5',
    categoryId: 'topic',
    prompt: 'Trình bày về các phương pháp quản lý không gian trống trên đĩa.',
    fileName: 'chuyen-de-quan-ly-khong-gian-trong.mp3',
    durationSec: 60.3,
    note: 'Nhóm Quản lý đĩa & Hệ thống file',
  },

  // Phần 4: 2 Audio tổng hợp dài
  {
    id: 'tong-hop-1',
    code: 'Tổng hợp 1',
    categoryId: 'mix',
    prompt: 'Bài nghe tổng hợp kiến thức Hệ điều hành — Phần 1 (Video 1206).',
    fileName: 'tong-hop-1-video-1206.mp3',
    durationSec: 1041.2,
    note: 'Audio tổng hợp (~17 phút)',
  },
  {
    id: 'tong-hop-2',
    code: 'Tổng hợp 2',
    categoryId: 'mix',
    prompt: 'Bài nghe tổng hợp kiến thức Hệ điều hành — Phần 2 (Video tổng hợp).',
    fileName: 'tong-hop-2-video.mp3',
    durationSec: 1477.9,
    note: 'Audio tổng hợp (~24 phút)',
  },
];

const SEED_MAP = new Map(OS_AUDIO_ITEMS.map((item) => [item.id, item]));

function assertSupportedSubject(db: DatabaseSync, subjectSlug: string): {
  slug: string;
  name: string;
} {
  if (subjectSlug !== AUDIO_REVIEW_SUBJECT_SLUG) {
    throw new HttpError(
      404,
      'Môn học này chưa có thư viện Audio ôn tập tự luận.'
    );
  }
  const row = db
    .prepare('SELECT slug, name FROM subjects WHERE slug = ?')
    .get(subjectSlug) as { slug: string; name: string } | undefined;
  return (
    row ?? {
      slug: AUDIO_REVIEW_SUBJECT_SLUG,
      name: 'Hệ điều hành',
    }
  );
}

function assertValidItemId(itemId: string): AudioReviewSeed {
  const cleanId = String(itemId || '').trim();
  const seed = SEED_MAP.get(cleanId);
  if (!seed) {
    throw new HttpError(404, 'Không tìm thấy bài audio ôn tập này.');
  }
  return seed;
}

export function getAudioReviewOverview(
  db: DatabaseSync,
  userId: number,
  subjectSlug: string
): AudioReviewOverview {
  const subject = assertSupportedSubject(db, subjectSlug);

  const rows = db
    .prepare(
      `SELECT item_id, mastered, play_count, last_played_at
       FROM audio_review_progress
       WHERE user_id = ? AND subject_slug = ?`
    )
    .all(userId, subject.slug) as Array<{
    item_id: string;
    mastered: number;
    play_count: number;
    last_played_at: string | null;
  }>;

  const progressMap = new Map(rows.map((r) => [r.item_id, r]));

  const items: AudioReviewItem[] = OS_AUDIO_ITEMS.map((seed) => {
    const p = progressMap.get(seed.id);
    return {
      id: seed.id,
      code: seed.code,
      categoryId: seed.categoryId,
      prompt: seed.prompt,
      audioUrl: `${AUDIO_BASE_URL}/${seed.fileName}`,
      durationSec: seed.durationSec,
      note: seed.note || '',
      transcript: seed.transcript || '',
      mastered: Boolean(p && p.mastered),
      playCount: p ? p.play_count : 0,
      lastPlayedAt: p ? p.last_played_at : null,
    };
  });

  let masteredCount = 0;
  let totalDurationSec = 0;
  let totalPlays = 0;
  for (const item of items) {
    if (item.mastered) masteredCount += 1;
    totalDurationSec += item.durationSec;
    totalPlays += item.playCount;
  }

  const summary: AudioReviewSummary = {
    total: items.length,
    masteredCount,
    totalDurationSec: Math.round(totalDurationSec * 10) / 10,
    totalPlays,
  };

  return {
    subjectSlug: subject.slug,
    subjectName: subject.name,
    title: 'Nghe ôn Tự luận — Hệ điều hành',
    subtitle:
      '46 bài ôn tập gồm 20 câu 1 điểm, 19 câu 2 điểm, 5 chuyên đề và 2 bài tổng hợp dài giúp tự nhẩm đáp án rồi nghe kiểm tra lại.',
    categories: CATEGORIES,
    items,
    summary,
  };
}

export function toggleAudioReviewMastered(
  db: DatabaseSync,
  userId: number,
  subjectSlug: string,
  itemId: string,
  explicitMastered?: boolean
): { item: AudioReviewItem; summary: AudioReviewSummary } {
  const subject = assertSupportedSubject(db, subjectSlug);
  const seed = assertValidItemId(itemId);

  const existing = db
    .prepare(
      `SELECT mastered FROM audio_review_progress
       WHERE user_id = ? AND subject_slug = ? AND item_id = ?`
    )
    .get(userId, subject.slug, seed.id) as { mastered: number } | undefined;

  const nextMastered =
    typeof explicitMastered === 'boolean'
      ? explicitMastered
      : !(existing && existing.mastered === 1);

  db.prepare(
    `INSERT INTO audio_review_progress (user_id, subject_slug, item_id, mastered, updated_at)
     VALUES (?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id, subject_slug, item_id)
     DO UPDATE SET mastered = excluded.mastered, updated_at = datetime('now')`
  ).run(userId, subject.slug, seed.id, nextMastered ? 1 : 0);

  const overview = getAudioReviewOverview(db, userId, subject.slug);
  const item = overview.items.find((x) => x.id === seed.id)!;
  return { item, summary: overview.summary };
}

export function recordAudioReviewPlay(
  db: DatabaseSync,
  userId: number,
  subjectSlug: string,
  itemId: string
): { item: AudioReviewItem; summary: AudioReviewSummary } {
  const subject = assertSupportedSubject(db, subjectSlug);
  const seed = assertValidItemId(itemId);

  db.prepare(
    `INSERT INTO audio_review_progress (
       user_id, subject_slug, item_id, play_count, last_played_at, updated_at
     ) VALUES (?, ?, ?, 1, datetime('now'), datetime('now'))
     ON CONFLICT(user_id, subject_slug, item_id)
     DO UPDATE SET
       play_count = play_count + 1,
       last_played_at = datetime('now'),
       updated_at = datetime('now')`
  ).run(userId, subject.slug, seed.id);

  const overview = getAudioReviewOverview(db, userId, subject.slug);
  const item = overview.items.find((x) => x.id === seed.id)!;
  return { item, summary: overview.summary };
}

export function resetAudioReviewProgress(
  db: DatabaseSync,
  userId: number,
  subjectSlug: string
): AudioReviewOverview {
  const subject = assertSupportedSubject(db, subjectSlug);
  db.prepare(
    'DELETE FROM audio_review_progress WHERE user_id = ? AND subject_slug = ?'
  ).run(userId, subject.slug);
  return getAudioReviewOverview(db, userId, subject.slug);
}
