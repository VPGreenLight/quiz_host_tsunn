# Chương 7: Quản trị các máy chủ dịch vụ của Linux/Unix Server (59 câu)

## Chương 7: Quản trị các máy chủ dịch vụ của Linux/Unix Server

### Câu 1

Để xem thông tin về trạng thái các thư mục đang được share, ta dùng lệnh?

- A. smbclient -L
- B. smbstatus -d
- C. smbclient --list
- **D. Cả A và C đều đúng**

> **Đáp án đúng:** **D.** Cả A và C đều đúng
> *Căn cứ:* Trong Samba, tùy chọn `-L` và `--list` của lệnh `smbclient` là tương đương nhau, cùng dùng để liệt kê danh sách các thư mục đang được chia sẻ trên máy chủ (còn `smbstatus` dùng để xem trạng thái kết nối và tùy chọn `-d` là mức gỡ lỗi).

### Câu 2

Trong HĐH Linux, để người dùng có thể nhận và gửi mail, Anh/Chị phải cấu hình những dịch vụ nào?

- A. SMTP.
- B. POP3/IMAP.
- C. Kmail.
- **D. Câu A, B**

> **Đáp án đúng:** **D.** Câu A, B
> *Căn cứ:* Hệ thống thư điện tử dùng giao thức `SMTP` (gửi/chuyển tiếp thư) kết hợp với `POP3` hoặc `IMAP` (nhận/đọc thư về máy khách); còn `KMail` chỉ là phần mềm ứng dụng đọc thư (MUA).

### Câu 3

Chương trình nào dùng để kiểm tra cấu hình dịch vụ DNS?

- A. dnscheck
- B. BIND
- **C. nslookup**
- D. resolve

> **Đáp án đúng:** **C.** nslookup
> *Căn cứ:* `nslookup` là công cụ dòng lệnh tiêu chuẩn dùng để truy vấn DNS và kiểm tra hoạt động/cấu hình phân giải tên miền của máy chủ DNS (còn `BIND` là phần mềm máy chủ DNS).

### Câu 4

Điểm khác biệt lớn nhất giữa giao thức Telnet và giao thức SSH là:

- A. Telnet sử dụng mã hóa, còn SSH thì không
- **B. SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không**
- C. Telnet truyền dữ liệu dưới dạng ciphertext, còn SSH truyền dưới dạng plaintext
- D. SSH chỉ hoạt động trên Linux, còn Telnet hoạt động trên cả Windows và Linux

> **Đáp án đúng:** **B.** SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không
> *Căn cứ:* `SSH` mã hóa toàn bộ dữ liệu truyền qua mạng (bao gồm thông tin đăng nhập và phiên làm việc), trong khi `Telnet` truyền dữ liệu ở dạng văn bản thuần (`plaintext`) không mã hóa (tương tự Câu 34 & Câu 47).

### Câu 5

File cấu hình của dịch vụ Apache2 trong hệ điều hành Linux được lưu tại:

- A. /usr/local/apache2/conf/httpd.conf
- **B. /etc/apache2/apache2.conf**
- C. /var/www/html/index.html
- D. /etc/httpd/httpd.conf

> **Đáp án đúng:** **B.** /etc/apache2/apache2.conf
> *Căn cứ:* Trên các bản phân phối Linux họ Debian/Ubuntu, tệp cấu hình chính của dịch vụ `apache2` nằm tại `/etc/apache2/apache2.conf` (tương tự Câu 12; trên RHEL/CentOS là `/etc/httpd/conf/httpd.conf`).

### Câu 6

Tùy chọn nào để cấu hình cho phép user cục bộ truy cập VSFTP Server trên Linux?

- **A. Local_enable=YES**
- B. anon_local=yes
- C. enable_local=YES
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** Local_enable=YES
> *Căn cứ:* Trong tệp cấu hình `vsftpd.conf` của `vsftpd`, chỉ thị `local_enable=YES` (đề gốc viết hoa chữ cái đầu `Local_enable=YES`) cho phép các tài khoản người dùng cục bộ trên hệ thống đăng nhập vào FTP server.

### Câu 7

Các địa chỉ đã được cấp phát qua DHCP (dùng isc-dhcp-server) được lưu trong file

- A. /etc/dhcpd/dhcpd.leases
- **B. /var/lib/dhcpd.leases**
- C. /var/log/dhcpd.leases

> **Đáp án đúng:** **B.** /var/lib/dhcpd.leases
> *Căn cứ:* Trong bộ 3 phương án của câu này, đáp án được chọn là `/var/lib/dhcpd.leases` (dạng rút gọn trong đề thi); thực tế trên RHEL/CentOS tệp này nằm tại `/var/lib/dhcpd/dhcpd.leases`, còn trên Debian/Ubuntu (`isc-dhcp-server`) chuẩn xác nhất là `/var/lib/dhcp/dhcpd.leases` (xem Câu 8 & Câu 29).

### Câu 8

Các địa chỉ đã được cấp phát qua DHCP (dùng isc-dhcp-server) được lưu trong file:

- A. /var/lib/dhcpd.leases
- **B. /var/lib/dhcp/dhcpd.leases**
- C. /var/log/dhcpd.leases
- D. /etc/dhcpd/dhcpd.leases

> **Đáp án đúng:** **B.** /var/lib/dhcp/dhcpd.leases
> *Căn cứ:* Dịch vụ `isc-dhcp-server` trên Debian/Ubuntu lưu danh sách các địa chỉ IP đã cấp phát (lease) vào tệp `/var/lib/dhcp/dhcpd.leases` (tương tự Câu 29).

### Câu 9

Trong cửa sổ quản lý DHCP của Windows Server mục cho biết thông tin cấp phát địa chỉ IP cho các máy là:

- **A. Address Lease**
- B. Address Pool
- C. Sites
- D. Address Reservations

> **Đáp án đúng:** **A.** Address Lease
> *Căn cứ:* Trong bảng điều khiển DHCP của Windows Server, mục `Address Leases` (`Address Lease`) hiển thị các địa chỉ IP đang được cấp phát cho máy khách cùng thời hạn thuê; `Address Pool` là dải địa chỉ cấp phát và `Address Reservations` là phần dành riêng cố định theo MAC.

### Câu 10

Giao thức cho phép người dùng lấy thư điện tử về máy tính cá nhân để đọc

- **A. POP3**
- B. MAP
- C. MAP3
- D. MAPS

> **Đáp án đúng:** **A.** POP3
> *Căn cứ:* `POP3` (Post Office Protocol version 3) là giao thức chuẩn dùng để tải thư điện tử từ máy chủ thư về máy tính cá nhân (tương tự Câu 43); các tên `MAP`, `MAP3`, `MAPS` đều không phải giao thức nhận thư chuẩn.

### Câu 11

Dịch vụ thư người dùng MUA-Mail User Agent cho phép người dùng kết nối với người dùng thư điện tử khác

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. MUA (như Thunderbird, Outlook) chỉ kết nối tới máy chủ thư (MTA/MDA qua SMTP/POP3/IMAP) để gửi/nhận thư, không kết nối trực tiếp ngang hàng tới người dùng khác `[Đề gốc chọn A. Đúng]`.

### Câu 12

File cấu hình của dịch vụ Apache2 trong hệ điều hành Linux được lưu tại:

- A. `/var/www/html/index.html`
- B. `/usr/local/apache2/conf/httpd.conf`
- **C. `/etc/apache2/apache2.conf`**
- D. `/etc/httpd/httpd.conf`

> **Đáp án đúng:** **C.** `/etc/apache2/apache2.conf`
> *Căn cứ:* Trên các bản phân phối Linux họ Debian/Ubuntu, tệp cấu hình chính của dịch vụ `apache2` nằm tại `/etc/apache2/apache2.conf`.

### Câu 13

Dịch vụ SSH trong Linux là gì ?

- A. Secure Socket Shell
- **B. Secure Shell**
- C. Samba Shell
- D. Không là dịch vụ gì cả

> **Đáp án đúng:** **B.** Secure Shell
> *Căn cứ:* `SSH` là viết tắt của `Secure Shell`, giao thức mạng mã hóa cho phép đăng nhập và điều khiển máy chủ từ xa an toàn.

### Câu 14

File cấu hình của Webserver Apache (dùng apache2) được lưu trong file:

- A. /etc/apache.conf
- B. /etc/apache2/apache.conf
- C. /ect/apache2/httpd.conf
- **D. Không có đáp án nào đúng**

> **Đáp án đúng:** **D.** Không có đáp án nào đúng
> *Căn cứ:* Tệp cấu hình chính của `apache2` trên Debian/Ubuntu là `/etc/apache2/apache2.conf` (phương án B thiếu số `2` thành `apache.conf`, phương án C sai chính tả `/ect/...`), nên không có đáp án nào trong A, B, C đúng.

### Câu 15

File cấu hình SquirrelMail là:

- A. /var/www/squirrelmail/config.php
- **B. /etc/squirrelmail/config.php**
- C. /home/squirrelmail/config.php
- D. /usr/share/squirrelmail/config/config.php

> **Đáp án đúng:** **B.** /etc/squirrelmail/config.php
> *Căn cứ:* trên Linux (Debian/Ubuntu), tệp cấu hình chính của SquirrelMail nằm tại `/etc/squirrelmail/config.php` (đồng bộ với Câu 21; đường dẫn ở D chỉ là liên kết mềm trỏ về tệp này) `[Đề gốc chọn D. /usr/share/squirrelmail/config/config.php]`.

### Câu 16

Câu lệnh nào được sử dụng để kiểm tra tính hợp lệ của file cấu hình DNS (BIND) trên hệ điều hành Linux ?

- **A. Named-checkconf**
- B. Systemctl status bind9
- C. Named-checkzone
- D. Dig

> **Đáp án đúng:** **A.** Named-checkconf
> *Căn cứ:* Lệnh `named-checkconf` (trong đề viết hoa chữ đầu `Named-checkconf`) dùng để kiểm tra cú pháp tệp cấu hình chính `named.conf` của BIND; còn `named-checkzone` dùng để kiểm tra tệp dữ liệu từng zone.

### Câu 17

Bản ghi NS (Name Server) cho biết tên của máy chủ tên miền

- **A. Đúng**
- B. Sai

> **Đáp án đúng:** **A.** Đúng
> *Căn cứ:* Bản ghi `NS` (Name Server) trong DNS chỉ định tên miền của các máy chủ DNS có thẩm quyền (authoritative name servers) quản lý cho một vùng (zone).

### Câu 18

Một khách hàng cần một máy chủ Linux để hoạt động như một máy chủ Microsoft Windows NT. Điều gì sau đây phải được cài đặt cho máy chủ này?

- A. Mạng, hệ thống tập daemon.
- B. File transfer protocol daemon.
- **C. Server của khối tin daemon.**
- D. Syslog daemon.

> **Đáp án đúng:** **C.** Server của khối tin daemon.
> *Căn cứ:* Dịch vụ giúp máy chủ Linux chia sẻ tệp/máy in và hoạt động tương thích với hệ thống Windows (SMB/CIFS - Server Message Block, trong đề dịch là "Server của khối tin daemon") chính là `Samba` (`smbd`).

### Câu 19

Dịch vụ DNS (BIND) trên Linux sử dụng file nào để lưu trữ thông tin chính xác của các zone?

- A. /etc/bind/named.conf
- B. /etc/bind/db.local
- C. /etc/bind/named.conf.options
- **D. /etc/bind/named.conf.local**

> **Đáp án đúng:** **D.** /etc/bind/named.conf.local
> *Căn cứ:* trong BIND9 trên Debian/Ubuntu, `/etc/bind/named.conf.local` là nơi khai báo cấu hình các zone cục bộ, còn `/etc/bind/named.conf` chủ yếu chỉ chứa các chỉ thị `include` (đồng bộ với Câu 41) `[Đề gốc chọn A. /etc/bind/named.conf]`.

### Câu 20

Tập tin nào chứa khai báo địa chỉ máy chủ DNS?

- A. /etc/named
- **B. /etc/resolv.conf**
- C. /etc/sysconfig/resolv.conf
- D. /etc/sysconfig/network

> **Đáp án đúng:** **B.** /etc/resolv.conf
> *Căn cứ:* Trên hệ thống Linux/Unix, tệp `/etc/resolv.conf` lưu khai báo các máy chủ DNS phân giải tên miền thông qua chỉ thị `nameserver`.

### Câu 21

File cấu hình SquirrelMail là:

- **A. `/etc/squirrelmail/config.php`**
- B. `/var/www/squirrelmail/config.php`
- C. `/usr/share/squirrelmail/config/config.php`
- D. `/home/squirrelmail/config.php`

> **Đáp án đúng:** **A.** `/etc/squirrelmail/config.php`
> *Căn cứ:* Trên Linux (Debian/Ubuntu và RHEL/CentOS), tệp cấu hình chính của SquirrelMail được lưu tại `/etc/squirrelmail/config.php` (tệp `/usr/share/squirrelmail/config/config.php` thường là liên kết mềm trỏ tới tệp này).

### Câu 22

Trên Linux, tập tin ... là tập tin cấu hình của dịch vụ SAMBA.

- A. /etc/samba/samba.conf
- **B. /etc/samba/smb.conf**
- C. /etc/smb/samba.conf
- D. /etc/smb/smb.conf

> **Đáp án đúng:** **B.** /etc/samba/smb.conf
> *Căn cứ:* Tệp cấu hình chính của dịch vụ Samba trên Linux được lưu tại `/etc/samba/smb.conf`.

### Câu 23

Trong dịch vụ httpd (Apache), để xây dựng “máy Web ảo”, ta cần chỉ khối dẫn nào?

- A. Directory
- B. VirtualMachine
- **C. VirtualHost**
- D. Tất cả đều sai

> **Đáp án đúng:** **C.** VirtualHost
> *Căn cứ:* Trong Apache HTTP Server, khối chỉ thị `<VirtualHost>` (trong câu hỏi viết dạng `VirtualHost`) được dùng để cấu hình nhiều trang web ảo trên cùng một máy chủ.

### Câu 24

Apache hỗ trợ cấu hình VirtualHost để tạo Webhosting dựa vào những thông số nào?

- A. Địa chỉ IP
- B. Hostname
- C. Địa chỉ vật lý
- **D. Câu a, b**

> **Đáp án đúng:** **D.** Câu a, b
> *Căn cứ:* Apache hỗ trợ hai kiểu cấu hình `VirtualHost` là IP-based (dựa vào địa chỉ IP) và Name-based (dựa vào tên miền/hostname), không dựa vào địa chỉ vật lý (MAC).

### Câu 25

Cú pháp của lệnh ifconfig nào sau đây giúp Anh/Chị thay đổi địa chỉ IP của máy chủ Linux?

- **A. ifconfig eth0 10.10.10.10 netmask 255.0.0.0**
- B. ifconfig eth0 10.10.10.10 255.0.0.0
- C. ifconfig 10.10.10.10 netmask 255.0.0.0
- D. ifconfig 10.10.10.10 255.0.0.0

> **Đáp án đúng:** **A.** ifconfig eth0 10.10.10.10 netmask 255.0.0.0
> *Căn cứ:* Cú pháp chuẩn của lệnh `ifconfig` để gán địa chỉ IP và mặt nạ mạng cho giao diện mạng `eth0` là `ifconfig <interface> <ip> netmask <subnet_mask>`.

### Câu 26

Khi khởi động dịch vụ DNS, để xem thông tin cấu hình có bị lỗi hay không Anh/Chị dùng lệnh gì?

- A. tail /var/messages
- **B. tail /var/log/messages**
- C. tail /var/log/named/messages
- D. tail /var/log/error.log

> **Đáp án đúng:** **B.** tail /var/log/messages
> *Căn cứ:* Trên các hệ thống Linux truyền thống (như RHEL/CentOS dùng syslog), thông điệp nhật ký hệ thống và dịch vụ `named` (BIND) khi khởi động được ghi vào `/var/log/messages` (trên Debian/Ubuntu thường là `/var/log/syslog`), có thể theo dõi cuối tệp bằng lệnh `tail /var/log/messages`.

### Câu 27

Trong Linux, DNS server được phân ra bao nhiêu loại.

- A. 1
- **B. 2**
- C. 3
- D. 4

> **Đáp án đúng:** **B.** 2
> *Căn cứ:* Theo giáo trình quản trị mạng Linux phổ biến, máy chủ DNS thường được phân thành 2 nhóm/vai trò chính: máy chủ chính (Primary/Master) và máy chủ phụ (Secondary/Slave) (hoặc xét theo phân giải xuôi/ngược, có thẩm quyền/caching).

### Câu 28

Sử dụng dịch vụ cấp phát địa chỉ IP của máy chủ DHCP thì không thể gán địa chỉ IP tĩnh cho các máy tính trong mạng.

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Máy chủ DHCP hoàn toàn có thể cấp cố định một địa chỉ IP xác định cho từng máy khách theo địa chỉ MAC (gọi là DHCP Reservation / `host ... { hardware ethernet ...; fixed-address ...; }`).

### Câu 29

Các địa chỉ đã được cấp phát qua DHCP (dùng `isc-dhcp-server`) được lưu trong file:

- A. `/etc/dhcpd/dhcpd.leases`
- **B. `/var/lib/dhcp/dhcpd.leases`**
- C. `/var/lib/dhcpd.leases`
- D. `/var/log/dhcpd.leases`

> **Đáp án đúng:** **B.** `/var/lib/dhcp/dhcpd.leases`
> *Căn cứ:* Dịch vụ `isc-dhcp-server` trên Linux (Debian/Ubuntu) lưu cơ sở dữ liệu các địa chỉ IP đã cấp phát tại `/var/lib/dhcp/dhcpd.leases`.

### Câu 30

Trong Linux máy chủ Web Apache luôn sử dụng tài khoản có quyền cao nhất (root) để hoạt động bình thường

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Tiến trình chính của Apache chỉ dùng quyền `root` lúc khởi động để mở cổng đặc quyền (như cổng 80/443), sau đó chuyển sang chạy các tiến trình con bằng tài khoản không có đặc quyền như `www-data` (Debian/Ubuntu) hoặc `apache` (RHEL/CentOS) để đảm bảo an toàn.

### Câu 31

Khi dịch vụ DNS được cài đặt trên Linux, file cấu hình được lưu tại:

- **A. /etc/bind/named.conf**
- B. /etc/resolv.conf
- C. /etc/named.conf
- D. /var/named/db.local

> **Đáp án đúng:** **A.** /etc/bind/named.conf
> *Căn cứ:* Trên các bản phân phối họ Debian/Ubuntu (giáo trình chuẩn dùng `bind9`), tệp cấu hình chính của dịch vụ DNS (BIND) nằm tại `/etc/bind/named.conf` (còn `/etc/named.conf` là đường dẫn trên RHEL/CentOS).

### Câu 32

Để chạy được các trang web động, cần cài đặt máy chủ Web Apache với các mô-đun

- **A. mod_cgi**
- B. mod_ftp
- C. mod_web
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** mod_cgi
> *Căn cứ:* Mô-đun `mod_cgi` (Common Gateway Interface) cho phép máy chủ Web Apache thực thi các tập lệnh/chương trình phía máy chủ (Perl, Python, shell script...) để tạo nội dung trang web động.

### Câu 33

Trong hệ thống Linux, Anh/Chị có thể dùng tiện ích ... để thực hiện cơ chế kết nối máy tính từ xa an toàn và hiệu quả nhất.

- A. telnet
- **B. ssh**
- C. teminal
- D. smb

> **Đáp án đúng:** **B.** ssh
> *Căn cứ:* `ssh` (Secure Shell) sử dụng mã hóa đường truyền và xác thực mạnh, là tiện ích chuẩn và an toàn để kết nối, điều khiển máy tính từ xa trên Linux (trái với `telnet` truyền bản rõ).

### Câu 34

Điểm khác biệt lớn nhất giữa giao thức Telnet và giao thức SSH là:

- A. Telnet truyền dữ liệu dưới dạng ciphertext, còn SSH truyền dưới dạng plaintext
- **B. SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không**
- C. Telnet sử dụng mã hóa, còn SSH thì không
- D. SSH chỉ hoạt động trên Linux, còn Telnet hoạt động trên cả Windows và Linux.

> **Đáp án đúng:** **B.** SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không
> *Căn cứ:* SSH mã hóa dữ liệu truyền qua mạng để đảm bảo bảo mật, còn Telnet truyền dữ liệu dạng bản rõ (plaintext) không mã hóa.

### Câu 35

Lệnh ... để kiểm tra lỗi về cú pháp trong tập tin cấu hình smb.conf của dịch vụ SAMBA

- A. test
- B. smbstatus
- **C. testparm**
- D. status

> **Đáp án đúng:** **C.** testparm
> *Căn cứ:* `testparm` là công cụ kiểm tra cú pháp tệp cấu hình `/etc/samba/smb.conf`, còn `smbstatus` chỉ liệt kê trạng thái các kết nối Samba đang hoạt động `[Đề gốc chọn B. smbstatus]`.

### Câu 36

Dịch vụ truyền file FTP không cung cấp cơ chế bảo vệ dữ liệu của người dùng khỏi các truy nhập trái phép

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. FTP có cơ chế xác thực tài khoản (username/password) và kiểm soát quyền truy cập thư mục để ngăn truy nhập trái phép; điểm hạn chế của FTP chuẩn chỉ là không mã hóa đường truyền `[Đề gốc chọn A. Đúng]`.

### Câu 37

Tập tin nhật ký (log) cho biết toàn bộ các lỗi và mức độ cảnh báo mà dịch vụ Web Apache gặp phải khi xử lý các yêu cầu truy nhập là

- A. access.log
- B. apache.log
- **C. error.log**
- D. web.log

> **Đáp án đúng:** **C.** error.log
> *Căn cứ:* Trong Apache, tệp `error.log` ghi nhận toàn bộ thông báo lỗi và cảnh báo khi máy chủ xử lý yêu cầu, còn `access.log` ghi lại lịch sử các lượt truy cập.

### Câu 38

Lệnh nào được sử dụng để khởi động lại dịch vụ DNS (BIND) trên hệ điều hành Linux ?

- **A. Sudo service bind9 restart**
- B. Sudo systemctl start bind9
- C. Sudo systemctl restart named
- D. Các đáp án đều đúng

> **Đáp án đúng:** **A.** Sudo service bind9 restart
> *Căn cứ:* trên Debian/Ubuntu dùng `sudo service bind9 restart` để khởi động lại dịch vụ BIND9; phương án B dùng `start` (chỉ bật dịch vụ chứ không khởi động lại) nên D sai (đồng bộ với Câu 51) `[Đề gốc chọn D. Các đáp án đều đúng]`.

### Câu 39

File cấu hình chính của máy chủ Web Apache là

- A. /etc/apache.conf
- B. /etc/apache2/httpd.conf
- C. /etc/apache2/apache.conf
- **D. Không lựa chọn nào đúng**

> **Đáp án đúng:** **D.** Không lựa chọn nào đúng
> *Căn cứ:* tệp cấu hình chính của Apache2 trên Debian/Ubuntu là `/etc/apache2/apache2.conf` (trên RHEL/CentOS là `/etc/httpd/conf/httpd.conf`); phương án C bị thiếu số `2` ở tên tệp nên cả A, B, C đều sai (đồng bộ với Câu 14) `[Đề gốc chọn C. /etc/apache2/apache.conf]`.

### Câu 40

Người quản trị xác định dịch vụ chuyển thư dùng SMTP có hoạt động trên máy chủ mailServer bằng cách dùng câu lệnh

- A. ping mailServer
- B. telnet smtp.mailServer
- **C. telnet mailServer 25**
- D. ping mailServer 25

> **Đáp án đúng:** **C.** telnet mailServer 25
> *Căn cứ:* Giao thức SMTP mặc định lắng nghe trên cổng TCP `25`; lệnh `telnet mailServer 25` dùng để kiểm tra kết nối TCP tới cổng `25` của máy chủ `mailServer`.

### Câu 41

Dịch vụ DNS (BIND) trên Linux sử dụng file nào để lưu trữ thông tin chính của các zone?

- A. `/etc/bind/named.conf`
- **B. `/etc/bind/named.conf.local`**
- C. `/etc/bind/db.local`
- D. `/etc/bind/named.conf.options`

> **Đáp án đúng:** **B.** `/etc/bind/named.conf.local`
> *Căn cứ:* Trong BIND9 trên Linux (Debian/Ubuntu), `/etc/bind/named.conf.local` là tệp khai báo cấu hình các zone (forward zone, reverse zone), còn `/etc/bind/named.conf` chủ yếu chỉ chứa các chỉ thị `include`.

### Câu 42

Trong tập tin “httpd.conf” khai báo nào dưới đây là sai:

- **A. Alias /image/ /ftp/pub**
- B. DocumentRoot /var/www/html
- C. ServerRoot /etc/httpd
- D. DirectoryIndex index.cgi

> **Đáp án đúng:** **A.** Alias /image/ /ftp/pub
> *Căn cứ:* Trong Apache, nếu đường dẫn URL của Alias có dấu / ở cuối thì đường dẫn thư mục cũng phải có dấu / (Alias /image/ /ftp/pub/). Khai báo A thiếu dấu / nên sai. DocumentRoot, ServerRoot và DirectoryIndex index.cgi đều là khai báo hợp lệ.

### Câu 43

Giao thức cho phép người dùng tải thư điện tử về máy tính cá nhân để đọc là:

- **A. POP3**
- B. IMAP
- C. MAPS
- D. MAP3

> **Đáp án đúng:** **A.** POP3
> *Căn cứ:* `POP3` là giao thức được thiết kế để tải thư từ máy chủ về lưu trữ và đọc trên máy tính cá nhân (tương tự Câu 10); còn `IMAP` chủ yếu đồng bộ và quản lý thư trực tiếp trên máy chủ.

### Câu 44

Để đảm bảo an toàn dữ liệu cho người dùng, dịch vụ telnet mã hóa dữ liệu đường truyền

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. `Telnet` truyền toàn bộ dữ liệu (kể cả tên đăng nhập và mật khẩu) dưới dạng bản rõ (`plaintext`) không mã hóa; dịch vụ mã hóa đường truyền thay thế cho Telnet là `SSH`.

### Câu 45

Trong vi, để vào mode edit insert ta phải dùng lệnh nào:

- A. Dùng phím F4
- **B. ESC-:i**
- C. ESC-:q
- D. ESC-:x

> **Đáp án đúng:** **B.** ESC-:i
> *Căn cứ:* Giữ phương án B theo đề gốc (`ESC-:i`); lưu ý về mặt kỹ thuật, trong trình soạn thảo `vi` cách chuyển về chế độ chèn (Insert mode) chuẩn là nhấn `ESC` để về Command mode rồi gõ phím `i` (không có dấu `:`; còn `:q` dùng để thoát và `:x` dùng để lưu rồi thoát).

### Câu 46

Người dùng SSH không cần cung cấp tên người dùng và mật khẩu vì

- **A. sử dụng mã khóa công khai**
- B. mã hóa dữ liệu đường truyền
- C. mã hóa mật khẩu người dùng
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** sử dụng mã khóa công khai
> *Căn cứ:* SSH hỗ trợ xác thực bằng cặp khóa công khai/bí mật (public-key authentication): máy khách dùng khóa bí mật để xác thực với khóa công khai lưu trên máy chủ (thay cho việc nhập mật khẩu thủ công; khi trùng tên tài khoản cục bộ hoặc đã cấu hình trong `~/.ssh/config` cũng không cần nhập tên người dùng).

### Câu 47

Điểm khác biệt lớn nhất giữa giao thức Telnet và giao thức SSH là:

- A. Cả hai giao thức đều sử dụng mã hóa, nhưng Telnet sử dụng thuật toán mã hóa yếu hơn SSH
- **B. SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không**
- C. SSH chỉ hoạt động được trên Linux, còn Telnet hoạt động trên cả Windows và Linux.
- D. Telnet sử dụng mã hóa, còn SSH thì không

> **Đáp án đúng:** **B.** SSH sử dụng mã hóa để truyền dữ liệu, còn Telnet thì không
> *Căn cứ:* SSH (Secure Shell) mã hóa toàn bộ phiên truyền dữ liệu (bao gồm mật khẩu và lệnh), trong khi Telnet truyền dữ liệu dưới dạng văn bản thuần (plaintext) không mã hóa.

### Câu 48

Dịch vụ SSH cung cấp kết nối cho các máy tính chạy hệ điều hành Unix/Linux mà không sử dụng được trên máy chạy Windows

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Giao thức SSH hoạt động đa nền tảng; máy tính Windows có thể dùng phần mềm SSH client (như PuTTY, OpenSSH tích hợp sẵn trên Windows 10/11) để kết nối, thậm chí cài đặt OpenSSH Server trên Windows.

### Câu 49

Dịch vụ truyền file FTP cung cấp giao diện đồ họa để người dùng dễ dàng truy nhập file

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Bản thân FTP (File Transfer Protocol) là giao thức truyền tệp ở tầng ứng dụng hoạt động qua dòng lệnh/phiên bản giao thức văn bản, không tự cung cấp giao diện đồ họa (GUI chỉ do các phần mềm client bên thứ ba như FileZilla, WinSCP tạo ra).

### Câu 50

Máy chủ tên miền sao lưu các truy vấn/kết quả ánh xạ giữa địa chỉ IP và tên miền là

- **A. Máy chủ đệm**
- B. Máy chủ phụ (thứ cấp)
- C. Máy chủ DNS
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Máy chủ đệm
> *Căn cứ:* Máy chủ DNS đệm (Caching-only DNS server) lưu tạm thời (cache) kết quả các truy vấn phân giải tên miền – địa chỉ IP đã thực hiện để trả lời nhanh cho các truy vấn lặp lại sau đó.

### Câu 51

Lệnh nào được sử dụng để khởi động lại dịch vụ DNS (BIND) trên hệ điều hành Linux?

- A. Các đáp án đều đúng
- B. `sudo systemctl restart named`
- C. `sudo systemctl start bind9`
- **D. `sudo service bind9 restart`**

> **Đáp án đúng:** **D.** `sudo service bind9 restart`
> *Căn cứ:* `sudo service bind9 restart` khởi động lại dịch vụ BIND9 trên Debian/Ubuntu (câu C chỉ là `start` chứ không phải khởi động lại nên A sai; trên RHEL/CentOS hoặc Ubuntu mới hơn còn có thể dùng `sudo systemctl restart named`).

### Câu 52

Câu lệnh nào sau đây cho phép người dùng sử dụng được thư mục chia sẻ sharedFolder của máy chủ FileServer qua dịch vụ NFS

- **A. sudo mount FileServer:/sharedFolder /home/networkedFolder**
- B. sudo nfsmount FileServer:/sharedFolder /home/networkedFolder
- C. sudo mountnfs FileServer:/sharedFolder /home/networkedFolder
- D. sudo nfs FileServer:/sharedFolder /home/networkedFolder

> **Đáp án đúng:** **A.** sudo mount FileServer:/sharedFolder /home/networkedFolder
> *Căn cứ:* Để gắn (mount) thư mục chia sẻ qua NFS trên Linux, ta sử dụng lệnh `mount` chuẩn với cú pháp `sudo mount <máy_chủ>:<thư_mục_chia_sẻ> <điểm_gắn_cục_bộ>`; các lệnh `nfsmount`, `mountnfs`, `nfs` đều không phải lệnh chuẩn.

### Câu 53

File cấu hình của dịch vụ DHCP trong hệ điều hành Linux được lưu tại:

- A. `/etc/dhcpd.conf`
- B. `/etc/dhcp/dhcp.conf`
- C. `/var/lib/dhcp/dhcpd.leases`
- **D. `/etc/dhcp/dhcpd.conf`**

> **Đáp án đúng:** **D.** `/etc/dhcp/dhcpd.conf`
> *Căn cứ:* Tệp cấu hình chính của dịch vụ DHCP (`isc-dhcp-server`) trên Linux được lưu tại `/etc/dhcp/dhcpd.conf` (còn `/var/lib/dhcp/dhcpd.leases` là tệp lưu danh sách địa chỉ IP đã cấp phát).

### Câu 54

Trong môi trường Linux, lệnh ... dùng để tạo swap directory cho Squid proxy

- A. Squid -a
- **B. Squid -z**
- C. Squid create
- D. Squid -l

> **Đáp án đúng:** **B.** Squid -z
> *Căn cứ:* Tùy chọn `-z` của lệnh `squid` (trong đề viết hoa chữ đầu `Squid -z`) dùng để khởi tạo các thư mục cache/swap (`cache_dir`) cho Squid proxy server trước khi chạy lần đầu.

### Câu 55

... là lệnh cho phép lưu trữ các luật (rules) trên Firewall vào file cấu hình /etc/sysconfig/iptables.

- **A. Iptables-save**
- B. service iptables save
- C. iptables save
- D. service save iptables

> **Đáp án đúng:** **A.** Iptables-save
> *Căn cứ:* Trong câu hỏi này chọn `iptables-save` (đề viết hoa `Iptables-save`), công cụ xuất các luật tường lửa hiện hành ra chuẩn đầu ra để chuyển hướng lưu vào `/etc/sysconfig/iptables` (trên RHEL/CentOS cũ cũng có thể dùng `service iptables save`, nhưng đề chuẩn chọn A).

### Câu 56

File cấu hình của dịch vụ DHCP trong hệ điều hành Linux được lưu tại:

- **A. /etc/dhcp/dhcpd.conf**
- B. /var/lib/dhcp/dhcpd.leases
- C. /etc/dhcp/dhcp.conf
- D. /etc/hdcpd.conf

> **Đáp án đúng:** **A.** /etc/dhcp/dhcpd.conf
> *Căn cứ:* Tệp cấu hình chính của dịch vụ DHCP (`isc-dhcp-server`) trên Linux nằm tại `/etc/dhcp/dhcpd.conf` (tương tự Câu 53; còn `/var/lib/dhcp/dhcpd.leases` là tệp lưu các địa chỉ IP đã cấp phát).

### Câu 57

Tập tin nào chứa những thông tin cấu hình chính cho BIND(DNS)?

- A. /etc.bind.conf
- **B. /etc/named.conf**
- C. /etc/dns.conf
- D. /var/named.conf

> **Đáp án đúng:** **B.** /etc/named.conf
> *Căn cứ:* Trên các hệ thống Linux họ Red Hat/CentOS (và cấu hình BIND tiêu chuẩn nói chung), tệp cấu hình chính của dịch vụ BIND là `/etc/named.conf` (trên Debian/Ubuntu là `/etc/bind/named.conf`).

### Câu 58

Người dùng sử dụng dịch vụ FTP từ địa chỉ mydomain.com bằng cách sử dụng câu lệnh

- **A. ftp mydomain.com**
- B. ftp open mydomain.com
- C. ftp mydomain.com 21
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** ftp mydomain.com
> *Căn cứ:* Lệnh kết nối FTP từ dòng lệnh sử dụng cú pháp chuẩn `ftp <tên_miền_hoặc_IP>` (mặc định dùng cổng `21`), tức `ftp mydomain.com` (còn `open` là lệnh con nhập sau khi đã vào giao diện tương tác của `ftp`).

### Câu 59

... là máy chủ Mail giữ vai trò trung gian để chuyển mail giữa các vị trí không kết nối trực tiếp được với nhau, nó phân giải địa chỉ người nhận để chuyển giữa các mail server hoặc chuyển đến mail gateway.

- A. Mailbox
- **B. Mail Host**
- C. Mail Client
- D. Mail POP

> **Đáp án đúng:** **B.** Mail Host
> *Căn cứ:* máy chủ đóng vai trò trung gian phân giải địa chỉ và chuyển tiếp thư giữa các mail server hoặc tới mail gateway là Mail Host / Mail Relay (MTA); còn POP (POP3) chỉ là giao thức tải thư về máy khách `[Đề gốc chọn D. Mail POP]`.
