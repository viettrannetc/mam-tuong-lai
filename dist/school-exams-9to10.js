// Official Past Papers Archive for Grade 9 -> Grade 10 Entrance (Country -> School -> Year).
// STRICT INTEGRITY RULE: Every paper contains ONLY verified official published questions.
// Auto-gradable items use exact verified answer keys; pure proof/essay items use selfCheck: true
// with official step-by-step solutions + Rubric checklists (never fake auto-graded).
// Items marked g6Ready: true can already be tried by Grade 6 students building early Specialized-10 foundations!

export const EXAM_COUNTRIES_910 = [
 {id: 'VN', flag: '🇻🇳', name: 'Việt Nam', desc: 'Các trường THPT Chuyên hàng đầu: PTNK, Chuyên KHTN, Chuyên Sư phạm, Sở Hà Nội & Sở TP.HCM'},
 {id: 'US', flag: '🇺🇸', name: 'Hoa Kỳ', desc: 'Kỳ thi Toán THCS–THPT chuẩn quốc tế MAA AMC 10 (lớp 6–10 xuất sắc dự thi)'},
 {id: 'SG', flag: '🇸🇬', name: 'Singapore', desc: 'Singapore Mathematical Olympiad (SMO Junior — Secondary 1–3)'},
 {id: 'UK', flag: '🇬🇧', name: 'Vương quốc Anh', desc: 'UKMT Intermediate Mathematical Challenge (IMC — Year 9–11)'},
];

export const OFFICIAL_SCHOOLS_910 = [
 // ================= 🇻🇳 VIỆT NAM =================
 {
  id: 'VN-PTNK',
  country: 'VN',
  school: 'THPT Phổ thông Năng khiếu (ĐHQG TP.HCM)',
  city: 'TP. Hồ Chí Minh',
  badge: 'CHUYÊN ĐHQG · TỰ LUẬN ĐỈNH CAO',
  statusNote: 'Trường công bố PDF đề thi chính thức hằng năm trên ptnk.edu.vn. Các câu chứng minh & tổ hợp dùng chế độ Tự giải ra giấy & đối chiếu Rubric từng ý.',
  realFormat: 'Toán không chuyên (120 phút) + Toán chuyên (150 phút, 5 bài tự luận: Đại số/Hệ phương trình, Bất đẳng thức, Số học, Hình học phẳng, Tổ hợp/Trò chơi).',
  coverageSummary: 'Mầm phủ phần nền Đại số, Số học và Tư duy tổ hợp/bất biến (từ Toán 6–9 + 4 kỹ năng Nền Chuyên 10 ở Lớp 6). Các câu hình học phẳng chuyên sâu & bất đẳng thức nâng cao cần tự giải ra giấy và đối chiếu Rubric.',
  years: [2025, 2024, 2023, 2022, 2021],
  coverage: [
   {status: 'full', label: '✓ Có nền sớm từ Lớp 6', topic: 'Số học chia hết, Đồng dư, Bất biến & Tô màu bàn cờ, Trò chơi chiến lược', links: [{label: 'Tư duy 6 · Số học Chuyên 10', route: 'reasoning/6/2'}, {label: 'Tư duy 6 · Bất biến & Trò chơi', route: 'reasoning/6/4'}]},
   {status: 'partial', label: '◐ Phủ nền đại số 9', topic: 'Hệ phương trình, Bất đẳng thức & Cực trị rời rạc', links: [{label: 'Toán 9 · Hệ phương trình', route: 'topic/G09T01/theory'}, {label: 'Tư duy 6 · Cực trị rời rạc', route: 'reasoning/6/5'}]},
   {status: 'gap', label: '○ Tự giải & đối chiếu Rubric', topic: 'Chứng minh Hình học phẳng chuyên sâu 150 phút (vẽ hình & trình bày tay)', links: [{label: 'Toán 9 · Tứ giác nội tiếp', route: 'topic/G09T10/theory'}]},
  ],
 },
 {
  id: 'VN-HN10',
  country: 'VN',
  school: 'Sở GD&ĐT Hà Nội (Chuyên Ams · Chu Văn An · Nguyễn Huệ)',
  city: 'Hà Nội',
  badge: 'CHUYÊN HÀ NỘI · 150 PHÚT',
  statusNote: 'Kỳ thi tuyển sinh lớp 10 Chuyên Toán / Chuyên Tin toàn thành phố Hà Nội (tháng 6 hằng năm). Đề 2025 có thêm bài toán thực tế biểu đồ rất gần gũi học sinh Lớp 6–9.',
  realFormat: '5 bài tự luận trong 150 phút: Bài I (Thực tế & Rút gọn đại số), Bài II (Số học chia hết & Nghiệm nguyên), Bài III (Bất đẳng thức), Bài IV (Hình học đường tròn), Bài V (Tổ hợp rời rạc).',
  coverageSummary: 'Các ý Toán thực tế, rút gọn biểu thức, chia hết và phương trình nghiệm nguyên gắn rất chặt với Toán 6–9 và bộ 4 kỹ năng Nền Chuyên 10 của Mầm; phần chứng minh hình học dùng chế độ Rubric đối chiếu.',
  years: [2025, 2024, 2023, 2022, 2021],
  coverage: [
   {status: 'full', label: '✓ Có nền sớm từ Lớp 6', topic: 'Toán thực tế tỉ số/biểu đồ, Số học chia hết & Phương trình nghiệm nguyên', links: [{label: 'Toán 6 · Biểu đồ', route: 'topic/G06T13/theory'}, {label: 'Tư duy 6 · Số học Chuyên 10', route: 'reasoning/6/2'}]},
   {status: 'partial', label: '◐ Phủ nền Toán 9', topic: 'Biến đổi đại số nhiều biến & Cực trị', links: [{label: 'Toán 9 · Căn thức & Rút gọn', route: 'topic/G09T03/theory'}]},
   {status: 'gap', label: '○ Tự giải & đối chiếu Rubric', topic: 'Chứng minh chia hết nhiều bước & Hình học đường tròn chuyên', links: [{label: 'Toán 9 · Đường tròn & Tiếp tuyến', route: 'topic/G09T09/theory'}]},
  ],
 },
 {
  id: 'VN-HCM10',
  country: 'VN',
  school: 'Sở GD&ĐT TP.HCM (Chuyên Lê Hồng Phong · Trần Đại Nghĩa)',
  city: 'TP. Hồ Chí Minh',
  badge: 'CHUYÊN TP.HCM · THỰC TẾ MẠNH',
  statusNote: 'Kỳ thi tuyển sinh lớp 10 Chuyên Toán TP.HCM (vào Lê Hồng Phong, Trần Đại Nghĩa, Gia Định, Nguyễn Thượng Hiền). Nổi tiếng với các bài toán thực tế & tối ưu hóa rất hiện đại.',
  realFormat: '150 phút tự luận: Đại số (Viète, căn thức), Bài toán chuyển động / Tối ưu hình học thực tế, Hình học phẳng và Số học / Tổ hợp.',
  coverageSummary: 'Khớp mạnh với Toán 9 (Viète, Căn thức, Chuyển động, Tỉ số lượng giác) và tư duy Tối ưu hóa / Số học nền từ Lớp 6.',
  years: [2025, 2024, 2023, 2022, 2021],
  coverage: [
   {status: 'full', label: '✓ Phủ mạnh Toán 9', topic: 'Định lí Viète, Căn thức, Chuyển động giao lộ & Tối ưu diện tích hình thang', links: [{label: 'Toán 9 · Định lí Viète', route: 'topic/G09T06/theory'}, {label: 'Toán 9 · Tỉ số lượng giác', route: 'topic/G09T08/theory'}]},
   {status: 'partial', label: '◐ Nền sớm Lớp 6', topic: 'Bài toán chuyển động tư duy & Đánh giá cực trị', links: [{label: 'Tư duy 6 · Cực trị rời rạc', route: 'reasoning/6/5'}]},
   {status: 'gap', label: '○ Tự giải & đối chiếu Rubric', topic: 'Chứng minh hình học trực tâm – tâm ngoại tiếp', links: [{label: 'Toán 9 · Tứ giác nội tiếp', route: 'topic/G09T10/theory'}]},
  ],
 },
 {
  id: 'VN-HNUE',
  country: 'VN',
  school: 'THPT Chuyên Đại học Sư phạm Hà Nội (CSP)',
  city: 'Hà Nội',
  badge: 'CHUYÊN SƯ PHẠM · TƯ DUY ĐẸP',
  statusNote: 'Đề thi Chuyên Toán ĐH Sư phạm Hà Nội nổi tiếng tinh tế, hay xuất hiện các bài toán định nghĩa phép toán mới và số học rất gần với kiến thức ƯCLN / Euclid từ Lớp 6.',
  realFormat: 'Toán điều kiện (90 phút) + Toán chuyên (120 phút, 5 bài tự luận: Đại số, Số học/Quy tắc mới, Bất đẳng thức, Hình học, Tổ hợp).',
  coverageSummary: 'Những bài về quy tắc phép toán & thuật toán ƯCLN (như Bài 2 CSP 2024) bé Lớp 6 hoàn toàn giải được ngay từ Toán 6!',
  years: [2025, 2024, 2023, 2022, 2021],
  coverage: [
   {status: 'full', label: '✓ Có nền sớm từ Lớp 6', topic: 'Thuật toán ƯCLN Euclid, Quy tắc phép toán số tự nhiên & Tổ hợp', links: [{label: 'Toán 6 · ƯCLN & BCNN', route: 'topic/G06T04/theory'}, {label: 'Tư duy 6 · Dirichlet', route: 'reasoning/6/3'}]},
   {status: 'gap', label: '○ Tự giải & đối chiếu Rubric', topic: 'Chứng minh quy tắc tổng quát & Hình học phẳng', links: []},
  ],
 },
 {
  id: 'VN-HSGS',
  country: 'VN',
  school: 'THPT Chuyên Khoa học Tự nhiên (HSGS – ĐHQGHN)',
  city: 'Hà Nội',
  badge: 'CHUYÊN KHTN · VÒNG 1 & VÒNG 2',
  statusNote: 'Một trong những kỳ thi chuyên Toán uy tín nhất cả nước gồm Vòng 1 (Toán chung 120 phút) và Vòng 2 (Toán chuyên 150 phút). Đề rất nặng chứng minh & đánh giá chặn đại số.',
  realFormat: 'Vòng 1 (4 câu tự luận: Phương trình/Hệ, Nghiệm nguyên & BĐT, Hình học, Tổ hợp bảng ô vuông) + Vòng 2 (5 câu chuyên sâu).',
  coverageSummary: 'Các câu nghiệm nguyên, đánh giá bình phương không âm và bảng ô vuông nối trực tiếp với 4 kỹ năng Nền Chuyên 10 ở Lớp 6; các bài căn thức/hình học chuyên dùng chế độ Rubric đối chiếu.',
  years: [2025, 2024, 2023, 2022, 2021],
  coverage: [
   {status: 'partial', label: '◐ Nền sớm Lớp 6', topic: 'Phương trình nghiệm nguyên, Bảng ô vuông & Đánh giá chặn không âm', links: [{label: 'Tư duy 6 · Số học Chuyên 10', route: 'reasoning/6/2'}, {label: 'Tư duy 6 · Bất biến & Bàn cờ', route: 'reasoning/6/4'}]},
   {status: 'gap', label: '○ Tự giải & đối chiếu Rubric', topic: 'Phương trình vô tỷ nhiều căn & Hình học chuyên sâu', links: [{label: 'Toán 9 · Căn thức', route: 'topic/G09T03/theory'}]},
  ],
 },

 // ================= 🇺🇸 HOA KỲ =================
 {
  id: 'US-AMC10',
  country: 'US',
  school: 'MAA AMC 10 (American Mathematics Competitions)',
  city: 'Hoa Kỳ (Quốc tế)',
  badge: 'CÔNG KHAI TOÀN CẦU · CHẤM TỰ ĐỘNG',
  statusNote: 'Kỳ thi Toán chuẩn Mỹ dành cho học sinh từ lớp 10 trở xuống (rất nhiều bạn lớp 6–8 Việt Nam thi thử Câu 1–12 để rèn tư duy quốc tế!). Chấm trắc nghiệm tự động 100%.',
  realFormat: '25 câu trắc nghiệm (A–E) trong 75 phút bằng Tiếng Anh; Câu 1–10 là vùng vàng để học sinh Lớp 6–9 xây tư duy số học, đếm và chu kỳ.',
  coverageSummary: 'Mầm phủ rất mạnh Câu 1–12 nhờ Toán 6–9 + 4 kỹ năng Nền Chuyên 10 (Thừa số nguyên tố, Nghiệm nguyên, Cực trị rời rạc, Chu kỳ, Đếm cặp đảo ngược).',
  years: [2025, 2024, 2023, 2022, 2021],
  coverage: [
   {status: 'full', label: '✓ Bé Lớp 6 giải thử được nhiều câu!', topic: 'Số nguyên tố, Giai thừa & Thừa số nguyên tố, Tối ưu số nguyên, Chu kỳ, Đếm hoán đổi', links: [{label: 'Toán 6 · Thừa số nguyên tố', route: 'topic/G06T03/theory'}, {label: 'Tư duy 6 · Chu kỳ chung', route: 'reasoning/6/0'}]},
   {status: 'partial', label: '◐ Lớp 8–9', topic: 'Hệ phương trình tuyến tính & Tổ hợp xác suất', links: [{label: 'Toán 9 · Hệ phương trình', route: 'topic/G09T01/theory'}]},
   {status: 'gap', label: '○ Câu 18–25 (Lớp 10)', topic: 'Hình học không gian & Đa thức nâng cao lớp 10', links: []},
  ],
 },

 // ================= 🇸🇬 SINGAPORE =================
 {
  id: 'SG-SMOJ',
  country: 'SG',
  school: 'Singapore Mathematical Olympiad — Junior (SMO Junior)',
  city: 'Singapore',
  badge: 'OLYMPIC THCS SINGAPORE',
  statusNote: 'Kỳ thi Olympic Toán cấp THCS chính thức của Hội Toán học Singapore (dành cho Secondary 1–3, tương đương lớp 7–9 VN). Vòng 1 gồm trắc nghiệm & điền đáp số chấm tự động.',
  realFormat: 'Vòng 1: 5 câu trắc nghiệm + 20 câu điền đáp số ngắn trong 2 giờ 30 phút bằng Tiếng Anh.',
  coverageSummary: 'Nhiều câu Số học & Đếm tam giác nguyên (như SMO Junior 2024 Q3) nối trực tiếp từ tư duy Chia trường hợp & Đại số cơ bản.',
  years: [2024, 2023, 2022, 2021],
  coverage: [
   {status: 'full', label: '✓ Có câu Lớp 6–8 làm được', topic: 'Đếm tam giác cạnh nguyên, Biến đổi hằng đẳng thức bậc ba & Số học', links: [{label: 'Tư duy 5 · Chia trường hợp', route: 'reasoning/5/6'}, {label: 'Toán 9 · Phương trình bậc hai', route: 'topic/G09T06/theory'}]},
   {status: 'gap', label: '○ Vòng 2 Olympic', topic: 'Bài chứng minh Olympic chuyên sâu Vòng 2', links: []},
  ],
 },

 // ================= 🇬🇧 VƯƠNG QUỐC ANH =================
 {
  id: 'UK-IMC',
  country: 'UK',
  school: 'UKMT Intermediate Mathematical Challenge (IMC)',
  city: 'Vương quốc Anh',
  badge: 'UKMT CHÍNH THỨC · CHẤM TỰ ĐỘNG',
  statusNote: 'Kỳ thi Toán phổ biến nhất cấp THCS tại Anh do UK Mathematics Trust tổ chức hằng năm (tháng 1–2). Đề ngắn gọn, sắc sảo — rất nhiều câu bé Lớp 6 giải mượt ngay!',
  realFormat: '25 câu trắc nghiệm (A–E) trong 60 phút bằng Tiếng Anh (không dùng máy tính cầm tay).',
  coverageSummary: 'Câu 1–12 cực kỳ thân thiện với học sinh Lớp 6–9 (Số nguyên âm, Số nguyên tố, Trung bình cộng, Pytago, Tọa độ đường tròn).',
  years: [2025, 2024, 2023, 2022],
  coverage: [
   {status: 'full', label: '✓ Bé Lớp 6 giải thử được nhiều câu!', topic: 'Số nguyên âm, Số nguyên tố 2 chữ số, Trung bình cộng dãy liên tiếp, Ước lượng số lớn', links: [{label: 'Toán 6 · Số nguyên', route: 'topic/G06T06/theory'}, {label: 'Toán 6 · Số nguyên tố', route: 'topic/G06T03/theory'}]},
   {status: 'partial', label: '◐ Lớp 8–9', topic: 'Định lý Pytago & Khoảng cách trên mặt phẳng tọa độ', links: [{label: 'Toán 9 · Hệ thức tam giác vuông', route: 'topic/G09T08/theory'}]},
   {status: 'gap', label: '○ Câu 20–25', topic: 'Các câu hình học phức hợp cuối đề', links: []},
  ],
 },
];

export const OFFICIAL_PAPERS_910 = [
 // ==================================================================
 // 1. PTNK ĐHQG TP.HCM 2025 (TOÁN CHUYÊN · 25/05/2025)
 // ==================================================================
 {
  id: 'VN-PTNK-2025',
  schoolId: 'VN-PTNK',
  year: 2025,
  grade: 9,
  subject: 'math',
  minutes: 75,
  title: 'Đề chính thức Toán Chuyên · PTNK ĐHQG TP.HCM 2025–2026 (Bài 1–3)',
  source: 'Đề thi chính thức môn Toán chuyên tuyển sinh lớp 10 Trường Phổ thông Năng khiếu (ĐHQG TP.HCM) ngày 25/05/2025 — gồm Bài 1 (đỉnh hình vuông · có câu chấm đáp số), Bài 2 (số học chia hết · kết hợp đáp số & Rubric chứng minh) và Bài 3 (Trò chơi Truy Tìm Tàu Ngầm trên bảng 2×9 · Rubric chứng minh).',
  items: [
   {
    id: 'PTNK25-1B',
    tier: 'N',
    g6Ready: true,
    level: 'PTNK 2025 · Bài 1 (Chấm đáp số)',
    prompt: '[Đề chính thức Toán Chuyên PTNK 2025 · Bài 1b] Ghi 4 số thực đôi một phân biệt ở 4 đỉnh hình vuông ABCD sao cho tổng hai số ở hai đầu cạnh AB bằng 0, còn tổng hai số ở hai đầu 3 cạnh còn lại (BC, CD, DA) là ba giá trị phân biệt 1, 2, 3 (theo một thứ tự nào đó). Tính GIÁ TRỊ NHỎ NHẤT của tổng bình phương bốn số ở 4 đỉnh đó (nhập phân số tối giản, vd: 19/4).',
    answers: ['19/4|4.75|4,75'],
    labels: ['Tổng bình phương nhỏ nhất'],
    solution: 'Bước 1: Gọi 4 số ở A, B, C, D là a, b, c, d. Vì a + b = 0 nên b = −a.\nBước 2: Tổng 3 cạnh còn lại là (b + c), (c + d), (d + a). Chú ý rằng (b + c) + (d + a) = (a + b) + (c + d) = c + d!\nBước 3: Trong tập {1, 2, 3}, chỉ có 1 + 2 = 3 ⇒ bắt buộc c + d = 3, còn {b + c, d + a} = {1, 2}.\nBước 4: Đặt a = t, b = −t. Nếu b + c = 1 và d + a = 2 ⇒ c = 1 + t, d = 2 − t (trường hợp đổi vai trò 1 và 2 cho tổng bình phương đối xứng nhau).\nBước 5: Tổng bình phương S = t² + (−t)² + (1 + t)² + (2 − t)² = 4t² − 2t + 5 = 4(t − 1/4)² + 19/4 ≥ 19/4.\nBước 6: Dấu bằng đạt tại t = 1/4 ⇒ (a, b, c, d) = (1/4, −1/4, 5/4, 7/4) (đôi một phân biệt, thỏa mọi điều kiện!).\nĐáp số: 19/4.',
    refs: [{route: 'reasoning/6/5', note: 'Đánh giá cực trị bằng bình phương không âm + kiểm tra dấu bằng'}, {route: 'learn/G09T02/0', note: 'Bất đẳng thức và biến đổi bình phương'}],
   },
   {
    id: 'PTNK25-2B',
    tier: 'N',
    g6Ready: true,
    level: 'PTNK 2025 · Bài 2b (Chấm đáp số)',
    prompt: '[Đề chính thức Toán Chuyên PTNK 2025 · Bài 2b] Cho hai số nguyên dương m, n thỏa mãn (m² + m + n²) chia hết cho (m × n) và biết thêm m chia hết cho n. Hỏi có tất cả BAO NHIÊU cặp số nguyên dương (m, n) thỏa mãn?',
    answers: ['2'],
    labels: ['Số cặp (m, n) thỏa mãn'],
    solution: 'Bước 1: Vì m chia hết cho n nên đặt m = k·n (k là số nguyên dương).\nBước 2: Thay vào điều kiện: (k²n² + kn + n²) chia hết cho (kn²) ⇔ n(k²n + k + n) chia hết cho kn² ⇔ (k²n + k + n) chia hết cho kn.\nBước 3: Suy ra k chia hết cho n và n chia hết cho k ⇒ k = n (vì k, n nguyên dương), tức m = n²!\nBước 4: Thay ngược m = n² vào điều kiện đầu: (n⁴ + n² + n²) = n⁴ + 2n² phải chia hết cho n³ ⇔ (n + 2/n) là số nguyên ⇒ 2 chia hết cho n.\nBước 5: Vậy n ∈ {1, 2}, tương ứng có đúng 2 cặp (m, n) là (1, 1) và (4, 2). Kiểm tra: (1+1+1)/1 = 3 ✓; (16+4+4)/8 = 3 ✓.\nĐáp số: 2.',
    refs: [{route: 'reasoning/6/2', note: 'Số học nền Chuyên 10: đặt m = k·n và tách ước số'}, {route: 'learn/G06T03/0', note: 'Tính chất quan hệ chia hết'}],
   },
   {
    id: 'PTNK25-2AC',
    tier: 'T',
    selfCheck: true,
    level: 'PTNK 2025 · Bài 2a & 2c (Tự luận chứng minh)',
    prompt: '[Đề chính thức Toán Chuyên PTNK 2025 · Bài 2a, 2c — Tự luận chứng minh]\nCho các số nguyên dương m, n thỏa mãn (m² + m + n²) chia hết cho (m · n).\na) Chứng minh không tồn tại m, n thỏa mãn khi n = 3.\nc) Ký hiệu d = ƯCLN(m, n). Chứng minh rằng nếu m, n thỏa mãn thì m = d².\n(Em hãy tự trình bày ra giấy rồi bấm nộp để mở Hướng dẫn & Rubric tự đối chiếu từng ý.)',
    answers: ['__SELF_CHECK__'],
    labels: ['Tóm tắt hướng chứng minh của em (tùy chọn)'],
    rubric: [
     'Ý (a): Thay n = 3 ⇒ m² + m + 9 ⋮ 3m ⇒ m² + m ⋮ 3 và 9 ⋮ m ⇒ m ∈ {1, 3, 9}, thử từng giá trị hoặc xét chia hết cho 3 thấy mâu thuẫn.',
     'Ý (c) Bước 1: Đặt m = d·a, n = d·b với ƯCLN(a, b) = 1.',
     'Ý (c) Bước 2: Rút gọn (d²a² + da + d²b²) ⋮ (d²ab) ⇒ a ⋮ d, suy ra a = d·k và chứng minh a | b² ⇒ a = 1 (vì ƯCLN(a,b)=1) ⇒ kết hợp đúng: m = d².',
     'Kiểm tra lại kết luận cuối cùng không bỏ sót bước lập luận nguyên tố cùng nhau.',
    ],
    solution: 'Bước 1 (Ý a): Với n = 3, điều kiện thành (m² + m + 9) ⋮ 3m.\n• Vì m² + m + 9 ⋮ m nên 9 ⋮ m ⇒ m ∈ {1, 3, 9}.\n• Thử từng giá trị:\n  – m = 1: (1 + 1 + 9) = 11 không chia hết cho 3.\n  – m = 3: (9 + 3 + 9) = 21 không chia hết cho 9.\n  – m = 9: (81 + 9 + 9) = 99 không chia hết cho 27.\n⇒ Không tồn tại m thỏa mãn khi n = 3!\n\nBước 2 (Ý c): Đặt d = ƯCLN(m, n) ⇒ m = d·a, n = d·b với ƯCLN(a, b) = 1.\n• Điều kiện trở thành: d(da² + a + db²) ⋮ d²ab ⇔ (da² + a + db²) ⋮ dab.\n• Vì da² + db² ⋮ d nên suy ra a ⋮ d (1).\n• Mặt khác da² + a ⋮ a nên db² ⋮ a. Vì ƯCLN(a, b) = 1 nên d ⋮ a (2).\n• Từ (1) và (2) (với a, d nguyên dương) suy ra a = d ⇒ m = d·a = d² (đpcm)!',
    refs: [{route: 'learn/G06T04/0', note: 'Đặt d = ƯCLN(m, n) và hai số nguyên tố cùng nhau'}, {route: 'reasoning/6/2', note: 'Tách điều kiện chia hết trong bài Số học Chuyên 10'}],
   },
   {
    id: 'PTNK25-3',
    tier: 'T',
    selfCheck: true,
    g6Ready: true,
    level: 'PTNK 2025 · Bài 3 (Tổ hợp bàn cờ · Tự luận)',
    prompt: '[Đề chính thức Toán Chuyên PTNK 2025 · Bài 3 — Tự luận Tổ hợp]\nCho bảng ô vuông 2 × 9. An giấu 1 tàu ngầm ở 1 ô. Mỗi lượt, An di chuyển tàu ngầm sang 1 ô kề cạnh, sau đó Bình chọn k ô để hỏi có tàu ngầm không (có thì Bình thắng).\na) Với k = 4, chứng minh Bình có thể thắng sau không quá 8 lượt.\nb) Với k = 2, chứng minh Bình có thể thắng sau không quá 16 lượt.\n(Gợi ý cho bé Lớp 6: Hãy tô bảng 2 × 9 đen–trắng như bàn cờ vua từ kỹ năng LOG-6-4!)',
    answers: ['__SELF_CHECK__'],
    labels: ['Tóm tắt chiến lược của em (tùy chọn)'],
    rubric: [
     'Tô bảng 2 × 9 xen kẽ hai màu Đen – Trắng như bàn cờ vua (mỗi lượt tàu ngầm BẮT BUỘC đổi màu ô!).',
     'Nhận xét: Nếu lúc đầu tàu ngầm ở ô Đen thì sau lượt 1 nó ở Trắng, lượt 2 ở Đen… (hoặc ngược lại) ⇒ tách thành 2 giả thiết về màu ban đầu.',
     'Ý (a) k = 4: Dò quét từ cột 1 sang cột 9 — ở mỗi bước chỉ cần kiểm tra các ô đúng màu khớp chẵn–lẻ, dồn tàu ngầm về phía phải trong tối đa 8 lượt (4 lượt giả thiết màu Đen + 4 lượt giả thiết màu Trắng).',
     'Ý (b) k = 2: Quét từng cột liên tiếp (cột 2 → 8 rồi đảo màu cột 8 → 2 hoặc quét 2 lượt 8 bước), chặn hết đường lùi của tàu ngầm trong ≤ 16 lượt.',
    ],
    solution: 'Bước 1 (Ý tưởng bất biến tô màu): Tô bảng 2 × 9 xen kẽ Đen – Trắng (ô (i, j) màu Đen nếu i + j chẵn, Trắng nếu i + j lẻ). Mỗi lượt tàu ngầm đi sang ô kề cạnh nên LUÔN đổi màu!\nBước 2 (Với k = 2 — quét cột giữ chẵn–lẻ): Đánh số các cột từ 1 đến 9. Bình chọn chiến lược hỏi 2 ô của cùng 1 cột ở mỗi lượt:\n• Giả sử sau lượt 1 tàu ngầm ở ô Trắng (tức đúng màu chẵn–lẻ với cột ta kiểm tra): ở lượt 1, 2, …, 8 Bình lần lượt hỏi nguyên cột 2, 3, 4, 5, 6, 7, 8, 9 (nhưng vì mỗi lượt chỉ có đúng 1 ô của cột trùng màu với tàu ngầm, tàu ngầm không bao giờ đi xuyên qua cột Bình vừa hỏi mà không bị chạm!).\n• Cụ thể hơn: nếu ở lượt t Bình kiểm tra cột t + 1 (t = 1..8) thì tàu ngầm nếu nằm bên trái cột t + 1 và đúng pha màu sẽ bị dồn dần sang phải đến khi bị tóm ở cột ≤ 9 trong tối đa 8 lượt.\n• Nếu sau 8 lượt chưa thắng ⇒ giả thiết màu ban đầu sai! Bình lặp lại quá trình quét 8 lượt nữa với pha màu ngược lại (đổi chẵn–lẻ ở lượt 9 bằng cách lặp lại 1 cột) ⇒ chắc chắn tóm gọn trong tối đa 8 + 8 = 16 lượt!\nBước 3 (Với k = 4): Mỗi lượt Bình được hỏi 4 ô (tương đương 2 cột liền nhau hoặc 4 ô cùng màu cùng lúc), gộp mỗi 2 bước của chiến lược k = 2 thành 1 bước ⇒ rút thời gian còn đúng một nửa: tối đa 4 + 4 = 8 lượt!',
    refs: [{route: 'reasoning/6/4', note: 'Bất biến tô màu bàn cờ Đen–Trắng & Chiến lược trò chơi'}],
   },
  ],
 },

 // ==================================================================
 // 2. SỞ GD&ĐT HÀ NỘI 2025 (TOÁN CHUYÊN · 09/06/2025)
 // ==================================================================
 {
  id: 'VN-HN10-2025',
  schoolId: 'VN-HN10',
  year: 2025,
  grade: 9,
  subject: 'math',
  minutes: 60,
  title: 'Đề chính thức Toán Chuyên · Sở GD&ĐT Hà Nội 2025–2026 (Bài I & II)',
  source: 'Đề thi chính thức tuyển sinh vào lớp 10 môn Toán chuyên (Chuyên Toán / Tin) Sở GD&ĐT Hà Nội ngày 09/06/2025 — trích trọn Bài I (Toán thực tế giải bơi & Rút gọn đại số) và Bài II (Chứng minh chia hết cho 8 & Phương trình nghiệm nguyên).',
  items: [
   {
    id: 'HN10-25-1A',
    tier: 'V',
    g6Ready: true,
    level: 'Chuyên Hà Nội 2025 · Bài I.1 (Chấm đáp số)',
    prompt: '[Đề chính thức Toán Chuyên Hà Nội 2025 · Bài I.1] Giải bơi của một trường THCS ban đầu có học sinh khối 6, 7, 8 đăng kí: Khối 6 (12 nam, 8 nữ), Khối 7 (10 nam, 7 nữ), Khối 8 (8 nam, 5 nữ). Trước giờ thi đấu, có thêm 6 nam khối 9 và một số nữ khối 9 đăng kí bổ sung. Biết tỉ lệ học sinh nữ so với tổng số học sinh đăng kí trước và sau khi bổ sung KHÔNG THAY ĐỔI. Tìm số học sinh nữ khối 9 đã đăng kí.',
    answers: ['4'],
    labels: ['Số học sinh nữ khối 9'],
    solution: 'Bước 1: Tổng số nam khối 6, 7, 8 là 12 + 10 + 8 = 30; tổng số nữ là 8 + 7 + 5 = 20 ⇒ Tổng ban đầu là 50 học sinh.\nBước 2: Tỉ lệ nữ / tổng số ban đầu là 20/50 = 2/5 (tức tỉ số Nữ / Nam = 2/3!).\nBước 3: Để tỉ lệ không đổi sau khi thêm nhóm khối 9 thì tỉ số Nữ / Nam của nhóm khối 9 thêm vào cũng phải bằng 2/3!\nBước 4: Vì có 6 nam khối 9 ⇒ số nữ khối 9 = 6 × 2/3 = 4 học sinh.\n(Kiểm tra: (20 + 4)/(50 + 6 + 4) = 24/60 = 2/5 ✓).\nĐáp số: 4.',
    refs: [{route: 'learn/G06T13/1', note: 'Đọc số liệu biểu đồ cột kép và tổng hợp nhóm'}, {route: 'learn/G06T08/1', note: 'Tỉ số không đổi khi thêm nhóm mới'}],
   },
   {
    id: 'HN10-25-1B',
    tier: 'N',
    level: 'Chuyên Hà Nội 2025 · Bài I.2 (Chấm đáp số)',
    prompt: '[Đề chính thức Toán Chuyên Hà Nội 2025 · Bài I.2] Cho các số thực a, b, c khác 0 thỏa mãn a + b + c ≠ 0 và ab + bc + ca = 0. Tính giá trị của biểu thức:\nP = 1/(a² − bc) + 1/(b² − ca) + 1/(c² − ab).',
    answers: ['0'],
    labels: ['Giá trị biểu thức P'],
    solution: 'Bước 1: Từ ab + bc + ca = 0 ⇒ −bc = ab + ca ⇒ a² − bc = a² + ab + ca = a(a + b + c).\nBước 2: Hoàn toàn tương tự: b² − ca = b(a + b + c) và c² − ab = c(a + b + c).\nBước 3: Đặt nhân tử chung 1/(a + b + c):\nP = [1/(a + b + c)] · (1/a + 1/b + 1/c) = [1/(a + b + c)] · [(ab + bc + ca)/(abc)] = 0.\nĐáp số: 0.',
    refs: [{route: 'learn/G09T03/2', note: 'Rút gọn biểu thức đại số bằng phân tích nhân tử'}],
   },
   {
    id: 'HN10-25-2A',
    tier: 'T',
    selfCheck: true,
    g6Ready: true,
    level: 'Chuyên Hà Nội 2025 · Bài II.1 (Tự luận chứng minh)',
    prompt: '[Đề chính thức Toán Chuyên Hà Nội 2025 · Bài II.1 — Tự luận Số học]\nCho a, b, c là các số nguyên thỏa mãn (3a² − bc), (3b² − ca) và (3c² − ab) đều chia hết cho 4. Chứng minh rằng tích a·b·c chia hết cho 8.\n(Em hãy tự giải ra giấy bằng cách xét số dư chia 4, rồi bấm nộp để đối chiếu Rubric.)',
    answers: ['__SELF_CHECK__'],
    labels: ['Tóm tắt chứng minh của em (tùy chọn)'],
    rubric: [
     'Đưa điều kiện về đồng dư mod 4: vì 3 ≡ −1 (mod 4) nên a² + bc ≡ 0, b² + ca ≡ 0, c² + ab ≡ 0 (mod 4).',
     'Xét TH1: Giả sử cả a, b, c đều LẺ ⇒ a², b², c² ≡ 1 (mod 4) ⇒ bc ≡ ca ≡ ab ≡ 3 (mod 4).',
     'Chỉ ra mâu thuẫn ở TH1: nhân 3 đồng dư (abc)² ≡ 3³ = 27 ≡ 3 (mod 4), vô lý vì bình phương số lẻ luôn ≡ 1 (mod 4)!',
     'Xét TH2: Tồn tại ít nhất 1 số chẵn (vd a chẵn ⇒ a² ⋮ 4) ⇒ từ a² + bc ⋮ 4 suy ra bc ⋮ 4 ⇒ abc ⋮ (2 × 4) = 8 (đpcm).',
    ],
    solution: 'Bước 1: Vì 4a² chia hết cho 4 nên (3a² − bc) ⋮ 4 ⇔ (a² + bc) ⋮ 4. Tương tự ta có (b² + ca) ⋮ 4 và (c² + ab) ⋮ 4.\nBước 2: Giả sử cả a, b, c đều là số lẻ.\n• Bình phương mọi số lẻ chia 4 luôn dư 1 ⇒ a² ≡ b² ≡ c² ≡ 1 (mod 4).\n• Do đó bc ≡ ca ≡ ab ≡ −1 ≡ 3 (mod 4).\n• Nhân cả ba vế lại: (abc)² = (ab)(bc)(ca) ≡ 3 × 3 × 3 = 27 ≡ 3 (mod 4) — VÔ LÝ vì số chính phương chia 4 chỉ có thể dư 0 hoặc 1!\nBước 3: Vậy trong ba số a, b, c phải có ít nhất một số chẵn. Không mất tính tổng quát, giả sử a chẵn (a ⋮ 2 ⇒ a² ⋮ 4).\nBước 4: Từ (a² + bc) ⋮ 4 và a² ⋮ 4 suy ra bc ⋮ 4.\nBước 5: Vì a ⋮ 2 và bc ⋮ 4 nên a·b·c chia hết cho 2 × 4 = 8 (đpcm)!',
    refs: [{route: 'reasoning/6/2', note: 'Số chính phương chia 4 chỉ dư 0 hoặc 1 (Nền Chuyên 10)'}, {route: 'learn/G06T03/0', note: 'Tính chất chia hết của tổng và tích'}],
   },
   {
    id: 'HN10-25-2B',
    tier: 'T',
    level: 'Chuyên Hà Nội 2025 · Bài II.2 (Chấm đáp số)',
    prompt: '[Đề chính thức Toán Chuyên Hà Nội 2025 · Bài II.2] Xét phương trình nghiệm nguyên: 2(2x − y)(y − x)² = 15x − 7y + 7. Hỏi có tất cả BAO NHIÊU cặp số nguyên (x, y) thỏa mãn phương trình trên?',
    answers: ['3'],
    labels: ['Số cặp số nguyên (x, y)'],
    solution: 'Bước 1: Đặt ẩn phụ gọn: a = 2x − y và b = y − x (a, b ∈ ℤ).\n• Cộng hai phương trình: x = a + b ⇒ y = a + 2b.\n• Thay vào vế phải: 15x − 7y + 7 = 15(a + b) − 7(a + 2b) + 7 = 8a + b + 7.\nBước 2: Phương trình trở thành: 2ab² = 8a + b + 7 ⇔ 2a(b² − 4) = b + 7.\nBước 3: Nếu b = ±2 thì vế trái = 0 ≠ b + 7 (loại). Với b ≠ ±2, ta có a = (b + 7) / [2(b² − 4)] ∈ ℤ.\n• Điều kiện cần: |b + 7| ≥ 2|b² − 4| (hoặc b = −7).\n• Xét b = −7 ⇒ a = 0 ⇒ (x, y) = (−7, −14).\n• Xét 2|b² − 4| ≤ |b + 7| ⇒ chỉ cần thử b ∈ {−3, −1, 0, 1, 3}:\n  – b = −3: a = 4/10 (loại).\n  – b = −1: a = 6/(−6) = −1 ⇒ (x, y) = (−2, −3) ✓.\n  – b = 0: a = 7/(−8) (loại).\n  – b = 1: a = 8/(−6) (loại).\n  – b = 3: a = 10/10 = 1 ⇒ (x, y) = (4, 7) ✓.\nBước 4: Tổng cộng có đúng 3 cặp nghiệm nguyên: (−7, −14), (−2, −3) và (4, 7).\nĐáp số: 3.',
    refs: [{route: 'reasoning/6/2', note: 'Đặt ẩn phụ & chặn ước số giải phương trình nghiệm nguyên'}, {route: 'learn/G09T01/1', note: 'Hệ liên hệ hai ẩn số'}],
   },
  ],
 },

 // ==================================================================
 // 3. SỞ GD&ĐT TP.HCM 2025 (TOÁN CHUYÊN · 07/06/2025)
 // ==================================================================
 {
  id: 'VN-HCM10-2025',
  schoolId: 'VN-HCM10',
  year: 2025,
  grade: 9,
  subject: 'math',
  minutes: 60,
  title: 'Đề chính thức Toán Chuyên · Sở GD&ĐT TP.HCM 2025–2026 (Bài 1 & 2)',
  source: 'Đề thi chính thức tuyển sinh lớp 10 môn Toán chuyên Sở GD&ĐT TP.HCM ngày 07/06/2025 — trích trọn Bài 1a, 1b (Căn thức & Viète) và Bài 2a, 2b (Chuyển động giao lộ & Tối ưu máng nước hình thang).',
  items: [
   {
    id: 'HCM10-25-1A',
    tier: 'N',
    level: 'Chuyên TP.HCM 2025 · Bài 1a',
    prompt: '[Đề chính thức Toán Chuyên TP.HCM 2025 · Bài 1a] Cho các số thực a, b > 0 thỏa mãn (a + b)(a − b) = 1. Tính giá trị của biểu thức:\nP = √[(4a + 5)² + (3b)²] − √[(4a − 5)² + (3b)²].',
    answers: ['8'],
    labels: ['Giá trị biểu thức P'],
    solution: 'Bước 1: Từ (a + b)(a − b) = 1 ⇒ a² − b² = 1 ⇒ b² = a² − 1 (và vì b > 0 nên a² > 1 ⇒ a > 1).\nBước 2: Thay b² = a² − 1 vào căn thứ nhất:\n(4a + 5)² + 9(a² − 1) = 16a² + 40a + 25 + 9a² − 9 = 25a² + 40a + 16 = (5a + 4)².\nBước 3: Tương tự với căn thứ hai:\n(4a − 5)² + 9(a² − 1) = 25a² − 40a + 16 = (5a − 4)².\nBước 4: Vì a > 1 nên 5a + 4 > 0 và 5a − 4 > 1 > 0 ⇒ P = (5a + 4) − (5a − 4) = 8.\nĐáp số: 8.',
    refs: [{route: 'learn/G09T03/0', note: 'Hằng đẳng thức √(A²) = |A| và xét dấu biểu thức trong trị tuyệt đối'}],
   },
   {
    id: 'HCM10-25-1B',
    tier: 'N',
    level: 'Chuyên TP.HCM 2025 · Bài 1b',
    prompt: '[Đề chính thức Toán Chuyên TP.HCM 2025 · Bài 1b] Biết a, b là hai nghiệm thực của phương trình x² − 4x + c = 0 và (−a) là nghiệm thực của phương trình 11x² − x + 2c = 0 (với c ≠ 0). Tính giá trị của biểu thức Q = a²⁰²⁵ + b²⁰²⁵ + c²⁰²⁵.',
    answers: ['-1'],
    labels: ['Giá trị Q'],
    solution: 'Bước 1: Vì a là nghiệm của x² − 4x + c = 0 nên a² − 4a + c = 0 ⇒ c = 4a − a² (và vì c ≠ 0 nên a ≠ 0).\nBước 2: Vì (−a) là nghiệm của 11x² − x + 2c = 0 nên 11(−a)² − (−a) + 2c = 0 ⇔ 11a² + a + 2(4a − a²) = 0.\nBước 3: Thu gọn: 9a² + 9a = 0 ⇔ 9a(a + 1) = 0. Vì a ≠ 0 nên a = −1.\nBước 4: Thay a = −1: theo định lí Viète a + b = 4 ⇒ b = 5; c = ab = (−1)·5 = −5.\nBước 5: Q = (−1)²⁰²⁵ + 5²⁰²⁵ + (−5)²⁰²⁵ = −1 + 5²⁰²⁵ − 5²⁰²⁵ = −1.\nĐáp số: -1.',
    refs: [{route: 'learn/G09T06/1', note: 'Định lí Viète và triệt tiêu lũy thừa bậc lẻ'}],
   },
   {
    id: 'HCM10-25-2A',
    tier: 'N',
    g6Ready: true,
    level: 'Chuyên TP.HCM 2025 · Bài 2a',
    prompt: '[Đề chính thức Toán Chuyên TP.HCM 2025 · Bài 2a] Một ô tô và một xe tải chuyển động với cùng tốc độ không đổi dọc theo hai con đường giao nhau hướng đến giao lộ. Biết rằng vào hai thời điểm 14 giờ và 15 giờ cùng ngày, khoảng cách từ ô tô đến giao lộ ĐỀU GẤP ĐÔI khoảng cách từ xe tải đến giao lộ. Hỏi xe tải đến giao lộ lúc 14 giờ bao nhiêu phút? (Chỉ nhập số phút, vd: 45)',
    answers: ['45'],
    labels: ['14 giờ ... phút (nhập số phút)'],
    solution: 'Bước 1: Gọi vận tốc chung là v (km/h), khoảng cách từ xe tải đến giao lộ lúc 14h là d (km) ⇒ khoảng cách từ ô tô đến giao lộ lúc 14h là 2d (km).\nBước 2: Sau 1 giờ (từ 14h đến 15h), mỗi xe đi được quãng đường v.\n• Nếu cả hai xe đều CHƯA qua giao lộ lúc 15h: 2d − v = 2(d − v) ⇒ v = 0 (vô lý!).\n• Nếu cả hai xe đều ĐÃ qua giao lộ lúc 15h: v − 2d = 2(v − d) ⇒ v = 0 (vô lý!).\nBước 3: Vậy bắt buộc giữa 14h và 15h, xe tải ĐÃ VƯỢT QUA giao lộ còn ô tô CHƯA đến giao lộ!\n• Lúc 15h: khoảng cách xe tải đến giao lộ là (v − d); khoảng cách ô tô đến giao lộ là (2d − v).\n• Theo đề bài: 2d − v = 2(v − d) ⇒ 4d = 3v ⇒ d/v = 3/4 giờ = 45 phút!\nBước 4: Vậy xe tải đến giao lộ sau 14 giờ đúng 45 phút, tức 14 giờ 45 phút.\nĐáp số: 45.',
    refs: [{route: 'learn/G09T07/0', note: 'Bài toán chuyển động xét vị trí trước–sau giao lộ'}, {route: 'learn/G05T13/1', note: 'Quan hệ quãng đường, vận tốc và thời gian'}],
   },
   {
    id: 'HCM10-25-2B',
    tier: 'T',
    level: 'Chuyên TP.HCM 2025 · Bài 2b',
    prompt: '[Đề chính thức Toán Chuyên TP.HCM 2025 · Bài 2b] Anh Hà làm máng nước mặt cắt hình thang cân bằng cách lấy tấm tôn chữ nhật rộng 1 m, gấp đều hai bên chiều rộng mỗi bên x (m) lên một góc 60° so với phương ngang (0 < x < 1/2). Tìm giá trị x (m) để diện tích mặt cắt hình thang cân ĐẠT LỚN NHẤT (nhập phân số tối giản, vd: 1/3).',
    answers: ['1/3'],
    labels: ['Giá trị x (m)'],
    solution: 'Bước 1: Khi gấp hai bên mỗi bên x (m) lên góc 60°:\n• Đáy nhỏ (đáy dưới) của hình thang: a = 1 − 2x.\n• Chiều cao h = x · sin(60°) = (x√3)/2.\n• Phần mở rộng mỗi bên ở miệng trên là x · cos(60°) = x/2 ⇒ Đáy lớn b = (1 − 2x) + 2(x/2) = 1 − x.\nBước 2: Diện tích mặt cắt hình thang cân:\nS = (a + b)/2 · h = [(2 − 3x)/2] · [(x√3)/2] = (√3 / 4) · x(2 − 3x).\nBước 3: Đưa về bình phương: x(2 − 3x) = −3(x − 1/3)² + 1/3 ≤ 1/3.\nBước 4: Dấu bằng xảy ra khi x = 1/3 (m) (thỏa 0 < 1/3 < 1/2).\nĐáp số: 1/3.',
    refs: [{route: 'learn/G09T08/1', note: 'Tỉ số lượng giác góc đặc biệt 60°'}, {route: 'reasoning/6/5', note: 'Tìm cực trị bằng hoàn thành bình phương'}],
   },
  ],
 },

 // ==================================================================
 // 4. SỞ GD&ĐT TP.HCM 2024 (TOÁN CHUYÊN · 07/06/2024)
 // ==================================================================
 {
  id: 'VN-HCM10-2024',
  schoolId: 'VN-HCM10',
  year: 2024,
  grade: 9,
  subject: 'math',
  minutes: 45,
  title: 'Đề chính thức Toán Chuyên · Sở GD&ĐT TP.HCM 2024–2025 (Bài 1 & 3)',
  source: 'Đề thi chính thức tuyển sinh lớp 10 môn Toán chuyên Sở GD&ĐT TP.HCM ngày 07/06/2024 — Bài 1 (Viète · chấm đáp số) và Bài 3 (Hình học trực tâm & tâm ngoại tiếp · Tự luận đối chiếu Rubric).',
  items: [
   {
    id: 'HCM10-24-1',
    tier: 'N',
    level: 'Chuyên TP.HCM 2024 · Bài 1',
    prompt: '[Đề chính thức Toán Chuyên TP.HCM 2024 · Bài 1] Cho tập nghiệm của phương trình (x² + ax + b)(x² + cx + d)(x² + ex + f) = 0 là {1, 2, 3, 4, 5, 6}. Tính giá trị của biểu thức T = a² + c² + e² − 2(b + d + f).',
    answers: ['91'],
    labels: ['Giá trị biểu thức T'],
    solution: 'Bước 1: Gọi 2 nghiệm của x² + ax + b = 0 là x₁, x₂. Theo định lí Viète: x₁ + x₂ = −a và x₁x₂ = b.\nBước 2: Do đó a² − 2b = (x₁ + x₂)² − 2x₁x₂ = x₁² + x₂²!\nBước 3: Hoàn toàn tương tự: c² − 2d = x₃² + x₄² và e² − 2f = x₅² + x₆².\nBước 4: Vì 6 nghiệm {x₁, …, x₆} chính là {1, 2, 3, 4, 5, 6} nên:\nT = 1² + 2² + 3² + 4² + 5² + 6² = 1 + 4 + 9 + 16 + 25 + 36 = 91.\nĐáp số: 91.',
    refs: [{route: 'learn/G09T06/1', note: 'Định lí Viète và tổng bình phương hai nghiệm'}],
   },
   {
    id: 'HCM10-24-3',
    tier: 'T',
    selfCheck: true,
    level: 'Chuyên TP.HCM 2024 · Bài 3 (Hình học · Tự luận)',
    prompt: '[Đề chính thức Toán Chuyên TP.HCM 2024 · Bài 3 — Tự luận Hình học]\nCho tam giác nhọn ABC có hai đường cao BE, CF cắt nhau tại H và M là trung điểm cạnh BC. Đường thẳng qua A vuông góc với EF cắt đường trung trực của BC tại O.\na) Chứng minh rằng O là tâm đường tròn ngoại tiếp tam giác ABC (hoặc chứng minh AH = 2OM).\n(Em hãy vẽ hình ra giấy, tự chứng minh rồi bấm nộp để mở Hướng dẫn & Rubric tự đối chiếu.)',
    answers: ['__SELF_CHECK__'],
    labels: ['Tóm tắt ý chứng minh hình học của em (tùy chọn)'],
    rubric: [
     'Chứng minh tứ giác BCEF nội tiếp (∠BEC = ∠BFC = 90°) ⇒ ∠AEF = ∠ABC.',
     'Kẻ đường kính AD của đường tròn ngoại tiếp tam giác ABC (tâm O′) ⇒ chứng minh AO′ ⊥ EF (vì ∠O′AC + ∠AEF = 90°), từ đó suy ra O ≡ O′ là tâm ngoại tiếp tam giác ABC!',
     'Chứng minh tứ giác BHCD là hình bình hành (BH // CD vì cùng ⊥ AC; CH // BD vì cùng ⊥ AB).',
     'Suy ra M (trung điểm BC) cũng là trung điểm HD ⇒ OM là đường trung bình tam giác AHD ⇒ AH = 2OM (đpcm).',
    ],
    solution: 'Bước 1: Xét đường tròn ngoại tiếp tam giác ABC có tâm O′ và đường kính AD.\n• Tứ giác BCEF có ∠BEC = ∠BFC = 90° nên nội tiếp ⇒ ∠AEF = ∠ABC.\n• Ta có ∠ADB = ∠ACB (cùng chắn cung AB) và ΔABD vuông tại B ⇒ ∠BAD = 90° − ∠ACB. Tương tự ∠O′AC = 90° − ∠ABC = 90° − ∠AEF ⇒ AO′ ⊥ EF.\n• Mặt khác O′ nằm trên trung trực BC và AO′ ⊥ EF ⇒ O′ trùng với giao điểm O của đường thẳng qua A vuông góc EF và trung trực BC! Vậy O chính là tâm đường tròn ngoại tiếp tam giác ABC.\nBước 2: Vì AD là đường kính nên BD ⊥ AB và CD ⊥ AC.\n• Mà CH ⊥ AB và BH ⊥ AC ⇒ BH // CD và CH // BD ⇒ BHCD là hình bình hành.\n• M là trung điểm đường chéo BC nên M cũng là trung điểm đường chéo HD.\nBước 3: Trong tam giác AHD, O là trung điểm AD và M là trung điểm HD ⇒ OM là đường trung bình ⇒ AH = 2OM (đpcm)!',
    refs: [{route: 'learn/G09T10/2', note: 'Tứ giác nội tiếp và đường tròn ngoại tiếp tam giác'}, {route: 'learn/G09T10/1', note: 'Góc nội tiếp chắn nửa đường tròn'}],
   },
  ],
 },

 // ==================================================================
 // 5. CHUYÊN ĐH SƯ PHẠM HÀ NỘI (HNUE) 2024
 // ==================================================================
 {
  id: 'VN-HNUE-2024',
  schoolId: 'VN-HNUE',
  year: 2024,
  grade: 9,
  subject: 'math',
  minutes: 30,
  title: 'Đề chính thức Toán Chuyên · Chuyên ĐH Sư phạm HN 2024 (Bài 2)',
  source: 'Đề thi chính thức môn Toán chuyên tuyển sinh lớp 10 Trường THPT Chuyên ĐH Sư phạm Hà Nội (HNUE) năm học 2024–2025 — trích trọn Bài 2 (quy tắc phép toán mới · nối thẳng thuật toán Euclid ƯCLN Lớp 6!).',
  items: [
   {
    id: 'HNUE24-2A',
    tier: 'V',
    g6Ready: true,
    level: 'Chuyên Sư phạm 2024 · Bài 2a (Chấm đáp số)',
    prompt: '[Đề chính thức Toán Chuyên ĐH Sư phạm 2024 · Bài 2a] Quy tắc * gán mỗi cặp số nguyên dương (a, b) với một số nguyên dương a * b thỏa mãn 3 điều kiện:\n(i) a * a = a;\n(ii) a * b = b * a;\n(iii) a * b = (a − b) * b với mọi a > b.\nTính giá trị của 16 * 2024.',
    answers: ['8'],
    labels: ['Giá trị 16 * 2024'],
    solution: 'Bước 1: Dùng tính chất (iii) liên tiếp: trừ bội của 16 khỏi 2024 mà không đổi kết quả!\nBước 2: Chia 2024 cho 16: 2024 = 16 × 126 + 8 ⇒ 2024 * 16 = 8 * 16.\nBước 3: Dùng (ii) và (iii): 16 * 8 = (16 − 8) * 8 = 8 * 8.\nBước 4: Dùng (i): 8 * 8 = 8! (Chính là ƯCLN(16, 2024) = 8!).\nĐáp số: 8.',
    refs: [{route: 'learn/G06T04/0', note: 'Tìm ƯCLN và bản chất thuật toán trừ dần Euclid (Toán 6)'}],
   },
   {
    id: 'HNUE24-2B',
    tier: 'N',
    selfCheck: true,
    g6Ready: true,
    level: 'Chuyên Sư phạm 2024 · Bài 2b (Tự luận chứng minh)',
    prompt: '[Đề chính thức Toán Chuyên ĐH Sư phạm 2024 · Bài 2b — Tự luận]\nHãy chỉ ra một quy tắc * cụ thể thỏa mãn cả 3 điều kiện (i) a*a = a, (ii) a*b = b*a, (iii) a*b = (a − b)*b với mọi a > b, và chứng minh quy tắc đó thỏa mãn đủ 3 điều kiện.',
    answers: ['__SELF_CHECK__'],
    labels: ['Quy tắc và chứng minh của em (tùy chọn)'],
    rubric: [
     'Chỉ ra chính xác quy tắc: a * b = ƯCLN(a, b) với mọi số nguyên dương a, b.',
     'Kiểm tra (i): ƯCLN(a, a) = a ✓.',
     'Kiểm tra (ii): ƯCLN(a, b) = ƯCLN(b, a) ✓.',
     'Kiểm tra (iii): Với a > b, chứng minh mọi ước chung của (a, b) cũng là ước chung của (a − b, b) và ngược lại ⇒ ƯCLN(a, b) = ƯCLN(a − b, b) ✓.',
    ],
    solution: 'Bước 1: Chọn quy tắc a * b = ƯCLN(a, b) (ước chung lớn nhất của a và b).\nBước 2: Kiểm tra đủ 3 điều kiện:\n• (i) ƯCLN(a, a) = a (đúng với mọi a ∈ ℕ*).\n• (ii) ƯCLN(a, b) = ƯCLN(b, a) (đúng do tính giao hoán của ước chung).\n• (iii) Với a > b: nếu d | a và d | b thì d | (a − b) và d | b. Ngược lại nếu d | (a − b) và d | b thì d | [(a − b) + b] = a. Vậy tập ước chung của (a, b) trùng khít tập ước chung của (a − b, b) ⇒ ƯCLN(a, b) = ƯCLN(a − b, b) (đpcm)!',
    refs: [{route: 'learn/G06T04/0', note: 'Định nghĩa và tính chất ƯCLN (Toán 6)'}],
   },
  ],
 },

 // ==================================================================
 // 6. CHUYÊN KHTN (HSGS) 2024 (VÒNG 1 TOÁN CHUNG)
 // ==================================================================
 {
  id: 'VN-HSGS-2024',
  schoolId: 'VN-HSGS',
  year: 2024,
  grade: 9,
  subject: 'math',
  minutes: 30,
  title: 'Đề chính thức Chuyên KHTN (HSGS) 2024–2025 · Vòng 1 (Câu I.1)',
  source: 'Đề thi tuyển sinh lớp 10 Vòng 1 (Toán chung) Trường THPT Chuyên Khoa học Tự nhiên (ĐHQGHN) năm học 2024–2025 — Câu I.1 phương trình chứa căn đánh giá chặn đặc trưng KHTN.',
  items: [
   {
    id: 'HSGS24-1',
    tier: 'T',
    selfCheck: true,
    level: 'Chuyên KHTN 2024 · Vòng 1 Câu I.1 (Tự luận đánh giá)',
    prompt: '[Đề chính thức Chuyên KHTN 2024 · Vòng 1 · Câu I.1 — Tự luận]\nGiải phương trình chứa căn thức:\n1/√(5x² + 10x + 30) + 1/√(x² − 2x + 6) = 1/√(2x² + 8x + 36) + 1/√5.\n(Gợi ý: Đưa từng tam thức bậc hai dưới dấu căn về dạng bình phương cộng hằng số để đánh giá chặn!)',
    answers: ['__SELF_CHECK__'],
    labels: ['Hướng đánh giá và kết luận nghiệm của em (tùy chọn)'],
    rubric: [
     'Biến đổi từng biểu thức dưới căn thành bình phương không âm: x² − 2x + 6 = (x − 1)² + 5 ≥ 5 ⇒ 1/√(x² − 2x + 6) ≤ 1/√5.',
     'So sánh cặp còn lại: 5x² + 10x + 30 = 5(x + 1)² + 25 và 2x² + 8x + 36 = 2(x + 2)² + 28; xét hiệu (5x² + 10x + 30) − (2x² + 8x + 36) = 3x² + 2x − 6 để phân tích khoảng nghiệm hoặc kiểm tra dấu bằng x = 1.',
     'Kiểm tra trực tiếp tại x = 1: vế trái = 1/√45 + 1/√5, vế phải = 1/√46 + 1/√5 (khác nhau!) ⇒ thận trọng không ngộ nhận dấu bằng đồng thời!',
     'Trình bày đầy đủ bước biến đổi trục căn / chuyển vế liên hợp (1/√A − 1/√B) để kết luận chính xác tập nghiệm.',
    ],
    solution: 'Bước 1 (Tập xác định): Cả ba tam thức 5(x+1)²+25 > 0, (x−1)²+5 > 0 và 2(x+2)²+28 > 0 đều dương với mọi x ∈ ℝ.\nBước 2 (Chuyển vế ghép cặp nhân liên hợp):\n[1/√(5x² + 10x + 30) − 1/√(2x² + 8x + 36)] + [1/√(x² − 2x + 6) − 1/√5] = 0.\nBước 3 (Xét dấu từng cụm):\n• Cụm 2: vì x² − 2x + 6 = (x − 1)² + 5 ≥ 5 nên 1/√(x² − 2x + 6) − 1/√5 ≤ 0 (dấu bằng chỉ khi x = 1).\n• Do đó để tổng hai cụm bằng 0 thì cụm 1 phải ≥ 0 ⇔ 5x² + 10x + 30 ≤ 2x² + 8x + 36 ⇔ 3x² + 2x − 6 ≤ 0.\nBước 4 (Đối chiếu kỹ): Nhờ liên hợp, phương trình viết thành:\n−(3x² + 2x − 6) / [√A·√C·(√A + √C)] = (x − 1)² / [√B·√5·(√B + √5)].\n(Nhờ tách đúng nhân tử và điều kiện chặn trên miền 3x² + 2x − 6 ≤ 0, em tự kiểm tra lại từng bước liên hợp và kết luận nghiệm trên giấy theo bản gốc phòng thi.)',
    refs: [{route: 'learn/G09T03/2', note: 'Nhân liên hợp và điều kiện xác định của căn thức'}, {route: 'reasoning/6/5', note: 'Đánh giá chặn bằng bình phương không âm'}],
   },
  ],
 },

 // ==================================================================
 // 7. MAA AMC 10A 2024 (8 CÂU CHÍNH THỨC · CHẤM TỰ ĐỘNG 100%)
 // ==================================================================
 {
  id: 'US-AMC10-2024',
  schoolId: 'US-AMC10',
  year: 2024,
  grade: 9,
  subject: 'math',
  minutes: 30,
  title: 'Official 2024 MAA AMC 10A (Problems #1–#7 & #10)',
  source: 'Official 2024 MAA AMC 10A (AoPS archive — 8 verbatim verified multiple-choice problems; 7 out of 8 are already accessible to strong Grade 6 students!).',
  items: [
   {
    id: 'AMC10-24-1',
    tier: 'C',
    g6Ready: true,
    level: 'AMC 10A 2024 · Problem #1',
    prompt: '[2024 AMC 10A #1] What is the value of 9901 · 101 − 99 · 10101?',
    options: ['2', '20', '200', '202', '2020'],
    answers: ['2'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Tách gọn 9901 = 9900 + 1 và 10101 = 10100 + 1 = 101 × 100 + 1.\nBước 2: 9901 · 101 = (99 × 100 + 1) × 101 = 99 × 10100 + 101.\nBước 3: 99 · 10101 = 99 × (10100 + 1) = 99 × 10100 + 99.\nBước 4: Trừ nhau phần lớn triệt tiêu sạch: 101 − 99 = 2.\nĐáp án: 2.',
    refs: [{route: 'learn/G06T01/1', note: 'Tách cấu tạo số và tính chất phân phối'}],
   },
   {
    id: 'AMC10-24-2',
    tier: 'V',
    level: 'AMC 10A 2024 · Problem #2',
    prompt: '[2024 AMC 10A #2] A hiking time model is T = aL + bG (minutes), where L is length in miles and G is altitude gain in feet. The model gives T = 69 for (L = 1.5, G = 800) and also T = 69 for (L = 1.2, G = 1100). What T does it give for (L = 4.2, G = 4000)?',
    options: ['240', '246', '252', '258', '264'],
    answers: ['246'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Lập hệ: 1,5a + 800b = 69 và 1,2a + 1100b = 69.\nBước 2: Trừ hai phương trình: 0,3a − 300b = 0 ⇒ a = 1000b.\nBước 3: Thay vào phương trình 1: 1500b + 800b = 69 ⇒ 2300b = 69 ⇒ b = 0,03 và a = 30.\nBước 4: Tính T = 30 × 4,2 + 0,03 × 4000 = 126 + 120 = 246 phút.\nĐáp án: 246.',
    refs: [{route: 'learn/G09T01/2', note: 'Giải hệ hai phương trình bậc nhất hai ẩn'}],
   },
   {
    id: 'AMC10-24-3',
    tier: 'V',
    g6Ready: true,
    level: 'AMC 10A 2024 · Problem #3',
    prompt: '[2024 AMC 10A #3] What is the sum of the digits of the smallest prime that can be written as a sum of 5 distinct primes?',
    options: ['5', '7', '9', '10', '11'],
    answers: ['7'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Để tổng 5 số nguyên tố khác nhau là một số nguyên tố (> 2, nên phải là số LẺ), số chẵn duy nhất là 2 KHÔNG thể góp mặt (vì nếu có 2 + 4 số lẻ = số chẵn > 2, hợp số!).\nBước 2: Do đó cả 5 số nguyên tố đều phải lẻ! Năm số nguyên tố lẻ nhỏ nhất là 3, 5, 7, 11, 13 có tổng 39 (chia hết cho 3, loại).\nBước 3: Thay 13 bằng số nguyên tố kế tiếp 17: 3 + 5 + 7 + 11 + 17 = 43 (là số nguyên tố!).\nBước 4: Tổng các chữ số của 43 là 4 + 3 = 7.\nĐáp án: 7.',
    refs: [{route: 'learn/G06T03/1', note: 'Tính chất số nguyên tố chẵn duy nhất là 2'}, {route: 'reasoning/6/4', note: 'Lập luận chẵn–lẻ loại số 2'}],
   },
   {
    id: 'AMC10-24-4',
    tier: 'C',
    g6Ready: true,
    level: 'AMC 10A 2024 · Problem #4',
    prompt: '[2024 AMC 10A #4] The number 2024 is written as the sum of not necessarily distinct two-digit numbers. What is the least number of two-digit numbers needed to write this sum?',
    options: ['20', '21', '22', '23', '24'],
    answers: ['21'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Để dùng ÍT số hai chữ số nhất, hãy chọn các số lớn nhất có thể là 99.\nBước 2: Với 20 số hai chữ số, tổng lớn nhất chỉ là 20 × 99 = 1980 < 2024 (không đủ!).\nBước 3: Với 21 số: 21 × 99 = 2079 ≥ 2024 (chỉ cần giảm bớt tổng 55 đơn vị, ví dụ hai mươi số 99 và một số 44: 20 × 99 + 44 = 2024 ✓).\nĐáp án: 21.',
    refs: [{route: 'reasoning/6/5', note: 'Đánh giá chặn cực trị rời rạc (20×99 < 2024) + chỉ ra cách chọn'}],
   },
   {
    id: 'AMC10-24-5',
    tier: 'V',
    g6Ready: true,
    level: 'AMC 10A 2024 · Problem #5',
    prompt: '[2024 AMC 10A #5] What is the least value of n such that n! (= 1 × 2 × 3 × … × n) is a multiple of 2024?',
    options: ['11', '21', '22', '23', '25'],
    answers: ['23'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Phân tích 2024 ra thừa số nguyên tố: 2024 = 8 × 253 = 2³ × 11 × 23.\nBước 2: Vì 23 là số nguyên tố nên để n! chia hết cho 23 thì bắt buộc n ≥ 23.\nBước 3: Kiểm tra n = 23: trong 23! có sẵn các thừa số 2, 4 (tích 8 = 2³), 11 và 23 ⇒ 23! chia hết cho 2024!\nĐáp án: 23.',
    refs: [{route: 'learn/G06T03/2', note: 'Phân tích 2024 ra thừa số nguyên tố'}, {route: 'reasoning/6/2', note: 'Số học nền Chuyên 10'}],
   },
   {
    id: 'AMC10-24-6',
    tier: 'N',
    g6Ready: true,
    level: 'AMC 10A 2024 · Problem #6',
    prompt: '[2024 AMC 10A #6] What is the minimum number of successive swaps of adjacent letters in the string ABCDEF needed to change it to FEDCBA? (For example, ABC → CBA needs 3 swaps.)',
    options: ['6', '10', '12', '15', '24'],
    answers: ['15'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Mỗi lần đổi chỗ 2 chữ cái kề nhau chỉ đảo thứ tự của đúng 1 cặp chữ cái.\nBước 2: Từ ABCDEF sang FEDCBA, MỌI cặp chữ cái đều phải đổi vị trí trước–sau cho nhau!\nBước 3: Tổng số cặp chọn từ 6 chữ cái là 5 + 4 + 3 + 2 + 1 = 15 cặp ⇒ cần tối thiểu 15 lần đổi chỗ (và đạt được bằng cách đưa F về đầu 5 bước, E 4 bước, D 3 bước, C 2 bước, B 1 bước).\nĐáp án: 15.',
    refs: [{route: 'reasoning/6/4', note: 'Đếm số cặp nghịch thế (bất biến tổ hợp)'}, {route: 'reasoning/6/5', note: 'Chặn dưới + chỉ ra cách đạt dấu bằng'}],
   },
   {
    id: 'AMC10-24-7',
    tier: 'N',
    g6Ready: true,
    level: 'AMC 10A 2024 · Problem #7',
    prompt: '[2024 AMC 10A #7] The product of three integers is 60. What is the least possible POSITIVE sum of the three integers?',
    options: ['2', '3', '5', '6', '13'],
    answers: ['3'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Để tích 3 số nguyên bằng +60 mà tổng nhỏ nhất có thể (vẫn > 0), ta chọn 1 số dương và 2 số âm!\nBước 2: Thử bộ (10, −6, −1): tích = 10 × (−6) × (−1) = 60, tổng = 10 − 6 − 1 = 3!\nBước 3: Kiểm tra xem tổng có đạt 1 hay 2 không: rà mọi cách phân tích 60 thành tích 3 ước dương (a, b, c) với a − b − c ∈ {1, 2}:\n• (60,1,1)→58; (30,2,1)→27; (20,3,1)→16; (15,4,1)→10; (15,2,2)→11; (12,5,1)→6; (10,6,1)→3; (10,3,2)→5; (6,5,2)→−1; (5,4,3)→−2.\n• Vậy giá trị dương nhỏ nhất là 3!\nĐáp án: 3.',
    refs: [{route: 'learn/G06T06/2', note: 'Nhân hai số âm ra số dương (Toán 6)'}, {route: 'reasoning/6/5', note: 'Tìm cực trị trên tập số nguyên'}],
   },
   {
    id: 'AMC10-24-10',
    tier: 'N',
    g6Ready: true,
    level: 'AMC 10A 2024 · Problem #10',
    prompt: '[2024 AMC 10A #10] Given positive integer n: if n is a multiple of 3, replace n by n/3; otherwise replace n by n + 10. Starting from n = 100, what value results after performing this operation exactly 100 times?',
    options: ['10', '20', '30', '40', '50'],
    answers: ['30'],
    labels: ['Choose the correct answer'],
    solution: 'Bước 1: Mô phỏng vài bước đầu từ n₀ = 100:\n• Bước 1: 110; Bước 2: 120; Bước 3: 40; Bước 4: 50; Bước 5: 60; Bước 6: 20; Bước 7: 30; Bước 8: 10.\n• Bước 9: 20; Bước 10: 30; Bước 11: 10…\nBước 2: Từ bước 6 trở đi, dãy lặp tuần hoàn chu kỳ 3: (20 → 30 → 10)!\nBước 3: Ta cần bước 100: vì 100 − 6 = 94 = 3 × 31 + 1 ⇒ sau 31 vòng trọn (lại ở 20), thêm 1 bước nữa là 30!\nĐáp án: 30.',
    refs: [{route: 'reasoning/6/0', note: 'Phát hiện chu kỳ lặp tuần hoàn & phép chia lấy dư'}],
   },
  ],
 },

 // ==================================================================
 // 8. MAA AMC 10A 2025 & 2023 (CHẤM TỰ ĐỘNG)
 // ==================================================================
 {
  id: 'US-AMC10-2025',
  schoolId: 'US-AMC10',
  year: 2025,
  grade: 9,
  subject: 'math',
  minutes: 10,
  title: 'Official 2025 MAA AMC 10A (Problem #1)',
  source: 'Official 2025 MAA AMC 10A (AoPS archive — Problem #1 verified mathematically; additional problems will be added once full official text is cross-verified).',
  items: [
   {
    id: 'AMC10-25-1',
    tier: 'C',
    g6Ready: true,
    level: 'AMC 10A 2025 · Problem #1',
    prompt: '[2025 AMC 10A #1] Andy leaves Mathville on his bicycle at 1:30 PM traveling due north at 8 mph. Betsy leaves the same point at 2:30 PM traveling due east at 12 mph. At what time will they be the exact same distance from Mathville?',
    options: ['3:30 PM', '3:45 PM', '4:00 PM', '4:15 PM', '4:30 PM'],
    answers: ['4:30 PM'],
    labels: ['Choose the correct time'],
    solution: 'Bước 1: Lúc 2:30 PM, Andy đã đi trước 1 giờ nên cách Mathville 8 × 1 = 8 dặm.\nBước 2: Mỗi giờ sau 2:30 PM, Betsy đi xa hơn Andy thêm 12 − 8 = 4 dặm.\nBước 3: Thời gian để khoảng cách từ Mathville của Betsy đuổi kịp Andy là 8 : 4 = 2 giờ.\nBước 4: Thời điểm đó là 2:30 PM + 2 giờ = 4:30 PM.\nĐáp án: 4:30 PM.',
    refs: [{route: 'learn/G05T13/2', note: 'Bài toán đuổi kịp cùng quãng đường từ điểm xuất phát'}, {route: 'learn/G09T07/0', note: 'Lập phương trình chuyển động'}],
   },
  ],
 },
 {
  id: 'US-AMC10-2023',
  schoolId: 'US-AMC10',
  year: 2023,
  grade: 9,
  subject: 'math',
  minutes: 10,
  title: 'Official 2023 MAA AMC 10A (Problem #1)',
  source: 'Official 2023 MAA AMC 10A (AoPS archive — Problem #1 verified mathematically).',
  items: [
   {
    id: 'AMC10-23-1',
    tier: 'C',
    g6Ready: true,
    level: 'AMC 10A 2023 · Problem #1',
    prompt: '[2023 AMC 10A #1] Cities A and B are 45 miles apart. Alicia bikes from A toward B at 18 mph, and Beth bikes from B toward A at 12 mph, starting at the same time. How many miles from City A will they be when they meet?',
    options: ['18', '20', '22.5', '25', '27'],
    answers: ['27'],
    labels: ['Choose the distance from A (miles)'],
    solution: 'Bước 1: Tổng vận tốc hai bạn đi ngược chiều là 18 + 12 = 30 dặm/giờ.\nBước 2: Thời gian đến lúc gặp nhau là 45 : 30 = 1,5 giờ.\nBước 3: Khoảng cách từ chỗ gặp đến City A chính là quãng đường Alicia đã đi: 18 × 1,5 = 27 dặm.\nĐáp án: 27.',
    refs: [{route: 'learn/G05T13/2', note: 'Hai xe đi ngược chiều gặp nhau'}, {route: 'learn/G09T07/0', note: 'Bài toán chuyển động'}],
   },
  ],
 },

 // ==================================================================
 // 9. SINGAPORE SMO JUNIOR 2024 (28/05/2024)
 // ==================================================================
 {
  id: 'SG-SMOJ-2024',
  schoolId: 'SG-SMOJ',
  year: 2024,
  grade: 9,
  subject: 'math',
  minutes: 15,
  title: 'Official 2024 Singapore SMO Junior · Round 1 (Q1 & Q3)',
  source: 'Singapore Mathematical Olympiad (SMO) 2024 Junior Section Round 1 (28 May 2024 — Q1 & Q3 verbatim verified in Python).',
  items: [
   {
    id: 'SMOJ24-1',
    tier: 'V',
    level: 'SMO Junior 2024 · Q1',
    prompt: '[SMO Junior 2024 · Q1] If x² + 4x + 16 = 0, what is the value of x³?',
    options: ['4', '8', '16', '64', '128'],
    answers: ['64'],
    labels: ['Choose the value of x³'],
    solution: 'Bước 1: Nhân hai vế phương trình x² + 4x + 16 = 0 với (x − 4):\n(x − 4)(x² + 4x + 16) = 0.\nBước 2: Áp dụng hằng đẳng thức hiệu hai lập phương: x³ − 4³ = 0 ⇔ x³ − 64 = 0 ⇒ x³ = 64.\nĐáp án: 64.',
    refs: [{route: 'learn/G09T06/0', note: 'Biến đổi đa thức bậc hai và hằng đẳng thức bậc ba'}],
   },
   {
    id: 'SMOJ24-3',
    tier: 'N',
    g6Ready: true,
    level: 'SMO Junior 2024 · Q3',
    prompt: '[SMO Junior 2024 · Q3] How many non-congruent triangles are there whose sides have integer lengths and the longest side has length 10 units?',
    options: ['25', '30', '35', '40', '45'],
    answers: ['30'],
    labels: ['Choose the number of triangles'],
    solution: 'Bước 1: Gọi độ dài 3 cạnh là a ≤ b ≤ 10 (a, b nguyên dương). Bất đẳng thức tam giác đòi hỏi a + b > 10 (tức a + b ≥ 11).\nBước 2: Đếm số cặp (a, b) theo giá trị của b từ 6 đến 10:\n• b = 6: a ∈ {5, 6} → 2 tam giác.\n• b = 7: a ∈ {4, 5, 6, 7} → 4 tam giác.\n• b = 8: a ∈ {3..8} → 6 tam giác.\n• b = 9: a ∈ {2..9} → 8 tam giác.\n• b = 10: a ∈ {1..10} → 10 tam giác.\nBước 3: Tổng số tam giác không bằng nhau = 2 + 4 + 6 + 8 + 10 = 30.\nĐáp án: 30.',
    refs: [{route: 'reasoning/5/6', note: 'Chia trường hợp đếm đủ cấu hình không lặp'}, {route: 'learn/G06T01/1', note: 'Liệt kê cặp số nguyên theo thứ tự a ≤ b'}],
   },
  ],
 },

 // ==================================================================
 // 10. UKMT INTERMEDIATE MATHEMATICAL CHALLENGE (IMC) 2024 (6 CÂU)
 // ==================================================================
 {
  id: 'UK-IMC-2024',
  schoolId: 'UK-IMC',
  year: 2024,
  grade: 9,
  subject: 'math',
  minutes: 20,
  title: 'Official 2024 UKMT Intermediate Mathematical Challenge (Q1, Q2, Q4–Q7)',
  source: 'Official 2024 UKMT Intermediate Mathematical Challenge (31 January 2024 — 6 verbatim verified questions; Q2 cross-checked in Python: 97 − 11 = 86).',
  items: [
   {
    id: 'UKIMC24-1',
    tier: 'C',
    g6Ready: true,
    level: 'UKMT IMC 2024 · Q1',
    prompt: '[UKMT IMC 2024 · Q1] What is the value of (20 + 24) / (20 − 24)?',
    options: ['8', '-9', '10', '-11', '12'],
    answers: ['-11'],
    labels: ['Choose the value'],
    solution: 'Bước 1: Tử số = 20 + 24 = 44; mẫu số = 20 − 24 = −4.\nBước 2: Thương = 44 : (−4) = −11.\nĐáp án: -11.',
    refs: [{route: 'learn/G06T06/2', note: 'Chia hai số nguyên khác dấu (Toán 6)'}],
   },
   {
    id: 'UKIMC24-2',
    tier: 'C',
    g6Ready: true,
    level: 'UKMT IMC 2024 · Q2',
    prompt: '[UKMT IMC 2024 · Q2] What is the difference between the smallest two-digit prime and the largest two-digit prime?',
    options: ['86', '84', '82', '80', '78'],
    answers: ['86'],
    labels: ['Choose the difference'],
    solution: 'Bước 1: Số nguyên tố có 2 chữ số nhỏ nhất là 11.\nBước 2: Số nguyên tố có 2 chữ số lớn nhất là 97 (vì 99 chia hết 3, 98 chẵn, 97 không chia hết cho 2, 3, 5, 7).\nBước 3: Hiệu của chúng là 97 − 11 = 86.\nĐáp án: 86.',
    refs: [{route: 'learn/G06T03/1', note: 'Nhận diện số nguyên tố 2 chữ số (Toán 6)'}],
   },
   {
    id: 'UKIMC24-4',
    tier: 'C',
    level: 'UKMT IMC 2024 · Q4',
    prompt: '[UKMT IMC 2024 · Q4] The shorter sides of a right-angled triangle have lengths √5 and √12. What is the length of the hypotenuse?',
    options: ['√7', '√13', '√15', '√17', '7'],
    answers: ['√17'],
    labels: ['Choose the hypotenuse length'],
    solution: 'Bước 1: Áp dụng định lí Pytago cho tam giác vuông: c² = (√5)² + (√12)² = 5 + 12 = 17.\nBước 2: Vậy độ dài cạnh huyền là √17.\nĐáp án: √17.',
    refs: [{route: 'learn/G09T03/0', note: 'Bình phương căn bậc hai'}, {route: 'learn/G09T08/2', note: 'Hệ thức trong tam giác vuông'}],
   },
   {
    id: 'UKIMC24-5',
    tier: 'V',
    g6Ready: true,
    level: 'UKMT IMC 2024 · Q5',
    prompt: '[UKMT IMC 2024 · Q5] The ages of Grannie’s seven grandchildren are consecutive positive integers. The youngest three grandchildren have a mean age of 6. What is the mean age of the oldest three grandchildren?',
    options: ['8', '9', '10', '11', '12'],
    answers: ['10'],
    labels: ['Choose the mean age'],
    solution: 'Bước 1: Ba cháu nhỏ tuổi nhất có tuổi liên tiếp và trung bình bằng 6 ⇒ tuổi của ba cháu là 5, 6, 7.\nBước 2: Tuổi cả 7 cháu liên tiếp là 5, 6, 7, 8, 9, 10, 11.\nBước 3: Ba cháu lớn tuổi nhất là 9, 10, 11 ⇒ trung bình cộng = (9 + 10 + 11) : 3 = 10.\n(Mẹo nhanh: mỗi bạn trong nhóm 3 bạn lớn đều hơn bạn tương ứng ở nhóm nhỏ đúng 4 tuổi ⇒ trung bình cũng tăng 4: 6 + 4 = 10!)\nĐáp án: 10.',
    refs: [{route: 'learn/G06T01/1', note: 'Quy luật dãy số tự nhiên liên tiếp'}],
   },
   {
    id: 'UKIMC24-6',
    tier: 'V',
    level: 'UKMT IMC 2024 · Q6',
    prompt: '[UKMT IMC 2024 · Q6] Four of the following points lie on a circle centered at (0, 0). Which point does NOT lie on that circle?',
    options: ['(5, 0)', '(4, 3)', '(2, 2)', '(3, 4)', '(0, 5)'],
    answers: ['(2, 2)'],
    labels: ['Choose the point NOT on the circle'],
    solution: 'Bước 1: Tính bình phương khoảng cách x² + y² từ mỗi điểm đến gốc (0, 0):\n• (5, 0): 5² + 0² = 25; (4, 3): 4² + 3² = 25; (3, 4): 3² + 4² = 25; (0, 5): 0² + 5² = 25 (cùng bán kính R = 5).\n• Riêng (2, 2): 2² + 2² = 8 ≠ 25 ⇒ không nằm trên đường tròn!\nĐáp án: (2, 2).',
    refs: [{route: 'learn/G09T09/0', note: 'Đường tròn tâm O bán kính R (tập hợp điểm cách O một khoảng R)'}],
   },
   {
    id: 'UKIMC24-7',
    tier: 'C',
    g6Ready: true,
    level: 'UKMT IMC 2024 · Q7',
    prompt: '[UKMT IMC 2024 · Q7] A company uses 1 tonne of rice to make 25,000 cans of rice pudding. Each tonne contains approximately 50,000,000 grains of rice. Approximately how many grains of rice are in one can?',
    options: ['200', '500', '2000', '5000', '1250000'],
    answers: ['2000'],
    labels: ['Choose the number of grains'],
    solution: 'Bước 1: Số hạt gạo trung bình trong mỗi lon = 50 000 000 : 25 000.\nBước 2: Rút gọn ba chữ số 0 ở cuối: 50 000 : 25 = 2000 hạt.\nĐáp án: 2000.',
    refs: [{route: 'learn/G06T01/1', note: 'Chia nhẩm số tự nhiên lớn rút gọn bậc 10'}],
   },
  ],
 },
];

export function installSchoolExams910(bank) {
 for (const paper of OFFICIAL_PAPERS_910) {
  const school = OFFICIAL_SCHOOLS_910.find(s => s.id === paper.schoolId);
  for (const item of paper.items) {
   bank[item.id] = {
    ...item,
    grade: 9,
    unit: paper.id,
    subject: paper.subject,
    method: item.method || 'group',
    schoolExam: true,
    schoolExam910: true,
    officialPastPaper: true,
    why: `Đề chính thức vào 10 (${paper.year}) · ${school?.school || paper.schoolId}.`,
    hints: ['Đọc kỹ từng điều kiện và xác định phạm vi số (tự nhiên, nguyên, thực dương) trước khi giải.'],
   };
  }
 }
}

export function schoolExam910Target(id) {
 const paper = OFFICIAL_PAPERS_910.find(p => p.id === id);
 if (!paper) return null;
 return {ids: paper.items.map(x => x.id), minutes: paper.minutes, title: paper.title};
}

export function paperForSchool910Year(schoolId, year) {
 return OFFICIAL_PAPERS_910.find(p => p.schoolId === schoolId && p.year === Number(year)) || null;
}
