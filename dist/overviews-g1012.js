// Rich topic-specific Vietnamese Overviews for High School (THPT: Grades 10, 11, 12)
// Math (G10T01..G12T12: 43 topics) & English (EN10T01..EN12T06: 18 topics) — Total: 61 topics.

export const OVERVIEWS_G1012 = {
  // =========================================================================
  // TOÁN LỚP 10 (G10T01 – G10T15)
  // =========================================================================
  'G10T01': {
    pilotLayout: true,
    coreIdea: 'Mệnh đề, tập hợp và khoảng số thực là “ngôn ngữ chuẩn” của toàn bộ Toán THPT: mọi điều kiện xác định, tập nghiệm hay lập luận chứng minh đều phải diễn đạt không mập mờ. Trong đề TN THPT 2025 (đặc biệt câu Đúng/Sai) và ĐGNL, chỉ cần đảo sai một dấu ngoặc vuông/tròn hoặc phủ định nhầm lượng từ ∀/∃ là mất trọn điểm.',
    imageWhy: 'Hình minh họa Mệnh đề, tập hợp và khoảng đặt biểu đồ Ven cạnh trục số để em nhìn thấy ngay phép giao, hợp, hiệu không phải ký hiệu trừu tượng mà là vùng chồng lấn và đoạn biên cụ thể.',
    applications: {
      math: [
        'Nền tảng viết tập xác định hàm số, kết hợp nghiệm hệ bất phương trình và đọc bảng biến thiên xuyên suốt lớp 10–12.',
        'Trực tiếp xuất hiện ở câu hỏi Đúng/Sai TN THPT 2025 và phần tư duy logic – tập hợp của đề ĐGNL ĐHQG & ĐGTD Bách Khoa.',
        'Tiền đề cho logic mệnh đề, lý thuyết tập hợp và cấu trúc rời rạc năm nhất đại học ngành CNTT – Khoa học máy tính.',
      ],
      realWorld: [
        'Viết điều kiện lọc (AND/OR/NOT) trong câu lệnh SQL, hàm Excel (IF, COUNTIFS) và thuật toán tìm kiếm dữ liệu.',
        'Thiết kế mạch logic số (cổng AND, OR, NOT) trong vi xử lý và hệ thống điều khiển tự động.',
        'Phân nhóm khách hàng theo nhiều tiêu chí chồng lấn trong tiếp thị số và khảo sát thị trường.',
      ],
    },
    takeaways: [
      'Phủ định mệnh đề chứa lượng từ: đổi ∀ thành ∃ (và ngược lại) đồng thời phủ định vị từ phía sau; mệnh đề P ⇒ Q chỉ sai khi P đúng và Q sai.',
      'Phép toán tập hợp: A ∩ B lấy phần tử thuộc ĐỒNG THỜI cả hai; A ∪ B lấy phần tử thuộc ÍT NHẤT MỘT tập; A \\ B lấy phần tử thuộc A nhưng không thuộc B.',
      'Trên trục số thực: ngoặc vuông [a; b] lấy cả đầu mút, ngoặc tròn (a; b) bỏ đầu mút; phần bù C_R(A) đổi ngoặc vuông thành tròn và ngược lại tại điểm biên.',
      'Bẫy hay sai: viết điều kiện chứa tham số m để A ∩ B = ∅ hoặc A ⊂ B quên xét dấu “=” ở hai đầu mút khoảng mở/đóng.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em muốn tìm sản phẩm có giá từ 100 000 đến 300 000 đồng và được đánh giá ít nhất 4,5 sao. Danh sách thỏa mãn cả hai điều kiện là giao hay hợp của hai tập hợp?'},
      {place: 'home', q: 'Phát biểu “Mọi thành viên trong nhà đều ngủ trước 23 giờ” bị phủ định chính xác thành câu nào để chỉ cần một người chứng minh ngược lại?'},
      {place: 'home', q: 'Biểu diễn khung giờ điều hòa tự bật từ 21h30 đến 5h00 sáng hôm sau dưới dạng hợp hai đoạn trên trục thời gian [0; 24].'},
      {place: 'home', q: 'Đặt câu điều kiện “Nếu hoàn thành bài tập trước 21h thì được xem phim” và thử kiểm tra trường hợp nào khiến lời hứa này trở thành mệnh đề sai.'},
      {place: 'road', q: 'Biển báo giới hạn tốc độ từ 40 km/h đến 60 km/h trên đường ứng với đoạn [40; 60] hay khoảng (40; 60), và phần bù của nó nghĩa là gì?'},
      {place: 'road', q: 'Xét hai nhóm người đi đường buổi sáng: nhóm mặc áo mưa (A) và nhóm đi xe buýt (B) — biểu đồ Ven mô tả nhóm A \\ B là những ai?'},
      {place: 'road', q: 'Đèn xanh cho phép đi thẳng HOẶC rẽ phải: đây là mệnh đề hội (và) hay mệnh đề tuyển (hoặc) khi em quyết định hướng di chuyển?'},
      {place: 'school', q: 'Trong lớp có 28 bạn thích Toán, 22 bạn thích Tiếng Anh và 12 bạn thích cả hai: dùng biểu đồ Ven nhẩm nhanh số bạn thích ít nhất một trong hai môn.'},
      {place: 'school', q: 'So sánh điều kiện học sinh giỏi “điểm trung bình ≥ 8,0 VÀ không môn nào dưới 6,5” với tập giao của hai tập hợp học sinh trong lớp.'},
      {place: 'school', q: 'Khi thầy cô yêu cầu “Nếu không mang máy tính thì không làm được bài thực hành”, hãy thử viết mệnh đề đảo và xét xem nó có luôn đúng không.'},
    ],
  },

  'G10T02': {
    pilotLayout: true,
    coreIdea: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn biến các ràng buộc thực tế (vốn, thời gian, nguyên liệu) thành một miền đa giác lồi trên mặt phẳng tọa độ. Đây là mô hình quy hoạch tuyến tính sơ cấp cực hay xuất hiện ở dạng bài toán thực tế trả lời ngắn trong đề TN THPT 2025 và ĐGNL.',
    imageWhy: 'Hình minh họa Bất phương trình hai ẩn trực quan hóa cách các đường thẳng biên cắt nhau tạo thành miền đa giác nghiệm, giúp em thấy ngay vì sao giá trị tối ưu luôn rơi vào một đỉnh của đa giác.',
    applications: {
      math: [
        'Trọng tâm bài toán thực tế tối ưu lợi nhuận/chi phí trong chương trình Toán 10 mới và câu trả lời ngắn TN THPT 2025.',
        'Rèn kỹ năng đọc hình học giải tích phẳng, tìm giao điểm đường thẳng và kết hợp hệ điều kiện trước khi học hình Oxyz lớp 12.',
        'Cơ sở nhập môn môn Quy hoạch tuyến tính (Linear Programming) và Tối ưu hóa ở bậc đại học khối Kinh tế – Kỹ thuật.',
      ],
      realWorld: [
        'Lập kế hoạch sản xuất phân bổ giờ máy và nguyên liệu để tối đa hóa lợi nhuận nhà máy.',
        'Xây dựng khẩu phần ăn đạt đủ dinh dưỡng (calo, đạm, vitamin) với chi phí mua thực phẩm thấp nhất.',
        'Điều phối đội xe vận tải và tối ưu hóa kho hàng trong logistics và chuỗi cung ứng.',
      ],
    },
    takeaways: [
      'Cách xác định miền nghiệm ax + by ≤ c: vẽ đường thẳng d: ax + by = c, chọn một điểm thử M₀(x₀; y₀) ∉ d (thường là gốc O(0; 0) nếu c ≠ 0) rồi gạch bỏ nửa mặt phẳng không thỏa.',
      'Dấu ≤ hoặc ≥ thì lấy cả đường biên (vẽ nét liền); dấu < hoặc > thì bỏ đường biên (vẽ nét đứt).',
      'Với hệ bất phương trình tạo thành miền đa giác kín, biểu thức mục tiêu F(x; y) = Ax + By luôn đạt giá trị lớn nhất và nhỏ nhất tại một trong các ĐỈNH của miền đa giác.',
      'Bẫy hay sai: quên đặt điều kiện không âm x ≥ 0, y ≥ 0 trong bài toán thực tế, hoặc thử gốc O(0; 0) ngay cả khi đường thẳng đi qua O.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em có 200.000 đồng để mua x gói bánh (25k) và y hộp sữa (15k). Hãy viết bất phương trình ràng buộc ngân sách và kiểm tra cặp (4; 6) có thuộc miền nghiệm không.'},
      {place: 'home', q: 'Mỗi tối em có tối đa 3 giờ cho x giờ học Toán và y giờ học Tiếng Anh, nhưng mỗi môn tối thiểu 0,5 giờ: phác thảo nhanh miền nghiệm trong góc phần tư thứ nhất.'},
      {place: 'home', q: 'Gia đình tính mua hai loại bóng đèn tiết kiệm điện sao cho tổng công suất không vượt 120W nhưng độ sáng đạt tối thiểu yêu cầu — đây là hệ mấy bất phương trình?'},
      {place: 'home', q: 'Khi nấu ăn cần ít nhất 60g đạm từ x lạng thịt gà và y quả trứng nhưng tổng tiền dưới 50k: em tìm “đỉnh tiết kiệm nhất” bằng cách nào?'},
      {place: 'road', q: 'Em đi học kết hợp x km xe đạp (12 km/h) và y km xe buýt (30 km/h) sao cho tổng quãng đường ≥ 6 km và tổng thời gian ≤ 25 phút. Viết nhanh hệ ràng buộc.'},
      {place: 'road', q: 'Một xe tải nhỏ chở x thùng nước (20 kg) và y bao gạo (50 kg) qua cầu giới hạn 2 tấn: đường biên tải trọng trên mặt phẳng Oxy có dạng thế nào?'},
      {place: 'road', q: 'Nhìn bãi đỗ xe máy và ô tô ven đường với diện tích cố định: số chỗ xe máy (x) và ô tô (y) thỏa bất phương trình diện tích nào để doanh thu trông xe lớn nhất?'},
      {place: 'school', q: 'CLB trường tổ chức hội chợ bán x ly trà sữa (lãi 8k) và y phần bánh tráng (lãi 6k) với vốn 500k và tối đa 80 suất: tìm đỉnh đa giác cho lãi cao nhất.'},
      {place: 'school', q: 'Phân bổ x tiết tự học lý thuyết và y tiết luyện đề mỗi tuần sao cho tổng không quá 10 tiết và số tiết luyện đề không ít hơn số tiết lý thuyết.'},
      {place: 'school', q: 'Trong bài kiểm tra 45 phút gồm x câu dễ (2 phút, 0,25đ) và y câu khó (5 phút, 0,5đ): lập miền nghiệm để thấy cách phân bổ câu cho điểm tối đa.'},
    ],
  },

  'G10T03': {
    pilotLayout: true,
    coreIdea: 'Hàm số mô tả quy luật phụ thuộc giữa hai đại lượng, còn hàm bậc hai y = ax² + bx + c là mô hình đường cong đơn giản nhưng quyền lực nhất nhờ dáng Parabol đối xứng. Thành thạo đỉnh Parabol, tính đơn điệu và bài toán tối ưu bậc hai giúp em xử lý gọn các câu hỏi ứng dụng thực tế ở cả lớp 10 lẫn đề TN THPT 2025.',
    imageWhy: 'Hình minh họa Hàm số và hàm bậc hai hiển thị rõ đỉnh I(−b/2a; −Δ/4a), trục đối xứng và hướng bề lõm theo dấu hệ số a, giúp em đọc ngay cực trị và khoảng đồng biến – nghịch biến mà không cần thuộc máy móc.',
    applications: {
      math: [
        'Cầu nối trực tiếp sang khảo sát hàm số bằng đạo hàm ở lớp 12 và giải bài toán GTLN – GTNN trên đoạn.',
        'Xuất hiện thường xuyên trong bài toán thực tế về cổng chào parabol, quỹ đạo vật ném và tối ưu doanh thu ở đề TN THPT 2025 & ĐGNL.',
        'Nền tảng mô hình hồi quy đa thức và xấp xỉ bậc hai trong giải tích số ở bậc đại học.',
      ],
      realWorld: [
        'Tính quỹ đạo chuyển động ném xiên trong vật lý thể thao (bóng rổ, đá phạt, đẩy tạ) và đài phun nước.',
        'Thiết kế nhịp cầu vòm, cổng chào parabol và dây cáp cầu treo chịu lực cân đối.',
        'Mô hình hóa hàm doanh thu R(x) = giá × sản lượng (với giá giảm tuyến tính theo lượng bán) để chọn mức giá bán tối ưu.',
      ],
    },
    takeaways: [
      'Đỉnh Parabol y = ax² + bx + c (a ≠ 0) là I(−b/(2a); f(−b/(2a))), trục đối xứng x = −b/(2a).',
      'Nếu a > 0: bề lõm quay lên, hàm đạt GTNN tại đỉnh, nghịch biến trên (−∞; −b/2a) và đồng biến trên (−b/2a; +∞); nếu a < 0 thì ngược lại.',
      'Lập phương trình Parabol linh hoạt theo dữ kiện: biết 3 điểm dùng dạng chuẩn ax² + bx + c; biết đỉnh (h; k) dùng dạng a(x − h)² + k; biết 2 giao điểm trục hoành dùng a(x − x₁)(x − x₂).',
      'Bẫy hay sai: tìm GTLN/GTNN bài toán thực tế nhưng quên đối chiếu hoành độ đỉnh x₀ = −b/(2a) có nằm trong miền xác định [m; n] của bài toán hay không.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em có 12 m lưới rào quanh một luống rau hình chữ nhật sát tường nhà (chỉ cần rào 3 cạnh): diện tích là hàm bậc hai nào theo chiều rộng x để đạt lớn nhất?'},
      {place: 'home', q: 'Quan sát tia nước phun cong từ vòi tưới cây ngoài sân: điểm cao nhất của tia nước tương ứng với yếu tố nào của đồ thị Parabol?'},
      {place: 'home', q: 'Khi phóng to một khung ảnh chữ nhật có chu vi cố định 80 cm, chiều rộng bằng bao nhiêu thì diện tích ảnh lớn nhất?'},
      {place: 'home', q: 'Theo dõi hóa đơn điện bậc thang: mối quan hệ giữa số kWh tiêu thụ và tiền điện có phải là một hàm số không, và nó đồng biến hay nghịch biến?'},
      {place: 'road', q: 'Nhìn vòm cầu vượt hoặc cổng khu đô thị hình Parabol. Nếu đo được bề rộng chân cổng và chiều cao đỉnh cổng, em đặt hệ trục Oxy ở đâu để lập phương trình gọn nhất?'},
      {place: 'road', q: 'Quãng đường phanh xe máy tỷ lệ với bình phương vận tốc (s ≈ kv²): tăng tốc độ gấp đôi thì quãng đường phanh tăng gấp mấy lần?'},
      {place: 'road', q: 'Khi đi ngang đài phun nước ở công viên, em ước lượng chiều cao cực đại và khoảng cách điểm rơi của tia nước như hai tham số của một Parabol.'},
      {place: 'school', q: 'Trong giờ thể dục ném bóng rổ, vì sao người ném bóng vòng cung cao lại dễ đưa bóng lọt rổ hơn là ném quá căng theo đường gần thẳng?'},
      {place: 'school', q: 'Quầy căng-tin trường bán bánh mì 15k thì bán được 100 ổ/ngày; cứ tăng 1k lại giảm 5 ổ: lập hàm doanh thu bậc hai để tìm mức giá tối ưu.'},
      {place: 'school', q: 'Lấy đồ thị điểm kiểm tra của em theo từng tháng: mỗi tháng có duy nhất một điểm trung bình, vậy đây có thỏa định nghĩa hàm số không?'},
    ],
  },

  'G10T04': {
    pilotLayout: true,
    coreIdea: 'Định lí dấu tam thức bậc hai giúp em xác định nhanh miền làm biểu thức ax² + bx + c dương hay âm chỉ từ dấu hệ số a và biệt thức Δ. Đây là công cụ cốt lõi để giải bất phương trình bậc hai, khống chế tham số m và giải phương trình chứa căn mà không bị sót hay dư nghiệm ngoại lai.',
    imageWhy: 'Hình minh họa Dấu tam thức và bất phương trình bậc hai liên kết trực tiếp vị trí Parabol so với trục hoành Ox với quy tắc “trong trái – ngoài cùng”, biến việc xét dấu thành hình ảnh trực quan dễ nhớ.',
    applications: {
      math: [
        'Trực tiếp dùng để xét dấu đạo hàm y′ = ax² + bx + c của hàm bậc 3 và tìm tham số m để hàm đơn điệu trên R ở lớp 12.',
        'Công cụ bắt buộc khi tìm tập xác định hàm chứa căn, hàm logarit lớp 11 và biện luận nghiệm phương trình chứa căn.',
        'Xuất hiện dày đặc trong các câu bất phương trình và điều kiện tham số của đề thi ĐGNL và Khối A/B.',
      ],
      realWorld: [
        'Xác định khoảng thời gian một vật ném lên ở độ cao vượt quá một mốc an toàn cho trước.',
        'Tìm khoảng sản lượng bán hàng để doanh nghiệp có lãi (Lợi nhuận P(x) > 0) thay vì hòa vốn hay lỗ.',
        'Kiểm tra ngưỡng chịu tải an toàn của dầm cầu hoặc khung kết cấu có ứng suất biểu diễn theo hàm bậc hai.',
      ],
    },
    takeaways: [
      'Quy tắc dấu tam thức f(x) = ax² + bx + c (a ≠ 0): Δ < 0 thì f(x) luôn cùng dấu a với mọi x ∈ R; Δ = 0 thì f(x) cùng dấu a với mọi x ≠ −b/2a; Δ > 0 thì “trong trái, ngoài cùng” theo hai nghiệm x₁ < x₂.',
      'Điều kiện bất biến cực hay thi: f(x) > 0 ∀x ∈ R ⇔ a > 0 và Δ < 0; f(x) ≥ 0 ∀x ∈ R ⇔ a > 0 và Δ ≤ 0 (nếu hệ số a chứa tham số m, PHẢI xét riêng trường hợp a = 0!).',
      'Phương trình chứa căn cơ bản: √A = B ⇔ B ≥ 0 và A = B²; √A = √B ⇔ A ≥ 0 (hoặc B ≥ 0) và A = B.',
      'Bẫy hay sai: bình phương hai vế phương trình √A = B mà quên điều kiện B ≥ 0 khiến nhận nhầm nghiệm ngoại lai.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở hộp sữa hoặc gói đồ ăn có ghi nhiệt độ bảo quản từ 2°C đến 8°C. Hãy thử viết khoảng này dưới dạng một bất phương trình bậc hai (t − 2)(t − 8) ≤ 0.'},
      {place: 'home', q: 'Một bóng đèn chiếu sáng có cường độ đủ chuẩn khi khoảng cách x thỏa x² − 6x + 5 ≤ 0. Em cần đặt bàn học trong khoảng nào?'},
      {place: 'home', q: 'Khi pha nước ấm từ hai nguồn nước nóng – lạnh, bất đẳng thức nào đảm bảo nhiệt độ nằm trong vùng an toàn không gây bỏng?'},
      {place: 'home', q: 'Trong trò chơi bắn cung trên điện thoại, quỹ đạo mũi tên h(x) = −0,02x² + 0,8x + 1,5: giải h(x) ≥ 5 để biết mũi tên bay cao hơn bức tường 5m trên đoạn nào.'},
      {place: 'road', q: 'Một xe ô tô chạy với vận tốc v (km/h) có mức tiêu hao nhiên liệu tốt khi v² − 130v + 3600 ≤ 0: đó là dải vận tốc nào trên đường cao tốc?'},
      {place: 'road', q: 'Tính khoảng cách từ vị trí đứng đến chân cột đèn bằng định lý Pythagore √(x² + h²). Vì sao nghiệm x âm luôn bị loại khi giải phương trình chứa căn?'},
      {place: 'road', q: 'Khi thấy bảng cảnh báo khoảng cách an toàn tăng theo hàm bậc hai của vận tốc, em nhẩm ngưỡng tốc độ tối đa để phanh kịp trong 25 mét.'},
      {place: 'school', q: 'Trong giờ Vật lý ném bóng thẳng đứng h(t) = 15t − 5t²: giải bất phương trình h(t) > 10 để biết bóng ở trên độ cao 10m trong bao lâu.'},
      {place: 'school', q: 'CLB bán áo đồng phục có hàm lãi L(x) = −2x² + 120x − 1000 (nghìn đồng): cần bán từ bao nhiêu đến bao nhiêu chiếc để không bị lỗ?'},
      {place: 'school', q: 'Khi giải bài tìm tham số m để y = mx³ + ... đồng biến trên R sau này, em thử nhớ lại điều kiện nào của tam thức bậc hai giúp y′ ≥ 0 với mọi x.'},
    ],
  },

  'G10T05': {
    pilotLayout: true,
    coreIdea: 'Mở rộng lượng giác cho góc tù từ 0° đến 180° cùng định lí Côsin và định lí Sin cho phép em “giải” bất kỳ tam giác thường nào — không còn bị bó hẹp trong tam giác vuông. Đây là bộ công cụ giải hình học phẳng, hình không gian lớp 11 và các bài toán đo đạc thực tế xuất hiện liên tục trong đề thi THPT.',
    imageWhy: 'Hình minh họa Giá trị lượng giác và hệ thức tam giác đặt tam giác thường nội tiếp đường tròn (R) bên cạnh nửa đường tròn đơn vị, giúp em thấy ngay vì sao góc tù có cos âm còn sin vẫn dương.',
    applications: {
      math: [
        'Nền tảng tính cạnh, góc, bán kính ngoại tiếp R và đường cao trong hình học không gian lớp 11–12.',
        'Xuất hiện trực tiếp ở bài toán đo đạc khoảng cách, chiều cao tháp, tàu biển trong đề TN THPT 2025 và ĐGNL.',
        'Cơ sở cho phân tích lực, dao động cơ học và trắc địa trong các ngành Kỹ thuật – Xây dựng.',
      ],
      realWorld: [
        'Đo khoảng cách hai điểm bị sông hoặc núi chắn bằng máy toàn đạc điện tử (kỹ thuật tam giác đạc).',
        'Định vị tàu biển, máy bay và trạm phát sóng GPS dựa trên góc phương vị và độ dài cạnh tam giác.',
        'Tính kích thước mái nhà, vì kèo thép và diện tích mảnh đất méo không vuông góc trong xây dựng.',
      ],
    },
    takeaways: [
      'Góc bù nhau (180° − α): sin(180° − α) = sin α, còn cos, tan, cot đổi dấu; do đó góc tù luôn có cos α < 0.',
      'Định lí Côsin: a² = b² + c² − 2bc·cos A (dùng khi biết 2 cạnh & góc xen giữa, hoặc tính góc khi biết 3 cạnh).',
      'Định lí Sin: a/sin A = b/sin B = c/sin C = 2R (dùng khi biết góc và cạnh đối diện hoặc cần tìm bán kính đường tròn ngoại tiếp R).',
      '5 công thức diện tích tam giác linh hoạt: S = ½ah_a = ½ab·sin C = abc/(4R) = p·r = √[p(p−a)(p−b)(p−c)] (Heron); bẫy hay sai là bấm máy chế độ Radian thay vì Độ.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mảnh sân trước nhà hình tam giác có hai cạnh dài 5m và 7m, góc kẹp khoảng 120°: dùng định lí Côsin ước lượng nhanh độ dài hàng rào cạnh thứ ba.'},
      {place: 'home', q: 'Khi mở cửa phòng tạo góc 135° với tường, giá trị cos(135°) mang dấu dương hay âm, và khoảng cách từ tay nắm cửa đến bản lề đối diện thay đổi thế nào?'},
      {place: 'home', q: 'Đo 3 cạnh một chiếc móc treo áo hoặc giá đỡ hình tam giác rồi dùng công thức Heron nhẩm diện tích phần không gian bên trong.'},
      {place: 'home', q: 'Kiểm tra một góc tường xem có vuông 90° không bằng cách đo hai đoạn 60cm, 80cm và cạnh chéo: nếu cạnh chéo là 102cm thì góc đó nhọn hay tù theo định lí Côsin?'},
      {place: 'road', q: 'Đứng ở bờ sông ngắm hai cột đèn bên kia bờ tạo góc 60°, biết khoảng cách tới hai cột lần lượt là 40m và 50m: dùng định lí nào để tính khoảng cách hai cột đèn?'},
      {place: 'road', q: 'Hai bạn cùng xuất phát từ ngã tư theo hai con đường hợp góc 120° với vận tốc 15 km/h và 20 km/h: sau 1 giờ hai bạn cách nhau bao xa?'},
      {place: 'road', q: 'Quan sát một tháp truyền hình từ hai vị trí trên cùng đường thẳng với hai góc nâng khác nhau: định lí Sin giúp tính chiều cao tháp mà không cần leo lên thế nào?'},
      {place: 'school', q: 'Trên sân bóng đá của trường, một cầu thủ sút bóng từ vị trí cách hai cột gôn 12m và 15m (gôn rộng 7,32m): góc sút của cầu thủ xấp xỉ bao nhiêu độ?'},
      {place: 'school', q: 'Khi đo diện tích vườn hoa tam giác của trường mà chỉ có thước dây dài không có thước đo góc, em chọn công thức diện tích nào trong 5 công thức đã học?'},
      {place: 'school', q: 'Dùng định lí Sin giải thích vì sao trong mọi tam giác, cạnh lớn nhất luôn nằm đối diện với góc lớn nhất.'},
    ],
  },

  'G10T06': {
    pilotLayout: true,
    coreIdea: 'Vectơ gói gọn cả độ lớn lẫn phương hướng trong một đối tượng duy nhất, còn hệ tọa độ biến mọi phép toán hình học (cộng lực, vuông góc, tính góc) thành phép cộng – nhân đại số gọn gàng. Nắm chắc vectơ 2D ở lớp 10 là bàn đạp để em làm chủ hoàn toàn hình tọa độ Oxyz 3D lớp 12.',
    imageWhy: 'Hình minh họa Vectơ và tích vô hướng cho thấy song song hai góc nhìn: quy tắc hình bình hành – mũi tên trên hình học và cặp tọa độ (x; y) trên hệ trục Oxy, giúp em chuyển đổi mượt mà giữa hai cách giải.',
    applications: {
      math: [
        'Trực tiếp mở rộng thành hệ tọa độ Oxyz, tích vô hướng và phương trình mặt phẳng – đường thẳng lớp 12 (chiếm tỷ trọng lớn trong đề TN THPT).',
        'Công cụ mạnh để chứng minh ba điểm thẳng hàng, hai đường vuông góc và tìm quỹ tích điểm trong đề học sinh giỏi & ĐGTD.',
        'Nền tảng của Đại số tuyến tính (không gian vectơ, ma trận, tích trong) trong mọi ngành STEM và AI.',
      ],
      realWorld: [
        'Tổng hợp lực, vận tốc và tính công cơ học A = F⃗·s⃗ = F·s·cos α trong Vật lý và Cơ học kỹ thuật.',
        'Đo độ tương đồng văn bản/hình ảnh (Cosine Similarity) trong công cụ tìm kiếm và mô hình AI/LLM.',
        'Lập trình chuyển động nhân vật, phản xạ ánh sáng và va chạm trong đồ họa 2D/3D và thiết kế game.',
      ],
    },
    takeaways: [
      'Quy tắc 3 điểm AB⃗ + BC⃗ = AC⃗; quy tắc trừ OB⃗ − OA⃗ = AB⃗ (lấy tọa độ điểm CUỐI trừ điểm ĐẦU: AB⃗ = (x_B − x_A; y_B − y_A)).',
      'Trung điểm I của AB: x_I = (x_A + x_B)/2; trọng tâm G của ΔABC: x_G = (x_A + x_B + x_C)/3 (tương tự với tung độ y).',
      'Hai vectơ u⃗(x₁; y₁) và v⃗(x₂; y₂) cùng phương khi x₁y₂ − x₂y₁ = 0; vuông góc khi tích vô hướng u⃗·v⃗ = x₁x₂ + y₁y₂ = 0.',
      'Bẫy hay sai: lấy góc giữa AB⃗ và BC⃗ là góc B của tam giác (sai! Phải đưa về chung gốc: (BA⃗, BC⃗) = B, còn (AB⃗, BC⃗) = 180° − B).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Hai người cùng kéo một chiếc tủ theo hai hướng lệch nhau 60°: theo quy tắc hình bình hành, hướng tủ dịch chuyển có nằm gần người kéo mạnh hơn không?'},
      {place: 'home', q: 'Em đẩy một thùng sách trượt ngang 3m với lực chếch xuống 30° so với mặt sàn: tích vô hướng F⃗·s⃗ giải thích vì sao lực vuông góc với sàn không sinh công?'},
      {place: 'home', q: 'Đặt gốc tọa độ ở góc phòng học: nếu bàn học ở (2; 1) và giá sách ở (5; 5), độ dài vectơ nối hai vị trí đó là bao nhiêu mét?'},
      {place: 'home', q: 'Khi treo một bức tranh bằng hai sợi dây đối xứng lên đinh tường, tổng hai vectơ lực căng dây cân bằng với vectơ nào?'},
      {place: 'road', q: 'Đi xe đạp ngược gió hoặc xuôi gió: vận tốc thực tế của em là tổng vectơ của vận tốc đạp xe và vận tốc gió như thế nào?'},
      {place: 'road', q: 'Một con thuyền chèo vuông góc bờ sông nhưng bị nước chảy xuôi dòng đẩy lệch: quy tắc cộng vectơ giúp em biết phải hướng mũi thuyền chéo đi đâu để sang thẳng bờ đối diện?'},
      {place: 'road', q: 'Trên ứng dụng bản đồ GPS, mũi tên chỉ hướng di chuyển từ nhà (0; 0) qua ngã tư (3; 0) đến trường (3; 4) có tổng độ dời vectơ khác tổng quãng đường đi được bao nhiêu?'},
      {place: 'school', q: 'Trong trò kéo co ở hội khỏe Phù Đổng, khi hai đội ngang sức đứng yên thì tổng các vectơ lực hai bên bằng vectơ nào?'},
      {place: 'school', q: 'Khi chấm điểm 3 môn Toán – Lý – Anh của hai bạn dưới dạng vectơ (8; 9; 7) và (4; 4,5; 3,5), tính cùng phương cho thấy tỷ lệ năng lực hai bạn giống nhau ra sao?'},
      {place: 'school', q: 'Trên bảng kẻ ô vuông của lớp, kiểm tra hai đoạn thẳng nối các nút lưới có vuông góc nhau không chỉ bằng cách nhân tọa độ x₁x₂ + y₁y₂ = 0.'},
    ],
  },

  'G10T07': {
    pilotLayout: true,
    coreIdea: 'Phương trình đường thẳng chuyển toàn bộ quan hệ hình học phẳng — song song, cắt nhau, vuông góc, góc và khoảng cách — thành các công thức đại số siêu tốc. Hiểu rõ mối liên hệ giữa vectơ chỉ phương và vectơ pháp tuyến giúp em làm chủ hình giải tích Oxy và dễ dàng nâng cấp lên không gian Oxyz ở lớp 12.',
    imageWhy: 'Hình minh họa Đường thẳng trong mặt phẳng tọa độ chỉ rõ vectơ chỉ phương nằm dọc theo đường thẳng còn vectơ pháp tuyến vuông góc với nó, cùng đoạn hạ vuông góc biểu diễn khoảng cách từ điểm đến đường.',
    applications: {
      math: [
        'Công cụ nền tảng cho chuyên đề đường tròn, tiếp tuyến, ba đường conic lớp 10 và hình giải tích Oxyz lớp 12.',
        'Xuất hiện thường xuyên trong bài toán tọa độ phẳng ở đề ĐGNL, ĐGTD và các bài toán tối ưu khoảng cách.',
        'Cơ sở cho mô hình hồi quy tuyến tính (Linear Regression) và bộ phân loại SVM tìm siêu phẳng cách đều các lớp dữ liệu.',
      ],
      realWorld: [
        'Tính khoảng cách ngắn nhất từ một khu dân cư đến tuyến đường cao tốc hoặc đường ống dẫn nước thẳng.',
        'Tính góc giao nhau của các tuyến đường băng sân bay, đường ray và lộ trình radar hàng hải.',
        'Xác định biên phân tách tuyến tính giữa hai nhóm dữ liệu trong học máy (Machine Learning).',
      ],
    },
    takeaways: [
      'Đường thẳng có VTPT n⃗ = (a; b) ⇔ VTCP u⃗ = (−b; a) (hoặc (b; −a)); phương trình tổng quát: a(x − x₀) + b(y − y₀) = 0.',
      'Góc giữa hai đường thẳng d₁, d₂ luôn nằm trong [0°; 90°]: cos(d₁, d₂) = |n⃗₁·n⃗₂| / (|n⃗₁|·|n⃗₂|) — PHẢI có dấu giá trị tuyệt đối ở tử số.',
      'Khoảng cách từ điểm M(x₀; y₀) đến đường thẳng Δ: ax + by + c = 0 là d(M, Δ) = |ax₀ + by₀ + c| / √(a² + b²).',
      'Bẫy hay sai: quên lấy trị tuyệt đối khi tính khoảng cách/góc, hoặc dùng công thức d(M, Δ) khi phương trình chưa chuyển hết về một vế bằng 0.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Muốn kéo dây mạng ngắn nhất từ ổ cắm trên tường thẳng ra bàn học, vì sao em cần đo theo đường vuông góc với bức tường thay vì kéo chéo?'},
      {place: 'home', q: 'Quan sát hai thanh song song trên cửa sổ. Nếu thanh thứ nhất có phương trình 2x − y + 1 = 0 thì thanh thứ hai chỉ khác nhau ở hệ số nào?'},
      {place: 'home', q: 'Vẽ sơ đồ căn phòng lên giấy ô ly: đặt đường nối cửa ra vào và cửa sổ thành phương trình tham số để xác định vị trí kê bàn không chắn lối đi.'},
      {place: 'home', q: 'Khi cắt một tấm bìa theo đường thẳng đi qua hai điểm đánh dấu, em thấy rõ hai điểm phân biệt xác định duy nhất một phương trình đường thẳng ra sao?'},
      {place: 'road', q: 'Từ một trạm xe buýt (x₀; y₀) muốn mở lối đi bộ ngắn nhất nối ra đại lộ thẳng ax + by + c = 0: công thức khoảng cách cho biết chính xác chiều dài lối đi thế nào?'},
      {place: 'road', q: 'Tại ngã tư hai tuyến đường giao nhau không vuông góc, góc cắt của hai con đường được tính theo góc nhọn hay góc tù?'},
      {place: 'road', q: 'Một con tàu đi dọc tuyến đường thẳng qua A(1; 2) với vận tốc u⃗ = (3; 4) (km/h): sau t giờ vị trí tàu chính là phương trình tham số x = 1 + 3t, y = 2 + 4t.'},
      {place: 'school', q: 'Trong giờ Tin học vẽ đoạn thẳng trên màn hình pixel, máy tính dựa vào phương trình tham số M(t) = A + t·u⃗ với t ∈ [0; 1] để nội suy từng điểm ảnh.'},
      {place: 'school', q: 'Kiểm tra hai con đường chạy bộ thẳng quanh sân trường có vuông góc nhau không chỉ bằng tích hai hệ số góc m₁·m₂ = −1.'},
      {place: 'school', q: 'Khi lắp đặt máy chiếu sao cho tia trung tâm vuông góc màn chiếu, tia chiếu đóng vai trò vectơ gì của đường thẳng màn chiếu?'},
    ],
  },

  'G10T08': {
    pilotLayout: true,
    coreIdea: 'Phương trình đường tròn (x − a)² + (y − b)² = R² là biểu diễn đại số trực tiếp của định nghĩa “mọi điểm cách đều tâm một khoảng R”. Việc thành thạo đọc tâm – bán kính từ dạng khai triển và viết phương trình tiếp tuyến giúp em giải gọn nhiều câu hình tọa độ Oxy và dễ dàng chuyển sang phương trình mặt cầu Oxyz lớp 12.',
    imageWhy: 'Hình minh họa Đường tròn tọa độ làm nổi bật tâm I(a; b), bán kính R và tính chất tiếp tuyến vuông góc với bán kính tại tiếp điểm (d(I, Δ) = R), giúp em nhớ ngay điều kiện tiếp xúc.',
    applications: {
      math: [
        'Bản tiền đề 2D hoàn chỉnh cho phương trình mặt cầu (x − a)² + (y − b)² + (z − c)² = R² trong Hình học Oxyz lớp 12.',
        'Xuất hiện trong bài toán quỹ tích số phức/tọa độ, tương giao đường thẳng – đường tròn ở đề TN THPT và ĐGNL.',
        'Nền tảng thiết kế quỹ đạo tròn, bánh răng và phép biến hình trong hình học tính toán.',
      ],
      realWorld: [
        'Xác định vùng phủ sóng của trạm phát Wi-Fi, cột phát sóng 5G và tầm quét radar hàng không.',
        'Xác định tâm chấn động đất bằng giao điểm của ba đường tròn đo thời gian truyền sóng từ 3 trạm địa chấn.',
        'Thiết kế đường cong nối tiếp (tiếp tuyến – cung tròn) cho nút giao thông và đường đua.',
      ],
    },
    takeaways: [
      'Dạng chính tắc: (x − a)² + (y − b)² = R² có tâm I(a; b), bán kính R > 0.',
      'Dạng khai triển: x² + y² − 2ax − 2by + c = 0 là đường tròn KHI VÀ CHỈ KHI a² + b² − c > 0; khi đó tâm I(a; b) (chia hệ số x, y cho −2) và R = √(a² + b² − c).',
      'Tiếp tuyến của (C) tại điểm M₀(x₀; y₀) ∈ (C) có VTPT là IM₀⃗ = (x₀ − a; y₀ − b); còn đường thẳng Δ tiếp xúc (C) ⇔ d(I, Δ) = R.',
      'Bẫy hay sai: đọc nhầm dấu tâm I(−a; −b) từ dạng khai triển, hoặc quên kiểm tra điều kiện a² + b² − c > 0 khi biện luận tham số m.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đặt bộ phát Wi-Fi ở tọa độ (3; 4) trong bản vẽ nhà với bán kính phủ sóng mạnh 8m: kiểm tra xem bàn học ở (9; 10) có nằm trong đường tròn phủ sóng không.'},
      {place: 'home', q: 'Đo khoảng cách từ tâm chiếc đồng hồ treo tường đến mép viền ngoài: mọi điểm trên viền đồng hồ đều thỏa mãn phương trình đường tròn nào?'},
      {place: 'home', q: 'Khi xoay vòi phun nước tự động đặt giữa bãi cỏ tròn, nếu biết tọa độ 3 điểm ở mép bãi cỏ, em có thể xác định duy nhất vị trí đặt vòi phun ở tâm đường tròn ngoại tiếp.'},
      {place: 'home', q: 'Lấy một chiếc đĩa tròn đặt sát mép bàn thẳng: mép bàn chính là tiếp tuyến của đường tròn đáy đĩa, khoảng cách từ tâm đĩa tới mép bàn bằng gì?'},
      {place: 'road', q: 'Một vòng xuyến giao thông có bán kính 15m: các làn đường thẳng dẫn vào vòng xuyến được thiết kế tiếp xúc (tiếp tuyến) với vòng tròn để xe rẽ mượt thế nào?'},
      {place: 'road', q: 'Khi xe đạp chạy trên mặt đường thẳng, điểm chạm giữa lốp xe và mặt đường luôn tạo góc bao nhiêu độ với nan hoa đi từ trục bánh xe xuống?'},
      {place: 'road', q: 'Trên bản đồ dự báo bão, vùng gió mạnh cấp 10 quanh tâm bão (x₀; y₀) có bán kính 120 km được mô tả bằng bất phương trình hình tròn nào?'},
      {place: 'school', q: 'Kẻ đường tròn trung tâm trên sân bóng đá trường có bán kính 9,15m: nếu lấy tâm sân làm gốc O(0; 0) thì phương trình đường tròn đó là gì?'},
      {place: 'school', q: 'Một trường hợp radar phát hiện mục tiêu cách trạm tối đa 50 km và mục tiêu đang di chuyển dọc đường thẳng d: dùng điều kiện d(I, d) ≤ R để biết mục tiêu có đi vào vùng quét không.'},
      {place: 'school', q: 'Khi vẽ hình tròn bằng compa trong giờ Hình học, mũi nhọn cố định và độ mở compa ứng với cặp tham số nào trong phương trình (x − a)² + (y − b)² = R²?'},
    ],
  },

  'G10T09': {
    pilotLayout: true,
    coreIdea: 'Elip, hypebol và parabol là ba đường Conic sinh ra khi cắt mặt nón bằng một mặt phẳng ở các góc nghiêng khác nhau, mỗi đường mang một tính chất hình học tiêu điểm đặc trưng. Nắm rõ phương trình chính tắc, tiêu cự và dấu liên hệ a, b, c giúp em phân biệt nhanh cả 3 đường trong đề trắc nghiệm và hiểu các ứng dụng thiên văn – kỹ thuật.',
    imageWhy: 'Hình minh họa Elip, hypebol và parabol đặt ba đường cong cạnh nhau kèm vị trí tiêu điểm F₁, F₂ và các trục đối xứng, giúp em nhận diện ngay dấu cộng (+) của Elip và dấu trừ (−) của Hypebol.',
    applications: {
      math: [
        'Hoàn thiện bức tranh hình học giải tích phẳng bậc hai lớp 10 và tạo trực giác cho mặt bậc hai ở đại học.',
        'Xuất hiện trong bài toán thực tế về quỹ đạo hành tinh, tháp giải nhiệt và mái vòm ở đề TN THPT 2025 & ĐGNL.',
        'Kết nối trực tiếp với tính diện tích hình Elip bằng tích phân lớp 12 (S = πab).',
      ],
      realWorld: [
        'Quỹ đạo chuyển động của Trái Đất và các hành tinh quanh Mặt Trời là hình Elip (định luật Kepler I).',
        'Hệ thống định vị vô tuyến LORAN/GPS xác định vị trí tàu dựa trên hiệu khoảng cách tạo thành nhánh Hypebol.',
        'Kiến trúc tháp làm mát nhà máy điện (hypeboloid) và phòng thì thầm vòm Elip hội tụ âm thanh giữa hai tiêu điểm.',
      ],
    },
    takeaways: [
      'Elip (E): x²/a² + y²/b² = 1 (a > b > 0) có MF₁ + MF₂ = 2a; trục lớn 2a, trục nhỏ 2b, tiêu cự 2c với c² = a² − b².',
      'Hypebol (H): x²/a² − y²/b² = 1 (a, b > 0) có |MF₁ − MF₂| = 2a; trục thực 2a, trục ảo 2b, tiêu cự 2c với c² = a² + b².',
      'Parabol chính tắc (P): y² = 2px (p > 0) có tiêu điểm F(p/2; 0), đường chuẩn Δ: x = −p/2 và luôn có MF = d(M, Δ).',
      'Bẫy hay sai: nhầm công thức c² = a² − b² (Elip, a lớn nhất) với c² = a² + b² (Hypebol, c lớn nhất), hoặc quên lấy căn khi đọc a, b từ mẫu số a², b².',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Nghiêng nhẹ một ly nước trong suốt: mặt thoáng chất lỏng biến từ hình tròn thành đường Conic nào?'},
      {place: 'home', q: 'Bật đèn bàn có chao hình trụ hắt ánh sáng lên bức tường phẳng ngay bên cạnh: vệt sáng cong hai phía trên tường tạo ra hình dáng đường Conic nào?'},
      {place: 'home', q: 'Cắm hai chiếc đinh cố định lên tấm bìa, quàng vòng dây chùng hơn khoảng cách hai đinh rồi dùng bút kéo căng xoay quanh: em vừa vẽ chính xác đường nào?'},
      {place: 'home', q: 'Quan sát miệng một chiếc chậu cây bầu dục: đo chiều dài nhất (2a) và chiều rộng nhất (2b) để thử viết phương trình chính tắc của Elip đó.'},
      {place: 'road', q: 'Nhìn bóng của chiếc nắp cống tròn hoặc biển báo tròn khi ánh nắng chiếu xiên xuống mặt đường: hình bóng bị kéo dẹt thành đường gì?'},
      {place: 'road', q: 'Quan sát chóa đèn pha ô tô/xe máy đi ngược chiều vào buổi tối: mặt phản xạ dạng Parabol giúp chùm sáng chiếu song song xa hơn thế nào?'},
      {place: 'road', q: 'Nếu nghe tiếng sấm từ hai trạm ghi âm cách nhau một khoảng cố định chênh nhau đúng 2 giây, tập hợp vị trí tia sét nằm trên đường Conic nào (hiệu khoảng cách không đổi)?'},
      {place: 'school', q: 'Trong giờ Địa lý/Vật lý thiên văn, Mặt Trời nằm ở đâu bên trong quỹ đạo Elip của Trái Đất — ở tâm đối xứng hay ở một tiêu điểm F₁?'},
      {place: 'school', q: 'Đường chạy điền kinh quanh sân vận động có dạng gần giống Elip: nếu biết trục lớn 120m và trục nhỏ 80m thì tiêu cự 2c xấp xỉ bao nhiêu?'},
      {place: 'school', q: 'Trong bài toán tích phân lớp 12 tính diện tích miếng vườn hình Elip, việc đổi từ phương trình chính tắc x²/a² + y²/b² = 1 rút y theo x giúp em tính được công thức S = πab.'},
    ],
  },

  'G10T10': {
    pilotLayout: true,
    coreIdea: 'Quy tắc cộng, quy tắc nhân cùng hoán vị (Pₙ), chỉnh hợp (Aₙᵏ) và tổ hợp (Cₙᵏ) là nghệ thuật đếm có hệ thống mà không bỏ sót hay đếm trùng. Đây là nền móng trực tiếp của mọi bài toán Xác suất lớp 10–12 và là phần phân loại quan trọng trong đề TN THPT cũng như ĐGNL.',
    imageWhy: 'Hình minh họa Quy tắc đếm, chỉnh hợp và tổ hợp phân nhánh rõ hai câu hỏi quyết định: “Chia trường hợp (cộng) hay chia công đoạn (nhân)?” và “Có thứ tự (Aₙᵏ) hay không thứ tự (Cₙᵏ)?”.',
    applications: {
      math: [
        'Trực tiếp dùng để tính số phần tử không gian mẫu n(Ω) và biến cố n(A) trong Xác suất cổ điển lớp 10 và Xác suất có điều kiện lớp 12.',
        'Nền tảng cho Nhị thức Newton và bài toán đếm số tự nhiên, chia nhóm, chọn đề trong đề thi THPT & ĐGTD.',
        'Cốt lõi của Toán rời rạc, phân tích độ phức tạp thuật toán và mật mã học ở đại học.',
      ],
      realWorld: [
        'Tính số lượng mật khẩu, mã OTP, biển số xe và mức độ an toàn chống dò mật khẩu trong an ninh mạng.',
        'Lập lịch thi đấu vòng tròn các giải thể thao (số trận đấu = Cₙ²) và xếp lịch trực ca nhân sự.',
        'Tính số cấu hình kiểm thử phần mềm (combinatorial testing) và tổ hợp gen trong sinh học.',
      ],
    },
    takeaways: [
      'Quy tắc cộng dùng khi chia thành các phương án RỜI NHAU hoàn thành trọn công việc; quy tắc nhân dùng khi nối tiếp nhiều CÔNG ĐOẠN bắt buộc.',
      'Hoán vị Pₙ = n! sắp xếp tất cả n phần tử khác nhau; Chỉnh hợp Aₙᵏ = n!/(n−k)! chọn k phần tử CÓ THỨ TỰ; Tổ hợp Cₙᵏ = n!/[k!(n−k)!] chọn k phần tử KHÔNG THỨ TỰ.',
      'Kỹ thuật đếm phần bù: với yêu cầu “có ít nhất một...”, hãy lấy TỔNG số cách trừ đi số cách “không có phần tử nào thỏa”.',
      'Bẫy hay sai: đếm trùng khi tách hai bước chọn (ví dụ “chọn 1 nữ trước rồi chọn 2 người bất kỳ” sẽ lặp!) và quên điều kiện chữ số đầu tiên khác 0 khi lập số tự nhiên.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mật khẩu khóa vali gồm 3 chữ số từ 0 đến 9 (được lặp lại): theo quy tắc nhân có bao nhiêu tổ hợp mật khẩu có thể thử?'},
      {place: 'home', q: 'Tủ đồ có 4 áo sơ mi, 3 quần dài và 2 đôi giày: em có bao nhiêu bộ trang phục khác nhau để mặc đi học mỗi ngày?'},
      {place: 'home', q: 'Sắp xếp 5 cuốn sách giáo khoa khác nhau lên một ngăn kệ: có bao nhiêu cách xếp, và nếu Toán với Lý phải đứng cạnh nhau thì còn mấy cách?'},
      {place: 'home', q: 'Chọn 3 món từ thực đơn 8 món để nấu bữa tối cho gia đình: đây là bài toán chỉnh hợp hay tổ hợp?'},
      {place: 'road', q: 'Từ nhà đến trường có 3 tuyến đường qua cầu A và 2 tuyến đường qua cầu B: tổng số lộ trình đi học dùng quy tắc cộng hay quy tắc nhân?'},
      {place: 'road', q: 'Quan sát biển số xe máy 5 chữ số tại tỉnh em. Nếu chữ số không hạn chế trùng lặp thì một đầu số cấp được tối đa bao nhiêu biển?'},
      {place: 'road', q: 'Vào quán trà sữa chọn 1 trong 5 vị trà, 1 trong 3 mức đường và 2 trong 6 loại topping khác nhau: dùng quy tắc nhân kết hợp tổ hợp tính số ly khác biệt.'},
      {place: 'school', q: 'Lớp có 40 học sinh, bầu ra 1 lớp trưởng, 1 lớp phó và 1 thủ quỹ (mỗi người một chức): dùng A₄₀³ hay C₄₀³?'},
      {place: 'school', q: 'Giải bóng đá khối 10 có 8 lớp đá vòng tròn một lượt: tính nhẩm tổng số trận đấu bằng C₈².'},
      {place: 'school', q: 'Chọn một tổ trực nhật 4 bạn từ 10 nam và 8 nữ sao cho có ít nhất 1 nữ. So sánh tốc độ giữa cách chia 4 trường hợp và cách đếm phần bù.'},
    ],
  },

  'G10T11': {
    pilotLayout: true,
    coreIdea: 'Nhị thức Newton mở rộng hằng đẳng thức bậc 2, bậc 3 lên lũy thừa bậc n bất kỳ với hệ số chính là các số tổ hợp Cₙᵏ từ tam giác Pascal. Thành thạo số hạng tổng quát T_{k+1} giúp em săn điểm nhanh các câu tìm hệ số xᵐ và tính tổng tổ hợp trong đề kiểm tra, ĐGNL và kỳ thi học sinh giỏi.',
    imageWhy: 'Hình minh họa Nhị thức Newton gắn trực tiếp từng hàng của tam giác Pascal với các hệ số khai triển (a + b)ⁿ, giúp em thấy rõ tính đối xứng Cₙᵏ = Cₙ^{n−k} và quy luật giảm dần số mũ của a, tăng dần số mũ của b.',
    applications: {
      math: [
        'Công cụ rút gọn nhanh các tổng tổ hợp lớn (như Cₙ⁰ + Cₙ¹ + ... + Cₙⁿ = 2ⁿ) bằng cách gán x = 1, x = −1 hoặc đạo hàm/tích phân lớp 12.',
        'Xuất hiện thường xuyên trong phần Đại số tổ hợp đề ĐGNL, ĐGTD và chuyên đề ôn thi THPT.',
        'Nền tảng cho phân phối Nhị thức (Binomial Distribution) trong Xác suất thống kê và chuỗi Taylor ở đại học.',
      ],
      realWorld: [
        'Tính phân phối xác suất thành công k lần trong n phép thử độc lập (kiểm tra lỗi sản phẩm, tỷ lệ bấm quảng cáo).',
        'Tính gần đúng tăng trưởng lãi suất kép (1 + r)ⁿ ≈ 1 + nr + Cₙ²r² khi r nhỏ trong tài chính.',
        'Tối ưu hóa thuật toán nén dữ liệu, mã sửa lỗi và cây nhị phân trong khoa học máy tính.',
      ],
    },
    takeaways: [
      'Khai triển (a + b)ⁿ = Σ_{k=0..n} Cₙᵏ · a^{n−k} · bᵏ có đúng n + 1 số hạng; số hạng thứ k + 1 là T_{k+1} = Cₙᵏ · a^{n−k} · bᵏ.',
      'Để tìm hệ số của xᵐ: viết số hạng tổng quát, tách riêng phần hệ số và phần lũy thừa x^{g(k)}, giải phương trình g(k) = m rồi kiểm tra 0 ≤ k ≤ n (k ∈ N).',
      'Kỹ thuật chọn giá trị tính tổng hệ số: với P(x) = (ax + b)ⁿ, thay x = 1 được tổng tất cả hệ số; thay x = −1 được tổng đan dấu.',
      'Bẫy hay sai: nhầm “hệ số của số hạng chứa xᵐ” (chỉ lấy phần số, KHÔNG viết xᵐ) với “số hạng chứa xᵐ” (phải giữ cả xᵐ), và quên dấu trừ khi b mang dấu âm.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tung một đồng xu cân đối 4 lần liên tiếp: các hệ số hàng thứ 4 của tam giác Pascal (1, 4, 6, 4, 1) khớp chính xác với số cách ra 0, 1, 2, 3, 4 mặt ngửa thế nào?'},
      {place: 'home', q: 'Ước lượng nhanh (1,02)⁵ bằng hai số hạng đầu của khai triển (1 + 0,02)⁵ rồi bấm máy kiểm tra độ sai lệch nhỏ đến mức nào.'},
      {place: 'home', q: 'Một tập hợp gồm 5 món đồ ăn vặt trên bàn: tổng C₅⁰ + C₅¹ + ... + C₅⁵ = 2⁵ = 32 cho biết tổng số cách chọn từ 0 đến cả 5 món (kể cả không chọn gì).'},
      {place: 'home', q: 'Tính nhẩm 99⁴ = (100 − 1)⁴ bằng Nhị thức Newton mà không cần đặt phép nhân dọc.'},
      {place: 'road', q: 'Trên lưới ô phố vuông góc từ nhà đến trường cần đi đúng 3 đoạn sang Đông và 2 đoạn lên Bắc: số lộ trình ngắn nhất chính là hệ số C₅² trong (Đ + B)⁵.'},
      {place: 'road', q: 'Giả sử đi qua 5 ngã tư đèn giao thông độc lập, số kịch bản gặp đúng 2 đèn đỏ tương ứng với hệ số tổ hợp nào trong khai triển (Đ + X)⁵?'},
      {place: 'road', q: 'Giá xăng tăng 3% mỗi kỳ trong 4 kỳ liên tiếp: dùng (1 + 0,03)⁴ để thấy tại sao mức tăng thực tế luôn lớn hơn 4 × 3% = 12%.'},
      {place: 'school', q: 'Một bài trắc nghiệm 5 câu Đúng/Sai đoán bừa hoàn toàn: các hệ số hàng 5 của tam giác Pascal giúp em thấy xác suất đúng 2–3 câu cao hơn hẳn đúng 0 hay 5 câu.'},
      {place: 'school', q: 'Trong giờ Sinh học học lai cặp tính trạng (A + a)², (A + a)⁴: tỷ lệ kiểu gen 1:2:1 hay 1:4:6:4:1 chính là hệ số Nhị thức Newton!'},
      {place: 'school', q: 'Khi gặp đề hỏi “số hạng không chứa x” trong khai triển (x² + 1/x)⁶, em đặt số mũ của x bằng mấy để tìm k?'},
    ],
  },

  'G10T12': {
    pilotLayout: true,
    coreIdea: 'Mọi phép đo trong thực tế đều có sai số, còn các số đặc trưng thống kê (trung bình, trung vị, tứ phân vị, phương sai, độ lệch chuẩn) giúp em tóm gọn cả một bảng dữ liệu dài thành vài con số biết nói. Đây là kiến thức trọng tâm của chương trình GDPT 2018 và là cầu nối trực tiếp sang thống kê mẫu ghép nhóm lớp 11–12.',
    imageWhy: 'Hình minh họa Số gần đúng, trung bình và độ phân tán đặt hai tập dữ liệu có cùng số trung bình nhưng độ rộng phân tán khác hẳn nhau cạnh biểu đồ hộp (Box-plot), giúp em hiểu vì sao nhìn riêng số trung bình dễ bị đánh lừa.',
    applications: {
      math: [
        'Nền tảng trực tiếp cho Mẫu số liệu ghép nhóm (lớp 11) và Độ phân tán mẫu ghép nhóm (lớp 12) trong đề TN THPT 2025.',
        'Rèn kỹ năng đọc biểu đồ, phát hiện giá trị ngoại lệ (outlier) bằng IQR trong đề ĐGNL và ĐGTD.',
        'Cơ sở nhập môn Khoa học dữ liệu (Data Science), Thống kê mô tả và Xử lý sai số thí nghiệm ở đại học.',
      ],
      realWorld: [
        'Đánh giá thu nhập dân cư bằng trung vị (median) thay vì trung bình để không bị nhiễu bởi vài người siêu giàu.',
        'Đo độ rủi ro biến động cổ phiếu (volatility chính là độ lệch chuẩn) trong đầu tư tài chính.',
        'Kiểm soát chất lượng sản xuất công nghiệp: sản phẩm có độ lệch chuẩn càng nhỏ thì dây chuyền càng ổn định.',
      ],
    },
    takeaways: [
      'Quy tròn số gần đúng với độ chính xác d: làm tròn đến hàng cao hơn một bậc so với hàng lớn nhất của d; sai số tương đối δ_a ≤ d/|a| dùng để so sánh phép đo nào chính xác hơn.',
      'Xu thế trung tâm: Trung bình (x̄) nhạy với giá trị bất thường; Trung vị (M_e = Q₂) và Tứ phân vị (Q₁, Q₂, Q₃) bền vững hơn (nhớ PHẢI sắp xếp mẫu không giảm trước khi tìm!).',
      'Phát hiện giá trị bất thường (outlier): nằm ngoài đoạn [Q₁ − 1,5·Δ_Q ; Q₃ + 1,5·Δ_Q] với khoảng tứ phân vị Δ_Q = Q₃ − Q₁.',
      'Độ lệch chuẩn s = √(s²) có cùng đơn vị với dữ liệu gốc; bẫy hay sai là nhầm công thức chia cho n (phương sai s²) với chia cho n − 1 (phương sai hiệu chỉnh trên máy tính bỏ túi).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cân một túi gạo ghi 5 kg ± 0,05 kg và cân một chiếc nhẫn vàng ghi 4 g ± 0,01 g: tính sai số tương đối để xem phép cân nào thực chất chính xác hơn.'},
      {place: 'home', q: 'Ghi lại số phút em dùng điện thoại 7 ngày qua rồi tìm trung bình và trung vị. Nếu Chủ nhật em dùng vọt lên 6 tiếng thì đại lượng nào bị kéo lệch mạnh hơn?'},
      {place: 'home', q: 'Theo dõi hóa đơn tiền điện 6 tháng liên tiếp: độ lệch chuẩn lớn hay nhỏ cho thấy mức dùng điện gia đình ổn định quanh năm?'},
      {place: 'home', q: 'Khi mua hàng online thấy hai shop đều đạt 4,7 sao nhưng shop A toàn 4–5 sao còn shop B nhiều 5 sao xen lẫn 1 sao: yếu tố nào đang khác biệt giữa hai shop?'},
      {place: 'road', q: 'Ghi thời gian đi từ nhà đến trường trong 10 buổi sáng. Nếu có 1 buổi kẹt xe mất 45 phút (bình thường 15 phút), kiểm tra xem 45 phút có phải giá trị bất thường theo quy tắc 1,5·IQR không.'},
      {place: 'road', q: 'So sánh hai tuyến xe buýt cùng mất trung bình 25 phút nhưng tuyến 1 lệch chuẩn 2 phút, tuyến 2 lệch chuẩn 9 phút: hôm thi quan trọng em nên chọn tuyến nào?'},
      {place: 'road', q: 'Khi nhìn biển báo khoảng cách “Hà Nội 120 km”, sai số tuyệt đối hợp lý của phép quy tròn đến hàng chục km là bao nhiêu?'},
      {place: 'school', q: 'Hai bạn An và Bình cùng có điểm trung bình Toán 8,0 nhưng điểm của An là (8; 8; 8; 8) còn Bình là (6; 10; 6; 10): ai có độ lệch chuẩn lớn hơn và phong độ ổn định hơn?'},
      {place: 'school', q: 'Trong lớp 40 học sinh, điểm của em cao hơn Q₃ (tứ phân vị thứ ba) nghĩa là em đang nằm trong top bao nhiêu phần trăm của lớp?'},
      {place: 'school', q: 'Trong phòng thí nghiệm Vật lý đo chu kỳ con lắc 5 lần, vì sao thầy cô yêu cầu lấy giá trị trung bình và ghi kèm sai số tuyệt đối?'},
    ],
  },

  'G10T13': {
    pilotLayout: true,
    coreIdea: 'Xác suất cổ điển định lượng khả năng xảy ra của một biến cố bằng tỷ số giữa số kết quả thuận lợi và tổng số kết quả đồng khả năng. Khi phối hợp nhuần nhuyễn kỹ thuật tổ hợp – chỉnh hợp và biến cố đối, em sẽ giải quyết gọn gàng cả bài toán lớp 10 lẫn các câu xác suất phân loại cao trong đề TN THPT.',
    imageWhy: 'Hình minh họa Xác suất cổ điển mô phỏng không gian mẫu Ω như một khung chứa các kết quả đồng khả năng, trong đó vùng biến cố A và phần bù Ā lấp đầy Ω (P(A) + P(Ā) = 1), giúp em hình dung ngay chiến lược lấy 1 trừ đi phần bù.',
    applications: {
      math: [
        'Nền tảng bắt buộc cho Quy tắc cộng – nhân xác suất lớp 11 và Xác suất có điều kiện – Bayes lớp 12 trong đề TN THPT 2025.',
        'Xuất hiện đều đặn 1–2 câu ở đề thi TN THPT, ĐGNL và là phần phân hóa mạnh ở mức Vận dụng cao.',
        'Cơ sở cho Lý thuyết Xác suất, Thống kê suy diễn và Học máy xác suất ở bậc đại học.',
      ],
      realWorld: [
        'Định giá bảo hiểm, kiểm định chất lượng lô hàng (lấy mẫu ngẫu nhiên kiểm tra phế phẩm).',
        'Thiết kế thuật toán ngẫu nhiên (Monte Carlo), cân bằng tỷ lệ rơi vật phẩm (drop rate) trong game.',
        'Tính xác suất di truyền gen trong Y sinh học và dự báo rủi ro thời tiết.',
      ],
    },
    takeaways: [
      'Công thức cổ điển P(A) = n(A) / n(Ω) chỉ áp dụng khi không gian mẫu hữu hạn và các kết quả ĐỒNG KHẢ NĂNG; luôn có 0 ≤ P(A) ≤ 1.',
      'Quy tắc vàng cho từ khóa “có ít nhất một...”: tính biến cố đối Ā (“không có phần tử nào...”) rồi lấy P(A) = 1 − P(Ā).',
      'Đồng bộ cách đếm giữa tử số n(A) và mẫu số n(Ω): nếu mẫu số dùng tổ hợp Cₙᵏ (không thứ tự) thì tử số cũng phải đếm không thứ tự; nếu mẫu số có thứ tự (Aₙᵏ hoặc quy tắc nhân) thì tử số cũng phải có thứ tự.',
      'Bẫy hay sai: coi tổng hai mặt xúc xắc từ 2 đến 12 là đồng khả năng (sai! Có 36 cặp kết quả đồng khả năng, tổng 7 có 6 cách còn tổng 2 chỉ có 1 cách).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Rút ngẫu nhiên 2 chiếc tất từ ngăn kéo có 4 chiếc đen và 2 chiếc trắng trong phòng tối: tính nhanh xác suất rút được 2 chiếc cùng màu.'},
      {place: 'home', q: 'Tung 2 con xúc xắc trong trò chơi cờ tỷ phú: vì sao tổng điểm bằng 7 lại dễ ra nhất trong tất cả các tổng từ 2 đến 12?'},
      {place: 'home', q: 'Trên mâm có 6 cái bánh nhân đậu và 4 cái bánh nhân thịt giống hệt vỏ ngoài: lấy ngẫu nhiên 2 cái, xác suất có ít nhất 1 cái nhân thịt tính bằng biến cố đối thế nào?'},
      {place: 'home', q: 'Trộn ngẫu nhiên 3 chìa khóa giống nhau trong chùm: xác suất mở được cửa ngay lần thử đầu tiên là bao nhiêu, và nếu bỏ chìa sai đi thì lần thứ hai tăng lên bao nhiêu?'},
      {place: 'road', q: 'Rút thăm trúng thưởng tại siêu thị gồm 100 phiếu có 5 phiếu trúng quà: nếu lấy 2 phiếu cùng lúc, dùng tổ hợp nhẩm xác suất trúng ít nhất 1 quà.'},
      {place: 'road', q: 'Quan sát 2 chữ số cuối của một biển số xe chạy ngang qua: xác suất hai chữ số đó giống nhau (như 11, 22,..., 99, 00) là bao nhiêu?'},
      {place: 'road', q: 'Giả sử mỗi lần qua một ngã tư đèn đỏ chiếm 40% chu kỳ đèn: vì sao xác suất gặp đèn xanh 3 ngã tư liên tiếp nhỏ hơn rất nhiều so với 1 ngã tư?'},
      {place: 'school', q: 'Cô giáo gọi ngẫu nhiên 2 bạn lên kiểm tra bài cũ trong tổ 10 bạn (em mới thuộc bài một nửa số câu): không gian mẫu có bao nhiêu cách chọn?'},
      {place: 'school', q: 'Trong một đề trắc nghiệm 4 đáp án A, B, C, D, nếu khoanh lụi 3 câu liên tiếp thì xác suất đúng ít nhất 1 câu là 1 − (3/4)³ ≈ 57,8% — thử kiểm tra lại phép tính này.'},
      {place: 'school', q: 'Xếp ngẫu nhiên 5 bạn thành một hàng ngang chụp ảnh kỷ yếu: xác suất để hai bạn thân luôn đứng cạnh nhau là bao nhiêu?'},
    ],
  },

  'G10T14': {
    pilotLayout: true,
    coreIdea: 'Miền xác định đặt ra “ranh giới hợp pháp” cho biến x trước mọi bước tính toán, còn kỹ năng đọc đồ thị giúp em nhìn ra ngay tập giá trị, khoảng đồng biến – nghịch biến và số nghiệm phương trình f(x) = m chỉ bằng một đường thẳng nằm ngang. Đây là kỹ năng xuyên suốt quyết định tốc độ làm đề trắc nghiệm lớp 10–12.',
    imageWhy: 'Hình minh họa Miền xác định và đọc đồ thị hàm số chiếu trực tiếp đường cong xuống trục hoành Ox (tập xác định) và trục tung Oy (tập giá trị), cùng đường thẳng ngang y = m cắt đồ thị để đếm nghiệm tương giao.',
    applications: {
      math: [
        'Kỹ năng xương sống cho chương Khảo sát hàm số lớp 12: biện luận số nghiệm phương trình f(x) = m bằng tương giao đồ thị.',
        'Xuất hiện dày đặc trong các câu hỏi Đọc biểu đồ – đồ thị hàm số của đề TN THPT 2025, ĐGNL và SAT.',
        'Trực tiếp ứng dụng khi phân tích dữ liệu tín hiệu, đồ thị cảm biến và giao điểm cung – cầu kinh tế.',
      ],
      realWorld: [
        'Đọc biểu đồ giá chứng khoán, nhiệt độ theo giờ, lưu lượng truy cập web để nhận diện vùng tăng trưởng và đỉnh/đáy.',
        'Xác định điểm hòa vốn (giao điểm đường doanh thu và đường chi phí) trong quản trị kinh doanh.',
        'Kiểm tra giới hạn đầu vào hợp lệ (input validation) trong lập trình phần mềm để tránh lỗi chia cho 0 hay căn số âm.',
      ],
    },
    takeaways: [
      'Ba điều kiện xác định cơ bản: mẫu số B(x) ≠ 0; biểu thức trong căn bậc chẵn A(x) ≥ 0; căn bậc chẵn nằm dưới mẫu thì A(x) > 0.',
      'Đọc đồ thị chuẩn xác: Tập xác định chiếu lên trục HOÀNH Ox; Tập giá trị chiếu lên trục TUNG Oy; khoảng đồng biến/nghịch biến luôn kết luận theo biến x (trên Ox), KHÔNG viết theo y.',
      'Tương giao đồ thị: số nghiệm thực của phương trình f(x) = m chính là số giao điểm của đồ thị y = f(x) và đường thẳng nằm ngang y = m.',
      'Bẫy hay sai: với hàm cho bởi nhiều công thức, thay x vào nhầm nhánh không chứa x; hoặc viết khoảng đồng biến bằng dấu “∪” thay vì chữ “và”.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Xem biểu đồ nhiệt độ 24 giờ trên app thời tiết: khoảng thời gian nhiệt độ tăng (đồng biến) là từ mấy giờ đến mấy giờ, và tập giá trị nhiệt độ hôm nay nằm trong đoạn nào?'},
      {place: 'home', q: 'Mở bảng giá điện sinh hoạt bậc thang: đây chính là một hàm số cho bởi nhiều công thức theo từng khoảng kWh tiêu thụ.'},
      {place: 'home', q: 'Kiểm tra biểu đồ phần trăm pin điện thoại tụt theo thời gian trong phần Cài đặt: điểm đồ thị đi lên đột ngột biểu thị điều gì?'},
      {place: 'home', q: 'Một công thức tính chỉ số BMI = m / h² có miền xác định thực tế của chiều cao h và cân nặng m phải thỏa mãn điều kiện nào?'},
      {place: 'road', q: 'Nhìn biểu đồ cước taxi (giá mở cửa cho 1 km đầu, sau đó tính giá khác cho các km tiếp theo): đồ thị giá tiền theo quãng đường có bị gãy khúc tại x = 1 không?'},
      {place: 'road', q: 'Đọc biểu đồ độ cao cung đường chạy bộ trên đồng hồ thể thao: đoạn đường dốc lên tương ứng đồ thị đồng biến, còn đỉnh dốc là điểm cao nhất trên trục nào?'},
      {place: 'road', q: 'So sánh hai đồ thị quãng đường theo thời gian của hai xe cùng xuất phát: giao điểm của hai đường thẳng trên đồ thị cho biết thông tin gì?'},
      {place: 'school', q: 'Nhìn biểu đồ điểm thi thử của em qua 6 lần thi: kẻ một đường ngang tại mốc mục tiêu y = 8,0 để đếm nhanh số lần em đã vượt mục tiêu.'},
      {place: 'school', q: 'Trong giờ Hóa/Sinh, đọc đồ thị tốc độ phản ứng theo nhiệt độ: vùng nhiệt độ làm enzyme hoạt động chính là miền xác định thực tế của đồ thị.'},
      {place: 'school', q: 'Vẽ nhanh một đường cong bất kỳ rồi kiểm tra “quy tắc đường thẳng đứng”. Nếu một đường dọc cắt đồ thị tại 2 điểm thì đó có còn là đồ thị hàm số y = f(x) không?'},
    ],
  },

  'G10T15': {
    pilotLayout: true,
    coreIdea: 'Ngoài góc nhìn đồ thị hàm bậc hai, Parabol còn có định nghĩa hình học sâu sắc: tập hợp mọi điểm cách đều một tiêu điểm F và một đường chuẩn Δ. Chính tính chất phản xạ hội tụ mọi tia song song về tiêu điểm F làm nên giá trị kỹ thuật vượt trội của gương cầu parabol, ăng-ten chảo và đèn pha.',
    imageWhy: 'Hình minh họa Parabol: tiêu điểm và đường chuẩn thể hiện rõ đoạn MF = MH (vuông góc đường chuẩn) cùng đường đi của chùm tia sáng song song trục đối xứng sau khi phản xạ đều đi qua đúng tiêu điểm F.',
    applications: {
      math: [
        'Hoàn thiện chuyên đề 3 đường Conic lớp 10 và giải quyết nhóm câu hỏi hình học tọa độ – bán kính qua tiêu MF = x_M + p/2.',
        'Xuất hiện ở bài toán thực tế về chảo thu sóng, đèn pha và gương năng lượng mặt trời trong đề TN THPT 2025 & ĐGNL.',
        'Kết nối với quang hình học và phương trình mặt paraboloid trong Vật lý – Kỹ thuật đại học.',
      ],
      realWorld: [
        'Thiết kế ăng-ten chảo vệ tinh (đặt bộ thu tín hiệu đúng tại tiêu điểm F để thu trọn sóng yếu từ vũ trụ).',
        'Chế tạo đèn pha ô tô, đèn pin (đặt bóng đèn tại tiêu điểm F để phát ra chùm tia sáng song song chiếu cực xa).',
        'Bếp năng lượng mặt trời và kính thiên văn phản xạ dùng gương parabol hội tụ nhiệt và ánh sáng.',
      ],
    },
    takeaways: [
      'Parabol chính tắc (P): y² = 2px (p > 0) có đỉnh O(0; 0), trục đối xứng Ox, tiêu điểm F(p/2; 0), đường chuẩn Δ: x = −p/2 và tham số tiêu p = d(F, Δ).',
      'Bán kính qua tiêu của điểm M(x_M; y_M) ∈ (P) là MF = d(M, Δ) = x_M + p/2 (rút gọn rất nhanh mà không cần dùng công thức căn bậc hai!).',
      'Khi đặt Parabol đứng y = ax² (a > 0) cho bài toán chảo thu sóng/đèn pha: đổi vai trò x, y ta có 2p = 1/a ⇒ tiêu điểm nằm trên trục tung tại F(0; 1/(4a)).',
      'Bẫy hay sai: đọc nhầm p từ hệ số 2p (ví dụ y² = 8x thì 2p = 8 ⇒ p = 4 và tiêu điểm F(2; 0), KHÔNG phải F(4; 0)!).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát chảo thu truyền hình vệ tinh (K+ hoặc chảo trên mái nhà). Vì sao đầu thu nhỏ luôn được gắn nhô ra đúng giữa lòng chảo trên một thanh đỡ?'},
      {place: 'home', q: 'Tháo nhẹ mặt kính một chiếc đèn pin cũ: vị trí bóng LED nằm ở đáy gương phản xạ chính là vị trí nào của đường Parabol?'},
      {place: 'home', q: 'Đo đường kính miệng một chiếc chảo vệ tinh là 60cm và độ sâu tâm chảo là 10cm: lập phương trình y = ax² để tính khoảng cách từ đáy chảo đến bộ thu (tiêu điểm).'},
      {place: 'home', q: 'Vì sao chảo năng lượng mặt trời có thể đun sôi nước tại một điểm duy nhất khi hướng thẳng mặt chảo về phía Mặt Trời?'},
      {place: 'road', q: 'Nhìn cụm đèn pha xe máy/ô tô buổi tối. Nếu bóng đèn bị lắp lệch khỏi tiêu điểm F của chóa đèn thì chùm sáng chiếu ra đường bị ảnh hưởng thế nào?'},
      {place: 'road', q: 'Quan sát các trạm phát sóng viễn thông có những chiếc đĩa tròn lớn hướng thẳng về phía nhau trên đỉnh tòa nhà. Tính chất nào của Parabol giúp truyền sóng đi xa ít thất thoát?'},
      {place: 'road', q: 'Trong một số công viên khoa học có hai chiếc “đĩa nói chuyện” đặt cách xa nhau hàng chục mét: người nói khẽ ở tiêu điểm đĩa A mà người ở tiêu điểm đĩa B vẫn nghe rõ vì sao?'},
      {place: 'school', q: 'Trong giờ Vật lý phần Quang học, so sánh tiêu cự f của gương cầu lõm với khoảng cách p/2 từ đỉnh đến tiêu điểm Parabol.'},
      {place: 'school', q: 'Với Parabol y² = 12x, hãy nhẩm nhanh khoảng cách từ điểm M(3; 6) đến tiêu điểm F bằng công thức bán kính qua tiêu MF = x_M + p/2.'},
      {place: 'school', q: 'Khi làm bài mô hình cầu vòm hoặc kính thiên văn ở CLB STEM, em dùng đường chuẩn và tiêu điểm để kiểm tra độ chuẩn xác của đường cong Parabol như thế nào?'},
    ],
  },

  // =========================================================================
  // TOÁN LỚP 11 (G11T01 – G11T16)
  // =========================================================================
  'G11T01': {
    pilotLayout: true,
    coreIdea: 'Hàm số lượng giác mở rộng sin, cos, tan, cot ra toàn bộ trục số thực nhờ đơn vị Radian và đường tròn lượng giác, mô tả hoàn hảo mọi hiện tượng dao động tuần hoàn. Thuần thục công thức lượng giác và tính chẵn lẻ – tuần hoàn là chìa khóa cho phương trình lượng giác, đạo hàm – tích phân lớp 12 và Vật lý dao động điều hòa.',
    imageWhy: 'Hình minh họa Hàm số lượng giác nối trực tiếp vòng quay trên đường tròn lượng giác với đồ thị sóng hình sin trải dài theo trục Ox, giúp em nhìn rõ chu kỳ 2π, biên độ [−1; 1] và tính đối xứng chẵn/lẻ.',
    applications: {
      math: [
        'Nền tảng trực tiếp cho Phương trình lượng giác (G11T02), Đạo hàm lượng giác và Tích phân đổi biến lượng giác lớp 12.',
        'Xuất hiện trong bài toán dao động điều hòa, mạch xoay chiều (Vật lý 12 Khối A/A1) và câu đọc đồ thị lượng giác đề ĐGNL.',
        'Cơ sở của biến đổi Fourier (phân tích sóng thành tổng các hàm sin/cos) trong Xử lý tín hiệu và AI âm thanh.',
      ],
      realWorld: [
        'Mô hình hóa sóng âm thanh, dòng điện xoay chiều 50 Hz và sóng điện từ Wi-Fi/5G.',
        'Dự báo thủy triều lên xuống, chu kỳ số giờ nắng trong năm và nhịp sinh học tuần hoàn.',
        'Tính góc quay khớp robot, chuyển động đu quay vòng tròn và đồ họa chuyển động mượt.',
      ],
    },
    takeaways: [
      'Đổi đơn vị: 180° = π rad (do đó 1 rad ≈ 57,3°); độ dài cung tròn bán kính R chắn góc α rad là l = R·α.',
      'Công thức cốt lõi: sin²x + cos²x = 1; sin(a ± b) = sin a cos b ± cos a sin b; cos(a ± b) = cos a cos b ∓ sin a sin b; nhân đôi sin 2x = 2 sin x cos x và cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x.',
      'Tập xác định & tính chẵn lẻ: y = cos x là hàm CHẴN (đối xứng qua Oy); y = sin x, tan x, cot x là hàm LẺ (đối xứng qua O); tan x xác định khi x ≠ π/2 + kπ, cot x khi x ≠ kπ.',
      'Chu kỳ tuần hoàn cơ bản: sin(ax + b), cos(ax + b) có T = 2π/|a|; tan(ax + b), cot(ax + b) có T = π/|a|; bẫy hay sai là quên chia cho |a| hoặc quên điều kiện cos x ≠ 0 khi tìm TXĐ.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Trong 15 phút, kim phút quay một góc bao nhiêu rađian? Quy ước chiều quay ngược kim đồng hồ là chiều dương.'},
      {place: 'home', q: 'Biểu đồ nhiệt độ trung bình theo từng tháng trong năm ở nơi em sống lặp lại đều đặn sau 12 tháng — đó là chu kỳ T bằng bao nhiêu của mô hình hàm sin?'},
      {place: 'home', q: 'Khi cắm sạc điện thoại vào ổ điện xoay chiều 220V – 50Hz ở nhà, dòng điện đổi chiều theo đồ thị hàm sin bao nhiêu chu kỳ trong 1 giây?'},
      {place: 'home', q: 'Cánh quạt trần quay đều 180 vòng/phút: tốc độ góc của cánh quạt tính theo radian/giây là bao nhiêu?'},
      {place: 'road', q: 'Bánh xe đạp bán kính R = 35 cm lăn được góc 2π radian thì xe đi tiến được đoạn thẳng dài đúng bằng công thức cung tròn nào?'},
      {place: 'road', q: 'Ngồi trên vòng đu quay khổng lồ bán kính 20m: độ cao của cabin theo thời gian t là hàm h(t) = 22 − 20·cos(ωt), vậy cabin cao nhất và thấp nhất bao nhiêu mét?'},
      {place: 'road', q: 'Quan sát bảng lịch thủy triều (hoặc giờ mặt trời mọc theo mùa). Vì sao đường cong nối đỉnh triều – chân triều có dạng sóng hình sin?'},
      {place: 'school', q: 'Trong giờ Vật lý 11–12 viết phương trình dao động điều hòa x = A·cos(ωt + φ): biên độ A và chu kỳ T = 2π/ω tương ứng trực tiếp với kiến thức nào của hàm lượng giác?'},
      {place: 'school', q: 'Khi nghe nốt nhạc La chuẩn 440 Hz trong giờ Âm nhạc, sóng âm có đồ thị hàm sin tuần hoàn với chu kỳ bao nhiêu giây?'},
      {place: 'school', q: 'Thử kiểm tra nhanh giá trị sin(30°) và sin(30 rad) trên máy tính bỏ túi để thấy sự khác biệt khổng lồ khi quên chuyển chế độ Độ/Radian.'},
    ],
  },

  'G11T02': {
    pilotLayout: true,
    coreIdea: 'Khác với phương trình đại số chỉ có hữu hạn nghiệm, phương trình lượng giác thường cho vô số nghiệm lặp theo chu kỳ k2π hoặc kπ. Kỹ năng giải gọn họ nghiệm cơ bản, kết hợp điều kiện xác định và lọc nghiệm trên đoạn [a; b] là phần ghi điểm chắc chắn trong đề kiểm tra lớp 11 và câu trả lời ngắn TN THPT 2025.',
    imageWhy: 'Hình minh họa Phương trình lượng giác biểu diễn giao điểm của đường thẳng đứng/ngang với đường tròn lượng giác, giúp em thấy ngay vì sao sin x = a và cos x = a cho 2 họ nghiệm đối xứng (trừ các điểm đặc biệt ±1, 0).',
    applications: {
      math: [
        'Trực tiếp dùng để giải phương trình đạo hàm y′ = 0 của hàm lượng giác khi tìm cực trị và GTLN – GTNN lớp 12.',
        'Xuất hiện ở câu hỏi tìm số nghiệm trên đoạn [a; b] trong đề TN THPT 2025, ĐGNL và bài toán Vật lý xác định thời điểm vật qua vị trí x₀.',
        'Nền tảng giải phương trình sóng, tìm điểm nút/bụng sóng dừng và cộng hưởng trong Vật lý – Kỹ thuật.',
      ],
      realWorld: [
        'Tìm các thời điểm trong ngày mà mực nước thủy triều đạt đúng độ cao đủ cho tàu lớn cập cảng.',
        'Xác định thời điểm điện áp xoay chiều đạt ngưỡng kích hoạt mạch bảo vệ trong kỹ thuật điện.',
        'Tính các góc phóng pháo hoa hoặc vòi phun nước để tia đạt đúng tầm xa mục tiêu.',
      ],
    },
    takeaways: [
      '4 phương trình cơ bản: sin x = sin α ⇔ x = α + k2π hoặc x = π − α + k2π; cos x = cos α ⇔ x = ±α + k2π; tan x = tan α ⇔ x = α + kπ; cot x = cot α ⇔ x = α + kπ (k ∈ Z).',
      'Trường hợp đặc biệt cho 1 họ nghiệm: sin x = 0 ⇔ x = kπ; sin x = ±1 ⇔ x = ±π/2 + k2π; cos x = 0 ⇔ x = π/2 + kπ; cos x = 1 ⇔ x = k2π; cos x = −1 ⇔ x = π + k2π.',
      'Lọc nghiệm trên đoạn [a; b]: giải bất phương trình a ≤ x(k) ≤ b để tìm tất cả các số nguyên k, rồi đếm hoặc cộng tổng các nghiệm tương ứng.',
      'Bẫy hay sai: quên điều kiện |m| ≤ 1 với sin x = m, cos x = m; quên loại nghiệm làm mẫu bằng 0 (như cos x = 0 khi có tan x); và viết lẫn lộn độ với radian (như 30° + k2π!).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mực nước triều tại cửa sông mô hình bởi h(t) = 3 + 1,5·sin(πt/6): muốn biết những giờ nào trong ngày mực nước đạt 3,75m, em cần giải phương trình lượng giác nào?'},
      {place: 'home', q: 'Một con lắc đồng hồ quả lắc đi qua vị trí cân bằng (cos = 0) hai lần trong mỗi chu kỳ: hai thời điểm đó ứng với hai điểm nào trên đường tròn lượng giác?'},
      {place: 'home', q: 'Nhiệt độ trong ngày dao động quanh 28°C theo hàm T(t) = 28 − 4·cos(π(t−2)/12): tìm thời điểm nhiệt độ chạm mốc 30°C trên đoạn [0; 24].'},
      {place: 'home', q: 'Trong máy biến tần gia dụng, giải phương trình sin(100πt) = 1/2 trên khoảng 1 giây cho biết bao nhiêu lần điện áp chạm nửa biên độ.'},
      {place: 'road', q: 'Đi chơi vòng đu quay có độ cao h(t) = 15 − 12·cos(πt/10) (phút): giải h(t) = 21 để biết những lúc nào em đang ở độ cao 21m ngắm toàn cảnh thành phố.'},
      {place: 'road', q: 'Đèn pha của một ngọn hải đăng quay đều 2 vòng/phút: góc chiếu sáng quét đúng vào vị trí con tàu theo chu kỳ k·T lặp lại thế nào?'},
      {place: 'road', q: 'Trên đường dốc khi góc nghiêng α thỏa sin α = 0,1: vì góc dốc thực tế nằm trong (0; π/2), em chỉ giữ lại bao nhiêu nghiệm trong vô số họ nghiệm của sin α = 0,1?'},
      {place: 'school', q: 'Trong bài Vật lý dao động điều hòa x = 4·cos(2πt), tìm thời điểm vật đi qua vị trí x = 2 lần thứ 3 chính là bài toán lọc nghiệm lượng giác trên [0; +∞).'},
      {place: 'school', q: 'Khi giải phương trình 2sin²x − 3sin x + 1 = 0, vì sao em cần kiểm tra ngay nghiệm t = 1 và t = 1/2 đều thuộc [−1; 1] trước khi giải tiếp ra x?'},
      {place: 'school', q: 'Thử biểu diễn các nghiệm của sin 2x = 0 trên đường tròn lượng giác: có đúng 4 điểm ngọn chia đều đường tròn thành 4 cung bằng nhau không?'},
    ],
  },

  'G11T03': {
    pilotLayout: true,
    coreIdea: 'Cấp số cộng (CSC) là dãy số tăng hoặc giảm đều theo một bước cố định (công sai d), giống như các bậc cầu thang cao bằng nhau. Chỉ với hai công thức số hạng tổng quát uₙ và tổng Sₙ, em có thể giải quyết nhanh hàng loạt bài toán xếp hàng, trả góp, tích lũy đều và câu trắc nghiệm chắc điểm trong đề TN THPT.',
    imageWhy: 'Hình minh họa Cấp số cộng biểu diễn các số hạng như những cột bậc thang chênh đều nhau một đoạn d, đồng thời minh họa mẹo ghép cặp đầu–cuối (u₁ + uₙ) của Gauss để suy ra ngay công thức tổng Sₙ.',
    applications: {
      math: [
        'Câu nhận biết – thông hiểu ăn điểm nhanh trong đề TN THPT và xuất hiện trong bài toán ứng dụng thực tế ở đề ĐGNL.',
        'Rèn tư duy quy nạp, giải hệ hai ẩn (u₁, d) và kết nối với hàm số bậc nhất u(n) = dn + (u₁ − d).',
        'Cơ sở phân tích độ phức tạp vòng lặp lồng nhau 1 + 2 + ... + n = n(n+1)/2 trong Tin học và Thuật toán.',
      ],
      realWorld: [
        'Thiết kế số ghế tăng dần từng hàng trong rạp chiếu phim, nhà hát, sân vận động hình rẻ quạt.',
        'Lập kế hoạch tiết kiệm tăng đều hàng tháng, lộ trình tăng lương định kỳ hoặc lịch trả nợ gốc chia đều.',
        'Tính tổng số ống nước/gạch xếp theo hình kim tự tháp nhiều tầng tại công trường xây dựng.',
      ],
    },
    takeaways: [
      'Định nghĩa: u_{n+1} = uₙ + d (∀n ≥ 1); tính chất ba số hạng liên tiếp a, b, c lập thành CSC ⇔ a + c = 2b.',
      'Số hạng tổng quát: uₙ = u₁ + (n − 1)d (chú ý là (n − 1) khoảng cách, KHÔNG phải n!).',
      'Tổng n số hạng đầu: Sₙ = n(u₁ + uₙ)/2 = n[2u₁ + (n − 1)d]/2.',
      'Bẫy hay sai: quên điều kiện n nguyên dương khi giải phương trình tìm n từ Sₙ, hoặc nhầm d = u₂ − u₁ thành u₁ − u₂ khiến sai dấu công sai.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em tiết kiệm bỏ heo đất ngày đầu 5.000đ, mỗi ngày sau bỏ nhiều hơn ngày trước 2.000đ: dùng công thức Sₙ tính xem sau 30 ngày em có bao nhiêu tiền?'},
      {place: 'home', q: 'Tập chống đẩy theo lộ trình ngày 1 làm 10 cái, mỗi ngày tăng thêm 3 cái: ngày thứ 20 em chống đẩy bao nhiêu cái và tổng 20 ngày được bao nhiêu?'},
      {place: 'home', q: 'Một chiếc cầu thang có độ cao mỗi bậc đúng 18 cm: độ cao của từng bậc so với sàn nhà lập thành cấp số cộng với công sai d bằng bao nhiêu?'},
      {place: 'home', q: 'Gói gửi tiết kiệm cộng đều 2 triệu đồng vào tài khoản mỗi tháng (chưa tính lãi): sau 1 năm số dư tăng theo cấp số cộng với u₁ và d là bao nhiêu?'},
      {place: 'road', q: 'Đi xe taxi với giá mở cửa 15.000đ cho km đầu tiên và thêm 12.000đ mỗi km tiếp theo: số tiền cước sau 1, 2, 3,..., n km lập thành dãy số gì?'},
      {place: 'road', q: 'Nhìn các cột mốc cây số dọc quốc lộ đặt cách đều 100m (cột H1, H2,..., H9): khoảng cách từ điểm xuất phát đến từng cột mốc lập thành cấp số cộng nào?'},
      {place: 'road', q: 'Một xe ô tô đang chạy rồi phanh giảm tốc đều: quãng đường đi được trong từng giây liên tiếp giảm đều một lượng không đổi — đây là CSC có công sai âm hay dương?'},
      {place: 'school', q: 'Hội trường của trường có hàng đầu 16 ghế, mỗi hàng sau nhiều hơn hàng trước 2 ghế, gồm 15 hàng: nhẩm nhanh sức chứa tối đa của hội trường.'},
      {place: 'school', q: 'Đặt mục tiêu ôn từ vựng tiếng Anh tuần 1 học 30 từ, mỗi tuần tăng thêm 10 từ: sau 10 tuần em tích lũy được tổng cộng bao nhiêu từ mới?'},
      {place: 'school', q: 'Nếu ba góc của một tam giác lập thành cấp số cộng, dùng tính chất a + c = 2b chứng minh ngay tam giác đó chắc chắn có một góc bằng 60°!'},
    ],
  },

  'G11T04': {
    pilotLayout: true,
    coreIdea: 'Cấp số nhân (CSN) mô tả mọi quá trình tăng trưởng hoặc suy giảm theo tỷ lệ phần trăm không đổi qua từng kỳ (công bội q) — từ lãi suất kép ngân hàng, phân bào sinh học đến phóng xạ hạt nhân. Đặc biệt, tổng CSN lùi vô hạn (|q| < 1) mở ra cánh cửa đầu tiên dẫn vào khái niệm Giới hạn và chuỗi vô hạn.',
    imageWhy: 'Hình minh họa Cấp số nhân cho thấy đường cong tăng vọt theo lũy thừa khi q > 1 và thu hẹp dần về 0 khi |q| < 1, đối lập rõ nét với bậc thang tuyến tính của Cấp số cộng.',
    applications: {
      math: [
        'Nền tảng trực tiếp cho Giới hạn dãy số (G11T05), Hàm số mũ – Logarit (G11T07–08) và bài toán lãi suất kép – trả góp TN THPT 2025.',
        'Xuất hiện thường xuyên ở bài toán hình học fractal vô hạn (tam giác/hình vuông lồng nhau) trong đề ĐGNL và ĐGTD.',
        'Cơ sở cho định giá dòng tiền chiết khấu (NPV), trái phiếu và chuỗi lũy thừa trong Tài chính – Kỹ thuật.',
      ],
      realWorld: [
        'Tính tiền gửi tiết kiệm lãi suất kép, tiền trả góp hàng tháng (annuity) và lạm phát kinh tế.',
        'Mô hình hóa sự nhân đôi của vi khuẩn, lan truyền virus/bài đăng mạng xã hội và chu kỳ bán rã phóng xạ.',
        'Tính tổng quãng đường một quả bóng nảy liên tiếp nhiều lần trên sàn trước khi dừng hẳn.',
      ],
    },
    takeaways: [
      'Định nghĩa: u_{n+1} = uₙ·q (∀n ≥ 1); tính chất ba số hạng liên tiếp a, b, c lập thành CSN ⇔ b² = a·c.',
      'Số hạng tổng quát: uₙ = u₁·q^{n−1}; tổng n số hạng đầu: Sₙ = u₁·(1 − qⁿ)/(1 − q) với q ≠ 1 (nếu q = 1 thì Sₙ = n·u₁).',
      'Tổng cấp số nhân lùi vô hạn (|q| < 1): S = u₁ / (1 − q) — công cụ giải siêu nhanh bài toán bóng nảy, số thập phân vô hạn tuần hoàn và hình lồng nhau.',
      'Bẫy hay sai: tăng trưởng r% mỗi kỳ có công bội q = 1 + r (KHÔNG phải q = r!), và khi giải q² = 4 quên xét cả hai trường hợp q = 2 và q = −2 nếu đề không cho CSN dương.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Gửi tiết kiệm 10 triệu đồng lãi kép 6%/năm: số tiền sau 1, 2, 3,..., n năm lập thành CSN với công bội q bằng bao nhiêu?'},
      {place: 'home', q: 'Gấp đôi một tờ giấy dày 0,1 mm liên tiếp: sau 10 lần gấp nó dày bao nhiêu cm, và vì sao chỉ cần khoảng 42 lần gấp (về mặt toán học) là chạm tới Mặt Trăng?'},
      {place: 'home', q: 'Thả một quả bóng cao su từ độ cao 2m, mỗi lần chạm sàn bóng nảy lên bằng 3/4 độ cao cũ: dùng tổng CSN lùi vô hạn tính tổng quãng đường bóng đi được đến lúc dừng.'},
      {place: 'home', q: 'Một chiếc điện thoại mới giá 15 triệu đồng, mỗi năm khấu hao giảm 20% giá trị so với năm trước: sau 4 năm giá trị còn lại là bao nhiêu?'},
      {place: 'road', q: 'Một bài đăng trên mạng xã hội ban đầu có 3 người chia sẻ, mỗi giờ mỗi người lại lan truyền sang 2 người mới: sau 10 giờ tổng số lượt chia sẻ là bao nhiêu?'},
      {place: 'road', q: 'Xe máy giảm giá trị sử dụng theo tỷ lệ phần trăm mỗi năm: vì sao năm đầu mất giá nhiều tiền hơn hẳn năm thứ 5 dù tỷ lệ % giảm như nhau?'},
      {place: 'road', q: 'Cây xanh ven đường tăng chiều cao thêm 15% mỗi năm: so sánh tốc độ tăng của CSN này với việc tăng đều 20 cm/năm trong 15 năm.'},
      {place: 'school', q: 'Đổi số thập phân vô hạn tuần hoàn 0,333... = 0,3 + 0,03 + 0,003 + ... thành phân số 1/3 bằng chính công thức tổng CSN lùi vô hạn!'},
      {place: 'school', q: 'Trong phòng thí nghiệm Sinh học, một vi khuẩn cứ 20 phút lại phân đôi một lần: sau 4 giờ (12 chu kỳ) từ 1 tế bào sẽ tạo ra bao nhiêu tế bào?'},
      {place: 'school', q: 'Vẽ hình vuông cạnh 4 cm, nối trung điểm 4 cạnh tạo hình vuông thứ hai, lặp lại vô hạn lần: tổng diện tích tất cả các hình vuông lập thành CSN lùi vô hạn có q = 1/2.'},
    ],
  },

  'G11T05': {
    pilotLayout: true,
    coreIdea: 'Giới hạn dãy số trả lời câu hỏi nền tảng của Giải tích: khi chỉ số n tiến ra vô cực, giá trị uₙ sẽ áp sát một con số xác định hay tăng vượt mọi biên độ? Thành thạo ba kỹ thuật cốt lõi — chia bậc cao nhất, nhân liên hợp và so sánh cơ số lũy thừa — giúp em chuyển thẳng sang giới hạn hàm số và đạo hàm cực kỳ nhẹ nhàng.',
    imageWhy: 'Hình minh họa Giới hạn dãy số chấm các điểm (n; uₙ) chạy dọc sát vào đường tiệm cận ngang y = L, nhấn mạnh rằng dãy chỉ cần tiến gần L tùy ý chứ không bắt buộc phải chạm đúng L.',
    applications: {
      math: [
        'Bước đệm trực tiếp cho Giới hạn hàm số (G11T06), Đường tiệm cận đồ thị (G12T03) và định nghĩa Tích phân (tổng Riemann).',
        'Xuất hiện trong phần Giải tích đề ĐGNL, ĐGTD và các bài toán hội tụ dãy số truy hồi.',
        'Cơ sở cho phân tích hội tụ thuật toán lặp (Newton, Gradient Descent) trong Khoa học máy tính và AI.',
      ],
      realWorld: [
        'Tính giới hạn nồng độ thuốc trong máu khi bệnh nhân uống liều lặp lại đều đặn hàng ngày (trạng thái ổn định).',
        'Xác định giới hạn tăng trưởng dân số/quần thể khi tài nguyên có sức chứa tối đa (carrying capacity).',
        'Đánh giá sai số hội tụ của mô phỏng số trong kỹ thuật hàng không và đồ họa máy tính.',
      ],
    },
    takeaways: [
      'Giới hạn phân thức hữu tỉ P(n)/Q(n): chia cả tử và mẫu cho lũy thừa bậc cao nhất của n; nếu bậc tử = bậc mẫu thì lim bằng tỉ số hai hệ số bậc cao nhất; bậc tử < bậc mẫu thì lim = 0; bậc tử > bậc mẫu thì lim = ±∞.',
      'Dạng vô định ∞ − ∞ chứa căn thức (như √(an² + bn + c) − √a·n): nhân và chia với biểu thức liên hợp rồi chia cho n bậc cao nhất.',
      'Dãy chứa lũy thừa aⁿ: chia cả tử và mẫu cho cơ số có trị tuyệt đối LỚN NHẤT; nhớ lim qⁿ = 0 khi |q| < 1.',
      'Bẫy hay sai: tách lim(uₙ − vₙ) = lim uₙ − lim vₙ khi mỗi thành phần là +∞ (dạng vô định ∞ − ∞ không được tách!), hoặc đưa n vào căn bậc hai mà quên n > 0.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mỗi ngày em ăn đúng một nửa chiếc bánh còn lại trên bàn: tổng phần bánh ăn được sau n ngày tiến dần tới mấy chiếc bánh khi n → +∞?'},
      {place: 'home', q: 'Pha loãng một cốc nước muối bằng cách đổ thêm nước ngọt liên tục: nồng độ muối (g/lít) giảm dần tiến về giới hạn nào, nhưng có bao giờ bằng đúng 0 không?'},
      {place: 'home', q: 'Bấm máy tính dãy (1 + 1/n)ⁿ với n = 10, 100, 1000, 10000: em thấy kết quả hội tụ về hằng số nổi tiếng nào của Toán học (e ≈ 2,71828)?'},
      {place: 'home', q: 'Nhiệt độ một tách cà phê nóng đặt trong phòng 25°C nguội dần theo mỗi phút: giới hạn nhiệt độ khi thời gian t → +∞ là bao nhiêu độ?'},
      {place: 'road', q: 'Khi em chạy càng nhiều chuyến xe công nghệ, chi phí cố định mua xe ban đầu chia cho n chuyến (C/n) tiến về 0: chi phí trung bình mỗi chuyến hội tụ về chi phí xăng/điện.'},
      {place: 'road', q: 'Nhìn hai đường ray tàu hỏa song song kéo dài ra chân trời: khoảng cách góc nhìn giữa chúng giảm dần tiến về 0 giống hệt dãy 1/n → 0.'},
      {place: 'road', q: 'Trong mô hình tính chu vi hình tròn bằng đa giác đều n cạnh nội tiếp: khi tăng số cạnh n → +∞, chu vi đa giác tiến tới giới hạn chính xác là gì?'},
      {place: 'school', q: 'Trong giờ Tin học, so sánh tốc độ tăng của n² và 2ⁿ khi n lớn: vì sao lim (n² / 2ⁿ) = 0 nghĩa là thuật toán O(2ⁿ) chậm hơn rất nhiều so với O(n²)?'},
      {place: 'school', q: 'Quan sát dãy uₙ = (−1)ⁿ nhảy qua lại giữa 1 và −1. Vì sao dãy này bị chặn nhưng KHÔNG có giới hạn?'},
      {place: 'school', q: 'Khi gặp lim (3n² + 5n) / (6n² − 1), tập thói quen nhìn nhanh bậc cao nhất để nhẩm ngay kết quả 3/6 = 1/2 trong 2 giây trước khi trình bày tự luận.'},
    ],
  },

  'G11T06': {
    pilotLayout: true,
    coreIdea: 'Giới hạn hàm số khảo sát hành vi của f(x) ngay sát điểm x₀ hoặc ở vô cực, là định nghĩa sinh ra cả Đạo hàm lẫn Đường tiệm cận. Tính liên tục đảm bảo đồ thị không bị đứt gãy, từ đó cho phép dùng định lí giá trị trung gian chứng minh phương trình chắc chắn có nghiệm mà không cần giải tường minh.',
    imageWhy: 'Hình minh họa Giới hạn hàm số và liên tục so sánh trực diện đồ thị liền nét (liên tục) với đồ thị bị “thủng lỗ” hoặc “nhảy bậc” (gián đoạn), giúp em hiểu vì sao lim_{x→x₀} f(x) phải khớp cả hai phía trái – phải và bằng đúng f(x₀).',
    applications: {
      math: [
        'Nền tảng trực tiếp cho định nghĩa Đạo hàm (G11T09) và tìm Đường tiệm cận đứng – ngang – xiên (G12T03) trong đề TN THPT.',
        'Xuất hiện trong câu hỏi tìm tham số m để hàm nhiều công thức liên tục tại x₀ và chứng minh phương trình có nghiệm.',
        'Cơ sở cho định lí Bolzano – Weierstrass, phương pháp chia đôi tìm nghiệm (Bisection) trong Giải tích số.',
      ],
      realWorld: [
        'Tìm nghiệm gần đúng của phương trình kỹ thuật phức tạp trên máy tính bằng thuật toán chia đôi (chỉ cần f(a)·f(b) < 0 trên hàm liên tục).',
        'Phát hiện sự gián đoạn đột ngột (bậc thang thuế, cước vận chuyển, tín hiệu số) so với biến thiên liên tục (nhiệt độ, áp suất).',
        'Mô phỏng sự ổn định của hệ thống điều khiển khi đầu vào tiến sát ngưỡng tới hạn.',
      ],
    },
    takeaways: [
      'Khử dạng vô định 0/0 khi x → x₀: phân tích đa thức chứa nhân tử (x − x₀) (dùng sơ đồ Hoocne) hoặc nhân lượng liên hợp nếu có căn thức, rút gọn (x − x₀) rồi mới thay số.',
      'Giới hạn tại x → −∞ chứa căn bậc chẵn: √(x²) = |x| = −x (QUÊN DẤU TRỪ khi đưa x ra khỏi căn là lỗi sai kinh điển nhất của lớp 11–12!).',
      'Hàm số liên tục tại x₀ ⇔ tồn tại lim_{x→x₀⁺} f(x) = lim_{x→x₀⁻} f(x) = f(x₀).',
      'Ứng dụng chứng minh có nghiệm: nếu f(x) liên tục trên [a; b] và f(a)·f(b) < 0 thì tồn tại ít nhất một nghiệm c ∈ (a; b) của phương trình f(x) = 0.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Nhiệt độ phòng tăng liên tục từ 24°C lúc 7h lên 31°C lúc 12h: theo tính liên tục, có chắc chắn tồn tại ít nhất một thời điểm nhiệt độ bằng đúng 28,5°C không?'},
      {place: 'home', q: 'Kiểm tra bảng giá cước gửi bưu kiện (dưới 1 kg giá 20k, từ 1 kg đến 2 kg giá 32k): đồ thị giá tiền theo khối lượng bị “nhảy bậc” gián đoạn tại điểm nào?'},
      {place: 'home', q: 'Khi vặn công tắc đèn bàn (tắt = 0, bật = 1) so với xoay núm tăng giảm độ sáng (dimmer): cái nào là hàm gián đoạn, cái nào là hàm liên tục?'},
      {place: 'home', q: 'Thử gõ (x² − 4)/(x − 2) vào máy tính tại x = 1,999 và x = 2,001: tại x = 2 máy báo lỗi, nhưng giới hạn hai bên lại tiến sát con số nào?'},
      {place: 'road', q: 'Khi đi xe máy từ 0 km/h tăng tốc lên 50 km/h trên đường thẳng: đồng hồ tốc độ biến thiên liên tục nên chắc chắn phải có lúc kim chỉ đúng 37 km/h.'},
      {place: 'road', q: 'Một cây cầu bắc ngang sông bị hở một khe giãn nở nhỏ: hình ảnh đó giống hàm bị gián đoạn lỗ thủng (có giới hạn hai bên bằng nhau nhưng thiếu giá trị tại điểm).'},
      {place: 'road', q: 'Nếu leo núi từ độ cao 100m lên 1200m hôm nay và hôm sau đi xuống lại đúng con đường đó cùng khung giờ, dùng tính liên tục giải thích vì sao có ít nhất một điểm trên đường em đi qua vào đúng cùng một giờ cả hai ngày!'},
      {place: 'school', q: 'Khi máy tính CASIO bấm SHIFT SOLVE tìm nghiệm phương trình f(x) = 0, nó dựa vào việc dò hai mốc có f(a)·f(b) < 0 của hàm liên tục.'},
      {place: 'school', q: 'Xét hàm số y = 1/(x − 2) tại lân cận x = 2: khi x → 2⁺ thì y → +∞, còn khi x → 2⁻ thì y → −∞ — đây chính là dấu hiệu nhận diện tiệm cận đứng lớp 12.'},
      {place: 'school', q: 'Với phương trình x³ − 3x + 1 = 0, chỉ cần nhẩm f(0) = 1 > 0 và f(1) = −1 < 0 là đủ khẳng định ngay phương trình có nghiệm trong (0; 1).'},
    ],
  },

  'G11T07': {
    pilotLayout: true,
    coreIdea: 'Lũy thừa với số mũ thực mở rộng phép nhân lặp lên mọi số thực α, tạo nên hàm số mũ y = aˣ tăng trưởng hoặc suy giảm theo tốc độ cực nhanh. Nắm vững điều kiện cơ số theo từng loại số mũ và dáng đồ thị theo a > 1 hay 0 < a < 1 giúp em tránh mọi bẫy tập xác định và làm chủ các bài toán lãi suất kép – tăng trưởng trong đề TN THPT.',
    imageWhy: 'Hình minh họa Lũy thừa và hàm số mũ vẽ đối xứng hai nhánh đồ thị y = aˣ (a > 1 đi lên, 0 < a < 1 đi xuống) cùng đi qua điểm cố định (0; 1) và nằm hoàn toàn phía trên trục Ox.',
    applications: {
      math: [
        'Nền tảng cho Logarit (G11T08), Bất phương trình mũ (G11T16), Đạo hàm (aˣ)′ = aˣ ln a và Nguyên hàm – Tích phân lớp 12.',
        'Xuất hiện đều đặn trong đề TN THPT 2025 ở câu nhận diện đồ thị, so sánh cơ số và bài toán lãi suất kép – tăng trưởng dân số.',
        'Cơ sở cho mô hình phân rã phóng xạ, phân phối mũ (Exponential Distribution) và hàm kích hoạt Softmax trong AI.',
      ],
      realWorld: [
        'Tính tiền gửi tiết kiệm lãi suất kép A = P(1 + r)ⁿ và lãi kép liên tục A = P·e^{rt} trong tài chính ngân hàng.',
        'Định tuổi cổ vật bằng đồng vị phóng xạ Carbon-14 theo công thức suy giảm mũ m(t) = m₀·(1/2)^{t/T}.',
        'Dự báo tăng trưởng người dùng ứng dụng, lan truyền dịch bệnh và quy luật nguội lạnh của vật thể (định luật Newton).',
      ],
    },
    takeaways: [
      'Điều kiện xác định của lũy thừa x^α tùy thuộc số mũ α: α nguyên dương ⇒ x ∈ R; α nguyên âm hoặc bằng 0 ⇒ x ≠ 0; α KHÔNG nguyên (phân số, vô tỉ) ⇒ x > 0.',
      'Quy tắc tính nhanh: a^m · a^n = a^{m+n}; (a^m)^n = a^{m·n}; a^{m/n} = ⁿ√(a^m) (với a > 0).',
      'Hàm mũ y = aˣ (a > 0, a ≠ 1): TXĐ D = R, tập giá trị (0; +∞), luôn qua (0; 1), nhận Ox (y = 0) làm tiệm cận ngang; đồng biến nếu a > 1, nghịch biến nếu 0 < a < 1.',
      'Bẫy hay sai: viết điều kiện của (x − 1)^{1/3} là x ∈ R (sai! Với số mũ không nguyên 1/3 phải đặt x − 1 > 0, khác với hàm căn bậc ba ∛(x − 1)).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở app ngân hàng xem lãi suất tiết kiệm 6%/năm ghép lãi hàng năm: dùng công thức A = P(1 + 0,06)ⁿ tính xem sau 12 năm số tiền tăng gần gấp mấy lần?'},
      {place: 'home', q: 'Bỏ một hộp sữa chua ở nhiệt độ phòng: số vi khuẩn có ích tăng gấp đôi sau mỗi 30 phút — đây là hàm mũ cơ số a > 1 hay 0 < a < 1?'},
      {place: 'home', q: 'Pin điện thoại khi dùng liên tục hay khi sạc nhanh từ 0% lên 80% rồi chậm dần từ 80% lên 100% có đường cong tiệm cận giống hàm mũ âm 1 − e^{−kt} thế nào?'},
      {place: 'home', q: 'Thuốc giảm đau có thời gian bán thải 4 giờ (cứ 4 giờ lượng thuốc trong máu giảm một nửa): sau 12 giờ còn lại bao nhiêu phần trăm liều ban đầu?'},
      {place: 'road', q: 'Định luật Moore từng dự đoán số bóng bán dẫn trên chip tăng gấp đôi mỗi 2 năm (2^{t/2}): vì sao tăng trưởng hàm mũ ban đầu trông chậm nhưng sau vài chục năm lại bùng nổ khủng khiếp?'},
      {place: 'road', q: 'Khi đi máy bay lên cao, áp suất khí quyển giảm theo hàm mũ theo độ cao h: vì sao càng lên cao không khí càng loãng nhanh rồi tiệm cận về 0?'},
      {place: 'road', q: 'So sánh hai phương án đầu tư: lãi đơn 10%/năm và lãi kép 8%/năm trong 20 năm — đường thẳng tuyến tính hay đường cong hàm mũ sẽ vượt lên xa hơn?'},
      {place: 'school', q: 'Khi nhìn cùng lúc 3 đồ thị y = aˣ, y = bˣ, y = cˣ trên một hệ trục, mẹo siêu nhanh để so sánh a, b, c là kẻ đường thẳng đứng x = 1 cắt các đồ thị tại tung độ bằng chính cơ số!'},
      {place: 'school', q: 'Trong giờ Hóa/Vật lý hạt nhân, dùng công thức bán rã N(t) = N₀·2^{−t/T} tính tuổi một mẫu gỗ hóa thạch còn 25% lượng Carbon-14 ban đầu.'},
      {place: 'school', q: 'Thử giải thích vì sao hàm y = aˣ luôn dương với mọi x thực nên phương trình 2ˣ = −3 vô nghiệm ngay lập tức mà không cần biến đổi.'},
    ],
  },

  'G11T08': {
    pilotLayout: true,
    coreIdea: 'Logarit là phép toán ngược của lũy thừa: thay vì hỏi “a mũ x bằng mấy?”, logarit hỏi “cần nâng a lên lũy thừa mấy để được b?”. Chính khả năng biến phép nhân thành phép cộng và nén các đại lượng chênh lệch hàng tỷ lần về thang số nhỏ gọn khiến logarit xuất hiện khắp từ đề TN THPT đến độ pH, độ decibel âm thanh và thang động đất Richter.',
    imageWhy: 'Hình minh họa Logarit và phương trình mũ–logarit đặt đồ thị y = log_a(x) đối xứng với y = aˣ qua đường phân giác y = x, giúp em nhớ ngay tập xác định (0; +∞), tiệm cận đứng Oy và điểm đi qua (1; 0).',
    applications: {
      math: [
        'Trọng tâm lớn trong đề TN THPT 2025: biến đổi biểu thức logarit, tập xác định, đạo hàm – nguyên hàm và phương trình mũ – logarit.',
        'Công cụ giải bài toán tìm thời gian t trong lãi suất kép, dân số và phân rã phóng xạ (lấy log hai vế để hạ số mũ t xuống).',
        'Nền tảng cho Entropy thông tin (Information Theory), hàm mất mát Cross-Entropy trong AI và độ phức tạp O(log n) trong thuật toán tìm kiếm nhị phân.',
      ],
      realWorld: [
        'Thang đo cường độ âm thanh Decibel (L = 10 log(I/I₀)), thang động đất Richter và độ sáng sao thiên văn.',
        'Độ axit – bazơ pH = −log[H⁺] trong Hóa học, y tế và xử lý nước sinh hoạt.',
        'Tính số năm cần thiết để khoản đầu tư nhân đôi theo quy tắc 72 (xuất phát trực tiếp từ ln 2 ≈ 0,693).',
      ],
    },
    takeaways: [
      'Định nghĩa: log_a(b) = x ⇔ aˣ = b (điều kiện sống còn: 0 < a ≠ 1 và b > 0); viết tắt: log b = log₁₀ b và ln b = log_e b.',
      'Bộ 4 công thức biến đổi cốt lõi (khi các biểu thức đều dương): log_a(xy) = log_a x + log_a y; log_a(x/y) = log_a x − log_a y; log_a(b^α) = α·log_a b; log_{a^β}(b) = (1/β)·log_a b; đổi cơ số log_a b = log_c b / log_c a.',
      'Hàm logarit y = log_a(x): TXĐ (0; +∞), tập giá trị R, luôn qua (1; 0), nhận trục Oy (x = 0) làm tiệm cận đứng; đồng biến khi a > 1, nghịch biến khi 0 < a < 1.',
      'Bẫy hay sai: tách log_a(x²) = 2 log_a x mà quên trị tuyệt đối 2 log_a|x| khi chưa biết x > 0, hoặc giải phương trình logarit xong quên đối chiếu điều kiện đối số dương.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở nhãn chai nước khoáng hoặc dung dịch rửa mặt thấy ghi pH = 7 so với nước chanh pH = 3: nồng độ ion [H⁺] trong nước chanh lớn gấp bao nhiêu lần nước trung tính?'},
      {place: 'home', q: 'Em muốn số tiền gửi tiết kiệm lãi kép 7%/năm tăng gấp đôi: dùng logarit (hoặc quy tắc 72/7) nhẩm nhanh xem cần gửi khoảng bao nhiêu năm.'},
      {place: 'home', q: 'Tiếng nói chuyện trong phòng khoảng 60 dB, còn tiếng máy xay sinh tố khoảng 80 dB: mức chênh 20 dB nghĩa là cường độ âm thanh lớn gấp mấy lần (10² = 100 lần!)?'},
      {place: 'home', q: 'Tìm một từ trong từ điển dày 1.024 trang bằng cách luôn mở đôi ở giữa (tìm kiếm nhị phân): cần tối đa log₂(1024) = bao nhiêu lần mở trang?'},
      {place: 'road', q: 'Tin thời sự báo trận động đất 7 độ Richter so với trận 5 độ Richter: theo thang logarit cơ số 10, biên độ địa chấn lớn gấp bao nhiêu lần?'},
      {place: 'road', q: 'Tiếng còi xe ngoài đường phố đông đúc đạt 90 dB (gấp 1000 lần cường độ 60 dB): vì sao tai người cảm nhận âm thanh theo thang logarit thay vì tuyến tính?'},
      {place: 'road', q: 'Khi nhìn biểu đồ giá tài sản hoặc số ca dịch bệnh tăng quá nhanh, các chuyên gia thường chuyển trục tung sang thang logarit để dễ nhận ra tỷ lệ tăng trưởng % đều hay giảm.'},
      {place: 'school', q: 'Trong giờ Tin học, tìm kiếm một học sinh trong danh sách 1.000.000 người đã sắp xếp theo tên bằng thuật toán Binary Search chỉ mất tối đa ⌈log₂(10⁶)⌉ ≈ 20 bước!'},
      {place: 'school', q: 'Khi giải phương trình log₂(x − 1) + log₂(x + 1) = 3, hãy kiểm tra tại sao phải đặt điều kiện x > 1 NGAY TỪ DÒNG ĐẦU trước khi gộp thành log₂(x² − 1) = 3.'},
      {place: 'school', q: 'Dùng công thức đổi cơ số để nhẩm nhanh giá trị của log₂(3)·log₃(5)·log₅(8) mà không cần bấm máy tính.'},
    ],
  },

  'G11T09': {
    pilotLayout: true,
    coreIdea: 'Đạo hàm đo chính xác tốc độ biến thiên tức thời của một hàm số tại từng điểm, và về mặt hình học chính là hệ số góc của tiếp tuyến đồ thị tại điểm đó. Đây là “cánh cửa vàng” của Giải tích THPT: toàn bộ chương Khảo sát hàm số, Cực trị, GTLN – GTNN và Tích phân ở lớp 12 đều xoay quanh đạo hàm.',
    imageWhy: 'Hình minh họa Đạo hàm và tiếp tuyến cho thấy cát tuyến đi qua hai điểm xoay dần thành tiếp tuyến khi khoảng cách Δx → 0, nối trực quan giới hạn Δy/Δx với độ dốc đường thẳng y − y₀ = f′(x₀)(x − x₀).',
    applications: {
      math: [
        'Công cụ trung tâm của toàn bộ Giải tích lớp 12: xét tính đơn điệu, tìm cực trị, khảo sát hàm số và tính nguyên hàm ngược lại.',
        'Xuất hiện trực tiếp trong câu viết phương trình tiếp tuyến và ý nghĩa đạo hàm cấp hai của đề kiểm tra lớp 11 & ĐGNL.',
        'Cốt lõi của thuật toán tối ưu Gradient Descent dùng để huấn luyện mọi mô hình Trí tuệ nhân tạo hiện đại.',
      ],
      realWorld: [
        'Xác định độ dốc tức thời của địa hình, thiết kế độ cong chuyển tiếp đường cao tốc và tàu lượn siêu tốc.',
        'Tính chi phí biên (marginal cost) và doanh thu biên trong Kinh tế học để ra quyết định mở rộng sản xuất.',
        'Tính độ nhạy giá trái phiếu/quyền chọn (Delta, Gamma) trong kỹ thuật tài chính.',
      ],
    },
    takeaways: [
      'Bảng đạo hàm sơ cấp bắt buộc thuộc lòng: (c)′ = 0; (xⁿ)′ = n·x^{n−1}; (√x)′ = 1/(2√x); (1/x)′ = −1/x²; (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = 1/cos²x; (eˣ)′ = eˣ; (aˣ)′ = aˣ ln a; (ln x)′ = 1/x; (log_a x)′ = 1/(x ln a).',
      'Phương trình tiếp tuyến của đồ thị y = f(x) tại tiếp điểm M₀(x₀; y₀) là y = f′(x₀)(x − x₀) + y₀.',
      'Ba dạng tiếp tuyến thường gặp: (1) Biết hoành độ x₀ → tính y₀, f′(x₀); (2) Biết hệ số góc k (song song/vuông góc với đường d) → giải f′(x₀) = k; (3) Tiếp tuyến đi qua điểm A(x_A; y_A) nằm ngoài đồ thị → giải y_A = f′(x₀)(x_A − x₀) + f(x₀).',
      'Bẫy hay sai: nhầm điểm tiếp tuyến ĐI QUA A(x_A; y_A) với tiếp điểm M₀(x₀; y₀) nên thay thẳng x_A vào f′(x_A) (chỉ đúng khi A nằm trên đồ thị và đề nói “tại A”).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát biểu đồ mức nước chảy vào bể theo thời gian: đoạn đồ thị càng dốc đứng chứng tỏ lưu lượng nước chảy vào (đạo hàm) đang lớn hay nhỏ?'},
      {place: 'home', q: 'Đặt một cây thước thẳng áp sát vào cạnh cong của chiếc bát tròn: điểm tiếp xúc và độ nghiêng cây thước chính là hình ảnh của tiếp điểm và hệ số góc đạo hàm.'},
      {place: 'home', q: 'Nhìn vệt nước bắn ra từ bánh xe đạp hoặc lồng máy giặt đang quay: giọt nước văng ra theo phương nào của đường tròn (phương tiếp tuyến!)?'},
      {place: 'home', q: 'Khi làm nguội nồi canh, tốc độ hạ nhiệt (đạo hàm T′(t)) mang dấu âm hay dương, và lớn nhất ở phút đầu tiên hay sau 1 tiếng?'},
      {place: 'road', q: 'Đi xe máy qua khúc cua cong trên đường đèo, nếu xe mất bám thì quán tính sẽ đẩy xe trượt thẳng theo phương tiếp tuyến của đường cong.'},
      {place: 'road', q: 'Biển báo độ dốc đường đèo ghi “10%” nghĩa là hệ số góc tan α = 0,1 — tương đương giá trị đạo hàm độ cao dh/dx bằng bao nhiêu?'},
      {place: 'road', q: 'Trên đồng hồ công-tơ-mét ô tô, số km tổng cộng là hàm s(t) còn kim tốc độ chỉ giá trị tức thời của đại lượng nào?'},
      {place: 'school', q: 'Khi đồ thị điểm trung bình của em đang cong lên (đạo hàm cấp hai dương), tốc độ tiến bộ của em đang tăng tốc hay chững lại?'},
      {place: 'school', q: 'Nhẩm nhanh hệ số góc tiếp tuyến của Parabol y = x² tại x = 3: f′(3) = 6 nghĩa là đi sang phải 1 đơn vị nhỏ thì tiếp tuyến vọt lên cao gấp 6 lần.'},
      {place: 'school', q: 'Tại đỉnh cao nhất của một đường cong trơn (như đỉnh Parabol), tiếp tuyến nằm ngang hoàn toàn nên hệ số góc f′(x₀) bằng đúng bao nhiêu?'},
    ],
  },

  'G11T10': {
    pilotLayout: true,
    coreIdea: 'Đạo hàm không chỉ là bài tập đại số: trong chuyển động, đạo hàm bậc nhất của quãng đường s(t) là vận tốc tức thời v(t) = s′(t), và đạo hàm bậc hai chính là gia tốc tức thời a(t) = v′(t) = s″(t). Khái niệm tốc độ biến thiên tức thời này xuất hiện liên tục trong bài toán thực tế của cả Toán lớp 11–12 lẫn Vật lý THPT.',
    imageWhy: 'Hình minh họa Đạo hàm trong chuyển động đặt ba đồ thị s(t), v(t) và a(t) thẳng hàng theo cùng trục thời gian t, giúp em thấy ngay khi vật đạt đỉnh cao nhất (v = 0) hay đổi chiều chuyển động.',
    applications: {
      math: [
        'Liên kết chặt chẽ với Tích phân tính quãng đường từ vận tốc lớp 12 (s = ∫v(t)dt) — cặp bài toán thực tế rất hay ra trong đề TN THPT 2025.',
        'Trực tiếp dùng để giải các bài toán cực trị vận tốc, thời điểm dừng hẳn hoặc gia tốc cực đại trong đề ĐGNL & Khối A.',
        'Nền tảng của Phương trình vi phân (Differential Equations) mô tả động lực học trong Vật lý, Kinh tế và Sinh học.',
      ],
      realWorld: [
        'Tính toán quãng đường phanh an toàn của ô tô, tàu cao tốc và lập trình hệ thống kiểm soát hành trình tự động (ADAS).',
        'Đo tốc độ phản ứng hóa học, tốc độ tăng trưởng quần thể sinh vật và tốc độ lây lan dịch tễ tại từng thời điểm.',
        'Tính cường độ dòng điện tức thời i(t) = q′(t) và suất điện động cảm ứng trong kỹ thuật điện – điện tử.',
      ],
    },
    takeaways: [
      'Liên hệ cốt lõi: vận tốc tức thời v(t) = s′(t); gia tốc tức thời a(t) = v′(t) = s″(t); tốc độ (speed) là |v(t)| luôn không âm.',
      'Đọc trạng thái chuyển động từ dấu: v(t) > 0 vật đi theo chiều dương, v(t) < 0 vật đi ngược chiều, v(t) = 0 vật dừng tức thời (đổi chiều nếu v đổi dấu); chuyển động nhanh dần khi v(t)·a(t) > 0, chậm dần khi v(t)·a(t) < 0.',
      'Tốc độ biến thiên tức thời tổng quát: nếu đại lượng Q phụ thuộc thời gian t theo Q(t), thì Q′(t₀) cho biết Q đang tăng/giảm bao nhiêu đơn vị mỗi giây tại đúng thời điểm t₀.',
      'Bẫy hay sai: nhầm đơn vị (ví dụ vận tốc km/h với thời gian giây mà không đổi sang m/s), hoặc quên điều kiện t ≥ 0 khi tìm thời điểm vận tốc đạt cực đại.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở vòi nước xả vào bồn: nếu thể tích nước V(t) tăng đều thì tốc độ V′(t) là hằng số, còn gia tốc V″(t) bằng bao nhiêu?'},
      {place: 'home', q: 'Tung một chùm chìa khóa thẳng đứng lên cao theo s(t) = 6t − 5t² (m): giải v(t) = s′(t) = 0 để tìm đúng thời điểm chìa khóa đạt độ cao cực đại.'},
      {place: 'home', q: 'Khi quạt máy bắt đầu bấm tắt, tốc độ quay giảm dần: dấu của vận tốc góc dương còn dấu của gia tốc góc là âm hay dương?'},
      {place: 'home', q: 'Nhìn đồng hồ đo điện thông minh: tổng số kWh tiêu thụ tích lũy là hàm E(t), vậy công suất tiêu thụ tức thời (kW) chính là đạo hàm nào?'},
      {place: 'road', q: 'Đi xe máy từ nhà đến trường 6 km hết 15 phút (vận tốc trung bình 24 km/h), nhưng lúc dừng đèn đỏ vận tốc tức thời bằng 0 và lúc vượt xe là 40 km/h — so sánh hai khái niệm này.'},
      {place: 'road', q: 'Ô tô đang chạy với vận tốc 20 m/s thì đạp phanh, phương trình chuyển động s(t) = 20t − 2,5t²: sau bao nhiêu giây xe dừng hẳn (v(t) = 0)?'},
      {place: 'road', q: 'Trên đường cao tốc, xe đang tăng tốc mượt từ 40 lên 80 km/h: gia tốc a(t) mang dấu gì và lưng em bị ép nhẹ vào ghế vì sao?'},
      {place: 'school', q: 'Trong giờ Vật lý 12 học dao động điều hòa x = A cos(ωt + φ): lấy đạo hàm hai lần liên tiếp ta thu được ngay v = −ωA sin(ωt + φ) và a = −ω²x!'},
      {place: 'school', q: 'Một tên lửa nước chế tạo ở CLB STEM bay lên với h(t) = −t³ + 6t² (m) trong 4 giây đầu. Tìm thời điểm vận tốc tên lửa đạt cực đại bằng cách giải a(t) = h″(t) = 0.'},
      {place: 'school', q: 'Trong kinh tế, nếu hàm doanh thu theo số sản phẩm x là R(x), hãy giải thích ý nghĩa của đạo hàm R′(100) (doanh thu biên tại mức sản lượng 100).'},
    ],
  },

  'G11T11': {
    pilotLayout: true,
    coreIdea: 'Hình học không gian mở rộng tư duy từ mặt phẳng 2D lên không gian 3D, nơi hai đường thẳng không cắt nhau có thể song song hoặc chéo nhau. Nắm vững kỹ thuật tìm giao tuyến, giao điểm và chứng minh quan hệ song song là bước đệm bắt buộc để chinh phục Hình không gian vuông góc và Thể tích ở lớp 11–12.',
    imageWhy: 'Hình minh họa Đường thẳng, mặt phẳng và song song dùng nét liền cho cạnh nhìn thấy và nét đứt cho cạnh bị khuất trên khối chóp/lăng trụ, giúp bộ não dựng đúng phối cảnh 3D trên mặt giấy 2D.',
    applications: {
      math: [
        'Nền móng trực tiếp cho chuyên đề Vuông góc – Góc – Khoảng cách (G11T12) và Hình giải tích Oxyz lớp 12.',
        'Xuất hiện trong bài toán tìm thiết diện, giao tuyến và tính chất hình lăng trụ – hình hộp của đề thi THPT & ĐGNL.',
        'Cơ sở cho Hình học họa hình, thiết kế CAD 3D và đồ họa máy tính (phép chiếu song song/phối cảnh).',
      ],
      realWorld: [
        'Đọc và vẽ bản vẽ kỹ thuật kiến trúc, mặt cắt công trình và kết cấu giàn không gian 3D.',
        'Hiểu cách camera và engine game 3D chiếu mô hình không gian xuống màn hình phẳng 2D (projection).',
        'Kiểm tra độ phẳng mặt bàn, độ song song dầm sàn và tránh va chạm đường ống kỹ thuật chéo nhau trong tòa nhà.',
      ],
    },
    takeaways: [
      'Tìm giao tuyến hai mặt phẳng (P) và (Q): tìm 2 điểm chung phân biệt (hoặc 1 điểm chung + 1 phương song song chung khi hai mặt chứa hai đường thẳng song song).',
      'Đường thẳng d // mặt phẳng (P): cần ĐỦ 2 điều kiện — d ⊄ (P) VÀ tồn tại đường thẳng d′ ⊂ (P) sao cho d // d′.',
      'Hai mặt phẳng (P) // (Q): cần hai đường thẳng CẮT NHAU nằm trong (P) cùng song song với (Q); định lí Thales trong không gian bảo toàn tỉ số đoạn thẳng qua phép chiếu song song.',
      'Bẫy hay sai: thấy hai đường thẳng cắt nhau trên hình vẽ 2D nhưng thực tế chúng KHÔNG ĐỒNG PHẲNG (chéo nhau), nên không bao giờ được tự ý lấy giao điểm nếu chưa chỉ ra mặt phẳng chứa cả hai đường!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Quan sát căn phòng em đang ngồi: mép tường gặp trần nhà là hình ảnh của giao tuyến hai mặt phẳng nào, và sàn nhà song song với mặt phẳng nào?'},
      {place: 'home', q: 'Chọn một cạnh đứng của khung cửa và một cạnh ngang của chiếc bàn ở giữa phòng: hai đường thẳng này song song, cắt nhau hay chéo nhau?'},
      {place: 'home', q: 'Vì sao một chiếc ghế 3 chân đặt đâu cũng không bị khập khiễng, còn ghế 4 chân đôi khi lại cập kênh? (Gợi ý: 3 điểm không thẳng hàng xác định duy nhất một mặt phẳng!).'},
      {place: 'home', q: 'Nhìn bóng nắng chiếu từ khung cửa sổ vuông xuống sàn nhà buổi chiều: hình vuông bị biến thành hình bình hành — đó là tính chất bảo toàn song song của phép chiếu nào?'},
      {place: 'road', q: 'Quan sát một cây cầu vượt bắc ngang qua con đường bên dưới: hai tim đường không cắt nhau cũng không song song — đó chính là hai đường thẳng gì trong không gian?'},
      {place: 'road', q: 'Nhìn hai dây cáp song song trên cầu dây văng hoặc các thanh lan can cầu: chúng đồng phẳng hay chéo nhau?'},
      {place: 'road', q: 'Tại sao thợ xây dùng thước thủy (nivo) đặt theo HAI hướng cắt nhau trên mặt sàn để kiểm tra mặt sàn đã song song với mặt phẳng nằm ngang chưa?'},
      {place: 'school', q: 'Khi mở hé nắp hộp bút hoặc mở cánh cửa lớp học, mép bản lề là giao tuyến của hai mặt phẳng nào?'},
      {place: 'school', q: 'Đặt một cây thước kẻ song song với một đường kẻ trên mặt bàn rồi nâng thẳng lên cao: cây thước song song với mặt bàn theo đúng định lí nào?'},
      {place: 'school', q: 'Trong giờ Công nghệ vẽ hình chiếu trục đo, vì sao các cạnh song song ngoài đời thực vẫn được vẽ song song nhau trên giấy?'},
    ],
  },

  'G11T12': {
    pilotLayout: true,
    coreIdea: 'Quan hệ vuông góc là chìa khóa để đo đạc chính xác trong không gian 3D: từ xác định chiều cao khối chóp, góc giữa đường và mặt, góc nhị diện đến khoảng cách giữa hai đường thẳng chéo nhau. Đây là một trong những chuyên đề phân loại quan trọng nhất của kỳ thi TN THPT 2025 và ĐGNL.',
    imageWhy: 'Hình minh họa Vuông góc, góc và khoảng cách không gian chỉ rõ đường cao SH hạ vuông góc xuống đáy (ABC) cùng hình chiếu AH, giúp em thấy ngay quy trình 3 bước xác định góc và khoảng cách.',
    applications: {
      math: [
        'Trực tiếp chiếm 2–3 câu mức Vận dụng – Trả lời ngắn trong đề TN THPT 2025 (góc nhị diện, khoảng cách, thể tích khối chóp/lăng trụ).',
        'Kết hợp hoàn hảo với phương pháp gắn hệ trục tọa độ Oxyz lớp 12 để giải nhanh bài toán không gian phức tạp.',
        'Cơ sở tính toán thể tích, trọng tâm và kết cấu chịu lực trong Kỹ thuật xây dựng, Cơ khí và Kiến trúc.',
      ],
      realWorld: [
        'Tính góc nghiêng mái nhà (góc nhị diện), góc lắp đặt tấm pin năng lượng mặt trời tối ưu ánh nắng.',
        'Tính khoảng cách an toàn giữa hai đường dây điện cao thế chéo nhau hoặc giữa dầm cầu và mặt nước.',
        'Tính thể tích bê tông cần đổ cho móng hình chóp cụt, bồn chứa hình lăng trụ và hồ chứa nước.',
      ],
    },
    takeaways: [
      'Chứng minh d ⊥ (P): chứng minh d vuông góc với HAI đường thẳng CẮT NHAU nằm trong (P); định lí 3 đường vuông góc giúp nhận diện nhanh đường vuông góc qua hình chiếu.',
      'Góc giữa đường thẳng d và mặt phẳng (P) là góc giữa d và hình chiếu d′ của nó trên (P) (luôn thuộc [0°; 90°]); góc nhị diện [P, d, Q] là góc tạo bởi hai tia xuất phát từ một điểm trên giao tuyến d và cùng vuông góc với d (thuộc [0°; 180°]).',
      'Thể tích khối chóp: V = (1/3)·S_đáy·h; khối lăng trụ: V = S_đáy·h; khối chóp cụt đều: V = (h/3)·(S + S′ + √(S·S′)).',
      'Bẫy hay sai: quên hệ số 1/3 trong thể tích khối chóp, nhầm góc giữa hai mặt phẳng (≤ 90°) với góc nhị diện (có thể tù đến 180°), và hạ nhầm chân đường cao khi đáy không phải tam giác đều/vuông.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở cuốn sách đặt trên bàn sao cho hai trang sách mở một góc 120°: góc giữa hai trang sách với gáy sách làm cạnh chính là ví dụ trực quan nhất của góc nhị diện!'},
      {place: 'home', q: 'Cắm một chiếc cột cờ hoặc chân máy ảnh thẳng đứng trên sân: để chắc chắn cột vuông góc mặt sân, cần kiểm tra góc vuông theo ít nhất mấy phương cắt nhau trên sân?'},
      {place: 'home', q: 'Quan sát một chiếc hộp đựng bánh hình chóp cụt (như hộp bánh ú/hộp quà vát). Nếu đo được diện tích hai đáy và chiều cao, em tính thể tích theo công thức nào?'},
      {place: 'home', q: 'Dựng chiếc thang dựa vào tường: góc tạo bởi chiếc thang với mặt sàn chính là góc giữa đường thẳng và mặt phẳng (hình chiếu là đoạn nối chân thang đến chân tường).'},
      {place: 'road', q: 'Quan sát mái nhà hai dốc nghiêng đều: độ dốc mái nhà so với trần ngang được đo bằng góc nhị diện như thế nào để nước mưa thoát nhanh nhất?'},
      {place: 'road', q: 'Đo khoảng cách ngắn nhất từ một bóng đèn treo trên cột cao xuống mặt đường thẳng phía dưới: đoạn vuông góc hạ từ bóng đèn xuống mặt đường có độ dài ra sao?'},
      {place: 'road', q: 'Nhìn hai dây cáp chéo nhau trên không ở một công trường: khoảng cách an toàn tối thiểu giữa chúng chính là độ dài đoạn vuông góc chung.'},
      {place: 'school', q: 'Khi lắp tấm pin năng lượng mặt trời trên mái trường nghiêng 30° so với mặt phẳng ngang, hai mặt phẳng đó tạo với nhau góc nhị diện bằng bao nhiêu?'},
      {place: 'school', q: 'Trong mô hình kim tự tháp vuông ở phòng thiết bị, so sánh thể tích khối chóp với khối hộp chữ nhật có cùng đáy và cùng chiều cao (tỉ lệ đúng 1/3).'},
      {place: 'school', q: 'Khi tính khoảng cách từ chân đường cao H đến mặt bên (SAB), tập thói quen kẻ 2 nét kinh điển: kẻ HE ⊥ AB rồi kẻ HK ⊥ SE là ra ngay HK = d(H, (SAB))!'},
    ],
  },

  'G11T13': {
    pilotLayout: true,
    coreIdea: 'Quy tắc cộng và quy tắc nhân xác suất giúp em tính xác suất của các biến cố phức hợp (A hợp B, A giao B) mà không cần liệt kê toàn bộ không gian mẫu khổng lồ. Hiểu rạch ròi sự khác biệt giữa hai biến cố xung khắc và hai biến cố độc lập là điều kiện tiên quyết trước khi học Xác suất có điều kiện và Bayes ở lớp 12.',
    imageWhy: 'Hình minh họa Biến cố độc lập và quy tắc xác suất kết hợp sơ đồ Ven (cho quy tắc cộng trừ phần giao) với sơ đồ cây nhiều nhánh (cho quy tắc nhân chuỗi phép thử), giúp em không bao giờ nhầm lúc nào cộng, lúc nào nhân.',
    applications: {
      math: [
        'Cầu nối trực tiếp lên Xác suất có điều kiện, Xác suất toàn phần và Định lí Bayes (G12T12) trong đề TN THPT 2025.',
        'Xuất hiện thường xuyên trong bài toán xạ thủ bắn bia, hệ thống mạch nối tiếp – song song và kiểm tra đề thi ĐGNL.',
        'Nền tảng của Lý thuyết độ tin cậy hệ thống (Reliability Engineering) và chuỗi Markov ở đại học.',
      ],
      realWorld: [
        'Tính độ tin cậy của hệ thống dự phòng (2 động cơ máy bay hoặc 2 nguồn điện chạy song song: chỉ hỏng khi CẢ HAI cùng hỏng).',
        'Tính xác suất vượt qua nhiều vòng kiểm thử độc lập hoặc tỷ lệ chuyển đổi nhiều bước (funnel) trong thương mại điện tử.',
        'Đánh giá rủi ro tín dụng, xác suất trùng khớp sinh trắc học và phân tích trận đấu thể thao.',
      ],
    },
    takeaways: [
      'Quy tắc cộng tổng quát: P(A ∪ B) = P(A) + P(B) − P(A ∩ B); nếu A và B XUNG KHẮC (A ∩ B = ∅) thì P(A ∪ B) = P(A) + P(B).',
      'Quy tắc nhân cho hai biến cố ĐỘC LẬP: P(A ∩ B) = P(A)·P(B) (và khi đó A độc lập với B̄, Ā độc lập với B, Ā độc lập với B̄).',
      'Phân biệt sống còn: XUNG KHẮC là không thể xảy ra cùng lúc (P(A ∩ B) = 0), còn ĐỘC LẬP là biến cố này xảy ra không ảnh hưởng xác suất biến cố kia (P(A ∩ B) = P(A)·P(B) ≠ 0 nếu cả hai có xác suất dương!).',
      'Kỹ thuật sơ đồ cây: nhân xác suất dọc theo từng nhánh liên tiếp, rồi cộng các nhánh thỏa mãn yêu cầu đề bài.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Ở nhà lắp đồng thời 2 bộ lưu điện dự phòng độc lập (mỗi bộ có xác suất trục trặc 0,05): dùng biến cố đối tính xác suất cả hệ thống vẫn hoạt động bình thường.'},
      {place: 'home', q: 'Xác suất em xem xong phim trước 22h là 0,7 và xác suất trời mưa tối nay là 0,4: hai biến cố này độc lập hay xung khắc, và xác suất cả hai cùng xảy ra là bao nhiêu?'},
      {place: 'home', q: 'Mở app đặt đồ ăn: 60% người dùng mua đồ uống, 50% mua đồ ăn vặt và 30% mua cả hai — dùng quy tắc cộng tổng quát tính tỷ lệ người mua ít nhất một loại.'},
      {place: 'home', q: 'Tung đồng xu 3 lần liên tiếp: vì các lần tung độc lập nhau, dù 2 lần đầu đều ra Ngửa thì xác suất lần thứ 3 ra Ngửa vẫn là bao nhiêu?'},
      {place: 'road', q: 'Đi qua 2 chốt đèn đỏ hoạt động độc lập (xác suất gặp đèn xanh lần lượt là 0,6 và 0,7): vẽ nhẩm sơ đồ cây để tính xác suất gặp đúng 1 đèn đỏ.'},
      {place: 'road', q: 'Hai tuyến xe buýt chạy độc lập cùng đi qua trường em, xác suất đúng giờ mỗi tuyến là 0,8 và 0,9: xác suất có ít nhất một tuyến đúng giờ là bao nhiêu?'},
      {place: 'road', q: 'Biến cố “Hôm nay trời mưa” và “Hôm nay trời hoàn toàn nắng ráo” là xung khắc hay độc lập?'},
      {place: 'school', q: 'Hai bạn An và Bình thi giải cùng một bài toán khó độc lập nhau với xác suất làm được lần lượt 0,7 và 0,8: tính xác suất bài toán được giải (ít nhất 1 bạn làm được).'},
      {place: 'school', q: 'Trong lớp, 70% học sinh giỏi Toán, 60% giỏi Anh và 45% giỏi cả hai môn: chọn ngẫu nhiên 1 bạn, tính xác suất bạn đó giỏi ít nhất một trong hai môn.'},
      {place: 'school', q: 'Một vận động viên bắn cung sút 2 mũi độc lập với xác suất trúng tâm mỗi lần là 0,8: xác suất trúng đúng 1 lần tính theo sơ đồ cây gồm mấy nhánh?'},
    ],
  },

  'G11T14': {
    pilotLayout: true,
    coreIdea: 'Khi khảo sát hàng trăm hay hàng nghìn đối tượng, dữ liệu thực tế hiếm khi liệt kê từng số lẻ mà được gom thành bảng phân bố tần số ghép nhóm [aᵢ; aᵢ₊₁). Thành thạo cách ước lượng số trung bình, trung vị, tứ phân vị và mốt của mẫu ghép nhóm giúp em xử lý gọn các câu Thống kê mới trong đề TN THPT 2025.',
    imageWhy: 'Hình minh họa Mẫu ghép nhóm và số đặc trưng gắn trực tiếp biểu đồ cột tần số (histogram) với công thức nội suy tuyến tính bên trong nhóm chứa trung vị/mốt, giúp em hiểu bản chất công thức thay vì học vẹt ký hiệu.',
    applications: {
      math: [
        'Trực tiếp nối tiếp sang Độ phân tán của mẫu ghép nhóm (G12T11: khoảng tứ phân vị, phương sai, độ lệch chuẩn) — chuyên đề chắc chắn có mặt trong đề TN THPT 2025.',
        'Xuất hiện trong phần xử lý số liệu – biểu đồ của đề ĐGNL ĐHQG Hà Nội, TP.HCM và ĐGTD.',
        'Cơ sở cho phân tích dữ liệu khảo sát dân số, giáo dục, y tế và thống kê kinh tế ở đại học.',
      ],
      realWorld: [
        'Phân tích phổ điểm thi TN THPT quốc gia theo từng khoảng điểm [0; 1),..., [9; 10] để xác định điểm chuẩn và trung vị toàn quốc.',
        'Thống kê thời gian truy cập ứng dụng, độ tuổi khách hàng và thu nhập theo nhóm mức lương trong báo cáo doanh nghiệp.',
        'Phân loại chiều cao/cân nặng học sinh theo nhóm để thiết kế cỡ đồng phục (Mốt cho biết cỡ bán chạy nhất).',
      ],
    },
    takeaways: [
      'Số trung bình x̄ = (1/n)·Σ(mᵢ·cᵢ), trong đó cᵢ = (aᵢ + aᵢ₊₁)/2 là giá trị đại diện (trung điểm) và mᵢ là tần số nhóm thứ i.',
      'Trung vị M_e = u_m + [(n/2 − C) / n_m]·(u_{m+1} − u_m), với [u_m; u_{m+1}) là nhóm ĐẦU TIÊN có tần số tích lũy ≥ n/2 và C là tổng tần số các nhóm đứng trước nó.',
      'Tứ phân vị Q₁, Q₂, Q₃ dùng đúng cùng cấu trúc công thức với M_e, chỉ thay n/2 tương ứng bằng n/4 (cho Q₁), 2n/4 (cho Q₂ = M_e) và 3n/4 (cho Q₃).',
      'Mốt M₀ = u_m + [(n_m − n_{m−1}) / ((n_m − n_{m−1}) + (n_m − n_{m+1}))]·(u_{m+1} − u_m) tại nhóm có tần số lớn nhất; bẫy hay sai là bảng có các nhóm chưa liên tiếp (như [10; 19], [20; 29]) mà quên hiệu chỉnh biên về [9,5; 19,5), [19,5; 29,5)!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Ghi thời gian lướt điện thoại của em trong 30 ngày rồi gom thành các nhóm [0; 30), [30; 60), [60; 90), [90; 120) phút: giá trị đại diện của từng nhóm là bao nhiêu?'},
      {place: 'home', q: 'Xem bảng thống kê tiền điện hàng tháng của 50 hộ trong khu phố chia theo khoảng triệu đồng: tại sao kết quả trung bình tính từ bảng chỉ là giá trị xấp xỉ?'},
      {place: 'home', q: 'Khi một hãng giày khảo sát cỡ chân khách hàng theo nhóm kích thước, họ quan tâm nhất đến số đặc trưng nào (Trung bình hay Mốt) để nhập hàng nhiều nhất?'},
      {place: 'home', q: 'Nếu bảng dữ liệu cân nặng ghi nhóm [40; 44], [45; 49], [50; 54] (rời nhau 1 đơn vị), trước khi tính M_e em cần hiệu chỉnh hai đầu mút từng nhóm thế nào?'},
      {place: 'road', q: 'Bảng thống kê thời gian chờ tại trạm xe buýt của 100 hành khách theo các khoảng [0; 5), [5; 10), [10; 15) phút: nhóm nào chứa trung vị M_e khi tần số tích lũy vượt 50?'},
      {place: 'road', q: 'Cảnh sát giao thông thống kê tốc độ xe qua trạm bắn tốc độ thành các nhóm 5 km/h: nếu Q₃ = 58 km/h nghĩa là 25% số xe đang chạy trên mức tốc độ nào?'},
      {place: 'road', q: 'Nhìn bảng phân bổ độ tuổi người tập thể dục ở công viên buổi sáng: nhóm [50; 60) có tần số cao nhất, vậy Mốt M₀ chắc chắn nằm trong khoảng nào?'},
      {place: 'school', q: 'Mở phổ điểm môn Toán kỳ thi TN THPT năm trước chia theo từng khoảng 0,5 điểm: tập xác định nhanh nhóm chứa Trung vị và nhóm chứa Mốt.'},
      {place: 'school', q: 'Trong lớp 40 bạn, lập bảng ghép nhóm chiều cao theo bước 5 cm: dùng công thức nội suy tìm Q₁ và Q₃ để biết khoảng chiều cao của 50% bạn ở giữa lớp.'},
      {place: 'school', q: 'Thử kiểm tra trên một bảng dữ liệu nhỏ: tại sao khi tất cả các nhóm có cùng độ rộng h, việc tính tần số tích lũy ở một cột phụ giúp tìm Q₁, Q₂, Q₃ không bao giờ nhầm nhóm?'},
    ],
  },

  'G11T15': {
    pilotLayout: true,
    coreIdea: 'Các hàm số trong đề thi hiếm khi đứng một mình mà thường là tích, thương hoặc hàm hợp lồng nhiều lớp như √(x² + 1), sin(2x), e^{x²} hay ln(x² + 2x). Quy tắc đạo hàm tích, thương và đặc biệt là Quy tắc dây chuyền [f(u)]′ = f′(u)·u′ là kỹ năng tính toán bắt buộc để em giải trơn tru mọi bài toán khảo sát hàm số lớp 12.',
    imageWhy: 'Hình minh họa Đạo hàm tích, thương và hàm hợp bóc tách hàm hợp như những lớp vỏ đồng tâm từ ngoài vào trong, giúp em nhớ mỗi lần “bóc một lớp” là phải nhân thêm đạo hàm u′ của lớp kế tiếp.',
    applications: {
      math: [
        'Kỹ năng sống còn cho toàn bộ chương Đạo hàm – Khảo sát hàm số (G12T01–04) và phương pháp Đổi biến tích phân lớp 12.',
        'Xuất hiện trong hầu hết các câu cực trị hàm hợp y = f(u(x)) — dạng câu phân loại nổi tiếng của đề TN THPT và ĐGNL.',
        'Chính là nền tảng toán học của thuật toán Lan truyền ngược (Backpropagation) dùng để huấn luyện Mạng nơ-ron sâu (Deep Learning).',
      ],
      realWorld: [
        'Huấn luyện mô hình AI (ChatGPT, nhận diện ảnh): máy tính áp dụng quy tắc dây chuyền qua hàng trăm lớp hàm hợp để cập nhật trọng số.',
        'Tính tốc độ thay đổi diện tích/thể tích khi bán kính tăng theo thời gian (related rates) trong kỹ thuật chế tạo và bơm nén.',
        'Tính đạo hàm hàm lợi nhuận tích (Giá(x) × Sản lượng(x)) và tỉ suất sinh lời dạng thương trong tài chính.',
      ],
    },
    takeaways: [
      'Đạo hàm tích: (u·v)′ = u′v + uv′; đạo hàm thương: (u/v)′ = (u′v − uv′)/v² (v ≠ 0); công thức tính nhanh cho hàm phân thức bậc nhất: [(ax + b)/(cx + d)]′ = (ad − bc)/(cx + d)².',
      'Quy tắc dây chuyền hàm hợp: [f(u(x))]′ = f′(u)·u′(x). Ví dụ: (uⁿ)′ = n·u^{n−1}·u′; (√u)′ = u′/(2√u); (e^u)′ = u′·e^u; (ln|u|)′ = u′/u; (sin u)′ = u′·cos u.',
      'Với hàm hợp nhiều lớp (ví dụ y = sin³(2x + 1)): bóc từ ngoài vào trong — mũ 3 → hàm sin → biểu thức (2x + 1), nhân đủ cả 3 thừa số đạo hàm.',
      'Bẫy hay sai: quên nhân thêm u′ khi đạo hàm hàm hợp (như viết (e^{2x})′ = e^{2x} thay vì 2e^{2x}), hoặc sai dấu trừ trên tử của đạo hàm thương (u′v − uv′).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Bơm khí vào quả bóng bay tròn sao cho bán kính r(t) tăng theo thời gian t: thể tích V(t) = (4/3)π[r(t)]³ là một hàm hợp — lấy đạo hàm theo t cho thấy tốc độ phồng V′(t) = 4πr²·r′(t)!'},
      {place: 'home', q: 'Một quán trà sữa tính doanh thu R(t) = P(t)·Q(t) (giá bán × số ly bán theo tháng): quy tắc đạo hàm tích cho thấy doanh thu tăng phụ thuộc cả tốc độ tăng giá lẫn tốc độ tăng lượng bán.'},
      {place: 'home', q: 'Khi thả một viên sỏi xuống mặt nước tạo vòng tròn sóng lan rộng bán kính r(t) = 2t (cm/s): diện tích vòng sóng S(t) = π[r(t)]² đang tăng nhanh cỡ nào sau 3 giây?'},
      {place: 'home', q: 'Nhẩm nhanh đạo hàm của hàm phân thức y = (2x + 1)/(x − 3) bằng quy tắc nhân chéo (ad − bc)/(cx + d)² chỉ trong 3 giây.'},
      {place: 'road', q: 'Tốc độ di chuyển phụ thuộc lượng xăng tiêu thụ, còn lượng xăng lại phụ thuộc thời gian: dùng quy tắc dây chuyền ds/dt = (ds/dg)·(dg/dt) để nối các tốc độ liên quan.'},
      {place: 'road', q: 'Quan sát bánh răng đồng hồ hay hộp số xe đạp nhiều tầng: tỉ số truyền giữa bánh đầu và bánh cuối chính là tích các tỉ số truyền từng cặp — hình ảnh cơ học của quy tắc dây chuyền!'},
      {place: 'road', q: 'Khi đo hiệu suất nhiên liệu E(t) = Quãng đường(t) / Lượng xăng(t), sự thay đổi hiệu suất theo thời gian tuân theo quy tắc đạo hàm nào?'},
      {place: 'school', q: 'Trong đề thi thử lớp 12, gặp hàm hợp g(x) = f(x² − 2x) yêu cầu tìm số cực trị: bước đầu tiên luôn là tính g′(x) = (2x − 2)·f′(x² − 2x) = 0.'},
      {place: 'school', q: 'Khi tính đạo hàm của y = ln(x² + 1), hãy kiểm tra mình đã nhân thêm u′ = 2x lên tử số để ra 2x/(x² + 1) chưa.'},
      {place: 'school', q: 'Thử tính đạo hàm của y = cos(3x − π/4) rồi giải y′ = 0: nhờ quy tắc dây chuyền, bước tìm cực trị của hàm dao động lượng giác trở nên gọn gàng ngay lập tức.'},
    ],
  },

  'G11T16': {
    pilotLayout: true,
    coreIdea: 'Bất phương trình mũ và logarit tuân theo một nguyên tắc vàng duy nhất: so sánh cơ số với 1 để quyết định giữ nguyên hay đảo ngược chiều bất đẳng thức. Kết hợp chặt chẽ điều kiện xác định của logarit và kỹ thuật đặt ẩn phụ giúp em tránh hoàn toàn hai lỗi mất điểm phổ biến nhất trong đề thi THPT.',
    imageWhy: 'Hình minh họa Bất phương trình mũ và logarit chia đôi bảng trực quan giữa hai nhánh a > 1 (mũi tên cùng chiều) và 0 < a < 1 (mũi tên đảo chiều), kèm biểu tượng cảnh báo đỏ cho miền đối số dương x > 0.',
    applications: {
      math: [
        'Xuất hiện ổn định 1–2 câu ở đề TN THPT 2025 (từ mức nhận biết đến bài toán đếm số nghiệm nguyên của bất phương trình mũ – logarit).',
        'Công cụ trực tiếp để xét dấu đạo hàm, tìm miền đồng biến/nghịch biến của các hàm mũ và logarit ở lớp 12.',
        'Dùng trong các bài toán tối ưu ngưỡng thời gian thực tế: “sau ít nhất bao nhiêu năm thì vượt mốc...”.',
      ],
      realWorld: [
        'Tính số năm tối thiểu gửi tiết kiệm lãi suất kép để đạt đủ khoản tiền mục tiêu mua nhà hoặc du học.',
        'Xác định thời gian tối thiểu để nồng độ chất phóng xạ hoặc thuốc trừ sâu phân rã xuống dưới ngưỡng an toàn cho phép.',
        'Xác định ngưỡng cường độ âm thanh tối đa để tiếng ồn khu dân cư không vượt quá quy chuẩn 70 dB.',
      ],
    },
    takeaways: [
      'Quy tắc chiều theo cơ số: với a > 1 (hàm đồng biến), bỏ cơ số GIỮ NGUYÊN chiều; với 0 < a < 1 (hàm nghịch biến), bỏ cơ số PHẢI ĐẢO CHIỀU bất đẳng thức.',
      'Bất phương trình logarit log_a(f(x)) > b (hoặc > log_a(g(x))): LUÔN đặt điều kiện xác định f(x) > 0, g(x) > 0 trước khi biến đổi, và giao kết quả cuối với TXĐ!',
      'Đặt ẩn phụ t = aˣ (điều kiện t > 0) cho bất phương trình bậc hai theo aˣ (như 4ˣ − 5·2ˣ + 4 < 0) hoặc t = log_a x (t ∈ R), giải ra khoảng của t rồi chuyển ngược về x.',
      'Bẫy hay sai: với bất phương trình log_{0,5}(x − 2) > −3, đổi chiều thành x − 2 < (0,5)^{−3} = 8 mà QUÊN kẹp chặn dưới x − 2 > 0 nên kết luận nhầm (−∞; 10) thay vì (2; 10)!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Em gửi 50 triệu lãi kép 6%/năm và muốn có ít nhất 80 triệu đồng. Viết bất phương trình mũ 50·(1,06)ⁿ ≥ 80 và giải xem cần tối thiểu bao nhiêu năm nguyên?'},
      {place: 'home', q: 'Một loại thuốc có lượng tồn dư giảm một nửa mỗi 6 giờ: muốn lượng thuốc giảm xuống dưới 10% ban đầu thì giải bất phương trình (0,5)^{t/6} < 0,1 — chú ý đảo chiều khi lấy log cơ số 0,5!'},
      {place: 'home', q: 'Kiểm tra chất lượng nước hồ cá cần độ pH = −log[H⁺] nằm trong đoạn [6,5; 7,5]: biến đổi bất phương trình logarit để biết giới hạn nồng độ [H⁺].'},
      {place: 'home', q: 'Nhiệt độ phòng máy lạnh hạ dần theo mô hình mũ: muốn biết sau ít nhất bao nhiêu phút phòng mát dưới 25°C, ta giải loại bất phương trình nào?'},
      {place: 'road', q: 'Một chiếc xe ô tô khấu hao 15%/năm. Viết bất phương trình (0,85)ⁿ < 0,5 để tìm sau bao nhiêu năm giá trị xe còn chưa tới một nửa giá mua mới.'},
      {place: 'road', q: 'Ánh sáng đi xuống sâu dưới nước biển giảm 10% sau mỗi mét độ sâu: giải (0,9)^h ≤ 0,01 để biết ở độ sâu tối thiểu nào thì cường độ sáng chỉ còn ≤ 1% mặt biển.'},
      {place: 'road', q: 'Để tiếng ồn công trường không vượt ngưỡng 70 dB theo công thức 10·log(I/I₀) ≤ 70, cường độ âm I tối đa được phép gấp bao nhiêu lần I₀?'},
      {place: 'school', q: 'Trong bài toán đếm số nghiệm nguyên của bất phương trình log_{1/2}(x − 3) ≥ −2: thử tự kiểm tra chặn trên và chặn dưới để thấy thiếu điều kiện x > 3 sẽ sai ngay thành vô số nghiệm!'},
      {place: 'school', q: 'Với bất phương trình 9ˣ − 4·3ˣ + 3 ≤ 0, đặt t = 3ˣ > 0 ta giải được 1 ≤ t ≤ 3, suy ra ngay x thuộc đoạn nào?'},
      {place: 'school', q: 'Khi thấy phương trình/bất phương trình có cơ số (1/3) hoặc 0,5, hãy khoanh tròn cơ số đó bằng bút chì ngay lập tức như tín hiệu “cảnh báo đảo chiều”!'},
    ],
  },

  // =========================================================================
  // TOÁN LỚP 12 (G12T01 – G12T12)
  // =========================================================================
  'G12T01': {
    pilotLayout: true,
    coreIdea: 'Dấu của đạo hàm f′(x) quyết định trực tiếp xu hướng tăng hay giảm của hàm số trên từng khoảng, còn Bảng biến thiên chính là “tấm phim X-quang” thu gọn toàn bộ dáng điệu đồ thị. Nắm vững kỹ năng đọc đồ thị y = f′(x) và biện luận tham số m cho hàm bậc 3, hàm phân thức giúp em chinh phục ngay nhóm câu hỏi trọng tâm nhất đề TN THPT 2025.',
    imageWhy: 'Hình minh họa Tính đơn điệu và bảng biến thiên đặt đồ thị y = f(x) thẳng hàng ngay dưới đồ thị đạo hàm y = f′(x), cho thấy vùng f′(x) nằm trên trục Ox ứng đúng với mũi tên đi lên và vùng dưới trục Ox ứng với mũi tên đi xuống.',
    applications: {
      math: [
        'Mở đầu và chiếm tỷ trọng lớn nhất trong chương Ứng dụng đạo hàm của đề TN THPT 2025 (câu nhận biết bảng biến thiên, câu Đúng/Sai và bài toán tham số m).',
        'Kỹ năng đọc đồ thị f′(x) là nền tảng giải các bài toán cực trị, hàm hợp g(x) = f(u(x)) và bất đẳng thức trong đề ĐGNL & ĐGTD.',
        'Cơ sở để chứng minh tính duy nhất nghiệm phương trình (hàm đơn điệu trên K có tối đa 1 nghiệm) và tối ưu hóa lồi ở đại học.',
      ],
      realWorld: [
        'Phân tích giai đoạn tăng trưởng (đồng biến) hay suy thoái (nghịch biến) của doanh thu, sản lượng hoặc tốc độ tăng trưởng kinh tế.',
        'Đọc biểu đồ tốc độ tăng ca nhiễm dịch bệnh (f′(t)) để nhận biết dịch đã qua đỉnh lây lan hay vẫn đang tăng nhanh.',
        'Xác định vùng hoạt động ổn định đơn điệu của cảm biến công nghiệp (đảm bảo mỗi đầu ra tương ứng duy nhất một đầu vào).',
      ],
    },
    takeaways: [
      'Định lí mở rộng: f(x) đồng biến trên khoảng K ⇔ f′(x) ≥ 0 ∀x ∈ K và f′(x) = 0 chỉ tại hữu hạn điểm (hàm y = x³ đồng biến trên R dù f′(0) = 0!).',
      'Khi đọc đồ thị y = f′(x): chỉ quan tâm phần đồ thị NẰM TRÊN Ox (f′ > 0 ⇒ f đồng biến) hay NẰM DƯỚI Ox (f′ < 0 ⇒ f nghịch biến), KHÔNG nhìn chiều đi lên/đi xuống của chính đường f′(x)!',
      'Tham số m kinh điển: hàm bậc ba y = ax³ + bx² + cx + d đồng biến trên R ⇔ (a > 0 và Δ_{y′} = b² − 3ac ≤ 0) hoặc (a = b = 0, c > 0); hàm phân thức y = (ax + b)/(cx + d) đồng biến trên từng khoảng xác định ⇔ ad − bc > 0 (dấu lớn hẳn, KHÔNG có dấu bằng!).',
      'Bẫy hay sai: kết luận hàm y = (x + 1)/(x − 1) nghịch biến trên (−∞; 1) ∪ (1; +∞) — SAI! Phải dùng chữ “và” hoặc dấu phẩy, tuyệt đối không dùng dấu hợp “∪” giữa hai khoảng bị đứt gãy!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Một tệp đang được tải xuống với tốc độ luôn dương. Theo thời gian, dung lượng đã tải về là hàm đồng biến hay nghịch biến? Giải thích dựa vào ý nghĩa của tốc độ tải.'},
      {place: 'home', q: 'Theo dõi cân nặng hoặc chiều cao theo từng tháng: nếu tốc độ tăng giảm từ +2 cm/năm xuống +0,5 cm/năm (nhưng vẫn dương), chiều cao của em vẫn đang tăng hay đã giảm?'},
      {place: 'home', q: 'Kiểm tra biểu đồ lượng điện tiêu thụ lũy kế trên công-tơ điện: vì công suất dùng điện không âm, hàm số chỉ số công-tơ luôn đơn điệu theo chiều nào?'},
      {place: 'home', q: 'Một chiếc bình nước mở vòi xả chậm dần: mực nước giảm (f′ < 0), đến khi vòi khóa kín (f′ = 0) thì mực nước dừng ở trạng thái nào?'},
      {place: 'road', q: 'Trên bảng điện tử thống kê lạm phát, khi “tốc độ tăng giá” (đạo hàm) giảm từ 5% xuống 3%/năm nhưng vẫn dương: giá hàng hóa ngoài chợ đang giảm hay vẫn đang tăng chậm lại?'},
      {place: 'road', q: 'Khi chạy xe máy lên cầu vượt rồi đổ dốc xuống: điểm nối giữa đoạn tăng độ cao (đồng biến) và giảm độ cao (nghịch biến) là vị trí nào của cây cầu?'},
      {place: 'road', q: 'Nhìn biểu đồ tốc độ xe v(t) = s′(t) luôn dương trên cả chặng đường: quãng đường đã đi s(t) luôn đồng biến ngay cả khi em giảm ga từ 50 xuống 30 km/h!'},
      {place: 'school', q: 'Khi luyện đề TN THPT gặp đồ thị hàm y = f′(x), em tự nhắc mình câu thần chú: “Hàm f′ nhìn TRÊN/DƯỚI trục Ox, KHÔNG nhìn lên/xuống của đường cong!”'},
      {place: 'school', q: 'Kiểm tra bảng biến thiên của hàm y = (2x − 1)/(x − 2): đạo hàm y′ = −3/(x − 2)² luôn âm, vậy vì sao không được nói hàm nghịch biến trên tập R \\ {2}?'},
      {place: 'school', q: 'Xét hàm y = x³ − 3x² + 3x + 5: đạo hàm y′ = 3(x − 1)² ≥ 0 có bằng 0 tại x = 1 nhưng vẫn đồng biến trên toàn bộ R — hãy giải thích điều này bằng đồ thị.'},
    ],
  },

  'G12T02': {
    pilotLayout: true,
    coreIdea: 'Cực trị (cực đại, cực tiểu) phản ánh đỉnh và đáy cục bộ nơi đạo hàm đổi dấu, trong khi GTLN (Max) và GTNN (Min) là giá trị cao nhất và thấp nhất trên toàn miền đang xét. Phân biệt chính xác 3 khái niệm điểm cực trị (x₀), giá trị cực trị (y₀) và điểm cực trị đồ thị (x₀; y₀), cùng quy trình tìm Max – Min trên đoạn [a; b], là chìa khóa ăn điểm tuyệt đối cả câu dễ lẫn câu khó TN THPT 2025.',
    imageWhy: 'Hình minh họa Cực trị và giá trị lớn nhất–nhỏ nhất đặt một ngọn núi nhấp nhô trên đoạn kín [a; b] để em thấy ngay: điểm cực đại cục bộ vẫn có thể thấp hơn đầu mút b, nên tìm Max – Min trên đoạn luôn phải so sánh cả điểm dừng lẫn hai đầu mút.',
    applications: {
      math: [
        'Trực tiếp dẫn sang bài toán thực tế tối ưu hóa (G12T04) — dạng câu trả lời ngắn chắc chắn có trong đề TN THPT 2025.',
        'Xuất hiện ở câu hỏi Đúng/Sai và câu Vận dụng cao đếm cực trị hàm hợp y = f(u(x)), hàm trị tuyệt đối y = |f(x)|, y = f(|x|).',
        'Nền tảng của môn Lý thuyết Tối ưu (Optimization Theory) trong Kinh tế lượng, Kỹ thuật và Trí tuệ nhân tạo.',
      ],
      realWorld: [
        'Tìm mức giá bán sản phẩm để lợi nhuận đạt cực đại hoặc kích thước bao bì dùng ít vật liệu nhất với cùng thể tích.',
        'Tìm điểm cực tiểu của hàm mất mát (Loss Function) khi huấn luyện mạng nơ-ron AI (tránh mắc kẹt ở cực tiểu địa phương).',
        'Tính liều lượng thuốc tối ưu để nồng độ hoạt chất trong máu đạt đỉnh hiệu quả mà không vượt ngưỡng độc tính.',
      ],
    },
    takeaways: [
      'Điểm cực trị x₀ xảy ra khi f′(x) ĐỔI DẤU qua x₀ (nếu f′(x₀) = 0 nhưng không đổi dấu — nghiệm bội chẵn — thì KHÔNG phải cực trị!).',
      'Phân biệt 3 tên gọi dễ bẫy: “điểm cực đại của HÀM SỐ” là x_CĐ; “giá trị cực đại” là y_CĐ = f(x_CĐ); “điểm cực đại của ĐỒ THỊ hàm số” là cặp tọa độ M(x_CĐ; y_CĐ).',
      'Tìm Max – Min của hàm liên tục trên đoạn [a; b]: giải f′(x) = 0 lọc các nghiệm xᵢ ∈ (a; b), rồi so sánh tất cả f(a), f(b), f(xᵢ) — số lớn nhất là Max, nhỏ nhất là Min.',
      'Mẹo đếm nhanh số cực trị hàm trị tuyệt đối: số cực trị của |f(x)| bằng (số cực trị của f) + (số nghiệm đơn/bội lẻ của f(x) = 0); số cực trị của f(|x|) = 2a + 1 với a là số cực trị dương của f(x).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Xem biểu đồ nhiệt độ 24 giờ trong ngày: buổi trưa nóng nhất 34°C là cực đại địa phương hay GTLN trên đoạn [0; 24], và lúc 23h59 nhiệt độ có thể là đầu mút thấp nhất không?'},
      {place: 'home', q: 'Khi tìm góc đặt bộ phát Wi-Fi trong nhà cho sóng mạnh nhất, có trường hợp đứng ngay góc phòng (biên của đoạn) lại bắt sóng tốt hơn cả vị trí cực đại ở giữa không?'},
      {place: 'home', q: 'Quan sát vòi hoa sen hoặc vòi nước nóng lạnh. Em vặn qua lại quanh mức ấm vừa đủ chính là đang dò “điểm cực trị dễ chịu nhất” trong khoảng nhiệt độ an toàn.'},
      {place: 'home', q: 'Gấp một tấm bìa vuông cạnh 30 cm bằng cách cắt 4 góc vuông nhỏ cạnh x để làm hộp không nắp: dùng đạo hàm tìm x để thể tích hộp đạt Max.'},
      {place: 'road', q: 'Đi phượt qua ba ngọn đèo liên tiếp cao 400m, 950m và 600m: cả ba đỉnh đèo đều là điểm cực đại cục bộ, nhưng chỉ có đỉnh 950m là gì trên cả cung đường?'},
      {place: 'road', q: 'Một con đường dẫn từ chân núi (cao 100m) lên đỉnh dốc cao 500m rồi kết thúc ở trạm nghỉ cao 650m: GTLN của độ cao rơi vào cực đại ở giữa hay đầu mút cuối đường?'},
      {place: 'road', q: 'Theo dõi biểu đồ giá xăng suốt 1 năm qua: phân biệt “tháng giá đạt đỉnh” (x_CĐ) với “mức giá cao nhất 26.000đ/lít” (y_CĐ) để không bao giờ nhầm khi đọc đề!'},
      {place: 'school', q: 'Trong đề thi thử TN THPT, đọc thật chậm câu hỏi: đề hỏi “Điểm cực tiểu của hàm số” (chọn x) hay “Giá trị cực tiểu” (chọn y) hay “Điểm cực tiểu của đồ thị” (chọn tọa độ (x; y))?'},
      {place: 'school', q: 'Với hàm số y = x + 4/x trên đoạn [1; 5]: nhẩm nhanh đạo hàm y′ = 1 − 4/x² = 0 ⇒ x = 2 ∈ (1; 5), rồi so sánh y(1) = 5, y(2) = 4, y(5) = 5,8 để thấy Min = 4 còn Max rơi vào biên x = 5!'},
      {place: 'school', q: 'Khi giải bài tìm Max – Min của biểu thức lượng giác phức tạp như sin²x + 2sin x + 3, em đặt ẩn phụ t = sin x với đoạn mới là [−1; 1] để đưa về hàm bậc hai siêu gọn.'},
    ],
  },

  'G12T03': {
    pilotLayout: true,
    coreIdea: 'Đường tiệm cận (đứng, ngang và tiệm cận xiên quay trở lại trọng tâm chương trình GDPT 2018) đóng vai trò là “bộ khung định hướng” cho đồ thị khi x tiến tới biên hoặc vô cực. Kết hợp tiệm cận, giao điểm trục tọa độ và dấu đạo hàm giúp em nhận diện chuẩn xác trong vài giây cả 3 họ đồ thị trọng tâm thi TN THPT 2025.',
    imageWhy: 'Hình minh họa Tiệm cận và đồ thị hàm số vẽ rõ các đường nét đứt (tiệm cận đứng, ngang, xiên) làm khung đỡ cho hai nhánh đường cong bám sát dần, giúp em thấy ngay vì sao tiệm cận xiên y = ax + b xuất hiện ở hàm bậc 2/bậc 1.',
    applications: {
      math: [
        'Trọng tâm mới cực hot của đề TN THPT 2025: tìm tiệm cận đứng, tiệm cận ngang và TIỆM CẬN XIÊN của hàm hữu tỉ (ax² + bx + c)/(mx + n).',
        'Giúp nhận diện nhanh dấu hệ số a, b, c, d của đồ thị bậc 3, phân thức bậc 1/bậc 1 và bậc 2/bậc 1 trong 10 giây.',
        'Cơ sở phân tích hành vi tiệm cận (Asymptotic Analysis) trong Giải tích toán học và Thuật toán Big-O.',
      ],
      realWorld: [
        'Mô tả giới hạn tốc độ tối đa của một vật rơi có lực cản không khí (vận tốc tới hạn chính là tiệm cận ngang).',
        'Phân tích chi phí trung bình trên mỗi sản phẩm C̄(x) = (F + ax)/x = a + F/x: khi sản lượng lớn, chi phí đơn vị bám sát tiệm cận ngang y = a.',
        'Mô hình hóa ngưỡng bão hòa thị trường (đường cong Logistic) và tốc độ phản ứng enzyme Michaelis–Menten trong Sinh hóa.',
      ],
    },
    takeaways: [
      'Tiệm cận đứng x = x₀: khi ít nhất MỘT trong hai giới hạn một bên x → x₀⁺ hoặc x → x₀⁻ bằng ±∞; CHÚ Ý phải rút gọn tử và mẫu — nếu nghiệm mẫu cũng triệt tiêu nghiệm tử (điểm khuyết) thì KHÔNG phải tiệm cận đứng!',
      'Tiệm cận ngang y = y₀: khi lim_{x→+∞} f(x) = y₀ hoặc lim_{x→−∞} f(x) = y₀ (một hàm có tối đa 2 tiệm cận ngang; nhớ xét cả +∞ lẫn −∞ khi hàm có căn √(x²)).',
      'Tiệm cận xiên y = ax + b (a ≠ 0): tìm bằng cách chia đa thức P(x)/Q(x) = ax + b + r/Q(x) (cách nhanh nhất cho hàm bậc 2/bậc 1!), hoặc dùng a = lim [f(x)/x] và b = lim [f(x) − ax] khi x → ±∞.',
      'Nhận diện nhanh 3 đồ thị chuẩn thi THPT: (1) Bậc 3 y = ax³ + bx² + cx + d nhìn nhánh phải cuối để biết dấu a, nhìn giao Oy biết d; (2) Bậc 1/bậc 1 nhìn giao hai tiệm cận (tâm đối xứng) và chiều đồng/nghịch biến; (3) Bậc 2/bậc 1 nhìn giao tiệm cận đứng & xiên (tâm đối xứng) và 2 điểm cực trị.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở xưởng in áo tốn chi phí cố định 2 triệu đồng tiền khuôn và 50k tiền vải mỗi chiếc: chi phí trung bình C̄(x) = 50 + 2000/x (nghìn đồng) có tiệm cận ngang nào khi in rất nhiều áo?'},
      {place: 'home', q: 'Sạc pin điện thoại từ 0% đến gần 100%: đường cong phần trăm pin bám sát dần mức y = 100% mà không bao giờ vượt qua — đó là hình ảnh của đường tiệm cận nào?'},
      {place: 'home', q: 'Đổ nước nóng vào cốc đặt trong phòng 26°C: đường cong nhiệt độ giảm dần bám sát đường thẳng ngang y = 26°C theo thời gian.'},
      {place: 'home', q: 'Khi phóng ảnh trên màn hình bằng hàm y = (x² − 1)/(x − 1): tại x = 1 mẫu bằng 0 nhưng tử cũng bằng 0 nên sau rút gọn chỉ là điểm khuyết, KHÔNG có tiệm cận đứng!'},
      {place: 'road', q: 'Một vận động viên nhảy dù bật dù ra: vận tốc rơi nhanh dần rồi bám sát một “vận tốc giới hạn” ổn định (khoảng 5 m/s) nhờ lực cản không khí — vận tốc đó là tiệm cận ngang của đồ thị v(t).'},
      {place: 'road', q: 'Nhìn công thức chi phí nhiên liệu xe theo giờ chạy có dạng f(v) = 0,2v + 1 + 40/v (v > 0). Khi chạy rất nhanh (v → +∞), 40/v → 0 nên đường cong bám sát tiệm cận xiên y = 0,2v + 1!'},
      {place: 'road', q: 'Trên đường cao tốc, nếu một tuyến tàu cao tốc tăng tốc càng gần vận tốc ánh sáng c trong thuyết tương đối, năng lượng cần thiết tiến tới +∞ — đường v = c là tiệm cận đứng tự nhiên.'},
      {place: 'school', q: 'Khi làm bài hàm y = (x² + 2x + 3)/(x − 1), thử thực hiện phép chia đa thức được y = x + 3 + 6/(x − 1): em đọc ra ngay tiệm cận đứng x = 1 và tiệm cận xiên y = x + 3 trong 5 giây!'},
      {place: 'school', q: 'Kiểm tra hàm y = √(x² + 1) / (x − 2): khi x → +∞ thì y → 1, nhưng khi x → −∞ thì √(x²) = −x nên y → −1 — hàm này có tới MẤY tiệm cận ngang?'},
      {place: 'school', q: 'Nhìn vào tâm đối xứng của đồ thị hàm bậc 2/bậc 1: đó luôn là giao điểm của hai đường nào?'},
    ],
  },

  'G12T04': {
    pilotLayout: true,
    coreIdea: 'Khảo sát và vẽ đồ thị tổng hợp toàn bộ kiến thức đạo hàm, cực trị, tiệm cận thành bức tranh hoàn chỉnh, còn mô hình hóa bài toán tối ưu bằng đạo hàm là phần ứng dụng đắt giá nhất của Giải tích 12. Trong cấu trúc đề TN THPT 2025, các câu trả lời ngắn về tối ưu hình học, đường đi ngắn nhất và tối ưu lợi nhuận doanh nghiệp gần như chắc chắn xuất hiện.',
    imageWhy: 'Hình minh họa Khảo sát hàm số và bài thực tế nối sơ đồ 5 bước khảo sát với một mô hình tối ưu hóa thực tế (từ chọn ẩn x, đặt ràng buộc miền, lập hàm mục tiêu f(x) đến tìm cực trị trên đồ thị), cho thấy toán học trực tiếp giải quyết bài toán đời sống.',
    applications: {
      math: [
        'Trọng tâm câu hỏi Trả lời ngắn và Đúng/Sai ứng dụng thực tế trong đề thi TN THPT 2025, ĐGNL và ĐGTD.',
        'Rèn quy trình mô hình hóa toán học chuẩn chỉnh: dịch ngôn ngữ đời sống → chọn ẩn & miền xác định → lập hàm mục tiêu → khảo sát đạo hàm → đối chiếu thực tế.',
        'Cơ sở nhập môn Vận trù học (Operations Research), Kinh tế vi mô và Thiết kế tối ưu kỹ thuật ở đại học.',
      ],
      realWorld: [
        'Thiết kế vỏ lon nước ngọt hình trụ, bể chứa nước, hộp đóng gói tiết kiệm diện tích vật liệu nhất cho cùng một thể tích.',
        'Định giá bán, ngân sách quảng cáo và quy mô sản xuất để tối đa hóa lợi nhuận ròng cho doanh nghiệp.',
        'Quy hoạch tuyến đường ống dẫn dầu/cáp quang kết hợp đoạn trên bờ (rẻ) và dưới nước (đắt) sao cho tổng chi phí thi công thấp nhất.',
      ],
    },
    takeaways: [
      'Quy trình 5 bước khảo sát hàm số chuẩn: (1) Tập xác định → (2) Sự biến thiên (y′, nghiệm y′ = 0, giới hạn & tiệm cận, bảng biến thiên) → (3) Điểm đặc biệt (giao Ox, Oy, tâm/trục đối xứng) → (4) Vẽ đồ thị → (5) Kết luận tương giao/tối ưu.',
      'Quy trình 4 bước bài toán tối ưu thực tế: Đặt ẩn x kèm ĐƠN VỊ và MIỀN RÀNG BUỘC chặt → Biểu diễn đại lượng cần tối ưu thành hàm f(x) một biến → Giải f′(x) = 0, lập BBT trên miền ràng buộc → Kết luận đúng câu hỏi đề bài.',
      'Tối ưu kinh tế cốt lõi: Doanh thu R(x) = p(x)·x; Lợi nhuận P(x) = R(x) − C(x); điểm tối ưu thường thỏa Doanh thu biên = Chi phí biên (R′(x) = C′(x)).',
      'Bẫy hay sai: bài toán yêu cầu biến NGUYÊN (số phòng cho thuê, số sản phẩm, số vé) nhưng đạo hàm ra x₀ thập phân (như 24,6) — KHÔNG tự ý làm tròn mà phải so sánh trực tiếp giá trị hàm tại hai số nguyên kề cận f(24) và f(25)!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cầm một lon nước ngọt hình trụ 330 ml trên tay: dùng đạo hàm chứng minh để tốn ít nhôm làm vỏ nhất, chiều cao h của lon phải bằng đúng đường kính 2R của đáy!'},
      {place: 'home', q: 'Gia đình xây bể nước ngầm hình hộp chữ nhật có nắp, đáy vuông, thể tích 4 m³: nếu chi phí làm nắp đắt hơn thành bể, em lập hàm chi phí C(x) theo cạnh đáy x thế nào?'},
      {place: 'home', q: 'Một cửa hàng bán trà sữa 30k được 100 ly/ngày, cứ giảm 1k bán thêm 10 ly (chi phí nguyên liệu 12k/ly): lập hàm lợi nhuận P(x) để tìm mức giá lãi cao nhất.'},
      {place: 'home', q: 'Đèn bàn chiếu sáng mặt bàn theo công thức I = k·sin α / d²: nếu treo đèn cao quá thì d lớn, thấp quá thì sin α nhỏ — dùng đạo hàm để tìm độ cao treo đèn sáng nhất!'},
      {place: 'road', q: 'Muốn kéo dây cáp từ trạm điện bên bờ sông thẳng ra một hòn đảo nhỏ, chi phí đi dưới nước đắt gấp đôi trên bờ: dùng đạo hàm tìm điểm rời bờ tối ưu chi phí.'},
      {place: 'road', q: 'Một tàu thủy chạy ngược dòng nước: chi phí nhiên liệu mỗi giờ tỷ lệ với v³ (tăng mạnh khi chạy nhanh), nhưng chạy quá chậm lại tốn nhiều giờ lương thủy thủ — lập hàm tổng chi phí theo v!'},
      {place: 'road', q: 'Một khách sạn có 50 phòng, cho thuê 500k/đêm thì kín phòng; cứ tăng 20k thì trống thêm 1 phòng. Nếu nghiệm đạo hàm ra 7,4 lần tăng giá, em cần kiểm tra hai giá trị nguyên nào?'},
      {place: 'school', q: 'Cắt một tấm tôn phẳng rộng 30 cm rồi gấp vuông hai mép lên thành máng nước hình chữ nhật không nắp: gấp mép cao bao nhiêu cm để tiết diện dòng chảy lớn nhất?'},
      {place: 'school', q: 'Lớp tổ chức bán vé đêm nhạc thiện nguyện: nếu hàm lợi nhuận theo giá vé có cực đại tại x = 42,3 nghìn đồng nhưng chỉ bán mệnh giá chẵn 5k, em so sánh f(40) và f(45).'},
      {place: 'school', q: 'Trong bài toán rào đất hình chữ nhật bên bờ sông có diện tích cố định 200 m², lập hàm chu vi hàng rào f(x) = x + 400/x rồi tìm GTNN bằng đạo hàm hoặc Cô-si.'},
    ],
  },

  'G12T05': {
    pilotLayout: true,
    coreIdea: 'Hệ tọa độ không gian Oxyz là phiên bản 3D tự nhiên của hệ Oxy, nơi mỗi điểm là bộ ba (x; y; z) và mọi bài toán hình không gian hóc búa đều có thể “đại số hóa” thành phép tính tọa độ. Ngoài tích vô hướng tính góc – vuông góc, tích có hướng [u⃗, v⃗] là vũ khí độc quyền của không gian 3D giúp tìm vectơ pháp tuyến, tính diện tích tam giác và thể tích khối tứ diện – hình hộp cực nhanh.',
    imageWhy: 'Hình minh họa Vectơ và tọa độ không gian biểu diễn ba trục Ox, Oy, Oz đôi một vuông góc cùng quy tắc bàn tay phải cho tích có hướng [u⃗, v⃗] vuông góc với cả hai vectơ thành phần.',
    applications: {
      math: [
        'Nền tảng cho toàn bộ chương Hình giải tích Oxyz (Mặt phẳng G12T06, Đường thẳng – Mặt cầu G12T07) chiếm tới ~20–25% đề TN THPT 2025.',
        'Công cụ “tọa độ hóa” giải siêu tốc các bài toán góc và khoảng cách hình học không gian cổ điển trong đề thi trắc nghiệm.',
        'Nền tảng của Đồ họa 3D, Robotics, Thị giác máy tính và Cơ học vật rắn ở bậc đại học.',
      ],
      realWorld: [
        'Định vị thiết bị bay không người lái (drone), vệ tinh GPS (kinh độ, vĩ độ, độ cao) và hệ thống điều khiển không lưu 3D.',
        'Tính mô-men lực τ⃗ = r⃗ × F⃗ (chính là tích có hướng!) và lực từ Lorentz tác dụng lên hạt mang điện trong Vật lý.',
        'Tính hướng mặt phẳng chiếu sáng (surface normal) để dựng bóng đổ chân thực trong game 3D và phim hoạt hình.',
      ],
    },
    takeaways: [
      'Với u⃗ = (x₁; y₁; z₁), v⃗ = (x₂; y₂; z₂): độ dài |u⃗| = √(x₁² + y₁² + z₁²); tích vô hướng u⃗·v⃗ = x₁x₂ + y₁y₂ + z₁z₂; vuông góc ⇔ u⃗·v⃗ = 0.',
      'Hình chiếu & đối xứng của M(x₀; y₀; z₀): chiếu lên trục/mặt nào thì GIỮ NGUYÊN tọa độ trục/mặt đó, phần thiếu cho bằng 0 (ví dụ chiếu lên (Oxy) → (x₀; y₀; 0)); đối xứng qua trục/mặt nào thì giữ nguyên phần đó, ĐỔI DẤU phần thiếu.',
      'Tích có hướng [u⃗, v⃗] = (y₁z₂ − z₁y₂ ; z₁x₂ − x₁z₂ ; x₁y₂ − y₁x₂) là một VECTƠ vuông góc cả u⃗ và v⃗; diện tích ΔABC là S = (1/2)|[AB⃗, AC⃗]|; thể tích tứ diện ABCD là V = (1/6)|[AB⃗, AC⃗]·AD⃗|.',
      'Bẫy hay sai: nhầm thứ tự cột giữa khi tính hoành/tung/cao của tích có hướng (quên đổi dấu cột giữa z₁x₂ − x₁z₂), và bấm máy tính chế độ Vector quên kiểm tra dấu trừ tọa độ.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Chọn một góc chân tường trong phòng làm gốc O(0; 0; 0) với hai mép tường là Ox, Oy và cạnh tường đứng là Oz. Hãy ước lượng tọa độ (x; y; z) của bóng đèn trần nhà em.'},
      {place: 'home', q: 'Từ tọa độ bóng đèn M(2; 3; 2,8) trong phòng, hình chiếu vuông góc của bóng đèn xuống mặt sàn (Oxy) có tọa độ là bao nhiêu?'},
      {place: 'home', q: 'Dùng cờ-lê vặn một con ốc vít: hướng đẩy tay F⃗ và tay đòn r⃗ nằm trên mặt phẳng đầu ốc, còn ốc tiến vào hay lùi ra theo phương vuông góc — đó chính là tích có hướng!'},
      {place: 'home', q: 'Treo một bức tranh ở vị trí A(0; 2; 1,5) và ổ cắm ở B(3; 0; 0,5): dùng công thức khoảng cách 3D √(Δx² + Δy² + Δz²) để tính độ dài dây thẳng nối A và B.'},
      {place: 'road', q: 'Một chiếc flycam bay từ điểm A(10; 20; 5) lên điểm B(40; 60; 25) (đơn vị mét): độ dài quãng đường bay thẳng là bao nhiêu mét?'},
      {place: 'road', q: 'Trên màn hình kiểm soát không lưu sân bay, mỗi máy bay được gán tọa độ 3D (x; y; z) gồm vị trí mặt đất và độ cao bay: hai máy bay ở cùng (x; y) nhưng khác z có va chạm không?'},
      {place: 'road', q: 'Định vị vị trí hai chiếc camera an ninh gắn trên hai góc cột đèn khác độ cao: góc giữa hai tia nhìn từ cột đèn chính là góc giữa hai vectơ trong Oxyz.'},
      {place: 'school', q: 'Khi gặp bài toán hình chóp S.ABCD có SA ⊥ đáy và đáy hình chữ nhật trong đề trắc nghiệm, em đặt gốc O tại A với AB ⊂ Ox, AD ⊂ Oy, AS ⊂ Oz để giải bằng tọa độ trong 1 phút.'},
      {place: 'school', q: 'Tập tính nhanh tọa độ tâm G của tứ diện ABCD: lấy trung bình cộng tọa độ 4 đỉnh (chia cho 4, khác trọng tâm tam giác chia cho 3!).'},
      {place: 'school', q: 'Kiểm tra bốn điểm A, B, C, D có đồng phẳng không trong Oxyz: chỉ cần kiểm tra tích hỗn tạp [AB⃗, AC⃗]·AD⃗ có bằng đúng 0 hay không.'},
    ],
  },

  'G12T06': {
    pilotLayout: true,
    coreIdea: 'Mọi mặt phẳng trong không gian Oxyz đều được xác định gọn gàng bởi đúng một phương trình bậc nhất Ax + By + Cz + D = 0, trong đó bộ ba hệ số (A; B; C) chính là vectơ pháp tuyến chỉ hướng vuông góc của mặt phẳng. Từ phương trình này, các bài toán khoảng cách, song song, vuông góc và góc giữa hai mặt phẳng trở nên đơn giản như bấm máy.',
    imageWhy: 'Hình minh họa Phương trình mặt phẳng làm nổi bật vectơ pháp tuyến n⃗ = (A; B; C) đâm vuông góc ra khỏi mặt phẳng (P) và đoạn vuông góc hạ từ điểm M₀ xuống (P) minh họa công thức khoảng cách d(M₀, (P)).',
    applications: {
      math: [
        'Phần ghi điểm chắc chắn trong đề TN THPT 2025 (viết phương trình mặt phẳng, tính khoảng cách, góc giữa hai mặt phẳng và câu ứng dụng thực tế Oxyz).',
        'Kết hợp với đường thẳng và mặt cầu ở G12T07 tạo thành bộ ba bài toán hình học giải tích không gian hoàn chỉnh.',
        'Cơ sở cho kỹ thuật cắt lát 3D (máy chụp CT/MRI y tế), phân hoạch không gian (BSP tree) trong game và siêu phẳng phân loại trong AI.',
      ],
      realWorld: [
        'Mô phỏng mái nhà nghiêng, bề mặt dốc sân vận động, tấm pin mặt trời và mặt cắt địa tầng trong kỹ thuật xây dựng – địa chất.',
        'Tính khoảng cách an toàn từ máy bay hoặc flycam đến sườn núi nghiêng trong điều hướng hàng không.',
        'Xác định mặt phẳng cắt quang học, màn chiếu 3D và bề mặt phản xạ gương phẳng trong thiết kế đồ họa.',
      ],
    },
    takeaways: [
      'Phương trình mặt phẳng qua M₀(x₀; y₀; z₀) nhận n⃗ = (A; B; C) làm VTPT là A(x − x₀) + B(y − y₀) + C(z − z₀) = 0; nếu biết hai VTCP u⃗, v⃗ không cùng phương nằm trên (hoặc song song) mặt phẳng thì lấy n⃗ = [u⃗, v⃗].',
      'Phương trình mặt phẳng theo đoạn chắn đi qua A(a; 0; 0), B(0; b; 0), C(0; 0; c) (abc ≠ 0): x/a + y/b + z/c = 1 — công thức viết siêu tốc chỉ trong 3 giây!',
      'Khoảng cách từ M(x₀; y₀; z₀) đến (P): Ax + By + Cz + D = 0 là d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²); khoảng cách hai mặt phẳng song song cùng VTPT (A; B; C) là |D₁ − D₂| / √(A² + B² + C²).',
      'Bẫy hay sai: dùng công thức |D₁ − D₂|/√(A² + B² + C²) cho hai mặt phẳng song song nhưng CHƯA đưa hệ số (A; B; C) của hai phương trình về bằng nhau (ví dụ x + 2y − z + 1 = 0 và 2x + 4y − 2z + 5 = 0)!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Trong hệ trục Oxyz đặt ở góc phòng học của em, phương trình của mặt sàn (Oxy), tường trái (Oxz) và tường trước (Oyz) lần lượt là z = 0, y = 0 và x = 0 — đơn giản đến bất ngờ!'},
      {place: 'home', q: 'Trần nhà cao 3,2m song song với mặt sàn z = 0: phương trình mặt phẳng trần nhà là gì, và khoảng cách giữa sàn với trần đọc ngay được bao nhiêu?'},
      {place: 'home', q: 'Một chiếc bàn học nghiêng mặt chống gù tạo với sàn ngang góc 15°: pháp tuyến mặt bàn và pháp tuyến mặt sàn (0; 0; 1) cũng tạo với nhau đúng góc bao nhiêu độ?'},
      {place: 'home', q: 'Tựa một tấm ván phẳng chắn qua 3 điểm trên 3 trục góc phòng A(2; 0; 0), B(0; 3; 0), C(0; 0; 4): viết ngay phương trình mặt phẳng tấm ván bằng công thức đoạn chắn!'},
      {place: 'road', q: 'Quan sát hai mái dốc đối xứng của một ngôi nhà: góc nghiêng giữa hai mái nhà có thể tính ngay bằng góc giữa hai vectơ pháp tuyến n⃗₁ và n⃗₂.'},
      {place: 'road', q: 'Một con dốc mặt đường phẳng có phương trình x + 2y + 10z = 0 (z là độ cao): một chiếc drone ở tọa độ (10; 20; 15) đang cách mặt dốc gần nhất bao nhiêu mét?'},
      {place: 'road', q: 'Tại nhà để xe nhiều tầng, các mặt sàn tầng 1, tầng 2, tầng 3 là các mặt phẳng song song có cùng vectơ pháp tuyến (0; 0; 1) và chỉ khác nhau hằng số D.'},
      {place: 'school', q: 'Khi lắp tấm pin năng lượng mặt trời trên mái trường theo mặt phẳng (P): 2x − y + 2z − 6 = 0, đọc ngay VTPT n⃗ = (2; −1; 2) và tính góc nghiêng của tấm pin so với mặt đất z = 0.'},
      {place: 'school', q: 'Nếu đề cho mặt phẳng (P) đi qua 3 điểm A, B, C bất kỳ trong Oxyz, em tìm VTPT bằng tích có hướng nào trước khi viết phương trình?'},
      {place: 'school', q: 'Thử kiểm tra nhanh điều kiện để hai mặt phẳng (P) và (Q) vuông góc nhau: chỉ cần tích vô hướng hai pháp tuyến A₁A₂ + B₁B₂ + C₁C₂ = 0.'},
    ],
  },

  'G12T07': {
    pilotLayout: true,
    coreIdea: 'Đường thẳng trong Oxyz (dạng tham số và chính tắc) mô tả quỹ đạo chuyển động thẳng 3D qua một điểm và vectơ chỉ phương, còn mặt cầu (x − a)² + (y − b)² + (z − c)² = R² mô tả vùng không gian cách tâm một khoảng R. Làm chủ các bài toán vị trí tương đối, góc và tương giao đường thẳng – mặt phẳng – mặt cầu giúp em hoàn thiện trọn bộ 100% mảng Oxyz đề TN THPT 2025.',
    imageWhy: 'Hình minh họa Đường thẳng và mặt cầu thể hiện tia đường thẳng xuyên qua mặt cầu và mặt phẳng cắt mặt cầu theo đường tròn giao tuyến có r² + d² = R², giúp em liên tưởng ngay định lí Pythagore 3D quen thuộc.',
    applications: {
      math: [
        'Chiếm 2–4 câu trong đề TN THPT 2025 (từ nhận biết VTCP/tâm-bán kính đến câu trả lời ngắn ứng dụng thực tế về radar, đường bay, tàu ngầm và mặt cầu).',
        'Công cụ giải bài toán tìm hình chiếu vuông góc, điểm đối xứng và cực trị khoảng cách trong không gian Oxyz.',
        'Cơ sở của kỹ thuật dò tia (Ray Tracing) trong đồ họa 3D, vật lý va chạm game và định vị vệ tinh GPS.',
      ],
      realWorld: [
        'Mô phỏng đường bay thẳng của máy bay/drone đi vào vùng quét hình cầu của trạm radar (bài toán thực tế rất hot trong đề TN THPT 2025!).',
        'Kỹ thuật Ray Tracing trong dựng phim 3D và game: tính giao điểm của tia sáng (đường thẳng) với bề mặt vật thể (mặt cầu, mặt phẳng).',
        'Định vị GPS xác định vị trí chính xác trên Trái Đất từ giao của 3–4 mặt cầu khoảng cách tới các vệ tinh.',
      ],
    },
    takeaways: [
      'Đường thẳng d qua M₀(x₀; y₀; z₀) có VTCP u⃗ = (a; b; c): tham số x = x₀ + at, y = y₀ + bt, z = z₀ + ct; chính tắc (x − x₀)/a = (y − y₀)/b = (z − z₀)/c (chỉ viết khi a, b, c đều khác 0).',
      'Công thức góc (luôn lấy trị tuyệt đối!): đường–đường dùng cos(d₁, d₂) = |u⃗₁·u⃗₂|/(|u⃗₁||u⃗₂|); mặt–mặt dùng cos(P, Q) = |n⃗₁·n⃗₂|/(|n⃗₁||n⃗₂|); đường–mặt dùng SIN: sin(d, P) = |u⃗·n⃗|/(|u⃗||n⃗|) — NHỚ DÙNG SIN!',
      'Mặt cầu (S): x² + y² + z² − 2ax − 2by − 2cz + d = 0 có tâm I(a; b; c) và bán kính R = √(a² + b² + c² − d) (điều kiện a² + b² + c² − d > 0).',
      'Tương giao mặt phẳng (P) và mặt cầu (S): tiếp xúc ⇔ d(I, P) = R; cắt theo đường tròn bán kính r ⇔ d(I, P) < R với hệ thức Pythagore r² + d² = R²; tìm giao điểm đường thẳng với mặt phẳng/mặt cầu bằng cách thế tọa độ tham số M(x₀+at; y₀+bt; z₀+ct) vào phương trình mặt rồi giải tìm t.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Bật một tia laser nhỏ chiếu từ góc bàn học A(1; 1; 0,8) lên một điểm trên trần nhà B(3; 4; 3,2): tia sáng đó được mô tả bằng phương trình tham số đường thẳng nào?'},
      {place: 'home', q: 'Bộ phát Wi-Fi 3D treo giữa nhà ở tọa độ I(3; 4; 2) phủ sóng hình cầu bán kính R = 10m: viết phương trình mặt cầu phủ sóng và kiểm tra góc sân (10; 10; 0) có bắt được sóng không.'},
      {place: 'home', q: 'Cắt ngang một quả cam hình cầu bán kính R = 4 cm ở vị trí cách tâm d = 2 cm: bán kính r của lát cắt tròn tính theo r = √(R² − d²) bằng bao nhiêu?'},
      {place: 'home', q: 'Một quả bóng rổ đặt yên trên sàn nhà phẳng (Oxy): mặt sàn tiếp xúc với mặt cầu quả bóng nên khoảng cách từ tâm bóng tới sàn đúng bằng đại lượng nào?'},
      {place: 'road', q: 'Một trạm radar đặt ở I(0; 0; 0) có tầm quét hình cầu bán kính 500 km, một máy bay bay theo đường thẳng tham số M(t): thế M(t) vào phương trình mặt cầu để tìm thời điểm máy bay bắt đầu và kết thúc xuất hiện trên màn hình radar!'},
      {place: 'road', q: 'Hai tuyến đường bay thẳng của hai máy bay không cắt nhau và không song song: chúng ở vị trí tương đối nào trong Oxyz (chéo nhau), và kiểm tra an toàn bằng khoảng cách hai đường chéo nhau.'},
      {place: 'road', q: 'Trên mô hình Trái Đất hình cầu, các đường vĩ tuyến song song với mặt phẳng Xích đạo chính là các đường tròn giao tuyến có bán kính thu nhỏ dần theo √(R² − d²) khi tiến về hai cực.'},
      {place: 'school', q: 'Khi làm bài góc giữa đường thẳng d và mặt phẳng (P), luôn nhớ: cùng loại (đường–đường, mặt–mặt) dùng COS, khác loại (đường–mặt) dùng SIN!'},
      {place: 'school', q: 'Tìm hình chiếu vuông góc H của điểm A xuống đường thẳng d. Viết tọa độ H theo tham số t của d rồi giải một phương trình duy nhất AH⃗·u⃗_d = 0!'},
      {place: 'school', q: 'Kiểm tra phương trình x² + y² + z² − 2x + 4y − 6z + 15 = 0 có phải mặt cầu không: tính a² + b² + c² − d = 1 + 4 + 9 − 15 = −1 < 0 ⇒ KHÔNG phải mặt cầu!'},
    ],
  },

  'G12T08': {
    pilotLayout: true,
    coreIdea: 'Nguyên hàm là bài toán ngược của đạo hàm: biết tốc độ biến thiên tức thời f(x), ta khôi phục lại hàm gốc F(x) + C sai khác nhau một hằng số tích phân C. Làm chủ bảng nguyên hàm cơ bản, quy tắc hàm hợp tuyến tính f(ax + b) (chia thêm 1/a) và điều kiện ban đầu F(x₀) = y₀ là bước mở màn trực tiếp cho toàn bộ chương Tích phân lớp 12.',
    imageWhy: 'Hình minh họa Nguyên hàm vẽ một họ đường cong y = F(x) + C dịch chuyển tịnh tiến song song lên xuống dọc theo trục Oy (có cùng độ dốc tại mọi x), cho thấy chỉ khi biết thêm 1 điểm đi qua F(x₀) = y₀ mới khóa chặt được duy nhất một đường cong.',
    applications: {
      math: [
        'Cơ sở bắt buộc để tính mọi Tích phân xác định (G12T09) bằng công thức Newton–Leibniz và tính Diện tích – Thể tích (G12T10).',
        'Chiếm ổn định 2–3 câu nhận biết – thông hiểu trong đề TN THPT 2025 (bảng nguyên hàm, nguyên hàm hàm hợp ax + b và tìm hằng số C).',
        'Bước đầu tiên dẫn vào Giải phương trình vi phân (Differential Equations) trong Vật lý, Kỹ thuật và Kinh tế lượng.',
      ],
      realWorld: [
        'Khôi phục phương trình quãng đường s(t) từ vận tốc v(t) hoặc khôi phục vận tốc v(t) từ gia tốc a(t) khi biết trạng thái ban đầu lúc t = 0.',
        'Tìm hàm tổng chi phí C(x) hoặc tổng doanh thu R(x) của doanh nghiệp khi biết hàm chi phí biên C′(x) và chi phí cố định ban đầu C(0).',
        'Tính lượng nước tích lũy trong hồ chứa hoặc điện tích tụ điện q(t) từ hàm lưu lượng/cường độ dòng điện i(t).',
      ],
    },
    takeaways: [
      'Bảng nguyên hàm cốt lõi: ∫x^α dx = x^{α+1}/(α+1) + C (α ≠ −1); ∫(1/x) dx = ln|x| + C; ∫eˣ dx = eˣ + C; ∫aˣ dx = aˣ/ln a + C; ∫cos x dx = sin x + C; ∫sin x dx = −cos x + C; ∫(1/cos²x) dx = tan x + C; ∫(1/sin²x) dx = −cot x + C.',
      'Quy tắc vàng cho hàm hợp bậc nhất f(ax + b) (a ≠ 0): nếu ∫f(x)dx = F(x) + C thì ∫f(ax + b)dx = (1/a)·F(ax + b) + C (ví dụ ∫e^{3x+1} dx = (1/3)e^{3x+1} + C; ∫cos(2x) dx = (1/2)sin(2x) + C).',
      'Tìm một nguyên hàm thỏa điều kiện F(x₀) = y₀: tìm họ F(x) + C, thay x = x₀ giải tìm duy nhất hằng số C rồi viết lại hàm cụ thể.',
      'Bẫy hay sai: nhầm dấu giữa đạo hàm và nguyên hàm của sin/cos (∫sin x dx = −cos x + C, có dấu TRỪ!), quên chia 1/a với f(ax + b), quên dấu giá trị tuyệt đối trong ln|x|, và thử ngược kết quả bằng cách lấy đạo hàm lại để chắc chắn 100%!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Biết vòi nước chảy vào bể với tốc độ cố định 15 lít/phút và ban đầu bể đã có sẵn 40 lít nước: 40 lít ban đầu đóng vai trò chính là hằng số nào trong công thức nguyên hàm V(t) = 15t + C?'},
      {place: 'home', q: 'Nếu biết tốc độ tiêu thụ điện của nhà em theo giờ P(t), việc lấy nguyên hàm giúp tính tổng sản lượng điện E(t) nhưng vẫn cần biết chỉ số công-tơ lúc đầu tháng (E(0)) để ra con số chính xác.'},
      {place: 'home', q: 'Kiểm tra ngược nhanh kết quả nguyên hàm: giống như kiểm tra phép chia bằng phép nhân, em luôn lấy đạo hàm đáp án F′(x) để xem có khớp đúng f(x) không.'},
      {place: 'home', q: 'Một cây xanh lớn lên với tốc độ h′(t) = 0,4t + 1 (cm/tuần) và lúc mới trồng cao 20 cm. Tìm chiều cao h(t) sau 5 tuần bằng cách tìm nguyên hàm có điều kiện h(0) = 20.'},
      {place: 'road', q: 'Xe máy đang đứng yên (v(0) = 0) tăng tốc đều với gia tốc a(t) = 2 m/s²: lấy nguyên hàm lần 1 ra vận tốc v(t) = 2t, lấy nguyên hàm lần 2 ra quãng đường s(t) = t² — đúng công thức Vật lý ½at²!'},
      {place: 'road', q: 'Hai chiếc xe cùng chạy với biểu đồ vận tốc y hệt nhau v(t), nhưng xe A xuất phát ở km số 0 còn xe B xuất phát ở km số 5: đồ thị quãng đường hai xe chính là hai nguyên hàm lệch nhau hằng số C = 5.'},
      {place: 'road', q: 'Khi đạp phanh giảm tốc đều a(t) = −4 m/s² từ tốc độ ban đầu 20 m/s: điều kiện v(0) = 20 giúp khóa chặt hằng số C trong v(t) = −4t + 20.'},
      {place: 'school', q: 'Trong phòng thi trắc nghiệm gặp câu “Họ nguyên hàm của f(x) là...”, ngoài tính trực tiếp, em có thể đạo hàm ngược đáp án hoặc bấm d/dx trên máy tính để kiểm tra lại không bao giờ sai dấu sin/cos!'},
      {place: 'school', q: 'Xét hàm f(x) = 1/(2x − 1): khi tìm nguyên hàm phải viết (1/2)·ln|2x − 1| + C — tại sao dấu trị tuyệt đối cực kỳ quan trọng nếu đề hỏi giá trị F(0)?'},
      {place: 'school', q: 'Nếu biết hàm chi phí biên C′(x) = 3x² + 20 (nghìn đồng) và chi phí cố định ban đầu C(0) = 500, lập ngay hàm tổng chi phí C(x) để dự báo ngân sách CLB.'},
    ],
  },

  'G12T09': {
    pilotLayout: true,
    coreIdea: 'Tích phân xác định ∫_a^b f(x)dx tính tổng tích lũy liên tục của một đại lượng trên đoạn [a; b] và được tính gọn gàng bằng công thức Newton–Leibniz F(b) − F(a) mà không phụ thuộc hằng số C. Ngoài các bài toán tính chất – tách cận, ý nghĩa vật lý “tích phân vận tốc cho quãng đường” là dạng câu hỏi thực tế quen thuộc bậc nhất của đề TN THPT 2025.',
    imageWhy: 'Hình minh họa Tích phân xác định chia vùng dưới đường cong y = f(x) thành vô số dải hình chữ nhật siêu mảnh rồi ghép lại thành một giá trị số chính xác F(b) − F(a), với vùng trên Ox mang dấu dương và vùng dưới Ox mang dấu âm.',
    applications: {
      math: [
        'Cầu nối trực tiếp sang Ứng dụng tích phân tính Diện tích hình phẳng và Thể tích khối tròn xoay (G12T10).',
        'Chiếm 2–3 câu trong đề TN THPT 2025 (tính chất cộng – đổi cận, tích phân hàm chẵn/lẻ, tích phân chứa dấu trị tuyệt đối và bài toán vận tốc – quãng đường).',
        'Nền tảng của Giải tích nhiều biến, Xác suất biến ngẫu nhiên liên tục (diện tích dưới đường cong mật độ = 1) và Kỹ thuật số ở đại học.',
      ],
      realWorld: [
        'Tính chính xác quãng đường xe ô tô, tên lửa, tàu cao tốc đi được khi vận tốc biến đổi liên tục theo đồ thị v(t).',
        'Tính công cơ học của lực biến đổi A = ∫F(x)dx, điện năng tiêu thụ từ biểu đồ công suất theo giờ E = ∫P(t)dt.',
        'Tính tổng lượng mưa, tổng lưu lượng nước chảy qua đập thủy điện hoặc tổng doanh thu tích lũy trong một quý.',
      ],
    },
    takeaways: [
      'Công thức Newton–Leibniz: ∫_a^b f(x)dx = F(b) − F(a) (cận TRÊN trừ cận DƯỚI); tích phân chỉ phụ thuộc vào cận a, b và dạng hàm f, KHÔNG phụ thuộc tên biến tích phân (∫f(x)dx = ∫f(t)dt).',
      'Tính chất cốt lõi: đổi cận thì đổi dấu ∫_b^a f = −∫_a^b f; tách cận ∫_a^b f = ∫_a^c f + ∫_c^b f (rất hay dùng khi f(x) là hàm cho bởi 2 công thức hoặc chứa dấu trị tuyệt đối |g(x)|).',
      'Ý nghĩa vật lý: nếu v(t) ≥ 0 trên [t₁; t₂], quãng đường vật đi được là S = ∫_{t₁}^{t₂} v(t)dt; tổng quát hơn, quãng đường luôn là ∫|v(t)|dt, còn độ dời là ∫v(t)dt.',
      'Bẫy hay sai: nhầm cận trên trừ cận dưới thành cận dưới trừ cận trên; tính ∫|f(x)|dx nhưng quên tìm nghiệm f(x) = 0 trong (a; b) để tách cận phá trị tuyệt đối; và đồng nhất tích phân với diện tích khi đồ thị nằm dưới trục Ox (tích phân âm nhưng diện tích luôn dương!).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở app điện lực xem biểu đồ công suất điện P(t) (kW) dùng trong nhà từ 0h đến 24h: tổng số điện (kWh) cả ngày chính là tích phân ∫_0^{24} P(t)dt — tức diện tích dưới đường cong công suất!'},
      {place: 'home', q: 'Nước chảy vào bể với lưu lượng giảm dần r(t) = 20 − 2t (lít/phút): dùng tích phân ∫_0^5 (20 − 2t)dt để tính tổng số lít nước chảy vào trong 5 phút đầu.'},
      {place: 'home', q: 'Cộng hai hóa đơn điện từ ngày 1–15 và từ ngày 16–30 ra tổng tiền điện cả tháng 1–30: đó chính là trực giác tự nhiên của tính chất tách cận ∫_a^c + ∫_c^b = ∫_a^b.'},
      {place: 'home', q: 'Nếu nhiệt độ phòng tăng lên rồi lại giảm về đúng mức cũ sau 24 giờ, tích phân của tốc độ đổi nhiệt ∫_0^{24} T′(t)dt bằng đúng bao nhiêu (T(24) − T(0) = 0!)?'},
      {place: 'road', q: 'Một ô tô đang chạy 20 m/s thì hãm phanh với v(t) = 20 − 4t (m/s): xe dừng lúc t = 5s, vậy quãng đường phanh từ lúc đạp phanh đến lúc dừng là ∫_0^5 (20 − 4t)dt = 50m!'},
      {place: 'road', q: 'Nhìn đồ thị vận tốc v(t) hình thang của xe buýt giữa hai trạm (tăng tốc → chạy đều → giảm tốc): diện tích hình thang dưới đồ thị chính là tích phân cho biết khoảng cách hai trạm.'},
      {place: 'road', q: 'Nếu một người đi tới 5m rồi quay ngược lại 3m (vận tốc đổi dấu từ dương sang âm): phân biệt độ dời ∫v(t)dt = 2m với tổng quãng đường ∫|v(t)|dt = 8m.'},
      {place: 'school', q: 'Khi đề cho hàm f(x) chia hai nhánh tại x = 1 và yêu cầu tính ∫_0^3 f(x)dx: em phải tách thành tổng hai tích phân trên [0; 1] và [1; 3] trước khi tính.'},
      {place: 'school', q: 'Thử kiểm tra nhanh tích phân hàm lẻ trên đoạn đối xứng [−a; a], ví dụ ∫_{−2}^2 (x³ + sin x)dx: hai phần dương và âm triệt tiêu hoàn toàn nên kết quả bằng đúng 0!'},
      {place: 'school', q: 'Khi luyện đề, tập sử dụng phím bấm tích phân trên máy tính cầm tay để kiểm chứng lại kết quả giải tay của ∫_a^b f(x)dx trong 5 giây.'},
    ],
  },

  'G12T10': {
    pilotLayout: true,
    coreIdea: 'Ứng dụng tích phân mở khóa khả năng tính chính xác diện tích mọi hình phẳng cong (cổng parabol, cánh hoa, logo) và thể tích mọi vật thể có thiết diện biến thiên hoặc khối tròn xoay (bình hoa, trống đồng, thùng rượu). Đây là một trong những nguồn cung cấp câu hỏi Trả lời ngắn thực tế phong phú và hấp dẫn nhất trong đề TN THPT 2025.',
    imageWhy: 'Hình minh họa Diện tích và thể tích bằng tích phân cho thấy một hình phẳng quay quanh trục Ox tạo thành khối tròn xoay gồm vô số “đồng xu mỏng” có bán kính y = f(x) và diện tích mặt π[f(x)]², giải thích trực quan vì sao công thức thể tích có chữ π và bình phương y².',
    applications: {
      math: [
        'Xuất hiện gần như chắc chắn ở dạng bài toán thực tế trả lời ngắn trong đề TN THPT 2025 (tính diện tích bồn hoa/cổng vòm, thể tích bình gốm/lều trại/thùng gỗ).',
        'Kết nối chặt chẽ giữa đại số (tìm giao điểm, tích phân) với hình học phẳng (Elip, Parabol, đường tròn) và hình học không gian.',
        'Cơ sở cho tính thể tích vật thể 3D, mô-men quán tính, trọng tâm và in 3D (cắt lát lớp thiết diện S(x)) trong Kỹ thuật Cơ khí.',
      ],
      realWorld: [
        'Tính dung tích thực tế của chai lọ, thùng rượu gỗ, chén gốm, tháp giải nhiệt và bể chứa hình học cong.',
        'Tính diện tích vật liệu sơn phủ hoặc kính ốp cho mái vòm parabol, cổng chào, biển quảng cáo nghệ thuật.',
        'Công nghệ in 3D (slicing) và chụp cắt lớp y tế ước lượng thể tích khối u bằng cách tích phân diện tích các lát cắt S(x).',
      ],
    },
    takeaways: [
      'Diện tích hình phẳng giới hạn bởi y = f(x), y = g(x) và x = a, x = b: S = ∫_a^b |f(x) − g(x)|dx (KHÔNG có π!). Nhớ giải phương trình hoành độ giao điểm f(x) = g(x) để tìm cận hoặc tách cận khi hai đường cắt nhau.',
      'Thể tích vật thể có diện tích thiết diện vuông góc Ox là S(x) trên [a; b]: V = ∫_a^b S(x)dx (KHÔNG tự nhân thêm π vì π nếu có đã nằm trong S(x) rồi!).',
      'Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = f(x), Ox, x = a, x = b quanh trục Ox: V = π·∫_a^b [f(x)]²dx.',
      'Bẫy hay sai kinh điển: (1) Quên nhân π hoặc quên bình phương f(x) ở thể tích tròn xoay; (2) Với hình nằm giữa HAI đường y = f(x) và y = g(x) cùng phía Ox, thể tích quay quanh Ox là π·∫|f²(x) − g²(x)|dx — TUYỆT ĐỐI KHÔNG phải π·∫[f(x) − g(x)]²dx!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cầm một chiếc bình hoa gốm có đường cong uốn lượn đối xứng: nếu đặt trục bình nằm ngang dọc Ox, thể tích nước bình chứa được tính bằng công thức khối tròn xoay nào?'},
      {place: 'home', q: 'Thái một củ cà rốt hoặc ổ bánh mì thành hàng chục lát mỏng vuông góc với trục dọc: cộng thể tích các lát S(x)·Δx chính là bản chất công thức V = ∫_a^b S(x)dx!'},
      {place: 'home', q: 'Một chiếc bánh donut (hoặc chiếc nhẫn) khi quay một hình tròn không cắt trục Ox quanh trục tạo thành khối xuyến — phải dùng hiệu bình phương R² − r², không phải (R − r)².'},
      {place: 'home', q: 'Muốn sơn trang trí phần tường hình vòm Parabol rộng 4m, cao 3m ở cửa nhà: lập phương trình Parabol và dùng tích phân tính diện tích cần mua sơn.'},
      {place: 'road', q: 'Quan sát một chiếc thùng gỗ đựng rượu vang phình ở giữa (hai đầu tròn nhỏ hơn giữa): đặt mặt cắt cong theo Parabol rồi quay quanh Ox giúp tính chính xác dung tích thùng bao nhiêu lít!'},
      {place: 'road', q: 'Nhìn một chiếc cổng chào khu đô thị có mái vòm dạng Parabol hoặc Elip: để tính chi phí ốp kính mặt cổng, kiến trúc sư dùng tích phân tính diện tích giữa đường vòm trên và vòm dưới.'},
      {place: 'road', q: 'Một cây cầu vòm hoặc chiếc lều cắm trại có mỗi lát cắt ngang đều là tam giác đều cạnh thay đổi theo chiều dài x: dùng công thức thiết diện V = ∫S(x)dx tính thể tích không gian bên trong lều.'},
      {place: 'school', q: 'Dùng công thức khối tròn xoay quay nửa đường tròn y = √(R² − x²) trên [−R; R] quanh Ox để tự chứng minh công thức thể tích hình cầu V = (4/3)πR³!'},
      {place: 'school', q: 'Tương tự, quay tam giác vuông có cạnh huyền y = (r/h)x trên [0; h] quanh Ox để tự rút ra công thức thể tích hình nón V = (1/3)πr²h chỉ trong 2 dòng tích phân.'},
      {place: 'school', q: 'Khi làm bài diện tích hình phẳng có 3 đường biên (ví dụ y = x², y = 2 − x và trục Ox), luôn vẽ phác nhanh hình để chia đúng mốc hoành độ giao điểm trước khi viết tích phân.'},
    ],
  },

  'G12T11': {
    pilotLayout: true,
    coreIdea: 'Một mẫu số liệu ghép nhóm không chỉ cần biết mức trung bình (lớp 11) mà còn phải đo xem dữ liệu phân tán rộng hay tập trung sát nhau — đó là vai trò của khoảng biến thiên (R), khoảng tứ phân vị (Δ_Q), phương sai (s²) và độ lệch chuẩn (s). Đây là chuyên đề mới trọng tâm của chương trình lớp 12 GDPT 2018 và xuất hiện đều đặn trong đề TN THPT 2025.',
    imageWhy: 'Hình minh họa Độ phân tán của mẫu ghép nhóm đặt hai biểu đồ cột (histogram) có cùng trung tâm cạnh nhau: một biểu đồ nhọn hẹp (độ lệch chuẩn nhỏ, đồng đều) và một biểu đồ bẹt trải rộng (độ lệch chuẩn lớn, phân hóa mạnh).',
    applications: {
      math: [
        'Xuất hiện trực tiếp trong đề TN THPT 2025 (câu Đúng/Sai và câu Trả lời ngắn tính Δ_Q, s², s từ bảng ghép nhóm).',
        'Hoàn thiện trọn vẹn mạch Thống kê THPT (Lớp 10 mẫu đơn → Lớp 11 xu thế trung tâm mẫu ghép nhóm → Lớp 12 độ phân tán mẫu ghép nhóm).',
        'Cơ sở cho phân tích phương sai (ANOVA), kiểm định giả thuyết thống kê và quản trị rủi ro định lượng ở đại học.',
      ],
      realWorld: [
        'So sánh độ ổn định chất lượng của hai dây chuyền sản xuất, hai giống cây trồng hoặc hai vận động viên điền kinh.',
        'Đánh giá mức độ rủi ro của hai quỹ đầu tư/cổ phiếu có cùng lợi suất trung bình (độ lệch chuẩn nhỏ hơn = ít rủi ro hơn).',
        'Phân tích mức độ phân hóa điểm số của các trường/lớp trong báo cáo giáo dục bằng Δ_Q và độ lệch chuẩn.',
      ],
    },
    takeaways: [
      'Khoảng biến thiên của mẫu ghép nhóm: R = a_{k+1} − a₁ (đầu mút phải của nhóm cuối CÓ tần số dương trừ đầu mút trái của nhóm đầu CÓ tần số dương).',
      'Khoảng tứ phân vị: Δ_Q = Q₃ − Q₁ (đo độ phân tán của 50% dữ liệu ở giữa, KHÔNG bị ảnh hưởng bởi các giá trị ngoại lệ cực lớn hay cực nhỏ như R).',
      'Phương sai s² = (1/n)·Σ mᵢ(cᵢ − x̄)² = [(1/n)·Σ mᵢ·cᵢ²] − x̄² (công thức thứ hai tính nhanh và ít sai số làm tròn hơn!); Độ lệch chuẩn s = √(s²) có cùng đơn vị với dữ liệu gốc.',
      'Bẫy hay sai: (1) Nhầm phương sai s² với độ lệch chuẩn s (quên lấy căn hoặc lấy căn nhầm khi đề hỏi phương sai); (2) Chọn nhầm nhóm đầu/cuối có tần số mᵢ = 0 khi tính khoảng biến thiên R; (3) Quên làm tròn đúng số chữ số thập phân đề yêu cầu ở câu trả lời ngắn.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Theo dõi thời gian sạc đầy pin điện thoại của hai cục sạc khác hãng trong 20 lần: nếu cả hai trung bình 60 phút nhưng sạc A có s = 2 phút, sạc B có s = 11 phút, cục sạc nào ổn định hơn?'},
      {place: 'home', q: 'So sánh bảng ghép nhóm tiền điện hàng tháng của hai gia đình trong năm: gia đình nào có khoảng tứ phân vị Δ_Q nhỏ hơn chứng tỏ thói quen dùng điện đều đặn hơn.'},
      {place: 'home', q: 'Khi mua cam tại hai vườn có cùng trọng lượng trung bình 200g/quả: vườn có độ lệch chuẩn s nhỏ hơn sẽ cho các quả cam đều kích cỡ hơn hẳn.'},
      {place: 'home', q: 'Vì sao khi so sánh độ phân tán của thời gian ngủ (đơn vị giờ), người ta thường đọc Độ lệch chuẩn s (giờ) thay vì Phương sai s² (giờ²)?'},
      {place: 'road', q: 'Bảng thống kê thời gian giao hàng của hai đơn vị vận chuyển ghép theo nhóm [1; 2), [2; 3), [3; 4) ngày: tính x̄ và s để chọn đơn vị giao đúng hẹn nhất.'},
      {place: 'road', q: 'Một tuyến đường có vài ngày lễ tắc xe kéo dài đột biến: giữa khoảng biến thiên R và khoảng tứ phân vị Δ_Q, đại lượng nào ít bị nhiễu bởi những ngày đột biến đó hơn?'},
      {place: 'road', q: 'Thống kê vận tốc ô tô qua hai đoạn đường cao tốc: đoạn nào có độ lệch chuẩn vận tốc thấp hơn thì dòng xe lưu thông đồng đều và an toàn hơn.'},
      {place: 'school', q: 'Hai lớp 12A và 12B cùng có điểm thi thử Toán trung bình 7,8 nhưng 12A có s = 0,6 còn 12B có s = 1,5: lớp nào học lực đồng đều hơn và lớp nào phân hóa giỏi – yếu rõ rệt hơn?'},
      {place: 'school', q: 'Trong câu trả lời ngắn đề thi thử, em tập nhập nhanh bảng (cᵢ; mᵢ) vào chế độ Thống kê (Statistics) có bật cột tần số (Frequency ON) trên máy tính bỏ túi để đọc thẳng x̄ và σ_x (chính là s) không lo sai số!'},
      {place: 'school', q: 'Hai vận động viên bắn cung có cùng điểm trung bình 9,0/mũi: huấn luyện viên sẽ chọn ai đi thi đấu quốc tế nếu độ lệch chuẩn của người A là 0,3 còn người B là 1,1?'},
    ],
  },

  'G12T12': {
    pilotLayout: true,
    coreIdea: 'Xác suất có điều kiện P(A|B) cập nhật khả năng xảy ra của biến cố A khi đã biết chắc thông tin B xảy ra, còn công thức Xác suất toàn phần và Định lí Bayes cho phép “đảo ngược nguyên nhân từ kết quả quan sát”. Đây là chuyên đề hoàn toàn mới và cực kỳ nổi bật trong đề thi TN THPT 2025 (thường rơi vào câu Đúng/Sai và Trả lời ngắn phân loại cao).',
    imageWhy: 'Hình minh họa Xác suất có điều kiện và Bayes dùng sơ đồ cây hai tầng (Nhánh nguyên nhân H₁, H₂ → Nhánh kết quả A), giúp em thấy ngay Xác suất toàn phần là cộng tất cả các đường dẫn tới A, còn Bayes là lấy nhánh mục tiêu chia cho tổng đó.',
    applications: {
      math: [
        'Trọng tâm mới cực hot của đề TN THPT 2025: 1 câu Đúng/Sai và/hoặc 1 câu Trả lời ngắn về Xác suất có điều kiện, Xác suất toàn phần và Bayes.',
        'Đỉnh cao của toàn bộ mạch Xác suất THPT (Lớp 10 cổ điển → Lớp 11 độc lập → Lớp 12 có điều kiện & Bayes).',
        'Xương sống của Trí tuệ nhân tạo hiện đại: bộ lọc thư rác Naive Bayes, mạng Bayes (Bayesian Networks) và học máy suy luận xác suất.',
      ],
      realWorld: [
        'Chẩn đoán y khoa: tính xác suất thực sự mắc bệnh khi kết quả xét nghiệm dương tính (nhiều khi thấp hơn trực giác rất nhiều với bệnh hiếm!).',
        'Bộ lọc email rác (Spam Filter), phát hiện giao dịch thẻ tín dụng gian lận và nhận dạng giọng nói dựa trên xác suất hậu nghiệm Bayes.',
        'Kiểm soát chất lượng sản xuất: nhặt ra một sản phẩm lỗi từ kho chung, tính xác suất nó xuất phát từ phân xưởng A hay phân xưởng B.',
      ],
    },
    takeaways: [
      'Xác suất có điều kiện: P(A|B) = P(A ∩ B) / P(B) (P(B) > 0); suy ra công thức nhân tổng quát cho mọi cặp biến cố: P(A ∩ B) = P(B)·P(A|B) = P(A)·P(B|A).',
      'Công thức Xác suất toàn phần (với B và B̄ tạo hệ đầy đủ): P(A) = P(B)·P(A|B) + P(B̄)·P(A|B̄).',
      'Công thức Bayes (đảo ngược điều kiện): P(B|A) = [P(B)·P(A|B)] / P(A) = [P(B)·P(A|B)] / [P(B)·P(A|B) + P(B̄)·P(A|B̄)].',
      'Bẫy hay sai: nhầm chiều điều kiện P(A|B) với P(B|A) (ví dụ nhầm “xác suất xét nghiệm dương tính khi có bệnh” với “xác suất thực sự có bệnh khi xét nghiệm dương tính”!) — cách tránh tuyệt đối là luôn vẽ SƠ ĐỒ CÂY 2 tầng hoặc bảng 2×2!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở hộp thư Gmail xem mục Spam. Khi một email chứa cụm từ “Trúng thưởng 1 tỷ”, thuật toán Naive Bayes cập nhật xác suất P(Spam | chứa từ khóa) lên gần 99% như thế nào?'},
      {place: 'home', q: 'Nhà có hai hộp bi giống nhau (hộp 1 có 3 đỏ 2 xanh, hộp 2 có 1 đỏ 4 xanh): chọn ngẫu nhiên 1 hộp rồi lấy ra 1 bi thấy màu Đỏ — dùng Bayes tính xác suất bi đó đến từ hộp 1.'},
      {place: 'home', q: 'Một loại xét nghiệm nhanh có độ nhạy 95% và dương tính giả 5%, dùng cho căn bệnh chỉ có 1% dân số mắc: vẽ sơ đồ cây trên 10.000 người để ngạc nhiên thấy P(Mắc bệnh | Dương tính) chỉ khoảng 16%!'},
      {place: 'home', q: 'Xác suất trời mưa hôm nay là 0,3; nếu trời mưa thì xác suất bố về muộn là 0,8, còn nếu không mưa là 0,2: dùng công thức toàn phần tính xác suất bố về muộn.'},
      {place: 'road', q: 'Một nhà máy có máy I sản xuất 60% sản phẩm (tỷ lệ lỗi 2%) và máy II sản xuất 40% (tỷ lệ lỗi 5%): lấy ngẫu nhiên 1 sản phẩm bị lỗi, tính xác suất nó do máy II làm ra.'},
      {place: 'road', q: 'Dự báo thời tiết báo ngày mai có mưa (độ chính xác dự báo 85%), kết hợp xác suất nền mùa khô chỉ 10% ngày mưa: công thức Bayes giúp em đánh giá xác suất thực tế trời sẽ mưa là bao nhiêu.'},
      {place: 'road', q: 'Cửa hàng nhập táo từ hai kho A (70% tổng hàng, 95% tươi) và kho B (30%, 80% tươi): mua ngẫu nhiên một quả thấy tươi, khả năng quả đó đến từ kho A tăng lên bao nhiêu phần trăm?'},
      {place: 'school', q: 'Trong lớp học, biết học sinh đạt điểm Giỏi Toán (biến cố B) làm thay đổi xác suất học sinh đó cũng Giỏi Lý (biến cố A): đó chính là khác biệt giữa P(A|B) và P(A).'},
      {place: 'school', q: 'Rút liên tiếp 2 lá bài KHÔNG hoàn lại từ bộ 52 lá: xác suất lá thứ hai là Át khi biết lá đầu đã là Át là 3/51 — đây là ví dụ kinh điển nhất của công thức nhân tổng quát P(A ∩ B) = P(A)·P(B|A).'},
      {place: 'school', q: 'Một đề thi trắc nghiệm có 4 đáp án: xác suất học sinh hiểu bài là 0,7 (làm đúng 100%), không hiểu thì đoán bừa (đúng 0,25). Nếu học sinh làm ĐÚNG câu đó, dùng Bayes tính xác suất bạn ấy thực sự hiểu bài!'},
    ],
  },

  // =========================================================================
  // TIẾNG ANH THPT LỚP 10 – 12 (EN10T01 – EN12T06)
  // =========================================================================
  'EN10T01': {
    pilotLayout: true,
    coreIdea: 'Rút gọn mệnh đề quan hệ (Reduced Relative Clauses) giúp loại bỏ đại từ quan hệ và động từ thừa để biến câu dài rườm rà thành câu học thuật súc tích bằng V-ing (chủ động), V3/ed (bị động) hoặc to-V (sau the first/last/only). Đây là cấu trúc xuất hiện dày đặc trong đề TN THPT 2025 dạng điền tờ rơi/đoạn văn (Cloze), TOEIC Part 5 và IELTS Writing Band 6.5+.',
    imageWhy: 'Minh họa chủ đề Reduced Relative Clauses trực quan hóa thao tác “cắt gọn” đại từ who/which/that cùng trợ động từ, đặt song song 3 nhánh V-ing, V3/ed và to-V để em phân biệt ngay chủ động với bị động trong 3 giây.',
    applications: {
      math: [
        'Xuất hiện hầu như năm nào cũng có trong đề TN THPT 2025 (câu Cloze điền cụm phân từ), ĐGNL và TOEIC Part 5.',
        'Giúp nâng điểm tiêu chí Grammatical Range & Accuracy trong IELTS Writing Task 1–2 và đọc hiểu nhanh câu dài học thuật.',
        'Tránh lỗi cơ bản nhất của người Việt khi viết tiếng Anh: đặt 2 động từ chia thì chính (finite verbs) trong cùng một mệnh đề đơn.',
      ],
      realWorld: [
        'Đọc mượt tiêu đề báo chí quốc tế, nhãn hướng dẫn sản phẩm (“Products made in Vietnam”, “Passengers waiting at Gate 5”).',
        'Viết CV, email công việc và mô tả dự án gọn gàng, chuyên nghiệp mà không lặp từ “which is / who are” quá nhiều.',
        'Hiểu nhanh thông báo tại sân bay, ga tàu và giao diện ứng dụng công nghệ toàn cầu.',
      ],
    },
    takeaways: [
      'Chủ động → dùng V-ing (bỏ who/which/that + đổi động từ chính về V-ing): “The student who sits near the window” → “The student sitting near the window”.',
      'Bị động → dùng V3/ed (bỏ who/which/that + be): “The report which was written yesterday” → “The report written yesterday”.',
      'Mục đích hoặc đứng sau số thứ tự (the first, the second, the last, the only, so sánh nhất) → dùng to-V (chủ động) hoặc to be V3/ed (bị động): “the first person to arrive”.',
      'Bẫy hay sai: chia nhầm động từ chính thành V-ing/V3 khi câu CHƯA có động từ chính khác — luôn kiểm tra câu đã có đúng 1 động từ chia thì (main verb) trước khi chọn dạng rút gọn!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Cầm một sản phẩm bất kỳ trong nhà đọc dòng chữ “Made in...” hoặc “Designed by...”: hãy khôi phục lại mệnh đề quan hệ đầy đủ “which was made/designed...”!'},
      {place: 'home', q: 'Quan sát một người thân đang làm việc nhà và đặt ngay 1 câu rút gọn V-ing: ví dụ “The person cooking dinner in the kitchen is my mom.”'},
      {place: 'home', q: 'Viết 1 câu rút gọn với “the first/last person to...” về thói quen buổi sáng của gia đình em (ví dụ: “My dad is always the first person to wake up”).'},
      {place: 'home', q: 'Kiểm tra một bài viết tiếng Anh cũ của em xem có câu nào lặp “which is / that are” có thể cắt gọn thành V-ing hoặc V3/ed cho tự nhiên hơn không.'},
      {place: 'road', q: 'Đọc các biển báo hoặc quảng cáo tiếng Anh trên phố (như “Coffee roasted daily”, “Items sold here”): nhận diện ngay đó là rút gọn chủ động hay bị động.'},
      {place: 'road', q: 'Nhìn dòng người đứng đợi xe buýt và tự nhẩm câu mô tả: “The commuters waiting at the bus stop look tired.” — kiểm tra động từ chính của câu là “look” chứ không phải “waiting”!'},
      {place: 'road', q: 'Khi nghe loa thông báo ở nhà ga/sân bay “Passengers travelling to...”, nhận ra cụm “travelling to...” chính là mệnh đề quan hệ rút gọn bổ nghĩa cho Passengers.'},
      {place: 'school', q: 'Trong đề luyện TN THPT, hễ thấy 1 câu đã có động từ chia thì ở phía sau mà chỗ trống nằm ngay sau danh từ, hãy ưu tiên kiểm tra 3 phương án rút gọn V-ing / V3/ed / to-V.'},
      {place: 'school', q: 'Mô tả bài tập về nhà bằng 2 cách: “The exercises assigned by our teacher” (bị động V3/ed) và “The students solving the problem” (chủ động V-ing).'},
      {place: 'school', q: 'Đặt 1 câu dùng “the only student to...” để khen một bạn trong lớp giải được câu toán khó nhất hôm nay.'},
    ],
  },

  'EN10T02': {
    pilotLayout: true,
    coreIdea: 'Phân tích lập luận và nhận diện lỗi suy luận (Argument, Bias & Evidence) rèn tư duy phản biện bằng tiếng Anh: phân biệt tương quan với nhân quả (correlation ≠ causation), phát hiện lệch mẫu khảo sát (sampling bias) và chỉ ra giả định ẩn (unstated assumptions). Đây là kỹ năng vàng để chinh phục SAT Reading, IELTS Reading/Writing và phần Tư duy đọc hiểu của đề ĐGNL.',
    imageWhy: 'Minh họa chủ đề Argument, Bias & Evidence tách một lập luận thành 3 mảnh ghép rõ ràng: Tiền đề/Bằng chứng (Evidence) → Giả định ẩn (Assumption) → Kết luận (Conclusion), giúp em nhìn ra ngay lỗ hổng logic thay vì bị ngôn từ thuyết phục.',
    applications: {
      math: [
        'Trực tiếp áp dụng vào dạng câu Evaluate/Weaken/Strengthen Argument trong SAT, GMAT và phần Đọc hiểu tư duy logic ĐGNL.',
        'Giúp xây dựng lập luận chặt chẽ, tránh ngụy biện khái quát hóa vội vàng (hasty generalization) trong IELTS Writing Task 2.',
        'Rèn năng lực đọc báo cáo nghiên cứu khoa học (Research Papers) ở bậc đại học quốc tế.',
      ],
      realWorld: [
        'Tỉnh táo trước các tin giả (fake news), quảng cáo thổi phồng số liệu khảo sát (“9/10 người khuyên dùng...”) trên mạng xã hội.',
        'Phân biệt nguyên nhân thật với sự trùng hợp ngẫu nhiên khi đọc biểu đồ kinh tế, sức khỏe và truyền thông.',
        'Tranh biện văn minh, biết hỏi ngược về cỡ mẫu (sample size) và nhóm đối chứng (control group) trước khi tin vào một kết luận.',
      ],
    },
    takeaways: [
      'Correlation ≠ Causation: hai hiện tượng cùng tăng (như doanh số kem và số ca đuối nước mùa hè) chỉ có tương quan — có thể cùng chịu tác động của biến thứ ba (nhiệt độ mùa hè), KHÔNG phải cái này gây ra cái kia.',
      'Sampling Bias (Lệch mẫu): khảo sát chỉ hỏi một nhóm tự nguyện (voluntary response) hoặc hỏi khách hàng ngay trước cửa tiệm của mình thì không đại diện cho toàn bộ dân số.',
      'Từ khóa tín hiệu lập luận: Premise/Evidence (because, since, given that, data shows) vs Conclusion (therefore, thus, consequently, this proves that).',
      'Bẫy hay sai trong bài đọc học thuật: chọn đáp án có từ tuyệt đối (always, proves definitively, all) khi bằng chứng trong bài chỉ dừng ở mức gợi ý (suggests, correlates with, in some cases).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Thấy một bài quảng cáo online viết “95% người dùng hài lòng” nhưng chỉ khảo sát 20 người nhận quà miễn phí: hãy gọi tên 2 lỗi lệch mẫu bằng tiếng Anh (small sample size & biased sample).'},
      {place: 'home', q: 'Đọc một bình luận đánh giá sản phẩm 1 sao hoặc 5 sao trên sàn thương mại điện tử: tự hỏi vì sao người quá tức giận hoặc quá thích mới hay viết review (self-selection bias).'},
      {place: 'home', q: 'Bố mẹ bảo “Hôm qua con thức khuya nên hôm nay trời mưa”: một câu đùa vui giúp em nhớ ngay cụm từ “Correlation does not imply causation” (Tương quan không có nghĩa là nhân quả).'},
      {place: 'home', q: 'Khi xem video review công nghệ trên YouTube, kiểm tra xem video có gắn nhãn “Sponsored” không để nhận diện thiên kiến lợi ích (conflict of interest).'},
      {place: 'road', q: 'Nhìn thấy quán ăn đông khách trên phố: giả định ẩn đằng sau câu “Quán đông chắc chắn là quán ngon nhất” là gì? (Liệu có thể do vị trí đẹp hoặc đang giảm giá không?)'},
      {place: 'road', q: 'Đọc một tiêu đề tin tức giật gân trên điện thoại khi đi xe buýt. Thử phân biệt phần nào là dữ kiện kiểm chứng được (fact/evidence) và phần nào là suy diễn của tác giả (claim).'},
      {place: 'road', q: 'Thống kê cho thấy thành phố có nhiều bệnh viện hơn lại có số người ốm cao hơn: dùng biến thứ ba (quy mô dân số!) để bác bỏ kết luận sai rằng “bệnh viện gây ra bệnh”.'},
      {place: 'school', q: 'Nếu khảo sát ý kiến về giờ mở cửa thư viện nhưng chỉ phỏng vấn học sinh đang ngồi trong thư viện: giải thích bằng tiếng Anh vì sao mẫu này bị sampling bias.'},
      {place: 'school', q: 'Khi viết đoạn thân bài IELTS Writing Task 2, tự kiểm tra sau mỗi câu khẳng định (Claim) em đã có câu giải thích (Reasoning) và dẫn chứng cụ thể (Evidence) chưa.'},
      {place: 'school', q: 'Trong bài đọc hiểu, gạch chân ngay những động từ dè dặt như “may indicate”, “appears to suggest” để không bị đánh lừa bởi đáp án khẳng định chắc nịch “proves”.'},
    ],
  },

  'EN10T03': {
    pilotLayout: true,
    coreIdea: 'Đọc thông báo và email công sở chuẩn TOEIC (Part 5 & Part 7) rèn tốc độ quét thông tin chính xác (skimming & scanning) trên các văn bản thực tế như lịch bảo trì, thông báo nhân sự, thư phản hồi khách hàng và hóa đơn. Song song đó, nắm chắc ngữ pháp từ loại và giới từ Part 5 giúp em ghi điểm nhanh cả bài thi TOEIC lẫn dạng bài đọc tờ rơi – thông báo mới của TN THPT 2025.',
    imageWhy: 'Minh họa chủ đề TOEIC Office & Notice Reading làm nổi bật bố cục chuẩn của một email/thông báo (Subject – Date – Action Required – Deadline), giúp mắt em biết chính xác cần lia tới vùng nào trước để trả lời từng loại câu hỏi.',
    applications: {
      math: [
        'Trực tiếp đáp ứng dạng câu hỏi mới “Đọc thông báo/tờ rơi/quảng cáo” (Announcement/Leaflet Cloze) trong cấu trúc đề TN THPT 2025.',
        'Luyện kỹ năng cốt lõi cho TOEIC Reading 650–850+ (chuẩn đầu ra tiếng Anh bắt buộc của hầu hết các trường đại học Việt Nam).',
        'Rèn phản xạ chọn từ loại (N/V/Adj/Adv) trong 10 giây không cần dịch hết cả câu dài.',
      ],
      realWorld: [
        'Đọc nhanh email từ nhà trường, ban tổ chức cuộc thi, trung tâm tiếng Anh hoặc doanh nghiệp nước ngoài mà không bỏ sót hạn chót (deadline).',
        'Hiểu chính xác thông báo bảo trì hệ thống, chính sách hoàn tiền, lịch đổi giờ bay và nội quy văn phòng.',
        'Viết email xin phép, đăng ký CLB hoặc gửi hồ sơ thực tập ngắn gọn, lịch sự đúng chuẩn quốc tế.',
      ],
    },
    takeaways: [
      'Cấu trúc quét email/notice 3 giây: đọc dòng Subject (chủ đề chính) → dòng đầu tiên (mục đích viết thư) → tìm ngày giờ/địa điểm/số tiền/hạn chót → câu cuối cùng (yêu cầu hành động tiếp theo).',
      'Bộ từ vựng công sở tần suất cao: maintenance (bảo trì), relocate (chuyển địa điểm), reimburse (hoàn trả chi phí), mandatory (bắt buộc), inquire (hỏi thông tin), in advance (trước), effective immediately (có hiệu lực ngay).',
      'Mẹo Part 5 siêu tốc theo vị trí từ loại: mạo từ (a/an/the) + [Adv] + [Adj] + [Noun]; đứng trước/sau động từ thường dùng trạng từ (-ly); sau giới từ (for, in, by, regarding) dùng Danh từ hoặc V-ing.',
      'Bẫy hay sai: chọn từ giống y hệt trong bài nhưng sai chi tiết ngày giờ (ví dụ thông báo ghi “rescheduled from Tuesday to Thursday” mà vẫn chọn Tuesday!), hoặc nhầm “notify” (thông báo cho ai) với “notice” (chú ý/bản thông báo).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở hộp thư email của em chọn 1 thông báo tiếng Anh bất kỳ (từ Google, app học tập hay game). Đọc dòng Subject và câu đầu tiên để tóm tắt mục đích email trong 10 giây.'},
      {place: 'home', q: 'Đọc phần chính sách bảo hành hoặc hướng dẫn sử dụng tiếng Anh của một thiết bị điện tử trong nhà. Tìm các từ khóa như “warranty”, “eligible”, “prior to”.'},
      {place: 'home', q: 'Thử viết một dòng Subject email bằng tiếng Anh thật ngắn gọn để xin đổi lịch học thêm với giáo viên (ví dụ: “Request to Reschedule Friday Class”).'},
      {place: 'home', q: 'Quan sát thông báo bảo trì ứng dụng (App Maintenance Notice): xác định chính xác khung giờ ngừng dịch vụ và hành động người dùng cần làm trước đó.'},
      {place: 'road', q: 'Đọc bảng thông báo giờ mở cửa hoặc biển nội quy song ngữ ở trung tâm thương mại, rạp phim hay quán cà phê: ghi lại 3 cụm từ chuẩn TOEIC (như “valid until”, “staff only”, “inconvenience”).'},
      {place: 'road', q: 'Thấy biển “Elevator under maintenance — please use the stairs”: nhận diện cấu trúc “under + Noun” (under construction / under review / under maintenance) rất hay ra trong Part 5!'},
      {place: 'road', q: 'Đọc hóa đơn mua hàng hoặc vé xem phim song ngữ để tìm các thông tin “subtotal”, “discount”, “non-refundable”, “redeem”.'},
      {place: 'school', q: 'Tưởng tượng em là trưởng ban sự kiện CLB viết thông báo tiếng Anh dài 4 dòng về buổi họp tuần tới: đủ 4 mục What – When – Where – Contact/Deadline.'},
      {place: 'school', q: 'Khi làm bài điền từ tờ rơi TN THPT 2025, nhìn ngay 2 từ đứng trước và sau chỗ trống để xác định từ loại trước khi đọc nghĩa toàn đoạn.'},
      {place: 'school', q: 'Phân biệt nhanh 2 cặp từ dễ bẫy trong đề: “attend” (tham dự — không đi với to) vs “participate in”, và “inform someone of/about” vs “announce something”.'},
    ],
  },

  'EN10T04': {
    pilotLayout: true,
    coreIdea: 'Động từ khuyết thiếu hoàn thành (Modal Perfects: must have, can’t have, might/may/could have, should have + V3/ed) cho phép em suy đoán mức độ chắc chắn về một sự việc ĐÃ xảy ra trong quá khứ dựa trên manh mối hiện tại, hoặc bày tỏ sự tiếc nuối/phê bình về việc đáng lẽ nên làm. Đây là điểm ngữ pháp B1+–B2 rất hay xuất hiện trong đề TN THPT, IELTS Speaking và viết lại câu.',
    imageWhy: 'Minh họa chủ đề Modal Perfects sắp xếp các cấu trúc trên một “thang đo độ chắc chắn quá khứ” từ 100% khẳng định (must have V3) → 50% phỏng đoán (might/may/could have V3) → 0% phủ định chắc chắn (can’t/couldn’t have V3), tách riêng nhánh hối tiếc (should have V3).',
    applications: {
      math: [
        'Trực tiếp xuất hiện trong câu trắc nghiệm ngữ pháp, câu đồng nghĩa/viết lại câu (Sentence Transformation) của đề TN THPT và HSG Tiếng Anh.',
        'Giúp nâng band điểm IELTS Speaking Part 2–3 khi suy luận nguyên nhân sự kiện quá khứ hoặc tự đánh giá trải nghiệm (“I should have prepared better”).',
        'Rèn năng lực đọc hiểu sắc thái suy đoán của tác giả trong văn bản khoa học, lịch sử và khảo cổ học.',
      ],
      realWorld: [
        'Suy luận tình huống đời thường như thám tử khi nhìn dấu vết hiện tại (“The ground is wet — it must have rained last night”).',
        'Bày tỏ sự rút kinh nghiệm tinh tế khi trao đổi nhóm hoặc phản hồi công việc (“We shouldn’t have rushed the deadline”).',
        'Hiểu chính xác đối thoại trong phim ảnh, podcast và tin tức điều tra tiếng Anh.',
      ],
    },
    takeaways: [
      'Suy đoán quá khứ theo độ chắc chắn: must have + V3 (chắc hẳn đã — gần 100% có bằng chứng); might/may/could have + V3 (có thể đã — 50/50 không chắc); can’t/couldn’t have + V3 (chắc chắn KHÔNG THỂ đã xảy ra).',
      'Tiếc nuối / Trách móc về quá khứ: should have + V3 (đáng lẽ nên làm nhưng thực tế đã không làm); shouldn’t have + V3 (đáng lẽ không nên làm nhưng đã lỡ làm).',
      'Phân biệt cặp siêu hay bẫy: needn’t have + V3 (đã làm rồi mới biết là không cần thiết) vs didn’t need to + V (biết không cần nên đã không làm).',
      'Bẫy hay sai kinh điển: dùng “mustn’t have V3” để phủ định suy đoán — SAI! Phủ định của “must have V3” BẮT BUỘC phải là “can’t have V3” hoặc “couldn’t have V3”!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Sáng ngủ dậy thấy sân nhà ướt sũng dù trời đang nắng: hãy nói ngay 1 câu suy đoán chắc chắn bằng “must have + V3” (“It must have rained overnight!”).'},
      {place: 'home', q: 'Tìm không thấy chiếc chìa khóa trên bàn như mọi khi: đặt 2 câu phỏng đoán bằng “might have left...” và “can’t have gone...”.'},
      {place: 'home', q: 'Lỡ thức khuya lướt điện thoại khiến sáng hôm sau buồn ngủ rũ rượi: tự nhắc mình một câu hối tiếc bằng “I shouldn’t have stayed up so late!”.'},
      {place: 'home', q: 'Lỡ mua thêm 2 hộp sữa mang về thì mở tủ lạnh thấy còn nguyên 3 hộp: diễn đạt tình huống “mua rồi mới biết thừa” bằng “I needn’t have bought more milk”.'},
      {place: 'road', q: 'Đi ngang thấy con đường bị phong tỏa và có xe cứu hỏa phía trước: đặt 1 câu suy đoán sự việc vừa xảy ra bằng “must have” hoặc “might have”.'},
      {place: 'road', q: 'Thấy một người bạn chạy hớt hải nhưng lại vừa nói gặp bạn ấy ở nhà 1 phút trước cách đây 10 km: dùng “You can’t have seen him there!” để bác bỏ chắc chắn.'},
      {place: 'road', q: 'Trời đổ mưa bất ngờ mà em quên mang áo mưa ở nhà: đặt câu tiếc nuối chuẩn cấu trúc “I should have brought my raincoat.”'},
      {place: 'school', q: 'Bạn cùng lớp đạt 10 điểm bài kiểm tra Toán cực khó: nói câu khen suy đoán nỗ lực của bạn ấy bằng “You must have studied really hard!”.'},
      {place: 'school', q: 'Khi làm bài viết lại câu gặp cụm “I’m sure he didn’t break the window”, phản xạ ngay đổi sang “He can’t have broken the window” (tuyệt đối tránh mustn’t have!).'},
      {place: 'school', q: 'Sau một bài kiểm tra làm mất điểm vì đọc lướt đề, viết 1 câu tự rút kinh nghiệm bằng “should have read the instructions more carefully”.'},
    ],
  },

  'EN10T05': {
    pilotLayout: true,
    coreIdea: 'Nghe điền từ giới hạn (IELTS Listening Note Completion — Section 1 & 4) kiểm tra cùng lúc 3 kỹ năng: dự đoán từ loại trước khi băng chạy, nghe chính xác chính tả/số liệu và tỉnh táo vượt qua “bẫy tự sửa thông tin” (distractors) của người nói. Làm chủ dạng bài này giúp em đảm bảo điểm tối đa ở phần dễ ăn điểm nhất của bài thi IELTS Listening.',
    imageWhy: 'Minh họa chủ đề IELTS Listening Note Completion mô phỏng một phiếu ghi chú có ô trống giới hạn từ (ONE WORD AND/OR A NUMBER) kèm mũi tên gạch bỏ thông tin nhiễu trước khi chốt đáp án cuối cùng.',
    applications: {
      math: [
        'Dạng bài chiếm tỷ trọng lớn nhất (thường 15–20/40 câu) trong kỳ thi IELTS Listening chuẩn quốc tế (xét tuyển thẳng/quy đổi điểm ĐH).',
        'Rèn độ chính xác tuyệt đối về giới hạn từ, số ít/số nhiều, ngày tháng, mã bưu điện và chính tả tiếng Anh.',
        'Tăng cường kỹ năng ghi chép nhanh (note-taking) khi nghe giảng bằng tiếng Anh ở đại học.',
      ],
      realWorld: [
        'Nghe và ghi đúng tên riêng, số điện thoại, địa chỉ, giờ hẹn hoặc mã đặt vé khi giao tiếp điện thoại với đối tác nước ngoài.',
        'Bắt kịp thông tin thực tế khi người nói đổi ý giữa chừng (“Actually, let’s move it from Monday to Wednesday — oh wait, Thursday works better”).',
        'Ghi chú tóm tắt các ý chính trong hội thảo, video học thuật hoặc cuộc họp trực tuyến.',
      ],
    },
    takeaways: [
      'Luôn khoanh tròn giới hạn từ ngay đầu phần thi: “NO MORE THAN TWO WORDS AND/OR A NUMBER” hay “ONE WORD ONLY” — viết thừa dù 1 mạo từ “a/the” cũng bị tính 0 điểm!',
      'Chiến thuật 30 giây vàng trước khi nghe: gạch chân từ khóa định vị (signpost words) và dự đoán sẵn từ loại cần điền (Tên riêng viết hoa? Danh từ số nhiều? Giá tiền? Ngày tháng?).',
      'Cảnh giác tín hiệu bẫy sửa thông tin (Distractors): “Oh, sorry...”, “Actually...”, “We used to..., but now...”, “I thought it was..., let me double check...” — ĐỪNG dừng nghe ngay sau khi nghe thấy con số đầu tiên!',
      'Bẫy chính tả & số ít/số nhiều: cực chú ý âm cuối -s/-es (nhờ ngữ pháp trước chỗ trống như “many ___”, “a ___”), chữ cái dễ nhầm khi đánh vần (A/E/I, G/J, M/N, double letters) và số 13–30, 14–40, 15–50.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở một video YouTube tiếng Anh bất kỳ dài 2 phút (không bật phụ đề trước), tự tạo 3 chỗ trống ghi chú (tên địa điểm, con số, lý do) rồi nghe để điền và mở phụ đề tự kiểm tra chính tả.'},
      {place: 'home', q: 'Tập đọc nhanh và nghe phân biệt cặp số dễ nhầm: thirteen (13) vs thirty (30), fourteen (14) vs forty (40), fifteen (15) vs fifty (50) — chú ý trọng âm nằm ở âm tiết nào!'},
      {place: 'home', q: 'Tự đánh vần (spell out) tên họ đầy đủ, tên đường nhà em và email của em bằng tiếng Anh thật trôi chảy, đặc biệt các chữ cái hay nhầm như G–J, E–I, A–R.'},
      {place: 'home', q: 'Gọi điện hoặc đặt lịch với người thân bằng tiếng Anh, cố tình cài 1 lần “đổi ý” (“Let’s meet at 6:30... oh wait, make it 7:15”) để tập phản xạ gạch bỏ distractor.'},
      {place: 'road', q: 'Khi đi ngang qua biển số nhà, số điện thoại quảng cáo hoặc biển số xe: đọc thầm dãy số đó bằng tiếng Anh (nhớ “0” đọc là “oh” và hai số giống nhau đọc là “double...”).'},
      {place: 'road', q: 'Lắng nghe thông báo điểm dừng song ngữ trên xe buýt hoặc tàu điện: thử ghi nhớ chính xác tên trạm tiếp theo và hướng chuyển tuyến mà không cần nhìn màn hình.'},
      {place: 'road', q: 'Nếu nghe một podcast tiếng Anh trên đường đi học, thử bắt các từ chuyển ý tự sửa lỗi như “actually”, “rather than”, “instead of” của người dẫn chương trình.'},
      {place: 'school', q: 'Trước khi bấm phát file nghe trong bài tập IELTS Listening, luôn tự viết ký hiệu nhỏ bên cạnh mỗi chỗ trống: (N-pl) danh từ số nhiều, (Adj), (Date), (£) số tiền.'},
      {place: 'school', q: 'Sau khi điền xong đáp án một bài Note Completion, dành 30 giây kiểm tra lại 3 thứ: (1) Đúng giới hạn số từ chưa? (2) Đúng ngữ pháp số ít/nhiều chưa? (3) Có lỗi chính tả nào không?'},
      {place: 'school', q: 'Ghi chú lại bảng các cặp từ đồng nghĩa thường xuyên bị paraphrase giữa phiếu ghi chú và băng nghe (ví dụ: “fee” ↔ “cost/charge”, “maximum” ↔ “up to”, “free” ↔ “no charge”).'},
    ],
  },

  'EN10T06': {
    pilotLayout: true,
    coreIdea: 'Giải bài toán tổ hợp nhiều ràng buộc bằng tiếng Anh (Multi-Constraint Cases) kết hợp năng lực đọc hiểu chính xác các từ khóa điều kiện tiếng Anh (“at least”, “at most”, “no two adjacent”, “distinct”, “with/without replacement”) với tư duy đếm phần bù sắc bén. Đây là cầu nối trực tiếp cho học sinh THPT hướng tới SAT Math, AMC, Toán tiếng Anh và các học bổng STEM quốc tế.',
    imageWhy: 'Minh họa chủ đề Multi-Constraint Cases đối chiếu sơ đồ tổng không gian trừ phần bù (Total − Unwanted) kèm bảng dịch chuẩn các từ khóa ràng buộc tiếng Anh sang ký hiệu toán học.',
    applications: {
      math: [
        'Trực tiếp rèn tư duy giải các câu Counting & Combinatorics trong kỳ thi SAT Math, AMC 10/12, A-Level và Olympic Toán tiếng Anh.',
        'Củng cố song song kiến thức Tổ hợp – Chỉnh hợp – Quy tắc đếm của Toán lớp 10 (G10T10) ở phiên bản song ngữ.',
        'Rèn thói quen đọc chính xác từng lượng từ logic trong đề bài STEM quốc tế không bị dịch sai ràng buộc.',
      ],
      realWorld: [
        'Đọc đặc tả yêu cầu kỹ thuật (requirements specification) có nhiều điều kiện ràng buộc trong lập trình và thiết kế hệ thống.',
        'Lập lịch sự kiện, xếp chỗ ngồi, chia đội nhóm tuân thủ đồng thời nhiều quy tắc xung đột trong môi trường làm việc quốc tế.',
        'Tính số cấu hình hợp lệ cho mã bảo mật, mật khẩu (phải chứa ít nhất 1 chữ hoa, 1 chữ số, không lặp liền kề).',
      ],
    },
    takeaways: [
      'Từ điển ràng buộc tổ hợp bắt buộc thuộc: “at least one” (≥ 1 → dùng phần bù: Total − None); “at most k” (≤ k); “distinct” (khác nhau đôi một); “identical” (giống hệt nhau); “adjacent / next to each other” (đứng kề nhau → buộc thành 1 khối); “no two ... are adjacent” (không đứng kề → xếp nhóm còn lại trước rồi chèn vào khe trống).',
      'Phân biệt thứ tự bằng từ khóa: “arrange / line up / code / president & secretary” → CÓ thứ tự (Permutation Aₙᵏ); “select / choose / committee / subset” → KHÔNG thứ tự (Combination Cₙᵏ).',
      'Chiến lược phần bù (Complementary Counting): bất cứ khi nào thấy “at least one” hoặc “not all the same”, kiểm tra ngay phần bù xem có ít trường hợp hơn nhiều không!',
      'Bẫy hay sai: dịch nhầm “at most 2” thành “ít nhất 2” (sai! at most = tối đa ≤ 2, at least = tối thiểu ≥ 2), và quên điều kiện “with replacement” (có lặp lại) vs “without replacement” (không lặp lại).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đọc yêu cầu tạo mật khẩu tiếng Anh trên một website: “Must contain at least 8 characters, at least one uppercase letter and one digit” — xác định từng cụm từ khóa ràng buộc.'},
      {place: 'home', q: 'Xếp 4 cuốn sách Toán và 2 cuốn sách Anh lên kệ sao cho “the two English books are adjacent” (đứng cạnh nhau): dùng mẹo gộp thành 1 khối để tính nhẩm số cách.'},
      {place: 'home', q: 'Chọn 3 món từ 5 món mặn và 3 món chay sao cho “at least one vegetarian dish is chosen”: dùng công thức phần bù Total − All meat dishes để giải gọn.'},
      {place: 'home', q: 'Phân biệt nhanh hai câu tiếng Anh khi lấy bi từ hộp: “drawn with replacement” (lấy xong bỏ lại → số cách giữ nguyên) và “drawn without replacement” (không bỏ lại → số cách giảm dần).'},
      {place: 'road', q: 'Một bảng mã mở khóa cổng gồm 4 chữ số “distinct” (khác nhau) và không bắt đầu bằng 0. Đọc kỹ từ “distinct” để dùng quy tắc nhân 9×9×8×7 thay vì 9×10³.'},
      {place: 'road', q: 'Lập lộ trình ghé thăm 4 địa điểm du lịch nhưng “cannot visit A immediately after B”: dùng phần bù lấy 4! trừ số cách A đứng ngay sau B.'},
      {place: 'road', q: 'Quan sát thực đơn combo tiếng Anh “Choose any 2 sides from 6 distinct options”: từ khóa “choose” báo hiệu ngay phép tính tổ hợp C₆² = 15.'},
      {place: 'school', q: 'Chọn đội tuyển 4 học sinh từ 6 nam và 5 nữ sao cho “at most 1 girl is selected”: tách ngay đúng 2 trường hợp (0 nữ hoặc 1 nữ).'},
      {place: 'school', q: 'Xếp 5 bạn nam và 3 bạn nữ thành hàng ngang sao cho “no two girls stand next to each other”: xếp 5 bạn nam trước tạo ra 6 khe trống, rồi chọn 3 khe xếp 3 nữ!'},
      {place: 'school', q: 'Mỗi khi gặp đề Toán tiếng Anh dài 3–4 dòng, tập thói quen gạch chân riêng các từ ràng buộc (distinct, at least, at most, adjacent, order matters) rồi mới bấm máy tính.'},
    ],
  },

  'EN11T01': {
    pilotLayout: true,
    coreIdea: 'True / False / Not Given (và Yes / No / Not Given) là dạng bài “khắc tinh” nổi tiếng nhất của IELTS Reading vì rất dễ đánh đồng điều bài đọc không nói tới (NOT GIVEN) với điều sai (FALSE). Nắm vững kỹ thuật đối chiếu từ khóa chủ chốt và kiểm tra tính trái ngược trực tiếp giúp em tăng vọt độ chính xác trong bài đọc học thuật chuẩn B2–C1.',
    imageWhy: 'Minh họa chủ đề IELTS Reading — True / False / Not Given dùng 3 đèn tín hiệu đối chiếu: Xanh TRUE (paraphrase khớp 100% ý), Đỏ FALSE (mâu thuẫn trực tiếp với câu trong bài), và Xám NOT GIVEN (không đủ bằng chứng để khẳng định đúng hay sai).',
    applications: {
      math: [
        'Dạng câu hỏi gần như xuất hiện 100% trong mọi đề thi IELTS Reading Academic (thường chiếm 10–14/40 câu).',
        'Rèn tư duy đọc bằng chứng chặt chẽ cho câu hỏi Đọc hiểu Đúng/Sai trong các kỳ thi chuẩn hóa quốc tế và ĐGNL.',
        'Giúp loại bỏ thói quen “tự suy diễn bằng kiến thức nền bên ngoài” khi phân tích văn bản khoa học và pháp lý.',
      ],
      realWorld: [
        'Đọc hợp đồng, điều khoản dịch vụ, quy chế tuyển sinh đại học mà không tự suy diễn những quyền lợi không hề được ghi trong văn bản.',
        'Kiểm chứng tin tức (fact-checking): phân biệt rõ thông tin bị bác bỏ (False) với thông tin chưa có dữ liệu xác nhận (Not Given).',
        'Đọc tài liệu hướng dẫn kỹ thuật, báo cáo y tế chính xác từng từ chỉ mức độ (always, some, only, more than).',
      ],
    },
    takeaways: [
      'Quy tắc vàng phân biệt FALSE vs NOT GIVEN: thử viết câu PHỦ ĐỊNH của phát biểu đề bài — nếu câu phủ định đó khớp rõ ràng với thông tin trong bài đọc thì đáp án là FALSE; nếu bài đọc không khẳng định cả câu gốc lẫn câu phủ định thì chắc chắn là NOT GIVEN!',
      'Đọc câu hỏi theo thứ tự: các câu True/False/Not Given hầu như luôn xuất hiện THEO ĐÚNG THỨ TỰ từ trên xuống dưới trong bài đọc — định vị câu 1 và câu 3 sẽ khoanh vùng chính xác chỗ tìm câu 2.',
      'Chú ý “từ khóa bẫy” quyết định đúng sai: từ tuyệt đối (all, only, always, never, solely), so sánh (more than, the first, the most), và quan hệ nguyên nhân – kết quả (because, led to).',
      'Bẫy hay sai: đem kiến thức đời sống có sẵn ra để phán TRUE/FALSE (ví dụ biết chắc Trái Đất quay quanh Mặt Trời nhưng bài đọc không nhắc tới thì vẫn là NOT GIVEN!), hoặc thấy nhiều từ trùng khớp bề mặt là vội chọn TRUE dù ý bị đảo ngược.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đọc hướng dẫn trên hộp sữa “Keep refrigerated after opening”: với phát biểu “This milk must be thrown away after 2 days”, đây là FALSE hay NOT GIVEN?'},
      {place: 'home', q: 'Mẹ nhắn tin “Con ăn tối xong nhớ rửa bát nhé”: câu “Mẹ yêu cầu con nấu bữa tối” là FALSE hay NOT GIVEN? (Phân tích kỹ sự khác biệt giữa mâu thuẫn trực tiếp và không nhắc đến!)'},
      {place: 'home', q: 'Đọc một đoạn review phim tiếng Anh khen diễn xuất rất hay nhưng không hề nhắc tới âm nhạc: phát biểu “The soundtrack was disappointing” sẽ là đáp án nào?'},
      {place: 'home', q: 'Thực hành biến đổi câu: lấy 1 câu báo tiếng Anh rồi tự viết 3 phát biểu đi kèm — 1 câu TRUE (paraphrase), 1 câu FALSE (đổi từ chỉ mức độ) và 1 câu NOT GIVEN (thêm phép so sánh bài không nói).'},
      {place: 'road', q: 'Biển báo công viên ghi “Bicycles are not allowed after 6 PM”: với câu “Bicycles are strictly forbidden at all times”, đây là FALSE hay NOT GIVEN?'},
      {place: 'road', q: 'Biển cửa hàng ghi “Open Monday to Saturday”: câu “The shop has more customers on Saturday than on Monday” là FALSE hay NOT GIVEN?'},
      {place: 'road', q: 'Khi thấy bảng thông báo “Free Wi-Fi for customers”, câu “Non-customers can buy Wi-Fi access for 20,000 VND” là FALSE hay NOT GIVEN?'},
      {place: 'school', q: 'Trong bài đọc IELTS, khoanh tròn ngay các từ so sánh (more, less, first, biggest) và từ tuyệt đối (only, all, never) trong câu hỏi vì 80% bẫy FALSE/NOT GIVEN nằm chính ở những từ đó!'},
      {place: 'school', q: 'Phân biệt nhanh True/False/Not Given (kiểm tra DỮ KIỆN khách quan — facts) với Yes/No/Not Given (kiểm tra QUAN ĐIỂM của tác giả — writer’s views/claims).'},
      {place: 'school', q: 'Khi phân vân giữa FALSE và NOT GIVEN, tự hỏi: “Mình có thể chỉ tay vào đúng 1 câu trong đoạn văn chứng minh câu hỏi này SAI không?” — không chỉ được thì chọn NOT GIVEN!'},
    ],
  },

  'EN11T02': {
    pilotLayout: true,
    coreIdea: 'Phân biệt điều kiện cần và điều kiện đủ bằng tiếng Anh (“if” vs “only if”, “unless”, “all”, “most”, “some”) là kỹ năng logic ngôn ngữ sắc bén bậc nhất ở trình độ B2–C1. Chỉ cần đọc sai chiều mũi tên của “A only if B” (A ⇒ B, không phải B ⇒ A!) hay suy diễn nhầm từ “most” sang “all” là mất điểm ngay trong SAT, IELTS Reading và bài thi tư duy logic quốc tế.',
    imageWhy: 'Minh họa chủ đề Necessary vs Sufficient Conditions vẽ mũi tên kéo theo (P ⇒ Q) đặt cạnh biểu đồ Ven cho “All / Most / Some / None”, giúp em chuyển ngay câu tiếng Anh khó nhằn thành quan hệ tập hợp không bao giờ nhầm chiều.',
    applications: {
      math: [
        'Trực tiếp nối kết Toán Logic mệnh đề (G10T01) với tiếng Anh học thuật trong đề SAT, GMAT, LSAT và ĐGNL.',
        'Xử lý chuẩn xác các câu suy luận (Inference) và True/False/Not Given trong IELTS Reading vốn dày đặc lượng từ “most, some, only if, unless”.',
        'Nền tảng viết định nghĩa, điều kiện định lý và lập luận toán học – khoa học bằng tiếng Anh ở đại học.',
      ],
      realWorld: [
        'Đọc chính xác điều kiện xét học bổng, điều kiện miễn thi hoặc điều khoản bảo hiểm (“You are eligible ONLY IF you submit before June 1”).',
        'Hiểu đúng quy định luật pháp, quy chế công ty và điều kiện kỹ thuật trong hợp đồng quốc tế.',
        'Lập trình điều kiện logic (if / else / only if) và viết câu điều kiện truy vấn dữ liệu không sai lệch ngữ nghĩa.',
      ],
    },
    takeaways: [
      'Chiều mũi tên chuẩn: “If P, then Q” nghĩa là P ⇒ Q (P là điều kiện ĐỦ cho Q); nhưng “P ONLY IF Q” lại có nghĩa là P ⇒ Q (Q là điều kiện CẦN cho P — KHÔNG có Q thì chắc chắn KHÔNG có P!).',
      '“P if and only if Q” (viết tắt iff) nghĩa là P ⇔ Q (tương đương hai chiều); “P unless Q” nghĩa là “if NOT Q, then P” (¬Q ⇒ P).',
      'Thang lượng từ logic chuẩn xác: “All” (100%), “Most” (> 50% — KHÔNG suy ra 100%, và vẫn có thể là 100% trừ khi bài nói “only most”), “Some” (ít nhất 1 phần tử — KHÔNG đồng nghĩa “some are not”!).',
      'Bẫy hay sai: thấy “A only if B” liền suy ra “nếu có B thì chắc chắn có A” (SAI chiều mũi tên! Ví dụ “Bạn đỗ đại học CHỈ KHI nộp hồ sơ” không có nghĩa cứ nộp hồ sơ là chắc chắn đỗ!).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Bố mẹ nói: “You can play games ONLY IF you finish your homework.” Nếu em đã làm xong bài tập nhưng trời đã quá 23h, câu nói này có cam kết em CHẮC CHẮN được chơi game không?'},
      {place: 'home', q: 'Chuyển câu “The alarm won’t stop unless you press the red button” sang dạng “If... not...” để thấy điều kiện cần để tắt chuông là gì.'},
      {place: 'home', q: 'Nếu nói “Some apps on my phone are educational”, liệu điều đó có tự động chứng minh “Some apps on my phone are NOT educational” theo đúng logic hình thức không?'},
      {place: 'home', q: 'Đọc điều kiện nhận mã giảm giá: “Valid only if order exceeds 200k” — vượt 200k là điều kiện cần hay điều kiện đủ nếu mã còn hết hạn hoặc hết lượt?'},
      {place: 'road', q: 'Biển báo: “You may enter this lane ONLY IF you have a permit.” Vẽ mũi tên logic (Enter ⇒ Permit) để biết có giấy phép rồi nhưng đường đang sửa thì vẫn có thể không được vào.'},
      {place: 'road', q: 'Nếu “Most commuters on this bus are students”, ta có thể chắc chắn bạn đầu tiên bước xuống xe là học sinh không, và liệu có chắc chắn hơn 50% hành khách là học sinh không?'},
      {place: 'road', q: 'Đọc quy định sân bay: “Passengers cannot board unless they show a valid ID.” — giấy tờ tùy thân là điều kiện cần (necessary) hay điều kiện đủ (sufficient) để lên máy bay?'},
      {place: 'school', q: 'Trong Toán học: “A triangle is equilateral IF AND ONLY IF all three angles are 60°” — cụm “if and only if” ứng với dấu mũi tên mấy chiều?'},
      {place: 'school', q: 'So sánh 2 câu: (1) “If a number is divisible by 4, it is even” (đúng) và (2) “A number is divisible by 4 ONLY IF it is even” (cũng đúng — cùng 1 chiều mũi tên!).'},
      {place: 'school', q: 'Khi làm IELTS Reading thấy bài viết “Most participants reported improvement”, tự kiểm tra ngay vì sao phát biểu “All participants improved” là FALSE/NOT GIVEN chứ không bao giờ là TRUE.'},
    ],
  },

  'EN11T03': {
    pilotLayout: true,
    coreIdea: 'Mệnh đề phân từ (Participle Clauses: V-ing, V3/ed, Having + V3) giúp nối gọn hai hành động cùng chủ ngữ mà không cần lặp lại liên từ dài dòng, còn Câu chẻ (Cleft Sentences: It is/was... that/who...) giúp nhấn mạnh sắc bén đúng đối tượng muốn làm nổi bật. Đây là hai cấu trúc ăn điểm cao trong đề TN THPT 2025, thi HSG và IELTS Writing Band 7.0+.',
    imageWhy: 'Minh họa chủ đề Participle Clauses & Cleft Sentences đặt sơ đồ kiểm tra “khớp chủ ngữ” (tránh lỗi dangling participle) bên cạnh khung nhấn mạnh “It was [Trọng tâm] that...” để em vừa viết sang vừa không mắc lỗi ngữ pháp kinh điển.',
    applications: {
      math: [
        'Xuất hiện thường xuyên trong đề TN THPT 2025 (câu kết hợp câu, câu Cloze cấu trúc ngữ pháp) và kỳ thi HSG Tiếng Anh lớp 11–12.',
        'Là “vũ khí nâng band” trực tiếp cho tiêu chí Grammatical Range & Accuracy trong IELTS Writing Task 2 và Speaking Part 3.',
        'Giúp đọc hiểu mượt mà các bài báo học thuật, văn bản nghị luận và sách giáo khoa đại học bằng tiếng Anh.',
      ],
      realWorld: [
        'Viết bài luận săn học bổng (Personal Statement), thư xin việc và bài thuyết trình có nhịp điệu súc tích, giàu sức nặng nhấn mạnh.',
        'Tóm tắt chuỗi sự kiện nguyên nhân – kết quả gọn gàng trong email báo cáo (“Having reviewed the figures, the team decided to...”).',
        'Nhấn mạnh chính xác nguyên nhân hoặc thủ phạm/người đóng góp trong tranh luận hay phản hồi công việc (“It was her persistence that solved the issue”).',
      ],
    },
    takeaways: [
      '3 dạng Mệnh đề phân từ cốt lõi: (1) V-ing (chủ động, xảy ra song song/nguyên nhân): “Walking along the street, I saw...”; (2) V3/ed (bị động): “Exhausted by the trip, he fell asleep”; (3) Having + V3 (chủ động xảy ra XONG TRƯỚC hành động chính): “Having finished the test, she checked her answers”.',
      'QUY TẮC SỐNG CÒN của Participle Clause: Chủ ngữ ẩn của mệnh đề phân từ BẮT BUỘC phải trùng với Chủ ngữ đứng ngay sau dấu phẩy! Nếu viết “Walking to school, the rain started” → SAI (dangling participle — trời mưa không thể đi bộ tới trường!).',
      'Câu chẻ chuẩn (Cleft Sentence): “It is/was + [Thành phần cần nhấn mạnh: S / O / Trạng ngữ] + that/who + phần còn lại”. Ví dụ: “It was in 2025 that the new exam format took effect.”',
      'Bẫy hay sai: dùng “Having been + V3” (bị động hoàn thành) nhầm sang “Having + V3” (chủ động hoàn thành), hoặc quên hòa hợp thì is/was ở đầu câu chẻ với thì của động từ phía sau.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Vừa ăn tối xong em ngồi vào bàn học: hãy ghép hai hành động thành 1 câu học thuật dùng “Having finished dinner, I...”!'},
      {place: 'home', q: 'Mệt nhoài sau cả ngày đi học nên em ngủ thiếp đi trên ghế: viết ngay 1 câu phân từ bị động mở đầu bằng “Exhausted by a long day at school, I...”'},
      {place: 'home', q: 'Muốn nhấn mạnh CHÍNH BỐ (chứ không phải ai khác) đã sửa chiếc xe đạp cho em hôm qua: nói 1 câu chẻ bắt đầu bằng “It was my dad who...”'},
      {place: 'home', q: 'Tìm lỗi sai hài hước (dangling participle) trong câu: “Opening the fridge, a cold bottle of water fell out.” (Chai nước có tự mở tủ lạnh được không?!).'},
      {place: 'road', q: 'Đang đi bộ qua công viên em tình cờ gặp một người bạn cũ: ghép câu bằng phân từ hiện tại “Walking through the park, I ran into...”'},
      {place: 'road', q: 'Trời mưa tầm tã làm kẹt xe ngay đúng ngã tư gần trường: dùng câu chẻ nhấn mạnh nguyên nhân “It was the heavy rain that caused the traffic jam.”'},
      {place: 'road', q: 'Nhìn một tòa nhà cổ được xây từ thế kỷ 19 trên đường đi học: mô tả bằng mệnh đề phân từ bị động “Built in the 19th century, this building still stands strong.”'},
      {place: 'school', q: 'Trước khi nộp bài kiểm tra, kiểm tra lại bài xong rồi mới đứng dậy: thực hành đặt câu với “Having double-checked all the answers, ...”'},
      {place: 'school', q: 'Khi làm bài điền cụm từ đầu câu đứng trước dấu phẩy trong đề TN THPT, LUÔN liếc ngay vào Chủ ngữ sau dấu phẩy để kiểm tra xem nó tự thực hiện hành động (V-ing/Having V3) hay bị tác động (V3/ed/Having been V3)!'},
      {place: 'school', q: 'Trong bài viết IELTS Writing Task 2, chọn 1 câu bình thường như “Education reduces poverty” và thử nâng cấp thành câu chẻ “It is quality education that plays the decisive role in reducing poverty.”'},
    ],
  },

  'EN11T04': {
    pilotLayout: true,
    coreIdea: 'Từ vựng học thuật và cụm từ cố định (Academic Vocabulary & Collocations trình độ B2) là yếu tố phân biệt rõ rệt nhất giữa mức giao tiếp cơ bản với mức điểm 8.5–9+ TN THPT và IELTS 6.5–7.5+. Học từ theo cụm đi kèm tự nhiên (như “pose a threat”, “address an issue”, “conduct research”) thay vì học từng từ rời rạc giúp em vừa làm nhanh câu Collocation trong đề thi vừa viết câu chuẩn bản ngữ.',
    imageWhy: 'Minh họa chủ đề Academic Vocabulary & Collocations kết nối động từ – danh từ – tính từ như các mảnh ghép khóa khớp nhau (play + a vital role, exert + pressure, mitigate + impact), cho thấy vì sao không thể dịch từng chữ từ tiếng Việt sang tiếng Anh.',
    applications: {
      math: [
        'Chiếm phần điểm phân hóa cao (8+ đến 9.5+) trong đề TN THPT 2025 dạng Đọc điền đoạn văn (Cloze) và từ vựng theo ngữ cảnh.',
        'Quyết định trực tiếp tiêu chí Lexical Resource trong IELTS Writing & Speaking và đọc hiểu bài luận học thuật B2–C1.',
        'Trang bị vốn từ nền (Academic Word List — AWL) để đọc giáo trình chuyên ngành đại học bằng tiếng Anh.',
      ],
      realWorld: [
        'Đọc báo chí quốc tế (The Economist, BBC, Nature News) và báo cáo phân tích kinh tế – xã hội – công nghệ.',
        'Trình bày ý tưởng chuyên nghiệp trong thuyết trình, viết báo cáo dự án, email đối tác và phỏng vấn học bổng.',
        'Tránh lỗi “Vinglish” dịch từng từ máy móc (như viết “do a mistake” thay vì “make a mistake”, hay “solve an issue” lặp mãi thay vì “address/tackle an issue”).',
      ],
    },
    takeaways: [
      'Nhóm Collocations học thuật siêu hay thi: play a vital/crucial role in (đóng vai trò thiết yếu), pose a serious threat to (gây ra mối đe dọa), address/tackle an issue (giải quyết vấn đề), raise public awareness of (nâng cao nhận thức cộng đồng), bridge the gap between (thu hẹp khoảng cách).',
      'Phân biệt cặp động từ gần nghĩa nhưng khác Collocation: make (progress, a decision, an effort, a contribution) vs do (research, harm, damage) vs take (measures, action, responsibility, into account) vs pay (attention, a heavy price).',
      'Tránh lỗi dùng từ yếu (weak verbs): nâng cấp “get a problem” → “encounter/face a challenge”; “make climate change less bad” → “mitigate the impact of climate change”; “a big number of” → “a substantial proportion of”.',
      'Bẫy hay sai: chọn từ đúng nghĩa tiếng Việt nhưng SAI kết hợp từ cố định (ví dụ thấy “làm nghiên cứu” liền chọn “make research” thay vì “conduct/carry out/do research”, hay “heavy rain” nhưng lại là “strong wind” chứ không phải “heavy wind”!).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở một bài báo tiếng Anh ngắn về môi trường hoặc công nghệ trên điện thoại: gạch chân 3 cụm Động từ + Danh từ đi liền nhau (ví dụ “reduce emissions”, “spark debate”) thay vì chép từ đơn lẻ.'},
      {place: 'home', q: 'Thử nâng cấp câu nói quen thuộc “Using phones too much is bad for sleep” sang chuẩn B2 bằng cụm “exert a detrimental effect on sleep quality”.'},
      {place: 'home', q: 'Khi tự làm thẻ flashcard ôn từ vựng ở nhà, hãy ghi cả cụm collocation + 1 câu ví dụ cá nhân thay vì chỉ ghi 1 từ lẻ và nghĩa tiếng Việt.'},
      {place: 'home', q: 'Kiểm tra nhanh 4 cụm với động từ “take” trong đời sống hàng ngày: take notes, take responsibility, take measures, take something for granted (coi điều gì là hiển nhiên).'},
      {place: 'road', q: 'Nhìn tình trạng kẹt xe hoặc khói bụi trên đường đi học. Thử đặt 1 câu tiếng Anh B2 dùng cụm “pose a serious threat to public health” hoặc “tackle traffic congestion”.'},
      {place: 'road', q: 'Gặp trời mưa to gió lớn khi đi đường: nhớ ngay cặp collocation kinh điển không được trộn lẫn — “heavy rain” và “strong wind”!'},
      {place: 'road', q: 'Đọc một biển tuyên truyền bảo vệ môi trường hay an toàn giao thông: chuyển thông điệp đó sang tiếng Anh bằng cụm “raise public awareness of...”.'},
      {place: 'school', q: 'Khi làm câu trắc nghiệm từ vựng trong đề TN THPT mà 4 đáp án có nghĩa tiếng Việt na ná nhau, nhìn ngay danh từ hoặc giới từ đứng cạnh chỗ trống để bắt đúng Collocation!'},
      {place: 'school', q: 'Trong bài nói/viết về giáo dục, thay vì lặp từ “very important” 3 lần, hãy xoay vòng 3 cụm B2: “play a pivotal role”, “be of paramount importance”, “be indispensable for”.'},
      {place: 'school', q: 'Tạo một danh sách “Cặp hay nhầm” trong sổ tay: conduct research (không dùng make), commit a crime, meet a deadline, bridge the gap, gain insight into.'},
    ],
  },

  'EN11T05': {
    pilotLayout: true,
    coreIdea: 'Nghe bài giảng học thuật (IELTS Listening Section 4) là thử thách tốc độ cao nhất trong bài nghe vì chỉ có một diễn giả nói liền mạch không ngắt quãng, sử dụng hàng loạt cách diễn đạt tương đương (Paraphrasing) thay vì lặp lại từ gốc trên đề. Thành thạo kỹ năng nhận diện từ chuyển ý (signposting) và dự đoán từ đồng nghĩa giúp em bắt trọn ý chính bài giảng B2–C1.',
    imageWhy: 'Minh họa chủ đề Listening — Academic Lectures & Paraphrasing nối dàn ý bài giảng (Topic → Sub-points → Examples → Summary) với các mũi tên chuyển đổi từ khóa trên giấy sang cụm từ tương đương mà giảng viên thực sự nói.',
    applications: {
      math: [
        'Trực tiếp chinh phục Section 4 (10 câu cuối khó nhất, quyết định ngưỡng Band 7.0–8.5) trong kỳ thi IELTS Listening.',
        'Chuẩn bị trực tiếp cho kỹ năng nghe bài giảng chuyên ngành bằng tiếng Anh (EMI — English Medium Instruction) tại đại học và du học.',
        'Mở rộng vốn từ đồng nghĩa (synonyms) phục vụ song song cả IELTS Reading lẫn Writing.',
      ],
      realWorld: [
        'Nghe hiểu trôi chảy các bài nói TED Talks, khóa học trực tuyến Coursera/edX và hội thảo khoa học quốc tế.',
        'Bắt đúng cấu trúc lập luận của diễn giả nhờ các tín hiệu dẫn đường (“Moving on to...”, “A striking feature is...”, “In contrast...”).',
        'Tóm tắt nội dung họp hoặc bài thuyết trình dài thành ghi chú ngắn gọn, chính xác.',
      ],
    },
    takeaways: [
      'Cấu trúc tín hiệu dẫn đường (Signposting) giúp em KHÔNG BAO GIỜ bị lạc dòng trong Section 4: Mở đầu ý mới (“Turning now to...”, “Another key factor is...”); Nêu ví dụ (“A case in point is...”); Tương phản (“However / Whereas / Surprisingly...”); Kết luận (“Ultimately / To sum up...”).',
      'Quy luật vàng Paraphrasing: từ trên đề hiếm khi được đọc y nguyên trong băng — ví dụ đề viết “affordable” → băng nói “cheap / low-cost”; đề viết “decline in numbers” → băng nói “population dropped sharply”; đề viết “drawback” → băng nói “main disadvantage”.',
      'Với bài giảng dài (Section 4), KHÔNG dừng lại để suy nghĩ nếu lỡ mất 1 câu — bám ngay tiêu đề phụ (subheading) hoặc từ khóa in đậm kế tiếp để bắt nhịp lại tức thì!',
      'Bẫy hay sai: chờ đợi nghe đúng 1 từ cứng trên giấy (như chờ chữ “advantages”) trong khi diễn giả nói “positive outcomes / benefits” rồi lướt qua mất đáp án cần điền.',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Chọn 1 video TED-Ed dài 4 phút về chủ đề Khoa học hoặc Lịch sử em thích: nghe 1 lần không phụ đề và ghi lại ít nhất 3 từ chuyển ý (signposts) mà người thuyết minh dùng.'},
      {place: 'home', q: 'Tập trò chơi Paraphrase nhanh trong 30 giây: đọc một cụm như “environmental damage”, “rapid population growth”, “lack of funding” rồi nghĩ ra ngay 2 cách diễn đạt tương đương.'},
      {place: 'home', q: 'Khi xem video bài giảng tiếng Anh có phụ đề tiếng Anh, chú ý tốc độ nhấn giọng: diễn giả thường nhấn mạnh (stress) và nói chậm hơn chút xíu ngay tại từ khóa quan trọng (thường là đáp án!).'},
      {place: 'home', q: 'Tóm tắt lại 3 ý chính của một podcast hoặc video học thuật em vừa nghe bằng đúng 3 gạch đầu dòng tiếng Anh.'},
      {place: 'road', q: 'Nghe một đoạn audio tin tức khoa học (BBC Learning English / 6 Minute English) trên xe buýt: luyện kỹ năng nắm ý chính mà không hoảng hốt khi gặp 1–2 từ chuyên ngành lạ.'},
      {place: 'road', q: 'Tưởng tượng em đang thuyết minh ngắn về một di tích hoặc tòa nhà đi ngang qua: thử dùng 2 câu nối bài giảng chuẩn “First of all...” và “What is particularly interesting is...”.'},
      {place: 'road', q: 'Lắng nghe cách phát thanh viên đổi cách gọi cùng một sự vật để tránh lặp từ (ví dụ: “electric vehicles” → “zero-emission cars” → “these eco-friendly models”) — đó chính là Paraphrasing ngoài đời thực!'},
      {place: 'school', q: 'Trong 45 giây chuẩn bị trước IELTS Listening Section 4, thay vì chỉ đọc lướt câu hỏi, hãy nhẩm ngay 1 từ đồng nghĩa cho các động từ/tính từ đứng ngay cạnh mỗi chỗ trống.'},
      {place: 'school', q: 'Nếu lỡ trượt câu 34 trong Section 4, áp dụng kỷ luật “bỏ 1 giữ 6”: mắt lập tức nhảy xuống từ khóa định vị của câu 35 để không bị hiệu ứng domino mất trắng cả đoạn cuối.'},
      {place: 'school', q: 'Sau khi làm xong 1 bài Section 4, mở transcript (lời thoại) đối chiếu và lập bảng 2 cột: “Từ trên đề hỏi” ↔ “Cách băng đã Paraphrase” — làm 5 bài như vậy tai em sẽ nhạy lên rõ rệt!'},
    ],
  },

  'EN11T06': {
    pilotLayout: true,
    coreIdea: 'Giải bài toán xác suất và phân tích trường hợp bằng tiếng Anh (Probability & Case Analysis in English) kết hợp bộ thuật ngữ xác suất chuẩn quốc tế (“mutually exclusive”, “independent”, “at least one”, “without replacement”, “complement”) với kỹ thuật chia trường hợp và sơ đồ cây. Đây là chủ đề cốt lõi trong SAT Math, AP Statistics, A-Level và các bài toán STEM song ngữ lớp 11.',
    imageWhy: 'Minh họa chủ đề Probability & Case Analysis in English gắn nhãn song ngữ Anh–Việt lên sơ đồ cây xác suất và hai vòng tròn Ven, giúp em đối chiếu tức thì công thức P(A ∪ B), P(A ∩ B) và P(Aᶜ) = 1 − P(A) với câu chữ đề tiếng Anh.',
    applications: {
      math: [
        'Trực tiếp ôn luyện mảng Probability & Data Analysis trong SAT Math, AMC, AP Statistics và thi Toán bằng tiếng Anh.',
        'Củng cố song song kiến thức Quy tắc cộng – nhân xác suất và Biến cố độc lập của Toán lớp 11 (G11T13).',
        'Tạo nền tảng thuật ngữ chuẩn quốc tế cho môn Xác suất Thống kê đại học (Probability & Statistics).',
      ],
      realWorld: [
        'Đọc hiểu báo cáo phân tích rủi ro, tỷ lệ thành công thử nghiệm A/B Testing và chỉ số độ tin cậy sản phẩm bằng tiếng Anh.',
        'Đọc luật chơi, tỷ lệ xác suất (odds/drop rates) trong các trò chơi chiến thuật, tài liệu tài chính và thể thao quốc tế.',
        'Trình bày lời giải và biện luận phân tích tình huống bằng tiếng Anh rõ ràng, súc tích.',
      ],
    },
    takeaways: [
      'Bộ thuật ngữ xác suất tiếng Anh bắt buộc thuộc: Sample space (không gian mẫu Ω), Event (biến cố), Outcome (kết quả), Equally likely (đồng khả năng), Complement (biến cố đối: P(not A) = 1 − P(A)).',
      'Phân biệt 2 cụm hay nhầm nhất: “Mutually exclusive / Disjoint” (xung khắc: không thể xảy ra cùng lúc, P(A and B) = 0, cộng trực tiếp P(A or B) = P(A) + P(B)) vs “Independent” (độc lập: nhân trực tiếp P(A and B) = P(A)·P(B)).',
      'Từ khóa chọn phép toán: “and / both” thường gắn với giao (∩), “or / either ... or ... / at least one” gắn với hợp (∪) hoặc phần bù 1 − P(none); “given that / if it is known that” báo hiệu không gian mẫu đã thu hẹp!',
      'Bẫy hay sai: không đọc kỹ cụm “without replacement” (không hoàn lại) dẫn đến quên giảm mẫu số từ n xuống n − 1 ở lần rút thứ hai, hoặc quên nhân hệ số thứ tự (ví dụ “one red and one blue” gồm 2 nhánh RB + BR!).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đọc mô tả tỷ lệ mở hộp quà trong một game tiếng Anh: “Each box has an independent 10% chance of containing a rare item.”. Tính xác suất mở 3 hộp có “at least one rare item” bằng phần bù!'},
      {place: 'home', q: 'Tung một đồng xu cân đối (“a fair coin”) 3 lần: viết không gian mẫu bằng ký hiệu H (Heads — Ngửa) và T (Tails — Sấp), rồi tính P(at least two Heads).'},
      {place: 'home', q: 'Lấy ngẫu nhiên 2 viên kẹo “without replacement” từ túi có 4 vị cam và 6 vị dâu. Vì sao P(both orange) = (4/10)×(3/9) chứ không phải (4/10)²?'},
      {place: 'home', q: 'Dịch nhanh 2 cụm sang tiếng Anh chuẩn: “hai biến cố xung khắc” (mutually exclusive events) và “hai biến cố độc lập” (independent events).'},
      {place: 'road', q: 'App dự báo thời tiết tiếng Anh ghi “40% chance of rain on Saturday and 40% on Sunday (independent)”: liệu xác suất mưa “at least one day this weekend” có phải 40% + 40% = 80% không? (Sai! Phải là 1 − 0,6×0,6 = 64%!).'},
      {place: 'road', q: 'Một bài toán giao thông tiếng Anh cho hai đèn tín hiệu độc lập: tập đọc nhanh từ khóa “both green” (nhân) và “at least one red” (1 − P(both green)).'},
      {place: 'road', q: 'Khi thấy bảng thống kê số chuyến bay “on-time vs delayed” bằng tiếng Anh, tính tỷ lệ “a randomly selected flight is delayed” chính là xác suất thực nghiệm.'},
      {place: 'school', q: 'Trong đề SAT Math có bảng 2 chiều (Two-way table) phân loại học sinh theo giới tính và môn tự chọn: chú ý kỹ mẫu số là “all students” hay bị thu hẹp bởi cụm “of the students who chose Physics”!'},
      {place: 'school', q: 'Giải nhanh bài toán: “A fair 6-sided die is rolled twice. What is the probability that the sum is 8?” — liệt kê các cặp thuận lợi trên tổng 36 cặp đồng khả năng.'},
      {place: 'school', q: 'Tập thói quen vẽ nhanh một Tree Diagram (sơ đồ cây) có ghi nhãn xác suất bằng phân số mỗi khi đề tiếng Anh mô tả thí nghiệm 2 bước liên tiếp.'},
    ],
  },

  'EN12T01': {
    pilotLayout: true,
    coreIdea: 'Kỹ năng suy luận (Inference), nhận diện thái độ tác giả (Author Tone) và đoán nghĩa từ học thuật theo ngữ cảnh là phần “chốt điểm 9+” trong cả đề TN THPT 2025 (bài đọc 8 câu & 10 câu) lẫn IELTS Reading. Thay vì chỉ tìm câu chữ có sẵn, em cần đọc được hàm ý ẩn sau cách tác giả chọn tính từ, động từ tình thái và phép tương phản.',
    imageWhy: 'Minh họa chủ đề THPT & IELTS Reading Inference & Author Tone đặt “nhiệt kế sắc thái ngôn từ” (Positive / Objective / Cautious / Critical / Skeptical) cạnh kính lúp soi ngữ cảnh câu trước – câu sau, giúp em đọc vị đúng ý ngầm của tác giả.',
    applications: {
      math: [
        'Trực tiếp quyết định nhóm câu phân loại cao nhất trong đề TN THPT 2025: câu suy luận (“What can be inferred...?”, “Which best paraphrases...?”, “The author’s attitude is...”) và câu từ vựng đồng/trái nghĩa trong ngữ cảnh.',
        'Cốt lõi của IELTS Reading (Multiple Choice & Writer’s Claims) và SAT Reading Command of Evidence.',
        'Rèn năng lực đọc phản biện các bài báo khoa học, xã luận và tài liệu chuyên sâu ở bậc đại học.',
      ],
      realWorld: [
        'Đọc báo chí, bài bình luận chính trị – kinh tế – công nghệ và nhận ra tác giả đang khách quan, ủng hộ, nghi ngờ hay châm biếm.',
        'Đoán chính xác nghĩa từ mới trong sách/bài báo tiếng Anh nhờ manh mối ngữ cảnh (định nghĩa, ví dụ, từ nối tương phản) mà không cần tra từ điển liên tục.',
        'Hiểu đúng sắc thái lịch sự hoặc phê bình khéo léo trong email công việc của người bản ngữ.',
      ],
    },
    takeaways: [
      'Quy tắc vàng câu Suy luận (Inference): đáp án ĐÚNG phải là hệ quả logic BẮT BUỘC rút ra từ chi tiết trong bài (chỉ tiến thêm 1 bước nhỏ), KHÔNG phải điều phóng đại quá đà (too extreme) hay suy diễn ngoài bài!',
      'Bộ từ vựng chỉ Thái độ tác giả (Author Tone) cực hay thi: objective/neutral (khách quan, chỉ đưa số liệu 2 chiều), cautious/reserved (thận trọng: “may”, “further research is needed”), critical/skeptical (phê bình/hoài nghi: “flawed”, “fails to”, “questionable”), optimistic/supportive (lạc quan/ủng hộ), satirical/ironic (châm biếm).',
      'Kỹ thuật đoán nghĩa từ trong ngữ cảnh (Vocabulary in Context): đọc trọn câu chứa từ + câu trước và câu sau; chú ý manh mối dấu phẩy/ngoặc đơn giải thích, ví dụ (“such as”), và tín hiệu trái ngược (“whereas”, “unlike”, “despite”).',
      'Bẫy hay sai: với câu hỏi “Which of the following is closest in meaning to X?”, chọn nghĩa phổ biến nhất trong từ điển mà KHÔNG thay thử vào câu kiểm tra xem có hợp ngữ cảnh của đoạn văn hay không!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đọc một bài đánh giá (review) phim hoặc quán ăn bằng tiếng Anh: gạch chân 3 tính từ thể hiện thái độ người viết (ví dụ: “overrated”, “compelling”, “mediocre”) và gọi tên Tone của bài.'},
      {place: 'home', q: 'Khi gặp 1 từ tiếng Anh mới toanh trong bài báo đang đọc ở nhà, khoan tra từ điển trong 15 giây: đoán từ loại, sắc thái tích cực/tiêu cực và nghĩa dựa vào từ nối xung quanh trước rồi mới kiểm tra!'},
      {place: 'home', q: 'Phân biệt sắc thái của 3 câu khen: “It’s decent” (tạm ổn/hơi dè dặt), “It’s impressive” (ấn tượng tích cực), “It’s supposedly great” (nghi ngờ/mỉa mai).'},
      {place: 'home', q: 'Đọc tiêu đề một bài viết về AI trên mạng: tự phân loại giọng điệu của tác giả là “alarmist” (gây hoang mang), “optimistic” (lạc quan) hay “balanced/objective” (cân bằng).'},
      {place: 'road', q: 'Nghe một đoạn bình luận thể thao hoặc bản tin thời sự tiếng Anh ngắn: chú ý cách dùng từ “however”, “yet”, “admittedly” để nhận ra quan điểm thật sự mà bình luận viên nghiêng về.'},
      {place: 'road', q: 'Thấy một khẩu hiệu quảng cáo dùng câu “Unlike ordinary drinks, ours contains zero added sugar”: dùng chính cấu trúc tương phản “unlike” để suy luận hàm ý quảng cáo đang nói gì về các loại nước thông thường.'},
      {place: 'road', q: 'Trong giao tiếp lịch sự, nếu ai đó nói “That’s an interesting approach, though it might be a bit costly”, em suy luận (infer) được họ đang ủng hộ hết mình hay đang góp ý thận trọng?'},
      {place: 'school', q: 'Trong đề thi thử TN THPT 2025, khi làm câu “Which of the following best summarizes paragraph 3?”, luôn loại bỏ đáp án chỉ chứa 1 chi tiết phụ (too narrow) hoặc thêm thông tin không có trong đoạn 3 (too broad).'},
      {place: 'school', q: 'Lập bộ sưu tập 10 tính từ chỉ Tone hay gặp nhất trong đề thi (objective, cautious, skeptical, enthusiastic, concerned, appreciative, critical, indifferent) để không bao giờ hiểu sai chính đáp án A, B, C, D!'},
      {place: 'school', q: 'Với câu hỏi “What does the word ‘they/this/it’ in paragraph 2 refer to?”, đọc ngược lên câu liền trước, kiểm tra số ít/số nhiều và thử thay trực tiếp danh từ ứng viên vào xem câu có hợp nghĩa logic không.'},
    ],
  },

  'EN12T02': {
    pilotLayout: true,
    coreIdea: 'Điền từ đoạn văn học thuật và Từ nối diễn ngôn (Academic Cloze & Discourse Markers) chiếm tỷ trọng lớn nhất trong cấu trúc đề TN THPT 2025 mới (từ bài điền quảng cáo/tờ rơi đến đoạn văn học thuật). Nắm chắc logic mạch văn qua 5 nhóm từ nối (tương phản, nguyên nhân–kết quả, bổ sung, điều kiện, nhượng bộ) cùng quy tắc dấu câu giúp em xử lý gọn và chính xác tuyệt đối.',
    imageWhy: 'Minh họa chủ đề Academic Cloze & Discourse Markers vẽ bản đồ “biển chỉ đường mạch văn” phân biệt rành mạch 3 tầng ngữ pháp: Liên từ đẳng lập (but, so), Liên từ phụ thuộc (although, because + mệnh đề), Giới từ (despite, because of + danh từ) và Trạng từ nối (however, consequently + dấu chấm/chấm phẩy).',
    applications: {
      math: [
        'Trực tiếp giải quyết trọn vẹn phần Cloze Test (điền từ, cụm từ nối, mệnh đề) chiếm tới ~40–45% số câu trong đề TN THPT 2025.',
        'Nâng trực tiếp tiêu chí Coherence & Cohesion (Mạch lạc & Liên kết) trong IELTS Writing Task 1 và Task 2 lên Band 7.0+.',
        'Rèn phản xạ nhận diện quan hệ logic giữa hai câu liền kề trong mọi văn bản học thuật.',
      ],
      realWorld: [
        'Viết email đề xuất, báo cáo phân tích và bài luận học bổng mạch lạc, có sự chuyển ý tự nhiên giữa các luận điểm.',
        'Đọc lướt văn bản dài nhanh hơn hẳn vì chỉ cần nhìn từ nối (“nevertheless”, “consequently”, “in contrast”) là đoán trước được hướng đi của câu tiếp theo.',
        'Trình bày bài thuyết trình tiếng Anh lôi cuốn, giúp người nghe dễ theo dõi mạch lập luận.',
      ],
    },
    takeaways: [
      'Quy tắc NGỮ PHÁP + DẤU CÂU sống còn phân biệt 3 nhóm hay bẫy nhất: (1) Although / Even though / Because + MỆNH ĐỀ (S + V); (2) Despite / In spite of / Because of / Due to + CỤM DANH TỪ hoặc V-ing; (3) However / Nevertheless / Therefore / Consequently / Furthermore thường đứng đầu câu (sau dấu chấm/chấm phẩy) và CÓ DẤU PHẨY theo sau!',
      '5 nhóm nghĩa Discourse Markers cốt lõi: Bổ sung (furthermore, moreover, in addition); Tương phản/Nhượng bộ (nevertheless, nonetheless, whereas, in contrast); Hệ quả (consequently, hence, thus, as a result); Giải thích/Ví dụ (namely, for instance); Tóm kết (ultimately, in essence).',
      'Chiến lược làm Cloze Test 2 bước: Bước 1 nhìn NGỮ PHÁP quanh chỗ trống (dấu chấm/phẩy? sau chỗ trống là S+V hay N/V-ing?) để loại nhanh 2 đáp án sai cấu trúc; Bước 2 đọc nghĩa 2 câu liền kề để chốt đúng chiều logic (cùng chiều hay ngược chiều!).',
      'Bẫy hay sai: dùng “Although... but...” hoặc “Because... so...” trong cùng 1 câu (lỗi dịch từ tiếng Việt “Tuy... nhưng...”, tiếng Anh chỉ được dùng MỘT trong hai!), và dùng “Despite” trước cả một mệnh đề S + V (muốn đi với mệnh đề phải viết “Despite the fact that...”).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở một bài viết tiếng Anh bất kỳ em từng viết ở nhà: khoanh tròn tất cả các từ “and, but, so” đang lặp lại nhiều lần và thay thử bằng “moreover, nevertheless, consequently” đúng dấu câu!'},
      {place: 'home', q: 'Tập nói to 3 cách diễn đạt cùng một ý “Mặc dù trời mưa, em vẫn đi học” bằng Although (mệnh đề), Despite (danh từ) và However (hai câu tách nhau).'},
      {place: 'home', q: 'Kiểm tra câu sau đúng hay sai: “Despite it rained heavily, the match continued.” — sửa nhanh bằng 2 cách chuẩn B2!'},
      {place: 'home', q: 'Khi kể về ưu và nhược điểm của việc tự học tại nhà, dùng cụm “On the one hand..., on the other hand...” và “In contrast...” để chuyển ý mượt mà.'},
      {place: 'road', q: 'Quan sát một vấn đề giao thông (ví dụ: đường đang mở rộng → kẹt xe tạm thời → nhưng tương lai sẽ thông thoáng hơn): nối 3 ý đó bằng “Consequently” và “Nevertheless”.'},
      {place: 'road', q: 'Đọc bảng hướng dẫn/tờ rơi song ngữ: chú ý cách dùng “due to + Noun” (“Delayed due to weather conditions”) thay vì “because + S + V”.'},
      {place: 'road', q: 'So sánh hai phương tiện đi học (xe đạp vs xe buýt) trong 1 câu ghép có dùng “whereas” (trong khi đó) để nêu bật sự đối lập.'},
      {place: 'school', q: 'Trong đề thi thử TN THPT 2025, mỗi khi thấy 4 đáp án là 4 từ nối (A. However / B. Although / C. Despite / D. Therefore), chỉ cần nhìn dấu phẩy và cấu trúc sau chỗ trống là loại ngay được ít nhất 2 đáp án trong 5 giây!'},
      {place: 'school', q: 'Tập phân biệt sắc thái “Moreover / Furthermore” (bổ sung luận điểm cùng chiều mạnh hơn) với “In contrast / Conversely” (đối lập trực tiếp hai đối tượng khác nhau).'},
      {place: 'school', q: 'Trong bài viết IELTS Writing Task 2, tự đặt quy tắc không dùng từ nối sáo rỗng ở đầu mọi câu — xen kẽ từ nối với đại từ quy chiếu (This trend, Such measures) để văn phong tự nhiên.'},
    ],
  },

  'EN12T03': {
    pilotLayout: true,
    coreIdea: 'Thức giả định (Subjunctive: suggest/insist/vital that S + (should) + V nguyên mẫu) và Đảo ngữ nâng cao (Complex Inversion: Were/Had/Should...; Not only...; Hardly... when...; Only after...) là đỉnh cao ngữ pháp trang trọng trình độ B2–C1. Nắm vững hai mảng này giúp em săn trọn các câu ngữ pháp khó trong đề TN THPT, thi HSG, ĐGNL và tạo điểm nhấn ấn tượng trong bài luận học thuật.',
    imageWhy: 'Minh họa chủ đề Subjunctive & Complex Inversion chia đôi bảng công thức: bên trái giữ nguyên động từ gốc V-inf (kể cả sau he/she/it và bị động “be V3”), bên phải đánh dấu mũi tên đảo trợ động từ lên trước chủ ngữ ngay sau trạng từ phủ định hoặc điều kiện lược “if”.',
    applications: {
      math: [
        'Thường xuất hiện ở các câu phân loại ngữ pháp và viết lại câu đồng nghĩa trong đề TN THPT, ĐGNL và kỳ thi HSG cấp Tỉnh/Quốc gia.',
        'Giúp đẩy tiêu chí Grammatical Range & Accuracy trong IELTS Writing Task 2 lên Band 7.5–8.0+ chỉ với 1–2 câu đảo ngữ đặt đúng chỗ.',
        'Cần thiết để đọc hiểu văn bản pháp lý, nghị quyết, văn bản học thuật và báo chí trang trọng.',
      ],
      realWorld: [
        'Viết kiến nghị, đề xuất chính sách, email trang trọng gửi thầy cô/đối tác (“It is essential that every applicant submit the form by Friday”).',
        'Tạo lực nhấn mạnh mạnh mẽ trong bài phát biểu, bài tranh biện hoặc bài luận xin học bổng (“Not only did the project save costs, but it also...”).',
        'Hiểu chính xác ngôn ngữ hợp đồng và điều lệ tổ chức quốc tế nơi thức giả định được dùng rất phổ biến.',
      ],
    },
    takeaways: [
      'Thức giả định (Mandative Subjunctive): sau các động từ (suggest, recommend, insist, demand, require, propose) và tính từ (essential, vital, imperative, advisable, crucial) + “that + S + (should) + V nguyên mẫu” (hoặc “not + V nguyên mẫu”, bị động “be + V3/ed”) — KHÔNG chia -s/-es hay quá khứ dù chủ ngữ là he/she!',
      'Đảo ngữ câu điều kiện (bỏ “If”): Loại 1 → “Should + S + V, ...”; Loại 2 → “Were + S + (to V / Adj / N), ...”; Loại 3 → “Had + S + V3/ed, ...” (phủ định đặt “not” SAU chủ ngữ: “Had he not helped me...”, KHÔNG viết “Hadn’t he...”).',
      'Đảo ngữ với từ phủ định/giới hạn đầu câu (Never, Rarely, Seldom, Little, Not only, No sooner... than, Hardly/Scarcely... when, Under no circumstances): đảo TRỢ ĐỘNG TỪ lên trước S (Aux + S + V). Riêng “Only after / Only when / Only if / Not until + mệnh đề phụ” thì PHẢI đảo ngữ ở MỆNH ĐỀ CHÍNH phía sau!',
      'Bẫy hay sai: thấy “It was vital that he ___ on time” liền chọn “was” (sai! Phải chọn “be” nguyên mẫu!), và đảo ngữ sai mệnh đề ở cấu trúc “Only after / Not until” (nhớ: chỉ đảo ở mệnh đề chính!).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Tưởng tượng em viết nội quy góc học tập cực “ngầu” bằng thức giả định: “It is imperative that every phone be turned off during study hours.” — chú ý chữ “be” không chia là “is”!'},
      {place: 'home', q: 'Biến câu điều kiện bình thường “If I were you, I would start earlier” thành dạng đảo ngữ trang trọng gọn đúng 3 chữ đầu: “Were I you, ...”'},
      {place: 'home', q: 'Vừa bước chân vào nhà thì trời đổ mưa ào ạt: diễn tả khoảnh khắc đó bằng hai cặp đảo ngữ kinh điển “No sooner had I got home than it poured” và “Hardly had I got home when...”'},
      {place: 'home', q: 'Mẹ khuyên anh trai em ngủ sớm hơn: chuyển sang thức giả định “My mom insists that my brother go to bed earlier” — kiểm tra xem em có lỡ thêm “-es” vào “go” không.'},
      {place: 'road', q: 'Nhìn thấy biển cấm trang trọng “Tuyệt đối không vượt đèn đỏ”. Thử diễn đạt bằng đảo ngữ “Under no circumstances should drivers run a red light.”'},
      {place: 'road', q: 'Nếu hôm nay không bị kẹt xe thì em đã tới sớm hơn 15 phút: viết lại câu điều kiện loại 3 bằng đảo ngữ “Had it not been for the traffic jam, I would have arrived 15 minutes earlier.”'},
      {place: 'road', q: 'Vừa kịp nhìn thấy xe buýt từ xa thì xe đóng cửa chạy mất: thử tập nói 1 câu dùng “Little did I know that...” (Tôi nào có ngờ đâu...).'},
      {place: 'school', q: 'Nâng cấp câu nghị luận quen thuộc “Reading improves vocabulary and strengthens critical thinking” bằng đảo ngữ “Not only does reading improve vocabulary, but it also strengthens critical thinking.”'},
      {place: 'school', q: 'Ghi nhớ mẹo chống bẫy “Not until / Only after”. Viết dấu gạch dọc ngăn đôi câu — phần đầu đi với Not until giữ NGUYÊN trật tự, chỉ đảo trợ động từ ở vế SAU dấu phẩy (“Not until the bell rang did the students leave”).'},
      {place: 'school', q: 'Trong câu trắc nghiệm “___ you need further assistance, please contact the front desk”, nhận diện ngay đây là đảo ngữ câu điều kiện loại 1 để chọn “Should” trong 2 giây!'},
    ],
  },

  'EN12T04': {
    pilotLayout: true,
    coreIdea: 'IELTS Listening Section 2 (Map Labelling — dán nhãn bản đồ) và Section 3 (Multiple Choice — trắc nghiệm hội thoại học thuật 2–3 người) đòi hỏi khả năng định hướng không gian tức thời và theo dõi luồng đồng thuận – bất đồng giữa các sinh viên/giảng viên. Nắm vững ngôn ngữ chỉ phương hướng và chiến lược lọc bẫy đồng tình giả giúp em vượt qua hai dạng bài dễ mất điểm nhất trong IELTS Listening.',
    imageWhy: 'Minh họa chủ đề IELTS Listening — Multiple Choice & Map Labelling ghép sơ đồ mặt bằng có la bàn 4 hướng (North/South/East/West) bên cạnh khung hội thoại phân tích tín hiệu đồng thuận (“Good point / Exactly”) vs bất đồng lịch sự (“I see what you mean, but...”).',
    applications: {
      math: [
        'Trực tiếp xử lý 2 dạng bài “khó nhằn” nhất ở IELTS Listening Section 2 & 3 (chìa khóa mở cửa Band 7.0–8.5+).',
        'Rèn tốc độ đọc hiểu nhanh phương án A, B, C song song với lắng nghe phân tích ý kiến trong hội thoại học thuật.',
        'Chuẩn bị trực tiếp cho môi trường thảo luận nhóm (seminars, group projects) bằng tiếng Anh ở bậc đại học.',
      ],
      realWorld: [
        'Nghe chỉ đường và xác định vị trí phòng ban, gian hàng, cổng ra vào tại sân bay, bảo tàng, khuôn viên đại học nước ngoài.',
        'Theo dõi chính xác quyết định cuối cùng trong các cuộc họp nhóm nơi nhiều người đưa ra ý kiến trái chiều rồi mới thống nhất.',
        'Phân biệt lời đồng ý thực sự với cách từ chối/phản bác khéo léo trong văn hóa giao tiếp phương Tây.',
      ],
    },
    takeaways: [
      'Chiến thuật Map Labelling 3 bước: (1) Định vị ngay điểm xuất phát (“You are here” / Main Entrance) và la bàn N–S–E–W trước khi nghe; (2) Bám sát các mốc cố định đã có tên trên bản đồ; (3) Di chuyển đầu bút chì theo đúng lời dẫn để không bị lệch hướng trái/phải.',
      'Bộ từ vựng chỉ vị trí bản đồ cốt lõi: opposite / directly across from (đối diện), adjacent to / next to (liền kề), in the far corner (ở góc xa nhất), just past (vừa đi qua), branch off / fork (rẽ nhánh), overlooking (nhìn ra), surrounded by (bao quanh bởi).',
      'Bẫy kinh điển của Section 3 Multiple Choice: CẢ 3 phương án A, B, C thường đều được NHẮC TỚI trong băng! Đáp án đúng là phương án được HAI NGƯỜI CHỐT ĐỒNG Ý cuối cùng (chú ý câu hỏi hỏi ý kiến của ai: người nam, người nữ hay CẢ HAI?).',
      'Tín hiệu đồng thuận giả (Bẫy!): “That sounds great, though...”, “I used to think that too, until...”, “Fair enough, except...” → nghe thấy “though / but / except” là phương án vừa nhắc bị loại ngay!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Vẽ phác nhanh sơ đồ tầng 1 nhà em gồm 5 khu vực rồi tự mô tả bằng tiếng Anh cách đi từ cửa chính tới từng khu vực dùng “turn left”, “directly opposite”, “in the far right corner”.'},
      {place: 'home', q: 'Mở Google Maps khu vực quanh nhà em, định hướng Bắc–Nam–Đông–Tây rồi thử nói 3 câu định vị theo la bàn (ví dụ: “The park is located just to the east of the main road”).'},
      {place: 'home', q: 'Khi xem một cuộc tranh luận tiếng Anh trên YouTube, ghi lại 3 cách người nói phản bác lịch sự (“I see your point, however...”, “Actually, I’m not convinced that...”).'},
      {place: 'home', q: 'Luyện kỹ thuật đọc nhanh 3 đáp án A, B, C của bài Multiple Choice bằng cách chỉ gạch chân PHẦN KHÁC NHAU giữa 3 đáp án thay vì đọc lặp lại phần giống nhau.'},
      {place: 'road', q: 'Nhìn sơ đồ mặt bằng (Directory Map) tại trung tâm thương mại, siêu thị lớn hoặc công viên. Thử tìm đường từ vị trí “You are here” đến rạp phim/nhà sách bằng tiếng Anh trong đầu.'},
      {place: 'road', q: 'Đi qua ngã ba hoặc vòng xuyến, tập gọi đúng tên tiếng Anh các cấu trúc giao thông hay gặp trong Map Labelling: T-junction, crossroads, roundabout, footpath, pedestrian crossing.'},
      {place: 'road', q: 'Khi nghe chỉ đường bằng giọng tiếng Anh trên Google Maps (“In 200 meters, take the second exit at the roundabout”), bật thử chế độ giọng tiếng Anh vài hôm để luyện tai định vị siêu tự nhiên!'},
      {place: 'school', q: 'Tưởng tượng em dẫn một vị khách nước ngoài tham quan sân trường: mô tả vị trí thư viện, phòng thí nghiệm và nhà thể chất dùng “adjacent to”, “overlooking the courtyard”, “just beyond”.'},
      {place: 'school', q: 'Khi luyện IELTS Listening Section 3, luôn viết ký hiệu M (Male) và F (Female) bên cạnh mỗi lựa chọn A, B, C trong lúc nghe để biết ai đề xuất, ai bác bỏ và cuối cùng cả hai chốt phương án nào.'},
      {place: 'school', q: 'Thảo luận cùng 1 người bạn về chủ đề bài thuyết trình bằng tiếng Anh, cố tình đưa ra 2 ý tưởng bị bác bỏ rồi mới chốt ý thứ 3 — em sẽ hiểu ngay cách đề thi Section 3 được biên soạn!'},
    ],
  },

  'EN12T05': {
    pilotLayout: true,
    coreIdea: 'Nghe thông báo công việc (TOEIC Part 4 — Short Talks) và Đọc đối chiếu hai văn bản kinh doanh (TOEIC Part 7 — Double Passages) luyện kỹ năng xử lý thông tin đa nguồn tốc độ cao dưới áp lực thời gian. Em sẽ biết cách kết nối dữ kiện chéo giữa email, lịch trình, hóa đơn và thông báo thoại — kỹ năng thiết yếu để đạt TOEIC 750–900+ và làm việc chuyên nghiệp.',
    imageWhy: 'Minh họa chủ đề TOEIC Double-Context & Business Listening kết nối hai văn bản song song (ví dụ: Bảng giá dịch vụ + Email đặt hàng) bằng mũi tên “liên kết chéo” (cross-reference), cùng khung dự đoán 3 câu hỏi trước khi băng Part 4 bắt đầu.',
    applications: {
      math: [
        'Mở khóa phân khúc điểm cao TOEIC 750–900+ (miễn học phần tiếng Anh đại học, xét tuyển thẳng và lợi thế hồ sơ ứng tuyển).',
        'Rèn kỹ năng đọc đối chiếu đa nguồn (Cross-referencing) hữu ích cho cả phần Đọc hiểu tổng hợp đề TN THPT 2025 và ĐGNL.',
        'Phát triển khả năng nắm bắt nhanh thông tin cốt lõi từ bài nói đơn thoại dài (voicemail, thông báo nội bộ, giới thiệu sự kiện).',
      ],
      realWorld: [
        'Đối chiếu nhanh hóa đơn với email xác nhận đơn hàng, kiểm tra sai lệch giá tiền, mã đơn hoặc ngày giao hàng thực tế.',
        'Nghe hiểu tin nhắn thoại (voicemail), thông báo chuyến bay, bản tin kinh doanh và hướng dẫn quy trình tại nơi làm việc quốc tế.',
        'Tổng hợp thông tin từ nhiều email qua lại để ra quyết định chính xác mà không sót chi tiết sửa đổi mới nhất.',
      ],
    },
    takeaways: [
      'Chiến thuật TOEIC Part 4 (3 câu/bài nói): đọc trước 3 câu hỏi để xác định (1) Người nói là ai / Đang ở đâu (câu đầu), (2) Chi tiết cụ thể / Vấn đề xảy ra (câu giữa), (3) Người nghe cần làm gì tiếp theo (câu cuối — thường rơi vào 2 câu kết bài nói!).',
      'Với câu hỏi Graphic (biểu đồ/bản đồ/lịch trình) trong Part 4: nhìn cột thông tin KHÔNG xuất hiện trong đáp án A, B, C — băng sẽ đọc cột đó, em chỉ việc gióng sang cột kia để chốt đáp án siêu nhanh!',
      'Chiến thuật Double Passage (Part 7): luôn có ít nhất 1–2 câu “liên kết chéo” bắt buộc ghép 1 dữ kiện ở văn bản 1 (như tên gói dịch vụ trong email) với 1 dữ kiện ở văn bản 2 (như giá tiền gói đó trong bảng biểu).',
      'Bẫy hay sai: trả lời quá vội chỉ dựa trên văn bản 1 mà chưa kiểm tra xem văn bản 2 (gửi sau) có hủy, đổi lịch hay cập nhật giá mới không!',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Mở 1 đơn hàng em từng mua online gồm trang mô tả sản phẩm và email xác nhận giao hàng: tập đối chiếu 3 thông tin chéo (mã sản phẩm, phí ship sau giảm giá, ngày dự kiến nhận).'},
      {place: 'home', q: 'Nghe một đoạn tin nhắn thoại mẫu (voicemail) tiếng Anh dài 30 giây: tập ghi nhanh 3 mục chuẩn công sở — Who is calling? / Purpose of call? / Call-back action?'},
      {place: 'home', q: 'Khi đọc 2 tin nhắn liên tiếp trong nhóm chat gia đình (tin 1 hẹn 18h, tin 2 báo dời sang 19h): nhớ ngay nguyên tắc Part 7 luôn đối chiếu bản cập nhật mới nhất!'},
      {place: 'home', q: 'Làm quen với 5 thuật ngữ kinh doanh siêu tần suất trong TOEIC: invoice (hóa đơn), itinerary (lịch trình chuyến đi), shipment (lô hàng), agenda (chương trình họp), complimentary (miễn phí tặng kèm).'},
      {place: 'road', q: 'Nghe loa thông báo tại sân bay, siêu thị hoặc rạp chiếu phim (bản tiếng Anh): xác định ngay 3 ý chuẩn Part 4 — đối tượng nghe là ai, thông báo chuyện gì và yêu cầu làm gì tiếp theo.'},
      {place: 'road', q: 'Đối chiếu bảng giá vé xe buýt/tàu điện với thời gian em đi thực tế (giờ cao điểm vs giờ thường) để tính chính xác chi phí — giống hệt câu hỏi liên kết chéo trong Part 7!'},
      {place: 'road', q: 'Đọc bảng khuyến mãi “20% off on orders over 500k — excludes sale items”: kiểm tra điều kiện loại trừ (“excludes”) để tránh bị sập bẫy khi tính tổng tiền.'},
      {place: 'school', q: 'Khi luyện đề TOEIC Part 4, tập thói quen giữ nhịp “đọc trước 3 câu hỏi tiếp theo ngay trong lúc máy đang đọc lời dẫn của 3 câu cũ” để luôn đi trước băng 1 bước.'},
      {place: 'school', q: 'Trong bài đọc Double Passage, đọc lướt tiêu đề và ngày gửi của CẢ HAI văn bản trước (mất 5 giây) để biết ngay mối quan hệ giữa chúng (Email đặt hàng + Hóa đơn? Quảng cáo tuyển dụng + Thư ứng tuyển?).'},
      {place: 'school', q: 'Với câu hỏi “What does the speaker imply when he says ‘...’?” trong Part 4, đọc kỹ câu ngay trước và ngay sau câu trích dẫn để hiểu ẩn ý từ chối, khen ngợi hay nhắc nhở.'},
    ],
  },

  'EN12T06': {
    pilotLayout: true,
    coreIdea: 'Giải bài toán xác suất có điều kiện (Conditional Probability & Bayes’ Theorem) và đếm hoán vị có ràng buộc bằng tiếng Anh kết nối trực tiếp hai thế mạnh lớn nhất của học sinh lớp 12: chương Xác suất Bayes mới của Toán 12 và năng lực đọc hiểu bài toán định lượng quốc tế (SAT, AP Statistics, ĐGNL, học bổng STEM). Làm chủ chiều điều kiện “given that” và bảng 2×2 giúp em không bao giờ nhầm P(A|B) với P(B|A).',
    imageWhy: 'Minh họa chủ đề Quantitative & Conditional Probability in English đặt song song bảng tần số 2×2 (Contingency Table) và sơ đồ cây Bayes có nhãn tiếng Anh (“Given B”, “False Positive”, “Posterior”), giúp em chuyển câu chữ tiếng Anh thành tỷ số chính xác tức thì.',
    applications: {
      math: [
        'Đồng bộ trực tiếp với chuyên đề Xác suất có điều kiện và Công thức Bayes lớp 12 (G12T12) trong đề TN THPT 2025.',
        'Đáp ứng trực tiếp phần Problem-Solving & Data Analysis (Conditional Probability) của SAT Math, AP Statistics và A-Level.',
        'Trang bị nền tảng định lượng song ngữ cho ngành Khoa học dữ liệu (Data Science), AI, Tài chính định lượng và Y sinh học.',
      ],
      realWorld: [
        'Đọc hiểu chỉ số xét nghiệm y tế quốc tế (Sensitivity / True Positive Rate, False Positive Rate, Base Rate) không bị đánh lừa bởi trực giác.',
        'Hiểu cách hệ thống lọc spam, phát hiện gian lận và AI dự đoán cập nhật xác suất hậu nghiệm (posterior probability) bằng định lý Bayes.',
        'Giải quyết các bài toán lập lịch, sắp xếp thứ tự có điều kiện ràng buộc chặt chẽ trong quản lý dự án và kỹ thuật.',
      ],
    },
    takeaways: [
      'Cụm từ vàng nhận diện Xác suất có điều kiện P(A|B): “given that B occurs”, “if it is known that B”, “of those who are B, what proportion are A”, “provided that B” — phần đi sau các cụm từ này CHÍNH LÀ MẪU SỐ B (không gian mẫu thu hẹp)!',
      'Công thức Bayes bằng ngôn ngữ chuẩn quốc tế: P(H|E) = [P(H)·P(E|H)] / [P(H)·P(E|H) + P(Hᶜ)·P(E|Hᶜ)], trong đó P(H) là Prior (tiên nghiệm), P(E|H) là Likelihood, P(H|E) là Posterior (hậu nghiệm).',
      'Kỹ thuật lập Bảng 2×2 trên giả sử 10.000 đối tượng (Natural Frequencies): biến mọi bài toán Bayes tiếng Anh rắc rối thành 4 ô số nguyên dễ cộng trừ, tránh hoàn toàn lỗi nhầm chiều điều kiện P(A|B) vs P(B|A)!',
      'Hoán vị có ràng buộc bằng tiếng Anh: “circular permutation” (xếp vòng tròn: (n − 1)!); “repeated letters” (hoán vị lặp như từ MISSISSIPPI: n! / (k₁!k₂!...)); “fixed positions” (cố định vị trí trước rồi xếp phần còn lại).',
    ],
    lifeQuestions: [
      {place: 'home', q: 'Đọc hướng dẫn bộ kit test nhanh tiếng Anh có ghi “98% sensitivity, 95% specificity”. Thử lập bảng 2×2 với 10.000 người (tỷ lệ nhiễm 1%) để tính P(Infected | Positive test).'},
      {place: 'home', q: 'Đếm số cách sắp xếp tất cả các chữ cái trong tên của chính em (chú ý nếu có chữ cái lặp lại thì dùng công thức hoán vị lặp n! / (k₁!k₂!...)).'},
      {place: 'home', q: 'Xếp 6 thành viên gia đình ngồi quanh một chiếc bàn ăn hình tròn (“around a circular table”): vì bàn tròn không có điểm đầu – cuối cố định, số cách xếp là (6 − 1)! = 5! chứ không phải 6!'},
      {place: 'home', q: 'Giải thích bằng 1 câu tiếng Anh ngắn gọn sự khác nhau giữa “P(Rain | Cloudy)” và “P(Cloudy | Rain)” (trời mưa thì gần như 100% có mây, nhưng có mây đâu phải lúc nào cũng mưa!).'},
      {place: 'road', q: 'Một nhà máy có 2 nhà cung cấp A (60% linh kiện, 2% defective) và B (40%, 5% defective): dịch và tính “Given that a randomly selected part is defective, what is the probability it came from B?”'},
      {place: 'road', q: 'Trong bài toán giao thông tiếng Anh: biết rằng một chuyến bay bị trễ (“given that the flight is delayed”), xác suất lý do là thời tiết xấu tính theo công thức Bayes ra sao?'},
      {place: 'road', q: 'Quan sát hai câu hỏi tiếng Anh rất dễ nhầm: (1) “What is the probability a driver is speeding AND gets a ticket?” (P(S ∩ T)) vs (2) “Given a driver is speeding, what is the probability they get a ticket?” (P(T|S)).'},
      {place: 'school', q: 'Trong bảng khảo sát học sinh khối 12 theo giới tính (Male/Female) và khối thi (STEM/Humanities): luyện tìm nhanh “P(STEM | Female)” bằng cách CHỈ nhìn duy nhất hàng Female làm mẫu số!'},
      {place: 'school', q: 'Đếm số hoán vị các chữ cái của từ “PROBABILITY” (11 chữ cái, gồm 2 chữ B và 2 chữ I): kết quả là 11! / (2!·2!). Thử áp dụng tương tự cho từ “STATISTICS”!'},
      {place: 'school', q: 'Khi luyện đề Toán 12 hoặc SAT Math gặp bài Bayes dài bằng tiếng Anh, luôn vẽ ngay Tree Diagram 2 tầng và đánh dấu mũi tên vào nhánh cần chia để chốt đáp án chuẩn xác 100%.'},
    ],
  },
};
