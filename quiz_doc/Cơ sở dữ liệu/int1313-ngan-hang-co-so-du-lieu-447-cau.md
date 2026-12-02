---
title: INT1313 — Ngân hàng Cơ sở dữ liệu (447 câu)
exam_question_count: 60
time_limit_minutes: 60
---

# INT1313 — Ngân hàng Cơ sở dữ liệu (447 câu)

> **Nguồn hợp nhất:** Gộp và loại trùng toàn bộ từ 3 nguồn `ôn tập 442 câu.txt` (Câu 1–442), `INT1313 CT01 làm bài 60 câu.txt` (bổ sung 3 câu riêng: Câu 443–445) và `daily_batch.txt` (bổ sung 2 câu riêng: Câu 446–447), dùng chung 150 sơ đồ ER/EER tại `web/public/quiz-assets/co-so-du-lieu/int1313-447/`.
>
> **Ghi chú biên tập:** Bộ đáp án và *Căn cứ* cho toàn bộ 447 câu đã được đối chiếu và rà soát đầy đủ (bao gồm công thức Toán học/Đại số quan hệ, phụ thuộc hàm/chuẩn hóa, SQL và kiểm tra trực tiếp toàn bộ 150 ảnh sơ đồ). Câu 274 hỗ trợ chọn nhiều đáp án (**A, B**); Câu 23 là câu thử nghiệm bị sót trong nguồn gốc; Câu 60 và Câu 149 có 4 đường dẫn ảnh thiếu trong bộ nguồn gốc đã được xử lý sạch để không phát sinh lỗi hiển thị.

---

## Phần 1 (Câu 1 – 50)

### Câu 1

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Giả sử Name là duy nhất trong STUDENT, Lấy Name của sinh viên KHÔNG đăng ký trong Semester='2025_Spring'.

- A. $\pi_{Name}(STUDENT \bowtie \sigma_{Semester='2025\_Spring'}(ENROLL))$
- B. $\pi_{Name}(STUDENT) \cap \pi_{Name}(STUDENT \bowtie \sigma_{Semester='2025\_Spring'}(ENROLL))$
- **C.** $\pi_{Name}(STUDENT) - \pi_{Name}(STUDENT \bowtie \sigma_{Semester='2025\_Spring'}(ENROLL))$
- D. $\pi_{Name}(\sigma_{Semester='2025\_Spring'}(STUDENT \bowtie ENROLL))$

> **Đáp án đúng:** **C.** $\pi_{Name}(STUDENT) - \pi_{Name}(STUDENT \bowtie \sigma_{Semester='2025\_Spring'}(ENROLL))$
> *Căn cứ:* Lấy tập Name của tất cả sinh viên rồi dùng phép hiệu (−) trừ đi tập Name của sinh viên có đăng ký trong học kỳ '2025_Spring' (vì giả sử Name là duy nhất nên trừ trực tiếp trên Name là chính xác).

### Câu 2

F={AB→C, C→D, D→E}. Mệnh đề nào không suy ra từ F?

- A. C→E
- B. AB→D
- C. AB→E
- **D. A→E**

> **Đáp án đúng:** **D.** A→E
> *Căn cứ:* Bao đóng `(A)+ = {A}` không chứa `E`, nên `A→E` không suy ra được từ `F`.

### Câu 3

PERSON có thể vừa STUDENT vừa là EMPLOYEE, đồng thời có thể tách biệt. STUDENT và EMPLOYEE có một số thuộc tính khác nhau. Thiết kế nào hỗ trợ chồng lấp tốt?

- A. Chỉ tạo 2 bảng STUDENT và EMPLOYEE với các thuộc tính khác nhau, không cần PERSON.
- **B. Tạo bảng PERSON, bảng STUDENT, và bảng EMPLOYEE, mỗi bảng con dùng PK/FK tham chiếu về PERSON.**
- C. Tạo một bảng PERSON(PID, Name, IsStudent BOOLEAN, IsEmployee BOOLEAN) không lưu thuộc tính riêng như Major hay Salary.
- D. Tạo một bảng PERSON với cột Type nhận 1 giá trị duy nhất.

> **Đáp án đúng:** **B.** Tạo bảng PERSON, bảng STUDENT, và bảng EMPLOYEE, mỗi bảng con dùng PK/FK tham chiếu về PERSON.
> *Căn cứ:* Với kế thừa chồng lấp (overlapping ISA) có thuộc tính riêng ở các lớp con, tạo bảng cha PERSON cùng hai bảng con STUDENT và EMPLOYEE dùng PK đồng thời là FK tham chiếu PERSON giúp tránh dư thừa dữ liệu và hỗ trợ một người thuộc cả hai vai trò.

### Câu 4

Cho mô tả: “Một khoa có nhiều lớp học, mỗi lớp học thuộc một khoa”. Khi chuyển sang mô hình quan hệ, khóa ngoại sẽ đặt ở đâu?

- A. Đặt trong bảng trung gian
- B. Không cần khóa ngoại
- C. Đặt trong bảng Khoa
- **D. Đặt trong bảng Lớp**

> **Đáp án đúng:** **D.** Đặt trong bảng Lớp
> *Căn cứ:* Đây là quan hệ 1–N từ Khoa (1) sang Lớp (N). Khi ánh xạ sang mô hình quan hệ, khóa chính của bảng phía 1 (Khoa) được đặt làm khóa ngoại trong bảng phía N (Lớp).

### Câu 5

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→E, E→C}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. 3NF
- B. chỉ 1NF
- **C. 2NF (nhưng không phải 3NF)**
- D. BCNF

> **Đáp án đúng:** **C.** 2NF (nhưng không phải 3NF)
> *Căn cứ:* Khóa ứng viên duy nhất là `AB`. Không có phụ thuộc bộ phận nào vào `A` hoặc `B` riêng lẻ nên đạt **2NF**; tồn tại các phụ thuộc bắc cầu `C→D`, `D→E`, `E→C` trên thuộc tính không khóa nên vi phạm 3NF.

### Câu 6

Dependent là thực thể yếu của Employee. Ánh xạ đúng là:

- A. DEP(EmpID, DepName PK), không FK
- B. EMP_DEP(EmpID, DepName PK)
- **C. EMP(EmpID PK); DEP(EmpID FK, DepName, BirthDate, PK(EmpID,DepName))**
- D. EMP(EmpID PK, DepName); DEP(DepName PK)

> **Đáp án đúng:** **C.** EMP(EmpID PK); DEP(EmpID FK, DepName, BirthDate, PK(EmpID,DepName))
> *Căn cứ:* Thực thể yếu Dependent được ánh xạ thành bảng DEP chứa khóa ngoại EmpID tham chiếu tới EMP kết hợp với khóa bộ phận DepName tạo thành khóa chính ghép PK(EmpID, DepName).

### Câu 7

Given the following ERD, the correct mapping is: ( Cho lược đồ ERD. Ánh xạ đúng là: )

![Sơ đồ câu 7](/quiz-assets/co-so-du-lieu/int1313-447/1765551612031_De_A.28.png)

- A. COMPANY(CompID PK) EMPLOYEE(CompID FK→COMPANY, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, FK(CompID,EmpID)→EMPLOYEE, PK(EmpID, DepName)) INSURANCE(CompID, EmpID, DepName, InsuranceType, FK(CompID,EmpID,DepName)→DEPENDENT, PK(DepName, InsuranceType))
- **B. COMPANY(CompID PK) EMPLOYEE(CompID FK→COMPANY, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, FK(CompID,EmpID)→EMPLOYEE, PK(CompID, EmpID, DepName)) INSURANCE(CompID, EmpID, DepName, InsuranceType, FK(CompID,EmpID,DepName)→DEPENDENT, PK(CompID, EmpID, DepName, InsuranceType))**
- C. COMPANY(CompID PK) EMPLOYEE(CompID, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, PK(CompID, EmpID, DepName)) INSURANCE(CompID , EmpID, DepName, InsuranceType, PK(CompID, EmpID, DepName, InsuranceType))
- D. COMPANY(CompID PK) EMPLOYEE(CompID FK, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID FK, EmpID FK, DepName, PK(CompID, EmpID, DepName)) INSURANCE(CompID FK, EmpID FK, DepName FK, InsuranceType, PK(CompID, EmpID, DepName, InsuranceType))

> **Đáp án đúng:** **B.** COMPANY(CompID PK) EMPLOYEE(CompID FK→COMPANY, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, FK(CompID,EmpID)→EMPLOYEE, PK(CompID, EmpID, DepName)) INSURANCE(CompID, EmpID, DepName, InsuranceType, FK(CompID,EmpID,DepName)→DEPENDENT, PK(CompID, EmpID, DepName, InsuranceType))
> *Căn cứ:* Chuỗi thực thể yếu lồng nhau Company → Employee → Dependent → Insurance đòi hỏi mỗi thực thể yếu kế thừa đầy đủ khóa chính của thực thể chủ làm khóa ngoại tổng hợp (composite FK) và ghép với khóa bộ phận của mình tạo thành khóa chính tổng hợp.

### Câu 8

Giả sử ta có quan hệ R(A, B) và một tập giá trị B trong quan hệ S(B).

Giá trị A nào dưới đây được chọn theo tiêu chí: “A phải kết hợp với tất cả các giá trị B có trong S”?

- A. Các cặp (A, B) không xuất hiện trong S
- **B. Các giá trị A xuất hiện cùng mọi giá trị B trong S**
- C. Các giá trị A xuất hiện với ít nhất một giá trị B trong S
- D. Các giá trị B xuất hiện với mọi giá trị A trong R

> **Đáp án đúng:** **B.** Các giá trị A xuất hiện cùng mọi giá trị B trong S
> *Căn cứ:* Đây là định nghĩa của phép chia quan hệ R ÷ S: chọn mọi giá trị A trong R mà với mọi giá trị B thuộc S thì cặp (A, B) đều xuất hiện trong R.

### Câu 9

Tuổi (Age) của PERSON được tính từ BirthDate. Theo nguyên tắc khi ánh xạ, cách đúng là?

- **A. Không lưu Age; chỉ lưu BirthDate và tính Age khi cần.**
- B. Tạo bảng AGE(PID PK, Age).
- C. Lưu Age và BirthDate; đồng bộ bằng trigger là bắt buộc trong mô hình quan hệ.
- D. Lưu Age trực tiếp trong PERSON để truy vấn nhanh.

> **Đáp án đúng:** **A.** Không lưu Age; chỉ lưu BirthDate và tính Age khi cần.
> *Căn cứ:* Age là thuộc tính dẫn xuất tính được từ BirthDate. Theo nguyên tắc ánh xạ chuẩn, không lưu thuộc tính dẫn xuất trong bảng cơ sở mà tính khi truy vấn để tránh dư thừa và bất nhất dữ liệu.

### Câu 10

R(A,B,C,D), F={A→B, C→D}. Khóa ứng viên là?

- A. A
- **B. AC**
- C. C
- D. AD

> **Đáp án đúng:** **B.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 11

F={AB→C, C→E, E→D}. Tính (AB)⁺.

- A. {A,B,C}
- B. {A,B,D}
- **C. {A,B,C,E,D}**
- D. {A,B,C,E}

> **Đáp án đúng:** **C.** {A,B,C,E,D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E}`.

### Câu 12

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 12](/quiz-assets/co-so-du-lieu/int1313-447/1766571105687_INT1313_DT_000030.drawio.png)

- **A. DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK→DOCTOR, ClinicID FK→CLINIC, DayOfWeek, StartTime, EndTime, PK(DID, ClinicID, DayOfWeek, StartTime))**
- B. DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK, ClinicID FK, DayOfWeek, PK(DayOfWeek))
- C. DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name, DID FK); WORKS_AT(DID FK, ClinicID FK, Schedule TEXT, PK(DID,ClinicID))
- D. DOCTOR(DID PK, Name, ClinicID FK); CLINIC(ClinicID PK, Name); SCHEDULE(DayOfWeek, StartTime, EndTime, DID FK)

> **Đáp án đúng:** **A.** DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK→DOCTOR, ClinicID FK→CLINIC, DayOfWeek, StartTime, EndTime, PK(DID, ClinicID, DayOfWeek, StartTime))
> *Căn cứ:* Quan hệ M:N works_at giữa Clinic và Doctor được ánh xạ thành bảng trung gian WORKS_AT chứa khóa ngoại DID, ClinicID, đồng thời tách thuộc tính phức hợp Schedule thành các cột đơn DayOfWeek, StartTime, EndTime với khóa chính PK(DID, ClinicID, DayOfWeek, StartTime).

### Câu 13

Cho quan hệ R(A,B,C), F={AB→C, C→B}. Tập khóa ứng viên là?

- A. {C}
- B. {A}
- **C. {AB, AC}**
- D. {A,B,C}

> **Đáp án đúng:** **C.** {AB, AC}
> *Căn cứ:* Tính bao đóng cho thấy `AB`, `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 14

Cho R(A,B,C,D,E,F), F = {AB→C, C→A, A→D, D→E, E→F}. Bao đóng (BC)+ là:

- A. {A, B, C}
- B. {A, B, C, D, E}
- C. {B, C, D, E, F}
- **D. {A, B, C, D, E, F}**

> **Đáp án đúng:** **D.** {A, B, C, D, E, F}
> *Căn cứ:* Từ `{B, C}`, áp dụng `C→A` được `{A, B, C}`, tiếp theo `A→D`, `D→E`, `E→F` suy ra `(BC)+ = {A, B, C, D, E, F}`.

### Câu 15

F={A→BC, B→D, C→E}. $A^+$là?

- A. {A,B,D}
- **B. {A,B,C,D,E}**
- C. {A,B,C}
- D. {A,C,E}

> **Đáp án đúng:** **B.** {A,B,C,D,E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E}`.

### Câu 16

ERD: Product có thuộc tính đa trị Tag. Chọn ánh xạ đúng.

- A. PRODUCT(PID PK, Tags TEXT)
- B. PRODUCT(PID PK, Tag1, Tag2, Tag3)
- C. TAG(Tag PK); PRODUCT(PID PK, Tag FK)
- **D. PRODUCT(PID PK, ...); PRODUCT_TAG(PID FK, Tag, PK(PID,Tag))**

> **Đáp án đúng:** **D.** PRODUCT(PID PK, ...); PRODUCT_TAG(PID FK, Tag, PK(PID,Tag))
> *Căn cứ:* Thuộc tính đa trị Tag của Product được tách thành bảng riêng PRODUCT_TAG(PID FK, Tag) với khóa chính ghép PK(PID, Tag) để đảm bảo chuẩn 1NF.

### Câu 17

Given R(A,B,C,D,E), F = {A→BC, B→D, A→D, CD→E}. Which FD is redundant in F? (Cho R(A,B,C,D,E), F = {A→BC, B→D, A→D, CD→E}. Phụ thuộc hàm nào dư thừa?)

- A. CD→E
- B. A→BC
- **C. A→D**
- D. B→D

> **Đáp án đúng:** **C.** A→D
> *Căn cứ:* Khi loại `A→D` khỏi `F`, phần còn lại vẫn suy diễn được vế phải của nó (qua tính bắc cầu / phân rã), nên `A→D` là phụ thuộc hàm dư thừa.

### Câu 18

Given R(A,B,C,D) with F = { AB→C, B→C, C→D }. Considering the functional dependencies in F, which of the following attributes is extraneous on the left-hand side of a functional dependency ? ( Cho R(A,B,C,D) với F = { AB→C, B→C, C→D }. Xét các phụ thuộc hàm trong F, thuộc tính nào sau đây là thừa ở vế trái của một phụ thuộc hàm ? )

- **A. A trong AB→C**
- B. B trong AB→C
- C. Không có thuộc tính nào thừa ở vế trái
- D. C trong C→D

> **Đáp án đúng:** **A.** A trong AB→C
> *Căn cứ:* Vì đã có `B→C`, từ `{B}` tự suy ra `C` (suy ra `B` đủ dùng cho `AB→C`), do đó thuộc tính `A` ở vế trái của `AB→C` là dư thừa.

### Câu 19

F={A→BC, C→D, D→E}. $A^+$ là?

- A. {A,B,C}
- **B. {A,B,C,D,E}**
- C. {A,B,D}
- D. {A,D,E}

> **Đáp án đúng:** **B.** {A,B,C,D,E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E}`.

### Câu 20

Cho quan hệ R(A,B,C,D), F={A→B, B→C, C→D}. Dạng chuẩn cao nhất mà quan hệ đáp ứng là?

- A. 3NF (không BCNF)
- **B. 2NF (không 3NF)**
- C. BCNF
- D. 1NF

> **Đáp án đúng:** **B.** 2NF (không 3NF)
> *Căn cứ:* Khóa ứng viên: `A`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `B→C` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 21

Với F={A→B, B→C}. Phụ thuộc nào được suy ra từ F?

- A. C→B
- B. C→A
- C. AB→A
- **D. A→C**

> **Đáp án đúng:** **D.** A→C
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C}` chứa `C`, nên suy ra được `A→C`.

### Câu 22

Cho quan hệ R(A,B,C,D), F={A→B, C→D}. Khóa ứng viên là?

- A. C
- B. AD
- C. A
- **D. AC**

> **Đáp án đúng:** **D.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 23

Đây là chỉ dẫn![Sơ đồ câu 23](/quiz-assets/co-so-du-lieu/int1313-447/1763737177036_Screenshot_2025-11-21_090919.png)

- A. Đây là đáp án 2 $\sigma_{a>5}(projection)\bowtie\cup\cap$
- **B.** Đây là đáp án 1![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1763737195556_Screenshot_2025-11-04_201808.png)
- C. Đáp án 4
- D. Đáp án 3

> **Đáp án đúng:** **B.** Đây là đáp án 1![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1763737195556_Screenshot_2025-11-04_201808.png)
> *Căn cứ:* Câu hỏi thử nghiệm/placeholder bị sót trong ngân hàng gốc (ảnh đính kèm là ảnh chụp màn hình cài đặt đề thi; không có nội dung chuyên môn CSDL — tạm đặt đáp án B tương ứng "Đây là đáp án 1").

### Câu 24

Cho ERD:

![Sơ đồ câu 24](/quiz-assets/co-so-du-lieu/int1313-447/1763118687752_INT1313_S5_427602.png)

Chọn ánh xạ thể hiện đúng quan hệ.

- A. DOCTOR(DoctorID PK); PATIENT(PatientID PK); MED(MedID PK, Dose, Date)
- B. PRESC(DoctorID, PatientID, PK(DoctorID,PatientID)); MED(MedID PK)
- C. DOCTOR_PATIENT(DoctorID FK, PatientID FK, PK(DoctorID,PatientID)); PRESC(MedID FK, Dose, Date)
- **D. PRESCRIPTION(DoctorID FK, PatientID FK, MedID FK, Dose, Date, PK(DoctorID,PatientID,MedID,Date))**

> **Đáp án đúng:** **D.** PRESCRIPTION(DoctorID FK, PatientID FK, MedID FK, Dose, Date, PK(DoctorID,PatientID,MedID,Date))
> *Căn cứ:* Quan hệ bậc ba prescribes giữa Doctor, Patient và Medication (có thuộc tính Dose, Date) được ánh xạ thành một bảng riêng PRESCRIPTION chứa khóa ngoại tham chiếu cả 3 thực thể cùng các thuộc tính quan hệ và khóa chính tổ hợp PK(DoctorID, PatientID, MedID, Date).

### Câu 25

ERD:

![Sơ đồ câu 25](/quiz-assets/co-so-du-lieu/int1313-447/1766677044899_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. COURSE(CID PK, Title); SEMESTER(SemID PK, Name); INSTRUCTOR(IID PK, Name); OFFERING(CID FK→COURSE(CID), SemID FK→SEMESTER(SemID), Room, IID FK→INSTRUCTOR(IID) NOT NULL, PK(CID,SemID,IID))
- B. COURSE(CID PK, Title); SEMESTER(SemID PK, Name); OFFERING(CID FK→COURSE(CID), SemID FK→SEMESTER(SemID), Room, PK(CID,SemID)); INSTRUCTOR(IID PK, Name); TEACH(IID FK→INSTRUCTOR(IID), SemID FK→SEMESTER(SemID), PK(SemID))
- **C. COURSE(CID PK, Title); SEMESTER(SemID PK, Name); INSTRUCTOR(IID PK, Name); OFFERING(CID FK→COURSE(CID), SemID FK→SEMESTER(SemID), Room, IID FK→INSTRUCTOR(IID) NOT NULL, PK(CID, SemID))**
- D. COURSE; COURSE(CID PK, Title); SEMESTER(SemID PK, Name); INSTRUCTOR(IID PK, Name); OFFERING(CID FK→COURSE(CID), SemID FK→SEMESTER(SemID), Room, PK(CID,SemID)); TEACH(IID FK→INSTRUCTOR(IID), CID FK→COURSE(CID))

> **Đáp án đúng:** **C.** COURSE(CID PK, Title); SEMESTER(SemID PK, Name); INSTRUCTOR(IID PK, Name); OFFERING(CID FK→COURSE(CID), SemID FK→SEMESTER(SemID), Room, IID FK→INSTRUCTOR(IID) NOT NULL, PK(CID, SemID))
> *Căn cứ:* Quan hệ Offering giữa Course (N) và Semester (M) có thuộc tính Room tạo thành bảng OFFERING với PK(CID, SemID); giảng viên phụ trách bắt buộc (nét đôi tới Instructor) được ánh xạ bằng khóa ngoại IID FK→INSTRUCTOR(IID) NOT NULL.

### Câu 26

Cho R(A,B,C,D,E), F = {A→BC, A→B, B→D, D→E}. Phụ thuộc hàm nào dư thừa?

- A. B→D
- B. D→E
- **C. A→B**
- D. A→BC

> **Đáp án đúng:** **C.** A→B
> *Căn cứ:* Theo luật tách (decomposition), từ `A→BC` suy ra ngay được `A→B` và `A→C`, nên `A→B` là phụ thuộc hàm dư thừa.

### Câu 27

Cho R(A,B,C,D), F = {A→B, C→D}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. 2NF
- B. BCNF
- **C. chỉ 1NF**
- D. 3NF

> **Đáp án đúng:** **C.** chỉ 1NF
> *Căn cứ:* Khóa ứng viên duy nhất là `AC`. Cả `A→B` và `C→D` đều là phụ thuộc bộ phận của thuộc tính không khóa vào tập con thực sự của khóa `AC` ⇒ `R` vi phạm 2NF và chỉ đạt **1NF**.

### Câu 28

Given STUDENT(SID, Name, Major, GPA). Get (SID, Name) of students whose Major being 'CS'. Which relational algebra expression is correct?

( Cho STUDENT(SID, Name, Major, GPA). Lấy (SID, Name) của sinh viên có Major là 'CS'. Biểu thức đại số quan hệ nào đúng? )

- A. $\sigma_{Major='CS'}(\pi_{SID,Name}(STUDENT))$
- B. $\pi_{SID,Name}(STUDENT)$
- C. $\sigma_{Major='CS'}(STUDENT)$
- **D.** $\pi_{SID,Name}(\sigma_{Major='CS'}(STUDENT))$

> **Đáp án đúng:** **D.** $\pi_{SID,Name}(\sigma_{Major='CS'}(STUDENT))$
> *Căn cứ:* Phải thực hiện phép chọn σ_{Major='CS'}(STUDENT) trước khi chiếu π_{SID,Name}, vì nếu chiếu trước thì thuộc tính Major bị loại bỏ và không thể lọc.

### Câu 29

Given the following ERD, which mapping is correct? ( Cho lược đồ ERD. Ánh xạ đúng là: )

![Sơ đồ câu 29](/quiz-assets/co-so-du-lieu/int1313-447/1765633227238_De_B.28.png)

- A. COMPANY(CompID PK) EMPLOYEE(CompID, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, PK(CompID, EmpID, DepName)) INSURANCE(CompID , EmpID, DepName, InsuranceType, PK(CompID, EmpID, DepName, InsuranceType))
- B. COMPANY(CompID PK) EMPLOYEE(CompID FK, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID FK, EmpID FK, DepName, PK(CompID, EmpID, DepName)) INSURANCE(CompID FK, EmpID FK, DepName FK, InsuranceType, PK(CompID, EmpID, DepName, InsuranceType))
- **C. COMPANY(CompID PK) EMPLOYEE(CompID FK→COMPANY, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, FK(CompID,EmpID)→EMPLOYEE, PK(CompID, EmpID, DepName)) INSURANCE(CompID, EmpID, DepName, InsuranceType, FK(CompID,EmpID,DepName)→DEPENDENT, PK(CompID, EmpID, DepName, InsuranceType))**
- D. COMPANY(CompID PK) EMPLOYEE(CompID FK→COMPANY, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, FK(CompID,EmpID)→EMPLOYEE, PK(EmpID, DepName)) INSURANCE(CompID, EmpID, DepName, InsuranceType, FK(CompID,EmpID,DepName)→DEPENDENT, PK(DepName, InsuranceType))

> **Đáp án đúng:** **C.** COMPANY(CompID PK) EMPLOYEE(CompID FK→COMPANY, EmpID, PK(CompID, EmpID)) DEPENDENT(CompID, EmpID, DepName, FK(CompID,EmpID)→EMPLOYEE, PK(CompID, EmpID, DepName)) INSURANCE(CompID, EmpID, DepName, InsuranceType, FK(CompID,EmpID,DepName)→DEPENDENT, PK(CompID, EmpID, DepName, InsuranceType))
> *Căn cứ:* Cùng lược đồ chuỗi thực thể yếu lồng nhau Company → Employee → Dependent → Insurance như câu 7: mỗi bảng yếu phải có khóa ngoại tổng hợp tham chiếu khóa chính của bảng chủ trực tiếp và khóa chính gồm toàn bộ khóa chính bảng chủ kết hợp khóa bộ phận.

### Câu 30

Cho quan hệ R(A,B,C), F={A↔B, B→C}. Dạng chuẩn cao nhất mà quan hệ đáp ứng là?

- **A. BCNF**
- B. 1NF
- C. 2NF
- D. 3NF

> **Đáp án đúng:** **A.** BCNF
> *Căn cứ:* Khóa ứng viên: `A, B`. Mọi phụ thuộc hàm không tầm thường đều có vế trái là siêu khóa nên đạt chuẩn **BCNF**.

### Câu 31

Let R(A,B,C,D,E), F = {C→A, AD→B, B→E, CE→D}. What is C+? (Cho R(A,B,C,D,E), F = {C→A, AD→B, B→E, CE→D}. Bao đóng C+ là:)

- A. {C}
- **B. {A, C}**
- C. {A, B, C}
- D. {A, C, D, E}

> **Đáp án đúng:** **B.** {A, C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C}`, thu được `(C)+ = {A, C}`.

### Câu 32

Cho R(A,B,C,D,E), F = {AB→C, C→B, B→D, D→E}. Phân rã BCNF (lossless) đúng là:

- A. {R1(A,B), R2(B,C), R3(C,D), R4(D,E)}
- B. {R1(A,B,C), R2(B,D,E)}
- **C. {R1(D,E), R2(B,D), R3(B,C), R4(A,C)}**
- D. {R1(B,C,D), R2(A,B,E)}

> **Đáp án đúng:** **C.** {R1(D,E), R2(B,D), R3(B,C), R4(A,C)}
> *Căn cứ:* Tách tuần tự các phụ thuộc vi phạm BCNF: tách `D→E` được `R1(D,E)`, tách `B→D` được `R2(B,D)`, tách `C→B` được `R3(B,C)`, phần còn lại là `R4(A,C)`. Mọi lược đồ con đều chỉ có 2 thuộc tính nên đạt BCNF và kết nối không mất thông tin.

### Câu 33

Given R(A,B,C,D,E) with F = { AB→C, C→D, DE→A, B→E }. What is the closure of the attribute set {A,B}, i.e., (AB)+? ( Cho R(A,B,C,D,E) với F = { AB→C, C→D, DE→A, B→E }. Bao đóng của tập {A,B}, tức (AB)+, là: )

- A. {A, B, C, E}
- B. {A, B, C}
- C. {A, B, C, D}
- **D. {A, B, C, D, E}**

> **Đáp án đúng:** **D.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E}`.

### Câu 34

Cho R(A,B,C,D,E,F), F = {AD→B, B→C, C→E, E→F}. Bao đóng (AD)+ là:

- A. {A, C, D, E, F}
- **B. {A, B, C, D, E, F}**
- C. {A, B, C, D, E}
- D. {A, B, D}

> **Đáp án đúng:** **B.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, D}`, thu được `(AD)+ = {A, B, C, D, E, F}`.

### Câu 35

Cho ERD:

![Sơ đồ câu 35](/quiz-assets/co-so-du-lieu/int1313-447/1763223911767_INT1313_S5_031135.png)

Hãy chọn lược đồ quan hệ đúng.

- A. STUDENT(SID PK); COURSE(CID PK, SID FK)
- B. STUDENT_COURSE(SID PK, CID PK, EnrollmentDate); COURSE(CID PK)
- **C. STUDENT(SID PK); COURSE(CID PK); ENROLL(SID FK, CID FK, EnrollmentDate, PK(SID,CID))**
- D. STUDENT(SID PK, CID FK); COURSE(CID PK)

> **Đáp án đúng:** **C.** STUDENT(SID PK); COURSE(CID PK); ENROLL(SID FK, CID FK, EnrollmentDate, PK(SID,CID))
> *Căn cứ:* Quan hệ nhiều-nhiều enrolls giữa Student và Course có thuộc tính EnrollmentDate được ánh xạ thành hai bảng thực thể STUDENT, COURSE và bảng trung gian ENROLL(SID FK, CID FK, EnrollmentDate, PK(SID, CID)).

### Câu 36

Cho R(A,B,C,D,E,F), F = {A→B, B→C, CD→E, E→F}. Khóa ứng viên (khoá dự bị) của R là:

- A. AC
- B. ABD
- C. BD
- **D. AD**

> **Đáp án đúng:** **D.** AD
> *Căn cứ:* Tính bao đóng cho thấy `AD` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E, F}`.

### Câu 37

Cho ERD:

![Sơ đồ câu 37](/quiz-assets/co-so-du-lieu/int1313-447/1764122713160_image.png)

Quan hệ nào dưới đây thể hiện ERD trên?

- **A. LIB(LID PK); BOOK(BID PK, LID FK→LIB)**
- B. BOOK(BID PK); LIB(LID PK, BID)
- C. LIB(LID PK, BID)
- D. LIB_BOOK(LID,BID)

> **Đáp án đúng:** **A.** LIB(LID PK); BOOK(BID PK, LID FK→LIB)
> *Căn cứ:* Lược đồ thể hiện quan hệ 1:N từ Library (mũi tên = 1) đến Book (chân chim = N), nên khóa chính LID của phía 1 được đưa sang làm khóa ngoại trong bảng phía N: BOOK(BID PK, LID FK→LIB).

### Câu 38

ERD:

![Sơ đồ câu 38](/quiz-assets/co-so-du-lieu/int1313-447/1766676956560_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- **A. CITIZEN(CID PK, Name); PASSPORT(PassportNo PK, Type, IssueDate, CID FK→CITIZEN(CID) NOT NULL UNIQUE)**
- B. CITIZEN(CID PK, Name, IssueDate, PassportNo FK→PASSPORT(PassportNo) UNIQUE); PASSPORT(PassportNo PK, Type)
- C. CITIZEN(CID PK, Name); PASSPORT(PassportNo PK, Type); OWNS(CID FK→CITIZEN(CID), PassportNo FK→PASSPORT(PassportNo), IssueDate, PK(CID))
- D. CITIZEN(CID PK, Name, PassportNo FK→PASSPORT(PassportNo) NOT NULL); PASSPORT(PassportNo PK, Type, IssueDate)

> **Đáp án đúng:** **A.** CITIZEN(CID PK, Name); PASSPORT(PassportNo PK, Type, IssueDate, CID FK→CITIZEN(CID) NOT NULL UNIQUE)
> *Căn cứ:* Quan hệ 1:1 Owns có tham gia toàn phần (nét đôi) ở phía Passport và bán phần ở phía Citizen, nên đưa khóa ngoại CID (NOT NULL UNIQUE) cùng thuộc tính IssueDate vào bảng PASSPORT để tránh giá trị NULL và bảo toàn ràng buộc 1:1.

### Câu 39

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→E}. Phụ thuộc hàm nào suy ra được?

- A. A→E
- B. B→E
- C. E→A
- **D. AB→E**

> **Đáp án đúng:** **D.** AB→E
> *Căn cứ:* Bao đóng `(AB)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `AB→E`.

### Câu 40

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→E, E→B}. Bao đóng (AB)+ là:

- **A. {A, B, C, D, E}**
- B. {A, B, C}
- C. {A, B, D, E}
- D. {A, B, C, D}

> **Đáp án đúng:** **A.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E}`.

### Câu 41

Trong ER, thuộc tính đa trị Phone của thực thể Employee nên được ánh xạ sang mô hình quan hệ như thế nào?

- A. Thêm các cột Phone1, Phone2, Phone3 vào bảng EMPLOYEE
- **B. Tạo bảng EMP_PHONE(EID, Phone), PK(EID, Phone), EID là FK→EMPLOYEE**
- C. Tạo bảng PHONE(Phone PK), không dùng FK tới EMPLOYEE
- D. Lưu tất cả số điện thoại trong một cột TEXT duy nhất PhoneList

> **Đáp án đúng:** **B.** Tạo bảng EMP_PHONE(EID, Phone), PK(EID, Phone), EID là FK→EMPLOYEE
> *Căn cứ:* Thuộc tính đa trị Phone của Employee được ánh xạ thành bảng phụ EMP_PHONE(EID, Phone) với EID là khóa ngoại tham chiếu EMPLOYEE và khóa chính ghép PK(EID, Phone).

### Câu 42

F={A→B, B→C, C→A}. $A^+$là?

- A. {A}
- B. {A,B}
- **C. {A,B,C}**
- D. {B,C}

> **Đáp án đúng:** **C.** {A,B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C}`.

### Câu 43

Project management: each Employee can work on many Projects, each Project can have many Employees. The relationship stores Role and Hours. Which design is most suitable? (

Quản lý dự án: Mỗi Employee có thể làm việc cho nhiều Project, và một project có thể có nhiều Employee, quan hệ có thuộc tính Role, Hours. Lược đồ nào phù hợp nhất?)

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632705674_De_B.2.c.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632710113_De_B.2.b.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632702004_De_B.2.d.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632715067_De_B.2.a.png)

> **Đáp án đúng:** **C.** Sơ đồ ER biểu diễn quan hệ nhiều-nhiều với ký hiệu chân chim ở cả hai phía Employee và Project qua liên kết work có hai thuộc tính Role và Hours.
> *Căn cứ:* Đề bài yêu cầu quan hệ M:N giữa Employee và Project cùng hai thuộc tính quan hệ Role và Hours; chỉ phương án này có ký hiệu chân chim (nhiều) ở cả hai đầu thực thể.

### Câu 44

Cho ERD:

![Sơ đồ câu 44](/quiz-assets/co-so-du-lieu/int1313-447/1763223654477_INT1313_S5_354915.png)

Hãy chọn lược đồ tương ứng.

- A. COURSE(CID PK); SYLLABUS(SID PK) và bảng trung gian COURSE_SYLLABUS
- B. COURSE(CID PK); SYLLABUS(SID PK, CID FK) và bỏ ràng buộc 1–1
- C. COURSE(CID PK, SID FK); SYLLABUS(SID PK, ...) nhưng không UNIQUE
- **D. COURSE(CID PK, SyllabusID UNIQUE/FK→SYLLABUS); SYLLABUS(SID PK, ...)**

> **Đáp án đúng:** **D.** COURSE(CID PK, SyllabusID UNIQUE/FK→SYLLABUS); SYLLABUS(SID PK, ...)
> *Căn cứ:* Lược đồ có mũi tên ở cả hai phía Course và Syllabus biểu diễn quan hệ 1:1, ánh xạ đúng bằng cách đặt khóa ngoại tham chiếu bảng còn lại kèm ràng buộc UNIQUE: COURSE(CID PK, SyllabusID UNIQUE/FK→SYLLABUS).

### Câu 45

Cho quan hệ STUDENT(SID, Name, Major, GPA) lưu trữ thông tin của sinh viên, COURSE(CID, Title, Dept) lưu trữ thông tin môn học, ENROLL(SID, CID, Semester, Grade) lưu trữ thông tin đăng ký học. Lấy SID của các sinh viên đã đăng ký ít nhất một học phần thuộc khoa Dept = 'CS'. Biểu thức đại số quan hệ nào sau đây là đúng?

- A. $\pi_{SID}​(\sigma_{Dept='CS'}​(COURSE))$
- B. $\pi_{SID}​(\sigma_{Dept='CS'}​(STUDENT \bowtie ENROLL))$
- C. $\pi_{SID}​(ENROLL \bowtie COURSE)$
- **D.** $\pi_{SID}(\sigma_{Dept=′CS′}(ENROLL \bowtie COURSE))$

> **Đáp án đúng:** **D.** $\pi_{SID}(\sigma_{Dept=′CS′}(ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên ENROLL ⋈ COURSE theo CID, lọc các học phần thuộc Dept='CS' rồi chiếu SID để lấy mã sinh viên đã đăng ký ít nhất một môn khoa CS.

### Câu 46

F={AB→C, BC→D, CD→A, AD→B}. Khẳng định nào dưới đây là đúng?

- A. Chỉ AB là khóa
- B. Chỉ BC là khóa
- C. Không có khóa
- **D. Mọi vế trái là khóa**

> **Đáp án đúng:** **D.** Mọi vế trái là khóa
> *Căn cứ:* Kiểm tra bao đóng từng vế trái: `(AB)+ = (BC)+ = (CD)+ = (AD)+ = {A, B, C, D}`, nên mọi vế trái đều là khóa.

### Câu 47

Cho hình ERD, hỏi đây là loại mối quan hệ nào?

$$\fbox{\textbf{NHANVIEN}} \rule{1.5cm}{0.4pt} \Big\langle \text{thamgia} \Big\rangle \rule{1.5cm}{0.4pt} \fbox{\textbf{DUAN}}$$

Trong đó:

- $\Big\langle \text{XXXX} \Big\rangle$: quan hệ

- **A. N–N**
- B. 1–1
- C. Tự liên kết
- D. 1–N

> **Đáp án đúng:** **A.** N–N
> *Căn cứ:* Sơ đồ gốc là NHANVIEN — <thamgia> — DUAN (hai thực thể phân biệt nối bằng đường thẳng không mũi tên trong ký pháp E/R và theo ngữ nghĩa nhân viên tham gia nhiều dự án, mỗi dự án có nhiều nhân viên), nên đây là mối quan hệ N–N.

### Câu 48

Cho R(A,B,C,D,E,F), F = {AB→C, C→A, A→D, D→E, E→F}. Bao đóng (BC)+ là:

- A. {A, B, C, D, E}
- **B. {A, B, C, D, E, F}**
- C. {B, C, D, E, F}
- D. {A, B, C}

> **Đáp án đúng:** **B.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{B, C}`, thu được `(BC)+ = {A, B, C, D, E, F}`.

### Câu 49

ERD:

![Sơ đồ câu 49](/quiz-assets/co-so-du-lieu/int1313-447/1766676661310_image.png)

Kết quả của quá trình ánh xạ lược đồ ER nói trên là:

- A. BUILDING(BuildingID PK, Address, FacilityName)
- B. BUILDING(BuildingID PK, Street, City, Zip, FacilityName)
- **C. BUILDING(BuildingID PK, Street, City, Zip); BUILDING_FACILITY(BuildingID FK→BUILDING, FacilityName, PK(BuildingID, FacilityName))**
- D. FACILITY(FacilityName PK); BUILDING(BuildingID PK, Street, City, Zip); HAS(BuildingID FK→BUILDING(BuildingID), FacilityName FK→FACILITY(FacilityName), PK(FacilityName))

> **Đáp án đúng:** **C.** BUILDING(BuildingID PK, Street, City, Zip); BUILDING_FACILITY(BuildingID FK→BUILDING, FacilityName, PK(BuildingID, FacilityName))
> *Căn cứ:* Thuộc tính phức hợp Address được tách thành các cột đơn Street, City, Zip trong BUILDING, còn thuộc tính đa trị FacilityName (oval đôi) được tách thành bảng riêng BUILDING_FACILITY(BuildingID FK→BUILDING, FacilityName, PK(BuildingID, FacilityName)).

### Câu 50

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 50](/quiz-assets/co-so-du-lieu/int1313-447/1766571334915_INT1313_DO_000027.drawio.png)

- **A. CATEGORY(CatID PK, Name); PRODUCT(ProdID PK, Name, CatID FK→CATEGORY NOT NULL, AddedOn)**
- B. CATEGORY(CatID PK, Name); PRODUCT(ProdID PK, Name, CatID FK→CATEGORY)
- C. CATEGORY(CatID PK, Name); PRODUCT(ProdID PK, Name); CATEGORIZES(CatID FK, ProdID FK, AddedOn, PK(CatID,ProdID))
- D. CATEGORY(CatID PK, Name, ProdID FK); PRODUCT(ProdID PK, Name)

> **Đáp án đúng:** **A.** CATEGORY(CatID PK, Name); PRODUCT(ProdID PK, Name, CatID FK→CATEGORY NOT NULL, AddedOn)
> *Căn cứ:* Trên sơ đồ ER: `Category (1, nét đơn) — <categorizes(AddedOn)> — (N, nét đôi) Product` là quan hệ 1–N, trong đó `Product` tham gia toàn phần. Khi ánh xạ, đưa khóa ngoại `CatID NOT NULL` cùng thuộc tính liên kết `AddedOn` vào bảng phía nhiều `PRODUCT`.

## Phần 2 (Câu 51 – 100)

### Câu 51

Cho quan hệ ba ngôi như sau: SUPPLIER cung cấp PART cho PROJECT, có thuộc tính Qty. Mỗi PROJECT được cung cấp nhiều PARTs từ nhiều SUPPLIERs. Mỗi PART được cung cấp cho nhiều PROJECTs từ nhiều SUPPLIERs. Mỗi SUPPLIERs cung cấp nhiều PARTs cho nhiều PROJECTs. Tập các lược đồ quan hệ nào sau đây đúng?

- A. SUPPLIER(SID PK, Name); PART(PID PK, Name); PROJECT(JID PK, Name); SPJ(SID FK, PID FK, JID FK, Qty, PK(SID,PID))
- B. SUPPLIER(SID PK, Name); PART(PID PK, Name); PROJECT(JID PK, Name); SPJ(SID FK, PID FK, JID FK, Qty, PK(PID,JID))
- **C. SUPPLIER(SID PK); PART(PID PK); PROJECT(JID PK); SPJ(SID FK, PID FK, JID FK, Qty, PK(SID,PID,JID))**
- D. SUPPLIER(SID PK, Name); PART(PID PK, Name); PROJECT(JID PK, Name); SPJ(SID PK, PID PK, JID PK, Qty) (không FK)

> **Đáp án đúng:** **C.** SUPPLIER(SID PK); PART(PID PK); PROJECT(JID PK); SPJ(SID FK, PID FK, JID FK, Qty, PK(SID,PID,JID))
> *Căn cứ:* Quan hệ ba ngôi M:N:P (SUPPLIER–PART–PROJECT) được ánh xạ thành 3 bảng thực thể và 1 bảng quan hệ SPJ chứa 3 khóa ngoại SID, PID, JID cùng thuộc tính Qty, với khóa chính là tổ hợp cả 3 khóa ngoại PK(SID, PID, JID).

### Câu 52

R(A,B,C,D,E), F={A→B, B→C, C→D, AD→E}. FD nào suy ra được?

- **A. A→E**
- B. D→E
- C. B→E
- D. C→E

> **Đáp án đúng:** **A.** A→E
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `A→E`.

### Câu 53

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên đã đăng ký cả hai môn có CID='C001' và CID='C002'.

- A. $\pi_{SID}(\sigma_{CID='C001'}(ENROLL)) \cup \pi_{SID}(\sigma_{CID='C002'}(ENROLL))$
- B. $\pi_{SID}(\sigma_{CID='C001' \land CID='C002'}(ENROLL))$
- **C.** $\pi_{SID}(\sigma_{CID='C001'}(ENROLL)) \cap \pi_{SID}(\sigma_{CID='C002'}(ENROLL))$
- D. $\pi_{CID}(\sigma_{SID='C001'}(ENROLL)) \cap \pi_{CID}(\sigma_{SID='C002'}(ENROLL))$

> **Đáp án đúng:** **C.** $\pi_{SID}(\sigma_{CID='C001'}(ENROLL)) \cap \pi_{SID}(\sigma_{CID='C002'}(ENROLL))$
> *Căn cứ:* Một bộ trong ENROLL không thể có CID đồng thời bằng 'C001' và 'C002'; phải dùng phép giao (∩) giữa tập SID đăng ký C001 và tập SID đăng ký C002.

### Câu 54

Cho R(A,B,C), F = {AB→C, C→A}. Một khóa ứng viên của R là:

- A. C
- B. AC
- **C. AB**
- D. B

> **Đáp án đúng:** **C.** AB
> *Căn cứ:* Tính bao đóng cho thấy `AB`, `BC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 55

Cho R(A,B,C,D), F = {AB→C, C→D}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. chỉ 1NF
- **B. 2NF (nhưng không phải 3NF)**
- C. 3NF (nhưng không phải BCNF)
- D. BCNF

> **Đáp án đúng:** **B.** 2NF (nhưng không phải 3NF)
> *Căn cứ:* Khóa ứng viên: `AB`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `C→D` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 56

R(A,B,C,D,E,F), F={AB→C, C→D, D→E, E→A, C→F}. Bao đóng (AB)+ là:

- A. {A, B, C, D}
- **B. {A, B, C, D, E, F}**
- C. {A, B, C, D, E}
- D. {A, B, E, F}

> **Đáp án đúng:** **B.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E, F}`.

### Câu 57

Cho lược đồ ERD:

![Sơ đồ câu 57](/quiz-assets/co-so-du-lieu/int1313-447/1764123232700_image.png)

Quan hệ nào dưới đây thể hiện lược đồ trên?

- A. SYLLABUS(CID UNIQUE/FK→COURSE)
- B. COURSE(CID PK) và SYLLABUS(SID PK) không ràng buộc
- C. COURSE_SYLLABUS(CID,SID) PK(CID,SID)
- **D. COURSE(SID UNIQUE/FK→SYLLABUS)**

> **Đáp án đúng:** **D.** COURSE(SID UNIQUE/FK→SYLLABUS)
> *Căn cứ:* Lược đồ biểu diễn quan hệ 1:1 đối xứng giữa Course và Syllabus (không có nét đôi tham gia toàn phần ở bên nào) nên cần khóa ngoại kèm ràng buộc UNIQUE ở một trong hai bảng (chọn `COURSE(SID UNIQUE/FK→SYLLABUS)` để nhất quán với câu 44; về lý thuyết `SYLLABUS(CID UNIQUE/FK→COURSE)` cũng hợp lệ).

### Câu 58

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

INSTRUCTOR(IID, IName, Dept): Chứa thông tin giảng viên

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ADVISE(SID, IID): Chứa thông tin cố vấn học tập, SID tham chiếu tới SID của STUDENTS, IID tham chiếu tới IID của INSTRUCTOR.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Title của các môn được đăng ký bởi sinh viên được cố vấn bởi giảng viên có IID='I01'.

- A. $\pi_{Title}(\sigma_{IID='I01'}(COURSE \bowtie ENROLL))$
- **B.** $\pi_{Title}((\sigma_{IID='I01'}(ADVISE)) \bowtie ENROLL \bowtie COURSE)$
- C. $\pi_{Title}(ADVISE \bowtie \sigma_{IID='I01'}(ENROLL) \bowtie COURSE)$
- D. $\pi_{Title}(COURSE) - \pi_{Title}((\sigma_{IID='I01'}(ADVISE)) \bowtie ENROLL \bowtie COURSE)$

> **Đáp án đúng:** **B.** $\pi_{Title}((\sigma_{IID='I01'}(ADVISE)) \bowtie ENROLL \bowtie COURSE)$
> *Căn cứ:* Lọc IID='I01' trên bảng ADVISE (chứa IID và SID), sau đó kết nối tự nhiên với ENROLL (theo SID) và COURSE (theo CID) rồi chiếu Title.

### Câu 59

F={A→B, A→C, B→D}. Bộ phủ tối thiểu tương đương là?

- A. {A→C, B→D}
- B. {A→B, B→D}
- **C. {A→BC, B→D}**
- D. {AB→CD}

> **Đáp án đúng:** **C.** {A→BC, B→D}
> *Căn cứ:* Loại bỏ các thuộc tính thừa ở vế trái và các phụ thuộc dư thừa (ưu tiên gộp vế phải cùng vế trái theo chuẩn Silberschatz), thu được phủ tối thiểu `{A→BC, B→D}`.

### Câu 60

ERD:

![Sơ đồ câu 60](/quiz-assets/co-so-du-lieu/int1313-447/1766677985105_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. INSURANCE_COMPANY(CompID PK, Name); ASSET(AssetID PK, Value, Type, CompID FK→INSURANCE_COMPANY(CompID)); VEHICLE(PlateNo PK, AssetID FK→ASSET(AssetID)); BUILDING(Address PK, AssetID FK→ASSET(AssetID))
- **B. INSURANCE_COMPANY(CompID PK, Name); ASSET(AssetID PK, Value, Type, CompID FK→INSURANCE_COMPANY(CompID) NOT NULL); VEHICLE(AssetID-V PK/FK→ASSET, PlateNo); BUILDING(AssetID-B PK/FK→ASSET, Address)**
- C. INSURANCE_COMPANY(CompID PK, Name); VEHICLE(PlateNo PK, AssetID FK→ASSET(AssetID)); BUILDING(Address PK, AssetID FK→ASSET(AssetID)); ASSET(AssetID PK, Value, Type); INSURES(AssetID FK→ASSET(AssetID), CompID PK/FK→INSURANCE_COMPANY(CompID))
- D. INSURANCE_COMPANY(CompID PK, Name); ASSET(AssetID PK, Value, Type); VEHICLE(AssetID-V PK/FK→ASSET(AssetID), PlateNo); BUILDING(AssetID-B PK/FK→ASSET(AssetID), Address); INSURES(AssetID FK→ASSET(AssetID), CompID PK/FK→INSURANCE_COMPANY(CompID)

> **Đáp án đúng:** **B.** INSURANCE_COMPANY(CompID PK, Name); ASSET(AssetID PK, Value, Type, CompID FK→INSURANCE_COMPANY(CompID) NOT NULL); VEHICLE(AssetID-V PK/FK→ASSET, PlateNo); BUILDING(AssetID-B PK/FK→ASSET, Address)
> *Căn cứ:* Quan hệ 1:N Insures có tham gia toàn phần ở phía Asset (nét đôi) đưa CompID FK NOT NULL vào ASSET; phân cấp ISA ánh xạ lớp con VEHICLE và BUILDING dùng chính AssetID làm PK/FK tham chiếu ASSET cùng thuộc tính riêng PlateNo và Address.

### Câu 61

Given the following ERD, which mapping is correct? ( Cho lược đồ ERD. Ánh xạ đúng là: )

![Sơ đồ câu 61](/quiz-assets/co-so-du-lieu/int1313-447/1765635274380_De_A.27.png)

- **A. DRIVER(DriverID PK, Name); SHIPMENT(ShipmentID PK, Code, WarehouseID FK→WAREHOUSE NOT NULL); WAREHOUSE(WarehouseID PK, Location); DELIVERS(DriverID FK→DRIVER, ShipmentID FK→SHIPMENT, StartDate, EndDate, VehicleType, PK(DriverID, ShipmentID))**
- B. DRIVER(DriverID PK, Name); SHIPMENT(ShipmentID PK, Code); WAREHOUSE(WarehouseID PK, Location, ShipmentID FK→SHIPMENT NOT NULL); DELIVERS(DriverID FK, ShipmentID FK, DeliveryInfo TEXT, PK(DriverID, ShipmentID))
- C. DRIVER(DriverID PK, Name); SHIPMENT(ShipmentID PK, Code, WarehouseID FK→WAREHOUSE NOT NULL); WAREHOUSE(WarehouseID PK, Location); DELIVERS(DriverID FK, ShipmentID FK, PK(DriverID, ShipmentID)); DELIVERY_INFO(DriverID FK, ShipmentID FK, StartDate, EndDate, VehicleType, PK(DriverID, ShipmentID, StartDate))
- D. DRIVER(DriverID PK, Name); SHIPMENT(ShipmentID PK, Code, WarehouseID FK→WAREHOUSE); WAREHOUSE(WarehouseID PK, Location); DELIVERS(DriverID FK, ShipmentID FK, WarehouseID FK, StartDate, EndDate, VehicleType, PK(DriverID, ShipmentID, WarehouseID))

> **Đáp án đúng:** **A.** DRIVER(DriverID PK, Name); SHIPMENT(ShipmentID PK, Code, WarehouseID FK→WAREHOUSE NOT NULL); WAREHOUSE(WarehouseID PK, Location); DELIVERS(DriverID FK→DRIVER, ShipmentID FK→SHIPMENT, StartDate, EndDate, VehicleType, PK(DriverID, ShipmentID))
> *Căn cứ:* Quan hệ 1:N originated_from có tham gia toàn phần ở Shipment (nét đôi + chân chim) đưa WarehouseID FK NOT NULL vào SHIPMENT; quan hệ M:N Delivers ánh xạ thành bảng DELIVERS với thuộc tính phức hợp đơn trị DeliveryInfo được tách phẳng thành StartDate, EndDate, VehicleType và PK(DriverID, ShipmentID).

### Câu 62

Given STUDENT(SID, Name, Major, GPA), COURSE(CID, Title, Dept, Credits), ENROLL(SID, CID, Semester, Grade). Retrieve the SID of students with major being 'CS' who have NOT enrolled in ANY course with credits greater than or equal to 4. The correct expression is:

(Cho STUDENT(SID, Name, Major, GPA), COURSE(CID, Title, Dept, Credits), ENROLL(SID, CID, Semester, Grade). Lấy SID của sinh viên có Major là 'CS' nhưng chưa đăng ký bất kỳ môn nào có Credits lớn hơn hoặc bằng 4. Biểu thức đúng là:)

- **A.** $\pi_{SID}(\sigma_{Major='CS'}(STUDENT) \bowtie COURSE) - \pi_{SID}(\sigma_{Major='CS'}(STUDENT) \bowtie ENROLL \bowtie \sigma_{Credits \ge 4}(COURSE))$
- B. $\pi_{SID}(\sigma_{Major='CS'}(STUDENT)) - \pi_{SID}(\pi_{Major='CS'}(STUDENT) \bowtie ENROLL \bowtie \pi_{Credits \ge 4}(COURSE))$
- C. $\pi_{SID}(\sigma_{Major='CS'}(STUDENT) \bowtie ENROLL) - \pi_{SID}(\sigma_{Major='CS'}(STUDENT) \bowtie ENROLL \bowtie \sigma_{Credits \ge 4}(COURSE))$
- D. $\pi_{SID}(\sigma_{Major='CS'}(STUDENT)) - \pi_{SID}(\sigma_{Major='CS'}(STUDENT) \bowtie \sigma_{Credits \ge 4}(ENROLL))$

> **Đáp án đúng:** **A.** $\pi_{SID}(\sigma_{Major='CS'}(STUDENT) \bowtie COURSE) - \pi_{SID}(\sigma_{Major='CS'}(STUDENT) \bowtie ENROLL \bowtie \sigma_{Credits \ge 4}(COURSE))$
> *Căn cứ:* Theo ngữ nghĩa đại số quan hệ chuẩn, `STUDENT` và `COURSE` không có thuộc tính chung nên `σ_{Major='CS'}(STUDENT) ⋈ COURSE` là tích Descartes giữ nguyên toàn bộ sinh viên CS (miễn COURSE khác rỗng), rồi trừ đi SV CS có đăng ký môn ≥ 4 tín chỉ. *(Lưu ý đề gốc: phương án chiếu trực tiếp SV chưa đăng ký bỏ sót SV không có trong ENROLL, còn phương án khác lỗi cú pháp/lược đồ).*

### Câu 63

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

CLUB(ClubID, ClubName): Chứa thông tin câu lạc bộ, (giả sử ClubName là duy nhất).

MEMBER(SID, ClubID): Chứa thông tin thành viên của các câu lạc bộ. SID tham chiếu tới SID của STUDENT, ClubID tham chiếu thới ClubID của CLUB. Lấy Name của sinh viên có GPA ≥ 3.5 và là thành viên CLB 'AI'.

- **A.** $\pi_{Name}(\sigma_{GPA \ge 3.5}(STUDENT) \bowtie MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB))$
- B. $\pi_{Name}(\sigma_{GPA \ge 3.5 \land ClubName='AI'}(STUDENT))$
- C. $\pi_{Name}(\sigma_{ClubName='AI'}(MEMBER \bowtie CLUB)) - \pi_{Name}(\sigma_{GPA \ge 3.5}(STUDENT))$
- D. $\sigma_{GPA \ge 3.5}(\pi_{Name}(STUDENT \bowtie MEMBER \bowtie CLUB))$

> **Đáp án đúng:** **A.** $\pi_{Name}(\sigma_{GPA \ge 3.5}(STUDENT) \bowtie MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB))$
> *Căn cứ:* Lọc sinh viên có GPA ≥ 3.5, kết nối tự nhiên với MEMBER (theo SID) và với kết quả lọc ClubName='AI' từ CLUB (theo ClubID), sau đó chiếu Name.

### Câu 64

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

CLUB(ClubID, ClubName): Chứa thông tin câu lạc bộ, (giả sử ClubName là duy nhất).

MEMBER(SID, ClubID): Chứa thông tin thành viên của các câu lạc bộ. SID tham chiếu tới SID của STUDENT, ClubID tham chiếu thới ClubID của CLUB

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Name của sinh viên vừa là thành viên CLB nào đó vừa có đăng ký học kỳ '2025_Fall'.

- **A.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(MEMBER) \cap \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))))$
- B. $\pi_{Name}(STUDENT) - \pi_{Name}(STUDENT \bowtie \pi_{SID}(MEMBER))$
- C. $\pi_{Name}(\sigma_{Semester='2025\_Fall'}(STUDENT \bowtie MEMBER))$
- D. $\pi_{Name}(STUDENT \bowtie (\pi_{ClubID}(MEMBER) \cap \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))))$

> **Đáp án đúng:** **A.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(MEMBER) \cap \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))))$
> *Căn cứ:* Giao hai tập tương thích hợp trên cột SID gồm sinh viên thuộc CLB (π_{SID}(MEMBER)) và sinh viên đăng ký học kỳ '2025_Fall', sau đó kết nối với STUDENT rồi chiếu Name.

### Câu 65

Cho quan hệ R(A,B,C,D), F={A→B, B→C, C→D}. Khóa ứng viên là?

- A. AC
- B. AB
- C. BC
- **D. A**

> **Đáp án đúng:** **D.** A
> *Căn cứ:* Tính bao đóng cho thấy `A` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 66

Cho R(A,B,C), F = {A→B}. Khóa ứng viên của R là:

- **A. AC**
- B. AB
- C. BC
- D. A

> **Đáp án đúng:** **A.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 67

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 67](/quiz-assets/co-so-du-lieu/int1313-447/1766571811576_INT1313_DO_000030.png)

- A. MARKET(MarketID PK, Name); PHONE(PhoneType PK, PhoneNumber, MarketID FK); CROP(CropID PK, Name); SUPPLY(FarmerID FK, CropID FK, MarketID FK, Price, PK(MarketID,CropID))
- B. MARKET(MarketID PK, Name); MARKET_PHONE(MarketID FK, PhoneType, PhoneNumber, PK(PhoneNumber)); FARMER(FarmerID PK, Name); CROP(CropID PK, Name); CROP(CropID PK, Name); SUPPLY(FarmerID, CropID, MarketID, Price)
- **C. MARKET(MarketID PK, Name); MARKET_PHONE(MarketID FK→MARKET, PhoneType, PhoneNumber, PK(MarketID, PhoneNumber)); FARMER(FarmerID PK, Name); CROP(CropID PK, Name); SUPPLY(FarmerID FK→FARMER, CropID FK→CROP, MarketID FK→MARKET, Price, PK(FarmerID, CropID, MarketID))**
- D. MARKET(MarketID PK, Name, Phones TEXT); FARMER(FarmerID PK); CROP(CropID PK); SUPPLY(FarmerID, CropID, MarketID, Price, PK(FarmerID))

> **Đáp án đúng:** **C.** MARKET(MarketID PK, Name); MARKET_PHONE(MarketID FK→MARKET, PhoneType, PhoneNumber, PK(MarketID, PhoneNumber)); FARMER(FarmerID PK, Name); CROP(CropID PK, Name); SUPPLY(FarmerID FK→FARMER, CropID FK→CROP, MarketID FK→MARKET, Price, PK(FarmerID, CropID, MarketID))
> *Căn cứ:* Thuộc tính đa trị phức hợp ContactPhone (oval đôi) của Market tách thành bảng MARKET_PHONE(MarketID FK→MARKET, PhoneType, PhoneNumber, PK(MarketID, PhoneNumber)); quan hệ bậc ba Supply ánh xạ thành bảng SUPPLY với khóa ngoại tới cả 3 thực thể, thuộc tính Price và PK(FarmerID, CropID, MarketID).

### Câu 68

Thực thể Dependent có khóa là kết hợp của EmpID (khóa của Employee) và DepName . Phát biểu nào đúng về ERD?

- A. Employee phụ thuộc vào Dependent để được định danh
- B. Dependent là thực thể mạnh phải có mối quan hệ định danh với Employee.
- C. Employee là thực thể yếu phải có mối quan hệ định danh với Dependentl.
- **D. Dependentl à thực thể yếu phải có mối quan hệ định danh với Employee.**

> **Đáp án đúng:** **D.** Dependentl à thực thể yếu phải có mối quan hệ định danh với Employee.
> *Căn cứ:* Vì Dependent không có khóa chính độc lập mà phải kết hợp EmpID của Employee với khóa bộ phận DepName, Dependent là thực thể yếu có mối quan hệ định danh (identifying relationship) với thực thể chủ Employee.

### Câu 69

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 69](/quiz-assets/co-so-du-lieu/int1313-447/1766567915328_INT1313_DH_000027.png)

- A. CUSTOMER(CustID PK, Name); ACCOUNT(AccNo PK, Period TEXT, CustID FK)
- B. CUSTOMER(CustID PK, Name, AccNo FK); ACCOUNT(AccNo PK, OpenDate, CloseDate)
- C. CUSTOMER(CustID PK, Name); OWNS(CustID FK, AccNo FK, OpenDate, CloseDate, PK(CustID, AccNo))
- **D. CUSTOMER(CustID PK, Name); ACCOUNT(AccNo PK, CustID FK→CUSTOMER NOT NULL, OpenDate, CloseDate)**

> **Đáp án đúng:** **D.** CUSTOMER(CustID PK, Name); ACCOUNT(AccNo PK, CustID FK→CUSTOMER NOT NULL, OpenDate, CloseDate)
> *Căn cứ:* Quan hệ 1:N owns có tham gia toàn phần ở phía Account (nét đôi) đưa CustID FK→CUSTOMER NOT NULL vào bảng ACCOUNT, đồng thời tách thuộc tính phức hợp Period thành OpenDate và CloseDate.

### Câu 70

Ràng buộc duy nhất cho quan hệ 1–1: Nếu chọn đặt FK trong bảng A trỏ sang B, cần gì để đảm bảo ràng buộc 1–1?

- **A. FK phải UNIQUE (và thêm NOT NULL nếu A tham gia toàn phần).**
- B. FK phải NOT NULL là đủ.
- C. Chỉ cần INDEX trên FK.
- D. Không cần ràng buộc gì, ER tự đảm bảo.

> **Đáp án đúng:** **A.** FK phải UNIQUE (và thêm NOT NULL nếu A tham gia toàn phần).
> *Căn cứ:* Để đảm bảo bản chất 1–1 khi đặt FK ở bảng `A` trỏ sang `B`, cột FK phải có ràng buộc `UNIQUE` (chặn nhiều hàng ở `A` trỏ cùng 1 hàng ở `B`), và thêm `NOT NULL` nếu `A` tham gia toàn phần.

### Câu 71

F={A→B, B→A, B→C}. $A^+$ là?

- A. {A}
- **B. {A,B,C}**
- C. {A,B}
- D. {B,C}

> **Đáp án đúng:** **B.** {A,B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C}`.

### Câu 72

Đẳng thức ngữ nghĩa nào dưới đây luôn đúng trong đại số quan hệ?

- A. π_X(R) = R với mọi X
- **B. σ_θ(σ_θ(R)) = σ_θ(R)**
- C. π_X(π_Y(R)) = π_Y(R) với mọi X,Y
- D. σ_θ(R) = R với mọi θ

> **Đáp án đúng:** **B.** σ_θ(σ_θ(R)) = σ_θ(R)
> *Căn cứ:* Phép chọn có tính lũy đẳng: σ_θ(σ_θ(R)) = σ_{θ∧θ}(R) = σ_θ(R) luôn đúng với mọi quan hệ R và điều kiện θ.

### Câu 73

CSDL quản lý dạy và học với các ràng buộc sau: mỗi Sinh viên có thể học nhiều môn học, và mỗi môn học có nhiều sinh viên học. Mỗi sinh viên có thể học một môn nhiều lần. Mỗi môn học có một sinh viên làm trợ giảng trong mỗi lần được học. Mỗi sinh viên chỉ có thể làm trợ giảng tối đa cho một môn học trong tối đa một lần học. Thiết kế nào sau đây là đúng?

- A. ERD có 2 tập thực thể, 1 liên kết M–N, 1 liên kết 1-1
- **B. ERD có 3 tập thực thể, 2 liên kết 1–N, 1 liên kết 1-1**
- C. ERD có 3 tập thực thể, 1 liên kết M–N, 1 liên kết 1-N
- D. ERD có 2 tập thực thể, 1 liên kết M–N, 1 liên kết 1-N

> **Đáp án đúng:** **B.** ERD có 3 tập thực thể, 2 liên kết 1–N, 1 liên kết 1-1
> *Căn cứ:* Do sinh viên có thể học một môn nhiều lần, cần thực thể thứ 3 (như LanHoc) nối với SinhVien và MonHoc qua 2 liên kết 1–N; đồng thời mỗi lần học có 1 sinh viên trợ giảng và mỗi sinh viên làm trợ giảng tối đa 1 lần tạo thành 1 liên kết 1–1.

### Câu 74

Cho R(A,B,C,D), F = {A→B, B→A, B→C}. Phân rã BCNF (lossless) đúng là:

- A. {R1(A,C), R2(B,C,D)}
- **B. {R1(B,A,C), R2(B,D)}**
- C. {R1(A,B), R2(B,C), R3(A,D)}
- D. {R1(A,B,C), R2(C,D)}

> **Đáp án đúng:** **B.** {R1(B,A,C), R2(B,D)}
> *Căn cứ:* Các phụ thuộc vi phạm BCNF nằm trên `B+ = {B, A, C}` (`A, B` không phải siêu khóa của `R(A,B,C,D)`). Tách theo `B+` thu được phân rã BCNF lossless tối giản gồm 2 quan hệ `{R1(B,A,C), R2(B,D)}` (`R1` đã đạt BCNF vì `A` và `B` đều là khóa của `R1`; phương án C chia nhỏ dư thành 3 quan hệ và các khóa giao không gọn bằng B).

### Câu 75

ERD:

![Sơ đồ câu 75](/quiz-assets/co-so-du-lieu/int1313-447/1766677886616_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. CITY(CityID PK, CityName, DistrictNo FK→DISTRICT(DistrictNo)); DISTRICT(DistrictNo PK, DistrictName); ADDRESS(AddressID PK, Location TEXT, DistrictNo FK→DISTRICT(DistrictNo))
- B. CITY(CityID PK, CityName); DISTRICT(CityID, DistrictNo, DistrictName, PK(CityID, DistrictNo)); ADDRESS(AddressID PK, Street, HouseNo, CityID, DistrictNo, FK(CityID,DistrictNo)→DISTRICT(CityID,DistricID) NOT NULL)
- **C. CITY(CityID PK, CityName); DISTRICT(CityID FK→CITY(CityID), DistrictNo, DistrictName, PK(CityID, DistrictNo)); ADDRESS(AddressID PK, Street, HouseNo, CityID, DistrictNo, FK(CityID,DistrictNo)→DISTRICT(CityID,DistricID) NOT NULL)**
- D. CITY(CityID PK, CityName); DISTRICT(CityID FK→CITY(CityID), DistrictNo, DistrictName, PK(CityID,DistrictNo)); ADDRESS(AddressID PK, Street, HouseNo, CityID FK→CITY(CityID), DistrictNo FK→DISTRICT(DistrictNo))

> **Đáp án đúng:** **C.** CITY(CityID PK, CityName); DISTRICT(CityID FK→CITY(CityID), DistrictNo, DistrictName, PK(CityID, DistrictNo)); ADDRESS(AddressID PK, Street, HouseNo, CityID, DistrictNo, FK(CityID,DistrictNo)→DISTRICT(CityID,DistricID) NOT NULL)
> *Căn cứ:* Thực thể yếu District có khóa ngoại CityID FK→CITY(CityID) và khóa chính tổng hợp PK(CityID, DistrictNo) (phương án gốc gõ nhầm nhẹ `DistricID`); Address ở phía M tham gia toàn phần của Contains nên tách Location thành Street, HouseNo và chứa khóa ngoại tổng hợp FK(CityID, DistrictNo)→DISTRICT NOT NULL.

### Câu 76

Cho R(A,B,C,D,E,F), F = {A→BC, B→D, DE→F}. Phụ thuộc hàm nào suy ra được?

- A. B→F
- **B. AE→F**
- C. CE→F
- D. A→F

> **Đáp án đúng:** **B.** AE→F
> *Căn cứ:* Bao đóng `(AE)+ = {A, B, C, D, E, F}` chứa `F`, nên suy ra được `AE→F`.

### Câu 77

Cho R(A,B,C,D,E), F = {A→BC, B→D, CD→E}. Phụ thuộc hàm không tầm thường nào suy ra được?

- **A. A→E**
- B. D→E
- C. E→A
- D. B→E

> **Đáp án đúng:** **A.** A→E
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `A→E`.

### Câu 78

Cho R(A,B,C,D), F = {AB→C, C→A}. Phân rã BCNF (lossless) đúng là:

- **A. {R1(A,C), R2(B,C,D)}**
- B. {R1(A,B,C), R2(C,D)}
- C. {R1(A,C,D), R2(B,C)}
- D. {R1(A,B), R2(B,C), R3(C,D)}

> **Đáp án đúng:** **A.** {R1(A,C), R2(B,C,D)}
> *Căn cứ:* Phân rã `{R1(A,C), R2(B,C,D)}` bảo toàn thông tin (lossless) và mọi quan hệ con đều đạt BCNF.

### Câu 79

Cho R(A,B,C,D,E), F = {B→C, C→D, DE→A}. Khóa ứng viên (khoá dự bị) của R là:

- A. CE
- B. DE
- **C. BE**
- D. BD

> **Đáp án đúng:** **C.** BE
> *Căn cứ:* Tính bao đóng cho thấy `BE` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 80

Cho R(A,B,C), F = {A→BC, B→C}. Phủ tối thiểu tương đương với F là:

- A. {A→B, A→C}
- **B. {A→B, B→C}**
- C. {A→C, B→C}
- D. {A→BC}

> **Đáp án đúng:** **B.** {A→B, B→C}
> *Căn cứ:* Loại bỏ các thuộc tính thừa ở vế trái và các phụ thuộc dư thừa (ưu tiên gộp vế phải cùng vế trái theo chuẩn Silberschatz), thu được phủ tối thiểu `{A→B, B→C}`.

### Câu 81

Trong hệ thống quản lý bệnh viện, mỗi Bác sĩ làm việc tại đúng 1 Khoa; mỗi Khoa có nhiều Bác sĩ. Lược đồ nào dưới đây thể hiện quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547906222_12-B.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547913839_12-C.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547889210_12-A.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547919542_12-D.png)

> **Đáp án đúng:** **C.** Sơ đồ ER có ký hiệu chân chim (nhiều) ở phía thực thể Doctor và nét đơn (một) ở phía thực thể Dept qua liên kết works_in.
> *Căn cứ:* Mỗi Bác sĩ làm việc tại đúng 1 Khoa và mỗi Khoa có nhiều Bác sĩ tương ứng quan hệ N:1 từ Doctor sang Dept, nên ký hiệu chân chim phải đặt ở phía Doctor và nét đơn ở phía Dept.

### Câu 82

Cho quan hệ R(A,B,C), F={A→B, B→C}. Dạng chuẩn cao nhất mà quan hệ đáp ứng?

- A. 1NF
- **B. 2NF (không 3NF)**
- C. 3NF (không BCNF)
- D. BCNF

> **Đáp án đúng:** **B.** 2NF (không 3NF)
> *Căn cứ:* Khóa ứng viên: `A`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `B→C` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 83

Cho quan hệ R(A,B,C), F={AB→C, C→A}. Khóa là?

- A. BC
- **B. AB, BC**
- C. AC
- D. AB

> **Đáp án đúng:** **B.** AB, BC
> *Căn cứ:* Do `(AB)+ = {A, B, C}` và `(BC)+ = {A, B, C}` (qua `C→A` và `AB→C`), đồng thời không thuộc tính đơn nào là khóa, nên tập khóa ứng viên là `AB, BC`.

### Câu 84

Cho R(A,B,C,D). F1 = {A→B, B→C, C→D} và F2 = {A→BC, C→D}. Khẳng định đúng là:

- A. Không tập nào suy ra tập nào
- B. F1 ≡ F2
- C. F2 ⇒ F1 nhưng F1 ⇏ F2
- **D. F1 ⇒ F2 nhưng F2 ⇏ F1**

> **Đáp án đúng:** **D.** F1 ⇒ F2 nhưng F2 ⇏ F1
> *Căn cứ:* Từ `F1` suy ra được `A→C` (bắc cầu qua `A→B→C`) nên `F1 ⇒ F2`. Ngược lại từ `F2`, bao đóng `B+ = {B}` không chứa `C`, nên `F2 ⇏ B→C` (tức `F2 ⇏ F1`).

### Câu 85

F={A→B, B→C, AC→D}. Mệnh đề nào đúng?

- A. A↛C
- B. D→A
- **C. A→C**
- D. C→A

> **Đáp án đúng:** **C.** A→C
> *Căn cứ:* Theo tính bắc cầu: từ `A→B` và `B→C` suy ra `A→C`.

### Câu 86

Mỗi đơn hàng Order(OrderID) có một chi tiết đơn hàng OrderDetail(LineNo), để xác định chi tiết đơn hàng cần biết mã đơn hàng. Lược đồ nào dưới đây thể hiện quan hệ trên?

- **A.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766561219994_INT1313_DO_000002_2.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766561225623_INT1313_DO_000002_3.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766561230913_INT1313_DO_000002_4.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766561343886_INT1313_DO_000002_1.png)

> **Đáp án đúng:** **A.** Sơ đồ ER có thực thể yếu OrderDetail (hình chữ nhật đôi) với khóa bộ phận LineNo (gạch chân nét đứt), liên kết xác định has (hình thoi đôi) nối với thực thể mạnh Order có khóa chính OrderID (gạch chân nét liền).
> *Căn cứ:* Vì OrderDetail cần dựa vào OrderID để định danh nên OrderDetail là thực thể yếu (khung đôi), LineNo là khóa bộ phận (gạch chân nét đứt), liên kết has là liên kết xác định (hình thoi đôi) và Order là thực thể mạnh có khóa chính OrderID.

### Câu 87

Cho R(A,B,C,D), F = {A→B, B→C, C→A}. Phân rã BCNF (lossless) với ít quan hệ nhất là:

- A. {R1(A,B), R2(B,C), R3(C,A), R4(C,D)}
- B. {R1(A,D), R2(B,D), R3(C,D)}
- C. {R1(A,C), R2(B,C), R3(B,D)}
- **D. {R1(A,B,C), R2(A,D)}**

> **Đáp án đúng:** **D.** {R1(A,B,C), R2(A,D)}
> *Căn cứ:* Tập `{R1(A,B,C), R2(A,D)}` chỉ gồm **2 quan hệ** (ít nhất): `R1` đạt BCNF (vì các khóa của `R1` là `A, B, C`), `R2` chỉ có 2 thuộc tính nên tự đạt BCNF, và `R1 ∩ R2 = {A}` là siêu khóa của `R1` nên bảo toàn thông tin (lossless).

### Câu 88

Cho R(A,B,C,D,E), F = {A→B, BC→D, D→E}. Phụ thuộc hàm nào suy ra được?

- A. A→E
- B. C→E
- C. AB→E
- **D. AC→E**

> **Đáp án đúng:** **D.** AC→E
> *Căn cứ:* Bao đóng `(AC)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `AC→E`.

### Câu 89

F={A→B, B→D, D→E}. Kết luận nào đúng?

- A. D→B
- B. AB→D
- C. E→A
- **D. A→E**

> **Đáp án đúng:** **D.** A→E
> *Căn cứ:* Theo chuỗi bắc cầu `A → B → D → E`, suy ra được phụ thuộc hàm `A→E`.

### Câu 90

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

INSTRUCTOR(IID, IName, Dept): Chứa thông tin giảng viên

TEACH(IID, CID, Semester): Chứa thông tin giảng viện dạy môn nào, IID tham chiếu tới IID của INSTRUCTOR, CID tham chiếu tới CID của COURSE.. Lấy IName của giảng viên đã dạy ít nhất một môn có Credits ≥ 4.

- A. $\pi_{IID}(\sigma_{Credits \ge 4}(INSTRUCTOR \bowtie TEACH \bowtie COURSE))$
- **B.** $\pi_{IName}(\sigma_{Credits \ge 4}(INSTRUCTOR \bowtie TEACH \bowtie COURSE))$
- C. $\sigma_{Credits \ge 4}(\pi_{IName}(INSTRUCTOR \bowtie TEACH \bowtie COURSE))$
- D. $\pi_{IName}(INSTRUCTOR) - \pi_{IName}(\sigma_{Credits \ge 4}(TEACH \bowtie COURSE))$

> **Đáp án đúng:** **B.** $\pi_{IName}(\sigma_{Credits \ge 4}(INSTRUCTOR \bowtie TEACH \bowtie COURSE))$
> *Căn cứ:* Kết nối INSTRUCTOR ⋈ TEACH ⋈ COURSE, lọc Credits ≥ 4 trước rồi chiếu IName (các phương án còn lại sai cột chiếu hoặc chiếu trước làm mất Credits). *(Lưu ý: phép kết nối tự nhiên đòi hỏi cùng khoa Dept nếu cả INSTRUCTOR và COURSE đều có cột Dept).*

### Câu 91

Bảng ENROLL có PK(SID,CID). Phát biểu đúng?

- A. CID là khóa ngoại nên không được nằm trong khóa chính.
- B. SID và CID đều là siêu khóa riêng lẻ.
- **C. (SID,CID) là khóa chính; SID hoặc CID riêng lẻ không định danh duy nhất bản ghi.**
- D. Khóa chính chỉ nên 1 thuộc tính, nên (SID,CID) là sai.

> **Đáp án đúng:** **C.** (SID,CID) là khóa chính; SID hoặc CID riêng lẻ không định danh duy nhất bản ghi.
> *Căn cứ:* Khi `PK(SID, CID)` là khóa chính phức hợp, toàn bộ cặp `(SID, CID)` mới xác định duy nhất một bản ghi; từng thành phần `SID` hoặc `CID` riêng lẻ có thể lặp lại nên không định danh duy nhất bản ghi.

### Câu 92

R(A,B,C), F={A→B, B→C}. Dạng chuẩn cao nhất của R là?

- A. 3NF nhưng không BCNF
- B. BCNF
- C. 1NF
- **D. 2NF nhưng không 3NF**

> **Đáp án đúng:** **D.** 2NF nhưng không 3NF
> *Căn cứ:* Khóa ứng viên: `A`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `B→C` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 93

F={A→B, B→C, C→A}. Tính A⁺.

- A. {A,B}
- B. {A}
- **C. {A,B,C}**
- D. {B,C}

> **Đáp án đúng:** **C.** {A,B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C}`.

### Câu 94

Cho R(A,B,C,D,E), F = {A→B, B→C, CD→E}. Phân rã BCNF (lossless) đúng là:

- A. {R1(A,D,E), R2(A,B,C)}
- B. {R1(A,B), R2(B,C,D), R3(D,E)}
- C. {R1(A,B,C), R2(C,D,E)}
- **D. {R1(C,D,E), R2(B,C), R3(A,B), R4(A,D)}**

> **Đáp án đúng:** **D.** {R1(C,D,E), R2(B,C), R3(A,B), R4(A,D)}
> *Căn cứ:* Phân rã `{R1(C,D,E), R2(B,C), R3(A,B), R4(A,D)}` bảo toàn thông tin (lossless) và mọi quan hệ con đều đạt BCNF.

### Câu 95

R(E,F,G), F={EF→G, G→E}. Khóa ứng viên là?

- A. {G}
- **B. {EF, FG}**
- C. {EF}
- D. {EG}

> **Đáp án đúng:** **B.** {EF, FG}
> *Căn cứ:* Do `(EF)+ = {E, F, G}` và `(FG)+ = {E, F, G}` (vì `G→E`), trong khi không thuộc tính đơn lẻ nào phủ đủ 3 thuộc tính, nên tập khóa ứng viên là `{EF, FG}`.

### Câu 96

Let R(A,B,C), F = {A→B, B→C} and assume R is in 1NF. What is the highest normal form of R? ( Cho R(A,B,C), F = {A→B, B→C} và giả sử R ở 1NF. Dạng chuẩn cao nhất của R là: )

- **A. 2NF (không đạt 3NF)**
- B. BCNF
- C. Chỉ 1NF
- D. 3NF (không BCNF)

> **Đáp án đúng:** **A.** 2NF (không đạt 3NF)
> *Căn cứ:* Khóa ứng viên: `A`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `B→C` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 97

Employee management system: each Employee can have many Skills, and each Skill can belong to many Employees. Which design is the most normalized? ( Hệ thống quản lý nhân viên: mỗi Employee có thể có nhiều kỹ năng (Skill), một Skill có thể thuộc về nhiều Employee. Cách thiết kế nào sau đây là hợp lý nhất, tránh dư thừa dữ liệu? )

- **A. EMP(EID PK, Name); EMP_SKILL(EID FK, Skill, PK(EID,Skill))**
- B. SKILL(Skill PK); EMP(EID PK, Name, Skill FK→SKILL)
- C. EMP(EID PK, Name, Skill1, Skill2, Skill3)
- D. EMP(EID PK, Name, Skills TEXT)

> **Đáp án đúng:** **A.** EMP(EID PK, Name); EMP_SKILL(EID FK, Skill, PK(EID,Skill))
> *Căn cứ:* Quan hệ nhiều–nhiều giữa Employee và Skill (khi Skill chỉ có tên kỹ năng) được chuẩn hóa tốt nhất bằng bảng EMP và bảng liên kết EMP_SKILL(EID FK, Skill) với PK(EID, Skill), tránh lặp cột và vi phạm 1NF.

### Câu 98

Cho ERD:

![Sơ đồ câu 98](/quiz-assets/co-so-du-lieu/int1313-447/1766676082170_image.png)

Kết quả của quá trình ánh xạ lược đồ ERD nói trên là:

- A. STUDENT(SID PK, Name); TRANSCRIPT(SID FK→STUDENT(SID), Term, GPA, PK(Term)); TRANSCRIPT_NOTE(SID FK→STUDENT(SID), Term FK→Transcript(Term), NoteNo PK)
- B. STUDENT(SID PK, Name); TRANSCRIPT(Term PK, SID FK→STUDENT(SID), GPA); TRANSCRIPT_NOTE(NoteNo PK, Term FK→Transcript(Term))
- C. STUDENT(SID PK, Name, Term, GPA); TRANSCRIPT(SID FK→STUDENT(SID), Term, GPA, PK(SID, Term)); TRANSCRIPT_NOTE(SID FK→STUDENT(SID), NoteNo, PK(SID,NoteNo))
- **D. STUDENT(SID PK, Name); TRANSCRIPT(SID FK→STUDENT(SID), Term, GPA, PK(SID, Term)); TRANSCRIPT_NOTE(SID FK, Term FK, NoteNo, PK(SID, Term, NoteNo))**

> **Đáp án đúng:** **D.** STUDENT(SID PK, Name); TRANSCRIPT(SID FK→STUDENT(SID), Term, GPA, PK(SID, Term)); TRANSCRIPT_NOTE(SID FK, Term FK, NoteNo, PK(SID, Term, NoteNo))
> *Căn cứ:* Transcript là thực thể yếu phụ thuộc Student qua quan hệ định danh Has (1:N, tham gia toàn phần) nên nhận khóa ngoại SID ghép với khóa bộ phận Term làm khóa chính PK(SID, Term). Thuộc tính đa trị NoteNo của Transcript được tách thành bảng TRANSCRIPT_NOTE với khóa chính gồm khóa chính của Transcript và NoteNo là PK(SID, Term, NoteNo).

### Câu 99

Trong lược đồ ERD, thuộc tính Số CMND của thực thể Giảng viên là duy nhất cho mỗi giảng viên. Số CMND được biểu diễn là loại thuộc tính gì?

- A. Thuộc tính dẫn xuất
- B. Thuộc tính đa trị
- **C. Thuộc tính khóa**
- D. Thuộc tính tổng hợp

> **Đáp án đúng:** **C.** Thuộc tính khóa
> *Căn cứ:* Thuộc tính nhận giá trị duy nhất để phân biệt từng thể hiện của thực thể Giảng viên (Số CMND) là thuộc tính khóa (key attribute).

### Câu 100

R(A,B,C,D,E), F={A→C, C→E, BE→D}. Bao đóng A+ là:

- A. {A, C}
- B. {A, B, C, D, E}
- C. {A, E}
- **D. {A, C, E}**

> **Đáp án đúng:** **D.** {A, C, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, C, E}`.

## Phần 3 (Câu 101 – 150)

### Câu 101

Given the following ERD, which mapping is correct? ( Cho lược đồ ERD. Ánh xạ đúng là: )![Sơ đồ câu 101](/quiz-assets/co-so-du-lieu/int1313-447/1765633332448_De_B.29.png)

- A. PERSON(PID PK, Name, DOB, Major, GPA, Salary, HireDate, WorkHours)
- **B. PERSON(PID PK, Name, DOB) STUDENT(PID PK/FK→PERSON, Major, GPA) EMPLOYEE(PID PK/FK→PERSON, Salary, HireDate) STUDENT_EMPLOYEE(PID PK, FK(PID)→STUDENT, FK(PID)→EMPLOYEE, WorkHours)**
- C. PERSON(PID PK, Name, DOB) STUDENT(SID PK, PID FK, Major, GPA) EMPLOYEE(EID PK, PID FK, Salary, HireDate) STUDENT_EMPLOYEE(SEID PK, SID FK, EID FK, WorkHours)
- D. PERSON(PID PK, Name, DOB) STUDENT(PID PK/FK→PERSON, Major, GPA) EMPLOYEE(PID PK/FK→PERSON, Salary, HireDate) STUDENT_EMPLOYEE(PID PK/FK→PERSON, Major, GPA, Salary, HireDate, WorkHours)

> **Đáp án đúng:** **B.** PERSON(PID PK, Name, DOB) STUDENT(PID PK/FK→PERSON, Major, GPA) EMPLOYEE(PID PK/FK→PERSON, Salary, HireDate) STUDENT_EMPLOYEE(PID PK, FK(PID)→STUDENT, FK(PID)→EMPLOYEE, WorkHours)
> *Căn cứ:* Áp dụng cách ánh xạ lớp cha – lớp con thành các quan hệ riêng: STUDENT và EMPLOYEE kế thừa PID làm PK/FK tham chiếu PERSON. StudentEmployee là lớp con chung (đa kế thừa) của cả Student và Employee nên dùng PID làm PK đồng thời có hai FK tham chiếu STUDENT và EMPLOYEE cùng thuộc tính riêng WorkHours.

### Câu 102

Given R(StudentID, CourseID, Instructor, InstructorOffice) with FDs: (StudentID,CourseID)→Instructor and Instructor→InstructorOffice. Assume R is in 1NF. What is the highest normal form of R? (Cho R(StudentID, CourseID, Instructor, InstructorOffice) với các FD: (StudentID,CourseID)→Instructor và Instructor→InstructorOffice. Giả sử R ở 1NF. Dạng chuẩn cao nhất của R là gì?)

- A. 3NF
- **B. 1NF only**
- C. BCNF
- D. 2NF

> **Đáp án đúng:** **B.** 1NF only
> *Căn cứ:* Khóa ứng viên: `StudentIDCourseID`. Có thuộc tính không khóa phụ thuộc bộ phận vào tập con của khóa (`CourseID ⊂ StudentIDCourseID suy ra Instructor, InstructorOffice`) nên vi phạm 2NF, chỉ đạt **1NF**.

### Câu 103

F={AB→C, C→E, E→D}. $A^+$ là?

- A. {A,C}
- **B. {A}**
- C. {A,B}
- D. {A,E}

> **Đáp án đúng:** **B.** {A}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A}`.

### Câu 104

Cho R(A,B,C,D,E), F = {AB→C, C→A, A→D, D→E}. Phụ thuộc hàm nào suy ra được?

- A. D→A
- **B. C→E**
- C. B→E
- D. E→C

> **Đáp án đúng:** **B.** C→E
> *Căn cứ:* Bao đóng `(C)+ = {A, C, D, E}` chứa `E`, nên suy ra được `C→E`.

### Câu 105

Dependent (BirthDate, DepName) is a weak entity dependent on Employee (EmpID). Which ER diagram below is most suitable? ( Dependent (BirthDate,DepName) là thực thể yếu (weak entity) phụ thuộc Employee(EmpID). Lược đồ ER nào sau đây phù hợp nhất? )

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551455506_De_A.3.b.png)
- **B.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551464009_De_A.3.c.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551472251_De_A.3.d.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551441802_De_A.3.a.png)

> **Đáp án đúng:** **B.** Sơ đồ ER có thực thể yếu Dependent (hình chữ nhật nét đôi) với khóa bộ phận DepName (gạch chân nét đứt), liên kết qua quan hệ định danh belong (hình thoi nét đôi, chân chim phía Dependent) tới thực thể mạnh Employee (EmpID gạch chân nét liền).
> *Căn cứ:* Thực thể yếu Dependent phải biểu diễn bằng hình chữ nhật nét đôi, khóa bộ phận DepName gạch chân nét đứt và quan hệ định danh belong bằng hình thoi nét đôi.

### Câu 106

Given R(StudentID, CourseID, Grade, StudentName) with FDs: (StudentID, CourseID)→Grade and StudentID→StudentName. Assume R is in 1NF. What is the highest normal form of R? ( Cho quan hệ R(StudentID, CourseID, Grade, StudentName) với các phụ thuộc hàm: (StudentID, CourseID)→Grade và StudentID→StudentName. Giả sử R ở 1NF. Dạng chuẩn cao nhất của R là: )

- **A. Chỉ 1NF**
- B. 3NF
- C. BCNF
- D. 2NF

> **Đáp án đúng:** **A.** Chỉ 1NF
> *Căn cứ:* Khóa ứng viên: `StudentIDCourseID`. Có thuộc tính không khóa phụ thuộc bộ phận vào tập con của khóa (`StudentID ⊂ StudentIDCourseID suy ra StudentName`) nên vi phạm 2NF, chỉ đạt **1NF**.

### Câu 107

Cho R(A,B,C,D,E,F), F = {AD→B, B→C, C→E, E→F}. Bao đóng (AD)+ là:

- A. {A, B, C, D, E}
- **B. {A, B, C, D, E, F}**
- C. {A, C, D, E, F}
- D. {A, B, D}

> **Đáp án đúng:** **B.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, D}`, thu được `(AD)+ = {A, B, C, D, E, F}`.

### Câu 108

Let R(A,B,C,D), F = {A→B, B→C, CD→A}. What is (CD)+? ( Cho R(A,B,C,D), F = {A→B, B→C, CD→A}. Bao đóng (CD)+ là: )

- A. {C, D}
- **B. {A, B, C, D}**
- C. {B, C, D}
- D. {A, C, D}

> **Đáp án đúng:** **B.** {A, B, C, D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C, D}`, thu được `(CD)+ = {A, B, C, D}`.

### Câu 109

Trong hệ thống quản lý hồ sơ, mỗi người dùng (User) có thể có nhiều hồ sơ (Profile) và hồ sơ luôn thuộc về một người dùng nào đó. Lược đồ ER nào dưới đây phản ánh quan hệ trên ?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766552650523_INT1313_DM_000003_4.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766552642909_INT1313_DM_000003_3.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766552632399_INT1313_DM_000003_2.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766552624950_INT1313_DM_000003_1.png)

> **Đáp án đúng:** **C.** Sơ đồ ER nối User (nét đơn – tham gia bộ phận, phía 1) qua hình thoi has tới Profile (nét đôi kèm chân chim – tham gia toàn phần, phía nhiều).
> *Căn cứ:* Mỗi User có thể có nhiều Profile biểu thị tham gia bộ phận phía User (nét đơn) và bản số 1:N (chân chim phía Profile). Profile luôn thuộc về một User biểu thị tham gia toàn phần phía Profile (nét đôi).

### Câu 110

Cho R(A,B,C,D,E), F = {A→B, B→C, AC→D, D→E}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- **A. 2NF**
- B. chỉ 1NF
- C. 3NF
- D. BCNF

> **Đáp án đúng:** **A.** 2NF
> *Căn cứ:* Khóa ứng viên duy nhất là `A` (gồm 1 thuộc tính) nên không có phụ thuộc bộ phận, tức đạt **2NF**. Tuy nhiên `B→C` và `D→E` là phụ thuộc bắc cầu của thuộc tính không khóa nên vi phạm 3NF.

### Câu 111

Cho R(A,B,C,D,E), F = {AB→C, A→C, C→D, D→E}. Phụ thuộc hàm nào dư thừa?

- A. C→D
- B. A→C
- **C. AB→C**
- D. D→E

> **Đáp án đúng:** **C.** AB→C
> *Căn cứ:* Từ `A→C` (theo luật tăng trưởng thêm `B`) suy ra ngay `AB→C`, nên `AB→C` là phụ thuộc hàm dư thừa.

### Câu 112

ERD:

![Sơ đồ câu 112](/quiz-assets/co-so-du-lieu/int1313-447/1766677304082_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. PUBLISHER(PubID PK, Name, BookID FK→BOOK(BookID) NOT NULL); BOOK(BookID PK, Title); BOOK_KEYWORDS(BookID FK→BOOK(BookID), Keywords, PK(BookID, Keywords))
- B. PUBLISHER(PubID PK, Name); BOOK(BookID PK, Title, PubID FK→PUBLISHER(PubID) NOT NULL); BOOK_KEYWORDS(BookID, PubID, FK(BookID,PubID)→BOOK(BookID,PubID), Keywords, PK(BookID, PubID, Keywords))
- C. PUBLISHER(PubID PK, Name); BOOK(BookID PK, Title); BOOK_KEYWORDS(Keywords PK, BookID FK→BOOK(BookID))
- **D. PUBLISHER(PubID PK, Name); BOOK(BookID PK, Title, PubID FK→PUBLISHER(PubID) NOT NULL); BOOK_KEYWORDS(BookID FK→BOOK(BookID), Keywords, PK(BookID, Keywords))**

> **Đáp án đúng:** **D.** PUBLISHER(PubID PK, Name); BOOK(BookID PK, Title, PubID FK→PUBLISHER(PubID) NOT NULL); BOOK_KEYWORDS(BookID FK→BOOK(BookID), Keywords, PK(BookID, Keywords))
> *Căn cứ:* Quan hệ 1:N Publishes có tham gia toàn phần (nét đôi) ở phía thực thể mạnh Book nên đưa PubID làm FK NOT NULL vào bảng BOOK. Thuộc tính đa trị Keywords của Book được tách thành bảng BOOK_KEYWORDS(BookID FK→BOOK(BookID), Keywords, PK(BookID, Keywords)).

### Câu 113

Hospital system: each Patient belongs to exactly one Ward, and each Ward can manage many Patients. Which ER mapping best matches this description?

(Hệ thống bệnh viện: mỗi Patient thuộc đúng 1 Ward; một Ward có thể quản lý nhiều Patient. Lược đồ nào phù hợp nhất?)

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632646765_De_B.1.c.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632627513_De_B.1.a.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632641447_De_B.1.b.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632651115_De_B.1.d.png)

> **Đáp án đúng:** **C.** Sơ đồ ER biểu diễn quan hệ 1:N giữa Ward (nét đơn phía 1) qua hình thoi manage tới Patient (chân chim phía nhiều).
> *Căn cứ:* Một Ward quản lý nhiều Patient và mỗi Patient thuộc đúng 1 Ward là quan hệ 1:N từ Ward sang Patient, nên ký hiệu chân chim đặt ở phía Patient và đường đơn ở phía Ward.

### Câu 114

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Giả sử Title là duy nhất, lấy Name của sinh viên đã đăng ký môn 'Database' nhưng KHÔNG đăng ký môn 'AI'.

- A. $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))))$
- B. $\pi_{Name}(STUDENT) - \pi_{Name}(STUDENT \bowtie \pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)))$
- **C.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) - \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))))$
- D. $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) \cup \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))))$

> **Đáp án đúng:** **C.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) - \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))))$
> *Căn cứ:* Lấy hiệu giữa tập SID đăng ký 'Database' và tập SID đăng ký 'AI' (trừ trên SID trước để tránh lỗi trùng tên), sau đó nối với STUDENT rồi chiếu Name.

### Câu 115

Một sinh viên có thể học nhiều môn học, và mỗi môn học có thể được nhiều sinh viên đăng ký. Mối quan hệ giữa SinhVien và MonHoc là gì?

- **A. N–N**
- B. 1–N
- C. N–1
- D. 1–1

> **Đáp án đúng:** **A.** N–N
> *Căn cứ:* Một sinh viên học nhiều môn học và mỗi môn học có nhiều sinh viên đăng ký là mối quan hệ nhiều–nhiều (N–N).

### Câu 116

Trong quản lý người dùng, 1 ROLE (RID, NAME) có thể hoặc là ADMIN(FUNC) hoặc là USER(INTEREST). Lược đồ nào dưới đây thể hiện quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766671613410_INT1313_DH_000003_4.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766671582238_INT1313_DH_000003_1.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766671595053_INT1313_DH_000003_2.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766671605782_INT1313_DH_000003_3.png)

> **Đáp án đúng:** **C.** Sơ đồ EER dùng tam giác ngược ISA nối lớp cha ROLE(RID, Name) xuống hai lớp con ADMIN(Func) và USER(Interest) kèm ký hiệu tập con.
> *Căn cứ:* Quan hệ chuyên biệt hóa/tổng quát hóa (ROLE có thể là ADMIN hoặc USER) được biểu diễn trong EER bằng hình tam giác ghi nhãn ISA cùng ký hiệu tập con nối tới các lớp con, không dùng hình thoi hay nhãn has.

### Câu 117

Cho R(A,B,C,D,E), F = {AB→C, C→A, A→D, D→E}. Bao đóng C+ là:

- A. {A, C}
- B. {A, B, C, D, E}
- **C. {A, C, D, E}**
- D. {C, D, E}

> **Đáp án đúng:** **C.** {A, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C}`, thu được `(C)+ = {A, C, D, E}`.

### Câu 118

Cho R(A,B,C,D), F = {AB→C, C→D}. Phụ thuộc hàm không tầm thường nào sau đây được suy ra từ F?

- A. D→B
- **B. AB→D**
- C. D→A
- D. C→A

> **Đáp án đúng:** **B.** AB→D
> *Căn cứ:* Bao đóng `(AB)+ = {A, B, C, D}` chứa `D`, nên suy ra được `AB→D`.

### Câu 119

Nếu chọn đặt khóa ngoại FK trong bảng A trỏ sang B, cần gì để đảm bảo đúng quan hệ 1–1?

- A. FK phải NOT NULL là đủ (và A tham gia toàn phần).
- B. Chỉ cần INDEX trên FK (và thêm NOT NULL nếu A tham gia toàn phần).
- C. Không cần ràng buộc gì, ER tự đảm bảo.
- **D. FK phải UNIQUE (và thêm NOT NULL nếu A tham gia toàn phần).**

> **Đáp án đúng:** **D.** FK phải UNIQUE (và thêm NOT NULL nếu A tham gia toàn phần).
> *Căn cứ:* Để bảo đảm bản số 1–1 khi đặt FK trong bảng `A` tham chiếu bảng `B`, FK cần có ràng buộc `UNIQUE` (và thêm `NOT NULL` nếu `A` tham gia toàn phần).

### Câu 120

Trong mô hình quan hệ, một 'thuộc tính đa trị' từ ER khi ánh xạ sang lược đồ quan hệ thường được biểu diễn bằng…

- A. Một cột TEXT NOT NULL
- B. Danh sách giá trị phân tách bởi dấu phẩy trong một cột
- **C. Bảng phụ (owner_id, value) với PK(owner_id, value)**
- D. Một cột JSON bắt buộc

> **Đáp án đúng:** **C.** Bảng phụ (owner_id, value) với PK(owner_id, value)
> *Căn cứ:* Thuộc tính đa trị trong ER khi ánh xạ sang mô hình quan hệ chuẩn (1NF) được tách thành bảng phụ gồm khóa ngoại tham chiếu thực thể chủ và giá trị thuộc tính, cả hai hợp thành PK(owner_id, value).

### Câu 121

Cho R(A,B,C,D,E,F), F = {F→A, A→B, B→C, CD→E}. Bao đóng F+ là:

- **A. {A, B, C, F}**
- B. {A, B, C, D, E, F}
- C. {A, C, F}
- D. {F}

> **Đáp án đúng:** **A.** {A, B, C, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{F}`, thu được `(F)+ = {A, B, C, F}`.

### Câu 122

Cho lược đồ ERD:

![Sơ đồ câu 122](/quiz-assets/co-so-du-lieu/int1313-447/1766675903406_image.png)

Kết quả của quá trình ánh xạ lược đồ ERD nói trên là:

- **A. COURSE(CID PK, Title); COURSE_TOPIC(CID FK→COURSE(CID), Topic, PK(CID, Topic)); PREREQ(CID FK→COURSE(CID), PreCID FK→COURSE(CID), MinGrade, PK(CID, PreCID))**
- B. COURSE(CID PK, Title); PREREQ(CID FK→COURSE(CID), PreCID FK→COURSE(CID), MinGrade, PK(MinGrade))
- C. COURSE(CID PK, Title, Topic); COURSE_TOPIC(CID FK→COURSE(CID), Topic, PK(CID, Topic)); PREREQ(CID FK→COURSE(CID), PreCID FK→COURSE(CID), MinGrade, PK(CID))
- D. COURSE(CID PK, Title); TOPIC(Topic PK, CID FK→COURSE(CID)); PREREQ(CID FK→COURSE(CID), Topic FK→TOPIC(Topic), MinGrade)

> **Đáp án đúng:** **A.** COURSE(CID PK, Title); COURSE_TOPIC(CID FK→COURSE(CID), Topic, PK(CID, Topic)); PREREQ(CID FK→COURSE(CID), PreCID FK→COURSE(CID), MinGrade, PK(CID, PreCID))
> *Căn cứ:* Thuộc tính đa trị Topic của COURSE được tách thành bảng COURSE_TOPIC(CID FK, Topic, PK(CID, Topic)). Quan hệ đệ quy nhiều–nhiều PREREQ(M:N) kèm thuộc tính MinGrade được ánh xạ thành bảng riêng PREREQ(CID FK, PreCID FK, MinGrade, PK(CID, PreCID)).

### Câu 123

Cho R(A,B,C,D,E), F = {AB→C, C→A, A→D, D→E}. Bao đóng C+ là:

- A. {A, B, C, D, E}
- **B. {A, C, D, E}**
- C. {C, D, E}
- D. {A, C}

> **Đáp án đúng:** **B.** {A, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C}`, thu được `(C)+ = {A, C, D, E}`.

### Câu 124

F={A→B, B→C}. Tính (BC)⁺.

- A. {A,B,C}
- B. {C}
- C. {B}
- **D. {B,C}**

> **Đáp án đúng:** **D.** {B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{B, C}`, thu được `(BC)+ = {B, C}`.

### Câu 125

Cho R(A,B,C,D,E,F), F = {AB→D, D→E, E→B, C→F}. Bao đóng (AC)+ là:

- A. {A, B, C, D, F}
- B. {A, C, D, E, F}
- **C. {A, C, F}**
- D. {A, C}

> **Đáp án đúng:** **C.** {A, C, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, C, F}`.

### Câu 126

R(A,B,C,D,E,F), F={A→B, B→D, CD→E, E→F}. Bao đóng (AC)+ là:

- **A. {A, B, C, D, E, F}**
- B. {A, B, C, D, E}
- C. {A, C, D, F}
- D. {A, B, C, D}

> **Đáp án đúng:** **A.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E, F}`.

### Câu 127

Given COURSE(CID, Title, Dept, Credits), ENROLL(SID, CID, Semester, Grade). Retrieve CIDs of courses in 'CS' Dept that have at least one enrollment record in '2025_Fall' Semester. Which expression is correct? (Cho COURSE(CID, Title, Dept, Credits), ENROLL(SID, CID, Semester, Grade). Lấy CID của các môn thuộc 'CS' Dept có ít nhất một bản ghi đăng ký trong '2025_Fall' Semester. Biểu thức đúng là?)

- A. $\pi_{CID}(\sigma_{Dept='CS'}(COURSE)) - \pi_{CID}(\sigma_{Semester='2025_Fall'}(ENROLL))$
- B. $\pi_{CID}(\sigma_{Semester='2025_Fall'}(COURSE \bowtie ENROLL))$
- C. $\pi_{CID}(\sigma_{Dept='CS'}(COURSE)) \cap \pi_{CID}(\sigma_{Semester='2025_Fall'}(ENROLL))$
- **D.** $\pi_{CID}(\sigma_{Dept='CS' \land Semester='2025_Fall'}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **D.** $\pi_{CID}(\sigma_{Dept='CS' \land Semester='2025_Fall'}(COURSE \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên COURSE ⋈ ENROLL theo CID, chọn các bản ghi có Dept='CS' và Semester='2025_Fall', rồi chiếu CID. *(Lưu ý: phép giao giữa các tập CID từng bảng cũng tương đương về mặt toán học vì CID là thuộc tính chung duy nhất).*

### Câu 128

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 128](/quiz-assets/co-so-du-lieu/int1313-447/1766567431269_INT1313_DM_000030.png)

- A. CUSTOMER(CustID PK, Name); REFERS(CustID FK, RefCustID FK, PK(RefCustID))
- B. CUSTOMER(CustID PK, Name); REFERS(RefCustID PK, CustID FK)
- C. CUSTOMER(CustID PK, Name, ReferrerID FK→CUSTOMER NOT NULL UNIQUE)
- **D. CUSTOMER(CustID PK, Name, ReferrerID FK→CUSTOMER NULL)**

> **Đáp án đúng:** **D.** CUSTOMER(CustID PK, Name, ReferrerID FK→CUSTOMER NULL)
> *Căn cứ:* Quan hệ đệ quy refers trên Customer có bản số (0..1 : N), tức mỗi khách hàng có thể được giới thiệu bởi tối đa 1 khách hàng khác. Ánh xạ chuẩn cho quan hệ đệ quy 1:N tùy chọn là thêm khóa ngoại tự tham chiếu ReferrerID FK→CUSTOMER cho phép NULL ngay trong bảng CUSTOMER.

### Câu 129

INSTRUCTOR(IID, IName, Dept): Chứa thông tin giảng viên

TEACH(IID, CID, Semester,Room): Chứa thông tin giảng viện dạy, môn, kỳ và phòng nào, IID tham chiếu tới IID của INSTRUCTOR, CID tham chiếu tới CID của COURSE, Room tham chiếu tới Room của ROOM.

ROOM(Room, Building, Capacity): Chứa thông tn phòng

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học. Lấy Title của các môn được dạy tại Building='A' trong Semester='2025_Fall'.

- A. $\pi_{Title}(\sigma_{Semester='2025\_Fall'}(TEACH \bowtie COURSE)) - \pi_{Title}(\sigma_{Building='A'}(ROOM))$
- B. $\pi_{Title}(\sigma_{Building='A'}(ROOM) \bowtie \sigma_{Semester='2025\_Fall'}(COURSE) \bowtie TEACH)$
- **C.** $\pi_{Title}(\sigma_{Building='A' \land Semester='2025\_Fall'}(TEACH \bowtie ROOM \bowtie COURSE))$
- D. $\sigma_{Building='A' \land Semester='2025\_Fall'}(\pi_{Title}(TEACH \bowtie ROOM \bowtie COURSE))$

> **Đáp án đúng:** **C.** $\pi_{Title}(\sigma_{Building='A' \land Semester='2025\_Fall'}(TEACH \bowtie ROOM \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên TEACH ⋈ ROOM ⋈ COURSE (theo Room và CID), lọc Building='A' ∧ Semester='2025_Fall' trước rồi mới chiếu Title.

### Câu 130

ERD:

![Sơ đồ câu 130](/quiz-assets/co-so-du-lieu/int1313-447/1766677482756_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK→DOCTOR(DID), ClinicID FK→CLINIC(ClinicID), Schedule, Role, PK(DID,ClinicID))
- B. DOCTOR(DID PK, Name, ClinicID FK→CLINIC(ClinicID)); CLINIC(ClinicID PK, Name); SCHEDULE(Role, Schedule, DID FK→DOCTOR(DID))
- C. DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK→DOCTOR(DID), ClinicID FK→CLINIC(ClinicID), Schedule, Role, PK(DID,ClinicID, Schedule))
- **D. DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK→DOCTOR(DID), ClinicID FK→CLINIC(ClinicID), Role, PK(DID,ClinicID)); WORK_SCHEDULE(DID, ClinicID, Schedule, FK(DID,ClinicID)→WORKS_AT(DID,ClinicID), PK(DID,ClinicID,Schedule))**

> **Đáp án đúng:** **D.** DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK→DOCTOR(DID), ClinicID FK→CLINIC(ClinicID), Role, PK(DID,ClinicID)); WORK_SCHEDULE(DID, ClinicID, Schedule, FK(DID,ClinicID)→WORKS_AT(DID,ClinicID), PK(DID,ClinicID,Schedule))
> *Căn cứ:* Quan hệ M:N Works at giữa Doctor và Clinic kèm thuộc tính đơn trị Role ánh xạ thành bảng WORKS_AT(DID, ClinicID, Role, PK(DID, ClinicID)). Thuộc tính đa trị Schedule gắn trên quan hệ Works at phải tách thành bảng riêng WORK_SCHEDULE có khóa ngoại tham chiếu WORKS_AT(DID, ClinicID) và PK(DID, ClinicID, Schedule).

### Câu 131

Trong ER, thuộc tính tổng hợp Address{Street, City, Zip} của Customer khi ánh xạ sang mô hình quan hệ nên được biểu diễn như thế nào?

- A. Ghép các thành phần vào khóa chính của CUSTOMER
- **B. Tách thành các cột riêng trong cùng bảng CUSTOMER (Street, City, Zip)**
- C. Tạo bảng ADDRESS riêng không có khóa ngoại
- D. Lưu Address vào một cột TEXT duy nhất

> **Đáp án đúng:** **B.** Tách thành các cột riêng trong cùng bảng CUSTOMER (Street, City, Zip)
> *Căn cứ:* Thuộc tính tổng hợp (composite) Address{Street, City, Zip} được ánh xạ bằng cách trải phẳng các thuộc tính thành phần đơn (Street, City, Zip) thành các cột riêng trong chính bảng CUSTOMER.

### Câu 132

Cho R(A,B,C,D,E), F = {AB→C, C→A, A→D, D→E}. Phụ thuộc hàm nào suy ra được?

- A. D→A
- **B. C→E**
- C. E→C
- D. B→E

> **Đáp án đúng:** **B.** C→E
> *Căn cứ:* Theo tính bắc cầu: `C → A` (đã cho), `A → D`, `D → E` ⇒ suy ra `C → E`.

### Câu 133

Cho quan hệ R(A,B,C,D), F={AB→C, C→D}. Siêu khóa nào đúng?

- A. C
- **B. AB**
- C. AC
- D. A

> **Đáp án đúng:** **B.** AB
> *Căn cứ:* Bao đóng `(AB)+` phủ toàn bộ thuộc tính `{A, B, C, D}`, nên `AB` là siêu khóa của `R`.

### Câu 134

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn Dept='CS' có đăng ký trong '2025_Fall' nhưng không có đăng ký trong '2025_Spring'.

- A. $\pi_{CID}(\sigma_{Semester='2025\_Fall'}(ENROLL)) - \pi_{CID}(\sigma_{Dept='CS'}(COURSE))$
- B. $\pi_{CID}(\sigma_{Dept='CS'}(COURSE)) - \pi_{CID}(\sigma_{Semester='2025\_Spring'}(ENROLL))$
- C. $\pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Fall'}(COURSE \bowtie ENROLL)) \cap \pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
- **D.** $\pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Fall'}(COURSE \bowtie ENROLL)) - \pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **D.** $\pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Fall'}(COURSE \bowtie ENROLL)) - \pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
> *Căn cứ:* Lấy tập CID các môn Dept='CS' có đăng ký trong '2025_Fall' rồi dùng phép hiệu (−) loại đi tập CID các môn Dept='CS' có đăng ký trong '2025_Spring'.

### Câu 135

F={A→BC, B→A}. Tính A⁺.

- A. {A,B}
- **B. {A,B,C}**
- C. {B,C}
- D. {A}

> **Đáp án đúng:** **B.** {A,B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C}`.

### Câu 136

Thuộc tính dẫn xuất: Age của PERSON tính từ BirthDate. Khi ánh xạ, cách đúng là gì?

- **A. Không lưu Age; chỉ lưu BirthDate và tính Age khi cần.**
- B. Lưu Age trực tiếp trong PERSON để truy vấn nhanh.
- C. Tạo bảng AGE(PID PK, Age).
- D. Lưu Age và BirthDate; đồng bộ bằng trigger là bắt buộc trong mô hình quan hệ.

> **Đáp án đúng:** **A.** Không lưu Age; chỉ lưu BirthDate và tính Age khi cần.
> *Căn cứ:* Thuộc tính dẫn xuất Age không nên lưu trực tiếp trong bảng PERSON; chỉ lưu thuộc tính gốc BirthDate và tính Age bằng biểu thức truy vấn hoặc view khi cần.

### Câu 137

Cho ERD:

![Sơ đồ câu 137](/quiz-assets/co-so-du-lieu/int1313-447/1764122555624_image.png)

Quan hệ nào dưới đây thể hiện ERD trên ?

- A. ASSIGN(EID PK, TID PK, Date) không FK
- B. TASK(TID PK, EID, Date)
- C. EMP(EID PK, TID, Date)
- **D. EMP(EID PK); TASK(TID PK); ASSIGN(EID FK,TID FK, Date, PK(EID,TID,Date))**

> **Đáp án đúng:** **D.** EMP(EID PK); TASK(TID PK); ASSIGN(EID FK,TID FK, Date, PK(EID,TID,Date))
> *Căn cứ:* Quan hệ assign có chân chim ở cả hai phía Employee và Task (M:N) cùng thuộc tính Date, nên cần ánh xạ thành ba bảng EMP(EID PK), TASK(TID PK) và bảng trung gian ASSIGN chứa hai khóa ngoại EID, TID cùng Date.

### Câu 138

Cho R(A,B,C,D,E,F), F = {A→D, D→E, B→C, CE→F}. Bao đóng A+ là:

- A. {A, D, E, F}
- B. {A, B, C, D, E, F}
- C. {A, D}
- **D. {A, D, E}**

> **Đáp án đúng:** **D.** {A, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, D, E}`.

### Câu 139

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

INSTRUCTOR(IID, IName, Dept): Chứa thông tin giảng viên

ADVISE(SID, IID): Chứa thông tin cố vấn học tập, SID tham chiếu tới SID của STUDENTS, IID tham chiếu tới IID của INSTRUCTOR. Lấy SID của sinh viên được cố vấn bởi giảng viên thuộc Dept='CS'.

- A. $\pi_{IID}(ADVISE \bowtie \sigma_{Dept='CS'}(INSTRUCTOR))$
- **B.** $\pi_{SID}(ADVISE \bowtie \sigma_{Dept='CS'}(INSTRUCTOR))$
- C. $\pi_{SID}(ADVISE) - \pi_{SID}(\sigma_{Dept='CS'}(INSTRUCTOR))$
- D. $\pi_{SID}(\sigma_{Dept='CS'}(ADVISE))$

> **Đáp án đúng:** **B.** $\pi_{SID}(ADVISE \bowtie \sigma_{Dept='CS'}(INSTRUCTOR))$
> *Căn cứ:* Lọc giảng viên Dept='CS' trong INSTRUCTOR, kết nối tự nhiên với ADVISE theo IID rồi chiếu SID.

### Câu 140

Trong hệ thống quản lý trường quay, một diễn viên có thể đóng nhiều phim, một phim có nhiều diễn viên, diễn viên sẽ có vai trò khác nhau trong mỗi phim mình đóng. Thiết kế nào dưới đây thể hiện quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766550461397_INT1313_DO_000005_3.png)
- **B.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766550466892_INT1313_DO_000005_4.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766550455287_INT1313_DO_000005_2.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766550448083_INT1313_DO_000005_1.png)

> **Đáp án đúng:** **B.** Sơ đồ `[Actor] >— <cast> —< [Movie]` có thuộc tính `Role` gắn vào `<cast>`
> *Căn cứ:* Diễn viên đóng nhiều phim và phim có nhiều diễn viên là liên kết M–N (chân chim ở cả hai đầu `Actor` và `Movie`), còn vai diễn `Role` thay đổi theo từng cặp `(Actor, Movie)` nên là thuộc tính gắn trực tiếp vào hình thoi liên kết `<cast>`.

### Câu 141

Cho R(A,B,C,D,E), F = {A→B, B→C, AC→D, D→E}. Bao đóng A+ là:

- A. {A, B, C, D}
- B. {A, B, C}
- C. {A, B, C, E}
- **D. {A, B, C, D, E}**

> **Đáp án đúng:** **D.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E}`.

### Câu 142

Let R(A,B,C,D) with F = {A→B, B→C, A→D}. Assume R is in 1NF. What is the highest normal form of R? (Cho R(A,B,C,D) với F = {A→B, B→C, A→D}. Giả sử R đang ở 1NF. Dạng chuẩn cao nhất của R là gì?)

- A. BCNF
- B. 3NF (but not BCNF)
- C. 1NF only
- **D. 2NF (but not 3NF)**

> **Đáp án đúng:** **D.** 2NF (but not 3NF)
> *Căn cứ:* Khóa ứng viên: `A`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `B→C` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 143

Cho R(A,B,C,D,E,F), F = {A→BC, C→D, E→F}. Phụ thuộc hàm nào suy ra được?

- A. D→A
- B. A→F
- **C. A→D**
- D. C→B

> **Đáp án đúng:** **C.** A→D
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D}` chứa `D`, nên suy ra được `A→D`.

### Câu 144

Cho R(A,B), S(B,C), phép chiếu π_{A,C}(R ⋈ S) tương đương với đáp án nào dưới đây

- **A. π_{A,C}(R ⋈ S) = π_{A,C}((π_{A,B}R) ⋈ (π_{B,C}S))**
- B. π_{A,C}(R ⋈ S) = (π_A R) × (π_C S)
- C. π_{A,C}(R × S) = (π_{A,B}R) ⋈ (π_{B,C}S)
- D. π_{A,C}(R ⋈ S) = (π_A R) ⋈ (π_C S)

> **Đáp án đúng:** **A.** π_{A,C}(R ⋈ S) = π_{A,C}((π_{A,B}R) ⋈ (π_{B,C}S))
> *Căn cứ:* Khi đẩy phép chiếu xuống trước phép kết nối tự nhiên R(A,B) ⋈ S(B,C), bắt buộc phải giữ lại thuộc tính kết nối B ở cả hai vế nên π_{A,C}(R ⋈ S) = π_{A,C}((π_{A,B}R) ⋈ (π_{B,C}S)).

### Câu 145

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

PREREQ(CID, PreCID); Chứa thông tin môn tiên quyết. CID khác PreCID, đều tham chiếu tới CID của COURSE.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn có ít nhất một đăng ký và không phải là môn tiên quyết của bất kỳ môn nào (tức không xuất hiện ở PreCID).

- A. $\pi_{CID}(ENROLL) - \pi_{PreCID}(PREREQ)$
- B. $\pi_{CID}(ENROLL) \cup \rho_{CID}(\pi_{PreCID}(PREREQ))$
- C. $\pi_{CID}(ENROLL) \cap \rho_{CID}(\pi_{PreCID}(PREREQ))$
- **D.** $\pi_{CID}(ENROLL) - \rho_{CID}(\pi_{PreCID}(PREREQ))$

> **Đáp án đúng:** **D.** $\pi_{CID}(ENROLL) - \rho_{CID}(\pi_{PreCID}(PREREQ))$
> *Căn cứ:* Lấy tập CID có đăng ký từ ENROLL trừ đi tập PreCID từ PREREQ sau khi đổi tên cột ρ_{CID} để hai quan hệ tương thích hợp (cùng tên thuộc tính CID).

### Câu 146

Trong ERD, ta có thực thể Person(PID, Name) và thực thể con Student(Major), với mối quan hệ Student ISA Person. Phát biểu nào sau đây là đúng về mối quan hệ này?

- A. Person và Student là hai thực thể độc lập, không liên quan về mặt khóa và ý nghĩa
- B. Student là kiểu tổng quát, Person là kiểu cụ thể hơn
- **C. Mọi Student đều là một Person**
- D. Mọi Person đều là Student

> **Đáp án đúng:** **C.** Mọi Student đều là một Person
> *Căn cứ:* Quan hệ chuyên biệt hóa Student ISA Person biểu thị Student là lớp con của Person, nghĩa là mọi thể hiện Student đều là một Person và kế thừa thuộc tính cùng khóa từ Person.

### Câu 147

STUDENT(Major) và EMPLOYEE(Salary) đều là PERSON(PID, Name). Lược đồ nào dưới đây thể hiện quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547637826_INT1313_DT_000003_1.png)
- **B.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547649808_INT1313_DT_000003_3.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547655583_INT1313_DT_000003_4.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547643918_INT1313_DT_000003_2.png)

> **Đáp án đúng:** **B.** Sơ đồ chuyên biệt hóa `Person` nối tam giác `ISA` → `Student(Major)` & `Employee(Salary)`
> *Căn cứ:* Quan hệ cha–con / chuyên biệt hóa (`Student` và `Employee` kế thừa từ `Person`) trong mô hình EER chuẩn dùng ký hiệu tam giác ngược `ISA`.

### Câu 148

Cho R(A,B,C,D,E,F), F = {A→B, B→C, CD→E, E→F}. Bao đóng A+ là:

- A. {A}
- **B. {A, B, C}**
- C. {A, B, C, D}
- D. {A, B, C, D, E, F}

> **Đáp án đúng:** **B.** {A, B, C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C}`.

### Câu 149

Each student can register for many courses, each course has many students. At the end of the course, the student's grade will be stored according to the registration information. Which ER diagram below is most suitable? ( Mỗi sinh viên có thể đăng ký nhiều học phần, mỗi học phần có nhiều sinh viên. Kết thúc khóa học điểm của SV sẽ được lưu theo thông tin đăng ký. Lược đồ ER nào sau đây phù hợp nhất? )

- **A.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551395968_De_A.2.a.png)
- B. *(Ảnh sơ đồ phương án gốc bị thiếu: 1765551287206_De_A.2.c..png)*
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551386413_De_A.2.d.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551274067_De_A.2.b.png)

> **Đáp án đúng:** **A.** Sơ đồ ER biểu diễn quan hệ M:N (chân chim hai phía) giữa Student và Course qua hình thoi enroll, với thuộc tính grade (hình elip) gắn trực tiếp vào quan hệ enroll.
> *Căn cứ:* Quan hệ giữa Student và Course là nhiều–nhiều (M:N), còn điểm (grade) phụ thuộc vào từng lượt đăng ký của sinh viên ở học phần tương ứng nên phải là thuộc tính gắn trên mối quan hệ enroll (không gắn vào Course hay vẽ thành thực thể Grade).

### Câu 150

Cho R(A,B,C,D,E), F = {ABD→C, AB→C, C→E}. Thuộc tính nào thừa ở vế trái của ABD→C?

- A. A
- B. B
- **C. D**
- D. Không có thuộc tính thừa

> **Đáp án đúng:** **C.** D
> *Căn cứ:* Trong `ABD→C`, do `AB→C` đã có sẵn nên bỏ `D` khỏi vế trái vẫn suy ra được `C`; vì vậy `D` là thuộc tính thừa ở vế trái.

## Phần 4 (Câu 151 – 200)

### Câu 151

Cho R(A,B,C,D,E,F), F = {B→D, D→E, AE→F, C→A}. Bao đóng (BC)+ là:

- A. {B, C, D, E, F}
- B. {A, B, C, D, E}
- **C. {A, B, C, D, E, F}**
- D. {A, B, C, D}

> **Đáp án đúng:** **C.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{B, C}`, thu được `(BC)+ = {A, B, C, D, E, F}`.

### Câu 152

Let R(A,B,C,D) with F = {A→B, B→C}. Which of the following is a correct BCNF decomposition of R? (Cho R(A,B,C,D) với F = {A→B, B→C}. Phương án nào sau đây là một phép phân rã đúng về chuẩn BCNF?)

- A. { R1(A,B), R2(B,C), R3(C,D) }
- **B. { R1(B,C), R2(A,B), R3(A,D) }**
- C. { R1(A,B,D), R2(B,C) }
- D. { R1(A,B,C), R2(A,D) }

> **Đáp án đúng:** **B.** { R1(B,C), R2(A,B), R3(A,D) }
> *Căn cứ:* Phân rã `{ R1(B,C), R2(A,B), R3(A,D) }` bảo toàn thông tin (lossless) và mọi quan hệ con đều đạt BCNF.

### Câu 153

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Title của các môn được sinh viên Major='CS' đăng ký trong '2025_Fall'.

- A. $\sigma_{Major='CS' \land Semester='2025\_Fall'}(\pi_{Title}(COURSE))$
- **B.** $\pi_{Title}(\sigma_{Major='CS' \land Semester='2025\_Fall'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- C. $\pi_{Title}(\sigma_{Dept='CS' \land Semester='2025\_Fall'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- D. $\pi_{Title}(\sigma_{Major='CS'}(STUDENT)) \cap \pi_{Title}(\sigma_{Semester='2025\_Fall'}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **B.** $\pi_{Title}(\sigma_{Major='CS' \land Semester='2025\_Fall'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL ⋈ COURSE (theo SID và CID), lọc Major='CS' ∧ Semester='2025_Fall' rồi chiếu Title.

### Câu 154

Given COURSE(CID, Title), ENROLL(SID, CID), and assume course titles are unique. Retrieve SIDs of students who enrolled in BOTH courses titled 'Database' and 'AI'. Which expression is correct? (Cho COURSE(CID, Title), ENROLL(SID, CID), và giả sử Title là duy nhất. Lấy SID của sinh viên đã đăng ký CẢ HAI môn có Title là 'Database' và 'AI'. Biểu thức đúng là?)

- A. $\pi_{SID}(\sigma_{Title='Database' \land Title='AI'}(ENROLL \bowtie COURSE))$
- **B.** $\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))$
- C. $\pi_{SID}(ENROLL) - (\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE)))$
- D. $\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) \cup \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))$

> **Đáp án đúng:** **B.** $\pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE)) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))$
> *Căn cứ:* Dùng phép giao (∩) giữa tập SID đăng ký môn 'Database' và tập SID đăng ký môn 'AI', vì một bộ đơn lẻ không thể đồng thời có hai giá trị Title khác nhau.

### Câu 155

R(A,B,C,D), F={AB→C, C→D, D→B}. Dạng chuẩn cao nhất của R là?

- A. BCNF
- **B. 3NF nhưng không BCNF**
- C. 2NF nhưng không 3NF
- D. 1NF

> **Đáp án đúng:** **B.** 3NF nhưng không BCNF
> *Căn cứ:* Khóa ứng viên: `AB, AC, AD`. Mọi phụ thuộc hàm đều thỏa điều kiện 3NF, nhưng `C→D` có vế trái không phải siêu khóa nên vi phạm **BCNF**.

### Câu 156

Nếu thực thể NHÂN_VIÊN có thuộc tính PhụThuộc (chứa thông tin người thân của nhân viên), mô hình đúng là:

- A. PhụThuộc là thực thể riêng, có quan hệ 1–N với Nhân viên
- **B. Cả 1 và 3 đều đúng tùy mục đích**
- C. PhụThuộc là thuộc tính đa trị
- D. PhụThuộc là thuộc tính của Nhân viên

> **Đáp án đúng:** **B.** Cả 1 và 3 đều đúng tùy mục đích
> *Căn cứ:* Trong thiết kế ER, PhụThuộc có thể biểu diễn là thuộc tính đa trị nếu chỉ lưu thông tin gắn gọn với nhân viên, hoặc là thực thể riêng (thực thể yếu) có quan hệ 1–N với Nhân viên khi cần quản lý nhiều thuộc tính/quan hệ riêng; cả hai cách đều đúng tùy mục đích.

### Câu 157

Cho R(A,B,C,D), F = {AB→C, C→A}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. BCNF
- B. chỉ 1NF
- C. 2NF
- **D. 3NF**

> **Đáp án đúng:** **D.** 3NF
> *Căn cứ:* Khóa ứng viên: `ABD, BCD`. Mọi phụ thuộc hàm đều thỏa điều kiện 3NF, nhưng `AB→C` có vế trái không phải siêu khóa nên vi phạm **BCNF**.

### Câu 158

Given STUDENT(SID, Major), COURSE(CID, Title, Dept), ENROLL(SID, CID). Retrieve Titles of courses in Dept being 'CS' that were not enrolled by any student with Major being 'CS'. Which expression is correct? (Cho STUDENT(SID, Major), COURSE(CID, Title, Dept), ENROLL(SID, CID). Lấy Title của các môn thuộc Dept có giá trị là 'CS' mà không có sinh viên với Major là 'CS' nào đăng ký. Biểu thức đúng là?)

- A. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Major='CS'}(STUDENT) \bowtie ENROLL \bowtie COURSE)$
- B. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL)) - \pi_{Title}(\sigma_{Major='CS'}(STUDENT))$
- **C.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Dept='CS'}(\sigma_{Major='CS'}(STUDENT) \bowtie ENROLL \bowtie COURSE))$
- D. $\pi_{Title}(\sigma_{Dept='CS' \land Major='CS'}(COURSE \bowtie ENROLL \bowtie STUDENT))$

> **Đáp án đúng:** **C.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Dept='CS'}(\sigma_{Major='CS'}(STUDENT) \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Lấy tập Title các môn thuộc Dept='CS' trừ đi tập Title các môn thuộc Dept='CS' đã được sinh viên Major='CS' đăng ký (lọc Dept='CS' ở vế trừ giúp tránh xóa nhầm nếu môn thuộc khoa khác trùng Title).

### Câu 159

Với F={A→B, B→C}. Phụ thuộc nào không được suy ra?

- A. A→C
- B. AB→C
- **C. C→A**
- D. A→B

> **Đáp án đúng:** **C.** C→A
> *Căn cứ:* Bao đóng `(C)+ = {C}` không chứa `A`, nên `C→A` không suy ra được từ `F`.

### Câu 160

Person(PID, Name) là thực thể tổng quát, Student là thực thể con với thuộc tính Major. Lược đồ quan hệ nào sau đây là đúng?

- A. STUDENT(PID PK, Name, Major); không cần bảng PERSON
- **B. PERSON(PID PK, Name); STUDENT(PID PK/FK→PERSON, Major)**
- C. PERSON(PID PK, Name, Major)
- D. PERSON(PID PK, Name); STUDENT(SID PK, Name, Major)

> **Đáp án đúng:** **B.** PERSON(PID PK, Name); STUDENT(PID PK/FK→PERSON, Major)
> *Căn cứ:* Ánh xạ kế thừa chuẩn tạo bảng thực thể tổng quát PERSON(PID PK, Name) và bảng thực thể con STUDENT(PID PK/FK→PERSON, Major) dùng chung khóa chính PID kiêm khóa ngoại tham chiếu PERSON.

### Câu 161

Với F={A→BC, C→D, D→E}. Tính A⁺.

- **A. {A,B,C,D,E}**
- B. {A,C,E}
- C. {A,B,C}
- D. {A,B,D}

> **Đáp án đúng:** **A.** {A,B,C,D,E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E}`.

### Câu 162

Trong hệ thống quản lý trường đại học, mỗi lớp thuộc đúng 1 khoa; mỗi khoa quản lý nhiều lớp. Lược đồ nào dưới đây thể hiện quan hệ này ?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545413570_5-D.png)
- **B.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545442150_5-A.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545433879_5-B.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545407408_5-C.png)

> **Đáp án đúng:** **B.** Sơ đồ ER biểu diễn quan hệ 1:N giữa Dept (nét đơn phía 1) qua hình thoi belong tới Class (chân chim phía nhiều).
> *Căn cứ:* Mỗi khoa (Dept) quản lý nhiều lớp (Class) và mỗi lớp thuộc đúng 1 khoa là quan hệ 1:N từ Dept sang Class, tương ứng với đường đơn ở phía Dept và chân chim ở phía Class.

### Câu 163

Chọn phát biểu đúng về khóa ngoại (FK): Nếu bảng CHILD chứa FK trỏ đến bảng PARENT, điều nào sau đây đúng?

- A. FK không thể NULL trong mọi trường hợp.
- B. FK tham chiếu bất kỳ cột nào của PARENT, không cần UNIQUE.
- **C. FK phải tham chiếu cột (hoặc tập cột) là PK hoặc UNIQUE của PARENT.**
- D. FK luôn là PK của CHILD.

> **Đáp án đúng:** **C.** FK phải tham chiếu cột (hoặc tập cột) là PK hoặc UNIQUE của PARENT.
> *Căn cứ:* Theo định nghĩa toàn vẹn tham chiếu trong SQL/mô hình quan hệ, khóa ngoại (FK) ở bảng con `CHILD` phải tham chiếu tới một cột (hoặc tập cột) là khóa chính (`PK`) hoặc có ràng buộc duy nhất (`UNIQUE`) ở bảng cha `PARENT`.

### Câu 164

ERD:

![Sơ đồ câu 164](/quiz-assets/co-so-du-lieu/int1313-447/1766677791770_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. PERSON(PID PK, Name, Type); CUSTOMER(PID-C PK/FK→PERSON(PID), Job); EMPLOYEE(PID-E PK/FK→PERSON(PID), Position); PRODUCT(ProdID PK, Name); PURCHASE(ProductID FK→PRODUCT(ProdID), PID FK→PERSON(PID), PurchaseDate, PK(PID,ProductID,PurchaseDate))
- B. PERSON(PID PK, Name, Type); CUSTOMER(CustID PK, Job, PID FK→PERSON(PID)); EMPLOYEE(EmpID PK, Position, PID FK→PERSON(PID)); PRODUCT(ProdID PK, Name); PURCHASE(CustID FK→CUSTOMER(CustID), ProdID FK→PRODUCT(ProdID), PurchaseDate, PK(CustID,ProdID))
- **C. PERSON(PID PK, Name, Type); CUSTOMER(PID-C PK/FK→PERSON(PID), Job); EMPLOYEE(PID-E PK/FK→PERSON(PID)); PRODUCT(ProdID PK, Name); PURCHASE(PID FK→CUSTOMER(PID-C), ProdID FK→PRODUCT(ProdID), PurchaseDate, PK(PID, ProdID))**
- D. PERSON(PID PK, Name, IsCustomer, Job, IsEmployee, Position); PRODUCT(ProdID PK, Name); PURCHASE(PID FK→PERSON(PID), ProdID FK→PRODUCT(ProdID), PurchaseDate, PK(PID, ProdID))

> **Đáp án đúng:** **C.** PERSON(PID PK, Name, Type); CUSTOMER(PID-C PK/FK→PERSON(PID), Job); EMPLOYEE(PID-E PK/FK→PERSON(PID)); PRODUCT(ProdID PK, Name); PURCHASE(PID FK→CUSTOMER(PID-C), ProdID FK→PRODUCT(ProdID), PurchaseDate, PK(PID, ProdID))
> *Căn cứ:* Hệ thống phân cấp ISA từ Person xuống Customer và Employee được ánh xạ thành các bảng riêng kế thừa khóa chính PID làm PK/FK. Vì quan hệ M:N Purchases nối giữa lớp con Customer và Product nên bảng PURCHASE phải tham chiếu khóa ngoại tới CUSTOMER(PID-C) và PRODUCT(ProdID) với khóa chính PK(PID, ProdID). *(Ghi chú: đề gốc gõ sót cột `Position` ở bảng `EMPLOYEE`)*.

### Câu 165

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Giả sử cột Grade có thể NULL (chưa có điểm), lấy CID của các môn có ít nhất một đăng ký nhưng không có bản ghi nào Grade='F'.

- A. $\pi_{CID}(\sigma_{Grade='F'}(ENROLL)) - \pi_{CID}(ENROLL)$
- B. $\pi_{CID}(\sigma_{Grade<>'F'}(ENROLL)) - \pi_{CID}(\sigma_{Grade='F'}(ENROLL))$
- C. $\pi_{CID}(ENROLL) \cap \pi_{CID}(\sigma_{Grade<>'F'}(ENROLL))$
- **D.** $\pi_{CID}(ENROLL) - \pi_{CID}(\sigma_{Grade='F'}(ENROLL))$

> **Đáp án đúng:** **D.** $\pi_{CID}(ENROLL) - \pi_{CID}(\sigma_{Grade='F'}(ENROLL))$
> *Căn cứ:* Vì Grade có thể NULL nên σ_{Grade<>'F'}(ENROLL) sẽ loại mất các bản ghi chưa có điểm (UNKNOWN); phải lấy toàn bộ π_{CID}(ENROLL) trừ đi các môn có bản ghi Grade='F'.

### Câu 166

Trong mô hình ER, ràng buộc toàn bộ của thực thể X vào quan hệ 1–N với thực thể Y có nghĩa là gì?

- A. Mỗi thể hiện của X chỉ được tham gia tối đa một lần với Y
- B. Không có thể hiện nào của X được tham gia vào quan hệ với Y
- C. Mọi thể hiện của Y đều phải tham gia vào quan hệ với X
- **D. Mọi thể hiện của X phải tham gia ít nhất một lần vào quan hệ với Y**

> **Đáp án đúng:** **D.** Mọi thể hiện của X phải tham gia ít nhất một lần vào quan hệ với Y
> *Căn cứ:* Ràng buộc tham gia toàn bộ (total participation) của thực thể X vào mối quan hệ với Y quy định mọi thể hiện của X bắt buộc phải tham gia ít nhất một lần vào mối quan hệ đó.

### Câu 167

F={AB→C, C→A}. Phụ thuộc nào đúng?

- **A. AB→A**
- B. C→B
- C. B→A
- D. A→B

> **Đáp án đúng:** **A.** AB→A
> *Căn cứ:* Theo luật phản xạ (phụ thuộc hàm tầm thường `X→Y` với `Y ⊆ X`), `AB→A` luôn đúng; các phụ thuộc `C→B`, `B→A`, `A→B` không suy ra được từ `F`.

### Câu 168

Cho R(A,B,C,D,E,F), F = {AB→D, D→E, E→F, AB→E}. Phụ thuộc hàm nào dư thừa?

- A. E→F
- B. AB→D
- C. D→E
- **D. AB→E**

> **Đáp án đúng:** **D.** AB→E
> *Căn cứ:* Khi loại `AB→E` khỏi `F`, phần còn lại vẫn suy diễn được vế phải của nó (qua tính bắc cầu / phân rã), nên `AB→E` là phụ thuộc hàm dư thừa.

### Câu 169

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→B, A→E}. Bao đóng (AB)+ là:

- A. {A, B, D, E}
- B. {A, B, C, D}
- **C. {A, B, C, D, E}**
- D. {A, B, C}

> **Đáp án đúng:** **C.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E}`.

### Câu 170

Given STUDENT(SID, Name, GPA), ENROLL(SID, CID, Semester, Grade). Get (SID, CID) pairs of students whose GPA greater than 3.0. Which expression is correct?

(Cho STUDENT(SID, Name, GPA), ENROLL(SID, CID, Semester, Grade). Lấy các cặp (SID, CID) của sinh viên có GPA lớn hơn 3.0. Biểu thức đúng là:)

- A. $\sigma_{GPA>3.0}(\pi_{SID}(STUDENT \bowtie ENROLL))$
- **B.** $\pi_{SID,CID}(\sigma_{GPA>3.0}(STUDENT \bowtie ENROLL))$
- C. $\sigma_{SID,CID}(\pi_{GPA>3.0}(STUDENT \bowtie ENROLL))$
- D. $\sigma_{GPA>3.0}(\pi_{SID,CID}(STUDENT \bowtie ENROLL))$

> **Đáp án đúng:** **B.** $\pi_{SID,CID}(\sigma_{GPA>3.0}(STUDENT \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL theo SID, lọc GPA > 3.0 trước rồi mới chiếu cặp thuộc tính (SID, CID).

### Câu 171

Cho quan hệ ba ngôi như sau: DOCTOR kê DRUG cho PATIENT, có thuộc tính Dose. Mỗi DOCTOR kê nhiều DRUGs cho nhiều PATIENTs. Mỗi PATIENT được kê DRUG từ một DOCTOR. Thiết kế nào sau đây đúng?

- A. DOCTOR(DID PK); DRUG(RID PK); PATIENT(PID PK); PRESCRIBE(DID FK, RID FK, PID FK, Dose, PK(DID,RID,PID))
- **B. DOCTOR(DID PK); DRUG(RID PK); PATIENT(PID PK); PRESCRIBE(DID FK, RID FK, PID FK, Dose, PK(PID,RID))**
- C. DOCTOR(DID PK); DRUG(RID PK); PATIENT(PID PK); PRESCRIBE(DID PK, RID PK, PID PK, Dose) (không FK)
- D. DOCTOR(DID PK); DRUG(RID PK); PATIENT(PID PK); PRESCRIBE(DID FK, RID FK, PID FK, Dose, PK(PID))

> **Đáp án đúng:** **B.** DOCTOR(DID PK); DRUG(RID PK); PATIENT(PID PK); PRESCRIBE(DID FK, RID FK, PID FK, Dose, PK(PID,RID))
> *Căn cứ:* Trong quan hệ ba ngôi DOCTOR–DRUG–PATIENT, ràng buộc mỗi PATIENT được kê một DRUG bởi duy nhất một DOCTOR xác định phụ thuộc hàm (PID, RID) → DID; do đó khóa chính của bảng PRESCRIBE là PK(PID, RID) với cả 3 cột DID, RID, PID là khóa ngoại.

### Câu 172

Customer has a multivalued composite attribute Phone = {(CountryCode, PhoneNo)}. Which mapping is correct? (Customer có thuộc tính đa trị dạng phức Phone = {(CountryCode, PhoneNo)}. Ánh xạ đúng là?)

- A. CUSTOMER(CID PK, Name, Phones TEXT)
- B. CUSTOMER(CID PK, Name, CountryCode, PhoneNo)
- C. CUSTOMER(CID PK, Name); PHONE(CountryCode, PhoneNo, CID FK, PK(CountryCode,PhoneNo))
- **D. CUSTOMER(CID PK, Name); CUSTOMER_PHONE(CID FK, CountryCode, PhoneNo, PK(CID,CountryCode,PhoneNo))**

> **Đáp án đúng:** **D.** CUSTOMER(CID PK, Name); CUSTOMER_PHONE(CID FK, CountryCode, PhoneNo, PK(CID,CountryCode,PhoneNo))
> *Căn cứ:* Thuộc tính đa trị dạng phức Phone(CountryCode, PhoneNo) được ánh xạ thành bảng phụ CUSTOMER_PHONE chứa CID FK cùng các thành phần đơn CountryCode, PhoneNo và khóa chính ghép PK(CID, CountryCode, PhoneNo).

### Câu 173

Let R(A,B,C), F = {AB→C, C→A}. What is C+? ( Cho R(A,B,C), F = {AB→C, C→A}. Bao đóng C+ là: )

- A. {B, C}
- B. {C}
- **C. {A, C}**
- D. {A, B, C}

> **Đáp án đúng:** **C.** {A, C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C}`, thu được `(C)+ = {A, C}`.

### Câu 174

Cho R(A,B,C,D,E), F = {A→B, B→C, CD→E}. Phụ thuộc hàm nào suy ra được?

- A. A→E
- B. AB→E
- C. D→E
- **D. AD→E**

> **Đáp án đúng:** **D.** AD→E
> *Căn cứ:* Bao đóng `(AD)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `AD→E`.

### Câu 175

Cho ERD:

![Sơ đồ câu 175](/quiz-assets/co-so-du-lieu/int1313-447/1763223493959_INT1313_S5_647218.png)

Hãy chọn chọn lược đồ đúng.

- A. DEPARTMENT(DeptID PK); PROJECT(ProjectID PK); DEPT_PROJECT(DeptID, ProjectID)
- B. DEPARTMENT(DeptID PK, ProjectID FK); PROJECT(ProjectID PK, ...)
- **C. PROJECT(ProjectID PK, DeptID FK REFERENCES DEPARTMENT(DeptID), ...); DEPARTMENT(DeptID PK, ...)**
- D. PROJECT(ProjectID PK, ...); DEPARTMENT(DeptID PK, ProjectID)

> **Đáp án đúng:** **C.** PROJECT(ProjectID PK, DeptID FK REFERENCES DEPARTMENT(DeptID), ...); DEPARTMENT(DeptID PK, ...)
> *Căn cứ:* Mũi tên hướng về Department trong quan hệ manages biểu thị bản số 1:N (mỗi Project do tối đa 1 Department quản lý, 1 Department quản lý nhiều Project). Khi ánh xạ, khóa chính DeptID của phía 1 (DEPARTMENT) được đặt làm khóa ngoại trong bảng phía nhiều (PROJECT).

### Câu 176

Cho R(A,B,C,D,E), F = {BC→A, A→B, D→E}. Khóa ứng viên (khoá dự bị) của R là:

- A. BD
- **B. BCD**
- C. ABC
- D. ABD

> **Đáp án đúng:** **B.** BCD
> *Căn cứ:* Tính bao đóng cho thấy `ACD`, `BCD` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 177

R(A,B,C,D,E,F), F={AC→D, D→E, E→B, B→F}. Bao đóng (AC)+ là:

- **A. {A, B, C, D, E, F}**
- B. {A, C, D, E}
- C. {A, C}
- D. {A, C, D, F}

> **Đáp án đúng:** **A.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E, F}`.

### Câu 178

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên có đăng ký cả hai học kỳ '2025_Spring' và '2025_Fall'.

- A. $\pi_{SID}(\sigma_{Semester='2025\_Spring' \land Semester='2025\_Fall'}(ENROLL))$
- B. $\pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL)) \cup \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
- C. $\pi_{SID}(ENROLL) - \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
- **D.** $\pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL)) \cap \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$

> **Đáp án đúng:** **D.** $\pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL)) \cap \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
> *Căn cứ:* Phải dùng phép giao (∩) giữa tập SID đăng ký kỳ '2025_Spring' và tập SID đăng ký kỳ '2025_Fall', vì điều kiện ∧ trên cùng một bộ luôn cho tập rỗng.

### Câu 179

Cho R(A,B,C,D,E,F), F = {AB→C, C→D, D→E, E→A, C→F}. Bao đóng (AB)+ là:

- A. {A, B, C, D, E}
- B. {A, B, E, F}
- **C. {A, B, C, D, E, F}**
- D. {A, B, C, D}

> **Đáp án đúng:** **C.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E, F}`.

### Câu 180

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

INSTRUCTOR(IID, IName, Dept): Chứa thông tin giảng viên

ADVISE(SID, IID): Chứa thông tin cố vấn học tập, SID tham chiếu tới SID của STUDENTS, IID tham chiếu tới IID của INSTRUCTOR. Lấy IName của giảng viên cố vấn ít nhất một sinh viên có GPA < 2.0.

- **A.** $\pi_{IName}(\sigma_{GPA<2.0}(INSTRUCTOR \bowtie ADVISE \bowtie STUDENT))$
- B. $\sigma_{GPA<2.0}(\pi_{IName}(INSTRUCTOR \bowtie ADVISE \bowtie STUDENT))$
- C. $\pi_{IName}(INSTRUCTOR \bowtie ADVISE) - \pi_{IName}(\sigma_{GPA<2.0}(STUDENT))$
- D. $\pi_{IName}(INSTRUCTOR) - \pi_{IName}(\sigma_{GPA<2.0}(ADVISE \bowtie STUDENT))$

> **Đáp án đúng:** **A.** $\pi_{IName}(\sigma_{GPA<2.0}(INSTRUCTOR \bowtie ADVISE \bowtie STUDENT))$
> *Căn cứ:* Kết nối tự nhiên INSTRUCTOR ⋈ ADVISE ⋈ STUDENT (theo IID và SID), lọc sinh viên có GPA < 2.0 trước rồi chiếu IName.

### Câu 181

Let R(A,B,C), F = {A→B, B→C}. What is B+? ( Cho R(A,B,C), F = {A→B, B→C}. Bao đóng B+ là: )

- A. {B}
- B. {A, B}
- **C. {B, C}**
- D. {A, B, C}

> **Đáp án đúng:** **C.** {B, C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{B}`, thu được `(B)+ = {B, C}`.

### Câu 182

R(A,B,C,D,E), F={AB→D, D→E, C→A}. FD nào suy ra được?

- A. B→E
- B. AC→D
- C. C→E
- **D. BC→E**

> **Đáp án đúng:** **D.** BC→E
> *Căn cứ:* Tính `(BC)+`: có `C→A` nên được `{A, B, C}`, tiếp tục `AB→D` và `D→E` ⇒ `(BC)+ = {A, B, C, D, E}`, suy ra `BC → E`.

### Câu 183

R(A,B,C,D,E,F), F={A→BC, C→D, E→F}. FD nào suy ra được?

- A. D→A
- **B. A→D**
- C. C→B
- D. A→F

> **Đáp án đúng:** **B.** A→D
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D}` chứa `D`, nên suy ra được `A→D`.

### Câu 184

F={A→B, B→C, AC→D}. Mệnh đề đúng?

- **A. A→D**
- B. D→A
- C. C→D
- D. B→D

> **Đáp án đúng:** **A.** A→D
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D}` chứa `D`, nên suy ra được `A→D`.

### Câu 185

Cho R(A,B,C,D,E), F = {A→BC, C→A, B→D}. Bao đóng C+ là:

- **A. {A, B, C, D}**
- B. {A, C}
- C. {A, B, C, D, E}
- D. {A, B, C}

> **Đáp án đúng:** **A.** {A, B, C, D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C}`, thu được `(C)+ = {A, B, C, D}`.

### Câu 186

CSDL quản lý một công ty có nhiều phòng ban với các ràng buộc sau: mỗi phòng ban có một trưởng phòng, và mỗi nhân viên chỉ làm trưởng phòng tối đa một phòng. Một phòng có nhiều nhân viên làm việc. Mỗi nhân viên làm việc tại một phòng.

- A. ERD có 2 tập thực thể, 1 liên kết M–N
- B. ERD có 2 tập thực thể, 1 liên kết 1–N, 1 liên kết M-N
- **C. ERD có 2 tập thực thể, 2 liên kết 1–N**
- D. ERD có 2 tập thực thể, 1 liên kết 1–N

> **Đáp án đúng:** **C.** ERD có 2 tập thực thể, 2 liên kết 1–N
> *Căn cứ:* Gồm 2 tập thực thể (PhongBan, NhanVien) và 2 liên kết: LamViec (1–N) và TruongPhong (thực chất là 1–1). Do đề gốc không có lựa chọn "1 liên kết 1–N, 1 liên kết 1–1", chọn phương án C (đúng 2 tập thực thể và 2 liên kết, xem 1–1 là trường hợp đặc biệt của 1–N).

### Câu 187

Given STUDENT(SID, Name, Major, GPA), COURSE(CID, Title, Dept), ENROLL(SID, CID, Semester, Grade). Retrieve Names of students majoring in 'CS' who enrolled in at least one course offered by 'CS' Dept. Which expression is correct? (Cho STUDENT(SID, Name, Major, GPA), COURSE(CID, Title, Dept), ENROLL(SID, CID, Semester, Grade). Lấy Name của sinh viên ngành 'CS' và đã đăng ký ít nhất một môn thuộc Dept có giá trị là 'CS'. Biểu thức đúng là?)

- A. $\pi_{Name}(\sigma_{Major='CS'}(STUDENT)) - \pi_{Name}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL \bowtie STUDENT))$
- **B.** $\pi_{Name}(\sigma_{Major='CS' \land Dept='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- C. $\pi_{Name}(\sigma_{Major='CS'}(STUDENT))$
- D. $\pi_{Name}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **B.** $\pi_{Name}(\sigma_{Major='CS' \land Dept='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL ⋈ COURSE, lọc đồng thời Major='CS' và Dept='CS', sau đó chiếu Name.

### Câu 188

Given R(A,B,C,D,E), F = {ABC→D, AB→D, D→E}. Which attribute is extraneous on the LHS of a dependency? (Cho R(A,B,C,D,E), F = {ABC→D, AB→D, D→E}. Thuộc tính nào thừa ở vế trái (có thể bỏ mà vẫn tương đương)?)

- **A. C in ABC→D**
- B. B in ABC→D
- C. No extraneous attribute
- D. A in ABC→D

> **Đáp án đúng:** **A.** C in ABC→D
> *Căn cứ:* Sau khi bỏ thuộc tính `C in ABC→D` ở vế trái, tập còn lại vẫn đủ để suy ra vế phải qua các phụ thuộc khác trong `F`, nên `C in ABC→D` là thuộc tính thừa.

### Câu 189

Supplier has a multivalued attribute ContactPhone (PhoneType, PhoneNumber). There is a ternary relationship "Supplies" among Supplier, Part, and Warehouse with a multivalued attribute ShipmentRecord (ShipDate, Quantity, TransportMethod). The correct mapping to the relational model is:

(Supplier có thuộc tính đa trị ContactPhone (PhoneType, PhoneNumber). Có quan hệ tam phân "Supplies" giữa Supplier, Part, và Warehouse với thuộc tính đa trị ShipmentRecord (ShipDate, Quantity, TransportMethod). Ánh xạ đúng sang mô hình quan hệ là:)

- A. SUPPLIER(SupplierID PK, Name) SUPPLIER_PHONE(SupplierID FK, PhoneType, PhoneNumber, PK(SupplierID, PhoneType)) PART(PartID PK, PartName) WAREHOUSE(WarehouseID PK, Location) SUPPLIES(SupplierID FK, PartID FK, WarehouseID FK, ShipDate, Quantity, TransportMethod, PK(SupplierID, PartID, WarehouseID, ShipDate))
- **B. SUPPLIER(SupplierID PK, Name) SUPPLIER_PHONE(SupplierID FK, PhoneType, PhoneNumber, PK(SupplierID, PhoneNumber)) PART(PartID PK, PartName) WAREHOUSE(WarehouseID PK, Location) SUPPLIES(SupplierID FK, PartID FK, WarehouseID FK, PK(SupplierID, PartID, WarehouseID)) SHIPMENT(SupplierID FK, PartID FK, WarehouseID FK, ShipDate, Quantity, TransportMethod, FK(SupplierID, PartID, WarehouseID)→SUPPLIES, PK(SupplierID, PartID, WarehouseID, ShipDate))**
- C. SUPPLIER(SupplierID PK, Name, ContactPhones TEXT) PART(PartID PK, PartName) WAREHOUSE(WarehouseID PK, Location) SUPPLIES(SupplierID FK, PartID FK, WarehouseID FK, ShipmentRecords TEXT, PK(SupplierID, PartID, WarehouseID))
- D. SUPPLIER(SupplierID PK, Name) PHONE(PhoneType, PhoneNumber, SupplierID FK, PK(PhoneType, PhoneNumber)) PART(PartID PK, PartName) WAREHOUSE(WarehouseID PK, Location) SUPPLIES(SupplierID, PartID, WarehouseID, PK(SupplierID, PartID, WarehouseID)) SHIPMENT(ShipDate, Quantity, TransportMethod, SupplierID FK, PartID FK, WarehouseID FK, PK(ShipDate))

> **Đáp án đúng:** **B.** SUPPLIER(SupplierID PK, Name) SUPPLIER_PHONE(SupplierID FK, PhoneType, PhoneNumber, PK(SupplierID, PhoneNumber)) PART(PartID PK, PartName) WAREHOUSE(WarehouseID PK, Location) SUPPLIES(SupplierID FK, PartID FK, WarehouseID FK, PK(SupplierID, PartID, WarehouseID)) SHIPMENT(SupplierID FK, PartID FK, WarehouseID FK, ShipDate, Quantity, TransportMethod, FK(SupplierID, PartID, WarehouseID)→SUPPLIES, PK(SupplierID, PartID, WarehouseID, ShipDate))
> *Căn cứ:* Ánh xạ chuẩn tách thuộc tính đa trị ContactPhone thành SUPPLIER_PHONE với PK(SupplierID, PhoneNumber), tạo bảng quan hệ ba ngôi SUPPLIES với PK(SupplierID, PartID, WarehouseID), và tách thuộc tính đa trị ShipmentRecord của quan hệ Supplies thành bảng SHIPMENT có khóa ngoại ghép tham chiếu SUPPLIES.

### Câu 190

F={AB→C, C→E, E→D}. $(AB)^+$là?

- A. {A,B,D}
- B. {A,B,C,E}
- C. {A,B,C}
- **D. {A,B,C,E,D}**

> **Đáp án đúng:** **D.** {A,B,C,E,D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E}`.

### Câu 191

Cho R(A,B,C,D,E,F), F = {AB→C, C→D, D→E, E→A, C→F}. Bao đóng (AB)+ là:

- **A. {A, B, C, D, E, F}**
- B. {A, B, C, D}
- C. {A, B, C, D, E}
- D. {A, B, E, F}

> **Đáp án đúng:** **A.** {A, B, C, D, E, F}
> *Căn cứ:* Từ `{A, B}`: `AB→C`, `C→D`, `C→F`, `D→E` ⇒ `(AB)+ = {A, B, C, D, E, F}`.

### Câu 192

Cho R(A,B,C,D,E), F = {A→B, B→C, C→D, D→E}. Khóa ứng viên (khoá dự bị) của R là:

- A. C
- B. B
- C. AB
- **D. A**

> **Đáp án đúng:** **D.** A
> *Căn cứ:* Tính `A+`: `A→B→C→D→E` phủ đủ 5 thuộc tính `{A, B, C, D, E}`, và `A` không xuất hiện ở vế phải nên `A` là khóa ứng viên duy nhất.

### Câu 193

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 193](/quiz-assets/co-so-du-lieu/int1313-447/1766566539056_INT1313_DM_000026.png)

- **A. DEPARTMENT(DeptID PK, DeptName); EMPLOYEE(EmpID PK, EmpName, DeptID FK→DEPARTMENT NOT NULL, SinceDate)**
- B. DEPARTMENT(DeptID PK, DeptName); EMPLOYEE(EmpID PK, EmpName, DeptID FK→DEPARTMENT); HAS(EmpID PK, SinceDate)
- C. DEPARTMENT(DeptID PK, DeptName); EMPLOYEE(EmpID PK, EmpName); HAS(DeptID FK, EmpID FK, SinceDate, PK(DeptID, EmpID))
- D. DEPARTMENT(DeptID PK, DeptName, EmpID FK→EMPLOYEE); EMPLOYEE(EmpID PK, EmpName)

> **Đáp án đúng:** **A.** DEPARTMENT(DeptID PK, DeptName); EMPLOYEE(EmpID PK, EmpName, DeptID FK→DEPARTMENT NOT NULL, SinceDate)
> *Căn cứ:* Quan hệ 1:N has giữa Department (1) và Employee (N) có tham gia toàn phần (nét đôi) ở phía Employee kèm thuộc tính quan hệ SinceDate. Do đó khóa ngoại DeptID (ràng buộc NOT NULL) và thuộc tính SinceDate đều được đưa vào bảng phía nhiều EMPLOYEE.

### Câu 194

Trong hệ thống quản lý xe, CAR(Seats) và TRUCK(Payload) đều là VEHICLE(VID, Brand). Thiết kế nào dưới đây phù hợp cho quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766549585611_INT1313_DO_000003_2.png)
- B. VEHICLE(VID PK, Brand, Seats, Payload) ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766549576389_INT1313_DO_000003_1.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766549597522_INT1313_DO_000003_4.png)
- **D.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766549592496_INT1313_DO_000003_3.png)

> **Đáp án đúng:** **D.** Sơ đồ chuyên biệt hóa `VEHICLE(VID, Brand)` nối tam giác `ISA` → `CAR(Seats)` & `TRUCK(Payload)`
> *Căn cứ:* `CAR` và `TRUCK` là các lớp con kế thừa thuộc tính chung `VID, Brand` từ lớp cha `VEHICLE`, biểu diễn chuẩn bằng ký hiệu chuyên biệt hóa `ISA`.

### Câu 195

F={A→B, B→C}. Tính (AB)⁺.

- A. {A,B}
- B. {A}
- C. {B,C}
- **D. {A,B,C}**

> **Đáp án đúng:** **D.** {A,B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C}`.

### Câu 196

Cho R(A,B,C,D), F = {A→B, B→A, AB→C}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. 2NF
- B. 3NF
- C. BCNF
- **D. chỉ 1NF**

> **Đáp án đúng:** **D.** chỉ 1NF
> *Căn cứ:* Các khóa ứng viên là `AD` và `BD`. Thuộc tính không khóa `C` phụ thuộc bộ phận vào `A ⊂ AD` (vì `A→B` suy ra `A→AB→C`), nên `R` vi phạm 2NF và chỉ đạt **1NF**.

### Câu 197

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 197](/quiz-assets/co-so-du-lieu/int1313-447/1766571240252_INT1313_DO_000026.drawio.png)

- **A. PROFESSOR(ProfID PK, Name); DEPARTMENT(DeptID PK, DeptName, ChairProfID FK→PROFESSOR NOT NULL UNIQUE)**
- B. PROFESSOR(ProfID PK, Name, DeptID FK→DEPARTMENT NOT NULL); DEPARTMENT(DeptID PK, DeptName)
- C. PROFESSOR(ProfID PK, Name); DEPARTMENT(DeptID PK, DeptName); CHAIRS(ProfID PK, DeptID PK)
- D. PROFESSOR(ProfID PK, Name); DEPARTMENT(DeptID PK, DeptName, ProfID FK)

> **Đáp án đúng:** **A.** PROFESSOR(ProfID PK, Name); DEPARTMENT(DeptID PK, DeptName, ChairProfID FK→PROFESSOR NOT NULL UNIQUE)
> *Căn cứ:* Trên sơ đồ ER: `Professor (0..1, nét đơn) — <chairs> — (1, nét đôi) Department` là quan hệ 1–1, phía `Department` tham gia toàn phần (bắt buộc đúng 1 `Professor`). Ánh xạ chuẩn đặt khóa ngoại `ChairProfID` tại `DEPARTMENT` kèm `NOT NULL UNIQUE`.

### Câu 198

Cho R(A,B,C,D,E). F1 = {A→B, A→C, C→D, D→E} và F2 = {A→BC, C→D, D→E}. Khẳng định đúng là:

- A. F1 ⇒ F2 nhưng F2 ⇏ F1
- B. F2 ⇒ F1 nhưng F1 ⇏ F2
- **C. F1 ≡ F2**
- D. Không tập nào suy ra tập nào

> **Đáp án đúng:** **C.** F1 ≡ F2
> *Căn cứ:* Mỗi phụ thuộc hàm trong `F1` đều suy ra được từ `F2` và ngược lại nên `F1 ≡ F2`.

### Câu 199

F={A→B, B→C, AC→D}. $A^+$chứa?

- A. {A,D}
- **B. {A,B,C,D}**
- C. {A,C}
- D. {A,B}

> **Đáp án đúng:** **B.** {A,B,C,D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D}`.

### Câu 200

Given relation R(A,B,C,D,E) with functional dependency set F = { A→BC, B→C, CD→E, E→A }. Which of the following non-trivial functional dependencies can be inferred from F? ( Cho quan hệ R(A,B,C,D,E) với tập phụ thuộc hàm F = { A→BC, B→C, CD→E, E→A }. Phụ thuộc hàm không tầm thường nào sau đây được suy ra từ F? )

- A. B→A
- B. D→E
- C. A→E
- **D. BD→C**

> **Đáp án đúng:** **D.** BD→C
> *Căn cứ:* Bao đóng `(BD)+ = {A, B, C, D, E}` chứa `C`, nên suy ra được `BD→C`.

## Phần 5 (Câu 201 – 250)

### Câu 201

Cho R(A,B,C,D,E), F = {A→B, B→A, C→D, D→E}. Khóa ứng viên (khoá dự bị) của R là:

- A. ABC
- B. A
- C. CE
- **D. AC**

> **Đáp án đúng:** **D.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC`, `BC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 202

Cho quan hệ R(A,B,C), F={A→B, B→C}. Quan hệ vi phạm dạng chuẩn nào?

- A. Không vi phạm
- B. 2NF
- **C. 3NF**
- D. BCNF

> **Đáp án đúng:** **C.** 3NF
> *Căn cứ:* Khóa duy nhất là `A` (1 thuộc tính ⇒ đạt 2NF). Tồn tại phụ thuộc bắc cầu `A→B→C` giữa các thuộc tính không khóa nên quan hệ vi phạm **3NF**.

### Câu 203

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn không thuộc Dept='CS' nhưng có ít nhất một đăng ký trong Semester='2025_Spring'.

- A. $\pi_{CID}(\sigma_{Dept<>'CS'}(COURSE)) \cup \pi_{CID}(\sigma_{Semester='2025\_Spring'}(ENROLL))$
- **B.** $\pi_{CID}(\sigma_{Dept<>'CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
- C. $\pi_{CID}(\sigma_{Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
- D. $\pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **B.** $\pi_{CID}(\sigma_{Dept<>'CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên COURSE ⋈ ENROLL theo CID, chọn điều kiện Dept<>'CS' ∧ Semester='2025_Spring' rồi chiếu CID.

### Câu 204

Cho R(A,B,C,D,F), F = {A→BC, B→D, D→F}. Khóa ứng viên (khoá dự bị) của R là:

- A. AB
- B. AD
- C. BC
- **D. A**

> **Đáp án đúng:** **D.** A
> *Căn cứ:* Tính bao đóng cho thấy `A` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, F}`.

### Câu 205

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên có đăng ký '2025_Spring' nhưng KHÔNG đăng ký '2025_Fall'.

- **A.** $\pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL)) - \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
- B. $\pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL)) - \pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL))$
- C. $\pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL)) \cup \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
- D. $\pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL)) \cap \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$

> **Đáp án đúng:** **A.** $\pi_{SID}(\sigma_{Semester='2025\_Spring'}(ENROLL)) - \pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
> *Căn cứ:* Tập `SID` đăng ký `2025_Spring` trừ đi (`−`) tập `SID` đăng ký `2025_Fall` cho đúng các sinh viên có đăng ký kỳ Spring nhưng không đăng ký kỳ Fall.

### Câu 206

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→E, E→C}. Phân rã BCNF (lossless) đúng là:

- A. {R1(C,D), R2(C,E), R3(A,B,C)}
- B. {R1(A,B,C,D), R2(C,E)}
- C. {R1(A,B,E), R2(B,C,D), R3(D,E)}
- **D. {R1(A,B,C), R2(C,D,E)}**

> **Đáp án đúng:** **D.** {R1(A,B,C), R2(C,D,E)}
> *Căn cứ:* Phân rã `{R1(A,B,C), R2(C,D,E)}` bảo toàn thông tin (lossless) và mọi quan hệ con đều đạt BCNF.

### Câu 207

Một kịch bản quản lý hệ thống bán hàng gồm các ràng buộc sau: Mỗi nhân viên làm việc tại một cửa hàng. Mỗi cửa hàng có nhiều nhân viên làm việc. Mỗi nhân viên phụ trách bán nhiều sản phẩm, mỗi sản phẩm được bán bởi nhiều nhân viên. Các nhân viên quản lý lẫn nhau. Phát biểu nào sau đây là đúng nhất với kịch bản trên?

- A. ERD có 3 tập thực thể, 2 liên kết M–N
- B. ERD có 4 tập thực thể, 2 liên kết M–N, 2 liên kết 1-N
- **C. ERD có 3 tập thực thể, 2 liên kết M–N, 1 liên kết 1-N**
- D. ERD có 3 tập thực thể, 1 liên kết M–N, 2 liên kết 1-N

> **Đáp án đúng:** **C.** ERD có 3 tập thực thể, 2 liên kết M–N, 1 liên kết 1-N
> *Căn cứ:* Gồm 3 tập thực thể (NhanVien, CuaHang, SanPham) với 1 liên kết 1–N (CuaHang–NhanVien), 1 liên kết M–N (NhanVien–SanPham), và 1 liên kết đệ quy M–N (các nhân viên quản lý lẫn nhau, không có ràng buộc mỗi nhân viên chỉ có một quản lý).

### Câu 208

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Title của các môn Dept<>'CS' nhưng có ít nhất một sinh viên Major='CS' đăng ký.

- **A.** $\pi_{Title}(\sigma_{Major='CS' \land Dept<>'CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- B. $\pi_{Title}(\sigma_{Dept='CS' \land Major='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- C. $\pi_{Title}(\sigma_{Major='CS'}(STUDENT)) \bowtie COURSE$
- D. $\pi_{Title}(\sigma_{Dept<>'CS'}(COURSE)) - \pi_{Title}(\sigma_{Major='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$

> **Đáp án đúng:** **A.** $\pi_{Title}(\sigma_{Major='CS' \land Dept<>'CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL ⋈ COURSE, lọc sinh viên có Major='CS' đăng ký môn có Dept<>'CS', sau đó chiếu Title.

### Câu 209

Cho một kịch bản mua bán hàng hóa với các ràng buộc như sau: Quan hệ CUSTOMER-ORDER: mỗi ORDER bắt buộc thuộc đúng một CUSTOMER; CUSTOMER có thể có nhiều ORDERs. Phát biểu nào sau đây đúng?

- A. ORDER là tập thực thể yếu, phụ thuộc xác định vào CUSTOMER.
- B. Đây là quan hệ 1–N từ ORDER→CUSTOMER.
- **C. Đây là quan hệ 1–N từ CUSTOMER→ORDER và ORDER tham gia toàn phần.**
- D. Đây là quan hệ 1–N từ CUSTOMER→ORDER.

> **Đáp án đúng:** **C.** Đây là quan hệ 1–N từ CUSTOMER→ORDER và ORDER tham gia toàn phần.
> *Căn cứ:* Một `CUSTOMER` có nhiều `ORDER` (1–N) và mỗi `ORDER` **bắt buộc** thuộc đúng 1 `CUSTOMER`, tức phía `ORDER` tham gia toàn phần.

### Câu 210

Let R(A,B,C,D) with F = {A→B, B→A, C→D}. Which of the following is a candidate key of R? (Cho R(A,B,C,D) với F = {A→B, B→A, C→D}. Tập thuộc tính nào sau đây là một khóa ứng viên của R?)

- **A. AC**
- B. C
- C. BCD
- D. AB

> **Đáp án đúng:** **A.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC`, `BC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 211

Cho R(A,B,C,D,E,F), F = {A→BC, B→D, DE→F}. Phụ thuộc hàm nào suy ra được?

- A. B→F
- B. CE→F
- C. A→F
- **D. AE→F**

> **Đáp án đúng:** **D.** AE→F
> *Căn cứ:* Tính `(AE)+`: từ `A` có `A→B→D`, kết hợp với `E` có `DE→F` ⇒ `(AE)+ = {A, B, C, D, E, F}`, suy ra `AE → F`.

### Câu 212

Cho quan hệ ENROLL có PK(SID,CID). Phát biểu nào đúng?

- A. SID và CID đều là các khóa dự bị riêng lẻ.
- **B. (SID,CID) là khóa chính; SID hoặc CID riêng lẻ không định danh duy nhất bản ghi.**
- C. Khóa chính chỉ cần 1 thuộc tính, nên PK(SID,CID) là sai.
- D. CID là khóa ngoại nên không được nằm trong khóa chính, khóa chính chỉ cần SID.

> **Đáp án đúng:** **B.** (SID,CID) là khóa chính; SID hoặc CID riêng lẻ không định danh duy nhất bản ghi.
> *Căn cứ:* Khi (SID, CID) là khóa chính ghép, tổ hợp cả hai thuộc tính xác định duy nhất mỗi bản ghi và thỏa tính tối tiểu nên SID hay CID đứng riêng lẻ không đủ để định danh duy nhất một bộ.

### Câu 213

Cho quan hệ R(A,B,C,D), F={AB→C, C→D}. Quan hệ nào dư thừa?

- A. B
- **B. Không có**
- C. C thuộc quan hệ AB→C nếu tách không khéo
- D. A

> **Đáp án đúng:** **B.** Không có
> *Căn cứ:* Tập `{AB→C, C→D}` đã tối giản (không thuộc tính thừa ở vế trái và không phụ thuộc hàm nào suy ra được từ phần còn lại), nên **không có** phần tử dư thừa.

### Câu 214

Building có Address là thuộc tính phức hợp (Street, City, Zip) và có thuộc tính đa trị FacilityName. Mô hình quan hệ phù hợp cho mô tả trên là:

- A. BUILDING(BuildingID PK, Street, City, Zip, FacilityName)
- **B. BUILDING(BuildingID PK, Street, City, Zip); BUILDING_FACILITY(BuildingID FK→BUILDING, FacilityName, PK(BuildingID, FacilityName))**
- C. BUILDING(BuildingID PK, Address TEXT, FacilityName TEXT)
- D. FACILITY(FacilityName PK); BUILDING(BuildingID PK, Street, City, Zip); HAS(BuildingID FK, FacilityName FK, PK(FacilityName))

> **Đáp án đúng:** **B.** BUILDING(BuildingID PK, Street, City, Zip); BUILDING_FACILITY(BuildingID FK→BUILDING, FacilityName, PK(BuildingID, FacilityName))
> *Căn cứ:* Thuộc tính phức hợp Address được tách thành các cột Street, City, Zip trong bảng BUILDING, còn thuộc tính đa trị FacilityName được tách thành bảng phụ BUILDING_FACILITY(BuildingID FK, FacilityName) với PK(BuildingID, FacilityName).

### Câu 215

F={A→B, A→C}. Phủ tối thiểu tương đương?

- A. {B→C}
- B. {AB→C}
- **C. {A→BC}**
- D. {A→B}

> **Đáp án đúng:** **C.** {A→BC}
> *Căn cứ:* Loại bỏ các thuộc tính thừa ở vế trái và các phụ thuộc dư thừa (ưu tiên gộp vế phải cùng vế trái theo chuẩn Silberschatz), thu được phủ tối thiểu `{A→BC}`.

### Câu 216

Cho R(A,B,C,D,E), F = {A→B, B→C, AC→D, D→E}. Bao đóng A+ là:

- A. {A, B, C, D}
- B. {A, B, C, E}
- **C. {A, B, C, D, E}**
- D. {A, B, C}

> **Đáp án đúng:** **C.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E}`.

### Câu 217

F={A→BC, B→D, C→E}. Tính A⁺.

- A. {A,D,E}
- **B. {A,B,C,D,E}**
- C. {A,B,C,D}
- D. {A,B,C}

> **Đáp án đúng:** **B.** {A,B,C,D,E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E}`.

### Câu 218

Với R(A,B) và S(B), biểu thức trả về các bộ của R không có B khớp trong S :

- A. σ_{B ∉ S}(R)
- B. π_A(R) − π_A(S)
- C. R ÷ S
- **D. R − π_{A,B}(R ⋈ S)**

> **Đáp án đúng:** **D.** R − π_{A,B}(R ⋈ S)
> *Căn cứ:* Trong đại số quan hệ chuẩn, phép phản bán kết (anti-semijoin) tìm các bộ của R(A,B) không có B khớp trong S(B) được biểu diễn bằng R − π_{A,B}(R ⋈ S); ký hiệu ∉ S bên trong σ không thuộc cú pháp đại số quan hệ chuẩn.

### Câu 219

Cho R(A,B,C,D), F = {A→B, AB→C, C→D}. Phủ tối thiểu (canonical cover) tương đương với F là:

- A. {A→BC, A→D}
- B. {A→B, A→C, C→D}
- C. {A→B, AB→C, C→D}
- **D. {A→BC, C→D}**

> **Đáp án đúng:** **D.** {A→BC, C→D}
> *Căn cứ:* Trong `AB→C`, vì `A→B` nên loại được `B` thừa ở vế trái thành `A→C`. Theo chuẩn phủ tối thiểu (canonical cover) của giáo trình Silberschatz (gộp các FD cùng vế trái `A→B` và `A→C` thành `A→BC`), kết quả là `{A→BC, C→D}`. (*Lưu ý:* nếu xét dạng tách vế phải đơn thì tương ứng là `{A→B, A→C, C→D}` ở phương án B*).

### Câu 220

Cho R(A,B,C,D,E), F = {A→C, C→E, BE→D}. Bao đóng A+ là:

- A. {A, B, C, D, E}
- **B. {A, C, E}**
- C. {A, C}
- D. {A, E}

> **Đáp án đúng:** **B.** {A, C, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, C, E}`.

### Câu 221

Cho R(A,B,C,D,E,F), F = {A→B, B→D, CD→E, E→F}. Bao đóng (AC)+ là:

- A. {A, B, C, D, E}
- B. {A, B, C, D}
- **C. {A, B, C, D, E, F}**
- D. {A, C, D, F}

> **Đáp án đúng:** **C.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E, F}`.

### Câu 222

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn không thuộc Dept='CS' nhưng có ít nhất một đăng ký trong Semester='2025_Spring'.

- A. $\pi_{CID}(\sigma_{Dept='CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
- **B.** $\pi_{CID}(\sigma_{Dept<>'CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
- C. $\pi_{CID}(\sigma_{Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
- D. $\pi_{CID}(\sigma_{Dept<>'CS'}(COURSE)) \cup \pi_{CID}(\sigma_{Semester='2025\_Spring'}(ENROLL))$

> **Đáp án đúng:** **B.** $\pi_{CID}(\sigma_{Dept<>'CS' \land Semester='2025\_Spring'}(COURSE \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên COURSE ⋈ ENROLL theo CID, lọc Dept<>'CS' ∧ Semester='2025_Spring' rồi chiếu CID.

### Câu 223

Cho R(A,B,C,D,E,F), F = {A→B, B→C, CD→E, E→F}. Bao đóng (AD)+ là:

- A. {A, C, D, E, F}
- B. {A, B, C, D}
- **C. {A, B, C, D, E, F}**
- D. {A, B, C, D, E}

> **Đáp án đúng:** **C.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, D}`, thu được `(AD)+ = {A, B, C, D, E, F}`.

### Câu 224

Cho lược đồ ERD mô tả: “Một khách hàng có thể có nhiều đơn hàng; mỗi đơn hàng thuộc về đúng một khách hàng.” Quan hệ nào đúng?

- A. KHÁCH_HÀNG(1) – ĐƠN_HÀNG(1)
- **B. KHÁCH_HÀNG(1) – ĐƠN_HÀNG(N)**
- C. KHÁCH_HÀNG(N) – ĐƠN_HÀNG(1)
- D. KHÁCH_HÀNG(N) – ĐƠN_HÀNG(N)

> **Đáp án đúng:** **B.** KHÁCH_HÀNG(1) – ĐƠN_HÀNG(N)
> *Căn cứ:* Một khách hàng có nhiều đơn hàng và mỗi đơn hàng thuộc đúng một khách hàng tương ứng với quan hệ 1–N: KHÁCH_HÀNG(1) – ĐƠN_HÀNG(N).

### Câu 225

Cho R(A,B,C,D), F = {AB→C, C→D}. Khóa ứng viên (khoá dự bị) của R là:

- A. ABC
- **B. AB**
- C. BC
- D. AC

> **Đáp án đúng:** **B.** AB
> *Căn cứ:* Tính bao đóng cho thấy `AB` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 226

Cho R(A,B,C,D,E), F = {A→B, B→C, C→D}. Phân rã BCNF (lossless) đúng là:

- **A. {R1(A,B), R2(B,C), R3(C,D), R4(A,E)}**
- B. {R1(B,C,D), R2(A,B,E)}
- C. {R1(A,B,C), R2(C,D,E)}
- D. {R1(A,B,C,D), R2(A,E)}

> **Đáp án đúng:** **A.** {R1(A,B), R2(B,C), R3(C,D), R4(A,E)}
> *Căn cứ:* Phân rã `{R1(A,B), R2(B,C), R3(C,D), R4(A,E)}` bảo toàn thông tin (lossless) và mọi quan hệ con đều đạt BCNF.

### Câu 227

Given R(A,B,C,D) and two sets of functional dependencies: F1 = { A→B, B→C, C→D } and F2 = { A→B, A→C, A→D }. Which of the following statements is correct? ( Cho R(A,B,C,D), và hai tập phụ thuộc hàm: F₁ = { A→B, B→C, C→D } và F₂ = { A→B, A→C, A→D }. Khẳng định nào sau đây là đúng? )

- A. F₁ và F₂ không cái nào suy ra cái nào
- **B. F₁ suy ra F₂ nhưng F₂ không suy ra F₁**
- C. F₂ suy ra F₁ nhưng F₁ không suy ra F₂
- D. F₁ và F₂ tương đương (F₁ ≡ F₂)

> **Đáp án đúng:** **B.** F₁ suy ra F₂ nhưng F₂ không suy ra F₁
> *Căn cứ:* Từ `F₁` suy ra `A→C` (`A→B→C`) và `A→D` (`A→C→D`) nên `F₁` suy ra `F₂`. Ngược lại từ `F₂` có `B+ = {B}` nên không suy ra được `B→C`, tức `F₂` không suy ra `F₁`.

### Câu 228

ERD:

![Sơ đồ câu 228](/quiz-assets/co-so-du-lieu/int1313-447/1766676917324_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. ORDERS(OrderID PK, OrderDate, LineNo); PRODUCT(ProdID PK, ProdName); LINE(LineNo PK, Qty, UnitPrice, ProdID FK→PRODUCT(ProdID))
- **B. ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName); LINE(OrderID FK→ORDERS(OrderID), LineNo, ProdID FK→PRODUCT(ProdID) NOT NULL, Qty, UnitPrice, PK(OrderID, LineNo))**
- C. ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName); LINE(OrderID FK→ORDERS(OrderID), LineNo, ProdID FK→PRODUCT(ProdID), Qty, UnitPrice, PK(LineNo))
- D. ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName, OrderID FK); LINE(OrderID FK→ORDERS(OrderID), ProdID FK→PRODUCT(ProdID), Qty, PK(OrderID,ProdID))

> **Đáp án đúng:** **B.** ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName); LINE(OrderID FK→ORDERS(OrderID), LineNo, ProdID FK→PRODUCT(ProdID) NOT NULL, Qty, UnitPrice, PK(OrderID, LineNo))
> *Căn cứ:* Line là thực thể yếu (hình chữ nhật nét đôi) phụ thuộc Order qua quan hệ định danh Signs (hình thoi nét đôi) nên có khóa chính PK(OrderID, LineNo). Đồng thời Line tham gia toàn phần (nét đôi) ở phía N trong quan hệ 1:N Belongs với Product nên nhận thêm khóa ngoại ProdID FK→PRODUCT(ProdID) NOT NULL.

### Câu 229

Given the following ERD, which mapping is correct? ( Cho lược đồ ERD. Ánh xạ đúng là: )

![Sơ đồ câu 229](/quiz-assets/co-so-du-lieu/int1313-447/1765633103513_De_B.27.png)

- **A. EMPLOYEE(EmpID PK, Name); PROJECT(ProjectID PK, Title, OfficeID FK→OFFICE NOT NULL); OFFICE(OfficeID PK, Location); WORKS_ON(EmpID FK→EMPLOYEE, ProjectID FK→PROJECT, StartDate, EndDate, Role, PK(EmpID, ProjectID))**
- B. EMPLOYEE(EmpID PK, Name); PROJECT(ProjectID PK, Title, OfficeID FK→OFFICE NOT NULL); OFFICE(OfficeID PK, Location); WORKS_ON(EmpID FK, ProjectID FK, PK(EmpID, ProjectID)); ASSIGNMENT(EmpID FK, ProjectID FK, StartDate, EndDate, Role, PK(EmpID, ProjectID, StartDate))
- C. EMPLOYEE(EmpID PK, Name); PROJECT(ProjectID PK, Title); OFFICE(OfficeID PK, Location, ProjectID FK→PROJECT NOT NULL); WORKS_ON(EmpID FK, ProjectID FK, Assignment TEXT, PK(EmpID, ProjectID))
- D. EMPLOYEE(EmpID PK, Name); PROJECT(ProjectID PK, Title, OfficeID FK→OFFICE); OFFICE(OfficeID PK, Location); WORKS_ON(EmpID FK, ProjectID FK, OfficeID FK, StartDate, EndDate, Role, PK(EmpID, ProjectID, OfficeID))

> **Đáp án đúng:** **A.** EMPLOYEE(EmpID PK, Name); PROJECT(ProjectID PK, Title, OfficeID FK→OFFICE NOT NULL); OFFICE(OfficeID PK, Location); WORKS_ON(EmpID FK→EMPLOYEE, ProjectID FK→PROJECT, StartDate, EndDate, Role, PK(EmpID, ProjectID))
> *Căn cứ:* Project tham gia toàn phần (nét đôi + chân chim) ở phía N trong quan hệ located_in với Office (1) nên PROJECT chứa OfficeID FK→OFFICE NOT NULL. Quan hệ M:N Works_On ánh xạ thành WORKS_ON với PK(EmpID, ProjectID), còn thuộc tính phức hợp đơn trị Assignment được trải phẳng thành các thuộc tính đơn StartDate, EndDate, Role ngay trong WORKS_ON.

### Câu 230

Cho R(A,B,C,D,E), F = {A→BC, C→A, B→D}. Bao đóng C+ là:

- A. {A, B, C}
- B. {A, C}
- **C. {A, B, C, D}**
- D. {A, B, C, D, E}

> **Đáp án đúng:** **C.** {A, B, C, D}
> *Căn cứ:* Từ `{C}`: `C→A`, `A→BC`, `B→D` ⇒ `C+ = {A, B, C, D}` (không suy được `E`).

### Câu 231

Cho R(A,B,C,D,E), F = {AB→D, D→E, C→A}. Phụ thuộc hàm nào suy ra được?

- A. C→E
- B. AC→D
- **C. BC→E**
- D. B→E

> **Đáp án đúng:** **C.** BC→E
> *Căn cứ:* Bao đóng `(BC)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `BC→E`.

### Câu 232

F={AB→C, C→A}. Phụ thuộc nào suy ra được?

- A. C→B
- B. A→B
- C. B→A
- **D. AB→A**

> **Đáp án đúng:** **D.** AB→A
> *Căn cứ:* Theo luật phản xạ (tính tầm thường), `AB→A` luôn suy ra được; `C→B`, `A→B`, `B→A` không suy ra được từ `{AB→C, C→A}`.

### Câu 233

Cho R(A,B,C,D,E), F = {C→A, A→D, D→A, BE→C}. Bao đóng C+ là:

- A. {C, D}
- B. {A, C}
- **C. {A, C, D}**
- D. {A, B, C, D}

> **Đáp án đúng:** **C.** {A, C, D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C}`, thu được `(C)+ = {A, C, D}`.

### Câu 234

Cho R(A,B,C,D,E), F = {A→B, B→A, C→D, AD→E}. Bao đóng (AC)+ là:

- A. {A, B, C}
- **B. {A, B, C, D, E}**
- C. {A, C, D, E}
- D. {A, B, C, D}

> **Đáp án đúng:** **B.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E}`.

### Câu 235

Cho R(A,B,C,D), F = {A→B, C→D}. Bao đóng của tập thuộc tính {A,C} là:

- A. {A, C}
- **B. {A, B, C, D}**
- C. {A, C, D}
- D. {A, B, C}

> **Đáp án đúng:** **B.** {A, B, C, D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D}`.

### Câu 236

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên đã đăng ký ít nhất một môn Dept='CS' và ít nhất một môn Dept='IS'.

- A. $\pi_{SID}(ENROLL) - \pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE))$
- **B.** $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE))$
- C. $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cup \pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE))$
- D. $\pi_{SID}(\sigma_{Dept='CS' \land Dept='IS'}(ENROLL \bowtie COURSE))$

> **Đáp án đúng:** **B.** $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE))$
> *Căn cứ:* Giao (∩) tập SID sinh viên đăng ký ít nhất một môn Dept='CS' với tập SID sinh viên đăng ký ít nhất một môn Dept='IS'; lọc Dept='CS' ∧ Dept='IS' trên cùng một bộ luôn rỗng.

### Câu 237

ERD:

![Sơ đồ câu 237](/quiz-assets/co-so-du-lieu/int1313-447/1766677655535_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. BOOK(BookID PK, Title, ChapNo, ChapTitle); CHAPTER_KEYWORDS(BookID FK→BOOK(BookID), Keywords, PK(BookID,Keywords))
- B. BOOK(BookID PK, Title); CHAPTER(ChapNo PK, ChapTitle, BookID FK→BOOK(BookID)); KEYWORD(Keywords, ChapNo FK→CHAPTER(ChapNo))
- **C. BOOK(BookID PK, Title); CHAPTER(BookID FK→BOOK(BookID), ChapNo, ChapTitle, PK(BookID, ChapNo)); CHAPTER_KEYWORDS(BookID, ChapNo, FK(BooID,ChapNo) →CHAPTER(BookID,ChapNo), Keywords, PK(BookID, ChapNo, Keywords))**
- D. BOOK(BookID PK, Title); CHAPTER(BookID FK→BOOK(BookID), ChapNo, ChapTitle, PK(BookID,ChapNo)); CHAPTER_KEYWORDS(ChapNo FK→CHAPTER(ChapNo), Keywords, PK(ChapNo,Keywords))

> **Đáp án đúng:** **C.** BOOK(BookID PK, Title); CHAPTER(BookID FK→BOOK(BookID), ChapNo, ChapTitle, PK(BookID, ChapNo)); CHAPTER_KEYWORDS(BookID, ChapNo, FK(BooID,ChapNo) →CHAPTER(BookID,ChapNo), Keywords, PK(BookID, ChapNo, Keywords))
> *Căn cứ:* Trên ERD: `CHAPTER` là thực thể yếu (hình chữ nhật nét đôi, khóa riêng phần `ChapNo` gạch đứt) phụ thuộc xác định vào `BOOK(BookID)` ⇒ bảng `CHAPTER` có khóa chính ghép `PK(BookID, ChapNo)` và `BookID FK → BOOK`. `Keywords` là thuộc tính đa trị (elip nét đôi) của `CHAPTER` ⇒ tách thành bảng riêng `CHAPTER_KEYWORDS` gồm `(BookID, ChapNo, Keywords)` làm khóa chính và `FK(BookID, ChapNo) → CHAPTER`.

### Câu 238

Cho R(A,B,C,D,E), F = {A→B, B→C, A→C, C→D, D→E}. Phụ thuộc hàm nào dư thừa?

- A. C→D
- B. A→B
- **C. A→C**
- D. B→C

> **Đáp án đúng:** **C.** A→C
> *Căn cứ:* Từ `A→B` và `B→C` theo tính bắc cầu đã suy ra được `A→C`, do đó phụ thuộc hàm `A→C` là dư thừa.

### Câu 239

Given STUDENT(SID, Name, Major, GPA), COURSE(CID, Title, Dept, Credits), ENROLL(SID, CID, Semester, Grade). Retrieve the Title of courses in Dept being 'CS' that have not been enrolled by any student with GPA greater than 3.5. The correct expression is:

( Cho STUDENT(SID, Name, Major, GPA), COURSE(CID, Title, Dept, Credits), ENROLL(SID, CID, Semester, Grade). Lấy Title của các môn thuộc Dept có giá trị là 'CS' mà chưa có sinh viên nào có GPA lớn hơn 3.5 đăng ký. Biểu thức đúng là: )

- **A.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Dept='CS'}(\sigma_{GPA>3.5}(STUDENT) \bowtie ENROLL \bowtie COURSE))$
- B. $\sigma_{Title}(\pi_{Dept='CS'}(COURSE)) - \sigma_{Title}(\pi_{Dept='CS'}(\pi_{GPA>3.5}(STUDENT) \bowtie ENROLL \bowtie COURSE))$
- C. $\sigma_{Dept='CS'}(\pi_{Title}(COURSE)) - \pi_{Title}(\sigma_{GPA>3.5}(STUDENT \bowtie ENROLL))$
- D. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{GPA>3.5}(STUDENT) \bowtie ENROLL \bowtie COURSE)$

> **Đáp án đúng:** **A.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Dept='CS'}(\sigma_{GPA>3.5}(STUDENT) \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Lấy tập Title các môn Dept='CS' trừ đi tập Title các môn Dept='CS' đã được sinh viên có GPA > 3.5 đăng ký (lọc Dept='CS' ở vế trừ giúp tránh trừ nhầm môn thuộc khoa khác có cùng Title).

### Câu 240

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Name của sinh viên Major='IS' nhưng KHÔNG đăng ký bất kỳ môn nào thuộc Dept='IS'.

- A. $\pi_{Name}(\sigma_{Major='IS' \land Dept='IS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- **B.** $\pi_{Name}(\sigma_{Major='IS'}(STUDENT)) - \pi_{Name}(\sigma_{Major='IS' \land Dept='IS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- C. $\pi_{Name}(\sigma_{Major='IS'}(STUDENT)) \cap \pi_{Name}(\sigma_{Dept='IS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- D. $\pi_{Name}(\sigma_{Dept='IS'}(STUDENT \bowtie ENROLL \bowtie COURSE)) - \pi_{Name}(\sigma_{Major='IS'}(STUDENT))$

> **Đáp án đúng:** **B.** $\pi_{Name}(\sigma_{Major='IS'}(STUDENT)) - \pi_{Name}(\sigma_{Major='IS' \land Dept='IS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Lấy tập Name sinh viên ngành IS rồi trừ đi tập Name sinh viên ngành IS có đăng ký ít nhất một môn thuộc khoa IS (bao gồm cả sinh viên IS chưa đăng ký môn nào).

### Câu 241

Kịch bản về một công ty cần quản lý Nhân viên và Dự án. Một nhân viên có thể tham gia nhiều dự án, mỗi dự án có nhiều nhân viên thực hiện. Một nhân viên cũng có thể quản lý các dự án. Mỗi dự án do một nhân viên quản lý. Thiết kế nào sau đây là đúng?

- A. ERD có 3 tập thực thể, 1 liên kết M–N, 1 liên kết 1-N
- B. ERD có 2 tập thực thể, 1 liên kết 1–N
- **C. ERD có 2 tập thực thể, 1 liên kết M–N, 1 liên kết 1-N**
- D. ERD có 2 tập thực thể, 1 liên kết M–N

> **Đáp án đúng:** **C.** ERD có 2 tập thực thể, 1 liên kết M–N, 1 liên kết 1-N
> *Căn cứ:* Có **2 tập thực thể** (`Nhân viên`, `Dự án`) và 2 liên kết phân biệt giữa chúng: *tham gia* (**M–N**) và *quản lý* (**1–N**, mỗi dự án do 1 nhân viên quản lý).

### Câu 242

Cho R(A,B,C,D,E), F = {A→B, B→C, C→D, AD→E}. Phụ thuộc hàm nào suy ra được?

- **A. A→E**
- B. C→E
- C. D→E
- D. B→E

> **Đáp án đúng:** **A.** A→E
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `A→E`.

### Câu 243

Trong hệ thống bán hàng, mỗi Hóa đơn do đúng 1 Khách hàng lập; một Khách hàng có thể có nhiều Hóa đơn. Lược đồ nào dưới đây thể hiện quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766546578567_8-D.png)
- **B.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766546526021_8-A.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766546571922_8-C.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766546564665_8-B.png)

> **Đáp án đúng:** **B.** Sơ đồ ER biểu diễn quan hệ 1:N giữa Customer (nét đơn phía 1) qua hình thoi has tới Invoice (chân chim phía nhiều).
> *Căn cứ:* Một Khách hàng có thể có nhiều Hóa đơn và mỗi Hóa đơn do đúng 1 Khách hàng lập là quan hệ 1:N từ Customer sang Invoice, nên đường đơn ở phía Customer và chân chim ở phía Invoice.

### Câu 244

Given R(A,B,C,D,E), F = {AB→C, A→C, C→D, AD→E, E→B}. Which canonical cover is equivalent to F? (Cho R(A,B,C,D,E), F = {AB→C, A→C, C→D, AD→E, E→B}. Phủ tối thiểu (canonical cover) tương đương là:)

- A. {A→C, C→D, AE→B}
- **B. {A→C, C→D, AD→E, E→B}**
- C. {AB→C, C→D, AD→E, E→B}
- D. {A→C, C→D, D→E, E→B}

> **Đáp án đúng:** **B.** {A→C, C→D, AD→E, E→B}
> *Căn cứ:* Do đã có `A→C`, bỏ `B` thừa ở `AB→C` thu được `{A→C, C→D, AD→E, E→B}` tương đương `F` (phương án duy nhất đúng). (*Lưu ý:* xét chặt phủ tối thiểu thì từ `A→C→D` còn loại tiếp `D` ở `AD→E` thành `{A→CE, C→D, E→B}`, không có trong 4 lựa chọn).

### Câu 245

Cho quan hệ R(A,B,C,D), F={AB→C, CD→A}. Khóa là?

- **A. ABD, BCD**
- B. AC
- C. AB
- D. CD

> **Đáp án đúng:** **A.** ABD, BCD
> *Căn cứ:* Tính bao đóng cho thấy `ABD`, `BCD` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 246

Mối quan hệ “Khoa – Trưởng khoa” (một khoa có đúng một trưởng khoa, một giảng viên chỉ có thể làm trưởng cho một khoa) là loại quan hệ gì?

- **A. 1–1**
- B. N–N
- C. 1–N
- D. Tự liên kết

> **Đáp án đúng:** **A.** 1–1
> *Căn cứ:* Mỗi khoa có đúng một trưởng khoa và mỗi giảng viên làm trưởng cho tối đa một khoa là mối quan hệ 1–1.

### Câu 247

F={A→B, B→C}. Mệnh đề suy ra đúng?

- A. C→B
- B. AB↛C
- **C. A→C**
- D. C→A

> **Đáp án đúng:** **C.** A→C
> *Căn cứ:* Từ `A→B` và `B→C`, theo tính bắc cầu suy ra được `A→C`.

### Câu 248

Cho R(A,B,C,D,E), F = {AB→C, C→B, B→D, D→E}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. 2NF (nhưng không phải 3NF)
- B. BCNF
- C. 3NF
- **D. chỉ 1NF**

> **Đáp án đúng:** **D.** chỉ 1NF
> *Căn cứ:* Các khóa ứng viên là `AB` và `AC`. Các thuộc tính không khóa `D, E` phụ thuộc bộ phận vào `B ⊂ AB` (`B→D→E`), nên `R` vi phạm 2NF và chỉ đạt **1NF**.

### Câu 249

Cho R(A,B,C,D,E), F = {A→B, B→C, A→C, AC→D}. Phụ thuộc hàm nào dư thừa?

- A. A→B
- B. AC→D
- **C. A→C**
- D. B→C

> **Đáp án đúng:** **C.** A→C
> *Căn cứ:* Từ `A→B` và `B→C` suy ra `A→C` (theo tính bắc cầu), vì vậy `A→C` là phụ thuộc hàm dư thừa.

### Câu 250

R(A,B,C,D,E), F={AB→C, C→A, A→D, D→E}. Bao đóng C+ là:

- A. {C, D, E}
- B. {A, C}
- **C. {A, C, D, E}**
- D. {A, B, C, D, E}

> **Đáp án đúng:** **C.** {A, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{C}`, thu được `(C)+ = {A, C, D, E}`.

## Phần 6 (Câu 251 – 300)

### Câu 251

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Title của các môn thuộc Dept='CS' mà không có bất kỳ đăng ký nào.

- **A.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL))$
- B. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(COURSE \bowtie ENROLL)$
- C. $\pi_{Title}(COURSE) - \pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL))$
- D. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **A.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL))$
> *Căn cứ:* Lấy tập Title các môn Dept='CS' trừ đi tập Title các môn Dept='CS' đã có đăng ký trong ENROLL (lọc Dept='CS' ở vế trừ tránh xóa nhầm nếu có môn thuộc khoa khác trùng Title).

### Câu 252

Với quan hệ E, mệnh đề tương đương nào đúng? σ_{age>30}(σ_{dept='IT'}(E)) = ?

- **A. σ_{age>30 ∧ dept='IT'}(E)**
- B. σ_{age>30}(E) × σ_{dept='IT'}(E)
- C. π_{age,dept}(E)
- D. σ_{age>30}(E) ∪ σ_{dept='IT'}(E)

> **Đáp án đúng:** **A.** σ_{age>30 ∧ dept='IT'}(E)
> *Căn cứ:* Theo luật gộp phép chọn (cascade of selections), hai phép chọn lồng nhau tương đương một phép chọn với điều kiện hội: σ_{age>30}(σ_{dept='IT'}(E)) = σ_{age>30 ∧ dept='IT'}(E).

### Câu 253

Định nghĩa đúng của theta-join: R ⋈_θ S = ?

- A. π_θ(R × S)
- B. σ_θ(R) × S
- C. σ_θ(R) ∪ σ_θ(S)
- **D. σ_θ(R × S)**

> **Đáp án đúng:** **D.** σ_θ(R × S)
> *Căn cứ:* Theo định nghĩa, phép kết nối theta R ⋈_θ S là phép chọn theo điều kiện θ trên tích Descartes của R và S: σ_θ(R × S).

### Câu 254

F={A→B, B→C, CD→E}. Tính (AD)⁺.

- A. {A,C,D,E}
- B. {A,D}
- C. {A,B,C,D}
- **D. {A,B,C,D,E}**

> **Đáp án đúng:** **D.** {A,B,C,D,E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, D}`, thu được `(AD)+ = {A, B, C, D, E}`.

### Câu 255

Cho lược đồ ERD:

![Sơ đồ câu 255](/quiz-assets/co-so-du-lieu/int1313-447/1764124801927_image.png)

Quan hệ nào dưới đây thể hiện lược đồ trên ?

- A. PARTICIPATE(TID PK, TrID PK, Result) (không FK)
- **B. TEAM(TID PK); TOURN(TrID PK); PARTICIPATE(TID FK, TrID FK, Result, PK(TID,TrID))**
- C. TEAM(TID PK, TrID FK, Result); TOURN(TrID PK)
- D. TEAM(TID PK); TOURN(TrID PK, TID FK, Result)

> **Đáp án đúng:** **B.** TEAM(TID PK); TOURN(TrID PK); PARTICIPATE(TID FK, TrID FK, Result, PK(TID,TrID))
> *Căn cứ:* Quan hệ participates có chân chim ở cả hai phía Team và Tournament (M:N) kèm thuộc tính Result, nên ánh xạ thành bảng TEAM(TID PK), TOURN(TrID PK) và bảng trung gian PARTICIPATE(TID FK, TrID FK, Result, PK(TID, TrID)).

### Câu 256

Cho R(A,B,C,D), F = {AB→C, C→D}. Khóa ứng viên của R là:

- **A. AB**
- B. CD
- C. ABC
- D. A

> **Đáp án đúng:** **A.** AB
> *Căn cứ:* Tính bao đóng cho thấy `AB` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 257

Cho R(A,B,C,D,E,F), F = {B→D, D→E, AE→F, C→A}. Bao đóng (BC)+ là:

- A. {A, B, C, D, E}
- B. {A, B, C, D}
- **C. {A, B, C, D, E, F}**
- D. {B, C, D, E, F}

> **Đáp án đúng:** **C.** {A, B, C, D, E, F}
> *Căn cứ:* Từ `{B, C}`: `B→D→E` và `C→A`, khi có cả `A` và `E` áp dụng `AE→F`, thu được `(BC)+ = {A, B, C, D, E, F}`.

### Câu 258

Ràng buộc toàn phần: Nếu mọi EMPLOYEE bắt buộc thuộc một DEPARTMENT (total participation phía EMPLOYEE), thiết kế lược đồ quan hệ đúng cần những ràng buộc gì?

- A. Cần bảng EMP_DEPT để kết nối EMPLOYEE và DEPARTMENT.
- B. Cần bảng phụ EMP_DEPT để kết nối EMPLOYEE và DEPARTMENT.
- C. Thuộc tính DEPTID trong DEPARTMENT phải NOT NULL.
- **D. Thuộc tính EMPID trong DEPARTMENT phải NOT NULL và là FK.**

> **Đáp án đúng:** **D.** Thuộc tính EMPID trong DEPARTMENT phải NOT NULL và là FK.
> *Căn cứ:* Để biểu diễn tham gia toàn phần phía EMPLOYEE trong quan hệ 1–N với DEPARTMENT, khóa ngoại tham chiếu phải đặt NOT NULL và là FK. *(Ghi chú đề gốc: đáp án D gõ đảo tên thành EMPID trong DEPARTMENT thay vì DEPTID trong EMPLOYEE, nhưng là phương án duy nhất mang đúng cơ chế `NOT NULL và là FK`).*

### Câu 259

ERD:

![Sơ đồ câu 259](/quiz-assets/co-so-du-lieu/int1313-447/1766676788274_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. CUSTOMER(CustID PK, Name); REFERS(CustID FK→CUSTOMER(CustID), RefCustID FK→REFERS(RefCustID), PK(RefCustID))
- **B. CUSTOMER(CustID PK, Name, ReferrerID FK→CUSTOMER(CustID) NOT NULL)**
- C. CUSTOMER(CustID PK, Name); REFERS(RefCustID PK, CustID FK→CUSTOMER(CustID))
- D. CUSTOMER(CustID PK, Name, ReferrerID FK→CUSTOMER(CustID) NOT NULL UNIQUE)

> **Đáp án đúng:** **B.** CUSTOMER(CustID PK, Name, ReferrerID FK→CUSTOMER(CustID) NOT NULL)
> *Căn cứ:* Quan hệ đệ quy 1:M (Refers) trên thực thể Customer ánh xạ bằng cách thêm khóa ngoại ReferrerID→CUSTOMER(CustID) vào chính bảng CUSTOMER; do nhánh M có đường đôi (tham gia toàn phần) nên ReferrerID là NOT NULL và không UNIQUE.

### Câu 260

Cho R(A,B,C), F = {A→B, B→C}. Khóa ứng viên của R là:

- A. AC
- B. AB
- **C. A**
- D. B

> **Đáp án đúng:** **C.** A
> *Căn cứ:* Tính bao đóng cho thấy `A` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 261

Tính phân phối đúng của phép chọn trên quan hệ được tạo bởi hợp:

- A. σ_θ(R ∪ S) = σ_θ(R) ∩ σ_θ(S)
- **B. σ_θ(R ∪ S) = σ_θ(R) ∪ σ_θ(S)**
- C. σ_θ(R ∪ S) = σ_θ(R) × σ_θ(S)
- D. Không có tính phân phối

> **Đáp án đúng:** **B.** σ_θ(R ∪ S) = σ_θ(R) ∪ σ_θ(S)
> *Căn cứ:* Phép chọn phân phối qua phép hợp của hai quan hệ tương thích hợp: σ_θ(R ∪ S) = σ_θ(R) ∪ σ_θ(S).

### Câu 262

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

INSTRUCTOR(IID, IName, Dept): Chứa thông tin giảng viên

TEACH(IID, CID, Semester): Chứa thông tin giảng viện dạy môn nào, IID tham chiếu tới IID của INSTRUCTOR, CID tham chiếu tới CID của COURSE. Lấy IID của giảng viên KHÔNG dạy trong học kỳ '2025_Spring'.

- A. $\pi_{IID}(\sigma_{Semester='2025_Spring'}(TEACH)) - \pi_{IID}(INSTRUCTOR)$
- **B.** $\pi_{IID}(INSTRUCTOR) - \pi_{IID}(\sigma_{Semester='2025_Spring'}(TEACH))$
- C. $\pi_{IID}(INSTRUCTOR \bowtie \sigma_{Semester='2025_Spring'}(TEACH))$
- D. $\pi_{IName}(INSTRUCTOR) - \pi_{IName}(\sigma_{Semester='2025_Spring'}(TEACH))$

> **Đáp án đúng:** **B.** $\pi_{IID}(INSTRUCTOR) - \pi_{IID}(\sigma_{Semester='2025_Spring'}(TEACH))$
> *Căn cứ:* Lấy tập IID của tất cả giảng viên trong INSTRUCTOR trừ đi tập IID của giảng viên có dạy học kỳ '2025_Spring' trong TEACH.

### Câu 263

Cho R(A,B,C,D,E), F = {A→C, C→A, BD→E}. Khóa ứng viên (khoá dự bị) của R là:

- A. BD
- **B. ABD**
- C. ACD
- D. ABE

> **Đáp án đúng:** **B.** ABD
> *Căn cứ:* Tính bao đóng cho thấy `ABD`, `BCD` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 264

Cho R(A,B,C,D,E), F = {A→BC, C→D, D→E}. Phân rã nào sau đây là đúng về BCNF (lossless) và bảo toàn phụ thuộc hàm?

- **A. {R1(D,E), R2(C,D), R3(A,B,C)}**
- B. {R1(A,B,C,D), R2(D,E)}
- C. {R1(A,B,C), R2(C,D,E)}
- D. {R1(A,B,C), R2(C,D), R3(C,E)}

> **Đáp án đúng:** **A.** {R1(D,E), R2(C,D), R3(A,B,C)}
> *Căn cứ:* `{R1(D,E), R2(C,D), R3(A,B,C)}` vừa đạt BCNF ở mọi quan hệ con, vừa bảo toàn thông tin (`D` là khóa của `R1`, `C` là khóa của `R2`), vừa giữ đủ cả 3 phụ thuộc hàm `A→BC`, `C→D`, `D→E`. (Phương án D làm mất `D→E`).

### Câu 265

Cho R(A,B,C,D,E), F = {AB→D, D→E, C→A}. Khóa ứng viên (khoá dự bị) của R là:

- A. AB
- B. CD
- **C. BC**
- D. AC

> **Đáp án đúng:** **C.** BC
> *Căn cứ:* Tính bao đóng cho thấy `BC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 266

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

PREREQ(CID, PreCID); Chứa thông tin môn tiên quyết. CID khác PreCID, đều tham chiếu tới CID của COURSE. Lấy Title của các môn Dept='CS' và có ít nhất một môn tiên quyết.

- A. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie \sigma_{PreCID \ IS \ NULL}(PREREQ)))$
- B. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) - \pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie PREREQ))$
- **C.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie PREREQ))$
- D. $\pi_{Title}(\sigma_{Dept='CS'}(COURSE)) \cap \pi_{Title}(PREREQ)$

> **Đáp án đúng:** **C.** $\pi_{Title}(\sigma_{Dept='CS'}(COURSE \bowtie PREREQ))$
> *Căn cứ:* Kết nối tự nhiên COURSE ⋈ PREREQ theo CID giữ đúng các môn có ít nhất một bản ghi môn tiên quyết trong PREREQ, sau đó lọc Dept='CS' và chiếu Title.

### Câu 267

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→B}. Phân rã BCNF (lossless) đúng là:

- A. {R1(A,B,C,D), R2(B,E)}
- B. {R1(A,B,D), R2(B,C), R3(C,E)}
- **C. {R1(A,B,C), R2(B,C,D), R3(A,B,E)}**
- D. {R1(A,B,C), R2(C,D), R3(D,E)}

> **Đáp án đúng:** **C.** {R1(A,B,C), R2(B,C,D), R3(A,B,E)}
> *Căn cứ:* Trong 4 phương án, chỉ `{R1(A,B,C), R2(B,C,D), R3(A,B,E)}` bảo toàn thông tin (lossless) vì `R1 ∩ R2 = {B,C}` là siêu khóa của `R2` (`(BC)+={B,C,D}`) và `(R1∪R2) ∩ R3 = {A,B}` là khóa của `R` (`(AB)+={A,B,C,D,E}`). (*Lưu ý đề ngân hàng:* xét chặt lý thuyết, `R1(A,B,C)` còn `C→B` và `R2(B,C,D)` còn `D→B` vi phạm BCNF nên thực chất C là phân rã 3NF, nhưng là phương án lossless duy nhất trong 4 lựa chọn; 3 đáp án A, B, D đều mất thông tin*).

### Câu 268

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn Dept='CS' mà có ít nhất một sinh viên GPA < 2.0 đăng ký.

- **A.** $\pi_{CID}(\sigma_{Dept='CS' \land GPA<2.0}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- B. $\pi_{CID}(\sigma_{Dept='CS' \land GPA<2.0}(COURSE \bowtie ENROLL))$
- C. $\pi_{CID}(\sigma_{Dept='CS'}(COURSE)) - \pi_{CID}(\sigma_{GPA<2.0}(STUDENT \bowtie ENROLL))$
- D. $\pi_{CID}(\sigma_{GPA<2.0}(STUDENT))$

> **Đáp án đúng:** **A.** $\pi_{CID}(\sigma_{Dept='CS' \land GPA<2.0}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên cả ba bảng STUDENT ⋈ ENROLL ⋈ COURSE (theo SID và CID), lọc Dept='CS' ∧ GPA < 2.0 rồi chiếu CID.

### Câu 269

F={A→B, B→C, D→E, CE→F}. Tính (AD)⁺.

- **A. {A,B,C,D,E,F}**
- B. {A,B,D,E}
- C. {A,D}
- D. {A,B,C,D}

> **Đáp án đúng:** **A.** {A,B,C,D,E,F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, D}`, thu được `(AD)+ = {A, B, C, D, E, F}`.

### Câu 270

Let R(A,B,C), F = {A→B, B→C}. The candidate key of R is: ( Cho R(A,B,C), F = {A→B, B→C}. Khóa ứng viên của R là: )

- A. AC
- B. AB
- **C. A**
- D. B

> **Đáp án đúng:** **C.** A
> *Căn cứ:* Tính bao đóng cho thấy `A` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 271

Cho R(A,B,C,D,E,F), F = {AC→D, D→E, E→B, B→F}. Bao đóng (AC)+ là:

- **A. {A, B, C, D, E, F}**
- B. {A, C, D, E}
- C. {A, C}
- D. {A, C, D, F}

> **Đáp án đúng:** **A.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E, F}`.

### Câu 272

Library(1) — has — Book(N). Ánh xạ đúng sang mô hình quan hệ là:

- A. LIB(LID PK, BID FK); BOOK(BID PK)
- B. LIB_BOOK(LID,BID, PK(LID,BID)); LIB(LID PK); BOOK(BID PK)
- C. BOOK(BID PK); LIB(LID PK, BID)
- **D. LIB(LID PK); BOOK(BID PK, LID FK→LIB)**

> **Đáp án đúng:** **D.** LIB(LID PK); BOOK(BID PK, LID FK→LIB)
> *Căn cứ:* Ánh xạ quan hệ 1–N từ Library(1) sang Book(N) bằng cách đưa khóa chính LID của bảng LIB sang làm khóa ngoại trong bảng phía nhiều BOOK.

### Câu 273

Mục đích chính của phép đổi tên ρ trong join tự nhiên là:

- A. Xóa thuộc tính
- B. Loại bỏ bộ trùng
- C. Sắp xếp kết quả
- **D. Tránh đụng tên thuộc tính trước khi join**

> **Đáp án đúng:** **D.** Tránh đụng tên thuộc tính trước khi join
> *Căn cứ:* Phép đổi tên ρ trong đại số quan hệ dùng để đổi tên quan hệ hoặc thuộc tính nhằm tránh trùng/đụng tên thuộc tính không mong muốn trước khi thực hiện natural join hoặc self-join.

### Câu 274

R(A,B,C,D), F={AB→C, C→D, D→A}. Khóa tối thiểu nào có thể?

- **A. AB**
- **B. BD**
- C. AC
- D. AD

> **Đáp án đúng:** **A, B.** AB và BD
> *Căn cứ:* Tính bao đóng các tập tối tiểu: cả `AB` và `BD` đều có bao đóng bằng `{A, B, C, D}` và không có tập con thực sự nào là siêu khóa.

### Câu 275

ERD:

![Sơ đồ câu 275](/quiz-assets/co-so-du-lieu/int1313-447/1766677010490_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. FLIGHT(FlightID PK, Code); SEAT(FlightID FK, SeatNo, Class, PK(FlightID,SeatNo)); TICKET(TicketID PK, SeatNo FK→SEAT(SeatNo) NOT NULL UNIQUE)
- B. FLIGHT(FlightID PK, Code); SEAT(SeatNo PK, Class); TICKET(TicketID PK, Price, FlightID FK→FLIGHT, SeatNo FK→SEAT NOT NULL UNIQUE)
- **C. FLIGHT(FlightID PK, Code); SEAT(FlightID FK→FLIGHT, SeatNo, Class, PK(FlightID,SeatNo)); TICKET(TicketID PK, Price, FlightID, SeatNo, FK(FlightID,SeatNo)→SEAT(FlightID,SeatNo) NOT NULL UNIQUE)**
- D. FLIGHT(FlightID PK, Code); SEAT(FlightID FK→FLIGHT, SeatNo, Class, PK(FlightID,SeatNo)); TICKET(TicketID PK, Price, FlightID FK→FLIGHT, SeatNo FK→SEAT(SeatNo))

> **Đáp án đúng:** **C.** FLIGHT(FlightID PK, Code); SEAT(FlightID FK→FLIGHT, SeatNo, Class, PK(FlightID,SeatNo)); TICKET(TicketID PK, Price, FlightID, SeatNo, FK(FlightID,SeatNo)→SEAT(FlightID,SeatNo) NOT NULL UNIQUE)
> *Căn cứ:* Thực thể yếu Seat nhận FlightID từ Flight tạo khóa chính ghép PK(FlightID, SeatNo). Quan hệ 1:1 For có tham gia toàn phần (đường đôi) phía Ticket nên bảng TICKET chứa khóa ngoại ghép FK(FlightID, SeatNo)→SEAT(FlightID, SeatNo) kèm NOT NULL UNIQUE.

### Câu 276

F={A→B, B→C}. $AB^+$ là?

- A. {A,B}
- B. {A}
- C. {B,C}
- **D. {A,B,C}**

> **Đáp án đúng:** **D.** {A,B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C}`.

### Câu 277

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Title của các môn có ít nhất một bản ghi đăng ký với Grade='A' hoặc Grade='B'.

- A. $\pi_{Title}(\sigma_{Grade='A' \land Grade='B'}(COURSE \bowtie ENROLL))$
- **B.** $\pi_{Title}(\sigma_{Grade='A' \lor Grade='B'}(COURSE \bowtie ENROLL))$
- C. $\pi_{Title}(COURSE) - \pi_{Title}(\sigma_{Grade='A' \lor Grade='B'}(ENROLL))$
- D. $\sigma_{Grade='A' \lor Grade='B'}(\pi_{Title}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **B.** $\pi_{Title}(\sigma_{Grade='A' \lor Grade='B'}(COURSE \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên COURSE ⋈ ENROLL theo CID, chọn điều kiện tuyển (∨) Grade='A' ∨ Grade='B' rồi chiếu Title.

### Câu 278

Cho lược đồ ER:

![Sơ đồ câu 278](/quiz-assets/co-so-du-lieu/int1313-447/1766675976794_image.png)

Kết quả của quá trình ánh xạ lược đồ ERD nói trên là:

- **A. VENDOR(VID PK, Name); COUNTRY(CountryID PK, Name); CONTRACT(ConID PK, Title, CountryID FK→COUNTRY(CountryID) NOT NULL); SIGNS(VID FK→VENDOR(VID), ConID FK→CONTRACT(ConID), SignDate, PK(VID, ConID))**
- B. VENDOR(VID PK, Name); CONTRACT(ConID PK, Title, CountryID FK→COUNTRY(CountryID)); COUNTRY(CountryID PK, Name); SIGNS(VID FK→VENDOR(VID), ConID FK→CONTRACT(ConID), CountryID FK→COUNTRY(CountryID)), SignDate, PK(VID, CountryID))
- C. VENDOR(VID PK, Name, ConID FK→CONTRACT(ConID), SignDate); CONTRACT(ConID PK, Title, CountryID FK→COUNTRY(CountryID)); COUNTRY(CountryID PK, Name)
- D. VENDOR(VID PK, Name); CONTRACT(ConID PK); COUNTRY(CountryID PK); SIGNS(VID FK→VENDOR(VID), ConID FK→CONTRACT(ConID), SignDate, PK(SignDate))

> **Đáp án đúng:** **A.** VENDOR(VID PK, Name); COUNTRY(CountryID PK, Name); CONTRACT(ConID PK, Title, CountryID FK→COUNTRY(CountryID) NOT NULL); SIGNS(VID FK→VENDOR(VID), ConID FK→CONTRACT(ConID), SignDate, PK(VID, ConID))
> *Căn cứ:* Quan hệ 1:N Belongs có đường đôi (tham gia toàn phần) phía Contract nên thêm CountryID FK→COUNTRY(CountryID) NOT NULL vào CONTRACT; quan hệ M:N Signs cùng thuộc tính SignDate tách thành bảng SIGNS(VID FK, ConID FK, SignDate, PK(VID, ConID)).

### Câu 279

Cho quan hệ R(A,B,C), F={A→B, B→A, B→C}. Dạng chuẩn cao nhất mà quan hệ đáp ứng?

- **A. BCNF**
- B. 3NF
- C. 1NF
- D. 2NF

> **Đáp án đúng:** **A.** BCNF
> *Căn cứ:* Khóa ứng viên: `A, B`. Mọi phụ thuộc hàm không tầm thường đều có vế trái là siêu khóa nên đạt chuẩn **BCNF**.

### Câu 280

Cho một kịch bản quản lý đào tạo theo tín chỉ. Mỗi Sinh viên học nhiều Môn học, mỗi Môn học được học bởi nhiều Sinh viên. Một Sinh viên có thể học Một môn học nhiều lần. Thiết kế nào sau đây phù hợp nhất?

- A. ERD có 3 tập thực thể, 1 liên kết 1–N, 1 liên kết M-N
- B. ERD có 2 tập thực thể, 1 liên kết 1–N
- **C. ERD có 3 tập thực thể, 2 liên kết 1–N**
- D. ERD có 2 tập thực thể, 1 liên kết M–N

> **Đáp án đúng:** **C.** ERD có 3 tập thực thể, 2 liên kết 1–N
> *Căn cứ:* Vì **một sinh viên có thể học cùng một môn học nhiều lần** (nhiều học kỳ/lượt đăng ký), mô hình ER chuẩn cần tách thành **3 tập thực thể** (Sinh viên, Môn học và thực thể Đăng ký/Lớp học phần) nối bởi **2 liên kết 1–N**.

### Câu 281

ERD:

![Sơ đồ câu 281](/quiz-assets/co-so-du-lieu/int1313-447/1766676737394_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. WORKSHOP(WorkshopID PK, Name); MACHINE(MachineID PK, Model, WorkshopID FK→WORKSHOP(WorkshopID)); EMPLOYEE(EmpID PK, Name); SHIFT(ShiftID PK, ShiftName); ASSIGN(WorkshopID FK, EmpID FK, ShiftID FK, Hours, PK(WorkshopID,EmpID,ShiftID))
- B. WORKSHOP(WorkshopID PK, Name); MACHINE(MachineID PK, Model); EMPLOYEE(EmpID PK, Name); SHIFT(ShiftID PK, ShiftName); ASSIGN(EmpID FK→EMPLOYEE(EmpID), MachineID FK→MACHINE(MachineID), ShiftID FK→SHIFT(ShiftID), Hours, PK(EmpID, ShiftID))
- C. WORKSHOP(WorkshopID PK, Name); MACHINE(MachineID PK, Model); EMPLOYEE(EmpID PK, Name); SHIFT(ShiftID PK, ShiftName); ASSIGN(EmpID FK→EMPLOYEE(EmpID), MachineID FK→MACHINE(MachineID), ShiftID FK→SHIFT(ShiftID), Hours, PK(EmpID, MachineID, ShiftID))
- **D. WORKSHOP(WorkshopID PK, Name); MACHINE(MachineID PK, Model, WorkshopID FK→WORKSHOP(WorkshopID) NOT NULL); EMPLOYEE(EmpID PK, Name); SHIFT(ShiftID PK, ShiftName); ASSIGN(EmpID FK→EMPLOYEE(EmpID), MachineID FK→MACHINE(MachineID), ShiftID FK→SHIFT(ShiftID), Hours, PK(EmpID, MachineID, ShiftID))**

> **Đáp án đúng:** **D.** WORKSHOP(WorkshopID PK, Name); MACHINE(MachineID PK, Model, WorkshopID FK→WORKSHOP(WorkshopID) NOT NULL); EMPLOYEE(EmpID PK, Name); SHIFT(ShiftID PK, ShiftName); ASSIGN(EmpID FK→EMPLOYEE(EmpID), MachineID FK→MACHINE(MachineID), ShiftID FK→SHIFT(ShiftID), Hours, PK(EmpID, MachineID, ShiftID))
> *Căn cứ:* Quan hệ 1:N Belongs với tham gia toàn phần phía Machine thêm WorkshopID FK→WORKSHOP(WorkshopID) NOT NULL vào MACHINE; quan hệ bậc ba M:N:P ASSIGN kèm thuộc tính Hours tách thành bảng ASSIGN có khóa chính ghép PK(EmpID, MachineID, ShiftID).

### Câu 282

Trong hệ thống đặt phòng khách sạn, mỗi Booking thuộc đúng 1 Khách, 1 Khách có thể có nhiều Booking; Booking có thuộc tính CheckIn/CheckOut. Lược đồ nào dưới đây thể hiện đúng quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766553288789_INT1313_DH_000002_4.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766553275475_INT1313_DH_000002_2.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766553282125_INT1313_DH_000002_3.png)
- **D.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766553267704_INT1313_DH_000002_1.png)

> **Đáp án đúng:** **D.** Sơ đồ quan hệ 1:N từ Customer đến Booking qua liên kết make (đầu chân chim đặt phía Booking), với thuộc tính CheckIn/CheckOut gắn trực tiếp vào thực thể Booking.
> *Căn cứ:* Mỗi khách hàng có nhiều Booking và mỗi Booking chỉ thuộc đúng 1 khách hàng nên đây là quan hệ 1:N (ký hiệu chân chim đặt ở phía Booking), đồng thời thuộc tính CheckIn/CheckOut thuộc thực thể Booking.

### Câu 283

RA làm việc theo ngữ nghĩa tập hợp (Set semantic). Phép SQL tương ứng với hợp trong RA là:

- A. UNION ALL
- B. EXCEPT
- **C. UNION**
- D. INTERSECT

> **Đáp án đúng:** **C.** UNION
> *Căn cứ:* Trong SQL, UNION hoạt động theo ngữ nghĩa tập hợp (tự động loại bỏ các bộ trùng lặp), tương ứng với phép hợp ∪ trong đại số quan hệ, còn UNION ALL theo ngữ nghĩa đa tập.

### Câu 284

Cho R(A,B,C,D,E), F = {A→C, C→E, BE→D}. Bao đóng A+ là:

- A. {A, B, C, D, E}
- **B. {A, C, E}**
- C. {A, C}
- D. {A, E}

> **Đáp án đúng:** **B.** {A, C, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, C, E}`.

### Câu 285

Cho R(A,B,C,D,E,F), F = {AB→C, AC→D, D→E, E→F}. Khóa ứng viên (khoá dự bị) của R là:

- A. ABC
- B. AD
- **C. AB**
- D. AC

> **Đáp án đúng:** **C.** AB
> *Căn cứ:* Tính bao đóng cho thấy `AB` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E, F}`.

### Câu 286

Cho R(A,B,C,D), F = {A→B, B→C, C→A}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. BCNF
- B. 2NF (nhưng không phải 3NF)
- C. chỉ 1NF
- **D. 3NF (nhưng không phải BCNF)**

> **Đáp án đúng:** **D.** 3NF (nhưng không phải BCNF)
> *Căn cứ:* Các khóa ứng viên là `AD`, `BD`, `CD` nên mọi thuộc tính đều là thuộc tính khóa (`A, B, C, D` đều prime), vì vậy `R` đạt **3NF**. Tuy nhiên các vế trái `A`, `B`, `C` không phải siêu khóa nên `R` vi phạm **BCNF**.

### Câu 287

Cho ERD:

![Sơ đồ câu 287](/quiz-assets/co-so-du-lieu/int1313-447/1764122653873_image.png)

Quan hệ nào dưới đây thể hiện ERD trên?

- A. PERSON(PassID UNIQUE/FK→PASSPORT)
- B. PERSON_PASS(PID,PassID)
- C. PERSON và PASSPORT không ràng buộc
- **D. PASSPORT(PID UNIQUE/FK→PERSON)**

> **Đáp án đúng:** **D.** PASSPORT(PID UNIQUE/FK→PERSON)
> *Căn cứ:* Hai mũi tên hướng về cả Person và Passport biểu diễn quan hệ 1:1, được ánh xạ bằng khóa ngoại có ràng buộc UNIQUE. Theo ngữ nghĩa miền bài toán (mỗi hộ chiếu bắt buộc thuộc về một người, trong khi không phải ai cũng có hộ chiếu), đặt `PID UNIQUE/FK→PERSON` trong `PASSPORT` là phù hợp nhất (tránh NULL và bản ghi mồ côi).

### Câu 288

Thiết kế cho quan hệ 1–1 khi cả hai tập thực thể đều tham gia toàn phần và có cùng ngữ nghĩa (mỗi A có đúng 1 B và mỗi B có đúng 1 A, A và B về bản chất mô tả cùng một đối tượng). Cách thiết kế gọn nhất là?

- **A. Gộp A và B thành 1 bảng duy nhất chứa thuộc tính của cả hai.**
- B. Không thể ánh xạ 1–1 toàn phần trong mô hình quan hệ.
- C. Tạo các bảng A và B, và bắt buộc dùng bảng trung gian AB để kết nối A và B.
- D. Chỉ cần để khóa ngoại FK ở một phía (bảng A hoặc bảng B) và không cần ràng buộc UNIQUE.

> **Đáp án đúng:** **A.** Gộp A và B thành 1 bảng duy nhất chứa thuộc tính của cả hai.
> *Căn cứ:* Khi hai tập thực thể quan hệ 1–1 đều tham gia toàn phần và cùng ngữ nghĩa, giải pháp chuẩn và gọn nhất là gộp thành 1 bảng duy nhất để tránh JOIN dư thừa.

### Câu 289

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

CLUB(ClubID, ClubName): Chứa thông tin câu lạc bộ (Giả sử ClubName là duy nhất).

MEMBER(SID, ClubID): Chứa thông tin thành viên của các câu lạc bộ. SID tham chiếu tới SID của STUDENT, ClubID tham chiếu thới ClubID của CLUB. Lấy Name của sinh viên là thành viên CẢ HAI CLB 'AI' và 'Robotics'.

- A. $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB)) \cup \pi_{SID}(MEMBER \bowtie \sigma_{ClubName='Robotics'}(CLUB))))$
- **B.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB)) \cap \pi_{SID}(MEMBER \bowtie \sigma_{ClubName='Robotics'}(CLUB))))$
- C. $\pi_{Name}(STUDENT) - \pi_{Name}(STUDENT \bowtie MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB))$
- D. $\pi_{Name}(\sigma_{ClubName='AI' \land ClubName='Robotics'}(STUDENT \bowtie MEMBER \bowtie CLUB))$

> **Đáp án đúng:** **B.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB)) \cap \pi_{SID}(MEMBER \bowtie \sigma_{ClubName='Robotics'}(CLUB))))$
> *Căn cứ:* Giao (∩) tập SID thành viên CLB 'AI' và tập SID thành viên CLB 'Robotics' trước rồi nối với STUDENT để chiếu Name (tránh sai sót nếu có sinh viên trùng tên).

### Câu 290

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 290](/quiz-assets/co-so-du-lieu/int1313-447/1766575123116_INT1313_DO_000028.drawio.png)

- A. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK, AirportID FK)
- B. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK); ROUTE(FlightID FK, FromAirportID, ToAirportID, PK(FromAirportID,ToAirportID))
- **C. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK→AIRLINE NOT NULL, OriginAirportID FK→AIRPORT NOT NULL, DestAirportID FK→AIRPORT NOT NULL)**
- D. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); DEPARTS(FlightID FK, AirportID FK); LANDS(FlightID FK, AirportID FK)

> **Đáp án đúng:** **C.** AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK→AIRLINE NOT NULL, OriginAirportID FK→AIRPORT NOT NULL, DestAirportID FK→AIRPORT NOT NULL)
> *Căn cứ:* Flight tham gia quan hệ 1:N operates với Airline (tham gia toàn phần) và hai quan hệ 1:N độc lập departs_from, lands_at với Airport. Do đó bảng FLIGHT cần có 3 khóa ngoại riêng biệt: AirlineID, OriginAirportID và DestAirportID đều NOT NULL.

### Câu 291

Cho R(A,B,C,D,E), F = {A→BC, A→B, B→D, D→E}. Phụ thuộc hàm nào dư thừa?

- A. B→D
- B. D→E
- C. A→BC
- **D. A→B**

> **Đáp án đúng:** **D.** A→B
> *Căn cứ:* Khi loại `A→B` khỏi `F`, phần còn lại vẫn suy diễn được vế phải của nó (qua tính bắc cầu / phân rã), nên `A→B` là phụ thuộc hàm dư thừa.

### Câu 292

Cho quan hệ STUDENT(SID, Name, Major, GPA) lưu trữ thông tin của sinh viên. Lấy (SID, Name) của sinh viên có Major = 'CS'. Biểu thức đúng là:

- A. $\sigma_{Major='CS'}(\pi_{SID,Name}(STUDENT))$
- B. $\sigma_{Major='CS'}(STUDENT)$
- **C.** $\pi_{SID,Name}(\sigma_{Major='CS'}(STUDENT))$
- D. $\pi_{SID,Name}(STUDENT)$

> **Đáp án đúng:** **C.** $\pi_{SID,Name}(\sigma_{Major='CS'}(STUDENT))$
> *Căn cứ:* Thực hiện phép chọn σ_{Major='CS'}(STUDENT) trước khi chiếu π_{SID,Name} để không làm mất thuộc tính Major trước lúc lọc.

### Câu 293

Cho quan hệ R(A,B,C), F={A↔B, B→C}. Khóa là?

- A. AB
- B. B
- **C. A, B**
- D. A

> **Đáp án đúng:** **C.** A, B
> *Căn cứ:* Vì `A↔B` (`A→B` và `B→A`) kết hợp `B→C` nên `A+ = {A, B, C}` và `B+ = {A, B, C}`; cả `A` và `B` đều là khóa ứng viên.

### Câu 294

Quan hệ N–N Enroll giữa Student và Course, có thuộc tính Grade. Ánh xạ đúng là:

- A. STUDENT(SID PK, CID FK, Grade); COURSE(CID PK)
- B. COURSE(CID PK, SID FK, Grade); STUDENT(SID PK)
- **C. STUDENT(SID PK); COURSE(CID PK); ENROLL(SID FK, CID FK, Grade, PK(SID,CID))**
- D. ENROLL(SID PK, CID PK, Grade), không FK

> **Đáp án đúng:** **C.** STUDENT(SID PK); COURSE(CID PK); ENROLL(SID FK, CID FK, Grade, PK(SID,CID))
> *Căn cứ:* Mối quan hệ N–N có thuộc tính riêng (Grade) được ánh xạ thành bảng trung gian ENROLL(SID FK, CID FK, Grade, PK(SID, CID)) kèm hai bảng thực thể STUDENT và COURSE.

### Câu 295

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Name của sinh viên (đăng ký ít nhất một môn Dept='CS') HOẶC (GPA ≥ 3.8) (kể cả sinh viên không có bất kỳ bản ghi đăng ký nào trong ENROLL).

- A. $\pi_{Name}(\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cup \sigma_{GPA \ge 3.8}(STUDENT))$
- **B.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cup \pi_{SID}(\sigma_{GPA \ge 3.8}(STUDENT))))$
- C. $\pi_{Name}(STUDENT \bowtie (\pi_{CID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cup \pi_{SID}(\sigma_{GPA \ge 3.8}(STUDENT))))$
- D. $\pi_{Name}(\sigma_{Dept='CS' \lor GPA \ge 3.8}(STUDENT \bowtie ENROLL \bowtie COURSE))$

> **Đáp án đúng:** **B.** $\pi_{Name}(STUDENT \bowtie (\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cup \pi_{SID}(\sigma_{GPA \ge 3.8}(STUDENT))))$
> *Căn cứ:* Hợp hai tập tương thích hợp trên cột SID (SV đăng ký môn CS và SV có GPA ≥ 3.8, giữ được cả SV không có trong ENROLL), rồi nối với STUDENT để lấy Name.

### Câu 296

Given the following ERD, which relational mapping is correct? ( Cho lược đồ ERD, ánh xạ đúng sang mô hình quan hệ là: )

![Sơ đồ câu 296](/quiz-assets/co-so-du-lieu/int1313-447/1765635169997_De_A.26.png)

- A. LIBRARY(LibraryID PK, Name); MEMBER(MemberID PK, Name, LibraryID FK→LIBRARY); BOOK(BookID PK, Title); BORROWS(MemberID FK→MEMBER, BookID FK→BOOK, LibraryID FK→LIBRARY, PK(MemberID, BookID))
- B. LIBRARY(LibraryID PK, Name); MEMBER(MemberID PK, Name, LibraryID FK→LIBRARY NOT NULL, BookID FK→BOOK NOT NULL); BOOK(BookID PK, Title)
- **C. LIBRARY(LibraryID PK, Name); MEMBER(MemberID PK, Name, LibraryID FK→LIBRARY NOT NULL); BOOK(BookID PK, Title); BORROWS(MemberID FK→MEMBER, BookID FK→BOOK, PK(MemberID, BookID))**
- D. LIBRARY(LibraryID PK, Name, MemberID FK); MEMBER(MemberID PK, Name, BookID FK); BOOK(BookID PK, Title); BORROWS(MemberID FK, BookID FK, PK(MemberID, BookID))

> **Đáp án đúng:** **C.** LIBRARY(LibraryID PK, Name); MEMBER(MemberID PK, Name, LibraryID FK→LIBRARY NOT NULL); BOOK(BookID PK, Title); BORROWS(MemberID FK→MEMBER, BookID FK→BOOK, PK(MemberID, BookID))
> *Căn cứ:* Quan hệ 1:N registers có đường đôi (tham gia toàn phần) phía Member nên thêm LibraryID FK→LIBRARY NOT NULL vào MEMBER. Quan hệ M:N borrows (chân chim ở cả Member và Book) tách thành bảng BORROWS(MemberID FK→MEMBER, BookID FK→BOOK, PK(MemberID, BookID)).

### Câu 297

Cho lược đồ:

![Sơ đồ câu 297](/quiz-assets/co-so-du-lieu/int1313-447/1764124915646_image.png)

Quan hệ nào dưới đây thể hiện lược đồ trên?

- **A. PERSON(PID PK,…); STUDENT(PID PK/FK→PERSON,…); STAFF(PID PK/FK→PERSON,…)**
- B. PERSON(PID PK,…); STUDENT(SID PK,…); STAFF(StaffID PK,…)
- C. PERSON chứa tất cả cột của Student và Staff, bỏ hai bảng con
- D. STUDENT(SID PK,…); STAFF(StaffID PK,…); không cần bảng PERSON

> **Đáp án đúng:** **A.** PERSON(PID PK,…); STUDENT(PID PK/FK→PERSON,…); STAFF(PID PK/FK→PERSON,…)
> *Căn cứ:* Phân cấp chuyên biệt hóa isa từ thực thể cha Person xuống hai thực thể con Student và Staff được ánh xạ chuẩn thành bảng cha PERSON(PID PK, ...) và hai bảng con STUDENT, STAFF cùng kế thừa PID làm khóa chính kiêm khóa ngoại (PK/FK→PERSON).

### Câu 298

Cho R(A,B,C,D,E,F), F = {AB→D, D→E, E→B, C→F}. Bao đóng (AC)+ là:

- A. {A, C}
- B. {A, C, D, E, F}
- C. {A, B, C, D, F}
- **D. {A, C, F}**

> **Đáp án đúng:** **D.** {A, C, F}
> *Căn cứ:* Từ `{A, C}`, dùng `C→F` thu được `{A, C, F}`. Không thể kích hoạt `AB→D` do thiếu `B, D, E`, nên `(AC)+ = {A, C, F}`.

### Câu 299

Trong lược đồ quan hệ, thuộc tính dẫn xuất của ER thường được xử lý thế nào khi ánh xạ sang quan hệ?

- A. Ghép vào khóa chính
- **B. Bỏ qua và tính bằng view/truy vấn khi cần**
- C. Luôn tạo bảng riêng cho thuộc tính này
- D. Bắt buộc lưu thành một cột NOT NULL

> **Đáp án đúng:** **B.** Bỏ qua và tính bằng view/truy vấn khi cần
> *Căn cứ:* Thuộc tính dẫn xuất thường không được lưu thành cột vật lý trong bảng cơ sở mà bỏ qua khi ánh xạ và tính động bằng view hoặc truy vấn khi cần.

### Câu 300

Given STUDENT(SID, Name, Major, GPA), ENROLL(SID, CID, Semester, Grade). Retrieve (SID, Name) of students with GPA greater than or equal to 3.2 who enrolled in '2025_Spring' Semester. Which relational algebra expression is correct? (Cho STUDENT(SID, Name, Major, GPA), ENROLL(SID, CID, Semester, Grade). Lấy (SID, Name) của sinh viên có GPA lớn hơn hoặc bằng 3.2 và có đăng ký học trong học kỳ '2025_Spring' Semester. Biểu thức đại số quan hệ nào đúng?)

- **A.** $\pi_{SID,Name}(\sigma_{GPA \ge 3.2 \land Semester='2025_Spring'}(STUDENT \bowtie ENROLL))$
- B. $\pi_{SID,Name}(\sigma_{GPA \ge 3.2}(STUDENT) \bowtie \sigma_{Semester='2025_Spring'}(COURSE))$
- C. $\sigma_{GPA \ge 3.2 \land Semester='2025_Spring'}(\pi_{SID,Name}(STUDENT \bowtie ENROLL))$
- D. $\pi_{SID,Name}(\sigma_{Semester='2025_Spring'}(STUDENT) \bowtie \sigma_{GPA \ge 3.2}(ENROLL))$

> **Đáp án đúng:** **A.** $\pi_{SID,Name}(\sigma_{GPA \ge 3.2 \land Semester='2025_Spring'}(STUDENT \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL theo SID, lọc đồng thời GPA ≥ 3.2 và Semester='2025_Spring' trước rồi chiếu (SID, Name).

## Phần 7 (Câu 301 – 350)

### Câu 301

Trong hệ thống quản lý câu lạc bộ, một sinh viên có thể tham gia nhiều câu lạc bộ và ngược lại một câu lạc bộ có thể có nhiều sinh viên, quan hệ này thể hiện qua lược đồ ER nào dưới đây ?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545171276_4-C.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545177448_4-D.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545146133_4-A.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766545165428_4-B.png)

> **Đáp án đúng:** **C.** Sơ đồ quan hệ nhiều–nhiều (M:N) giữa Student và Club qua liên kết joined với ký hiệu chân chim ở cả hai phía.
> *Căn cứ:* Một sinh viên có thể tham gia nhiều câu lạc bộ và một câu lạc bộ có nhiều sinh viên là quan hệ M:N, nên sơ đồ ER đúng phải đặt ký hiệu chân chim ở cả hai đầu Student và Club.

### Câu 302

Let R(A,B,C,D). F1 = {A→B, B→C, C→D} and F2 = {A→BC, B→C, C→D}. Which statement is correct? (Cho R(A,B,C,D). F1 = {A→B, B→C, C→D} và F2 = {A→BC, B→C, C→D}. Khẳng định đúng là:)

- **A. F1 ≡ F2**
- B. F1 ⇒ F2 but F2 ⇏ F1
- C. F2 ⇒ F1 but F1 ⇏ F2
- D. Neither implies the other

> **Đáp án đúng:** **A.** F1 ≡ F2
> *Căn cứ:* Mỗi phụ thuộc hàm trong `F1` đều suy ra được từ `F2` và ngược lại nên `F1 ≡ F2`.

### Câu 303

Cho R(A,B,C,D,E,F), F = {A→B, B→C, CD→E, E→F}. Bao đóng A+ là:

- A. {A}
- B. {A, B, C, D, E, F}
- C. {A, B, C, D}
- **D. {A, B, C}**

> **Đáp án đúng:** **D.** {A, B, C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C}`.

### Câu 304

Cho quan hệ R(A,B,C,D), F={A→B, B→C, C→D}. Dạng chuẩn cao nhất mà quan hệ đáp ứng?

- A. 1NF
- B. BCNF
- **C. 2NF**
- D. 3NF (không BCNF)

> **Đáp án đúng:** **C.** 2NF
> *Căn cứ:* Khóa ứng viên: `A`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `B→C` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 305

Cho R(A,B,C,D,E), F = {AB→C, C→D, AD→E}. Khóa ứng viên (khoá dự bị) của R là:

- **A. AB**
- B. AD
- C. AC
- D. BC

> **Đáp án đúng:** **A.** AB
> *Căn cứ:* `A` và `B` không nằm ở vế phải nào nên phải có trong mọi khóa. Tính `(AB)+`: `AB→C`, `C→D`, `AD→E` phủ đủ `{A, B, C, D, E}`, nên `AB` là khóa ứng viên duy nhất.

### Câu 306

Cho lược đồ ERD:

![Sơ đồ câu 306](/quiz-assets/co-so-du-lieu/int1313-447/1764123945794_image.png)

Quan hệ nào dưới thể hiện lược đô trên?

- **A. SUPPLIER(SID PK); PART(PID PK); SUPPLY(SID FK, PID FK, Price, PK(SID,PID))**
- B. PART(PID PK, SID FK, Price); SUPPLIER(SID PK)
- C. SUPPLIER_PART(SID PK, PID PK, Price)
- D. SUPPLIER(SID PK, PID FK, Price); PART(PID PK)

> **Đáp án đúng:** **A.** SUPPLIER(SID PK); PART(PID PK); SUPPLY(SID FK, PID FK, Price, PK(SID,PID))
> *Căn cứ:* Quan hệ M:N supplies (chân chim ở cả Suppliers và Parts) kèm thuộc tính Price được ánh xạ thành hai bảng thực thể SUPPLIER(SID PK), PART(PID PK) và bảng trung gian SUPPLY(SID FK, PID FK, Price, PK(SID, PID)).

### Câu 307

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. (Giả sử Title duy nhất) Lấy SID của sinh viên đăng ký CHỈ MỘT TRONG HAI môn 'Database' hoặc 'AI' (đúng 1 trong 2).

Với

$$
S_{DB} = \pi_{SID}(ENROLL \bowtie \sigma_{Title='Database'}(COURSE))
\\
S_{AI} = \pi_{SID}(ENROLL \bowtie \sigma_{Title='AI'}(COURSE))
$$

. Biểu thức đúng là:

- A. $(S_{DB} \cap S_{AI}) - (S_{DB} \cup S_{AI})$
- **B.** $(S_{DB} \cup S_{AI}) - (S_{DB} \cap S_{AI})$
- C. $S_{DB} \cap S_{AI}$
- D. $(S_{DB} \cup S_{AI}) \cap (S_{DB} \cap S_{AI})$

> **Đáp án đúng:** **B.** $(S_{DB} \cup S_{AI}) - (S_{DB} \cap S_{AI})$
> *Căn cứ:* Đăng ký đúng 1 trong 2 môn là hiệu đối xứng (S_{DB} ∪ S_{AI}) − (S_{DB} ∩ S_{AI}), tức lấy sinh viên đăng ký ít nhất một trong hai môn trừ đi sinh viên đăng ký cả hai.

### Câu 308

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 308](/quiz-assets/co-so-du-lieu/int1313-447/1766568018277_INT1313_DH_000028.png)

Overlapping: một người có thể vừa Student vừa Teacher.

- A. PERSON(PID PK, Name, DOB); STUDENT(SID PK, PID FK, Major); TEACHER(TID PK, PID FK, Salary)
- B. PERSON(PID PK, Name, DOB, Major, Salary)
- **C. PERSON(PID PK, Name, DOB); STUDENT(PID PK/FK→PERSON, Major); TEACHER(PID PK/FK→PERSON, Salary)**
- D. PERSON(PID PK, Name, DOB); STUDENT(PID PK/FK→PERSON, Major); TEACHER(PID PK/FK→PERSON, Salary); STUDENT_TEACHER(PID PK, FK(PID)→STUDENT, FK(PID)→TEACHER)

> **Đáp án đúng:** **C.** PERSON(PID PK, Name, DOB); STUDENT(PID PK/FK→PERSON, Major); TEACHER(PID PK/FK→PERSON, Salary)
> *Căn cứ:* Chuyên biệt hóa chồng lấp (Overlapping) được ánh xạ bằng bảng cha PERSON(PID PK, Name, DOB) và hai bảng con STUDENT(PID PK/FK→PERSON, Major), TEACHER(PID PK/FK→PERSON, Salary). Một PID có thể đồng thời tồn tại ở cả hai bảng con mà không cần thêm bảng trung gian dư thừa.

### Câu 309

R(A,B,C,D,E,F), F={F→A, A→B, B→C, CD→E}. Bao đóng F+ là:

- A. {A, C, F}
- B. {A, B, C, D, E, F}
- **C. {A, B, C, F}**
- D. {F}

> **Đáp án đúng:** **C.** {A, B, C, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{F}`, thu được `(F)+ = {A, B, C, F}`.

### Câu 310

Cho quan hệ R(A,B,C) có khóa AB; F có A→C.Quan hệ vi phạm chuẩn nào dưới đây?

- A. 3NF (bắc cầu)
- B. BCNF
- **C. 2NF (phụ thuộc bộ phận)**
- D. Không vi phạm

> **Đáp án đúng:** **C.** 2NF (phụ thuộc bộ phận)
> *Căn cứ:* Với khóa `AB`, thuộc tính không khóa `C` phụ thuộc hàm vào tập con thực sự `A ⊂ AB` (`A→C`), nên quan hệ vi phạm **2NF (phụ thuộc bộ phận)**.

### Câu 311

Cho ERD:

![Sơ đồ câu 311](/quiz-assets/co-so-du-lieu/int1313-447/1763221515016_INT1313_S5_112937.png)

Hãy chọn lược đồ tương ứng.

- A. EMP(EID PK, DepName); DEP(DepName PK, ...)
- B. EMP(EID PK); EMP_DEP(EID, DepName)
- **C. EMP(EID PK, ...); DEP(EID FK, DepName, BirthDate, PK(EID,DepName))**
- D. EMP(EID PK, ...); DEP(DepID PK, EID)

> **Đáp án đúng:** **C.** EMP(EID PK, ...); DEP(EID FK, DepName, BirthDate, PK(EID,DepName))
> *Căn cứ:* Dependent là thực thể yếu (khung đôi) phụ thuộc Employee qua liên kết định danh has (hình thoi đôi, chiều N:1). Khi ánh xạ, bảng DEP nhận EID FK từ EMP ghép với khóa bộ phận DepName tạo khóa chính ghép PK(EID, DepName).

### Câu 312

Cho R(A,B,C,D,E), F = {A→BC, B→D, CE→A}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- **A. chỉ 1NF**
- B. 2NF (nhưng không phải 3NF)
- C. BCNF
- D. 3NF

> **Đáp án đúng:** **A.** chỉ 1NF
> *Căn cứ:* Các khóa ứng viên là `AE` và `CE`. Thuộc tính không khóa `B, D` phụ thuộc bộ phận vào tập con thực sự `A ⊂ AE` (vì `A → BC` và `A → B → D`), nên `R` vi phạm 2NF và chỉ đạt **1NF**.

### Câu 313

ERD:

![Sơ đồ câu 313](/quiz-assets/co-so-du-lieu/int1313-447/1766676850694_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. STUDENT(SID PK, Name); EVENT(EID PK, Name); ATTENDS(SID FK→STUDENT(SID), EID FK→EVENT(EID), AttendanceRecord, PK(SID,EID))
- B. STUDENT(SID PK, Name); EVENT(EID PK, Name); ATTENDANCE(AttendanceRecord PK, SID FK→STUDENT(SID), EID FK→EVENT(EID))
- **C. STUDENT(SID PK, Name); EVENT(EID PK, Name); ATTENDS(SID FK→STUDENT(SID), EID FK→EVENT(EID), PK(SID, EID)); ATTENDANCE_RECORD(SID, EID, FK(SID,EID)→EVENT(SID,EID), AttendanceRecord, PK(SID, EID, AttendanceRecord))**
- D. STUDENT(SID PK, Name); EVENT(EID PK, Name); ATTENDS(SID FK→STUDENT(SID), EID FK→EVENT(EID), AttendanceRecord, PK(SID,EID))

> **Đáp án đúng:** **C.** STUDENT(SID PK, Name); EVENT(EID PK, Name); ATTENDS(SID FK→STUDENT(SID), EID FK→EVENT(EID), PK(SID, EID)); ATTENDANCE_RECORD(SID, EID, FK(SID,EID)→EVENT(SID,EID), AttendanceRecord, PK(SID, EID, AttendanceRecord))
> *Căn cứ:* Quan hệ M:N Attends ánh xạ thành ATTENDS(SID FK, EID FK, PK(SID, EID)), còn thuộc tính đa trị (hình bầu dục đôi) AttendanceRecord gắn trên Attends phải tách thành bảng riêng ATTENDANCE_RECORD có khóa chính ghép PK(SID, EID, AttendanceRecord). *(Ghi chú: đề gốc gõ nhầm bảng đích FK ở đoạn cuối thành `EVENT(SID,EID)` thay vì `ATTENDS(SID,EID)`).*

### Câu 314

ERD:

![Sơ đồ câu 314](/quiz-assets/co-so-du-lieu/int1313-447/1766676594449_image.png)

Kết quả của quá trình ánh xạ lược đồ ERD nói trên là:

- **A. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK→AIRLINE(AirLineID) NOT NULL, OriginAirportID FK→AIRPORT(AirPortID) NOT NULL, DestAirportID FK→AIRPORT(AirPortID) NOT NULL, LandTime, DepartTime, Date)**
- B. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, Seats, AirlineID FK→AIRLINE(AirLineID), Date); ROUTE(FlightID FK→FLIGHT(FlightID), FromAirportID, ToAirportID, Time, PK(FromAirportID,ToAirportID))
- C. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, Seats); DEPARTS(FlightID FK→FLIGHT(FlightID), AirportID FK→AIRPORT(AirPortID) NOT NULL, Time); LANDS(FlightID FK→FLIGHT(FlightID) NOT NULL, AirportID FK→AIRPORT(AirPortID), Time); OPERATES(AirLineID FK→AIRLINE(AirLineID), FlightID FK→FLIGHT(FlightID) NOT NULL, Date, PK(AirLineID, FlightID))
- D. AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK→AIRLINE(AirLineID), AirportID FK→AIRPORT(AirPortID), Seats)

> **Đáp án đúng:** **A.** AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK→AIRLINE(AirLineID) NOT NULL, OriginAirportID FK→AIRPORT(AirPortID) NOT NULL, DestAirportID FK→AIRPORT(AirPortID) NOT NULL, LandTime, DepartTime, Date)
> *Căn cứ:* Ba liên kết Operates, Departs và Lands đều là 1:N với tham gia toàn phần (đường đôi) ở phía Flight, nên toàn bộ khóa ngoại (AirlineID, OriginAirportID, DestAirportID đều NOT NULL) cùng các thuộc tính liên kết (Date, DepartTime, LandTime) được đưa vào bảng FLIGHT. *(Ghi chú: phương án gốc gõ sót thuộc tính `Seats`).*

### Câu 315

Cho R(A,B,C,D,E), F = {A→BC, C→D, D→E}. Khóa ứng viên (khoá dự bị) của R là:

- A. BE
- B. AD
- C. AC
- **D. A**

> **Đáp án đúng:** **D.** A
> *Căn cứ:* Tính bao đóng cho thấy `A` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 316

F={AB→C, C→A}. Phụ thuộc nào đúng?

- A. C→B
- **B. AB→A**
- C. A→B
- D. B→A

> **Đáp án đúng:** **B.** AB→A
> *Căn cứ:* Theo luật phản xạ, `AB→A` luôn đúng với mọi quan hệ; `C→B`, `A→B`, `B→A` không suy ra được từ `{AB→C, C→A}`.

### Câu 317

Cho quan hệ R(A,B,C,D), F={A↔B, C→D}. Dạng chuẩn cao nhất mà quan hệ đáp ứng?

- A. 3NF
- **B. 1NF**
- C. 2NF
- D. BCNF

> **Đáp án đúng:** **B.** 1NF
> *Căn cứ:* Khóa ứng viên: `AC, BC`. Có thuộc tính không khóa phụ thuộc bộ phận vào tập con của khóa (`C ⊂ AC suy ra D`) nên vi phạm 2NF, chỉ đạt **1NF**.

### Câu 318

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 318](/quiz-assets/co-so-du-lieu/int1313-447/1766566710100_INT1313_DM_000027.png)

- A. DOCTOR(DID PK, Name); PATIENT(PID PK, Name); TREATS(DID FK, PID FK, VisitDate, DiagnosisNote, PK(DID, PID))
- **B. DOCTOR(DID PK, Name); PATIENT(PID PK, Name); TREATS(DID FK→DOCTOR, PID FK→PATIENT, VisitDate, DiagnosisNote, PK(DID, PID, VisitDate))**
- C. DOCTOR(DID PK, Name); PATIENT(PID PK, Name, DID FK); TREATS(PID FK, VisitDate, DiagnosisNote, PK(PID, VisitDate))
- D. DOCTOR(DID PK, Name); PATIENT(PID PK, Name); TREATS(DID FK, PID FK, PK(DID, PID)); VISIT(VisitDate PK, DiagnosisNote, DID FK, PID FK)

> **Đáp án đúng:** **B.** DOCTOR(DID PK, Name); PATIENT(PID PK, Name); TREATS(DID FK→DOCTOR, PID FK→PATIENT, VisitDate, DiagnosisNote, PK(DID, PID, VisitDate))
> *Căn cứ:* Quan hệ M:N treats tách thành bảng TREATS có khóa ngoại DID FK→DOCTOR, PID FK→PATIENT cùng các thuộc tính VisitDate, DiagnosisNote. Đưa VisitDate vào PK(DID, PID, VisitDate) giúp lưu được nhiều lượt khám vào các ngày khác nhau giữa cùng một bác sĩ và bệnh nhân.

### Câu 319

Cho quan hệ STUDENT(SID, Name, Major, GPA) lưu trữ thông tin của sinh viên, COURSE(CID, Title, Dept) lưu trữ thông tin môn học, ENROLL(SID, CID, Semester, Grade) lưu trữ thông tin đăng ký học. Lấy tên sinh viên đăng ký học môn có Title là 'Database'. Biểu thức đúng là:

- A. $\pi_{Name}(STUDENT \bowtie ENROLL)$
- B. $\pi_{Name}(\sigma_{Title='Database'}(ENROLL \bowtie COURSE))$
- C. $\pi_{Name}(\sigma_{Title='Database'}(STUDENT))$
- **D.** $\pi_{Name}(\sigma_{Title='Database'}(STUDENT \bowtie ENROLL \bowtie COURSE))$

> **Đáp án đúng:** **D.** $\pi_{Name}(\sigma_{Title='Database'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên đủ ba bảng STUDENT ⋈ ENROLL ⋈ COURSE để liên kết Name với Title, lọc Title='Database' rồi chiếu Name.

### Câu 320

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 320](/quiz-assets/co-so-du-lieu/int1313-447/1766569075392_INT1313_DM_000028.png)

- A. HOTEL(HotelID PK, Name); ROOM(RoomID PK, RoomNo, Type, HotelID FK); GUEST(GuestID PK, Name); RESERVATION(RoomID FK, GuestID FK, PK(RoomID))
- B. HOTEL(HotelID PK, Name); ROOM(HotelID FK,Type, RoomNo, PK(RoomNo)); GUEST(GuestID PK, Name); RESERVED_BY(HotelID FK, GuestID FK, RoomNo FK, ResvDate)
- C. HOTEL(HotelID PK, Name); ROOM(RoomNo PK, HotelID FK, Type); GUEST(GuestID PK, Name); RESERVATION(RoomNo FK, GuestID FK, ResvDate, PK(RoomNo,GuestID))
- **D. HOTEL(HotelID PK, Name); GUEST(GuestID PK, Name); ROOM(HotelID FK→HOTEL, RoomNo, Type, PK(HotelID, RoomNo)); RESERVATION(HotelID FK, RoomNo FK, GuestID FK, ResvDate, PK(HotelID, RoomNo, GuestID, ResvDate))**

> **Đáp án đúng:** **D.** HOTEL(HotelID PK, Name); GUEST(GuestID PK, Name); ROOM(HotelID FK→HOTEL, RoomNo, Type, PK(HotelID, RoomNo)); RESERVATION(HotelID FK, RoomNo FK, GuestID FK, ResvDate, PK(HotelID, RoomNo, GuestID, ResvDate))
> *Căn cứ:* Thực thể yếu Room có khóa chính ghép PK(HotelID, RoomNo) với HotelID FK→HOTEL. Quan hệ M:N reserved_by với Guest tách thành RESERVATION gồm các khóa ngoại (HotelID, RoomNo), GuestID và đưa ResvDate vào PK(HotelID, RoomNo, GuestID, ResvDate) để hỗ trợ đặt phòng lặp lại theo ngày.

### Câu 321

Let R(A,B,C,D), F = {AB→C, C→D}. What is (AB)+? ( Cho R(A,B,C,D), F = {AB→C, C→D}. Bao đóng (AB)+ là: )

- A. {A, B}
- **B. {A, B, C, D}**
- C. {A, B, C}
- D. {A, C, D}

> **Đáp án đúng:** **B.** {A, B, C, D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D}`.

### Câu 322

ERD:

![Sơ đồ câu 322](/quiz-assets/co-so-du-lieu/int1313-447/1766677580147_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- **A. MARKET(MarketID PK, Name); MARKET_PHONE(MarketID FK→MARKET(MarketID), PhoneNumber, PK(MarketID, PhoneNumber)); FARMER(FarmerID PK, Name); CROP(CropID PK, Name); SUPPLY(FarmerID FK→FARMER(FarmerID), CropID FK→CROP(CropID), MarketID FK→MARKET(MarketID), Price, PK(FarmerID, CropID, MarketID))**
- B. MARKET(MarketID PK, Name, PhoneNumber); FARMER(FarmerID PK, Name); CROP(CropID PK, Name); SUPPLY(FarmerID, CropID, MarketID, Price, PK(FarmerID,CropID,MarketID))
- C. MARKET(MarketID PK, Name); PHONE(PhoneNumber PK, MarketID FK→MARKET(MarketID)); SUPPLY(FarmerID FK→FARMER(FarmerID), CropID FK→CROP(CropID), MarketID FK→MARKET(MarketID), Price, PK(FarmerID,MarketID,CropID))
- D. MARKET(MarketID PK, Name); MARKET_PHONE(MarketID FK→MARKET(MarketID), PhoneNumber, PK(MarketID,PhoneNumber)); FARMER(FarmerID PK, Name); CROP(CropID PK, Name); SUPPLY(FarmerID, CropID, MarketID, Price, PK(FarmerID,CropID,MarketID))

> **Đáp án đúng:** **A.** MARKET(MarketID PK, Name); MARKET_PHONE(MarketID FK→MARKET(MarketID), PhoneNumber, PK(MarketID, PhoneNumber)); FARMER(FarmerID PK, Name); CROP(CropID PK, Name); SUPPLY(FarmerID FK→FARMER(FarmerID), CropID FK→CROP(CropID), MarketID FK→MARKET(MarketID), Price, PK(FarmerID, CropID, MarketID))
> *Căn cứ:* Thuộc tính đa trị (hình bầu dục đôi) PhoneNumber của Market tách thành bảng MARKET_PHONE(MarketID FK→MARKET(MarketID), PhoneNumber, PK(MarketID, PhoneNumber)). Quan hệ bậc ba M:N:P Supply ánh xạ thành SUPPLY có đủ 3 khóa ngoại tới FARMER, CROP, MARKET, thuộc tính Price và PK(FarmerID, CropID, MarketID).

### Câu 323

Cho R(A,B,C,D,E), F = {A→B, B→C, A→C, AC→D}. Phụ thuộc hàm nào dư thừa?

- **A. A→C**
- B. AC→D
- C. B→C
- D. A→B

> **Đáp án đúng:** **A.** A→C
> *Căn cứ:* Khi loại `A→C` khỏi `F`, phần còn lại vẫn suy diễn được vế phải của nó (qua tính bắc cầu / phân rã), nên `A→C` là phụ thuộc hàm dư thừa.

### Câu 324

Mapping quan hệ ISA (có giao thoa): PERSON có STUDENT và EMPLOYEE. Thiết kế nào sau đây hỗ trợ giao thoa tốt?

- A. Chỉ tạo 2 bảng STUDENT và EMPLOYEE, không cần bảng PERSON.
- **B. . Bảng PERSON + bảng STUDENT + bảng EMPLOYEE, mỗi bảng con dùng PK/FK về PERSON.**
- C. Một bảng PERSON(PID, Name, IsStudent BOOLEAN, IsEmployee BOOLEAN) không lưu thuộc tính riêng như Major hay Salary.
- D. Một bảng PERSON với cột Type nhận 1 giá trị duy nhất.

> **Đáp án đúng:** **B.** . Bảng PERSON + bảng STUDENT + bảng EMPLOYEE, mỗi bảng con dùng PK/FK về PERSON.
> *Căn cứ:* Thiết kế tách bảng cha PERSON cùng hai bảng con STUDENT và EMPLOYEE có PK đồng thời là FK tham chiếu PERSON hỗ trợ tốt phân hoạch giao thoa (overlapping) và lưu trữ gọn các thuộc tính riêng của từng lớp con.

### Câu 325

F={A→B, C→D}. Tính (AC)⁺.

- A. {B,C}
- **B. {A,B,C,D}**
- C. {A,C}
- D. {A,C,D}

> **Đáp án đúng:** **B.** {A,B,C,D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D}`.

### Câu 326

Thuộc tính “Tuổi” được tính từ “Ngày sinh” là loại thuộc tính gì trong ERD?

- A. Đa trị
- B. Tổng hợp
- C. Đơn trị
- **D. Dẫn xuất**

> **Đáp án đúng:** **D.** Dẫn xuất
> *Căn cứ:* Thuộc tính "Tuổi" có giá trị suy ra được từ thuộc tính khác ("Ngày sinh") là thuộc tính dẫn xuất (derived attribute).

### Câu 327

R(A,B,C), F={A→B, B→C}. Khóa ứng viên của R là?

- A. AB
- B. BC
- C. AC
- **D. A**

> **Đáp án đúng:** **D.** A
> *Căn cứ:* Tính bao đóng cho thấy `A` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 328

Cho R(A,B,C,D,E), F = {A→C, C→E, BE→D}. Bao đóng A+ là:

- A. {A, E}
- **B. {A, C, E}**
- C. {A, C}
- D. {A, B, C, D, E}

> **Đáp án đúng:** **B.** {A, C, E}
> *Căn cứ:* Từ `{A}` dùng `A→C` và `C→E` được `{A, C, E}`. Do không có `B` nên không kích hoạt được `BE→D`, vậy `A+ = {A, C, E}`.

### Câu 329

Cho R(A,B,C,D,E,F), F = {A→D, D→E, B→C, CE→F}. Bao đóng A+ là:

- **A. {A, D, E}**
- B. {A, D, E, F}
- C. {A, D}
- D. {A, B, C, D, E, F}

> **Đáp án đúng:** **A.** {A, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, D, E}`.

### Câu 330

Cho ERD:

![Sơ đồ câu 330](/quiz-assets/co-so-du-lieu/int1313-447/1763221158057_INT1313_S5_810131.png)

Hãy chọn lược đồ tương ứng.

- A. PART(PID PK, SID FK, Price); SUPPLIER(SID PK)
- **B. SUPPLIER(SID PK); PART(PID PK); SUPPLY(SID FK, PID FK, Price, PK(SID,PID))**
- C. SUPPLIER_PART(SID PK, PID PK, Price)
- D. SUPPLIER(SID PK, PID FK, Price); PART(PID PK)

> **Đáp án đúng:** **B.** SUPPLIER(SID PK); PART(PID PK); SUPPLY(SID FK, PID FK, Price, PK(SID,PID))
> *Căn cứ:* Theo ký pháp ER (Ullman), hai đoạn thẳng không mũi tên ở cả hai phía Supplier và Part biểu diễn quan hệ M:N kèm thuộc tính Price, nên ánh xạ thành SUPPLIER(SID PK), PART(PID PK) và bảng trung gian SUPPLY(SID FK, PID FK, Price, PK(SID, PID)).

### Câu 331

Cho R(A,B,C), F = {A→B, B→C} và giả sử R ở 1NF. Dạng chuẩn cao nhất của R là:

- **A. 2NF (không đạt 3NF)**
- B. 3NF (không BCNF)
- C. BCNF
- D. Chỉ 1NF

> **Đáp án đúng:** **A.** 2NF (không đạt 3NF)
> *Căn cứ:* Khóa ứng viên: `A`. Không có phụ thuộc bộ phận nên đạt **2NF**, nhưng `B→C` vi phạm 3NF (thuộc tính không khóa phụ thuộc bắc cầu qua vế trái không phải siêu khóa).

### Câu 332

Cho quan hệ R(A,B,C,D), F={A↔B, C→D}. Khóa ứng viên là?

- **A. {AC, BC}**
- B. {AB}
- C. {A}
- D. {C}

> **Đáp án đúng:** **A.** {AC, BC}
> *Căn cứ:* Tính bao đóng cho thấy `AC`, `BC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 333

Chọn phát biểu ĐÚNG về ánh xạ mối quan hệ ba ngôi (ternary) A–R–B–C có thuộc tính r (ví dụ Role):

- A. Tạo ba bảng trung gian mỗi bảng chứa hai FK
- B. Tách R thành ba mối quan hệ nhị phân; thêm r vào một mối bất kỳ
- **C. Tạo bảng R(A_id FK, B_id FK, C_id FK, r, PK(A_id,B_id,C_id))**
- D. Chỉ cần hai FK vì một FK có thể suy ra

> **Đáp án đúng:** **C.** Tạo bảng R(A_id FK, B_id FK, C_id FK, r, PK(A_id,B_id,C_id))
> *Căn cứ:* Mối quan hệ ba ngôi A–R–B–C (dạng tổng quát M:N:P) có thuộc tính mô tả r được ánh xạ thành một bảng R chứa 3 khóa ngoại A_id, B_id, C_id cùng thuộc tính r, với khóa chính là PK(A_id, B_id, C_id).

### Câu 334

Cho ERD .

![Sơ đồ câu 334](/quiz-assets/co-so-du-lieu/int1313-447/1763224165868_INT1313_S5_267696.png)

Hãy chọn lược đồ tương ứng.

- A. THAMGIA(NVID PK, DID PK, VaiTro)
- B. NHANVIEN(NVID PK, DID FK, VaiTro); DUAN(DID PK)
- **C. NHANVIEN(NVID PK); DUAN(DID PK); THAMGIA(NVID FK, DID FK, VaiTro, PK(NVID,DID))**
- D. DUAN(DID PK, NVID FK, VaiTro); NHANVIEN(NVID PK)

> **Đáp án đúng:** **C.** NHANVIEN(NVID PK); DUAN(DID PK); THAMGIA(NVID FK, DID FK, VaiTro, PK(NVID,DID))
> *Căn cứ:* Hai đường nối không mũi tên giữa NHANVIEN và DUAN biểu diễn quan hệ M:N THAMGIA có thuộc tính VaiTro, do đó ánh xạ thành 3 bảng NHANVIEN(NVID PK), DUAN(DID PK) và THAMGIA(NVID FK, DID FK, VaiTro, PK(NVID, DID)).

### Câu 335

Cho R(A,B,C,D,E), F = {A→B, B→C, C→D, AD→E}. Phụ thuộc hàm nào suy ra được?

- A. B→E
- B. D→E
- C. C→E
- **D. A→E**

> **Đáp án đúng:** **D.** A→E
> *Căn cứ:* Tính `A+`: `A→B→C→D` nên có `{A, B, C, D}`; vì đã có cả `A` và `D` nên áp dụng tiếp `AD→E` ⇒ `A+ = {A, B, C, D, E}`, suy ra `A → E`.

### Câu 336

Cho R(A,B,C,D,E,F), F = {A→B, B→D, CD→E, E→F}. Bao đóng (AC)+ là:

- A. {A, C, D, F}
- B. {A, B, C, D}
- C. {A, B, C, D, E}
- **D. {A, B, C, D, E, F}**

> **Đáp án đúng:** **D.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E, F}`.

### Câu 337

Chọn cách ánh xạ đúng cho self-relationship Course—Prerequisite—Course (N–N) có học kỳ Sem:

- **A. PREREQ(CID FK, PreCID FK, Sem, PK(CID,PreCID))**
- B. Bảng trung gian PREREQ(CID,PreCID) không FK
- C. Thêm cột PreCID vào COURSE, PK(CID,PreCID)
- D. COURSE(CID) và một cột JSON lưu danh sách PreCID

> **Đáp án đúng:** **A.** PREREQ(CID FK, PreCID FK, Sem, PK(CID,PreCID))
> *Căn cứ:* Mối quan hệ tự liên kết N–N có thuộc tính Sem được ánh xạ thành bảng trung gian PREREQ(CID FK, PreCID FK, Sem, PK(CID, PreCID)) với cả hai khóa ngoại đều tham chiếu COURSE(CID).

### Câu 338

For relationship CUSTOMER places ORDER: each ORDER must be placed by exactly one CUSTOMER, and a CUSTOMER may place zero or many ORDERs. Which statement is correct? (Quan hệ CUSTOMER–ORDER: mỗi ORDER bắt buộc thuộc đúng 1 CUSTOMER; CUSTOMER có thể có 0..N ORDER. Phát biểu nào đúng?)

- A. This is an N–N relationship because both sides are “many”.
- B. ORDER must be a weak entity of CUSTOMER.
- **C. This is a 1–N relationship from CUSTOMER → ORDER, and ORDER has total participation in 'places'.**
- D. This is a 1–1 relationship because each ORDER has one CUSTOMER.

> **Đáp án đúng:** **C.** This is a 1–N relationship from CUSTOMER → ORDER, and ORDER has total participation in 'places'.
> *Căn cứ:* Một CUSTOMER có 0..N ORDER và mỗi ORDER bắt buộc thuộc đúng 1 CUSTOMER, nên đây là quan hệ 1–N từ CUSTOMER đến ORDER với ORDER tham gia toàn bộ (total participation) vào 'places'.

### Câu 339

Given R(A,B,C,D,E) and F = { A→BC, B→C, CD→E, E→A }. Which of the following is a canonical cover that is equivalent to F? ( Cho R(A,B,C,D,E), F = { A→BC, B→C, CD→E, E→A }. Phủ tối thiểu (canonical cover) tương đương với F là tập nào sau đây? )

- **A. { A→B, B→C, CD→E, E→A }**
- B. { A→C, B→C, CD→E, E→A }
- C. { A→BC, B→C, CD→E, E→A }
- D. { A→B, A→C, CD→E, E→A }

> **Đáp án đúng:** **A.** { A→B, B→C, CD→E, E→A }
> *Căn cứ:* Loại bỏ các thuộc tính thừa ở vế trái và các phụ thuộc dư thừa (ưu tiên gộp vế phải cùng vế trái theo chuẩn Silberschatz), thu được phủ tối thiểu `{ A→B, B→C, CD→E, E→A }`.

### Câu 340

Cho R(A,B,C,D,E,F), F = {A→B, B→C, CD→E, E→F}. Bao đóng (AD)+ là:

- **A. {A, B, C, D, E, F}**
- B. {A, C, D, E, F}
- C. {A, B, C, D}
- D. {A, B, C, D, E}

> **Đáp án đúng:** **A.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, D}`, thu được `(AD)+ = {A, B, C, D, E, F}`.

### Câu 341

Ta có thực thể Order và Customer, mỗi đơn hàng thuộc về đúng 1 khách hàng, một khách hàng có nhiều đơn. Kiểu quan hệ và cách triển khai nào sau đây là đúng?

- A. Quan hệ 1–N từ Order sang Customer; thêm OrderID (FK) vào Customer
- B. Quan hệ N–N; tạo bảng trung gian CUSTOMER_ORDER(CustomerID, OrderID)
- **C. Quan hệ 1–N từ Customer sang Order; thêm CustomerID (FK) vào Order**
- D. Quan hệ 1–1; thêm khóa ngoại CustomerID vào Order và OrderID vào Customer

> **Đáp án đúng:** **C.** Quan hệ 1–N từ Customer sang Order; thêm CustomerID (FK) vào Order
> *Căn cứ:* Một khách hàng có nhiều đơn và mỗi đơn thuộc đúng 1 khách hàng là quan hệ 1–N từ Customer sang Order, triển khai bằng cách thêm khóa ngoại CustomerID vào bảng phía N (Order).

### Câu 342

Cho ERD:

![Sơ đồ câu 342](/quiz-assets/co-so-du-lieu/int1313-447/1763224031956_INT1313_S5_860356.png)

Hãy chọn lược đồ tương ứng.

- A. ORDER(OrderID PK, ...); CUSTOMER(CustID PK, OrderID)
- B. CUSTOMER(CustID PK, ...); ORDER(OrderID PK); CUST_ORDER(CustID, OrderID)
- **C. CUSTOMER(CustID PK, ...); ORDER(OrderID PK, CustID FK→CUSTOMER)**
- D. CUSTOMER(CustID PK, OrderID FK); ORDER(OrderID PK, ...)

> **Đáp án đúng:** **C.** CUSTOMER(CustID PK, ...); ORDER(OrderID PK, CustID FK→CUSTOMER)
> *Căn cứ:* Sơ đồ có mũi tên từ liên kết places trỏ về Customer biểu thị quan hệ 1–N từ Customer sang Order (mỗi Order thuộc tối đa 1 Customer). Khi ánh xạ 1–N, đặt khóa ngoại CustID tham chiếu CUSTOMER vào bảng phía nhiều là ORDER.

### Câu 343

Cho quan hệ STUDENT(SID, Name, Major, GPA) lưu trữ thông tin của sinh viên, COURSE(CID, Title, Dept) lưu trữ thông tin môn học, ENROLL(SID, CID, Semester, Grade) lưu trữ thông tin đăng ký học. Lấy cặp (SID, CID) của sinh viên có GPA > 3.0. Biểu thức đúng là:

- A. $\pi_{SID,CID}(STUDENT)$
- B. $\sigma_{GPA>3.0}(\pi_{SID,CID}(STUDENT \bowtie ENROLL))$
- **C.** $\pi_{SID,CID}(\sigma_{GPA>3.0}(STUDENT \bowtie ENROLL))$
- D. $\pi_{SID,CID}(\sigma_{GPA>3.0}(ENROLL))$

> **Đáp án đúng:** **C.** $\pi_{SID,CID}(\sigma_{GPA>3.0}(STUDENT \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL theo SID, lọc GPA > 3.0 trước rồi chiếu (SID, CID).

### Câu 344

Let R(A,B,C), F = {A→B}. The candidate key of R is: ( Cho R(A,B,C), F = {A→B}. Khóa ứng viên của R là: )

- **A. AC**
- B. AB
- C. BC
- D. A

> **Đáp án đúng:** **A.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 345

Cơ sở dữ liệu là gì?

- A. Là phần mềm
- B. Là ngành khoa học
- **C. Là thông tin**
- D. Là bộ nhớ

> **Đáp án đúng:** **C.** Là thông tin
> *Căn cứ:* Cơ sở dữ liệu (Database) là tập hợp dữ liệu/thông tin có cấu trúc được tổ chức và lưu trữ; còn **phần mềm** là hệ quản trị CSDL (DBMS).

### Câu 346

Cho R(A,B,C,D,E), F = {A→B, BC→D, D→E}. Khóa ứng viên (khoá dự bị) của R là:

- A. BC
- B. AB
- C. AD
- **D. AC**

> **Đáp án đúng:** **D.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 347

Cho R(A,B,C), F = {A→B, B→C}. Phụ thuộc hàm không tầm thường nào sau đây được suy ra từ F?

- A. B→A
- B. C→A
- **C. A→C**
- D. C→B

> **Đáp án đúng:** **C.** A→C
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C}` chứa `C`, nên suy ra được `A→C`.

### Câu 348

Cho ERD:

![Sơ đồ câu 348](/quiz-assets/co-so-du-lieu/int1313-447/1764121600168_image.png)

Ánh xạ nào dưới đây tương ứng với quan hệ trên ?

- A. ORDR(OID PK, PID, Qty)
- **B. ORDR(OID PK); PRODUCT(PID PK); CONTAINS(OID FK,PID FK,Qty, PK(OID,PID))**
- C. PRODUCT(PID PK, OID, Qty)
- D. CONTAINS(OID PK, PID PK, Qty) không FK

> **Đáp án đúng:** **B.** ORDR(OID PK); PRODUCT(PID PK); CONTAINS(OID FK,PID FK,Qty, PK(OID,PID))
> *Căn cứ:* Hai đầu nối vào Order và Product đều có ký hiệu chân chim biểu thị quan hệ N–N (contains) kèm thuộc tính mô tả Quantity. Do đó ánh xạ thành hai bảng thực thể ORDR, PRODUCT và bảng trung gian CONTAINS(OID FK, PID FK, Qty, PK(OID, PID)).

### Câu 349

Cho quan hệ STUDENT(SID, Name, Major, GPA) lưu trữ thông tin của sinh viên, COURSE(CID, Title, Dept) lưu trữ thông tin môn học, ENROLL(SID, CID, Semester, Grade) lưu trữ thông tin đăng ký học. Lấy danh sách Title các môn mà chưa có sinh viên nào đăng ký. Biểu thức đúng là:

- A. $\pi_{Title}(COURSE \bowtie ENROLL)$
- **B.** $\pi_{Title}(COURSE) - \pi_{Title}(COURSE \bowtie ENROLL)$
- C. $\pi_{Title}(COURSE) - \pi_{Title}(ENROLL)$
- D. $\pi_{Title}(ENROLL) - \pi_{Title}(COURSE)$

> **Đáp án đúng:** **B.** $\pi_{Title}(COURSE) - \pi_{Title}(COURSE \bowtie ENROLL)$
> *Căn cứ:* Lấy tập Title tất cả các môn học trong COURSE trừ đi tập Title các môn đã có đăng ký trong COURSE ⋈ ENROLL (ENROLL không chứa cột Title).

### Câu 350

Một lược đồ có ràng buộc: Course(1) — has — Syllabus(1) và cả hai phía đều tham gia toàn thể. Cách ánh xạ giữ ràng buộc 1–1 chặt chẽ nhất trong SQL?

- A. Tạo bảng ghép COURSE_SYLLABUS(CID,SID) PK(CID,SID)
- **B. Đặt FK duy nhất (UNIQUE) ở một phía và đồng thời đặt cột đó là PK của bảng phụ thuộc**
- C. Đặt CHECK constraint trên cả hai bảng
- D. Giữ hai bảng độc lập không FK để tránh vòng phụ thuộc

> **Đáp án đúng:** **B.** Đặt FK duy nhất (UNIQUE) ở một phía và đồng thời đặt cột đó là PK của bảng phụ thuộc
> *Căn cứ:* Đặt cột khóa ngoại tham chiếu sang bảng kia đồng thời là PK (bao hàm NOT NULL và UNIQUE) của bảng phụ thuộc giúp SQL đảm bảo chặt chẽ ràng buộc 1–1 và tham gia toàn phần của bảng phụ thuộc.

## Phần 8 (Câu 351 – 400)

### Câu 351

Cho R(A,B,C,D), F = {A→B, B→A, C→D, D→C}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- **A. 3NF (nhưng không phải BCNF)**
- B. chỉ 1NF
- C. BCNF
- D. 2NF (nhưng không phải 3NF)

> **Đáp án đúng:** **A.** 3NF (nhưng không phải BCNF)
> *Căn cứ:* Các khóa ứng viên là `AC, AD, BC, BD` nên cả 4 thuộc tính `A, B, C, D` đều là thuộc tính khóa (đạt **3NF**). Tuy nhiên các vế trái `A, B, C, D` đơn lẻ đều không phải siêu khóa nên vi phạm **BCNF**.

### Câu 352

Let R(A,B,C,D,E) with F = {E→A, A→BC, CD→E}. Which of the following is a candidate key of R? (Cho R(A,B,C,D,E) với F = {E→A, A→BC, CD→E}. Tập thuộc tính nào sau đây là một khóa ứng viên của R?)

- **A. CD**
- B. CE
- C. BE
- D. AE

> **Đáp án đúng:** **A.** CD
> *Căn cứ:* Tính bao đóng cho thấy `AD`, `CD`, `DE` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 353

Với quan hệ 1–N, nếu phía N là tham gia toàn bộ, lựa chọn thiết kế nào giúp đảm bảo ràng buộc ở mức CSDL?

- **A. Đặt FK NOT NULL ở phía N và (nếu cần) thêm ràng buộc ON DELETE RESTRICT**
- B. Dùng trigger để cập nhật ngược
- C. Không dùng FK, quản lý ở tầng ứng dụng
- D. Đặt FK có thể NULL để linh hoạt

> **Đáp án đúng:** **A.** Đặt FK NOT NULL ở phía N và (nếu cần) thêm ràng buộc ON DELETE RESTRICT
> *Căn cứ:* Trong quan hệ 1–N có phía N tham gia toàn bộ, đặt cột FK là NOT NULL ở bảng phía N đảm bảo mọi bản ghi phía N phải gắn với một bản ghi phía 1, kết hợp ON DELETE RESTRICT ngăn xóa phía 1 gây vi phạm.

### Câu 354

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn thuộc Dept='CS' hoặc Dept='SE' mà không có đăng ký trong '2025_Fall'.

- A. $\pi_{CID}(\sigma_{Dept='CS' \lor Dept='SE'}(COURSE \bowtie ENROLL)) - \pi_{CID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
- B. $\pi_{CID}(\sigma_{Semester='2025\_Fall'}(ENROLL)) - \pi_{CID}(\sigma_{Dept='CS' \lor Dept='SE'}(COURSE))$
- C. $\pi_{CID}(\sigma_{Dept='CS' \lor Dept='SE'}(COURSE)) \cap \pi_{CID}(\sigma_{Semester<>'2025\_Fall'}(ENROLL))$
- **D.** $\pi_{CID}(\sigma_{Dept='CS' \lor Dept='SE'}(COURSE)) - \pi_{CID}(\sigma_{Semester='2025\_Fall' \land (Dept='CS' \lor Dept='SE')}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **D.** $\pi_{CID}(\sigma_{Dept='CS' \lor Dept='SE'}(COURSE)) - \pi_{CID}(\sigma_{Semester='2025\_Fall' \land (Dept='CS' \lor Dept='SE')}(COURSE \bowtie ENROLL))$
> *Căn cứ:* Lấy toàn bộ CID môn thuộc Dept='CS' hoặc 'SE' từ COURSE (kể cả môn chưa từng có đăng ký) rồi trừ đi các môn thuộc CS/SE đã có đăng ký trong '2025_Fall'.

### Câu 355

Room (RoomNumber, Building) is a weak entity dependent on Hotel (HotelID). Which ER diagram below is most suitable?

(Room (RoomNumber, Building) là thực thể yếu (weak entity) phụ thuộc Hotel (HotelID). Lược đồ ER nào sau đây phù hợp nhất?)

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632468210_De_B.5.d.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632462618_De_B.5.c.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632448793_De_B.5.a.png)
- **D.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765632456709_De_B.5.b.png)

> **Đáp án đúng:** **D.** Sơ đồ có Room là thực thể yếu (hình chữ nhật kép) với thuộc tính khóa bộ phận gạch nét đứt, nối qua liên kết định danh belong (hình thoi kép) dạng N–1 (chân chim phía Room) tới thực thể mạnh Hotel (khóa chính HotelID gạch nét liền).
> *Căn cứ:* Thực thể yếu Room phải dùng hình chữ nhật kép, liên kết định danh belong phải dùng hình thoi kép và khóa bộ phận phải gạch nét đứt thay vì nét liền.

### Câu 356

Given R(A,B,C,D,E), F = {A→BC, B→D, CD→E}. Which non-trivial FD is implied by F? (Cho R(A,B,C,D,E), F = {A→BC, B→D, CD→E}. Phụ thuộc hàm không tầm thường nào suy ra được?)

- A. D→E
- **B. A→E**
- C. B→E
- D. E→A

> **Đáp án đúng:** **B.** A→E
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `A→E`.

### Câu 357

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học. (Giả sử Title là duy nhất).

PREREQ(CID, PreCID); Chứa thông tin môn tiên quyết. CID khác PreCID, đều tham chiếu tới CID của COURSE. Lấy Title của các môn là tiên quyết của môn có Title='Database'.

- A. $\pi_{Title}(\sigma_{Title='Database'}(COURSE) \bowtie _{CID=PreCID} PREREQ \bowtie COURSE)$
- B. $\pi_{Title}(COURSE) - \pi_{Title}(\sigma_{Title='Database'}(COURSE))$
- C. $\pi_{Title}(\sigma_{Title='Database'}(COURSE) \bowtie PREREQ)$
- **D.** $\pi_{C2.Title}( \rho_{C1}(\sigma_{Title='Database'}(COURSE)) \bowtie _{C1.CID=PREREQ.CID} PREREQ \bowtie _{PREREQ.PreCID=C2.CID} \rho_{C2}(COURSE) )$

> **Đáp án đúng:** **D.** $\pi_{C2.Title}( \rho_{C1}(\sigma_{Title='Database'}(COURSE)) \bowtie _{C1.CID=PREREQ.CID} PREREQ \bowtie _{PREREQ.PreCID=C2.CID} \rho_{C2}(COURSE) )$
> *Căn cứ:* Dùng phép đổi tên ρ tạo hai bản sao COURSE: C1 (lọc Title='Database') nối PREREQ theo C1.CID = PREREQ.CID để lấy PreCID, rồi nối C2 theo PREREQ.PreCID = C2.CID và chiếu C2.Title.

### Câu 358

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên đã đăng ký môn Dept='CS' nhưng KHÔNG đăng ký môn Dept='IS'.

- A. $\pi_{SID}(ENROLL) - \pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE))$
- B. $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE))$
- C. $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE)) - \pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE))$
- **D.** $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) - \pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE))$

> **Đáp án đúng:** **D.** $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE)) - \pi_{SID}(ENROLL \bowtie \sigma_{Dept='IS'}(COURSE))$
> *Căn cứ:* Lấy tập SID sinh viên đã đăng ký ít nhất một môn Dept='CS' trừ đi (−) tập SID sinh viên đã đăng ký ít nhất một môn Dept='IS'.

### Câu 359

Trong mạng xã hội, người dùng kết bạn với người dùng khác và thời gian kết bạn được xác định qua thuộc tính thuộc tính SinceDate. ERD nào dưới đây mô tả đúng quan hệ này?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766551525852_INT1313_DM_000002_4.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766551489897_INT1313_DM_000002_1.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766551517420_INT1313_DM_000002_3.png)
- **D.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766551504742_INT1313_DM_000002_2.png)

> **Đáp án đúng:** **D.** Sơ đồ có một thực thể User với liên kết đệ quy friend dạng N–N (cả hai nhánh nối về User đều có ký hiệu chân chim) và thuộc tính SinceDate gắn trên hình thoi friend.
> *Căn cứ:* Quan hệ kết bạn giữa người dùng với nhau là tự liên kết (đệ quy) trên một tập thực thể User với bản số N–N ở cả hai nhánh (chân chim hai đầu) và thuộc tính SinceDate đặt trên hình thoi friend.

### Câu 360

Cho R(StudentID, CourseID, Instructor, Office, Dept) với FD: (StudentID,CourseID)→Instructor; Instructor→Office; Instructor→Dept. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. BCNF
- B. 3NF
- C. chỉ 1NF
- **D. 2NF (nhưng không phải 3NF)**

> **Đáp án đúng:** **D.** 2NF (nhưng không phải 3NF)
> *Căn cứ:* Khóa ứng viên duy nhất là `(StudentID, CourseID)`. Không có thuộc tính không khóa nào phụ thuộc bộ phận vào riêng `StudentID` hay `CourseID` ⇒ đạt **2NF**; nhưng `Instructor → Office` và `Instructor → Dept` là phụ thuộc bắc cầu ⇒ vi phạm 3NF.

### Câu 361

Cho R(A,B,C,D,E,F), F = {A→BC, C→D, BD→E, E→F}. Bao đóng A+ là:

- A. {A, B, C, D}
- **B. {A, B, C, D, E, F}**
- C. {A, B, C, D, F}
- D. {A, B, C, D, E}

> **Đáp án đúng:** **B.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E, F}`.

### Câu 362

Cho R(A,B,C,D,E), F = {AB→D, D→E, C→A}. Phụ thuộc hàm nào suy ra được?

- A. AC→D
- **B. BC→E**
- C. C→E
- D. B→E

> **Đáp án đúng:** **B.** BC→E
> *Căn cứ:* Bao đóng `(BC)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `BC→E`.

### Câu 363

F={A→B, B→C, C→D}. Chọn phát biểu đúng.

- A. D→A
- B. AB→D là sai
- C. B→A
- **D. A→D**

> **Đáp án đúng:** **D.** A→D
> *Căn cứ:* Theo tính bắc cầu từ `A→B`, `B→C`, `C→D`, suy ra được `A→D`.

### Câu 364

Cho R(A,B,C,D,E), F = {AB→C, A→C, C→D, D→E}. Phụ thuộc hàm nào dư thừa?

- **A. AB→C**
- B. C→D
- C. D→E
- D. A→C

> **Đáp án đúng:** **A.** AB→C
> *Căn cứ:* Khi loại `AB→C` khỏi `F`, phần còn lại vẫn suy diễn được vế phải của nó (qua tính bắc cầu / phân rã), nên `AB→C` là phụ thuộc hàm dư thừa.

### Câu 365

F={AB→C, C→D, D→A}. Khóa của R(A,B,C,D)?

- A. AC
- B. AD
- C. D
- **D. AB**

> **Đáp án đúng:** **D.** AB
> *Căn cứ:* Tính bao đóng cho thấy `AB`, `BC`, `BD` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 366

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. (Giả sử Title duy nhất) Lấy (SID, Name) của sinh viên GPA ≥ 3.0 và đã đăng ký môn Title='Database'.

- A. $\sigma_{GPA \ge 3.0 \land Title='Database'}(\pi_{SID,Name}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- B. $\pi_{SID,Name}(\sigma_{Title='Database'}(STUDENT \bowtie ENROLL))$
- **C.** $\pi_{SID,Name}(\sigma_{GPA \ge 3.0 \land Title='Database'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- D. $\pi_{SID,Name}(\sigma_{GPA \ge 3.0}(STUDENT) \bowtie \sigma_{Title='Database'}(COURSE))$

> **Đáp án đúng:** **C.** $\pi_{SID,Name}(\sigma_{GPA \ge 3.0 \land Title='Database'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL ⋈ COURSE, lọc đồng thời GPA ≥ 3.0 và Title='Database' rồi chiếu (SID, Name).

### Câu 367

F={AB→C, C→D, D→A}. Tính (AB)⁺.

- A. {A,B,C}
- B. {A,B}
- C. {B,C,D}
- **D. {A,B,C,D}**

> **Đáp án đúng:** **D.** {A,B,C,D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D}`.

### Câu 368

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 368](/quiz-assets/co-so-du-lieu/int1313-447/1766569369530_INT1313_DT_000028.png)

- **A. STUDENT(SID PK, Name); TRANSCRIPT(SID FK→STUDENT, Term, GPA, PK(SID, Term)); TRANSCRIPT_NOTE(SID FK, Term FK, NoteNo, Text, PK(SID, Term, NoteNo))**
- B. STUDENT(SID PK, Name, Term, GPA); NOTE(SID FK, NoteNo, Text, PK(SID,NoteNo))
- C. STUDENT(SID PK, Name); TRANSCRIPT(Term PK, SID FK, GPA); NOTE(NoteNo PK, Term FK, Text)
- D. STUDENT(SID PK, Name); TRANSCRIPT(SID FK, Term, GPA, PK(Term)); NOTE(SID FK, Term FK, NoteNo, Text, PK(NoteNo))

> **Đáp án đúng:** **A.** STUDENT(SID PK, Name); TRANSCRIPT(SID FK→STUDENT, Term, GPA, PK(SID, Term)); TRANSCRIPT_NOTE(SID FK, Term FK, NoteNo, Text, PK(SID, Term, NoteNo))
> *Căn cứ:* Transcript là thực thể yếu của Student với khóa bộ phận Term nên có PK(SID, Term) và SID FK→STUDENT. Thuộc tính đa trị phức hợp Note(NoteNo, Text) của Transcript được tách thành bảng TRANSCRIPT_NOTE mang khóa (SID, Term) của Transcript cùng NoteNo, Text với PK(SID, Term, NoteNo).

### Câu 369

Cho quan hệ R(A,B,C), F={A→B, B→C}. Khóa ứng viên là?

- **A. A**
- B. AB
- C. AC
- D. BC

> **Đáp án đúng:** **A.** A
> *Căn cứ:* Tính bao đóng cho thấy `A` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 370

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 370](/quiz-assets/co-so-du-lieu/int1313-447/1766570408926_INT1313_DT_000029.png)

- A. ORDERS(OrderID PK, OrderDate, LineNo); PRODUCT(ProdID PK, ProdName); LINE(LineNo PK, Qty, UnitPrice, ProdID FK)
- B. ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName); LINE(OrderID FK, LineNo, ProdID FK, Qty, UnitPrice, PK(LineNo))
- **C. ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName); LINE(OrderID FK→ORDERS, LineNo, ProdID FK→PRODUCT NOT NULL, Qty, UnitPrice, PK(OrderID, LineNo))**
- D. ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName, OrderID FK); LINE(OrderID FK, ProdID FK, Qty, PK(OrderID,ProdID))

> **Đáp án đúng:** **C.** ORDERS(OrderID PK, OrderDate); PRODUCT(ProdID PK, ProdName); LINE(OrderID FK→ORDERS, LineNo, ProdID FK→PRODUCT NOT NULL, Qty, UnitPrice, PK(OrderID, LineNo))
> *Căn cứ:* Line là thực thể yếu của Order (khóa bộ phận LineNo) nên ánh xạ thành LINE với OrderID FK→ORDERS và khóa chính kết hợp PK(OrderID, LineNo). Liên kết 1–N từ Product sang Line (for) bổ sung thêm khóa ngoại ProdID FK→PRODUCT vào bảng LINE.

### Câu 371

Given the following ERD, the correct mapping is: ( Cho lược đồ ERD, ánh xạ đúng là: )

![Sơ đồ câu 371](/quiz-assets/co-so-du-lieu/int1313-447/1765551552189_De_A.29.png)

- A. PERSON(PID PK, Name, DOB) STUDENT(PID PK/FK→PERSON, Major, GPA) EMPLOYEE(PID PK/FK→PERSON, Salary, HireDate) STUDENT_EMPLOYEE(PID PK/FK→PERSON, Major, GPA, Salary, HireDate, WorkHours)
- B. PERSON(PID PK, Name, DOB, Major, GPA, Salary, HireDate, WorkHours)
- **C. PERSON(PID PK, Name, DOB) STUDENT(PID PK/FK→PERSON, Major, GPA) EMPLOYEE(PID PK/FK→PERSON, Salary, HireDate) STUDENT_EMPLOYEE(PID PK, FK(PID)→STUDENT, FK(PID)→EMPLOYEE, WorkHours)**
- D. PERSON(PID PK, Name, DOB) STUDENT(SID PK, PID FK, Major, GPA) EMPLOYEE(EID PK, PID FK, Salary, HireDate) STUDENT_EMPLOYEE(SEID PK, SID FK, EID FK, WorkHours)

> **Đáp án đúng:** **C.** PERSON(PID PK, Name, DOB) STUDENT(PID PK/FK→PERSON, Major, GPA) EMPLOYEE(PID PK/FK→PERSON, Salary, HireDate) STUDENT_EMPLOYEE(PID PK, FK(PID)→STUDENT, FK(PID)→EMPLOYEE, WorkHours)
> *Căn cứ:* Sơ đồ EER có phân cấp đa kế thừa (shared subclass): Student và Employee kế thừa từ Person (dùng chung PK/FK PID→PERSON), còn StudentEmployee kế thừa đồng thời từ cả Student và Employee nên có PID là PK kèm hai khóa ngoại FK(PID)→STUDENT, FK(PID)→EMPLOYEE và thuộc tính riêng WorkHours.

### Câu 372

Employee có thuộc tính đa trị Skill(SkillName, Level). Mô hình quan hệ phù hợp cho mô tả này là:

- A. EMPLOYEE(EmpID PK, Name, SkillName, Level)
- **B. EMPLOYEE(EmpID PK, Name); EMP_SKILL(EmpID FK→EMPLOYEE, SkillName, Level, PK(EmpID, SkillName))**
- C. EMPLOYEE(EmpID PK, Name); SKILL(SkillName PK, Level, EmpID FK)
- D. EMPLOYEE(EmpID PK, Name); EMP_SKILL(SkillName PK, EmpID FK, Level)

> **Đáp án đúng:** **B.** EMPLOYEE(EmpID PK, Name); EMP_SKILL(EmpID FK→EMPLOYEE, SkillName, Level, PK(EmpID, SkillName))
> *Căn cứ:* Thuộc tính đa trị dạng phức Skill(SkillName, Level) được tách thành bảng EMP_SKILL(EmpID FK→EMPLOYEE, SkillName, Level) với khóa chính ghép PK(EmpID, SkillName) để nhiều nhân viên có thể cùng có một kỹ năng.

### Câu 373

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên chỉ đăng ký các môn Dept='CS' (không đăng ký môn ngoài CS).

- A. $\pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE))$
- B. $\pi_{SID}(ENROLL \bowtie \sigma_{Dept<>'CS'}(COURSE)) - \pi_{SID}(ENROLL)$
- **C.** $\pi_{SID}(ENROLL) - \pi_{SID}(ENROLL \bowtie \sigma_{Dept<>'CS'}(COURSE))$
- D. $\pi_{SID}(ENROLL) \cap \pi_{SID}(ENROLL \bowtie \sigma_{Dept='CS'}(COURSE))$

> **Đáp án đúng:** **C.** $\pi_{SID}(ENROLL) - \pi_{SID}(ENROLL \bowtie \sigma_{Dept<>'CS'}(COURSE))$
> *Căn cứ:* Lấy tập SID sinh viên có đăng ký học π_{SID}(ENROLL) trừ đi tập SID sinh viên có đăng ký ít nhất một môn ngoài CS (Dept<>'CS'), còn lại đúng những sinh viên chỉ đăng ký môn CS.

### Câu 374

Let R(A,B,C,D,E,F), F = {A→B, BC→D, D→E, CE→F}. What is (AC)+? (Cho R(A,B,C,D,E,F), F = {A→B, BC→D, D→E, CE→F}. Bao đóng (AC)+ là:)

- A. {A, B, C, D, E}
- B. {A, B, C, D}
- C. {A, B, C, E}
- **D. {A, B, C, D, E, F}**

> **Đáp án đúng:** **D.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E, F}`.

### Câu 375

Given the following ERD, which mapping is correct? ( Cho lược đồ ERD. Ánh xạ đúng là: )![Sơ đồ câu 375](/quiz-assets/co-so-du-lieu/int1313-447/1765632954471_De_B.26.png)

- A. HOSPITAL(HospitalID PK, Name, PatientID FK); PATIENT(PatientID PK, Name, DiseaseID FK); DISEASE(DiseaseID PK, Name); DIAGNOSED_WITH(PatientID FK, DiseaseID FK, PK(PatientID, DiseaseID))
- B. HOSPITAL(HospitalID PK, Name); PATIENT(PatientID PK, Name, HospitalID FK→HOSPITAL NOT NULL, DiseaseID FK→DISEASE NOT NULL); DISEASE(DiseaseID PK, Name)
- **C. HOSPITAL(HospitalID PK, Name); PATIENT(PatientID PK, Name, HospitalID FK→HOSPITAL NOT NULL); DISEASE(DiseaseID PK, Name); DIAGNOSED_WITH(PatientID FK→PATIENT, DiseaseID FK→DISEASE, PK(PatientID, DiseaseID))**
- D. HOSPITAL(HospitalID PK, Name); PATIENT(PatientID PK, Name, HospitalID FK→HOSPITAL); DISEASE(DiseaseID PK, Name); DIAGNOSED_WITH(PatientID FK→PATIENT, DiseaseID FK→DISEASE, HospitalID FK→HOSPITAL, PK(PatientID, DiseaseID))

> **Đáp án đúng:** **C.** HOSPITAL(HospitalID PK, Name); PATIENT(PatientID PK, Name, HospitalID FK→HOSPITAL NOT NULL); DISEASE(DiseaseID PK, Name); DIAGNOSED_WITH(PatientID FK→PATIENT, DiseaseID FK→DISEASE, PK(PatientID, DiseaseID))
> *Căn cứ:* Quan hệ admits là 1–N từ Hospital sang Patient với tham gia toàn bộ phía Patient (nét đôi + chân chim), nên đặt HospitalID FK→HOSPITAL NOT NULL trong PATIENT. Quan hệ diagnosed_with là N–N (chân chim hai phía) nên tách thành bảng DIAGNOSED_WITH(PatientID FK, DiseaseID FK, PK(PatientID, DiseaseID)).

### Câu 376

Given STUDENT, COURSE(CID, Title, Dept), ENROLL(SID, CID, Semester, Grade). Get Names of students enrolled in course with title being 'Database'. Which expression is correct?

( Cho STUDENT, COURSE(CID, Title, Dept), ENROLL(SID, CID, Semester, Grade). Lấy Name của sinh viên đăng ký học môn có title là 'Database'. Biểu thức đúng là: )

- A. $\pi_{Name}(\sigma_{CID \in \pi_{CID}(\sigma_{Title='Database'}(COURSE))}(STUDENT \bowtie ENROLL))$
- B. $\sigma_{Name}(\pi_{Title='Database'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- C. $\sigma_{Name}(\pi_{CID \in \pi_{CID}(\sigma_{Title='Database'}(COURSE))}(STUDENT \bowtie ENROLL))$
- **D.** $\pi_{Name}(\sigma_{Title='Database'}(STUDENT \bowtie ENROLL \bowtie COURSE))$

> **Đáp án đúng:** **D.** $\pi_{Name}(\sigma_{Title='Database'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL ⋈ COURSE, lọc Title='Database' rồi chiếu Name là biểu thức đại số quan hệ thuần túy chuẩn (tránh dùng vị từ lồng ∈ bên trong σ).

### Câu 377

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn có sinh viên Major='CS' đăng ký trong Semester='2025_Spring'.

- **A.** $\pi_{CID}(\sigma_{Major='CS' \land Semester='2025\_Spring'}(STUDENT \bowtie ENROLL))$
- B. $\pi_{CID}(\sigma_{Semester='2025\_Spring'}(STUDENT)) \bowtie ENROLL$
- C. $\pi_{CID}(\sigma_{Major='CS'}(STUDENT)) \cap \pi_{CID}(\sigma_{Semester='2025\_Spring'}(ENROLL))$
- D. $\pi_{CID}(\sigma_{Major='CS'}(ENROLL))$

> **Đáp án đúng:** **A.** $\pi_{CID}(\sigma_{Major='CS' \land Semester='2025\_Spring'}(STUDENT \bowtie ENROLL))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL theo SID (ENROLL đã có sẵn CID và Semester), lọc Major='CS' ∧ Semester='2025_Spring' rồi chiếu CID.

### Câu 378

Cho R(A,B,C,D,E,F), F = {AC→D, D→E, E→B, B→F}. Bao đóng (AC)+ là:

- A. {A, C, D, E}
- B. {A, C}
- **C. {A, B, C, D, E, F}**
- D. {A, C, D, F}

> **Đáp án đúng:** **C.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, C}`, thu được `(AC)+ = {A, B, C, D, E, F}`.

### Câu 379

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 379](/quiz-assets/co-so-du-lieu/int1313-447/1766571725649_INT1313_DO_000029.drawio.png)

- A. CITIZEN(CID PK, Name, PassportNo FK NOT NULL); PASSPORT(PassportNo PK, IssueDate)
- B. CITIZEN(CID PK, Name, PassportNo FK UNIQUE); PASSPORT(PassportNo PK, IssueDate)
- C. CITIZEN(CID PK, Name); PASSPORT(PassportNo PK, IssueDate); OWNS(CID FK, PassportNo FK, IssueDate, PK(CID))
- **D. CITIZEN(CID PK, Name); PASSPORT(PassportNo PK, IssueDate, CID FK→CITIZEN NOT NULL UNIQUE)**

> **Đáp án đúng:** **D.** CITIZEN(CID PK, Name); PASSPORT(PassportNo PK, IssueDate, CID FK→CITIZEN NOT NULL UNIQUE)
> *Căn cứ:* Quan hệ owns là 1–1 với tham gia bộ phận phía Citizen (nét đơn, 0..1) và tham gia toàn bộ phía Passport (nét đôi, 1), kèm thuộc tính IssueDate. Theo quy tắc ánh xạ 1–1, đặt khóa ngoại CID FK→CITIZEN cùng ràng buộc NOT NULL UNIQUE và thuộc tính IssueDate vào bảng phía tham gia toàn bộ là PASSPORT.

### Câu 380

Cho ERD:

![Sơ đồ câu 380](/quiz-assets/co-so-du-lieu/int1313-447/1764122247498_image.png)

Mô hình quan hệ nào dưới đây tương ứng với ERD?

- **A. ANIMAL(AID PK); DOG(AID PK/FK→ANIMAL,Breed); CAT(AID PK/FK→ANIMAL,Color)**
- B. ANIMAL(AID PK, Breed, Color)
- C. DOG(AID PK,Breed); CAT(AID PK,Color)
- D. ANIMAL(AID PK); TYPE(AID,Kind,Breed,Color)

> **Đáp án đúng:** **A.** ANIMAL(AID PK); DOG(AID PK/FK→ANIMAL,Breed); CAT(AID PK/FK→ANIMAL,Color)
> *Căn cứ:* Áp dụng quy tắc ánh xạ phân cấp ISA (Option 8A): tạo bảng lớp cha ANIMAL(AID PK) và các bảng lớp con DOG(AID PK/FK→ANIMAL, Breed), CAT(AID PK/FK→ANIMAL, Color). Cách này đúng trong mọi trường hợp chuyên biệt hóa và bảo toàn tính duy nhất toàn cục của AID khi sơ đồ không ghi ràng buộc rời nhau `d`.

### Câu 381

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→E}. Phụ thuộc hàm nào suy ra được?

- A. A→E
- **B. AB→E**
- C. E→A
- D. B→E

> **Đáp án đúng:** **B.** AB→E
> *Căn cứ:* Bao đóng `(AB)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `AB→E`.

### Câu 382

Cho R(A,B,C,D,E), F = {A→B, B→A, AC→D, D→E}. Phụ thuộc hàm nào suy ra được?

- **A. BC→E**
- B. C→E
- C. A→E
- D. B→D

> **Đáp án đúng:** **A.** BC→E
> *Căn cứ:* Bao đóng `(BC)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `BC→E`.

### Câu 383

R(A,B,C,D), F={A→B, B→C, C→D, D→A}. Tập khóa ứng viên là?

- A. {A}
- B. {AB}
- C. {AD}
- **D. {A,B,C,D} (các khóa đơn)**

> **Đáp án đúng:** **D.** {A,B,C,D} (các khóa đơn)
> *Căn cứ:* Chu trình `A→B→C→D→A` giúp bao đóng của từng thuộc tính đơn `A, B, C, D` đều bằng `{A, B, C, D}`, nên tập khóa ứng viên là `{A, B, C, D}` (các khóa đơn).

### Câu 384

Trong mô hình ERD, thực thể yếu (weak entity) được xác định bởi:

- A. Có thuộc tính đa trị
- B. Chỉ có quan hệ 1–1
- **C. Không có thuộc tính khóa riêng**
- D. Có thuộc tính khóa riêng

> **Đáp án đúng:** **C.** Không có thuộc tính khóa riêng
> *Căn cứ:* Thực thể yếu (weak entity) được đặc trưng bởi việc không có thuộc tính khóa riêng đầy đủ mà chỉ có khóa bộ phận, cần kết hợp với khóa của thực thể chủ để định danh.

### Câu 385

Cho một tập thực thể mạnh STUDENT có một thuộc tính khóa ứng viên SID, và một thuộc tính Email chứa các giá trị không trùng lặp. Phát biểu nào sau đây đúng?

- **A. Email có thể là khóa ứng viên và cần ràng buộc UNIQUE.**
- B. UNIQUE và PRIMARY KEY giống hệt nhau.
- C. Email có thể UNIQUE nhưng không thể làm PK.
- D. Email UNIQUE thì không cần SID nữa.

> **Đáp án đúng:** **A.** Email có thể là khóa ứng viên và cần ràng buộc UNIQUE.
> *Căn cứ:* Vì `Email` xác định duy nhất mỗi sinh viên và không trùng lặp, nó là một khóa ứng viên (alternate key) và khi không chọn làm PK thì cần gắn ràng buộc `UNIQUE`.

### Câu 386

Student management system: each Student belongs to exactly one Department, and each Department can manage many Students. Which ER a best matches this description?

( Hệ thống quản lý sinh viên: mỗi Student thuộc đúng một Department; một Department có thể quản lý nhiều Student. Lược đồ ER nào sau đây phù hợp nhất? )

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551183461_De_A.1.c.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551197805_De_A.1.d.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551172922_De_A.1.b.png)
- **D.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1765551161215_De_A.1.a.png)

> **Đáp án đúng:** **D.** Sơ đồ biểu diễn quan hệ 1–N từ Department sang Student qua liên kết belong với nét đơn phía Department và ký hiệu chân chim phía Student.
> *Căn cứ:* Mỗi Student thuộc 1 Department và một Department quản lý nhiều Student là quan hệ 1–N từ Department sang Student, do đó ký hiệu chân chim (nhiều) đặt ở phía Student và nét đơn (một) ở phía Department.

### Câu 387

Cho ERD

![Sơ đồ câu 387](/quiz-assets/co-so-du-lieu/int1313-447/1763220916861_INT1313_S5_901186.png)

Hãy chọn lược đồ tương ứng.

- **A. VEHICLE(VID PK, Make); CAR(VID PK/FK→VEHICLE, Seats); TRUCK(VID PK/FK→VEHICLE, Capacity)**
- B. CAR(VID PK, Make, Seats); TRUCK(VID PK, Make, Capacity)
- C. VEHICLE(VID PK, Make, Seats, Capacity)
- D. VEHICLE(VID PK); VEHICLE_TYPE(VID, Type, Seats, Capacity)

> **Đáp án đúng:** **A.** VEHICLE(VID PK, Make); CAR(VID PK/FK→VEHICLE, Seats); TRUCK(VID PK/FK→VEHICLE, Capacity)
> *Căn cứ:* Sơ đồ ISA có nét đơn từ Vehicle xuống tam giác ISA (chuyên biệt hóa bán phần) nên phải giữ bảng lớp cha VEHICLE(VID PK, Make) cùng hai bảng lớp con CAR(VID PK/FK→VEHICLE, Seats) và TRUCK(VID PK/FK→VEHICLE, Capacity) theo Option 8A.

### Câu 388

F={A→B, B→C, AC→D}. Mệnh đề nào đúng?

- A. D→A
- B. B→D
- **C. A→D**
- D. C→D

> **Đáp án đúng:** **C.** A→D
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D}` chứa `D`, nên suy ra được `A→D`.

### Câu 389

Cho R(A,B,C,D,E), F = {A→B, B→C, C→D, AD→E}. Phụ thuộc hàm nào suy ra được?

- A. B→E
- **B. A→E**
- C. C→E
- D. D→E

> **Đáp án đúng:** **B.** A→E
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `A→E`.

### Câu 390

Trong mô hình ERD, thuộc tính đa trị được biểu diễn bằng:

- A. Hình elip nét đứt
- **B. Hình elip đôi**
- C. Hình chữ nhật
- D. Hình thoi

> **Đáp án đúng:** **B.** Hình elip đôi
> *Căn cứ:* Trong ký pháp Chen của ERD, thuộc tính đa trị (multivalued attribute) được biểu diễn bằng hình elip nét đôi (hình elip nét đứt là thuộc tính dẫn xuất).

### Câu 391

R(A,B,C), F={AB→C, C→B}. Tập khóa ứng viên là?

- A. {A}
- **B. {AB, AC}**
- C. {C}
- D. {A,B,C}

> **Đáp án đúng:** **B.** {AB, AC}
> *Căn cứ:* Tính bao đóng cho thấy `AB`, `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 392

Một khách sạn Hotel(HotelID) có nhiều phòng Room(RoomNo), phòng được xác định qua số phòng và khách sạn. Lược đồ nào dưới đây thể hiện quan hệ trên ?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766560853514_INT1313_DT_000002_4.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766560842931_INT1313_DT_000002_2.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766560848714_INT1313_DT_000002_3.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766560837320_INT1313_DT_000002_1.png)

> **Đáp án đúng:** **C.** Sơ đồ có Room là thực thể yếu (hình chữ nhật kép) với khóa bộ phận RoomNo gạch nét đứt, liên kết định danh belong (hình thoi kép) dạng N–1 (chân chim phía Room) với thực thể mạnh Hotel (khóa chính HotelID gạch nét liền).
> *Căn cứ:* Room được xác định bởi số phòng RoomNo và khách sạn Hotel nên Room là thực thể yếu (hình chữ nhật kép), RoomNo là khóa bộ phận gạch nét đứt và liên kết định danh belong phải là hình thoi kép.

### Câu 393

R(A,B,C), F={A→B, C→A}. Khóa ứng viên của R là?

- A. AB
- B. AC
- **C. C**
- D. A

> **Đáp án đúng:** **C.** C
> *Căn cứ:* Tính bao đóng cho thấy `C` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 394

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 394](/quiz-assets/co-so-du-lieu/int1313-447/1766567259473_INT1313_DM_000029.png)

- A. VENDOR(VID PK, Name); CONTRACT(ConID PK, Name); COUNTRY(CountryID PK); SIGNS(VID FK, ConID FK, SignDate, PK(SignDate))
- **B. VENDOR(VID PK, Name); COUNTRY(CountryID PK, Name); CONTRACT(ConID PK, Title, CountryID FK→COUNTRY NOT NULL); SIGNS(VID FK→VENDOR, ConID FK→CONTRACT, SignDate, PK(VID, ConID))**
- C. VENDOR(VID PK, Name, ConID FK, SignDate); CONTRACT(ConID PK, Title, CountryID FK); COUNTRY(CountryID PK, Name)
- D. VENDOR(VID PK, Name); CONTRACT(ConID PK, Title, CountryID FK); COUNTRY(CountryID PK, Name); SIGNS(VID FK, ConID FK, CountryID FK, SignDate, PK(VID, CountryID))

> **Đáp án đúng:** **B.** VENDOR(VID PK, Name); COUNTRY(CountryID PK, Name); CONTRACT(ConID PK, Title, CountryID FK→COUNTRY NOT NULL); SIGNS(VID FK→VENDOR, ConID FK→CONTRACT, SignDate, PK(VID, ConID))
> *Căn cứ:* Liên kết belongs_to là 1–N từ Country sang Contract với tham gia toàn bộ phía Contract (nét đôi), nên đặt CountryID FK→COUNTRY NOT NULL trong CONTRACT. Liên kết signs là N–M giữa Vendor và Contract có thuộc tính SignDate, nên tạo bảng SIGNS(VID FK, ConID FK, SignDate, PK(VID, ConID)).

### Câu 395

Nếu mọi EMP bắt buộc thuộc một DEPT, thiết kế quan hệ đúng cần gì?

- A. Cần bảng phụ EMP_DEPT.
- B. DEPTID trong DEPT phải NOT NULL.
- **C. DEPTID trong EMP phải NOT NULL và là FK.**
- D. Không thể biểu diễn trong mô hình quan hệ.

> **Đáp án đúng:** **C.** DEPTID trong EMP phải NOT NULL và là FK.
> *Căn cứ:* Mọi EMP bắt buộc thuộc một DEPT (tham gia toàn phần phía EMP trong quan hệ 1–N) được thực thi bằng cách đặt cột DEPTID trong bảng EMP là khóa ngoại (FK) và có ràng buộc NOT NULL.

### Câu 396

Cho R(A,B,C,D,E), F = {A→BC, B→D, D→E}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- **A. 2NF (nhưng không phải 3NF)**
- B. BCNF
- C. 3NF (nhưng không phải BCNF)
- D. chỉ 1NF

> **Đáp án đúng:** **A.** 2NF (nhưng không phải 3NF)
> *Căn cứ:* Khóa ứng viên duy nhất là `A` (1 thuộc tính) ⇒ tự động đạt **2NF**. Có phụ thuộc bắc cầu `B→D` và `D→E` giữa các thuộc tính không khóa ⇒ không đạt 3NF.

### Câu 397

Cho R(A,B,C,D,E), F = {AB→C, C→D, D→A}. Khóa ứng viên (khoá dự bị) của R là:

- **A. ABE**
- B. AE
- C. ADE
- D. AB

> **Đáp án đúng:** **A.** ABE
> *Căn cứ:* Tính bao đóng cho thấy `ABE`, `BCE`, `BDE` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D, E}`.

### Câu 398

F={AB→C, C→D}. $AB^+$ là?

- A. {A,B,C}
- B. {A,B}
- **C. {A,B,C,D}**
- D. {A,B,D}

> **Đáp án đúng:** **C.** {A,B,C,D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D}`.

### Câu 399

Kịch bản quản lý Dự án CNTT gồm các ràng buộc sau: Mỗi dự án có nhiều modules. Mỗi nhân viên có thể tham gia nhiều module, mỗi module có nhiều nhân viên thực hiện. Mỗi module có 1 nhân viên phụ trách. Thiết kế nào sau đây là phù hợp nhất?

- **A. ERD có 3 tập thực thể, 1 liên kết M–N, 2 liên kết 1-N**
- B. ERD có 4 tập thực thể, 2 liên kết M–N, 2 liên kết 1-N
- C. ERD có 3 tập thực thể, 2 liên kết M–N
- D. ERD có 3 tập thực thể, 2 liên kết M–N, 1 liên kết 1-N

> **Đáp án đúng:** **A.** ERD có 3 tập thực thể, 1 liên kết M–N, 2 liên kết 1-N
> *Căn cứ:* Gồm 3 tập thực thể (DuAn, Module, NhanVien) và 3 liên kết: DuAn–Module (1–N), NhanVien tham gia Module (M–N), và NhanVien phụ trách Module (1–N).

### Câu 400

Cho R(A,B,C,D,E), F = {A→B, B→C, A→C, C→D, D→E}. Phụ thuộc hàm nào dư thừa?

- A. A→B
- B. B→C
- **C. A→C**
- D. C→D

> **Đáp án đúng:** **C.** A→C
> *Căn cứ:* Khi loại `A→C` khỏi `F`, phần còn lại vẫn suy diễn được vế phải của nó (qua tính bắc cầu / phân rã), nên `A→C` là phụ thuộc hàm dư thừa.

## Phần 9 (Câu 401 – 447)

### Câu 401

F={A→B, B→C}. $BC^+$ là?

- **A. {B,C}**
- B. {C}
- C. {A,B,C}
- D. {B}

> **Đáp án đúng:** **A.** {B,C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{B, C}`, thu được `(BC)+ = {B, C}`.

### Câu 402

Cho R(A,B,C,D), F = {A→B, B→C}. Bao đóng của {A} là:

- A. {A}
- B. {A, B}
- C. {A, B, C, D}
- **D. {A, B, C}**

> **Đáp án đúng:** **D.** {A, B, C}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C}`.

### Câu 403

Let R(A,B,C,D), F = {A→B, B→C, AC→D}. What is A+? ( Cho R(A,B,C,D), F = {A→B, B→C, AC→D}. Bao đóng A+ là: )

- A. {A, D}
- B. {A, B, C}
- **C. {A, B, C, D}**
- D. {A, B}

> **Đáp án đúng:** **C.** {A, B, C, D}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D}`.

### Câu 404

Thực thể Product có thuộc tính Tag đa trị. Quan hệ nào dưới là đúng?

- A. TAG(Tag PK); PRODUCT(PID PK, Tag FK)
- B. PRODUCT(PID PK, Tags TEXT)
- C. PRODUCT(PID PK, Tag1, Tag2, Tag3)
- **D. PRODUCT(PID PK); PRODUCT_TAG(PID FK, Tag, PK(PID,Tag))**

> **Đáp án đúng:** **D.** PRODUCT(PID PK); PRODUCT_TAG(PID FK, Tag, PK(PID,Tag))
> *Căn cứ:* Thuộc tính đa trị Tag của Product được ánh xạ thành bảng phụ PRODUCT_TAG(PID FK, Tag) với khóa chính ghép PK(PID, Tag) đi kèm bảng PRODUCT(PID PK).

### Câu 405

Cho quan hệ R(A,B,C), F={A→B}. Khóa là?

- A. C
- B. B
- C. AB
- **D. AC**

> **Đáp án đúng:** **D.** AC
> *Căn cứ:* Tính bao đóng cho thấy `AC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C}`.

### Câu 406

Project có thuộc tính đa trị BudgetItem(ItemName, Cost). Mô hình quan hệ phù hợp cho mô tả trên là:

- A. PROJECT(ProjectID PK, Title); BUDGET_ITEM(ItemName PK, Cost, ProjectID FK)
- **B. PROJECT(ProjectID PK, Title); PROJECT_BUDGET(ProjectID FK→PROJECT, ItemName, Cost, PK(ProjectID, ItemName))**
- C. PROJECT(ProjectID PK, Title, ItemName, Cost)
- D. PROJECT(ProjectID PK, Title, BudgetItem TEXT)

> **Đáp án đúng:** **B.** PROJECT(ProjectID PK, Title); PROJECT_BUDGET(ProjectID FK→PROJECT, ItemName, Cost, PK(ProjectID, ItemName))
> *Căn cứ:* Thuộc tính đa trị dạng phức BudgetItem(ItemName, Cost) của Project được tách thành bảng PROJECT_BUDGET(ProjectID FK→PROJECT, ItemName, Cost) với khóa chính ghép PK(ProjectID, ItemName).

### Câu 407

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 407](/quiz-assets/co-so-du-lieu/int1313-447/1766569131807_INT1313_DT_000026.png)

- A. VEHICLE(VID PK, Model); DRIVER(DID PK, Name); ASSIGNED_TO(VID PK/FK→VEHICLE, DID FK→DRIVER, AssignedDate)
- B. VEHICLE(VID PK, Model, DID FK→DRIVER); DRIVER(DID PK, Name); ASSIGNED_TO(DID PK, AssignedDate)
- C. VEHICLE(VID PK, Model); DRIVER(DID PK, Name, VID FK→VEHICLE NOT NULL, AssignedDate)
- **D. VEHICLE(VID PK, Model, DID FK→DRIVER NOT NULL UNIQUE, AssignedDate); DRIVER(DID PK, Name)**

> **Đáp án đúng:** **D.** VEHICLE(VID PK, Model, DID FK→DRIVER NOT NULL UNIQUE, AssignedDate); DRIVER(DID PK, Name)
> *Căn cứ:* Liên kết assigned_to là 1–1 có thuộc tính AssignedDate, tham gia bộ phận phía Driver (nét đơn, 0..1) và tham gia toàn bộ phía Vehicle (nét đôi, 1). Do đó đưa khóa ngoại DID FK→DRIVER NOT NULL UNIQUE cùng thuộc tính AssignedDate vào bảng phía tham gia toàn bộ là VEHICLE.

### Câu 408

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

CLUB(ClubID, ClubName): Chứa thông tin câu lạc bộ, (giả sử ClubName là duy nhất).

MEMBER(SID, ClubID): Chứa thông tin thành viên của các câu lạc bộ. SID tham chiếu tới SID của STUDENT, ClubID tham chiếu thới ClubID của CLUB

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy CID của các môn được đăng ký bởi sinh viên là thành viên CLB 'AI'.

- A. $\pi_{CID}(\sigma_{ClubName='AI'}(ENROLL \bowtie MEMBER))$
- B. $\pi_{CID}(ENROLL) \cap \pi_{SID}(MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB))$
- C. $\pi_{CID}(\sigma_{ClubName='AI'}(CLUB))$
- **D.** $\pi_{CID}(ENROLL \bowtie (\pi_{SID}(MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB))))$

> **Đáp án đúng:** **D.** $\pi_{CID}(ENROLL \bowtie (\pi_{SID}(MEMBER \bowtie \sigma_{ClubName='AI'}(CLUB))))$
> *Căn cứ:* Tìm tập SID thành viên CLB 'AI' qua π_{SID}(MEMBER ⋈ σ_{ClubName='AI'}(CLUB)), sau đó kết nối tự nhiên với ENROLL theo SID rồi chiếu CID.

### Câu 409

Trong hệ thống quản lý sách, một Nhà xuất bản xuất bản nhiều sách; mỗi Sách được xuất bản bởi đúng 1 NXB. Lược đồ nào dưới đây thể hiện quan hệ trên?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547796484_11-D.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547790547_11-C.png)
- C. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547774382_11-B.png)
- **D.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766547755695_11-A.png)

> **Đáp án đúng:** **D.** Sơ đồ `[Publisher] — <publish> —< [Book]` (chân chim phía Book)
> *Căn cứ:* Quan hệ 1 Nhà xuất bản – nhiều Sách (1–N) được ký hiệu bằng đường nối đơn (1) ở phía `Publisher` và dấu chân chim/chạc ba (`—<`, nhiều) ở phía `Book`.

### Câu 410

ERD:

![Sơ đồ câu 410](/quiz-assets/co-so-du-lieu/int1313-447/1766677272164_image.png)

Kết quả ánh xạ lược đồ ERD nói trên là:

- A. PROJECT(ProjectID, Title, Cost, EndDate, StartDate, ItemName)
- B. PROJECT(ProjectID, Title, Cost, EndDate, StartDate, Duration, ItemName)
- **C. PROJECT(ProjectID, Title, Cost, EndDate, StartDate); PROJECT_ITEM(ProjectID, ItemName, PK(ProjectID,ItemName))**
- D. PROJECT(ProjectID, Title, Cost, EndDate, StartDate); BUDGET_ITEM(ItemName PK, ProjectID FK→PROJECT)

> **Đáp án đúng:** **C.** PROJECT(ProjectID, Title, Cost, EndDate, StartDate); PROJECT_ITEM(ProjectID, ItemName, PK(ProjectID,ItemName))
> *Căn cứ:* Thuộc tính dẫn xuất Duration (elip nét đứt) không lưu thành cột trong lược đồ quan hệ, còn thuộc tính đa trị ItemName (elip kép) được tách thành bảng riêng PROJECT_ITEM(ProjectID, ItemName) với khóa chính kết hợp PK(ProjectID, ItemName).

### Câu 411

Cho R(A,B,C,D), F = {A→B, B→C}. Giả sử R đang ở 1NF. Dạng chuẩn cao nhất của R là:

- A. 2NF (nhưng không phải 3NF)
- B. BCNF
- **C. chỉ 1NF**
- D. 3NF (nhưng không phải BCNF)

> **Đáp án đúng:** **C.** chỉ 1NF
> *Căn cứ:* Khóa ứng viên: `AD`. Có thuộc tính không khóa phụ thuộc bộ phận vào tập con của khóa (`A ⊂ AD suy ra B, C`) nên vi phạm 2NF, chỉ đạt **1NF**.

### Câu 412

F={A→B, B→C, C→D}. Mệnh đề đúng?

- A. AB↛D
- B. B→A
- **C. A→D**
- D. D→A

> **Đáp án đúng:** **C.** A→D
> *Căn cứ:* Từ `A→B→C→D`, theo tính bắc cầu suy ra `A→D`.

### Câu 413

Cho R(A,B,C,D,E), F = {A→B, B→A, AC→D, D→E}. Phụ thuộc hàm nào suy ra được?

- A. C→E
- **B. BC→E**
- C. A→E
- D. B→D

> **Đáp án đúng:** **B.** BC→E
> *Căn cứ:* Bao đóng `(BC)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `BC→E`.

### Câu 414

Let R(A,B,C,D,E), F = {AB→CD, C→E, E→B}. What is (AB)+? (Cho R(A,B,C,D,E), F = {AB→CD, C→E, E→B}. Bao đóng (AB)+ là:)

- A. {A, B, D, E}
- B. {A, B, C}
- **C. {A, B, C, D, E}**
- D. {A, B, C, D}

> **Đáp án đúng:** **C.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, B}`, thu được `(AB)+ = {A, B, C, D, E}`.

### Câu 415

Trong hệ thống quản lý thư viện, mỗi quyển sách (Book) thuộc đúng 1 thể loại; mỗi thể loại (Category) có thể có nhiều sách. Ánh xạ ER nào phù hợp nhất?

- A. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766544240309_1-B.png)
- B. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766544305931_1-D.png)
- **C.** ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766544323349_1-A.png)
- D. ![Sơ đồ lược đồ ER](/quiz-assets/co-so-du-lieu/int1313-447/1766544246351_1-C.png)

> **Đáp án đúng:** **C.** Sơ đồ biểu diễn quan hệ 1–N từ Category sang Book qua liên kết belong với nét đơn phía Category và ký hiệu chân chim phía Book.
> *Căn cứ:* Mỗi Book thuộc 1 Category và mỗi Category có nhiều Book là quan hệ 1–N từ Category sang Book, tương ứng với nét đơn phía Category và ký hiệu chân chim phía Book.

### Câu 416

Cho R(A,B,C,D,E,F), F = {F→A, A→B, B→C, CD→E}. Bao đóng F+ là:

- **A. {A, B, C, F}**
- B. {A, C, F}
- C. {F}
- D. {A, B, C, D, E, F}

> **Đáp án đúng:** **A.** {A, B, C, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{F}`, thu được `(F)+ = {A, B, C, F}`.

### Câu 417

Given R(A,B,C,D,E), F = {A→BC, C→D, D→E}. Which FD set is equivalent to F? (Cho R(A,B,C,D,E), F = {A→BC, C→D, D→E}. Tập FD nào tương đương với F?)

- A. {A→BC, C→D, E→A}
- B. {A→B, B→C, C→D, D→E}
- C. {A→BC, C→DE}
- **D. {A→B, A→C, C→D, D→E}**

> **Đáp án đúng:** **D.** {A→B, A→C, C→D, D→E}
> *Căn cứ:* Tập `{A→B, A→C, C→D, D→E}` có cùng bao đóng phụ thuộc hàm với `F` (hai tập suy diễn lẫn nhau).

### Câu 418

Một công ty triển khai các Dự án lớn, mỗi dự án được chia thành nhiều Hạng mục. Mỗi hạng mục được giao cho một chi nhánh quản lý. Nhân viên có thể tham gia nhiều hạng mục của nhiều dự án. Mỗi nhân viên thuộc một chi nhánh, mối chi nhánh có nhiều nhân viên. Các hạng mục có thể sử dụng các Tài nguyên chung của công ty. Thiết kế nào sau đây là phù hợp?

- **A. ERD có 5 tập thực thể, 3 liên kết 1–N và 1 liên kết M–N**
- B. ERD có 4 tập thực thể, 2 liên kết 1–N và 1 liên kết M–N
- C. ERD có 4 tập thực thể, 2 liên kết 1–N và 2 liên kết M–N
- D. ERD có 4 tập thực thể, 3 liên kết 1–N và 1 liên kết M–N

> **Đáp án đúng:** **A.** ERD có 5 tập thực thể, 3 liên kết 1–N và 1 liên kết M–N
> *Căn cứ:* Kịch bản mô tả **5 tập thực thể**: `Dự án`, `Hạng mục`, `Chi nhánh`, `Nhân viên`, `Tài nguyên`; **3 liên kết 1–N**: `Dự án – Hạng mục`, `Chi nhánh – Hạng mục`, `Chi nhánh – Nhân viên`; cùng liên kết **M–N** `Nhân viên – Hạng mục`. Phương án A là lựa chọn duy nhất có đủ 5 tập thực thể và 3 liên kết 1–N. (*Lưu ý đề ngân hàng:* mối quan hệ *Hạng mục – Tài nguyên chung* nếu tính thêm cũng là M–N nhưng cả 4 phương án đều không có `5 thực thể, 3 (1–N), 2 (M–N)`*).

### Câu 419

F={A→B, B→C, CD→E}. $AD^+$ là?

- A. {A,C,D,E}
- B. {A,B,D}
- **C. {A,B,C,D,E}**
- D. {A,B,C,D}

> **Đáp án đúng:** **C.** {A,B,C,D,E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A, D}`, thu được `(AD)+ = {A, B, C, D, E}`.

### Câu 420

Kịch bản về quản lý giảng dạy tại một trường đại học với các ràng buộc sau: Mỗi giảng viên có thể dạy nhiều môn, mỗi môn có thể do nhiều giảng viên giảng dạy. Một giảng viên dạy một môn nhiều lần trong nhiều học kỳ. Thiết kế nào sau đây là phù hợp nhất?

- A. ERD có 3 tập thực thể, 1 liên kết 1–N, 1 liên kết M–N
- B. ERD có 2 tập thực thể, 1 liên kết 1–N
- C. ERD có 2 tập thực thể, 1 liên kết M–N
- **D. ERD có 3 tập thực thể, 2 liên kết 1–N**

> **Đáp án đúng:** **D.** ERD có 3 tập thực thể, 2 liên kết 1–N
> *Căn cứ:* Do một giảng viên có thể dạy cùng một môn nhiều lần qua nhiều học kỳ, liên kết M–N nhị phân không đủ phân biệt các lần dạy; cần tách thành tập thực thể thứ 3 (như LopHocPhan/PhanCongGiangDay) nối với GiangVien và MonHoc bằng 2 liên kết 1–N.

### Câu 421

Let R(A,B,C,D,E), F = {BD→A, A→C, C→E, E→B}. What is (BD)+? (Cho R(A,B,C,D,E), F = {BD→A, A→C, C→E, E→B}. Bao đóng (BD)+ là:)

- A. {A, B, C, D}
- B. {B, D}
- **C. {A, B, C, D, E}**
- D. {A, B, D}

> **Đáp án đúng:** **C.** {A, B, C, D, E}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{B, D}`, thu được `(BD)+ = {A, B, C, D, E}`.

### Câu 422

Cho R(A,B,C,D,E), F = {AB→CD, C→E}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. BCNF
- B. chỉ 1NF
- **C. 2NF (nhưng không phải 3NF)**
- D. 3NF

> **Đáp án đúng:** **C.** 2NF (nhưng không phải 3NF)
> *Căn cứ:* Khóa ứng viên duy nhất là `AB`. Cả `C, D` đều phụ thuộc đầy đủ vào `AB` (không phụ thuộc riêng `A` hay `B`) ⇒ đạt **2NF**; nhưng `C→E` là phụ thuộc bắc cầu của thuộc tính không khóa ⇒ không đạt 3NF.

### Câu 423

Cho quan hệ R(A,B,C,D), F={A→B, B→C}. Khóa là?

- A. AB
- B. AC
- C. A
- **D. AD**

> **Đáp án đúng:** **D.** AD
> *Căn cứ:* Tính bao đóng cho thấy `AD` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 424

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy (SID, Name) của sinh viên đăng ký môn có Credits ≥ 4 trong học kỳ '2025_Fall'. Biểu thức đúng là:

- A. $\pi_{SID,Name}(\sigma_{GPA \ge 4 \land Semester='2025\_Fall'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- B. $\sigma_{Credits \ge 4 \land Semester='2025\_Fall'}(\pi_{SID,Name}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- C. $\pi_{SID,Name}(\sigma_{Credits \ge 4}(STUDENT) \bowtie \sigma_{Semester='2025\_Fall'}(ENROLL))$
- **D.** $\pi_{SID,Name}(\sigma_{Credits \ge 4 \land Semester='2025\_Fall'}(STUDENT \bowtie ENROLL \bowtie COURSE))$

> **Đáp án đúng:** **D.** $\pi_{SID,Name}(\sigma_{Credits \ge 4 \land Semester='2025\_Fall'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Kết nối tự nhiên STUDENT ⋈ ENROLL ⋈ COURSE, lọc Credits ≥ 4 ∧ Semester='2025_Fall' trước rồi chiếu (SID, Name).

### Câu 425

Cho một kịch bản quản lý Sinh viên tham gia Câu lạc bộ. Mỗi sinh viên có thể tham gia nhiều Câu lạc bộ, mỗi Câu lạc bộ có nhiều Sinh viên tham gia. Thiết kế nào sau đây đúng?

- A. ERD có 2 tập thực thể, 1 liên kết 1–N
- B. ERD có 2 tập thực thể, 1 liên kết N–1
- **C. ERD có 2 tập thực thể, 1 liên kết M–N**
- D. ERD có 3 tập thực thể, 2 liên kết

> **Đáp án đúng:** **C.** ERD có 2 tập thực thể, 1 liên kết M–N
> *Căn cứ:* Một sinh viên có thể tham gia nhiều câu lạc bộ và một câu lạc bộ có nhiều sinh viên ⇒ ERD gồm **2 tập thực thể** (Sinh viên, Câu lạc bộ) nối bởi **1 liên kết M–N**.

### Câu 426

R(A,B,C,D), F={A↔B (A→B,B→A), C→D}. Khóa ứng viên là?

- A. {C}
- B. {A}
- C. {AB}
- **D. {AC, BC}**

> **Đáp án đúng:** **D.** {AC, BC}
> *Căn cứ:* Tính bao đóng cho thấy `AC`, `BC` là khóa ứng viên tối tiểu duy nhất thỏa mãn bao đóng bằng `{A, B, C, D}`.

### Câu 427

Which statement correctly describes the condition for BCNF? ( Phát biểu nào sau đây mô tả đúng điều kiện của chuẩn BCNF? )

- **A. Với mọi FD không tầm thường X→Y, X phải là siêu khóa.**
- B. Mọi thuộc tính không khóa đều phụ thuộc bắc cầu vào khóa chính.
- C. Không tồn tại bất kỳ phụ thuộc hàm nào trong quan hệ.
- D. Với mọi FD X→Y, X phải là khóa chính.

> **Đáp án đúng:** **A.** Với mọi FD không tầm thường X→Y, X phải là siêu khóa.
> *Căn cứ:* Định nghĩa chuẩn BCNF: quan hệ ở BCNF khi và chỉ khi với mọi phụ thuộc hàm không tầm thường `X→Y`, vế trái `X` phải là siêu khóa.

### Câu 428

Cho R(A,B,C,D,E), F = {A→BC, CD→E}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:

- A. BCNF
- **B. chỉ 1NF**
- C. 2NF
- D. 3NF

> **Đáp án đúng:** **B.** chỉ 1NF
> *Căn cứ:* Khóa ứng viên duy nhất là `AD`. Các thuộc tính không khóa `B, C` phụ thuộc bộ phận vào tập con `A ⊂ AD` (`A→BC`), nên vi phạm 2NF và chỉ đạt **1NF**.

### Câu 429

Cho R(StudentID, CourseID, Instructor, InstructorOffice) với FD: (StudentID,CourseID)→Instructor và Instructor→InstructorOffice. Phân rã BCNF (lossless) đúng là:

- A. {R1(StudentID, CourseID, InstructorOffice), R2(Instructor, InstructorOffice)}
- B. {R1(StudentID, CourseID), R2(Instructor, InstructorOffice)}
- **C. {R1(Instructor, InstructorOffice), R2(StudentID, CourseID, Instructor)}**
- D. {R1(StudentID, Instructor), R2(CourseID, InstructorOffice)}

> **Đáp án đúng:** **C.** {R1(Instructor, InstructorOffice), R2(StudentID, CourseID, Instructor)}
> *Căn cứ:* Với `F = {(StudentID, CourseID) → Instructor, Instructor → InstructorOffice}`, `Instructor → InstructorOffice` vi phạm 3NF/BCNF. Tách `R1(Instructor, InstructorOffice)` và giữ `R2(StudentID, CourseID, Instructor)` vừa đạt BCNF vừa lossless qua `Instructor`.

### Câu 430

Khi ánh xạ mối quan hệ N–N có thuộc tính mô tả (như Quantity), lựa chọn đúng là?

- A. Gộp thuộc tính mô tả vào một trong hai bảng thực thể
- B. Tạo cột lặp (repeating groups) trong một bảng
- **C. Tạo bảng quan hệ trung gian với khóa là (FK1, FK2) và thêm các thuộc tính mô tả**
- D. Dùng một khóa ngoại chuỗi để tham chiếu cả hai bảng

> **Đáp án đúng:** **C.** Tạo bảng quan hệ trung gian với khóa là (FK1, FK2) và thêm các thuộc tính mô tả
> *Căn cứ:* Quan hệ N–N có thuộc tính mô tả được ánh xạ bằng cách tạo bảng quan hệ trung gian chứa khóa ngoại của hai bảng thực thể làm khóa chính ghép (FK1, FK2) và bổ sung các thuộc tính mô tả vào bảng này.

### Câu 431

Cho R(A,B,C,D,E), F = {A→BC, B→D, CD→E}. Phụ thuộc hàm không tầm thường nào suy ra được?

- A. B→E
- **B. A→E**
- C. D→E
- D. E→A

> **Đáp án đúng:** **B.** A→E
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D, E}` chứa `E`, nên suy ra được `A→E`.

### Câu 432

Cho lược đồ ERD:

![Sơ đồ câu 432](/quiz-assets/co-so-du-lieu/int1313-447/1764123861174_image.png)

Quan hệ nào dưới đây thể hiện lược đồ trên ?

- A. PRESC(DoctorID,PatientID,PK(DoctorID,PatientID)); MED(MedID PK)
- B. DOCTOR_PATIENT(DoctorID,PatientID,PK(DoctorID,PatientID)); PRESC(MedID,Dose,Date)
- **C. PRESC(DoctorID FK, PatientID FK, MedID FK, Dose, Date, PK(DoctorID,PatientID,MedID,Date))**
- D. MED(MedID PK, Dose, Date)

> **Đáp án đúng:** **C.** PRESC(DoctorID FK, PatientID FK, MedID FK, Dose, Date, PK(DoctorID,PatientID,MedID,Date))
> *Căn cứ:* Liên kết ba ngôi (ternary) prescribes nối Doctor, Patient, Medication với thuộc tính Dose, Date được ánh xạ thành một bảng quan hệ PRESC chứa cả ba khóa ngoại (DoctorID FK, PatientID FK, MedID FK), các thuộc tính mô tả Dose, Date và khóa chính kết hợp PK(DoctorID, PatientID, MedID, Date).

### Câu 433

Product có thuộc tính đa trị Tag. Cách ánh xạ đúng là:

- **A. PRODUCT(PID PK,…); PRODUCT_TAG(PID FK, Tag, PK(PID,Tag))**
- B. PRODUCT(PID PK, Tags TEXT)
- C. PRODUCT(PID PK, Tag1, Tag2, Tag3)
- D. PRODUCT(PID PK); TAG(Tag PK); không cần bảng trung gian

> **Đáp án đúng:** **A.** PRODUCT(PID PK,…); PRODUCT_TAG(PID FK, Tag, PK(PID,Tag))
> *Căn cứ:* Thuộc tính đa trị Tag của thực thể Product được tách sang bảng phụ PRODUCT_TAG(PID FK, Tag) có khóa chính ghép PK(PID, Tag).

### Câu 434

Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.

![Sơ đồ câu 434](/quiz-assets/co-so-du-lieu/int1313-447/1766567712486_INT1313_DH_000026.png)

- A. STUDENT(SID PK, Name, Major); COURSE(CID PK, Title); ENROLL(SID FK, CID FK, Semester, Grade); EMAIL(Email PK, SID FK)
- B. STUDENT(SID PK, Name, Major); COURSE(CID PK, Title); ENROLL(SID FK, CID FK, Semester, Grade, PK(Semester))
- **C. STUDENT(SID PK, Name, Major); STUDENT_EMAIL(SID FK→STUDENT, Email, PK(SID, Email)); COURSE(CID PK, Title); ENROLL(SID FK→STUDENT, CID FK→COURSE, Semester, Grade, PK(SID, CID, Semester))**
- D. STUDENT(SID PK, Name, Major, Emails TEXT); COURSE(CID PK, Title); ENROLL(SID FK, CID FK, Semester, Grade, PK(SID, CID))

> **Đáp án đúng:** **C.** STUDENT(SID PK, Name, Major); STUDENT_EMAIL(SID FK→STUDENT, Email, PK(SID, Email)); COURSE(CID PK, Title); ENROLL(SID FK→STUDENT, CID FK→COURSE, Semester, Grade, PK(SID, CID, Semester))
> *Căn cứ:* Thuộc tính đa trị Email (elip kép) của Student tách thành bảng STUDENT_EMAIL(SID FK→STUDENT, Email, PK(SID, Email)). Liên kết N–M enroll có thuộc tính Semester, Grade ánh xạ thành bảng ENROLL(SID FK→STUDENT, CID FK→COURSE, Semester, Grade, PK(SID, CID, Semester)).

### Câu 435

Cho R(A,B,C,D,E), F = {AC→D, A→D, D→E}. Thuộc tính nào thừa ở vế trái của AC→D?

- A. A
- **B. C**
- C. E
- D. Không có thuộc tính thừa

> **Đáp án đúng:** **B.** C
> *Căn cứ:* Sau khi bỏ thuộc tính `C` ở vế trái, tập còn lại vẫn đủ để suy ra vế phải qua các phụ thuộc khác trong `F`, nên `C` là thuộc tính thừa.

### Câu 436

Which statement about weak entities in ER diagrams is incorrect?

(Phát biểu nào sau đây không đúng về thực thể yếu (weak entity) trong ERD?)

- **A. Weak entity có khóa chính riêng biệt hoàn toàn độc lập, không cần kết hợp với khóa của thực thể chủ nào.**
- B. Weak entity sử dụng khóa bộ phận (partial key) kết hợp với khóa ngoại từ thực thể chủ để tạo khóa chính.
- C. Weak entity luôn có quan hệ identifying relationship với thực thể chủ, thường được biểu diễn bằng đường kép trong ERD.
- D. Weak entity phụ thuộc vào thực thể chủ (owner entity) để xác định duy nhất các instance của nó trong hệ thống.

> **Đáp án đúng:** **A.** Weak entity có khóa chính riêng biệt hoàn toàn độc lập, không cần kết hợp với khóa của thực thể chủ nào.
> *Căn cứ:* Phát biểu A không đúng vì thực thể yếu không có khóa chính riêng hoàn toàn độc lập mà phải kết hợp khóa bộ phận (partial key) với khóa ngoại của thực thể chủ.

### Câu 437

Cho R(A,B,C,D,E,F), F = {A→BC, C→D, E→F}. Phụ thuộc hàm nào suy ra được?

- **A. A→D**
- B. A→F
- C. D→A
- D. C→B

> **Đáp án đúng:** **A.** A→D
> *Căn cứ:* Bao đóng `(A)+ = {A, B, C, D}` chứa `D`, nên suy ra được `A→D`.

### Câu 438

Cho R(A,B,C,D,E,F), F = {A→BC, C→D, BD→E, E→F}. Bao đóng A+ là:

- **A. {A, B, C, D, E, F}**
- B. {A, B, C, D}
- C. {A, B, C, D, F}
- D. {A, B, C, D, E}

> **Đáp án đúng:** **A.** {A, B, C, D, E, F}
> *Căn cứ:* Áp dụng lặp các phụ thuộc hàm trong `F` bắt đầu từ `{A}`, thu được `(A)+ = {A, B, C, D, E, F}`.

### Câu 439

Tính chất kết hợp của natural join đúng là:

- A. Không có tính kết hợp
- B. (R × S) ⋈ T = R × (S ⋈ T)
- **C. (R ⋈ S) ⋈ T = R ⋈ (S ⋈ T)**
- D. (R ⋈ S) × T = R ⋈ (S × T)

> **Đáp án đúng:** **C.** (R ⋈ S) ⋈ T = R ⋈ (S ⋈ T)
> *Căn cứ:* Phép kết nối tự nhiên (natural join) có tính kết hợp: (R ⋈ S) ⋈ T = R ⋈ (S ⋈ T).

### Câu 440

R(A,B,C), F={AB→C, C→A}. Dạng chuẩn cao nhất của R là?

- A. 2NF nhưng không 3NF
- B. BCNF
- C. 1NF
- **D. 3NF nhưng không BCNF**

> **Đáp án đúng:** **D.** 3NF nhưng không BCNF
> *Căn cứ:* Khóa ứng viên: `AB, BC`. Mọi phụ thuộc hàm đều thỏa điều kiện 3NF, nhưng `C→A` có vế trái không phải siêu khóa nên vi phạm **BCNF**.

### Câu 441

Cho lược đồ ERD:

![Sơ đồ câu 441](/quiz-assets/co-so-du-lieu/int1313-447/1764123394545_image.png)

Quan hệ nào dưới đây thể hiện lược đồ trên ?

- A. CAR(VID PK, Seats); TRUCK(VID PK, Capacity)
- B. VEHICLE(VID PK, Seats, Capacity)
- **C. VEHICLE(VID PK); CAR(VID PK/FK→VEHICLE, Seats); TRUCK(VID PK/FK→VEHICLE, Capacity)**
- D. VEHICLE(VID PK); VEHICLE_TYPE(VID, Type, Seats, Capacity)

> **Đáp án đúng:** **C.** VEHICLE(VID PK); CAR(VID PK/FK→VEHICLE, Seats); TRUCK(VID PK/FK→VEHICLE, Capacity)
> *Căn cứ:* Sơ đồ ISA có nét đơn từ Vehicle tới tam giác isa (chuyên biệt hóa bán phần) nên ánh xạ theo Option 8A gồm bảng lớp cha VEHICLE(VID PK) và hai bảng lớp con CAR(VID PK/FK→VEHICLE, Seats), TRUCK(VID PK/FK→VEHICLE, Capacity).

### Câu 442

Author has a multivalued attribute Education (composite: Degree, University, Year). Author writes Book (N-N relationship), the relationship has a multivalued attribute Contribution (Role, Percentage). The correct mapping to the relational model is: ( Author có thuộc tính đa trị Education (composite: Degree, University, Year). Author viết Book (N-N), quan hệ có thuộc tính đa trị Contribution (Role, Percentage). Ánh xạ đúng sang mô hình quan hệ là: )

- A. AUTHOR(AuthorID PK, Name) AUTHOR_EDUCATION(AuthorID FK, Degree, University, Year, PK(AuthorID, Degree, University)) BOOK(BookID PK, Title) WRITES(AuthorID FK, BookID FK, Role, Percentage, PK(AuthorID, BookID, Role), FK(AuthorID,BookID) forms composite)
- **B. AUTHOR(AuthorID PK, Name) AUTHOR_EDUCATION(AuthorID FK, Degree, University, Year, PK(AuthorID, Degree, University)) BOOK(BookID PK, Title) WRITES(AuthorID FK, BookID FK, PK(AuthorID, BookID)) CONTRIBUTION(AuthorID FK, BookID FK, Role, Percentage, PK(AuthorID, BookID, Role))**
- C. AUTHOR(AuthorID PK, Name) EDUCATION(Degree, University, Year, AuthorID FK, PK(Degree, University, Year)) BOOK(BookID PK, Title) WRITES(AuthorID FK, BookID FK, PK(AuthorID, BookID)) CONTRIBUTION(Role, Percentage, AuthorID FK, BookID FK, PK(Role))
- D. AUTHOR(AuthorID PK, Name, Education TEXT) BOOK(BookID PK, Title) WRITES(AuthorID FK, BookID FK, Contributions TEXT, PK(AuthorID, BookID))

> **Đáp án đúng:** **B.** AUTHOR(AuthorID PK, Name) AUTHOR_EDUCATION(AuthorID FK, Degree, University, Year, PK(AuthorID, Degree, University)) BOOK(BookID PK, Title) WRITES(AuthorID FK, BookID FK, PK(AuthorID, BookID)) CONTRIBUTION(AuthorID FK, BookID FK, Role, Percentage, PK(AuthorID, BookID, Role))
> *Căn cứ:* Ánh xạ chuẩn tạo bảng AUTHOR và bảng phụ AUTHOR_EDUCATION cho thuộc tính đa trị phức hợp Education, bảng BOOK, bảng quan hệ N–N WRITES(AuthorID, BookID), và tách bảng riêng CONTRIBUTION cho thuộc tính đa trị Contribution của quan hệ WRITES.

### Câu 443

R(A,B,C,D,E), F={A→BC, B→D, CD→E}. FD không tầm thường suy ra được?

- A. D→E
- B. B→E
- **C. A→E**
- D. E→A

> **Đáp án đúng:** **C.** A→E
> *Căn cứ:* Tính `A+`: `A → BC`, `B → D`, kết hợp `C, D` cho `CD → E` nên `A+ = {A, B, C, D, E}`, suy ra được `A → E`. (`D→E` không suy ra được vì `D+ = {D}`; `B→E` và `E→A` cũng sai).

### Câu 444

Cho R(A,B,C,D,E), F = {CD→E, E→A, A→B}. Khóa ứng viên ( khoá dự bị) của R là:

- **A. CD**
- B. CE
- C. AD
- D. BD

> **Đáp án đúng:** **A.** CD
> *Căn cứ:* `C` và `D` không xuất hiện ở vế phải nào nên chắc chắn thuộc mọi khóa; kiểm tra `(CD)+ = {C, D, E, A, B}` bằng tất cả thuộc tính của `R`, suy ra khóa ứng viên duy nhất là `CD`.

### Câu 445

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Giả sử Name có thể trùng nhau (không phải khóa). Lấy Name của sinh viên Major<>'CS' nhưng đã đăng ký ít nhất một môn Dept='CS'.

- **A.** $\pi_{Name}(\sigma_{Major<>'CS' \land Dept='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- B. $\pi_{Name}(\sigma_{Dept='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE)) - \pi_{Name}(\sigma_{Major='CS'}(STUDENT))$
- C. $\pi_{Name}(\sigma_{Major='CS' \land Dept='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
- D. $\pi_{Name}(\sigma_{Major<>'CS'}(STUDENT)) - \pi_{Name}(\sigma_{Dept='CS'}(COURSE \bowtie ENROLL))$

> **Đáp án đúng:** **A.** $\pi_{Name}(\sigma_{Major<>'CS' \land Dept='CS'}(STUDENT \bowtie ENROLL \bowtie COURSE))$
> *Căn cứ:* Vì `Name` có thể trùng nhau nên nếu chiếu `Name` rồi mới lấy hiệu tập hợp (như B, D) sẽ loại nhầm sinh viên trùng tên có `Major='CS'`. Phải kết nối `STUDENT ⋈ ENROLL ⋈ COURSE`, chọn `σ_{Major<>'CS' ∧ Dept='CS'}` trước rồi mới chiếu `π_{Name}`.

### Câu 446

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên đã đăng ký ít nhất 2 môn khác nhau trong Semester='2025_Fall'.

- A. $\pi_{SID}(\sigma_{Semester='2025\_Fall'}(ENROLL))$
- **B.** $\pi_{E1.SID}( \rho_{E1}(\sigma_{Semester='2025\_Fall'}(ENROLL)) \bowtie _{E1.SID=E2.SID \land E1.CID \neq E2.CID} \rho_{E2}(\sigma_{Semester='2025\_Fall'}(ENROLL)) )$
- C. $\pi_{CID}( \rho_{E1}(\sigma_{Semester='2025\_Fall'}(ENROLL)) \bowtie _{E1.SID=E2.SID} \rho_{E2}(\sigma_{Semester='202\_Fall'}(ENROLL)) )$
- D. $\pi_{SID}( \rho_{E1}(\sigma_{Semester='2025\_Fall'}(ENROLL)) \bowtie _{E1.CID=E2.CID} \rho_{E2}(\sigma_{Semester='2025\_Fall'}(ENROLL)) )$

> **Đáp án đúng:** **B.** $\pi_{E1.SID}( \rho_{E1}(\sigma_{Semester='2025\_Fall'}(ENROLL)) \bowtie _{E1.SID=E2.SID \land E1.CID \neq E2.CID} \rho_{E2}(\sigma_{Semester='2025\_Fall'}(ENROLL)) )$
> *Căn cứ:* Tự kết nối (self-join) hai bản sao `E1` và `E2` của tập đăng ký học kỳ `'2025_Fall'` trên cùng sinh viên (`E1.SID = E2.SID`) nhưng khác mã môn học (`E1.CID ≠ E2.CID`), rồi chiếu lấy `E1.SID` sẽ thu được các sinh viên đăng ký ít nhất 2 môn khác nhau trong `'2025_Fall'`.

### Câu 447

STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.

INSTRUCTOR(IID, IName, Dept): Chứa thông tin giảng viên

COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.

TEACH(IID, CID, Semester): Chứa thông tin giảng viện dạy môn nào, IID tham chiếu tới IID của INSTRUCTOR, CID tham chiếu tới CID của COURSE.

ADVISE(SID, IID): Chứa thông tin cố vấn học tập, SID tham chiếu tới SID của STUDENTS, IID tham chiếu tới IID của INSTRUCTOR. Lấy IName của giảng viên dạy ít nhất một môn Dept='CS' trong '2025_Fall' và cố vấn ít nhất một sinh viên Major='CS'.

- **A.** $\pi_{IName}(INSTRUCTOR \bowtie ( \pi_{IID}(\sigma_{Dept='CS' \land Semester='2025\_Fall'}(TEACH \bowtie COURSE)) \cap \pi_{IID}(ADVISE \bowtie \sigma_{Major='CS'}(STUDENT)) ))$
- B. $\pi_{IName}(\sigma_{Dept='CS' \land Semester='2025\_Fall' \land Major='CS'}(INSTRUCTOR \bowtie TEACH \bowtie COURSE \bowtie ADVISE \bowtie STUDENT))$
- C. $\pi_{IName}(INSTRUCTOR) - \pi_{IName}(\pi_{IID}(\sigma_{Dept='CS' \land Semester='2025\_Fall'}(TEACH \bowtie COURSE)))$
- D. $\pi_{IName}(INSTRUCTOR \bowtie ( \pi_{IID}(\sigma_{Dept='CS'}(TEACH \bowtie COURSE)) \cup \pi_{IID}(ADVISE \bowtie \sigma_{Major='CS'}(STUDENT)) ))$

> **Đáp án đúng:** **A.** $\pi_{IName}(INSTRUCTOR \bowtie ( \pi_{IID}(\sigma_{Dept='CS' \land Semester='2025\_Fall'}(TEACH \bowtie COURSE)) \cap \pi_{IID}(ADVISE \bowtie \sigma_{Major='CS'}(STUDENT)) ))$
> *Căn cứ:* Lấy giao (`∩`) giữa tập mã giảng viên `IID` dạy ít nhất một môn thuộc `Dept='CS'` trong học kỳ `'2025_Fall'` và tập `IID` cố vấn ít nhất một sinh viên `Major='CS'`, sau đó kết nối với `INSTRUCTOR` (theo `IID`) và chiếu lấy `IName`. Phương án B bị sai vì kết nối tự nhiên giữa `INSTRUCTOR` và `COURSE` làm ép buộc thêm điều kiện `INSTRUCTOR.Dept = COURSE.Dept`.
