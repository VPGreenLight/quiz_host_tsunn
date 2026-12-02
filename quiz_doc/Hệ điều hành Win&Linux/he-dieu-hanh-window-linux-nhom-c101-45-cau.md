# Hệ điều hành Windows & Linux — Đề nhóm C101 (45 câu)

> **Nguồn:** `HĐH Window_Linux Nhóm C101.pdf` (33 trang, 36 ảnh nhúng từ 2 lượt chụp đề thi LMS INT1487 nhóm C101 và 3 ảnh ghi chú tham khảo ở cuối; đã loại bỏ các trang/ảnh chụp trùng lặp, tổng hợp đầy đủ 45 câu hỏi trắc nghiệm duy nhất).
>
> **Ghi chú biên tập:** Ảnh nguồn chụp trong quá trình đang làm bài nên toàn bộ đáp án đúng đã được chuẩn hóa theo kỹ thuật chuẩn kèm phần giải thích ở mục *Căn cứ*.

### Câu 1

Công cụ nào thường dùng để xem thông tin các tài khoản cục bộ?

- A. IIS Manager
- **B. Local Users and Groups**
- C. Print Queue
- D. DNS Manager

> **Đáp án đúng:** **B.** Local Users and Groups
> *Căn cứ:* Local Users and Groups (`lusrmgr.msc`) là công cụ quản lý các tài khoản người dùng và nhóm cục bộ trên hệ điều hành Windows. (`LMS #1`)

### Câu 2

Shortcut trong HĐH Windows là gì?

- **A. Lối tắt trỏ tới đối tượng**
- B. Bản sao của file được lưu tại vị trí khác
- C. Một file lưu trữ thông tin cấu hình
- D. Bản sao bắt buộc của thư mục

> **Đáp án đúng:** **A.** Lối tắt trỏ tới đối tượng
> *Căn cứ:* Shortcut (`.lnk`) là tệp lối tắt tham chiếu trỏ tới tệp, thư mục hoặc ứng dụng gốc chứ không nhân bản dữ liệu. (`LMS #2`)

### Câu 3

Lệnh `apt update` dùng để làm gì?

- A. Nâng cấp lên phiên bản cao nhất của HĐH Linux
- B. Cập nhật firmware mọi thiết bị
- C. Cập nhật phiên bản mới nhất HĐH Linux
- **D. Cập nhật thông tin danh mục gói phần mềm**

> **Đáp án đúng:** **D.** Cập nhật thông tin danh mục gói phần mềm
> *Căn cứ:* `apt update` tải lại danh sách/chỉ mục gói từ các kho phần mềm cấu hình trong `/etc/apt/sources.list`; nâng cấp gói dùng `apt upgrade`. (`LMS #3`)

### Câu 4

NTFS có thể cung cấp chức năng nào mà FAT32 truyền thống không có?

- **A. Danh sách quyền truy nhập tệp chi tiết**
- B. Chỉ hỗ trợ ổ CD
- C. Không hỗ trợ thư mục
- D. Chỉ lưu tệp văn bản

> **Đáp án đúng:** **A.** Danh sách quyền truy nhập tệp chi tiết
> *Căn cứ:* NTFS hỗ trợ phân quyền chi tiết qua danh sách kiểm soát truy cập (ACL), mã hóa EFS, nén tệp và nhật ký journaling mà FAT32 không có. (`LMS #4`)

### Câu 5

Lệnh `useradd` dùng để làm gì?

- A. Cập nhật DNS
- **B. Tạo tài khoản người dùng**
- C. Xóa phân vùng
- D. Đổi driver

> **Đáp án đúng:** **B.** Tạo tài khoản người dùng
> *Căn cứ:* `useradd` là câu lệnh chuẩn tạo tài khoản người dùng mới trên hệ điều hành Linux. (`LMS #5`)

### Câu 6

Telnet có đặc điểm bảo mật nổi bật nào?

- A. Sử dụng khóa công khai
- **B. Dữ liệu truyền không mã hóa**
- C. Chỉ chạy trên HĐH Windows
- D. Không dùng TCP

> **Đáp án đúng:** **B.** Dữ liệu truyền không mã hóa
> *Căn cứ:* Telnet hoạt động qua TCP cổng 23 và truyền toàn bộ dữ liệu lẫn mật khẩu dạng văn bản rõ (plaintext), không mã hóa đường truyền. (`LMS #6`)

### Câu 7

Full backup thường có đặc điểm gì?

- **A. Sao lưu toàn bộ dữ liệu trong phạm vi chọn**
- B. Phải có không gian lưu trữ rất lớn
- C. Chỉ sao lưu phần thay đổi từ lần gần nhất
- D. Không phụ thuộc vào không gian lưu trữ

> **Đáp án đúng:** **A.** Sao lưu toàn bộ dữ liệu trong phạm vi chọn
> *Căn cứ:* Full Backup sao chép 100% toàn bộ dữ liệu nằm trong phạm vi được chọn mỗi lần thực hiện (lưu ý: phương án B sai vì nếu phạm vi nhỏ thì không nhất thiết cần không gian lưu trữ rất lớn). (`LMS #9`)

### Câu 8

Dấu `~` trong shell (HĐH Linux) thường chỉ vị trí nào?

- A. Thư mục người dùng đang làm việc
- B. Thư mục `/home` của HĐH Linux
- **C. Thư mục home của người dùng hiện hành**
- D. Thư mục root của HĐH Linux

> **Đáp án đúng:** **C.** Thư mục home của người dùng hiện hành
> *Căn cứ:* Ký hiệu `~` tương đương biến môi trường `$HOME`, trỏ tới thư mục cá nhân của người dùng đang đăng nhập (ví dụ `/home/<username>` hoặc `/root`). (`LMS #10`)

### Câu 9

POP3 thường được dùng cho tác vụ nào?

- **A. Truy xuất thư điện tử từ mailbox**
- B. Tạo shared folder
- C. Mã hóa filesystem
- D. Gửi bản ghi DNS

> **Đáp án đúng:** **A.** Truy xuất thư điện tử từ mailbox
> *Căn cứ:* POP3 (Post Office Protocol v3) dùng để tải và truy xuất thư điện tử từ hộp thư trên máy chủ về máy khách. (`LMS #11`)

### Câu 10

Active Directory Domain Services viết tắt là gì?

- A. AD-DC Services
- **B. AD-DS**
- C. AD-DNS
- D. AD-DHCP

> **Đáp án đúng:** **B.** AD-DS
> *Căn cứ:* `AD DS` / `AD-DS` là chữ viết tắt chuẩn của Active Directory Domain Services trong Windows Server. (`LMS #12`)

### Câu 11

UAC là viết tắt của cơ chế nào trong HĐH Windows?

- A. Unified Application Compiler
- **B. User Account Control**
- C. Universal Access Cable
- D. User Authentication Cache

> **Đáp án đúng:** **B.** User Account Control
> *Căn cứ:* User Account Control kiểm soát và yêu cầu xác nhận khi ứng dụng cần nâng đặc quyền quản trị trên Windows. (`LMS #13`)

### Câu 12

HTTP sử dụng cổng TCP mặc định nào?

- A. 110
- B. 21
- **C. 80**
- D. 25

> **Đáp án đúng:** **C.** 80
> *Căn cứ:* Giao thức HTTP mặc định dùng TCP cổng `80` (`110` là POP3, `21` là FTP, `25` là SMTP). (`LMS #14`)

### Câu 13

Công cụ nào quản lý trình điều khiển và thiết bị trong Windows?

- A. Resource Monitor
- B. Event Viewer
- **C. Device Manager**
- D. Task Manager

> **Đáp án đúng:** **C.** Device Manager
> *Căn cứ:* Device Manager cho phép xem, cài đặt, cập nhật, tắt hoặc gỡ trình điều khiển thiết bị phần cứng trên Windows. (`LMS #15`)

### Câu 14

Một dấu hiệu cần kiểm tra trong nhật ký Security (HĐH Windows) là gì?

- A. Tên file ảnh quá ngắn
- B. Dung lượng chuột tăng
- **C. Nhiều lần đăng nhập thất bại bất thường**
- D. Màu nền màn hình thay đổi

> **Đáp án đúng:** **C.** Nhiều lần đăng nhập thất bại bất thường
> *Căn cứ:* Nhiều sự kiện đăng nhập thất bại liên tiếp (Event ID `4625`) trong Security Log là dấu hiệu dò mật khẩu hoặc tấn công xâm nhập. (`LMS #16`)

### Câu 15

Mục đích của Windows Update là gì?

- A. Cập nhật các chính sách GPO cho HĐH Windows
- B. Cập nhật thông tin tài khoản người dùng
- **C. Cài đặt các bản cập nhật và sửa lỗi**
- D. Nâng cấp phiên bản Windows mới nhất

> **Đáp án đúng:** **C.** Cài đặt các bản cập nhật và sửa lỗi
> *Căn cứ:* Windows Update tải và cài đặt các bản vá bảo mật, sửa lỗi và cập nhật thành phần hệ điều hành Windows. (`LMS #17`)

### Câu 16

Tại sao cần phân biệt phiên bản Windows máy trạm và Windows Server?

- **A. Chúng hướng tới nhu cầu sử dụng và vai trò dịch vụ khác nhau**
- B. Server không có nhân
- C. Máy trạm không thể kết nối mạng
- D. Máy trạm không có hệ thống tệp

> **Đáp án đúng:** **A.** Chúng hướng tới nhu cầu sử dụng và vai trò dịch vụ khác nhau
> *Căn cứ:* Windows Client tối ưu cho người dùng cá nhân và ứng dụng đồ họa, còn Windows Server tối ưu chạy dịch vụ mạng (AD, DNS, DHCP, IIS) và chịu tải đa kết nối. (`LMS #18`)

### Câu 17

Cây thư mục Linux bắt đầu tại đâu?

- A. `\`
- B. `C:\`
- **C. `/`**
- D. `C:/`

> **Đáp án đúng:** **C.** `/`
> *Căn cứ:* Cây thư mục Linux bắt đầu từ thư mục gốc duy nhất là dấu gạch chéo xuôi `/` (ảnh nguồn tích chọn nhầm phương án A `\`). (`LMS #19`)

### Câu 18

Trong HĐH Linux, lệnh `setfacl` dùng để làm gì?

- A. Thiết lập quyền chạy cron
- B. Phân quyền đọc cho người dùng thông qua ACL
- C. Xem quyền truy nhập thông qua ACL
- **D. Thiết lập hoặc thay đổi ACL**

> **Đáp án đúng:** **D.** Thiết lập hoặc thay đổi ACL
> *Căn cứ:* `setfacl` thiết lập hoặc thay đổi danh sách kiểm soát truy cập ACL cho tệp/thư mục; lệnh xem ACL là `getfacl`. (`LMS #20`)

### Câu 19

Khi CPU luôn ở mức cao, công cụ nào thích hợp kiểm tra tiến trình gây tải?

- **A. Task Manager**
- B. Calculator
- C. Notepad
- D. Paint

> **Đáp án đúng:** **A.** Task Manager
> *Căn cứ:* Task Manager (`taskmgr.exe`) theo dõi mức sử dụng CPU, RAM, đĩa và mạng của từng tiến trình theo thời gian thực. (`LMS #21`)

### Câu 20

Hive nào trong Registry chứa thiết lập của người dùng đang đăng nhập?

- **A. `HKEY_CURRENT_USER`**
- B. `HKEY_USERS\.DEFAULT`
- C. `HKEY_LOCAL_USERS`
- D. `HKEY_CURRENT_USERS`

> **Đáp án đúng:** **A.** `HKEY_CURRENT_USER`
> *Căn cứ:* Nhánh Registry `HKEY_CURRENT_USER` (HKCU) lưu hồ sơ và thiết lập cấu hình riêng của tài khoản đang đăng nhập hiện thời. (`LMS #22`)

### Câu 21

Lệnh `systemctl status ssh` dùng để làm gì?

- A. Tắt dịch vụ ssh
- B. Khởi động dịch vụ ssh
- C. Cho phép dịch vụ ssh khởi động
- **D. Xem trạng thái dịch vụ ssh**

> **Đáp án đúng:** **D.** Xem trạng thái dịch vụ ssh
> *Căn cứ:* `systemctl status <service>` hiển thị trạng thái hoạt động (`active`/`inactive`) và các dòng nhật ký gần nhất của dịch vụ `ssh`. (`LMS #23`)

### Câu 22

IIS trong Windows Server được dùng phổ biến làm gì?

- A. Cấp phát IP DHCP
- B. Tạo mirror ổ đĩa
- **C. Cung cấp dịch vụ web**
- D. Quản lý người dùng

> **Đáp án đúng:** **C.** Cung cấp dịch vụ web
> *Căn cứ:* IIS (Internet Information Services) là máy chủ Web tích hợp chuẩn của Windows Server. (`LMS #24`)

### Câu 23

Công cụ nào phù hợp để cấu hình chính sách bảo mật cục bộ?

- **A. Local Security Policy**
- B. Windows Media Player
- C. Disk Cleanup
- D. IIS Default Page

> **Đáp án đúng:** **A.** Local Security Policy
> *Căn cứ:* Local Security Policy (`secpol.msc`) dùng cấu hình chính sách mật khẩu, khóa tài khoản, kiểm toán (Audit Policy) và quyền cục bộ trên Windows. (`LMS #25`)

### Câu 24

Lựa chọn nào phù hợp để bảo mật nội dung website truyền qua Internet?

- A. Chỉ đổi phần mở rộng HTML
- B. Chỉ đổi tên DocumentRoot
- **C. Bật HTTPS với chứng thư TLS hợp lệ**
- D. Tắt toàn bộ DNS

> **Đáp án đúng:** **C.** Bật HTTPS với chứng thư TLS hợp lệ
> *Căn cứ:* HTTPS sử dụng giao thức TLS/SSL mã hóa dữ liệu truyền giữa trình duyệt và máy chủ web, đồng thời xác thực danh tính máy chủ qua chứng thư số hợp lệ. (`LMS #26`)

### Câu 25

Lệnh nào (HĐH Linux) liệt kê nội dung thư mục?

- **A. `ls`**
- B. `list`
- C. `cat`
- D. `dir`

> **Đáp án đúng:** **A.** `ls`
> *Căn cứ:* `ls` là lệnh chuẩn POSIX phổ biến nhất để liệt kê tệp và thư mục trên Linux (lưu ý `dir` cũng tồn tại trong GNU coreutils nhưng `ls` là lệnh chuẩn tiêu biểu). (`LMS #27`)

### Câu 26

Port TCP mặc định cho HTTPS là gì?

- A. 143
- B. 22
- **C. 443**
- D. 110

> **Đáp án đúng:** **C.** 443
> *Căn cứ:* HTTPS mặc định dùng TCP cổng `443` (`143` là IMAP, `22` là SSH, `110` là POP3). (`LMS #28`)

### Câu 27

Tên file trong Linux thường có đặc tính nào?

- A. Không cho dấu chấm
- **B. Phân biệt chữ hoa và chữ thường**
- C. Luôn phải có phần mở rộng
- D. Không phân biệt hoa thường

> **Đáp án đúng:** **B.** Phân biệt chữ hoa và chữ thường
> *Căn cứ:* Hệ thống tệp Linux phân biệt chữ hoa và chữ thường (case-sensitive), ví dụ `Test.txt` và `test.txt` là hai tệp khác nhau. (`LMS #29`)

### Câu 28

Tại sao cần cập nhật bản vá hệ điều hành Linux?

- A. Thay địa chỉ MAC
- B. Xóa mọi quyền root
- C. Tăng vật lý số lõi CPU
- **D. Khắc phục lỗi và giảm nguy cơ khai thác lỗ hổng**

> **Đáp án đúng:** **D.** Khắc phục lỗi và giảm nguy cơ khai thác lỗ hổng
> *Căn cứ:* Cập nhật bản vá giúp sửa lỗi phần mềm và vá kịp thời các lỗ hổng bảo mật đã được công bố. (`LMS #30`)

### Câu 29

Tùy chọn `-z` của lệnh `tar` (HĐH Linux) thường liên quan đến gì?

- **A. Nén hoặc giải nén bằng `gzip`**
- B. Đọc file shadow
- C. Kiểm tra firewall
- D. Đổi IP

> **Đáp án đúng:** **A.** Nén hoặc giải nén bằng `gzip`
> *Căn cứ:* Tham số `-z` của `tar` gọi bộ nén/giải nén `gzip`, thường dùng với các tệp lưu trữ `.tar.gz` hoặc `.tgz`. (`LMS #31`)

### Câu 30

Tại sao không nên công khai Remote Desktop trực tiếp nếu không cần thiết?

- A. Làm thay đổi kích thước RAM
- **B. Nguy cơ tấn công dịch vụ truy nhập từ xa**
- C. Tốc độ điều khiển truy nhập từ xa bị chậm lại
- D. Khiến người dùng mất khả năng truy nhập từ xa

> **Đáp án đúng:** **B.** Nguy cơ tấn công dịch vụ truy nhập từ xa
> *Căn cứ:* Mở trực tiếp cổng RDP 3389 ra Internet làm tăng nguy cơ bị quét cổng, tấn công brute-force mật khẩu và khai thác lỗ hổng dịch vụ truy cập từ xa. (`LMS #32`)

### Câu 31

Chọn đáp án đúng nhất! Người dùng SSH không cần cung cấp tên người dùng và mật khẩu vì:

- A. Máy chủ lưu private key
- B. Máy khách lưu private key
- C. Máy khách lưu public key
- **D. Máy chủ lưu public key**

> **Đáp án đúng:** **D.** Máy chủ lưu public key
> *Căn cứ:* Trong xác thực khóa công khai SSH, máy chủ lưu **public key** của người dùng trong `~/.ssh/authorized_keys` để xác minh định danh không cần mật khẩu, đồng thời máy khách giữ **private key** tương ứng ở phương án B để ký xác nhận. Lưu ý: trong ảnh nguồn người làm tích chọn B; về mặt cơ chế, cả B và D đều là điều kiện cần phối hợp cùng nhau. (`LMS #33`)

### Câu 32

Group Policy Object thường viết tắt là gì?

- A. `GP0`
- B. `GPT`
- **C. `GPO`**
- D. `GUI`

> **Đáp án đúng:** **C.** `GPO`
> *Căn cứ:* `GPO` (chữ cái O, không phải số `0` như phương án A) là viết tắt chuẩn của Group Policy Object trong Windows Server. (`Trang 17–18`)

### Câu 33

Lệnh `df -h` giúp kiểm tra gì?

- **A. Dung lượng hệ thống tệp đã gắn kết**
- B. CPU temperature duy nhất
- C. Lịch sử đăng nhập
- D. Cổng dịch vụ

> **Đáp án đúng:** **A.** Dung lượng hệ thống tệp đã gắn kết
> *Căn cứ:* `df` (disk free) với cờ `-h` (human-readable) hiển thị dung lượng tổng, đã dùng và còn trống của các hệ thống tệp đang được gắn kết (mounted) theo đơn vị KB/MB/GB. (`Trang 17–18`)

### Câu 34

Chức năng nào không phải vai trò cơ bản của hệ điều hành?

- **A. Quản lý website**
- B. Quản lý thiết bị
- C. Quản lý tiến trình
- D. Quản lý bộ nhớ

> **Đáp án đúng:** **A.** Quản lý website
> *Căn cứ:* Quản lý tiến trình, bộ nhớ và thiết bị là các chức năng cốt lõi của hệ điều hành; quản lý website thuộc tầng dịch vụ/ứng dụng web (IIS, Apache, Nginx). (`Trang 18`)

### Câu 35

`DocumentRoot` trong Apache xác định điều gì?

- A. Chỉ tên miền DNS
- B. Đường dẫn tệp shadow
- C. Thư mục lưu kernel
- **D. Thư mục gốc chứa nội dung website**

> **Đáp án đúng:** **D.** Thư mục gốc chứa nội dung website
> *Căn cứ:* Chỉ thị `DocumentRoot` trong cấu hình Apache (ví dụ `/var/www/html`) quy định thư mục gốc trên đĩa dùng để phục vụ các tệp tin nội dung của website. (`Trang 18`)

### Câu 36

Dữ liệu lưu trong thư mục: `"/var"` (HĐH Linux) có đặc điểm nào?

- A. Chỉ firmware bất biến
- B. Chỉ khóa công khai
- **C. Dữ liệu biến đổi như log và cache**
- D. Chỉ ảnh nền

> **Đáp án đúng:** **C.** Dữ liệu biến đổi như log và cache
> *Căn cứ:* Theo chuẩn FHS, `/var` (variable) chứa dữ liệu thay đổi thường xuyên trong quá trình vận hành hệ thống như nhật ký (`/var/log`), bộ nhớ đệm (`/var/cache`), hàng đợi (`/var/spool`). (`Trang 19`)

### Câu 37

Cổng TCP mặc định của Remote Desktop Protocol (RDP) là:

- A. `389`
- B. `143`
- **C. `3389`**
- D. `53`

> **Đáp án đúng:** **C.** `3389`
> *Căn cứ:* Remote Desktop Protocol (RDP) mặc định lắng nghe trên cổng TCP `3389` (`389` là LDAP, `143` là IMAP, `53` là DNS; ảnh nguồn tích nhầm phương án D `53`). (`Trang 20`)

### Câu 38

Quyền `w` trên thư mục thường cần kết hợp quyền nào để tạo hoặc xóa mục trong thư mục?

- A. Quyền `sudo`
- **B. Quyền `x` trên thư mục**
- C. Quyền `r` trên mọi file
- D. Quyền chạy hệ điều hành Windows

> **Đáp án đúng:** **B.** Quyền `x` trên thư mục
> *Căn cứ:* Trong Linux, để đi vào thư mục và tạo/xóa tệp hoặc thư mục con bên trong, người dùng cần đồng thời quyền ghi (`w`) và quyền đi qua/thực thi (`x`) trên thư mục đó. (`Trang 22`)

### Câu 39

Tùy chọn `-x` của lệnh `tar` (HĐH Linux) dùng để làm gì?

- A. Tạo group
- **B. Trích xuất archive**
- C. Tạo DNS zone
- D. Đổi shell

> **Đáp án đúng:** **B.** Trích xuất archive
> *Căn cứ:* Tham số `-x` (extract) của lệnh `tar` dùng để giải nén/trích xuất các tệp từ tệp lưu trữ `.tar` (còn `-c` dùng để tạo archive mới). (`Trang 23`)

### Câu 40

HĐH Ubuntu thuộc loại nào?

- A. Hệ thống BIOS
- **B. Bản phân phối HĐH Linux**
- C. Phiên bản HĐH Windows
- D. Phiên bản HĐH Linux

> **Đáp án đúng:** **B.** Bản phân phối HĐH Linux
> *Căn cứ:* Thuật ngữ kỹ thuật chuẩn của Ubuntu là **bản phân phối HĐH Linux** (Linux distribution / distro), xây dựng dựa trên nhân Linux và nền tảng Debian (ảnh nguồn tích chọn phương án D `Phiên bản HĐH Linux`). (`Trang 24`)

### Câu 41

Resource Monitor (`resmon`) trong HĐH Windows hỗ trợ xem chi tiết các tài nguyên nào?

- A. Nhật ký sự kiện
- B. Chỉ phân vùng ổ cứng
- **C. CPU, bộ nhớ, đĩa và mạng**
- D. Giám sát các dịch vụ HĐH

> **Đáp án đúng:** **C.** CPU, bộ nhớ, đĩa và mạng
> *Căn cứ:* Resource Monitor (`resmon.exe`) hiển thị chi tiết theo thời gian thực 4 nhóm tài nguyên chính: CPU, Memory (bộ nhớ), Disk (đĩa) và Network (mạng). (`Trang 25`)

### Câu 42

Khác nhau giữa đường dẫn tương đối và tuyệt đối là gì?

- A. Tuyệt đối chỉ chứa tên file
- **B. Tương đối bắt đầu từ thư mục hiện hành, tuyệt đối bắt đầu từ gốc**
- C. Tuyệt đối luôn bắt đầu bằng `~`
- D. Tương đối luôn bắt đầu bằng `/`

> **Đáp án đúng:** **B.** Tương đối bắt đầu từ thư mục hiện hành, tuyệt đối bắt đầu từ gốc
> *Căn cứ:* Đường dẫn tuyệt đối luôn xuất phát từ thư mục gốc (`/`) không phụ thuộc vị trí đứng, còn đường dẫn tương đối tính từ thư mục làm việc hiện hành (`pwd`). (`Trang 26`)

### Câu 43

Mục đích của UAC là gì?

- A. Nén RAM
- B. Phân giải tên miền
- **C. Yêu cầu nâng quyền khi thực hiện thao tác quản trị**
- D. Tạo bảng NAT

> **Đáp án đúng:** **C.** Yêu cầu nâng quyền khi thực hiện thao tác quản trị
> *Căn cứ:* User Account Control (UAC) trên Windows ngăn thay đổi trái phép bằng cách hiển thị hộp thoại xác nhận nâng đặc quyền quản trị khi chương trình cần quyền Administrator. (`Trang 27`)

### Câu 44

Khi cài Windows Server, Server Core khác Desktop Experience chủ yếu ở ?

- A. Desktop Experience không quản trị được
- B. Server Core không thể tự động hoàn thành lệnh (Auto Completion)
- **C. Server Core hạn chế giao diện đồ họa đầy đủ**
- D. Server Core không thể dùng mạng

> **Đáp án đúng:** **C.** Server Core hạn chế giao diện đồ họa đầy đủ
> *Căn cứ:* Tùy chọn Server Core cài môi trường tối giản không có giao diện đồ họa đầy đủ (Desktop Experience / Explorer) nhằm giảm tài nguyên tiêu thụ và bề mặt tấn công. (`Trang 28`)

### Câu 45

Công cụ IIS trong HĐH Windows là viết tắt của công nghệ nào?

- **A. Internet Information Services**
- B. Internal Internet Security
- C. Internet Identity Storage
- D. Integrated Input System

> **Đáp án đúng:** **A.** Internet Information Services
> *Căn cứ:* IIS là viết tắt của Internet Information Services — nền tảng máy chủ Web và ứng dụng tích hợp trên Windows Server. (`Trang 29`)
