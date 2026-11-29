# Kế hoạch triển khai Web Quiz Server-driven (`quiz_host_tsunn`)

Tài liệu này lập kế hoạch chi tiết để xây dựng hệ thống web làm quiz đa môn học xử lý toàn bộ nghiệp vụ phía Server Node.js, tận dụng và mở rộng từ kho đề Markdown hiện có trong `quiz_doc/`.

---

## Tổng quan lộ trình

| Giai đoạn | Trọng tâm | Kết quả đầu ra |
|---|---|---|
| **Phase 1** | Khởi tạo cấu trúc repo & Database Schema | Monorepo `server/` + `web/`, SQLite + Drizzle ORM với 8 bảng cốt lõi |
| **Phase 2** | Markdown Parser & Engine đồng bộ `quiz_doc/` | Parser đọc chuẩn 100% file `.md` hiện có + validator + cơ chế sync theo `content_hash` |
| **Phase 3** | Core Backend API & Session/Grading Engine | API tạo phiên, đảo câu/đáp án trên server, bảo mật ẩn đáp án, tính giờ & chấm điểm |
| **Phase 4** | Frontend Web App (React + Vite + Tailwind) | Giao diện chọn môn, 3 chế độ làm bài, render Markdown/KaTeX/Code, xem lại câu sai |
| **Phase 5** | Admin Upload/Preview, Sửa câu hỏi & Đóng gói | Trang `/admin` upload `.md`, preview lỗi, sửa nhanh câu hỏi, chạy 1 port hợp nhất |

---

## Phase 1: Khởi tạo cấu trúc dự án & Database Schema

### Mục tiêu
Thiết lập nền tảng Node.js + TypeScript + SQLite gọn nhẹ, sẵn sàng chạy phát triển và lưu trữ dữ liệu bền vững thay thế cho `localStorage`.

### Công việc chi tiết
1. **Khởi tạo workspace:**
   - Cấu hình `package.json` gốc với scripts điều phối `dev`, `build`, `start`, `sync`.
   - Khởi tạo `server/` với TypeScript, Fastify (hoặc Express), `zod` để validate payload/env, `tsx` cho môi trường dev.
   - Khởi tạo `web/` với React + Vite + Tailwind CSS.
2. **Thiết lập SQLite & Drizzle ORM:**
   - Cấu hình `better-sqlite3` (bật `WAL` mode để đọc/ghi đồng thời ổn định) và `drizzle-kit` quản lý migration.
   - Cài đặt 8 bảng dữ liệu:
     - `subjects`, `quizzes`, `chapters`, `questions`
     - `users`, `quiz_sessions`, `session_answers`, `user_question_stats`
   - Thiết kế `options_json` trong `questions` theo dạng mảng `{ id: string, origKey: "A"|"B"|"C"|"D", textMd: string }[]` để đảm bảo mỗi phương án có ID ổn định độc lập với vị trí hiển thị sau khi đảo.
3. **Cơ chế định danh người dùng nhẹ (Guest + Account):**
   - Tự động cấp `guest_token` (HTTP-only cookie hoặc header token lưu DB bảng `users`) để người học vào làm bài được ngay mà vẫn lưu tiến độ trên server.
   - Hỗ trợ tài khoản `admin` (đăng nhập bằng mật khẩu hash + JWT/session cookie) cho trang quản trị, sẵn sàng mở rộng đăng nhập `student` để đồng bộ giữa nhiều thiết bị.

### Tiêu chí hoàn thành (DoD)
- Chạy migrate tạo thành công file SQLite `.db` với đầy đủ khóa ngoại và index.
- Server khởi động thành công, có endpoint `GET /api/health` trả trạng thái DB.

---

## Phase 2: Xây dựng Markdown Parser & Engine đồng bộ `quiz_doc/`

### Mục tiêu
Chuyển đổi toàn bộ file `.md` hiện có trong `quiz_doc/Lịch sử Đảng/` thành dữ liệu cấu trúc chuẩn, đồng thời xử lý tốt lỗi định dạng khi người dùng thêm môn/bộ đề mới.

### Công việc chi tiết
1. **Xây dựng bộ Parser Markdown (`server/src/parser/`):**
   - Parse YAML frontmatter (tùy chọn) và tiêu đề `# ...` làm tên bộ đề.
   - Nhận diện phân cấp chương/phần (`## Phần ...`, `## Chương ...`); nếu file không có heading chương thì gán vào phần mặc định.
   - Tách từng block câu hỏi bắt đầu bằng `### Câu <số>` hoặc `### Câu <số> (#<gid>)`.
   - Hỗ trợ đề bài nhiều dòng, có chứa code block (`` ```sql ``, `` ```bash ``), bảng Markdown hoặc công thức LaTeX (`$...$`, `$$...$$`).
   - Parse các lựa chọn `- A. ...`, `- B. ...`, `- C. ...`, `- D. ...` (kể cả khi đáp án đúng được bôi đậm `- **B. ...**`).
   - Parse đáp án đúng từ dòng `> **Đáp án đúng:** ...` hoặc `> **Đáp án chính xác:** ...` và đối chiếu chéo với phương án được bôi đậm (nếu có).
   - Parse phần giải thích/tham chiếu từ `> *Căn cứ:* ...` (hoặc dòng giải thích bổ sung).
2. **Bộ Validator kiểm tra chất lượng đề:**
   - Kiểm tra các lỗi thường gặp: câu thiếu lựa chọn, trùng key A/B/C/D, chưa xác định được đáp án đúng, mâu thuẫn giữa đáp án in đậm và dòng `Đáp án đúng`, hoặc trùng số câu trong cùng một chương.
   - Phân loại mức độ `error` (chặn publish nếu thiếu đáp án đúng) và `warning` (nhắc kiểm tra nếu thiếu căn cứ).
3. **Engine đồng bộ `quiz_doc/` (`syncService`):**
   - Quét các thư mục cấp 1 trong `quiz_doc/` để tự động tạo/cập nhật `subjects`.
   - Tính `content_hash` (SHA-256) của từng file `.md`; bỏ qua nếu file không thay đổi.
   - Khi file thay đổi: cập nhật nội dung câu hỏi dựa trên khóa tự nhiên (`quiz_id` + `num` / hash đề bài) để giữ tối đa lịch sử `user_question_stats`, đánh dấu `is_active = false` cho câu bị xóa thay vì xóa cứng gây lỗi khóa ngoại.
   - Chạy thử nghiệm sync toàn bộ 5 file `.md` trong `quiz_doc/Lịch sử Đảng/` (`270-cau-lich-su-dang-chuan.md`, `Chương 1...`, `Chương 2...`, `Chương 3...`, `lms.md`).

### Tiêu chí hoàn thành (DoD)
- Script `npm run sync` parse và nạp thành công 100% số câu hỏi từ 5 file `.md` hiện có trong `quiz_doc/Lịch sử Đảng/` vào SQLite mà không mất dữ liệu hay sai đáp án.
- Unit test bao phủ các biến thể định dạng (`270-cau`, `Chương 1-3`, `lms.md`, câu có code block/LaTeX, câu lỗi thiếu đáp án).

---

## Phase 3: Core Backend API & Server-side Session/Grading Engine

### Mục tiêu
Đưa 100% logic nghiệp vụ làm bài, đảo đáp án, tính giờ và chấm điểm lên Server Node.js, đảm bảo không rò rỉ đáp án trước khi nộp bài.

### Công việc chi tiết
1. **API Danh mục Môn & Bộ đề:**
   - `GET /api/subjects`: danh sách môn, số bộ đề, tổng câu hỏi, tiến độ tổng quan của user hiện tại.
   - `GET /api/subjects/:slug/quizzes`: danh sách bộ đề, danh sách `chapters` kèm số câu từng chương.
2. **Session Engine (`POST /api/sessions` & `GET /api/sessions/:id`):**
   - Nhận cấu hình: `quizId`, `chapterIds` (hoặc `all`), `mode` (`practice` | `exam` | `random`), `limit` (ví dụ 40 câu), `shuffleQuestions`, `shuffleOptions`, `timeLimitSec`.
   - Hỗ trợ chế độ đặc biệt **"Ôn lại câu sai"** (`mode: "wrong_review"` theo môn hoặc theo bộ đề) lấy từ `user_question_stats`.
   - Tạo hoán vị câu hỏi (`question_order_json`) và hoán vị option IDs (`option_orders_json`) lưu xuống bảng `quiz_sessions`.
   - API `GET /api/sessions/:id` dựng danh sách câu theo đúng thứ tự hoán vị với nhãn hiển thị `A, B, C, D` mới, **loại bỏ hoàn toàn** `correct_option_ids_json` và `ref_md` khi `mode !== "practice"` và `submitted_at === null` (trong `practice`, chỉ trả đáp án/căn cứ cho các câu user đã chọn).
3. **Answer & Grading Engine (`POST /api/sessions/:id/answer` & `POST /api/sessions/:id/submit`):**
   - Kiểm tra quyền sở hữu session (`user_id`) và thời gian hợp lệ (`now <= expires_at`, cho phép sai số mạng ~5 giây).
   - Lưu lựa chọn bằng `optionId` (không phụ thuộc chữ cái A/B/C/D).
   - Ở chế độ `practice`: chấm ngay câu vừa chọn, cập nhật `user_question_stats`, trả về `{ isCorrect, correctOptionIds, refMd }`.
   - Ở chế độ `exam` / `random`: khi gọi `submit` (hoặc khi hết giờ), server chấm toàn bộ câu trong `question_order_json`, tính điểm thang 10 và số câu đúng/sai/bỏ trống, cập nhật `user_question_stats`, trả full kết quả + giải thích.
   - Đảm bảo idempotent khi bấm nộp bài nhiều lần (nếu đã `submitted_at` thì trả lại kết quả đã lưu).

### Tiêu chí hoàn thành (DoD)
- Kiểm tra response JSON của `GET /api/sessions/:id` khi chưa nộp bài thi thử: tuyệt đối không chứa thông tin đáp án đúng.
- Đảo đáp án nhiều lần vẫn chấm đúng 100% nhờ ánh xạ qua `optionId`.
- Unit/integration test xác nhận đúng luồng: tạo đề → làm bài → quá giờ / nộp bài → chấm điểm → cập nhật thống kê câu sai.

---

## Phase 4: Frontend Web App (React + Vite + Tailwind CSS)

### Mục tiêu
Xây dựng giao diện học tập mượt mà, giữ đầy đủ tiện ích đã có ở bản HTML tĩnh nhưng trực quan, đa môn và hỗ trợ nội dung kỹ thuật.

### Công việc chi tiết
1. **Trang chủ & Trang Môn học (`/`, `/subjects/:slug`):**
   - Hiển thị lưới các môn học theo `quiz_doc/` kèm thanh tiến độ và số câu hay sai.
   - Trong mỗi môn, chọn bộ đề để cấu hình phiên làm bài: chọn chương, chọn chế độ (`Ôn tập`, `Thi thử`, `Random N câu`, `Ôn câu sai`), bật/tắt đảo câu, đảo đáp án, đặt thời gian thi.
2. **Giao diện làm bài (`/sessions/:id`):**
   - Top bar cố định: tiến độ đã làm, đồng hồ đếm ngược (khi thi thử), bộ lọc nhanh (`Tất cả`, `Chưa làm`, `Đã làm`, `Câu sai` sau khi chấm), thanh tìm kiếm theo từ khóa/số câu.
   - Bảng điều hướng số câu (Question Palette) bên cạnh hoặc drawer trên mobile để nhảy nhanh tới bất kỳ câu nào.
   - Component `MarkdownRenderer`: render Markdown + bảng biểu + **KaTeX** (công thức toán cho môn *Mật mã học cơ sở*) + **Code Highlighting** (cho môn *Cơ sở dữ liệu*, *Hệ điều hành Win&Linux*, *An toàn thông tin*).
   - Hỗ trợ phím tắt (`1-4` hoặc `A-D` chọn đáp án, `←`/`→` chuyển câu) và phân trang hoặc cuộn mượt cho bộ đề lớn (250–300+ câu).
3. **Trang kết quả & Lịch sử (`/sessions/:id/result`, `/history`):**
   - Thống kê điểm số, tỷ lệ đúng theo từng chương để biết chương nào đang yếu.
   - Nút **Làm lại các câu sai** tạo ngay phiên luyện tập mới từ các câu vừa sai.

### Tiêu chí hoàn thành (DoD)
- Làm bài trơn tru trên cả desktop và mobile; reload trang không mất đáp án đang chọn (vì đã lưu từng câu lên server).
- Render chuẩn tiếng Việt, bảng Markdown, công thức LaTeX `$...$` và block code SQL/Bash.

---

## Phase 5: Trang quản trị Admin, Upload/Preview đề & Đóng gói triển khai

### Mục tiêu
Cho phép cập nhật quiz theo môn trực tiếp trên web mà không cần thao tác kỹ thuật phức tạp, đồng thời đóng gói thành một ứng dụng Node.js duy nhất dễ chạy và dễ deploy.

### Công việc chi tiết
1. **Giao diện Admin (`/admin`):**
   - Đăng nhập Admin (bảo vệ bởi JWT/Session + middleware kiểm tra `role === "admin"`).
   - **Quản lý Môn học:** tạo mới, đổi tên, sắp xếp thứ tự hiển thị môn học.
   - **Upload & Preview đề `.md`:** kéo-thả file `.md` vào môn đã chọn → gọi `/api/admin/quizzes/preview` → hiển thị danh sách câu parse được cùng các cảnh báo/lỗi cụ thể từng câu → bấm **Publish** để lưu vào DB.
   - **Trình sửa nhanh câu hỏi:** cho phép tìm một câu hỏi bất kỳ và sửa lại đề bài, đáp án đúng hoặc căn cứ trực tiếp trên web.
   - **Đồng bộ `quiz_doc/`:** nút kích hoạt `/api/admin/sync` hiển thị log chi tiết (bao nhiêu bộ đề mới, bao nhiêu câu cập nhật).
2. **Đóng gói chạy 1 Port duy nhất:**
   - Cấu hình build frontend (`web/dist`) và để server Node.js (`server/`) phục vụ static files + fallback SPA routing cho mọi route không bắt đầu bằng `/api/*`.
   - Bổ sung `Dockerfile` + `docker-compose.yml` (mount volume cho SQLite `.db` và thư mục `quiz_doc/`) để dễ dàng triển khai lên VPS hoặc chạy local bằng 1 lệnh `npm start`.

### Tiêu chí hoàn thành (DoD)
- Admin có thể tạo môn mới (ví dụ *Cơ sở dữ liệu*), upload một file `.md` mẫu có công thức/code SQL, xem preview không lỗi và xuất bản ra trang chủ làm bài ngay lập tức.
- Build production chạy toàn bộ Frontend + Backend + SQLite trên 1 port duy nhất, restart server không mất dữ liệu hay lịch sử làm bài.

---

## Rủi ro kỹ thuật & Phương án xử lý

| Rủi ro | Ảnh hưởng | Cách phòng tránh |
|---|---|---|
| Định dạng file `.md` mới không đồng nhất giữa các môn | Parser bỏ sót câu hoặc nhận sai đáp án | Dùng bộ Validator chi tiết ở màn hình Preview + bắt buộc đối chiếu chéo dấu in đậm và dòng `Đáp án đúng` |
| Sửa file `.md` làm thay đổi thứ tự câu hỏi | Lệch thống kê câu sai cũ trong `user_question_stats` | So khớp câu hỏi theo `content_hash` của đề bài trước khi fallback theo số thứ tự câu; giữ lịch sử session cũ độc lập |
| Đề thi có câu chứa ký tự `$` bình thường (tiền tệ, biến shell `$PATH`) | KaTeX hiểu nhầm là công thức toán | Chỉ bật KaTeX cho cú pháp chuẩn và bỏ qua/thoát ký tự trong inline code `` `$PATH` `` |
| Mất tiến độ khi đang thi thử mà rớt mạng | Người dùng mất đáp án vừa chọn | Debounce/lưu từng câu qua `POST /api/sessions/:id/answer` ngay khi click, có hàng đợi retry nhẹ ở client nếu mạng chập chờn |
