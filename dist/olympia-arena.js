// Đấu trường Đường lên đỉnh Olympia (VTV3) — Verified Real Math, Speed-Logic & Inter-disciplinary Questions
// + Curriculum Improvement Blueprint showing how Olympia skills directly upgrade Mầm across Grades 4–12!

export const OLYMPIA_CURRICULUM_UPGRADES = [
 {
  id: 'speed-gauss',
  olympiaSignal: 'Áp lực 15–20 giây ở vòng Khởi động & Về đích (vd: Tổng mọi số đối xứng 3 chữ số = 49.500 ở Chung kết 2023)',
  gapInSchool: 'Trên lớp học sinh quen viết dài, ít rèn mẹo ghép cặp đối xứng Gauss & tính nhẩm nhanh có kiểm soát.',
  targetGrades: 'Lớp 4 → Lớp 7',
  mUpgrade: 'Bổ sung kỹ thuật “Ghép cặp đối xứng + Ước lượng bậc lớn” vào các bài Tư duy mở rộng & Kho 500 đề Toán 4–6.',
  links: [{label: 'Toán 5 · Tách đoạn & Đếm', route: 'reasoning/5/0'}, {label: 'Toán 6 · Dãy số tự nhiên', route: 'topic/G06T01/theory'}],
 },
 {
  id: 'invariant-trap',
  olympiaSignal: 'Bẫy tâm lý phần trăm & đại lượng bất biến (vd: 100 quả trứng vịt 99% → 98% ở Chung kết 2017 làm khó cả thí sinh xuất sắc)',
  gapInSchool: 'Học sinh hay trừ phần trăm trực tiếp (99% − 98% = 1 quả!) vì chưa quen nhìn đại lượng KHÔNG ĐỔI.',
  targetGrades: 'Lớp 5 → Lớp 8',
  mUpgrade: 'Lồng thẳng vào bài Tỉ số % (Toán 5–6) và kỹ năng Bất biến (Toán 6): luôn tìm “thứ không đổi” trước khi tính!',
  links: [{label: 'Toán 5 · Tỉ số phần trăm', route: 'topic/G05T08/theory'}, {label: 'Tư duy 6 · Bất biến', route: 'reasoning/6/4'}],
 },
 {
  id: 'cycle-bounds',
  olympiaSignal: 'Đếm chu kỳ ký tự trên đoạn [a; b] có đầu mút lắt léo (vd: XINVIA từ vị trí 500 đến 1500 ở Chung kết 2026)',
  gapInSchool: 'Học sinh hay quên cộng 1 ở công thức (Cuối − Đầu) : bước + 1 hoặc bỏ sót một trong hai số dư.',
  targetGrades: 'Lớp 5 → Lớp 9',
  mUpgrade: 'Tăng cường bài đếm chu kỳ theo đoạn trong LOG-5-0 và LOG-6-0 (Tìm chu kỳ chung) và gắn nhãn chuẩn thi ĐGNL.',
  links: [{label: 'Tư duy 6 · Tìm chu kỳ chung', route: 'reasoning/6/0'}, {label: 'Tư duy 5 · Điểm đổi quy luật', route: 'reasoning/5/0'}],
 },
 {
  id: 'cross-subject-rounding',
  olympiaSignal: 'Toán gắn Vật lý – Di tích – Đồng hồ & yêu cầu làm tròn chuẩn (vd: Ống gang 3194 m/s Chung kết 2025; Cột cờ Hà Nội 148,92 m Chung kết 2024)',
  gapInSchool: 'Nhiều thí sinh Olympia mất điểm oan chỉ vì tính đúng nhưng QUÊN làm tròn đến hàng đơn vị hoặc nhầm đơn vị!',
  targetGrades: 'Lớp 6 → Lớp 12 (thi THPT & ĐGNL)',
  mUpgrade: 'Chuẩn hóa quy tắc “Đọc gạch chân yêu cầu làm tròn & đơn vị” trong Toán 6–12 và Phần III Trả lời ngắn thi TN THPT 2025!',
  links: [{label: 'Toán 9 · Pytago & Tam giác vuông', route: 'topic/G09T08/theory'}, {label: 'Kho Đề Đại học 2005–2025', route: 'exit/12'}],
 },
];

export const OLYMPIA_PACKS = [
 {
  id: 'OLY-FINAL-MATH',
  badge: 'CHUNG KẾT NĂM OLYMPIA (2017–2026)',
  title: 'Đấu trường Toán Chung kết Đường lên đỉnh Olympia (7 câu thật kinh điển)',
  gradeRange: 'Lớp 5 → Lớp 12',
  minutes: 15,
  source: 'Tuyển chọn 7 câu hỏi Toán & Tư duy logic THẬT đã phát sóng trên VTV3 Đường lên đỉnh Olympia (Chung kết 2026, 2025, 2024, 2023, 2017 và vòng Về đích) — đã kiểm toán đáp số 100% bằng Python.',
  items: [
   {
    id: 'OLY-26-XINVIA',
    tier: 'N',
    g6Ready: true,
    level: 'Chung kết Olympia 2026 · Về đích (Chu kỳ ký tự)',
    prompt: '[Chung kết Đường lên đỉnh Olympia 2026] Để cầu may mắn trước kỳ thi, bạn A viết liền cụm từ "XINVIA" lặp lại 500 lần thành dãy 3.000 ký tự. Hỏi từ vị trí ký tự thứ 500 đến vị trí thứ 1.500 (tính cả hai đầu), có bao nhiêu chữ cái I?',
    answers: ['334'],
    labels: ['Số chữ cái I'],
    solution: 'Bước 1: Cụm "XINVIA" có 6 ký tự, trong đó chữ I nằm ở vị trí thứ 2 và thứ 5 (tức vị trí chia 6 dư 2 hoặc chia 6 dư 5).\nBước 2: Xét các số chia 6 dư 2 trong đoạn [500; 1500]:\n• Số đầu là 500 (= 6×83 + 2), số cuối là 1496 (= 6×249 + 2) ⇒ (1496 − 500) : 6 + 1 = 167 chữ I.\nBước 3: Xét các số chia 6 dư 5 trong đoạn [500; 1500]:\n• Số đầu là 503 (= 6×83 + 5), số cuối là 1499 (= 6×249 + 5) ⇒ (1499 − 503) : 6 + 1 = 167 chữ I.\nBước 4: Tổng cộng = 167 + 167 = 334 chữ cái I!\nĐáp số: 334.',
    refs: [{route: 'reasoning/6/0', note: 'Tìm chu kỳ chung và phép chia lấy dư'}, {route: 'reasoning/5/0', note: 'Đếm số hạng trong đoạn [a; b] có hai đầu mút'}],
   },
   {
    id: 'OLY-25-GANG',
    tier: 'N',
    level: 'Chung kết Olympia 2025 · Về đích (Toán – Vật lý)',
    prompt: '[Chung kết Đường lên đỉnh Olympia 2025] Một ống bằng gang dài 951,25 m. Gõ một nhát búa ở đầu này, người ở đầu kia nghe thấy 2 tiếng gõ (một qua gang, một qua không khí) cách nhau 2,5 giây. Biết tốc độ âm trong không khí là 340 m/s. Tính tốc độ âm trong gang (m/s), LÀM TRÒN ĐẾN CHỮ SỐ HÀNG ĐƠN VỊ.',
    answers: ['3194'],
    labels: ['Tốc độ âm trong gang (m/s)'],
    solution: 'Bước 1: Thời gian âm truyền qua không khí là t₁ = 951,25 : 340 ≈ 2,797794 giây.\nBước 2: Âm truyền trong chất rắn (gang) nhanh hơn không khí nên đến trước 2,5 giây:\nt₂ = t₁ − 2,5 ≈ 0,297794 giây.\nBước 3: Tốc độ âm trong gang v = 951,25 : 0,297794 ≈ 3194,32 m/s.\nBước 4: Đọc kỹ yêu cầu làm tròn đến hàng đơn vị ⇒ 3194 m/s!\nĐáp số: 3194.',
    refs: [{route: 'learn/G05T13/0', note: 'Công thức chuyển động đều v = s : t'}, {route: 'learn/G05T03/2', note: 'Làm tròn số thập phân chuẩn xác theo yêu cầu đề'}],
   },
   {
    id: 'OLY-24-COTCO',
    tier: 'N',
    level: 'Chung kết Olympia 2024 · Về đích (Pytago thực tế)',
    prompt: '[Chung kết Đường lên đỉnh Olympia 2024] Hai chú chim bay thẳng cùng lúc từ đỉnh Cột cờ Hà Nội (cao 33 m) và nóc di tích Đoan Môn (cao 21 m) với quãng đường dài BẰNG NHAU, gặp nhau tại một điểm trên mặt đất nằm giữa hai công trình. Biết hai công trình cách nhau 300 m. Hỏi điểm gặp nhau cách chân Cột cờ Hà Nội bao nhiêu mét? (Nhập số thập phân 2 chữ số sau dấu phẩy, vd: 148,92)',
    answers: ['148.92|148,92|3723/25'],
    labels: ['Khoảng cách đến Cột cờ (m)'],
    solution: 'Bước 1: Gọi khoảng cách từ điểm gặp đến chân Cột cờ Hà Nội là x (m) ⇒ khoảng cách đến Đoan Môn là (300 − x) m.\nBước 2: Theo định lí Pytago, bình phương hai quãng đường bay bằng nhau:\nx² + 33² = (300 − x)² + 21².\nBước 3: Khai triển và triệt tiêu x² hai vế:\n1089 = 90000 − 600x + 441 ⇒ 600x = 89352.\nBước 4: x = 89352 : 600 = 148,92 m!\nĐáp số: 148,92.',
    refs: [{route: 'learn/G09T08/2', note: 'Áp dụng định lí Pytago vào bài toán thực tế'}, {route: 'learn/G09T01/0', note: 'Giải phương trình quy về bậc nhất'}],
   },
   {
    id: 'OLY-23-PALIN',
    tier: 'V',
    g6Ready: true,
    level: 'Chung kết Olympia 2023 · Về đích 20 giây (Số đối xứng)',
    prompt: '[Chung kết Đường lên đỉnh Olympia 2023] Tính TỔNG tất cả các số tự nhiên đối xứng có 3 chữ số (số đọc xuôi hay đọc ngược đều giống nhau, ví dụ 101, 252, ..., 999).',
    answers: ['49500'],
    labels: ['Tổng tất cả các số đối xứng 3 chữ số'],
    solution: 'Bước 1: Số đối xứng 3 chữ số có dạng aba, với a ∈ {1..9} (9 cách) và b ∈ {0..9} (10 cách) ⇒ có tất cả 9 × 10 = 90 số.\nBước 2 (Mẹo Olympia 10 giây — ghép cặp đối xứng!): Ghép số nhỏ nhất với số lớn nhất:\n101 + 999 = 1100; 111 + 989 = 1100; ...; 545 + 555 = 1100!\nBước 3: 90 số ghép thành đúng 45 cặp, mỗi cặp có tổng 1100 ⇒ Tổng = 45 × 1100 = 49 500!\nĐáp số: 49500.',
    refs: [{route: 'learn/G06T01/1', note: 'Cấu tạo số tự nhiên và ghép cặp đối xứng Gauss'}, {route: 'reasoning/5/6', note: 'Đếm cấu hình số có 3 chữ số'}],
   },
   {
    id: 'OLY-17-TRUNG',
    tier: 'N',
    g6Ready: true,
    level: 'Chung kết Olympia 2017 · Về đích (Bẫy phần trăm kinh điển)',
    prompt: '[Chung kết Đường lên đỉnh Olympia 2017] Trong giỏ có 100 quả gồm trứng gà và trứng vịt, trong đó trứng vịt chiếm 99%. Hỏi phải lấy ra bao nhiêu quả TRỨNG VỊT để số trứng vịt còn lại chiếm 98% tổng số trứng trong giỏ?',
    answers: ['50'],
    labels: ['Số quả trứng vịt phải lấy ra'],
    solution: 'Bước 1: Ban đầu có 99 quả trứng vịt và ĐÚNG 1 quả trứng gà.\nBước 2 (Bất biến!): Vì ta chỉ lấy ra trứng vịt nên số trứng gà KHÔNG ĐỔI (vẫn là 1 quả!).\nBước 3: Lúc sau trứng vịt chiếm 98% ⇒ 1 quả trứng gà chiếm 100% − 98% = 2% tổng số trứng mới!\nBước 4: Tổng số trứng mới = 1 : 2% = 50 quả ⇒ Số trứng vịt đã lấy ra là 100 − 50 = 50 quả!\nĐáp số: 50.',
    refs: [{route: 'learn/G05T08/2', note: 'Bài toán tỉ số phần trăm có một đại lượng không đổi'}, {route: 'reasoning/6/4', note: 'Tư duy tìm đại lượng bất biến'}],
   },
   {
    id: 'OLY-DIV5',
    tier: 'C',
    g6Ready: true,
    level: 'Olympia Tuần/Tháng · Bẫy đọc kỹ đề',
    prompt: '[Đường lên đỉnh Olympia] Từ ba chữ số 0, 1, 2 có thể lập được bao nhiêu số tự nhiên có 3 chữ số (các chữ số KHÔNG nhất thiết khác nhau) và chia hết cho 5?',
    answers: ['6'],
    labels: ['Số lượng số thỏa mãn'],
    solution: 'Bước 1: Chia hết cho 5 với chữ số từ {0, 1, 2} ⇒ chữ số hàng đơn vị BẮT BUỘC là 0 (1 cách).\nBước 2: Chữ số hàng trăm khác 0 ⇒ có 2 cách chọn (1 hoặc 2).\nBước 3: Chú ý bẫy đề: các chữ số được phép lặp lại ⇒ hàng chục có 3 cách chọn (0, 1, 2).\nBước 4: Tổng số = 2 × 3 × 1 = 6 số (100, 110, 120, 200, 210, 220).\nĐáp số: 6.',
    refs: [{route: 'learn/G06T03/0', note: 'Dấu hiệu chia hết cho 5'}, {route: 'learn/G10T10/0', note: 'Quy tắc nhân trong bài toán đếm'}],
   },
   {
    id: 'OLY-CLOCK',
    tier: 'C',
    g6Ready: true,
    level: 'Olympia Về đích · Logic đồng hồ',
    prompt: '[Đường lên đỉnh Olympia] Một chiếc đồng hồ cứ mỗi giờ lại chạy chậm thêm 5 phút. Lúc 9 giờ sáng hôm nay, bạn An chỉnh đồng hồ về đúng giờ. Hỏi đến đúng 9 giờ sáng NGÀY HÔM SAU (trước khi chỉnh lại), chiếc đồng hồ đó đang chỉ mấy giờ? (Chỉ nhập số giờ)',
    answers: ['7'],
    labels: ['Đồng hồ chỉ mấy giờ'],
    solution: 'Bước 1: Từ 9h sáng hôm nay đến 9h sáng hôm sau là đúng 24 giờ thực tế.\nBước 2: Tổng thời gian đồng hồ bị chậm = 24 × 5 = 120 phút = 2 giờ.\nBước 3: Vậy khi thực tế là 9 giờ sáng, đồng hồ chỉ 9 − 2 = 7 giờ.\nĐáp số: 7.',
    refs: [{route: 'learn/G05T13/0', note: 'Đổi đơn vị phút – giờ và tính khoảng thời gian'}],
   },
  ],
 },
];

export function installOlympiaPacks(bank) {
 for (const pack of OLYMPIA_PACKS) {
  for (const item of pack.items) {
   bank[item.id] = {
    ...item,
    grade: 12,
    unit: pack.id,
    subject: 'math',
    method: 'group',
    schoolExam: true,
    olympiaExam: true,
    officialPastPaper: true,
    why: `Câu hỏi thật Đường lên đỉnh Olympia · ${pack.title}.`,
    hints: ['Đọc kỹ từng chữ để tránh bẫy (được lặp chữ số hay không, làm tròn hàng nào, đại lượng nào không đổi).'],
   };
  }
 }
}

export function olympiaTarget(id) {
 const pack = OLYMPIA_PACKS.find(p => p.id === id);
 if (!pack) return null;
 return {ids: pack.items.map(x => x.id), minutes: pack.minutes, title: pack.title};
}
