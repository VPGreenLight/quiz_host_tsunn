# Chương 6: Cài đặt và quản trị các thành phần cơ bản của Linux/Unix (107 câu)

## Chương 6: Cài đặt và quản trị các thành phần cơ bản của Linux/Unix

### Câu 1

Lệnh nào tương đương với lệnh sau “mkdir –p /file/doc/priv”?

- **A. mkdir –parent /priv/doc/file**
- B. mkdir /file /doc /priv
- C. mkdir /priv /doc /file
- D. mkdir –p /priv/doc/file

> **Đáp án đúng:** **A.** mkdir –parent /priv/doc/file
> *Căn cứ:* Tùy chọn `-p` của `mkdir` tương đương với `--parents` (tạo tự động các thư mục cha chưa tồn tại); lệnh chuẩn là `mkdir --parents /file/doc/priv` (đề gốc ở phương án A có lỗi đánh máy thiếu chữ `s` ở `–parent` và đảo ngược thứ tự đường dẫn thành `/priv/doc/file`).

### Câu 2

Khi áp dụng Quota cho thư mục nào thì thư mục đó phải là một …

- **A. Partition**
- B. Group
- C. User
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Partition
> *Căn cứ:* Trong Linux, hạn ngạch đĩa (disk quota) chỉ được thiết lập ở cấp hệ thống tệp/phân vùng (`Partition`) thông qua tùy chọn gắn kết trong `/etc/fstab`, không áp dụng trực tiếp cho thư mục đơn lẻ.

### Câu 3

Dòng thông tin cấu hình "/dev/sda1 / ext4 defaults" cho biết

- **A. Phân vùng thứ nhất được gắn vào thư mục gốc**
- B. Hệ thống file được dùng là hệ thống file mở rộng của Linux
- C. Mặc định người dùng bình thường không được phép truy nhập vào phân vùng này.
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** Phân vùng thứ nhất được gắn vào thư mục gốc
> *Căn cứ:* Trong `/etc/fstab`, `/dev/sda1` là phân vùng thứ nhất của ổ đĩa SATA/SCSI đầu tiên và `/` là điểm gắn kết vào thư mục gốc (lưu ý phương án B về `ext4` là hệ thống tệp mở rộng của Linux cũng đúng về mặt kỹ thuật, nhưng giữ A theo bộ đáp án gốc vì D là `Không lựa chọn nào đúng`).

### Câu 4

Điều nào sau đây sẽ cải thiện khả năng của bạn để cung cấp hỗ trợ cho người sử dụng?

- A. Tạo thư mục chứa các hướng dẫn để sử dụng tất cả các ứng dụng được cài đặt.
- **B. Bất cứ khi nào một người dùng có một vấn đề nên sửa chữa nó**
- C. Sử dụng nhiều kỹ thuật, ngôn ngữ càng tốt khi giải thích những gì đã đi sai.
- D. Tất cả đều không đúng

> **Đáp án đúng:** **B.** Bất cứ khi nào một người dùng có một vấn đề nên sửa chữa nó
> *Căn cứ:* Trong hỗ trợ người dùng, việc tiếp nhận và xử lý kịp thời các sự cố phát sinh giúp đảm bảo công việc thông suốt và nâng cao chất lượng hỗ trợ (tránh lạm dụng thuật ngữ kỹ thuật gây khó hiểu như phương án C).

### Câu 5

Để tắt máy chạy Linux từ dòng lệnh ta có thể dùng câu lệnh

- A. shutdown 0
- B. restart 0
- **C. init 0**
- D. reboot 0

> **Đáp án đúng:** **C.** init 0
> *Căn cứ:* Runlevel `0` trong SysVinit của Linux quy định trạng thái tắt máy (`halt`/`poweroff`), nên dùng lệnh `init 0`; các lệnh `restart 0`, `reboot 0` không hợp lệ và `shutdown 0` không phải cú pháp chuẩn.

### Câu 6

Bạn có một máy tính và đang cài Windows98 và muốn cài thêm Linux trên đó song bạn không còn đủ không gian đĩa cứng để cài đặt. Bằng cách nào tối ưu nhất bạn có thể thực hiện công việc trên

- **A. Sử dụng Disk Manager để thay đổi lại kích thước (resize ) của partition chứa Windows 98.**
- B. Phân hoạch lại đĩa cứng từ đầu; cài lại Windows 98 và sau đó cài Linux.
- C. Không thể cài Windows 98 và Linux trên cùng một máy tính.
- D. Tạo một directory trong Windows 98 và cài Linux vào directory này.

> **Đáp án đúng:** **A.** Sử dụng Disk Manager để thay đổi lại kích thước (resize ) của partition chứa Windows 98.
> *Căn cứ:* Dùng công cụ quản lý phân vùng (Disk Manager) để thu nhỏ (`resize`) phân vùng Windows 98 hiện có nhằm tạo vùng trống chưa phân bổ để cài thêm Linux là giải pháp tối ưu giúp giữ nguyên hệ điều hành và dữ liệu cũ.

### Câu 7

Để liệt kê các file ẩn trong thư mục hiện hành theo ta dùng lệnh ls với tham số

- A. –b
- **B. –a**
- C. –l
- D. –n

> **Đáp án đúng:** **B.** –a
> *Căn cứ:* Tham số `-a` (`--all`) của lệnh `ls` dùng để liệt kê tất cả các tệp và thư mục bao gồm cả tệp ẩn (bắt đầu bằng dấu `.`); `-l` xem chi tiết, `-n` hiển thị UID/GID dạng số, `-b` thoát ký tự không in được.

### Câu 8

Làm thế nào để đọc một đĩa mềm trong Linux

- **A. mount /dev/fd0**
- B. mount /dev/cdrom
- C. Không cần làm gì cả, chỉ việc đọc từ ổ a:
- D. cd /mnt/floppy

> **Đáp án đúng:** **A.** mount /dev/fd0
> *Căn cứ:* Trong Linux, ổ đĩa mềm đầu tiên được đại diện bởi tệp thiết bị `/dev/fd0` và cần được gắn kết bằng lệnh `mount /dev/fd0` trước khi truy cập đọc dữ liệu.

### Câu 9

Tập tin script nào chứa khai báo định tuyến?

- A. /etc/sysconfig/network
- B. /etc/sysconfig/route
- **C. /etc/sysconfig/static-routes**
- D. /etc/sysconfig/network-scripts/routes

> **Đáp án đúng:** **C.** /etc/sysconfig/static-routes
> *Căn cứ:* Trên các bản phân phối họ Red Hat/CentOS truyền thống, tệp `/etc/sysconfig/static-routes` chứa khai báo các tuyến định tuyến tĩnh được nạp khi khởi động mạng.

### Câu 10

Để khóa tài khoản “user”, ta dùng lệnh?

- A. usermod –L user
- B. passwd –l user
- C. A và B đều sai
- **D. A và B đều đúng**

> **Đáp án đúng:** **D.** A và B đều đúng
> *Căn cứ:* Cả `usermod -L user` và `passwd -l user` đều thêm dấu `!` vào đầu chuỗi mật khẩu băm trong `/etc/shadow` để khóa tài khoản `user`.

### Câu 11

Bạn Dung có username là sapa. Bạn ấy nói rằng quên mật khẩu đăng nhập. Lệnh nào sẽ giúp bạn Dung reset lại mật khẩu của mình.

- A. passwd Dung
- B. resetpassw
- C. su sapa
- **D. passwd sapa**

> **Đáp án đúng:** **D.** passwd sapa
> *Căn cứ:* Quản trị viên dùng lệnh `passwd <username>` (cụ thể là `passwd sapa`) để đặt lại mật khẩu cho tài khoản có tên đăng nhập `sapa` (không dùng tên riêng `Dung`).

### Câu 12

Để sao chép tất cả nội dung có trong thư mục /dir vào thư mục /tmp, thi hành lệnh:

- A. cp –r /dir/* /tmp
- **B. cp –a /dir/* /tmp**
- C. cp --parents /dir/* /tmp
- D. Tất cả đều đúng

> **Đáp án đúng:** **B.** cp –a /dir/* /tmp
> *Căn cứ:* `cp --parents` không kèm `-r` sẽ bỏ qua các thư mục con và tạo thêm cấp `/tmp/dir/...` nên D sai; `cp -a` (archive) sao chép đệ quy toàn bộ nội dung đồng thời bảo toàn quyền, thuộc tính và liên kết mềm `[Đề gốc chọn D. Tất cả đều đúng]`.

### Câu 13

Điều gì xảy ra với một tiến trình khi ta kill tiến trình cha của nó

- **A. Không có gì ảnh hưởng**
- B. Tiến trình con sẽ chết theo
- C. Chương trình sẽ đọc lại file cấu hình
- D. Sẽ có một tiến trình con mới sinh ra

> **Đáp án đúng:** **A.** Không có gì ảnh hưởng
> *Căn cứ:* Trên Linux/Unix, khi tiến trình cha bị kết thúc độc lập, tiến trình con không tự chết mà trở thành tiến trình mồ côi (orphan) được `init`/`systemd` (`PID 1`) tiếp nhận quản lý `[Đề gốc chọn B. Tiến trình con sẽ chết theo]`.

### Câu 14

Phần mềm quản lý khởi động khi cài Ubuntu 14.0 là

- A. Boot
- **B. Grub**
- C. Init
- D. Upstart

> **Đáp án đúng:** **B.** Grub
> *Căn cứ:* Ubuntu (bao gồm bản 14.04) sử dụng `GRUB` (GRand Unified Bootloader) làm trình quản lý khởi động mặc định; `Init` và `Upstart` là trình quản lý tiến trình/dịch vụ sau khi nhân khởi động.

### Câu 15

Lệnh nào dùng để liệt kê danh sách tất cả các tập tin có tên phần mở rộng không chứa các ký tự trong khoảng từ “x” đến “w” trong thư mục hiện hành

- A. ls *.!x | .!w
- **B. ls *.[!x-w]**
- C. ls ! *.[xz]
- D. ls *.[!xw]

> **Đáp án đúng:** **B.** ls *.[!x-w]
> *Căn cứ:* Trong globbing của shell, `[!x-w]` khớp một ký tự không nằm trong đoạn từ `x` đến `w`, nên `ls *.[!x-w]` tương ứng với yêu cầu đề bài (dù theo bảng mã ASCII khoảng `x-w` viết ngược thứ tự nhưng đây là đáp án chuẩn theo cú pháp đề gốc).

### Câu 16

Để chỉ liệt kê danh sách các tập tin có ký tự cuối cùng trong tên là “?” ở thư mục hiện hành, ta dùng lệnh?

- A. ls *?
- B. ls*\?
- **C. ls *[?]**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** ls *[?]
> *Căn cứ:* Trong shell, `?` là ký tự đại diện khớp 1 ký tự bất kỳ nên `ls *?` khớp mọi tên tệp, còn `ls*\?` thiếu khoảng trắng sau `ls`; chỉ `ls *[?]` đặt `?` trong ngoặc vuông mới khớp đúng ký tự `?` ở cuối tên tệp `[Đề gốc chọn D. Tất cả đều đúng]`.

### Câu 17

Thông tin nào trong file /etc/passwd cho biết không được lưu mật khẩu ở dạng không mã hóa

- A. Thông tin mã định danh người dùng điền bằng dấu x
- **B. Thông tin mật khẩu điền bằng dấu x**
- C. Thông tin mã của nhóm người dùng điền bằng dấu x
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Thông tin mật khẩu điền bằng dấu x
> *Căn cứ:* Ký tự `x` ở trường mật khẩu (trường thứ 2) trong `/etc/passwd` cho biết mật khẩu không lưu trực tiếp dạng rõ mà được mã hóa và tách sang lưu tại `/etc/shadow`.

### Câu 18

Tập tin nào chứa thông tin các file system đang được mount

- **A. /etc/mtab**
- B. /etc/mount.conf
- C. /etc/fstab
- D. /etc/modules.conf

> **Đáp án đúng:** **A.** /etc/mtab
> *Căn cứ:* `/etc/mtab` (hoặc `/proc/mounts`) lưu danh sách các hệ thống tệp hiện đang được gắn kết (mount); tệp `/etc/mount.conf` không tồn tại `[Đề gốc chọn B. /etc/mount.conf]`.

### Câu 19

Lệnh dùng liệt kê danh sách các tập tin có ký tự cuối cùng trong tên là ‘?’

- A. ls *?
- **B. ls *\?**
- C. ls `$?]`
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** ls *\?
> *Căn cứ:* Dấu `\` thoát ý nghĩa đại diện (wildcard) của `?`, giúp `ls *\?` chỉ liệt kê các tệp kết thúc bằng ký tự `?` thật sự (còn `ls *?` sẽ liệt kê mọi tệp có độ dài từ 1 ký tự trở lên) `[Đề gốc chọn A. ls *?]`.

### Câu 20

Mỗi thiết bị trong Linux là một tập tin lưu trong thư mục…

- A. /etc
- B. /mnt
- C. /home
- **D. /dev**

> **Đáp án đúng:** **D.** /dev
> *Căn cứ:* Theo cấu trúc cây thư mục Linux (FHS), thư mục `/dev` (devices) là nơi chứa các tệp thiết bị đại diện cho thiết bị phần cứng và ảo trong hệ thống.

### Câu 21

Tiến trình init:

- A. Luôn có PID = 1;
- B. Không thể kết thúc được
- C. Gọi khởi động các tiến trình khác
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Tiến trình `init` luôn có `PID = 1`, được nhân bảo vệ không thể kết thúc bằng tín hiệu thông thường và chịu trách nhiệm khởi chạy các tiến trình khác trong hệ thống.

### Câu 22

Lệnh nào dùng để xóa toàn bộ thư mục /dir

- A. rm –f /dir
- **B. rm –r /dir**
- C. rmdir /dir
- D. rmdir –p /dir

> **Đáp án đúng:** **B.** rm –r /dir
> *Căn cứ:* Lệnh `rm -r /dir` (`--recursive`) dùng để xóa đệ quy thư mục `/dir` cùng toàn bộ nội dung bên trong; `rmdir` chỉ xóa được thư mục rỗng và `rm -f` không xóa được thư mục nếu thiếu `-r`.

### Câu 23

Để đảm bảo hiệu năng hoạt động, giao diện đồ họa người dùng của hệ điều hành Linux được cài đặt vào:

- A. Phần cứng (hard ware)
- **B. Ứng dụng người dùng (application programs)**
- C. Nhân (kernel)
- D. Vỏ (shell)

> **Đáp án đúng:** **B.** Ứng dụng người dùng (application programs)
> *Căn cứ:* Giao diện đồ họa (X Window/Desktop Environment) trong Linux chạy ở tầng ứng dụng người dùng (user space), tách biệt khỏi nhân (kernel) để đảm bảo ổn định và hiệu năng hệ thống.

### Câu 24

Câu lệnh tạo mới người dùng trong Linux

- **A. useradd**
- B. mkuser
- C. newuser
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** useradd
> *Căn cứ:* `useradd` là câu lệnh chuẩn trên Linux dùng để tạo mới tài khoản người dùng; `mkuser` và `newuser` không phải lệnh chuẩn tạo một tài khoản đơn lẻ trên Linux.

### Câu 25

Thêm người dùng TEST vào trong Linux sử dụng câu lệnh

- A. adduser -a TEST
- **B. useradd TEST**
- C. useradd TEST > /etc/passwd
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** useradd TEST
> *Căn cứ:* Cú pháp chuẩn để tạo mới tài khoản `TEST` là `useradd TEST`; lệnh `adduser` không dùng tham số `-a` và không chuyển hướng đầu ra trực tiếp vào `/etc/passwd`.

### Câu 26

Lệnh nào thay đổi chủ sở hữu của file `int1487.txt` thành `cuongnh` và nhóm sở hữu là `d22at` ?

- A. `chown d22at cuongnh int1487.txt`
- B. `chown cuongnh d22at int1487.txt`
- C. `chown d22at:cuongnh int1487.txt`
- **D. `chown cuongnh:d22at int1487.txt`**

> **Đáp án đúng:** **D.** `chown cuongnh:d22at int1487.txt`
> *Căn cứ:* Cú pháp lệnh `chown` là `chown <user>:<group> <file>`, do đó để đặt chủ sở hữu `cuongnh` và nhóm `d22at` ta dùng `chown cuongnh:d22at int1487.txt`.

### Câu 27

Câu lệnh Linux nào cho phép sao lưu hệ thống file và thư mục

- A. backup
- B. gz
- C. archive
- **D. tar**

> **Đáp án đúng:** **D.** tar
> *Căn cứ:* `tar` (Tape Archive) là tiện ích chuẩn trên Linux/Unix dùng để đóng gói và sao lưu hệ thống tệp cùng cấu trúc thư mục thành tệp lưu trữ.

### Câu 28

Trong trình soạn thảo vi, để chuyển về chế độ lệnh, ta nhấn:

- **A. ESC**
- B. INS
- C. Ctrl + Shift
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** ESC
> *Căn cứ:* Trong trình soạn thảo `vi`, nhấn phím `ESC` để thoát khỏi chế độ nhập liệu (Insert mode) và quay trở về chế độ lệnh (Command/Normal mode).

### Câu 29

Điều nào sau đây không thể được thực hiện với lệnh cat?

- A. Tạo một tập tin mới.
- B. Hiển thị các nội dung của một tập tin.
- **C. Thay đổi nội dung của một tập tin.**
- D. Gắn thêm thông tin cho các tập tin khác.

> **Đáp án đúng:** **C.** Thay đổi nội dung của một tập tin.
> *Căn cứ:* Lệnh `cat` dùng để tạo mới, hiển thị hoặc nối ghép nội dung tệp qua chuyển hướng (`>`, `>>`), không dùng để chỉnh sửa trực tiếp từng phần nội dung bên trong tệp như trình soạn thảo.

### Câu 30

“/doc” là một thư mục, lệnh nào sai trong các lệnh dưới đây?

- A. ln –s /doc mydoc
- **B. ln /doc mydoc**
- C. rm –rf /doc
- D. cp –s /doc mydoc

> **Đáp án đúng:** **B.** ln /doc mydoc
> *Căn cứ:* Lệnh `ln` không có tham số `-s` sẽ tạo liên kết cứng (hard link), nhưng hệ thống tệp Linux không cho phép tạo hard link trỏ tới thư mục (`/doc`), chỉ tạo được liên kết mềm (`ln -s` hoặc `cp -s`).

### Câu 31

Câu lệnh dùng để in các tài liệu từ hàng đợi trong Linux

- A. lpd
- B. prn -q
- **C. lpr**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** lpr
> *Căn cứ:* `lpr` là câu lệnh người dùng gửi tài liệu vào hàng đợi in để in ra máy in, còn `lpd` (Line Printer Daemon) là tiến trình dịch vụ chạy nền `[Đề gốc chọn A. lpd]`.

### Câu 32

Để chuyển về thư mục chủ của người dùng hiện hành, ta dùng lệnh?

- A. pwd
- **B. cd ~**
- C. cd ..
- D. cd /home

> **Đáp án đúng:** **B.** cd ~
> *Căn cứ:* Ký hiệu `~` đại diện cho thư mục chủ (`$HOME`) của người dùng hiện hành, vì vậy lệnh `cd ~` đưa người dùng về thư mục chủ.

### Câu 33

Lệnh _________ trong chương trình soạn thảo vi cho phép copy nội dung của dòng tại vị trí con trỏ.

- A. copy
- **B. yy**
- C. `y$`
- D. 3cw

> **Đáp án đúng:** **B.** yy
> *Căn cứ:* Trong `vi`, tổ hợp phím `yy` (yank line) sao chép toàn bộ nội dung dòng tại vị trí con trỏ; `y$` chỉ sao chép từ con trỏ đến cuối dòng, còn `3cw` xóa để sửa 3 từ.

### Câu 34

Để kill hết các tiến trình có tên là vi ta dùng lệnh nào

- A. kill –9 vi
- B. kill –HUP vi
- C. killall –HUP vi
- **D. killall –9 vi**

> **Đáp án đúng:** **D.** killall –9 vi
> *Căn cứ:* `killall` gửi tín hiệu tới toàn bộ các tiến trình có tên khớp với tên chỉ định (`vi`), kết hợp `-9` (`SIGKILL`) để buộc kết thúc tất cả; lệnh `kill` chỉ nhận `PID`.

### Câu 35

Để thiết lập thuộc tính cho một tập tin hello.sh với các yêu cầu sau: - Chủ sở hữu được quyền đọc ghi, nhóm được đọc, thực thi, other chỉ đọc thì ta làm lệnh nào dưới đây.

- A. chmod 665
- **B. chmod 654**
- C. chmod 653
- D. chmod 754

> **Đáp án đúng:** **B.** chmod 654
> *Căn cứ:* Chủ sở hữu đọc + ghi (`rw-` = 4+2 = 6), nhóm đọc + thực thi (`r-x` = 4+1 = 5), người khác chỉ đọc (`r--` = 4), ghép thành quyền bát phân `654` (`chmod 654`).

### Câu 36

Trình điều khiển riêng là

- A. chương trình do nhà sản xuất cung cấp riêng
- B. chương trình không tuân theo tiêu chuẩn mã mở
- C. chương trình không đi kèm với phần nhân của Linux
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Trình điều khiển riêng (proprietary driver) do nhà sản xuất phần cứng phát hành riêng, thường là mã đóng (không tuân theo chuẩn mã nguồn mở) và không đi kèm sẵn trong nhân Linux.

### Câu 37

Lệnh nào để xóa tập tin có tên là “-abc”

- A. rm –f –abc
- B. rm –i –abc
- **C. rm -- -abc**
- D. rm \ -abc

> **Đáp án đúng:** **C.** rm -- -abc
> *Căn cứ:* Dấu `--` báo cho lệnh `rm` biết đã hết phần tùy chọn, nên `-abc` được hiểu là tên tập tin (cũng có thể dùng `rm ./-abc`). Với A và B, `rm` hiểu `-abc` là tùy chọn; với D, tên tập tin thành `" -abc"` (có dấu cách đầu) nên không xóa được.

### Câu 38

Khi cài Linux không nhất thiết phải chỉ định thư mục gốc (root)

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Khi cài đặt Linux, bắt buộc phải chỉ định phân vùng gắn kết vào thư mục gốc `/` (root filesystem) để chứa toàn bộ cấu trúc hệ điều hành.

### Câu 39

Tập tin sau đây có thuộc tính như thế nào : -rwx--x--x hello.sh

- A. 077
- B. 644
- C. 755
- **D. 711**

> **Đáp án đúng:** **D.** 711
> *Căn cứ:* Quy đổi từng bộ 3 bit quyền từ `-rwx--x--x`: `rwx` = 4+2+1 = 7, `--x` = 1, `--x` = 1, tương ứng mã bát phân `711`.

### Câu 40

Lệnh nào dùng để xóa toàn bộ thư mục /dir?

- A. rm –f /dir
- **B. rm –r/dir**
- C. rmdir/dir
- D. rmdir –p/dir

> **Đáp án đúng:** **B.** rm –r/dir
> *Căn cứ:* Lệnh chuẩn để xóa đệ quy toàn bộ thư mục là `rm -r /dir` (phương án B trong đề gốc bị lỗi đánh máy thiếu khoảng trắng thành `rm –r/dir`).

### Câu 41

Câu lệnh hiển thị các thông tin về các chương trình đang chạy

- **A. ps**
- B. proid
- C. tsklst
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** ps
> *Căn cứ:* Lệnh `ps` (process status) hiển thị thông tin các tiến trình/chương trình đang chạy trên Linux; `proid` và `tsklst` không phải lệnh chuẩn của Linux.

### Câu 42

Câu lệnh liệt kê các thư mục và file ẩn trong Linux

- A. ls -l
- **B. ls -a**
- C. ls -h
- D. ls -d

> **Đáp án đúng:** **B.** ls -a
> *Căn cứ:* Lệnh `ls -a` liệt kê tất cả các tệp và thư mục trong thư mục hiện hành, bao gồm cả các tệp ẩn bắt đầu bằng dấu chấm (`.`).

### Câu 43

Dịch vụ máy chủ nào dùng với gói phần mềm BIND

- A. httpd
- B. dnsd
- **C. named**
- D. dhcpd

> **Đáp án đúng:** **C.** named
> *Căn cứ:* BIND là phần mềm máy chủ DNS trên Linux; tiến trình/dịch vụ của nó tên là named. httpd là máy chủ web Apache, dhcpd là máy chủ DHCP, còn dnsd không phải dịch vụ của BIND.

### Câu 44

Sau khi Dung rời khỏi công ty, bạn dùng lệnh userdel Dung để xoá user này. Mẩu tin của user này trong file /etc/passwd bị xoá, tuy vậy, trong home directory có thể vẫn còn thư mục của user này. Bạn có thể dùng lệnh nào sau đây để khẳng định home directory cũng đã bị xoá?

- A. userdel –m Dung
- B. userdel –u Dung
- C. userdel –l Dung
- **D. userdel –r Dung**

> **Đáp án đúng:** **D.** userdel –r Dung
> *Căn cứ:* Tham số `-r` (`--remove`) trong lệnh `userdel -r Dung` xóa cả tài khoản lẫn thư mục chính (`home directory`) và hộp thư của người dùng đó.

### Câu 45

Để chấm dứt việc thực hiện của chương trình đang chạy, người dùng dùng câu lệnh

- A. stop -mã_id_chương_trình
- B. shutdown -mã_id_chương_trình
- **C. kill -mã_id**
- D. halt -mã_id_chương_trình

> **Đáp án đúng:** **C.** kill -mã_id
> *Căn cứ:* Lệnh chuẩn để gửi tín hiệu kết thúc một tiến trình đang chạy là `kill <mã_id>` (hoặc `kill -9 <mã_id>`; trong đề gốc phương án C viết gọn thành `kill -mã_id`).

### Câu 46

Để xem nội dung một tập tin văn bản trong Linux ta có thể dùng lệnh nào sau đây

- A. cat
- B. less
- C. more
- **D. cả 3 lệnh trên**

> **Đáp án đúng:** **D.** cả 3 lệnh trên
> *Căn cứ:* Cả `cat` (in toàn bộ), `more` và `less` (xem theo trang) đều là các lệnh dùng để xem nội dung tập tin văn bản trong Linux.

### Câu 47

Để cho phép người dùng cùng nhóm truy nhập vào thư mục chia sẻ và loại trừ các người dùng khác, người dùng Linux sử dụng câu lệnh

- A. chmod 777 /home/shared
- B. chmod 755 /home/shared
- **C. chmode 750 /home/shared**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** chmode 750 /home/shared
> *Căn cứ:* Quyền `750` (`rwxr-x---`) cho phép chủ sở hữu toàn quyền (`7`), người dùng cùng nhóm đọc và truy nhập thư mục (`5`), còn người khác không có quyền gì (`0`); lệnh chuẩn là `chmod 750 /home/shared` (đề gốc gõ nhầm thành `chmode`).

### Câu 48

Tập tin /etc/password chứa thông tin gì của users hệ thống

- A. Chứa profile của người dùng
- **B. Chứa uid, gid, home directory, shell**
- C. Chứa password của người dùng
- D. Chứa tập shadow của người dùng

> **Đáp án đúng:** **B.** Chứa uid, gid, home directory, shell
> *Căn cứ:* Tệp chuẩn trên Linux là `/etc/passwd` (đề gốc ghi nhầm thành `/etc/password`), chứa các thông tin tài khoản như `UID`, `GID`, `home directory` và `shell` đăng nhập.

### Câu 49

Để chuyển sang một thư mục khác ta dùng lệnh

- A. Lệnh cdir
- **B. Lệnh cd**
- C. Lệnh mkdir
- D. Lệnh dir

> **Đáp án đúng:** **B.** Lệnh cd
> *Căn cứ:* Lệnh `cd` (Change Directory) dùng để chuyển thư mục làm việc hiện hành sang một thư mục khác.

### Câu 50

Chọn đáp án đúng nhất để tắt máy chạy HĐH Linux từ dòng lệnh ta có thể dùng câu lệnh:

- A. `shutdown 0`
- B. `sudo reboot 0`
- C. `sudo restart 0`
- **D. `sudo init 0`**

> **Đáp án đúng:** **D.** `sudo init 0`
> *Căn cứ:* Runlevel `0` trong Linux tương ứng với trạng thái tắt máy (halt/poweroff), do đó `sudo init 0` dùng để tắt máy tính.

### Câu 51

Để chép một file /tmp/hello.txt vào thư mục /tmp/hello/ ta phải thực hiện theo lệnh nào sau đây:

- A. copy /tmp/hello.txt /tmp/hello/
- **B. cp /tmp/hello.txt /tmp/hello**
- C. cp /tmp/hello /tmp/hello
- D. cp /tep/hello.txt /hello

> **Đáp án đúng:** **B.** cp /tmp/hello.txt /tmp/hello
> *Căn cứ:* Cú pháp sao chép tệp vào thư mục đích là `cp <nguồn> <đích>`, tức `cp /tmp/hello.txt /tmp/hello`; các phương án khác dùng sai tên lệnh (`copy`) hoặc sai đường dẫn nguồn.

### Câu 52

Để đọc nội dung một đĩa CD trong Linux ta phải làm thế nào ?

- **A. Phải mount trước**
- B. eject cdrom
- C. cd /mnt/cdrom
- D. Không đọc được CD rom

> **Đáp án đúng:** **A.** Phải mount trước
> *Căn cứ:* Trên Linux, thiết bị đĩa CD cần được gắn kết (`mount`) vào một điểm gắn kết trên cây thư mục trước khi đọc dữ liệu bên trong.

### Câu 53

File “/etc/sudoers” trong Linux dùng để làm gì ?

- **A. Quy định quyền truy nhập của người dùng đối với lệnh sudo**
- B. Kiểm soát truy nhập file hệ thống của tất cả người dùng
- C. Lưu thông tin đăng nhập của tất cả người dùng trong hệ thống
- D. Quản lý cấu hình truy nhập của hệ điều hành

> **Đáp án đúng:** **A.** Quy định quyền truy nhập của người dùng đối với lệnh sudo
> *Căn cứ:* Tệp `/etc/sudoers` lưu các quy tắc phân quyền, quy định người dùng hoặc nhóm nào được phép chạy lệnh nào thông qua `sudo`.

### Câu 54

Trong tập tin khai báo các tham số cho zone, bản ghi SOA:

- **A. Bắt buộc phải có**
- B. Được đặt tùy ý trong tập tin
- C. Được phép khai báo nhiều lần
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Bắt buộc phải có
> *Căn cứ:* Trong cấu hình DNS (BIND), mỗi tập tin vùng (zone file) bắt buộc phải có một bản ghi `SOA` (Start of Authority) ở đầu để khai báo máy chủ chủ quản và thông số đồng bộ vùng.

### Câu 55

Lệnh whereis là hữu ích trong việc tìm kiếm vị trí của một lệnh cũng như trang liên quan . Những bất lợi của việc sử dụng nó là gì?

- A. Bạn có thể cập nhật cơ sở dữ liệu whereis để giữ nó hiện tại.
- B. Vì nó tìm kiếm các cây thư mục toàn bộ, lệnh whereis có thể mất một số tiền và quá nhiều thời gian
- **C. Lệnh whereis chỉ được biết đến thư mục tìm kiếm mà khó mã hoá thành lệnh.**
- D. Lệnh whereis sẽ không tìm thấy file nguồn nằm trên hệ thống của bạn.

> **Đáp án đúng:** **C.** Lệnh whereis chỉ được biết đến thư mục tìm kiếm mà khó mã hoá thành lệnh.
> *Căn cứ:* Theo câu hỏi trắc nghiệm gốc tiếng Anh (*"whereis only searches known directories..."*), `whereis` chỉ tìm kiếm trong danh sách các thư mục chuẩn định sẵn nên bị hạn chế phạm vi tìm kiếm (phương án C bị dịch chưa sát nghĩa thành "khó mã hoá thành lệnh").

### Câu 56

Tập tin /etc/sysconfig/network có chứa thông tin về:

- **A. Tên máy tính và default gateway**
- B. Các thiết bị được sử dụng để kết nối mạng
- C. Các script dùng trong kết nối PPP và SLIP
- D. Trạng thái của mạng

> **Đáp án đúng:** **A.** Tên máy tính và default gateway
> *Căn cứ:* Trên hệ thống họ Red Hat/CentOS, `/etc/sysconfig/network` chứa cấu hình mạng toàn cục như tên máy tính (`HOSTNAME`) và cổng mặc định (`GATEWAY`).

### Câu 57

Câu lệnh thay đổi danh sách nhóm của người dùng

- **A. usermod**
- B. groupnew
- C. groupchg
- D. groupinf

> **Đáp án đúng:** **A.** usermod
> *Căn cứ:* Lệnh `usermod` (với tùy chọn `-g`, `-G`, `-aG`) dùng để thay đổi nhóm chính hoặc danh sách nhóm phụ của người dùng đã tồn tại.

### Câu 58

Tất cả các nhóm được liệt kê trong file /etc/group. Mỗi một nhóm được thể hiện trên một dòng. Hãy xác định trật tự đúng của các trường trên thực thể này:

- **A. groupname, password, GID, member list**
- B. GID, groupname, password, member list
- C. groupname, GID, password, member list
- D. GID, member list, groupname, password

> **Đáp án đúng:** **A.** groupname, password, GID, member list
> *Căn cứ:* Mỗi dòng trong tệp `/etc/group` biểu diễn một nhóm gồm 4 trường theo đúng thứ tự: `groupname:password:GID:member_list`.

### Câu 59

File nào xác định tất cả các user trên hệ thống của bạn

- **A. /etc/passwd**
- B. /etc/users
- C. /etc/password
- D. /etc/user.conf

> **Đáp án đúng:** **A.** /etc/passwd
> *Căn cứ:* Tệp `/etc/passwd` là tệp chuẩn xác định danh sách tất cả các tài khoản người dùng cục bộ trên hệ thống Linux.

### Câu 60

Lệnh nào sau đây dùng để tạo một người dùng mới trong HĐH Linux, sử dụng lệnh:

- A. `sudo usermod`
- B. `sudo newuser`
- **C. `sudo useradd`**
- D. `sudo usernew`

> **Đáp án đúng:** **C.** `sudo useradd`
> *Căn cứ:* `sudo useradd` dùng để tạo tài khoản người dùng mới trong Linux (còn `usermod` dùng để chỉnh sửa tài khoản đã tồn tại).

### Câu 61

Để kết thúc tiến trình có PID=1, ta thi hành lệnh:

- A. kill –15 1
- B. kill –9 1
- C. kill –p 1
- **D. Không có lệnh nào**

> **Đáp án đúng:** **D.** Không có lệnh nào
> *Căn cứ:* Nhân Linux bảo vệ đặc biệt tiến trình khởi tạo gốc `PID=1` (`init`/`systemd`), bỏ qua cả tín hiệu `SIGKILL` (`kill -9 1`) để ngăn sập hệ thống (kernel panic) `[Đề gốc chọn B. kill –9 1]`.

### Câu 62

Để sử dụng ổ cứng sda1 cho việc đọc ghi dữ liệu người dùng, người quản trị sử dụng câu lệnh: mount -o ro /dev/sda1 /home

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Tham số `-o ro` (`read-only`) gắn kết phân vùng ở chế độ chỉ đọc, không thể ghi dữ liệu; muốn vừa đọc vừa ghi phải dùng `-o rw` nên phát biểu là `Sai`.

### Câu 63

Bạn sử dụng lệnh sau useradd –m sapa song user sapa không đăng nhập vào được. Để đăng nhập được ta phải làm gì?

- **A. Cần đăng ký mật khẩu cho user sapa bằng lệnh passwd sapa**
- B. Phải tạo thư mục home cho sapa và tạo quyền cho phép truy cập.
- C. Bạn cần biên tập lại file /etc/passwd và đăng ký shell cho account sapa
- D. Tên người dùng nhỏ hơn 5 ký tự.

> **Đáp án đúng:** **A.** Cần đăng ký mật khẩu cho user sapa bằng lệnh passwd sapa
> *Căn cứ:* Lệnh `useradd -m sapa` tạo tài khoản và thư mục home nhưng tài khoản mới chưa được đặt mật khẩu (bị khóa đăng nhập), nên cần chạy `passwd sapa` để đăng ký mật khẩu.

### Câu 64

Người dùng Linux không thể truy nhập vào phân vùng ổ đĩa cứng khi phân vùng này sử dụng hệ thống file NTFS?

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Linux hoàn toàn có thể gắn kết và truy cập đọc/ghi phân vùng NTFS thông qua trình điều khiển `ntfs-3g` hoặc mô-đun nhân `ntfs3`, nên phát biểu phủ định trên là `Sai`.

### Câu 65

Để tạo tài khoản người dùng “abc” là thành viên của nhóm “group”, ta dùng lệnh:

- **A. useradd –g group abc**
- B. useradd –G group abc
- C. useradd –m group abc
- D. useradd group abc

> **Đáp án đúng:** **A.** useradd –g group abc
> *Căn cứ:* Tham số `-g` của lệnh `useradd` chỉ định nhóm chính (primary group) cho tài khoản mới tạo, do đó dùng `useradd -g group abc`.

### Câu 66

Để cho phép người dùng trong nhóm được chạy file.sh, khác nhóm thì không được ghi và chạy thì câu lệnh sẽ là

- A. chmod 755 file.sh
- B. chmod 555 file.sh
- **C. chmod u+x,o-wx file.sh**
- D. chmod u+x,o-w file.sh

> **Đáp án đúng:** **C.** chmod u+x,o-wx file.sh
> *Căn cứ:* `chmod 755` (`rwxr-xr-x`) vẫn cấp quyền chạy (`x`) cho người khác nhóm nên trái yêu cầu đề bài; câu lệnh dạng ký hiệu đúng là `chmod g+x,o-wx file.sh` (phương án C trong đề gốc bị lỗi đánh máy chữ `g+x` thành `u+x`) `[Đề gốc chọn A. chmod 755 file.sh]`.

### Câu 67

Để xem nội dung của tập tin văn bản, ta dùng lệnh:

- A. more
- B. less
- C. cat
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Cả `more`, `less` và `cat` đều được dùng để xem nội dung tập tin văn bản trên dòng lệnh Linux.

### Câu 68

Để theo dõi các chương trình sử dụng các tài nguyên của hệ thống một cách liên tục, người quản trị Linux có thể dùng lệnh

- **A. top**
- B. ps
- C. Cả hai lựa chọn đều đúng

> **Đáp án đúng:** **A.** top
> *Căn cứ:* Lệnh `top` theo dõi liên tục theo thời gian thực mức sử dụng CPU, bộ nhớ và trạng thái các tiến trình, trong khi `ps` chỉ liệt kê tại thời điểm gọi lệnh.

### Câu 69

Để khóa tài khoản user ta dùng lệnh:

- A. usermod - L user
- B. Passwd – L user
- **C. Cả hai đáp án đều đúng**
- D. Tất cả đều sai

> **Đáp án đúng:** **C.** Cả hai đáp án đều đúng
> *Căn cứ:* Cả `usermod -L user` và `passwd -l user` (phương án B trong đề gốc viết hoa `Passwd` và tách dấu `- L`) đều là hai lệnh dùng để khóa tài khoản người dùng.

### Câu 70

Để tự động cài đặt địa chỉ mạng LAN ngay khi khởi động Ubuntu người quản trị cần sửa đổi file cấu hình

- A. /etc/network
- B. /etc/interfaces
- C. /etc/network/interfaces.conf
- **D. /etc/network/interfaces**

> **Đáp án đúng:** **D.** /etc/network/interfaces
> *Căn cứ:* Trên các bản Ubuntu dùng `ifupdown`, tệp `/etc/network/interfaces` lưu cấu hình địa chỉ mạng LAN để tự động thiết lập khi hệ thống khởi động.

### Câu 71

Lệnh “sudo” trong hệ điều hành Linux được sử dụng để làm gì ?

- **A. Chạy một lệnh với quyền root**
- B. Chuyển đổi sang tài khoản root
- C. Tạo tài khoản người dùng mới
- D. Thay đổi mật khẩu của người dùng

> **Đáp án đúng:** **A.** Chạy một lệnh với quyền root
> *Căn cứ:* Lệnh `sudo` cho phép người dùng được ủy quyền thực thi một câu lệnh với quyền quản trị viên (`root`).

### Câu 72

Tài khoản tạo sẵn nào cho toàn quyền truy nhập vào hệ thống:

- A. Local User
- **B. Local System**
- C. Local Service
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Local System
> *Căn cứ:* Trong Windows (câu hỏi lồng ghép từ phần Windows), `Local System` là tài khoản hệ thống tạo sẵn có toàn quyền truy cập cục bộ cao nhất trên máy.

### Câu 73

Để định dạng kiểu hệ thống file mở rộng (extended file system) của Linux cho phân vùng sda1, người quản trị sử dụng câu lệnh

- A. `fs.<ext2> /dev/sda1`
- B. `mkdisk.<ext2> /dev/sda1`
- **C. `mkfs.<ext2> /dev/sda1`**
- D. `mksys.<ext2> /dev/sda1`

> **Đáp án đúng:** **C.** `mkfs.<ext2> /dev/sda1`
> *Căn cứ:* Lệnh tạo hệ thống tệp mới cho phân vùng dùng cú pháp `mkfs.<kiểu_fs> <thiết_bị>`, tương ứng với phương án `mkfs.<ext2> /dev/sda1`.

### Câu 74

Để chép một file /tmp/hello.txt vào thư mục /tmp/hello/ ta phải làm lệnh nào sau đây:

- A. copy /tmp/hello.txt /tmp/hello/
- B. cp tmp/hello.txt /tmp/hello
- C. cp /tmp/hello /tmp/hello
- **D. cp /tmp/hello.txt /tmp/hello**

> **Đáp án đúng:** **D.** cp /tmp/hello.txt /tmp/hello
> *Căn cứ:* Lệnh chuẩn là `cp /tmp/hello.txt /tmp/hello`; các phương án khác sai tên lệnh (`copy`), thiếu dấu `/` đầu đường dẫn nguồn (`tmp/hello.txt`) hoặc chỉ định sai nguồn (`/tmp/hello`).

### Câu 75

juser:x:502:1000:J User:/home/juser:/bin/bash cho biết

- A. Người dùng juser thuộc về nhóm có ID=502
- **B. Các mật khẩu che dấu (shadow) được áp dụng cho hệ thống hiện thời**
- C. Các thành viên nhóm ID=1000 có thể truy nhập thư mục /home/juser
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** Các mật khẩu che dấu (shadow) được áp dụng cho hệ thống hiện thời
> *Căn cứ:* Trong dòng `/etc/passwd` đã cho, trường thứ hai là `x` biểu thị mật khẩu đã được ẩn và lưu mã hóa trong `/etc/shadow` (`502` là UID, `1000` là GID).

### Câu 76

Để khởi động lại hệ điều hành Linux, sử dụng lệnh:

- **A. Sudo init 6**
- B. Sudo init 1
- C. Sudo init 0
- D. Sudo init 4

> **Đáp án đúng:** **A.** Sudo init 6
> *Căn cứ:* Runlevel `6` tương ứng với thao tác khởi động lại hệ thống (`reboot`), nên dùng `sudo init 6` (phương án A trong đề gốc viết hoa chữ `Sudo`).

### Câu 77

Để liệt kê các file có trong thư mục hiện hành ta dùng lệnh:

- **A. lệnh ls**
- B. lệnh df
- C. lệnh du
- D. lệnh cp

> **Đáp án đúng:** **A.** lệnh ls
> *Căn cứ:* Lệnh `ls` dùng để liệt kê tệp và thư mục trong thư mục hiện hành; `df` xem dung lượng phân vùng, `du` ước tính dung lượng đĩa của thư mục/tệp, `cp` sao chép tệp.

### Câu 78

Lệnh nào tương đương với lệnh sau “chmod u+rwx,g=rx,o-rwx myfile”

- A. chmod 027 myfile
- B. chmod 757 myfile
- **C. chmod 750 myfile**
- D. Không câu nào đúng

> **Đáp án đúng:** **C.** chmod 750 myfile
> *Căn cứ:* Chuyển đổi từ ký hiệu sang bát phân: `u+rwx` = 7, `g=rx` = 5, `o-rwx` = 0, thu được lệnh tương đương `chmod 750 myfile`.

### Câu 79

Lệnh nào cho phép tất cả người dùng (sở hữu, nhóm, và người khác) có quyền thực thi file "script.sh", nhưng người sở hữu có thêm quyền đọc và ghi ?

- A. `chmod 715 script.sh`
- B. `chmod 745 script.sh`
- C. `chmod 755 script.sh`
- **D. `chmod 711 script.sh`**

> **Đáp án đúng:** **D.** `chmod 711 script.sh`
> *Căn cứ:* Chủ sở hữu có quyền đọc + ghi + thực thi (`rwx` = 4+2+1 = 7); nhóm và người khác chỉ có quyền thực thi (`--x` = 1), nên quyền dạng bát phân là `711` (`chmod 711 script.sh`).

### Câu 80

Cài đặt giao diện đồ họa Unity cho máy chủ chạy Ubuntu người quản trị sử dụng câu lệnh

- **A. sudo apt-get install ubuntu-desktop**
- B. sudo apt-get install unity-desktop
- C. sudo apt-get install gnome-desktop
- D. sudo apt-get install KDE-desktop

> **Đáp án đúng:** **A.** sudo apt-get install ubuntu-desktop
> *Căn cứ:* Trên Ubuntu dùng giao diện Unity, gói meta-package `ubuntu-desktop` cài đặt đầy đủ môi trường đồ họa Unity mặc định cho máy chủ.

### Câu 81

Lệnh nào dùng để xoá toàn bộ thư mục ‘/dir’ ?

- A. rm -f /dir
- **B. rm -r /dir**
- C. rmdir /dir
- D. rmdir -p /dir

> **Đáp án đúng:** **B.** rm -r /dir
> *Căn cứ:* Lệnh `rm -r /dir` xóa đệ quy toàn bộ thư mục `/dir` cùng các tệp và thư mục con bên trong; `rmdir` chỉ xóa được thư mục rỗng.

### Câu 82

Để chấm dứt ngay lập tức chương trình đang chạy, người dùng linux có thể dùng câu lệnh theo định dạng sau

- **A. kill -9 định_danh_chương_trình**
- B. stop -9 định_danh_chương_trình
- C. terminate -9 định_danh_chương_trình
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** kill -9 định_danh_chương_trình
> *Căn cứ:* Tín hiệu `-9` (`SIGKILL`) trong `kill -9 <PID>` buộc nhân Linux kết thúc ngay lập tức tiến trình tương ứng với định danh tiến trình.

### Câu 83

Mở file /etc/passwd ta thấy có các dòng. Trật tự nào sau đây của các trường là đúng:

- A. username, UID, GID, home directory, command, comment
- **B. username, UID, GID, comment, home directory, shell**
- C. UID, username, GID, home directory, comment, command
- D. username, UID, group name, GID, home directory, comment

> **Đáp án đúng:** **B.** username, UID, GID, comment, home directory, shell
> *Căn cứ:* Chuẩn tệp `/etc/passwd` có đủ 7 trường gồm cả trường `password` ở vị trí thứ 2: `username:password:UID:GID:comment:home:shell`; trong các phương án liệt kê 6 trường của đề gốc, B đúng thứ tự tương đối nhất.

### Câu 84

Để tạo tập tin “new” chứa nội dung của hai tập tin “data” và “odd”, ta dùng lệnh:

- A. `cp data odd > new`
- B. `cp data odd >> new`
- **C. `cat data odd > new`**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** `cat data odd > new`
> *Căn cứ:* Lệnh `cat data odd > new` đọc nối tiếp nội dung hai tệp `data` và `odd` rồi chuyển hướng đầu ra ghi vào tệp `new`.

### Câu 85

Quan sát file /etc/passwd, bạn thấy trong trường password chứa ký hiệu ‘x’. Ý nghĩa của ký tự này là gì?

- A. Password đã được mã hoá.
- **B. Bạn đang sử dụng shadow password.**
- C. Tất cả passwords đều rỗng.
- D. Tất cả passwords đều hết hạn.

> **Đáp án đúng:** **B.** Bạn đang sử dụng shadow password.
> *Căn cứ:* Ký tự `x` trong trường mật khẩu của `/etc/passwd` cho biết hệ thống đang sử dụng `shadow password` (mật khẩu mã hóa lưu tại `/etc/shadow`).

### Câu 86

Để loại bỏ trình điều khiển thiết bị ra khỏi nhân của Linux, người quản trị có thể sử dụng câu lệnh

- A. delmod
- **B. rmmod**
- C. mdmod
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **B.** rmmod
> *Căn cứ:* Lệnh `rmmod` (remove module) dùng để gỡ bỏ một mô-đun trình điều khiển thiết bị đang được nạp ra khỏi nhân Linux.

### Câu 87

Lựa chọn nào đúng cho cài đặt chế độ khởi động dịch vụ trong Windows Server:

- A. Start
- **B. Auto**
- C. Stop
- D. Không đáp án nào đúng

> **Đáp án đúng:** **B.** Auto
> *Căn cứ:* Trong Windows Server (câu hỏi từ phần quản trị dịch vụ Windows), `Auto` (`Automatic`) là chế độ khởi động dịch vụ hợp lệ bên cạnh `Manual` và `Disabled` (`Start`/`Stop` là tác vụ điều khiển).

### Câu 88

Chương trình cho biết thông tin về việc sử dụng các phân vùng trên ổ đĩa vật lý của Linux

- **A. df**
- B. diskfree
- C. diskavail
- D. diskman

> **Đáp án đúng:** **A.** df
> *Căn cứ:* Lệnh `df` (disk free) hiển thị thông tin dung lượng đã sử dụng và còn trống của các phân vùng/hệ thống tệp đang gắn kết trong Linux.

### Câu 89

Lệnh nào dùng để cài đặt gói phần mềm “packagename.rpm”?

- A. rpm –evh packagename.rpm
- **B. rpm –ivh packagename.rpm**
- C. rpm –q packagename.rpm
- D. rpm –qa *.rpm

> **Đáp án đúng:** **B.** rpm –ivh packagename.rpm
> *Căn cứ:* Trong lệnh `rpm`, tham số `-ivh` kết hợp `-i` (install - cài đặt gói `.rpm`), `-v` (verbose) và `-h` (hiển thị thanh tiến trình `#`).

### Câu 90

Lệnh nào để biết đầy đủ đường dẫn của thư mục hiện hành?

- **A. pwd**
- B. path
- C. echo path
- D. Không câu nào đúng

> **Đáp án đúng:** **A.** pwd
> *Căn cứ:* Lệnh `pwd` (Print Working Directory) in ra đường dẫn đầy đủ từ gốc `/` của thư mục làm việc hiện hành.

### Câu 91

Lệnh `sudo` trong hệ điều hành Linux được sử dụng để làm gì?

- **A. Chạy một lệnh với quyền root.**
- B. Thay đổi mật khẩu của người dùng.
- C. Chuyển đổi sang tài khoản root.
- D. Tạo tài khoản người dùng mới.

> **Đáp án đúng:** **A.** Chạy một lệnh với quyền root.
> *Căn cứ:* `sudo` (Superuser Do) cho phép người dùng được ủy quyền thực thi một câu lệnh với quyền quản trị tối cao (`root`).

### Câu 92

Tập tin /etc/passwd chứa thông tin gì của users hệ thống

- A. Chứa profile của người dùng
- **B. Chứa uid,gid, home directory, shell**
- C. Chứa password của người dùng
- D. Chứa tập shadow của người dùng

> **Đáp án đúng:** **B.** Chứa uid,gid, home directory, shell
> *Căn cứ:* Tệp `/etc/passwd` lưu thông tin các tài khoản người dùng cục bộ gồm `username`, ký hiệu mật khẩu, `UID`, `GID`, mô tả, `home directory` và `shell`.

### Câu 93

Chức năng chính của PAM (Pluggable Authentication Modules) trong hệ điều hành Linux là:

- A. Quản lý các chương trình và dịch vụ đang chạy
- B. Giám sát, quản lý hệ thống mạng và băng thông
- **C. Quản lý linh hoạt các chính sách xác thực người dùng**
- D. Giám sát và quản lý tài nguyên hệ thống

> **Đáp án đúng:** **C.** Quản lý linh hoạt các chính sách xác thực người dùng
> *Căn cứ:* PAM (Pluggable Authentication Modules) cung cấp cơ chế mô-đun linh hoạt cho phép quản trị viên cấu hình chính sách xác thực người dùng cho các ứng dụng và dịch vụ trên Linux.

### Câu 94

Chương trình soạn thảo văn bản nào là phổ biến nhất trong Linux:

- **A. vi**
- B. Word
- C. Emacs
- D. Pico

> **Đáp án đúng:** **A.** vi
> *Căn cứ:* `vi` là trình soạn thảo văn bản dòng lệnh kinh điển, phổ biến và có mặt mặc định trên hầu hết mọi hệ thống Linux/Unix.

### Câu 95

Để cài đặt địa chỉ mạng LAN cho máy chạy Ubuntu người quản trị có thể dùng câu lệnh

- A. ipconfig
- **B. ifconfig**
- C. netstat
- D. netconf

> **Đáp án đúng:** **B.** ifconfig
> *Căn cứ:* Trên Ubuntu/Linux truyền thống, lệnh `ifconfig` dùng để xem và thiết lập địa chỉ IP cho card mạng (`ipconfig` là của Windows, `netstat` chỉ xem trạng thái mạng).

### Câu 96

Để tìm tất cả các sự khác nhau giữa hai tập tin, ta dùng lệnh:

- A. cmp
- **B. diff**
- C. wc
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** diff
> *Căn cứ:* Lệnh `diff` so sánh và liệt kê tất cả các dòng khác nhau giữa hai tập tin (`cmp` chỉ báo vị trí khác đầu tiên, `wc` đếm dòng/từ/ký tự).

### Câu 97

Để khởi động lại HĐH Linux, sử dụng lệnh:

- A. `sudo init 1`
- **B. `sudo init 6`**
- C. `sudo init 4`
- D. `sudo init 0`

> **Đáp án đúng:** **B.** `sudo init 6`
> *Căn cứ:* Runlevel `6` trong Linux là chế độ khởi động lại hệ thống (`reboot`), vì vậy dùng lệnh `sudo init 6` (runlevel 0 là tắt máy, runlevel 1 là single-user mode).

### Câu 98

Thư mục /dev chứa:

- A. Các tập tin dùng phát triển hệ thống
- B. Các tập tin rác, tạm thời
- C. Các tập tin đại diện trạng thái hiện hành của hệ thống
- **D. Các tập tin đại diện thiết bị**

> **Đáp án đúng:** **D.** Các tập tin đại diện thiết bị
> *Căn cứ:* Thư mục `/dev` chứa các tập tin đặc biệt đại diện cho các thiết bị phần cứng và thiết bị ảo trong hệ điều hành Linux.

### Câu 99

Câu lệnh cho phép tạo hệ thống file trong Linux

- A. fsmake
- B. fsck
- C. fdisk
- **D. mkfs**

> **Đáp án đúng:** **D.** mkfs
> *Căn cứ:* `mkfs` (make filesystem) dùng để định dạng và tạo hệ thống tệp trên phân vùng, còn `fdisk` chỉ dùng để chia bảng phân vùng ổ đĩa `[Đề gốc chọn C. fdisk]`.

### Câu 100

Để liệt kê đầy đủ thông tin của các file có trong thư mục hiện hành theo ta dùng lệnh ls với tham số

- A. –a
- **B. –l**
- C. –x
- D. –n

> **Đáp án đúng:** **B.** –l
> *Căn cứ:* Tham số `-l` (long format) của lệnh `ls` hiển thị danh sách tệp kèm đầy đủ thông tin chi tiết về quyền, liên kết, chủ sở hữu, nhóm, kích thước và thời gian.

### Câu 101

Để xem chi tiết các tiến trình đang chạy trong hệ thống ta dùng lệnh ps với các tham số nào sau đây

- A. –ef
- B. –ax
- C. –axf
- **D. Cả 3 câu đều đúng**

> **Đáp án đúng:** **D.** Cả 3 câu đều đúng
> *Căn cứ:* Cả `ps -ef` (chuẩn SysV), `ps -ax` (chuẩn BSD) và `ps -axf` (dạng cây tiến trình BSD) đều hợp lệ để xem chi tiết tiến trình đang chạy `[Đề gốc chọn B. –ax]`.

### Câu 102

Tập tin có dấu chấm “.” Phía trước có đặc tính gì đặc biệt: Ví dụ: .hello.txt

- **A. Tập tin ẩn**
- B. Thực thi
- C. Không thấy được với lệnh ls
- D. Tập tin hệ thống

> **Đáp án đúng:** **A.** Tập tin ẩn
> *Căn cứ:* Trong Linux/Unix, các tập tin có tên bắt đầu bằng dấu chấm `.` (như `.hello.txt`) là tập tin ẩn, mặc định không hiện khi chạy `ls` không có `-a`.

### Câu 103

Để thay đổi các lựa chọn gắn kết (mount) tự động cho một hệ thống tập tin cục bộ, ta cần sửa đổi nội dung tập tin nào?

- A. /etc/filesystems
- **B. /etc/fstab**
- C. /etc/group
- D. /etc/mtab

> **Đáp án đúng:** **B.** /etc/fstab
> *Căn cứ:* Tệp `/etc/fstab` lưu cấu hình các hệ thống tệp và tùy chọn gắn kết tự động khi khởi động (còn `/etc/mtab` chỉ ghi nhận trạng thái đang mount hiện hành).

### Câu 104

Để xem thông tin về phần chia đĩa cứng trên hệ thống, ta dùng lệnh:

- A. fdisk /dev/had
- B. fdisk /dev/sc
- C. list /dev/had
- **D. fdisk –l**

> **Đáp án đúng:** **D.** fdisk –l
> *Căn cứ:* Lệnh `fdisk -l` liệt kê thông tin bảng phân vùng của các ổ đĩa cứng trên hệ thống (`/dev/had` là lỗi gõ từ `/dev/hda`, `/dev/sc` không hợp lệ).

### Câu 105

Tập tin nào trong Linux định nghĩa các port cho các dịch vụ chạy trong nó

- A. /etc/service
- **B. /etc/services**
- C. /etc/ports.conf
- D. /etc/httpd.conf

> **Đáp án đúng:** **B.** /etc/services
> *Căn cứ:* Tệp `/etc/services` ánh xạ tên dịch vụ mạng với số hiệu cổng (port) và giao thức (`tcp`/`udp`) tương ứng trên Linux.

### Câu 106

Dung lượng nhỏ nhất cho phép đối với các swap partition là:

- **A. 16 MB**
- B. 64 MB
- C. 128 MB
- D. 256 MB

> **Đáp án đúng:** **A.** 16 MB
> *Căn cứ:* Theo quy ước của bộ đề quản trị Linux truyền thống (gắn với ngưỡng tối thiểu của cấu trúc vùng hoán đổi `mkswap`), dung lượng nhỏ nhất cho phân vùng swap là `16 MB`.

### Câu 107

Thông tin về cấu hình các ổ đĩa được nạp khi khởi động Linux được lưu trong

- **A. /etc/fstab**
- B. /etc/hdd.conf
- C. /etc/hddtab
- D. /etc/fs.conf

> **Đáp án đúng:** **A.** /etc/fstab
> *Căn cứ:* Cấu hình các ổ đĩa/phân vùng và điểm gắn kết được nạp tự động khi khởi động Linux được lưu trong tệp `/etc/fstab`.
