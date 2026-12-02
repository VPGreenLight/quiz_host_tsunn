# Chương 3: Quản trị các máy chủ dịch vụ của Windows Server (36 câu)

## Chương 3: Quản trị các máy chủ dịch vụ của Windows Server

### Câu 1

Thư mục động gắn bó chặt chẽ với DNS

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Active Directory (Thư mục động) phụ thuộc chặt chẽ vào DNS để phân giải tên miền và định vị các dịch vụ mạng như Domain Controller thông qua bản ghi SRV.

### Câu 2

Khi người quản trị muốn truy nhập vào một thư mục mà chưa được cấp phép, người quản trị phải

- **A. Lấy quyền sở hữu thư mục (ownership)**
- B. Cấp lại quyền truy nhập cho mình
- C. Cấp toàn quyền truy nhập cho mọi người (everyone)
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Lấy quyền sở hữu thư mục (ownership)
> *Căn cứ:* Khi chưa có quyền truy nhập (kể cả quyền thay đổi phân quyền), thành viên nhóm Administrators phải thực hiện Take Ownership (lấy quyền sở hữu thư mục) trước rồi mới có thể tự cấp lại quyền truy nhập cho mình.

### Câu 3

Dịch vụ tên miền chính trong Microsoft Windows

- A. WINS
- **B. DNS**
- C. DHCP
- D. AD

> **Đáp án đúng:** **B.** DNS
> *Căn cứ:* DNS là dịch vụ phân giải tên miền chính trong Windows Server (Active Directory bắt buộc dùng DNS). WINS chỉ phân giải tên NetBIOS và là dịch vụ cũ; DHCP cấp địa chỉ IP; AD là dịch vụ thư mục.

### Câu 4

Đối tượng nào dưới đây không phải là đối tượng quản lý của Active Directory

- A. Forests
- B. Domain
- **C. Web**
- D. Sites

> **Đáp án đúng:** **C.** Web
> *Căn cứ:* Trong cấu trúc logic và vật lý của Active Directory gồm các đối tượng/thành phần như Forests, Trees, Domains, OU, Sites; `Web` là dịch vụ Web (IIS), không phải đối tượng quản lý của Active Directory.

### Câu 5

Với máy tính dùng Windows khi không có kết nối mạng và không có địa chỉ IP như thông báo của ipconfig là do

- A. Máy tính dùng địa chỉ IP riêng
- B. Máy chủ DHCP không hoạt động
- **C. Dây cáp mạng bị đứt**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** Dây cáp mạng bị đứt
> *Căn cứ:* Khi dây cáp mạng bị đứt (mất kết nối vật lý), `ipconfig` báo `Media disconnected` và không có địa chỉ IP; nếu dùng IP riêng tĩnh thì vẫn hiển thị IP đó, còn nếu cáp vẫn cắm mà máy chủ DHCP không hoạt động thì Windows tự gán địa chỉ APIPA (`169.254.x.x`). [Đề gốc chọn D. Tất cả đều đúng]

### Câu 6

Trong Active Directory, các máy tính trong cùng một mạng con IP kết nối với nhau gọi là

- **A. Sites**
- B. Miền
- C. Workgroup

> **Đáp án đúng:** **A.** Sites
> *Căn cứ:* Trong Active Directory, `Site` biểu diễn cấu trúc vật lý gồm một hoặc nhiều mạng con IP (IP subnets) có kết nối mạng tốc độ cao và ổn định với nhau.

### Câu 7

Trong môi trường Windows Server giao thức dùng để truy vấn và thay đổi dữ liệu sử dụng dịch vụ thư mục mạng chạy trên nền TCP/IP là

- **A. LDAP**
- B. NFS
- C. NIS

> **Đáp án đúng:** **A.** LDAP
> *Căn cứ:* LDAP (Lightweight Directory Access Protocol) là giao thức chuẩn chạy trên nền TCP/IP dùng để truy vấn và cập nhật dữ liệu trong dịch vụ thư mục Active Directory; NFS và NIS là các dịch vụ chia sẻ tệp và thông tin mạng trên Unix/Linux.

### Câu 8

Truy vấn địa chỉ IP ứng với một tên là

- **A. Forward Lookup**
- B. Reverse Lookup
- C. IP lookup
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Forward Lookup
> *Căn cứ:* Forward Lookup (phân giải thuận) thực hiện truy vấn từ tên miền/tên máy sang địa chỉ IP; Reverse Lookup (phân giải ngược) làm chiều ngược lại từ địa chỉ IP sang tên máy.

### Câu 9

Trong dịch vụ Web của Windows Server 2008, để cho phép mọi người truy nhập vào trang Web người quản trị sử dụng cơ chế xác thực

- **A. Nặc danh**
- B. Cơ bản
- C. Không dùng

> **Đáp án đúng:** **A.** Nặc danh
> *Căn cứ:* Trong IIS trên Windows Server 2008, cơ chế xác thực nặc danh (Anonymous Authentication) cho phép mọi người dùng truy nhập trang Web công khai mà không cần nhập tên tài khoản và mật khẩu.

### Câu 10

Trong Windows Server để in ra máy in người dùng cần quyền

- **A. Print permission**
- B. Full access
- C. Administrative permission
- D. Tất cả lựa chọn đều đúng

> **Đáp án đúng:** **A.** Print permission
> *Căn cứ:* Quyền cơ bản tối thiểu cho phép người dùng kết nối và gửi tài liệu tới máy in trên Windows Server là `Print` (Print permission); các quyền quản trị cao hơn như `Manage Printers` hay `Manage Documents` không bắt buộc đối với người dùng in thông thường.

### Câu 11

Với dịch vụ Web của Windows Server địa chỉ cổng truy nhập trang web là

- **A. 80**
- B. 8001
- C. 8080
- D. Tất cả lựa chọn đều đúng

> **Đáp án đúng:** **A.** 80
> *Căn cứ:* Giao thức HTTP mặc định của dịch vụ Web (IIS) trên Windows Server sử dụng cổng TCP `80`. Cổng `8001` và `8080` không phải cổng HTTP chuẩn mặc định.

### Câu 12

Để cài đặt dịch vụ in qua mạng trong Windows Server cần biết

- A. Tên máy in
- B. Địa chỉ IP máy chủ cung cấp dịch vụ in
- C. Địa chỉ IP máy in
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Khi triển khai và kết nối in qua mạng trong Windows Server, quản trị viên và máy trạm cần xác định tên máy in (tên chia sẻ), địa chỉ IP máy chủ cung cấp dịch vụ in hoặc địa chỉ IP của máy in mạng (TCP/IP port), nên tất cả các lựa chọn đều đúng.

### Câu 13

Trong Active Directory, các máy tính trong cùng một mạng con IP được kết nối với nhau được gọi là:

- A. Workgroup
- **B. Sites**
- C. Domain
- D. Forests

> **Đáp án đúng:** **B.** Sites
> *Căn cứ:* Trong Active Directory, `Site` đại diện cho cấu trúc vật lý gồm một hoặc nhiều mạng con IP (IP subnets) có kết nối tốc độ cao và ổn định với nhau.

### Câu 14

Trong Windows Server 2008, dịch vụ web được cung cấp qua gói phần mềm

- **A. Internet Information Services**
- B. Internet Accelerator Services
- C. Web Server Services

> **Đáp án đúng:** **A.** Internet Information Services
> *Căn cứ:* Dịch vụ máy chủ Web tích hợp sẵn trên Windows Server 2008 là IIS (Internet Information Services).

### Câu 15

Công cụ quản lý người dùng và máy tính

- **A. Active Directory Users and Computers**
- B. Active Directory Administrative
- C. Active Directory Domains and Trusts

> **Đáp án đúng:** **A.** Active Directory Users and Computers
> *Căn cứ:* `Active Directory Users and Computers` (ADUC) là công cụ MMC chuyên dùng để tạo, chỉnh sửa và quản lý tài khoản người dùng, nhóm, máy tính và đơn vị tổ chức (OU); `Active Directory Domains and Trusts` dùng quản lý quan hệ tin cậy giữa các miền và rừng.

### Câu 16

Dịch vụ cho phép chuyển đổi tên và địa chỉ trong mạng Internet là:

- A. WINS
- B. NIS
- C. Không có đáp án nào đúng
- **D. DNS**

> **Đáp án đúng:** **D.** DNS
> *Căn cứ:* DNS (Domain Name System) là dịch vụ phân giải tên miền sang địa chỉ IP và ngược lại trong mạng Internet.

### Câu 17

Trong cửa sổ quản lý DHCP của Windows Server mục cho biết thông tin cấp phát địa chỉ IP cho các máy là

- A. Address Pool
- **B. Address Leases**
- C. Address Reservations

> **Đáp án đúng:** **B.** Address Leases
> *Căn cứ:* Trong DHCP Manager, mục `Address Leases` hiển thị danh sách các địa chỉ IP đã được cấp phát (cho thuê) cùng thông tin máy khách và thời hạn thuê; `Address Pool` là dải địa chỉ khả dụng và `Address Reservations` là các địa chỉ đặt trước.

### Câu 18

Các thông tin về từng đối tượng trong cây và rừng được lưu trong

- A. Global Schema
- B. Universal Schema
- **C. Global Catalog**
- D. Universal Catalog

> **Đáp án đúng:** **C.** Global Catalog
> *Căn cứ:* `Global Catalog` (Danh mục toàn cục) lưu trữ bản sao đầy đủ các đối tượng thuộc miền chứa nó và bản sao một phần (các thuộc tính hay tìm kiếm) của tất cả đối tượng trong toàn bộ cây và rừng Active Directory.

### Câu 19

Để xác định định danh của các máy tính trong môi trường không an toàn Active Directory sử dụng cơ chế xác thực

- A. Mật khẩu
- **B. Kerberos**
- C. Xác thực 2 bước

> **Đáp án đúng:** **B.** Kerberos
> *Căn cứ:* Active Directory sử dụng giao thức xác thực mặc định Kerberos v5 dựa trên vé (ticket) mã hóa và khóa phiên để xác thực lẫn nhau giữa các máy tính qua môi trường mạng không an toàn mà không gửi mật khẩu trực tiếp. [Đề gốc chọn A. Mật khẩu]

### Câu 20

Công cụ quản trị chính sách nhóm của Microsoft Server cho phép

- A. Quản lý tập trung các ứng dụng và các cài đặt của người dùng
- B. Quản lý các người dùng và máy tính trong miền
- C. Quản lý các tài nguyên chia sẻ trong miền
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Group Policy (GPO) trên Windows Server cho phép quản trị viên cấu hình và quản lý tập trung phần mềm/ứng dụng, thiết lập của người dùng, máy tính và quyền truy nhập tài nguyên chia sẻ trong miền, nên tất cả các ý đều đúng.

### Câu 21

Các đối tượng trong thư mục động (Active Directory) phân biệt bằng

- A. Định danh an ninh
- B. Định danh đối tượng
- C. Số định danh
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Mỗi đối tượng trong Active Directory được phân biệt bằng nhiều loại định danh: định danh an ninh SID (cho tài khoản người dùng, nhóm, máy tính), định danh đối tượng GUID (duy nhất cho mọi đối tượng, không đổi khi đổi tên) và các số/tên định danh khác như tên phân biệt (DN). Vì vậy chọn "Tất cả các lựa chọn đều đúng".

### Câu 22

Những miền (domain) khác nhau mà có chung không gian định danh gọi là

- A. Tập hợp miền
- B. Rừng
- **C. Cây**

> **Đáp án đúng:** **C.** Cây
> *Căn cứ:* Cây (Tree) là tập các miền có chung một không gian tên liên tục, ví dụ ptit.edu.vn và hn.ptit.edu.vn. Rừng (Forest) gồm một hoặc nhiều cây không cần chung không gian tên.

### Câu 23

Trong Windows Server máy in là thiết bị in vật lý kết nối trực tiếp với máy chủ

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Trong mô hình thuật ngữ của Microsoft Windows Server, thiết bị in vật lý được gọi là `Print Device`, còn `Printer` (máy in) là giao diện phần mềm trên hệ điều hành dùng để quản lý hàng đợi và kết nối tới thiết bị in (có thể nối trực tiếp hoặc qua mạng).

### Câu 24

Trong dịch vụ Web của Windows Server 2008 file tự động được mở khi người dùng truy nhập vào trang web là

- A. default.htm
- B. default.asp
- C. default.aspx
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* Trong cấu hình Default Document mặc định của IIS trên Windows Server 2008, danh sách tệp trang chủ tự động mở bao gồm `default.htm`, `default.asp`, `default.aspx` (cùng `Default.htm`, `index.htm`, `index.html`, `iisstart.htm`), nên tất cả lựa chọn đều đúng.

### Câu 25

Trong Windows Server để người dùng truy nhập được vào máy in cần cài đặt

- A. Trình điều khiển máy in
- B. Máy chủ in ấn
- C. Trình quản lý máy in
- **D. Tất cả lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả lựa chọn đều đúng
> *Căn cứ:* Để vận hành hệ thống in mạng hoàn chỉnh và cho phép người dùng truy nhập vào máy in trên Windows Server, cần cài đặt đủ vai trò Máy chủ in ấn (Print Server), công cụ Trình quản lý máy in (Print Management) và Trình điều khiển máy in (Printer Driver) phù hợp. [Đề gốc chọn B. Máy chủ in ấn]

### Câu 26

Trong Active Directory, các máy tính trong cùng một mạng con IP được kết nối với nhau gọi là:

- A. Domain
- **B. Sites**
- C. Workgroup
- D. Forests

> **Đáp án đúng:** **B.** Sites
> *Căn cứ:* Trong Active Directory, `Site` là đối tượng đại diện cho một hoặc nhiều mạng con IP (IP subnets) có kết nối tốc độ cao với nhau, dùng để tối ưu hóa lưu lượng đăng nhập và sao chép dữ liệu.

### Câu 27

Đơn vị tổ chức (Organisation Unit) trong Active Directory dùng để

- A. Giảm thiểu số miền
- B. Lưu trữ người dùng, nhóm, các máy tính
- **C. Cả hai lựa chọn đều đúng**
- D. Cả hai lựa chọn đều sai

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Đơn vị tổ chức (OU) đóng vai trò là vùng chứa (container) để phân loại, lưu trữ tài khoản người dùng, nhóm, máy tính và ủy quyền quản trị theo cấu trúc phòng ban trong một miền, qua đó giúp giảm thiểu việc phải tạo nhiều miền riêng lẻ.

### Câu 28

Bản ghi cung cấp ánh xạ từ tên máy ra địa chỉ IP là

- A. PTR
- B. NS
- **C. A**
- D. CNAME

> **Đáp án đúng:** **C.** A
> *Căn cứ:* Bản ghi A ánh xạ tên máy sang địa chỉ IPv4. PTR làm chiều ngược lại (địa chỉ IP sang tên máy), NS chỉ ra máy chủ tên miền, CNAME là tên bí danh.

### Câu 29

Trong Windows Server, thư mục chứa các file và thư mục cho trang web phải đặt vào ổ đĩa hệ thống (ổ C)

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Thư mục chứa trang web (vd: `C:\inetpub\wwwroot` của IIS) chỉ mặc định nằm ở ổ C; người quản trị có thể đặt ở bất kỳ ổ đĩa nào, thậm chí nên đặt ngoài ổ hệ thống để an toàn hơn. Vì vậy mệnh đề là Sai.

### Câu 30

Bản ghi PTR cho biết

- **A. Tên máy chủ ứng với địa chỉ IP**
- B. Dịch vụ máy chủ ứng với địa chỉ IP
- C. Tên máy chủ
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Tên máy chủ ứng với địa chỉ IP
> *Căn cứ:* Bản ghi PTR (Pointer Record) nằm trong vùng phân giải ngược (Reverse Lookup Zone) của DNS, dùng để ánh xạ từ địa chỉ IP sang tên miền/tên máy chủ tương ứng.

### Câu 31

Thư mục chia sẻ trong Windows Server cho phép giám sát

- A. Quyền truy nhập hạn chế
- B. Quyền truy nhập chi tiết NTFS
- **C. Cả hai lựa chọn đều đúng**

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Khi chia sẻ thư mục trên phân vùng NTFS của Windows Server, quản trị viên có thể kết hợp kiểm soát và giám sát cả quyền truy nhập mạng hạn chế (Share Permissions) lẫn quyền truy nhập chi tiết ở mức tệp/thư mục của hệ thống tệp NTFS (NTFS Permissions).

### Câu 32

Trên Windows Server để người dùng truy nhập vào máy in, cần cài đặt:

- **A. Các đáp án trên**
- B. Trình quản lý máy in
- C. Trình điều khiển máy in
- D. Máy chủ in ấn

> **Đáp án đúng:** **A.** Các đáp án trên
> *Căn cứ:* Để người dùng truy nhập và sử dụng dịch vụ in trên Windows Server đầy đủ, cần cài đặt cả ba thành phần gồm Máy chủ in ấn (Print Server), Trình quản lý máy in (Print Management) và Trình điều khiển máy in (Printer Driver); lưu ý phương án tổng hợp `"Các đáp án trên"` nằm ở vị trí A. [Đề gốc chọn C. Trình điều khiển máy in]

### Câu 33

Với mạng lớp C có địa chỉ 192.168.1.0 trong đó dành riêng 16 địa chỉ cho các máy chủ và dự phòng 16 địa chỉ thì quản trị mạng cần phải định nghĩa dải địa chỉ cấp phát động

- A. 192.168.1.32-192.168.1.255
- B. 192.168.1.33-192.168.1.255
- C. 192.168.1.32-192.168.1.254
- **D. 192.168.1.33-192.168.1.254**

> **Đáp án đúng:** **D.** 192.168.1.33-192.168.1.254
> *Căn cứ:* Mạng lớp C `192.168.1.0/24` có dải IP khả dụng từ `.1` đến `.254` (`.0` là địa chỉ mạng, `.255` là broadcast). Dành `16 + 16 = 32` địa chỉ đầu tiên (`192.168.1.1` đến `192.168.1.32`) thì dải cấp phát động DHCP còn lại bắt đầu từ `192.168.1.33` đến `192.168.1.254`.

### Câu 34

Máy chủ DNS chịu trách nhiệm trả lời truy vấn tên miền là

- A. Máy chủ chính (Primary DNS)
- B. Máy chủ thứ cấp (Secondary DNS)
- **C. Cả hai lựa chọn đều đúng**
- D. Cả hai lựa chọn đều sai

> **Đáp án đúng:** **C.** Cả hai lựa chọn đều đúng
> *Căn cứ:* Cả máy chủ DNS chính (Primary DNS - nắm giữ bản sao đọc/ghi của zone) và máy chủ DNS thứ cấp (Secondary DNS - nắm giữ bản sao đồng bộ chỉ đọc từ Primary) đều là máy chủ có thẩm quyền và cùng trả lời truy vấn tên miền để cân bằng tải, dự phòng.

### Câu 35

Khi gán quyền cho tài nguyên cục bộ, người quản trị sử dụng giới hạn nhóm nào

- A. Distribution group
- **B. Domain local**
- C. Global
- D. Captured

> **Đáp án đúng:** **B.** Domain local
> *Căn cứ:* Theo nguyên tắc AGDLP của Active Directory, nhóm phạm vi `Domain local` được dùng để gán trực tiếp quyền truy nhập tới các tài nguyên (thư mục chia sẻ, máy in) nằm trong miền đó; `Global` dùng gom người dùng, còn `Distribution group` chỉ dùng cho email, không gán quyền bảo mật.

### Câu 36

Một cơ quan/tổ chức sử dụng Active Directory chỉ có thể có 1 miền

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Một tổ chức sử dụng Active Directory có thể triển khai một hoặc nhiều miền (domains) liên kết với nhau trong cùng một cây (Tree) hoặc nhiều cây trong một rừng (Forest) tùy theo quy mô và yêu cầu phân cấp quản trị.
