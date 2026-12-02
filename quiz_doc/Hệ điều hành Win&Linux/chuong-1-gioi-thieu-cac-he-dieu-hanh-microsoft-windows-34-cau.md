# Chương 1: Giới thiệu các hệ điều hành Microsoft Windows (34 câu)

## Chương 1: Giới thiệu các hệ điều hành Microsoft Windows

### Câu 1

Windows NT 3.1 cần phải được kích hoạt trước khi dùng

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Windows Product Activation (WPA) lần đầu được Microsoft áp dụng từ Windows XP (năm 2001); các phiên bản trước đó như Windows NT 3.1 chỉ dùng khóa sản phẩm (Product Key/CD Key) khi cài đặt, không yêu cầu kích hoạt trực tuyến.

### Câu 2

Để chạy dòng lệnh trong windows:

- A. Run terminal.exe
- B. Run ps.exe
- **C. Run cmd.exe**
- D. Run command.com

> **Đáp án đúng:** **C.** Run cmd.exe
> *Căn cứ:* Trong Windows NT/XP/7/10/11, trình thông dịch dòng lệnh mặc định là `cmd.exe` (Command Prompt), có thể mở nhanh bằng hộp thoại Run (`Win + R`) và nhập `cmd.exe`. `terminal.exe` hay `ps.exe` không phải lệnh chuẩn này, còn `command.com` là trình thông dịch 16-bit cũ của MS-DOS/Windows 9x.

### Câu 3

Giới hạn 32GB của FAT 32 trong môi trường Windows là do

- A. Thiết kế của FAT 32
- **B. Công cụ format của Windows**
- C. Cả hai

> **Đáp án đúng:** **B.** Công cụ format của Windows
> *Căn cứ:* Về mặt thiết kế, `FAT32` hỗ trợ dung lượng phân vùng tối đa lên tới `2TB` (với sector 512 byte). Giới hạn `32GB` trên Windows là do công cụ định dạng (`Format`/`Disk Management`) tích hợp sẵn của Windows áp đặt để khuyến khích sử dụng `NTFS`.

### Câu 4

Tường lửa không thể chống lại:

- **A. Các hiểm họa từ bên trong**
- B. Tấn công từ mạng Internet
- C. Các hiểm họa từ bên ngoài
- D. Tấn công giả mạo địa chỉ

> **Đáp án đúng:** **A.** Các hiểm họa từ bên trong
> *Căn cứ:* Tường lửa (Firewall) kiểm soát lưu lượng mạng đi qua ranh giới giữa mạng nội bộ và mạng bên ngoài (như Internet), do đó không thể ngăn chặn trực tiếp các mối đe dọa xuất phát từ bên trong mạng nội bộ.

### Câu 5

Windows 3.1 hỗ trợ các hệ thống file

- A. FAT/NTFS
- **B. FAT**
- C. NTFS
- D. xFAT

> **Đáp án đúng:** **B.** FAT
> *Căn cứ:* Windows 3.1 chạy trên nền tảng MS-DOS nên chỉ hỗ trợ hệ thống tệp `FAT` (FAT12/FAT16). `NTFS` ra mắt cùng dòng Windows NT và không được hỗ trợ trên Windows 3.1.

### Câu 6

Trong Windows, các thông tin về người dùng hiện thời được lưu trong

- **A. HKEY_CURRENT_USER**
- B. HKEY_LOCAL
- C. HKEY_USERS
- D. HKEY_ROOT

> **Đáp án đúng:** **A.** HKEY_CURRENT_USER
> *Căn cứ:* Trong Windows Registry, nhánh gốc `HKEY_CURRENT_USER` (`HKCU`) chứa các thiết lập cấu hình, tùy chọn và môi trường riêng của tài khoản người dùng đang đăng nhập hiện tại.

### Câu 7

Windows PowerShell cung cấp giao diện dòng lệnh với các nhóm lệnh được xây dựng trước gọi là

- A. cmd
- B. script
- **C. cmdlet**
- D. scriptlet

> **Đáp án đúng:** **C.** cmdlet
> *Căn cứ:* Windows PowerShell sử dụng các lệnh nhẹ được biên dịch sẵn theo mô hình động từ–danh từ (như `Get-Process`, `Set-Location`) gọi là `cmdlet` (command-let).

### Câu 8

Chương trình để chạy dòng lệnh trong windows

- **A. cmd.exe**
- B. command.com
- C. powershell
- D. Start.exe

> **Đáp án đúng:** **A.** cmd.exe
> *Căn cứ:* `cmd.exe` (Command Prompt) là chương trình cung cấp giao diện dòng lệnh tiêu chuẩn trên các hệ điều hành Windows dòng NT.

### Câu 9

Các chương trình điều khiển thiết bị do phân hệ nào cung cấp

- A. Kernel
- B. Subsystem DLL
- C. HAL
- **D. Device Driver**

> **Đáp án đúng:** **D.** Device Driver
> *Căn cứ:* Trong kiến trúc Windows, `Device Driver` (trình điều khiển thiết bị) là các mô-đun phần mềm chế độ nhân cung cấp giao diện điều khiển trực tiếp phần cứng cho hệ điều hành.

### Câu 10

Hệ điều hành Windows 3.1 hỗ trợ các hệ thống file nào ?

- A. xFAT
- B. NTFS
- **C. FAT**
- D. FAT/NTFS

> **Đáp án đúng:** **C.** FAT
> *Căn cứ:* Windows 3.1 hoạt động trên nền MS-DOS và chỉ hỗ trợ hệ thống tệp `FAT` (FAT12/FAT16), chưa hỗ trợ `NTFS` hay `exFAT`.

### Câu 11

Quyền NTFS nào cho phép thay đổi thuộc tính thư mục

- A. Read
- **B. Write**
- C. Modify
- D. Read&Execute

> **Đáp án đúng:** **B.** Write
> *Căn cứ:* Trong phân quyền chuẩn của `NTFS`, quyền `Write` cho phép tạo tệp/thư mục con mới cũng như thay đổi thuộc tính (Attributes) của tệp hoặc thư mục (như Read-only, Hidden).

### Câu 12

Đối tượng nào sau đây không phải do AD (Active Directory) quản lý:

- **A. Web**
- B. Sites
- C. Domain
- D. Forests

> **Đáp án đúng:** **A.** Web
> *Căn cứ:* Cấu trúc logic và vật lý của Active Directory quản lý các thành phần như `Forests`, `Domains`, `Sites`, Organizational Units (OU), người dùng và máy tính; `Web` không phải là đối tượng quản lý cốt lõi của Active Directory.

### Câu 13

Để xem thông tin hướng dẫn sử dụng một lệnh trong hệ điều hành Linux, sử dụng lệnh:

- A. `<tên_lệnh> --?`
- B. `<tên_lệnh> /help`
- C. `<tên_lệnh> /?`
- **D. `<tên_lệnh> --help`**

> **Đáp án đúng:** **D.** `<tên_lệnh> --help`
> *Căn cứ:* Trên Linux, hầu hết các lệnh dòng lệnh chuẩn hỗ trợ tham số `--help` (hoặc dùng lệnh `man <tên_lệnh>`) để hiển thị hướng dẫn cú pháp và các tùy chọn; các tham số `/?` hay `/help` là cú pháp thường dùng của Windows/DOS.

### Câu 14

IPSec thường được ứng dụng ở đâu?

- **A. Bảo vệ thông tin liên lạc mạng nội bộ và qua Internet**
- B. Dùng trong thiết kế Websites
- C. Quản lý các tệp tin và thư mục trên hệ điều hành
- D. Tăng tốc độ truyền dữ liệu qua mạng Internet

> **Đáp án đúng:** **A.** Bảo vệ thông tin liên lạc mạng nội bộ và qua Internet
> *Căn cứ:* IPSec (Internet Protocol Security) hoạt động ở tầng mạng (Layer 3) để xác thực và mã hóa các gói tin IP, thường dùng để bảo vệ thông tin liên lạc trong mạng nội bộ và thiết lập kết nối VPN qua Internet.

### Câu 15

Trong Windows chương trình cho phép theo dõi tình trạng sử dụng tài nguyên của các chương trình và người dùng

- A. taskmanager.exe
- B. tasklist.exe
- **C. taskmgr.exe**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** taskmgr.exe
> *Căn cứ:* `taskmgr.exe` là tệp thực thi của Windows Task Manager, cho phép giám sát tiến trình, hiệu năng CPU/RAM/đĩa/mạng và mức tài nguyên mà từng người dùng đang sử dụng.

### Câu 16

Máy tính cung cấp dịch vụ chia sẻ file phải là máy tính được cài hệ điều hành dành cho máy chủ như Windows Server hay Ubuntu server.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Các hệ điều hành máy trạm thông thường như Windows 10/11 hay Ubuntu Desktop vẫn có sẵn tính năng chia sẻ tệp qua mạng (SMB, NFS, Samba) và hoàn toàn có thể đóng vai trò chia sẻ file trong mạng nội bộ.

### Câu 17

Trong mô hình chủ/khách, máy tính cung cấp dịch vụ được gọi là

- **A. máy chủ**
- B. máy khách
- C. máy trạm
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** máy chủ
> *Căn cứ:* Trong mô hình Client/Server (khách/chủ), máy tính cung cấp tài nguyên hoặc dịch vụ được gọi là máy chủ (`Server`), còn máy gửi yêu cầu và sử dụng dịch vụ là máy khách (`Client`).

### Câu 18

Với cùng kích cỡ liên cung (cluster), FAT 32 có thể quản lý ổ đĩa có dung lượng lớn gấp bao nhiêu lần so với FAT16

- A. Gấp đôi
- B. Gấp 4
- C. Gấp 8
- **D. Không lựa chọn nào đúng**

> **Đáp án đúng:** **D.** Không lựa chọn nào đúng
> *Căn cứ:* `FAT16` đánh địa chỉ tối đa 65.524 cluster, trong khi `FAT32` (dùng 28 bit hiệu dụng) đánh địa chỉ tới khoảng 268 triệu cluster. Do đó với cùng kích thước cluster, `FAT32` quản lý dung lượng lớn gấp khoảng 4.096 lần `FAT16`, nên các phương án A, B, C đều không đúng.

### Câu 19

Trong môi trường Windows Server cách thức để cài đặt cách thức kiểm soát mạng của công ty là sử dụng

- **A. Group Policy**
- B. Active Directory
- C. Network Sharing and Control

> **Đáp án đúng:** **A.** Group Policy
> *Căn cứ:* `Group Policy` (Chính sách nhóm) là công cụ quản trị tập trung trên Windows Server cho phép thiết lập và áp đặt các quy tắc kiểm soát bảo mật, cấu hình mạng, tường lửa và môi trường người dùng trong toàn miền.

### Câu 20

Thông tin về cấu hình các ổ đĩa được nạp khi khởi động Linux được lưu trong:

- A. /etc/hdd.conf
- B. /etc/fs.conf
- C. /etc/hddtab
- **D. /etc/fstab**

> **Đáp án đúng:** **D.** /etc/fstab
> *Căn cứ:* Tệp `/etc/fstab` (File Systems Table) trên Linux lưu cấu hình các phân vùng, hệ thống tệp và điểm gắn kết (`mount point`) để hệ thống tự động nạp khi khởi động.

### Câu 21

Chương trình kiểm tra đĩa chkdsk.exe trong môi trường Windows cung cấp giao diện nào cho người dùng

- A. Đồ họa
- **B. Dòng lệnh**
- C. Đồ họa và dòng lệnh

> **Đáp án đúng:** **B.** Dòng lệnh
> *Căn cứ:* `chkdsk.exe` (Check Disk) là tiện ích chạy trên giao diện dòng lệnh (`cmd.exe` hoặc PowerShell) để kiểm tra và sửa lỗi hệ thống tệp cũng như bad sector trên ổ đĩa.

### Câu 22

Windows registry cho phép lưu dữ liệu dạng

- A. xml
- B. hyper-text
- **C. chuỗi ký tự**

> **Đáp án đúng:** **C.** chuỗi ký tự
> *Căn cứ:* Windows Registry lưu các giá trị cấu hình theo các kiểu dữ liệu như chuỗi ký tự (`REG_SZ`, `REG_EXPAND_SZ`, `REG_MULTI_SZ`), nhị phân (`REG_BINARY`), số nguyên (`REG_DWORD`, `REG_QWORD`); không lưu theo định dạng `XML` hay `hyper-text`.

### Câu 23

Dịch vụ cho phép chuyển đổi tên và địa chỉ trong mạng Internet là:

- A. NIS
- **B. DNS**
- C. WINS
- D. Không đáp án nào đúng

> **Đáp án đúng:** **B.** DNS
> *Căn cứ:* `DNS` (Domain Name System) là hệ thống phân giải tên miền thành địa chỉ IP (và ngược lại) trên mạng Internet và mạng TCP/IP.

### Câu 24

Hệ điều hành Windows 3.1, hỗ trợ các hệ thống file nào?

- A. FAT/NTFS
- **B. FAT**
- C. xFAT
- D. NTFS

> **Đáp án đúng:** **B.** FAT
> *Căn cứ:* Windows 3.1 chạy trên nền MS-DOS nên chỉ hỗ trợ hệ thống tệp `FAT` (FAT12/FAT16), không hỗ trợ `NTFS` hay `exFAT`.

### Câu 25

Người quản trị hệ điều hành Windows không phải gán các tham số IRQ, DMA, địa chỉ cổng và địa chỉ ô nhớ cho thiết bị là nhờ:

- **A. Plug and Play**
- B. Device Manager
- C. Server Manager
- D. Computer Manager

> **Đáp án đúng:** **A.** Plug and Play
> *Căn cứ:* Cơ chế `Plug and Play` (PnP) trên Windows tự động nhận diện thiết bị phần cứng mới gắn vào và tự động phân bổ các tài nguyên hệ thống như `IRQ`, `DMA`, cổng I/O và dải địa chỉ bộ nhớ.

### Câu 26

Kể từ Windows XP trở đi, Microsoft không còn cung cấp giao diện dòng lệnh nữa

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Từ Windows XP đến các phiên bản Windows hiện đại (Windows 7, 10, 11, Windows Server), Microsoft vẫn luôn tích hợp giao diện dòng lệnh như `cmd.exe` và bổ sung thêm `Windows PowerShell`.

### Câu 27

Windows PowerShell cho phép chạy từng lệnh theo yêu cầu người dùng mà không cho phép tự động thực hiện các lệnh này.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Windows PowerShell hỗ trợ cả thực thi tương tác từng lệnh lẫn viết kịch bản (`script` `.ps1`) và lập lịch để tự động hóa các tác vụ quản trị hệ thống.

### Câu 28

Phân hệ người dùng trong môi trường Windows dùng để quản lý người dùng và truy nhập tài nguyên của người dùng

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Trong kiến trúc quản trị Windows, phân hệ người dùng (quản lý tài khoản, nhóm và phân quyền người dùng) chịu trách nhiệm quản lý danh tính người dùng và kiểm soát quyền truy nhập vào tài nguyên hệ thống.

### Câu 29

Với cùng kích thước cluster, FAT32 có thể quản lý dung lượng ổ cứng lớn gấp bao nhiêu lần so với FAT16 ?

- A. Gấp 2 lần
- B. Gấp 8 lần
- C. Gấp 16 lần
- **D. Không có đáp án nào đúng**

> **Đáp án đúng:** **D.** Không có đáp án nào đúng
> *Căn cứ:* `FAT16` hỗ trợ tối đa 65.524 cluster, còn `FAT32` hỗ trợ tới khoảng 268 triệu cluster (28-bit hiệu dụng). Với cùng kích thước cluster, `FAT32` quản lý dung lượng lớn gấp khoảng 4.096 lần `FAT16`, nên các phương án 2, 8 hay 16 lần đều sai.

### Câu 30

Trong môi trường Windows, phân hệ nào cung cấp các chức năng quản lý luồng, tiến trình và quản lý bộ nhớ

- **A. Kernel**
- B. HAL
- C. Win32 System
- D. Device Driver

> **Đáp án đúng:** **A.** Kernel
> *Căn cứ:* Trong kiến trúc Windows NT, `Kernel` (phần nhân hệ điều hành kết hợp cùng các thành phần Executive trong `ntoskrnl.exe`) đảm nhiệm điều phối luồng (`thread`), quản lý tiến trình (`process`) và quản lý bộ nhớ.

### Câu 31

Chọn đáp án đúng nhất để tắt máy chạy hệ điều hành Linux từ dòng lệnh ta có thể dùng câu lệnh:

- A. Shutdown 0
- **B. Sudo init 0**
- C. Sudo reboot 0
- D. Sudo restart 0

> **Đáp án đúng:** **B.** Sudo init 0
> *Căn cứ:* Trên Linux, runlevel `0` tương ứng với trạng thái tắt máy (`halt`/`poweroff`), nên lệnh chuẩn viết thường là `sudo init 0` (Linux phân biệt chữ hoa/thường) để chuyển hệ thống sang runlevel `0` và tắt máy với quyền `root`. Các lệnh `Shutdown 0`, `Sudo reboot 0`, `Sudo restart 0` không đúng cú pháp tắt máy chuẩn.

### Câu 32

Cấu hình RAM tối thiểu cho Windows Server 2008:

- A. 4GB
- B. 2GB
- **C. 512MB**
- D. 1GB

> **Đáp án đúng:** **C.** 512MB
> *Căn cứ:* Theo tài liệu yêu cầu phần cứng chính thức của Microsoft, dung lượng RAM tối thiểu (`Minimum`) để cài đặt và chạy Windows Server 2008 là `512MB` (khuyến nghị từ `2GB` trở lên).

### Câu 33

Chức năng bức tường lửa chỉ được cung cấp trên các phiên bản Windows 7 trở đi

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Tính năng tường lửa tích hợp (Internet Connection Firewall trên Windows XP RTM, sau đó đổi tên thành Windows Firewall từ Windows XP SP2 và Windows Vista) đã được cung cấp trước Windows 7.

### Câu 34

Windows cung cấp menu Start kể từ Windows NT 3.1

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Nút và menu `Start` lần đầu được Microsoft giới thiệu trên Windows 95 (năm 1995) và trên dòng NT là từ Windows NT 4.0 (năm 1996); Windows NT 3.1 vẫn dùng giao diện Program Manager kiểu Windows 3.1.
