---
title: Hệ điều hành Windows & Linux — Ngân hàng tổng hợp Chương 1–8 (375 câu)
exam_question_count: 45
time_limit_minutes: 45
---

# Hệ điều hành Windows & Linux — Ngân hàng tổng hợp Chương 1–8 (375 câu)

> **Nguồn hợp nhất:** Gộp và lọc trùng từ 8 bộ đề Chương 1–8 (412 câu gốc) cùng 23 câu bổ sung riêng biệt từ `he-dieu-hanh-window-linux-chuong-1-8-193-cau.md` (7 câu) và `kien-thuc-chung-linux-120-cau.md` (16 câu), còn **375 câu** sạch chia thành 8 chương.
>
> **Ghi chú biên tập:** Đã loại bỏ toàn bộ câu trùng lặp nội bộ và trùng chéo giữa các chương, sắp xếp lại các câu Windows/Linux bị xếp nhầm chương, đồng thời chuẩn hóa các câu sai/lỗi gõ từ nguồn gốc (`chmod g+x,o-wx file.sh`, `mkdir --parents /file/doc/priv`, `/etc/passwd` đủ 7 trường, `/var/lib/dhcp/dhcpd.leases`, `usermod -l newuser user`, `chmod 750 /home/shared`, `/dev/sda1 / ext4 defaults` gồm cả A và B).

---

## Chương 1: Giới thiệu các hệ điều hành Microsoft Windows

### Câu 1

Windows NT 3.1 cần phải được kích hoạt trước khi dùng

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Windows Product Activation (WPA) lần đầu được Microsoft áp dụng từ Windows XP (năm 2001); các phiên bản trước đó như Windows NT 3.1 chỉ dùng khóa sản phẩm (Product Key/CD Key) khi cài đặt, không yêu cầu kích hoạt trực tuyến.

### Câu 2

Giới hạn 32GB của FAT 32 trong môi trường Windows là do

- A. Thiết kế của FAT 32
- **B. Công cụ format của Windows**
- C. Cả hai

> **Đáp án đúng:** **B.** Công cụ format của Windows
> *Căn cứ:* Về mặt thiết kế, `FAT32` hỗ trợ dung lượng phân vùng tối đa lên tới `2TB` (với sector 512 byte). Giới hạn `32GB` trên Windows là do công cụ định dạng (`Format`/`Disk Management`) tích hợp sẵn của Windows áp đặt để khuyến khích sử dụng `NTFS`.

### Câu 3

Windows PowerShell cung cấp giao diện dòng lệnh với các nhóm lệnh được xây dựng trước gọi là

- A. cmd
- B. script
- **C. cmdlet**
- D. scriptlet

> **Đáp án đúng:** **C.** cmdlet
> *Căn cứ:* Windows PowerShell sử dụng các lệnh nhẹ được biên dịch sẵn theo mô hình động từ–danh từ (như `Get-Process`, `Set-Location`) gọi là `cmdlet` (command-let).

### Câu 4

Chương trình để chạy dòng lệnh trong windows

- **A. cmd.exe**
- B. command.com
- C. powershell
- D. Start.exe

> **Đáp án đúng:** **A.** cmd.exe
> *Căn cứ:* `cmd.exe` (Command Prompt) là chương trình cung cấp giao diện dòng lệnh tiêu chuẩn trên các hệ điều hành Windows dòng NT.

### Câu 5

Các chương trình điều khiển thiết bị do phân hệ nào cung cấp

- A. Kernel
- B. Subsystem DLL
- C. HAL
- **D. Device Driver**

> **Đáp án đúng:** **D.** Device Driver
> *Căn cứ:* Trong kiến trúc Windows, `Device Driver` (trình điều khiển thiết bị) là các mô-đun phần mềm chế độ nhân cung cấp giao diện điều khiển trực tiếp phần cứng cho hệ điều hành.

### Câu 6

Hệ điều hành Windows 3.1 hỗ trợ các hệ thống file nào ?

- A. xFAT
- B. NTFS
- **C. FAT**
- D. FAT/NTFS

> **Đáp án đúng:** **C.** FAT
> *Căn cứ:* Windows 3.1 hoạt động trên nền MS-DOS và chỉ hỗ trợ hệ thống tệp `FAT` (FAT12/FAT16), chưa hỗ trợ `NTFS` hay `exFAT`.

### Câu 7

Quyền NTFS nào cho phép thay đổi thuộc tính thư mục

- A. Read
- **B. Write**
- C. Modify
- D. Read&Execute

> **Đáp án đúng:** **B.** Write
> *Căn cứ:* Trong phân quyền chuẩn của `NTFS`, quyền `Write` cho phép tạo tệp/thư mục con mới cũng như thay đổi thuộc tính (Attributes) của tệp hoặc thư mục (như Read-only, Hidden).

### Câu 8

Để xem thông tin hướng dẫn sử dụng một lệnh trong hệ điều hành Linux, sử dụng lệnh:

- A. `<tên_lệnh> --?`
- B. `<tên_lệnh> /help`
- C. `<tên_lệnh> /?`
- **D. `<tên_lệnh> --help`**

> **Đáp án đúng:** **D.** `<tên_lệnh> --help`
> *Căn cứ:* Trên Linux, hầu hết các lệnh dòng lệnh chuẩn hỗ trợ tham số `--help` (hoặc dùng lệnh `man <tên_lệnh>`) để hiển thị hướng dẫn cú pháp và các tùy chọn; các tham số `/?` hay `/help` là cú pháp thường dùng của Windows/DOS.

### Câu 9

IPSec thường được ứng dụng ở đâu?

- **A. Bảo vệ thông tin liên lạc mạng nội bộ và qua Internet**
- B. Dùng trong thiết kế Websites
- C. Quản lý các tệp tin và thư mục trên hệ điều hành
- D. Tăng tốc độ truyền dữ liệu qua mạng Internet

> **Đáp án đúng:** **A.** Bảo vệ thông tin liên lạc mạng nội bộ và qua Internet
> *Căn cứ:* IPSec (Internet Protocol Security) hoạt động ở tầng mạng (Layer 3) để xác thực và mã hóa các gói tin IP, thường dùng để bảo vệ thông tin liên lạc trong mạng nội bộ và thiết lập kết nối VPN qua Internet.

### Câu 10

Máy tính cung cấp dịch vụ chia sẻ file phải là máy tính được cài hệ điều hành dành cho máy chủ như Windows Server hay Ubuntu server.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Các hệ điều hành máy trạm thông thường như Windows 10/11 hay Ubuntu Desktop vẫn có sẵn tính năng chia sẻ tệp qua mạng (SMB, NFS, Samba) và hoàn toàn có thể đóng vai trò chia sẻ file trong mạng nội bộ.

### Câu 11

Trong mô hình chủ/khách, máy tính cung cấp dịch vụ được gọi là

- **A. máy chủ**
- B. máy khách
- C. máy trạm
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** máy chủ
> *Căn cứ:* Trong mô hình Client/Server (khách/chủ), máy tính cung cấp tài nguyên hoặc dịch vụ được gọi là máy chủ (`Server`), còn máy gửi yêu cầu và sử dụng dịch vụ là máy khách (`Client`).

### Câu 12

Chương trình kiểm tra đĩa chkdsk.exe trong môi trường Windows cung cấp giao diện nào cho người dùng

- A. Đồ họa
- **B. Dòng lệnh**
- C. Đồ họa và dòng lệnh

> **Đáp án đúng:** **B.** Dòng lệnh
> *Căn cứ:* `chkdsk.exe` (Check Disk) là tiện ích chạy trên giao diện dòng lệnh (`cmd.exe` hoặc PowerShell) để kiểm tra và sửa lỗi hệ thống tệp cũng như bad sector trên ổ đĩa.

### Câu 13

Windows registry cho phép lưu dữ liệu dạng

- A. xml
- B. hyper-text
- **C. chuỗi ký tự**

> **Đáp án đúng:** **C.** chuỗi ký tự
> *Căn cứ:* Windows Registry lưu các giá trị cấu hình theo các kiểu dữ liệu như chuỗi ký tự (`REG_SZ`, `REG_EXPAND_SZ`, `REG_MULTI_SZ`), nhị phân (`REG_BINARY`), số nguyên (`REG_DWORD`, `REG_QWORD`); không lưu theo định dạng `XML` hay `hyper-text`.

### Câu 14

Kể từ Windows XP trở đi, Microsoft không còn cung cấp giao diện dòng lệnh nữa

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Từ Windows XP đến các phiên bản Windows hiện đại (Windows 7, 10, 11, Windows Server), Microsoft vẫn luôn tích hợp giao diện dòng lệnh như `cmd.exe` và bổ sung thêm `Windows PowerShell`.

### Câu 15

Windows PowerShell cho phép chạy từng lệnh theo yêu cầu người dùng mà không cho phép tự động thực hiện các lệnh này.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Windows PowerShell hỗ trợ cả thực thi tương tác từng lệnh lẫn viết kịch bản (`script` `.ps1`) và lập lịch để tự động hóa các tác vụ quản trị hệ thống.

### Câu 16

Phân hệ người dùng trong môi trường Windows dùng để quản lý người dùng và truy nhập tài nguyên của người dùng

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Trong kiến trúc quản trị Windows, phân hệ người dùng (quản lý tài khoản, nhóm và phân quyền người dùng) chịu trách nhiệm quản lý danh tính người dùng và kiểm soát quyền truy nhập vào tài nguyên hệ thống.

### Câu 17

Với cùng kích thước cluster, FAT32 có thể quản lý dung lượng ổ cứng lớn gấp bao nhiêu lần so với FAT16 ?

- A. Gấp 2 lần
- B. Gấp 8 lần
- C. Gấp 16 lần
- **D. Không có đáp án nào đúng**

> **Đáp án đúng:** **D.** Không có đáp án nào đúng
> *Căn cứ:* `FAT16` hỗ trợ tối đa 65.524 cluster, còn `FAT32` hỗ trợ tới khoảng 268 triệu cluster (28-bit hiệu dụng). Với cùng kích thước cluster, `FAT32` quản lý dung lượng lớn gấp khoảng 4.096 lần `FAT16`, nên các phương án 2, 8 hay 16 lần đều sai.

### Câu 18

Trong môi trường Windows, phân hệ nào cung cấp các chức năng quản lý luồng, tiến trình và quản lý bộ nhớ

- **A. Kernel**
- B. HAL
- C. Win32 System
- D. Device Driver

> **Đáp án đúng:** **A.** Kernel
> *Căn cứ:* Trong kiến trúc Windows NT, `Kernel` (phần nhân hệ điều hành kết hợp cùng các thành phần Executive trong `ntoskrnl.exe`) đảm nhiệm điều phối luồng (`thread`), quản lý tiến trình (`process`) và quản lý bộ nhớ.

### Câu 19

Chức năng bức tường lửa chỉ được cung cấp trên các phiên bản Windows 7 trở đi

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Tính năng tường lửa tích hợp (Internet Connection Firewall trên Windows XP RTM, sau đó đổi tên thành Windows Firewall từ Windows XP SP2 và Windows Vista) đã được cung cấp trước Windows 7.

### Câu 20

Windows cung cấp menu Start kể từ Windows NT 3.1

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Nút và menu `Start` lần đầu được Microsoft giới thiệu trên Windows 95 (năm 1995) và trên dòng NT là từ Windows NT 4.0 (năm 1996); Windows NT 3.1 vẫn dùng giao diện Program Manager kiểu Windows 3.1.

### Câu 21

Chức năng mới trong Windows 2008 cho phép lựa chọn cài đặt môi trường tối thiểu để chạy các dịch vụ và chức năng (role) cụ thể là:

- **A. Server core**
- B. Minimal Installation
- C. Command line installation
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Server core
> *Căn cứ:* Tùy chọn Server Core cài đặt môi trường tối giản không có giao diện đồ họa Explorer nhằm giảm bề mặt tấn công và tài nguyên tiêu thụ. (`H2-02`)

### Câu 22

Phiên bản Windows Server 2008 nào cho phép thay nóng mô-đun bộ nhớ?

- A. Standard
- B. Enterprise
- **C. Datacenter**

> **Đáp án đúng:** **C.** Datacenter
> *Căn cứ:* Datacenter hỗ trợ đầy đủ cả Hot-Add và Hot-Replace Memory (thay nóng bộ nhớ mà không tắt máy). (`H2-04`)

## Chương 2: Cài đặt và quản trị các thành phần cơ bản của Windows

### Câu 23

Lựa chọn tự động cài đặt cập nhật (Automatic Update) nên dùng với mạng

- **A. Mạng nhỏ**
- B. Mạng vừa
- C. Mạng lớn
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Mạng nhỏ
> *Căn cứ:* Chế độ `Automatic Update` tải trực tiếp từ Internet phù hợp cho mạng nhỏ ít máy; với mạng vừa và lớn cần kiểm soát băng thông và kiểm thử bản vá tập trung qua máy chủ cập nhật (như WSUS).

### Câu 24

Để thêm một máy tính vào miền quản trị bởi Windows cần

- A. Tài khoản quản trị máy tính
- B. Tài khoản người dùng
- **C. Tài khoản quản trị miền**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Tài khoản quản trị miền
> *Căn cứ:* Thao tác gia nhập máy tính vào miền (`Join Domain`) yêu cầu tài khoản có quyền quản trị trên miền (`Domain Admin` hoặc tài khoản được ủy quyền tạo đối tượng máy tính trong Active Directory).

### Câu 25

Chọn đáp án đúng về tường lửa tích hợp trên hệ điều hành Windows (WFAS):

- A. Chỉ cho phép các máy tính từ mạng nội bộ kết nối đến
- B. Tự động phát hiện và ngăn chặn các cuộc tấn công vào máy chủ
- C. Chỉ cho kết nối đến các cổng web mặc định 80, 443
- **D. Chặn tất cả các kết nối, trừ khi có quy tắc cho phép**

> **Đáp án đúng:** **D.** Chặn tất cả các kết nối, trừ khi có quy tắc cho phép
> *Căn cứ:* Theo chính sách mặc định của Windows Firewall with Advanced Security (`WFAS`), mọi kết nối đến (`Inbound`) không khớp với quy tắc cho phép (`Allow rule`) đều bị chặn theo nguyên tắc mặc định từ chối.

### Câu 26

Câu lệnh ping thành công cho biết

- A. Máy tính ở xa đang chạy
- B. Địa chỉ internet hợp lệ
- C. Máy tính nối mạng tốt
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Lệnh `ping` nhận được gói tin phản hồi (ICMP Echo Reply) chứng tỏ địa chỉ đích hợp lệ, máy ở xa đang hoạt động và phản hồi, đồng thời kết nối mạng giữa hai máy đang thông suốt.

### Câu 27

Để cấp lại địa chỉ Internet động cho máy tính dùng tham số sau với câu lệnh ipconfig trong windows

- **A. /renew**
- B. /new
- C. /newlease
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** /renew
> *Căn cứ:* Trong Windows, lệnh `ipconfig /renew` gửi yêu cầu tới máy chủ DHCP để xin cấp mới hoặc gia hạn địa chỉ IP động cho các giao diện mạng dùng DHCP.

### Câu 28

Trong môi trường Windows Server cách thức để cài đặt cách thức kiểm soát mạng của công ty là sử dụng

- **A. Group Policy**
- B. Active Directory
- C. Network Sharing and Control

> **Đáp án đúng:** **A.** Group Policy
> *Căn cứ:* `Group Policy` cho phép quản trị viên cấu hình và áp đặt tập trung các chính sách kiểm soát mạng, tường lửa, bảo mật và tài nguyên cho toàn bộ máy tính và người dùng trong miền Windows Server.

### Câu 29

Để chạy Windows Server 2008 dung lượng bộ nhớ chính cần tối thiểu

- **A. 512MB**
- B. 1GB
- C. 2GB
- D. 4GB

> **Đáp án đúng:** **A.** 512MB
> *Căn cứ:* Theo tài liệu yêu cầu phần cứng chính thức của Microsoft cho Windows Server 2008, mức RAM tối thiểu bắt buộc (`Minimum`) để cài đặt và khởi chạy là `512MB`.

### Câu 30

Để kết nối các máy tính chạy Unix/Linux, Windows Server cung cấp chức năng

- **A. Services for Network File System**
- B. Services for Combined System
- C. Service for Linux Systems
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Services for Network File System
> *Căn cứ:* Windows Server tích hợp vai trò/tính năng `Services for Network File System` (`Services for NFS`) để chia sẻ và trao đổi tệp tin qua giao thức NFS với các hệ thống Unix/Linux.

### Câu 31

Trong mạng máy tính dùng Windows chỉ cần các máy tính có địa chỉ IP duy nhất còn không cần gán tên riêng biệt cho các máy tính

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Trong mạng Windows (Workgroup hoặc Active Directory Domain), mỗi máy tính cần có tên máy (`Computer Name`/`Hostname`) duy nhất bên cạnh địa chỉ IP để phục vụ phân giải tên NetBIOS/DNS và nhận diện máy trong mạng.

### Câu 32

Để cài đặt tính năng RAID trong Windows, sử dụng Disk Management để định dạng ổ cứng thành

- A. Ổ đĩa cơ bản (Basic Disk)
- **B. Ổ đĩa động (Dynamic Disk)**
- C. Ổ đĩa GPT (GPT Disk)
- D. Ổ đĩa RAID

> **Đáp án đúng:** **B.** Ổ đĩa động (Dynamic Disk)
> *Căn cứ:* Để thiết lập các ổ đĩa phần mềm hỗ trợ RAID (như Mirrored Volume - RAID 1 hoặc RAID-5 Volume) trong `Disk Management` của Windows, các ổ đĩa vật lý cần được chuyển đổi sang kiểu ổ đĩa động (`Dynamic Disk`).

### Câu 33

Để cài đặt được Windows Server 2008 bắt buộc phải cung cấp khóa cài đặt trong khi cài

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Khi cài đặt Windows Server 2008, người dùng có thể bỏ qua bước nhập Product Key để tiếp tục cài đặt và sử dụng trong thời gian gia hạn (grace period) trước khi kích hoạt sau.

### Câu 34

Trong quản lý thiết bị phần cứng của Windows Server biểu tượng dấu chấm than màu vàng cho biết

- A. Thiết bị bị cấm sử dụng
- **B. Không tìm được trình điều khiển phù hợp**
- C. Thiết bị bị hỏng
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Không tìm được trình điều khiển phù hợp
> *Căn cứ:* Trong Device Manager, dấu chấm than màu vàng báo thiết bị gặp sự cố, thường do chưa có hoặc không tìm được trình điều khiển phù hợp. Thiết bị bị vô hiệu hóa (cấm sử dụng) hiển thị biểu tượng mũi tên hướng xuống.

### Câu 35

Để tạo phân vùng (partition) có dung lượng lớn hơn 2TB dùng

- **A. GPT**
- B. MBR
- C. Spanned Volume
- D. Striped Volume

> **Đáp án đúng:** **A.** GPT
> *Căn cứ:* Bảng phân vùng `MBR` (Master Boot Record) sử dụng địa chỉ 32-bit nên bị giới hạn dung lượng ổ đĩa tối đa khoảng `2TB`; chuẩn `GPT` (GUID Partition Table) khắc phục giới hạn này và hỗ trợ phân vùng lớn hơn `2TB`.

### Câu 36

Để tăng tốc độ khởi động Windows Server và không phải kích hoạt lại các dịch vụ, người quản trị có thể lựa chọn một số dịch vụ và chạy chúng ở chế độ

- A. Tự động
- **B. Tự động (Khởi động trễ)**
- C. Thủ công
- D. Tất cả đều đúng

> **Đáp án đúng:** **B.** Tự động (Khởi động trễ)
> *Căn cứ:* Chế độ `Automatic (Delayed Start)` — Tự động (Khởi động trễ) vẫn tự động khởi chạy dịch vụ mà không cần kích hoạt thủ công, nhưng trì hoãn sau khi các dịch vụ cốt lõi đã khởi động xong để giảm thời gian khởi động hệ thống.

### Câu 37

Trong quá trình cài đặt Windows Server không cần thiết phải đặt mật khẩu cho tài khoản quản trị Administrator

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Khi cài đặt/khởi tạo Windows Server (từ Windows Server 2008 trở đi), hệ thống bắt buộc người quản trị phải thiết lập mật khẩu đủ độ phức tạp cho tài khoản `Administrator` trước khi đăng nhập lần đầu.

### Câu 38

Hệ điều hành Windows, hàm băm NTLM sử dụng thuật toán nào để mã hóa (băm) mật khẩu người dùng trước khi lưu trữ ?

- A. SHA-256
- B. Bcrypt
- **C. MD4**
- D. SHA-1

> **Đáp án đúng:** **C.** MD4
> *Căn cứ:* Cơ chế `NTLM` trên Windows tạo giá trị băm NT hash bằng cách áp dụng thuật toán `MD4` lên chuỗi mật khẩu mã hóa theo chuẩn UTF-16LE.

### Câu 39

Cài đặt Windows Server nên gán địa chỉ IP cho máy chủ là

- **A. Địa chỉ tĩnh**
- B. Địa chỉ động
- C. Cả hai

> **Đáp án đúng:** **A.** Địa chỉ tĩnh
> *Căn cứ:* Máy chủ cung cấp các dịch vụ mạng (DNS, Active Directory, File/Web Server) cần địa chỉ IP cố định (`Static IP`) để máy khách luôn kết nối ổn định mà không bị đổi IP khi gia hạn DHCP.

### Câu 40

Người quản trị HĐH Windows không phải gán các tham số IRQ, DMA, địa chỉ cổng và địa chỉ ô nhớ cho thiết bị là nhờ:

- A. Device Manager
- **B. Plug and Play**
- C. Server Manager
- D. Computer Manager

> **Đáp án đúng:** **B.** Plug and Play
> *Căn cứ:* Cơ chế Plug and Play (PnP) trên Windows tự động phát hiện thiết bị phần cứng mới và tự cấp phát các tài nguyên hệ thống như IRQ, DMA, cổng I/O và vùng nhớ.

### Câu 41

Để chạy Windows Server 2008 dung lượng bộ nhớ chính tối thiểu nên có

- A. 512MB
- B. 1GB
- **C. 2GB**
- D. 4GB

> **Đáp án đúng:** **C.** 2GB
> *Căn cứ:* Theo tài liệu cấu hình của Microsoft cho Windows Server 2008, mức khuyến nghị (`Recommended` — tương ứng "tối thiểu nên có") là từ `2GB` RAM trở lên, phân biệt với mức tối thiểu bắt buộc (`Minimum` — "cần tối thiểu") là `512MB` ở Câu 7 [Đề gốc chọn A. 512MB].

### Câu 42

Tài khoản tạo sẵn nào cho toàn quyền truy nhập vào hệ thống

- **A. Local System**
- B. Local Service
- C. Local User
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Local System
> *Căn cứ:* Tài khoản tích hợp sẵn `Local System` (`NT AUTHORITY\SYSTEM`) là tài khoản có đặc quyền cao nhất trên máy cục bộ, sở hữu toàn quyền truy nhập hệ thống.

### Câu 43

Khi cài đặt Windows Server 2008, việc chọn Full Installation sẽ cài tất cả các dịch vụ mà phiên bản Server cung cấp

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Lựa chọn `Full Installation` chỉ cài đặt giao diện đồ họa đầy đủ (GUI) cùng các thành phần nền tảng của Windows Server 2008 (phân biệt với `Server Core`), chứ không tự động cài đặt toàn bộ các vai trò (`Roles`) và dịch vụ máy chủ.

### Câu 44

Để cài đặt Windows Server từ xa cần sử dụng

- A. Remote Assistance
- B. Remote Installation
- **C. Windows Deployment Service**
- D. Microsoft Deployment Toolkit

> **Đáp án đúng:** **C.** Windows Deployment Service
> *Căn cứ:* Windows Deployment Services (WDS) dùng để cài đặt Windows/Windows Server từ xa qua mạng (khởi động PXE). Remote Installation Services là dịch vụ cũ của Windows Server 2003 và đã được WDS thay thế; Remote Assistance dùng để hỗ trợ từ xa, không dùng để cài đặt.

### Câu 45

Công cụ chủ yếu dùng để đặt cấu hình cho môi trường làm việc và các thiết bị phần cứng là

- **A. Control Panel**
- B. Device manager
- C. Computer manager
- D. System Manager

> **Đáp án đúng:** **A.** Control Panel
> *Căn cứ:* `Control Panel` là trung tâm cấu hình tổng thể trên Windows cho phép thiết lập môi trường làm việc, hệ thống, mạng, tài khoản và thiết bị phần cứng; `Device Manager` chỉ quản lý riêng thiết bị/driver.

### Câu 46

Để giữ lại các thông tin cài đặt của phiên bản trước, khi cài Windows Server ta chọn

- **A. Upgrade**
- B. Custom
- C. Advance

> **Đáp án đúng:** **A.** Upgrade
> *Căn cứ:* Tùy chọn `Upgrade` cho phép nâng cấp từ phiên bản Windows Server trước đó lên phiên bản mới mà vẫn giữ lại tệp tin, thiết lập hệ thống và ứng dụng đã cài; `Custom` thực hiện cài mới hoàn toàn.

### Câu 47

Trong Windows Server, dịch vụ là các chương trình cung cấp các chức năng hệ thống và giao diện đồ họa để tương tác với người dùng

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Dịch vụ (`Windows Service`) là các tiến trình chạy nền do Service Control Manager quản lý, thường hoạt động không cần người dùng đăng nhập và không cung cấp giao diện đồ họa tương tác trực tiếp với người dùng.

### Câu 48

Phiên bản Windows Server 2008 nào có khả năng sử dụng tối đa số lượng các bộ vi xử lý

- A. Standard
- B. Enterprise
- **C. Datacenter**

> **Đáp án đúng:** **C.** Datacenter
> *Căn cứ:* Trong các phiên bản Windows Server 2008, bản `Datacenter` hỗ trợ số lượng bộ vi xử lý vật lý (lên tới 64 socket CPU trên x64/Itanium) và dung lượng RAM tối đa cao nhất, vượt trội so với `Standard` và `Enterprise`.

### Câu 49

Phiên bản Windows Server 2008 R2 hỗ trợ vi xử lý với tập lệnh

- A. x86
- **B. x64**
- C. x86 và x64

> **Đáp án đúng:** **B.** x64
> *Căn cứ:* Windows Server 2008 R2 là phiên bản Windows Server đầu tiên của Microsoft chỉ hỗ trợ kiến trúc 64-bit (`x64`, cùng nhánh Itanium ở bản chuyên dụng), đã ngừng hỗ trợ vi xử lý 32-bit (`x86`).

### Câu 50

Nhóm người dùng nào chứa người dùng được xác thực và người dùng khách của miền

- A. Power Users
- **B. Everyone**
- C. Users
- D. Authenticated Users

> **Đáp án đúng:** **B.** Everyone
> *Căn cứ:* Nhóm Everyone bao gồm cả người dùng đã xác thực (Authenticated Users) lẫn tài khoản khách (Guest). Authenticated Users chỉ gồm người đã đăng nhập bằng tài khoản hợp lệ, không gồm Guest.

### Câu 51

Trong Windows câu lệnh ipconfig cho biết

- **A. Địa chỉ internet của máy tính**
- B. Máy tính nối mạng Internet
- C. Máy tính nối mạng LAN
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Địa chỉ internet của máy tính
> *Căn cứ:* Lệnh `ipconfig` hiển thị thông tin cấu hình TCP/IP hiện tại của các giao diện mạng trên máy tính, bao gồm địa chỉ IP, Subnet Mask và Default Gateway.

### Câu 52

Kiểu dữ liệu lưu trong Windows Registry ở dạng nào dưới đây?

- A. Hyper-text
- **B. Chuỗi ký tự**
- C. xml

> **Đáp án đúng:** **B.** Chuỗi ký tự
> *Căn cứ:* Windows Registry lưu các giá trị theo các kiểu như chuỗi ký tự (`REG_SZ`, `REG_EXPAND_SZ`, `REG_MULTI_SZ`), nhị phân (`REG_BINARY`), số nguyên (`REG_DWORD`, `REG_QWORD`); không dùng Hyper-text hay XML.

### Câu 53

Trong Windows Registry, các thông tin về người dùng hiện thời được lưu trong?

- **A. `HKCU`**
- B. `HKLM`
- C. `HKCR`
- D. `HKU`

> **Đáp án đúng:** **A.** `HKCU`
> *Căn cứ:* `HKCU` (`HKEY_CURRENT_USER`) lưu trữ các thiết lập và cấu hình dành riêng cho tài khoản người dùng đang đăng nhập hiện tại.

### Câu 54

Để tạo Windows Preinstallation Environment sử dụng

- A. Windows Deployment Service
- B. Microsoft Deployment Toolkit
- **C. Windows Automated Installation Kit**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** Windows Automated Installation Kit
> *Căn cứ:* `Windows Automated Installation Kit` (`WAIK`) là bộ công cụ chính thức của Microsoft (giai đoạn Windows Vista/7/Server 2008) dùng để tạo và tùy biến ảnh môi trường tiền khởi động `Windows PE` (`WinPE`).

### Câu 55

Lựa chọn nào đúng cho cài đặt chế độ khởi động dịch vụ trong Windows Server

- **A. Auto**
- B. Stop
- C. Start
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Auto
> *Căn cứ:* Các chế độ khởi động (`Startup Type`) hợp lệ của dịch vụ trong Windows Server gồm `Automatic` (`Auto`), `Automatic (Delayed Start)`, `Manual` và `Disabled`; `Start` và `Stop` là thao tác điều khiển trạng thái chạy dịch vụ.

### Câu 56

Khóa (registry) nào chứa các cài đặt cụ thể cho máy tính cục bộ?

- A. `HKEY_CLASSES_ROOT`
- B. `HKEY_CURRENT_USER`
- **C. `HKEY_LOCAL_MACHINE`**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** `HKEY_LOCAL_MACHINE`
> *Căn cứ:* `HKEY_LOCAL_MACHINE` (HKLM) lưu toàn bộ cấu hình phần cứng, driver và hệ điều hành áp dụng cho máy tính cục bộ. (`H2-26`)

### Câu 57

Loại ổ đĩa nào cung cấp hiệu năng tốt nhất và phù hợp cho môi trường máy chủ?

- A. SATA
- B. USB 3.0
- **C. SCSI**
- D. DVD

> **Đáp án đúng:** **C.** SCSI
> *Căn cứ:* Chuẩn SCSI (và SAS kế thừa) hỗ trợ băng thông cao, đa luồng lệnh (command queuing) tối ưu cho máy chủ. (`H2-33`)

### Câu 58

Để cài đặt các chương trình hay đoạn mã kích hoạt khi người dùng đăng nhập hay đăng xuất, người quản trị sử dụng chức năng nào trong Group policy?

- A. System settings
- B. Software Settings
- **C. Scripts settings**
- D. Computer Settings

> **Đáp án đúng:** **C.** Scripts settings
> *Căn cứ:* Mục Scripts (Logon/Logoff scripts) trong `User Configuration\Windows Settings` của Group Policy dùng để gán kịch bản tự chạy. (`H2-34`)

## Chương 3: Quản trị các máy chủ dịch vụ của Windows Server

### Câu 59

Thư mục động gắn bó chặt chẽ với DNS

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Active Directory (Thư mục động) phụ thuộc chặt chẽ vào DNS để phân giải tên miền và định vị các dịch vụ mạng như Domain Controller thông qua bản ghi SRV.

### Câu 60

Khi người quản trị muốn truy nhập vào một thư mục mà chưa được cấp phép, người quản trị phải

- **A. Lấy quyền sở hữu thư mục (ownership)**
- B. Cấp lại quyền truy nhập cho mình
- C. Cấp toàn quyền truy nhập cho mọi người (everyone)
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Lấy quyền sở hữu thư mục (ownership)
> *Căn cứ:* Khi chưa có quyền truy nhập (kể cả quyền thay đổi phân quyền), thành viên nhóm Administrators phải thực hiện Take Ownership (lấy quyền sở hữu thư mục) trước rồi mới có thể tự cấp lại quyền truy nhập cho mình.

### Câu 61

Dịch vụ tên miền chính trong Microsoft Windows

- A. WINS
- **B. DNS**
- C. DHCP
- D. AD

> **Đáp án đúng:** **B.** DNS
> *Căn cứ:* DNS là dịch vụ phân giải tên miền chính trong Windows Server (Active Directory bắt buộc dùng DNS). WINS chỉ phân giải tên NetBIOS và là dịch vụ cũ; DHCP cấp địa chỉ IP; AD là dịch vụ thư mục.

### Câu 62

Đối tượng nào dưới đây không phải là đối tượng quản lý của Active Directory

- A. Forests
- B. Domain
- **C. Web**
- D. Sites

> **Đáp án đúng:** **C.** Web
> *Căn cứ:* Trong cấu trúc logic và vật lý của Active Directory gồm các đối tượng/thành phần như Forests, Trees, Domains, OU, Sites; `Web` là dịch vụ Web (IIS), không phải đối tượng quản lý của Active Directory.

### Câu 63

Với máy tính dùng Windows khi không có kết nối mạng và không có địa chỉ IP như thông báo của ipconfig là do

- A. Máy tính dùng địa chỉ IP riêng
- B. Máy chủ DHCP không hoạt động
- **C. Dây cáp mạng bị đứt**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** Dây cáp mạng bị đứt
> *Căn cứ:* Khi dây cáp mạng bị đứt (mất kết nối vật lý), `ipconfig` báo `Media disconnected` và không có địa chỉ IP; nếu dùng IP riêng tĩnh thì vẫn hiển thị IP đó, còn nếu cáp vẫn cắm mà máy chủ DHCP không hoạt động thì Windows tự gán địa chỉ APIPA (`169.254.x.x`). [Đề gốc chọn D. Tất cả đều đúng]

### Câu 64

Trong môi trường Windows Server giao thức dùng để truy vấn và thay đổi dữ liệu sử dụng dịch vụ thư mục mạng chạy trên nền TCP/IP là

- **A. LDAP**
- B. NFS
- C. NIS

> **Đáp án đúng:** **A.** LDAP
> *Căn cứ:* LDAP (Lightweight Directory Access Protocol) là giao thức chuẩn chạy trên nền TCP/IP dùng để truy vấn và cập nhật dữ liệu trong dịch vụ thư mục Active Directory; NFS và NIS là các dịch vụ chia sẻ tệp và thông tin mạng trên Unix/Linux.

### Câu 65

Truy vấn địa chỉ IP ứng với một tên là

- **A. Forward Lookup**
- B. Reverse Lookup
- C. IP lookup
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Forward Lookup
> *Căn cứ:* Forward Lookup (phân giải thuận) thực hiện truy vấn từ tên miền/tên máy sang địa chỉ IP; Reverse Lookup (phân giải ngược) làm chiều ngược lại từ địa chỉ IP sang tên máy.

### Câu 66

Trong dịch vụ Web của Windows Server 2008, để cho phép mọi người truy nhập vào trang Web người quản trị sử dụng cơ chế xác thực

- **A. Nặc danh**
- B. Cơ bản
- C. Không dùng

> **Đáp án đúng:** **A.** Nặc danh
> *Căn cứ:* Trong IIS trên Windows Server 2008, cơ chế xác thực nặc danh (Anonymous Authentication) cho phép mọi người dùng truy nhập trang Web công khai mà không cần nhập tên tài khoản và mật khẩu.

### Câu 67

Trong Windows Server để in ra máy in người dùng cần quyền

- **A. Print permission**
- B. Full access
- C. Administrative permission
- D. Tất cả lựa chọn đều đúng

> **Đáp án đúng:** **A.** Print permission
> *Căn cứ:* Quyền cơ bản tối thiểu cho phép người dùng kết nối và gửi tài liệu tới máy in trên Windows Server là `Print` (Print permission); các quyền quản trị cao hơn như `Manage Printers` hay `Manage Documents` không bắt buộc đối với người dùng in thông thường.

### Câu 68

Với dịch vụ Web của Windows Server địa chỉ cổng truy nhập trang web là

- **A. 80**
- B. 8001
- C. 8080
- D. Tất cả lựa chọn đều đúng

> **Đáp án đúng:** **A.** 80
> *Căn cứ:* Giao thức HTTP mặc định của dịch vụ Web (IIS) trên Windows Server sử dụng cổng TCP `80`. Cổng `8001` và `8080` không phải cổng HTTP chuẩn mặc định.

### Câu 69

Để cài đặt dịch vụ in qua mạng trong Windows Server cần biết

- A. Tên máy in
- B. Địa chỉ IP máy chủ cung cấp dịch vụ in
- C. Địa chỉ IP máy in
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Khi triển khai và kết nối in qua mạng trong Windows Server, quản trị viên và máy trạm cần xác định tên máy in (tên chia sẻ), địa chỉ IP máy chủ cung cấp dịch vụ in hoặc địa chỉ IP của máy in mạng (TCP/IP port), nên tất cả các lựa chọn đều đúng.

### Câu 70

Trong Windows Server 2008, dịch vụ web được cung cấp qua gói phần mềm

- **A. Internet Information Services**
- B. Internet Accelerator Services
- C. Web Server Services

> **Đáp án đúng:** **A.** Internet Information Services
> *Căn cứ:* Dịch vụ máy chủ Web tích hợp sẵn trên Windows Server 2008 là IIS (Internet Information Services).

### Câu 71

Công cụ quản lý người dùng và máy tính

- **A. Active Directory Users and Computers**
- B. Active Directory Administrative
- C. Active Directory Domains and Trusts

> **Đáp án đúng:** **A.** Active Directory Users and Computers
> *Căn cứ:* `Active Directory Users and Computers` (ADUC) là công cụ MMC chuyên dùng để tạo, chỉnh sửa và quản lý tài khoản người dùng, nhóm, máy tính và đơn vị tổ chức (OU); `Active Directory Domains and Trusts` dùng quản lý quan hệ tin cậy giữa các miền và rừng.

### Câu 72

Dịch vụ cho phép chuyển đổi tên và địa chỉ trong mạng Internet là:

- A. WINS
- B. NIS
- C. Không có đáp án nào đúng
- **D. DNS**

> **Đáp án đúng:** **D.** DNS
> *Căn cứ:* DNS (Domain Name System) là dịch vụ phân giải tên miền sang địa chỉ IP và ngược lại trong mạng Internet.

### Câu 73

Trong cửa sổ quản lý DHCP của Windows Server mục cho biết thông tin cấp phát địa chỉ IP cho các máy là

- A. Address Pool
- **B. Address Leases**
- C. Address Reservations

> **Đáp án đúng:** **B.** Address Leases
> *Căn cứ:* Trong DHCP Manager, mục `Address Leases` hiển thị danh sách các địa chỉ IP đã được cấp phát (cho thuê) cùng thông tin máy khách và thời hạn thuê; `Address Pool` là dải địa chỉ khả dụng và `Address Reservations` là các địa chỉ đặt trước.

### Câu 74

Các thông tin về từng đối tượng trong cây và rừng được lưu trong

- A. Global Schema
- B. Universal Schema
- **C. Global Catalog**
- D. Universal Catalog

> **Đáp án đúng:** **C.** Global Catalog
> *Căn cứ:* `Global Catalog` (Danh mục toàn cục) lưu trữ bản sao đầy đủ các đối tượng thuộc miền chứa nó và bản sao một phần (các thuộc tính hay tìm kiếm) của tất cả đối tượng trong toàn bộ cây và rừng Active Directory.

### Câu 75

Để xác định định danh của các máy tính trong môi trường không an toàn Active Directory sử dụng cơ chế xác thực

- A. Mật khẩu
- **B. Kerberos**
- C. Xác thực 2 bước

> **Đáp án đúng:** **B.** Kerberos
> *Căn cứ:* Active Directory sử dụng giao thức xác thực mặc định Kerberos v5 dựa trên vé (ticket) mã hóa và khóa phiên để xác thực lẫn nhau giữa các máy tính qua môi trường mạng không an toàn mà không gửi mật khẩu trực tiếp. [Đề gốc chọn A. Mật khẩu]

### Câu 76

Công cụ quản trị chính sách nhóm của Microsoft Server cho phép

- A. Quản lý tập trung các ứng dụng và các cài đặt của người dùng
- B. Quản lý các người dùng và máy tính trong miền
- C. Quản lý các tài nguyên chia sẻ trong miền
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Group Policy (GPO) trên Windows Server cho phép quản trị viên cấu hình và quản lý tập trung phần mềm/ứng dụng, thiết lập của người dùng, máy tính và quyền truy nhập tài nguyên chia sẻ trong miền, nên tất cả các ý đều đúng.

### Câu 77

Các đối tượng trong thư mục động (Active Directory) phân biệt bằng

- A. Định danh an ninh
- B. Định danh đối tượng
- C. Số định danh
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Mỗi đối tượng trong Active Directory được phân biệt bằng nhiều loại định danh: định danh an ninh SID (cho tài khoản người dùng, nhóm, máy tính), định danh đối tượng GUID (duy nhất cho mọi đối tượng, không đổi khi đổi tên) và các số/tên định danh khác như tên phân biệt (DN). Vì vậy chọn "Tất cả các lựa chọn đều đúng".

### Câu 78

Những miền (domain) khác nhau mà có chung không gian định danh gọi là

- A. Tập hợp miền
- B. Rừng
- **C. Cây**

> **Đáp án đúng:** **C.** Cây
> *Căn cứ:* Cây (Tree) là tập các miền có chung một không gian tên liên tục, ví dụ ptit.edu.vn và hn.ptit.edu.vn. Rừng (Forest) gồm một hoặc nhiều cây không cần chung không gian tên.

### Câu 79

Trong Windows Server máy in là thiết bị in vật lý kết nối trực tiếp với máy chủ

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Trong mô hình thuật ngữ của Microsoft Windows Server, thiết bị in vật lý được gọi là `Print Device`, còn `Printer` (máy in) là giao diện phần mềm trên hệ điều hành dùng để quản lý hàng đợi và kết nối tới thiết bị in (có thể nối trực tiếp hoặc qua mạng).

### Câu 80

Trong dịch vụ Web của Windows Server 2008 file tự động được mở khi người dùng truy nhập vào trang web là

- A. default.htm
- B. default.asp
- C. default.aspx
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* Trong cấu hình Default Document mặc định của IIS trên Windows Server 2008, danh sách tệp trang chủ tự động mở bao gồm `default.htm`, `default.asp`, `default.aspx` (cùng `Default.htm`, `index.htm`, `index.html`, `iisstart.htm`), nên tất cả lựa chọn đều đúng.

### Câu 81

Trong Active Directory, các máy tính trong cùng một mạng con IP được kết nối với nhau gọi là:

- A. Domain
- **B. Sites**
- C. Workgroup
- D. Forests

> **Đáp án đúng:** **B.** Sites
> *Căn cứ:* Trong Active Directory, `Site` là đối tượng đại diện cho một hoặc nhiều mạng con IP (IP subnets) có kết nối tốc độ cao với nhau, dùng để tối ưu hóa lưu lượng đăng nhập và sao chép dữ liệu.

### Câu 82

Đơn vị tổ chức (Organisation Unit) trong Active Directory dùng để

- A. Giảm thiểu số miền
- B. Lưu trữ người dùng, nhóm, các máy tính
- **C. Cả hai lựa chọn đều đúng**
- D. Cả hai lựa chọn đều sai

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Đơn vị tổ chức (OU) đóng vai trò là vùng chứa (container) để phân loại, lưu trữ tài khoản người dùng, nhóm, máy tính và ủy quyền quản trị theo cấu trúc phòng ban trong một miền, qua đó giúp giảm thiểu việc phải tạo nhiều miền riêng lẻ.

### Câu 83

Bản ghi cung cấp ánh xạ từ tên máy ra địa chỉ IP là

- A. PTR
- B. NS
- **C. A**
- D. CNAME

> **Đáp án đúng:** **C.** A
> *Căn cứ:* Bản ghi A ánh xạ tên máy sang địa chỉ IPv4. PTR làm chiều ngược lại (địa chỉ IP sang tên máy), NS chỉ ra máy chủ tên miền, CNAME là tên bí danh.

### Câu 84

Trong Windows Server, thư mục chứa các file và thư mục cho trang web phải đặt vào ổ đĩa hệ thống (ổ C)

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Thư mục chứa trang web (vd: `C:\inetpub\wwwroot` của IIS) chỉ mặc định nằm ở ổ C; người quản trị có thể đặt ở bất kỳ ổ đĩa nào, thậm chí nên đặt ngoài ổ hệ thống để an toàn hơn. Vì vậy mệnh đề là Sai.

### Câu 85

Bản ghi PTR cho biết

- **A. Tên máy chủ ứng với địa chỉ IP**
- B. Dịch vụ máy chủ ứng với địa chỉ IP
- C. Tên máy chủ
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Tên máy chủ ứng với địa chỉ IP
> *Căn cứ:* Bản ghi PTR (Pointer Record) nằm trong vùng phân giải ngược (Reverse Lookup Zone) của DNS, dùng để ánh xạ từ địa chỉ IP sang tên miền/tên máy chủ tương ứng.

### Câu 86

Thư mục chia sẻ trong Windows Server cho phép giám sát

- A. Quyền truy nhập hạn chế
- B. Quyền truy nhập chi tiết NTFS
- **C. Cả hai lựa chọn đều đúng**

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Khi chia sẻ thư mục trên phân vùng NTFS của Windows Server, quản trị viên có thể kết hợp kiểm soát và giám sát cả quyền truy nhập mạng hạn chế (Share Permissions) lẫn quyền truy nhập chi tiết ở mức tệp/thư mục của hệ thống tệp NTFS (NTFS Permissions).

### Câu 87

Trên Windows Server để người dùng truy nhập vào máy in, cần cài đặt:

- **A. Các đáp án trên**
- B. Trình quản lý máy in
- C. Trình điều khiển máy in
- D. Máy chủ in ấn

> **Đáp án đúng:** **A.** Các đáp án trên
> *Căn cứ:* Để người dùng truy nhập và sử dụng dịch vụ in trên Windows Server đầy đủ, cần cài đặt cả ba thành phần gồm Máy chủ in ấn (Print Server), Trình quản lý máy in (Print Management) và Trình điều khiển máy in (Printer Driver); lưu ý phương án tổng hợp `"Các đáp án trên"` nằm ở vị trí A. [Đề gốc chọn C. Trình điều khiển máy in]

### Câu 88

Với mạng lớp C có địa chỉ 192.168.1.0 trong đó dành riêng 16 địa chỉ cho các máy chủ và dự phòng 16 địa chỉ thì quản trị mạng cần phải định nghĩa dải địa chỉ cấp phát động

- A. 192.168.1.32-192.168.1.255
- B. 192.168.1.33-192.168.1.255
- C. 192.168.1.32-192.168.1.254
- **D. 192.168.1.33-192.168.1.254**

> **Đáp án đúng:** **D.** 192.168.1.33-192.168.1.254
> *Căn cứ:* Mạng lớp C `192.168.1.0/24` có dải IP khả dụng từ `.1` đến `.254` (`.0` là địa chỉ mạng, `.255` là broadcast). Dành `16 + 16 = 32` địa chỉ đầu tiên (`192.168.1.1` đến `192.168.1.32`) thì dải cấp phát động DHCP còn lại bắt đầu từ `192.168.1.33` đến `192.168.1.254`.

### Câu 89

Máy chủ DNS chịu trách nhiệm trả lời truy vấn tên miền là

- A. Máy chủ chính (Primary DNS)
- B. Máy chủ thứ cấp (Secondary DNS)
- **C. Cả hai lựa chọn đều đúng**
- D. Cả hai lựa chọn đều sai

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Cả máy chủ DNS chính (Primary DNS - nắm giữ bản sao đọc/ghi của zone) và máy chủ DNS thứ cấp (Secondary DNS - nắm giữ bản sao đồng bộ chỉ đọc từ Primary) đều là máy chủ có thẩm quyền và cùng trả lời truy vấn tên miền để cân bằng tải, dự phòng.

### Câu 90

Khi gán quyền cho tài nguyên cục bộ, người quản trị sử dụng giới hạn nhóm nào

- A. Distribution group
- **B. Domain local**
- C. Global
- D. Captured

> **Đáp án đúng:** **B.** Domain local
> *Căn cứ:* Theo nguyên tắc AGDLP của Active Directory, nhóm phạm vi `Domain local` được dùng để gán trực tiếp quyền truy nhập tới các tài nguyên (thư mục chia sẻ, máy in) nằm trong miền đó; `Global` dùng gom người dùng, còn `Distribution group` chỉ dùng cho email, không gán quyền bảo mật.

### Câu 91

Một cơ quan/tổ chức sử dụng Active Directory chỉ có thể có 1 miền

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Một tổ chức sử dụng Active Directory có thể triển khai một hoặc nhiều miền (domains) liên kết với nhau trong cùng một cây (Tree) hoặc nhiều cây trong một rừng (Forest) tùy theo quy mô và yêu cầu phân cấp quản trị.

### Câu 92

Mặc định Windows Server sử dụng Server Message Block (SMB) làm giao thức bản địa của Unix/Linux (thay vì Services for NFS) để kết nối chia sẻ file với các máy Unix/Linux thuần.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* [Đã làm rõ ngữ cảnh] Sai. SMB là giao thức chia sẻ gốc của Windows (Linux phải cài thêm Samba mới dùng được); chức năng tích hợp chuẩn trong Windows Server dành cho hệ thống Unix/Linux thuần là Services for NFS. (`H2-20`)

### Câu 93

Để cài đặt chức năng máy chủ Web người quản trị Windows 2008 dùng:

- **A. Server Manager Console**
- B. Computer Manager Console
- C. Device Manager
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Server Manager Console
> *Căn cứ:* Server Manager Console là công cụ trung tâm để thêm Role Web Server (IIS) trên Windows Server 2008 (đã sửa lỗi đánh máy `Sever` -> `Server` từ đề gốc). (`H2-23`)

## Chương 4: Bảo trì, khắc phục lỗi và giám sát hoạt động của Windows

### Câu 94

Để hệ thống Windows Server vận hành được an toàn người quản trị nên

- A. Thường xuyên cài đặt các gói dịch vụ (Service pack)
- **B. Thường xuyên kiểm tra thông tin về các bản vá lỗi và cài đặt**
- C. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thường xuyên kiểm tra thông tin về các bản vá lỗi và cài đặt
> *Căn cứ:* Các lỗ hổng bảo mật mới liên tục được phát hiện nên quản trị viên cần thường xuyên theo dõi thông tin bản vá bảo mật (Security Updates/Hotfixes), kiểm thử và cài đặt kịp thời thay vì chỉ đợi các gói Service Pack định kỳ dài hạn.

### Câu 95

Sao lưu (Back-up) là phần mềm cho phép tạo bản sao dữ liệu của hệ thống

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Công cụ sao lưu (`Back-up`) tạo các bản sao dự phòng của dữ liệu, cấu hình hoặc trạng thái hệ thống nhằm phục vụ khôi phục khi xảy ra sự cố mất mát hoặc hư hỏng dữ liệu.

### Câu 96

Phương pháp sao lưu cho phép khôi phục hệ thống tức thì là

- **A. Phương pháp trực tuyến**
- B. Phương pháp phòng thảm họa
- C. Phương pháp tăng dần
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Phương pháp trực tuyến
> *Căn cứ:* Phương pháp sao lưu trực tuyến (sao lưu nóng hoặc đồng bộ thời gian thực trên hệ thống dự phòng) cho phép truy cập và khôi phục dữ liệu/hệ thống gần như tức thì khi sự cố xảy ra.

### Câu 97

Phương pháp sao lưu nào cần nhiều dung lượng lưu trữ hơn cả

- **A. Toàn bộ**
- B. Tăng dần
- C. Khác biệt

> **Đáp án đúng:** **A.** Toàn bộ
> *Căn cứ:* Sao lưu toàn bộ (`Full Backup`) sao chép lại toàn bộ dữ liệu được chọn trong mỗi lần thực hiện, do đó tiêu tốn nhiều dung lượng lưu trữ nhất so với sao lưu tăng dần (`Incremental`) và khác biệt (`Differential`).

### Câu 98

Để kích hoạt chức năng audit trên Windows Server nhằm theo dõi các hoạt động bảo mật cần sử dụng:

- A. Server Administrative Tool
- B. Domain Policy
- **C. Group Policy**
- D. Local Security Policy

> **Đáp án đúng:** **C.** Group Policy
> *Căn cứ:* Trong môi trường Windows Server (đặc biệt trên miền Active Directory), chính sách kiểm toán bảo mật (`Audit Policy` / `Advanced Audit Policy Configuration`) được kích hoạt và triển khai tập trung thông qua `Group Policy`.

### Câu 99

Trong Windows Server chương trình cập nhật phần mềm Windows Update cho phép người quản trị

- A. Cài đặt các bản phần mềm sửa lỗi theo yêu cầu
- B. Cài đặt phần mềm mới nhất
- C. Loại bỏ phần mềm độc hại
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* `Windows Update` trên Windows Server cung cấp các bản vá sửa lỗi/bảo mật, cập nhật phần mềm mới của Microsoft và công cụ loại bỏ phần mềm độc hại (`Malicious Software Removal Tool`).

### Câu 100

Việc thực hiện sao lưu (back-up) toàn bộ một lần thích hợp cho

- **A. Chương trình**
- B. Dữ liệu
- C. Cơ sở dữ liệu

> **Đáp án đúng:** **A.** Chương trình
> *Căn cứ:* Các tệp chương trình/ứng dụng sau khi cài đặt ít thay đổi theo thời gian nên chỉ cần sao lưu toàn bộ một lần (hoặc mỗi khi nâng cấp); trái lại dữ liệu và cơ sở dữ liệu thay đổi liên tục nên cần sao lưu định kỳ.

### Câu 101

Trong Windows chương trình cho phép theo dõi tình trạng sử dụng tài nguyên của các chương trình và người dùng

- A. `taskmanager.exe`
- B. `ps.exe`
- **C. `taskmgr.exe`**
- D. `tasklist.exe`

> **Đáp án đúng:** **C.** `taskmgr.exe`
> *Căn cứ:* `taskmgr.exe` là tệp thực thi của Windows Task Manager, dùng để theo dõi hiệu năng, tiến trình, dịch vụ và mức sử dụng tài nguyên của người dùng.

### Câu 102

Chức năng Event Viewer trong HĐH Windows, loại sự kiện nào thường được ghi lại trong log "Security" để giúp quản trị viên theo dõi các hành vi đáng ngờ?

- **A. Đăng nhập thành công, không thành công**
- B. Sự kiện khởi động lại máy
- C. Gỡ và cài đặt phần mềm
- D. Người dùng thay đổi mật khẩu

> **Đáp án đúng:** **A.** Đăng nhập thành công, không thành công
> *Căn cứ:* Nhật ký Security trong Event Viewer ghi lại các sự kiện kiểm toán bảo mật (audit events), điển hình nhất là các lần đăng nhập thành công và thất bại (Logon Success/Failure).

### Câu 103

Phần mềm cho phép theo dõi việc sử dụng hệ thống về phần cứng và phần mềm

- A. Task Manager
- **B. Performance Monitor**
- C. Resource Monitor
- D. Computer Manager

> **Đáp án đúng:** **B.** Performance Monitor
> *Căn cứ:* `Performance Monitor` (`perfmon.exe`) trên Windows cho phép theo dõi chi tiết, ghi nhận nhật ký và phân tích các bộ đếm hiệu năng (`Performance Counters`) của cả phần cứng lẫn phần mềm/dịch vụ theo thời gian thực hoặc định kỳ.

### Câu 104

Băng từ có dung lượng lưu trữ lớn nên phù hợp với phương pháp sao lưu trực tuyến

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Băng từ (`Magnetic Tape`) có dung lượng lớn nhưng truy xuất tuần tự với độ trễ cao và thường lưu trữ ngoại tuyến (`offline`), nên phù hợp cho lưu trữ dài hạn (`archiving`) chứ không phù hợp cho sao lưu trực tuyến cần khôi phục tức thì.

### Câu 105

Trong Windows Server để kích hoạt cơ chế kiểm toán sử dụng

- A. Server Administrative Tool
- B. Active Directory Administrative
- **C. Group Policy**
- D. Domain Policy

> **Đáp án đúng:** **C.** Group Policy
> *Căn cứ:* Cơ chế kiểm toán (`Auditing`) trong Windows Server được bật và cấu hình tập trung bằng `Group Policy` (trong nhánh `Security Settings` -> `Local Policies` / `Advanced Audit Policy Configuration`).

### Câu 106

Tường lửa không thể chống lại...

- A. Tấn công từ mạng Internet
- B. Tấn công giả mạo địa chỉ
- **C. Các hiểm họa từ bên trong**
- D. Các hiểm họa từ bên ngoài

> **Đáp án đúng:** **C.** Các hiểm họa từ bên trong
> *Căn cứ:* Tường lửa (Firewall) kiểm soát lưu lượng đi qua ranh giới giữa mạng nội bộ và mạng bên ngoài, nên không thể ngăn chặn các mối đe dọa xuất phát trực tiếp từ bên trong mạng nội bộ.

### Câu 107

Bước quan trọng đầu tiên trong việc phát hiện và khắc phục sự cố trong Windows Server là

- **A. Xác định các thông báo và ghi lại các triệu chứng**
- B. Đánh giá và tìm hiểu các thay đổi cấu hình của hệ thống
- C. Chạy phần mềm kiểm tra
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Xác định các thông báo và ghi lại các triệu chứng
> *Căn cứ:* Theo quy trình xử lý sự cố chuẩn, bước đầu tiên cần làm là thu thập thông tin: xác định chính xác thông báo lỗi và ghi nhận đầy đủ các triệu chứng trước khi đánh giá thay đổi cấu hình hay chạy công cụ kiểm tra.

### Câu 108

Công cụ cho phép truy nhập vào phần mềm và phần cứng máy tính ở xa qua mạng

- A. Remote Assistance
- B. Remote Service
- **C. Remote Desktop**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** Remote Desktop
> *Căn cứ:* `Remote Desktop` (giao thức `RDP`) cho phép người dùng hoặc quản trị viên đăng nhập và điều khiển trực tiếp phiên làm việc cùng tài nguyên phần mềm, phần cứng của máy tính ở xa qua mạng.

### Câu 109

Chọn 1 đáp án đúng về BitLocker:

- A. Tạo các bản sao lưu dữ liệu để đảm bảo thuộc tính toàn vẹn của thông tin
- B. Sử dụng thuật toán nhị phân để mã hóa dữ liệu
- C. Tăng tốc độ đọc / ghi dữ liệu trên toàn bộ ổ cứng
- **D. Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin**

> **Đáp án đúng:** **D.** Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin
> *Căn cứ:* `BitLocker` là công nghệ mã hóa toàn bộ ổ đĩa (`Full Volume Encryption`) của Windows giúp bảo vệ tính bí mật của dữ liệu trước nguy cơ truy cập trái phép hoặc mất cắp thiết bị.

### Câu 110

Người quản trị Windows Server nên cài đặt chế độ tự động cập nhật để hệ thống được ổn định

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Trên máy chủ (`Windows Server`), việc tự động tải và cài đặt cập nhật rồi tự khởi động lại có thể gây gián đoạn dịch vụ hoặc phát sinh xung đột phần mềm; quản trị viên nên kiểm thử bản vá trước và lên lịch bảo trì chủ động.

### Câu 111

Đĩa quang hay được sử dụng cho việc sao lưu chương trình hệ thống vì

- A. Tốc độ truy nhập cao
- **B. Dễ dàng và thuận tiện cho việc khôi phục**
- C. Dung lượng lưu trữ lớn
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Dễ dàng và thuận tiện cho việc khôi phục
> *Căn cứ:* Đĩa quang (CD/DVD) có chi phí thấp, lưu trữ cố định (chống ghi đè ngoài ý muốn) và có thể khởi động trực tiếp (`bootable`), giúp việc lưu trữ bộ cài/bản sao chương trình hệ thống và khôi phục rất dễ dàng, thuận tiện.

## Chương 5: Giới thiệu các hệ điều hành Linux/Unix

### Câu 112

Các phiên bản của Linux cùng sử dụng chung giao diện đồ họa (desktop) và vỏ (shell)

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Các bản phân phối Linux khác nhau có thể sử dụng nhiều môi trường desktop khác nhau (GNOME, KDE, XFCE...) và nhiều loại shell khác nhau (`bash`, `zsh`, `sh`, `csh`...), không dùng chung một giao diện đồ họa hay một shell cố định.

### Câu 113

Để file chứa đoạn mã vỏ (shell) thực thi được, cần thực hiện câu lệnh

- A. sh myscript.sh
- **B. chmod a+x myscript.sh**
- C. shload myscript.sh
- D. chattr a+x myscript.sh

> **Đáp án đúng:** **B.** chmod a+x myscript.sh
> *Căn cứ:* Lệnh `chmod a+x myscript.sh` cấp quyền thực thi (`+x`) cho mọi người dùng (`a`) đối với tệp script, cho phép thực thi trực tiếp tệp đó.

### Câu 114

Trong hệ thống Linux, Anh/Chị dùng tùy chọn ... của lệnh edquota để cho phép chỉnh sửa quota của group

- A. -p
- **B. -g**
- C. -u
- D. -t

> **Đáp án đúng:** **B.** -g
> *Căn cứ:* Trong lệnh `edquota`, tùy chọn `-g` dùng để chỉnh sửa hạn ngạch đĩa (quota) của nhóm (group), còn `-u` dùng cho người dùng, `-p` để sao chép mẫu và `-t` để đặt thời gian ân hạn (grace period).

### Câu 115

Để hủy bỏ lệnh đang thi hành, ta thực hiện:

- **A. Nhấn Ctrl + C**
- B. Nhấn Ctrl + D
- C. Nhấn Ctrl + Z
- D. Nhấn Ctrl + S

> **Đáp án đúng:** **A.** Nhấn Ctrl + C
> *Căn cứ:* Tổ hợp phím `Ctrl + C` gửi tín hiệu `SIGINT` tới tiến trình đang chạy ở tiền cảnh để ngắt/hủy lệnh ngay lập tức (`Ctrl + Z` tạm dừng tiến trình, `Ctrl + D` gửi EOF, `Ctrl + S` tạm dừng hiển thị terminal).

### Câu 116

Run level nào là reboot hệ thống

- **A. Level 6**
- B. Level 0
- C. Level 3
- D. Level 5

> **Đáp án đúng:** **A.** Level 6
> *Căn cứ:* Trong hệ thống SysV init của Linux, Run level `6` dùng để khởi động lại (reboot) hệ thống (`0` là tắt máy, `3` là đa người dùng dòng lệnh, `5` là đa người dùng có giao diện đồ họa).

### Câu 117

Linus Torvalds đã viết ra

- A. Fedora
- B. Debian
- C. sLackWare
- **D. Linux**

> **Đáp án đúng:** **D.** Linux
> *Căn cứ:* Linus Torvalds là người sáng tạo ra nhân hệ điều hành Linux (năm 1991); Fedora, Debian và Slackware là các bản phân phối (distro) xây dựng dựa trên nhân Linux.

### Câu 118

Câu lệnh cho phép ghi nội dung thư mục hiện thời ra file là

- **A. ls -a > content.txt**
- B. ls -a >> content.txt
- C. ls -a -> content.txt
- D. ls -a ! content.txt

> **Đáp án đúng:** **A.** ls -a > content.txt
> *Căn cứ:* Toán tử chuyển hướng `>` ghi đè đầu ra chuẩn của lệnh `ls -a` (liệt kê toàn bộ tệp/thư mục trong thư mục hiện thời, kể cả tệp ẩn) vào file `content.txt` (`>>` là ghi nối tiếp, còn `->` và `!` không phải toán tử chuyển hướng chuẩn).

### Câu 119

Những user name nào sau đây không đúng

- **A. Theresa Hadden**
- B. thadden
- C. TheresaH
- D. T.H.

> **Đáp án đúng:** **A.** Theresa Hadden
> *Căn cứ:* Tên tài khoản người dùng (username) trong Unix/Linux không được chứa ký tự khoảng trắng, nên `Theresa Hadden` không hợp lệ.

### Câu 120

Run level nào làm hệ thống chạy full mode with X window

- A. Level 6
- B. Level 0
- C. Level 3
- **D. Level 5**

> **Đáp án đúng:** **D.** Level 5
> *Căn cứ:* Trong SysV init của Linux, Run level `5` khởi động hệ thống ở chế độ đa người dùng đầy đủ kèm giao diện đồ họa X Window (`Level 3` chỉ có chế độ dòng lệnh, `0` là tắt máy, `6` là khởi động lại).

### Câu 121

Với máy tính có 128GB bộ nhớ chính, dung lượng phân vùng swap nên có

- A. 32GB
- **B. 64GB**
- C. 128GB
- D. 256GB

> **Đáp án đúng:** **B.** 64GB
> *Căn cứ:* Theo khuyến nghị của Red Hat/Linux cho máy có bộ nhớ chính lớn (trên 64GB), dung lượng phân vùng swap nên bằng một nửa RAM (hoặc tối đa 64GB tùy nhu cầu), tương ứng `64GB` với hệ thống 128GB RAM.

### Câu 122

Khai báo default gw 172.16.8.2 cho 1 máy Linux sử dụng lệnh nào:

- A. Route add –net default gw 172.16.8.2
- **B. Route add –net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2**
- C. Route add –net 0.0.0.0 netmask 255.255.255.255 gw 172.16.8.2
- D. Câu A và B là đúng

> **Đáp án đúng:** **B.** Route add –net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2
> *Căn cứ:* Trong tiện ích `route` (viết chữ thường) của Linux, không được viết `-net` trước từ khóa `default` (phải viết `route add default gw 172.16.8.2`), nên A sai cú pháp; chỉ B (`-net 0.0.0.0 netmask 0.0.0.0`) là hợp lệ (C sai vì `netmask 255.255.255.255` là host mask, không phải default route) [Đề gốc chọn D. Câu A và B là đúng].

### Câu 123

Máy tính của bạn có hai ổ đĩa cứng IDE và bạn đang cài Linux trên chúng. Mỗi đĩa cứng bạn chia thành hai partitions. Các partition trên máy của bạn có tên là gì:

- A. hda1, hda2, hda3, hda4
- **B. hda1, hda2, hdb1, hdb2**
- C. sda1, sda2, sdb1, sdb2
- D. sda1, sda2, sda3, sda4

> **Đáp án đúng:** **B.** hda1, hda2, hdb1, hdb2
> *Căn cứ:* Trên Linux, hai ổ đĩa cứng IDE được ký hiệu lần lượt là `hda` và `hdb` (khác với `sda`/`sdb` của ổ SATA/SCSI); hai phân vùng đầu trên mỗi ổ được đánh số `1` và `2` thành `hda1, hda2, hdb1, hdb2`.

### Câu 124

Số phiên bản kernel của Linux có gì đặc biệt

- A. Số chẵn là phiên bản ổn định
- B. Số lẻ là phiên bản thử nghiệm
- C. Không quan trọng
- **D. Câu a và b đúng**

> **Đáp án đúng:** **D.** Câu a và b đúng
> *Căn cứ:* Theo quy ước đánh số phiên bản nhân Linux truyền thống (từ nhánh 2.6 trở về trước), số minor chẵn (như 2.2, 2.4, 2.6) biểu thị phiên bản ổn định và số lẻ (như 2.1, 2.3, 2.5) biểu thị phiên bản thử nghiệm/phát triển.

### Câu 125

Một user có username là sinhvien và home directory của anh ta là /home/sinhvien. Để trở về home dir của anh ta 1 cách nhanh nhất, anh ta phải dùng lệnh

- **A. cd**
- B. cd /home/sinhvien
- C. cd / ; cd home ; cd sinhvien
- D. cd /root/sinhvien

> **Đáp án đúng:** **A.** cd
> *Căn cứ:* Gõ lệnh `cd` không kèm tham số (hoặc `cd ~`) là cách ngắn và nhanh nhất để quay về ngay thư mục cá nhân (`$HOME`) [Đề gốc chọn B. cd /home/sinhvien].

### Câu 126

Trong Linux ổ cứng SATA đầu tiên được ký hiệu là

- **A. sda**
- B. hda
- C. fda
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** sda
> *Căn cứ:* Trong Linux, ổ đĩa SATA/SCSI được ký hiệu bằng tiền tố `sd`, với ổ đầu tiên là `/dev/sda` (`hda` dành cho ổ IDE/PATA, `fda` dành cho ổ đĩa mềm).

### Câu 127

Bạn đang cài Linux lên máy tính của bạn. Bạn muốn có 5 partitions khác nhau và đã tạo ra được 4 partition. Còn partition thứ 5 không cách nào tạo ra được. Điều gì đã xảy ra:

- A. Hard drive của bạn không đủ chỗ để tạo hơn 4 partition.
- B. Bạn phải tạo swap partition .
- **C. Bạn đã tạo ra 4 primary partitions.**
- D. Linux không cho phép tạo hơn 4 partitions.

> **Đáp án đúng:** **C.** Bạn đã tạo ra 4 primary partitions.
> *Căn cứ:* Bảng phân vùng chuẩn MBR chỉ hỗ trợ tối đa 4 primary partitions; muốn tạo từ 5 phân vùng trở lên thì một trong 4 slot đó phải là extended partition để chứa các logical partition.

### Câu 128

LINUX là hệ điều hành do Linus Torvalds phát triển dành cho

- A. Máy chủ
- B. Máy trạm
- **C. Máy PC**

> **Đáp án đúng:** **C.** Máy PC
> *Căn cứ:* Năm 1991, Linus Torvalds phát triển nhân Linux đầu tiên hướng tới máy tính cá nhân (PC) dùng bộ xử lý Intel 80386 [Đề gốc chọn B. Máy trạm].

### Câu 129

Trong Linux giao diện hỗ trợ tương tác với người dùng qua đồ họa

- **A. GNOME**
- B. Desktop
- C. Tcsh desktop
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** GNOME
> *Căn cứ:* GNOME là một môi trường giao diện đồ họa người dùng (desktop environment) phổ biến trên Linux; `Desktop` chỉ là khái niệm chung, còn `Tcsh` là trình thông dịch dòng lệnh (shell).

### Câu 130

Trong trình soạn thảo vi, lệnh nào dùng để ghi và thoát?

- A. wq
- B. wq!
- **C. `:wq`**
- D. `:qw`

> **Đáp án đúng:** **C.** `:wq`
> *Căn cứ:* Trong trình soạn thảo `vi`, gõ `:wq` (write and quit) ở chế độ lệnh để lưu thay đổi vào tệp và thoát (`:qw` sai thứ tự, thiếu dấu `:` sẽ không vào chế độ dòng lệnh).

### Câu 131

Trong môi trường Linux, lệnh ... để liệt kê tất cả những tiến trình đang hoạt động trong hệ thống

- A. show proc all
- B. show process all
- **C. ps -ax**
- D. ps -i

> **Đáp án đúng:** **C.** ps -ax
> *Căn cứ:* Lệnh `ps -ax` liệt kê tất cả tiến trình đang hoạt động trên hệ thống (`a`: tiến trình gắn terminal của mọi người dùng, `x`: cả tiến trình không gắn terminal).

### Câu 132

Kiến trúc Kernel Linux là:

- A. Static
- B. Microkernel
- C. Distributed
- **D. Monolithic**

> **Đáp án đúng:** **D.** Monolithic
> *Căn cứ:* Nhân Linux sử dụng kiến trúc Monolithic (nhân nguyên khối có khả năng nạp/gỡ module động khi chạy), khác với kiến trúc Microkernel.

### Câu 133

Để tạo thêm một địa chỉ IP 192.168.10.5/24 cho giao tiếp mạng eth0, ta dùng lệnh

- A. alias eth0 192.168.10.5 up
- **B. ifconfig eth0:0 192.168.10.5 netmask 255.255.255.0 up**
- C. ifconfig eth0:0 192.168.10.5
- D. if-cfg eth0:0 192.168.10.5

> **Đáp án đúng:** **B.** ifconfig eth0:0 192.168.10.5 netmask 255.255.255.0 up
> *Căn cứ:* Để gán đúng IP alias kèm mặt nạ `/24` (`255.255.255.0`) và kích hoạt giao diện ảo `eth0:0`, cần chỉ định đầy đủ `netmask 255.255.255.0 up` [Đề gốc chọn C. ifconfig eth0:0 192.168.10.5].

### Câu 134

Phương thức tạo nhiều địa chỉ IP trên card mạng được gọi là…

- **A. IP alias**
- B. IP config
- C. IP add
- D. IP address

> **Đáp án đúng:** **A.** IP alias
> *Căn cứ:* Cơ chế gắn nhiều địa chỉ IP lên cùng một giao diện mạng vật lý (ví dụ `eth0:0`, `eth0:1`) trong Linux/Unix gọi là IP alias (IP aliasing).

### Câu 135

Trong hệ thống Linux, Anh/Chị dùng lệnh ... để xem hạn ngạch đĩa đã cấp cho nhóm group1.

- A. quota -group1
- **B. repquota -g group1**
- C. quotaon -group1
- D. showquota -g group1

> **Đáp án đúng:** **B.** repquota -g group1
> *Căn cứ:* Lệnh `repquota` dùng để báo cáo thông tin hạn ngạch đĩa (quota) đã cấp, với tùy chọn `-g` dành cho nhóm (trong thực tế quản trị dùng `repquota -g <filesystem>` hoặc `quota -g group1`, còn các phương án còn lại đều sai tên/cú pháp lệnh).

### Câu 136

Trong hệ điều hành Unix/Linux, chức năng của lớp vỏ (shell) là để

- A. Xác thực người dùng hợp lệ
- **B. Thông dịch câu lệnh người dùng**
- C. Cấp phát bộ nhớ cho các chương trình ngd
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thông dịch câu lệnh người dùng
> *Căn cứ:* Shell là trình thông dịch dòng lệnh làm trung gian giữa người dùng và nhân hệ điều hành; việc cấp phát bộ nhớ do nhân đảm nhiệm.

### Câu 137

Tham số PPID dùng để chỉ:

- A. Properly process ID
- **B. Parent process ID**
- C. Papa Process ID
- D. Không cái nào đúng

> **Đáp án đúng:** **B.** Parent process ID
> *Căn cứ:* Trong Linux/Unix, `PPID` là viết tắt của Parent Process ID, cho biết mã định danh của tiến trình cha đã tạo ra tiến trình hiện tại.

### Câu 138

Phần quan trọng nhất của hệ điều hành Linux là:

- A. File System
- B. Services
- **C. Kernel : nhân**
- D. Shell : vỏ

> **Đáp án đúng:** **C.** Kernel : nhân
> *Căn cứ:* Kernel (nhân) là thành phần cốt lõi quan trọng nhất của hệ điều hành Linux, trực tiếp quản lý phần cứng, bộ nhớ, CPU, tiến trình và hệ thống tệp.

### Câu 139

Để xem các tiến trình hiện có trong hệ thống Linux ta dùng lệnh nào

- A. Lệnh ls
- **B. Lệnh ps**
- C. Lệnh cs
- D. Lệnh ds

> **Đáp án đúng:** **B.** Lệnh ps
> *Căn cứ:* Lệnh `ps` (process status) hiển thị danh sách và thông tin các tiến trình đang chạy trong hệ thống (`ls` dùng để liệt kê tệp/thư mục; `cs` và `ds` không phải lệnh chuẩn).

### Câu 140

Để thực hiện phân giải ngược cho các máy thuộc mạng 192.168.20.0, ta cần định nghĩa zone có tên?

- A. 192.168.20.in-addr.arpa
- B. 192.168.20.0.in-addr.arpa
- **C. 20.168.192.in-addr.arpa**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** 20.168.192.in-addr.arpa
> *Căn cứ:* Trong DNS phân giải ngược (reverse zone) IPv4 thuộc tên miền `in-addr.arpa`, phần địa chỉ mạng `192.168.20` phải viết theo thứ tự các octet đảo ngược thành `20.168.192.in-addr.arpa`.

### Câu 141

Để xem trạng thái các port đang mở của một máy Linux ta sử dụng lệnh nào trong các lệnh sau đây

- A. ipconfig
- B. ifconfig
- **C. netstat**
- D. route

> **Đáp án đúng:** **C.** netstat
> *Căn cứ:* Lệnh `netstat` (ví dụ `netstat -tuln`) hiển thị các kết nối mạng và trạng thái các cổng (port) đang mở; `ifconfig` cấu hình card mạng, `route` xem/sửa bảng định tuyến, còn `ipconfig` là lệnh trên Windows.

### Câu 142

Phát biểu nào sau đây là đúng?

- **A. Master Name Server lưu dữ liệu ngay tại máy tính, Slave Name Server copy dữ liệu từ Master Name Server**
- B. Secondary Name Server lưu dữ liệu ngay tại máy tính, Primary Name Server copy dữ liệu từ Secondary Name Server
- C. Secondary Name Server và Primary Name Server cùng lưu dữ liệu tại máy tính
- D. Secondary Name Server và Primary Name Server cùng copy dữ liệu từ một máy tính khác

> **Đáp án đúng:** **A.** Master Name Server lưu dữ liệu ngay tại máy tính, Slave Name Server copy dữ liệu từ Master Name Server
> *Căn cứ:* Trong cấu hình DNS (BIND), Master (Primary) Name Server lưu trữ trực tiếp tệp dữ liệu zone gốc, còn Slave (Secondary) Name Server đồng bộ bản sao dữ liệu từ Master Name Server qua cơ chế zone transfer.

### Câu 143

Trong vi, để thoát không cần hỏi lại ta phải dùng lệnh nào :

- **A. ESC-:q!**
- B. ESC-wq
- C. ESC-w!
- D. ESC-!

> **Đáp án đúng:** **A.** ESC-:q!
> *Căn cứ:* Trong trình soạn thảo `vi`, nhấn `ESC` để chuyển về chế độ lệnh rồi nhập `:q!` sẽ thoát ngay lập tức và bỏ qua các thay đổi chưa lưu mà không hỏi lại.

### Câu 144

Quota được dùng để…

- A. Hiển thị việc sử dụng không gian lưu trữ
- **B. Giới hạn không gian lưu trữ**
- C. A và B đều đúng
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** Giới hạn không gian lưu trữ
> *Căn cứ:* Disk quota là cơ chế quản trị nhằm giới hạn dung lượng lưu trữ (và số lượng tệp/inode) tối đa mà người dùng hoặc nhóm được phép sử dụng trên phân vùng đĩa.

### Câu 145

Hãy cho biết chương trình sau đây xuất ra nội dung nào đúng :

```bash
#!/bin/sh
myvar="Chao ban"
echo $myvar
echo 'message : $myvar'
echo "message : $myvar"
echo "message :\$myvar"
echo “Nhap noi dung text”
read myvar
echo '$myvar' se la $myvar
exit 0
```

a. Chao ban message : `$mayvar` message : Chao ban message : `$myvar` Nhap noi dung text Mot ngay dep troi `$myvar` se la Mot ngay dep troi

b. message : `$mayvar` Chao ban message : Chao ban message : `$myvar` Nhap noi dung text Mot ngay dep troi `$myvar` se la Mot ngay dep troi

c. Nhap noi dung text message : `$mayvar` message : Chao ban message : `$myvar` Chao ban Mot ngay dep troi `$myvar` se la Mot ngay dep troi

d. Chao ban Nhap noi dung text message : `$mayvar`

- **A. message : `$myvar`**
- B. message : Chao ban
- C. Mot ngay dep troi
- D. `$myvar` se la Mot ngay dep troi

> **Đáp án đúng:** **A.** message : `$myvar`
> *Căn cứ:* Khi chạy script và nhập `"Mot ngay dep troi"`, đầu ra chuẩn gồm 7 dòng lần lượt là: (1) `Chao ban` (`echo $myvar` mở rộng biến); (2) `message : $myvar` (dấu nháy đơn giữ nguyên chuỗi literal); (3) `message : Chao ban` (dấu nháy kép mở rộng biến `$myvar`); (4) `message :$myvar` (`\$` thoát ký tự `$` trong nháy kép); (5) `Nhap noi dung text` (lời nhắc trước `read myvar`); (6) `Mot ngay dep troi` (chuỗi người dùng nhập vào); (7) `$myvar se la Mot ngay dep troi` (`'$myvar'` giữ nguyên literal, còn `$myvar` ngoài nháy được thay bằng giá trị vừa đọc). Lưu ý: do lỗi tách dòng khi trích xuất từ trang nguồn nên 4 phương án gốc `a`–`d` (tương ứng đáp án đầy đủ là `a`, dù đề gốc gõ nhầm `$mayvar`) bị gộp vào phần đề bài và các dòng rời bị tách thành A/B/C/D.

### Câu 146

Trên các ổ đĩa Linux nên cài hệ thống file

- A. FAT 32
- B. NTFS
- **C. ext4**
- D. xfs

> **Đáp án đúng:** **C.** ext4
> *Căn cứ:* ext4 là hệ thống file chuẩn, mặc định của nhiều bản phân phối Linux, hỗ trợ đầy đủ phân quyền và nhật ký (journaling). FAT32 và NTFS là hệ thống file của Windows, không hỗ trợ đầy đủ phân quyền Linux.

### Câu 147

Câu lệnh dùng để xóa thư mục trong Unix/Linux

- **A. rmdir**
- B. deldir
- C. rd
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** rmdir
> *Căn cứ:* Lệnh `rmdir` dùng để xóa thư mục rỗng trong Unix/Linux (`deldir` không tồn tại, `rd` là lệnh của DOS/Windows).

### Câu 148

Unix là hệ điều hành

- A. Được phát triển bằng mã máy
- **B. Hỗ trợ đa nhiệm và đa người dùng**
- C. Dành cho máy chủ của Solaris

> **Đáp án đúng:** **B.** Hỗ trợ đa nhiệm và đa người dùng
> *Căn cứ:* Unix được viết chủ yếu bằng ngôn ngữ C (không phải thuần mã máy) và được thiết kế ngay từ đầu để hỗ trợ đa nhiệm (multitasking) và đa người dùng (multi-user) trên nhiều kiến trúc phần cứng khác nhau.

### Câu 149

Những gì bạn phải chạy lệnh để cập nhật cơ sở dữ liệu được sử dụng bởi lệnh whatis?

- **A. makewhatis**
- B. updatedb
- C. make whatisdb
- D. The database is updated automaticly

> **Đáp án đúng:** **A.** makewhatis
> *Căn cứ:* Trên các bản Linux/Unix truyền thống, lệnh `makewhatis` tạo và cập nhật cơ sở dữ liệu tóm tắt trang hướng dẫn cho lệnh `whatis` và `apropos` (`updatedb` dùng cho `locate`).

### Câu 150

Mỗi tiến trình chạy trong hệ thống Linux được đặc trưng bởi :

- **A. PID**
- B. PUID
- C. PGUID
- D. GUID

> **Đáp án đúng:** **A.** PID
> *Căn cứ:* Mỗi tiến trình đang chạy trong hệ thống Linux được nhân gán một mã số định danh duy nhất gọi là `PID` (Process ID).

### Câu 151

Lệnh nào cho phép ta tạo một account user mới trên hệ thống

- A. Lệnh adduser
- B. Lệnh useradd
- C. lệnh passwd
- **D. Câu a và b đúng**

> **Đáp án đúng:** **D.** Câu a và b đúng
> *Căn cứ:* Trên Linux, cả `adduser` và `useradd` đều dùng để tạo tài khoản người dùng mới trên hệ thống, còn `passwd` dùng để thiết lập hoặc đổi mật khẩu.

### Câu 152

Thư mục lost+found chứa các file

- A. do người dùng xóa
- B. dùng làm nháp trong quá trình chạy của hệ điều hành
- **C. bị hư hỏng do lỗi hệ thống file**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** bị hư hỏng do lỗi hệ thống file
> *Căn cứ:* Khi công cụ kiểm tra và sửa lỗi `fsck` phục hồi các tệp hoặc phân đoạn dữ liệu bị mất liên kết do lỗi hệ thống file trên phân vùng ext2/ext3/ext4, chúng được đặt vào thư mục `lost+found`.

### Câu 153

Giả sử ta muốn thêm vào bảng routing một con đường mới: qua mạng 192.168.10.0/24 thì phải qua gateway 172.16.10.140 ta làm cách nào:

- **A. route add –net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.140**
- B. route add –net 192.168.10.0 mask 255.255.255.0 gw 172.16.10.140 netmask 255.255.255.0
- C. route add -- net 192.168.10.0/25 gw 172.16.10.140
- D. route add –net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.0

> **Đáp án đúng:** **A.** route add –net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.140
> *Căn cứ:* Cú pháp đúng của lệnh `route` là chỉ rõ mạng đích (`-net 192.168.10.0`), mặt nạ mạng (`netmask 255.255.255.0`) và gateway đích xác (`gw 172.16.10.140`). B sai từ khóa `mask` và lặp `netmask`, C sai tiền tố `/25`, D sai IP gateway `172.16.10.0`.

### Câu 154

Để thiết lập địa chỉ IP cho card mạng eth0 dùng lệnh ifconfig, ta phải thực hiện lệnh nào sau đây

- A. ifconfig eth0 172.16.10.11/ 255.255.255.0
- **B. ifconfig eth0 172.16.10.11 netmask 255.255.255.0**
- C. ifconfig eth0 172.16.10.11 mask 255.255.255.0
- D. ifconfig eth0 172.16.10.11 subnet 255.255.255.0

> **Đáp án đúng:** **B.** ifconfig eth0 172.16.10.11 netmask 255.255.255.0
> *Căn cứ:* Lệnh `ifconfig` dùng từ khóa `netmask` trước địa chỉ subnet mask (`ifconfig <interface> <IP> netmask <subnet_mask>`); `mask`, `subnet` và `/ 255.255.255.0` đều không hợp lệ.

### Câu 155

Run level nào là shutdown và halt hệ thống

- A. Level 6
- **B. Level 0**
- C. Level 3
- D. Level 5

> **Đáp án đúng:** **B.** Level 0
> *Căn cứ:* Trong SysV init của Linux, Run level `0` dùng để tắt máy và dừng toàn bộ hệ thống (shutdown/halt).

### Câu 156

Các file cấu hình của Linux ngầm định được đặt vào thư mục

- A. /dev
- **B. /etc**
- C. /var
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** /etc
> *Căn cứ:* Theo chuẩn phân cấp hệ thống tệp FHS của Linux, thư mục `/etc` chứa các tệp cấu hình hệ thống và ứng dụng (`/dev` chứa tệp thiết bị, `/var` chứa dữ liệu biến đổi như log).

### Câu 157

Cấu trúc inode trong extfs, bao gồm:

- A. 10 con trỏ
- B. 13 con trỏ
- C. 16 con trỏ
- **D. Không câu nào đúng**

> **Đáp án đúng:** **D.** Không câu nào đúng
> *Căn cứ:* Cấu trúc inode chuẩn của hệ thống tệp họ ext (ext2/ext3/ext4 truyền thống) gồm 15 con trỏ khối dữ liệu (12 trực tiếp, 1 gián tiếp cấp 1, 1 gián tiếp cấp 2 và 1 gián tiếp cấp 3), không phải 10, 13 hay 16 con trỏ.

### Câu 158

Phiên bản Linux do công ty RedHat phát hành là

- **A. Fedora**
- B. sLackWare
- C. SuSE
- D. Knoppix

> **Đáp án đúng:** **A.** Fedora
> *Căn cứ:* Fedora là bản phân phối Linux do cộng đồng Fedora phát triển với sự tài trợ và bảo trợ trực tiếp từ Red Hat; Slackware, SUSE và Knoppix là các bản phân phối độc lập khác.

### Câu 159

Lệnh gì được sử dụng để loại bỏ một gói RPM từ Linux?

- A. rm-rf
- B. rpm-m
- C. rpm-remove
- **D. rpm-e**

> **Đáp án đúng:** **D.** rpm-e
> *Căn cứ:* Trong trình quản lý gói `rpm`, tùy chọn `-e` (`--erase`) dùng để gỡ bỏ gói phần mềm; lệnh chuẩn thực tế cần có khoảng trắng là `rpm -e <tên_gói>` (`rpm-e` trong đề bị gõ dính thiếu dấu cách).

### Câu 160

Để ghi chú trong đoạn mã vỏ (shell), người lập trình sử dụng cách sau

- **A. #Đây là đoạn ghi chú**
- B. !Đây là đoạn ghi chú
- C. //Đây là đoạn ghi chú
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** #Đây là đoạn ghi chú
> *Căn cứ:* Trong shell script (`sh`/`bash`), dấu `#` bắt đầu một chú thích (comment) kéo dài đến hết dòng (`//` dùng trong C/Java/JS).

### Câu 161

Để xem hướng dẫn cách dùng lệnh ls, ta thực hiện lệnh:

- A. help ls
- B. list ls
- **C. man ls**
- D. doc ls

> **Đáp án đúng:** **C.** man ls
> *Căn cứ:* Lệnh `man` (manual) dùng để tra cứu trang hướng dẫn chi tiết của lệnh trong Unix/Linux, nên `man ls` hiển thị tài liệu hướng dẫn lệnh `ls`.

### Câu 162

Ký hiệu nào sau đây cho biết kết quả thực hiện của câu lệnh vỏ

- A. `$`
- **B. ?**
- C. !
- D. ~

> **Đáp án đúng:** **B.** ?
> *Căn cứ:* Trong Shell Linux, biến đặc biệt `$?` lưu mã trạng thái thoát (exit status: `0` là thành công, khác `0` là lỗi) của câu lệnh vừa chạy gần nhất [Đề gốc chọn A. `$`].

### Câu 163

Trên mỗi ổ đĩa cứng, người quản trị Linux cần phải gán thư mục gốc cho các ổ đĩa này

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Linux chỉ có một thư mục gốc duy nhất là `/`; các ổ đĩa hoặc phân vùng bổ sung được gắn kết (mount) vào các thư mục con trong cây thư mục `/` chứ không gán thư mục gốc riêng cho từng ổ đĩa.

### Câu 164

Với máy tính có 4GB bộ nhớ chính, dung lượng phân vùng swap nên có

- **A. 4GB**
- B. 6GB
- C. 8GB
- D. 16GB

> **Đáp án đúng:** **A.** 4GB
> *Căn cứ:* Theo khuyến nghị chuẩn của Red Hat/Linux đối với máy có RAM từ 2GB–8GB, dung lượng phân vùng swap nên bằng dung lượng RAM (`4GB`) [Đề gốc chọn C. 8GB theo quy tắc cũ 2×RAM].

### Câu 165

Câu lệnh soạn thảo file cấu hình dhcpd.conf

- A. vm dhcpd.conf
- B. edit dhcpd.conf
- C. notepad dhcpd.conf
- **D. nano dhcpd.conf**

> **Đáp án đúng:** **D.** nano dhcpd.conf
> *Căn cứ:* `nano` là trình soạn thảo văn bản dòng lệnh chuẩn trên Linux; `notepad` thuộc Windows, `edit` thuộc MS-DOS, còn `vm` không phải trình soạn thảo (`vi`/`vim` mới đúng).

### Câu 166

Giao thức Internet dùng cho dịch vụ kết nối thiết bị đầu cuối từ xa

- A. UDP
- B. RAS
- C. FTP
- **D. TELNET**

> **Đáp án đúng:** **D.** TELNET
> *Căn cứ:* TELNET là giao thức tầng ứng dụng dùng để kết nối và điều khiển phiên thiết bị đầu cuối (terminal) từ xa qua mạng (`FTP` truyền tệp, `UDP` là giao thức giao vận, `RAS` là dịch vụ truy cập từ xa).

### Câu 167

Puppet là bộ phần mềm hỗ trợ việc quản trị cấu hình hệ thống dành riêng cho Linux

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Puppet là công cụ quản trị cấu hình tự động đa nền tảng, hỗ trợ cả Linux, các hệ điều hành Unix/macOS và Windows chứ không chỉ dành riêng cho Linux.

### Câu 168

Trong Linux thư mục ngầm định chứa các file và thư mục riêng của người dùng là

- A. /user
- **B. /home**
- C. /users
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **B.** /home
> *Căn cứ:* Theo chuẩn cấu trúc thư mục FHS của Linux, `/home` là thư mục mặc định chứa thư mục cá nhân (`/home/<username>`) của người dùng thông thường.

### Câu 169

Để đảm bảo hiệu năng hoạt động, giao diện đồ họa người dùng của HĐH Linux được cài đặt vào:

- A. Nhân (kernel)
- **B. Ứng dụng người dùng (application programs)**
- C. Phần cứng (hard ware)
- D. Vỏ (shell)

> **Đáp án đúng:** **B.** Ứng dụng người dùng (application programs)
> *Căn cứ:* Trong kiến trúc Linux, giao diện đồ họa người dùng (X11/Wayland, GNOME, KDE...) chạy ở không gian người dùng dưới dạng các ứng dụng (application programs) chứ không tích hợp vào nhân (kernel), giúp hệ thống gọn nhẹ và ổn định.

### Câu 170

Để xem các thông tin về bảng routing trong hệ thống Linux ta sử dụng lệnh nào trong các lệnh sau đây

- A. ifconfig
- B. netstat -nr
- C. route –n
- **D. b và c đúng**

> **Đáp án đúng:** **D.** b và c đúng
> *Căn cứ:* Cả `netstat -nr` (`-r` xem bảng định tuyến, `-n` hiển thị dạng số IP) và `route -n` đều dùng để xem bảng định tuyến trên Linux (`ifconfig` chỉ quản lý cấu hình giao diện mạng).

### Câu 171

Để thay đổi tên đăng nhập của tài khoản `"user"` thành `"newuser"`, ta dùng lệnh?

- A. `userchange -name newuser user`
- B. `passwd -n newuser user`
- **C. `usermod -l newuser user`**
- D. `usermod -m user newuser`

> **Đáp án đúng:** **C.** `usermod -l newuser user`
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã sửa lỗi đánh máy đề gốc] Lệnh chuẩn trong Linux là `usermod -l newuser user` (tùy chọn `-l` đổi login name; đã sửa lỗi đánh máy `usermode` -> `usermod` từ đề gốc). (`L059`)

### Câu 172

Dấu đợi lệnh… cho người dùng quản trị

- **A. #**
- B. `$`
- C. %
- D. &

> **Đáp án đúng:** **A.** #
> *Căn cứ:* Theo quy ước mặc định của shell Unix/Linux, dấu nhắc lệnh `#` biểu thị người dùng quản trị (`root`), còn `$` biểu thị người dùng thông thường.

### Câu 173

Khi tạo một tài khoản người dùng, thông tin nào bắt buộc phải được cung cấp?

- A. Tên đầy đủ (Full Name)
- **B. Tên đăng nhập**
- C. Mã nhận diện tài khoản (UID)
- D. Shell

> **Đáp án đúng:** **B.** Tên đăng nhập
> *Căn cứ:* Khi tạo tài khoản (vd: useradd), thông tin bắt buộc duy nhất là tên đăng nhập. UID được hệ thống tự cấp nếu không khai báo; tên đầy đủ và shell là tùy chọn (shell có giá trị mặc định).

### Câu 174

Lệnh nào sau đây dùng để chuyển sang người dùng khác

- A. #man
- B. #hostName
- **C. #su**
- D. #lilo

> **Đáp án đúng:** **C.** #su
> *Căn cứ:* Lệnh `su` (switch user / substitute user) dùng để chuyển sang phiên làm việc của tài khoản người dùng khác (mặc định là `root` nếu không truyền tên tài khoản).

### Câu 175

Linux dựa trên nền tảng của hệ điều hành…

- A. MS DOS
- B. WINDOW XP
- **C. UNIX**
- D. WINDOW SERVER 2003

> **Đáp án đúng:** **C.** UNIX
> *Căn cứ:* Nhân Linux được xây dựng dựa trên kiến trúc, thiết kế và chuẩn giao diện lập trình POSIX của hệ điều hành UNIX.

### Câu 176

NAGIOS là bộ phần mềm mã nguồn mở, được thiết kế để chạy trên nền Linux, cho phép

- A. Giám sát hạ tầng hệ thống và mạng
- B. Giám sát các tài nguyên trên máy trạm
- C. Giám sát các dịch vụ mạng
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Nagios là hệ thống giám sát mã nguồn mở chạy trên Linux, cho phép giám sát toàn diện hạ tầng mạng, các dịch vụ mạng (HTTP, DNS, SSH, SMTP...) và tài nguyên hệ thống trên máy chủ/máy trạm.

### Câu 177

Để thiết lập địa chỉ IP cho một máy Linux ta sử dụng lệnh nào trong các lệnh sau đây

- A. ipconfig
- **B. ifconfig**
- C. netstat
- D. route

> **Đáp án đúng:** **B.** ifconfig
> *Căn cứ:* Lệnh `ifconfig` dùng để cấu hình địa chỉ IP, subnet mask và bật/tắt giao diện mạng trên Linux (`ipconfig` là lệnh của Windows, `netstat` xem kết nối/port, `route` chỉnh bảng định tuyến).

### Câu 178

Để hệ thống Linux hỗ trợ đa người dùng, cần khởi tạo hệ thống chạy ở cấp độ

- A. 0
- B. 1
- **C. 2**
- D. Khách

> **Đáp án đúng:** **C.** 2
> *Căn cứ:* Trong SysV init của Linux, Run level `0` là tắt máy, `1` là chế độ đơn người dùng (single-user), còn từ Run level `2` trở lên (`2`, `3`, `5`) hệ thống hỗ trợ chế độ đa người dùng (multi-user).

### Câu 179

Câu lệnh để xóa file trong Linux

- A. del
- **B. rm**
- C. erase
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** rm
> *Căn cứ:* Lệnh `rm` (remove) dùng để xóa tệp trong Linux/Unix (`del` và `erase` là lệnh của DOS/Windows).

### Câu 180

Chương trình soạn thảo nào sau đây không sử dụng giao diện đồ hoạ

- A. emacs
- B. latex
- **C. vi**
- D. kword

> **Đáp án đúng:** **C.** vi
> *Căn cứ:* `vi` là trình soạn thảo văn bản thuần giao diện dòng lệnh (console/terminal); `emacs` có giao diện đồ họa, `kword` là trình xử lý văn bản đồ họa của KDE, còn `latex` là hệ thống sắp chữ tài liệu.

### Câu 181

FSF là chữ viết tắt của

- A. Free Software First
- **B. Free Software Foundation**
- C. Free Software File
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Free Software Foundation
> *Căn cứ:* FSF là viết tắt của Free Software Foundation (Quỹ Phần mềm Tự do), tổ chức do Richard Stallman sáng lập năm 1985 để bảo trợ dự án GNU và phong trào phần mềm tự do.

### Câu 182

Tác giả của phiên bản hệ điều hành Linux đầu tiên là ?

- A. Bill Gates
- **B. Linus Torvalds**
- C. Alan Turing
- D. Pascal

> **Đáp án đúng:** **B.** Linus Torvalds
> *Căn cứ:* Linus Torvalds là người viết và phát hành phiên bản nhân Linux đầu tiên (v0.01) vào năm 1991.

### Câu 183

Dấu đợi lệnh…. cho người dùng không phải là quản trị

- A. #
- **B. `$`**
- C. %
- D. &

> **Đáp án đúng:** **B.** `$`
> *Căn cứ:* Trong shell Unix/Linux, dấu nhắc lệnh mặc định `$` biểu thị tài khoản người dùng thông thường (không phải `root` — tài khoản quản trị dùng dấu `#`).

### Câu 184

Hệ thống Linux có mấy Run Level chính

- **A. Có 7 Run Level**
- B. Có 6 Run Level
- C. Có 5 Run Level
- D. Có 4 Run Level

> **Đáp án đúng:** **A.** Có 7 Run Level
> *Căn cứ:* Hệ thống SysV init của Linux có 7 Run level chính được đánh số từ `0` đến `6` (0: halt, 1: single-user, 2–3: multi-user text, 4: tùy biến/chưa dùng, 5: multi-user có đồ họa X11, 6: reboot).

### Câu 185

Ở run level nào hệ thống không đòi hỏi ta phải nhập username password để login?

- **A. Level 1**
- B. Level 3
- C. Level 5
- D. Không có level nào

> **Đáp án đúng:** **A.** Level 1
> *Căn cứ:* [Quá trình khởi động & Runlevel — Đã chuẩn hóa đáp án] Trong hệ thống Linux SysVinit truyền thống (đặc biệt dòng Red Hat Linux của bộ đề này), Runlevel `1` (Single-user / chế độ bảo trì đơn người dùng) mở thẳng root shell mà không chạy tiến trình đăng nhập `login`/`mingetty`, nên không yêu cầu nhập username/password (một số bản phân phối mới cấu hình `sulogin` mới hỏi mật khẩu `root`; đề gốc bỏ trống đáp án). (`L029`)

### Câu 186

Emacs là một chương trình:

- A. soạn thảo văn bản
- B. Công cụ lập trình
- C. Email client
- **D. Tất cả các tính năng trên**

> **Đáp án đúng:** **D.** Tất cả các tính năng trên
> *Căn cứ:* [Trình soạn thảo vi / Emacs — Đã đính chính đáp án gốc] GNU Emacs là môi trường mở rộng hỗ trợ soạn thảo văn bản, lập trình, đọc email (Gnus) và nhiều tác vụ khác. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L032`)

### Câu 187

Tập tin nào được sử dụng để thay đổi mức thi hành mặc định (default runlevel)?

- A. `/etc/grub.conf`
- B. `/etc/runlevel`
- **C. `/etc/inittab`**
- D. `/etc/init.conf`

> **Đáp án đúng:** **C.** `/etc/inittab`
> *Căn cứ:* [Quá trình khởi động & Runlevel] Trong hệ thống SysVinit, dòng `id:X:initdefault:` trong `/etc/inittab` quy định runlevel mặc định. (`L082`)

### Câu 188

Theo khuyến nghị phân vùng truyền thống (gồm phân vùng gốc và phân vùng swap riêng), cần tạo ít nhất bao nhiêu partition khi cài đặt LINUX?

- A. 1
- **B. 2**
- C. Lớn hơn 2

> **Đáp án đúng:** **B.** 2
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Theo khuyến nghị truyền thống của giáo trình gồm tối thiểu 2 phân vùng: gốc (`/`) và bộ nhớ ảo (`swap`); về mặt kỹ thuật nhân Linux vẫn có thể chạy chỉ với `1` phân vùng `/` (dùng swapfile hoặc không swap). (`L105`)

## Chương 6: Cài đặt và quản trị các thành phần cơ bản của Linux/Unix

### Câu 189

Lệnh nào tương đương với lệnh sau `"mkdir -p /file/doc/priv"`?

- **A. `mkdir --parents /file/doc/priv`**
- B. `mkdir /file /doc /priv`
- C. `mkdir /priv /doc /file`
- D. `mkdir -p /priv/doc/file`

> **Đáp án đúng:** **A.** `mkdir --parents /file/doc/priv`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã sửa lỗi đánh máy đề gốc] Tùy chọn dài tương đương với `-p` của lệnh `mkdir` là `--parents` và giữ đúng đường dẫn `/file/doc/priv` (đề gốc in nhầm thành `--parent /priv/doc/file`). (`L072`)

### Câu 190

Khi áp dụng Quota cho thư mục nào thì thư mục đó phải là một …

- **A. Partition**
- B. Group
- C. User
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Partition
> *Căn cứ:* Trong Linux, hạn ngạch đĩa (disk quota) chỉ được thiết lập ở cấp hệ thống tệp/phân vùng (`Partition`) thông qua tùy chọn gắn kết trong `/etc/fstab`, không áp dụng trực tiếp cho thư mục đơn lẻ.

### Câu 191

Dòng thông tin cấu hình `"/dev/sda1 / ext4 defaults"` cho biết:

- A. Phân vùng thứ nhất được gắn vào thư mục gốc
- B. Hệ thống file được dùng là hệ thống file mở rộng của Linux
- C. Mặc định người dùng bình thường không được phép truy nhập vào phân vùng này
- **D. Cả A và B đều đúng**

> **Đáp án đúng:** **D.** Cả A và B đều đúng
> *Căn cứ:* [Đã chuẩn hóa đáp án] Trong dòng `/dev/sda1 / ext4 defaults`, `/dev/sda1` gắn vào thư mục gốc `/` (A đúng) và `ext4` là hệ thống file mở rộng Fourth Extended Filesystem của Linux (B cũng đúng), nên chuẩn hóa phương án D thành `Cả A và B đều đúng` (đề gốc chỉ chọn A). (`H6-24`)

### Câu 192

Điều nào sau đây sẽ cải thiện khả năng của bạn để cung cấp hỗ trợ cho người sử dụng?

- A. Tạo thư mục chứa các hướng dẫn để sử dụng tất cả các ứng dụng được cài đặt.
- **B. Bất cứ khi nào một người dùng có một vấn đề nên sửa chữa nó**
- C. Sử dụng nhiều kỹ thuật, ngôn ngữ càng tốt khi giải thích những gì đã đi sai.
- D. Tất cả đều không đúng

> **Đáp án đúng:** **B.** Bất cứ khi nào một người dùng có một vấn đề nên sửa chữa nó
> *Căn cứ:* Trong hỗ trợ người dùng, việc tiếp nhận và xử lý kịp thời các sự cố phát sinh giúp đảm bảo công việc thông suốt và nâng cao chất lượng hỗ trợ (tránh lạm dụng thuật ngữ kỹ thuật gây khó hiểu như phương án C).

### Câu 193

Bạn có một máy tính và đang cài Windows98 và muốn cài thêm Linux trên đó song bạn không còn đủ không gian đĩa cứng để cài đặt. Bằng cách nào tối ưu nhất bạn có thể thực hiện công việc trên

- **A. Sử dụng Disk Manager để thay đổi lại kích thước (resize ) của partition chứa Windows 98.**
- B. Phân hoạch lại đĩa cứng từ đầu; cài lại Windows 98 và sau đó cài Linux.
- C. Không thể cài Windows 98 và Linux trên cùng một máy tính.
- D. Tạo một directory trong Windows 98 và cài Linux vào directory này.

> **Đáp án đúng:** **A.** Sử dụng Disk Manager để thay đổi lại kích thước (resize ) của partition chứa Windows 98.
> *Căn cứ:* Dùng công cụ quản lý phân vùng (Disk Manager) để thu nhỏ (`resize`) phân vùng Windows 98 hiện có nhằm tạo vùng trống chưa phân bổ để cài thêm Linux là giải pháp tối ưu giúp giữ nguyên hệ điều hành và dữ liệu cũ.

### Câu 194

Để liệt kê các file ẩn trong thư mục hiện hành theo ta dùng lệnh ls với tham số

- A. –b
- **B. –a**
- C. –l
- D. –n

> **Đáp án đúng:** **B.** –a
> *Căn cứ:* Tham số `-a` (`--all`) của lệnh `ls` dùng để liệt kê tất cả các tệp và thư mục bao gồm cả tệp ẩn (bắt đầu bằng dấu `.`); `-l` xem chi tiết, `-n` hiển thị UID/GID dạng số, `-b` thoát ký tự không in được.

### Câu 195

Làm thế nào để đọc một đĩa mềm trong Linux

- **A. mount /dev/fd0**
- B. mount /dev/cdrom
- C. Không cần làm gì cả, chỉ việc đọc từ ổ a:
- D. cd /mnt/floppy

> **Đáp án đúng:** **A.** mount /dev/fd0
> *Căn cứ:* Trong Linux, ổ đĩa mềm đầu tiên được đại diện bởi tệp thiết bị `/dev/fd0` và cần được gắn kết bằng lệnh `mount /dev/fd0` trước khi truy cập đọc dữ liệu.

### Câu 196

Tập tin script nào chứa khai báo định tuyến?

- A. /etc/sysconfig/network
- B. /etc/sysconfig/route
- **C. /etc/sysconfig/static-routes**
- D. /etc/sysconfig/network-scripts/routes

> **Đáp án đúng:** **C.** /etc/sysconfig/static-routes
> *Căn cứ:* Trên các bản phân phối họ Red Hat/CentOS truyền thống, tệp `/etc/sysconfig/static-routes` chứa khai báo các tuyến định tuyến tĩnh được nạp khi khởi động mạng.

### Câu 197

Để khóa tài khoản `"user"`, ta dùng lệnh?

- A. `usermod -L user`
- B. `passwd -l user`
- C. A và B đều sai
- **D. A và B đều đúng**

> **Đáp án đúng:** **D.** A và B đều đúng
> *Căn cứ:* [Quyền hạn & Tài khoản] Cả `usermod -L` và `passwd -l` đều thêm dấu `!` vào đầu chuỗi mật khẩu trong `/etc/shadow` để khóa đăng nhập bằng mật khẩu. (`L080`)

### Câu 198

Bạn Dung có username là sapa. Bạn ấy nói rằng quên mật khẩu đăng nhập. Lệnh nào sẽ giúp bạn Dung reset lại mật khẩu của mình.

- A. passwd Dung
- B. resetpassw
- C. su sapa
- **D. passwd sapa**

> **Đáp án đúng:** **D.** passwd sapa
> *Căn cứ:* Quản trị viên dùng lệnh `passwd <username>` (cụ thể là `passwd sapa`) để đặt lại mật khẩu cho tài khoản có tên đăng nhập `sapa` (không dùng tên riêng `Dung`).

### Câu 199

Để sao chép tất cả nội dung có trong thư mục /dir vào thư mục /tmp, thi hành lệnh:

- A. cp –r /dir/* /tmp
- **B. cp –a /dir/* /tmp**
- C. cp --parents /dir/* /tmp
- D. Tất cả đều đúng

> **Đáp án đúng:** **B.** cp –a /dir/* /tmp
> *Căn cứ:* `cp --parents` không kèm `-r` sẽ bỏ qua các thư mục con và tạo thêm cấp `/tmp/dir/...` nên D sai; `cp -a` (archive) sao chép đệ quy toàn bộ nội dung đồng thời bảo toàn quyền, thuộc tính và liên kết mềm `[Đề gốc chọn D. Tất cả đều đúng]`.

### Câu 200

Điều gì xảy ra với một tiến trình khi ta kill tiến trình cha của nó

- **A. Không có gì ảnh hưởng**
- B. Tiến trình con sẽ chết theo
- C. Chương trình sẽ đọc lại file cấu hình
- D. Sẽ có một tiến trình con mới sinh ra

> **Đáp án đúng:** **A.** Không có gì ảnh hưởng
> *Căn cứ:* Trên Linux/Unix, khi tiến trình cha bị kết thúc độc lập, tiến trình con không tự chết mà trở thành tiến trình mồ côi (orphan) được `init`/`systemd` (`PID 1`) tiếp nhận quản lý `[Đề gốc chọn B. Tiến trình con sẽ chết theo]`.

### Câu 201

Phần mềm quản lý khởi động khi cài Ubuntu 14.0 là

- A. Boot
- **B. Grub**
- C. Init
- D. Upstart

> **Đáp án đúng:** **B.** Grub
> *Căn cứ:* Ubuntu (bao gồm bản 14.04) sử dụng `GRUB` (GRand Unified Bootloader) làm trình quản lý khởi động mặc định; `Init` và `Upstart` là trình quản lý tiến trình/dịch vụ sau khi nhân khởi động.

### Câu 202

Lệnh nào dùng để liệt kê danh sách tất cả các tập tin có tên phần mở rộng không chứa các ký tự trong khoảng từ “x” đến “w” trong thư mục hiện hành

- A. ls *.!x | .!w
- **B. ls *.[!x-w]**
- C. ls ! *.[xz]
- D. ls *.[!xw]

> **Đáp án đúng:** **B.** ls *.[!x-w]
> *Căn cứ:* Trong globbing của shell, `[!x-w]` khớp một ký tự không nằm trong đoạn từ `x` đến `w`, nên `ls *.[!x-w]` tương ứng với yêu cầu đề bài (dù theo bảng mã ASCII khoảng `x-w` viết ngược thứ tự nhưng đây là đáp án chuẩn theo cú pháp đề gốc).

### Câu 203

Để chỉ liệt kê danh sách các tập tin có ký tự cuối cùng trong tên là “?” ở thư mục hiện hành, ta dùng lệnh?

- A. ls *?
- B. ls*\?
- **C. ls *[?]**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** ls *[?]
> *Căn cứ:* Trong shell, `?` là ký tự đại diện khớp 1 ký tự bất kỳ nên `ls *?` khớp mọi tên tệp, còn `ls*\?` thiếu khoảng trắng sau `ls`; chỉ `ls *[?]` đặt `?` trong ngoặc vuông mới khớp đúng ký tự `?` ở cuối tên tệp `[Đề gốc chọn D. Tất cả đều đúng]`.

### Câu 204

Thông tin nào trong file /etc/passwd cho biết không được lưu mật khẩu ở dạng không mã hóa

- A. Thông tin mã định danh người dùng điền bằng dấu x
- **B. Thông tin mật khẩu điền bằng dấu x**
- C. Thông tin mã của nhóm người dùng điền bằng dấu x
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thông tin mật khẩu điền bằng dấu x
> *Căn cứ:* Ký tự `x` ở trường mật khẩu (trường thứ 2) trong `/etc/passwd` cho biết mật khẩu không lưu trực tiếp dạng rõ mà được mã hóa và tách sang lưu tại `/etc/shadow`.

### Câu 205

Tập tin nào chứa thông tin các file system đang được mount

- **A. /etc/mtab**
- B. /etc/mount.conf
- C. /etc/fstab
- D. /etc/modules.conf

> **Đáp án đúng:** **A.** /etc/mtab
> *Căn cứ:* `/etc/mtab` (hoặc `/proc/mounts`) lưu danh sách các hệ thống tệp hiện đang được gắn kết (mount); tệp `/etc/mount.conf` không tồn tại `[Đề gốc chọn B. /etc/mount.conf]`.

### Câu 206

Lệnh dùng liệt kê danh sách các tập tin có ký tự cuối cùng trong tên là ‘?’

- A. ls *?
- **B. ls *\?**
- C. ls `$?]`
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** ls *\?
> *Căn cứ:* Dấu `\` thoát ý nghĩa đại diện (wildcard) của `?`, giúp `ls *\?` chỉ liệt kê các tệp kết thúc bằng ký tự `?` thật sự (còn `ls *?` sẽ liệt kê mọi tệp có độ dài từ 1 ký tự trở lên) `[Đề gốc chọn A. ls *?]`.

### Câu 207

Mỗi thiết bị trong Linux là một tập tin lưu trong thư mục…

- A. /etc
- B. /mnt
- C. /home
- **D. /dev**

> **Đáp án đúng:** **D.** /dev
> *Căn cứ:* Theo cấu trúc cây thư mục Linux (FHS), thư mục `/dev` (devices) là nơi chứa các tệp thiết bị đại diện cho thiết bị phần cứng và ảo trong hệ thống.

### Câu 208

Tiến trình init:

- A. Luôn có PID = 1;
- B. Không thể kết thúc được
- C. Gọi khởi động các tiến trình khác
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Tiến trình `init` luôn có `PID = 1`, được nhân bảo vệ không thể kết thúc bằng tín hiệu thông thường và chịu trách nhiệm khởi chạy các tiến trình khác trong hệ thống.

### Câu 209

Câu lệnh tạo mới người dùng trong Linux

- **A. useradd**
- B. mkuser
- C. newuser
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** useradd
> *Căn cứ:* `useradd` là câu lệnh chuẩn trên Linux dùng để tạo mới tài khoản người dùng; `mkuser` và `newuser` không phải lệnh chuẩn tạo một tài khoản đơn lẻ trên Linux.

### Câu 210

Thêm người dùng TEST vào trong Linux sử dụng câu lệnh

- A. adduser -a TEST
- **B. useradd TEST**
- C. useradd TEST > /etc/passwd
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** useradd TEST
> *Căn cứ:* Cú pháp chuẩn để tạo mới tài khoản `TEST` là `useradd TEST`; lệnh `adduser` không dùng tham số `-a` và không chuyển hướng đầu ra trực tiếp vào `/etc/passwd`.

### Câu 211

Lệnh nào thay đổi chủ sở hữu của file `int1487.txt` thành `cuongnh` và nhóm sở hữu là `d22at` ?

- A. `chown d22at cuongnh int1487.txt`
- B. `chown cuongnh d22at int1487.txt`
- C. `chown d22at:cuongnh int1487.txt`
- **D. `chown cuongnh:d22at int1487.txt`**

> **Đáp án đúng:** **D.** `chown cuongnh:d22at int1487.txt`
> *Căn cứ:* Cú pháp lệnh `chown` là `chown <user>:<group> <file>`, do đó để đặt chủ sở hữu `cuongnh` và nhóm `d22at` ta dùng `chown cuongnh:d22at int1487.txt`.

### Câu 212

Câu lệnh Linux nào cho phép sao lưu hệ thống file và thư mục

- A. backup
- B. gz
- C. archive
- **D. tar**

> **Đáp án đúng:** **D.** tar
> *Căn cứ:* `tar` (Tape Archive) là tiện ích chuẩn trên Linux/Unix dùng để đóng gói và sao lưu hệ thống tệp cùng cấu trúc thư mục thành tệp lưu trữ.

### Câu 213

Trong trình soạn thảo vi, để chuyển về chế độ lệnh, ta nhấn:

- **A. ESC**
- B. INS
- C. Ctrl + Shift
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** ESC
> *Căn cứ:* Trong trình soạn thảo `vi`, nhấn phím `ESC` để thoát khỏi chế độ nhập liệu (Insert mode) và quay trở về chế độ lệnh (Command/Normal mode).

### Câu 214

Điều nào sau đây không thể được thực hiện với lệnh cat?

- A. Tạo một tập tin mới.
- B. Hiển thị các nội dung của một tập tin.
- **C. Thay đổi nội dung của một tập tin.**
- D. Gắn thêm thông tin cho các tập tin khác.

> **Đáp án đúng:** **C.** Thay đổi nội dung của một tập tin.
> *Căn cứ:* Lệnh `cat` dùng để tạo mới, hiển thị hoặc nối ghép nội dung tệp qua chuyển hướng (`>`, `>>`), không dùng để chỉnh sửa trực tiếp từng phần nội dung bên trong tệp như trình soạn thảo.

### Câu 215

“/doc” là một thư mục, lệnh nào sai trong các lệnh dưới đây?

- A. ln –s /doc mydoc
- **B. ln /doc mydoc**
- C. rm –rf /doc
- D. cp –s /doc mydoc

> **Đáp án đúng:** **B.** ln /doc mydoc
> *Căn cứ:* Lệnh `ln` không có tham số `-s` sẽ tạo liên kết cứng (hard link), nhưng hệ thống tệp Linux không cho phép tạo hard link trỏ tới thư mục (`/doc`), chỉ tạo được liên kết mềm (`ln -s` hoặc `cp -s`).

### Câu 216

Câu lệnh dùng để in các tài liệu từ hàng đợi trong Linux

- A. lpd
- B. prn -q
- **C. lpr**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** lpr
> *Căn cứ:* `lpr` là câu lệnh người dùng gửi tài liệu vào hàng đợi in để in ra máy in, còn `lpd` (Line Printer Daemon) là tiến trình dịch vụ chạy nền `[Đề gốc chọn A. lpd]`.

### Câu 217

Để chuyển về thư mục chủ của người dùng hiện hành, ta dùng lệnh?

- A. pwd
- **B. cd ~**
- C. cd ..
- D. cd /home

> **Đáp án đúng:** **B.** cd ~
> *Căn cứ:* Ký hiệu `~` đại diện cho thư mục chủ (`$HOME`) của người dùng hiện hành, vì vậy lệnh `cd ~` đưa người dùng về thư mục chủ.

### Câu 218

Lệnh _________ trong chương trình soạn thảo vi cho phép copy nội dung của dòng tại vị trí con trỏ.

- A. copy
- **B. yy**
- C. `y$`
- D. 3cw

> **Đáp án đúng:** **B.** yy
> *Căn cứ:* Trong `vi`, tổ hợp phím `yy` (yank line) sao chép toàn bộ nội dung dòng tại vị trí con trỏ; `y$` chỉ sao chép từ con trỏ đến cuối dòng, còn `3cw` xóa để sửa 3 từ.

### Câu 219

Để kill hết các tiến trình có tên là vi ta dùng lệnh nào

- A. kill –9 vi
- B. kill –HUP vi
- C. killall –HUP vi
- **D. killall –9 vi**

> **Đáp án đúng:** **D.** killall –9 vi
> *Căn cứ:* `killall` gửi tín hiệu tới toàn bộ các tiến trình có tên khớp với tên chỉ định (`vi`), kết hợp `-9` (`SIGKILL`) để buộc kết thúc tất cả; lệnh `kill` chỉ nhận `PID`.

### Câu 220

Để thiết lập thuộc tính cho một tập tin hello.sh với các yêu cầu sau: - Chủ sở hữu được quyền đọc ghi, nhóm được đọc, thực thi, other chỉ đọc thì ta làm lệnh nào dưới đây.

- A. chmod 665
- **B. chmod 654**
- C. chmod 653
- D. chmod 754

> **Đáp án đúng:** **B.** chmod 654
> *Căn cứ:* Chủ sở hữu đọc + ghi (`rw-` = 4+2 = 6), nhóm đọc + thực thi (`r-x` = 4+1 = 5), người khác chỉ đọc (`r--` = 4), ghép thành quyền bát phân `654` (`chmod 654`).

### Câu 221

Trình điều khiển riêng là

- A. chương trình do nhà sản xuất cung cấp riêng
- B. chương trình không tuân theo tiêu chuẩn mã mở
- C. chương trình không đi kèm với phần nhân của Linux
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Trình điều khiển riêng (proprietary driver) do nhà sản xuất phần cứng phát hành riêng, thường là mã đóng (không tuân theo chuẩn mã nguồn mở) và không đi kèm sẵn trong nhân Linux.

### Câu 222

Lệnh nào để xóa tập tin có tên là “-abc”

- A. rm –f –abc
- B. rm –i –abc
- **C. rm -- -abc**
- D. rm \ -abc

> **Đáp án đúng:** **C.** rm -- -abc
> *Căn cứ:* Dấu `--` báo cho lệnh `rm` biết đã hết phần tùy chọn, nên `-abc` được hiểu là tên tập tin (cũng có thể dùng `rm ./-abc`). Với A và B, `rm` hiểu `-abc` là tùy chọn; với D, tên tập tin thành `" -abc"` (có dấu cách đầu) nên không xóa được.

### Câu 223

Khi cài Linux không nhất thiết phải chỉ định thư mục gốc (root)

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Khi cài đặt Linux, bắt buộc phải chỉ định phân vùng gắn kết vào thư mục gốc `/` (root filesystem) để chứa toàn bộ cấu trúc hệ điều hành.

### Câu 224

Tập tin sau đây có thuộc tính như thế nào : -rwx--x--x hello.sh

- A. 077
- B. 644
- C. 755
- **D. 711**

> **Đáp án đúng:** **D.** 711
> *Căn cứ:* Quy đổi từng bộ 3 bit quyền từ `-rwx--x--x`: `rwx` = 4+2+1 = 7, `--x` = 1, `--x` = 1, tương ứng mã bát phân `711`.

### Câu 225

Câu lệnh hiển thị các thông tin về các chương trình đang chạy

- **A. ps**
- B. proid
- C. tsklst
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** ps
> *Căn cứ:* Lệnh `ps` (process status) hiển thị thông tin các tiến trình/chương trình đang chạy trên Linux; `proid` và `tsklst` không phải lệnh chuẩn của Linux.

### Câu 226

Câu lệnh liệt kê các thư mục và file ẩn trong Linux

- A. ls -l
- **B. ls -a**
- C. ls -h
- D. ls -d

> **Đáp án đúng:** **B.** ls -a
> *Căn cứ:* Lệnh `ls -a` liệt kê tất cả các tệp và thư mục trong thư mục hiện hành, bao gồm cả các tệp ẩn bắt đầu bằng dấu chấm (`.`).

### Câu 227

Dịch vụ máy chủ nào dùng với gói phần mềm BIND

- A. httpd
- B. dnsd
- **C. named**
- D. dhcpd

> **Đáp án đúng:** **C.** named
> *Căn cứ:* BIND là phần mềm máy chủ DNS trên Linux; tiến trình/dịch vụ của nó tên là named. httpd là máy chủ web Apache, dhcpd là máy chủ DHCP, còn dnsd không phải dịch vụ của BIND.

### Câu 228

Sau khi Dung rời khỏi công ty, bạn dùng lệnh userdel Dung để xoá user này. Mẩu tin của user này trong file /etc/passwd bị xoá, tuy vậy, trong home directory có thể vẫn còn thư mục của user này. Bạn có thể dùng lệnh nào sau đây để khẳng định home directory cũng đã bị xoá?

- A. userdel –m Dung
- B. userdel –u Dung
- C. userdel –l Dung
- **D. userdel –r Dung**

> **Đáp án đúng:** **D.** userdel –r Dung
> *Căn cứ:* Tham số `-r` (`--remove`) trong lệnh `userdel -r Dung` xóa cả tài khoản lẫn thư mục chính (`home directory`) và hộp thư của người dùng đó.

### Câu 229

Để chấm dứt việc thực hiện của chương trình đang chạy, người dùng dùng câu lệnh

- A. stop -mã_id_chương_trình
- B. shutdown -mã_id_chương_trình
- **C. kill -mã_id**
- D. halt -mã_id_chương_trình

> **Đáp án đúng:** **C.** kill -mã_id
> *Căn cứ:* Lệnh chuẩn để gửi tín hiệu kết thúc một tiến trình đang chạy là `kill <mã_id>` (hoặc `kill -9 <mã_id>`; trong đề gốc phương án C viết gọn thành `kill -mã_id`).

### Câu 230

Để xem nội dung một tập tin văn bản trong Linux ta có thể dùng lệnh nào sau đây

- A. cat
- B. less
- C. more
- **D. cả 3 lệnh trên**

> **Đáp án đúng:** **D.** cả 3 lệnh trên
> *Căn cứ:* Cả `cat` (in toàn bộ), `more` và `less` (xem theo trang) đều là các lệnh dùng để xem nội dung tập tin văn bản trong Linux.

### Câu 231

Để cho phép người dùng cùng nhóm truy nhập vào thư mục chia sẻ và loại trừ các người dùng khác, người dùng Linux sử dụng câu lệnh:

- A. `chmod 777 /home/shared`
- B. `chmod 755 /home/shared`
- **C. `chmod 750 /home/shared`**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** `chmod 750 /home/shared`
> *Căn cứ:* Quyền `750` (`rwxr-x---`) cho phép chủ sở hữu và nhóm truy cập còn other không có quyền gì (`0`). Lưu ý lỗi chính tả đánh máy `"chmode"` trong đề gốc thực chất là lệnh `chmod`. (`H6-27`)

### Câu 232

Để chuyển sang một thư mục khác ta dùng lệnh

- A. Lệnh cdir
- **B. Lệnh cd**
- C. Lệnh mkdir
- D. Lệnh dir

> **Đáp án đúng:** **B.** Lệnh cd
> *Căn cứ:* Lệnh `cd` (Change Directory) dùng để chuyển thư mục làm việc hiện hành sang một thư mục khác.

### Câu 233

Chọn đáp án đúng nhất để tắt máy chạy HĐH Linux từ dòng lệnh ta có thể dùng câu lệnh:

- A. `shutdown 0`
- B. `sudo reboot 0`
- C. `sudo restart 0`
- **D. `sudo init 0`**

> **Đáp án đúng:** **D.** `sudo init 0`
> *Căn cứ:* Runlevel `0` trong Linux tương ứng với trạng thái tắt máy (halt/poweroff), do đó `sudo init 0` dùng để tắt máy tính.

### Câu 234

Để chép một file /tmp/hello.txt vào thư mục /tmp/hello/ ta phải thực hiện theo lệnh nào sau đây:

- A. copy /tmp/hello.txt /tmp/hello/
- **B. cp /tmp/hello.txt /tmp/hello**
- C. cp /tmp/hello /tmp/hello
- D. cp /tep/hello.txt /hello

> **Đáp án đúng:** **B.** cp /tmp/hello.txt /tmp/hello
> *Căn cứ:* Cú pháp sao chép tệp vào thư mục đích là `cp <nguồn> <đích>`, tức `cp /tmp/hello.txt /tmp/hello`; các phương án khác dùng sai tên lệnh (`copy`) hoặc sai đường dẫn nguồn.

### Câu 235

Để đọc nội dung một đĩa CD trong Linux ta phải làm thế nào ?

- **A. Phải mount trước**
- B. eject cdrom
- C. cd /mnt/cdrom
- D. Không đọc được CD rom

> **Đáp án đúng:** **A.** Phải mount trước
> *Căn cứ:* Trên Linux, thiết bị đĩa CD cần được gắn kết (`mount`) vào một điểm gắn kết trên cây thư mục trước khi đọc dữ liệu bên trong.

### Câu 236

File “/etc/sudoers” trong Linux dùng để làm gì ?

- **A. Quy định quyền truy nhập của người dùng đối với lệnh sudo**
- B. Kiểm soát truy nhập file hệ thống của tất cả người dùng
- C. Lưu thông tin đăng nhập của tất cả người dùng trong hệ thống
- D. Quản lý cấu hình truy nhập của hệ điều hành

> **Đáp án đúng:** **A.** Quy định quyền truy nhập của người dùng đối với lệnh sudo
> *Căn cứ:* Tệp `/etc/sudoers` lưu các quy tắc phân quyền, quy định người dùng hoặc nhóm nào được phép chạy lệnh nào thông qua `sudo`.

### Câu 237

Trong tập tin khai báo các tham số cho zone, bản ghi SOA:

- **A. Bắt buộc phải có**
- B. Được đặt tùy ý trong tập tin
- C. Được phép khai báo nhiều lần
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Bắt buộc phải có
> *Căn cứ:* Trong cấu hình DNS (BIND), mỗi tập tin vùng (zone file) bắt buộc phải có một bản ghi `SOA` (Start of Authority) ở đầu để khai báo máy chủ chủ quản và thông số đồng bộ vùng.

### Câu 238

Lệnh whereis là hữu ích trong việc tìm kiếm vị trí của một lệnh cũng như trang liên quan . Những bất lợi của việc sử dụng nó là gì?

- A. Bạn có thể cập nhật cơ sở dữ liệu whereis để giữ nó hiện tại.
- B. Vì nó tìm kiếm các cây thư mục toàn bộ, lệnh whereis có thể mất một số tiền và quá nhiều thời gian
- **C. Lệnh whereis chỉ được biết đến thư mục tìm kiếm mà khó mã hoá thành lệnh.**
- D. Lệnh whereis sẽ không tìm thấy file nguồn nằm trên hệ thống của bạn.

> **Đáp án đúng:** **C.** Lệnh whereis chỉ được biết đến thư mục tìm kiếm mà khó mã hoá thành lệnh.
> *Căn cứ:* Theo câu hỏi trắc nghiệm gốc tiếng Anh (*"whereis only searches known directories..."*), `whereis` chỉ tìm kiếm trong danh sách các thư mục chuẩn định sẵn nên bị hạn chế phạm vi tìm kiếm (phương án C bị dịch chưa sát nghĩa thành "khó mã hoá thành lệnh").

### Câu 239

Tập tin /etc/sysconfig/network có chứa thông tin về:

- **A. Tên máy tính và default gateway**
- B. Các thiết bị được sử dụng để kết nối mạng
- C. Các script dùng trong kết nối PPP và SLIP
- D. Trạng thái của mạng

> **Đáp án đúng:** **A.** Tên máy tính và default gateway
> *Căn cứ:* Trên hệ thống họ Red Hat/CentOS, `/etc/sysconfig/network` chứa cấu hình mạng toàn cục như tên máy tính (`HOSTNAME`) và cổng mặc định (`GATEWAY`).

### Câu 240

Câu lệnh thay đổi danh sách nhóm của người dùng

- **A. usermod**
- B. groupnew
- C. groupchg
- D. groupinf

> **Đáp án đúng:** **A.** usermod
> *Căn cứ:* Lệnh `usermod` (với tùy chọn `-g`, `-G`, `-aG`) dùng để thay đổi nhóm chính hoặc danh sách nhóm phụ của người dùng đã tồn tại.

### Câu 241

Tất cả các nhóm được liệt kê trong file /etc/group. Mỗi một nhóm được thể hiện trên một dòng. Hãy xác định trật tự đúng của các trường trên thực thể này:

- **A. groupname, password, GID, member list**
- B. GID, groupname, password, member list
- C. groupname, GID, password, member list
- D. GID, member list, groupname, password

> **Đáp án đúng:** **A.** groupname, password, GID, member list
> *Căn cứ:* Mỗi dòng trong tệp `/etc/group` biểu diễn một nhóm gồm 4 trường theo đúng thứ tự: `groupname:password:GID:member_list`.

### Câu 242

File nào xác định tất cả các user trên hệ thống của bạn

- **A. /etc/passwd**
- B. /etc/users
- C. /etc/password
- D. /etc/user.conf

> **Đáp án đúng:** **A.** /etc/passwd
> *Căn cứ:* Tệp `/etc/passwd` là tệp chuẩn xác định danh sách tất cả các tài khoản người dùng cục bộ trên hệ thống Linux.

### Câu 243

Lệnh nào sau đây dùng để tạo một người dùng mới trong HĐH Linux, sử dụng lệnh:

- A. `sudo usermod`
- B. `sudo newuser`
- **C. `sudo useradd`**
- D. `sudo usernew`

> **Đáp án đúng:** **C.** `sudo useradd`
> *Căn cứ:* `sudo useradd` dùng để tạo tài khoản người dùng mới trong Linux (còn `usermod` dùng để chỉnh sửa tài khoản đã tồn tại).

### Câu 244

Để kết thúc tiến trình có PID=1, ta thi hành lệnh:

- A. kill –15 1
- B. kill –9 1
- C. kill –p 1
- **D. Không có lệnh nào**

> **Đáp án đúng:** **D.** Không có lệnh nào
> *Căn cứ:* Nhân Linux bảo vệ đặc biệt tiến trình khởi tạo gốc `PID=1` (`init`/`systemd`), bỏ qua cả tín hiệu `SIGKILL` (`kill -9 1`) để ngăn sập hệ thống (kernel panic) `[Đề gốc chọn B. kill –9 1]`.

### Câu 245

Để sử dụng ổ cứng sda1 cho việc đọc ghi dữ liệu người dùng, người quản trị sử dụng câu lệnh: mount -o ro /dev/sda1 /home

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Tham số `-o ro` (`read-only`) gắn kết phân vùng ở chế độ chỉ đọc, không thể ghi dữ liệu; muốn vừa đọc vừa ghi phải dùng `-o rw` nên phát biểu là `Sai`.

### Câu 246

Bạn sử dụng lệnh sau useradd –m sapa song user sapa không đăng nhập vào được. Để đăng nhập được ta phải làm gì?

- **A. Cần đăng ký mật khẩu cho user sapa bằng lệnh passwd sapa**
- B. Phải tạo thư mục home cho sapa và tạo quyền cho phép truy cập.
- C. Bạn cần biên tập lại file /etc/passwd và đăng ký shell cho account sapa
- D. Tên người dùng nhỏ hơn 5 ký tự.

> **Đáp án đúng:** **A.** Cần đăng ký mật khẩu cho user sapa bằng lệnh passwd sapa
> *Căn cứ:* Lệnh `useradd -m sapa` tạo tài khoản và thư mục home nhưng tài khoản mới chưa được đặt mật khẩu (bị khóa đăng nhập), nên cần chạy `passwd sapa` để đăng ký mật khẩu.

### Câu 247

Người dùng Linux không thể truy nhập vào phân vùng ổ đĩa cứng khi phân vùng này sử dụng hệ thống file NTFS?

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Linux hoàn toàn có thể gắn kết và truy cập đọc/ghi phân vùng NTFS thông qua trình điều khiển `ntfs-3g` hoặc mô-đun nhân `ntfs3`, nên phát biểu phủ định trên là `Sai`.

### Câu 248

Để tạo tài khoản người dùng “abc” là thành viên của nhóm “group”, ta dùng lệnh:

- **A. useradd –g group abc**
- B. useradd –G group abc
- C. useradd –m group abc
- D. useradd group abc

> **Đáp án đúng:** **A.** useradd –g group abc
> *Căn cứ:* Tham số `-g` của lệnh `useradd` chỉ định nhóm chính (primary group) cho tài khoản mới tạo, do đó dùng `useradd -g group abc`.

### Câu 249

Để cho phép người dùng trong nhóm được chạy `file.sh`, khác nhóm thì không được ghi và chạy thì câu lệnh sẽ là:

- A. `chmod 755 file.sh`
- B. `chmod 555 file.sh`
- **C. `chmod g+x,o-wx file.sh`**
- D. `chmod g+x,o-w file.sh`

> **Đáp án đúng:** **C.** `chmod g+x,o-wx file.sh`
> *Căn cứ:* [Đã sửa lỗi cú pháp đề gốc] Người dùng trong nhóm tương ứng với `g` (`g+x`), người dùng khác nhóm là `o` (`o-wx`) nên câu lệnh chuẩn là `chmod g+x,o-wx file.sh` (đề gốc gõ nhầm `g+x` thành `u+x`). (`H6-25`)

### Câu 250

Để xem nội dung của tập tin văn bản, ta dùng lệnh:

- A. more
- B. less
- C. cat
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Cả `more`, `less` và `cat` đều được dùng để xem nội dung tập tin văn bản trên dòng lệnh Linux.

### Câu 251

Để theo dõi các chương trình sử dụng các tài nguyên của hệ thống một cách liên tục, người quản trị Linux có thể dùng lệnh

- **A. top**
- B. ps
- C. Cả hai lựa chọn đều đúng

> **Đáp án đúng:** **A.** top
> *Căn cứ:* Lệnh `top` theo dõi liên tục theo thời gian thực mức sử dụng CPU, bộ nhớ và trạng thái các tiến trình, trong khi `ps` chỉ liệt kê tại thời điểm gọi lệnh.

### Câu 252

Để tự động cài đặt địa chỉ mạng LAN ngay khi khởi động Ubuntu người quản trị cần sửa đổi file cấu hình

- A. /etc/network
- B. /etc/interfaces
- C. /etc/network/interfaces.conf
- **D. /etc/network/interfaces**

> **Đáp án đúng:** **D.** /etc/network/interfaces
> *Căn cứ:* Trên các bản Ubuntu dùng `ifupdown`, tệp `/etc/network/interfaces` lưu cấu hình địa chỉ mạng LAN để tự động thiết lập khi hệ thống khởi động.

### Câu 253

Lệnh “sudo” trong hệ điều hành Linux được sử dụng để làm gì ?

- **A. Chạy một lệnh với quyền root**
- B. Chuyển đổi sang tài khoản root
- C. Tạo tài khoản người dùng mới
- D. Thay đổi mật khẩu của người dùng

> **Đáp án đúng:** **A.** Chạy một lệnh với quyền root
> *Căn cứ:* Lệnh `sudo` cho phép người dùng được ủy quyền thực thi một câu lệnh với quyền quản trị viên (`root`).

### Câu 254

Để định dạng kiểu hệ thống file mở rộng (extended file system) của Linux cho phân vùng sda1, người quản trị sử dụng câu lệnh

- A. `fs.<ext2> /dev/sda1`
- B. `mkdisk.<ext2> /dev/sda1`
- **C. `mkfs.<ext2> /dev/sda1`**
- D. `mksys.<ext2> /dev/sda1`

> **Đáp án đúng:** **C.** `mkfs.<ext2> /dev/sda1`
> *Căn cứ:* Lệnh tạo hệ thống tệp mới cho phân vùng dùng cú pháp `mkfs.<kiểu_fs> <thiết_bị>`, tương ứng với phương án `mkfs.<ext2> /dev/sda1`.

### Câu 255

juser:x:502:1000:J User:/home/juser:/bin/bash cho biết

- A. Người dùng juser thuộc về nhóm có ID=502
- **B. Các mật khẩu che dấu (shadow) được áp dụng cho hệ thống hiện thời**
- C. Các thành viên nhóm ID=1000 có thể truy nhập thư mục /home/juser
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Các mật khẩu che dấu (shadow) được áp dụng cho hệ thống hiện thời
> *Căn cứ:* Trong dòng `/etc/passwd` đã cho, trường thứ hai là `x` biểu thị mật khẩu đã được ẩn và lưu mã hóa trong `/etc/shadow` (`502` là UID, `1000` là GID).

### Câu 256

Để liệt kê các file có trong thư mục hiện hành ta dùng lệnh:

- **A. lệnh ls**
- B. lệnh df
- C. lệnh du
- D. lệnh cp

> **Đáp án đúng:** **A.** lệnh ls
> *Căn cứ:* Lệnh `ls` dùng để liệt kê tệp và thư mục trong thư mục hiện hành; `df` xem dung lượng phân vùng, `du` ước tính dung lượng đĩa của thư mục/tệp, `cp` sao chép tệp.

### Câu 257

Lệnh nào tương đương với lệnh sau “chmod u+rwx,g=rx,o-rwx myfile”

- A. chmod 027 myfile
- B. chmod 757 myfile
- **C. chmod 750 myfile**
- D. Không câu nào đúng

> **Đáp án đúng:** **C.** chmod 750 myfile
> *Căn cứ:* Chuyển đổi từ ký hiệu sang bát phân: `u+rwx` = 7, `g=rx` = 5, `o-rwx` = 0, thu được lệnh tương đương `chmod 750 myfile`.

### Câu 258

Lệnh nào cho phép tất cả người dùng (sở hữu, nhóm, và người khác) có quyền thực thi file "script.sh", nhưng người sở hữu có thêm quyền đọc và ghi ?

- A. `chmod 715 script.sh`
- B. `chmod 745 script.sh`
- C. `chmod 755 script.sh`
- **D. `chmod 711 script.sh`**

> **Đáp án đúng:** **D.** `chmod 711 script.sh`
> *Căn cứ:* Chủ sở hữu có quyền đọc + ghi + thực thi (`rwx` = 4+2+1 = 7); nhóm và người khác chỉ có quyền thực thi (`--x` = 1), nên quyền dạng bát phân là `711` (`chmod 711 script.sh`).

### Câu 259

Cài đặt giao diện đồ họa Unity cho máy chủ chạy Ubuntu người quản trị sử dụng câu lệnh

- **A. sudo apt-get install ubuntu-desktop**
- B. sudo apt-get install unity-desktop
- C. sudo apt-get install gnome-desktop
- D. sudo apt-get install KDE-desktop

> **Đáp án đúng:** **A.** sudo apt-get install ubuntu-desktop
> *Căn cứ:* Trên Ubuntu dùng giao diện Unity, gói meta-package `ubuntu-desktop` cài đặt đầy đủ môi trường đồ họa Unity mặc định cho máy chủ.

### Câu 260

Lệnh nào dùng để xoá toàn bộ thư mục ‘/dir’ ?

- A. rm -f /dir
- **B. rm -r /dir**
- C. rmdir /dir
- D. rmdir -p /dir

> **Đáp án đúng:** **B.** rm -r /dir
> *Căn cứ:* Lệnh `rm -r /dir` xóa đệ quy toàn bộ thư mục `/dir` cùng các tệp và thư mục con bên trong; `rmdir` chỉ xóa được thư mục rỗng.

### Câu 261

Để chấm dứt ngay lập tức chương trình đang chạy, người dùng linux có thể dùng câu lệnh theo định dạng sau

- **A. kill -9 định_danh_chương_trình**
- B. stop -9 định_danh_chương_trình
- C. terminate -9 định_danh_chương_trình
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** kill -9 định_danh_chương_trình
> *Căn cứ:* Tín hiệu `-9` (`SIGKILL`) trong `kill -9 <PID>` buộc nhân Linux kết thúc ngay lập tức tiến trình tương ứng với định danh tiến trình.

### Câu 262

Mở file `/etc/passwd` ta thấy có các dòng. Trật tự nào sau đây của các trường là đúng:

- A. `username, password, UID, GID, home directory, command, comment`
- **B. `username, password, UID, GID, comment, home directory, shell`**
- C. `UID, username, password, GID, home directory, comment, command`
- D. `username, password, UID, group name, GID, home directory, comment`

> **Đáp án đúng:** **B.** `username, password, UID, GID, comment, home directory, shell`
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã bổ sung trường bị thiếu] Mỗi dòng `/etc/passwd` gồm đủ 7 trường theo thứ tự `username:password(x):UID:GID:Comment(GECOS):Home_Directory:Shell` (đề gốc liệt kê thiếu trường `password`). (`L110`)

### Câu 263

Để tạo tập tin “new” chứa nội dung của hai tập tin “data” và “odd”, ta dùng lệnh:

- A. `cp data odd > new`
- B. `cp data odd >> new`
- **C. `cat data odd > new`**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** `cat data odd > new`
> *Căn cứ:* Lệnh `cat data odd > new` đọc nối tiếp nội dung hai tệp `data` và `odd` rồi chuyển hướng đầu ra ghi vào tệp `new`.

### Câu 264

Quan sát file /etc/passwd, bạn thấy trong trường password chứa ký hiệu ‘x’. Ý nghĩa của ký tự này là gì?

- A. Password đã được mã hoá.
- **B. Bạn đang sử dụng shadow password.**
- C. Tất cả passwords đều rỗng.
- D. Tất cả passwords đều hết hạn.

> **Đáp án đúng:** **B.** Bạn đang sử dụng shadow password.
> *Căn cứ:* Ký tự `x` trong trường mật khẩu của `/etc/passwd` cho biết hệ thống đang sử dụng `shadow password` (mật khẩu mã hóa lưu tại `/etc/shadow`).

### Câu 265

Để loại bỏ trình điều khiển thiết bị ra khỏi nhân của Linux, người quản trị có thể sử dụng câu lệnh

- A. delmod
- **B. rmmod**
- C. mdmod
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** rmmod
> *Căn cứ:* Lệnh `rmmod` (remove module) dùng để gỡ bỏ một mô-đun trình điều khiển thiết bị đang được nạp ra khỏi nhân Linux.

### Câu 266

Chương trình cho biết thông tin về việc sử dụng các phân vùng trên ổ đĩa vật lý của Linux

- **A. df**
- B. diskfree
- C. diskavail
- D. diskman

> **Đáp án đúng:** **A.** df
> *Căn cứ:* Lệnh `df` (disk free) hiển thị thông tin dung lượng đã sử dụng và còn trống của các phân vùng/hệ thống tệp đang gắn kết trong Linux.

### Câu 267

Lệnh nào dùng để cài đặt gói phần mềm “packagename.rpm”?

- A. rpm –evh packagename.rpm
- **B. rpm –ivh packagename.rpm**
- C. rpm –q packagename.rpm
- D. rpm –qa *.rpm

> **Đáp án đúng:** **B.** rpm –ivh packagename.rpm
> *Căn cứ:* Trong lệnh `rpm`, tham số `-ivh` kết hợp `-i` (install - cài đặt gói `.rpm`), `-v` (verbose) và `-h` (hiển thị thanh tiến trình `#`).

### Câu 268

Lệnh nào để biết đầy đủ đường dẫn của thư mục hiện hành?

- **A. pwd**
- B. path
- C. echo path
- D. Không câu nào đúng

> **Đáp án đúng:** **A.** pwd
> *Căn cứ:* Lệnh `pwd` (Print Working Directory) in ra đường dẫn đầy đủ từ gốc `/` của thư mục làm việc hiện hành.

### Câu 269

Tập tin /etc/passwd chứa thông tin gì của users hệ thống

- A. Chứa profile của người dùng
- **B. Chứa uid,gid, home directory, shell**
- C. Chứa password của người dùng
- D. Chứa tập shadow của người dùng

> **Đáp án đúng:** **B.** Chứa uid,gid, home directory, shell
> *Căn cứ:* Tệp `/etc/passwd` lưu thông tin các tài khoản người dùng cục bộ gồm `username`, ký hiệu mật khẩu, `UID`, `GID`, mô tả, `home directory` và `shell`.

### Câu 270

Chức năng chính của PAM (Pluggable Authentication Modules) trong hệ điều hành Linux là:

- A. Quản lý các chương trình và dịch vụ đang chạy
- B. Giám sát, quản lý hệ thống mạng và băng thông
- **C. Quản lý linh hoạt các chính sách xác thực người dùng**
- D. Giám sát và quản lý tài nguyên hệ thống

> **Đáp án đúng:** **C.** Quản lý linh hoạt các chính sách xác thực người dùng
> *Căn cứ:* PAM (Pluggable Authentication Modules) cung cấp cơ chế mô-đun linh hoạt cho phép quản trị viên cấu hình chính sách xác thực người dùng cho các ứng dụng và dịch vụ trên Linux.

### Câu 271

Chương trình soạn thảo văn bản nào là phổ biến nhất trong Linux:

- **A. vi**
- B. Word
- C. Emacs
- D. Pico

> **Đáp án đúng:** **A.** vi
> *Căn cứ:* `vi` là trình soạn thảo văn bản dòng lệnh kinh điển, phổ biến và có mặt mặc định trên hầu hết mọi hệ thống Linux/Unix.

### Câu 272

Để cài đặt địa chỉ mạng LAN cho máy chạy Ubuntu người quản trị có thể dùng câu lệnh

- A. ipconfig
- **B. ifconfig**
- C. netstat
- D. netconf

> **Đáp án đúng:** **B.** ifconfig
> *Căn cứ:* Trên Ubuntu/Linux truyền thống, lệnh `ifconfig` dùng để xem và thiết lập địa chỉ IP cho card mạng (`ipconfig` là của Windows, `netstat` chỉ xem trạng thái mạng).

### Câu 273

Để tìm tất cả các sự khác nhau giữa hai tập tin, ta dùng lệnh:

- A. cmp
- **B. diff**
- C. wc
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** diff
> *Căn cứ:* Lệnh `diff` so sánh và liệt kê tất cả các dòng khác nhau giữa hai tập tin (`cmp` chỉ báo vị trí khác đầu tiên, `wc` đếm dòng/từ/ký tự).

### Câu 274

Để khởi động lại HĐH Linux, sử dụng lệnh:

- A. `sudo init 1`
- **B. `sudo init 6`**
- C. `sudo init 4`
- D. `sudo init 0`

> **Đáp án đúng:** **B.** `sudo init 6`
> *Căn cứ:* Runlevel `6` trong Linux là chế độ khởi động lại hệ thống (`reboot`), vì vậy dùng lệnh `sudo init 6` (runlevel 0 là tắt máy, runlevel 1 là single-user mode).

### Câu 275

Thư mục /dev chứa:

- A. Các tập tin dùng phát triển hệ thống
- B. Các tập tin rác, tạm thời
- C. Các tập tin đại diện trạng thái hiện hành của hệ thống
- **D. Các tập tin đại diện thiết bị**

> **Đáp án đúng:** **D.** Các tập tin đại diện thiết bị
> *Căn cứ:* Thư mục `/dev` chứa các tập tin đặc biệt đại diện cho các thiết bị phần cứng và thiết bị ảo trong hệ điều hành Linux.

### Câu 276

Câu lệnh cho phép tạo hệ thống file trong Linux

- A. fsmake
- B. fsck
- C. fdisk
- **D. mkfs**

> **Đáp án đúng:** **D.** mkfs
> *Căn cứ:* `mkfs` (make filesystem) dùng để định dạng và tạo hệ thống tệp trên phân vùng, còn `fdisk` chỉ dùng để chia bảng phân vùng ổ đĩa `[Đề gốc chọn C. fdisk]`.

### Câu 277

Để liệt kê đầy đủ thông tin của các file có trong thư mục hiện hành theo ta dùng lệnh ls với tham số

- A. –a
- **B. –l**
- C. –x
- D. –n

> **Đáp án đúng:** **B.** –l
> *Căn cứ:* Tham số `-l` (long format) của lệnh `ls` hiển thị danh sách tệp kèm đầy đủ thông tin chi tiết về quyền, liên kết, chủ sở hữu, nhóm, kích thước và thời gian.

### Câu 278

Để xem chi tiết các tiến trình đang chạy trong hệ thống ta dùng lệnh ps với các tham số nào sau đây

- A. –ef
- B. –ax
- C. –axf
- **D. Cả 3 câu đều đúng**

> **Đáp án đúng:** **D.** Cả 3 câu đều đúng
> *Căn cứ:* Cả `ps -ef` (chuẩn SysV), `ps -ax` (chuẩn BSD) và `ps -axf` (dạng cây tiến trình BSD) đều hợp lệ để xem chi tiết tiến trình đang chạy `[Đề gốc chọn B. –ax]`.

### Câu 279

Tập tin có dấu chấm “.” Phía trước có đặc tính gì đặc biệt: Ví dụ: .hello.txt

- **A. Tập tin ẩn**
- B. Thực thi
- C. Không thấy được với lệnh ls
- D. Tập tin hệ thống

> **Đáp án đúng:** **A.** Tập tin ẩn
> *Căn cứ:* Trong Linux/Unix, các tập tin có tên bắt đầu bằng dấu chấm `.` (như `.hello.txt`) là tập tin ẩn, mặc định không hiện khi chạy `ls` không có `-a`.

### Câu 280

Để thay đổi các lựa chọn gắn kết (mount) tự động cho một hệ thống tập tin cục bộ, ta cần sửa đổi nội dung tập tin nào?

- A. /etc/filesystems
- **B. /etc/fstab**
- C. /etc/group
- D. /etc/mtab

> **Đáp án đúng:** **B.** /etc/fstab
> *Căn cứ:* Tệp `/etc/fstab` lưu cấu hình các hệ thống tệp và tùy chọn gắn kết tự động khi khởi động (còn `/etc/mtab` chỉ ghi nhận trạng thái đang mount hiện hành).

### Câu 281

Để xem thông tin về phần chia đĩa cứng trên hệ thống, ta dùng lệnh:

- A. fdisk /dev/had
- B. fdisk /dev/sc
- C. list /dev/had
- **D. fdisk –l**

> **Đáp án đúng:** **D.** fdisk –l
> *Căn cứ:* Lệnh `fdisk -l` liệt kê thông tin bảng phân vùng của các ổ đĩa cứng trên hệ thống (`/dev/had` là lỗi gõ từ `/dev/hda`, `/dev/sc` không hợp lệ).

### Câu 282

Tập tin nào trong Linux định nghĩa các port cho các dịch vụ chạy trong nó

- A. /etc/service
- **B. /etc/services**
- C. /etc/ports.conf
- D. /etc/httpd.conf

> **Đáp án đúng:** **B.** /etc/services
> *Căn cứ:* Tệp `/etc/services` ánh xạ tên dịch vụ mạng với số hiệu cổng (port) và giao thức (`tcp`/`udp`) tương ứng trên Linux.

### Câu 283

Dung lượng nhỏ nhất cho phép đối với các swap partition là:

- **A. 16 MB**
- B. 64 MB
- C. 128 MB
- D. 256 MB

> **Đáp án đúng:** **A.** 16 MB
> *Căn cứ:* Theo quy ước của bộ đề quản trị Linux truyền thống (gắn với ngưỡng tối thiểu của cấu trúc vùng hoán đổi `mkswap`), dung lượng nhỏ nhất cho phân vùng swap là `16 MB`.

### Câu 284

Thông tin về cấu hình các ổ đĩa được nạp khi khởi động Linux được lưu trong

- **A. /etc/fstab**
- B. /etc/hdd.conf
- C. /etc/hddtab
- D. /etc/fs.conf

> **Đáp án đúng:** **A.** /etc/fstab
> *Căn cứ:* Cấu hình các ổ đĩa/phân vùng và điểm gắn kết được nạp tự động khi khởi động Linux được lưu trong tệp `/etc/fstab`.

### Câu 285

Trong `vi`, để vào mode edit insert ta phải dùng lệnh nào:

- A. Dùng phím `F4`
- **B. `ESC` rồi nhấn `i`**
- C. `ESC :q`
- D. `ESC :x`

> **Đáp án đúng:** **B.** `ESC` rồi nhấn `i`
> *Căn cứ:* [Trình soạn thảo vi / Emacs — Đã sửa lỗi cú pháp đề gốc] Trong `vi`, nhấn `ESC` để về chế độ lệnh (Normal mode) rồi bấm phím `i` để vào chế độ chèn Insert (không có dấu hai chấm `:`; đề gốc in nhầm thành `ESC :i`). (`L033`)

### Câu 286

Tập tin nào chứa các mount point mặc định khi hệ thống boot lên:

- A. `/etc/mtab`
- B. `/etc/mount.conf`
- **C. `/etc/fstab`**
- D. `/etc/modules.conf`

> **Đáp án đúng:** **C.** `/etc/fstab`
> *Căn cứ:* [Hệ thống tệp & Gắn kết — Đã đính chính đáp án gốc] `/etc/fstab` (File Systems Table) định nghĩa cấu hình các phân vùng và điểm gắn kết tự động khi khởi động. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L015`)

### Câu 287

Sau khi đánh lệnh `useradd sinhvien`. Hỏi user có account là `sinhvien` có thể login vào hệ thống được chưa?

- A. Được
- **B. Không**

> **Đáp án đúng:** **B.** Không
> *Căn cứ:* [Quyền hạn & Tài khoản] `useradd` tạo tài khoản ở trạng thái khóa mật khẩu cho đến khi quản trị viên chạy lệnh `passwd sinhvien` để đặt mật khẩu. (`L021`)

### Câu 288

Tập tin `/etc/shadow` chứa thông tin gì của users hệ thống?

- A. Chứa profile của người dùng
- B. Chứa uid, gid, home directory, shell
- **C. Chứa password của người dùng**
- D. Chứa login name

> **Đáp án đúng:** **C.** Chứa password của người dùng
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã đính chính đáp án gốc] `/etc/shadow` lưu chuỗi mật khẩu đã băm (hashed) cùng thông tin chính sách hạn sử dụng mật khẩu, chỉ `root` mới đọc được. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L023`)

### Câu 289

Lệnh nào tương đương với lệnh sau `"chown sales: myfile"` (với nhóm chính của user `sales` là `sales`)?

- **A. `chown sales:sales myfile`**
- B. `chgroup sales:sales myfile`
- C. `chgrp sales myfile`
- D. `chmod sales myfile`

> **Đáp án đúng:** **A.** `chown sales:sales myfile`
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã chuẩn hóa đề gốc] Cú pháp `chown sales: myfile` (có dấu `:` ngay sau tên user) đổi chủ sở hữu sang `sales` đồng thời đổi nhóm sở hữu sang nhóm chính của `sales` (`sales:sales`); nếu viết `chown sales myfile` thiếu dấu `:` như bản in lỗi thì lệnh chỉ đổi user mà giữ nguyên group cũ. (`L078`)

### Câu 290

Có thể tạo một Symbolic Link chỉ tới một tập tin không tồn tại hay không?

- **A. Có**
- B. Không
- C. Tùy trường hợp
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** Có
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã đính chính đáp án gốc] Lệnh `ln -s` luôn tạo được liên kết mềm (dangling symlink) trỏ tới đường dẫn đích kể cả khi tệp đích chưa tồn tại. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là c (Tùy trường hợp). (`L084`)

### Câu 291

File nào trong số các file dưới đây chứa các biến môi trường toàn cục (áp dụng chung cho mọi người dùng) khi sử dụng Bash Login Shell?

- A. `~/.profile`
- B. `/bash`
- **C. `/etc/profile`**
- D. `~/bash`

> **Đáp án đúng:** **C.** `/etc/profile`
> *Căn cứ:* [Lập lịch & Shell — Đã làm rõ ngữ cảnh] `/etc/profile` thiết lập biến môi trường hệ thống toàn cục cho mọi người dùng ở Bash login shell, còn `~/.profile` là tệp cấu hình riêng cho từng cá nhân. (`L106`)

## Chương 7: Quản trị các máy chủ dịch vụ của Linux/Unix Server

### Câu 292

Để xem thông tin về trạng thái các thư mục đang được share, ta dùng lệnh?

- A. smbclient -L
- B. smbstatus -d
- C. smbclient --list
- **D. Cả A và C đều đúng**

> **Đáp án đúng:** **D.** Cả A và C đều đúng
> *Căn cứ:* Trong Samba, tùy chọn `-L` và `--list` của lệnh `smbclient` là tương đương nhau, cùng dùng để liệt kê danh sách các thư mục đang được chia sẻ trên máy chủ (còn `smbstatus` dùng để xem trạng thái kết nối và tùy chọn `-d` là mức gỡ lỗi).

### Câu 293

Trong HĐH Linux, để người dùng có thể nhận và gửi mail, Anh/Chị phải cấu hình những dịch vụ nào?

- A. SMTP.
- B. POP3/IMAP.
- C. Kmail.
- **D. Câu A, B**

> **Đáp án đúng:** **D.** Câu A, B
> *Căn cứ:* Hệ thống thư điện tử dùng giao thức `SMTP` (gửi/chuyển tiếp thư) kết hợp với `POP3` hoặc `IMAP` (nhận/đọc thư về máy khách); còn `KMail` chỉ là phần mềm ứng dụng đọc thư (MUA).

### Câu 294

Chương trình nào dùng để kiểm tra cấu hình dịch vụ DNS?

- A. dnscheck
- B. BIND
- **C. nslookup**
- D. resolve

> **Đáp án đúng:** **C.** nslookup
> *Căn cứ:* `nslookup` là công cụ dòng lệnh tiêu chuẩn dùng để truy vấn DNS và kiểm tra hoạt động/cấu hình phân giải tên miền của máy chủ DNS (còn `BIND` là phần mềm máy chủ DNS).

### Câu 295

Điểm khác biệt lớn nhất giữa giao thức Telnet và giao thức SSH là:

- A. Telnet sử dụng mã hóa, còn SSH thì không
- **B. SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không**
- C. Telnet truyền dữ liệu dưới dạng ciphertext, còn SSH truyền dưới dạng plaintext
- D. SSH chỉ hoạt động trên Linux, còn Telnet hoạt động trên cả Windows và Linux

> **Đáp án đúng:** **B.** SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không
> *Căn cứ:* `SSH` mã hóa toàn bộ dữ liệu truyền qua mạng (bao gồm thông tin đăng nhập và phiên làm việc), trong khi `Telnet` truyền dữ liệu ở dạng văn bản thuần (`plaintext`) không mã hóa (tương tự Câu 34 & Câu 47).

### Câu 296

File cấu hình của dịch vụ Apache2 trong hệ điều hành Linux được lưu tại:

- A. /usr/local/apache2/conf/httpd.conf
- **B. /etc/apache2/apache2.conf**
- C. /var/www/html/index.html
- D. /etc/httpd/httpd.conf

> **Đáp án đúng:** **B.** /etc/apache2/apache2.conf
> *Căn cứ:* Trên các bản phân phối Linux họ Debian/Ubuntu, tệp cấu hình chính của dịch vụ `apache2` nằm tại `/etc/apache2/apache2.conf` (tương tự Câu 12; trên RHEL/CentOS là `/etc/httpd/conf/httpd.conf`).

### Câu 297

Tùy chọn nào để cấu hình cho phép user cục bộ truy cập VSFTP Server trên Linux?

- **A. Local_enable=YES**
- B. anon_local=yes
- C. enable_local=YES
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** Local_enable=YES
> *Căn cứ:* Trong tệp cấu hình `vsftpd.conf` của `vsftpd`, chỉ thị `local_enable=YES` (đề gốc viết hoa chữ cái đầu `Local_enable=YES`) cho phép các tài khoản người dùng cục bộ trên hệ thống đăng nhập vào FTP server.

### Câu 298

Dịch vụ thư người dùng MUA-Mail User Agent cho phép người dùng kết nối với người dùng thư điện tử khác

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. MUA (như Thunderbird, Outlook) chỉ kết nối tới máy chủ thư (MTA/MDA qua SMTP/POP3/IMAP) để gửi/nhận thư, không kết nối trực tiếp ngang hàng tới người dùng khác `[Đề gốc chọn A. Đúng]`.

### Câu 299

Dịch vụ SSH trong Linux là gì ?

- A. Secure Socket Shell
- **B. Secure Shell**
- C. Samba Shell
- D. Không là dịch vụ gì cả

> **Đáp án đúng:** **B.** Secure Shell
> *Căn cứ:* `SSH` là viết tắt của `Secure Shell`, giao thức mạng mã hóa cho phép đăng nhập và điều khiển máy chủ từ xa an toàn.

### Câu 300

File cấu hình của Webserver Apache (dùng apache2) được lưu trong file:

- A. /etc/apache.conf
- B. /etc/apache2/apache.conf
- C. /ect/apache2/httpd.conf
- **D. Không có đáp án nào đúng**

> **Đáp án đúng:** **D.** Không có đáp án nào đúng
> *Căn cứ:* Tệp cấu hình chính của `apache2` trên Debian/Ubuntu là `/etc/apache2/apache2.conf` (phương án B thiếu số `2` thành `apache.conf`, phương án C sai chính tả `/ect/...`), nên không có đáp án nào trong A, B, C đúng.

### Câu 301

File cấu hình SquirrelMail là:

- A. /var/www/squirrelmail/config.php
- **B. /etc/squirrelmail/config.php**
- C. /home/squirrelmail/config.php
- D. /usr/share/squirrelmail/config/config.php

> **Đáp án đúng:** **B.** /etc/squirrelmail/config.php
> *Căn cứ:* trên Linux (Debian/Ubuntu), tệp cấu hình chính của SquirrelMail nằm tại `/etc/squirrelmail/config.php` (đồng bộ với Câu 21; đường dẫn ở D chỉ là liên kết mềm trỏ về tệp này) `[Đề gốc chọn D. /usr/share/squirrelmail/config/config.php]`.

### Câu 302

Câu lệnh nào được sử dụng để kiểm tra tính hợp lệ của file cấu hình DNS (BIND) trên hệ điều hành Linux ?

- **A. Named-checkconf**
- B. Systemctl status bind9
- C. Named-checkzone
- D. Dig

> **Đáp án đúng:** **A.** Named-checkconf
> *Căn cứ:* Lệnh `named-checkconf` (trong đề viết hoa chữ đầu `Named-checkconf`) dùng để kiểm tra cú pháp tệp cấu hình chính `named.conf` của BIND; còn `named-checkzone` dùng để kiểm tra tệp dữ liệu từng zone.

### Câu 303

Bản ghi NS (Name Server) cho biết tên của máy chủ tên miền

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Bản ghi `NS` (Name Server) trong DNS chỉ định tên miền của các máy chủ DNS có thẩm quyền (authoritative name servers) quản lý cho một vùng (zone).

### Câu 304

Một khách hàng cần một máy chủ Linux để hoạt động như một máy chủ Microsoft Windows NT. Điều gì sau đây phải được cài đặt cho máy chủ này?

- A. Mạng, hệ thống tập daemon.
- B. File transfer protocol daemon.
- **C. Server của khối tin daemon.**
- D. Syslog daemon.

> **Đáp án đúng:** **C.** Server của khối tin daemon.
> *Căn cứ:* Dịch vụ giúp máy chủ Linux chia sẻ tệp/máy in và hoạt động tương thích với hệ thống Windows (SMB/CIFS - Server Message Block, trong đề dịch là "Server của khối tin daemon") chính là `Samba` (`smbd`).

### Câu 305

Tập tin nào chứa khai báo địa chỉ máy chủ DNS?

- A. /etc/named
- **B. /etc/resolv.conf**
- C. /etc/sysconfig/resolv.conf
- D. /etc/sysconfig/network

> **Đáp án đúng:** **B.** /etc/resolv.conf
> *Căn cứ:* Trên hệ thống Linux/Unix, tệp `/etc/resolv.conf` lưu khai báo các máy chủ DNS phân giải tên miền thông qua chỉ thị `nameserver`.

### Câu 306

Trên Linux, tập tin ... là tập tin cấu hình của dịch vụ SAMBA.

- A. /etc/samba/samba.conf
- **B. /etc/samba/smb.conf**
- C. /etc/smb/samba.conf
- D. /etc/smb/smb.conf

> **Đáp án đúng:** **B.** /etc/samba/smb.conf
> *Căn cứ:* Tệp cấu hình chính của dịch vụ Samba trên Linux được lưu tại `/etc/samba/smb.conf`.

### Câu 307

Trong dịch vụ httpd (Apache), để xây dựng “máy Web ảo”, ta cần chỉ khối dẫn nào?

- A. Directory
- B. VirtualMachine
- **C. VirtualHost**
- D. Tất cả đều sai

> **Đáp án đúng:** **C.** VirtualHost
> *Căn cứ:* Trong Apache HTTP Server, khối chỉ thị `<VirtualHost>` (trong câu hỏi viết dạng `VirtualHost`) được dùng để cấu hình nhiều trang web ảo trên cùng một máy chủ.

### Câu 308

Apache hỗ trợ cấu hình VirtualHost để tạo Webhosting dựa vào những thông số nào?

- A. Địa chỉ IP
- B. Hostname
- C. Địa chỉ vật lý
- **D. Câu a, b**

> **Đáp án đúng:** **D.** Câu a, b
> *Căn cứ:* Apache hỗ trợ hai kiểu cấu hình `VirtualHost` là IP-based (dựa vào địa chỉ IP) và Name-based (dựa vào tên miền/hostname), không dựa vào địa chỉ vật lý (MAC).

### Câu 309

Cú pháp của lệnh ifconfig nào sau đây giúp Anh/Chị thay đổi địa chỉ IP của máy chủ Linux?

- **A. ifconfig eth0 10.10.10.10 netmask 255.0.0.0**
- B. ifconfig eth0 10.10.10.10 255.0.0.0
- C. ifconfig 10.10.10.10 netmask 255.0.0.0
- D. ifconfig 10.10.10.10 255.0.0.0

> **Đáp án đúng:** **A.** ifconfig eth0 10.10.10.10 netmask 255.0.0.0
> *Căn cứ:* Cú pháp chuẩn của lệnh `ifconfig` để gán địa chỉ IP và mặt nạ mạng cho giao diện mạng `eth0` là `ifconfig <interface> <ip> netmask <subnet_mask>`.

### Câu 310

Khi khởi động dịch vụ DNS, để xem thông tin cấu hình có bị lỗi hay không Anh/Chị dùng lệnh gì?

- A. tail /var/messages
- **B. tail /var/log/messages**
- C. tail /var/log/named/messages
- D. tail /var/log/error.log

> **Đáp án đúng:** **B.** tail /var/log/messages
> *Căn cứ:* Trên các hệ thống Linux truyền thống (như RHEL/CentOS dùng syslog), thông điệp nhật ký hệ thống và dịch vụ `named` (BIND) khi khởi động được ghi vào `/var/log/messages` (trên Debian/Ubuntu thường là `/var/log/syslog`), có thể theo dõi cuối tệp bằng lệnh `tail /var/log/messages`.

### Câu 311

Trong Linux, DNS server được phân ra bao nhiêu loại.

- A. 1
- **B. 2**
- C. 3
- D. 4

> **Đáp án đúng:** **B.** 2
> *Căn cứ:* Theo giáo trình quản trị mạng Linux phổ biến, máy chủ DNS thường được phân thành 2 nhóm/vai trò chính: máy chủ chính (Primary/Master) và máy chủ phụ (Secondary/Slave) (hoặc xét theo phân giải xuôi/ngược, có thẩm quyền/caching).

### Câu 312

Sử dụng dịch vụ cấp phát địa chỉ IP của máy chủ DHCP thì không thể gán địa chỉ IP tĩnh cho các máy tính trong mạng.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Máy chủ DHCP hoàn toàn có thể cấp cố định một địa chỉ IP xác định cho từng máy khách theo địa chỉ MAC (gọi là DHCP Reservation / `host ... { hardware ethernet ...; fixed-address ...; }`).

### Câu 313

Các địa chỉ đã được cấp phát qua DHCP (dùng `isc-dhcp-server`) được lưu trong file:

- A. `/etc/dhcpd/dhcpd.leases`
- **B. `/var/lib/dhcp/dhcpd.leases`**
- C. `/var/lib/dhcpd.leases`
- D. `/var/log/dhcpd.leases`

> **Đáp án đúng:** **B.** `/var/lib/dhcp/dhcpd.leases`
> *Căn cứ:* Dịch vụ `isc-dhcp-server` trên Linux (Debian/Ubuntu) lưu cơ sở dữ liệu các địa chỉ IP đã cấp phát tại `/var/lib/dhcp/dhcpd.leases`.

### Câu 314

Trong Linux máy chủ Web Apache luôn sử dụng tài khoản có quyền cao nhất (root) để hoạt động bình thường

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Tiến trình chính của Apache chỉ dùng quyền `root` lúc khởi động để mở cổng đặc quyền (như cổng 80/443), sau đó chuyển sang chạy các tiến trình con bằng tài khoản không có đặc quyền như `www-data` (Debian/Ubuntu) hoặc `apache` (RHEL/CentOS) để đảm bảo an toàn.

### Câu 315

Khi dịch vụ DNS được cài đặt trên Linux, file cấu hình được lưu tại:

- **A. /etc/bind/named.conf**
- B. /etc/resolv.conf
- C. /etc/named.conf
- D. /var/named/db.local

> **Đáp án đúng:** **A.** /etc/bind/named.conf
> *Căn cứ:* Trên các bản phân phối họ Debian/Ubuntu (giáo trình chuẩn dùng `bind9`), tệp cấu hình chính của dịch vụ DNS (BIND) nằm tại `/etc/bind/named.conf` (còn `/etc/named.conf` là đường dẫn trên RHEL/CentOS).

### Câu 316

Để chạy được các trang web động, cần cài đặt máy chủ Web Apache với các mô-đun

- **A. mod_cgi**
- B. mod_ftp
- C. mod_web
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** mod_cgi
> *Căn cứ:* Mô-đun `mod_cgi` (Common Gateway Interface) cho phép máy chủ Web Apache thực thi các tập lệnh/chương trình phía máy chủ (Perl, Python, shell script...) để tạo nội dung trang web động.

### Câu 317

Trong hệ thống Linux, Anh/Chị có thể dùng tiện ích ... để thực hiện cơ chế kết nối máy tính từ xa an toàn và hiệu quả nhất.

- A. telnet
- **B. ssh**
- C. teminal
- D. smb

> **Đáp án đúng:** **B.** ssh
> *Căn cứ:* `ssh` (Secure Shell) sử dụng mã hóa đường truyền và xác thực mạnh, là tiện ích chuẩn và an toàn để kết nối, điều khiển máy tính từ xa trên Linux (trái với `telnet` truyền bản rõ).

### Câu 318

Lệnh ... để kiểm tra lỗi về cú pháp trong tập tin cấu hình smb.conf của dịch vụ SAMBA

- A. test
- B. smbstatus
- **C. testparm**
- D. status

> **Đáp án đúng:** **C.** testparm
> *Căn cứ:* `testparm` là công cụ kiểm tra cú pháp tệp cấu hình `/etc/samba/smb.conf`, còn `smbstatus` chỉ liệt kê trạng thái các kết nối Samba đang hoạt động `[Đề gốc chọn B. smbstatus]`.

### Câu 319

Dịch vụ truyền file FTP không cung cấp cơ chế bảo vệ dữ liệu của người dùng khỏi các truy nhập trái phép

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. FTP có cơ chế xác thực tài khoản (username/password) và kiểm soát quyền truy cập thư mục để ngăn truy nhập trái phép; điểm hạn chế của FTP chuẩn chỉ là không mã hóa đường truyền `[Đề gốc chọn A. Đúng]`.

### Câu 320

Tập tin nhật ký (log) cho biết toàn bộ các lỗi và mức độ cảnh báo mà dịch vụ Web Apache gặp phải khi xử lý các yêu cầu truy nhập là

- A. access.log
- B. apache.log
- **C. error.log**
- D. web.log

> **Đáp án đúng:** **C.** error.log
> *Căn cứ:* Trong Apache, tệp `error.log` ghi nhận toàn bộ thông báo lỗi và cảnh báo khi máy chủ xử lý yêu cầu, còn `access.log` ghi lại lịch sử các lượt truy cập.

### Câu 321

Lệnh nào được sử dụng để khởi động lại dịch vụ DNS (BIND) trên hệ điều hành Linux ?

- **A. Sudo service bind9 restart**
- B. Sudo systemctl start bind9
- C. Sudo systemctl restart named
- D. Các đáp án đều đúng

> **Đáp án đúng:** **A.** Sudo service bind9 restart
> *Căn cứ:* trên Debian/Ubuntu dùng `sudo service bind9 restart` để khởi động lại dịch vụ BIND9; phương án B dùng `start` (chỉ bật dịch vụ chứ không khởi động lại) nên D sai (đồng bộ với Câu 51) `[Đề gốc chọn D. Các đáp án đều đúng]`.

### Câu 322

File cấu hình chính của máy chủ Web Apache là

- A. /etc/apache.conf
- B. /etc/apache2/httpd.conf
- C. /etc/apache2/apache.conf
- **D. Không lựa chọn nào đúng**

> **Đáp án đúng:** **D.** Không lựa chọn nào đúng
> *Căn cứ:* tệp cấu hình chính của Apache2 trên Debian/Ubuntu là `/etc/apache2/apache2.conf` (trên RHEL/CentOS là `/etc/httpd/conf/httpd.conf`); phương án C bị thiếu số `2` ở tên tệp nên cả A, B, C đều sai (đồng bộ với Câu 14) `[Đề gốc chọn C. /etc/apache2/apache.conf]`.

### Câu 323

Người quản trị xác định dịch vụ chuyển thư dùng SMTP có hoạt động trên máy chủ mailServer bằng cách dùng câu lệnh

- A. ping mailServer
- B. telnet smtp.mailServer
- **C. telnet mailServer 25**
- D. ping mailServer 25

> **Đáp án đúng:** **C.** telnet mailServer 25
> *Căn cứ:* Giao thức SMTP mặc định lắng nghe trên cổng TCP `25`; lệnh `telnet mailServer 25` dùng để kiểm tra kết nối TCP tới cổng `25` của máy chủ `mailServer`.

### Câu 324

Dịch vụ DNS (BIND) trên Linux sử dụng file nào để lưu trữ thông tin chính của các zone?

- A. `/etc/bind/named.conf`
- **B. `/etc/bind/named.conf.local`**
- C. `/etc/bind/db.local`
- D. `/etc/bind/named.conf.options`

> **Đáp án đúng:** **B.** `/etc/bind/named.conf.local`
> *Căn cứ:* Trong BIND9 trên Linux (Debian/Ubuntu), `/etc/bind/named.conf.local` là tệp khai báo cấu hình các zone (forward zone, reverse zone), còn `/etc/bind/named.conf` chủ yếu chỉ chứa các chỉ thị `include`.

### Câu 325

Trong tập tin “httpd.conf” khai báo nào dưới đây là sai:

- **A. Alias /image/ /ftp/pub**
- B. DocumentRoot /var/www/html
- C. ServerRoot /etc/httpd
- D. DirectoryIndex index.cgi

> **Đáp án đúng:** **A.** Alias /image/ /ftp/pub
> *Căn cứ:* Trong Apache, nếu đường dẫn URL của Alias có dấu / ở cuối thì đường dẫn thư mục cũng phải có dấu / (Alias /image/ /ftp/pub/). Khai báo A thiếu dấu / nên sai. DocumentRoot, ServerRoot và DirectoryIndex index.cgi đều là khai báo hợp lệ.

### Câu 326

Giao thức cho phép người dùng tải thư điện tử về máy tính cá nhân để đọc là:

- **A. POP3**
- B. IMAP
- C. MAPS
- D. MAP3

> **Đáp án đúng:** **A.** POP3
> *Căn cứ:* `POP3` là giao thức được thiết kế để tải thư từ máy chủ về lưu trữ và đọc trên máy tính cá nhân (tương tự Câu 10); còn `IMAP` chủ yếu đồng bộ và quản lý thư trực tiếp trên máy chủ.

### Câu 327

Để đảm bảo an toàn dữ liệu cho người dùng, dịch vụ telnet mã hóa dữ liệu đường truyền

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. `Telnet` truyền toàn bộ dữ liệu (kể cả tên đăng nhập và mật khẩu) dưới dạng bản rõ (`plaintext`) không mã hóa; dịch vụ mã hóa đường truyền thay thế cho Telnet là `SSH`.

### Câu 328

Người dùng SSH không cần cung cấp tên người dùng và mật khẩu vì

- **A. sử dụng mã khóa công khai**
- B. mã hóa dữ liệu đường truyền
- C. mã hóa mật khẩu người dùng
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** sử dụng mã khóa công khai
> *Căn cứ:* SSH hỗ trợ xác thực bằng cặp khóa công khai/bí mật (public-key authentication): máy khách dùng khóa bí mật để xác thực với khóa công khai lưu trên máy chủ (thay cho việc nhập mật khẩu thủ công; khi trùng tên tài khoản cục bộ hoặc đã cấu hình trong `~/.ssh/config` cũng không cần nhập tên người dùng).

### Câu 329

Dịch vụ SSH cung cấp kết nối cho các máy tính chạy hệ điều hành Unix/Linux mà không sử dụng được trên máy chạy Windows

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Giao thức SSH hoạt động đa nền tảng; máy tính Windows có thể dùng phần mềm SSH client (như PuTTY, OpenSSH tích hợp sẵn trên Windows 10/11) để kết nối, thậm chí cài đặt OpenSSH Server trên Windows.

### Câu 330

Dịch vụ truyền file FTP cung cấp giao diện đồ họa để người dùng dễ dàng truy nhập file

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Bản thân FTP (File Transfer Protocol) là giao thức truyền tệp ở tầng ứng dụng hoạt động qua dòng lệnh/phiên bản giao thức văn bản, không tự cung cấp giao diện đồ họa (GUI chỉ do các phần mềm client bên thứ ba như FileZilla, WinSCP tạo ra).

### Câu 331

Máy chủ tên miền sao lưu các truy vấn/kết quả ánh xạ giữa địa chỉ IP và tên miền là

- **A. Máy chủ đệm**
- B. Máy chủ phụ (thứ cấp)
- C. Máy chủ DNS
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Máy chủ đệm
> *Căn cứ:* Máy chủ DNS đệm (Caching-only DNS server) lưu tạm thời (cache) kết quả các truy vấn phân giải tên miền – địa chỉ IP đã thực hiện để trả lời nhanh cho các truy vấn lặp lại sau đó.

### Câu 332

Câu lệnh nào sau đây cho phép người dùng sử dụng được thư mục chia sẻ sharedFolder của máy chủ FileServer qua dịch vụ NFS

- **A. sudo mount FileServer:/sharedFolder /home/networkedFolder**
- B. sudo nfsmount FileServer:/sharedFolder /home/networkedFolder
- C. sudo mountnfs FileServer:/sharedFolder /home/networkedFolder
- D. sudo nfs FileServer:/sharedFolder /home/networkedFolder

> **Đáp án đúng:** **A.** sudo mount FileServer:/sharedFolder /home/networkedFolder
> *Căn cứ:* Để gắn (mount) thư mục chia sẻ qua NFS trên Linux, ta sử dụng lệnh `mount` chuẩn với cú pháp `sudo mount <máy_chủ>:<thư_mục_chia_sẻ> <điểm_gắn_cục_bộ>`; các lệnh `nfsmount`, `mountnfs`, `nfs` đều không phải lệnh chuẩn.

### Câu 333

File cấu hình của dịch vụ DHCP trong hệ điều hành Linux được lưu tại:

- A. `/etc/dhcpd.conf`
- B. `/etc/dhcp/dhcp.conf`
- C. `/var/lib/dhcp/dhcpd.leases`
- **D. `/etc/dhcp/dhcpd.conf`**

> **Đáp án đúng:** **D.** `/etc/dhcp/dhcpd.conf`
> *Căn cứ:* Tệp cấu hình chính của dịch vụ DHCP (`isc-dhcp-server`) trên Linux được lưu tại `/etc/dhcp/dhcpd.conf` (còn `/var/lib/dhcp/dhcpd.leases` là tệp lưu danh sách địa chỉ IP đã cấp phát).

### Câu 334

Trong môi trường Linux, lệnh ... dùng để tạo swap directory cho Squid proxy

- A. Squid -a
- **B. Squid -z**
- C. Squid create
- D. Squid -l

> **Đáp án đúng:** **B.** Squid -z
> *Căn cứ:* Tùy chọn `-z` của lệnh `squid` (trong đề viết hoa chữ đầu `Squid -z`) dùng để khởi tạo các thư mục cache/swap (`cache_dir`) cho Squid proxy server trước khi chạy lần đầu.

### Câu 335

... là lệnh cho phép lưu trữ các luật (rules) trên Firewall vào file cấu hình /etc/sysconfig/iptables.

- **A. Iptables-save**
- B. service iptables save
- C. iptables save
- D. service save iptables

> **Đáp án đúng:** **A.** Iptables-save
> *Căn cứ:* Trong câu hỏi này chọn `iptables-save` (đề viết hoa `Iptables-save`), công cụ xuất các luật tường lửa hiện hành ra chuẩn đầu ra để chuyển hướng lưu vào `/etc/sysconfig/iptables` (trên RHEL/CentOS cũ cũng có thể dùng `service iptables save`, nhưng đề chuẩn chọn A).

### Câu 336

Tập tin nào chứa những thông tin cấu hình chính cho BIND(DNS)?

- A. /etc.bind.conf
- **B. /etc/named.conf**
- C. /etc/dns.conf
- D. /var/named.conf

> **Đáp án đúng:** **B.** /etc/named.conf
> *Căn cứ:* Trên các hệ thống Linux họ Red Hat/CentOS (và cấu hình BIND tiêu chuẩn nói chung), tệp cấu hình chính của dịch vụ BIND là `/etc/named.conf` (trên Debian/Ubuntu là `/etc/bind/named.conf`).

### Câu 337

Người dùng sử dụng dịch vụ FTP từ địa chỉ mydomain.com bằng cách sử dụng câu lệnh

- **A. ftp mydomain.com**
- B. ftp open mydomain.com
- C. ftp mydomain.com 21
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** ftp mydomain.com
> *Căn cứ:* Lệnh kết nối FTP từ dòng lệnh sử dụng cú pháp chuẩn `ftp <tên_miền_hoặc_IP>` (mặc định dùng cổng `21`), tức `ftp mydomain.com` (còn `open` là lệnh con nhập sau khi đã vào giao diện tương tác của `ftp`).

### Câu 338

... là máy chủ Mail giữ vai trò trung gian để chuyển mail giữa các vị trí không kết nối trực tiếp được với nhau, nó phân giải địa chỉ người nhận để chuyển giữa các mail server hoặc chuyển đến mail gateway.

- A. Mailbox
- **B. Mail Host**
- C. Mail Client
- D. Mail POP

> **Đáp án đúng:** **B.** Mail Host
> *Căn cứ:* máy chủ đóng vai trò trung gian phân giải địa chỉ và chuyển tiếp thư giữa các mail server hoặc tới mail gateway là Mail Host / Mail Relay (MTA); còn POP (POP3) chỉ là giao thức tải thư về máy khách `[Đề gốc chọn D. Mail POP]`.

### Câu 339

Dịch vụ SMTP chạy ở port nào?

- A. 22
- B. 23
- C. 24
- **D. 25**

> **Đáp án đúng:** **D.** 25
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Giao thức gửi thư SMTP mặc định hoạt động tại cổng TCP 25 (`22` là SSH, `23` là Telnet). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L051`)

### Câu 340

Dịch vụ www chạy ở port nào?

- A. 53
- **B. 80**
- C. 110
- D. 443

> **Đáp án đúng:** **B.** 80
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Dịch vụ Web HTTP truyền thống chạy ở cổng `80` (HTTPS là `443`, DNS là `53`, POP3 là `110`). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L052`)

### Câu 341

Dịch vụ nào cho phép ta truyền file qua mạng?

- A. `http`
- **B. `ftp`**
- C. `uucp`
- D. `mc`

> **Đáp án đúng:** **B.** `ftp`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] FTP (File Transfer Protocol) là dịch vụ chuyên dụng truyền tải tập tin qua mạng. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L053`)

### Câu 342

Tập tin nào chứa ánh xạ tên-địa chỉ IP cục bộ?

- A. `/etc/host.conf`
- **B. `/etc/hosts`**
- C. `/etc/resolv.conf`
- D. `/etc/named.conf`

> **Đáp án đúng:** **B.** `/etc/hosts`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] `/etc/hosts` lưu bảng ánh xạ tĩnh giữa địa chỉ IP và tên miền/hostname cục bộ. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L061`)

### Câu 343

Để bật ngay lập tức chức năng chuyển gói tin (IP Forward), ta thực hiện:

- A. Sửa nội dung tập tin `"/etc/sysctl.conf"`
- **B. Thi hành lệnh `echo 1 > /proc/sys/net/ipv4/ip_forward`**
- C. Thi hành lệnh `echo 1 > net.ipv4.ip_forward`
- D. Thi hành lệnh `./proc/sys/net/ipv4/ip_forward=1`

> **Đáp án đúng:** **B.** Thi hành lệnh `echo 1 > /proc/sys/net/ipv4/ip_forward`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Ghi giá trị `1` vào tệp ảo `/proc/sys/net/ipv4/ip_forward` kích hoạt chuyển tiếp gói tin IPv4 ngay lập tức trong kernel (còn `sysctl.conf` cần `sysctl -p` hoặc reboot). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L089`)

## Chương 8: Bảo trì, khắc phục lỗi và giám sát hoạt động của Linux/Unix

### Câu 344

Trong Ubuntu các thao tác của người dùng được lưu trong

- A. .history
- B. .session_history
- **C. .bash_history**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** .bash_history
> *Căn cứ:* Shell Bash mặc định trên Ubuntu lưu lịch sử các câu lệnh người dùng đã thực thi vào tệp ẩn `~/.bash_history` trong thư mục cá nhân của từng người dùng.

### Câu 345

Trong môi trường Linux, tập tin ... ghi nhận tất cả giao dịch giữa Web Server và Web client.

- A. /var/log/httpd.log
- **B. /var/log/httpd/access_log**
- C. /var/log/messages
- D. /var/log/httpd/transaction_log

> **Đáp án đúng:** **B.** /var/log/httpd/access_log
> *Căn cứ:* Trên các bản phân phối Linux dùng Apache HTTP Server (`httpd`), nhật ký `/var/log/httpd/access_log` ghi nhận toàn bộ các yêu cầu và giao dịch truy cập giữa máy khách (Web client) và máy chủ Web; `/var/log/messages` ghi log chung của hệ thống.

### Câu 346

Dịch vụ sao lưu và khôi phục của Ubuntu chỉ cho phép sao lưu ra thiết bị lưu trữ cục bộ như đĩa cứng hay đĩa quang

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Tiện ích sao lưu của Ubuntu (như `Deja Dup` / Backups) hỗ trợ sao lưu cả ra thiết bị cục bộ lẫn lưu trữ từ xa qua mạng (SSH/SFTP, FTP, Samba/Windows share, WebDAV hoặc dịch vụ đám mây).

### Câu 347

Lệnh nào được sử dụng để cho người dùng thiết lập lịch của riêng họ?

- A. vi ~/.crontab
- B. cp /etc/crontab
- C. crontab –v
- **D. crontab –e**

> **Đáp án đúng:** **D.** crontab –e
> *Căn cứ:* Lệnh `crontab -e` (edit) mở tệp lịch tác vụ cá nhân của người dùng hiện tại để thêm, sửa hoặc xóa lịch chạy định kỳ; còn `/etc/crontab` là tệp cấu hình cron chung của toàn hệ thống.

### Câu 348

Để tạm thời stop một card mạng ta dùng lệnh nào

- A. ifconfig eth0 up
- B. ifconfig eth0 stop
- C. ifconfig eth0 start
- **D. ifconfig eth0 down**

> **Đáp án đúng:** **D.** ifconfig eth0 down
> *Căn cứ:* Lệnh `ifconfig` dùng tham số `down` để tắt tạm thời giao diện mạng (`ifconfig eth0 down`) và `up` để bật lại, không có tham số `stop`. [Đề gốc chọn B. ifconfig eth0 stop]

### Câu 349

Chương trình cho phép sao lưu hệ thống Linux ra ổ cứng sử dụng giao diện Web là

- **A. BackupPC**
- B. BackupServer
- C. BackupWorkstation
- D. Backup

> **Đáp án đúng:** **A.** BackupPC
> *Căn cứ:* `BackupPC` là phần mềm mã nguồn mở hỗ trợ sao lưu hệ thống Linux/Windows ra ổ đĩa cứng máy chủ sao lưu và quản trị thông qua giao diện Web.

### Câu 350

Trong RedHat Linux, tên tài khoản người dùng:

- A. Là duy nhất
- B. Phân biệt chữ thường với chữ hoa
- C. Không được bắt đầu bằng một ký số
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Trong RedHat Linux, tên tài khoản người dùng (username) phải là duy nhất trên hệ thống, có phân biệt chữ hoa với chữ thường (case-sensitive) và theo quy chuẩn đặt tên chuẩn POSIX/Shadow-utils không bắt đầu bằng chữ số.

### Câu 351

Cho biết ý nghĩa của một mục từ crond như sau: `10 5 * * * /bin/foo`

- A. Thực thi /bin/foo vào lúc 10:05 sáng mỗi ngày
- B. Thực thi /bin/foo vào 10 tháng 5 hàng năm
- **C. Thực thi /bin/foo vào lúc 5:10 sáng mỗi ngày**
- D. Không câu nào đúng

> **Đáp án đúng:** **C.** Thực thi /bin/foo vào lúc 5:10 sáng mỗi ngày
> *Căn cứ:* Cấu trúc 5 trường thời gian của `crontab` lần lượt là `phút (10) giờ (5) ngày_trong_tháng (*) tháng (*) thứ_trong_tuần (*)`, do đó dòng lệnh này thực thi `/bin/foo` vào lúc 5 giờ 10 phút sáng hằng ngày.

### Câu 352

Làm thế nào để login từ xa qua mạng vào một máy Linux

- A. Dùng telnet
- B. Dùng ssh
- C. Dùng rlogin
- **D. Cả 3 cách trên**

> **Đáp án đúng:** **D.** Cả 3 cách trên
> *Căn cứ:* Cả ba công cụ `telnet`, `ssh` và `rlogin` đều cho phép đăng nhập từ xa qua mạng vào máy Linux (trong đó `ssh` được khuyến dùng vì mã hóa kết nối, còn `telnet` và `rlogin` truyền văn bản rõ).

### Câu 353

Câu lệnh `sudo auditctl -w /var/www/html` có tác dụng:

- **A. Thực hiện việc giám sát truy nhập tới thư mục `/var/www/html`**
- B. Chỉ liệt kê lịch sử kiểm toán đã ghi nhận của thư mục `/var/www/html`
- C. Loại bỏ việc giám sát truy nhập tới thư mục `/var/www/html`
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Thực hiện việc giám sát truy nhập tới thư mục `/var/www/html`
> *Căn cứ:* [Đã chuẩn hóa đường dẫn và phương án nhiễu] Tham số `-w` (watch) của `auditctl` thêm quy tắc theo dõi truy cập vào `/var/www/html` (đã bổ sung dấu `/` đầu bị thiếu ở đề gốc và tách rõ phương án nhiễu B; xem lịch sử dùng `ausearch`, xóa quy tắc dùng `-W`). (`H8-13`)

### Câu 354

Để chép nội dung file1 vào cuối file2, sử dụng lệnh?

- A. cat file1 file2
- B. more file1 >file2
- **C. cat file1 >> file2**
- D. copy file1 | file2

> **Đáp án đúng:** **C.** cat file1 >> file2
> *Căn cứ:* Toán tử `>>` chuyển hướng đầu ra chuẩn để ghi nối (append) vào cuối tệp đích mà không ghi đè dữ liệu cũ, nên `cat file1 >> file2` sẽ nối nội dung `file1` vào cuối `file2`; toán tử `>` sẽ ghi đè.

### Câu 355

“/xyz” là một symbolic link của “/tmp/dir”, lệnh nào sau đây cho phép ta chuyển vào thư mục “/tmp/dir”?

- A. cd –L /xyz
- B. cd –P /xyz
- C. cd /xyz
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Cả `cd /xyz` (mặc định theo đường dẫn logic), `cd -L /xyz` (theo liên kết tượng trưng) và `cd -P /xyz` (theo đường dẫn vật lý thực) đều chuyển thư mục làm việc hiện tại vào đích `/tmp/dir` mà `/xyz` trỏ tới.

### Câu 356

Chọn đáp án đúng nhất về file passwd:

- A. Thay đổi mật khẩu người dùng (lưu tại /etc và bản sao lưu tại /usr/bin)
- **B. /etc/passwd dùng lưu trữ thông tin người dùng, còn /usr/bin/passwd là lệnh thay đổi mật khẩu**
- C. Lưu trữ thông tin người dùng (lưu tại /etc và bản sao lưu tại /usr/bin)
- D. Thực hiện hai chức năng trên (lưu tại /etc và bản sao lưu tại /usr/bin)

> **Đáp án đúng:** **B.** /etc/passwd dùng lưu trữ thông tin người dùng, còn /usr/bin/passwd là lệnh thay đổi mật khẩu
> *Căn cứ:* Trên Linux/Unix, `/etc/passwd` là tệp văn bản lưu thông tin tài khoản người dùng (username, UID, GID, home directory, shell), còn `/usr/bin/passwd` là tệp thực thi của lệnh `passwd` dùng để đổi mật khẩu.

### Câu 357

Mục tiêu chính của việc kiểm toán hệ thống là

- A. Phát hiện xâm nhập vào hệ thống quản lý
- B. Phát hiện việc lây nhiễm các phần mềm độc hại
- C. Phát hiện các bất thường trong quá trình vận hành hệ thống
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Kiểm toán hệ thống (System Auditing) ghi nhận và phân tích các sự kiện bảo mật, truy nhập và vận hành nhằm phát hiện xâm nhập trái phép, dấu hiệu lây nhiễm phần mềm độc hại cũng như các bất thường trong quá trình hoạt động.

### Câu 358

Anh/Chị hãy chọn phát biểu đúng nhất về chương trình lập lịch trong Linux.

- A. Lệnh at thực hiện các tiến trình tại một thời điểm định trước, lệnh batch thực hiện các tiến trình khi mức tải của hệ thống dưới 30%
- **B. Lệnh at thực hiện các tiến trình tại một thời điểm định trước, lệnh batch thực hiện các tiến trình khi mức tải của hệ thống dưới 20%**
- C. Lệnh batch thực hiện các tiến trình tại một thời điểm định trước, lệnh at thực hiện các tiến trình khi mức tải của hệ thống dưới 20%
- D. Lệnh batch thực hiện các tiến trình tại một thời điểm định trước, lệnh at thực hiện các tiến trình khi mức tải của hệ thống dưới 30%

> **Đáp án đúng:** **B.** Lệnh at thực hiện các tiến trình tại một thời điểm định trước, lệnh batch thực hiện các tiến trình khi mức tải của hệ thống dưới 20%
> *Căn cứ:* Trong bộ tiện ích lập lịch một lần trên Linux, lệnh `at` chạy tác vụ đúng tại thời điểm được chỉ định trước, còn lệnh `batch` xếp hàng chờ và chỉ thực thi khi mức tải trung bình (load average) của hệ thống giảm xuống dưới ngưỡng thấp (theo giáo trình quy ước là dưới 20%, tương ứng tải hệ thống nhàn rỗi).

### Câu 359

Khi quên mật khẩu đăng nhập, người quản trị Ubuntu dùng tính năng nào sau đây của tiện ích Recovery

- **A. root: chạy giao diện dòng lệnh**
- B. dpkg: Sửa phần mềm bị hỏng
- C. grub: cập nhật trình nạp khởi động grub
- D. resume: khởi động bình thường

> **Đáp án đúng:** **A.** root: chạy giao diện dòng lệnh
> *Căn cứ:* Trong menu `Recovery Mode` của Ubuntu, mục `root` mở phiên làm việc shell dòng lệnh với quyền quản trị viên tối cao, cho phép mount lại phân vùng đọc/ghi và dùng lệnh `passwd` để đặt lại mật khẩu bị quên.

### Câu 360

Khi sao lưu, việc xác định khối lượng dữ liệu khó khăn là do

- A. Nhu cầu và tình hình phát triển của cơ quan/tổ chức
- B. Tính chất của dữ liệu
- C. Tần suất và khối lượng thay đổi dữ liệu
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Khối lượng dữ liệu cần sao lưu khó xác định vì phụ thuộc đồng thời vào nhu cầu và tình hình phát triển của tổ chức, tính chất của dữ liệu, cũng như tần suất và khối lượng thay đổi dữ liệu, nên cả ba yếu tố A, B, C đều đúng.

### Câu 361

Để tăng độ bảo vệ và tin cậy của việc sao lưu, người quản trị nên

- A. Sao lưu toàn bộ hệ thống sang ổ cứng khác
- B. Sao lưu toàn bộ hệ thống sang băng từ
- C. Sao lưu toàn bộ hệ thống sang ổ đĩa quang
- **D. Sao lưu toàn bộ hệ thống qua mạng sang vị trí khác với hệ thống đang vận hành**

> **Đáp án đúng:** **D.** Sao lưu toàn bộ hệ thống qua mạng sang vị trí khác với hệ thống đang vận hành
> *Căn cứ:* Theo nguyên tắc sao lưu an toàn (như quy tắc 3-2-1), bản sao lưu lưu trữ tách biệt về mặt địa lý/vị trí qua mạng (off-site) giúp bảo vệ dữ liệu an toàn ngay cả khi toàn bộ máy chủ hoặc vị trí vận hành chính gặp sự cố phần cứng, cháy nổ hay thiên tai.

### Câu 362

Khi cần biết thông tin về các cổng và các giao thức mạng đang hoạt động của hệ thống, người quản trị dùng câu lệnh

- **A. netstat**
- B. top
- C. ipconfig
- D. nslookup

> **Đáp án đúng:** **A.** netstat
> *Căn cứ:* Lệnh `netstat` (network statistics) dùng để kiểm tra các kết nối mạng đang hoạt động, cổng (port) đang lắng nghe và bảng định tuyến/thống kê giao thức; `top` xem tiến trình, `nslookup` truy vấn DNS và `ipconfig` là lệnh cấu hình mạng trên Windows.

### Câu 363

Khi cài RedHat Linux ở chế độ nào thì các partition DOS bị xoá hết

- A. Workstation
- **B. Server**
- C. Workstation and Server
- D. Không cái nào đúng

> **Đáp án đúng:** **B.** Server
> *Căn cứ:* Trong trình cài đặt RedHat Linux truyền thống (theo giáo trình môn học), chế độ cài đặt `Server` mặc định tự động xóa toàn bộ các phân vùng hiện có trên ổ đĩa (bao gồm cả phân vùng DOS/Windows) để phân vùng lại cho máy chủ.

### Câu 364

Câu lệnh cho phép khôi phục toàn bộ hệ thống tập tin của Linux là

- **A. restore**
- B. recovery
- C. resume
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** restore
> *Căn cứ:* Cặp lệnh sao lưu và phục hồi hệ thống tệp truyền thống trên Unix/Linux (nhất là ext2/ext3/ext4) là `dump` (sao lưu) và `restore` (khôi phục lại từ bản sao lưu do `dump` tạo ra).

### Câu 365

Để kiểm tra dung lượng đĩa cứng còn trống, ta dùng lệnh:

- A. du –a
- B. df –a
- **C. df**
- D. du

> **Đáp án đúng:** **C.** df
> *Căn cứ:* `df` (disk free) là câu lệnh chuẩn kiểm tra dung lượng trống của các phân vùng ổ đĩa đang mount (`df -a` liệt kê thêm cả các pseudo-filesystem ảo dung lượng 0 gây nhiễu; `du` dùng tính dung lượng thư mục/tệp). [Đề gốc chọn B. df –a]

### Câu 366

Trong môi trường Linux, tùy chọn ... của lệnh shutdown cho phép bỏ qua fsck khi khởi động lại hệ thống

- A. -s
- B. -r
- C. -o
- **D. -f**

> **Đáp án đúng:** **D.** -f
> *Căn cứ:* Trong lệnh `shutdown` truyền thống trên Linux (SysVinit), tùy chọn `-f` (fast) bỏ qua bước kiểm tra hệ thống tệp `fsck` trong lần khởi động lại kế tiếp (ngược với `-F` là bắt buộc chạy `fsck`).

### Câu 367

Bạn tạo một user sinhvien mới bằng cách thêm vào /etc/passwd file một dòng như sau: `sinhvien:abcdef:501:501:tensinhvien:/home/sinhvien:/bin/bash`. Sau đó sinh viên gặp bạn và nói không logon vào hệ thống được. Bạn kiểm tra và thấy tên user và mật khẩu đều đúng. Điều gì đã xảy ra?

- A. UID và GID giống nhau
- B. Bạn không gõ khoảng trống hoặc ngoặc kép vào những vị trí cần thiết.
- **C. Bạn không thể nhập mật khẩu trực tiếp .Cần dùng lệnh passwd command để đăng ký mật khẩu cho user.**
- D. Tên người dùng quá ngắn, tối thiểu nó phải có độ dài 6 ký tự.

> **Đáp án đúng:** **C.** Bạn không thể nhập mật khẩu trực tiếp .Cần dùng lệnh passwd command để đăng ký mật khẩu cho user.
> *Căn cứ:* Hệ thống Linux hiện đại lưu mật khẩu đã băm (hashed) trong tệp `/etc/shadow` (trường mật khẩu trong `/etc/passwd` chỉ chứa ký tự giữ chỗ `x`), do đó không thể gõ trực tiếp mật khẩu văn bản rõ vào `/etc/passwd` mà phải dùng lệnh `passwd` để tạo và lưu mật khẩu hợp lệ.

### Câu 368

Để xem tải của hệ thống Linux ta dùng lệnh nào

- **A. Lệnh top**
- B. Lệnh free
- C. Lệnh performance
- D. Không thể biết

> **Đáp án đúng:** **A.** Lệnh top
> *Căn cứ:* Lệnh `top` hiển thị theo thời gian thực thông số tải hệ thống (load average), mức sử dụng CPU, bộ nhớ và các tiến trình đang chạy; `free` chỉ xem dung lượng RAM/swap.

### Câu 369

Câu lệnh cho phép sao lưu toàn bộ hệ thống tập tin của Linux là

- A. backup
- B. tar
- **C. dump**
- D. shadow

> **Đáp án đúng:** **C.** dump
> *Căn cứ:* Lệnh `dump` được thiết kế chuyên dụng để sao lưu toàn bộ hệ thống tệp (filesystem) trên Linux/Unix theo từng cấp độ (full hoặc incremental backup), đi kèm với lệnh `restore` để phục hồi.

### Câu 370

Trong hệ thống Linux user nào có quyền cao nhất

- A. User administrator
- B. User root
- C. User admin
- **D. User có UID=0**

> **Đáp án đúng:** **D.** User có UID=0
> *Căn cứ:* Nhân Linux kiểm tra quyền quản trị tối cao (superuser) hoàn toàn dựa trên mã định danh `UID=0` chứ không dựa trên tên tài khoản (mặc định tài khoản tên `root` được gán `UID=0`). [Đề gốc chọn B. User root]

### Câu 371

Trong hệ điều hành Linux có nói đến thuật ngữ FSF, là viết tắt của:

- A. Free Source Files
- B. Files Security Federation
- C. File System Firmware
- **D. Free Software Foundation**

> **Đáp án đúng:** **D.** Free Software Foundation
> *Căn cứ:* FSF là viết tắt của `Free Software Foundation` (Tổ chức Phần mềm Tự do), tổ chức sáng lập dự án GNU và giấy phép GPL đóng vai trò nền tảng cho hệ điều hành GNU/Linux.

### Câu 372

Trong Unix/Linux việc cài đặt phần mềm được tiến hành thông qua việc sử dụng gói phần mềm quản lý cài đặt như RPM-Redhat Package Manager hay DPMS- Debian Package Management System

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Hệ thống quản lý gói phần mềm của Debian là `dpkg` / `APT`, không phải `DPMS` (`DPMS` là Display Power Management Signaling — chuẩn quản lý tiết kiệm điện màn hình). [Đề gốc chọn A. Đúng]

### Câu 373

Khi người quản trị sử dụng câu lệnh `sudo auditctl -w /etc/passwd -p w` có nghĩa là:

- A. Người quản trị muốn giám sát tất cả các truy nhập đến file `passwd`
- B. Người quản trị muốn giám sát tất cả các truy nhập và ghi đến file `passwd`
- C. Người quản trị muốn giám sát tất cả các truy nhập đọc đến file `passwd`
- **D. Người quản trị muốn giám sát tất cả các truy nhập sửa đổi đến file `passwd`**

> **Đáp án đúng:** **D.** Người quản trị muốn giám sát tất cả các truy nhập sửa đổi đến file `passwd`
> *Căn cứ:* Tùy chọn `-p w` (write) trong `auditctl` chỉ định giám sát mọi hành vi ghi/sửa đổi nội dung tệp `/etc/passwd`. (`H8-11`)

### Câu 374

Để dừng một tiến trình ta dùng lệnh nào:

- A. stop
- **B. kill**
- C. shutdown
- D. halt

> **Đáp án đúng:** **B.** kill
> *Căn cứ:* Lệnh `kill` gửi tín hiệu (mặc định là `SIGTERM`, hoặc `SIGKILL` với `-9`) tới tiến trình thông qua PID để yêu cầu dừng hoặc chấm dứt tiến trình đang chạy trên Linux.

### Câu 375

Nếu muốn xem `"crond"` được cấu hình để khởi động ở mức thi hành (runlevel) nào, ta thi hành lệnh?

- A. `chkconfig -list -crond`
- B. `chkconfig -l crond`
- **C. `chkconfig --list crond`**
- D. `chkconfig crond`

> **Đáp án đúng:** **C.** `chkconfig --list crond`
> *Căn cứ:* [Quản trị gói & Dịch vụ — Đã đính chính đáp án gốc] Cú pháp đúng là `chkconfig --list crond` (hai dấu gạch ngang trước `list`). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L087`)
