# quiz_host_tsunn — Hệ thống Web Luyện Tập & Thi Thử Trắc Nghiệm Đa Môn Học

`quiz_host_tsunn` là nền tảng web tự host (self-hosted) phục vụ ôn tập, thi thử trắc nghiệm và quản lý ngân hàng câu hỏi theo từng môn học, chuyển đổi toàn bộ nghiệp vụ xử lý sang **Server Node.js** thay cho các trang HTML tĩnh trước đây.

---

## 1. Hiện trạng kho dữ liệu & Lý do nâng cấp

### 1.1. Cấu trúc dữ liệu hiện có trong `quiz_doc/`

Thư mục `quiz_doc/` hiện đang tổ chức dữ liệu nguồn theo từng thư mục môn học:

- `quiz_doc/Lịch sử Đảng/` — Đã có 5 bộ câu hỏi Markdown chuẩn hóa (`270-cau-lich-su-dang-chuan.md`, `Chương 1_1930 đến 1945_256 câu.md`, `Chương 2_1945 đến 1975_304 câu.md`, `Chương 3_1975 đến nay_140 câu.md`, `lms.md`) cùng 5 file HTML tĩnh tương ứng (`on-tap-*.html`).
- `quiz_doc/Cơ sở an toàn thông tin/` — Thư mục môn học đang chờ bổ sung đề.
- `quiz_doc/Cơ sở dữ liệu/` — Thư mục môn học đang chờ bổ sung đề.
- `quiz_doc/Hệ điều hành Win&Linux/` — Thư mục môn học đang chờ bổ sung đề.
- `quiz_doc/Mật mã học cơ sở/` — Thư mục môn học đang chờ bổ sung đề.

### 1.2. Hạn chế của mô hình HTML tĩnh hiện tại

Các file HTML hiện tại (ví dụ `on-tap-270-cau-lich-su-dang.html`) nhúng toàn bộ mảng `BASE_QUIZ_DATA` (bao gồm cả đáp án `ans` và giải thích `ref`) trực tiếp trong thẻ `<script>` và lưu tiến độ bằng `localStorage` (`ANSWERS_KEY`, `OPTS_KEY`). Cách làm này gặp 4 vấn đề lớn khi mở rộng sang nhiều môn:

1. **Lộ đáp án ở phía Client:** Người dùng mở DevTools có thể xem toàn bộ `ans` và `ref` trước khi nộp bài.
2. **Khó cập nhật & bảo trì:** Mỗi lần sửa một câu hỏi, cập nhật căn cứ hoặc thêm bộ đề mới phải xuất/build lại toàn bộ file HTML.
3. **Không đồng bộ đa thiết bị:** Tiến độ làm bài và thứ tự đảo đáp án chỉ nằm cục bộ trên một trình duyệt (`localStorage`), không lưu được lịch sử nhiều lần thi thử.
4. **Dễ lệch đáp án khi đảo phương án:** Nếu lưu đáp án theo chữ cái hiển thị trên client, việc chỉnh sửa hoặc cập nhật lại bộ đề dễ làm sai lệch dữ liệu đang làm dở.

---

## 2. Kiến trúc đề xuất: Server-driven Node.js & Thin Client

Toàn bộ business logic được tập trung xử lý tại **Server Node.js**; trình duyệt đóng vai trò **Thin Client** chỉ render giao diện và gửi thao tác người dùng.

| Thành phần nghiệp vụ | Server Node.js | Client (Trình duyệt) |
|---|---|---|
| **Parse & lưu ngân hàng đề** | Đọc/validate file `.md` (hoặc `.json`), lưu vào Database | Không lưu trữ toàn bộ ngân hàng đáp án |
| **Tạo phiên làm bài (Session)** | Chọn câu theo chương / random `N` câu, đảo thứ tự câu và hoán vị A/B/C/D theo từng `sessionId` | Chỉ nhận danh sách câu hỏi **đã ẩn `ans` và `ref`** |
| **Chấm điểm & Giải thích** | **Ôn tập (`practice`):** trả kết quả ngay khi chọn câu.<br>**Thi thử (`exam` / `random`):** chỉ chấm và trả `ans` + `ref` sau khi nộp bài hoặc hết giờ | Hiển thị trạng thái đúng/sai, căn cứ và bảng tổng kết |
| **Kiểm soát thời gian** | Lưu `startedAt`, `expiresAt`; từ chối nhận đáp án mới hoặc tự động chốt bài khi quá giờ | Chạy đồng hồ đếm ngược đồng bộ theo `expiresAt` từ server |
| **Tiến độ & Thống kê câu sai** | Lưu lịch sử các lần làm bài và thống kê câu hay sai theo `user_id` hoặc `guest_token` | Lọc câu sai/chưa làm, tìm kiếm, hỗ trợ phím tắt |

---

## 3. Hai luồng cập nhật Quiz theo môn

Hệ thống dùng chung **1 bộ Markdown Parser trên Node.js** để hỗ trợ song song hai cách cập nhật đề:

1. **Đồng bộ từ thư mục `quiz_doc/<Tên môn>/` (Git / Folder Sync):**
   - Mỗi thư mục con trong `quiz_doc/` tự động ánh xạ thành một môn học (`subjects`).
   - Hỗ trợ kích hoạt đồng bộ qua CLI script hoặc nút **Sync `quiz_doc/`** trên trang quản trị.
   - Server tính `content_hash` của từng file `.md` để chỉ cập nhật khi nội dung thay đổi, đồng thời giữ ID câu hỏi ổn định để không làm mất lịch sử/thống kê câu sai của người học.
2. **Upload & Chỉnh sửa trực tiếp trên Web Admin (`/admin`):**
   - Admin chọn môn có sẵn (hoặc tạo môn mới), upload file `.md` / `.json`.
   - Server chạy bước **Preview & Validate** trước khi lưu: kiểm tra thiếu phương án, thiếu đáp án đúng, trùng số câu, lỗi cú pháp.
   - Hỗ trợ chỉnh sửa nhanh từng câu hỏi trực tiếp trên giao diện web (cập nhật đề bài, đáp án đúng, phần căn cứ) mà không cần chỉnh sửa file HTML tĩnh.

---

## 4. Tech Stack đề xuất

| Lớp | Công nghệ đề xuất | Lý do lựa chọn |
|---|---|---|
| **Backend** | **Node.js + TypeScript + Fastify** (hoặc Express) | Gọn nhẹ, hiệu năng cao, type-safe khi xử lý parser và session logic |
| **Database** | **SQLite** (`better-sqlite3` + **Drizzle ORM**) | Tự host đơn giản (1 file `.db`), không cần cài dịch vụ DB riêng, dễ backup và nâng cấp sang PostgreSQL khi cần |
| **Frontend** | **React + Vite + Tailwind CSS** | Tốc độ build nhanh; Node.js serve trực tiếp bundle tĩnh trên cùng 1 port |
| **Render nội dung** | **Markdown (`marked` / `markdown-it`) + KaTeX + Shiki/Highlight.js** | Cần thiết cho các môn kỹ thuật (`Cơ sở dữ liệu`, `Mật mã học cơ sở`, `Hệ điều hành Win&Linux`, `Cơ sở an toàn thông tin`) có công thức toán, câu lệnh SQL, shell script và code block |

---

## 5. Cấu trúc thư mục mục tiêu

```text
quiz_host_tsunn/
├── documents/                  # Tài liệu thiết kế & kế hoạch triển khai
│   ├── README.md
│   └── implementation_plan.md
├── quiz_doc/                   # Kho đề gốc phân theo thư mục Môn học
│   ├── Cơ sở an toàn thông tin/
│   ├── Cơ sở dữ liệu/
│   ├── Hệ điều hành Win&Linux/
│   ├── Lịch sử Đảng/
│   └── Mật mã học cơ sở/
├── server/                     # Node.js + TypeScript Backend & Static Host
│   ├── src/
│   │   ├── db/                 # Schema SQLite, connection & migrations
│   │   ├── parser/             # Markdown quiz parser & validator
│   │   ├── services/           # Sync, Session, Shuffle, Grading, Stats
│   │   ├── routes/             # Public APIs & Admin APIs
│   │   └── index.ts
│   └── package.json
├── web/                        # Frontend React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/         # QuizCard, MarkdownRenderer (KaTeX + Code), Timer...
│   │   ├── pages/              # Home, QuizSession, ResultReview, WrongBank, Admin
│   │   └── api/
│   └── package.json
└── package.json                # Workspace scripts (dev, build, start, sync)
```

---

## 6. Thiết kế Database cốt lõi (8 bảng)

1. **`subjects`**: `id`, `slug`, `name`, `description`, `sort_order`, `created_at`
2. **`quizzes`**: `id`, `subject_id`, `slug`, `title`, `source_path`, `content_hash`, `exam_question_count`, `time_limit_sec`, `updated_at`
3. **`chapters`**: `id`, `quiz_id`, `chapter_index`, `title`
4. **`questions`**: `id`, `quiz_id`, `chapter_id`, `num`, `question_type` (`single` | `multiple`), `stem_md`, `options_json` (mỗi option có `id` ổn định + `text_md`), `correct_option_ids_json`, `ref_md`, `content_hash`, `is_active`
5. **`users`**: `id`, `username`, `password_hash`, `role` (`admin` | `student`), `guest_token`, `created_at`
6. **`quiz_sessions`**: `id`, `user_id`, `quiz_id`, `mode` (`practice` | `exam` | `random`), `question_order_json`, `option_orders_json`, `started_at`, `expires_at`, `submitted_at`, `score`, `total_questions`
7. **`session_answers`**: `session_id`, `question_id`, `selected_option_ids_json`, `is_correct`, `answered_at`
8. **`user_question_stats`**: `user_id`, `question_id`, `attempts`, `wrong_count`, `last_is_correct`, `updated_at`

---

## 7. Danh sách REST API chính

### Public / Student APIs
- `GET /api/subjects` — Danh sách môn học kèm số bộ đề và tổng số câu hỏi.
- `GET /api/subjects/:slug/quizzes` — Danh sách bộ đề của môn và tóm tắt tiến độ người dùng.
- `POST /api/sessions` — Khởi tạo phiên làm bài (`quizId`, `chapterIds`/`all`, `mode`, `limit`, `shuffleOptions`, `timeLimitSec`).
- `GET /api/sessions/:id` — Lấy đề của phiên (trả thứ tự câu + thứ tự đáp án đã hoán vị; ẩn `correct_option_ids` và `ref_md` nếu là thi thử chưa nộp).
- `POST /api/sessions/:id/answer` — Ghi nhận lựa chọn; nếu `mode === "practice"` thì chấm và trả về đáp án đúng + căn cứ ngay.
- `POST /api/sessions/:id/submit` — Chốt phiên làm bài, chấm điểm toàn bộ trên server, cập nhật `user_question_stats` và trả chi tiết từng câu.
- `GET /api/subjects/:slug/wrong-questions` — Lấy danh sách các câu người dùng từng làm sai để ôn tập lại.

### Admin APIs (`/api/admin/*`, yêu cầu xác thực Admin)
- `POST /api/admin/sync` — Quét và đồng bộ toàn bộ thư mục `quiz_doc/` vào SQLite.
- `POST /api/admin/quizzes/preview` — Upload file `.md` để parse thử, trả danh sách câu hỏi và cảnh báo/lỗi định dạng.
- `POST /api/admin/quizzes/publish` — Lưu bộ đề đã validate vào môn học tương ứng.
- `PATCH /api/admin/questions/:id` — Chỉnh sửa nhanh nội dung câu hỏi, đáp án đúng hoặc căn cứ trên web.

---

## 8. Quy ước chuẩn file Markdown câu hỏi

Parser hỗ trợ trực tiếp định dạng đang dùng trong `quiz_doc/Lịch sử Đảng/` và mở rộng cho các môn kỹ thuật:

```markdown
---
title: Tên bộ đề (tùy chọn, mặc định lấy theo H1)
exam_question_count: 40
time_limit_minutes: 45
---

# Tiêu đề bộ đề

## Chương 1: Tên chương (tùy chọn)

### Câu 1

Nội dung câu hỏi (hỗ trợ Markdown, code block và công thức $LaTeX$).

- A. Phương án A
- **B. Phương án B (được in đậm để đánh dấu đáp án đúng)**
- C. Phương án C
- D. Phương án D

> **Đáp án đúng:** **B.** Phương án B
> *Căn cứ:* Tài liệu / trang tham chiếu hoặc giải thích chi tiết.
```

> **Lưu ý tương thích:** Parser đồng thời nhận diện biến thể `### Câu 1 (#1)` và `> **Đáp án chính xác:**` đang có trong `lms.md`, cũng như các file không chia `## Chương` (xem như 1 phần mặc định).

---

## 9. Tài liệu liên quan

- [Kế hoạch triển khai chi tiết (implementation_plan.md)](./implementation_plan.md)
- [Hướng dẫn Build, Chạy Local & Deploy Tunnel ngrok (build_and_deploy_guide.md)](./build_and_deploy_guide.md)
