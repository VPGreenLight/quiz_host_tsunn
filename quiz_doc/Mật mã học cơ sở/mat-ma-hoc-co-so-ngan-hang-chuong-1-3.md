---
title: Mật mã học cơ sở — Ngân hàng trắc nghiệm Chương 1–3 (173 câu)
exam_question_count: 50
time_limit_minutes: 50
---

# Mật mã học cơ sở — Ngân hàng trắc nghiệm Chương 1–3 (173 câu)

> **Nguồn hợp nhất:** Chuyển đổi, lọc trùng và chuẩn hóa từ 4 tài liệu PDF trong `quiz_doc/Mật mã học cơ sở/`:
> - **Chương 1 (30 câu):** 20 câu từ `TRẮC NGHIỆM MẬT MÃ HỌC CƠ SỞ (Chương 1_ Tổng quan về Mật mã học).pdf` + 10 câu thật từ `50 Câu Hỏi Trắc Nghiệm Chương 1 Mật Mã Học (MMHC).pdf` *(đã loại bỏ 40 câu mẫu trống `Câu 11–50` chưa điền nội dung trong PDF gốc)*.
> - **Chương 2 (74 câu):** 84 câu thực tế từ `CHƯƠNG 2_ Câu hỏi và đáp án về hệ mật khóa công khai.pdf` *(PDF gốc nhảy số thiếu 61, 83, 86–99)*, đã loại bỏ 10 câu trùng nội bộ, bổ sung 31 đáp án còn thiếu và chuẩn hóa các lỗi toán học/đáp án (`Q4`, `Q18`, `Q24`, `Q32`, `Q39`, `Q47`, `Q66`, `Q70`).
> - **Chương 3 (69 câu):** 74 câu từ `Chương 3_ Cơ Sở Mật Mã Học - Tài Liệu Ôn Tập.pdf`, đã loại bỏ 5 câu trùng nội bộ, khôi phục đầy đủ công thức toán (`\oplus`, `\sqrt{2n\ln 2}`, số mũ RSA, Câu 69), bổ sung 4 đáp án thiếu (`Q44–47`) và sửa 5 đáp án highlight sai (`Q9`, `Q11`, `Q24`, `Q49`, `Q64`).

---

## Chương 1: Tổng quan về Mật mã học

### Câu 1

Đâu **không** phải là một trong những nguyên lý bảo mật thông tin cơ bản?

- A. Tính bí mật / riêng tư (Confidentiality/Privacy)
- **B. Tính đa hình (Polymorphism)**
- C. Tính toàn vẹn (Integrity)
- D. Tính xác thực (Authentication)

> **Đáp án đúng:** **B.** Tính đa hình (Polymorphism)
> *Căn cứ:* Các nguyên lý bảo mật thông tin cơ bản gồm tính bí mật, tính toàn vẹn, tính xác thực (và tính chống chối bỏ); tính đa hình là khái niệm lập trình hướng đối tượng.

### Câu 2

Nguyên lý bảo mật nào đảm bảo rằng thông điệp không bị sửa đổi bởi một bên thứ ba (Anonymous) trên đường truyền?

- A. Tính bí mật (Confidentiality)
- B. Tính xác thực (Authentication)
- **C. Tính toàn vẹn (Integrity)**
- D. Tính chống chối bỏ (Non-repudiation)

> **Đáp án đúng:** **C.** Tính toàn vẹn (Integrity)
> *Căn cứ:* Tính toàn vẹn (Integrity) đảm bảo dữ liệu không bị thay đổi, thêm bớt hay giả mạo trái phép trong quá trình truyền tải hoặc lưu trữ.

### Câu 3

Trong mật mã học, thông điệp dữ liệu ở dạng "tường minh", tức là dạng ban đầu mà mọi người bình thường đều có thể hiểu được nội dung, được gọi là gì?

- A. Cipher text
- **B. Plain text**
- C. Secret text
- D. Hash text

> **Đáp án đúng:** **B.** Plain text
> *Căn cứ:* Plain text (bản rõ) là thông điệp gốc ở dạng đọc hiểu được trước khi áp dụng thuật toán mã hóa.

### Câu 4

Thông điệp đã được biến đổi theo một quy tắc nào đó thành dạng "ẩn tàng" (chỉ người nắm quy tắc ngược lại mới hiểu được) được gọi là:

- A. Plain text
- B. Open text
- **C. Cipher text**
- D. Clear text

> **Đáp án đúng:** **C.** Cipher text
> *Căn cứ:* Cipher text (bản mã) là dạng dữ liệu đã qua mã hóa, không thể đọc hiểu trực tiếp nếu không có khóa/quy tắc giải mã.

### Câu 5

Quá trình biến đổi thông tin từ dạng ban đầu (tường minh) thành dạng ẩn tàng với mục đích giữ bí mật thông tin được gọi là:

- **A. Mã hóa (Encryption / Encipher)**
- B. Giải mã (Decryption / Decipher)
- C. Băm dữ liệu (Hashing)
- D. Thám mã (Cryptanalysis)

> **Đáp án đúng:** **A.** Mã hóa (Encryption / Encipher)
> *Căn cứ:* Mã hóa (Encryption / Encipher) chuyển đổi bản rõ thành bản mã nhằm bảo vệ tính bí mật thông tin.

### Câu 6

Hệ thống mã hóa thông tin (Cryptosystem) có thể tồn tại dưới hình thức nào?

- A. Các phần mềm (như PGP, Ax-Crypt, Truecrypt)
- B. Các giao thức (như SSL, IPsec)
- C. Một thuật toán đơn giản (như DEA)
- **D. Tất cả các hình thức trên**

> **Đáp án đúng:** **D.** Tất cả các hình thức trên
> *Căn cứ:* Một hệ mật có thể được hiện thực ở nhiều mức độ: thuật toán độc lập, giao thức truyền thông hoặc phần mềm hoàn chỉnh.

### Câu 7

Hàm tạo khóa (Key Derivation Function) thường sử dụng kỹ thuật nào để thiết kế sao cho chìa khóa an toàn hơn đối với các kiểu tấn công thám mã?

- A. Hàm mã hóa bất đối xứng
- **B. Hàm băm (Hash function)**
- C. Hàm chuyển vị
- D. Hàm mã hóa vòng

> **Đáp án đúng:** **B.** Hàm băm (Hash function)
> *Căn cứ:* Các hàm dẫn xuất khóa (KDF như PBKDF2, HKDF, Argon2) sử dụng hàm băm mật mã kết hợp muối (salt) và số vòng lặp để tăng độ an toàn.

### Câu 8

Khi nói một chìa khóa (Key) có độ dài (Keylength) 128 bit, điều này có nghĩa là gì?

- **A. Chìa khóa đó là một số nhị phân có độ dài 128 chữ số**
- B. Chìa khóa đó gồm 128 ký tự chữ cái
- C. Chìa khóa đó có thể giải được 128 thuật toán khác nhau
- D. Chìa khóa đó cần 128 giây để giải mã

> **Đáp án đúng:** **A.** Chìa khóa đó là một số nhị phân có độ dài 128 chữ số
> *Căn cứ:* Khóa 128 bit tương ứng chuỗi 128 chữ số nhị phân ($2^{128}$ giá trị khả dĩ).

### Câu 9

Theo lý thuyết, một ổ khóa được đánh giá là "đủ an toàn trong một thời gian T" nếu điều kiện nào sau đây xảy ra?

- A. Khả năng tấn công bạo lực phải mất thời gian chính xác bằng T
- B. Khả năng tấn công bạo lực phải mất thời gian nhỏ hơn T
- **C. Khả năng tấn công bạo lực phải mất thời gian gấp nhiều lần T**
- D. Không thể bị tấn công bạo lực trong bất kỳ thời gian nào

> **Đáp án đúng:** **C.** Khả năng tấn công bạo lực phải mất thời gian gấp nhiều lần T
> *Căn cứ:* Theo định nghĩa an toàn tính toán (computational security), chi phí thời gian phá mã bằng vét cạn phải lớn hơn rất nhiều so với thời hạn hữu ích T của dữ liệu.

### Câu 10

Ngành học nghiên cứu về việc bẻ khóa (attack/crack/hack) – tức là khám phá thông tin ẩn tàng mà không cần biết khóa bí mật – được gọi là gì?

- A. Cryptography (Mật mã học)
- B. Cryptosystem (Hệ thống mật mã)
- **C. Cryptanalysis (Thám mã)**
- D. Enciphering (Mã hóa)

> **Đáp án đúng:** **C.** Cryptanalysis (Thám mã)
> *Căn cứ:* Thám mã (Cryptanalysis) là lĩnh vực phân tích, tìm điểm yếu để giải mã thông điệp mà không có khóa bí mật hợp lệ.

### Câu 11

Thuật toán mã hóa "atbash" trong lịch sử là do ai sáng tạo ra?

- A. Người Sparte
- B. Người La Mã
- **C. Người Do Thái cổ (Hebrew)**
- D. Người Hy Lạp

> **Đáp án đúng:** **C.** Người Do Thái cổ (Hebrew)
> *Căn cứ:* Atbash là phép mã hóa thay thế đơn cổ điển dựa trên bảng chữ cái tiếng Hebrew của người Do Thái cổ.

### Câu 12

Bản chất của thuật toán mã hóa "atbash" là gì?

- A. Chuyển vị các ký tự trong chuỗi
- **B. Thay thế (substitution) trong bảng chữ cái**
- C. Mã hóa bằng khóa công khai
- D. Băm dữ liệu

> **Đáp án đúng:** **B.** Thay thế (substitution) trong bảng chữ cái
> *Căn cứ:* Atbash thay chữ cái đầu bảng chữ cái bằng chữ cái cuối bảng, chữ thứ hai bằng chữ áp chót (một dạng thay thế đơn ánh).

### Câu 13

Vào khoảng năm 400 trước Công Nguyên, người Sparte đã sử dụng công cụ nào để mã hóa thông tin?

- A. Mã vòng
- B. Bánh xe mật mã
- C. Đĩa mã hóa
- **D. Gậy mật mã**

> **Đáp án đúng:** **D.** Gậy mật mã
> *Căn cứ:* Người Sparta dùng gậy mật mã (Scytale) quấn dải da quanh thanh gỗ có đường kính cố định để thực hiện mã hóa hoán vị.

### Câu 14

Công cụ lập mã "mã vòng" (cyclic code) bằng sự thay thế theo hoán vị vòng quanh gắn liền với nhân vật lịch sử nào?

- **A. Julius Caesar**
- B. Alexander Đại đế
- C. Vua David
- D. Napoleon

> **Đáp án đúng:** **A.** Julius Caesar
> *Căn cứ:* Mật mã Caesar dịch vòng các chữ cái trong bảng chữ cái đi một số bước cố định (mặc định là 3).

### Câu 15

Thuật toán mã hóa thay thế trong đó chỉ dùng MỘT ký tự (chữ cái) thay thế cho MỘT ký tự được gọi là:

- A. Thay thế khối (Multiple alphabetic substitution)
- **B. Thay thế đơn (Monoalphabetic substitution)**
- C. Chuyển vị (Transposition)
- D. Thay thế vòng (Cyclic substitution)

> **Đáp án đúng:** **B.** Thay thế đơn (Monoalphabetic substitution)
> *Căn cứ:* Thay thế đơn bảng (Monoalphabetic substitution) ánh xạ cố định 1-1 mỗi ký tự bản rõ sang đúng một ký tự bản mã tương ứng.

### Câu 16

Trong các thuật toán cổ điển, thuật toán mã hóa mà các ký tự trong văn bản ban đầu **chỉ thay đổi vị trí** cho nhau còn bản thân các ký tự không hề bị biến đổi được gọi là:

- A. Thuật toán thay thế (Substitution)
- B. Thuật toán băm (Hashing)
- C. Thuật toán mã vòng (Cyclic code)
- **D. Thuật toán chuyển vị / hoán vị (Transposition)**

> **Đáp án đúng:** **D.** Thuật toán chuyển vị / hoán vị (Transposition)
> *Căn cứ:* Mã hoán vị / chuyển vị giữ nguyên tập ký tự gốc và chỉ xáo trộn vị trí sắp xếp của chúng.

### Câu 17

Trong mật mã học hiện đại, thuật toán "Mã hóa đối xứng" có đặc điểm gì nổi bật?

- A. Sử dụng hai khóa hoàn toàn độc lập nhau
- B. Khóa mã hóa được công khai cho mọi người
- **C. Chỉ dùng một chìa khóa cho cả quá trình mã hóa và giải mã**
- D. Không cần sử dụng chìa khóa để mã hóa

> **Đáp án đúng:** **C.** Chỉ dùng một chìa khóa cho cả quá trình mã hóa và giải mã
> *Căn cứ:* Mã hóa đối xứng (Symmetric cryptography) dùng chung một khóa bí mật cho cả hai chiều mã hóa và giải mã.

### Câu 18

Thuật toán "Mã hóa bất đối xứng" sử dụng cơ chế khóa như thế nào?

- A. Sử dụng chung một khóa bí mật cho hai bên
- **B. Sử dụng hai khóa riêng biệt: một khóa công khai để mã hóa và một khóa riêng để giải mã**
- C. Sử dụng hai khóa riêng biệt: một khóa riêng để mã hóa và một khóa công khai để giải mã
- D. Không sử dụng khóa, chỉ dùng thuật toán hoán vị phức tạp

> **Đáp án đúng:** **B.** Sử dụng hai khóa riêng biệt: một khóa công khai để mã hóa và một khóa riêng để giải mã
> *Căn cứ:* Hệ mật bất đối xứng sử dụng cặp khóa công khai – bí mật tương ứng nhau về mặt toán học: khóa công khai dùng để mã hóa bảo mật, khóa bí mật tương ứng dùng để giải mã.

### Câu 19

Hàm băm (Hash function) được xếp vào phân loại mã hóa nào dưới đây?

- A. Mã hóa đối xứng
- B. Mã hóa bất đối xứng
- **C. Mã hóa một chiều (One-way cryptography)**
- D. Mã hóa hoán vị vòng

> **Đáp án đúng:** **C.** Mã hóa một chiều (One-way cryptography)
> *Căn cứ:* Hàm băm biến đổi dữ liệu độ dài bất kỳ thành chuỗi băm cố định và không có phép biến đổi ngược (một chiều).

### Câu 20

Theo mô hình nguyên lý bảo mật "Tính chống chối bỏ" (Non-repudiation), khi Alice gửi một thông điệp cho Bob, hệ thống phải đảm bảo điều gì?

- A. Không ai khác ngoài Bob có thể đọc được thông điệp
- B. Thông điệp không bị thay đổi trên đường đi
- **C. Có bằng chứng xác nhận Alice là người gửi và Bob là người nhận, không ai có thể chối bỏ hành động này**
- D. Thông điệp phải được mã hóa bằng khóa công khai của Bob

> **Đáp án đúng:** **C.** Có bằng chứng xác nhận Alice là người gửi và Bob là người nhận, không ai có thể chối bỏ hành động này
> *Căn cứ:* Tính chống chối bỏ cung cấp bằng chứng mật mã học (thường qua chữ ký số) khiến người gửi không thể phủ nhận đã gửi và người nhận không thể phủ nhận đã nhận thông điệp.

### Câu 21

Mật mã học là gì?

- A. Khoa học về máy tính
- **B. Khoa học về bảo mật thông tin**
- C. Khoa học nghiên cứu dữ liệu lớn
- D. Kỹ thuật lập trình

> **Đáp án đúng:** **B.** Khoa học về bảo mật thông tin
> *Căn cứ:* Mật mã học (cryptography) là ngành khoa học nghiên cứu các kỹ thuật và nguyên lý nhằm bảo vệ thông tin (đảm bảo bí mật, toàn vẹn, xác thực, chống chối bỏ).

### Câu 22

Mục tiêu chính của mật mã học KHÔNG bao gồm:

- A. Bảo mật thông tin
- B. Tính toàn vẹn
- **C. Nén dữ liệu**
- D. Xác thực

> **Đáp án đúng:** **C.** Nén dữ liệu
> *Căn cứ:* Các mục tiêu cốt lõi của mật mã học gồm tính bí mật, toàn vẹn, xác thực và chống chối bỏ; nén dữ liệu thuộc về mã hóa nguồn/lý thuyết thông tin.

### Câu 23

Mật mã học hiện đại dựa trên:

- A. Kỹ thuật mã hóa cổ điển
- B. Phép nhân cơ bản
- **C. Toán học và độ phức tạp thuật toán**
- D. Dữ liệu ngẫu nhiên hoàn toàn

> **Đáp án đúng:** **C.** Toán học và độ phức tạp thuật toán
> *Căn cứ:* Mật mã học hiện đại xây dựng dựa trên lý thuyết số, đại số trừu tượng và các bài toán khó về độ phức tạp tính toán.

### Câu 24

Thuật ngữ 'bản rõ' (plaintext) là:

- A. Văn bản sau mã hóa
- **B. Dữ liệu chưa mã hóa**
- C. Bản mã
- D. Dữ liệu bị mã hóa

> **Đáp án đúng:** **B.** Dữ liệu chưa mã hóa
> *Căn cứ:* Bản rõ (plaintext) là dữ liệu/thông điệp gốc chưa được mã hóa.

### Câu 25

Bản mã (ciphertext) là:

- A. Dữ liệu đã được giải mã
- B. Dữ liệu chưa bị mã hóa
- **C. Dữ liệu đã mã hóa**
- D. Khóa mã hóa

> **Đáp án đúng:** **C.** Dữ liệu đã mã hóa
> *Căn cứ:* Bản mã (ciphertext) là dữ liệu thu được sau khi thực hiện mã hóa bản rõ.

### Câu 26

Khóa trong mật mã học có vai trò:

- A. Làm tăng tốc độ truyền dữ liệu
- **B. Là thông tin cần thiết để mã hóa/giải mã**
- C. Định dạng lại văn bản
- D. Kiểm thử hệ thống

> **Đáp án đúng:** **B.** Là thông tin cần thiết để mã hóa/giải mã
> *Căn cứ:* Khóa (key) là tham số mật thiết điều khiển quá trình mã hóa bản rõ và giải mã bản mã.

### Câu 27

Lý thuyết số đóng vai trò gì trong mật mã học?

- A. Không liên quan
- B. Cung cấp ngôn ngữ tự nhiên
- **C. Là nền tảng cho thuật toán mã hóa**
- D. Giúp xác định kích thước văn bản

> **Đáp án đúng:** **C.** Là nền tảng cho thuật toán mã hóa
> *Căn cứ:* Lý thuyết số (số học modulo, số nguyên tố, định lý Euler/Fermat, logarit rời rạc...) là nền tảng cho các hệ mật như RSA, Diffie–Hellman, ElGamal.

### Câu 28

Một trong các ứng dụng của mật mã học trong đời sống là:

- A. Tăng tốc CPU
- **B. Bảo mật truyền thông**
- C. Mã hóa âm thanh thành hình ảnh
- D. Nén dữ liệu

> **Đáp án đúng:** **B.** Bảo mật truyền thông
> *Căn cứ:* Mật mã học là cốt lõi của các giao thức bảo mật truyền thông như HTTPS/TLS, SSH, VPN và giao dịch trực tuyến.

### Câu 29

Mật mã học truyền thống chủ yếu dựa vào:

- A. Lý thuyết đồ thị
- **B. Kỹ thuật thay thế và hoán vị**
- C. Máy học
- D. Tối ưu hóa phi tuyến tính

> **Đáp án đúng:** **B.** Kỹ thuật thay thế và hoán vị
> *Căn cứ:* Các hệ mật cổ điển/truyền thống (Caesar, Vigenère, Hill, Rail Fence...) chủ yếu kết hợp hai phép biến đổi thay thế (substitution) và hoán vị (transposition).

### Câu 30

Khóa đối xứng nghĩa là:

- A. Dùng hai khóa khác nhau
- B. Không dùng khóa
- **C. Dùng cùng một khóa cho mã hóa và giải mã**
- D. Khóa chỉ dùng cho mã hóa

> **Đáp án đúng:** **C.** Dùng cùng một khóa cho mã hóa và giải mã
> *Căn cứ:* Mật mã khóa đối xứng sử dụng chung một khóa bí mật cho cả hai thao tác mã hóa và giải mã.

## Chương 2: Hệ mật khóa công khai

### Câu 31

Ưu điểm chính của hệ mật khóa công khai so với hệ mật khóa bí mật là gì?

- A. Tốc độ mã hóa nhanh hơn
- **B. Không cần kênh an toàn để trao đổi khóa**
- C. Khóa ngắn hơn
- D. Dễ triển khai trên phần cứng

> **Đáp án đúng:** **B.** Không cần kênh an toàn để trao đổi khóa
> *Căn cứ:* Hệ mật khóa công khai cho phép công bố khóa mã hóa công khai nên giải quyết được bài toán phân phối khóa mà không cần kênh trao đổi khóa bí mật an toàn.

### Câu 32

Bài toán Logarit rời rạc trên trường $Z_p^*$ yêu cầu:

- **A.** Tìm $x$ sao cho $\alpha^x \bmod p \equiv \beta$
- B. Tìm $\alpha$ sao cho $\beta^x \equiv \alpha \bmod p$
- C. Phân tích $n = pq$
- D. Giải phương trình $y^2 = x^3 + ax + b \bmod p$

> **Đáp án đúng:** **A.** Tìm $x$ sao cho $\alpha^x \bmod p \equiv \beta$
> *Căn cứ:* Đây là định nghĩa chuẩn của bài toán Logarit rời rạc (DLP) trên nhóm nhân $Z_p^*$.

### Câu 33

Trong trao đổi khóa Diffie-Hellman, nếu $p = 23$, $\alpha = 5$, A chọn $x = 3$, B chọn $y = 7$, khóa chung $K$ là:

- A. $5^{10} \bmod 23$
- **B.** $5^{21} \bmod 23$
- C. $5^7 \bmod 23$
- D. $5^3 \bmod 23$

> **Đáp án đúng:** **B.** $5^{21} \bmod 23$
> *Căn cứ:* Khóa chung Diffie-Hellman là $K = \alpha^{xy} \bmod p = 5^{3 \times 7} \bmod 23 = 5^{21} \bmod 23$.

### Câu 34

Hệ mật nào sử dụng bài toán phân tích thừa số?

- **A. RSA**
- B. ElGamal
- C. Diffie-Hellman
- D. Merkle-Hellman

> **Đáp án đúng:** **A.** RSA
> *Căn cứ:* Độ an toàn của RSA dựa trên độ khó phân tích số nguyên lớn $n = pq$ thành thừa số nguyên tố (ElGamal và Diffie-Hellman dựa trên Logarit rời rạc; Merkle-Hellman dựa trên xếp ba lô). *(Lưu ý: PDF gốc tô vàng nhầm cả A và B).*

### Câu 35

Trong RSA, nếu $p = 11$, $q = 13$, giá trị $\varphi(n)$ là:

- **A. 120**
- B. 143
- C. 130
- D. 110

> **Đáp án đúng:** **A.** 120
> *Căn cứ:* Ta có $\varphi(n) = (p - 1)(q - 1) = (11 - 1)(13 - 1) = 10 \times 12 = 120$.

### Câu 36

Điểm bất động trong RSA là các bản rõ $m$ thỏa mãn:

- **A.** $m^e \bmod n \equiv m$
- B. $m^d \equiv 1 \bmod n$
- C. $m \equiv 0 \bmod n$
- D. $m \equiv 1 \bmod n$

> **Đáp án đúng:** **A.** $m^e \bmod n \equiv m$
> *Căn cứ:* Điểm bất động (unconcealed message) là bản rõ sau khi mã hóa vẫn cho ra chính nó: $C = m^e \bmod n \equiv m$.

### Câu 37

Dãy nào sau đây là dãy siêu tăng?

- **A.** $(1, 3, 6, 12)$
- B. $(2, 4, 6, 8)$
- C. $(1, 2, 5, 10)$
- D. $(3, 7, 15, 30)$

> **Đáp án đúng:** **A.** $(1, 3, 6, 12)$
> *Căn cứ:* PDF gốc tô vàng đáp án A ($3 > 1$, $6 > 4$, $12 > 10$). *(Lưu ý: thực tế cả phương án C và D cũng thỏa điều kiện dãy siêu tăng nghiêm ngặt $a_i > \sum_{j<i} a_j$).*

### Câu 38

Trong hệ mật Merkle-Hellman, khóa công khai được tạo bằng cách:

- **A.** Nhân dãy siêu tăng với $W \bmod M$
- B. Cộng các phần tử của dãy siêu tăng
- C. Áp dụng logarit rời rạc
- D. Sử dụng đường cong Elliptic

> **Đáp án đúng:** **A.** Nhân dãy siêu tăng với $W \bmod M$
> *Căn cứ:* Khóa công khai $b_i = a_i \cdot W \bmod M$ với $(a_1, \dots, a_n)$ là dãy siêu tăng, $M > \sum a_i$ và $\gcd(W, M) = 1$.

### Câu 39

Phương pháp giải mã "Người láng giềng gần nhất" trong mã sửa sai dựa trên:

- **A. So sánh vector nhận được với tất cả vector mã**
- B. Tính syndrom
- C. Phân tích thừa số
- D. Giải phương trình đồng dư

> **Đáp án đúng:** **A.** So sánh vector nhận được với tất cả vector mã
> *Căn cứ:* Giải mã láng giềng gần nhất (nearest-neighbor decoding) tìm từ mã có khoảng cách Hamming nhỏ nhất tới vector nhận được.

### Câu 40

Đường cong Elliptic $y^2 = x^3 + ax + b \bmod p$ yêu cầu điều kiện:

- **A.** $\Delta = 4a^3 + 27b^2 \bmod p \neq 0$
- B. $a$ và $b$ là số nguyên tố
- C. $p$ là số chẵn
- D. $x^3 + ax + b$ có nghiệm kép

> **Đáp án đúng:** **A.** $\Delta = 4a^3 + 27b^2 \bmod p \neq 0$
> *Căn cứ:* Điều kiện $\Delta = 4a^3 + 27b^2 \not\equiv 0 \pmod p$ đảm bảo đường cong không suy biến (đa thức $x^3 + ax + b$ không có nghiệm kép).

### Câu 41

Trong ElGamal, nếu khóa công khai là $(p, \alpha, \beta)$, bản mã $C = (\gamma, \delta)$ được giải mã bằng:

- **A.** $\delta \cdot \gamma^{p-1-a} \bmod p$
- B. $\gamma \cdot \delta^{p-1} \bmod p$
- C. $\gamma^a \bmod p$
- D. $\delta^{-1} \bmod p$

> **Đáp án đúng:** **A.** $\delta \cdot \gamma^{p-1-a} \bmod p$
> *Căn cứ:* Do $\gamma = \alpha^k \bmod p$, $\delta = m \cdot \beta^k \bmod p = m \cdot \alpha^{ak} \bmod p$, theo định lý Fermat nhỏ $(\gamma^a)^{-1} \equiv \gamma^{p-1-a} \pmod p$, suy ra $m = \delta \cdot \gamma^{p-1-a} \bmod p$.

### Câu 42

Số điểm bất động trong RSA phụ thuộc vào:

- **A.** $\gcd(e - 1, p - 1)$ và $\gcd(e - 1, q - 1)$
- B. Độ dài khóa $n$
- C. Số mũ $d$
- D. Giá trị $\varphi(n)$

> **Đáp án đúng:** **A.** $\gcd(e - 1, p - 1)$ và $\gcd(e - 1, q - 1)$
> *Căn cứ:* Số điểm bất động trong RSA được tính bởi công thức $[1 + \gcd(e - 1, p - 1)][1 + \gcd(e - 1, q - 1)]$.

### Câu 43

Thuật toán nhân và bình phương dùng để:

- **A. Tính lũy thừa modulo hiệu quả**
- B. Phân tích số nguyên tố
- C. Tìm phần tử nghịch đảo
- D. Xây dựng đường cong Elliptic

> **Đáp án đúng:** **A.** Tính lũy thừa modulo hiệu quả
> *Căn cứ:* Thuật toán bình phương và nhân (Square-and-Multiply) tính $a^k \bmod n$ trong thời gian $O(\log k)$.

### Câu 44

Trong McEliece, khóa bí mật gồm:

- **A.** Ma trận $S$, $P$, và $G$
- B. Dãy siêu tăng và modulo $M$
- C. Số nguyên tố $p$ và $q$
- D. Điểm nguyên thủy trên đường cong Elliptic

> **Đáp án đúng:** **A.** Ma trận $S$, $P$, và $G$
> *Căn cứ:* Khóa bí mật của McEliece gồm ma trận khả nghịch $S$, ma trận sinh $G$ của mã Goppa, và ma trận hoán vị $P$.

### Câu 45

Trên đường cong Elliptic, phép cộng hai điểm $P$ và $Q$ được tính bằng:

- **A. Công thức tiếp tuyến hoặc cát tuyến**
- B. Phép nhân modulo
- C. Giải phương trình bậc hai
- D. Áp dụng định lý Fermat nhỏ

> **Đáp án đúng:** **A.** Công thức tiếp tuyến hoặc cát tuyến
> *Căn cứ:* Phép cộng hai điểm khác nhau dùng đường cát tuyến qua $P, Q$; phép nhân đôi điểm ($P = Q$) dùng đường tiếp tuyến tại $P$.

### Câu 46

Khóa công khai trong hệ mật ElGamal trên đường cong Elliptic gồm:

- **A.** Đường cong $E_p(a, b)$, điểm $P$, và $Q = aP$
- B. Dãy siêu tăng và ma trận hoán vị
- C. Số nguyên tố $p$ và $q$
- D. Ma trận sinh $G$

> **Đáp án đúng:** **A.** Đường cong $E_p(a, b)$, điểm $P$, và $Q = aP$
> *Căn cứ:* Với khóa bí mật $a$, khóa công khai trên đường cong Elliptic là $(E_p(a, b), P, Q = aP)$.

### Câu 47

Trong Diffie-Hellman, tấn công "Man-in-the-middle (người ở giữa)" khai thác yếu điểm nào?

- **A. Thiếu xác thực giữa hai bên**
- B. Khóa quá ngắn
- C. Sử dụng dãy siêu tăng
- D. Độ phức tạp của bài toán Logarit rời rạc

> **Đáp án đúng:** **A.** Thiếu xác thực giữa hai bên
> *Căn cứ:* Giao thức Diffie-Hellman cơ bản không xác thực danh tính hai bên tham gia nên kẻ tấn công ở giữa có thể chặn và thiết lập hai khóa riêng biệt với A và B.

### Câu 48

Trong RSA, nếu $n = 35$, $e = 5$, khóa bí mật $d$ là:

- **A. 5**
- B. 7
- C. 11
- D. 13

> **Đáp án đúng:** **A.** 5
> *Căn cứ:* $n = 35 = 5 \times 7 \Rightarrow \varphi(n) = (5 - 1)(7 - 1) = 24$. Khóa bí mật $d$ thỏa $5d \equiv 1 \pmod{24} \Rightarrow d = 5$ (vì $5 \times 5 = 25 \equiv 1 \pmod{24}$). *(Lưu ý: PDF gốc tô vàng nhầm B. 7 nhưng $5 \times 7 = 35 \equiv 11 \not\equiv 1 \pmod{24}$).*

### Câu 49

Đặc điểm của mã tuyến tính $C(n, k, d)$ là:

- **A.** Khoảng cách Hamming tối thiểu $d$
- B. Sử dụng đường cong Elliptic
- C. Dựa trên bài toán xếp ba lô
- D. Khóa công khai là ma trận hoán vị

> **Đáp án đúng:** **A.** Khoảng cách Hamming tối thiểu $d$
> *Căn cứ:* Trong ký hiệu mã tuyến tính $C(n, k, d)$, $n$ là độ dài từ mã, $k$ là số chiều (độ dài bản tin), và $d$ là khoảng cách Hamming tối thiểu.

### Câu 50

Kiến trúc PGP kết hợp:

- **A. Mã khóa công khai (truyền khóa) và mã khóa bí mật (mã hóa dữ liệu)**
- B. Đường cong Elliptic và Logarit rời rạc
- C. Dãy siêu tăng và ma trận hoán vị
- D. Phương pháp syndrom và người láng giềng gần nhất

> **Đáp án đúng:** **A.** Mã khóa công khai (truyền khóa) và mã khóa bí mật (mã hóa dữ liệu)
> *Căn cứ:* PGP là hệ mật lai: dùng mã khóa bí mật (đối xứng) để mã hóa dữ liệu nhanh và mã khóa công khai để bảo vệ/truyền khóa phiên.

### Câu 51

Trong hệ mật Omura-Massey, bản mã được truyền đi bao nhiêu lần?

- A. 1
- B. 2
- **C. 3**
- D. 4

> **Đáp án đúng:** **C.** 3
> *Căn cứ:* Giao thức Omura-Massey (3-pass protocol) truyền bản mã 3 lượt giữa A và B: $A \to B$ ($m^{e_A}$), $B \to A$ ($m^{e_A e_B}$), $A \to B$ ($m^{e_B}$).

### Câu 52

Trong ví dụ Omura-Massey với $p = 19$, khóa bí mật của A là $(11, 5)$. Giá trị $11 \times 5 \bmod 18$ bằng:

- **A. 1**
- B. 5
- C. 11
- D. 55

> **Đáp án đúng:** **A.** 1
> *Căn cứ:* $11 \times 5 = 55 = 3 \times 18 + 1 \equiv 1 \pmod{18}$.

### Câu 53

Trong ElGamal, nếu $p = 17$, $\alpha = 3$, $a = 6$, khóa công khai $\beta$ là:

- **A.** $3^6 \bmod 17 = 15$
- B. $3^5 \bmod 17 = 5$
- C. $6^3 \bmod 17 = 12$
- D. $1^7 \bmod 3 = 2$

> **Đáp án đúng:** **A.** $3^6 \bmod 17 = 15$
> *Căn cứ:* $\beta = \alpha^a \bmod p = 3^6 \bmod 17 = 729 \bmod 17 = 15$ (vì $729 = 42 \times 17 + 15$).

### Câu 54

Trong hệ mật RSA, nếu $n = 119$, $e = 5$, khóa bí mật $d$ là:

- **A. 77**
- B. 5
- C. 17
- D. 23

> **Đáp án đúng:** **A.** 77
> *Căn cứ:* $n = 119 = 7 \times 17 \Rightarrow \varphi(n) = 6 \times 16 = 96$. Giải $5d \equiv 1 \pmod{96}$ được $d = 77$ vì $5 \times 77 = 385 = 4 \times 96 + 1 \equiv 1 \pmod{96}$. *(Lưu ý: PDF gốc tô vàng nhầm cả A và D).*

### Câu 55

Phương pháp "Ciphertext stealing" trong CBC mode dùng để:

- **A. Xử lý khối dữ liệu cuối không đủ độ dài**
- B. Tăng tốc độ mã hóa
- C. Giảm kích thước khóa
- D. Tạo IV ngẫu nhiên

> **Đáp án đúng:** **A.** Xử lý khối dữ liệu cuối không đủ độ dài
> *Căn cứ:* Ciphertext stealing (CTS) cho phép mã hóa khối cuối không đủ kích thước khối mà không làm tăng độ dài bản mã như padding thông thường.

### Câu 56

Trong đường cong Elliptic $y^2 = x^3 + x + 1 \bmod 17$, điểm $(0, 1)$ thuộc nhóm có cấp:

- **A. 18**
- B. 17
- C. 16
- D. 15

> **Đáp án đúng:** **A.** 18
> *Căn cứ:* Đường cong $E_{17}(1, 1)$ có đúng 17 điểm affine và 1 điểm vô cực $O$, tổng cộng cấp nhóm là 18.

### Câu 57

Trong McEliece, bản mã $C$ được tạo bằng cách:

- **A.** $C = mG' + e$ (với $e$ là vector lỗi)
- B. $C = m \bmod n$
- C. $C = m^e \bmod n$
- D. $C = \alpha^k \bmod p$

> **Đáp án đúng:** **A.** $C = mG' + e$ (với $e$ là vector lỗi)
> *Căn cứ:* Trong McEliece, người gửi mã hóa thông điệp $m$ bằng khóa công khai $G'$ rồi cộng thêm vector lỗi ngẫu nhiên $e$ có trọng số $t$: $C = mG' + e$.

### Câu 58

Trong Diffie-Hellman, nếu thám mã biết $\alpha^x \bmod p$ và $\alpha^y \bmod p$, để tính $K$, họ cần giải bài toán:

- **A. Logarit rời rạc**
- B. Phân tích thừa số
- C. Căn bậc hai modulo
- D. Xếp ba lô

> **Đáp án đúng:** **A.** Logarit rời rạc
> *Căn cứ:* Độ an toàn của trao đổi khóa Diffie-Hellman dựa trên độ khó của bài toán Diffie-Hellman / Logarit rời rạc trong $Z_p^*$.

### Câu 59

Trong hệ mật khóa công khai, số khóa cần lưu trữ cho $n$ người dùng là:

- **A.** $2n$ (1 công khai, 1 bí mật mỗi người)
- B. $n(n - 1)/2$
- C. $n$
- D. $n^2$

> **Đáp án đúng:** **A.** $2n$ (1 công khai, 1 bí mật mỗi người)
> *Căn cứ:* Mỗi người dùng trong hệ mật khóa công khai có 1 cặp khóa (1 công khai, 1 bí mật), nên $n$ người dùng cần $2n$ khóa (thay vì $n(n-1)/2$ khóa ở hệ đối xứng). *(Lưu ý: PDF gốc in trùng `2n` ở phương án D nên D đã đổi thành `$n^2$` để tránh trùng đáp án).*

### Câu 60

Trong đường cong Elliptic, phép cộng hai điểm $P$ và $-P$ cho kết quả là:

- **A.** Điểm vô cực $O$
- B. Điểm $P$
- C. Điểm $2P$
- D. Điểm $Q$ ngẫu nhiên

> **Đáp án đúng:** **A.** Điểm vô cực $O$
> *Căn cứ:* Trong nhóm cộng các điểm trên đường cong Elliptic, $-P$ là phần tử đối của $P$ nên $P + (-P) = O$ (phần tử đơn vị / điểm vô cực).

### Câu 61

Trong RSA, nếu $m = 8$, $e = 17$, $n = 35$, bản mã $C$ là:

- A. $8 \bmod 35$
- **B.** $8^{17} \bmod 35 = 8$
- C. $17^8 \bmod 35 = 2$
- D. $35 \bmod 8 = 3$

> **Đáp án đúng:** **B.** $8^{17} \bmod 35 = 8$
> *Căn cứ:* Công thức mã hóa RSA: $C = m^e \bmod n = 8^{17} \bmod 35$. Ta có $8^{17} \equiv 3^{17} \equiv 3 \pmod 5$ và $8^{17} \equiv 1^{17} \equiv 1 \pmod 7$, suy ra $8^{17} \bmod 35 = 8$.

### Câu 62

Trong mã sửa sai, syndrom $s(u)$ được tính bằng:

- **A.** $uH^T$
- B. $uG$
- C. $u \bmod p$
- D. $u^e \bmod n$

> **Đáp án đúng:** **A.** $uH^T$
> *Căn cứ:* Với ma trận kiểm tra chẵn lẻ $H$ và vector nhận được $u$, hội chứng (syndrome) được định nghĩa là $s(u) = uH^T$.

### Câu 63

Trong hệ mật McEliece *(PDF gốc ghi nhầm Merkle-Hellman)*, vector lỗi $e$ có trọng số tối đa là:

- **A.** $t$
- B. $n$
- C. $k$
- D. $\log_2 n$

> **Đáp án đúng:** **A.** $t$
> *Căn cứ:* Trong hệ mật McEliece, vector lỗi $e$ có trọng số Hamming tối đa $t$ (khả năng sửa lỗi của mã Goppa).

### Câu 64

Trên đường cong Elliptic, nếu $P = (x, y)$, điểm $-P$ là:

- **A.** $(x, -y \bmod p)$
- B. $(-x, y \bmod p)$
- C. $(y, x \bmod p)$
- D. $(-x, -y \bmod p)$

> **Đáp án đúng:** **A.** $(x, -y \bmod p)$
> *Căn cứ:* Điểm đối của $P = (x, y)$ trên đường cong $y^2 \equiv x^3 + ax + b \pmod p$ là điểm đối xứng qua trục hoành: $-P = (x, -y \bmod p)$.

### Câu 65

Trong hệ mật Omura-Massey, nếu $p = 19$, khóa bí mật của B là $(7, 13)$, giá trị $7 \times 13 \bmod 18$ bằng:

- **A. 1**
- B. 5
- C. 13
- D. 91

> **Đáp án đúng:** **A.** 1
> *Căn cứ:* $7 \times 13 = 91 = 5 \times 18 + 1 \equiv 1 \pmod{18}$.

### Câu 66

Trong RSA, nếu $n = 2537$, $e = 1357$, bản rõ $m = 538$, bản mã $C$ là:

- **A.** $538^{1357} \bmod 2537 = 905$
- B. $538^5 \bmod 2537 = 8$
- C. $1357^{538} \bmod 2537 = 15$
- D. $2537 \bmod 538 = 3$

> **Đáp án đúng:** **A.** $538^{1357} \bmod 2537 = 905$
> *Căn cứ:* $2537 = 43 \times 59$; $538^{1357} \equiv 22^{13} \equiv 2 \pmod{43}$ và $538^{1357} \equiv 7^{23} \equiv 20 \pmod{59}$; bằng định lý số dư Trung Hoa thu được $905$.

### Câu 67

Trong đường cong Elliptic, phép cộng điểm $P(x_1, y_1)$ và $Q(x_2, y_2)$ khi $P \neq Q$ sử dụng hệ số góc $\lambda$:

- **A.** $\lambda = \frac{y_2 - y_1}{x_2 - x_1} \bmod p$
- B. $\lambda = \frac{3x_1^2 + a}{2y_1} \bmod p$
- C. $\lambda = x_1 + x_2 \bmod p$
- D. $\lambda = y_1 \cdot y_2 \bmod p$

> **Đáp án đúng:** **A.** $\lambda = \frac{y_2 - y_1}{x_2 - x_1} \bmod p$
> *Căn cứ:* Hệ số góc cát tuyến qua hai điểm phân biệt $P(x_1, y_1)$ và $Q(x_2, y_2)$ là $\lambda = (y_2 - y_1)(x_2 - x_1)^{-1} \bmod p$.

### Câu 68

Trong hệ mật Merkle-Hellman, khóa bí mật gồm:

- **A.** Dãy siêu tăng, $W$, và $M$
- B. Ma trận hoán vị $P$
- C. Đường cong Elliptic và điểm nguyên thủy
- D. Số nguyên tố $p$ và $q$

> **Đáp án đúng:** **A.** Dãy siêu tăng, $W$, và $M$
> *Căn cứ:* Để giải mã Merkle-Hellman, người nhận giữ bí mật dãy siêu tăng, thừa số nhân $W$ và modulo $M$.

### Câu 69

Trong ElGamal, nếu $p = 19$, $\alpha = 2$, $a = 4$, khóa công khai $\beta$ là:

- **A.** $2^4 \bmod 19 = 16$
- B. $4^2 \bmod 19 = 16$
- C. $19 \bmod 4 = 3$
- D. $2 \times 4 \bmod 19 = 8$

> **Đáp án đúng:** **A.** $2^4 \bmod 19 = 16$
> *Căn cứ:* Khóa công khai $\beta = \alpha^a \bmod p = 2^4 \bmod 19 = 16$.

### Câu 70

Trong hệ mật McEliece, bản mã $C$ được giải mã bằng cách:

- **A.** $C \cdot P^{-1}$ và sửa lỗi
- B. $C \bmod n$
- C. $C^d \bmod n$
- D. $\sqrt{C} \bmod p$

> **Đáp án đúng:** **A.** $C \cdot P^{-1}$ và sửa lỗi
> *Căn cứ:* Người nhận tính $C' = C \cdot P^{-1} = mSG + eP^{-1}$, áp dụng thuật toán giải mã sửa lỗi của mã Goppa để tìm $mS$, sau đó nhân với $S^{-1}$ để khôi phục $m$.

### Câu 71

Trong Diffie-Hellman, nếu $p = 17$, $\alpha = 3$, A chọn $x = 5$, B chọn $y = 7$, khóa chung $K$ là:

- **A.** $3^{35} \bmod 17 = 10$
- B. $5 \times 7 \bmod 17 = 1$
- C. $3^5 \bmod 17 = 5$
- D. $3^7 \bmod 17 = 11$

> **Đáp án đúng:** **A.** $3^{35} \bmod 17 = 10$
> *Căn cứ:* Khóa chung đúng là $K = \alpha^{xy} \bmod p = 3^{35} \bmod 17$. Theo định lý Fermat nhỏ $3^{16} \equiv 1 \pmod{17}$, nên $3^{35} \equiv 3^3 = 27 \equiv 10 \pmod{17}$. *(Lưu ý: PDF gốc in sai giá trị A thành `= 5` và tô vàng nhầm D `3^7 mod 17 = 11`, thực chất chỉ là $Y_B$)*.

### Câu 72

Trong RSA, nếu $p = 43$, $q = 59$, giá trị $\varphi(n)$ là:

- **A.** $42 \times 58 = 2436$
- B. $43 + 59 = 102$
- C. $43 \times 59 = 2537$
- D. $58 + 42 = 100$

> **Đáp án đúng:** **A.** $42 \times 58 = 2436$
> *Căn cứ:* Ta có $\varphi(n) = (p - 1)(q - 1) = 42 \times 58 = 2436$.

### Câu 73

Trong đường cong Elliptic $y^2 = x^3 + x + 1 \bmod 17$, điểm $(0, 1)$ có bậc:

- **A. 18**
- B. 17
- C. 16
- D. 15

> **Đáp án đúng:** **A.** 18
> *Căn cứ:* Trên $E_{17}(1, 1)$ có cấp nhóm 18, với $P = (0, 1)$ ta có $2P = (13, 1)$, $3P = (4, 16)$, $6P = (10, 12)$, $9P = (11, 0) \neq O$ và $18P = O$, do đó bậc của $(0, 1)$ là 18.

### Câu 74

Điều kiện để $\alpha$ là phần tử nguyên thủy của $Z_p^*$:

- **A.** $\alpha^i \bmod p$ sinh ra toàn bộ $Z_p^*$
- B. $\alpha$ là số nguyên tố
- C. $\alpha < p/2$
- D. $\alpha$ chia hết cho $p - 1$

> **Đáp án đúng:** **A.** $\alpha^i \bmod p$ sinh ra toàn bộ $Z_p^*$
> *Căn cứ:* Phần tử nguyên thủy (phần tử sinh) của nhóm nhân $Z_p^*$ là phần tử có các lũy thừa $\alpha^i \bmod p$ ($1 \le i \le p - 1$) sinh ra toàn bộ $Z_p^*$.

### Câu 75

Trong hệ mật ElGamal, bản mã $C = (\gamma, \delta)$ được tạo bằng:

- **A.** $\gamma = \alpha^k \bmod p$, $\delta = m \cdot \beta^k \bmod p$
- B. $\gamma = \beta^k \bmod p$, $\delta = m \cdot \alpha^k \bmod p$
- C. $\gamma = m^k \bmod p$, $\delta = \alpha^k \bmod p$
- D. $\gamma = k \bmod p$, $\delta = m \bmod p$

> **Đáp án đúng:** **A.** $\gamma = \alpha^k \bmod p$, $\delta = m \cdot \beta^k \bmod p$
> *Căn cứ:* Đây là công thức mã hóa chuẩn của hệ mật ElGamal với số ngẫu nhiên bí mật $k$.

### Câu 76

Trong Merkle-Hellman, nếu dãy siêu tăng là $(2, 5, 11)$, $M = 23$, $W = 7$, khóa công khai là:

- A. $(14, 35, 77) \bmod 23 = (14, 12, 8)$
- B. $(2, 5, 11) \times 7 = (14, 35, 77)$
- C. $(14, 12, 8)$
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* PDF gốc tô vàng D; ta có $(2, 5, 11) \times 7 = (14, 35, 77) \equiv (14, 12, 8) \pmod{23}$ (trong đó B là bước nhân trung gian chưa lấy $\bmod 23$).

### Câu 77

Trong RSA, nếu $n = 35$, $e = 5$, $m = 8$, bản mã $C$ là:

- **A.** $8^5 \bmod 35 = 8$
- B. $5^8 \bmod 35 = 10$
- C. $3^5 \bmod 8 = 3$
- D. $8 \bmod 5 = 3$

> **Đáp án đúng:** **A.** $8^5 \bmod 35 = 8$
> *Căn cứ:* Ta có $8^5 \equiv 3^5 \equiv 3 \pmod 5$ và $8^5 \equiv 1^5 \equiv 1 \pmod 7$, suy ra $8^5 \bmod 35 = 8$.

### Câu 78

Phương pháp thám mã dựa trên phân tích tần suất ký tự áp dụng cho hệ mật nào?

- **A. Caesar**
- B. RSA
- C. Diffie-Hellman
- D. ElGamal

> **Đáp án đúng:** **A.** Caesar
> *Căn cứ:* Hệ mật Caesar là mã thay thế đơn bảng nên bảo toàn phân bố tần suất ký tự của ngôn ngữ tự nhiên.

### Câu 79

Trong đường cong Elliptic, phép nhân vô hướng $kP$ được thực hiện bằng:

- **A.** Cộng điểm $P$ với chính nó $k$ lần
- B. Nhân tọa độ $x$ và $y$ với $k$
- C. Tính $P^k \bmod p$
- D. Giải phương trình $y^2 = x^3 + ax + b \bmod p$

> **Đáp án đúng:** **A.** Cộng điểm $P$ với chính nó $k$ lần
> *Căn cứ:* Phép nhân vô hướng $kP = P + P + \dots + P$ ($k$ lần), thường tính nhanh bằng thuật toán nhân đôi và cộng (Double-and-Add).

### Câu 80

Trong hệ mật khóa công khai, khóa bí mật được dùng để:

- **A. Giải mã**
- B. Mã hóa
- C. Trao đổi khóa
- D. Xác thực

> **Đáp án đúng:** **A.** Giải mã
> *Căn cứ:* Trong mã hóa khóa công khai (đảm bảo tính bí mật), khóa công khai dùng để mã hóa và khóa bí mật của người nhận dùng để giải mã.

### Câu 81

Trong McEliece, ma trận $G'$ được tính bằng:

- **A.** $G' = S \cdot G \cdot P$
- B. $G' = G \cdot S$
- C. $G' = P \cdot G$
- D. $G' = S^{-1} \cdot G \cdot P^{-1}$

> **Đáp án đúng:** **A.** $G' = S \cdot G \cdot P$
> *Căn cứ:* Khóa công khai của hệ mật McEliece là ma trận sinh bị xáo trộn $G' = S \cdot G \cdot P$.

### Câu 82

Trong Diffie-Hellman, nếu thám mã chặn được $\alpha^x \bmod p$ và $\alpha^y \bmod p$, họ không thể tính $K$ vì:

- **A. Bài toán logarit rời rạc khó giải**
- B. Khóa $K$ đã được mã hóa
- C. Thiếu ma trận hoán vị
- D. $\alpha$ không phải phần tử nguyên thủy

> **Đáp án đúng:** **A.** Bài toán logarit rời rạc khó giải
> *Căn cứ:* Để tìm $x$ hoặc $y$ từ $\alpha^x \bmod p$ và $\alpha^y \bmod p$, kẻ tấn công phải giải bài toán Logarit rời rạc (khó khi $p$ đủ lớn).

### Câu 83

Trong RSA, nếu $n = 143$, $e = 7$, khóa bí mật $d$ là:

- **A. 103**
- B. 17
- C. 23
- D. 11

> **Đáp án đúng:** **A.** 103
> *Căn cứ:* $n = 143 = 11 \times 13 \Rightarrow \varphi(n) = 10 \times 12 = 120$. Ta có $7 \times 103 = 721 = 6 \times 120 + 1 \equiv 1 \pmod{120}$, suy ra $d = 103$.

### Câu 84

Trong đường cong Elliptic, phần tử đơn vị (điểm vô cực) ký hiệu là:

- **A.** $O$
- B. $P$
- C. $Q$
- D. $E$

> **Đáp án đúng:** **A.** $O$
> *Căn cứ:* Điểm vô cực đóng vai trò phần tử đơn vị trong nhóm cộng điểm trên đường cong Elliptic thường được ký hiệu là $O$.

### Câu 85

Trong đường cong Elliptic $y^2 = x^3 + 2x + 3 \bmod 17$, điều kiện để đường cong không suy biến là:

- **A.** $4 \cdot (2)^3 + 27 \cdot (3)^2 \bmod 17 \neq 0$
- B. 2 và 3 là số nguyên tố
- C. $x^3 + 2x + 3$ có nghiệm kép
- D. $p = 17$ là số nguyên tố

> **Đáp án đúng:** **A.** $4 \cdot (2)^3 + 27 \cdot (3)^2 \bmod 17 \neq 0$
> *Căn cứ:* Áp dụng điều kiện không suy biến $4a^3 + 27b^2 \not\equiv 0 \pmod p$ với $a = 2, b = 3, p = 17$: $4(8) + 27(9) = 275 \equiv 3 \neq 0 \pmod{17}$.

### Câu 86

Trong Merkle-Hellman, nếu dãy siêu tăng là $(3, 6, 12)$, $M = 25$, $W = 7$, khóa công khai là:

- A. $(21, 42, 84) \bmod 25 = (21, 17, 9)$
- B. $(3, 6, 12) \times 7 = (21, 42, 84)$
- C. $(21, 17, 9)$
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Cùng mẫu câu với Câu 76; ta có $(3, 6, 12) \times 7 = (21, 42, 84) \equiv (21, 17, 9) \pmod{25}$ (B là bước nhân trung gian chưa lấy $\bmod 25$).

### Câu 87

Trong hệ mật ElGamal, nếu $p = 23$, $\alpha = 5$, $a = 4$, khóa công khai $\beta$ là:

- **A.** $5^4 \bmod 23 = 4$
- B. $4^5 \bmod 23 = 12$
- C. $23 \bmod 5 = 3$
- D. $5 \times 4 \bmod 23 = 20$

> **Đáp án đúng:** **A.** $5^4 \bmod 23 = 4$
> *Căn cứ:* $\beta = \alpha^a \bmod p = 5^4 \bmod 23 = 625 \bmod 23 = 4$ (vì $5^2 = 25 \equiv 2 \Rightarrow 5^4 \equiv 4 \pmod{23}$).

### Câu 88

Trong McEliece, vector lỗi $e$ có trọng số tối đa là $t$. Nếu $t = 2$, số lỗi tối đa có thể sửa được là:

- **A. 2**
- B. 1
- C. 3
- D. 0

> **Đáp án đúng:** **A.** 2
> *Căn cứ:* Trong McEliece, mã Goppa được chọn có khả năng sửa tối đa $t$ lỗi để giải mã đúng vector lỗi $e$ có trọng số $\le t$, nên với $t = 2$ số lỗi sửa được là $2$. *(Lưu ý: PDF gốc ghi nhầm đáp án B `1` do nhầm $t$ với $\lfloor d/2 \rfloor$)*.

### Câu 89

Trong Diffie-Hellman, nếu $p = 29$, $\alpha = 2$, A chọn $x = 5$, B chọn $y = 8$, khóa chung $K$ là:

- A. $2^{40} \bmod 29 = 23$
- B. $2^5 \bmod 29 = 32 \bmod 29 = 3$
- C. $2^8 \bmod 29 = 256 \bmod 29 = 24$
- **D.** $24^5 \bmod 29 = 7$

> **Đáp án đúng:** **D.** $24^5 \bmod 29 = 7$
> *Căn cứ:* Khóa công khai của B là $Y_B = 2^8 \bmod 29 = 24$, do đó $K = 24^5 \bmod 29 = (-5)^5 \bmod 29 = 7$ (phương án A tính sai $2^{40} \bmod 29$ thành 23).

### Câu 90

Trong RSA, nếu $n = 187$, $e = 7$, $m = 10$, bản mã $C$ là:

- **A.** $10^7 \bmod 187 = 175$
- B. $7^{10} \bmod 187 = 49$
- C. $187 \bmod 10 = 7$
- D. $10 \bmod 7 = 3$

> **Đáp án đúng:** **A.** $10^7 \bmod 187 = 175$
> *Căn cứ:* $187 = 11 \times 17$; $10^7 \equiv (-1)^7 \equiv 10 \pmod{11}$ và $10^7 \equiv 5 \pmod{17}$, nghiệm duy nhất $\bmod 187$ là $175$.

### Câu 91

Trong đường cong Elliptic, phép cộng điểm $P = (x, y)$ với chính nó ($2P$) sử dụng hệ số góc $\lambda$:

- **A.** $\lambda = \frac{3x^2 + a}{2y} \bmod p$
- B. $\lambda = y / x \bmod p$
- C. $\lambda = (x + y) \bmod p$
- D. $\lambda = 2x \bmod p$

> **Đáp án đúng:** **A.** $\lambda = \frac{3x^2 + a}{2y} \bmod p$
> *Căn cứ:* Đạo hàm ẩn hai vế $y^2 = x^3 + ax + b$ cho $2y y' = 3x^2 + a \Rightarrow \lambda = (3x^2 + a)(2y)^{-1} \bmod p$.

### Câu 92

Trong hệ mật Merkle-Hellman, nếu khóa công khai là $(21, 17, 9)$ (với $W = 7, M = 25$) và bản mã $C = 47$, giá trị $S = W^{-1} \cdot C \bmod M$ là:

- **A.** $47 \times 7^{-1} \bmod 25 = 47 \times 18 \bmod 25 = 21$
- B. $47 \bmod 25 = 22$
- C. $47 \div 7 \bmod 25 = 6.714$
- D. Không tính được

> **Đáp án đúng:** **A.** $47 \times 7^{-1} \bmod 25 = 47 \times 18 \bmod 25 = 21$
> *Căn cứ:* Vì $7 \times 18 = 126 \equiv 1 \pmod{25}$ nên $7^{-1} \equiv 18 \pmod{25}$, suy ra $S = 47 \times 18 \bmod 25 = 846 \bmod 25 = 21$.

### Câu 93

Trong ElGamal, nếu $p = 19$, $\alpha = 2$, $\beta = 17$, và $k = 3$, giá trị $\gamma$ là:

- **A.** $2^3 \bmod 19 = 8$
- B. $17^3 \bmod 19 = 11$
- C. $3^2 \bmod 19 = 9$
- D. $19 \bmod 3 = 1$

> **Đáp án đúng:** **A.** $2^3 \bmod 19 = 8$
> *Căn cứ:* Thành phần đầu của bản mã ElGamal là $\gamma = \alpha^k \bmod p = 2^3 \bmod 19 = 8$.

### Câu 94

Trong RSA, nếu $n = 55$, $e = 3$, bản rõ $m = 10$, bản mã $C$ là:

- **A.** $10^3 \bmod 55 = 10$
- B. $3^{10} \bmod 55 = 25$
- C. $55 \bmod 10 = 5$
- D. $10 \bmod 3 = 1$

> **Đáp án đúng:** **A.** $10^3 \bmod 55 = 10$
> *Căn cứ:* $C = m^e \bmod n = 10^3 \bmod 55 = 1000 \bmod 55 = 10$ (vì $1000 = 18 \times 55 + 10$).

### Câu 95

Trong đường cong Elliptic, nhóm các điểm có cấp 18 trên $E_{17}(1, 1)$ chứng tỏ:

- A. Điểm nguyên thủy có bậc bằng cấp nhóm
- B. $p$ là số nguyên tố
- C. Đường cong không suy biến
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Trên $E_{17}(1, 1)$, $p = 17$ là số nguyên tố, $\Delta = 31 \equiv 14 \neq 0 \pmod{17}$ nên đường cong không suy biến, và nhóm cyclic cấp 18 có phần tử sinh bậc bằng cấp nhóm là 18.

### Câu 96

Trong hệ mật McEliece, ma trận $G$ là:

- **A. Ma trận sinh của mã tuyến tính**
- B. Ma trận hoán vị
- C. Ma trận khả nghịch
- D. Ma trận công khai

> **Đáp án đúng:** **A.** Ma trận sinh của mã tuyến tính
> *Căn cứ:* Trong McEliece, $G$ là ma trận sinh $k \times n$ của mã tuyến tính (mã Goppa); $P$ là ma trận hoán vị; $S$ là ma trận khả nghịch; $G' = SGP$ là ma trận công khai.

### Câu 97

Trong Diffie-Hellman, nếu $p = 31$, $\alpha = 3$, khóa chung $K$ của A ($x = 4$) và B ($y = 5$) là:

- A. $3^{20} \bmod 31 = 25$
- B. $3^4 \bmod 31 = 19$
- C. $3^5 \bmod 31 = 24$
- **D.** $19^5 \bmod 31$

> **Đáp án đúng:** **D.** $19^5 \bmod 31$
> *Căn cứ:* Khóa công khai của A là $Y_A = 3^4 \bmod 31 = 19$, do đó $K = 19^5 \bmod 31 = 3^{20} \bmod 31 = 5$ (phương án A tính sai giá trị thành `25`).

### Câu 98

Trong RSA, nếu $n = 33$, $e = 3$, $m = 7$, bản mã $C$ là:

- **A.** $7^3 \bmod 33 = 13$
- B. $3^7 \bmod 33 = 9$
- C. $33 \bmod 7 = 5$
- D. $7 \bmod 3 = 1$

> **Đáp án đúng:** **A.** $7^3 \bmod 33 = 13$
> *Căn cứ:* $C = m^e \bmod n = 7^3 \bmod 33 = 343 \bmod 33 = 13$ (vì $343 = 10 \times 33 + 13$).

### Câu 99

Trong đường cong Elliptic, phép nhân $3P$ (với $P = (0, 1)$) trên $E_{17}(1, 1)$ cho kết quả là:

- **A.** $(4, 16)$
- B. $(13, 1)$
- C. $(16, 4)$
- D. $(9, 12)$

> **Đáp án đúng:** **A.** $(4, 16)$
> *Căn cứ:* Với $P = (0, 1)$ trên $y^2 = x^3 + x + 1 \bmod 17$, ta có $2P = (13, 1)$ ($\lambda = 9$), rồi $3P = 2P + P = (13, 1) + (0, 1)$ có $\lambda = 0 \Rightarrow x_3 = -13 \equiv 4$, $y_3 = -1 \equiv 16 \pmod{17}$, nên $3P = (4, 16)$.

### Câu 100

Trong Merkle-Hellman, nếu dãy siêu tăng là $(1, 2, 4)$, $M = 8$, $W = 5$, khóa công khai là:

- A. $(5, 10, 20) \bmod 8 = (5, 2, 4)$
- B. $(1, 2, 4) \times 5 = (5, 10, 20)$
- C. $(5, 2, 4)$
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* PDF gốc tô vàng D; ta có $(1, 2, 4) \times 5 = (5, 10, 20) \equiv (5, 2, 4) \pmod 8$ (B là bước nhân trung gian chưa lấy $\bmod 8$).

### Câu 101

Trong RSA, nếu $p = 17$, $q = 19$, giá trị $\varphi(n)$ là:

- **A.** $16 \times 18 = 288$
- B. $17 \times 19 = 323$
- C. $18 \times 20 = 360$
- D. $17 + 19 = 36$

> **Đáp án đúng:** **A.** $16 \times 18 = 288$
> *Căn cứ:* $\varphi(n) = (p - 1)(q - 1) = 16 \times 18 = 288$.

### Câu 102

Trong hệ mật ElGamal, nếu $p = 23$, $\alpha = 5$, $\beta = 20$, và $k = 2$, giá trị $\gamma$ là:

- **A.** $5^2 \bmod 23 = 2$
- B. $20^2 \bmod 23 = 12$
- C. $2 \times 5 \bmod 23 = 10$
- D. $23 \bmod 5 = 3$

> **Đáp án đúng:** **A.** $5^2 \bmod 23 = 2$
> *Căn cứ:* Thành phần $\gamma = \alpha^k \bmod p = 5^2 \bmod 23 = 25 \bmod 23 = 2$.

### Câu 103

Trong đường cong Elliptic $y^2 = x^3 + x + 1 \bmod 17$, điểm $(13, 1)$ có bậc:

- A. 18
- B. 17
- **C. 9**
- D. 6

> **Đáp án đúng:** **C.** 9
> *Căn cứ:* $P = (0, 1)$ là phần tử sinh bậc 18 trên $E_{17}(1, 1)$ và $2P = (13, 1)$, nên bậc của $(13, 1)$ là $18 / \gcd(2, 18) = 9$.

### Câu 104

Trong hệ mật Merkle-Hellman, nếu dãy siêu tăng là $(1, 3, 7)$, $M = 15$, $W = 4$, khóa công khai là:

- A. $(4, 12, 28) \bmod 15 = (4, 12, 13)$
- B. $(1, 3, 7) \times 4 = (4, 12, 28)$
- C. $(4, 12, 13)$
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Cùng mẫu câu với Câu 76, 86, 100; ta có $(1, 3, 7) \times 4 = (4, 12, 28) \equiv (4, 12, 13) \pmod{15}$ (B là bước nhân trung gian chưa lấy $\bmod 15$).

## Chương 3: Hàm băm, Chữ ký số và Giấu tin

### Câu 105

Hàm băm mật mã KHÔNG có tính chất nào sau đây?

- A. Tính chất nén
- B. Dễ tính toán
- **C. Dễ tìm nghịch ảnh**
- D. Khó va chạm

> **Đáp án đúng:** **C.** Dễ tìm nghịch ảnh
> *Căn cứ:* Hàm băm mật mã phải có tính một chiều (khó tìm nghịch ảnh — preimage resistance), không phải dễ tìm nghịch ảnh.

### Câu 106

Hàm băm OWHF là viết tắt của:

- **A. One Way Hash Function**
- B. Output With Hidden Function
- C. Optimal Weighted Hash Function
- D. Open Web Hash Framework

> **Đáp án đúng:** **A.** One Way Hash Function
> *Căn cứ:* OWHF là viết tắt của One-Way Hash Function (hàm băm một chiều).

### Câu 107

MDC (Manipulation Detection Code) được dùng để:

- A. Xác thực người gửi
- **B. Phát hiện sửa đổi dữ liệu**
- C. Mã hóa thông điệp
- D. Tạo chữ ký số

> **Đáp án đúng:** **B.** Phát hiện sửa đổi dữ liệu
> *Căn cứ:* MDC là mã phát hiện sửa đổi (hàm băm không khóa), dùng để kiểm tra tính toàn vẹn / phát hiện thay đổi dữ liệu.

### Câu 108

MAC (Message Authentication Code) yêu cầu:

- A. Khóa công khai
- **B. Khóa bí mật được chia sẻ**
- C. Khóa động
- D. Không cần khóa

> **Đáp án đúng:** **B.** Khóa bí mật được chia sẻ
> *Căn cứ:* MAC là hàm băm có khóa, yêu cầu một khóa bí mật được chia sẻ giữa bên gửi và bên nhận.

### Câu 109

Sơ đồ Davies-Meyer thuộc phương pháp xây dựng hàm băm nào?

- A. MDC độ dài kép
- B. MAC
- **C. MDC độ dài đơn**
- D. OWHF

> **Đáp án đúng:** **C.** MDC độ dài đơn
> *Căn cứ:* Davies-Meyer là một trong các sơ đồ kinh điển xây dựng hàm băm MDC độ dài đơn (single-length MDC) dựa trên mật mã khối.

### Câu 110

Trong sơ đồ xác thực dùng MDC và kênh an toàn, bên thu cần:

- A. Giải mã thông điệp
- **B. So sánh giá trị băm nhận được với giá trị tự tính**
- C. Tạo khóa mới
- D. Xóa thông điệp gốc

> **Đáp án đúng:** **B.** So sánh giá trị băm nhận được với giá trị tự tính
> *Căn cứ:* Bên thu tự tính lại giá trị băm từ thông điệp nhận được và so sánh với giá trị MDC nhận qua kênh an toàn.

### Câu 111

Chữ ký số RSA sử dụng:

- A. Khóa công khai để ký và khóa bí mật để xác thực
- **B. Khóa bí mật để ký và khóa công khai để xác thực**
- C. Cả hai khóa công khai
- D. Không cần khóa

> **Đáp án đúng:** **B.** Khóa bí mật để ký và khóa công khai để xác thực
> *Căn cứ:* Trong chữ ký số RSA, người gửi dùng khóa bí mật để ký và người nhận dùng khóa công khai của người gửi để xác thực.

### Câu 112

Bài toán "tấn công ngày sinh nhật" liên quan đến:

- A. Phá vỡ mã hóa đối xứng
- **B. Tìm va chạm trong hàm băm**
- C. Giả mạo chữ ký số
- D. Xác thực hai yếu tố

> **Đáp án đúng:** **B.** Tìm va chạm trong hàm băm
> *Căn cứ:* Tấn công ngày sinh nhật (birthday attack) khai thác nghịch lý ngày sinh nhật để tìm hai đầu vào khác nhau có cùng giá trị băm (va chạm).

### Câu 113

Để xác suất va chạm trong hàm băm là 50%, số lượng bản rõ cần thử xấp xỉ:

- A. $n$
- **B.** $\sqrt{2n\ln 2}$
- C. $n/2$
- D. $2n$

> **Đáp án đúng:** **B.** $\sqrt{2n\ln 2}$
> *Căn cứ:* Với không gian giá trị băm kích thước $n$, số mẫu cần thử để xác suất va chạm đạt 50% xấp xỉ $\sqrt{2n\ln 2} \approx 1{,}177\sqrt{n}$. *(Lưu ý: PDF gốc in thiếu dấu căn thành `2nln2` và tô xanh nhầm phương án D).*

### Câu 114

Chữ ký số kép (Double DS) trong SET nhằm mục đích:

- A. Tăng tốc độ giao dịch
- **B. Đảm bảo thông tin thanh toán và đơn hàng liên kết chặt chẽ**
- C. Giảm kích thước chữ ký
- D. Mã hóa toàn bộ thông điệp

> **Đáp án đúng:** **B.** Đảm bảo thông tin thanh toán và đơn hàng liên kết chặt chẽ
> *Căn cứ:* Dual Signature trong giao thức SET liên kết chặt chẽ thông tin đơn hàng (OI) và thông tin thanh toán (PI) mà vẫn giữ riêng tư từng phần với Merchant và Bank.

### Câu 115

Trong sơ đồ MAC theo Miyaguchi-Preneel, bước xử lý thêm để tăng sức mạnh là:

- **A. Sử dụng hai khóa khác nhau**
- B. Độn thêm bit vào dữ liệu
- C. Chia dữ liệu thành nhiều khối
- D. Mã hóa CBC

> **Đáp án đúng:** **A.** Sử dụng hai khóa khác nhau
> *Căn cứ:* Theo lý thuyết MAC, bước xử lý cuối để tăng sức mạnh sử dụng khóa bí mật thứ hai $k' \neq k$, còn độn thêm bit là bước tiền xử lý chia khối. *(Lưu ý: PDF gốc tô xanh nhầm phương án B).*

### Câu 116

Khi dùng MDC và thuật toán mật mã, thông điệp được xử lý như thế nào?

- **A. Mã hóa giá trị băm và gửi kèm thông điệp**
- B. Chỉ mã hóa thông điệp gốc
- C. Mã hóa toàn bộ thông điệp và giá trị băm
- D. Không cần mã hóa

> **Đáp án đúng:** **A.** Mã hóa giá trị băm và gửi kèm thông điệp
> *Căn cứ:* Khi xác thực bằng MDC kết hợp mật mã (không dùng kênh an toàn riêng), giá trị băm được mã hóa rồi gửi kèm thông điệp.

### Câu 117

Tính chất "khó tìm nghịch ảnh thứ hai" của hàm băm nghĩa là:

- **A.** Biết $x$, khó tìm $x' \neq x$ sao cho $h(x) = h(x')$
- B. Biết $h(x)$, khó tìm $x$
- C. Khó tìm bất kỳ cặp $x, x'$ nào có cùng giá trị băm
- D. Dễ dàng tạo va chạm

> **Đáp án đúng:** **A.** Biết $x$, khó tìm $x' \neq x$ sao cho $h(x) = h(x')$
> *Căn cứ:* Đây là định nghĩa tính kháng tiền ảnh thứ hai (second-preimage resistance / weak collision resistance).

### Câu 118

Giá trị khởi tạo $IV$ trong hàm băm được dùng để:

- A. Mã hóa khóa công khai
- **B. Khởi tạo quá trình băm**
- C. Tạo chữ ký số
- D. Xác thực MAC

> **Đáp án đúng:** **B.** Khởi tạo quá trình băm
> *Căn cứ:* $IV$ (Initialization Vector) cung cấp trạng thái ban đầu $H_0$ để khởi tạo quá trình băm lặp.

### Câu 119

Chữ ký số KHÔNG yêu cầu tính chất nào?

- A. Ngắn gọn
- **B. Dễ bắt chước**
- C. Đại diện duy nhất
- D. Gắn với từng văn bản

> **Đáp án đúng:** **B.** Dễ bắt chước
> *Căn cứ:* Chữ ký số phải khó giả mạo (không thể bắt chước).

### Câu 120

Trong giao dịch SET, thông tin nào được USER gửi cho Provider?

- A. PI và OIMD
- **B. OI và PIMD**
- C. Cả PI và OI
- D. Chỉ DDS

> **Đáp án đúng:** **B.** OI và PIMD
> *Căn cứ:* Trong SET, người dùng gửi cho nhà cung cấp (Provider/Merchant) thông tin đơn hàng (OI), bản băm thông tin thanh toán (PIMD) và chữ ký kép (DDS) để nhà cung cấp không thấy chi tiết thanh toán (PI).

### Câu 121

Kỹ thuật thủy vân số thường được ứng dụng để:

- A. Tăng tốc độ truyền dữ liệu
- **B. Bảo vệ bản quyền nội dung số**
- C. Mã hóa thông điệp
- D. Tạo hàm băm

> **Đáp án đúng:** **B.** Bảo vệ bản quyền nội dung số
> *Căn cứ:* Thủy vân số (digital watermarking) nhúng dấu nhận dạng vào nội dung đa phương tiện để bảo vệ bản quyền.

### Câu 122

AES được đề xuất dùng trong hàm băm với $n = 2^{128}$, số bản rõ cần để có xác suất va chạm 50% là:

- A. $2^{60}$
- **B.** $2^{80}$
- C. $2^{128}$
- D. $2^{256}$

> **Đáp án đúng:** **B.** $2^{80}$
> *Căn cứ:* PDF gốc tô xanh đáp án B ($2^{80}$). *(Lưu ý toán học: với $n = 2^{128}$ thì $\sqrt{2n\ln 2} \approx 1{,}177 \cdot 2^{64} \approx 2^{64{,}23}$; con số $2^{80}$ thực tế là ngưỡng va chạm ứng với hàm băm 160-bit như SHA-1 nhưng câu hỏi gốc bị đặt lệch tham số $n$).*

### Câu 123

CRHF là viết tắt của:

- **A. Collision Resistant Hash Function**
- B. Cryptographic Random Hash Function
- C. Complex Recursive Hash Framework
- D. Controlled Redundancy Hash Format

> **Đáp án đúng:** **A.** Collision Resistant Hash Function
> *Căn cứ:* CRHF là viết tắt của Collision-Resistant Hash Function (hàm băm kháng va chạm).

### Câu 124

Trong MDC độ dài đơn, giá trị khởi tạo $IV$ được dùng để:

- A. Mã hóa khóa công khai
- **B.** Khởi tạo chuỗi băm đầu tiên ($H_0$)
- C. Tạo chữ ký số
- D. Xác thực MAC

> **Đáp án đúng:** **B.** Khởi tạo chuỗi băm đầu tiên ($H_0$)
> *Căn cứ:* Trong cấu trúc băm lặp Merkle-Damgård / MDC độ dài đơn, $H_0 = IV$ là giá trị khởi tạo đầu tiên.

### Câu 125

Phương pháp nào sau đây KHÔNG thuộc kỹ thuật xây dựng MDC độ dài đơn?

- A. Sơ đồ Matyas-Meyer-Oseas
- B. Sơ đồ Davies-Meyer
- C. Sơ đồ Miyaguchi-Preneel
- **D. Sơ đồ MDC-2**

> **Đáp án đúng:** **D.** Sơ đồ MDC-2
> *Căn cứ:* MDC-2 là sơ đồ MDC độ dài kép (double-length MDC), còn Matyas-Meyer-Oseas, Davies-Meyer và Miyaguchi-Preneel đều là MDC độ dài đơn.

### Câu 126

Trong MAC theo sơ đồ Miyaguchi-Preneel, bước "xử lý thêm" sử dụng:

- A. Khóa công khai
- **B.** Khóa bí mật thứ hai ($k' \neq k$)
- C. Giá trị băm từ bước trước
- D. Không có bước này

> **Đáp án đúng:** **B.** Khóa bí mật thứ hai ($k' \neq k$)
> *Căn cứ:* Bước xử lý cuối (final processing) trong MAC dùng thêm khóa bí mật thứ hai $k' \neq k$ để chống tấn công mở rộng độ dài.

### Câu 127

Khi xác thực thông báo bằng MDC và thuật toán mật mã, giá trị băm được:

- **A. Mã hóa và gửi kèm thông điệp**
- B. Gửi riêng qua kênh an toàn
- C. Chia thành nhiều khối
- D. Xóa sau khi xác thực

> **Đáp án đúng:** **A.** Mã hóa và gửi kèm thông điệp
> *Căn cứ:* Giá trị băm MDC được mã hóa bằng khóa bí mật/riêng rồi gửi kèm thông điệp để kiểm tra tính toàn vẹn.

### Câu 128

Chữ ký số RSA "không bảo mật" trong ví dụ của tài liệu sử dụng:

- **A. Khóa bí mật để mã hóa giá trị băm**
- B. Khóa công khai để mã hóa giá trị băm
- C. Cả hai khóa cùng lúc
- D. Không sử dụng mã hóa

> **Đáp án đúng:** **A.** Khóa bí mật để mã hóa giá trị băm
> *Căn cứ:* Trong chữ ký số RSA chỉ ký xác thực (không mã hóa nội dung thông điệp), người gửi dùng khóa bí mật của mình ký/mã hóa giá trị băm $h(m)$. *(Lưu ý: PDF gốc tô xanh nhầm sang B).*

### Câu 129

Trong SET, thông tin PIMD đại diện cho:

- A. Giá trị băm của Order Information (OI)
- **B. Giá trị băm của Payment Information (PI)**
- C. Chữ ký kép
- D. Khóa công khai

> **Đáp án đúng:** **B.** Giá trị băm của Payment Information (PI)
> *Căn cứ:* PIMD = Payment Information Message Digest = $h(\text{PI})$.

### Câu 130

Phương pháp "tấn công ngày sinh nhật" ước tính xác suất va chạm dựa trên:

- A. Số lượng người trong một nhóm
- B. Độ dài của hàm băm ($n$)
- **C. Cả a và b**
- D. Độ phức tạp của thuật toán

> **Đáp án đúng:** **C.** Cả a và b
> *Căn cứ:* Xác suất va chạm phụ thuộc vào số lượng mẫu thử (tương ứng số người trong nhóm $k$) và kích thước không gian đầu ra hàm băm ($n$).

### Câu 131

Trong sơ đồ MDC-2, độ dài đầu ra được tăng gấp đôi nhờ:

- **A. Sử dụng hai hàm băm song song**
- B. Kết hợp hai khối đầu ra từ các phép toán khác nhau
- C. Mở rộng giá trị IV
- D. Áp dụng mã hóa hai lớp

> **Đáp án đúng:** **A.** Sử dụng hai hàm băm song song
> *Căn cứ:* MDC-2 chạy hai nhánh xử lý mã khối / nén song song trên hai giá trị khởi tạo khác nhau rồi hoán đổi nửa đầu ra để tạo giá trị băm độ dài gấp đôi.

### Câu 132

Khi dùng MAC, khóa $k$ được chia sẻ giữa:

- **A. Người gửi và người nhận**
- B. Người gửi và bên thứ ba
- C. Công khai cho tất cả
- D. Không cần khóa

> **Đáp án đúng:** **A.** Người gửi và người nhận
> *Căn cứ:* MAC dựa trên mật mã khóa đối xứng nên khóa bí mật $k$ chỉ được chia sẻ giữa người gửi và người nhận.

### Câu 133

Giá trị $n$ trong bài toán tấn công ngày sinh nhật tương ứng với:

- A. Số ngày trong năm
- B. Số lượng bản rõ
- **C. Độ dài không gian giá trị băm**
- D. Số lần thử tối đa

> **Đáp án đúng:** **C.** Độ dài không gian giá trị băm
> *Căn cứ:* Trong bài toán tấn công ngày sinh nhật cho hàm băm, $n$ là kích thước không gian giá trị băm (tương đương 365 trong bài toán gốc).

### Câu 134

Trong chữ ký số RSA có bảo mật, thông điệp được mã hóa bằng:

- **A. Khóa công khai của người nhận**
- B. Khóa bí mật của người gửi
- C. Cả a và b
- D. Không mã hóa

> **Đáp án đúng:** **A.** Khóa công khai của người nhận
> *Căn cứ:* Để đảm bảo tính bí mật nội dung, thông điệp được mã hóa bằng khóa công khai của người nhận (chỉ người nhận có khóa bí mật tương ứng để giải mã).

### Câu 135

Trong MDC độ dài kép, mục đích chính của việc tăng độ dài đầu ra là:

- **A. Giảm xác suất va chạm**
- B. Tăng tốc độ xử lý
- C. Hỗ trợ mã hóa đối xứng
- D. Giảm kích thước dữ liệu

> **Đáp án đúng:** **A.** Giảm xác suất va chạm
> *Căn cứ:* Đầu ra dài gấp đôi (vd 128-bit thay vì 64-bit với DES) làm tăng mạnh chi phí tấn công ngày sinh nhật và giảm xác suất va chạm.

### Câu 136

Khi giải mã chữ ký số RSA, người nhận sử dụng:

- **A. Khóa công khai của người gửi**
- B. Khóa bí mật của người gửi
- C. Khóa công khai của chính họ
- D. Khóa bí mật của chính họ

> **Đáp án đúng:** **A.** Khóa công khai của người gửi
> *Căn cứ:* Người gửi ký bằng khóa bí mật của mình nên người nhận xác thực (giải mã chữ ký) bằng khóa công khai của người gửi.

### Câu 137

Trong sơ đồ xác thực dùng MAC, bước "độn thêm bit vào dữ liệu" nhằm mục đích:

- A. Tăng độ dài khóa
- **B.** Đảm bảo dữ liệu chia đều thành các khối $n$-bit
- C. Giảm xác suất va chạm
- D. Mã hóa thông điệp

> **Đáp án đúng:** **B.** Đảm bảo dữ liệu chia đều thành các khối $n$-bit
> *Căn cứ:* Padding (độn thêm bit) giúp độ dài thông điệp trở thành bội số của kích thước khối $n$-bit trước khi xử lý mã khối.

### Câu 138

Giá trị $H_M$ trong phương pháp xây dựng MDC được tính bằng:

- A. Giá trị băm ở bước đầu tiên
- **B. Giá trị băm ở bước cuối cùng**
- C. Trung bình các giá trị băm
- D. Tổng hợp từ nhiều khóa

> **Đáp án đúng:** **B.** Giá trị băm ở bước cuối cùng
> *Căn cứ:* Sau khi xử lý lặp qua toàn bộ các khối dữ liệu $x_1, x_2, \dots, x_m$, giá trị băm cuối cùng $H_m$ chính là đầu ra của hàm băm.

### Câu 139

Trong sơ đồ Matyas-Meyer-Oseas, thành phần $E$ đại diện cho:

- A. Hàm băm
- **B. Mật mã khối (ví dụ: DES)**
- C. Khóa công khai
- D. Giá trị IV

> **Đáp án đúng:** **B.** Mật mã khối (ví dụ: DES)
> *Căn cứ:* Sơ đồ Matyas-Meyer-Oseas xây dựng hàm nén từ một thuật toán mật mã khối $E$ (như DES hoặc AES).

### Câu 140

Khi dùng MDC-2, đầu ra được tạo ra bằng cách:

- **A. Ghép hai giá trị băm từ hai hàm khác nhau**
- B. Kết hợp các bit chẵn và lẻ của một giá trị băm
- C. Áp dụng hai lần mã hóa trên cùng một khối
- D. Hoán đổi vị trí các thanh ghi

> **Đáp án đúng:** **A.** Ghép hai giá trị băm từ hai hàm khác nhau
> *Căn cứ:* MDC-2 kết hợp đầu ra từ hai nhánh nén/băm độc lập để tạo chuỗi băm độ dài gấp đôi.

### Câu 141

Trong chữ ký số RSA, nếu kẻ tấn công biết $h(m)$ và $DS_A$, họ có thể giả mạo chữ ký bằng cách nào?

- A. Tính $h(m)^{e_A} \bmod n_A$
- B. Tính $(DS_A)^{e_A} \bmod n_A$
- C. Tìm $d_A$ từ khóa công khai
- **D. Không thể giả mạo nếu hàm băm an toàn**

> **Đáp án đúng:** **D.** Không thể giả mạo nếu hàm băm an toàn
> *Căn cứ:* Biết $h(m)$ và $DS_A$ không giúp tìm ra $d_A$ hay tìm thông điệp $m' \neq m$ có $h(m') = h(m)$ nếu hàm băm kháng tiền ảnh thứ hai và RSA an toàn.

### Câu 142

Trong SET, thông tin OIMD đại diện cho:

- A. Giá trị băm của Payment Information (PI)
- **B. Giá trị băm của Order Information (OI)**
- C. Chữ ký kép
- D. Mã xác thực

> **Đáp án đúng:** **B.** Giá trị băm của Order Information (OI)
> *Căn cứ:* OIMD = Order Information Message Digest = $h(\text{OI})$.

### Câu 143

Phương pháp "mật mã ngụy trang" (steganography) KHÔNG bao gồm:

- A. Giấu tin trong file ảnh
- B. Dùng mực vô hình
- **C. Mã hóa AES**
- D. Đánh dấu ký tự trên báo

> **Đáp án đúng:** **C.** Mã hóa AES
> *Căn cứ:* AES là thuật toán mã hóa khối (xáo trộn nội dung thông điệp), không phải kỹ thuật giấu tin (ẩn sự tồn tại của thông điệp).

### Câu 144

Trong sơ đồ Miyaguchi-Preneel, giá trị $H_i$ được tính bằng:

- A. $E(H_{i-1}, x_i) \oplus x_i$
- **B.** $E(H_{i-1}, x_i) \oplus H_{i-1} \oplus x_i$
- C. $E(x_i, H_{i-1}) \oplus H_{i-1}$
- D. $E(x_i, H_{i-1}) \oplus x_i$

> **Đáp án đúng:** **B.** $E(H_{i-1}, x_i) \oplus H_{i-1} \oplus x_i$
> *Căn cứ:* Công thức nén của sơ đồ Miyaguchi-Preneel (với quy ước $E(\text{khóa}, \text{bản rõ})$) là $H_i = E_{g(H_{i-1})}(x_i) \oplus H_{i-1} \oplus x_i$.

### Câu 145

Khi xây dựng hàm băm, "ánh xạ lựa chọn bit" ($g$) thường có vai trò:

- A. Nén dữ liệu đầu vào
- **B. Trộn các bit từ khóa và dữ liệu**
- C. Tạo giá trị IV
- D. Mã hóa từng khối

> **Đáp án đúng:** **B.** Trộn các bit từ khóa và dữ liệu
> *Căn cứ:* PDF gốc tô xanh B. *(Lưu ý kỹ thuật: trong sơ đồ Matyas-Meyer-Oseas / Miyaguchi-Preneel dùng DES, ánh xạ $g$ chuyển đổi trạng thái băm 64-bit $H_{i-1}$ sang khóa 56-bit cho hàm mã khối).*

### Câu 146

Kỹ thuật "bóng mờ" trong mật mã ngụy trang thường dùng để:

- A. Tạo hiệu ứng hình ảnh
- **B. Chèn thông tin bản quyền**
- C. Mã hóa dữ liệu
- D. Giảm kích thước file

> **Đáp án đúng:** **B.** Chèn thông tin bản quyền
> *Căn cứ:* Kỹ thuật "bóng mờ" (watermark / thủy vân số) trong giấu tin dùng để chèn thông tin xác thực/bản quyền vào tài liệu hoặc ảnh số.

### Câu 147

Trong sơ đồ xác thực dùng MDC và mã hóa, bên thu cần làm gì để kiểm tra tính toàn vẹn?

- **A. Giải mã giá trị băm và so sánh với băm tự tính**
- B. Gửi lại giá trị băm qua kênh an toàn
- C. Tạo khóa mới
- D. Xóa thông điệp đã giải mã

> **Đáp án đúng:** **A.** Giải mã giá trị băm và so sánh với băm tự tính
> *Căn cứ:* Vì bên gửi đã mã hóa giá trị băm và gửi kèm thông điệp, bên thu cần giải mã giá trị băm nhận được rồi so sánh với giá trị băm tự tính từ thông điệp.

### Câu 148

Chữ ký số kép (Double DS) trong SET yêu cầu USER gửi cho Ngân hàng thông tin nào?

- A. OI và PIMD
- **B. PI và OIMD**
- C. Cả OI và PI
- D. Chỉ DDS

> **Đáp án đúng:** **B.** PI và OIMD
> *Căn cứ:* Trong SET, USER gửi cho Ngân hàng thông tin thanh toán (PI), bản băm đơn hàng (OIMD) và chữ ký kép (DDS) để Ngân hàng xử lý thanh toán và xác thực DDS mà không biết chi tiết đơn hàng (OI).

### Câu 149

Trong hàm băm mật mã, tính chất "khó va chạm" yêu cầu:

- **A. Khó tìm hai đầu vào khác nhau có cùng giá trị băm**
- B. Khó tìm nghịch ảnh của một giá trị băm
- C. Dễ dàng tạo ra các va chạm
- D. Giá trị băm phải duy nhất cho mọi đầu vào

> **Đáp án đúng:** **A.** Khó tìm hai đầu vào khác nhau có cùng giá trị băm
> *Căn cứ:* Tính kháng va chạm (collision resistance) yêu cầu khó tìm được bất kỳ cặp $x \neq x'$ nào sao cho $h(x) = h(x')$.

### Câu 150

Trong sơ đồ Matyas-Meyer-Oseas, công thức tính $H_i$ là:

- **A.** $H_i = E(H_{i-1}, x_i) \oplus x_i$
- B. $H_i = E(x_i, H_{i-1}) \oplus H_{i-1}$
- C. $H_i = E(H_{i-1}, x_i) \oplus H_{i-1}$
- D. $H_i = E(x_i, H_{i-1}) \oplus x_i$

> **Đáp án đúng:** **A.** $H_i = E(H_{i-1}, x_i) \oplus x_i$
> *Căn cứ:* Trong Matyas-Meyer-Oseas, giá trị băm bước trước $H_{i-1}$ làm khóa (qua hàm $g$) để mã hóa khối dữ liệu $x_i$, sau đó XOR với $x_i$: $H_i = E_{g(H_{i-1})}(x_i) \oplus x_i$.

### Câu 151

Trong sơ đồ Davies-Meyer, giá trị $H_i$ được tính bằng:

- **A.** $H_i = E(x_i, H_{i-1}) \oplus H_{i-1}$
- B. $H_i = E(H_{i-1}, x_i) \oplus x_i$
- C. $H_i = E(x_i, H_{i-1}) \oplus x_i$
- D. $H_i = E(H_{i-1}, x_i) \oplus H_{i-1}$

> **Đáp án đúng:** **A.** $H_i = E(x_i, H_{i-1}) \oplus H_{i-1}$
> *Căn cứ:* Với quy ước $E(\text{khóa}, \text{bản rõ})$ nhất quán từ sơ đồ Miyaguchi-Preneel và Matyas-Meyer-Oseas, sơ đồ Davies-Meyer dùng khối thông điệp $x_i$ làm khóa để mã hóa $H_{i-1}$ rồi XOR với $H_{i-1}$. *(Lưu ý: PDF gốc tô xanh nhầm phương án D).*

### Câu 152

Mục đích của giá trị $IV$ (Init Vector) trong hàm băm là:

- A. Mã hóa khóa công khai
- **B. Khởi tạo giá trị băm đầu tiên để tránh tấn công**
- C. Tạo chữ ký số
- D. Xác thực MAC

> **Đáp án đúng:** **B.** Khởi tạo giá trị băm đầu tiên để tránh tấn công
> *Căn cứ:* $IV$ cung cấp giá trị khởi tạo ban đầu $H_0$ xác định cho chuỗi băm lặp.

### Câu 153

Trong MDC-2, đầu ra được tạo bằng cách:

- **A. Kết hợp hai nửa từ hai hàm băm độc lập**
- B. Áp dụng hàm băm hai lần liên tiếp
- C. Ghép giá trị IV với khối dữ liệu
- D. Sử dụng hai khóa khác nhau

> **Đáp án đúng:** **A.** Kết hợp hai nửa từ hai hàm băm độc lập
> *Căn cứ:* MDC-2 thực hiện hai nhánh nén song song với hai giá trị khởi tạo khác nhau, tráo đổi hai nửa kết quả ở mỗi bước và ghép lại thành đầu ra độ dài kép.

### Câu 154

Trong sơ đồ xác thực dùng MAC, khóa $k$ được dùng để:

- A. Mã hóa toàn bộ thông điệp
- **B. Tạo giá trị băm kết hợp với dữ liệu**
- C. Xác thực người gửi
- D. Giải mã thông điệp

> **Đáp án đúng:** **B.** Tạo giá trị băm kết hợp với dữ liệu
> *Căn cứ:* MAC tính toán thẻ xác thực (giá trị băm có khóa) từ thông điệp kết hợp với khóa bí mật $k$.

### Câu 155

Khi giải mã chữ ký RSA, công thức $h(m) = (DS_A)^{e_A} \bmod n_A$ dựa trên tính chất:

- A. $(m^e \bmod n)^d \bmod n = m$
- B. $(m^d \bmod n)^e \bmod n = m$
- **C.** $(h(m)^d \bmod n)^e \bmod n = h(m)$
- D. $(h(m)^e \bmod n)^d \bmod n = h(m)$

> **Đáp án đúng:** **C.** $(h(m)^d \bmod n)^e \bmod n = h(m)$
> *Căn cứ:* Người gửi tạo chữ ký $DS_A = h(m)^{d_A} \bmod n_A$; người nhận khôi phục giá trị băm bằng $(DS_A)^{e_A} \bmod n_A = (h(m)^{d_A} \bmod n_A)^{e_A} \bmod n_A = h(m)$.

### Câu 156

Trong SET, DDS (Double Digital Signature) được tạo bằng cách:

- A. Kết hợp hai chữ ký độc lập
- **B. Băm kết hợp OI và PI rồi ký**
- C. Mã hóa hai lần bằng khóa công khai
- D. Sử dụng hai hàm băm khác nhau

> **Đáp án đúng:** **B.** Băm kết hợp OI và PI rồi ký
> *Căn cứ:* $\text{DDS} = \text{Sign}_{K_{priv}}(h(h(\text{PI}) \| h(\text{OI})))$, tức băm kết hợp giá trị băm của OI và PI rồi ký số.

### Câu 157

Phương pháp "mã phát hiện sửa đổi" (MDC) KHÔNG dùng để:

- A. Đảm bảo tính toàn vẹn dữ liệu
- **B. Xác thực danh tính người gửi**
- C. Phát hiện thay đổi trái phép
- D. Tạo giá trị băm từ thông điệp

> **Đáp án đúng:** **B.** Xác thực danh tính người gửi
> *Căn cứ:* MDC là hàm băm không khóa nên bất kỳ ai cũng tính được; tự nó không thể xác thực danh tính người gửi.

### Câu 158

Trong bài toán tấn công ngày sinh nhật, công thức $k \approx \sqrt{2n\ln 2}$ áp dụng khi:

- **A. Xác suất va chạm là 50%**
- B. Xác suất va chạm là 25%
- C. Xác suất không va chạm là 50%
- D. Xác suất không va chạm là 25%

> **Đáp án đúng:** **A.** Xác suất va chạm là 50%
> *Căn cứ:* Công thức $k \approx \sqrt{2n\ln 2}$ (PDF gốc in thiếu dấu căn thành `2nln2`) cho số lượng mẫu thử xấp xỉ để xác suất xảy ra ít nhất một va chạm đạt $50\%$ (từ $1 - e^{-k^2/(2n)} = 0{,}5$).

### Câu 159

Trong sơ đồ Miyaguchi-Preneel, hàm $g$ có vai trò:

- A. Chọn bit từ khóa và dữ liệu
- **B. Nén dữ liệu đầu vào**
- C. Mã hóa khối dữ liệu
- D. Tạo giá trị IV

> **Đáp án đúng:** **B.** Nén dữ liệu đầu vào
> *Căn cứ:* PDF gốc tô xanh B. *(Lưu ý kỹ thuật: trong sơ đồ dùng DES, hàm $g$ ánh xạ trạng thái băm $H_{i-1}$ từ $n$-bit sang kích thước khóa $k$-bit của mã khối).*

### Câu 160

Độ dài đầu ra của hàm băm được tính bằng:

- **A.** Số thanh ghi $\times$ độ dài từ ($w$)
- B. Số bước xử lý $\times$ độ dài từ
- C. Số khối dữ liệu $\times$ độ dài từ
- D. Độ dài khóa $\times$ số thanh ghi

> **Đáp án đúng:** **A.** Số thanh ghi $\times$ độ dài từ ($w$)
> *Căn cứ:* Đầu ra hàm băm (MD5, SHA-1, SHA-256...) là phép ghép các thanh ghi trạng thái cuối cùng, nên độ dài bằng số thanh ghi nhân độ dài mỗi từ $w$ (vd SHA-256: $8 \times 32 = 256$ bit).

### Câu 161

Phương pháp "đánh dấu vật lý" (ví dụ: châm lỗ) nhằm mục đích:

- **A. Giấu thông tin trong vật mang**
- B. Tăng độ bền vật liệu
- C. Mã hóa dữ liệu
- D. Tạo chữ ký số

> **Đáp án đúng:** **A.** Giấu thông tin trong vật mang
> *Căn cứ:* Đánh dấu vật lý (châm lỗ nhỏ dưới các chữ cái trên văn bản/báo) là kỹ thuật giấu tin cổ điển (steganography) nhằm giấu thông tin trong vật mang.

### Câu 162

Khi xây dựng hàm băm, mật mã khối (ví dụ: DES) thường được dùng để:

- **A. Tạo độ phức tạp cho quá trình nén**
- B. Thay thế hàm băm truyền thống
- C. Giảm xác suất va chạm
- D. Tăng tốc độ xử lý

> **Đáp án đúng:** **A.** Tạo độ phức tạp cho quá trình nén
> *Căn cứ:* Mật mã khối được tận dụng làm lõi của hàm nén (compression function) nhờ tính xáo trộn/khuếch tán cao.

### Câu 163

Trong chữ ký số RSA, nếu dùng hàm băm không khóa, vấn đề chính là:

- A. Không thể xác thực người gửi
- **B. Bất kỳ ai cũng có thể tạo chữ ký giả mạo**
- C. Tốc độ xử lý chậm
- D. Độ dài chữ ký quá lớn

> **Đáp án đúng:** **B.** Bất kỳ ai cũng có thể tạo chữ ký giả mạo
> *Căn cứ:* PDF gốc tô xanh B. *(Lưu ý kỹ thuật: trên thực tế chữ ký số RSA vẫn dùng hàm băm không khóa rồi ký bằng khóa bí mật; việc giả mạo xảy ra nếu chỉ truyền giá trị băm không khóa mà không ký bằng khóa bí mật).*

### Câu 164

Trong SET, thông tin nào được USER gửi kèm PI đến Ngân hàng?

- A. OI và DDS
- **B. OIMD và DDS**
- C. PIMD và DDS
- D. Chỉ PI

> **Đáp án đúng:** **B.** OIMD và DDS
> *Căn cứ:* Trong SET, USER gửi cho Ngân hàng `PI`, `OIMD` và `DDS`. Ngân hàng tự tính `PIMD = h(PI)`, kết hợp với `OIMD` tính $h(\text{PIMD} \| \text{OIMD})$ để xác thực `DDS`. *(Lưu ý: PDF gốc tô xanh nhầm phương án C).*

### Câu 165

Giá trị $H_0$ trong hàm băm được gọi là:

- A. Khóa công khai
- **B. Vector khởi tạo (IV)**
- C. Giá trị băm trung gian
- D. Khóa bí mật

> **Đáp án đúng:** **B.** Vector khởi tạo (IV)
> *Căn cứ:* $H_0 = IV$ là vector khởi tạo ban đầu cho quá trình băm lặp.

### Câu 166

Tính chất "khó tìm nghịch ảnh" của hàm băm mật mã yêu cầu:

- **A.** Biết $h(x)$, khó tìm $x$
- B. Biết $x$, khó tìm $x' \neq x$ sao cho $h(x) = h(x')$
- C. Khó tìm bất kỳ cặp $x, x'$ nào có cùng giá trị băm
- D. Dễ dàng tính toán $h(x)$ từ $x$

> **Đáp án đúng:** **A.** Biết $h(x)$, khó tìm $x$
> *Căn cứ:* Đây là định nghĩa tính một chiều / kháng tiền ảnh (preimage resistance).

### Câu 167

Trong MDC độ dài đơn, mật mã khối (ví dụ: DES) được dùng để:

- A. Mã hóa từng khối dữ liệu
- **B. Tạo giá trị băm trung gian**
- C. Xác thực người dùng
- D. Tạo khóa động

> **Đáp án đúng:** **B.** Tạo giá trị băm trung gian
> *Căn cứ:* Ở mỗi bước lặp $i$, mật mã khối kết hợp $H_{i-1}$ và $x_i$ để tạo giá trị băm trung gian $H_i$.

### Câu 168

Phương pháp xác thực dùng MDC và kênh an toàn yêu cầu:

- A. Giá trị băm được mã hóa
- **B. Giá trị băm được gửi qua kênh riêng biệt**
- C. Sử dụng khóa công khai
- D. Chia sẻ khóa bí mật

> **Đáp án đúng:** **B.** Giá trị băm được gửi qua kênh riêng biệt
> *Căn cứ:* Trong sơ đồ MDC + kênh an toàn (authentic channel), thông điệp gửi qua kênh thường còn giá trị băm MDC gửi qua một kênh an toàn riêng biệt đảm bảo không bị sửa đổi.

### Câu 169

Trong tấn công ngày sinh nhật, nếu hàm băm có độ dài $n$-bit, xác suất 50% va chạm đạt được khi số lượng mẫu xấp xỉ:

- A. $\sqrt{n}$
- B. $\sqrt{2n}$
- C. $\sqrt{2n\ln 2}$
- **D.** $2^{n/2}$

> **Đáp án đúng:** **D.** $2^{n/2}$
> *Căn cứ:* Khi $n$ là số bit đầu ra, không gian băm có kích thước $N = 2^n$, do đó số mẫu thử để xác suất va chạm đạt 50% xấp xỉ $\sqrt{2N\ln 2} \approx 1{,}177 \cdot 2^{n/2} \sim 2^{n/2}$.

### Câu 170

Chức năng chính của MAC là:

- **A. Đảm bảo tính toàn vẹn và xác thực nguồn gốc thông điệp**
- B. Mã hóa dữ liệu nhạy cảm
- C. Tạo chữ ký số
- D. Giảm kích thước thông điệp

> **Đáp án đúng:** **A.** Đảm bảo tính toàn vẹn và xác thực nguồn gốc thông điệp
> *Căn cứ:* MAC (Message Authentication Code) vừa phát hiện sửa đổi dữ liệu (toàn vẹn) vừa chứng minh thông điệp đến từ bên nắm giữ khóa bí mật chung (xác thực nguồn gốc).

### Câu 171

Khi dùng DES trong MDC, khóa được xác định bằng:

- A. Giá trị IV
- **B. Khối dữ liệu đầu vào**
- C. Giá trị băm trước đó
- D. Khóa công khai

> **Đáp án đúng:** **B.** Khối dữ liệu đầu vào
> *Căn cứ:* Trong sơ đồ Davies-Meyer dùng DES, khối dữ liệu đầu vào $x_i$ đóng vai trò khóa của DES (còn trong Matyas-Meyer-Oseas và Miyaguchi-Preneel, khóa DES được tạo từ giá trị băm trước đó $H_{i-1}$).

### Câu 172

Trong sơ đồ xác thực dùng MAC, bước "xử lý CBC" nhằm:

- **A. Liên kết các khối dữ liệu với nhau**
- B. Tăng độ dài khóa
- C. Giảm xác suất va chạm
- D. Mã hóa toàn bộ thông điệp

> **Đáp án đúng:** **A.** Liên kết các khối dữ liệu với nhau
> *Căn cứ:* Chế độ CBC (Cipher Block Chaining) XOR khối bản rõ hiện tại với đầu ra mã hóa khối trước đó, tạo sự phụ thuộc chuỗi giữa mọi khối dữ liệu lên giá trị MAC cuối cùng.

### Câu 173

Mục tiêu chính của mật mã ngụy trang (steganography) là:

- **A. Ẩn sự tồn tại của thông tin**
- B. Mã hóa thông tin nhạy cảm
- C. Tạo chữ ký số
- D. Xác thực nguồn gốc

> **Đáp án đúng:** **A.** Ẩn sự tồn tại của thông tin
> *Căn cứ:* Khác với mật mã (cryptography — ẩn nội dung), giấu tin / mật mã ngụy trang (steganography) nhằm che giấu chính sự tồn tại của thông điệp bí mật.
