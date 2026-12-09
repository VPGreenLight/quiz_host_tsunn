import type { AudioReviewDiagram } from '../types.ts';

export const AUDIO_REVIEW_DIAGRAM_BASE_URL = '/quiz-assets/he-dieu-hanh-diagram';

const DIAG_1_16: AudioReviewDiagram = {
  title: 'Cơ chế ánh xạ địa chỉ (Phân chương bộ nhớ)',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-1-16-anh-xa-phan-chuong.png`,
  caption:
    'So sánh địa chỉ logic với thanh ghi giới hạn (<): vượt giới hạn → Lỗi truy cập bộ nhớ; hợp lệ → cộng thanh ghi cơ sở tạo địa chỉ vật lý.',
};

const DIAG_1_18: AudioReviewDiagram = {
  title: 'Cơ chế ánh xạ địa chỉ (Phân đoạn bộ nhớ)',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-1-18-anh-xa-phan-doan.png`,
  caption:
    'Địa chỉ logic (s, o): dùng s tra bảng đoạn lấy (Giới hạn, Cơ sở); kiểm tra o < Giới hạn trước khi cộng với Cơ sở ra bộ nhớ vật lý.',
};

const DIAG_2_3_MONOLITHIC: AudioReviewDiagram = {
  title: 'Cấu trúc nguyên khối của Hệ điều hành',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-2-3-cau-truc-nguyen-khoi.png`,
  caption:
    'Trình ứng dụng chạy ở chế độ người dùng; toàn bộ thành phần HĐH nằm chung ở chế độ đặc quyền.',
};

const DIAG_2_3_LAYERED: AudioReviewDiagram = {
  title: 'Cấu trúc phân lớp của Hệ điều hành',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-2-3-cau-truc-phan-lop.png`,
  caption:
    'Tổ chức thành 7 lớp chồng lên nhau từ Phần cứng lên Trình ứng dụng; lớp trên chỉ sử dụng dịch vụ lớp ngay bên dưới.',
};

const DIAG_2_3_MICROKERNEL: AudioReviewDiagram = {
  title: 'Cấu trúc vi phân (vi nhân) của Hệ điều hành',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-2-3-cau-truc-vi-phan.png`,
  caption:
    'Nhân vi phân chỉ giữ chức năng cốt lõi ở chế độ đặc quyền; các thành phần khác giao tiếp gián tiếp qua nhân (audio gọi là "cấu trúc vi phân").',
};

const DIAG_2_4_MULTIPROG: AudioReviewDiagram = {
  title: 'Ví dụ minh họa: Đơn chương trình & Đa chương trình',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-2-4-don-va-da-chuong-trinh.png`,
  caption:
    'Biểu đồ chạy/chờ của CPU: Đa chương trình tận dụng thời gian chờ vào/ra của một chương trình để chuyển sang chạy chương trình khác.',
};

const DIAG_2_5_STATES: AudioReviewDiagram = {
  title: 'Sơ đồ chuyển đổi 5 trạng thái của tiến trình',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-2-5-5-trang-thai-tien-trinh.png`,
  caption:
    '5 trạng thái (Mới khởi tạo, Sẵn sàng, Chạy, Chờ đợi, Kết thúc) cùng 6 cung chuyển đổi tương ứng.',
};

const DIAG_2_14_SEG_PAGE: AudioReviewDiagram = {
  title: 'Thuật toán ánh xạ địa chỉ (Kết hợp phân đoạn & phân trang)',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-2-14-phan-doan-va-phan-trang.png`,
  caption:
    'Dùng s tra bảng đoạn lấy độ dài đoạn & cơ sở bảng trang; tách d thành (p, o) để tra khung f rồi ghép (f*, d\') tạo địa chỉ vật lý.',
};

const DIAG_2_21_CONTIGUOUS: AudioReviewDiagram = {
  title: 'Ví dụ: Cấp phát không gian file bằng các khối liên tiếp',
  imageUrl: `${AUDIO_REVIEW_DIAGRAM_BASE_URL}/hinh-2-21-cap-phat-file-lien-tiep.png`,
  caption:
    'Đĩa gồm 24 khối (0..23) cùng bảng Thư mục lưu (Tên file | Bắt đầu | Độ dài) cho File A (1, 2), File B (3, 3) và File C (8, 5).',
};

export const OS_AUDIO_DIAGRAMS_BY_ID: Record<string, AudioReviewDiagram[]> = {
  'cau-1-16': [DIAG_1_16],
  'cau-1-18': [DIAG_1_18],
  'cau-2-3': [DIAG_2_3_MONOLITHIC, DIAG_2_3_LAYERED, DIAG_2_3_MICROKERNEL],
  'cau-2-4': [DIAG_2_4_MULTIPROG],
  'cau-2-5': [DIAG_2_5_STATES],
  'cau-2-14': [DIAG_2_14_SEG_PAGE],
  'cau-2-21': [DIAG_2_21_CONTIGUOUS],
};

export const OS_AUDIO_TRANSCRIPTS_BY_ID: Record<string, string> = {
  'cau-1-1':
    'Để các chương trình có thể sử dụng được những dịch vụ, hệ điều hành cung cấp một giao diện gọi là giao diện lập trình. Giao diện này bao gồm các lời gọi hệ thống (system call).\n' +
    '- Lời gọi hệ thống là dạng lệnh đặc biệt mà chương trình ứng dụng gọi khi cần yêu cầu hệ điều hành thực hiện một công việc gì đó.\n' +
    '- Lời gọi hệ thống được thực hiện qua những thư viện hàm, gọi là thư viện hệ thống.',

  'cau-1-2':
    'Kỹ thuật xử lý theo mẻ/lô (batch processing): Chương trình được phân thành các mẻ gồm những chương trình có yêu cầu giống nhau. Toàn bộ mẻ được nạp vào băng từ và tải vào máy để thực hiện lần lượt.\n' +
    '- Tự động hóa: Một chương trình nhỏ gọi là chương trình giám sát (monitor) được giữ thường xuyên trong bộ nhớ. Mỗi khi một chương trình kết thúc, chương trình giám sát tự động nạp chương trình tiếp theo của mẻ vào máy và cho phép thực hiện.\n' +
    '- Ưu điểm: Giảm thời gian chuyển đổi giữa hai chương trình trong cùng một mẻ → hiệu suất sử dụng CPU được cải thiện.\n' +
    '- Có cần hệ điều hành không: Vẫn cần, vì trình giám sát (monitor) chính là dạng đơn giản nhất của hệ điều hành được tải và nằm thường trực trong bộ nhớ để quản lý việc thực hiện các chương trình khác.',

  'cau-1-3':
    'Đa chương trình (multiprogramming): Hệ thống chứa đồng thời nhiều chương trình trong bộ nhớ. Khi một chương trình phải dừng lại để thực hiện vào/ra, hệ điều hành chuyển CPU sang thực hiện một chương trình khác.\n' +
    '- Lý do sử dụng: Nếu số chương trình nằm trong bộ nhớ đủ nhiều thì hầu như lúc nào CPU cũng có việc để thực hiện → giảm thời gian chạy không tải của CPU → tăng hiệu suất sử dụng CPU.\n' +
    '- Yêu cầu phần cứng: Phải có sự hỗ trợ từ phần cứng, đặc biệt là khả năng vào/ra bằng ngắt và cơ chế DMA (Direct Memory Access); nếu không, CPU sẽ phải trực tiếp điều khiển quá trình vào/ra thông tin và dữ liệu.',

  'cau-1-4':
    '- Phần cứng cung cấp các tài nguyên cần thiết cho việc tính toán, xử lý dữ liệu.\n' +
    '- Phần mềm gồm các chương trình quy định cụ thể việc xử lý.\n' +
    '- Hệ điều hành là phần mềm đóng vai trò trung gian giữa phần cứng và người sử dụng cùng các chương trình ứng dụng. Nhiệm vụ của hệ điều hành là làm cho việc sử dụng hệ thống máy tính được tiện lợi và hiệu quả.',

  'cau-1-5':
    'Chia sẻ thời gian có thể coi như đa chương trình cải tiến.\n' +
    '- CPU lần lượt thực hiện các công việc khác nhau trong những khoảng thời gian ngắn, gọi là lượng tử thời gian.\n' +
    '- Chuyển đổi giữa các công việc diễn ra với tần số cao và tốc độ CPU lớn → tất cả người dùng đều có cảm giác máy tính chỉ thực hiện chương trình của mình; CPU được chia sẻ giữa những người dùng khác nhau, tương tác trực tiếp với hệ thống.',

  'cau-1-6':
    '- Khái niệm: Tiến trình là một chương trình đang trong quá trình thực hiện.\n' +
    '- So sánh chương trình và tiến trình:\n' +
    '  • Chương trình là thực thể tĩnh, không thay đổi theo thời gian, không sở hữu tài nguyên cụ thể.\n' +
    '  • Tiến trình là thực thể động, được cấp một số tài nguyên để chứa tiến trình, các cổng và thiết bị vào/ra, các file mở, thời gian CPU để thực hiện lệnh.\n' +
    '- 4 thao tác quản lý tiến trình: tạo mới tiến trình, tạm dừng tiến trình, kết thúc tiến trình, chuyển đổi giữa các tiến trình.',

  'cau-1-7':
    '• Thao tác tạo mới tiến trình:\n' +
    '1. Gán số định danh cho tiến trình được tạo mới và tạo một ô trong bảng tiến trình.\n' +
    '2. Tạo không gian nhớ cho tiến trình và PCB (Process Control Block).\n' +
    '3. Khởi tạo PCB: hệ điều hành gán giá trị cho các thành phần của PCB.\n' +
    '4. Liên kết PCB của tiến trình vào các danh sách quản lý.\n' +
    '• Tiến trình có thể bị kết thúc trong các trường hợp:\n' +
    '- Bị tiến trình cha kết thúc.\n' +
    '- Do các lỗi.\n' +
    '- Tiến trình yêu cầu nhiều bộ nhớ hơn so với số lượng bộ nhớ hệ thống có thể cung cấp.\n' +
    '- Tiến trình thực hiện lâu hơn thời gian giới hạn.\n' +
    '- Do quản trị hệ thống hoặc hệ điều hành kết thúc.',

  'cau-1-8':
    '(Lưu ý: Audio không đọc định nghĩa chung về thread, đi thẳng vào dòng mức người dùng, mức nhân và ưu/nhược điểm.)\n' +
    '• Dòng mức người dùng: Do chính ứng dụng tự tạo và quản lý, hệ điều hành không biết sự tồn tại; dùng thư viện do ngôn ngữ lập trình cung cấp. HĐH coi tiến trình như một đơn vị với một trạng thái duy nhất và phân phối CPU cho cả tiến trình.\n' +
    '- Ưu điểm: Không đòi hỏi chuyển sang chế độ nhân (tiết kiệm thời gian); ứng dụng tự điều độ theo đặc điểm riêng; dùng được cả trên HĐH không hỗ trợ đa dòng.\n' +
    '- Nhược điểm: Khi một dòng gọi lời gọi hệ thống và bị phong tỏa thì toàn bộ tiến trình bị phong tỏa (không tận dụng được tính đáp ứng của đa dòng); không tận dụng được kiến trúc nhiều CPU.\n' +
    '• Dòng mức nhân: Được hệ điều hành tạo và quản lý qua giao diện lập trình gồm các lời gọi hệ thống tạo/xóa dòng.\n' +
    '- Ưu điểm: Tăng tính đáp ứng và khả năng thực hiện đồng thời trong cùng tiến trình; trên hệ nhiều CPU có thể cấp CPU khác nhau để chạy song song.\n' +
    '- Nhược điểm: Tạo và chuyển dòng thực hiện trong chế độ nhân → tốc độ chậm.',

  'cau-1-9':
    'Điều độ quay vòng (Round-Robin) là phiên bản sửa đổi của FCFS dùng cho hệ chia sẻ thời gian, bổ sung cơ chế phân phối lại bằng ngắt đồng hồ.\n' +
    '- Hệ thống đặt lượng tử / lát cắt thời gian t. Khi CPU trống, HĐH đặt bộ đếm đồng hồ bằng t và cấp CPU cho tiến trình đầu hàng đợi.\n' +
    '- Kết thúc trước khi hết t: trả quyền điều khiển cho HĐH.\n' +
    '- Hết t mà chưa xong: đồng hồ sinh ngắt, dừng tiến trình đang chạy, đưa về cuối hàng đợi và lấy tiến trình ở đầu vào tiếp tục.\n' +
    '- Đánh giá: Cải thiện thời gian đáp ứng so với FCFS nhưng thời gian chờ đợi trung bình vẫn dài.\n' +
    '- Ví dụ minh họa: P1 = 10, P2 = 4, P3 = 2. Thời gian chờ của P1, P2, P3 lần lượt là 6, 6, 4. Thời gian chờ trung bình = (6 + 6 + 4) / 3 = 5,33.',

  'cau-1-10':
    '7 nhóm thông tin lưu trong PCB:\n' +
    '1. Số định danh tiến trình (PID): phân biệt với tiến trình khác và tìm vị trí trong bảng tiến trình / bảng quản lý tài nguyên.\n' +
    '2. Trạng thái tiến trình: lưu trạng thái hiện tại.\n' +
    '3. Nội dung các thanh ghi CPU: con trỏ lệnh, con trỏ ngăn xếp (đỉnh ngăn xếp hiện thời), thanh ghi điều khiển và trạng thái (sau phép tính logic/số học), cùng các thanh ghi đa năng khác.\n' +
    '4. Thông tin điều độ tiến trình: mức độ ưu tiên, vị trí trong các hàng đợi.\n' +
    '5. Thông tin về bộ nhớ của tiến trình.\n' +
    '6. Danh sách tài nguyên khác: các file mở, thiết bị vào/ra đang sử dụng.\n' +
    '7. Thông tin thống kê phục vụ quản lý: thời gian sử dụng CPU, giới hạn thời gian.',

  'cau-1-11':
    '7 tiêu chí đánh giá thuật toán điều độ tiến trình:\n' +
    '1. Lượng tiến trình được thực hiện xong trong một đơn vị thời gian (đo tính hiệu quả của hệ thống).\n' +
    '2. Hiệu suất sử dụng CPU: để CPU càng ít phải nghỉ càng tốt.\n' +
    '3. Thời gian vòng đời trung bình tiến trình: từ lúc có yêu cầu tạo đến khi kết thúc.\n' +
    '4. Thời gian chờ đợi: tổng thời gian tiến trình ở trạng thái sẵn sàng chờ cấp CPU.\n' +
    '5. Thời gian đáp ứng: tiêu chí hướng tới người dùng, dùng trong hệ thống tương tác trực tiếp.\n' +
    '6. Tính dự đoán được: vòng đời, thời gian chờ, thời gian đáp ứng ổn định, không phụ thuộc tải hệ thống.\n' +
    '7. Tính công bằng: các tiến trình cùng độ ưu tiên phải được đối xử như nhau.',

  'cau-1-12':
    'Tiến trình yêu cầu CPU trước sẽ được cấp trước. Hệ điều hành xếp các tiến trình sẵn sàng vào hàng đợi FIFO; tiến trình mới xếp vào cuối hàng đợi.\n' +
    '- Đặc điểm: Đơn giản, đảm bảo tính công bằng, thường là điều độ không phân phối lại; nhược điểm là thời gian chờ đợi trung bình lớn → ảnh hưởng hiệu suất chung toàn hệ thống.\n' +
    '- Ví dụ minh họa: Chu kỳ CPU của P1 = 24, P2 = 3, P3 = 3. Thời gian chờ: P1 = 0, P2 = 24, P3 = 27. Thời gian chờ trung bình = (0 + 24 + 27) / 3 = 17.',

  'cau-1-13':
    '• Định nghĩa: Tình trạng một nhóm tiến trình có cạnh tranh về tài nguyên hay có hợp tác phải dừng vô hạn do tiến trình phải chờ đợi một sự kiện chỉ có thể sinh ra bởi một tiến trình khác cũng đang trong trạng thái chờ đợi.\n' +
    '• 4 điều kiện đồng thời xảy ra bế tắc:\n' +
    '1. Loại trừ tương hỗ: có tài nguyên nguy hiểm tại một thời điểm duy nhất một tiến trình sử dụng.\n' +
    '2. Giữ và chờ: tiến trình giữ tài nguyên trong khi chờ đợi.\n' +
    '3. Không có phân phối lại: tài nguyên đang giữ không thể phân phối lại cho tiến trình khác, trừ khi tiến trình giữ tự nguyện giải phóng.\n' +
    '4. Chờ đợi vòng tròn: tồn tại nhóm P1, P2 ... Pn sao cho P1 chờ tài nguyên P2 giữ, P2 chờ của P3,... đến Pn chờ tài nguyên P1 giữ.',

  'cau-1-14':
    '- Địa chỉ logic: Gán cho các lệnh và dữ liệu không phụ thuộc vào vị trí cụ thể của tiến trình trong bộ nhớ. Chương trình ứng dụng chỉ nhìn thấy và làm việc với địa chỉ logic; là địa chỉ tương đối so với một vị trí nào đó.\n' +
    '- Địa chỉ vật lý: Là địa chỉ chính xác trong bộ nhớ máy tính mà các mạch nhớ dùng để truy nhập tới chương trình và dữ liệu.\n' +
    '- Địa chỉ logic được chuyển thành địa chỉ vật lý nhờ khối ánh xạ địa chỉ.',

  'cau-1-15':
    'Bộ nhớ được phân thành các chương với số lượng không thay đổi. Có hai phương pháp:\n' +
    '1. Kích thước các chương bằng nhau: Đơn giản; chương trình lớn hơn kích thước chương thì không thể cấp phát; gây phân mảnh trong.\n' +
    '2. Kích thước các chương khác nhau, có 2 cách chọn chương nhớ:\n' +
    '   • Chọn chương nhỏ nhất (hàng đợi riêng cho mỗi chương): giảm phân mảnh trong, tối ưu từng chương nhưng hệ thống không tối ưu.\n' +
    '   • Dùng hàng đợi chung cho mọi chương: cấp chương sẵn có nhỏ nhất; khi một chương giải phóng thì chọn tiến trình gần đầu hàng đợi nhất và phù hợp nhất.\n' +
    '- Ưu điểm: Đơn giản, ít xử lý.\n' +
    '- Nhược điểm: Số lượng chương cố định lúc tạo hệ thống hạn chế số tiến trình hoạt động; kích thước chương định trước không hiệu quả.',

  'cau-1-16':
    'Vì vị trí các chương thường không biết trước và có thể thay đổi, cần biến đổi địa chỉ logic thành vật lý và ngăn tiến trình truy cập trái phép chương nhớ của tiến trình khác — do khối ánh xạ địa chỉ phần cứng thực hiện.\n' +
    '- Khi tải tiến trình vào bộ nhớ, CPU dành 2 thanh ghi: thanh ghi cơ sở (địa chỉ bắt đầu tiến trình) và thanh ghi giới hạn (độ dài chương).\n' +
    '- Địa chỉ logic được so sánh với thanh ghi giới hạn: lớn hơn → lỗi truy cập; nhỏ hơn → đưa tới bộ cộng với thanh ghi cơ sở để tạo địa chỉ vật lý.\n' +
    '- Nếu chương bị di chuyển thì nội dung thanh ghi cơ sở thay đổi theo vị trí mới.',

  'cau-1-17':
    'Chương trình thường chia thành nhiều phần (dữ liệu, lệnh, ngăn xếp). Phân đoạn bộ nhớ là chia chương trình thành các đoạn theo cấu trúc logic; mỗi đoạn được phân vào một vùng nhớ có kích thước không bằng nhau, có không gian địa chỉ riêng phân biệt bởi tên/số thứ tự và độ dài, có thể nằm ở vị trí khác nhau.\n' +
    '- Ưu điểm: Tránh phân mảnh trong; dễ sắp xếp bộ nhớ; dễ chia sẻ đoạn giữa các tiến trình; thay đổi kích thước một đoạn không ảnh hưởng các đoạn khác.\n' +
    '- Nhược điểm: Có phân mảnh ngoài.',

  'cau-1-18':
    'Sử dụng bảng đoạn cho mỗi tiến trình; mỗi ô tương ứng một đoạn chứa: (1) địa chỉ cơ sở (vị trí bắt đầu đoạn) và (2) địa chỉ giới hạn (độ dài đoạn, chống truy nhập trái phép ngoài đoạn).\n' +
    '- Địa chỉ logic gồm 2 thành phần (s, o): s là số thứ tự/tên đoạn; o là độ dịch trong đoạn.\n' +
    '- Dùng s tìm tới ô thứ s trong bảng đoạn để lấy giới hạn và cơ sở.\n' +
    '- So sánh o với giới hạn: nếu o < giới hạn thì hợp lệ và cộng o với địa chỉ cơ sở ra địa chỉ vật lý; nếu o > giới hạn thì vượt phạm vi đoạn → báo lỗi truy cập.',

  'cau-1-19':
    '• 4 ưu điểm dùng khái niệm file:\n' +
    '1. Trừu tượng hóa thiết bị nhớ ngoài (giúp người dùng không phải quan tâm chi tiết thiết bị).\n' +
    '2. Tổ chức thông tin có cấu trúc, dễ quản lý và truy cập.\n' +
    '3. Dễ sử dụng (cung cấp thao tác tạo, xóa, đọc).\n' +
    '4. Linh hoạt (chứa nhiều dạng thông tin và mục đích khác nhau).\n' +
    '• 4 quy định đặt tên file:\n' +
    '1. Độ dài tối đa: MS-DOS 8 ký tự + 3 ký tự mở rộng; Windows NTFS tới 255 ký tự; Linux tới 256 ký tự.\n' +
    '2. Ký tự hợp lệ/cấm: Windows cấm *, ?, :; MS-DOS cấm dấu cách; audio nêu Linux cấm ký tự đặc biệt như !, @, #, $.\n' +
    '3. Phân biệt hoa/thường: Linux có phân biệt chữ hoa/thường (trong audio người đọc bị nhịu ở câu sau là MS-DOS và Linux không phân biệt).\n' +
    '4. Phần mở rộng file: Khuyến khích hoặc bắt buộc dùng để xác định kiểu thông tin / chương trình xử lý.',

  'cau-1-20':
    'Thông tin về file trên mỗi đĩa logic được lưu trong hệ thống thư mục (directory/folder), tạo từ các khoản mục (entry) ứng với từng file (chứa tên, kích thước, vị trí, kiểu file, thuộc tính hoặc con trỏ).\n' +
    '• Các khoản mục không nhất thiết phải lưu gần nhau:\n' +
    '- Cách 1 (MS-DOS): Toàn bộ thuộc tính file lưu ngay trong thư mục, file chỉ chứa dữ liệu → kích thước mỗi khoản mục và thư mục rất lớn.\n' +
    '- Cách 2 (EXT2/EXT3 trên Linux): Một phần thuộc tính lưu cùng dữ liệu file, thư mục chỉ lưu thông tin tối thiểu để tìm vị trí file → kích thước thư mục giảm, đọc được phần lớn/toàn bộ thư mục vào bộ nhớ để tăng tốc xử lý.',

  'cau-1-21':
    'Đa số hệ điều hành không hỗ trợ quản lý kiểu cấu trúc file (Unix, DOS, Windows xem file là tập hợp các byte), để chương trình ứng dụng và người dùng tự quản lý.\n' +
    '• Hai nhược điểm nếu HĐH hỗ trợ cấu trúc file:\n' +
    '1. Làm tăng kích thước hệ điều hành: hỗ trợ bao nhiêu kiểu cấu trúc phải thêm bấy nhiêu đoạn mã thao tác.\n' +
    '2. Làm giảm tính mềm dẻo: chương trình bị giới hạn trong cấu trúc định sẵn, cản trở tạo cấu trúc khác (ví dụ file văn bản mã hóa giống file nhị phân dễ bị nhầm là file chương trình và bị ngăn đọc để giải mã).',

  'cau-2-1':
    '7 thành phần cơ bản của hệ điều hành:\n' +
    '1. Quản lý tiến trình: tạo/xóa, lưu thông tin tiến trình; tạm treo/khôi phục; lập lịch CPU; đồng bộ hóa; giải quyết bế tắc; liên lạc giữa các tiến trình.\n' +
    '2. Quản lý bộ nhớ (RAM): cấp phát/thu hồi bộ nhớ; tạo bộ nhớ ảo và ánh xạ địa chỉ ảo sang thực; ngăn truy cập không hợp lệ; theo dõi vùng đã cấp và còn trống.\n' +
    '3. Quản lý vào/ra: che giấu chi tiết thiết bị với người dùng; gồm driver thiết bị cụ thể, giao diện mức cao phía trên driver, module quản lý vùng đệm và bộ nhớ cache.\n' +
    '4. Quản lý file và thư mục: tạo/xóa file và thư mục; đọc/ghi file; ánh xạ lên bộ nhớ ngoài.\n' +
    '5. Hỗ trợ mạng và xử lý phân tán: quản lý thiết bị mạng, giao thức truyền thông, quản lý truyền thông và chuẩn bị tải.\n' +
    '6. Giao diện người dùng (bộ dịch lệnh / vỏ): dòng lệnh (cmd.exe, Bash) hoặc đồ họa (GUI).\n' +
    '7. Chương trình tiện ích và ứng dụng (không bắt buộc): giúp sử dụng hệ thống dễ dàng và hiệu quả hơn.',

  'cau-2-2':
    '- Nhân (kernel): Phần cốt lõi thực hiện các chức năng cơ bản nhất, quan trọng nhất của hệ điều hành và thường xuyên được giữ trong bộ nhớ.\n' +
    '- Chế độ nhân (kernel mode / chế độ đặc quyền / chế độ hệ thống): Nơi nhân hệ điều hành chạy; có đầy đủ quyền truy cập và điều khiển phần cứng (như thay đổi mọi thanh ghi CPU hay ghi vào bộ nhớ vật lý).\n' +
    '- Chế độ người dùng (user mode / chế độ bình thường): Nơi chạy các chương trình ứng dụng; quyền truy cập và điều khiển phần cứng bị hạn chế rất nhiều.',

  'cau-2-3':
    '• Cấu trúc nguyên khối: Toàn bộ chương trình và dữ liệu của hệ điều hành có chung một không gian nhớ; HĐH trở thành tập hợp các thủ tục/chương trình con.\n' +
    '- Ưu điểm: Nhanh. Nhược điểm: Không an toàn, không mềm dẻo.\n' +
    '• Cấu trúc phân lớp: Các thành phần chia thành các lớp nằm chồng lên nhau; mỗi lớp chỉ liên lạc với lớp ngay kề trên/kề dưới và chỉ dùng dịch vụ do lớp ngay bên dưới cung cấp.\n' +
    '- Ưu điểm: Dễ sử dụng, dễ sửa lỗi. Nhược điểm: Tốc độ chậm hơn cấu trúc nguyên khối.\n' +
    '• Cấu trúc vi phân (vi nhân): Nhân chỉ chứa các chức năng quan trọng nhất; các chức năng còn lại đặt vào module riêng chạy ở chế độ đặc quyền hoặc người dùng.\n' +
    '- Ưu điểm: Mềm dẻo, an toàn. Nhược điểm: Tốc độ chậm hơn nguyên khối.',

  'cau-2-4':
    '• Đa chương trình: Hệ thống chứa đồng thời nhiều chương trình trong bộ nhớ. Khi một chương trình phải dừng lại để thực hiện vào/ra, HĐH chuyển CPU sang thực hiện chương trình khác → giảm thời gian chạy không tải của CPU → tăng hiệu suất sử dụng CPU.\n' +
    '• Ví dụ minh họa: (Trong audio đọc qua tiêu đề mục và chuyển thẳng sang nhận xét — xem chi tiết ở Hình 2.4 đính kèm.)\n' +
    '• Nhận xét: Thời gian chờ đợi của CPU trong chế độ đa chương trình giảm đáng kể so với đơn chương trình. Hệ điều hành phức tạp hơn nhiều và đòi hỏi phần cứng hỗ trợ, đặc biệt là vào/ra bằng ngắt và DMA (Direct Memory Access).',

  'cau-2-5':
    '• 5 trạng thái của tiến trình (xem sơ đồ Hình 2.5 đính kèm):\n' +
    '1. Mới khởi tạo: tiến trình đang được tạo ra.\n' +
    '2. Sẵn sàng: tiến trình chờ được cấp CPU để thực hiện lệnh.\n' +
    '3. Chạy: lệnh của tiến trình được CPU thực hiện.\n' +
    '4. Chờ đợi: tiến trình chờ đợi một sự kiện xảy ra.\n' +
    '5. Kết thúc: tiến trình đã kết thúc thực hiện nhưng chưa bị xóa.\n' +
    '• 6 chuyển đổi trạng thái:\n' +
    '1. Mới → Sẵn sàng: vừa tạo xong, được HĐH chấp nhận và đưa vào hàng đợi.\n' +
    '2. Sẵn sàng → Chạy: bộ điều độ CPU chọn tiến trình để cấp CPU.\n' +
    '3. Chạy → Sẵn sàng: bị ngắt hoặc hết thời gian dùng CPU, quay lại hàng đợi sẵn sàng.\n' +
    '4. Chạy → Chờ đợi: cần làm thao tác vào/ra hoặc chờ một sự kiện nên tạm dừng.\n' +
    '5. Chờ đợi → Sẵn sàng: thao tác vào/ra xong hoặc sự kiện chờ đã xảy ra.\n' +
    '6. Chạy → Kết thúc: tiến trình hoàn thành và kết thúc.',

  'cau-2-6':
    '• Điều độ tiến trình (lập lịch): Quyết định tiến trình nào được sử dụng tài nguyên phần cứng khi nào và trong thời gian bao lâu; trọng tâm là điều độ đối với CPU (thứ tự và thời gian dùng CPU).\n' +
    '• Điều độ tiến trình vs điều độ dòng: Hệ thống trước kia lấy tiến trình làm đơn vị thực hiện chính; hệ thống hỗ trợ dòng lấy dòng mức nhân làm đơn vị cấp CPU nên thuật ngữ điều độ tiến trình được hiểu rộng và tương đương với điều độ dòng.\n' +
    '• Điều độ có phân phối lại: HĐH có thể dùng cơ chế ngắt để thu hồi CPU của tiến trình đang chạy.\n' +
    '• Điều độ không phân phối lại: Tiến trình đang chạy dùng CPU cho tới khi kết thúc hoặc chuyển sang trạng thái chờ đợi do thực hiện vào/ra.',

  'cau-2-7':
    '• Giải pháp: Giới hạn tối đa 4 triết gia ngồi vào bàn cùng lúc bằng thêm cờ hiệu table = 4. Mỗi triết gia gọi wait(table) trước khi ngồi và lấy đũa; ăn xong đặt cả hai đũa xuống và gọi signal(table).\n' +
    '• Giải thích: Khi 4 người đã ngồi, người thứ 5 phải chờ ở wait(table), tránh tình trạng cả 5 cùng giữ 1 chiếc đũa và chờ chiếc còn lại; luôn có ít nhất 1 người lấy đủ cả 2 đũa.\n' +
    '• Mã giả trong audio:\n' +
    'semaphore chopstick[5] = {1, 1, 1, 1, 1};\n' +
    'semaphore table = 4;\n' +
    'void philosopher(int i) {\n' +
    '  for (;;) {\n' +
    '    wait(table);\n' +
    '    wait(chopstick[i]); // đũa phải\n' +
    '    wait(chopstick[(i + 1) % 5]); // đũa trái\n' +
    '    // ăn cơm\n' +
    '    signal(chopstick[(i + 1) % 5]);\n' +
    '    signal(chopstick[i]);\n' +
    '    signal(table);\n' +
    '    // suy nghĩ\n' +
    '  }\n' +
    '}\n' +
    'void main() { /* chạy đồng thời philosopher 0 .. 4 */ }',

  'cau-2-8':
    '• Thao tác (Chuyển đổi ngữ cảnh): Thông tin tiến trình hiện thời trong PCB gọi là ngữ cảnh (context). Chuyển đổi ngữ cảnh xảy ra khi có ngắt hoặc tiến trình gọi lời gọi hệ thống.\n' +
    '• Quá trình chuyển đổi: Trước khi sang tiến trình khác, lưu ngữ cảnh vào PCB; khi được cấp CPU lại, khôi phục từ PCB vào thanh ghi và bảng tương ứng. Có 2 trường hợp:\n' +
    '1. Ngắt vào/ra rồi quay lại tiến trình hiện tại: ngữ cảnh là thông tin có thể bị hàm xử lý ngắt đổi (thanh ghi, trạng thái CPU).\n' +
    '2. Chuyển sang thực hiện tiến trình khác: đổi trạng thái tiến trình → cập nhật thống kê trong PCB → chuyển liên kết PCB sang danh sách trạng thái mới → cập nhật PCB tiến trình mới được chọn → cập nhật thanh ghi và trạng thái CPU. Do đó chuyển đổi tiến trình đòi hỏi thời gian.',

  'cau-2-9':
    'Test_and_Set (kiểm tra và xác lập) là lệnh máy đặc biệt do phần cứng hỗ trợ, gộp kiểm tra và đổi giá trị (hoặc so sánh và hoán đổi) trong một lệnh máy nguyên tử, không bị xen giữa.\n' +
    '• Logic lệnh:\n' +
    'bool Test_and_Set(bool &var) { bool temp = var; var = true; return temp; }\n' +
    '• Áp dụng cho n tiến trình (dùng chung bool lock = false): trong vòng lặp for(;;) dùng while (Test_and_Set(lock)); → đoạn nguy hiểm → lock = false; → phần còn lại.\n' +
    '• Ưu điểm: Đơn giản, trực quan; đồng bộ được nhiều tiến trình; dùng được cho hệ đa xử lý nhiều CPU chung bộ nhớ.\n' +
    '• Nhược điểm: Chờ đợi tích cực (busy waiting), có thể gây đói.',

  'cau-2-10':
    '• Kỹ thuật tăng tốc độ truy cập bảng trang:\n' +
    '- Cách 1: Dùng tập hợp các thanh ghi làm bảng phân trang → truy cập cao nhưng số lượng thanh ghi hạn chế nên không dùng được cho bảng lớn.\n' +
    '- Cách 2: Giữ bảng trang trong bộ nhớ chính, dùng thanh ghi cơ sở bảng trang (Page Table Base Register) để định vị bảng trang, kết hợp bộ nhớ cache tốc độ cao TLB để giảm thời gian truy cập.\n' +
    '• Bảng trang nhiều mức: Do không gian địa chỉ logic lớn làm tăng kích thước bảng trang, cần chia bảng trang thành nhiều phần nhỏ lưu độc lập trong bộ nhớ; mỗi khoản mục bảng mức trên trỏ tới bảng trang mức dưới.',

  'cau-2-11':
    '• Lý do phải đổi trang: Kích thước tiến trình có thể lớn hơn bộ nhớ thực nên xảy ra lúc toàn bộ khung nhớ đã cấp hết, không tìm được khung trống khi thiếu trang. Có 3 giải pháp: (1) kết thúc tiến trình; (2) trao đổi tiến trình ra đĩa; (3) đổi trang.\n' +
    '• 5 bước tiến hành đổi trang:\n' +
    '1. Xác định trang cần nạp trên đĩa.\n' +
    '2. Nếu có khung trống thì chuyển sang bước 4.\n' +
    '3. Chọn một khung để giải phóng theo thuật toán; ghi nội dung khung bị đổi ra đĩa nếu cần; cập nhật bảng trang và bảng khung.\n' +
    '4. Đọc trang cần nạp vào khung vừa giải phóng; cập nhật bảng trang và bảng khung.\n' +
    '5. Thực hiện tiếp tiến trình từ điểm bị dừng trước khi đổi trang.',

  'cau-2-12':
    '• Đổi trang tối ưu (OPT): Chọn trang sẽ không được dùng trong khoảng thời gian lâu nhất ở tương lai để đổi → giảm tối thiểu sự kiện thiếu trang. Vì HĐH không đoán trước được nhu cầu tương lai nên không áp dụng trong thực tế, chỉ dùng để so sánh với các chiến lược khác.\n' +
    '• Đổi trang vào trước ra trước (FIFO): Trang nạp vào trước thì bị đổi ra trước; đơn giản nhất; trang bị trao đổi là trang nằm lâu nhất trong bộ nhớ.',

  'cau-2-13':
    '• Xác định số lượng khung trang tối đa cho mỗi tiến trình:\n' +
    '- Trường hợp 1 (Số khung cố định tại thời điểm tạo tiến trình): (1) Cấp phát bằng nhau (theo kích thước bộ nhớ và mức độ đa chương trình mong muốn); (2) Cấp phát không bằng nhau (tỷ lệ thuận kích thước tiến trình, có mức ưu tiên).\n' +
    '- Trường hợp 2 (Số khung thay đổi trong quá trình thực hiện): Dùng bộ nhớ hiệu quả hơn cố định nhưng cần theo dõi và xử lý thông tin sử dụng bộ nhớ của tiến trình.\n' +
    '• Xác định phạm vi cấp phát:\n' +
    '1. Cấp phát toàn thể: Cho phép đổi trang mới vào bất cứ khung nào không bị khóa, kể cả khung đang cấp cho tiến trình khác.\n' +
    '2. Cấp phát cục bộ: Trang chỉ được đổi vào khung đang cấp cho chính tiến trình đó.',

  'cau-2-14':
    '• Kết hợp phân trang và phân đoạn: Tiến trình gồm nhiều đoạn, mỗi đoạn lại được phân trang → mỗi tiến trình có một bảng phân đoạn riêng và mỗi đoạn có một bảng phân trang riêng.\n' +
    '(Audio có khoảng lặng ~5 giây ngay chỗ vẽ sơ đồ — xem Hình 2.14 đính kèm.)\n' +
    '• Giải thích cơ chế ánh xạ địa chỉ (audio đọc bộ ba s, p, o):\n' +
    '- s: Số thứ tự đoạn, xác định khoản mục trong bảng chia đoạn chứa con trỏ tới bảng chia trang của đoạn đó.\n' +
    '- p: Số thứ tự trang, xác định khung trang tương ứng.\n' +
    '- o: Độ dịch, cộng vào địa chỉ khung để tính ra địa chỉ vật lý.',

  'cau-2-15':
    'Trạng thái trì trệ (thrashing) là tình trạng đổi trang liên tục do không đủ bộ nhớ, khiến thời gian đổi trang của tiến trình lớn hơn thời gian thực hiện.\n' +
    '• Xảy ra khi: (1) kích thước bộ nhớ hạn chế; (2) tiến trình truy cập đồng thời nhiều trang nhớ; (3) hệ thống có mức độ đa chương trình cao.\n' +
    '• Phát hiện & xử lý: Theo dõi tần suất thiếu trang F, đặt giới hạn trên và giới hạn dưới:\n' +
    '- F vượt giới hạn trên → cấp thêm khung mới cho tiến trình (không tìm được khung thay thế thì treo hoặc kết thúc tiến trình).\n' +
    '- F thấp hơn giới hạn dưới → thu hồi một số khung của tiến trình.',

  'cau-2-16':
    'Hệ điều hành dành một số khung trống kết nối thành danh sách liên kết gọi là các trang đệm. Trang bị đổi không bị xóa ngay khỏi bộ nhớ: khung chứa nó được đánh dấu trống và đưa vào cuối danh sách trang đệm, còn trang mới nạp vào khung đứng đầu danh sách. Tới thời điểm thích hợp mới ghi các trang đệm ra đĩa.\n' +
    '• Ưu điểm (cải tiến tốc độ):\n' +
    '- Dù trang bị đổi cần ghi ra đĩa, HĐH vẫn nạp ngay trang mới vào và lùi việc ghi đĩa về sau.\n' +
    '- Thao tác ghi ra đĩa có thể thực hiện đồng thời nhiều trang trong danh sách trống.\n' +
    '- Trang bị đổi vẫn giữ trong RAM một thời gian nên nếu có yêu cầu truy cập lại thì lấy ngay từ danh sách đệm dùng, không cần nạp lại từ đĩa.',

  'cau-2-17':
    '3 cấu trúc dữ liệu tổ chức bên trong thư mục:\n' +
    '1. Danh sách: Lưu thư mục dạng danh sách các khoản mục; tìm bằng duyệt lần lượt; thêm file mới phải duyệt cả thư mục kiểm tra trùng tên rồi thêm vào cuối danh sách hoặc một ô trong bảng. Mở/xóa file chậm → có thể cache thư mục trong bộ nhớ.\n' +
    '2. Cây nhị phân: Tăng tốc tìm kiếm nhờ hỗ trợ sắp xếp (hệ thống file NTFS của Windows NT sử dụng).\n' +
    '3. Bảng băm (hash table): Dùng hàm băm tính vị trí khoản mục theo tên file → tìm nhanh, nhưng hàm băm phụ thuộc kích thước bảng nên kích thước bảng cố định.',

  'cau-2-18':
    '• Sử dụng mật khẩu: Mỗi file có mật khẩu gắn với một số quyền; khi người dùng/ứng dụng truy cập phải nhập mật khẩu. Nhược điểm: phải nhớ nhiều mật khẩu; mỗi lần thao tác tài nguyên lại phải gõ lại.\n' +
    '• Danh sách quản lý truy cập (ACL — Access Control List): Mỗi file gắn danh sách chứa định danh người dùng và các quyền tương ứng; thường lưu như thuộc tính file/thư mục và dùng cùng cơ chế đăng nhập. Các quyền cơ bản: đọc, ghi, thay đổi, xóa, thay đổi chủ file.',

  'cau-2-19':
    '• 9 thao tác cơ bản với file:\n' +
    '1. Tạo file (file trống chưa dữ liệu, dành chỗ trong thư mục).\n' +
    '2. Xóa file (giải phóng vùng dữ liệu và chỗ trong thư mục).\n' +
    '3. Mở file (thực hiện trước khi đọc/ghi, nạp thuộc tính file vào bộ nhớ để tăng tốc).\n' +
    '4. Đóng file (xóa thông tin file khỏi bảng trong bộ nhớ).\n' +
    '5. Ghi vào file.  6. Đọc file.  7. Định vị.  8. Đọc thuộc tính file.  9. Thay đổi thuộc tính file.\n' +
    '• Phân tích: Mở file là thao tác không mang tính bắt buộc khi thiết kế hệ thống file của HĐH, nhưng thường được thêm vào để tăng hiệu quả thao tác vào/ra với file.',

  'cau-2-20':
    '• Thư mục một mức: Đơn giản nhất, chỉ có một thư mục duy nhất chứa toàn bộ các file → khó chọn tên file và khó tìm kiếm.\n' +
    '• Thư mục hai mức: Phân cho mỗi người dùng một thư mục riêng chứa các file của mình; khi truy cập sẽ tìm trong thư mục ứng với người đó → các người dùng khác nhau có thể đặt tên trùng nhau, cô lập người dùng; nhược điểm là file dùng chung phải chép vào từng thư mục nên gây lãng phí.',

  'cau-2-21':
    'File được cấp phát một khoảng không gian gồm các khối liên tiếp trên đĩa; vị trí file xác định bởi khối đầu tiên và độ dài (số khối chiếm). Khi cấp phát, HĐH chọn vùng trống đủ số khối; bảng cấp phát chỉ cần một khoản mục cho một file gồm khối bắt đầu và độ dài tính bằng khối (cấp phát trước, dùng kích thước phần thay đổi).\n' +
    '(Audio bỏ trống phần ví dụ — xem ví dụ File A, B, C ở Hình 2.21 đính kèm.)\n' +
    '• Ưu điểm: Cho phép truy cập trực tiếp và tuần tự, đơn giản, tốc độ cao.\n' +
    '• Nhược điểm: Phải biết trước kích thước file khi tạo, khó tìm chỗ cho file, gây phân mảnh ngoài.',

  'cau-2-22':
    '3 phương pháp quản lý không gian trống trên đĩa:\n' +
    '1. Bảng bit (vector bit): Mảng 1 chiều, mỗi ô 1 bit ứng với một khối trên đĩa (0 = trống, 1 = đã dùng). Dễ tìm một hoặc nhóm khối liên tiếp; với đĩa lớn, nạp toàn bộ vector bit vào RAM tốn nhiều bộ nhớ.\n' +
    '2. Danh sách kết nối: Các khối trống liên kết thành danh sách (mỗi khối chứa con trỏ tới khối trống kế tiếp); địa chỉ khối trống đầu giữ ở vị trí đặc biệt và nạp vào RAM khi làm việc; dễ cấp phát nhanh các khối đầu danh sách.\n' +
    '3. Danh sách vùng trống: Vì các khối liền nhau thường cấp/giải phóng cùng lúc, lưu vị trí khối trống đầu tiên của vùng liên tiếp và số lượng khối trống liền sau vào danh sách riêng.',

  'cau-3-1':
    '• Khái niệm hệ điều hành: Hệ điều hành là phần mềm đóng vai trò trung gian giữa người sử dụng và phần cứng máy tính nhằm tạo ra môi trường giúp thực hiện các chương trình một cách thuận tiện, quản lý và đảm bảo cho việc sử dụng phần cứng của máy tính được hiệu quả.\n' +
    '• Chức năng 1 — Quản lý tài nguyên:\n' +
    '- Đảm bảo cho tài nguyên hệ thống (bộ xử lý, bộ nhớ chính, bộ nhớ ngoài/đĩa, thiết bị vào ra) được sử dụng một cách có ích và hiệu quả.\n' +
    '- Phân phối tài nguyên cho các ứng dụng hiệu quả: thu nhận và đáp ứng yêu cầu bằng cách cấp tài nguyên tương ứng.\n' +
    '- Lưu trữ tình trạng tài nguyên, đảm bảo không xâm phạm tài nguyên đã cấp cho chương trình khác.\n' +
    '• Chức năng 2 — Quản lý việc thực hiện các chương trình:\n' +
    '- Giúp cho việc chạy chương trình dễ hơn bằng cách tạo ra các máy ảo (máy logic với các tài nguyên ảo).\n' +
    '- Tài nguyên ảo mô phỏng tài nguyên thực, được thực hiện bằng phần mềm, cung cấp các dịch vụ cơ bản như tài nguyên thực nhưng dễ sử dụng hơn; số lượng tài nguyên ảo có thể lớn hơn số lượng tài nguyên thực.',

  'cau-3-2':
    '• Khái niệm dịch vụ của HĐH: Là các chức năng và tiện ích mà hệ điều hành cung cấp cho người dùng và các chương trình ứng dụng, giúp đơn giản hóa việc sử dụng và quản lý máy tính. Chương trình ứng dụng truy cập các dịch vụ này thông qua giao diện lập trình.\n' +
    '• 8 dịch vụ mà hệ điều hành cung cấp:\n' +
    '1. Tải và chạy chương trình (tải từ đĩa vào bộ nhớ, trao quyền thực hiện lệnh, giải phóng bộ nhớ/tài nguyên khi xong; HĐH tự tải mình vào bộ nhớ).\n' +
    '2. Giao diện với người dùng (dòng lệnh CLI, giao diện đồ họa GUI).\n' +
    '3. Thực hiện các thao tác vào ra dữ liệu.\n' +
    '4. Làm việc với hệ thống file.\n' +
    '5. Phát hiện và xử lý lỗi kịp thời trong phần cứng, phần mềm để hệ thống hoạt động ổn định, an toàn.\n' +
    '6. Truyền thông (cho phép thiết lập và truyền thông tin).\n' +
    '7. Cấp phát tài nguyên.\n' +
    '8. Dịch vụ an ninh và bảo mật.\n' +
    '• Quá trình tải và chạy HĐH khi mới khởi động (Boot):\n' +
    '1. Lưu trữ chương trình tải (boot loader) ở một vị trí xác định trong bộ nhớ ngoài.\n' +
    '2. BIOS kích hoạt chương trình tải: khi máy tính khởi động, BIOS đọc và thực thi chương trình tải từ vị trí đã biết.\n' +
    '3. Chương trình tải nạp các thành phần cần thiết của hệ điều hành vào bộ nhớ trong.\n' +
    '4. Chuyển quyền điều khiển hệ thống cho hệ điều hành.',

  'cau-3-4':
    '• Dòng (Thread): Mỗi đơn vị thực hiện lệnh của một tiến trình — tức một chuỗi lệnh được cấp phát CPU để thực hiện độc lập — gọi là một dòng thực hiện.\n' +
    '• Mô hình đa dòng: Cho phép một tiến trình có nhiều dòng thực thi đồng thời (nhiều chuỗi lệnh cùng thực hiện nhiều nhiệm vụ một lúc).\n' +
    '• Vấn đề sở hữu tài nguyên của tiến trình và dòng:\n' +
    '- Tiến trình là đơn vị sở hữu tài nguyên cơ bản của HĐH (được cấp không gian địa chỉ riêng và các tài nguyên khác).\n' +
    '- Tài nguyên dùng chung giữa các dòng trong cùng tiến trình: không gian địa chỉ (chứa chương trình và dữ liệu) và các tài nguyên khác (file đang mở, thiết bị hoặc cổng vào/ra).\n' +
    '- Thành phần riêng của mỗi dòng: con trỏ lệnh, nội dung thanh ghi (lưu trong khối quản lý dòng) và ngăn xếp (stack) riêng.\n' +
    '• 5 ưu điểm của mô hình đa dòng: (1) Tăng hiệu năng và tiết kiệm thời gian; (2) Dễ dàng chia sẻ tài nguyên và thông tin; (3) Tăng tính đáp ứng; (4) Tận dụng kiến trúc nhiều CPU; (5) Thuận lợi cho việc tổ chức chương trình.',

  'cau-3-5':
    '1. Tiến trình độc lập có cạnh tranh tài nguyên:\n' +
    '- Đảm bảo loại trừ tương hỗ: Khi khả năng chia sẻ của tài nguyên có hạn (tài nguyên nguy hiểm), tại mỗi thời điểm chỉ có một tiến trình nằm trong đoạn nguy hiểm.\n' +
    '- Không để xảy ra bế tắc (hai hoặc nhiều tiến trình không thể thực hiện tiếp do chờ đợi lẫn nhau).\n' +
    '- Không để đói tài nguyên (chờ đợi quá lâu mà không đến lượt sử dụng).\n' +
    '2. Tiến trình hợp tác nhờ chia sẻ tài nguyên:\n' +
    '- Trao đổi thông tin qua vùng nhớ dùng chung.\n' +
    '- Vẫn đòi hỏi loại trừ tương hỗ, có thể gặp bế tắc và đói, đồng thời yêu cầu đảm bảo tính nhất quán dữ liệu.\n' +
    '- Điều kiện chạy đua (Race condition): Khi nhiều dòng/tiến trình cùng đọc ghi dữ liệu dùng chung và kết quả phụ thuộc vào thứ tự thực hiện → cần đặt thao tác truy cập/cập nhật vào đoạn nguy hiểm.\n' +
    '3. Tiến trình hợp tác nhờ trao đổi thông điệp:\n' +
    '- Trao đổi thông tin trực tiếp bằng cách gửi/nhận thông điệp.\n' +
    '- Không yêu cầu loại trừ tương hỗ, nhưng vẫn có thể xuất hiện bế tắc và đói.',

  'cau-3-6':
    '• Bài toán: Giải thuật Peterson giải quyết đồng bộ cho 2 tiến trình P0, P1 dùng chung 1 tài nguyên và 1 đoạn nguy hiểm, lặp vô hạn xen kẽ giữa đoạn nguy hiểm và phần còn lại.\n' +
    '• Hai biến dùng chung: int turn (xác định lượt tiến trình vào đoạn nguy hiểm) và bool flag[2] (flag[i] = true khi tiến trình i yêu cầu vào đoạn nguy hiểm).\n' +
    '• Cấu trúc giải thuật:\n' +
    '- Với Pi (j = 1 - i): flag[i] = true; turn = j; while (flag[j] && turn == j); /* Đoạn nguy hiểm */ flag[i] = false;\n' +
    '- Khởi tạo trong main(): flag[0] = flag[1] = false; turn = 0; chạy đồng thời P0, P1.\n' +
    '• Ưu điểm: Thỏa mãn các yêu cầu của bài toán đoạn nguy hiểm (loại trừ tương hỗ, tiến triển, chờ đợi có giới hạn: P0 chỉ bị P1 chặn khi flag[1] == true và turn == 1; khi P1 ra khỏi đoạn nguy hiểm sẽ đặt flag[1] = false để P0 vào ngay).\n' +
    '• Nhược điểm: Sử dụng trong thực tế phức tạp; đòi hỏi tiến trình chờ vào đoạn nguy hiểm phải nằm trong trạng thái chờ đợi tích cực (busy waiting) — vẫn tiêu tốn CPU để kiểm tra điều kiện → gây lãng phí CPU.',

  'cau-3-7':
    '• Phương pháp phát hiện bế tắc bằng đồ thị:\n' +
    '- Xây dựng đồ thị cấp phát tài nguyên (nút tròn = tiến trình, nút vuông = tài nguyên; cung Tài nguyên → Tiến trình biểu thị đang cấp phát; cung Tiến trình → Tài nguyên biểu thị đang yêu cầu).\n' +
    '- Xây dựng đồ thị chờ đợi bằng cách bỏ các nút tài nguyên và gộp các cung đi qua nút đó → phát hiện chu trình trên đồ thị có hướng (chờ đợi vòng tròn là điều kiện đủ để sinh bế tắc).\n' +
    '• 4 hướng xử lý khi phát hiện bế tắc:\n' +
    '1. Kết thúc tất cả các tiến trình đang bị bế tắc.\n' +
    '2. Kết thúc lần lượt từng tiến trình bị bế tắc (chạy lại thuật toán phát hiện sau mỗi lần kết thúc) cho tới khi hết bế tắc.\n' +
    '3. Khôi phục tiến trình về điểm kiểm tra (checkpoint) trước khi bị bế tắc và cho chạy lại (có thể lại rơi vào bế tắc).\n' +
    '4. Lần lượt thu hồi các loại tài nguyên từ các tiến trình bế tắc cho tới khi hết bế tắc.\n' +
    '• So sánh với phương pháp ngăn ngừa bế tắc:\n' +
    '- Cấp phát: Phát hiện bằng đồ thị không ràng buộc thứ tự yêu cầu tài nguyên; Ngăn ngừa phải tuân quy tắc nghiêm ngặt.\n' +
    '- Hiệu suất: Phát hiện cao hơn; Ngăn ngừa thấp hơn.\n' +
    '- Xử lý & phục hồi: Phát hiện xử lý và phục hồi linh hoạt, dễ triển khai trong hệ thống phức tạp, chỉ kiểm tra khi cần; Ngăn ngừa phải lường trước mọi tình huống và không có cơ chế phục hồi.',

  'cau-3-8':
    '• Kỹ thuật tải trong quá trình thực hiện (Dynamic Loading):\n' +
    '- Nguyên lý: Hàm chưa được gọi thì chưa tải vào bộ nhớ. Chương trình chính được nạp và chạy; khi có lời gọi hàm, chương trình kiểm tra hàm đã có trong bộ nhớ chưa — nếu chưa sẽ tiến hành tải, ánh xạ địa chỉ hàm vào không gian chung và cập nhật bảng địa chỉ.\n' +
    '- Thực hiện: Do lập trình viên đảm nhiệm; hệ điều hành cung cấp các hàm thư viện hỗ trợ tải động.\n' +
    '- Ưu điểm: Tiết kiệm bộ nhớ, giảm thời gian khởi động chương trình.\n' +
    '• Kỹ thuật liên kết động (Dynamic Linking) và thư viện dùng chung (Shared Libraries):\n' +
    '- Liên kết động: Ở giai đoạn liên kết không ghép mã hàm thư viện vào chương trình mà chỉ chèn một đoạn mã nhỏ (stub) chứa thông tin mô-đun thư viện. Khi được gọi lần đầu, stub kiểm tra mô-đun trong bộ nhớ; nếu chưa có thì nạp mô-đun và thay địa chỉ thật vào vị trí chèn để các lần sau dùng trực tiếp.\n' +
    '- Thư viện dùng chung: Khi nhiều tiến trình cùng dùng một mô-đun thư viện, tất cả chia sẻ chung một bản mã duy nhất của thư viện trong bộ nhớ.\n' +
    '- Ưu điểm: Tiết kiệm bộ nhớ, dễ cập nhật và bảo trì, tiết kiệm không gian đĩa.',
};
