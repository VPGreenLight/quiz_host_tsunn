# Chương 4: Bảo trì, khắc phục lỗi và giám sát hoạt động của Windows (18 câu)

## Chương 4: Bảo trì, khắc phục lỗi và giám sát hoạt động của Windows

### Câu 1

Để hệ thống Windows Server vận hành được an toàn người quản trị nên

- A. Thường xuyên cài đặt các gói dịch vụ (Service pack)
- **B. Thường xuyên kiểm tra thông tin về các bản vá lỗi và cài đặt**
- C. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thường xuyên kiểm tra thông tin về các bản vá lỗi và cài đặt
> *Căn cứ:* Các lỗ hổng bảo mật mới liên tục được phát hiện nên quản trị viên cần thường xuyên theo dõi thông tin bản vá bảo mật (Security Updates/Hotfixes), kiểm thử và cài đặt kịp thời thay vì chỉ đợi các gói Service Pack định kỳ dài hạn.

### Câu 2

Sao lưu (Back-up) là phần mềm cho phép tạo bản sao dữ liệu của hệ thống

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Công cụ sao lưu (`Back-up`) tạo các bản sao dự phòng của dữ liệu, cấu hình hoặc trạng thái hệ thống nhằm phục vụ khôi phục khi xảy ra sự cố mất mát hoặc hư hỏng dữ liệu.

### Câu 3

Phương pháp sao lưu cho phép khôi phục hệ thống tức thì là

- **A. Phương pháp trực tuyến**
- B. Phương pháp phòng thảm họa
- C. Phương pháp tăng dần
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Phương pháp trực tuyến
> *Căn cứ:* Phương pháp sao lưu trực tuyến (sao lưu nóng hoặc đồng bộ thời gian thực trên hệ thống dự phòng) cho phép truy cập và khôi phục dữ liệu/hệ thống gần như tức thì khi sự cố xảy ra.

### Câu 4

Phương pháp sao lưu nào cần nhiều dung lượng lưu trữ hơn cả

- **A. Toàn bộ**
- B. Tăng dần
- C. Khác biệt

> **Đáp án đúng:** **A.** Toàn bộ
> *Căn cứ:* Sao lưu toàn bộ (`Full Backup`) sao chép lại toàn bộ dữ liệu được chọn trong mỗi lần thực hiện, do đó tiêu tốn nhiều dung lượng lưu trữ nhất so với sao lưu tăng dần (`Incremental`) và khác biệt (`Differential`).

### Câu 5

Để kích hoạt chức năng audit trên Windows Server nhằm theo dõi các hoạt động bảo mật cần sử dụng:

- A. Server Administrative Tool
- B. Domain Policy
- **C. Group Policy**
- D. Local Security Policy

> **Đáp án đúng:** **C.** Group Policy
> *Căn cứ:* Trong môi trường Windows Server (đặc biệt trên miền Active Directory), chính sách kiểm toán bảo mật (`Audit Policy` / `Advanced Audit Policy Configuration`) được kích hoạt và triển khai tập trung thông qua `Group Policy`.

### Câu 6

Trong Windows Server chương trình cập nhật phần mềm Windows Update cho phép người quản trị

- A. Cài đặt các bản phần mềm sửa lỗi theo yêu cầu
- B. Cài đặt phần mềm mới nhất
- C. Loại bỏ phần mềm độc hại
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* `Windows Update` trên Windows Server cung cấp các bản vá sửa lỗi/bảo mật, cập nhật phần mềm mới của Microsoft và công cụ loại bỏ phần mềm độc hại (`Malicious Software Removal Tool`).

### Câu 7

Việc thực hiện sao lưu (back-up) toàn bộ một lần thích hợp cho

- **A. Chương trình**
- B. Dữ liệu
- C. Cơ sở dữ liệu

> **Đáp án đúng:** **A.** Chương trình
> *Căn cứ:* Các tệp chương trình/ứng dụng sau khi cài đặt ít thay đổi theo thời gian nên chỉ cần sao lưu toàn bộ một lần (hoặc mỗi khi nâng cấp); trái lại dữ liệu và cơ sở dữ liệu thay đổi liên tục nên cần sao lưu định kỳ.

### Câu 8

Trong Windows chương trình cho phép theo dõi tình trạng sử dụng tài nguyên của các chương trình và người dùng

- A. `taskmanager.exe`
- B. `ps.exe`
- **C. `taskmgr.exe`**
- D. `tasklist.exe`

> **Đáp án đúng:** **C.** `taskmgr.exe`
> *Căn cứ:* `taskmgr.exe` là tệp thực thi của Windows Task Manager, dùng để theo dõi hiệu năng, tiến trình, dịch vụ và mức sử dụng tài nguyên của người dùng.

### Câu 9

Chức năng Event Viewer trong HĐH Windows, loại sự kiện nào thường được ghi lại trong log "Security" để giúp quản trị viên theo dõi các hành vi đáng ngờ?

- **A. Đăng nhập thành công, không thành công**
- B. Sự kiện khởi động lại máy
- C. Gỡ và cài đặt phần mềm
- D. Người dùng thay đổi mật khẩu

> **Đáp án đúng:** **A.** Đăng nhập thành công, không thành công
> *Căn cứ:* Nhật ký Security trong Event Viewer ghi lại các sự kiện kiểm toán bảo mật (audit events), điển hình nhất là các lần đăng nhập thành công và thất bại (Logon Success/Failure).

### Câu 10

Phần mềm cho phép theo dõi việc sử dụng hệ thống về phần cứng và phần mềm

- A. Task Manager
- **B. Performance Monitor**
- C. Resource Monitor
- D. Computer Manager

> **Đáp án đúng:** **B.** Performance Monitor
> *Căn cứ:* `Performance Monitor` (`perfmon.exe`) trên Windows cho phép theo dõi chi tiết, ghi nhận nhật ký và phân tích các bộ đếm hiệu năng (`Performance Counters`) của cả phần cứng lẫn phần mềm/dịch vụ theo thời gian thực hoặc định kỳ.

### Câu 11

Băng từ có dung lượng lưu trữ lớn nên phù hợp với phương pháp sao lưu trực tuyến

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Băng từ (`Magnetic Tape`) có dung lượng lớn nhưng truy xuất tuần tự với độ trễ cao và thường lưu trữ ngoại tuyến (`offline`), nên phù hợp cho lưu trữ dài hạn (`archiving`) chứ không phù hợp cho sao lưu trực tuyến cần khôi phục tức thì.

### Câu 12

Trong Windows Server để kích hoạt cơ chế kiểm toán sử dụng

- A. Server Administrative Tool
- B. Active Directory Administrative
- **C. Group Policy**
- D. Domain Policy

> **Đáp án đúng:** **C.** Group Policy
> *Căn cứ:* Cơ chế kiểm toán (`Auditing`) trong Windows Server được bật và cấu hình tập trung bằng `Group Policy` (trong nhánh `Security Settings` -> `Local Policies` / `Advanced Audit Policy Configuration`).

### Câu 13

Tường lửa không thể chống lại...

- A. Tấn công từ mạng Internet
- B. Tấn công giả mạo địa chỉ
- **C. Các hiểm họa từ bên trong**
- D. Các hiểm họa từ bên ngoài

> **Đáp án đúng:** **C.** Các hiểm họa từ bên trong
> *Căn cứ:* Tường lửa (Firewall) kiểm soát lưu lượng đi qua ranh giới giữa mạng nội bộ và mạng bên ngoài, nên không thể ngăn chặn các mối đe dọa xuất phát trực tiếp từ bên trong mạng nội bộ.

### Câu 14

Bước quan trọng đầu tiên trong việc phát hiện và khắc phục sự cố trong Windows Server là

- **A. Xác định các thông báo và ghi lại các triệu chứng**
- B. Đánh giá và tìm hiểu các thay đổi cấu hình của hệ thống
- C. Chạy phần mềm kiểm tra
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Xác định các thông báo và ghi lại các triệu chứng
> *Căn cứ:* Theo quy trình xử lý sự cố chuẩn, bước đầu tiên cần làm là thu thập thông tin: xác định chính xác thông báo lỗi và ghi nhận đầy đủ các triệu chứng trước khi đánh giá thay đổi cấu hình hay chạy công cụ kiểm tra.

### Câu 15

Công cụ cho phép truy nhập vào phần mềm và phần cứng máy tính ở xa qua mạng

- A. Remote Assistance
- B. Remote Service
- **C. Remote Desktop**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** Remote Desktop
> *Căn cứ:* `Remote Desktop` (giao thức `RDP`) cho phép người dùng hoặc quản trị viên đăng nhập và điều khiển trực tiếp phiên làm việc cùng tài nguyên phần mềm, phần cứng của máy tính ở xa qua mạng.

### Câu 16

Chọn 1 đáp án đúng về BitLocker:

- A. Tạo các bản sao lưu dữ liệu để đảm bảo thuộc tính toàn vẹn của thông tin
- B. Sử dụng thuật toán nhị phân để mã hóa dữ liệu
- C. Tăng tốc độ đọc / ghi dữ liệu trên toàn bộ ổ cứng
- **D. Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin**

> **Đáp án đúng:** **D.** Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin
> *Căn cứ:* `BitLocker` là công nghệ mã hóa toàn bộ ổ đĩa (`Full Volume Encryption`) của Windows giúp bảo vệ tính bí mật của dữ liệu trước nguy cơ truy cập trái phép hoặc mất cắp thiết bị.

### Câu 17

Người quản trị Windows Server nên cài đặt chế độ tự động cập nhật để hệ thống được ổn định

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Trên máy chủ (`Windows Server`), việc tự động tải và cài đặt cập nhật rồi tự khởi động lại có thể gây gián đoạn dịch vụ hoặc phát sinh xung đột phần mềm; quản trị viên nên kiểm thử bản vá trước và lên lịch bảo trì chủ động.

### Câu 18

Đĩa quang hay được sử dụng cho việc sao lưu chương trình hệ thống vì

- A. Tốc độ truy nhập cao
- **B. Dễ dàng và thuận tiện cho việc khôi phục**
- C. Dung lượng lưu trữ lớn
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Dễ dàng và thuận tiện cho việc khôi phục
> *Căn cứ:* Đĩa quang (CD/DVD) có chi phí thấp, lưu trữ cố định (chống ghi đè ngoài ý muốn) và có thể khởi động trực tiếp (`bootable`), giúp việc lưu trữ bộ cài/bản sao chương trình hệ thống và khôi phục rất dễ dàng, thuận tiện.
