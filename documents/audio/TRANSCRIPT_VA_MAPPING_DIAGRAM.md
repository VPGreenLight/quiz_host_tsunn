# Đối chiếu Transcript 45 Audio Tự luận Hệ điều hành & Mapping 9 Diagram

- **Mục tiêu:** Chuyển toàn bộ 45 file audio trong [he-dieu-hanh-audio/](../../web/public/quiz-assets/he-dieu-hanh-audio/) sang dạng văn bản (transcript), kiểm tra khớp đề trong [audioReviewService.ts](../../server/src/services/audioReviewService.ts) / [MAPPING_CAU_HOI.md](./MAPPING_CAU_HOI.md), và đối chiếu để xác định **chính xác** từng ảnh trong [he-dieu-hanh-diagram/](../../web/public/quiz-assets/he-dieu-hanh-diagram/) minh họa cho câu audio nào.
- **Kết luận cốt lõi:** Tên file `Hình 1.16`, `Hình 1.18`, `Hình 2.4`, `Hình 2.5`, `Hình 2.14`, `Hình 2.21` là **số thứ tự hình theo slide/giáo trình**, **không trùng với số thứ tự câu hỏi** (chỉ riêng cụm `Hình 2.3` vô tình trùng số với `Câu 2.3`). Cả **9/9 diagram** đều khớp **100%** với câu audio tương ứng bên dưới khi đối chiếu trực tiếp với lời đọc trong file `.mp3`.

---

## 1. Bảng đối chiếu tổng hợp: 9 Diagram → Câu Audio khớp nhất

| STT | File Diagram (`he-dieu-hanh-diagram/`) | Nội dung thực tế trên hình | Câu dễ bị nhầm theo tên file | **Câu Audio KHỚP NHẤT** | File `.mp3` lẻ & Mốc trong file Tổng hợp | Bằng chứng từ lời nói trong Audio Transcript | Độ tin cậy |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| 1 | [hinh-1-16-anh-xa-phan-chuong.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-1-16-anh-xa-phan-chuong.png) | **Cơ chế ánh xạ địa chỉ (Phân chương bộ nhớ)**: `CPU` → `Đ/c logic` → `<` (`Thanh ghi giới hạn`: `No` → `Lỗi truy cập bộ nhớ`, `Yes` → `+ Thanh ghi cơ sở` → `Đ/c vật lý` → `Bộ nhớ`) | `Câu 1.16` *(Phân đoạn bộ nhớ)* | **Câu 1.15** | [cau-1-15.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/cau-1-15.mp3)<br>`tong-hop-2` (`12:56–13:47`) | Audio đọc đúng từng khối trên sơ đồ: *"CPU dành hai thanh ghi: thanh ghi cơ sở chứa địa chỉ bắt đầu của tiến trình, thanh ghi giới hạn chứa độ dài chương. Địa chỉ lô gic được so sánh với nội dung của thanh ghi giới hạn: nếu lớn hơn, lỗi truy cập; nếu bé hơn, được đưa tới bộ cộng với thanh ghi cơ sở để thành địa chỉ vật lý."* (Còn `Câu 1.16` nói về khái niệm & ưu/nhược điểm phân đoạn.) | **Chắc chắn (100%)** |
| 2 | [hinh-1-18-anh-xa-phan-doan.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-1-18-anh-xa-phan-doan.png) | **Cơ chế ánh xạ địa chỉ (Phân đoạn bộ nhớ)**: `CPU` → `[S \| O]` → `S` tra `Bảng đoạn (Giới hạn \| Cơ sở)`, `O < Giới hạn` (`Sai` → `Lỗi đ/c`, `Đúng` → `+ Cơ sở` → `BN VL`) | `Câu 1.18` *(Ưu điểm file & đặt tên file)* | **Câu 1.17** | [cau-1-17.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/cau-1-17.mp3)<br>`tong-hop-2` (`~14:30–15:27`) | Audio mô tả khớp đến từng ký hiệu `s, o`: *"Sử dụng bảng đoạn... chứa 1, địa chỉ cơ sở... 2, địa chỉ giới hạn... Địa chỉ logic gồm hai thành phần s, o... Phần s... tìm tới ô thứ s trong bảng đoạn... So sánh độ dịch o với thành phần giới hạn... Nếu o bé hơn giới hạn... cộng với địa chỉ cơ sở để tạo ra địa chỉ vật lý."* (Còn `Câu 1.18` là đặt tên file.) | **Chắc chắn (100%)** |
| 3 | [hinh-2-3-cau-truc-nguyen-khoi.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-2-3-cau-truc-nguyen-khoi.png) | **Cấu trúc nguyên khối của Hệ điều hành** (`CĐ ng. dùng: Trình UD` / `CĐ đặc quyền: HĐH`) | Không nhầm | **Câu 2.3** *(cùng cặp 2.3–2.4)* | [cau-2-3-va-2-4.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/cau-2-3-va-2-4.mp3)<br>`tong-hop-2` (`~21:49–22:40`) | Audio trình bày cấu trúc nguyên khối: toàn bộ chương trình & dữ liệu HĐH dùng chung không gian nhớ, chạy dưới chế độ đặc quyền bên dưới trình ứng dụng. | **Chắc chắn (100%)** |
| 4 | [hinh-2-3-cau-truc-phan-lop.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-2-3-cau-truc-phan-lop.png) | **Cấu trúc phân lớp của Hệ điều hành** (7 tầng chồng lên nhau: `Trình ứng dụng` → `Hệ thống file` → `Liên lạc giữa các tiến trình` → `Quản lý vào ra` → `Quản lý bộ nhớ` → `Quản lý tiến trình` → `Phần cứng`) | Không nhầm | **Câu 2.3** *(cùng cặp 2.3–2.4; hỗ trợ đối chiếu ở Câu 2.4)* | [cau-2-3-va-2-4.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/cau-2-3-va-2-4.mp3)<br>`tong-hop-2` (`~21:49–22:40`) | Audio mô tả: các thành phần chia thành các lớp chồng lên nhau, mỗi lớp chỉ liên lạc với lớp ngay trên/dưới và chỉ dùng dịch vụ lớp ngay bên dưới. | **Chắc chắn (100%)** |
| 5 | [hinh-2-3-cau-truc-vi-phan.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-2-3-cau-truc-vi-phan.png) | **Cấu trúc vi phân của Hệ điều hành** (`Vi phân` dưới đường phân cách, mũi tên nét đứt nối lên 4 `Trình UD`) | Không nhầm *(chỉ khác tên gọi "vi nhân" vs "vi phân")* | **Câu 2.4** *(cùng cặp 2.3–2.4)* | [cau-2-3-va-2-4.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/cau-2-3-va-2-4.mp3)<br>`tong-hop-2` (`~21:49–22:40`) | Khớp chi tiết đặc trưng: đề chữ trên web ghi *"cấu trúc vi nhân"*, nhưng **giọng đọc trong audio đọc đúng tên `"cấu trúc vi phân"`** trùng với tên ảnh diagram! | **Chắc chắn (100%)** |
| 6 | [hinh-2-4-don-va-da-chuong-trinh.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-2-4-don-va-da-chuong-trinh.png) | **Ví dụ minh họa: Đơn chương trình & Đa chương trình** (`Đơn CT`: Chạy/Chờ; `Đa CT`: `CT A, B, C` & `Toàn hệ thống`) | `Câu 2.4` *(Cấu trúc vi nhân)* | **Câu 2.5** *(có thể tham khảo thêm ở Câu 1.3)* | [cau-2-5.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/cau-2-5.mp3)<br>`tong-hop-2` (`~22:40–23:22`) | Audio Câu 2.5 yêu cầu *"Lấy ví dụ minh họa để phân tích hiệu suất sử dụng CPU của HĐH đa chương trình cao hơn đơn chương trình"*, thậm chí **đọc lướt chữ `"Ví dụ minh họa."` rồi chuyển thẳng sang `"Nhận xét: thời gian chờ đợi của CPU trong chế độ đa chương trình giảm đáng kể..."`** — do phần ví dụ nằm ở sơ đồ này! Trong khi `cau-1-3.mp3` không có ví dụ đơn CT vs đa CT. | **Chắc chắn (100%)** |
| 7 | [hinh-2-5-5-trang-thai-tien-trinh.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-2-5-5-trang-thai-tien-trinh.png) | **Sơ đồ chuyển đổi 5 trạng thái của tiến trình** (`Mới khởi tạo`, `Sẵn sàng`, `Chạy`, `Chờ đợi`, `Kết thúc` & 6 mũi tên) | `Câu 2.5` *(HĐH đa chương trình)* | **Chuyên đề 1 — 5 trạng thái tiến trình** | [chuyen-de-5-trang-thai.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/chuyen-de-5-trang-thai.mp3)<br>`tong-hop-2` (`23:23–24:24`) | Audio yêu cầu trực tiếp **"Vẽ sơ đồ và giải thích việc chuyển đổi giữa 5 trạng thái này"**, đọc đúng cả 5 trạng thái và 6 cung chuyển trên ảnh (`Mới→Sẵn sàng`, `Sẵn sàng→Chạy (điều độ CPU)`, `Chạy→Sẵn sàng (ngắt)`, `Chạy→Chờ đợi (vào/ra hoặc chờ SK)`, `Chờ đợi→Sẵn sàng`, `Chạy→Kết thúc`). | **Chắc chắn (100%)** |
| 8 | [hinh-2-14-phan-doan-va-phan-trang.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-2-14-phan-doan-va-phan-trang.png) | **Thuật toán ánh xạ địa chỉ (Kết hợp phân đoạn & phân trang)**: `[s \| d]` → `Bảng đoạn (Độ dài đoạn \| Cơ sở bảng trang)` → tách `d` thành `[p \| o]` → `Bảng trang cho đoạn (f)` → `[f* \| d']` → `Bộ nhớ` | `Câu 2.14` *(Lý do & 5 bước đổi trang)* | **Câu 2.17** | [cau-2-17.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/cau-2-17.mp3)<br>`tong-hop-1` (`~09:25–10:20`) | Audio Câu 2.17 yêu cầu trực tiếp **"vẽ sơ đồ và giải thích cơ chế ánh xạ địa chỉ"**, thậm chí trong `cau-2-17.mp3` có **khoảng lặng ~5 giây** ngay sau phần nguyên lý trước khi giải thích ánh xạ! *(Lưu ý ký hiệu: hình vẽ tách `(s, d)` rồi `d → (p, o)`, kết hợp `f* \| d'`; còn audio gọi gọn là bộ ba `(s, p, o)` — tương đương nhau.)* Còn `Câu 2.14` là lý do & các bước đổi trang. | **Chắc chắn (100%)** |
| 9 | [hinh-2-21-cap-phat-file-lien-tiep.png](../../web/public/quiz-assets/he-dieu-hanh-diagram/hinh-2-21-cap-phat-file-lien-tiep.png) | **Ví dụ: Cấp phát không gian file bằng các khối liên tiếp** (Đĩa 24 khối `0..23`: `File A (1, 2)`, `File B (3, 4, 5)`, `File C (8..12)` và bảng `Thư mục: Tên file \| Bắt đầu \| Độ dài`) | `Câu 2.21` *(Kiểm soát truy cập file: mật khẩu & ACL)* | **Chuyên đề 4 — Cấp phát không gian file bằng các khối liên tiếp** | [chuyen-de-cap-phat-lien-tiep.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/chuyen-de-cap-phat-lien-tiep.mp3)<br>`tong-hop-1` (`15:32–16:22`) | Đề yêu cầu **"cho ví dụ, ưu nhược điểm"**, audio giảng *"vị trí file trên đĩa được xác định bởi vị trí khối đầu tiên và độ dài... Bảng cấp file chỉ cần một khoản mục cho một file, chỉ ra khối bắt đầu và độ dài của file tính bằng khối"* nhưng **bỏ trống phần đọc ví dụ cụ thể** — `Hình 2.21.png` chính là phần ví dụ còn thiếu đó! Còn `Câu 2.21` nói về mật khẩu và ACL. | **Chắc chắn (100%)** |

### Đề xuất gắn sơ đồ lên giao diện Audio Review (`audioReviewService.ts`)

| ID item trong app | Code | Ảnh minh họa đề xuất gắn vào câu đó |
| :--- | :--- | :--- |
| `cau-1-15` | Câu 1.15 | `Hình 1.16.png` |
| `cau-1-17` | Câu 1.17 | `Hình 1.18.png` |
| `cau-2-3` | Câu 2.3 | `Hình 2.3 cấu trúc nguyên khối.png`, `Hình 2.3 cấu trúc phân lớp.png` |
| `cau-2-4` | Câu 2.4 | `Hình 2.3 cấu trúc vi phân.png` *(có thể kèm thêm 2 hình của Câu 2.3 để so sánh)* |
| `cau-2-5` | Câu 2.5 | `Hình 2.4.png` |
| `cau-2-17` | Câu 2.17 | `Hình 2.14.png` |
| `chuyen-de-5-trang-thai` | Chuyên đề 1 | `Hình 2.5.png` |
| `chuyen-de-cap-phat-lien-tiep` | Chuyên đề 4 | `Hình 2.21.png` |

---

## 2. Các điểm đáng lưu ý khác khi rà soát toàn bộ 45 Audio

1. **Quan hệ giữa 43 file lẻ và 2 file tổng hợp dài:**
   - [tong-hop-2-video.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/tong-hop-2-video.mp3) (`24:38`): Ghép liên tục **26 câu đầu** (`Câu 1.1 → 1.20`, `Chuyên đề Bế tắc`, `Câu 2.1 → 2.5`, `Chuyên đề 5 trạng thái`) — chứa **7/9 diagram** (`1.16`, `1.18`, `2.3` x3, `2.4`, `2.5`).
   - [tong-hop-1-video-1206.mp3](../../web/public/quiz-assets/he-dieu-hanh-audio/tong-hop-1-video-1206.mp3) (`17:21`): Ghép liên tục **17 câu sau** (`Câu 2.8 → 2.22`, `Chuyên đề Thư mục 1–2 mức`, `Chuyên đề Cấp phát liên tiếp`, `Chuyên đề Quản lý không gian trống`) — chứa **2/9 diagram còn lại** (`2.14`, `2.21`).
2. **Những sai lệch nhỏ giữa chữ đề bài trên Web (`audioReviewService.ts`) và lời đọc trong Audio:**
   - **Câu 1.8 (`cau-1-8.mp3`):** Prompt ghi *"Trình bày về khái niệm dòng (thread) thực hiện. Thế nào là dòng mức người dùng và mức nhân?"*, nhưng trong **audio bỏ phần định nghĩa khái niệm thread**, chỉ đọc *"Thế nào là dòng (thread) mức người dùng và mức nhân? Nêu ưu nhược điểm."*
   - **Câu 2.3 & 2.4 (`cau-2-3-va-2-4.mp3`):** Audio gộp cả 3 cấu trúc trong 1 bài đọc và gọi tên là **"cấu trúc vi phân"** (khớp tên file ảnh), trong khi văn bản đề ghi *"cấu trúc vi nhân"*.
   - **Câu 2.12 (`cau-2-12.mp3`):** Audio đọc đúng `"loại trừ tương hỗ"`, còn trong `audioReviewService.ts` hiện bị gõ thiếu thành `"trừ tương hỗ"`.
   - **Câu 1.18 (`cau-1-18.mp3`):** Audio có vài lỗi vấp miệng nhỏ (*"hệ điều hành tránh những chi tiết cụ thể đó"*, *"giúp người đọc dễ sử dụng"*, và câu *"trong khi MS-DOS và Linux thì không phân biệt"* — thực tế Linux có phân biệt hoa/thường, Windows/MS-DOS không).
3. **Các câu có nhắc ví dụ số / hình dung trực quan nhưng hiện CHƯA có ảnh trong `diagram/`:**
   - **Câu 1.9** (Round Robin: ví dụ `P1=10, P2=4, P3=2`, chờ `6, 6, 4`, thiếu giá trị `q=2` & biểu đồ Gantt).
   - **Câu 1.12** (FCFS: ví dụ `P1=24, P2=3, P3=3`, chờ `0, 24, 27`, chưa có biểu đồ Gantt).

---

## 3. Transcript chi tiết toàn bộ các câu Audio Tự luận

### Phần 1 — Câu hỏi loại 1 điểm (`Câu 1.1` → `Câu 1.20`)

#### Câu 1.1 — `cau-1-1.mp3` (00:25) · Diagram: Không
Trình bày về giao diện lập trình của hệ điều hành? Để các chương trình có thể sử dụng được những dịch vụ, hệ điều hành cung cấp một giao diện gọi là giao diện lập trình. Giao diện này bao gồm các lời gọi hệ thống (*system call*). Lời gọi hệ thống là dạng lệnh đặc biệt mà chương trình ứng dụng gọi khi cần yêu cầu hệ điều hành thực hiện một công việc gì đó. Lời gọi hệ thống được thực hiện qua những thư viện hàm, gọi là thư viện hệ thống.

#### Câu 1.2 — `cau-1-2.mp3` (00:57) · Diagram: Không
Trình bày kỹ thuật xử lý theo mẻ (lô) và ưu điểm của kỹ thuật này. Hệ thống xử lý theo mẻ có cần hệ điều hành không?
Kỹ thuật xử lý theo mẻ (lô) (*batch processing*): chương trình được phân thành các mẻ gồm những chương trình có yêu cầu giống nhau. Toàn bộ mẻ được nạp vào băng từ và được tải vào máy để thực hiện lần lượt. Để có thể tự động hóa xử lý theo mẻ, một chương trình nhỏ gọi là chương trình giám sát (*monitor*) được giữ thường xuyên trong bộ nhớ. Mỗi khi một chương trình của mẻ kết thúc, chương trình giám sát tự động nạp chương trình tiếp theo của mẻ vào máy và cho phép chương trình này thực hiện.
Ưu điểm: giảm thời gian chuyển đổi giữa hai chương trình trong cùng một mẻ, suy ra hiệu suất sử dụng CPU được cải thiện.
Hệ thống xử lý theo mẻ vẫn cần có hệ điều hành, vì trình giám sát (*monitor*) chính là dạng đơn giản nhất của hệ điều hành được tải và nằm thường trực trong bộ nhớ để quản lý việc thực hiện các chương trình khác.

#### Câu 1.3 — `cau-1-3.mp3` (00:59) · Diagram: Không *(chỉ có lý thuyết; phần ví dụ đơn/đa CT nằm ở Câu 2.5)*
Đa chương trình là gì? Lý do sử dụng đa chương trình trong máy tính? Yêu cầu đối với phần cứng khi sử dụng đa chương trình?
Đa chương trình (*multiprogramming*): hệ thống chứa đồng thời nhiều chương trình trong bộ nhớ. Khi một chương trình phải dừng lại để thực hiện vào ra, hệ điều hành sẽ chuyển CPU sang thực hiện một chương trình khác.
Lý do sử dụng đa chương trình: nếu số chương trình nằm trong bộ nhớ đủ nhiều thì hầu như lúc nào CPU cũng có việc để thực hiện, suy ra giảm thời gian chạy không tải của CPU, suy ra tăng hiệu suất sử dụng CPU.
Yêu cầu đối với phần cứng khi sử dụng đa chương trình: phải có sự hỗ trợ nhất định từ phần cứng, đặc biệt là khả năng vào ra bằng ngắt và cơ chế DMA (*Direct Memory Access*). Nếu không có cơ chế này, CPU sẽ phải trực tiếp điều khiển quá trình vào ra thông tin và dữ liệu.

#### Câu 1.4 — `cau-1-4.mp3` (00:27) · Diagram: Không
Trình bày về các thành phần của hệ thống máy tính và vai trò của hệ điều hành trong đó.
Phần cứng cung cấp các tài nguyên cần thiết cho việc tính toán, xử lý dữ liệu. Phần mềm gồm các chương trình quy định cụ thể việc xử lý. Hệ điều hành là phần mềm đóng vai trò trung gian giữa phần cứng và người sử dụng cùng các chương trình ứng dụng. Nhiệm vụ của hệ điều hành là làm cho việc sử dụng hệ thống máy tính được tiện lợi và hiệu quả.

#### Câu 1.5 — `cau-1-5.mp3` (00:31) · Diagram: Không
Trình bày về hệ điều hành chia sẻ thời gian.
Chia sẻ thời gian có thể coi như đa chương trình cải tiến. CPU lần lượt thực hiện các công việc khác nhau trong những khoảng thời gian ngắn, gọi là lượng tử thời gian. Chuyển đổi giữa các công việc diễn ra với tần số cao và tốc độ CPU lớn, suy ra tất cả người dùng đều có cảm giác máy tính chỉ thực hiện chương trình của mình, suy ra CPU được chia sẻ giữa những người dùng khác nhau, tương tác trực tiếp với hệ thống.

#### Câu 1.6 — `cau-1-6.mp3` (00:39) · Diagram: Không
Trình bày khái niệm tiến trình, chỉ rõ điểm khác nhau giữa tiến trình và chương trình, nêu tên ít nhất bốn thao tác liên quan tới quản lý tiến trình.
Tiến trình là một chương trình đang trong quá trình thực hiện.
So sánh chương trình và tiến trình: Chương trình là thực thể tĩnh, không thay đổi theo thời gian, không sở hữu tài nguyên cụ thể. Tiến trình là thực thể động, được cấp một số tài nguyên để chứa tiến trình, các cổng và các thiết bị vào ra, các file mở, thời gian CPU để thực hiện lệnh.
Các thao tác liên quan tới quản lý tiến trình: tạo mới tiến trình, tạm dừng tiến trình, kết thúc tiến trình, chuyển đổi giữa các tiến trình.

#### Câu 1.7 — `cau-1-7.mp3` (00:43) · Diagram: Không
Trình bày về thao tác tạo mới tiến trình. Tiến trình có thể bị kết thúc trong những trường hợp nào?
Để tạo mới một tiến trình, hệ điều hành thực hiện một số bước: gán số định danh cho tiến trình được tạo mới và tạo một ô trong bảng tiến trình; tạo không gian nhớ cho tiến trình và PCB (*Process Control Block*); khởi tạo PCB, hệ điều hành gán giá trị cho các thành phần của PCB; liên kết PCB của tiến trình vào các danh sách quản lý.
Tiến trình có thể bị kết thúc trong một số trường hợp: bị tiến trình cha kết thúc; do các lỗi; tiến trình yêu cầu nhiều bộ nhớ hơn so với số lượng bộ nhớ hệ thống có thể cung cấp; tiến trình thực hiện lâu hơn thời gian giới hạn; do quản trị hệ thống hoặc hệ điều hành kết thúc.

#### Câu 1.8 — `cau-1-8.mp3` (01:30) · Diagram: Không *(Lưu ý: audio không đọc định nghĩa thread chung)*
Thế nào là dòng (*thread*) mức người dùng và mức nhân? Nêu ưu nhược điểm.
- **Dòng mức người dùng:** do chính ứng dụng tự tạo ra và quản lý, hệ điều hành không biết sự tồn tại; sử dụng thư viện do ngôn ngữ lập trình cung cấp. Hệ điều hành coi tiến trình như một đơn vị duy nhất với một trạng thái duy nhất; việc phân phối CPU được thực hiện cho cả tiến trình.
  - *Ưu điểm:* không đòi hỏi chuyển sang chế độ nhân (tiết kiệm thời gian); trình ứng dụng có thể điều độ theo đặc điểm của riêng mình, không phụ thuộc vào cách điều độ của hệ điều hành; có thể sử dụng trên cả những hệ điều hành không hỗ trợ đa dòng.
  - *Nhược điểm:* khi một dòng gọi lời gọi hệ thống và bị phong tỏa, toàn bộ tiến trình bị phong tỏa (không cho phép tận dụng ưu điểm về tính đáp ứng của mô hình đa dòng); không cho phép tận dụng kiến trúc nhiều CPU.
- **Dòng mức nhân:** được hệ điều hành tạo và quản lý. Hệ điều hành cung cấp giao diện lập trình gồm các lời gọi hệ thống mà trình ứng dụng có thể yêu cầu tạo hoặc xóa dòng.
  - *Ưu điểm:* tăng tính đáp ứng và khả năng thực hiện đồng thời của các luồng trong cùng một tiến trình; trên hệ thống với nhiều CPU, dòng mức nhân có thể được cấp CPU khác nhau để thực hiện song song.
  - *Nhược điểm:* tạo và chuyển dòng đòi hỏi thực hiện trong chế độ nhân, suy ra tốc độ chậm.

#### Câu 1.9 — `cau-1-9.mp3` (01:20) · Diagram: Không *(có ví dụ số Round-Robin chưa kèm Gantt)*
Trình bày về điều độ quay vòng. Cho ví dụ minh họa về tính thời gian chờ đợi trung bình khi điều độ theo kiểu này.
Điều độ quay vòng (*Round-Robin*) là phiên bản sửa đổi của FCFS (*First-Come, First-Served*) được dùng cho các hệ chia sẻ thời gian, có thêm cơ chế phân phối lại bằng cách sử dụng ngắt của đồng hồ.
Hệ thống xác định những khoảng thời gian nhỏ gọi là lượng tử hoặc lát cắt thời gian `t`. Khi CPU được giải phóng, hệ điều hành đặt thời gian của đồng hồ bằng độ dài lượng tử, lấy tiến trình ở đầu hàng đợi và cấp CPU cho nó.
- Tiến trình kết thúc trước khi hết thời gian `t`: trả quyền điều khiển cho hệ điều hành.
- Hết lượng tử thời gian mà tiến trình chưa kết thúc: đồng hồ sinh ngắt, tiến trình đang thực hiện bị dừng lại, quyền điều khiển chuyển cho hàm xử lý ngắt của hệ điều hành, hệ điều hành chuyển tiến trình về cuối hàng đợi, lấy tiến trình ở đầu vào tiếp tục.
Suy ra cải thiện thời gian đáp ứng so với FCFS nhưng thời gian chờ đợi trung bình vẫn dài.
Ví dụ minh họa: tiến trình, độ dài chu kỳ CPU: `P1: 10`, `P2: 4`, `P3: 2`. Thời gian chờ đợi của `P1`, `P2`, `P3` lần lượt là `6, 6, 4`. Thời gian chờ đợi trung bình bằng `(6 + 6 + 4) / 3 = 5,33`.

#### Câu 1.10 — `cau-1-10.mp3` (01:04) · Diagram: Không
Các thông tin nào được lưu trữ trong khối quản lý tiến trình PCB?
1. Số định danh của tiến trình (`PID`), cho phép phân biệt với tiến trình khác và tìm vị trí tương ứng trong bảng tiến trình hoặc các bảng quản lý tài nguyên.
2. Trạng thái tiến trình: lưu trạng thái hiện tại của tiến trình.
3. Nội dung các thanh ghi CPU: thanh ghi con trỏ lệnh trỏ tới lệnh tiếp theo cần thực hiện; thanh ghi con trỏ ngăn xếp trỏ tới đỉnh ngăn xếp hiện thời của tiến trình; thanh ghi điều khiển và thanh ghi trạng thái chứa trạng thái sau khi thực hiện các phép tính logic hoặc số học; các thanh ghi đa năng khác.
4. Thông tin phục vụ điều độ tiến trình: bao gồm mức độ ưu tiên của tiến trình, vị trí trong các hàng đợi.
5. Thông tin về bộ nhớ của tiến trình.
6. Danh sách các tài nguyên khác: các file mở, thiết bị vào ra mà tiến trình sử dụng.
7. Thông tin thống kê phục vụ quản lý: thời gian sử dụng CPU, giới hạn thời gian.

#### Câu 1.11 — `cau-1-11.mp3` (00:57) · Diagram: Không
Trình bày các tiêu chí đánh giá thuật toán điều độ tiến trình.
1. Lượng tiến trình được thực hiện xong: số lượng tiến trình thực hiện xong trong một đơn vị thời gian, đo tính hiệu quả của hệ thống.
2. Hiệu suất sử dụng CPU: cố gắng để CPU càng ít phải nghỉ càng tốt.
3. Thời gian vòng đời trung bình tiến trình: từ lúc có yêu cầu tạo tiến trình đến khi kết thúc.
4. Thời gian chờ đợi: tổng thời gian tiến trình nằm trong trạng thái sẵn sàng và chờ cấp CPU, ảnh hưởng trực tiếp của thuật toán điều độ tiến trình.
5. Thời gian đáp ứng: là tiêu chí hướng tới người dùng và thường được sử dụng trong hệ thống tương tác trực tiếp.
6. Tính dự đoán được: vòng đời, thời gian chờ đợi, thời gian đáp ứng phải ổn định, không phụ thuộc vào tải của hệ thống.
7. Tính công bằng: các tiến trình cùng độ ưu tiên phải được đối xử như nhau.

#### Câu 1.12 — `cau-1-12.mp3` (00:48) · Diagram: Không *(có ví dụ số FCFS chưa kèm Gantt)*
Trình bày về điều độ đến trước phục vụ trước FCFS. Cho ví dụ minh họa về tính thời gian chờ đợi trung bình khi theo điều độ kiểu này.
Tiến trình yêu cầu CPU trước sẽ được cấp trước. Hệ điều hành xếp các tiến trình sẵn sàng vào hàng đợi FIFO. Tiến trình mới được xếp vào cuối hàng đợi.
Đơn giản, đảm bảo tính công bằng. Thời gian chờ đợi trung bình lớn, suy ra ảnh hưởng tới hiệu suất chung của toàn hệ thống. Thường là thuật toán điều độ không phân phối lại.
Ví dụ: tiến trình, độ dài chu kỳ CPU: `P1: 24`, `P2: 3`, `P3: 3`. Thời gian chờ đợi: `P1: 0`, `P2: 24`, `P3: 27`. Thời gian chờ đợi trung bình: `(0 + 24 + 27) / 3 = 17`.

#### Câu 1.13 — `cau-1-13.mp3` (00:34) · Diagram: Không
Thế nào là địa chỉ lô gic, địa chỉ vật lý?
Địa chỉ lô gic: gán cho các lệnh và dữ liệu không phụ thuộc vào vị trí cụ thể tiến trình trong bộ nhớ. Chương trình ứng dụng chỉ nhìn thấy và làm việc với địa chỉ lô gic này. Là địa chỉ tương đối, tức là mỗi phần tử của chương trình được gắn một địa chỉ tương đối đối với một vị trí nào đó.
Địa chỉ vật lý: là địa chỉ chính xác trong bộ nhớ máy tính. Các mạch nhớ sử dụng để truy nhập tới chương trình và dữ liệu.
Địa chỉ lô gic được chuyển thành địa chỉ vật lý nhờ khối ánh xạ địa chỉ.

#### Câu 1.14 — `cau-1-14.mp3` (01:02) · Diagram: Không
Trình bày kỹ thuật phân chương cố định bộ nhớ.
Bộ nhớ được phân thành các chương với số lượng không thay đổi. Có hai phương pháp:
- Số 1: phân chương với kích thước các chương bằng nhau. Đơn giản. Kích thước chương trình lớn hơn kích thước chương suy ra không thể cấp phát, gây phân mảnh trong.
- Số 2: phân chương với kích thước các chương khác nhau. Có hai cách lựa chọn chương nhớ để cấp phát cho tiến trình đang chờ đợi:
  1. Chọn chương có kích thước nhỏ nhất: cần có hàng đợi lệnh cho mỗi chương; cho phép giảm phân mảnh trong, tối ưu cho từng chương, nhưng hệ thống không tối ưu.
  2. Dùng hàng đợi chung cho mọi chương: chương sẵn có nhỏ nhất sẽ được cấp phát. Khi một chương được giải phóng, chọn tiến trình gần đầu hàng đợi nhất và có kích thước phù hợp nhất.
Ưu điểm: đơn giản, ít xử lý.
Nhược điểm: số lượng chương xác định tại thời điểm tạo hệ thống hạn chế số lượng tiến trình hoạt động; kích thước chương thiết lập trước không hiệu quả.

#### Câu 1.15 — `cau-1-15.mp3` (00:53) · **Diagram khớp: `Hình 1.16.png`**
Trình bày cơ chế ánh xạ địa chỉ khi sử dụng kỹ thuật phân chương bộ nhớ.
Vị trí các chương thường không biết trước và có thể thay đổi, suy ra cần có cơ chế biến đổi địa chỉ lô gic thành địa chỉ vật lý. Ngoài ra cần ngăn không cho tiến trình này truy cập trái phép chương nhớ của tiến trình khác. Hai nhiệm vụ này do khối ánh xạ địa chỉ của phần cứng thực hiện.
Khi tiến trình được tải vào bộ nhớ, CPU dành hai thanh ghi: thanh ghi cơ sở chứa địa chỉ bắt đầu của tiến trình, thanh ghi giới hạn chứa độ dài chương.
Địa chỉ lô gic được so sánh với nội dung của thanh ghi giới hạn: nếu lớn hơn, lỗi truy cập; nếu bé hơn, được đưa tới bộ cộng với thanh ghi cơ sở để thành địa chỉ vật lý.
Nếu chương bị di chuyển thì nội dung của thanh ghi cơ sở bị thay đổi, chứa địa chỉ vị trí mới.

#### Câu 1.16 — `cau-1-16.mp3` (00:42) · Diagram: Không *(chú ý không nhầm với `Hình 1.16`)*
Trình bày kỹ thuật phân đoạn bộ nhớ và ưu nhược điểm của phương pháp này.
Chương trình thường được chia thành nhiều phần: dữ liệu, lệnh, ngăn xếp. Phân đoạn bộ nhớ là chia chương trình thành các đoạn theo cấu trúc logic, mỗi đoạn được phân vào một vùng nhớ có kích thước không bằng nhau. Các đoạn tương ứng với không gian địa chỉ riêng, được phân biệt bởi tên, số thứ tự và độ dài của mình. Các vùng nhớ thuộc các đoạn khác nhau có thể nằm ở vị trí khác nhau.
Ưu điểm: tránh hiện tượng phân mảnh trong; dễ sắp xếp bộ nhớ; dễ chia sẻ các đoạn giữa các tiến trình khác nhau; kích thước mỗi đoạn có thể thay đổi mà không ảnh hưởng tới các đoạn khác.
Nhược điểm: có phân mảnh ngoài.

#### Câu 1.17 — `cau-1-17.mp3` (00:57) · **Diagram khớp: `Hình 1.18.png`**
Trình bày về cơ chế ánh xạ địa chỉ khi sử dụng kỹ thuật phân đoạn bộ nhớ.
Sử dụng bảng đoạn cho mỗi tiến trình, mỗi ô tương ứng với một đoạn chứa: 1, địa chỉ cơ sở, vị trí bắt đầu của đoạn trong bộ nhớ; 2, địa chỉ giới hạn, độ dài đoạn, sử dụng để chống truy nhập trái phép ra ngoài đoạn.
Địa chỉ logic gồm hai thành phần `s, o`: `s` là số thứ tự hoặc tên đoạn; `o` là độ dịch trong đoạn.
Phần `s` trong địa chỉ được sử dụng để tìm tới ô thứ `s` trong bảng đoạn, và truy nhập hai giá trị giới hạn và cơ sở chứa trong ô này. So sánh độ dịch `o` với thành phần giới hạn chứa trong ô. Nếu `o` bé hơn giới hạn thì đây là truy cập hợp lệ; ngược lại, `o` lớn hơn giới hạn thì địa chỉ này vượt ra ngoài phạm vi của đoạn, suy ra báo lỗi truy cập. Trong trường hợp truy cập hợp lệ, phần độ dịch `o` được cộng với địa chỉ cơ sở để tạo ra địa chỉ vật lý.

#### Câu 1.18 — `cau-1-18.mp3` (01:37) · Diagram: Không *(chú ý không nhầm với `Hình 1.18`)*
Việc định nghĩa và sử dụng khái niệm file đem lại những ưu điểm gì? Khi đặt tên cho file cần quan tâm tới những quy định gì?
- **Ưu điểm:**
  - Trừu tượng hóa thiết bị nhớ ngoài: giúp người dùng không phải quan tâm chi tiết thiết bị nhớ, hệ điều hành tránh *(đọc nhịu: che giấu)* những chi tiết cụ thể đó.
  - Tổ chức thông tin: file cho phép người dùng tổ chức thông tin một cách có cấu trúc, dễ quản lý và dễ truy cập.
  - Dễ sử dụng: hệ điều hành cung cấp các thao tác cơ bản với file (tạo, xóa, đọc) giúp người dùng *(audio đọc "người đọc")* dễ sử dụng.
  - Linh hoạt: file có thể chứa nhiều thông tin khác nhau và được sử dụng với nhiều mục đích khác nhau.
- **Quy định khi đặt tên file:**
  - Số 1, độ dài tối đa của tên file: MS-DOS giới hạn tên file tối đa 8 ký tự và 3 ký tự phần mở rộng; Windows NTFS dài tới 255 ký tự; Linux tới 256 ký tự.
  - Các ký tự hợp lệ và ký tự cấm: Windows cấm sao (`*`), hỏi chấm (`?`), hai chấm (`:`); MS-DOS cấm dấu cách; audio đọc Linux cấm các ký tự đặc biệt như `!`, `@`, `#`, `$`.
  - Phân biệt chữ hoa, chữ thường: Linux phân biệt chữ hoa và chữ thường *(câu sau audio đọc nhịu thành "trong khi MS-DOS và Linux thì không phân biệt")*.
  - Phần mở rộng của file: khuyến khích hoặc bắt buộc sử dụng phần mở rộng để xác định kiểu thông tin hoặc loại chương trình xử lý file đó.

#### Câu 1.19 — `cau-1-19.mp3` (01:08) · Diagram: Không
Trình bày khái niệm thư mục. Thông tin lưu trong các khoản mục có nhất thiết phải lưu trữ gần nhau không?
Để quản lý các file trên mỗi đĩa logic, thông tin về file được lưu trữ trong hệ thống thư mục (*directory* hay *folder*). Thư mục được tạo từ các khoản mục (*entry*), mỗi khoản mục ứng với một file. Khoản mục chứa các thông tin về file như: tên file, kích thước, vị trí, kiểu file và các thuộc tính khác, hoặc chứa con trỏ tới nơi lưu trữ những thông tin này.
Thông tin trong các khoản mục không nhất thiết phải lưu trữ gần nhau. Tùy hệ điều hành, thông tin về file có thể được lưu theo nhiều cách khác nhau:
- Cách 1: toàn bộ thuộc tính của file lưu ngay trong thư mục, bản thân file chỉ chứa dữ liệu. MS-DOS dùng cách này. Nhược điểm: kích thước mỗi khoản mục và cả thư mục rất lớn.
- Cách số 2: một phần thuộc tính lưu cùng với dữ liệu của file, thư mục chỉ lưu thông tin tối thiểu cần thiết để tìm vị trí file trên đĩa. Hệ thống file `EXT2` và `EXT3` của Linux dùng cách này. Ưu điểm: kích thước thư mục giảm, toàn bộ hoặc phần lớn thư mục có thể được đọc vào bộ nhớ để tăng tốc độ xử lý.

#### Câu 1.20 — `cau-1-20.mp3` (00:47) · Diagram: Không
Hệ điều hành có cần biết và hỗ trợ các kiểu cấu trúc file hay không? Vì sao?
Đa số hệ điều hành không hỗ trợ quản lý kiểu cấu trúc file, cấu trúc file do chương trình ứng dụng và người dùng tự quản lý. Unix, DOS, Windows là các hệ điều hành như vậy. File được xem là tập hợp các byte.
Việc hỗ trợ cấu trúc file ở mức hệ điều hành có hai nhược điểm:
- Thứ nhất, làm tăng kích thước hệ điều hành: hỗ trợ bao nhiêu kiểu cấu trúc file thì phải thêm bấy nhiêu đoạn chương trình để thao tác với các kiểu dữ liệu đó.
- Thứ hai, làm giảm tính mềm dẻo của hệ điều hành: chương trình chỉ được dùng các file có cấu trúc do hệ điều hành định sẵn, việc tạo file có cấu trúc khác bị ngăn cản. Ví dụ: file văn bản đã mã hóa giống file nhị phân, có thể bị nhầm là file chương trình và bị ngăn đọc để giải mã.

---

### Phần 2 — Câu hỏi loại 2 điểm (`Câu 2.1` → `Câu 2.22`)

#### Câu 2.1 — `cau-2-1.mp3` (01:55) · Diagram: Không
Trình bày ngắn gọn về các thành phần cơ bản của hệ điều hành.
1. **Quản lý tiến trình:** Tiến trình là các chương trình đang trong quá trình thực hiện. Đảm nhiệm: tạo và xóa tiến trình, lưu thông tin về tiến trình; tạm treo và khôi phục tiến trình; lập lịch cho CPU; đồng bộ hóa tiến trình; giải quyết bế tắc; tạo cơ chế liên lạc giữa các tiến trình.
2. **Quản lý bộ nhớ:** Quản lý bộ nhớ trong (RAM) và đảm nhiệm: cấp phát và thu hồi bộ nhớ cho tiến trình; tạo bộ nhớ ảo và ánh xạ địa chỉ ảo sang địa chỉ thực; ngăn truy cập bộ nhớ không hợp lệ; theo dõi vùng nhớ đã cấp và vùng còn trống.
3. **Quản lý vào ra:** Che giấu chi tiết thiết bị với người dùng, bao gồm: các *driver* điều khiển thiết bị cụ thể; giao diện mức cao phía trên *driver*; module quản lý vùng đệm và bộ nhớ *cache*.
4. **Quản lý file và thư mục:** Dùng khái niệm file để người dùng không phải quan tâm thiết bị lưu trữ vật lý. Đảm nhiệm: tạo và xóa file, thư mục; đọc và ghi file; ánh xạ file và thư mục lên bộ nhớ ngoài.
5. **Hỗ trợ mạng và xử lý phân tán:** Quản lý thiết bị mạng, hỗ trợ các giao thức truyền thông, quản lý việc truyền thông và chuẩn bị tải *(nguyên văn âm nói)*.
6. **Giao diện với người dùng:** Còn gọi là bộ dịch lệnh hoặc vỏ. Có thể là dòng lệnh như `cmd.exe` của Windows hay `Bash` của Linux, hoặc đồ họa GUI.
7. **Chương trình tiện ích và ứng dụng:** Thành phần không bắt buộc, giúp người dùng sử dụng hệ thống dễ dàng và hiệu quả hơn.

#### Câu 2.2 — `cau-2-2.mp3` (00:49) · Diagram: Không
Trình bày về nhân của hệ điều hành. Thế nào là chế độ nhân và chế độ người dùng?
Nhân (*kernel*) là phần cốt lõi, thực hiện các chức năng cơ bản nhất, quan trọng nhất của hệ điều hành và thường xuyên được giữ trong bộ nhớ. Hệ điều hành gồm nhiều thành phần, chỉ tải những thành phần quan trọng không thể thiếu được vào bộ nhớ, gọi là nhân.
Chế độ nhân (*kernel mode*), còn gọi là chế độ đặc quyền hay chế độ hệ thống. Nhân của hệ điều hành chạy ở chế độ này. Chương trình ở chế độ này có đầy đủ quyền truy cập và điều khiển phần cứng (ví dụ thay đổi nội dung của mọi thanh ghi CPU hoặc ghi vào bộ nhớ vật lý).
Chế độ người dùng (*user mode*), còn gọi là chế độ bình thường. Các chương trình khác như trình ứng dụng chạy ở chế độ này. Quyền truy cập và điều khiển phần cứng bị hạn chế rất nhiều.

#### Câu 2.3 & Câu 2.4 — `cau-2-3-va-2-4.mp3` (00:54, dùng chung 1 audio) · **Diagram khớp: `Hình 2.3 cấu trúc nguyên khối.png`, `Hình 2.3 cấu trúc phân lớp.png`, `Hình 2.3 cấu trúc vi phân.png`**
Trình bày về cấu trúc nguyên khối, cấu trúc phân lớp, cấu trúc vi phân. Phân tích so sánh ưu nhược điểm.
- **Cấu trúc nguyên khối:** toàn bộ chương trình và dữ liệu của hệ điều hành có chung một không gian nhớ. Hệ điều hành trở thành một tập hợp các thủ tục hay các chương trình con. Ưu điểm: nhanh. Nhược điểm: không an toàn, không mềm dẻo.
- **Cấu trúc vi phân** *(audio gọi đúng "vi phân" thay cho "vi nhân")*: nhân chỉ chứa các chức năng quan trọng nhất. Các chức năng còn lại được đặt vào trong các module riêng, chạy trong chế độ đặc quyền hoặc chế độ người dùng. Ưu điểm: mềm dẻo, an toàn. Nhược điểm: tốc độ chậm hơn so với cấu trúc nguyên khối.
- **Cấu trúc phân lớp:** các thành phần được chia thành các lớp nằm chồng lên nhau. Mỗi lớp chỉ có thể liên lạc với lớp nằm ngay kề bên trên và kề bên dưới. Mỗi lớp chỉ có thể sử dụng dịch vụ do lớp nằm ngay bên dưới cung cấp. Ưu điểm: dễ sử dụng, dễ sửa lỗi. Nhược điểm: tốc độ chậm hơn so với cấu trúc nguyên khối.

#### Câu 2.5 — `cau-2-5.mp3` (00:45) · **Diagram khớp: `Hình 2.4.png`** *(chú ý không nhầm với `Hình 2.5`)*
Trình bày về hệ điều hành đa chương trình. Lấy ví dụ minh họa để phân tích hiệu suất sử dụng CPU của hệ điều hành đa chương trình cao hơn so với hệ điều hành đơn chương trình.
Đa chương trình: hệ thống chứa đồng thời nhiều chương trình trong bộ nhớ. Khi một chương trình phải dừng lại để thực hiện vào ra, hệ điều hành sẽ chuyển CPU sang thực hiện một chương trình khác. Suy ra giảm thời gian chạy không tải của CPU, suy ra tăng hiệu suất sử dụng CPU.
**Ví dụ minh họa.** *(Audio chỉ đọc tiêu đề mục ví dụ rồi chuyển ngay sang nhận xét vì ví dụ nằm ở hình vẽ `Hình 2.4.png`.)*
Nhận xét: thời gian chờ đợi của CPU trong chế độ đa chương trình giảm đáng kể so với trong trường hợp đơn chương trình. Hệ điều hành phức tạp hơn rất nhiều so với hệ điều hành đơn chương trình. Đòi hỏi hỗ trợ từ phần cứng, đặc biệt khả năng vào ra bằng ngắt và DMA (*Direct Memory Access*).

#### Câu 2.8 — `cau-2-8.mp3` (01:09) · Diagram: Không
Điều độ tiến trình là gì? Điều độ dòng có khác điều độ tiến trình không? Trình bày về điều độ có phân phối lại và không phân phối lại.
Điều độ tiến trình hay lập lịch là quyết định tiến trình nào được sử dụng tài nguyên phần cứng khi nào, trong thời gian bao lâu. Tập trung vào vấn đề điều độ đối với CPU, suy ra quyết định thứ tự và thời gian sử dụng CPU.
Điều độ tiến trình và điều độ dòng: hệ thống trước kia, tiến trình là đơn vị thực hiện chính, suy ra điều độ thực hiện với tiến trình. Hệ thống hỗ trợ dòng: dòng mức nhân là đơn vị hệ điều hành cấp CPU, suy ra sử dụng thuật ngữ điều độ tiến trình rộng rãi và được hiểu tương đương với điều độ dòng.
- **Điều độ có phân phối lại:** hệ điều hành có thể sử dụng cơ chế ngắt để thu hồi CPU của một tiến trình đang trong trạng thái chạy.
- **Điều độ không phân phối lại:** tiến trình đang ở trạng thái chạy sẽ được sử dụng CPU cho đến khi xảy ra một trong các trường hợp sau: tiến trình kết thúc; tiến trình phải chuyển sang trạng thái chờ đợi do thực hiện vào ra.

#### Câu 2.9 — `cau-2-9.mp3` (01:45) · Diagram: Không
Trình bày một giải pháp giúp không xảy ra bế tắc khi sử dụng cờ hiệu cho bài toán triết gia ăn cơm.
- **Giải pháp:** Giới hạn số lượng triết gia được phép ngồi vào bàn tại một thời điểm. Sử dụng thêm một cờ hiệu `table` có giá trị khởi tạo bằng `4`. Mỗi triết gia phải gọi thao tác `wait(table)` trước khi ngồi vào bàn và lấy đũa. Sau khi ăn xong, triết gia đặt hai chiếc đũa xuống bàn và gọi `signal(table)` để giải phóng chỗ.
- **Giải thích:** Do cờ hiệu `table` bằng `4`, suy ra tại một thời điểm chỉ có tối đa 4 triết gia được ngồi vào bàn. Nếu có 4 triết gia ngồi vào bàn, suy ra triết gia thứ 5 phải chờ đợi thao tác `wait(table)`. Nhờ đó, không xảy ra tình trạng 5 triết gia đều giữ một chiếc đũa và chờ chiếc còn lại; luôn có ít nhất một triết gia có cơ hội được lấy cả hai chiếc đũa.
- **Mã giả được đọc:** `semaphore chopstick[5] = {1, 1, 1, 1, 1};`, `semaphore table = 4;`, hàm `void philosopher(int i)` với vòng lặp vô hạn `for(;;)`: `wait(table)`, `wait(chopstick[i])` (lấy đũa bên phải), `wait(chopstick[(i + 1) % 5])` (lấy đũa bên trái), ăn cơm, `signal(chopstick[(i + 1) % 5])`, `signal(chopstick[i])`, `signal(table)`, suy nghĩ; trong `void main()` chạy đồng thời từ `start process philosopher 0` đến `start process philosopher 4`.

#### Câu 2.10 — `cau-2-10.mp3` (01:10) · Diagram: Không
Trình bày về thao tác và quá trình chuyển đổi giữa các tiến trình.
- **Thao tác:** Thông tin về tiến trình hiện thời chứa trong PCB được gọi là ngữ cảnh (*context*) của tiến trình. Việc chuyển đổi giữa tiến trình còn được gọi là chuyển đổi ngữ cảnh. Xảy ra khi có ngắt, tiến trình gọi lời gọi hệ thống.
- **Quá trình chuyển đổi:** Trước khi chuyển sang thực hiện tiến trình khác, ngữ cảnh được lưu vào PCB. Khi được cấp phát CPU thực hiện trở lại, ngữ cảnh được khôi phục từ PCB và các thanh ghi và bảng tương ứng. Có hai trường hợp:
  1. Hệ thống thực hiện ngắt vào ra rồi quay lại thực hiện tiếp tiến trình hiện tại: ngữ cảnh gồm thông tin có thể bị hàm xử lý ngắt thay đổi, bao gồm nội dung thanh ghi và trạng thái CPU.
  2. Sau khi thực hiện ngắt, hệ thống thực hiện tiến trình khác: thay đổi trạng thái tiến trình; cập nhật thông tin thống kê trong PCB; chuyển liên kết PCB của tiến trình vào danh sách tương ứng với trạng thái mới; cập nhật PCB của tiến trình mới được chọn; cập nhật nội dung thanh ghi và trạng thái CPU. Suy ra chuyển đổi tiến trình đòi hỏi thời gian.

#### Câu 2.12 — `cau-2-12.mp3` (01:28) · Diagram: Không
Trình bày về giải pháp sử dụng lệnh máy `Test_and_Set` cho vấn đề loại trừ tương hỗ và đoạn nguy hiểm. Ưu nhược điểm của giải pháp này là gì?
`Test_and_Set` (kiểm tra và xác lập) là lệnh máy đặc biệt được hỗ trợ bởi phần cứng. Hai thao tác kiểm tra và thay đổi giá trị cho một biến, hoặc các thao tác so sánh và hoán đổi giá trị hai biến, được thực hiện trong cùng một lệnh máy, suy ra đảm bảo được thực hiện cùng nhau mà không bị xen vào giữa (thao tác nguyên tử).
- **Logic lệnh:** `bool Test_and_Set(bool &var)` gồm: `bool temp = var; var = true; return temp;`.
- **Áp dụng cho `n` tiến trình (`P1` đến `Pn`):** `const int n; bool lock;`. Trong `void P(int i)` lặp vô hạn `for(;;)`: `while (Test_and_Set(lock));` (lặp đến khi không thỏa mãn), đoạn nguy hiểm, `lock = false;`, phần còn lại của tiến trình. Trong `void main()`: `lock = false;`, chạy đồng thời `start process P1` đến `start process Pn`.
- **Ưu điểm:** sử dụng đơn giản và trực quan; có thể sử dụng để đồng bộ nhiều tiến trình; có thể sử dụng cho trường hợp đa xử lý với nhiều CPU nhưng có chung bộ nhớ.
- **Nhược điểm:** chờ đợi tích cực; có thể gây đói.

#### Câu 2.13 — `cau-2-13.mp3` (00:56) · Diagram: Không
Trình bày kỹ thuật giúp tăng tốc độ truy cập bảng trang và bảng trang nhiều mức.
- **Kỹ thuật tăng tốc độ truy cập bảng trang:**
  - Cách 1: sử dụng tập hợp các thanh ghi làm bảng phân trang. Tốc độ truy cập cao, nhưng số lượng thanh ghi hạn chế, suy ra không sử dụng được với bảng trang lớn.
  - Cách 2: giữ các bảng trang trong bộ nhớ chính, sử dụng thanh ghi cơ sở bảng trang (*Page Table Base Register*) để xác định vị trí bảng trang. Mất thời gian để truy cập bảng, suy ra sử dụng bộ nhớ cache tốc độ cao `TLB`.
- **Bảng trang nhiều mức (*Multi-level Page Table*):** nguyên nhân do không gian địa chỉ logic lớn làm tăng kích thước bảng trang. Giải pháp: tổ chức bảng trang nhiều mức, chia bảng trang thành nhiều phần nhỏ hơn để lưu trữ độc lập trong bộ nhớ. Mỗi khoản mục của bảng mức trên chỉ tới bảng trang khác.

#### Câu 2.14 — `cau-2-14.mp3` (01:06) · Diagram: Không *(chú ý không nhầm với `Hình 2.14`)*
Trình bày lý do phải đổi trang và các bước tiến hành khi đổi trang.
- **Lý do:** Khi xảy ra thiếu trang, hệ điều hành tìm một khung trống trong bộ nhớ, đọc trang thiếu vào khung, và tiến trình sau đó hoạt động bình thường. Do kích thước của các tiến trình có thể lớn hơn kích thước bộ nhớ thực, suy ra xảy ra tình trạng toàn bộ bộ nhớ *(audio đọc nhịu "toàn bộ tiến trình")* đã được cấp phát, hệ điều hành không tìm được khung trống để tải trang mới vào. Có ba giải pháp: (1) kết thúc tiến trình; (2) trao đổi tiến trình ra đĩa và chờ đợi thời điểm thuận lợi hơn; (3) đổi trang.
- **Các bước tiến hành khi đổi trang:**
  - Bước 1: Xác định trang cần nạp trên đĩa.
  - Bước 2: Nếu có khung trống thì chuyển sang bước 4.
  - Bước 3: Lựa chọn một khung để giải phóng theo một thuật toán nào đó. Ghi nội dung khung bị đổi ra đĩa nếu cần. Cập nhật bảng trang và bảng khung.
  - Bước 4: Đọc trang cần nạp vào khung vừa giải phóng. Cập nhật bảng trang và bảng khung.
  - Bước 5: Thực hiện tiếp tiến trình từ điểm bị dừng trước khi đổi trang.

#### Câu 2.15 — `cau-2-15.mp3` (00:37) · Diagram: Không
Trình bày kỹ thuật đổi trang tối ưu và đổi trang vào trước ra trước.
- **Đổi trang tối ưu (`OPT`):** Chọn trang sẽ không được dùng trong khoảng thời gian lâu nhất để đổi. Cho phép giảm tối thiểu sự kiện thiếu trang, và do đó là tối ưu theo tiêu chuẩn này. Hệ điều hành không đoán trước được nhu cầu sử dụng các trang trong tương lai, suy ra không áp dụng trong thực tế, mà chỉ để so sánh với các chiến lược khác.
- **Đổi trang vào trước ra trước (`FIFO`):** Trang nào được nạp vào trước, suy ra bị đổi ra trước, đơn giản nhất. Trang bị trao đổi là trang nằm lâu nhất trong bộ nhớ.

#### Câu 2.16 — `cau-2-16.mp3` (01:15) · Diagram: Không
Trình bày các phương pháp xác định số lượng khung trang tối đa cấp cho mỗi tiến trình và xác định phạm vi cấp phát.
- **Phương pháp xác định số lượng khung trang tối đa:**
  - Trường hợp 1, cấp phát số lượng khung cố định (xác định vào thời điểm tạo mới tiến trình và không thay đổi khi tiến trình tồn tại), gồm 2 cách: (1) cấp phát bằng nhau (dựa vào kích thước bộ nhớ và mức độ đa chương trình mong muốn); (2) cấp phát không bằng nhau (số khung tỷ lệ thuận với kích thước tiến trình, có mức ưu tiên).
  - Trường hợp 2, cấp phát với số lượng khung thay đổi: có thể bị thay đổi trong quá trình thực hiện tùy tình hình thực hiện của tiến trình; dùng bộ nhớ hiệu quả hơn phương pháp cố định nhưng cần theo dõi và xử lý thông tin sử dụng bộ nhớ của tiến trình.
- **Xác định phạm vi cấp phát:** (1) cấp phát toàn thể — cho phép tiến trình đổi trang mới vào bất cứ khung nào không bị khóa, kể cả khung đã cấp cho tiến trình khác; (2) cấp phát cục bộ — trang chỉ được đổi vào khung đang được cấp cho chính tiến trình đó.

#### Câu 2.17 — `cau-2-17.mp3` (00:59) · **Diagram khớp: `Hình 2.14.png`**
Trình bày phương pháp kết hợp phân trang và phân đoạn, vẽ sơ đồ và giải thích cơ chế ánh xạ địa chỉ.
- **Phương pháp kết hợp phân trang và phân đoạn:** Để kết hợp các ưu điểm của phân đoạn với ưu điểm của phân trang, các hệ thống tính toán hiện tại thường kết hợp cả hai phương pháp tổ chức bộ nhớ. Tiến trình bao gồm nhiều đoạn, mỗi đoạn lại được phân trang, suy ra mỗi tiến trình có một bảng phân đoạn riêng và mỗi đoạn lại có một bảng phân trang riêng.
- *[Khoảng lặng không lời ~5 giây — vị trí vẽ sơ đồ]*
- **Giải thích cơ chế ánh xạ địa chỉ:** Để định vị ô nhớ, địa chỉ gồm ba phần: `s, p, o`. `s` là số thứ tự đoạn, cho phép xác định khoản mục ứng với đoạn trong bảng chia đoạn, khoản mục chứa con trỏ tới bảng chia trang cho đoạn đó. `p` là số thứ tự trang, suy ra xác định khung trang tương ứng. `o` là độ dịch, suy ra được cộng vào địa chỉ khung để tính ra địa chỉ vật lý.

#### Câu 2.18 — `cau-2-18.mp3` (00:51) · Diagram: Không
Trình bày về trạng thái trì trệ, *thrashing*.
Là tình trạng đổi trang liên tục do không đủ bộ nhớ, thời gian đổi trang của tiến trình lớn hơn thời gian thực hiện. Xảy ra khi: (1) kích thước bộ nhớ hạn chế; (2) tiến trình đòi hỏi truy cập đồng thời nhiều trang nhớ; (3) hệ thống có mức độ đa chương trình cao.
Khi tiến trình rơi vào tình trạng trì trệ, suy ra tần suất thiếu trang tăng, dùng để phát hiện và giải quyết vấn đề trì trệ: theo dõi và ghi lại tần suất thiếu trang `F`, đặt giới hạn trên và giới hạn dưới cho `F`. `F` vượt giới hạn trên: cấp thêm khung mới cho tiến trình; nếu không tìm được khung thay thế, tiến trình bị treo hoặc bị kết thúc. `F` thấp hơn giới hạn dưới: thu hồi một số khung của tiến trình.

#### Câu 2.19 — `cau-2-19.mp3` (01:02) · Diagram: Không
Trình bày về kỹ thuật sử dụng đệm trang, ưu điểm.
Hệ điều hành dành ra một số khung trống được kết nối thành danh sách liên kết gọi là các trang đệm. Trang bị đổi như bình thường, nhưng nội dung trang này không bị xóa ngay khỏi bộ nhớ. Khung chứa trang được đánh dấu là khung trống và thêm vào cuối danh sách trang đệm. Trang mới sẽ được nạp vào khung đứng đầu trong danh sách trang đệm. Tới một thời điểm thích hợp, hệ thống sẽ ghi nội dung các trang trong danh sách đệm ra đĩa.
- **Ưu điểm:** Cho phép cải tiến tốc độ: dù trang bị đổi có nội dung cần ghi ra đĩa, hệ điều hành vẫn nạp được trang mới vào và việc ghi ra đĩa sẽ lùi lại về sau; thao tác ghi ra đĩa có thể thực hiện đồng thời với nhiều trang trong danh sách trống; trang bị đổi vẫn giữ trong bộ nhớ một thời gian nên nếu có yêu cầu truy cập lại lúc này thì lấy ngay từ danh sách đệm dùng mà không cần nạp lại từ đĩa.

#### Câu 2.20 — `cau-2-20.mp3` (00:56) · Diagram: Không
Trình bày các cấu trúc dữ liệu dùng cho tổ chức bên trong của thư mục.
- **Cách 1, Danh sách:** Tổ chức thư mục dưới dạng danh sách các khoản mục. Tìm kiếm bằng cách duyệt lần lượt danh sách. Thêm file mới phải duyệt cả thư mục kiểm tra tên file đã có chưa rồi thêm vào cuối danh sách hoặc một ô trong bảng. Mở/xóa file tìm chậm, nên có thể *cache* thư mục trong bộ nhớ.
- **Cách 2, Cây nhị phân:** Tăng tốc độ tìm kiếm nhờ cấu trúc dữ liệu hỗ trợ sắp xếp (hệ thống file `NTFS` của Windows NT sử dụng).
- **Cách 3, Bảng băm (*hash table*):** Dùng hàm băm để tính vị trí khoản mục theo tên file; thời gian tìm kiếm nhanh nhưng hàm băm phụ thuộc kích thước bảng, suy ra kích thước bảng cố định.

#### Câu 2.21 — `cau-2-21.mp3` (00:48) · Diagram: Không *(chú ý không nhầm với `Hình 2.21`)*
Trình bày cách kiểm soát truy cập file sử dụng mật khẩu và sử dụng danh sách quản lý truy cập.
- **Sử dụng mật khẩu:** mỗi file có một mật khẩu gắn với một số quyền nào đó. Khi người dùng hoặc chương trình ứng dụng truy cập file sẽ yêu cầu mật khẩu. Nhược điểm: người dùng phải nhớ nhiều mật khẩu; mỗi khi thao tác với tài nguyên lại phải gõ lại mật khẩu.
- **Danh sách quản lý truy cập (`ACL` — *Access Control List*):** mỗi file được gán danh sách đi kèm chứa thông tin định danh người dùng và các quyền người đó được thực hiện với file. `ACL` thường lưu trữ như thuộc tính của file hoặc thư mục, dùng cùng với cơ chế đăng nhập. Các quyền cơ bản: đọc, ghi, thay đổi, xóa, thay đổi chủ file.

#### Câu 2.22 — `cau-2-22.mp3` (00:59) · Diagram: Không
Trình bày các thao tác cơ bản với file, phân tích rõ một hệ thống file có nhất thiết phải có thao tác mở file hay không.
- **9 thao tác cơ bản:** (1) Tạo file (file trống chưa có dữ liệu, dành chỗ trong thư mục); (2) Xóa file (giải phóng không gian dữ liệu và chỗ trong thư mục); (3) Mở file (thực hiện trước khi ghi/đọc, đọc thuộc tính vào bộ nhớ để tăng tốc độ); (4) Đóng file (xóa thông tin file khỏi bảng trong bộ nhớ); (5) Ghi vào file; (6) Đọc file; (7) Định vị; (8) Đọc thuộc tính file; (9) Thay đổi thuộc tính file.
- **Phân tích:** Mở file là thao tác **không mang tính bắt buộc** khi thiết kế hệ thống file của hệ điều hành, nhưng thường được thêm vào do giúp tăng hiệu quả của thao tác vào ra với file.

---

### Phần 3 — 5 Chuyên đề tự luận

#### Chuyên đề 1 — `chuyen-de-5-trang-thai.mp3` (01:16) · **Diagram khớp: `Hình 2.5.png`**
Trình bày về 5 trạng thái của tiến trình. Vẽ sơ đồ và giải thích việc chuyển đổi giữa 5 trạng thái này.
- **5 trạng thái:**
  1. `Mới khởi tạo`: tiến trình đang được tạo ra.
  2. `Sẵn sàng`: tiến trình chờ được cấp CPU để thực hiện lệnh của mình.
  3. `Chạy`: lệnh của tiến trình được CPU thực hiện.
  4. `Chờ đợi`: tiến trình chờ đợi một sự kiện gì đó xảy ra.
  5. `Kết thúc`: tiến trình đã kết thúc thực hiện, nhưng vẫn chưa bị xóa.
- **Giải thích 6 chuyển đổi trạng thái:**
  1. `Mới → Sẵn sàng`: tiến trình vừa được tạo, sau khi được hệ điều hành chấp nhận sẽ được đưa vào hàng đợi.
  2. `Sẵn sàng → Chạy`: bộ điều độ CPU chọn tiến trình để cấp CPU.
  3. `Chạy → Sẵn sàng`: tiến trình bị ngắt hoặc hết thời gian sử dụng CPU phải quay lại hàng đợi sẵn sàng.
  4. `Chạy → Chờ đợi`: tiến trình cần thực hiện thao tác vào hoặc ra hoặc phải chờ một sự kiện gì đó nên tạm dừng.
  5. `Chờ đợi → Sẵn sàng`: thao tác vào hoặc ra hoàn thành hoặc sự kiện mà tiến trình chờ đợi đã xảy ra, tiến trình được đưa về sẵn sàng.
  6. `Chạy → Kết thúc`: tiến trình hoàn thành và kết thúc.

#### Chuyên đề 2 — `chuyen-de-be-tac.mp3` (00:57) · Diagram: Không
Thế nào là bế tắc, điều kiện xảy ra bế tắc là gì?
- **Định nghĩa:** tình trạng một nhóm tiến trình có cạnh tranh về tài nguyên hay có hợp tác phải dừng vô hạn do tiến trình phải chờ đợi một sự kiện chỉ có thể sinh ra bởi một tiến trình khác cũng đang trong trạng thái chờ đợi.
- **Điều kiện xảy ra bế tắc** (đồng thời xảy ra 4 điều kiện):
  1. `Loại trừ tương hỗ`: có tài nguyên nguy hiểm tại một thời điểm duy nhất một tiến trình sử dụng.
  2. `Giữ và chờ`: tiến trình giữ tài nguyên trong khi chờ đợi.
  3. `Không có phân phối lại`: tài nguyên do tiến trình giữ không thể phân phối lại cho tiến trình khác, trừ khi tiến trình đang giữ tự nguyện giải phóng tài nguyên.
  4. `Chờ đợi vòng tròn`: tồn tại nhóm tiến trình `P1, P2 ... Pn` sao cho `P1` chờ tài nguyên do `P2` giữ, `P2` chờ của `P3`, ... đến `Pn` chờ tài nguyên do `P1` giữ.

#### Chuyên đề 3 — `chuyen-de-thu-muc-1-2-muc.mp3` (00:34) · Diagram: Không
Trình bày về cấu trúc hệ thống thư mục một mức và hai mức.
- **Thư mục một mức:** đơn giản nhất, chỉ có một thư mục duy nhất và tất cả các file được giữ trong thư mục này. Khó chọn tên cho file, tìm kiếm file khó.
- **Thư mục hai mức:** phân cho mỗi người dùng một thư mục riêng chứa các file của mình. Khi người dùng truy cập file, file sẽ được tìm kiếm trong thư mục ứng với người đó. Suy ra các người dùng khác nhau có thể đặt tên file trùng nhau, cô lập người dùng; nhưng các file mà nhiều người dùng truy cập tới phải chép vào từng thư mục của từng người dùng, suy ra lãng phí.

#### Chuyên đề 4 — `chuyen-de-cap-phat-lien-tiep.mp3` (00:47) · **Diagram khớp: `Hình 2.21.png`**
Trình bày về phương pháp cấp không gian file bằng các khối liên tiếp, cho ví dụ, ưu nhược điểm.
File được cấp phát một khoảng không gian gồm các khối liên tiếp trên đĩa. Vị trí file trên đĩa được xác định bởi vị trí khối đầu tiên và độ dài (số khối mà file đó chiếm). Khi có yêu cầu cấp phát, hệ điều hành sẽ chọn một vùng trống có số lượng khối đủ cấp cho file đó. Bảng cấp file chỉ cần một khoản mục cho một file, chỉ ra khối bắt đầu và độ dài của file tính bằng khối, là cấp phát trước, sử dụng kích thước phần thay đổi.
*(Audio không đọc phần ví dụ minh họa — đối chiếu trực tiếp sang `Hình 2.21.png`.)*
- **Ưu điểm:** cho phép truy cập trực tiếp và tuần tự, đơn giản, tốc độ cao.
- **Nhược điểm:** phải biết trước kích thước file khi tạo, khó tìm chỗ cho file, gây phân mảnh ngoài.

#### Chuyên đề 5 — `chuyen-de-quan-ly-khong-gian-trong.mp3` (01:00) · Diagram: Không
Trình bày về các phương pháp quản lý không gian trống trên đĩa: bảng bit, danh sách kết nối, danh sách vùng trống.
- **Bảng bit:** *vector bit* là mảng một chiều, mỗi ô kích thước 1 bit tương ứng với một khối trên đĩa (`0` = khối trống; `1` = khối đã sử dụng). Dễ tìm một hoặc nhóm các khối liên tiếp; với đĩa kích thước lớn, đọc toàn bộ *vector bit* vào bộ nhớ có thể đòi hỏi khá nhiều không gian nhớ.
- **Danh sách kết nối:** các khối trống liên kết thành danh sách, mỗi khối trống chứa con trỏ chỉ tới khối trống tiếp theo. Địa chỉ khối trống đầu tiên được lưu ở vị trí đặc biệt trên đĩa và được hệ điều hành giữ trong bộ nhớ khi cần làm việc với các file đòi hỏi truy cập lần lượt; khi duyệt danh sách này, hệ điều hành có thể cấp phát ngay các khối ở đầu danh sách.
- **Danh sách vùng trống:** các khối nằm liền nhau thường được cấp phát và giải phóng đồng thời. Lưu vị trí khối trống đầu tiên của vùng các khối trống liên tiếp và số lượng các khối trống nằm liền sau đó vào danh sách riêng.

---

### Phần 4 — Mục lục phân đoạn 2 Audio tổng hợp dài

#### A. `tong-hop-2-video.mp3` (24:38) — Gồm 26 đoạn nối tiếp (Nửa đầu + 7/9 Diagram)

| Mốc thời gian | Câu tương ứng | Chủ đề tóm tắt | Diagram xuất hiện |
| :---: | :--- | :--- | :---: |
| `00:01–00:25` | Câu 1.1 | Giao diện lập trình (*system call*) | — |
| `00:26–01:21` | Câu 1.2 | Xử lý theo mẻ (lô) & *monitor* | — |
| `01:23–02:20` | Câu 1.3 | Đa chương trình, lý do & ngắt/DMA | — |
| `02:21–02:47` | Câu 1.4 | Thành phần hệ thống máy tính & vai trò HĐH | — |
| `02:48–03:18` | Câu 1.5 | HĐH chia sẻ thời gian | — |
| `03:20–03:58` | Câu 1.6 | Khái niệm tiến trình vs chương trình & 4 thao tác | — |
| `03:59–04:42` | Câu 1.7 | Tạo mới tiến trình & trường hợp kết thúc | — |
| `04:42–06:10` | Câu 1.8 | Dòng mức người dùng vs mức nhân (ưu/nhược) | — |
| `06:12–07:31` | Câu 1.9 | Điều độ quay vòng (*Round-Robin*) & ví dụ số | — |
| `07:32–08:35` | Câu 1.10 | Các thông tin lưu trong PCB | — |
| `08:35–09:32` | Câu 1.11 | 7 tiêu chí đánh giá điều độ tiến trình | — |
| `09:34–10:24` | Câu 1.12 | Điều độ FCFS & ví dụ số | — |
| `10:26–11:18` | Chuyên đề 2 | Bế tắc & 4 điều kiện xảy ra bế tắc | — |
| `11:19–11:53` | Câu 1.13 | Địa chỉ logic và địa chỉ vật lý | — |
| `11:53–12:54` | Câu 1.14 | Kỹ thuật phân chương cố định bộ nhớ | — |
| `12:56–13:47` | **Câu 1.15** | Ánh xạ địa chỉ phân chương (Thanh ghi giới hạn & cơ sở) | **`Hình 1.16.png`** |
| `13:48–14:30` | Câu 1.16 | Phân đoạn bộ nhớ & ưu nhược điểm | — |
| `14:30–15:27` | **Câu 1.17** | Ánh xạ địa chỉ phân đoạn (`s, o`, Bảng đoạn) | **`Hình 1.18.png`** |
| `15:28–17:04` | Câu 1.18 | Ưu điểm khái niệm file & quy định đặt tên | — |
| `17:05–18:13` | Câu 1.19 | Khái niệm thư mục & lưu thông tin khoản mục | — |
| `18:13–19:00` | Câu 1.20 | HĐH có cần hỗ trợ cấu trúc file không | — |
| `19:01–20:59` | Câu 2.1 | 7 thành phần cơ bản của HĐH | — |
| `21:01–21:49` | Câu 2.2 | Nhân HĐH, chế độ nhân & chế độ người dùng | — |
| `21:49–22:40` | **Câu 2.3 & 2.4** | Cấu trúc nguyên khối, vi phân, phân lớp & so sánh | **`Hình 2.3` (3 ảnh)** |
| `22:40–23:22` | **Câu 2.5** | Đa chương trình vs đơn chương trình (có đọc mục *"Ví dụ minh họa"*) | **`Hình 2.4.png`** |
| `23:23–24:24` | **Chuyên đề 1** | 5 trạng thái tiến trình & 6 chuyển đổi *(24:24–24:38 im lặng)* | **`Hình 2.5.png`** |

#### B. `tong-hop-1-video-1206.mp3` (17:21) — Gồm 17 đoạn nối tiếp (Nửa sau + 2/9 Diagram)

| Mốc thời gian | Câu tương ứng | Chủ đề tóm tắt | Diagram xuất hiện |
| :---: | :--- | :--- | :---: |
| `00:00–01:15` | Câu 2.8 | Điều độ tiến trình/dòng; có & không phân phối lại | — |
| `01:15–02:50` | Câu 2.9 | Triết gia ăn cơm với semaphore `table = 4` | — |
| `02:50–04:04` | Câu 2.10 | Thao tác & quá trình chuyển đổi ngữ cảnh | — |
| `04:04–05:45` | Câu 2.12 | Lệnh máy `Test_and_Set` cho loại trừ tương hỗ | — |
| `05:45–06:45` | Câu 2.13 | Tăng tốc truy cập bảng trang (`TLB`) & bảng trang nhiều mức | — |
| `06:45–07:42` | Câu 2.14 | Lý do phải đổi trang & 5 bước đổi trang | — |
| `07:42–08:12` | Câu 2.15 | Đổi trang tối ưu (`OPT`) & `FIFO` | — |
| `08:12–09:25` | Câu 2.16 | Số khung trang tối đa & phạm vi cấp phát | — |
| `09:25–10:20` | **Câu 2.17** | Kết hợp phân trang với phân đoạn & cơ chế ánh xạ | **`Hình 2.14.png`** |
| `10:20–11:20` | Câu 2.18 | Trạng thái trì trệ (*Thrashing*) | — |
| `11:20–12:18` | Câu 2.19 | Kỹ thuật sử dụng đệm trang & ưu điểm | — |
| `12:18–13:12` | Câu 2.20 | Cấu trúc dữ liệu bên trong thư mục | — |
| `13:12–13:55` | Câu 2.21 | Kiểm soát truy cập file (Mật khẩu & `ACL`) | — |
| `13:55–14:55` | Câu 2.22 | 9 thao tác cơ bản với file & sự cần thiết của thao tác mở | — |
| `14:55–15:32` | Chuyên đề 3 | Cấu trúc thư mục 1 mức & 2 mức | — |
| `15:32–16:22` | **Chuyên đề 4** | Cấp không gian file bằng các khối liên tiếp | **`Hình 2.21.png`** |
| `16:22–17:21` | Chuyên đề 5 | Quản lý không gian trống trên đĩa | — |

---

### Phần 3 — Câu hỏi loại 3 điểm (`Câu 3.1` → `Câu 3.2`, `Câu 3.4` → `Câu 3.8`, tách từ video vở ôn tập)

#### Câu 3.1 — `cau-3-1.mp3` (01:10) · Diagram: Không
Trình bày khái niệm hệ điều hành. Phân tích rõ hai chức năng của hệ điều hành.
- **Khái niệm:** Hệ điều hành là phần mềm đóng vai trò trung gian giữa người sử dụng và phần cứng máy tính nhằm tạo ra môi trường giúp thực hiện các chương trình một cách thuận tiện, quản lý và đảm bảo cho việc sử dụng phần cứng của máy tính được hiệu quả.
- **Chức năng 1 (Quản lý tài nguyên):** Đảm bảo tài nguyên hệ thống (bộ xử lý, bộ nhớ chính, bộ nhớ ngoài/đĩa, thiết bị vào ra) được sử dụng có ích và hiệu quả; thu nhận và đáp ứng yêu cầu cấp phát tài nguyên, lưu trữ tình trạng và đảm bảo không xâm phạm tài nguyên của chương trình khác.
- **Chức năng 2 (Quản lý việc thực hiện các chương trình):** Tạo ra các máy ảo (máy logic với tài nguyên ảo mô phỏng tài nguyên thực bằng phần mềm, dễ sử dụng hơn và số lượng có thể lớn hơn tài nguyên thực).

#### Câu 3.2 — `cau-3-2.mp3` (01:53) · Diagram: Không
Dịch vụ của hệ điều hành là gì? Trình bày những dịch vụ mà hệ điều hành cung cấp. Làm rõ về quá trình tải và chạy hệ điều hành khi mới khởi động.
- **Dịch vụ của HĐH:** Các chức năng và tiện ích mà hệ điều hành cung cấp cho người dùng và chương trình ứng dụng (truy cập qua giao diện lập trình), gồm 8 nhóm: (1) Tải và chạy chương trình; (2) Giao diện với người dùng (dòng lệnh, đồ họa); (3) Thao tác vào/ra dữ liệu; (4) Làm việc với hệ thống file; (5) Phát hiện và xử lý lỗi phần cứng/phần mềm; (6) Truyền thông; (7) Cấp phát tài nguyên; (8) An ninh và bảo mật.
- **Quá trình tải và chạy HĐH khi khởi động:** (B1) Lưu chương trình tải ở vị trí xác định trên bộ nhớ ngoài → (B2) BIOS đọc và kích hoạt chương trình tải → (B3) Chương trình tải nạp các thành phần cần thiết của HĐH vào bộ nhớ trong → (B4) Chuyển quyền điều khiển cho HĐH.

#### Câu 3.4 — `cau-3-4.mp3` (01:18) · Diagram: Không
Trình bày khái niệm dòng (thread) và mô hình đa dòng, vấn đề sở hữu tài nguyên của tiến trình và dòng, phân tích ưu điểm của mô hình đa dòng.
- **Dòng & đa dòng:** Dòng là một chuỗi lệnh được cấp phát CPU để thực hiện độc lập; mô hình đa dòng cho phép một tiến trình có nhiều dòng thực thi đồng thời.
- **Sở hữu tài nguyên:** Tiến trình sở hữu tài nguyên cơ bản; các dòng trong cùng tiến trình **dùng chung** không gian địa chỉ và các tài nguyên (file mở, thiết bị/cổng I/O), nhưng có **riêng** con trỏ lệnh, thanh ghi (khối quản lý dòng) và ngăn xếp.
- **Ưu điểm:** Tăng hiệu năng/tiết kiệm thời gian, dễ chia sẻ tài nguyên và thông tin, tăng tính đáp ứng, tận dụng đa CPU, thuận lợi tổ chức chương trình.

#### Câu 3.5 — `cau-3-5.mp3` (01:28) · Diagram: Không
Phân tích các vấn đề cần quan tâm trong sử dụng và quản lý tiến trình đồng thời đối với 3 dạng tiến trình:
- **Tiến trình độc lập có cạnh tranh tài nguyên:** Đảm bảo loại trừ tương hỗ (tài nguyên nguy hiểm, đoạn nguy hiểm), tránh bế tắc và tránh đói tài nguyên.
- **Tiến trình hợp tác nhờ chia sẻ tài nguyên:** Trao đổi qua vùng nhớ chung; cần loại trừ tương hỗ, tránh bế tắc/đói, đảm bảo tính nhất quán dữ liệu và tránh điều kiện chạy đua (*race condition*).
- **Tiến trình hợp tác nhờ trao đổi thông điệp:** Trao đổi trực tiếp qua gửi/nhận thông điệp; không yêu cầu loại trừ tương hỗ nhưng vẫn có thể xuất hiện bế tắc và đói.

#### Câu 3.6 — `cau-3-6.mp3` (02:19) · Diagram: Không
Trình bày giải thuật Peterson cho đoạn nguy hiểm. Phân tích ưu nhược điểm.
- **Cấu trúc:** Đồng bộ 2 tiến trình `P0`, `P1` qua hai biến chung `int turn` và `bool flag[2]`. Trước khi vào đoạn nguy hiểm, `Pi` đặt `flag[i] = true; turn = j; while (flag[j] && turn == j);`, ra khỏi đoạn nguy hiểm đặt `flag[i] = false;`.
- **Ưu điểm:** Thỏa mãn điều kiện loại trừ tương hỗ, tiến triển và chờ đợi có giới hạn.
- **Nhược điểm:** Phức tạp trong thực tế và gây chờ đợi tích cực (*busy waiting*), lãng phí CPU.

#### Câu 3.7 — `cau-3-7.mp3` (02:10) · Diagram: Không
Trình bày về phương pháp phát hiện và xử lý bế tắc bằng cách sử dụng đồ thị. Phân tích ưu điểm so với phương pháp ngăn ngừa bế tắc.
- **Phát hiện:** Từ đồ thị cấp phát tài nguyên, loại bỏ nút tài nguyên và gộp cung để tạo đồ thị chờ đợi; phát hiện chu trình trên đồ thị có hướng (chờ đợi vòng tròn).
- **Xử lý:** (1) Kết thúc tất cả tiến trình bế tắc; (2) Kết thúc lần lượt từng tiến trình và chạy lại kiểm tra; (3) Khôi phục về checkpoint trước bế tắc; (4) Thu hồi lần lượt tài nguyên.
- **So với ngăn ngừa:** Không ràng buộc thứ tự yêu cầu tài nguyên, hiệu suất cao hơn, dễ triển khai ở hệ thống phức tạp, xử lý và phục hồi linh hoạt mà không cần lường trước mọi tình huống.

#### Câu 3.8 — `cau-3-8.mp3` (01:24) · Diagram: Không
Trình bày kỹ thuật tải trong quá trình thực hiện? Trình bày kỹ thuật liên kết động và thư viện dùng chung? Phân tích rõ ưu điểm mà từng cái đem lại?
- **Tải trong quá trình thực hiện (Dynamic Loading):** Hàm chưa gọi thì chưa tải vào bộ nhớ; khi có lời gọi mới kiểm tra, nạp, ánh xạ địa chỉ và cập nhật bảng địa chỉ (tiết kiệm bộ nhớ, giảm thời gian khởi động).
- **Liên kết động & thư viện dùng chung:** Không ghép mã thư viện lúc liên kết mà chèn đoạn mã nhỏ (*stub*); lần gọi đầu mới nạp mô-đun và thay địa chỉ thật. Nhiều tiến trình dùng chung một bản mã thư viện duy nhất trong bộ nhớ (tiết kiệm bộ nhớ, dễ cập nhật/bảo trì, tiết kiệm không gian đĩa).
