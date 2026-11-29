# Kiến thức chung Linux (120 câu)

> **Nguồn:** `Kiến thức chung Linux.pdf` (60 trang, 120 câu hỏi `L001` – `L120`).
>
> **Ghi chú biên tập:** Đã chuẩn hóa đáp án kỹ thuật, sửa lỗi cú pháp/đánh máy từ đề gốc và ghi chú đối chiếu đầy đủ ở mục *Căn cứ*.

---

### Câu 1

Phần quan trọng nhất của hệ điều hành Linux là:

- A. File System
- B. Services
- **C. Kernel : nhân**
- D. Shell : vỏ

> **Đáp án đúng:** **C.** Kernel : nhân
> *Căn cứ:* [Kiến thức chung Linux] Kernel (nhân) là lõi trung tâm điều phối CPU, bộ nhớ, thiết bị ngoại vi và lời gọi hệ thống. (`L001`)

### Câu 2

Số phiên bản kernel của Linux có gì đặc biệt?

- A. Số chẵn là phiên bản ổn định
- B. Số lẻ là phiên bản thử nghiệm
- C. Không quan trọng
- **D. Câu a và b đúng**

> **Đáp án đúng:** **D.** Câu a và b đúng
> *Căn cứ:* [Kiến thức chung Linux] Theo quy ước đánh số kernel truyền thống (trước nhánh 2.6), số phụ chẵn là bản ổn định (stable) và số lẻ là bản phát triển/thử nghiệm (development). (`L002`)

### Câu 3

Khi cài RedHat Linux ở chế độ nào thì các partition DOS bị xoá hết?

- A. Workstation
- **B. Server**
- C. Workstation and Server
- D. Không cái nào đúng

> **Đáp án đúng:** **B.** Server
> *Căn cứ:* [Kiến thức chung Linux] Trong trình cài đặt RedHat truyền thống, chế độ Server mặc định xóa toàn bộ các phân vùng hiện có (kể cả DOS/Windows) để phân vùng lại cho máy chủ. (`L003`)

### Câu 4

Kiến trúc Kernel Linux là:

- A. Static
- B. Microkernel
- C. Distributed
- **D. Monolithic**

> **Đáp án đúng:** **D.** Monolithic
> *Căn cứ:* [Kiến thức chung Linux] Nhân Linux theo kiến trúc nhân nguyên khối (Monolithic Kernel) dạng module nạp động (LKM). (`L004`)

### Câu 5

Tác giả của phiên bản hệ điều hành Linux đầu tiên là?

- A. Bill Gates
- **B. Linus Torvalds**
- C. Alan Turing
- D. Pascal

> **Đáp án đúng:** **B.** Linus Torvalds
> *Căn cứ:* [Kiến thức chung Linux] Linus Torvalds (đề gốc đánh máy nhầm là `Linus Tolvards`) là người khởi xướng và phát triển nhân Linux từ năm 1991. (`L005`)

### Câu 6

Để liệt kê các file có trong thư mục hiện hành ta dùng lệnh:

- **A. lệnh `ls`**
- B. lệnh `df`
- C. lệnh `du`
- D. lệnh `cp`

> **Đáp án đúng:** **A.** lệnh `ls`
> *Căn cứ:* [Thao tác tập tin & thư mục] Lệnh `ls` (list) liệt kê tệp và thư mục; `df` xem dung lượng phân vùng, `du` xem kích thước thư mục, `cp` dùng để sao chép. (`L006`)

### Câu 7

Để liệt kê đầy đủ thông tin của các file có trong thư mục hiện hành ta dùng lệnh `ls` với tham số:

- A. `-a`
- **B. `-l`**
- C. `-x`
- D. `-n`

> **Đáp án đúng:** **B.** `-l`
> *Căn cứ:* [Thao tác tập tin & thư mục] Tham số `-l` (long listing format) hiển thị quyền hạn, số liên kết, chủ sở hữu, nhóm, dung lượng và thời gian sửa đổi. (`L007`)

### Câu 8

Để liệt kê các file ẩn trong thư mục hiện hành ta dùng lệnh `ls` với tham số:

- A. `-b`
- **B. `-a`**
- C. `-l`
- D. `-n`

> **Đáp án đúng:** **B.** `-a`
> *Căn cứ:* [Thao tác tập tin & thư mục] Tham số `-a` (all) liệt kê cả các tệp và thư mục ẩn bắt đầu bằng dấu chấm (`.`). (`L008`)

### Câu 9

Để chuyển sang một thư mục khác ta dùng lệnh:

- A. Lệnh `cdir`
- **B. Lệnh `cd`**
- C. Lệnh `mkdir`
- D. Lệnh `dir`

> **Đáp án đúng:** **B.** Lệnh `cd`
> *Căn cứ:* [Thao tác tập tin & thư mục] `cd` (change directory) dùng để chuyển đổi thư mục làm việc hiện hành. (`L009`)

### Câu 10

Một user có username là `sinhvien` và home directory là `/home/sinhvien`. Để trở về home dir của anh ta một cách nhanh nhất, anh ta phải dùng lệnh:

- **A. `cd`**
- B. `cd /home/sinhvien`
- C. `cd / ; cd home ; cd sinhvien`
- D. `cd ~/sinhvien`

> **Đáp án đúng:** **A.** `cd`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã đính chính đáp án gốc] Gõ lệnh `cd` không kèm tham số (hoặc `cd ~`) là cách ngắn và nhanh nhất để quay về thư mục nhà (`$HOME`). Đã khử trùng lặp phương án D (`cd /home/sinhvien`) từ đề gốc; tài liệu gốc bị mất số thứ tự ở dòng `"cd"` và ghi đáp án b. (`L010`)

### Câu 11

Để chép một file `/tmp/hello.txt` vào thư mục `/tmp/hello/` ta phải làm lệnh nào sau đây:

- A. `copy /tmp/hello.txt /tmp/hello/`
- B. `cp tmp/hello.txt /tmp/hello`
- C. `cp /tmp/hello /tmp/hello`
- **D. `cp /tmp/hello.txt /tmp/hello`**

> **Đáp án đúng:** **D.** `cp /tmp/hello.txt /tmp/hello`
> *Căn cứ:* [Thao tác tập tin & thư mục] Cú pháp đúng cần đường dẫn nguồn đầy đủ `/tmp/hello.txt` và đích `/tmp/hello`. (`L011`)

### Câu 12

Để xem nội dung một tập tin văn bản trong Linux ta có thể dùng lệnh nào sau đây:

- A. `cat`
- B. `less`
- C. `more`
- **D. cả 3 lệnh trên**

> **Đáp án đúng:** **D.** cả 3 lệnh trên
> *Căn cứ:* [Thao tác tập tin & thư mục] Cả `cat`, `less` và `more` đều dùng để đọc nội dung tệp văn bản trên terminal. (`L012`)

### Câu 13

Để đọc nội dung một đĩa CD trong Linux ta phải làm thế nào?

- **A. Phải mount trước**
- B. `eject cdrom`
- C. `cd /mnt/cdrom`
- D. Không đọc được CD rom

> **Đáp án đúng:** **A.** Phải mount trước
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Trong Linux, thiết bị lưu trữ cần được gắn kết (mount) vào một điểm gắn trên cây thư mục trước khi đọc. (`L013`)

### Câu 14

Làm thế nào để đọc một đĩa mềm trong Linux?

- **A. `mount /dev/fd0`**
- B. `mount /dev/cdrom`
- C. Không cần làm gì cả, chỉ việc đọc từ ổ a:
- D. `cd /mnt/floppy`

> **Đáp án đúng:** **A.** `mount /dev/fd0`
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Ổ đĩa mềm thứ nhất được biểu diễn bằng tệp thiết bị `/dev/fd0`. (`L014`)

### Câu 15

Tập tin nào chứa các mount point mặc định khi hệ thống boot lên:

- A. `/etc/mtab`
- B. `/etc/mount.conf`
- **C. `/etc/fstab`**
- D. `/etc/modules.conf`

> **Đáp án đúng:** **C.** `/etc/fstab`
> *Căn cứ:* [Hệ thống tệp & Gắn kết — Đã đính chính đáp án gốc] `/etc/fstab` (File Systems Table) định nghĩa cấu hình các phân vùng và điểm gắn kết tự động khi khởi động. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L015`)

### Câu 16

Tập tin nào chứa thông tin các file system đang được mount?

- **A. `/etc/mtab`**
- B. `/etc/mount.conf`
- C. `/etc/fstab`
- D. `/etc/modules.conf`

> **Đáp án đúng:** **A.** `/etc/mtab`
> *Căn cứ:* [Hệ thống tệp & Gắn kết — Đã đính chính đáp án gốc] `/etc/mtab` (hoặc liên kết tới `/proc/mounts`) lưu danh sách các hệ thống tệp hiện đang được mount. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là b (`/etc/mount.conf` - tệp này không tồn tại). (`L016`)

### Câu 17

Tập tin sau đây có thuộc tính như thế nào: `-rwx--x--x hello.sh`

- A. `077`
- B. `644`
- C. `755`
- **D. `711`**

> **Đáp án đúng:** **D.** `711`
> *Căn cứ:* [Quyền hạn & Tài khoản] `rwx` = `4+2+1 = 7`; `--x = 1`; `--x = 1`, ghép lại thành mã bát phân `711`. (`L017`)

### Câu 18

Để thiết lập thuộc tính cho một tập tin `hello.sh` với yêu cầu: Chủ sở hữu được quyền đọc ghi, nhóm được đọc, thực thi, other chỉ đọc thì ta làm lệnh nào dưới đây:

- A. `chmod 665`
- **B. `chmod 654`**
- C. `chmod 653`
- D. `chmod 754`

> **Đáp án đúng:** **B.** `chmod 654`
> *Căn cứ:* [Quyền hạn & Tài khoản] Owner đọc+ghi (`rw-` = `6`), Group đọc+thực thi (`r-x` = `5`), Other chỉ đọc (`r--` = `4`) -> `chmod 654`. (`L018`)

### Câu 19

Tập tin có dấu chấm `"."` phía trước có đặc tính gì đặc biệt (Ví dụ: `.hello.txt`):

- **A. Tập tin ẩn**
- B. Thực thi
- C. Không thấy được với lệnh `ls`
- D. Tập tin hệ thống

> **Đáp án đúng:** **A.** Tập tin ẩn
> *Căn cứ:* [Thao tác tập tin & thư mục] Các tệp bắt đầu bằng dấu chấm (dotfile) là tệp ẩn trong Unix/Linux; cần `ls -a` để hiển thị. (`L019`)

### Câu 20

Lệnh nào cho phép ta tạo một account user mới trên hệ thống?

- A. Lệnh `adduser`
- B. Lệnh `useradd`
- C. lệnh `passwd`
- **D. Câu a và b đúng**

> **Đáp án đúng:** **D.** Câu a và b đúng
> *Căn cứ:* [Quyền hạn & Tài khoản] Cả `useradd` (lệnh nhị phân chuẩn) và `adduser` (script tương tác thân thiện hoặc symlink trên RHEL) đều tạo người dùng mới. (`L020`)

### Câu 21

Sau khi đánh lệnh `useradd sinhvien`. Hỏi user có account là `sinhvien` có thể login vào hệ thống được chưa?

- A. Được
- **B. Không**

> **Đáp án đúng:** **B.** Không
> *Căn cứ:* [Quyền hạn & Tài khoản] `useradd` tạo tài khoản ở trạng thái khóa mật khẩu cho đến khi quản trị viên chạy lệnh `passwd sinhvien` để đặt mật khẩu. (`L021`)

### Câu 22

Tập tin `/etc/passwd` chứa thông tin gì của users hệ thống?

- A. Chứa profile của người dùng
- **B. Chứa uid,gid, home directory, shell**
- C. Chứa password của người dùng
- D. Chứa tập shadow của người dùng

> **Đáp án đúng:** **B.** Chứa uid,gid, home directory, shell
> *Căn cứ:* [Quyền hạn & Tài khoản] `/etc/passwd` lưu tên đăng nhập, dấu giữ chỗ `x`, UID, GID, mô tả GECOS, thư mục nhà và shell mặc định. (`L022`)

### Câu 23

Tập tin `/etc/shadow` chứa thông tin gì của users hệ thống?

- A. Chứa profile của người dùng
- B. Chứa uid, gid, home directory, shell
- **C. Chứa password của người dùng**
- D. Chứa login name

> **Đáp án đúng:** **C.** Chứa password của người dùng
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã đính chính đáp án gốc] `/etc/shadow` lưu chuỗi mật khẩu đã băm (hashed) cùng thông tin chính sách hạn sử dụng mật khẩu, chỉ `root` mới đọc được. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L023`)

### Câu 24

Trong hệ thống Linux user nào có quyền cao nhất?

- A. User administrator
- B. User root
- C. User admin
- **D. User có UID=0**

> **Đáp án đúng:** **D.** User có UID=0
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã chuẩn hóa đáp án kỹ thuật] Nhân Linux xác định quyền tối cao (superuser) hoàn toàn dựa trên định danh `UID=0` chứ không dựa trên tên chuỗi `"root"` (mặc định tài khoản `root` mang `UID=0`; đề gốc chọn B `User root`). (`L024`)

### Câu 25

Hệ thống Linux có mấy Run Level chính?

- **A. Có 7 Run Level**
- B. Có 6 Run Level
- C. Có 5 Run Level
- D. Có 4 Run Level

> **Đáp án đúng:** **A.** Có 7 Run Level
> *Căn cứ:* [Quá trình khởi động & Runlevel] SysVinit của Linux có 7 mức chạy chuẩn được đánh số từ `0` đến `6`. (`L025`)

### Câu 26

Run level nào là shutdown và halt hệ thống?

- A. Level 6
- **B. Level 0**
- C. Level 3
- D. Level 5

> **Đáp án đúng:** **B.** Level 0
> *Căn cứ:* [Quá trình khởi động & Runlevel] Runlevel `0` dùng để tắt máy (halt/shutdown), còn `6` dùng để khởi động lại. (`L026`)

### Câu 27

Run level nào là reboot hệ thống?

- **A. Level 6**
- B. Level 0
- C. Level 3
- D. Level 5

> **Đáp án đúng:** **A.** Level 6
> *Căn cứ:* [Quá trình khởi động & Runlevel] Runlevel `6` thực hiện khởi động lại (reboot) hệ thống. (`L027`)

### Câu 28

Run level nào làm hệ thống chạy full mode with X window?

- A. Level 6
- B. Level 0
- C. Level 3
- **D. Level 5**

> **Đáp án đúng:** **D.** Level 5
> *Căn cứ:* [Quá trình khởi động & Runlevel] Runlevel `3` là đa người dùng chế độ văn bản có mạng; Runlevel `5` khởi động kèm giao diện đồ họa X Window. (`L028`)

### Câu 29

Ở run level nào hệ thống không đòi hỏi ta phải nhập username password để login?

- **A. Level 1**
- B. Level 3
- C. Level 5
- D. Không có level nào

> **Đáp án đúng:** **A.** Level 1
> *Căn cứ:* [Quá trình khởi động & Runlevel — Đã chuẩn hóa đáp án] Trong hệ thống Linux SysVinit truyền thống (đặc biệt dòng Red Hat Linux của bộ đề này), Runlevel `1` (Single-user / chế độ bảo trì đơn người dùng) mở thẳng root shell mà không chạy tiến trình đăng nhập `login`/`mingetty`, nên không yêu cầu nhập username/password (một số bản phân phối mới cấu hình `sulogin` mới hỏi mật khẩu `root`; đề gốc bỏ trống đáp án). (`L029`)

### Câu 30

Chương trình soạn thảo văn bản nào là phổ biến nhất trong hđh Linux:

- **A. `vi`**
- B. Word
- C. Emacs
- D. Pico

> **Đáp án đúng:** **A.** `vi`
> *Căn cứ:* [Trình soạn thảo vi / Emacs] `vi` (hoặc `vim`) được cài sẵn mặc định trên hầu hết mọi bản phân phối Unix/Linux. (`L030`)

### Câu 31

Chương trình soạn thảo nào sau đây không sử dụng giao diện đồ họa?

- A. `emacs`
- B. `latex`
- **C. `vi`**
- D. `kword`

> **Đáp án đúng:** **C.** `vi`
> *Căn cứ:* [Trình soạn thảo vi / Emacs] `vi` là trình soạn thảo thuần giao diện dòng lệnh/terminal (TUI). (`L031`)

### Câu 32

Emacs là một chương trình:

- A. soạn thảo văn bản
- B. Công cụ lập trình
- C. Email client
- **D. Tất cả các tính năng trên**

> **Đáp án đúng:** **D.** Tất cả các tính năng trên
> *Căn cứ:* [Trình soạn thảo vi / Emacs — Đã đính chính đáp án gốc] GNU Emacs là môi trường mở rộng hỗ trợ soạn thảo văn bản, lập trình, đọc email (Gnus) và nhiều tác vụ khác. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L032`)

### Câu 33

Trong `vi`, để vào mode edit insert ta phải dùng lệnh nào:

- A. Dùng phím `F4`
- **B. `ESC` rồi nhấn `i`**
- C. `ESC :q`
- D. `ESC :x`

> **Đáp án đúng:** **B.** `ESC` rồi nhấn `i`
> *Căn cứ:* [Trình soạn thảo vi / Emacs — Đã sửa lỗi cú pháp đề gốc] Trong `vi`, nhấn `ESC` để về chế độ lệnh (Normal mode) rồi bấm phím `i` để vào chế độ chèn Insert (không có dấu hai chấm `:`; đề gốc in nhầm thành `ESC :i`). (`L033`)

### Câu 34

Trong `vi`, để thoát không cần hỏi lại ta phải dùng lệnh nào:

- **A. `ESC :q!`**
- B. `ESC :wq`
- C. `ESC :w!`
- D. `ESC :!`

> **Đáp án đúng:** **A.** `ESC :q!`
> *Căn cứ:* [Trình soạn thảo vi / Emacs] Phím `ESC` để vào chế độ lệnh, sau đó gõ `:q!` để thoát cưỡng bức mà không lưu thay đổi. (`L034`)

### Câu 35

Để xem các tiến trình hiện có trong hệ thống Linux ta dùng lệnh nào?

- A. Lệnh `ls`
- **B. Lệnh `ps`**
- C. Lệnh `cs`
- D. Lệnh `ds`

> **Đáp án đúng:** **B.** Lệnh `ps`
> *Căn cứ:* [Quản lý tiến trình] `ps` (process status) liệt kê trạng thái các tiến trình hiện hành. (`L035`)

### Câu 36

Để xem chi tiết các tiến trình đang chạy trong hệ thống ta dùng lệnh `ps` với các tham số nào sau đây?

- A. `-ef`
- B. `-ax`
- C. `-axf`
- **D. Cả 3 câu đều đúng**

> **Đáp án đúng:** **D.** Cả 3 câu đều đúng
> *Căn cứ:* [Quản lý tiến trình — Đã đính chính đáp án gốc] Cả `ps -ef` (chuẩn SysV), `ps -ax` (chuẩn BSD) và `ps -axf` (hiển thị dạng cây BSD) đều xem chi tiết tiến trình đang chạy. Kiểm định tài liệu gốc: Tài liệu gốc chỉ chọn b (`-ax`). (`L036`)

### Câu 37

Mỗi tiến trình chạy trong hệ thống Linux được đặc trưng bởi:

- **A. PID**
- B. PUID
- C. PGUID
- D. GUID

> **Đáp án đúng:** **A.** PID
> *Căn cứ:* [Quản lý tiến trình] Mỗi tiến trình được hệ điều hành cấp phát một mã định danh duy nhất là PID (Process ID). (`L037`)

### Câu 38

Tham số PPID dùng để chỉ:

- A. Properly process ID
- **B. Parent process ID**
- C. Papa Process ID
- D. Không cái nào đúng

> **Đáp án đúng:** **B.** Parent process ID
> *Căn cứ:* [Quản lý tiến trình — Đã đính chính đáp án gốc] PPID là viết tắt chuẩn của Parent Process ID — mã định danh của tiến trình cha đã sinh ra tiến trình hiện tại. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là d (Không cái nào đúng). (`L038`)

### Câu 39

Để dừng một tiến trình ta dùng lệnh nào:

- A. `stop`
- **B. `kill`**
- C. `shutdown`
- D. `halt`

> **Đáp án đúng:** **B.** `kill`
> *Căn cứ:* [Quản lý tiến trình] Lệnh `kill` gửi tín hiệu (như SIGTERM, SIGKILL, SIGSTOP) đến tiến trình theo PID. (`L039`)

### Câu 40

Điều gì xảy ra với một tiến trình khi ta kill tiến trình cha của nó?

- **A. Không có gì ảnh hưởng**
- B. Tiến trình con sẽ chết theo
- C. Chương trình sẽ đọc lại file cấu hình
- D. Sẽ có một tiến trình con mới sinh ra

> **Đáp án đúng:** **A.** Không có gì ảnh hưởng
> *Căn cứ:* [Quản lý tiến trình — Đã đính chính đáp án gốc] Theo cơ chế chuẩn của nhân Linux, khi tiến trình cha bị kill độc lập, tiến trình con trở thành tiến trình mồ côi (orphan) và được tiến trình `init`/`systemd` (`PID 1`) tiếp nhận nuôi tiếp mà không tự chết. Kiểm định tài liệu gốc: Tài liệu gốc chọn b (Tiến trình con sẽ chết theo). (`L040`)

### Câu 41

Để kill hết các tiến trình có tên là `vi` ta dùng lệnh nào?

- A. `kill -9 vi`
- B. `kill -HUP vi`
- C. `killall -HUP vi`
- **D. `killall -9 vi`**

> **Đáp án đúng:** **D.** `killall -9 vi`
> *Căn cứ:* [Quản lý tiến trình — Đã đính chính đáp án gốc] Lệnh `kill` chỉ nhận PID (số), muốn kết thúc tất cả tiến trình theo tên phải dùng `killall` với tín hiệu `-9` (SIGKILL): `killall -9 vi`. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là b (`kill -HUP vi`). (`L041`)

### Câu 42

Để thiết lập địa chỉ IP cho một máy Linux ta sử dụng lệnh nào trong các lệnh sau đây?

- A. `ipconfig`
- **B. `ifconfig`**
- C. `netstat`
- D. `route`

> **Đáp án đúng:** **B.** `ifconfig`
> *Căn cứ:* [Mạng & Dịch vụ Linux] `ifconfig` dùng cấu hình giao diện mạng trên Linux (`ipconfig` là của Windows). (`L042`)

### Câu 43

Để xem trạng thái các port đang mở của một máy Linux ta sử dụng lệnh nào trong các lệnh sau đây?

- A. `ipconfig`
- B. `ifconfig`
- **C. `netstat`**
- D. `route`

> **Đáp án đúng:** **C.** `netstat`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] `netstat` (ví dụ `netstat -tulnp`) kiểm tra các cổng mạng đang mở và kết nối; `ifconfig` chỉ xem cấu hình card mạng. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là b (`ifconfig`). (`L043`)

### Câu 44

Để xem các thông tin về routing trong hệ thống Linux ta sử dụng lệnh nào trong các lệnh sau đây?

- A. `ifconfig`
- B. `netstat -nr`
- C. `route -n`
- **D. b và c đúng**

> **Đáp án đúng:** **D.** b và c đúng
> *Căn cứ:* [Mạng & Dịch vụ Linux] Cả `netstat -nr` và `route -n` đều hiển thị bảng định tuyến nhân với địa chỉ IP dạng số (`-n`). (`L044`)

### Câu 45

Để thiết lập địa chỉ IP cho card mạng `eth0` dùng lệnh `ifconfig`, ta phải thực hiện lệnh nào sau đây?

- A. `ifconfig eth0 172.16.10.11/ 255.255.255.0`
- **B. `ifconfig eth0 172.16.10.11 netmask 255.255.255.0`**
- C. `ifconfig eth0 172.16.10.11 mask 255.255.255.0`
- D. `ifconfig eth0 172.16.10.11 subnet 255.255.255.0`

> **Đáp án đúng:** **B.** `ifconfig eth0 172.16.10.11 netmask 255.255.255.0`
> *Căn cứ:* [Mạng & Dịch vụ Linux] Từ khóa đúng của `ifconfig` là `netmask`, không phải `mask`, `subnet` hay dấu gạch chéo (đã khử trùng lặp phương án D so với C trong đề gốc). (`L045`)

### Câu 46

Để tạm thời stop một card mạng ta dùng lệnh nào?

- A. `ifconfig eth0 up`
- B. `ifconfig eth0 stop`
- C. `ifconfig eth0 start`
- **D. `ifconfig eth0 down`**

> **Đáp án đúng:** **D.** `ifconfig eth0 down`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Cú pháp đúng để tắt tạm thời giao diện mạng bằng `ifconfig` là `down` (bật là `up`), không có tham số `stop`. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là b (`ifconfig eth0 stop`). (`L046`)

### Câu 47

Giả sử ta muốn thêm vào bảng routing một con đường mới: qua mạng `192.168.10.0/24` thì phải qua gateway `172.16.10.140` ta làm cách nào:

- **A. `route add -net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.140`**
- B. `route add -net 192.168.10.0 mask 255.255.255.0 gw 172.16.10.140 netmask 255.255.255.0`
- C. `route add --net 192.168.10.0/25 gw 172.16.10.140`
- D. `route add -net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.0`

> **Đáp án đúng:** **A.** `route add -net 192.168.10.0 netmask 255.255.255.0 gw 172.16.10.140`
> *Căn cứ:* [Mạng & Dịch vụ Linux] Cú pháp `route add -net <mạng> netmask <mặt nạ> gw <gateway>` là chính xác. (`L047`)

### Câu 48

Khai báo default gw `172.16.8.2` cho 1 máy Linux sử dụng lệnh nào:

- A. `route add -net default gw 172.16.8.2`
- **B. `route add -net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2`**
- C. `route add -net 0.0.0.0 netmask 255.255.255.255 gw 172.16.8.2`
- D. Câu a và b đúng

> **Đáp án đúng:** **B.** `route add -net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Trong Linux net-tools, dùng `route add default gw ...` (không có `-net` trước `default`), hoặc dùng chuẩn `route add -net 0.0.0.0 netmask 0.0.0.0 gw 172.16.8.2` (đáp án b). Kiểm định tài liệu gốc: Tài liệu gốc chọn d (Câu a và b đúng). (`L048`)

### Câu 49

Để xem tải của hệ thống Linux ta dùng lệnh nào?

- **A. Lệnh `top`**
- B. Lệnh `free`
- C. Lệnh `performance`
- D. Không thể biết

> **Đáp án đúng:** **A.** Lệnh `top`
> *Căn cứ:* [Quản lý tiến trình] `top` hiển thị load average, mức sử dụng CPU, bộ nhớ và danh sách tiến trình theo thời gian thực. (`L049`)

### Câu 50

Tập tin nào trong Linux định nghĩa các port cho các dịch vụ chạy trong nó?

- A. `/etc/service`
- **B. `/etc/services`**
- C. `/etc/ports.conf`
- D. `/etc/httpd.conf`

> **Đáp án đúng:** **B.** `/etc/services`
> *Căn cứ:* [Mạng & Dịch vụ Linux] `/etc/services` ánh xạ giữa tên dịch vụ mạng và số cổng/giao thức (TCP/UDP) chuẩn. (`L050`)

### Câu 51

Dịch vụ SMTP chạy ở port nào?

- A. 22
- B. 23
- C. 24
- **D. 25**

> **Đáp án đúng:** **D.** 25
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Giao thức gửi thư SMTP mặc định hoạt động tại cổng TCP 25 (`22` là SSH, `23` là Telnet). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L051`)

### Câu 52

Dịch vụ www chạy ở port nào?

- A. 53
- **B. 80**
- C. 110
- D. 443

> **Đáp án đúng:** **B.** 80
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Dịch vụ Web HTTP truyền thống chạy ở cổng `80` (HTTPS là `443`, DNS là `53`, POP3 là `110`). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L052`)

### Câu 53

Dịch vụ nào cho phép ta truyền file qua mạng?

- A. `http`
- **B. `ftp`**
- C. `uucp`
- D. `mc`

> **Đáp án đúng:** **B.** `ftp`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] FTP (File Transfer Protocol) là dịch vụ chuyên dụng truyền tải tập tin qua mạng. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L053`)

### Câu 54

Làm thế nào để login từ xa qua mạng vào một máy Linux?

- A. Dùng `telnet`
- B. Dùng `ssh`
- C. Dùng `rlogin`
- **D. Cả 3 cách trên**

> **Đáp án đúng:** **D.** Cả 3 cách trên
> *Căn cứ:* [Mạng & Dịch vụ Linux] Cả SSH (mã hóa an toàn), Telnet và `rlogin` đều hỗ trợ đăng nhập terminal từ xa. (`L054`)

### Câu 55

Dịch vụ SSH trong Linux là gì?

- A. Secure Socket Shell
- **B. Secure Shell**
- C. Samba Shell
- D. Không là dịch vụ gì cả

> **Đáp án đúng:** **B.** Secure Shell
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] SSH là viết tắt của Secure Shell — giao thức kết nối điều khiển từ xa được mã hóa. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là d (Không là dịch vụ gì cả). (`L055`)

### Câu 56

Lệnh nào dùng để cài đặt gói phần mềm `"packagename.rpm"`?

- A. `rpm -evh packagename.rpm`
- **B. `rpm -ivh packagename.rpm`**
- C. `rpm -q packagename.rpm`
- D. `rpm -qa *.rpm`

> **Đáp án đúng:** **B.** `rpm -ivh packagename.rpm`
> *Căn cứ:* [Quản trị gói & Dịch vụ] `-i` là install (cài đặt), `-v` là verbose, `-h` là hiển thị thanh tiến trình hash. (`L056`)

### Câu 57

Để thay đổi các lựa chọn gắn kết (mount) tự động cho một hệ thống tập tin cục bộ, ta cần sửa đổi nội dung tập tin nào?

- A. `/etc/filesystems`
- **B. `/etc/fstab`**
- C. `/etc/group`
- D. `/etc/mtab`

> **Đáp án đúng:** **B.** `/etc/fstab`
> *Căn cứ:* [Hệ thống tệp & Gắn kết] `/etc/fstab` lưu các tham số mount tự động khi khởi động hệ thống. (`L057`)

### Câu 58

Trong dịch vụ httpd (Apache), để xây dựng “máy Web ảo”, ta cần chỉ khối dẫn nào?

- A. `Directory`
- B. `VirtualMachine`
- **C. `VirtualHost`**
- D. Tất cả đều sai

> **Đáp án đúng:** **C.** `VirtualHost`
> *Căn cứ:* [Mạng & Dịch vụ Linux] Khối `<VirtualHost>` cho phép cấu hình nhiều website/tên miền trên cùng một máy chủ Apache. (`L058`)

### Câu 59

Để thay đổi tên đăng nhập của tài khoản `"user"` thành `"newuser"`, ta dùng lệnh?

- A. `userchange -name newuser user`
- B. `passwd -n newuser user`
- **C. `usermod -l newuser user`**
- D. `usermod -m user newuser`

> **Đáp án đúng:** **C.** `usermod -l newuser user`
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã sửa lỗi đánh máy đề gốc] Lệnh chuẩn trong Linux là `usermod -l newuser user` (tùy chọn `-l` đổi login name; đã sửa lỗi đánh máy `usermode` -> `usermod` từ đề gốc). (`L059`)

### Câu 60

Để chỉ liệt kê danh sách các tập tin có ký tự cuối cùng trong tên là `"?"` ở thư mục hiện hành, ta dùng lệnh?

- A. `ls *?`
- B. `ls*\?`
- **C. `ls *[?]`**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** `ls *[?]`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã đính chính đáp án gốc] `ls *?` sai vì `?` là ký tự đại diện khớp bất kỳ 1 ký tự nào; `ls*\?` thiếu khoảng trắng sau `ls`; chỉ có `ls *[?]` là đúng cú pháp lọc ký tự `?` ở cuối. Kiểm định tài liệu gốc: Tài liệu gốc chọn d (Tất cả đều đúng). (`L060`)

### Câu 61

Tập tin nào chứa ánh xạ tên-địa chỉ IP cục bộ?

- A. `/etc/host.conf`
- **B. `/etc/hosts`**
- C. `/etc/resolv.conf`
- D. `/etc/named.conf`

> **Đáp án đúng:** **B.** `/etc/hosts`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] `/etc/hosts` lưu bảng ánh xạ tĩnh giữa địa chỉ IP và tên miền/hostname cục bộ. Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L061`)

### Câu 62

Lệnh nào được sử dụng để cho người dùng thiết lập lịch của riêng họ?

- A. `vi ~/.crontab`
- B. `cp /etc/crontab`
- C. `crontab -v`
- **D. `crontab -e`**

> **Đáp án đúng:** **D.** `crontab -e`
> *Căn cứ:* [Lập lịch & Shell] `crontab -e` (edit) mở trình soạn thảo để chỉnh sửa bảng lịch cron cá nhân của người dùng. (`L062`)

### Câu 63

Để chép nội dung `file1` vào cuối `file2`, sử dụng lệnh?

- A. `cat file1 file2`
- B. `more file1 > file2`
- **C. `cat file1 >> file2`**
- D. `copy file1 | file2`

> **Đáp án đúng:** **C.** `cat file1 >> file2`
> *Căn cứ:* [Thao tác tập tin & thư mục] Toán tử `>>` thực hiện nối thêm (append) đầu ra vào cuối tệp `file2` mà không ghi đè nội dung cũ. (`L063`)

### Câu 64

Lệnh nào để biết đầy đủ đường dẫn của thư mục hiện hành?

- **A. `pwd`**
- B. `path`
- C. `echo path`
- D. Không câu nào đúng

> **Đáp án đúng:** **A.** `pwd`
> *Căn cứ:* [Thao tác tập tin & thư mục] `pwd` (print working directory) in ra đường dẫn tuyệt đối của thư mục đang đứng. (`L064`)

### Câu 65

Để thực hiện phân giải ngược cho các máy thuộc mạng `192.168.20.0`, ta cần định nghĩa zone có tên?

- A. `192.168.20.in-addr.arpa`
- B. `192.168.20.0.in-addr.arpa`
- **C. `20.168.192.in-addr.arpa`**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** `20.168.192.in-addr.arpa`
> *Căn cứ:* [Mạng & Dịch vụ Linux] Tên reverse DNS zone đảo ngược các octet phần mạng (`192.168.20` -> `20.168.192`) và gắn hậu tố `.in-addr.arpa`. (`L065`)

### Câu 66

Để hủy bỏ lệnh đang thi hành, ta thực hiện:

- **A. Nhấn Ctrl + C**
- B. Nhấn Ctrl + D
- C. Nhấn Ctrl + Z
- D. Nhấn Ctrl + S

> **Đáp án đúng:** **A.** Nhấn Ctrl + C
> *Căn cứ:* [Lập lịch & Shell] `Ctrl + C` gửi tín hiệu `SIGINT` để ngắt tiến trình đang chạy ở foreground. (`L066`)

### Câu 67

Để xem nội dung của tập tin văn bản, ta dùng lệnh:

- A. `more`
- B. `less`
- C. `cat`
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* [Thao tác tập tin & thư mục] Cả `more`, `less` và `cat` đều dùng xem tệp văn bản. Lưu ý: Câu hỏi có nội dung tương tự Câu 12 trong đề gốc. (`L067`)

### Câu 68

Để tạo tập tin `"new"` chứa nội dung của hai tập tin `"data"` và `"odd"`, ta dùng lệnh:

- A. `cp data odd > new`
- B. `cp data odd >> new`
- **C. `cat data odd > new`**
- D. Tất cả đều đúng

> **Đáp án đúng:** **C.** `cat data odd > new`
> *Căn cứ:* [Thao tác tập tin & thư mục] `cat` nối nội dung nhiều tệp nguồn theo thứ tự rồi chuyển hướng `>` vào tệp `new`. (`L068`)

### Câu 69

`"/doc"` là một thư mục, lệnh nào sai trong các lệnh dưới đây?

- A. `ln -s /doc mydoc`
- **B. `ln /doc mydoc`**
- C. `rm -rf /doc`
- D. `cp -sr /doc mydoc`

> **Đáp án đúng:** **B.** `ln /doc mydoc`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã chuẩn hóa phương án D] Linux không cho phép tạo liên kết cứng (`ln` không có `-s`) tới thư mục; phương án D đã bổ sung cờ đệ quy `-r` (`cp -sr`) vì `cp -s` thiếu `-r` trên thư mục cũng báo lỗi. (`L069`)

### Câu 70

Để xem hướng dẫn cách dùng lệnh `ls`, ta thực hiện lệnh:

- A. `help ls`
- B. `list ls`
- **C. `man ls`**
- D. `doc ls`

> **Đáp án đúng:** **C.** `man ls`
> *Căn cứ:* [Lập lịch & Shell] `man` (manual) mở trang tài liệu hướng dẫn chi tiết của lệnh hệ thống. (`L070`)

### Câu 71

Lệnh nào để xóa tập tin có tên là `"-abc"`

- A. `rm -f -abc`
- B. `rm -i -abc`
- **C. `rm -- -abc`**
- D. `rm \ -abc`

> **Đáp án đúng:** **C.** `rm -- -abc`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã đính chính đáp án gốc] Dấu `--` báo hiệu kết thúc danh sách tùy chọn (flags), giúp `rm` hiểu `-abc` là tên tệp thay vì các cờ `-a -b -c`. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là a (`rm -f -abc`). (`L071`)

### Câu 72

Lệnh nào tương đương với lệnh sau `"mkdir -p /file/doc/priv"`?

- **A. `mkdir --parents /file/doc/priv`**
- B. `mkdir /file /doc /priv`
- C. `mkdir /priv /doc /file`
- D. `mkdir -p /priv/doc/file`

> **Đáp án đúng:** **A.** `mkdir --parents /file/doc/priv`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã sửa lỗi đánh máy đề gốc] Tùy chọn dài tương đương với `-p` của lệnh `mkdir` là `--parents` và giữ đúng đường dẫn `/file/doc/priv` (đề gốc in nhầm thành `--parent /priv/doc/file`). (`L072`)

### Câu 73

Trong trình soạn thảo `vi`, lệnh nào dùng để ghi và thoát?

- A. `wq`
- B. `wq!`
- **C. `:wq`**
- D. `:qw`

> **Đáp án đúng:** **C.** `:wq`
> *Căn cứ:* [Trình soạn thảo vi / Emacs] `:wq` (write and quit) lưu tệp và thoát `vi`. (`L073`)

### Câu 74

Lệnh nào tương đương với lệnh sau `"chmod u+rwx,g=rx,o-rwx myfile"`

- A. `chmod 027 myfile`
- B. `chmod 757 myfile`
- **C. `chmod 750 myfile`**
- D. Không câu nào đúng

> **Đáp án đúng:** **C.** `chmod 750 myfile`
> *Căn cứ:* [Quyền hạn & Tài khoản] `u=rwx` (`7`), `g=rx` (`5`), `o=không quyền` (`0`) tương ứng mã số `750`. (`L074`)

### Câu 75

Để chuyển về thư mục chủ của người dùng hiện hành, ta dùng lệnh?

- A. `pwd`
- **B. `cd ~`**
- C. `cd ..`
- D. `cd /home`

> **Đáp án đúng:** **B.** `cd ~`
> *Căn cứ:* [Thao tác tập tin & thư mục] Ký tự `~` đại diện cho thư mục home của người dùng hiện tại. (`L075`)

### Câu 76

Trong RedHat Linux, tên tài khoản người dùng:

- A. Là duy nhất
- B. Phân biệt chữ thường với chữ hoa
- C. Không được bắt đầu bằng một ký số
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã đính chính đáp án gốc] Tên tài khoản Linux vừa phải duy nhất, vừa phân biệt hoa/thường và theo quy chuẩn cũ không bắt đầu bằng chữ số. Kiểm định tài liệu gốc: Tài liệu gốc chỉ chọn c. (`L076`)

### Câu 77

Tập tin nào chứa khai báo địa chỉ máy chủ DNS?

- A. `/etc/named`
- **B. `/etc/resolv.conf`**
- C. `/etc/sysconfig/resolv.conf`
- D. `/etc/sysconfig/network`

> **Đáp án đúng:** **B.** `/etc/resolv.conf`
> *Căn cứ:* [Mạng & Dịch vụ Linux] `/etc/resolv.conf` khai báo các dòng `nameserver` trỏ tới IP máy chủ DNS. (`L077`)

### Câu 78

Lệnh nào tương đương với lệnh sau `"chown sales: myfile"` (với nhóm chính của user `sales` là `sales`)?

- **A. `chown sales:sales myfile`**
- B. `chgroup sales:sales myfile`
- C. `chgrp sales myfile`
- D. `chmod sales myfile`

> **Đáp án đúng:** **A.** `chown sales:sales myfile`
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã chuẩn hóa đề gốc] Cú pháp `chown sales: myfile` (có dấu `:` ngay sau tên user) đổi chủ sở hữu sang `sales` đồng thời đổi nhóm sở hữu sang nhóm chính của `sales` (`sales:sales`); nếu viết `chown sales myfile` thiếu dấu `:` như bản in lỗi thì lệnh chỉ đổi user mà giữ nguyên group cũ. (`L078`)

### Câu 79

Tập tin `/etc/sysconfig/network` có chứa thông tin về:

- **A. Tên máy tính và default gateway**
- B. Các thiết bị được sử dụng để kết nối mạng
- C. Các script dùng trong kết nối PPP và SLIP
- D. Trạng thái của mạng

> **Đáp án đúng:** **A.** Tên máy tính và default gateway
> *Căn cứ:* [Mạng & Dịch vụ Linux] Trên RedHat/CentOS cũ, `/etc/sysconfig/network` lưu `HOSTNAME` và `GATEWAY` mặc định. (`L079`)

### Câu 80

Để khóa tài khoản `"user"`, ta dùng lệnh?

- A. `usermod -L user`
- B. `passwd -l user`
- C. A và B đều sai
- **D. A và B đều đúng**

> **Đáp án đúng:** **D.** A và B đều đúng
> *Căn cứ:* [Quyền hạn & Tài khoản] Cả `usermod -L` và `passwd -l` đều thêm dấu `!` vào đầu chuỗi mật khẩu trong `/etc/shadow` để khóa đăng nhập bằng mật khẩu. (`L080`)

### Câu 81

Tiến trình `init`:

- A. Luôn có PID = 1
- B. Không thể kết thúc được
- C. Gọi khởi động các tiến trình khác
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* [Quá trình khởi động & Runlevel] `init` là tiến trình đầu tiên ở user-space (`PID 1`), tiến trình cha gốc của hệ thống và được kernel bảo vệ khỏi lệnh `kill`. (`L081`)

### Câu 82

Tập tin nào được sử dụng để thay đổi mức thi hành mặc định (default runlevel)?

- A. `/etc/grub.conf`
- B. `/etc/runlevel`
- **C. `/etc/inittab`**
- D. `/etc/init.conf`

> **Đáp án đúng:** **C.** `/etc/inittab`
> *Căn cứ:* [Quá trình khởi động & Runlevel] Trong hệ thống SysVinit, dòng `id:X:initdefault:` trong `/etc/inittab` quy định runlevel mặc định. (`L082`)

### Câu 83

Trong trình soạn thảo `vi`, để chuyển về chế độ lệnh, ta nhấn:

- **A. `ESC`**
- B. `INS`
- C. `Ctrl + Shift`
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** `ESC`
> *Căn cứ:* [Trình soạn thảo vi / Emacs] Phím `ESC` đưa trình soạn thảo `vi` từ chế độ nhập văn bản về chế độ lệnh (Command/Normal mode). (`L083`)

### Câu 84

Có thể tạo một Symbolic Link chỉ tới một tập tin không tồn tại hay không?

- **A. Có**
- B. Không
- C. Tùy trường hợp
- D. Tất cả đều sai

> **Đáp án đúng:** **A.** Có
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã đính chính đáp án gốc] Lệnh `ln -s` luôn tạo được liên kết mềm (dangling symlink) trỏ tới đường dẫn đích kể cả khi tệp đích chưa tồn tại. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là c (Tùy trường hợp). (`L084`)

### Câu 85

Tập tin script nào chứa khai báo định tuyến?

- A. `/etc/sysconfig/network`
- B. `/etc/sysconfig/route`
- **C. `/etc/sysconfig/static-routes`**
- D. `/etc/sysconfig/network-scripts/routes`

> **Đáp án đúng:** **C.** `/etc/sysconfig/static-routes`
> *Căn cứ:* [Mạng & Dịch vụ Linux] Trong dòng RedHat truyền thống, `/etc/sysconfig/static-routes` dùng để khai báo các tuyến tĩnh. (`L085`)

### Câu 86

Khi tạo một tài khoản người dùng, thông tin nào bắt buộc phải được cung cấp?

- A. Tên đầy đủ (Full Name)
- **B. Tên đăng nhập**
- C. Mã nhận diện tài khoản (UID)
- D. Shell

> **Đáp án đúng:** **B.** Tên đăng nhập
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã đính chính đáp án gốc] Khi chạy `useradd`, chỉ bắt buộc cung cấp tên đăng nhập (username); UID, thư mục home và shell có thể do hệ thống tự cấp mặc định. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là c (UID). (`L086`)

### Câu 87

Nếu muốn xem `"crond"` được cấu hình để khởi động ở mức thi hành (runlevel) nào, ta thi hành lệnh?

- A. `chkconfig -list -crond`
- B. `chkconfig -l crond`
- **C. `chkconfig --list crond`**
- D. `chkconfig crond`

> **Đáp án đúng:** **C.** `chkconfig --list crond`
> *Căn cứ:* [Quản trị gói & Dịch vụ — Đã đính chính đáp án gốc] Cú pháp đúng là `chkconfig --list crond` (hai dấu gạch ngang trước `list`). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L087`)

### Câu 88

`"/xyz"` là một symbolic link của `"/tmp/dir"`, lệnh nào sau đây cho phép ta chuyển vào thư mục `"/tmp/dir"`?

- A. `cd -L /xyz`
- B. `cd -P /xyz`
- C. `cd /xyz`
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* [Thao tác tập tin & thư mục] Cả 3 đều chuyển vào thư mục đích: `-L` giữ đường dẫn symlink, `-P` giải phân giải sang đường dẫn vật lý `/tmp/dir`. (`L088`)

### Câu 89

Để bật ngay lập tức chức năng chuyển gói tin (IP Forward), ta thực hiện:

- A. Sửa nội dung tập tin `"/etc/sysctl.conf"`
- **B. Thi hành lệnh `echo 1 > /proc/sys/net/ipv4/ip_forward`**
- C. Thi hành lệnh `echo 1 > net.ipv4.ip_forward`
- D. Thi hành lệnh `./proc/sys/net/ipv4/ip_forward=1`

> **Đáp án đúng:** **B.** Thi hành lệnh `echo 1 > /proc/sys/net/ipv4/ip_forward`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Ghi giá trị `1` vào tệp ảo `/proc/sys/net/ipv4/ip_forward` kích hoạt chuyển tiếp gói tin IPv4 ngay lập tức trong kernel (còn `sysctl.conf` cần `sysctl -p` hoặc reboot). Kiểm định tài liệu gốc: Tài liệu gốc bỏ trống đáp án. (`L089`)

### Câu 90

Cho biết ý nghĩa của một mục từ `crond` như sau: `10 5 * * * /bin/foo`

- A. Thực thi `/bin/foo` vào lúc 10:05 sáng mỗi ngày
- B. Thực thi `/bin/foo` vào 10 tháng 5 hàng năm
- **C. Thực thi `/bin/foo` vào lúc 5:10 sáng mỗi ngày**
- D. Không câu nào đúng

> **Đáp án đúng:** **C.** Thực thi `/bin/foo` vào lúc 5:10 sáng mỗi ngày
> *Căn cứ:* [Lập lịch & Shell] Trường thứ nhất là phút (`10`), trường thứ hai là giờ (`5`) -> 5 giờ 10 phút sáng hàng ngày. (`L090`)

### Câu 91

Để xem thông tin về phần chia đĩa cứng trên hệ thống, ta dùng lệnh:

- A. `fdisk /dev/had`
- B. `fdisk /dev/sc`
- C. `list /dev/had`
- **D. `fdisk -l`**

> **Đáp án đúng:** **D.** `fdisk -l`
> *Căn cứ:* [Hệ thống tệp & Gắn kết] `fdisk -l` liệt kê bảng phân vùng của các ổ đĩa trên hệ thống. (`L091`)

### Câu 92

Để kiểm tra dung lượng đĩa cứng còn trống, ta dùng lệnh:

- A. `du -a`
- B. `df -a`
- **C. `df`**
- D. `du`

> **Đáp án đúng:** **C.** `df`
> *Căn cứ:* [Hệ thống tệp & Gắn kết — Đã đính chính đáp án gốc] `df` (disk free) là lệnh chuẩn kiểm tra dung lượng trống của các phân vùng thực; `df -a` hiển thị thêm cả các pseudo-filesystem dung lượng 0 gây nhiễu. Kiểm định tài liệu gốc: Tài liệu gốc chọn b (`df -a`). (`L092`)

### Câu 93

Để kết thúc tiến trình có `PID=1`, ta thi hành lệnh:

- A. `kill -15 1`
- B. `kill -9 1`
- C. `kill -p 1`
- **D. Không có lệnh nào**

> **Đáp án đúng:** **D.** Không có lệnh nào
> *Căn cứ:* [Quản lý tiến trình — Đã đính chính đáp án gốc] Nhân Linux bảo vệ đặc biệt tiến trình `PID 1` (`init`/`systemd`) trước các tín hiệu `kill -9` hay `-15` để tránh sập nhân (kernel panic); không thể dùng `kill` để kết thúc `PID 1`. Kiểm định tài liệu gốc: Tài liệu gốc chọn sai là b (`kill -9 1`). (`L093`)

### Câu 94

Thư mục `/dev` chứa:

- A. Các tập tin dùng phát triển hệ thống
- B. Các tập tin rác, tạm thời
- C. Các tập tin đại diện trạng thái hiện hành của hệ thống
- **D. Các tập tin đại diện thiết bị**

> **Đáp án đúng:** **D.** Các tập tin đại diện thiết bị
> *Căn cứ:* [Hệ thống tệp & Gắn kết] `/dev` (devices) chứa các tệp thiết bị khối và thiết bị ký tự (như `/dev/sda`, `/dev/tty`). (`L094`)

### Câu 95

Để tạo thêm một địa chỉ IP `192.168.10.5/24` cho giao tiếp mạng `eth0`, ta dùng lệnh:

- A. `alias eth0 192.168.10.5 up`
- **B. `ifconfig eth0:0 192.168.10.5 netmask 255.255.255.0 up`**
- C. `ifconfig eth0:0 192.168.10.5`
- D. `if-cfg eth0:0 192.168.10.5`

> **Đáp án đúng:** **B.** `ifconfig eth0:0 192.168.10.5 netmask 255.255.255.0 up`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Lệnh chuẩn để tạo IP alias với mặt nạ `/24` là chỉ định rõ `netmask 255.255.255.0` và kích hoạt `up`. Kiểm định tài liệu gốc: Tài liệu gốc chọn c (thiếu khai báo `netmask` và `up`). (`L095`)

### Câu 96

Trong tập tin khai báo các tham số cho zone, bản ghi `SOA`:

- **A. Bắt buộc phải có**
- B. Được đặt tùy ý trong tập tin
- C. Được phép khai báo nhiều lần
- D. Tất cả đều đúng

> **Đáp án đúng:** **A.** Bắt buộc phải có
> *Căn cứ:* [Mạng & Dịch vụ Linux] Mỗi tệp cấu hình DNS zone bắt buộc phải có duy nhất một bản ghi SOA (Start of Authority) ở phần đầu. (`L096`)

### Câu 97

Để sao chép tất cả nội dung có trong thư mục `/dir` vào thư mục `/tmp`, thi hành lệnh:

- A. `cp -r /dir/*/tmp`
- **B. `cp -a /dir/* /tmp`**
- C. `cp --parents /dir/* /tmp`
- D. Tất cả đều đúng

> **Đáp án đúng:** **B.** `cp -a /dir/* /tmp`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã đính chính đáp án gốc] `cp --parents` không có `-r` sẽ bỏ qua các thư mục con nên đáp án d sai; `cp -a` vừa đệ quy (`-r`) vừa giữ nguyên thuộc tính và liên kết nên chuẩn xác nhất (`cp -r` cũng hợp lệ). Kiểm định tài liệu gốc: Tài liệu gốc chọn d (Tất cả đều đúng). (`L097`)

### Câu 98

Chương trình nào dùng để kiểm tra cấu hình dịch vụ DNS?

- A. `dnscheck`
- B. `BIND`
- **C. `nslookup`**
- D. `resolve`

> **Đáp án đúng:** **C.** `nslookup`
> *Căn cứ:* [Mạng & Dịch vụ Linux] Trong 4 phương án, `nslookup` dùng để kiểm tra khả năng phân giải của máy chủ DNS (còn kiểm tra cú pháp tệp cấu hình BIND là `named-checkconf`). (`L098`)

### Câu 99

Trong tập tin `"httpd.conf"` khai báo nào dưới đây là sai:

- **A. `Alias /image/ /ftp/pub`**
- B. `DocumentRoot /var/www/html`
- C. `ServerRoot /etc/httpd`
- D. `DirectoryIndex index.cgi`

> **Đáp án đúng:** **A.** `Alias /image/ /ftp/pub`
> *Căn cứ:* [Mạng & Dịch vụ Linux — Đã đính chính đáp án gốc] Trong Apache, chỉ thị `Alias` yêu cầu dấu `/` ở cuối phải nhất quán hai vế; viết `Alias /image/ /ftp/pub` (có `/` bên trái nhưng thiếu `/` bên phải) sẽ gây lỗi ghép sai đường dẫn tệp. Kiểm định tài liệu gốc: Tài liệu gốc chọn d (`DirectoryIndex index.cgi` là hoàn toàn hợp lệ). (`L099`)

### Câu 100

Lệnh nào dùng để xóa toàn bộ thư mục `/dir`?

- A. `rm -f /dir`
- **B. `rm -r /dir`**
- C. `rmdir /dir`
- D. `rmdir -p /dir`

> **Đáp án đúng:** **B.** `rm -r /dir`
> *Căn cứ:* [Thao tác tập tin & thư mục] `rm -r` xóa đệ quy cả thư mục và toàn bộ nội dung bên trong; `rmdir` chỉ xóa thư mục rỗng. (`L100`)

### Câu 101

Để tìm tất cả các sự khác nhau giữa hai tập tin, ta dùng lệnh:

- A. `cmp`
- **B. `diff`**
- C. `wc`
- D. Tất cả đều sai

> **Đáp án đúng:** **B.** `diff`
> *Căn cứ:* [Thao tác tập tin & thư mục] `diff` so sánh từng dòng và in ra toàn bộ sự khác biệt giữa hai tệp; `cmp` dừng lại ở byte khác nhau đầu tiên. (`L101`)

### Câu 102

Cấu trúc inode trong extfs, bao gồm:

- A. 10 con trỏ
- B. 13 con trỏ
- C. 16 con trỏ
- **D. Không câu nào đúng**

> **Đáp án đúng:** **D.** Không câu nào đúng
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Inode của hệ thống tệp ext2/ext3/ext4 chuẩn có 15 con trỏ khối dữ liệu (`12` trực tiếp + `1` gián tiếp bậc 1 + `1` bậc 2 + `1` bậc 3). (`L102`)

### Câu 103

Lệnh nào dùng để liệt kê danh sách tất cả các tập tin có phần mở rộng dài 1 ký tự và không chứa các ký tự trong khoảng từ `"w"` đến `"z"` trong thư mục hiện hành?

- A. `ls *.!w | .!z`
- **B. `ls *.[!w-z]`**
- C. `ls !*.[wz]`
- D. `ls *.[!wz]`

> **Đáp án đúng:** **B.** `ls *.[!w-z]`
> *Căn cứ:* [Thao tác tập tin & thư mục — Đã sửa lỗi dải ký tự đề gốc] Mẫu `[!w-z]` phủ định dải ký tự hợp lệ theo thứ tự ASCII từ `w` đến `z` cho phần mở rộng 1 ký tự (đề gốc in ngược dải thành `x-w`). (`L103`)

### Câu 104

Để tạo tài khoản người dùng `"abc"` có nhóm chính (primary group) là `"group"`, ta dùng lệnh:

- **A. `useradd -g group abc`**
- B. `useradd -G group abc`
- C. `useradd -m group abc`
- D. `useradd group abc`

> **Đáp án đúng:** **A.** `useradd -g group abc`
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã làm rõ ngữ cảnh] `-g` chỉ định nhóm chính (primary group) khi tạo user, còn `-G` thêm user vào các nhóm phụ (supplementary groups). (`L104`)

### Câu 105

Theo khuyến nghị phân vùng truyền thống (gồm phân vùng gốc và phân vùng swap riêng), cần tạo ít nhất bao nhiêu partition khi cài đặt LINUX?

- A. 1
- **B. 2**
- C. Lớn hơn 2

> **Đáp án đúng:** **B.** 2
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Theo khuyến nghị truyền thống của giáo trình gồm tối thiểu 2 phân vùng: gốc (`/`) và bộ nhớ ảo (`swap`); về mặt kỹ thuật nhân Linux vẫn có thể chạy chỉ với `1` phân vùng `/` (dùng swapfile hoặc không swap). (`L105`)

### Câu 106

File nào trong số các file dưới đây chứa các biến môi trường toàn cục (áp dụng chung cho mọi người dùng) khi sử dụng Bash Login Shell?

- A. `~/.profile`
- B. `/bash`
- **C. `/etc/profile`**
- D. `~/bash`

> **Đáp án đúng:** **C.** `/etc/profile`
> *Căn cứ:* [Lập lịch & Shell — Đã làm rõ ngữ cảnh] `/etc/profile` thiết lập biến môi trường hệ thống toàn cục cho mọi người dùng ở Bash login shell, còn `~/.profile` là tệp cấu hình riêng cho từng cá nhân. (`L106`)

### Câu 107

Tất cả các nhóm được liệt kê trong file `/etc/group`. Mỗi nhóm một dòng. Hãy xác định trật tự đúng của các trường:

- **A. `groupname, password, GID, member list`**
- B. `GID, groupname, password, member list`
- C. `groupname, GID, password, member list`
- D. `GID, member list, groupname, password`

> **Đáp án đúng:** **A.** `groupname, password, GID, member list`
> *Căn cứ:* [Quyền hạn & Tài khoản] Định dạng mỗi dòng trong `/etc/group` là: `tên_nhóm:mật_khẩu:GID:danh_sách_thành_viên`. (`L107`)

### Câu 108

Bạn sử dụng lệnh `useradd -m sapa` song user `sapa` không đăng nhập vào được. Để đăng nhập được ta phải làm gì?

- **A. Cần đăng ký mật khẩu cho user `sapa` bằng lệnh `passwd sapa`**
- B. Phải tạo thư mục home cho `sapa` và tạo quyền cho phép truy cập
- C. Bạn cần biên tập lại file `/etc/passwd` và đăng ký shell cho account `sapa`
- D. Tên người dùng nhỏ hơn 5 ký tự

> **Đáp án đúng:** **A.** Cần đăng ký mật khẩu cho user `sapa` bằng lệnh `passwd sapa`
> *Căn cứ:* [Quyền hạn & Tài khoản] Sau `useradd -m`, thư mục home đã có nhưng mật khẩu chưa được thiết lập nên cần chạy `passwd sapa`. (`L108`)

### Câu 109

Bạn tạo một user `sinhvien` mới bằng cách thêm vào `/etc/passwd` dòng: `sinhvien:abcdef:501:501:tensinhvien:/home/sinhvien:/bin/bash`. Sau đó không logon được dù tên và mật khẩu đúng. Điều gì đã xảy ra?

- A. UID và GID giống nhau
- B. Bạn không gõ khoảng trống hoặc ngoặc kép vào những vị trí cần thiết
- **C. Bạn không thể nhập mật khẩu trực tiếp. Cần dùng lệnh `passwd` để đăng ký mật khẩu cho user**
- D. Tên người dùng quá ngắn, tối thiểu phải 6 ký tự

> **Đáp án đúng:** **C.** Bạn không thể nhập mật khẩu trực tiếp. Cần dùng lệnh `passwd` để đăng ký mật khẩu cho user
> *Căn cứ:* [Quyền hạn & Tài khoản] Trường mật khẩu trong `/etc/passwd` hoặc `/etc/shadow` lưu chuỗi băm một chiều (hoặc dấu `x`), không lưu mật khẩu văn bản rõ trực tiếp. (`L109`)

### Câu 110

Mở file `/etc/passwd` ta thấy có các dòng. Trật tự nào sau đây của các trường là đúng:

- A. `username, password, UID, GID, home directory, command, comment`
- **B. `username, password, UID, GID, comment, home directory, shell`**
- C. `UID, username, password, GID, home directory, comment, command`
- D. `username, password, UID, group name, GID, home directory, comment`

> **Đáp án đúng:** **B.** `username, password, UID, GID, comment, home directory, shell`
> *Căn cứ:* [Quyền hạn & Tài khoản — Đã bổ sung trường bị thiếu] Mỗi dòng `/etc/passwd` gồm đủ 7 trường theo thứ tự `username:password(x):UID:GID:Comment(GECOS):Home_Directory:Shell` (đề gốc liệt kê thiếu trường `password`). (`L110`)

### Câu 111

Bạn có một máy tính đang cài Windows 98 và muốn cài thêm Linux song không còn đủ không gian đĩa trống. Cách nào tối ưu nhất?

- **A. Sử dụng Disk Manager để thay đổi lại kích thước (resize) của partition chứa Windows 98**
- B. Phân hoạch lại đĩa cứng từ đầu; cài lại Windows 98 và sau đó cài Linux
- C. Không thể cài Windows 98 và Linux trên cùng một máy tính
- D. Tạo một directory trong Windows 98 và cài Linux vào directory này

> **Đáp án đúng:** **A.** Sử dụng Disk Manager để thay đổi lại kích thước (resize) của partition chứa Windows 98
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Thu gọn (resize) phân vùng Windows hiện tại để tạo không gian chưa phân bổ cho Linux mà không mất dữ liệu. (`L111`)

### Câu 112

Bạn đang cài Linux lên máy tính. Bạn muốn có 5 partitions khác nhau và đã tạo được 4 partition. Còn partition thứ 5 không tạo được. Điều gì đã xảy ra:

- A. Hard drive của bạn không đủ chỗ để tạo hơn 4 partition
- B. Bạn phải tạo swap partition
- **C. Bạn đã tạo ra 4 primary partitions**
- D. Linux không cho phép tạo hơn 4 partitions

> **Đáp án đúng:** **C.** Bạn đã tạo ra 4 primary partitions
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Bảng phân vùng MBR chỉ hỗ trợ tối đa 4 phân vùng chính (Primary); muốn có từ 5 phân vùng trở lên phải dùng 1 phân vùng mở rộng (Extended) chứa các phân vùng logic. (`L112`)

### Câu 113

Quan sát file `/etc/passwd`, bạn thấy trong trường password chứa ký hiệu `'x'`. Ý nghĩa của ký tự này là gì?

- A. Password đã được mã hoá
- **B. Bạn đang sử dụng shadow password**
- C. Tất cả passwords đều rỗng
- D. Tất cả passwords đều hết hạn

> **Đáp án đúng:** **B.** Bạn đang sử dụng shadow password
> *Căn cứ:* [Quyền hạn & Tài khoản] Ký tự `x` báo hiệu mật khẩu thực sự được tách sang tệp bảo mật `/etc/shadow`. (`L113`)

### Câu 114

Sau khi dùng lệnh `userdel Dung` để xóa user, trong home directory vẫn còn thư mục của user này. Dùng lệnh nào để khẳng định home directory cũng bị xóa?

- A. `userdel -m Dung`
- B. `userdel -u Dung`
- C. `userdel -l Dung`
- **D. `userdel -r Dung`**

> **Đáp án đúng:** **D.** `userdel -r Dung`
> *Căn cứ:* [Quyền hạn & Tài khoản] Tùy chọn `-r` (remove) yêu cầu `userdel` xóa luôn thư mục home và hộp thư mail spool của người dùng. (`L114`)

### Câu 115

Bạn Dung có username là `sapa`. Bạn ấy quên mật khẩu đăng nhập. Lệnh nào sẽ giúp reset lại mật khẩu của bạn ấy?

- A. `passwd Dung`
- B. `resetpassw`
- C. `su sapa`
- **D. `passwd sapa`**

> **Đáp án đúng:** **D.** `passwd sapa`
> *Căn cứ:* [Quyền hạn & Tài khoản] Lệnh `passwd` truyền vào tên đăng nhập (username) là `sapa` chứ không phải tên thật `Dung`. (`L115`)

### Câu 116

File nào xác định tất cả các user trên hệ thống của bạn?

- **A. `/etc/passwd`**
- B. `/etc/users`
- C. `/etc/password`
- D. `/etc/user.conf`

> **Đáp án đúng:** **A.** `/etc/passwd`
> *Căn cứ:* [Quyền hạn & Tài khoản] `/etc/passwd` là cơ sở dữ liệu tài khoản người dùng cục bộ của Linux. (`L116`)

### Câu 117

Những user name nào sau đây không đúng?

- **A. `Theresa Hadden`**
- B. `thadden`
- C. `TheresaH`
- D. `T.H.`

> **Đáp án đúng:** **A.** `Theresa Hadden`
> *Căn cứ:* [Quyền hạn & Tài khoản] Tên tài khoản Linux không được chứa khoảng trắng. (`L117`)

### Câu 118

Dung lượng nhỏ nhất cho phép đối với các swap partition là:

- **A. 16 MB**
- B. 64 MB
- C. 128 MB
- D. 256 MB

> **Đáp án đúng:** **A.** 16 MB
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Theo mốc giáo trình và quy chuẩn cài đặt cũ, mức tối thiểu của phân vùng swap được tính là 16 MB. (`L118`)

### Câu 119

Máy tính có hai ổ đĩa cứng IDE và mỗi đĩa cứng chia thành hai partitions. Các partition trên máy của bạn có tên là gì:

- A. `hda1, hda2, hda3, hda4`
- **B. `hda1, hda2, hdb1, hdb2`**
- C. `sda1, sda2, sda1, sdb2`
- D. `sda1, sda2, sda3, sda4`

> **Đáp án đúng:** **B.** `hda1, hda2, hdb1, hdb2`
> *Căn cứ:* [Hệ thống tệp & Gắn kết] Đĩa IDE thứ nhất là `hda` (`hda1`, `hda2`), đĩa IDE thứ hai là `hdb` (`hdb1`, `hdb2`). (`L119`)

### Câu 120

Hãy cho biết chương trình shell sau đây xuất ra nội dung nào đúng (với input người dùng nhập là `"Mot ngay dep troi"`):

```bash
#!/bin/sh
myvar="Chao ban"
echo $myvar
echo 'message : $myvar'
echo "message : $myvar"
echo "message :\$myvar"
echo "Nhap noi dung text"
read myvar
echo '$myvar' se la $myvar
exit 0
```

- **A. `Chao ban / message : $myvar / message : Chao ban / message : $myvar / Nhap noi dung text / Mot ngay dep troi / $myvar se la Mot ngay dep troi`**
- B. `message : $myvar / Chao ban / message : Chao ban / message : $myvar / Nhap noi dung text / Mot ngay dep troi / $myvar se la Mot ngay dep troi`
- C. `Nhap noi dung text / message : $myvar / message : Chao ban / message : $myvar / Chao ban / Mot ngay dep troi / $myvar se la Mot ngay dep troi`
- D. `Chao ban / Nhap noi dung text / message : $myvar / message : $myvar / message : Chao ban / Mot ngay dep troi / $myvar se la Mot ngay dep troi`

> **Đáp án đúng:** **A.** `Chao ban / message : $myvar / message : Chao ban / message : $myvar / Nhap noi dung text / Mot ngay dep troi / $myvar se la Mot ngay dep troi`
> *Căn cứ:* [Lập lịch & Shell] Nháy đơn `'...'` giữ nguyên chữ `$myvar`, nháy kép `"..."` thay thế giá trị biến trừ khi có dấu `\` thoát trước `$`, và `read` gán giá trị mới cho `$myvar` ở dòng cuối. (`L120`)
