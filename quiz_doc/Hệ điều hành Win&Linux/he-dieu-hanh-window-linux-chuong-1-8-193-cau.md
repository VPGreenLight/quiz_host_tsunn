# Hệ điều hành Windows & Linux — Chương 1–8 (193 câu)

> **Nguồn:** `Hệ điều hành Window Linux Chương 1–8 (193 câu).pdf` (97 trang, 193 câu hỏi `H1-01` – `H8-13` chia theo 8 chương).
>
> **Ghi chú biên tập:** Giữ nguyên cấu trúc 8 chương qua tiêu đề `## Chương ...`, đánh số liên tục `Câu 1` – `Câu 193`; đã chuẩn hóa đáp án kỹ thuật, sửa lỗi cú pháp/chính tả của đề gốc và lưu đối chiếu kèm mã câu gốc ở mục *Căn cứ*.

---

## Chương 1: Giới thiệu HĐH Microsoft Windows

### Câu 1

Chương trình thông dịch dòng lệnh cổ điển mặc định (Command Prompt) trong Windows là:

- **A. `cmd.exe`**
- B. `command.com`
- C. `powershell`
- D. `Start.exe`

> **Đáp án đúng:** **A.** `cmd.exe`
> *Căn cứ:* [Đã làm rõ ngữ cảnh] `cmd.exe` (Command Prompt) là trình thông dịch dòng lệnh cổ điển chuẩn mặc định trên các hệ điều hành Windows dòng NT hiện đại (`powershell` là vỏ hướng đối tượng hiện đại bổ sung từ Windows 7/Server 2008 R2). (`H1-01`)

### Câu 2

Chức năng bức tường lửa chỉ được cung cấp trên các phiên bản Windows 7 trở đi.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Internet Connection Firewall (ICF) đã xuất hiện từ Windows XP và được nâng cấp thành Windows Firewall từ XP SP2. (`H1-02`)

### Câu 3

Kể từ Windows XP trở đi, Microsoft không còn cung cấp giao diện dòng lệnh nữa.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Windows XP và các bản sau vẫn giữ nguyên `cmd.exe` và bổ sung thêm Windows PowerShell. (`H1-03`)

### Câu 4

Trong Windows chương trình cho phép theo dõi tình trạng sử dụng tài nguyên của các chương trình và người dùng:

- A. `taskmanager.exe`
- B. `tasklist.exe`
- **C. `taskmgr.exe`**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** `taskmgr.exe`
> *Căn cứ:* `taskmgr.exe` là tệp thực thi của Windows Task Manager dùng giám sát CPU, RAM, tiến trình và phiên người dùng. (`H1-04`)

### Câu 5

Chương trình kiểm tra đĩa `chkdsk.exe` trong môi trường Windows cung cấp giao diện nào cho người dùng?

- A. Đồ họa
- **B. Dòng lệnh**
- C. Đồ họa và dòng lệnh

> **Đáp án đúng:** **B.** Dòng lệnh
> *Căn cứ:* `chkdsk.exe` là tiện ích chạy thuần trên giao diện dòng lệnh (CLI). (`H1-05`)

### Câu 6

Windows 3.1 hỗ trợ các hệ thống file:

- A. FAT/NTFS
- **B. FAT**
- C. NTFS
- D. xFAT

> **Đáp án đúng:** **B.** FAT
> *Căn cứ:* Windows 3.1 chạy trên nền MS-DOS nên chỉ hỗ trợ hệ thống tệp FAT (FAT12/FAT16). (`H1-06`)

### Câu 7

Windows NT 3.1 cần phải được kích hoạt trước khi dùng.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Cơ chế kích hoạt bản quyền Windows Product Activation mới được Microsoft áp dụng bắt đầu từ Windows XP. (`H1-07`)

### Câu 8

Các chương trình điều khiển thiết bị do phân hệ nào cung cấp?

- A. Kernel
- B. Subsystem DLL
- C. HAL
- **D. Device Driver**

> **Đáp án đúng:** **D.** Device Driver
> *Căn cứ:* Device Driver (trình điều khiển thiết bị) đảm nhiệm giao tiếp trực tiếp giữa nhân hệ điều hành và phần cứng cụ thể. (`H1-08`)

### Câu 9

Máy tính cung cấp dịch vụ chia sẻ file phải là máy tính được cài hệ điều hành dành cho máy chủ như Windows Server hay Ubuntu server.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Các hệ điều hành máy trạm thông thường (Windows 10/11, Ubuntu Desktop) cũng có thể chia sẻ tệp qua mạng LAN. (`H1-09`)

### Câu 10

Trong môi trường Windows, phân hệ nào cung cấp các chức năng quản lý luồng, tiến trình và quản lý bộ nhớ?

- **A. Kernel**
- B. HAL
- C. Win32 System
- D. Device Driver

> **Đáp án đúng:** **A.** Kernel
> *Căn cứ:* Kernel (nhân Windows) chịu trách nhiệm lập lịch luồng, quản lý tiến trình, ngắt và điều phối bộ nhớ. (`H1-10`)

### Câu 11

Phân hệ người dùng trong môi trường Windows dùng để quản lý người dùng và truy nhập tài nguyên của người dùng.

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Đúng. Không gian người dùng (User mode) và các hệ thống con môi trường xử lý tương tác người dùng và yêu cầu truy cập tài nguyên thông qua API. (`H1-11`)

### Câu 12

Trong mô hình chủ/khách, máy tính cung cấp dịch vụ được gọi là:

- **A. máy chủ**
- B. máy khách
- C. máy trạm
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** máy chủ
> *Căn cứ:* Trong mô hình Client/Server, bên cung cấp tài nguyên hoặc dịch vụ gọi là máy chủ (Server). (`H1-12`)

### Câu 13

Windows cung cấp menu Start kể từ Windows NT 3.1.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Nút và menu Start lần đầu tiên xuất hiện trên Windows 95 (và sau đó là Windows NT 4.0). (`H1-13`)

### Câu 14

Với cùng kích cỡ liên cung (cluster), FAT 32 có thể quản lý ổ đĩa có dung lượng lớn gấp bao nhiêu lần so với FAT16?

- A. Gấp đôi
- B. Gấp 4
- C. Gấp 8
- **D. Không lựa chọn nào đúng**

> **Đáp án đúng:** **D.** Không lựa chọn nào đúng
> *Căn cứ:* FAT16 dùng bảng 16-bit (tối đa ~65.524 cluster), còn FAT32 dùng 28-bit (tối đa ~2^28 cluster), nên số cluster gấp khoảng 4096 lần chứ không phải 2, 4 hay 8. (`H1-14`)

### Câu 15

Giới hạn 32GB của FAT 32 trong môi trường Windows là do:

- **A. Công cụ format của Windows**
- B. Thiết kế của FAT 32
- C. Cả hai
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Công cụ format của Windows
> *Căn cứ:* Về thiết kế kỹ thuật, FAT32 hỗ trợ phân vùng tối đa 2TB (với sector 512B); giới hạn 32GB là do trình định dạng tích hợp của Windows áp đặt. (`H1-15`)

### Câu 16

Trong Windows, các thông tin về người dùng hiện thời được lưu trong:

- **A. `HKEY_CURRENT_USER`**
- B. `HKEY_LOCAL`
- C. `HKEY_USERS`
- D. `HKEY_ROOT`

> **Đáp án đúng:** **A.** `HKEY_CURRENT_USER`
> *Căn cứ:* Nhánh Registry `HKEY_CURRENT_USER` (HKCU) chứa hồ sơ và thiết lập của người dùng đang đăng nhập. (`H1-16`)

### Câu 17

Windows registry cho phép lưu dữ liệu dạng:

- A. `xml`
- B. `hyper-text`
- **C. chuỗi ký tự**

> **Đáp án đúng:** **C.** chuỗi ký tự
> *Căn cứ:* Registry lưu giá trị dưới dạng chuỗi ký tự (`REG_SZ`, `REG_EXPAND_SZ`, `REG_MULTI_SZ`), số nguyên (`DWORD`/`QWORD`) hoặc nhị phân; không dùng XML/hyper-text. (`H1-17`)

### Câu 18

Windows PowerShell cung cấp giao diện dòng lệnh với các nhóm lệnh được xây dựng trước gọi là:

- A. `cmd`
- B. `script`
- **C. `cmdlet`**
- D. `scriptlet`

> **Đáp án đúng:** **C.** `cmdlet`
> *Căn cứ:* Các lệnh tích hợp theo cấu trúc Verb-Noun trong PowerShell được gọi là `cmdlet` (command-let). (`H1-18`)

### Câu 19

Trong môi trường Windows Server cách thức để cài đặt cách thức kiểm soát mạng của công ty là sử dụng:

- **A. Group Policy**
- B. Active Directory
- C. Network Sharing and Control

> **Đáp án đúng:** **A.** Group Policy
> *Căn cứ:* Group Policy (Chính sách nhóm) dùng để triển khai tập trung các thiết lập bảo mật, tường lửa và cấu hình mạng trong miền. (`H1-19`)

### Câu 20

Windows PowerShell cho phép chạy từng lệnh theo yêu cầu người dùng mà không cho phép tự động thực hiện các lệnh này.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. PowerShell là ngôn ngữ kịch bản mạnh mẽ hỗ trợ viết tệp `.ps1` và lập lịch tự động hóa tác vụ quản trị. (`H1-20`)

### Câu 21

Quyền NTFS nào cho phép thay đổi thuộc tính thư mục?

- A. Read
- **B. Write**
- C. Modify
- D. Read&Execute

> **Đáp án đúng:** **B.** Write
> *Căn cứ:* Quyền cơ bản Write trong NTFS đã bao gồm quyền đặc biệt Write Attributes và Write Extended Attributes. (`H1-21`)

---

## Chương 2: Cài đặt & quản trị cơ bản Windows

### Câu 22

Trong môi trường Windows Server cách thức để cài đặt cách thức kiểm soát mạng của công ty là sử dụng:

- **A. Group Policy**
- B. Active Directory
- C. Network Sharing and Control

> **Đáp án đúng:** **A.** Group Policy
> *Căn cứ:* Group Policy cho phép cấu hình đồng loạt chính sách mạng và bảo mật cho người dùng/máy tính trong toàn hệ thống. Lưu ý: Câu `H2-01` lặp lại nội dung câu `H1-19` ở Chương 1 trong ngân hàng đề gốc. (`H2-01`)

### Câu 23

Chức năng mới trong Windows 2008 cho phép lựa chọn cài đặt môi trường tối thiểu để chạy các dịch vụ và chức năng (role) cụ thể là:

- **A. Server core**
- B. Minimal Installation
- C. Command line installation
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Server core
> *Căn cứ:* Tùy chọn Server Core cài đặt môi trường tối giản không có giao diện đồ họa Explorer nhằm giảm bề mặt tấn công và tài nguyên tiêu thụ. (`H2-02`)

### Câu 24

Phiên bản Windows Server 2008 nào có khả năng sử dụng tối đa số lượng các bộ vi xử lý?

- A. Standard
- B. Enterprise
- **C. Datacenter**

> **Đáp án đúng:** **C.** Datacenter
> *Căn cứ:* Windows Server 2008 Datacenter hỗ trợ tối đa lên đến 64 bộ vi xử lý vật lý (x64/Itanium), cao nhất trong các ấn bản. (`H2-03`)

### Câu 25

Phiên bản Windows Server 2008 nào cho phép thay nóng mô-đun bộ nhớ?

- A. Standard
- B. Enterprise
- **C. Datacenter**

> **Đáp án đúng:** **C.** Datacenter
> *Căn cứ:* Datacenter hỗ trợ đầy đủ cả Hot-Add và Hot-Replace Memory (thay nóng bộ nhớ mà không tắt máy). (`H2-04`)

### Câu 26

Phiên bản Windows Server 2008 R2 hỗ trợ vi xử lý với tập lệnh:

- A. x86
- **B. x64**
- C. x86 và x64

> **Đáp án đúng:** **B.** x64
> *Căn cứ:* Windows Server 2008 R2 là phiên bản máy chủ đầu tiên của Microsoft ngừng hỗ trợ kiến trúc 32-bit (x86) và chỉ phát hành bản 64-bit (x64/IA-64). (`H2-05`)

### Câu 27

Khi cài đặt Windows Server 2008, việc chọn Full Installation sẽ cài tất cả các dịch vụ mà phiên bản Server cung cấp.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Full Installation chỉ cài đặt giao diện đồ họa đầy đủ; các vai trò (Roles) và tính năng (Features) vẫn phải cài thêm qua Server Manager. (`H2-06`)

### Câu 28

Để giữ lại các thông tin cài đặt của phiên bản trước, khi cài Windows Server ta chọn:

- **A. Upgrade**
- B. Custom
- C. Advance

> **Đáp án đúng:** **A.** Upgrade
> *Căn cứ:* Upgrade nâng cấp tại chỗ và bảo toàn tệp tin, phần mềm, cấu hình từ hệ điều hành cũ. (`H2-07`)

### Câu 29

Để chạy Windows Server 2008 dung lượng bộ nhớ chính cần tối thiểu:

- **A. 512MB**
- B. 1GB
- C. 2GB
- D. 4GB

> **Đáp án đúng:** **A.** 512MB
> *Căn cứ:* Theo tài liệu cấu hình chính thức của Microsoft, mức RAM tối thiểu (Minimum) để cài đặt Windows Server 2008 là 512MB. (`H2-08`)

### Câu 30

Để chạy Windows Server 2008 dung lượng bộ nhớ chính tối thiểu nên có:

- A. 512MB
- B. 1GB
- **C. 2GB**
- D. 4GB

> **Đáp án đúng:** **C.** 2GB
> *Căn cứ:* Mức RAM khuyến nghị (Recommended) của Microsoft cho Windows Server 2008 là từ 2GB trở lên. (`H2-09`)

### Câu 31

Để cài đặt được Windows Server 2008 bắt buộc phải cung cấp khóa cài đặt trong khi cài.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Người dùng có thể bỏ qua bước nhập Product Key lúc cài đặt và thực hiện kích hoạt trong thời gian dùng thử. (`H2-10`)

### Câu 32

Để tạo Windows Preinstallation Environment sử dụng:

- A. Windows Deployment Service
- B. Microsoft Deployment Toolkit
- **C. Windows Automated Installation Kit**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** Windows Automated Installation Kit
> *Căn cứ:* Windows AIK (Windows Automated Installation Kit) là bộ công cụ chuẩn của Microsoft để tạo và tùy biến ảnh khởi động WinPE. (`H2-11`)

### Câu 33

Để cài đặt Windows Server từ xa cần sử dụng:

- A. Remote Assistance
- B. Remote Installation (công nghệ cũ trước WDS)
- **C. Windows Deployment Service**
- D. Microsoft Deployment Toolkit

> **Đáp án đúng:** **C.** Windows Deployment Service
> *Căn cứ:* Windows Deployment Services (WDS) là dịch vụ triển khai cài đặt Windows từ xa qua mạng PXE trên Windows Server 2008. (`H2-12`)

### Câu 34

Lựa chọn tự động cài đặt cập nhật (Automatic Update) nên dùng với mạng:

- **A. Mạng nhỏ**
- B. Mạng vừa
- C. Mạng lớn
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Mạng nhỏ
> *Căn cứ:* Automatic Update trực tiếp từ Internet phù hợp cho mạng nhỏ ít máy; mạng vừa và lớn dùng WSUS hoặc SCCM để quản lý tập trung. (`H2-13`)

### Câu 35

Câu lệnh `ping` thành công cho biết:

- A. Máy tính ở xa đang chạy
- B. Địa chỉ internet hợp lệ
- C. Máy tính nối mạng tốt
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Gói ICMP Echo Reply trả về xác nhận cả ba yếu tố: địa chỉ IP hợp lệ, kết nối mạng thông suốt và máy đích đang hoạt động. (`H2-14`)

### Câu 36

Trong Windows câu lệnh `ipconfig` cho biết:

- **A. Địa chỉ internet của máy tính**
- B. Máy tính nối mạng Internet
- C. Máy tính nối mạng LAN
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Địa chỉ internet của máy tính
> *Căn cứ:* [Đã chuẩn hóa đáp án] `ipconfig` hiển thị cấu hình TCP/IP cục bộ của card mạng (địa chỉ IP — Internet Protocol address, Subnet Mask, Default Gateway), không thể tự xác nhận máy thực sự thông ra mạng LAN hay Internet (cần dùng thêm `ping`/`tracert`; đề gốc chọn D là chưa chặt chẽ). (`H2-15`)

### Câu 37

Cài đặt Windows Server nên gán địa chỉ IP cho máy chủ là:

- **A. Địa chỉ tĩnh**
- B. Địa chỉ động
- C. Cả hai

> **Đáp án đúng:** **A.** Địa chỉ tĩnh
> *Căn cứ:* Máy chủ cung cấp dịch vụ (DNS, AD, Web, File) bắt buộc phải có địa chỉ IP tĩnh cố định để máy khách luôn truy cập ổn định. (`H2-16`)

### Câu 38

Để cấp lại địa chỉ Internet động cho máy tính dùng tham số sau với câu lệnh `ipconfig` trong windows:

- **A. `/renew`**
- B. `/new`
- C. `/newlease`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `/renew`
> *Căn cứ:* `ipconfig /renew` yêu cầu máy chủ DHCP gia hạn hoặc cấp phát lại địa chỉ IP động cho card mạng. (`H2-17`)

### Câu 39

Nhóm người dùng nào chứa người dùng được xác thực và người dùng khách của miền?

- A. Power Users
- **B. Everyone**
- C. Users
- D. Authenticated Users

> **Đáp án đúng:** **B.** Everyone
> *Căn cứ:* Nhóm Everyone bao gồm tất cả các tài khoản đã xác thực lẫn tài khoản khách (Guest), còn Authenticated Users loại trừ Guest. (`H2-18`)

### Câu 40

Để kết nối các máy tính chạy Unix/Linux, Windows Server cung cấp chức năng:

- **A. Services for Network File System**
- B. Services for Combined System
- C. Service for Linux Systems
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Services for Network File System
> *Căn cứ:* Services for Network File System (NFS) trên Windows Server cho phép chia sẻ và truy cập tệp trực tiếp với hệ thống Unix/Linux (đã sửa lỗi chính tả phương án B, C từ đề gốc). (`H2-19`)

### Câu 41

Mặc định Windows Server sử dụng Server Message Block (SMB) làm giao thức bản địa của Unix/Linux (thay vì Services for NFS) để kết nối chia sẻ file với các máy Unix/Linux thuần.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* [Đã làm rõ ngữ cảnh] Sai. SMB là giao thức chia sẻ gốc của Windows (Linux phải cài thêm Samba mới dùng được); chức năng tích hợp chuẩn trong Windows Server dành cho hệ thống Unix/Linux thuần là Services for NFS. (`H2-20`)

### Câu 42

Công cụ chủ yếu dùng để đặt cấu hình cho môi trường làm việc và các thiết bị phần cứng là:

- **A. Control Panel**
- B. Device manager
- C. Computer manager
- D. System Manager

> **Đáp án đúng:** **A.** Control Panel
> *Căn cứ:* Control Panel là bảng điều khiển trung tâm để cấu hình môi trường làm việc, mạng, người dùng và phần cứng trên Windows. (`H2-21`)

### Câu 43

Tài khoản tạo sẵn nào cho toàn quyền truy nhập vào hệ thống?

- **A. Local System**
- B. Local Service
- C. Local User
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Local System
> *Căn cứ:* Tài khoản hệ thống tích hợp Local System (`NT AUTHORITY\SYSTEM`) có đặc quyền cao nhất trên máy cục bộ. (`H2-22`)

### Câu 44

Để cài đặt chức năng máy chủ Web người quản trị Windows 2008 dùng:

- **A. Server Manager Console**
- B. Computer Manager Console
- C. Device Manager
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Server Manager Console
> *Căn cứ:* Server Manager Console là công cụ trung tâm để thêm Role Web Server (IIS) trên Windows Server 2008 (đã sửa lỗi đánh máy `Sever` -> `Server` từ đề gốc). (`H2-23`)

### Câu 45

Lựa chọn nào đúng cho cài đặt chế độ khởi động dịch vụ trong Windows Server?

- **A. Auto**
- B. Stop
- C. Start
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Auto
> *Căn cứ:* Chế độ khởi động (Startup type) của Windows Service gồm Automatic (Auto), Automatic (Delayed Start), Manual và Disabled. (`H2-24`)

### Câu 46

Trong quá trình cài đặt Windows Server không cần thiết phải đặt mật khẩu cho tài khoản quản trị Administrator.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Windows Server bắt buộc thiết lập mật khẩu đủ độ phức tạp cho tài khoản Administrator ngay trước khi đăng nhập lần đầu. (`H2-25`)

### Câu 47

Khóa (registry) nào chứa các cài đặt cụ thể cho máy tính cục bộ?

- A. `HKEY_CLASSES_ROOT`
- B. `HKEY_CURRENT_USER`
- **C. `HKEY_LOCAL_MACHINE`**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** `HKEY_LOCAL_MACHINE`
> *Căn cứ:* `HKEY_LOCAL_MACHINE` (HKLM) lưu toàn bộ cấu hình phần cứng, driver và hệ điều hành áp dụng cho máy tính cục bộ. (`H2-26`)

### Câu 48

Trong quản lý thiết bị phần cứng của Windows Server biểu tượng dấu chấm than màu vàng cho biết:

- **A. Không tìm được trình điều khiển phù hợp**
- B. Thiết bị bị cấm sử dụng
- C. Thiết bị bị hỏng
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Không tìm được trình điều khiển phù hợp
> *Căn cứ:* Biểu tượng tam giác chấm than vàng trong Device Manager báo lỗi driver (chưa cài hoặc không tương thích) hoặc xung đột tài nguyên. (`H2-27`)

### Câu 49

Trong mạng máy tính dùng Windows chỉ cần các máy tính có địa chỉ IP duy nhất còn không cần gắn tên riêng biệt cho các máy tính.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Mỗi máy trong mạng Windows cần tên máy (Hostname/NetBIOS) riêng biệt để phân giải tên, chia sẻ tài nguyên và gia nhập Active Directory. (`H2-28`)

### Câu 50

Để thêm không giới hạn các máy tính vào miền quản trị bởi Windows Server (theo quyền quản trị chuẩn) cần:

- A. Tài khoản quản trị máy tính
- B. Tài khoản người dùng
- **C. Tài khoản quản trị miền**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Tài khoản quản trị miền
> *Căn cứ:* [Đã làm rõ ngữ cảnh] Việc join máy tính vào Domain theo quyền quản trị chuẩn không giới hạn yêu cầu tài khoản quản trị miền (Domain Admin) hoặc tài khoản được ủy quyền (`delegated`); mặc định Active Directory cho phép user thường join tối đa 10 máy (`ms-DS-MachineAccountQuota = 10`). (`H2-29`)

### Câu 51

Người quản trị hệ thống Windows không phải gán các tham số IRQ, DMA, địa chỉ cổng hay địa chỉ ô nhớ cho thiết bị là nhờ:

- A. Chương trình Device Manager
- **B. Plug and Play**
- C. Computer manager
- D. Server Manager

> **Đáp án đúng:** **B.** Plug and Play
> *Căn cứ:* Công nghệ Plug and Play (PnP) tự động phát hiện phần cứng và cấp phát tài nguyên IRQ, DMA, I/O không xung đột. (`H2-30`)

### Câu 52

Để cài đặt tính năng RAID trong Windows, sử dụng Disk Management để định dạng ổ cứng thành:

- A. Ổ đĩa cơ bản (Basic Disk)
- **B. Ổ đĩa động (Dynamic Disk)**
- C. Ổ đĩa GPT (GPT Disk)
- D. Ổ đĩa RAID

> **Đáp án đúng:** **B.** Ổ đĩa động (Dynamic Disk)
> *Căn cứ:* RAID phần mềm trên Windows (Mirrored, Striped, RAID-5 volume) đòi hỏi chuyển đổi ổ đĩa sang kiểu Dynamic Disk. (`H2-31`)

### Câu 53

Để tạo phân vùng (partition) có dung lượng lớn hơn 2TB dùng:

- **A. GPT**
- B. MBR
- C. Spanned Volume
- D. Striped Volume

> **Đáp án đúng:** **A.** GPT
> *Căn cứ:* MBR bị giới hạn 2TB mỗi đĩa; bảng phân vùng GPT (GUID Partition Table) hỗ trợ ổ đĩa vượt ngưỡng 2TB. (`H2-32`)

### Câu 54

Loại ổ đĩa nào cung cấp hiệu năng tốt nhất và phù hợp cho môi trường máy chủ?

- A. SATA
- B. USB 3.0
- **C. SCSI**
- D. DVD

> **Đáp án đúng:** **C.** SCSI
> *Căn cứ:* Chuẩn SCSI (và SAS kế thừa) hỗ trợ băng thông cao, đa luồng lệnh (command queuing) tối ưu cho máy chủ. (`H2-33`)

### Câu 55

Để cài đặt các chương trình hay đoạn mã kích hoạt khi người dùng đăng nhập hay đăng xuất, người quản trị sử dụng chức năng nào trong Group policy?

- A. System settings
- B. Software Settings
- **C. Scripts settings**
- D. Computer Settings

> **Đáp án đúng:** **C.** Scripts settings
> *Căn cứ:* Mục Scripts (Logon/Logoff scripts) trong `User Configuration\Windows Settings` của Group Policy dùng để gán kịch bản tự chạy. (`H2-34`)

### Câu 56

Trong Windows Server, dịch vụ là các chương trình cung cấp các chức năng hệ thống và giao diện đồ họa để tương tác với người dùng.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Windows Services là các tiến trình chạy nền liên tục ở phiên Session 0 và không dùng giao diện đồ họa tương tác trực tiếp với người dùng. (`H2-35`)

### Câu 57

Để tăng tốc độ khởi động Windows Server và không phải kích hoạt lại các dịch vụ, người quản trị có thể lựa chọn một số dịch vụ và chạy chúng ở chế độ:

- A. Tự động
- **B. Tự động (Khởi động trễ)**
- C. Thủ công
- D. Tất cả đều đúng

> **Đáp án đúng:** **B.** Tự động (Khởi động trễ)
> *Căn cứ:* Chế độ Automatic (Delayed Start) trì hoãn khởi chạy các dịch vụ không khẩn cấp sau khi các dịch vụ lõi đã nạp xong, giúp boot nhanh hơn. (`H2-36`)

---

## Chương 3: Quản trị máy chủ dịch vụ Windows Server

### Câu 58

Khi người quản trị muốn truy nhập vào một thư mục mà chưa được cấp phép, người quản trị phải:

- **A. Lấy quyền sở hữu thư mục (ownership)**
- B. Cấp toàn quyền truy nhập cho mọi người (everyone)
- C. Cấp lại quyền truy nhập cho mình
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Lấy quyền sở hữu thư mục (ownership)
> *Căn cứ:* Quản trị viên phải thực hiện Take Ownership (lấy quyền sở hữu) trước thì mới có quyền chỉnh sửa danh sách ACL để cấp phép cho mình. (`H3-01`)

### Câu 59

Khi gán quyền cho tài nguyên cục bộ, người quản trị sử dụng giới hạn nhóm nào?

- A. Distribution group
- **B. Domain local**
- C. Global
- D. Captured

> **Đáp án đúng:** **B.** Domain local
> *Căn cứ:* Theo mô hình AGDLP của Active Directory, nhóm Domain Local được dùng trực tiếp để gán quyền truy cập tài nguyên cục bộ trong miền. (`H3-02`)

### Câu 60

Công cụ quản trị chính sách nhóm của Microsoft Server cho phép:

- A. Quản lý tập trung các ứng dụng và các cài đặt của người dùng
- B. Quản lý các người dùng và máy tính trong miền
- C. Quản lý các tài nguyên chia sẻ trong miền
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Group Policy Management Console (GPMC) cho phép triển khai đồng bộ thiết lập ứng dụng, người dùng, máy tính và tài nguyên trong miền. (`H3-03`)

### Câu 61

Thư mục động gắn bó chặt chẽ với DNS.

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Đúng. Active Directory dựa vào bản ghi SRV của DNS để máy khách tìm thấy Domain Controller và xác thực dịch vụ. (`H3-04`)

### Câu 62

Dịch vụ tên miền chính trong Microsoft Windows:

- A. WINS
- **B. DNS**
- C. DHCP
- D. AD

> **Đáp án đúng:** **B.** DNS
> *Căn cứ:* DNS (Domain Name System) là dịch vụ phân giải tên miền chuẩn trong mạng Windows Server hiện đại (thay thế vai trò chính của WINS). (`H3-05`)

### Câu 63

Máy chủ DNS chịu trách nhiệm trả lời truy vấn tên miền là:

- A. Máy chủ chính (Primary DNS)
- B. Máy chủ thứ cấp (Secondary DNS)
- **C. Cả hai lựa chọn đều đúng**
- D. Cả hai lựa chọn đều sai

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Cả Primary DNS và Secondary DNS đều lưu dữ liệu zone và có thẩm quyền (authoritative) trả lời truy vấn phân giải tên miền. (`H3-06`)

### Câu 64

Bản ghi cung cấp ánh xạ từ tên máy ra địa chỉ IP là:

- A. PTR
- B. NS
- **C. A**
- D. CNAME

> **Đáp án đúng:** **C.** A
> *Căn cứ:* Bản ghi A (Address) ánh xạ tên máy (hostname) sang địa chỉ IPv4. (`H3-07`)

### Câu 65

Truy vấn địa chỉ IP ứng với một tên là:

- **A. Forward Lookup**
- B. Reverse Lookup
- C. IP lookup
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Forward Lookup
> *Căn cứ:* Forward Lookup là truy vấn xuôi từ tên miền/tên máy để tìm địa chỉ IP (ngược lại là Reverse Lookup). (`H3-08`)

### Câu 66

Bản ghi PTR cho biết:

- **A. Tên máy chủ ứng với địa chỉ IP**
- B. Dịch vụ máy chủ ứng với địa chỉ IP
- C. Tên máy chủ
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Tên máy chủ ứng với địa chỉ IP
> *Căn cứ:* Bản ghi PTR (Pointer) nằm trong Reverse Lookup Zone để ánh xạ ngược từ địa chỉ IP ra tên máy. (`H3-09`)

### Câu 67

Với máy tính dùng Windows khi không có kết nối mạng và không có địa chỉ IP như thông báo của `ipconfig` là do:

- A. Máy tính dùng địa chỉ IP riêng
- B. Máy chủ DHCP không hoạt động
- **C. Dây cáp mạng bị đứt**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** Dây cáp mạng bị đứt
> *Căn cứ:* [Đã chuẩn hóa đáp án] Khi dây cáp mạng bị đứt (mất kết nối vật lý), `ipconfig` báo `Media disconnected` và không có địa chỉ IP; ngược lại nếu cáp vẫn kết nối nhưng DHCP không hoạt động thì Windows vẫn tự gán địa chỉ APIPA (`169.254.x.x`), còn dùng địa chỉ IP riêng tĩnh thì `ipconfig` vẫn hiển thị IP đó (đề gốc chọn D là chưa chính xác). (`H3-10`)

### Câu 68

Với mạng lớp C có địa chỉ `192.168.1.0` trong đó dành riêng 16 địa chỉ cho các máy chủ và dự phòng 16 địa chỉ thì quản trị mạng cần phải định nghĩa dải địa chỉ cấp phát động:

- A. `192.168.1.32-192.168.1.255`
- B. `192.168.1.33-192.168.1.255`
- C. `192.168.1.32-192.168.1.254`
- **D. `192.168.1.33-192.168.1.254`**

> **Đáp án đúng:** **D.** `192.168.1.33-192.168.1.254`
> *Căn cứ:* Bỏ `.0` (địa chỉ mạng), dùng 32 địa chỉ khả dụng đầu từ `.1` đến `.32` (16 máy chủ + 16 dự phòng) và bỏ `.255` (broadcast), dải cấp động còn lại là `192.168.1.33–192.168.1.254`. (`H3-11`)

### Câu 69

Trong cửa sổ quản lý DHCP của Windows Server mục cho biết thông tin cấp phát địa chỉ IP cho các máy là:

- A. Address Pool
- **B. Address Leases**
- C. Address Reservations

> **Đáp án đúng:** **B.** Address Leases
> *Căn cứ:* Address Leases hiển thị danh sách địa chỉ IP đang được cấp cho các máy khách kèm thời hạn thuê và địa chỉ MAC. (`H3-12`)

### Câu 70

Đối tượng nào dưới đây không phải là đối tượng quản lý của Active Directory?

- A. Forests
- B. Domain
- **C. Web**
- D. Sites

> **Đáp án đúng:** **C.** Web
> *Căn cứ:* Cấu trúc logic và vật lý của Active Directory gồm Forests, Trees, Domains, OUs và Sites; Web thuộc dịch vụ IIS. (`H3-13`)

### Câu 71

Trong môi trường Windows Server giao thức dùng để truy vấn và thay đổi dữ liệu sử dụng dịch vụ thư mục mạng chạy trên nền TCP/IP là:

- **A. LDAP**
- B. NFS
- C. NIS

> **Đáp án đúng:** **A.** LDAP
> *Căn cứ:* LDAP (Lightweight Directory Access Protocol) là giao thức chuẩn truy cập và cập nhật cơ sở dữ liệu Active Directory. (`H3-14`)

### Câu 72

Để xác định định danh của các máy tính trong môi trường không an toàn Active Directory sử dụng cơ chế xác thực:

- A. Mật khẩu
- **B. Kerberos**
- C. Xác thực 2 bước

> **Đáp án đúng:** **B.** Kerberos
> *Căn cứ:* Active Directory sử dụng giao thức Kerberos v5 dựa trên ticket mã hóa để xác thực lẫn nhau qua mạng không an toàn. (`H3-15`)

### Câu 73

Công cụ quản lý người dùng và máy tính:

- **A. Active Directory Users and Computers**
- B. Active Directory Administrative
- C. Active Directory Domains and Trusts

> **Đáp án đúng:** **A.** Active Directory Users and Computers
> *Căn cứ:* Active Directory Users and Computers (ADUC) là công cụ quản lý trực tiếp tài khoản user, group, computer và OU. (`H3-16`)

### Câu 74

Những miền (domain) khác nhau mà có chung không gian định danh gọi là:

- A. Tập hợp miền
- B. Rừng
- **C. Cây**

> **Đáp án đúng:** **C.** Cây
> *Căn cứ:* Nhiều miền chia sẻ chung một không gian tên DNS liên tục tạo thành một Cây (Domain Tree); các cây khác không gian tên tạo thành Rừng (Forest). (`H3-17`)

### Câu 75

Một cơ quan/tổ chức sử dụng Active Directory chỉ có thể có 1 miền.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Một tổ chức có thể thiết kế nhiều miền con hoặc nhiều cây miền trong cùng một Forest Active Directory. (`H3-18`)

### Câu 76

Trong Active Directory, các máy tính trong cùng một mạng con IP kết nối với nhau gọi là:

- **A. Sites**
- B. Miền
- C. Workgroup

> **Đáp án đúng:** **A.** Sites
> *Căn cứ:* Sites biểu diễn cấu trúc mạng vật lý gồm một hoặc nhiều subnet IP kết nối tốc độ cao. (`H3-19`)

### Câu 77

Các thông tin về từng đối tượng trong cây và rừng được lưu trong:

- A. Global Schema
- B. Universal Schema
- **C. Global Catalog**
- D. Universal Catalog

> **Đáp án đúng:** **C.** Global Catalog
> *Căn cứ:* Global Catalog (GC) lưu bản sao các thuộc tính tìm kiếm phổ biến của mọi đối tượng trong toàn bộ Forest. (`H3-20`)

### Câu 78

Đơn vị tổ chức (Organisation Unit) trong Active Directory dùng để:

- A. Lưu trữ người dùng, nhóm, các máy tính
- B. Giảm thiểu số miền
- **C. Cả hai lựa chọn đều đúng**
- D. Cả hai lựa chọn đều sai

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* OU vừa là thùng chứa logic gom nhóm người dùng/máy tính/nhóm, vừa giúp phân cấp quản trị mà không cần tạo thêm nhiều Domain. (`H3-21`)

### Câu 79

Các đối tượng trong thư mục động (Active Directory) phân biệt bằng:

- A. Định danh an ninh
- B. Định danh đối tượng
- C. Số định danh
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Các đối tượng AD được phân biệt bằng các định danh duy nhất như SID (Security Identifier), GUID (ObjectGUID) và DN. (`H3-22`)

### Câu 80

Trong Windows Server 2008, dịch vụ web được cung cấp qua gói phần mềm:

- **A. Internet Information Services**
- B. Internet Accelerator Services
- C. Web Server Services

> **Đáp án đúng:** **A.** Internet Information Services
> *Căn cứ:* IIS (Internet Information Services) là máy chủ Web tích hợp chuẩn của Windows Server. (`H3-23`)

### Câu 81

Trong dịch vụ Web của Windows Server 2008, để cho phép mọi người truy nhập vào trang Web người quản trị sử dụng cơ chế xác thực:

- **A. Nặc danh**
- B. Cơ bản
- C. Không dùng

> **Đáp án đúng:** **A.** Nặc danh
> *Căn cứ:* Xác thực Nặc danh (Anonymous Authentication) cho phép người dùng công cộng truy cập trang Web mà không cần nhập tài khoản. (`H3-24`)

### Câu 82

Trong Windows Server, thư mục chứa các file và thư mục cho trang web phải đặt vào ổ đĩa hệ thống (ổ C).

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Thư mục gốc của website trên IIS có thể đặt ở bất kỳ phân vùng ổ đĩa hoặc đường dẫn mạng nào. (`H3-25`)

### Câu 83

Trong dịch vụ Web của Windows Server 2008 file tự động được mở khi người dùng truy nhập vào trang web là:

- A. `default.htm`
- B. `default.asp`
- C. `default.aspx`
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* Danh sách Default Document mặc định của IIS chứa cả `Default.htm`, `Default.asp`, `index.htm` và `Default.aspx`. (`H3-26`)

### Câu 84

Với dịch vụ Web của Windows Server địa chỉ cổng truy nhập trang web là:

- **A. 80**
- B. 8001
- C. 8080
- D. Tất cả lựa chọn đều đúng

> **Đáp án đúng:** **A.** 80
> *Căn cứ:* Cổng mặc định chuẩn của giao thức HTTP trên IIS là 80. (`H3-27`)

### Câu 85

Trong Windows Server để in ra máy in người dùng cần quyền:

- **A. Print permission**
- B. Full access
- C. Administrative permission
- D. Tất cả lựa chọn đều đúng

> **Đáp án đúng:** **A.** Print permission
> *Căn cứ:* Quyền tối thiểu và trực tiếp để người dùng gửi lệnh in tài liệu là Print permission. (`H3-28`)

### Câu 86

Thư mục chia sẻ trong Windows Server cho phép giám sát:

- A. Quyền truy nhập hạn chế
- B. Quyền truy nhập chi tiết NTFS
- **C. Cả hai lựa chọn đều đúng**

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Khi chia sẻ thư mục trên phân vùng NTFS, hệ thống kết hợp kiểm soát cả Share Permissions và NTFS Permissions chi tiết. (`H3-29`)

### Câu 87

Trong Windows Server máy in là thiết bị in vật lý kết nối trực tiếp với máy chủ.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Trong thuật ngữ Windows, Printer là đối tượng phần mềm điều khiển hàng đợi in (logical printer), còn thiết bị phần cứng là Print Device (có thể nối qua mạng). (`H3-30`)

### Câu 88

Trong Windows Server để người dùng truy nhập được vào máy in cần cài đặt:

- A. Trình điều khiển máy in
- B. Máy chủ in ấn
- C. Trình quản lý máy in
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* Hệ thống in mạng hoàn chỉnh cần Print Server, Print Management và Printer Driver phù hợp. (`H3-31`)

### Câu 89

Để cài đặt dịch vụ in qua mạng trong Windows Server cần biết:

- A. Địa chỉ IP máy chủ cung cấp dịch vụ in
- B. Tên máy in
- C. Địa chỉ IP máy in
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Tùy mô hình kết nối qua máy chủ in (UNC `\\Server\Printer`) hay cổng Standard TCP/IP trực tiếp tới máy in mạng mà cần đầy đủ các thông số trên. (`H3-32`)

---

## Chương 4: Bảo trì, sửa lỗi & giám sát Windows

### Câu 90

Trong Windows Server chương trình cập nhật phần mềm Windows Update cho phép người quản trị:

- A. Cài đặt các bản phần mềm sửa lỗi theo yêu cầu
- B. Cài đặt phần mềm mới nhất
- C. Loại bỏ phần mềm độc hại
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* Windows Update cung cấp các bản vá lỗi, cập nhật thành phần hệ thống và công cụ Malicious Software Removal Tool. (`H4-01`)

### Câu 91

Người quản trị Windows Server nên cài đặt chế độ tự động cập nhật để hệ thống được ổn định.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Máy chủ sản xuất cần tải về, kiểm thử bản vá trước và chọn lịch bảo trì cài đặt chủ động nhằm tránh khởi động lại ngoài ý muốn. (`H4-02`)

### Câu 92

Để hệ thống Windows Server vận hành được an toàn người quản trị nên:

- A. Thường xuyên cài đặt các gói dịch vụ (Service pack)
- **B. Thường xuyên kiểm tra thông tin về các bản vá lỗi và cài đặt**
- C. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thường xuyên kiểm tra thông tin về các bản vá lỗi và cài đặt
> *Căn cứ:* Theo dõi thường xuyên các bản tin bảo mật và bản vá lỗi (Security Updates/Hotfixes) để vá kịp thời lỗ hổng. (`H4-03`)

### Câu 93

Sao lưu (Back-up) là phần mềm cho phép tạo bản sao dữ liệu của hệ thống.

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Đúng. Phần mềm sao lưu tạo bản sao dự phòng cho hệ điều hành, ứng dụng và dữ liệu để phục hồi khi xảy ra sự cố. (`H4-04`)

### Câu 94

Việc thực hiện sao lưu (back-up) toàn bộ một lần thích hợp cho:

- **A. Chương trình**
- B. Dữ liệu
- C. Cơ sở dữ liệu

> **Đáp án đúng:** **A.** Chương trình
> *Căn cứ:* Các tệp tin chương trình tĩnh ít thay đổi sau khi cài đặt nên chỉ cần sao lưu toàn bộ một lần; dữ liệu và CSDL thay đổi liên tục cần sao lưu định kỳ. (`H4-05`)

### Câu 95

Phương pháp sao lưu cho phép khôi phục hệ thống tức thì là:

- **A. Phương pháp trực tuyến**
- B. Phương pháp phòng thảm họa
- C. Phương pháp tăng dần
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Phương pháp trực tuyến
> *Căn cứ:* Sao lưu trực tuyến (Online/Replication/Mirroring) đồng bộ dữ liệu theo thời gian thực giúp chuyển đổi và khôi phục tức thì. (`H4-06`)

### Câu 96

Đĩa quang hay được sử dụng cho việc sao lưu chương trình hệ thống vì:

- A. Tốc độ truy nhập cao
- B. Dung lượng lưu trữ lớn
- **C. Dễ dàng và thuận tiện cho việc khôi phục**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Dễ dàng và thuận tiện cho việc khôi phục
> *Căn cứ:* Đĩa quang (CD/DVD) mang tính chỉ đọc bền vững, khó bị ghi đè/virus và thuận tiện mang đi cài đặt khôi phục phần mềm. (`H4-07`)

### Câu 97

Băng từ có dung lượng lưu trữ lớn nên phù hợp với phương pháp sao lưu trực tuyến.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Băng từ (Magnetic Tape) truy cập tuần tự chậm nên phù hợp sao lưu ngoại tuyến và lưu trữ dài hạn (offline/archival). (`H4-08`)

### Câu 98

Phương pháp sao lưu nào cần nhiều dung lượng lưu trữ hơn cả?

- **A. Toàn bộ**
- B. Tăng dần
- C. Khác biệt

> **Đáp án đúng:** **A.** Toàn bộ
> *Căn cứ:* Sao lưu toàn bộ (Full Backup) chép lại 100% dữ liệu mỗi lần thực hiện nên tốn dung lượng nhất. (`H4-09`)

### Câu 99

Bước quan trọng đầu tiên trong việc phát hiện và khắc phục sự cố trong Windows Server là:

- **A. Xác định các thông báo và ghi lại các triệu chứng**
- B. Đánh giá và tìm hiểu các thay đổi cấu hình của hệ thống
- C. Chạy phần mềm kiểm tra
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Xác định các thông báo và ghi lại các triệu chứng
> *Căn cứ:* Quy trình xử lý sự cố bắt đầu từ việc thu thập thông tin lỗi, thông báo hệ thống và ghi nhận triệu chứng hiện tại. (`H4-10`)

### Câu 100

Phần mềm cho phép theo dõi việc sử dụng hệ thống về phần cứng và phần mềm:

- **A. Performance Monitor**
- B. Resource Monitor
- C. Computer Manager
- D. Task Manager

> **Đáp án đúng:** **A.** Performance Monitor
> *Căn cứ:* Performance Monitor (`perfmon.exe`) là công cụ chuyên sâu theo dõi bộ đếm hiệu năng phần cứng và ứng dụng theo thời gian thực hoặc nhật ký trên Windows Server. (`H4-11`)

### Câu 101

Trong Windows Server để kích hoạt cơ chế kiểm toán sử dụng:

- A. Server Administrative Tool
- B. Active Directory Administrative
- **C. Group Policy**
- D. Domain Policy

> **Đáp án đúng:** **C.** Group Policy
> *Căn cứ:* Chính sách kiểm toán (Audit Policy) được bật và cấu hình thông qua Group Policy (hoặc Local Security Policy). (`H4-12`)

### Câu 102

Công cụ cho phép truy nhập vào phần mềm và phần cứng máy tính ở xa qua mạng:

- **A. Remote Desktop**
- B. Remote Assistance
- C. Remote Service
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Remote Desktop
> *Căn cứ:* Remote Desktop (RDP) cho phép quản trị viên đăng nhập và điều khiển trực tiếp máy chủ ở xa như đang ngồi tại chỗ. (`H4-13`)

---

## Chương 5: Giới thiệu HĐH Linux/Unix

### Câu 103

FSF là chữ viết tắt của:

- A. Free Software First
- **B. Free Software Foundation**
- C. Free Software File
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Free Software Foundation
> *Căn cứ:* FSF là viết tắt của Free Software Foundation (Tổ chức Phần mềm Tự do) do Richard Stallman sáng lập. (`H5-01`)

### Câu 104

Phiên bản Linux do công ty RedHat phát hành là:

- **A. Fedora**
- B. Slackware
- C. SuSE
- D. Knoppix

> **Đáp án đúng:** **A.** Fedora
> *Căn cứ:* Fedora là bản phân phối Linux cộng đồng được tài trợ và phát triển gắn liền với Red Hat (tiền thân của RHEL). (`H5-02`)

### Câu 105

Linus Torvalds đã viết ra:

- A. Fedora
- B. Debian
- C. Slackware
- **D. Linux**

> **Đáp án đúng:** **D.** Linux
> *Căn cứ:* Linus Torvalds sáng tác và phát hành nhân hệ điều hành Linux đầu tiên vào năm 1991. (`H5-03`)

### Câu 106

Với máy tính có 4GB bộ nhớ chính, dung lượng phân vùng swap nên có:

- **A. 4GB**
- B. 6GB
- C. 8GB
- D. 16GB

> **Đáp án đúng:** **A.** 4GB
> *Căn cứ:* Theo khuyến nghị chuẩn của Red Hat/Linux cho máy có RAM từ 2GB–8GB, dung lượng swap nên bằng dung lượng RAM (4GB; nếu dùng tính năng hibernate trên Ubuntu có thể tăng lên 6GB). (`H5-04`)

### Câu 107

Với máy tính có 128GB bộ nhớ chính, dung lượng phân vùng swap nên có:

- A. 32GB
- **B. 64GB**
- C. 128GB
- D. 256GB

> **Đáp án đúng:** **B.** 64GB
> *Căn cứ:* Với hệ thống RAM rất lớn (>64GB), không nhân đôi swap vì lãng phí đĩa; quy tắc phân bổ giảm dần thường chọn mức `0.5×RAM` (64GB) hoặc tùy tải ứng dụng. (`H5-05`)

### Câu 108

Unix là hệ điều hành:

- A. Được phát triển bằng mã máy
- **B. Hỗ trợ đa nhiệm và đa người dùng**
- C. Dành cho máy chủ của Solaris

> **Đáp án đúng:** **B.** Hỗ trợ đa nhiệm và đa người dùng
> *Căn cứ:* Unix được viết lại bằng ngôn ngữ C (không phải mã máy) và nổi bật với kiến trúc đa nhiệm (multitasking), đa người dùng (multiuser). (`H5-06`)

### Câu 109

LINUX là hệ điều hành do Linus Torvalds phát triển dành cho:

- A. Máy chủ
- B. Máy trạm
- **C. Máy PC**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Máy PC
> *Căn cứ:* Ban đầu Linus Torvalds phát triển Linux vào năm 1991 hướng đến máy tính cá nhân (PC) kiến trúc Intel 80386. (`H5-07`)

### Câu 110

Các phiên bản của Linux cùng sử dụng chung giao diện đồ họa (desktop) và vỏ (shell).

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Các bản phân phối Linux có thể chọn nhiều môi trường đồ họa khác nhau (GNOME, KDE, XFCE) và nhiều trình vỏ khác nhau (`bash`, `zsh`, `dash`, `tcsh`). (`H5-08`)

### Câu 111

Để đảm bảo hiệu năng hoạt động, giao diện đồ họa người dùng của hệ thống Linux được đặt vào phần:

- A. Nhân
- B. Vỏ
- **C. Ứng dụng người dùng**
- D. Phần cứng

> **Đáp án đúng:** **C.** Ứng dụng người dùng
> *Căn cứ:* GUI (X11/Wayland và Desktop Environment) chạy ở không gian ứng dụng người dùng (User space) tách khỏi nhân (Kernel) để đảm bảo ổn định và hiệu năng. (`H5-09`)

### Câu 112

Câu lệnh để xóa file trong Linux:

- A. `del`
- **B. `rm`**
- C. `erase`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** `rm`
> *Căn cứ:* Lệnh `rm` (remove) dùng để xóa tệp tin và liên kết trong Linux. (`H5-10`)

### Câu 113

Câu lệnh dùng để xóa thư mục trong Unix/Linux:

- **A. `rmdir`**
- B. `deldir`
- C. `rd`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `rmdir`
> *Căn cứ:* Lệnh `rmdir` dùng để xóa thư mục rỗng trong Unix/Linux (muốn xóa thư mục có dữ liệu dùng `rm -r`). (`H5-11`)

### Câu 114

Để hệ thống Linux hỗ trợ đa người dùng, cần khởi tạo hệ thống chạy ở cấp độ:

- A. 0
- B. 1
- **C. 2**
- D. Khách

> **Đáp án đúng:** **C.** 2
> *Căn cứ:* Runlevel 0 là tắt máy, 1 là chế độ đơn người dùng (Single-user), còn từ Runlevel 2 trở lên hệ thống chạy ở chế độ đa người dùng (Multi-user). (`H5-12`)

### Câu 115

Câu lệnh soạn thảo file cấu hình `dhcpd.conf`:

- A. `vm dhcpd.conf`
- B. `edit dhcpd.conf`
- C. `notepad dhcpd.conf`
- **D. `nano dhcpd.conf`**

> **Đáp án đúng:** **D.** `nano dhcpd.conf`
> *Căn cứ:* `nano` là trình soạn thảo văn bản dòng lệnh phổ biến và thân thiện sẵn có trên hầu hết các bản Linux. (`H5-13`)

### Câu 116

Giao thức Internet dùng cho dịch vụ kết nối thiết bị đầu cuối từ xa:

- A. UDP
- B. RAS
- C. FTP
- **D. TELNET**

> **Đáp án đúng:** **D.** TELNET
> *Căn cứ:* TELNET là giao thức tầng ứng dụng cho phép phiên làm việc đầu cuối ảo (terminal) từ xa qua TCP cổng 23. (`H5-14`)

### Câu 117

Dịch vụ cho phép chuyển đổi tên và địa chỉ trong mạng Internet:

- A. WINS
- **B. DNS**
- C. NIS
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** DNS
> *Căn cứ:* DNS (Domain Name System) đảm nhận phân giải qua lại giữa tên miền và địa chỉ IP trên Internet. (`H5-15`)

### Câu 118

Trên mỗi ổ đĩa cứng, người quản trị Linux cần phải gán thư mục gốc cho các ổ đĩa này.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Linux chỉ có một thư mục gốc (`/`) duy nhất cho toàn bộ cây thư mục; các phân vùng/ổ cứng khác được gắn kết (mount) vào các thư mục con trên cây đó. (`H5-16`)

### Câu 119

Trên các ổ đĩa cài đặt Ubuntu/Debian Linux, hệ thống file bản địa mặc định phổ biến nhất nên chọn là:

- A. FAT 32
- B. NTFS
- **C. `ext4`**
- D. `xfs`

> **Đáp án đúng:** **C.** `ext4`
> *Căn cứ:* [Đã làm rõ ngữ cảnh] `ext4` là hệ thống tệp bản địa mặc định phổ biến nhất trên Ubuntu/Debian (`xfs` là hệ thống tệp bản địa mặc định trên RHEL/CentOS/Rocky Linux). (`H5-17`)

### Câu 120

Trong Linux giao diện hỗ trợ tương tác với người dùng qua đồ họa:

- **A. GNOME**
- B. Desktop
- C. Tcsh desktop
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** GNOME
> *Căn cứ:* GNOME là một trong những môi trường giao diện đồ họa (Desktop Environment) tiêu chuẩn phổ biến nhất trên Linux. (`H5-18`)

### Câu 121

Trong Linux thư mục ngầm định chứa các file và thư mục riêng của người dùng là:

- A. `/user`
- **B. `/home`**
- C. `/users`
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **B.** `/home`
> *Căn cứ:* Theo chuẩn FHS của Linux, thư mục cá nhân của từng người dùng thông thường nằm trong `/home/<username>`. (`H5-19`)

### Câu 122

Các file cấu hình của Linux ngầm định được đặt vào thư mục:

- A. `/dev`
- **B. `/etc`**
- C. `/var`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** `/etc`
> *Căn cứ:* Thư mục `/etc` chứa toàn bộ các tệp cấu hình hệ thống và dịch vụ của Linux. (`H5-20`)

### Câu 123

Thư mục `lost+found` chứa các file:

- A. dùng làm nháp trong quá trình chạy của hệ điều hành
- B. do người dùng xóa
- **C. bị hư hỏng do lỗi hệ thống file**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** bị hư hỏng do lỗi hệ thống file
> *Căn cứ:* Khi công cụ `fsck` kiểm tra và khôi phục phân vùng `ext` bị lỗi, các đoạn tệp mồ côi không rõ đường dẫn sẽ được lưu vào `lost+found`. (`H5-21`)

### Câu 124

Câu lệnh cho biết thông tin về các chương trình đang chạy:

- A. `pf`
- **B. `ps`**
- C. `pid`
- D. `ptop`

> **Đáp án đúng:** **B.** `ps`
> *Căn cứ:* `ps` (process status) liệt kê thông tin các tiến trình đang chạy trên hệ thống. (`H5-22`)

### Câu 125

Trong Linux ổ cứng SATA đầu tiên được ký hiệu là:

- **A. `sda`**
- B. `hda`
- C. `fda`
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** `sda`
> *Căn cứ:* Ổ đĩa SATA/SCSI/USB đầu tiên có tệp thiết bị là `/dev/sda` (`hda` dùng cho IDE/PATA cũ, `fda` dùng cho đĩa mềm). (`H5-23`)

### Câu 126

NAGIOS là bộ phần mềm mã nguồn mở, được thiết kế để chạy trên nền Linux, cho phép:

- A. Giám sát hạ tầng hệ thống và mạng
- B. Giám sát các tài nguyên trên máy trạm
- C. Giám sát các dịch vụ mạng
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Nagios giám sát toàn diện hạ tầng mạng, tài nguyên máy chủ/máy trạm (CPU, RAM, ổ đĩa) và trạng thái các dịch vụ mạng. (`H5-24`)

### Câu 127

Puppet là bộ phần mềm hỗ trợ việc quản trị cấu hình hệ thống dành riêng cho Linux.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Puppet là công cụ quản lý cấu hình đa nền tảng, hỗ trợ cả Linux, macOS, Unix và Microsoft Windows. (`H5-25`)

### Câu 128

Trong hệ điều hành Unix/Linux, chức năng của lớp vỏ (shell) là để:

- A. Xác thực người dùng hợp lệ
- **B. Thông dịch câu lệnh người dùng**
- C. Cấp phát bộ nhớ cho các chương trình người dùng
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thông dịch câu lệnh người dùng
> *Căn cứ:* Shell đóng vai trò trình thông dịch (command interpreter), nhận lệnh từ người dùng và chuyển cho nhân hệ điều hành thực thi. (`H5-26`)

### Câu 129

Câu lệnh cho phép ghi nội dung thư mục hiện thời ra file là:

- **A. `ls -a > content.txt`**
- B. `ls -a >> content.txt`
- C. `ls -a -> content.txt`
- D. `ls -a ! content.txt`

> **Đáp án đúng:** **A.** `ls -a > content.txt`
> *Căn cứ:* Toán tử chuyển hướng `>` ghi đè kết quả đầu ra của lệnh `ls -a` vào tệp `content.txt` (`>>` dùng để nối thêm vào cuối tệp). (`H5-27`)

### Câu 130

Để file chứa đoạn mã vỏ (shell) thực thi được, cần thực hiện câu lệnh:

- A. `sh myscript.sh`
- **B. `chmod a+x myscript.sh`**
- C. `shload myscript.sh`
- D. `chattr a+x myscript.sh`

> **Đáp án đúng:** **B.** `chmod a+x myscript.sh`
> *Căn cứ:* `chmod a+x` cấp quyền thực thi (`x`) cho tệp kịch bản để có thể chạy trực tiếp bằng `./myscript.sh`. (`H5-28`)

### Câu 131

Để ghi chú trong đoạn mã vỏ (shell), người lập trình sử dụng cách sau:

- **A. `#Đây là đoạn ghi chú`**
- B. `!Đây là đoạn ghi chú`
- C. `//Đây là đoạn ghi chú`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `#Đây là đoạn ghi chú`
> *Căn cứ:* Trong Shell Script (`sh`/`bash`), ký tự `#` mở đầu dòng chú thích (ngoại trừ dòng shebang `#!/bin/bash` ở đầu tệp). (`H5-29`)

### Câu 132

Ký hiệu nào sau đây cho biết kết quả thực hiện của câu lệnh vỏ?

- A. `$`
- **B. `?`**
- C. `!`
- D. `~`

> **Đáp án đúng:** **B.** `?`
> *Căn cứ:* Biến đặc biệt `$?` lưu mã trạng thái thoát (exit status) của câu lệnh vừa thực hiện gần nhất (`0` là thành công, khác `0` là lỗi). (`H5-30`)

---

## Chương 6: Cài đặt & quản trị cơ bản Linux/Unix

### Câu 133

Khi cài Linux không nhất thiết phải chỉ định thư mục gốc (root).

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Khi phân vùng cài đặt Linux, bắt buộc phải chỉ định một phân vùng gắn làm thư mục gốc (`/`). (`H6-01`)

### Câu 134

Phần mềm quản lý khởi động khi cài Ubuntu 14.0 là:

- A. Boot
- **B. Grub**
- C. Init
- D. Upstart

> **Đáp án đúng:** **B.** Grub
> *Căn cứ:* GRUB (GRand Unified Bootloader, cụ thể là GRUB 2) là trình nạp khởi động mặc định của Ubuntu. (`H6-02`)

### Câu 135

Thêm người dùng TEST vào trong Linux sử dụng câu lệnh:

- A. `adduser -a TEST`
- **B. `useradd TEST`**
- C. `useradd TEST > /etc/passwd`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** `useradd TEST`
> *Căn cứ:* `useradd TEST` là câu lệnh chuẩn tạo tài khoản TEST trên Linux (`adduser` không có tùy chọn `-a`). (`H6-03`)

### Câu 136

Câu lệnh cho phép tạo hệ thống file trong Linux:

- A. `fsmake`
- B. `fsck`
- C. `fdisk`
- **D. `mkfs`**

> **Đáp án đúng:** **D.** `mkfs`
> *Căn cứ:* `mkfs` (make filesystem) dùng để định dạng và tạo hệ thống tệp (`ext4`, `xfs`...) trên phân vùng. (`H6-04`)

### Câu 137

Câu lệnh hiển thị các thông tin về các chương trình đang chạy:

- **A. `ps`**
- B. `proid`
- C. `tsklist`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `ps`
> *Căn cứ:* `ps` là lệnh chuẩn liệt kê các tiến trình đang chạy trong hệ thống. (`H6-05`)

### Câu 138

Câu lệnh liệt kê các thư mục và file ẩn trong Linux:

- A. `ls -l`
- **B. `ls -a`**
- C. `ls -h`
- D. `ls -d`

> **Đáp án đúng:** **B.** `ls -a`
> *Căn cứ:* Tham số `-a` (all) của lệnh `ls` hiển thị toàn bộ các tệp và thư mục ẩn bắt đầu bằng dấu chấm. (`H6-06`)

### Câu 139

Câu lệnh dùng để in các tài liệu từ hàng đợi trong Linux:

- A. `lpd`
- B. `prn -q`
- **C. `lpr`**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** `lpr`
> *Căn cứ:* `lpr` gửi tài liệu vào hàng đợi in để dịch vụ `lpd`/CUPS xử lý in ra máy in. (`H6-07`)

### Câu 140

Dịch vụ máy chủ nào dùng với gói phần mềm BIND?

- A. `httpd`
- B. `dnsd`
- **C. `named`**
- D. `dhcpd`

> **Đáp án đúng:** **C.** `named`
> *Căn cứ:* Tiến trình nền (daemon) của phần mềm máy chủ DNS BIND là `named` (Name Daemon). (`H6-08`)

### Câu 141

Câu lệnh tạo mới người dùng trong Linux:

- **A. `useradd`**
- B. `mkuser`
- C. `newuser`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `useradd`
> *Căn cứ:* `useradd` (hoặc `adduser`) là lệnh chuẩn tạo tài khoản người dùng mới trên Linux. (`H6-09`)

### Câu 142

Câu lệnh thay đổi danh sách nhóm của người dùng:

- **A. `usermod`**
- B. `groupnew`
- C. `groupchg`
- D. `groupinf`

> **Đáp án đúng:** **A.** `usermod`
> *Căn cứ:* `usermod` (ví dụ `usermod -aG group user`) dùng để sửa đổi thông tin và danh sách nhóm của tài khoản. (`H6-10`)

### Câu 143

Thông tin nào trong file `/etc/passwd` cho biết không được lưu mật khẩu ở dạng không mã hóa?

- A. Thông tin mã định danh người dùng điền bằng dấu `x`
- B. Thông tin mã của nhóm người dùng điền bằng dấu `x`
- **C. Thông tin mật khẩu điền bằng dấu `x`**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Thông tin mật khẩu điền bằng dấu `x`
> *Căn cứ:* Trường mật khẩu (trường thứ 2) trong `/etc/passwd` chứa chữ `x` cho biết mật khẩu đã băm được chuyển sang bảo vệ trong `/etc/shadow`. (`H6-11`)

### Câu 144

Để chấm dứt việc thực hiện của chương trình đang chạy, người dùng dùng câu lệnh:

- A. `stop mã_id_chương_trình`
- B. `shutdown mã_id_chương_trình`
- **C. `kill mã_id`**
- D. `halt mã_id_chương_trình`

> **Đáp án đúng:** **C.** `kill mã_id`
> *Căn cứ:* [Đã sửa lỗi cú pháp đề gốc] Lệnh `kill <mã_id>` (hoặc `kill -9 <mã_id>`) gửi tín hiệu kết thúc tới tiến trình theo PID; đề gốc viết `kill -mã_id` dư dấu `-` trước PID sẽ bị hiểu nhầm là mã tín hiệu và báo lỗi `invalid signal specification`. (`H6-12`)

### Câu 145

Câu lệnh Linux nào cho phép đóng gói và sao lưu nhiều file, thư mục thành một tệp lưu trữ (archive):

- A. `backup`
- B. `gz`
- C. `archive`
- **D. `tar`**

> **Đáp án đúng:** **D.** `tar`
> *Căn cứ:* [Đã làm rõ ngữ cảnh] `tar` (Tape Archive) đóng gói và sao lưu nhiều tệp tin, thư mục thành một tệp lưu trữ `.tar` / `.tar.gz` (phân biệt với `dump` sao lưu toàn bộ phân vùng hệ thống tệp ở mức thiết bị). (`H6-13`)

### Câu 146

Dòng `"juser:x:502:1000:J User:/home/juser:/bin/bash"` cho biết:

- A. Người dùng juser thuộc về nhóm có `ID=502`
- **B. Các mật khẩu che dấu (shadow) được áp dụng cho hệ thống hiện thời**
- C. Các thành viên nhóm `ID=1000` có thể truy nhập thư mục `/home/juser`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Các mật khẩu che dấu (shadow) được áp dụng cho hệ thống hiện thời
> *Căn cứ:* Trong dòng trên, `UID=502`, `GID=1000` và ký hiệu `x` ở trường 2 khẳng định hệ thống đang sử dụng tệp mật khẩu `/etc/shadow`. (`H6-14`)

### Câu 147

Để cài đặt địa chỉ mạng LAN cho máy chạy Ubuntu người quản trị có thể dùng câu lệnh:

- A. `ipconfig`
- **B. `ifconfig`**
- C. `netstat`
- D. `netconf`

> **Đáp án đúng:** **B.** `ifconfig`
> *Căn cứ:* `ifconfig` (thuộc bộ net-tools truyền thống trên Ubuntu 14.04) dùng cấu hình IP và giao diện mạng. (`H6-15`)

### Câu 148

Để tự động cài đặt địa chỉ mạng LAN ngay khi khởi động Ubuntu người quản trị cần sửa đổi file cấu hình:

- A. `/etc/network`
- B. `/etc/interfaces`
- C. `/etc/network/interfaces.conf`
- **D. `/etc/network/interfaces`**

> **Đáp án đúng:** **D.** `/etc/network/interfaces`
> *Căn cứ:* Tệp cấu hình mạng tĩnh/động khi khởi động trên Ubuntu (phiên bản trước Netplan) là `/etc/network/interfaces`. (`H6-16`)

### Câu 149

Cài đặt giao diện đồ họa Unity cho máy chủ chạy Ubuntu người quản trị sử dụng câu lệnh:

- **A. `sudo apt-get install ubuntu-desktop`**
- B. `sudo apt-get install unity-desktop`
- C. `sudo apt-get install gnome-desktop`
- D. `sudo apt-get install KDE-desktop`

> **Đáp án đúng:** **A.** `sudo apt-get install ubuntu-desktop`
> *Căn cứ:* Gói `ubuntu-desktop` cài đặt đầy đủ môi trường đồ họa mặc định (Unity trên Ubuntu 14.04) cho Ubuntu Server. (`H6-17`)

### Câu 150

Trình điều khiển riêng (Proprietary driver) là:

- A. chương trình do nhà sản xuất cung cấp riêng
- B. chương trình không tuân theo tiêu chuẩn mã mở
- C. chương trình không đi kèm với phần nhân của Linux
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Proprietary driver là mã đóng do hãng phần cứng phát hành riêng, không tích hợp sẵn trong mã nguồn mở của nhân Linux. (`H6-18`)

### Câu 151

Chương trình cho biết thông tin về việc sử dụng các phân vùng trên ổ đĩa vật lý của Linux:

- **A. `df`**
- B. `diskfree`
- C. `diskavail`
- D. `diskman`

> **Đáp án đúng:** **A.** `df`
> *Căn cứ:* `df` (disk free) hiển thị tổng dung lượng, phần đã dùng và phần còn trống của từng phân vùng đang mount. (`H6-19`)

### Câu 152

Để định dạng kiểu hệ thống file mở rộng (extended file system) của Linux cho phân vùng sda1, người quản trị sử dụng câu lệnh:

- A. `fs.<ext2> /dev/sda1`
- B. `mkdisk.<ext2> /dev/sda1`
- **C. `mkfs.<ext2> /dev/sda1`**
- D. `mksys.<ext2> /dev/sda1`

> **Đáp án đúng:** **C.** `mkfs.<ext2> /dev/sda1`
> *Căn cứ:* Cú pháp chuẩn là `mkfs.<kiểu_fs> /dev/sda1` (ví dụ `mkfs.ext2`, `mkfs.ext4`). (`H6-20`)

### Câu 153

Để loại bỏ trình điều khiển thiết bị ra khỏi nhân của Linux, người quản trị có thể sử dụng câu lệnh:

- A. `delmod`
- **B. `rmmod`**
- C. `mdmod`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** `rmmod`
> *Căn cứ:* `rmmod` (remove module) gỡ bỏ một module kernel (driver) đang nạp khỏi bộ nhớ nhân Linux. (`H6-21`)

### Câu 154

Thông tin về cấu hình các ổ đĩa được nạp khi khởi động Linux được lưu trong:

- **A. `/etc/fstab`**
- B. `/etc/hdd.conf`
- C. `/etc/hddtab`
- D. `/etc/fs.conf`

> **Đáp án đúng:** **A.** `/etc/fstab`
> *Căn cứ:* Tệp `/etc/fstab` lưu danh sách các phân vùng và tùy chọn mount tự động mỗi khi khởi động. (`H6-22`)

### Câu 155

Để sử dụng ổ cứng sda1 cho việc đọc ghi dữ liệu người dùng, người quản trị sử dụng câu lệnh: `mount -o ro /dev/sda1 /home`

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Tham số `-o ro` gắn kết ở chế độ chỉ đọc (read-only), không cho phép ghi dữ liệu; muốn đọc/ghi phải dùng `-o rw`. (`H6-23`)

### Câu 156

Dòng thông tin cấu hình `"/dev/sda1 / ext4 defaults"` cho biết:

- A. Phân vùng thứ nhất được gắn vào thư mục gốc
- B. Hệ thống file được dùng là hệ thống file mở rộng của Linux
- C. Mặc định người dùng bình thường không được phép truy nhập vào phân vùng này
- **D. Cả A và B đều đúng**

> **Đáp án đúng:** **D.** Cả A và B đều đúng
> *Căn cứ:* [Đã chuẩn hóa đáp án] Trong dòng `/dev/sda1 / ext4 defaults`, `/dev/sda1` gắn vào thư mục gốc `/` (A đúng) và `ext4` là hệ thống file mở rộng Fourth Extended Filesystem của Linux (B cũng đúng), nên chuẩn hóa phương án D thành `Cả A và B đều đúng` (đề gốc chỉ chọn A). (`H6-24`)

### Câu 157

Để cho phép người dùng trong nhóm được chạy `file.sh`, khác nhóm thì không được ghi và chạy thì câu lệnh sẽ là:

- A. `chmod 755 file.sh`
- B. `chmod 555 file.sh`
- **C. `chmod g+x,o-wx file.sh`**
- D. `chmod g+x,o-w file.sh`

> **Đáp án đúng:** **C.** `chmod g+x,o-wx file.sh`
> *Căn cứ:* [Đã sửa lỗi cú pháp đề gốc] Người dùng trong nhóm tương ứng với `g` (`g+x`), người dùng khác nhóm là `o` (`o-wx`) nên câu lệnh chuẩn là `chmod g+x,o-wx file.sh` (đề gốc gõ nhầm `g+x` thành `u+x`). (`H6-25`)

### Câu 158

Người dùng Linux không thể truy nhập vào phân vùng ổ đĩa cứng khi phân vùng này sử dụng hệ thống file NTFS.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Linux truy cập, đọc và ghi phân vùng NTFS bình thường thông qua trình điều khiển `ntfs-3g` hoặc module `ntfs3` tích hợp nhân mới. (`H6-26`)

### Câu 159

Để cho phép người dùng cùng nhóm truy nhập vào thư mục chia sẻ và loại trừ các người dùng khác, người dùng Linux sử dụng câu lệnh:

- A. `chmod 777 /home/shared`
- B. `chmod 755 /home/shared`
- **C. `chmod 750 /home/shared`**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** `chmod 750 /home/shared`
> *Căn cứ:* Quyền `750` (`rwxr-x---`) cho phép chủ sở hữu và nhóm truy cập còn other không có quyền gì (`0`). Lưu ý lỗi chính tả đánh máy `"chmode"` trong đề gốc thực chất là lệnh `chmod`. (`H6-27`)

### Câu 160

Để tắt máy chạy Linux từ dòng lệnh ta có thể dùng câu lệnh:

- A. `shutdown 0`
- B. `restart 0`
- **C. `init 0`**
- D. `reboot 0`

> **Đáp án đúng:** **C.** `init 0`
> *Căn cứ:* `init 0` chuyển hệ thống về runlevel 0 (halt/poweroff). Lệnh `shutdown 0` sai tham số (cần `shutdown -h now` hoặc `shutdown now`). (`H6-28`)

### Câu 161

Để chấm dứt ngay lập tức chương trình đang chạy, người dùng Linux có thể dùng câu lệnh theo định dạng sau:

- **A. `kill -9 định_danh_chương_trình`**
- B. `stop -9 định_danh_chương_trình`
- C. `terminate -9 định_danh_chương_trình`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `kill -9 định_danh_chương_trình`
> *Căn cứ:* `kill -9 <PID>` gửi tín hiệu SIGKILL buộc nhân hệ điều hành chấm dứt tức thì tiến trình có PID đó. (`H6-29`)

### Câu 162

Để theo dõi các chương trình sử dụng các tài nguyên của hệ thống một cách liên tục, người quản trị Linux có thể dùng lệnh:

- **A. `top`**
- B. `ps`
- C. Cả hai lựa chọn đều đúng

> **Đáp án đúng:** **A.** `top`
> *Căn cứ:* `top` cập nhật liên tục theo thời gian thực (real-time), còn `ps` chỉ chụp trạng thái tại một thời điểm. (`H6-30`)

---

## Chương 7: Quản trị máy chủ dịch vụ Linux/Unix

### Câu 163

Máy chủ tên miền sao lưu các truy vấn/kết quả ánh xạ giữa địa chỉ IP và tên miền là:

- **A. Máy chủ đệm**
- B. Máy chủ phụ (thứ cấp)
- C. Máy chủ DNS
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Máy chủ đệm
> *Căn cứ:* Máy chủ đệm (Caching DNS Server) lưu lại kết quả các truy vấn đã phân giải trong bộ nhớ đệm để tăng tốc các lần hỏi sau. (`H7-01`)

### Câu 164

Bản ghi NS (Name Server) cho biết tên của máy chủ tên miền.

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Đúng. Bản ghi NS (Name Server) chỉ định tên miền đầy đủ (FQDN) của các máy chủ DNS có thẩm quyền quản lý vùng (zone) đó. (`H7-02`)

### Câu 165

Sử dụng dịch vụ cấp phát địa chỉ IP của máy chủ DHCP thì không thể gán địa chỉ IP tĩnh cho các máy tính trong mạng.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. DHCP hỗ trợ cấp IP cố định theo địa chỉ MAC (Static Lease / Reservation) và vẫn có thể gán IP tĩnh thủ công ngoài dải cấp phát động. (`H7-03`)

### Câu 166

Các địa chỉ đã được cấp phát qua DHCP (dùng `isc-dhcp-server`) được lưu trong file:

- A. `/etc/dhcpd/dhcpd.leases`
- B. `/var/lib/dhcpd.leases`
- C. `/var/log/dhcpd.leases`
- **D. Không lựa chọn nào đúng**

> **Đáp án đúng:** **D.** Không lựa chọn nào đúng
> *Căn cứ:* Đường dẫn chuẩn của `isc-dhcp-server` trên Ubuntu/Debian là `/var/lib/dhcp/dhcpd.leases` (hoặc `/var/lib/dhcpd/dhcpd.leases` trên RHEL), không phải `/var/lib/dhcpd.leases`. (`H7-04`)

### Câu 167

Trong Linux máy chủ Web Apache luôn sử dụng tài khoản có quyền cao nhất (root) để hoạt động bình thường.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Apache chỉ khởi động tiến trình chính với quyền root để mở cổng 80/443, còn các tiến trình con xử lý yêu cầu chạy dưới quyền user hạn chế (`www-data` hoặc `apache`). (`H7-05`)

### Câu 168

File cấu hình chính của máy chủ Web Apache là:

- A. `/etc/apache.conf`
- B. `/etc/apache2/httpd.conf`
- C. `/etc/apache2/apache.conf`
- **D. Không lựa chọn nào đúng**

> **Đáp án đúng:** **D.** Không lựa chọn nào đúng
> *Căn cứ:* Tệp cấu hình chính của Apache2 trên Ubuntu/Debian là `/etc/apache2/apache2.conf` (trên RHEL/CentOS là `/etc/httpd/conf/httpd.conf`); cả 3 đường dẫn A, B, C đều sai. (`H7-06`)

### Câu 169

Để chạy được các trang web động, cần cài đặt máy chủ Web Apache với các mô-đun:

- **A. `mod_cgi`**
- B. `mod_ftp`
- C. `mod_web`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `mod_cgi`
> *Căn cứ:* `mod_cgi` cho phép Apache thực thi các kịch bản CGI phía máy chủ để sinh nội dung trang web động. (`H7-07`)

### Câu 170

Tập tin nhật ký (log) cho biết toàn bộ các lỗi và mức độ cảnh báo mà dịch vụ Web Apache gặp phải khi xử lý các yêu cầu truy nhập là:

- A. `access.log`
- B. `apache.log`
- **C. `error.log`**
- D. `web.log`

> **Đáp án đúng:** **C.** `error.log`
> *Căn cứ:* `error.log` lưu lại thông báo lỗi và cảnh báo xử lý của Apache, còn `access.log` ghi nhật ký các yêu cầu truy cập. (`H7-08`)

### Câu 171

Dịch vụ truyền file FTP không cung cấp cơ chế bảo vệ dữ liệu của người dùng khỏi các truy nhập trái phép.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. FTP có cơ chế xác thực tài khoản (username/password) và phân quyền thư mục để ngăn truy cập trái phép (tuy nhiên FTP chuẩn không mã hóa đường truyền nên cần dùng FTPS hoặc SFTP để chống nghe lén). (`H7-09`)

### Câu 172

Dịch vụ truyền file FTP cung cấp giao diện đồ họa để người dùng dễ dàng truy nhập file.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Giao thức và công cụ FTP mặc định hoạt động trên dòng lệnh; giao diện đồ họa chỉ có ở phần mềm khách bên thứ ba như FileZilla. (`H7-10`)

### Câu 173

Người dùng kết nối dịch vụ FTP tới địa chỉ `mydomain.com` (sử dụng cổng chuẩn mặc định mà không cần khai báo tường minh số cổng) bằng câu lệnh:

- **A. `ftp mydomain.com`**
- B. `ftp open mydomain.com`
- C. `ftp mydomain.com 21`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `ftp mydomain.com`
> *Căn cứ:* [Đã làm rõ ngữ cảnh] Cú pháp chuẩn kết nối FTP từ dòng lệnh sử dụng cổng mặc định là `ftp <hostname/IP>`; trên Linux `ftp mydomain.com 21` cũng kết nối được tới cổng 21 nhưng khai báo dư số cổng mặc định (còn `ftp.exe` trên Windows không nhận tham số cổng ở dòng lệnh). (`H7-11`)

### Câu 174

Câu lệnh nào sau đây cho phép người dùng sử dụng được thư mục chia sẻ `sharedFolder` của máy chủ `FileServer` qua dịch vụ NFS:

- **A. `sudo mount FileServer:/sharedFolder /home/networkedFolder`**
- B. `sudo nfsmount FileServer:/sharedFolder /home/networkedFolder`
- C. `sudo mountnfs FileServer:/sharedFolder /home/networkedFolder`
- D. `sudo nfs FileServer:/sharedFolder /home/networkedFolder`

> **Đáp án đúng:** **A.** `sudo mount FileServer:/sharedFolder /home/networkedFolder`
> *Căn cứ:* Để gắn kết thư mục chia sẻ NFS từ máy chủ từ xa, ta sử dụng lệnh `mount` chuẩn (`sudo mount Server:/share /mountpoint`). (`H7-12`)

### Câu 175

Để đảm bảo an toàn dữ liệu cho người dùng, dịch vụ telnet mã hóa dữ liệu đường truyền.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Telnet truyền toàn bộ dữ liệu và mật khẩu ở dạng văn bản rõ (plaintext) không mã hóa. (`H7-13`)

### Câu 176

Người dùng SSH không cần cung cấp tên người dùng và mật khẩu vì:

- **A. sử dụng mã khóa công khai**
- B. mã hóa dữ liệu đường truyền
- C. mã hóa mật khẩu người dùng
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** sử dụng mã khóa công khai
> *Căn cứ:* SSH hỗ trợ xác thực bằng cặp khóa bất đối xứng (Public-Key Authentication), giúp đăng nhập không cần nhập mật khẩu. (`H7-14`)

### Câu 177

Dịch vụ SSH cung cấp kết nối cho các máy tính chạy hệ điều hành Unix/Linux mà không sử dụng được trên máy chạy Windows.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Windows hỗ trợ đầy đủ SSH qua PuTTY, Git Bash hoặc OpenSSH tích hợp sẵn. (`H7-15`)

### Câu 178

Dịch vụ thư người dùng MUA-Mail User Agent cho phép người dùng kết nối với người dùng thư điện tử khác.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. MUA (như Outlook, Thunderbird) chỉ kết nối tới máy chủ thư (MTA/MDA) để gửi/nhận thư thay người dùng, không kết nối trực tiếp tới người dùng khác. (`H7-16`)

### Câu 179

Giao thức cho phép người dùng lấy thư điện tử về máy tính cá nhân để đọc:

- **A. POP3**
- B. MAP
- C. MAP3
- D. MAPS

> **Đáp án đúng:** **A.** POP3
> *Căn cứ:* POP3 (Post Office Protocol v3) và IMAP là các giao thức chuẩn để tải thư về thiết bị cá nhân. (`H7-17`)

### Câu 180

Người quản trị xác định dịch vụ chuyển thư dùng SMTP có hoạt động trên máy chủ `mailServer` bằng cách dùng câu lệnh:

- A. `ping mailServer`
- B. `telnet smtp.mailServer`
- **C. `telnet mailServer 25`**
- D. `ping mailServer 25`

> **Đáp án đúng:** **C.** `telnet mailServer 25`
> *Căn cứ:* SMTP lắng nghe ở cổng 25; lệnh `telnet mailServer 25` kiểm tra trực tiếp khả năng kết nối tới cổng dịch vụ SMTP. (`H7-18`)

---

## Chương 8: Bảo trì, sửa lỗi & giám sát Linux/Unix

### Câu 181

Trong Unix/Linux việc cài đặt phần mềm được tiến hành thông qua việc sử dụng gói phần mềm quản lý cài đặt như RPM-Redhat Package Manager hay DPMS-Debian Package Management System.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Hệ thống quản lý gói của Debian là `dpkg` / `APT`, không phải DPMS (DPMS là chuẩn quản lý năng lượng màn hình). (`H8-01`)

### Câu 182

Khi sao lưu, việc xác định khối lượng dữ liệu khó khăn là do:

- A. Tính chất của dữ liệu
- B. Nhu cầu và tình hình phát triển của cơ quan/tổ chức
- C. Tần suất và khối lượng thay đổi dữ liệu
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Ước lượng dung lượng sao lưu phụ thuộc vào loại dữ liệu, tốc độ biến động hằng ngày và quy mô phát triển của tổ chức. (`H8-02`)

### Câu 183

Dịch vụ sao lưu và khôi phục của Ubuntu chỉ cho phép sao lưu ra thiết bị lưu trữ cục bộ như đĩa cứng hay đĩa quang.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Công cụ sao lưu của Ubuntu (Déjà Dup) hỗ trợ lưu trữ từ xa qua mạng (SSH, FTP, WebDAV, lưu trữ đám mây) bên cạnh ổ cục bộ. (`H8-03`)

### Câu 184

Câu lệnh chuyên dụng cho phép sao lưu toàn bộ phân vùng hệ thống tệp `ext` của Linux ở mức thiết bị (đi kèm với lệnh khôi phục `restore`) là:

- A. `backup`
- B. `tar`
- **C. `dump`**
- D. `shadow`

> **Đáp án đúng:** **C.** `dump`
> *Căn cứ:* [Đã làm rõ ngữ cảnh] `dump` là tiện ích chuyên dụng sao lưu toàn bộ phân vùng hệ thống tệp `ext` (filesystem-level backup) trên Unix/Linux, đi kèm với lệnh khôi phục `restore` (phân biệt với `tar` đóng gói tệp/thư mục). (`H8-04`)

### Câu 185

Chương trình cho phép sao lưu hệ thống Linux ra ổ cứng sử dụng giao diện Web là:

- **A. `BackupPC`**
- B. `BackupServer`
- C. `BackupWorkstation`
- D. `Backup`

> **Đáp án đúng:** **A.** `BackupPC`
> *Căn cứ:* BackupPC là phần mềm sao lưu mã nguồn mở hiệu suất cao có giao diện quản trị qua Web dành cho Linux/Unix. (`H8-05`)

### Câu 186

Để tăng độ bảo vệ và tin cậy của việc sao lưu, người quản trị nên:

- A. Sao lưu toàn bộ hệ thống sang ổ cứng khác
- B. Sao lưu toàn bộ hệ thống sang băng từ
- C. Sao lưu toàn bộ hệ thống sang ổ đĩa quang
- **D. Sao lưu toàn bộ hệ thống qua mạng sang vị trí khác với hệ thống đang vận hành**

> **Đáp án đúng:** **D.** Sao lưu toàn bộ hệ thống qua mạng sang vị trí khác với hệ thống đang vận hành
> *Căn cứ:* Sao lưu ngoại vi (Off-site backup) sang vị trí vật lý khác giúp bảo vệ dữ liệu trước các thảm họa cục bộ như cháy nổ hoặc hỏng phần cứng. (`H8-06`)

### Câu 187

Câu lệnh cho phép khôi phục toàn bộ hệ thống tập tin của Linux là:

- **A. `restore`**
- B. `recovery`
- C. `resume`
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** `restore`
> *Căn cứ:* Lệnh `restore` khôi phục dữ liệu hệ thống tệp đã được sao lưu bằng lệnh `dump`. (`H8-07`)

### Câu 188

Trong Ubuntu các thao tác của người dùng được lưu trong:

- A. `.history`
- B. `.session_history`
- **C. `.bash_history`**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** `.bash_history`
> *Căn cứ:* Lịch sử các câu lệnh shell của người dùng được lưu trong tệp `~/.bash_history`. (`H8-08`)

### Câu 189

Khi quên mật khẩu đăng nhập, người quản trị Ubuntu dùng tính năng nào sau đây của tiện ích Recovery?

- A. `grub`: cập nhật trình nạp khởi động grub
- B. `resume`: khởi động bình thường
- **C. `root`: chạy giao diện dòng lệnh**
- D. `dpkg`: Sửa phần mềm bị hỏng

> **Đáp án đúng:** **C.** `root`: chạy giao diện dòng lệnh
> *Căn cứ:* Chọn `root` (Drop to root shell prompt) trong Recovery Mode cho phép chạy lệnh `passwd <user>` để đặt lại mật khẩu. (`H8-09`)

### Câu 190

Khi cần biết thông tin về các cổng và các giao thức mạng đang hoạt động của hệ thống, người quản trị dùng câu lệnh:

- **A. `netstat`**
- B. `top`
- C. `ipconfig`
- D. `nslookup`

> **Đáp án đúng:** **A.** `netstat`
> *Căn cứ:* `netstat` (như `netstat -tulnp`) liệt kê các cổng đang mở, giao thức TCP/UDP và trạng thái kết nối mạng. (`H8-10`)

### Câu 191

Khi người quản trị sử dụng câu lệnh `sudo auditctl -w /etc/passwd -p w` có nghĩa là:

- A. Người quản trị muốn giám sát tất cả các truy nhập đến file `passwd`
- B. Người quản trị muốn giám sát tất cả các truy nhập và ghi đến file `passwd`
- C. Người quản trị muốn giám sát tất cả các truy nhập đọc đến file `passwd`
- **D. Người quản trị muốn giám sát tất cả các truy nhập sửa đổi đến file `passwd`**

> **Đáp án đúng:** **D.** Người quản trị muốn giám sát tất cả các truy nhập sửa đổi đến file `passwd`
> *Căn cứ:* Tùy chọn `-p w` (write) trong `auditctl` chỉ định giám sát mọi hành vi ghi/sửa đổi nội dung tệp `/etc/passwd`. (`H8-11`)

### Câu 192

Mục tiêu chính của việc kiểm toán hệ thống là:

- A. Phát hiện xâm nhập vào hệ thống quản lý
- B. Phát hiện việc lây nhiễm các phần mềm độc hại
- C. Phát hiện các bất thường trong quá trình vận hành hệ thống
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Kiểm toán hệ thống (System Auditing) ghi nhận mọi sự kiện bảo mật để phát hiện xâm nhập, mã độc và bất thường vận hành. (`H8-12`)

### Câu 193

Câu lệnh `sudo auditctl -w /var/www/html` có tác dụng:

- **A. Thực hiện việc giám sát truy nhập tới thư mục `/var/www/html`**
- B. Chỉ liệt kê lịch sử kiểm toán đã ghi nhận của thư mục `/var/www/html`
- C. Loại bỏ việc giám sát truy nhập tới thư mục `/var/www/html`
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Thực hiện việc giám sát truy nhập tới thư mục `/var/www/html`
> *Căn cứ:* [Đã chuẩn hóa đường dẫn và phương án nhiễu] Tham số `-w` (watch) của `auditctl` thêm quy tắc theo dõi truy cập vào `/var/www/html` (đã bổ sung dấu `/` đầu bị thiếu ở đề gốc và tách rõ phương án nhiễu B; xem lịch sử dùng `ausearch`, xóa quy tắc dùng `-W`). (`H8-13`)
