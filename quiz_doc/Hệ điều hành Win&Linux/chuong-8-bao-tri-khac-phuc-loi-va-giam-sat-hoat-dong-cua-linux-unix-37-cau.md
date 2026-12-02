# Chương 8: Bảo trì, khắc phục lỗi và giám sát hoạt động của Linux/Unix (37 câu)

## Chương 8: Bảo trì, khắc phục lỗi và giám sát hoạt động của Linux/Unix

### Câu 1

Trong Ubuntu các thao tác của người dùng được lưu trong

- A. .history
- B. .session_history
- **C. .bash_history**
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **C.** .bash_history
> *Căn cứ:* Shell Bash mặc định trên Ubuntu lưu lịch sử các câu lệnh người dùng đã thực thi vào tệp ẩn `~/.bash_history` trong thư mục cá nhân của từng người dùng.

### Câu 2

Lệnh nào thay đổi chủ sở hữu của file int1487.txt thành cuongnh và nhóm sở hữu là d22at?

- A. Chown cuongnh d22at int1487.txt
- **B. Chown cuongnh:d22at int1487.txt**
- C. Chown d22at cuongnh int1487.txt
- D. Chown d22at:cuongnh int1487.txt

> **Đáp án đúng:** **B.** Chown cuongnh:d22at int1487.txt
> *Căn cứ:* Cú pháp chuẩn của lệnh `chown` (trong đề viết hoa chữ cái đầu `Chown`) để đổi đồng thời chủ sở hữu và nhóm sở hữu là `chown user:group ten_file`, tức `cuongnh:d22at int1487.txt` (người dùng đứng trước dấu hai chấm, nhóm đứng sau).

### Câu 3

Trong môi trường Linux, tập tin ... ghi nhận tất cả giao dịch giữa Web Server và Web client.

- A. /var/log/httpd.log
- **B. /var/log/httpd/access_log**
- C. /var/log/messages
- D. /var/log/httpd/transaction_log

> **Đáp án đúng:** **B.** /var/log/httpd/access_log
> *Căn cứ:* Trên các bản phân phối Linux dùng Apache HTTP Server (`httpd`), nhật ký `/var/log/httpd/access_log` ghi nhận toàn bộ các yêu cầu và giao dịch truy cập giữa máy khách (Web client) và máy chủ Web; `/var/log/messages` ghi log chung của hệ thống.

### Câu 4

Dịch vụ sao lưu và khôi phục của Ubuntu chỉ cho phép sao lưu ra thiết bị lưu trữ cục bộ như đĩa cứng hay đĩa quang

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Tiện ích sao lưu của Ubuntu (như `Deja Dup` / Backups) hỗ trợ sao lưu cả ra thiết bị cục bộ lẫn lưu trữ từ xa qua mạng (SSH/SFTP, FTP, Samba/Windows share, WebDAV hoặc dịch vụ đám mây).

### Câu 5

Lệnh nào được sử dụng để cho người dùng thiết lập lịch của riêng họ?

- A. vi ~/.crontab
- B. cp /etc/crontab
- C. crontab –v
- **D. crontab –e**

> **Đáp án đúng:** **D.** crontab –e
> *Căn cứ:* Lệnh `crontab -e` (edit) mở tệp lịch tác vụ cá nhân của người dùng hiện tại để thêm, sửa hoặc xóa lịch chạy định kỳ; còn `/etc/crontab` là tệp cấu hình cron chung của toàn hệ thống.

### Câu 6

Để tạm thời stop một card mạng ta dùng lệnh nào

- A. ifconfig eth0 up
- B. ifconfig eth0 stop
- C. ifconfig eth0 start
- **D. ifconfig eth0 down**

> **Đáp án đúng:** **D.** ifconfig eth0 down
> *Căn cứ:* Lệnh `ifconfig` dùng tham số `down` để tắt tạm thời giao diện mạng (`ifconfig eth0 down`) và `up` để bật lại, không có tham số `stop`. [Đề gốc chọn B. ifconfig eth0 stop]

### Câu 7

Lựa chọn nào đúng cho cài đặt chế độ khởi động dịch vụ trong Windows Server

- A. Stop
- B. Start
- **C. Auto**
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **C.** Auto
> *Căn cứ:* Trong trình quản lý dịch vụ (Services) của Windows Server, chế độ khởi động của dịch vụ gồm `Automatic` (`Auto`), `Manual`, `Disabled` (và Automatic Delayed Start); `Start` hay `Stop` là trạng thái/hành động điều khiển dịch vụ chứ không phải chế độ khởi động.

### Câu 8

Chương trình cho phép sao lưu hệ thống Linux ra ổ cứng sử dụng giao diện Web là

- **A. BackupPC**
- B. BackupServer
- C. BackupWorkstation
- D. Backup

> **Đáp án đúng:** **A.** BackupPC
> *Căn cứ:* `BackupPC` là phần mềm mã nguồn mở hỗ trợ sao lưu hệ thống Linux/Windows ra ổ đĩa cứng máy chủ sao lưu và quản trị thông qua giao diện Web.

### Câu 9

Trong RedHat Linux, tên tài khoản người dùng:

- A. Là duy nhất
- B. Phân biệt chữ thường với chữ hoa
- C. Không được bắt đầu bằng một ký số
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Trong RedHat Linux, tên tài khoản người dùng (username) phải là duy nhất trên hệ thống, có phân biệt chữ hoa với chữ thường (case-sensitive) và theo quy chuẩn đặt tên chuẩn POSIX/Shadow-utils không bắt đầu bằng chữ số.

### Câu 10

Cho biết ý nghĩa của một mục từ crond như sau: `10 5 * * * /bin/foo`

- A. Thực thi /bin/foo vào lúc 10:05 sáng mỗi ngày
- B. Thực thi /bin/foo vào 10 tháng 5 hàng năm
- **C. Thực thi /bin/foo vào lúc 5:10 sáng mỗi ngày**
- D. Không câu nào đúng

> **Đáp án đúng:** **C.** Thực thi /bin/foo vào lúc 5:10 sáng mỗi ngày
> *Căn cứ:* Cấu trúc 5 trường thời gian của `crontab` lần lượt là `phút (10) giờ (5) ngày_trong_tháng (*) tháng (*) thứ_trong_tuần (*)`, do đó dòng lệnh này thực thi `/bin/foo` vào lúc 5 giờ 10 phút sáng hằng ngày.

### Câu 11

Chương trình soạn thảo văn bản nào là phổ biến nhất trong hđh Linux:

- **A. vi**
- B. Word
- C. Emacs
- D. Pico

> **Đáp án đúng:** **A.** vi
> *Căn cứ:* `vi` (và bản cải tiến `vim`) là trình soạn thảo văn bản dòng lệnh tiêu chuẩn có mặt trên hầu như mọi bản phân phối Linux/Unix (thuộc chuẩn POSIX); `Word` là phần mềm trên Windows/macOS.

### Câu 12

Làm thế nào để login từ xa qua mạng vào một máy Linux

- A. Dùng telnet
- B. Dùng ssh
- C. Dùng rlogin
- **D. Cả 3 cách trên**

> **Đáp án đúng:** **D.** Cả 3 cách trên
> *Căn cứ:* Cả ba công cụ `telnet`, `ssh` và `rlogin` đều cho phép đăng nhập từ xa qua mạng vào máy Linux (trong đó `ssh` được khuyến dùng vì mã hóa kết nối, còn `telnet` và `rlogin` truyền văn bản rõ).

### Câu 13

Câu lệnh sudo auditctl -w /var/www/html có tác dụng

- A. Thực hiện việc giám sát truy nhập tới thư mục var/www/html
- **B. Yêu cầu chương trình kiểm toán giám sát truy nhập tới thư mục var/www/html**
- C. Loại bỏ việc giám sát truy nhập tới thư mục var/www/html
- D. Tất cả các lựa chọn đều đúng

> **Đáp án đúng:** **B.** Yêu cầu chương trình kiểm toán giám sát truy nhập tới thư mục var/www/html
> *Căn cứ:* Lệnh `auditctl` dùng để cấu hình quy tắc cho dịch vụ kiểm toán `auditd` trên Linux; tùy chọn `-w /var/www/html` thêm quy tắc theo dõi (watch) mọi truy nhập vào đường dẫn `/var/www/html`.

### Câu 14

Để chép nội dung file1 vào cuối file2, sử dụng lệnh?

- A. cat file1 file2
- B. more file1 >file2
- **C. cat file1 >> file2**
- D. copy file1 | file2

> **Đáp án đúng:** **C.** cat file1 >> file2
> *Căn cứ:* Toán tử `>>` chuyển hướng đầu ra chuẩn để ghi nối (append) vào cuối tệp đích mà không ghi đè dữ liệu cũ, nên `cat file1 >> file2` sẽ nối nội dung `file1` vào cuối `file2`; toán tử `>` sẽ ghi đè.

### Câu 15

“/xyz” là một symbolic link của “/tmp/dir”, lệnh nào sau đây cho phép ta chuyển vào thư mục “/tmp/dir”?

- A. cd –L /xyz
- B. cd –P /xyz
- C. cd /xyz
- **D. Tất cả đều đúng**

> **Đáp án đúng:** **D.** Tất cả đều đúng
> *Căn cứ:* Cả `cd /xyz` (mặc định theo đường dẫn logic), `cd -L /xyz` (theo liên kết tượng trưng) và `cd -P /xyz` (theo đường dẫn vật lý thực) đều chuyển thư mục làm việc hiện tại vào đích `/tmp/dir` mà `/xyz` trỏ tới.

### Câu 16

Chọn đáp án đúng nhất về file passwd:

- A. Thay đổi mật khẩu người dùng (lưu tại /etc và bản sao lưu tại /usr/bin)
- **B. /etc/passwd dùng lưu trữ thông tin người dùng, còn /usr/bin/passwd là lệnh thay đổi mật khẩu**
- C. Lưu trữ thông tin người dùng (lưu tại /etc và bản sao lưu tại /usr/bin)
- D. Thực hiện hai chức năng trên (lưu tại /etc và bản sao lưu tại /usr/bin)

> **Đáp án đúng:** **B.** /etc/passwd dùng lưu trữ thông tin người dùng, còn /usr/bin/passwd là lệnh thay đổi mật khẩu
> *Căn cứ:* Trên Linux/Unix, `/etc/passwd` là tệp văn bản lưu thông tin tài khoản người dùng (username, UID, GID, home directory, shell), còn `/usr/bin/passwd` là tệp thực thi của lệnh `passwd` dùng để đổi mật khẩu.

### Câu 17

Mục tiêu chính của việc kiểm toán hệ thống là

- A. Phát hiện xâm nhập vào hệ thống quản lý
- B. Phát hiện việc lây nhiễm các phần mềm độc hại
- C. Phát hiện các bất thường trong quá trình vận hành hệ thống
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Kiểm toán hệ thống (System Auditing) ghi nhận và phân tích các sự kiện bảo mật, truy nhập và vận hành nhằm phát hiện xâm nhập trái phép, dấu hiệu lây nhiễm phần mềm độc hại cũng như các bất thường trong quá trình hoạt động.

### Câu 18

Anh/Chị hãy chọn phát biểu đúng nhất về chương trình lập lịch trong Linux.

- A. Lệnh at thực hiện các tiến trình tại một thời điểm định trước, lệnh batch thực hiện các tiến trình khi mức tải của hệ thống dưới 30%
- **B. Lệnh at thực hiện các tiến trình tại một thời điểm định trước, lệnh batch thực hiện các tiến trình khi mức tải của hệ thống dưới 20%**
- C. Lệnh batch thực hiện các tiến trình tại một thời điểm định trước, lệnh at thực hiện các tiến trình khi mức tải của hệ thống dưới 20%
- D. Lệnh batch thực hiện các tiến trình tại một thời điểm định trước, lệnh at thực hiện các tiến trình khi mức tải của hệ thống dưới 30%

> **Đáp án đúng:** **B.** Lệnh at thực hiện các tiến trình tại một thời điểm định trước, lệnh batch thực hiện các tiến trình khi mức tải của hệ thống dưới 20%
> *Căn cứ:* Trong bộ tiện ích lập lịch một lần trên Linux, lệnh `at` chạy tác vụ đúng tại thời điểm được chỉ định trước, còn lệnh `batch` xếp hàng chờ và chỉ thực thi khi mức tải trung bình (load average) của hệ thống giảm xuống dưới ngưỡng thấp (theo giáo trình quy ước là dưới 20%, tương ứng tải hệ thống nhàn rỗi).

### Câu 19

Khi quên mật khẩu đăng nhập, người quản trị Ubuntu dùng tính năng nào sau đây của tiện ích Recovery

- **A. root: chạy giao diện dòng lệnh**
- B. dpkg: Sửa phần mềm bị hỏng
- C. grub: cập nhật trình nạp khởi động grub
- D. resume: khởi động bình thường

> **Đáp án đúng:** **A.** root: chạy giao diện dòng lệnh
> *Căn cứ:* Trong menu `Recovery Mode` của Ubuntu, mục `root` mở phiên làm việc shell dòng lệnh với quyền quản trị viên tối cao, cho phép mount lại phân vùng đọc/ghi và dùng lệnh `passwd` để đặt lại mật khẩu bị quên.

### Câu 20

Khi sao lưu, việc xác định khối lượng dữ liệu khó khăn là do

- A. Nhu cầu và tình hình phát triển của cơ quan/tổ chức
- B. Tính chất của dữ liệu
- C. Tần suất và khối lượng thay đổi dữ liệu
- **D. Tất cả các lựa chọn đều đúng**

> **Đáp án đúng:** **D.** Tất cả các lựa chọn đều đúng
> *Căn cứ:* Khối lượng dữ liệu cần sao lưu khó xác định vì phụ thuộc đồng thời vào nhu cầu và tình hình phát triển của tổ chức, tính chất của dữ liệu, cũng như tần suất và khối lượng thay đổi dữ liệu, nên cả ba yếu tố A, B, C đều đúng.

### Câu 21

Chức năng Event Viewer trong hệ điều hành Windows, loại sự kiện nào thường được ghi lại trong log “Security” để giúp quản trị viên theo dõi các hành vi đáng ngờ ?

- A. Sự kiện khởi động lại máy
- B. Người dùng thay đổi mật khẩu
- **C. Đăng nhập thành công, không thành công**
- D. Gỡ và cài đặt phần mềm

> **Đáp án đúng:** **C.** Đăng nhập thành công, không thành công
> *Căn cứ:* Nhật ký `Security` trong Event Viewer của Windows chuyên ghi nhận các sự kiện kiểm toán bảo mật như đăng nhập thành công/thất bại (Logon/Logoff), thay đổi quyền hạn và truy cập đối tượng, giúp phát hiện các nỗ lực dò mật khẩu hoặc truy nhập trái phép.

### Câu 22

Để tăng độ bảo vệ và tin cậy của việc sao lưu, người quản trị nên

- A. Sao lưu toàn bộ hệ thống sang ổ cứng khác
- B. Sao lưu toàn bộ hệ thống sang băng từ
- C. Sao lưu toàn bộ hệ thống sang ổ đĩa quang
- **D. Sao lưu toàn bộ hệ thống qua mạng sang vị trí khác với hệ thống đang vận hành**

> **Đáp án đúng:** **D.** Sao lưu toàn bộ hệ thống qua mạng sang vị trí khác với hệ thống đang vận hành
> *Căn cứ:* Theo nguyên tắc sao lưu an toàn (như quy tắc 3-2-1), bản sao lưu lưu trữ tách biệt về mặt địa lý/vị trí qua mạng (off-site) giúp bảo vệ dữ liệu an toàn ngay cả khi toàn bộ máy chủ hoặc vị trí vận hành chính gặp sự cố phần cứng, cháy nổ hay thiên tai.

### Câu 23

Việc thực hiện sao lưu (back-up) toàn bộ một lần thích hợp cho:

- A. Cơ sở dữ liệu
- B. Thư mục chứa nhiều tập tin
- C. Dữ liệu
- **D. Chương trình**

> **Đáp án đúng:** **D.** Chương trình
> *Căn cứ:* Các chương trình/phần mềm đã cài đặt ít thay đổi theo thời gian nên chỉ cần sao lưu toàn bộ (Full Backup) một lần sau khi cài đặt hoặc nâng cấp, khác với cơ sở dữ liệu hay dữ liệu người dùng thay đổi thường xuyên cần sao lưu định kỳ.

### Câu 24

Khi cần biết thông tin về các cổng và các giao thức mạng đang hoạt động của hệ thống, người quản trị dùng câu lệnh

- **A. netstat**
- B. top
- C. ipconfig
- D. nslookup

> **Đáp án đúng:** **A.** netstat
> *Căn cứ:* Lệnh `netstat` (network statistics) dùng để kiểm tra các kết nối mạng đang hoạt động, cổng (port) đang lắng nghe và bảng định tuyến/thống kê giao thức; `top` xem tiến trình, `nslookup` truy vấn DNS và `ipconfig` là lệnh cấu hình mạng trên Windows.

### Câu 25

Khi cài RedHat Linux ở chế độ nào thì các partition DOS bị xoá hết

- A. Workstation
- **B. Server**
- C. Workstation and Server
- D. Không cái nào đúng

> **Đáp án đúng:** **B.** Server
> *Căn cứ:* Trong trình cài đặt RedHat Linux truyền thống (theo giáo trình môn học), chế độ cài đặt `Server` mặc định tự động xóa toàn bộ các phân vùng hiện có trên ổ đĩa (bao gồm cả phân vùng DOS/Windows) để phân vùng lại cho máy chủ.

### Câu 26

Câu lệnh cho phép khôi phục toàn bộ hệ thống tập tin của Linux là

- **A. restore**
- B. recovery
- C. resume
- D. Không lựa chọn nào đúng

> **Đáp án đúng:** **A.** restore
> *Căn cứ:* Cặp lệnh sao lưu và phục hồi hệ thống tệp truyền thống trên Unix/Linux (nhất là ext2/ext3/ext4) là `dump` (sao lưu) và `restore` (khôi phục lại từ bản sao lưu do `dump` tạo ra).

### Câu 27

Để kiểm tra dung lượng đĩa cứng còn trống, ta dùng lệnh:

- A. du –a
- B. df –a
- **C. df**
- D. du

> **Đáp án đúng:** **C.** df
> *Căn cứ:* `df` (disk free) là câu lệnh chuẩn kiểm tra dung lượng trống của các phân vùng ổ đĩa đang mount (`df -a` liệt kê thêm cả các pseudo-filesystem ảo dung lượng 0 gây nhiễu; `du` dùng tính dung lượng thư mục/tệp). [Đề gốc chọn B. df –a]

### Câu 28

Trong môi trường Linux, tùy chọn ... của lệnh shutdown cho phép bỏ qua fsck khi khởi động lại hệ thống

- A. -s
- B. -r
- C. -o
- **D. -f**

> **Đáp án đúng:** **D.** -f
> *Căn cứ:* Trong lệnh `shutdown` truyền thống trên Linux (SysVinit), tùy chọn `-f` (fast) bỏ qua bước kiểm tra hệ thống tệp `fsck` trong lần khởi động lại kế tiếp (ngược với `-F` là bắt buộc chạy `fsck`).

### Câu 29

Bạn tạo một user sinhvien mới bằng cách thêm vào /etc/passwd file một dòng như sau: `sinhvien:abcdef:501:501:tensinhvien:/home/sinhvien:/bin/bash`. Sau đó sinh viên gặp bạn và nói không logon vào hệ thống được. Bạn kiểm tra và thấy tên user và mật khẩu đều đúng. Điều gì đã xảy ra?

- A. UID và GID giống nhau
- B. Bạn không gõ khoảng trống hoặc ngoặc kép vào những vị trí cần thiết.
- **C. Bạn không thể nhập mật khẩu trực tiếp .Cần dùng lệnh passwd command để đăng ký mật khẩu cho user.**
- D. Tên người dùng quá ngắn, tối thiểu nó phải có độ dài 6 ký tự.

> **Đáp án đúng:** **C.** Bạn không thể nhập mật khẩu trực tiếp .Cần dùng lệnh passwd command để đăng ký mật khẩu cho user.
> *Căn cứ:* Hệ thống Linux hiện đại lưu mật khẩu đã băm (hashed) trong tệp `/etc/shadow` (trường mật khẩu trong `/etc/passwd` chỉ chứa ký tự giữ chỗ `x`), do đó không thể gõ trực tiếp mật khẩu văn bản rõ vào `/etc/passwd` mà phải dùng lệnh `passwd` để tạo và lưu mật khẩu hợp lệ.

### Câu 30

Để xem tải của hệ thống Linux ta dùng lệnh nào

- **A. Lệnh top**
- B. Lệnh free
- C. Lệnh performance
- D. Không thể biết

> **Đáp án đúng:** **A.** Lệnh top
> *Căn cứ:* Lệnh `top` hiển thị theo thời gian thực thông số tải hệ thống (load average), mức sử dụng CPU, bộ nhớ và các tiến trình đang chạy; `free` chỉ xem dung lượng RAM/swap.

### Câu 31

Câu lệnh cho phép sao lưu toàn bộ hệ thống tập tin của Linux là

- A. backup
- B. tar
- **C. dump**
- D. shadow

> **Đáp án đúng:** **C.** dump
> *Căn cứ:* Lệnh `dump` được thiết kế chuyên dụng để sao lưu toàn bộ hệ thống tệp (filesystem) trên Linux/Unix theo từng cấp độ (full hoặc incremental backup), đi kèm với lệnh `restore` để phục hồi.

### Câu 32

Trong hệ thống Linux user nào có quyền cao nhất

- A. User administrator
- B. User root
- C. User admin
- **D. User có UID=0**

> **Đáp án đúng:** **D.** User có UID=0
> *Căn cứ:* Nhân Linux kiểm tra quyền quản trị tối cao (superuser) hoàn toàn dựa trên mã định danh `UID=0` chứ không dựa trên tên tài khoản (mặc định tài khoản tên `root` được gán `UID=0`). [Đề gốc chọn B. User root]

### Câu 33

Trong hệ điều hành Linux có nói đến thuật ngữ FSF, là viết tắt của:

- A. Free Source Files
- B. Files Security Federation
- C. File System Firmware
- **D. Free Software Foundation**

> **Đáp án đúng:** **D.** Free Software Foundation
> *Căn cứ:* FSF là viết tắt của `Free Software Foundation` (Tổ chức Phần mềm Tự do), tổ chức sáng lập dự án GNU và giấy phép GPL đóng vai trò nền tảng cho hệ điều hành GNU/Linux.

### Câu 34

Trong Unix/Linux việc cài đặt phần mềm được tiến hành thông qua việc sử dụng gói phần mềm quản lý cài đặt như RPM-Redhat Package Manager hay DPMS- Debian Package Management System

- A. Đúng
- **B. Sai**

> **Đáp án đúng:** **B.** Sai
> *Căn cứ:* Sai. Hệ thống quản lý gói phần mềm của Debian là `dpkg` / `APT`, không phải `DPMS` (`DPMS` là Display Power Management Signaling — chuẩn quản lý tiết kiệm điện màn hình). [Đề gốc chọn A. Đúng]

### Câu 35

Khi người quản trị sử dụng câu lệnh sudo auditctl -w /etc/passwd -p w có nghĩa là

- A. Người quản trị muốn giám sát tất các truy nhập đến file passwd
- B. Người quản trị muốn giám sát tất các truy nhập đọc và ghi đến file passwd
- C. Người quản trị muốn giám sát tất các truy nhập đọc đến file passwd
- **D. Người quản trị muốn giám sát tất các truy nhập sửa đổi đến file passwd**

> **Đáp án đúng:** **D.** Người quản trị muốn giám sát tất các truy nhập sửa đổi đến file passwd
> *Căn cứ:* Trong `auditctl`, `-w /etc/passwd` chỉ định tệp cần theo dõi và `-p w` lọc quyền `write` (ghi/sửa đổi), nên lệnh này giám sát mọi truy nhập nhằm sửa đổi nội dung tệp `/etc/passwd`.

### Câu 36

Để dừng một tiến trình ta dùng lệnh nào:

- A. stop
- **B. kill**
- C. shutdown
- D. halt

> **Đáp án đúng:** **B.** kill
> *Căn cứ:* Lệnh `kill` gửi tín hiệu (mặc định là `SIGTERM`, hoặc `SIGKILL` với `-9`) tới tiến trình thông qua PID để yêu cầu dừng hoặc chấm dứt tiến trình đang chạy trên Linux.

### Câu 37

Chức năng chính của PAM (Pluggable Authentication Modules) trong hệ điều hành Linux là:

- A. Giám sát và quản lý tài nguyên hệ thống
- B. Giám sát, quản lý hệ thống mạng và băng thông
- **C. Quản lý linh hoạt các chính sách xác thực người dùng**
- D. Quản lý các chương trình và dịch vụ đang chạy

> **Đáp án đúng:** **C.** Quản lý linh hoạt các chính sách xác thực người dùng
> *Căn cứ:* PAM (Pluggable Authentication Modules) là kiến trúc mô-đun cho phép tích hợp và tùy chỉnh linh hoạt các cơ chế, chính sách xác thực người dùng (mật khẩu cục bộ, LDAP, Kerberos, giới hạn đăng nhập...) cho nhiều dịch vụ mà không phải viết lại mã nguồn ứng dụng.
