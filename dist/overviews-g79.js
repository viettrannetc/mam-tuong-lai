// Topic-specific Vietnamese Overviews for Middle School (THCS: Grades 7, 8, 9) Math & English
// 40 Math topics (G07T01..G09T13) + 18 English topics (EN07T01..EN09T06) = 58 topics total.

export const OVERVIEWS_G79 = {
  // =========================================================================
  // TOÁN LỚP 7 (G07T01 – G07T13)
  // =========================================================================

  'G07T01': {
    pilotLayout: true,
    coreIdea: "Số hữu tỉ viết được dưới dạng phân số có tử và mẫu nguyên, mẫu khác 0. Nhiều phân số có thể chỉ cùng một số.",
    imageWhy: "Hai dải bằng nhau cùng tô đến một vị trí. Chia mỗi phần tư thành hai phần ta được 3/4 = 6/8.",
    check: ["Bình phương từng phân số 3/4 và 6/8. Hai kết quả có bằng nhau không? Em rút gọn để kiểm tra nhé.", "Có. Ta được 9/16 và 36/64. Chia cả tử và mẫu của 36/64 cho 4 được 9/16."],
    applications: {
      math: [
        'Khi cộng 1/3 và 1/6, em viết 1/3 thành 2/6. Lúc này các phần có cùng kích thước, nên tổng là 3/6, tức 1/2.',
        'Xuất hiện trong câu tính nhanh, tìm x có lũy thừa và so sánh lũy thừa lớn ở đề kiểm tra học kỳ 1 và đề thi HSG Toán 7.',
        'Bước đệm trực tiếp để lên số mũ nguyên âm, số mũ hữu tỉ và hàm số mũ ở THPT.'
      ],
      realWorld: [
        'Ghi chép thu chi, lãi suất, tỉ lệ phần trăm giảm giá hoặc nhiệt độ âm/dương trong bản tin thời tiết.',
        'Tính kích thước bản vẽ kỹ thuật, pha chế tỉ lệ dung dịch hoặc điều chỉnh công thức nấu ăn cho số người khác nhau.',
        'Biểu diễn sự tăng trưởng theo cấp số nhân như dung lượng bộ nhớ máy tính (2^10 byte) hay số tế bào phân chia.'
      ]
    },
    takeaways: [
      'Mọi số hữu tỉ đều viết được dạng a/b (a, b ∈ ℤ, b ≠ 0); hai số đối nhau có tổng bằng 0 và cách đều điểm 0 trên trục số.',
      'Quy tắc chuyển vế: chuyển một số hạng từ vế này sang vế kia phải đổi dấu (+ thành −, − thành +).',
      'Quy tắc lũy thừa cùng cơ số: x^m · x^n = x^(m+n); x^m : x^n = x^(m−n) (x ≠ 0, m ≥ n); (x^m)^n = x^(m·n); x^0 = 1 (x ≠ 0).',
      'Bẫy dấu ngoặc kinh điển: (−2)^2 = 4 nhưng −2^2 = −4; luôn bọc số âm trong ngoặc trước khi bình phương hay nâng lũy thừa.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Ngăn đông ở −18 °C, còn ngăn mát ở 4 °C. Nhiệt độ hai ngăn chênh nhau bao nhiêu độ? Số đối của −18 là số nào?'},
      {place: 'home', q: 'Nếu em gấp đôi một tờ giấy A4 liên tiếp 4 lần, số lớp giấy tạo thành viết dưới dạng lũy thừa là bao nhiêu và dày gấp mấy lần ban đầu?'},
      {place: 'home', q: 'Kiểm tra công thức làm bánh ghi 3/4 cốc sữa cho 2 người: nếu làm cho 5 người thì cần bao nhiêu phần cốc sữa?'},
      {place: 'home', q: 'Ghi thử sổ chi tiêu tuần này bằng số hữu tỉ dương (tiền tiết kiệm được) và âm (tiền đã tiêu), rồi cộng lại xem cuối tuần em còn dư bao nhiêu.'},
      {place: 'road', q: 'Đi qua biển báo độ cao hoặc hầm chui có ghi độ sâu −4,5 m so với mặt đường: hãy đặt điểm đó trên trục số so với cột đèn cao +6,5 m.'},
      {place: 'road', q: 'Thấy một cửa hàng giảm giá 1/5 rồi lại giảm thêm 1/10 trên giá mới: phần giá phải trả chiếm bao nhiêu phần giá gốc?'},
      {place: 'road', q: 'Khi chạy xe đạp đi hết 3/4 quãng đường dài 2,4 km, em nhẩm nhanh xem còn cách đích bao nhiêu km.'},
      {place: 'school', q: 'Trong tiết Tin học, 1 KB bằng 2^10 byte và 1 MB bằng 2^10 KB: vậy 1 MB bằng 2 mũ mấy byte?'},
      {place: 'school', q: 'Trong (−3)², cả số −3 được bình phương. Trong −3², em bình phương 3 rồi đặt dấu trừ trước kết quả. Hai giá trị này cộng lại bằng bao nhiêu?'},
      {place: 'school', q: 'Khi kiểm tra lại bài tìm x ở lớp, em thử chuyển vế ngược lại và thay nghiệm vào biểu thức gốc xem hai vế có bằng nhau không.'}
    ]
  },

  'G07T02': {
    pilotLayout: true,
    coreIdea: "Căn bậc hai số học của một số không âm là số không âm có bình phương bằng số đó.",
    imageWhy: "Hai điểm −3 và 3 cách đều 0. Cả hai số đều có bình phương bằng 9, nhưng ký hiệu √9 chỉ giá trị không âm là 3.",
    check: ["Phương trình x² = 9 có mấy nghiệm?", "Có hai nghiệm, −3 và 3. Khác với câu hỏi tính √9, lần này ta tìm mọi x có bình phương bằng 9."],
    applications: {
      math: [
        'Chuẩn bị trực tiếp cho định lí Pythagore lớp 8 và chuyên đề rút gọn căn thức bậc hai chiếm điểm trọng tâm thi vào lớp 10.',
        'Muốn ước lượng √20, em thử 4² = 16 và 5² = 25. Vì 16 < 20 < 25 nên √20 nằm giữa 4 và 5.',
        'Trên trục số, đánh dấu 1,4 và 1,5. Vì 1,4² < 2 < 1,5² nên điểm biểu diễn √2 nằm giữa hai mốc này.'
      ],
      realWorld: [
        'Tỉ lệ khổ giấy A4, A3, A5 theo chuẩn quốc tế ISO 216 đúng bằng √2 : 1 để khi gấp đôi vẫn giữ nguyên tỉ lệ hình chữ nhật.',
        'Tính cạnh khu vườn hình vuông khi biết trước diện tích đất hoặc tính đường chéo màn hình TV, điện thoại.',
        'Số vô tỉ π ≈ 3,14159... dùng trong mọi tính toán bánh xe, đường ống nước, đồng hồ và quỹ đạo vệ tinh.'
      ]
    },
    takeaways: [
      'Căn bậc hai số học của a ≥ 0 (ký hiệu √a) là số KHÔNG ÂM x sao cho x^2 = a; số âm không có căn bậc hai trong ℝ.',
      'Số thập phân hữu hạn và vô hạn tuần hoàn đều là số hữu tỉ (ℚ); số thập phân vô hạn không tuần hoàn là số vô tỉ (𝕀).',
      'Ước lượng căn: vì 9 < 11 < 16 nên 3 < √11 < 4; cách kẹp này giúp kiểm tra nhanh kết quả bấm máy tính.',
      'Tập hợp số thực ℝ = ℚ ∪ 𝕀; mỗi số thực ứng với duy nhất một điểm trên trục số và ngược lại.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Lấy một tờ giấy A4 đo chiều dài và chiều rộng rồi chia cho nhau: kết quả có xấp xỉ √2 ≈ 1,414 không?'},
      {place: 'home', q: 'Quan sát nền gạch vuông phòng khách. Nếu mỗi viên gạch có diện tích 3 600 cm², em tính nhẩm cạnh viên gạch bằng căn bậc hai là bao nhiêu cm?'},
      {place: 'home', q: 'Nếu muốn làm một chiếc khăn bàn hình vuông có diện tích đúng 2 m², cạnh khăn là √2 m — em thử ước lượng nó nằm giữa 1,4 m và 1,5 m xem gần số nào hơn.'},
      {place: 'home', q: 'Thử lấy máy tính chia 1 : 3 và 1 : 7 xem chu kỳ lặp lại của số thập phân vô hạn tuần hoàn dài mấy chữ số.'},
      {place: 'road', q: 'Nhìn một mảnh sân vuông ở công viên có bảng ghi diện tích khoảng 50 m². Em ước lượng nhanh cạnh sân dài khoảng bao nhiêu mét (giữa 7 m và 8 m)?'},
      {place: 'road', q: 'Thấy một vòng xuyến giao thông hình tròn, em nhớ số π là số vô tỉ — vì sao kỹ sư chỉ cần lấy gần đúng 3,14 hoặc 3,1416 khi đo chu vi thực tế?'},
      {place: 'road', q: 'Khi đi ngang qua biển quảng cáo màn hình LED vuông lớn, nếu người ta bảo diện tích là 10 m², cạnh màn hình có phải là một số nguyên mét không?'},
      {place: 'school', q: 'Trên bảng kẻ ô ly ở lớp, vẽ một hình vuông 1×1 rồi dùng compa quay đường chéo xuống trục số để tự tay định vị điểm √2.'},
      {place: 'school', q: 'Đố bạn cùng bàn tìm lỗi sai trong câu: “√9 = ±3” và giải thích sự khác nhau giữa căn bậc hai số học với phương trình x^2 = 9.'},
      {place: 'school', q: 'Trong giờ Toán, khi đề cho tập hợp gồm −2; 0,(3); √5; √16; π, em phân loại thật nhanh số nào thuộc ℚ và số nào thuộc 𝕀.'}
    ]
  },

  'G07T03': {
    pilotLayout: true,
    coreIdea: "Giá trị tuyệt đối của một số là khoảng cách từ điểm biểu diễn số đó đến 0 trên trục số.",
    imageWhy: "Đếm vạch từ −3 tới 0 và từ 3 tới 0. Cả hai đều cách 0 ba đơn vị, nên giá trị tuyệt đối đều là 3.",
    check: ["Số −4 nhỏ hơn −3, vậy giá trị tuyệt đối của nó có nhỏ hơn không?", "Không. Điểm −4 xa 0 hơn nên giá trị tuyệt đối bằng 4, lớn hơn 3."],
    applications: {
      math: [
        'Cốt lõi để phá dấu giá trị tuyệt đối trong hằng đẳng thức √(A^2) = |A| lớp 9 và giải phương trình, bất phương trình chứa dấu trị tuyệt đối ở THPT.',
        'Xuất hiện thường xuyên trong các bài tìm giá trị nhỏ nhất (GTNN), lớn nhất (GTLN) dạng |x − a| + b ở đề HSG THCS.',
        'Quy tắc làm tròn theo độ chính xác d giúp làm tròn đúng yêu cầu đề thi Vật lí, Hóa học và Toán thực tế lớp 9–10.'
      ],
      realWorld: [
        'Đo sai lệch nhiệt độ phòng điều hòa (ví dụ 25°C ± 0,5°C) hoặc sai số dung tích ghi trên chai nước, gói bánh (500 g ± 5 g).',
        'Tính độ chênh lệch độ cao, khoảng cách giữa hai trạm trên tuyến metro mà không phụ thuộc chiều đi hay chiều về.',
        'Làm tròn dân số thành phố, doanh thu hoặc quãng đường GPS đến hàng nghìn, hàng trăm cho dễ đọc và dễ báo cáo.'
      ]
    },
    takeaways: [
      'Định nghĩa: |x| = x nếu x ≥ 0 và |x| = −x nếu x < 0; luôn có |x| ≥ 0 và |−x| = |x| với mọi x ∈ ℝ.',
      'Giải |A(x)| = k: nếu k < 0 thì vô nghiệm; nếu k = 0 thì A(x) = 0; nếu k > 0 thì chia 2 trường hợp A(x) = k hoặc A(x) = −k.',
      'Quy tắc làm tròn với độ chính xác d: nếu d = 0,05 thì làm tròn đến hàng phần mười (gấp đôi d là 0,1); tổng quát độ chính xác d bằng một nửa đơn vị hàng làm tròn.',
      'Lỗi hay gặp: thấy |x − 3| = 5 chỉ giải mỗi x − 3 = 5 mà quên trường hợp x − 3 = −5, hoặc làm tròn sai hàng khi đề cho d = 50 (phải làm tròn đến hàng trăm).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cầm một gói mì hoặc hộp sữa xem khối lượng tịnh và cân thử bằng cân nhà bếp: độ lệch |m_thực − m_nhãn| bằng bao nhiêu gam?'},
      {place: 'home', q: 'Nếu nhiệt độ mục tiêu của tủ mát là 4°C và sai số cho phép là |T − 4| ≤ 1,5, nhiệt độ tủ mát được phép nằm trong khoảng nào?'},
      {place: 'home', q: 'Xem hóa đơn điện tháng này (ví dụ 684 320 đồng). Hãy làm tròn số tiền đó với độ chính xác d = 500 đồng và d = 5 000 đồng.'},
      {place: 'home', q: 'Đo chiều cao của em và anh/chị/em trong nhà: hiệu chiều cao |h1 − h2| có thay đổi nếu em đổi thứ tự lấy h2 − h1 không?'},
      {place: 'road', q: 'Trên đường cao tốc, cột mốc ghi km 12 còn nhà bà ngoại ở km 27: khoảng cách giữa hai điểm là |12 − 27| hay |27 − 12| và bằng bao nhiêu km?'},
      {place: 'road', q: 'Ứng dụng bản đồ báo quãng đường dài 3,47 km nhưng bạn em nói “tầm 3,5 km”: bạn ấy đã làm tròn với độ chính xác d bằng bao nhiêu?'},
      {place: 'road', q: 'Khi bước vào siêu thị thấy bảng giá 199 000 đồng, nhiều người đọc là 200 nghìn — sai lệch tuyệt đối ở đây là bao nhiêu?'},
      {place: 'school', q: 'Trong giờ thí nghiệm Vật lí, ba lần đo độ dài cùng một thanh gỗ ra 15,2 cm; 15,4 cm; 15,3 cm: độ lệch tuyệt đối lớn nhất so với mức 15,3 cm là bao nhiêu?'},
      {place: 'school', q: 'Đố bạn cùng bàn giải nhanh phương trình |2x − 1| = −3 xem bạn có phát hiện ngay là vô nghiệm không.'},
      {place: 'school', q: 'Khi cô giáo ghi đề “làm tròn kết quả đến độ chính xác d = 0,005”, em xác định ngay cần làm tròn đến chữ số thập phân thứ mấy.'}
    ]
  },

  'G07T04': {
    pilotLayout: true,
    coreIdea: "Một tỉ lệ thức là hai tỉ số bằng nhau. Nhân cả hai số của một tỉ số với cùng số khác 0 thì tỉ số giữ nguyên.",
    imageWhy: "So 3 phần trong 4 với 6 phần trong 8. Cả số phần được chọn và tổng số phần đều gấp đôi, nên 3 : 4 = 6 : 8.",
    check: ["Tìm số còn thiếu trong 3 : 4 = 9 : □.", "Từ 3 lên 9 là gấp 3. Vậy lấy 4 × 3 = 12 để hai tỉ số bằng nhau."],
    applications: {
      math: [
        'Cầu nối quan trọng sang Định lí Thalès, Tam giác đồng dạng lớp 8 và hệ thức tỉ lệ trong hình học phẳng thi vào lớp 10.',
        'Công cụ chủ lực trong các bài toán chia phần, bài toán tìm x, y, z và chứng minh đẳng thức tỉ số trong đề HSG Toán 7.',
        'Hỗ trợ tư duy chuẩn hóa tỉ lệ khi giải phương trình, hệ phương trình có nhiều ẩn liên hệ theo tỉ số.'
      ],
      realWorld: [
        'Chia quỹ lớp, chia thưởng nhóm hoặc phân bổ nguyên liệu làm món ăn, pha sơn, trộn bê tông đúng công thức tỉ lệ.',
        'Đọc bản đồ địa lí và bản vẽ kiến trúc với tỉ lệ xích (ví dụ 1 : 100 000 hoặc 1 : 50) để đổi chính xác ra kích thước thật.',
        'Phóng to hoặc thu nhỏ ảnh, video trên máy tính sao cho đúng tỉ lệ khung hình (16:9, 4:3) mà không bị méo hình.'
      ]
    },
    takeaways: [
      'Tính chất cơ bản của tỉ lệ thức: nếu a/b = c/d thì tích chéo a·d = b·c (và ngược lại với b, d ≠ 0).',
      'Dãy tỉ số bằng nhau: a/b = c/d = e/f = (a + c + e)/(b + d + f) = (a − c + e)/(b − d + f) (khi các mẫu số tạo thành khác 0).',
      'Chiêu đặt k cực an toàn: từ x/2 = y/3 = z/5 đặt bằng k ⇒ x = 2k, y = 3k, z = 5k, rất hữu hiệu khi điều kiện có tích hoặc bình phương (như x·y = 24 hay x^2 + y^2 = 52).',
      'Bẫy hay gặp: nhân tử với số m nhưng quên nhân mẫu với m, hoặc cộng tử nhưng lại trừ mẫu làm sai dấu.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Khi pha nước chanh theo tỉ lệ 1 phần cốt chanh : 2 phần đường : 5 phần nước, nếu em muốn pha đủ 800 ml cho cả nhà thì mỗi nguyên liệu cần bao nhiêu ml?'},
      {place: 'home', q: 'Màn hình TV nhà em có tỉ lệ rộng : cao là 16 : 9; nếu đo chiều rộng khung hình là 96 cm, em dùng tỉ lệ thức tính chiều cao xem có khớp thước đo không.'},
      {place: 'home', q: 'Ba mẹ chia 300 000 đồng tiền lì xì hoặc thưởng cho hai anh em theo tỉ lệ số điểm tốt 2 : 3 — mỗi người nhận bao nhiêu?'},
      {place: 'home', q: 'Khi nấu cơm theo tỉ lệ gạo : nước = 1 : 1,2, nếu tăng từ 2 lon gạo lên 3,5 lon gạo thì cần bao nhiêu lon nước?'},
      {place: 'road', q: 'Nhìn bản đồ tỉ lệ 1 : 200 000, khoảng cách giữa nhà em và điểm dã ngoại đo được 4,5 cm: ngoài thực tế quãng đường dài bao nhiêu km?'},
      {place: 'road', q: 'Thấy một tiệm trà sữa bán ly cỡ M (500 ml) giá 30 000 đồng và cỡ L (700 ml) giá 42 000 đồng: hãy kiểm tra xem giá tiền và dung tích có lập thành tỉ lệ thức không.'},
      {place: 'road', q: 'Đi ngang qua một công trình đang trộn vữa theo tỉ lệ 1 bao xi măng : 4 xe cát, nếu dùng 6 bao xi măng thì thợ cần mấy xe cát?'},
      {place: 'school', q: 'Ba lớp 7A, 7B, 7C quyên góp sách theo tỉ lệ 3 : 4 : 5 và tổng cộng được 240 quyển: tính nhẩm nhanh số sách mỗi lớp góp được.'},
      {place: 'school', q: 'Trong bài tập Hình học, biết ba góc một tam giác tỉ lệ với 2 : 3 : 4 (tổng 180°), em tìm ngay số đo từng góc.'},
      {place: 'school', q: 'Khi làm bài tập nhóm, nhóm em có 2 bạn vẽ, 3 bạn viết nội dung; nếu muốn mở rộng thành đội 15 người giữ đúng tỉ lệ này thì cần mấy bạn vẽ?'}
    ]
  },

  'G07T05': {
    pilotLayout: true,
    coreIdea: "Tỉ lệ thuận giữ nguyên thương giữa hai đại lượng khi mẫu khác 0. Tỉ lệ nghịch giữ nguyên tích khác 0 của chúng.",
    imageWhy: "Cùng một công việc, nếu mỗi người làm nhanh như nhau thì khi gấp đôi số người, thời gian còn một nửa. Mỗi phép nhân trong hình đều cho 12 giờ công.",
    check: ["Ba người cùng làm một việc thì xong trong 4 giờ. Sáu người làm việc đó mất mấy giờ nếu ai cũng làm nhanh như nhau và không cản trở nhau?", "Ba người làm trong 4 giờ thì cần tổng cộng 3 × 4 = 12 giờ công. Chia đều cho 6 người, mỗi người làm 12 : 6 = 2 giờ."],
    applications: {
      math: [
        'Mở đường cho Hàm số bậc nhất y = ax (lớp 8), đồ thị đường thẳng qua gốc tọa độ và đường cong hypebol y = a/x ở THPT.',
        'Giải nhanh các bài toán lời văn về năng suất, chuyển động (s = v·t) và bài toán hệ phương trình thi vào lớp 10.',
        'Hai máy giống nhau cùng chạy có thể in gấp đôi số trang của một máy trong cùng thời gian. Nếu một máy chạy chậm hơn, em cần biết tốc độ của từng máy.'
      ],
      realWorld: [
        'Tính tiền mua hàng theo khối lượng, tính lượng xăng tiêu thụ theo quãng đường đi được (tỉ lệ thuận).',
        'Lập kế hoạch dọn lớp, chia nhóm làm dự án hoặc tính thời gian đến nơi khi thay đổi vận tốc xe trên cùng một quãng đường (tỉ lệ nghịch).',
        'Cơ chế truyền động bánh răng xe đạp: số răng và số vòng quay trong một phút tỉ lệ nghịch với nhau.'
      ]
    },
    takeaways: [
      'Tỉ lệ thuận: y = k·x (k ≠ 0) ⇒ y1/x1 = y2/x2 = k và x1/x2 = y1/y2 (tỉ số hai giá trị tương ứng luôn bằng nhau).',
      'Tỉ lệ nghịch: y = a/x hay x·y = a (a ≠ 0) ⇒ x1·y1 = x2·y2 = a và x1/x2 = y2/y1 (tỉ số hai giá trị này bằng NGHỊCH ĐẢO tỉ số hai giá trị kia).',
      'Mẹo phân biệt nhanh bằng câu hỏi thực tế: “Nếu đại lượng thứ nhất tăng gấp đôi thì đại lượng thứ hai tăng gấp đôi hay giảm một nửa?”',
      'Bẫy hay sai: chia một số thành các phần tỉ lệ nghịch với 2; 3; 4 chính là chia tỉ lệ thuận với 1/2; 1/3; 1/4, đừng lập nhầm x/2 = y/3 = z/4.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Khi mở 1 vòi nước chảy đầy bồn mất 30 phút: nếu mở thêm 1 vòi y hệt nữa cùng chảy thì thời gian đầy bồn tăng hay giảm, đây là tỉ lệ gì?'},
      {place: 'home', q: 'Cả nhà ăn hết 1 bao gạo 10 kg trong 12 ngày: nếu có thêm khách khiến số người ăn tăng gấp rưỡi (sức ăn như nhau), bao gạo sẽ hết trong mấy ngày?'},
      {place: 'home', q: 'Mẹ mua 2 kg cam hết 70 000 đồng: số tiền trả và số kg cam mua là tỉ lệ thuận hay nghịch, và 3,5 kg hết bao nhiêu?'},
      {place: 'home', q: 'Kiểm tra đồng hồ nước hoặc quạt điện: nếu bật quạt công suất cố định càng lâu thì số điện tiêu thụ càng tăng — hệ số tỉ lệ ở đây chính là đại lượng nào?'},
      {place: 'road', q: 'Trên cùng quãng đường 6 km từ nhà đến trường, nếu hôm nay em đạp xe nhanh gấp 1,2 lần hôm qua thì thời gian đi thay đổi thế nào?'},
      {place: 'road', q: 'Quan sát đĩa trước và líp sau của chiếc xe đạp: đĩa trước 42 răng, líp sau 14 răng. Khi đĩa quay 1 vòng thì líp quay mấy vòng?'},
      {place: 'road', q: 'Một chiếc xe máy chạy đều tiêu tốn 2 lít xăng cho 100 km: để đi 250 km đường tương tự cần khoảng mấy lít xăng?'},
      {place: 'school', q: 'Tổ trực nhật có 4 bạn lau lớp mất 15 phút: nếu có 6 bạn cùng làm với năng suất như nhau thì mất khoảng mấy phút?'},
      {place: 'school', q: 'Cả lớp định chia 60 tờ giấy màu cho các bạn: số bạn càng đông thì mỗi bạn nhận càng ít — tích (số bạn × số tờ mỗi bạn) luôn bằng bao nhiêu?'},
      {place: 'school', q: 'Trong giờ Vật lí, với cùng một vật liệu đồng chất, khối lượng và thể tích là tỉ lệ thuận: em gọi tên hệ số tỉ lệ đó là gì?'}
    ]
  },

  'G07T06': {
    pilotLayout: true,
    coreIdea: "Đa thức một biến là tổng các hạng tử chỉ có một biến với số mũ nguyên không âm. Khi thu gọn, em chỉ gộp các hạng tử cùng phần biến.",
    imageWhy: "Trong 2x + 3x + 4, hai hạng tử đầu đều chứa x nên cộng hai hệ số được 5x. Số 4 giữ nguyên.",
    check: ["Có thể viết 5x + 4 thành 9x không?", "Không. Thử x = 2 thì 5x + 4 bằng 14, còn 9x bằng 18."],
    applications: {
      math: [
        'Cơ sở trực tiếp để học Đa thức nhiều biến, Hằng đẳng thức và Phân tích đa thức thành nhân tử ở Toán 8.',
        'Kỹ năng tìm nghiệm đa thức P(x) = 0 chính là bước mở đầu cho giải phương trình bậc nhất, bậc hai và định lí Bézout ở thi Chuyên.',
        'Phép chia đa thức một biến giúp rút gọn phân thức hữu tỉ và tìm tiệm cận, chia dư đa thức ở bậc THPT.'
      ],
      realWorld: [
        'Viết công thức tính tổng tiền hóa đơn (ví dụ 15 000x + 20 000) khi mua x sản phẩm kèm phí giao hàng cố định.',
        'Biểu diễn diện tích, thể tích của hộp giấy, khung tranh hoặc khu vườn có kích thước phụ thuộc vào biến x.',
        'Trong lập trình và đồ họa máy tính, đa thức được dùng để vẽ đường cong mượt (đường cong Bézier) cho phông chữ và thiết kế xe hơi.'
      ]
    },
    takeaways: [
      'Luôn thu gọn đa thức trước khi xác định bậc: bậc của đa thức là số mũ lớn nhất của biến ở hạng tử có hệ số KHÁC 0.',
      'Hệ số cao nhất là hệ số của hạng tử có bậc lớn nhất; hệ số tự do là hạng tử không chứa biến (bậc 0).',
      'Khi trừ hai đa thức P(x) − Q(x), bắt buộc đặt Q(x) trong ngoặc rồi đổi dấu TẤT CẢ các hạng tử bên trong ngoặc.',
      'Số a là nghiệm của đa thức P(x) khi và chỉ khi P(a) = 0; một đa thức bậc n có tối đa n nghiệm.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Nếu mỗi gói bánh giá x nghìn đồng và mẹ mua 4 gói kèm 1 hộp sữa giá 35 nghìn, em viết biểu thức đại số tính tổng tiền theo x rồi tính khi x = 18.'},
      {place: 'home', q: 'Một chiếc bàn hình chữ nhật có chiều dài hơn chiều rộng 40 cm. Nếu gọi chiều rộng là x (cm), hãy viết đa thức biểu diễn chu vi và diện tích mặt bàn.'},
      {place: 'home', q: 'Đặt cược nhỏ với anh/chị: chọn một số bất kỳ x, nhân 2, cộng 6, chia 2, rồi trừ lại x — dùng đa thức giải thích vì sao kết quả luôn bằng 3!'},
      {place: 'home', q: 'Tính số tiền điện cơ bản nếu em dùng x kWh với giá 2 nghìn/kWh. Khi nào biểu thức P(x) = 2x − 100 có nghiệm và nghiệm đó mang ý nghĩa gì?'},
      {place: 'road', q: 'Một hãng xe công nghệ tính giá mở cửa 12 000 đồng cộng 5 000 đồng mỗi km. Viết đa thức C(x) theo quãng đường x (km) và tính cho chuyến đi 6 km.'},
      {place: 'road', q: 'Đi siêu thị mua x cây bút (giá 8 nghìn) và (x + 2) quyển vở (giá 12 nghìn): thu gọn đa thức tổng tiền xem hệ số cao nhất và hệ số tự do là gì.'},
      {place: 'road', q: 'Một bồn hoa hình vuông cạnh x (m) được làm thêm lối đi rộng 1 m bao quanh. Viết biểu thức diện tích phần lối đi bằng hiệu hai đa thức.'},
      {place: 'school', q: 'Khi chấm chéo bài với bạn, kiểm tra xem đa thức 3x^3 − 2x^2 − 3x^3 + 5x − 1 thực chất có bậc mấy sau khi thu gọn.'},
      {place: 'school', q: 'Thử thay nhanh x = 1 và x = −1 vào đa thức x^2 − 1. Em nhận ra cách nhẩm nghiệm khi tổng các hệ số bằng 0 là gì?'},
      {place: 'school', q: 'Trong giờ Toán, khi đặt tính chia (x^2 + 3x + 2) cho (x + 1), hãy kiểm tra lại bằng cách nhân ngược thương với (x + 1) xem có khớp đa thức bị chia không.'}
    ]
  },

  'G07T07': {
    pilotLayout: true,
    coreIdea: "Khi một đường cắt hai đường song song, em xác định vị trí hai góc trước. Góc so le trong bằng nhau và góc đồng vị bằng nhau.",
    imageWhy: "Tìm đường cắt c. Hai góc so le trong nằm giữa hai đường thẳng và ở hai phía của c. Hai góc trong cùng phía có tổng 180°.",
    check: ["Một đường thẳng cắt hai đường thẳng song song. Một trong hai góc trong cùng phía bằng 65°. Góc kia bằng bao nhiêu độ?", "Vì hai đường song song, lấy 180° − 65° = 115°."],
    applications: {
      math: [
        'Nền móng của toàn bộ Hình học phẳng THCS: chứng minh tổng ba góc tam giác bằng 180°, hình thang, hình bình hành và định lí Thalès.',
        'Tập cho em cách đọc đề, vẽ hình, viết Giả thiết – Kết luận và trình bày lập luận suy diễn logic cho bài hình thi vào lớp 10.',
        'Kẻ thêm đường song song qua đỉnh của góc cần tìm. Em có thể chuyển số đo của góc đã biết sang vị trí mới bằng cặp góc so le trong.'
      ],
      realWorld: [
        'Đường ray tàu hỏa, làn đường giao thông, bậc thang và khung cửa sổ phải song song tuyệt đối để vận hành an toàn và thẩm mỹ.',
        'Thợ mộc và kỹ sư xây dựng dùng thước đo góc so le hoặc dây dọi để kiểm tra hai bức tường, hai thanh xà có song song không.',
        'Ánh sáng mặt trời chiếu xuống Trái Đất được coi là các tia song song, giúp người xưa đo được chu vi Trái Đất bằng góc so le trong!'
      ]
    },
    takeaways: [
      'Hai góc kề bù có tổng bằng 180°; hai góc đối đỉnh thì bằng nhau; tia phân giác chia góc thành hai góc bằng nhau.',
      'Dấu hiệu nhận biết a // b: có một cặp góc so le trong bằng nhau, HOẶC một cặp góc đồng vị bằng nhau, HOẶC một cặp góc trong cùng phía cộng lại bằng 180°.',
      'Tiên đề Euclid: qua một điểm ở ngoài đường thẳng a chỉ vẽ được DUY NHẤT một đường thẳng song song với a.',
      'Đừng nhầm chiều suy luận: “dấu hiệu nhận biết” dùng để chứng minh song song (từ góc ⇒ //), còn “tính chất” dùng khi đã biết song song (từ // ⇒ góc).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở chiếc kéo cắt giấy ở góc bất kỳ: hai lưỡi kéo và hai tay cầm tạo thành cặp góc gì và chúng có luôn bằng nhau khi em mở rộng kéo ra không?'},
      {place: 'home', q: 'Nhìn khung cửa sổ hoặc lan can ban công có các thanh song song cắt bởi thanh chéo. Em chỉ ra ngay một cặp góc đồng vị và một cặp góc so le trong.'},
      {place: 'home', q: 'Gấp một tờ giấy có hai mép đối song song rồi vẽ một đường cắt xiên: dùng thước đo độ kiểm chứng tổng hai góc trong cùng phía có đúng 180° không.'},
      {place: 'home', q: 'Quan sát vở kẻ ngang: vì sao khi vẽ một đường chéo cắt qua các dòng kẻ, tất cả các góc nghiêng cùng phía đều bằng nhau?'},
      {place: 'road', q: 'Nhìn các vạch kẻ đường dành cho người đi bộ cắt qua hai mép vỉa hè song song: góc giữa vạch kẻ và hai lề đường liên hệ với nhau theo tính chất nào?'},
      {place: 'road', q: 'Quan sát cầu thang cuốn hoặc tay vịn cầu vượt bộ hành: các trụ đứng song song cắt thanh vịn nghiêng tạo nên những cặp góc đồng vị nào?'},
      {place: 'road', q: 'Thấy ngã tư có hai tuyến phố song song bị một đại lộ cắt chéo ở góc 60°, em tính nhẩm góc tù kề bù và góc trong cùng phía ở ngã tư kế tiếp.'},
      {place: 'school', q: 'Khi vẽ bài hình có đường gấp khúc hình chữ M nằm giữa hai đường song song, em nhớ mẹo kẻ thêm một đường song song đi qua đỉnh giữa để tách góc.'},
      {place: 'school', q: 'Kiểm tra thước ê-ke và thước kẻ thẳng: cách đặt ê-ke trượt dọc theo thước thẳng để vẽ hai đường song song thực chất đang lợi dụng cặp góc nào bằng nhau?'},
      {place: 'school', q: 'Trong vở ghi, em tự viết lại một định lí quen thuộc dưới dạng “Nếu ... thì ...” để phân biệt rành mạch phần Giả thiết và phần Kết luận.'}
    ]
  },

  'G07T08': {
    pilotLayout: true,
    coreIdea: "Hai tam giác bằng nhau có các cạnh và góc tương ứng bằng nhau. Viết tên các đỉnh theo đúng thứ tự tương ứng.",
    imageWhy: "Ở trường hợp cạnh, góc, cạnh, hãy chỉ hai cạnh đã biết. Góc được dùng phải nằm giữa chính hai cạnh ấy.",
    check: ["Nếu tam giác ABC bằng tam giác DEF theo thứ tự đó, cạnh AC ứng với cạnh nào?", "A ứng với D và C ứng với F. Vì thế AC ứng với DF."],
    applications: {
      math: [
        'Công cụ chứng minh đoạn thẳng bằng nhau, góc bằng nhau và tia phân giác xuyên suốt Hình học 7, 8, 9 và thi vào lớp 10.',
        'Mở đường trực tiếp sang Tam giác đồng dạng (lớp 8) — bản nâng cấp khi hai tam giác có cùng hình dạng nhưng tỉ lệ kích thước khác nhau.',
        'Đường chéo AC chia hình vuông ABCD thành hai tam giác. Khi so các cạnh, em nhớ tính AC cho cả hai tam giác.'
      ],
      realWorld: [
        'Tam giác là hình cứng vững nhất trong kết cấu: khi chốt độ dài 3 cạnh (c.c.c), hình dạng không thể bị xô lệch — đó là lý do cầu thép, giàn mái và khung xe đạp đều ghép từ các tam giác.',
        'Đo gián tiếp bề rộng một con sông hay hồ nước mà không cần lội qua, bằng cách dựng hai tam giác bằng nhau trên bờ (theo g.c.g hoặc c.g.c).',
        'Sản xuất hàng loạt khung cửa, miếng ghép nội thất hoặc cánh buồm giống hệt nhau chỉ cần kiểm tra đúng 3 thông số chuẩn.'
      ]
    },
    takeaways: [
      'Tổng ba góc tam giác bằng 180°; góc ngoài của tam giác bằng tổng hai góc trong không kề với nó (nên lớn hơn mỗi góc trong không kề).',
      'Ba trường hợp tam giác thường: c.c.c (3 cạnh), c.g.c (2 cạnh và góc XEN GIỮA), g.c.g (1 cạnh và 2 góc KỀ cạnh đó).',
      'Tam giác vuông có thêm 2 trường hợp thường dùng: cạnh huyền – góc nhọn và cạnh huyền – cạnh góc vuông.',
      'Cảnh giác bẫy “cạnh – cạnh – góc” (c.c.g): hai tam giác có 2 cạnh và 1 góc không xen giữa bằng nhau CHƯA CHẮC bằng nhau!'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cắt một tam giác bất kỳ bằng giấy, xé rời ba góc rồi ghép đỉnh lại sát nhau trên một đường thẳng: chúng có xếp khít thành góc bẹt 180° không?'},
      {place: 'home', q: 'Quan sát giá đỡ máy lạnh hoặc thanh chéo dưới kệ sách hình tam giác. Vì sao chỉ cần bắt vít 3 thanh tạo thành tam giác là khung rất chắc không bị lung lay?'},
      {place: 'home', q: 'Gấp đôi một chiếc khăn hình vuông theo đường chéo tạo thành hai tam giác vuông: em giải thích chúng bằng nhau theo những trường hợp nào?'},
      {place: 'home', q: 'Thử dùng 3 chiếc đũa dài bằng nhau xếp tam giác, rồi thử lấy 4 chiếc đũa xếp hình vuông — hình nào đẩy nhẹ là bị méo sang hình thoi ngay?'},
      {place: 'road', q: 'Khi đi qua cây cầu sắt hoặc cột điện cao thế, hãy đếm xem các kỹ sư ghép bao nhiêu khung tam giác giống hệt nhau để chịu lực.'},
      {place: 'road', q: 'Nhìn một mái nhà chữ A đối xứng có thanh cột chống chính giữa vuông góc với xà ngang: hai nửa tam giác hai bên bằng nhau theo trường hợp nào của tam giác vuông?'},
      {place: 'road', q: 'Nếu muốn đo bề rộng một con kênh nhỏ mà chỉ có thước dây và cọc tiêu trên bờ, em có thể dựng hai tam giác bằng nhau qua cặp góc đối đỉnh như thế nào?'},
      {place: 'school', q: 'Trước khi viết ΔABC = ΔDEF trong bài kiểm tra, em luôn kiểm nhanh 3 đỉnh tương ứng A↔D, B↔E, C↔F xem góc và cạnh viết ra đã khớp chưa.'},
      {place: 'school', q: 'Thử vẽ trên giấy hai tam giác khác nhau nhưng cùng có cạnh 5 cm, cạnh 4 cm và góc 30° không xen giữa để tận mắt thấy vì sao “c.c.g” không phải trường hợp bằng nhau.'},
      {place: 'school', q: 'Trong bài tập tính góc có tia kéo dài cạnh BC, hãy dùng ngay định lí góc ngoài thay vì đi vòng qua góc kề bù để rút ngắn một nửa thời gian.'}
    ]
  },

  'G07T09': {
    pilotLayout: true,
    coreIdea: "Trong tam giác cân, đường nối đỉnh chung của hai cạnh bằng nhau với trung điểm đáy vừa là trung tuyến vừa là phân giác.",
    imageWhy: "Tam giác ABC có AB = AC. Lấy M là trung điểm BC. Hai tam giác ABM và ACM bằng nhau vì có ba cặp cạnh bằng nhau.",
    check: ["Tam giác ABC có AB = AC và M là trung điểm BC. Vì sao đoạn AM chia góc BAC thành hai góc bằng nhau?", "Hai tam giác ABM và ACM có AB = AC, BM = CM và AM chung nên bằng nhau theo trường hợp cạnh – cạnh – cạnh. Hai góc tương ứng BAM và MAC bằng nhau."],
    applications: {
      math: [
        'Gấp tam giác cân để hai cạnh bên trùng nhau. Nếp gấp từ đỉnh đi qua trung điểm của đáy và chia góc ở đỉnh thành hai góc bằng nhau.',
        'Tính chất trọng tâm (cách đỉnh 2/3 độ dài trung tuyến) kết hợp hoàn hảo với Đường trung bình và Định lí Thalès ở lớp 8.',
        'Tính chất đường trung trực và tia phân giác cho phép xác định quỹ tích điểm cách đều hai điểm hoặc hai đường thẳng.'
      ],
      realWorld: [
        'Trọng tâm tam giác chính là điểm thăng bằng vật lí: nếu cắt một miếng bìa cứng hình tam giác, em có thể đặt thăng bằng hoàn hảo trên đầu ngón tay ngay tại giao điểm ba trung tuyến!',
        'Định vị một trạm cứu hỏa, tháp phát sóng hoặc kho hàng sao cho cách đều 3 khu dân cư (tâm đường tròn ngoại tiếp — giao ba đường trung trực).',
        'Kiến trúc mái nhà, tháp nhọn, mặt tiền đền đài thường chọn tam giác cân hoặc đều để chịu lực cân xứng và hài hòa thị giác.'
      ]
    },
    takeaways: [
      'Tam giác cân có 2 cạnh bên bằng nhau ⇔ 2 góc đáy bằng nhau; tam giác cân có một góc bằng 60° (ở đỉnh hay ở đáy đều được) lập tức trở thành tam giác đều.',
      'Đường trung trực của đoạn AB gồm mọi điểm cách đều A và B; tia phân giác của một góc gồm mọi điểm nằm trong góc và cách đều hai cạnh góc đó.',
      'Trọng tâm G (giao 3 trung tuyến) luôn nằm bên trong tam giác và cách mỗi đỉnh bằng 2/3 độ dài đường trung tuyến đi qua đỉnh ấy.',
      'Phân biệt bốn tâm: Trung tuyến → Trọng tâm; Phân giác → Tâm nội tiếp (cách đều 3 cạnh); Trung trực → Tâm ngoại tiếp (cách đều 3 đỉnh); Đường cao → Trực tâm.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cắt một hình tam giác bằng bìa các-tông, kẻ 3 đường trung tuyến tìm trọng tâm G rồi thử đặt điểm G lên đầu cục tẩy bút chì xem miếng bìa có đứng thăng bằng không!'},
      {place: 'home', q: 'Quan sát chiếc móc treo quần áo hình tam giác cân: trục móc treo từ đỉnh xuống thanh ngang đóng vai trò là những đường gì của tam giác đó?'},
      {place: 'home', q: 'Nếu muốn treo một bóng đèn sao cho khoảng cách từ đèn tới hai góc bàn A và B luôn bằng nhau, em phải chọn vị trí đèn nằm trên đường nào của đoạn AB?'},
      {place: 'home', q: 'Gấp một góc khăn giấy sao cho hai mép cạnh trùng khít lên nhau: nếp gấp tạo ra chính là đường gì của góc đó?'},
      {place: 'road', q: 'Ba ngôi làng tạo thành một tam giác không thẳng hàng muốn xây chung một trạm bơm nước cách đều cả ba làng: kỹ sư phải tìm giao điểm của ba đường nào?'},
      {place: 'road', q: 'Nhìn biển báo giao thông nguy hiểm hình tam giác đều viền đỏ: mỗi góc của biển báo bằng bao nhiêu độ và biển có mấy trục đối xứng?'},
      {place: 'road', q: 'Nếu một siêu thị mini muốn đặt bên trong khu tam giác tạo bởi ba con đường lớn sao cho khoảng cách vuông góc tới cả ba con đường đều bằng nhau, đó là giao điểm ba đường nào?'},
      {place: 'school', q: 'Khi vẽ bài hình lớp 7 có tam giác tù, hãy thử vẽ ba đường cao để thấy điều thú vị: trực tâm của tam giác tù nằm BÊN NGOÀI tam giác!'},
      {place: 'school', q: 'Trên chiếc thước ê-ke 45°–45°–90° trong bộ dụng cụ học tập, đó là tam giác gì đặc biệt và đường cao ứng với cạnh huyền đồng thời là đường gì?'},
      {place: 'school', q: 'Đố bạn nhớ nhanh tỉ lệ AG / AM và GM / AG khi G là trọng tâm, M là trung điểm BC để không bao giờ chia nhầm 2/3 thành 1/2.'}
    ]
  },

  'G07T10': {
    pilotLayout: true,
    coreIdea: "Trong một tam giác, cạnh lớn hơn đối diện với góc lớn hơn. Tổng độ dài hai cạnh bất kỳ luôn lớn hơn độ dài cạnh còn lại.",
    imageWhy: "Ba cạnh dài 5, 6 và 7. Cạnh BC dài 7 lớn nhất. Đỉnh không nằm trên cạnh BC là A, nên góc A lớn nhất.",
    check: ["Ba đoạn thẳng dài 2 cm, 3 cm và 5 cm có thể là ba cạnh của một tam giác không? Vì sao?", "Không. Tổng 2 + 3 bằng 5, trong khi tổng hai cạnh phải lớn hơn cạnh thứ ba."],
    applications: {
      math: [
        'Cơ sở cho các bài toán tìm độ dài cạnh nguyên, chứng minh bất đẳng thức hình học và bài toán tìm điểm tối ưu (tổng khoảng cách ngắn nhất) ở đề HSG và Chuyên 10.',
        'Giải thích vì sao trong tam giác vuông cạnh huyền luôn là cạnh lớn nhất, và trong tam giác tù cạnh đối diện góc tù luôn lớn nhất.',
        'Mở rộng trực tiếp lên bất đẳng thức tam giác cho giá trị tuyệt đối và vectơ ở cấp THPT.'
      ],
      realWorld: [
        'Lý do đường đi thẳng luôn ngắn hơn đi vòng: băng chéo sân hay nối thẳng hai điểm luôn ngắn hơn đi qua một điểm trung gian không thẳng hàng.',
        'Tính khoảng cách ngắn nhất từ một ngôi nhà ra đường cao tốc hay bờ sông (kẻ đường vuông góc) để tiết kiệm chi phí kéo ống nước, dây điện.',
        'Kiểm tra nhanh khi cắt 3 thanh gỗ làm khung tam giác xem kích thước đã chọn có ghép khép kín được không trước khi cưa.'
      ]
    },
    takeaways: [
      'Trong một tam giác: góc lớn hơn đối diện với cạnh lớn hơn, và ngược lại cạnh lớn hơn đối diện với góc lớn hơn.',
      'Từ một điểm ngoài đường thẳng, đường vuông góc là đường ngắn nhất; đường xiên nào có hình chiếu lớn hơn thì lớn hơn.',
      'Bất đẳng thức tam giác: |b − c| < a < b + c (một cạnh luôn lớn hơn hiệu và nhỏ hơn tổng hai cạnh kia).',
      'Mẹo kiểm tra nhanh bộ 3 đoạn thẳng có lập thành tam giác không: chỉ cần kiểm tra tổng 2 cạnh NGẮN NHẤT có lớn hơn cạnh DÀI NHẤT hay không.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Lấy 3 chiếc que hoặc ống hút dài 3 cm, 4 cm và 8 cm thử ghép thành tam giác: chuyện gì xảy ra và bất đẳng thức tam giác giải thích ra sao?'},
      {place: 'home', q: 'Mở cánh cửa phòng ở góc 30° rồi mở rộng ra 80°: khoảng cách từ tay nắm cửa đến khung cửa tăng lên ra sao theo quan hệ góc – cạnh đối diện?'},
      {place: 'home', q: 'Khi kéo dây phơi hoặc đặt ổ cắm điện nối tới mép tường gần nhất, em kéo theo hướng nào để tốn ít dây nhất?'},
      {place: 'home', q: 'Nếu em có hai thanh nẹp dài 50 cm và 80 cm, thanh nẹp thứ ba (độ dài nguyên tính theo cm) phải nằm trong khoảng nào để ghép được khung tam giác?'},
      {place: 'road', q: 'Nếu đi từ nhà đến hiệu sách rồi mới đến trường luôn xa hơn hoặc bằng đi thẳng từ nhà đến trường, hãy liên hệ điều này với bất đẳng thức tam giác.'},
      {place: 'road', q: 'Quan sát một người bơi từ phao giữa hồ vào bờ thẳng: người đó nên bơi theo hướng vuông góc với bờ hay bơi chéo để vào bờ nhanh nhất?'},
      {place: 'road', q: 'Nhìn hai dây cáp neo một cột ăng-ten xuống đất ở hai vị trí xa và gần chân cột khác nhau: dây nào dài hơn theo quan hệ đường xiên – hình chiếu?'},
      {place: 'school', q: 'Trong sân trường, em đứng cách bức tường một khoảng cố định rồi ném bóng tới các vị trí khác nhau trên tường: vị trí nào gần em nhất?'},
      {place: 'school', q: 'Kiểm tra nhanh một đề bài cho tam giác cân có hai cạnh 3 cm và 7 cm: cạnh thứ ba bắt buộc phải là 7 cm chứ không thể là 3 cm — vì sao?'},
      {place: 'school', q: 'Đố bạn giải nhanh: trong một tam giác tù có một góc 110°, cần mấy giây để chỉ ra ngay cạnh nào dài nhất mà không cần đo?'}
    ]
  },

  'G07T11': {
    pilotLayout: true,
    coreIdea: "Ở lăng trụ đứng, chiều cao là khoảng cách giữa hai đáy. Thể tích bằng diện tích đáy nhân chiều cao.",
    imageWhy: "Với hình hộp chữ nhật, hai cạnh dài và rộng xác định mặt đáy. Cạnh vuông góc với đáy cho biết chiều cao.",
    check: ["Một hình hộp chữ nhật dài 6 cm, rộng 4 cm, cao 3 cm. Thể tích của hình hộp bằng bao nhiêu?", "Đáy có diện tích 6 × 4 = 24 cm². Nhân với chiều cao 3 cm được 72 cm³."],
    applications: {
      math: [
        'Nền móng của Hình học không gian THCS–THPT: Hình chóp đều (lớp 8), Hình trụ – Nón – Cầu (lớp 9) và Khối đa diện lớp 11–12.',
        'Mở một hộp giấy hình hộp chữ nhật theo các mép rồi trải phẳng. Em tìm ba cặp hình chữ nhật bằng nhau trước khi gấp hộp lại.',
        'Dạng bài tính vật liệu, mực nước dâng lên/hạ xuống thường xuyên có mặt trong phần Toán thực tế thi vào lớp 10.'
      ],
      realWorld: [
        'Thiết kế vỏ hộp sữa, thùng các-tông đóng hàng, hộp bánh sô-cô-la dạng lăng trụ tam giác (như hộp Toblerone) sao cho tốn ít giấy bìa nhất.',
        'Tính lượng sơn cần mua để sơn 4 bức tường phòng ngủ (trừ diện tích cửa) hoặc lượng nước cần bơm vào bể cá cảnh.',
        'Kiến trúc nhà mái chữ A, lều cắm trại và cột bê tông trong xây dựng dân dụng.'
      ]
    },
    takeaways: [
      'Công thức chung cho mọi lăng trụ đứng (kể cả hình hộp chữ nhật, lập phương): S_xq = C_đáy · h và V = S_đáy · h.',
      'Diện tích toàn phần: S_tp = S_xq + 2 · S_đáy (nhớ kiểm tra bài thực tế xem bể/hộp có nắp hay không nắp!).',
      'Cẩn thận phân biệt hai chiều cao trong lăng trụ đứng tam giác: chiều cao của TAM GIÁC ĐÁY (dùng tính S_đáy) và chiều cao của KHỐI LĂNG TRỤ (cạnh bên dựng đứng).',
      'Luôn đổi tất cả kích thước về cùng một đơn vị trước khi nhân (1 lít = 1 dm³ = 1 000 cm³).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cầm một hộp sữa tươi hình hộp chữ nhật (ví dụ 180 ml), đo dài – rộng – cao bằng thước kẻ rồi tính thể tích cm³ xem có xấp xỉ 180 cm³ không.'},
      {place: 'home', q: 'Mở bung một chiếc hộp kem đánh răng cũ thành mặt phẳng: quan sát 4 mặt bên xếp liền nhau tạo thành hình gì và đo chu vi đáy × chiều cao kiểm chứng.'},
      {place: 'home', q: 'Ước lượng lượng nước trong bể cá hình hộp chữ nhật ở nhà (hoặc chậu vuông) theo đơn vị lít bằng công thức V = a · b · h (đổi về dm).'},
      {place: 'home', q: 'Nếu muốn dán giấy tường cho 4 bức tường phòng học của em (không dán trần và sàn), em cần tính diện tích xung quanh hay diện tích toàn phần?'},
      {place: 'road', q: 'Quan sát một chiếc lều cắm trại dạng lăng trụ đứng tam giác trong công viên: mặt nào là hai đáy tam giác và chiều dài chiếc lều đóng vai trò là chiều cao khối ra sao?'},
      {place: 'road', q: 'Thấy một chiếc xe tải chở thùng hàng hình hộp chữ nhật hoặc công-ten-nơ, em thử ước lượng thể tích thùng chứa bằng bao nhiêu mét khối.'},
      {place: 'road', q: 'Trong siêu thị, nhìn một hộp kẹo hình lăng trụ đứng tam giác và một hộp hình hộp chữ nhật: hình nào có ít mặt hơn và hình nào xếp chồng khít hơn trên kệ?'},
      {place: 'school', q: 'Đo kích thước quyển sách giáo khoa Toán 7 xem nó là hình hộp chữ nhật có thể tích khoảng bao nhiêu cm³.'},
      {place: 'school', q: 'Nếu muốn bọc một hộp quà hình lập phương cạnh 15 cm bằng giấy màu (tính thêm 10% mép dán), em tính nhanh cần ít nhất bao nhiêu cm² giấy.'},
      {place: 'school', q: 'Khi làm bài toán lăng trụ đứng tam giác vuông, em đánh dấu rõ hai cạnh góc vuông đáy riêng biệt với cạnh bên đứng để không bao giờ nhân nhầm hai chiều cao.'}
    ]
  },

  'G07T12': {
    pilotLayout: true,
    coreIdea: "Xác định mỗi cột biểu diễn nhóm nào và trục số dùng đơn vị gì. Đọc số liệu trước khi đưa ra nhận xét.",
    imageWhy: "Bốn cột A, B, C, D lần lượt có giá trị 2, 4, 3, 5. Sắp theo thứ tự tăng dần được A, C, B, D.",
    check: ["Trên biểu đồ, cột B ứng với 4 bạn và cột D ứng với 5 bạn. Nhận xét “Nhóm D đông gấp đôi nhóm B” có đúng không?", "Không. Gấp đôi 4 là 8, còn cột D chỉ có giá trị 5."],
    applications: {
      math: [
        'Chuẩn bị trực tiếp cho Bảng tần số, Tần số tương đối và Bảng tần số ghép nhóm ở Toán 8–9 và đề thi vào lớp 10 (dạng bài đọc biểu đồ bắt buộc theo chương trình mới).',
        'Hai cột biểu thị 98 và 100 bạn. Nếu trục đứng bắt đầu từ 96, cột sau có thể trông cao gấp đôi. Hãy đọc số trên trục để thấy hai nhóm chỉ chênh 2 bạn.',
        'Kết nối chặt chẽ với môn Địa lí, Tin học (Excel/Google Sheets) và Khoa học tự nhiên.'
      ],
      realWorld: [
        'Đọc biểu đồ cơ cấu chi tiêu gia đình, tỉ lệ phần trăm pin sử dụng theo từng ứng dụng trên điện thoại (biểu đồ quạt tròn).',
        'Theo dõi xu hướng nhiệt độ 7 ngày tới, điểm số qua các tháng hoặc tốc độ tăng trưởng dân số, giá vàng (biểu đồ đoạn thẳng).',
        'Tránh bị quảng cáo “dắt mũi”: ví dụ chỉ khảo sát 10 học sinh đội bóng rồi kết luận “90% học sinh toàn trường thích bóng đá” là mẫu không đại diện!'
      ]
    },
    takeaways: [
      'Dữ liệu định lượng là số liệu đo/đếm được (chiều cao, điểm số, nhiệt độ); dữ liệu định tính là tên loại/nhãn (màu sắc, môn yêu thích, xếp loại A/B/C).',
      'Tính đại diện của mẫu: mẫu phải đủ rộng và không thiên lệch vào một nhóm nhỏ thì mới suy rộng cho tổng thể được.',
      'Biểu đồ quạt tròn: tổng các tỉ lệ luôn bằng 100% (ứng với góc ở tâm 360°, nên 1% ứng với 3,6°).',
      'Biểu đồ đoạn thẳng: luôn đọc kỹ đơn vị hai trục và kiểm tra xem trục dọc có bắt đầu từ 0 hay bị cắt đoạn để tránh cảm giác tăng/giảm quá đà.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở mục “Thời gian sử dụng màn hình” hoặc “Pin” trên điện thoại của ba mẹ: ứng dụng nào chiếm tỉ lệ % lớn nhất và nên vẽ biểu đồ quạt tròn hay đoạn thẳng?'},
      {place: 'home', q: 'Ghi lại số phút em tự học mỗi tối từ Thứ Hai đến Chủ Nhật rồi phác thảo nhanh biểu đồ đoạn thẳng xem ngày nào năng suất nhất.'},
      {place: 'home', q: 'Phân loại các thông tin về gia đình em: chiều cao các thành viên, nhóm máu, số đôi giày, món ăn yêu thích — cái nào là dữ liệu định lượng, cái nào là định tính?'},
      {place: 'home', q: 'Trên hóa đơn điện hàng tháng có biểu đồ tiêu thụ 6 tháng gần nhất: em đọc xem tháng nào cao đột biến và chênh lệch bao nhiêu % so với tháng trước.'},
      {place: 'road', q: 'Nếu một phóng viên đứng trước cổng rạp chiếu phim hỏi mọi người “Bạn có thích xem phim rạp không?” để đánh giá cả thành phố, mẫu này có đại diện không?'},
      {place: 'road', q: 'Nhìn bảng thông tin thời tiết ngoài trời hoặc trên app dự báo nhiệt độ theo giờ trong ngày: biểu đồ đường gấp khúc cho em biết giờ nào nóng nhất?'},
      {place: 'road', q: 'Một hộp ngũ cốc có biểu đồ tròn cho biết tỉ lệ khối lượng từng thành phần. Nếu ba phần chiếm 60%, 25% và 10%, phần còn lại chiếm bao nhiêu phần trăm?'},
      {place: 'school', q: 'Khảo sát môn thể thao yêu thích của tổ em rồi tính góc ở tâm tương ứng (số % × 3,6°) để tự vẽ một biểu đồ quạt tròn chuẩn đẹp.'},
      {place: 'school', q: 'Muốn khảo sát xem học sinh toàn trường có muốn mở thêm câu lạc bộ Robot không, em nên chọn mẫu khảo sát thế nào cho công bằng cả 4 khối 6–7–8–9?'},
      {place: 'school', q: 'Xem bảng thống kê điểm kiểm tra Toán của em từ đầu năm: vẽ đoạn thẳng nối các điểm để nhìn rõ xu hướng tiến bộ của bản thân.'}
    ]
  },

  'G07T13': {
    pilotLayout: true,
    coreIdea: "Khi các kết quả có cơ hội như nhau, lấy số kết quả thuận lợi chia cho tổng số kết quả có thể xảy ra.",
    imageWhy: "Hộp có 2 thẻ đỏ và 3 thẻ xanh cùng kích thước. Trộn đều và rút ngẫu nhiên 1 thẻ. Có 2 trong 5 thẻ là đỏ nên xác suất rút đỏ bằng 2/5.",
    check: ["Hộp có 2 thẻ đỏ và 3 thẻ xanh. Mỗi thẻ có cơ hội được rút như nhau. Vì sao có hai màu mà xác suất rút được thẻ đỏ lại khác 1/2?", "Năm thẻ có cơ hội như nhau, hai màu có số thẻ khác nhau. Có 3 cách rút xanh và 2 cách rút đỏ."],
    applications: {
      math: [
        'Khởi đầu cho Xác suất thực nghiệm lớp 8, Không gian mẫu tổ hợp lớp 9 (câu chắc chắn có trong đề thi vào lớp 10) và Xác suất – Thống kê THPT.',
        'Đánh số các thẻ đỏ là 1, 2 và các thẻ xanh là 3, 4, 5. Liệt kê từng số cho thấy có 5 cách rút một thẻ, trong đó 2 cách được thẻ đỏ.',
        'Phát triển tư duy định lượng rủi ro thay vì đoán mò theo cảm giác “may rủi”.'
      ],
      realWorld: [
        'Hiểu dự báo thời tiết (“70% khả năng có mưa chiều nay”) để quyết định có mang áo mưa hay không.',
        'Đánh giá độ công bằng trong trò chơi bàn cờ (board game), bốc thăm chia bảng bóng đá, quay số trúng thưởng.',
        'Ứng dụng trong bảo hiểm, y học (hiệu quả vắc-xin) và kiểm soát chất lượng sản phẩm lỗi tại nhà máy.'
      ]
    },
    takeaways: [
      'Biến cố chắc chắn có xác suất bằng 1; biến cố không thể có xác suất bằng 0; mọi biến cố ngẫu nhiên có 0 ≤ P(A) ≤ 1.',
      'Công thức cổ điển (khi các kết quả đồng khả năng): P(A) = (số kết quả thuận lợi cho A) / (tổng số kết quả có thể xảy ra).',
      'Xác suất KHÔNG BAO GIỜ lớn hơn 1 và không bao giờ âm — nếu tính ra 1,2 là chắc chắn đếm sai!',
      'Phải kiểm tra điều kiện đồng khả năng: một vòng quay có ô to ô nhỏ thì không được đếm số ô như nhau mà phải so theo tỉ lệ diện tích/góc ở tâm.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tung một đồng xu cân đối hoặc gieo một con xúc xắc 6 mặt: xác suất ra mặt số chẵn và xác suất ra số lớn hơn 4 là bao nhiêu?'},
      {place: 'home', q: 'Trong ngăn kéo có 3 đôi tất trắng và 2 đôi tất đen xếp lẫn lộn (cùng cỡ): nhắm mắt lấy ngẫu nhiên 1 chiếc, khả năng lấy trúng màu trắng là bao nhiêu?'},
      {place: 'home', q: 'Khi chơi cờ tỷ phú cần tung xúc xắc ra đúng số 6 để thoát ô: cơ hội thành công trong 1 lần tung là mấy phần trăm?'},
      {place: 'home', q: 'Bốc ngẫu nhiên một quân bài từ bộ bài Tây 52 lá (đã tráo đều): biến cố “rút được lá số 15” thuộc loại biến cố gì và xác suất bằng bao nhiêu?'},
      {place: 'road', q: 'Thấy một vòng quay khuyến mãi ở cửa hàng có ô “Trúng xe đạp” bé xíu còn ô “Chúc may mắn lần sau” chiếm nửa vòng tròn: các ô đó có đồng khả năng không?'},
      {place: 'road', q: 'Bản tin dự báo thời tiết ghi xác suất mưa ngày mai là 20%: điều đó có nghĩa là “chắc chắn không mưa” hay “vẫn có khả năng mưa nhưng thấp”?'},
      {place: 'road', q: 'Rút ngẫu nhiên một phiếu gửi xe đánh số từ 1 đến 20: xác suất rút trúng số chia hết cho 5 là bao nhiêu?'},
      {place: 'school', q: 'Lớp em có 18 bạn nữ và 22 bạn nam, cô giáo gọi ngẫu nhiên 1 bạn lên bảng: xác suất gọi trúng bạn nữ là bao nhiêu?'},
      {place: 'school', q: 'Trong trò chơi bốc thăm chủ đề thuyết trình gồm 8 phiếu (có 2 phiếu về Công nghệ): nhóm em bốc đầu tiên thì xác suất trúng chủ đề Công nghệ là mấy phần?'},
      {place: 'school', q: 'Nếu làm bài trắc nghiệm 4 đáp án A, B, C, D mà hoàn toàn đoán bừa 1 câu, xác suất chọn đúng chỉ là bao nhiêu — đủ để thấy việc hiểu bài quan trọng thế nào!'}
    ]
  },

  // =========================================================================
  // TOÁN LỚP 8 (G08T01 – G08T14)
  // =========================================================================

  'G08T01': {
    pilotLayout: true,
    coreIdea: "Tách đa thức thành từng hạng tử. Hai đơn thức đồng dạng có cùng phần biến, kể cả số mũ của từng biến.",
    imageWhy: "Trong bốn phần của hình, hai phần đều có diện tích ax. Gộp chúng được 2ax. Hai phần còn lại có diện tích x² và a².",
    check: ["Vì sao không gộp x² và ax bằng cách cộng hệ số?", "Hai phần biến khác nhau. Trong x², biến x có số mũ 2. Trong ax, x chỉ có số mũ 1."],
    applications: {
      math: [
        'Bệ phóng trực tiếp cho 7 Hằng đẳng thức đáng nhớ, Phân tích đa thức thành nhân tử và Phân thức đại số lớp 8.',
        'Kỹ năng rút gọn biểu thức nhiều biến là thao tác nền trong chứng minh bất đẳng thức và giải hệ phương trình lớp 9 – thi Chuyên.',
        'Bỏ ngoặc trong 5x − (2x − 3), em được 5x − 2x + 3. Thay x = 1 vào cả hai cách viết để kiểm tra dấu.'
      ],
      realWorld: [
        'Tính tổng chi phí đơn hàng gồm nhiều mặt hàng khác nhau (x kg táo, y hộp sữa, z gói bánh) và cộng gộp hóa đơn nhiều lần mua.',
        'Biểu diễn diện tích toàn phần, thể tích của các khối hộp chữ nhật, căn phòng có kích thước biến đổi theo x, y, z.',
        'Viết công thức tính điểm trung bình trọng số các môn học hoặc mô hình tính tiền điện – nước theo nhiều bậc.'
      ]
    },
    takeaways: [
      'Bậc của đơn thức (hệ số khác 0) là TỔNG số mũ của tất cả các biến; bậc của đa thức là bậc cao nhất của các hạng tử sau khi đã thu gọn.',
      'Đơn thức đồng dạng phải có hệ số khác 0 và PHẦN BIẾN giống hệt nhau (ví dụ 3x^2y và −5x^2y đồng dạng, còn 3x^2y và 3xy^2 thì KHÔNG).',
      'Khi bỏ dấu ngoặc có dấu “−” đứng trước, phải đổi dấu TẤT CẢ các hạng tử trong ngoặc; nhân đa thức với đa thức: (A + B)(C + D) = AC + AD + BC + BD.',
      'Chia đa thức cho đơn thức: chia từng hạng tử của đa thức cho đơn thức rồi cộng kết quả (chỉ chia hết khi mọi hạng tử đều chứa đủ số mũ của đơn thức chia).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tuần đầu, nhà em mua x kg thịt và y kg cá. Tuần sau, nhà em mua 2x kg thịt và một nửa lượng cá của tuần đầu. Giá mỗi ki-lô-gam thịt và cá lần lượt là a và b nghìn đồng, không đổi trong hai tuần. Viết đa thức biểu thị tổng tiền cả hai tuần.'},
      {place: 'home', q: 'Một tấm thảm kích thước x × y (m) được mở rộng thêm a (m) chiều dài và b (m) chiều rộng: vẽ hình minh họa và khai triển (x + a)(y + b) thành 4 mảnh diện tích.'},
      {place: 'home', q: 'Xếp gọn đồ trong phòng cũng giống thu gọn đa thức: em chỉ gộp chung được sách với sách, bút với bút — thử tìm xem trong biểu thức 4x^2y − 2xy^2 + x^2y những hạng nào “cùng loại”.'},
      {place: 'home', q: 'Một bể cá dài x, rộng y, cao z (dm). Viết đơn thức tính thể tích và cho biết bậc của đơn thức đó là mấy.'},
      {place: 'road', q: 'Đi mua trà sữa cho nhóm bạn gồm x ly giá 30 nghìn và y ly topping thêm giá 35 nghìn, được giảm giá (5x + 5y) nghìn: thu gọn đa thức số tiền phải trả.'},
      {place: 'road', q: 'Một mảnh đất hình chữ nhật dài (2x + 3) m, rộng (x + 2y) m: khai triển đa thức diện tích mảnh đất để thấy từng phần đóng góp.'},
      {place: 'road', q: 'Nếu một cửa hàng bán combo gồm (2a + b) nghìn đồng/suất cho (a + 3b) khách hàng, biểu thức tổng doanh thu là tích hai đa thức nào?'},
      {place: 'school', q: 'Trong bài kiểm tra, gặp biểu thức A − (x^2 − 2xy + y^2), em dừng 2 giây kiểm tra lại dấu của −2xy sau khi bỏ ngoặc đã đổi thành +2xy chưa.'},
      {place: 'school', q: 'Đố bạn cùng bàn tính nhanh bậc của đa thức x^2y^2 + 3x^3 − x^2y^2 + 5y: nếu không thu gọn trước sẽ dính bẫy bậc 4 thay vì bậc 3!'},
      {place: 'school', q: 'Khi nhân hai đa thức (2x − 1)(x + 3y − 2), hãy đếm trước số hạng tử trước khi thu gọn (2 × 3 = 6 hạng tử) để bảo đảm không nhân thiếu cặp nào.'}
    ]
  },

  'G08T02': {
    pilotLayout: true,
    coreIdea: "Bình phương một tổng là nhân tổng ấy với chính nó. Phải tính cả hai tích chéo.",
    imageWhy: "Chia hình vuông cạnh x + a thành hai hình vuông nhỏ và hai hình chữ nhật. Cộng diện tích được x² + ax + ax + a².",
    check: ["Khi chia hình vuông cạnh x + a, em được hai hình vuông nhỏ và hai hình chữ nhật, mỗi hình chữ nhật có hai cạnh x và a. Với x = 3 cm và a = 2 cm, nếu chỉ cộng diện tích hai hình vuông thì em tính thiếu bao nhiêu?", "Mỗi hình chữ nhật có diện tích 3 × 2 = 6 cm². Bỏ cả hai thì thiếu 2 × 6 = 12 cm². Đó là phần 2ax trong (x + a)²."],
    applications: {
      math: [
        'Trái tim của Phân tích đa thức thành nhân tử, rút gọn phân thức lớp 8, trục căn thức ở mẫu (nhân liên hợp a² − b²) và giải phương trình bậc hai lớp 9.',
        'Công cụ không thể thiếu để tìm giá trị lớn nhất/nhỏ nhất (đưa về dạng (A ± B)² + m ≥ m) trong mọi đề thi vào lớp 10 và HSG.',
        'Dùng xuyên suốt ở cấp THPT từ lượng giác, mũ – lôgarit đến số phức và giải tích.'
      ],
      realWorld: [
        'Tính nhẩm cực nhanh các phép nhân khó ngoài đời mà không cần máy tính: ví dụ 99² = (100 − 1)² = 9 801 hay 48 × 52 = (50 − 2)(50 + 2) = 2 496.',
        'Tính nhanh phần diện tích tăng thêm khi mở rộng một khu vườn hay khung ảnh hình vuông thêm một viền rộng b.',
        'Trong vật lí và kỹ thuật, biểu thức động năng, độ biến thiên năng lượng hay sai số bình phương đều rút gọn nhờ hiệu hai bình phương.'
      ]
    },
    takeaways: [
      'Bộ 3 bậc hai cốt lõi: (A + B)² = A² + 2AB + B²; (A − B)² = A² − 2AB + B²; A² − B² = (A − B)(A + B).',
      'Bộ 2 lập phương của tổng/hiệu: (A ± B)³ = A³ ± 3A²B + 3AB² ± B³ (chú ý dấu đan xen + − + − ở lập phương hiệu).',
      'Bộ 2 tổng/hiệu hai lập phương: A³ + B³ = (A + B)(A² − AB + B²); A³ − B³ = (A − B)(A² + AB + B²) (nhớ “bình phương thiếu” KHÔNG có số 2!).',
      'Sai lầm nguy hiểm nhất: viết (a + b)² = a² + b² (bỏ rơi 2ab) hoặc viết (2x)² = 2x² (quên bình phương hệ số 2 thành 4x²).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Viết 101 = 100 + 1 và 98 = 100 − 2. Em thử khai triển (100 + 1)² và (100 − 2)². Trong mỗi phép tính, số hạng ở giữa mang dấu gì?'},
      {place: 'home', q: 'Mẹ định mua 19 gói hàng giá 21 nghìn đồng/gói: dùng hiệu hai bình phương (20 − 1)(20 + 1) để nhẩm tổng tiền nhanh hơn cả bấm máy.'},
      {place: 'home', q: 'Vẽ trên giấy ô ly một hình vuông cạnh 5 ô, chia thành cạnh 3 + 2 rồi tô màu 4 mảnh nhỏ để kiểm chứng trực quan 5² = 3² + 2·3·2 + 2².'},
      {place: 'home', q: 'Nếu em làm một chiếc hộp lập phương cạnh tăng từ 10 cm lên 11 cm, dùng (10 + 1)³ để xem thể tích tăng thêm bao nhiêu cm³.'},
      {place: 'road', q: 'Thấy một mảnh sân vuông cạnh 12 m mở rộng mỗi chiều thêm 1 m để làm bồn hoa viền ngoài: diện tích phần tăng thêm tính nhanh bằng 13² − 12² là bao nhiêu?'},
      {place: 'road', q: 'Đi siêu thị mua 49 sản phẩm giá 51 nghìn đồng cho chuyến dã ngoại của lớp: nhẩm nhanh 49 × 51 bằng 50² − 1².'},
      {place: 'road', q: 'Khi thấy một hình vuông nhỏ cạnh 4 m cắt ra từ góc một sân vuông cạnh 10 m, diện tích phần còn lại là 10² − 4² = (10 − 4)(10 + 4) bằng bao nhiêu?'},
      {place: 'school', q: 'Đố bạn cùng bàn tìm lỗi sai trong phép khai triển (3x − 2)² = 3x² − 6x + 4 (có tới 2 lỗi ẩn trong đó!).'},
      {place: 'school', q: 'Khi gặp biểu thức x² − 6x + 10, hãy tập tách thành (x − 3)² + 1 để chứng minh nó luôn dương với mọi x — kỹ năng cực hay gặp ở lớp 8 và 9.'},
      {place: 'school', q: 'Thay x = 2 vào (x + 1)³ và x³ + 1. Biểu thức nào cần tính tổng trước khi lập phương? Em được hai kết quả nào?'}
    ]
  },

  'G08T03': {
    pilotLayout: true,
    coreIdea: "Phân tích thành nhân tử là viết một tổng hay hiệu dưới dạng tích. Có thể tìm nhân tử chung hoặc nhận ra hằng đẳng thức.",
    imageWhy: "Bốn mảnh có tổng diện tích x² + 2ax + a². Ghép lại thành hình vuông cạnh x + a, em viết được tích (x + a)(x + a).",
    check: ["Phân tích x² + 6x + 9 thế nào?", "Vì 9 = 3² và 6x = 2 × 3 × x nên biểu thức bằng (x + 3)²."],
    applications: {
      math: [
        'Bắt buộc phải thành thạo để rút gọn phân thức, quy đồng mẫu thức (G08T04) và giải phương trình tích (G09T01).',
        'Kỹ năng tách hạng tử tam thức bậc hai ax² + bx + c là cách giải nhanh phương trình bậc hai và xét dấu biểu thức ở lớp 9–10.',
        'Dùng để chứng minh bài toán chia hết (ví dụ n³ − n = (n − 1)n(n + 1) luôn chia hết cho 6) trong đề thi HSG và Chuyên Toán.'
      ],
      realWorld: [
        'Tính nhẩm nhanh tổng hóa đơn nhiều mục có cùng đơn giá hoặc cùng số lượng bằng cách đặt nhân tử chung (ví dụ 37·64 + 37·36 = 37·100).',
        'Trong thiết kế và sản xuất, phân tích một diện tích phức tạp thành tích (dài × rộng) giúp tìm kích thước hình chữ nhật tương đương để cắt vật liệu gọn nhất.',
        'Trong mật mã học hiện đại (RSA), việc phân tích một số cực lớn thành tích các thừa số nguyên tố chính là phiên bản số học của phân tích nhân tử bảo vệ giao dịch ngân hàng!'
      ]
    },
    takeaways: [
      'Thứ tự ưu tiên vàng khi gặp bài phân tích: (1) Đặt nhân tử chung TRƯỚC TIÊN → (2) Dùng hằng đẳng thức → (3) Nhóm hạng tử → (4) Tách/thêm bớt hạng tử.',
      'Kỹ thuật tách bậc hai x² + bx + c: tìm hai số p, q sao cho p + q = b và p · q = c, khi đó đa thức bằng (x + p)(x + q).',
      'Khi giải phương trình tích A(x)·B(x) = 0, suy ra A(x) = 0 HOẶC B(x) = 0; tuyệt đối không chia hai vế cho biểu thức chứa x vì có thể làm mất nghiệm!',
      'Cách tự kiểm tra chắc thắng 100%: nhân nháp ngược lại (hoặc thay thử x = 2 vào đề và vào kết quả xem có bằng nhau không).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tính nhẩm nhanh tổng tiền điện 2 tháng nếu giá điện bậc đó là 2 500 đồng/kWh và hai tháng dùng 63 kWh và 37 kWh bằng cách đặt nhân tử chung.'},
      {place: 'home', q: 'Mẹ mua 12 hộp sữa giá 18 nghìn đồng một hộp và 12 hộp giá 22 nghìn đồng một hộp. Ghép mỗi loại một hộp thành một cặp. Một cặp giá bao nhiêu? Cả 12 cặp hết bao nhiêu tiền?'},
      {place: 'home', q: 'Một khung vườn có diện tích biểu diễn bằng đa thức x² + 5x + 6 (m²): phân tích thành nhân tử để tìm chiều dài và chiều rộng có thể có của khu vườn.'},
      {place: 'home', q: 'Khi dọn kệ sách có 4 ngăn, mỗi ngăn để một bộ sách toán và một bộ sách văn: cách đóng gói theo từng ngăn hay gom theo môn chính là tinh thần của nhóm hạng tử!'},
      {place: 'road', q: 'Đi mua vé vào cổng cho 15 học sinh (giá 45 nghìn) và 15 suất nước (giá 15 nghìn): đặt 15 làm nhân tử chung xem tổng chi phí là bao nhiêu.'},
      {place: 'road', q: 'Thấy một biển số xe có 3 số liên tiếp (như 4, 5, 6): nhớ rằng tích 3 số nguyên liên tiếp n³ − n = (n − 1)n(n + 1) luôn chia hết cho 6 — kiểm thử ngay!'},
      {place: 'road', q: 'Tính nhanh giá trị 85² − 15² khi đo chênh lệch diện tích hai mảnh sân vuông cạnh 85 dm và 15 dm bằng cách phân tích thành (85 − 15)(85 + 15).'},
      {place: 'school', q: 'Trong bài giải phương trình x² = 5x, tại sao chia hai vế cho x để ra mỗi x = 5 là sai? Hãy chuyển vế đặt nhân tử chung x(x − 5) = 0 để không sót nghiệm x = 0.'},
      {place: 'school', q: 'Muốn viết x² − 7x + 12 thành (x − a)(x − b), em cần a + b = 7 và ab = 12. Thử các cặp 1 và 12, 2 và 6, 3 và 4. Cặp nào thỏa cả hai điều kiện?'},
      {place: 'school', q: 'Nếu nhóm hạng tử lần đầu mà không thấy nhân tử chung xuất hiện, đừng nản — đổi cách ghép cặp khác (ví dụ ghép 3 hạng đầu thành bình phương rồi dùng hiệu hai bình phương).'}
    ]
  },

  'G08T04': {
    pilotLayout: true,
    coreIdea: "Trước khi rút gọn phân thức, hãy loại các giá trị làm mẫu ban đầu bằng 0. Giữ điều kiện đó đến cuối bài.",
    imageWhy: "Với 1/x, tại x = 0 ta phải chia cho 0 nên đồ thị tách thành hai nhánh. Không có điểm nào trên đồ thị ứng với x = 0.",
    check: ["Rút gọn x/x được 1, có thay x = 0 được không?", "Không. Mẫu ban đầu là x nên vẫn phải giữ điều kiện x khác 0."],
    applications: {
      math: [
        'Trực tiếp nuôi dưỡng câu 1 rút gọn biểu thức (chiếm 2,0–2,5 điểm) trong hầu hết đề thi tuyển sinh vào lớp 10 trên toàn quốc.',
        'Cơ sở để giải phương trình chứa ẩn ở mẫu (G09T01) và khảo sát hàm phân thức hữu tỉ ở Toán 12.',
        'Trước khi rút gọn (x² − 1)/(x − 1), em ghi x ≠ 1. Sau khi được x + 1, em vẫn phải giữ điều kiện ấy.'
      ],
      realWorld: [
        'Tính vận tốc trung bình cả đi lẫn về trên cùng một quãng đường bằng công thức phân thức 2v1·v2 / (v1 + v2) (chú ý không phải trung bình cộng (v1 + v2)/2!).',
        'Tính thời gian hoàn thành công việc khi nhiều máy cùng chạy hoặc tính điện trở tương đương của hai điện trở mắc song song trong Vật lí: R = R1·R2 / (R1 + R2).',
        'Tính nồng độ phần trăm dung dịch khi pha thêm nước hoặc thêm muối theo biến x.'
      ]
    },
    takeaways: [
      'Điều kiện xác định (ĐKXĐ) của A/B là B ≠ 0; phải giữ nguyên ĐKXĐ của mẫu ban đầu kể cả sau khi đã rút gọn biểu thức.',
      'Quy tắc rút gọn: phân tích cả tử và mẫu thành nhân tử rồi mới chia cho nhân tử chung; KHÔNG BAO GIỜ gạch kiểu (x + 2)/x = 2.',
      'Quy đồng mẫu thức: phân tích các mẫu thành nhân tử, chọn mẫu thức chung (MTC) nhỏ nhất, chú ý quy tắc đổi dấu A/(x − y) = −A/(y − x).',
      'Khi trừ hai phân thức có cùng mẫu, nhớ đặt tử thức thứ hai trong dấu ngoặc để không sai dấu các hạng tử phía sau.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mẹ pha 200 g nước đường chứa 20 g đường, sau đó cho thêm x gam đường nữa: viết phân thức biểu diễn nồng độ đường mới và kiểm xem x cần điều kiện gì.'},
      {place: 'home', q: 'Nếu vòi 1 chảy đầy bể trong x giờ và vòi 2 chảy đầy trong y giờ, lượng nước cả hai vòi chảy trong 1 giờ là 1/x + 1/y — hãy quy đồng thành một phân thức duy nhất.'},
      {place: 'home', q: 'Trong bếp, chia đều 120 chiếc bánh cho x hộp và dư ra một lượng nếu giảm số hộp đi 2: viết phân thức số bánh mỗi hộp trong hai trường hợp và điều kiện của x.'},
      {place: 'home', q: 'Kiểm tra bẫy rút gọn với một ví dụ số cụ thể: (3 + 5)/3 có bằng 5 không? Nhớ ví dụ này để không bao giờ gạch x trong (x + 5)/x!'},
      {place: 'road', q: 'Em đạp xe đi quãng đường s với vận tốc v1 = 10 km/h rồi quay về với vận tốc v2 = 15 km/h: dùng phân thức tổng quãng đường chia tổng thời gian để tính vận tốc trung bình (có ra 12 km/h không?).'},
      {place: 'road', q: 'Một chuyến xe bus dự định chạy 120 km với vận tốc x (km/h). Nếu tăng vận tốc thêm 10 km/h thì thời gian giảm đi bao nhiêu giờ (viết dưới dạng hiệu hai phân thức)?'},
      {place: 'road', q: 'Nhìn một trạm thu phí có x làn hoạt động đón 600 lượt xe mỗi giờ: số xe trung bình qua mỗi làn là 600/x — điều gì xảy ra với biểu thức khi x = 0?'},
      {place: 'school', q: 'Trong giờ Vật lí, hai điện trở R1 và R2 mắc song song có 1/R = 1/R1 + 1/R2: hãy quy đồng rồi nghịch đảo để tự rút ra công thức R = R1·R2/(R1 + R2).'},
      {place: 'school', q: 'Trước khi tính giá trị biểu thức rút gọn tại x = 2, em luôn liếc ngược lên ĐKXĐ ban đầu: nếu x = 2 làm mẫu ban đầu bằng 0 thì phải kết luận không xác định!'},
      {place: 'school', q: 'Đố bạn cùng bàn đổi mẫu (2 − x) thành (x − 2) trong phép cộng 3/(x − 2) + 5/(2 − x) mà không bị nhầm dấu trước phân thức thứ hai.'}
    ]
  },

  'G08T05': {
    pilotLayout: true,
    coreIdea: "Muốn tìm x trong phương trình bậc nhất, thực hiện cùng một phép toán trên cả hai vế để đưa x đứng riêng. Chỉ chia cho số khác 0.",
    imageWhy: "Với 3x + 2 = 17, trừ 2 ở hai vế còn 3x = 15. Chia cả hai vế cho 3 được x = 5.",
    check: ["Em kiểm tra thế nào để biết x = 5 là nghiệm của phương trình 3x + 2 = 17?", "Thay vào vế trái được 3 × 5 + 2 = 17, đúng bằng vế phải."],
    applications: {
      math: [
        'Ba chiếc bút cùng giá và một cục tẩy 5 nghìn đồng có tổng giá 26 nghìn đồng. Gọi giá mỗi bút là x nghìn đồng, ta có 3x + 5 = 26.',
        'Đích đến cuối cùng khi tách nhỏ phương trình tích, phương trình chứa ẩn ở mẫu và tìm hoành độ giao điểm hai đường thẳng.',
        'Với x/3 + 1 = 5, nhân cả hai vế với 3 được x + 3 = 15. Thay x = 12 vào phương trình ban đầu, em thấy 12/3 + 1 = 5.'
      ],
      realWorld: [
        'Tính xem em cần tiết kiệm thêm bao nhiêu tuần nữa để đủ tiền mua chiếc xe đạp hay bộ sách yêu thích.',
        'Tìm điểm bài kiểm tra cuối kỳ tối thiểu cần đạt để điểm trung bình môn cả học kỳ chạm mức 8,5 hoặc 9,0.',
        'Quy đổi nhiệt độ giữa độ C và độ F bằng phương trình tuyến tính F = 1,8C + 32.'
      ]
    },
    takeaways: [
      'Hai quy tắc biến đổi tương đương: chuyển vế đổi dấu; nhân hoặc chia cả hai vế cho cùng một số KHÁC 0.',
      'Với phương trình có mẫu số, tìm BCNN của các mẫu để quy đồng và khử mẫu (nhớ nhân cả những hạng tử nguyên không viết mẫu!).',
      'Đưa về dạng a·x = c: nếu a ≠ 0 có nghiệm duy nhất x = c/a; nếu a = 0 và c ≠ 0 thì VÔ NGHIỆM; nếu a = 0 và c = 0 thì VÔ SỐ NGHIỆM (nghiệm đúng với mọi x ∈ ℝ).',
      'Sai lầm kinh điển: khử mẫu nhưng quên đặt tử thức có dấu trừ trước phân số vào ngoặc, ví dụ −(x − 1)/2 khi khử mẫu phải giữ là −(x − 1) = −x + 1.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em đang có 350 000 đồng và mỗi tuần tiết kiệm thêm 50 000 đồng: lập phương trình tìm số tuần x để em có đúng 800 000 đồng.'},
      {place: 'home', q: 'Biết công thức đổi nhiệt độ F = 1,8C + 32: nếu máy đo nhiệt độ phòng báo 77°F thì tương ứng bao nhiêu độ C?'},
      {place: 'home', q: 'Mẹ chia một túi kẹo cho 4 người, mỗi người nhận x chiếc rồi còn dư 3 chiếc, tổng cộng túi có 35 chiếc: lập nhanh phương trình tìm x.'},
      {place: 'home', q: 'Thử bịa một câu đố tuổi: “5 năm nữa tuổi em gấp đôi tuổi em cách đây 4 năm” — lập phương trình bậc nhất giải ra tuổi hiện nay.'},
      {place: 'road', q: 'Một hãng taxi tính 15 000 đồng mở cửa cộng 12 000 đồng mỗi km. Nếu cước chuyến đi hết 111 000 đồng thì xe đã chạy bao nhiêu km?'},
      {place: 'road', q: 'Gói cước điện thoại trả phí cố định 50 000 đồng/tháng và 1 000 đồng mỗi phút gọi: hóa đơn tháng này 95 000 đồng nghĩa là đã gọi bao nhiêu phút?'},
      {place: 'road', q: 'Thấy áo khoác ghi “Giảm 20%, giá mới còn 320 000 đồng”: lập phương trình 0,8x = 320 000 để tìm giá gốc trước khi giảm.'},
      {place: 'school', q: 'Điểm kiểm tra thường xuyên và giữa kỳ của em đang tạm tính như công thức sổ điểm: đặt điểm cuối kỳ là x để tính cần mấy điểm để đạt trung bình 8,5.'},
      {place: 'school', q: 'Khi giải ra 2(x − 3) = 2x − 5 ⇒ 0x = 1, em biết ngay phương trình vô nghiệm thay vì lúng túng viết x = 1/0!'},
      {place: 'school', q: 'Sau khi giải xong một phương trình có ngoặc và mẫu ở lớp, hãy tập thói quen 10 giây thay nghiệm vừa tìm vào vế trái và vế phải để tự chấm điểm 10 trước khi nộp.'}
    ]
  },

  'G08T06': {
    pilotLayout: true,
    coreIdea: "Chọn đại lượng chưa biết, ghi đơn vị và điều kiện. Diễn tả cùng một lượng bằng hai cách để lập phương trình.",
    imageWhy: "Mỗi quyển vở giá x nghìn đồng. Mua 3 quyển và một bút giá 6 nghìn, hết 30 nghìn. Bớt tiền bút, còn 24 nghìn cho 3 quyển.",
    check: ["Mua 3 quyển vở cùng giá và 1 bút hết 30 000 đồng. Bút giá 6 000 đồng. Mỗi quyển vở giá bao nhiêu đồng?", "Ba quyển vở giá 30 000 − 6 000 = 24 000 đồng. Một quyển giá 24 000 : 3 = 8 000 đồng."],
    applications: {
      math: [
        'Dạng bài chiếm 1,5–2,0 điểm gần như chắc chắn xuất hiện trong mọi đề thi tuyển sinh vào lớp 10 (nâng cấp lên lập hệ phương trình ở lớp 9).',
        'Đi đều 4 km mỗi giờ trong x giờ, em đi được 4x km. Muốn đi 10 km, em giải 4x = 10 rồi đổi 2,5 giờ thành 2 giờ 30 phút.',
        'Kết hợp nhuần nhuyễn phép đổi đơn vị (phút sang giờ, phần trăm sang số thập phân) với đại số.'
      ],
      realWorld: [
        'Ước tính thời điểm hai người khởi hành ở hai nơi khác nhau sẽ gặp nhau trên đường hoặc cần tăng vận tốc bao nhiêu để đến kịp giờ hẹn.',
        'Tính số lượng sản phẩm cần làm mỗi ngày để kịp tiến độ giao hàng khi có sự cố nghỉ giữa chừng.',
        'Tính giá niêm yết ban đầu, mức thuế VAT, phần trăm lãi lỗ trong kinh doanh và mua sắm hằng ngày.'
      ]
    },
    takeaways: [
      'Quy trình 3 bước chuẩn: (1) Chọn ẩn x (ghi rõ đơn vị và điều kiện: x > 0, x ∈ ℕ*...), biểu diễn các đại lượng khác và lập phương trình; (2) Giải phương trình; (3) Đối chiếu điều kiện rồi kết luận.',
      'Bài chuyển động luôn bám chặt tam giác công thức s = v · t, v = s/t, t = s/v và ĐỔI PHÚT RA GIỜ (ví dụ 20 phút = 1/3 giờ, 15 phút = 1/4 giờ).',
      'Bài phần trăm: tăng thêm p% là nhân (1 + p/100); giảm đi p% là nhân (1 − p/100).',
      'Đừng bao giờ quên bước kiểm tra điều kiện thực tế: số người, số xe phải là số nguyên dương; vận tốc phải dương và hợp lý.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em đọc một cuốn sách dày 240 trang: nếu mỗi ngày đọc nhiều hơn dự định 10 trang thì sẽ đọc xong sớm hơn 2 ngày — thử lập bảng tìm số trang dự định mỗi ngày.'},
      {place: 'home', q: 'Tuổi mẹ hiện nay gấp 3 lần tuổi em; 12 năm nữa tuổi mẹ chỉ còn gấp 2 lần tuổi em: lập phương trình tìm tuổi hai mẹ con hiện tại.'},
      {place: 'home', q: 'Mẹ muốn cắt một sợi dây dài 120 cm thành hai đoạn sao cho đoạn dài hơn đoạn ngắn 24 cm: đặt ẩn và giải nhẩm độ dài hai đoạn.'},
      {place: 'home', q: 'Một mảnh vườn hình chữ nhật có chu vi 56 m, chiều dài hơn chiều rộng 8 m: lập phương trình tìm kích thước và diện tích mảnh vườn.'},
      {place: 'road', q: 'Em và bạn sống cách nhau 18 km, cùng đạp xe đi ngược chiều gặp nhau (em đi 12 km/h, bạn đi 15 km/h): lập phương trình tìm thời gian đến lúc gặp nhau.'},
      {place: 'road', q: 'Một cửa hàng tăng giá món đồ thêm 10% rồi lại giảm 10% trên giá mới thì bán ra 198 000 đồng: lập phương trình tìm giá gốc ban đầu (có phải 200 000 đồng không?).'},
      {place: 'road', q: 'Bố lái xe từ nhà về quê dài 90 km; lúc về đi nhanh hơn lúc đi 15 km/h nên tiết kiệm được 30 phút (0,5 giờ): lập phương trình tìm vận tốc lúc đi.'},
      {place: 'school', q: 'Lớp em có 42 học sinh dự định chia thưởng 150 quyển vở sao cho mỗi bạn giỏi nhận 5 quyển, bạn khá nhận 3 quyển: đặt số bạn giỏi là x để lập phương trình.'},
      {place: 'school', q: 'Đội sao đỏ dự định làm 60 tấm bảng cổ vũ trong một số ngày; nhờ làm vượt năng suất 2 tấm/ngày nên xong sớm 1 ngày: lập bảng 3 cột kiểm tra phương trình.'},
      {place: 'school', q: 'Khi đọc một bài toán lời văn dài, tập thói quen gạch chân 3 thứ: đại lượng đề hỏi, đơn vị cần đổi và câu chứa từ khóa “nhiều hơn / sớm hơn / bằng nhau” để lập dấu “=”.'}
    ]
  },

  'G08T07': {
    pilotLayout: true,
    coreIdea: "Mỗi giá trị x cho một giá trị y. Với hàm bậc nhất y = ax + b, hệ số a cho biết y thay đổi bao nhiêu khi x tăng 1.",
    imageWhy: "Với y = 2x + 1, thay x bằng 0, 1, 2 thì y lần lượt là 1, 3, 5. Có thể chấm các điểm này rồi vẽ đường thẳng qua chúng.",
    check: ["Đường thẳng y = 2x + 1 có đi qua điểm (3, 6) không? Em kiểm tra bằng cách nào?", "Thay x = 3 được y = 7, khác 6. Vậy điểm đó không nằm trên đường thẳng."],
    applications: {
      math: [
        'Cốt lõi của chủ đề Hàm số bậc nhất và tương giao đường thẳng – Parabol (y = ax²) luôn có mặt trong đề thi vào lớp 10.',
        'Mở đầu cho Phương trình đường thẳng, Hình học giải tích Oxy và Đạo hàm (hệ số góc tiếp tuyến) ở bậc THPT.',
        'Giúp kiểm tra nghiệm hệ phương trình hai ẩn bằng cách nhìn giao điểm của hai đường thẳng.'
      ],
      realWorld: [
        'Mô hình hóa cước taxi, cước điện thoại, hóa đơn điện nước (chi phí cố định b + đơn giá a nhân số lượng x) trên cùng một biểu đồ so sánh các gói cước.',
        'Biểu diễn đồ thị quãng đường – thời gian trong chuyển động thẳng đều (hệ số góc a chính là vận tốc v!).',
        'Định vị vị trí bằng tọa độ (kinh độ, vĩ độ) trên bản đồ số, bàn cờ vua và lập trình game 2D.'
      ]
    },
    takeaways: [
      'Mỗi điểm M(x0; y0) thuộc đồ thị y = ax + b khi và chỉ khi y0 = a·x0 + b; nhớ hoành độ x viết TRƯỚC, tung độ y viết SAU.',
      'Cách vẽ nhanh đồ thị y = ax + b (a ≠ 0, b ≠ 0): tìm giao với Oy tại (0; b) và giao với Ox tại (−b/a; 0), rồi nối đường thẳng đi qua 2 điểm đó.',
      'Hệ số góc a: khi a > 0 góc tạo với trục Ox là góc nhọn (đường đi lên từ trái sang phải); khi a < 0 góc tạo với Ox là góc tù (đường đi xuống).',
      'Vị trí tương đối hai đường thẳng y = ax + b và y = a′x + b′: Song song ⇔ a = a′ và b ≠ b′; Trùng nhau ⇔ a = a′ và b = b′; Cắt nhau ⇔ a ≠ a′.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát gạch lát nền vuông trong phòng khách: chọn một góc phòng làm gốc O(0; 0), em hãy đọc tọa độ (x; y) của chân bàn học và ghế ngồi.'},
      {place: 'home', q: 'Đun nước từ nhiệt độ phòng 25°C, mỗi phút tăng đều 10°C: viết hàm số T(t) theo phút t và cho biết hệ số góc a = 10 có ý nghĩa thực tế là gì.'},
      {place: 'home', q: 'Chơi cờ vua hay cờ caro: mỗi ô trên bàn cờ có một tọa độ (cột, hàng) duy nhất — đó chính là ý tưởng của mặt phẳng tọa độ Descartes!'},
      {place: 'home', q: 'Bình nước nhà em có sẵn 2 lít, mỗi phút vòi chảy thêm 1,5 lít: đồ thị lượng nước y = 1,5x + 2 cắt trục tung tại điểm nào?'},
      {place: 'road', q: 'So sánh hai hãng giao hàng: Hãng A tính 10 000 + 5 000x, Hãng B tính 20 000 + 3 000x (x là km): tại quãng đường bao nhiêu km thì hai đường thẳng cắt nhau (giá bằng nhau)?'},
      {place: 'road', q: 'Nhìn hai cầu trượt hoặc hai con dốc nghiêng khác nhau: con dốc nào dựng đứng hơn sẽ ứng với hệ số góc |a| lớn hơn hay nhỏ hơn?'},
      {place: 'road', q: 'Hai chiếc xe cùng chạy vận tốc 40 km/h nhưng xe A xuất phát trước xe B 10 km: đồ thị vị trí theo thời gian của hai xe là hai đường thẳng có vị trí tương đối thế nào?'},
      {place: 'school', q: 'Khi vẽ đồ thị y = −2x + 4 trên giấy kẻ ô, vừa đặt thước kẻ xong em liếc ngay xem đường thẳng có đang đi xuống từ trái sang phải không (vì a = −2 < 0).'},
      {place: 'school', q: 'Đố bạn cùng bàn tìm điều kiện của m để y = (m − 2)x + 5 thực sự là hàm số bậc nhất — nhớ kiểm tra hệ số góc m − 2 ≠ 0!'},
      {place: 'school', q: 'Trong giờ Tin học hay Scratch, nhân vật di chuyển theo lệnh “go to x: 50 y: −30” sẽ rơi vào góc phần tư thứ mấy trên hệ trục Oxy?'}
    ]
  },

  'G08T08': {
    pilotLayout: true,
    coreIdea: "Trong hình thang, hai đáy song song với nhau. Chiều cao là khoảng cách vuông góc giữa hai đường thẳng chứa đáy.",
    imageWhy: "Tìm hai đáy a và b rồi tìm đoạn h vuông góc với chúng. Cạnh bên nghiêng thường dài hơn h.",
    check: ["Một hình thang có hai đáy dài 5 cm và 9 cm, chiều cao 4 cm. Diện tích hình thang bằng bao nhiêu?", "Lấy trung bình hai đáy nhân chiều cao. Ta có (5 + 9) × 4 : 2 = 28 cm²."],
    applications: {
      math: [
        'Cầu nối trực tiếp sang Hình chữ nhật, Hình thoi, Hình vuông (G08T09) và bài chứng minh hình học lớp 8–9.',
        'Chứng minh một tứ giác là hình bình hành là cách cực phổ biến để suy ra hai đường song song, hai đoạn bằng nhau hoặc ba điểm thẳng hàng (qua trung điểm đường chéo).',
        'Hình thang cân là hình mẫu đầu tiên của tứ giác nội tiếp đường tròn (tổng hai góc đối bằng 180°) sẽ học ở lớp 9.'
      ],
      realWorld: [
        'Bàn gấp, giá đỡ đèn học có khớp nối, cửa xếp sắt hoặc cần gạt nước ô tô đều hoạt động dựa trên cơ cấu hình bình hành (giữ hai thanh đối luôn song song khi co duỗi).',
        'Mặt cắt ngang của con đê, kênh mương thủy lợi, mái ngói hay túi xách thời trang thường có dạng hình thang cân để đứng vững và đối xứng.',
        'Họa tiết gạch lát sàn 3D (ảo giác khối lập phương) được ghép khít từ những hình bình hành đều đặn.'
      ]
    },
    takeaways: [
      'Tổng 4 góc trong của tứ giác lồi bằng 360°; hai góc kề một cạnh bên của hình thang bù nhau (tổng 180°).',
      'Hình thang cân có 2 góc kề một đáy bằng nhau, 2 cạnh bên bằng nhau và 2 đường chéo bằng nhau (lưu ý: hình thang có 2 cạnh bên bằng nhau CHƯA CHẮC là hình thang cân — có thể là hình bình hành!).',
      '5 dấu hiệu nhận biết hình bình hành: (1) 2 cặp cạnh đối song song; (2) 2 cặp cạnh đối bằng nhau; (3) 1 cặp cạnh đối VỪA song song VỪA bằng nhau; (4) 2 cặp góc đối bằng nhau; (5) 2 đường chéo cắt nhau tại trung điểm mỗi đường.',
      'Lỗi hay gặp: nhầm dấu hiệu (3) thành “1 cặp song song và cặp kia bằng nhau” (như thế có thể ra hình thang cân chứ không phải hình bình hành!).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát đèn học để bàn có thanh khớp gập hoặc giàn phơi xếp gọn. Khi đẩy lên xuống, bốn thanh nối tạo thành hình gì mà đầu đèn vẫn luôn giữ phương ngang?'},
      {place: 'home', q: 'Nhìn một chiếc túi giấy, chậu cây hoặc khay đựng đồ có miệng rộng hơn đáy: mặt bên của nó thường là hình thang cân. Hãy kiểm tra xem hai đường chéo có bằng nhau không.'},
      {place: 'home', q: 'Lấy 4 chiếc đũa (2 cặp bằng nhau) đặt đối diện nhau thành khung rồi đẩy nghiêng nhẹ: khung biến thành hình bình hành, góc thay đổi nhưng tổng 4 góc luôn bằng mấy độ?'},
      {place: 'home', q: 'Mở một chiếc hộp giấy rồi bấm bẹp sang một bên: mặt cắt của hộp biến từ hình chữ nhật thành hình bình hành nhờ tính chất cạnh đối nào?'},
      {place: 'road', q: 'Đi qua cổng sắt kéo dạng mắt cáo ở các cửa hàng: mỗi ô lưới là một hình bình hành co giãn đều nhau giúp cánh cổng mở ra đóng vào trơn tru.'},
      {place: 'road', q: 'Quan sát một con đê ngăn lũ hoặc bờ kè sông. Vì sao người ta đắp mặt cắt hình thang cân (đáy dưới rộng, đáy trên hẹp) chứ không dựng vách thẳng đứng?'},
      {place: 'road', q: 'Nhìn bóng nắng chiếu qua khung cửa sổ hình chữ nhật lên sàn nhà bị xiên góc: cái bóng biến thành hình gì trong họ tứ giác?'},
      {place: 'school', q: 'Trong bài tập Hình học, khi đề cho hai đoạn thẳng cắt nhau tại trung điểm mỗi đường, em bật phản xạ nghĩ ngay tới dấu hiệu thứ 5 của hình bình hành!'},
      {place: 'school', q: 'Đố bạn vẽ phản ví dụ cho câu sai: “Tứ giác có hai cạnh đối song song và hai cạnh còn lại bằng nhau là hình bình hành” (vẽ ngay hình thang cân!).'},
      {place: 'school', q: 'Khi chứng minh 3 điểm A, O, C thẳng hàng mà biết ABCD là hình bình hành và O là trung điểm BD, em chỉ cần 2 dòng lập luận gọn gàng nào?'}
    ]
  },

  'G08T09': {
    pilotLayout: true,
    coreIdea: "Từ một hình bình hành, thêm một góc vuông ta có hình chữ nhật. Thêm hai cạnh kề bằng nhau ta có hình thoi. Có cả hai tính chất thì được hình vuông.",
    imageWhy: "Theo nhánh hình chữ nhật, kiểm tra các góc. Theo nhánh hình thoi, kiểm tra các cạnh. Hình vuông nằm ở chỗ hai nhánh gặp nhau.",
    check: ["Một hình thoi có một góc vuông có là hình vuông không?", "Có. Hình thoi đã có bốn cạnh bằng nhau. Một góc vuông làm cả bốn góc của hình bình hành này đều vuông."],
    applications: {
      math: [
        'Xuất hiện cực kỳ dày đặc trong bài hình tổng hợp học kỳ 1 lớp 8 và là bước đệm chứng minh vuông góc, trung điểm, đường tròn ngoại tiếp ở lớp 9.',
        'Định lí “Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền” là chìa khóa vàng để xác định tâm đường tròn ngoại tiếp tam giác vuông.',
        'Công thức diện tích hình thoi S = (1/2)·d1·d2 mở rộng cho mọi tứ giác có hai đường chéo vuông góc.'
      ],
      realWorld: [
        'Cửa ra vào, bàn học, màn hình điện thoại dùng hình chữ nhật: thợ mộc kiểm tra khung có vuông góc chuẩn không bằng cách đo hai đường chéo xem có bằng nhau không!',
        'Con diều truyền thống, viên gạch hoa văn hình thoi và biển báo giao thông cảnh báo ưu tiên tận dụng tính đối xứng qua hai đường chéo vuông góc.',
        'Gạch lát nền, bàn cờ, mã QR và bảng pixel ảnh số đều dùng hình vuông để chia lưới đều nhau theo cả hai phương.'
      ]
    },
    takeaways: [
      'Hình chữ nhật = Hình bình hành + (1 góc vuông HOẶC 2 đường chéo bằng nhau).',
      'Hình thoi = Hình bình hành + (2 cạnh kề bằng nhau HOẶC 2 đường chéo vuông góc HOẶC 1 đường chéo là phân giác); diện tích S = (1/2)·d1·d2.',
      'Hình vuông vừa là hình chữ nhật vừa là hình thoi: có 4 cạnh bằng nhau, 4 góc vuông, 2 đường chéo bằng nhau, vuông góc, cắt nhau tại trung điểm và là phân giác các góc.',
      'Định lí siêu hữu ích: Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền (và ngược lại, nếu trung tuyến bằng nửa cạnh ấy thì tam giác đó vuông!).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Thử đóng vai thợ mộc kiểm tra chiếc khung tranh hoặc mặt bàn ở nhà có đúng là hình chữ nhật chuẩn không chỉ bằng một sợi dây đo hai đường chéo!'},
      {place: 'home', q: 'Gấp đôi một tờ giấy hai lần theo hai đường vuông góc rồi cắt một đường chéo qua góc gấp: mở tờ giấy ra, em thu được hình gì và hai nếp gấp đóng vai trò gì?'},
      {place: 'home', q: 'Đo hai đường chéo của một viên gạch hoa văn hình thoi (hoặc chiếc diều giấy) rồi tính diện tích của nó bằng công thức (1/2)·d1·d2.'},
      {place: 'home', q: 'Cắt từ một tờ giấy A4 ra một hình vuông lớn nhất có thể mà không dùng thước kẻ — em đang lợi dụng tính chất đường chéo là tia phân giác góc 90° của hình vuông đấy!'},
      {place: 'road', q: 'Quan sát kích nâng xe ô tô (con đội chữ X) hình thoi. Khi vặn trục ngang làm đường chéo ngang ngắn lại thì đường chéo dọc nâng xe lên cao ra sao?'},
      {place: 'road', q: 'Nhìn biển báo “Bắt đầu đường ưu tiên” màu vàng hình vuông đặt xoay nghiêng 45°: nhiều người gọi là hình thoi, thực chất nó vừa là hình thoi vừa là hình gì?'},
      {place: 'road', q: 'Trên sân bóng đá có vạch khung thành và khu vực 16m50 hình chữ nhật: nhân viên kẻ sân có thể kiểm tra góc vuông mà không cần ê-ke khổng lồ bằng cách nào?'},
      {place: 'school', q: 'Khi đề bài cho hình bình hành ABCD cần tìm thêm điều kiện để trở thành hình vuông, nhớ rằng em phải thêm ĐỒNG THỜI 2 điều kiện (1 điều kiện chữ nhật + 1 điều kiện thoi)!'},
      {place: 'school', q: 'Gặp tam giác vuông ABC vuông tại A có M là trung điểm cạnh huyền BC, em ghi chú ngay ba đoạn bằng nhau MA = MB = MC để thấy 2 tam giác cân lập tức hiện ra.'},
      {place: 'school', q: 'Tự kiểm tra nhanh 4 mệnh đề: “Mọi hình vuông đều là hình thoi” (Đúng) và “Mọi hình thoi đều là hình vuông” (Sai) — giải thích cho bạn biết vì sao.'}
    ]
  },

  'G08T10': {
    pilotLayout: true,
    coreIdea: "Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông. Cạnh huyền đối diện góc vuông.",
    imageWhy: "Hai cạnh góc vuông dài 3 và 4. Ta có 3² + 4² = 9 + 16 = 25 = 5² nên cạnh huyền dài 5.",
    check: ["Biết cạnh huyền 5 và một cạnh góc vuông 4 thì tìm cạnh kia thế nào?", "Lấy 5² − 4² = 9, rồi lấy căn bậc hai số học được 3."],
    applications: {
      math: [
        'Khi đã biết hai cạnh của một tam giác vuông, em có thể dùng định lí Pythagore để tính cạnh còn lại.',
        'Cơ sở của công thức tính khoảng cách giữa hai điểm A(x1; y1) và B(x2; y2) trên mặt phẳng tọa độ Oxy.',
        'Một tam giác có ba cạnh dài 6, 8 và 10 cm. Vì 6² + 8² = 10² nên tam giác vuông, cạnh huyền dài 10 cm.'
      ],
      realWorld: [
        'Thợ xây dựng dùng sợi dây thắt nút tỉ lệ 3 – 4 – 5 (phương pháp Ai Cập cổ đại) để lấy góc vuông 90° cực chuẩn cho móng nhà mà không cần thước ê-ke.',
        'Tính kích thước màn hình TV, laptop, điện thoại (thông số “inch” luôn là độ dài ĐƯỜNG CHÉO màn hình).',
        'Tính chiều dài thang leo tường an toàn, chiều dài dây cáp cầu dây văng và khoảng cách đường chim bay giữa hai địa điểm trên bản đồ GPS.'
      ]
    },
    takeaways: [
      'Pythagore thuận: ΔABC vuông tại A ⇒ BC² = AB² + AC² (cạnh huyền BC luôn đối diện góc vuông và là cạnh lớn nhất).',
      'Pythagore đảo: Nếu tam giác có c² = a² + b² thì tam giác đó vuông tại đỉnh đối diện cạnh dài nhất c.',
      'Thử bình phương hai số nhỏ rồi cộng lại và so với bình phương số lớn nhất trong mỗi bộ sau. (3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (7, 24, 25).',
      'Cảnh giác hai lỗi phổ biến: quên lấy căn bậc hai ở bước cuối (để nguyên BC² = 25), hoặc cộng bình phương thay vì trừ khi đi tìm cạnh góc vuông!'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đo chiều rộng và chiều cao màn hình laptop hoặc TV nhà em rồi dùng Pythagore tính đường chéo (đổi ra inch bằng cách chia 2,54 cm) xem có khớp thông số hãng ghi không!'},
      {place: 'home', q: 'Dựng một chiếc thang dài 2,5 m tựa vào tường sao cho chân thang cách chân tường 0,7 m: đầu thang chạm tường ở độ cao bao nhiêu mét?'},
      {place: 'home', q: 'Lấy một sợi dây dài 120 cm, đánh dấu các đoạn 30 cm – 40 cm – 50 cm rồi căng thành tam giác ở góc tường để kiểm tra góc tường nhà em có vuông chuẩn 90° không.'},
      {place: 'home', q: 'Nếu muốn khiêng một tấm ván vuông cạnh 2,1 m qua khung cửa hình chữ nhật rộng 0,9 m và cao 2 m, em tính đường chéo khung cửa xem nghiêng tấm ván có lọt không!'},
      {place: 'road', q: 'Đi bộ từ nhà sang nhà bạn: thay vì đi vòng theo hai cạnh đường vuông góc 60 m và 80 m, nếu có lối đi chéo cắt thẳng qua công viên thì tiết kiệm được bao nhiêu mét?'},
      {place: 'road', q: 'Một con diều thả hết 50 m dây căng thẳng và bóng con diều chiếu vuông góc xuống đất cách tay em 30 m: diều đang bay ở độ cao mấy mét?'},
      {place: 'road', q: 'Trên ứng dụng bản đồ, vị trí A ở tọa độ (1; 2) và B ở tọa độ (4; 6) (đơn vị km): dùng tam giác vuông cạnh 3 và 4 tính ngay khoảng cách đường chim bay AB.'},
      {place: 'school', q: 'Kiểm tra nhanh một tam giác có 3 cạnh 9 cm, 12 cm, 15 cm: nhận ra nó gấp 3 lần bộ (3, 4, 5) để kết luận ngay là tam giác vuông mà không cần bấm máy!'},
      {place: 'school', q: 'Khi tìm cạnh góc vuông trong tam giác vuông biết cạnh huyền 13 và một cạnh góc vuông 5, em nhớ lấy 13² − 5² (cạnh huyền trừ cạnh góc vuông) chứ không cộng.'},
      {place: 'school', q: 'Trong bài tập Hình học, gặp hình thoi có hai đường chéo 12 cm và 16 cm, hãy chia đôi đường chéo thành 6 và 8 rồi dùng Pythagore tính ngay cạnh hình thoi bằng 10 cm.'}
    ]
  },

  'G08T11': {
    pilotLayout: true,
    coreIdea: "Đường thẳng song song với một cạnh của tam giác và cắt hai cạnh kia tạo ra những đoạn tương ứng tỉ lệ.",
    imageWhy: "Trong hình, DE song song BC. Đọc từ đỉnh A trên cả hai cạnh thì AD/AB = AE/AC. Nếu D và E là hai trung điểm thì DE bằng nửa BC.",
    check: ["Trong tam giác ABC, D là trung điểm AB, E là trung điểm AC. Nếu BC dài 12 cm thì DE dài bao nhiêu?", "DE là đường trung bình. Lấy 12 : 2 = 6 cm."],
    applications: {
      math: [
        'Cầu nối trực tiếp dẫn vào Tam giác đồng dạng (G08T12) và chứng minh các hệ thức tỉ lệ, đồng quy, thẳng hàng trong đề thi vào lớp 10 và Chuyên Toán.',
        'Đường trung bình là công cụ số 1 để chứng minh song song, chứng minh trung điểm hoặc tính độ dài đoạn nối hai trung điểm.',
        'Tính chất đường phân giác giúp tính nhanh độ dài hai đoạn bị chia trên cạnh đối khi biết 3 cạnh tam giác.'
      ],
      realWorld: [
        'Đo chiều cao Kim Tự Tháp Ai Cập hoặc cột cờ sân trường bằng cách so sánh tỉ lệ bóng nắng — giai thoại kinh điển của chính nhà toán học Thalès!',
        'Chia một thanh gỗ hay tờ giấy thành 3, 5 hay 7 phần bằng nhau hoàn hảo mà không cần thước chia milimét, chỉ bằng các đường kẻ song song.',
        'Thiết kế thang chữ A (thanh giằng ngang chính giữa chính là đường trung bình bằng nửa khoảng mở hai chân thang).'
      ]
    },
    takeaways: [
      'Thalès thuận: DE // BC (D ∈ AB, E ∈ AC) ⇒ AD/AB = AE/AC = DE/BC (hệ quả) và AD/DB = AE/EC.',
      'Thalès đảo: Nếu AD/DB = AE/EC (D ∈ AB, E ∈ AC) thì kết luận được DE // BC — nhớ hai điểm phải nằm cùng vị trí tương ứng trên hai cạnh!',
      'Đường trung bình của tam giác: nối trung điểm 2 cạnh ⇒ song song với cạnh thứ 3 và bằng 1/2 cạnh thứ 3.',
      'Tính chất đường phân giác AD của ΔABC (D ∈ BC): DB/DC = AB/AC (tỉ số hai đoạn trên cạnh đáy bằng tỉ số hai cạnh kề tương ứng).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát chiếc thang chữ A khi mở ra: thanh ngang nằm đúng giữa hai chân thang (đường trung bình) dài 40 cm thì khoảng cách giữa hai chân thang chạm sàn là bao nhiêu cm?'},
      {place: 'home', q: 'Thử chia một tờ giấy rộng tùy ý thành 3 dải bằng nhau hoàn hảo bằng cách đặt thước nghiêng sao cho vạch 0 và vạch 15 cm chạm hai mép giấy, đánh dấu ở 5 cm và 10 cm!'},
      {place: 'home', q: 'Gấp đỉnh một tam giác giấy chạm xuống cạnh đáy sao cho đường gấp song song với đáy: độ dài đường gấp đó bằng mấy phần cạnh đáy?'},
      {place: 'home', q: 'Nếu em chiếu đèn pin từ một điểm lên bàn tay tạo bóng phóng đại lên tường song song: kích thước bàn tay và bóng trên tường tuân theo hệ quả nào của Thalès?'},
      {place: 'road', q: 'Chiều nắng đẹp, em đứng thẳng cạnh một cái cây: đo bóng em dài 1 m (biết em cao 1,5 m) và bóng cây dài 6 m — dùng Thalès tính ngay chiều cao cái cây!'},
      {place: 'road', q: 'Quan sát hình chữ A của mái nhà hoặc khung giá vẽ: các thanh ngang song song với đáy chia hai cạnh bên theo quy luật tỉ lệ nào?'},
      {place: 'road', q: 'Nhìn hai dây cáp treo song song nối từ thân cầu xuống mặt cầu tạo thành hai tam giác lồng nhau. Nếu dây ngắn nối ở 1/3 chiều cao trụ thì độ dài dây ngắn bằng mấy phần dây dài?'},
      {place: 'school', q: 'Trong bài tập có hai đường song song, luôn kiểm tra cặp tỉ lệ “trên / toàn bộ” khi tính đoạn nằm trên đường song song DE/BC (tuyệt đối không viết nhầm AD/DB = DE/BC!).'},
      {place: 'school', q: 'Cho tam giác ABC có AB = 6 cm, AC = 9 cm và phân giác AD cắt BC = 10 cm tại D: tính nhẩm DB và DC bằng cách chia 10 cm theo tỉ lệ 6 : 9 (tức 2 : 3).'},
      {place: 'school', q: 'Nối trung điểm 4 cạnh của một tứ giác bất kỳ trên vở nháp: dùng định lí đường trung bình chứng minh hình tạo thành luôn là một hình bình hành cực kỳ thú vị!'}
    ]
  },

  'G08T12': {
    pilotLayout: true,
    coreIdea: "Hai tam giác đồng dạng có các góc tương ứng bằng nhau và các cạnh tương ứng cùng tỉ lệ. Đặt các cạnh cùng vai trò vào một tỉ số.",
    imageWhy: "So hai tam giác có các cạnh 3, 4, 5 và 6, 8, 10. Chia lần lượt cạnh dài hơn cho cạnh tương ứng, cả ba thương đều bằng 2.",
    check: ["Khi phóng to một tam giác để mỗi cạnh dài gấp đôi, diện tích tam giác có gấp đôi không? Vì sao?", "Không. Cả đáy và chiều cao đều gấp 2 nên diện tích gấp 2 × 2 = 4 lần."],
    applications: {
      math: [
        'Công cụ chứng minh hình học SỐ MỘT trong đề thi vào lớp 10 (chứng minh tích đoạn thẳng AB·CD = EF·GH, hệ thức lượng trong tam giác vuông, đường tròn).',
        'Đặt nền móng cho Tỉ số lượng giác của góc nhọn (lớp 9): sin, cos, tan không phụ thuộc kích thước tam giác vuông chính là nhờ đồng dạng!',
        'Kỹ năng viết đúng thứ tự đỉnh tương ứng giúp rút ra hàng loạt tỉ số cạnh chuẩn xác không cần nhìn lại hình.'
      ],
      realWorld: [
        'Đo gián tiếp chiều cao tòa nhà, cột cờ, khoảng cách qua sông bằng gương phẳng, giác kế hoặc bóng nắng.',
        'Nguyên lý phóng to/thu nhỏ bản thiết kế kiến trúc, mô hình máy bay, màn chiếu phim từ máy chiếu lên phông bạt.',
        'Giải thích tại sao một chiếc bánh pizza đường kính gấp đôi (k = 2) lại có lượng bánh gấp TỚI 4 LẦN (k² = 4) chứ không phải gấp đôi!'
      ]
    },
    takeaways: [
      'Ba trường hợp đồng dạng tam giác thường: c.c.c (3 cặp cạnh tỉ lệ), c.g.c (2 cặp cạnh tỉ lệ và góc xen giữa bằng nhau), g.g (chỉ cần 2 cặp góc bằng nhau — hay dùng nhất!).',
      'Tam giác vuông đồng dạng chỉ cần 1 cặp góc nhọn bằng nhau, hoặc 2 cạnh góc vuông tỉ lệ, hoặc cạnh huyền và 1 cạnh góc vuông tỉ lệ.',
      'Nếu ΔABC ∽ ΔA′B′C′ theo tỉ số k = AB/A′B′ thì: tỉ số chu vi = k, tỉ số đường cao/trung tuyến/phân giác = k, nhưng TỈ SỐ DIỆN TÍCH = k².',
      'Mẹo chứng minh đẳng thức tích MA·MB = MC·MD: chuyển về tỉ lệ thức MA/MC = MD/MB rồi ghép 2 cặp tam giác chứa 4 đoạn thẳng đó để chứng minh đồng dạng (thường theo g.g).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Ở tiệm bánh, chiếc pizza cỡ nhỏ đường kính 20 cm và cỡ lớn đường kính 40 cm (đồng dạng tỉ lệ 2): lượng bánh cỡ lớn gấp mấy lần cỡ nhỏ?'},
      {place: 'home', q: 'Đặt một chiếc gương nhỏ nằm phẳng trên sàn nhà, lùi lại cho đến khi nhìn thấy đỉnh tủ hoặc đỉnh tường trong gương: dùng tam giác đồng dạng (góc tới = góc phản xạ) để tính chiều cao bức tường!'},
      {place: 'home', q: 'In một bức ảnh phóng to gấp 1,5 lần cả chiều dài lẫn chiều rộng: chu vi khung ảnh tăng mấy lần còn diện tích giấy ảnh tăng mấy lần?'},
      {place: 'home', q: 'Cầm một chiếc thước kẻ giơ thẳng tay trước mắt để “đo” chiều cao cái tủ ở xa: hai tam giác vuông tạo bởi mắt – thước và mắt – tủ có đồng dạng không?'},
      {place: 'road', q: 'Vào buổi sáng, em cắm một chiếc gậy cao 1 m vuông góc mặt đất thấy bóng dài 0,8 m; cùng lúc đó bóng cột đèn dài 4,8 m — cột đèn cao mấy mét?'},
      {place: 'road', q: 'Quan sát màn hình rạp chiếu phim: máy chiếu phát ra chùm sáng hình chóp đi qua tấm phim nhỏ tạo hình khổng lồ trên màn ảnh theo quy tắc đồng dạng tỉ lệ mấy trăm lần.'},
      {place: 'road', q: 'Thấy một bản đồ du lịch thu nhỏ theo tỉ lệ 1 : 10 000, nếu diện tích một hồ nước trên bản đồ là 2 cm² thì ngoài thực tế hồ rộng gấp bao nhiêu lần (nhớ bình phương 10 000²!)?'},
      {place: 'school', q: 'Khi thấy đề bài yêu cầu chứng minh AH² = BH · CH trong tam giác vuông, em thử tìm ngay hai tam giác vuông con đồng dạng (g.g) để suy ra hệ thức này.'},
      {place: 'school', q: 'Trước khi suy ra tỉ số cạnh từ ΔABE ∽ ΔACD, hãy rà lại từng cặp đỉnh A↔A, B↔C, E↔D để chắc chắn không viết lộn AB/AD thay vì AB/AC.'},
      {place: 'school', q: 'Đố bạn: hai tam giác vuông cân bất kỳ có luôn đồng dạng với nhau không? Hai tam giác đều bất kỳ thì sao?'}
    ]
  },

  'G08T13': {
    pilotLayout: true,
    coreIdea: "Để tính thể tích hình chóp, em cần diện tích đáy và chiều cao vuông góc với đáy. Thể tích bằng một phần ba tích hai số đó.",
    imageWhy: "Tìm đoạn từ đỉnh hạ vuông góc xuống mặt đáy. Đó là chiều cao khối chóp. Cạnh bên nối đỉnh với một đỉnh của đáy.",
    check: ["Một hình chóp có diện tích đáy 24 cm² và chiều cao 6 cm. Thể tích của hình chóp là bao nhiêu?", "Tính 24 × 6 : 3 = 48 cm³. Chia 3 vì đây là hình chóp."],
    applications: {
      math: [
        'Chuẩn bị trực tiếp cho Hình nón (V = 1/3 · πr²h) ở lớp 9 và chương Quan hệ vuông góc, Thể tích khối chóp ở Hình học không gian THPT.',
        'Kết hợp nhuần nhuyễn Định lí Pythagore trong không gian 3D để tính cạnh bên, trung đoạn và chiều cao.',
        'Dạng bài thực tế tính vật liệu mái chòi, kim tự tháp, hộp quà chóp thường xuất hiện trong đề thi học kỳ 2 và ôn vào 10.'
      ],
      realWorld: [
        'Kiến trúc Kim Tự Tháp Ai Cập và Kim Tự Tháp kính bảo tàng Louvre (Paris) đều là hình chóp tứ giác đều khổng lồ.',
        'Mái ngói hình chóp tứ giác của các chòi nghỉ công viên, tháp chuông, mái nhà vườn kiểu Nhật/Thái.',
        'Hộp quà hình chóp, bánh ít lá gai truyền thống Việt Nam (dạng hình chóp tứ giác đều cực quen thuộc!).'
      ]
    },
    takeaways: [
      'Diện tích xung quanh hình chóp đều: S_xq = p · d (với p là NỬA chu vi đáy, d là trung đoạn — chiều cao của tam giác mặt bên).',
      'Thể tích hình chóp đều: V = (1/3) · S_đáy · h (bằng đúng 1/3 thể tích hình lăng trụ đứng có cùng đáy và cùng chiều cao!).',
      'Phân biệt sống còn: trung đoạn d (nằm nghiêng trên mặt bên) ≠ chiều cao h (thẳng đứng từ đỉnh xuống tâm đáy) ≠ cạnh bên.',
      'Trong hình chóp tứ giác đều cạnh đáy a, tam giác vuông tạo bởi chiều cao h, trung đoạn d và nửa cạnh đáy a/2 luôn thỏa mãn d² = h² + (a/2)².'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát một chiếc bánh ít lá gai hoặc hộp quà hình chóp ở nhà: nó là hình chóp tam giác đều hay tứ giác đều và có bao nhiêu mặt bên?'},
      {place: 'home', q: 'Cắt một hình vuông cạnh 6 cm rồi vẽ 4 tam giác cân cạnh bên 5 cm gắn vào 4 cạnh hình vuông đó, gấp lên thành hình chóp tứ giác đều — tính diện tích giấy vừa dùng (S_tp).'},
      {place: 'home', q: 'Thử đổ đầy gạo vào một chiếc cốc hình chóp giấy rồi đổ sang hộp lăng trụ có cùng đáy và cùng chiều cao. Em sẽ thấy cần đúng 3 lần đổ để đầy hộp!'},
      {place: 'home', q: 'Khi cầm một vật hình chóp tứ giác đều trên tay, em chỉ đúng đâu là cạnh bên, đâu là trung đoạn mặt bên và đâu là chiều cao bên trong khối chóp.'},
      {place: 'road', q: 'Nhìn mái ngói hình chóp tứ giác của một chòi nghỉ trong công viên: để tính diện tích ngói cần lợp (không tính trần đáy), thợ cần đo chu vi đáy và trung đoạn hay chiều cao?'},
      {place: 'road', q: 'Biết Kim Tự Tháp Khufu (Ai Cập) có đáy vuông cạnh khoảng 230 m và chiều cao khoảng 138 m: em ước tính nhanh thể tích khối đá khổng lồ này bằng công thức V = 1/3 · S · h.'},
      {place: 'road', q: 'Quan sát một khối rubik tam giác (Pyraminx): cả 4 mặt của nó đều là tam giác đều bằng nhau — đó là hình chóp tam giác đều đặc biệt (tứ diện đều).'},
      {place: 'school', q: 'Trong bài toán hình chóp tứ giác đều cho cạnh đáy 6 cm và chiều cao 4 cm, hãy dùng Pythagore với nửa cạnh đáy (3 cm) để tìm trung đoạn d = 5 cm.'},
      {place: 'school', q: 'Khi tính S_xq = p · d, kiểm tra kỹ em đã lấy NỬA chu vi đáy p hay lỡ lấy cả chu vi đáy C khiến kết quả bị nhân đôi!'},
      {place: 'school', q: 'Nếu tính thể tích khối chóp mà quên nhân hệ số 1/3, đáp số sẽ sai gấp 3 lần — hãy ghi nhớ mẹo “hình có đỉnh nhọn luôn có 1/3”.'}
    ]
  },

  'G08T14': {
    pilotLayout: true,
    coreIdea: "Tần số là số lần quan sát được một kết quả. Chia tần số cho tổng số lượt để tìm tỉ lệ thực nghiệm.",
    imageWhy: "Cộng bốn nhóm 2, 4, 3, 5 được 14 lượt. Nhóm B có 4 lượt nên tỉ lệ của B là 4/14 = 2/7.",
    check: ["Trong 14 lượt quay, kim dừng ở B 4 lần. Lượt tiếp theo kim lại dừng ở B. Lúc này, số lượt vào B chiếm bao nhiêu phần tổng số lượt quay?", "Số lượt B tăng lên 5, tổng tăng lên 15. Tỉ lệ mới là 5/15 = 1/3."],
    applications: {
      math: [
        'Cầu nối trực tiếp sang Tần số, Tần số tương đối và Không gian mẫu Ω ở lớp 9 (câu hỏi cố định trong đề thi vào lớp 10).',
        'Giúp chọn biểu đồ tối ưu nhất cho từng loại câu hỏi dữ liệu: cột (so sánh lượng), cột kép (so sánh 2 nhóm), quạt tròn (tỉ lệ %), đoạn thẳng (xu hướng thời gian).',
        'Hai nhóm cùng tung một đồng xu 20 lần. Nhóm đầu được 9 lần ngửa, nhóm sau được 12 lần. Em so sánh hai tỉ lệ 9/20 và 12/20 trước khi gộp kết quả.'
      ],
      realWorld: [
        'Không thể tính xác suất một linh kiện điện tử bị lỗi bằng “đếm mặt đồng khả năng” — nhà máy kiểm tra 10 000 sản phẩm thấy 15 sản phẩm lỗi để ước lượng xác suất lỗi thực nghiệm 0,15%.',
        'Trong bóng đá, bóng rổ: tỉ lệ ném phạt thành công của một cầu thủ sau hàng trăm cú ném chính là xác suất thực nghiệm dự đoán cú ném tiếp theo.',
        'Trong y học và sinh học: ước lượng tỉ lệ nảy mầm của lô hạt giống hoặc tỷ lệ khỏi bệnh từ dữ liệu thử nghiệm lâm sàng.'
      ]
    },
    takeaways: [
      'Chọn đúng biểu đồ: Biểu đồ cột (so sánh từng loại), Cột kép (so sánh 2 đối tượng song song), Quạt tròn (tỉ trọng % trên tổng), Đoạn thẳng (biến động theo thời gian).',
      'Xác suất thực nghiệm của biến cố A sau n lần thử: P_tn(A) = k / n (với k là số lần A xuất hiện).',
      'Khi n còn nhỏ (ví dụ tung xu 6 lần ra 5 ngửa), xác suất thực nghiệm có thể lệch xa lí thuyết; nhưng khi n rất lớn, P_tn(A) tiến rất gần xác suất lí thuyết P(A).',
      'Mô hình đồng khả năng cần có LÝ DO công bằng rõ ràng (xu cân đối, thẻ giống hệt nhau, bốc ngẫu nhiên), không phải cứ thấy 2 kết quả là tự mặc định 50/50!'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tung một chiếc nắp chai nhựa 20 lần liên tiếp, ghi lại số lần ngửa và úp: tỉ lệ có gần 50/50 không và vì sao nắp chai không dùng được mô hình đồng khả năng như đồng xu?'},
      {place: 'home', q: 'Gieo một con xúc xắc 30 lần và tính xác suất thực nghiệm ra mặt 6 chấm, rồi so sánh với xác suất lí thuyết 1/6 ≈ 16,7%.'},
      {place: 'home', q: 'Xem bảng so sánh tiền điện năm nay và năm ngoái theo 12 tháng: loại biểu đồ nào giúp cả nhà dễ nhìn sự chênh lệch giữa hai năm nhất (cột kép hay quạt tròn)?'},
      {place: 'home', q: 'Thử tung đồng xu 10 lần. Nếu 4 lần đầu đều ra Sấp, xác suất lí thuyết lần thứ 5 ra Ngửa vẫn là bao nhiêu (nhớ đồng xu không có trí nhớ!)?'},
      {place: 'road', q: 'Một cửa hàng kiểm tra 200 quả cam nhập về thấy có 8 quả bị dập: ước lượng xác suất thực nghiệm chọn phải quả dập và dự đoán trong 1 000 quả có khoảng mấy quả dập?'},
      {place: 'road', q: 'Quan sát một ngã tư trong 5 phút thấy 60 xe máy và 15 ô tô đi qua: ước lượng xác suất thực nghiệm chiếc xe tiếp theo đi qua là ô tô.'},
      {place: 'road', q: 'Một bạn nói “Ngày mai có thể mưa hoặc không mưa, có 2 khả năng nên xác suất mưa luôn là 50%”. Em giải thích chỗ sai ngụy biện này bằng điều kiện đồng khả năng!'},
      {place: 'school', q: 'Trong giờ Thể dục, em ném bóng rổ 20 quả vào rổ được 11 quả: xác suất thực nghiệm ném trúng của em là bao nhiêu % và muốn con số đáng tin hơn thì cần làm gì?'},
      {place: 'school', q: 'Lớp em khảo sát kết quả học tập học kỳ 1 và học kỳ 2 của 4 tổ: nên chọn biểu đồ cột kép để so sánh sự tiến bộ của từng tổ như thế nào?'},
      {place: 'school', q: 'Thử gộp kết quả tung xúc xắc của cả tổ (ví dụ 6 bạn × 20 lần = 120 lần) để thấy xác suất thực nghiệm tiến sát 1/6 hơn hẳn so với một mình em tung 20 lần!'}
    ]
  },

  // =========================================================================
  // TOÁN LỚP 9 (G09T01 – G09T13)
  // =========================================================================

  'G09T01': {
    pilotLayout: true,
    coreIdea: "Mỗi phương trình bậc nhất hai ẩn biểu diễn một đường thẳng. Điểm chung của cả hai đường cho một nghiệm của hệ.",
    imageWhy: "Nhìn nơi hai đường thẳng cắt nhau. Dùng cùng một cặp tọa độ của điểm ấy để thay vào cả hai phương trình.",
    check: ["Nếu hai đường thẳng song song và khác nhau thì hệ có mấy nghiệm?", "Không có nghiệm vì hai đường không có điểm chung."],
    applications: {
      math: [
        'Trực tiếp chiếm 1,5–2,5 điểm trong đề thi tuyển sinh vào lớp 10 (câu giải hệ phương trình, hệ đặt ẩn phụ và bài toán thực tế lập hệ).',
        'Cơ sở của Đại số tuyến tính, ma trận và giải hệ nhiều ẩn ở bậc THPT và Đại học.',
        'Kỹ thuật đặt ẩn phụ (u = 1/x, v = 1/y hoặc u = √x) giúp giải gọn gàng các hệ phi tuyến phức tạp.'
      ],
      realWorld: [
        'Giải các bài toán phối trộn hai loại nguyên liệu, tính giá bán hai loại vé (người lớn và trẻ em) khi biết tổng số vé và tổng doanh thu.',
        'Cân bằng dòng điện trong mạch điện nhiều nhánh (Định luật Kirchhoff) hoặc cân bằng khối lượng hai chất trong phản ứng hóa học.',
        'Tìm điểm hòa vốn và cân bằng cung – cầu trong kinh tế học cơ bản.'
      ]
    },
    takeaways: [
      'Phương trình chứa ẩn ở mẫu bắt buộc có đủ 4 bước: (1) Tìm ĐKXĐ; (2) Quy đồng – khử mẫu (dùng dấu suy ra ⇒); (3) Giải phương trình nhận được; (4) Đối chiếu ĐKXĐ loại nghiệm ngoại lai.',
      'Phương pháp Thế phù hợp khi có một ẩn mang hệ số 1 hoặc −1; phương pháp Cộng đại số cực nhanh khi làm cho hệ số của x hoặc y bằng nhau (trừ) hoặc đối nhau (cộng).',
      'Nghiệm của hệ hai ẩn luôn viết dưới dạng cặp có thứ tự (x; y) = (x0; y0), và phải thỏa mãn ĐỒNG THỜI cả hai phương trình.',
      'Tự kiểm tra 5 giây bằng máy tính cầm tay (hoặc thay ngược cặp (x; y) vào cả hai phương trình gốc) để chắc chắn đạt trọn điểm.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mẹ mua 2 kg cam và 3 kg táo hết 230 000 đồng. Hôm sau, mẹ mua 1 kg cam và 2 kg táo hết 140 000 đồng. Giá mỗi loại quả không đổi. Hãy lập hệ phương trình để tìm giá một ki-lô-gam mỗi loại.'},
      {place: 'home', q: 'Có 12 con gồm gà và chó, đếm được 34 chân. Gọi số gà là x, số chó là y. Vì sao có x + y = 12 và 2x + 4y = 34? Em giải hệ để tìm số con mỗi loại.'},
      {place: 'home', q: 'Hóa đơn tiền điện và tiền nước tháng này tổng cộng 950 000 đồng, biết tiền điện nhiều hơn tiền nước 550 000 đồng: dùng phương pháp cộng đại số nhẩm ngay mỗi khoản.'},
      {place: 'home', q: 'Nếu hai anh em có tổng 45 quyển truyện và số truyện của anh gấp đôi em: hãy lập hệ hai ẩn giải thử bằng phương pháp Thế.'},
      {place: 'road', q: 'Đi xem phim cả gia đình mua 2 vé người lớn và 3 vé trẻ em hết 410 000 đồng; nhà bạn kế bên mua 3 vé người lớn và 2 vé trẻ em hết 440 000 đồng — tính giá từng loại vé.'},
      {place: 'road', q: 'Mua 1 ly trà sữa và 2 chiếc bánh hết 75 000 đồng; mua 2 ly trà sữa và 4 chiếc bánh hết 150 000 đồng: vì sao hệ này không đủ tìm ra giá riêng từng món (vô số nghiệm)?'},
      {place: 'road', q: 'Nếu một bảng ghi 2 ly + 1 bánh = 80 nghìn mà bảng khác lại ghi 4 ly + 2 bánh = 170 nghìn, hệ vô nghiệm báo hiệu điều gì về giá bán?'},
      {place: 'school', q: 'Khi giải phương trình chứa ẩn ở mẫu có (x − 2) dưới mẫu rồi ra nghiệm x = 2 và x = −3, bước nào cứu em khỏi mất điểm oan?'},
      {place: 'school', q: 'Gặp hệ có 1/(x − 1) và 1/(y + 2), nhớ đặt ĐKXĐ x ≠ 1, y ≠ −2 rồi đặt ẩn phụ u, v để biến hệ phức tạp về hệ bậc nhất cực êm.'},
      {place: 'school', q: 'Trong bài tập nhóm, khi dùng phương pháp trừ hai phương trình của hệ, em luôn đọc to dấu của từng hạng tử bị trừ để tránh sai dấu “trừ với trừ thành cộng”.'}
    ]
  },

  'G09T02': {
    pilotLayout: true,
    coreIdea: "Khi nhân hoặc chia hai vế của bất phương trình với một số âm, phải đổi chiều dấu so sánh.",
    imageWhy: "Từ −2x < 6, chia cả hai vế cho −2. Đổi dấu nhỏ hơn thành lớn hơn, được x > −3. Thử x = 0 thì 0 < 6 đúng.",
    check: ["Giá trị x = −3 có thỏa mãn bất phương trình −2x < 6 không? Em thay vào để kiểm tra.", "Thay vào được 6 < 6, sai. Dấu bất đẳng thức ở đây không cho phép bằng."],
    applications: {
      math: [
        'Trực tiếp dùng để tìm Điều kiện xác định của căn thức (A ≥ 0), xét điều kiện tham số m có nghiệm (Δ ≥ 0) và bài toán thực tế tối ưu trong đề thi vào lớp 10.',
        'Bước đệm sang bất phương trình bậc hai, hệ bất phương trình bậc nhất hai ẩn (quy hoạch tuyến tính) ở Toán 10.',
        'Sau khi giải −2x < 6 được x > −3, em thử x = −3 ở ngay ranh giới và x = 0 ở bên trong. Chỉ giá trị thứ hai thỏa mãn.'
      ],
      realWorld: [
        'Lập ngân sách mua sắm: chọn số lượng hàng tối đa sao cho tổng chi phí không vượt quá số tiền mang theo (≤ 500 000 đồng).',
        'Tính số câu cần trả lời đúng tối thiểu để đạt mục tiêu điểm số hoặc vượt qua mức chuẩn đầu vào.',
        'Quy định an toàn giao thông và kỹ thuật: tải trọng thang máy ≤ 750 kg, tốc độ xe ≤ 60 km/h, chiều cao trẻ em miễn vé < 1,2 m.'
      ]
    },
    takeaways: [
      'Cộng hoặc trừ cùng một số vào hai vế luôn GIỮ NGUYÊN chiều bất đẳng thức.',
      'Nhân hoặc chia hai vế cho số DƯƠNG giữ nguyên chiều; nhân hoặc chia cho số ÂM phải ĐỔI CHIỀU ngay lập tức (< thành >, ≤ thành ≥).',
      'Biểu diễn trên trục số: dấu < hoặc > dùng ngoặc tròn “( )” (bỏ điểm biên); dấu ≤ hoặc ≥ dùng ngoặc vuông “[ ]” (lấy điểm biên), gạch bỏ phần không thuộc tập nghiệm.',
      'Mẹo tự kiểm tra siêu chắc: thay thử 1 số nằm trong tập nghiệm tìm được (ví dụ x = 0 nếu 0 thuộc miền nghiệm) vào bất phương trình ban đầu xem có đúng không.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em có 300 000 đồng đi mua quà sinh nhật: đã mua bánh hết 120 000 đồng, số còn lại mua x gói kẹo giá 25 000 đồng/gói — lập bất phương trình tìm số gói kẹo nhiều nhất mua được.'},
      {place: 'home', q: 'Mỗi ngày em đặt mục tiêu tự học ít nhất 90 phút; đã học Toán 35 phút thì thời gian học các môn còn lại t phải thỏa bất phương trình nào?'},
      {place: 'home', q: 'Quan sát bảng hướng dẫn thang máy ghi “Tải trọng tối đa 600 kg”. Nếu đã có 5 người tổng cân nặng 320 kg và cần chở thêm các thùng hàng 35 kg, chở được tối đa mấy thùng?'},
      {place: 'home', q: 'Kiểm chứng quy tắc đổi chiều bằng nhiệt độ: 5°C > 2°C nhưng ở xứ lạnh −5°C và −2°C thì nhiệt độ nào lạnh hơn (nhỏ hơn)?'},
      {place: 'road', q: 'Nhìn biển báo tốc độ tối đa 50 km/h và biển hạn chế chiều cao gầm cầu 3,2 m. Em viết lại hai quy định đó dưới dạng bất đẳng thức với v và h.'},
      {place: 'road', q: 'Một hãng giao đồ ăn miễn phí ship cho đơn từ 150 000 đồng trở lên. Em đã chọn món 95 000 đồng, cần chọn thêm bao nhiêu để đạt điều kiện miễn phí?'},
      {place: 'road', q: 'Cước gửi xe 10 000 đồng cho giờ đầu và 5 000 đồng mỗi giờ tiếp theo: với 35 000 đồng trong túi, em gửi xe được tối đa mấy giờ?'},
      {place: 'school', q: 'Bài thi 50 câu, mỗi câu đúng +2 điểm, sai −0,5 điểm: lập bất phương trình tìm số câu đúng ít nhất để đạt từ 80 điểm trở lên (giả sử làm hết 50 câu).'},
      {place: 'school', q: 'Khi giải −3x + 6 ≥ 0 ⇒ −3x ≥ −6 ⇒ x ≤ 2, em thử thay nhanh x = 0 vào đề gốc thấy 6 ≥ 0 (đúng!) để xác nhận mình đã đổi chiều chuẩn xác.'},
      {place: 'school', q: 'Trong bài tìm điều kiện xác định của √(4 − 2x), đừng quên bước chia cho −2 làm đổi chiều 4 − 2x ≥ 0 thành x ≤ 2!' }
    ]
  },

  'G09T03': {
    pilotLayout: true,
    coreIdea: "Căn bậc hai số học luôn không âm. Vì thế căn bậc hai số học của x² bằng giá trị tuyệt đối của x.",
    imageWhy: "Trên trục số, −3 và 3 cùng cách 0 ba đơn vị. Bình phương −3 được 9. Lấy √9 ta được 3.",
    check: ["Khi x = −4 thì √(x²) bằng bao nhiêu?", "Bình phương −4 được 16, rồi lấy √16 được 4. Giá trị bằng 4 dù x âm."],
    applications: {
      math: [
        'Chiếm vị trí số 1 trong đề thi tuyển sinh vào lớp 10 (thường là Câu 1 rút gọn biểu thức chứa căn và các câu hỏi phụ tìm x, so sánh, tìm GTLN/GTNN — 2,0 đến 2,5 điểm).',
        'Kết hợp chặt chẽ với Hằng đẳng thức (G08T02) và Phân thức đại số (G08T04) để xử lý biểu thức chứa √x.',
        'Với x = −5, ta có √(x²) = √25 = 5. Vì vậy khi viết gọn √(x²), em dùng |x| để kết quả luôn không âm.'
      ],
      realWorld: [
        'Công thức Vật lí tính thời gian vật rơi tự do t = √(2h/g), chu kỳ con lắc đơn hay vận tốc thoát khỏi lực hấp dẫn đều là biểu thức chứa căn thức.',
        'Kỹ sư giao thông dùng công thức v = √(254 · f · d) (với d là chiều dài vết phanh) để ước tính tốc độ xe trước khi phanh.',
        'Trong thiết kế âm thanh và điện tử, tính giá trị hiệu dụng và trở kháng mạch xoay chiều đều cần rút gọn căn thức.'
      ]
    },
    takeaways: [
      'Điều kiện xác định: √A xác định khi A ≥ 0; 1/√A xác định khi A > 0.',
      'Hằng đẳng thức vàng: √(A²) = |A| (bằng A nếu A ≥ 0, bằng −A nếu A < 0) — cực kỳ cẩn thận khi rút gọn √((2 − √5)²) = √5 − 2 chứ KHÔNG phải 2 − √5!',
      'Đưa thừa số ra ngoài dấu căn: √(A²·B) = |A|√B (với B ≥ 0); khai phương tích/thương chỉ đúng khi các thừa số không âm.',
      'Trục căn thức ở mẫu: nhân cả tử và mẫu với √B (nếu mẫu là √B) hoặc với biểu thức liên hợp (√A ∓ √B) để dùng hiệu hai bình phương a − b.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Thả một viên bi từ ban công cao h = 5 m (lấy g = 10 m/s²): dùng công thức t = √(2h/g) tính xem sau đúng mấy giây viên bi chạm đất.'},
      {place: 'home', q: 'Tính nhẩm so sánh √(4 + 9) với √4 + √9: phép thử 5 giây này giúp em nhớ suốt đời rằng KHÔNG ĐƯỢC tách căn của một tổng!'},
      {place: 'home', q: 'Cần cắt hai miếng giấy hình vuông diện tích 18 cm² và 8 cm² xếp sát cạnh nhau: tổng hai cạnh là √18 + √8 = 3√2 + 2√2 = 5√2 cm — gọn đẹp hơn bấm số lẻ nhiều!'},
      {place: 'home', q: 'Trong bếp, chiếc nồi có đáy tròn diện tích S = 314 cm²: bán kính r = √(S/π) ≈ √100 = 10 cm — rút gọn căn giúp tính nhanh không cần máy tính.'},
      {place: 'road', q: 'Trên đường, cảnh sát giao thông đo vết phanh xe dài d = 16 m trên mặt đường có hệ số ma sát f: vận tốc tỉ lệ thuận với √d, nên nếu tốc độ tăng gấp đôi thì vết phanh dài gấp mấy lần?'},
      {place: 'road', q: 'Nhìn tầm nhìn chân trời từ một ngọn hải đăng cao h (m) xấp xỉ d ≈ 3,57·√h (km). Nếu đứng cao gấp 4 lần thì tầm nhìn xa thêm mấy lần?'},
      {place: 'road', q: 'So sánh nhanh 2√3 và 3√2 mà không cần máy tính: đưa thừa số vào trong dấu căn thành √12 và √18 để biết ngay số nào lớn hơn.'},
      {place: 'school', q: 'Thử rút gọn √(7 − 4√3) bằng cách tách thành √((2 − √3)²): kiểm tra 2 > √3 trước khi bỏ dấu trị tuyệt đối ra 2 − √3!'},
      {place: 'school', q: 'Khi làm câu rút gọn biểu thức thi vào 10 có mẫu (x − 4) và (√x − 2), hãy nhận ra ngay x − 4 = (√x − 2)(√x + 2) để tìm mẫu thức chung.'},
      {place: 'school', q: 'Sau khi rút gọn xong một biểu thức chứa √x dài dằng dặc, luôn bấm máy thử tại x = 9 vào cả đề gốc và kết quả rút gọn — nếu khớp nhau là yên tâm tuyệt đối!'}
    ]
  },

  'G09T04': {
    pilotLayout: true,
    coreIdea: "Lấy căn bậc ba là tìm số mà khi lập phương lên, ta được số đã cho. Số âm cũng có căn bậc ba.",
    imageWhy: "Thử −3. Hai thừa số −3 đầu nhân nhau được 9, nhân thêm −3 được −27. Vậy ∛(−27) = −3.",
    check: ["Vì sao căn bậc ba của −8 không phải 2?", "Vì 2³ = 8, còn (−2)³ = −8. Số cần tìm là −2."],
    applications: {
      math: [
        'Mở rộng tư duy từ căn bậc chẵn sang căn bậc lẻ, chuẩn bị trực tiếp cho Căn bậc n và Hàm số lũy thừa ở Toán 11.',
        'Giải các phương trình chứa căn bậc ba và bài toán rút gọn biểu thức bằng hằng đẳng thức (a ± b)³ trong đề thi HSG và Chuyên 10.',
        'So sánh trực tiếp hai biểu thức căn bậc ba trên toàn trục số thực kể cả miền âm.'
      ],
      realWorld: [
        'Tính kích thước cạnh của bể chứa nước, thùng hàng hoặc khối rubik hình lập phương khi biết trước thể tích (ví dụ bể chứa 1 000 lít = 1 m³ có cạnh đúng 1 m).',
        'Trong thiên văn học, Định luật Kepler thứ 3 liên hệ bán kính quỹ đạo hành tinh với căn bậc ba của bình phương chu kỳ quay.',
        'Thiết kế hộp đóng gói hoặc mô hình thu nhỏ theo tỉ lệ thể tích: muốn thể tích tăng gấp 8 lần thì mỗi cạnh chỉ cần tăng ∛8 = 2 lần!'
      ]
    },
    takeaways: [
      'Mọi số thực a đều có duy nhất một căn bậc ba ∛a (KHÔNG cần điều kiện a ≥ 0 như căn bậc hai); ∛a cùng dấu với a.',
      'Đẳng thức đặc trưng: (∛a)³ = ∛(a³) = a với mọi a ∈ ℝ (không cần dấu giá trị tuyệt đối!).',
      'Tính chất thứ tự và phép toán: a < b ⇔ ∛a < ∛b; ∛(a·b) = ∛a · ∛b và ∛(a/b) = ∛a / ∛b (b ≠ 0) đúng cho CẢ SỐ ÂM.',
      'Nên nhớ sẵn các số lập phương quen thuộc: 1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 10³=1000 để nhẩm cực nhanh.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Gia đình muốn mua một chiếc bể nước hình lập phương chứa đúng 125 lít (= 125 dm³): nhẩm căn bậc ba ∛125 để biết cạnh bể dài bao nhiêu dm.'},
      {place: 'home', q: 'Một khối rubik 3×3×3 gồm 27 khối nhỏ. Nếu có một bộ đồ chơi gồm 64 khối lập phương nhỏ xếp thành một khối lập phương lớn thì mỗi cạnh có mấy khối?'},
      {place: 'home', q: 'Một viên đá lạnh hình lập phương cạnh 2 cm có thể tích 8 cm³. Nếu tăng thể tích lên gấp đôi (16 cm³) thì cạnh viên đá mới là ∛16 ≈ 2,52 cm chứ không phải 4 cm!'},
      {place: 'home', q: 'Kiểm chứng phép tính với số âm: (−3)³ = −27 nên ∛(−27) bằng mấy — và tại sao bấm √(−27) trên máy tính lại báo lỗi?'},
      {place: 'road', q: 'Nhìn một chiếc thùng xốp hình lập phương ngoài chợ ghi dung tích 216 lít: nhẩm nhanh ∛216 để biết kích thước mỗi cạnh thùng là bao nhiêu cm.'},
      {place: 'road', q: 'Ở cửa hàng bán chậu cây hình lập phương, chậu cỡ nhỏ cạnh 20 cm, chậu cỡ lớn cần chứa đất gấp 8 lần chậu nhỏ: cạnh chậu lớn phải là bao nhiêu cm?'},
      {place: 'road', q: 'So sánh nhanh −2 và ∛(−10) khi gặp bài tập: đưa −2 vào căn bậc ba thành ∛(−8) rồi so sánh −8 > −10 để kết luận ngay không bị lộn dấu âm.'},
      {place: 'school', q: 'Trong bài kiểm tra, khi thấy phương trình ∛(2x − 1) = −3, em lập phương thẳng hai vế ra 2x − 1 = −27 mà không cần lo lắng điều kiện xác định.'},
      {place: 'school', q: 'Đố bạn rút gọn biểu thức ∛(8x³) − √(4x²) với x < 0: vế đầu ra 2x nhưng vế sau ra −2x, kết quả là 4x chứ không phải 0!'},
      {place: 'school', q: 'Thử tính nhanh ∛54 − ∛16 bằng cách tách 54 = 27·2 và 16 = 8·2 để đưa thừa số ra ngoài dấu căn thành 3∛2 − 2∛2 = ∛2.'}
    ]
  },

  'G09T05': {
    pilotLayout: true,
    coreIdea: "Đồ thị y = ax² với a khác 0 là một parabol có đỉnh tại gốc tọa độ và đối xứng qua trục tung.",
    imageWhy: "Khi a dương, hai nhánh hướng lên. Thay x bằng số đối của nó không làm thay đổi x² nên hai điểm có cùng độ cao.",
    check: ["Với y = 2x², hai giá trị x = 2 và x = −2 cho y nào?", "Cả hai có bình phương bằng 4 nên đều cho y = 8."],
    applications: {
      math: [
        'Gần như chắc chắn chiếm 1,0–1,5 điểm trong đề thi tuyển sinh vào lớp 10 (vẽ đồ thị y = ax² và tìm tham số m để đường thẳng cắt Parabol tại 2 điểm thỏa điều kiện Viète).',
        'Cơ sở trực tiếp cho Hàm số bậc hai tổng quát y = ax² + bx + c ở Toán 10 và khảo sát đồ thị hàm số ở Toán 12.',
        'Giúp kiểm tra trực quan số nghiệm của phương trình ax² = mx + n qua số giao điểm của hai đồ thị.'
      ],
      realWorld: [
        'Quỹ đạo của quả bóng rổ khi ném vào rổ, tia nước phun ở đài phun nước và quỹ đạo vật ném xiên trong trọng trường đều là đường Parabol.',
        'Chảo ăng-ten vệ tinh, chóa đèn pha ô tô và kính thiên văn phản xạ dùng mặt Parabol để hội tụ sóng và ánh sáng vào đúng tiêu điểm.',
        'Vòm cầu sắt, cầu đá và dây cáp cầu treo chịu lực thường có dáng cong Parabol (như cổng Parabol nổi tiếng của Đại học Bách khoa Hà Nội).'
      ]
    },
    takeaways: [
      'Tính biến thiên: nếu a > 0 thì hàm nghịch biến khi x < 0, đồng biến khi x > 0 (y ≥ 0, GTNN bằng 0 tại x = 0); nếu a < 0 thì ngược lại (y ≤ 0, GTLN bằng 0 tại x = 0).',
      'Quy trình vẽ Parabol chuẩn: lập bảng 5 điểm đối xứng qua x = 0 (chọn x sao cho y là số nguyên hoặc số gọn nếu a là phân số), nối bằng đường cong MƯỢT (không vẽ nhọn chữ V ở gốc O!).',
      'Phương trình hoành độ giao điểm của (P): y = ax² và (d): y = mx + n là ax² − mx − n = 0; số giao điểm bằng đúng số nghiệm của phương trình này.',
      'Lỗi hay gặp: quên kiểm tra tỉ lệ độ dài hai trục Ox, Oy hoặc nối các điểm bằng thước thẳng tạo thành đường gấp khúc thay vì đường cong Parabol.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở vòi nước chảy xiên trong bồn rửa hoặc tưới cây ngoài sân: quan sát đường cong tia nước tạo thành — đó là Parabol có hệ số a dương hay âm?'},
      {place: 'home', q: 'Cầm chiếc đèn pin soi sát vào phần chóa gương sáng bên trong: hình dáng cong Parabol của chóa đèn giúp chùm sáng chiếu thẳng và xa như thế nào?'},
      {place: 'home', q: 'Diện tích hình vuông y = x² và diện tích hình tròn y = πx² đều có dạng hàm số y = ax²: khi cạnh hoặc bán kính tăng gấp 3 lần thì diện tích tăng mấy lần?'},
      {place: 'home', q: 'Dùng một sợi dây mảnh cầm hai đầu rủ xuống tự nhiên rồi xoay ngược bức ảnh lại: nhìn tính đối xứng hai bên qua trục giữa Oy.'},
      {place: 'road', q: 'Khi đi qua một cây cầu vòm hoặc cổng chào hình Parabol (có dạng y = −ax²), em ước lượng xem nếu biết chiều rộng chân vòm và độ cao đỉnh thì tìm được hệ số a không!'},
      {place: 'road', q: 'Nhìn các chảo thu sóng truyền hình vệ tinh gắn trên mái nhà: đầu thu tín hiệu nằm chính giữa trục đối xứng để đón toàn bộ sóng phản xạ từ mặt Parabol.'},
      {place: 'road', q: 'Trong Vật lí, quãng đường rơi tự do s = 4,9·t² (m) có dạng y = ax²: sau 1 giây vật rơi 4,9 m, nhưng sau 2 giây đã rơi bao nhiêu mét?'},
      {place: 'school', q: 'Trong giờ Thể dục, khi ném bóng rổ hay đá cầu bổng lên cao: ở đỉnh cao nhất quả bóng đang ở vị trí nào của Parabol?'},
      {place: 'school', q: 'Với đồ thị y = x²/2, em thử chọn x lần lượt là −4, −2, 0, 2, 4. Vì sao các giá trị y đều là số nguyên? Những cặp điểm nào đối xứng qua trục tung?'},
      {place: 'school', q: 'Kiểm tra nhanh điểm M(−2; 8) có thuộc đồ thị y = 2x² không: thay x = −2 vào nhớ bọc ngoặc 2·(−2)² = 8 chứ không viết thành −8!' }
    ]
  },

  'G09T06': {
    pilotLayout: true,
    coreIdea: "Với phương trình bậc hai ax² + bx + c = 0 có hai nghiệm thực tính cả nghiệm kép, tổng hai nghiệm bằng −b/a và tích bằng c/a.",
    imageWhy: "Trong x² − 5x + 6 = 0, tìm hai số có tổng 5 và tích 6. Đó là 2 và 3. Hai thừa số x − 2 và x − 3 cho ta hai nghiệm.",
    check: ["Vì sao −2 và −3 không phải là hai nghiệm của x² − 5x + 6 = 0 dù tích của chúng bằng 6?", "Tích vẫn là 6 nhưng tổng là −5, sai dấu. Phải thỏa cả hai điều kiện."],
    applications: {
      math: [
        'Chiếm phần điểm cực lớn (1,5–2,5 điểm) trong mọi đề thi vào lớp 10: giải phương trình, bài toán tham số m với Viète và tương giao Parabol – đường thẳng.',
        'Mở đường trực tiếp cho Tam thức bậc hai, dấu tam thức, bất phương trình bậc hai và phương trình quy về bậc hai ở THPT.',
        'Với ax² + bx + c = 0, thay x = 1 thì vế trái bằng a + b + c. Thay x = −1 thì vế trái bằng a − b + c. Nếu tổng tương ứng bằng 0, em đã tìm được một nghiệm.'
      ],
      realWorld: [
        'Tính thời điểm vật được ném lên chạm đất hoặc đạt độ cao cho trước dựa trên phương trình chuyển động bậc hai.',
        'Tìm chiều dài và chiều rộng khu đất hình chữ nhật khi biết trước chu vi (tổng S) và diện tích (tích P).',
        'Tìm mức giá bán sản phẩm để đạt đúng mức lợi nhuận mục tiêu trong bài toán kinh doanh cơ bản.'
      ]
    },
    takeaways: [
      'Công thức nghiệm: Δ = b² − 4ac; nếu Δ > 0 có 2 nghiệm phân biệt x = (−b ± √Δ)/(2a); Δ = 0 có nghiệm kép x = −b/(2a); Δ < 0 vô nghiệm (dùng Δ′ = b′² − ac khi b chẵn sẽ gọn hơn 4 lần!).',
      'Thử x = 1 và x = −1 vào ax² + bx + c = 0 (a ≠ 0). Nếu a + b + c = 0 thì 1 là một nghiệm. Nếu a − b + c = 0 thì −1 là một nghiệm. Vì tích hai nghiệm bằng c/a nên nghiệm còn lại lần lượt là c/a và −c/a.',
      'Định lí Viète: CHỈ ÁP DỤNG khi phương trình có nghiệm (Δ ≥ 0), khi đó x1 + x2 = −b/a và x1·x2 = c/a.',
      'Các biến đổi Viète ruột: x1² + x2² = S² − 2P; (x1 − x2)² = S² − 4P; 1/x1 + 1/x2 = S/P; hai số có tổng S, tích P là nghiệm của X² − SX + P = 0 (điều kiện S² − 4P ≥ 0).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mảnh sân chữ nhật nhà em có nửa chu vi là 14 m và diện tích 48 m²: dùng bài toán tìm hai số biết tổng S = 14, tích P = 48 (X² − 14X + 48 = 0) để nhẩm ra ngay 6 m và 8 m!'},
      {place: 'home', q: 'Em muốn làm một tấm bảng ảnh hình chữ nhật diện tích 600 cm² sao cho chiều dài hơn chiều rộng 10 cm: lập phương trình bậc hai x(x + 10) = 600 và giải thử.'},
      {place: 'home', q: 'Thử đố anh/chị tìm hai số có tổng bằng 10 và tích bằng 30: kiểm tra S² − 4P = 100 − 120 < 0 để chứng minh ngay không tồn tại hai số thực nào như vậy!'},
      {place: 'home', q: 'Thay x = 1 vào 2025x² − 2026x + 1, em được 2025 − 2026 + 1 = 0. Biết tích hai nghiệm là 1/2025, em tìm nghiệm còn lại thế nào?'},
      {place: 'road', q: 'Một khu vườn rộng 15 m, dài 20 m được chừa lối đi rộng x (m) bao quanh bên trong sao cho phần trồng hoa còn lại 234 m²: lập phương trình bậc hai tìm bề rộng lối đi x.'},
      {place: 'road', q: 'Khi một quả pháo hoa bắn thẳng đứng lên với độ cao h(t) = 30t − 5t² (m), giải phương trình bậc hai h(t) = 40 để biết tại hai thời điểm nào pháo ở độ cao 40 m (lúc bay lên và lúc rơi xuống).'},
      {place: 'road', q: 'Nhìn tỉ lệ vàng φ nổi tiếng trong kiến trúc và nghệ thuật (xấp xỉ 1,618): nó chính là nghiệm dương của phương trình bậc hai cực đẹp x² − x − 1 = 0!'},
      {place: 'school', q: 'Làm bài tham số m với Viète thi vào 10, luôn tự nhắc 2 điều kiện hay bị quên nhất: hệ số a ≠ 0 (nếu a chứa m) và điều kiện Δ ≥ 0 (hoặc Δ > 0 khi đề yêu cầu 2 nghiệm phân biệt)!'},
      {place: 'school', q: 'Gặp phương trình có b chẵn như x² − 6x + 5 = 0, luyện dùng công thức thu gọn Δ′ = (−3)² − 1·5 = 4 để giảm hẳn nguy cơ nhân nhầm số to.'},
      {place: 'school', q: 'Thử biến đổi biểu thức x1² + x2² = 13 về theo S và P mà không cần giải tìm từng nghiệm — nhớ kiểm tra dấu trừ trước b/a trong S = −b/a!' }
    ]
  },

  'G09T07': {
    pilotLayout: true,
    coreIdea: "Khi đề cho hai tổng khác nhau, đặt hai ẩn và viết riêng từng quan hệ. Đừng quên điều kiện thực tế của mỗi ẩn.",
    imageWhy: "Có 10 xe gồm xe đạp và ô tô, tổng 28 bánh. Gọi x là số xe đạp, y là số ô tô. Mỗi xe đạp có 2 bánh, mỗi ô tô có 4 bánh.",
    check: ["Có 10 xe gồm xe đạp 2 bánh và ô tô 4 bánh, tổng cộng 28 bánh. Nếu tạm coi cả 10 xe đều là xe đạp, số bánh tính được thiếu bao nhiêu so với thực tế?", "Thiếu 28 − 20 = 8 bánh. Thay một xe đạp bằng ô tô tăng 2 bánh nên có 4 ô tô và 6 xe đạp."],
    applications: {
      math: [
        'Câu hỏi “chắc chắn có” (1,5–2,0 điểm) trong đề thi tuyển sinh vào lớp 10 của hầu hết các tỉnh thành (Hà Nội, TP.HCM, Đà Nẵng...).',
        'Có 10 xe đạp và ô tô với tổng cộng 28 bánh. Nếu có x ô tô thì có 10 − x xe đạp. Em dùng một ẩn để viết 4x + 2(10 − x) = 28.',
        'Củng cố kỹ năng đổi đơn vị thời gian, giải phương trình chứa ẩn ở mẫu và đối chiếu điều kiện thực tế.'
      ],
      realWorld: [
        'Tính thời gian chạy tàu thuyền trên sông có nước chảy xuôi/ngược dòng hoặc máy bay bay xuôi/ngược chiều gió.',
        'Lập kế hoạch tiến độ dự án khi hai nhóm cùng phối hợp làm việc rồi một nhóm tách ra làm việc khác.',
        'Tính lãi kép ngân hàng 2 kỳ hạn, tính tiền thuế VAT, giá sau hai đợt khuyến mãi liên tiếp trong mua sắm và quản lí tài chính cá nhân.'
      ]
    },
    takeaways: [
      'Chuyển động có dòng nước: v_xuôi = v_thực + v_nước; v_ngược = v_thực − v_nước (điều kiện bắt buộc: v_thực > v_nước > 0).',
      'Bài làm chung – làm riêng: coi toàn bộ công việc là 1 đơn vị; nếu làm riêng hết x ngày thì mỗi ngày làm được 1/x công việc (x > thời gian làm chung!).',
      'Bài lãi suất và phần trăm liên tiếp: số tiền ban đầu A tăng p% sau 2 chu kỳ (lãi kép) thành A · (1 + p/100)²; giảm 2 lần liên tiếp lần lượt a% và b% thành A · (1 − a/100)(1 − b/100).',
      'Bước chốt hạ không thể thiếu: đối chiếu điều kiện (nguyên dương với số người/xe, dương và lớn hơn vận tốc dòng nước, hợp lý với thực tế) và ghi đầy đủ đơn vị trong câu kết luận.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mẹ gửi tiết kiệm 100 triệu đồng kỳ hạn 1 năm, sau 2 năm (lãi nhập gốc) nhận về 112,36 triệu đồng: lập phương trình 100(1 + x)² = 112,36 tìm lãi suất mỗi năm!'},
      {place: 'home', q: 'Hai anh em cùng dọn nhà mất 2 giờ thì xong; nếu anh làm một mình thì nhanh hơn em 3 giờ: đặt thời gian anh làm riêng là x (x > 2) và lập phương trình 1/x + 1/(x + 3) = 1/2.'},
      {place: 'home', q: 'Mở 2 vòi nước cùng chảy vào bể cạn thì sau 4 giờ đầy. Nếu vòi 1 chảy 2 giờ rồi khóa lại, vòi 2 chảy tiếp 3 giờ thì được 7/12 bể — lập hệ phương trình tìm thời gian mỗi vòi.'},
      {place: 'home', q: 'Một chiếc quạt máy đang niêm yết 800 000 đồng, cửa hàng giảm 10% dịp lễ rồi giảm thêm 5% cho khách thành viên: giá cuối là 800 000 × 0,9 × 0,95 hay giảm thẳng 15%?'},
      {place: 'road', q: 'Một ca nô có vận tốc thực 25 km/h chạy trên khúc sông nước chảy 5 km/h: vận tốc lúc xuôi dòng nhanh hơn lúc ngược dòng bao nhiêu km/h (nhớ là 2 lần v_nước!)?'},
      {place: 'road', q: 'Một đoàn xe dự định chở 120 tấn hàng; lúc khởi hành có 2 xe bị điều đi nơi khác nên mỗi xe còn lại phải chở thêm 2 tấn — lập phương trình tìm số xe ban đầu.'},
      {place: 'road', q: 'Khi đi du lịch bằng thuyền trên sông Hương hay sông Sài Gòn, cảm nhận sự khác biệt thời gian lượt đi xuôi dòng và lượt về ngược dòng cùng quãng đường.'},
      {place: 'school', q: 'Lớp em có kế hoạch trồng 120 cây xanh, nhưng đến hôm thực hiện có thêm 4 bạn tình nguyện tham gia nên mỗi bạn giảm đi 1 cây so với dự kiến: tìm số bạn ban đầu.'},
      {place: 'school', q: 'Trong bài toán làm chung, nếu em giải ra thời gian làm riêng nhỏ hơn thời gian làm chung thì phải dừng lại kiểm tra ngay vì vô lý (hai người cùng làm không thể chậm hơn một người!).'},
      {place: 'school', q: 'Lập thói quen viết câu điều kiện cực chặt ngay dòng đầu: ví dụ “Gọi x (km/h) là vận tốc ca nô khi nước lặng (x > 3)” để lúc ra hai nghiệm x = 27 và x = −2 loại ngay nghiệm âm.'}
    ]
  },

  'G09T08': {
    pilotLayout: true,
    coreIdea: "Chọn một góc nhọn trong tam giác vuông. Cạnh đối nằm bên kia góc, cạnh kề là cạnh góc vuông chạm góc đó. Cạnh huyền đối diện góc vuông.",
    imageWhy: "Với góc α, lấy độ dài cạnh đối chia cạnh huyền được sin α. Thay cạnh đối bằng cạnh kề được cos α.",
    check: ["Trong tam giác vuông, em đổi góc đang xét từ góc nhọn này sang góc nhọn kia. Trong ba tên cạnh đối, cạnh kề và cạnh huyền, tên nào vẫn chỉ cùng một cạnh?", "Cạnh huyền vẫn đối diện góc vuông. Hai cạnh góc vuông đổi vai trò đối và kề."],
    applications: {
      math: [
        'Dạng bài thực tế đo chiều cao tháp, bề rộng sông, góc nâng máy bay, độ dốc cầu thang xuất hiện gần như 100% trong đề thi vào lớp 10.',
        'Mở đường trực tiếp cho Hàm số lượng giác, Định lí Sin – Cosin và Phương trình lượng giác trọng tâm ở bậc THPT.',
        'Kết hợp với đường tròn để tính độ dài dây cung, khoảng cách tâm và chứng minh hệ thức hình học.'
      ],
      realWorld: [
        'Kỹ sư trắc địa dùng máy kinh vĩ đo góc nâng tới đỉnh núi, đỉnh tòa nhà cao tầng rồi dùng tan α để tính chiều cao mà không cần leo lên đo.',
        'Hàng không và hàng hải tính độ cao hạ cánh của máy bay, khoảng cách tàu đến ngọn hải đăng dựa trên góc nghiêng và góc hạ.',
        'Thiết kế độ dốc cầu thang, đường dốc cho xe lăn và góc nghiêng tối ưu cho tấm pin năng lượng mặt trời đón nắng.'
      ]
    },
    takeaways: [
      'Câu thần chú bất hủ: “Sin đi học (Đối/Huyền) – Cos không hư (Kề/Huyền) – Tan đoàn kết (Đối/Kề) – Cot kết đoàn (Kề/Đối)”.',
      'Hai góc phụ nhau (α + β = 90°): sin α = cos β, tan α = cot β; hệ thức vàng: sin²α + cos²α = 1; tan α = sin α / cos α; tan α · cot α = 1.',
      'Bảng góc đặc biệt 30° – 45° – 60°: sin lần lượt là 1/2, √2/2, √3/2 (cos đi ngược lại); tan lần lượt là √3/3, 1, √3.',
      'Bẫy máy tính cầm tay: luôn kiểm tra màn hình đang ở chế độ chữ “D” (Degree – độ), tránh để nhầm “R” (Radian) khiến toàn bộ kết quả bấm sin, cos, tan sai lệch!'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đặt một chiếc thang dài 3 m tựa vào tường tạo với mặt sàn góc an toàn khoảng 70°: dùng cos 70° và sin 70° tính xem chân thang nên cách tường mấy mét và với tới độ cao nào.'},
      {place: 'home', q: 'Đo chiều cao và chiều dài bậc cầu thang lên gác nhà em rồi tính tan α = cao / rộng để tìm góc dốc của cầu thang bằng phím SHIFT + tan (tan⁻¹) trên máy tính.'},
      {place: 'home', q: 'Lấy chiếc thước ê-ke 30°–60°–90° đo cạnh đối diện góc 30° và cạnh huyền rồi chia cho nhau: kết quả có đúng bằng sin 30° = 0,5 không?'},
      {place: 'home', q: 'Quan sát tấm pin năng lượng mặt trời hoặc mái hiên nhà em nghiêng một góc khoảng 30°. Nếu mặt mái rộng 2 m thì bóng ngang che nắng rộng khoảng 2 · cos 30° ≈ 1,73 m.'},
      {place: 'road', q: 'Em đứng trên mặt đất phẳng, cách gốc cây 20 m. Mắt em cao 1,5 m so với mặt đất. Nếu góc nâng từ mắt lên ngọn cây là 45° thì cây cao bao nhiêu mét?'},
      {place: 'road', q: 'Nhìn biển báo giao thông “Độ dốc 10%” trên đèo: độ dốc 10% chính là tan α = 0,10 — bấm máy tính xem góc nghiêng mặt đường là khoảng mấy độ!'},
      {place: 'road', q: 'Một máy bay cất cánh tạo với mặt đường băng góc 15° và bay được quãng đường chéo 4 km: độ cao hiện tại của máy bay là 4 · sin 15° khoảng bao nhiêu km?'},
      {place: 'school', q: 'Trên sân trường, đo chiều dài bóng cột cờ vào lúc tia nắng tạo với mặt đất góc 60°: dùng tan 60° = √3 tính ngay chiều cao cột cờ.'},
      {place: 'school', q: 'Khi tam giác vuông ABC có cả hai góc nhọn B và C, luôn viết nhỏ chữ “Đ, K, H” theo ĐÚNG góc đang xét trước khi lập tỉ số để không đổi nhầm đối và kề.'},
      {place: 'school', q: 'Trước khi làm bài kiểm tra lượng giác, kiểm tra ngay ký hiệu chữ D ở mép trên máy tính và nhớ quy tắc làm tròn độ/phút hay chữ số thập phân theo yêu cầu đề.'}
    ]
  },

  'G09T09': {
    pilotLayout: true,
    coreIdea: "Dây nối hai điểm trên đường tròn. Tiếp tuyến chỉ chạm đường tròn ở một điểm và vuông góc với bán kính tại điểm đó.",
    imageWhy: "Đánh dấu điểm A trên đường tròn bán kính r. Nối tâm O tới A. Đường thẳng qua A và vuông góc với OA là tiếp tuyến tại A.",
    check: ["Cho đường tròn tâm O bán kính r và đường thẳng d. Nếu khoảng cách từ O đến d nhỏ hơn r, d cắt đường tròn tại mấy điểm?", "Đường thẳng cắt đường tròn ở hai điểm, nên không phải tiếp tuyến."],
    applications: {
      math: [
        'Trọng tâm của bài Hình học lớn (3,0–3,5 điểm) trong đề thi tuyển sinh vào lớp 10: chứng minh tiếp tuyến, tính độ dài dây cung, chứng minh vuông góc và tứ giác nội tiếp.',
        'Mở đường sang Góc với đường tròn (G09T10) và Phương trình đường tròn trên mặt phẳng tọa độ Oxy lớp 10.',
        'Kết hợp cực ăn ý với Định lí Pythagore và Tam giác đồng dạng trong mọi bài hình tổng hợp.'
      ],
      realWorld: [
        'Bánh xe lăn trên mặt đường phẳng: mặt đường chính là tiếp tuyến luôn vuông góc với bán kính hướng thẳng từ trục bánh xuống điểm tiếp xúc.',
        'Dây curoa truyền động nối giữa hai bánh đà trong máy móc hoạt động theo đúng nguyên lý tiếp tuyến chung của hai đường tròn.',
        'Khi quay một hòn đá buộc dây theo vòng tròn rồi buông tay, hòn đá sẽ bay vút ra theo đúng phương TIẾP TUYẾN tại vị trí buông (quán tính trong Vật lí)!'
      ]
    },
    takeaways: [
      'Đường kính là dây cung lớn nhất; đường kính vuông góc với một dây thì đi qua trung điểm dây ấy (và ngược lại nếu dây không đi qua tâm).',
      'Dấu hiệu nhận biết tiếp tuyến: đường thẳng đi qua một điểm nằm trên đường tròn và VUÔNG GÓC với bán kính tại điểm đó (hoặc khoảng cách từ tâm đến đường thẳng bằng R).',
      'Tính chất hai tiếp tuyến cắt nhau tại M (tiếp điểm A, B): MA = MB; MO là phân giác góc AMB; OM là phân giác góc AOB; OM là trung trực của đoạn nối hai tiếp điểm AB.',
      'Vị trí tương đối hai đường tròn (O; R) và (O′; r) (với R ≥ r) phụ thuộc khoảng cách tâm d = OO′ so với tổng (R + r) và hiệu (R − r): cắt nhau khi R − r < d < R + r; tiếp xúc ngoài khi d = R + r; tiếp xúc trong khi d = R − r.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Lăn một đồng xu hoặc cuộn băng keo trên mặt bàn phẳng: góc giữa mặt bàn và bán kính nối tâm tới điểm chạm bàn luôn bằng bao nhiêu độ?'},
      {place: 'home', q: 'Đặt một chiếc đĩa tròn vào sát góc vuông hai cạnh bàn bếp: hai mép bàn chính là hai tiếp tuyến cắt nhau tại góc bàn, nên khoảng cách từ góc bàn tới hai điểm chạm bằng nhau!'},
      {place: 'home', q: 'Khi lấy dao cắt ngang một lát cam (không đi qua tâm), dây cung mặt cắt càng xa tâm thì càng ngắn lại hay dài ra?'},
      {place: 'home', q: 'Quan sát hai bánh răng ăn khớp nhau trong đồng hồ cơ hay đồ chơi: hai vòng tròn của chúng đang ở vị trí tương đối nào (tiếp xúc ngoài hay cắt nhau)?'},
      {place: 'road', q: 'Trời mưa đạp xe nhanh không có chắn bùn, giọt nước văng ra khỏi lốp xe bay theo phương nào của bánh xe?'},
      {place: 'road', q: 'Nhìn hai bánh xe đạp (hoặc dây xích nối đĩa trước và líp sau): đoạn dây xích căng thẳng giữa hai bánh răng chính là hình ảnh thực tế của đường gì?'},
      {place: 'road', q: 'Quan sát biểu tượng 5 vòng tròn Olympic hoặc logo xe Audi: các đường tròn cạnh nhau đang ở vị trí tương đối nào (tức d nằm giữa R − r và R + r)?'},
      {place: 'school', q: 'Trong bài hình thi vào 10, muốn chứng minh đường thẳng d là tiếp tuyến của (O) tại A, hãy kiểm tra đủ 2 ý: điểm A nằm trên (O) và d ⊥ OA.'},
      {place: 'school', q: 'Khi đề cho hai tiếp tuyến MA, MB kẻ từ M đến (O), hãy vẽ ngay đường nối tâm OM và dây AB để thấy tức thì OM ⊥ AB tại trung điểm H — mở khóa hệ thức lượng ngay lập tức!'},
      {place: 'school', q: 'Thử vẽ bằng compa hai đường tròn bán kính 5 cm và 3 cm có khoảng cách tâm lần lượt là 8 cm, 6 cm và 2 cm để tận mắt phân biệt tiếp xúc ngoài, cắt nhau và tiếp xúc trong.'}
    ]
  },

  'G09T10': {
    pilotLayout: true,
    coreIdea: "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung. Xác định cung được chắn trước khi so sánh hai góc.",
    imageWhy: "Từ A và B, nhìn về tâm O và đỉnh C trên đường tròn. Hai góc chắn cùng cung AB được ghi là 2α và α.",
    check: ["Nếu góc ở tâm cùng chắn cung bằng 100° thì góc nội tiếp bằng bao nhiêu?", "Chia 100° cho 2 được 50°. Điều kiện quan trọng là hai góc cùng chắn một cung."],
    applications: {
      math: [
        'Trái tim của bài Hình học tổng hợp thi tuyển sinh vào lớp 10 (ý a hầu như luôn là chứng minh tứ giác nội tiếp, tiếp theo dùng góc nội tiếp cùng chắn cung để chứng minh tam giác đồng dạng và hệ thức).',
        'Tính nhanh độ dài cung tròn l = πRn/180 và diện tích hình quạt tròn S = πR²n/360 trong bài toán thực tế lớp 9.',
        'Định vị tâm đường tròn ngoại tiếp (giao ba trung trực) và nội tiếp (giao ba phân giác) của mọi tam giác.'
      ],
      realWorld: [
        'Tính diện tích một lát bánh pizza hoặc chiếc quạt giấy xòe ra góc n° bằng công thức diện tích hình quạt tròn.',
        'Tính quãng đường đầu kim phút đồng hồ quét được sau 20 phút, hoặc chiều dài đoạn đường cong cua xe trên đường cao tốc bằng công thức độ dài cung tròn.',
        'Thiết kế khán đài rạp hát hoặc góc sút khung thành bóng đá: mọi vị trí trên cùng một cung tròn đều nhìn khung thành dưới một góc mở bằng nhau!'
      ]
    },
    takeaways: [
      'Góc ở tâm = sđ cung bị chắn; góc nội tiếp = 1/2 sđ cung bị chắn = 1/2 góc ở tâm cùng chắn một cung.',
      'Hai hệ quả siêu hay dùng: (1) Các góc nội tiếp cùng chắn một cung thì BẰNG NHAU; (2) Góc nội tiếp chắn nửa đường tròn luôn bằng 90° (góc vuông!).',
      'Công thức cung và quạt tròn (bán kính R, góc ở tâm n°): độ dài cung l = (π·R·n)/180; diện tích quạt S = (π·R²·n)/360 = (l·R)/2.',
      'Dấu hiệu chứng minh tứ giác nội tiếp ruột cho thi vào 10: tổng hai góc đối bằng 180° (đặc biệt là 90° + 90°!), hoặc hai đỉnh kề nhau cùng nhìn đoạn nối hai đỉnh kia dưới một góc bằng nhau (góc 90° rất hay gặp).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cắt một chiếc bánh pizza bán kính 15 cm thành 8 miếng đều nhau: mỗi miếng có góc ở tâm mấy độ và diện tích hình quạt bao nhiêu cm²?'},
      {place: 'home', q: 'Quan sát chiếc đồng hồ treo tường có kim phút dài 12 cm: từ 12 giờ đến 12 giờ 20 phút, kim phút quay góc mấy độ và đầu kim đi được cung tròn dài mấy cm?'},
      {place: 'home', q: 'Mở chiếc quạt giấy thành góc 120°, đo bán kính nan quạt R rồi dùng công thức hình quạt tính xem diện tích phần mặt quạt lớn cỡ nào.'},
      {place: 'home', q: 'Đặt một góc vuông của chiếc thước ê-ke chạm vào mép một chiếc đĩa tròn: nối hai giao điểm của hai cạnh góc vuông với mép đĩa sẽ cho em đúng ĐƯỜNG KÍNH chiếc đĩa!'},
      {place: 'road', q: 'Một cần gạt nước kính chắn gió ô tô dài 45 cm quét qua một góc 120°: diện tích vùng kính được làm sạch là một hình quạt tròn rộng bao nhiêu cm²?'},
      {place: 'road', q: 'Quan sát một chiếc đu quay khổng lồ (Ferris wheel) có 12 cabin chia đều: góc ở tâm giữa hai cabin kề nhau là mấy độ và nếu đứng từ một cabin nhìn hai cabin kế tiếp sẽ tạo góc nội tiếp mấy độ?'},
      {place: 'road', q: 'Trên sân bóng đá, vì sao các cầu thủ di chuyển trên một vòng cung trước khung thành lại có góc sút rộng bằng nhau?'},
      {place: 'school', q: 'Khi làm bài hình thi vào 10 thấy hai tam giác vuông cùng chung cạnh huyền BC (∠BAC = ∠BDC = 90°), kết luận ngay 4 điểm A, B, C, D cùng nằm trên đường tròn đường kính BC!'},
      {place: 'school', q: 'Sau khi chứng minh xong tứ giác ABDE nội tiếp, luôn tự hỏi ngay bước tiếp theo: “Mình lấy ra được cặp góc nội tiếp nào cùng chắn một cung để dùng cho ý b?”'},
      {place: 'school', q: 'Kiểm tra nhanh trong 4 tứ giác đặc biệt lớp 8 (hình bình hành, hình chữ nhật, hình thoi, hình thang cân): những hình nào LUÔN nội tiếp được đường tròn nhờ tổng hai góc đối bằng 180°?'}
    ]
  },

  'G09T11': {
    pilotLayout: true,
    coreIdea: "Đa giác đều có các cạnh bằng nhau và các góc bằng nhau. Một vòng quay quanh tâm chia đều theo số đỉnh.",
    imageWhy: "Hình vuông có 4 đỉnh. Quay quanh tâm một góc 360° : 4 = 90° đưa mỗi đỉnh sang đỉnh tiếp theo.",
    check: ["Với lục giác đều, góc quay nhỏ nhất dương để hình trùng chính nó là bao nhiêu?", "Sáu đỉnh chia vòng tròn thành sáu phần bằng nhau, nên 360° : 6 = 60°."],
    applications: {
      math: [
        'Cơ sở cho Phép biến hình (Phép quay, Phép đối xứng) ở Hình học lớp 11 và các bài toán hình học tổ hợp, lát phẳng.',
        'Nối tâm của một lục giác đều với sáu đỉnh. Em được sáu tam giác đều. Nếu cạnh lục giác dài 4 cm thì khoảng cách từ tâm tới mỗi đỉnh cũng là 4 cm.',
        'Xuất hiện trong bài toán thực tế về họa tiết, gạch lát sàn và chuyển động quay trong đề thi vào lớp 10 theo chương trình mới.'
      ],
      realWorld: [
        'Tổ ong mật có cấu trúc lục giác đều hoàn hảo: hình dạng giúp chứa nhiều mật nhất với lượng sáp ít nhất mà vẫn xếp khít không hở một kẽ nhỏ!',
        'Bu-lông, đai ốc lục giác đều giúp cờ-lê xoay dễ dàng từng nấc 60° ở mọi không gian hẹp.',
        'Họa tiết gạch bông truyền thống, bông tuyết lục giác, quả bóng đá cổ điển (ghép từ ngũ giác đều và lục giác đều) và thiết kế logo đối xứng.'
      ]
    },
    takeaways: [
      'Đa giác đều n cạnh có góc ở tâm mỗi cạnh bằng 360°/n; tổng các góc trong bằng (n − 2)·180°; mỗi góc trong bằng ((n − 2)·180°)/n = 180° − 360°/n.',
      'Phép quay quanh tâm O góc k · (360°/n) (theo chiều kim đồng hồ hoặc ngược chiều kim đồng hồ) luôn biến đa giác đều n cạnh thành chính nó.',
      'Bộ ba siêu đẹp cần nhớ nhanh: Tam giác đều (góc trong 60°, quay 120°); Hình vuông (góc trong 90°, quay 90°); Lục giác đều (góc trong 120°, quay 60°, cạnh bằng đúng bán kính đường tròn ngoại tiếp R!).',
      'Khi dùng đa giác đều lát kín mặt phẳng không chồng lấn, góc trong phải là ước của 360° — vì vậy chỉ có 3 loại đa giác đều lát phẳng đơn độc được: tam giác đều (60°), hình vuông (90°) và lục giác đều (120°).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát đầu một chiếc bu-lông hoặc cây bút chì gỗ thân lục giác đều. Em cần xoay nó một góc nhỏ nhất bao nhiêu độ để hình dáng trông y hệt ban đầu?'},
      {place: 'home', q: 'Nhìn chiếc cánh quạt máy 3 cánh (hoặc 5 cánh) đối xứng đều nhau: góc quay giữa hai cánh liền kề là bao nhiêu độ?'},
      {place: 'home', q: 'Cắt một hình tròn bằng giấy rồi giữ nguyên độ mở compa bằng bán kính R chấm liên tiếp 6 điểm trên đường tròn: nối lại em sẽ tạo ra ngay hình gì?'},
      {place: 'home', q: 'Quan sát gạch lát nền ở nhà hoặc trên sân. Vì sao người ta làm gạch vuông hay gạch lục giác đều chứ không làm gạch ngũ giác đều lát kín một loại (góc trong 108° không chia hết 360°)?'},
      {place: 'road', q: 'Nhìn biển báo giao thông “STOP” màu đỏ hình bát giác đều (8 cạnh). Tính nhanh góc ở tâm (360°/8) và mỗi góc trong của biển báo này!'},
      {place: 'road', q: 'Quan sát mâm (la-zăng) bánh xe ô tô có 5 nan đều nhau hoặc chong chóng 6 cánh: xác định góc quay cơ bản giữ nguyên hình của chúng.'},
      {place: 'road', q: 'Thấy một hộp tổ ong hoặc lưới lục giác ở sân thể thao: giải thích vì sao 3 góc của 3 hình lục giác đều chụm tại một đỉnh vừa khít 3 × 120° = 360°.'},
      {place: 'school', q: 'Vẽ một ngôi sao 5 cánh đều trên cờ Tổ quốc nội tiếp đường tròn: 5 đỉnh tạo thành ngũ giác đều có góc quay giữa hai cánh kề nhau là mấy độ?'},
      {place: 'school', q: 'Trong bài toán tính cạnh đa giác đều nội tiếp đường tròn bán kính R, hãy hạ đường cao từ tâm O xuống cạnh để chia thành hai tam giác vuông rồi dùng sin(180°/n).'},
      {place: 'school', q: 'Đố bạn: một quả bóng đá cổ điển ghép từ những miếng da hình gì đều nhau (ngũ giác đều đen và lục giác đều trắng)?'}
    ]
  },

  'G09T12': {
    pilotLayout: true,
    coreIdea: "Hình trụ và hình nón cùng có đáy tròn. Với cùng đáy và chiều cao, thể tích hình nón bằng một phần ba thể tích hình trụ.",
    imageWhy: "Xác định bán kính đáy và chiều cao vuông góc với đáy ở mỗi hình. Đường từ đỉnh nón tới vành đáy là đường sinh, thường dài hơn chiều cao.",
    check: ["Hình trụ có thể tích 90 cm³. Hình nón cùng đáy và chiều cao có thể tích bao nhiêu?", "Lấy 90 : 3 = 30 cm³ vì diện tích đáy và chiều cao đều giữ nguyên."],
    applications: {
      math: [
        'Câu hỏi Toán thực tế không gian (1,0 điểm) cực kỳ phổ biến trong đề thi tuyển sinh vào lớp 10 (tính vật liệu làm lon sữa, nón lá, bể nước trụ, kem ốc quế, bóng thể thao).',
        'Cầu nối trực tiếp lên chương Khối tròn xoay (Mặt trụ – Mặt nón – Mặt cầu) ở Hình học 12 và thi THPT Quốc gia.',
        'Cắt hình nón tròn xoay qua trục. Với bán kính đáy 3 cm và chiều cao 4 cm, đường sinh dài √(3² + 4²) = 5 cm.'
      ],
      realWorld: [
        'Sản xuất lon nước ngọt, hộp sữa đặc, ống dẫn nước, bồn chứa inox (hình trụ) với bài toán tối ưu lượng vỏ kim loại.',
        'Đan nón lá truyền thống Việt Nam, làm ốc quế kem, phễu rót nước, cọc tiêu giao thông (hình nón).',
        'Sản xuất bóng đá, bóng rổ, viên bi thép, bể chứa khí cầu và tính diện tích bề mặt Trái Đất, các hành tinh (hình cầu).'
      ]
    },
    takeaways: [
      'Hình trụ (bán kính đáy r, chiều cao h): S_xq = 2πrh; S_tp = 2πrh + 2πr²; V = πr²h.',
      'Hình nón (bán kính đáy r, chiều cao h, đường sinh l): l² = h² + r²; S_xq = πrl; S_tp = πrl + πr²; V = (1/3)πr²h.',
      'Hình cầu (bán kính R): Diện tích mặt cầu S = 4πR²; Thể tích hình cầu V = (4/3)πR³.',
      'Hai cái bẫy mất điểm kinh điển: (1) Đề cho ĐƯỜNG KÍNH d mà quên chia 2 ra bán kính r; (2) Trong hình nón, lấy nhầm chiều cao h để tính S_xq thay vì đường sinh l!'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cầm một lon nước ngọt hoặc hộp sữa đặc hình trụ: đo đường kính nắp (chia 2 ra r) và chiều cao h rồi tính thể tích πr²h xem có sát dung tích ghi trên vỏ không!'},
      {place: 'home', q: 'Bóc tờ nhãn giấy quấn quanh một chai nước hình trụ ra đặt phẳng trên bàn: nó là hình chữ nhật có chiều dài đúng bằng chu vi đáy 2πr đấy!'},
      {place: 'home', q: 'Cầm chiếc nón lá ở nhà đo đường kính vành nón (chia 2 ra r) và độ dài sườn nón (chính là đường sinh l): dùng πrl để ước tính diện tích lớp lá phủ mặt ngoài.'},
      {place: 'home', q: 'So sánh một quả cam to có đường kính gấp đôi một quả cam nhỏ: theo công thức V = (4/3)πR³, quả cam to có lượng ruột gấp TỚI MẤY LẦN quả nhỏ (nhớ 2³ = 8!)?'},
      {place: 'road', q: 'Thấy chiếc cọc tiêu giao thông hình nón trên đường hoặc chiếc ly giấy hình nón ở cây nước: nếu đổ nước đầy 1 ly hình nón sang ly hình trụ cùng đáy và cùng chiều cao, nước dâng tới mấy phần?'},
      {place: 'road', q: 'Quan sát bồn nước inox hình trụ nằm ngang hoặc đứng trên mái nhà: biết đường kính 1,2 m và dài 1,8 m, em tính nhanh xem bồn chứa được khoảng mấy nghìn lít nước.'},
      {place: 'road', q: 'Khi ăn một cây kem ốc quế gồm vỏ nón bên dưới và nửa viên kem hình cầu úp lên trên cùng bán kính r, em ghép hai công thức nào để tính tổng thể tích kem?'},
      {place: 'school', q: 'Đo chu vi một quả bóng rổ hoặc bóng đá ở phòng Thể dục bằng sợi dây (chia 2π để ra bán kính R), rồi tính diện tích da cần may quả bóng bằng 4πR².'},
      {place: 'school', q: 'Đọc bài toán hình trụ có câu “cốc không nắp” hay “ống cống rỗng hai đầu”, em gạch chân ngay để biết cộng 1 đáy, 2 đáy hay chỉ tính S_xq thôi!'},
      {place: 'school', q: 'Trong bài toán hình nón, luôn vẽ nhanh tam giác vuông con (r, h, l) ra lề giấy để nhắc mình l luôn là cạnh huyền lớn hơn cả r và h.'}
    ]
  },

  'G09T13': {
    pilotLayout: true,
    coreIdea: "Tần số là số lần xuất hiện. Tần số tương đối là tần số chia cho tổng số lượt. Có thể viết kết quả dưới dạng phần trăm.",
    imageWhy: "Bốn cột tổng cộng có 14 lượt. Nhóm A xuất hiện 2 lần nên tần số tương đối của A là 2/14 = 1/7.",
    check: ["Trong 14 lượt quan sát, có 4 lượt thuộc nhóm B và 3 lượt thuộc nhóm C. Mỗi lượt chỉ thuộc một nhóm. Hai nhóm B và C chiếm bao nhiêu phần trăm tổng số lượt?", "Hai nhóm có 4 + 3 = 7 lượt, bằng 7/14 = 50% tổng số lượt."],
    applications: {
      math: [
        'Chắc chắn xuất hiện (0,5–1,5 điểm) trong cấu trúc đề thi tuyển sinh vào lớp 10 mới theo chương trình GDPT 2018.',
        'Có 7 trong 20 bạn chọn bóng rổ. Chia 7 cho 20 rồi đổi sang phần trăm, em được 35%. Ghi cả số bạn và tỉ lệ để người đọc biết quy mô nhóm.',
        'Hộp có 5 thẻ. Rút 1 thẻ rồi bỏ lại thì lượt sau vẫn có 5 thẻ để chọn. Nếu giữ thẻ đó ở ngoài, lượt sau chỉ còn 4 thẻ.'
      ],
      realWorld: [
        'Phân nhóm chiều cao, cân nặng, độ tuổi khách hàng hoặc phân phổ điểm thi vào lớp 10 theo từng khoảng [5; 6), [6; 7), [7; 8)... để nhìn mặt bằng chung.',
        'Tính xác suất bốc thăm cặp thi đấu, quay hai bánh xe trúng thưởng hoặc chọn ngẫu nhiên 2 đại diện đi dự hội nghị từ một tổ.',
        'Đánh giá rủi ro khi nhiều sự kiện ngẫu nhiên xảy ra nối tiếp nhau trong bảo hiểm và kiểm định chất lượng.'
      ]
    },
    takeaways: [
      'Tần số m_i là số lần xuất hiện của giá trị/nhóm; Tần số tương đối f_i = (m_i / n) × 100%; tổng tất cả tần số bằng cỡ mẫu n và tổng tất cả tần số tương đối bằng 100%.',
      'Với bảng tần số ghép nhóm [a; b), giá trị thuộc nhóm thỏa mãn a ≤ x < b (lấy đầu mút trái a, KHÔNG lấy đầu mút phải b!).',
      'Không gian mẫu Ω là tập hợp TẤT CẢ các kết quả có thể xảy ra; nếu các kết quả đồng khả năng thì P(A) = n(A) / n(Ω).',
      'Phân biệt sống còn phép thử 2 bước: “có hoàn lại” thì phần tử có thể lặp lại (ví dụ (1,1), n(Ω) = k·k); “không hoàn lại” thì 2 phần tử khác nhau (n(Ω) = k·(k−1)); “lấy đồng thời” không phân biệt thứ tự ((1,2) và (2,1) là MỘT kết quả!).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Ghi lại chiều cao của mọi người trong đại gia đình (hoặc thời gian ngủ 10 ngày qua của em) rồi chia thành 3 nhóm [a; b) để lập bảng tần số và tần số tương đối.'},
      {place: 'home', q: 'Tung đồng thời 2 đồng xu cân đối: liệt kê đủ không gian mẫu 4 kết quả {NN, NS, SN, SS} để thấy xác suất ra 1 Ngửa 1 Sấp là 2/4 = 50% chứ không phải 1/3!'},
      {place: 'home', q: 'Trong hộp có 4 viên kẹo vị khác nhau (dâu, cam, nho, táo): so sánh số cách lấy ra 2 viên liên tiếp CÓ hoàn lại (16 cách) với KHÔNG hoàn lại (12 cách) và lấy ĐỒNG THỜI (6 cách).'},
      {place: 'home', q: 'Kiểm tra bảng phân bổ điểm của em kỳ vừa rồi xem tổng các tần số tương đối của các nhóm điểm có cộng đúng bằng 100% không.'},
      {place: 'road', q: 'Xem bảng phổ điểm thi tuyển sinh vào lớp 10 trên báo mỗi năm: mỗi cột thể hiện nhóm điểm [6; 7), [7; 8)... chính là biểu đồ tần số ghép nhóm đấy!'},
      {place: 'road', q: 'Trong một trò chơi hội chợ tung 2 con xúc xắc, vì sao tổng bằng 7 xuất hiện nhiều nhất (6/36 cách) trong khi tổng bằng 2 hay 12 cực hiếm (chỉ 1/36 cách)?'},
      {place: 'road', q: 'Một nhà hàng có 3 món chính và 2 loại nước uống, khách chọn ngẫu nhiên 1 món và 1 nước: vẽ nhanh sơ đồ cây để đếm tổng số thực đơn có thể xảy ra.'},
      {place: 'school', q: 'Trong hộp phiếu câu hỏi ôn tập đánh số từ 1 đến 5, cô gọi em rút đồng thời 2 phiếu: liệt kê cẩn thận đủ 10 cặp không trùng để tính xác suất tổng hai số là số chẵn.'},
      {place: 'school', q: 'Khi lập bảng tần số ghép nhóm cho điểm kiểm tra [5; 6), [6; 7), [7; 8), bạn được đúng 7,0 điểm sẽ được tính vào nhóm nào? (Nhóm [7; 8)!)'},
      {place: 'school', q: 'Làm bài xác suất thi vào 10, luôn gạch chân cụm từ khóa “lần lượt có hoàn lại”, “lần lượt không hoàn lại” hay “lấy ngẫu nhiên đồng thời” ngay trước khi đếm n(Ω).' }
    ]
  },

  // =========================================================================
  // TIẾNG ANH LỚP 7 (EN07T01 – EN07T06 · CHUẨN A2+)
  // =========================================================================

  'EN07T01': {
    pilotLayout: true,
    coreIdea: "Mệnh đề quan hệ giúp nói rõ người, vật hoặc nơi chốn đang được nhắc tới. Xem từ còn thiếu đóng vai trò gì trong mệnh đề.",
    imageWhy: "Who thay cho người thực hiện việc gọi. Which thay cho chiếc xe bị hỏng. Where cho biết nơi hai người gặp nhau.",
    check: ["Em chọn who, which hay where để điền vào “The girl … sings is my sister”? Vì sao?", "Chọn who vì the girl là người thực hiện hành động sings. Ta có The girl who sings is my sister."],
    applications: {
      math: [
        'Trọng tâm ngữ pháp Tiếng Anh lớp 7–8–9 và đề thi vào lớp 10: thường xuyên xuất hiện trong dạng chọn đại từ quan hệ, nối hai câu và sửa lỗi sai.',
        'Chuẩn Cambridge A2 Key (KET) & B1 Preliminary (PET): dùng để nâng điểm phần Viết thư/đoạn văn và giải thích từ vựng khi bí từ trong phần Nói (Speaking).',
        '“The girl who called me is Lan.” Từ who nối the girl với việc cô bé ấy đã làm. Em thử đổi the girl thành the boy và đọc lại câu.'
      ],
      realWorld: [
        'Mô tả người, đồ vật hay địa điểm bằng tiếng Anh khi em quên tên gọi chính xác (ví dụ: “It’s the tool which cuts paper” hoặc “the café where we met”).',
        'Giới thiệu bạn bè, phim ảnh, trò chơi yêu thích trên mạng xã hội hoặc khi trò chuyện với bạn bè quốc tế.',
        'Đọc hiểu bài báo, tiểu sử nhân vật và biển chỉ dẫn du lịch có nhiều thông tin bổ sung lồng trong cùng một câu.'
      ]
    },
    takeaways: [
      'Quy tắc chọn từ nối: WHO thay cho người; WHICH thay cho vật/động vật; WHERE thay cho nơi chốn (tương đương in/at/on which).',
      'Bẫy kinh điển giữa WHICH và WHERE với danh từ địa điểm: nếu phía sau thiếu TÂN NGỮ/CHỦ NGỮ (vd: “the city which I visited”) phải dùng WHICH; chỉ dùng WHERE khi mệnh đề sau đã đủ chủ–vị (“the city where I was born”).',
      'Không bao giờ giữ lại đại từ thừa sau khi đã nối (SAI: “The girl who I met her yesterday” → ĐÚNG: “The girl who I met yesterday”).',
      'Luôn đặt mệnh đề quan hệ nằm NGAY SÁT danh từ mà nó bổ nghĩa để câu không bị hiểu nhầm sang đối tượng khác.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Chỉ vào một đồ vật quen thuộc trên bàn học và tự định nghĩa nó bằng tiếng Anh dùng “which”: “This is the lamp which helps me study at night.”'},
      {place: 'home', q: 'Giới thiệu một thành viên trong gia đình bằng một câu có “who” (ví dụ: “My dad is the person who makes the best coffee in our house”).'},
      {place: 'home', q: 'Mô tả căn phòng yêu thích nhất trong nhà bằng cấu trúc “where”: “The kitchen is the place where my family talks after dinner.”'},
      {place: 'home', q: 'Khi xem phim hoặc đọc truyện tối nay, thử ghép 2 câu ngắn về nhân vật chính thành 1 câu có “who” rồi kiểm tra xem mình có lỡ để thừa chữ “he/she/him/her” ở cuối không.'},
      {place: 'road', q: 'Đi ngang qua hiệu sách, công viên hoặc quán ăn quen thuộc, đặt nhanh 2 câu đối chiếu: một câu dùng “where” (nơi em làm gì) và một câu dùng “which” (nơi em thích/ghé thăm).'},
      {place: 'road', q: 'Thấy một người bán hàng, bác bảo vệ hay cô lao công trên phố, nhẩm trong đầu một câu tiếng Anh mô tả công việc của họ bắt đầu bằng “A person who...”.'},
      {place: 'road', q: 'Nhìn một chiếc xe buýt hoặc tòa nhà nổi bật trên đường đi học, thử mô tả đặc điểm của nó bằng một câu có “which”.'},
      {place: 'school', q: 'Giờ ra chơi, chơi trò “Đoán từ không nói tên” với bạn cùng bàn: mô tả 3 đồ dùng học tập bằng “It’s a thing which...” để bạn đoán tên tiếng Anh.'},
      {place: 'school', q: 'Viết 1 câu giới thiệu thư viện hoặc căn-tin trường em dùng đúng “where” (nhớ kiểm tra vế sau đã đủ chủ ngữ + động từ chưa).'},
      {place: 'school', q: 'Khi làm bài nối câu ở lớp, gạch chân ngay danh từ lặp lại ở câu thứ hai rồi xóa nó đi khi thay bằng who/which để không bao giờ dính lỗi thừa đại từ.'}
    ]
  },

  'EN07T02': {
    pilotLayout: true,
    coreIdea: "Dùng quá khứ tiếp diễn cho việc đang diễn ra tại một thời điểm đã qua. Dùng quá khứ đơn để kể sự việc xen vào.",
    imageWhy: "Trong I was reading when the phone rang, việc đọc đã diễn ra trước. Tiếng chuông vang lên trong lúc đó.",
    check: ["Trong “I was reading when the phone rang”, đổi I thành We thì động từ nào phải đổi theo? Em viết lại cả câu.", "Dùng We were reading when the phone rang. Was đổi thành were, còn rang giữ nguyên."],
    applications: {
      math: [
        'Cặp thì kinh điển xuất hiện dày đặc trong bài chia động từ, viết lại câu và kể chuyện (Story Writing) của kỳ thi Cambridge KET/PET và Tiếng Anh THCS.',
        'Rất hay ra bẫy chọn thì với liên từ when / while và hai hành động xảy ra song song (cả hai cùng dùng Past Continuous) trong đề kiểm tra học kỳ 7–8–9.',
        'Bước đệm quan trọng để học Past Perfect (quá khứ hoàn thành) và kể chuỗi sự kiện trong IELTS Writing/Speaking.'
      ],
      realWorld: [
        'Kể lại một kỷ niệm đáng nhớ, sự cố mất điện, cơn mưa bất chợt hoặc tình huống hài hước xảy ra cuối tuần bằng tiếng Anh tự nhiên.',
        'Trả lời câu hỏi “What were you doing when...?” khi giải thích lý do em không nghe điện thoại hay kể lại tình huống chứng kiến.',
        'Hiểu mạch thời gian trong truyện trinh thám, tin tức tiếng Anh và phim ảnh khi các tình tiết đan xen nhau.'
      ]
    },
    takeaways: [
      'Công thức phối hợp cốt lõi: hành động đang diễn ra (nền, dài) dùng was/were + V-ing; hành động xen vào (ngắn, đột ngột) dùng Past Simple (V2/ed).',
      'Quy tắc cặp nối vàng: WHILE thường đi ngay với hành động đang diễn ra (Past Continuous); WHEN thường đi với hành động cắt ngang (Past Simple).',
      'Hai hành động xảy ra SONG SONG trong quá khứ đều dùng Past Continuous (vd: “While Mom was cooking, Dad was washing the car”).',
      'Cảnh giác hai lỗi hay mất điểm: chia nhầm was/were với chủ ngữ số nhiều (we/they/you → were) và chia V-ing cho các động từ trạng thái (know, want, understand không dùng tiếp diễn!).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Nhớ lại lúc đèn nhà bỗng nhấp nháy hoặc có tiếng chuông cửa reo gần nhất: đặt 1 câu tiếng Anh kể lúc đó em đang làm gì (“I was ... when the doorbell rang”).'},
      {place: 'home', q: 'Quan sát tối qua lúc 8 giờ tối cả nhà mỗi người đang làm một việc song song. Viết 1 câu nối bằng “while” dùng Past Continuous ở cả hai vế.'},
      {place: 'home', q: 'Kể bằng tiếng Anh một lần em đang làm bài tập thì có tin nhắn hoặc cuộc gọi bất ngờ xen vào, nhớ kiểm tra đúng V2 bất quy tắc (rang, came, broke...).'},
      {place: 'home', q: 'Tự hỏi ba mẹ bằng tiếng Anh câu “What were you doing at 7 p.m. yesterday?” để luyện phản xạ đặt câu hỏi Past Continuous.'},
      {place: 'road', q: 'Nhớ một lần đang đi học hoặc đi chơi thì trời đột ngột đổ mưa: nói thành câu hoàn chỉnh bắt đầu bằng “While I was walking/riding to..., it suddenly started to rain”.'},
      {place: 'road', q: 'Nếu trên đường em từng bắt gặp một người bạn cũ đúng lúc đang mua đồ hay chờ đèn đỏ, hãy kể lại tình huống đó bằng cặp thì Past Continuous + Past Simple.'},
      {place: 'road', q: 'Khi thấy ai đó đang chụp ảnh hay dắt chó đi dạo ở công viên, thử tưởng tượng một sự việc vui cắt ngang rồi đặt 1 câu kể chuyện mini trong đầu.'},
      {place: 'school', q: 'Nhớ lại khoảnh khắc thầy cô bước vào lớp sáng nay lúc cả lớp đang nói chuyện hoặc chuẩn bị sách vở: diễn đạt ngay bằng “When the teacher walked in, we were...”.'},
      {place: 'school', q: 'Trong bài chia động từ có 2 chỗ trống, vẽ nhanh một nét sóng (dài) và một mũi tên (ngắn) ngay trên đề để chọn Past Continuous và Past Simple chuẩn xác 100%.'},
      {place: 'school', q: 'Đố bạn sửa lỗi câu: “While I was watching TV, I was hearing a loud noise” — hành động “hear” xảy ra bất ngờ nên phải đổi thành “heard”!' }
    ]
  },

  'EN07T03': {
    pilotLayout: true,
    coreIdea: "Khi đọc quy định, xác định giới hạn và ngoại lệ. Up to thường cho phép bằng mức tối đa. Unless có nghĩa là nếu không.",
    imageWhy: "Up to six people cho phép tối đa 6 người. Không có chỗ cho người thứ bảy. Unless you book nghĩa là nếu bạn không đặt trước.",
    check: ["Một nhóm đúng 6 người có vượt mức up to six không?", "Không. Six là mức cao nhất được phép, nên 6 vẫn hợp lệ."],
    applications: {
      math: [
        'Cực kỳ quan trọng trong phần Đọc biển báo/thông báo (Reading Part 1–2) của Cambridge KET/PET và câu hỏi đọc hiểu suy luận thi vào lớp 10.',
        '“At most six people” cho phép nhóm 6 người. Nhóm 7 người vượt giới hạn. Em kiểm tra số đúng bằng mức giới hạn trước khi loại một nhóm.',
        'Giúp làm chắc bài tập viết lại câu chuyển đổi giữa If...not và Unless mà không bị lỗi phủ định hai lần.'
      ],
      realWorld: [
        'Đọc đúng điều khoản khuyến mãi và biển quy định thực tế: “Up to 50% off” (giảm TỐI ĐA 50%, không phải món nào cũng giảm 50%!), “Free unless damaged”, “No more than 4 people”.',
        'Hiểu rõ nội quy thư viện, bảo tàng, quy định hành lý sân bay và hướng dẫn sử dụng thuốc/thiết bị bằng tiếng Anh.',
        'Diễn đạt điều kiện và lựa chọn chính xác khi thảo luận nhóm hoặc thương lượng quy tắc trò chơi.'
      ]
    },
    takeaways: [
      'UNLESS = IF ... NOT (“trừ khi / nếu không”); sau unless là mệnh đề KHẲNG ĐỊNH (không thêm don’t/doesn’t ngay sau unless vì sẽ thành hai lần phủ định!).',
      'NEITHER A NOR B nghĩa là “cả A lẫn B đều KHÔNG”; khi làm chủ ngữ, động từ chia theo danh từ gần nhất B (vd: “Neither Tom nor his sister is here”).',
      'Chính xác từng mốc số lượng: UP TO n = tối đa n (≤ n); AT LEAST n = ít nhất n (≥ n); MORE THAN n = lớn hơn hẳn n (> n); FEWER THAN n = ít hơn hẳn n (< n).',
      'Mẹo kiểm tra nhanh câu điều kiện logic: thay thử một con số cụ thể vào câu tiếng Anh (ví dụ n = 5 với “up to 5”) để xem điểm biên có được chấp nhận hay không.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đặt 1 câu nội quy vui cho chính mình tối nay bằng “unless”: “I won’t play games unless I finish my homework” rồi chuyển nó sang câu dùng “If...not” kiểm tra nghĩa.'},
      {place: 'home', q: 'Hỏi hai món ăn em đều không thích và nói 1 câu chuẩn với “Neither...nor”: “I like neither ... nor ...” (nhớ không thêm “don’t” ở đầu câu!).'},
      {place: 'home', q: 'Kiểm tra một tờ hướng dẫn đồ gia dụng hoặc hộp thực phẩm có tiếng Anh ở nhà xem có cụm “up to”, “at least” hay “store below” không rồi dịch chuẩn mốc biên.'},
      {place: 'home', q: 'Nếu gói internet ghi tốc độ “up to 150 Mbps”, điều đó có nghĩa tốc độ luôn bằng 150 Mbps hay tối đa chỉ đến 150 Mbps thôi?'},
      {place: 'road', q: 'Thấy biển sale ở trung tâm thương mại ghi “SALE UP TO 70%”, em giải thích ngay cho ba mẹ biết cụm “up to” che giấu điều gì về mức giảm của đa số sản phẩm!'},
      {place: 'road', q: 'Trên biển quy định thang máy hay trò chơi công viên ghi “Maximum / Up to 8 riders” hoặc “At least 120 cm tall”: đổi ngay hai biển đó thành bất đẳng thức x ≤ 8 và h ≥ 120.'},
      {place: 'road', q: 'Khi thấy biển “No entry unless authorized” ở khu vực kỹ thuật, em dịch chính xác hai vế bằng cấu trúc “if you are not authorized”.'},
      {place: 'school', q: 'Nếu cả hai bạn ngồi cạnh em hôm nay đều không mang compa, đặt 1 câu tiếng Anh dùng “Neither [Tên A] nor [Tên B] has a compass today”.'},
      {place: 'school', q: 'Trong bài tập viết lại câu từ “If you don’t hurry, you will miss the bus” sang “Unless...”, nhớ bỏ chữ “don’t” đi để thành “Unless you hurry, you will miss the bus”.'},
      {place: 'school', q: 'Đọc kỹ đề bài Tiếng Anh hay Toán Tiếng Anh có chữ “at most 3” vs “fewer than 3”: kiểm tra xem số 3 có được tính hay không để tránh lệch đáp án đúng 1 đơn vị!'}
    ]
  },

  'EN07T04': {
    pilotLayout: true,
    coreIdea: "Khi thuật lại lời nói, hãy xác định người nói, thời điểm nói và thời điểm kể lại. Đổi đại từ theo người được nhắc tới.",
    imageWhy: "Mai nói I am tired. Hôm sau, em có thể kể Mai said she was tired. I đổi thành she để người nghe biết ai mệt.",
    check: ["Hôm qua Nam nói “I am tired.” Hôm nay em kể lại bằng tiếng Anh, bắt đầu bằng “Nam said”. Em nói thế nào?", "Có thể nói Nam said he was tired. He chỉ Nam, người đã nói câu ban đầu."],
    applications: {
      math: [
        'Chuyên đề ngữ pháp cốt lõi từ lớp 7 đến lớp 9 và câu viết lại câu gần như chắc chắn có mặt trong đề thi vào lớp 10 (cả đại trà lẫn Chuyên Anh).',
        'Rất hay kiểm tra bẫy phân biệt said vs told, lùi thì (am/is → was, will → would, can → could) và đổi mốc thời gian trong bài tập chuyển đổi câu PET/B1.',
        'Mở đường cho câu tường thuật dạng câu hỏi (asked if/wh-), câu mệnh lệnh (told sb to V) và động từ tường thuật nâng cao (admitted, promised, warned) ở lớp 8–9.'
      ],
      realWorld: [
        'Truyền đạt lại lời nhắn của thầy cô, ba mẹ hoặc bạn bè cho người thứ ba bằng tiếng Anh rõ ràng, không gây hiểu nhầm ai là “I” hay “you”.',
        'Tóm tắt nội dung phỏng vấn, bài phát biểu, bản tin thời sự quốc tế hoặc lời nhân vật trong sách báo tiếng Anh.',
        'Viết báo cáo nhóm hoặc ghi chú cuộc họp câu lạc bộ bằng tiếng Anh.'
      ]
    },
    takeaways: [
      'Phân biệt vàng: SAID (that) + mệnh đề (không có tân ngữ người ngay sau, muốn có phải dùng “said to sb”); TOLD + tân ngữ người + (that) + mệnh đề (bắt buộc có người nghe!).',
      'Quy tắc lùi 1 bậc thì khi dùng said/told: Present Simple → Past Simple; Present Continuous → Past Continuous; will → would; can → could; must → had to.',
      'Đừng quên đổi đại từ và trạng từ: I/my → he/she/his/her; now → then; today → that day; tomorrow → the next day; yesterday → the day before; here → there; this → that.',
      'Ngoại lệ tinh tế: nếu điều được kể là một chân lí hiển nhiên (như “The Earth orbits the Sun”) hoặc động từ tường thuật ở hiện tại (says), ta KHÔNG cần lùi thì.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mẹ vừa nói một câu tiếng Việt hoặc tiếng Anh (vd: “I am making dinner now”): em thử thuật lại câu đó cho bố nghe bằng “Mom said that she was making dinner then”.'},
      {place: 'home', q: 'Nhắn lại lời hứa của anh/chị (“I will help you tomorrow”) dưới dạng câu tường thuật nhớ đổi cả will → would và tomorrow → the next day.'},
      {place: 'home', q: 'Xem một đoạn phim hoạt hình tiếng Anh ngắn, dừng lại sau 1 lời thoại bất kỳ và thử làm “phóng viên” tường thuật lại bằng “The character told his friend that...”.'},
      {place: 'home', q: 'Kiểm tra cặp câu sau câu nào sai: “She told that she was busy” vs “She told me that she was busy” — tự nhắc quy tắc TOLD luôn cần người nghe đi kèm!'},
      {place: 'road', q: 'Khi nhân viên cửa hàng nói “This shop closes at 9 p.m.”, em kể lại cho bạn đi cùng bằng câu tường thuật (cả lùi thì lẫn khi lịch mở cửa vẫn còn đúng hiện tại).'},
      {place: 'road', q: 'Nếu nghe loa thông báo ở nhà ga hay trung tâm thương mại “The bus will arrive in ten minutes”, em tường thuật lại cho người thân bằng “The announcer said that...”.'},
      {place: 'road', q: 'Đọc một câu trích dẫn nổi tiếng trên áp phích hoặc bìa sách bằng tiếng Anh rồi tập chuyển nó từ ngoặc kép sang Reported Speech.'},
      {place: 'school', q: 'Cuối buổi học, cô giáo dặn “You have a mini test next week”: về nhà em thử tường thuật lại bằng tiếng Anh cho ba mẹ nghe với “Our teacher told us that we had...”.'},
      {place: 'school', q: 'Khi làm bài tập đổi sang câu tường thuật ở lớp, lập danh sách kiểm tra 3 dấu tick trước khi chốt đáp án: (1) Đã đổi đại từ? (2) Đã lùi thì? (3) Đã đổi trạng từ thời gian/nơi chốn?'},
      {place: 'school', q: 'Chơi trò “Tam sao thất bản” bằng tiếng Anh với 2 người bạn: bạn A nói 1 câu trực tiếp, bạn B thuật lại cho bạn C bằng “A told me that...”.'}
    ]
  },

  'EN07T05': {
    pilotLayout: true,
    coreIdea: "Đọc cả cụm quanh chỗ trống để biết đang nói về thời gian, địa điểm hay một cách kết hợp từ quen thuộc.",
    imageWhy: "Trong các cụm thời gian này, at đi với giờ cụ thể, on với ngày và in với tháng. Đọc cả cụm để nhớ cách dùng.",
    check: ["Em chọn in, on hay at để điền vào “We meet … Monday morning”?", "Dùng on Monday morning vì buổi sáng đã gắn với một ngày cụ thể."],
    applications: {
      math: [
        'Dạng bài kinh điển (Reading Part 5 KET, Part 6 PET, Use of English FCE) và luôn là phần phân hóa điểm 9–10 trong đề thi HSG Tiếng Anh & thi Chuyên Anh vào lớp 10.',
        '“Mai is interested in music.” Khi đổi music thành sport, em vẫn giữ in sau interested.',
        'Giúp nâng độ tự nhiên và giảm lỗi sai vặt về mạo từ, giới từ khi viết đoạn văn tiếng Anh.'
      ],
      realWorld: [
        'Viết email, tin nhắn hoặc bài đăng tiếng Anh mượt mà, không bị thiếu mạo từ “a/the” hay dùng sai giới từ kiểu dịch từng chữ từ tiếng Việt (như “go to home” thay vì “go home”).',
        'Đọc lướt tin tức, truyện ngắn hoặc hướng dẫn chơi game tiếng Anh nhanh hơn nhờ đoán được từ bị che hoặc nghe không rõ qua ngữ cảnh.',
        'Cải thiện kỹ năng nghe hiểu vì các từ chức năng (at, of, for, to) trong giao tiếp thực tế thường bị đọc lướt rất nhẹ — nắm cấu trúc giúp não em tự điền chính xác!'
      ]
    },
    takeaways: [
      'Quy trình 3 bước làm Open Cloze: (1) Đọc lướt cả đoạn lấy ý chính; (2) Nhìn ngay từ đứng TRƯỚC và SAU chỗ trống để xác định cần loại từ gì (giới từ, mạo từ, đại từ hay liên từ); (3) Đọc lại cả câu kiểm tra nghĩa và chia số ít/nhiều.',
      'Bộ giới từ thời gian – địa điểm cốt lõi: AT (giờ cụ thể, địa điểm cụ thể: at 7 a.m., at school); ON (thứ, ngày, bề mặt: on Monday, on the table); IN (tháng, năm, mùa, không gian kín: in May, in Hanoi).',
      'Thuộc nhóm cụm giới từ siêu hay ra đề: interested IN, good/bad AT, proud OF, afraid OF, famous FOR, different FROM, depend ON, listen TO, wait FOR.',
      'Cảnh giác tuyệt đối quy định “ONE word only” (chỉ điền ĐÚNG 1 từ) và kiểm tra viết đúng chính tả (như than vs then, their vs there).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Nhìn lịch treo tường nhà em và tự đọc to 3 câu dùng đúng bộ ba AT – ON – IN. Em thức dậy AT mấy giờ, có môn yêu thích ON thứ mấy và sinh nhật IN tháng mấy.'},
      {place: 'home', q: 'Mở một bài viết tiếng Anh ngắn (hoặc mặt sau hộp ngũ cốc), dùng ngón tay che đi 3 giới từ bất kỳ rồi thử đọc câu đó để đoán lại đúng từ bị che.'},
      {place: 'home', q: 'Đặt 3 câu về sở thích của bản thân ở nhà dùng các cụm cố định: “I’m interested IN...”, “I’m good AT...” và “I’m fond OF...”.'},
      {place: 'home', q: 'Kiểm tra câu tiếng Anh hay bị dịch kiểu tiếng Việt: “I listen ___ music every evening” — nhớ động từ listen luôn đi cùng giới từ nào (TO)!'},
      {place: 'road', q: 'Đọc một tấm biển quảng cáo, thực đơn hoặc biển chỉ dẫn song ngữ ngoài phố: chú ý xem họ dùng mạo từ a/an/the và giới từ in/on/at ra sao.'},
      {place: 'road', q: 'Khi đi đến một địa danh hay quán ăn nổi tiếng, đặt 1 câu với “famous FOR”: “This street is famous for its street food.”'},
      {place: 'road', q: 'Ngồi trên xe đi qua các con phố, tập mô tả vị trí các vật bằng giới từ chính xác: “next to the bank”, “between the pharmacy and the bakery”, “on the corner of...”.'},
      {place: 'school', q: 'Khi làm bài Open Cloze ở lớp mà bí một chỗ trống, đừng đoán từ dài hiếm gặp — 80% đáp án nằm trong nhóm khoảng 30 từ chức năng quen thuộc (in, on, at, to, for, of, a, the, which, who, it, there, be, have, so, but, as)!'},
      {place: 'school', q: 'Ghi một cuốn sổ nhỏ “Cụm giới từ hay sai” sau mỗi bài kiểm tra (ví dụ: depend ON, different FROM, arrive AT/IN) để ôn 2 phút mỗi sáng.'},
      {place: 'school', q: 'Tạo một trò chơi mini 5 chỗ trống cùng bạn cùng bàn: mỗi bạn chép 1 đoạn 3 câu từ sách giáo khoa, xóa 5 giới từ/từ nối rồi trao đổi cho nhau điền lại.'}
    ]
  },

  'EN07T06': {
    pilotLayout: true,
    coreIdea: "Viết ra những lựa chọn có thể có. Áp dụng từng điều kiện rồi đếm những lựa chọn còn lại.",
    imageWhy: "Mã gồm một chữ A hoặc B theo sau bởi 1 hoặc 2. Có bốn mã. Điều kiện cannot start with B loại cả B1 và B2.",
    check: ["Mã gồm một chữ A hoặc B, theo sau là số 1 hoặc 2. Mã phải thỏa cả “cannot start with B” và “must end in 2”. Mã nào hợp lệ?", "Trong A1 và A2, chỉ A2 kết thúc bằng 2. Mã đó thỏa cả hai điều kiện."],
    applications: {
      math: [
        'Trực tiếp phục vụ phần Tư duy logic – Đọc bảng biểu trong các kỳ thi Toán Tiếng Anh quốc tế (SASMO, AMC 8, Kangaroo) và đề tuyển sinh trường CLC / song ngữ.',
        'Lịch có chuyến 8 giờ và chuyến 9 giờ. Yêu cầu “after 8 a.m.” loại chuyến 8 giờ vì chuyến ấy khởi hành đúng 8 giờ.',
        'Mã bắt đầu bằng A hoặc B, theo sau là 1 hoặc 2. Viết lần lượt A1, A2, B1, B2 để kiểm tra xem em đã đếm đủ chưa.'
      ],
      realWorld: [
        'Tự sắp xếp thời khóa biểu học thêm, lịch họp câu lạc bộ hoặc lịch dã ngoại nhóm sao cho không bị trùng giờ của bất kỳ thành viên nào.',
        'Chọn tuyến đường di chuyển ngắn nhất hoặc ít kẹt xe nhất khi có các đoạn đường một chiều hay đang sửa chữa.',
        'Tạo mật khẩu, mã số thẻ hay mã phân loại hồ sơ đáp ứng đúng quy định độ dài và ký tự cho phép.'
      ]
    },
    takeaways: [
      'Gạch chân NGAY tất cả từ khóa ràng buộc trong đề tiếng Anh: MUST (bắt buộc), CANNOT / MUST NOT (cấm), ONLY (duy nhất), AT LEAST / AT MOST (biên số lượng), DIFFERENT / DISTINCT (không lặp lại).',
      'Xử lý điều kiện KHÓ NHẤT (hẹp nhất) trước tiên để thu gọn không gian khả năng ngay từ bước đầu.',
      'Luôn tổ chức việc đếm theo thứ tự chuẩn (từ nhỏ đến lớn, theo bảng chữ cái A→B→C hoặc theo sơ đồ cây) để chắc chắn KHÔNG SÓT và KHÔNG ĐẾM LẶP.',
      'Sau khi ra danh sách các trường hợp thỏa mãn, rà ngược lại từng trường hợp với TẤT CẢ các điều kiện đề bài trước khi chốt tổng số.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Lập lịch học tối nay cho 3 môn (Math, English, Science) với điều kiện “Math cannot be last” và “English must be before Science”: vẽ nhanh cây trường hợp xem có mấy cách sắp xếp!'},
      {place: 'home', q: 'Chọn một bộ đồ đi chơi từ 3 áo và 2 quần nhưng có ràng buộc “the red shirt cannot go with the green shorts”: đếm nhanh còn lại mấy cách phối đồ hợp lệ.'},
      {place: 'home', q: 'Đặt một mã khóa vali gồm 2 chữ số từ tập {1, 2, 3} sao cho “the two digits must be different” (khác nhau): liệt kê đủ theo thứ tự tăng dần xem có mấy mã.'},
      {place: 'home', q: 'Nếu gia đình chọn 1 ngày trong tuần (Mon–Fri) để đi ăn tối nhưng “Dad is busy on Tue and Thu, Mom cannot go on Mon”, bảng gạch chéo giúp chốt ngay còn mấy lựa chọn.'},
      {place: 'road', q: 'Từ nhà đến hiệu sách có 2 con đường, từ hiệu sách đến trường có 3 con đường: nếu có 1 tuyến đang sửa đường không đi được, còn lại bao nhiêu lộ trình đi học qua hiệu sách?'},
      {place: 'road', q: 'Đọc bảng giờ chạy xe buýt song ngữ có ghi chú “Weekdays only” hoặc “Except Sunday”: kiểm tra xem thứ Bảy chuyến xe đó có chạy không.'},
      {place: 'road', q: 'Trong bãi đỗ xe đánh mã gồm 1 chữ cái (A hoặc B) theo sau bởi 1 số (1, 2, 3) ngoại trừ ô B2 đang bảo trì: có tất cả bao nhiêu vị trí trống hợp lệ?'},
      {place: 'school', q: 'Nhóm em có 4 bạn (An, Bình, Chi, Dũng) xếp hàng chụp ảnh với điều kiện “An must stand next to Chi”: thử liệt kê có hệ thống các cách xếp bằng cách cột (An–Chi) thành một khối!'},
      {place: 'school', q: 'Trong giờ làm bài đọc có bảng lịch thi tiếng Anh, hãy dùng bút chì gạch nhẹ các ô bị loại trừ (✗) ngay trên bảng để mắt không phải nhớ nhẩm quá nhiều dữ kiện.'},
      {place: 'school', q: 'Khi thấy câu hỏi tiếng Anh hỏi “How many valid codes/schedules are there?”, luôn tự kiểm tra xem thứ tự (AB vs BA) có được tính là hai cách khác nhau hay không.'}
    ]
  },

  // =========================================================================
  // TIẾNG ANH LỚP 8 (EN08T01 – EN08T06 · CHUẨN B1)
  // =========================================================================

  'EN08T01': {
    pilotLayout: true,
    coreIdea: "Câu điều kiện loại 2 có thể diễn tả điều giả định khác với hiện tại. Dùng quá khứ đơn sau if và would với động từ nguyên thể ở phần kết quả.",
    imageWhy: "Trong If I had time, I would help, người nói đang hình dung mình có thời gian. Had ở đây diễn tả giả định hiện tại.",
    check: ["Điền gì vào If I … a bike, I would ride to school?", "Dùng had. Vế sau đã có would ride, còn vế if nói về điều kiện giả định."],
    applications: {
      math: [
        'Trọng tâm ngữ pháp lớp 8–9, chắc chắn xuất hiện trong đề thi vào lớp 10 (dạng chia động từ, chọn đáp án và viết lại câu từ thực tế hiện tại sang If loại 2).',
        'Rất hữu dụng trong Cambridge B1 Preliminary (PET) & IELTS Speaking Part 2–3 khi trả lời câu hỏi giả định (“What would you do if you won...?”) và đưa lời khuyên lịch sự (“If I were you...”).',
        'Bước đệm trực tiếp để lên Câu điều kiện loại 3 (EN09T03) và Câu điều kiện hỗn hợp ở Chuyên Anh.'
      ],
      realWorld: [
        'Đưa ra lời khuyên chân thành, lịch sự cho bạn bè bằng mẫu câu vàng “If I were you, I would...”.',
        'Trò chuyện sáng tạo về ước mơ, siêu năng lực, thiết kế sản phẩm tương lai hoặc thảo luận giải pháp cho vấn đề xã hội (“If cities had more bike lanes, traffic would be lighter”).',
        'Hiểu trọn vẹn lời bài hát, phim khoa học viễn tưởng và các cuộc phỏng vấn tiếng Anh đầy câu giả định.'
      ]
    },
    takeaways: [
      'Công thức chuẩn: If + S + V2/ed (to be → WERE cho mọi ngôi), S + would / could / might + V (nguyên mẫu).',
      'Phân biệt sắc nét Loại 1 vs Loại 2: Loại 1 (If it rains, I will stay home — có khả năng thật) vs Loại 2 (If I had wings, I would fly — trái với thực tế hiện tại!).',
      'Mẹo viết lại câu từ thực tế hiện tại sang If loại 2: (1) Đổi chiều Khẳng định ↔ Phủ định; (2) Lùi Hiện tại → Quá khứ đơn ở vế If và dùng would/could + V ở vế chính (vd: “I don’t have a map, so I can’t find it” → “If I had a map, I could find it”).',
      'Lỗi hay sai: đặt “would” vào ngay trong mệnh đề If (SAI: “If I would have time...” → ĐÚNG: “If I had time...”).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tưởng tượng em có thể biến phòng ngủ của mình thành bất cứ thứ gì: đặt 1 câu chuẩn Second Conditional bắt đầu bằng “If I could redesign my room, I would...”.'},
      {place: 'home', q: 'Nếu thú cưng nhà em (hoặc một đồ vật trong nhà) bỗng biết nói tiếng người, đặt 1 câu tiếng Anh vui: “If my dog/cat could talk, it would say...”.'},
      {place: 'home', q: 'Em muốn khuyên anh/chị/em ngủ sớm hơn trước kỳ thi: dùng ngay cấu trúc lịch sự “If I were you, I would go to bed before 10 p.m.”.'},
      {place: 'home', q: 'Nhìn một tình huống thật hiện tại (vd: “I don’t have enough time, so I can’t bake a cake today”) rồi tự chuyển nhanh nó sang câu điều kiện loại 2.'},
      {place: 'road', q: 'Khi thấy đường phố kẹt xe hoặc ít bóng cây, đặt 1 câu giả định bằng tiếng Anh: “If there were more trees along this street, it would be much cooler.”'},
      {place: 'road', q: 'Đi ngang qua một cửa hàng đồ công nghệ hay sân bay, tự hỏi mình bằng tiếng Anh: “If I won a free plane ticket anywhere, where would I go?” rồi tự trả lời tròn câu.'},
      {place: 'road', q: 'Nếu được chọn một siêu năng lực giúp em đi học không bao giờ trễ, nói ngay 1 câu dùng “If I had the power to..., I would...”.'},
      {place: 'school', q: 'Giờ ra chơi, hỏi 2 người bạn câu “If you were the school principal for one day, what would you change?” và nghe xem các bạn có dùng đúng “would + V” không.'},
      {place: 'school', q: 'Trong bài tập viết lại câu ở lớp, nhớ kiểm tra xem câu gốc ở thì HIỆN TẠI (dùng loại 2) hay QUÁ KHỨ (lên lớp 9 sẽ dùng loại 3) trước khi chia động từ.'},
      {place: 'school', q: 'Rà lại câu viết của mình để chắc chắn trong vế đứng ngay sau “If” KHÔNG có bóng dáng của chữ “would”!' }
    ]
  },

  'EN08T02': {
    pilotLayout: true,
    coreIdea: "Although và despite đều có thể nêu điều trái với kết quả mong đợi. Cấu trúc theo sau hai từ này khác nhau.",
    imageWhy: "Although it rained có chủ ngữ it và động từ rained. Despite the rain dùng cụm danh từ. Cả hai có thể đi trước we played.",
    check: ["Đổi Although it was cold sang cụm với despite thế nào?", "Dùng Despite the cold. The cold là cụm danh từ diễn tả cái lạnh."],
    applications: {
      math: [
        'Một trong những dạng câu viết lại câu (Sentence Transformation) xuất hiện NHIỀU NHẤT trong đề kiểm tra lớp 8–9, đề thi vào lớp 10 và đề Chuyên Anh.',
        'Nâng cấp rõ rệt điểm Liên kết mạch lạc (Coherence & Cohesion) trong bài viết luận B1 PET và IELTS Writing Task 2.',
        '“Although it rained heavily, we played.” Để bắt đầu bằng Despite, em có thể viết “Despite the heavy rain, we played.”'
      ],
      realWorld: [
        'Trình bày ý kiến sắc sảo, đa chiều khi tranh luận hoặc thuyết trình tiếng Anh (thừa nhận mặt khó khăn nhưng vẫn bảo vệ quan điểm chính).',
        'Đọc báo chí, đánh giá sản phẩm (review phim, điện thoại, sách) nơi tác giả liên tục khen – chê đối lập nhau.',
        'Kể về nỗ lực vượt khó của bản thân trong bài tự giới thiệu hay hồ sơ học bổng bằng tiếng Anh.'
      ]
    },
    takeaways: [
      'Nhóm đi với MỆNH ĐỀ (S + V): Although / Though / Even though + S + V, S + V.',
      'Nhóm đi với CỤM DANH TỪ / V-ING: Despite / In spite of + Noun phrase / V-ing (HOẶC dùng công thức cứu cánh “Despite / In spite of the fact that + S + V”).',
      'Điều CẤM KỴ số 1: KHÔNG BAO GIỜ dùng “Although ... BUT ...” trong cùng một câu tiếng Anh (chỉ chọn MỘT trong hai: hoặc Although ở đầu, hoặc But ở giữa!).',
      'Ba cách đổi nhanh mệnh đề sau Although sang cụm danh từ sau Despite: (1) Cùng chủ ngữ → đổi động từ thành V-ing; (2) S + be + adj → tính từ sở hữu + danh từ (his tiredness); (3) It + V + adv → the + adj + N (the heavy rain).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tối qua dù mệt nhưng em vẫn học xong bài: hãy nói thành 2 phiên bản song song — một câu dùng “Although I was tired,...” và một câu dùng “Despite being tired,...”.'},
      {place: 'home', q: 'Nhận xét về một bộ phim hoặc món ăn ở nhà có điểm đối lập (ví dụ hơi cay nhưng rất ngon) dùng “Even though...” rồi chuyển sang “In spite of...”.'},
      {place: 'home', q: 'Tự kiểm tra câu sai kinh điển người Việt hay mắc: “Although it is expensive, but I like it” — bỏ từ nào đi để câu thành chuẩn 100%?'},
      {place: 'home', q: 'Đặt 1 câu tự hào về một thành viên trong gia đình dùng “Despite the busy schedule, my mom/dad always...”.'},
      {place: 'road', q: 'Nếu hôm nay trời nắng gắt hay mưa to mà mọi người vẫn tập thể dục ở công viên, diễn đạt bằng cả “Although it was raining heavily” lẫn “Despite the heavy rain”.'},
      {place: 'road', q: 'Nhìn một quán ăn nhỏ bình dân nhưng cực đông khách trên phố: đặt 1 câu tương phản dùng “In spite of its small size, ...”.'},
      {place: 'road', q: 'Khi gặp kẹt xe nhưng em vẫn tới nơi đúng giờ, tập đặt câu: “Despite the heavy traffic, we arrived on time.”'},
      {place: 'school', q: 'Khi làm bài điền từ Although vs Despite ở lớp, đừng dịch nghĩa vội — chỉ cần nhìn 3 từ ngay sau chỗ trống xem có ĐỘNG TỪ CHIA THÌ không: có → Although, không → Despite!'},
      {place: 'school', q: 'Chú ý viết chính xác hai cụm rất hay bị gõ nhầm: DESPITE (KHÔNG có chữ “of” phía sau!) và IN SPITE OF (phải có đủ 3 từ có “of”!).'},
      {place: 'school', q: 'Trong bài viết đoạn văn tiếng Anh ở lớp, thử nâng cấp một câu ghép dùng “but” đơn giản thành câu phức dùng “Although” hoặc “Despite” để câu văn sang hẳn lên.'}
    ]
  },

  'EN08T03': {
    pilotLayout: true,
    coreIdea: "Động từ đứng trước có thể quyết định dùng dạng -ing hay to đi với động từ nguyên thể. Một số động từ đổi nghĩa khi đổi dạng sau chúng.",
    imageWhy: "So sánh I enjoy reading với I want to read. Enjoy đi với reading, còn want đi với to read.",
    check: ["I stopped reading khác I stopped to read thế nào?", "Câu đầu nghĩa là tôi ngừng đọc. Câu sau nghĩa là tôi dừng việc đang làm để đọc."],
    applications: {
      math: [
        'Mảng ngữ pháp xương sống lớp 8–9: xuất hiện đều đặn trong câu trắc nghiệm, chia dạng động từ và viết lại câu thi vào lớp 10 & B1 PET.',
        'Các động từ đổi nghĩa (stop doing vs stop to do, remember doing vs remember to do, try doing vs try to do) là “bẫy vàng” đặc sản của đề thi Chuyên Anh.',
        'Trong “Learning English takes patience”, cả cụm Learning English làm chủ ngữ. Em thay bằng Learning French để nói về việc học tiếng Pháp.'
      ],
      realWorld: [
        'Kể về sở thích, thói quen, kế hoạch và lời đề nghị hằng ngày bằng tiếng Anh chuẩn xác (“I enjoy listening to podcasts”, “She suggested going by bike”, “We decided to join the club”).',
        'Hiểu đúng ý người nói khi họ bảo “Stop talking” (ngừng nói chuyện đi) khác hẳn “Stop to talk” (dừng bước lại để nói chuyện)!',
        'Tránh lỗi sai rất phổ biến của người học Việt Nam như nói “I enjoy to play” hay “I look forward to see you” (đúng phải là “to seeing you”!).'
      ]
    },
    takeaways: [
      'Nhóm lõi đi với V-ING: enjoy, avoid, mind, suggest, finish, practice, keep, deny, consider, can’t stand + V-ing; và MỌI GIỚI TỪ (in, on, at, about, without, look forward to...) luôn kéo theo V-ing.',
      'Nhóm lõi đi với TO-V: decide, refuse, manage, afford, hope, promise, expect, plan, agree, pretend, seem + to-V.',
      'Bộ tứ đổi nghĩa phải thuộc nằm lòng: STOP + V-ing (bỏ hẳn việc đang làm) ≠ STOP + to-V (dừng việc khác lại để làm việc này); REMEMBER/FORGET + V-ing (nhớ/quên chuyện ĐÃ làm) ≠ + to-V (nhớ/quên việc PHẢI làm).',
      'Cẩn thận bẫy “to” là giới từ: look forward to, be used to, get used to, object to đều đi với V-ING chứ không phải V nguyên mẫu!'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đặt 2 câu về thói quen tối nay ở nhà: một câu dùng “I enjoy + V-ing” (việc em thích) và một câu dùng “I always avoid + V-ing” (việc em hay né).'},
      {place: 'home', q: 'Phân biệt ngay bằng tình huống thực tế ở nhà: “Remember to lock the door” (nhắc trước khi đi) khác gì với “I remember locking the door” (nhớ lại chuyện đã khóa rồi)?'},
      {place: 'home', q: 'Khi muốn đề xuất cả nhà cuối tuần đi công viên hay ăn phở, nói đúng mẫu “I suggest going to...” (tuyệt đối không nói “I suggest to go”!).'},
      {place: 'home', q: 'Nhìn một món đồ chơi hoặc thiết bị đắt tiền, đặt câu dùng “afford + to-V”: “I can’t afford to buy that right now, so I decided to save money.”'},
      {place: 'road', q: 'Đang đi bộ ngoài đường mà dừng chân ghé vào mua chai nước: câu đúng là “I stopped to buy water” hay “I stopped buying water”? Giải thích cho bạn đi cùng nghe!'},
      {place: 'road', q: 'Thấy một quán ăn mới mở, thử phân biệt “Try eating this dish” (ăn thử xem ngon không) với “Try to finish this giant bowl” (cố gắng ăn cho hết).'},
      {place: 'road', q: 'Khi muốn nhờ ai đó nhường chỗ hay mở cửa sổ lịch sự, tập dùng “Would you mind opening the window?” (nhớ mind + V-ing!).'},
      {place: 'school', q: 'Khi giáo viên nói “Please stop talking and start taking notes”, nhận diện ngay nghĩa của “stop + V-ing” là chấm dứt hành động đang làm.'},
      {place: 'school', q: 'Kể 1 thành tích nhỏ tuần này bằng mẫu “manage + to-V” (xoay xở làm được việc khó): “I managed to solve the hardest math problem on my own!”'},
      {place: 'school', q: 'Trước khi chốt đáp án bài chia V-ing / to-V trong bài kiểm tra, tự hỏi: từ đứng trước là giới từ (kể cả “look forward to”) hay động từ đổi nghĩa stop/remember/forget/try?'}
    ]
  },

  'EN08T04': {
    pilotLayout: true,
    coreIdea: "Với cụm động từ, đọc cả động từ lẫn từ đi kèm. Dựa vào tình huống để chọn nghĩa của cả cụm.",
    imageWhy: "Turn on the light nghĩa là bật đèn. Turn off the light nghĩa là tắt đèn. Chỉ đổi từ sau turn là hành động đã khác.",
    check: ["Trong câu “Turn off the light”, nếu thay the light bằng it thì em đặt it ở đâu? Em viết lại cả câu.", "Nói Turn it off. Đại từ it nằm giữa turn và off trong cụm này."],
    applications: {
      math: [
        'Trọng tâm từ vựng bắt buộc của Cambridge B1 Preliminary (PET), đề thi vào lớp 10 và là phần ăn điểm phân hóa bậc nhất trong đề thi HSG & Chuyên Anh.',
        'Xuất hiện liên tục trong bài đồng nghĩa – trái nghĩa (Synonyms/Antonyms), điền từ đoạn văn (Cloze) và viết lại câu (vd: postpone = put off, cancel = call off).',
        'Rất quan trọng để đạt điểm cao IELTS Speaking (tiêu chí Lexical Resource yêu cầu sử dụng tự nhiên các phrasal verbs thông dụng).'
      ],
      realWorld: [
        'Xem phim Mỹ/Anh, YouTube, nghe nhạc pop và chơi game tiếng Anh: người bản xứ dùng phrasal verbs trong giao tiếp hằng ngày nhiều gấp mấy lần động từ học thuật dài!',
        'Nói chuyện đời thường tự nhiên và ngắn gọn hơn: “turn off the light”, “run out of milk”, “get on well with”, “pick me up at 5”.',
        'Đọc các hướng dẫn công nghệ và phần mềm quen thuộc: log in, sign up, back up, shut down, set up.'
      ]
    },
    takeaways: [
      'Nhóm sinh hoạt – giao tiếp cốt lõi: turn on/off (bật/tắt), turn up/down (tăng/giảm âm lượng), look after (chăm sóc), look up (tra từ), get on well with (hòa thuận với), run out of (hết sạch).',
      'Nhóm siêu hay ra đề thi PET & vào 10: put off (= postpone: trì hoãn), call off (= cancel: hủy bỏ), give up (từ bỏ), take off (cất cánh / cởi đồ), break down (hỏng hóc), come across (tình cờ gặp), carry out (tiến hành).',
      'Quy tắc tách đại từ cực quan trọng: với phrasal verb tách được (turn off, pick up, put on), khi tân ngữ là ĐẠI TỪ (it, them, him) thì BẮT BUỘC kẹp ở giữa — ĐÚNG: “turn it off”, SAI: “turn off it”!',
      'Đừng học tách lẻ 50 cụm một lúc: luôn học mỗi cụm gắn với 1 câu ngữ cảnh thật liên quan đến chính cuộc sống của em.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mỗi lần ra khỏi phòng tắt quạt/đèn hay vặn nhỏ loa TV, em nhẩm đúng cụm tiếng Anh kèm đại từ kẹp giữa: “Turn it off!” và “Turn it down!”.'},
      {place: 'home', q: 'Mở tủ lạnh thấy hết sữa hoặc hộp bút hết mực: dùng ngay cụm “We’ve run out of milk!” hoặc “My pen ran out of ink!”.'},
      {place: 'home', q: 'Khi gặp một từ tiếng Anh lạ lúc đọc sách ở nhà, em tự nói “I need to look it up in the dictionary” (nhớ đặt “it” giữa look và up!).'},
      {place: 'home', q: 'Đặt 1 câu về mối quan hệ với anh/chị/em hoặc thú cưng ở nhà dùng “look after” hoặc “get on well with”.'},
      {place: 'road', q: 'Lúc chờ bố mẹ đến đón trước cổng trung tâm hay trường học, dùng đúng cụm “pick me up”: “My dad will pick me up at 5:30.”'},
      {place: 'road', q: 'Nếu đi ngoài đường thấy một chiếc xe bị chết máy bên lề, nhớ ngay cụm “break down”: “That motorbike broke down on the way.”'},
      {place: 'road', q: 'Khi tình cờ đi ngang qua một tiệm sách cũ hay gặp lại bạn cũ ngoài phố, dùng ngay cụm “come across” (quá khứ: came across) để kể lại.'},
      {place: 'school', q: 'Khi làm một bài Toán hóc búa muốn nản lòng, tự nhủ bằng tiếng Anh câu “Don’t give up! Keep going!” và nhớ nghĩa đối lập của give up vs keep on.'},
      {place: 'school', q: 'Nếu trận bóng đá của lớp bị hoãn sang tuần sau vì mưa, phân biệt ngay: hoãn lại dùng “put off”, còn hủy luôn dùng “call off”!'},
      {place: 'school', q: 'Lập một bảng nhỏ 5 cặp “Phrasal Verb ↔ Động từ trang trọng” (put off = postpone, find out = discover, carry out = conduct, take part in = participate in, look into = investigate) để ôn thi cực nhanh.'}
    ]
  },

  'EN08T05': {
    pilotLayout: true,
    coreIdea: "Một thông tin có thể kiểm tra bằng dữ liệu khác với ý kiến đánh giá. Khi gặp all, hãy tìm trường hợp trái với lời khẳng định.",
    imageWhy: "The room has six desks kiểm tra được bằng cách đếm. The room is lovely thể hiện cảm nhận của người nói.",
    check: ["Muốn bác bỏ All desks are new thì phải chỉ ra điều gì?", "Chỉ cần tìm một chiếc bàn thuộc nhóm đang xét mà đã cũ. Bàn ở phòng khác không giúp kiểm tra câu này."],
    applications: {
      math: [
        'Cốt lõi của dạng bài True / False / Not Given và câu hỏi thái độ tác giả (Author’s tone / attitude) trong đề thi IELTS Reading, PET và Chuyên Anh.',
        'Bạn nói “All the desks are new.” Chỉ cần chỉ ra một chiếc bàn cũ trong nhóm đang nói tới là đủ bác bỏ câu ấy.',
        '“Some students walk to school” cho biết có bạn đi bộ. Chỉ từ câu ấy, em chưa thể đổi some thành all.'
      ],
      realWorld: [
        'Tỉnh táo trước tin giả (fake news), quảng cáo phóng đại (“100% tốt nhất thế giới”) và các bình luận cảm tính trên mạng xã hội.',
        'Trình bày lập luận thuyết phục khi viết bài luận hoặc tranh biện (Debate) bằng tiếng Anh: dùng Fact làm bằng chứng để đỡ cho Opinion của mình.',
        'Đánh giá khách quan các bài review sản phẩm, review trường học hay phim ảnh trước khi đưa ra quyết định.'
      ]
    },
    takeaways: [
      'FACT (Sự thật/Dữ kiện): có thể kiểm chứng đúng hay sai bằng đo đạc, hồ sơ, thí nghiệm (vd: “Water boils at 100°C at sea level”, “Vietnam has 54 ethnic groups”).',
      'OPINION (Ý kiến cá nhân): thể hiện niềm tin, sở thích, đánh giá giá trị — thường đi kèm dấu hiệu: think, believe, feel, should, best, worst, delicious, boring, unfair.',
      'Nguyên tắc PHẢN VÍ DỤ (Counterexample): để chứng minh một mệnh đề “All A are B” là SAI, chỉ cần tìm ĐÚNG MỘT đối tượng thuộc A mà không có tính chất B (vd: “All birds can fly” → sai vì penguins/ostriches là chim nhưng không biết bay!).',
      'Bẫy hay gặp trong bài đọc: một Fact có thể là một sự thật SAI (vd: “Hanoi is in southern Vietnam” là một tuyên bố dạng dữ kiện sai — vẫn kiểm chứng được, khác với Opinion không có đúng/sai tuyệt đối!).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Nghe một câu quảng cáo trên TV hoặc YouTube tối nay: tách ra xem câu nào là FACT (ví dụ dung tích 500 ml, giá 20 000đ) và câu nào là OPINION (ví dụ “ngon nhất Việt Nam”).'},
      {place: 'home', q: 'Thử bác bỏ câu “All prime numbers are odd” (Mọi số nguyên tố đều là số lẻ) chỉ bằng đúng 1 phản ví dụ tiếng Anh: “That’s false because 2 is a prime number and it is even!”'},
      {place: 'home', q: 'Viết 1 Fact và 1 Opinion bằng tiếng Anh về môn thể thao hoặc ban nhạc yêu thích của em rồi nhờ người nhà phân loại xem có đúng không.'},
      {place: 'home', q: 'Khi thấy một bài đăng trên mạng khẳng định “Everyone loves this movie”, em nhớ ngay các từ tuyệt đối như “everyone/always” rất dễ bị đánh sập chỉ bằng 1 phản ví dụ.'},
      {place: 'road', q: 'Đọc bảng hiệu của một quán ăn ghi “Established in 1998 — Best Pho in Town”: nửa nào là Fact kiểm chứng được, nửa nào là Opinion?'},
      {place: 'road', q: 'Nếu ai đó nói “Every mammal lives on land” (Mọi động vật có vú đều sống trên cạn), em đưa ra phản ví dụ tiếng Anh nào ngay lập tức (whales / dolphins / bats)?'},
      {place: 'road', q: 'Quan sát hai bình luận đánh giá một quán trà sữa bằng tiếng Anh: “The cup has 500 ml” vs “It tastes too sweet” — câu nào là dữ kiện khách quan, câu nào là cảm nhận chủ quan?'},
      {place: 'school', q: 'Trong bài đọc hiểu Tiếng Anh ở lớp, mỗi khi thấy đáp án trắc nghiệm có các từ cực đoan (always, never, all, completely), hãy dừng lại kiểm tra kỹ bài gốc xem có ngoại lệ nào không!'},
      {place: 'school', q: 'Khi tranh biện tiếng Anh trong câu lạc bộ, hãy tập nối Opinion với Fact bằng “because”: nêu quan điểm rồi bồi thêm ít nhất 1 dữ kiện kiểm chứng được.'},
      {place: 'school', q: 'Đố bạn cùng bàn tìm 1 phản ví dụ bằng tiếng Anh bác bỏ câu “Every rectangle is a square” hoặc “All months have 31 days”.'}
    ]
  },

  'EN08T06': {
    pilotLayout: true,
    coreIdea: "Khi đếm những người thuộc nhóm A hoặc B, người ở cả hai nhóm có thể bị đếm hai lần. Từ both cho biết phần chung.",
    imageWhy: "Tám bạn chơi cờ và năm bạn bơi. Hai bạn làm cả hai việc. Tổng số bạn tham gia ít nhất một hoạt động là 8 + 5 − 2 = 11.",
    check: ["Có 8 bạn chơi cờ, 5 bạn bơi, trong đó 2 bạn vừa chơi cờ vừa bơi. Nếu đề hỏi “How many play chess only?”, em đếm được mấy bạn?", "Lấy 8 bạn chơi cờ trừ 2 bạn cũng bơi. Còn 6 bạn chỉ chơi cờ."],
    applications: {
      math: [
        'Xuất hiện cực kỳ thường xuyên trong các kỳ thi Toán Tiếng Anh (SASMO, AMC 8, Kangaroo, TIMO) và bài toán tư duy tuyển sinh các trường song ngữ, Chuyên Anh/Toán.',
        'Mở đường trực tiếp cho lý thuyết Tập hợp (Toán 10), Nguyên lý bù trừ và Quy tắc cộng – nhân tổ hợp ở bậc THPT.',
        'Củng cố kỹ năng đọc hiểu chi tiết các giới từ và lượng từ tiếng Anh (only, both, either...or, neither...nor, exactly, at least).'
      ],
      realWorld: [
        'Phân tích khảo sát sở thích khách hàng hoặc học sinh (bao nhiêu bạn thích cả bóng đá lẫn bơi lội, bao nhiêu bạn chỉ thích 1 môn, bao nhiêu bạn không thích môn nào).',
        'Lọc dữ liệu trong tìm kiếm thông tin và lập trình (dùng toán tử AND = giao ∩, OR = hợp ∪, NOT = phần bù).',
        'Đếm số cách phối hợp thực đơn, lịch trình hoặc mã sản phẩm thỏa nhiều điều kiện cùng lúc.'
      ]
    },
    takeaways: [
      'Công thức bù trừ hai tập hợp: Total = |A| + |B| − |Both A and B| + |Neither| (phải TRỪ đi phần “both” vì đã bị cộng hai lần trong |A| và |B|!).',
      'Phân biệt sống còn giữa “A” và “ONLY A”: “15 students play football” là CẢ vòng tròn A (gồm cả người chơi thêm môn khác), còn “15 students play ONLY football” chỉ là phần trăng khuyết bên trái không chứa phần giao!',
      'Quy tắc vẽ sơ đồ Venn chuẩn 100%: luôn điền con số ở VÙNG GIAO TRUNG TÂM (Both) TRƯỚC TIÊN, rồi lấy tổng từng vòng trừ đi phần giao để ra các vùng “Only”.',
      'Với bài đếm trường hợp (Case Counting): chia thành các trường hợp RỜI NHAU (không chồng chéo) rồi cộng lại; với các bước nối tiếp nhau độc lập thì dùng quy tắc NHÂN.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Hỏi cả nhà ai thích ăn phở (A) và ai thích ăn bún bò (B): vẽ nhanh 2 vòng tròn Venn điền tên từng thành viên vào 4 vùng Only A, Both, Only B và Neither!'},
      {place: 'home', q: 'Trên giá sách có 12 quyển sách có hình minh họa và 8 quyển sách viết bằng tiếng Anh, trong đó có 5 quyển vừa tiếng Anh vừa có hình: có bao nhiêu quyển có ít nhất một trong hai đặc điểm đó?'},
      {place: 'home', q: 'Mở ứng dụng mua sắm hoặc thư viện phim. Khi chọn bộ lọc “Comedy AND Family”, kết quả ứng với vùng nào trên sơ đồ Venn (phần giao “Both” hay toàn bộ hai vòng)?'},
      {place: 'home', q: 'Tạo một thực đơn bữa sáng có 3 món ăn và 2 loại nước uống (hoặc không uống): đếm tổng số cách chọn 1 món và tối đa 1 loại nước bằng quy tắc nhân.'},
      {place: 'road', q: 'Khảo sát 30 khách ở quán cà phê: 18 người gọi đồ uống, 14 người gọi bánh, 6 người gọi cả hai — tính nhanh xem có bao nhiêu người không gọi cả hai (hoặc kiểm tra tổng).'},
      {place: 'road', q: 'Đọc biển phân loại xe trên một tuyến phố: “Buses and taxis ONLY” — từ “only” giới hạn tập hợp các phương tiện được đi vào làn đó chặt chẽ thế nào?'},
      {place: 'road', q: 'Trong một nhóm du lịch có 20 người: 12 người nói được tiếng Anh, 10 người nói được tiếng Pháp, ai cũng nói ít nhất 1 trong 2 thứ tiếng — dùng Venn tính ngay mấy người nói được cả hai!'},
      {place: 'school', q: 'Khảo sát nhanh tổ em xem mấy bạn thích Toán, mấy bạn thích Tiếng Anh và mấy bạn thích cả hai: viết lại kết quả thành 1 bài toán ngắn hoàn toàn bằng tiếng Anh để đố tổ khác.'},
      {place: 'school', q: 'Khi đọc đề tiếng Anh thấy câu “25 students joined the Music club, including 8 who also joined Art”, gạch chân từ “including” để biết số 25 đã chứa sẵn 8 bạn (vậy Only Music = 25 − 8 = 17)!'},
      {place: 'school', q: 'Với bài đếm số có 2 chữ số khác nhau thỏa điều kiện “even and greater than 30”, hãy chia rõ 2 trường hợp theo chữ số hàng đơn vị (hoặc hàng chục) để đếm gọn không bao giờ sót.'}
    ]
  },

  // =========================================================================
  // TIẾNG ANH LỚP 9 (EN09T01 – EN09T06 · CHUẨN B1+)
  // =========================================================================

  'EN09T01': {
    pilotLayout: true,
    coreIdea: "Khi đưa một số cụm phủ định hoặc hạn định như never lên đầu câu để nhấn mạnh, đặt trợ động từ trước chủ ngữ.",
    imageWhy: "I have never seen it chuyển thành Never have I seen it. Have lên trước I, còn seen giữ nguyên dạng.",
    check: ["Nếu câu gốc là I rarely eat out thì đảo thế nào?", "Rarely do I eat out. Thêm do trước I vì câu hiện tại đơn ban đầu không có trợ động từ."],
    applications: {
      math: [
        'Trọng tâm SỐ MỘT trong phần Viết lại câu (Sentence Transformation) của hầu hết các đề thi tuyển sinh vào lớp 10 Chuyên Anh (Ams, CNN, Chuyên Sư phạm, Lê Hồng Phong...).',
        'Cực kỳ giá trị để đẩy điểm tiêu chí Grammatical Range & Accuracy lên band 7.0+ trong IELTS Writing và Cambridge B2 First (FCE).',
        '“I rarely go out” ở hiện tại đơn. Đưa Rarely lên đầu, em viết “Rarely do I go out.” Nếu câu gốc dùng went thì em dùng did và đổi went về go.'
      ],
      realWorld: [
        'Tạo hiệu ứng nhấn mạnh đầy cảm xúc trong bài diễn thuyết, bài viết báo chí, bài luận xin học bổng hay lời kể chuyện giàu kịch tính.',
        'Hiểu trọn sắc thái nhấn mạnh trong tiểu thuyết, tin tức quốc tế (BBC, The Economist) và các bài phát biểu nổi tiếng (“Never have so many owed so much to so few”).',
        'Viết câu chuyện kể sự kiện xảy ra dồn dập sát nút nhau thật ấn tượng bằng “No sooner had... than...” hoặc “Hardly had... when...”.'
      ]
    },
    takeaways: [
      'Công thức xương sống: [Trạng từ phủ định/giới hạn] + Trợ động từ (do/does/did/have/had/modal) + S + V (đưa động từ chính về dạng phù hợp, không chia 2 lần!).',
      'Hai cặp “vừa mới... thì đã...” tuyệt đối không được tráo đuôi: HARDLY / SCARCELY + had + S + V3 + WHEN + S + V2; NO SOONER + had + S + V3 + THAN + S + V2.',
      'Nhóm NOT ONLY & NEVER/RARELY/SELDOM: “Not only did she win the prize, but she also broke the record” (chỉ đảo ở vế đứng ngay sau Not only!).',
      'Bẫy kinh điển với ONLY AFTER / ONLY WHEN / ONLY IF: KHÔNG đảo ngữ ngay ở mệnh đề phụ đi theo Only, mà phải đảo ở MỆNH ĐỀ CHÍNH phía sau (vd: “Only after he left did I realize the truth”).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở đầu một câu cảm thán về món ăn ngon nhất em từng nếm bằng đảo ngữ với Never: “Never have I tasted such delicious ... before!”'},
      {place: 'home', q: 'Kể lại khoảnh khắc vừa đặt lưng xuống giường (hoặc vừa mở sách) thì có chuyện xảy ra bằng cặp vàng: “No sooner had I ... than ...” (kiểm tra dùng THAN chứ không phải WHEN!).'},
      {place: 'home', q: 'Khen một người thân trong gia đình giỏi hai việc cùng lúc bằng “Not only + trợ động từ + S + V, but ... also ...” (vd: “Not only does my mom cook well, but she also plays badminton”).'},
      {place: 'home', q: 'Tự sửa lỗi kinh điển trong câu: “Never I have seen a bigger rainbow” → đảo trợ động từ “have” ra trước “I” thành gì?'},
      {place: 'road', q: 'Nếu em vừa bước chân ra khỏi nhà thì trời đổ mưa rào, thử nói thành 2 phiên bản: “Hardly had I stepped outside when it rained” và “No sooner had I stepped outside than it rained”.'},
      {place: 'road', q: 'Nhìn một cảnh đẹp ấn tượng hay một màn trình diễn xuất sắc ngoài phố, thốt lên 1 câu dùng “Rarely have I seen...”.'},
      {place: 'road', q: 'Viết 1 câu cảnh báo an toàn giao thông kiểu trang trọng bằng “Under no circumstances should you cross a red light”.'},
      {place: 'school', q: 'Gặp câu viết lại đề thi Chuyên Anh bắt đầu bằng “Only after finishing the exam...”, gạch chân ngay mệnh đề chính phía sau để nhớ đảo ngữ ở vế sau (“...did I notice the mistake”).'},
      {place: 'school', q: 'Khi đảo ngữ với động từ thường ở Quá khứ đơn (như “He rarely spoke”), nhớ mượn DID và trả động từ chính về nguyên mẫu: “Rarely did he speak” (tuyệt đối không viết “did he spoke”!).'},
      {place: 'school', q: 'Tạo bộ thẻ ghi nhớ 5 cụm đảo ngữ ruột cho kỳ thi vào 10: Never / Rarely / Not only...but also / No sooner...than / Only after.'}
    ]
  },

  'EN09T02': {
    pilotLayout: true,
    coreIdea: "Muốn biến đổi từ đúng, hãy xác định loại từ cần điền rồi kiểm tra nghĩa trong ngữ cảnh. Chú ý cả tiền tố phủ định.",
    imageWhy: "Rely là động từ. Reliable là tính từ nghĩa là đáng tin cậy. Reliability là danh từ chỉ độ tin cậy.",
    check: ["Trong a … service, nên chọn reliable hay reliability để tả dịch vụ đáng tin?", "Dùng a reliable service. Tính từ reliable bổ nghĩa cho danh từ service."],
    applications: {
      math: [
        'Chiếm nguyên một phần thi riêng (Word Formation, 5–10 câu) bắt buộc trong đề thi HSG Tiếng Anh, đề thi vào lớp 10 Chuyên Anh và Cambridge B2 First (Use of English Part 3).',
        'Giúp tăng tốc vốn từ vựng đọc hiểu lên gấp 4–5 lần để chinh phục bài đọc học thuật IELTS và kỳ thi tuyển sinh THPT.',
        '“A reliable service” cần tính từ reliable để tả dịch vụ. Khi nói về độ tin cậy của dịch vụ, em dùng danh từ trong “the reliability of the service”.'
      ],
      realWorld: [
        'Đoán được ngay nghĩa của hàng nghìn từ tiếng Anh dài lạ mắt trong sách khoa học, báo quốc tế và hợp đồng mà không cần tra từ điển liên tục.',
        'Viết bài luận tiếng Anh đa dạng, tránh lặp lại một từ đơn giản nhiều lần bằng cách linh hoạt chuyển đổi danh từ hóa và tính từ học thuật.',
        'Hiểu chính xác sắc thái trái nghĩa trong các thông báo, điều khoản (illegal, irresponsible, unavailable, dissatisfaction).'
      ]
    },
    takeaways: [
      'Quy trình 3 bước làm bài Word Form không sót bẫy: (1) Xác định LOẠI TỪ cần điền (N, V, Adj, Adv); (2) Kiểm tra NGHĨA khẳng định hay PHỦ ĐỊNH của cả câu (rất hay bẫy tiền tố un-/in-/dis-!); (3) Nếu là Danh từ kiểm tra số ít/số nhiều, nếu là Động từ kiểm tra chia thì/V-ing/V3.',
      'Mẹo chọn tiền tố phủ định siêu nhạy: IM- đi trước m, p (impossible, impatient, immoral); IL- đi trước l (illegal, illogical); IR- đi trước r (irregular, irresponsible).',
      'Hậu tố nhận diện nhanh: Danh từ (-tion/-sion, -ity, -ment, -ness, -ance/-ence); Tính từ (-able/-ible, -ive, -ous, -al, -ful/-less); Động từ (-ize/-ise, -ify, -en); Trạng từ (-ly).',
      'Cẩn thận các từ biến đổi chính tả bất quy tắc hay ra đề Chuyên Anh: explain → explanation (mất chữ i), pronounce → pronunciation, vary → variety, broad → broaden, deep → depth.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Bắt đầu từ động từ “create” (tạo ra). Em thử dùng “creation” để gọi tên sản phẩm và “creative” để tả một người có nhiều ý tưởng. Từ nào trong nhóm là danh từ, từ nào là tính từ?'},
      {place: 'home', q: 'Tìm trên nhãn sản phẩm, hộp thuốc hoặc ứng dụng điện thoại 3 từ tiếng Anh có tiền tố phủ định (như unavailable, disconnect, waterproof, rechargeable) và tách từng mảnh tiền tố – gốc – hậu tố.'},
      {place: 'home', q: 'Áp dụng quy tắc m/p/l/r đọc ngay từ trái nghĩa của 4 tính từ: polite, legal, regular, responsible (impolite, illegal, irregular, irresponsible).'},
      {place: 'home', q: 'Kiểm tra cặp từ dễ viết sai chính tả nhất: danh từ của “explain” là gì và danh từ của “pronounce” là gì (nhớ bỏ chữ o/i thừa!).'},
      {place: 'road', q: 'Thấy một biển báo tiếng Anh như “Unauthorized parking is illegal” hoặc “Information desk”, nhận diện ngay hậu tố -tion và các tiền tố un-, il-.'},
      {place: 'road', q: 'Khi thấy một tình huống bất tiện hay không đáng tin cậy ngoài đời, thử đặt nhanh 1 câu dùng đúng tính từ phủ định: “inconvenient”, “unreliable” hoặc “uncomfortable”.'},
      {place: 'road', q: 'Đọc tên một tổ chức, phòng khám hoặc bảng hiệu bằng tiếng Anh trên phố có đuôi -ity, -ment, -ive (như Creativity, Development, Active) để ôn loại từ tự nhiên.'},
      {place: 'school', q: 'Trong đề thi Word Formation, sau khi biến đổi xong từ loại (ví dụ COMFORT → comfortable), luôn đọc lại trọn câu 1 lần nữa xem nghĩa cần “comfortable” hay “uncomfortable”!' },
      {place: 'school', q: 'Khi thấy chỗ trống đứng sau “many / several / a variety of” và từ gợi ý cần biến thành danh từ, dừng 1 giây kiểm tra xem có cần thêm “-s / -es” số nhiều không.'},
      {place: 'school', q: 'Lập một “bảng họ hàng từ” cuối vở cho 10 gốc từ siêu hay thi vào 10 (vary, decide, depend, environment, pollute, compete, succeed, attract, differ, impress).'}
    ]
  },

  'EN09T03': {
    pilotLayout: true,
    coreIdea: "Để nói điều tiếc nuối về quá khứ, dùng wish với had và quá khứ phân từ. Trong câu điều kiện loại 3, kết quả giả định thường dùng would have và quá khứ phân từ.",
    imageWhy: "I missed the bus kể điều đã xảy ra. I wish I had left earlier cho biết người nói tiếc vì đã không đi sớm hơn.",
    check: ["Một người nói “I missed the bus. I wish I had left earlier.” Người ấy thật sự đã đi sớm hơn hay chỉ ước mình đã làm vậy?", "Không. Had left ở đây nằm sau wish, thể hiện điều người nói mong đã xảy ra."],
    applications: {
      math: [
        'Trọng tâm ngữ pháp lớp 9 và đề thi vào lớp 10 (đặc biệt là Chuyên Anh): chuyên ra dạng viết lại câu từ tình huống quá khứ (“Because he didn’t study hard, he failed”) sang If loại 3 hoặc Wish/If only.',
        'Rất hữu ích cho IELTS Speaking & Writing khi phân tích nguyên nhân – hậu quả lịch sử hoặc rút kinh nghiệm từ một sự việc đã qua.',
        'Mở đường trực tiếp cho Câu điều kiện hỗn hợp (Mixed Conditional: nguyên nhân quá khứ → hậu quả hiện tại) và đảo ngữ loại 3 (“Had I known...”) ở trình độ B2–C1.'
      ],
      realWorld: [
        'Bày tỏ sự hối tiếc chân thành hoặc tự rút kinh nghiệm sau một trận đấu, bài kiểm tra hay chuyến đi (“I wish I had checked the weather before leaving”, “If we had left earlier, we wouldn’t have missed the train”).',
        'Thảo luận các giả thiết lịch sử, khoa học hay thể thao (“If the goalkeeper hadn’t slipped, our team would have won”).',
        'Hiểu sâu cảm xúc nhân vật trong phim, tiểu thuyết và bài hát tiếng Anh khi họ hồi tưởng quá khứ.'
      ]
    },
    takeaways: [
      'Câu điều kiện loại 3 (trái với QUÁ KHỨ): If + S + had + V3/ed, S + would / could / might + have + V3/ed.',
      'Câu ước quá khứ (tiếc nuối chuyện ĐÃ qua): S + wish(es) / If only + S + had (not) + V3/ed (khác với ước hiện tại: wish + V2/ed / were!).',
      'Quy tắc chuyển câu quá khứ sang If loại 3 hoặc Wish quá khứ: luôn ĐẢO NGƯỢC Khẳng định ↔ Phủ định (vd: “I forgot my umbrella” → “I wish I hadn’t forgotten my umbrella”).',
      'Nâng cấp Chuyên Anh: Đảo ngữ loại 3 bỏ “If” đưa “Had” lên đầu: “Had I known about the traffic, I would have taken the metro!”'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Nhớ một việc nhỏ tuần qua em ước mình đã làm khác đi (như đi ngủ sớm hơn hay sạc pin điện thoại): nói ngay 1 câu dùng “I wish I had...”.'},
      {place: 'home', q: 'Chuyển sự việc “Yesterday I stayed up too late, so I felt sleepy this morning” sang câu điều kiện loại 3 trọn vẹn (nhớ đảo khẳng định → phủ định và dùng had V3 + would have V3!).'},
      {place: 'home', q: 'So sánh 2 câu ước sau cho người nhà nghe sự khác biệt: “I wish I knew her phone number” (bây giờ không biết) vs “I wish I had known her phone number yesterday” (hôm qua đã không biết).'},
      {place: 'home', q: 'Xem lại một sai lầm hài hước khi nấu ăn hay chơi game và diễn đạt bằng “If only I hadn’t...!” (nhấn mạnh hơn cả “I wish”).'},
      {place: 'road', q: 'Nhớ một lần bị kẹt xe hoặc lỡ chuyến xe buýt ngoài đường: đặt 1 câu loại 3 bắt đầu bằng “If we had left ten minutes earlier, we would have...”.'},
      {place: 'road', q: 'Nếu từng đi du lịch đến một nơi đẹp mà quên mang máy ảnh hoặc áo khoác, kể lại nỗi tiếc nuối đó bằng cả “I wish...” và “If I had brought...”.'},
      {place: 'road', q: 'Nghe một câu bình luận bóng đá kiểu “If he had passed the ball, they would have scored!” — nhận ra ngay vì sao đây là câu điều kiện loại 3 chứ không phải loại 2.'},
      {place: 'school', q: 'Sau một bài kiểm tra lỡ sai 1 câu bất cẩn, tự rút kinh nghiệm bằng tiếng Anh: “If I had double-checked my calculations, I would have gotten full marks!”'},
      {place: 'school', q: 'Khi làm bài viết lại câu Wish/If trong đề ôn vào 10, luôn gạch chân ĐỘNG TỪ GỐC để kiểm xem câu gốc ở HIỆN TẠI (loại 2 / wish V2) hay QUÁ KHỨ (loại 3 / wish had V3).'},
      {place: 'school', q: 'Thử viết nâng cao câu “If she had listened to the advice, she wouldn’t have made that mistake” bằng đảo ngữ bỏ If: “Had she listened to the advice,...”.'}
    ]
  },

  'EN09T04': {
    pilotLayout: true,
    coreIdea: "Với only, hãy tìm điều kiện bắt buộc. Người thiếu điều kiện ấy không được phép làm việc nêu trong câu. Người đủ điều kiện có thể còn cần điều kiện khác.",
    imageWhy: "Only members may enter có nghĩa là ai được phép vào cũng phải là thành viên. Biết Mai không phải thành viên thì suy ra Mai không được phép vào.",
    check: ["Nội quy ghi “Only members may enter.” Biết Nam là thành viên đã đủ để khẳng định Nam chắc chắn được vào chưa?", "Chưa. Câu chỉ nêu điều kiện cần. Còn có thể có yêu cầu khác, chẳng hạn đặt chỗ trước."],
    applications: {
      math: [
        'Kỹ năng sống còn cho các câu hỏi Inference (suy luận), True/False/Not Given và Logical Deduction trong IELTS Reading, SAT, Chuyên Anh và thi đánh giá năng lực.',
        'Kết nối trực tiếp với mệnh đề kéo theo và mệnh đề phản đảo (P ⇒ Q ⇔ ¬Q ⇒ ¬P) sẽ học ngay chương 1 Toán lớp 10.',
        'Giúp tránh sạch các đáp án “nhiễu” có vẻ hợp lý theo cảm tính nhưng sai logic so với câu gốc trong bài đọc.'
      ],
      realWorld: [
        'Phát hiện ngay lập luận ngụy biện trong quảng cáo, tranh luận hoặc bình luận trên mạng xã hội (ví dụ: “Học sinh giỏi hay đọc sách” KHÔNG có nghĩa “Cứ đọc sách là chắc chắn thành học sinh giỏi”!).',
        'Đọc hiểu chính xác quy định bảo hành, luật thi đấu, điều kiện xét tuyển và thông báo học bổng bằng tiếng Anh.',
        'Ra quyết định sáng suốt trong giải quyết sự cố kỹ thuật hoặc y tế dựa trên dấu hiệu loại trừ (nếu không có B thì chắc chắn không thể có A).'
      ]
    },
    takeaways: [
      'Quy tắc Phản đảo (Contrapositive): “If A, then B” (A → B) LUÔN tương đương logic với “If NOT B, then NOT A” (¬B → ¬A).',
      'Hai ngụy biện phải tránh xa: (1) Ngụy biện đảo chiều (Converse): từ A → B suy ra B → A là SAI; (2) Ngụy biện đảo phủ định (Inverse): từ A → B suy ra ¬A → ¬B là SAI!',
      'Nhận diện các cách viết ẩn của A → B trong tiếng Anh: “All A are B”, “Every A is B”, “Whenever A happens, B happens”, “A only if B” (chú ý: “A only if B” cũng là A → B!).',
      'Khi phân tích câu hỏi suy luận tiếng Anh, hãy quy nhanh hai vế về ký hiệu A → B trên nháp để kiểm tra kết luận nào thực sự bắt buộc đúng.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Xét câu “If it rains, the yard gets wet” (A → B): nếu sáng nay em nhìn ra thấy sân KHÔ RÁO (¬B), em kết luận chắc chắn được điều gì? Còn nếu thấy sân ƯỚT (B), có chắc trời vừa mưa không (nhỡ bố vừa tưới cây!)?'},
      {place: 'home', q: 'Thử viết mệnh đề phản đảo bằng tiếng Anh cho câu: “If you forget to charge the tablet, it turns off” → “If the tablet didn’t turn off, you didn’t forget to charge it!”'},
      {place: 'home', q: 'Khi thấy câu “All squares are rectangles” (Square → Rectangle), kiểm tra xem ngược lại “All rectangles are squares” có đúng không — một ví dụ quá rõ cho ngụy biện đảo chiều!'},
      {place: 'home', q: 'Nếu quy định nhà em là “You can play video games ONLY IF you finish dinner” (Play → Finish dinner), thấy em trai đang chơi game thì suy ra điều gì chắc chắn đúng?'},
      {place: 'road', q: 'Đọc biển quy định “Members only: If you are a member, you receive a 10% discount”. Nếu một vị khách KHÔNG nhận được giảm giá 10%, em suy ra ngay người đó là thành viên hay không?'},
      {place: 'road', q: 'Nghe một quảng cáo nói “Every top runner wears brand X shoes”. Nếu em mua giày brand X, liệu có suy ra được em sẽ thành vận động viên hàng đầu không? Chỉ ra tên ngụy biện này!'},
      {place: 'road', q: 'Quan sát đèn tín hiệu: “If the traffic light is red, cars must stop”. Viết câu phản đảo tiếng Anh tương đương (nếu xe không phải dừng theo luật này thì đèn không thể đang đỏ).'},
      {place: 'school', q: 'Xét quy định “If a student scores at least 8.0, they pass the level”: bạn Nam trượt (¬B) thì suy ra điểm bạn Nam thế nào (¬A)? Còn nếu bạn Lan được 7.5 (¬A), liệu có thêm điều kiện thi lại không?'},
      {place: 'school', q: 'Trong bài đọc hiểu Tiếng Anh ôn vào 10, mỗi khi gặp câu hỏi “Which of the following MUST be true based on the rule?”, viết nhanh A → B và ¬B → ¬A ra góc nháp để không dính bẫy đáp án nhiễu.'},
      {place: 'school', q: 'Chơi trò đố logic 1 phút với bạn cùng bàn: mỗi bạn bịa 1 luật “If A, then B” rồi thách đối phương đọc nhanh câu phản đảo chuẩn xác bằng tiếng Anh.'}
    ]
  },

  'EN09T05': {
    pilotLayout: true,
    coreIdea: "Khi viết lại câu, giữ nguyên người hoặc vật được nói tới, thời điểm và mức độ chắc chắn của thông tin.",
    imageWhy: "People say he lives here có thể viết He is said to live here. Cả hai câu chỉ thuật lại điều người khác nói.",
    check: ["Nếu rút gọn “People say he lives here” thành “He lives here”, người nghe có còn biết đây là lời kể của người khác không?", "Không. Cách viết ấy bỏ mất ý “người ta nói”, khiến câu nghe như một lời xác nhận."],
    applications: {
      math: [
        'Phần thi chắc chắn xuất hiện (chiếm 1,5–2,5 điểm) trong cả đề thi vào lớp 10 đại trà lẫn đề thi Chuyên Anh và Cambridge B1 PET / B2 FCE.',
        'Kỹ năng paraphrase (diễn đạt lại câu bằng từ ngữ và cấu trúc khác) là năng lực SỐ MỘT để đạt điểm cao IELTS Writing & Reading.',
        'Thành ngữ thông dụng (piece of cake, under the weather, once in a blue moon, break a leg, cost an arm and a leg) là điểm nhấn quen thuộc trong đề HSG và Chuyên Anh.'
      ],
      realWorld: [
        'Diễn đạt ý phong phú khi viết email, thuyết trình, kể chuyện mà không bị lặp đi lặp lại một kiểu câu đơn giản.',
        'Hiểu ngay ý ngầm hóm hỉnh trong phim ảnh, podcast, truyện tranh tiếng Anh thay vì dịch nghĩa đen buồn cười của thành ngữ (như “break a leg” nghĩa là “chúc may mắn” chứ không phải “gãy chân”!).',
        'Kể về thói quen ngày nhỏ (used to), điều đã quen dần (be/get used to + V-ing) và tin đồn, thông tin báo chí (is believed to...).'
      ]
    },
    takeaways: [
      'Cặp mức độ kinh điển: SO + adj/adv + that ↔ SUCH + (a/an) + adj + N + that; TOO + adj + (for sb) + to V ↔ NOT + adj (trái nghĩa) + ENOUGH + (for sb) + to V.',
      'Phân biệt sống còn USED TO: S + used to + V (thói quen quá khứ, nay không còn) ≠ S + be/get used to + V-ing/N (đã/đang quen với việc gì đó).',
      'Bị động tường thuật (Passive Reporting): “People say that he is a genius” ↔ “It is said that he is a genius” ↔ “He is said to be a genius” (nếu việc xảy ra trước thì dùng “to have + V3”!).',
      'Học thành ngữ theo chủ đề và ngữ cảnh: piece of cake (dễ như ăn bánh), under the weather (hơi mệt/ốm), once in a blue moon (hiếm khi), hit the books (cày học chăm chỉ), cost an arm and a leg (đắt cắt cổ).'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cầm một chiếc hộp nặng hoặc cốc nước quá nóng ở nhà và diễn đạt cùng một ý theo 3 cách: “too hot to drink”, “not cool enough to drink” và “so hot that I can’t drink it”!' },
      {place: 'home', q: 'Kể 1 thói quen hồi Tiểu học nay em không còn làm nữa bằng “I used to + V”, và 1 thói quen em đã quen rồi bằng “I’m used to + V-ing”.'},
      {place: 'home', q: 'Em vừa làm xong một bài và thấy bài ấy rất dễ. Em có thể nói “It was a piece of cake!” Khi muốn rủ bạn bắt đầu ôn bài, em nói “Time to hit the books!”'},
      {place: 'home', q: 'Nếu hôm nào thấy hơi uể oải mệt nhẹ, tập nói câu tự nhiên như người bản xứ: “I’m feeling a bit under the weather today.”'},
      {place: 'road', q: 'Nhìn một chiếc điện thoại hay đôi giày siêu đắt trong tủ kính cửa hàng, thử miêu tả giá của nó bằng thành ngữ “It costs an arm and a leg!” hoặc cấu trúc “such an expensive phone that...”.'},
      {place: 'road', q: 'Khi đi ngang qua một ngôi nhà cổ hay món ăn truyền thống nổi tiếng, đặt 1 câu bị động tường thuật: “This restaurant is said to have the best bun cha in town.”'},
      {place: 'road', q: 'Một sự việc cực hiếm khi xảy ra (như trời có mưa đá hay cả nhà đi biển mùa đông): tập đặt 1 câu dùng “once in a blue moon”.'},
      {place: 'school', q: 'Trước khi bạn lên sân khấu thuyết trình hoặc bước vào phòng thi, chúc bạn bằng thành ngữ tiếng Anh cực ngầu “Break a leg!” và giải thích nghĩa thật của nó.'},
      {place: 'school', q: 'Khi làm bài chuyển đổi từ “so...that” sang “such...that”, luôn kiểm tra danh từ đếm được số ít đã có mạo từ “a/an” chưa (vd: “such a difficult test”, còn danh từ không đếm được như weather thì KHÔNG có a/an: “such bad weather”!).'},
      {place: 'school', q: 'Với câu viết lại dùng “too...to”, nhớ kiểm tra xem có cần thêm “for me / for him” và bỏ tân ngữ thừa ở cuối câu không (ĐÚNG: “The box is too heavy for me to lift”, KHÔNG thêm “it” ở cuối!).'}
    ]
  },

  'EN09T06': {
    pilotLayout: true,
    coreIdea: "Tách bước chọn vị trí và bước xếp người. Cụm no two adjacent nghĩa là không có hai người nào ngồi ở ghế liền nhau.",
    imageWhy: "Ba bạn ngồi trên năm ghế thành hàng, không ngồi cạnh nhau. Chỉ bộ ghế 1, 3, 5 có đủ hai khoảng trống để tách ba bạn.",
    check: ["Có 3 bạn khác nhau ngồi vào các ghế số 1, 3 và 5. Nếu đã chọn xong ba ghế, còn bao nhiêu cách phân chỗ cho ba bạn?", "Ghế 1 có 3 cách chọn người. Ghế 3 còn 2 cách và ghế 5 còn 1 cách. Vậy có 3 × 2 × 1 = 6 cách ngồi."],
    applications: {
      math: [
        'Trực tiếp phục vụ câu hỏi tư duy logic nâng cao trong kỳ thi tuyển sinh vào lớp 10 trường chuyên/song ngữ, kỳ thi Đánh giá năng lực và Toán Tiếng Anh (AMC 8/10, SASMO, Kangaroo).',
        'Cầu nối mượt mà lên chương Tổ hợp – Hoán vị – Chỉnh hợp – Xác suất (Toán 10–11) và bài tập tư duy thuật toán trong Tin học.',
        'Trên hàng ghế đánh số từ 1 đến 5, ghế 2 và 3 ở cạnh nhau. Nếu đề yêu cầu “non-adjacent seats”, em có thể chọn ghế 2 và 4.'
      ],
      realWorld: [
        'Sắp xếp lịch thi cuối kỳ cho các môn sao cho hai môn nặng (như Toán và Tiếng Anh) không rơi vào hai buổi liên tiếp nhau.',
        'Sắp chỗ ngồi hội trường, tiệc gia đình hoặc xếp ca trực cho nhóm bạn sao cho đáp ứng đủ mọi yêu cầu ưu tiên và tránh xung đột.',
        'Kiểm thử phần mềm (test cases): kỹ sư phải xét đủ mọi trường hợp biên để ứng dụng không bị sập khi người dùng nhập dữ liệu lạ.'
      ]
    },
    takeaways: [
      'Chiến thuật “phần bù” siêu gọn cho điều kiện KHÔNG kề nhau (not next to / non-adjacent): Số cách hợp lệ = (Tổng số cách xếp tự do) − (Số cách xếp hai đối tượng ĐỨNG CẠNH NHAU bằng cách buộc chúng thành 1 khối!).',
      'Chiến thuật “chèn khe” (Gap Method): muốn xếp k vật không có hai vật nào kề nhau, hãy xếp các vật còn lại trước rồi đặt k vật đó vào các khoảng trống ở giữa và hai đầu.',
      'Đọc chuẩn các từ khóa tiếng Anh quyết định đáp án: “consecutive / adjacent” (kề nhau), “non-adjacent” (không kề nhau), “distinct” (phân biệt), “subset” (tập con — không quan tâm thứ tự!).',
      'Nguyên tắc vàng của Case Exhaustion (xét cạn trường hợp): chia trường hợp theo 1 tiêu chí cố định (vd: theo vị trí phần tử lớn nhất hoặc số phần tử của tập con) sao cho các trường hợp RỜI NHAU hoàn toàn và phủ kín 100%.'
    ],
    lifeQuestions: [
      {place: 'home', q: 'Xếp 4 quyển sách khác nhau (Math, English, Physics, History) thành một hàng ngang trên kệ sao cho Math và English KHÔNG nằm cạnh nhau: dùng phần bù (24 − 12) tìm ngay kết quả!'},
      {place: 'home', q: 'Lên lịch ôn tập 2 ngày trong 5 ngày (Mon–Fri) sao cho hai ngày ôn KHÔNG liên tiếp nhau (“no two consecutive days”): liệt kê theo ngày đầu tiên xem có đúng 6 cặp không.'},
      {place: 'home', q: 'Trong mâm cơm tối có 4 món khác nhau, em muốn chọn một tập con gồm ít nhất 2 món để ăn: liệt kê đủ các tập con 2 món, 3 món và 4 món xem có bao nhiêu cách.'},
      {place: 'home', q: 'Giải nhanh câu đố gia đình bằng tiếng Anh: 4 người đứng chụp ảnh hàng ngang, bố và mẹ phải đứng ở hai đầu ngoài cùng — có tất cả mấy cách xếp?'},
      {place: 'road', q: 'An, Bình và Chi ngồi trên 3 ghế liền nhau. “An cannot sit in the middle” nghĩa là An không được ngồi giữa. Em xếp An bên trái rồi đổi chỗ Bình và Chi. Khi An ngồi bên phải, có thêm những cách nào?'},
      {place: 'road', q: 'Trên tuyến xe có 5 trạm dừng đánh số 1–2–3–4–5, em cần chọn 2 trạm để ghé thăm sao cho không có hai trạm kề nhau: đếm nhanh bằng cách chọn trạm đầu trước.'},
      {place: 'road', q: 'Quan sát bảng số thứ tự thi đấu hoặc lịch chiếu phim: nhận diện các cặp khung giờ chồng chéo nhau để chọn ra số lượng bộ phim tối đa có thể xem trong một buổi chiều.'},
      {place: 'school', q: 'Trường xếp lịch thi 3 môn (Math, Literature, English) vào 3 buổi nhưng có ràng buộc “Math is not on Day 1” và “English is before Literature”: xét đủ trường hợp xem có mấy lịch hợp lệ.'},
      {place: 'school', q: 'Khi gặp bài toán tập con (subset) bằng tiếng Anh, nhớ phân biệt: tập con {A, B} và {B, A} là MỘT, khác với xếp hàng (arrangement) coi AB và BA là HAI cách khác nhau!'},
      {place: 'school', q: 'Trước khi ghi đáp số cuối cùng của một bài đếm trường hợp ôn vào 10, luôn dừng 10 giây kiểm tra 2 câu hỏi: “Mình có đếm lặp trường hợp nào 2 lần không? Mình có bỏ quên trường hợp biên (0 phần tử / vị trí đầu – cuối) nào không?”'}
    ]
  }
};
