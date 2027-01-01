// Rich self-study guides, custom visual SVGs, worked examples, traps, and daily-life prompts
// for all 25 remaining Reasoning Skills across Grades 1–4 and Grades 7–12
// (LOG-1-0..LOG-4-6 and LOG-7-0..LOG-12-1).

const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const wrapSvg = (title, body) => {
 const safeTitle = escXml(title);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 410" role="img" aria-label="${safeTitle}"><rect width="800" height="410" rx="18" fill="#fbfcf6" stroke="#d5e2cc" stroke-width="2"/><text x="28" y="40" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">${safeTitle}</text>${body}</svg>`;
};

export const REASONING_RICH_OTHER = {
 'LOG-1-0': {
  opening: 'Em xếp một hạt đỏ, một hạt xanh, rồi lại một hạt đỏ, một hạt xanh. Nếu cứ xếp như thế, hạt tiếp theo màu gì?',
  coreIdea: 'Tìm một nhóm hình lặp lại. Đọc trọn nhóm, rồi đọc lại từ đầu nhóm ấy.',
  svg: wrapSvg('Đóng khung nhóm lặp ngắn nhất rồi đọc thêm vòng mới',
   '<rect x="30" y="64" width="740" height="142" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="50" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: Nhóm lặp 2 hình — Đỏ (tròn), Xanh (tam giác)</text>' +
   '<rect x="52" y="108" width="136" height="76" rx="10" fill="#ffffff" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="6 4"/>' +
   '<text x="82" y="126" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#c85a32">Nhóm 1</text>' +
   '<circle cx="92" cy="156" r="19" fill="#d9534f"/>' +
   '<polygon points="154,137 134,175 174,175" fill="#2f855a"/>' +
   '<rect x="206" y="108" width="136" height="76" rx="10" fill="#ffffff" stroke="#477659" stroke-width="2"/>' +
   '<text x="236" y="126" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#2f664b">Nhóm 2</text>' +
   '<circle cx="246" cy="156" r="19" fill="#d9534f"/>' +
   '<polygon points="308,137 288,175 328,175" fill="#2f855a"/>' +
   '<rect x="360" y="108" width="136" height="76" rx="10" fill="#fff6e9" stroke="#d49c4b" stroke-width="2"/>' +
   '<text x="380" y="126" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#8a3f15">Bắt đầu nhóm 3</text>' +
   '<circle cx="400" cy="156" r="19" fill="#d9534f"/>' +
   '<text x="454" y="164" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#8a3f15">?</text>' +
   '<rect x="518" y="114" width="232" height="66" rx="10" fill="#244d3e"/>' +
   '<text x="536" y="142" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#d9ecc4">Hình thứ 5 = Hình đầu nhóm</text>' +
   '<text x="536" y="167" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">→ Hình tròn đỏ (0 góc) ✓</text>' +
   '<rect x="30" y="222" width="740" height="160" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="250" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Xâu hạt Đỏ – Đỏ – Xanh (đếm hạt đỏ trong 8 hạt đầu)</text>' +
   '<rect x="52" y="268" width="184" height="58" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<circle cx="88" cy="297" r="15" fill="#d9534f"/><circle cx="144" cy="297" r="15" fill="#d9534f"/><circle cx="200" cy="297" r="15" fill="#2f855a"/>' +
   '<rect x="252" y="268" width="184" height="58" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<circle cx="288" cy="297" r="15" fill="#d9534f"/><circle cx="344" cy="297" r="15" fill="#d9534f"/><circle cx="400" cy="297" r="15" fill="#2f855a"/>' +
   '<rect x="452" y="268" width="130" height="58" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<circle cx="490" cy="297" r="15" fill="#d9534f"/><circle cx="546" cy="297" r="15" fill="#d9534f"/>' +
   '<rect x="598" y="268" width="152" height="58" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="614" y="294" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7c4d14">2 + 2 + 2</text>' +
   '<text x="614" y="316" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#7c4d14">= 6 hạt đỏ!</text>' +
   '<text x="52" y="360" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Mẹo: Vạch gạch đứng ngăn từng nhóm giống hệt nhau rồi mới đếm.</text>'
  ),
  imageWhy: 'Chỉ vào hình tròn đỏ rồi đến tam giác xanh. Hai hình này lặp lại. Hết hai nhóm là hết bốn hình.',
  check: ['Đặt một hình tròn đỏ, rồi một hình tam giác xanh. Cứ lặp lại hai hình ấy theo đúng thứ tự. Hình thứ sáu là hình gì, màu gì?', 'Hình thứ năm là tròn đỏ. Hình tiếp theo trong cùng nhóm là tam giác xanh.'],
  applications: {
   math: [
    'Nhận diện quy luật màu sắc, hình dạng, nhịp số ở Toán lớp 1–2.',
    'Bước đệm cho bài toán chu kỳ (tìm hình thứ 20, thứ 100) ở các kỳ thi Kangaroo và lớp 4–5.',
   ],
   realWorld: [
    'Đọc nhịp phách khi hát, vỗ tay theo bài nhạc hoặc nhảy dây.',
    'Xếp đồ chơi, xâu vòng hạt, trang trí dây cờ hay dự đoán thứ trong tuần lặp lại sau mỗi 7 ngày.',
   ],
  },
  lessons: [
   {
    title: '3 bước tìm đúng “nhóm ngắn nhất”',
    body:
     'Đừng chỉ nhìn 1 hình cuối rồi đoán! Con hãy làm theo 3 bước nhẹ nhàng:\n' +
     '• Bước 1 (Chỉ tay đọc to): Đọc thành tiếng từ trái sang phải, ví dụ “Đỏ – đỏ – xanh | đỏ – đỏ – xanh”.\n' +
     '• Bước 2 (Vạch ranh giới): Thử vạch một nét sau ba hạt đầu. Đọc ba hạt sau xem có giống ba hạt đầu không.\n' +
     '• Bước 3 (Kiểm tra 2 vòng): Nếu chỉ lặp “đỏ, đỏ” thì hạt thứ ba cũng phải đỏ. Ở đây hạt thứ ba màu xanh. Em cần đọc đủ “đỏ, đỏ, xanh”.',
    example:
     'Dãy vỗ tay: “Vỗ – Vỗ – Giậm | Vỗ – Vỗ – Giậm”.\n' +
     '• Nhóm lặp có 3 nhịp: (Vỗ, Vỗ, Giậm).\n' +
     '• Trong 1 vòng có 2 lần vỗ tay → Sau 2 vòng Lan vỗ 2 + 2 = 4 lần.',
    trap:
     'Sai: Thấy “đỏ, đỏ, xanh, đỏ…” tưởng nhóm chỉ có 2 hạt “đỏ, đỏ”.\n' +
     'Đúng: Phải đọc hết tới khi lặp lại cả cụm “đỏ, đỏ, xanh” (3 hạt).',
   },
   {
    title: 'Hình nào đến tiếp? Có bao nhiêu hạt đỏ?',
    body:
     'Có hai kiểu câu hỏi rất quen thuộc ở lớp 1: hỏi hình đứng ngay tiếp theo, và hỏi có bao nhiêu hình màu đỏ trong một đoạn ngắn:',
    example:
     'Ví dụ 1: ● ▲ ● ▲ … Hình tiếp theo có mấy góc?\n' +
     '• Nhóm lặp là (●, ▲) gồm 2 hình.\n' +
     '• Đã có đủ 2 nhóm (4 hình) → Hình thứ 5 bắt đầu nhóm mới là ● (hình tròn).\n' +
     '• Hình tròn không có góc nào → Đáp án: 0 góc.\n\n' +
     'Ví dụ 2: Em xâu 2 hạt đỏ rồi 1 hạt xanh. Cứ xâu như thế cho đủ 8 hạt. Có mấy hạt đỏ?\n' +
     '• Nhóm 1 (hạt 1–3): Đỏ, Đỏ, Xanh (2 đỏ).\n' +
     '• Nhóm 2 (hạt 4–6): Đỏ, Đỏ, Xanh (2 đỏ).\n' +
     '• Phần dư (hạt 7–8): Đỏ, Đỏ (2 đỏ).\n' +
     '• Tổng số hạt đỏ = 2 + 2 + 2 = 6 hạt đỏ.',
    trap:
     'Sai: Ở Ví dụ 1, thấy câu hỏi “có mấy góc” vội trả lời 3 (vì nghĩ tới tam giác cuối cùng ▲).\n' +
     'Đúng: Tìm ĐÚNG hình tiếp theo (●) rồi mới trả lời đặc điểm của nó (0 góc).',
   },
   {
    title: 'Mẹo đọc bằng tay và kiểm tra không sót phần lẻ',
    body:
     'Khi tổng số hạt không chia tròn nhóm (như 8 hạt với nhóm 3), phần dư ở cuối dễ làm con đếm thiếu hoặc thừa 1 hạt.\n' +
     '• Hãy đánh số nhỏ 1, 2, 3… dưới từng hình hoặc xòe từng ngón tay theo nhóm.\n' +
     '• Đếm xong tổng số hạt từng màu, cộng lại xem có đúng bằng tổng số hạt đề cho không (ví dụ 6 đỏ + 2 xanh = 8 hạt. Nhớ kiểm cả màu của từng hạt).',
    example:
     'Đọc từng hạt trên dây. Đỏ, đỏ, xanh. Đỏ, đỏ, xanh. Đỏ, đỏ. Hai nhóm đủ có 4 đỏ và 2 xanh. Thêm 2 hạt đỏ cuối được 6 đỏ và 2 xanh, vừa đủ 8 hạt.',
    trap:
     'Sai: Đếm nhầm phần dư 2 hạt cuối là “Đỏ – Xanh” thay vì đọc lại từ đầu nhóm là “Đỏ – Đỏ”.\n' +
     'Đúng: Mỗi nhóm mới luôn bắt đầu từ hạt ĐẦU TIÊN của nhóm gốc.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Nhìn gạch lát nền hoặc khăn trải bàn kẻ sọc trong nhà: màu sắc đang lặp lại theo nhóm mấy ô?'},
   {place: 'home', q: 'Nếu con xếp thìa – dĩa – thìa – dĩa cho bàn ăn 6 chiếc, chiếc thứ 5 là thìa hay dĩa?'},
   {place: 'road', q: 'Nhìn vạch sơn đen – trắng trên lề đường hoặc cột mốc ven đường: hai màu xen kẽ theo nhóm mấy vạch?'},
   {place: 'road', q: 'Đèn giao thông chuyển Xanh – Vàng – Đỏ rồi lại Xanh: sau đèn Đỏ luôn là đèn màu gì?'},
   {place: 'school', q: 'Trong giờ thể dục, thầy hô “1 – 2 – 1 – 2”: tiếng hô thứ 7 là số mấy?'},
   {place: 'school', q: 'Dây cờ trang trí lớp học treo lặp Vàng – Đỏ – Xanh: trong 7 lá cờ đầu có mấy lá màu Vàng?'},
  ],
 },

 'LOG-1-1': {
  opening: 'Em có 7 hạt. Em nhìn thấy 5 hạt trên bàn. Các hạt còn lại ở trong tay bạn. Bạn đang giữ mấy hạt?',
  coreIdea: 'Em biết có tất cả bao nhiêu viên bi. Đếm thêm từ số viên nhìn thấy để tìm số viên bị che.',
  svg: wrapSvg('Biết Tổng và Phần nhìn thấy → Suy ra Phần bị che',
   '<rect x="30" y="64" width="740" height="156" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="50" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: Tất cả có 7 viên bi — nhìn thấy 5 viên bên ngoài</text>' +
   '<rect x="52" y="110" width="290" height="86" rx="12" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>' +
   '<text x="70" y="132" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">Nhìn thấy: 5 viên</text>' +
   '<circle cx="88" cy="166" r="16" fill="#3a86ff"/><circle cx="134" cy="166" r="16" fill="#3a86ff"/><circle cx="180" cy="166" r="16" fill="#3a86ff"/><circle cx="226" cy="166" r="16" fill="#3a86ff"/><circle cx="272" cy="166" r="16" fill="#3a86ff"/>' +
   '<text x="358" y="162" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#1d4436">+</text>' +
   '<rect x="386" y="110" width="168" height="86" rx="12" fill="#fff3e6" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="6 4"/>' +
   '<text x="404" y="132" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#8a3f15">Bị che trong cốc</text>' +
   '<circle cx="444" cy="166" r="16" fill="#f7efdd" stroke="#c85a32" stroke-width="2"/><text x="438" y="172" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">6</text>' +
   '<circle cx="496" cy="166" r="16" fill="#f7efdd" stroke="#c85a32" stroke-width="2"/><text x="490" y="172" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">7</text>' +
   '<rect x="574" y="118" width="176" height="70" rx="10" fill="#244d3e"/>' +
   '<text x="594" y="146" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Đếm tiếp 6, 7</text>' +
   '<text x="594" y="172" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#ffffff">7 − 5 = 2 viên ✓</text>' +
   '<rect x="30" y="236" width="740" height="146" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="264" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Tủ 10 ngăn — thấy 3 ô tô và 2 quả bóng, còn lại đóng cửa</text>' +
   '<rect x="52" y="282" width="235" height="58" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="68" y="306" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Gộp phần nhìn thấy</text>' +
   '<text x="68" y="328" font-family="Arial,sans-serif" font-size="14" fill="#2c537d">3 ô tô + 2 bóng = 5 món</text>' +
   '<text x="302" y="318" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">→</text>' +
   '<rect x="330" y="282" width="215" height="58" rx="10" fill="#fff6e9" stroke="#d49c4b" stroke-width="1.5"/>' +
   '<text x="348" y="306" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7c4d14">Lấy Tổng − Phần thấy</text>' +
   '<text x="348" y="328" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#7c4d14">10 − 5 = 5 món bị che</text>' +
   '<rect x="562" y="282" width="188" height="58" rx="10" fill="#e2efd4" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="578" y="306" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Kiểm tra gộp lại:</text>' +
   '<text x="578" y="328" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">3 + 2 + 5 = 10 ✓</text>' +
   '<text x="52" y="368" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#9a4a12">⚠ Luôn cộng gộp hết các món nhìn thấy trước khi trừ khỏi Tổng!</text>'
  ),
  imageWhy: 'Có 7 viên bi. Em thấy 5 viên. Giơ thêm một ngón khi nói “sáu”, thêm một ngón khi nói “bảy”. Hai ngón chỉ 2 viên trong cốc.',
  check: ['Nếu em thấy 6 trong 7 viên thì còn mấy viên bị che?', 'Đếm thêm một tiếng “bảy” là đủ. Có 1 viên bị che.'],
  applications: {
   math: [
    'Giải nhanh các phép tính điền số còn thiếu dạng 5 + ? = 7 hoặc ? + 4 = 9.',
    'Em có 7 viên sỏi. Em cầm 3 viên bên tay trái và 4 viên bên tay phải. Xòe cả hai bàn tay, em vẫn có đủ 7 viên.',
   ],
   realWorld: [
    'Kiểm đếm đồ dùng học tập: biết hộp có 12 bút màu, thấy 9 bút trên bàn → còn 3 bút chưa cất.',
    'Điểm danh nhóm chơi hoặc kiểm tra số bát đũa còn thiếu trên mâm cơm.',
   ],
  },
  lessons: [
   {
    title: 'Sơ đồ Tách – Gộp: Tổng = Nhìn thấy + Bị che',
    body:
     'Có hai phần, phần em nhìn thấy và phần bị che. Gộp cả hai phần, em được tổng số đồ vật.\n' +
     '• Cách 1 (Đếm tiếp bằng ngón tay): Nắm tay đọc số nhìn thấy, rồi giơ từng ngón đếm tiếp cho tới khi chạm Tổng số.\n' +
     '• Cách 2 (Làm phép trừ): Phần bị che = Tổng − Phần nhìn thấy.\n' +
     '• Bước cuối (Bắt buộc): Cộng ngược lại (Thấy + Bị che) xem có khớp Tổng không.',
    example:
     'Hai tay có tất cả 9 viên sỏi. Tay trái mở ra thấy 4 viên. Tay phải giấu mấy viên?\n' +
     '• Đếm tiếp từ 4 đến 9: 5, 6, 7, 8, 9 → Giơ đúng 5 ngón tay.\n' +
     '• Phép tính: 9 − 4 = 5 viên. Kiểm tra: 4 + 5 = 9 (đúng!).',
    trap:
     'Sai: Thấy số 9 và số 4 liền cộng 9 + 4 = 13 viên.\n' +
     'Đúng: Phần bị che luôn NHỎ HƠN tổng số, nên phải trừ hoặc đếm tiếp tới 9.',
   },
   {
    title: 'Ví dụ mẫu khi có nhiều nhóm nhìn thấy khác nhau',
    body:
     'Đôi khi phần nhìn thấy gồm 2 loại đồ vật khác nhau (ví dụ vừa có ô tô, vừa có quả bóng). Khi đó con làm thêm 1 bước gộp nhỏ:',
    example:
     'Ví dụ: Tủ có 10 ngăn, mỗi ngăn 1 món đồ. Con thấy 3 ô tô và 2 quả bóng, các ngăn khác đóng kín. Mấy món bị che?\n' +
     '• Bước 1 (Gộp phần nhìn thấy): 3 + 2 = 5 món đã thấy.\n' +
     '• Bước 2 (Tìm phần đóng kín): 10 − 5 = 5 món bị che.\n' +
     '• Bước 3 (Kiểm tra): 3 + 2 + 5 = 10 ngăn (khớp hoàn toàn!).',
    trap:
     'Sai: Chỉ lấy 10 − 3 = 7 mà quên trừ thêm 2 quả bóng.\n' +
     'Đúng: Phải gom TẤT CẢ những món đã thấy (3 + 2 = 5) rồi mới lấy 10 trừ đi.',
   },
   {
    title: 'Bẫy đọc đề nhanh & Trò chơi luyện tập với bàn tay',
    body:
     'Trẻ lớp 1 rất hay nhầm giữa “tổng số lúc đầu” và “số vừa đếm được”.\n' +
     '• Mẹo gạch chân: Đọc câu hỏi xem đề cho TẤT CẢ (tổng) là số nào trước tiên.\n' +
     '• Luyện nhanh tại nhà: Bố mẹ nắm 8 hạt đậu chia vào 2 tay, mở 1 tay cho con nhìn và đố tay kia có mấy hạt — chỉ 2 phút mỗi ngày con sẽ cực nhạy tách–gộp trong phạm vi 10 và 20.',
    example:
     'Có 5 quả cam, thấy 3 quả ngoài giỏ → Trong giỏ còn 5 − 3 = 2 quả. (Không phải 5 + 3 = 8 quả!).',
    trap:
     'Sai: Khi đếm tiếp từ 5 đến 7 lại đếm luôn cả số 5 (“5, 6, 7” → thành 3 viên!).\n' +
     'Đúng: Số 5 là đã thấy rồi, chỉ giơ ngón tay khi đọc bắt đầu từ số kế tiếp: “6, 7” → 2 viên.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Khay trứng đầy có 10 quả, con thấy 6 ô đang trống — vậy còn mấy quả trứng trong khay?'},
   {place: 'home', q: 'Hộp bút chì màu có 12 cây, trên bàn đang để 8 cây. Còn mấy cây đang nằm trong hộp?'},
   {place: 'road', q: 'Bãi gửi xe trước nhà có 8 ô vẽ sẵn, con thấy 5 chiếc ô tô đang đỗ. Còn mấy ô trống?'},
   {place: 'road', q: 'Một chùm 7 quả bóng bay bị cây che mất phần trên, con chỉ thấy 4 quả phía dưới. Mấy quả bị tán cây che?'},
   {place: 'school', q: 'Tổ con có 9 bạn, hôm nay có 7 bạn đã ngồi vào bàn. Mấy bạn chưa tới lớp?'},
   {place: 'school', q: 'Trên giá sách góc lớp có 10 quyển truyện, 4 bạn vừa mượn mỗi bạn 1 quyển. Trên giá còn mấy quyển?'},
  ],
 },

 'LOG-2-0': {
  opening: 'Mai cho em 3 nhãn dán rồi còn 8 chiếc. Để biết lúc đầu Mai có mấy chiếc, em thử trả lại 3 chiếc cho Mai.',
  coreIdea: 'Muốn tìm số ban đầu, em làm ngược việc cuối cùng trước. Đã thêm thì bớt đi. Đã bớt thì thêm lại.',
  svg: wrapSvg('Tua ngược băng phim từ cuối về đầu: + đổi −, − đổi +',
   '<rect x="30" y="64" width="740" height="148" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="50" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: Bớt 5 rồi thêm 2 thì được 12. Ban đầu có bao nhiêu?</text>' +
   '<rect x="52" y="114" width="118" height="48" rx="10" fill="#244d3e"/>' +
   '<text x="86" y="144" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">? = 15</text>' +
   '<text x="184" y="132" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">── bớt 5 ──→</text>' +
   '<rect x="292" y="114" width="118" height="48" rx="10" fill="#ffffff" stroke="#477659" stroke-width="2"/>' +
   '<text x="338" y="144" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">10</text>' +
   '<text x="424" y="132" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">── thêm 2 ──→</text>' +
   '<rect x="542" y="114" width="118" height="48" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="588" y="144" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#7c4d14">12</text>' +
   '<text x="180" y="186" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">←── cộng 5 (10+5) ──</text>' +
   '<text x="418" y="186" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">←── trừ 2 (12−2) ──</text>' +
   '<rect x="30" y="228" width="740" height="154" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="256" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Cộng 6 rồi bớt một chục (10) được 18</text>' +
   '<rect x="52" y="276" width="210" height="62" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="68" y="302" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Bước 1: Đảo “bớt 10”</text>' +
   '<text x="68" y="325" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">18 + 10 = 28</text>' +
   '<text x="274" y="314" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">→</text>' +
   '<rect x="300" y="276" width="210" height="62" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="316" y="302" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Bước 2: Đảo “cộng 6”</text>' +
   '<text x="316" y="325" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">28 − 6 = 22</text>' +
   '<rect x="530" y="276" width="220" height="62" rx="10" fill="#e2efd4" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="546" y="302" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Thử chạy xuôi lại:</text>' +
   '<text x="546" y="325" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">22 + 6 − 10 = 18 ✓</text>' +
   '<text x="52" y="366" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#9a4a12">⚠ Nhớ đảo CẢ THỨ TỰ (làm việc cuối trước) LẪN PHÉP TÍNH (+ thành −, − thành +)!</text>'
  ),
  imageWhy: 'Bắt đầu ở 12, đi theo mũi tên ngược. Bớt 2 còn 10. Thêm lại 5 được 15. Đi xuôi từ 15 để kiểm tra.',
  check: ['Lan cho đi 5 viên bi rồi nhận thêm 2 viên. Lúc này Lan có 12 viên. Muốn tìm số bi lúc đầu, vì sao em bớt 2 viên trước?', 'Lần cuối bạn đã thêm 2 để được 12. Bớt 2 đưa em về đúng lúc trước khi thêm.'],
  applications: {
   math: [
    'Giải nhanh các bài toán tìm x (số hạng chưa biết, số bị trừ chưa biết) ở Toán lớp 2–3.',
    'Khởi đầu cho phương pháp tính ngược từ cuối (Working Backwards) rất hay gặp trong thi Kangaroo, TIMO và thi vào lớp 6.',
   ],
   realWorld: [
    'Tính xem trong ví ban đầu có bao nhiêu tiền sau khi mua đồ và được trả lại tiền thừa.',
    'Tìm đường quay về điểm xuất phát hoặc tính giờ phải dậy để kịp đi học đúng giờ.',
   ],
  },
  lessons: [
   {
    title: 'Quy tắc chiếc gương: Đi ngược chiều phải đổi ngược dấu',
    body:
     'Hãy tưởng tượng con bỏ 3 cái kẹo ra ngoài rồi thấy trong hộp còn 8 cái. Muốn biết lúc đầu có bao nhiêu, con bỏ ngược 3 cái kẹo vào lại hộp → 8 + 3 = 11.\n' +
     '• Bước 1: Vẽ các ô tròn nối bằng mũi tên theo đúng lời đề kể.\n' +
     '• Bước 2: Đứng ở ô CUỐI CÙNG, vẽ mũi tên ngược màu cam và đổi: “thêm / nhận / cộng” → TRỪ; “bớt / cho / tiêu” → CỘNG.\n' +
     '• Bước 3: Thử đi xuôi từ kết quả vừa tìm xem có về đúng số cuối của đề không.',
    example:
     'Nhận thêm 4 nhãn dán thì có 10 nhãn. Trước đó có mấy nhãn?\n' +
     '• Xuôi: ? ──(+4)──→ 10.\n' +
     '• Ngược: 10 ──(−4)──→ 6.\n' +
     '• Thử xuôi: 6 + 4 = 10 (đúng!).',
    trap:
     'Sai: Nghe thấy chữ “nhận thêm 4” liền tính 10 + 4 = 14.\n' +
     'Đúng: 10 là số SAU KHI nhận thêm, nên trước đó phải ít hơn: 10 − 4 = 6.',
   },
   {
    title: 'Ví dụ mẫu 2 hành động liên tiếp (nhớ làm việc cuối trước!)',
    body:
     'Khi có 2 hành động nối tiếp nhau, việc nào xảy ra SAU CÙNG phải được gỡ ra ĐẦU TIÊN (giống như cởi giày trước rồi mới cởi tất):',
    example:
     'Ví dụ: Từ một số, An cộng 6 rồi bớt một chục thì được 18. Tìm số ban đầu.\n' +
     '• Lưu ý đổi từ ngữ: “một chục” = 10.\n' +
     '• Sơ đồ xuôi: ? ──(+6)──→ [trung gian] ──(−10)──→ 18.\n' +
     '• Gỡ việc cuối (−10 thành +10): 18 + 10 = 28.\n' +
     '• Gỡ việc đầu (+6 thành −6): 28 − 6 = 22.\n' +
     '• Kiểm tra xuôi: 22 + 6 = 28; 28 − 10 = 18 ✓.',
    trap:
     'Sai: Đổi “bớt một chục” nhầm thành bớt 1 thay vì bớt 10.\n' +
     'Đúng: Luôn đổi “1 chục = 10”, “1 tá = 12” thành số rõ ràng trước khi tính.',
   },
   {
    title: 'Thử lại theo thứ tự câu chuyện',
    body:
     'Nhiều bạn cứ thấy chữ “cho đi” là trừ, “thêm” là cộng mà quên mất đề đang hỏi số LÚC ĐẦU.\n' +
     '• Câu thần chú: “Hỏi LÚC SAU thì làm XUÔI; hỏi LÚC ĐẦU thì đi NGƯỢC”.\n' +
     '• Lấy số em tìm được và làm lại từ đầu câu chuyện. So kết quả với số cuối trong đề.',
    example:
     'Cho đi 3 viên bi rồi còn 8 viên. Nếu nhầm ra 5: thử 5 − 3 = 2 (khác 8 → sai ngay!). Nếu ra 11: thử 11 − 3 = 8 (khớp → đúng!).',
    trap:
     'Sai: Giữ nguyên thứ tự làm từ trái sang phải khi đang tính ngược.\n' +
     'Đúng: Mũi tên ngược đi từ PHẢI sang TRÁI.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Con vừa cất 4 quyển truyện lên giá thì thấy trên giá có 15 quyển. Trước khi con cất, trên giá có mấy quyển?'},
   {place: 'home', q: 'Mẹ lấy 6 quả trứng để làm bánh thì trong khay còn 4 quả. Ban đầu khay có mấy quả trứng?'},
   {place: 'road', q: 'Xe buýt dừng ở trạm: có 3 người xuống và 5 người lên, lúc này trên xe có 20 người. Trước khi dừng trạm, xe có mấy người?'},
   {place: 'road', q: 'Muốn đến trường lúc 7 giờ 30 phút và đi đường mất 15 phút thì con cần ra khỏi nhà chậm nhất lúc mấy giờ?'},
   {place: 'school', q: 'An cho bạn mượn 2 chiếc bút chì rồi mua thêm 3 chiếc mới, giờ An có 7 chiếc. Lúc đầu An có mấy chiếc?'},
   {place: 'school', q: 'Trong trò chơi đi ô số, con tiến 4 ô rồi lùi 2 ô thì đứng ở ô số 10. Con đã xuất phát từ ô nào?'},
  ],
 },

 'LOG-2-1': {
  opening: 'Búp bê có áo đỏ, áo xanh và hai chiếc mũ, một trắng, một vàng. Giữ nguyên áo đỏ, em thử lần lượt từng chiếc mũ. Sau đó em đổi sang áo nào?',
  coreIdea: 'Giữ nguyên một chiếc áo và lần lượt ghép với từng chiếc quần. Xong rồi mới đổi áo.',
  svg: wrapSvg('Khóa từng lựa chọn nhóm đầu → Nối nhánh sang nhóm sau',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: 2 áo × 2 quần = 4 bộ</text>' +
   '<rect x="52" y="132" width="90" height="44" rx="10" fill="#d9534f"/>' +
   '<text x="68" y="159" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Áo Đỏ</text>' +
   '<line x1="142" y1="146" x2="210" y2="128" stroke="#477659" stroke-width="2"/>' +
   '<line x1="142" y1="162" x2="210" y2="180" stroke="#477659" stroke-width="2"/>' +
   '<rect x="210" y="108" width="146" height="38" rx="8" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="224" y="132" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">Quần Đen → Bộ 1</text>' +
   '<rect x="210" y="160" width="146" height="38" rx="8" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="222" y="184" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">Quần Trắng → Bộ 2</text>' +
   '<rect x="52" y="252" width="90" height="44" rx="10" fill="#2f855a"/>' +
   '<text x="64" y="279" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Áo Xanh</text>' +
   '<line x1="142" y1="266" x2="210" y2="248" stroke="#477659" stroke-width="2"/>' +
   '<line x1="142" y1="282" x2="210" y2="300" stroke="#477659" stroke-width="2"/>' +
   '<rect x="210" y="228" width="146" height="38" rx="8" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="224" y="252" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">Quần Đen → Bộ 3</text>' +
   '<rect x="210" y="280" width="146" height="38" rx="8" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="222" y="304" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">Quần Trắng → Bộ 4</text>' +
   '<text x="52" y="356" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1d4436">Tổng: 2 + 2 = 4 bộ (2 × 2 = 4)</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Có điều kiện riêng (3 xe, 2 cờ)</text>' +
   '<text x="424" y="116" font-family="Arial,sans-serif" font-size="13.5" fill="#8a3f15">Xe Đỏ chỉ mang cờ Vàng; 2 xe kia mang cờ nào cũng được</text>' +
   '<rect x="428" y="136" width="318" height="52" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="444" y="167" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#8a3f15">Xe Đỏ  →  chỉ cờ Vàng  (1 cặp)</text>' +
   '<rect x="428" y="202" width="318" height="52" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="444" y="233" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1e446b">Xe Xanh → cờ Vàng, cờ Đỏ (2 cặp)</text>' +
   '<rect x="428" y="268" width="318" height="52" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="444" y="299" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1d4436">Xe Vàng → cờ Vàng, cờ Đỏ (2 cặp)</text>' +
   '<rect x="428" y="332" width="318" height="36" rx="8" fill="#244d3e"/>' +
   '<text x="478" y="356" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#ffffff">Tổng cộng: 1 + 2 + 2 = 5 cặp ✓</text>'
  ),
  imageWhy: 'Từ áo đỏ có hai đường, mỗi đường dẫn tới một chiếc quần. Áo xanh cũng ghép được hai bộ. Tất cả có 2 + 2 = 4 bộ.',
  check: ['Em có 1 quần đen và 1 quần trắng. Mỗi bộ gồm 1 áo và 1 quần. Nếu có thêm 1 áo vàng, em ghép thêm được mấy bộ khác nhau?', 'Áo vàng với quần đen là một bộ. Áo vàng với quần trắng là một bộ nữa. Em có thêm 2 bộ.'],
  applications: {
   math: [
    'Bước khởi đầu trực quan của Quy tắc nhân và Quy tắc cộng trong Tổ hợp.',
    'Dùng khi đếm đường đi, phối đồ hoặc chọn thực đơn ở lớp 2–4.',
   ],
   realWorld: [
    'Phối trang phục (áo + quần/váy) hoặc chọn bữa sáng (1 đồ ăn + 1 thức uống).',
    'Chọn lộ trình đi từ nhà qua nhà sách rồi đến trường theo nhiều tuyến đường khác nhau.',
   ],
  },
  lessons: [
   {
    title: 'Đừng cộng số món — hãy đếm từng nhánh ghép!',
    body:
     'Khi chọn 1 bánh và 1 đồ uống, rất nhiều bạn cộng 2 + 3 = 5 rồi nghĩ là xong! Nhưng thực ra mỗi chiếc bánh đều có thể đi kèm cả 3 đồ uống.\n' +
     '• Bước 1: Viết danh sách nhóm 1 theo cột dọc (Bánh 1, Bánh 2).\n' +
     '• Bước 2: Từ mỗi món nhóm 1, nối dây sang TẤT CẢ các món ghép được ở nhóm 2.\n' +
     '• Bước 3: Đếm số đầu dây (hoặc cộng số cách của từng dòng).',
    example:
     'Có 2 loại bánh (Bánh mì, Bánh bao) và 3 đồ uống (Sữa, Nước cam, Trà).\n' +
     '• Bánh mì ghép được 3 đồ uống → 3 cách.\n' +
     '• Bánh bao ghép được 3 đồ uống → 3 cách.\n' +
     '• Tổng cộng: 3 + 3 = 6 cách chọn (tức 2 × 3 = 6).',
    trap:
     'Sai: Cộng 2 bánh + 3 đồ uống = 5 cách.\n' +
     'Đúng: Phải ghép thành CẶP (1 bánh + 1 đồ uống), tổng là 3 + 3 = 6 cách.',
   },
   {
    title: 'Ví dụ mẫu khi có điều kiện bị cấm',
    body:
     'Nếu một món ở nhóm 1 bị giới hạn không được ghép với hết nhóm 2, đừng dùng phép nhân gộp mà hãy viết riêng từng dòng rồi cộng lại:',
    example:
     'Ví dụ: Có 3 xe (Đỏ, Xanh, Vàng) và 2 cờ (Vàng, Đỏ). Xe Đỏ chỉ được mang cờ Vàng, hai xe kia mang cờ nào cũng được. Có mấy cặp?\n' +
     '• Dòng 1 (Xe Đỏ): chỉ mang cờ Vàng → 1 cặp.\n' +
     '• Dòng 2 (Xe Xanh): mang cờ Vàng hoặc cờ Đỏ → 2 cặp.\n' +
     '• Dòng 3 (Xe Vàng): mang cờ Vàng hoặc cờ Đỏ → 2 cặp.\n' +
     '• Cộng tất cả: 1 + 2 + 2 = 5 cặp.',
    trap:
     'Sai: Nhân thẳng 3 × 2 = 6 cặp mà quên mất điều kiện riêng của Xe Đỏ.\n' +
     'Đúng: Có thể tính 3 × 2 − 1 (cặp bị cấm) = 5 cặp, hoặc đếm từng xe 1 + 2 + 2 = 5.',
   },
   {
    title: 'Hai cách kiểm tra để không sót, không trùng',
    body:
     'Muốn chắc chắn không bỏ sót cặp nào, con chỉ cần giữ đúng 1 thứ tự từ trên xuống dưới:\n' +
     '• Cách bảng lưới: Kẻ bảng gồm hàng là nhóm 1, cột là nhóm 2 — mỗi ô giao nhau là đúng 1 cặp!\n' +
     '• Nếu có cặp bị cấm, chỉ cần đánh dấu ✗ vào đúng ô đó rồi đếm các ô còn lại.',
    example:
     'Với 3 xe × 2 cờ: kẻ bảng 3 hàng × 2 cột = 6 ô. Gạch ✗ vào ô (Xe Đỏ, Cờ Đỏ) → còn lại 5 ô hợp lệ!',
    trap:
     'Sai: Kể “Áo đỏ – Quần đen” rồi lại kể “Quần đen – Áo đỏ” thành 2 bộ.\n' +
     'Đúng: Luôn đọc theo đúng thứ tự cố định: Nhóm 1 trước, Nhóm 2 sau.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Con có 3 chiếc áo phông và 2 chiếc quần short: con phối được bao nhiêu bộ quần áo khác nhau?'},
   {place: 'home', q: 'Bữa sáng có 2 món (xôi, bánh mì) và 2 loại sữa (sữa tươi, sữa đậu nành): chọn 1 món ăn và 1 hộp sữa có mấy cách?'},
   {place: 'road', q: 'Đi từ nhà ra công viên có 2 con đường, từ công viên đến nhà bà có 3 con đường. Có mấy lộ trình từ nhà qua công viên đến nhà bà?'},
   {place: 'road', q: 'Cửa hàng kem có 3 vị (vani, sô-cô-la, dâu) và 2 kiểu đựng (ốc quế, cốc giấy). Có mấy kiểu gọi 1 phần kem?'},
   {place: 'school', q: 'Lớp chọn 1 bạn nam (trong 2 bạn) và 1 bạn nữ (trong 3 bạn) để dẫn chương trình: có bao nhiêu cặp MC?'},
   {place: 'school', q: 'Con có 2 chiếc bút chì và 3 cục tẩy khác màu: chọn 1 bút và 1 tẩy để mang đi thi có mấy cách?'},
  ],
 },

 'LOG-3-0': {
  opening: 'Em xếp 3 hàng gạch, mỗi hàng có 4 viên. Nhấc ra 2 viên ở giữa để trồng cây. Nếu đếm cả 3 hàng rồi trừ chỗ trống, em còn mấy viên?',
  coreIdea: 'Khi một hình bị khuyết, em có thể đếm cả khung rồi trừ đi phần thiếu.',
  svg: wrapSvg('Hai chiến thuật đếm nhanh: Cắt mảng rời & Bù trừ lỗ khuyết',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Cách 1: Khung đầy − Lỗ khuyết</text>' +
   '<text x="48" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#355849">Bảng 3 hàng × 4 ô, bị khuyết 2 ô</text>' +
   '<g transform="translate(82,130)">' +
   '<rect x="0" y="0" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="55" y="0" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="110" y="0" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="165" y="0" width="55" height="46" fill="#fff3e6" stroke="#c85a32" stroke-width="2" stroke-dasharray="5 3"/>' +
   '<text x="184" y="30" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">✗</text>' +
   '<rect x="0" y="46" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="55" y="46" width="55" height="46" fill="#fff3e6" stroke="#c85a32" stroke-width="2" stroke-dasharray="5 3"/>' +
   '<text x="74" y="76" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">✗</text>' +
   '<rect x="110" y="46" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="165" y="46" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="0" y="92" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="55" y="92" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="110" y="92" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '<rect x="165" y="92" width="55" height="46" fill="#7cb383" stroke="#244d3e" stroke-width="2"/>' +
   '</g>' +
   '<rect x="52" y="290" width="310" height="72" rx="10" fill="#244d3e"/>' +
   '<text x="72" y="318" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#d9ecc4">Đủ khung: 3 × 4 = 12 ô</text>' +
   '<text x="72" y="346" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">Trừ 2 ô khuyết: 12 − 2 = 10 ô ✓</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Cách 2: Tô viền khung 5×5 (cẩn thận 4 góc!)</text>' +
   '<g transform="translate(498,112)">' +
   '<rect x="0" y="0" width="160" height="160" fill="#e2efd4" stroke="#244d3e" stroke-width="2.5"/>' +
   '<rect x="32" y="32" width="96" height="96" fill="#ffffff" stroke="#c85a32" stroke-width="2" stroke-dasharray="5 3"/>' +
   '<text x="56" y="84" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">Ruột 3×3</text>' +
   '<text x="58" y="104" font-family="Arial,sans-serif" font-size="13.5" fill="#c85a32">(= 9 ô)</text>' +
   '<text x="52" y="22" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">5 ô trên</text>' +
   '<text x="52" y="150" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">5 ô dưới</text>' +
   '<text x="5" y="88" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">3</text>' +
   '<text x="142" y="88" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">3</text>' +
   '</g>' +
   '<rect x="426" y="290" width="322" height="72" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="318" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#7c4d14">Bù trừ: 5×5 − 3×3 = 25 − 9 = 16 ô</text>' +
   '<text x="442" y="346" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#7c4d14">Tách mảng: 5 + 5 + 3 + 3 = 16 ô ✓</text>'
  ),
  imageWhy: 'Nhìn khung có 3 hàng, mỗi hàng 4 ô. Khung đầy có 12 ô. Hai dấu gạch chéo chỉ 2 ô bị bỏ đi nên còn 10 ô.',
  check: ['Một khung có 3 hàng, mỗi hàng có 4 ô. Nếu bỏ đi 1 ô thì khung còn mấy ô?', 'Vẫn có 12 chỗ. Bớt 1 ô thì còn 12 − 1 = 11 ô.'],
  applications: {
   math: [
    'Tính diện tích hình chữ L, hình chữ U, hình có lỗ trống ở Toán lớp 3–5.',
    'Luyện tốc độ nhìn cấu trúc cho các câu hình trực quan trong Kangaroo, TIMO và vòng Tăng tốc.',
   ],
   realWorld: [
    'Ước lượng số viên gạch lát sân khi có bồn cây ở giữa hoặc góc sân bị vát.',
    'Đếm nhanh số ghế trong rạp chiếu phim, hội trường có lối đi trống ở giữa.',
   ],
  },
  lessons: [
   {
    title: 'Khi nào nên “Cắt mảng” và khi nào nên “Bù trừ”?',
    body:
     'Trước khi đặt bút tính, hãy nhìn tổng thể hình để chọn cách đếm thuận tiện:\n' +
     '• Chọn BÙ TRỪ (Bao ngoài − Lỗ khuyết): Khi hình gần kín như một hình chữ nhật lớn, chỉ thiếu vài ô lẻ hoặc có một lỗ gọn ở giữa.\n' +
     '• Chọn CẮT MẢNG (Tách không chồng): Khi hình gồm vài dải chữ nhật ghép lệch nhau (chữ L, chữ T, bậc thang).\n' +
     '• Nguyên tắc tối thượng: Mỗi ô chỉ được thuộc ĐÚNG 1 mảng (không sót, không đếm 2 lần).',
    example:
     'Sân đủ 4 hàng, mỗi hàng 6 ô, bỏ trống 3 ô.\n' +
     '• Lấy tổng số ô trừ đi các ô trống. 4 × 6 − 3 = 24 − 3 = 21 ô lát gạch.',
    trap:
     'Sai: Cắt hình chữ L mà để ô góc nằm trong cả thanh ngang lẫn thanh dọc.\n' +
     'Đúng: Vẽ 1 nét cắt dứt khoát tách hẳn thành 2 hình chữ nhật rời nhau.',
   },
   {
    title: 'Đếm các ô trên viền bảng 5 × 5 sao cho mỗi góc chỉ được tính một lần',
    body:
     'Bài “tô các ô sát mép khung vuông” là bài rất hay bẫy học sinh lớp 3–4. Hãy xem cả hai cách giải đều cho chung một kết quả đẹp:',
    example:
     'Ví dụ: Khung 5 hàng 5 cột, chỉ tô các ô sát mép ngoài cùng. Tô mấy ô?\n' +
     '• Cách 1 (Bù trừ — nhanh nhất):\n' +
     '  – Cả khung có 5 × 5 = 25 ô.\n' +
     '  – Phần trắng ở giữa (bỏ 1 hàng trên, 1 hàng dưới, 1 cột trái, 1 cột phải) là hình vuông 3 × 3 = 9 ô.\n' +
     '  – Số ô tô màu = 25 − 9 = 16 ô.\n\n' +
     '• Cách 2 (Tách mảng không chồng):\n' +
     '  – Hàng trên cùng: 5 ô; Hàng dưới cùng: 5 ô.\n' +
     '  – Cột trái (trừ 2 góc đã đếm): 3 ô; Cột phải (trừ 2 góc): 3 ô.\n' +
     '  – Tổng: 5 + 5 + 3 + 3 = 16 ô.',
    trap:
     'Sai: Thấy 4 cạnh, mỗi cạnh 5 ô liền nhân 5 × 4 = 20 ô (đếm đúp cả 4 ô góc!).\n' +
     'Đúng: Nếu nhân 5 × 4 = 20 thì PHẢI trừ đi 4 ô góc bị đếm hai lần: 20 − 4 = 16 ô.',
   },
   {
    title: 'Mẹo đối chiếu bằng 2 cách trên cùng một hình',
    body:
     'Một thói quen cực tốt ở lớp 3 là tự kiểm chứng kết quả bằng hai cách tách khác nhau:\n' +
     '• Cắt ngang tính ra tổng A, cắt dọc (hoặc bù trừ) tính ra tổng B.\n' +
     '• Nếu hai cách cho cùng kết quả, em hãy kiểm thêm xem mỗi góc đã được đếm đúng một lần chưa.',
    example:
     'Với khung viền 5×5: Cách bù trừ (25 − 9 = 16) = Cách tách mảng (5 + 5 + 3 + 3 = 16) = Cách trừ góc (4×5 − 4 = 16). Khớp cả 3!',
    trap:
     'Sai: Với khung 5×5, nghĩ phần ruột trắng là 4×4 (vì chỉ trừ 1 cạnh).\n' +
     'Đúng: Mỗi chiều mất cả 2 mép (trái + phải, trên + dưới) nên cạnh ruột là 5 − 2 = 3.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Đếm số viên gạch lát sàn phòng khách nhà em bằng cách đếm 1 hàng × số hàng, rồi trừ phần bị tủ che khuất.'},
   {place: 'home', q: 'Một thanh sô-cô-la có 4 hàng × 6 ô, em vừa ăn mất 5 ô: còn lại bao nhiêu ô?'},
   {place: 'road', q: 'Nhìn một mặt tiền tòa nhà chung cư có 5 tầng, mỗi tầng 4 cửa sổ, riêng tầng 1 có 1 cửa lớn thay cho 2 cửa sổ: đếm tổng số cửa sổ nhỏ.'},
   {place: 'road', q: 'Một bảng đèn LED hình chữ nhật 6×4 bóng nhưng bị hỏng 3 bóng ở góc: còn mấy bóng đang sáng?'},
   {place: 'school', q: 'Nếu xếp bàn học quanh 4 mép phòng (không xếp giữa phòng) theo khung 4×4 bàn thì cần bao nhiêu bàn?'},
   {place: 'school', q: 'Nhìn tủ đồ 3 hàng × 8 ngăn ở hành lang, có 4 ngăn đang mở cửa. Có bao nhiêu ngăn đang đóng?'},
  ],
 },

 'LOG-3-1': {
  opening: 'Một túi có 3 thẻ. Mỗi thẻ ghi 1 hoặc 2 điểm. Nếu cả túi được 5 điểm thì có mấy thẻ ghi 2 điểm?',
  coreIdea: 'Thay đổi từng lựa chọn theo thứ tự. Chỉ giữ cách nào đúng cả số đồng lẫn tổng điểm.',
  svg: wrapSvg('Chạy thử theo thứ tự → Lọc đúng khả năng thỏa điều kiện',
   '<rect x="30" y="64" width="365" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: 3 đồng (1đ hoặc 2đ) có tổng = 5đ</text>' +
   '<text x="48" y="114" font-family="Arial,sans-serif" font-size="13" fill="#355849">Chạy thử theo số đồng 2 điểm từ 3 giảm về 0:</text>' +
   '<rect x="48" y="128" width="328" height="46" rx="8" fill="#ffffff" stroke="#c8dac0"/>' +
   '<text x="62" y="156" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">• 3 đồng 2đ + 0 đồng 1đ = 6đ</text>' +
   '<text x="318" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">Loại ✗</text>' +
   '<rect x="48" y="182" width="328" height="46" rx="8" fill="#244d3e"/>' +
   '<text x="62" y="210" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">• 2 đồng 2đ + 1 đồng 1đ = 5đ</text>' +
   '<text x="314" y="210" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Đúng ✓</text>' +
   '<rect x="48" y="236" width="328" height="46" rx="8" fill="#ffffff" stroke="#c8dac0"/>' +
   '<text x="62" y="264" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">• 1 đồng 2đ + 2 đồng 1đ = 4đ</text>' +
   '<text x="318" y="264" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">Loại ✗</text>' +
   '<rect x="48" y="290" width="328" height="46" rx="8" fill="#ffffff" stroke="#c8dac0"/>' +
   '<text x="62" y="318" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">• 0 đồng 2đ + 3 đồng 1đ = 3đ</text>' +
   '<text x="318" y="318" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">Loại ✗</text>' +
   '<text x="48" y="362" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">Chạy đủ 4 dòng → Chốt duy nhất: 2 đồng 2đ!</text>' +
   '<rect x="415" y="64" width="355" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="434" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Chọn 2 thẻ từ {1, 2, 3, 4} tổng = 5</text>' +
   '<text x="434" y="114" font-family="Arial,sans-serif" font-size="13" fill="#8a3f15">Quy ước viết số NHỎ trước để khỏi trùng!</text>' +
   '<rect x="434" y="132" width="316" height="54" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="450" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Số nhỏ = 1 → thử (1,2)=3, (1,3)=4,</text>' +
   '<text x="450" y="177" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f855a">(1, 4) = 5 ✓ (Nhận cặp 1)</text>' +
   '<rect x="434" y="198" width="316" height="54" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="450" y="222" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Số nhỏ = 2 → thử (2,4)=6,</text>' +
   '<text x="450" y="243" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f855a">(2, 3) = 5 ✓ (Nhận cặp 2)</text>' +
   '<rect x="434" y="264" width="316" height="44" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="450" y="291" font-family="Arial,sans-serif" font-size="13.5" fill="#8a3f15">Số nhỏ = 3 → chỉ còn (3, 4) = 7 ✗</text>' +
   '<rect x="434" y="322" width="316" height="42" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="466" y="348" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#7c4d14">Tổng kết: đúng 2 cặp (1,4) &amp; (2,3)</text>'
  ),
  imageWhy: 'Mỗi dòng dùng đúng 3 đồng. Hai đồng loại 2 điểm và một đồng loại 1 điểm cho 2 + 2 + 1 = 5 điểm.',
  check: ['Em cần dùng đúng 3 đồng để được 5 điểm. Dùng 3 đồng, mỗi đồng 2 điểm, có được không? Vì sao?', 'Ba đồng đủ về số lượng nhưng cho 6 điểm, nhiều hơn 5 điểm nên phải loại.'],
  applications: {
   math: [
    'Có thẻ 1, 2, 3. Ghép hai thẻ khác nhau được tổng bằng 4 thì chỉ có đôi 1 và 3. Đổi chỗ thành 3 và 1 vẫn là đôi cũ.',
    'Giải các bài tìm số thỏa nhiều điều kiện đồng thời (chẵn/lẻ, chia hết, lớn hơn/nhỏ hơn).',
   ],
   realWorld: [
    'Chọn đồng xu hoặc tờ tiền lẻ sao cho vừa đủ số tiền cần trả.',
    'Kiểm tra nhanh các lịch học, giờ chiếu phim hoặc món ăn thỏa mãn cùng lúc 2 yêu cầu của gia đình.',
   ],
  },
  lessons: [
   {
    title: 'Bí quyết chạy thử không bao giờ sót: “Chọn 1 thước đo”',
    body:
     'Thay vì nghĩ tới đâu viết tới đó, hãy đặt một thứ tự rõ ràng trước khi thử:\n' +
     '• Bước 1 (Chọn trục chạy): Chọn đại lượng có ít lựa chọn hơn hoặc giá trị lớn hơn (ví dụ số đồng 2 điểm, hoặc số nhỏ hơn trong cặp).\n' +
     '• Bước 2 (Chạy đều từng nấc): Thử lần lượt 0, 1, 2, 3… (hoặc 3, 2, 1, 0) không nhảy cóc.\n' +
     '• Bước 3 (Kiểm từng dòng): Dòng nào thỏa TẤT CẢ điều kiện thì đánh ✓, sai một điều kiện là gạch ✗.',
    example:
     'Từ 1 đến 12 có mấy số vừa chẵn vừa lớn hơn 5?\n' +
     '• Bước 1: Liệt kê các số lớn hơn 5 từ 6 đến 12: 6, 7, 8, 9, 10, 11, 12.\n' +
     '• Bước 2: Giữ lại các số chẵn: 6, 8, 10, 12 → Đáp án: 4 số.',
    trap:
     'Sai: Quên mất chữ “lớn hơn 5” không tính số 5, hoặc đếm thiếu số 12 ở cuối.\n' +
     'Đúng: Luôn kiểm kỹ chữ “lớn hơn” (> 5, không lấy 5) và “từ 1 đến 12” (có lấy cả 1 và 12).',
   },
   {
    title: 'Ví dụ mẫu phân biệt “Có thứ tự” và “Không tính thứ tự”',
    body:
     'Trong nhiều bài toán chọn 2 thẻ hay 2 bạn, đổi chỗ hai thẻ vẫn là CÙNG MỘT CẶP. Hãy xem cách tránh đếm gấp đôi:',
    example:
     'Ví dụ: Lấy 2 thẻ khác nhau từ {1, 2, 3, 4} sao cho tổng bằng 5. Có mấy cặp nếu đổi thứ tự vẫn là cùng cặp?\n' +
     '• Quy ước vàng: Luôn viết số BÉ đứng trước, số LỚN đứng sau.\n' +
     '• Bắt đầu bằng 1: (1, 4) có tổng 5 ✓.\n' +
     '• Bắt đầu bằng 2: (2, 3) có tổng 5 ✓.\n' +
     '• Bắt đầu bằng 3: chỉ ghép được (3, 4) có tổng 7 ✗ (không quay lại ghép 3 với 2 vì đã có (2, 3)!).\n' +
     '• Kết luận: Có đúng 2 cặp là {1, 4} và {2, 3}.',
    trap:
     'Sai: Liệt kê (1,4), (2,3), (3,2), (4,1) rồi kết luận 4 cặp.\n' +
     'Đúng: (4,1) chính là cặp (1,4) nên chỉ tính 1 lần → 2 cặp.',
   },
   {
    title: 'Lọc 2 điều kiện cùng lúc: Lọc điều kiện nào trước?',
    body:
     'Khi một số phải thỏa 2 điều kiện (ví dụ “vừa chia hết cho 3, vừa nhỏ hơn 20”), hãy dùng điều kiện HẸP HƠN (ít ứng viên hơn) để lập danh sách trước, rồi dùng điều kiện kia để lọc:\n' +
     '• Nhanh gấp đôi và ít nhầm hơn rất nhiều so với liệt kê cả dãy dài!',
    example:
     'Tìm các số từ 1 đến 12 vừa chẵn vừa lớn hơn 5: viết nhanh các số chẵn (2, 4, 6, 8, 10, 12) rồi gạch 2, 4 → còn ngay 6, 8, 10, 12 (4 số).',
    trap:
     'Sai: Thử thấy 1 trường hợp đúng đã vội dừng lại mà chưa kiểm hết các nấc còn lại.\n' +
     'Đúng: Khi đề hỏi “có mấy…”, PHẢI chạy hết toàn bộ miền khả năng rồi mới chốt số lượng.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Em có các đồng xu 1 nghìn và 2 nghìn: muốn trả đúng 5 nghìn bằng 3 đồng xu thì phải lấy mấy đồng 2 nghìn?'},
   {place: 'home', q: 'Chọn 2 loại quả khác nhau từ {táo, cam, chuối, nho} để làm sinh tố. Có bao nhiêu cách chọn cặp quả?'},
   {place: 'road', q: 'Tung một con xúc xắc 6 mặt: có mấy mặt mang số vừa lẻ vừa lớn hơn 1?'},
   {place: 'road', q: 'Trên đồng hồ kim, từ 1 giờ đến 12 giờ có mấy số vừa là số chẵn vừa nằm ở nửa bên phải mặt đồng hồ (1 đến 6)?'},
   {place: 'school', q: 'Trong 4 bạn An, Bình, Chi, Dũng chọn 2 bạn đi trực nhật: có mấy cặp bạn khác nhau?'},
   {place: 'school', q: 'Mật mã tủ sách là một số nhỏ hơn 15, vừa chia hết cho 2 vừa chia hết cho 3. Những số nào có thể là mật mã?'},
  ],
 },

 'LOG-4-0': {
  opening: 'Em nghĩ ra một số, nhân đôi rồi bớt 6 thì được 20. Ngay trước khi bớt 6, em có số nào? Bây giờ em thử đi ngược thêm một bước.',
  coreIdea: 'Ghi kết quả cuối. Lần lượt làm ngược từng phép tính để trở về số ban đầu.',
  svg: wrapSvg('Sơ đồ xuôi – ngược 2 dạng chuẩn: Phép tính & Phân số',
   '<rect x="30" y="64" width="740" height="146" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="50" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: Một số gấp đôi rồi bớt 3 thì được 15. Tìm số ban đầu</text>' +
   '<rect x="52" y="112" width="116" height="46" rx="10" fill="#244d3e"/>' +
   '<text x="84" y="141" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">? = 9</text>' +
   '<text x="180" y="130" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">── × 2 ──→</text>' +
   '<rect x="280" y="112" width="116" height="46" rx="10" fill="#ffffff" stroke="#477659" stroke-width="2"/>' +
   '<text x="326" y="141" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">18</text>' +
   '<text x="410" y="130" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">── − 3 ──→</text>' +
   '<rect x="510" y="112" width="116" height="46" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="556" y="141" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#7c4d14">15</text>' +
   '<text x="176" y="182" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">←── : 2 (18:2) ──</text>' +
   '<text x="404" y="182" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">←── + 3 (15+3) ──</text>' +
   '<text x="642" y="140" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">Thử: 9×2−3=15 ✓</text>' +
   '<rect x="30" y="226" width="740" height="156" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="254" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Bán 1/3 số bánh, chiều bán thêm 5 cái còn 11 cái</text>' +
   '<rect x="52" y="274" width="112" height="44" rx="6" fill="#fff3e6" stroke="#c85a32" stroke-width="2" stroke-dasharray="5 3"/>' +
   '<text x="72" y="301" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#8a3f15">Bán 1/3</text>' +
   '<rect x="164" y="274" width="112" height="44" rx="6" fill="#e2efd4" stroke="#2f664b" stroke-width="2"/>' +
   '<rect x="276" y="274" width="112" height="44" rx="6" fill="#e2efd4" stroke="#2f664b" stroke-width="2"/>' +
   '<text x="200" y="301" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">2 phần = 11 + 5 = 16 cái</text>' +
   '<rect x="412" y="270" width="338" height="94" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="428" y="296" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• Trước buổi chiều: 11 + 5 = 16 cái (2/3)</text>' +
   '<text x="428" y="322" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• 1 phần (1/3) = 16 : 2 = 8 cái</text>' +
   '<text x="428" y="348" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">• Lúc đầu (3 phần): 8 × 3 = 24 cái ✓</text>' +
   '<text x="52" y="354" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#9a4a12">⚠ 16 cái là 2/3 (phần CÒN LẠI), KHÔNG phải 1/3!</text>'
  ),
  imageWhy: 'Từ 15, cộng trả 3 được 18. Vì đã gấp đôi nên chia 18 cho 2 được 9. Thử lại bằng 9 × 2 − 3 = 15.',
  check: ['An nghĩ một số, gấp đôi số ấy rồi bớt 3 thì được 15. Khi tìm lại số ban đầu, vì sao em chưa thể lấy ngay 15 chia cho 2?', 'Số bị bớt 3 mới là số đã gấp đôi. Phải tìm lại số đó trước, tức 15 + 3 = 18.'],
  applications: {
   math: [
    'Giải nhanh các bài toán tìm số, bài toán phân số nhiều bước và bài toán chuyển động tiến–lùi trên trục số.',
    'Tính nhẩm 25 × 16 bằng cách tách 16 thành 4 × 4. Lấy 25 × 4 được 100 rồi nhân tiếp với 4, được 400.',
   ],
   realWorld: [
    'Kiểm kê tồn kho cuối ngày để đối chiếu số hàng nhập đầu ngày tại cửa hàng.',
    'Tính toán ngược thời gian chuẩn bị và ngân sách chi tiêu từ số tiền muốn tiết kiệm còn lại.',
   ],
  },
  lessons: [
   {
    title: 'Bảng phép tính ngược & Quy tắc “bóc vỏ hành”',
    body:
     'Khi một số trải qua nhiều phép tính nối tiếp, em hãy tưởng tượng nó đang bị bọc nhiều lớp vỏ. Muốn lấy lõi ban đầu, em bóc từ lớp NGOÀI CÙNG (phép tính cuối cùng) vào trong:\n' +
     '• + a  ↔  − a    |    − a  ↔  + a\n' +
     '• × a  ↔  : a    |    : a  ↔  × a\n' +
     '• Mất đi 1/n tổng số → Phần còn lại ứng với (n − 1)/n tổng số → Tìm tổng bằng cách chia cho (n − 1) rồi nhân với n.',
    example:
     'Gấp đôi số kẹo rồi cho đi 6 cái, còn 20 cái. Ban đầu có mấy cái?\n' +
     '• Bóc lớp cuối (cho 6 → cộng 6): 20 + 6 = 26 cái.\n' +
     '• Bóc lớp đầu (gấp đôi → chia 2): 26 : 2 = 13 cái.\n' +
     '• Thử xuôi: 13 × 2 − 6 = 20 (đúng!).',
    trap:
     'Sai: Chia 2 trước rồi mới cộng 6 → 20 : 2 + 6 = 16 (thử xuôi 16 × 2 − 6 = 26 ≠ 20!).\n' +
     'Đúng: Phép tính làm sau cùng (−6) phải được đảo ĐẦU TIÊN.',
   },
   {
    title: 'Ví dụ mẫu có phân số: “Cho đi 1/3 rồi nhận thêm 5”',
    body:
     'Chia số bi ban đầu thành 3 phần bằng nhau. Cho đi một phần thì còn 2 phần. Nếu sau đó nhận thêm bi, hãy bỏ riêng số vừa nhận để tìm số bi của 2 phần còn lại.',
    example:
     'Ví dụ: Cho đi 1/3 số bi, rồi nhận thêm 5 viên thì có 21 viên. Ban đầu có mấy viên bi?\n' +
     '• Bước 1 (Đảo nhận thêm 5): Trước khi nhận thêm có 21 − 5 = 16 viên.\n' +
     '• Bước 2 (Đọc phân số còn lại): Đã cho 1/3 số bi nên 16 viên ứng với 1 − 1/3 = 2/3 số bi ban đầu.\n' +
     '• Bước 3 (Tìm tổng): 1 phần = 16 : 2 = 8 viên → Ban đầu (3 phần) = 8 × 3 = 24 viên.\n' +
     '• Kiểm tra xuôi: 24 cho 1/3 (tức 8 viên) còn 16; nhận 5 thành 21 viên ✓.',
    trap:
     'Sai: Thấy “1/3” liền lấy 16 × 3 = 48 viên (nhầm 16 là 1/3 thay vì 2/3!).\n' +
     'Đúng: 16 viên là 2 phần bằng nhau. Nếu tự đặt đề cho đi 1/4 số bi, em còn 3 phần. Khi ấy số bi còn lại trước khi nhận thêm phải chia hết cho 3, chẳng hạn 9 viên.',
   },
   {
    title: 'Mở rộng sang bài toán chuyển động trên trục số',
    body:
     'Trên dãy ô đánh số, tiến một bước thì số ô tăng 1, lùi một bước thì số ô giảm 1.\n' +
     '• Khi quay ngược từ vị trí cuối: lùi thành tiến (+), tiến thành lùi (−).\n' +
     '• Đi lại theo chiều ban đầu trên trục số. Nếu không đến đúng vị trí cuối, em kiểm tra dấu từng bước.',
    example:
     'Robot tiến 6 bước, lùi 4 bước rồi đứng ở ô 15. Lúc đầu robot ở ô nào?\n' +
     '• Trước khi lùi, robot ở ô 15 + 4 = 19. Đó là lúc đã tiến 6 bước. Muốn tìm ô xuất phát, em lùi lại 6 bước nữa, được ô 19 − 6 = 13.\n' +
     '• Kiểm tra từ ô xuất phát. Từ ô 13 tiến 6 bước tới ô 19, rồi lùi 4 bước về đúng ô 15.',
    trap:
     'Sai: Quên đổi chiều cả hai bước, lấy 15 + 6 − 4 = 17.\n' +
     'Đúng: Đảo cả hai: lùi 4 thành +4, tiến 6 thành −6.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Mẹ chia đều số bánh vào 2 đĩa rồi bỏ thêm 3 cái vào đĩa của em thì đĩa em có 11 cái. Ban đầu mẹ có bao nhiêu cái bánh?'},
   {place: 'home', q: 'Sau khi đọc hết 1/4 số trang truyện và đọc thêm 5 trang nữa, em còn 10 trang cuối. Quyển truyện có bao nhiêu trang?'},
   {place: 'road', q: 'Một xe chở khách đến bến A có nửa số khách xuống xe, rồi có 7 khách mới lên thì trên xe có 19 người. Ban đầu xe có mấy khách?'},
   {place: 'road', q: 'Robot đồ chơi tiến 8 ô rồi lùi 5 ô thì dừng ở ô số 20. Robot xuất phát ở ô nào?'},
   {place: 'school', q: 'An có một số thẻ bài, gấp đôi số thẻ rồi tặng bạn 6 thẻ thì còn 18 thẻ. Lúc đầu An có mấy thẻ?'},
   {place: 'school', q: 'Hộp phấn lớp học dùng hết 1/3 số viên trong tuần 1, tuần 2 dùng thêm 4 viên thì còn 12 viên. Hộp lúc đầu có mấy viên?'},
  ],
 },

 'LOG-4-1': {
  opening: 'Ghép hai hình vuông bằng nhau dọc một cạnh. Em dùng ngón tay đi quanh mép ngoài. Em có đi qua cạnh chung ở giữa không?',
  coreIdea: 'Diện tích đo phần được phủ. Chu vi chỉ đo đường bao bên ngoài. Khi ghép hai hình sát nhau, cạnh chung nằm bên trong.',
  svg: wrapSvg('Ghép hình: Diện tích cộng thẳng, Chu vi phải trừ cạnh ẩn!',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: Ghép 2 hình vuông cạnh 3 cm</text>' +
   '<rect x="78" y="128" width="120" height="120" fill="#e2efd4" stroke="#244d3e" stroke-width="3"/>' +
   '<rect x="198" y="128" width="120" height="120" fill="#e2efd4" stroke="#244d3e" stroke-width="3"/>' +
   '<line x1="198" y1="128" x2="198" y2="248" stroke="#c85a32" stroke-width="4" stroke-dasharray="7 5"/>' +
   '<text x="128" y="118" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3 cm</text>' +
   '<text x="248" y="118" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3 cm</text>' +
   '<text x="42" y="194" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3</text>' +
   '<text x="328" y="194" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3</text>' +
   '<text x="128" y="268" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3 cm</text>' +
   '<text x="248" y="268" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3 cm</text>' +
   '<text x="148" y="192" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">Cạnh ẩn</text>' +
   '<text x="144" y="210" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#c85a32">(mất 2 cạnh!)</text>' +
   '<rect x="50" y="286" width="314" height="76" rx="10" fill="#244d3e"/>' +
   '<text x="66" y="314" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Đường bao ngoài = 6 cạnh vuông</text>' +
   '<text x="66" y="344" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">Chu vi = (6 + 3) × 2 = 18 cm ✓</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Bài ngược (Chu vi = 30 cm)</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">2 hình vuông bằng nhau ghép thành HCN chu vi 30 cm</text>' +
   '<rect x="426" y="132" width="322" height="58" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Bước 1: Đếm số đoạn cạnh bao ngoài</text>' +
   '<text x="442" y="178" font-family="Arial,sans-serif" font-size="14" fill="#2c537d">Trên 2 + Dưới 2 + Trái 1 + Phải 1 = 6 cạnh</text>' +
   '<rect x="426" y="204" width="322" height="58" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="442" y="228" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Bước 2: Tìm cạnh 1 hình vuông</text>' +
   '<text x="442" y="250" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">a = 30 : 6 = 5 cm</text>' +
   '<rect x="426" y="276" width="322" height="62" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="442" y="302" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Bước 3: Tính diện tích 1 hình vuông</text>' +
   '<text x="442" y="326" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">S = 5 × 5 = 25 cm² ✓</text>' +
   '<text x="426" y="366" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#9a4a12">Mẹo: Ghép k vuông 1 hàng → bao ngoài = 2k + 2 cạnh!</text>'
  ),
  imageWhy: 'Hai hình vuông cạnh 3 cm ghép thành hình chữ nhật dài 6 cm, rộng 3 cm. Đi một vòng bên ngoài được 6 + 3 + 6 + 3 = 18 cm.',
  check: ['Hai hình vuông cạnh 3 cm ghép sát nhau, chung trọn một cạnh. Vì sao cộng chu vi của hai hình vuông lại dài hơn đường bao của hình ghép 6 cm?', 'Mỗi hình đã tính cạnh ghép dài 3 cm một lần. Khi ghép, cả hai đoạn đó đều nằm bên trong. Ta bỏ 3 + 3 = 6 cm.'],
  applications: {
   math: [
    'Giải nhanh các bài ghép hình vuông, cắt hình chữ nhật thành nhiều hình vuông bằng nhau ở Toán lớp 4–5.',
    'Thường xuyên xuất hiện trong đề thi vào lớp 6 (Ams, Cầu Giấy, Archimedes) và Toán Kangaroo.',
   ],
   realWorld: [
    'Tính chiều dài dây đèn LED hoặc len viền quanh nhiều bàn học ghép sát nhau thành bàn dài.',
    'Thiết kế hàng rào chuồng trại hay luống rau ghép chung vách để tiết kiệm vật liệu rào.',
   ],
  },
  lessons: [
   {
    title: 'Phân biệt “Đường bao ngoài” (Chu vi) và “Mặt bên trong” (Diện tích)',
    body:
     'Hãy tưởng tượng con kiến đi một vòng quanh mép ngoài cùng của hình ghép:\n' +
     '• Quãng đường kiến đi là CHU VI — kiến KHÔNG đi vào đường nối ở giữa hình!\n' +
     '• Ở mỗi chỗ ghép, hai cạnh áp sát nhau. Cả hai đều nằm bên trong nên kiến không đi qua.\n' +
     '• Diện tích đo phần mặt được phủ kín. Khi các mảnh không chồng lên nhau, em cộng diện tích từng mảnh.',
    example:
     'Ghép sát 3 hình vuông cạnh 2 cm thành một hàng ngang:\n' +
     '• Hình chữ nhật mới dài 2 × 3 = 6 cm, rộng 2 cm.\n' +
     '• Chu vi mới = (6 + 2) × 2 = 16 cm (hoặc đếm 8 đoạn cạnh × 2 = 16 cm).\n' +
     '• Mỗi hình vuông có diện tích 2 × 2 = 4 cm². Cả ba hình phủ một phần mặt bàn có diện tích 3 × 4 = 12 cm².',
    trap:
     'Sai: Lấy chu vi 1 hình vuông (8 cm) nhân 3 thành 24 cm.\n' +
     'Đúng: Phải bỏ 2 mối ghép bên trong (4 đoạn cạnh), chỉ còn 16 cm.',
   },
   {
    title: 'Ví dụ mẫu bài ngược: Biết chu vi hình ghép → Tìm diện tích 1 mảnh',
    body:
     'Khi đề giấu độ dài cạnh và chỉ cho chu vi sau khi ghép, đừng thử số mò! Hãy đếm xem đường bao ngoài gồm bao nhiêu đoạn bằng nhau:',
    example:
     'Ví dụ: Hai hình vuông bằng nhau ghép trọn một cạnh thành hình chữ nhật có chu vi 30 cm. Tính diện tích một hình vuông.\n' +
     '• Bước 1: Hình chữ nhật có chiều dài = 2 cạnh vuông, chiều rộng = 1 cạnh vuông.\n' +
     '• Bước 2: Đường bao ngoài gồm (2 + 1) × 2 = 6 đoạn cạnh hình vuông.\n' +
     '• Bước 3: Độ dài 1 cạnh hình vuông = 30 : 6 = 5 cm.\n' +
     '• Bước 4: Diện tích 1 hình vuông = 5 × 5 = 25 cm².',
    trap:
     'Sai: Lấy 30 : 2 = 15 (chu vi 1 hình vuông) rồi chia 4 ra số lẻ 3,75 cm!\n' +
     'Đúng: Chu vi hình ghép KHÔNG bằng 2 lần chu vi hình vuông (chỉ có 6 cạnh thay vì 8 cạnh).',
   },
   {
    title: 'Vẽ phác hình ghép và lần theo đường bao',
    body:
     'Đôi khi 4 hình vuông ghép thành hình vuông lớn 2×2 (bao ngoài chỉ còn 8 cạnh), nhưng ghép thành 1 hàng dài 1×4 lại có tới 10 cạnh bao ngoài!\n' +
     '• Dù diện tích như nhau, cách ghép GỌN hơn (nhiều cạnh chung hơn) sẽ có chu vi NHỎ hơn.\n' +
     '• Luôn vẽ phác nhanh hình ghép rồi chấm bút đếm đúng số đoạn cạnh ở viền ngoài.',
    example:
     '4 hình vuông cạnh 1 cm: ghép 1×4 có chu vi 10 cm; ghép 2×2 có chu vi chỉ 8 cm (tiết kiệm 2 cm viền!).',
    trap:
     'Sai: Tưởng cứ ghép 4 hình vuông cạnh 1 cm thì kiểu nào chu vi cũng bằng nhau.\n' +
     'Đúng: Chu vi phụ thuộc vào số cạnh bị ẩn vào bên trong.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Ghép sát 2 chiếc bàn học hình chữ nhật giống hệt nhau thành một bàn dài: cạnh nào bị che mất khi em đo viền quanh bàn mới?'},
   {place: 'home', q: 'Từ 4 viên gạch vuông cạnh 30 cm, ghép thành hình vuông 2×2 hay ghép hàng dài 1×4 có chu vi nhỏ hơn?'},
   {place: 'road', q: 'Hai mảnh vườn vuông cạnh 5 m liền kề chung 1 bờ rào ở giữa: cả khu vườn cần rào bao nhiêu mét lưới xung quanh?'},
   {place: 'road', q: 'Quan sát 3 ô đỗ xe chữ nhật xếp song song liền nhau: cần kẻ mấy vạch dài chia ranh giới (tính cả 2 mép ngoài)?'},
   {place: 'school', q: 'Ghép 3 tấm bảng ghim hình vuông cạnh 1 m thành 1 hàng ngang trên tường lớp: cần bao nhiêu mét dây trang trí viền ngoài?'},
   {place: 'school', q: 'Một tờ giấy hình chữ nhật bị cắt đôi thành 2 hình vuông bằng nhau: tổng chu vi của 2 hình vuông mới tăng thêm bao nhiêu so với tờ giấy ban đầu?'},
  ],
 },

 'LOG-4-2': {
  opening: 'Xếp một hình vuông bằng 4 que. Xếp thêm hình vuông thứ hai sát cạnh hình đầu để dùng chung một que. Em phải lấy thêm mấy que?',
  coreIdea: 'Đếm riêng hình đầu. Sau đó tìm xem mỗi lần nối thêm một hình cần thêm bao nhiêu que.',
  svg: wrapSvg('Tách “Hình 1” + “Phần thêm mới mỗi bước” → Công thức tức thì',
   '<rect x="30" y="64" width="740" height="150" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="50" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 1: Dãy hình vuông bằng que — hình đầu 4 que, mỗi hình sau +3 que</text>' +
   '<g transform="translate(56,112)">' +
   '<rect x="0" y="0" width="70" height="70" fill="none" stroke="#244d3e" stroke-width="5"/>' +
   '<text x="10" y="92" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Hình 1: 4</text>' +
   '<polyline points="70,0 140,0 140,70 70,70" fill="none" stroke="#c85a32" stroke-width="5"/>' +
   '<text x="82" y="92" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">+ 3 que</text>' +
   '<polyline points="140,0 210,0 210,70 140,70" fill="none" stroke="#4c74a0" stroke-width="5"/>' +
   '<text x="152" y="92" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1e446b">+ 3 que</text>' +
   '<polyline points="210,0 280,0 280,70 210,70" fill="none" stroke="#c85a32" stroke-width="5"/>' +
   '<text x="222" y="92" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">+ 3 que</text>' +
   '</g>' +
   '<rect x="380" y="108" width="368" height="90" rx="10" fill="#244d3e"/>' +
   '<text x="398" y="135" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#d9ecc4">Quy tắc chung cho n hình vuông:</text>' +
   '<text x="398" y="162" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">Số que = 1 + 3 × n  (hay 4 + 3 × (n−1))</text>' +
   '<text x="398" y="186" font-family="Arial,sans-serif" font-size="13.5" fill="#d9ecc4">Ngược lại: 31 que → (31 − 1) : 3 = 10 hình ✓</text>' +
   '<rect x="30" y="230" width="740" height="152" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="50" y="258" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Ví dụ 2: Dải 5 tam giác liền cạnh — hình đầu 3 que, mỗi tam giác sau +2 que</text>' +
   '<g transform="translate(56,274)">' +
   '<polygon points="0,70 40,0 80,70" fill="none" stroke="#244d3e" stroke-width="4"/>' +
   '<polyline points="40,0 120,0 80,70" fill="none" stroke="#c85a32" stroke-width="4"/>' +
   '<polyline points="120,0 160,70 80,70" fill="none" stroke="#4c74a0" stroke-width="4"/>' +
   '<polyline points="120,0 200,0 160,70" fill="none" stroke="#c85a32" stroke-width="4"/>' +
   '<polyline points="200,0 240,70 160,70" fill="none" stroke="#4c74a0" stroke-width="4"/>' +
   '<text x="24" y="54" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">1</text>' +
   '<text x="75" y="28" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">2</text>' +
   '<text x="115" y="54" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">3</text>' +
   '<text x="155" y="28" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">4</text>' +
   '<text x="195" y="54" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">5</text>' +
   '</g>' +
   '<rect x="348" y="274" width="400" height="86" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="366" y="302" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#7c4d14">Tam giác 1: 3 que (hay 1 que gốc + 2)</text>' +
   '<text x="366" y="326" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#7c4d14">4 tam giác sau: mỗi hình thêm 2 que → 4 × 2 = 8</text>' +
   '<text x="366" y="350" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#244d3e">Tổng 5 tam giác: 3 + 8 = 11 que ✓</text>'
  ),
  imageWhy: 'Hình vuông đầu dùng 4 que. Hình vuông tiếp theo dùng chung một cạnh với hình trước nên chỉ cần 3 que mới.',
  check: ['Em dùng que tính xếp 3 hình vuông liền nhau thành một hàng. Mỗi cạnh dùng 1 que. Hai hình kề nhau dùng chung 1 que. Em cần tất cả mấy que?', 'Có hai lần nối thêm. Vậy cần 4 + 3 + 3 = 10 que.'],
  applications: {
   math: [
    'Tìm công thức tổng quát của dãy hình trực quan (Visual Patterns) và dãy số cách đều.',
    'Tủ bài quen thuộc của đề thi Kangaroo, TIMO, Ams, Archimedes và vòng Tăng tốc Olympia.',
   ],
   realWorld: [
    'Tính số thanh sắt cần hàn cho cầu giàn tam giác, hàng rào lưới hoặc khung kệ sách nhiều tầng.',
    'Ước lượng số cọc và số đoạn dây khi kéo thêm nhịp rào mới.',
   ],
  },
  lessons: [
   {
    title: 'Đếm que đầu rồi đếm phần lặp lại',
    body:
     'Nhiều bạn hay nhầm giữa nhân với n và nhân với (n − 1). Có một cách nhìn còn sạch hơn nữa:\n' +
     '• Với dãy hình vuông nối cạnh: Tách riêng 1 que dựng đứng ở đầu trái. Khi đó MỖI hình vuông đều cần đúng 3 que (trên, phải, dưới)!\n' +
     '• Vậy n hình vuông luôn cần: 1 + 3 × n que.\n' +
     '• Với dải tam giác: Tách riêng 1 que mép đầu, mỗi tam giác cần thêm đúng 2 que → n tam giác cần 1 + 2 × n que.',
    example:
     'Xếp 5 tam giác thành dải liền cạnh:\n' +
     '• Áp dụng công thức 1 + 2 × n: 1 + 2 × 5 = 11 que.\n' +
     '• Kiểm tra trực tiếp từng bước: 3 → 5 → 7 → 9 → 11 (khớp hoàn toàn!).',
    trap:
     'Sai: Thấy 1 hình vuông cần 4 que liền nhân 4 × 10 = 40 que cho 10 hình vuông nối liền.\n' +
     'Đúng: Từ hình thứ 2 trở đi dùng chung 1 cạnh với hình cũ nên chỉ thêm 3 que/hình → 1 + 3 × 10 = 31 que.',
   },
   {
    title: 'Ví dụ mẫu bài ngược: Biết tổng số que → Tìm số hình',
    body:
     'Khi đề cho tổng số que và hỏi có bao nhiêu hình vuông/tam giác, công thức “1 + bước × n” biến bài khó thành phép lần ngược 2 dòng:',
    example:
     'Ví dụ: Một dãy hình vuông liền cạnh dùng hết 31 que. Có mấy hình vuông đơn vị trong dãy?\n' +
     '• Bước 1: Đặt riêng que dọc ngoài cùng bên trái. Em còn 31 − 1 = 30 que.\n' +
     '• Bước 2: Mỗi ô cần thêm một que trên, một que dưới và một que bên phải. Vậy có 30 : 3 = 10 ô vuông.\n' +
     '• Kiểm tra xuôi: Hình 1 tốn 4 que + 9 hình sau tốn 9 × 3 = 27 que → 4 + 27 = 31 que ✓.',
    trap:
     'Sai: Dùng công thức 4 + 3 × (n − 1) rồi tính (31 − 4) : 3 = 9 xong chốt luôn đáp án 9 hình (quên cộng lại hình đầu tiên!).\n' +
     'Đúng: 9 chỉ là số hình THÊM VÀO, tổng số hình phải là 9 + 1 = 10 hình.',
   },
   {
    title: 'Kiểm tra quy luật trên ít nhất 3 bước đầu tiên',
    body:
     'Mỗi hàng mới của chiếc cầu thang có nhiều hơn hàng ngay trên nó 1 ô. Hãy phân biệt số ô của riêng một hàng với số ô của cả hình.\n' +
     '• Đếm riêng từng hàng từ trên xuống, em được 1, 2, 3, 4 ô. Dãy này mỗi lần tăng 1.\n' +
     '• Đếm cả hình sau mỗi lần thêm một hàng, em được 1, 3, 6, 10 ô. Tổng tăng lần lượt 2, 3, 4 ô vì em thêm nguyên một hàng.',
    example:
     'Hàng thứ ba có mấy ô? Có 3 ô. Cả ba hàng có mấy ô? Có 1 + 2 + 3 = 6 ô. Thêm hàng thứ tư có 4 ô thì cả hình có 6 + 4 = 10 ô.',
    trap:
     'Nếu hàng mới có thêm 1 ô so với hàng trước, có phải cả hình cũng chỉ tăng 1 ô không?\n' +
     'Thử từ hai hàng sang ba hàng. Cả hình tăng từ 3 lên 6 ô, tức là thêm cả 3 ô của hàng thứ ba.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Xếp 6 chiếc ghế băng sát thành 1 hàng (2 đầu ghế nối chung 1 chân cột): cần bao nhiêu chân cột tất cả?'},
   {place: 'home', q: 'Bố xếp hàng gạch bậc thang trước cửa: bậc 1 có 1 viên, bậc 2 có 2 viên, bậc 3 có 3 viên, bậc 4 có 4 viên. Tổng cộng bao nhiêu viên?'},
   {place: 'road', q: 'Nhìn lan can cầu hình tam giác nối tiếp nhau. Nếu có 10 tam giác liền cạnh thì mặt bên lan can gồm bao nhiêu thanh thép?'},
   {place: 'road', q: 'Hàng rào có 1 nhịp cần 2 cột, mỗi nhịp nối tiếp chỉ cần thêm 1 cột: 12 nhịp hàng rào cần bao nhiêu cột?'},
   {place: 'school', q: 'Nếu dùng que tính xếp 8 hình vuông nối liền 1 hàng trong giờ Thủ công, em cần chuẩn bị bao nhiêu que?'},
   {place: 'school', q: 'Ghép 5 bàn đơn thành 1 dãy dài để họp nhóm: mỗi đầu bàn ngồi 1 bạn, mỗi cạnh dọc ngồi 1 bạn/bàn — cả dãy ngồi được bao nhiêu bạn?'},
  ],
 },

 'LOG-4-3': {
  opening: 'Em dùng các thẻ 1, 2, 3 để ghép số có hai chữ số khác nhau. Giữ thẻ 1 ở hàng chục, em có thể đặt thẻ nào ở hàng đơn vị?',
  coreIdea: 'Đếm các số theo từng nhóm có cùng chữ số hàng chục. Trong mỗi nhóm, thử hết các chữ số hàng đơn vị được phép dùng.',
  svg: wrapSvg('Khóa 1 vị trí quan trọng trước → Tách trường hợp rời nhau rồi cộng',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: Số có hai chữ số khác nhau từ {2, 4, 6}</text>' +
   '<rect x="48" y="112" width="318" height="58" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="64" y="136" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">TH1 — Khóa hàng chục = 2</text>' +
   '<text x="64" y="158" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">Đơn vị ∈ {4, 6} → 24, 26  (2 số)</text>' +
   '<rect x="48" y="182" width="318" height="58" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="64" y="206" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">TH2 — Khóa hàng chục = 4</text>' +
   '<text x="64" y="228" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">Đơn vị ∈ {2, 6} → 42, 46  (2 số)</text>' +
   '<rect x="48" y="252" width="318" height="58" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="64" y="276" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">TH3 — Khóa hàng chục = 6</text>' +
   '<text x="64" y="298" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">Đơn vị ∈ {2, 4} → 62, 64  (2 số)</text>' +
   '<rect x="48" y="322" width="318" height="42" rx="10" fill="#244d3e"/>' +
   '<text x="72" y="348" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#ffffff">Tổng: 2 + 2 + 2 = 6 số (3 × 2) ✓</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Số CHẴN 2 cs khác nhau từ {1,2,3,4}</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">Ưu tiên khóa HÀNG ĐƠN VỊ (phải chẵn: 2 hoặc 4)</text>' +
   '<rect x="426" y="132" width="322" height="80" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="442" y="158" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#8a3f15">TH1 — Tận cùng là 2 ( _ 2 )</text>' +
   '<text x="442" y="182" font-family="Arial,sans-serif" font-size="14" fill="#8a3f15">Chục chọn từ {1, 3, 4} (khác 2)</text>' +
   '<text x="442" y="203" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#244d3e">→ 12, 32, 42  (3 số)</text>' +
   '<rect x="426" y="226" width="322" height="80" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="252" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1e446b">TH2 — Tận cùng là 4 ( _ 4 )</text>' +
   '<text x="442" y="276" font-family="Arial,sans-serif" font-size="14" fill="#2c537d">Chục chọn từ {1, 2, 3} (khác 4)</text>' +
   '<text x="442" y="297" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#244d3e">→ 14, 24, 34  (3 số)</text>' +
   '<rect x="426" y="320" width="322" height="44" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="476" y="348" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#7c4d14">Tổng cộng: 3 + 3 = 6 số ✓</text>'
  ),
  imageWhy: 'Với 2, 4, 6 và hai chữ số khác nhau, hàng chục là 2 thì chỉ ghép được 24 và 26. Làm tương tự khi hàng chục là 4 hoặc 6.',
  check: ['Dùng các chữ số 2, 4, 6 để viết số có hai chữ số khác nhau. Vì sao em không được viết 22?', '22 dùng chữ số 2 hai lần. Đề yêu cầu hai chữ số khác nhau.'],
  applications: {
   math: [
    'Từ ba thẻ 2, 4, 6, lập số có hai chữ số khác nhau. Viết hết các số bắt đầu bằng 2 rồi chuyển sang 4 và cuối cùng là 6.',
    'Chìa khóa xử lý các câu đếm nhanh không sót trong kỳ thi Kangaroo, TIMO và Olympia.',
   ],
   realWorld: [
    'Tạo mã PIN, mật khẩu số hoặc ghép lịch trực nhật theo nhóm không bị trùng lặp.',
    'Phân chia tổ đội thi đấu vòng tròn sao cho mọi cặp đội gặp nhau đúng 1 lần.',
   ],
  },
  lessons: [
   {
    title: 'Hai nguyên tắc vàng: “Không trùng” và “Không sót”',
    body:
     'Khi chia một bài đếm thành các trường hợp nhỏ (TH1, TH2, TH3…), bảng chia của em đạt chuẩn khi thỏa 2 điều:\n' +
     '• Không trùng: Không có đáp án nào nằm ở cả TH1 lẫn TH2 (ví dụ TH1 đuôi 2, TH2 đuôi 4 → hoàn toàn tách biệt!).\n' +
     '• Không sót: Mọi đáp án hợp lệ đều rơi vào đúng một trường hợp.\n' +
     '• Thứ tự khóa: Nếu mọi vị trí bình đẳng thì khóa từ trái sang phải; nếu có vị trí mang điều kiện (chẵn, lẻ, chia hết 5) thì khóa vị trí đó ĐẦU TIÊN.',
    example:
     'Chọn 2 số từ {1, 2, 3} để ghép thành một cặp không tính thứ tự:\n' +
     '• TH1 (số nhỏ là 1): (1, 2), (1, 3) → 2 cặp.\n' +
     '• TH2 (số nhỏ là 2): (2, 3) → 1 cặp.\n' +
     '• Tổng: 2 + 1 = 3 cặp (12, 13, 23).',
    trap:
     'Sai: Quên đọc cụm từ “khác nhau” nên tính luôn cả 22, 44, 66.\n' +
     'Đúng: Gạch chân ngay chữ “khác nhau” (nếu có) — chọn xong chữ số đầu thì gạch nó khỏi kho trước khi chọn chữ số sau!',
   },
   {
    title: 'Ví dụ mẫu: Lập số chẵn 2 chữ số khác nhau từ {1, 2, 3, 4}',
    body:
     'Xem cách khóa hàng đơn vị trước giúp bài toán trở nên siêu sạch và không phải ngồi thử từng số:',
    example:
     'Ví dụ: Có mấy số chẵn có 2 chữ số khác nhau lập từ các chữ số 1, 2, 3, 4?\n' +
     '• Vì là số chẵn nên chữ số hàng đơn vị chỉ có thể là 2 hoặc 4.\n' +
     '• TH1 (Hàng đơn vị = 2): Hàng chục chọn 1 trong 3 chữ số còn lại {1, 3, 4} → có 3 số (12, 32, 42).\n' +
     '• TH2 (Hàng đơn vị = 4): Hàng chục chọn 1 trong 3 chữ số còn lại {1, 2, 3} → có 3 số (14, 24, 34).\n' +
     '• Tổng số lượng = 3 + 3 = 6 số.\n' +
     '• Tính nhanh bằng quy tắc nhân: 2 cách chọn đơn vị × 3 cách chọn chục = 6 số ✓.',
    trap:
     'Sai: Chọn hàng chục trước (4 cách) rồi thấy hàng đơn vị có lúc còn 1 số chẵn, có lúc còn 2 số chẵn → rối và nhân sai!\n' +
     'Đúng: Luôn chọn vị trí CÓ RÀNG BUỘC (hàng đơn vị chẵn) trước.',
   },
   {
    title: 'Phân biệt nhanh: Khi nào nhân, khi nào chia 2?',
    body:
     'Hai tình huống dễ nhầm nhất ở lớp 4:\n' +
     '• Lập SỐ 2 chữ số (12 khác 21): Thứ tự CÓ quan trọng → KHÔNG chia 2 (3 × 2 = 6 số).\n' +
     '• Chọn CẶP bạn bắt tay / chọn 2 số (cặp {1,2} giống {2,1}): Thứ tự KHÔNG quan trọng → đếm từng cặp viết số nhỏ trước, hoặc nhân xong rồi chia 2!',
    example:
     'Chọn 1 trong 3 bút và 1 trong 2 vở: 2 nhóm khác loại nên không thể trùng → 3 × 2 = 6 cách.',
    trap:
     'Sai: Chọn 2 bạn từ 3 bạn An, Bình, Chi đi trực nhật rồi nhân 3 × 2 = 6 cặp.\n' +
     'Đúng: (An, Bình) và (Bình, An) là cùng 1 cặp nên chỉ có 6 : 2 = 3 cặp!',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Từ 3 thẻ số 1, 3, 5, em lập được bao nhiêu số có 2 chữ số khác nhau?'},
   {place: 'home', q: 'Có 4 quyển truyện khác nhau, em chọn 2 quyển mang về quê chơi. Có bao nhiêu cách chọn cặp truyện?'},
   {place: 'road', q: 'Khóa vali 2 vòng số chỉ dùng các số 2, 4, 6 (cho phép lặp số): có mấy mật mã có thể thử?'},
   {place: 'road', q: 'Quán trà sữa có 3 loại trà và 2 loại topping: chọn 1 trà + 1 topping có bao nhiêu lựa chọn?'},
   {place: 'school', q: 'Trong 4 bạn cùng bàn, cô chọn 1 bạn làm tổ trưởng và 1 bạn làm tổ phó: vì sao số cách là 4 × 3 = 12 (không chia 2)?'},
   {place: 'school', q: 'Từ các số 1, 2, 3, 5 lập được bao nhiêu số lẻ có 2 chữ số khác nhau?'},
  ],
 },

 'LOG-4-4': {
  opening: 'Em tìm một số trong các số 12, 15, 18. Số ấy chẵn và chia hết cho 4. Chỉ riêng điều kiện chẵn đã giúp em loại được số nào?',
  coreIdea: 'Ghi các số có thể chọn. Sau mỗi điều kiện, gạch đi những số không phù hợp.',
  svg: wrapSvg('Kỹ thuật thám tử lớp 4: Phễu lọc số & Trục thứ tự',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: 10 &lt; n &lt; 20, chia hết 3 và 4</text>' +
   '<rect x="52" y="114" width="310" height="46" rx="10" fill="#ffffff" stroke="#85a68c" stroke-width="1.5"/>' +
   '<text x="66" y="142" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">Miền gốc: 11, 12, 13, 14, 15, 16, 17, 18, 19</text>' +
   '<text x="112" y="182" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">↓ Lọc mạnh nhất: Chia hết cho 4</text>' +
   '<rect x="78" y="196" width="258" height="46" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="114" y="224" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">Chỉ còn: 12, 16</text>' +
   '<text x="112" y="264" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">↓ Lọc tiếp: Chia hết cho 3</text>' +
   '<rect x="108" y="278" width="198" height="50" rx="10" fill="#244d3e"/>' +
   '<text x="140" y="309" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#ffffff">Chốt: n = 12 ✓</text>' +
   '<text x="64" y="358" font-family="Arial,sans-serif" font-size="13.5" fill="#355849">Kiểm lại: 10 &lt; 12 &lt; 20, 12:3=4, 12:4=3!</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Ba bạn giữ 3 thẻ {2, 4, 6}</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">Manh mối: Mai lớn nhất · Thẻ An &gt; Thẻ Vy</text>' +
   '<rect x="428" y="132" width="318" height="60" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="444" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Bước 1 (Chốt mạnh nhất): Mai lớn nhất</text>' +
   '<text x="444" y="179" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#2f855a">→ Mai = 6 (gạch thẻ 6 khỏi kho!)</text>' +
   '<rect x="428" y="206" width="318" height="60" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="444" y="230" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Bước 2: Kho chỉ còn {2, 4} và An &gt; Vy</text>' +
   '<text x="444" y="253" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1e446b">→ An = 4, Vy = 2</text>' +
   '<rect x="428" y="284" width="94" height="58" rx="10" fill="#f7efdd" stroke="#b3823d"/>' +
   '<text x="452" y="308" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#7c4d14">Vy</text>' +
   '<text x="466" y="330" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#7c4d14">2</text>' +
   '<text x="530" y="318" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">&lt;</text>' +
   '<rect x="548" y="284" width="94" height="58" rx="10" fill="#244d3e"/>' +
   '<text x="576" y="308" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#d9ecc4">An ✓</text>' +
   '<text x="588" y="330" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">4</text>' +
   '<text x="650" y="318" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">&lt;</text>' +
   '<rect x="668" y="284" width="78" height="58" rx="10" fill="#edf5e3" stroke="#477659"/>' +
   '<text x="692" y="308" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Mai</text>' +
   '<text x="700" y="330" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">6</text>'
  ),
  imageWhy: 'Giữa 10 và 20, chỉ có 12 và 16 chia hết cho 4. Kiểm tra tiếp phép chia cho 3 thì còn 12.',
  check: ['Tìm một số lớn hơn 10, bé hơn 20, chia hết cho cả 3 và 4. Vì sao em loại 16 dù số đó chia hết cho 4?', '16 chia cho 3 được 5 và dư 1. Đề yêu cầu chia hết cho cả 3 và 4.'],
  applications: {
   math: [
    'Giải các bài tìm số theo tính chất chia hết, bài xếp thứ tự và bài suy luận logic lớp 4–5.',
    'Kỹ năng tốc chiến cho các câu Logic Puzzle trong đề thi Ams, Archimedes, Kangaroo và vòng Khởi động Olympia.',
   ],
   realWorld: [
    'Lọc thông tin để tìm đúng đối tượng (chọn sách, tìm đồ thất lạc, chọn lịch hẹn phù hợp mọi thành viên).',
    'Chơi thành thạo Sudoku, Wordle, cờ suy luận và các trò chơi trinh thám tư duy.',
   ],
  },
  lessons: [
   {
    title: 'Thứ tự xử lý manh mối của thám tử giỏi',
    body:
     'Đừng bao giờ đọc manh mối nào làm luôn manh mối đó một cách máy móc! Hãy ưu tiên theo thứ tự sức mạnh:\n' +
     '• Hạng 1 (Manh mối khẳng định / cực trị): “Mai lớn nhất”, “Bình giữ số 6” → Chốt ngay lập tức và gạch giá trị đó khỏi kho.\n' +
     '• Hạng 2 (Manh mối thu hẹp mạnh): “chia hết cho 4”, “số lẻ” → Gạch phần lớn ứng viên ngay lập tức.\n' +
     '• Hạng 3 (Manh mối so sánh / phủ định): “An > Vy”, “không phải 3” → Xử lý khi kho chỉ còn 2–3 lựa chọn.',
    example:
     'Trong {1, 3, 6}, tìm số vừa lẻ vừa lớn hơn 2:\n' +
     '• Lọc lẻ → gạch 6, còn {1, 3}.\n' +
     '• Lọc > 2 → gạch 1, chốt 3 ✓.',
    trap:
     'Sai: Quên gạch bỏ giá trị đã dùng (ví dụ đã gán Mai = 6 nhưng vẫn xét 6 cho An).\n' +
     'Đúng: Mỗi thẻ/mỗi vị trí chỉ dùng 1 lần — chốt ai là gạch ngay số đó khỏi danh sách!',
   },
   {
    title: 'Ví dụ mẫu kết hợp 2 điều kiện chia hết & xếp thứ tự',
    body:
     'Khi gặp bài toán có cả manh mối số học lẫn manh mối thứ tự, hãy rèn thói quen viết sơ đồ trục nhỏ từ bé đến lớn:',
    example:
     'Ví dụ: Ba bạn An, Mai, Vy mỗi người giữ một thẻ khác nhau từ {2, 4, 6}. Mai có thẻ lớn nhất. Thẻ An lớn hơn thẻ Vy. Hỏi thẻ An ghi số mấy?\n' +
     '• Bước 1: Viết kho thẻ {2, 4, 6}.\n' +
     '• Bước 2: “Mai có thẻ lớn nhất” → Mai = 6. Kho còn {2, 4}.\n' +
     '• Bước 3: “Thẻ An lớn hơn thẻ Vy” với kho {2, 4} → An = 4, Vy = 2.\n' +
     '• Kiểm tra đủ 3 điều kiện: 3 thẻ khác nhau (2, 4, 6); Mai (6) lớn nhất; An (4) > Vy (2) → Chốt An = 4 ✓.',
    trap:
     'Sai: Đọc vội “Thẻ An lớn hơn thẻ Vy” liền đoán An = 6 mà quên câu “Mai có thẻ lớn nhất”.\n' +
     'Đúng: Phải đọc HẾT mọi manh mối trước khi chốt đáp án, và kiểm lại đủ tất cả manh mối ở bước cuối.',
   },
   {
    title: 'Mẹo đọc chính xác cụm từ so sánh & khoảng số',
    body:
     'Nhiều câu logic đánh lừa chỉ bằng 1 chữ nhỏ:\n' +
     '• “Lớn hơn 10, nhỏ hơn 20” → chỉ xét 11 đến 19 (KHÔNG lấy 10 và 20).\n' +
     '• “Không lớn hơn 6” → có thể nhỏ hơn HOẶC BẰNG 6 (≤ 6).\n' +
     '• “Mỗi người một thẻ khác nhau” → bắt buộc 1-đổi-1, không ai trùng ai.',
    example:
     'Số lớn hơn 10, nhỏ hơn 20, chia hết cho 3 và 4: chỉ duy nhất 12 thỏa (20 chia hết 4 nhưng không nhỏ hơn 20 và không chia hết 3).',
    trap:
     'Sai: Gặp “không nhỏ hơn 4” lại bỏ mất số 4.\n' +
     'Đúng: “Không nhỏ hơn 4” nghĩa là ≥ 4 (bao gồm cả 4!).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Trong 3 cốc Đỏ, Xanh, Vàng đựng nước lọc, sữa và nước cam: cốc Đỏ không đựng sữa, cốc Xanh đựng nước lọc. Cốc Vàng đựng gì?'},
   {place: 'home', q: 'Ba anh em Minh, Nam, Quang có tuổi là 6, 9, 12. Quang nhỏ tuổi nhất, Nam lớn hơn Minh. Minh mấy tuổi?'},
   {place: 'road', q: 'Tìm biển số phòng nằm giữa 20 và 30, là số chẵn và chia hết cho 3 (gợi ý: chỉ có 1 số duy nhất!).'},
   {place: 'road', q: 'Khi chọn mua một đôi giày có giá dưới 300 nghìn, màu tối và đúng cỡ 35: em đang dùng đúng kỹ năng gì để loại các đôi khác?'},
   {place: 'school', q: 'Ba bạn chạy thi về đích 1, 2, 3: Lan không về nhất, Hoa về trước Lan, Bình về cuối cùng. Ai về nhất?'},
   {place: 'school', q: 'Một số nhỏ hơn 25, vừa chia hết cho 5 vừa chia hết cho 4 (khác 0). Đó là số nào?'},
  ],
 },

 'LOG-4-5': {
  opening: 'Lan cho bạn một nửa số thẻ, rồi cho thêm 2 thẻ và còn 6 thẻ. Ngay trước khi cho thêm 2 thẻ, Lan còn bao nhiêu thẻ?',
  coreIdea: 'Sau mỗi lần cho thẻ, số thẻ còn lại thay đổi. Hãy ghi riêng số thẻ trước và sau từng lần cho.',
  svg: wrapSvg('Suy ngược đa chặng kiểu Ams & Archimedes (Tách từng lượt!)',
   '<rect x="30" y="64" width="740" height="108" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="90" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ: Minh cho Tuấn 1/2 + 2 thẻ; rồi cho Hùng 1/2 còn lại + 1 thẻ → còn 5 thẻ</text>' +
   '<rect x="48" y="106" width="142" height="50" rx="10" fill="#244d3e"/>' +
   '<text x="72" y="137" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">Đầu = 28</text>' +
   '<text x="198" y="126" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#2f664b">Lượt 1: −1/2 rồi −2</text>' +
   '<text x="234" y="146" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">───→</text>' +
   '<rect x="328" y="106" width="142" height="50" rx="10" fill="#ffffff" stroke="#477659" stroke-width="2"/>' +
   '<text x="350" y="137" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Sau L1 = 12</text>' +
   '<text x="478" y="126" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#2f664b">Lượt 2: −1/2 rồi −1</text>' +
   '<text x="514" y="146" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">───→</text>' +
   '<rect x="610" y="106" width="140" height="50" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="644" y="137" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#7c4d14">Cuối = 5</text>' +
   '<rect x="30" y="188" width="355" height="194" rx="14" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="48" y="216" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#8a3f15">Gỡ ngược Lượt 2 (cho Hùng)</text>' +
   '<text x="48" y="246" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Cộng lại 1 thẻ cho thêm:</text>' +
   '<text x="66" y="270" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">5 + 1 = 6 thẻ  (ứng 1/2 sau L1)</text>' +
   '<text x="48" y="302" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Nhân 2 ra lượng sau Lượt 1:</text>' +
   '<text x="66" y="328" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#244d3e">6 × 2 = 12 thẻ ✓</text>' +
   '<text x="48" y="362" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#9a4a12">Luôn cộng phần lẻ TRƯỚC rồi mới nhân mẫu!</text>' +
   '<rect x="405" y="188" width="365" height="194" rx="14" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>' +
   '<text x="424" y="216" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1e446b">Gỡ ngược Lượt 1 (cho Tuấn)</text>' +
   '<text x="424" y="246" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Cộng lại 2 thẻ cho thêm:</text>' +
   '<text x="442" y="270" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">12 + 2 = 14 thẻ  (ứng 1/2 ban đầu)</text>' +
   '<text x="424" y="302" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Nhân 2 ra số thẻ ban đầu:</text>' +
   '<text x="442" y="328" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#244d3e">14 × 2 = 28 thẻ ✓</text>' +
   '<text x="424" y="362" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">Thử xuôi: 28→(−14−2)=12→(−6−1)=5 ✓</text>'
  ),
  imageWhy: 'Cuối cùng còn 5 thẻ. Cộng trả 1 rồi gấp đôi được 12 thẻ trước lần cho thứ hai. Cộng trả 2 rồi gấp đôi được 28 thẻ ban đầu.',
  check: ['Minh có 28 thẻ. Lần đầu Minh cho đi một nửa số thẻ và thêm 2 thẻ. Lần sau Minh cho đi một nửa số còn lại và thêm 1 thẻ. Minh còn mấy thẻ sau mỗi lần cho?', 'Lần đầu Minh cho 14 + 2 = 16 thẻ, còn 12. Lần sau cho 6 + 1 = 7 thẻ, còn đúng 5.'],
  applications: {
   math: [
    'Tủ bài trọng tâm trong đề thi vào lớp 6 Ams, Archimedes, Ngôi Sao, Cầu Giấy và Lương Thế Vinh.',
    'Lan cho bạn một nửa số kẹo rồi cho thêm 2 cái, còn 5 cái. Trước khi cho thêm, Lan còn 7 cái. Vậy lúc đầu Lan có 14 cái.',
   ],
   realWorld: [
    'Truy ngược số lượng hàng hóa, nguyên liệu hoặc ngân sách qua nhiều đợt phân bổ nối tiếp.',
    'Giải các bài toán chia tài sản, chia nước qua nhiều bình hoặc tính số trang sách đọc nhiều ngày.',
   ],
  },
  lessons: [
   {
    title: 'Công thức bóc từng lượt cho dạng “cho a/b rồi thêm/bớt k”',
    body:
     'Nếu lượt sau tính trên phần còn lại, em không thể cộng ngay hai phân số (ví dụ cộng 1/2 + 1/2 = 1!). Nhớ rằng mỗi lượt có ĐƠN VỊ GỐC KHÁC NHAU (“1/2 số còn lại” nhỏ hơn nhiều so với “1/2 số ban đầu”!).\n' +
     '• Bước 1: Chia đề bài thành từng lượt rõ ràng: [Đầu] → Lượt 1 → [Sau L1] → Lượt 2 → [Cuối].\n' +
     '• Bước 2: Đứng ở [Cuối], gỡ Lượt 2 bằng đúng 2 thao tác: (a) Đảo phần lẻ (+k nếu đã cho thêm k, −k nếu đã nhận thêm k); (b) Quy đổi phần còn lại = 1 − a/b để tìm [Sau L1].\n' +
     '• Bước 3: Lặp y hệt để gỡ Lượt 1 từ [Sau L1] về [Đầu], rồi chạy xuôi kiểm tra.',
    example:
     'An cho 1/3 số nhãn rồi cho thêm 4 nhãn thì còn 12 nhãn:\n' +
     '• Đảo cho thêm 4: 12 + 4 = 16 nhãn.\n' +
     '• 16 nhãn ứng với 1 − 1/3 = 2/3 ban đầu.\n' +
     '• Ban đầu có: 16 : 2 × 3 = 24 nhãn. Thử xuôi: 24 − 8 − 4 = 12 ✓.',
    trap:
     'Sai: Nhân 2 trước rồi mới cộng 1 ở Lượt 2 của bài Minh (5 × 2 + 1 = 11 thay vì (5 + 1) × 2 = 12!).\n' +
     'Đúng: “Cho thêm 1” xảy ra SAU “cho 1/2”, nên khi đi ngược phải CỘNG 1 TRƯỚC rồi mới NHÂN 2!',
   },
   {
    title: 'Ví dụ mẫu phân biệt “Cho thêm vào” và “Lấy thêm ra”',
    body:
     'Hãy đọc cực kỹ động từ ở phần lẻ, vì “lấy ra nửa hộp rồi THÊM 5 viên vào hộp” ngược dấu hoàn toàn với “cho đi nửa số thẻ rồi CHO THÊM 2 thẻ”:',
    example:
     'Ví dụ A (Thêm VÀO hộp): Một hộp bi lấy ra 1/2 số bi rồi bỏ thêm 5 viên vào hộp thì có 17 viên.\n' +
     '• Vì 5 viên được BỎ THÊM VÀO hộp → Đi ngược phải TRỪ 5: 17 − 5 = 12 viên (= 1/2 lúc đầu).\n' +
     '• Ban đầu có: 12 × 2 = 24 viên. Thử xuôi: 24 : 2 + 5 = 17 ✓.\n\n' +
     'Ví dụ B (Đọc thêm sách = giảm phần chưa đọc): Lan đọc 1/4 số trang ngày 1, ngày 2 đọc thêm 12 trang thì còn 30 trang chưa đọc.\n' +
     '• 12 trang đọc thêm làm GIẢM số trang chưa đọc → Đi ngược phải CỘNG 12: 30 + 12 = 42 trang (= 3/4 sách).\n' +
     '• Tổng số trang sách = 42 : 3 × 4 = 56 trang. Thử xuôi: 56 − 14 − 12 = 30 ✓.',
    trap:
     'Sai: Thấy chữ “đọc thêm 12 trang” liền lấy 30 − 12 = 18 trang!\n' +
     'Đúng: 30 là số trang CHƯA ĐỌC (còn lại); trước khi đọc 12 trang, số trang chưa đọc phải NHIỀU HƠN: 30 + 12 = 42.',
   },
   {
    title: 'Kiểm tra số ban đầu bằng cách làm lại từng lượt',
    body:
     'Sau khi tính ngược, em có thể kiểm tra bằng chính các dữ kiện của bài.\n' +
     '• Bắt đầu với số X vừa tìm. Viết số còn lại sau từng lần cho hoặc nhận.\n' +
     '• So từng lượt với đề, nhất là chỗ ghi một phần của số còn lại. Cuối cùng, xem em có trả lời đúng câu hỏi không.',
    example:
     'Minh có 28 viên bi. Minh cho Tuấn nửa số bi và thêm 2 viên, tức 14 + 2 = 16 viên. Minh còn 12 viên. Minh cho Hùng nửa số còn lại và thêm 1 viên, tức 6 + 1 = 7 viên. Cuối cùng Minh còn 12 − 7 = 5 viên.',
    trap:
     'Sai: Quên đổi mẫu số khi phân số là 1/4 (lại chia cho 1 thay vì chia cho tử số phần còn lại là 3).\n' +
     'Đúng: Đọc 1/4 thì còn 3/4 → phải CHIA 3 rồi NHÂN 4.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Mẹ lấy 1/2 số cam trong rổ ép nước rồi lấy thêm 2 quả cho em ăn thì trong rổ còn 4 quả. Ban đầu rổ có mấy quả cam?'},
   {place: 'home', q: 'Bình nước đầy bị rót ra 1/3 bình, sau đó rót thêm 2 cốc nữa thì còn lại 6 cốc. Cả bình ban đầu chứa mấy cốc?'},
   {place: 'road', q: 'Một xe tải chở dưa ghé chợ 1 bán nửa số dưa và 2 quả, ghé chợ 2 bán nửa số còn lại và 1 quả thì vừa hết (còn 0 quả). Ban đầu xe chở mấy quả?'},
   {place: 'road', q: 'Một người đi bộ hết 1/4 quãng đường rồi đi thêm 3 km nữa thì còn 9 km mới tới nơi. Cả quãng đường dài mấy km?'},
   {place: 'school', q: 'Thư viện cho lớp 4A mượn 1/2 số sách truyện, rồi cô thủ thư cất thêm 4 quyển mới lên kệ thì kệ có 19 quyển. Lúc đầu kệ có mấy quyển?'},
   {place: 'school', q: 'Minh làm 1/3 số bài tập buổi sáng, buổi chiều làm thêm 6 bài thì còn 10 bài chưa làm. Minh có tất cả mấy bài tập?'},
  ],
 },

 'LOG-4-6': {
  opening: 'Dùng các thẻ 0, 3, 5 và 8 để lập số chẵn có hai chữ số khác nhau. Em có thể đặt những thẻ nào ở hàng đơn vị? Nếu chọn 8 thì hàng chục có được là 0 không?',
  coreIdea: 'Muốn lập số chẵn, em chọn chữ số hàng đơn vị trước. Nhớ rằng hàng chục của số có hai chữ số phải khác 0.',
  svg: wrapSvg('Chọn chữ số nào trước để đếm đủ các trường hợp?',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Lập số chẵn có hai chữ số khác nhau</text>' +
   '<text x="48" y="114" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">Dùng 0, 2, 5, 7. Chữ số cuối là 0 hoặc 2.</text>' +
   '<rect x="48" y="130" width="318" height="84" rx="10" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>' +
   '<text x="64" y="156" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1d4436">TH1 — Hàng đơn vị = 0  ( _ 0 )</text>' +
   '<text x="64" y="180" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">Số 0 đã dùng → Chục chọn cả {2, 5, 7}</text>' +
   '<text x="64" y="202" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#244d3e">→ 20, 50, 70  (3 số)</text>' +
   '<rect x="48" y="226" width="318" height="84" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="64" y="252" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#8a3f15">TH2 — Hàng đơn vị = 2  ( _ 2 )</text>' +
   '<text x="64" y="276" font-family="Arial,sans-serif" font-size="13.5" fill="#8a3f15">Chục khác 2 VÀ khác 0 → chỉ {5, 7}!</text>' +
   '<text x="64" y="298" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">→ 52, 72  (2 số)</text>' +
   '<rect x="48" y="324" width="318" height="40" rx="10" fill="#244d3e"/>' +
   '<text x="86" y="349" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#ffffff">Tổng cộng: 3 + 2 = 5 số ✓</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Đổi 20 000 đồng thành tờ 5 000 và 2 000</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13" fill="#466357">Cố định số tờ lớn nhất (tờ 5k) chạy từ 4 về 0:</text>' +
   '<rect x="426" y="130" width="322" height="36" rx="8" fill="#e2efd4" stroke="#477659"/>' +
   '<text x="440" y="153" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">• 4 tờ 5k (=20k) + 0 tờ 2k → Nhận ✓</text>' +
   '<rect x="426" y="172" width="322" height="34" rx="8" fill="#fbfcf6" stroke="#d5e2cc"/>' +
   '<text x="440" y="194" font-family="Arial,sans-serif" font-size="13.5" fill="#8a3f15">• 3 tờ 5k (=15k) → dư 5k (lẻ, loại ✗)</text>' +
   '<rect x="426" y="212" width="322" height="36" rx="8" fill="#e2efd4" stroke="#477659"/>' +
   '<text x="440" y="235" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">• 2 tờ 5k (=10k) + 5 tờ 2k → Nhận ✓</text>' +
   '<rect x="426" y="254" width="322" height="34" rx="8" fill="#fbfcf6" stroke="#d5e2cc"/>' +
   '<text x="440" y="276" font-family="Arial,sans-serif" font-size="13.5" fill="#8a3f15">• 1 tờ 5k (=5k) → dư 15k (lẻ, loại ✗)</text>' +
   '<rect x="426" y="294" width="322" height="36" rx="8" fill="#e2efd4" stroke="#477659"/>' +
   '<text x="440" y="317" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">• 0 tờ 5k (=0k) + 10 tờ 2k → Nhận ✓</text>' +
   '<rect x="426" y="338" width="322" height="30" rx="8" fill="#f7efdd" stroke="#b3823d"/>' +
   '<text x="488" y="358" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#7c4d14">Tổng cộng: đúng 3 cách đổi ✓</text>'
  ),
  imageWhy: 'Với các thẻ 0, 2, 5, 7, nếu tận cùng bằng 0 thì hàng chục có 3 cách chọn. Nếu tận cùng bằng 2 thì chỉ còn 5 hoặc 7 làm hàng chục.',
  check: ['Dùng hai thẻ khác nhau trong bộ 0, 2, 5, 7 để lập số có hai chữ số. Vì sao em đếm 52 và 72 mà không đếm 02?', '02 có giá trị bằng 2. Đó là số có một chữ số nên không thỏa đề.'],
  applications: {
   math: [
    'Giải trọn vẹn các câu tổ hợp đếm số có chữ số 0, đếm số chia hết cho 2/5, và bài đổi tiền trong đề Ams & Archimedes.',
    'Khởi đầu trực quan cho kỹ thuật Casework (chia trường hợp) của Tổ hợp THCS & THPT.',
   ],
   realWorld: [
    'Đổi tiền lẻ, chia gói hàng theo các loại thùng cỡ lớn và cỡ nhỏ sao cho vừa khít tổng khối lượng.',
    'Lập mã thẻ, số phòng hoặc biển số có ràng buộc ký tự đầu khác 0 và đuôi đặc biệt.',
   ],
  },
  lessons: [
   {
    title: 'Tại sao chữ số 0 là “khách VIP” bắt buộc phải tách trường hợp riêng?',
    body:
     'Trong tập chữ số có mặt số 0 (như {0, 3, 5, 8}), chữ số 0 có hai thân phận trái ngược: nó ĐƯỢC đứng ở hàng đơn vị (làm số chẵn hoặc chia hết cho 5), nhưng CẤM đứng ở hàng đầu tiên!\n' +
     '• Nếu ta dùng số 0 ở hàng đơn vị → hàng chục tha hồ chọn các chữ số còn lại (không lo trùng 0).\n' +
     '• Nếu ta dùng chữ số KHÁC 0 ở hàng đơn vị → hàng chục vừa phải tránh chữ số đó, VỪA phải tránh thêm số 0 nên ít hơn 1 cách!\n' +
     '• Kết luận vàng: Hễ có chữ số 0 + điều kiện đuôi (chẵn, chia hết 5) → TÁCH NGAY TH1 (đuôi 0) và TH2 (đuôi khác 0).',
    example:
     'Từ {0, 3, 5, 8} lập được bao nhiêu số 2 chữ số khác nhau chia hết cho 5?\n' +
     '• Chia hết cho 5 → tận cùng là 0 hoặc 5.\n' +
     '• TH1 (Đuôi 0): Hàng chục chọn từ {3, 5, 8} → 3 số (30, 50, 80).\n' +
     '• TH2 (Đuôi 5): Hàng chục chọn từ {3, 8} (khác 0 và 5) → 2 số (35, 85).\n' +
     '• Tổng = 3 + 2 = 5 số.',
    trap:
     'Sai: Tính 2 cách chọn đuôi × 3 cách chọn chục = 6 số (vô tình đếm luôn số “05”!).\n' +
     'Đúng: “05” chỉ là số có 1 chữ số nên không hợp lệ; tách riêng ra đúng 3 + 2 = 5 số.',
   },
   {
    title: 'Ví dụ mẫu bài toán tổng chữ số & đổi tiền (chạy theo đại lượng lớn nhất)',
    body:
     'Với bài “tổng bằng k” hay “đổi tiền bằng nhiều mệnh giá”, mẹo làm nhanh gấp 3 lần là cố định tờ tiền MỆNH GIÁ LỚN NHẤT (hoặc hàng chục) rồi kiểm phần dư:',
    example:
     'Ví dụ 1: Có bao nhiêu số có 2 chữ số mà tổng hai chữ số bằng 6?\n' +
     '• Chạy hàng chục từ 1 đến 6 (vì hàng chục ≠ 0 và ≤ 6):\n' +
     '  15, 24, 33, 42, 51, 60 → Đúng 6 số!\n\n' +
     'Ví dụ 2: Đổi 20 nghìn đồng dùng tờ 2 nghìn và 5 nghìn (có thể chỉ dùng 1 loại).\n' +
     '• Chạy số tờ 5k từ 4 về 0 (chú ý tổng 20k chẵn nên số tờ 5k cũng phải CHẴN!):\n' +
     '  – 4 tờ 5k + 0 tờ 2k = 20k ✓\n' +
     '  – 2 tờ 5k + 5 tờ 2k = 20k ✓\n' +
     '  – 0 tờ 5k + 10 tờ 2k = 20k ✓\n' +
     '• Kết luận: Có đúng 3 cách đổi.',
    trap:
     'Sai: Quên mất trường hợp 60 (ở Ví dụ 1) hoặc quên trường hợp chỉ dùng 1 loại tiền (0 tờ 5k hoặc 0 tờ 2k ở Ví dụ 2).\n' +
     'Đúng: Đọc kỹ ngoặc đề bài “(có thể chỉ dùng một loại)” và nhớ hàng đơn vị ĐƯỢC bằng 0 (số 60 hợp lệ!).',
   },
   {
    title: 'Dùng tính chẵn lẻ để loại những cách không thể xảy ra',
    body:
     'Ở bài đổi 20 nghìn bằng tờ 5k và 2k, nhận xét cực hay giúp làm tốc độ Olympia:\n' +
     '• Tổng 20 là số CHẴN, mà tiền 2k bao nhiêu tờ cũng CHẴN → phần tiền 5k bắt buộc phải CHẴN → số tờ 5k chỉ có thể là 0, 2, 4 (bỏ qua luôn 1 và 3!).\n' +
     '• Luôn kiểm nhanh tính chẵn–lẻ để cắt bớt một nửa số trường hợp phải thử.',
    example:
     'Đổi 30k bằng tờ 5k và 2k: số tờ 5k chẵn từ 0 đến 6 → 0, 2, 4, 6 → ngay lập tức biết có đúng 4 cách!',
    trap:
     'Sai: Khi đề yêu cầu “dùng CẢ HAI loại tờ” lại vẫn đếm cả trường hợp 0 tờ.\n' +
     'Đúng: “Có thể chỉ dùng 1 loại” → lấy cả 0; “Phải có cả hai loại” → bỏ 0 và bỏ max.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Em cần trả đúng 15 nghìn bằng các tờ 2 nghìn và 5 nghìn (có thể chỉ dùng 1 loại). Có bao nhiêu cách trả?'},
   {place: 'home', q: 'Đóng 14 quả cam vào các túi 2 quả và túi 3 quả sao cho không thừa quả nào: có mấy cách chọn số túi?'},
   {place: 'road', q: 'Từ các thẻ số 0, 1, 4, 5 lập được bao nhiêu số chẵn có 2 chữ số khác nhau?'},
   {place: 'road', q: 'Một bảng mã 2 chữ số có tổng hai chữ số bằng 5 (chữ số đầu khác 0). Có bao nhiêu mã hợp lệ?'},
   {place: 'school', q: 'Cô chia 18 bạn vào các bàn 4 chỗ và bàn 2 chỗ sao cho không thừa chỗ nào: có mấy cách chọn số bàn 4 chỗ?'},
   {place: 'school', q: 'Từ 0, 2, 5, 9 lập được bao nhiêu số 2 chữ số khác nhau chia hết cho 5?'},
  ],
 },

 'LOG-7-0': {
  opening: 'Hai quyển vở giá 12 000 đồng, ba quyển cùng loại giá 18 000 đồng. Tính giá một quyển trong mỗi lần mua. Hai kết quả cho em biết điều gì?',
  coreIdea: 'Kiểm tra xem khi một đại lượng thay đổi, thương hay tích của hai đại lượng được giữ nguyên. Hãy đọc điều kiện về giá, quãng đường và phí cố định trước.',
  svg: wrapSvg('Nhận diện 3 quan hệ: Tỉ lệ thuận · Tỉ lệ nghịch · Có phí cố định',
   '<rect x="28" y="64" width="238" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="44" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">1. Tỉ lệ THUẬN</text>' +
   '<text x="44" y="114" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">Bất biến: y / x = k</text>' +
   '<rect x="44" y="130" width="206" height="94" rx="10" fill="#ffffff" stroke="#85a68c"/>' +
   '<text x="56" y="156" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">Mua gạo cùng giá:</text>' +
   '<text x="56" y="180" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">• 3 kg → 45k  (45/3 = 15)</text>' +
   '<text x="56" y="204" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">• 6 kg → 90k  (90/6 = 15)</text>' +
   '<rect x="44" y="240" width="206" height="118" rx="10" fill="#244d3e"/>' +
   '<text x="56" y="268" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#d9ecc4">Kiểm nhanh:</text>' +
   '<text x="56" y="294" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">x gấp 2 → y gấp 2</text>' +
   '<text x="56" y="318" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">x = 0 → y = 0</text>' +
   '<text x="56" y="344" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">y = 15x ✓</text>' +
   '<rect x="281" y="64" width="238" height="316" rx="14" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>' +
   '<text x="297" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1e446b">2. Tỉ lệ NGHỊCH</text>' +
   '<text x="297" y="114" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2c537d">Bất biến: x × y = a</text>' +
   '<rect x="297" y="130" width="206" height="94" rx="10" fill="#ffffff" stroke="#8aa8c7"/>' +
   '<text x="309" y="156" font-family="Arial,sans-serif" font-size="13.5" fill="#1e446b">Đi cùng quãng đường S:</text>' +
   '<text x="309" y="180" font-family="Arial,sans-serif" font-size="13.5" fill="#2c537d">• v cũ, t = 6h</text>' +
   '<text x="309" y="204" font-family="Arial,sans-serif" font-size="13.5" fill="#2c537d">• v gấp 3 → t = 6:3 = 2h</text>' +
   '<rect x="297" y="240" width="206" height="118" rx="10" fill="#1e446b"/>' +
   '<text x="309" y="268" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#cde0f5">Kiểm nhanh:</text>' +
   '<text x="309" y="294" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">x gấp 3 → y giảm 3 lần</text>' +
   '<text x="309" y="318" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">Tích v × t luôn bằng S</text>' +
   '<text x="309" y="344" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#cde0f5">v · t = const ✓</text>' +
   '<rect x="534" y="64" width="238" height="316" rx="14" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="550" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#8a3f15">3. KHÔNG tỉ lệ!</text>' +
   '<text x="550" y="114" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">Có phí cố định (+ b)</text>' +
   '<rect x="550" y="130" width="206" height="94" rx="10" fill="#ffffff" stroke="#d49c4b"/>' +
   '<text x="562" y="154" font-family="Arial,sans-serif" font-size="13" fill="#8a3f15">Ship: 12k gốc + 5k/km</text>' +
   '<text x="562" y="178" font-family="Arial,sans-serif" font-size="13.5" fill="#8a3f15">• 2 km → 22k (22/2 = 11)</text>' +
   '<text x="562" y="202" font-family="Arial,sans-serif" font-size="13.5" fill="#8a3f15">• 6 km → 42k (42/6 = 7)</text>' +
   '<rect x="550" y="240" width="206" height="118" rx="10" fill="#8a3f15"/>' +
   '<text x="562" y="268" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#f7efdd">Cảnh báo bẫy:</text>' +
   '<text x="562" y="294" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">Km gấp 3 (2→6)</text>' +
   '<text x="562" y="318" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">Tiền 42k ≠ 22k × 3!</text>' +
   '<text x="562" y="344" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#f7efdd">y = 12 + 5x ⚠</text>'
  ),
  imageWhy: 'Gạo có giá 15 nghìn đồng mỗi ki-lô-gam. Cả 45 : 3 và 90 : 6 đều bằng 15. Khi có thêm phí giao hàng cố định, thương giữa tổng tiền và số ki-lô-gam sẽ thay đổi.',
  check: ['Giá mỗi ki-lô-gam gạo giữ nguyên. Mỗi đơn hàng tính thêm 10 000 đồng giao hàng. So với đơn 3 kg, đơn 6 kg có tổng tiền cả phí giao hàng gấp đôi không?', 'Tiền tính theo nghìn đồng là 45 + 10 = 55 và 90 + 10 = 100. Vì 100 khác 2 × 55 nên tổng tiền không tỉ lệ thuận với khối lượng.'],
  applications: {
   math: [
    'Giải nhanh các bài đại lượng tỉ lệ thuận, tỉ lệ nghịch, năng suất công việc và chuyển động Toán 7–9.',
    'Mỗi cân gạo giá 15 000 đồng, phí giao một đơn là 10 000 đồng. Mua 2 kg hết 40 000 đồng. Mua 4 kg hết 70 000 đồng vì phí giao chỉ tính một lần.',
   ],
   realWorld: [
    'So sánh gói cước giao hàng, cước taxi (có giá mở cửa) hay gói tập gym (có phí đăng ký ban đầu).',
    'Tính thời gian hoàn thành dự án khi tăng số người/máy có cùng năng suất (tỉ lệ nghịch).',
   ],
  },
  lessons: [
   {
    title: 'Khi x gấp đôi thì y thay đổi thế nào?',
    body:
     'Đứng trước một tình huống thực tế, hãy luôn hỏi ngay: “Cái gì đang CỐ ĐỊNH trong bài?”\n' +
     '• Nếu ĐƠN GIÁ (y/x) cố định và không có phí nền → Tỉ lệ thuận (x gấp k lần thì y gấp k lần).\n' +
     '• Nếu TỔNG KHỐI LƯỢNG / QUÃNG ĐƯỜNG (x·y) cố định → Tỉ lệ nghịch (x gấp k lần thì y giảm k lần).\n' +
     '• Nếu có PHÍ CỐ ĐỊNH ban đầu (+b) → Tách riêng phí cố định ra khỏi phần biến đổi (chỉ phần biến đổi mới tỉ lệ thuận!).',
    example:
     'Đi cùng quãng đường S, vận tốc gấp 3 lần. Thời gian cũ 6 giờ → thời gian mới:\n' +
     '• Vì S = v × t cố định → v và t tỉ lệ nghịch.\n' +
     '• v gấp 3 → t giảm 3 lần: t_mới = 6 : 3 = 2 giờ.',
    trap:
     'Sai: Thấy “vận tốc gấp 3” liền nhân 6 × 3 = 18 giờ (đi nhanh hơn lại tốn nhiều giờ hơn!).\n' +
     'Đúng: Luôn kiểm tính hợp lý thực tế: đi nhanh hơn thì thời gian phải NGẮN lại.',
   },
   {
    title: 'Ví dụ mẫu bẫy “Phí giao hàng cố định”',
    body:
     'Đây là câu rất hay gặp trong bài kiểm tra Toán 7 và đề ĐGNL vì đánh thẳng vào thói quen “quy tắc tam suất” máy móc:',
    example:
     'Ví dụ: Phí giao hàng cố định 12 nghìn, thêm 5 nghìn mỗi km.\n' +
     '• Đi 2 km tốn: 12 + 5 × 2 = 22 nghìn.\n' +
     '• Đi 6 km tốn: 12 + 5 × 6 = 12 + 30 = 42 nghìn.\n' +
     '• Lưu ý: Dù 6 km gấp 3 lần 2 km, chi phí 42 nghìn KHÔNG bằng 22 × 3 = 66 nghìn! Chỉ có phần phí theo quãng đường (10k → 30k) gấp 3 lần, còn 12k phí cố định chỉ trả ĐÚNG 1 LẦN.',
    trap:
     'Sai: Dùng tam suất từ 2 km (22k) nhân 3 ra 66k cho 6 km.\n' +
     'Đúng: Không bao giờ dùng tam suất khi x = 0 mà y ≠ 0 (vì có phí cố định!).',
   },
   {
    title: 'Mẹo kiểm tra bảng dữ liệu bằng 2 cặp số liên tiếp',
    body:
     'Khi đề cho một bảng số liệu (x, y) và hỏi hai đại lượng có tỉ lệ thuận/nghịch không:\n' +
     '• Đừng nhìn 1 cặp! Tính thương y/x ở ít nhất 2–3 cặp: bằng nhau hết → tỉ lệ thuận.\n' +
     '• Tính tích x·y ở ít nhất 2–3 cặp: bằng nhau hết → tỉ lệ nghịch.\n' +
     '• Cả hai đều lệch → thử kiểm hiệu Δy / Δx xem có phải dạng y = ax + b (có hằng số nền) không.',
    example:
     '4 chai giá 28k → đơn giá 28/4 = 7k/chai. Nếu 10 chai giá 70k (70/10 = 7k) → tỉ lệ thuận; nếu mua 10 chai được giảm còn 65k → không còn tỉ lệ thuận!',
    trap:
     'Sai: Thấy x tăng và y cũng tăng liền kết luận ngay là “tỉ lệ thuận”.\n' +
     'Đúng: Đồng biến (cùng tăng) chưa chắc là tỉ lệ thuận (ví dụ y = x + 10 hay y = x² cùng tăng nhưng KHÔNG tỉ lệ thuận).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Công thức nấu cơm dùng tỉ lệ 1 bát gạo : 1,2 bát nước — nếu nấu 3 bát gạo thì cần mấy bát nước (tỉ lệ thuận hay nghịch)?'},
   {place: 'home', q: 'Nếu 2 người dọn nhà hết 90 phút (cùng năng suất), thì 3 người cùng làm sẽ hết khoảng mấy phút?'},
   {place: 'road', q: 'Taxi có giá mở cửa 10 nghìn và 12 nghìn mỗi km: đi 4 km có tốn gấp đôi tiền đi 2 km không? Vì sao?'},
   {place: 'road', q: 'Cùng đi quãng đường 60 km, nếu ô tô tăng vận tốc từ 40 km/h lên 60 km/h thì thời gian đi giảm bao nhiêu phút?'},
   {place: 'school', q: 'Một xấp giấy 500 tờ dày 5 cm: dùng tỉ lệ thuận ước lượng nhanh độ dày của 120 tờ giấy cùng loại.'},
   {place: 'school', q: 'Một bình nước 20 lít rót đều vào các cốc cùng cỡ: số cốc và dung tích mỗi cốc tỉ lệ thuận hay tỉ lệ nghịch?'},
  ],
 },

 'LOG-7-1': {
  opening: 'Ba bạn có trung bình 8 viên bi mỗi người. Hai bạn đầu có 6 và 9 viên. Muốn tìm số bi của bạn thứ ba, trước hết em cần biết cả ba có bao nhiêu viên.',
  coreIdea: 'Số trung bình cho biết nếu chia đều thì mỗi lượt nhận bao nhiêu. Nhân số trung bình với số lượt để tìm tổng.',
  svg: wrapSvg('Đổi Trung bình → Tổng & Cân bằng phần thừa–thiếu quanh mốc TB',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: 5 lượt chạy TB 8 phút</text>' +
   '<text x="48" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#355849">4 lượt đầu tổng 31 phút → Tìm lượt thứ 5</text>' +
   '<rect x="50" y="134" width="314" height="58" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="66" y="158" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Bước 1: Đổi TB thành Tổng 5 lượt</text>' +
   '<text x="66" y="180" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">Tổng 5 lượt = 8 × 5 = 40 phút</text>' +
   '<rect x="50" y="206" width="314" height="58" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="66" y="230" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Bước 2: Lấy Tổng trừ 4 lượt đã biết</text>' +
   '<text x="66" y="252" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#8a3f15">Lượt 5 = 40 − 31 = 9 phút ✓</text>' +
   '<rect x="50" y="278" width="314" height="84" rx="10" fill="#244d3e"/>' +
   '<text x="66" y="304" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Mẹo cân bằng nhẩm nhanh:</text>' +
   '<text x="66" y="328" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">4 lượt chuẩn là 32p, thực tế 31p (thiếu 1p)</text>' +
   '<text x="66" y="350" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#d9ecc4">→ Lượt 5 phải bù +1p: 8 + 1 = 9 phút!</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Ghép 2 nhóm khác sĩ số (Bẫy lớn!)</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">Nhóm A: 3 bạn TB 8đ · Nhóm B: 2 bạn TB 6đ</text>' +
   '<rect x="426" y="132" width="152" height="72" rx="10" fill="#e2efd4" stroke="#477659"/>' +
   '<text x="440" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Tổng Nhóm A</text>' +
   '<text x="440" y="182" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">3 × 8 = 24 điểm</text>' +
   '<rect x="594" y="132" width="152" height="72" rx="10" fill="#e6eef7" stroke="#4c74a0"/>' +
   '<text x="608" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Tổng Nhóm B</text>' +
   '<text x="608" y="182" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1e446b">2 × 6 = 12 điểm</text>' +
   '<rect x="426" y="218" width="320" height="76" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="244" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7c4d14">Tổng cả 5 bạn = 24 + 12 = 36 điểm</text>' +
   '<text x="442" y="274" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#244d3e">TB chung = 36 : 5 = 7,2 điểm ✓</text>' +
   '<rect x="426" y="308" width="320" height="54" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="442" y="331" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">Vì sao (8 + 6) : 2 = 7 chưa đúng?</text>' +
   '<text x="442" y="352" font-family="Arial,sans-serif" font-size="13" fill="#8a3f15">Nhóm 8đ đông hơn (3 &gt; 2) nên TB kéo về phía 8!</text>'
  ),
  imageWhy: 'Năm lượt chạy trung bình 8 phút nên tổng là 40 phút. Bốn lượt đầu mất 31 phút. Lượt cuối mất 40 − 31 = 9 phút.',
  check: ['Năm lượt chạy mất trung bình 8 phút mỗi lượt. Bốn lượt đầu mất tổng cộng 31 phút. Để tìm thời gian lượt cuối, vì sao em không lấy 8 trừ 31?', '8 là số phút trung bình một lượt, còn 31 là tổng bốn lượt. Phải lấy tổng cả năm lượt trừ tổng bốn lượt.'],
  applications: {
   math: [
    'Giải nhanh các bài toán thống kê, điểm trung bình có hệ số, trung bình cộng khi thêm/bớt phần tử ở Toán 7–9.',
    'Thường xuyên xuất hiện trong đề ĐGNL (phân tích số liệu) và các câu tính tốc độ vòng Tăng tốc Olympia.',
   ],
   realWorld: [
    'Tính điểm bài thi cuối kỳ cần đạt để kéo điểm trung bình cả năm lên mức mục tiêu (ví dụ ≥ 8,0).',
    'Tính vận tốc trung bình toàn hành trình (Tổng quãng đường / Tổng thời gian, KHÔNG phải trung bình cộng 2 vận tốc!).',
   ],
  },
  lessons: [
   {
    title: 'Luật sắt của Trung bình cộng: Đừng cộng trung bình — hãy cộng TỔNG!',
    body:
     'Trung bình cộng không thể cộng trực tiếp như chiều dài hay tiền bạc. Mọi thao tác thêm, bớt, thay thế hay gộp nhóm đều đi qua một cầu nối duy nhất:\n' +
     '• Tổng = Trung bình × Số phần tử.\n' +
     '• Khi thay số cũ bằng số mới: ΔTổng = (Số mới − Số cũ), và ΔTrung bình = ΔTổng / n.\n' +
     '• Khi gộp 2 nhóm (n₁ phần tử TB m₁; n₂ phần tử TB m₂): TB chung = (n₁·m₁ + n₂·m₂) / (n₁ + n₂).',
    example:
     'Ba số có trung bình là 7 → Tổng = 3 × 7 = 21. Biết hai số là 6 và 8 → Số thứ ba = 21 − (6 + 8) = 7.\n' +
     'Cách nhẩm cân bằng: 6 thiếu 1 so với 7, 8 thừa 1 so với 7 (đã vừa cân bằng!) → số thứ ba đúng bằng 7.',
    trap:
     'Sai: Khi gộp 3 bạn TB 8đ và 2 bạn TB 6đ lại lấy (8 + 6) : 2 = 7đ.\n' +
     'Đúng: Chỉ được lấy (m₁ + m₂) : 2 khi hai nhóm có ĐÚNG SỐ LƯỢNG bằng nhau!',
   },
   {
    title: 'Ví dụ mẫu “Mục tiêu điểm bài kiểm tra cuối” (cực thực tế)',
    body:
     'Đây là bài toán ứng dụng thẳng vào việc học hằng ngày của học sinh THCS & THPT:',
    example:
     'Ví dụ: Sau 4 bài kiểm tra (hệ số 1), điểm trung bình của em là 7,5. Bài thứ 5 em cần được mấy điểm để điểm trung bình cả 5 bài đạt đúng 8,0?\n' +
     '• Cách 1 (Đổi ra tổng):\n' +
     '  – Tổng 4 bài hiện có: 4 × 7,5 = 30 điểm.\n' +
     '  – Tổng 5 bài cần đạt: 5 × 8,0 = 40 điểm.\n' +
     '  – Bài thứ 5 cần đạt: 40 − 30 = 10 điểm!\n' +
     '• Cách 2 (Cân bằng phần thừa và phần thiếu):\n' +
     '  – 4 bài cũ mỗi bài đang thiếu 0,5đ so với mốc 8,0 → tổng thiếu 4 × 0,5 = 2,0đ.\n' +
     '  – Bài thứ 5 phải đạt 8,0 + 2,0 = 10 điểm ✓.',
    trap:
     'Sai: Nghĩ cần kéo từ 7,5 lên 8,0 (+0,5đ) nên bài thứ 5 chỉ cần 8,5 điểm!\n' +
     'Đúng: Bài thứ 5 phải tự đạt 8,0 VÀ kéo thêm 0,5đ cho TỪNG bài trong 4 bài cũ → 8,0 + 4 × 0,5 = 10 điểm.',
   },
   {
    title: 'Cạm bẫy “Thay 1 người” vs “Thêm 1 người mới”',
    body:
     'Đọc cực kỹ xem số lượng phần tử n có thay đổi không:\n' +
     '• THAY 1 người (1 người ra, 1 người vào): Mẫu số n GIỮ NGUYÊN.\n' +
     '• THÊM 1 người mới: Mẫu số tăng từ n lên (n + 1)!\n' +
     '• Mẹo kiểm tra ước lượng: TB chung của 2 nhóm luôn nằm giữa m₁ và m₂, và lệch gần về phía nhóm ĐÔNG HƠN.',
    example:
     'Nhóm 3 bạn TB 8đ và nhóm 2 bạn TB 6đ → TB chung phải nằm trong (6; 8) và lớn hơn 7 (vì nhóm 8đ đông hơn) → 7,2 hợp lý tuyệt đối!',
    trap:
     'Sai: Quên cộng tổng số người thành 5, lại chia 36 cho 2 nhóm!\n' +
     'Đúng: Tổng điểm chia cho TỔNG SỐ NGƯỜI (3 + 2 = 5).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Bốn tháng đầu năm tiền điện nhà em trung bình 850 nghìn/tháng, tháng 5 hết 1,1 triệu: trung bình 5 tháng là bao nhiêu?'},
   {place: 'home', q: 'Cả nhà 4 người có cân nặng trung bình 50 kg, riêng 3 người lớn nặng tổng 170 kg. Bé út nặng bao nhiêu kg?'},
   {place: 'road', q: 'Đi 1 giờ với vận tốc 40 km/h rồi đi 2 giờ với vận tốc 55 km/h: vận tốc trung bình cả chuyến là bao nhiêu (chú ý tổng 3 giờ!)?'},
   {place: 'road', q: 'Một quán cà phê bán 20 ly giá 30k và 30 ly giá 40k: giá bán trung bình mỗi ly lớn hơn hay nhỏ hơn 35k?'},
   {place: 'school', q: 'Em đã có 3 điểm 8 và 1 điểm 6 (cùng hệ số): cần ít nhất mấy điểm ở bài thứ 5 để trung bình đạt 8,0?'},
   {place: 'school', q: 'Tổ 1 có 10 bạn TB 8,2 điểm, tổ 2 có 8 bạn TB 7,3 điểm: tính điểm TB chung của cả hai tổ.'},
  ],
 },

 'LOG-8-0': {
  opening: 'Một cuốn vở và một cây bút giá 17 000 đồng. Vở đắt hơn bút 3 000 đồng. Nếu gọi giá bút là x đồng, em viết giá vở theo x thế nào?',
  coreIdea: 'Gọi lượng chưa biết là x. Viết hai cách diễn tả cùng một lượng rồi đặt dấu bằng giữa hai biểu thức.',
  svg: wrapSvg('Dịch bài toán thực tế thành phương trình: 2 biểu thức = 1 đại lượng',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: Cán cân phương trình 3x + 2 = 17</text>' +
   '<text x="48" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#355849">3 túi bằng nhau thêm 2 viên = 17 viên</text>' +
   '<rect x="52" y="140" width="54" height="44" rx="8" fill="#2f664b"/><text x="72" y="168" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">x</text>' +
   '<rect x="112" y="140" width="54" height="44" rx="8" fill="#2f664b"/><text x="132" y="168" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">x</text>' +
   '<rect x="172" y="140" width="54" height="44" rx="8" fill="#2f664b"/><text x="192" y="168" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">x</text>' +
   '<circle cx="248" cy="162" r="14" fill="#c85a32"/><text x="239" y="167" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">+2</text>' +
   '<text x="276" y="168" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">=</text>' +
   '<rect x="302" y="140" width="60" height="44" rx="8" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/><text x="319" y="168" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#7c4d14">17</text>' +
   '<line x1="48" y1="196" x2="366" y2="196" stroke="#244d3e" stroke-width="3"/>' +
   '<polygon points="207,196 193,216 221,216" fill="#244d3e"/>' +
   '<rect x="52" y="232" width="310" height="128" rx="10" fill="#ffffff" stroke="#85a68c" stroke-width="1.5"/>' +
   '<text x="68" y="258" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• Bớt 2 ở cả hai vế:  3x = 15</text>' +
   '<text x="68" y="286" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• Chia 3 ở cả hai vế:  x = 5 (viên/túi)</text>' +
   '<text x="68" y="314" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">• Điều kiện thực tế: x nguyên dương ✓</text>' +
   '<text x="68" y="342" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#244d3e">• Thử lại: 3 × 5 + 2 = 17 ✓</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: So sánh 2 gói thuê xe (mốc hòa vốn)</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">Gói A: 20 + 4x (nghìn) · Gói B: 8 + 6x (nghìn)</text>' +
   '<rect x="426" y="132" width="322" height="58" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Bằng giá nhau khi: Giá A = Giá B</text>' +
   '<text x="442" y="179" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">20 + 4x = 8 + 6x</text>' +
   '<rect x="426" y="204" width="322" height="62" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="442" y="229" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Chuyển vế đổi dấu: 20 − 8 = 6x − 4x</text>' +
   '<text x="442" y="253" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#8a3f15">12 = 2x  →  x = 6 km ✓</text>' +
   '<rect x="426" y="280" width="322" height="82" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="442" y="305" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Ý nghĩa ra quyết định (rất hay thi lớp 10!):</text>' +
   '<text x="442" y="328" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">• Đi &lt; 6 km → Gói B rẻ hơn (phí nền thấp)</text>' +
   '<text x="442" y="350" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">• Đi &gt; 6 km → Gói A rẻ hơn (đơn giá/km thấp)</text>'
  ),
  imageWhy: 'Ba túi như nhau và 2 viên lẻ có tất cả 17 viên. Bớt 2 viên lẻ còn 15 viên. Chia đều cho 3 túi, mỗi túi có 5 viên.',
  check: ['Ba túi có số bi bằng nhau. Tính cả 2 viên bi nằm ngoài túi thì có tất cả 17 viên. An bảo mỗi túi có 6 viên. Em kiểm tra lời An thế nào?', 'Thay 6 vào được 3 × 6 + 2 = 20, lớn hơn 17. Vậy 6 không phù hợp.'],
  applications: {
   math: [
    'Giải toàn bộ các dạng bài toán có lời văn (chuyển động, năng suất, phần trăm, tài chính) ở Toán 8–9 và thi vào 10.',
    'Bước đệm trực tiếp sang giải bất phương trình và bài toán điểm hòa vốn (Break-even) trong Toán kinh tế.',
   ],
   realWorld: [
    'So sánh 2 gói cước điện thoại, thuê xe, thẻ thành viên phòng tập hay mua vé tháng vs vé lượt.',
    'Tính giá niêm yết ban đầu khi biết giá sau khuyến mãi và thuế VAT.',
   ],
  },
  lessons: [
   {
    title: 'Quy trình 4 bước chuẩn phòng thi (không bao giờ mất điểm trình bày)',
    body:
     'Khi gặp bài toán có lời văn, đừng lao vào viết phương trình ngay khi chưa rõ ẩn là gì!\n' +
     '• Bước 1 (Gọi ẩn + Đơn vị + Điều kiện): Gọi x là… (đơn vị: km, nghìn đồng, chiếc…; điều kiện: x > 0 hoặc x ∈ N*).\n' +
     '• Bước 2 (Biểu diễn các đại lượng chưa biết theo x): Dịch từng cụm từ sang biểu thức (“gấp 3” → 3x; “nhiều hơn 6” → x + 6; “giảm 20%” → 0,8x).\n' +
     '• Bước 3 (Lập phương trình & Giải): Tìm câu chứa dấu “bằng” (“tổng hết 51 nghìn”, “bằng giá nhau”, “đến cùng lúc”).\n' +
     '• Bước 4 (Đối chiếu điều kiện & Thử lại vào đề gốc): Loại nghiệm âm/lẻ vô lý rồi kết luận kèm đơn vị.',
    example:
     'Ba vé cùng giá và phí dịch vụ chung 6 nghìn hết tất cả 51 nghìn. Tìm giá 1 vé:\n' +
     '• Gọi x (nghìn đồng, x > 0) là giá 1 vé.\n' +
     '• Tổng tiền = 3x + 6 = 51 → 3x = 45 → x = 15 (thỏa x > 0).\n' +
     '• Kết luận: Giá 1 vé là 15 nghìn đồng. Thử lại: 3 × 15 + 6 = 51 ✓.',
    trap:
     'Sai: Quên đồng bộ đơn vị (vế trái tính bằng “nghìn đồng”, vế phải viết “51 000”!).\n' +
     'Đúng: Luôn viết cùng 1 đơn vị xuyên suốt cả phương trình (cùng nghìn đồng hoặc cùng đồng).',
   },
   {
    title: 'Ví dụ mẫu “Điểm hòa vốn” giữa hai gói cước',
    body:
     'Bài toán chọn gói dịch vụ A hay B là dạng câu Toán thực tế xuất hiện dày đặc trong đề thi vào lớp 10 những năm gần đây:',
    example:
     'Ví dụ: Gói thuê xe A giá 20 + 4x (nghìn đồng), gói B giá 8 + 6x (nghìn đồng) với x (km, x ≥ 0) là quãng đường đi.\n' +
     '• Tìm x để hai gói bằng giá nhau:\n' +
     '  20 + 4x = 8 + 6x  ⇔  20 − 8 = 6x − 4x  ⇔  12 = 2x  ⇔  x = 6 (km).\n' +
     '• Kiểm tra tại x = 6: Gói A = 20 + 24 = 44 nghìn; Gói B = 8 + 36 = 44 nghìn (khớp!).\n' +
     '• Thử nhanh x = 10 km: Gói A = 60 nghìn < Gói B = 68 nghìn → Đi xa (> 6 km) chọn gói A lợi hơn!',
    trap:
     'Sai: Chuyển vế quên đổi dấu (từ 20 + 4x = 8 + 6x viết thành 20 + 8 = 6x + 4x!).\n' +
     'Đúng: Chuyển hạng tử sang vế bên kia bắt buộc đổi dấu: +4x → −4x và +8 → −8.',
   },
   {
    title: 'Mẹo đặt ẩn gián tiếp khi bài toán phức tạp',
    body:
     'Không phải lúc nào đề hỏi gì ta cũng đặt ẩn đúng cái đó! Đôi khi chọn ẩn là đại lượng “gốc” (như vận tốc dự định, số ngày dự định, hoặc giá gốc trước giảm) giúp phương trình KHÔNG CÓ PHÂN SỐ hoặc gọn hơn một nửa.\n' +
     '• Lưu ý sống còn: Nếu đặt ẩn gián tiếp, giải ra x xong nhớ tính tiếp đại lượng đề bài HỎI trước khi kết luận!',
    example:
     'Nếu đề hỏi số tiền trả sau thuế, nhưng biết giá gốc x giúp viết 1,1x = 220 → x = 200; đừng quên kiểm xem đề hỏi giá gốc (200) hay tiền thuế (20)!',
    trap:
     'Sai: Giải ra x xong vội khoanh luôn x mà không đọc lại câu hỏi xem đề hỏi x hay 3x hay x + 5.\n' +
     'Đúng: Đọc lại đúng câu hỏi cuối đề bài trước khi viết dòng kết luận.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Gói Wifi A phí lắp 200k + 180k/tháng, gói B miễn phí lắp + 220k/tháng: dùng từ tháng thứ mấy trở đi thì gói A rẻ hơn?'},
   {place: 'home', q: 'Mẹ mua 4 hộp sữa cùng loại và 1 ổ bánh mì 18 nghìn, tổng hóa đơn 114 nghìn. Lập phương trình tính giá 1 hộp sữa.'},
   {place: 'road', q: 'Vé xe buýt lượt 8 nghìn/lượt, vé tháng 140 nghìn không giới hạn lượt: một tháng đi ít nhất mấy lượt thì mua vé tháng có lợi?'},
   {place: 'road', q: 'Một chiếc áo sau khi giảm giá 20% còn 240 nghìn (tức 0,8x = 240): giá gốc ban đầu là bao nhiêu?'},
   {place: 'school', q: 'In sách ở quán A mất phí bìa 15k + 300đ/trang, quán B không tính phí bìa nhưng 500đ/trang: tài liệu dày bao nhiêu trang thì giá hai quán bằng nhau?'},
   {place: 'school', q: 'Ba lần tuổi em hiện nay cộng thêm 5 bằng tuổi bố (41 tuổi): lập phương trình tìm tuổi em.'},
  ],
 },

 'LOG-8-1': {
  opening: 'Em muốn so sánh x² + 1 với 2x mà chưa biết x. Lấy biểu thức đầu trừ biểu thức sau, em có viết được hiệu thành một bình phương không?',
  coreIdea: 'Muốn so sánh hai biểu thức, hãy lấy biểu thức thứ nhất trừ biểu thức thứ hai rồi xét dấu của hiệu.',
  svg: wrapSvg('Xét hiệu A − B để so sánh tổng quát & tìm cực trị bằng bình phương',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: So sánh (x + 1)² và x² (với x &gt; 0)</text>' +
   '<g transform="translate(88,112)">' +
   '<rect x="0" y="0" width="120" height="120" fill="#c8dac0" stroke="#244d3e" stroke-width="2"/>' +
   '<text x="48" y="68" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">x²</text>' +
   '<rect x="120" y="0" width="32" height="120" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="130" y="66" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">x</text>' +
   '<rect x="0" y="120" width="120" height="32" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="54" y="141" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">x</text>' +
   '<rect x="120" y="120" width="32" height="32" fill="#c85a32"/>' +
   '<text x="131" y="142" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">1</text>' +
   '<text x="166" y="76" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">Phần dư =</text>' +
   '<text x="166" y="98" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">2x + 1</text>' +
   '</g>' +
   '<rect x="48" y="284" width="318" height="78" rx="10" fill="#244d3e"/>' +
   '<text x="64" y="310" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#d9ecc4">Hiệu: (x + 1)² − x² = 2x + 1</text>' +
   '<text x="64" y="336" font-family="Arial,sans-serif" font-size="14" fill="#ffffff">Vì x &gt; 0 nên 2x + 1 &gt; 0 → (x + 1)² &gt; x² ✓</text>' +
   '<text x="64" y="355" font-family="Arial,sans-serif" font-size="12.5" fill="#d9ecc4">(Cẩn thận: nếu x = −2 thì 2x + 1 = −3 &lt; 0!)</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: GTNN của (x + 3)² − 6x (x ≥ 0)</text>' +
   '<rect x="426" y="114" width="322" height="62" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="139" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Bước 1: Khai triển &amp; triệt tiêu hạng tử</text>' +
   '<text x="442" y="162" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1e446b">(x² + 6x + 9) − 6x = x² + 9</text>' +
   '<rect x="426" y="190" width="322" height="68" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="442" y="216" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Bước 2: Đánh giá bằng bình phương ≥ 0</text>' +
   '<text x="442" y="242" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">Vì x² ≥ 0 mọi x → x² + 9 ≥ 9</text>' +
   '<rect x="426" y="272" width="322" height="90" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="298" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#7c4d14">Bước 3: Chỉ rõ DẤU BẰNG xảy ra!</text>' +
   '<text x="442" y="324" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#244d3e">GTNN = 9 khi và chỉ khi x = 0 ✓</text>' +
   '<text x="442" y="348" font-family="Arial,sans-serif" font-size="13" fill="#8a3f15">(Kiểm tra: x = 0 thuộc miền x nguyên không âm!)</text>'
  ),
  imageWhy: 'Khi x dương, hình vuông cạnh x + 1 có thêm hai dải diện tích x và một ô diện tích 1 so với hình cạnh x. Hiệu là 2x + 1, luôn dương khi x dương.',
  check: ['Với x dương, ta có (x + 1)² > x². Nếu x được phép là số âm, bất đẳng thức này còn đúng với mọi x không? Em thử tìm một ví dụ.', 'Thử x = −1. Khi đó (x + 1)² = 0 còn x² = 1, nên thứ tự đã đảo.'],
  applications: {
   math: [
    'Chứng minh bất đẳng thức cơ bản (a² + b² ≥ 2ab vì a² + b² − 2ab = (a − b)² ≥ 0) và tìm GTNN/GTLN lớp 8–9.',
    'Có thể dùng cách này khi gặp bài tìm giá trị lớn nhất hoặc nhỏ nhất trong đề thi vào lớp 10 và đề thi Học sinh giỏi Toán.',
   ],
   realWorld: [
    'So sánh biên lợi nhuận hoặc chi phí tăng thêm khi mở rộng kích thước sản phẩm/diện tích thêm 1 đơn vị.',
    'Phân tích hai phương án đầu tư hoặc thiết kế sao cho một phương án luôn vượt trội hơn trong mọi kịch bản.',
   ],
  },
  lessons: [
   {
    title: 'Nguyên tắc xét dấu của hiệu: A > B  ⇔  A − B > 0',
    body:
     'Thay vì thử x = 1, x = 2 rồi đoán bừa (rất dễ sai khi x âm hoặc x là phân số!), toán học dùng chuẩn một công cụ:\n' +
     '• Bước 1: Lập hiệu H = A − B (nhớ đặt ngoặc quanh toàn bộ B để không nhầm dấu!).\n' +
     '• Bước 2: Dùng hằng đẳng thức thu gọn H hết mức có thể.\n' +
     '• Bước 3: Xét dấu của H trên miền biến đề cho: H > 0 ⇒ A > B; H = 0 ⇒ A = B; H < 0 ⇒ A < B.',
    example:
     'Tính hiệu (x + 2)² − x² khi x = 10:\n' +
     '• Rút gọn bằng hằng đẳng thức hiệu 2 bình phương: (x + 2 − x)(x + 2 + x) = 2(2x + 2) = 4x + 4.\n' +
     '• Thay x = 10: 4 × 10 + 4 = 44 (nhanh hơn nhiều so với tính 12² − 10² = 144 − 100 = 44!).',
    trap:
     'Sai: Khai triển (x + 2)² thành x² + 4 (quên mất tích đôi 4x!).\n' +
     'Đúng: (a + b)² = a² + 2ab + b², nên (x + 2)² = x² + 4x + 4.',
   },
   {
    title: 'Ví dụ mẫu: Tìm GTNN bằng cách rút gọn hiệu về bình phương',
    body:
     'Khi bài toán hỏi giá trị nhỏ nhất (hoặc chứng minh A ≥ B), mục tiêu vàng sau khi lấy hiệu là gom về dạng k·(biểu thức)² + c:',
    example:
     'Ví dụ: Với x nguyên không âm, tìm giá trị nhỏ nhất của P = (x + 3)² − 6x.\n' +
     '• Bước 1: P = (x² + 6x + 9) − 6x = x² + 9.\n' +
     '• Bước 2: Vì x² ≥ 0 với mọi x nên P = x² + 9 ≥ 9.\n' +
     '• Bước 3: Dấu “=” xảy ra ⇔ x = 0 (thỏa mãn điều kiện x nguyên không âm!).\n' +
     '• Kết luận: GTNN của P là 9 tại x = 0.\n' +
     '• Mở rộng cực hay: Nếu đề đổi điều kiện thành “x nguyên DƯƠNG (x ≥ 1)” thì x = 0 không hợp lệ → GTNN sẽ là 1² + 9 = 10 tại x = 1!',
    trap:
     'Sai: Chỉ chứng minh P ≥ 9 mà quên kiểm xem x = 0 có nằm trong điều kiện đề bài không!\n' +
     'Đúng: Tìm cực trị luôn gồm 2 vế bắt buộc: đánh giá (≥ m) VÀ chỉ ra ít nhất 1 giá trị x hợp lệ đạt dấu “=”.',
   },
   {
    title: 'Nhạy bén với điều kiện dấu của x (dương, âm, phân số)',
    body:
     'Một biểu thức hiệu có thể ĐỔI DẤU tùy vào x! Chẳng hạn:\n' +
     '• (x + 1)² − x² = 2x + 1: dương khi x > −1/2, nhưng ÂM khi x < −1/2 (vd x = −3 thì (−2)² = 4 < (−3)² = 9!).\n' +
     '• x² − x = x(x − 1): dương khi x > 1 hoặc x < 0, nhưng ÂM khi 0 < x < 1 (vd (1/2)² = 1/4 < 1/2!).\n' +
     '• Luôn kiểm tra lại điều kiện của x ở đề bài trước khi chốt dấu của hiệu.',
    example:
     'Hiệu của (3x + 7) và 3x là (3x + 7) − 3x = 7 (hằng số dương) → luôn bằng 7 bất kể x = 5 hay x = −1000!',
    trap:
     'Sai: Mặc định x² luôn lớn hơn x (sai ngay khi x = 0,5!).\n' +
     'Đúng: Luôn lập hiệu x² − x = x(x − 1) để thấy rõ khoảng nào dương, khoảng nào âm.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Mở rộng một mảnh sân hình vuông cạnh x mét thêm 1 m ở cả hai chiều: diện tích sân tăng thêm đúng bao nhiêu m² theo x?'},
   {place: 'home', q: 'Chiếc bánh pizza đường kính 30 cm (r = 15) có lớn hơn 2 chiếc bánh đường kính 20 cm (r = 10) không? Hãy so sánh hiệu 15² − 2×10²!'},
   {place: 'road', q: 'So sánh 2 cách giảm giá: giảm thẳng 20% một lần so với giảm 10% rồi giảm tiếp 10% trên giá mới — xét hiệu (0,9×0,9 − 0,8)x xem cách nào rẻ hơn?'},
   {place: 'road', q: 'Cùng chu vi 40 m, so sánh diện tích hình vuông cạnh 10 m và hình chữ nhật cạnh (10 + d) × (10 − d): lập hiệu 10² − (100 − d²) = d² ≥ 0 rút ra kết luận gì?'},
   {place: 'school', q: 'Vì sao hiệu (3x + 7) − 3x không hề phụ thuộc vào việc em thay x bằng 5 hay 500?'},
   {place: 'school', q: 'Tính nhẩm 102² − 100² bằng hằng đẳng thức hiệu 2 bình phương mà không cần đặt tính nhân!'},
  ],
 },

 'LOG-9-0': {
  opening: 'Hai số có tổng là 12. Các cặp (5, 7) và (4, 8) đều phù hợp. Nếu số thứ hai còn phải gấp đôi số thứ nhất thì cặp nào thỏa cả hai điều kiện?',
  coreIdea: 'Dùng một phương trình cho số vé và một phương trình cho số tiền. Cặp số cần tìm phải thỏa cả hai.',
  svg: wrapSvg('Giao hai điều kiện bằng Hệ phương trình: 2 ẩn ↔ 2 ràng buộc độc lập',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: 10 vé (20k &amp; 30k), tổng 240k</text>' +
   '<rect x="48" y="108" width="318" height="62" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="64" y="132" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Điều kiện 1 (Số lượng):  x + y = 10</text>' +
   '<text x="64" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Điều kiện 2 (Tổng tiền): 20x + 30y = 240</text>' +
   '<rect x="48" y="184" width="318" height="96" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="64" y="210" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Khử ẩn x bằng phép trừ</text>' +
   '<text x="64" y="234" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">• Rút gọn PT(2): 2x + 3y = 24</text>' +
   '<text x="64" y="256" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">• Trừ 2×PT(1) (2x + 2y = 20):  y = 4</text>' +
   '<text x="64" y="274" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">• Suy ra: x = 10 − 4 = 6</text>' +
   '<rect x="48" y="294" width="318" height="68" rx="10" fill="#244d3e"/>' +
   '<text x="64" y="321" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">Chốt: 6 vé 20k và 4 vé 30k ✓</text>' +
   '<text x="64" y="346" font-family="Arial,sans-serif" font-size="13.5" fill="#d9ecc4">Kiểm: 6+4=10 vé; 6×20+4×30 = 240k!</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Số ab có tổng chữ số = 9; ba − ab = 27</text>' +
   '<rect x="426" y="110" width="322" height="58" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="134" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1e446b">Nhớ cấu tạo số thập phân (a, b ∈ {1..9}):</text>' +
   '<text x="442" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">ab = 10a + b   và   ba = 10b + a</text>' +
   '<rect x="426" y="182" width="322" height="76" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="442" y="206" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• ĐK 1:  a + b = 9</text>' +
   '<text x="442" y="229" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">• ĐK 2: (10b + a) − (10a + b) = 27</text>' +
   '<text x="442" y="250" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">  ⇔ 9(b − a) = 27  ⇔  b − a = 3</text>' +
   '<rect x="426" y="272" width="322" height="90" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="298" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#7c4d14">Cộng hai PT: 2b = 12 → b = 6, a = 3</text>' +
   '<text x="442" y="326" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#244d3e">Số ban đầu: 36 ✓ (đảo: 63 − 36 = 27)</text>' +
   '<text x="442" y="350" font-family="Arial,sans-serif" font-size="13" fill="#8a3f15">Cẩn thận: Hỏi số CŨ (36) chứ không phải 63!</text>'
  ),
  imageWhy: 'Gọi x và y là số vé giá 20 và 30 nghìn đồng. Nếu cả 10 vé đều giá 20 nghìn thì hết 200 nghìn. Phần chênh 40 nghìn ứng với 4 vé đắt hơn, nên có 6 vé giá thấp.',
  check: ['Mua 10 vé hết 240 000 đồng. Có hai loại vé giá 20 000 đồng và 30 000 đồng. Có thể đã mua 5 vé mỗi loại không? Vì sao?', 'Đủ 10 vé nhưng tổng tiền là 5 × 20 + 5 × 30 = 250 nghìn đồng, khác 240 nghìn đồng.'],
  applications: {
   math: [
    'Giải toàn bộ các bài toán thực tế lập hệ phương trình (hỗn hợp, vé, số có 2 chữ số, năng suất chung–riêng) trong đề thi vào lớp 10.',
    'Khi giải bài mua vé, em thay cặp số tìm được vào cả hai điều kiện. Chẳng hạn 6 vé giá 20 nghìn và 4 vé giá 30 nghìn vừa đủ 10 vé và 240 nghìn đồng.',
   ],
   realWorld: [
    'Phân bổ ngân sách mua hai loại hàng hoặc phối trộn hai dung dịch có nồng độ khác nhau để đạt đúng nồng độ mục tiêu.',
    'Tìm điểm cân bằng cung – cầu trong kinh tế học và giải bài toán phối liệu sản xuất.',
   ],
  },
  lessons: [
   {
    title: 'Đủ 2 ẩn thì bắt buộc tìm đủ 2 ràng buộc ĐỘC LẬP',
    body:
     'Khi bài toán nhắc tới hai đối tượng (vé 20k và vé 30k; số lớn và số nhỏ; hàng chục a và hàng đơn vị b), hãy áp dụng khung 3 bước chuẩn lớp 9:\n' +
     '• Bước 1: Gọi rõ 2 ẩn x, y kèm ĐƠN VỊ và ĐIỀU KIỆN (nguyên dương, 1 ≤ a ≤ 9, 0 ≤ b ≤ 9…).\n' +
     '• Bước 2: Trích 2 câu dữ kiện độc lập trong đề để viết thành 2 phương trình (thường là 1 PT tổng/hiệu số lượng và 1 PT tổng giá trị/tỉ lệ).\n' +
     '• Bước 3: Khử 1 ẩn bằng phương pháp Cộng đại số (nhanh nhất!) hoặc Thế, rồi kiểm cả hai điều kiện gốc.',
    example:
     'Hai số có tổng 12 và hiệu 4:\n' +
     '• Hệ: x + y = 12 và x − y = 4.\n' +
     '• Cộng vế với vế: 2x = 16 → x = 8 (số lớn), suy ra y = 4 (số bé). Kiểm: 8 + 4 = 12, 8 − 4 = 4 ✓.',
    trap:
     'Sai: Viết 2 phương trình thực chất chỉ là 1 (ví dụ x + y = 10 và 2x + 2y = 20) nên giải mãi ra 0 = 0!\n' +
     'Đúng: Hai phương trình phải đến từ HAI thông tin khác nhau trong đề bài.',
   },
   {
    title: 'Ví dụ mẫu “Số có hai chữ số đảo ngược” (tủ bài thi vào 10)',
    body:
     'Rất nhiều học sinh lớp 9 lúng túng khi chuyển số có 2 chữ số sang đại số vì nhầm ab thành a × b! Nhớ ngay công thức cấu tạo thập phân:',
    example:
     'Ví dụ: Một số có 2 chữ số có tổng các chữ số bằng 9. Nếu đảo ngược hai chữ số thì số mới lớn hơn số cũ 27 đơn vị. Tìm số cũ.\n' +
     '• Gọi chữ số hàng chục là a, hàng đơn vị là b (a, b ∈ N; 1 ≤ a ≤ 9; 0 ≤ b ≤ 9; ở đây b ≥ 1 vì số đảo cũng có 2 chữ số).\n' +
     '• Số cũ = 10a + b; Số mới = 10b + a.\n' +
     '• PT(1): a + b = 9.\n' +
     '• PT(2): (10b + a) − (10a + b) = 27 ⇔ 9b − 9a = 27 ⇔ b − a = 3.\n' +
     '• Cộng PT(1) và PT(2): 2b = 12 ⇒ b = 6 ⇒ a = 3 (thỏa ĐK).\n' +
     '• Kết luận: Số cũ là 36.',
    trap:
     'Khi trừ cả số 10a + b, em cần trừ cả 10a và b. Nếu viết −10a + b, em đã cộng thêm b.\n' +
     'Giữ ngoặc rồi đổi dấu từng số hạng. Ta có (10b + a) − (10a + b) = 10b + a − 10a − b = 9(b − a).',
   },
   {
    title: 'Kiểm tra dấu hiệu nhận diện & Mẹo kiểm nhanh bằng giả thiết tạm',
    body:
     'Mười vé giá 20 hoặc 30 nghìn đồng có tổng giá 240 nghìn đồng. Thử giả sử cả mười vé cùng một giá trước.\n' +
     '• Giả sử cả 10 vé đều là 20k → tổng 200k, đang hụt 240 − 200 = 40k.\n' +
     '• Mỗi lần đổi 1 vé 20k sang 30k tăng thêm 10k → số vé 30k = 40 : 10 = 4 vé!\n' +
     '• Giả thiết tạm thực chất chính là bước “trừ 2×PT(1)” trong đại số!',
    example:
     'Kiểm lại: 4 vé 30k (120k) + 6 vé 20k (120k) = 240k. Cả hai cách đều cho cùng kết quả.',
    trap:
     'Sai: Tìm ra x = 6, y = 4 nhưng đọc nhầm đề hỏi “có mấy vé 30 nghìn” lại điền 6!\n' +
     'Đúng: Ghi chú rõ bên cạnh lúc đặt ẩn: x = vé 20k, y = vé 30k.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Bố mua 12 chai nước gồm loại 10k và loại 15k hết tổng 155k: lập hệ tìm số chai mỗi loại.'},
   {place: 'home', q: 'Hai anh em có tổng tuổi là 24 và hiệu tuổi là 4: tính nhanh tuổi mỗi người bằng cách cộng–trừ hai điều kiện.'},
   {place: 'road', q: 'Một bãi xe có 25 chiếc gồm xe máy (2 bánh) và ô tô (4 bánh), tổng cộng 70 bánh xe. Có bao nhiêu ô tô?'},
   {place: 'road', q: 'Đi xuôi dòng 1 giờ được 24 km (v_thuyền + v_nước = 24), đi ngược dòng 1 giờ được 18 km (v_thuyền − v_nước = 18): tìm vận tốc dòng nước.'},
   {place: 'school', q: 'Một bài thi trắc nghiệm có 20 câu: trả lời đúng +5 điểm, sai −2 điểm. Em làm hết cả 20 câu và được 72 điểm. Em đã làm đúng mấy câu?'},
   {place: 'school', q: 'Lớp mua 30 quyển vở gồm loại 8k và loại 12k hết đúng 300k: có bao nhiêu quyển loại 12k?'},
  ],
 },

 'LOG-9-1': {
  opening: 'Từ phương trình √x = x − 2, em bình phương hai vế và tìm được x = 1 hoặc x = 4. Thử lại từng số trong phương trình ban đầu. Có số nào phải bỏ đi không?',
  coreIdea: 'Khi hai vế bằng nhau, bình phương của chúng bằng nhau. Chiều ngược lại cần kiểm tra dấu vì hai số đối nhau cũng có cùng bình phương.',
  svg: wrapSvg('Bẫy nghiệm ngoại lai khi bình phương / bỏ mẫu: ĐK trước → Thử lại sau!',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: Giải phương trình √x = x − 2</text>' +
   '<rect x="48" y="108" width="318" height="58" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="64" y="132" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Bước 1 (Bắt buộc!): Điều kiện không âm</text>' +
   '<text x="64" y="154" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">Vì √x ≥ 0 nên vế phải x − 2 ≥ 0 ⇔ x ≥ 2</text>' +
   '<rect x="48" y="178" width="318" height="72" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="64" y="202" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Bước 2: Bình phương hai vế (khi x ≥ 2)</text>' +
   '<text x="64" y="224" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">x = (x − 2)² = x² − 4x + 4 ⇔ x² − 5x + 4 = 0</text>' +
   '<text x="64" y="244" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">→ Tìm được hai ứng viên: x = 1 hoặc x = 4</text>' +
   '<rect x="48" y="264" width="318" height="98" rx="10" fill="#244d3e"/>' +
   '<text x="64" y="290" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Bước 3: Đối chiếu ĐK &amp; Thử vào đề gốc</text>' +
   '<text x="64" y="316" font-family="Arial,sans-serif" font-size="13.5" fill="#ffb899">• x = 1: √1 = 1 ≠ 1 − 2 = −1  →  LOẠI ✗</text>' +
   '<text x="64" y="342" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#ffffff">• x = 4: √4 = 2 = 4 − 2  →  NHẬN ✓</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: √(x + 2) = x có mấy nghiệm thực?</text>' +
   '<rect x="426" y="112" width="322" height="58" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="136" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Điều kiện tương đương cho √A = B:</text>' +
   '<text x="442" y="159" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1e446b">B ≥ 0  (tức x ≥ 0)  và  A = B²</text>' +
   '<rect x="426" y="184" width="322" height="68" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="442" y="208" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">x + 2 = x²  ⇔  x² − x − 2 = 0</text>' +
   '<text x="442" y="234" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#2f664b">⇔ (x − 2)(x + 1) = 0  ⇔  x = 2 hoặc x = −1</text>' +
   '<rect x="426" y="266" width="322" height="96" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="292" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">✗ x = −1 vi phạm x ≥ 0 (√1 = 1 ≠ −1)</text>' +
   '<text x="442" y="318" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#244d3e">✓ x = 2 thỏa mãn (√4 = 2)</text>' +
   '<text x="442" y="346" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#7c4d14">Kết luận: Chỉ có ĐÚNG 1 nghiệm thực!</text>'
  ),
  imageWhy: 'Trong √x = x − 2, vế trái không âm nên x ≥ 2. Bình phương cho hai giá trị cần xét là 1 và 4. Chỉ 4 thỏa điều kiện và √4 = 4 − 2.',
  check: ['Thay x = 1 vào từng vế của phương trình √x = x − 2. Hai vế có bằng nhau không? Vì sao nghiệm của phương trình sau khi bình phương có thể bị loại?', 'Vế trái bằng 1 và vế phải bằng −1. Hai bình phương bằng nhau nhưng chính hai vế lại khác nhau.'],
  applications: {
   math: [
    'Giải chính xác phương trình chứa căn thức (√A = B), phương trình chứa ẩn ở mẫu và câu rút gọn biểu thức thi vào lớp 10.',
    'Tránh bẫy số nghiệm cực phổ biến trong đề trắc nghiệm THPT Quốc gia và ĐGNL.',
   ],
   realWorld: [
    'Kiểm tra tính khả thi vật lý khi giải phương trình quãng đường, thời gian hoặc điện trở (loại ngay thời gian âm, kích thước âm).',
    'Xác thực đầu vào (input validation) trong lập trình để tránh chia cho 0 hoặc lấy căn số âm gây lỗi chương trình.',
   ],
  },
  lessons: [
   {
    title: '3 nơi sinh ra “nghiệm giả” phải luôn cảnh giác',
    body:
     'Mỗi khi biến đổi phương trình, hãy bật đèn báo động ngay khi gặp 1 trong 3 phép toán sau:\n' +
     '• Cảnh báo 1 (Bình phương hai vế): √A = B ⇔ { B ≥ 0 và A = B² }. Nếu bỏ điều kiện B ≥ 0, em có thể nhận thêm nghiệm không thỏa đề.\n' +
     '• Cảnh báo 2 (Nhân khử mẫu): Nhân hai vế với biểu thức chứa x có thể làm mất điều kiện Mẫu ≠ 0.\n' +
     '• Cảnh báo 3 (Chia hai vế cho biểu thức chứa x): Có thể làm MẤT NGHIỆM (ví dụ chia x² = 2x cho x sẽ mất nghiệm x = 0!).',
    example:
     'Giá trị nguyên nhỏ nhất để √(x − 3) có nghĩa:\n' +
     '• Điều kiện căn bậc hai có nghĩa: biểu thức dưới dấu căn ≥ 0 → x − 3 ≥ 0 ⇔ x ≥ 3.\n' +
     '• Giá trị nguyên nhỏ nhất là x = 3 (lúc đó √0 = 0 hoàn toàn có nghĩa!).',
    trap:
     'Sai: Nghĩ căn không được bằng 0 nên chọn x = 4 thay vì x = 3!\n' +
     'Đúng: √0 = 0 hoàn toàn xác định; chỉ khi √(x − 3) nằm Ở MẪU mới cần x − 3 > 0.',
   },
   {
    title: 'Ví dụ mẫu giải trọn vẹn √(x + 2) = x theo 2 cách chuẩn',
    body:
     'Có hai cách trình bày đều chặt chẽ tuyệt đối — em chọn cách nào dễ kiểm soát nhất:',
    example:
     'Ví dụ: Phương trình √(x + 2) = x có bao nhiêu nghiệm thực?\n' +
     '• Cách 1 (Biến đổi tương đương — chuẩn tự luận thi vào 10):\n' +
     '  √(x + 2) = x  ⇔  { x ≥ 0  và  x + 2 = x² }\n' +
     '  ⇔  { x ≥ 0  và  x² − x − 2 = 0 }\n' +
     '  ⇔  { x ≥ 0  và  (x = 2 hoặc x = −1) }  ⇔  x = 2.\n\n' +
     '• Cách 2 (Bình phương rồi thử lại từng nghiệm):\n' +
     '  Bình phương ⇒ x + 2 = x² ⇒ x = 2 hoặc x = −1.\n' +
     '  Thay vào phương trình gốc:\n' +
     '  – Với x = 2: VT = √4 = 2 = VP (Nhận!).\n' +
     '  – Với x = −1: VT = √1 = 1 ≠ −1 = VP (Loại!).\n' +
     '  → Có đúng 1 nghiệm thực là x = 2.',
    trap:
     'Sai: Quên đặt điều kiện x ≥ 0, giải ra x = 2 và x = −1 rồi chọn đáp án “2 nghiệm”!\n' +
     'Đúng: Căn bậc hai số học √A luôn ≥ 0 nên vế phải x bắt buộc ≥ 0 → chỉ có 1 nghiệm.',
   },
   {
    title: 'Thay nghiệm vào phương trình ban đầu',
    body:
     'Tại sao phải thử vào phương trình GỐC ban đầu chứ không phải phương trình đã rút gọn?\n' +
     '• Vì chính phép rút gọn (nhân mẫu, bình phương, đổi dấu) có thể đã làm thay đổi tập nghiệm!\n' +
     '• Thay từng giá trị x vào hai vế ban đầu. Loại giá trị làm một vế không xác định hoặc hai vế khác nhau.',
    example:
     'Với √x = 4: x = 16. Thử lại √16 = 4 (chú ý: √16 = 4, KHÔNG phải ±4!).',
    trap:
     'Sai: Nhầm √x = 4 thành x = ±2 (vừa lấy căn nhầm chiều, vừa nhầm dấu ±!).\n' +
     'Đúng: √x = 4 ⇒ x = 4² = 16 (chỉ 1 nghiệm duy nhất!).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Tính cạnh một thảm vuông có diện tích 16 m² từ phương trình a² = 16. Vì sao ta chỉ nhận a = 4 m và loại a = −4 m?'},
   {place: 'home', q: 'Một bảng tính Excel báo lỗi #DIV/0! hoặc #NUM! khi lấy căn số âm: hai lỗi đó ứng với 2 điều kiện xác định nào trong Toán lớp 9?'},
   {place: 'road', q: 'Một vật rơi tự do chạm đất khi 5t² = 20 ⇒ t = ±2 giây. Vì sao thực tế chỉ lấy t = 2 giây?'},
   {place: 'road', q: 'Nếu công thức tính khoảng cách tầm nhìn là d = 3,5√h (h là độ cao so với mặt đất), giá trị h phải thỏa điều kiện gì để công thức có nghĩa?'},
   {place: 'school', q: 'Khi giải phương trình x(x − 3) = 0, vì sao KHÔNG ĐƯỢC chia hai vế cho x rồi kết luận chỉ có 1 nghiệm x = 3?'},
   {place: 'school', q: 'Kiểm tra nhanh không cần giải: x = −2 có thể là nghiệm của phương trình √(3x + 10) = x không? Hãy so dấu của hai vế.'},
  ],
 },

 'LOG-10-0': {
  opening: 'Em tung hai đồng xu và muốn có ít nhất một mặt ngửa. Trường hợp duy nhất không đạt yêu cầu là gì? Em thử đếm trường hợp ấy trước.',
  coreIdea: 'Khi đề hỏi “ít nhất một”, có thể đếm tất cả rồi trừ đi những trường hợp không có lần nào.',
  svg: wrapSvg('Đếm bằng cách lấy tổng số trường hợp trừ số trường hợp bị loại',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: Xâu 4 bit có ÍT NHẤT 1 số 0</text>' +
   '<rect x="52" y="114" width="310" height="148" rx="14" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>' +
   '<text x="68" y="138" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Toàn bộ không gian Ω: 2⁴ = 16 xâu</text>' +
   '<rect x="68" y="152" width="188" height="94" rx="10" fill="#e2efd4" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="82" y="182" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Biến cố A (cần đếm):</text>' +
   '<text x="82" y="206" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">Có 1, 2, 3 hoặc 4 số 0</text>' +
   '<text x="82" y="232" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#244d3e">= 16 − 1 = 15 xâu ✓</text>' +
   '<rect x="266" y="152" width="82" height="94" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="278" y="182" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">Đối Ā:</text>' +
   '<text x="278" y="204" font-family="Arial,sans-serif" font-size="13" fill="#8a3f15">Toàn 1</text>' +
   '<text x="278" y="228" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#8a3f15">1111 (1)</text>' +
   '<rect x="52" y="276" width="310" height="86" rx="10" fill="#244d3e"/>' +
   '<text x="68" y="302" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Công thức biến cố đối:</text>' +
   '<text x="68" y="330" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">|A| = |Ω| − |Ā| = 2⁴ − 1 = 15</text>' +
   '<text x="68" y="352" font-family="Arial,sans-serif" font-size="12.5" fill="#d9ecc4">Nhanh gấp 4 lần so với cộng C(4,1)+C(4,2)+C(4,3)+C(4,4)!</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: 4 nữ + 3 nam → chọn 3 có ≥ 1 nữ</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13" fill="#466357">Chọn nhóm KHÔNG tính thứ tự → Dùng Tổ hợp C(n, k)</text>' +
   '<rect x="426" y="130" width="322" height="58" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="154" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Bước 1 (Toàn bộ): Chọn 3 từ 7 người</text>' +
   '<text x="442" y="177" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">C(7, 3) = (7 × 6 × 5) / 6 = 35 nhóm</text>' +
   '<rect x="426" y="202" width="322" height="58" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="442" y="226" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Bước 2 (Vi phạm Ā): KHÔNG có nữ (toàn nam)</text>' +
   '<text x="442" y="249" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">C(3, 3) = 1 nhóm</text>' +
   '<rect x="426" y="274" width="322" height="88" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="300" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#7c4d14">Bước 3 (Trừ phần đối):</text>' +
   '<text x="442" y="328" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#244d3e">35 − 1 = 34 nhóm hợp lệ ✓</text>' +
   '<text x="442" y="352" font-family="Arial,sans-serif" font-size="13" fill="#466357">(Đếm trực tiếp được 12 + 18 + 4 = 34.)</text>'
  ),
  imageWhy: 'Một dãy bốn vị trí, mỗi vị trí điền 0 hoặc 1, có 2⁴ = 16 cách. Chỉ dãy 1111 không có số 0. Vậy có 15 dãy chứa ít nhất một số 0.',
  check: ['Viết dãy gồm 4 chữ số, mỗi chữ số là 0 hoặc 1. Dãy có thể bắt đầu bằng 0. Có bao nhiêu dãy chứa đúng một chữ số 0?', 'Chọn một trong bốn vị trí để đặt 0. Các vị trí khác buộc là 1, nên có 4 dãy.'],
  applications: {
   math: [
    'Xử lý gọn gàng các bài đếm và xác suất có cụm từ “ít nhất một”, “không có hai… đứng cạnh nhau”, “có đủ cả hai màu” ở Toán 10–11.',
    'Kỹ năng ghi điểm tốc độ cực cao trong đề thi THPT Quốc gia, HSA, V-ACT và TSA.',
   ],
   realWorld: [
    'Tính xác suất hệ thống máy chủ dự phòng không bị sập toàn bộ (= 1 − xác suất tất cả cùng hỏng).',
    'Đánh giá rủi ro an ninh mạng (mật khẩu có ít nhất 1 chữ số hoặc ký tự đặc biệt).',
   ],
  },
  lessons: [
   {
    title: 'Đọc điều kiện và viết biến cố đối',
    body:
     'Trước khi lấy phần bù, phải xác định rõ 2 điều: (1) Thứ tự CÓ phân biệt không (xâu/mật khẩu → có; nhóm/tập hợp → không)? (2) Phủ định chính xác của điều kiện là gì?\n' +
     '• Phủ định của “ÍT NHẤT 1 nữ”  ↔  “KHÔNG CÓ nữ nào” (toàn nam).\n' +
     '• Phủ định của “CÓ ĐỦ CẢ 2 MÀU”  ↔  “CHỈ GỒM 1 MÀU DUY NHẤT” (toàn đỏ HOẶC toàn xanh).\n' +
     '• Phủ định của “TÍCH LÀ SỐ CHẴN”  ↔  “TÍCH LÀ SỐ LẺ” (tất cả thừa số đều lẻ!).',
    example:
     'Xâu nhị phân dài 3 (gồm 0 và 1): có 2³ = 8 xâu. Chỉ duy nhất 1 xâu không có số 1 là “000” → có 8 − 1 = 7 xâu chứa ít nhất một số 1.',
    trap:
     'Sai: Phủ định của “ít nhất 2 nữ” viết nhầm thành “không có nữ nào” (bỏ sót trường hợp có ĐÚNG 1 nữ!).\n' +
     'Đúng: Phủ định của “≥ 2” là “≤ 1”, tức gồm CẢ 0 nữ LẪN 1 nữ!',
   },
   {
    title: 'Ví dụ mẫu chọn nhóm “ít nhất 1 nữ”: So sánh đếm đối vs đếm trực tiếp',
    body:
     'Luôn kiểm tra xem bài toán đang dùng Chỉnh hợp/Quy tắc nhân (có thứ tự) hay Tổ hợp C(n, k) (không thứ tự):',
    example:
     'Ví dụ: Từ 4 nữ và 3 nam chọn một nhóm 3 người. Có bao nhiêu nhóm có ít nhất 1 nữ?\n' +
     '• Cách 1 (Biến cố đối — 2 dòng):\n' +
     '  – Số nhóm 3 người bất kỳ từ 7 người: C(7, 3) = 35.\n' +
     '  – Số nhóm không có nữ nào (chọn cả 3 từ 3 nam): C(3, 3) = 1.\n' +
     '  – Kết quả: 35 − 1 = 34 nhóm.\n\n' +
     '• Cách 2 (Đếm trực tiếp để tự kiểm chứng):\n' +
     '  – 1 nữ, 2 nam: C(4,1)·C(3,2) = 4 × 3 = 12.\n' +
     '  – 2 nữ, 1 nam: C(4,2)·C(3,1) = 6 × 3 = 18.\n' +
     '  – 3 nữ, 0 nam: C(4,3) = 4.\n' +
     '  – Tổng: 12 + 18 + 4 = 34 nhóm ✓.',
    trap:
     'Sai: Chọn trước 1 nữ (C(4,1) = 4 cách), rồi chọn 2 người bất kỳ từ 6 người còn lại (C(6,2) = 15) rồi nhân 4 × 15 = 60 nhóm!\n' +
     'Đúng: Cách “chọn trước 1 nữ” đó ĐẾM TRÙNG nặng nề (một nhóm 2 nữ {N₁, N₂, Nam} bị đếm 2 lần, nhóm 3 nữ bị đếm 3 lần!). Tuyệt đối không dùng cách đó — hãy dùng biến cố đối!',
   },
   {
    title: 'Khi nào KHÔNG nên dùng biến cố đối?',
    body:
     'Biến cố đối chỉ lợi khi số trường hợp của phần đối Ā ÍT HƠN hẳn phần thuận A.\n' +
     '• Ví dụ: Chọn 3 người từ 4 nữ 3 nam sao cho có “đúng 1 nữ” → chỉ có 1 trường hợp nên đếm thẳng C(4,1)·C(3,2) = 12 (đừng đi đường vòng!).\n' +
     '• Nhưng hỏi “ít nhất 1 nữ” (3 trường hợp) hay “ít nhất 1 số 0 trong xâu 4 bit” (4 trường hợp) → phần đối chỉ có đúng 1 trường hợp, dùng biến cố đối thắng tuyệt đối!',
    example:
     'Có mấy xâu nhị phân dài 2 (cho phép bắt đầu bằng 0)? 2 × 2 = 4 xâu (00, 01, 10, 11). Mỗi vị trí có hai lựa chọn.',
    trap:
     'Sai: Tính nhầm số xâu nhị phân dài 4 là 4 × 2 = 8 thay vì 2⁴ = 16.\n' +
     'Đúng: Mỗi vị trí có 2 cách chọn độc lập → 4 vị trí là 2 × 2 × 2 × 2 = 2⁴ = 16.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Mật khẩu khóa số 3 chữ số (0–9, cho phép lặp): có bao nhiêu mật khẩu chứa ÍT NHẤT một chữ số 0 (gợi ý: 10³ − 9³)?'},
   {place: 'home', q: 'Hộp có 5 bóng đèn tốt và 2 bóng hỏng: chọn ngẫu nhiên 2 bóng, có bao nhiêu cách để có ít nhất 1 bóng hỏng?'},
   {place: 'road', q: 'Tung một đồng xu 4 lần liên tiếp: có bao nhiêu kết quả xuất hiện ít nhất một mặt Ngửa?'},
   {place: 'road', q: 'Tung 2 con xúc xắc: có bao nhiêu kết quả để tổng hai mặt KHÔNG bằng 12?'},
   {place: 'school', q: 'Trong 5 bạn nam và 4 bạn nữ, chọn đội văn nghệ 3 người có đủ cả nam lẫn nữ: dùng biến cố đối (bỏ toàn nam và toàn nữ) tính ra bao nhiêu đội?'},
   {place: 'school', q: 'Một đề trắc nghiệm Đúng/Sai gồm 4 ý. Có bao nhiêu cách điền sao cho không bị điền toàn bộ giống nhau (tức loại toàn Đúng và toàn Sai)?'},
  ],
 },

 'LOG-10-1': {
  opening: 'Trên đoạn từ 0 đến 4, em muốn tìm giá trị nhỏ nhất của (x − 5)². Số nào trong đoạn này gần 5 nhất? Em có được chọn x = 5 không?',
  coreIdea: 'Khi tìm giá trị lớn nhất hoặc nhỏ nhất trên một đoạn, hãy kiểm tra đỉnh parabol có nằm trong đoạn hay không rồi xét cả hai đầu đoạn.',
  svg: wrapSvg('Tìm cực trị bậc hai trên miền [p, q]: Luôn kiểm đỉnh h có ∈ [p, q]!',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: GTNN của f(x) = (x − 5)² trên [0, 3]</text>' +
   '<g transform="translate(54,108)">' +
   '<line x1="20" y1="145" x2="290" y2="145" stroke="#466357" stroke-width="2"/>' +
   '<line x1="30" y1="15" x2="30" y2="155" stroke="#466357" stroke-width="2"/>' +
   '<rect x="30" y="20" width="120" height="125" fill="#e2efd4" opacity="0.65"/>' +
   '<text x="64" y="36" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#2f664b">Miền [0, 3]</text>' +
   '<path d="M 30 28 Q 130 140 230 145 Q 260 142 282 118" fill="none" stroke="#85a68c" stroke-width="2.5" stroke-dasharray="5 4"/>' +
   '<path d="M 30 28 Q 90 95 150 129" fill="none" stroke="#244d3e" stroke-width="4"/>' +
   '<circle cx="150" cy="129" r="6" fill="#244d3e"/>' +
   '<circle cx="230" cy="145" r="6" fill="#c85a32"/>' +
   '<text x="24" y="162" font-family="Arial,sans-serif" font-size="12.5" fill="#1d4436">0</text>' +
   '<text x="145" y="162" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#244d3e">3</text>' +
   '<text x="218" y="162" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">5 (đỉnh ngoài!)</text>' +
   '<text x="116" y="114" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#244d3e">min = 4</text>' +
   '</g>' +
   '<rect x="48" y="284" width="318" height="78" rx="10" fill="#244d3e"/>' +
   '<text x="64" y="310" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#d9ecc4">Đỉnh x = 5 ∉ [0, 3] → Hàm giảm trên [0, 3]</text>' +
   '<text x="64" y="338" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#ffffff">min f = f(3) = (3 − 5)² = 4  (KHÔNG phải 0!)</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Rào 3 cạnh bằng 20 m dây (dựa tường)</text>' +
   '<line x1="450" y1="118" x2="725" y2="118" stroke="#8a3f15" stroke-width="5"/>' +
   '<text x="546" y="112" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#8a3f15">Bức tường (không cần rào)</text>' +
   '<rect x="495" y="118" width="185" height="76" fill="#edf5e3" stroke="#2f664b" stroke-width="3"/>' +
   '<text x="472" y="162" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">x</text>' +
   '<text x="688" y="162" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">x</text>' +
   '<text x="556" y="212" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">20 − 2x</text>' +
   '<rect x="426" y="226" width="322" height="136" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="252" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7c4d14">• Miền cho phép: 0 &lt; x &lt; 10</text>' +
   '<text x="442" y="276" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• S(x) = x(20 − 2x) = −2x² + 20x</text>' +
   '<text x="442" y="302" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#2f664b">• Gom bình phương: S = −2(x − 5)² + 50</text>' +
   '<text x="442" y="328" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Đỉnh x = 5 ∈ (0; 10) → Thỏa miền!</text>' +
   '<text x="442" y="352" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#244d3e">→ S_max = 50 m² (kích thước 5 m × 10 m) ✓</text>'
  ),
  imageWhy: 'Đồ thị y = (x − 5)² có đỉnh tại x = 5, ngoài đoạn từ 0 đến 3. Trong đoạn này, 3 gần 5 nhất nên cho giá trị nhỏ nhất là (3 − 5)² = 4.',
  check: ['Với x thuộc đoạn [0, 6], giá trị nhỏ nhất của (x − 5)² là bao nhiêu? Giá trị đó đạt được khi x bằng bao nhiêu?', 'Lúc này 5 nằm trong đoạn. Bình phương nhỏ nhất bằng 0 khi x = 5.'],
  applications: {
   math: [
    'Tìm GTLN, GTNN của hàm số bậc hai trên đoạn [p, q] và giải các bài toán tối ưu hình học–kinh tế lớp 10.',
    'Trực tiếp dẫn sang khảo sát hàm số bằng đạo hàm ở lớp 12 và các câu tối ưu hóa đề ĐGNL.',
   ],
   realWorld: [
    'Tối đa hóa diện tích rào vườn, tối đa hóa doanh thu khi tăng/giảm giá bán (Doanh thu = Giá × Số lượng).',
    'Tối thiểu hóa chi phí vật liệu hoặc tìm độ cao cực đại của vật ném xiên theo quỹ đạo parabol.',
   ],
  },
  lessons: [
   {
    title: 'Ba bước tìm giá trị lớn nhất và nhỏ nhất trên đoạn [p, q]',
    body:
     'Đừng bao giờ mặc định GTNN của (x − h)² + k luôn bằng k! Phải luôn kiểm tra vị trí của đỉnh h = −b/(2a) so với đoạn [p, q]:\n' +
     '• Bước 1: Đưa f(x) = ax² + bx + c về dạng a(x − h)² + k (tìm tọa độ đỉnh h = −b/(2a)).\n' +
     '• Bước 2 (Kiểm tra miền): Nếu h ∈ [p, q] → tính 3 giá trị f(p), f(h), f(q) rồi lấy số lớn nhất/nhỏ nhất.\n' +
     '• Bước 3 (Đỉnh ngoài miền): Nếu h ∉ [p, q] → hàm đơn điệu hoàn toàn trên [p, q], chỉ cần so sánh 2 ĐẦU MÚT f(p) và f(q)!',
    example:
     'Tìm GTNN của f(x) = (x − 2)² + 5 trên R vs trên [4, 7]:\n' +
     '• Trên R: đỉnh x = 2 thuộc R → GTNN = 5 tại x = 2.\n' +
     '• Trên [4, 7]: đỉnh x = 2 nằm ngoài [4, 7] → so f(4) = 9 và f(7) = 30 → GTNN = 9 tại x = 4!',
    trap:
     'Sai: Tìm GTNN của (x − 5)² trên [0, 3] lại trả lời 0 (quên rằng x = 5 không được phép chọn trong [0, 3]!).\n' +
     'Đúng: Trên [0, 3], x gần 5 nhất là x = 3 → GTNN = (3 − 5)² = 4.',
   },
   {
    title: 'Ví dụ mẫu tối ưu hình học: Vườn rào 3 cạnh dựa tường',
    body:
     'Bài toán tối ưu thực tế yêu cầu em tự lập hàm mục tiêu VÀ tự xác định miền ràng buộc dương của biến:',
    example:
     'Ví dụ: Vườn chữ nhật rào 3 cạnh bằng 20 m dây, cạnh thứ tư dựa sẵn vào bức tường. Tìm diện tích lớn nhất.\n' +
     '• Gọi x (m) là độ dài mỗi cạnh vuông góc tường → cạnh song song tường là (20 − 2x) m.\n' +
     '• Miền cho phép: x > 0 và 20 − 2x > 0 ⇔ 0 < x < 10.\n' +
     '• Hàm diện tích: S(x) = x(20 − 2x) = −2x² + 20x = −2(x² − 10x + 25) + 50 = −2(x − 5)² + 50.\n' +
     '• Vì đỉnh x = 5 nằm trong (0; 10) nên S_max = 50 m² khi x = 5 m và cạnh dài = 10 m.\n' +
     '• Nhận xét cực hay: Nếu tường chỉ dài 8 m thì 20 − 2x ≤ 8 ⇔ x ≥ 6! Lúc này đỉnh x = 5 rơi NGOÀI [6; 10) nên S_max đạt ngay tại biên x = 6: S(6) = 6 × 8 = 48 m²!',
    trap:
     'Sai: Quên mất chỉ rào 3 cạnh nên viết chu vi 2(x + y) = 20 ⇒ x + y = 10 rồi ra hình vuông 5×5 = 25 m²!\n' +
     'Đúng: Cạnh dựa tường KHÔNG tốn dây rào nên 2x + y = 20 → S_max = 50 m² (gấp đôi!).',
   },
   {
    title: 'Mẹo nhẩm nhanh đỉnh parabol bằng trung bình cộng 2 nghiệm',
    body:
     'Nếu hàm bậc hai viết sẵn dưới dạng tích như S(x) = x(20 − 2x) hay Doanh thu R(x) = (100 + 5x)(40 − x), em KHÔNG CẦN khai triển vất vả!\n' +
     '• Tìm ngay 2 nghiệm làm biểu thức bằng 0 (ví dụ x₁ = 0 và x₂ = 10).\n' +
     '• Trục đối xứng (hoành độ đỉnh parabol) luôn là TRUNG BÌNH CỘNG hai nghiệm: h = (x₁ + x₂) / 2 = (0 + 10) / 2 = 5!',
    example:
     'Với R(x) = (40 − x)(100 + 5x): hai nghiệm x₁ = 40 và x₂ = −20 → Đỉnh ở h = (40 + (−20)) / 2 = 10 ngay lập tức!',
    trap:
     'Sai: Quên kiểm dấu hệ số a (a > 0 parabol hướng lên chỉ có GTNN ở đỉnh; a < 0 parabol úp xuống mới có GTLN ở đỉnh).\n' +
     'Đúng: Luôn kiểm dấu a trước để biết đỉnh là ĐÁY (min) hay ĐỈNH CAO (max).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Có 24 m lưới rào 3 cạnh làm góc nuôi gà dựa vào tường nhà: kích thước nào cho diện tích lớn nhất?'},
   {place: 'home', q: 'Nếu chi phí sửa chữa phụ thuộc vào độ dày x (cm) theo công thức (x − 4)² + 3 nhưng thợ chỉ làm được 1 ≤ x ≤ 3: chi phí nhỏ nhất là bao nhiêu?'},
   {place: 'road', q: 'Một quán trà bán 40k/ly được 100 ly/ngày; cứ giảm 2k thì bán thêm 10 ly: lập hàm doanh thu bậc hai để tìm mức giá cho doanh thu cao nhất.'},
   {place: 'road', q: 'Quỹ đạo quả bóng đá có độ cao h(t) = −5t² + 20t (m): sau mấy giây bóng đạt độ cao cực đại và cao bao nhiêu mét?'},
   {place: 'school', q: 'Trong tất cả các hình chữ nhật có cùng chu vi 36 cm, hình nào có diện tích lớn nhất? Dùng biểu thức x(18 − x) chứng minh nhanh.'},
   {place: 'school', q: 'Tìm GTLN của biểu thức −(x − 6)² + 10 trên đoạn [0, 4]: đỉnh x = 6 có dùng được không?'},
  ],
 },

 'LOG-11-0': {
  opening: 'Em so sánh hai dãy 2, 5, 8, 11 và 2, 6, 18, 54. Dãy nào lặp lại cùng một phép cộng? Dãy nào lặp lại cùng một phép nhân?',
  coreIdea: 'So sánh từng cặp số hạng liên tiếp. Cấp số cộng có hiệu cố định. Với các số hạng khác 0, cấp số nhân có tỉ số cố định.',
  svg: wrapSvg('Nhận diện 3 quy luật chuyển bước: Cộng đều · Nhân đều · Hỗn hợp',
   '<rect x="28" y="64" width="238" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="44" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">1. Hiệu cố định (CSC)</text>' +
   '<text x="44" y="114" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">u(n+1) = u(n) + d</text>' +
   '<rect x="44" y="130" width="206" height="106" rx="10" fill="#ffffff" stroke="#85a68c"/>' +
   '<text x="56" y="154" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">u₁ = 7, mỗi bước +3:</text>' +
   '<text x="56" y="178" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">7 → 10 → 13 → 16</text>' +
   '<text x="56" y="204" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Số bước nhảy: 4 − 1 = 3</text>' +
   '<text x="56" y="226" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2f664b">u₄ = 7 + 3×3 = 16 ✓</text>' +
   '<rect x="44" y="250" width="206" height="110" rx="10" fill="#244d3e"/>' +
   '<text x="56" y="278" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#d9ecc4">Công thức tổng quát:</text>' +
   '<text x="56" y="306" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">u_n = u₁ + (n − 1)d</text>' +
   '<text x="56" y="336" font-family="Arial,sans-serif" font-size="12.5" fill="#d9ecc4">Từ u₁ đến u_n có (n−1) bước!</text>' +
   '<rect x="281" y="64" width="238" height="316" rx="14" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>' +
   '<text x="297" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1e446b">2. Tỉ số cố định (CSN)</text>' +
   '<text x="297" y="114" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2c537d">u(n+1) = u(n) × q</text>' +
   '<rect x="297" y="130" width="206" height="106" rx="10" fill="#ffffff" stroke="#8aa8c7"/>' +
   '<text x="309" y="154" font-family="Arial,sans-serif" font-size="13.5" fill="#1e446b">Ngày 1: 5 chồi, mỗi ngày ×2</text>' +
   '<text x="309" y="178" font-family="Arial,sans-serif" font-size="13.5" fill="#2c537d">5 → 10 → 20 → 40</text>' +
   '<text x="309" y="204" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1e446b">Sau 3 ngày chuyển bước:</text>' +
   '<text x="309" y="226" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#2c537d">u₄ = 5 × 2³ = 40 ✓</text>' +
   '<rect x="297" y="250" width="206" height="110" rx="10" fill="#1e446b"/>' +
   '<text x="309" y="278" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#cde0f5">Bắt đầu từ u₀ (sau k giờ):</text>' +
   '<text x="309" y="306" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">u_k = u₀ · q^k</text>' +
   '<text x="309" y="336" font-family="Arial,sans-serif" font-size="12.5" fill="#cde0f5">80g giảm nửa sau 3h: 80·(½)³=10g</text>' +
   '<rect x="534" y="64" width="238" height="316" rx="14" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="550" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#8a3f15">3. Hỗn hợp (Truy hồi)</text>' +
   '<text x="550" y="114" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">u(n+1) = q·u(n) + b</text>' +
   '<rect x="550" y="130" width="206" height="122" rx="10" fill="#ffffff" stroke="#d49c4b"/>' +
   '<text x="562" y="152" font-family="Arial,sans-serif" font-size="13" fill="#8a3f15">Đầu: 100 cây. Cuối tháng:</text>' +
   '<text x="562" y="172" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#8a3f15">+10% đang có, rồi +10 cây</text>' +
   '<text x="562" y="196" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">T1: 100×1,1 + 10 = 120</text>' +
   '<text x="562" y="218" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">T2: 120×1,1 + 10 = 142</text>' +
   '<text x="562" y="240" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#244d3e">Sau 2 tháng: 142 cây ✓</text>' +
   '<rect x="550" y="264" width="206" height="96" rx="10" fill="#8a3f15"/>' +
   '<text x="562" y="290" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#f7efdd">Cảnh báo bẫy:</text>' +
   '<text x="562" y="314" font-family="Arial,sans-serif" font-size="13" fill="#ffffff">10 cây trồng cuối T1 CŨNG</text>' +
   '<text x="562" y="336" font-family="Arial,sans-serif" font-size="13" fill="#ffffff">tăng thêm 10% ở T2 (+1 cây)!</text>'
  ),
  imageWhy: 'Từ 7 đến 10, 13, 16, mỗi lần tăng 3. Đi từ số hạng đầu đến số hạng thứ tư chỉ cần 3 lần cộng.',
  check: ['Số hạng thứ nhất là 7. Mỗi bước cộng thêm 3. Em cần mấy bước để tới số hạng thứ năm? Số đó là bao nhiêu?', 'Có 4 bước từ vị trí 1 tới vị trí 5. Kết quả là 7 + 4 × 3 = 19.'],
  applications: {
   math: [
    'Giải toàn bộ các bài toán Cấp số cộng, Cấp số nhân, lãi kép và truy hồi thực tế trong đề thi THPT Quốc gia & ĐGNL.',
    'Em viết số hạng đầu tiên vào bảng tính. Ở ô tiếp theo, em lấy ô trước cộng 3. Kéo công thức xuống rồi kiểm tra xem mỗi hai số liên tiếp có chênh nhau đúng 3 không.',
   ],
   realWorld: [
    'Tính lãi suất kép ngân hàng, kế hoạch gửi góp tiết kiệm hàng tháng hoặc trả góp mua nhà/xe.',
    'Mô phỏng tăng trưởng dân số, lan truyền dịch bệnh, hay chu kỳ bán rã của thuốc trong cơ thể.',
   ],
  },
  lessons: [
   {
    title: 'Bẫy chỉ số u₀ vs u₁: Đếm SỐ LẦN BIẾN ĐỔI thay vì nhớ máy móc',
    body:
     'Sai lầm phổ biến nhất của học sinh lớp 11 là nhầm mũ n thành mũ (n − 1) (hoặc ngược lại)!\n' +
     '• Quy tắc sống còn: Đừng học vẹt chữ n — hãy đếm số MŨI TÊN CHUYỂN BƯỚC từ trạng thái đầu tới trạng thái hỏi:\n' +
     '  – “Ngày 1 có 5 chồi → Ngày 4”: Ngày 1 → Ngày 2 → Ngày 3 → Ngày 4 có ĐÚNG 3 mũi tên ⇒ 5 × 2³ = 40!\n' +
     '  – “Ban đầu (giờ 0) có 80 g → Sau 3 giờ”: 0h → 1h → 2h → 3h cũng có ĐÚNG 3 mũi tên ⇒ 80 × (1/2)³ = 10 g!',
    example:
     'Dãy bắt đầu u₁ = 7, tăng thêm 3 mỗi bước. Số hạng thứ 4 (u₄):\n' +
     '• Từ u₁ đến u₄ có 4 − 1 = 3 mũi tên (+3) → u₄ = 7 + 3 × 3 = 16.',
    trap:
     'Sai: Thấy “ngày 4” liền tính 5 × 2⁴ = 80 chồi (dư mất 1 lần nhân đôi!).\n' +
     'Đúng: Ngày 1 là trạng thái ban đầu (u₁), đến Ngày 4 chỉ qua 4 − 1 = 3 lần nhân đôi → 5 × 2³ = 40.',
   },
   {
    title: 'Ví dụ mẫu truy hồi hỗn hợp: “Vừa tăng 10%, vừa cộng thêm 10”',
    body:
     'Trong thực tế (gửi góp hàng tháng, trồng thêm cây hàng tháng), trạng thái mới vừa chịu lãi/tăng trưởng theo tỉ lệ, vừa cộng thêm một lượng đều:',
    example:
     'Ví dụ: Đầu tháng có 100 cây. Cuối mỗi tháng số cây tăng thêm 10% số đang có rồi trồng thêm 10 cây mới. Sau 2 tháng có mấy cây?\n' +
     '• Quy luật chuyển 1 bước: u(n+1) = 1,1 · u(n) + 10 (với u₀ = 100).\n' +
     '• Cuối tháng 1: u₁ = 100 × 1,1 + 10 = 110 + 10 = 120 cây.\n' +
     '• Cuối tháng 2: u₂ = 120 × 1,1 + 10 = 132 + 10 = 142 cây.\n' +
     '• Chú ý thứ tự: Đề nói “tăng 10% RỒI trồng thêm 10” khác với “trồng thêm 10 RỒI tăng 10%” (= 1,1·(u + 10))!',
    trap:
     'Sai: Tách riêng 100 × (1,1)² = 121 rồi cộng 2 × 10 = 20 thành 141 cây (quên mất 10 cây trồng cuối tháng 1 cũng được tăng 10% trong tháng 2 thành 11 cây!).\n' +
     'Đúng: Tính cuốn chiếu từng tháng: 100 → 120 → 142 cây.',
   },
   {
    title: 'Phân biệt nhanh: Tăng thêm r% là nhân (1 + r%), giảm r% là nhân (1 − r%)',
    body:
     'Thay vì làm 2 phép tính “tính phần trăm rồi cộng/trừ” vừa chậm vừa khó viết công thức mũ, hãy luôn đổi sang HỆ SỐ NHÂN:\n' +
     '• Tăng 10% → nhân 1,10; tăng 6%/năm → nhân 1,06.\n' +
     '• Giảm 20% → nhân 0,80; còn lại một nửa → nhân 0,50.\n' +
     '• Lặp lại k kỳ liên tiếp → chỉ cần nhân với (hệ số)^k!',
    example:
     '80 g chất phóng xạ còn một nửa sau mỗi giờ → hệ số 0,5. Sau 3 giờ còn: 80 × (0,5)³ = 80 × 0,125 = 10 g.',
    trap:
     'Sai: Giảm 50% rồi giảm tiếp 50% tưởng còn 0%!\n' +
     'Đúng: Mỗi lần giảm 50% của phần CÒN LẠI → nhân 0,5 × 0,5 = 0,25 (còn 25%).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Gửi tiết kiệm 10 triệu lãi kép 6%/năm (không rút): sau 2 năm số tiền là 10 × (1,06)² — lớn hơn lãi đơn (10 + 1,2 triệu) bao nhiêu nghìn?'},
   {place: 'home', q: 'Một chiếc xe máy giá 40 triệu khấu hao 10% giá trị mỗi năm: sau 2 năm xe còn giá trị bao nhiêu triệu?'},
   {place: 'road', q: 'Một loại thuốc cứ sau 4 giờ lượng tồn trong máu giảm đi một nửa: uống 200 mg lúc 8h sáng, đến 20h tối (sau 3 chu kỳ) còn mấy mg?'},
   {place: 'road', q: 'Khán đài sân vận động hàng 1 có 20 ghế, mỗi hàng sau nhiều hơn hàng trước 4 ghế: hàng thứ 10 có bao nhiêu ghế?'},
   {place: 'school', q: 'Mỗi ngày em học thêm 5 từ vựng mới, ngày 1 học 10 từ: tính số từ học riêng trong ngày 7 (CSC) và tổng số từ sau 7 ngày.'},
   {place: 'school', q: 'Đầu tháng quỹ lớp có 500k, cuối mỗi tháng chi 20% số tiền đang có rồi thu thêm 200k: sau 2 tháng quỹ lớp còn bao nhiêu?'},
  ],
 },

 'LOG-11-1': {
  opening: 'Một túi có hai bi đỏ và một bi xanh. Em rút hai lần, mỗi lần một viên và không bỏ lại. Nếu lần đầu rút được bi xanh, lần sau em còn có thể rút màu gì?',
  coreIdea: 'Một đường đi trên sơ đồ cây mô tả một chuỗi kết quả. Nhân các xác suất có điều kiện dọc đường đi, rồi cộng các đường phù hợp và không trùng nhau.',
  svg: wrapSvg('Sơ đồ cây xác suất: Dọc một nhánh → NHÂN · Nhiều nhánh rời → CỘNG',
   '<rect x="30" y="64" width="435" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: 2 lượt độc lập P(trúng) = 1/3 và 1/2</text>' +
   '<text x="48" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#355849">Tìm xác suất trúng ĐÚNG 1 LƯỢT (tách 2 nhánh xanh/cam!)</text>' +
   '<circle cx="64" cy="226" r="10" fill="#244d3e"/>' +
   '<line x1="74" y1="222" x2="154" y2="162" stroke="#2f664b" stroke-width="2.5"/>' +
   '<line x1="74" y1="230" x2="154" y2="290" stroke="#c85a32" stroke-width="2.5"/>' +
   '<text x="86" y="182" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">Trúng (1/3)</text>' +
   '<text x="86" y="276" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">Trượt (2/3)</text>' +
   '<circle cx="160" cy="160" r="8" fill="#2f664b"/>' +
   '<circle cx="160" cy="292" r="8" fill="#c85a32"/>' +
   '<line x1="168" y1="156" x2="258" y2="136" stroke="#85a68c" stroke-width="2"/>' +
   '<line x1="168" y1="164" x2="258" y2="190" stroke="#244d3e" stroke-width="3"/>' +
   '<line x1="168" y1="288" x2="258" y2="262" stroke="#244d3e" stroke-width="3"/>' +
   '<line x1="168" y1="296" x2="258" y2="318" stroke="#85a68c" stroke-width="2"/>' +
   '<text x="178" y="138" font-family="Arial,sans-serif" font-size="12" fill="#466357">Trúng (1/2)</text>' +
   '<text x="178" y="190" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#244d3e">Trượt (1/2)</text>' +
   '<text x="178" y="264" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#244d3e">Trúng (1/2)</text>' +
   '<text x="178" y="318" font-family="Arial,sans-serif" font-size="12" fill="#466357">Trượt (1/2)</text>' +
   '<rect x="264" y="120" width="184" height="30" rx="6" fill="#ffffff" stroke="#c8dac0"/>' +
   '<text x="274" y="140" font-family="Arial,sans-serif" font-size="12.5" fill="#466357">TT: (1/3)×(1/2) = 1/6</text>' +
   '<rect x="264" y="174" width="184" height="32" rx="6" fill="#244d3e"/>' +
   '<text x="274" y="195" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">TK: (1/3)×(1/2) = 1/6 ✓</text>' +
   '<rect x="264" y="246" width="184" height="32" rx="6" fill="#244d3e"/>' +
   '<text x="274" y="267" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">KT: (2/3)×(1/2) = 2/6 ✓</text>' +
   '<rect x="264" y="302" width="184" height="30" rx="6" fill="#ffffff" stroke="#c8dac0"/>' +
   '<text x="274" y="322" font-family="Arial,sans-serif" font-size="12.5" fill="#466357">KK: (2/3)×(1/2) = 2/6</text>' +
   '<text x="48" y="362" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#1d4436">Cộng 2 nhánh chọn: P = 1/6 + 2/6 = 3/6 = 1/2 ✓</text>' +
   '<rect x="482" y="64" width="288" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="500" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Hai máy độc lập</text>' +
   '<text x="500" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">P(hỏng) = 1/5 và 1/4 → Cả 2 chạy?</text>' +
   '<rect x="500" y="132" width="252" height="68" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="514" y="156" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1e446b">Đổi sang xác suất HOẠT ĐỘNG:</text>' +
   '<text x="514" y="182" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">M₁: 1 − 1/5 = 4/5 · M₂: 1 − 1/4 = 3/4</text>' +
   '<rect x="500" y="216" width="252" height="68" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="514" y="240" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#7c4d14">Nhân dọc 1 nhánh (độc lập):</text>' +
   '<text x="514" y="268" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#244d3e">P = (4/5) × (3/4) = 3/5 ✓</text>' +
   '<rect x="500" y="300" width="252" height="62" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="514" y="324" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">⚠ Bẫy: 1 − (1/5)×(1/4) = 19/20</text>' +
   '<text x="514" y="346" font-family="Arial,sans-serif" font-size="12.5" fill="#8a3f15">Đó là “ít nhất 1 máy chạy”, KHÔNG phải “cả 2”!</text>'
  ),
  imageWhy: 'Với hai lượt độc lập, trúng đúng một lần có hai cách. Trúng rồi trượt có xác suất (1/3) × (1/2) = 1/6. Trượt rồi trúng có xác suất (2/3) × (1/2) = 1/3. Tổng là 1/2.',
  check: ['Có hai lượt chơi. Đề yêu cầu tính xác suất trúng đúng một lượt. Vì sao em không tính trường hợp trúng cả hai lượt?', 'Đề yêu cầu đúng một lần trúng. Nhánh trúng cả hai chỉ được tính thêm nếu đề hỏi ít nhất một lần.'],
  applications: {
   math: [
    'Luyện quy tắc cộng, quy tắc nhân xác suất và cách phân biệt biến cố độc lập với biến cố xung khắc ở lớp 11–12.',
    'Trọng tâm ăn điểm trong đề thi Tốt nghiệp THPT và các bài kiểm tra ĐGNL.',
   ],
   realWorld: [
    'Tính độ tin cậy của hệ thống mạch nối tiếp (cả 2 cùng chạy) vs mạch song song dự phòng (ít nhất 1 chạy).',
    'Đánh giá xác suất thành công của chiến dịch bán hàng, kiểm thử sản phẩm qua nhiều bước độc lập.',
   ],
  },
  lessons: [
   {
    title: 'Luật vàng của Cây xác suất: “VÀ” là NHÂN, “HOẶC” là CỘNG',
    body:
     'Khi vẽ sơ đồ cây, mọi nhầm lẫn về công thức xác suất đều biến mất:\n' +
     '• Tại mỗi nút phân nhánh, tổng xác suất các nhánh con tỏa ra LUÔN BẰNG 1 (vd 1/3 + 2/3 = 1).\n' +
     '• Đi dọc 1 đường từ gốc đến lá (A VÀ B xảy ra đồng thời, độc lập) → NHÂN xác suất dọc đường đó.\n' +
     '• Gom nhiều lá khác nhau (nhánh 1 HOẶC nhánh 2 — xung khắc hoàn toàn) → CỘNG xác suất các lá.\n' +
     '• Kiểm chứng tối thượng: Cộng xác suất TẤT CẢ các lá của cây phải bằng đúng 1!',
    example:
     'Hai đồng xu cân đối tung độc lập: P(cả hai Ngửa) = P(N₁) × P(N₂) = (1/2) × (1/2) = 1/4.\n' +
     'Đúng 1 mặt Ngửa gồm 2 nhánh (N, S) và (S, N) → 1/4 + 1/4 = 1/2.',
    trap:
     'Sai: Cộng xác suất hai lần tung (1/2 + 1/2 = 1) khi tính “cả hai đều Ngửa”!\n' +
     'Đúng: Hai biến cố xảy ra ĐỒNG THỜI (lần 1 Ngửa VÀ lần 2 Ngửa) phải NHÂN: 1/2 × 1/2 = 1/4.',
   },
   {
    title: 'Phân biệt bốn câu hỏi về hai máy hoạt động độc lập',
    body:
     'Cùng một đề bài “Máy 1 hỏng 1/5, Máy 2 hỏng 1/4”, chỉ đổi vài chữ là ra 4 nhánh cây hoàn toàn khác nhau — hãy nhìn bảng đối chiếu này:',
    example:
     'Cho P(H₁) = 1/5 ⇒ P(T₁) = 4/5;  P(H₂) = 1/4 ⇒ P(T₂) = 3/4 (T = tốt, H = hỏng).\n' +
     '1. Cả hai máy cùng hoạt động (T₁T₂): (4/5) × (3/4) = 12/20 = 3/5.\n' +
     '2. Cả hai máy cùng hỏng (H₁H₂): (1/5) × (1/4) = 1/20.\n' +
     '3. Đúng 1 máy hoạt động (T₁H₂ hoặc H₁T₂): (4/5)(1/4) + (1/5)(3/4) = 4/20 + 3/20 = 7/20.\n' +
     '4. Ít nhất 1 máy hoạt động (= 1 − H₁H₂): 1 − 1/20 = 19/20.\n' +
     '• Tự kiểm chứng: 12/20 + 1/20 + 7/20 = 20/20 = 1 (khớp tuyệt đối!).',
    trap:
     'Sai: Tính “cả hai hoạt động” bằng cách lấy 1 − P(cả hai hỏng) = 19/20!\n' +
     'Đúng: Phủ định của “cả hai hỏng” là “ÍT NHẤT 1 máy tốt”, KHÔNG phải “cả hai đều tốt”.',
   },
   {
    title: 'Đừng bao giờ quên thứ tự khi tính “Đúng 1 lần thành công”',
    body:
     'Với 2 lượt bắn có xác suất trúng 1/3 và 1/2, “trúng đúng 1 lượt” KHÔNG CHỈ là lượt 1 trúng – lượt 2 trượt! Nó còn nhánh đối xứng: lượt 1 trượt – lượt 2 trúng.\n' +
     '• Vẽ và kiểm tra cả hai nhánh để tránh bỏ sót trường hợp.',
    example:
     'P(trúng đúng 1 lượt) = (1/3)(1 − 1/2) + (1 − 1/3)(1/2) = 1/6 + 2/6 = 1/2.',
    trap:
     'Sai: Quên tính nhánh thứ hai (chỉ tính 1/3 × 1/2 = 1/6).\n' +
     'Đúng: Có 2 vị trí cho lượt trúng → phải cộng đủ 2 nhánh: 1/6 + 2/6 = 1/2.',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Bóng đèn phòng khách có 2 công tắc nối tiếp: xác suất mỗi công tắc hoạt động là 0,9. Tính xác suất đèn sáng bình thường.'},
   {place: 'home', q: 'Hệ thống báo cháy có 2 cảm biến chạy song song (chỉ cần ít nhất 1 cảm biến báo là kêu), mỗi cái có xác suất hỏng 0,1: xác suất hệ thống báo cháy thành công là bao nhiêu?'},
   {place: 'road', q: 'Đi qua 2 ngã tư đèn đỏ độc lập, xác suất gặp đèn xanh ở mỗi ngã tư lần lượt là 0,6 và 0,5: xác suất gặp đúng 1 đèn xanh là bao nhiêu?'},
   {place: 'road', q: 'Hai cầu thủ đá phạt luân lưu độc lập có tỉ lệ thành công 0,8 và 0,7: xác suất cả hai đều ghi bàn là bao nhiêu?'},
   {place: 'school', q: 'Tung đồng xu 2 lần: vẽ nhanh 4 nhánh cây để giải thích vì sao xác suất ra 1 Ngửa 1 Sấp (1/2) cao gấp đôi ra 2 Ngửa (1/4).'},
   {place: 'school', q: 'Hai bạn làm bài độc lập có xác suất giải đúng một câu khó lần lượt là 0,4 và 0,5: xác suất có ít nhất một bạn giải được câu đó là bao nhiêu?'},
  ],
 },

 'LOG-12-0': {
  opening: 'Một xưởng làm tối đa 50 sản phẩm mỗi ngày. Giả sử lợi nhuận tăng dần đến mức 54 sản phẩm rồi mới giảm. Xưởng có thể làm 54 sản phẩm trong một ngày không? Sản xuất bao nhiêu thì có lợi nhất trong giới hạn của xưởng?',
  coreIdea: 'Từ kích thước thật, xác định miền giá trị có thể dùng. Sau đó tìm điểm đạo hàm bằng 0, điểm đạo hàm không tồn tại và xét cả biên của miền.',
  svg: wrapSvg('Tối ưu bằng đạo hàm có ràng buộc: Miền khả thi → Điểm dừng & Biên',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: Cắt 4 góc vuông cạnh x từ tấm 12×12</text>' +
   '<g transform="translate(86,108)">' +
   '<rect x="0" y="0" width="136" height="136" fill="#e2efd4" stroke="#244d3e" stroke-width="2.5"/>' +
   '<rect x="0" y="0" width="28" height="28" fill="#fff3e6" stroke="#c85a32" stroke-width="2" stroke-dasharray="4 3"/>' +
   '<rect x="108" y="0" width="28" height="28" fill="#fff3e6" stroke="#c85a32" stroke-width="2" stroke-dasharray="4 3"/>' +
   '<rect x="0" y="108" width="28" height="28" fill="#fff3e6" stroke="#c85a32" stroke-width="2" stroke-dasharray="4 3"/>' +
   '<rect x="108" y="108" width="28" height="28" fill="#fff3e6" stroke="#c85a32" stroke-width="2" stroke-dasharray="4 3"/>' +
   '<rect x="28" y="28" width="80" height="80" fill="#ffffff" stroke="#477659" stroke-width="2" stroke-dasharray="5 3"/>' +
   '<text x="9" y="19" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#c85a32">x</text>' +
   '<text x="42" y="72" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">12 − 2x</text>' +
   '<text x="148" y="40" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#8a3f15">ĐK: 0 &lt; x &lt; 6</text>' +
   '<text x="148" y="68" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">Đáy: (12−2x)²</text>' +
   '<text x="148" y="92" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">Cao: x</text>' +
   '<text x="148" y="118" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">V = x(12−2x)²</text>' +
   '</g>' +
   '<rect x="48" y="256" width="318" height="106" rx="10" fill="#244d3e"/>' +
   '<text x="64" y="282" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#d9ecc4">V\'(x) = 12(x − 2)(x − 6) = 0</text>' +
   '<text x="64" y="306" font-family="Arial,sans-serif" font-size="13.5" fill="#ffffff">• x = 6 loại (vì x &lt; 6, đáy bằng 0!)</text>' +
   '<text x="64" y="330" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#ffffff">• x = 2 ∈ (0; 6) → V_max = 2×8² = 128 cm³ ✓</text>' +
   '<text x="64" y="352" font-family="Arial,sans-serif" font-size="12.5" fill="#d9ecc4">Mẹo tổng quát tấm cạnh a: luôn cắt x = a / 6!</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: f(x) = 6x − x² trên 2 miền khác nhau</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#466357">Đạo hàm: f\'(x) = 6 − 2x = 0 ⇔ điểm dừng x = 3</text>' +
   '<rect x="426" y="132" width="322" height="92" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>' +
   '<text x="442" y="156" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Trường hợp A: Miền [0, 5]</text>' +
   '<text x="442" y="180" font-family="Arial,sans-serif" font-size="13.5" fill="#2f664b">• Điểm dừng x = 3 ∈ [0, 5] (nằm trong miền!)</text>' +
   '<text x="442" y="204" font-family="Arial,sans-serif" font-size="14.5" font-weight="700" fill="#244d3e">• So f(0)=0, f(3)=9, f(5)=5 → max = 9 tại x=3 ✓</text>' +
   '<rect x="426" y="238" width="322" height="122" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="2"/>' +
   '<text x="442" y="264" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Trường hợp B: Miền [4, 8]</text>' +
   '<text x="442" y="288" font-family="Arial,sans-serif" font-size="13.5" fill="#c85a32">• Điểm dừng x = 3 ∉ [4, 8] (LOẠI NGAY!)</text>' +
   '<text x="442" y="312" font-family="Arial,sans-serif" font-size="13.5" fill="#1d4436">• Trên [4, 8]: f\'(x) &lt; 0 (hàm giảm dần)</text>' +
   '<text x="442" y="338" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">• max = f(4) = 6×4 − 16 = 8  (tại biên!) ✓</text>'
  ),
  imageWhy: 'Cắt hình vuông cạnh x ở mỗi góc tấm bìa cạnh 12. Đáy hộp còn cạnh 12 − 2x nên 0 < x < 6. Trong hai nghiệm của đạo hàm chỉ x = 2 thuộc miền. Thể tích tăng trước 2 rồi giảm sau 2.',
  check: ['Cắt ở mỗi góc tấm bìa hình vuông cạnh 12 cm một hình vuông cạnh x cm, rồi gấp các mép lên làm hộp. Vì sao x = 6 không tạo được hộp?', 'Khi đó cạnh đáy bằng 12 − 2 × 6 = 0. Hộp không còn đáy có diện tích dương.'],
  applications: {
   math: [
    'Chinh phục câu Toán thực tế ứng dụng đạo hàm (tối ưu thể tích, chi phí, lợi nhuận, quãng đường ngắn nhất) trong đề Tốt nghiệp THPT & ĐGNL.',
    'Cắt mỗi góc của tấm bìa vuông cạnh 12 cm một hình vuông cạnh 2 cm. Gấp bốn mép lên, đáy hộp có cạnh 8 cm. Em tính thể tích bằng 8 × 8 × 2 = 128 cm³.',
   ],
   realWorld: [
    'Thiết kế bao bì, hộp giấy, lon nước ngọt sao cho chứa thể tích lớn nhất với ít nguyên liệu nhất.',
    'Chọn sản lượng sản xuất hoặc giá bán tối ưu dưới ràng buộc công suất nhà máy và ngân sách có hạn.',
   ],
  },
  lessons: [
   {
    title: 'Quy trình 4 bước giải mọi bài tối ưu thực tế THPT 2025+',
    body:
     'Đề thi THPT mới và ĐGNL cực chuộng bài toán tối ưu thực tế trả lời ngắn. Muốn không bao giờ mất điểm oan:\n' +
     '• Bước 1 (Đặt biến & Chốt miền khả thi D): Ghi rõ ràng buộc hình học/kinh tế (ví dụ 0 < x < 6, hoặc x ∈ [0, 3], hoặc x ∈ N*).\n' +
     '• Bước 2 (Lập hàm mục tiêu f(x) 1 biến): Dùng ràng buộc phụ để khử bớt ẩn thừa.\n' +
     '• Bước 3 (Tìm điểm dừng TRONG miền D): Giải f\'(x) = 0, gạch ngay mọi nghiệm nằm NGOÀI D!\n' +
     '• Bước 4 (Bảng biến thiên / So sánh biên): So giá trị tại điểm dừng hợp lệ và 2 đầu mút; nếu x phải nguyên thì thử hai số nguyên gần nhất ⌊x₀⌋ và ⌈x₀⌉.',
    example:
     'Với P(x) = 8x − x² trên [0, 3]:\n' +
     '• P\'(x) = 8 − 2x = 0 ⇔ x = 4 ∉ [0, 3].\n' +
     '• Trên [0, 3], P\'(x) > 0 (đồng biến) → P đạt lớn nhất tại biên phải x = 3 với P(3) = 15.',
    trap:
     'Sai: Cứ giải f\'(x) = 0 ra x = 4 rồi khoanh luôn x = 4 dù miền chỉ là [0, 3]!\n' +
     'Đúng: Luôn kiểm xem nghiệm đạo hàm có nằm trong miền cho phép không.',
   },
   {
    title: 'Ví dụ mẫu thiết kế hộp không nắp (cắt 4 góc vuông cạnh x)',
    body:
     'Khi tìm giá trị lớn nhất hoặc nhỏ nhất trong bài hình học, em cần biết đại lượng nào có thể thay đổi.',
    example:
     'Ví dụ: Từ tấm bìa vuông cạnh 12 cm, cắt 4 hình vuông cạnh x (cm) ở 4 góc rồi gấp thành hộp không nắp. Tìm x để thể tích lớn nhất.\n' +
     '• Bước 1 (Miền khả thi): Cạnh đáy còn lại là (12 − 2x) > 0 và x > 0 ⇒ 0 < x < 6.\n' +
     '• Bước 2 (Hàm thể tích): V(x) = x(12 − 2x)² = 4x³ − 48x² + 144x.\n' +
     '• Bước 3 (Đạo hàm): V\'(x) = 12x² − 96x + 144 = 12(x − 2)(x − 6).\n' +
     '  V\'(x) = 0 ⇔ x = 2 (thuộc (0; 6)) hoặc x = 6 (loại).\n' +
     '• Bước 4 (Xét dấu): V\'(x) > 0 trên (0; 2) và V\'(x) < 0 trên (2; 6) ⇒ V đạt cực đại duy nhất tại x = 2 cm (V_max = 128 cm³).',
    trap:
     'Sai: Nhầm cạnh đáy là (12 − x) thay vì (12 − 2x) (quên rằng MỖI cạnh bị cắt cả 2 góc hai đầu!).\n' +
     'Đúng: Mỗi cạnh mất x ở đầu trái và x ở đầu phải → còn 12 − 2x.',
   },
   {
    title: 'Nếu chỉ được bán nguyên chiếc thì chọn số nào?',
    body:
     'Khi x là số áo, em chỉ chọn được số nguyên trong phạm vi đề cho. Đồ thị có thể đạt đỉnh ở giữa hai số nguyên.\n' +
     '• Nếu lợi nhuận tăng đến đỉnh rồi giảm, hãy thử số nguyên ngay trước và ngay sau đỉnh, miễn là chúng nằm trong phạm vi cho phép.\n' +
     '• Nếu đồ thị đổi chiều nhiều lần, kiểm tra các số nguyên sát mỗi điểm đổi chiều và cả hai đầu của khoảng số nguyên cho phép.',
    example:
     'Một cửa hàng bán từ 0 đến 20 chiếc áo. Lợi nhuận tính bằng nghìn đồng là P(x) = 500 − 100(x − 12,6)². Bình phương nhỏ nhất khi x = 12,6. Hai số nguyên gần nhất là 12 và 13. Tính được P(12) = 464 và P(13) = 484. Bán 13 chiếc thì lãi nhiều nhất, được 484 nghìn đồng.',
    trap:
     'Sai: Giữ nguyên đáp án 12,6 chiếc áo hoặc quên đọc đơn vị (đề hỏi x bằng mấy cm hay hỏi V_max bằng mấy cm³?).\n' +
     'Đúng: Đọc kỹ câu hỏi cuối đề: hỏi ĐẠT TẠI x hay hỏi GIÁ TRỊ LỚN NHẤT f(x)!',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Cắt 4 góc vuông từ tấm bìa vuông cạnh 30 cm để gấp khay đựng đồ không nắp: dùng mẹo a/6 tính nhanh cạnh x tối ưu.'},
   {place: 'home', q: 'Nếu lợi nhuận bán hàng theo số lô x ∈ [0, 3] là P(x) = 8x − x² (triệu đồng), vì sao không thể sản xuất ở điểm đỉnh x = 4?'},
   {place: 'road', q: 'Tiêu thụ nhiên liệu một tàu thủy chạy vận tốc v (km/h) tốn chi phí tỉ lệ với (a/v + b·v): vì sao chạy quá chậm lẫn quá nhanh đều tốn tiền hơn mức vận tốc tối ưu ở giữa?'},
   {place: 'road', q: 'Kéo đường dây điện từ trạm trên bờ ra hòn đảo: đi thẳng đường chim bay ngắn hơn nhưng giá dây dưới nước đắt gấp đôi trên bờ — bài toán đạo hàm giúp tối ưu đại lượng nào?'},
   {place: 'school', q: 'Với f(x) = 6x − x², vì sao giá trị lớn nhất trên [0, 5] là 9 nhưng trên [4, 8] chỉ còn 8?'},
   {place: 'school', q: 'Khi giải ra điểm cực đại x = 7,4 sản phẩm, em cần kiểm tra những giá trị nguyên nào trước khi kết luận?'},
  ],
 },

 'LOG-12-1': {
  opening: 'Một lớp có 30 bạn. Trong 12 bạn đi xe đạp có 5 bạn đeo kính. Nếu đã biết bạn được chọn đi xe đạp, em tính tỉ lệ đeo kính trong nhóm 12 hay nhóm 30?',
  coreIdea: 'Khi đề cho biết một điều đã xảy ra, hãy giới hạn việc đếm trong nhóm thỏa thông tin ấy. Trong nhóm đó, đếm tiếp các trường hợp cần tìm.',
  svg: wrapSvg('Đổi góc nhìn với Xác suất có điều kiện & Bayes: Thu hẹp mẫu số!',
   '<rect x="30" y="64" width="355" height="316" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>' +
   '<text x="48" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 1: 60 vé online (6 đổi), 40 quầy (4 đổi)</text>' +
   '<text x="48" y="114" font-family="Arial,sans-serif" font-size="13.5" fill="#355849">Biết chọn trúng 1 vé ĐÃ ĐỔI → P(Online | Đổi)?</text>' +
   '<rect x="48" y="130" width="318" height="122" rx="8" fill="#ffffff" stroke="#85a68c" stroke-width="1.5"/>' +
   '<line x1="154" y1="130" x2="154" y2="252" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="258" y1="130" x2="258" y2="252" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="48" y1="168" x2="366" y2="168" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<line x1="48" y1="210" x2="366" y2="210" stroke="#c8dac0" stroke-width="1.5"/>' +
   '<rect x="155" y="131" width="102" height="120" fill="#fff3e6" opacity="0.85"/>' +
   '<text x="64" y="155" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Kênh mua</text>' +
   '<text x="174" y="155" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#c85a32">Đã đổi ✓</text>' +
   '<text x="278" y="155" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#466357">Giữ nguyên</text>' +
   '<text x="64" y="195" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Online (60)</text>' +
   '<text x="196" y="195" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">6</text>' +
   '<text x="300" y="195" font-family="Arial,sans-serif" font-size="14" fill="#466357">54</text>' +
   '<text x="64" y="237" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#1d4436">Quầy (40)</text>' +
   '<text x="196" y="237" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a3f15">4</text>' +
   '<text x="300" y="237" font-family="Arial,sans-serif" font-size="14" fill="#466357">36</text>' +
   '<rect x="48" y="268" width="318" height="94" rx="10" fill="#244d3e"/>' +
   '<text x="64" y="294" font-family="Arial,sans-serif" font-size="13.5" font-weight="700" fill="#d9ecc4">Chỉ nhìn cột cam (Đã đổi = 6 + 4 = 10 vé!):</text>' +
   '<text x="64" y="324" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">P(Online | Đổi) = 6 / 10 = 0,6 ✓</text>' +
   '<text x="64" y="348" font-family="Arial,sans-serif" font-size="12.5" fill="#d9ecc4">(Mẫu số thu hẹp từ 100 xuống đúng 10 vé đã đổi!)</text>' +
   '<rect x="405" y="64" width="365" height="316" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>' +
   '<text x="424" y="92" font-family="Arial,sans-serif" font-size="15.5" font-weight="700" fill="#1d4436">Ví dụ 2: Bayes bằng “Mẹo 1000 sản phẩm”</text>' +
   '<text x="424" y="114" font-family="Arial,sans-serif" font-size="13" fill="#466357">Xưởng A: 80%, lỗi 1% · Xưởng B: 20%, lỗi 4%</text>' +
   '<rect x="426" y="130" width="322" height="62" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.5"/>' +
   '<text x="442" y="154" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Giả định lô 1000 món → Xưởng A: 800 món</text>' +
   '<text x="442" y="178" font-family="Arial,sans-serif" font-size="14" fill="#2c537d">Số món lỗi của A = 1% × 800 = 8 món lỗi</text>' +
   '<rect x="426" y="204" width="322" height="62" rx="10" fill="#fff3e6" stroke="#c85a32" stroke-width="1.5"/>' +
   '<text x="442" y="228" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a3f15">Xưởng B: 200 món (20% còn lại)</text>' +
   '<text x="442" y="252" font-family="Arial,sans-serif" font-size="14" fill="#8a3f15">Số món lỗi của B = 4% × 200 = 8 món lỗi</text>' +
   '<rect x="426" y="278" width="322" height="84" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>' +
   '<text x="442" y="304" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7c4d14">Biết món BỊ LỖI → Tổng lỗi = 8 + 8 = 16 món</text>' +
   '<text x="442" y="332" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#244d3e">P(B | Lỗi) = 8 / 16 = 1/2 = 50% ✓</text>' +
   '<text x="442" y="354" font-family="Arial,sans-serif" font-size="12.5" fill="#8a3f15">B làm ít (20%) nhưng tỉ lệ lỗi gấp 4 → gánh 50% lỗi!</text>'
  ),
  imageWhy: 'Biết vé đã đổi, ta chỉ xét 6 + 4 = 10 vé đã đổi. Có 6 vé mua trực tuyến trong số đó. Nếu chọn ngẫu nhiên đều, xác suất cần tìm là 6/10.',
  check: ['Có 60 vé mua trực tuyến, trong đó 6 vé đã đổi ngày. Có thêm 4 vé mua tại quầy đã đổi ngày. Chọn ngẫu nhiên đều một vé trong nhóm mua trực tuyến. Xác suất vé đó đã đổi ngày là bao nhiêu?', 'Nhóm được xét lúc này là 60 vé mua trực tuyến. Có 6 vé đã đổi nên xác suất là 6/60 = 1/10.'],
  applications: {
   math: [
    'Phân biệt P(A|B) với P(B|A) bằng cách xác định biến cố đã biết ở Chương Xác suất có điều kiện & Công thức Bayes lớp 12 (CT GDPT 2018).',
    'Chuyên đề trọng tâm mới rất hay xuất hiện ở dạng Đúng/Sai và Trả lời ngắn của đề Tốt nghiệp THPT & ĐGNL.',
   ],
   realWorld: [
    'Đọc đúng kết quả xét nghiệm y khoa (dương tính giả: biết xét nghiệm dương tính, khả năng thực sự mắc bệnh là bao nhiêu?).',
    'Bộ lọc thư rác (Spam Filter), chẩn đoán lỗi dây chuyền nhà máy và suy luận dữ liệu trong AI/Machine Learning.',
   ],
  },
  lessons: [
   {
    title: 'Phân biệt cực rạch ròi P(A | B) với P(B | A)',
    body:
     'Ký hiệu P(A | B) đọc là: “Xác suất xảy ra A, BIẾT RẰNG B ĐÃ XẢY RA”.\n' +
     '• Biến cố đứng SAU vạch dọc (B) chính là MẪU SỐ MỚI (tập đã thu hẹp!).\n' +
     '• Biến cố đứng TRƯỚC vạch dọc (A) là phần ta muốn đếm TRONG tập B đó: P(A | B) = n(A ∩ B) / n(B).\n' +
     '• Lưu ý sống còn: P(Lỗi | B) = 4% KHÁC HOÀN TOÀN với P(B | Lỗi) = 50%!',
    example:
     '100 món hàng có 20 món đỏ, trong đó có 5 món lỗi:\n' +
     '• Hỏi P(Lỗi | Đỏ): Biết món đó MÀU ĐỎ (mẫu số = 20), có 5 món lỗi → P = 5/20 = 25%.\n' +
     '• (Nếu lấy 5/100 = 5% thì đó là P(Đỏ VÀ Lỗi), không phải xác suất có điều kiện!).',
    trap:
     'Sai: Chia cho tổng 100 ban đầu (5/100) thay vì chia cho nhóm điều kiện 20 món đỏ (5/20).\n' +
     'Đúng: Thấy chữ “Biết rằng…”, “Trong nhóm…”, “Nếu chọn một bạn học nhạc…” → gạch ngay tổng cũ, đặt nhóm điều kiện làm mẫu số!',
   },
   {
    title: 'Ví dụ mẫu Công thức Bayes bằng “Kỹ thuật 1000 sản phẩm” (không sợ quên công thức!)',
    body:
     'Công thức Bayes chuẩn P(B|L) = [P(B)·P(L|B)] / [P(A)·P(L|A) + P(B)·P(L|B)] rất dễ bấm nhầm máy tính. Nếu em chuyển phần trăm sang số lượng nguyên trên 1000 món, mọi thứ sáng như ban ngày:',
    example:
     'Ví dụ: Xưởng A làm 80% sản phẩm (tỉ lệ lỗi 1%), Xưởng B làm 20% sản phẩm (tỉ lệ lỗi 4%). Lấy ngẫu nhiên 1 món thấy bị lỗi. Tính xác suất món đó do Xưởng B làm.\n' +
     '• Bước 1 (Chọn tổng đẹp 1000 sản phẩm):\n' +
     '  – Xưởng A làm 80% × 1000 = 800 sản phẩm → số lỗi của A = 1% × 800 = 8 sản phẩm.\n' +
     '  – Xưởng B làm 20% × 1000 = 200 sản phẩm → số lỗi của B = 4% × 200 = 8 sản phẩm.\n' +
     '• Bước 2 (Thu hẹp xuống nhóm BỊ LỖI): Tổng số sản phẩm lỗi = 8 + 8 = 16 sản phẩm.\n' +
     '• Bước 3 (Tính tỉ số): P(B | Lỗi) = 8 / 16 = 1/2 = 0,5 (50%).\n' +
     '• Đối chiếu công thức Bayes: (0,2 × 0,04) / (0,8 × 0,01 + 0,2 × 0,04) = 0,008 / 0,016 = 0,5 ✓!',
    trap:
     'Sai: Nghĩ Xưởng B có tỉ lệ lỗi 4% nên trả lời luôn 4% hoặc 20%!\n' +
     'Đúng: Phải cân cả hai yếu tố: tỉ trọng sản lượng (80% vs 20%) VÀ tỉ lệ lỗi riêng (1% vs 4%).',
   },
   {
    title: 'Nghịch lý trực giác Bayes & Cách tự kiểm tra nhanh',
    body:
     'Tại sao một xét nghiệm chính xác 99% đôi khi vẫn có thể cho kết quả dương tính giả rất cao nếu căn bệnh đó cực hiếm (ví dụ 0,1% dân số)?\n' +
     '• Dùng ngay “Mẹo 10 000 người”: chỉ 10 người mắc bệnh (≈ 10 dương tính thật), nhưng 9990 người khỏe × 1% sai số ≈ 100 dương tính giả! Vậy trong 110 ca dương tính, chỉ có 10/110 ≈ 9% thực sự mắc bệnh!\n' +
     '• Đó chính là sức mạnh đổi góc nhìn của tư duy Bayes: Đừng bao giờ bỏ qua tỉ lệ nền (Base Rate)!',
    example:
     'Trong 30 bạn học nhạc có 12 bạn chơi đàn → chọn đều 1 bạn trong nhóm học nhạc, P(chơi đàn | học nhạc) = 12/30 = 2/5 = 0,4.',
    trap:
     'Sai: Quên tính tổng xác suất toàn phần ở mẫu số Bayes (quên cộng nhánh lỗi của Xưởng A vào mẫu số).\n' +
     'Đúng: Mẫu số luôn là TỔNG MỌI NHÁNH dẫn tới thông tin đã biết (Lỗi từ A + Lỗi từ B).',
   },
  ],
  lifeQuestions: [
   {place: 'home', q: 'Trong ngăn kéo có 10 tất đen (2 chiếc rách) và 6 tất trắng (1 chiếc rách): nhắm mắt lấy được 1 chiếc tất rách, xác suất đó là tất đen là bao nhiêu?'},
   {place: 'home', q: 'Hộp thư đến có 80% email thường (5% chứa chữ “miễn phí”) và 20% email rác (60% chứa chữ “miễn phí”): thấy 1 email có chữ “miễn phí”, xác suất nó là thư rác cao đến mức nào?'},
   {place: 'road', q: 'Một giao lộ có 70% xe máy và 30% ô tô; tỉ lệ vượt đèn đỏ tương ứng là 2% và 1%. Biết có 1 xe vừa vượt đèn đỏ, xác suất đó là xe máy là bao nhiêu?'},
   {place: 'road', q: 'Hai nhà cung cấp giao 60% và 40% đơn hàng; tỉ lệ giao trễ lần lượt là 5% và 10%. Đơn hàng của em bị giao trễ — khả năng cao hơn là do nhà cung cấp nào?'},
   {place: 'school', q: 'Lớp 12A có 40 học sinh, trong đó 25 bạn thích Toán và 15 bạn vừa thích Toán vừa thích Lý: chọn ngẫu nhiên một bạn thích Toán, xác suất bạn đó cũng thích Lý là bao nhiêu?'},
   {place: 'school', q: 'Giải thích cho bạn cùng bàn bằng ví dụ 1000 người tại sao P(Mắc bệnh | Dương tính) khác hoàn toàn P(Dương tính | Mắc bệnh).'},
  ],
 },
};
