# Trắc nghiệm Cơ sở dữ liệu (100 câu)

> **Nguồn:** `TN 100 câu.pdf` (14 trang: Phần 1 gồm 70 câu lý thuyết cơ sở dữ liệu, SQL, an toàn dữ liệu và mô hình ER — đã sắp xếp lại đúng mạch `Câu 1`–`Câu 70` do bản PDF bị xáo vị trí khối `21–29`, `20`, `11–19`; Phần 2 gồm 30 câu Đại số quan hệ được đánh số tiếp nối thành `Câu 71`–`Câu 100`).
>
> **Ghi chú biên tập:** Giữ nguyên 100% phương án tô đỏ làm đáp án từ PDF gốc; mọi sai sót kỹ thuật hoặc cú pháp từ đề gốc (như Câu 30, Câu 75, Câu 76) đều được giữ nguyên đáp án theo PDF và ghi chú rõ trong mục *Căn cứ*.

---

## Phần 1: Cơ sở dữ liệu, SQL, An toàn dữ liệu & Mô hình ER

### Câu 1

Dữ liệu là gì?

- A. Chỉ là các con số
- **B. Các sự kiện, thông tin được thu thập và lưu trữ**
- C. Chỉ là các hình ảnh
- D. Chỉ là các văn bản

> **Đáp án đúng:** **B.** Các sự kiện, thông tin được thu thập và lưu trữ
> *Căn cứ:* Dữ liệu (Data) bao gồm mọi sự kiện, con số, văn bản, hình ảnh, âm thanh... được thu thập và lưu trữ để phục vụ xử lý thông tin, không chỉ giới hạn ở riêng con số, hình ảnh hay văn bản.

### Câu 2

Đâu là ví dụ về dữ liệu số?

- A. Nguyễn Văn An
- **B. 25**
- C. Hà Nội
- D. Nam

> **Đáp án đúng:** **B.** 25
> *Căn cứ:* `25` là giá trị dạng số (numeric), còn `"Nguyễn Văn An"`, `"Hà Nội"`, `"Nam"` là dữ liệu dạng chuỗi ký tự / văn bản.

### Câu 3

Đâu là dữ liệu dạng văn bản?

- A. 125
- B. 3,14
- **C. "Học sinh lớp 10A1"**
- D. 2026

> **Đáp án đúng:** **C.** "Học sinh lớp 10A1"
> *Căn cứ:* Chuỗi ký tự `"Học sinh lớp 10A1"` đặt trong dấu ngoặc kép là dữ liệu dạng văn bản (text/string), còn `125`, `3,14` và `2026` là các giá trị số.

### Câu 4

Dữ liệu có thể được thu thập từ nguồn nào?

- A. Chỉ từ sách
- B. Chỉ từ Internet
- C. Chỉ từ máy tính
- **D. Từ nhiều nguồn khác nhau như khảo sát, cảm biến, Internet**

> **Đáp án đúng:** **D.** Từ nhiều nguồn khác nhau như khảo sát, cảm biến, Internet
> *Căn cứ:* Dữ liệu trong thực tế được thu thập từ rất nhiều nguồn đa dạng gồm phiếu khảo sát, thiết bị cảm biến (IoT), Internet, giao dịch hệ thống, tài liệu...

### Câu 5

Cơ sở dữ liệu dùng để làm gì?

- A. Chỉ để chơi trò chơi
- **B. Lưu trữ, quản lý và khai thác dữ liệu**
- C. Chỉ để soạn văn bản
- D. Chỉ để xem phim

> **Đáp án đúng:** **B.** Lưu trữ, quản lý và khai thác dữ liệu
> *Căn cứ:* Cơ sở dữ liệu (Database) là tập hợp dữ liệu có cấu trúc dùng để lưu trữ tập trung, quản lý nhất quán và phục vụ truy xuất, khai thác thông tin.

### Câu 6

Trong một bảng dữ liệu, hàng thường được gọi là gì?

- A. Trường dữ liệu
- **B. Bản ghi**
- C. Cột dữ liệu
- D. Thuộc tính

> **Đáp án đúng:** **B.** Bản ghi
> *Căn cứ:* Trong bảng dữ liệu quan hệ, mỗi hàng (row/tuple) đại diện cho một bộ dữ liệu hoàn chỉnh của một đối tượng và được gọi là bản ghi (Record); mỗi cột là trường/thuộc tính.

### Câu 7

Trong một bảng dữ liệu, cột thường biểu diễn gì?

- **A. Một thuộc tính của đối tượng**
- B. Một bản ghi
- C. Một cơ sở dữ liệu
- D. Một tệp tin

> **Đáp án đúng:** **A.** Một thuộc tính của đối tượng
> *Căn cứ:* Mỗi cột (column/field) trong bảng biểu diễn một thuộc tính (attribute) cụ thể của đối tượng như Họ tên, Ngày sinh, Mã số...

### Câu 8

Dữ liệu bị thiếu, trùng lặp hoặc sai cần được xử lý bằng hoạt động nào?

- A. Data Mining
- **B. Data Cleaning**
- C. Data Visualization
- D. Data Storage

> **Đáp án đúng:** **B.** Data Cleaning
> *Căn cứ:* Data Cleaning (làm sạch dữ liệu) là bước phát hiện và xử lý các giá trị thiếu (missing), dư thừa/trùng lặp (duplicate) hoặc sai định dạng trước khi phân tích.

### Câu 9

Mục đích chính của phân tích dữ liệu là gì?

- A. Làm cho dữ liệu nhiều hơn
- B. Xóa toàn bộ dữ liệu
- **C. Tìm ra thông tin và quy luật có ý nghĩa từ dữ liệu**
- D. Chỉ lưu trữ dữ liệu

> **Đáp án đúng:** **C.** Tìm ra thông tin và quy luật có ý nghĩa từ dữ liệu
> *Căn cứ:* Phân tích dữ liệu (Data Analysis) nhằm biến dữ liệu thô thành thông tin, xu hướng và quy luật có ích để hỗ trợ ra quyết định.

### Câu 10

Big Data thường có đặc điểm nào sau đây?

- A. Chỉ có dữ liệu dạng số
- B. Có kích thước rất nhỏ
- C. Chỉ được lưu trên một máy tính
- **D. Có khối lượng lớn, tốc độ phát sinh cao và đa dạng**

> **Đáp án đúng:** **D.** Có khối lượng lớn, tốc độ phát sinh cao và đa dạng
> *Căn cứ:* Big Data (Dữ liệu lớn) được đặc trưng cơ bản bởi mô hình 3V: Volume (khối lượng lớn), Velocity (tốc độ phát sinh/xử lý cao) và Variety (đa dạng định dạng).

### Câu 11

SQL là viết tắt của cụm từ nào?

- A. Simple Query Language
- **B. Structured Query Language**
- C. System Query Language
- D. Standard Question Language

> **Đáp án đúng:** **B.** Structured Query Language
> *Căn cứ:* SQL là viết tắt của `Structured Query Language` (Ngôn ngữ truy vấn có cấu trúc). (Gốc phần 1 PDF `Câu 11` ở trang 3)

### Câu 12

SQL được sử dụng chủ yếu để làm gì?

- A. Thiết kế hình ảnh
- B. Soạn thảo văn bản
- **C. Tạo lập, truy vấn và quản lý cơ sở dữ liệu**
- D. Lập trình trò chơi

> **Đáp án đúng:** **C.** Tạo lập, truy vấn và quản lý cơ sở dữ liệu
> *Căn cứ:* SQL là ngôn ngữ tiêu chuẩn dùng để định nghĩa cấu trúc bảng (DDL), truy vấn và cập nhật dữ liệu (DML/DQL) cũng như phân quyền quản lý cơ sở dữ liệu quan hệ (DCL).

### Câu 13

Lệnh nào dùng để lấy dữ liệu từ một bảng?

- A. INSERT
- B. UPDATE
- **C. SELECT**
- D. DELETE

> **Đáp án đúng:** **C.** SELECT
> *Căn cứ:* Câu lệnh `SELECT` trong SQL dùng để truy vấn và trích xuất dữ liệu từ một hoặc nhiều bảng.

### Câu 14

Lệnh INSERT dùng để làm gì?

- A. Xóa dữ liệu
- **B. Thêm dữ liệu mới vào bảng**
- C. Sửa dữ liệu
- D. Tìm kiếm dữ liệu

> **Đáp án đúng:** **B.** Thêm dữ liệu mới vào bảng
> *Căn cứ:* `INSERT` (cụ thể `INSERT INTO ... VALUES ...`) dùng để chèn thêm các bản ghi (hàng) mới vào bảng dữ liệu.

### Câu 15

Lệnh UPDATE dùng để làm gì?

- A. Tạo bảng mới
- B. Xóa bảng
- **C. Cập nhật hoặc thay đổi dữ liệu trong bảng**
- D. Thêm một cơ sở dữ liệu mới

> **Đáp án đúng:** **C.** Cập nhật hoặc thay đổi dữ liệu trong bảng
> *Căn cứ:* `UPDATE ... SET ... WHERE ...` dùng để sửa đổi giá trị dữ liệu của các bản ghi đã có sẵn trong bảng.

### Câu 16

Lệnh DELETE dùng để làm gì?

- A. Thêm dữ liệu
- B. Sắp xếp dữ liệu
- **C. Xóa các bản ghi trong bảng**
- D. Tạo khóa chính

> **Đáp án đúng:** **C.** Xóa các bản ghi trong bảng
> *Căn cứ:* `DELETE FROM ... WHERE ...` dùng để xóa một hoặc nhiều bản ghi thỏa mãn điều kiện trong bảng (khác với `DROP TABLE` dùng để xóa cả bảng).

### Câu 17

Từ khóa WHERE trong SQL có tác dụng gì?

- A. Sắp xếp dữ liệu
- **B. Đặt điều kiện để lọc dữ liệu**
- C. Tạo bảng
- D. Xóa cơ sở dữ liệu

> **Đáp án đúng:** **B.** Đặt điều kiện để lọc dữ liệu
> *Căn cứ:* Mệnh đề `WHERE` quy định biểu thức điều kiện để lọc các bản ghi thỏa mãn trong các lệnh `SELECT`, `UPDATE`, `DELETE`.

### Câu 18

Câu lệnh nào dùng để sắp xếp kết quả truy vấn?

- A. GROUP BY
- **B. ORDER BY**
- C. WHERE
- D. HAVING

> **Đáp án đúng:** **B.** ORDER BY
> *Căn cứ:* Mệnh đề `ORDER BY` sắp xếp các dòng kết quả truy vấn theo thứ tự tăng dần (`ASC`) hoặc giảm dần (`DESC`); `GROUP BY` dùng gom nhóm và `HAVING` dùng lọc nhóm.

### Câu 19

Câu lệnh SQL nào dùng để tạo một bảng mới?

- **A. CREATE TABLE**
- B. INSERT TABLE
- C. NEW TABLE
- D. MAKE TABLE

> **Đáp án đúng:** **A.** CREATE TABLE
> *Căn cứ:* `CREATE TABLE <tên_bảng> (...)` là lệnh DDL chuẩn trong SQL để tạo bảng mới kèm danh sách cột, kiểu dữ liệu và ràng buộc.

### Câu 20

Câu lệnh SQL nào dùng để thêm một bản ghi mới vào bảng?

- A. SELECT
- **B. INSERT**
- C. DELETE
- D. UPDATE

> **Đáp án đúng:** **B.** INSERT
> *Căn cứ:* Câu lệnh `INSERT` dùng để thêm bản ghi mới vào bảng; `SELECT` dùng để đọc, `UPDATE` để cập nhật và `DELETE` để xóa. (Gốc PDF `Câu 20` nằm sau `Câu 29` ở trang 3)

### Câu 21

Cơ sở dữ liệu (Database) là gì?

- A. Một phần mềm để vẽ hình
- **B. Tập hợp dữ liệu được tổ chức và lưu trữ để có thể quản lý, khai thác**
- C. Một thiết bị lưu trữ
- D. Một hệ điều hành

> **Đáp án đúng:** **B.** Tập hợp dữ liệu được tổ chức và lưu trữ để có thể quản lý, khai thác
> *Căn cứ:* Cơ sở dữ liệu là tập hợp các dữ liệu có liên quan với nhau, được tổ chức có hệ thống và lưu trữ trên máy tính để nhiều người dùng/ứng dụng quản lý và khai thác. (Gốc PDF `Câu 21` nằm ở trang 2 sau `Câu 10`)

### Câu 22

Mục đích chính của cơ sở dữ liệu là gì?

- A. Chỉ lưu trữ hình ảnh
- B. Chỉ lưu trữ văn bản
- **C. Lưu trữ, quản lý và khai thác dữ liệu một cách có tổ chức**
- D. Chỉ thực hiện các phép tính

> **Đáp án đúng:** **C.** Lưu trữ, quản lý và khai thác dữ liệu một cách có tổ chức
> *Căn cứ:* Cơ sở dữ liệu giúp tổ chức dữ liệu khoa học, giảm dư thừa, đảm bảo tính nhất quán và cho phép truy xuất, cập nhật, khai thác hiệu quả.

### Câu 23

Hệ quản trị cơ sở dữ liệu (DBMS) có chức năng gì?

- A. Thiết kế phần cứng máy tính
- **B. Tạo lập, quản lý và khai thác cơ sở dữ liệu**
- C. Chỉ tạo các trang web
- D. Chỉ xử lý hình ảnh

> **Đáp án đúng:** **B.** Tạo lập, quản lý và khai thác cơ sở dữ liệu
> *Căn cứ:* DBMS (Database Management System — như MySQL, PostgreSQL, SQL Server, Oracle) là hệ thống phần mềm cung cấp môi trường tạo lập, lưu trữ, bảo mật, quản lý và khai thác cơ sở dữ liệu.

### Câu 24

Trong cơ sở dữ liệu quan hệ, dữ liệu thường được tổ chức dưới dạng gì?

- A. Các thư mục
- **B. Các bảng**
- C. Các đoạn văn bản
- D. Các hình ảnh

> **Đáp án đúng:** **B.** Các bảng
> *Căn cứ:* Mô hình cơ sở dữ liệu quan hệ (Relational Database) biểu diễn dữ liệu và mối liên hệ dưới dạng các bảng hai chiều (quan hệ) gồm hàng và cột.

### Câu 25

Trong một bảng, một hàng thường được gọi là gì?

- A. Trường (Field)
- **B. Bản ghi (Record)**
- C. Khóa (Key)
- D. Thuộc tính (Attribute)

> **Đáp án đúng:** **B.** Bản ghi (Record)
> *Căn cứ:* Mỗi hàng trong bảng lưu trọn vẹn thông tin của một thực thể/đối tượng cụ thể và được gọi là một bản ghi (Record) hay bộ (Tuple).

### Câu 26

Trong một bảng, một cột thường biểu diễn gì?

- **A. Một thuộc tính của đối tượng**
- B. Một bản ghi
- C. Một bảng khác
- D. Một cơ sở dữ liệu

> **Đáp án đúng:** **A.** Một thuộc tính của đối tượng
> *Căn cứ:* Mỗi cột (Field/Column) tương ứng với một thuộc tính (Attribute) chung của các đối tượng lưu trong bảng đó.

### Câu 27

Khóa chính (Primary Key) có tác dụng gì?

- A. Lưu hình ảnh trong bảng
- B. Xóa dữ liệu trong bảng
- **C. Xác định duy nhất mỗi bản ghi trong bảng**
- D. Sao chép toàn bộ bảng

> **Đáp án đúng:** **C.** Xác định duy nhất mỗi bản ghi trong bảng
> *Căn cứ:* Khóa chính (Primary Key) chứa giá trị duy nhất và không mang giá trị `NULL`, bảo đảm phân biệt duy nhất từng bản ghi trong bảng.

### Câu 28

SQL là gì?

- A. Một hệ điều hành
- B. Một ngôn ngữ lập trình đồ họa
- **C. Ngôn ngữ dùng để truy vấn và quản lý cơ sở dữ liệu**
- D. Một thiết bị lưu trữ

> **Đáp án đúng:** **C.** Ngôn ngữ dùng để truy vấn và quản lý cơ sở dữ liệu
> *Căn cứ:* SQL (Structured Query Language) là ngôn ngữ chuyên dụng để giao tiếp, truy vấn, thao tác và quản trị các hệ quản trị cơ sở dữ liệu quan hệ.

### Câu 29

Câu lệnh SQL nào dùng để lấy dữ liệu từ bảng?

- A. INSERT
- B. DELETE
- **C. SELECT**
- D. UPDATE

> **Đáp án đúng:** **C.** SELECT
> *Căn cứ:* Trong SQL, `SELECT` là lệnh truy vấn lấy dữ liệu từ bảng (tương ứng phép chiếu và các phép đại số quan hệ).

### Câu 30

Cho bảng `HANG(MA, TEN, MAU)`. Câu lệnh nào lấy các hàng hóa có màu xanh?

- A. `SELECT HANG WHERE MAU = 'xanh';`
- **B. `SELECT FROM HANG WHERE MAU = 'xanh';`**
- C. `GET FROM HANG WHERE MAU = 'xanh';`
- D. `SELECT HANG FROM MAU = 'xanh';`

> **Đáp án đúng:** **B.** `SELECT FROM HANG WHERE MAU = 'xanh';`
> *Căn cứ:* Giữ đáp án B theo PDF gốc (câu lệnh gần đúng nhất về cấu trúc `SELECT ... FROM HANG WHERE MAU = 'xanh';`). Lưu ý lỗi kỹ thuật ở đề gốc: câu lệnh SQL hợp lệ bắt buộc phải có danh sách cột hoặc ký tự `*` ngay sau `SELECT`, tức là `SELECT * FROM HANG WHERE MAU = 'xanh';`.

### Câu 31

An toàn dữ liệu là gì?

- A. Làm cho dữ liệu có kích thước lớn hơn
- **B. Bảo vệ dữ liệu khỏi mất mát, truy cập trái phép hoặc bị thay đổi**
- C. Xóa dữ liệu cũ
- D. Sao chép mọi dữ liệu

> **Đáp án đúng:** **B.** Bảo vệ dữ liệu khỏi mất mát, truy cập trái phép hoặc bị thay đổi
> *Căn cứ:* An toàn dữ liệu là tập hợp biện pháp bảo đảm ba thuộc tính cốt lõi của thông tin: bí mật (tránh truy cập trái phép), toàn vẹn (tránh bị sửa đổi sai lệch) và sẵn sàng (tránh mất mát).

### Câu 32

Mật khẩu mạnh nên có đặc điểm nào?

- A. Chỉ gồm các chữ số
- B. Là ngày sinh của người dùng
- **C. Có độ dài phù hợp, kết hợp chữ, số và ký tự đặc biệt**
- D. Giống tên người dùng

> **Đáp án đúng:** **C.** Có độ dài phù hợp, kết hợp chữ, số và ký tự đặc biệt
> *Căn cứ:* Mật khẩu mạnh cần đủ độ dài (thường từ 8–12 ký tự trở lên), kết hợp chữ hoa, chữ thường, chữ số, ký tự đặc biệt và tránh thông tin dễ đoán như tên đăng nhập hay ngày sinh.

### Câu 33

Sao lưu dữ liệu có tác dụng gì?

- A. Làm dữ liệu nhanh hơn
- **B. Giúp khôi phục dữ liệu khi dữ liệu gốc bị mất hoặc hỏng**
- C. Xóa dữ liệu không cần thiết
- D. Tăng dung lượng RAM

> **Đáp án đúng:** **B.** Giúp khôi phục dữ liệu khi dữ liệu gốc bị mất hoặc hỏng
> *Căn cứ:* Sao lưu (Backup) tạo bản sao dự phòng tách biệt để phục hồi dữ liệu khi xảy ra sự cố hỏng ổ đĩa, xóa nhầm hoặc bị mã độc tống tiền (ransomware).

### Câu 34

Phishing là hình thức gì?

- A. Nén dữ liệu
- B. Sao lưu dữ liệu
- **C. Lừa người dùng cung cấp thông tin nhạy cảm thông qua nội dung giả mạo**
- D. Mã hóa dữ liệu

> **Đáp án đúng:** **C.** Lừa người dùng cung cấp thông tin nhạy cảm thông qua nội dung giả mạo
> *Căn cứ:* Phishing (tấn công giả mạo) là thủ đoạn giả danh tổ chức uy tín qua email, tin nhắn hoặc website giả để đánh cắp mật khẩu, mã OTP hay thông tin tài chính.

### Câu 35

Mã hóa dữ liệu có tác dụng gì?

- A. Làm dữ liệu có kích thước lớn hơn
- **B. Biến dữ liệu thành dạng khó đọc nếu không có khóa hoặc phương thức giải mã phù hợp**
- C. Xóa dữ liệu
- D. Sao chép dữ liệu

> **Đáp án đúng:** **B.** Biến dữ liệu thành dạng khó đọc nếu không có khóa hoặc phương thức giải mã phù hợp
> *Căn cứ:* Mã hóa (Encryption) chuyển bản rõ (plaintext) thành bản mã (ciphertext) nhằm bảo vệ tính bí mật, chỉ những bên có khóa giải mã hợp lệ mới đọc được nội dung gốc.

### Câu 36

Khi nhận được email có liên kết đáng ngờ, nên làm gì?

- A. Nhấp ngay vào liên kết
- B. Chuyển tiếp cho nhiều người
- **C. Kiểm tra nguồn gửi và không nhấp nếu không xác định được độ tin cậy**
- D. Cung cấp mật khẩu để kiểm tra

> **Đáp án đúng:** **C.** Kiểm tra nguồn gửi và không nhấp nếu không xác định được độ tin cậy
> *Căn cứ:* Không nhấp vào đường dẫn lạ chưa xác thực từ email đáng ngờ là nguyên tắc cơ bản để phòng tránh tấn công phishing và lây nhiễm phần mềm độc hại.

### Câu 37

Phần mềm độc hại (Malware) có thể gây ra hậu quả nào?

- A. Làm máy tính luôn chạy nhanh hơn
- B. Tăng độ an toàn của dữ liệu
- **C. Đánh cắp, phá hoại hoặc mã hóa dữ liệu**
- D. Tự động sao lưu dữ liệu

> **Đáp án đúng:** **C.** Đánh cắp, phá hoại hoặc mã hóa dữ liệu
> *Căn cứ:* Malware (virus, worm, trojan, spyware, ransomware...) có thể đánh cắp thông tin nhạy cảm, phá hỏng tệp hệ thống hoặc mã hóa đòi tiền chuộc.

### Câu 38

Vì sao không nên sử dụng cùng một mật khẩu cho nhiều tài khoản?

- A. Vì mật khẩu sẽ ngắn hơn
- **B. Nếu một tài khoản bị lộ mật khẩu, các tài khoản khác có thể bị ảnh hưởng**
- C. Vì máy tính sẽ chạy chậm
- D. Vì không thể đăng nhập Internet

> **Đáp án đúng:** **B.** Nếu một tài khoản bị lộ mật khẩu, các tài khoản khác có thể bị ảnh hưởng
> *Căn cứ:* Dùng chung mật khẩu tạo rủi ro lộ dây chuyền (credential stuffing): khi một dịch vụ bị rò rỉ dữ liệu, kẻ tấn công có thể dùng mật khẩu đó xâm nhập các tài khoản khác.

### Câu 39

Xác thực hai yếu tố (2FA) giúp tăng an toàn bằng cách nào?

- A. Xóa mật khẩu
- B. Tắt kết nối Internet
- **C. Yêu cầu thêm một bước xác minh ngoài mật khẩu**
- D. Cho phép mọi người đăng nhập

> **Đáp án đúng:** **C.** Yêu cầu thêm một bước xác minh ngoài mật khẩu
> *Căn cứ:* Xác thực hai yếu tố (2FA) kết hợp mật khẩu (thứ bạn biết) với một yếu tố độc lập thứ hai (như mã OTP, ứng dụng Authenticator, khóa bảo mật hoặc sinh trắc học), ngăn chặn đăng nhập ngay cả khi lộ mật khẩu.

### Câu 40

Hành động nào sau đây giúp bảo vệ dữ liệu tốt hơn?

- A. Chia sẻ mật khẩu cho bạn bè
- B. Tắt phần mềm bảo mật
- C. Mở mọi tệp đính kèm email
- **D. Sao lưu dữ liệu thường xuyên và cập nhật phần mềm bảo mật**

> **Đáp án đúng:** **D.** Sao lưu dữ liệu thường xuyên và cập nhật phần mềm bảo mật
> *Căn cứ:* Sao lưu định kỳ giúp phục hồi dữ liệu khi có sự cố, còn cập nhật phần mềm bảo mật giúp vá lỗ hổng và ngăn chặn mã độc kịp thời.

### Câu 41

Mô hình dữ liệu là gì?

- A. Một phần mềm diệt virus
- **B. Cách tổ chức và biểu diễn dữ liệu trong cơ sở dữ liệu**
- C. Một thiết bị lưu trữ
- D. Một ngôn ngữ lập trình

> **Đáp án đúng:** **B.** Cách tổ chức và biểu diễn dữ liệu trong cơ sở dữ liệu
> *Căn cứ:* Mô hình dữ liệu (Data Model) là hệ thống khái niệm dùng để mô tả cấu trúc dữ liệu, các mối quan hệ giữa dữ liệu và các ràng buộc trong cơ sở dữ liệu.

### Câu 42

Mô hình dữ liệu quan hệ tổ chức dữ liệu chủ yếu dưới dạng gì?

- A. Các thư mục
- **B. Các bảng**
- C. Các tệp âm thanh
- D. Các hình ảnh

> **Đáp án đúng:** **B.** Các bảng
> *Căn cứ:* Mô hình dữ liệu quan hệ (Relational Data Model) do E. F. Codd đề xuất tổ chức mọi dữ liệu dưới dạng các bảng quan hệ gồm hàng và cột.

### Câu 43

Trong mô hình dữ liệu quan hệ, bảng gồm những thành phần chính nào?

- A. Tệp và thư mục
- **B. Hàng và cột**
- C. Hình ảnh và âm thanh
- D. Biểu đồ và sơ đồ

> **Đáp án đúng:** **B.** Hàng và cột
> *Căn cứ:* Mỗi bảng trong mô hình quan hệ có cấu trúc hai chiều gồm các hàng (bản ghi/bộ) và các cột (trường/thuộc tính).

### Câu 44

Mô hình dữ liệu phân cấp tổ chức dữ liệu theo cấu trúc nào?

- A. Dạng bảng
- **B. Dạng cây với các nút cha và nút con**
- C. Dạng vòng tròn
- D. Dạng danh sách đơn

> **Đáp án đúng:** **B.** Dạng cây với các nút cha và nút con
> *Căn cứ:* Mô hình phân cấp (Hierarchical Model) tổ chức các bản ghi theo cấu trúc cây phân tầng cha–con (quan hệ 1:N từ trên xuống).

### Câu 45

Trong mô hình dữ liệu phân cấp, một nút con thường có quan hệ như thế nào với nút cha?

- A. Một nút con bắt buộc có nhiều nút cha
- **B. Một nút con thường chỉ có một nút cha**
- C. Nút con không liên quan đến nút cha
- D. Nút con luôn là một bảng

> **Đáp án đúng:** **B.** Một nút con thường chỉ có một nút cha
> *Căn cứ:* Theo đặc trưng cấu trúc cây của mô hình phân cấp, một nút cha có thể có nhiều nút con nhưng mỗi nút con chỉ thuộc về duy nhất một nút cha.

### Câu 46

Mô hình dữ liệu mạng khác mô hình phân cấp chủ yếu ở điểm nào?

- A. Không có dữ liệu
- B. Chỉ sử dụng một bảng
- **C. Một bản ghi có thể liên kết với nhiều bản ghi khác theo nhiều hướng**
- D. Chỉ lưu được dữ liệu dạng số

> **Đáp án đúng:** **C.** Một bản ghi có thể liên kết với nhiều bản ghi khác theo nhiều hướng
> *Căn cứ:* Mô hình dữ liệu mạng (Network Model) biểu diễn theo cấu trúc đồ thị có hướng tổng quát: một bản ghi con có thể liên kết với nhiều bản ghi cha (cho phép biểu diễn trực tiếp quan hệ nhiều–nhiều), khác với giới hạn chỉ một cha trong cây phân cấp.

### Câu 47

Mô hình thực thể - liên kết (ER) thường dùng để làm gì?

- A. Tạo mật khẩu
- **B. Mô tả các thực thể, thuộc tính và mối liên kết giữa chúng**
- C. Nén dữ liệu
- D. Sao lưu dữ liệu

> **Đáp án đúng:** **B.** Mô tả các thực thể, thuộc tính và mối liên kết giữa chúng
> *Căn cứ:* Mô hình ER (Entity-Relationship Model) được dùng ở giai đoạn thiết kế mức khái niệm để mô tả các thực thể nghiệp vụ, thuộc tính của chúng và các mối liên kết giữa các thực thể.

### Câu 48

Trong mô hình ER, "SINH VIÊN" có thể được xem là gì?

- **A. Một thực thể**
- B. Một khóa ngoại
- C. Một lệnh SQL
- D. Một hệ quản trị cơ sở dữ liệu

> **Đáp án đúng:** **A.** Một thực thể
> *Căn cứ:* Trong sơ đồ/mô hình ER, đối tượng cần quản lý trong thế giới thực như `SINH VIÊN`, `MÔN HỌC`, `LỚP` là một thực thể (hoặc kiểu thực thể — Entity Type).

### Câu 49

Trong mô hình ER, "Mã sinh viên", "Họ tên", "Ngày sinh" của SINH VIÊN là gì?

- A. Các liên kết
- **B. Các thuộc tính**
- C. Các bảng
- D. Các hệ quản trị cơ sở dữ liệu

> **Đáp án đúng:** **B.** Các thuộc tính
> *Căn cứ:* `"Mã sinh viên"`, `"Họ tên"`, `"Ngày sinh"` là những đặc điểm mô tả cho thực thể `SINH VIÊN` nên gọi là các thuộc tính (Attributes).

### Câu 50

Mô hình dữ liệu nào được sử dụng rất phổ biến trong các hệ quản trị cơ sở dữ liệu hiện nay?

- A. Mô hình phân cấp
- B. Mô hình mạng
- **C. Mô hình quan hệ**
- D. Mô hình tệp văn bản

> **Đáp án đúng:** **C.** Mô hình quan hệ
> *Căn cứ:* Mô hình quan hệ (RDBMS như MySQL, PostgreSQL, Oracle, SQL Server...) là mô hình nền tảng phổ biến nhất nhờ tính chặt chẽ toán học, độc lập dữ liệu cao và hỗ trợ chuẩn SQL.

### Câu 51

Thiết kế cơ sở dữ liệu là gì?

- A. Nhập dữ liệu vào máy tính
- **B. Xác định cách tổ chức, lưu trữ và liên kết dữ liệu trong cơ sở dữ liệu**
- C. Xóa các dữ liệu cũ
- D. Cài đặt hệ điều hành

> **Đáp án đúng:** **B.** Xác định cách tổ chức, lưu trữ và liên kết dữ liệu trong cơ sở dữ liệu
> *Căn cứ:* Thiết kế cơ sở dữ liệu là quá trình xây dựng lược đồ dữ liệu (xác định thực thể, bảng, thuộc tính, khóa và liên kết) đáp ứng yêu cầu lưu trữ và xử lý của hệ thống thông tin.

### Câu 52

Bước đầu tiên khi thiết kế cơ sở dữ liệu thường là gì?

- A. Xóa các bảng
- B. Nhập dữ liệu
- **C. Phân tích yêu cầu và xác định các đối tượng cần quản lý**
- D. Sao lưu cơ sở dữ liệu

> **Đáp án đúng:** **C.** Phân tích yêu cầu và xác định các đối tượng cần quản lý
> *Căn cứ:* Quy trình thiết kế CSDL luôn bắt đầu từ khảo sát, phân tích yêu cầu nghiệp vụ của người dùng và nhận diện các đối tượng/thực thể cần lưu trữ trước khi dựng sơ đồ ER và lược đồ quan hệ.

### Câu 53

Trong thiết kế cơ sở dữ liệu, "SINHVIEN" có thể được xác định là gì?

- **A. Một thực thể**
- B. Một lệnh SQL
- C. Một khóa ngoại
- D. Một phép toán

> **Đáp án đúng:** **A.** Một thực thể
> *Căn cứ:* Khi xác định đối tượng quản lý trong bài toán đào tạo, `SINHVIEN` là một thực thể (sau khi ánh xạ sang mô hình quan hệ sẽ trở thành bảng `SINHVIEN`).

### Câu 54

Thuộc tính của một thực thể dùng để làm gì?

- A. Xóa thực thể
- **B. Mô tả các đặc điểm của thực thể**
- C. Tạo mật khẩu
- D. Sao lưu dữ liệu

> **Đáp án đúng:** **B.** Mô tả các đặc điểm của thực thể
> *Căn cứ:* Mỗi thuộc tính (Attribute) lưu giữ một tính chất/đặc điểm cụ thể dùng để mô tả thực thể (như mã số, tên, đơn giá...).

### Câu 55

Khóa chính (Primary Key) được sử dụng để làm gì?

- A. Sắp xếp các bảng theo thứ tự
- B. Xóa dữ liệu trong bảng
- **C. Xác định duy nhất mỗi bản ghi trong bảng**
- D. Tạo bản sao của bảng

> **Đáp án đúng:** **C.** Xác định duy nhất mỗi bản ghi trong bảng
> *Căn cứ:* Ràng buộc khóa chính (Primary Key) bảo đảm không có hai bản ghi nào trùng nhau ở cột khóa và không nhận giá trị rỗng `NULL`.

### Câu 56

Khóa ngoại (Foreign Key) có tác dụng gì?

- A. Xác định tên của cơ sở dữ liệu
- **B. Tạo liên kết giữa các bảng**
- C. Xóa một bảng
- D. Mã hóa dữ liệu

> **Đáp án đúng:** **B.** Tạo liên kết giữa các bảng
> *Căn cứ:* Khóa ngoại (Foreign Key) là cột hoặc nhóm cột trong một bảng tham chiếu tới khóa chính (hoặc khóa duy nhất) của bảng khác nhằm liên kết dữ liệu và bảo toàn toàn vẹn tham chiếu.

### Câu 57

Chuẩn hóa cơ sở dữ liệu nhằm mục đích gì?

- A. Làm tăng số lượng dữ liệu trùng lặp
- B. Làm bảng có nhiều cột hơn
- **C. Giảm dư thừa dữ liệu và hạn chế các vấn đề khi cập nhật dữ liệu**
- D. Xóa toàn bộ dữ liệu

> **Đáp án đúng:** **C.** Giảm dư thừa dữ liệu và hạn chế các vấn đề khi cập nhật dữ liệu
> *Căn cứ:* Chuẩn hóa (Normalization — qua các dạng chuẩn 1NF, 2NF, 3NF, BCNF...) tách bảng hợp lý để loại bỏ dữ liệu dư thừa và tránh các dị thường khi thêm, sửa, xóa (insert/update/delete anomalies).

### Câu 58

Cho bảng `SINHVIEN(MaSV, HoTen, MaLop)`. Nếu `MaSV` xác định duy nhất mỗi sinh viên thì `MaSV` là gì?

- A. Khóa ngoại
- **B. Khóa chính**
- C. Thuộc tính mô tả
- D. Bản ghi

> **Đáp án đúng:** **B.** Khóa chính
> *Căn cứ:* Vì `MaSV` phân biệt duy nhất từng bản ghi sinh viên trong bảng `SINHVIEN`, nên `MaSV` đóng vai trò khóa chính (Primary Key), còn `MaLop` là khóa ngoại tham chiếu sang bảng lớp.

### Câu 59

Một lớp có nhiều sinh viên, mỗi sinh viên chỉ thuộc một lớp. Đây là quan hệ gì?

- A. Một - một (1:1)
- **B. Một - nhiều (1:N)**
- C. Nhiều - nhiều (N:N)
- D. Không có quan hệ

> **Đáp án đúng:** **B.** Một - nhiều (1:N)
> *Căn cứ:* Một thực thể bên Lớp liên kết với nhiều Sinh viên, trong khi mỗi Sinh viên chỉ thuộc một Lớp duy nhất nên đây là mối quan hệ một – nhiều (`1:N`).

### Câu 60

Khi thiết kế cơ sở dữ liệu quản lý sinh viên, cách nào sau đây hợp lý nhất?

- A. Lưu tất cả thông tin trong một ô duy nhất
- B. Lặp lại thông tin lớp cho mọi sinh viên mà không cần mã lớp
- **C. Phân chia dữ liệu thành các bảng phù hợp và thiết lập khóa để liên kết các bảng**
- D. Lưu tất cả dữ liệu dưới dạng một đoạn văn bản dài

> **Đáp án đúng:** **C.** Phân chia dữ liệu thành các bảng phù hợp và thiết lập khóa để liên kết các bảng
> *Căn cứ:* Tách thành các bảng riêng theo đối tượng (như `LOP` và `SINHVIEN`) và liên kết bằng khóa chính/khóa ngoại giúp tránh lặp dữ liệu tên lớp/sĩ số và cập nhật nhất quán.

### Câu 61

Mô hình ER là viết tắt của cụm từ nào?

- A. Electronic Record
- **B. Entity - Relationship**
- C. Enterprise - Report
- D. Entity - Record

> **Đáp án đúng:** **B.** Entity - Relationship
> *Căn cứ:* ER là viết tắt của `Entity - Relationship` (Mô hình Thực thể – Liên kết / Thực thể – Mối quan hệ).

### Câu 62

Mô hình ER được sử dụng chủ yếu để làm gì?

- A. Viết chương trình máy tính
- **B. Mô tả các thực thể, thuộc tính và mối quan hệ giữa chúng**
- C. Mã hóa dữ liệu
- D. Sao lưu cơ sở dữ liệu

> **Đáp án đúng:** **B.** Mô tả các thực thể, thuộc tính và mối quan hệ giữa chúng
> *Căn cứ:* Mô hình ER giúp thiết kế mức khái niệm trực quan trước khi chuyển đổi thành các bảng quan hệ trong hệ quản trị cơ sở dữ liệu.

### Câu 63

Trong mô hình ER, "SINH VIÊN" có thể được biểu diễn là gì?

- **A. Một thực thể**
- B. Một thuộc tính
- C. Một mối quan hệ
- D. Một khóa ngoại

> **Đáp án đúng:** **A.** Một thực thể
> *Căn cứ:* `SINH VIÊN` là đối tượng chính có tồn tại độc lập cần thu thập thông tin nên được biểu diễn là một thực thể (Entity) trong mô hình ER.

### Câu 64

Trong mô hình ER, "Họ tên", "Ngày sinh", "Địa chỉ" của SINH VIÊN là gì?

- A. Thực thể
- **B. Thuộc tính**
- C. Mối quan hệ
- D. Bảng

> **Đáp án đúng:** **B.** Thuộc tính
> *Căn cứ:* `"Họ tên"`, `"Ngày sinh"`, `"Địa chỉ"` là các thông tin chi tiết gắn với mỗi `SINH VIÊN` nên được biểu diễn dưới dạng thuộc tính (Attribute).

### Câu 65

Trong mô hình ER, mối quan hệ dùng để biểu diễn điều gì?

- A. Đặc điểm của một thuộc tính
- **B. Sự liên kết giữa các thực thể**
- C. Tên của cơ sở dữ liệu
- D. Kiểu dữ liệu của một trường

> **Đáp án đúng:** **B.** Sự liên kết giữa các thực thể
> *Căn cứ:* Mối quan hệ (Relationship) biểu thị sự tương tác hay liên kết ngữ nghĩa giữa hai hay nhiều thực thể (ví dụ Sinh viên *đăng ký* Môn học).

### Câu 66

Trong sơ đồ ER, thực thể thường được biểu diễn bằng hình gì?

- **A. Hình chữ nhật**
- B. Hình elip
- C. Hình thoi
- D. Hình tròn

> **Đáp án đúng:** **A.** Hình chữ nhật
> *Căn cứ:* Theo ký pháp chuẩn Chen của sơ đồ ER: thực thể vẽ bằng hình chữ nhật, thuộc tính vẽ bằng hình elip (bầu dục) và mối quan hệ vẽ bằng hình thoi.

### Câu 67

Trong sơ đồ ER, thuộc tính thường được biểu diễn bằng hình gì?

- A. Hình chữ nhật
- **B. Hình elip**
- C. Hình thoi
- D. Hình tam giác

> **Đáp án đúng:** **B.** Hình elip
> *Căn cứ:* Trong sơ đồ ER chuẩn (ký pháp Chen), mỗi thuộc tính được vẽ bằng hình elip (hoặc oval) nối với thực thể hoặc mối quan hệ sở hữu nó.

### Câu 68

Trong sơ đồ ER, mối quan hệ thường được biểu diễn bằng hình gì?

- A. Hình chữ nhật
- B. Hình elip
- **C. Hình thoi**
- D. Hình tròn

> **Đáp án đúng:** **C.** Hình thoi
> *Căn cứ:* Trong sơ đồ ER chuẩn (ký pháp Chen), hình thoi dùng để biểu diễn mối liên kết/quan hệ (Relationship) nối giữa các thực thể (hình chữ nhật).

### Câu 69

Một SINH VIÊN có thể đăng ký nhiều MÔN HỌC và một MÔN HỌC có thể có nhiều SINH VIÊN. Đây là quan hệ gì?

- A. Một - một (1:1)
- B. Một - nhiều (1:N)
- **C. Nhiều - nhiều (N:N)**
- D. Không có quan hệ

> **Đáp án đúng:** **C.** Nhiều - nhiều (N:N)
> *Căn cứ:* Vì cả hai phía đều có thể liên kết với nhiều phần tử ở phía đối diện (1 sinh viên ↔ nhiều môn, 1 môn ↔ nhiều sinh viên) nên đây là quan hệ nhiều – nhiều (`N:N` hoặc `M:N`).

### Câu 70

Cho các thực thể `SINHVIEN` và `LOP`. Một `LOP` có nhiều `SINHVIEN`, mỗi `SINHVIEN` thuộc một `LOP`. Quan hệ giữa chúng là gì?

- A. Một - một (1:1)
- **B. Một - nhiều (1:N)**
- C. Nhiều - nhiều (N:N)
- D. Không xác định được

> **Đáp án đúng:** **B.** Một - nhiều (1:N)
> *Căn cứ:* Một `LOP` chứa nhiều `SINHVIEN` nhưng mỗi `SINHVIEN` chỉ thuộc về một `LOP`, nên đây là quan hệ một – nhiều (`1:N`) tính từ `LOP` sang `SINHVIEN`.

---

## Phần 2: Đại số quan hệ

### Câu 71

Muốn lấy tất cả sản phẩm có màu đỏ, biểu thức nào đúng?

- A. `π màu='đỏ'(PRODUCT)`
- **B. `σ màu='đỏ'(PRODUCT)`**
- C. `σ đỏ(PRODUCT)`
- D. `π đỏ(PRODUCT)`

> **Đáp án đúng:** **B.** `σ màu='đỏ'(PRODUCT)`
> *Căn cứ:* Lấy các sản phẩm thỏa mãn điều kiện màu sắc là phép chọn (`σ`) trên quan hệ `PRODUCT` kèm biểu thức điều kiện so sánh thuộc tính bằng `'đỏ'`. *(Gốc Phần 2 – Câu 1)*

### Câu 72

Muốn lấy mã và tên của tất cả sản phẩm, biểu thức nào đúng?

- **A. `π ma,ten(PRODUCT)`**
- B. `σ ma,ten(PRODUCT)`
- C. `π PRODUCT(ma,ten)`
- D. `σ PRODUCT(ma,ten)`

> **Đáp án đúng:** **A.** `π ma,ten(PRODUCT)`
> *Căn cứ:* Lấy ra danh sách các cột `ma, ten` của mọi dòng trong bảng `PRODUCT` là phép chiếu `π`, đặt danh sách thuộc tính ở chỉ số dưới và tên quan hệ trong ngoặc tròn. *(Gốc Phần 2 – Câu 2)*

### Câu 73

Muốn tìm các sản phẩm có giá lớn hơn 100, biểu thức nào đúng?

- A. `π gia>100(PRODUCT)`
- **B. `σ gia>100(PRODUCT)`**
- C. `σ gia(PRODUCT)>100`
- D. `π PRODUCT(gia>100)`

> **Đáp án đúng:** **B.** `σ gia>100(PRODUCT)`
> *Căn cứ:* Lọc các sản phẩm thỏa mãn điều kiện giá lớn hơn `100` dùng phép chọn `σ` với vị từ `gia>100` áp dụng lên quan hệ `PRODUCT`. *(Gốc Phần 2 – Câu 3)*

### Câu 74

Muốn lấy tên và giá của các sản phẩm màu xanh, biểu thức nào đúng?

- A. `σ ten,gia(σ mau='xanh'(PRODUCT))`
- **B. `π ten,gia(σ mau='xanh'(PRODUCT))`**
- C. `π mau='xanh'(PRODUCT)`
- D. `σ mau='xanh'(π ten,gia(PRODUCT))`

> **Đáp án đúng:** **B.** `π ten,gia(σ mau='xanh'(PRODUCT))`
> *Căn cứ:* Trước tiên dùng phép chọn `σ mau='xanh'(PRODUCT)` để lọc các dòng màu xanh (trong khi vẫn giữ cột `mau` để kiểm tra điều kiện), sau đó mới dùng phép chiếu `π ten,gia(...)` để lấy cột `ten` và `gia` (phương án D loại mất cột `mau` trước khi lọc nên sai). *(Gốc Phần 2 – Câu 4)*

### Câu 75

Phép `σ` trong đại số quan hệ dùng để làm gì?

- **A. Chọn các cột**
- B. Chọn các dòng thỏa mãn điều kiện
- C. Kết nối hai bảng
- D. Xóa dữ liệu

> **Đáp án đúng:** **A.** Chọn các cột
> *Căn cứ:* Giữ đáp án **A** theo đúng chữ tô đỏ trong PDF gốc (`TN 100 câu.pdf`). **Lưu ý lỗi kỹ thuật ở tài liệu gốc:** về bản chất đại số quan hệ, phép chọn `σ` (Selection) dùng để **chọn các dòng thỏa mãn điều kiện** (tức phương án B), không phải chọn cột; trong PDF gốc đã đánh dấu đỏ đảo ngược nhầm giữa Câu 5 và Câu 6 Phần 2. *(Gốc Phần 2 – Câu 5)*

### Câu 76

Phép `π` trong đại số quan hệ dùng để làm gì?

- A. Chọn các thuộc tính (cột)
- **B. Chọn các dòng**
- C. Kết nối các quan hệ
- D. Sắp xếp dữ liệu

> **Đáp án đúng:** **B.** Chọn các dòng
> *Căn cứ:* Giữ đáp án **B** theo đúng chữ tô đỏ trong PDF gốc (`TN 100 câu.pdf`). **Lưu ý lỗi kỹ thuật ở tài liệu gốc:** về bản chất đại số quan hệ, phép chiếu `π` (Projection) dùng để **chọn các thuộc tính (cột)** (tức phương án A), không phải chọn dòng; trong PDF gốc đã đánh dấu đỏ đảo ngược nhầm với câu liền trước. *(Gốc Phần 2 – Câu 6)*

### Câu 77

Muốn tìm sản phẩm có giá từ 100 đến 500, biểu thức nào đúng?

- A. `σ gia>100 AND gia<500(PRODUCT)`
- **B. `σ gia>=100 AND gia<=500(PRODUCT)`**
- C. `π gia>=100 AND gia<=500(PRODUCT)`
- D. `π gia(100..500)(PRODUCT)`

> **Đáp án đúng:** **B.** `σ gia>=100 AND gia<=500(PRODUCT)`
> *Căn cứ:* "Từ 100 đến 500" bao gồm cả hai đầu mút `100` và `500`, nên dùng phép chọn `σ` với điều kiện ghép `gia>=100 AND gia<=500`. *(Gốc Phần 2 – Câu 7)*

### Câu 78

Muốn tìm sản phẩm màu đỏ và giá lớn hơn 500, biểu thức nào đúng?

- A. `π mau='đỏ' AND gia>500(PRODUCT)`
- **B. `σ mau='đỏ' AND gia>500(PRODUCT)`**
- C. `σ mau='đỏ'(π gia>500(PRODUCT))`
- D. `π ten(σ mau='đỏ'(PRODUCT))`

> **Đáp án đúng:** **B.** `σ mau='đỏ' AND gia>500(PRODUCT)`
> *Căn cứ:* Cần thỏa đồng thời hai điều kiện lọc dòng trên quan hệ `PRODUCT`, nên gộp thành biểu thức chọn `σ mau='đỏ' AND gia>500(PRODUCT)`. *(Gốc Phần 2 – Câu 8)*

### Câu 79

Muốn lấy tên các sản phẩm màu đen, biểu thức nào đúng?

- A. `σ ten(σ mau='đen'(PRODUCT))`
- **B. `π ten(σ mau='đen'(PRODUCT))`**
- C. `π mau(σ ten='đen'(PRODUCT))`
- D. `σ mau(π ten(PRODUCT))`

> **Đáp án đúng:** **B.** `π ten(σ mau='đen'(PRODUCT))`
> *Căn cứ:* Dùng `σ mau='đen'(PRODUCT)` để lọc các dòng màu đen trước, rồi dùng phép chiếu `π ten(...)` để chỉ trích ra cột tên sản phẩm `ten`. *(Gốc Phần 2 – Câu 9)*

### Câu 80

Muốn lấy mã các sản phẩm có giá nhỏ hơn 200, biểu thức nào đúng?

- **A. `π ma(σ gia<200(PRODUCT))`**
- B. `σ ma(π gia<200(PRODUCT))`
- C. `π gia(σ ma<200(PRODUCT))`
- D. `σ gia(π ma(PRODUCT))`

> **Đáp án đúng:** **A.** `π ma(σ gia<200(PRODUCT))`
> *Căn cứ:* Lọc sản phẩm giá nhỏ hơn `200` bằng phép chọn `σ gia<200(PRODUCT)` rồi chiếu lấy thuộc tính `ma` bằng `π ma(...)`. *(Gốc Phần 2 – Câu 10)*

### Câu 81

Muốn lấy tên tất cả khách hàng, biểu thức nào đúng?

- **A. `π ten(KHACHHANG)`**
- B. `σ ten(KHACHHANG)`
- C. `π KHACHHANG(ten)`
- D. `σ KHACHHANG(ten)`

> **Đáp án đúng:** **A.** `π ten(KHACHHANG)`
> *Căn cứ:* Trích xuất cột `ten` của tất cả bản ghi trong quan hệ `KHACHHANG` sử dụng phép chiếu `π ten(KHACHHANG)`. *(Gốc Phần 2 – Câu 11)*

### Câu 82

Muốn tìm khách hàng có số đơn hàng lớn hơn 5, biểu thức nào đúng?

- A. `π donhang>5(KHACHHANG)`
- **B. `σ donhang>5(KHACHHANG)`**
- C. `σ donhang(KHACHHANG)>5`
- D. `π ten(donhang>5)`

> **Đáp án đúng:** **B.** `σ donhang>5(KHACHHANG)`
> *Căn cứ:* Tìm các bản ghi khách hàng thỏa điều kiện `donhang>5` sử dụng phép chọn `σ donhang>5(KHACHHANG)`. *(Gốc Phần 2 – Câu 12)*

### Câu 83

Muốn lấy tên khách hàng có số tiền lớn hơn 1.000.000, biểu thức nào đúng?

- A. `σ tien(π ten(KHACHHANG))>1000000`
- **B. `π ten(σ tien>1000000(KHACHHANG))`**
- C. `σ ten>1000000(KHACHHANG)`
- D. `π tien(σ ten>1000000(KHACHHANG))`

> **Đáp án đúng:** **B.** `π ten(σ tien>1000000(KHACHHANG))`
> *Căn cứ:* Lọc các khách hàng thỏa điều kiện `tien>1000000` qua phép chọn `σ`, rồi chiếu lấy cột `ten` qua `π ten(...)` (phương án D lọc nhầm trên cột `ten` và chiếu ra `tien`). *(Gốc Phần 2 – Câu 13)*

### Câu 84

Muốn tìm khách hàng có đúng 3 đơn hàng, biểu thức nào đúng?

- A. `π donhang=3(KHACHHANG)`
- **B. `σ donhang=3(KHACHHANG)`**
- C. `σ ten=3(KHACHHANG)`
- D. `π ten=3(KHACHHANG)`

> **Đáp án đúng:** **B.** `σ donhang=3(KHACHHANG)`
> *Căn cứ:* Dùng phép chọn `σ` với điều kiện bằng `donhang=3` trên quan hệ `KHACHHANG`. *(Gốc Phần 2 – Câu 14)*

### Câu 85

Muốn lấy tên và tiền của tất cả khách hàng, biểu thức nào đúng?

- **A. `π ten,tien(KHACHHANG)`**
- B. `σ ten,tien(KHACHHANG)`
- C. `π tien(σ ten(KHACHHANG))`
- D. `σ tien(π ten(KHACHHANG))`

> **Đáp án đúng:** **A.** `π ten,tien(KHACHHANG)`
> *Căn cứ:* Lấy nhiều cột (`ten`, `tien`) của toàn bộ bảng `KHACHHANG` sử dụng phép chiếu liệt kê đầy đủ các thuộc tính: `π ten,tien(KHACHHANG)`. *(Gốc Phần 2 – Câu 15)*

### Câu 86

Muốn tìm khách hàng có số tiền từ 500.000 đến 2.000.000, biểu thức nào đúng?

- A. `π 500000<tien<2000000(KHACHHANG)`
- **B. `σ tien>=500000 AND tien<=2000000(KHACHHANG)`**
- C. `π tien(KHACHHANG)`
- D. `σ ten>=500000(KHACHHANG)`

> **Đáp án đúng:** **B.** `σ tien>=500000 AND tien<=2000000(KHACHHANG)`
> *Căn cứ:* Điều kiện khoảng đóng từ `500.000` đến `2.000.000` được viết bằng phép toán logic `AND`: `σ tien>=500000 AND tien<=2000000(KHACHHANG)`. *(Gốc Phần 2 – Câu 16)*

### Câu 87

Muốn lấy tên khách hàng có số đơn hàng bằng 0, biểu thức nào đúng?

- **A. `π ten(σ donhang=0(KHACHHANG))`**
- B. `σ ten(π donhang=0(KHACHHANG))`
- C. `π donhang(σ ten=0(KHACHHANG))`
- D. `σ donhang(π ten=0(KHACHHANG))`

> **Đáp án đúng:** **A.** `π ten(σ donhang=0(KHACHHANG))`
> *Căn cứ:* Trước hết chọn dòng thỏa `donhang=0` bằng `σ donhang=0(KHACHHANG)`, sau đó chiếu cột `ten` bằng `π ten(...)`. *(Gốc Phần 2 – Câu 17)*

### Câu 88

Muốn tìm tên khách hàng có tiền lớn hơn 5.000.000 và số đơn hàng lớn hơn 10, biểu thức nào đúng?

- A. `π ten(KHACHHANG)`
- **B. `π ten(σ tien>5000000 AND donhang>10(KHACHHANG))`**
- C. `σ ten>5000000 AND donhang>10(KHACHHANG)`
- D. `π tien>5000000(KHACHHANG)`

> **Đáp án đúng:** **B.** `π ten(σ tien>5000000 AND donhang>10(KHACHHANG))`
> *Căn cứ:* Kết hợp cả hai điều kiện trong phép chọn `σ tien>5000000 AND donhang>10(KHACHHANG)` rồi chiếu ra thuộc tính `ten` bằng `π ten(...)`. *(Gốc Phần 2 – Câu 18)*

### Câu 89

Muốn lấy tên tất cả khách hàng đã yêu cầu hàng, biểu thức nào đúng?

- A. `σ tenkhachhang(YEUCAU)`
- **B. `π tenkhachhang(YEUCAU)`**
- C. `π mahang(YEUCAU)`
- D. `σ mahang(YEUCAU)`

> **Đáp án đúng:** **B.** `π tenkhachhang(YEUCAU)`
> *Căn cứ:* Bảng `YEUCAU` lưu các yêu cầu đặt hàng cùng cột `tenkhachhang`, nên chỉ cần phép chiếu `π tenkhachhang(YEUCAU)` (kết quả phép chiếu quan hệ tập hợp cũng tự loại bỏ tên trùng lặp). *(Gốc Phần 2 – Câu 19)*

### Câu 90

Muốn lấy mã hàng và số lượng trong `YEUCAU`, biểu thức nào đúng?

- **A. `π mahang,soluong(YEUCAU)`**
- B. `σ mahang,soluong(YEUCAU)`
- C. `π tenkhachhang(YEUCAU)`
- D. `σ soluong(YEUCAU)`

> **Đáp án đúng:** **A.** `π mahang,soluong(YEUCAU)`
> *Căn cứ:* Chiếu hai thuộc tính `mahang` và `soluong` trực tiếp trên quan hệ `YEUCAU` bằng biểu thức `π mahang,soluong(YEUCAU)`. *(Gốc Phần 2 – Câu 20)*

### Câu 91

Muốn tìm các yêu cầu có số lượng lớn hơn 10, biểu thức nào đúng?

- A. `π soluong>10(YEUCAU)`
- **B. `σ soluong>10(YEUCAU)`**
- C. `σ mahang>10(YEUCAU)`
- D. `π mahang>10(YEUCAU)`

> **Đáp án đúng:** **B.** `σ soluong>10(YEUCAU)`
> *Căn cứ:* Lọc các dòng yêu cầu thỏa mãn điều kiện `soluong>10` bằng phép chọn `σ soluong>10(YEUCAU)`. *(Gốc Phần 2 – Câu 21)*

### Câu 92

Muốn tìm mã hàng được yêu cầu với số lượng bằng 5, biểu thức nào đúng?

- **A. `π mahang(σ soluong=5(YEUCAU))`**
- B. `σ mahang(π soluong=5(YEUCAU))`
- C. `π soluong(σ mahang=5(YEUCAU))`
- D. `σ soluong(π mahang=5(YEUCAU))`

> **Đáp án đúng:** **A.** `π mahang(σ soluong=5(YEUCAU))`
> *Căn cứ:* Lọc các yêu cầu có `soluong=5` bằng `σ` trước rồi chiếu lấy cột `mahang` bằng `π`. *(Gốc Phần 2 – Câu 22)*

### Câu 93

Muốn tìm khách hàng tên `TOTO` đã yêu cầu hàng, biểu thức nào đúng?

- A. `π tenkhachhang(σ ten='TOTO'(YEUCAU))`
- **B. `π tenkhachhang(σ tenkhachhang='TOTO'(YEUCAU))`**
- C. `σ tenkhachhang(π ten='TOTO'(YEUCAU))`
- D. `π mahang(σ ten='TOTO'(YEUCAU))`

> **Đáp án đúng:** **B.** `π tenkhachhang(σ tenkhachhang='TOTO'(YEUCAU))`
> *Căn cứ:* Trong quan hệ `YEUCAU`, tên thuộc tính là `tenkhachhang` (chứ không phải `ten`), nên biểu thức lọc phải viết đúng tên cột `tenkhachhang='TOTO'`. *(Gốc Phần 2 – Câu 23)*

### Câu 94

Muốn tìm các yêu cầu của khách hàng `AN` với số lượng lớn hơn 20, biểu thức nào đúng?

- A. `π tenkhachhang(σ soluong>20(YEUCAU))`
- **B. `σ tenkhachhang='AN' AND soluong>20(YEUCAU)`**
- C. `π mahang(σ tenkhachhang='AN'(YEUCAU))`
- D. `σ mahang='AN' AND soluong>20(YEUCAU)`

> **Đáp án đúng:** **B.** `σ tenkhachhang='AN' AND soluong>20(YEUCAU)`
> *Căn cứ:* Chọn các bản ghi của bảng `YEUCAU` thỏa đồng thời `tenkhachhang='AN'` và `soluong>20` bằng phép chọn `σ`. *(Gốc Phần 2 – Câu 24)*

### Câu 95

Muốn biết tên sản phẩm mà khách hàng `TOTO` yêu cầu, cần kết nối quan hệ nào?

- A. `PRODUCT` và `KHACHHANG`
- **B. `PRODUCT` và `YEUCAU`**
- C. `KHACHHANG` và `PRODUCT` nhưng không cần điều kiện
- D. Chỉ cần `PRODUCT`

> **Đáp án đúng:** **B.** `PRODUCT` và `YEUCAU`
> *Căn cứ:* Quan hệ `YEUCAU` đã có sẵn `tenkhachhang` (để lọc `'TOTO'`) và `mahang`, trong khi tên sản phẩm (`ten`) nằm ở `PRODUCT`, nên cần kết nối `PRODUCT` với `YEUCAU`. *(Gốc Phần 2 – Câu 25)*

### Câu 96

Điều kiện kết nối `PRODUCT` và `YEUCAU` là gì?

- A. `PRODUCT.ten = YEUCAU.tenkhachhang`
- **B. `PRODUCT.ma = YEUCAU.mahang`**
- C. `PRODUCT.mau = YEUCAU.soluong`
- D. `PRODUCT.gia = YEUCAU.soluong`

> **Đáp án đúng:** **B.** `PRODUCT.ma = YEUCAU.mahang`
> *Căn cứ:* Mã sản phẩm ở bảng `PRODUCT` (`ma`) khớp khóa tham chiếu mã hàng trong bảng `YEUCAU` (`mahang`), nên điều kiện kết nối đúng là `PRODUCT.ma = YEUCAU.mahang`. *(Gốc Phần 2 – Câu 26)*

### Câu 97

Muốn lấy tên sản phẩm và số lượng được yêu cầu, biểu thức nào phù hợp?

- A. `π ten,soluong(PRODUCT)`
- **B. `π ten,soluong(PRODUCT ⋈ PRODUCT.ma=YEUCAU.mahang YEUCAU)`**
- C. `σ ten,soluong(PRODUCT)`
- D. `π ten(PRODUCT) ⋈ π soluong(YEUCAU)`

> **Đáp án đúng:** **B.** `π ten,soluong(PRODUCT ⋈ PRODUCT.ma=YEUCAU.mahang YEUCAU)`
> *Căn cứ:* Thuộc tính `ten` thuộc `PRODUCT` và `soluong` thuộc `YEUCAU`, nên phải kết nối theta (`⋈`) hai quan hệ theo điều kiện `PRODUCT.ma=YEUCAU.mahang` trước khi chiếu `π ten,soluong(...)` (phương án D tạo tích Đề-các sai vì chiếu mất khóa nối trước khi join). *(Gốc Phần 2 – Câu 27)*

### Câu 98

Muốn tìm tên sản phẩm được khách hàng `TOTO` yêu cầu, biểu thức nào đúng?

- A. `π ten(σ ten='TOTO'(PRODUCT ⋈ YEUCAU))`
- **B. `π ten(σ tenkhachhang='TOTO'(PRODUCT ⋈ PRODUCT.ma=YEUCAU.mahang YEUCAU))`**
- C. `σ ten='TOTO'(PRODUCT)`
- D. `π ten(σ mahang='TOTO'(PRODUCT))`

> **Đáp án đúng:** **B.** `π ten(σ tenkhachhang='TOTO'(PRODUCT ⋈ PRODUCT.ma=YEUCAU.mahang YEUCAU))`
> *Căn cứ:* Kết nối `PRODUCT` và `YEUCAU` theo `PRODUCT.ma=YEUCAU.mahang`, chọn các dòng có `tenkhachhang='TOTO'` rồi chiếu lấy thuộc tính `ten` của sản phẩm. *(Gốc Phần 2 – Câu 28)*

### Câu 99

Muốn tìm mã và tên những sản phẩm có người yêu cầu, biểu thức nào đúng?

- A. `π ma,ten(PRODUCT)`
- **B. `π ma,ten(PRODUCT ⋈ PRODUCT.ma=YEUCAU.mahang YEUCAU)`**
- C. `σ ma,ten(PRODUCT)`
- D. `π ma,ten(YEUCAU)`

> **Đáp án đúng:** **B.** `π ma,ten(PRODUCT ⋈ PRODUCT.ma=YEUCAU.mahang YEUCAU)`
> *Căn cứ:* Kết nối nội (join) `PRODUCT` với `YEUCAU` theo `PRODUCT.ma=YEUCAU.mahang` chỉ giữ lại những sản phẩm thực sự xuất hiện trong `YEUCAU`, sau đó chiếu ra `ma, ten`. *(Gốc Phần 2 – Câu 29)*

### Câu 100

Muốn tìm tên khách hàng và tên sản phẩm mà khách hàng đó yêu cầu, biểu thức nào đúng?

- A. `π ten,ten(PRODUCT ⋈ YEUCAU)`
- **B. `π KHACHHANG.ten,PRODUCT.ten(KHACHHANG ⋈ KHACHHANG.ten=YEUCAU.tenkhachhang YEUCAU ⋈ YEUCAU.mahang=PRODUCT.ma PRODUCT)`**
- C. `π tenkhachhang,mahang(YEUCAU)`
- D. `π ten,tien(KHACHHANG)`

> **Đáp án đúng:** **B.** `π KHACHHANG.ten,PRODUCT.ten(KHACHHANG ⋈ KHACHHANG.ten=YEUCAU.tenkhachhang YEUCAU ⋈ YEUCAU.mahang=PRODUCT.ma PRODUCT)`
> *Căn cứ:* Hai quan hệ `KHACHHANG` và `PRODUCT` đều có thuộc tính trùng tên `ten`; do đó kết nối cả ba quan hệ (`KHACHHANG`, `YEUCAU`, `PRODUCT`) theo tên khách hàng và mã hàng rồi chỉ định rõ tiền tố bảng `KHACHHANG.ten, PRODUCT.ten` trong phép chiếu `π`. *(Gốc Phần 2 – Câu 30)*
