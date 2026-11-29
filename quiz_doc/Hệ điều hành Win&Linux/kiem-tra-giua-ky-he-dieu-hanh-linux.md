# Kiểm tra giữa kỳ — Các câu hỏi về Hệ điều hành Windows & Linux (33 câu)

> **Nguồn:** `Kiem Tra Giua Ky - Cac Cau Hoi Ve He Dieu Hanh Linux.pdf` (6 trang ảnh chụp bài thi LMS, 33 câu hỏi; đã loại bỏ 2 câu trùng lặp do chụp gối trang giữa trang 4 và trang 5 là Câu 23–24).
>
> **Ghi chú biên tập:** Giữ nguyên nội dung câu hỏi và các phương án từ ảnh chụp (bao gồm các câu có 2 hoặc 3 lựa chọn như Câu 11, 12, 31). Với các câu ảnh chụp chọn nhầm hoặc gây nhầm lẫn (Câu 1, 16, 17, 18, 29, 31), đáp án đúng đã được chuẩn hóa theo kỹ thuật chuẩn và ghi chú đối chiếu rõ với lựa chọn trong ảnh gốc ở mục *Căn cứ*.

---

### Câu 1

File cấu hình của dịch vụ DHCP trong hệ điều hành Linux được lưu tại:

- A. `/etc/dhcpd.conf`
- B. `/etc/dhcp/dhcp.conf`
- C. `/var/lib/dhcp/dhcpd.leases`
- **D. `/etc/dhcp/dhcpd.conf`**

> **Đáp án đúng:** **D.** `/etc/dhcp/dhcpd.conf`
> *Căn cứ:* Trên các bản phân phối Debian/Ubuntu sử dụng `isc-dhcp-server`, tệp cấu hình chính là `/etc/dhcp/dhcpd.conf` (ảnh gốc tích chọn B `/etc/dhcp/dhcp.conf` là sai tên tệp `dhcpd`).

### Câu 2

Linus Tovalds đã viết ra:

- **A. Linux**
- B. CentOS
- C. Debian
- D. Kali Linux

> **Đáp án đúng:** **A.** Linux
> *Căn cứ:* Khớp lựa chọn A trong ảnh gốc; Linus Torvalds là tác giả sáng lập nhân hệ điều hành Linux (1991).

### Câu 3

File cấu hình của dịch vụ Apache2 trong hệ điều hành Linux được lưu tại:

- A. `/var/www/html/index.html`
- B. `/usr/local/apache2/conf/httpd.conf`
- **C. `/etc/apache2/apache2.conf`**
- D. `/etc/httpd/httpd.conf`

> **Đáp án đúng:** **C.** `/etc/apache2/apache2.conf`
> *Căn cứ:* Khớp lựa chọn C trong ảnh gốc; trên Debian/Ubuntu, tệp cấu hình chính của dịch vụ `apache2` nằm tại `/etc/apache2/apache2.conf`.

### Câu 4

Điểm khác biệt lớn nhất giữa giao thức Telnet và giao thức SSH là:

- A. Cả hai giao thức đều sử dụng mã hóa, nhưng Telnet sử dụng thuật toán mã hóa yếu hơn SSH
- **B. SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không**
- C. SSH chỉ hoạt động được trên Linux, còn Telnet hoạt động trên cả Windows và Linux.
- D. Telnet sử dụng mã hóa, còn SSH thì không

> **Đáp án đúng:** **B.** SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; Telnet truyền dữ liệu dạng văn bản rõ (plaintext), trong khi SSH mã hóa toàn bộ phiên làm việc.

### Câu 5

Trong Windows Registry, các thông tin về người dùng hiện thời được lưu trong?

- **A. HKCU**
- B. HKLM
- C. HKCR
- D. HKU

> **Đáp án đúng:** **A.** HKCU
> *Căn cứ:* Khớp lựa chọn A trong ảnh gốc; `HKCU` là viết tắt của `HKEY_CURRENT_USER`, lưu cấu hình riêng của tài khoản đang đăng nhập.

### Câu 6

Chức năng Event Viewer trong HĐH Windows, loại sự kiện nào thường được ghi lại trong log "Security" để giúp quản trị viên theo dõi các hành vi đáng ngờ?

- **A. Đăng nhập thành công, không thành công**
- B. Sự kiện khởi động lại máy
- C. Gỡ và cài đặt phần mềm
- D. Người dùng thay đổi mật khẩu

> **Đáp án đúng:** **A.** Đăng nhập thành công, không thành công
> *Căn cứ:* Khớp lựa chọn A trong ảnh gốc; Windows Security Log ghi nhận các sự kiện Audit Logon (đăng nhập thành công/thất bại, truy cập tài nguyên bảo mật).

### Câu 7

Lệnh nào cho phép tất cả người dùng (sở hữu, nhóm, và người khác) có quyền thực thi file `"script.sh"`, nhưng người sở hữu có thêm quyền đọc và ghi?

- A. `chmod 715 script.sh`
- B. `chmod 745 script.sh`
- C. `chmod 755 script.sh`
- **D. `chmod 711 script.sh`**

> **Đáp án đúng:** **D.** `chmod 711 script.sh`
> *Căn cứ:* Khớp lựa chọn D trong ảnh gốc; người sở hữu có `rwx` = `4+2+1 = 7`, nhóm và người khác chỉ có quyền thực thi `--x` = `1`, tạo thành mã `711`.

### Câu 8

Chọn đáp án đúng nhất để tắt máy chạy HĐH Linux từ dòng lệnh ta có thể dùng câu lệnh:

- A. `shutdown 0`
- B. `sudo reboot 0`
- C. `sudo restart 0`
- **D. `sudo init 0`**

> **Đáp án đúng:** **D.** `sudo init 0`
> *Căn cứ:* Khớp lựa chọn D trong ảnh gốc; runlevel `0` tương ứng với trạng thái tắt máy (`halt/poweroff`), còn `reboot` dùng khởi động lại và `shutdown 0` thiếu tham số tắt máy.

### Câu 9

Hệ điều hành Windows 3.1, hỗ trợ các hệ thống file nào?

- A. FAT/NTFS
- **B. FAT**
- C. xFAT
- D. NTFS

> **Đáp án đúng:** **B.** FAT
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; Windows 3.1 hoạt động trên nền MS-DOS và chỉ hỗ trợ hệ thống tệp FAT (FAT12/FAT16).

### Câu 10

Trên Windows Server để người dùng truy nhập vào máy in, cần cài đặt:

- **A. Các đáp án trên**
- B. Trình quản lý máy in
- C. Trình điều khiển máy in
- D. Máy chủ in ấn

> **Đáp án đúng:** **A.** Các đáp án trên
> *Căn cứ:* Khớp lựa chọn A trong ảnh gốc; để triển khai chia sẻ máy in trên Windows Server cần vai trò Print Server, trình quản lý máy in và driver máy in.

### Câu 11

Kiểu dữ liệu lưu trong Windows Registry ở dạng nào dưới đây?

- A. Hyper-text
- **B. Chuỗi ký tự**
- C. xml

> **Đáp án đúng:** **B.** Chuỗi ký tự
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; các giá trị trong Windows Registry có các kiểu như `REG_SZ` (chuỗi ký tự), `REG_DWORD`, `REG_BINARY`, `REG_MULTI_SZ`.

### Câu 12

Chức năng bức tường lửa chỉ được cung cấp trên các phiên bản Windows 7 trở đi

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; Windows Firewall đã được tích hợp từ Windows XP (SP2) và Windows Vista.

### Câu 13

Điểm khác biệt lớn nhất giữa giao thức Telnet và giao thức SSH là:

- A. Telnet truyền dữ liệu dưới dạng ciphertext, còn SSH truyền dưới dạng plaintext
- **B. SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không**
- C. Telnet sử dụng mã hóa, còn SSH thì không
- D. SSH chỉ hoạt động trên Linux, còn Telnet hoạt động trên cả Windows và Linux.

> **Đáp án đúng:** **B.** SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc.

### Câu 14

Dịch vụ cho phép chuyển đổi tên và địa chỉ trong mạng Internet là:

- A. WINS
- B. NIS
- C. Không có đáp án nào đúng
- **D. DNS**

> **Đáp án đúng:** **D.** DNS
> *Căn cứ:* Khớp lựa chọn D trong ảnh gốc; DNS (Domain Name System) phân giải giữa tên miền và địa chỉ IP trên Internet.

### Câu 15

Tài khoản tạo sẵn nào cho toàn quyền truy nhập vào hệ thống:

- A. Local User
- B. Local Service
- **C. Local System**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Local System
> *Căn cứ:* Khớp lựa chọn C trong ảnh gốc; `LocalSystem` (`NT AUTHORITY\SYSTEM`) là tài khoản dịch vụ có đặc quyền cao nhất trên máy Windows cục bộ.

### Câu 16

File cấu hình SquirrelMail là:

- **A. `/etc/squirrelmail/config.php`**
- B. `/var/www/squirrelmail/config.php`
- C. `/usr/share/squirrelmail/config/config.php`
- D. `/home/squirrelmail/config.php`

> **Đáp án đúng:** **A.** `/etc/squirrelmail/config.php`
> *Căn cứ:* Trên Ubuntu/Debian, tệp cấu hình chính của SquirrelMail nằm tại `/etc/squirrelmail/config.php` (ảnh gốc tích chọn C `/usr/share/squirrelmail/config/config.php`, thực tế đây là đường dẫn liên kết tượng trưng trỏ về `/etc/squirrelmail/config.php`).

### Câu 17

Dịch vụ DNS (BIND) trên Linux sử dụng file nào để lưu trữ thông tin chính của các zone?

- A. `/etc/bind/named.conf`
- **B. `/etc/bind/named.conf.local`**
- C. `/etc/bind/db.local`
- D. `/etc/bind/named.conf.options`

> **Đáp án đúng:** **B.** `/etc/bind/named.conf.local`
> *Căn cứ:* Trong gói `bind9` trên Ubuntu/Debian, `/etc/bind/named.conf` chỉ đóng vai trò tệp đầu vào gọi các tệp con (`include`), còn phần khai báo các zone cục bộ được đặt trong `/etc/bind/named.conf.local` (ảnh gốc tích chọn A `/etc/bind/named.conf`).

### Câu 18

Lệnh nào thay đổi chủ sở hữu của file `int1487.txt` thành `cuongnh` và nhóm sở hữu là `d22at` ?

- A. `chown d22at cuongnh int1487.txt`
- B. `chown cuongnh d22at int1487.txt`
- C. `chown d22at:cuongnh int1487.txt`
- **D. `chown cuongnh:d22at int1487.txt`**

> **Đáp án đúng:** **D.** `chown cuongnh:d22at int1487.txt`
> *Căn cứ:* Cú pháp chuẩn của lệnh `chown` là `chown <user>:<group> <file>`, do đó chủ sở hữu đứng trước dấu `:` và nhóm sở hữu đứng sau (ảnh gốc tích chọn nhầm C `chown d22at:cuongnh int1487.txt` bị đảo ngược user và group).

### Câu 19

Chức năng chính của PAM (Pluggable Authentication Modules) trong hệ điều hành Linux là:

- A. Quản lý các chương chính và dịch vụ đang chạy
- B. Giám sát, quản lý hệ thống mạng và băng thông
- **C. Quản lý linh hoạt các chính sách xác thực người dùng**
- D. Giám sát và quản lý tài nguyên hệ thống

> **Đáp án đúng:** **C.** Quản lý linh hoạt các chính sách xác thực người dùng
> *Căn cứ:* Khớp lựa chọn C trong ảnh gốc; PAM tách rời cơ chế xác thực khỏi ứng dụng, giúp cấu hình linh hoạt chính sách đăng nhập trong `/etc/pam.d/`.

### Câu 20

Trong Active Directory, các máy tính trong cùng một mạng con IP được kết nối với nhau được gọi là:

- A. Workgroup
- **B. Sites**
- C. Domain
- D. Forests

> **Đáp án đúng:** **B.** Sites
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; Active Directory Sites ánh xạ cấu trúc vật lý của các mạng con (subnets) được kết nối tốc độ cao.

### Câu 21

Cấu hình RAM tối thiểu cho Windows server 2008

- A. 4GB
- B. 2GB
- C. 1GB
- **D. 512MB**

> **Đáp án đúng:** **D.** 512MB
> *Căn cứ:* Khớp lựa chọn D trong ảnh gốc; theo tài liệu yêu cầu phần cứng tối thiểu của Microsoft cho Windows Server 2008, RAM tối thiểu là 512 MB.

### Câu 22

Trong Windows chương trình cho phép theo dõi tình trạng sử dụng tài nguyên của các chương trình và người dùng

- A. `taskmanager.exe`
- B. `ps.exe`
- **C. `taskmgr.exe`**
- D. `tasklist.exe`

> **Đáp án đúng:** **C.** `taskmgr.exe`
> *Căn cứ:* Khớp lựa chọn C trong ảnh gốc; tệp thực thi của Windows Task Manager là `taskmgr.exe`.

### Câu 23

Lệnh `"sudo"` trong hệ điều hành Linux được sử dụng để làm gì?

- **A. Chạy một lệnh với quyền root.**
- B. Thay đổi mật khẩu của người dùng.
- C. Chuyển đổi sang tài khoản root.
- D. Tạo tài khoản người dùng mới.

> **Đáp án đúng:** **A.** Chạy một lệnh với quyền root.
> *Căn cứ:* Khớp lựa chọn A trong ảnh gốc; `sudo` (superuser do) cho phép người dùng được cấp quyền thực thi lệnh dưới quyền quản trị (`root`).

### Câu 24

Lệnh nào sau đây dùng để tạo một người dùng mới trong HĐH Linux, sử dụng lệnh:

- A. `sudo usermod`
- B. `sudo newuser`
- **C. `sudo useradd`**
- D. `sudo usernew`

> **Đáp án đúng:** **C.** `sudo useradd`
> *Căn cứ:* Khớp lựa chọn C trong ảnh gốc; `useradd` (cùng `adduser`) là lệnh chuẩn để tạo tài khoản người dùng mới trên Linux.

### Câu 25

Chọn 1 đáp án đúng về BitLocker:

- A. Sử dụng thuật toán nhị phân để mã hóa dữ liệu
- B. Tạo các bản sao lưu dữ liệu để đảm bảo thuộc tính toàn vẹn của thông tin.
- C. Tăng tốc độ đọc/ghi dữ liệu trên toàn bộ ổ cứng
- **D. Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin**

> **Đáp án đúng:** **D.** Mã hóa toàn bộ ổ cứng đảm bảo thuộc tính bí mật của thông tin
> *Căn cứ:* Khớp lựa chọn D trong ảnh gốc; BitLocker là tính năng mã hóa toàn bộ phân vùng/ổ đĩa (Full Disk Encryption) trên Windows.

### Câu 26

Để đảm bảo hiệu năng hoạt động, giao diện đồ họa người dùng của HĐH Linux được cài đặt vào:

- A. Nhân (kernel)
- **B. Ứng dụng người dùng (application programs)**
- C. Phần cứng (hard ware)
- D. Vỏ (shell)

> **Đáp án đúng:** **B.** Ứng dụng người dùng (application programs)
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; hệ thống đồ họa (X11, Wayland, môi trường desktop) chạy ở không gian người dùng (user space) thay vì nhúng vào nhân Linux.

### Câu 27

Các địa chỉ đã được cấp phát qua DHCP (dùng `isc-dhcp-server`) được lưu trong file:

- A. `/etc/dhcpd/dhcpd.leases`
- **B. `/var/lib/dhcp/dhcpd.leases`**
- C. `/var/lib/dhcpd.leases`
- D. `/var/log/dhcpd.leases`

> **Đáp án đúng:** **B.** `/var/lib/dhcp/dhcpd.leases`
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; `isc-dhcp-server` lưu danh sách địa chỉ IP đã cấp (leases) trong `/var/lib/dhcp/dhcpd.leases`.

### Câu 28

Tường lửa không thể chống lại...

- A. Tấn công từ mạng Internet
- B. Tấn công giả mạo địa chỉ
- **C. Các hiểm họa từ bên trong**
- D. Các hiểm họa từ bên ngoài

> **Đáp án đúng:** **C.** Các hiểm họa từ bên trong
> *Căn cứ:* Khớp lựa chọn C trong ảnh gốc; tường lửa mạng chủ yếu kiểm soát lưu lượng đi qua ranh giới mạng, không ngăn chặn được các mối đe dọa nội bộ (insider threats).

### Câu 29

Lệnh nào được sử dụng để khởi động lại dịch vụ DNS (BIND) trên hệ điều hành Linux?

- A. Các đáp án đều đúng
- B. `sudo systemctl restart named`
- C. `sudo systemctl start bind9`
- **D. `sudo service bind9 restart`**

> **Đáp án đúng:** **D.** `sudo service bind9 restart`
> *Căn cứ:* Trên Ubuntu/Debian, dịch vụ DNS tên là `bind9` và `sudo service bind9 restart` dùng để khởi động lại; phương án C dùng `start` (khởi động, không phải khởi động lại) nên A sai (ảnh gốc tích chọn A).

### Câu 30

Người quản trị HĐH Windows không phải gán các tham số IRQ, DMA, địa chỉ cổng và địa chỉ ô nhớ cho thiết bị là nhờ:

- A. Device Manager
- **B. Plug and Play**
- C. Sever Manager
- D. Computer Manager

> **Đáp án đúng:** **B.** Plug and Play
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; cơ chế Plug and Play (PnP) tự động phát hiện phần cứng và cấp phát tài nguyên IRQ, DMA, I/O port.

### Câu 31

Giới hạn kích thước ổ cứng 32GB của FAT32 trong môi trường Windows là do?

- A. Cả hai đáp án trên
- **B. Công cụ format của Windows**
- C. Thiết kế của FAT32

> **Đáp án đúng:** **B.** Công cụ format của Windows
> *Căn cứ:* Về mặt thiết kế, FAT32 hỗ trợ phân vùng tối đa lên tới 2 TB (với sector 512 byte); giới hạn 32 GB là do công cụ format tích hợp sẵn của Windows áp đặt (ảnh gốc tích chọn A).

### Câu 32

Để khởi động lại HĐH Linux, sử dụng lệnh:

- A. `sudo init 1`
- **B. `sudo init 6`**
- C. `sudo init 4`
- D. `sudo init 0`

> **Đáp án đúng:** **B.** `sudo init 6`
> *Căn cứ:* Khớp lựa chọn B trong ảnh gốc; runlevel `6` trong SysVinit dùng để khởi động lại hệ thống (`reboot`).

### Câu 33

Hệ điều hành Windows, hàm băm NTLM sử dụng thuật toán nào để mã hóa (băm) mật khẩu người dùng trước khi lưu trữ?

- A. SHA-256
- B. Bcrypt
- C. SHA-1
- **D. MD4**

> **Đáp án đúng:** **D.** MD4
> *Căn cứ:* Khớp lựa chọn D trong ảnh gốc; cơ chế băm mật khẩu NT/NTLM trên Windows sử dụng thuật toán MD4 trên chuỗi mật khẩu mã hóa UTF-16LE.
