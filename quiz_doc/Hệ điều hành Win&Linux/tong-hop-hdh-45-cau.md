# Tổng hợp Hệ điều hành Windows & Linux (45 câu)

> **Nguồn:** `Tổng hợp HĐH (45 câu).pdf` (23 trang, 45 câu hỏi `T-01` – `T-45`; đã loại bỏ trang chụp lặp lại câu `T-05`).
>
> **Ghi chú biên tập:** Đã chuẩn hóa ngữ cảnh câu hỏi dễ gây nhầm lẫn theo định dạng chuẩn của hệ thống và giữ đầy đủ thông tin đối chiếu ở mục *Căn cứ*.

---

### Câu 1

Lệnh nào được sử dụng để khởi động lại dịch vụ DNS (BIND9) trên hệ điều hành Linux (Ubuntu/Debian)?

- **A. `sudo service bind9 restart`**
- B. `sudo systemctl start bind9`
- C. `sudo systemctl restart named`
- D. Các đáp án đều đúng

> **Đáp án đúng:** **A.** `sudo service bind9 restart`
> *Căn cứ:* [Đã làm rõ ngữ cảnh Ubuntu/Debian] Trên Debian/Ubuntu (gói `bind9`), lệnh khởi động lại dịch vụ là `sudo service bind9 restart` (còn `sudo systemctl restart named` dùng trên RHEL/CentOS/Fedora; phương án B dùng `start` thay vì `restart`). (`T-01`)

### Câu 2

Để kích hoạt tập trung chức năng audit trong môi trường miền (Domain) của Windows Server nhằm theo dõi các hoạt động bảo mật cần sử dụng:

- A. Server Administrative Tool
- B. Domain Policy
- **C. Group Policy**
- D. Local Security Policy

> **Đáp án đúng:** **C.** Group Policy
> *Căn cứ:* [Đã làm rõ ngữ cảnh miền] Trong môi trường miền Windows Server, chính sách kiểm toán (Audit Policy) được triển khai tập trung qua Group Policy (`Local Security Policy` chỉ áp dụng cục bộ trên từng máy đơn lẻ). (`T-02`)

### Câu 3

File cấu hình của dịch vụ Apache2 trong hệ điều hành Linux được lưu tại:

- A. `/usr/local/apache2/conf/httpd.conf`
- **B. `/etc/apache2/apache2.conf`**
- C. `/var/www/html/index.html`
- D. `/etc/httpd/httpd.conf`

> **Đáp án đúng:** **B.** `/etc/apache2/apache2.conf`
> *Căn cứ:* Trên các hệ thống Debian/Ubuntu cài gói `apache2`, tệp cấu hình chính là `/etc/apache2/apache2.conf`. (`T-03`)

### Câu 4

Giao thức chuyên dùng để tải thư điện tử từ máy chủ về lưu trữ cục bộ trên máy tính cá nhân để đọc (mặc định không đồng bộ hai chiều trên máy chủ) là:

- **A. POP3**
- B. IMAP
- C. MAPS
- D. MAP3

> **Đáp án đúng:** **A.** POP3
> *Căn cứ:* [Đã làm rõ đặc trưng giao thức] POP3 (cổng 110/995) tải thư về lưu cục bộ trên máy cá nhân, khác với IMAP (cổng 143/993) đồng bộ và quản lý thư trực tiếp trên máy chủ. (`T-04`)

### Câu 5

Để chạy dòng lệnh trong Windows:

- A. Run `terminal.exe`
- B. Run `ps.exe`
- **C. Run `cmd.exe`**
- D. Run `command.com`

> **Đáp án đúng:** **C.** Run `cmd.exe`
> *Căn cứ:* Gõ `cmd.exe` trong hộp thoại Run (`Win + R`) để mở Command Prompt trên các phiên bản Windows hiện đại. (`T-05`)

### Câu 6

Chọn đáp án đúng nhất về file passwd:

- A. Thay đổi mật khẩu người dùng (lưu tại `/etc` và bản sao lưu tại `/usr/bin`)
- **B. `/etc/passwd` dùng lưu thông tin người dùng, còn `/usr/bin/passwd` là lệnh thay đổi mật khẩu**
- C. Lưu trữ thông tin người dùng (lưu tại `/etc` và bản sao lưu tại `/usr/bin`)
- D. Thực hiện hai chức năng trên (lưu tại `/etc` và bản sao lưu tại `/usr/bin`)

> **Đáp án đúng:** **B.** `/etc/passwd` dùng lưu thông tin người dùng, còn `/usr/bin/passwd` là lệnh thay đổi mật khẩu
> *Căn cứ:* `/etc/passwd` là tệp văn bản lưu thông tin tài khoản người dùng (UID, GID, home, shell), còn `/usr/bin/passwd` là tệp thực thi dùng để đổi mật khẩu. (`T-06`)

### Câu 7

Điểm khác biệt lớn nhất giữa giao thức Telnet và giao thức SSH là:

- A. Telnet sử dụng mã hóa, còn SSH thì không
- **B. SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không**
- C. Telnet truyền dữ liệu dưới dạng ciphertext, còn SSH truyền dưới dạng plaintext
- D. SSH chỉ hoạt động trên Linux, còn Telnet hoạt động trên cả Windows và Linux

> **Đáp án đúng:** **B.** SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không
> *Căn cứ:* SSH (cổng 22) mã hóa toàn bộ phiên làm việc và xác thực, trong khi Telnet (cổng 23) truyền dữ liệu dạng bản rõ (plaintext). (`T-07`)

### Câu 8

Tài khoản tạo sẵn nào cho toàn quyền truy nhập vào hệ thống:

- A. Local User
- **B. Local System**
- C. Local Service
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Local System
> *Căn cứ:* Local System (`NT AUTHORITY\SYSTEM`) là tài khoản tích hợp có quyền hạn cao nhất trên hệ thống Windows cục bộ. (`T-08`)

### Câu 9

File `"/etc/sudoers"` trong Linux dùng để làm gì?

- **A. Quy định quyền truy nhập của người dùng đối với lệnh sudo**
- B. Kiểm soát truy nhập file hệ thống của tất cả người dùng
- C. Lưu thông tin đăng nhập của tất cả người dùng trong hệ thống
- D. Quản lý cấu hình truy nhập của hệ điều hành

> **Đáp án đúng:** **A.** Quy định quyền truy nhập của người dùng đối với lệnh sudo
> *Căn cứ:* `/etc/sudoers` quy định người dùng hoặc nhóm nào được phép dùng lệnh `sudo` để chạy lệnh với đặc quyền cao (nên sửa bằng `visudo`). (`T-09`)

### Câu 10

Chức năng chính của PAM (Pluggable Authentication Modules) trong hệ điều hành Linux là:

- A. Giám sát và quản lý tài nguyên hệ thống
- B. Giám sát, quản lý hệ thống mạng và băng thông
- **C. Quản lý linh hoạt các chính sách xác thực người dùng**
- D. Quản lý các chương trình và dịch vụ đang chạy

> **Đáp án đúng:** **C.** Quản lý linh hoạt các chính sách xác thực người dùng
> *Căn cứ:* PAM cung cấp khung mô-đun xác thực linh hoạt tách biệt khỏi ứng dụng, giúp cấu hình mật khẩu, khóa tài khoản, MFA/LDAP thống nhất qua `/etc/pam.d/`. (`T-10`)

### Câu 11

File cấu hình của dịch vụ DHCP trong hệ điều hành Linux được lưu tại:

- **A. `/etc/dhcp/dhcpd.conf`**
- B. `/var/lib/dhcp/dhcpd.leases`
- C. `/etc/dhcp/dhcp.conf`
- D. `/etc/hdcpd.conf`

> **Đáp án đúng:** **A.** `/etc/dhcp/dhcpd.conf`
> *Căn cứ:* Tệp cấu hình của máy chủ DHCP (`isc-dhcp-server`) trên Debian/Ubuntu nằm tại `/etc/dhcp/dhcpd.conf` (còn `dhcpd.leases` là nơi lưu danh sách IP đã cấp). (`T-11`)

### Câu 12

Người quản trị hệ điều hành Windows không phải gán các tham số IRQ, DMA, địa chỉ cổng và địa chỉ ô nhớ cho thiết bị là nhờ:

- **A. Plug and Play**
- B. Device Manager
- C. Server Manager
- D. Computer Manager

> **Đáp án đúng:** **A.** Plug and Play
> *Căn cứ:* Cơ chế Plug and Play (PnP) tự động nhận diện phần cứng và phân bổ tài nguyên IRQ, DMA, cổng I/O không xung đột. (`T-12`)

### Câu 13

Chức năng Event Viewer trong hệ điều hành Windows, loại sự kiện nào thường được ghi lại trong log "Security" để giúp quản trị viên theo dõi các hành vi đáng ngờ?

- A. Sự kiện khởi động lại máy
- B. Người dùng thay đổi mật khẩu
- **C. Đăng nhập thành công, không thành công**
- D. Gỡ và cài đặt phần mềm

> **Đáp án đúng:** **C.** Đăng nhập thành công, không thành công
> *Căn cứ:* Nhật ký Security trong Event Viewer ghi nhận các sự kiện xác thực như đăng nhập thành công (`4624`) và thất bại (`4625`) giúp phát hiện dò mật khẩu/xâm nhập. (`T-13`)

### Câu 14

Cấu hình RAM tối thiểu cho Windows Server 2008:

- A. 4GB
- B. 2GB
- **C. 512MB**
- D. 1GB

> **Đáp án đúng:** **C.** 512MB
> *Căn cứ:* Mức bộ nhớ chính tối thiểu (Minimum) theo yêu cầu của Microsoft đối với Windows Server 2008 là 512MB (khuyến nghị từ 2GB trở lên). (`T-14`)

### Câu 15

Chọn đáp án đúng về tường lửa tích hợp trên hệ điều hành Windows (WFAS):

- A. Chỉ cho phép các máy tính từ mạng nội bộ kết nối đến
- B. Tự động phát hiện và ngăn chặn các cuộc tấn công vào máy chủ
- C. Chỉ cho kết nối đến các cổng web mặc định 80, 443
- **D. Chặn tất cả các kết nối, trừ khi có quy tắc cho phép**

> **Đáp án đúng:** **D.** Chặn tất cả các kết nối, trừ khi có quy tắc cho phép
> *Căn cứ:* Theo cấu hình mặc định của Windows Firewall with Advanced Security (WFAS), mọi kết nối đến (Inbound) đều bị chặn trừ khi khớp với một quy tắc cho phép (Allow Rule). (`T-15`)

### Câu 16

Trong Windows chương trình cho phép theo dõi tình trạng sử dụng tài nguyên của các chương trình và người dùng:

- A. `ps.exe`
- B. `tasklist.exe`
- **C. `taskmgr.exe`**
- D. `taskmanager.exe`

> **Đáp án đúng:** **C.** `taskmgr.exe`
> *Căn cứ:* `taskmgr.exe` mở Windows Task Manager để giám sát tài nguyên tiến trình và phiên người dùng. (`T-16`)

### Câu 17

File cấu hình của Webserver Apache (dùng `apache2`) được lưu trong file:

- A. `/etc/apache.conf`
- B. `/etc/apache2/apache.conf`
- C. `/ect/apache2/httpd.conf`
- **D. Không có đáp án nào đúng**

> **Đáp án đúng:** **D.** Không có đáp án nào đúng
> *Căn cứ:* Tệp cấu hình chính đúng của `apache2` là `/etc/apache2/apache2.conf`; các phương án A, B (thiếu số 2 ở `apache2.conf`) và C (sai chính tả `/ect/`) đều không đúng. (`T-17`)

### Câu 18

Câu lệnh nào được sử dụng để kiểm tra tính hợp lệ của file cấu hình DNS (BIND) trên hệ điều hành Linux?

- **A. `named-checkconf`**
- B. `systemctl status bind9`
- C. `named-checkzone`
- D. `dig`

> **Đáp án đúng:** **A.** `named-checkconf`
> *Căn cứ:* `named-checkconf` kiểm tra cú pháp tệp cấu hình chính BIND (`named.conf` và các tệp include), còn `named-checkzone` kiểm tra riêng tệp dữ liệu zone. (`T-18`)

### Câu 19

Hệ điều hành Windows 3.1 hỗ trợ các hệ thống file nào?

- A. xFAT
- B. NTFS
- **C. FAT**
- D. FAT/NTFS

> **Đáp án đúng:** **C.** FAT
> *Căn cứ:* Windows 3.1 hoạt động trên nền MS-DOS nên chỉ hỗ trợ hệ thống tệp FAT. (`T-19`)

### Câu 20

Để đảm bảo hiệu năng hoạt động, giao diện đồ họa người dùng của hệ điều hành Linux được cài đặt vào:

- A. Phần cứng (hardware)
- **B. Ứng dụng người dùng (application programs)**
- C. Nhân (kernel)
- D. Vỏ (shell)

> **Đáp án đúng:** **B.** Ứng dụng người dùng (application programs)
> *Căn cứ:* Giao diện đồ họa (X11/Wayland, GNOME/KDE) chạy ở tầng ứng dụng người dùng để giữ cho nhân Linux gọn nhẹ và ổn định. (`T-20`)

### Câu 21

File cấu hình SquirrelMail là:

- A. `/var/www/squirrelmail/config.php`
- **B. `/etc/squirrelmail/config.php`**
- C. `/home/squirrelmail/config.php`
- D. `/usr/share/squirrelmail/config/config.php`

> **Đáp án đúng:** **B.** `/etc/squirrelmail/config.php`
> *Căn cứ:* Khi cài SquirrelMail từ gói phần mềm trên Debian/Ubuntu, tệp cấu hình chính nằm tại `/etc/squirrelmail/config.php`. (`T-21`)

### Câu 22

Lệnh `"sudo"` trong hệ điều hành Linux được sử dụng để làm gì?

- **A. Chạy một lệnh với quyền root**
- B. Chuyển đổi sang tài khoản root
- C. Tạo tài khoản người dùng mới
- D. Thay đổi mật khẩu của người dùng

> **Đáp án đúng:** **A.** Chạy một lệnh với quyền root
> *Căn cứ:* `sudo` (superuser do) cho phép người dùng được ủy quyền thực thi một câu lệnh cụ thể với đặc quyền của `root` (hoặc user khác). (`T-22`)

### Câu 23

Trên Windows Server để người dùng truy cập vào máy in, cần cài đặt:

- A. Máy chủ in ấn
- B. Trình quản lý máy in
- C. Trình điều khiển máy in
- **D. Tất cả các đáp án trên**

> **Đáp án đúng:** **D.** Tất cả các đáp án trên
> *Căn cứ:* Để chia sẻ và sử dụng máy in mạng trong Windows Server cần vai trò máy chủ in ấn, trình quản lý máy in và trình điều khiển (driver) phù hợp. (`T-23`)

### Câu 24

Tường lửa không thể chống lại:

- **A. Các hiểm họa từ bên trong**
- B. Tấn công từ mạng Internet
- C. Các hiểm họa từ bên ngoài
- D. Tấn công giả mạo địa chỉ

> **Đáp án đúng:** **A.** Các hiểm họa từ bên trong
> *Căn cứ:* Tường lửa kiểm soát lưu lượng tại ranh giới mạng nên không thể ngăn chặn các mối đe dọa nội bộ (insider threats, USB chứa mã độc...). (`T-24`)

### Câu 25

Thông tin về cấu hình các ổ đĩa được nạp khi khởi động Linux được lưu trong:

- A. `/etc/hdd.conf`
- B. `/etc/fs.conf`
- C. `/etc/hddtab`
- **D. `/etc/fstab`**

> **Đáp án đúng:** **D.** `/etc/fstab`
> *Căn cứ:* `/etc/fstab` chứa bảng cấu hình các phân vùng và điểm gắn kết tự động khi hệ thống khởi động. (`T-25`)

### Câu 26

Để khởi động lại hệ điều hành Linux, sử dụng lệnh:

- **A. `sudo init 6`**
- B. `sudo init 1`
- C. `sudo init 0`
- D. `sudo init 4`

> **Đáp án đúng:** **A.** `sudo init 6`
> *Căn cứ:* Runlevel 6 tương ứng với hành động khởi động lại (reboot) hệ thống. (`T-26`)

### Câu 27

Việc thực hiện sao lưu (back-up) toàn bộ một lần thích hợp cho:

- A. Cơ sở dữ liệu
- B. Thư mục chứa nhiều tập tin
- C. Dữ liệu
- **D. Chương trình**

> **Đáp án đúng:** **D.** Chương trình
> *Căn cứ:* Chương trình/phần mềm ít thay đổi sau khi cài đặt nên phù hợp sao lưu toàn bộ một lần. (`T-27`)

### Câu 28

Đối tượng nào sau đây không phải do AD (Active Directory) quản lý:

- **A. Web**
- B. Sites
- C. Domain
- D. Forests

> **Đáp án đúng:** **A.** Web
> *Căn cứ:* Web do IIS quản lý; Sites, Domain và Forests là các đối tượng kiến trúc cốt lõi của Active Directory. (`T-28`)

### Câu 29

Chọn đáp án đúng nhất để tắt máy chạy hệ điều hành Linux từ dòng lệnh ta có thể dùng câu lệnh:

- A. `shutdown 0`
- **B. `sudo init 0`**
- C. `sudo reboot 0`
- D. `sudo restart 0`

> **Đáp án đúng:** **B.** `sudo init 0`
> *Căn cứ:* `sudo init 0` chuyển hệ thống về runlevel 0 (tắt máy) với quyền quản trị (`shutdown 0` thiếu cờ `-h`/`-P` hoặc `now`). (`T-29`)

### Câu 30

Chọn 1 đáp án đúng về BitLocker:

- A. Tạo các bản sao lưu dữ liệu để đảm bảo thuộc tính toàn vẹn của thông tin
- B. Sử dụng thuật toán nhị phân để mã hóa dữ liệu
- C. Tăng tốc độ đọc / ghi dữ liệu trên toàn bộ ổ cứng
- **D. Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin**

> **Đáp án đúng:** **D.** Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin
> *Căn cứ:* BitLocker là tính năng mã hóa toàn bộ ổ đĩa (Full Disk Encryption) dùng AES của Windows nhằm bảo vệ tính bí mật dữ liệu khi mất thiết bị. (`T-30`)

### Câu 31

Trong cửa sổ quản lý DHCP của Windows Server mục cho biết thông tin cấp phát địa chỉ IP cho các máy là:

- **A. Address Lease**
- B. Address Pool
- C. Sites
- D. Address Reservations

> **Đáp án đúng:** **A.** Address Lease
> *Căn cứ:* Address Leases hiển thị toàn bộ các địa chỉ IP đã được máy chủ DHCP cấp cho máy khách. (`T-31`)

### Câu 32

Lệnh nào thay đổi chủ sở hữu của file `int1487.txt` thành `cuongnh` và nhóm sở hữu là `d22at`?

- A. `chown cuongnh d22at int1487.txt`
- **B. `chown cuongnh:d22at int1487.txt`**
- C. `chown d22at cuongnh int1487.txt`
- D. `chown d22at:cuongnh int1487.txt`

> **Đáp án đúng:** **B.** `chown cuongnh:d22at int1487.txt`
> *Căn cứ:* Cú pháp chuẩn của lệnh `chown` để đổi đồng thời chủ sở hữu và nhóm là `chown <user>:<group> <file>`. (`T-32`)

### Câu 33

Dịch vụ cho phép chuyển đổi tên và địa chỉ trong mạng Internet là:

- A. NIS
- **B. DNS**
- C. WINS
- D. Không đáp án nào đúng

> **Đáp án đúng:** **B.** DNS
> *Căn cứ:* DNS (Domain Name System) phân giải giữa tên miền và địa chỉ IP trên mạng Internet. (`T-33`)

### Câu 34

Khi dịch vụ DNS (BIND9) được cài đặt trên Linux (Ubuntu/Debian), file cấu hình chính được lưu tại:

- **A. `/etc/bind/named.conf`**
- B. `/etc/resolv.conf`
- C. `/etc/named.conf`
- D. `/var/named/db.local`

> **Đáp án đúng:** **A.** `/etc/bind/named.conf`
> *Căn cứ:* [Đã làm rõ ngữ cảnh Ubuntu/Debian] Trên Ubuntu/Debian (`bind9`), tệp cấu hình chính nằm tại `/etc/bind/named.conf` (trên RHEL/CentOS là `/etc/named.conf`; `/etc/resolv.conf` là cấu hình DNS client). (`T-34`)

### Câu 35

Dịch vụ DNS (BIND) trên Linux sử dụng file nào để lưu trữ thông tin chính xác của các zone?

- A. `/etc/bind/named.conf`
- B. `/etc/bind/db.local`
- C. `/etc/bind/named.conf.options`
- **D. `/etc/bind/named.conf.local`**

> **Đáp án đúng:** **D.** `/etc/bind/named.conf.local`
> *Căn cứ:* Trên BIND9 (Debian/Ubuntu), `/etc/bind/named.conf.local` lưu khai báo cấu hình danh sách các zone cục bộ và đường dẫn tới tệp dữ liệu bản ghi của từng zone (còn `db.local` chỉ là tệp mẫu cho zone localhost). (`T-35`)

### Câu 36

Các địa chỉ đã được cấp phát qua DHCP (dùng `isc-dhcp-server`) được lưu trong file:

- A. `/var/lib/dhcpd.leases`
- **B. `/var/lib/dhcp/dhcpd.leases`**
- C. `/var/log/dhcpd.leases`
- D. `/etc/dhcpd/dhcpd.leases`

> **Đáp án đúng:** **B.** `/var/lib/dhcp/dhcpd.leases`
> *Căn cứ:* `isc-dhcp-server` trên Debian/Ubuntu ghi nhận thông tin cấp phát IP đang hoạt động vào tệp `/var/lib/dhcp/dhcpd.leases`. (`T-36`)

### Câu 37

Trong Active Directory, các máy tính trong cùng một mạng con IP được kết nối với nhau gọi là:

- A. Domain
- **B. Sites**
- C. Workgroup
- D. Forests

> **Đáp án đúng:** **B.** Sites
> *Căn cứ:* Sites trong Active Directory đại diện cho một hoặc nhiều mạng con IP liên kết chặt chẽ với nhau về mặt tô-pô vật lý. (`T-37`)

### Câu 38

IPSec thường được ứng dụng ở đâu?

- **A. Bảo vệ thông tin liên lạc mạng nội bộ và qua Internet**
- B. Dùng trong thiết kế Websites
- C. Quản lý các tệp tin và thư mục trên hệ điều hành
- D. Tăng tốc độ truyền dữ liệu qua mạng Internet

> **Đáp án đúng:** **A.** Bảo vệ thông tin liên lạc mạng nội bộ và qua Internet
> *Căn cứ:* IPsec (Internet Protocol Security) mã hóa và xác thực gói tin ở tầng mạng (Layer 3), thường dùng thiết lập VPN bảo vệ truyền thông nội bộ và qua Internet. (`T-38`)

### Câu 39

Hệ điều hành Windows, hàm băm NTLM sử dụng thuật toán nào để mã hóa (băm) mật khẩu người dùng trước khi lưu trữ?

- A. SHA-256
- B. Bcrypt
- **C. MD4**
- D. SHA-1

> **Đáp án đúng:** **C.** MD4
> *Căn cứ:* Cơ chế băm mật khẩu NTLM (NT Hash) của Windows chuyển mật khẩu sang mã hóa UTF-16LE rồi băm bằng thuật toán MD4. (`T-39`)

### Câu 40

Trong hệ điều hành Linux có nói đến thuật ngữ FSF, là viết tắt của:

- A. Free Source Files
- B. Files Security Federation
- C. File System Firmware
- **D. Free Software Foundation**

> **Đáp án đúng:** **D.** Free Software Foundation
> *Căn cứ:* FSF là viết tắt của Free Software Foundation (Tổ chức Phần mềm Tự do). (`T-40`)

### Câu 41

Trong Windows Registry, các thông tin về người dùng hiện thời được lưu trong?

- **A. HKCU**
- B. HKLM
- C. HKU
- D. HKCR

> **Đáp án đúng:** **A.** HKCU
> *Căn cứ:* HKCU là viết tắt của `HKEY_CURRENT_USER`, lưu thiết lập của người dùng đang đăng nhập. (`T-41`)

### Câu 42

Lựa chọn nào đúng cho cài đặt chế độ khởi động dịch vụ trong Windows Server:

- A. Stop
- B. Start
- **C. Auto**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Auto
> *Căn cứ:* Chế độ khởi động hợp lệ của Windows Service gồm Automatic (Auto), Automatic (Delayed Start), Manual và Disabled. (`T-42`)

### Câu 43

Với cùng kích thước cluster, FAT32 có thể quản lý dung lượng ổ cứng lớn gấp bao nhiêu lần so với FAT16?

- A. Gấp 2 lần
- B. Gấp 8 lần
- C. Gấp 16 lần
- **D. Không có đáp án nào đúng**

> **Đáp án đúng:** **D.** Không có đáp án nào đúng
> *Căn cứ:* FAT16 dùng tối đa ~65.524 cluster (16-bit), còn FAT32 dùng đánh địa chỉ 28-bit (~268 triệu cluster), nên tỷ lệ không phải là 2, 8 hay 16 lần. (`T-43`)

### Câu 44

Để xem thông tin hướng dẫn sử dụng một lệnh trong hệ điều hành Linux, sử dụng lệnh:

- A. `<tên_lệnh> --?`
- B. `<tên_lệnh> /help`
- C. `<tên_lệnh> /?`
- **D. `<tên_lệnh> --help`**

> **Đáp án đúng:** **D.** `<tên_lệnh> --help`
> *Căn cứ:* Trong Linux/GNU, tham số chuẩn để in hướng dẫn nhanh cú pháp của một lệnh là `--help` (hoặc dùng `man <tên_lệnh>`). (`T-44`)

### Câu 45

Lựa chọn nào đúng cho cài đặt chế độ khởi động dịch vụ trong Windows Server:

- A. Start
- **B. Auto**
- C. Stop
- D. Không đáp án nào đúng

> **Đáp án đúng:** **B.** Auto
> *Căn cứ:* Auto (Automatic) là chế độ cài đặt cho dịch vụ tự động chạy cùng quá trình khởi động Windows Server. Lưu ý: Câu `T-45` lặp lại nội dung câu `T-42` trong ngân hàng đề gốc. (`T-45`)
