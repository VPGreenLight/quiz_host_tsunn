# Trắc nghiệm Hệ điều hành Linux (50 câu)

> **Nguồn:** `Linux TN.pdf` (13 trang, 50 câu hỏi trắc nghiệm).
>
> **Ghi chú biên tập:** Đáp án đúng được tổng hợp theo phần tô vàng trong tài liệu gốc và đối chiếu kiểm tra kỹ thuật ở mục *Căn cứ* (có ghi chú riêng đối với một số câu mà đáp án tô vàng trong đề gốc khác với hành vi thực tế của lệnh Linux như Câu 21, 28, 38, 43, 47).

---

### Câu 1

Lệnh `whereis` là hữu ích trong việc tìm kiếm vị trí của một lệnh cũng như trang liên quan. Những bất lợi của việc sử dụng nó là gì?

- A. Bạn có thể cập nhật cơ sở dữ liệu `whereis` để giữ nó hiện tại.
- B. Vì nó tìm kiếm các cây thư mục toàn bộ, lệnh `whereis` có thể mất một số tiền và quá nhiều thời gian
- **C. Lệnh `whereis` chỉ được biết đến thư mục tìm kiếm mà khó mã hoá thành lệnh.**
- D. Lệnh `whereis` sẽ không tìm thấy file nguồn nằm trên hệ thống của bạn.

> **Đáp án đúng:** **C.** Lệnh `whereis` chỉ được biết đến thư mục tìm kiếm mà khó mã hoá thành lệnh.
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `whereis` chỉ tìm kiếm trong danh sách thư mục hệ thống cố định (binary, source, man pages) chứ không quét toàn bộ cây thư mục.

### Câu 2

Điều nào sau đây không thể được thực hiện với lệnh `cat`?

- A. Tạo một tập tin mới.
- B. Hiển thị các nội dung của một tập tin.
- **C. Thay đổi nội dung của một tập tin.**
- D. Gắn thêm thông tin cho các tập tin khác.

> **Đáp án đúng:** **C.** Thay đổi nội dung của một tập tin.
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `cat` dùng để đọc, tạo nhanh (`cat > file`), nối/ghép (`cat a >> b`) nhưng không dùng để chỉnh sửa trực tiếp từng phần nội dung như trình soạn thảo.

### Câu 3

Những gì bạn phải chạy lệnh để cập nhật cơ sở dữ liệu được sử dụng bởi lệnh `whatis`?

- **A. `makewhatis`**
- B. `updatedb`
- C. `make whatisdb`
- D. The database is updated automaticly

> **Đáp án đúng:** **A.** `makewhatis`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; trên các hệ thống Linux truyền thống, `makewhatis` (hoặc `mandb` ở các bản mới) tạo và cập nhật cơ sở dữ liệu cho `whatis`/`apropos`, còn `updatedb` dùng cho `locate`.

### Câu 4

Điều nào sau đây sẽ cải thiện khả năng của bạn để cung cấp hỗ trợ cho người sử dụng?

- A. Tạo thư mục chứa các hướng dẫn để sử dụng tất cả các ứng dụng được cài đặt.
- **B. Bất cứ khi nào một người dùng có một vấn đề nên sửa chữa nó**
- C. Sử dụng nhiều kỹ thuật, ngôn ngữ càng tốt khi giải thích những gì đã đi sai.
- D. Tất cả đều không đúng

> **Đáp án đúng:** **B.** Bất cứ khi nào một người dùng có một vấn đề nên sửa chữa nó
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc.

### Câu 5

Một khách hàng cần một máy chủ Linux để hoạt động như một máy chủ Microsoft Windows NT. Điều gì sau đây phải được cài đặt cho máy chủ này?

- A. Mạng, hệ thống tập daemon.
- B. File transfer protocol daemon.
- **C. Server của khối tin daemon.**
- D. Syslog daemon.

> **Đáp án đúng:** **C.** Server của khối tin daemon.
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; dịch từ "Server Message Block (SMB) daemon" (Samba `smbd`) để chia sẻ file/máy in tương thích Windows.

### Câu 6

Tập tin `/etc/password` chứa thông tin gì của users hệ thống

- A. Chứa profile của người dùng
- **B. Chứa uid, gid, home directory, shell**
- C. Chứa password của người dùng
- D. Chứa tập shadow của người dùng

> **Đáp án đúng:** **B.** Chứa uid, gid, home directory, shell
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; tệp `/etc/passwd` (đề gốc ghi `/etc/password`) lưu username, UID, GID, thư mục home và shell đăng nhập, còn mật khẩu băm lưu ở `/etc/shadow`.

### Câu 7

Kiến trúc Kernel Linux là:

- A. Static
- B. Microkernel
- C. Distributed
- **D. Monolithic**

> **Đáp án đúng:** **D.** Monolithic
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; nhân Linux có kiến trúc nguyên khối (Monolithic kernel) có hỗ trợ nạp/gỡ module động.

### Câu 8

Run level nào là shutdown và halt hệ thống

- A. Level 6
- **B. Level 0**
- C. Level 3
- D. Level 5

> **Đáp án đúng:** **B.** Level 0
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; runlevel `0` là halt/shutdown, còn runlevel `6` là reboot.

### Câu 9

Chương trình soạn thảo văn bản nào là phổ biến nhất trong Linux:

- **A. `vi`**
- B. Word
- C. Emacs
- D. Pico

> **Đáp án đúng:** **A.** `vi`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `vi` (và `vim`) được cài đặt mặc định trên hầu hết các hệ thống Unix/Linux.

### Câu 10

Khai báo default gw `172.16.8.2` cho 1 máy Linux sử dụng làm lệnh nào:

- A. `Route add –net default gw16.8.2`
- B. `Route add –net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2`
- C. `Route add –net 0.0.0.0 netmask 255.255.255.255 gw16.8.2`
- **D. Câu A và B là đúng**

> **Đáp án đúng:** **D.** Câu A và B là đúng
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (lưu ý lệnh thực tế viết chữ thường `route add default gw 172.16.8.2` hoặc `route add -net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2`, đề gốc bị lỗi gõ tắt ở phương án A).

### Câu 11

Lệnh nào dùng để xóa toàn bộ thư mục `/dir`?

- A. `rm –f /dir`
- **B. `rm –r/dir`**
- C. `rmdir/dir`
- D. `rmdir –p/dir`

> **Đáp án đúng:** **B.** `rm –r/dir`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `rm -r /dir` xóa đệ quy toàn bộ thư mục và nội dung bên trong (`rmdir` chỉ xóa thư mục rỗng).

### Câu 12

Những username nào sau đây không đúng?

- **A. TheresaHadden**
- B. Thadden
- C. TheresaH
- D. H.

> **Đáp án đúng:** **A.** TheresaHadden
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (theo giới hạn tên người dùng 8 ký tự trên một số hệ thống Unix/Linux rất cũ; trên Linux hiện đại tên người dùng cho phép dài hơn và chữ hoa/thường).

### Câu 13

Máy tính của bạn có hai ổ đĩa cứng IDE và bạn đang cài Linux trên chúng. Mỗi đĩa cứng bạn chia thành hai patitions. Các partition trên máy của bạn có tên là gì:

- A. `hda1, hda2, hda3,hda4`
- **B. `hda1, hda2, hdb1,hdb2`**
- C. `sda1, sda2, sdb1,sdb2`
- D. `sda1, sda2, sda3,sda4`

> **Đáp án đúng:** **B.** `hda1, hda2, hdb1,hdb2`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; 2 ổ IDE tương ứng `hda` và `hdb` (còn `sda`, `sdb` dùng cho SCSI/SATA).

### Câu 14

Để khóa tài khoản user ta dùng lệnh:

- A. `usermod - L user`
- B. `Passwd – L user`
- **C. Cả hai đáp án đều đúng**
- D. Tất cả đều sai

> **Đáp án đúng:** **C.** Cả hai đáp án đều đúng
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; cả `usermod -L <user>` và `passwd -l <user>` đều dùng để khóa tài khoản.

### Câu 15

Tập tin nào chứa những thông tin cấu hình chính cho BIND(DNS)?

- A. `/etc.bind.conf`
- **B. `/etc/named.conf`**
- C. `/etc/dns.conf`
- D. `/var/named.conf`

> **Đáp án đúng:** **B.** `/etc/named.conf`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `/etc/named.conf` là tệp cấu hình chính của BIND trên RHEL/CentOS (trên Debian/Ubuntu nằm trong `/etc/bind/named.conf`).

### Câu 16

Lệnh gì được sử dụng để loại bỏ một gói RMP từ Linux?

- A. `rm-rf`
- B. `rpm-m`
- C. `rpm-remove`
- **D. `rpm-e`**

> **Đáp án đúng:** **D.** `rpm-e`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `rpm -e <package>` (erase) dùng để gỡ bỏ gói RPM.

### Câu 17

Linux dựa trên nền tảng của hệ điều hành…

- A. MS DOS
- B. WINDOW XP
- **C. UNIX**
- D. WINDOW SERVER 2003

> **Đáp án đúng:** **C.** UNIX
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; Linux được phát triển theo chuẩn tương thích POSIX/UNIX.

### Câu 18

Dấu đợi lệnh…. cho người dùng không phải là quản trị

- A. `#`
- **B. `$`**
- C. `%`
- D. `&`

> **Đáp án đúng:** **B.** `$`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; người dùng thường có dấu nhắc `$`, còn tài khoản `root` là `#`.

### Câu 19

Lệnh nào sau đây dùng để chuyển sang người dùng khác

- A. `#man`
- B. `#hostName`
- **C. `#su`**
- D. `#lilo`

> **Đáp án đúng:** **C.** `#su`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `su` (switch user) dùng để chuyển đổi phiên sang người dùng khác.

### Câu 20

Mỗi thiết bị trong Linux là một tập tin lưu trong thư mục…

- A. `/etc`
- B. `/mnt`
- C. `/home`
- **D. `/dev`**

> **Đáp án đúng:** **D.** `/dev`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; thư mục `/dev` chứa các tệp thiết bị (device files).

### Câu 21

Quota được dùng để…

- A. Hiển thị việc sử dụng không gian lưu trữ
- **B. Giới hạn không gian lưu trữ**
- C. A và B đều đúng
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** Giới hạn không gian lưu trữ
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (ghi chú: xét rộng hơn thì hệ thống Disk Quota vừa giới hạn dung lượng/inode vừa cho phép xem mức sử dụng qua `quota`/`repquota`).

### Câu 22

Khi áp dụng Quota cho thư mục nào thì thư mục đó phải là một …

- **A. Partition**
- B. Group
- C. User
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Partition
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; Disk Quota truyền thống trên Linux được bật theo từng phân vùng / filesystem (mount point) trong `/etc/fstab`.

### Câu 23

Phương thức tạo nhiều địa chỉ IP trên card mạng được gọi là…

- **A. IP alias**
- B. IP config
- C. IP add
- D. IP address

> **Đáp án đúng:** **A.** IP alias
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; IP aliasing (ví dụ `eth0:0`, `eth0:1`) gán nhiều IP trên một giao diện mạng.

### Câu 24

Để chép một file `/tmp/hello.txt` vào thư mục `/tmp/hello/` ta phải thực hiện theo lệnh nào sau đây:

- A. `copy /tmp/hello.txt /tmp/hello/`
- **B. `cp /tmp/hello.txt /tmp/hello`**
- C. `cp /tmp/hello /tmp/hello`
- D. `cp /tep/hello.txt /hello`

> **Đáp án đúng:** **B.** `cp /tmp/hello.txt /tmp/hello`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; lệnh `cp <nguồn> <thư_mục_đích>` sao chép tệp vào thư mục đích.

### Câu 25

Dấu đợi lệnh… cho người dùng quản trị

- **A. `#`**
- B. `$`
- C. `%`
- D. `&`

> **Đáp án đúng:** **A.** `#`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; tài khoản `root` hiển thị dấu nhắc `#`.

### Câu 26

Trong môi trường Linux, tập tin ... ghi nhận tất cả giao dịch giữa Web Server và Web client.

- A. `/var/log/httpd.log`
- **B. `/var/log/httpd/access_log`**
- C. `/var/log/messages`
- D. `/var/log/httpd/transaction_log`

> **Đáp án đúng:** **B.** `/var/log/httpd/access_log`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; trên RHEL/CentOS, Apache (`httpd`) ghi log truy cập vào `/var/log/httpd/access_log`.

### Câu 27

Apache hỗ trợ cấu hình VirtualHost để tạo Webhosting dựa vào những thông số nào?

- A. Địa chỉ IP
- B. Hostname
- C. Địa chỉ vật lý
- **D. Câu a, b**

> **Đáp án đúng:** **D.** Câu a, b
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; Apache hỗ trợ IP-based VirtualHost và Name-based VirtualHost (theo Hostname).

### Câu 28

... là máy chủ Mail giữ vai trò trung gian để chuyển mail giữa các vị trí không kết nối trực tiếp được với nhau, nó phân giải địa chỉ người nhận để chuyển giữa các mail server hoặc chuyển đến mail gateway.

- A. Mailbox
- B. Mail Host
- C. Mail Client
- **D. Mail POP**

> **Đáp án đúng:** **D.** Mail POP
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (lưu ý: về mặt kỹ thuật, máy chủ trung gian chuyển tiếp thư thường gọi là Mail Relay / MTA / Mail Host chứ không phải giao thức nhận thư POP).

### Câu 29

Trong môi trường Linux, lệnh ... dùng để tạo swap directory cho Squid proxy

- A. `Squid -a`
- **B. `Squid -z`**
- C. `Squid create`
- D. `Squid -l`

> **Đáp án đúng:** **B.** `Squid -z`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `squid -z` khởi tạo các thư mục cache/swap cho Squid.

### Câu 30

... là lệnh cho phép lưu trữ các luật (rules) trên Firewall vào file cấu hình `/etc/sysconfig/iptables`.

- **A. `Iptables-save`**
- B. `service iptables save`
- C. `iptables save`
- D. `service save iptables`

> **Đáp án đúng:** **A.** `Iptables-save`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `iptables-save > /etc/sysconfig/iptables` xuất toàn bộ rule hiện hành ra tệp cấu hình.

### Câu 31

Trong môi trường Linux, tùy chọn ... của lệnh `shutdown` cho phép bỏ qua `fsck` khi khởi động lại hệ thống

- A. `-s`
- B. `-r`
- C. `-o`
- **D. `-f`**

> **Đáp án đúng:** **D.** `-f`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `shutdown -r -f` (fast reboot) bỏ qua `fsck` khi khởi động lại trên SysVinit truyền thống.

### Câu 32

Tùy chọn nào để cấu hình cho phép user cục bộ truy cập VSFTP Server trên Linux?

- **A. `Local_enable=YES`**
- B. `anon_local=yes`
- C. `enable_local=YES`
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** `Local_enable=YES`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; tham số trong `/etc/vsftpd/vsftpd.conf` là `local_enable=YES`.

### Câu 33

Trong hệ thống Linux, Anh/Chị dùng lệnh ... để xem hạn ngạch đĩa đã cấp cho nhóm `group1`.

- A. `quota -group1`
- **B. `repquota -g group1`**
- C. `quotaon -group1`
- D. `showquota -g group1`

> **Đáp án đúng:** **B.** `repquota -g group1`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `repquota -g` hiển thị báo cáo quota theo nhóm (hoặc `quota -g group1`).

### Câu 34

Trong hệ thống Linux, Anh/Chị dùng tùy chọn ... của lệnh `edquota` để cho phép chỉnh sửa quota của group

- A. `-p`
- **B. `-g`**
- C. `-u`
- D. `-t`

> **Đáp án đúng:** **B.** `-g`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `edquota -g <group>` chỉnh sửa hạn ngạch cho nhóm (`-u` cho user, `-t` cho grace period).

### Câu 35

Trong hệ thống Linux, Anh/Chị có thể dùng tiện ích ... để thực hiện cơ chế kết nối máy tính từ xa an toàn và hiệu quả nhất.

- A. `telnet`
- **B. `ssh`**
- C. `teminal`
- D. `smb`

> **Đáp án đúng:** **B.** `ssh`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `ssh` mã hóa kết nối điều khiển từ xa qua cổng 22.

### Câu 36

Cú pháp của lệnh `ifconfig` nào sau đây giúp Anh/Chị thay đổi địa chỉ IP của máy chủ Linux?

- **A. `ifconfig eth0 10.10.10.10 netmask 255.0.0.0`**
- B. `ifconfig eth0 10.10.10.10 255.0.0.0`
- C. `ifconfig 10.10.10.10 netmask 255.0.0.0`
- D. `ifconfig 10.10.10.10 255.0.0.0`

> **Đáp án đúng:** **A.** `ifconfig eth0 10.10.10.10 netmask 255.0.0.0`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; cần chỉ rõ tên giao diện (`eth0`), địa chỉ IP và từ khóa `netmask`.

### Câu 37

Trên Linux, tập tin ... là tập tin cấu hình của dịch vụ SAMBA.

- A. `/etc/samba/samba.conf`
- **B. `/etc/samba/smb.conf`**
- C. `/etc/smb/samba.conf`
- D. `/etc/smb/smb.conf`

> **Đáp án đúng:** **B.** `/etc/samba/smb.conf`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; tệp cấu hình chính của Samba là `/etc/samba/smb.conf`.

### Câu 38

Lệnh ... để kiểm tra lỗi về cú pháp trong tập tin cấu hình `smb.conf` của dịch vụ SAMBA

- A. `test`
- **B. `smbstatus`**
- C. `testparm`
- D. `status`

> **Đáp án đúng:** **B.** `smbstatus`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (lưu ý kỹ thuật: lệnh thực tế chuyên kiểm tra cú pháp tệp `smb.conf` là `testparm` ở phương án C, còn `smbstatus` dùng để xem các kết nối Samba hiện tại).

### Câu 39

Trong môi trường Linux, lệnh ... để liệt kê tất cả những tiến trình đang hoạt động trong hệ thống

- A. `show proc all`
- B. `show process all`
- **C. `ps -ax`**
- D. `ps -i`

> **Đáp án đúng:** **C.** `ps -ax`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `ps -ax` (hoặc `ps aux`, `ps -ef`) liệt kê toàn bộ tiến trình đang chạy.

### Câu 40

Anh/Chị hãy chọn phát biểu đúng nhất về chương trình lập lịch trong Linux.

- A. Lệnh `at` thực hiện các tiến trình tại một thời điểm định trước, lệnh `batch` thực hiện các tiến trình khi mức tải của hệ thống dưới 30%
- **B. Lệnh `at` thực hiện các tiến trình tại một thời điểm định trước, lệnh `batch` thực hiện các tiến trình khi mức tải của hệ thống dưới 20%**
- C. Lệnh `batch` thực hiện các tiến trình tại một thời điểm định trước, lệnh `at` thực hiện các tiến trình khi mức tải của hệ thống dưới 20%
- D. Lệnh `batch` thực hiện các tiến trình tại một thời điểm định trước, lệnh `at` thực hiện các tiến trình khi mức tải của hệ thống dưới 30%

> **Đáp án đúng:** **B.** Lệnh `at` thực hiện các tiến trình tại một thời điểm định trước, lệnh `batch` thực hiện các tiến trình khi mức tải của hệ thống dưới 20%
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (theo tài liệu `at`/`batch` truyền thống với ngưỡng load average mặc định).

### Câu 41

Phát biểu nào sau đây là đúng?

- **A. Master Name Server lưu dữ liệu ngay tại máy tính, Slave Name Server copy dữ liệu từ Master Name Server**
- B. Secondary Name Server lưu dữ liệu ngay tại máy tính, Primary Name Server copy dữ liệu từ Secondary Name Server
- C. Secondary Name Server và Primary Name Server cùng lưu dữ liệu tại máy tính
- D. Secondary Name Server và Primary Name Server cùng copy dữ liệu từ một máy tính khác

> **Đáp án đúng:** **A.** Master Name Server lưu dữ liệu ngay tại máy tính, Slave Name Server copy dữ liệu từ Master Name Server
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; Slave (Secondary) đồng bộ dữ liệu zone từ Master (Primary) qua cơ chế Zone Transfer.

### Câu 42

Khi khởi động dịch vụ DNS, để xem thông tin cấu hình có bị lỗi hay không Anh/Chị dùng lệnh gì?

- A. `tail /var/messages`
- **B. `tail /var/log/messages`**
- C. `tail /var/log/named/messages`
- D. `tail /var/log/error.log`

> **Đáp án đúng:** **B.** `tail /var/log/messages`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; trên RHEL/CentOS, thông điệp khởi động dịch vụ `named` được ghi vào `/var/log/messages` (trên Debian/Ubuntu là `/var/log/syslog`).

### Câu 43

Để kiểm tra dung lượng đĩa cứng còn trống, ta dùng lệnh:

- A. `du –a`
- **B. `df –a`**
- C. `df`
- D. `du`

> **Đáp án đúng:** **B.** `df –a`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (`df` dùng để kiểm tra dung lượng trống của các hệ thống tệp, `df -a` hiển thị cả các hệ thống tệp ảo/giả; `du` đo dung lượng đã chiếm của thư mục/tệp).

### Câu 44

Để xem hướng dẫn cách dùng lệnh `ls`, ta thực hiện lệnh:

- A. `help ls`
- B. `list ls`
- **C. `man ls`**
- D. `doc ls`

> **Đáp án đúng:** **C.** `man ls`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; lệnh `man <tên_lệnh>` mở trang hướng dẫn (manual page).

### Câu 45

Trong Linux, DNS server được phân ra bao nhiêu loại.

- A. 1
- **B. 2**
- C. 3
- D. 4

> **Đáp án đúng:** **B.** 2
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; trong giáo trình chia 2 loại chính (Primary/Master và Secondary/Slave; xét chi tiết hơn còn có Caching-only DNS).

### Câu 46

Trong HĐH Linux, để người dùng có thể nhận và gửi mail, Anh/Chị phải cấu hình những dịch vụ nào?

- A. SMTP.
- B. POP3/IMAP.
- C. Kmail.
- **D. Câu A, B**

> **Đáp án đúng:** **D.** Câu A, B
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; SMTP dùng để gửi/chuyển tiếp thư, còn POP3/IMAP dùng để nhận thư về client.

### Câu 47

Lệnh dùng liệt kê danh sách các tập tin có ký tự cuối cùng trong tên là ‘?’

- **A. `ls *?`**
- B. `ls *\?`
- C. `ls $?]`
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** `ls *?`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc (lưu ý kỹ thuật: trong shell Linux, `?` là ký tự đại diện khớp 1 ký tự bất kỳ nên để khớp đúng ký tự `?` ở cuối tên tệp phải dùng `ls *\?` ở phương án B).

### Câu 48

Lệnh nào dùng để xoá toàn bộ thư mục `/dir` ?

- A. `rm -f /dir`
- **B. `rm -r /dir`**
- C. `rmdir /dir`
- D. `rmdir -p /dir`

> **Đáp án đúng:** **B.** `rm -r /dir`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; cờ `-r` cho phép xóa đệ quy thư mục và các tập tin/thư mục con bên trong.

### Câu 49

Để xem thông tin về trạng thái các thư mục đang được share, ta dùng lệnh?

- A. `smbclient -L`
- B. `smbstatus -d`
- C. `smbclient --list`
- **D. Cả A và C đều đúng**

> **Đáp án đúng:** **D.** Cả A và C đều đúng
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; `-L` là dạng viết tắt của `--list` trong lệnh `smbclient`.

### Câu 50

Lệnh _________ trong chương trình soạn thảo `vi` cho phép copy nội dung của dòng tại vị trí con trỏ.

- A. `copy`
- **B. `yy`**
- C. `y$`
- D. `3cw`

> **Đáp án đúng:** **B.** `yy`
> *Căn cứ:* Theo phần tô vàng trong tài liệu gốc; trong `vi`/`vim`, `yy` (yank line) sao chép toàn bộ dòng hiện tại tại vị trí con trỏ.
