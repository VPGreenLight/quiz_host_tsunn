import type { DatabaseSync } from 'node:sqlite';
import {
  OS_AUDIO_DIAGRAMS_BY_ID,
  OS_AUDIO_TRANSCRIPTS_BY_ID,
} from '../data/osAudioReviewData.ts';
import { HttpError } from './sessionService.ts';
import type {
  AudioReviewCategory,
  AudioReviewCategoryId,
  AudioReviewDiagram,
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
    description: '21 câu lý thuyết trọng tâm (Câu 1.1 – 1.21)',
  },
  {
    id: 'part2',
    label: 'Loại 2 điểm',
    description: '22 câu phân tích sâu theo vở ôn tập (Câu 2.1 – 2.22)',
  },
  {
    id: 'part3',
    label: 'Loại 3 điểm',
    description: '7 câu tự luận tổng hợp theo vở ôn tập (Câu 3.1 – 3.2, 3.4 – 3.8)',
  },
];

const OS_AUDIO_ITEMS: AudioReviewSeed[] = [
  // Phần 1: Câu 1.1 -> 1.21 (Loại 1 điểm)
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
    prompt: 'Thế nào là bế tắc, điều kiện xảy ra bế tắc là gì?',
    fileName: 'cau-1-13.mp3',
    durationSec: 57.3,
  },
  {
    id: 'cau-1-14',
    code: 'Câu 1.14',
    categoryId: 'part1',
    prompt: 'Thế nào là địa chỉ lô gic và địa chỉ vật lý?',
    fileName: 'cau-1-14.mp3',
    durationSec: 34.3,
  },
  {
    id: 'cau-1-15',
    code: 'Câu 1.15',
    categoryId: 'part1',
    prompt: 'Trình bày kỹ thuật phân chương cố định bộ nhớ.',
    fileName: 'cau-1-15.mp3',
    durationSec: 62.2,
  },
  {
    id: 'cau-1-16',
    code: 'Câu 1.16',
    categoryId: 'part1',
    prompt:
      'Trình bày cơ chế ánh xạ địa chỉ khi sử dụng kỹ thuật phân chương bộ nhớ.',
    fileName: 'cau-1-16.mp3',
    durationSec: 53.1,
  },
  {
    id: 'cau-1-17',
    code: 'Câu 1.17',
    categoryId: 'part1',
    prompt:
      'Trình bày về khái niệm phân đoạn bộ nhớ và ưu nhược điểm của phương pháp này.',
    fileName: 'cau-1-17.mp3',
    durationSec: 42.4,
  },
  {
    id: 'cau-1-18',
    code: 'Câu 1.18',
    categoryId: 'part1',
    prompt:
      'Trình bày về cơ chế ánh xạ địa chỉ khi sử dụng kỹ thuật phân đoạn bộ nhớ.',
    fileName: 'cau-1-18.mp3',
    durationSec: 57.2,
  },
  {
    id: 'cau-1-19',
    code: 'Câu 1.19',
    categoryId: 'part1',
    prompt:
      'Việc định nghĩa và sử dụng khái niệm file đem lại những ưu điểm gì? Khi đặt tên cho file cần quan tâm tới những quy định gì?',
    fileName: 'cau-1-19.mp3',
    durationSec: 97,
  },
  {
    id: 'cau-1-20',
    code: 'Câu 1.20',
    categoryId: 'part1',
    prompt:
      'Trình bày khái niệm thư mục? Thông tin trong các khoản mục có nhất thiết phải lưu trữ gần nhau không?',
    fileName: 'cau-1-20.mp3',
    durationSec: 68.3,
  },
  {
    id: 'cau-1-21',
    code: 'Câu 1.21',
    categoryId: 'part1',
    prompt:
      'Hệ điều hành có cần biết và hỗ trợ các kiểu cấu trúc file hay không? Tại sao?',
    fileName: 'cau-1-21.mp3',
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
      'Trình bày về các cấu trúc của hệ điều hành (cấu trúc nguyên khối, cấu trúc phân lớp và cấu trúc vi nhân/vi phân). Phân tích, so sánh ưu nhược điểm của các kiểu cấu trúc này.',
    fileName: 'cau-2-3.mp3',
    durationSec: 53.5,
  },
  {
    id: 'cau-2-4',
    code: 'Câu 2.4',
    categoryId: 'part2',
    prompt:
      'Trình bày về hệ điều hành đa chương trình. Lấy ví dụ minh họa để phân tích hiệu suất sử dụng CPU của hệ điều hành đa chương trình cao hơn so với hệ điều hành đơn chương trình.',
    fileName: 'cau-2-4.mp3',
    durationSec: 44.9,
  },
  {
    id: 'cau-2-5',
    code: 'Câu 2.5',
    categoryId: 'part2',
    prompt:
      'Trình bày về 5 trạng thái của tiến trình, vẽ sơ đồ và giải thích 5 trạng thái này.',
    fileName: 'cau-2-5.mp3',
    durationSec: 75.7,
  },
  {
    id: 'cau-2-6',
    code: 'Câu 2.6',
    categoryId: 'part2',
    prompt:
      'Điều độ tiến trình là gì? Điều độ dòng có khác điều độ tiến trình không? Trình bày về điều độ có phân phối lại và không phân phối lại.',
    fileName: 'cau-2-6.mp3',
    durationSec: 68.8,
  },
  {
    id: 'cau-2-7',
    code: 'Câu 2.7',
    categoryId: 'part2',
    prompt:
      'Trình bày một giải pháp giúp không xảy ra bế tắc khi sử dụng cờ hiệu cho bài toán triết gia ăn cơm.',
    fileName: 'cau-2-7.mp3',
    durationSec: 105.2,
  },
  {
    id: 'cau-2-8',
    code: 'Câu 2.8',
    categoryId: 'part2',
    prompt:
      'Trình bày về thao tác và quá trình chuyển đổi giữa các tiến trình.',
    fileName: 'cau-2-8.mp3',
    durationSec: 69.7,
  },
  {
    id: 'cau-2-9',
    code: 'Câu 2.9',
    categoryId: 'part2',
    prompt:
      'Trình bày về giải pháp sử dụng lệnh máy Test_and_Set cho vấn đề loại trừ tương hỗ và đoạn nguy hiểm. Ưu nhược điểm của giải pháp này là gì?',
    fileName: 'cau-2-9.mp3',
    durationSec: 88.4,
  },
  {
    id: 'cau-2-10',
    code: 'Câu 2.10',
    categoryId: 'part2',
    prompt:
      'Trình bày kỹ thuật giúp tăng tốc độ truy cập bảng trang và bảng trang nhiều mức.',
    fileName: 'cau-2-10.mp3',
    durationSec: 56.1,
  },
  {
    id: 'cau-2-11',
    code: 'Câu 2.11',
    categoryId: 'part2',
    prompt:
      'Trình bày lý do phải đổi trang, và các bước tiến hành khi đổi trang.',
    fileName: 'cau-2-11.mp3',
    durationSec: 65.8,
  },
  {
    id: 'cau-2-12',
    code: 'Câu 2.12',
    categoryId: 'part2',
    prompt:
      'Trình bày kỹ thuật đổi trang tối ưu và đổi trang vào trước ra trước.',
    fileName: 'cau-2-12.mp3',
    durationSec: 36.9,
  },
  {
    id: 'cau-2-13',
    code: 'Câu 2.13',
    categoryId: 'part2',
    prompt:
      'Trình bày các phương pháp xác định số lượng khung trang tối đa cấp cho mỗi tiến trình và xác định phạm vi cấp phát.',
    fileName: 'cau-2-13.mp3',
    durationSec: 75.4,
  },
  {
    id: 'cau-2-14',
    code: 'Câu 2.14',
    categoryId: 'part2',
    prompt:
      'Trình bày phương pháp kết hợp phân trang với phân đoạn, vẽ sơ đồ và giải thích cơ chế ánh xạ địa chỉ.',
    fileName: 'cau-2-14.mp3',
    durationSec: 59.1,
  },
  {
    id: 'cau-2-15',
    code: 'Câu 2.15',
    categoryId: 'part2',
    prompt: 'Trình bày về tình trạng trì trệ (Thrashing).',
    fileName: 'cau-2-15.mp3',
    durationSec: 51.1,
  },
  {
    id: 'cau-2-16',
    code: 'Câu 2.16',
    categoryId: 'part2',
    prompt: 'Trình bày về kỹ thuật sử dụng đệm trang và ưu điểm.',
    fileName: 'cau-2-16.mp3',
    durationSec: 62.3,
  },
  {
    id: 'cau-2-17',
    code: 'Câu 2.17',
    categoryId: 'part2',
    prompt:
      'Trình bày các cấu trúc dữ liệu dùng cho tổ chức bên trong của thư mục.',
    fileName: 'cau-2-17.mp3',
    durationSec: 55.6,
  },
  {
    id: 'cau-2-18',
    code: 'Câu 2.18',
    categoryId: 'part2',
    prompt:
      'Trình bày cách kiểm soát truy cập file sử dụng mật khẩu và sử dụng danh sách truy cập.',
    fileName: 'cau-2-18.mp3',
    durationSec: 47.5,
  },
  {
    id: 'cau-2-19',
    code: 'Câu 2.19',
    categoryId: 'part2',
    prompt:
      'Trình bày các thao tác cơ bản với file, phân tích rõ một hệ thống file có nhất thiết phải có thao tác mở file hay không.',
    fileName: 'cau-2-19.mp3',
    durationSec: 58.8,
  },
  {
    id: 'cau-2-20',
    code: 'Câu 2.20',
    categoryId: 'part2',
    prompt: 'Trình bày về cấu trúc hệ thống thư mục 1 mức và 2 mức.',
    fileName: 'cau-2-20.mp3',
    durationSec: 33.5,
  },
  {
    id: 'cau-2-21',
    code: 'Câu 2.21',
    categoryId: 'part2',
    prompt:
      'Trình bày về phương pháp cấp không gian file bằng các khối liên tiếp, cho ví dụ ưu nhược điểm.',
    fileName: 'cau-2-21.mp3',
    durationSec: 47,
  },
  {
    id: 'cau-2-22',
    code: 'Câu 2.22',
    categoryId: 'part2',
    prompt: 'Trình bày về các phương pháp quản lý không gian trống trên đĩa.',
    fileName: 'cau-2-22.mp3',
    durationSec: 60.3,
  },

  // Phần 3: Câu 3.1 -> 3.8 (Loại 3 điểm, theo vở ôn tập)
  {
    id: 'cau-3-1',
    code: 'Câu 3.1',
    categoryId: 'part3',
    prompt:
      'Trình bày khái niệm hệ điều hành? Phân tích rõ 2 chức năng của hệ điều hành?',
    fileName: 'cau-3-1.mp3',
    durationSec: 69.9,
  },
  {
    id: 'cau-3-2',
    code: 'Câu 3.2',
    categoryId: 'part3',
    prompt:
      'Dịch vụ của hệ điều hành là gì? Trình bày những dịch vụ mà hệ điều hành cung cấp? Làm rõ về quá trình tải và chạy hệ điều hành khi mới khởi động?',
    fileName: 'cau-3-2.mp3',
    durationSec: 113,
  },
  {
    id: 'cau-3-4',
    code: 'Câu 3.4',
    categoryId: 'part3',
    prompt:
      'Trình bày khái niệm dòng (thread) và mô hình đa dòng? Vấn đề sở hữu tài nguyên của tiến trình và dòng? Phân tích ưu điểm của mô hình đa dòng?',
    fileName: 'cau-3-4.mp3',
    durationSec: 78.5,
  },
  {
    id: 'cau-3-5',
    code: 'Câu 3.5',
    categoryId: 'part3',
    prompt:
      'Phân tích các vấn đề cần quan tâm trong sử dụng và quản lý tiến trình đồng thời đối với 3 dạng tiến trình: tiến trình độc lập có cạnh tranh tài nguyên, tiến trình hợp tác nhờ chia sẻ tài nguyên và tiến trình hợp tác nhờ trao đổi thông điệp?',
    fileName: 'cau-3-5.mp3',
    durationSec: 88.5,
  },
  {
    id: 'cau-3-6',
    code: 'Câu 3.6',
    categoryId: 'part3',
    prompt:
      'Trình bày giải thuật Peterson cho đoạn nguy hiểm? Phân tích ưu, nhược điểm?',
    fileName: 'cau-3-6.mp3',
    durationSec: 138.7,
  },
  {
    id: 'cau-3-7',
    code: 'Câu 3.7',
    categoryId: 'part3',
    prompt:
      'Trình bày phương pháp phát hiện và xử lý bế tắc bằng cách sử dụng đồ thị? Phân tích ưu điểm so với phương pháp ngăn ngừa bế tắc?',
    fileName: 'cau-3-7.mp3',
    durationSec: 130.3,
  },
  {
    id: 'cau-3-8',
    code: 'Câu 3.8',
    categoryId: 'part3',
    prompt:
      'Trình bày kỹ thuật tải trong quá trình thực hiện? Trình bày kỹ thuật liên kết động và thư viện dùng chung? Phân tích rõ ưu điểm mà từng phương pháp đem lại?',
    fileName: 'cau-3-8.mp3',
    durationSec: 84.1,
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
    const diagrams: AudioReviewDiagram[] = OS_AUDIO_DIAGRAMS_BY_ID[seed.id] ?? [];
    const transcript =
      seed.transcript || OS_AUDIO_TRANSCRIPTS_BY_ID[seed.id] || '';
    return {
      id: seed.id,
      code: seed.code,
      categoryId: seed.categoryId,
      prompt: seed.prompt,
      audioUrl: `${AUDIO_BASE_URL}/${seed.fileName}`,
      durationSec: seed.durationSec,
      note: seed.note || '',
      transcript,
      diagrams,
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
      '50 bài ôn tập gồm 21 câu Loại 1 điểm (1.1 – 1.21), 22 câu Loại 2 điểm (2.1 – 2.22) và 7 câu Loại 3 điểm (3.1 – 3.2, 3.4 – 3.8), kèm sơ đồ minh họa và văn bản gợi ý trả lời.',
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
