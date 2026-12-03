import type {
  TimelineCategory,
  TimelineComparisonPack,
  TimelineCongressRow,
  TimelineEra,
  TimelineMilestoneSeed,
} from '../types.ts';

export const TIMELINE_SUPPORTED_SUBJECT_SLUG = 'lich-su-dang';

export const LICH_SU_DANG_ERAS: TimelineEra[] = [
  {
    id: 'era-0',
    title: 'Tiền đề & Chuẩn bị thành lập Đảng (1858 – 1929)',
    shortTitle: 'Tiền đề (1858–1929)',
    range: '1858 – 1929',
    description:
      'Pháp xâm lược và hai cuộc khai thác thuộc địa; khủng hoảng đường lối cứu nước cuối TK XIX – đầu TK XX; hành trình Nguyễn Ái Quốc tiếp thu chủ nghĩa Mác – Lênin và chuẩn bị về tư tưởng, chính trị, tổ chức.',
  },
  {
    id: 'era-1',
    title: 'Chương 1: Đảng ra đời & Giành chính quyền (1930 – 1945)',
    shortTitle: 'Chương 1 (1930–1945)',
    range: '1930 – 1945',
    description:
      'Thành lập Đảng và Cương lĩnh chính trị đầu tiên; cao trào 1930–1931 và Luận cương 10/1930; phong trào dân chủ 1936–1939; chuyển hướng chỉ đạo chiến lược 1939–1941 và Tổng khởi nghĩa Tháng Tám 1945.',
  },
  {
    id: 'era-2',
    title: 'Chương 2: Hai cuộc kháng chiến & Thống nhất đất nước (1945 – 1975)',
    shortTitle: 'Chương 2 (1945–1975)',
    range: '1945 – 1975',
    description:
      'Xây dựng, bảo vệ chính quyền non trẻ; 9 năm kháng chiến chống Pháp đỉnh cao Điện Biên Phủ; 21 năm xây dựng CNXH ở miền Bắc và đánh bại 4 chiến lược chiến tranh của Mỹ ở miền Nam, Đại thắng Xuân 1975.',
  },
  {
    id: 'era-3',
    title: 'Chương 3: Cả nước quá độ lên CNXH & Đổi mới (1975 – nay)',
    shortTitle: 'Chương 3 (1975–nay)',
    range: '1975 – nay',
    description:
      'Thống nhất đất nước về mặt nhà nước; bảo vệ biên giới; tìm tòi đột phá kinh tế; công cuộc Đổi mới từ Đại hội VI (1986), Cương lĩnh 1991 & 2011, hội nhập quốc tế và khát vọng phát triển 2025–2030–2045.',
  },
];

export const LICH_SU_DANG_CATEGORIES: TimelineCategory[] = [
  {
    id: 'congress',
    label: 'Đại hội Đảng',
    icon: '🏛️',
    colorKey: 'crimson',
  },
  {
    id: 'conference',
    label: 'Hội nghị / Cuộc họp',
    icon: '📑',
    colorKey: 'blue',
  },
  {
    id: 'event',
    label: 'Sự kiện / Chiến dịch',
    icon: '🚩',
    colorKey: 'green',
  },
  {
    id: 'policy',
    label: 'Cương lĩnh / Chính sách & Mục tiêu',
    icon: '📜',
    colorKey: 'amber',
  },
];

export const LICH_SU_DANG_MILESTONES: TimelineMilestoneSeed[] = [
  // ================= ERA 0: 1858 - 1929 (9 milestones) =================
  {
    id: '1858-1884-phap-xam-luoc',
    eraId: 'era-0',
    category: 'event',
    year: 1858,
    dateDisplay: '1/9/1858 – 6/6/1884',
    title: 'Thực dân Pháp xâm lược & Triều Nguyễn ký Hiệp ước Patơnốt',
    subtitle: 'Việt Nam từ quốc gia phong kiến độc lập trở thành nước thuộc địa nửa phong kiến',
    location: 'Bán đảo Sơn Trà (Đà Nẵng) → Thuận An → Huế',
    context:
      'Cuối thế kỷ XIX, chủ nghĩa tư bản chuyển sang độc quyền với nguy cơ trực tiếp là tăng cường xâm lược thuộc địa. Ngày 1/9/1858, liên quân Pháp – Tây Ban Nha nổ súng đánh Đà Nẵng, mở đầu cuộc xâm lược nước ta.',
    keyDecisions: [
      'Triều đình nhà Nguyễn từng bước nhân nhượng qua các hiệp ước 1862 (Nhâm Tuất), 1874 (Giáp Tuất).',
      'Sau trận Cầu Giấy lần thứ 2 (19/5/1883), Pháp đánh thẳng cửa biển Thuận An, ép ký Hiệp ước Hác-măng (25/8/1883).',
      'Ngày 6/6/1884, ký Hiệp ước Patơnốt (19 khoản, căn bản dựa trên Hiệp ước Hác-măng), chính thức đầu hàng.',
    ],
    policiesAndGoals: [
      'Pháp thi hành chế độ thực dân cũ, áp đặt chính sách "chia để trị": chia Việt Nam thành Bắc Kỳ, Trung Kỳ (bảo hộ/nửa bảo hộ) và Nam Kỳ (vùng đất thuộc Pháp), lập Liên bang Đông Dương.',
      'Chính sách văn hóa "ngu dân": mở nhà tù nhiều hơn trường học (năm 1914 có tới 80% trẻ em thất học).',
    ],
    significance:
      'Tính chất xã hội Việt Nam biến đổi căn bản từ phong kiến độc lập thành thuộc địa nửa phong kiến, làm nảy sinh mâu thuẫn dân tộc gay gắt suốt thế kỷ XX.',
    examTips:
      'Đề hay hỏi: ngày nổ súng đầu tiên (1/9/1858 tại Đà Nẵng); Hiệp ước Patơnốt 6/6/1884 (chú ý tài liệu PTIT tr.13 in nhầm 1984); Nam Kỳ bị coi là "vùng đất thuộc Pháp".',
    keywords: ['Sơn Trà', 'Đà Nẵng', 'Thuận An', 'Patơnốt', 'Hác-măng', 'chia để trị', 'ngu dân'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 12–14); Ngân hàng 614 câu (Q1, Q55–56, Q60, Q68, Q81).',
    quizMatchPatterns: [
      'Sơn Trà|Patơnốt|Patenotre|Hác-?măng|Thuận An|chia để trị|ngu dân|1858-1884',
    ],
  },
  {
    id: '1885-1913-can-vuong-yen-the',
    eraId: 'era-0',
    category: 'event',
    year: 1885,
    dateDisplay: '1885 – 1913',
    title: 'Phong trào Cần Vương & Khởi nghĩa nông dân Yên Thế',
    subtitle: 'Các cuộc đấu tranh yêu nước theo khuynh hướng phong kiến thất bại',
    location: 'Trung Kỳ – Bắc Kỳ (Hương Khê, Ba Đình, Bãi Sậy, Yên Thế)',
    leaders: ['Vua Hàm Nghi', 'Tôn Thất Thuyết', 'Phan Đình Phùng', 'Hoàng Hoa Thám'],
    context:
      'Sau biến cố kinh thành Huế (7/1885), Tôn Thất Thuyết lấy danh nghĩa Vua Hàm Nghi ban Chiếu Cần Vương kêu gọi văn thân, sĩ phu và nhân dân đánh Pháp khôi phục chế độ phong kiến.',
    keyDecisions: [
      'Phong trào Cần Vương (1885–1896) quy tụ các cuộc khởi nghĩa tiêu biểu: Ba Đình, Bãi Sậy, Hùng Lĩnh và Hương Khê.',
      'Khởi nghĩa nông dân Yên Thế do Hoàng Hoa Thám lãnh đạo kéo dài gần 30 năm (1884–1913) ở vùng trung du Bắc Kỳ.',
    ],
    policiesAndGoals: [
      'Mục tiêu Cần Vương: giúp vua cứu nước, đánh đuổi thực dân Pháp, khôi phục vương quyền phong kiến.',
      'Khởi nghĩa Hương Khê quy tụ đông đảo nông dân và các dân tộc thiểu số Nghệ An – Hà Tĩnh – Quảng Bình.',
    ],
    significance:
      'Thể hiện tinh thần quật khởi bất khuất nhưng đều thất bại do ngọn cờ phong kiến đã lỗi thời, thiếu đường lối chiến lược và tổ chức lãnh đạo thống nhất.',
    examTips:
      'Khởi nghĩa Hương Khê là cuộc khởi nghĩa tiêu biểu và kéo dài lâu nhất trong Cần Vương; Khởi nghĩa Yên Thế mang "cốt cách phong kiến".',
    keywords: ['Cần Vương', 'Hàm Nghi', 'Hương Khê', 'Ba Đình', 'Bãi Sậy', 'Yên Thế', 'Hoàng Hoa Thám'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 15–16); Ngân hàng 614 câu (Q32, Q69); LMS (#2).',
    quizMatchPatterns: [
      'Cần Vương|Hương Khê|Yên Thế|Ba Đình|Bãi Sậy|Hùng Lĩnh',
    ],
  },
  {
    id: '1897-1929-khai-thac-thuoc-dia',
    eraId: 'era-0',
    category: 'policy',
    year: 1897,
    dateDisplay: '1897 – 1929',
    title: 'Hai cuộc khai thác thuộc địa & Biến đổi cơ cấu giai cấp Việt Nam',
    subtitle: 'Sự ra đời của giai cấp công nhân và 2 mâu thuẫn cơ bản trong xã hội',
    location: 'Toàn Đông Dương',
    context:
      'Sau khi cơ bản bình định về quân sự, thực dân Pháp tiến hành khai thác thuộc địa lần thứ nhất (1897–1914) và lần thứ hai (1919–1929) với quy mô lớn vào nông nghiệp, hầm mỏ, giao thông, độc quyền muối – rượu – thuốc phiện.',
    keyDecisions: [
      'Đợt 1 (1897–1914): Tập trung xây dựng cơ sở hạ tầng, khai thác mỏ và lập đồn điền sơ khai.',
      'Đợt 2 (1919–1929): Tăng tốc đầu tư tư bản vào cao su, khai khoáng, ngân hàng để bù đắp thiệt hại sau Chiến tranh thế giới thứ nhất.',
    ],
    policiesAndGoals: [
      'Hình thành các giai cấp, tầng lớp mới: giai cấp công nhân (ra đời trong đợt khai thác lần 1, TRƯỚC giai cấp tư sản Việt Nam), tư sản (tư sản mại bản & tư sản dân tộc) và tiểu tư sản.',
      '2 mâu thuẫn cơ bản: (1) Toàn thể dân tộc Việt Nam >< đế quốc xâm lược và tay sai (mâu thuẫn chủ yếu nhất); (2) Nông dân >< địa chủ phong kiến.',
    ],
    significance:
      'Giai cấp công nhân Việt Nam tuy số lượng ít nhưng tập trung, phần lớn xuất thân từ nông dân, chịu 3 tầng áp bức (đế quốc, phong kiến, tư sản), sớm trở thành lực lượng lãnh đạo cách mạng.',
    examTips:
      'Cực kỳ hay thi: Khai thác lần 1 (1897–1914) làm xuất hiện GIAI CẤP CÔNG NHÂN; yêu cầu bức thiết nhất của nông dân là ĐỘC LẬP DÂN TỘC; mâu thuẫn chủ yếu nhất là mâu thuẫn dân tộc.',
    keywords: ['khai thác thuộc địa', '1897-1914', 'công nhân', 'mâu thuẫn cơ bản', 'đại địa chủ', 'nông dân'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 13–15); NH 614 câu (Q3–Q8, Q54, Q63, Q71); LMS (#1).',
    quizMatchPatterns: [
      'khai thác thuộc địa|mâu thuẫn (?:cơ bản|chủ yếu)|giai cấp mới|yêu cầu bức thiết|trước Chiến tranh thế giới',
    ],
  },
  {
    id: '1905-1930-dan-chu-tu-san',
    eraId: 'era-0',
    category: 'event',
    year: 1905,
    dateDisplay: '1905 – 2/1930',
    title: 'Các phong trào theo khuynh hướng dân chủ tư sản',
    subtitle: 'Từ Phan Bội Châu, Phan Châu Trinh, Đảng Lập hiến đến Khởi nghĩa Yên Bái',
    location: 'Trong nước & Nhật Bản, Trung Quốc',
    leaders: ['Phan Bội Châu', 'Phan Châu Trinh', 'Bùi Quang Chiêu', 'Nguyễn Thái Học', 'Phạm Hồng Thái'],
    context:
      'Đầu thế kỷ XX, ảnh hưởng của trào lưu tư sản bên ngoài (Minh Trị Nhật Bản, Cách mạng Tân Hợi Trung Quốc) tác động mạnh tới tầng lớp Nho học trẻ đang tư sản hóa và giai cấp tư sản, tiểu tư sản Việt Nam.',
    keyDecisions: [
      'Xu hướng bạo động (Phan Bội Châu): Phong trào Đông Du (1905–1908), Việt Nam Quang Phục hội (1912).',
      'Xu hướng cải cách (Phan Châu Trinh): Phong trào Duy Tân, Đông Kinh Nghĩa Thục (1907), chống thuế Trung Kỳ (1908) với phương châm "Khai dân trí, chấn dân khí, hậu dân sinh".',
      'Sau CTTG I (1919–1930): Tư sản lập Đảng Lập hiến (1923 — Bùi Quang Chiêu, Nguyễn Phan Long), phong trào "Chấn hưng nội hóa, bài trừ ngoại hóa" (1919); tiểu tư sản sôi nổi đòi thả Phan Bội Châu (1925), đám tang Phan Châu Trinh (1926), tiếng bom Phạm Hồng Thái ở Sa Diện (6/1924).',
      'Việt Nam Quốc dân Đảng (thành lập 12/1927, ảnh hưởng Chủ nghĩa Tam Dân) phát động Khởi nghĩa Yên Bái (9/2/1930) với khẩu hiệu "Không thành công cũng thành nhân".',
    ],
    policiesAndGoals: [
      'Đấu tranh giải phóng dân tộc và cải biến xã hội theo con đường dân chủ tư sản nhưng thiếu cơ sở quần chúng rộng rãi và tổ chức chặt chẽ.',
    ],
    significance:
      'Thất bại của Khởi nghĩa Yên Bái (2/1930) khép lại hoàn toàn vai trò lịch sử của khuynh hướng dân chủ tư sản tại Việt Nam, đặt ra yêu cầu cấp bách về một chính Đảng vô sản lãnh đạo.',
    examTips:
      'Phân biệt: Phan Bội Châu = BẠO ĐỘNG; Phan Châu Trinh = CẢI CÁCH; Đảng Lập hiến = 1923 (Bùi Quang Chiêu, Nguyễn Phan Long); tiếng bom Phạm Hồng Thái = 6/1924 ("chim én nhỏ báo hiệu mùa xuân"); VNQDĐ lập 12/1927, ảnh hưởng Tam Dân Tôn Trung Sơn.',
    keywords: ['Phan Bội Châu', 'Phan Châu Trinh', 'Đông Du', 'Duy Tân', 'Đảng Lập hiến', 'VNQDĐ', 'Yên Bái', 'Phạm Hồng Thái'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 16–18); NH 614 câu (Q2, Q17–19, Q23–25, Q33, Q52, Q61–62, Q74, Q78–79).',
    quizMatchPatterns: [
      'Phan Bội Châu|Phan Ch[âa]u Trinh|Đông Du|Duy Tân|Đảng Lập hiến|Quốc dân Đảng|Yên Bái|Phạm Hồng Thái|nội hóa|Quang Phục hội|Tam Dân',
    ],
  },
  {
    id: '1911-1920-naq-cuu-nuoc',
    eraId: 'era-0',
    category: 'event',
    year: 1911,
    dateDisplay: '5/6/1911 – 12/1920',
    title: 'Nguyễn Ái Quốc tìm đường cứu nước & Chuyển biến thành người cộng sản',
    subtitle: 'Từ Bến Nhà Rồng (1911) đến Luận cương Lênin (7/1920) và Đại hội Tua (12/1920)',
    location: 'Sài Gòn → Pháp (Vécxây, Paris, Tua)',
    leaders: ['Nguyễn Ái Quốc (Nguyễn Tất Thành)'],
    context:
      'Trước sự bế tắc của các phong trào yêu nước đầu thế kỷ XX, ngày 5/6/1911 Nguyễn Tất Thành ra đi tìm đường cứu nước. Người khảo sát cách mạng tư sản Mỹ (1776), Pháp (1789) và nhận thấy đó là các cuộc cách mạng "không đến nơi".',
    keyDecisions: [
      'Đầu năm 1919: Gia nhập Đảng Xã hội Pháp; tháng 6/1919 gửi "Bản Yêu sách của nhân dân An Nam" (8 điểm) tới Hội nghị Vécxây.',
      'Tháng 7/1920: Đọc "Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa" của V.I. Lênin trên báo Nhân đạo (L\'Humanité), tìm thấy con đường giải phóng dân tộc theo cách mạng vô sản.',
      'Tháng 12/1920: Tại Đại hội Tua (Tours), bỏ phiếu tán thành gia nhập Quốc tế Cộng sản (Quốc tế III) và tham gia sáng lập Đảng Cộng sản Pháp.',
    ],
    policiesAndGoals: [
      'Khẳng định chân lý: Muốn cứu nước và giải phóng dân tộc, không có con đường nào khác con đường cách mạng vô sản.',
      'Xác định Quốc tế III đứng về phía các dân tộc thuộc địa bị áp bức.',
    ],
    significance:
      'Tạo bước ngoặt quyết định trong tư tưởng Nguyễn Ái Quốc: từ chủ nghĩa yêu nước chân chính đến với chủ nghĩa Mác – Lênin, trở thành người cộng sản Việt Nam đầu tiên và mở đường giải quyết cuộc khủng hoảng đường lối.',
    examTips:
      'Mốc hay nhầm: Đọc Luận cương Lênin = 7/1920 (tìm ra con đường cứu nước); Đại hội Tua = 12/1920 (bỏ phiếu tán thành QTCS vì QTCS bênh vực thuộc địa, trở thành chiến sĩ cộng sản đầu tiên).',
    keywords: ['1911', 'Vécxây', '7/1920', 'Luận cương Lênin', 'Đại hội Tua', '12/1920', 'Đảng Cộng sản Pháp'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 18–19); NH 614 câu (Q11, Q15, Q67); 270 câu (Q23); LMS (#4, #13).',
    quizMatchPatterns: [
      'Đại hội Tua|Luận cương.*Lênin|Sơ thảo luận cương|Vécxây|tán thành Quốc tế III|tìm đường cứu nước|1911',
    ],
  },
  {
    id: '1921-1924-hoat-dong-phap-lx',
    eraId: 'era-0',
    category: 'policy',
    year: 1921,
    dateDisplay: '1921 – 11/1924',
    title: 'Hoạt động tại Pháp, Liên Xô & Chuyến về Quảng Châu',
    subtitle: 'Hội Liên hiệp thuộc địa (1921), báo Người cùng khổ & Đại hội V Quốc tế Cộng sản',
    location: 'Paris (Pháp) → Matxcơva (Liên Xô) → Quảng Châu (Trung Quốc)',
    leaders: ['Nguyễn Ái Quốc'],
    context:
      'Sau khi trở thành đảng viên ĐCS Pháp, Nguyễn Ái Quốc đẩy mạnh truyền bá chủ nghĩa Mác – Lênin qua báo chí, diễn đàn quốc tế và chuẩn bị trở về gần Tổ quốc để tổ chức lực lượng.',
    keyDecisions: [
      'Năm 1921: Sáng lập Hội Liên hiệp thuộc địa tại Paris; xuất bản báo Le Paria (Người cùng khổ, số đầu 4/1922); cộng tác báo Đời sống Công nhân (La Vie Ouvrière) và Nhân đạo.',
      'Năm 1923–1924: Sang Liên Xô nghiên cứu và tham dự Đại hội V Quốc tế Cộng sản (1924), trình bày tham luận quan trọng về cách mạng thuộc địa.',
      'Tháng 11/1924: Rời Liên Xô về Quảng Châu (Trung Quốc) với tư cách phái viên của Quốc tế Cộng sản.',
    ],
    policiesAndGoals: [
      'Vạch trần tội ác chủ nghĩa thực dân, thức tỉnh tinh thần đoàn kết giữa giai cấp vô sản chính quốc với nhân dân các nước thuộc địa.',
      'Chuẩn bị tiền đề về tư tưởng – chính trị trước khi mở lớp đào tạo cán bộ tại Quảng Châu.',
    ],
    significance:
      'Đặt nền móng liên kết phong trào yêu nước Việt Nam với phong trào cộng sản và công nhân quốc tế.',
    examTips:
      'Lưu ý tên báo: "Người cùng khổ" (Le Paria) là cơ quan ngôn luận của Hội Liên hiệp thuộc địa; "Đời sống Công nhân" của Tổng Liên đoàn Lao động Pháp; Nguyễn Ái Quốc về Quảng Châu vào 11/1924.',
    keywords: ['Hội Liên hiệp thuộc địa', 'Người cùng khổ', 'Le Paria', 'Đời sống Công nhân', 'Đại hội V QTCS', 'Quảng Châu'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 19–20); NH 614 câu (Q13–14, Q16, Q20); 270 câu (Q24).',
    quizMatchPatterns: [
      'Liên hiệp thuộc địa|Người cùng khổ|Le Paria|Đời sống Công nhân|Đại hội V Quốc tế|về Quảng Châu',
    ],
  },
  {
    id: '1925-1927-hoi-vncmtn',
    eraId: 'era-0',
    category: 'policy',
    year: 1925,
    dateDisplay: '6/1925 – 1927',
    title: 'Hội Việt Nam Cách mạng Thanh niên & Tác phẩm "Đường Kách mệnh"',
    subtitle: 'Chuẩn bị trực tiếp về tư tưởng, chính trị và tổ chức cho việc thành lập Đảng',
    location: 'Quảng Châu (Trung Quốc)',
    leaders: ['Nguyễn Ái Quốc', 'Hồ Tùng Mậu', 'Lê Hồng Sơn'],
    context:
      'Tại Quảng Châu, tháng 2/1925 Nguyễn Ái Quốc lựa chọn một số thanh niên tích cực trong Tâm tâm xã lập nhóm Cộng sản đoàn làm hạt nhân, tiến tới lập tổ chức tiền thân của Đảng.',
    keyDecisions: [
      'Tháng 6/1925: Thành lập Hội Việt Nam Cách mạng Thanh niên (chính thức mang tên này tại Đại hội I ở Hồng Kông 5/1929). Xuất bản báo Thanh niên (số 1 ngày 21/6/1925 — khai sinh báo chí cách mạng Việt Nam).',
      '1925–1927: Mở hơn 10 lớp huấn luyện chính trị tại số 13 & 13B đường Văn Minh (Quảng Châu) cho khoảng 75–300 học viên (chủ yếu là học sinh, sinh viên, trí thức yêu nước).',
      'Xuất bản "Bản án chế độ thực dân Pháp" (1925 — ví chủ nghĩa đế quốc như "con đỉa hai vòi") và "Đường Kách mệnh" (1927 — tập hợp các bài giảng, vạch rõ con đường cách mạng giải phóng dân tộc mở đường tiến lên CNXH).',
    ],
    policiesAndGoals: [
      'Chuẩn bị về tư tưởng – chính trị: khẳng định cách mạng trước hết phải có Đảng cách mệnh, do GCCN lãnh đạo, công nông là gốc, là sự nghiệp của dân chúng chứ không phải của một hai người.',
      'Chuẩn bị trực tiếp về tổ chức: đào tạo đội ngũ cán bộ nòng cốt đưa về nước gây dựng cơ sở cách mạng.',
    ],
    significance:
      'Là bước chuẩn bị quyết định về lý luận, đường lối và cán bộ trước khi Đảng Cộng sản Việt Nam ra đời.',
    examTips:
      'Hội VNCMTN là tổ chức chuẩn bị trực tiếp về TỔ CHỨC; thành phần ban đầu 1925–1927 chủ yếu là học sinh, sinh viên, trí thức; tác phẩm "Đường Kách mệnh" (1927) đề cập vấn đề cơ bản của một cương lĩnh chính trị.',
    keywords: ['Hội Việt Nam Cách mạng Thanh niên', 'báo Thanh niên', '21/6/1925', 'Bản án chế độ thực dân Pháp', 'Đường Kách mệnh'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 20–22); NH 614 câu (Q22, Q59); 270 câu (Q28, Q32–33); LMS (#6, #14).',
    quizMatchPatterns: [
      'Cách mạng Thanh niên|Báo Thanh niên|Đường Kách mệnh|Đường Cách mệnh|Bản án chế độ|Cộng sản đoàn',
    ],
  },
  {
    id: '1925-08-ba-son-vsh',
    eraId: 'era-0',
    category: 'event',
    year: 1925,
    dateDisplay: '8/1925 – 1929',
    title: 'Bãi công Ba Son & Phong trào "Vô sản hóa"',
    subtitle: 'Phong trào công nhân chuyển dần từ đấu tranh tự phát sang tự giác',
    location: 'Xưởng đóng tàu Ba Son (Sài Gòn) & các khu công nghiệp, hầm mỏ cả nước',
    leaders: ['Tôn Đức Thắng', 'Hội Việt Nam Cách mạng Thanh niên'],
    context:
      'Giai đoạn 1919–1925, phong trào công nhân diễn ra lẻ tẻ, chủ yếu đòi quyền lợi kinh tế (tự phát). Ảnh hưởng của chủ nghĩa Mác – Lênin và phong trào quốc tế bắt đầu thấm sâu vào đội ngũ công nhân.',
    keyDecisions: [
      'Tháng 8/1925: Cuộc bãi công của công nhân xưởng đóng tàu Ba Son (Sài Gòn) do Công hội bí mật (Tôn Đức Thắng) tổ chức không chỉ đòi tăng lương mà còn ngăn tàu chiến Pháp sang đàn áp cách mạng Trung Quốc.',
      'Cuối năm 1928 – đầu năm 1929: Tổng bộ Hội VNCMTN phát động chủ trương "Vô sản hóa", đưa cán bộ vào nhà máy, hầm mỏ, đồn điền cùng lao động và tuyên truyền cách mạng.',
    ],
    policiesAndGoals: [
      'Kết hợp chặt chẽ chủ nghĩa Mác – Lênin với phong trào công nhân và phong trào yêu nước.',
      'Thúc đẩy phong trào công nhân phát triển mạnh mẽ cả về số lượng, chất lượng và ý thức chính trị.',
    ],
    significance:
      'Bãi công Ba Son đánh dấu bước đầu chuyển từ tự phát sang tự giác; phong trào "Vô sản hóa" tạo ra làn sóng đấu tranh dân tộc, dân chủ rộng khắp 1928–1929, thúc đẩy sự ra đời các tổ chức cộng sản.',
    examTips:
      'Phân biệt cực chuẩn: Ba Son (8/1925) = BƯỚC ĐẦU đi vào tự giác; Đảng CSVN ra đời (1930) = HOÀN TOÀN trở thành phong trào tự giác.',
    keywords: ['Ba Son', '8/1925', 'Vô sản hóa', 'tự phát sang tự giác', 'Tôn Đức Thắng'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 21–22); NH 614 câu (Q70, Q80); 270 câu (Q26, Q31, Q38).',
    quizMatchPatterns: [
      'Ba Son|Vô sản hóa|tự phát sang tự giác',
    ],
  },
  {
    id: '1929-ba-to-chuc-cs',
    eraId: 'era-0',
    category: 'conference',
    year: 1929,
    dateDisplay: '3/1929 – 11/1929',
    title: 'Chi bộ Cộng sản đầu tiên & Sự ra đời 3 tổ chức cộng sản',
    subtitle: 'Đông Dương CSĐ (6/1929), Đông Dương CS Liên đoàn (9/1929), An Nam CSĐ (11/1929)',
    location: 'Hà Nội, Trung Kỳ, Sài Gòn',
    leaders: ['Trần Văn Cung', 'Ngô Gia Tự', 'Nguyễn Đức Cảnh', 'Châu Văn Liêm', 'Hà Huy Tập'],
    context:
      'Năm 1929, phong trào công nhân và yêu nước phát triển vượt bậc, đòi hỏi thành lập ngay một chính đảng cộng sản. Tại Đại hội I Hội VNCMTN (5/1929, Hồng Kông), đoàn đại biểu Bắc Kỳ đề xuất giải tán Hội để lập ĐCS nhưng không được chấp nhận nên bỏ về nước.',
    keyDecisions: [
      'Cuối 3/1929: Lập Chi bộ Cộng sản đầu tiên ở Việt Nam tại số 5D Hàm Long (Hà Nội) gồm 7 đảng viên, Bí thư là Trần Văn Cung.',
      '17/6/1929: Thành lập Đông Dương Cộng sản Đảng tại số 312 Khâm Thiên (Hà Nội), ra báo Búa liềm (tổ chức cộng sản đầu tiên).',
      'Tháng 9/1929: Những người tiên tiến trong Tân Việt Cách mạng Đảng ở Trung Kỳ ra bản Tuyên đạt thành lập Đông Dương Cộng sản Liên đoàn (hoàn tất đại hội 1/1930).',
      'Tháng 11/1929: Chi bộ An Nam trong Hội VNCMTN ở Nam Kỳ thành lập An Nam Cộng sản Đảng (tại Khánh Hội, Sài Gòn), ra tạp chí Bônsevích.',
    ],
    policiesAndGoals: [
      'Ba tổ chức đều giương cao ngọn cờ cộng sản, thúc đẩy phong trào cách mạng phát triển nhanh chóng nhưng lại hoạt động phân tán, công kích lẫn nhau.',
      'Đặt ra yêu cầu bức thiết phải hợp nhất thành một Đảng Cộng sản duy nhất.',
    ],
    significance:
      'Là bước nhảy vọt về tổ chức của phong trào cách mạng Việt Nam, phản ánh xu thế tất yếu của lịch sử dẫn tới Hội nghị hợp nhất đầu năm 1930.',
    examTips:
      'Nhớ rõ mốc thời gian: Chi bộ 5D Hàm Long = 3/1929 (7 đảng viên, Bí thư Trần Văn Cung); Đông Dương CSĐ = 6/1929 (đầu tiên); Đông Dương CS Liên đoàn = 9/1929 (tách từ Tân Việt); An Nam CSĐ = 11/1929.',
    keywords: ['5D Hàm Long', 'Trần Văn Cung', 'Đông Dương Cộng sản Đảng', 'An Nam Cộng sản Đảng', 'Đông Dương Cộng sản Liên đoàn', 'Tân Việt'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 23–24); NH 614 câu (Q27–28, Q31, Q37–38); 270 câu (Q34–39).',
    quizMatchPatterns: [
      '5D Hàm Long|Chi bộ Cộng sản đầu tiên|Đông Dương Cộng sản Đảng|An Nam Cộng sản Đảng|Đông Dương Cộng sản Liên đoàn|Tân Việt',
    ],
  },

  // ================= ERA 1: CHƯƠNG 1 (1930 - 1945) (15 milestones) =================
  {
    id: '1930-02-thanh-lap-dang',
    eraId: 'era-1',
    category: 'conference',
    year: 1930,
    dateDisplay: '6/1–7/2/1930 (Kỷ niệm 3/2)',
    title: 'Hội nghị hợp nhất thành lập Đảng Cộng sản Việt Nam',
    subtitle: 'Chấm dứt sự chia rẽ giữa các tổ chức cộng sản, thống nhất thành một Đảng duy nhất',
    location: 'Cửu Long, Hương Cảng (Hồng Kông, Trung Quốc)',
    leaders: ['Nguyễn Ái Quốc (chủ trì)', 'Trịnh Đình Cửu', 'Nguyễn Đức Cảnh', 'Châu Văn Liêm', 'Nguyễn Thiệu'],
    context:
      'Trước tình trạng 3 tổ chức cộng sản hoạt động riêng rẽ, tranh giành ảnh hưởng, Nguyễn Ái Quốc — trên cương vị phái viên Quốc tế Cộng sản — đã chủ động từ Xiêm về Hương Cảng triệu tập Hội nghị hợp nhất.',
    keyDecisions: [
      'Hội nghị họp từ 6/1 đến 7/2/1930 (ĐH III quyết định lấy 3/2 hằng năm làm ngày kỷ niệm) với sự tham dự của 2 đại biểu Đông Dương CSĐ + 2 đại biểu An Nam CSĐ (không có đại biểu Đông Dương CS Liên đoàn).',
      'Nhất trí bỏ mọi thành kiến, hợp nhất thành một Đảng duy nhất lấy tên là Đảng Cộng sản Việt Nam.',
      'Bầu Ban Chấp hành Trung ương lâm thời do Trịnh Đình Cửu đứng đầu; ngày 18/2/1930 Nguyễn Ái Quốc gửi Báo cáo tới Quốc tế Cộng sản.',
      'Ngày 24/2/1930: Ban Thường vụ Trung ương chấp nhận đơn xin gia nhập của Đông Dương Cộng sản Liên đoàn.',
    ],
    policiesAndGoals: [
      'Quy luật ra đời đặc thù: Kết hợp Chủ nghĩa Mác – Lênin + Phong trào công nhân + Phong trào yêu nước Việt Nam.',
      'Mở ra bước ngoặt vĩ đại, chấm dứt khủng hoảng đường lối và giai cấp lãnh đạo từ cuối thế kỷ XIX.',
    ],
    significance:
      'Chứng tỏ giai cấp vô sản Việt Nam đã trưởng thành và đủ sức lãnh đạo cách mạng; phong trào công nhân hoàn toàn trở thành tự giác.',
    examTips:
      'Bẫy đề thi: Dự hội nghị chỉ có 2 tổ chức (Đông Dương CSĐ & An Nam CSĐ); Đông Dương CS Liên đoàn gia nhập sau vào 24/2/1930; đứng đầu BCH TW lâm thời là Trịnh Đình Cửu (CHƯA phải Trần Phú).',
    keywords: ['thành lập Đảng', '3/2/1930', '6/1/1930', 'Cửu Long', 'Hương Cảng', 'Trịnh Đình Cửu', '24/2/1930'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 24–27); NH 614 câu (Q10, Q30, Q39–41, Q46–47); LMS (#10).',
    quizMatchPatterns: [
      'Hội nghị hợp nhất|thành lập Đảng|3/2/1930|6/1/1930|24/2/1930|Trịnh Đình Cửu|quy luật ra đời|đại biểu Đông Dương',
    ],
  },
  {
    id: '1930-02-cuong-linh-dau-tien',
    eraId: 'era-1',
    category: 'policy',
    year: 1930,
    dateDisplay: '2/1930',
    title: 'Cương lĩnh chính trị đầu tiên của Đảng',
    subtitle: 'Chính cương vắn tắt & Sách lược vắn tắt do Nguyễn Ái Quốc soạn thảo',
    location: 'Cửu Long, Hương Cảng (Trung Quốc)',
    leaders: ['Nguyễn Ái Quốc'],
    context:
      'Được thông qua ngay tại Hội nghị thành lập Đảng (đầu 1930), gồm các văn kiện: Chính cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt và Điều lệ vắn tắt (trong đó 2 văn kiện đầu hợp thành Cương lĩnh chính trị đầu tiên).',
    keyDecisions: [
      'Phương hướng chiến lược: "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản".',
      'Đặt nhiệm vụ giải phóng dân tộc (chống đế quốc và tay sai) lên hàng đầu, tư tưởng cốt lõi là Độc lập và Tự do.',
      'Lực lượng cách mạng rộng lớn: công nhân, nông dân là gốc; hết sức liên lạc tiểu tư sản, trí thức, trung nông; lợi dụng hoặc trung lập phú nông, trung tiểu địa chủ và tư sản dân tộc.',
    ],
    policiesAndGoals: [
      'Xác định vai trò lãnh đạo tuyệt đối của Đảng Cộng sản Việt Nam.',
      'Cách mạng Việt Nam là một bộ phận khăng khít của cách mạng thế giới; dùng bạo lực cách mạng của quần chúng để đánh đổ đế quốc và phong kiến.',
    ],
    significance:
      'Cương lĩnh đúng đắn, sáng tạo, thấm nhuần quan điểm dân tộc và giai cấp, giải quyết chuẩn xác yêu cầu bức thiết nhất của lịch sử dân tộc Việt Nam.',
    examTips:
      'Đề hay hỏi: Tư tưởng cốt lõi của Cương lĩnh 2/1930 là "Độc lập và Tự do"; điểm sáng tạo nổi bật là đặt giải phóng dân tộc lên trước và chủ trương đoàn kết dân tộc rộng rãi (khác Luận cương 10/1930).',
    keywords: ['Cương lĩnh chính trị đầu tiên', 'Chính cương vắn tắt', 'Sách lược vắn tắt', 'Độc lập và Tự do', 'tư sản dân quyền'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 25–27); NH 614 câu (Q43, Q58); 270 câu (Q42–44).',
    quizMatchPatterns: [
      'Cương lĩnh chính trị đầu tiên|Chính cương vắn tắt|Sách lược vắn tắt|Độc lập và Tự do|tư sản dân quyền cách mạng và thổ địa',
    ],
  },
  {
    id: '1930-05-xo-viet-nghe-tinh',
    eraId: 'era-1',
    category: 'event',
    year: 1930,
    dateDisplay: '1930 – 1931',
    title: 'Cao trào cách mạng 1930–1931 & Xô viết Nghệ Tĩnh',
    subtitle: 'Cuộc tổng diễn tập đầu tiên của cách mạng dưới sự lãnh đạo của Đảng',
    location: 'Cả nước, đỉnh cao tại Nghệ An – Hà Tĩnh',
    context:
      'Ngay khi mới thành lập giữa tác động khủng hoảng kinh tế 1929–1933 và ách khủng bố trắng sau Khởi nghĩa Yên Bái, Đảng phát động phong trào công – nông mạnh mẽ từ Bắc chí Nam.',
    keyDecisions: [
      'Ngày 1/5/1930: Lần đầu tiên nhân dân Việt Nam kỷ niệm Ngày Quốc tế Lao động với quy mô toàn quốc.',
      'Tháng 8/1930: Tổng bãi công của công nhân khu công nghiệp Vinh – Bến Thủy; nông dân nổi dậy làm tan rã bộ máy chính quyền địch ở nhiều vùng nông thôn Nghệ An, Hà Tĩnh.',
      'Thành lập chính quyền Xô viết ở nhiều xã/huyện Nghệ – Tĩnh (ban bố quyền tự do dân chủ, chia lại công điền, xóa nợ, diệt trừ hủ tục; lực lượng vũ trang là Tự vệ đỏ).',
    ],
    policiesAndGoals: [
      'Bước đầu thực hiện liên minh công – nông và xây dựng chính quyền kiểu mới của nhân dân.',
      'Ngày 18/11/1930: Ban Thường vụ Trung ương ra Chỉ thị thành lập Hội Phản đế đồng minh.',
    ],
    significance:
      'Xô viết Nghệ Tĩnh là đỉnh cao nhất vì giải quyết vấn đề cơ bản của cách mạng xã hội là CHÍNH QUYỀN; là cuộc tập dượt lần thứ nhất chuẩn bị cho Cách mạng Tháng Tám, để lại bài học về liên minh công – nông và bạo lực cách mạng.',
    examTips:
      'Nguyên nhân quyết định bùng nổ cao trào 1930–1931: Đảng CSVN ra đời và lãnh đạo. Lực lượng vũ trang bảo vệ chính quyền Xô viết là "Tự vệ đỏ".',
    keywords: ['Xô viết Nghệ Tĩnh', '1930-1931', 'Tự vệ đỏ', 'Vinh - Bến Thủy', 'tập dượt lần thứ nhất', 'Hội Phản đế đồng minh'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 28–30); NH 614 câu (Q51, Q73, Q86–88, Q95–96, Q101); LMS (#19).',
    quizMatchPatterns: [
      'Xô viết Nghệ[\\s-]*Tĩnh|1930[–-]1931|Tự vệ đỏ|Bến Thủy|tập dượt lần thứ nhất|Hội Phản đế đồng minh',
    ],
  },
  {
    id: '1930-10-hntw1-luan-cuong',
    eraId: 'era-1',
    category: 'conference',
    year: 1930,
    dateDisplay: '14–31/10/1930',
    title: 'Hội nghị Trung ương 1 & Luận cương chính trị tháng 10/1930',
    subtitle: 'Đổi tên thành Đảng Cộng sản Đông Dương; Trần Phú làm Tổng Bí thư đầu tiên',
    location: 'Hương Cảng (Trung Quốc)',
    leaders: ['Trần Phú (Tổng Bí thư)'],
    context:
      'Trước sự phát triển mạnh mẽ của cao trào 1930–1931 và yêu cầu của Quốc tế Cộng sản, Hội nghị lần thứ nhất Ban Chấp hành Trung ương họp từ 14–31/10/1930.',
    keyDecisions: [
      'Bầu Ban Chấp hành Trung ương chính thức gồm 6 ủy viên và cử đồng chí Trần Phú làm Tổng Bí thư đầu tiên của Đảng.',
      'Thông qua Luận cương chính trị (do Trần Phú soạn thảo) và Điều lệ Đảng.',
      'Quyết định đổi tên Đảng Cộng sản Việt Nam thành Đảng Cộng sản Đông Dương (kèm án nghị quyết thủ tiêu Chính cương, Sách lược vắn tắt).',
    ],
    policiesAndGoals: [
      'Luận cương khẳng định: "Vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền"; bỏ qua thời kỳ tư bản chủ nghĩa tiến thẳng lên CNXH.',
      'Hạn chế (tả khuynh): Chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu; đánh giá không đúng vai trò tích cực của tiểu tư sản, tư sản dân tộc và một bộ phận địa chủ yêu nước, chỉ coi công – nông là động lực.',
    ],
    significance:
      'Khẳng định phương hướng chiến lược và vai trò lãnh đạo của Đảng, nhưng bộc lộ hạn chế tả khuynh do chưa nắm vững đặc điểm xã hội thuộc địa và chịu ảnh hưởng giáo điều từ Quốc tế Cộng sản.',
    examTips:
      'So sánh dễ thi: Luận cương 10/1930 giống Cương lĩnh 2/1930 về phương hướng chiến lược và vai trò lãnh đạo, nhưng KHÁC về tập hợp lực lượng và vị trí 2 nhiệm vụ chống đế quốc – chống phong kiến.',
    keywords: ['HNTW 10/1930', 'Trần Phú', 'Luận cương chính trị', 'Đảng Cộng sản Đông Dương', 'tả khuynh', 'vấn đề thổ địa'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 28–30); NH 614 câu (Q50, Q83–84, Q89, Q93–94, Q97–99).',
    quizMatchPatterns: [
      'Luận cương chính trị|10/1930|10-1930|tháng 10/1930|Trần Phú|Đảng Cộng sản Đông Dương|tả khuynh|cái cốt',
    ],
  },
  {
    id: '1932-1934-khoi-phuc',
    eraId: 'era-1',
    category: 'policy',
    year: 1932,
    dateDisplay: '6/1932 – 1934',
    title: 'Chương trình hành động & Khôi phục hệ thống tổ chức Đảng',
    subtitle: 'Vượt qua khủng bố trắng (1931–1932), thành lập Ban lãnh đạo ở nước ngoài (1934)',
    location: 'Trong nước & Ma Cao (Trung Quốc)',
    leaders: ['Lê Hồng Phong', 'Hà Huy Tập', 'Nguyễn Văn Dựt'],
    context:
      'Sau cao trào 1930–1931, thực dân Pháp khủng bố khốc liệt: hàng vạn cán bộ bị bắt, Tổng Bí thư Trần Phú bị bắt (18/4/1931) và hy sinh (6/9/1931), hệ thống tổ chức Đảng từ Trung ương xuống địa phương bị tổn thất nặng.',
    keyDecisions: [
      'Tháng 6/1932: Công bố "Chương trình hành động của Đảng Cộng sản Đông Dương" do Quốc tế Cộng sản và các đồng chí lãnh đạo soạn thảo (đòi quyền tự do dân chủ, thả tù chính trị, bỏ thuế thân).',
      'Đầu năm 1934: Thành lập Ban lãnh đạo ở nước ngoài của Đảng tại Ma Cao do đồng chí Lê Hồng Phong đứng đầu, kiêm chức năng như Ban Chấp hành Trung ương lâm thời.',
    ],
    policiesAndGoals: [
      'Chuyển hình thức đấu tranh từ bí mật kết hợp hợp pháp, nửa hợp pháp để khôi phục các chi bộ và liên lạc trong nước.',
      'Chuẩn bị văn kiện và đại biểu tiến tới Đại hội đại biểu toàn quốc lần thứ I của Đảng.',
    ],
    significance:
      'Giữ vững ngọn cờ lãnh đạo của Đảng trong giai đoạn thoái trào và khủng bố trắng, tạo tiền đề trực tiếp để triệu tập Đại hội I (3/1935).',
    examTips:
      'Nhớ mốc: 6/1932 = Chương trình hành động của ĐCSĐD; 1934 = Ban lãnh đạo ở nước ngoài do Lê Hồng Phong đứng đầu.',
    keywords: ['Chương trình hành động', '6/1932', 'Ban lãnh đạo ở nước ngoài', 'Lê Hồng Phong', 'khủng bố trắng'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 30–31); NH 614 câu (Q106–107, Q109).',
    quizMatchPatterns: [
      'Chương trình hành động|Ban lãnh đạo ở nước ngoài|khôi phục.*tổ chức|khủng bố trắng',
    ],
  },
  {
    id: '1935-03-dh1',
    eraId: 'era-1',
    category: 'congress',
    year: 1935,
    dateDisplay: '27–31/3/1935',
    title: 'Đại hội đại biểu toàn quốc lần thứ I của Đảng',
    subtitle: 'Đánh dấu sự khôi phục hệ thống tổ chức của Đảng & gắn với Đại hội VII QTCS',
    location: 'Ma Cao (Trung Quốc)',
    leaders: ['Lê Hồng Phong (Tổng Bí thư)', 'Hà Huy Tập (TBT 7/1936)', 'Nguyễn Văn Cừ (TBT 3/1938)'],
    context:
      'Đến đầu năm 1935, các tổ chức Đảng trong nước đã được phục hồi và chắp nối liên lạc. Trước nguy cơ chủ nghĩa phát xít và chiến tranh thế giới mới, Đảng triệu tập Đại hội lần thứ I.',
    keyDecisions: [
      'Đánh dấu sự hồi phục hệ thống tổ chức Đảng từ Trung ương đến địa phương và phong trào quần chúng.',
      'Đề ra 3 nhiệm vụ trước mắt: (1) Củng cố và phát triển Đảng; (2) Đẩy mạnh cuộc vận động thu phục quần chúng; (3) Mở rộng tuyên truyền chống đế quốc, chống chiến tranh, ủng hộ Liên Xô và cách mạng Trung Quốc.',
      'Bầu Ban Chấp hành Trung ương mới gồm 13 ủy viên, đồng chí Lê Hồng Phong làm Tổng Bí thư; cử đoàn đại biểu đi dự Đại hội VII Quốc tế Cộng sản (7–8/1935 tại Matxcơva).',
    ],
    policiesAndGoals: [
      'Củng cố nội bộ, khôi phục tổ chức công hội, nông hội, thanh niên, phụ nữ.',
      'Chủ trương tại Đại hội I vẫn mang dấu ấn Luận cương 10/1930; phải đến Đại hội VII Quốc tế Cộng sản (7/1935 — xác định kẻ thù trước mắt là chủ nghĩa phát xít) mới mở đường cho chuyển hướng 1936.',
    ],
    significance:
      'Tạo sự thống nhất về tổ chức và chính trị trong toàn Đảng sau thời kỳ thoái trào 1931–1934.',
    examTips:
      'ĐH I họp 3/1935 tại MA CAO (Trung Quốc), TBT là Lê Hồng Phong (sau này Hà Huy Tập 7/1936 và Nguyễn Văn Cừ 3/1938 cũng thuộc khóa I). Đừng nhầm ĐH I với Hội nghị thành lập Đảng 2/1930!',
    keywords: ['Đại hội I', '3/1935', 'Ma Cao', 'Lê Hồng Phong', '3 nhiệm vụ trước mắt', 'Đại hội VII QTCS'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 31–32); NH 614 câu (Q104, Q110, Q124, Q301); 270 câu (Q46).',
    quizMatchPatterns: [
      'Ma Cao|(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?(?:I(?![IVX])|nhất)|Đại hội VII Quốc tế',
    ],
  },
  {
    id: '1936-07-hntw2-dan-chu',
    eraId: 'era-1',
    category: 'conference',
    year: 1936,
    dateDisplay: '7/1936 – 1939',
    title: 'Phong trào dân chủ 1936–1939 & Các Hội nghị TW 2, 3, 4, 5',
    subtitle: 'Đấu tranh đòi tự do, dân sinh, dân chủ, cơm áo, hòa bình — Tập dượt lần thứ hai',
    location: 'Thượng Hải, Bà Điểm – Gia Định & Toàn quốc',
    leaders: ['Lê Hồng Phong', 'Hà Huy Tập', 'Nguyễn Văn Cừ'],
    context:
      'Tháng 5/1936, Mặt trận Nhân dân Pháp thắng cử lên cầm quyền, ban hành một số cải cách dân chủ ở thuộc địa. Ở trong nước, Đảng vận dụng Nghị quyết Đại hội VII QTCS để chuyển hướng sách lược kịp thời.',
    keyDecisions: [
      'HNTW 2 (26/7/1936, Thượng Hải): Tạm gác khẩu hiệu "độc lập dân tộc" và "cách mạng ruộng đất" (nhưng mục tiêu chiến lược không đổi); xác định kẻ thù trước mắt là bọn phản động thuộc địa và tay sai; lập Mặt trận Thống nhất Nhân dân phản đế Đông Dương.',
      'Tháng 10/1936: Văn kiện "Chung quanh vấn đề chính sách mới" tự phê bình hạn chế Luận cương 10/1930, nêu rõ dân tộc giải phóng không nhất thiết phải kết hợp chặt chẽ với cách mạng điền địa.',
      'HNTW 5 (30/3/1938): Đổi tên mặt trận thành Mặt trận Dân chủ Đông Dương; cử Nguyễn Văn Cừ làm Tổng Bí thư.',
      'Tháng 7/1939: Nguyễn Văn Cừ viết tác phẩm "Tự chỉ trích"; Trường Chinh và Võ Nguyên Giáp viết "Vấn đề dân cày".',
    ],
    policiesAndGoals: [
      'Đấu tranh CHÍNH TRỊ là chủ yếu; kết hợp công khai, nửa công khai, hợp pháp với bí mật.',
      'Hình thức mới lần đầu xuất hiện: ĐẤU TRANH NGHỊ TRƯỜNG (Viện Dân biểu, Hội đồng quản hạt), báo chí công khai (Tin tức, Dân chúng, Lao động, Tiền phong), Hội Truyền bá Quốc ngữ (cuối 1937).',
      'Phong trào tiêu biểu: Đông Dương Đại hội (1936), đón phái viên Gôđa, mít tinh 2,5 vạn người tại Nhà Đấu Xảo Hà Nội (1/5/1938).',
    ],
    significance:
      'Khắc phục bước đầu hạn chế của Luận cương 10/1930; là cuộc tổng diễn tập lần thứ hai, bồi dưỡng "đội quân chính trị quần chúng" hàng triệu người.',
    examTips:
      'Chú ý: Văn kiện "Chung quanh vấn đề chính sách mới" (10/1936) khẳng định KHÔNG NHẤT THIẾT gắn chặt dân tộc giải phóng với điền địa (tr.32 bài giảng PTIT in nhầm thành "nhất định phải kết hợp"). Hình thức mới 1936–1939: Đấu tranh nghị trường.',
    keywords: ['1936-1939', 'Mặt trận Dân chủ Đông Dương', 'Đông Dương Đại hội', 'nghị trường', 'Tự chỉ trích', 'Chung quanh vấn đề chính sách mới'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 32–34); NH 614 câu (Q111–115, Q118–119, Q122–123, Q129, Q133, Q137, Q140–142); 270 câu (Q47–55).',
    quizMatchPatterns: [
      '1936|Mặt trận Dân chủ|Đông Dương Đại hội|nghị trường|Tự chỉ trích|Chung quanh vấn đề chính sách mới|Nhà Đấu Xảo|Truyền bá Quốc ngữ',
    ],
  },
  {
    id: '1939-11-hntw6-7',
    eraId: 'era-1',
    category: 'conference',
    year: 1939,
    dateDisplay: '11/1939 – 11/1940',
    title: 'Hội nghị Trung ương 6 (11/1939) & Hội nghị Trung ương 7 (11/1940)',
    subtitle: 'Mở đầu chuyển hướng chỉ đạo chiến lược khi Chiến tranh thế giới thứ II bùng nổ',
    location: 'Bà Điểm (Hóc Môn, Gia Định) & Đình Bảng (Từ Sơn, Bắc Ninh)',
    leaders: ['Nguyễn Văn Cừ', 'Phan Đăng Lưu', 'Trường Chinh'],
    context:
      'Ngày 1/9/1939, Chiến tranh thế giới thứ II bùng nổ. Thực dân Pháp ở Đông Dương phát xít hóa bộ máy, thi hành "kinh tế chỉ huy", đặt Đảng Cộng sản Đông Dương ngoài vòng pháp luật; 22/9/1940 phát xít Nhật xâm nhập Đông Dương ("một cổ hai tròng").',
    keyDecisions: [
      'HNTW 6 (6–8/11/1939 tại Bà Điểm, Gia Định): BẮT ĐẦU chuyển hướng chỉ đạo chiến lược — đưa nhiệm vụ giải phóng dân tộc lên hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất; lập Mặt trận Thống nhất Dân tộc phản đế Đông Dương; lần đầu chủ trương lập chính quyền hình thức Cộng hòa dân chủ.',
      'HNTW 7 (6–9/11/1940 tại Đình Bảng, Bắc Ninh, Trường Chinh chủ trì): Khẳng định chuyển hướng của TW6, chủ trương duy trì đội du kích Bắc Sơn, hoãn khởi nghĩa Nam Kỳ (nhưng tin chưa kịp truyền vào Nam).',
    ],
    policiesAndGoals: [
      'Chuyển trọng tâm hoạt động của Đảng từ thành thị về nông thôn, rút vào hoạt động bí mật.',
      'Tập trung mũi nhọn vào đế quốc và tay sai, chuẩn bị điều kiện khởi nghĩa vũ trang.',
    ],
    significance:
      'Mở đường trở về với tinh thần đúng đắn của Cương lĩnh 2/1930, chuẩn bị tiền đề lý luận cho sự hoàn chỉnh chuyển hướng tại Hội nghị Trung ương 8 (5/1941).',
    examTips:
      'Phân biệt mốc chuyển hướng: TW6 (11/1939) = BẮT ĐẦU chuyển hướng, lập chính quyền "Cộng hòa dân chủ"; TW7 (11/1940) = còn trăn trở giữa phản đế & thổ địa; TW8 (5/1941) = HOÀN CHỈNH chuyển hướng.',
    keywords: ['HNTW 6', '11/1939', 'Bà Điểm', 'HNTW 7', '11/1940', 'Đình Bảng', 'Cộng hòa dân chủ', 'kinh tế chỉ huy'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 34–35); NH 614 câu (Q103, Q131, Q143–145); 270 câu (Q58); LMS (#16).',
    quizMatchPatterns: [
      'Trung ương (?:6|lần thứ 6|VI)[^.\\n]{0,30}1939|11/1939|11-1939|Bà Điểm|Trung ương (?:7|lần thứ 7)[^.\\n]{0,30}1940|11/1940|Cộng hòa dân chủ|kinh tế chỉ huy',
    ],
  },
  {
    id: '1940-ba-cuoc-noi-day',
    eraId: 'era-1',
    category: 'event',
    year: 1940,
    dateDisplay: '9/1940 – 1/1941',
    title: 'Ba cuộc nổi dậy đầu tiên: Bắc Sơn, Nam Kỳ & Đô Lương',
    subtitle: 'Những tiếng súng báo hiệu cuộc khởi nghĩa toàn quốc và sự xuất hiện Cờ đỏ sao vàng',
    location: 'Lạng Sơn (Bắc Sơn), Nam Kỳ & Nghệ An (Đô Lương)',
    leaders: ['Tạ Uyên', 'Võ Văn Tần', 'Nguyễn Thị Minh Khai', 'Đội Cung'],
    context:
      'Khi phát xít Nhật tiến vào Lạng Sơn (9/1940), thực dân Pháp đầu hàng nhanh chóng và đẩy mạnh bắt lính sang Campuchia, mâu thuẫn giữa nhân dân với Nhật – Pháp lên cao cực độ.',
    keyDecisions: [
      'Khởi nghĩa Bắc Sơn (27/9/1940): Mở đầu chuỗi nổi dậy, xây dựng căn cứ địa Bắc Sơn – Võ Nhai và đội du kích đầu tiên.',
      'Khởi nghĩa Nam Kỳ (23/11/1940): Nổ ra đồng loạt ở nhiều tỉnh Nam Bộ — LẦN ĐẦU TIÊN lá cờ đỏ sao vàng xuất hiện.',
      'Binh biến Đô Lương (13/1/1941): Binh lính yêu nước dưới sự chỉ huy của Đội Cung nổi dậy tại đồn Chợ Rạng (Nghệ An).',
    ],
    policiesAndGoals: [
      'Các cuộc nổi dậy tuy bị đàn áp nhưng bảo toàn được một bộ phận lực lượng làm nòng cốt vũ trang sau này.',
    ],
    significance:
      'Là 3 tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc, để lại bài học quý giá về KHỞI NGHĨA VŨ TRANG VÀ CHIẾN TRANH DU KÍCH (câu hỏi thi trực tiếp).',
    examTips:
      'Lá cờ đỏ sao vàng xuất hiện lần đầu ở KHỞI NGHĨA NAM KỲ (11/1940); bài học của 3 cuộc nổi dậy Bắc Sơn – Nam Kỳ – Đô Lương là "Khởi nghĩa vũ trang và chiến tranh du kích".',
    keywords: ['Bắc Sơn', 'Nam Kỳ', 'Đô Lương', 'cờ đỏ sao vàng', '23/11/1940', 'chiến tranh du kích'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 36); NH 614 câu (Q155, Q195); 270 câu (Q66–67).',
    quizMatchPatterns: [
      'Bắc Sơn|Nam K[ỳì][^.\\n]{0,20}1940|Đô Lương|cờ đỏ sao vàng',
    ],
  },
  {
    id: '1941-05-hntw8-pac-bo',
    eraId: 'era-1',
    category: 'conference',
    year: 1941,
    dateDisplay: '10–19/5/1941',
    title: 'Hội nghị Trung ương 8 (Pác Bó) & Thành lập Mặt trận Việt Minh',
    subtitle: 'Hoàn chỉnh chuyển hướng chỉ đạo chiến lược, đặt giải phóng dân tộc lên tối cao',
    location: 'Khuổi Nậm, Pác Bó (Hà Quảng, Cao Bằng)',
    leaders: ['Nguyễn Ái Quốc (chủ trì)', 'Trường Chinh (Tổng Bí thư)'],
    context:
      'Ngày 28/1/1941 (tức Mùng 2 Tết Tân Tỵ), Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng tại Cao Bằng. Từ 10 đến 19/5/1941, Người chủ trì Hội nghị BCH TW lần thứ 8.',
    keyDecisions: [
      'Khẳng định dứt khoát nhiệm vụ chủ yếu trước mắt và duy nhất: GIẢI PHÓNG DÂN TỘC ("cuộc cách mạng dân tộc giải phóng"). Tạm gác khẩu hiệu cách mạng ruộng đất, thay bằng giảm tô, giảm tức.',
      'Giải quyết vấn đề dân tộc trong khuôn khổ TỪNG NƯỚC Đông Dương; tại Việt Nam thành lập Mặt trận Việt Nam Độc lập Đồng minh (Việt Minh, 19/5/1941; ra Tuyên ngôn 25/10/1941), các hội quần chúng đều mang tên "Cứu quốc" (thí điểm ở Cao Bằng 1942).',
      'Chủ trương sau thắng lợi sẽ thành lập nước VIỆT NAM DÂN CHỦ CỘNG HÒA (không lập chính phủ Liên bang Đông Dương).',
      'Xác định chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm của toàn Đảng, toàn dân (đi từ khởi nghĩa từng phần lên tổng khởi nghĩa). Bầu đồng chí Trường Chinh làm Tổng Bí thư.',
    ],
    policiesAndGoals: [
      'Phát huy cao độ khối đại đoàn kết dân tộc không phân biệt giai cấp, tôn giáo, đảng phái, miễn là yêu nước chống Nhật – Pháp.',
    ],
    significance:
      'Hoàn chỉnh sự chuyển hướng chỉ đạo chiến lược, trực tiếp quyết định đường lối, lực lượng và phương pháp đưa tới thắng lợi của Cách mạng Tháng Tám 1945.',
    examTips:
      'Hỏi rất nhiều: Năm NAQ về nước (1941); HNTW 8 họp ở Pác Bó (Cao Bằng) 5/1941; thành lập Mặt trận VIỆT MINH; tính chất cuộc CM được khẳng định là "Dân tộc giải phóng"; chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm.',
    keywords: ['HNTW 8', 'Pác Bó', '5/1941', 'Việt Minh', '28/1/1941', 'Dân tộc giải phóng', 'Trường Chinh'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 35–36); NH 614 câu (Q147–152, Q157, Q175, Q178); 270 câu (Q60–64).',
    quizMatchPatterns: [
      'Pác Bó|5/1941|5-1941|tháng 5/1941|Hội nghị Trung ương.*(?:8|VIII)|Việt Minh|Dân tộc giải phóng|28/1/1941',
    ],
  },
  {
    id: '1943-de-cuong-van-hoa-llvt',
    eraId: 'era-1',
    category: 'policy',
    year: 1943,
    dateDisplay: '1943 – 22/12/1944',
    title: 'Đề cương Văn hóa Việt Nam (1943) & Đội VN Tuyên truyền Giải phóng quân',
    subtitle: '3 nguyên tắc văn hóa (Dân tộc – Khoa học – Đại chúng) & Đội quân chủ lực đầu tiên',
    location: 'Hà Nội & Rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng)',
    leaders: ['Trường Chinh', 'Võ Nguyên Giáp'],
    context:
      'Cùng với mở rộng Mặt trận Việt Minh và các căn cứ địa Bắc Sơn – Võ Nhai, Cao Bằng, Đảng đẩy mạnh mặt trận tư tưởng – văn hóa và xây dựng lực lượng vũ trang cách mạng.',
    keyDecisions: [
      'Năm 1943: Ban Thường vụ TW thông qua "Đề cương về văn hóa Việt Nam" (do Tổng Bí thư Trường Chinh soạn) với 3 nguyên tắc vận động: Dân tộc hóa, Khoa học hóa, Đại chúng hóa; hình thành Hội Văn hóa Cứu quốc.',
      'Tháng 5/1944: Tổng bộ Việt Minh ra chỉ thị "Sửa soạn khởi nghĩa".',
      'Ngày 22/12/1944: Theo chỉ thị của Hồ Chí Minh, thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (34 chiến sĩ do Võ Nguyên Giáp chỉ huy) với phương châm "chính trị trọng hơn quân sự".',
    ],
    policiesAndGoals: [
      'Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân được coi là "cương lĩnh quân sự đầu tiên của Đảng".',
      'Hai ngày sau khi thành lập, đội đánh thắng liên tiếp hai trận Phai Khắt (25/12) và Nà Ngần (26/12/1944).',
    ],
    significance:
      'Đặt nền móng lý luận cho nền văn hóa cách mạng Việt Nam và khai sinh lực lượng vũ trang cách mạng chính quy (tiền thân Quân đội nhân dân Việt Nam).',
    examTips:
      'Đề cương văn hóa 1943: 3 phương châm DÂN TỘC – KHOA HỌC – ĐẠI CHÚNG. Ngày 22/12/1944: Đội VN Tuyên truyền Giải phóng quân (34 chiến sĩ). Lưu ý NH614 Q165 chọn Hội Văn hóa Cứu quốc năm 1943.',
    keywords: ['Đề cương văn hóa', '1943', 'Dân tộc hóa', '22/12/1944', 'Việt Nam Tuyên truyền Giải phóng quân', 'Sửa soạn khởi nghĩa'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 37); NH 614 câu (Q156, Q159–160, Q162, Q165, Q494, Q498); 270 câu (Q65).',
    quizMatchPatterns: [
      'Đề cương.*văn hóa|Văn hóa Cứu quốc|22/12/1944|Tuyên truyền Giải phóng quân|Sửa soạn khởi nghĩa|Dân tộc hóa',
    ],
  },
  {
    id: '1945-03-chi-thi-nhat-phap',
    eraId: 'era-1',
    category: 'policy',
    year: 1945,
    dateDisplay: '12/3/1945',
    title: 'Chỉ thị "Nhật - Pháp bắn nhau và hành động của chúng ta"',
    subtitle: 'Phát động Cao trào kháng Nhật cứu nước và "Phá kho thóc giải quyết nạn đói"',
    location: 'Đình Bảng (Từ Sơn, Bắc Ninh)',
    leaders: ['Trường Chinh (chủ trì Hội nghị BTV TW mở rộng)'],
    context:
      'Đêm 9/3/1945, phát xít Nhật nổ súng đảo chính lật đổ Pháp, độc chiếm Đông Dương. Ngay trong đêm 9/3 và kéo dài tới 12/3/1945, Ban Thường vụ Trung ương họp mở rộng tại Đình Bảng nhận định tình thế mới.',
    keyDecisions: [
      'Ban hành Chỉ thị lịch sử ngày 12/3/1945: "Nhật - Pháp bắn nhau và hành động của chúng ta".',
      'Xác định kẻ thù cụ thể, trước mắt và duy nhất của nhân dân Đông Dương lúc này là PHÁT XÍT NHẬT; thay khẩu hiệu "Đánh đuổi phát xít Nhật – Pháp" bằng "Đánh đuổi phát xít Nhật".',
      'Phát động "Cao trào kháng Nhật cứu nước" mạnh mẽ làm tiền đề cho cuộc Tổng khởi nghĩa; sẵn sàng khởi nghĩa từng phần giành chính quyền bộ phận.',
    ],
    policiesAndGoals: [
      'Khẩu hiệu hành động cấp bách ở Bắc Bộ và Bắc Trung Bộ: "Phá kho thóc, giải quyết nạn đói" (do Nhật–Pháp bắt nhổ lúa trồng đay gây nạn đói 1944–1945).',
      'Xây dựng các chiến khu: Trần Hưng Đạo (Đệ tứ chiến khu — Chí Linh, Đông Triều), Quang Trung (Hòa–Ninh–Thanh), Nguyễn Tri Phương (Nam Kỳ).',
    ],
    significance:
      'Là văn kiện chỉ đạo sắc bén thể hiện nghệ thuật chớp thời cơ thiên tài của Đảng, trực tiếp chuyển cách mạng sang giai đoạn tiền khởi nghĩa sôi sục trên cả nước.',
    examTips:
      'Nhớ chuẩn Chỉ thị 12/3/1945: đổi khẩu hiệu thành "ĐÁNH ĐUỔI PHÁT XÍT NHẬT"; chủ trương "Phát động cao trào kháng Nhật cứu nước" (CHƯA phát động tổng khởi nghĩa ngay).',
    keywords: ['Nhật - Pháp bắn nhau', '12/3/1945', '9/3/1945', 'Cao trào kháng Nhật', 'Phá kho thóc', 'nhổ lúa trồng đay', 'Đệ tứ chiến khu'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 37–39); NH 614 câu (Q138–139, Q163–164, Q166–173, Q182, Q193); 270 câu (Q59, Q63, Q69–70); LMS (#24).',
    quizMatchPatterns: [
      'Nhật\\s*-\\s*Pháp bắn nhau|12/3/1945|9/3/1945|Cao trào kháng Nhật|phá kho thóc|nhổ lúa|Đệ tứ chiến khu|Trần Hưng Đạo',
    ],
  },
  {
    id: '1945-04-khu-giai-phong',
    eraId: 'era-1',
    category: 'conference',
    year: 1945,
    dateDisplay: '4/1945 – 6/1945',
    title: 'Hội nghị Quân sự CM Bắc Kỳ & Khu Giải phóng Việt Bắc',
    subtitle: 'Thống nhất Việt Nam Giải phóng quân (5/1945) & Thủ đô Khu Giải phóng Tân Trào',
    location: 'Hiệp Hòa (Bắc Giang) → Việt Bắc (Tân Trào, Tuyên Quang)',
    leaders: ['Trường Chinh', 'Võ Nguyên Giáp', 'Hồ Chí Minh'],
    context:
      'Cao trào kháng Nhật lan rộng từ rừng núi xuống đồng bằng; nhiều địa phương giành chính quyền bộ phận, đòi hỏi thống nhất chỉ huy quân sự và căn cứ địa chiến lược.',
    keyDecisions: [
      'Tháng 4/1945: Hội nghị Quân sự cách mạng Bắc Kỳ xác định nhiệm vụ quan trọng, cần kíp lúc này là NHIỆM VỤ QUÂN SỰ; chia cả nước thành 7 chiến khu.',
      'Ngày 16/4/1945: Tổng bộ Việt Minh ra chỉ thị tổ chức Ủy ban dân tộc giải phóng các cấp.',
      'Tháng 5/1945: Hợp nhất Việt Nam Tuyên truyền Giải phóng quân và Cứu quốc quân thành VIỆT NAM GIẢI PHÓNG QUÂN.',
      'Ngày 4/6/1945: Thành lập Khu Giải phóng Việt Bắc gồm 6 tỉnh (Cao Bằng, Bắc Cạn, Lạng Sơn, Hà Giang, Tuyên Quang, Thái Nguyên), lấy Tân Trào làm Thủ đô.',
    ],
    policiesAndGoals: [
      'Thực hiện 10 chính sách lớn của Việt Minh trong Khu Giải phóng, biến Việt Bắc thành căn cứ địa chính và hình ảnh thu nhỏ của nước Việt Nam mới.',
    ],
    significance:
      'Hoàn tất chuẩn bị căn cứ địa và lực lượng vũ trang thống nhất trước ngưỡng cửa Tổng khởi nghĩa.',
    examTips:
      'Hội nghị Quân sự CM Bắc Kỳ (4/1945) = nhiệm vụ QUÂN SỰ; 6 tỉnh Khu giải phóng Việt Bắc (4/6/1945) = Cao – Bắc – Lạng – Hà – Tuyên – Thái, thủ đô Tân Trào.',
    keywords: ['Quân sự cách mạng Bắc Kỳ', 'Việt Nam Giải phóng quân', 'Khu giải phóng Việt Bắc', '6 tỉnh', 'Tân Trào', '4/6/1945'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 38–39); NH 614 câu (Q161, Q168, Q189, Q194, Q204); 270 câu (Q68); LMS (#27).',
    quizMatchPatterns: [
      'Quân sự cách mạng Bắc Kỳ|Việt Nam Giải phóng quân|Khu giải phóng Việt Bắc|4/6/1945|sáu tỉnh|6 tỉnh',
    ],
  },
  {
    id: '1945-08-tan-trao',
    eraId: 'era-1',
    category: 'conference',
    year: 1945,
    dateDisplay: '13–16/8/1945',
    title: 'Hội nghị toàn quốc của Đảng & Đại hội Quốc dân Tân Trào',
    subtitle: 'Quyết định Tổng khởi nghĩa và thành lập Ủy ban Dân tộc giải phóng Việt Nam',
    location: 'Tân Trào (Sơn Dương, Tuyên Quang)',
    leaders: ['Hồ Chí Minh', 'Trường Chinh'],
    context:
      'Chiến tranh thế giới thứ II bước vào hồi kết: Hồng quân Liên Xô đánh tan đạo quân Quan Đông, Mỹ ném bom nguyên tử xuống Nhật. Ngày 15/8/1945, Nhật hoàng tuyên bố đầu hàng Đồng minh vô điều kiện — thời cơ "ngàn năm có một" xuất hiện.',
    keyDecisions: [
      '13–15/8/1945: Hội nghị toàn quốc của Đảng tại Tân Trào quyết định phát động Tổng khởi nghĩa giành chính quyền trước khi quân Đồng minh vào Đông Dương, đề ra 3 nguyên tắc chỉ đạo: TẬP TRUNG, THỐNG NHẤT, KỊP THỜI; lập Ủy ban Khởi nghĩa toàn quốc (ra Quân lệnh số 1 đêm 13/8).',
      '16/8/1945: Đại hội Quốc dân (do Tổng bộ Việt Minh triệu tập tại đình Tân Trào) tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách lớn của Việt Minh, quy định Quốc kỳ (cờ đỏ sao vàng) & Quốc ca (Tiến quân ca), bầu Ủy ban Dân tộc giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch.',
    ],
    policiesAndGoals: [
      'Chủ tịch Hồ Chí Minh gửi Thư kêu gọi Tổng khởi nghĩa: "Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta".',
    ],
    significance:
      'Thể hiện ý chí thống nhất tuyệt đối giữa Đảng và toàn dân tộc ngay trước giờ G của Tổng khởi nghĩa.',
    examTips:
      'Phân biệt 2 cơ quan tại Tân Trào: HN toàn quốc của Đảng (13–15/8) = 3 nguyên tắc (tập trung, thống nhất, kịp thời) & Ủy ban Khởi nghĩa toàn quốc; Đại hội Quốc dân (16/8, Sơn Dương, Tuyên Quang) = Ủy ban Dân tộc giải phóng VN (Chủ tịch HCM).',
    keywords: ['Tân Trào', 'Sơn Dương', '13-15/8/1945', '16/8/1945', 'Đại hội Quốc dân', 'Ủy ban Dân tộc giải phóng', 'tập trung thống nhất kịp thời'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 40–41); NH 614 câu (Q176, Q180–181, Q183, Q186–188); 270 câu (Q73–78).',
    quizMatchPatterns: [
      'Tân Trào|Đại hội Quốc dân|Ủy ban Dân tộc giải phóng|tập trung,\\s*thống nhất,\\s*kịp thời|Sơn Dương|Quân lệnh số 1',
    ],
  },
  {
    id: '1945-08-cmt8-tuyen-ngon',
    eraId: 'era-1',
    category: 'event',
    year: 1945,
    dateDisplay: '14/8 – 2/9/1945',
    title: 'Tổng khởi nghĩa Tháng Tám & Tuyên ngôn Độc lập (2/9/1945)',
    subtitle: 'Khai sinh nước Việt Nam Dân chủ Cộng hòa — Nhà nước nhân dân đầu tiên ở Đông Nam Á',
    location: 'Cả nước → Quảng trường Ba Đình (Hà Nội)',
    leaders: ['Hồ Chí Minh', 'Trung ương Đảng & Tổng bộ Việt Minh'],
    context:
      'Thời cơ chín muồi tồn tại trong khoảng thời gian ngắn từ khi Nhật đầu hàng Đồng minh (15/8/1945) đến trước khi quân Đồng minh (Anh, Tưởng) kéo vào Đông Dương giải giáp quân Nhật.',
    keyDecisions: [
      '14–18/8/1945: 4 tỉnh giành chính quyền sớm nhất ở cấp tỉnh là Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam.',
      'Thắng lợi ở 3 đô thị lớn: Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8). Ngày 27/8 cải tổ Ủy ban Dân tộc giải phóng thành Chính phủ lâm thời.',
      'Ngày 30/8/1945: Vua Bảo Đại thoái vị tại Ngọ Môn (Huế), giao nộp ấn kiếm — chế độ phong kiến hàng ngàn năm sụp đổ hoàn toàn.',
      'Ngày 2/9/1945: Tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc bản "Tuyên ngôn Độc lập", khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    ],
    policiesAndGoals: [
      'Khẳng định trước toàn thế giới quyền tự do, độc lập bất khả xâm phạm của dân tộc Việt Nam.',
    ],
    significance:
      'Mở ra kỷ nguyên độc lập, tự do và chủ nghĩa xã hội; là cuộc cách mạng giải phóng dân tộc điển hình, mở đầu quá trình sụp đổ của chủ nghĩa thực dân cũ trên toàn thế giới.',
    examTips:
      '4 tỉnh sớm nhất: Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam. Tính chất CMT8: Cách mạng giải phóng dân tộc điển hình, có tính chất dân chủ nhưng chưa đầy đủ vì chưa xóa bỏ tàn tích phong kiến, chưa chia ruộng đất.',
    keywords: ['Cách mạng Tháng Tám', '19/8/1945', '2/9/1945', 'Tuyên ngôn Độc lập', 'Bảo Đại thoái vị', 'thời cơ', 'Hải Dương Bắc Giang Hà Tĩnh Quảng Nam'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 41–44); NH 614 câu (Q181, Q191, Q200); 270 câu (Q76, Q79–84); LMS (#28–29).',
    quizMatchPatterns: [
      'Cách mạng Tháng Tám|Tuyên ngôn Độc lập|2/9/1945|Bảo Đại|tính chất dân chủ|thời cơ.*Đồng minh|Hà Tĩnh.*Quảng Nam',
    ],
  },

  // ================= ERA 2: CHƯƠNG 2 (1945 - 1975) (21 milestones) =================
  {
    id: '1945-09-nam-bo-xay-dung',
    eraId: 'era-2',
    category: 'event',
    year: 1945,
    dateDisplay: '9/1945 – 1946',
    title: 'Tình thế "ngàn cân treo sợi tóc" & Diệt giặc đói, giặc dốt, Nam Bộ kháng chiến',
    subtitle: 'Vượt qua 3 giặc: Đói – Dốt – Ngoại xâm trong năm đầu giữ chính quyền cách mạng',
    location: 'Hà Nội & Nam Bộ (Sài Gòn)',
    leaders: ['Hồ Chí Minh', 'Chính phủ lâm thời VNDCCH'],
    context:
      'Sau 2/9/1945, chính quyền non trẻ đối mặt nạn đói cướp đi 2 triệu đồng bào, 50% ruộng bỏ hoang, kho bạc chỉ còn hơn 1,2 triệu đồng, >90% dân số mù chữ, chưa nước nào công nhận; Bắc vĩ tuyến 16 có 20 vạn quân Tưởng, Nam vĩ tuyến 16 có 2 vạn quân Anh mở đường cho Pháp.',
    keyDecisions: [
      'Ngày 3/9/1945: Phiên họp đầu Chính phủ lâm thời xác định 3 nhiệm vụ cấp bách: Diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm.',
      'Ngày 8/9/1945: Sắc lệnh lập Nha Bình dân học vụ (cuối 1946 >2,5 triệu người biết chữ); phát động "Tuần lễ vàng", "Quỹ độc lập", "Hũ gạo cứu đói", "Tăng gia sản xuất", bỏ thuế thân, giảm tô 25%.',
      'Ngày 23/9/1945: Pháp nổ súng đánh chiếm Sài Gòn → Nhân dân Nam Bộ đứng lên kháng chiến ("Thà chết tự do còn hơn sống nô lệ"), miền Bắc dấy lên phong trào "Nam tiến"; Hồ Chí Minh tặng Nam Bộ danh hiệu "Thành đồng Tổ quốc".',
    ],
    policiesAndGoals: [
      'Thư Hồ Chí Minh ngày 17/10/1945 gửi UBND các cấp nhắc nhở cán bộ là "công bộc của dân".',
      'Ngày 25/10/1945: Hội nghị toàn xứ Đảng bộ Nam Kỳ tại Cái Bè (Mỹ Tho) củng cố sự lãnh đạo kháng chiến.',
    ],
    significance:
      'Ổn định đời sống nhân dân, bảo vệ hậu phương và giữ vững mạch máu kháng chiến ở Nam Bộ trong giai đoạn hiểm nghèo nhất.',
    examTips:
      'Kho bạc còn hơn 1,2 triệu đồng; khó khăn đối ngoại lớn nhất là CHƯA CÓ NƯỚC NÀO CÔNG NHẬN địa vị pháp lý; 23/9/1945 Nam Bộ kháng chiến; 8/9/1945 Nha Bình dân học vụ.',
    keywords: ['ngàn cân treo sợi tóc', 'giặc đói giặc dốt', 'Bình dân học vụ', 'Tuần lễ vàng', '23/9/1945', 'Nam tiến', 'Thành đồng Tổ quốc'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 45–48); NH 614 câu (Q210, Q212, Q241, Q245, Q366–367); 270 câu (Q91–97, Q114–116); LMS (#43).',
    quizMatchPatterns: [
      'ngàn cân treo sợi tóc|1,2 triệu|Bình dân học vụ|Tuần lễ vàng|giặc đói|23/9/1945|Nam tiến|Thành đồng Tổ quốc|công bộc của dân',
    ],
  },
  {
    id: '1945-11-khang-chien-kien-quoc',
    eraId: 'era-2',
    category: 'policy',
    year: 1945,
    dateDisplay: '25/11/1945 – 9/11/1946',
    title: 'Chỉ thị "Kháng chiến kiến quốc", Tổng tuyển cử & Hiến pháp 1946',
    subtitle: 'Xác định Pháp là kẻ thù chính; xây dựng nền móng Nhà nước pháp quyền đầu tiên',
    location: 'Hà Nội',
    leaders: ['Hồ Chí Minh', 'Ban Chấp hành Trung ương Đảng'],
    context:
      'Để tránh mũi nhọn công kích của các thế lực đế quốc và tay sai Việt Quốc – Việt Cách, ngày 11/11/1945 Đảng tuyên bố "tự giải tán" (thực chất rút vào hoạt động bí mật), công khai dưới danh nghĩa Hội nghiên cứu chủ nghĩa Mác ở Đông Dương.',
    keyDecisions: [
      'Ngày 25/11/1945: Ra Chỉ thị "Kháng chiến kiến quốc": Xác định kẻ thù chính lúc này là THỰC DÂN PHÁP xâm lược; nhiệm vụ trung tâm bao trùm là CỦNG CỐ CHÍNH QUYỀN; khẩu hiệu "Dân tộc trên hết, Tổ quốc trên hết".',
      'Ngày 6/1/1946: Tổng tuyển cử bầu Quốc hội khóa I theo phổ thông đầu phiếu (>89% cử tri tham gia).',
      'Ngày 2/3/1946: Kỳ họp thứ nhất Quốc hội khóa I tại Nhà hát lớn Hà Nội bầu Chính phủ chính thức (10 bộ), Hội đồng cố vấn (Vĩnh Thụy đứng đầu); tháng 5/1946 lập Hội Liên Việt và Quân đội Quốc gia Việt Nam.',
      'Ngày 9/11/1946: Quốc hội thông qua bản Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa.',
    ],
    policiesAndGoals: [
      'Đối ngoại theo phương châm "Thêm bạn, bớt thù": đối với Tưởng thực hiện "Hoa – Việt thân thiện"; đối với Pháp "độc lập về chính trị, nhân nhượng về kinh tế".',
    ],
    significance:
      'Chỉ ra con đường chiến lược đúng đắn vừa kháng chiến vừa kiến quốc, xác lập địa vị pháp lý vững chắc cho chính quyền nhân dân.',
    examTips:
      'Chỉ thị Kháng chiến kiến quốc (25/11/1945): Kẻ thù chính = THỰC DÂN PHÁP; nhiệm vụ trung tâm = củng cố chính quyền; khẩu hiệu = "Dân tộc trên hết, Tổ quốc trên hết". Nhớ mốc 6/1/1946 (Tổng tuyển cử) và 9/11/1946 (Hiến pháp đầu tiên).',
    keywords: ['Kháng chiến kiến quốc', '25/11/1945', 'tự giải tán', '6/1/1946', 'Tổng tuyển cử', 'Hiến pháp 1946', 'Hội Liên Việt'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 47–50); NH 614 câu (Q226, Q229, Q360–363, Q368–369); 270 câu (Q100–112, Q119–120).',
    quizMatchPatterns: [
      'Kháng chiến kiến quốc|25/11/1945|Tổng tuyển cử|6/1/1946|Hiến pháp.*1946|tự giải tán|nghiên cứu chủ nghĩa Mác|Dân tộc trên hết',
    ],
  },
  {
    id: '1946-03-hiep-dinh-so-bo',
    eraId: 'era-2',
    category: 'policy',
    year: 1946,
    dateDisplay: '6/3/1946 – 14/9/1946',
    title: 'Sách lược hòa hoãn: Hiệp định Sơ bộ (6/3) & Tạm ước (14/9/1946)',
    subtitle: '"Hòa với Pháp để đuổi 20 vạn quân Tưởng", kéo dài thời gian hòa bình chuẩn bị lực lượng',
    location: 'Hà Nội → Pháp (Phôngtenơblô / Mác-xây)',
    leaders: ['Hồ Chí Minh', 'Ban Thường vụ Trung ương Đảng'],
    context:
      'Từ 8/1945–2/1946 ta hòa Tưởng để đánh Pháp ở Nam Bộ (nhường 70 ghế Quốc hội, tiêu tiền Quan kim/Quốc tệ). Ngày 28/2/1946, Pháp và Tưởng ký Hiệp ước Hoa – Pháp (Trùng Khánh) thỏa thuận để Pháp ra Bắc thay Tưởng → Nguy cơ ta phải đánh cả hai kẻ thù cùng lúc.',
    keyDecisions: [
      'Ngày 6/3/1946: Chủ tịch Hồ Chí Minh ký Hiệp định Sơ bộ với Jean Sainteny: Pháp công nhận Việt Nam là QUỐC GIA TỰ DO có chính phủ, nghị viện, quân đội, tài chính riêng nằm trong Liên bang Đông Dương thuộc khối Liên hiệp Pháp; 15.000 quân Pháp ra Bắc và rút dần trong 5 năm.',
      'Ngày 9/3/1946: Ban Thường vụ TW ra Chỉ thị "Hòa để tiến" giải thích sách lược mềm dẻo.',
      'Ngày 14/9/1946: Sau khi đàm phán Phôngtenơblô bế tắc, Hồ Chí Minh ký Tạm ước Việt – Pháp nhân nhượng thêm một số quyền lợi kinh tế, văn hóa để tranh thủ thời gian chuẩn bị kháng chiến.',
    ],
    policiesAndGoals: [
      'Quán triệt nguyên tắc bất di bất dịch trong đối ngoại: "Cứng rắn về nguyên tắc, mềm dẻo về sách lược" ("dĩ bất biến, ứng vạn biến").',
    ],
    significance:
      'Đuổi được 20 vạn quân Tưởng và tay sai về nước một cách hòa bình, tránh được cuộc chiến bất lợi với nhiều kẻ thù, giành thêm gần 1 năm quý báu xây dựng lực lượng.',
    examTips:
      'Đừng nhầm: Pháp công nhận VN là "quốc gia TỰ DO" (CHƯA phải "độc lập") trong Hiệp định Sơ bộ 6/3/1946; Tạm ước 14/9/1946 nhân nhượng thêm KINH TẾ – VĂN HÓA; Chỉ thị là "Hòa để tiến" (9/3/1946).',
    keywords: ['Hiệp định Sơ bộ', '6/3/1946', 'Hòa để tiến', 'Tạm ước', '14/9/1946', 'Hiệp ước Hoa - Pháp', '70 ghế Quốc hội'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 50–52); NH 614 câu (Q217, Q223, Q234, Q252, Q260, Q270–272, Q370–371); 270 câu (Q122, Q126–130); LMS (#45).',
    quizMatchPatterns: [
      'Hiệp định Sơ bộ|6/3/1946|Hòa để tiến|Tạm ước|14/9/1946|Hoa\\s*-\\s*Pháp|70 ghế|Sainteny|Phôngtenơblô',
    ],
  },
  {
    id: '1946-12-toan-quoc-khang-chien',
    eraId: 'era-2',
    category: 'event',
    year: 1946,
    dateDisplay: '19/12/1946 – 8/1947',
    title: 'Toàn quốc kháng chiến & Đường lối "Cương lĩnh kháng chiến"',
    subtitle: 'Toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính — 60 ngày đêm bảo vệ Hà Nội',
    location: 'Pháo đài Láng (Hà Nội) & Cả nước',
    leaders: ['Hồ Chí Minh', 'Trường Chinh', 'Võ Nguyên Giáp'],
    context:
      'Quân Pháp liên tục bội ước: đánh chiếm Hải Phòng, Lạng Sơn (11/1946), thảm sát Hàng Bún – Yên Ninh (12/1946) và ngày 18/12/1946 gửi tối hậu thư đòi tước vũ khí tự vệ, giao quyền kiểm soát Hà Nội.',
    keyDecisions: [
      '18–19/12/1946: Hội nghị Ban Thường vụ TW mở rộng (Vạn Phúc, Hà Đông) quyết định phát động cả nước kháng chiến.',
      '20h03 đêm 19/12/1946: Loạt đại bác từ Pháo đài Láng nổ súng mở màn; Chủ tịch Hồ Chí Minh ra "Lời kêu gọi toàn quốc kháng chiến" ("Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước...").',
      'Mặt trận Hà Nội giam chân địch 60 ngày đêm (12/1946–2/1947), bảo vệ cơ quan đầu não rút lên Việt Bắc an toàn.',
    ],
    policiesAndGoals: [
      '3 văn kiện hợp thành "Cương lĩnh kháng chiến": (1) Chỉ thị Toàn dân kháng chiến (12/12/1946), (2) Lời kêu gọi Toàn quốc kháng chiến (19/12/1946), (3) Tác phẩm "Kháng chiến nhất định thắng lợi" của Trường Chinh (8/1947).',
      'Phương châm chiến lược: Toàn dân, toàn diện, trường kỳ (lâu dài), tự lực cánh sinh (dựa vào sức mình là chính) và tranh thủ ủng hộ quốc tế.',
    ],
    significance:
      'Bước đầu làm phá sản âm mưu "đánh nhanh thắng nhanh" của Pháp, chuyển cả nước sang trạng thái chiến tranh trường kỳ.',
    examTips:
      '3 câu hỏi tủ: Tiếng súng mở màn tại Hà Nội là Pháo đài Láng; Hà Nội chiến đấu 60 NGÀY ĐÊM; tác giả "Kháng chiến nhất định thắng lợi" là TRƯỜNG CHINH.',
    keywords: ['Toàn quốc kháng chiến', '19/12/1946', 'Pháo đài Láng', '60 ngày đêm', 'Kháng chiến nhất định thắng lợi', 'toàn dân toàn diện'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 51–53); NH 614 câu (Q205, Q207, Q209, Q211, Q244, Q265, Q286); 270 câu (Q131–135); LMS (#35, #37, #40).',
    quizMatchPatterns: [
      'Toàn quốc kháng chiến|19/12/1946|Pháo đài Láng|60 ngày đêm|Kháng chiến nhất định thắng lợi|Toàn dân kháng chiến',
    ],
  },
  {
    id: '1947-viet-bac',
    eraId: 'era-2',
    category: 'event',
    year: 1947,
    dateDisplay: '7/10 – 21/12/1947',
    title: 'Chiến dịch Việt Bắc Thu – Đông 1947',
    subtitle: 'Đánh bại hoàn toàn chiến lược "đánh nhanh, thắng nhanh" của thực dân Pháp',
    location: 'Căn cứ địa Việt Bắc (Bắc Cạn, Chợ Mới, Đèo Bông Lau, Đoan Hùng)',
    leaders: ['Ban Thường vụ TW Đảng', 'Bộ Tổng chỉ huy (Võ Nguyên Giáp)'],
    context:
      'Thu–Đông 1947, thực dân Pháp huy động hơn 12.000 quân tinh nhuệ mở cuộc tiến công quy mô lớn lên Việt Bắc nhằm tiêu diệt cơ quan đầu não kháng chiến và khóa chặt biên giới Việt – Trung.',
    keyDecisions: [
      'Ngày 15/10/1947: Ban Thường vụ Trung ương ra Chỉ thị "Phá tan cuộc tấn công mùa đông của giặc Pháp".',
      'Quân và dân ta đánh mạnh trên hướng sông Lô (Đoan Hùng, Khe Lau) và Đường số 4 (trận phục kích nổi tiếng Đèo Bông Lau), tiêu diệt hơn 6.000 địch trong 75 ngày đêm.',
    ],
    policiesAndGoals: [
      'Giữ vững và bảo toàn cơ quan đầu não kháng chiến, bộ đội chủ lực trưởng thành vượt bậc.',
      'Thất bại ở Việt Bắc buộc Pháp phải chuyển sang đánh lâu dài, thực hiện chính sách "lấy chiến tranh nuôi chiến tranh, dùng người Việt đánh người Việt".',
    ],
    significance:
      'Chiến thắng phản công lớn đầu tiên của quân dân ta, ĐÁNH BẠI HOÀN TOÀN chiến lược "đánh nhanh, thắng nhanh" của thực dân Pháp.',
    examTips:
      'Phân biệt chiến dịch: Việt Bắc Thu–Đông 1947 = Bẻ gãy "đánh nhanh, thắng nhanh" (75 ngày đêm, Đèo Bông Lau); Biên giới 1950 = Phá Kế hoạch Rơve, giành quyền chủ động chiến lược.',
    keywords: ['Việt Bắc Thu Đông 1947', 'Đèo Bông Lau', 'Phá tan cuộc tấn công mùa đông', '75 ngày đêm', 'đánh nhanh thắng nhanh'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 53–54); NH 614 câu (Q248–250, Q266, Q284, Q290).',
    quizMatchPatterns: [
      'Việt Bắc[^.\\n]{0,20}1947|Đèo Bông Lau|tấn công mùa đông|75 ngày đêm',
    ],
  },
  {
    id: '1950-bien-gioi',
    eraId: 'era-2',
    category: 'event',
    year: 1950,
    dateDisplay: '1/1950 – 10/1950',
    title: 'Chiến dịch Biên giới Thu – Đông 1950 & Bước ngoặt ngoại giao',
    subtitle: 'Phá Kế hoạch Rơve, khai thông biên giới Việt–Trung, giành quyền chủ động chiến lược',
    location: 'Cao Bằng – Lạng Sơn (mở màn Đông Khê)',
    leaders: ['Hồ Chí Minh (ra mặt trận)', 'Võ Nguyên Giáp'],
    context:
      'Từ 1948–1949, hậu phương kháng chiến vững mạnh: phát động Thi đua ái quốc (27/3/1948), lập Đại đoàn 308 (1949), ưu tiên xây dựng 3 thứ quân. Đầu năm 1950, Trung Quốc (18/1 — nước đầu tiên), Liên Xô và các nước XHCN công nhận và đặt quan hệ ngoại giao với VNDCCH.',
    keyDecisions: [
      'Tháng 6/1950: Ban Thường vụ Trung ương quyết định mở Chiến dịch Biên giới Thu – Đông 1950 (chiến dịch tiến công lớn đầu tiên do ta chủ động).',
      'Thay đổi cách đánh: chọn cụm cứ điểm Đông Khê làm trận mở màn (9/1950) thay vì Cao Bằng, giải phóng hoàn toàn tuyến biên giới dài 750km từ Cao Bằng đến Đình Lập, đánh bại Kế hoạch Rơve của Pháp.',
    ],
    policiesAndGoals: [
      'Mở rộng căn cứ địa Việt Bắc, nối liền hậu phương nước ta với hậu phương XHCN rộng lớn.',
      'Chủ động đối phó sự can thiệp ngày càng sâu của Mỹ (23/12/1950 Mỹ–Pháp ký Hiệp định phòng thủ chung Đông Dương).',
    ],
    significance:
      'Kết thúc thời kỳ chiến đấu trong vòng vây, đưa cuộc kháng chiến từ thế phòng ngự/cầm cự chuyển sang GIÀNH THẾ CHỦ ĐỘNG CHIẾN LƯỢC trên chiến trường chính Bắc Bộ.',
    examTips:
      'Trận mở màn Biên giới 1950: ĐÔNG KHÊ (phá Kế hoạch Rơve); nước đầu tiên đặt quan hệ ngoại giao với VN (1950): TRUNG QUỐC; đại đoàn chủ lực đầu tiên (1949): Đại đoàn 308.',
    keywords: ['Biên giới 1950', 'Đông Khê', 'Kế hoạch Rơve', 'Thi đua ái quốc', 'Đại đoàn 308', 'quan hệ ngoại giao 1950'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 54–56); NH 614 câu (Q219–220, Q227, Q230, Q235, Q267–268, Q276, Q313); 270 câu (Q136–139).',
    quizMatchPatterns: [
      'Biên giới[^.\\n]{0,20}1950|Đông Khê|Kế hoạch Rơve|Rơ-?ve|Đại đoàn 308|Thi đua ái quốc|quan hệ ngoại giao.*1950|nước nào đầu tiên.*1950',
    ],
  },
  {
    id: '1951-02-dh2',
    eraId: 'era-2',
    category: 'congress',
    year: 1951,
    dateDisplay: '11–19/2/1951',
    title: 'Đại hội đại biểu toàn quốc lần thứ II của Đảng',
    subtitle: 'Đảng ra hoạt động công khai lấy tên Đảng Lao động Việt Nam; Chính cương năm 1951',
    location: 'Thôn Chinh, xã Kim Bình (Chiêm Hóa, Tuyên Quang)',
    leaders: ['Hồ Chí Minh (Chủ tịch Đảng)', 'Trường Chinh (Tổng Bí thư)'],
    context:
      'Cuộc kháng chiến chống Pháp chuyển sang thế chủ động trên chiến trường chính; tình hình mỗi nước Đông Dương đòi hỏi có chính đảng Mác – Lênin riêng để trực tiếp lãnh đạo.',
    keyDecisions: [
      'Tách Đảng Cộng sản Đông Dương thành 3 đảng riêng ở Việt Nam, Lào, Campuchia; tại Việt Nam đưa Đảng ra hoạt động công khai lấy tên là ĐẢNG LAO ĐỘNG VIỆT NAM, cơ quan ngôn luận là Báo Nhân Dân.',
      'Thông qua Báo cáo chính trị (Hồ Chí Minh), Báo cáo "Bàn về cách mạng Việt Nam" (Trường Chinh) — hợp thành CHÍNH CƯƠNG ĐẢNG LAO ĐỘNG VIỆT NAM (Cương lĩnh thứ 3) và Điều lệ mới (13 chương, 71 điều).',
      'Tháng 3/1951: Thống nhất Việt Minh và Liên Việt thành Mặt trận Liên Việt, lập Liên minh nhân dân Việt – Miên – Lào.',
    ],
    policiesAndGoals: [
      'Xác định tính chất xã hội VN: Dân chủ nhân dân, một phần thuộc địa và nửa phong kiến; 3 đối tượng đấu tranh (chính: đế quốc Pháp & can thiệp Mỹ; phụ: phong kiến phản động).',
      'Xác định con đường: Cách mạng dân tộc dân chủ nhân dân tiến lên CNXH qua 3 giai đoạn; động lực gồm công nhân, nông dân, tiểu tư sản, tư sản dân tộc và thân sĩ yêu nước (gọi chung là Nhân dân; nền tảng là công–nông–trí thức).',
    ],
    significance:
      'Được mệnh danh là "Đại hội kháng chiến thắng lợi", hoàn chỉnh đường lối cách mạng dân tộc dân chủ nhân dân, đưa kháng chiến tiến lên mạnh mẽ.',
    examTips:
      'Đại hội II: 2/1951 tại Chiêm Hóa, Tuyên Quang; là ĐH đầu tiên họp TRONG NƯỚC; đổi tên thành Đảng Lao động Việt Nam; tính đến 2/1951 Đảng có 2 kỳ Đại hội và 3 bản Cương lĩnh.',
    keywords: ['Đại hội II', '2/1951', 'Chiêm Hóa', 'Tuyên Quang', 'Đảng Lao động Việt Nam', 'Chính cương ĐLĐVN', 'Báo Nhân Dân', 'Mặt trận Liên Việt'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 56–59); NH 614 câu (Q222, Q224, Q298, Q301, Q310, Q315, Q326); LMS (#36, #41).',
    quizMatchPatterns: [
      'Chiêm Hóa|Kim Bình|Đảng Lao động Việt Nam|Chính cương.*(?:1951|Đảng Lao động)|(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?II(?![IVX])|Mặt trận Liên Việt|Báo Nhân Dân',
    ],
  },
  {
    id: '1953-cai-cach-ruong-dat',
    eraId: 'era-2',
    category: 'policy',
    year: 1953,
    dateDisplay: '11/1953 – 9/1956',
    title: 'Chính sách Cải cách ruộng đất & Hội nghị TW 10 sửa sai',
    subtitle: 'Xóa bỏ chế độ sở hữu phong kiến ("Người cày có ruộng") và bài học sửa sai nghiêm túc',
    location: 'Việt Bắc & Vùng tự do, Miền Bắc',
    leaders: ['Ban Chấp hành Trung ương Đảng khóa II'],
    context:
      'Để bồi dưỡng sức dân, đặc biệt là nông dân chiếm >90% dân số đang gánh vác sức người sức của cho kháng chiến giai đoạn quyết định (1953–1954), Đảng chủ trương triệt để giảm tô và cải cách ruộng đất.',
    keyDecisions: [
      'Tháng 4/1952: HNTW 3 khóa II đề ra cuộc vận động "Chỉnh Đảng, chỉnh quân".',
      'Tháng 11/1953: HNTW 5 khóa II thông qua Cương lĩnh ruộng đất; ngày 4/12/1953 Quốc hội thông qua Luật Cải cách ruộng đất (19/12/1953 Chủ tịch Hồ Chí Minh ký sắc lệnh ban hành).',
      'Đến 7/1954 hoàn thành 5 đợt giảm tô và 1 đợt thí điểm CCRĐ; đến 7/1956 căn bản hoàn thành ở đồng bằng, trung du miền Bắc (chia >810.000 ha cho >2 triệu hộ nông dân).',
      'Tháng 9/1956: HNTW 10 khóa II nghiêm khắc kiểm điểm sai lầm trong CCRĐ (độc đoán, quan liêu, giáo điều), quyết định sửa sai, phục hồi quyền lợi cho người bị quy oan.',
    ],
    policiesAndGoals: [
      'Thực hiện khẩu hiệu "Người cày có ruộng", xóa bỏ hoàn toàn tàn tích quan hệ sản xuất phong kiến ở miền Bắc.',
    ],
    significance:
      'Cổ vũ mạnh mẽ tinh thần nông dân chi viện tiền tuyến Điện Biên Phủ và giải phóng sức sản xuất nông nghiệp, đồng thời để lại bài học sâu sắc về chống giáo điều, bảo vệ đoàn kết nội bộ.',
    examTips:
      'HNTW 5 khóa II (11/1953) thông qua Cương lĩnh ruộng đất; sai lầm CCRĐ do "độc đoán, quan liêu, giáo điều"; HNTW 10 (9/1956) chuyên đề sửa sai CCRĐ.',
    keywords: ['Cải cách ruộng đất', 'Luật CCRĐ', '11/1953', '4/12/1953', 'Người cày có ruộng', 'HNTW 10', 'sửa sai'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 59–62, 65); NH 614 câu (Q309, Q318, Q320); 270 câu (Q145, Q157).',
    quizMatchPatterns: [
      'Cải cách ruộng đất|Cương lĩnh ruộng đất|giảm tô|4/12/1953|sửa sai',
    ],
  },
  {
    id: '1954-05-dien-bien-phu',
    eraId: 'era-2',
    category: 'event',
    year: 1954,
    dateDisplay: '13/3 – 7/5/1954',
    title: 'Chiến cuộc Đông – Xuân 1953–1954 & Chiến thắng Điện Biên Phủ',
    subtitle: '"Lừng lẫy năm châu, chấn động địa cầu" — Đập tan hoàn toàn Kế hoạch Nava',
    location: 'Điện Biên Phủ (Lai Châu / Điện Biên)',
    leaders: ['Hồ Chí Minh', 'Bộ Chính trị', 'Võ Nguyên Giáp (Tư lệnh kiêm Bí thư Đảng ủy)'],
    context:
      'Tháng 7/1953, được Mỹ viện trợ 80% chiến phí, Pháp đề ra Kế hoạch Nava mong giành thắng lợi quyết định trong 18 tháng. Ngày 20/11/1953, Nava cho quân nhảy dù biến Điện Biên Phủ thành tập đoàn cứ điểm mạnh nhất Đông Dương (16.200 quân, 3 phân khu, 49 cứ điểm).',
    keyDecisions: [
      'Đông – Xuân 1953–1954: Ta mở 5 hướng tiến công (Lai Châu, Trung Lào–Xênô, Hạ Lào, Tây Nguyên–Plâyku, Thượng Lào–Luông Phabang) buộc Nava phải phân tán lực lượng ra 5 nơi.',
      'Ngày 6/12/1953: Bộ Chính trị quyết định mở Chiến dịch Điện Biên Phủ. Đại tướng Võ Nguyên Giáp quyết định chuyển phương châm từ "Đánh nhanh, thắng nhanh" sang "ĐÁNH CHẮC, TIẾN CHẮC".',
      'Trải qua 56 ngày đêm (13/3–7/5/1954, 3 đợt tiến công), lúc 17h30 ngày 7/5/1954 quân ta bắt sống tướng Đờ Catxtơri tại hầm chỉ huy; lá cờ "Quyết chiến, quyết thắng" trao cho Đại đoàn 312.',
    ],
    policiesAndGoals: [
      'Huy động cao nhất sức mạnh "tất cả cho tiền tuyến, tất cả để chiến thắng" (hơn 26 vạn dân công, hàng vạn tấn lương thực, vũ khí).',
    ],
    significance:
      'Làm phá sản hoàn toàn Kế hoạch Nava, giáng đòn quyết định vào ý chí xâm lược của thực dân Pháp, tạo lợi thế áp đảo trên bàn đàm phán Giơnevơ.',
    examTips:
      '5 điểm hay thi: Kế hoạch Nava (1953); 5 nơi phân tán địch (Điện Biên Phủ, Xênô, Luông Phabang & Mường Sài, Plâyku); đổi phương châm sang "ĐÁNH CHẮC, TIẾN CHẮC"; 56 ngày đêm; lá cờ Quyết chiến quyết thắng trao cho Đại đoàn 312.',
    keywords: ['Điện Biên Phủ', '7/5/1954', 'Kế hoạch Nava', 'đánh chắc tiến chắc', '56 ngày đêm', 'Đại đoàn 312', 'Đờ Catxtơri'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 61–64); NH 614 câu (Q297, Q300, Q321, Q336–339, Q356); 270 câu (Q151).',
    quizMatchPatterns: [
      'Điện Biên Phủ(?! trên không)|Kế hoạch Nava|đánh chắc,? tiến chắc|56 ngày đêm|Đại đoàn 312|Đờ Catxtơri|phân tán.*5 nơi',
    ],
  },
  {
    id: '1954-07-gionevo-hntw6',
    eraId: 'era-2',
    category: 'policy',
    year: 1954,
    dateDisplay: '7/1954 – 5/1955',
    title: 'Hiệp định Giơnevơ (21/7/1954) & Hội nghị Trung ương 6 khóa II',
    subtitle: 'Kết thúc 9 năm kháng chiến chống Pháp; xác định đế quốc Mỹ là kẻ thù trực tiếp',
    location: 'Giơnevơ (Thụy Sĩ) & Việt Bắc',
    leaders: ['Phạm Văn Đồng (Trưởng đoàn đàm phán)', 'Hồ Chí Minh', 'BCH TW khóa II'],
    context:
      'Ngay sau khi Điện Biên Phủ thất thủ, Hội nghị Giơnevơ về Đông Dương khai mạc (8/5/1954) theo thỏa thuận của Hội nghị Ngoại trưởng 4 nước Liên Xô, Mỹ, Anh, Pháp.',
    keyDecisions: [
      'HNTW 6 khóa II (15–17/7/1954): Xác định ĐẾ QUỐC MỸ đang trở thành kẻ thù chính và trực tiếp của nhân dân Đông Dương; chuyển hướng đấu tranh mới.',
      'Ngày 21/7/1954 (sau 75 ngày đàm phán): Ký Hiệp định Giơnevơ — các nước cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ Việt Nam; lấy vĩ tuyến 17 làm giới tuyến quân sự tạm thời; hiệp thương tổng tuyển cử thống nhất sau 2 năm (7/1956). Mỹ không ký.',
      'Ngày 10/10/1954 tiếp quản Thủ đô Hà Nội; ngày 16/5/1955 toán lính Pháp cuối cùng rút khỏi đảo Cát Bà (Hải Phòng), miền Bắc hoàn toàn giải phóng.',
    ],
    policiesAndGoals: [
      'Ngày 22/7/1954, Chủ tịch Hồ Chí Minh ra lời kêu gọi khẳng định: "Trung Nam Bắc đều là bờ cõi của ta, nước ta nhất định sẽ thống nhất".',
    ],
    significance:
      'Văn bản pháp lý quốc tế ghi nhận quyền dân tộc cơ bản của nhân dân Đông Dương, chấm dứt ách thống trị gần 1 thế kỷ của thực dân Pháp và giải phóng hoàn toàn miền Bắc.',
    examTips:
      '4 nước triệu tập HN Giơnevơ: Liên Xô, Mỹ, Anh, Pháp; Trưởng đoàn VN: Phạm Văn Đồng; vĩ tuyến 17 chỉ là giới tuyến quân sự tạm thời (KHÔNG phải ranh giới quốc gia); HNTW 6 (7/1954) nêu kẻ thù chính mới là Mỹ.',
    keywords: ['Giơnevơ', '21/7/1954', 'vĩ tuyến 17', 'Phạm Văn Đồng', '10/10/1954', '16/5/1955', 'HNTW 6 khóa II'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 63–65); NH 614 câu (Q325, Q353, Q373–374, Q406); 270 câu (Q160); LMS (#46).',
    quizMatchPatterns: [
      'Giơ-?ne-?vơ|21/7/1954|vĩ tuyến 17|Phạm Văn Đồng|10/10/1954|Cát Bà|Hải Phòng.*1955',
    ],
  },
  {
    id: '1956-1959-de-cuong-mien-nam',
    eraId: 'era-2',
    category: 'policy',
    year: 1956,
    dateDisplay: '8/1956 – 1959',
    title: 'Đề cương cách mạng miền Nam (1956) & Kế hoạch 3 năm miền Bắc',
    subtitle: 'Miền Bắc cải tạo XHCN (1958–1960); miền Nam đấu tranh chính trị chống "tố cộng, diệt cộng"',
    location: 'Miền Bắc & Miền Nam',
    leaders: ['Lê Duẩn', 'Ban Chấp hành Trung ương khóa II'],
    context:
      'Mỹ đưa Ngô Đình Diệm lên làm Thủ tướng (7/7/1954), phá hoại tổng tuyển cử 1956, thi hành quốc sách "tố cộng, diệt cộng" và Luật 10/59 (6/5/1959) đặt miền Nam trong tình trạng chiến tranh, kéo máy chém khắp nông thôn.',
    keyDecisions: [
      'Tháng 8/1956: Đồng chí Lê Duẩn soạn thảo "Đề cương cách mạng miền Nam", chỉ rõ con đường giải phóng miền Nam là con đường cách mạng, không thể chỉ trông chờ tổng tuyển cử hòa bình.',
      'Ở miền Bắc: HNTW 13 (12/1957) tổng kết khôi phục kinh tế; HNTW 14 (11/1958) thông qua Kế hoạch 3 năm (1958–1960) cải tạo XHCN; HNTW 16 (4/1959) chủ trương hợp tác hóa nông nghiệp theo 3 nguyên tắc (tự nguyện, cùng có lợi, quản lý dân chủ).',
    ],
    policiesAndGoals: [
      'Miền Nam giai đoạn 1954–1958 chủ yếu đấu tranh chính trị đòi thi hành Hiệp định Giơnevơ và hiệp thương tổng tuyển cử, kết hợp giữ gìn lực lượng cách mạng.',
    ],
    significance:
      'Miền Bắc bước đầu cải tạo XHCN tạo hậu phương ổn định; "Đề cương cách mạng miền Nam" đặt cơ sở lý luận trực tiếp dẫn tới Nghị quyết Trung ương 15.',
    examTips:
      'Tác giả "Đề cương cách mạng miền Nam" (8/1956): LÊ DUẨN; Luật 10/59 (6/5/1959) dùng tòa án quân sự đặc biệt và máy chém; hình thức đấu tranh chủ yếu 1954–1958 ở miền Nam là đấu tranh chính trị.',
    keywords: ['Đề cương cách mạng miền Nam', 'Lê Duẩn', 'Kế hoạch 3 năm', '1958-1960', 'Luật 10/59', 'tố cộng diệt cộng', 'Ngô Đình Diệm'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 65–66); NH 614 câu (Q402, Q411–412, Q414); 270 câu (Q159, Q161–168); LMS (#53).',
    quizMatchPatterns: [
      'Đề cương cách mạng miền Nam|Luật 10/59|tố cộng|Kế hoạch 3 năm|1958-1960|Ngô Đình Diệm|Hội nghị Trung ương 1[346]',
    ],
  },
  {
    id: '1959-01-hntw15',
    eraId: 'era-2',
    category: 'conference',
    year: 1959,
    dateDisplay: '1/1959',
    title: 'Hội nghị Trung ương 15 khóa II & Mở Đường 559, Đường 759',
    subtitle: 'Quyết định chuyển sang bạo lực cách mạng, mở đường cho cao trào Đồng Khởi',
    location: 'Hà Nội',
    leaders: ['Hồ Chí Minh (chủ trì)', 'Lê Duẩn', 'BCH TW khóa II'],
    context:
      'Chính sách khủng bố trắng và Luật 10/59 của Mỹ – Diệm đẩy nhân dân miền Nam đến chỗ không thể chỉ đấu tranh chính trị hòa bình được nữa.',
    keyDecisions: [
      'Tháng 1/1959: HNTW 15 khóa II ban hành Nghị quyết lịch sử về cách mạng miền Nam — khẳng định con đường cơ bản là khởi nghĩa giành chính quyền về tay nhân dân bằng BẠO LỰC CÁCH MẠNG, kết hợp đấu tranh chính trị với đấu tranh vũ trang.',
      'Ngày 19/5/1959: Thành lập Đoàn 559 mở tuyến vận tải chiến lược trên bộ Trường Sơn (Đường Hồ Chí Minh).',
      'Ngày 23/10/1959: Mở tuyến vận tải quân sự trên biển (Đường 759 — "Đoàn tàu không số").',
    ],
    policiesAndGoals: [
      'Kiên quyết đánh đổ chính quyền độc tài phát xít Ngô Đình Diệm, thành lập chính quyền liên hiệp dân tộc dân chủ ở miền Nam.',
      'Bảo đảm chi viện kịp thời sức người, vũ khí từ hậu phương miền Bắc vào tiền tuyến miền Nam.',
    ],
    significance:
      'Đáp ứng đúng khát vọng cháy bỏng của đồng bào miền Nam, tạo bước chuyển ngoặt đưa cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công.',
    examTips:
      'Mốc thuộc lòng: HNTW 15 (1/1959) MỞ ĐƯỜNG CHO ĐỒNG KHỞI; 19/5/1959 = Đường Trường Sơn (559); 23/10/1959 = Đường Hồ Chí Minh trên biển (759).',
    keywords: ['HNTW 15', 'Nghị quyết 15', '1/1959', 'bạo lực cách mạng', 'Đường 559', 'Đường 759', 'Đường Hồ Chí Minh'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 66–67); NH 614 câu (Q375, Q377, Q409); 270 câu (Q176); LMS (#55, #60).',
    quizMatchPatterns: [
      'Trung ương (?:lần thứ )?15|Nghị quyết 15|Đường 559|Đường 759|19/5/1959|Tàu không số|Trường Sơn',
    ],
  },
  {
    id: '1960-01-dong-khoi',
    eraId: 'era-2',
    category: 'event',
    year: 1960,
    dateDisplay: '17/1 – 20/12/1960',
    title: 'Phong trào Đồng Khởi (1960) & Thành lập Mặt trận DTGP miền Nam VN',
    subtitle: 'Đánh bại "Chiến tranh đơn phương", chuyển cách mạng miền Nam sang thế tiến công',
    location: 'Mỏ Cày (Bến Tre) → Toàn miền Nam → Tân Lập (Tây Ninh)',
    leaders: ['Nguyễn Thị Định', 'Nguyễn Hữu Thọ'],
    context:
      'Ánh sáng Nghị quyết Trung ương 15 thổi bùng ngọn lửa nổi dậy khắp các tỉnh đồng bằng sông Cửu Long, miền Đông Nam Bộ, Tây Nguyên và Khu V (bắt đầu từ cuộc nổi dậy ở Bác Ái, Trà Bồng 1959).',
    keyDecisions: [
      'Ngày 17/1/1960: Phong trào Đồng Khởi bùng nổ mạnh mẽ đầu tiên ở 3 xã Định Thủy, Phước Hiệp, Bình Khánh (huyện Mỏ Cày, tỉnh Bến Tre) dưới sự chỉ đạo của đồng chí Nguyễn Thị Định ("Đội quân tóc dài"), nhanh chóng lan ra toàn miền Nam.',
      'Ngày 20/12/1960: Thành lập Mặt trận Dân tộc giải phóng miền Nam Việt Nam tại Tân Lập (Châu Thành, Tây Ninh), Chủ tịch đầu tiên là luật sư Nguyễn Hữu Thọ.',
    ],
    policiesAndGoals: [
      'Phá từng mảng lớn bộ máy kìm kẹp của địch ở nông thôn, giành quyền làm chủ và chia ruộng đất cho nông dân.',
      'Quy tụ mọi lực lượng yêu nước miền Nam trong Mặt trận DTGP miền Nam để đánh Mỹ – Diệm.',
    ],
    significance:
      'Làm phá sản chiến lược "Chiến tranh đơn phương" (1954–1960) của Mỹ – Diệm, CHUYỂN CÁCH MẠNG MIỀN NAM TỪ THẾ GIỮ GÌN LỰC LƯỢNG SANG THẾ TIẾN CÔNG.',
    examTips:
      'Đề thi cực chuẩn: Đồng Khởi nổ ra tiêu biểu ở Mỏ Cày (Bến Tre) ngày 17/1/1960; đánh bại "Chiến tranh đơn phương"; 20/12/1960 lập MTDTGP miền Nam VN (Chủ tịch Nguyễn Hữu Thọ).',
    keywords: ['Đồng Khởi', 'Mỏ Cày', 'Bến Tre', '17/1/1960', 'Chiến tranh đơn phương', 'MTDTGP miền Nam', 'Nguyễn Hữu Thọ'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 67–68); NH 614 câu (Q378, Q381, Q387, Q389, Q400, Q408); 270 câu (Q167).',
    quizMatchPatterns: [
      'Đồng Khởi|Mỏ Cày|Bến Tre|Chiến tranh đơn phương|Mặt trận Dân tộc giải phóng miền Nam|20/12/1960|Nguyễn Hữu Thọ',
    ],
  },
  {
    id: '1960-09-dh3',
    eraId: 'era-2',
    category: 'congress',
    year: 1960,
    dateDisplay: '5–10/9/1960',
    title: 'Đại hội đại biểu toàn quốc lần thứ III của Đảng',
    subtitle: 'Xây dựng CNXH ở miền Bắc & đấu tranh hòa bình thống nhất nước nhà (Lê Duẩn: Bí thư thứ nhất)',
    location: 'Thủ đô Hà Nội',
    leaders: ['Hồ Chí Minh (Chủ tịch Đảng)', 'Lê Duẩn (Bí thư thứ nhất)'],
    context:
      'Miền Bắc đã hoàn thành cải tạo XHCN và chuẩn bị bước vào Kế hoạch 5 năm lần I; miền Nam vừa giành thắng lợi to lớn từ phong trào Đồng Khởi, đòi hỏi hoàn chỉnh đường lối chiến lược chung cho cả nước.',
    keyDecisions: [
      'Thông qua đường lối tiến hành ĐỒNG THỜI 2 chiến lược cách mạng ở hai miền: Cách mạng XHCN ở miền Bắc và Cách mạng DTDCND ở miền Nam, nhằm mục tiêu chung là giải phóng miền Nam, thống nhất đất nước.',
      'Phân công vai trò: Miền Bắc giữ vai trò QUYẾT ĐỊNH NHẤT đối với toàn bộ sự nghiệp cách mạng cả nước; Miền Nam giữ vai trò QUYẾT ĐỊNH TRỰC TIẾP đối với sự nghiệp giải phóng miền Nam.',
      'Thông qua Kế hoạch 5 năm lần thứ nhất (1961–1965) ở miền Bắc; đường lối CNH: Ưu tiên phát triển công nghiệp nặng một cách hợp lý, ĐỒNG THỜI ra sức phát triển nông nghiệp và công nghiệp nhẹ.',
      'Bầu đồng chí Lê Duẩn làm Bí thư thứ nhất Ban Chấp hành Trung ương Đảng.',
    ],
    policiesAndGoals: [
      'Phát động các phong trào thi đua ở miền Bắc: Đại Phong (nông nghiệp), Duyên Hải (công nghiệp), Thành Công (TTCN), Bắc Lý (giáo dục), "Ba nhất" (quân đội), "Mỗi người làm việc bằng hai...".',
      'Hình thành đường lối xây dựng nền văn hóa XHCN trên cả nước.',
    ],
    significance:
      'Hoàn chỉnh đường lối chiến lược chung của Đảng trong kháng chiến chống Mỹ cứu nước — nét độc đáo sáng tạo nhất trong lịch sử cách mạng Việt Nam.',
    examTips:
      'Chú ý cặp câu hay bẫy: Miền Bắc = QUYẾT ĐỊNH NHẤT; Miền Nam = QUYẾT ĐỊNH TRỰC TIẾP. Đường lối CNH ĐH III dùng từ "ĐỒNG THỜI" phát triển nông nghiệp & CN nhẹ (ĐH IV dùng từ "TRÊN CƠ SỞ").',
    keywords: ['Đại hội III', '9/1960', 'Lê Duẩn', 'quyết định nhất', 'quyết định trực tiếp', 'Kế hoạch 5 năm lần thứ nhất', '1961-1965'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 68–70); NH 614 câu (Q462, Q506); LMS (#49).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?III(?![IVX])|quyết định nhất|quyết định trực tiếp|Kế hoạch 5 năm lần thứ nhất|1961-1965|5-10/9/1960',
    ],
  },
  {
    id: '1961-1965-chien-tranh-dac-biet',
    eraId: 'era-2',
    category: 'event',
    year: 1961,
    dateDisplay: '1961 – 1965',
    title: 'Đánh bại chiến lược "Chiến tranh đặc biệt" của Mỹ',
    subtitle: 'Chiến thắng Ấp Bắc (1963), Bình Giã – An Lão – Ba Gia – Đồng Xoài (1964–1965)',
    location: 'Miền Nam Việt Nam (Mỹ Tho, Bà Rịa, Bình Định, Quảng Ngãi, Bình Phước)',
    leaders: ['Bộ Chính trị', 'Trung ương Cục miền Nam (Nguyễn Văn Linh)'],
    context:
      'Thất bại trong "Chiến tranh đơn phương", Tổng thống Mỹ Kennedy chuyển sang "Chiến tranh đặc biệt" (1961–1965) theo công thức: Cố vấn/vũ khí Mỹ + quân đội Sài Gòn, âm mưu "dùng người Việt đánh người Việt", thực hiện Kế hoạch Xtalây–Taylo (bình định trong 18 tháng) với "xương sống" là Ấp chiến lược và chiến thuật "trực thăng vận", "thiết xa vận".',
    keyDecisions: [
      'HN Bộ Chính trị (1/1961 & 2/1962): Giữ vững thế chiến lược tiến công, kết hợp 3 vùng chiến lược (đô thị, đồng bằng, miền núi) và 3 mũi giáp công (quân sự, chính trị, binh vận).',
      'Ngày 15/2/1961: Thống nhất lực lượng vũ trang thành Quân giải phóng miền Nam VN; tháng 10/1961 lập Trung ương Cục miền Nam (Bí thư đầu tiên: Nguyễn Văn Linh).',
      'Ngày 2/1/1963: Chiến thắng ẤP BẮC (Mỹ Tho) chứng minh khả năng đánh thắng "trực thăng vận, thiết xa vận", dấy lên phong trào "Thi đua Ấp Bắc, giết giặc lập công".',
      'Đông–Xuân 1964–1965: Chiến thắng BÌNH GIÃ (Bà Rịa), AN LÃO (Bình Định), Ba Gia, Đồng Xoài → Làm phá sản hoàn toàn "Chiến tranh đặc biệt".',
    ],
    policiesAndGoals: [
      'Kết hợp phá Ấp chiến lược ở nông thôn với đấu tranh chính trị của học sinh, sinh viên, Phật giáo ở đô thị (khiến Sài Gòn thay đổi chính quyền/đảo chính 10 lần từ 11/1963–6/1965).',
    ],
    significance:
      'Buộc chính quyền Sài Gòn khủng hoảng trầm trọng (lật đổ Diệm–Nhu 11/1963) và làm thất bại hoàn toàn chiến lược "Chiến tranh đặc biệt" của đế quốc Mỹ.',
    examTips:
      'Cặp câu đồng đề trong NH614: Đông–Xuân 1964–1965 đánh bại hoàn toàn CTĐB gồm cả BÌNH GIÃ (Q401) và AN LÃO (Q404). Xương sống CTĐB là "Ấp chiến lược"; trận mở đầu đánh bại trực thăng/thiết xa vận là ẤP BẮC (1963).',
    keywords: ['Chiến tranh đặc biệt', 'Ấp chiến lược', 'Ấp Bắc', 'Bình Giã', 'An Lão', '3 mũi giáp công', 'Trung ương Cục'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 70–72); NH 614 câu (Q376, Q380, Q383, Q386, Q390, Q398, Q401, Q404–405, Q407, Q416, Q418, Q422); 270 câu (Q177–180); LMS (#50–51).',
    quizMatchPatterns: [
      'Chiến tranh đặc biệt|Ấp chiến lược|Ấp Bắc|Bình Giã|An Lão|trực thăng vận|thiết xa vận|Xtalây|Trung ương Cục miền Nam|mũi giáp công',
    ],
  },
  {
    id: '1965-hntw11-12',
    eraId: 'era-2',
    category: 'conference',
    year: 1965,
    dateDisplay: '3/1965 & 12/1965',
    title: 'Hội nghị Trung ương 11 & 12 khóa III (Chống Mỹ toàn quốc)',
    subtitle: 'Phát động kháng chiến chống Mỹ trên phạm vi cả nước; chuyển kinh tế miền Bắc sang thời chiến',
    location: 'Hà Nội',
    leaders: ['Hồ Chí Minh', 'Lê Duẩn', 'BCH TW khóa III'],
    context:
      'Sau khi dựng sự kiện Vịnh Bắc Bộ (5/8/1964), đầu năm 1965 Mỹ leo thang ném bom phá hoại miền Bắc lần 1 (1965–1968) và ồ ạt đổ quân viễn chinh Mỹ + chư hầu vào miền Nam thực hiện "Chiến tranh cục bộ".',
    keyDecisions: [
      'HNTW 11 (3/1965) & HNTW 12 (12/1965) khóa III: Phát động cuộc kháng chiến chống Mỹ, cứu nước trên phạm vi CẢ NƯỚC; khẳng định dù Mỹ đưa thêm quân và vũ khí hiện đại ta vẫn quyết tâm đánh Mỹ và thắng Mỹ.',
      'Chuyển hướng kinh tế và tổ chức miền Bắc từ thời bình sang THỜI CHIẾN: vừa chiến đấu chống chiến tranh phá hoại, vừa sản xuất chi viện tiền tuyến lớn miền Nam ("Thóc không thiếu một cân, quân không thiếu một người").',
    ],
    policiesAndGoals: [
      'Dấy lên các phong trào rộng khắp ở miền Bắc: "Ba sẵn sàng" (thanh niên), "Ba đảm đang" (phụ nữ), "Tay cày tay súng", "Tay búa tay súng".',
      'Ngày 17/7/1966: Chủ tịch Hồ Chí Minh ra Lời kêu gọi bất hủ: "Không có gì quý hơn độc lập, tự do".',
    ],
    significance:
      'Kịp thời xác định quyết tâm chiến lược đánh Mỹ và thắng Mỹ, chuyển hóa toàn diện miền Bắc thành hậu phương lớn bất khả chiến bại.',
    examTips:
      'Nhớ rõ: HNTW 11 (3/1965) & HNTW 12 (12/1965) chuyển miền Bắc sang thời chiến và phát động KCCM cả nước; 17/7/1966 = "Không có gì quý hơn độc lập, tự do".',
    keywords: ['HNTW 11', 'HNTW 12', '1965', 'Vịnh Bắc Bộ', 'kinh tế thời chiến', 'Ba sẵn sàng', 'Ba đảm đang', 'Không có gì quý hơn độc lập tự do'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 72–74); NH 614 câu (Q433, Q444); 270 câu (Q181); LMS (#65).',
    quizMatchPatterns: [
      'Hội nghị Trung ương.*(?:11|12)|(?:11|12).*khóa III|Vịnh Bắc Bộ|Không có gì quý hơn độc lập|Ba sẵn sàng|Ba đảm đang|thời chiến',
    ],
  },
  {
    id: '1965-1968-chien-tranh-cuc-bo',
    eraId: 'era-2',
    category: 'event',
    year: 1965,
    dateDisplay: '1965 – 1968',
    title: 'Đánh bại "Chiến tranh cục bộ" & Tổng tiến công Tết Mậu Thân 1968',
    subtitle: 'Núi Thành, Vạn Tường (1965), bẻ gãy 2 mùa khô & Tết Mậu Thân buộc Mỹ đàm phán Paris',
    location: 'Quảng Nam, Quảng Ngãi, Đông Nam Bộ & Toàn đô thị miền Nam',
    leaders: ['Bộ Chính trị', 'Trung ương Cục miền Nam', 'Võ Nguyên Giáp'],
    context:
      'Mỹ đưa quân chiến đấu viễn chinh (đỉnh điểm >50 vạn quân Mỹ + đồng minh) trực tiếp giữ vai trò lực lượng nòng cốt trong "Chiến tranh cục bộ" (1965–1968) kết hợp ném bom phá hoại miền Bắc.',
    keyDecisions: [
      'Trận đọ sức đầu tiên thắng Mỹ: Núi Thành (5/1965, Quảng Nam); chiến thắng VẠN TƯỜNG (18/8/1965, Quảng Ngãi) mở đầu cao trào "Tìm Mỹ mà đánh, lùng ngụy mà diệt".',
      'Bẻ gãy 2 cuộc phản công chiến lược mùa khô 1965–1966 và 1966–1967 (đánh bại 895 cuộc hành quân lớn như Junction City).',
      'HN Bộ Chính trị (12/1967) & HNTW 14 (1/1968): Mở Tổng tiến công và nổi dậy TẾT MẬU THÂN (đêm 30 rạng 31/1/1968) đánh thẳng vào 4/6 thành phố và các cơ quan đầu não địch ở Sài Gòn.',
    ],
    policiesAndGoals: [
      'Miền Bắc bắn rơi hơn 3.200 máy bay, buộc Tổng thống Mỹ L. Johnson phải tuyên bố chấm dứt ném bom miền Bắc không điều kiện (1/11/1968).',
    ],
    significance:
      'Làm phá sản chiến lược "Chiến tranh cục bộ", buộc Mỹ phải "phi Mỹ hóa" chiến tranh và ngồi vào bàn ĐÀM PHÁN PARIS (13/5/1968).',
    examTips:
      'Trận Vạn Tường (8/1965) mở đầu cao trào "Tìm Mỹ mà đánh..."; Tết Mậu Thân (1968) đánh bại "Chiến tranh cục bộ", buộc Mỹ ngồi đàm phán Paris (chính thức từ 13/5/1968 — lưu ý 1 câu NH614 Q440 ghi nhầm 12/1968).',
    keywords: ['Chiến tranh cục bộ', 'Núi Thành', 'Vạn Tường', 'Tết Mậu Thân 1968', 'phi Mỹ hóa', 'đàm phán Paris'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 73–76); NH 614 câu (Q417, Q419–421, Q427, Q432, Q437, Q449, Q460, Q477); 270 câu (Q182, Q268); LMS (#61).',
    quizMatchPatterns: [
      'Chiến tranh cục bộ|Núi Thành|Vạn Tường|Mậu Thân|phi Mỹ hóa|hai mùa khô|13/5/1968',
    ],
  },
  {
    id: '1969-1972-viet-nam-hoa',
    eraId: 'era-2',
    category: 'event',
    year: 1969,
    dateDisplay: '1969 – 12/1972',
    title: 'Đánh bại "Việt Nam hóa chiến tranh" & "Điện Biên Phủ trên không"',
    subtitle: 'Lam Sơn 719 (1971), Tiến công 1972 & 12 ngày đêm đánh thắng B52 (12/1972)',
    location: 'Miền Nam, Đường 9 – Nam Lào, Quảng Trị & Hà Nội – Hải Phòng',
    leaders: ['Lê Duẩn', 'Võ Nguyên Giáp', 'Phạm Văn Đồng'],
    context:
      'Thơ chúc Tết 1969 của Bác nêu quyết tâm "Đánh cho Mỹ cút, đánh cho ngụy nhào". Tháng 6/1969 lập Chính phủ CM lâm thời CHMN VN. Ngày 2/9/1969 Chủ tịch Hồ Chí Minh qua đời, để lại Di chúc thiêng liêng. Tổng thống R. Nixon chuyển sang "Việt Nam hóa chiến tranh" và mở rộng "Đông Dương hóa chiến tranh" (đảo chính Campuchia 3/1970).',
    keyDecisions: [
      'HNTW 18 (1/1970) & HN BCT (6/1970): Lấy NÔNG THÔN làm hướng tiến công chính để phá âm mưu "bình định" của Mỹ – ngụy.',
      'Năm 1971: Phối hợp Lào đập tan cuộc hành quân Lam Sơn 719 (Đường 9 – Nam Lào) và phối hợp Campuchia đánh bại Toàn thắng 1-1971.',
      'Xuân–Hè 1972: Mở Cuộc tiến công chiến lược 1972 (hướng chủ yếu nhất là Quảng Trị) → Buộc Mỹ "Mỹ hóa" trở lại cuộc chiến tranh.',
      'Chống Chiến tranh phá hoại miền Bắc lần 2 (4/1972–1/1973), đỉnh cao là 12 ngày đêm "Điện Biên Phủ trên không" (18–29/12/1972) bắn rơi 81 máy bay (34 B52) trên bầu trời Hà Nội – Hải Phòng.',
    ],
    policiesAndGoals: [
      'Biến đau thương thành hành động cách mạng thực hiện Di chúc của Bác, giữ vững tuyến chi viện và tạo thế áp đảo buộc Mỹ ký Hiệp định Paris.',
    ],
    significance:
      'Đập tan ý đồ dùng không quân chiến lược B52 khuất phục nhân dân ta, làm sụp đổ xương sống "Việt Nam hóa chiến tranh".',
    examTips:
      'HNTW 18 (1970) lấy NÔNG THÔN làm hướng tiến công chính; Tiến công 1972 hướng chính QUẢNG TRỊ buộc Mỹ "Mỹ hóa trở lại"; lưu ý NH614 Q388 chọn 17–29/12/1972 cho 12 ngày đêm Điện Biên Phủ trên không (sử liệu là 18–29/12/1972).',
    keywords: ['Việt Nam hóa chiến tranh', 'Đông Dương hóa', 'Lam Sơn 719', 'Tiến công 1972', 'Quảng Trị', 'Điện Biên Phủ trên không', 'B52'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 76–79); NH 614 câu (Q388, Q424, Q428, Q430, Q435, Q438–445, Q470, Q473); 270 câu (Q183–187, Q267, Q269–270); LMS (#62–63).',
    quizMatchPatterns: [
      'Việt Nam hóa|Đông Dương hóa|Lam Sơn 719|Điện Biên Phủ trên không|B-?52|Quảng Trị.*1972|Mỹ hóa trở lại|Ních-?xơn|Chính phủ cách mạng lâm thời',
    ],
  },
  {
    id: '1973-01-paris-hntw21',
    eraId: 'era-2',
    category: 'policy',
    year: 1973,
    dateDisplay: '27/1/1973 – 7/1973',
    title: 'Hiệp định Paris (27/1/1973) & Hội nghị Trung ương 21 khóa III',
    subtitle: 'Căn bản hoàn thành "Đánh cho Mỹ cút"; khẳng định con đường bạo lực cách mạng',
    location: 'Paris (Pháp) & Hà Nội',
    leaders: ['Lê Đức Thọ', 'Nguyễn Thị Bình', 'Nguyễn Duy Trinh', 'Lê Duẩn'],
    context:
      'Sau gần 4 năm 9 tháng đàm phán (5/1968–1/1973) và thất bại thảm hại trong 12 ngày đêm B52 tại Hà Nội – Hải Phòng, Mỹ buộc phải ký kết văn bản hòa bình.',
    keyDecisions: [
      'Ngày 27/1/1973: Ký kết Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam. Mỹ phải tôn trọng độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ Việt Nam và rút hết quân viễn chinh cùng quân đồng minh.',
      'Ngay sau Hiệp định, Mỹ – chính quyền Sài Gòn phá hoại hiệp định, lấn chiếm vùng giải phóng ("tràn ngập lãnh thổ").',
      'Tháng 7/1973: HNTW 21 khóa III phê phán tư tưởng hữu khuynh ở một số nơi, khẳng định con đường cách mạng miền Nam vẫn là CON ĐƯỜNG BẠO LỰC CÁCH MẠNG, kiên quyết giáng trả địch.',
    ],
    policiesAndGoals: [
      'Khác với Hiệp định Giơnevơ (1954), Hiệp định Paris KHÔNG có điều khoản tập kết chuyển quân hai miền — quân Giải phóng giữ nguyên vị trí ở miền Nam.',
    ],
    significance:
      'Điều khoản Mỹ rút hết quân viễn chinh giúp ta căn bản hoàn thành mục tiêu "Đánh cho Mỹ cút", làm thay đổi hẳn so sánh lực lượng có lợi cho cách mạng để tiến tới "Đánh cho ngụy nhào".',
    examTips:
      'Điều khoản quyết định nhất của Hiệp định Paris 27/1/1973: MỸ RÚT HẾT QUÂN; điểm khác Giơnevơ: không phải tập kết chuyển quân; HNTW 21 (7/1973) khẳng định tiếp tục CON ĐƯỜNG BẠO LỰC CÁCH MẠNG.',
    keywords: ['Hiệp định Paris', '27/1/1973', 'Đánh cho Mỹ cút', 'HNTW 21', '7/1973', 'bạo lực cách mạng', 'tập kết'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 78–79); NH 614 câu (Q394, Q436, Q442, Q469, Q480); 270 câu (Q188, Q193); LMS (#58).',
    quizMatchPatterns: [
      'Hiệp định Pa-?ris?|27/1/1973|Đánh cho Mỹ cút|Hội nghị Trung ương.*21|tập kết',
    ],
  },
  {
    id: '1974-1975-hn-bo-chinh-tri',
    eraId: 'era-2',
    category: 'conference',
    year: 1974,
    dateDisplay: '9/1974 – 1/1975',
    title: 'Hội nghị Bộ Chính trị (cuối 1974–đầu 1975) & Chiến thắng Phước Long',
    subtitle: 'Hạ quyết tâm giải phóng miền Nam trong 2 năm 1975–1976 hoặc ngay trong năm 1975',
    location: 'Hà Nội & Phước Long (Đông Nam Bộ)',
    leaders: ['Lê Duẩn', 'Bộ Chính trị TW Đảng'],
    context:
      'Thế và lực của cách mạng miền Nam vượt trội sau khi quân Mỹ rút đi; ở Mỹ, Tổng thống Nixon từ chức sau vụ Watergate, khả năng Mỹ can thiệp trở lại bằng quân sự rất thấp.',
    keyDecisions: [
      'Hội nghị Bộ Chính trị đợt 1 (30/9–8/10/1974) và đợt 2 (18/12/1974–8/1/1975): Đề ra kế hoạch chiến lược giải phóng hoàn toàn miền Nam trong 2 năm 1975–1976, đồng thời dự kiến: "Nếu thời cơ đến vào đầu hoặc cuối năm 1975 thì lập tức giải phóng miền Nam trong năm 1975".',
      'Chiến thắng Đường 14 – Phước Long (12/12/1974 – 6/1/1975): Giải phóng hoàn toàn tỉnh đầu tiên ở miền Nam; Mỹ chỉ phản ứng yếu ớt bằng ngoại giao, chứng minh quân Sài Gòn suy yếu và Mỹ không quay lại được.',
    ],
    policiesAndGoals: [
      'Chọn Tây Nguyên (mục tiêu then chốt Buôn Ma Thuột) làm hướng mở màn cho cuộc Tổng tiến công chiến lược.',
    ],
    significance:
      'Trận trinh sát chiến lược Phước Long củng cố vững chắc quyết tâm giải phóng hoàn toàn miền Nam ngay trong năm 1975.',
    examTips:
      'Phước Long (6/1/1975) là trận "trinh sát chiến lược" củng cố quyết tâm giải phóng miền Nam; kế hoạch ban đầu của BCT là 2 năm 1975–1976 (nếu thời cơ đến thì ngay trong 1975).',
    keywords: ['Hội nghị Bộ Chính trị 1974', '1975-1976', 'Phước Long', '6/1/1975', 'trinh sát chiến lược'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 79–80); NH 614 câu (Q456, Q461, Q478); LMS (#64).',
    quizMatchPatterns: [
      'Phước Long|6/1/1975|1975\\s*-\\s*1976|Bộ Chính trị.*(?:cuối năm 1974|1974.*1975)',
    ],
  },
  {
    id: '1975-04-dai-thang-xuan-75',
    eraId: 'era-2',
    category: 'event',
    year: 1975,
    dateDisplay: '4/3 – 2/5/1975',
    title: 'Tổng tiến công mùa Xuân 1975 & Chiến dịch Hồ Chí Minh (30/4/1975)',
    subtitle: 'Tây Nguyên (Buôn Ma Thuột) → Huế–Đà Nẵng → 11h30 ngày 30/4/1975 Giải phóng miền Nam',
    location: 'Tây Nguyên → Huế, Đà Nẵng → Sài Gòn – Gia Định → ĐBSCL',
    leaders: ['Bộ Chính trị', 'Võ Nguyên Giáp', 'Văn Tiến Dũng', 'Lê Đức Thọ'],
    context:
      'Với sự chuẩn bị thần tốc về tuyến đường Hồ Chí Minh và các binh đoàn chủ lực cơ động, quân dân ta mở cuộc Tổng tiến công và nổi dậy đồng loạt trên toàn chiến trường miền Nam.',
    keyDecisions: [
      'Đòn 1 — Chiến dịch Tây Nguyên (4–24/3/1975): Đánh trận then chốt Buôn Ma Thuột (10/3/1975 — nơi địch sơ hở, bố phòng mỏng), đập tan toàn bộ tuyến phòng thủ Tây Nguyên. Ngày 18/3/1975, Bộ Chính trị quyết định giải phóng miền Nam ngay trong năm 1975.',
      'Đòn 2 — Chiến dịch Huế – Đà Nẵng: Giải phóng cố đô Huế (26/3) và căn cứ quân sự liên hợp Đà Nẵng (29/3/1975).',
      'Đòn 3 — Chiến dịch Hồ Chí Minh (26–30/4/1975): Phương châm "Thần tốc, táo bạo, bất ngờ, chắc thắng", tiến công hợp đồng binh chủng trên địa bàn ĐÔ THỊ; lúc 11h30 ngày 30/4/1975, cờ cách mạng tung bay trên nóc Dinh Độc Lập, Tổng thống Dương Văn Minh đầu hàng vô điều kiện.',
      'Ngày 2/5/1975: Giải phóng các địa phương cuối cùng ở ĐBSCL (tỉnh cuối cùng: Châu Đốc) và các đảo, quần đảo.',
    ],
    policiesAndGoals: [
      'Bảo toàn nguyên vẹn thành phố Sài Gòn – Gia Định trong đòn tiến công quyết định cuối cùng.',
    ],
    significance:
      'Kết thúc vẻ vang 21 năm kháng chiến chống Mỹ cứu nước (và 30 năm chiến tranh giải phóng dân tộc 1945–1975), hoàn thành trọn vẹn cách mạng dân tộc dân chủ nhân dân, mở ra kỷ nguyên độc lập, thống nhất, cả nước đi lên CNXH.',
    examTips:
      'Trận mở màn then chốt 1975: Buôn Ma Thuột (10/3/1975); địa bàn chủ yếu Chiến dịch HCM là ĐÔ THỊ; 11h30 ngày 30/4/1975; tỉnh giải phóng cuối cùng (2/5/1975): CHÂU ĐỐC; nguyên nhân thắng lợi quyết định nhất: sự lãnh đạo của Đảng + hậu phương miền Bắc.',
    keywords: ['Xuân 1975', 'Buôn Ma Thuột', '10/3/1975', 'Huế Đà Nẵng', 'Chiến dịch Hồ Chí Minh', '30/4/1975', 'Châu Đốc'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 80–82); NH 614 câu (Q451–452, Q457, Q459, Q465, Q472, Q474–475, Q479, Q481); 270 câu (Q190–198); LMS (#57, #59).',
    quizMatchPatterns: [
      'Buôn Ma Thuột|Chiến dịch Hồ Chí Minh|30/4/1975|Thần tốc,\\s*táo bạo|Châu Đốc|Huế\\s*-\\s*Đà Nẵng|18/3/1975|chủ nghĩa anh hùng cách mạng',
    ],
  },

  // ================= ERA 3: CHƯƠNG 3 (1975 - NAY) (22 milestones) =================
  {
    id: '1975-1976-thong-nhat-nha-nuoc',
    eraId: 'era-3',
    category: 'conference',
    year: 1975,
    dateDisplay: '8/1975 – 7/1976',
    title: 'HNTW 24 (1975) & Hoàn thành thống nhất đất nước về mặt nhà nước',
    subtitle: 'Tổng tuyển cử chung 25/4/1976 & Quốc hội khóa VI đặt tên nước CHXHCN Việt Nam',
    location: 'Sài Gòn – Hà Nội',
    leaders: ['Trường Chinh', 'Phạm Hùng', 'Tôn Đức Thắng', 'Phạm Văn Đồng'],
    context:
      'Sau ngày 30/4/1975, đất nước thống nhất về lãnh thổ nhưng hai miền vẫn tồn tại hai hình thức tổ chức nhà nước khác nhau; nhiệm vụ cấp bách hàng đầu là thống nhất đất nước về mặt nhà nước.',
    keyDecisions: [
      'HNTW 24 khóa III (8/1975, một số tài liệu ghi 9/1975): Đề ra chủ trương hoàn thành thống nhất đất nước về mặt nhà nước càng sớm càng tốt; miền Nam đồng thời cải tạo XHCN và xây dựng CNXH.',
      '15–21/11/1975: Hội nghị Hiệp thương chính trị thống nhất Tổ quốc giữa đoàn đại biểu Bắc – Nam họp tại Sài Gòn (Trường Chinh & Phạm Hùng trưởng đoàn).',
      '25/4/1976: Tổng tuyển cử bầu Quốc hội chung cả nước (>23 triệu cử tri, bầu 492 đại biểu Quốc hội khóa VI).',
      '24/6–3/7/1976 (Kỳ họp 1 Quốc hội khóa VI, ngày 2/7/1976): Đặt tên nước Cộng hòa xã hội chủ nghĩa Việt Nam, Thủ đô Hà Nội, Quốc kỳ cờ đỏ sao vàng, Quốc ca "Tiến quân ca" (Văn Cao), đổi tên Sài Gòn – Gia Định thành Thành phố Hồ Chí Minh.',
    ],
    policiesAndGoals: [
      'Đầu 1977: Thống nhất các tổ chức mặt trận thành Mặt trận Tổ quốc Việt Nam; 20/9/1977 gia nhập Liên Hợp Quốc (thành viên thứ 149); 1978 gia nhập khối SEV; 18/12/1980 thông qua Hiến pháp 1980.',
    ],
    significance:
      'Tạo cơ sở pháp lý thống nhất để phát huy sức mạnh tổng hợp của cả dân tộc trong công cuộc xây dựng và bảo vệ Tổ quốc XHCN.',
    examTips:
      'Chuỗi mốc liền mạch: HNTW 24 (8/1975) → Hiệp thương chính trị tại Sài Gòn (11/1975) → Tổng tuyển cử chung (25/4/1976) → Đổi tên nước CHXHCN VN & TP.HCM (2/7/1976).',
    keywords: ['HNTW 24', 'Hiệp thương chính trị', '25/4/1976', 'Tổng tuyển cử', 'Quốc hội khóa VI', 'CHXHCN Việt Nam', 'Tiến quân ca'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 83–84); NH 614 câu (Q397, Q522, Q524–525, Q527, Q573–576); 270 câu (Q200–205); LMS (#66).',
    quizMatchPatterns: [
      'Hội nghị Trung ương.*24|Hiệp thương chính trị|25/4/1976|Quốc hội khóa VI|Cộng hòa xã hội chủ nghĩa Việt Nam|thống nhất.*mặt nhà nước|Tiến quân ca',
    ],
  },
  {
    id: '1976-12-dh4',
    eraId: 'era-3',
    category: 'congress',
    year: 1976,
    dateDisplay: '14–20/12/1976',
    title: 'Đại hội đại biểu toàn quốc lần thứ IV của Đảng',
    subtitle: 'Đổi tên thành Đảng Cộng sản Việt Nam; đường lối quá độ lên CNXH trên cả nước',
    location: 'Thủ đô Hà Nội',
    leaders: ['Lê Duẩn (Tổng Bí thư)'],
    context:
      'Đại hội đầu tiên sau khi hoàn thành giải phóng miền Nam, thống nhất đất nước, với 1.008 đại biểu thay mặt hơn 1,5 triệu đảng viên.',
    keyDecisions: [
      'Quyết định đổi tên Đảng Lao động Việt Nam thành ĐẢNG CỘNG SẢN VIỆT NAM.',
      'Tổng kết kháng chiến chống Mỹ ("biểu tượng sáng ngời về sự toàn thắng của chủ nghĩa anh hùng cách mạng và trí tuệ con người") và nêu 3 đặc điểm lớn của cách mạng Việt Nam (nổi bật nhất: từ sản xuất nhỏ tiến thẳng lên CNXH bỏ qua giai đoạn phát triển TBCN).',
      'Xác định đường lối chung: Nắm vững chuyên chính vô sản, phát huy quyền làm chủ tập thể của nhân dân, tiến hành đồng thời 3 cuộc cách mạng (QHSX, KH-KT [là then chốt], tư tưởng–văn hóa).',
      'Thông qua Kế hoạch 5 năm lần II (1976–1980) với 2 mục tiêu cơ bản, cấp bách (đảm bảo đời sống nhân dân và tích lũy; đẩy mạnh CM tư tưởng văn hóa).',
    ],
    policiesAndGoals: [
      'Đường lối CNH: Ưu tiên phát triển CÔNG NGHIỆP NẶNG một cách hợp lý TRÊN CƠ SỞ phát triển nông nghiệp và công nghiệp nhẹ.',
      'Hạn chế: Chủ quan, nóng vội, duy ý chí, đề ra chỉ tiêu quá cao, kéo dài cơ chế bao cấp.',
    ],
    significance:
      '"Đại hội toàn thắng" vạch ra đường lối đưa cả nước đi lên CNXH, đồng thời là xuất phát điểm giúp Đảng nhận ra hạn chế của mô hình kế hoạch hóa tập trung sau này.',
    examTips:
      'ĐH IV (12/1976): Đổi tên ĐCSVN; 3 cuộc CM (KH-KT là then chốt); ưu tiên CN nặng TRÊN CƠ SỞ phát triển NN & CN nhẹ; KH 1976–1980 có 2 mục tiêu cơ bản, cấp bách (câu LMS #67–68).',
    keywords: ['Đại hội IV', '12/1976', 'Đảng Cộng sản Việt Nam', 'chuyên chính vô sản', '3 cuộc cách mạng', 'Kế hoạch 1976-1980', 'Lê Duẩn'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 84–87); NH 614 câu (Q499–505, Q531); 270 câu (Q198–199); LMS (#67–68).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?IV(?![IVX])|12/1976|3 cuộc cách mạng|làm chủ tập thể|chuyên chính vô sản|Đại hội toàn thắng',
    ],
  },
  {
    id: '1977-1979-bao-ve-bien-gioi',
    eraId: 'era-3',
    category: 'event',
    year: 1977,
    dateDisplay: '1977 – 3/1979',
    title: 'Gia nhập Liên Hợp Quốc (1977) & Chiến đấu bảo vệ biên giới Tây Nam, phía Bắc',
    subtitle: 'Giúp nhân dân Campuchia thoát diệt chủng Pol Pot (1/1979) & bảo vệ 6 tỉnh biên giới phía Bắc',
    location: 'New York (LHQ) & Biên giới Tây Nam, Biên giới phía Bắc Việt Nam',
    leaders: ['Ban Chấp hành Trung ương Đảng khóa IV', 'Quân đội Nhân dân Việt Nam'],
    context:
      'Từ 30/4/1977, tập đoàn Khmer Đỏ (Pol Pot – Ieng Sary) liên tiếp xâm phạm biên giới Tây Nam (thảm sát Ba Chúc 4/1978 giết 3.157 người dân). Ngày 17/2/1979, Trung Quốc huy động 60 vạn quân tấn công toàn tuyến biên giới phía Bắc từ Lai Châu đến Quảng Ninh.',
    keyDecisions: [
      'Ngày 20/9/1977: Việt Nam chính thức trở thành thành viên thứ 149 của Liên Hợp Quốc (năm 1978 gia nhập khối SEV).',
      '22/12/1978 – 7/1/1979: Quân dân ta phản công và cùng lực lượng yêu nước Campuchia giải phóng thủ đô Phnom Penh (7/1/1979), đánh đổ chế độ diệt chủng Khmer Đỏ; ký Hiệp ước hòa bình, hữu nghị VN–Campuchia (18/2/1979).',
      '17/2 – 18/3/1979: Quân và dân 6 tỉnh biên giới phía Bắc chiến đấu kiên cường ngăn chặn cuộc tiến công, buộc quân Trung Quốc tuyên bố rút quân (5/3/1979) và rút hết (18/3/1979).',
    ],
    policiesAndGoals: [
      'Thực hiện song song hai nhiệm vụ chiến lược: Xây dựng CNXH và bảo vệ vững chắc Tổ quốc XHCN.',
    ],
    significance:
      'Bảo vệ toàn vẹn chủ quyền lãnh thổ thiêng liêng của Tổ quốc và làm tròn nghĩa vụ quốc tế cao cả cứu nhân dân Campuchia khỏi thảm họa diệt chủng.',
    examTips:
      'Mốc thi: Gia nhập Liên Hợp Quốc = 20/9/1977 (thành viên thứ 149); gia nhập SEV = 1978; giúp Campuchia thoát diệt chủng Pol Pot = 7/1/1979.',
    keywords: ['Liên Hợp Quốc', '20/9/1977', 'SEV', 'biên giới Tây Nam', 'Pol Pot', '7/1/1979', 'biên giới phía Bắc', '17/2/1979'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 88–90); NH 614 câu (Q492–493, Q572); 270 câu (Q208).',
    quizMatchPatterns: [
      'Liên Hợp Quốc|thành viên thứ 149|khối SEV|biên giới Tây Nam|biên giới phía Bắc|Pol\\s*Pot|Khmer Đỏ|Campuchia.*1979',
    ],
  },
  {
    id: '1979-08-hntw6-ct100',
    eraId: 'era-3',
    category: 'conference',
    year: 1979,
    dateDisplay: '8/1979 – 1/1981',
    title: 'Bước đột phá đầu tiên về kinh tế: HNTW 6 khóa IV & Chỉ thị 100',
    subtitle: '"Sản xuất bung ra" (1979) & Khoán sản phẩm trong nông nghiệp (1/1981)',
    location: 'Hà Nội',
    leaders: ['Ban Chấp hành Trung ương khóa IV', 'Ban Bí thư (Chỉ thị 100)'],
    context:
      'Cuối thập niên 1970, nền kinh tế lâm vào khủng hoảng trầm trọng do cơ chế kế hoạch hóa tập trung bao cấp, cấm chợ ngăn sông khiến sản xuất đình đốn và lạm phát tăng cao.',
    keyDecisions: [
      'HNTW 6 khóa IV (8/1979) — BƯỚC ĐỘT PHÁ ĐẦU TIÊN: Chủ trương khắc phục khuyết điểm trong quản lý kinh tế và cải tạo XHCN, xóa bỏ các trạm kiểm soát trói buộc để cho "sản xuất bung ra".',
      'Tháng 1/1981: Ban Bí thư ban hành Chỉ thị 100-CT/TW về cải tiến công tác khoán, mở rộng "khoán sản phẩm đến nhóm và người lao động" trong hợp tác xã nông nghiệp.',
      'Tháng 1/1981: Hội đồng Chính phủ ban hành Quyết định 25-CP (quyền chủ động sản xuất kinh doanh của xí nghiệp quốc doanh) và Quyết định 26-CP (mở rộng trả lương khoán, lương sản phẩm).',
    ],
    policiesAndGoals: [
      'Khơi dậy lợi ích thiết thực của người nông dân và người lao động, khắc phục tình trạng "cha chung không ai khóc".',
    ],
    significance:
      'Đánh dấu bước đột phá tư duy đầu tiên thoát khỏi mô hình bao cấp cứng nhắc, giúp sản lượng lương thực giai đoạn 1981–1985 tăng mạnh.',
    examTips:
      'Đừng nhầm Khoán 100 và Khoán 10! CHỈ THỊ 100 (1/1981) là khoán đến nhóm & người lao động (Ban Bí thư); KHOÁN 10 (NQ 10, 4/1988) mới giao ruộng lâu dài đến HỘ GIA ĐÌNH (Bộ Chính trị). HNTW 6 (8/1979) = Bước đột phá 1 ("sản xuất bung ra").',
    keywords: ['HNTW 6 khóa IV', '8/1979', 'sản xuất bung ra', 'Chỉ thị 100', 'Khoán 100', '25-CP', '26-CP', 'bước đột phá đầu tiên'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 87, 93); NH 614 câu (Q535, Q537, Q539).',
    quizMatchPatterns: [
      'Chỉ thị 100|Khoán 100|sản xuất bung ra|25-CP|26-CP|Trung ương 6.*1979|8/1979',
    ],
  },
  {
    id: '1982-03-dh5',
    eraId: 'era-3',
    category: 'congress',
    year: 1982,
    dateDisplay: '27–31/3/1982',
    title: 'Đại hội đại biểu toàn quốc lần thứ V của Đảng',
    subtitle: 'Xác định chặng đường đầu tiên của thời kỳ quá độ & coi nông nghiệp là mặt trận hàng đầu',
    location: 'Thủ đô Hà Nội',
    leaders: ['Lê Duẩn (TBT)', 'Trường Chinh (bầu TBT ngày 14/7/1986)'],
    context:
      'Kế hoạch 5 năm 1976–1980 không đạt nhiều chỉ tiêu lớn; đất nước đứng trước khủng hoảng kinh tế – xã hội và yêu cầu vừa xây dựng vừa bảo vệ Tổ quốc.',
    keyDecisions: [
      'Bổ sung nhận thức lý luận quan trọng: Nước ta đang ở CHẶNG ĐƯỜNG ĐẦU TIÊN của thời kỳ quá độ lên CNXH — xác định gồm thời kỳ 5 năm 1981–1985 và kéo dài đến những năm 1990.',
      'Khẳng định 2 nhiệm vụ chiến lược: Xây dựng thành công CNXH và bảo vệ vững chắc Tổ quốc Việt Nam XHCN.',
      'Điều chỉnh lớn về CNH: Coi NÔNG NGHIỆP LÀ MẶT TRẬN HÀNG ĐẦU, đưa nông nghiệp một bước lên sản xuất lớn XHCN, ra sức phát triển công nghiệp hàng tiêu dùng và hàng xuất khẩu.',
      'Thừa nhận miền Nam còn 5 thành phần kinh tế trong một thời gian nhất định.',
    ],
    policiesAndGoals: [
      'Tập trung giải quyết vững chắc nhu cầu ăn, mặc, ổn định đời sống nhân dân trước khi dồn sức cho công nghiệp nặng.',
      'Ngày 14/7/1986, sau khi Tổng Bí thư Lê Duẩn từ trần (10/7/1986), Hội nghị đặc biệt BCH TW bầu đồng chí Trường Chinh giữ chức Tổng Bí thư.',
    ],
    significance:
      'Bước điều chỉnh chiến lược quan trọng từ ưu tiên công nghiệp nặng sang coi trọng nông nghiệp – hàng tiêu dùng, đặt nền tảng cho 3 chương trình kinh tế lớn tại Đại hội VI.',
    examTips:
      'Câu tủ rất hay thi: Chặng đường đầu tiên theo ĐH V là "thời kỳ 5 năm 1981–1985 và KÉO DÀI ĐẾN NHỮNG NĂM 1990" (LMS #69); coi NÔNG NGHIỆP là mặt trận hàng đầu; miền Nam có 5 thành phần kinh tế.',
    keywords: ['Đại hội V', '3/1982', 'chặng đường đầu tiên', '1981-1985', 'nông nghiệp mặt trận hàng đầu', '5 thành phần kinh tế'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 90–93); NH 614 câu (Q540–542); LMS (#69).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?(?:V(?![IVX])|5\\b)|3/1982|chặng đường đầu tiên|mặt trận hàng đầu|1981-1985',
    ],
  },
  {
    id: '1985-1986-hntw8-bct',
    eraId: 'era-3',
    category: 'conference',
    year: 1985,
    dateDisplay: '6/1985 – 8/1986',
    title: 'Bước đột phá thứ 2 & 3: HNTW 8 khóa V & Kết luận Bộ Chính trị (8/1986)',
    subtitle: 'Dứt khoát xóa bỏ cơ chế bao cấp (Giá–Lương–Tiền) & thừa nhận kinh tế nhiều thành phần',
    location: 'Hà Nội',
    leaders: ['Lê Duẩn', 'Trường Chinh', 'Ban Chấp hành Trung ương khóa V'],
    context:
      'Sau bước đột phá đầu năm 1979, thực tiễn đòi hỏi phải giải quyết dứt điểm cơ chế quan liêu bao cấp hai giá và chuẩn bị dự thảo văn kiện đổi mới cho Đại hội VI.',
    keyDecisions: [
      'HNTW 8 khóa V (6/1985) — BƯỚC ĐỘT PHÁ THỨ HAI: Chủ trương dứt khoát XÓA BỎ CƠ CHẾ TẬP TRUNG QUAN LIÊU BAO CẤP, lấy GIÁ – LƯƠNG – TIỀN làm khâu đột phá để chuyển sang hạch toán kinh doanh XHCN (do khâu tổ chức đổi tiền 9/1985 vội vàng dẫn tới lạm phát phi mã 1986–1988).',
      'Hội nghị Bộ Chính trị khóa V (8/1986) — BƯỚC ĐỘT PHÁ THỨ BA: Thông qua "Kết luận đối với một số vấn đề thuộc về quan điểm kinh tế" (do TBT Trường Chinh chỉ đạo): đổi mới cơ cấu sản xuất (tập trung 3 chương trình kinh tế), thừa nhận NỀN KINH TẾ CÓ CƠ CẤU NHIỀU THÀNH PHẦN, đổi mới cơ chế quản lý kinh tế.',
    ],
    policiesAndGoals: [
      'Thừa nhận sản xuất hàng hóa và quy luật giá trị trong nền kinh tế quá độ lên CNXH.',
    ],
    significance:
      '3 bước đột phá (HNTW 6 khóa IV, HNTW 8 khóa V, HN BCT 8/1986) hợp thành cơ sở lý luận – thực tiễn quyết định cho sự ra đời đường lối Đổi mới toàn diện ở Đại hội VI.',
    examTips:
      '3 bước đột phá trước Đổi mới: (1) HNTW 6 khóa IV (8/1979) = sản xuất bung ra; (2) HNTW 8 khóa V (6/1985) = Giá–Lương–Tiền xóa bao cấp; (3) HN BCT (8/1986) = cơ cấu nhiều thành phần kinh tế.',
    keywords: ['HNTW 8 khóa V', '6/1985', 'giá lương tiền', 'HN Bộ Chính trị 8/1986', 'kinh tế nhiều thành phần', 'xóa bao cấp'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 93–95); NH 614 câu (Q543); 270 câu (Q211, Q213).',
    quizMatchPatterns: [
      'giá\\s*-\\s*lương\\s*-\\s*tiền|Hội nghị Trung ương 8.*1985|6/1985|Bộ Chính trị.*8/1986|bước đột phá thứ',
    ],
  },
  {
    id: '1986-12-dh6',
    eraId: 'era-3',
    category: 'congress',
    year: 1986,
    dateDisplay: '15–18/12/1986',
    title: 'Đại hội đại biểu toàn quốc lần thứ VI — Khởi xướng công cuộc Đổi mới',
    subtitle: '"Nhìn thẳng vào sự thật"; 4 bài học ("Lấy dân làm gốc") & 3 chương trình kinh tế lớn',
    location: 'Thủ đô Hà Nội',
    leaders: ['Nguyễn Văn Linh (Tổng Bí thư)'],
    context:
      'Đất nước trải qua khủng hoảng KT-XH sâu sắc (lạm phát 1986 tới 774,7%, lương thực thiếu thốn), tác động từ cuộc Cách mạng khoa học – kỹ thuật hiện đại và sự trì trệ, khủng hoảng của Liên Xô – Đông Âu.',
    keyDecisions: [
      'Khởi xướng đường lối ĐỔI MỚI TOÀN DIỆN đất nước (trọng tâm hàng đầu là ĐỔI MỚI KINH TẾ; không đổi mục tiêu CNXH mà đổi mới cách thức, biện pháp thực hiện).',
      'Nêu 4 bài học lớn với tinh thần "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật" — Bài học 1: Trong toàn bộ hoạt động, Đảng phải quán triệt tư tưởng "LẤY DÂN LÀM GỐC" (cùng phương châm "Dân biết, dân làm, dân bàn, dân kiểm tra").',
      'Đề ra 3 CHƯƠNG TRÌNH KINH TẾ LỚN (kế hoạch 1986–1990): Lương thực – thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu; xóa bỏ bao cấp, phát triển kinh tế hàng hóa nhiều thành phần.',
      'Bầu đồng chí Nguyễn Văn Linh giữ chức Tổng Bí thư.',
    ],
    policiesAndGoals: [
      'Chính sách xã hội phải đặt ngang tầm và kết hợp hài hòa với phát triển kinh tế.',
      'Đối ngoại: Tăng cường hữu nghị và hợp tác toàn diện với Liên Xô và các nước XHCN, đồng thời bình thường hóa quan hệ với Trung Quốc và mở rộng hợp tác quốc tế.',
    ],
    significance:
      'Bước ngoặt lịch sử vĩ đại chấm dứt tư duy giáo điều bao cấp, đưa Việt Nam bước vào thời kỳ Đổi mới toàn diện.',
    examTips:
      'Câu hỏi tần suất cực cao: ĐH VI (12/1986) khởi xướng Đổi mới; TBT Nguyễn Văn Linh; bài học số 1 = "Lấy dân làm gốc"; 3 chương trình kinh tế lớn = Lương thực thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu; lưu ý cặp nguyên nhân khách quan trong NH614 (Cách mạng KH-KT & khủng hoảng Liên Xô/Đông Âu).',
    keywords: ['Đại hội VI', '12/1986', 'Đổi mới', 'Nguyễn Văn Linh', 'Lấy dân làm gốc', '3 chương trình kinh tế lớn', 'nhìn thẳng vào sự thật'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 95–98); NH 614 câu (Q516–517, Q530, Q534, Q610); 270 câu (Q214–220); LMS (#70).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?VI(?![IVX])|12/1986|Nguyễn Văn Linh|3 chương trình kinh tế|Lấy dân làm gốc|nhìn thẳng vào sự thật|công cuộc đổi mới',
    ],
  },
  {
    id: '1988-1989-khoan10-hntw6',
    eraId: 'era-3',
    category: 'policy',
    year: 1988,
    dateDisplay: '4/1988 – 3/1989',
    title: 'Nghị quyết 10 ("Khoán 10", 4/1988) & Hội nghị TW 6 khóa VI (3/1989)',
    subtitle: 'Trao quyền tự chủ cho hộ nông dân; lần đầu dùng khái niệm "Hệ thống chính trị"',
    location: 'Hà Nội',
    leaders: ['Nguyễn Văn Linh', 'Bộ Chính trị & BCH TW khóa VI'],
    context:
      'Những năm đầu sau ĐH VI (1987–1988), nạn đói cục bộ vẫn xảy ra ở một số tỉnh và lạm phát còn cao; ở Đông Âu – Liên Xô khủng hoảng chính trị leo thang đòi đa nguyên, đa đảng.',
    keyDecisions: [
      'HNTW 2 khóa VI (4/1987): Thực hiện "4 giảm" (bội chi, phát hành tiền, giá cả, khó khăn đời sống), xóa trạm kiểm soát hàng hóa, chuyển sang cơ chế một giá; ban hành Luật Đầu tư nước ngoài (hiệu lực 1/1/1988).',
      'Ngày 5/4/1988: Bộ Chính trị ban hành Nghị quyết 10-NQ/TW ("KHOÁN 10"): Thừa nhận HỘ GIA ĐÌNH nông dân là đơn vị kinh tế tự chủ, giao đất ổn định 15 năm, nông dân hưởng ≥40% sản lượng khoán và tự do mua bán sản phẩm dư → Từ nước thiếu ăn chuyển thành xuất khẩu gạo đứng thứ 3 thế giới (1989).',
      'HNTW 6 khóa VI (3/1989): LẦN ĐẦU TIÊN dùng khái niệm "HỆ THỐNG CHÍNH TRỊ" (thay "hệ thống chuyên chính vô sản") và đề ra 6 nguyên tắc chỉ đạo công cuộc Đổi mới.',
      'HNTW 8 khóa VI (3/1990): Phân tích khủng hoảng Liên Xô & Đông Âu, kiên quyết bác bỏ đa nguyên, đa đảng đối lập.',
    ],
    policiesAndGoals: [
      'Giữ vững ổn định chính trị để đổi mới kinh tế thành công; cuối năm 1988 cơ bản xóa bỏ chế độ tem phiếu.',
    ],
    significance:
      '"Khoán 10" giải phóng triệt để sức sản xuất nông nghiệp, cứu nền kinh tế khỏi nạn đói và siêu lạm phát; HNTW 6 khóa VI mở đầu đổi mới tư duy về hệ thống chính trị.',
    examTips:
      'Khoán 10 = NQ 10-NQ/TW (4/1988), công nhận HỘ GIA ĐÌNH tự chủ, giao đất 15 năm. HNTW 6 khóa VI (3/1989 — lưu ý tài liệu PTIT tr.99 in nhầm "khóa III") lần đầu dùng khái niệm "HỆ THỐNG CHÍNH TRỊ".',
    keywords: ['Nghị quyết 10', 'Khoán 10', '4/1988', 'hộ gia đình tự chủ', 'HNTW 6 khóa VI', 'hệ thống chính trị', '6 nguyên tắc'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 98–100); NH 614 câu (Q491, Q495); 270 câu (Q221, Q225).',
    quizMatchPatterns: [
      'Nghị quyết 10|Khoán 10|hệ thống chính trị|3/1989|HNTW 6.*khóa VI|Luật Đầu tư nước ngoài|đa nguyên',
    ],
  },
  {
    id: '1991-06-dh7',
    eraId: 'era-3',
    category: 'congress',
    year: 1991,
    dateDisplay: '24–27/6/1991',
    title: 'Đại hội VII & Cương lĩnh xây dựng đất nước năm 1991',
    subtitle: 'Lần đầu khẳng định Tư tưởng Hồ Chí Minh là nền tảng tư tưởng; Cương lĩnh 6 đặc trưng – 7 phương hướng',
    location: 'Thủ đô Hà Nội',
    leaders: ['Đỗ Mười (Tổng Bí thư)'],
    context:
      'Họp giữa lúc chế độ XHCN ở Đông Âu sụp đổ và Liên Xô đứng bên bờ tan rã; ở trong nước Đổi mới đạt kết quả bước đầu đáng khích lệ nhưng vẫn còn khủng hoảng và bị bao vây cấm vận.',
    keyDecisions: [
      'Thông qua "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội" (Cương lĩnh 1991 — bản Cương lĩnh thứ 4 của Đảng): gồm 5 bài học kinh nghiệm, 6 ĐẶC TRƯNG mô hình CNXH (lần đầu nêu "nền văn hóa tiên tiến, đậm đà bản sắc dân tộc") và 7 PHƯƠNG HƯỚNG LỚN.',
      'LẦN ĐẦU TIÊN khẳng định Đảng lấy CHỦ NGHĨA MÁC – LÊNIN VÀ TƯ TƯỞNG HỒ CHÍ MINH làm nền tảng tư tưởng, kim chỉ nam cho hành động.',
      'Thông qua Chiến lược ổn định và phát triển KT-XH đến năm 2000 (mục tiêu GDP năm 2000 gấp đôi 1990), coi con người là mục tiêu và động lực cao nhất; coi "Giáo dục là quốc sách hàng đầu".',
      'Đối ngoại: Nêu phương châm "Việt Nam muốn là bạn với tất cả các nước trong cộng đồng thế giới, phấn đấu vì hòa bình, độc lập và phát triển". Bầu đồng chí Đỗ Mười làm Tổng Bí thư.',
    ],
    policiesAndGoals: [
      'Chủ đề Đại hội: "Trí tuệ – Đổi mới, Dân chủ – Kỷ cương – Đoàn kết".',
    ],
    significance:
      'Kiên định mục tiêu độc lập dân tộc gắn liền với CNXH giữa cơn bão sụp đổ của mô hình XHCN Đông Âu – Liên Xô.',
    examTips:
      '4 câu hỏi kinh điển ĐH VII (1991): (1) Lần đầu bổ sung TƯ TƯỞNG HỒ CHÍ MINH; (2) Cương lĩnh 1991 = 6 ĐẶC TRƯNG, 7 PHƯƠNG HƯỚNG; (3) Lần đầu nêu đặc trưng "văn hóa tiên tiến, đậm đà bản sắc dân tộc"; (4) Đối ngoại = "MUỐN LÀ BẠN".',
    keywords: ['Đại hội VII', '6/1991', 'Đỗ Mười', 'Cương lĩnh 1991', 'Tư tưởng Hồ Chí Minh', '6 đặc trưng', '7 phương hướng', 'muốn là bạn'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 100–105); NH 614 câu (Q553, Q558, Q612); 270 câu (Q226); LMS (#71–73).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?VII(?![IVX])|Cương lĩnh.*1991|6/1991|Đỗ Mười|6 đặc trưng|7 phương hướng|muốn là bạn|văn hóa tiên tiến.*đậm đà|Tư tưởng Hồ Chí Minh.*nền tảng',
    ],
  },
  {
    id: '1994-01-hn-giua-nhiem-ky',
    eraId: 'era-3',
    category: 'conference',
    year: 1994,
    dateDisplay: '1/1994',
    title: 'Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII',
    subtitle: 'Nhận diện "4 nguy cơ" thách thức và khẳng định xây dựng Nhà nước pháp quyền Việt Nam',
    location: 'Hà Nội',
    leaders: ['Đỗ Mười', 'Ban Chấp hành Trung ương khóa VII'],
    context:
      'Sau gần nửa nhiệm kỳ khóa VII (1991–1994), Liên Xô đã tan rã hoàn toàn (12/1991), tình hình quốc tế biến động phức tạp trong khi nước ta bắt đầu bước ra khỏi suy thoái.',
    keyDecisions: [
      'Lần đầu tiên trong lịch sử Đảng tổ chức Hội nghị đại biểu toàn quốc giữa nhiệm kỳ.',
      'Chỉ rõ 4 NGUY CƠ lớn mà cách mạng Việt Nam phải đối mặt: (1) Nguy cơ tụt hậu xa hơn về kinh tế; (2) Nguy cơ chệch hướng XHCN; (3) Nguy cơ tham nhũng và tệ quan liêu; (4) Nguy cơ "diễn biến hòa bình" của các thế lực thù địch.',
      'Lần đầu tiên dùng và khẳng định nhiệm vụ xây dựng NHÀ NƯỚC PHÁP QUYỀN VIỆT NAM của nhân dân, do nhân dân, vì nhân dân (tiếp nối ở HNTW 8 khóa VII tháng 1/1995: Nhà nước quản lý xã hội bằng pháp luật).',
    ],
    policiesAndGoals: [
      'HNTW 3 khóa VII (6/1992) trước đó lần đầu đề ra chủ trương "tự đổi mới, tự chỉnh đốn Đảng" và đa phương hóa, đa dạng hóa đối ngoại.',
    ],
    significance:
      'Cảnh báo kịp thời những nguy cơ sống còn của chế độ (vẫn còn nguyên giá trị tới ĐH XIII) và định hình tư duy về Nhà nước pháp quyền.',
    examTips:
      'Nhớ rõ: HN giữa nhiệm kỳ khóa VII (1/1994) chỉ ra 4 NGUY CƠ lớn (tụt hậu kinh tế, chệch hướng, tham nhũng quan liêu, diễn biến hòa bình) và nêu xây dựng Nhà nước pháp quyền VN.',
    keywords: ['Hội nghị giữa nhiệm kỳ', '1/1994', '4 nguy cơ', 'Nhà nước pháp quyền', 'HNTW 3 khóa VII', 'HNTW 8 khóa VII'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 105–107); 270 câu (Q227, Q239).',
    quizMatchPatterns: [
      'giữa nhiệm kỳ|4 nguy cơ|bốn nguy cơ|Nhà nước pháp quyền|tụt hậu.*chệch hướng|quản lý.*bằng pháp luật',
    ],
  },
  {
    id: '1995-1998-hoi-nhap',
    eraId: 'era-3',
    category: 'event',
    year: 1995,
    dateDisplay: '7/1995 – 1998',
    title: 'Bước ngoặt hội nhập: Bình thường hóa Việt–Mỹ, gia nhập ASEAN & APEC',
    subtitle: 'Phá vỡ hoàn toàn thế bao vây cấm vận, mở rộng hợp tác đa phương khu vực',
    location: 'Hà Nội, Washington D.C., Brunei, Malaysia',
    leaders: ['Đỗ Mười', 'Võ Văn Kiệt', 'Nguyễn Mạnh Cầm'],
    context:
      'Sau khi bình thường hóa quan hệ với Trung Quốc (11/1991), phê chuẩn Công ước Luật Biển UNCLOS 1982 (28/7/1994) và Mỹ bỏ cấm vận (2/1994), vị thế đối ngoại Việt Nam bước vào giai đoạn bứt phá.',
    keyDecisions: [
      'Ngày 11/7/1995: Tuyên bố bình thường hóa và thiết lập quan hệ ngoại giao đầy đủ giữa Việt Nam và Hoa Kỳ.',
      'Ngày 28/7/1995: Việt Nam chính thức trở thành thành viên thứ 7 của Hiệp hội các quốc gia Đông Nam Á (ASEAN); năm 1996 bắt đầu thực hiện cam kết khu vực mậu dịch tự do AFTA.',
      'Năm 1998: Chính thức gia nhập Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương (APEC).',
      'Ngày 30/12/1999: Ký Hiệp ước biên giới trên đất liền Việt Nam – Trung Quốc.',
    ],
    policiesAndGoals: [
      'Thực hiện nhất quán đường lối đối ngoại độc lập, tự chủ, rộng mở, đa phương hóa, đa dạng hóa các quan hệ quốc tế.',
    ],
    significance:
      'Chấm dứt hoàn toàn thời kỳ bị bao vây cô lập, tạo môi trường hòa bình ổn định và thu hút vốn FDI, thương mại cho thời kỳ đẩy mạnh CNH–HĐH.',
    examTips:
      '2 mốc tháng 7/1995 hay hỏi: Bình thường hóa với Mỹ (11/7/1995) & Gia nhập ASEAN (28/7/1995); cam kết AFTA (1996); gia nhập APEC (1998).',
    keywords: ['bình thường hóa Mỹ', '11/7/1995', 'ASEAN', '28/7/1995', 'AFTA', 'APEC 1998', 'biên giới Việt Trung'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 107–108, 115); NH 614 câu (Q580, Q584, Q589, Q591); 270 câu (Q222, Q245); LMS (#77–78).',
    quizMatchPatterns: [
      'ASEAN|AFTA|APEC|bình thường hóa.*(?:Mỹ|Hoa Kỳ)|1995.*(?:Mỹ|Hoa Kỳ)|biên giới trên đất liền',
    ],
  },
  {
    id: '1996-06-dh8',
    eraId: 'era-3',
    category: 'congress',
    year: 1996,
    dateDisplay: '28/6–1/7/1996',
    title: 'Đại hội VIII — Đẩy mạnh Công nghiệp hóa, Hiện đại hóa đất nước',
    subtitle: 'Tuyên bố nước ta đã ra khỏi khủng hoảng kinh tế – xã hội; tổng kết 10 năm Đổi mới',
    location: 'Thủ đô Hà Nội',
    leaders: ['Đỗ Mười (TBT)', 'Lê Khả Phiêu (bầu TBT 12/1997)'],
    context:
      'Sau 10 năm Đổi mới (1986–1996), lạm phát bị kiềm chế, GDP tăng bình quân 8,2%/năm (1991–1995), hoàn thành vượt mức các mục tiêu kế hoạch 5 năm.',
    keyDecisions: [
      'Nhận định lịch sử: "Nước ta đã ra khỏi khủng hoảng kinh tế – xã hội, nhưng một số mặt còn chưa vững chắc", nhiệm vụ đề ra cho chặng đường đầu thời kỳ quá độ đã cơ bản hoàn thành → chuyển sang thời kỳ ĐẨY MẠNH CÔNG NGHIỆP HÓA, HIỆN ĐẠI HÓA ĐẤT NƯỚC.',
      'Tổng kết 10 năm Đổi mới qua 6 bài học chủ yếu.',
      'Xác định 6 quan điểm CNH–HĐH: giữ vững độc lập tự chủ; CNH gắn với HĐH; kinh tế nhà nước giữ vai trò CHỦ ĐẠO; lấy NGUỒN LỰC CON NGƯỜI làm yếu tố cơ bản cho phát triển nhanh và bền vững; KH-CN là động lực.',
      'Tháng 12/1997 (HNTW 4 khóa VIII): Bầu đồng chí Lê Khả Phiêu giữ chức Tổng Bí thư.',
    ],
    policiesAndGoals: [
      'Mục tiêu phấn đấu đến năm 2020 đưa nước ta cơ bản trở thành một nước công nghiệp.',
      'Giai đoạn 1996–2000: 3 mặt hàng xuất khẩu chủ lực là gạo, cà phê, thủy sản.',
    ],
    significance:
      'Đánh dấu bước chuyển giai đoạn lịch sử từ thoát khủng hoảng sang thời kỳ công nghiệp hóa, hiện đại hóa.',
    examTips:
      'ĐH VIII (1996): Chuyển sang thời kỳ ĐẨY MẠNH CNH, HĐH; nhận định "đã ra khỏi khủng hoảng KT-XH"; yếu tố cơ bản phát triển nhanh và bền vững = NGUỒN LỰC CON NGƯỜI; mặt hàng XK 1996–2000 = gạo, cà phê, thủy sản.',
    keywords: ['Đại hội VIII', '6/1996', 'ra khỏi khủng hoảng', 'đẩy mạnh CNH HĐH', 'Lê Khả Phiêu', '10 năm Đổi mới', 'nguồn lực con người'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 108–111); NH 614 câu (Q570); 270 câu (Q228–229).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?VIII(?![IVX])|6/1996|ra khỏi khủng hoảng|10 năm Đổi mới|Lê Khả Phiêu|gạo,\\s*cà phê,\\s*thủy sản',
    ],
  },
  {
    id: '1996-1998-hntw2-5-khoa8',
    eraId: 'era-3',
    category: 'conference',
    year: 1996,
    dateDisplay: '12/1996 – 7/1998',
    title: 'HNTW 2 & HNTW 5 khóa VIII: Quốc sách Giáo dục, KH-CN & Tuyên ngôn Văn hóa',
    subtitle: 'NQ 02 (12/1996) về GD-ĐT & KH-CN; NQ 03-NQ/TW (7/1998) xây dựng văn hóa tiên tiến',
    location: 'Hà Nội',
    leaders: ['Đỗ Mười', 'Lê Khả Phiêu', 'BCH TW khóa VIII'],
    context:
      'Bước vào thời kỳ đẩy mạnh CNH–HĐH và hội nhập, Đảng đặt yêu cầu phát triển con người, tri thức khoa học và giữ gìn bản sắc văn hóa dân tộc lên tầm chiến lược.',
    keyDecisions: [
      'HNTW 2 khóa VIII (12/1996): Ban hành 2 Nghị quyết (trong đó có NQ 02-NQ/HNTW), khẳng định coi GIÁO DỤC – ĐÀO TẠO và KHOA HỌC – CÔNG NGHỆ là QUỐC SÁCH HÀNG ĐẦU, nhân tố quyết định tăng trưởng và phát triển XH.',
      'Chỉ thị 30-CT/TW (18/2/1998): Ban hành Quy chế dân chủ ở cơ sở.',
      'HNTW 5 khóa VIII (16/7/1998): Ban hành Nghị quyết 03-NQ/TW về "Xây dựng và phát triển nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc" với 5 quan điểm chỉ đạo và 10 nhiệm vụ cụ thể.',
    ],
    policiesAndGoals: [
      'Khẳng định văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu vừa là động lực thúc đẩy phát triển KT-XH.',
    ],
    significance:
      'Nghị quyết TW 5 khóa VIII được ví như "Tuyên ngôn văn hóa" của Đảng trong thời kỳ CNH–HĐH và hội nhập quốc tế.',
    examTips:
      'Rất hay hỏi: HNTW 2 khóa VIII (12/1996) = Quốc sách hàng đầu (GD-ĐT & KH-CN); HNTW 5 khóa VIII (7/1998) = "Tuyên ngôn văn hóa" / Nền văn hóa tiên tiến, đậm đà bản sắc dân tộc.',
    keywords: ['HNTW 2 khóa VIII', 'NQ 02', 'quốc sách hàng đầu', 'HNTW 5 khóa VIII', 'NQ 03', 'Tuyên ngôn văn hóa', '7/1998'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 5, 111–115); 270 câu (Q230); LMS (#81–82).',
    quizMatchPatterns: [
      'Trung ương 2.*khóa VIII|Trung ương 5.*khóa VIII|Tuyên ngôn văn hóa|02-NQ|03-NQ|quốc sách hàng đầu|Quy chế dân chủ',
    ],
  },
  {
    id: '2001-04-dh9',
    eraId: 'era-3',
    category: 'congress',
    year: 2001,
    dateDisplay: '19–22/4/2001',
    title: 'Đại hội IX — Xác lập mô hình Kinh tế thị trường định hướng XHCN',
    subtitle: 'Làm rõ nội hàm Tư tưởng Hồ Chí Minh; Chiến lược KT-XH 2001–2010; 6 thành phần kinh tế',
    location: 'Thủ đô Hà Nội',
    leaders: ['Nông Đức Mạnh (Tổng Bí thư)'],
    context:
      'Bước sang thế kỷ XXI với toàn cầu hóa sâu rộng và Cách mạng tri thức, Đảng tổng kết 15 năm Đổi mới và hoạch định Chiến lược 10 năm đầu thế kỷ mới.',
    keyDecisions: [
      'Thông qua Chiến lược phát triển KT-XH 2001–2010: Mục tiêu tổng quát tạo nền tảng để đến năm 2020 nước ta cơ bản trở thành nước công nghiệp theo hướng hiện đại.',
      'LẦN ĐẦU TIÊN xác định mô hình kinh tế tổng quát của nước ta trong thời kỳ quá độ là: NỀN KINH TẾ THỊ TRƯỜNG ĐỊNH HƯỚNG XÃ HỘI CHỦ NGHĨA, gồm 6 thành phần kinh tế; coi kinh tế tư nhân là bộ phận cấu thành quan trọng (cụ thể hóa ở HNTW 5 khóa IX, 3/2002).',
      'Làm rõ nội hàm Tư tưởng Hồ Chí Minh (vận dụng và PHÁT TRIỂN SÁNG TẠO chủ nghĩa Mác – Lênin) và nhận thức mới về con đường quá độ bỏ qua chế độ TBCN.',
      'Đối ngoại: "Việt Nam SẴN SÀNG LÀ BẠN, là đối tác tin cậy của các nước trong cộng đồng quốc tế...". Bầu đồng chí Nông Đức Mạnh làm Tổng Bí thư.',
    ],
    policiesAndGoals: [
      'HNTW 7 khóa IX (3/2003): Ra 3 NQ về đại đoàn kết dân tộc, dân tộc, tôn giáo (tự do tín ngưỡng) và chính sách đất đai; HNTW 8 (7/2003) ra Chiến lược Bảo vệ Tổ quốc trong tình hình mới.',
    ],
    significance:
      'Tạo đột phá lý luận về mô hình "Kinh tế thị trường định hướng XHCN" — khái niệm đặc sắc của Việt Nam.',
    examTips:
      'ĐH IX (2001): Lần đầu chính thức dùng thuật ngữ "KINH TẾ THỊ TRƯỜNG ĐỊNH HƯỚNG XHCN" (6 thành phần KT); làm rõ "phát triển sáng tạo" CN Mác–Lênin trong Tư tưởng HCM; đối ngoại = "SẴN SÀNG LÀ BẠN, LÀ ĐỐI TÁC TIN CẬY".',
    keywords: ['Đại hội IX', '4/2001', 'Nông Đức Mạnh', 'KTTT định hướng XHCN', '6 thành phần kinh tế', 'sẵn sàng là bạn', 'Tư tưởng Hồ Chí Minh'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 115–122); NH 614 câu (Q585, Q587, Q598); 270 câu (Q232, Q235–236); LMS (#83–84).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?IX(?![IVX])|4/2001|Nông Đức Mạnh|sẵn sàng là bạn|6 thành phần kinh tế|mô hình kinh tế tổng quát|tư nhân.*bộ phận cấu thành',
    ],
  },
  {
    id: '2006-04-dh10',
    eraId: 'era-3',
    category: 'congress',
    year: 2006,
    dateDisplay: '18–25/4/2006',
    title: 'Đại hội X & Việt Nam gia nhập Tổ chức Thương mại Thế giới (WTO)',
    subtitle: 'Tổng kết 20 năm Đổi mới; Cho phép Đảng viên làm kinh tế tư nhân; 5 thành phần KT',
    location: 'Thủ đô Hà Nội',
    leaders: ['Nông Đức Mạnh (Tổng Bí thư)'],
    context:
      'Tổng kết 20 năm Đổi mới (1986–2006), thế và lực nước ta lớn mạnh nhưng đứng trước ngưỡng cửa hội nhập toàn cầu (APEC 14 và WTO).',
    keyDecisions: [
      'LẦN ĐẦU TIÊN trong chủ đề Đại hội đặt lên hàng đầu nhiệm vụ: "Nâng cao năng lực lãnh đạo và sức chiến đấu của Đảng", đồng thời làm sáng tỏ bản chất Đảng (đội tiên phong của GCCN, đồng thời của nhân dân lao động và dân tộc Việt Nam).',
      'Xác định còn 5 thành phần kinh tế; lần đầu xác định kinh tế tư nhân là "một trong những động lực của nền kinh tế" và CHO PHÉP ĐẢNG VIÊN LÀM KINH TẾ TƯ NHÂN.',
      'Tổng kết 20 năm Đổi mới với 5 bài học; xác định sức mạnh đại đoàn kết bao gồm đồng bào các dân tộc, tôn giáo và người Việt Nam định cư ở nước ngoài.',
      'Tháng 11/2006: Đăng cai APEC 14 và ký kết gia nhập Tổ chức Thương mại Thế giới WTO (chính thức thành viên thứ 150 từ 11/1/2007).',
    ],
    policiesAndGoals: [
      'Chủ trương tinh gọn bộ máy Chính phủ ở HNTW 4 khóa X (còn 22 bộ và cơ quan ngang bộ).',
      'Đối ngoại: "Việt Nam LÀ BẠN, đối tác tin cậy..., tham gia tích cực vào tiến trình hợp tác quốc tế và khu vực".',
    ],
    significance:
      'Thúc đẩy mạnh mẽ xây dựng Đảng và hội nhập kinh tế quốc tế sâu rộng, tạo bước ngoặt đưa Việt Nam thoát nhóm nước thu nhập thấp năm 2008.',
    examTips:
      '4 điểm ĐH X (2006 — lưu ý PTIT tr.123 in nhầm 2001): (1) Lần đầu đặt chỉnh đốn Đảng lên hàng đầu; (2) 5 thành phần KT + cho Đảng viên làm KTTN; (3) Năm gia nhập WTO trong ngân hàng 270C & LMS là 2006; (4) "Là bạn, đối tác tin cậy...".',
    keywords: ['Đại hội X', '4/2006', '20 năm Đổi mới', 'Đảng viên làm kinh tế tư nhân', 'WTO', '5 thành phần kinh tế', '22 bộ'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 122–128); NH 614 câu (Q588, Q597, Q599); 270 câu (Q234, Q237, Q240, Q242); LMS (#86, #89–90).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?X(?![IVX])|WTO|Đảng viên làm kinh tế|5 thành phần kinh tế|20 năm Đổi mới|22 bộ',
    ],
  },
  {
    id: '2007-2008-bien-tam-nong',
    eraId: 'era-3',
    category: 'policy',
    year: 2007,
    dateDisplay: '2/2007 – 2008',
    title: 'Chiến lược Biển (NQ 09), "Tam nông" (NQ 26) & Thoát nước nghèo (2008)',
    subtitle: 'HNTW 4 & HNTW 7 khóa X: Kinh tế biển đến 2020; Nông nghiệp–Nông dân–Nông thôn & Thanh niên',
    location: 'Hà Nội',
    leaders: ['Nông Đức Mạnh', 'Ban Chấp hành Trung ương khóa X'],
    context:
      'Ngay sau khi gia nhập WTO, Trung ương khóa X ban hành hàng loạt nghị quyết chuyên đề giải quyết các trụ cột phát triển dài hạn từ biển đảo, nông thôn, công nhân, trí thức đến thanh niên.',
    keyDecisions: [
      'HNTW 4 khóa X (9/2/2007): Ban hành NQ 09-NQ/TW về "Chiến lược biển Việt Nam đến năm 2020" — phấn đấu kinh tế biển đóng góp 53–55% GDP và 55–60% kim ngạch xuất khẩu cả nước.',
      'HNTW 5, 6 khóa X (2007–2008): Ra nghị quyết về công tác tư tưởng – báo chí (NQ 16), cải cách hành chính (NQ 17), hoàn thiện thể chế KTTT (NQ 21) và giai cấp công nhân (NQ 20).',
      'HNTW 7 khóa X (8/2008): Ban hành NQ 25-NQ/TW (công tác thanh niên — "rường cột của nước nhà"), NQ 26-NQ/TW ("Tam nông": nông nghiệp – nông dân – nông thôn) và NQ 27-NQ/TW (đội ngũ trí thức).',
      'Năm 2008: Việt Nam chính thức RA KHỎI TÌNH TRẠNG NƯỚC NGHÈO (kém phát triển), bước vào nhóm nước đang phát triển có thu nhập trung bình (đến 2010 GDP/người đạt 1.168 USD).',
    ],
    policiesAndGoals: [
      'Kết hợp chặt chẽ phát triển kinh tế biển với bảo vệ vững chắc chủ quyền biển, đảo Tổ quốc.',
    ],
    significance:
      'Hoàn thành mục tiêu thoát khỏi tình trạng nước nghèo trước 2010 và đặt nền móng chính sách nông thôn mới, kinh tế biển.',
    examTips:
      'NQ 09 Chiến lược biển đến 2020 = HNTW 4 khóa X (2/2007 — chú ý PTIT tr.126 in nhầm 7-2003); NQ 25 Thanh niên & NQ 26 Tam nông = HNTW 7 khóa X (2008); năm thoát nước nghèo = 2008.',
    keywords: ['NQ 09', 'Chiến lược biển 2020', 'Tam nông', 'NQ 26', 'NQ 25 Thanh niên', 'thoát nước nghèo 2008', 'HNTW 4 khóa X'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 125–129); 270 câu (Q238, Q241, Q246, Q253, Q257); LMS (#94).',
    quizMatchPatterns: [
      'Chiến lược biển.*2020|09-NQ|53-55%|Tam nông|nước nghèo|thu nhập trung bình|rường cột|báo chí.*NQ 16|1\\.168|1\\.100',
    ],
  },
  {
    id: '2011-01-dh11',
    eraId: 'era-3',
    category: 'congress',
    year: 2011,
    dateDisplay: '12–19/1/2011',
    title: 'Đại hội XI & Cương lĩnh (bổ sung, phát triển năm 2011)',
    subtitle: '8 đặc trưng – 8 phương hướng; 3 đột phá chiến lược (2011–2020); TBT Nguyễn Phú Trọng',
    location: 'Thủ đô Hà Nội',
    leaders: ['Nguyễn Phú Trọng (Tổng Bí thư)'],
    context:
      'Sau 20 năm thực hiện Cương lĩnh 1991 và 25 năm Đổi mới, thực tiễn đặt ra yêu cầu bổ sung, phát triển Cương lĩnh để dẫn dắt Chiến lược 2011–2020.',
    keyDecisions: [
      'Thông qua Cương lĩnh xây dựng đất nước (bổ sung, phát triển năm 2011) — Cương lĩnh thứ 5: mở rộng từ 6 lên 8 ĐẶC TRƯNG (bổ sung đặc trưng bao trùm "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh" và "Có Nhà nước pháp quyền XHCN của nhân dân, do nhân dân, vì nhân dân do ĐCSVN lãnh đạo") và từ 7 lên 8 PHƯƠNG HƯỚNG.',
      'Thông qua Chiến lược phát triển KT-XH 2011–2020 với 3 ĐỘT PHÁ CHIẾN LƯỢC: (1) Hoàn thiện thể chế KTTT định hướng XHCN; (2) Phát triển nhanh nguồn nhân lực chất lượng cao; (3) Xây dựng hệ thống kết cấu hạ tầng đồng bộ.',
      'Đối ngoại: "Việt Nam LÀ BẠN, ĐỐI TÁC TIN CẬY VÀ THÀNH VIÊN CÓ TRÁCH NHIỆM trong cộng đồng quốc tế". Bầu đồng chí Nguyễn Phú Trọng giữ chức Tổng Bí thư.',
    ],
    policiesAndGoals: [
      'Bài học thứ 5 trong Cương lĩnh 2011 sửa từ "bảo đảm thắng lợi" thành: Sự lãnh đạo đúng đắn của Đảng là nhân tố hàng đầu QUYẾT ĐỊNH thắng lợi của cách mạng Việt Nam.',
    ],
    significance:
      'Hoàn thiện mô hình lý luận CNXH ở Việt Nam gắn với Nhà nước pháp quyền, kinh tế tri thức, hội nhập sâu rộng và phát triển bền vững.',
    examTips:
      'So sánh Cương lĩnh 2011 vs 1991: 8 đặc trưng & 8 phương hướng; thêm "Dân chủ" đứng trước "Công bằng"; thêm "Nhà nước pháp quyền XHCN"; bài học 5 dùng chữ "QUYẾT ĐỊNH"; đối ngoại thêm "THÀNH VIÊN CÓ TRÁCH NHIỆM".',
    keywords: ['Đại hội XI', '1/2011', 'Nguyễn Phú Trọng', 'Cương lĩnh 2011', '8 đặc trưng', '8 phương hướng', '3 đột phá chiến lược', 'thành viên có trách nhiệm'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 129–137); 270 câu (Q248); LMS (#93, #98–99).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?XI(?![IVX])|Cương lĩnh.*2011|8 đặc trưng|8 phương hướng|thành viên có trách nhiệm|đột phá chiến lược|bảo đảm.*quyết định',
    ],
  },
  {
    id: '2012-2014-hntw-khoa11',
    eraId: 'era-3',
    category: 'conference',
    year: 2012,
    dateDisplay: '1/2012 – 6/2014',
    title: 'Các HNTW khóa XI: Chỉnh đốn Đảng (TW 4), KH-CN (TW 6), GD-ĐT (TW 8), Văn hóa (TW 9)',
    subtitle: 'NQ 12 xây dựng Đảng & PCTN; NQ 20 KH-CN; NQ 29 Đổi mới căn bản GD-ĐT; NQ 33 Văn hóa',
    location: 'Hà Nội',
    leaders: ['Nguyễn Phú Trọng', 'Ban Chấp hành Trung ương khóa XI'],
    context:
      'Nhiệm kỳ khóa XI tập trung cụ thể hóa các đột phá chiến lược bằng chuỗi nghị quyết chuyên đề nền tảng về xây dựng Đảng, KH-CN, giáo dục và văn hóa con người.',
    keyDecisions: [
      'HNTW 4 khóa XI (16/1/2012 — NQ 12-NQ/TW): "Một số vấn đề cấp bách về xây dựng Đảng hiện nay" (3 vấn đề cấp bách, đẩy lùi suy thoái tư tưởng, đạo đức) & Kết luận phòng, chống tham nhũng (thành lập Ban Chỉ đạo TW về PCTN do Bộ Chính trị lãnh đạo, cơ quan thường trực là Ban Nội chính TW).',
      'HNTW 6 khóa XI (10/2012 — NQ 20-NQ/TW): Khoa học và công nghệ là quốc sách hàng đầu, được ưu tiên tập trung đầu tư trước một bước.',
      'HNTW 8 khóa XI (4/11/2013 — NQ 29-NQ/TW): Đổi mới CĂN BẢN, TOÀN DIỆN giáo dục và đào tạo.',
      'HNTW 9 khóa XI (9/6/2014 — NQ 33-NQ/TW): Xây dựng và phát triển văn hóa, con người Việt Nam — đặt văn hóa NGANG HÀNG với kinh tế, chính trị, xã hội.',
    ],
    policiesAndGoals: [
      'Hoàn thành sớm Mục tiêu Thiên niên kỷ về xóa bỏ nghèo đói cùng cực trước năm 2015 (tỉ lệ hộ nghèo giảm từ 58% năm 1993 xuống 9,45% năm 2010 và <3% năm 2020).',
    ],
    significance:
      'Tạo hành lang thể chế bền vững cho công tác phòng chống tham nhũng, cải cách giáo dục và chấn hưng văn hóa.',
    examTips:
      'Cụm số Nghị quyết khóa XI hay hỏi: NQ 12 (TW4 = xây dựng Đảng, PCTN, Ban Nội chính TW); NQ 20 (TW6 = KH-CN); NQ 29 (TW8 = đổi mới căn bản GD-ĐT); NQ 33 (TW9 = văn hóa đặt NGANG HÀNG kinh tế–chính trị–xã hội).',
    keywords: ['NQ 12', 'HNTW 4 khóa XI', 'Ban Nội chính TW', 'NQ 20 KH-CN', 'NQ 29 giáo dục', 'NQ 33 văn hóa', 'Mục tiêu Thiên niên kỷ'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 137–146); NH 614 câu (Q508, Q512, Q514); 270 câu (Q247, Q251, Q254–256, Q258–261); LMS (#97, #100).',
    quizMatchPatterns: [
      'Nghị quyết số 12|12-NQ/TW|Ban Nội chính|29-NQ/TW|đổi mới căn bản.*giáo dục|33-NQ/TW|ngang hàng với kinh tế|Thiên niên kỷ|khoa học và công nghệ.*đầu tư trước',
    ],
  },
  {
    id: '2016-01-dh12',
    eraId: 'era-3',
    category: 'congress',
    year: 2016,
    dateDisplay: '20–28/1/2016',
    title: 'Đại hội XII — Tổng kết 30 năm Đổi mới & 6 nhiệm vụ trọng tâm',
    subtitle: 'Đẩy mạnh toàn diện, đồng bộ công cuộc Đổi mới; xây dựng Đảng trong sạch, vững mạnh',
    location: 'Thủ đô Hà Nội',
    leaders: ['Nguyễn Phú Trọng (Tổng Bí thư)'],
    context:
      'Tổng kết 30 năm tiến hành công cuộc Đổi mới (1986–2016), khẳng định những thành tựu to lớn, có ý nghĩa lịch sử và nhận diện thẳng thắn những hạn chế, yếu kém nội tại.',
    keyDecisions: [
      'Phương châm Đại hội: "Đoàn kết – Dân chủ – Kỷ cương – Đổi mới" (1.510 đại biểu đại diện 4,6 triệu đảng viên).',
      'Đề ra 6 nhiệm vụ trọng tâm nhiệm kỳ 2016–2021: tăng cường xây dựng, chỉnh đốn Đảng, ngăn chặn suy thoái, "tự diễn biến", "tự chuyển hóa"; xây dựng bộ máy tinh gọn hiệu lực; nâng cao chất lượng tăng trưởng và thực hiện 3 đột phá chiến lược.',
      'Mục tiêu kinh tế 2016–2020: Tốc độ tăng trưởng GDP bình quân 6,5–7%/năm; phấn đấu GDP/người năm 2020 đạt 3.200–3.500 USD (thực tế năm 2020 đạt ~2.779 USD do tác động đại dịch COVID-19).',
    ],
    policiesAndGoals: [
      'Phấn đấu sớm đưa nước ta cơ bản trở thành nước công nghiệp theo hướng hiện đại.',
      'Tháng 5/2016 ban hành Chỉ thị 05-CT/TW đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh.',
    ],
    significance:
      'Đưa công tác chỉnh đốn Đảng và phòng chống tham nhũng, tiêu cực lên tầm quyết liệt mới ("không có vùng cấm, không có ngoại lệ").',
    examTips:
      'Chú ý chủ đề ĐH XII: "phấn đấu SỚM đưa nước ta cơ bản trở thành nước công nghiệp theo hướng hiện đại" (chưa chốt mốc cứng 2020 như ĐH X/XI); phương châm "Đoàn kết – Dân chủ – Kỷ cương – Đổi mới".',
    keywords: ['Đại hội XII', '1/2016', '30 năm Đổi mới', '6 nhiệm vụ trọng tâm', 'Chỉ thị 05', 'Nguyễn Phú Trọng'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 146–148); 270 câu (Q249).',
    quizMatchPatterns: [
      '(?:Đại hội|ĐH)(?:\\s+đại biểu toàn quốc)?(?:\\s+Đảng)?\\s+(?:lần thứ\\s+)?XII(?![IVX])|30 năm Đổi mới|1/2016|Chỉ thị 05|6 nhiệm vụ trọng tâm',
    ],
  },
  {
    id: '2016-2018-hntw-khoa12',
    eraId: 'era-3',
    category: 'policy',
    year: 2016,
    dateDisplay: '10/2016 – 10/2018',
    title: 'NQ TW 4 khóa XII (27 biểu hiện), Kinh tế tư nhân (NQ 10) & Chiến lược Biển (NQ 36)',
    subtitle: 'Chỉnh đốn Đảng (NQ 04); KTTN là động lực quan trọng (6/2017) & Kinh tế biển 2030–2045 (10/2018)',
    location: 'Hà Nội',
    leaders: ['Nguyễn Phú Trọng', 'Ban Chấp hành Trung ương khóa XII'],
    context:
      'Nhiệm kỳ khóa XII ban hành hàng loạt nghị quyết có tính bước ngoặt về công tác Đảng, đổi mới mô hình tăng trưởng, phát triển kinh tế tư nhân, cải cách bộ máy và chiến lược kinh tế biển.',
    keyDecisions: [
      'HNTW 4 khóa XII (30/10/2016 — NQ 04-NQ/TW): Nhận diện cụ thể 27 biểu hiện suy thoái tư tưởng chính trị, đạo đức, lối sống, "tự diễn biến", "tự chuyển hóa" trong nội bộ; cùng NQ 05-NQ/TW (1/11/2016) về đổi mới mô hình tăng trưởng.',
      'HNTW 5 khóa XII (3/6/2017): Ban hành 3 nghị quyết kinh tế trụ cột — trong đó NQ 10-NQ/TW khẳng định PHÁT TRIỂN KINH TẾ TƯ NHÂN trở thành MỘT ĐỘNG LỰC QUAN TRỌNG của nền KTTT định hướng XHCN (cùng NQ 11 hoàn thiện thể chế KTTT, NQ 12 cơ cấu lại DNNN).',
      'HNTW 7 khóa XII (5/2018): NQ 26-NQ/TW xác định CÔNG TÁC CÁN BỘ LÀ KHÂU THEN CHỐT; NQ 27 (cải cách tiền lương), NQ 28 (cải cách BHXH).',
      'HNTW 8 khóa XII (22/10/2018 — NQ 36-NQ/TW): "Chiến lược phát triển bền vững kinh tế biển Việt Nam đến năm 2030, tầm nhìn đến năm 2045" — đưa Việt Nam trở thành quốc gia mạnh về biển, giàu từ biển.',
    ],
    policiesAndGoals: [
      'Khuyến khích hình thành các tập đoàn kinh tế tư nhân mạnh, bảo hộ quyền sở hữu và tự do kinh doanh.',
      'HNTW 6 khóa XII (25/10/2017): Ban hành NQ 18 (tinh gọn bộ máy), NQ 20 (y tế) & NQ 21 (dân số).',
    ],
    significance:
      'Tháo gỡ rào cản tư duy cho khu vực tư nhân bứt phá và mở ra chiến lược kinh tế biển bền vững gắn với chủ quyền quốc gia.',
    examTips:
      'Phân biệt 2 NQ biển: NQ 09 (2007, khóa X) tầm nhìn đến 2020; NQ 36 (22/10/2018, khóa XII) đến 2030, tầm nhìn 2045. HNTW 4 khóa XII = 27 biểu hiện (lưu ý PTIT tr.165 in nhầm "khóa VII"). "Công tác cán bộ là khâu then chốt" = 270C Q263.',
    keywords: ['NQ 04 khóa XII', '27 biểu hiện', 'NQ 10 kinh tế tư nhân', 'NQ 36 kinh tế biển', 'công tác cán bộ', 'NQ 18'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 149–151, 165); 270 câu (Q263–265); LMS (#85, #88).',
    quizMatchPatterns: [
      'tự diễn biến|tự chuyển hóa|27 biểu hiện|cơ đồ và vị thế|công tác cán bộ|khâu then chốt|kinh tế tư nhân.*động lực quan trọng|36-NQ/TW',
    ],
  },
  {
    id: '2021-01-dh13',
    eraId: 'era-3',
    category: 'congress',
    year: 2021,
    dateDisplay: '25/1–1/2/2021',
    title: 'Đại hội XIII — Khát vọng phát triển các mốc lịch sử 2025, 2030, 2045',
    subtitle: 'Tổng kết 35 năm Đổi mới; 3 mục tiêu chiến lược 100 năm thành lập Đảng & 100 năm lập nước',
    location: 'Trung tâm Hội nghị Quốc gia, Thủ đô Hà Nội',
    leaders: ['Nguyễn Phú Trọng (Tổng Bí thư)'],
    context:
      'Diễn ra đầu năm 2021 trong bối cảnh Việt Nam vừa kiểm soát hiệu quả đại dịch COVID-19 vừa duy trì tăng trưởng dương, tổng kết 35 năm Đổi mới, 30 năm Cương lĩnh 1991 và 10 năm Cương lĩnh 2011.',
    keyDecisions: [
      'Phương châm: "Đoàn kết – Dân chủ – Kỷ cương – Sáng tạo – Phát triển" (1.587 đại biểu đại diện >5 triệu đảng viên). Bầu đồng chí Nguyễn Phú Trọng tiếp tục làm Tổng Bí thư.',
      'Định hướng 3 mốc phát triển lịch sử cụ thể:\n• Đến 2025 (50 năm thống nhất): Nước đang phát triển có công nghiệp theo hướng hiện đại, VƯỢT QUA MỨC THU NHẬP TRUNG BÌNH THẤP.\n• Đến 2030 (100 năm thành lập Đảng): Nước đang phát triển có công nghiệp hiện đại, THU NHẬP TRUNG BÌNH CAO.\n• Đến 2045 (100 năm thành lập nước): Trở thành NƯỚC PHÁT TRIỂN, THU NHẬP CAO theo định hướng XHCN.',
      'Tiếp tục thực hiện 3 đột phá chiến lược (nhấn mạnh chuyển đổi số quốc gia, đổi mới sáng tạo, phát triển hạ tầng số và kinh tế số đạt ~20% GDP vào năm 2025).',
    ],
    policiesAndGoals: [
      'Khẳng định cơ chế vận hành: "Đảng lãnh đạo, Nhà nước quản lý, nhân dân làm chủ".',
      'Kiên định xây dựng nền kinh tế độc lập tự chủ gắn với chủ động, tích cực hội nhập quốc tế toàn diện, sâu rộng.',
    ],
    significance:
      'Khơi dậy khát vọng phát triển đất nước phồn vinh, hạnh phúc, xác lập lộ trình rõ ràng đưa Việt Nam thành quốc gia phát triển vào giữa thế kỷ XXI.',
    examTips:
      'Thuộc lòng bảng 3 mốc ĐH XIII (rất dễ bẫy tráo mốc!): 2025 = vượt thu nhập TB thấp (công nghiệp theo hướng hiện đại); 2030 = công nghiệp hiện đại, thu nhập TB CAO; 2045 = nước PHÁT TRIỂN, thu nhập CAO.',
    keywords: ['Đại hội XIII', '1/2021', 'mục tiêu 2025', 'mục tiêu 2030', 'mục tiêu 2045', '35 năm Đổi mới', 'Nguyễn Phú Trọng', 'Đảng lãnh đạo Nhà nước quản lý nhân dân làm chủ'],
    sourceNote: 'Bài giảng PTIT 2021 (tr. 151–156); 270 câu (Q264); LMS (#91–92).',
    quizMatchPatterns: [
      'Đại hội.*XIII|2025.*2030.*2045|thu nhập trung bình cao|thu nhập trung bình thấp|nước phát triển.*thu nhập cao|Đảng lãnh đạo,\\s*Nhà nước quản lý',
    ],
  },
  {
    id: '2024-2026-ky-nguyen-vuon-minh',
    eraId: 'era-3',
    category: 'policy',
    year: 2024,
    dateDisplay: '2024 – 2026',
    title: 'Định hướng "Kỷ nguyên vươn mình", Tinh gọn bộ máy & Đột phá Chuyển đổi số',
    subtitle: 'Nghị quyết 57-NQ/TW (12/2024), cuộc cách mạng tinh gọn bộ máy & chuẩn bị Đại hội XIV',
    location: 'Thủ đô Hà Nội',
    leaders: ['Tô Lâm (Tổng Bí thư)', 'Ban Chấp hành Trung ương khóa XIII'],
    context:
      'Giai đoạn 2024–2026 đánh dấu sự chuyển giao lịch sử chuẩn bị hành trang về thể chế, tổ chức bộ máy và khoa học công nghệ hướng tới Đại hội XIV của Đảng.',
    keyDecisions: [
      'Tổng Bí thư Tô Lâm khởi xướng tư tưởng chỉ đạo về "Kỷ nguyên mới – Kỷ nguyên vươn mình của dân tộc Việt Nam", gắn liền mục tiêu 2030 và 2045.',
      'Đẩy mạnh cuộc cách mạng tinh gọn tổ chức bộ máy của hệ thống chính trị (tổng kết NQ 18-NQ/TW) theo phương châm "Tinh – Gọn – Mạnh – Hiệu năng – Hiệu lực – Hiệu quả", khắc phục chồng chéo, giảm chi thường xuyên cho đầu tư phát triển.',
      'Ngày 22/12/2024: Bộ Chính trị ban hành Nghị quyết số 57-NQ/TW về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia (mục tiêu đến 2030: kinh tế số đạt tối thiểu 30% GDP, TFP đóng góp >55% tăng trưởng).',
    ],
    policiesAndGoals: [
      'Đặt công tác phòng, chống lãng phí ngang hàng với phòng, chống tham nhũng, tiêu cực.',
      'Xây dựng lực lượng sản xuất mới gắn với chuyển đổi số, kinh tế xanh và hạ tầng chiến lược quốc gia.',
    ],
    significance:
      'Cập nhật chặng đường cận đại của Đảng, kết nối liền mạch lộ trình từ Đổi mới 1986 → Đại hội XIII (2021) sang Đại hội XIV.',
    examTips:
      'Mốc cập nhật thời sự ngoài giáo trình 2021: Kỷ nguyên vươn mình (Tổng Bí thư Tô Lâm); Tổng kết Nghị quyết 18 tinh gọn bộ máy; Nghị quyết 57-NQ/TW (22/12/2024) về KH-CN, đổi mới sáng tạo & chuyển đổi số.',
    keywords: ['Tô Lâm', 'kỷ nguyên vươn mình', 'tinh gọn bộ máy', 'Nghị quyết 18', 'Nghị quyết 57', 'chuyển đổi số', 'Đại hội XIV'],
    sourceNote: 'Văn kiện Hội nghị Trung ương khóa XIII (2024–2025); Nghị quyết số 57-NQ/TW (22/12/2024).',
    quizMatchPatterns: [
      'chuyển đổi số|kinh tế số|tinh gọn',
    ],
  },
];

export const LICH_SU_DANG_CONGRESSES: TimelineCongressRow[] = [
  {
    numberRoman: 'I',
    milestoneId: '1935-03-dh1',
    dateDisplay: '27–31/3/1935',
    location: 'Ma Cao (Trung Quốc)',
    delegatesInfo: '13 đại biểu trong & ngoài nước (bầu 13 ủy viên TW)',
    generalSecretary: 'Lê Hồng Phong',
    themeOrTitle: 'Đại hội khôi phục hệ thống tổ chức của Đảng sau khủng bố trắng',
    economicAndCnhLine: 'Chủ yếu củng cố công hội, nông hội và phong trào đấu tranh đòi quyền lợi dân sinh trước mắt.',
    keyGoalsAndPlans: '3 nhiệm vụ trước mắt: Củng cố và phát triển Đảng; đẩy mạnh vận động quần chúng; chống chiến tranh đế quốc.',
    foreignPolicyLine: 'Ủng hộ Liên Xô, cách mạng Trung Quốc; cử đoàn dự Đại hội VII Quốc tế Cộng sản (7/1935).',
    breakthroughs: 'Đánh dấu sự hồi phục tổ chức Đảng từ Trung ương đến cơ sở; mở đầu thời kỳ nối lại phong trào cả nước.',
  },
  {
    numberRoman: 'II',
    milestoneId: '1951-02-dh2',
    dateDisplay: '11–19/2/1951',
    location: 'Chiêm Hóa (Tuyên Quang)',
    delegatesInfo: '158 ĐB chính thức, 53 ĐB dự khuyết / >76 vạn ĐV',
    generalSecretary: 'Trường Chinh (Chủ tịch Đảng: Hồ Chí Minh)',
    themeOrTitle: '"Đại hội kháng chiến thắng lợi"',
    economicAndCnhLine: 'Phát triển kinh tế kháng chiến, thực hiện từng bước cải cách ruộng đất ("người cày có ruộng").',
    keyGoalsAndPlans: 'Đưa kháng chiến chống Pháp tới thắng lợi hoàn toàn; hoàn chỉnh đường lối CM dân tộc dân chủ nhân dân tiến lên CNXH (3 giai đoạn).',
    foreignPolicyLine: 'Tách 3 Đảng bộ Đông Dương; lập Liên minh nhân dân Việt – Miên – Lào; đoàn kết phe XHCN.',
    breakthroughs: 'Đưa Đảng ra hoạt động công khai lấy tên Đảng Lao động Việt Nam; thông qua Chính cương ĐLĐVN (Cương lĩnh thứ 3), ra Báo Nhân Dân.',
  },
  {
    numberRoman: 'III',
    milestoneId: '1960-09-dh3',
    dateDisplay: '5–10/9/1960',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '525 ĐB chính thức, 51 ĐB dự khuyết / >50 vạn ĐV',
    generalSecretary: 'Lê Duẩn (Bí thư thứ nhất)',
    themeOrTitle: '"Xây dựng CNXH ở miền Bắc và đấu tranh hòa bình thống nhất nước nhà"',
    economicAndCnhLine: 'CNH: Ưu tiên phát triển CN nặng hợp lý, ĐỒNG THỜI ra sức phát triển nông nghiệp và CN nhẹ.',
    keyGoalsAndPlans: 'Thông qua Kế hoạch 5 năm lần thứ nhất (1961–1965) ở miền Bắc; tiến hành đồng thời 2 chiến lược CM hai miền.',
    foreignPolicyLine: 'Tranh thủ sự giúp đỡ của Liên Xô, Trung Quốc, các nước XHCN và nhân dân yêu chuộng hòa bình thế giới.',
    breakthroughs: 'Hoàn chỉnh đường lối chiến lược chung: Miền Bắc quyết định nhất, Miền Nam quyết định trực tiếp giải phóng miền Nam.',
  },
  {
    numberRoman: 'IV',
    milestoneId: '1976-12-dh4',
    dateDisplay: '14–20/12/1976',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.008 ĐB / >1,55 triệu ĐV (29 đoàn quốc tế)',
    generalSecretary: 'Lê Duẩn',
    themeOrTitle: '"Đại hội toàn thắng" — Đưa cả nước quá độ lên CNXH',
    economicAndCnhLine: 'CNH: Ưu tiên phát triển CN nặng hợp lý TRÊN CƠ SỞ phát triển nông nghiệp và CN nhẹ; thực hiện 3 cuộc CM (KH-KT là then chốt).',
    keyGoalsAndPlans: 'Kế hoạch 5 năm lần II (1976–1980) với 2 mục tiêu cơ bản, cấp bách (đảm bảo đời sống + tích lũy; đẩy mạnh CM tư tưởng văn hóa).',
    foreignPolicyLine: 'Thúc đẩy hợp tác với Liên Xô (vào khối SEV 1978), Lào, Campuchia và các nước không liên kết.',
    breakthroughs: 'Đổi tên Đảng Lao động Việt Nam thành ĐẢNG CỘNG SẢN VIỆT NAM; nêu 3 đặc điểm lớn và 4 bài học kinh nghiệm KCCM.',
  },
  {
    numberRoman: 'V',
    milestoneId: '1982-03-dh5',
    dateDisplay: '27–31/3/1982',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.033 ĐB / >1,72 triệu ĐV (47 đoàn quốc tế)',
    generalSecretary: 'Lê Duẩn (7/1986: Trường Chinh)',
    themeOrTitle: 'Xây dựng CNXH & Bảo vệ vững chắc Tổ quốc XHCN',
    economicAndCnhLine: 'Coi NÔNG NGHIỆP LÀ MẶT TRẬN HÀNG ĐẦU; đẩy mạnh hàng tiêu dùng và xuất khẩu; miền Nam còn 5 thành phần kinh tế.',
    keyGoalsAndPlans: 'Xác định nước ta ở chặng đường đầu tiên của thời kỳ quá độ: thời kỳ 5 năm 1981–1985 và kéo dài đến những năm 1990.',
    foreignPolicyLine: 'Coi quan hệ hợp tác toàn diện với Liên Xô là hòn đá tảng; giữ vững liên minh đặc biệt Đông Dương.',
    breakthroughs: 'Nhận thức khái niệm "chặng đường đầu tiên" của thời kỳ quá độ và bước đầu chuyển trọng tâm từ CN nặng sang nông nghiệp.',
  },
  {
    numberRoman: 'VI',
    milestoneId: '1986-12-dh6',
    dateDisplay: '15–18/12/1986',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.129 ĐB / >2,02 triệu ĐV (32 đoàn quốc tế)',
    generalSecretary: 'Nguyễn Văn Linh',
    themeOrTitle: 'Đại hội khởi xướng công cuộc Đổi mới toàn diện',
    economicAndCnhLine: 'Xóa bỏ bao cấp, hạch toán kinh doanh; phát triển kinh tế hàng hóa nhiều thành phần; tập trung 3 chương trình kinh tế lớn.',
    keyGoalsAndPlans: 'Kế hoạch 1986–1990 tập trung vào 3 chương trình: Lương thực–thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu.',
    foreignPolicyLine: 'Mở rộng hợp tác quốc tế, kết hợp sức mạnh dân tộc với sức mạnh thời đại; chuẩn bị bình thường hóa quan hệ khu vực.',
    breakthroughs: 'Tinh thần "Nhìn thẳng vào sự thật"; 4 bài học (Bài học 1: "Lấy dân làm gốc"); trọng tâm đổi mới tư duy kinh tế.',
  },
  {
    numberRoman: 'VII',
    milestoneId: '1991-06-dh7',
    dateDisplay: '24–27/6/1991',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.176 ĐB / >2,15 triệu ĐV',
    generalSecretary: 'Đỗ Mười',
    themeOrTitle: '"Trí tuệ – Đổi mới, Dân chủ – Kỷ cương – Đoàn kết"',
    economicAndCnhLine: 'Phát triển nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước theo định hướng XHCN.',
    keyGoalsAndPlans: 'Thông qua Cương lĩnh 1991 (6 đặc trưng, 7 phương hướng) & Chiến lược đến năm 2000 (GDP năm 2000 gấp đôi 1990).',
    foreignPolicyLine: '"Việt Nam MUỐN LÀ BẠN với tất cả các nước trong cộng đồng thế giới, phấn đấu vì hòa bình, độc lập và phát triển".',
    breakthroughs: 'Lần đầu khẳng định CN Mác–Lênin và TƯ TƯỞNG HỒ CHÍ MINH là nền tảng tư tưởng; lần đầu nêu đặc trưng "văn hóa tiên tiến, đậm đà bản sắc dân tộc"; "Giáo dục là quốc sách hàng đầu".',
  },
  {
    numberRoman: 'VIII',
    milestoneId: '1996-06-dh8',
    dateDisplay: '28/6–1/7/1996',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.198 ĐB / >2,13 triệu ĐV',
    generalSecretary: 'Đỗ Mười (12/1997: Lê Khả Phiêu)',
    themeOrTitle: 'Tiếp tục Đổi mới, Đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước',
    economicAndCnhLine: '6 quan điểm CNH–HĐH: Kinh tế nhà nước giữ vai trò chủ đạo; nguồn lực con người là yếu tố cơ bản; KH-CN là động lực.',
    keyGoalsAndPlans: 'Kế hoạch 1996–2000 tiếp tục tăng trưởng cao, đưa đất nước bước vào thời kỳ đẩy mạnh CNH–HĐH hướng tới năm 2020.',
    foreignPolicyLine: 'Chủ động hội nhập kinh tế khu vực và quốc tế (thực hiện AFTA từ 1996, gia nhập APEC 1998).',
    breakthroughs: 'Tuyên bố: "Nước ta ĐÃ RA KHỎI KHỦNG HOẢNG KT-XH nhưng một số mặt còn chưa vững chắc"; tổng kết 10 năm Đổi mới qua 6 bài học.',
  },
  {
    numberRoman: 'IX',
    milestoneId: '2001-04-dh9',
    dateDisplay: '19–22/4/2001',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.168 ĐB / >2,47 triệu ĐV',
    generalSecretary: 'Nông Đức Mạnh',
    themeOrTitle: 'Phát huy sức mạnh toàn dân tộc, tiếp tục đổi mới, đẩy mạnh CNH–HĐH',
    economicAndCnhLine: 'Lần đầu xác lập mô hình tổng quát "Kinh tế thị trường định hướng XHCN" với 6 thành phần kinh tế; coi KTTN là bộ phận cấu thành quan trọng.',
    keyGoalsAndPlans: 'Chiến lược 2001–2010: Đưa nước ta ra khỏi tình trạng kém phát triển, tạo nền tảng đến 2020 cơ bản thành nước công nghiệp theo hướng hiện đại.',
    foreignPolicyLine: '"Việt Nam SẴN SÀNG LÀ BẠN, là đối tác tin cậy của các nước trong cộng đồng quốc tế".',
    breakthroughs: 'Làm rõ nội hàm Tư tưởng Hồ Chí Minh và con đường "bỏ qua chế độ TBCN"; xác lập mô hình KTTT định hướng XHCN.',
  },
  {
    numberRoman: 'X',
    milestoneId: '2006-04-dh10',
    dateDisplay: '18–25/4/2006',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.176 ĐB / >3,1 triệu ĐV',
    generalSecretary: 'Nông Đức Mạnh',
    themeOrTitle: 'Nâng cao năng lực lãnh đạo của Đảng, phát huy sức mạnh dân tộc, sớm thoát kém phát triển',
    economicAndCnhLine: 'Còn 5 thành phần kinh tế; coi kinh tế tư nhân là một trong những động lực; CHO PHÉP ĐẢNG VIÊN LÀM KINH TẾ TƯ NHÂN.',
    keyGoalsAndPlans: 'Sớm đưa nước ta ra khỏi tình trạng kém phát triển (đạt được năm 2008); tạo nền tảng cho mục tiêu công nghiệp hóa 2020.',
    foreignPolicyLine: '"Việt Nam LÀ BẠN, ĐỐI TÁC TIN CẬY..., tham gia tích cực vào tiến trình hợp tác quốc tế và khu vực" (vào WTO 2006–2007).',
    breakthroughs: 'Lần đầu đặt chú trọng hàng đầu xây dựng Đảng; làm rõ Đảng vừa là đội tiên phong GCCN vừa của nhân dân lao động và dân tộc VN; tổng kết 20 năm Đổi mới.',
  },
  {
    numberRoman: 'XI',
    milestoneId: '2011-01-dh11',
    dateDisplay: '12–19/1/2011',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.377 ĐB / ~3,6 triệu ĐV',
    generalSecretary: 'Nguyễn Phú Trọng',
    themeOrTitle: 'Đẩy mạnh toàn diện Đổi mới, tạo nền tảng đến 2020 thành nước công nghiệp hiện đại',
    economicAndCnhLine: '3 đột phá chiến lược: Thể chế KTTT định hướng XHCN, nguồn nhân lực chất lượng cao, kết cấu hạ tầng đồng bộ; kinh tế tri thức & phát triển bền vững.',
    keyGoalsAndPlans: 'Thông qua Cương lĩnh bổ sung phát triển 2011 (8 đặc trưng, 8 phương hướng) và Chiến lược KT-XH 2011–2020.',
    foreignPolicyLine: '"Việt Nam là bạn, đối tác tin cậy và THÀNH VIÊN CÓ TRÁCH NHIỆM trong cộng đồng quốc tế".',
    breakthroughs: 'Hoàn thiện Cương lĩnh 2011 với đặc trưng Nhà nước pháp quyền XHCN và "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh"; bài học 5 dùng chữ "quyết định".',
  },
  {
    numberRoman: 'XII',
    milestoneId: '2016-01-dh12',
    dateDisplay: '20–28/1/2016',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.510 ĐB / ~4,6 triệu ĐV',
    generalSecretary: 'Nguyễn Phú Trọng',
    themeOrTitle: 'Tăng cường xây dựng Đảng trong sạch, vững mạnh — Sớm thành nước công nghiệp hiện đại',
    economicAndCnhLine: 'Đổi mới mô hình tăng trưởng gắn chất lượng, năng suất, sức cạnh tranh; NQ TW5 (2017) khẳng định kinh tế tư nhân là một động lực quan trọng.',
    keyGoalsAndPlans: '6 nhiệm vụ trọng tâm; mục tiêu 2016–2020 GDP tăng 6,5–7%/năm, GDP/người hướng tới 3.200–3.500 USD.',
    foreignPolicyLine: 'Chủ động, tích cực hội nhập quốc tế toàn diện, tham gia các FTA thế hệ mới (CPTPP, EVFTA).',
    breakthroughs: 'Tổng kết 30 năm Đổi mới; phương châm "Đoàn kết – Dân chủ – Kỷ cương – Đổi mới"; quyết liệt chống suy thoái, "tự diễn biến", "tự chuyển hóa".',
  },
  {
    numberRoman: 'XIII',
    milestoneId: '2021-01-dh13',
    dateDisplay: '25/1–1/2/2021',
    location: 'Thủ đô Hà Nội',
    delegatesInfo: '1.587 ĐB / >5,1 triệu ĐV',
    generalSecretary: 'Nguyễn Phú Trọng',
    themeOrTitle: 'Khát vọng phát triển đất nước phồn vinh, hạnh phúc — Mục tiêu 2025, 2030, 2045',
    economicAndCnhLine: '3 đột phá chiến lược nhấn mạnh đồng bộ thể chế phát triển, nhân lực chất lượng cao gắn KH-CN/đổi mới sáng tạo, hạ tầng hiện đại & chuyển đổi số.',
    keyGoalsAndPlans: '2025: vượt thu nhập TB thấp; 2030 (100 năm Đảng): công nghiệp hiện đại, thu nhập TB cao; 2045 (100 năm nước): nước phát triển, thu nhập cao.',
    foreignPolicyLine: 'Độc lập, tự chủ, hòa bình, hữu nghị, hợp tác và phát triển; đa phương hóa, đa dạng hóa; nâng tầm đối ngoại đa phương.',
    breakthroughs: 'Tổng kết 35 năm Đổi mới; phương châm "Đoàn kết – Dân chủ – Kỷ cương – Sáng tạo – Phát triển"; xác lập hệ mục tiêu 2 mốc 100 năm.',
  },
];

export const LICH_SU_DANG_COMPARISONS: TimelineComparisonPack[] = [
  {
    id: 'cuong-linh',
    title: 'So sánh 5 Bản Cương lĩnh của Đảng (1930 – 2011)',
    subtitle: 'Trọng tâm chống nhầm giữa Cương lĩnh 2/1930, Luận cương 10/1930, Chính cương 1951, Cương lĩnh 1991 và 2011',
    columns: ['Văn kiện', 'Thời gian & Tác giả', 'Nhiệm vụ / Lực lượng / Đặc trưng cốt lõi', 'Điểm dễ nhầm khi thi'],
    rows: [
      {
        label: '1. Cương lĩnh chính trị đầu tiên',
        cells: [
          'Chính cương vắn tắt & Sách lược vắn tắt',
          '2/1930 • Nguyễn Ái Quốc',
          'Đặt giải phóng dân tộc (chống đế quốc) lên hàng đầu; tư tưởng cốt lõi: Độc lập và Tự do; tập hợp rộng rãi mọi giai tầng yêu nước.',
          'Chỉ có 2 văn kiện đầu hợp thành Cương lĩnh (không gồm Điều lệ vắn tắt).',
        ],
      },
      {
        label: '2. Luận cương chính trị',
        cells: [
          'Luận cương chính trị của ĐCS Đông Dương',
          '10/1930 • Trần Phú',
          '"Vấn đề thổ địa là cái cốt"; đặt chống phong kiến ngang/trên chống đế quốc; chỉ coi công–nông là động lực.',
          'Giống 2/1930 ở phương hướng chiến lược & vai trò lãnh đạo; KHÁC về lực lượng & vị trí 2 nhiệm vụ.',
        ],
      },
      {
        label: '3. Chính cương ĐLĐVN',
        cells: [
          'Chính cương Đảng Lao động Việt Nam',
          '2/1951 • Đại hội II (Chiêm Hóa)',
          'Hoàn chỉnh đường lối CM dân tộc dân chủ nhân dân tiến lên CNXH (3 giai đoạn); lực lượng gọi chung là Nhân dân (nền tảng công–nông–trí).',
          'Là bản Cương lĩnh thứ 3 (tính đến 1951 và đến 1986 Đảng có 3 bản Cương lĩnh).',
        ],
      },
      {
        label: '4. Cương lĩnh 1991',
        cells: [
          'Cương lĩnh xây dựng đất nước TKQĐ lên CNXH',
          '6/1991 • Đại hội VII',
          '6 đặc trưng, 7 phương hướng, 5 bài học; lần đầu bổ sung Tư tưởng Hồ Chí Minh & "văn hóa tiên tiến, đậm đà bản sắc dân tộc".',
          'Bài học số 5 dùng chữ "BẢO ĐẢM" (chưa phải "quyết định").',
        ],
      },
      {
        label: '5. Cương lĩnh 2011',
        cells: [
          'Cương lĩnh (bổ sung, phát triển năm 2011)',
          '1/2011 • Đại hội XI',
          '8 đặc trưng, 8 phương hướng, 5 bài học; thêm "Nhà nước pháp quyền XHCN", "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh".',
          'Đảo "DÂN CHỦ" lên trước "CÔNG BẰNG"; bài học 5 đổi "bảo đảm" → "QUYẾT ĐỊNH".',
        ],
      },
    ],
    examTrapNote:
      'Mẹo đếm số: Tổng số Cương lĩnh tính đến nay = 5; đến năm 1986 = 3; số Cương lĩnh trước 1991 = 3. Luôn kiểm tra cặp số: 1991 (6 đặc trưng, 7 phương hướng) vs 2011 (8 đặc trưng, 8 phương hướng).',
  },
  {
    id: 'mat-tran',
    title: 'Tiến trình 8 Tên gọi Mặt trận Dân tộc Thống nhất (1930 – 1977)',
    subtitle: 'Tránh tráo tên Mặt trận giữa các giai đoạn 1930, 1936, 1938, 1939, 1941, 1951, 1960',
    columns: ['Thời điểm', 'Tên Mặt trận', 'Hội nghị / Bối cảnh quyết định', 'Nhiệm vụ / Dấu ấn thi'],
    rows: [
      {
        label: '18/11/1930',
        cells: ['18/11/1930', 'Hội Phản đế đồng minh', 'Chỉ thị của Ban Thường vụ Trung ương', 'Tổ chức Mặt trận đầu tiên của Đảng (Ngày truyền thống MTTQ).'],
      },
      {
        label: '7/1936',
        cells: ['26/7/1936', 'Mặt trận Thống nhất Nhân dân phản đế Đông Dương', 'HNTW 2 (Thượng Hải)', 'Mở đầu cao trào dân chủ 1936–1939.'],
      },
      {
        label: '3/1938',
        cells: ['30/3/1938', 'Mặt trận Dân chủ Đông Dương', 'HNTW 5 khóa I', 'Tập hợp rộng rãi đấu tranh đòi tự do, dân sinh, dân chủ.'],
      },
      {
        label: '11/1939',
        cells: ['11/1939', 'Mặt trận Thống nhất Dân tộc phản đế Đông Dương', 'HNTW 6 (Bà Điểm, Gia Định)', 'Thêm chữ "Dân tộc", bỏ chữ "Dân chủ" khi CTTG II nổ ra.'],
      },
      {
        label: '19/5/1941',
        cells: ['19/5/1941', 'Mặt trận Việt Minh (Việt Nam Độc lập Đồng minh)', 'HNTW 8 (Pác Bó, Cao Bằng)', 'Giải quyết trong phạm vi Việt Nam; các hội mang tên "Cứu quốc".'],
      },
      {
        label: '5/1946 & 3/1951',
        cells: ['5/1946 → 3/1951', 'Hội Liên Việt → Mặt trận Liên Việt', 'Sau ĐH II (3/1951) hợp nhất Việt Minh + Liên Việt', 'Củng cố khối đại đoàn kết trong kháng chiến chống Pháp.'],
      },
      {
        label: '20/12/1960',
        cells: ['20/12/1960', 'Mặt trận Dân tộc giải phóng miền Nam VN', 'Đại hội đại biểu tại Tân Lập (Tây Ninh)', 'Chủ tịch đầu tiên: Nguyễn Hữu Thọ (sau thắng lợi Đồng Khởi).'],
      },
      {
        label: '1977 – nay',
        cells: ['Đầu 1977', 'Mặt trận Tổ quốc Việt Nam', 'Đại hội thống nhất các tổ chức mặt trận 2 miền', 'Giữ vai trò giám sát, phản biện xã hội, đại đoàn kết toàn dân.'],
      },
    ],
    examTrapNote:
      'Dễ nhầm nhất: 7/1936 là "Nhân dân phản đế" → 3/1938 là "Dân chủ" → 11/1939 là "Dân tộc phản đế". 5/1941 lập Việt Minh, KHÔNG phải Liên Việt (Liên Việt lập 5/1946 và hợp nhất năm 1951).',
  },
  {
    id: 'cong-nghiep-hoa',
    title: 'Chuyển biến Đường lối Công nghiệp hóa (ĐH III → XIII)',
    subtitle: 'Sự thay đổi từ khóa vàng giữa công nghiệp nặng, nông nghiệp và chuyển đổi số',
    columns: ['Kỳ Đại hội', 'Ưu tiên hàng đầu', 'Cụm từ định nghĩa đặc trưng (hay ra thi)', 'Bối cảnh / Mục tiêu'],
    rows: [
      {
        label: 'Đại hội III (1960)',
        cells: [
          'Đại hội III (1960)',
          'Công nghiệp nặng',
          'Ưu tiên phát triển công nghiệp nặng hợp lý, ĐỒNG THỜI ra sức phát triển nông nghiệp và công nghiệp nhẹ.',
          'Xây dựng cơ sở vật chất bước đầu của CNXH ở miền Bắc.',
        ],
      },
      {
        label: 'Đại hội IV (1976)',
        cells: [
          'Đại hội IV (1976)',
          'Công nghiệp nặng',
          'Ưu tiên phát triển công nghiệp nặng hợp lý TRÊN CƠ SỞ phát triển nông nghiệp và công nghiệp nhẹ.',
          'Tiến hành đồng thời 3 cuộc CM (KH-KT là then chốt).',
        ],
      },
      {
        label: 'Đại hội V (1982)',
        cells: [
          'Đại hội V (1982)',
          'Nông nghiệp',
          'Coi NÔNG NGHIỆP LÀ MẶT TRẬN HÀNG ĐẦU, tập trung hàng tiêu dùng và hàng xuất khẩu.',
          'Phù hợp chặng đường đầu tiên của thời kỳ quá độ.',
        ],
      },
      {
        label: 'Đại hội VI (1986)',
        cells: [
          'Đại hội VI (1986)',
          '3 chương trình kinh tế',
          'Thực hiện 3 chương trình: Lương thực – thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu.',
          'Điều chỉnh mạnh cơ cấu đầu tư, chấm dứt nóng vội làm CN nặng.',
        ],
      },
      {
        label: 'Đại hội VIII (1996)',
        cells: [
          'Đại hội VIII (1996)',
          'Đẩy mạnh CNH–HĐH',
          'Chuyển sang thời kỳ ĐẨY MẠNH CNH, HĐH; nguồn lực con người là yếu tố cơ bản, KH-CN là động lực.',
          'Nước ta đã ra khỏi khủng hoảng KT-XH.',
        ],
      },
      {
        label: 'Đại hội XI–XIII (2011–2021)',
        cells: [
          'Đại hội XI → XIII',
          'Kinh tế tri thức & Chuyển đổi số',
          'CNH–HĐH gắn phát triển kinh tế tri thức, bảo vệ môi trường, đổi mới sáng tạo & chuyển đổi số.',
          '2025: công nghiệp theo hướng hiện đại; 2030: công nghiệp hiện đại.',
        ],
      },
    ],
    examTrapNote:
      'Bẫy câu chữ kinh điển: ĐH III dùng "ĐỒNG THỜI phát triển nông nghiệp và công nghiệp nhẹ"; ĐH IV đổi thành "TRÊN CƠ SỞ phát triển nông nghiệp và công nghiệp nhẹ"; nhưng hỏi "ĐH nào coi nông nghiệp là mặt trận hàng đầu" thì phải chọn ĐH V (1982)!',
  },
  {
    id: 'kttt-kttn',
    title: 'Nhận thức về Kinh tế thị trường & Kinh tế tư nhân (ĐH VI → XIII)',
    subtitle: 'Hành trình từ xóa bao cấp đến thừa nhận KTTN là một động lực quan trọng',
    columns: ['Mốc / Văn kiện', 'Nhận thức mô hình kinh tế', 'Vị thế Kinh tế tư nhân', 'Ghi chú thi trắc nghiệm'],
    rows: [
      {
        label: 'ĐH VI (1986)',
        cells: [
          'Đại hội VI (1986)',
          'Kinh tế hàng hóa nhiều thành phần',
          'Bước đầu thừa nhận sự tồn tại của kinh tế tư bản tư nhân và cá thể.',
          'Chuyển từ kế hoạch hóa tập trung sang hạch toán kinh doanh.',
        ],
      },
      {
        label: 'ĐH IX (2001) & TW5 IX (2002)',
        cells: [
          'ĐH IX (2001) / NQ 14 (2002)',
          'Lần đầu dùng khái niệm "KTTT định hướng XHCN" (6 thành phần)',
          'Là BỘ PHẬN CẤU THÀNH QUAN TRỌNG của nền kinh tế quốc dân.',
          'Từ khóa ĐH IX: "6 thành phần", "bộ phận cấu thành quan trọng".',
        ],
      },
      {
        label: 'ĐH X (2006)',
        cells: [
          'Đại hội X (2006)',
          '5 thành phần kinh tế (Kinh tế nhà nước giữ vai trò chủ đạo)',
          'Là MỘT TRONG NHỮNG ĐỘNG LỰC của nền kinh tế; cho Đảng viên làm KTTN.',
          'Nội hàm KTTN gồm 3 thành tố: cá thể, tiểu chủ, tư bản tư nhân.',
        ],
      },
      {
        label: 'HNTW 5 khóa XII (2017)',
        cells: [
          'NQ 10-NQ/TW (3/6/2017)',
          'Hoàn thiện thể chế KTTT định hướng XHCN hiện đại, hội nhập',
          'Trở thành MỘT ĐỘNG LỰC QUAN TRỌNG của nền kinh tế.',
          'Cũng tại TW5 XII: NQ 11 (KTTT), NQ 12 (cơ cấu lại DNNN).',
        ],
      },
    ],
    examTrapNote:
      'Phân biệt 3 bậc thang vị thế KTTN: ĐH IX (2001) = "bộ phận cấu thành quan trọng" → ĐH X (2006) = "một trong những động lực" (+ Đảng viên được làm) → TW5 khóa XII (2017) = "một động lực quan trọng".',
  },
  {
    id: 'doi-ngoai',
    title: 'Tiến trình Phương châm Đối ngoại qua các Đại hội (VII → XIII)',
    subtitle: '4 cấp độ mở rộng vị thế từ "muốn là bạn" đến "thành viên có trách nhiệm"',
    columns: ['Kỳ Đại hội', 'Phương châm nguyên văn (Từ khóa chốt)', 'Dấu mốc hội nhập gắn liền', 'Ý nghĩa'],
    rows: [
      {
        label: 'Đại hội VII (1991)',
        cells: [
          'Đại hội VII (1991)',
          '"Việt Nam MUỐN LÀ BẠN với tất cả các nước..."',
          'Bình thường hóa TQ (11/1991), Mỹ (7/1995), vào ASEAN (7/1995).',
          'Phá thế bị bao vây cô lập, mở đầu đa phương hóa – đa dạng hóa.',
        ],
      },
      {
        label: 'Đại hội IX (2001)',
        cells: [
          'Đại hội IX (2001)',
          '"Việt Nam SẴN SÀNG LÀ BẠN, LÀ ĐỐI TÁC TIN CẬY..."',
          'Ký Hiệp định thương mại Việt–Mỹ (BTA, có hiệu lực 2001).',
          'Chủ động nâng từ "muốn là bạn" lên "sẵn sàng" và "đối tác tin cậy".',
        ],
      },
      {
        label: 'Đại hội X (2006)',
        cells: [
          'Đại hội X (2006)',
          '"Việt Nam LÀ BẠN, ĐỐI TÁC TIN CẬY... tham gia tích cực hợp tác QT"',
          'APEC 14 (11/2006), gia nhập WTO (11/2006 – 1/2007).',
          'Chuyển từ "sẵn sàng" sang khẳng định vị thế "là bạn" & hội nhập WTO.',
        ],
      },
      {
        label: 'Đại hội XI – XIII (2011–2021)',
        cells: [
          'Đại hội XI → XIII',
          '"Là bạn, đối tác tin cậy và THÀNH VIÊN CÓ TRÁCH NHIỆM của cộng đồng quốc tế"',
          '2 lần làm Ủy viên không thường trực HĐBA LHQ, Chủ tịch ASEAN 2010 & 2020, CPTPP/EVFTA.',
          'Chủ động, tích cực hội nhập quốc tế toàn diện, sâu rộng và nâng tầm đối ngoại đa phương.',
        ],
      },
    ],
    examTrapNote:
      'Chỉ cần nhớ 4 động từ khóa theo đúng thứ tự Đại hội: ĐH VII = "MUỐN là bạn" → ĐH IX = "SẴN SÀNG là bạn, đối tác tin cậy" → ĐH X = "LÀ bạn, đối tác tin cậy" → ĐH XI = thêm "THÀNH VIÊN CÓ TRÁCH NHIỆM".',
  },
  {
    id: 'chien-luoc-my',
    title: '4 Chiến lược Chiến tranh của Mỹ ở miền Nam (1954 – 1975)',
    subtitle: 'Phân biệt âm mưu, lực lượng nòng cốt và thắng lợi đánh bại từng chiến lược',
    columns: ['Chiến lược & Thời gian', 'Lực lượng & Biện pháp điển hình', 'Chủ trương đáp trả của Đảng', 'Thắng lợi đánh bại'],
    rows: [
      {
        label: '1. Chiến tranh đơn phương (1954–1960)',
        cells: [
          'Chiến tranh đơn phương (1954–1960)',
          'Chính quyền Ngô Đình Diệm + viện trợ Mỹ; "tố cộng, diệt cộng", Luật 10/59.',
          'HNTW 15 (1/1959) dùng bạo lực CM; mở Đường 559 & 759.',
          'Phong trào ĐỒNG KHỞI (1960, Bến Tre); lập MTDTGP miền Nam (20/12/1960).',
        ],
      },
      {
        label: '2. Chiến tranh đặc biệt (1961–1965)',
        cells: [
          'Chiến tranh đặc biệt (1961–1965)',
          'Cố vấn/vũ khí Mỹ + quân Sài Gòn; "Ấp chiến lược", "trực thăng vận, thiết xa vận".',
          'HN BCT (1961–1962): 3 vùng chiến lược, 3 mũi giáp công; lập TW Cục miền Nam.',
          'Ấp Bắc (1963) → BÌNH GIÃ, AN LÃO, Ba Gia, Đồng Xoài (1964–1965).',
        ],
      },
      {
        label: '3. Chiến tranh cục bộ (1965–1968)',
        cells: [
          'Chiến tranh cục bộ (1965–1968)',
          'Quân viễn chinh Mỹ (>50 vạn) + đồng minh + quân SG; kết hợp phá hoại miền Bắc lần 1.',
          'HNTW 11 & 12 (1965); HN BCT (12/1967) & HNTW 14 (1/1968).',
          'Núi Thành, Vạn Tường (1965), bẻ gãy 2 mùa khô → TẾT MẬU THÂN (1968).',
        ],
      },
      {
        label: '4. Việt Nam hóa chiến tranh (1969–1973/1975)',
        cells: [
          'Việt Nam hóa & Đông Dương hóa (1969–1973)',
          'Rút dần bộ binh Mỹ, dùng quân Sài Gòn + hỏa lực không quân/hải quân Mỹ; đánh B52 (1972).',
          'HNTW 18 (1970) lấy nông thôn làm hướng chính; HNTW 21 (7/1973); HN BCT (1974–1975).',
          'Lam Sơn 719 (1971), Tiến công 1972, Điện Biên Phủ trên không → Paris (1973) & XUÂN 1975.',
        ],
      },
    ],
    examTrapNote:
      'Lưu ý câu đồng đề NH614: hỏi "Chiến thắng làm phá sản hoàn toàn Chiến tranh đặc biệt Đông Xuân 1964–1965" vừa có câu chốt BÌNH GIÃ (Q401), vừa có câu chốt AN LÃO (Q404). Còn VẠN TƯỜNG (8/1965) là chống "Chiến tranh cục bộ".',
  },
];
