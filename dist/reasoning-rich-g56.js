// Rich self-study guides, custom visual SVGs, worked examples, traps, and daily-life prompts
// for all 9 Grade 5 & Grade 6 Reasoning Skills (LOG-5-0..LOG-5-6, LOG-6-0..LOG-6-1).

const wrapSvg = (title, body) =>
 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 410" role="img" aria-label="${title.replace(/&/g, '&amp;')}"><rect width="800" height="410" rx="18" fill="#fbfcf6" stroke="#d5e2cc" stroke-width="2"/><text x="28" y="40" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">${title.replace(/&/g, '&amp;')}</text>${body}</svg>`;

export const REASONING_RICH_G56 = {
 'LOG-5-0': {
  opening: 'Ghi số trang từ 1 đến 9, em dùng 9 chữ số. Đến trang 10, riêng số trang đó đã cần mấy chữ số? Từ trang nào em phải đổi cách đếm?',
  coreIdea: 'Khi đếm chữ số để ghi số trang, em chia các trang thành nhóm theo số chữ số dùng trên mỗi trang.',
  svg: wrapSvg('Tách đoạn ngay tại điểm đổi quy luật',
   '<rect x="30" y="64" width="740" height="145" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="50" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: Đánh số trang sách từ 1 đến 25 (đổi quy luật ở trang 10!)</text>' +
   '<rect x="52" y="112" width="210" height="76" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>' +
   '<text x="72" y="140" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Đoạn 1: Trang 1 → 9</text>' +
   '<text x="72" y="166" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">9 trang × 1 cs = 9 cs</text>' +
   '<line x1="278" y1="106" x2="278" y2="196" stroke="#c85a32" stroke-width="3" stroke-dasharray="6 5"/>' +
   '<text x="288" y="122" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">Đổi quy luật!</text>' +
   '<rect x="296" y="130" width="250" height="58" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="312" y="155" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">Đoạn 2: Trang 10 → 25</text>' +
   '<text x="312" y="177" font-family="Arial,sans-serif" font-size="14" fill="#8a3f15">(25 − 10 + 1) = 16 trang × 2 = 32 cs</text>' +
   '<rect x="568" y="118" width="182" height="70" rx="10" fill="#244d3e"/>' +
   '<text x="588" y="148" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#d9ecc4">Tổng cộng</text>' +
   '<text x="588" y="174" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">9 + 32 = 41 cs</text>' +
   '<rect x="30" y="226" width="740" height="156" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="256" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Cước taxi bậc thang (đi 6 km) — tách theo từng khung giá</text>' +
   '<rect x="52" y="274" width="215" height="62" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="70" y="301" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">2 km đầu: 15k/km</text>' +
   '<text x="70" y="324" font-family="Arial,sans-serif" font-size="14" fill="#2c537d">2 × 15k = 30k</text>' +
   '<text x="278" y="311" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">+</text>' +
   '<rect x="302" y="274" width="230" height="62" rx="10" fill="#e2efd4" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="318" y="301" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">4 km sau (6 − 2): 10k/km</text>' +
   '<text x="318" y="324" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">4 × 10k = 40k</text>' +
   '<text x="544" y="311" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">=</text>' +
   '<rect x="568" y="274" width="182" height="62" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="606" y="312" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#7c4d14">70 nghìn</text>' +
   '<text x="52" y="366" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#9a4a12">⚠ Nhớ công thức đếm đoạn cả 2 đầu mút: (Số cuối − Số đầu) : khoảng cách + 1</text>'
  ),
  imageWhy: 'Từ trang 1 đến 9 dùng 9 chữ số. Từ trang 10 đến 25 có 25 − 10 + 1 = 16 trang, mỗi trang dùng 2 chữ số. Cả hai nhóm dùng 9 + 32 = 41 chữ số.',
  check: ['Em đánh số trang từ 1 đến hết trang 26. Em phải viết tất cả bao nhiêu chữ số?', 'Trang 1 đến 9 dùng 9 chữ số. Trang 10 đến 26 có 26 − 10 + 1 = 17 trang, mỗi trang dùng 2 chữ số. Tổng cộng cần 9 + 17 × 2 = 43 chữ số.'],
  applications: {
   math: [
    'Giải các bài toán đánh số trang sách, số nhà, biển số, và bài toán ngược “dùng hết N chữ số thì đến trang mấy?”.',
    'Từ trang 9 sang trang 10, số chữ số cần viết tăng từ 1 lên 2. Em tách các trang ở chỗ thay đổi ấy để đếm.',
   ],
   realWorld: [
    'Tính hóa đơn tiền điện, tiền nước sinh hoạt theo từng bậc thang giá (50 kWh đầu rẻ hơn bậc sau).',
    'Tính cước taxi công nghệ, phí gửi xe theo giờ đầu và các giờ tiếp theo.',
   ],
  },
  lessons: [
   {
    title: 'Dấu hiệu nhận biết & Quy trình 3 bước tách đoạn',
    body:
     'Hiểu trực quan: Hễ thấy đề có chữ “từ ... trở đi”, “k đầu tiên ... phần sau ...”, hoặc đếm chữ số qua mốc 9→10, 99→100 thì quy luật đã ĐỔI giữa chừng!\n' +
     '• Bước 1 (Tìm ranh giới): Khoanh tròn chính xác mốc mà quy tắc thay đổi (vd trang 9 | trang 10; km thứ 2 | km thứ 3).\n' +
     '• Bước 2 (Đếm chuẩn từng đoạn): Dùng công thức (Cuối − Đầu) : bước + 1 để không thiếu 1 ở đầu mút, rồi nhân với định mức riêng của đoạn đó.\n' +
     '• Bước 3 (Cộng tổng & Kiểm tra phần dư): Nếu là bài toán ngược (cho tổng chữ số, hỏi trang cuối), trừ dần định mức từng đoạn từ bé đến lớn.',
    example:
     'Mốc chữ số hay dùng nhất:\n' +
     '• Từ 1 đến 9: có 9 số × 1 = 9 chữ số.\n' +
     '• Từ 10 đến 99: có (99 − 10 + 1) = 90 số × 2 = 180 chữ số.\n' +
     '• Mốc chẵn từ 2 đến 8: có 4 số × 1 = 4 chữ số; từ 10 đến 98: có (98 − 10) : 2 + 1 = 45 số × 2 = 90 chữ số.',
    trap:
     'Sai: Tính số trang từ 10 đến 25 là 25 − 10 = 15 trang (quên cộng 1!).\n' +
     'Đúng: Cả hai đầu mút đều được tính nên phải là 25 − 10 + 1 = 16 trang.',
   },
   {
    title: 'Ví dụ mẫu từng bước (Xuôi & Ngược chuẩn thi chọn lọc)',
    body:
     'Em hãy xem cả bài toán XUÔI (tìm tổng chữ số) lẫn bài toán NGƯỢC (biết tổng chữ số, tìm số trang cuối):',
    example:
     'Ví dụ 1 (Bài xuôi): Đánh số trang một cuốn vở từ 1 đến 35 cần mấy chữ số?\n' +
     '• Bước 1: Trang 1–9 có 9 trang × 1 = 9 chữ số.\n' +
     '• Bước 2: Trang 10–35 có (35 − 10 + 1) = 26 trang × 2 = 52 chữ số.\n' +
     '• Bước 3: Tổng = 9 + 52 = 61 chữ số.\n\n' +
     'Ví dụ 2 (Bài ngược — hay ra ở đề Ams): Đánh số ngăn tủ liên tiếp từ 1, dùng đúng 85 chữ số. Hỏi có bao nhiêu ngăn?\n' +
     '• Bước 1: 9 ngăn đầu (1–9) tốn 9 chữ số.\n' +
     '• Bước 2: Số chữ số còn lại cho các ngăn 2 chữ số là: 85 − 9 = 76 chữ số.\n' +
     '• Bước 3: Số ngăn 2 chữ số là: 76 : 2 = 38 ngăn.\n' +
     '• Bước 4: Tổng số ngăn = 9 + 38 = 47 ngăn (kiểm tra: ngăn 10 đến 47 có 47 − 10 + 1 = 38 ngăn → đúng!).',
    trap:
     'Sai: Ở Ví dụ 2, tính xong 76 : 2 = 38 rồi kết luận ngăn cuối là 38 (quên cộng 9 ngăn một chữ số ban đầu!).\n' +
     'Đúng: Luôn cộng đủ 9 ngăn đầu: 9 + 38 = 47.',
   },
   {
    title: 'Lỗi hay sai ở đầu mút & Mẹo tự kiểm tra nhanh',
    body:
     'Hai bẫy lớn nhất khi đếm theo đoạn:\n' +
     '• Bẫy 1 (Bỏ quên điểm ở hai đầu cầu/hàng rào): Ví dụ cầu có 10 nhịp và thêm 1 đèn ở mỗi ĐẦU CẦU → nhớ cộng riêng 2 đèn ở hai đầu!\n' +
     '• Bẫy 2 (Đếm trùng mốc đổi): Nếu đoạn 1 là 1–9 thì đoạn 2 phải bắt đầu từ 10 (KHÔNG bắt đầu từ 9!).\n' +
     'Ghi nhớ: Luôn cộng số phần tử của các đoạn lại xem có khớp đúng tổng số trang/km ban đầu không.',
    example:
     'Kiểm tra nhanh Ví dụ 1 (trang 1–35): Đoạn 1 có 9 trang + Đoạn 2 có 26 trang = 35 trang (khớp hoàn toàn, không sót không trùng!).',
    trap:
     'Sai: Đoạn 1 tính 2 km đầu, đoạn 2 đi 5 km lại tính thêm 5 km nữa thành 7 km!\n' +
     'Đúng: Tổng 5 km tách thành 2 km đầu + (5 − 2) = 3 km sau.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Mở tờ hóa đơn tiền điện nhà em tháng trước: giá điện thay đổi ở mốc 50 kWh và 100 kWh như thế nào?'},
   {place: 'home', q: 'Cầm một cuốn truyện tranh mỏng khoảng 48 trang ở nhà: thử nhẩm xem in số trang từ 1 đến 48 cần đúng bao nhiêu chữ số?'},
   {place: 'road', q: 'Nhìn bảng giá taxi hoặc xe ôm công nghệ: 2 km đầu tính giá mở cửa, các km sau tính giá khác — đi 5 km từ nhà đến nhà sách hết bao nhiêu?'},
   {place: 'road', q: 'Khi gửi xe máy ở siêu thị: 2 giờ đầu 5 nghìn, từ giờ thứ 3 thêm 3 nghìn/giờ — gửi 4 giờ hết bao nhiêu?'},
   {place: 'school', q: 'Đánh số danh sách lớp em từ 1 đến sĩ số lớp: cần viết tất cả bao nhiêu chữ số?'},
   {place: 'school', q: 'Đếm số tủ đồ hoặc số bàn trong phòng học nếu hàng đầu xếp 3 bàn, 4 hàng sau mỗi hàng xếp 4 bàn.'},
  ],
 },

 'LOG-5-1': {
  opening: 'Trên bàn có ba hộp đỏ, xanh và vàng. Hộp có quà không màu đỏ. Hộp xanh rỗng. Em loại từng hộp theo hai lời gợi ý ấy thì còn hộp nào?',
  coreIdea: 'Mỗi điều kiện giúp em loại bớt một số lựa chọn. Giữ lại lựa chọn thỏa tất cả các điều kiện.',
  svg: wrapSvg('Kỹ thuật thám tử: Lọc danh sách & Bảng loại trừ ✓ / ✗',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Cách 1: Phễu lọc từng điều kiện</text>' +
   '<rect x="52" y="112" width="310" height="44" rx="10" fill="#ffffff" stroke="#85a68c" stroke-width="1.5"/>' +
   '<text x="68" y="139" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">Tất cả số tổng chữ số = 6 (10–39): 15, 24, 33</text>' +
   '<text x="195" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">↓ Lọc 1: 2 chữ số khác nhau</text>' +
   '<rect x="74" y="188" width="266" height="44" rx="10" fill="#fff6e9" stroke="#d49c4b" stroke-width="1.5"/>' +
   '<text x="94" y="215" font-family="Arial,sans-serif" font-size="14" fill="#7c4d14">Loại 33  →  Còn lại: 15, 24</text>' +
   '<text x="195" y="252" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">↓ Lọc 2: Hàng đơn vị chẵn</text>' +
   '<rect x="112" y="264" width="190" height="48" rx="10" fill="#244d3e"/>' +
   '<text x="148" y="294" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#ffffff">Chốt mã: 24 ✓</text>' +
   '<text x="52" y="344" font-family="Arial,sans-serif" font-size="13.5" fill="#355849">Kiểm lại: 2≠4, 2+4=6, đơn vị 4 chẵn (đúng!)</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Cách 2: Bảng loại trừ 3×3</text>' +
   '<text x="424" y="118" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">An không cửa 2 · Bình cửa 1 · 3 cửa khác nhau</text>' +
   '<rect x="430" y="136" width="315" height="165" rx="8" fill="#fbfdf9" stroke="#9eb8a3" stroke-width="1.5"/>' +
   '<line x1="510" y1="136" x2="510" y2="301" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="588" y1="136" x2="588" y2="301" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="666" y1="136" x2="666" y2="301" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="430" y1="178" x2="745" y2="178" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="430" y1="220" x2="745" y2="220" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="430" y1="260" x2="745" y2="260" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<text x="530" y="163" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Cửa 1</text>' +
   '<text x="608" y="163" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Cửa 2</text>' +
   '<text x="686" y="163" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Cửa 3</text>' +
   '<text x="454" y="205" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Bình</text>' +
   '<text x="542" y="205" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f855a">✓</text>' +
   '<text x="620" y="205" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">✗</text>' +
   '<text x="698" y="205" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">✗</text>' +
   '<text x="458" y="245" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">An</text>' +
   '<text x="542" y="245" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">✗</text>' +
   '<text x="620" y="245" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">✗</text>' +
   '<text x="698" y="245" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f855a">✓</text>' +
   '<text x="455" y="286" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Chi</text>' +
   '<text x="542" y="286" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">✗</text>' +
   '<text x="620" y="286" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f855a">✓</text>' +
   '<text x="698" y="286" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">✗</text>' +
   '<text x="424" y="335" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">Mẹo: Chốt ô ✓ là gạch ✗ cả hàng và cột đó!</text>'
  ),
  imageWhy: 'Xét 15, 24 và 33. Cả ba đều có tổng hai chữ số bằng 6. Loại 33 vì hai chữ số trùng nhau. Loại 15 vì chữ số hàng đơn vị lẻ. Còn 24.',
  check: ['Trong ba số 15, 24 và 33, số nào có hai chữ số khác nhau, tổng hai chữ số bằng 6 và chữ số hàng đơn vị lẻ?', 'Chọn 15 vì 1 + 5 = 6, hai chữ số khác nhau và 5 là số lẻ.'],
  applications: {
   math: [
    'Giải các bài toán logic trinh thám, xếp thứ hạng, Sudoku và mật mã số.',
    'Trực tiếp hỗ trợ các câu Logic Elimination trong đề thi Ams, Archimedes và Tiếng Anh chuyên.',
   ],
   realWorld: [
    'Lọc sản phẩm hoặc chuyến bay theo nhiều tiêu chí (giá, giờ đi, màu sắc) để chọn phương án duy nhất hợp lý.',
    'Sắp xếp lịch trực nhật, chia phòng hoặc tìm lỗi hỏng trong máy móc bằng cách loại trừ từng nguyên nhân.',
   ],
  },
  lessons: [
   {
    title: 'Chọn manh mối “mạnh nhất” để chốt trước',
    body:
     'Hiểu trực quan: Đừng đọc manh mối 1 rồi đoán ngay! Hãy lướt hết cả đề để tìm manh mối CỐ ĐỊNH một vị trí (“Bình chọn cửa 1”) hoặc LOẠI ĐƯỢC NHIỀU NHẤT (“An không chọn cửa 1, không chọn cửa 2”).\n' +
     '• Với bài ghép cặp (Người – Đồ vật / Màu / Cửa): Kẻ bảng, đánh ✓ vào ô chắc chắn và gạch ✗ toàn bộ hàng và cột của ô đó.\n' +
     '• Với bài tìm số mật mã: Liệt kê danh sách ứng viên theo điều kiện hẹp nhất trước, rồi lọc lần lượt qua các điều kiện còn lại.',
    example:
     'Ví dụ: A, B, C giữ 3 thẻ 4, 5, 6 khác nhau. A chẵn, B không giữ 4, C lớn hơn A.\n' +
     '• Vì C > A nên A không thể là 6 (số lớn nhất) ⇒ A chỉ có thể là 4 hoặc 5.\n' +
     '• Thêm dữ kiện A chẵn ⇒ chốt ngay A = 4!\n' +
     '• Còn 5 và 6 cho B, C (B và C đều > 4), nếu đề cho thêm C chẵn ⇒ C = 6, B = 5.',
    trap:
     'Sai: Quên dữ kiện “khác nhau” (chọn hai người cùng giữ một số) hoặc chỉ kiểm tra 2/3 điều kiện rồi vội ghi đáp số.\n' +
     'Đúng: Sau khi tìm ra đáp án, đọc lại TỪNG câu trong đề để xác nhận không vi phạm bất kỳ manh mối nào.',
   },
   {
    title: 'Sơ đồ mũi tên cho bài xếp thứ tự',
    body:
     'Khi đề có các từ “đứng trước”, “cao hơn”, “nặng hơn”, “về đích sớm hơn”, vẽ mũi tên một chiều từ lớn → bé (hoặc trước → sau) rồi đọc lại từng mũi tên thành lời để kiểm tra chiều so sánh.\n' +
     '• Quy ước thống nhất: Người giải 1 / về trước nằm bên TRÁI; người về sau nằm bên PHẢI.',
    example:
     'Ví dụ: 4 bạn Minh, Khoa, Lan, Huy chạy thi. Khoa về trước Lan, Minh về sau Huy, Lan về trước Huy.\n' +
     '• Nối chuỗi mũi tên: Khoa → Lan → Huy → Minh.\n' +
     '• Đọc ngay kết quả: Khoa hạng 1, Lan hạng 2, Huy hạng 3, Minh hạng 4!',
    trap:
     'Sai: Đọc “Minh về sau Huy” lại vẽ Minh → Huy (nhầm chiều!).\n' +
     'Đúng: “Minh về sau Huy” nghĩa là Huy về TRƯỚC Minh ⇒ Huy → Minh.',
   },
   {
    title: 'Kiểm tra ngược toàn bộ điều kiện (Bước chốt điểm)',
    body:
     'Đọc lại câu hỏi cuối. Em cần tìm tổng thứ hạng hay tên bạn đứng thứ hai?\n' +
     'Ghi nhớ: Gạch chân đúng đối tượng câu hỏi cuối đang hỏi trước khi gõ đáp số!',
    example:
     'Nếu tìm ra Sen (1), Trúc (2), Mai (3) mà đề hỏi “Tổng thứ hạng của Sen và Mai”, đáp số là 1 + 3 = 4 (không phải 3!).',
    trap:
     'Sai: Tìm đúng người nhưng nhập nhầm giá trị của người khác hoặc quên phép cộng cuối cùng.\n' +
     'Đúng: Viết rõ bảng kết quả rồi đối chiếu lại câu hỏi cuối.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Chơi 1 ván Sudoku 4×4 hoặc 6×6 trên giấy: mỗi ô điền số chính là dùng bảng loại trừ theo hàng và cột!'},
   {place: 'home', q: 'Khi tìm 1 món đồ bị thất lạc trong nhà (chìa khóa không ở bếp, không ở bàn học...), em đang dùng tư duy loại trừ gì?'},
   {place: 'road', q: 'Đứng ở bến xe buýt có 4 tuyến (01, 08, 14, 32): chỉ những tuyến đi qua công viên và hoạt động sau 18h mới hợp — em lọc ra tuyến nào?'},
   {place: 'road', q: 'Nhìn biển số xe trên đường. Nếu biết 2 chữ số cuối khác nhau, đều chẵn và tổng bằng 10, em đoán ra những cặp số nào?'},
   {place: 'school', q: 'Xếp thứ tự 4 bạn trong tổ theo chiều cao mà không đo thước — chỉ dùng 3 lần so sánh trực tiếp làm sao xếp đúng?'},
   {place: 'school', q: 'Tự đặt 1 câu đố 3 manh mối về 3 hộp bút màu cho bạn cùng bàn giải thử bằng bảng loại trừ!'},
  ],
 },

 'LOG-5-2': {
  opening: 'Buổi sáng cửa hàng bán một nửa số vở. Buổi chiều bán một nửa số còn lại. Buổi chiều bán một nửa số vở ban đầu hay một nửa số vở sau buổi sáng?',
  coreIdea: 'Ghi rõ mỗi phân số chỉ phần nào của số ban đầu. Khi tính ngược, em cần tìm lại lượng còn lại sau lần cho đi.',
  svg: wrapSvg('Tua ngược cuộn băng: Xuôi đọc đề — Ngược tìm số ban đầu',
   // Top row: Forward flow
   '<rect x="28" y="60" width="744" height="106" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="46" y="84" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">CHIỀU XUÔI (tóm tắt đề): Lúc đầu có ? → cho 1/4 số táo (còn 3/4) → thêm 5 quả → cuối còn 20 quả</text>' +
   '<rect x="48" y="98" width="136" height="52" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>' +
   '<text x="72" y="129" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Lúc đầu (?)</text>' +
   '<line x1="184" y1="124" x2="314" y2="124" stroke="#2f664b" stroke-width="2.5"/>' +
   '<polygon points="314,119 324,124 314,129" fill="#2f664b"/>' +
   '<text x="194" y="114" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">Cho 1/4 → còn 3/4</text>' +
   '<rect x="326" y="98" width="144" height="52" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>' +
   '<text x="348" y="129" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Sau lượt 1 (?)</text>' +
   '<line x1="470" y1="124" x2="594" y2="124" stroke="#2f664b" stroke-width="2.5"/>' +
   '<polygon points="594,119 604,124 594,129" fill="#2f664b"/>' +
   '<text x="502" y="114" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">Thêm 5 (+5)</text>' +
   '<rect x="606" y="98" width="144" height="52" rx="10" fill="#244d3e"/>' +
   '<text x="628" y="129" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">Cuối: 20 quả</text>' +
   // Middle row: Backward flow
   '<rect x="28" y="178" width="744" height="106" rx="14" fill="#fff6eb" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="46" y="202" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#9a4215">CHIỀU NGƯỢC (tính từ PHẢI sang TRÁI — đảo ngược từng phép tính):</text>' +
   '<rect x="48" y="216" width="136" height="52" rx="10" fill="#c85a32"/>' +
   '<text x="68" y="247" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#ffffff">20 quả ✓</text>' +
   '<line x1="324" y1="242" x2="196" y2="242" stroke="#c85a32" stroke-width="2.5"/>' +
   '<polygon points="196,237 186,242 196,247" fill="#c85a32"/>' +
   '<text x="206" y="232" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#9a4215">15 : 3 × 4 = 20</text>' +
   '<rect x="326" y="216" width="144" height="52" rx="10" fill="#ffffff" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="352" y="247" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#9a4215">15 quả (= 3/4)</text>' +
   '<line x1="604" y1="242" x2="482" y2="242" stroke="#c85a32" stroke-width="2.5"/>' +
   '<polygon points="482,237 472,242 482,247" fill="#c85a32"/>' +
   '<text x="502" y="232" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#9a4215">Bớt 5 (−5)</text>' +
   '<rect x="606" y="216" width="144" height="52" rx="10" fill="#ffffff" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="634" y="247" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#9a4215">Bắt đầu: 20</text>' +
   // Bottom cheat sheet: Inversion pairs
   '<rect x="28" y="296" width="744" height="96" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="46" y="323" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Bảng đổi phép tính khi đi ngược (cực quan trọng!):</text>' +
   '<rect x="44" y="336" width="122" height="42" rx="8" fill="#edf5e3"/>' +
   '<text x="64" y="362" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">+ a  ↔  − a</text>' +
   '<rect x="176" y="336" width="122" height="42" rx="8" fill="#edf5e3"/>' +
   '<text x="196" y="362" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">× a  ↔  : a</text>' +
   '<rect x="308" y="336" width="216" height="42" rx="8" fill="#fff0d8"/>' +
   '<text x="320" y="362" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#8a441a">Cho 1/4 (còn 3/4) → :3 ×4</text>' +
   '<rect x="534" y="336" width="222" height="42" rx="8" fill="#e6eef7"/>' +
   '<text x="546" y="362" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">Giảm 25% (còn 75%) → :75%</text>'
  ),
  imageWhy: 'Cuối cùng có 20 quả táo. Bỏ 5 quả mới thêm thì còn 15 quả. Đây là 3 phần trong 4 phần bằng nhau lúc đầu. Mỗi phần có 5 quả nên ban đầu có 20 quả.',
  check: ['Lan cho đi 1/4 số táo rồi mua thêm 5 quả, cuối cùng có 20 quả. Vì sao 20 quả này chưa phải là 3 phần bằng nhau còn lại sau khi cho?', 'Trong 20 quả cuối còn có 5 quả mới thêm. Chỉ 15 quả còn lại sau khi bớt 5 mới ứng với 3 phần.'],
  applications: {
   math: [
    'Giải nhanh các bài toán tìm x nhiều tầng ngoặc, bài toán phân số “số còn lại”, và các câu điểm cao trong đề khảo sát vào lớp 6 (Ams, Archimedes, Trần Đại Nghĩa).',
    'Sau khi bán 1/4 số cam, cửa hàng còn 18 quả. Ba phần bằng nhau có 18 quả nên một phần có 6 quả. Lúc đầu có 24 quả.',
   ],
   realWorld: [
    'Tính ngược giờ xuất phát: biết 7:30 phải tới trường, đi xe mất 20 phút, ăn sáng 15 phút → phải dậy chậm nhất lúc 6:55!',
    'Kiểm tra lại số tiền mang đi chợ ban đầu khi biết tiền thừa trong ví và các món đã mua, hoặc tính giá gốc trước khuyến mãi.',
   ],
  },
  lessons: [
   {
    title: 'Bước 1: Sơ đồ 2 chiều & Bảng phép tính đảo ngược',
    body:
     'Hiểu trực quan: Khi em mặc tất trước rồi mới đi giày, thì lúc về nhà cởi ra em PHẢI làm ngược thứ tự: cởi giày trước rồi mới cởi tất! Bài toán lần ngược cũng hệt như vậy:\n' +
     '• Quy tắc 1 (Đảo THỨ TỰ): Việc gì xảy ra SAU CÙNG thì phải gỡ bỏ ĐẦU TIÊN.\n' +
     '• Quy tắc 2 (Đảo PHÉP TÍNH):\n' +
     '  - Nhận thêm a (+a) ⇄ Bớt đi a (−a).\n' +
     '  - Cho đi / bán bớt a (−a) ⇄ Cộng trả lại a (+a).\n' +
     '  - Gấp đôi (×2) ⇄ Chia 2 (:2); còn một nửa (:2) ⇄ Nhân 2 (×2).\n' +
     '  - Cho đi 1/n (còn lại (n − 1)/n) ⇄ Chia cho (n − 1) rồi nhân n!\n' +
     '  - Còn lại p% (ví dụ còn 75%) ⇄ Chia cho 75 rồi nhân 100 (hoặc chia 3/4 = nhân 4/3).\n' +
     'Ghi nhớ: Luôn viết ra “phần CÒN LẠI” sau mỗi bước phân số — tuyệt đối đừng nhầm phân số “đã cho” với phân số “còn lại”!',
    example:
     'Nhẩm nhanh 3 phép đảo ngược quen thuộc:\n' +
     '• Bán đi 1/3 → còn 2/3. Nếu còn 14 quả ⇒ trước đó có 14 : 2 × 3 = 21 quả.\n' +
     '• Vơi đi 1 nửa (1/2) → còn 1/2. Nếu còn 10 lít ⇒ trước đó có 10 × 2 = 20 lít.\n' +
     '• Thu nhỏ còn 75% (= 3/4) → nếu còn 18 cm ⇒ ban đầu là 18 : 3 × 4 = 24 cm.',
    trap:
     'Sai: Thấy “cho đi 1/4 còn 15” liền lấy 15 × 4 = 60 (tưởng 15 là 1/4!).\n' +
     'Đúng: Cho đi 1/4 thì CÒN LẠI 1 − 1/4 = 3/4. Vậy 15 ứng với 3 phần ⇒ 1 phần là 15 : 3 = 5 ⇒ ban đầu 5 × 4 = 20.',
   },
   {
    title: 'Bước 2: 3 Ví dụ mẫu từ cơ bản đến nhiều thời điểm lặp lại',
    body:
     'Càng nhiều thời điểm, vẽ từng ô [Mốc 0] → [Mốc 1] → [Mốc 2] → [Cuối] càng giúp đầu óc sáng rõ, không bao giờ rối!',
    example:
     'Ví dụ 1 (2 thời điểm liên tiếp có phân số “còn lại”): Một thư viện buổi sáng cho mượn 1/4 số sách, buổi chiều cho mượn tiếp 1/3 số sách CÒN LẠI thì trên kệ còn 18 cuốn. Hỏi ban đầu có mấy cuốn?\n' +
     '• Vẽ xuôi: [Ban đầu] —(mượn 1/4 → còn 3/4)→ [Sau sáng] —(mượn 1/3 → còn 2/3)→ [Cuối: 18].\n' +
     '• Đi ngược lượt chiều: 18 cuốn ứng với 2/3 số sách sau sáng ⇒ Sau sáng có: 18 : 2 × 3 = 27 (cuốn).\n' +
     '• Đi ngược lượt sáng: 27 cuốn ứng với 3/4 số sách ban đầu ⇒ Ban đầu có: 27 : 3 × 4 = 36 (cuốn).\n' +
     '• Thử xuôi kiểm tra: 36 mượn 1/4 (9) còn 27; 27 mượn 1/3 (9) còn 18 (đúng với số còn lại trong đề).\n\n' +
     'Ví dụ 2 (2 lượt lặp giống nhau — dạng hay ra thi!): Một bình nước cứ mỗi lượt bị rót ra một nửa rồi đổ thêm 4 lít. Sau 2 lượt như vậy trong bình có 12 lít. Hỏi lúc đầu bình có mấy lít?\n' +
     '• Tách rõ 2 lượt: [Ban đầu] —(:2 rồi +4)→ [Sau lượt 1] —(:2 rồi +4)→ [Cuối: 12].\n' +
     '• Gỡ lượt 2 (đảo +4 trước rồi mới ×2): (12 − 4) × 2 = 8 × 2 = 16 lít (đây là nước sau lượt 1).\n' +
     '• Gỡ lượt 1 (đảo +4 trước rồi mới ×2): (16 − 4) × 2 = 12 × 2 = 24 lít (nước lúc đầu!).\n' +
     '• Thử xuôi kiểm tra: Lượt 1: 24 : 2 + 4 = 16 lít; Lượt 2: 16 : 2 + 4 = 12 lít (CHUẨN!).\n\n' +
     'Ví dụ 3 (Kết hợp phần trăm & cắt bớt): Một tấm vải co lại còn 80% chiều dài rồi bị cắt bỏ 2 m thì còn 10 m. Chiều dài ban đầu là bao nhiêu?\n' +
     '• Trước khi cắt 2 m: 10 + 2 = 12 m (ứng với 80% = 4/5 ban đầu).\n' +
     '• Chiều dài ban đầu: 12 : 4 × 5 = 15 m.',
    trap:
     'Sai: Ở Ví dụ 2, đảo sai thứ tự (lấy 12 × 2 − 4 = 20 thay vì (12 − 4) × 2 = 16!).\n' +
     'Đúng: Vì “đổ thêm 4 lít” xảy ra SAU CÙNG nên khi tua ngược phải TRỪ 4 TRƯỚC, rồi mới NHÂN 2!',
   },
   {
    title: 'Bước 3. Thử lại theo thứ tự các việc đã xảy ra',
    body:
     'Sau khi tính ngược để tìm số ban đầu, em có thể tự thử lại.\n' +
     '• Lấy số ban đầu em vừa tìm được, làm lại đúng từng hành động đề bài kể từ đầu đến cuối. Nếu chưa khớp số cuối trong đề, em kiểm tra thứ tự làm ngược từng phép tính.',
    example:
     'Nếu ở Ví dụ 2 em tính nhầm ra 20 lít, chạy xuôi thử: 20 : 2 + 4 = 14 lít; lượt 2: 14 : 2 + 4 = 11 lít ≠ 12 lít → phát hiện sai ngay lập tức!',
    trap:
     'Sai: Gộp “bán 1/4 rồi bán 1/3 số còn lại” thành bán 1/4 + 1/3 = 7/12 (SAI vì 1/3 là của phần CÒN LẠI, không phải của ban đầu!).\n' +
     'Đúng: Luôn đi ngược từng thời điểm một, mỗi thời điểm gắn với đúng “toàn thể” ngay trước nó.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Nếu 7:15 sáng em phải bước ra khỏi cửa, đánh răng rửa mặt mất 10 phút, ăn sáng 15 phút, thay đồ 5 phút — lần ngược lại xem em phải thức dậy lúc mấy giờ?'},
   {place: 'home', q: 'Mẹ để 1 đĩa bánh trên bàn, em ăn 1/3, bố ăn thêm 2 cái thì trên đĩa còn 6 cái. Thử lần ngược xem lúc đầu mẹ để mấy cái bánh?'},
   {place: 'road', q: 'Cửa hàng đồ chơi giảm 20% giá niêm yết rồi tặng thêm phiếu giảm 10 nghìn nữa nên giá trả là 70 nghìn. Thử lần ngược tìm giá gốc!'},
   {place: 'road', q: 'Trên xe buýt: trạm 1 có 5 người xuống, 3 người lên; trạm 2 có nửa số khách xuống thì còn 12 người trên xe. Lúc đầu xe có mấy khách?'},
   {place: 'school', q: 'Nếu tiết thi kết thúc lúc 9:30, bài thi kéo dài 45 phút và trước đó thầy phát đề dặn dò 10 phút, buổi thi bắt đầu từ mấy giờ?'},
   {place: 'school', q: 'Chơi trò “Đoán số trong đầu” với bạn: bảo bạn chọn 1 số, nhân 2, cộng 6 rồi đọc kết quả cuối — em lần ngược đọc trúng ngay số bạn nghĩ!'},
  ],
 },

 'LOG-5-3': {
  opening: 'Em ghép hai khối lập phương giống nhau, áp sát trọn một mặt của khối này vào một mặt của khối kia. Có mấy mặt bị che ở chỗ ghép?',
  coreIdea: 'Một chỗ hai khối lập phương áp trọn mặt vào nhau che mất hai mặt nhỏ, mỗi khối một mặt.',
  svg: wrapSvg('Nhìn xuyên hình 3D: Đếm mặt lộ ra & mặt bị che khi ghép khối',
   '<rect x="28" y="62" width="355" height="320" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="46" y="90" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ghép 2 khối lập phương sát 1 mặt</text>' +
   // Left cube
   '<polygon points="75,165 165,165 200,130 110,130" fill="#f1e1bc" stroke="#2f664b" stroke-width="2.5"/>' +
   '<rect x="75" y="165" width="90" height="90" fill="#e2efd4" stroke="#2f664b" stroke-width="2.5"/>' +
   // Glued interface (dashed orange)
   '<polygon points="165,165 200,130 200,220 165,255" fill="#fde3cc" fill-opacity="0.9" stroke="#c85a32" stroke-width="3" stroke-dasharray="6 4"/>' +
   // Right cube
   '<polygon points="165,165 255,165 290,130 200,130" fill="#f1e1bc" stroke="#2f664b" stroke-width="2.5"/>' +
   '<polygon points="255,165 290,130 290,220 255,255" fill="#c4dbb0" stroke="#2f664b" stroke-width="2.5"/>' +
   '<rect x="165" y="165" width="90" height="90" fill="#e2efd4" stroke="#2f664b" stroke-width="2.5"/>' +
   '<text x="48" y="290" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#c85a32">1 chỗ dán = che khuất ĐÚNG 2 mặt!</text>' +
   '<text x="48" y="318" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Ban đầu: 2 khối × 6 mặt = 12 mặt</text>' +
   '<text x="48" y="344" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• Mặt lộ ra ngoài: 12 − 2 = 10 mặt</text>' +
   '<rect x="400" y="62" width="372" height="320" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="420" y="90" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Phân loại khối lập phương nhỏ sơn 6 mặt</text>' +
   '<text x="420" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">Khối lớn cạnh n (vd n = 4 → 64 khối nhỏ):</text>' +
   '<rect x="420" y="130" width="332" height="50" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="434" y="153" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#9a4215">• Sơn 3 mặt (ở 8 ĐỈNH): luôn = 8 khối</text>' +
   '<text x="434" y="172" font-family="Arial,sans-serif" font-size="12.5" fill="#9a4215">Luôn bằng 8 với mọi n ≥ 2</text>' +
   '<rect x="420" y="190" width="332" height="50" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="434" y="213" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">• Sơn 2 mặt (trên 12 CẠNH trừ góc):</text>' +
   '<text x="434" y="232" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">12 × (n − 2)   (vd n=4: 12 × 2 = 24)</text>' +
   '<rect x="420" y="250" width="332" height="50" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="434" y="273" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• Sơn 1 mặt (giữa 6 MẶT): 6 × (n − 2)²</text>' +
   '<text x="434" y="292" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">vd n=4: 6 × 4 = 24 khối</text>' +
   '<rect x="420" y="310" width="332" height="50" rx="10" fill="#f3f4f6" stroke="#8b949e" stroke-width="1.5"/>' +
   '<text x="434" y="340" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#374151">• Sơn 0 mặt (lõi trong): (n − 2)³</text>'
  ),
  imageWhy: 'Hai khối rời có 6 + 6 = 12 mặt nhỏ. Hai mặt chạm nhau bị che nên còn nhìn thấy từ bên ngoài 12 − 2 = 10 mặt nhỏ.',
  check: ['Ghép 3 khối lập phương bằng nhau thành một hàng thẳng. Hai khối cạnh nhau áp sát trọn một mặt. Kể cả mặt dưới, có bao nhiêu mặt nhỏ ở bên ngoài?', 'Ba khối có 18 mặt nhỏ và 2 chỗ tiếp xúc. Bốn mặt bị che nên còn 18 − 4 = 14 mặt nhỏ.'],
  applications: {
   math: [
    'Nâng cao tư duy Hình học không gian (Hộp chữ nhật, Lập phương, Diện tích toàn phần lớp 5 và Hình lăng trụ lớp 7).',
    'Giải tự tin dạng bài đếm mặt sơn khối rubik trong đề thi chuyên và kỳ thi toán quốc tế (SASMO, IMAS).',
   ],
   realWorld: [
    'Xếp thùng hàng hoặc hộp quà sát nhau cần tính đúng diện tích giấy gói hoặc sơn phủ phần bên ngoài.',
    'Quan sát khối Rubik 3×3. Có 8 viên ở góc, mỗi viên lộ 3 màu. Mỗi cạnh có một viên lộ 2 màu ở giữa, tổng cộng 12 viên. Mỗi mặt có một viên tâm chỉ lộ 1 màu.',
   ],
  },
  lessons: [
   {
    title: 'Khi ghép hai khối sát nhau, vì sao hai mặt tiếp xúc bị che?',
    body:
     'Hiểu trực quan: Khi đặt 2 cuốn sách ép mặt bìa vào nhau, cả bìa cuốn 1 lẫn bìa cuốn 2 ở chỗ tiếp xúc đều biến mất khỏi mắt nhìn!\n' +
     '• Công thức ghép khối: Tổng diện tích bao ngoài = Tổng diện tích rời ban đầu − 2 × (Diện tích các chỗ dán).\n' +
     '• Khi khối đặt trên bàn: nếu đề hỏi “mặt không chạm bàn” thì nhớ trừ thêm mặt đáy tiếp xúc bàn.',
    example:
     'Ví dụ: Dán thẳng hàng 4 khối lập phương đơn vị. Tính tổng số mặt đơn vị lộ ra (kể cả đáy).\n' +
     '• 4 khối rời có: 4 × 6 = 24 mặt.\n' +
     '• Xếp thẳng hàng có 3 chỗ ghép ⇒ bị che khuất 3 × 2 = 6 mặt.\n' +
     '• Còn lộ ra: 24 − 6 = 18 mặt.',
    trap:
     'Sai: Thấy 1 chỗ dán chỉ trừ 1 mặt (24 − 3 = 21 mặt).\n' +
     'Đúng: Mỗi chỗ dán có mặt của CẢ hai khối áp vào nhau nên phải trừ 2 lần diện tích chỗ dán!',
   },
   {
    title: 'Bí quyết đếm khối lập phương nhỏ sơn 3, 2, 1, 0 mặt',
    body:
     'Hãy tưởng tượng một khối Rubik cạnh n × n × n được nhúng vào thùng sơn cả 6 mặt:\n' +
     '• Sơn 3 mặt: chỉ nằm ở 8 đỉnh góc ⇒ luôn là 8 khối.\n' +
     '• Sơn 2 mặt: nằm dọc 12 cạnh (bỏ 2 đầu đỉnh ở mỗi cạnh) ⇒ 12 × (n − 2) khối.\n' +
     '• Sơn 1 mặt: nằm ở ruột của 6 mặt (bỏ viền ngoài) ⇒ 6 × (n − 2) × (n − 2) khối.\n' +
     '• Không sơn mặt nào (0 mặt): nằm chìm trong lõi ⇒ (n − 2) × (n − 2) × (n − 2) khối.',
    example:
     'Kiểm tra với khối Rubik 3 × 3 × 3 (tổng 27 khối nhỏ, n = 3 → n − 2 = 1):\n' +
     '• 3 mặt: 8 khối  |  2 mặt: 12 × 1 = 12 khối  |  1 mặt: 6 × 1 = 6 khối  |  0 mặt: 1 × 1 × 1 = 1 khối.\n' +
     '• Cộng kiểm tra tổng: 8 + 12 + 6 + 1 = 27 khối (khớp tuyệt đối!).',
    trap:
     'Sai: Quên trừ 2 khối góc khi đếm khối sơn 2 mặt trên cạnh (lấy 12 × n thay vì 12 × (n − 2)).\n' +
     'Đúng: Cộng tổng 4 nhóm lại phải bằng đúng n³!',
   },
   {
    title: 'Đếm 6 hướng nhìn (Trước – Sau – Trái – Phải – Trên – Dưới)',
    body:
     'Với hình ghép không thẳng hàng (hình chữ L, bậc thang), thay vì trừ chỗ dán có thể đếm từng hướng nhìn:\n' +
     '• Nhìn từ Trên và Dưới; Trái và Phải; Trước và Sau — cộng số ô thấy ở cả 6 hướng là ra ngay diện tích mặt ngoài!',
    example:
     'Khối hộp 3 × 2 × 1: Trước + Sau = 2 × (3×1) = 6; Trái + Phải = 2 × (2×1) = 4; Trên + Dưới = 2 × (3×2) = 12 ⇒ Tổng = 22 đơn vị vuông.',
    trap:
     'Sai: Quên đếm mặt đáy khi đề ghi “sơn cả 6 phía” hoặc lại đếm mặt đáy khi đề ghi “không sơn mặt chạm đất”.\n' +
     'Đúng: Đọc kỹ xem đề có tính mặt đáy hay không!',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Cầm khối Rubik 3×3 ở nhà: đếm tận tay xem có đúng 8 viên 3 màu, 12 viên 2 màu và 6 viên 1 màu không?'},
   {place: 'home', q: 'Xếp 2 hộp sữa tươi sát mặt rộng vào nhau: diện tích vỏ hộp chạm tay bên ngoài giảm đi bao nhiêu so với 2 hộp rời?'},
   {place: 'road', q: 'Quan sát 2 ngôi nhà phố xây sát tường nhau: bức tường chung ở giữa không cần sơn mặt ngoài — đó chính là mặt khuất!'},
   {place: 'road', q: 'Nhìn một chồng gạch xây dựng xếp thành khối hộp ngoài công trình: ước lượng xem có bao nhiêu viên nằm lọt hoàn toàn bên trong?'},
   {place: 'school', q: 'Đặt 3 hộp phấn thẳng hàng trên bàn giáo viên: đếm xem có bao nhiêu mặt hộp lộ ra không chạm bàn và không chạm nhau?'},
   {place: 'school', q: 'Khi kê 2 bàn học hình chữ nhật sát cạnh dài với nhau, tổng số cạnh bàn ngồi được xung quanh thay đổi thế nào?'},
  ],
 },

 'LOG-5-4': {
  opening: 'Em xếp một hình vuông gồm 4 hàng, mỗi hàng 4 ô. Muốn thêm một hàng và một cột để được hình vuông có 5 ô mỗi cạnh, ô ở góc mới có được đếm hai lần không?',
  coreIdea: 'Muốn biết một hình lớn thêm bao nhiêu ô, hãy chỉ đếm những ô vừa thêm vào.',
  svg: wrapSvg('Nhìn phần mới thêm vào thay vì đếm lại từ đầu',
   '<rect x="28" y="64" width="350" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Mở rộng hình vuông 3×3 lên 4×4</text>' +
   // 3x3 green grid (cell 44px) at x=66, y=114
   '<rect x="66" y="114" width="132" height="132" fill="#c7e0b4" stroke="#2f664b" stroke-width="2"/>' +
   '<line x1="110" y1="114" x2="110" y2="246" stroke="#2f664b" stroke-width="1.5"/>' +
   '<line x1="154" y1="114" x2="154" y2="246" stroke="#2f664b" stroke-width="1.5"/>' +
   '<line x1="66" y1="158" x2="198" y2="158" stroke="#2f664b" stroke-width="1.5"/>' +
   '<line x1="66" y1="202" x2="198" y2="202" stroke="#2f664b" stroke-width="1.5"/>' +
   // Added right column (3 cells) + bottom row (3 cells) + corner (1 cell) in orange
   '<rect x="198" y="114" width="44" height="132" fill="#fde3cc" stroke="#c85a32" stroke-width="2"/>' +
   '<line x1="198" y1="158" x2="242" y2="158" stroke="#c85a32" stroke-width="1.5"/>' +
   '<line x1="198" y1="202" x2="242" y2="202" stroke="#c85a32" stroke-width="1.5"/>' +
   '<rect x="66" y="246" width="132" height="44" fill="#fde3cc" stroke="#c85a32" stroke-width="2"/>' +
   '<line x1="110" y1="246" x2="110" y2="290" stroke="#c85a32" stroke-width="1.5"/>' +
   '<line x1="154" y1="246" x2="154" y2="290" stroke="#c85a32" stroke-width="1.5"/>' +
   '<rect x="198" y="246" width="44" height="44" fill="#f6b27a" stroke="#c85a32" stroke-width="2.5"/>' +
   '<text x="213" y="274" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#7a2c0a">+1</text>' +
   '<text x="255" y="182" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">+3 ô (cột)</text>' +
   '<text x="90" y="316" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">+3 ô (hàng) + 1 góc</text>' +
   '<text x="48" y="352" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Phần tăng = 2 × cạnh cũ + 1 = 7 ô</text>' +
   '<rect x="398" y="64" width="374" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="418" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">3 quy luật phần tăng hay gặp nhất</text>' +
   '<rect x="418" y="112" width="334" height="72" rx="10" fill="#edf5e3"/>' +
   '<text x="434" y="138" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1d4436">1) Mở rộng hình vuông cạnh a → a + 1:</text>' +
   '<text x="434" y="164" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">Thêm = 2 × a + 1  ⇒  a = (Thêm − 1) : 2</text>' +
   '<rect x="418" y="196" width="334" height="72" rx="10" fill="#e6eef7"/>' +
   '<text x="434" y="222" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1e446b">2) Bậc thang 1 + 2 + 3 + ... + n:</text>' +
   '<text x="434" y="248" font-family="Arial,sans-serif" font-size="14" fill="#2c537d">Ghép cặp đầu–cuối: n × (n + 1) : 2</text>' +
   '<rect x="418" y="280" width="334" height="78" rx="10" fill="#fff6eb"/>' +
   '<text x="434" y="306" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#8a441a">3) Thêm người mới vào nhóm bắt tay:</text>' +
   '<text x="434" y="330" font-family="Arial,sans-serif" font-size="13.5" fill="#8a441a">Nhóm đang có k người → thêm người thứ k+1</text>' +
   '<text x="434" y="348" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#8a441a">tạo thêm đúng k cái bắt tay mới!</text>'
  ),
  imageWhy: 'Từ hình vuông 3 × 3 sang 4 × 4, em thêm một hàng 3 ô, một cột 3 ô và 1 ô ở góc. Tổng cộng thêm 7 ô.',
  check: ['Em xếp một hình vuông có 4 hàng, mỗi hàng 4 ô. Muốn mở rộng thành 5 hàng, mỗi hàng 5 ô, em cần thêm bao nhiêu ô vuông?', 'Thêm 4 + 4 + 1 = 9 ô. Kiểm tra bằng 25 − 16 = 9.'],
  applications: {
   math: [
    'Hiểu trực quan hằng đẳng thức (a + 1)² − a² = 2a + 1 ngay từ lớp 5 mà chưa cần đại số!',
    'Giải nhanh các bài toán dãy hình tăng trưởng, tổng dãy cách đều và đếm số cái bắt tay/tấm thiệp.',
   ],
   realWorld: [
    'Mở rộng sân gạch vuông hoặc khu vườn thêm 1 hàng gạch xung quanh cần mua thêm bao nhiêu viên.',
    'Dự đoán lượng vật liệu hoặc số kết nối tăng thêm khi mở rộng mạng lưới hoặc thêm thành viên mới vào nhóm.',
   ],
  },
  lessons: [
   {
    title: 'Cách tách “lớp áo mới” của hình vuông mở rộng',
    body:
     'Khi mở rộng một hình vuông cạnh a thêm 1 ô mỗi chiều thành cạnh (a + 1):\n' +
     '• Phần tăng (hình chữ L) = 1 dải bên phải (a ô) + 1 dải bên dưới (a ô) + 1 ô góc = 2 × a + 1.\n' +
     '• Bài toán ngược: Biết phần tăng là K ô ⇒ Cạnh cũ a = (K − 1) : 2!',
    example:
     'Ví dụ: Mở rộng sân gạch vuông thêm 1 hàng dọc và 1 hàng ngang thì phải lát thêm 21 viên gạch. Cạnh sân cũ dài mấy viên?\n' +
     '• Bỏ 1 viên ở góc: 21 − 1 = 20 viên (chia đều cho 2 dải bằng cạnh cũ).\n' +
     '• Cạnh cũ = 20 : 2 = 10 viên (thử lại: 11² − 10² = 121 − 100 = 21 viên — đúng!).',
    trap:
     'Sai: Quên ô góc (lấy 2 × a thay vì 2 × a + 1), hoặc đếm ô góc hai lần (lấy 2 × (a + 1)).\n' +
     'Đúng: Phần tăng hình vuông luôn là SỐ LẺ: 2 × a + 1!',
   },
   {
    title: 'Tổng hình tam giác bậc thang & Bài toán thêm người vào nhóm',
    body:
     '• Hình tam giác n hàng (1 + 2 + 3 + ... + n): Ghép hàng đầu với hàng cuối thành từng cặp bằng (n + 1). Công thức gọn: n × (n + 1) : 2.\n' +
     '• Thêm người vào nhóm kết bạn/tặng thiệp: Nếu nhóm đang có 5 người, người thứ 6 đến sẽ tạo thêm đúng 5 cặp mới; người thứ 7 đến tiếp sẽ tạo thêm đúng 6 cặp mới!',
    example:
     'Ví dụ: Một nhóm có 6 bạn, mỗi cặp đã chụp chung 1 tấm ảnh. Hôm sau có thêm 2 bạn mới đến. Cần chụp thêm mấy tấm để mọi cặp đều có ảnh chung?\n' +
     '• Bạn thứ 7 chụp chung với 6 bạn cũ → thêm 6 tấm.\n' +
     '• Bạn thứ 8 chụp chung với 7 bạn hiện có → thêm 7 tấm.\n' +
     '• Tổng số tấm chụp thêm: 6 + 7 = 13 tấm.',
    trap:
     'Sai: Nghĩ 2 bạn mới mỗi bạn tạo 6 cặp nên cộng 6 + 6 = 12 (quên rằng 2 bạn mới cũng ghép thành 1 cặp với nhau!).\n' +
     'Đúng: Thêm lần lượt từng người một: +6 rồi +7 = +13.',
   },
   {
    title: 'Mẹo thử quy tắc trên 2 bước nhỏ liên tiếp',
    body:
     'Trước khi áp dụng công thức cho bước lớn (như n = 8 hay n = 20), luôn kiểm tra lại công thức trên n = 2 và n = 3 xem có khớp với kết quả đếm trực tiếp không.\n' +
     'Thử số nhỏ có thể giúp phát hiện lỗi. Để kết luận cho mọi bước, em cần giải thích vì sao quy luật luôn đúng.',
    example:
     'Thử công thức tam giác n × (n + 1) : 2 với n = 3: 3 × 4 : 2 = 6 ô (đếm tay: 1 + 2 + 3 = 6 → khớp!).',
    trap:
     'Sai: Áp dụng nhầm công thức n × (n − 1) : 2 (của bắt tay) sang bài hình tam giác n hàng.\n' +
     'Đúng: Thử ngay n = 3: tam giác 3 hàng có 6 ô (3×4:2), còn 3 người bắt tay chỉ có 3 cái (3×2:2).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Nhìn nền gạch vuông phòng khách. Nếu lát mở rộng 1 thảm vuông 5×5 viên ra thành 6×6 viên thì cần thêm mấy viên gạch?'},
   {place: 'home', q: 'Xếp lon nước ngọt thành hình tháp tam giác 5 tầng (tầng đỉnh 1 lon, đáy 5 lon): nhẩm nhanh xem cần tất cả mấy lon?'},
   {place: 'road', q: 'Quan sát bậc thang dẫn lên cầu vượt hoặc công viên: mỗi bậc dài thêm 1 viên gạch thì 6 bậc cần bao nhiêu viên?'},
   {place: 'road', q: 'Nhìn hàng cây trồng dọc công viên: 1 đoạn rào có 2 trụ, 2 đoạn có 3 trụ — thêm 5 đoạn rào nữa thì tăng thêm mấy trụ?'},
   {place: 'school', q: 'Nhóm trực nhật có 5 bạn đã bắt tay chào nhau; thêm 2 bạn mới gia nhập nhóm thì có thêm bao nhiêu cái bắt tay?'},
   {place: 'school', q: 'Xếp hình vuông bằng que tính trên bàn học: 1 hình vuông cần 4 que, nối thêm 1 hình vuông cạnh bên chỉ cần thêm mấy que?'},
  ],
 },

 'LOG-5-5': {
  opening: 'Một chiếc áo giảm 20% rồi có giá 160 000 đồng. Nếu giá cũ là 100 phần bằng nhau thì 160 000 đồng ứng với bao nhiêu phần?',
  coreIdea: 'Phân biệt phần thay đổi theo tỉ lệ với số lít thêm hoặc bớt. Khi tính ngược, xử lý thay đổi cuối cùng trước.',
  svg: wrapSvg('Suy ngược với Phần trăm & Bảng trạng thái 3 nhóm (Tổng không đổi)',
   '<rect x="28" y="64" width="356" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="46" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Dạng 1: Tỉ lệ % + thêm/bớt cố định</text>' +
   '<text x="46" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">Còn 50% rồi thêm 6 lít thành 24 lít → Lúc đầu?</text>' +
   '<rect x="48" y="132" width="316" height="54" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>' +
   '<text x="64" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Bước 1 (Gỡ +6 lít trước):</text>' +
   '<text x="64" y="176" font-family="Arial,sans-serif" font-size="14" fill="#c85a32">24 − 6 = 18 lít  (đây là 50% ban đầu)</text>' +
   '<rect x="48" y="200" width="316" height="54" rx="10" fill="#fff6eb" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="64" y="224" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a441a">Bước 2 (Tìm 100% lúc đầu):</text>' +
   '<text x="64" y="244" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#8a441a">18 : 50 × 100 = 36 lít ✓</text>' +
   '<rect x="48" y="270" width="316" height="88" rx="10" fill="#244d3e"/>' +
   '<text x="64" y="298" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Mẹo đổi nhanh khi gặp “bán p% + a”:</text>' +
   '<text x="64" y="322" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">1) Cộng trả lại +a trước</text>' +
   '<text x="64" y="344" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">2) Chia cho (100% − p%) để ra trước đó!</text>' +
   '<rect x="400" y="64" width="372" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="418" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Dạng 2: Chuyển qua lại (Tổng không đổi!)</text>' +
   '<text x="418" y="114" font-family="Arial,sans-serif" font-size="13" fill="#466357">Lập bảng từ CUỐI lên ĐẦU — mỗi lượt chỉ đổi 2 cột!</text>' +
   '<rect x="418" y="130" width="336" height="178" rx="10" fill="#fbfdf9" stroke="#9eb8a3" stroke-width="1.5"/>' +
   '<line x1="418" y1="168" x2="754" y2="168" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="418" y1="214" x2="754" y2="214" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="418" y1="260" x2="754" y2="260" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<text x="430" y="155" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Thời điểm</text>' +
   '<text x="560" y="155" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">A</text>' +
   '<text x="625" y="155" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">B</text>' +
   '<text x="688" y="155" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Tổng</text>' +
   '<text x="430" y="196" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">Cuối (bằng nhau)</text>' +
   '<text x="556" y="196" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">20</text>' +
   '<text x="621" y="196" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">20</text>' +
   '<text x="688" y="196" font-family="Arial,sans-serif" font-size="14" fill="#466357">40</text>' +
   '<text x="430" y="242" font-family="Arial,sans-serif" font-size="13" fill="#c85a32">↑ Trước B cho A 1/3</text>' +
   '<text x="556" y="242" font-family="Arial,sans-serif" font-size="14" fill="#c85a32">10</text>' +
   '<text x="621" y="242" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">30</text>' +
   '<text x="688" y="242" font-family="Arial,sans-serif" font-size="14" fill="#466357">40</text>' +
   '<text x="430" y="288" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">↑ Trước A cho B 1/2</text>' +
   '<text x="556" y="288" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">20</text>' +
   '<text x="621" y="288" font-family="Arial,sans-serif" font-size="14" fill="#1e446b">20</text>' +
   '<text x="688" y="288" font-family="Arial,sans-serif" font-size="14" fill="#466357">40</text>' +
   '<text x="418" y="340" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Chìa khóa: Tổng các cột ở MỌI hàng luôn bằng nhau!</text>'
  ),
  imageWhy: 'Sau khi thêm 6 lít thì có 24 lít. Trước khi thêm có 18 lít. Lượng này bằng 50% tức một nửa ban đầu, nên lúc đầu có 36 lít.',
  check: ['Bình nước còn một nửa lượng nước ban đầu. Em đổ thêm 4 lít thì trong bình có 24 lít. Ban đầu bình có bao nhiêu lít nước?', 'Một nửa ban đầu là 24 − 4 = 20 lít. Lúc đầu có 20 × 2 = 40 lít.'],
  applications: {
   math: [
    'Chinh phục nhóm bài phân hóa điểm 9–10 trong đề tuyển sinh vào 6 (Ams, Archimedes, Cầu Giấy, Nguyễn Tất Thành).',
    'Kết nối chặt chẽ giữa Phân số, Tỉ số phần trăm và tư duy bất biến (tổng không đổi).',
   ],
   realWorld: [
    'Tính giá gốc hàng hóa khi cửa hàng vừa giảm % vừa trừ thêm voucher cố định.',
    'Kiểm kê chuyển kho hàng giữa các chi nhánh mà tổng số hàng cả hệ thống không thay đổi.',
   ],
  },
  lessons: [
   {
    title: 'Gỡ “bán 1/n và thêm k” trong 2 bước chuẩn xác',
    body:
     'Khi đề nói: “Bán 1/3 số gạo và thêm 5 kg thì còn 15 kg”:\n' +
     '• Hiểu rõ thứ tự xảy ra: Bán 1/3 trước → rồi bán thêm 5 kg nữa mới còn 15 kg.\n' +
     '• Khi đi ngược: Gỡ phần cố định (+5 kg) TRƯỚC: 15 + 5 = 20 kg.\n' +
     '• Số 20 kg này ứng với 1 − 1/3 = 2/3 lượng ban đầu ⇒ Ban đầu có: 20 : 2 × 3 = 30 kg!',
    example:
     'Ví dụ: Sau khi bán 25% số trứng và thêm 3 quả, cô bán hàng còn 27 quả. Hỏi lúc đầu có mấy quả?\n' +
     '• Bước 1 (trả lại 3 quả): 27 + 3 = 30 quả.\n' +
     '• Bước 2: Bán 25% thì còn lại 75% (= 3/4). Vậy 30 quả = 3/4 lúc đầu.\n' +
     '• Bước 3: Lúc đầu có: 30 : 3 × 4 = 40 quả (thử lại: bán 25% là 10 quả còn 30, bán thêm 3 còn 27 — chuẩn!).',
    trap:
     'Sai: Lấy 27 : 3 × 4 = 36 rồi mới cộng 3 thành 39 (sai thứ tự gỡ!).\n' +
     'Đúng: Luôn gỡ phần số lẻ (+3 quả) TRƯỚC rồi mới chia cho tỉ lệ phần còn lại!',
   },
   {
    title: 'Kỹ thuật lập bảng cho bài “3 lớp chuyển cây / 3 bạn chuyển bi”',
    body:
     'Khi 3 nhóm (A, B, C) chuyển lần lượt cho nhau rồi cuối cùng bằng nhau:\n' +
     '• Bước 1: Tính số lượng của MỖI nhóm ở cuối cùng = Tổng : 3.\n' +
     '• Bước 2: Đi ngược từ lượt CUỐI (vd C chuyển 1/4 của C cho A): nhóm B KHÔNG tham gia nên giữ nguyên! Số của C hiện tại là 3/4 số của C trước lượt đó → tìm ngay C trước lượt đó, rồi lấy A trừ đi phần vừa nhận từ C!\n' +
     '• Bước 3: Lặp lại tương tự cho lượt 2 và lượt 1 để về đúng lúc đầu.',
    example:
     'Ví dụ: 3 tổ có tổng 60 quyển vở. Tổ A chuyển 1/2 cho B, rồi B chuyển 1/3 hiện có cho C thì 3 tổ bằng nhau (mỗi tổ 20 quyển).\n' +
     '• Cuối: A = 20, B = 20, C = 20.\n' +
     '• Trước lượt 2 (B cho C 1/3): A giữ nguyên = 20; B còn 20 ứng với 2/3 ⇒ B có 20 : 2 × 3 = 30 (đã cho C 10) ⇒ C có 20 − 10 = 10.\n' +
     '• Trước lượt 1 (A cho B 1/2): C giữ nguyên = 10; A còn 20 ứng với 1/2 ⇒ A có 40 (đã cho B 20) ⇒ B có 30 − 20 = 10.\n' +
     '• Kiểm tổng đầu: 40 + 10 + 10 = 60 (đúng!).',
    trap:
     'Sai: Quên trừ số phần đã nhận ở người nhận khiến tổng 3 cột bị phình to hơn tổng ban đầu!\n' +
     'Đúng: Sau MỖI dòng bảng, cộng nhanh 3 cột phải luôn bằng đúng tổng không đổi.',
   },
   {
    title: 'Cách đổi nhanh % sang phân số tối giản để tính nhẩm gọn',
    body:
     'Khi gặp phần trăm trong bài lần ngược, đổi sang phân số giúp em tính nhẩm, tránh sai dấu phẩy:\n' +
     '• 20% = 1/5 (còn 4/5)  |  25% = 1/4 (còn 3/4)  |  40% = 2/5 (còn 3/5)  |  50% = 1/2  |  75% = 3/4.',
    example:
     'Bán 40% còn 18 quả → còn 60% = 3/5 → lúc đầu = 18 : 3 × 5 = 30 quả!',
    trap:
     'Sai: Nhầm 40% còn lại với 40% đã bán (chia cho 40 thay vì chia cho 60).\n' +
     'Đúng: Đọc kỹ chữ “đã bán 40%” (còn 60%) hay “còn lại 40%”!',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Bình nước lọc còn lại 50% sau buổi sáng, chiều mẹ đổ thêm 2 lít thì đầy 6 lít — bình chứa tối đa mấy lít?'},
   {place: 'home', q: 'Em và em trai có tổng 20 viên kẹo; sau khi em cho em trai 1/3 số kẹo của mình thì hai anh em bằng nhau. Lúc đầu mỗi người có mấy viên?'},
   {place: 'road', q: 'Áo khoác giảm 25% rồi dùng thêm mã giảm 50 nghìn nên còn 250 nghìn — giá gốc trước khuyến mãi là bao nhiêu?'},
   {place: 'road', q: 'Cửa hàng trái cây bán 40% số xoài buổi sáng còn lại 18 kg — buổi sáng cửa hàng nhập về mấy kg xoài?'},
   {place: 'school', q: 'Ba tổ lớp em góp tổng 90 quyển truyện; tổ 1 chuyển 10 quyển cho tổ 2, tổ 2 chuyển 5 quyển cho tổ 3 thì 3 tổ bằng nhau — lúc đầu mỗi tổ góp mấy quyển?'},
   {place: 'school', q: 'Một cuốn sách em đọc 1/3 ngày đầu và 1/2 phần còn lại ngày thứ hai thì còn 20 trang — cuốn sách dày bao nhiêu trang?'},
  ],
 },

 'LOG-5-6': {
  opening: 'Dùng ba thẻ 1, 2, 3 để ghép số có ba chữ số, mỗi thẻ dùng một lần. Em giữ thẻ 1 ở đầu rồi đổi chỗ hai thẻ còn lại. Em được những số nào?',
  coreIdea: 'Chia các số cần đếm thành những nhóm riêng. Mỗi số chỉ được thuộc một nhóm.',
  svg: wrapSvg('Cây chia trường hợp: Đếm đủ — Không sót — Không trùng',
   '<rect x="28" y="64" width="744" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ mẫu: Lập số 3 chữ số KHÁC NHAU chia hết cho 5 từ {0, 2, 3, 5}</text>' +
   '<rect x="255" y="112" width="290" height="44" rx="10" fill="#244d3e"/>' +
   '<text x="275" y="139" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">Chia theo chữ số TẬN CÙNG (0 hoặc 5)</text>' +
   '<line x1="330" y1="156" x2="210" y2="196" stroke="#2f664b" stroke-width="2.5"/>' +
   '<line x1="470" y1="156" x2="590" y2="196" stroke="#c85a32" stroke-width="2.5"/>' +
   // Branch 1
   '<rect x="48" y="196" width="330" height="122" rx="12" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="66" y="224" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">TH 1: Tận cùng là 0  (__ __ 0)</text>' +
   '<text x="66" y="250" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">• Hàng trăm: 3 cách (2, 3, 5)</text>' +
   '<text x="66" y="274" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">• Hàng chục: 2 cách còn lại</text>' +
   '<text x="66" y="302" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">⇒ 3 × 2 = 6 số</text>' +
   // Branch 2
   '<rect x="422" y="196" width="330" height="122" rx="12" fill="#fff6eb" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="440" y="224" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#9a4215">TH 2: Tận cùng là 5  (__ __ 5)</text>' +
   '<text x="440" y="250" font-family="Arial,sans-serif" font-size="14" fill="#9a4215">• Hàng trăm ≠ 0: chỉ còn 2 cách (2, 3)!</text>' +
   '<text x="440" y="274" font-family="Arial,sans-serif" font-size="14" fill="#9a4215">• Hàng chục (được dùng 0): 2 cách</text>' +
   '<text x="440" y="302" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#9a4215">⇒ 2 × 2 = 4 số</text>' +
   '<rect x="190" y="332" width="420" height="36" rx="9" fill="#edf5e3" stroke="#2f664b" stroke-width="1.5"/>' +
   '<text x="218" y="355" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Hai nhánh rời nhau hoàn toàn ⇒ Tổng = 6 + 4 = 10 số!</text>'
  ),
  imageWhy: 'Số chia hết cho 5 tận cùng bằng 0 hoặc 5. Với các thẻ 0, 2, 3, 5 dùng mỗi thẻ tối đa một lần, nhánh tận cùng 0 có 6 số, nhánh tận cùng 5 có 4 số.',
  check: ['Dùng các thẻ 0, 2, 3, 5 để lập số có ba chữ số chia hết cho 5. Mỗi thẻ chỉ dùng một lần. Vì sao khi tận cùng là 5, em có ít cách chọn hàng trăm hơn khi tận cùng là 0?', 'Sau khi dùng 5, ta còn 0, 2, 3. Hàng trăm chỉ được chọn 2 hoặc 3 vì 0 không thể đứng đầu số có ba chữ số.'],
  applications: {
   math: [
    'Xử lý trọn vẹn các bài Tổ hợp, Lập số có chữ số 0, Đổi tiền và Chia kẹo ở đề chuyên Toán 5–6.',
    'Chữ số cuối là 0 hoặc 5. Em liệt kê các số tận cùng bằng 0 trước rồi mới đếm các số tận cùng bằng 5. Hai nhóm không trùng nhau.',
   ],
   realWorld: [
    'Tính số cách đổi tiền lẻ với các mệnh giá 2k, 5k, 10k.',
    'Lập mã khóa, phối trang phục hoặc chia lịch trực nhóm có nhiều ràng buộc.',
   ],
  },
  lessons: [
   {
    title: 'Xếp trước phần có ít vị trí hợp lệ nhất',
    body:
     'Trong mọi bài đếm có điều kiện, luôn có một vị trí hoặc một đại lượng bị ràng buộc chặt nhất:\n' +
     '• Lập số chẵn / chia hết cho 5 có chữ số 0: Luôn tách riêng nhánh TẬN CÙNG = 0 với nhánh TẬN CÙNG ≠ 0.\n' +
     '• Đổi tiền (vd đổi 20k bằng tờ 2k và 5k): Cố định số tờ MỆNH GIÁ LỚN NHẤT trước (0 tờ, 1 tờ, 2 tờ...) để số trường hợp ít nhất!\n' +
     '• Tổng chẵn / lẻ: Tách theo chẵn–lẻ (Chẵn + Chẵn + Chẵn, hoặc Chẵn + Lẻ + Lẻ).',
    example:
     'Ví dụ đổi 15 nghìn bằng tờ 2 nghìn và 5 nghìn:\n' +
     '• Xét số tờ 5 nghìn: 0 tờ (15 không chia hết 2 → loại), 1 tờ (còn 10k = 5 tờ 2k → nhận), 2 tờ (còn 5k → loại), 3 tờ (còn 0 → nhận).\n' +
     '• Kết luận: Có đúng 2 cách!',
    trap:
     'Sai: Cố định tờ 2 nghìn trước (phải thử tới 8 trường hợp rất dễ sót!).\n' +
     'Đúng: Luôn chia trường hợp theo mệnh giá LỚN NHẤT hoặc vị trí bị cấm nhiều nhất.',
   },
   {
    title: 'Phân biệt “Có thứ tự” (lập số/xếp hàng) với “Không thứ tự” (chọn nhóm)',
    body:
     '• Có thứ tự (24 khác 42; An ngồi ghế 1 khác An ngồi ghế 2): Dùng quy tắc nhân từng vị trí.\n' +
     '• Không thứ tự (chọn tập 3 số {1, 2, 3} cũng giống {3, 2, 1}): Luôn viết theo thứ tự TĂNG DẦN để mỗi bộ chỉ xuất hiện duy nhất 1 lần!',
    example:
     'Ví dụ: Chọn 3 số từ {1, 2, 3, 4, 5, 6} có tổng chẵn (3 chẵn {2,4,6} và 3 lẻ {1,3,5}):\n' +
     '• TH1 (3 số chẵn): chỉ có 1 bộ {2, 4, 6}.\n' +
     '• TH2 (1 chẵn + 2 lẻ): chọn 1 số chẵn (3 cách) × chọn 2 số lẻ (3 cặp: 1–3, 1–5, 3–5) = 3 × 3 = 9 bộ.\n' +
     '• Tổng: 1 + 9 = 10 bộ.',
    trap:
     'Sai: Ở TH2 đếm cặp lẻ thành 3 × 2 = 6 (đếm cả {1,3} lẫn {3,1}) khiến kết quả gấp đôi!\n' +
     'Đúng: Chọn tập hợp không phân biệt thứ tự thì 3 số lẻ chỉ tạo 3 cặp.',
   },
   {
    title: 'Kiểm tra đủ 2 tiêu chí: Không trùng & Không sót',
    body:
     'Trước khi cộng kết quả các trường hợp, tự hỏi nhanh 2 câu:\n' +
     '1) Có trường hợp nào bị trùng lặp ở cả TH1 và TH2 không?\n' +
     '2) Đã xét tới biên nhỏ nhất (0 tờ, chữ số 0) và biên lớn nhất chưa?',
    example:
     'Với bài đổi tiền “có thể chỉ dùng 1 loại tờ”: nhớ xét cả trường hợp 0 tờ 5 nghìn và 0 tờ 2 nghìn!',
    trap:
     'Sai: Bỏ quên trường hợp “0 tờ” khi đề cho phép chỉ dùng một loại.\n' +
     'Đúng: Đọc kỹ ngoặc đơn trong đề để biết có cho phép bằng 0 hay không.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Trong ví mẹ có tờ 10k và 20k: có mấy cách trả đúng 50k (có thể chỉ dùng 1 loại)?'},
   {place: 'home', q: 'Mở tủ quần áo: em có 3 áo và 2 quần nhưng áo đỏ không mặc với quần xanh — chia trường hợp đếm xem có mấy bộ đẹp?'},
   {place: 'road', q: 'Quan sát khóa số vali 3 vòng (chỉ dùng 0, 1, 2). Có bao nhiêu mật mã chẵn nếu các chữ số khác nhau?'},
   {place: 'road', q: 'Đi từ nhà đến trường có 2 đường qua công viên và 3 đường qua chợ — tổng cộng em có mấy lộ trình?'},
   {place: 'school', q: 'Chia 6 cái kẹo giống nhau cho 3 bạn trong nhóm sao cho mỗi bạn có ít nhất 1 cái và nhóm trưởng nhiều nhất — có mấy cách?'},
   {place: 'school', q: 'Chọn 2 bạn trực nhật trong tổ 5 bạn (không tính thứ tự). Viết tăng dần theo số thứ tự xem có đúng mấy cặp?'},
  ],
 },

 'LOG-6-0': {
  opening: 'Hai chuông vừa cùng reo. Từ bây giờ, chuông A cứ 4 phút reo một lần, chuông B cứ 6 phút reo một lần. Lần tới hai chuông cùng reo là sau bao nhiêu phút?',
  coreIdea: 'Để tìm lần trùng tiếp theo của hai việc lặp đều, hãy viết thời điểm xảy ra từng việc. Nếu cùng bắt đầu, khoảng cách giữa hai lần trùng là bội chung nhỏ nhất của hai chu kỳ.',
  svg: wrapSvg('Khi nào hai việc cùng xảy ra?',
   '<rect x="28" y="64" width="744" height="150" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Hai chuông vừa cùng reo. Mỗi chấm là một lần reo.</text>' +
   '<line x1="90" y1="130" x2="730" y2="130" stroke="#2f664b" stroke-width="2.5"/>' +
   '<line x1="90" y1="176" x2="730" y2="176" stroke="#4c74a0" stroke-width="2.5"/>' +
   '<text x="44" y="135" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">A (+4)</text>' +
   '<text x="44" y="181" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">B (+6)</text>' +
   // Points on A: 0, 4, 8, 12, 16, 20, 24 (step 4 -> 96px, so 1 min = 24px, start x=110)
   '<circle cx="110" cy="130" r="7" fill="#c85a32"/><circle cx="206" cy="130" r="6" fill="#2f664b"/><circle cx="302" cy="130" r="6" fill="#2f664b"/><circle cx="398" cy="130" r="8" fill="#c85a32"/><circle cx="494" cy="130" r="6" fill="#2f664b"/><circle cx="590" cy="130" r="6" fill="#2f664b"/><circle cx="686" cy="130" r="8" fill="#c85a32"/>' +
   '<circle cx="110" cy="176" r="7" fill="#c85a32"/><circle cx="254" cy="176" r="6" fill="#4c74a0"/><circle cx="398" cy="176" r="8" fill="#c85a32"/><circle cx="542" cy="176" r="6" fill="#4c74a0"/><circle cx="686" cy="176" r="8" fill="#c85a32"/>' +
   '<line x1="398" y1="112" x2="398" y2="196" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="5 4"/>' +
   '<line x1="686" y1="112" x2="686" y2="196" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="5 4"/>' +
   '<text x="105" y="118" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">0</text>' +
   '<text x="202" y="118" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">4</text>' +
   '<text x="298" y="118" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">8</text>' +
   '<text x="380" y="206" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">Gặp lần 1: 12</text>' +
   '<text x="652" y="206" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">Gặp lần 2: 24</text>' +
   '<rect x="28" y="230" width="744" height="154" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="48" y="258" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Hai tuyến xe đến bến lần đầu vào hai lúc khác nhau.</text>' +
   '<text x="48" y="286" font-family="Arial,sans-serif" font-size="14.5" fill="#2f664b">• Xe A (từ phút 2, mỗi 6 phút):  2,  8,  <tspan font-weight="700" fill="#c85a32">14</tspan>,  20,  26,  <tspan font-weight="700" fill="#c85a32">32</tspan> ...</text>' +
   '<text x="48" y="314" font-family="Arial,sans-serif" font-size="14.5" fill="#1e446b">• Xe B (từ phút 5, mỗi 9 phút):  5,  <tspan font-weight="700" fill="#c85a32">14</tspan>,  23,  <tspan font-weight="700" fill="#c85a32">32</tspan> ...</text>' +
   '<rect x="48" y="332" width="700" height="38" rx="9" fill="#fff6eb" stroke="#e4bc7c" stroke-width="1.5"/>' +
   '<text x="64" y="356" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a441a">Phút 14, cả hai cùng đến. Đợi thêm 18 phút, cả hai lại cùng đến vào phút 32.</text>'
  ),
  imageWhy: 'Hai chuông cùng reo lúc đầu. Chuông thứ nhất reo lại sau 4, 8, 12 phút. Chuông thứ hai reo lại sau 6, 12 phút. Lần reo chung tiếp theo là phút 12. Hai xe ở hình dưới đến bến lần đầu khác lúc nên em phải so hai danh sách giờ đến. Phút 14 là lần đầu trùng nhau. Khoảng 18 phút là thời gian từ lần trùng này đến lần trùng tiếp theo ở phút 32.',
  check: ['Ở một bến khác, xe A đến lần đầu vào phút 1, sau đó cứ 4 phút lại đến. Xe B đến lần đầu vào phút 3, sau đó cứ 6 phút lại đến. Lần đầu hai xe cùng đến bến là phút thứ mấy?', 'Xe A đến vào các phút 1, 5, 9. Xe B đến vào các phút 3, 9. Số đầu tiên có ở cả hai dãy là 9. Vậy hai xe cùng đến bến lần đầu ở phút thứ 9.'],
  applications: {
   math: ['Bội của 4 là những số đếm được khi em đếm thêm 4 từ 0. Tìm lần reo chung cũng là tìm một số vừa là bội của 4 vừa là bội của 6.', 'Nếu xe chỉ bắt đầu đến ở phút 2, hãy trừ 2 trước khi kiểm tra số phút đã trôi qua.'],
   realWorld: ['Tìm ngày hai bạn cùng trực nhật bằng cách đánh dấu từng lịch trên một tờ lịch chung.', 'Trên một dây hạt, tìm hạt tiếp theo có cùng cả màu và hình với hạt ban đầu.'],
  },
  lessons: [
   {
    title: 'Hai đèn vừa cùng chớp. Khi nào chúng cùng chớp tiếp?',
    body: 'Mỗi lần đèn A chớp, ta đợi đúng 6 giây thì thấy nó chớp lần nữa. Khoảng chờ 6 giây ấy gọi là chu kỳ.\nĐèn B cứ 10 giây chớp một lần. Tính từ lúc cả hai cùng chớp, em viết riêng số giây phải chờ cho từng đèn.\nSố dương nhỏ nhất có trong cả hai hàng gọi là bội chung nhỏ nhất, viết tắt là BCNN. Đó là thời gian chờ đến lần cùng chớp kế tiếp.',
    example: 'Ví dụ: Trong 90 giây tới, hai đèn cùng chớp mấy lần? Bỏ qua lúc bắt đầu và tính cả giây 90.\n• Đèn A chớp ở các giây 6, 12, 18, 24, 30…\n• Đèn B chớp ở các giây 10, 20, 30…\n• Hai hàng gặp nhau lần đầu sau 30 giây. Khi ấy hai đèn lại cùng bắt đầu, nên cứ 30 giây lại gặp nhau.\n• Ta đếm được 3 lần ở giây 30, 60 và 90.',
    trap: 'Sai: Chỉ tính ở giây 60 vì lấy 6 × 10.\nĐúng: 30 đã chia hết cho cả 6 và 10. Nếu bắt đầu ở 60 thì em bỏ sót lần đầu ở 30. Giây 0 cũng không tính vì đề hỏi 90 giây tiếp theo.',
   },
   {
    title: 'Ô nào có lại đúng hình và màu ban đầu?',
    body: 'Em in một hình màu vào mỗi ô, từ trái sang phải.\n• Màu xen kẽ đỏ, xanh dương, đỏ, xanh dương…\n• Hình lần lượt là ngôi sao, hình tròn, tam giác. Hết ba hình, em lại bắt đầu từ ngôi sao.\nHãy đọc cả hình lẫn màu trong cùng một ô. Khi bắt đầu lại nhóm hình, em vẫn tiếp tục tô màu theo thứ tự cũ.',
    example: 'Ví dụ: Em in từ ô 1, mỗi ô một hình. Màu lần lượt là đỏ, xanh dương rồi lặp lại. Hình lần lượt là ngôi sao, hình tròn, tam giác rồi lặp lại. Ô 1 là ngôi sao đỏ. Sau ô 1, ô đầu tiên có ngôi sao đỏ là ô số mấy?\n• Ô 3 đã đỏ, nhưng hình là tam giác. Ô 4 lại là ngôi sao, nhưng màu xanh.\n• Các ô đỏ là 1, 3, 5, 7… Các ô có sao là 1, 4, 7…\n• Bỏ ô 1 đã biết. Ô 7 là ô đầu tiên còn lại có mặt trong cả hai hàng. Để kiểm tra, em tính 7 − 1 = 6 bước. Mỗi 2 bước thì màu đỏ trở lại, nên 6 bước vừa đủ 3 lượt màu. Mỗi 3 bước thì ngôi sao trở lại, nên 6 bước vừa đủ 2 lượt hình.',
    trap: 'Sai: Đi thêm 6 bước nên chọn ô 6.\nĐúng: Đặt ngón tay ở ô 1. Bước đầu tiên đưa em tới ô 2. Sau 6 bước, em tới ô 1 + 6 = 7. Số chia hết cho cả 2 và 3 là 6 bước. Số 7 chỉ là tên ô em đến.',
   },
   {
    title: 'Nếu hai xe đến bến lần đầu vào hai lúc khác nhau',
    body: 'Viết giờ đến của từng tuyến, bắt đầu từ chuyến đầu. Dò theo tuyến ít chuyến hơn. Mỗi khi thấy một số có ở cả hai hàng, em khoanh số đó và ghi lần thứ mấy hai xe cùng đến.\nVí dụ, tuyến A đến ở các phút 1, 3, 5, 7, 9, 11. Tuyến B đến ở các phút 3, 7, 11. Dò lần lượt từng chuyến B. Phút 3 có A, đó là lần thứ nhất. Phút 7 cũng có A, đó là lần thứ hai. Phút 11 là lần thứ ba.\nBây giờ em thử một lịch khác. Tuyến A có xe đầu tiên đến ở phút 2. Cứ 6 phút sau lại có một chuyến. Tuyến B có xe đầu tiên đến ở phút 5. Cứ 9 phút sau lại có một chuyến.',
    example: 'Ví dụ: Với lịch bắt đầu ở phút 2 và phút 5, tìm hai lần đầu cả hai tuyến có xe đến cùng lúc.\n• Tuyến A đến ở các phút 2, 8, 14, 20, 26, 32… Tuyến B đến ở các phút 5, 14, 23, 32…\n• Trước phút 14, tuyến B chỉ đến ở phút 5. Khi ấy tuyến A chưa có chuyến nào đến cùng lúc.\n• Kiểm tra phút 14. Từ phút 2 đã qua 12 phút, đúng hai khoảng chờ, mỗi khoảng 6 phút. Tính cả chuyến đầu, đây là chuyến thứ ba của A. Từ phút 5 đã qua 9 phút. Vậy lần đầu là phút 14.\n• Dò tiếp hàng B. Phút 23 chỉ có B. Đến phút 32 mới có cả hai, nên đây là lần thứ hai.',
    trap: 'Sai: Chọn phút 18 vì 18 là bội chung nhỏ nhất của 6 và 9.\nĐúng: Hai xe không cùng đến ở phút 0. 18 phút là khoảng cách giữa hai lần cùng đến. Sau lần đầu ở phút 14, lần tiếp theo là phút 14 + 18 = 32.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Hôm nay mẹ tưới cả lan và sen đá. Cứ 3 ngày mẹ tưới lan một lần, cứ 5 ngày mẹ tưới sen đá một lần. Sau ít nhất mấy ngày mẹ lại tưới cả hai?'},
   {place: 'home', q: 'Hai dây đèn vừa cùng chớp. Dây vàng chớp mỗi 2 giây, dây trắng mỗi 3 giây. Từ giây 1 đến hết giây 60 có mấy lần cả hai cùng chớp?'},
   {place: 'road', q: 'Xe buýt A và B vừa cùng đến bến. Tuyến A có một chuyến mỗi 10 phút, tuyến B mỗi 15 phút. Sau ít nhất mấy phút cả hai tuyến lại có xe đến cùng lúc?'},
   {place: 'road', q: 'Hai đèn giao thông vừa cùng chuyển xanh. Đèn thứ nhất cứ 40 giây lại chuyển xanh, đèn thứ hai cứ 60 giây. Khi nào hai đèn cùng chuyển xanh lần tiếp theo?'},
   {place: 'school', q: 'Hôm nay em và An cùng trực nhật. Cứ 4 ngày học em lại trực, cứ 6 ngày học An lại trực. Phải qua ít nhất bao nhiêu ngày học để hai bạn lại cùng trực?'},
   {place: 'school', q: 'Hai câu lạc bộ cùng họp vào chiều thứ sáu của tuần 1. Sau đó nhóm vẽ họp 2 tuần một lần, nhóm cờ 3 tuần một lần, vẫn vào chiều thứ sáu. Tuần nào cả hai lại họp cùng buổi lần đầu?'},
  ],
 },

 'LOG-6-1': {
  opening: 'Bạn An thử 3, 5 và 7 rồi nói “Mọi số nguyên tố đều lẻ”. Em thử thêm số 2. Số 2 có phải số nguyên tố không? Nó là số chẵn hay số lẻ?',
  coreIdea: 'An nói về các số nguyên tố. Trước tiên, em kiểm tra số mình chọn có đúng là số nguyên tố không. Nếu đúng, em mới xét nó chẵn hay lẻ. Chỉ cần tìm được một số vừa nguyên tố vừa chẵn là đủ để bác bỏ lời An. Số đó gọi là một phản ví dụ.',
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 342" role="img" aria-label="0 chẵn nhưng không phải số nguyên tố. 3 là số nguyên tố lẻ. Chỉ có 2 vừa nguyên tố vừa chẵn.">
    <rect width="600" height="342" rx="16" fill="#fbfcf6"/>
    <g font-family="Arial,sans-serif" font-size="22" fill="#163f34" text-anchor="middle">
     <text x="300" y="39" font-weight="700" font-size="25">“Mọi số nguyên tố đều lẻ.” Đúng hay sai?</text>
     <text x="66" y="90">Thử số</text><text x="244" y="90">Là số nguyên tố?</text><text x="481" y="90">Là số lẻ?</text>
     <rect x="14" y="106" width="572" height="63" rx="12" fill="#edece2"/>
     <text x="66" y="145" font-weight="700">0</text><text x="244" y="145">Không, vì 0 bé hơn 2</text><text x="481" y="145">Dừng ở đây</text>
     <rect x="14" y="180" width="572" height="63" rx="12" fill="#e5efdc"/>
     <text x="66" y="219" font-weight="700">3</text><text x="244" y="219">Có, ước là 1 và 3</text><text x="481" y="219">Có, 3 là số lẻ</text>
     <rect x="14" y="254" width="572" height="72" rx="12" fill="#165340"/>
     <g fill="white"><text x="66" y="298" font-weight="700">2</text><text x="244" y="298">Có, ước là 1 và 2</text><text x="481" y="298" font-weight="700">Không, 2 chẵn</text></g>
    </g></svg>`,
  imageWhy: 'Đọc từng hàng từ trái sang phải. Số nguyên tố phải lớn hơn 1 và chỉ có hai ước dương. Vì vậy, em bỏ qua 0 dù 0 chẵn. Số 3 đúng với lời khẳng định. Đến 2 thì khác. Số 2 là số nguyên tố và chia hết cho 2 nên câu “mọi số nguyên tố đều lẻ” sai.',
  check: ['An nói “Mọi số nguyên tố đều lẻ”. Chỉ dùng một số nguyên tố để kiểm tra lời An. Số nguyên tố có đúng hai ước dương khác nhau. Em lấy 4 chia lần lượt cho 1, 2, 3 và 4. Ghi mỗi số chia đúng một lần nếu phép chia không dư. Danh sách có mấy số? Em có được dùng 4 không? Vì sao?', 'Ta có 4 : 1 = 4, 4 : 2 = 2 và 4 : 4 = 1. Phép chia 4 : 3 còn dư 1. Vậy 4 có ba ước dương là 1, 2 và 4. Số nguyên tố chỉ có hai ước dương. Số 4 nằm ngoài nhóm mà An nói tới, nên dù 4 chẵn, em cũng không dùng được 4 để bác bỏ lời An.'],
  applications: {
   math: ['Khi nghe “mọi số lẻ đều là số nguyên tố”, thử 9. Số 9 lẻ nhưng chia hết cho 3 nên câu ấy sai.', 'Có phải mọi số chẵn đều chia hết cho 2? Có, vì bất kỳ số chẵn nào cũng viết được thành 2 nhân với một số nguyên. Lý do này đúng cho cả nhóm, nên em không cần thử từng số.'],
   realWorld: ['Bạn nói “Mọi xe hai bánh đều có động cơ”. Một chiếc xe đạp thường có hai bánh và chạy bằng sức người. Chiếc xe ấy đủ để bác bỏ lời bạn.', 'Một con chim cánh cụt không biết bay. Chỉ cần thế là em biết câu “Chim nào cũng biết bay” sai.'],
  },
  lessons: [
   {
    title: 'Chọn đúng nhóm rồi kiểm tra lời khẳng định',
    body: '“Mọi số chia hết cho 3 đều chia hết cho 9.”\nEm chỉ xét những số chia hết cho 3. Trong nhóm đó, hãy tìm một số không chia hết cho 9.',
    example: 'Thử 4. Chia 4 cho 3 dư 1, nên bỏ qua 4.\nThử 9. Số 9 chia hết cho cả 3 và 9, nên chưa tìm được ngoại lệ.\nThử 6. Ta có 6 = 3 × 2. Nhưng 6 chia cho 9 được 0 và dư 6. Vậy 6 là phản ví dụ.',
    trap: 'Dù 4 không chia hết cho 9, số 4 cũng không chia hết cho 3. Vì thế 4 không giúp ta kiểm tra câu này.',
   },
   {
    title: 'Chọn ví dụ theo điều cần kiểm tra',
    body: 'Muốn bác bỏ một câu, hãy tìm một ngoại lệ. Nếu đề hỏi có bao nhiêu ngoại lệ, em còn phải giải thích vì sao đã tìm đủ.',
    example: 'An nói “Bình phương của mọi số nguyên đều lớn hơn chính số đó”.\nVới 0 và 1, ta có 0² = 0 và 1² = 1. Cả hai kết quả đều bằng số ban đầu nên lời An sai.\nCòn số nào khác không? Nếu x âm thì x² dương, chẳng hạn (−2)² = 4 > −2. Nếu x từ 2 trở lên thì x × x ít nhất bằng 2 × x, lớn hơn x.\nVậy chỉ có hai ngoại lệ là 0 và 1.',
    trap: 'Thử vài số thấy đúng chưa đủ để kết luận cho mọi số. Hãy kiểm tra xem còn nhóm nào chưa xét.',
   },
   {
    title: '“Có một trường hợp sai” nghĩa là gì?',
    body: '“Không phải bạn nào cũng đeo kính” nghĩa là có ít nhất một bạn không đeo kính. Những bạn khác vẫn có thể đeo kính.',
    example: 'Có phải tổng hai số nguyên tố luôn chẵn?\n3 và 5 là số nguyên tố. Tổng 3 + 5 = 8 là số chẵn.\n2 và 3 cũng là số nguyên tố. Tổng 2 + 3 = 5 lại là số lẻ.\nVậy tổng hai số nguyên tố không phải lúc nào cũng chẵn.',
    trap: 'Khi gặp một tổng lẻ, em chỉ kết luận được rằng có tổng lẻ. Ví dụ 3 + 5 cho thấy vẫn có tổng chẵn.',
   },
  ],
  comparisons: [
   ['Bình phương của mọi số nguyên đều dương.', 'Thử số 0', '0² = 0. Số dương phải lớn hơn 0, nên kết quả này không dương.'],
   ['Bình phương của mọi số nguyên dương đều lớn hơn số ban đầu.', 'Thử số 1', 'Lần này 0 không được chọn vì đề chỉ xét số dương. Ta có 1² = 1, bằng đúng số ban đầu.'],
   ['Tích của hai số âm luôn âm.', 'Thử −2 và −3', '(−2) × (−3) = 6. Hai thừa số đều âm, còn tích lại dương.'],
   ['Hai hình chữ nhật cùng chu vi thì có cùng diện tích.', 'Vẽ hai hình trên giấy ô vuông', 'Hình 1 cm × 5 cm có chu vi 2 × (1 + 5) = 12 cm và diện tích 5 cm². Hình 2 cm × 4 cm cũng có chu vi 2 × (2 + 4) = 12 cm nhưng diện tích là 8 cm².'],
  ],
  lifeQuestions: [
   {place: 'home', q: 'Có phải mọi vật hình vuông trong nhà đều bằng nhựa? Em tìm được vật nào để kiểm tra câu đó?'},
   {place: 'home', q: 'An nhìn ba chiếc cốc bằng sứ rồi bảo mọi chiếc cốc đều bằng sứ. Em sẽ tìm chiếc cốc thế nào để bác bỏ lời An?'},
   {place: 'road', q: 'Có phải xe nào cũng có bốn bánh? Em hãy nêu một ví dụ và đếm số bánh.'},
   {place: 'road', q: 'Bạn nói mọi biển báo đều tròn. Một biển báo hình tam giác giúp em kết luận gì?'},
   {place: 'school', q: 'Mọi số lẻ lớn hơn 1 đều là số nguyên tố. Em chọn 1 hay 15 để bác bỏ câu đó? Vì sao?'},
   {place: 'school', q: 'Trên giấy ô vuông, em vẽ được hai hình chữ nhật có cùng diện tích 12 ô nhưng khác chu vi không?'},
  ],
 },

 'LOG-6-2': {
  opening: 'Em có 36 viên gạch vuông bằng nhau. Em xếp được một hình vuông gồm 6 hàng, mỗi hàng 6 viên. Nếu có 37 viên và phải dùng hết, em còn xếp được hình vuông như thế không?',
  coreIdea: 'Số chính phương là bình phương của một số nguyên. Khi tách một số nguyên dương thành thừa số nguyên tố, em có thể ghép các thừa số giống nhau thành cặp để kiểm tra.',
  svg: wrapSvg('Nền Chuyên 10 · Số chính phương & Nghiệm nguyên sơ cấp',
   '<rect x="30" y="64" width="355" height="156" rx="14" fill="#edf5e3" stroke="#3c7954" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#173e34">1. Dấu hiệu Số chính phương (n²)</text>' +
   '<text x="48" y="120" font-family="Arial,sans-serif" font-size="14" fill="#1f4638">• Phân tích nguyên tố: MỌI số mũ đều CHẴN</text>' +
   '<text x="48" y="144" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#245c3f">  72 = 2³ × 3² → thiếu một thừa số 2 → k = 2</text>' +
   '<text x="48" y="170" font-family="Arial,sans-serif" font-size="14" fill="#1f4638">• Tận cùng chỉ thuộc {0, 1, 4, 5, 6, 9}</text>' +
   '<text x="48" y="196" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#9b3a1d">✗ KHÔNG BAO GIỜ tận cùng 2, 3, 7, 8!</text>' +
   '<rect x="410" y="64" width="360" height="156" rx="14" fill="#f2f7fc" stroke="#4272a1" stroke-width="2"/>' +
   '<text x="428" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#193d63">2. Tách ước giải Nghiệm nguyên</text>' +
   '<text x="428" y="120" font-family="Arial,sans-serif" font-size="14" fill="#21466d">Tìm cặp (x, y) tự nhiên: (x + 1)(y + 2) = 12</text>' +
   '<text x="428" y="148" font-family="Arial,sans-serif" font-size="14" fill="#21466d">• Vì y ≥ 0 ⇒ y + 2 ≥ 2 và (y + 2) ∈ Ư(12)</text>' +
   '<text x="428" y="174" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#193d63">• Lập bảng 5 giá trị: 2, 3, 4, 6, 12</text>' +
   '<text x="428" y="198" font-family="Arial,sans-serif" font-size="14" fill="#2b5885">⇒ Đúng 5 cặp (x, y), không sót trường hợp!</text>' +
   '<rect x="30" y="240" width="740" height="142" rx="14" fill="#fffdf6" stroke="#c8922d" stroke-width="2"/>' +
   '<text x="50" y="270" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#7c4d14">3. Tìm số nguyên dương n để n + 9 chia hết cho n + 1</text>' +
   '<rect x="52" y="288" width="215" height="66" rx="10" fill="#fff" stroke="#c8922d" stroke-width="1.5"/>' +
   '<text x="68" y="316" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#173e34">n + 9 = (n + 1) + 8</text>' +
   '<text x="68" y="340" font-family="Arial,sans-serif" font-size="13.5" fill="#5b4a2a">Tách bội của (n + 1)</text>' +
   '<text x="278" y="328" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#7c4d14">⇒</text>' +
   '<rect x="310" y="288" width="185" height="66" rx="10" fill="#fff" stroke="#c8922d" stroke-width="1.5"/>' +
   '<text x="328" y="316" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#173e34">8 ⋮ (n + 1)</text>' +
   '<text x="328" y="340" font-family="Arial,sans-serif" font-size="13.5" fill="#5b4a2a">(n + 1) ∈ {2, 4, 8}</text>' +
   '<text x="506" y="328" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#7c4d14">⇒</text>' +
   '<rect x="538" y="288" width="212" height="66" rx="10" fill="#244d3e"/>' +
   '<text x="556" y="316" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#d9ecc4">n ∈ {1, 3, 7}</text>' +
   '<text x="556" y="340" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">Chặn điều kiện n ≥ 1!</text>'
  ),
  imageWhy: 'Ta có 72 = 2 × 2 × 2 × 3 × 3. Ghép hai số 2 và hai số 3 thì dư một số 2. Nhân thêm 2, ta được 144 = 12².',
  check: ['Vì sao chỉ nhìn chữ số cuối chưa đủ để biết một số là số chính phương?', '16 và 26 đều tận cùng bằng 6. Ta có 16 = 4², nhưng 25 < 26 < 36 nên 26 nằm giữa hai bình phương liên tiếp.'],
  applications: {
   math: [
    'Giải trực tiếp các câu Số học chia hết, số chính phương và phương trình nghiệm nguyên trong đề chuyên 10 (PTNK, KHTN, Hà Nội, AMC 10).',
    'Kết nối liền mạch từ Toán 6 (G06T03 Phân tích thừa số nguyên tố) lên Toán 7–9.',
   ],
   realWorld: [
    'Xếp gạch vuông lát kín mặt sân không phải cắt viên nào (diện tích phải là số chính phương hoặc chia hết đẹp).',
    'Mật mã học hiện đại (RSA) dựa trực tiếp trên tính chất phân tích thừa số nguyên tố của số cực lớn!',
   ],
  },
  lessons: [
   {
    title: 'Hai tính chất vàng nhận diện Số chính phương',
    body:
     'Hiểu trực quan: Số chính phương là bình phương của một số tự nhiên (0, 1, 4, 9, 16, 25...).\n' +
     '• Tính chất 1 (Thừa số nguyên tố): Khi phân tích ra thừa số nguyên tố, MỌI số mũ đều phải CHẴN (vd 36 = 2² × 3²). Nếu thiếu thừa số nào mang mũ lẻ, ta nhân thêm đúng thừa số đó để “lấp chẵn”.\n' +
     '• Tính chất 2 (Chữ số tận cùng & Số dư): Số chính phương KHÔNG BAO GIỜ tận cùng bằng 2, 3, 7, 8; khi chia cho 3 hoặc cho 4 chỉ có thể dư 0 hoặc 1.',
    example:
     'Ví dụ: Tìm số tự nhiên nhỏ nhất k > 0 để 180 × k là số chính phương.\n' +
     '• Bước 1: 180 = 2² × 3² × 5¹.\n' +
     '• Bước 2: Thừa số 2 và 3 đã có số mũ chẵn, chỉ thừa số 5 có mũ 1 (lẻ).\n' +
     '• Bước 3: Nhân thêm k = 5 ⇒ 180 × 5 = 2² × 3² × 5² = 30².',
    trap:
     'Sai: Thấy số tận cùng là 4 hoặc 6 (như 2024) rồi vội kết luận là số chính phương.\n' +
     'Đúng: Tận cùng {0,1,4,5,6,9} chỉ là điều kiện CẦN; muốn chắc chắn phải kiểm tra căn hoặc phân tích thừa số!',
   },
   {
    title: 'Kỹ thuật tách bội & lập bảng ước số cho nghiệm nguyên',
    body:
     'Khi gặp dạng “(a·n + b) chia hết cho (n + c)” hoặc “(x + a)(y + b) = k”:\n' +
     '• Bước 1: Biến đổi tử thành [hệ số] × (mẫu) + [hằng số nguyên r].\n' +
     '• Bước 2: Vì phần đầu luôn chia hết cho mẫu nên hằng số r bắt buộc chia hết cho mẫu ⇒ mẫu thuộc tập ước của r.\n' +
     '• Bước 3: Kiểm tra điều kiện đề (số tự nhiên ≥ 0 hay nguyên dương ≥ 1) để loại giá trị không hợp lệ.',
    example:
     'Ví dụ: Tìm tất cả số nguyên dương n sao cho (2n + 10) ⋮ (n + 1).\n' +
     '• Tách: 2n + 10 = 2(n + 1) + 8.\n' +
     '• Suy ra 8 ⋮ (n + 1). Vì n nguyên dương (n ≥ 1) nên n + 1 ≥ 2.\n' +
     '• Các ước ≥ 2 của 8 là 2, 4, 8 ⇒ n ∈ {1, 3, 7}.',
    trap:
     'Sai: Quên điều kiện n ≥ 1 nên nhận luôn n + 1 = 1 (ra n = 0, không phải nguyên dương!).\n' +
     'Đúng: Luôn gạch chân cụm từ “tự nhiên (≥ 0)”, “nguyên dương (≥ 1)” hay “nguyên (cả âm)” trước khi lọc bảng.',
   },
   {
    title: 'Dùng bảng ước để tìm cặp số tự nhiên',
    body:
     'Ta có thể đưa một số phương trình hai ẩn về dạng tích bằng một số đã biết. Hãy liệt kê các cặp ước rồi tìm lại hai ẩn.',
    example:
     'Ví dụ kiểu Chuyên 10: Tìm (x, y) tự nhiên sao cho xy + 2x + y = 10.\n' +
     '• Cộng thêm 2 vào hai vế: xy + 2x + y + 2 = 12 ⇔ (x + 1)(y + 2) = 12.\n' +
     '• Các cặp (x + 1, y + 2) thỏa mãn là (1, 12), (2, 6), (3, 4), (4, 3), (6, 2). Không lấy (12, 1) vì y + 2 ≥ 2.\n' +
     '• Trừ 1 ở số đầu và 2 ở số sau. Được (x, y) là (0, 10), (1, 4), (2, 2), (3, 1), (5, 0).',
    trap:
     'Sai: Thử mò ngẫu nhiên vài giá trị rồi dừng nên bỏ sót nghiệm.\n' +
     'Đúng: Đưa về tích bằng hằng số để khóa chặt số trường hợp hữu hạn.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Nếu nhà em có 50 viên gạch vuông giống nhau, em ghép được hình vuông lớn nhất cạnh mấy viên (số chính phương lớn nhất ≤ 50)?'},
   {place: 'home', q: 'Đếm số phòng hoặc số ô cửa sổ nhà em: con số đó phân tích ra thừa số nguyên tố gồm những số nào?'},
   {place: 'road', q: 'Nhìn biển số xe 4 chữ số trên đường. Em có loại nhanh được các biển số KHÔNG THỂ là số chính phương chỉ bằng chữ số tận cùng không?'},
   {place: 'school', q: 'Lớp em có thể xếp hàng thành hình vuông (số hàng = số cột) không? Cần thêm ít nhất mấy bạn để xếp vừa khít hình vuông?'},
   {place: 'school', q: 'Nếu cô chia đều 36 quyển vở thành các phần quà bằng nhau, có mấy cách chọn số phần quà (số ước dương của 36)?'},
   {place: 'school', q: 'Thử đố bạn: năm 2025 là bình phương của số nào (45²), và phải đợi tới năm nào tiếp theo mới lại là một năm chính phương (46² = 2116)?'},
  ],
 },

 'LOG-6-3': {
  coreIdea: 'Cùng bốc 9 viên, bạn An được 4 đỏ, 3 xanh và 2 vàng. An đã có 4 viên cùng màu. Em được 3 đỏ, 3 xanh và 3 vàng. Mỗi màu còn thiếu 1 viên. Em chỉ cần một màu đủ 4 viên. Nếu viên tiếp theo màu xanh, hàng nào sẽ đủ 4? Nếu bốc được viên đỏ hay vàng thì sao?',
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 246" role="img" aria-label="Có 3 viên đỏ, 3 viên xanh và 3 viên vàng. Mỗi hàng còn thiếu đúng 1 viên để đủ 4 viên cùng màu. Chỉ bốc thêm một viên và đặt vào hàng cùng màu với nó.">
    <rect width="360" height="246" rx="15" fill="#fbfcf6"/>
    <g font-family="Arial,sans-serif" font-size="16" font-weight="600" fill="#153e32">
    <text x="18" y="26">Một lần bốc được 9 viên</text>
    ${[['Đỏ','#c3363c'],['Xanh','#2567b1'],['Vàng','#e9ae11']].map(([name,color],i)=>`<g transform="translate(0 ${58+53*i})">
     <rect x="12" y="-23" width="336" height="46" rx="11" fill="#fff" stroke="#cadbcf"/>
     <text x="24" y="6">${name}</text>
     ${[110,156,202].map(x=>`<circle cx="${x}" cy="0" r="15" fill="${color}"/><circle cx="${x-5}" cy="-5" r="4" fill="white" opacity=".7"/>`).join('')}
     <circle cx="272" cy="0" r="15" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="4 3"/>
     <text x="272" y="6" text-anchor="middle">?</text></g>`).join('')}
    <text x="18" y="213">Bốc 1 viên nữa, đặt vào đúng hàng.</text>
    <text x="18" y="234" font-size="14">Chỉ một hàng nhận thêm viên thứ tư.</text></g></svg>`,
  imageWhy: 'Ở hình trên, mỗi hàng có 3 viên. Chỉ có ba màu. Nếu viên thứ 10 màu đỏ, hàng đỏ có 3 + 1 = 4 viên. Nếu viên đó màu xanh hoặc vàng, hàng xanh hoặc hàng vàng sẽ có 4 viên. Còn nếu lúc đầu một hàng đã có 4 viên thì em đã đủ từ trước. Vì thế bốc 9 viên có thể chưa đủ, còn 10 viên thì luôn đủ. Khi đổi đề, em đếm lại số màu và xem đề cần mấy viên cùng màu. Cần 4 viên thì mỗi hàng 3 viên còn thiếu 1. Nếu chỉ cần 3 viên, mỗi hàng 2 viên là đã thiếu đúng 1.',
  check: ['Em cần 4 viên bi cùng màu. Trước mặt em đã có 3 viên đỏ và 3 viên xanh. Em chưa bốc thêm. Bây giờ em có tất cả mấy viên? Đã có màu nào đủ 4 viên chưa?', 'Lúc đầu em có 3 + 3 = 6 viên. Mỗi màu mới có 3 viên nên em chưa thắng. Trong hộp chỉ còn bi đỏ và xanh. Viên thứ 7 hoặc làm hàng đỏ đủ 4, hoặc làm hàng xanh đủ 4. Chỉ cần một hàng đủ 4 là thắng. Vì vậy 6 viên có thể chưa đủ, còn 7 viên thì chắc chắn đủ.'],
  applications: {
   math: [
    'Em vừa dùng nguyên lý Dirichlet. Trong bài bốc bi, em chia bi thành ba hàng theo màu. Để chưa có 4 viên cùng màu, mỗi hàng được có nhiều nhất 3 viên. Ba hàng chứa được nhiều nhất 9 viên.',
    'Thử một bài khác. Có 4 con chim, mỗi con bay vào một trong 3 chuồng. Nếu không con nào ở chung thì 3 chuồng chỉ chứa được 3 con. Vậy ít nhất 2 con phải ở chung một chuồng.',
      'Có thể xếp số theo số dư. Chia cho 7 chỉ có 7 số dư, từ 0 đến 6. Ví dụ, 9 = 7 + 2 và 23 = 21 + 2 nên 9 và 23 ở cùng nhóm. Khi lấy 23 trừ 9, hai phần dư bằng 2 trừ nhau hết. Hiệu 14 chia hết cho 7.',
   ],
   realWorld: [
    'Lớp có 13 bạn. Em vẽ 12 ô, mỗi ô ghi tên một tháng. Viết tên từng bạn vào ô tháng sinh của bạn ấy. Nếu mỗi ô chỉ được ghi một tên thì có đủ ô không?',
    'Mỗi ô một tên thì 12 ô chỉ đủ chỗ cho 12 bạn. Vì có 13 bạn nên ít nhất một ô phải có từ hai tên trở lên. Vậy ít nhất hai bạn sinh cùng tháng.',
   ],
  },
  lessons: [
   {
    title: 'Vì sao bốc 9 viên có khi đủ, có khi chưa?',
    body: 'Hộp có 5 bi đỏ, 5 bi xanh, 5 bi vàng. Em bốc từng viên mà không nhìn và không bỏ lại. Em muốn có 4 viên cùng màu.\nNếu bốc được 4 đỏ, 3 xanh, 2 vàng thì 9 viên đã đủ. Nhưng nếu bốc được 3 đỏ, 3 xanh, 3 vàng thì 9 viên vẫn chưa đủ.\nNếu chưa có 4 viên cùng màu thì mỗi màu có nhiều nhất 3 viên. Ba màu có nhiều nhất 3 + 3 + 3 = 9 viên. Bốc thêm 1 viên nữa là 10 viên thì chắc chắn đủ.\nKhi đổi đề, em hãy nhìn lại hai điều. Hộp có mấy màu? Đề cần mấy viên cùng màu? Mỗi màu có một hàng. Chỉ đếm chấm màu, đừng đếm dấu hỏi.\nMỗi chấm là một viên bi. Mỗi hàng vẽ ít hơn số viên cần có đúng 1 chấm. Cần 4 viên cùng màu thì vẽ 3 chấm mỗi hàng. Cần 3 viên thì chỉ vẽ 2 chấm mỗi hàng. Nếu màu nào không đủ bi để vẽ, chỉ vẽ số bi có thật.\nCộng các chấm ở tất cả các hàng. Đó là số viên nhiều nhất có thể bốc mà vẫn chưa đủ. Nếu hộp còn bi, bốc thêm đúng 1 viên. Màu nào còn bi trong hộp thì hàng ấy chỉ thiếu 1 viên. Viên vừa bốc sẽ làm hàng của nó đủ số cần tìm.\nEm thử bớt 1 viên so với đáp số của mình. Có thể xếp số viên còn lại sao cho hàng nào cũng chưa đủ không? Nếu không thể, đáp số của em còn lớn quá.',
    example: 'Hộp có 7 bút đỏ, 9 bút xanh và 2 bút tím. Em nhắm mắt lấy từng chiếc và giữ lại. Tính số bút nhiều nhất có thể lấy mà vẫn chưa có 5 chiếc cùng màu. Vậy phải lấy ít nhất bao nhiêu chiếc để chắc chắn có 5 chiếc cùng màu?\nEm có thể lấy 4 đỏ, 4 xanh và cả 2 bút tím. Tổng cộng 10 chiếc mà chưa có màu nào đủ 5.\nMuốn lấy thêm, em chỉ còn bút đỏ hoặc xanh. Chiếc thứ 11 làm cho một trong hai màu ấy đủ 5 chiếc. Vậy cần 11 chiếc.',
    trap: 'Đừng cộng 4 bút tím chỉ vì mỗi màu được lấy tối đa 4 chiếc. Hộp chỉ có 2 chiếc tím. Nếu không có màu nào đủ 5 chiếc ngay từ đầu, lấy hết hộp cũng không đạt yêu cầu.',
   },
   {
    title: 'Hai thẻ nào cộng lại bằng 8? Thẻ nào đứng riêng?',
    body: 'Trên bàn có 8 thẻ ghi 1, 2, 3, 4, 5, 6, 7, 8. Mỗi số chỉ có trên một thẻ. Trước hết, em xếp hai thẻ thành một đôi nếu hai số trên thẻ cộng lại bằng 8. Thẻ nào không ghép được, em đặt riêng.\nBắt đầu từ thẻ lớn nhất chưa xếp. Lấy 8 trừ số trên thẻ để tìm số cần ghép. Nếu số ấy không có trên bàn hoặc cần đến hai thẻ giống nhau, em đặt thẻ đang xét vào một hàng riêng. Mỗi lần xếp xong, em đánh dấu các thẻ đã xếp.\nNhìn thẻ 8 trước. Nó cần thẻ 0 để ghép thành 8. Không có thẻ 0 nên đặt thẻ 8 riêng một hàng. Em vẫn được lấy thẻ này.\nThẻ 7 cần thẻ 1 vì 8 − 7 = 1. Tương tự, thẻ 6 ghép với 2, thẻ 5 ghép với 3.\nCòn thẻ 4. Vì 4 + 4 = 8 nên muốn ghép với thẻ 4, em cần thêm một thẻ 4 nữa. Trên bàn chỉ có một thẻ 4, nên đặt nó vào một hàng riêng khác.\nKiểm tra lại. Hai thẻ đứng riêng là 8 và 4. Ba đôi có 3 × 2 = 6 thẻ. Tổng cộng 2 + 6 = 8 thẻ. Đọc lại từ 1 đến 8, mỗi số phải có đúng một lần.\nBây giờ em lấy từng thẻ và giữ lại. Lấy ít nhất mấy thẻ thì chắc chắn có hai thẻ cộng lại bằng 8?\nĐếm thẻ trước. Ba hàng đôi có 6 thẻ. Thêm hai thẻ đứng riêng là 6 + 2 = 8 thẻ. Đếm hàng sau. Có 3 hàng đôi và 2 hàng đơn, tức là 5 hàng.\nLấy cả hai thẻ đứng riêng là 8 và 4. Ở mỗi hàng đôi, em chỉ lấy thẻ bên trái. Đó là 1, 2 và 3. Em đã lấy 5 thẻ mà vẫn chưa có hai thẻ cộng lại bằng 8.\nTrên bàn chỉ còn 7, 6 và 5. Lấy 7 thì ghép với 1, lấy 6 thì ghép với 2, lấy 5 thì ghép với 3.\nDù em chọn theo thứ tự nào, nếu lấy 6 thẻ trong 5 hàng, phải có một hàng bị lấy cả hai thẻ. Hai thẻ ấy có tổng bằng 8. Vậy 5 thẻ có thể chưa đủ, còn 6 thẻ thì luôn đủ.',
    example: 'Có 5 thẻ ghi các số 1, 2, 3, 4, 5. Em lấy các thẻ khác nhau. Phải lấy ít nhất mấy thẻ để chắc chắn có hai thẻ cộng lại bằng 5?\nGhép 1 với 4 và 2 với 3. Thẻ 5 đứng riêng vì không có thẻ 0. Hai hàng đôi và một hàng đơn có đủ 5 thẻ.\nEm có thể lấy 1, 2 và 5 mà chưa được cặp nào. Lấy 4 thẻ trong 3 hàng thì một hàng phải được lấy cả đôi. Vậy cần 4 thẻ.',
    trap: 'Đầu tiên, xếp thẻ thành hàng. Hai thẻ khác nhau có tổng đúng yêu cầu thì xếp chung một hàng. Mỗi thẻ không ghép được nằm riêng một hàng. Chưa lấy thẻ nào ở bước này. Đếm lại xem đã xếp đủ mọi thẻ chưa.\nBây giờ, lấy thẻ đầu tiên của từng hàng. Hàng có một thẻ cũng lấy thẻ đó. Hàng có hai thẻ thì lấy một, để lại một. Không bỏ qua hàng nào. Ghi hai dòng “đã lấy” và “còn lại”.\nSố thẻ nhiều nhất mà chưa được đôi nào chính là số hàng. Em cộng số hàng đơn với số hàng đôi. Em cũng có thể lấy tổng số thẻ trừ đi số thẻ còn lại trên bàn để kiểm tra.\nNếu còn thẻ, mỗi thẻ còn lại đều có bạn ghép ở dòng “đã lấy”. Em lấy thêm bất kỳ thẻ nào cũng sẽ được một đôi. Nếu không có hàng đôi thì không còn thẻ để lấy và không thể đạt yêu cầu.',
   },
   {
    title: 'Có số dư lớn hơn 1 thì cộng bao nhiêu?',
    body: 'Đem cả 11 viên kẹo chia cho 3 bạn, có thể chia không đều. Nếu mỗi bạn nhận nhiều nhất 3 viên thì chỉ chia được 9 viên. Vì thế phải có bạn nhận ít nhất 4 viên.\nCó thể chia thành 4, 4 và 3 viên. Vì thế không thể đảm bảo có bạn nhận tới 5 viên. Cũng có thể chia thành 6, 3 và 2 viên. Khi đó không ai nhận đúng 4 viên. “Ít nhất 4” nghĩa là 4 hoặc nhiều hơn.\nKhi xếp N vật vào k nhóm, với k là số nguyên dương, hãy chia N cho k. Gọi kết quả chia lấy phần nguyên là thương. Nếu chia hết, ít nhất một nhóm có số vật bằng hoặc lớn hơn thương. Nếu còn dư, ít nhất một nhóm có số vật bằng hoặc lớn hơn thương cộng 1.',
    example: 'Lớp có 38 bạn. Có thể mỗi tháng chỉ có nhiều nhất 3 bạn sinh nhật không?\n12 tháng, mỗi tháng nhiều nhất 3 bạn thì chỉ được 36 bạn. Hai bạn còn lại có thể sinh vào hai tháng khác nhau.\nVậy chắc chắn có tháng có ít nhất 4 bạn sinh nhật. Có thể có 2 tháng mỗi tháng 4 bạn, còn 10 tháng mỗi tháng 3 bạn.',
    trap: 'Khi chia có dư, đừng cộng cả số dư vào thương. Những bạn còn lại có thể thuộc các tháng khác nhau. Nếu chia hết, chẳng hạn 36 bạn trong 12 tháng, mỗi tháng có thể có đúng 3 bạn.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Ngăn kéo có 6 chiếc tất trắng và 6 chiếc tất đen. Tất nào cũng đi được cả hai chân. Không nhìn và không bỏ lại, em cần lấy ít nhất mấy chiếc để chắc chắn có một đôi cùng màu?'},
   {place: 'home', q: 'Mỗi người sinh vào một trong bảy thứ của tuần. Một nhóm cần ít nhất bao nhiêu người để chắc chắn có hai người sinh cùng thứ?'},
   {place: 'road', q: 'Em nhìn chữ số cuối trên biển số của 11 ô tô. Vì sao ít nhất hai xe có cùng chữ số cuối?'},
   {place: 'school', q: 'Lớp có 32 bạn. Dù các bạn sinh vào tháng nào, có thể chắc chắn có ít nhất mấy bạn sinh cùng tháng? Giải thích vì sao.'},
   {place: 'school', q: 'Cả 35 bạn đều làm bài kiểm tra. Cô chỉ cho điểm nguyên từ 0 đến 10, kể cả điểm 0 và điểm 10. Chắc chắn có ít nhất mấy bạn cùng điểm?'},
   {place: 'school', q: 'Trường có 400 bạn. Vì sao có ít nhất hai bạn sinh cùng ngày, cùng tháng? Hãy tính cả ngày 29 tháng 2. Hai bạn có thể sinh khác năm.'},
  ],
 },

 'LOG-6-4': {
  opening: 'Em bắt đầu ở số 5. Mỗi lượt em được cộng 2 hoặc trừ 2. Sau vài lượt, em có thể đến số 10 không? Em thử để ý xem số đang đứng là chẵn hay lẻ.',
  coreIdea: 'Hãy tìm một tính chất được giữ nguyên sau mỗi lần làm. Nếu đích đòi hỏi tính chất ấy thay đổi, em biết không thể tới đích.',
  svg: wrapSvg('Bất biến (Chẵn–lẻ · Tô màu bàn cờ) & Chiến lược trò chơi',
   '<rect x="30" y="64" width="350" height="156" rx="14" fill="#edf5e3" stroke="#3c7954" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#173e34">1. Tô màu bàn cờ 4×4 cắt 2 góc đối diện</text>' +
   '<g transform="translate(54,104)">' +
   '<rect x="0" y="0" width="24" height="24" fill="#f3e7d2" stroke="#c85a32" stroke-dasharray="3 2"/><text x="7" y="17" font-size="13" fill="#c85a32">✕</text>' +
   '<rect x="24" y="0" width="24" height="24" fill="#244d3e"/><rect x="48" y="0" width="24" height="24" fill="#fff" stroke="#7aa088"/><rect x="72" y="0" width="24" height="24" fill="#244d3e"/>' +
   '<rect x="0" y="24" width="24" height="24" fill="#244d3e"/><rect x="24" y="24" width="24" height="24" fill="#fff" stroke="#7aa088"/><rect x="48" y="24" width="24" height="24" fill="#244d3e"/><rect x="72" y="24" width="24" height="24" fill="#fff" stroke="#7aa088"/>' +
   '<rect x="0" y="48" width="24" height="24" fill="#fff" stroke="#7aa088"/><rect x="24" y="48" width="24" height="24" fill="#244d3e"/><rect x="48" y="48" width="24" height="24" fill="#fff" stroke="#7aa088"/><rect x="72" y="48" width="24" height="24" fill="#244d3e"/>' +
   '<rect x="0" y="72" width="24" height="24" fill="#244d3e"/><rect x="24" y="72" width="24" height="24" fill="#fff" stroke="#7aa088"/><rect x="48" y="72" width="24" height="24" fill="#244d3e"/><rect x="72" y="72" width="24" height="24" fill="#f3e7d2" stroke="#c85a32" stroke-dasharray="3 2"/><text x="79" y="89" font-size="13" fill="#c85a32">✕</text>' +
   '</g>' +
   '<text x="166" y="128" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#173e34">Còn: 8 Đen, 6 Trắng</text>' +
   '<text x="166" y="152" font-family="Arial,sans-serif" font-size="13" fill="#254c3d">1 domino = 1 Đen + 1 Trắng</text>' +
   '<text x="166" y="176" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#9b3a1d">⇒ Tối đa chỉ 6 quân!</text>' +
   '<text x="166" y="198" font-family="Arial,sans-serif" font-size="12.5" fill="#466357">(Không bao giờ phủ kín 7 quân)</text>' +
   '<rect x="400" y="64" width="370" height="156" rx="14" fill="#fffdf6" stroke="#c58b2a" stroke-width="2"/>' +
   '<text x="418" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#7c4d14">2. Trò chơi bốc sỏi 1–3 viên (21 viên)</text>' +
   '<text x="418" y="122" font-family="Arial,sans-serif" font-size="13.5" fill="#4f3715">• Chia bội số an toàn: 1 + 3 = 4</text>' +
   '<text x="418" y="148" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#173e34">• 21 = 4 × 5 + 1 ⇒ Lượt đầu bốc 1 viên!</text>' +
   '<text x="418" y="174" font-family="Arial,sans-serif" font-size="13.5" fill="#4f3715">• Đối thủ bốc k → ta bốc (4 − k)</text>' +
   '<text x="418" y="198" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1e6b3f">→ Luôn ép đối thủ về 20, 16, 12, 8, 4, 0!</text>' +
   '<rect x="30" y="240" width="740" height="142" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="270" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#173e34">3. Bất biến trên bảng số: Xóa a, b và thay bằng (a + b − 1)</text>' +
   '<text x="50" y="302" font-family="Arial,sans-serif" font-size="14.5" fill="#1f4638">• Dù chọn cặp nào để xóa, tổng các số trên bảng luôn GIẢM ĐÚNG 1 sau mỗi lượt!</text>' +
   '<text x="50" y="330" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#245c3f">• Bắt đầu với 10 số (tổng 55) → sau 9 lượt còn 1 số ⇒ Số cuối LUÔN là 55 − 9 = 46!</text>' +
   '<text x="50" y="358" font-family="Arial,sans-serif" font-size="13.5" fill="#556b5e">Không phụ thuộc thứ tự xóa — đây chính là vẻ đẹp của tư duy Bất biến!</text>'
  ),
  imageWhy: 'Mỗi quân cờ phủ hai ô chung cạnh, một đen và một trắng. Bỏ hai góc đối diện cùng màu của bàn 4 × 4 khiến số ô hai màu lệch nhau. Vì vậy không thể lát kín.',
  check: ['Một bàn cờ 4 × 4 có các ô đen và trắng xen kẽ. Em bỏ hai ô đen ở hai góc đối diện. Mỗi quân đô-mi-nô phủ đúng hai ô chung cạnh. Vì sao 7 quân không thể phủ kín 14 ô còn lại?', 'Ban đầu có 8 ô mỗi màu. Bỏ 2 ô đen thì còn 6 ô đen và 8 ô trắng. Mỗi quân phủ 1 ô đen và 1 ô trắng. Bảy quân cần 7 ô đen, nhưng bàn chỉ còn 6 ô đen.'],
  applications: {
   math: [
    'Giải câu Tổ hợp khó nhất (câu 5) trong đề Chuyên Toán vào 10 (PTNK, KHTN, Sư phạm, Hà Nội) và các kỳ thi Olympic THCS.',
    'Mỗi quân đô-mi-nô phủ một ô đen và một ô trắng. Bàn còn 6 ô đen và 8 ô trắng thì dù xếp theo cách nào cũng không thể phủ kín.',
   ],
   realWorld: [
    'Chứng minh tính đúng đắn của thuật toán tin học (Loop Invariant — bất biến vòng lặp).',
    'Chiến thuật trong các trò chơi bàn cờ, giải câu đố 15-puzzle và kiểm tra lỗi truyền dữ liệu bằng bit chẵn–lẻ (Parity Bit).',
   ],
  },
  lessons: [
   {
    title: 'Bất biến chẵn–lẻ & Bất biến tổng trên bảng số',
    body:
     'Hiểu trực quan: Khi đề cho một phép biến đổi lặp lại nhiều lần và hỏi trạng thái cuối cùng, đừng thử chạy từng bước — hãy tính xem sau MỘT bước, đại lượng nào KHÔNG ĐỔI (hoặc đổi đúng một hằng số cố định)!\n' +
     '• Lật 2 đồng xu cùng lúc: số đồng xu sấp tăng 2, giảm 2, hoặc giữ nguyên ⇒ tính CHẴN–LẺ của số xu sấp không bao giờ đổi.\n' +
     '• Thay (a, b) bằng (a + b − 1): tổng giảm đi đúng 1 ở MỌI bước ⇒ sau k bước, tổng giảm đúng k.',
    example:
     'Ví dụ: Trên bảng có 10 số 1..10 (tổng 55). Mỗi bước thay a, b bằng a + b − 1. Sau 9 bước chỉ còn 1 số.\n' +
     '• Không cần quan tâm ta xóa cặp nào trước: mỗi bước tổng giảm 1.\n' +
     '• Sau 9 bước, tổng còn lại (chính là số cuối cùng) = 55 − 9 = 46!',
    trap:
     'Sai: Cố gắng chọn bừa thứ tự xóa 9 bước dễ cộng nhầm giữa chừng.\n' +
     'Đúng: Luôn kiểm tra lượng thay đổi Δ = (số mới) − (tổng hai số bị xóa) trước khi tính!',
   },
   {
    title: 'Bất biến Tô màu bàn cờ (Phá vỡ bài toán phủ hình)',
    body:
     'Khi gặp bài toán phủ lưới ô vuông bằng quân domino 1×2 hoặc quân mã đi trên bàn cờ:\n' +
     '• Tô lưới xen kẽ Đen – Trắng như bàn cờ vua.\n' +
     '• Mỗi quân domino 1×2 LUÔN phủ đúng 1 ô Đen và 1 ô Trắng ⇒ nếu số ô Đen ≠ số ô Trắng thì CHẮC CHẮN không thể phủ kín!',
    example:
     'Ví dụ: Bàn cờ 4×4 cắt 2 ô góc đối diện còn 14 ô.\n' +
     '• Hai ô góc đối diện luôn cùng màu (ví dụ cùng Trắng) ⇒ còn 8 Đen, 6 Trắng.\n' +
     '• Vì mỗi domino cần 1 Đen + 1 Trắng nên nhiều nhất chỉ đặt được min(8, 6) = 6 quân.',
    trap:
     'Sai: Chỉ nhìn 14 chia hết cho 2 nên tưởng phủ được 7 quân domino!\n' +
     'Đúng: Điều kiện chia hết cho 2 là chưa đủ — phải kiểm tra cân bằng màu Đen / Trắng.',
   },
   {
    title: 'Chiến lược bội số an toàn trong trò chơi 2 người',
    body:
     'Trong trò chơi bốc từ 1 đến M viên (ai bốc viên cuối thắng):\n' +
     '• Gọi bước khóa là B = M + 1 (nếu bốc 1..3 thì B = 4; nếu bốc 1..4 thì B = 5).\n' +
     '• Nếu số viên ban đầu chia cho B dư r ≠ 0: người đi trước bốc ngay r viên để đưa về bội của B, rồi luôn bốc bù (B − k) để thắng tuyệt đối!',
    example:
     'Ví dụ: 27 viên sỏi, mỗi lượt bốc 1..4 viên → B = 1 + 4 = 5.\n' +
     '• 27 = 5 × 5 + 2 ⇒ Người đi trước bốc 2 viên (còn 25), sau đó cứ đối thủ bốc k thì ta bốc (5 − k).',
    trap:
     'Sai: Chọn bừa nước đầu tiên rồi bị đối thủ kéo về bội của (M + 1).\n' +
     'Đúng: Luôn tính số dư của N khi chia cho (M + 1) ngay trước lượt 1.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Thử chơi trò bốc 21 que tăm (mỗi lượt 1–3 que) với ba hoặc mẹ. Nếu em đi trước và bốc 1 que đầu tiên, ba mẹ có phá được thế thắng của em không?'},
   {place: 'home', q: 'Đặt 5 cái cốc úp xuống bàn. Nếu mỗi lần chỉ được lật đồng thời ĐÚNG 2 cốc, em có bao giờ làm cả 5 cốc cùng ngửa lên được không? Vì sao?'},
   {place: 'road', q: 'Quân Mã trên bàn cờ vua mỗi bước nhảy từ ô trắng sang ô đen và ngược lại. Nếu quân Mã nhảy 15 bước từ ô đen, nó đang đứng ở ô màu gì?'},
   {place: 'school', q: 'Đố bạn cùng bàn bài bàn cờ 8×8 cắt 2 góc đối diện: bạn có mất 10 phút xếp thử trước khi em giải thích bằng 2 dòng Đen–Trắng không?'},
   {place: 'school', q: 'Nếu lớp có 31 bạn đổi chỗ theo từng cặp (mỗi lượt 2 bạn đổi chỗ cho nhau), sau số lượt lẻ thì có thể tất cả đứng đúng chỗ cũ không?'},
   {place: 'school', q: 'Ghi các số 1 đến 7 lên bảng, mỗi bước xóa 2 số và viết hiệu của chúng. Vì sao số cuối cùng không thể là 0 (gợi ý: tổng 1..7 = 28 chẵn)?'},
  ],
 },

 'LOG-6-5': {
  opening: 'Hai số tự nhiên có tổng bằng 10. Em thử các cặp 1 và 9, 2 và 8, 3 và 7. Khi hai số gần nhau hơn, tích của chúng thay đổi thế nào? Tích lớn nhất là bao nhiêu?',
  coreIdea: 'Để tìm giá trị nhỏ nhất, hãy chỉ ra hai điều. Mọi kết quả đều lớn hơn hoặc bằng mức em nêu, và có ít nhất một cách đạt đúng mức đó.',
  svg: wrapSvg('Tư duy Cực trị rời rạc · Luôn đủ 2 bước: CHẶN + DẤU BẰNG',
   '<rect x="30" y="64" width="350" height="154" rx="14" fill="#edf5e3" stroke="#3c7954" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#173e34">1. Chặn bằng Bình phương / Trị tuyệt đối</text>' +
   '<text x="48" y="122" font-family="Arial,sans-serif" font-size="14" fill="#1f4638">• Luôn có: (x − a)² ≥ 0 và |x − a| ≥ 0</text>' +
   '<text x="48" y="150" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#245c3f">• A = (x − 4)² + 7 ≥ 7  (dấu = khi x = 4)</text>' +
   '<text x="48" y="176" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4d7a">• B = 12 / (|x − 3| + 2) ≤ 12 / 2 = 6 (x = 3)</text>' +
   '<text x="48" y="202" font-family="Arial,sans-serif" font-size="13" fill="#466357">Tử dương cố định: mẫu càng NHỎ → phân số càng LỚN!</text>' +
   '<rect x="400" y="64" width="370" height="154" rx="14" fill="#fffdf6" stroke="#c58b2a" stroke-width="2"/>' +
   '<text x="418" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#7c4d14">2. Tổng không đổi → Gần nhau tích CÀNG LỚN</text>' +
   '<text x="418" y="122" font-family="Arial,sans-serif" font-size="14" fill="#4f3715">Lập 2 số từ {1, 2, 3, 4} để tích LỚN NHẤT:</text>' +
   '<rect x="418" y="136" width="155" height="62" rx="8" fill="#fdeaea" stroke="#c04747"/>' +
   '<text x="434" y="162" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#8b2222">42 × 31 = 1302</text>' +
   '<text x="434" y="184" font-family="Arial,sans-serif" font-size="12.5" fill="#7a2c2c">Cách nhau 11 (nhỏ hơn)</text>' +
   '<rect x="588" y="136" width="164" height="62" rx="8" fill="#e2f3e6" stroke="#246642" stroke-width="2"/>' +
   '<text x="602" y="162" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#154d2e">41 × 32 = 1312 ✓</text>' +
   '<text x="602" y="184" font-family="Arial,sans-serif" font-size="12.5" fill="#1e5e3b">Cách nhau 9 (LỚN NHẤT!)</text>' +
   '<rect x="30" y="238" width="740" height="144" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="268" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#173e34">3. Phân bổ cực hạn: 5 số nguyên dương khác nhau tổng 25 → Số lớn nhất tối đa?</text>' +
   '<text x="50" y="300" font-family="Arial,sans-serif" font-size="14.5" fill="#1f4638">• Muốn 1 số LỚN HẾT CỠ, hãy ép 4 số còn lại NHỎ HẾT CỠ có thể: 1 + 2 + 3 + 4 = 10.</text>' +
   '<text x="50" y="328" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#245c3f">• Vậy số lớn nhất ≤ 25 − 10 = 15 (đạt dấu bằng với bộ {1, 2, 3, 4, 15})!</text>' +
   '<text x="50" y="356" font-family="Arial,sans-serif" font-size="13.5" fill="#9a4a12">⚠ Nguyên tắc tự luận Chuyên 10: Chỉ ra bất đẳng thức mà QUÊN chỉ dấu bằng sẽ mất nửa số điểm!</text>'
  ),
  imageWhy: 'Vì bình phương không âm nên (x − 4)² + 7 luôn từ 7 trở lên. Thay x = 4 thì phần bình phương bằng 0. Vậy giá trị nhỏ nhất đúng là 7.',
  check: ['Nếu chỉ biết biểu thức luôn lớn hơn hoặc bằng 5 thì đã kết luận giá trị nhỏ nhất là 5 chưa?', 'Chưa. Cần tìm được x cho kết quả 5. Ở ví dụ này, mọi kết quả đều từ 7 trở lên nên không thể đạt 5.'],
  applications: {
   math: [
    'Đặt nền móng trực tiếp cho câu Cực trị / Bất đẳng thức trong đề vào 10 công lập (Hà Nội, TP.HCM) và đề Chuyên (PTNK, KHTN, Sư phạm).',
    'Kết nối hình học (cùng chu vi thì hình vuông có diện tích lớn nhất) với đại số (tổng không đổi, hai số càng gần nhau tích càng lớn).',
   ],
   realWorld: [
    'Tối ưu diện tích rào vườn với lượng lưới có sẵn, hoặc chia ngân sách sao cho mua được nhiều nhất.',
    'Tối ưu hóa chi phí vận chuyển, xếp lịch học để đạt hiệu quả cao nhất trong quỹ thời gian cố định.',
   ],
  },
  lessons: [
   {
    title: 'Luôn đủ 2 bước: (1) Đánh giá chặn & (2) Chỉ dấu bằng',
    body:
     'Hiểu trực quan: Nếu em nói “Điểm cao nhất lớp là 9” thì phải chứng minh được HAI việc:\n' +
     '• Bước 1 (Chặn): Không ai trong lớp cao hơn 9 điểm (A ≤ 9).\n' +
     '• Bước 2 (Dấu bằng): Thật sự CÓ ít nhất một bạn đạt 9 điểm.\n' +
     'Với biểu thức đại số lớp 6, hai công cụ chặn nền tảng nhất là (x − a)² ≥ 0 và |x − a| ≥ 0.',
    example:
     'Ví dụ: Tìm GTLN của P = 20 − (n + 2)² với n nguyên.\n' +
     '• Bước 1 (Chặn): Vì (n + 2)² ≥ 0 nên −(n + 2)² ≤ 0 ⇒ P ≤ 20.\n' +
     '• Bước 2 (Dấu bằng): P = 20 khi n + 2 = 0 ⇔ n = −2 (là số nguyên ✓).\n' +
     '• Kết luận: GTLN của P là 20.',
    trap:
     'Sai: Quên kiểm tra dấu bằng có xảy ra trong tập cho phép không (ví dụ đề đòi n NGUYÊN DƯƠNG mà dấu bằng lại rơi vào n = −2!).\n' +
     'Đúng: Luôn kiểm tra nghiệm đạt dấu bằng có thỏa điều kiện đề không; nếu không, chọn số nguyên hợp lệ gần điểm đó nhất!',
   },
   {
    title: 'Quy tắc “Tổng không đổi — Gần nhau tích càng lớn”',
    body:
     'Khi tổng a + b cố định, hai số a và b càng gần nhau thì tích a × b càng lớn (tương ứng hình chữ nhật cùng chu vi thì hình gần hình vuông nhất có diện tích lớn nhất!).',
    example:
     'Ví dụ: Dùng 4 chữ số 1, 2, 3, 4 lập hai số có 2 chữ số có tích lớn nhất.\n' +
     '• Đặt 4 và 3 ở hàng chục; 2 và 1 ở hàng đơn vị.\n' +
     '• Cả (42, 31) và (41, 32) đều có cùng tổng 73! Nhưng 41 và 32 gần nhau hơn (hiệu 9 < 11) ⇒ 41 × 32 = 1312 > 42 × 31 = 1302.',
    trap:
     'Sai: Thấy 42 là số lớn nhất nên ghép 42 × 31 mà quên thử 41 × 32.\n' +
     'Đúng: Khi hai chữ số hàng chục đã cố định, luôn ghép chữ số đơn vị LỚN HƠN vào hàng chục NHỎ HƠN để kéo hai số lại gần nhau!',
   },
   {
    title: 'Kỹ thuật Phân bổ cực hạn cho bài toán tập số',
    body:
     'Khi tổng nhiều đại lượng cố định:\n' +
     '• Muốn 1 đại lượng LỚN NHẤT có thể → ép tất cả các đại lượng còn lại NHỎ NHẤT có thể (chú ý chữ “khác nhau” và “nguyên dương”).\n' +
     '• Muốn 1 đại lượng NHỎ NHẤT có thể → kéo các đại lượng còn lại lên lớn nhất có thể.',
    example:
     'Ví dụ: 5 số nguyên dương khác nhau có tổng 25. Số lớn nhất tối đa là bao nhiêu?\n' +
     '• 4 số nhỏ nhất khác nhau nguyên dương là 1, 2, 3, 4 (tổng 10).\n' +
     '• Số lớn nhất ≤ 25 − 10 = 15 (đạt với {1, 2, 3, 4, 15}).',
    trap:
     'Sai: Bỏ qua chữ “khác nhau” nên chọn 1, 1, 1, 1 (sai!) hoặc quên “nguyên dương” nên chọn số 0.\n' +
     'Đúng: Gạch chân ngay hai từ khóa “khác nhau” và “nguyên dương / tự nhiên”.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Nếu có 20 m lưới để quây một mảnh vườn hình chữ nhật có cạnh nguyên mét, em chọn dài × rộng bằng bao nhiêu để diện tích lớn nhất?'},
   {place: 'home', q: 'Mẹ cho 100 nghìn đi siêu thị mua 4 món khác giá (mỗi món ít nhất 10 nghìn, bội số của 5 nghìn). Món đắt nhất em mua được tối đa bao nhiêu nghìn?'},
   {place: 'road', q: 'Hai chiếc xe cùng đi 12 km với tổng thời gian hai chặng cố định: vì sao đi đều vận tốc thường đỡ tốn xăng hơn lúc vọt cực nhanh lúc dừng hẳn?'},
   {place: 'school', q: 'Tổng điểm 5 môn của em là 45 (thang 10, có thể trùng nhau). Nếu có một môn bị 7 điểm thì 4 môn còn lại điểm trung bình tối đa là mấy?'},
   {place: 'school', q: 'Dùng 4 thẻ số 2, 3, 5, 6 lập hai số 2 chữ số. So sánh 63 × 52 hay 62 × 53 lớn hơn rồi nhân kiểm chứng!'},
   {place: 'school', q: 'Nếu 3 bạn làm chung 15 bài tập (mỗi bạn làm khác số bài và ít nhất 1 bài), bạn làm nhiều nhất có thể làm tối đa mấy bài?'},
  ],
 },
};
