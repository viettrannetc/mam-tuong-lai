// Rich self-study guides, custom visual SVGs, worked examples, traps, and daily-life prompts
// for all 9 Grade 5 & Grade 6 Reasoning Skills (LOG-5-0..LOG-5-6, LOG-6-0..LOG-6-1).

const wrapSvg = (title, body) =>
 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 410" role="img" aria-label="${title}"><rect width="800" height="410" rx="18" fill="#fbfcf6" stroke="#d5e2cc" stroke-width="2"/><text x="28" y="40" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">${title}</text>${body}</svg>`;

export const REASONING_RICH_G56 = {
 'LOG-5-0': {
  coreIdea:
   'Trong thực tế và bài toán khó, quy luật tính hiếm khi giữ nguyên từ đầu đến cuối — nó thường ĐỔI NHỊP tại một mốc (như từ trang 9 sang trang 10 tăng từ 1 chữ số lên 2 chữ số, hay giá điện/taxi bậc thang). Bí quyết là cắt bài toán ngay tại “điểm đổi quy luật”, tính gọn từng đoạn đồng nhất rồi cộng lại.',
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
  imageWhy:
   'Đường nét đứt màu cam chính là “điểm đổi quy luật”. Thay vì nhân gộp cả 25 trang với 2 (sẽ sai ngay 9 trang đầu!), hình tách rõ Đoạn 1 (1 chữ số) và Đoạn 2 (2 chữ số) — tương tự bảng giá taxi 2 km đầu và 4 km sau.',
  applications: {
   math: [
    'Giải các bài toán đánh số trang sách, số nhà, biển số, và bài toán ngược “dùng hết N chữ số thì đến trang mấy?”.',
    'Nền tảng tư duy hàm số từng khúc (piecewise) ở Toán THCS & THPT.',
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
  coreIdea:
   'Khi một bài toán đưa ra nhiều manh mối đan xen, đoán mò rất dễ bỏ sót hoặc tự mâu thuẫn. Tư duy “Loại trừ bằng ràng buộc” biến em thành một thám tử: liệt kê tập khả năng, ưu tiên manh mối CHẶT NHẤT để gạch bỏ cái sai từng bước cho đến khi chỉ còn đúng một đáp án.',
  svg: wrapSvg('Kỹ thuật thám tử: Lọc danh sách & Bảng loại trừ ✓ / ✗',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Cách 1: Phễu lọc từng điều kiện</text>' +
   '<rect x="52" y="112" width="310" height="44" rx="10" fill="#ffffff" stroke="#85a68c" stroke-width="1.5"/>' +
   '<text x="68" y="139" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">Tất cả số tổng cs = 6 (10–39): 15, 24, 33</text>' +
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
  imageWhy:
   'Bên trái là “phễu lọc” cho bài tìm số mật mã (gạch dần ứng viên không hợp lệ); bên phải là bảng 3×3 giúp mắt nhìn ngay hàng nào đã có hai dấu ✗ thì ô cuối bắt buộc là ✓.',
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
     'Khi đề có các từ “đứng trước”, “cao hơn”, “nặng hơn”, “về đích sớm hơn”, vẽ mũi tên một chiều từ lớn → bé (hoặc trước → sau) giúp không bao giờ nhầm chiều.\n' +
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
     'Một câu logic chỉ mất 5 giây kiểm tra ngược nhưng cứu 100% lỗi đọc nhầm câu hỏi cuối (đề hỏi tổng thứ hạng hay hỏi ai hạng 2?).\n' +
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
   {place: 'road', q: 'Nhìn biển số xe trên đường: nếu biết 2 chữ số cuối khác nhau, đều chẵn và tổng bằng 10, em đoán ra những cặp số nào?'},
   {place: 'school', q: 'Xếp thứ tự 4 bạn trong tổ theo chiều cao mà không đo thước — chỉ dùng 3 lần so sánh trực tiếp làm sao xếp đúng?'},
   {place: 'school', q: 'Tự đặt 1 câu đố 3 manh mối về 3 hộp bút màu cho bạn cùng bàn giải thử bằng bảng loại trừ!'},
  ],
 },

 'LOG-5-2': {
  coreIdea:
   '“Lần ngược qua nhiều thời điểm” giống như bấm nút TUA NGƯỢC CUỘN BĂNG VIDEO! Khi đề giấu số ban đầu, kể một chuỗi các sự kiện xảy ra nối tiếp (cho đi, bán bớt, thêm vào, giảm còn một nửa...) rồi chốt bằng số còn lại CUỐI CÙNG, việc đặt ẩn x rất rối — còn vẽ mũi tên đi ngược từ CUỐI về ĐẦU bằng phép tính ĐẢO NGƯỢC lại giúp em tìm ra số gốc cực nhanh và cực chắc!',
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
  imageWhy:
   'Nhìn 2 hàng mũi tên đặt thẳng nhau: hàng trên ghi thứ tự sự việc XUÔI từ trái sang phải, hàng dưới lộn ngược mũi tên từ PHẢI sang TRÁI và đổi từng phép tính theo bảng đáy hình. Đặc biệt chú ý: khi cho đi 1/4 thì phần CÒN LẠI ứng với 3/4, nên đi ngược phải CHIA 3 rồi NHÂN 4 (không phải nhân 4!).',
  applications: {
   math: [
    'Giải nhanh các bài toán tìm x nhiều tầng ngoặc, bài toán phân số “số còn lại”, và các câu điểm cao trong đề khảo sát vào lớp 6 (Ams, Archimedes, Trần Đại Nghĩa).',
    'Là trực giác nền tảng của phép biến đổi tương đương khi giải phương trình ở lớp 7–8.',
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
     '• Thử xuôi kiểm tra: 36 mượn 1/4 (9) còn 27; 27 mượn 1/3 (9) còn 18 (KHỚP 100%!).\n\n' +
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
    title: 'Bước 3: Bẫy kinh điển & Bí quyết “Thử xuôi 5 giây”',
    body:
     'Làm bài lần ngược có một siêu năng lực mà ít dạng toán nào có: em luôn tự biết 100% đáp số mình ĐÚNG hay SAI mà không cần đáp án!\n' +
     '• Cách tự kiểm tra (“Chạy xuôi 5 giây”): Lấy số ban đầu em vừa tìm được, làm lại đúng từng hành động đề bài kể từ đầu đến cuối. Nếu ra ĐÚNG số cuối cùng của đề → chắc chắn đúng tuyệt đối! Nếu lệch → kiểm tra ngay thứ tự gỡ phép tính.',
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
  coreIdea:
   'Khi ghép các khối hộp hay khối lập phương sát vào nhau, những mặt chạm nhau bị “ẩn” vào bên trong nên không còn nằm ở vỏ ngoài nữa! Biết cách đếm số chỗ ghép và nhìn cả 6 phía giúp em tính chính xác diện tích sơn, mặt lộ ra mà không cần xoay hình thật trên tay.',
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
  imageWhy:
   'Hình bên trái tô nét đứt cam ở đúng vách ghép để em thấy 1 lần dán sát làm mất đi HAI mặt (một mặt của khối trái và một mặt của khối phải). Hình bên phải tóm gọn bản đồ 4 nhóm khối nhỏ khi sơn khối lập phương lớn — một bài kinh điển lớp 5–6.',
  applications: {
   math: [
    'Nâng cao tư duy Hình học không gian (Hộp chữ nhật, Lập phương, Diện tích toàn phần lớp 5 và Hình lăng trụ lớp 7).',
    'Giải tự tin dạng bài đếm mặt sơn khối rubik trong đề thi chuyên và kỳ thi toán quốc tế (SASMO, IMAS).',
   ],
   realWorld: [
    'Xếp thùng hàng hoặc hộp quà sát nhau cần tính đúng diện tích giấy gói hoặc sơn phủ phần bên ngoài.',
    'Chơi khối Rubik 3×3 hay 4×4: hiểu ngay vì sao có 8 viên góc (3 màu), 12 viên cạnh (2 màu) và 6 viên tâm (1 màu)!',
   ],
  },
  lessons: [
   {
    title: 'Quy tắc vàng: Mỗi mặt ghép làm khuất ĐÚNG 2 mặt',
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
  coreIdea:
   'Thay vì đếm lại từ đầu mỗi khi hình lớn lên (rất dễ đếm nhầm ở bước thứ 10 hay 20!), tư duy “Tìm phần tăng” chỉ quan sát PHẦN MỚI ĐƯỢC THÊM VÀO giữa hai bước liên tiếp. Khi nhìn thấy cấu trúc phần tăng (như dải chữ L quanh hình vuông), em sẽ giải quyết được cả bước thứ 100 chỉ trong một dòng!',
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
  imageWhy:
   'Nhìn phần viền cam hình chữ L bao lấy hình vuông xanh 3×3: nó luôn gồm 2 dải dài bằng cạnh cũ (3 + 3) cộng thêm ĐÚNG 1 ô góc! Nhờ hình vẽ này, dù đề nói “thêm 31 ô” em cũng tính ngược ra ngay cạnh cũ = (31 − 1) : 2 = 15 ô.',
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
     'Trước khi áp dụng công thức cho bước lớn (như n = 8 hay n = 20), luôn kiểm tra lại công thức trên n = 2 và n = 3 xem khớp 100% không.\n' +
     'Ghi nhớ: Chỉ mất 5 giây thử bước nhỏ nhưng đảm bảo công thức không bao giờ lệch 1 đơn vị!',
    example:
     'Thử công thức tam giác n × (n + 1) : 2 với n = 3: 3 × 4 : 2 = 6 ô (đếm tay: 1 + 2 + 3 = 6 → khớp!).',
    trap:
     'Sai: Áp dụng nhầm công thức n × (n − 1) : 2 (của bắt tay) sang bài hình tam giác n hàng.\n' +
     'Đúng: Thử ngay n = 3: tam giác 3 hàng có 6 ô (3×4:2), còn 3 người bắt tay chỉ có 3 cái (3×2:2).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Nhìn nền gạch vuông phòng khách: nếu lát mở rộng 1 thảm vuông 5×5 viên ra thành 6×6 viên thì cần thêm mấy viên gạch?'},
   {place: 'home', q: 'Xếp lon nước ngọt thành hình tháp tam giác 5 tầng (tầng đỉnh 1 lon, đáy 5 lon): nhẩm nhanh xem cần tất cả mấy lon?'},
   {place: 'road', q: 'Quan sát bậc thang dẫn lên cầu vượt hoặc công viên: mỗi bậc dài thêm 1 viên gạch thì 6 bậc cần bao nhiêu viên?'},
   {place: 'road', q: 'Nhìn hàng cây trồng dọc công viên: 1 đoạn rào có 2 trụ, 2 đoạn có 3 trụ — thêm 5 đoạn rào nữa thì tăng thêm mấy trụ?'},
   {place: 'school', q: 'Nhóm trực nhật có 5 bạn đã bắt tay chào nhau; thêm 2 bạn mới gia nhập nhóm thì có thêm bao nhiêu cái bắt tay?'},
   {place: 'school', q: 'Xếp hình vuông bằng que tính trên bàn học: 1 hình vuông cần 4 que, nối thêm 1 hình vuông cạnh bên chỉ cần thêm mấy que?'},
  ],
 },

 'LOG-5-5': {
  coreIdea:
   'Đây là phiên bản “nâng cấp” của bài toán Lần ngược (chuyên xuất hiện trong đề Ams & Archimedes): kết hợp giữa Tỉ số, Phần trăm, thêm/bớt cố định và chuyển qua lại giữa 3 nhóm có TỔNG KHÔNG ĐỔI. Nắm vững kỹ thuật “lần ngược theo bảng trạng thái” sẽ biến bài khó nhất thành vài phép chia nhân cực gọn!',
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
  imageWhy:
   'Bên trái minh họa quy tắc gỡ phần cộng/trừ cố định trước rồi mới chia cho phần trăm còn lại. Bên phải là bảng trạng thái thần kỳ cho bài chuyển qua lại: đi ngược từ dòng cuối lên dòng đầu, mỗi lượt chỉ tính lại đúng người vừa cho đi (ứng với phân số còn lại) rồi lấy người kia trả lại số vừa nhận!',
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
     'Khi gặp phần trăm trong bài lần ngược, đổi ngay sang phân số giúp em chia nhân nhẩm siêu nhanh, tránh sai dấu phẩy:\n' +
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
  coreIdea:
   'Khi bài toán yêu cầu “Có bao nhiêu cách...?”, đếm ngẫu hứng rất dễ vừa SÓT lại vừa TRÙNG. Tư duy “Chia trường hợp” cắt toàn bộ bài toán thành các nhánh RỜI NHAU hoàn toàn theo yếu tố khó tính nhất (như chữ số 0 ở cuối hay chữ số chẵn/lẻ), đếm sạch từng nhánh rồi cộng lại!',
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
  imageWhy:
   'Nếu không tách riêng trường hợp tận cùng là 0 và tận cùng là 5, em sẽ bị rối khi chọn hàng trăm (vì chữ số 0 không được đứng đầu!). Tách thành 2 nhánh rõ ràng trên cây giúp mỗi nhánh chỉ cần một phép nhân gọn.',
  applications: {
   math: [
    'Xử lý trọn vẹn các bài Tổ hợp, Lập số có chữ số 0, Đổi tiền và Chia kẹo ở đề chuyên Toán 5–6.',
    'Nền tảng trực tiếp của Quy tắc cộng – Quy tắc nhân trong Tổ hợp THPT và Tin học.',
   ],
   realWorld: [
    'Tính số cách đổi tiền lẻ với các mệnh giá 2k, 5k, 10k.',
    'Lập mã khóa, phối trang phục hoặc chia lịch trực nhóm có nhiều ràng buộc.',
   ],
  },
  lessons: [
   {
    title: 'Quy tắc vàng: Cố định yếu tố “khó tính nhất” trước!',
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
   {place: 'road', q: 'Quan sát khóa số vali 3 vòng (chỉ dùng 0, 1, 2): có bao nhiêu mật mã chẵn nếu các chữ số khác nhau?'},
   {place: 'road', q: 'Đi từ nhà đến trường có 2 đường qua công viên và 3 đường qua chợ — tổng cộng em có mấy lộ trình?'},
   {place: 'school', q: 'Chia 6 cái kẹo giống nhau cho 3 bạn trong nhóm sao cho mỗi bạn có ít nhất 1 cái và nhóm trưởng nhiều nhất — có mấy cách?'},
   {place: 'school', q: 'Chọn 2 bạn trực nhật trong tổ 5 bạn (không tính thứ tự): viết tăng dần theo số thứ tự xem có đúng mấy cặp?'},
  ],
 },

 'LOG-6-0': {
  coreIdea:
   'Khi hai hay nhiều sự kiện lặp đi lặp lại theo những nhịp khác nhau (hai chuông reo, hai đèn nháy, hai tuyến xe buýt), chúng sẽ định kỳ “hẹn gặp nhau” theo Bội chung nhỏ nhất (BCNN)! Còn nếu chúng xuất phát LỆCH PHA (không cùng bắt đầu ở mốc 0), chỉ cần liệt kê dãy mốc của từng bên để tìm điểm chạm đầu tiên rồi cộng tiếp theo BCNN.',
  svg: wrapSvg('Chu kỳ chung: Cùng xuất phát (BCNN) & Lệch pha (tìm điểm gặp đầu)',
   '<rect x="28" y="64" width="744" height="150" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">TH 1: Cùng xuất phát lúc 0 (Chuông A: 4 phút · Chuông B: 6 phút)</text>' +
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
   '<text x="48" y="258" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">TH 2: Lệch pha (không cùng bắt đầu ở 0!)</text>' +
   '<text x="48" y="286" font-family="Arial,sans-serif" font-size="14.5" fill="#2f664b">• Dãy A (từ phút 2, mỗi 6 phút):  2,  8,  <tspan font-weight="700" fill="#c85a32">14</tspan>,  20,  26,  <tspan font-weight="700" fill="#c85a32">32</tspan> ...</text>' +
   '<text x="48" y="314" font-family="Arial,sans-serif" font-size="14.5" fill="#1e446b">• Dãy B (từ phút 5, mỗi 9 phút):  5,  <tspan font-weight="700" fill="#c85a32">14</tspan>,  23,  <tspan font-weight="700" fill="#c85a32">32</tspan> ...</text>' +
   '<rect x="48" y="332" width="700" height="38" rx="9" fill="#fff6eb" stroke="#e4bc7c" stroke-width="1.5"/>' +
   '<text x="64" y="356" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a441a">Gặp đầu tiên ở 14 → Các lần tiếp theo cộng thêm BCNN(6, 9) = 18 (14, 32, 50...)</text>'
  ),
  imageWhy:
   'Hai đường ray thời gian song song cho thấy rõ hai chấm cam thẳng hàng nhau ở phút 12 và 24 (đúng bằng BCNN(4, 6) = 12). Ở dưới là bí quyết xử lý bài LỆCH PHA: viết dãy số nhỏ của nhánh có bước lớn hơn trước để tìm mốc trùng đầu tiên (14), rồi sau đó chu kỳ gặp lại vẫn là BCNN!',
  applications: {
   math: [
    'Ứng dụng trực tiếp bài ƯCLN – BCNN của Toán 6 và mở đường cho bài toán đồng dư (phép chia có dư) ở Toán chuyên.',
    'Liên kết chặt chẽ với bài đếm chu kỳ trong Tiếng Anh lớp 6 (Conditions & Case Counting).',
   ],
   realWorld: [
    'Lịch hai tuyến xe buýt cùng cập bến, hai đèn tín hiệu giao thông cùng chuyển xanh, hay lịch trực nhật chung của hai bạn.',
    'Thiên văn học: tính chu kỳ các hành tinh hoặc sao chổi quay về cùng vị trí thẳng hàng.',
   ],
  },
  lessons: [
   {
    title: 'Cùng xuất phát ở 0 → Dùng BCNN & Đếm số lần trùng',
    body:
     'Khi hai chu kỳ a và b cùng bắt đầu tại mốc 0:\n' +
     '• Lần trùng dương ĐẦU TIÊN = BCNN(a, b).\n' +
     '• Trong khoảng T phút tiếp theo (tính từ sau mốc 0 đến mốc T): số lần trùng = phần nguyên của (T : BCNN(a, b)).\n' +
     'Ghi nhớ: Chú ý đề hỏi “kể cả mốc 0” hay “trong T phút TIẾP THEO” (không tính mốc 0)!',
    example:
     'Ví dụ: Hai đèn nháy lúc 0 giây rồi nháy lặp mỗi 6 giây và 10 giây. Trong 90 giây tiếp theo (kể cả giây 90) chúng cùng nháy mấy lần?\n' +
     '• BCNN(6, 10) = 30 giây.\n' +
     '• Các mốc cùng nháy trong 90 giây tiếp theo: 30, 60, 90 → có 90 : 30 = 3 lần.',
    trap:
     'Sai: Quên đọc chữ “trong 60 phút tiếp theo” mà cộng luôn cả mốc 0 (thành 4 lần thay vì 3), hoặc lấy 6 × 10 = 60 thay vì BCNN = 30!\n' +
     'Đúng: Luôn tìm BCNN (bội chung NHỎ NHẤT), không lấy tích hai số khi chúng còn ước chung.',
   },
   {
    title: 'Xuất phát lệch pha & Bắt đầu từ ô số 1 (không phải số 0!)',
    body:
     'Hai biến thể cực hay gặp ở lớp 6:\n' +
     '• Biến thể 1 (Lệch pha): Ví dụ A từ phút 1 mỗi 4 phút; B từ phút 3 mỗi 6 phút. Mẹo nhanh: viết dãy có BƯỚC LỚN HƠN (B: 3, 9, 15...) rồi kiểm tra xem số nào chia 4 dư 1 → thấy ngay số 9!\n' +
     '• Biến thể 2 (Đánh số vị trí từ Ô 1): Nếu Ô 1 có cặp ban đầu và chu kỳ chung là 15 bước, thì ô kế tiếp mang cặp ấy là Ô 1 + 15 = Ô 16 (KHÔNG phải ô 15!).',
    example:
     'Ví dụ: Con dấu lặp màu theo vòng 2 ô và hình theo vòng 3 ô. Ô 1 là (Đỏ, Sao).\n' +
     '• Chu kỳ chung = BCNN(2, 3) = 6 bước.\n' +
     '• Kiểm tra tay: Ô 1 (Đỏ,Sao), Ô 2 (Xanh,Tròn), Ô 3 (Đỏ,Tam giác), Ô 4 (Xanh,Sao), Ô 5 (Đỏ,Tròn), Ô 6 (Xanh,Tam giác), Ô 7 (Đỏ,Sao)!\n' +
     '• Ô lặp lại là 1 + 6 = Ô 7.',
    trap:
     'Sai: Nghĩ chu kỳ 15 nên ô lặp lại là ô 15 (nhầm mốc bắt đầu 1 với mốc 0!).\n' +
     'Đúng: Luôn kiểm tra nhanh với vòng nhỏ (2 và 3 → 1 + 6 = 7) để không bao giờ lệch 1!',
   },
   {
    title: 'Tự kiểm tra kết quả bằng phép chia có dư',
    body:
     'Sau khi tìm ra mốc gặp nhau t, thử trừ mốc đầu của cả A lẫn B xem hiệu có chia hết cho bước nhảy từng bên không.\n' +
     'Ví dụ t = 14: (14 − 2) = 12 chia hết cho 6 ✓; (14 − 5) = 9 chia hết cho 9 ✓ → chắc chắn 100%!',
    example:
     'Kiểm tra xem có mốc nào NHỎ HƠN 14 thỏa mãn không: dãy B trước 14 chỉ có 5, mà (5 − 2) = 3 không chia hết 6 ⇒ 14 là lần đầu tiên!',
    trap:
     'Sai: Tìm thấy một lần trùng (vd 32) nhưng không kiểm xem trước đó đã gặp nhau chưa.\n' +
     'Đúng: Nếu t > BCNN, thử trừ đi BCNN xem còn hợp lệ không!',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Ở nhà em, nếu mẹ tưới lan mỗi 3 ngày và tưới sen đá mỗi 5 ngày, hôm nay tưới cả hai thì sau ít nhất mấy ngày lại tưới cùng lúc?'},
   {place: 'home', q: 'Ngắm dây đèn nháy trang trí: dải vàng nháy 2 giây/lần, dải trắng nháy 3 giây/lần — trong 1 phút chúng cùng sáng mấy lần?'},
   {place: 'road', q: 'Tại bến xe buýt gần nhà, tuyến A cứ 10 phút có 1 chuyến, tuyến B cứ 15 phút có 1 chuyến — sau mấy phút hai xe lại cùng cập bến?'},
   {place: 'road', q: 'Quan sát 2 đèn đỏ ở ngã tư liên tiếp có chu kỳ 40 giây và 60 giây — sau bao lâu hai đèn cùng chuyển xanh đồng thời?'},
   {place: 'school', q: 'Em trực nhật mỗi 4 ngày học, bạn thân ở tổ khác trực mỗi 6 ngày học — sau bao nhiêu ngày học hai đứa lại trực cùng ngày?'},
   {place: 'school', q: 'Hai câu lạc bộ ở trường sinh hoạt cách 2 tuần và 3 tuần: nếu tuần 1 trùng buổi thì tuần mấy lại trùng nhau?'},
  ],
 },

 'LOG-6-1': {
  coreIdea:
   'Trong Toán học và khoa học, muốn CHỨNG MINH câu “Mọi trường hợp đều đúng” phải giải thích cho vô số trường hợp — nhưng muốn BÁC BỎ nó (chứng minh nó SAI), em chỉ cần tìm ĐÚNG MỘT “phản ví dụ” thỏa điều kiện đầu nhưng làm sai kết luận! Đây là bước khởi đầu của tư duy phản biện sắc bén.',
  svg: wrapSvg('Sức mạnh của 1 phản ví dụ: Bác bỏ khẳng định “Mọi ... đều ...”',
   '<rect x="28" y="64" width="744" height="152" rx="14" fill="#fff6eb" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#9a4215">Khẳng định sai: “MỌI số nguyên tố đều là số lẻ”</text>' +
   '<rect x="46" y="108" width="368" height="90" rx="10" fill="#ffffff" stroke="#d49c4b" stroke-width="1.5"/>' +
   '<text x="62" y="134" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">Thử 3, 5, 7, 11, 13, 17, 19... → đều lẻ!</text>' +
   '<text x="62" y="159" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#9a4215">Nhưng 1 000 ví dụ đúng vẫn KHÔNG</text>' +
   '<text x="62" y="180" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#9a4215">chứng minh được khẳng định “Mọi”!</text>' +
   '<rect x="430" y="108" width="322" height="90" rx="10" fill="#c85a32"/>' +
   '<text x="448" y="135" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#ffffff">⚡ Phản ví dụ duy nhất: số 2!</text>' +
   '<text x="448" y="160" font-family="Arial,sans-serif" font-size="13.5" fill="#fff3e6">2 là số nguyên tố (đúng điều kiện),</text>' +
   '<text x="448" y="182" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">nhưng 2 là số CHẴN → BÁC BỎ!</text>' +
   '<rect x="28" y="228" width="744" height="156" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="256" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Hộp “5 ứng viên phản ví dụ vàng” luôn thử đầu tiên ở lớp 6:</text>' +
   '<rect x="48" y="274" width="128" height="86" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>' +
   '<text x="98" y="308" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#c85a32">0</text>' +
   '<text x="60" y="336" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">0² = 0, không</text>' +
   '<text x="60" y="352" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">dương/âm</text>' +
   '<rect x="190" y="274" width="128" height="86" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>' +
   '<text x="242" y="308" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#c85a32">1</text>' +
   '<text x="200" y="336" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">1² = 1, không là</text>' +
   '<text x="200" y="352" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">số nguyên tố!</text>' +
   '<rect x="332" y="274" width="128" height="86" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>' +
   '<text x="384" y="308" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#c85a32">2</text>' +
   '<text x="342" y="336" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">Số nguyên tố</text>' +
   '<text x="342" y="352" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">chẵn duy nhất!</text>' +
   '<rect x="474" y="274" width="132" height="86" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>' +
   '<text x="512" y="308" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#c85a32">Số âm</text>' +
   '<text x="486" y="336" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">−3 &lt; −1 dù 3&gt;1</text>' +
   '<text x="486" y="352" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">(−2)² = +4</text>' +
   '<rect x="620" y="274" width="132" height="86" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>' +
   '<text x="646" y="308" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">Hình biên</text>' +
   '<text x="632" y="336" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">Cùng chu vi,</text>' +
   '<text x="632" y="352" font-family="Arial,sans-serif" font-size="12.5" fill="#2f664b">khác diện tích</text>'
  ),
  imageWhy:
   'Nửa trên cho thấy dù có hàng nghìn số nguyên tố lẻ, chỉ cần số 2 xuất hiện là câu “Mọi số nguyên tố đều lẻ” lập tức sụp đổ. Nửa dưới là 5 “ứng viên phản ví dụ vàng” (0, 1, 2, số âm, hình biên) — 90% các mệnh đề bẫy ở lớp 6 đều sập ngay khi em thử 5 ứng viên này!',
  applications: {
   math: [
    'Phân biệt sắc nét điều kiện đúng/sai trong Tập hợp, Số nguyên tố, Số nguyên và Hình học lớp 6–9.',
    'Tránh bẫy suy luận logic “Mọi” / “Không có” trong cả Toán lẫn Tiếng Anh (Quantifiers).',
   ],
   realWorld: [
    'Rèn tư duy phản biện: không vội tin các phát biểu tuyệt đối kiểu “100% lúc nào cũng...”, biết tìm ngoại lệ hợp lệ.',
    'Kiểm thử phần mềm (QA): lập trình viên luôn thử các “giá trị biên” như 0, 1, số âm để tìm lỗi chương trình!',
   ],
  },
  lessons: [
   {
    title: 'Điều kiện để một ví dụ được gọi là PHẢN VÍ DỤ hợp lệ',
    body:
     'Một phản ví dụ hợp lệ phải thỏa ĐỦ 2 vế:\n' +
     '• Vế 1: ĐÚNG với giả thiết (điều kiện mở đầu của câu).\n' +
     '• Vế 2: SAI với kết luận của câu.\n' +
     'Ghi nhớ: Chỉ cần TÌM ĐƯỢC 1 phản ví dụ là đủ bác bỏ câu “Mọi...”. Ngược lại, tìm 10 ví dụ đúng KHÔNG bao giờ chứng minh được câu “Mọi...”.',
    example:
     'Ví dụ: Bác bỏ câu “Mọi số chia hết cho 3 đều chia hết cho 9”.\n' +
     '• Chọn số 6: thỏa giả thiết (6 chia hết cho 3 ✓), nhưng sai kết luận (6 không chia hết cho 9 ✗) ⇒ 6 là phản ví dụ hợp lệ!\n' +
     '• Chọn số 4 thì KHÔNG hợp lệ vì 4 không chia hết cho 3 ngay từ đầu.',
    trap:
     'Sai: Chọn số không thỏa giả thiết ban đầu làm phản ví dụ.\n' +
     'Đúng: Luôn kiểm tra lại: ứng viên của em có đúng giả thiết đầu đề nêu không?',
   },
   {
    title: 'Bộ 5 “ứng viên phản ví dụ” chuyên phá bẫy Toán 6',
    body:
     'Khi gặp khẳng định “Mọi số đều...”, hãy thử ngay 5 mốc đặc biệt sau:\n' +
     '1. Số 0: 0² = 0 (không lớn hơn 0!), 0 × a = 0.\n' +
     '2. Số 1: 1² = 1, và 1 KHÔNG phải số nguyên tố (chỉ có đúng 1 ước).\n' +
     '3. Số 2: số nguyên tố chẵn duy nhất! (Tổng hai số nguyên tố 2 + 3 = 5 là số LẺ!).\n' +
     '4. Số âm: −5 < −2, nhưng (−5)² = 25 > (−2)² = 4.\n' +
     '5. Hình cùng chu vi: hình chữ nhật 1×5 (S = 5), 2×4 (S = 8), 3×3 (S = 9) cùng chu vi 12 nhưng diện tích khác hẳn nhau!',
    example:
     'Ví dụ: An nói “Với mọi số nguyên x, ta luôn có x² > x”. Có mấy số nguyên làm An sai?\n' +
     '• Thử x âm (vd −2): (−2)² = 4 > −2 (đúng).\n' +
     '• Thử x = 0: 0² = 0 (KHÔNG > 0 → sai!).\n' +
     '• Thử x = 1: 1² = 1 (KHÔNG > 1 → sai!).\n' +
     '• Thử x ≥ 2 (vd 2, 3...): 2² = 4 > 2 (đúng).\n' +
     '• Vậy có đúng 2 số nguyên (0 và 1) bác bỏ lời An!',
    trap:
     'Sai: Quên thử số 0 hoặc số 1 vì chỉ thử các số quen thuộc như 2, 3, 4.\n' +
     'Đúng: Luôn rà đủ 0, 1, 2 và số âm trước tiên!',
   },
   {
    title: 'Cẩn thận khi phủ định câu “Mọi...”',
    body:
     '• Phủ định của “Mọi A đều có tính chất P” là “Có ÍT NHẤT MỘT A không có tính chất P” (KHÔNG phải “Mọi A đều không P”!).\n' +
     'Ví dụ: Để bác bỏ “Mọi bạn lớp 6A đều cận thị”, chỉ cần tìm thấy 1 bạn không cận thị — không cần cả lớp đều không cận!',
    example:
     'Câu “Tổng hai số nguyên tố luôn chẵn” bị bác bởi cặp (2, 3) có tổng 5 (lẻ), dù (3, 5) có tổng 8 chẵn.',
    trap:
     'Sai: Nghĩ rằng nếu tồn tại cặp (3, 5) tổng chẵn thì câu “luôn chẵn” vẫn đúng một phần.\n' +
     'Đúng: Trong Toán học, hễ có từ “mọi / luôn luôn” mà sai ở 1 chỗ là cả khẳng định đó SAI.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Nếu em trai nói “Mọi con chim đều biết bay”, em đưa ra ngay phản ví dụ nào ngoài tự nhiên (vd chim cánh cụt, đà điểu)?'},
   {place: 'home', q: 'Thử kiểm tra câu “Mọi đồ vật hình vuông trong nhà đều bằng nhựa” — tìm 1 đồ vật vuông bằng gỗ/gốm/vải để bác bỏ!'},
   {place: 'road', q: 'Nếu ai đó nói “Mọi phương tiện có 2 bánh đều có động cơ”, chiếc xe nào trên đường đi học là phản ví dụ ngay lập tức?'},
   {place: 'road', q: 'Nếu ai đó nói “Mọi biển báo giao thông đều có hình tròn”, em thấy biển báo hình gì trên đường để bác bỏ?'},
   {place: 'school', q: 'Thử đố bạn cùng bàn câu “Mọi số lẻ lớn hơn 0 đều là số nguyên tố” — bạn có tìm ra số 1 hoặc số 9 trong 3 giây không?'},
   {place: 'school', q: 'Nếu bạn nói “Hai hình chữ nhật cùng chu vi thì diện tích bằng nhau”, em vẽ ngay 2 hình chữ nhật nào trên giấy ô li để phản biện?'},
  ],
 },
};
