# Chương 5: Giới thiệu các hệ điều hành Linux/Unix (81 câu)

## Chương 5: Giới thiệu các hệ điều hành Linux/Unix

### Câu 1

Những username nào sau đây không đúng?

- **A. TheresaHadden**
- B. Thadden
- C. TheresaH
- D. H.

> **Đáp án đúng:** **A.** TheresaHadden
> *Căn cứ:* Theo quy ước tên tài khoản Unix truyền thống, username chỉ gồm tối đa 8 ký tự và không chứa dấu cách; `TheresaHadden` dài 13 ký tự (và là biến thể mất dấu cách của `Theresa Hadden` ở Câu 10), trong khi `Thadden` (7), `TheresaH` (8) và `H.` (2) đều không vượt quá 8 ký tự.

### Câu 2

Các phiên bản của Linux cùng sử dụng chung giao diện đồ họa (desktop) và vỏ (shell)

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Các bản phân phối Linux khác nhau có thể sử dụng nhiều môi trường desktop khác nhau (GNOME, KDE, XFCE...) và nhiều loại shell khác nhau (`bash`, `zsh`, `sh`, `csh`...), không dùng chung một giao diện đồ họa hay một shell cố định.

### Câu 3

Để file chứa đoạn mã vỏ (shell) thực thi được, cần thực hiện câu lệnh

- A. sh myscript.sh
- **B. chmod a+x myscript.sh**
- C. shload myscript.sh
- D. chattr a+x myscript.sh

> **Đáp án đúng:** **B.** chmod a+x myscript.sh
> *Căn cứ:* Lệnh `chmod a+x myscript.sh` cấp quyền thực thi (`+x`) cho mọi người dùng (`a`) đối với tệp script, cho phép thực thi trực tiếp tệp đó.

### Câu 4

Trong hệ thống Linux, Anh/Chị dùng tùy chọn ... của lệnh edquota để cho phép chỉnh sửa quota của group

- A. -p
- **B. -g**
- C. -u
- D. -t

> **Đáp án đúng:** **B.** -g
> *Căn cứ:* Trong lệnh `edquota`, tùy chọn `-g` dùng để chỉnh sửa hạn ngạch đĩa (quota) của nhóm (group), còn `-u` dùng cho người dùng, `-p` để sao chép mẫu và `-t` để đặt thời gian ân hạn (grace period).

### Câu 5

Để hủy bỏ lệnh đang thi hành, ta thực hiện:

- **A. Nhấn Ctrl + C**
- B. Nhấn Ctrl + D
- C. Nhấn Ctrl + Z
- D. Nhấn Ctrl + S

> **Đáp án đúng:** **A.** Nhấn Ctrl + C
> *Căn cứ:* Tổ hợp phím `Ctrl + C` gửi tín hiệu `SIGINT` tới tiến trình đang chạy ở tiền cảnh để ngắt/hủy lệnh ngay lập tức (`Ctrl + Z` tạm dừng tiến trình, `Ctrl + D` gửi EOF, `Ctrl + S` tạm dừng hiển thị terminal).

### Câu 6

Dịch vụ cho phép chuyển đổi tên và địa chỉ trong mạng Internet

- A. WINS
- **B. DNS**
- C. NIS
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** DNS
> *Căn cứ:* DNS (Domain Name System) là dịch vụ phân giải giữa tên miền và địa chỉ IP trên mạng Internet; WINS dùng cho tên NetBIOS của Windows, còn NIS dùng cho quản lý thông tin cấu hình nội bộ Unix.

### Câu 7

Run level nào là reboot hệ thống

- **A. Level 6**
- B. Level 0
- C. Level 3
- D. Level 5

> **Đáp án đúng:** **A.** Level 6
> *Căn cứ:* Trong hệ thống SysV init của Linux, Run level `6` dùng để khởi động lại (reboot) hệ thống (`0` là tắt máy, `3` là đa người dùng dòng lệnh, `5` là đa người dùng có giao diện đồ họa).

### Câu 8

Linus Torvalds đã viết ra

- A. Fedora
- B. Debian
- C. sLackWare
- **D. Linux**

> **Đáp án đúng:** **D.** Linux
> *Căn cứ:* Linus Torvalds là người sáng tạo ra nhân hệ điều hành Linux (năm 1991); Fedora, Debian và Slackware là các bản phân phối (distro) xây dựng dựa trên nhân Linux.

### Câu 9

Câu lệnh cho phép ghi nội dung thư mục hiện thời ra file là

- **A. ls -a > content.txt**
- B. ls -a >> content.txt
- C. ls -a -> content.txt
- D. ls -a ! content.txt

> **Đáp án đúng:** **A.** ls -a > content.txt
> *Căn cứ:* Toán tử chuyển hướng `>` ghi đè đầu ra chuẩn của lệnh `ls -a` (liệt kê toàn bộ tệp/thư mục trong thư mục hiện thời, kể cả tệp ẩn) vào file `content.txt` (`>>` là ghi nối tiếp, còn `->` và `!` không phải toán tử chuyển hướng chuẩn).

### Câu 10

Những user name nào sau đây không đúng

- **A. Theresa Hadden**
- B. thadden
- C. TheresaH
- D. T.H.

> **Đáp án đúng:** **A.** Theresa Hadden
> *Căn cứ:* Tên tài khoản người dùng (username) trong Unix/Linux không được chứa ký tự khoảng trắng, nên `Theresa Hadden` không hợp lệ.

### Câu 11

Run level nào làm hệ thống chạy full mode with X window

- A. Level 6
- B. Level 0
- C. Level 3
- **D. Level 5**

> **Đáp án đúng:** **D.** Level 5
> *Căn cứ:* Trong SysV init của Linux, Run level `5` khởi động hệ thống ở chế độ đa người dùng đầy đủ kèm giao diện đồ họa X Window (`Level 3` chỉ có chế độ dòng lệnh, `0` là tắt máy, `6` là khởi động lại).

### Câu 12

Với máy tính có 128GB bộ nhớ chính, dung lượng phân vùng swap nên có

- A. 32GB
- **B. 64GB**
- C. 128GB
- D. 256GB

> **Đáp án đúng:** **B.** 64GB
> *Căn cứ:* Theo khuyến nghị của Red Hat/Linux cho máy có bộ nhớ chính lớn (trên 64GB), dung lượng phân vùng swap nên bằng một nửa RAM (hoặc tối đa 64GB tùy nhu cầu), tương ứng `64GB` với hệ thống 128GB RAM.

### Câu 13

Khai báo default gw 172.16.8.2 cho 1 máy Linux sử dụng lệnh nào:

- A. Route add –net default gw 172.16.8.2
- **B. Route add –net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2**
- C. Route add –net 0.0.0.0 netmask 255.255.255.255 gw 172.16.8.2
- D. Câu A và B là đúng

> **Đáp án đúng:** **B.** Route add –net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2
> *Căn cứ:* Trong tiện ích `route` (viết chữ thường) của Linux, không được viết `-net` trước từ khóa `default` (phải viết `route add default gw 172.16.8.2`), nên A sai cú pháp; chỉ B (`-net 0.0.0.0 netmask 0.0.0.0`) là hợp lệ (C sai vì `netmask 255.255.255.255` là host mask, không phải default route) [Đề gốc chọn D. Câu A và B là đúng].

### Câu 14

Để đảm bảo hiệu năng hoạt động, giao diện đồ họa người dùng của hệ thống Linux được đặt vào phần

- A. Nhân
- B. Vỏ
- **C. Ứng dụng người dùng**
- D. Phần cứng

> **Đáp án đúng:** **C.** Ứng dụng người dùng
> *Căn cứ:* Trong kiến trúc Linux, giao diện đồ họa (X Window/Wayland, GNOME, KDE...) chạy ở không gian người dùng dưới dạng các ứng dụng người dùng, tách biệt với nhân (kernel) để đảm bảo nhân gọn nhẹ và hiệu năng ổn định.

### Câu 15

Máy tính của bạn có hai ổ đĩa cứng IDE và bạn đang cài Linux trên chúng. Mỗi đĩa cứng bạn chia thành hai partitions. Các partition trên máy của bạn có tên là gì:

- A. hda1, hda2, hda3, hda4
- **B. hda1, hda2, hdb1, hdb2**
- C. sda1, sda2, sdb1, sdb2
- D. sda1, sda2, sda3, sda4

> **Đáp án đúng:** **B.** hda1, hda2, hdb1, hdb2
> *Căn cứ:* Trên Linux, hai ổ đĩa cứng IDE được ký hiệu lần lượt là `hda` và `hdb` (khác với `sda`/`sdb` của ổ SATA/SCSI); hai phân vùng đầu trên mỗi ổ được đánh số `1` và `2` thành `hda1, hda2, hdb1, hdb2`.

### Câu 16

Số phiên bản kernel của Linux có gì đặc biệt

- A. Số chẵn là phiên bản ổn định
- B. Số lẻ là phiên bản thử nghiệm
- C. Không quan trọng
- **D. Câu a và b đúng**

> **Đáp án đúng:** **D.** Câu a và b đúng
> *Căn cứ:* Theo quy ước đánh số phiên bản nhân Linux truyền thống (từ nhánh 2.6 trở về trước), số minor chẵn (như 2.2, 2.4, 2.6) biểu thị phiên bản ổn định và số lẻ (như 2.1, 2.3, 2.5) biểu thị phiên bản thử nghiệm/phát triển.

### Câu 17

Một user có username là sinhvien và home directory của anh ta là /home/sinhvien. Để trở về home dir của anh ta 1 cách nhanh nhất, anh ta phải dùng lệnh

- **A. cd**
- B. cd /home/sinhvien
- C. cd / ; cd home ; cd sinhvien
- D. cd /root/sinhvien

> **Đáp án đúng:** **A.** cd
> *Căn cứ:* Gõ lệnh `cd` không kèm tham số (hoặc `cd ~`) là cách ngắn và nhanh nhất để quay về ngay thư mục cá nhân (`$HOME`) [Đề gốc chọn B. cd /home/sinhvien].

### Câu 18

Trong Linux ổ cứng SATA đầu tiên được ký hiệu là

- **A. sda**
- B. hda
- C. fda
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** sda
> *Căn cứ:* Trong Linux, ổ đĩa SATA/SCSI được ký hiệu bằng tiền tố `sd`, với ổ đầu tiên là `/dev/sda` (`hda` dành cho ổ IDE/PATA, `fda` dành cho ổ đĩa mềm).

### Câu 19

Bạn đang cài Linux lên máy tính của bạn. Bạn muốn có 5 partitions khác nhau và đã tạo ra được 4 partition. Còn partition thứ 5 không cách nào tạo ra được. Điều gì đã xảy ra:

- A. Hard drive của bạn không đủ chỗ để tạo hơn 4 partition.
- B. Bạn phải tạo swap partition .
- **C. Bạn đã tạo ra 4 primary partitions.**
- D. Linux không cho phép tạo hơn 4 partitions.

> **Đáp án đúng:** **C.** Bạn đã tạo ra 4 primary partitions.
> *Căn cứ:* Bảng phân vùng chuẩn MBR chỉ hỗ trợ tối đa 4 primary partitions; muốn tạo từ 5 phân vùng trở lên thì một trong 4 slot đó phải là extended partition để chứa các logical partition.

### Câu 20

LINUX là hệ điều hành do Linus Torvalds phát triển dành cho

- A. Máy chủ
- B. Máy trạm
- **C. Máy PC**

> **Đáp án đúng:** **C.** Máy PC
> *Căn cứ:* Năm 1991, Linus Torvalds phát triển nhân Linux đầu tiên hướng tới máy tính cá nhân (PC) dùng bộ xử lý Intel 80386 [Đề gốc chọn B. Máy trạm].

### Câu 21

Trong Linux giao diện hỗ trợ tương tác với người dùng qua đồ họa

- **A. GNOME**
- B. Desktop
- C. Tcsh desktop
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **A.** GNOME
> *Căn cứ:* GNOME là một môi trường giao diện đồ họa người dùng (desktop environment) phổ biến trên Linux; `Desktop` chỉ là khái niệm chung, còn `Tcsh` là trình thông dịch dòng lệnh (shell).

### Câu 22

Trong trình soạn thảo vi, lệnh nào dùng để ghi và thoát?

- A. wq
- B. wq!
- **C. `:wq`**
- D. `:qw`

> **Đáp án đúng:** **C.** `:wq`
> *Căn cứ:* Trong trình soạn thảo `vi`, gõ `:wq` (write and quit) ở chế độ lệnh để lưu thay đổi vào tệp và thoát (`:qw` sai thứ tự, thiếu dấu `:` sẽ không vào chế độ dòng lệnh).

### Câu 23

Trong môi trường Linux, lệnh ... để liệt kê tất cả những tiến trình đang hoạt động trong hệ thống

- A. show proc all
- B. show process all
- **C. ps -ax**
- D. ps -i

> **Đáp án đúng:** **C.** ps -ax
> *Căn cứ:* Lệnh `ps -ax` liệt kê tất cả tiến trình đang hoạt động trên hệ thống (`a`: tiến trình gắn terminal của mọi người dùng, `x`: cả tiến trình không gắn terminal).

### Câu 24

Kiến trúc Kernel Linux là:

- A. Static
- B. Microkernel
- C. Distributed
- **D. Monolithic**

> **Đáp án đúng:** **D.** Monolithic
> *Căn cứ:* Nhân Linux sử dụng kiến trúc Monolithic (nhân nguyên khối có khả năng nạp/gỡ module động khi chạy), khác với kiến trúc Microkernel.

### Câu 25

Để tạo thêm một địa chỉ IP 192.168.10.5/24 cho giao tiếp mạng eth0, ta dùng lệnh

- A. alias eth0 192.168.10.5 up
- **B. ifconfig eth0:0 192.168.10.5 netmask 255.255.255.0 up**
- C. ifconfig eth0:0 192.168.10.5
- D. if-cfg eth0:0 192.168.10.5

> **Đáp án đúng:** **B.** ifconfig eth0:0 192.168.10.5 netmask 255.255.255.0 up
> *Căn cứ:* Để gán đúng IP alias kèm mặt nạ `/24` (`255.255.255.0`) và kích hoạt giao diện ảo `eth0:0`, cần chỉ định đầy đủ `netmask 255.255.255.0 up` [Đề gốc chọn C. ifconfig eth0:0 192.168.10.5].

### Câu 26

Phương thức tạo nhiều địa chỉ IP trên card mạng được gọi là…

- **A. IP alias**
- B. IP config
- C. IP add
- D. IP address

> **Đáp án đúng:** **A.** IP alias
> *Căn cứ:* Cơ chế gắn nhiều địa chỉ IP lên cùng một giao diện mạng vật lý (ví dụ `eth0:0`, `eth0:1`) trong Linux/Unix gọi là IP alias (IP aliasing).

### Câu 27

Trong hệ thống Linux, Anh/Chị dùng lệnh ... để xem hạn ngạch đĩa đã cấp cho nhóm group1.

- A. quota -group1
- **B. repquota -g group1**
- C. quotaon -group1
- D. showquota -g group1

> **Đáp án đúng:** **B.** repquota -g group1
> *Căn cứ:* Lệnh `repquota` dùng để báo cáo thông tin hạn ngạch đĩa (quota) đã cấp, với tùy chọn `-g` dành cho nhóm (trong thực tế quản trị dùng `repquota -g <filesystem>` hoặc `quota -g group1`, còn các phương án còn lại đều sai tên/cú pháp lệnh).

### Câu 28

Máy tính của bạn có hai ổ đĩa cứng IDE và bạn đang cài Linux trên chúng. Mỗi đĩa cứng bạn chia thành hai partitions. Các partition trên máy của bạn có tên là gì:

- A. hda1, hda2, hda3, hda4
- **B. hda1, hda2, hdb1, hdb2**
- C. sda1, sda2, sda1, sdb2
- D. sda1, sda2, sda3, sda4

> **Đáp án đúng:** **B.** hda1, hda2, hdb1, hdb2
> *Căn cứ:* Tương tự Câu 15, hai ổ đĩa IDE lần lượt mang tên `hda` và `hdb`, mỗi ổ có 2 phân vùng đầu tiên được đánh số `1` và `2` thành `hda1, hda2, hdb1, hdb2`.

### Câu 29

Trong hệ điều hành Unix/Linux, chức năng của lớp vỏ (shell) là để

- A. Xác thực người dùng hợp lệ
- **B. Thông dịch câu lệnh người dùng**
- C. Cấp phát bộ nhớ cho các chương trình ngd
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thông dịch câu lệnh người dùng
> *Căn cứ:* Shell là trình thông dịch dòng lệnh làm trung gian giữa người dùng và nhân hệ điều hành; việc cấp phát bộ nhớ do nhân đảm nhiệm.

### Câu 30

Tham số PPID dùng để chỉ:

- A. Properly process ID
- **B. Parent process ID**
- C. Papa Process ID
- D. Không cái nào đúng

> **Đáp án đúng:** **B.** Parent process ID
> *Căn cứ:* Trong Linux/Unix, `PPID` là viết tắt của Parent Process ID, cho biết mã định danh của tiến trình cha đã tạo ra tiến trình hiện tại.

### Câu 31

Phần quan trọng nhất của hệ điều hành Linux là:

- A. File System
- B. Services
- **C. Kernel : nhân**
- D. Shell : vỏ

> **Đáp án đúng:** **C.** Kernel : nhân
> *Căn cứ:* Kernel (nhân) là thành phần cốt lõi quan trọng nhất của hệ điều hành Linux, trực tiếp quản lý phần cứng, bộ nhớ, CPU, tiến trình và hệ thống tệp.

### Câu 32

Để xem các tiến trình hiện có trong hệ thống Linux ta dùng lệnh nào

- A. Lệnh ls
- **B. Lệnh ps**
- C. Lệnh cs
- D. Lệnh ds

> **Đáp án đúng:** **B.** Lệnh ps
> *Căn cứ:* Lệnh `ps` (process status) hiển thị danh sách và thông tin các tiến trình đang chạy trong hệ thống (`ls` dùng để liệt kê tệp/thư mục; `cs` và `ds` không phải lệnh chuẩn).

### Câu 33

Để thực hiện phân giải ngược cho các máy thuộc mạng 192.168.20.0, ta cần định nghĩa zone có tên?

- A. 192.168.20.in-addr.arpa
- B. 192.168.20.0.in-addr.arpa
- **C. 20.168.192.in-addr.arpa**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** 20.168.192.in-addr.arpa
> *Căn cứ:* Trong DNS phân giải ngược (reverse zone) IPv4 thuộc tên miền `in-addr.arpa`, phần địa chỉ mạng `192.168.20` phải viết theo thứ tự các octet đảo ngược thành `20.168.192.in-addr.arpa`.

### Câu 34

Câu lệnh cho biết thông tin về các chương trình đang chạy

- A. pf
- **B. ps**
- C. pid
- D. ptop

> **Đáp án đúng:** **B.** ps
> *Căn cứ:* Lệnh `ps` (process status) dùng để liệt kê và xem trạng thái các tiến trình (chương trình đang chạy) trên hệ thống Linux.

### Câu 35

Để xem trạng thái các port đang mở của một máy Linux ta sử dụng lệnh nào trong các lệnh sau đây

- A. ipconfig
- B. ifconfig
- **C. netstat**
- D. route

> **Đáp án đúng:** **C.** netstat
> *Căn cứ:* Lệnh `netstat` (ví dụ `netstat -tuln`) hiển thị các kết nối mạng và trạng thái các cổng (port) đang mở; `ifconfig` cấu hình card mạng, `route` xem/sửa bảng định tuyến, còn `ipconfig` là lệnh trên Windows.

### Câu 36

Phát biểu nào sau đây là đúng?

- **A. Master Name Server lưu dữ liệu ngay tại máy tính, Slave Name Server copy dữ liệu từ Master Name Server**
- B. Secondary Name Server lưu dữ liệu ngay tại máy tính, Primary Name Server copy dữ liệu từ Secondary Name Server
- C. Secondary Name Server và Primary Name Server cùng lưu dữ liệu tại máy tính
- D. Secondary Name Server và Primary Name Server cùng copy dữ liệu từ một máy tính khác

> **Đáp án đúng:** **A.** Master Name Server lưu dữ liệu ngay tại máy tính, Slave Name Server copy dữ liệu từ Master Name Server
> *Căn cứ:* Trong cấu hình DNS (BIND), Master (Primary) Name Server lưu trữ trực tiếp tệp dữ liệu zone gốc, còn Slave (Secondary) Name Server đồng bộ bản sao dữ liệu từ Master Name Server qua cơ chế zone transfer.

### Câu 37

Trong vi, để thoát không cần hỏi lại ta phải dùng lệnh nào :

- **A. ESC-:q!**
- B. ESC-wq
- C. ESC-w!
- D. ESC-!

> **Đáp án đúng:** **A.** ESC-:q!
> *Căn cứ:* Trong trình soạn thảo `vi`, nhấn `ESC` để chuyển về chế độ lệnh rồi nhập `:q!` sẽ thoát ngay lập tức và bỏ qua các thay đổi chưa lưu mà không hỏi lại.

### Câu 38

Quota được dùng để…

- A. Hiển thị việc sử dụng không gian lưu trữ
- **B. Giới hạn không gian lưu trữ**
- C. A và B đều đúng
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** Giới hạn không gian lưu trữ
> *Căn cứ:* Disk quota là cơ chế quản trị nhằm giới hạn dung lượng lưu trữ (và số lượng tệp/inode) tối đa mà người dùng hoặc nhóm được phép sử dụng trên phân vùng đĩa.

### Câu 39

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

### Câu 40

Trên các ổ đĩa Linux nên cài hệ thống file

- A. FAT 32
- B. NTFS
- **C. ext4**
- D. xfs

> **Đáp án đúng:** **C.** ext4
> *Căn cứ:* ext4 là hệ thống file chuẩn, mặc định của nhiều bản phân phối Linux, hỗ trợ đầy đủ phân quyền và nhật ký (journaling). FAT32 và NTFS là hệ thống file của Windows, không hỗ trợ đầy đủ phân quyền Linux.

### Câu 41

Câu lệnh dùng để xóa thư mục trong Unix/Linux

- **A. rmdir**
- B. deldir
- C. rd
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** rmdir
> *Căn cứ:* Lệnh `rmdir` dùng để xóa thư mục rỗng trong Unix/Linux (`deldir` không tồn tại, `rd` là lệnh của DOS/Windows).

### Câu 42

Unix là hệ điều hành

- A. Được phát triển bằng mã máy
- **B. Hỗ trợ đa nhiệm và đa người dùng**
- C. Dành cho máy chủ của Solaris

> **Đáp án đúng:** **B.** Hỗ trợ đa nhiệm và đa người dùng
> *Căn cứ:* Unix được viết chủ yếu bằng ngôn ngữ C (không phải thuần mã máy) và được thiết kế ngay từ đầu để hỗ trợ đa nhiệm (multitasking) và đa người dùng (multi-user) trên nhiều kiến trúc phần cứng khác nhau.

### Câu 43

Những gì bạn phải chạy lệnh để cập nhật cơ sở dữ liệu được sử dụng bởi lệnh whatis?

- **A. makewhatis**
- B. updatedb
- C. make whatisdb
- D. The database is updated automaticly

> **Đáp án đúng:** **A.** makewhatis
> *Căn cứ:* Trên các bản Linux/Unix truyền thống, lệnh `makewhatis` tạo và cập nhật cơ sở dữ liệu tóm tắt trang hướng dẫn cho lệnh `whatis` và `apropos` (`updatedb` dùng cho `locate`).

### Câu 44

Mỗi tiến trình chạy trong hệ thống Linux được đặc trưng bởi :

- **A. PID**
- B. PUID
- C. PGUID
- D. GUID

> **Đáp án đúng:** **A.** PID
> *Căn cứ:* Mỗi tiến trình đang chạy trong hệ thống Linux được nhân gán một mã số định danh duy nhất gọi là `PID` (Process ID).

### Câu 45

Lệnh nào cho phép ta tạo một account user mới trên hệ thống

- A. Lệnh adduser
- B. Lệnh useradd
- C. lệnh passwd
- **D. Câu a và b đúng**

> **Đáp án đúng:** **D.** Câu a và b đúng
> *Căn cứ:* Trên Linux, cả `adduser` và `useradd` đều dùng để tạo tài khoản người dùng mới trên hệ thống, còn `passwd` dùng để thiết lập hoặc đổi mật khẩu.

### Câu 46

Thư mục lost+found chứa các file

- A. do người dùng xóa
- B. dùng làm nháp trong quá trình chạy của hệ điều hành
- **C. bị hư hỏng do lỗi hệ thống file**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** bị hư hỏng do lỗi hệ thống file
> *Căn cứ:* Khi công cụ kiểm tra và sửa lỗi `fsck` phục hồi các tệp hoặc phân đoạn dữ liệu bị mất liên kết do lỗi hệ thống file trên phân vùng ext2/ext3/ext4, chúng được đặt vào thư mục `lost+found`.

### Câu 47

Giả sử ta muốn thêm vào bảng routing một con đường mới: qua mạng 192.168.10.0/24 thì phải qua gateway 172.16.10.140 ta làm cách nào:

- **A. route add –net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.140**
- B. route add –net 192.168.10.0 mask 255.255.255.0 gw 172.16.10.140 netmask 255.255.255.0
- C. route add -- net 192.168.10.0/25 gw 172.16.10.140
- D. route add –net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.0

> **Đáp án đúng:** **A.** route add –net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.140
> *Căn cứ:* Cú pháp đúng của lệnh `route` là chỉ rõ mạng đích (`-net 192.168.10.0`), mặt nạ mạng (`netmask 255.255.255.0`) và gateway đích xác (`gw 172.16.10.140`). B sai từ khóa `mask` và lặp `netmask`, C sai tiền tố `/25`, D sai IP gateway `172.16.10.0`.

### Câu 48

Kiến trúc Kernel Linux là :

- A. Static
- B. Microkernel
- C. Distributed
- **D. Monolithic**

> **Đáp án đúng:** **D.** Monolithic
> *Căn cứ:* Nhân Linux theo kiến trúc Monolithic (nhân nguyên khối có hỗ trợ nạp/gỡ module động khi hệ thống hoạt động).

### Câu 49

Để thiết lập địa chỉ IP cho card mạng eth0 dùng lệnh ifconfig, ta phải thực hiện lệnh nào sau đây

- A. ifconfig eth0 172.16.10.11/ 255.255.255.0
- **B. ifconfig eth0 172.16.10.11 netmask 255.255.255.0**
- C. ifconfig eth0 172.16.10.11 mask 255.255.255.0
- D. ifconfig eth0 172.16.10.11 subnet 255.255.255.0

> **Đáp án đúng:** **B.** ifconfig eth0 172.16.10.11 netmask 255.255.255.0
> *Căn cứ:* Lệnh `ifconfig` dùng từ khóa `netmask` trước địa chỉ subnet mask (`ifconfig <interface> <IP> netmask <subnet_mask>`); `mask`, `subnet` và `/ 255.255.255.0` đều không hợp lệ.

### Câu 50

Run level nào là shutdown và halt hệ thống

- A. Level 6
- **B. Level 0**
- C. Level 3
- D. Level 5

> **Đáp án đúng:** **B.** Level 0
> *Căn cứ:* Trong SysV init của Linux, Run level `0` dùng để tắt máy và dừng toàn bộ hệ thống (shutdown/halt).

### Câu 51

Linus Torvalds đã viết ra:

- **A. Linux**
- B. CentOS
- C. Debian
- D. Kali Linux

> **Đáp án đúng:** **A.** Linux
> *Căn cứ:* Linus Torvalds là người sáng tạo ra nhân hệ điều hành Linux vào năm 1991; CentOS, Debian, Kali Linux là các bản phân phối (distro) phát triển dựa trên nhân Linux.

### Câu 52

Các file cấu hình của Linux ngầm định được đặt vào thư mục

- A. /dev
- **B. /etc**
- C. /var
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** /etc
> *Căn cứ:* Theo chuẩn phân cấp hệ thống tệp FHS của Linux, thư mục `/etc` chứa các tệp cấu hình hệ thống và ứng dụng (`/dev` chứa tệp thiết bị, `/var` chứa dữ liệu biến đổi như log).

### Câu 53

Cấu trúc inode trong extfs, bao gồm:

- A. 10 con trỏ
- B. 13 con trỏ
- C. 16 con trỏ
- **D. Không câu nào đúng**

> **Đáp án đúng:** **D.** Không câu nào đúng
> *Căn cứ:* Cấu trúc inode chuẩn của hệ thống tệp họ ext (ext2/ext3/ext4 truyền thống) gồm 15 con trỏ khối dữ liệu (12 trực tiếp, 1 gián tiếp cấp 1, 1 gián tiếp cấp 2 và 1 gián tiếp cấp 3), không phải 10, 13 hay 16 con trỏ.

### Câu 54

Phiên bản Linux do công ty RedHat phát hành là

- **A. Fedora**
- B. sLackWare
- C. SuSE
- D. Knoppix

> **Đáp án đúng:** **A.** Fedora
> *Căn cứ:* Fedora là bản phân phối Linux do cộng đồng Fedora phát triển với sự tài trợ và bảo trợ trực tiếp từ Red Hat; Slackware, SUSE và Knoppix là các bản phân phối độc lập khác.

### Câu 55

Lệnh gì được sử dụng để loại bỏ một gói RPM từ Linux?

- A. rm-rf
- B. rpm-m
- C. rpm-remove
- **D. rpm-e**

> **Đáp án đúng:** **D.** rpm-e
> *Căn cứ:* Trong trình quản lý gói `rpm`, tùy chọn `-e` (`--erase`) dùng để gỡ bỏ gói phần mềm; lệnh chuẩn thực tế cần có khoảng trắng là `rpm -e <tên_gói>` (`rpm-e` trong đề bị gõ dính thiếu dấu cách).

### Câu 56

Để ghi chú trong đoạn mã vỏ (shell), người lập trình sử dụng cách sau

- **A. #Đây là đoạn ghi chú**
- B. !Đây là đoạn ghi chú
- C. //Đây là đoạn ghi chú
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** #Đây là đoạn ghi chú
> *Căn cứ:* Trong shell script (`sh`/`bash`), dấu `#` bắt đầu một chú thích (comment) kéo dài đến hết dòng (`//` dùng trong C/Java/JS).

### Câu 57

Để xem hướng dẫn cách dùng lệnh ls, ta thực hiện lệnh:

- A. help ls
- B. list ls
- **C. man ls**
- D. doc ls

> **Đáp án đúng:** **C.** man ls
> *Căn cứ:* Lệnh `man` (manual) dùng để tra cứu trang hướng dẫn chi tiết của lệnh trong Unix/Linux, nên `man ls` hiển thị tài liệu hướng dẫn lệnh `ls`.

### Câu 58

Ký hiệu nào sau đây cho biết kết quả thực hiện của câu lệnh vỏ

- A. `$`
- **B. ?**
- C. !
- D. ~

> **Đáp án đúng:** **B.** ?
> *Căn cứ:* Trong Shell Linux, biến đặc biệt `$?` lưu mã trạng thái thoát (exit status: `0` là thành công, khác `0` là lỗi) của câu lệnh vừa chạy gần nhất [Đề gốc chọn A. `$`].

### Câu 59

Trên mỗi ổ đĩa cứng, người quản trị Linux cần phải gán thư mục gốc cho các ổ đĩa này

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Linux chỉ có một thư mục gốc duy nhất là `/`; các ổ đĩa hoặc phân vùng bổ sung được gắn kết (mount) vào các thư mục con trong cây thư mục `/` chứ không gán thư mục gốc riêng cho từng ổ đĩa.

### Câu 60

Với máy tính có 4GB bộ nhớ chính, dung lượng phân vùng swap nên có

- **A. 4GB**
- B. 6GB
- C. 8GB
- D. 16GB

> **Đáp án đúng:** **A.** 4GB
> *Căn cứ:* Theo khuyến nghị chuẩn của Red Hat/Linux đối với máy có RAM từ 2GB–8GB, dung lượng phân vùng swap nên bằng dung lượng RAM (`4GB`) [Đề gốc chọn C. 8GB theo quy tắc cũ 2×RAM].

### Câu 61

Câu lệnh soạn thảo file cấu hình dhcpd.conf

- A. vm dhcpd.conf
- B. edit dhcpd.conf
- C. notepad dhcpd.conf
- **D. nano dhcpd.conf**

> **Đáp án đúng:** **D.** nano dhcpd.conf
> *Căn cứ:* `nano` là trình soạn thảo văn bản dòng lệnh chuẩn trên Linux; `notepad` thuộc Windows, `edit` thuộc MS-DOS, còn `vm` không phải trình soạn thảo (`vi`/`vim` mới đúng).

### Câu 62

Giao thức Internet dùng cho dịch vụ kết nối thiết bị đầu cuối từ xa

- A. UDP
- B. RAS
- C. FTP
- **D. TELNET**

> **Đáp án đúng:** **D.** TELNET
> *Căn cứ:* TELNET là giao thức tầng ứng dụng dùng để kết nối và điều khiển phiên thiết bị đầu cuối (terminal) từ xa qua mạng (`FTP` truyền tệp, `UDP` là giao thức giao vận, `RAS` là dịch vụ truy cập từ xa).

### Câu 63

Puppet là bộ phần mềm hỗ trợ việc quản trị cấu hình hệ thống dành riêng cho Linux

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Puppet là công cụ quản trị cấu hình tự động đa nền tảng, hỗ trợ cả Linux, các hệ điều hành Unix/macOS và Windows chứ không chỉ dành riêng cho Linux.

### Câu 64

Trong Linux thư mục ngầm định chứa các file và thư mục riêng của người dùng là

- A. /user
- **B. /home**
- C. /users
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **B.** /home
> *Căn cứ:* Theo chuẩn cấu trúc thư mục FHS của Linux, `/home` là thư mục mặc định chứa thư mục cá nhân (`/home/<username>`) của người dùng thông thường.

### Câu 65

Để đảm bảo hiệu năng hoạt động, giao diện đồ họa người dùng của HĐH Linux được cài đặt vào:

- A. Nhân (kernel)
- **B. Ứng dụng người dùng (application programs)**
- C. Phần cứng (hard ware)
- D. Vỏ (shell)

> **Đáp án đúng:** **B.** Ứng dụng người dùng (application programs)
> *Căn cứ:* Trong kiến trúc Linux, giao diện đồ họa người dùng (X11/Wayland, GNOME, KDE...) chạy ở không gian người dùng dưới dạng các ứng dụng (application programs) chứ không tích hợp vào nhân (kernel), giúp hệ thống gọn nhẹ và ổn định.

### Câu 66

Để xem các thông tin về bảng routing trong hệ thống Linux ta sử dụng lệnh nào trong các lệnh sau đây

- A. ifconfig
- B. netstat -nr
- C. route –n
- **D. b và c đúng**

> **Đáp án đúng:** **D.** b và c đúng
> *Căn cứ:* Cả `netstat -nr` (`-r` xem bảng định tuyến, `-n` hiển thị dạng số IP) và `route -n` đều dùng để xem bảng định tuyến trên Linux (`ifconfig` chỉ quản lý cấu hình giao diện mạng).

### Câu 67

Để thay đổi tên đăng nhập của tài khoản “user” thành “newuser”, ta dùng lệnh?

- A. userchange –name newuser user
- B. passwd –n newuser user
- **C. usermode –l newuser user**
- D. usermode –m user newuser

> **Đáp án đúng:** **C.** usermode –l newuser user
> *Căn cứ:* Lệnh chuẩn thực tế trong Linux để đổi tên đăng nhập của tài khoản là `usermod -l newuser user` (tùy chọn `-l` / `--login`); phương án C bị lỗi đánh máy `usermode` (thừa chữ `e`) và dấu gạch `–l`.

### Câu 68

Dấu đợi lệnh… cho người dùng quản trị

- **A. #**
- B. `$`
- C. %
- D. &

> **Đáp án đúng:** **A.** #
> *Căn cứ:* Theo quy ước mặc định của shell Unix/Linux, dấu nhắc lệnh `#` biểu thị người dùng quản trị (`root`), còn `$` biểu thị người dùng thông thường.

### Câu 69

Khi tạo một tài khoản người dùng, thông tin nào bắt buộc phải được cung cấp?

- A. Tên đầy đủ (Full Name)
- **B. Tên đăng nhập**
- C. Mã nhận diện tài khoản (UID)
- D. Shell

> **Đáp án đúng:** **B.** Tên đăng nhập
> *Căn cứ:* Khi tạo tài khoản (vd: useradd), thông tin bắt buộc duy nhất là tên đăng nhập. UID được hệ thống tự cấp nếu không khai báo; tên đầy đủ và shell là tùy chọn (shell có giá trị mặc định).

### Câu 70

Lệnh nào sau đây dùng để chuyển sang người dùng khác

- A. #man
- B. #hostName
- **C. #su**
- D. #lilo

> **Đáp án đúng:** **C.** #su
> *Căn cứ:* Lệnh `su` (switch user / substitute user) dùng để chuyển sang phiên làm việc của tài khoản người dùng khác (mặc định là `root` nếu không truyền tên tài khoản).

### Câu 71

Linux dựa trên nền tảng của hệ điều hành…

- A. MS DOS
- B. WINDOW XP
- **C. UNIX**
- D. WINDOW SERVER 2003

> **Đáp án đúng:** **C.** UNIX
> *Căn cứ:* Nhân Linux được xây dựng dựa trên kiến trúc, thiết kế và chuẩn giao diện lập trình POSIX của hệ điều hành UNIX.

### Câu 72

Khai báo default gw 172.16.8.2 cho 1 máy Linux sử dụng lệnh nào:

- A. route add –net default gw 172.16.8.2
- **B. route add –net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2**
- C. route add –net 0.0.0.0 netmask 255.255.255.255 gw 172.16.8.2
- D. Câu a và b đúng

> **Đáp án đúng:** **B.** route add –net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2
> *Căn cứ:* Tương tự Câu 13, trong tiện ích `route` của Linux không được viết `-net` trước từ khóa `default` (phải viết `route add default gw 172.16.8.2`), nên câu a sai cú pháp; chỉ b (`-net 0.0.0.0 netmask 0.0.0.0`) là hợp lệ [Đề gốc chọn D. Câu a và b đúng].

### Câu 73

NAGIOS là bộ phần mềm mã nguồn mở, được thiết kế để chạy trên nền Linux, cho phép

- A. Giám sát hạ tầng hệ thống và mạng
- B. Giám sát các tài nguyên trên máy trạm
- C. Giám sát các dịch vụ mạng
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Nagios là hệ thống giám sát mã nguồn mở chạy trên Linux, cho phép giám sát toàn diện hạ tầng mạng, các dịch vụ mạng (HTTP, DNS, SSH, SMTP...) và tài nguyên hệ thống trên máy chủ/máy trạm.

### Câu 74

Để thiết lập địa chỉ IP cho một máy Linux ta sử dụng lệnh nào trong các lệnh sau đây

- A. ipconfig
- **B. ifconfig**
- C. netstat
- D. route

> **Đáp án đúng:** **B.** ifconfig
> *Căn cứ:* Lệnh `ifconfig` dùng để cấu hình địa chỉ IP, subnet mask và bật/tắt giao diện mạng trên Linux (`ipconfig` là lệnh của Windows, `netstat` xem kết nối/port, `route` chỉnh bảng định tuyến).

### Câu 75

Để hệ thống Linux hỗ trợ đa người dùng, cần khởi tạo hệ thống chạy ở cấp độ

- A. 0
- B. 1
- **C. 2**
- D. Khách

> **Đáp án đúng:** **C.** 2
> *Căn cứ:* Trong SysV init của Linux, Run level `0` là tắt máy, `1` là chế độ đơn người dùng (single-user), còn từ Run level `2` trở lên (`2`, `3`, `5`) hệ thống hỗ trợ chế độ đa người dùng (multi-user).

### Câu 76

Câu lệnh để xóa file trong Linux

- A. del
- **B. rm**
- C. erase
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** rm
> *Căn cứ:* Lệnh `rm` (remove) dùng để xóa tệp trong Linux/Unix (`del` và `erase` là lệnh của DOS/Windows).

### Câu 77

Chương trình soạn thảo nào sau đây không sử dụng giao diện đồ hoạ

- A. emacs
- B. latex
- **C. vi**
- D. kword

> **Đáp án đúng:** **C.** vi
> *Căn cứ:* `vi` là trình soạn thảo văn bản thuần giao diện dòng lệnh (console/terminal); `emacs` có giao diện đồ họa, `kword` là trình xử lý văn bản đồ họa của KDE, còn `latex` là hệ thống sắp chữ tài liệu.

### Câu 78

FSF là chữ viết tắt của

- A. Free Software First
- **B. Free Software Foundation**
- C. Free Software File
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Free Software Foundation
> *Căn cứ:* FSF là viết tắt của Free Software Foundation (Quỹ Phần mềm Tự do), tổ chức do Richard Stallman sáng lập năm 1985 để bảo trợ dự án GNU và phong trào phần mềm tự do.

### Câu 79

Tác giả của phiên bản hệ điều hành Linux đầu tiên là ?

- A. Bill Gates
- **B. Linus Torvalds**
- C. Alan Turing
- D. Pascal

> **Đáp án đúng:** **B.** Linus Torvalds
> *Căn cứ:* Linus Torvalds là người viết và phát hành phiên bản nhân Linux đầu tiên (v0.01) vào năm 1991.

### Câu 80

Dấu đợi lệnh…. cho người dùng không phải là quản trị

- A. #
- **B. `$`**
- C. %
- D. &

> **Đáp án đúng:** **B.** `$`
> *Căn cứ:* Trong shell Unix/Linux, dấu nhắc lệnh mặc định `$` biểu thị tài khoản người dùng thông thường (không phải `root` — tài khoản quản trị dùng dấu `#`).

### Câu 81

Hệ thống Linux có mấy Run Level chính

- **A. Có 7 Run Level**
- B. Có 6 Run Level
- C. Có 5 Run Level
- D. Có 4 Run Level

> **Đáp án đúng:** **A.** Có 7 Run Level
> *Căn cứ:* Hệ thống SysV init của Linux có 7 Run level chính được đánh số từ `0` đến `6` (0: halt, 1: single-user, 2–3: multi-user text, 4: tùy biến/chưa dùng, 5: multi-user có đồ họa X11, 6: reboot).
