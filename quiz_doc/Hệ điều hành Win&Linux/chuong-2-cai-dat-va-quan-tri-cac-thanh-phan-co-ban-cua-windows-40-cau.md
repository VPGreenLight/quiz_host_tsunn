# Chương 2: Cài đặt và quản trị các thành phần cơ bản của Windows (40 câu)

## Chương 2: Cài đặt và quản trị các thành phần cơ bản của Windows

### Câu 1

Lựa chọn tự động cài đặt cập nhật (Automatic Update) nên dùng với mạng

- **A. Mạng nhỏ**
- B. Mạng vừa
- C. Mạng lớn
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Mạng nhỏ
> *Căn cứ:* Chế độ `Automatic Update` tải trực tiếp từ Internet phù hợp cho mạng nhỏ ít máy; với mạng vừa và lớn cần kiểm soát băng thông và kiểm thử bản vá tập trung qua máy chủ cập nhật (như WSUS).

### Câu 2

Để thêm một máy tính vào miền quản trị bởi Windows cần

- A. Tài khoản quản trị máy tính
- B. Tài khoản người dùng
- **C. Tài khoản quản trị miền**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Tài khoản quản trị miền
> *Căn cứ:* Thao tác gia nhập máy tính vào miền (`Join Domain`) yêu cầu tài khoản có quyền quản trị trên miền (`Domain Admin` hoặc tài khoản được ủy quyền tạo đối tượng máy tính trong Active Directory).

### Câu 3

Chọn đáp án đúng về tường lửa tích hợp trên hệ điều hành Windows (WFAS):

- A. Chỉ cho phép các máy tính từ mạng nội bộ kết nối đến
- B. Tự động phát hiện và ngăn chặn các cuộc tấn công vào máy chủ
- C. Chỉ cho kết nối đến các cổng web mặc định 80, 443
- **D. Chặn tất cả các kết nối, trừ khi có quy tắc cho phép**

> **Đáp án đúng:** **D.** Chặn tất cả các kết nối, trừ khi có quy tắc cho phép
> *Căn cứ:* Theo chính sách mặc định của Windows Firewall with Advanced Security (`WFAS`), mọi kết nối đến (`Inbound`) không khớp với quy tắc cho phép (`Allow rule`) đều bị chặn theo nguyên tắc mặc định từ chối.

### Câu 4

Câu lệnh ping thành công cho biết

- A. Máy tính ở xa đang chạy
- B. Địa chỉ internet hợp lệ
- C. Máy tính nối mạng tốt
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Lệnh `ping` nhận được gói tin phản hồi (ICMP Echo Reply) chứng tỏ địa chỉ đích hợp lệ, máy ở xa đang hoạt động và phản hồi, đồng thời kết nối mạng giữa hai máy đang thông suốt.

### Câu 5

Để cấp lại địa chỉ Internet động cho máy tính dùng tham số sau với câu lệnh ipconfig trong windows

- **A. /renew**
- B. /new
- C. /newlease
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** /renew
> *Căn cứ:* Trong Windows, lệnh `ipconfig /renew` gửi yêu cầu tới máy chủ DHCP để xin cấp mới hoặc gia hạn địa chỉ IP động cho các giao diện mạng dùng DHCP.

### Câu 6

Trong môi trường Windows Server cách thức để cài đặt cách thức kiểm soát mạng của công ty là sử dụng

- **A. Group Policy**
- B. Active Directory
- C. Network Sharing and Control

> **Đáp án đúng:** **A.** Group Policy
> *Căn cứ:* `Group Policy` cho phép quản trị viên cấu hình và áp đặt tập trung các chính sách kiểm soát mạng, tường lửa, bảo mật và tài nguyên cho toàn bộ máy tính và người dùng trong miền Windows Server.

### Câu 7

Để chạy Windows Server 2008 dung lượng bộ nhớ chính cần tối thiểu

- **A. 512MB**
- B. 1GB
- C. 2GB
- D. 4GB

> **Đáp án đúng:** **A.** 512MB
> *Căn cứ:* Theo tài liệu yêu cầu phần cứng chính thức của Microsoft cho Windows Server 2008, mức RAM tối thiểu bắt buộc (`Minimum`) để cài đặt và khởi chạy là `512MB`.

### Câu 8

Để kết nối các máy tính chạy Unix/Linux, Windows Server cung cấp chức năng

- **A. Services for Network File System**
- B. Services for Combined System
- C. Service for Linux Systems
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Services for Network File System
> *Căn cứ:* Windows Server tích hợp vai trò/tính năng `Services for Network File System` (`Services for NFS`) để chia sẻ và trao đổi tệp tin qua giao thức NFS với các hệ thống Unix/Linux.

### Câu 9

Trong mạng máy tính dùng Windows chỉ cần các máy tính có địa chỉ IP duy nhất còn không cần gán tên riêng biệt cho các máy tính

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Trong mạng Windows (Workgroup hoặc Active Directory Domain), mỗi máy tính cần có tên máy (`Computer Name`/`Hostname`) duy nhất bên cạnh địa chỉ IP để phục vụ phân giải tên NetBIOS/DNS và nhận diện máy trong mạng.

### Câu 10

Để cài đặt tính năng RAID trong Windows, sử dụng Disk Management để định dạng ổ cứng thành

- A. Ổ đĩa cơ bản (Basic Disk)
- **B. Ổ đĩa động (Dynamic Disk)**
- C. Ổ đĩa GPT (GPT Disk)
- D. Ổ đĩa RAID

> **Đáp án đúng:** **B.** Ổ đĩa động (Dynamic Disk)
> *Căn cứ:* Để thiết lập các ổ đĩa phần mềm hỗ trợ RAID (như Mirrored Volume - RAID 1 hoặc RAID-5 Volume) trong `Disk Management` của Windows, các ổ đĩa vật lý cần được chuyển đổi sang kiểu ổ đĩa động (`Dynamic Disk`).

### Câu 11

Để cài đặt được Windows Server 2008 bắt buộc phải cung cấp khóa cài đặt trong khi cài

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Khi cài đặt Windows Server 2008, người dùng có thể bỏ qua bước nhập Product Key để tiếp tục cài đặt và sử dụng trong thời gian gia hạn (grace period) trước khi kích hoạt sau.

### Câu 12

Trong Windows chương trình cho phép theo dõi tình trạng sử dụng tài nguyên của các chương trình và người dùng:

- A. Ps.exe
- B. Tasklist.exe
- **C. Taskmgr.exe**
- D. Taskmanager.exe

> **Đáp án đúng:** **C.** Taskmgr.exe
> *Căn cứ:* `Taskmgr.exe` (Windows Task Manager) là công cụ giám sát các ứng dụng, tiến trình đang chạy và mức tiêu thụ tài nguyên (CPU, RAM, đĩa, mạng) theo từng chương trình và người dùng.

### Câu 13

Người quản trị hệ thống Windows không phải gán các tham số IRQ, DMA, địa chỉ cổng hay địa chỉ ô nhớ cho thiết bị là nhờ

- A. Chương trình Device Manager
- **B. Plug and Play**
- C. Computer manager
- D. Server Manager

> **Đáp án đúng:** **B.** Plug and Play
> *Căn cứ:* Cơ chế `Plug and Play` (PnP) trên Windows tự động phát hiện thiết bị phần cứng và tự cấp phát các tài nguyên `IRQ`, `DMA`, địa chỉ cổng I/O và vùng nhớ mà không cần cấu hình thủ công.

### Câu 14

Trong quản lý thiết bị phần cứng của Windows Server biểu tượng dấu chấm than màu vàng cho biết

- A. Thiết bị bị cấm sử dụng
- **B. Không tìm được trình điều khiển phù hợp**
- C. Thiết bị bị hỏng
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Không tìm được trình điều khiển phù hợp
> *Căn cứ:* Trong Device Manager, dấu chấm than màu vàng báo thiết bị gặp sự cố, thường do chưa có hoặc không tìm được trình điều khiển phù hợp. Thiết bị bị vô hiệu hóa (cấm sử dụng) hiển thị biểu tượng mũi tên hướng xuống.

### Câu 15

Để tạo phân vùng (partition) có dung lượng lớn hơn 2TB dùng

- **A. GPT**
- B. MBR
- C. Spanned Volume
- D. Striped Volume

> **Đáp án đúng:** **A.** GPT
> *Căn cứ:* Bảng phân vùng `MBR` (Master Boot Record) sử dụng địa chỉ 32-bit nên bị giới hạn dung lượng ổ đĩa tối đa khoảng `2TB`; chuẩn `GPT` (GUID Partition Table) khắc phục giới hạn này và hỗ trợ phân vùng lớn hơn `2TB`.

### Câu 16

Để tăng tốc độ khởi động Windows Server và không phải kích hoạt lại các dịch vụ, người quản trị có thể lựa chọn một số dịch vụ và chạy chúng ở chế độ

- A. Tự động
- **B. Tự động (Khởi động trễ)**
- C. Thủ công
- D. Tất cả đều đúng

> **Đáp án đúng:** **B.** Tự động (Khởi động trễ)
> *Căn cứ:* Chế độ `Automatic (Delayed Start)` — Tự động (Khởi động trễ) vẫn tự động khởi chạy dịch vụ mà không cần kích hoạt thủ công, nhưng trì hoãn sau khi các dịch vụ cốt lõi đã khởi động xong để giảm thời gian khởi động hệ thống.

### Câu 17

Trong quá trình cài đặt Windows Server không cần thiết phải đặt mật khẩu cho tài khoản quản trị Administrator

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Khi cài đặt/khởi tạo Windows Server (từ Windows Server 2008 trở đi), hệ thống bắt buộc người quản trị phải thiết lập mật khẩu đủ độ phức tạp cho tài khoản `Administrator` trước khi đăng nhập lần đầu.

### Câu 18

Hệ điều hành Windows, hàm băm NTLM sử dụng thuật toán nào để mã hóa (băm) mật khẩu người dùng trước khi lưu trữ ?

- A. SHA-256
- B. Bcrypt
- **C. MD4**
- D. SHA-1

> **Đáp án đúng:** **C.** MD4
> *Căn cứ:* Cơ chế `NTLM` trên Windows tạo giá trị băm NT hash bằng cách áp dụng thuật toán `MD4` lên chuỗi mật khẩu mã hóa theo chuẩn UTF-16LE.

### Câu 19

Cài đặt Windows Server nên gán địa chỉ IP cho máy chủ là

- **A. Địa chỉ tĩnh**
- B. Địa chỉ động
- C. Cả hai

> **Đáp án đúng:** **A.** Địa chỉ tĩnh
> *Căn cứ:* Máy chủ cung cấp các dịch vụ mạng (DNS, Active Directory, File/Web Server) cần địa chỉ IP cố định (`Static IP`) để máy khách luôn kết nối ổn định mà không bị đổi IP khi gia hạn DHCP.

### Câu 20

Người quản trị HĐH Windows không phải gán các tham số IRQ, DMA, địa chỉ cổng và địa chỉ ô nhớ cho thiết bị là nhờ:

- A. Device Manager
- **B. Plug and Play**
- C. Server Manager
- D. Computer Manager

> **Đáp án đúng:** **B.** Plug and Play
> *Căn cứ:* Cơ chế Plug and Play (PnP) trên Windows tự động phát hiện thiết bị phần cứng mới và tự cấp phát các tài nguyên hệ thống như IRQ, DMA, cổng I/O và vùng nhớ.

### Câu 21

Để chạy Windows Server 2008 dung lượng bộ nhớ chính tối thiểu nên có

- A. 512MB
- B. 1GB
- **C. 2GB**
- D. 4GB

> **Đáp án đúng:** **C.** 2GB
> *Căn cứ:* Theo tài liệu cấu hình của Microsoft cho Windows Server 2008, mức khuyến nghị (`Recommended` — tương ứng "tối thiểu nên có") là từ `2GB` RAM trở lên, phân biệt với mức tối thiểu bắt buộc (`Minimum` — "cần tối thiểu") là `512MB` ở Câu 7 [Đề gốc chọn A. 512MB].

### Câu 22

Trên Windows Server để người dùng truy cập vào máy in, cần cài đặt:

- A. Máy chủ in ấn
- B. Trình quản lý máy in
- C. Trình điều khiển máy in
- **D. Tất cả các đáp án trên**

> **Đáp án đúng:** **D.** Tất cả các đáp án trên
> *Căn cứ:* Để triển khai hệ thống in ấn mạng hoàn chỉnh trên Windows Server cho phép người dùng truy cập máy in, cần cài đặt đầy đủ vai trò Máy chủ in ấn (`Print Server`), công cụ Trình quản lý máy in (`Print Management`) và Trình điều khiển máy in (`Printer Driver`) [Đề gốc chọn C. Trình điều khiển máy in].

### Câu 23

Tài khoản tạo sẵn nào cho toàn quyền truy nhập vào hệ thống

- **A. Local System**
- B. Local Service
- C. Local User
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Local System
> *Căn cứ:* Tài khoản tích hợp sẵn `Local System` (`NT AUTHORITY\SYSTEM`) là tài khoản có đặc quyền cao nhất trên máy cục bộ, sở hữu toàn quyền truy nhập hệ thống.

### Câu 24

Cấu hình RAM tối thiểu cho Windows Server 2008

- A. 4GB
- B. 2GB
- C. 1GB
- **D. 512MB**

> **Đáp án đúng:** **D.** 512MB
> *Căn cứ:* Theo yêu cầu phần cứng chính thức của Microsoft, dung lượng RAM tối thiểu để cài đặt Windows Server 2008 là 512MB (khuyến nghị từ 2GB trở lên).

### Câu 25

Khi cài đặt Windows Server 2008, việc chọn Full Installation sẽ cài tất cả các dịch vụ mà phiên bản Server cung cấp

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Lựa chọn `Full Installation` chỉ cài đặt giao diện đồ họa đầy đủ (GUI) cùng các thành phần nền tảng của Windows Server 2008 (phân biệt với `Server Core`), chứ không tự động cài đặt toàn bộ các vai trò (`Roles`) và dịch vụ máy chủ.

### Câu 26

Để cài đặt Windows Server từ xa cần sử dụng

- A. Remote Assistance
- B. Remote Installation
- **C. Windows Deployment Service**
- D. Microsoft Deployment Toolkit

> **Đáp án đúng:** **C.** Windows Deployment Service
> *Căn cứ:* Windows Deployment Services (WDS) dùng để cài đặt Windows/Windows Server từ xa qua mạng (khởi động PXE). Remote Installation Services là dịch vụ cũ của Windows Server 2003 và đã được WDS thay thế; Remote Assistance dùng để hỗ trợ từ xa, không dùng để cài đặt.

### Câu 27

Công cụ chủ yếu dùng để đặt cấu hình cho môi trường làm việc và các thiết bị phần cứng là

- **A. Control Panel**
- B. Device manager
- C. Computer manager
- D. System Manager

> **Đáp án đúng:** **A.** Control Panel
> *Căn cứ:* `Control Panel` là trung tâm cấu hình tổng thể trên Windows cho phép thiết lập môi trường làm việc, hệ thống, mạng, tài khoản và thiết bị phần cứng; `Device Manager` chỉ quản lý riêng thiết bị/driver.

### Câu 28

Để giữ lại các thông tin cài đặt của phiên bản trước, khi cài Windows Server ta chọn

- **A. Upgrade**
- B. Custom
- C. Advance

> **Đáp án đúng:** **A.** Upgrade
> *Căn cứ:* Tùy chọn `Upgrade` cho phép nâng cấp từ phiên bản Windows Server trước đó lên phiên bản mới mà vẫn giữ lại tệp tin, thiết lập hệ thống và ứng dụng đã cài; `Custom` thực hiện cài mới hoàn toàn.

### Câu 29

Trong Windows Server, dịch vụ là các chương trình cung cấp các chức năng hệ thống và giao diện đồ họa để tương tác với người dùng

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Dịch vụ (`Windows Service`) là các tiến trình chạy nền do Service Control Manager quản lý, thường hoạt động không cần người dùng đăng nhập và không cung cấp giao diện đồ họa tương tác trực tiếp với người dùng.

### Câu 30

Hệ điều hành Windows, hàm băm NTLM sử dụng thuật toán nào để mã hóa (băm) mật khẩu người dùng trước khi lưu trữ?

- A. SHA-256
- B. Bcrypt
- C. SHA-1
- **D. MD4**

> **Đáp án đúng:** **D.** MD4
> *Căn cứ:* NTLM trên Windows sử dụng thuật toán băm `MD4` trên chuỗi mật khẩu mã hóa UTF-16LE để tạo mã băm NT hash lưu trong SAM/NTDS.

### Câu 31

Phiên bản Windows Server 2008 nào có khả năng sử dụng tối đa số lượng các bộ vi xử lý

- A. Standard
- B. Enterprise
- **C. Datacenter**

> **Đáp án đúng:** **C.** Datacenter
> *Căn cứ:* Trong các phiên bản Windows Server 2008, bản `Datacenter` hỗ trợ số lượng bộ vi xử lý vật lý (lên tới 64 socket CPU trên x64/Itanium) và dung lượng RAM tối đa cao nhất, vượt trội so với `Standard` và `Enterprise`.

### Câu 32

Phiên bản Windows Server 2008 R2 hỗ trợ vi xử lý với tập lệnh

- A. x86
- **B. x64**
- C. x86 và x64

> **Đáp án đúng:** **B.** x64
> *Căn cứ:* Windows Server 2008 R2 là phiên bản Windows Server đầu tiên của Microsoft chỉ hỗ trợ kiến trúc 64-bit (`x64`, cùng nhánh Itanium ở bản chuyên dụng), đã ngừng hỗ trợ vi xử lý 32-bit (`x86`).

### Câu 33

Tài khoản tạo sẵn nào cho toàn quyền truy nhập vào hệ thống:

- A. Local User
- B. Local Service
- **C. Local System**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Local System
> *Căn cứ:* Trong Windows, tài khoản tích hợp sẵn `Local System` (`NT AUTHORITY\SYSTEM`) có đặc quyền cao nhất, toàn quyền truy nhập vào mọi tài nguyên cục bộ trên hệ thống.

### Câu 34

Nhóm người dùng nào chứa người dùng được xác thực và người dùng khách của miền

- A. Power Users
- **B. Everyone**
- C. Users
- D. Authenticated Users

> **Đáp án đúng:** **B.** Everyone
> *Căn cứ:* Nhóm Everyone bao gồm cả người dùng đã xác thực (Authenticated Users) lẫn tài khoản khách (Guest). Authenticated Users chỉ gồm người đã đăng nhập bằng tài khoản hợp lệ, không gồm Guest.

### Câu 35

Trong Windows câu lệnh ipconfig cho biết

- **A. Địa chỉ internet của máy tính**
- B. Máy tính nối mạng Internet
- C. Máy tính nối mạng LAN
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** Địa chỉ internet của máy tính
> *Căn cứ:* Lệnh `ipconfig` hiển thị thông tin cấu hình TCP/IP hiện tại của các giao diện mạng trên máy tính, bao gồm địa chỉ IP, Subnet Mask và Default Gateway.

### Câu 36

Kiểu dữ liệu lưu trong Windows Registry ở dạng nào dưới đây?

- A. Hyper-text
- **B. Chuỗi ký tự**
- C. xml

> **Đáp án đúng:** **B.** Chuỗi ký tự
> *Căn cứ:* Windows Registry lưu các giá trị theo các kiểu như chuỗi ký tự (`REG_SZ`, `REG_EXPAND_SZ`, `REG_MULTI_SZ`), nhị phân (`REG_BINARY`), số nguyên (`REG_DWORD`, `REG_QWORD`); không dùng Hyper-text hay XML.

### Câu 37

Trong Windows Registry, các thông tin về người dùng hiện thời được lưu trong?

- **A. `HKCU`**
- B. `HKLM`
- C. `HKCR`
- D. `HKU`

> **Đáp án đúng:** **A.** `HKCU`
> *Căn cứ:* `HKCU` (`HKEY_CURRENT_USER`) lưu trữ các thiết lập và cấu hình dành riêng cho tài khoản người dùng đang đăng nhập hiện tại.

### Câu 38

Để tạo Windows Preinstallation Environment sử dụng

- A. Windows Deployment Service
- B. Microsoft Deployment Toolkit
- **C. Windows Automated Installation Kit**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** Windows Automated Installation Kit
> *Căn cứ:* `Windows Automated Installation Kit` (`WAIK`) là bộ công cụ chính thức của Microsoft (giai đoạn Windows Vista/7/Server 2008) dùng để tạo và tùy biến ảnh môi trường tiền khởi động `Windows PE` (`WinPE`).

### Câu 39

Lựa chọn nào đúng cho cài đặt chế độ khởi động dịch vụ trong Windows Server

- **A. Auto**
- B. Stop
- C. Start
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Auto
> *Căn cứ:* Các chế độ khởi động (`Startup Type`) hợp lệ của dịch vụ trong Windows Server gồm `Automatic` (`Auto`), `Automatic (Delayed Start)`, `Manual` và `Disabled`; `Start` và `Stop` là thao tác điều khiển trạng thái chạy dịch vụ.

### Câu 40

Chọn 1 đáp án đúng về BitLocker:

- A. Sử dụng thuật toán nhị phân để mã hóa dữ liệu
- B. Tạo các bản sao lưu dữ liệu để đảm bảo thuộc tính toàn vẹn của thông tin.
- C. Tăng tốc độ đọc/ghi dữ liệu trên toàn bộ ổ cứng
- **D. Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin**

> **Đáp án đúng:** **D.** Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin
> *Căn cứ:* BitLocker là tính năng mã hóa toàn bộ phân vùng/ổ đĩa (Full Volume Encryption) trên Windows nhằm bảo vệ tính bí mật của dữ liệu khi thiết bị bị mất hoặc đánh cắp.
