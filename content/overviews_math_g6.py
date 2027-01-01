"""Rich pilot-layout topic overviews and real-life inquiry prompts for all 14 Grade 6 Math topics."""

GRADE6_OVERVIEWS = {
    'G06T01': {
        'pilotLayout': True,
        'coreIdea': (
            'Tập hợp giúp em gom các đối tượng có chung tính chất vào cùng một “chiếc hộp có nhãn” '
            'để phân biệt rõ phần tử nào thuộc (∈) hay không thuộc (∉) mà không bao giờ viết lặp. '
            'Khi nắm chắc tập số tự nhiên N, N*, công thức đếm dãy cách đều và biểu đồ Ven, em sẽ xử lý gọn gàng '
            'cả bài toán giao – hợp hai nhóm lẫn cách bác bỏ một khẳng định sai chỉ bằng một phản ví dụ.'
        ),
        'imageWhy': (
            'Nhìn biểu đồ Ven hai vòng tròn A và B cắt nhau: phần giao ở giữa (A ∩ B) giúp em thấy rõ bức tranh '
            'chia thành đúng 3 vùng tách biệt (chỉ thuộc A, thuộc cả hai, chỉ thuộc B), nhờ đó hiểu ngay vì sao '
            'tính hợp phải trừ 1 lần phần giao còn tính “chỉ thuộc 1 tập” phải trừ 2 lần phần giao. '
            'Phần phân biệt N với N* đặt ngay bên cạnh nhắc em một chi tiết nhỏ nhưng rất hay mất điểm: '
            'tập N có số 0, còn N* bỏ hẳn số 0 ra ngoài.'
        ),
        'applications': {
            'math': [
                'Số học Toán 6: Liệt kê chính xác tập ước, tập bội và tìm phần giao giữa hai tập ước/bội để bước sang ƯCLN và BCNN.',
                'Đại số & Giải phương trình (Lớp 7–10): Viết gọn tập nghiệm của phương trình, bất phương trình bằng ký hiệu tập hợp và phép giao – hợp.',
                'Xác suất & Thống kê: Mô tả không gian mẫu (tập tất cả kết quả có thể) và đếm số phần tử thuận lợi cho từng sự kiện.',
                'Tin học & Cơ sở dữ liệu: Phép giao (AND), phép hợp (OR) và khái niệm tập hợp không trùng lặp (Set) là nền tảng của tìm kiếm dữ liệu.',
            ],
            'realWorld': [
                'Bộ lọc tìm kiếm khi mua sắm hay xem phim: Chọn lọc “giá dưới 200 nghìn VÀ còn hàng” chính là tìm phần giao A ∩ B của hai tập hợp.',
                'Khảo sát sở thích câu lạc bộ: Đếm nhanh có bao nhiêu bạn thích bóng đá, bao nhiêu bạn thích cầu lông và bao nhiêu bạn tham gia cả hai mà không cộng trùng.',
                'Quản lý danh bạ & thẻ thư viện: Mỗi người hay mỗi đầu sách chỉ xuất hiện một lần duy nhất trong danh sách — đúng nguyên tắc không lặp phần tử.',
                'Đếm nhanh dãy số thứ tự: Tính số ghế chẵn trên một dãy rạp chiếu phim hay số nhà lẻ trên một đoạn phố bằng công thức (Số cuối − Số đầu) : d + 1.',
            ],
        },
        'takeaways': [
            'Mỗi phần tử chỉ viết MỘT lần trong ngoặc nhọn { ... }; phân biệt rạch ròi dấu “<” (không lấy đầu mút) với “≤” (có lấy đầu mút).',
            'Nhớ 0 ∈ N nhưng 0 ∉ N*; số phần tử dãy cách đều khoảng cách d bằng (Số cuối − Số đầu) : d + 1 (luôn nhớ cộng 1).',
            'Trên biểu đồ Ven: |A ∪ B| = |A| + |B| − |A ∩ B|; số phần tử chỉ thuộc đúng 1 tập = |A| + |B| − 2 × |A ∩ B|.',
            'Phủ định câu “Mọi ... đều P” chỉ cần chỉ ra “Có ít nhất một ... không P” (một phản ví dụ là đủ, không cần tất cả đều ngược lại).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Trong tủ sách, gọi A là tập hợp các cuốn truyện tranh và B là tập hợp các cuốn sách có bìa màu xanh. Em tìm được những cuốn nào thuộc cả A và B?'},
            {'place': 'home', 'q': 'Trong ngăn mát tủ lạnh có những loại rau củ nào? Nếu liệt kê thành một tập hợp, vì sao 3 quả cà chua chỉ được viết tên “cà chua” đúng một lần?'},
            {'place': 'home', 'q': 'Mẹ định lập danh sách món ăn cả em và bố đều thích: em sẽ vẽ biểu đồ Ven thế nào để tìm nhanh món nằm ở phần chung?'},
            {'place': 'home', 'q': 'Nếu có người nói “Mọi đồ vật trong phòng em đều làm bằng nhựa”, em chỉ cần chỉ ra mấy đồ vật làm bằng gỗ hoặc vải để chứng minh câu đó sai?'},
            {'place': 'road', 'q': 'Trên đường đi học, nhìn dãy số nhà bên lề chẵn từ số 12 đến số 48: em nhẩm ngay được đoạn phố ấy có bao nhiêu căn nhà mà không cần đếm từng căn không?'},
            {'place': 'road', 'q': 'Quan sát các biển báo giao thông gặp dọc đường. Nếu tập A là biển hình tròn và tập B là biển có viền đỏ, những biển nào thuộc A ∩ B?'},
            {'place': 'road', 'q': 'Dọc vỉa hè có các xe đang đi: tập X là xe có 2 bánh, tập Y là xe chạy điện — một chiếc xe đạp điện nằm ở vùng nào trên biểu đồ Ven?'},
            {'place': 'school', 'q': 'Trong tổ em ở lớp, hãy hỏi xem ai thích đá bóng (tập A) và ai thích cờ vua (tập B): có bao nhiêu bạn chỉ thích đúng MỘT trong hai môn?'},
            {'place': 'school', 'q': 'Viết tập hợp các chữ cái trong tên trường em bằng cách liệt kê: em cần bỏ bớt những chữ cái nào để không bị lặp phần tử?'},
            {'place': 'school', 'q': 'Số thứ tự học sinh trong sổ điểm lớp em thuộc tập N hay tập N* — vì sao không có bạn nào mang số thứ tự 0?'},
        ],
    },
    'G06T02': {
        'pilotLayout': True,
        'coreIdea': (
            'Lũy thừa (aⁿ) là cách viết siêu gọn cho phép NHÂN lặp lại nhiều lần cùng một số — '
            'còn Thứ tự thực hiện phép tính là “luật giao thông” giúp cả lớp cùng tính một biểu thức '
            'có ngoặc, lũy thừa, nhân/chia, cộng/trừ mà luôn ra đúng MỘT đáp án thống nhất.'
        ),
        'imageWhy': (
            'Nhìn nửa trên của hình: mỗi bước sang phải ta NHÂN 2 (1 → 2 → 4 → 8 chấm tròn), '
            'giúp em thấy ngay bằng mắt vì sao 2³ = 2 × 2 × 2 = 8 (lớn nhanh hơn hẳn 2 × 3 = 6) và vì sao đi ngược lại từ 2¹ chia 2 ra 2⁰ = 1. '
            'Nhìn nửa dưới: hai hộp công thức đặt cạnh 4 bậc ưu tiên (Ngoặc → Lũy thừa → Nhân/Chia → Cộng/Trừ) '
            'để khi gặp biểu thức hỗn hợp như 2 + 3 × 2², em biết ngay phải tính 2² = 4 trước rồi mới nhân 3 và cộng 2.'
        ),
        'applications': {
            'math': [
                'Toán 6 (ngay bài tiếp theo): Phân tích một số ra thừa số nguyên tố (ví dụ 72 = 2³ × 3²) để tìm nhanh ƯCLN và BCNN.',
                'Hình học: Tính nhanh diện tích hình vuông cạnh a (S = a²) và thể tích khối lập phương cạnh a (V = a³).',
                'Đại số lớp 7–8: Nền tảng bắt buộc để học đơn thức, đa thức, hằng đẳng thức đáng nhớ (như (a + b)²) và giải phương trình.',
                'Khoa học tự nhiên (Lý – Hóa – Thiên văn): Dùng lũy thừa của 10 (10⁶, 10⁹, 10¹²) để viết gọn khoảng cách hành tinh hay số lượng hạt mà không phải viết hàng chục chữ số 0.',
            ],
            'realWorld': [
                'Máy tính & Điện thoại: Bộ nhớ luôn tính theo lũy thừa của 2 — 1 KB = 2¹⁰ = 1 024 byte, thanh RAM 8 GB = 2³ GB, ổ cứng 256 GB = 2⁸ GB.',
                'Xây nhà & Đời sống: Khi biết cạnh viên gạch vuông hay cạnh bể nước lập phương (a), em tính ngay diện tích cần lát (a²) hoặc lượng nước bể chứa được (a³).',
                'Sinh học & Tự nhiên: Một tế bào (hoặc vi khuẩn) cứ mỗi giờ tách đôi 1 lần → sau 3 giờ thành 2³ = 8 tế bào, sau 10 giờ đã thành 2¹⁰ = 1 024 tế bào!',
                'Tài chính & Hóa đơn hằng ngày: Khi tính tổng tiền mua nhiều món kèm giảm giá, hoặc viết công thức trong Excel, áp dụng đúng thứ tự phép tính giúp không bao giờ tính sai tiền.',
            ],
        },
        'takeaways': [
            'Bản chất lũy thừa: aⁿ = a × a × ... × a (n thừa số a). Luôn nhớ 2³ = 8 (KHÔNG phải 2 × 3 = 6) và a⁰ = 1 (với a ≠ 0).',
            'Nhân/chia cùng cơ số: GIỮ NGUYÊN cơ số — nhân thì CỘNG số mũ (aᵐ × aⁿ = aᵐ⁺ⁿ), chia thì TRỪ số mũ (aᵐ : aⁿ = aᵐ⁻ⁿ).',
            'Thứ tự ưu tiên phép tính: Ngoặc từ trong ra ngoài ( ) → [ ] → { } ⇒ Lũy thừa (aⁿ) ⇒ Nhân, Chia (trái sang phải) ⇒ Cộng, Trừ.',
            'Tìm số mũ & đếm n: Đưa hai vế về cùng cơ số hoặc lập bảng lũy thừa bắt đầu từ n = 0 (đừng quên mốc 2⁰ = 1!).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Kiểm tra dung lượng điện thoại hoặc USB ở nhà (32 GB, 64 GB, 128 GB, 256 GB): mỗi con số đó là 2 mũ bao nhiêu?'},
            {'place': 'home', 'q': 'Thử gấp đôi một tờ giấy nháp ở bàn học 4 lần liên tiếp: sau 4 lần gấp, tờ giấy dày lên thành bao nhiêu lớp (2⁴)?'},
            {'place': 'home', 'q': 'Nhìn một khối Rubik 3 × 3 × 3 (hoặc hộp quà hình lập phương) trên kệ: tổng số khối nhỏ tạo nên nó viết gọn dưới dạng lũy thừa là gì?'},
            {'place': 'home', 'q': 'Khi mẹ mua 2 hộp sữa 35 nghìn và 3 ổ bánh mì 10 nghìn rồi trừ phiếu giảm 15 nghìn, viết thành một biểu thức có ngoặc và tính đúng thứ tự phép tính thế nào?'},
            {'place': 'road', 'q': 'Ghé tiệm tạp hóa trên đường đi học mua 2 cây bút 5 nghìn và 4 quyển vở 8 nghìn: nếu tính nhầm (2 × 5 + 4) × 8 thì số tiền bị đội lên sai bao nhiêu?'},
            {'place': 'road', 'q': 'Trên các biển chỉ đường ghi khoảng cách 10 km hay 100 km: nếu đổi sang mét, mỗi khoảng cách đó viết gọn thành lũy thừa của 10 như thế nào?'},
            {'place': 'road', 'q': 'Quan sát những viên gạch vuông lát vỉa hè (ví dụ cạnh 30 cm): diện tích một viên là 30² cm², vậy cả hàng 10 viên có tổng diện tích viết thành biểu thức nào?'},
            {'place': 'school', 'q': 'Trong giờ ra chơi, nếu em báo một tin vui cho 2 bạn, phút sau mỗi bạn lại báo tiếp cho 2 bạn mới: sau 4 phút có thêm bao nhiêu bạn biết tin (2⁴)?'},
            {'place': 'school', 'q': 'Nhìn bàn cờ vua ở câu lạc bộ trường có 8 hàng và 8 cột: tổng số ô vuông là 8² = 2⁶ = 64 ô. Em có kiểm tra được vì sao 8² = (2³)² = 2⁶ không?'},
            {'place': 'school', 'q': 'Khi cô giáo chấm điểm thi đua tổ bằng công thức 100 − [2² × 3 + (5 − 2) × 4], em phải tính lớp ngoặc và lũy thừa nào trước để biết điểm cuối cùng?'},
        ],
    },
    'G06T03': {
        'pilotLayout': True,
        'coreIdea': (
            'Dấu hiệu chia hết cho 2, 3, 5, 9 giúp em kiểm tra nhanh một số lớn mà không cần đặt phép chia, '
            'còn số nguyên tố chính là “những viên gạch cơ bản” không thể tách nhỏ thêm nữa. '
            'Khi biết cách phân tích mọi hợp số ra thừa số nguyên tố, em vừa nhìn thấu cấu tạo của số đó '
            'vừa đếm được chính xác toàn bộ số ước mà không bao giờ bỏ sót.'
        ),
        'imageWhy': (
            'Sơ đồ cây phân tích 72 = 2³ × 3² cho em thấy rõ từng bước “tháo rời” một hợp số cho đến khi mọi nhánh lá '
            'đều là số nguyên tố (2 và 3), rồi gom gọn bằng lũy thừa. '
            'Khung dấu hiệu chia hết 2/3/5/9 và ghi chú vì sao số 1 không phải số nguyên tố đặt cạnh sơ đồ giúp em chọn '
            'nhanh ước nguyên tố đầu tiên để chia và tránh bẫy kinh điển khi phân loại số 1.'
        ),
        'applications': {
            'math': [
                'ƯCLN và BCNN (ngay chủ đề tiếp theo): Mọi bước tìm ƯCLN, BCNN đều bắt đầu từ phân tích thừa số nguyên tố.',
                'Phân số tối giản: Dùng dấu hiệu chia hết cho 2, 3, 5, 9 để rút gọn nhanh phân số lớn chỉ trong vài giây.',
                'Công thức đếm số ước: Từ dạng phân tích p₁ᵃ × p₂ᵇ tính ngay số ước (a + 1)(b + 1) để biết có bao nhiêu cách chia đều một số lượng.',
                'Tin học & An toàn thông tin: Thuật toán mã hóa RSA bảo vệ thẻ ngân hàng và mật khẩu internet dựa trực tiếp trên hai số nguyên tố cực lớn.',
            ],
            'realWorld': [
                'Chia kẹo, bánh, bàn ghế đều không dư: Chỉ cần liếc chữ số tận cùng hay tổng chữ số là biết ngay có chia đều được cho 2, 3, 5 hay 9 người không.',
                'Xếp hình chữ nhật từ nhiều viên gạch: Số ước của 72 cho biết đúng tất cả các cách xếp 72 ô vuông thành một mảng chữ nhật đẹp mắt.',
                'Kiểm tra mã vạch & số tài khoản: Nhiều hệ thống mã kiểm soát dùng phép chia hết và tổng chữ số để phát hiện gõ nhầm số.',
                'Nhịp sinh học trong tự nhiên: Một số loài ve sầu có chu kỳ sống 13 năm hoặc 17 năm (đều là số nguyên tố) để ít trùng chu kỳ với kẻ săn mồi.',
            ],
        },
        'takeaways': [
            'Chia hết cho 2, 5 nhìn chữ số tận cùng; chia hết cho 3, 9 nhìn TỔNG các chữ số (chia hết cho 9 chắc chắn chia hết cho 3, chiều ngược lại chưa chắc!).',
            'Số nguyên tố là số tự nhiên lớn hơn 1 chỉ có đúng 2 ước (1 và chính nó); số 0 và số 1 không phải số nguyên tố cũng không phải hợp số; số 2 là số nguyên tố chẵn duy nhất.',
            'Khi phân tích thừa số nguyên tố, chia dần cho các số nguyên tố 2, 3, 5, 7... đến khi thương bằng 1 và mọi cơ số cuối cùng phải là số nguyên tố.',
            'Nếu n = p₁ᵃ × p₂ᵇ × ... thì số ước nguyên dương của n bằng (a + 1) × (b + 1) × ... (luôn cộng 1 vào mỗi số mũ).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Đếm số viên kẹo hoặc bánh quy trong hộp ở nhà (ví dụ 36 chiếc): không cần chia thử, em kiểm tra nhanh nó chia đều được cho 2, 3, 5 hay 9 người trong nhà không?'},
            {'place': 'home', 'q': 'Nhìn số nhà hoặc 3 chữ số cuối số điện thoại của bố mẹ: số đó có chia hết cho 3 hoặc cho 9 không?'},
            {'place': 'home', 'q': 'Em có 24 miếng ghép LEGO bằng nhau muốn xếp thành hình chữ nhật trên bàn: từ phân tích 24 = 2³ × 3, em đếm xem có tất cả bao nhiêu ước để chọn kích thước cạnh?'},
            {'place': 'home', 'q': 'Tuổi hiện tại của từng thành viên trong gia đình em — tuổi của ai đang là một số nguyên tố?'},
            {'place': 'road', 'q': 'Nhìn biển số xe máy hoặc ô tô chạy phía trước trên đường đi học: 3 chữ số cuối có chia hết cho cả 2 và 5 (tận cùng là 0) không?'},
            {'place': 'road', 'q': 'Nếu trên đường đi em thấy tuyến xe buýt số 19, 27, 53: em thử kiểm tra nhanh tuyến nào mang số nguyên tố, tuyến nào là hợp số?'},
            {'place': 'road', 'q': 'Tổng giá tiền 3 món ăn sáng là 45 nghìn đồng: chỉ nhìn tổng chữ số và chữ số tận cùng, em biết ngay 45 chia hết cho những số nào trong 2, 3, 5, 9?'},
            {'place': 'school', 'q': 'Lớp em có sĩ số bao nhiêu bạn (ví dụ 36 hay 42 bạn)? Nếu cô muốn chia lớp thành các nhóm đều nhau không lẻ bạn nào, phân tích thừa số nguyên tố giúp em tìm mọi cỡ nhóm có thể!'},
            {'place': 'school', 'q': 'Nếu một bạn trong lớp nói “Số 1 chỉ chia hết cho 1 và chính nó nên 1 là số nguyên tố”, em sẽ giải thích ngắn gọn thế nào để bạn hiểu 1 không đủ 2 ước?'},
            {'place': 'school', 'q': 'Hôm nay là ngày bao nhiêu trong tháng? Ngày đó là số nguyên tố, hợp số hay rơi vào trường hợp đặc biệt số 1?'},
        ],
    },
    'G06T04': {
        'pilotLayout': True,
        'coreIdea': (
            'Ước chung lớn nhất (ƯCLN) giúp em chia đều nhiều loại đồ vật thành NHIỀU NHẤT các phần bằng nhau không dư, '
            'còn Bội chung nhỏ nhất (BCNN) giúp em tìm mốc thời gian SỚM NHẤT để nhiều chu kỳ khác nhau cùng gặp lại. '
            'Cả hai đều giải cực gọn nhờ phân tích thừa số nguyên tố và liên kết chặt với nhau qua công thức vàng a × b = ƯCLN(a, b) × BCNN(a, b).'
        ),
        'imageWhy': (
            'Hình đặt song song bảng phân tích 24 = 2³ × 3¹ và 36 = 2² × 3² để em đối chiếu trực tiếp hai quy tắc '
            'rất dễ nhầm: ƯCLN chỉ lấy thừa số CHUNG với số mũ NHỎ (2² × 3¹ = 12, nhỏ hơn cả hai số), '
            'còn BCNN lấy tất cả thừa số CHUNG VÀ RIÊNG với số mũ LỚN (2³ × 3² = 72, lớn hơn cả hai số). '
            'Nhìn hai cột cạnh nhau như vậy, em sẽ không bao giờ chọn ngược mũ giữa ƯCLN và BCNN.'
        ),
        'applications': {
            'math': [
                'Rút gọn phân số về tối giản trong 1 bước: Chia cả tử và mẫu cho đúng ƯCLN(tử, mẫu).',
                'Quy đồng mẫu số gọn nhất: Chọn mẫu số chung chính là BCNN của các mẫu để con số luôn nhỏ, đỡ tính sai.',
                'Tìm số chưa biết: Dùng hệ thức a × b = ƯCLN(a, b) × BCNN(a, b) để tìm ngay số còn lại khi biết ba đại lượng kia.',
                'Đại số & Số học nâng cao: Nền tảng cho thuật toán chia Euclid, phân số tối giản và bài toán đồng dư ở bậc THCS – THPT.',
            ],
            'realWorld': [
                'Đóng gói phần quà từ thiện hoặc chia bánh kẹo: Dùng ƯCLN để chia 24 bút và 36 vở vào nhiều túi quà nhất mà túi nào cũng giống hệt nhau.',
                'Cắt vải, cắt gỗ, lát gạch vuông lớn nhất: Cắt tấm bìa 24 cm × 36 cm thành các ô vuông đều lớn nhất không thừa mảnh nào bằng ƯCLN(24, 36).',
                'Lịch chạy xe buýt, đèn nhấp nháy & trực nhật: Dùng BCNN để biết hai chuyến xe hay hai đèn tín hiệu sau ít nhất bao nhiêu phút lại đồng loạt xuất phát cùng lúc.',
                'Âm nhạc & Nhịp điệu: Hai nhạc cụ gõ theo nhịp 4 phách và 6 phách sẽ đồng thời rơi vào phách mạnh chung sau mỗi BCNN(4, 6) = 12 phách.',
            ],
        },
        'takeaways': [
            'Tìm ƯCLN: Phân tích thừa số nguyên tố → chọn thừa số CHUNG → lấy số mũ NHỎ NHẤT (nếu không có thừa số chung thì ƯCLN = 1).',
            'Tìm BCNN: Phân tích thừa số nguyên tố → chọn thừa số CHUNG VÀ RIÊNG → lấy số mũ LỚN NHẤT.',
            'Công thức vàng: Với mọi số nguyên dương a, b, luôn có a × b = ƯCLN(a, b) × BCNN(a, b).',
            'Mẹo nhận diện bài lời văn trong 5 giây: Chia NHỎ ra thành phần đều (kết quả ≤ số cho) → dùng ƯCLN; Gặp LẠI theo chu kỳ hoặc xếp hàng (kết quả ≥ số cho) → dùng BCNN.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Nhà em có 18 quả quýt và 24 chiếc bánh muốn chia đều vào các đĩa bày bàn khách: dùng ƯCLN hay BCNN để biết chia được nhiều nhất mấy đĩa?'},
            {'place': 'home', 'q': 'Nếu em tưới chậu sen đá mỗi 6 ngày và tưới chậu hoa hồng mỗi 4 ngày, hôm nay tưới cùng lúc thì sau ít nhất mấy ngày hai chậu lại được tưới cùng một ngày?'},
            {'place': 'home', 'q': 'Mẹ muốn cắt một tấm bìa hình chữ nhật 30 cm × 45 cm thành các miếng vuông bằng nhau cạnh lớn nhất không thừa mẩu nào — cạnh miếng vuông đó là bao nhiêu cm?'},
            {'place': 'home', 'q': 'Ở nhà có hai chiếc đồng hồ hẹn giờ (hoặc đèn nháy trang trí): một cái báo mỗi 12 phút, cái kia mỗi 15 phút — sau bao lâu cả hai cùng kêu lại một lượt?'},
            {'place': 'road', 'q': 'Tại trạm xe buýt trên đường đi học, tuyến A cứ 10 phút có một chuyến, tuyến B cứ 15 phút có một chuyến: nếu 7 giờ 00 hai xe cùng rời bến, mấy giờ chúng lại xuất phát cùng lúc?'},
            {'place': 'road', 'q': 'Ở ngã tư trên đường tới trường, hai cụm đèn nháy cảnh báo chu kỳ 6 giây và 8 giây vừa chớp cùng nhau: sau ít nhất bao nhiêu giây hai đèn lại chớp trùng?'},
            {'place': 'road', 'q': 'Em và bạn đi bộ cùng xuất phát từ đầu ngõ: bước chân em dài 50 cm, bước chân bạn dài 60 cm — đi ít nhất bao nhiêu mét thì hai dấu chân lại ngang hàng nhau đúng một lần nữa?'},
            {'place': 'school', 'q': 'Lớp em có 20 bạn nam và 24 bạn nữ cần chia đều vào nhiều nhóm nhất để chơi kéo co sao cho số nam và nữ ở mỗi nhóm bằng nhau: chia được mấy nhóm?'},
            {'place': 'school', 'q': 'Lớp em định xếp hàng chào cờ: xếp hàng 3, hàng 4 hay hàng 6 đều vừa khít không dư bạn nào — sĩ số lớp (trong khoảng 30 đến 40 bạn) là bao nhiêu?'},
            {'place': 'school', 'q': 'Em trực nhật thư viện cứ 4 ngày một lần, bạn thân em trực mỗi 6 ngày một lần: hôm thứ Hai hai đứa cùng trực thì sau mấy ngày nữa lại trực chung một buổi?'},
        ],
    },
    'G06T05': {
        'pilotLayout': True,
        'coreIdea': (
            'Tập hợp số nguyên Z mở rộng thế giới số tự nhiên về phía dưới 0 để biểu diễn nhiệt độ âm, độ sâu dưới mực nước biển '
            'hay tầng hầm tòa nhà. Trên trục số nằm ngang, mọi câu hỏi về thứ tự lớn – bé, số đối, giá trị tuyệt đối |a| '
            'và khoảng cách hai điểm đều trở nên trực quan như đếm bước chân sang trái hoặc sang phải từ mốc 0.'
        ),
        'imageWhy': (
            'Trục số nguyên từ −5 đến +5 với mũi tên tăng dần từ trái sang phải giúp em nhìn một cái là hiểu ngay '
            'vì sao −5 < −2 (càng sang trái càng bé, như −5°C lạnh hơn −2°C). '
            'Cặp số đối −3 và +3 được đánh dấu đối xứng ở hai phía và cùng cách gốc 0 đúng 3 đơn vị, minh họa trọn vẹn '
            'bản chất giá trị tuyệt đối |−3| = |+3| = 3 luôn là một khoảng cách không âm.'
        ),
        'applications': {
            'math': [
                'Phép tính số nguyên (ngay chủ đề tiếp theo): Dùng hình ảnh bước sang phải/trái trên trục số để cộng, trừ không bao giờ nhầm dấu.',
                'Hệ trục tọa độ Oxy (Lớp 7–9): Hai trục số nguyên vuông góc nhau tạo thành mặt phẳng tọa độ để vẽ đồ thị hàm số và định vị điểm.',
                'Phương trình & Bất phương trình chứa |x|: Hiểu |x| là khoảng cách tới 0 giúp nhớ ngay |x| = k (k > 0) luôn có 2 nghiệm đối nhau.',
                'Địa lý & Vật lý: Biểu diễn độ cao so với mực nước biển (+8 848 m đỉnh Everest, −11 000 m rãnh Mariana) và nhiệt độ âm trên thang độ C.',
            ],
            'realWorld': [
                'Thang máy chung cư & trung tâm thương mại: Tầng trệt là 0, các tầng hầm gửi xe ghi B1 (−1), B2 (−2), B3 (−3) giúp tính ngay số tầng thang máy di chuyển.',
                'Nhiệt kế tủ đông & thời tiết mùa đông: Ngăn đá −18°C lạnh hơn ngăn mát +4°C bao nhiêu độ chính là khoảng cách từ −18 đến +4 trên trục số (22°C).',
                'Tài chính cá nhân & Điểm thưởng trò chơi: Tiền có trong ví là số dương (+50), khoản vay nợ hoặc điểm bị trừ là số âm (−20).',
                'Đếm ngược phóng tên lửa & Mốc lịch sử: Trước mốc phóng T−5 giây hay năm 200 trước Công nguyên (−200) đến năm 2026 sau Công nguyên (+2026).',
            ],
        },
        'takeaways': [
            'Trên trục số nằm ngang, số bên PHẢI luôn lớn hơn số bên TRÁI; giữa hai số nguyên âm, số nào có phần tự nhiên lớn hơn lại bé hơn (ví dụ −7 < −3).',
            'Hai số đối nhau (như −5 và +5) cách đều gốc 0 và có tổng bằng 0; giá trị tuyệt đối |a| là khoảng cách từ a đến 0 nên luôn ≥ 0.',
            'Khoảng cách giữa hai điểm a và b trên trục số bằng Số lớn − Số bé (khi một điểm âm, một điểm dương thì bằng |a| + |b|).',
            'Phương trình |x| = k (k > 0) có đúng 2 nghiệm x = k và x = −k; số nguyên thỏa |x| < k chạy từ −(k − 1) đến (k − 1) gồm 2k − 1 số (đừng quên số 0!).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Kiểm tra nhiệt độ ngăn đông (−18°C) và ngăn mát (+4°C) của tủ lạnh nhà em: hai ngăn chênh lệch nhau bao nhiêu độ trên trục số?'},
            {'place': 'home', 'q': 'Nếu em đang ở tầng hầm B2 (−2) của chung cư và bấm thang máy lên căn hộ tầng 9 (+9), thang máy đã đi qua tổng cộng bao nhiêu tầng?'},
            {'place': 'home', 'q': 'Trong hộp đồ chơi có mốc điểm 0: nếu em bị trừ xuống −6 điểm còn em trai ở −2 điểm, ai đang có điểm cao hơn?'},
            {'place': 'home', 'q': 'Xem dự báo thời tiết mùa đông: thành phố A là −7°C và thành phố B là −3°C — nơi nào lạnh hơn và lạnh hơn bao nhiêu độ?'},
            {'place': 'road', 'q': 'Khi đi qua bãi đỗ xe ngầm có 3 tầng hầm (−1, −2, −3) và 4 tầng nổi (+1 đến +4), điểm nào nằm chính giữa hai tầng −2 và +4 trên trục số?'},
            {'place': 'road', 'q': 'Coi cổng nhà em là mốc 0: đi về hướng trường học là chiều dương (+), đi ngược lại ra chợ là chiều âm (−). Nếu chợ cách nhà 300 m, vị trí chợ biểu diễn là số nào và khoảng cách tới 0 là bao nhiêu?'},
            {'place': 'road', 'q': 'Trên đường đi học có đoạn hầm chui sâu −5 m so với mặt đường 0 m và cầu vượt cao +6 m: độ chênh cao độ giữa đáy hầm và mặt cầu vượt là bao nhiêu mét?'},
            {'place': 'school', 'q': 'Trong trò chơi đố vui ở lớp, trả lời đúng được +10 điểm, sai bị −5 điểm: có những số nguyên nào nằm giữa −5 và +10 mà gần +10 hơn −5?'},
            {'place': 'school', 'q': 'Trên bảng phụ giờ Địa lý ghi đỉnh Phan-xi-păng cao +3 143 m và một rãnh biển sâu −4 000 m: vị trí nào cách mực nước biển (0 m) xa hơn khi so sánh giá trị tuyệt đối?'},
            {'place': 'school', 'q': 'Nếu cô giáo gọi 5 bạn đứng thành trục số từ −2 đến +2 trước lớp, bạn đứng ở vị trí −2 và bạn đứng ở vị trí +2 là cặp số gì và cách nhau mấy bước?'},
        ],
    },
    'G06T06': {
        'pilotLayout': True,
        'coreIdea': (
            'Bốn phép tính trên số nguyên tuân theo những quy tắc dấu ngắn gọn nhưng chặt chẽ: cộng khác dấu thì trừ phần số '
            'lấy dấu số lớn, trừ số âm hóa thành cộng, còn nhân/chia cùng dấu luôn ra dương. '
            'Kết hợp quy tắc dấu ngoặc và chuyển vế đổi dấu, em sẽ làm chủ mọi biểu thức đại số và bài toán tìm x có số âm.'
        ),
        'imageWhy': (
            'Bảng quy tắc dấu đặt gọn cả cộng, trừ, nhân, chia trong cùng một khung nhìn giúp em phân biệt dứt khoát '
            'hai bẫy dễ nhầm nhất: cộng hai số âm vẫn ra âm, nhưng nhân/chia hai số âm (−) × (−) lại ra dương (+). '
            'Minh họa phá ngoặc có dấu “−” đằng trước như chiếc gương đảo ngược mọi dấu bên trong nhắc em không bao giờ '
            'chỉ đổi dấu mỗi số hạng đầu tiên.'
        ),
        'applications': {
            'math': [
                'Phân số và số thập phân âm (Chủ đề 7–8): Toàn bộ phép tính phân số và số thập phân lớp 6 đều dùng lại đúng quy tắc dấu này.',
                'Giải phương trình bậc nhất (Lớp 7–8): Quy tắc chuyển vế đổi dấu và phá ngoặc là công cụ thao tác hằng ngày trong Đại số.',
                'Đơn thức, đa thức & Hằng đẳng thức: Nhân đơn thức với đa thức hay rút gọn biểu thức có dấu trừ trước ngoặc đòi hỏi chuẩn dấu 100%.',
                'Vật lý (Chuyển động & Điện tích): Cộng hợp lực ngược chiều, tính độ biến thiên nhiệt độ Δt và tổng điện tích âm – dương.',
            ],
            'realWorld': [
                'Sổ thu chi tiêu vặt: Ghi khoản thu là số dương, khoản chi là số âm rồi cộng dồn để biết cuối tuần còn dư hay bị âm ngân sách.',
                'Theo dõi biến động nhiệt độ kho lạnh: Nhiệt độ −4°C giảm thêm 3°C mỗi giờ trong 5 giờ → (−4) + 5 × (−3) = −19°C.',
                'Tính điểm các trò chơi đối kháng & câu đố: Biết tổng điểm cuối cùng và số câu sai (mỗi câu −3 điểm), chuyển vế đổi dấu sẽ tìm ra ngay số điểm ban đầu.',
                'Bù trừ công nợ & Hủy giao dịch: Hủy bỏ một khoản nợ 50 nghìn đồng — tức là “trừ đi −50” — khiến tài sản tăng thêm +50 nghìn đồng!',
            ],
        },
        'takeaways': [
            'Cộng cùng dấu thì cộng phần số, giữ dấu chung; cộng khác dấu thì lấy phần lớn trừ phần nhỏ, giữ dấu của số lớn hơn; trừ số âm thành cộng: a − (−b) = a + b.',
            'Phá ngoặc trước có dấu “+” thì giữ nguyên mọi dấu bên trong; trước có dấu “−” phải ĐỔI DẤU TẤT CẢ các số hạng bên trong.',
            'Chuyển vế tìm x: Khi đưa một số hạng sang vế kia của dấu “=” bắt buộc phải đổi dấu (“+” ↔ “−”), xong nhớ thử lại x vào đề.',
            'Nhân/chia số nguyên: Cùng dấu → DƯƠNG ((−) × (−) = (+)), khác dấu → ÂM; tích nhiều số khác 0 có số thừa số âm chẵn thì dương, lẻ thì âm.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Sáng nay nhiệt độ ngăn lạnh là −2°C, buổi trưa mẹ hạ thêm 6°C nữa rồi chiều tăng lại 3°C: viết một phép tính số nguyên để tìm nhiệt độ cuối ngày!'},
            {'place': 'home', 'q': 'Nếu em đang “nợ” mẹ 20 nghìn (tức −20) vì ứng tiền mua truyện, rồi mẹ xóa giúp khoản nợ đó vì em rửa bát ngoan: phép tính (−20) − (−20) giải thích điều gì?'},
            {'place': 'home', 'q': 'Một chiếc máy bay đồ chơi đang bay ở độ cao 12 m, cứ mỗi giây hạ xuống 2 m (tức −2 m/giây): sau 5 giây nó ở độ cao nào?'},
            {'place': 'home', 'q': 'Khi tính nhanh 25 − (25 − 17) trên nháp ở nhà, nếu em phá ngoặc trước có dấu trừ thì kết quả ra ngay bao nhiêu mà chẳng cần tính trong ngoặc?'},
            {'place': 'road', 'q': 'Từ trạm xe buýt, xe đi tiếp về hướng trường 4 trạm (+4), rồi quay ngược lại gửi hàng 6 trạm (−6): vị trí cuối cùng của xe lệch bao nhiêu trạm so với điểm xuất phát?'},
            {'place': 'road', 'q': 'Thang máy siêu thị trên đường về đang ở tầng −2, đi lên 7 tầng rồi đi xuống 6 tầng: cuối cùng thang máy dừng ở tầng nào?'},
            {'place': 'road', 'q': 'Trời đang 18°C, một đợt gió mùa tràn về làm nhiệt độ giảm đều 3°C mỗi giờ (mỗi giờ −3°C): sau 7 giờ nhiệt độ ngoài đường giảm xuống bao nhiêu độ?'},
            {'place': 'school', 'q': 'Trong trò chơi Rung Chuông Vàng của lớp, mỗi câu sai bị trừ 4 điểm (−4): nếu một đội trả lời sai 3 câu liên tiếp, tổng điểm thay đổi bao nhiêu?'},
            {'place': 'school', 'q': 'Một bạn có x điểm sau vòng 1, vòng 2 bị trừ 8 điểm nên cuối cùng còn −3 điểm (x − 8 = −3): dùng quy tắc chuyển vế tìm xem vòng 1 bạn có mấy điểm?'},
            {'place': 'school', 'q': 'Nếu 4 bạn trong tổ mỗi bạn cầm một thẻ số âm rồi nhân cả 4 số lại với nhau, chưa cần nhân con số em đã biết ngay tích cuối cùng mang dấu gì chưa?'},
        ],
    },
    'G06T07': {
        'pilotLayout': True,
        'coreIdea': (
            'Phân số lớp 6 mở rộng tử và mẫu sang số nguyên âm (mẫu luôn khác 0) để biểu diễn các phần hụt, độ giảm mực nước '
            'hay bước lùi lẻ một cách chính xác. Chỉ cần giữ thói quen đưa mọi mẫu về số DƯƠNG, em có thể áp dụng trọn vẹn '
            '4 phép tính phân số, tìm phân số nghịch đảo và giải gọn hai bài toán cơ bản về phân số.'
        ),
        'imageWhy': (
            'Sơ đồ minh họa rõ quy trình biến đổi phân số có mẫu âm thành mẫu dương (đẩy dấu “−” lên tử) trước khi quy đồng, '
            'giúp em tránh ngay lỗi so sánh ngược dấu. Bên cạnh đó, mũi tên đảo chiều cho phân số nghịch đảo (giữ nguyên dấu âm) '
            'và khung 4 phép tính cộng/trừ/nhân/chia nối liền toàn bộ thao tác tính toán chỉ trong một trang nhìn.'
        ),
        'applications': {
            'math': [
                'Tập hợp số hữu tỉ Q (Lớp 7): Mọi phân số có tử và mẫu là số nguyên (mẫu ≠ 0) chính là định nghĩa của số hữu tỉ.',
                'Giải phương trình & Tìm x đi ngược: Kỹ năng đảo ngược phép tính cộng ↔ trừ, nhân ↔ chia với phân số âm giúp giải nhanh phương trình nhiều bước.',
                'Tỉ lệ thức & Hình học đồng dạng (Lớp 7–8): So sánh và tìm đại lượng ẩn bằng tính chất tích chéo a × d = b × c.',
                'Hóa học & Vật lý: Tính nồng độ phần khối lượng, tỉ lệ pha trộn dung dịch và biến thiên độ cao/vận tốc theo phân số.',
            ],
            'realWorld': [
                'Theo dõi mực nước sông hồ & thủy triều: Nước rút −3/4 m buổi sáng rồi dâng +1/2 m buổi chiều → tổng biến thiên là −1/4 m.',
                'Nấu ăn & Chia khẩu phần: Cần 2/3 cốc bột cho 1 mẻ bánh, nếu làm 3/2 mẻ bánh hoặc chia ngược công thức cho ít người hơn đều dùng nhân/chia phân số.',
                'Hoàn thành tiến độ công việc: Biết 2/5 quãng đường dài 14 km giúp tính ngay tổng chiều dài cả hành trình bằng phép chia 14 : (2/5).',
                'Âm nhạc (Trường độ nốt nhạc): Nốt móc đơn (1/8), nốt đen (1/4), nốt trắng (1/2) ghép thành ô nhịp 4/4 hoặc 3/4 đúng bằng cộng phân số.',
            ],
        },
        'takeaways': [
            'Luôn đẩy dấu trừ từ mẫu lên tử (ví dụ 3/(−4) = −3/4) để mọi mẫu số đều DƯƠNG trước khi quy đồng và so sánh.',
            'Hai phân số a/b = c/d khi và chỉ khi tích chéo bằng nhau (a × d = b × c).',
            'Cộng/trừ phải quy đồng mẫu dương chung; nhân tử với tử, mẫu với mẫu (rút gọn chéo); chia thì nhân với nghịch đảo và GIỮ NGUYÊN dấu của số chia.',
            'Tìm m/n của số a thì NHÂN (a × m/n); tìm số a biết m/n của nó bằng b thì CHIA (b : m/n); nhớ kết quả tìm x ở Lớp 6 có thể là số âm hoặc 0.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Chai sữa 1 lít ở nhà đã uống hết 3/5 chai, sau đó em rót thêm 1/4 lít vào bình riêng: lượng sữa còn lại trong chai là bao nhiêu lít?'},
            {'place': 'home', 'q': 'Công thức làm bánh kếp cần 3/4 cốc sữa cho 1 mẻ: nếu em chỉ muốn làm 2/3 mẻ bánh cho hai anh em ăn sáng thì cần bao nhiêu cốc sữa?'},
            {'place': 'home', 'q': 'Mực nước hồ cá mini ở nhà bốc hơi giảm −1/5 dm trong tuần, em châm thêm 3/10 dm nước mới: so với ban đầu mực nước tăng hay giảm bao nhiêu dm?'},
            {'place': 'home', 'q': 'Em đã đọc được 3/8 cuốn truyện yêu thích và thấy số trang đã đọc là 45 trang: làm phép tính gì để biết cả cuốn truyện dày bao nhiêu trang?'},
            {'place': 'road', 'q': 'Trên đường đi học, em đã đi được 2/5 quãng đường thì tới ngã tư cách nhà 600 m: cả quãng đường từ nhà đến trường dài bao nhiêu mét?'},
            {'place': 'road', 'q': 'Kim xăng xe máy của bố đang chỉ vạch 3/4 bình, đi cả tuần tiêu tốn 1/2 bình rồi đổ thêm 3/8 bình: lúc này bình xăng còn mấy phần?'},
            {'place': 'road', 'q': 'Trạm bơm thoát nước đường phố ghi mực nước cống hạ −2/3 m rồi mưa lớn làm dâng lại 5/6 m: mực nước cuối cùng cao hay thấp hơn mốc 0 bao nhiêu mét?'},
            {'place': 'school', 'q': 'Một tiết học ở trường dài 45 phút. Nếu cô giáo giảng bài mới mất 2/5 tiết và cho thực hành 1/3 tiết, còn lại bao nhiêu phần của tiết (và bao nhiêu phút) để tổng kết?'},
            {'place': 'school', 'q': 'Trong lớp có 18 bạn thích môn Toán, chiếm đúng 3/7 sĩ số lớp: sĩ số cả lớp là bao nhiêu bạn?'},
            {'place': 'school', 'q': 'Một bạn đố em: “Có số nào cộng thêm 1/3 rồi nhân với 2 lại ra đúng 0 không?”. Em sẽ giải ngược để tìm ra phân số âm nào?'},
        ],
    },
    'G06T08': {
        'pilotLayout': True,
        'coreIdea': (
            'Số thập phân âm mở rộng cách viết thập phân sang cả phần dưới 0, còn tỉ số phần trăm đưa mọi phần nhỏ lẻ '
            'về cùng “thước đo 100 phần” để em so sánh trong chớp mắt. Hiểu vững mối liên hệ giữa phân số – thập phân – phần trăm '
            'giúp em giải chuẩn xác cả bài toán giảm giá xuôi, tìm ngược giá gốc lẫn thuế VAT và lãi suất thực tế.'
        ),
        'imageWhy': (
            'Tam giác quy đổi hai chiều Phân số 3/4 ↔ Thập phân 0,75 ↔ Phần trăm 75% cho em thấy ba cách viết khác nhau '
            'chỉ là ba “bộ trang phục” của cùng một giá trị, để em chọn dạng tính nhanh nhất cho từng bài. '
            'Ngay bên cạnh, sơ đồ hai bài toán tìm giá trị phần trăm (nhân) và tìm ngược số gốc (chia) giúp em không bao giờ '
            'nhầm lẫn khi gặp bài “giảm 20% còn 160 nghìn, hỏi giá ban đầu”.'
        ),
        'applications': {
            'math': [
                'Thống kê & Biểu đồ hình quạt tròn (Lớp 6–7): Đổi tần số các nhóm sang tỉ số phần trăm để so sánh cơ cấu dữ liệu.',
                'Xác suất thực nghiệm: Biểu diễn tần số tương đối dưới dạng phần trăm (ví dụ 2/5 = 0,4 = 40%) cho dễ hình dung.',
                'Khoa học tự nhiên (Hóa – Sinh – Lý): Tính nồng độ phần trăm dung dịch (C%), hiệu suất máy và sai số đo lường.',
                'Ước lượng & Làm tròn số: Kiểm tra nhanh kết quả tính toán lớn xem có hợp lý hay bị lệch dấu phẩy không.',
            ],
            'realWorld': [
                'Mua sắm giảm giá & Khuyến mãi: Nhẩm ngay món đồ 240 nghìn giảm 25% còn 180 nghìn, và biết tăng 10% rồi giảm 10% thì giá cuối vẫn thấp hơn giá gốc!',
                'Hóa đơn siêu thị & Thuế VAT: Khi ăn uống hay mua đồ ghi “chưa gồm 10% VAT”, em nhân ngay với 1,10 để biết số tiền thực trả.',
                'Tiết kiệm ngân hàng: Biết tính tiền lãi sau 1 năm gửi tiết kiệm theo lãi suất phần trăm mỗi năm.',
                'Pin điện thoại & Dung lượng lưu trữ: Đọc nhanh 75% pin nghĩa là còn 3/4 lượng pin, hay tải xong 0,6 tệp tức là đã đạt 60%.',
            ],
        },
        'takeaways': [
            'Số thập phân âm áp dụng đúng quy tắc dấu số nguyên; so sánh hai số thập phân âm thì phần bỏ dấu lớn hơn lại nhỏ hơn (−3,2 < −1,5).',
            'Nhớ bộ đổi nhanh: 1/4 = 0,25 = 25%; 1/2 = 0,5 = 50%; 3/4 = 0,75 = 75%; muốn tính tỉ số của a và b phải đổi về cùng đơn vị trước.',
            'Giảm p% → Giá mới = Giá cũ × (100 − p) : 100; ngược lại tìm giá gốc sau giảm p% phải CHIA: Giá cũ = Giá mới : (100 − p) × 100.',
            'Tăng p% rồi giảm p% trên giá vừa tăng luôn ra kết quả THẤP HƠN giá gốc; thuế VAT +10% nhân 1,10; lãi 1 năm = Tiền gửi × Lãi suất.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Nhìn góc trên màn hình điện thoại hoặc máy tính bảng ở nhà (ví dụ pin còn 60% hoặc 75%): tỉ lệ đó viết thành phân số tối giản và số thập phân là bao nhiêu?'},
            {'place': 'home', 'q': 'Cầm một hộp sữa hoặc gói bánh trong bếp, đọc bảng dinh dưỡng ghi chất béo hay đường chiếm bao nhiêu %: nếu ăn nửa hộp thì lượng đó tương ứng tỉ lệ nào?'},
            {'place': 'home', 'q': 'Nếu em tiết kiệm được 500 nghìn tiền lì xì và gửi ngân hàng lãi suất 6%/năm, sau 1 năm em nhận thêm được bao nhiêu tiền lãi?'},
            {'place': 'home', 'q': 'Nhiệt kế điện tử đo ngoài ban công sáng sớm ở vùng núi là −1,5°C, đến trưa tăng thêm 4,2°C: nhiệt độ buổi trưa là bao nhiêu độ?'},
            {'place': 'road', 'q': 'Đi ngang cửa hàng giày trên đường đi học thấy biển “Giảm giá 20%, chỉ còn 320 nghìn”: em dùng phép chia nào để biết giá gốc ban đầu trước khi giảm?'},
            {'place': 'road', 'q': 'Trên đường về ghé nhà sách mua bộ truyện giá bìa 150 nghìn được giảm 10%, rồi cộng 10% thuế VAT lên giá sau giảm: cuối cùng em trả đúng 150 nghìn hay ít hơn?'},
            {'place': 'road', 'q': 'Quãng đường đi học dài 2 km, em đã đi bộ được 500 m: em đã hoàn thành bao nhiêu phần trăm quãng đường (nhớ đổi cùng đơn vị trước khi chia!)?'},
            {'place': 'school', 'q': 'Lớp em có 40 bạn, trong đó 30 bạn đạt điểm giỏi môn Toán: tỉ số phần trăm học sinh đạt điểm giỏi của lớp là bao nhiêu (viết thêm dạng phân số và thập phân)?'},
            {'place': 'school', 'q': 'Căng-tin trường tăng giá một hộp sữa từ 10 nghìn lên tăng 10%, tháng sau lại giảm 10% trên giá mới: giá cuối cùng là bao nhiêu nghìn đồng?'},
            {'place': 'school', 'q': 'Em làm bài kiểm tra trắc nghiệm đúng 17 trên 20 câu: em đạt bao nhiêu phần trăm số câu đúng?'},
        ],
    },
    'G06T09': {
        'pilotLayout': True,
        'coreIdea': (
            'Chu vi là chiều dài đường viền (hàng rào) bao quanh hình, còn diện tích là toàn bộ phần mặt phẳng (mặt đất) nằm bên trong. '
            'Với 5 công thức hình phẳng cốt lõi cùng kỹ thuật cắt hình hoặc trừ góc khuyết, em có thể tính chính xác diện tích, '
            'chu vi, số viên gạch lát nền và cả kích thước cho diện tích lớn nhất của nhiều mặt bằng thực tế.'
        ),
        'imageWhy': (
            'Hình sân chữ L 12 m × 8 m khuyết góc 4 m × 3 m cho em thấy ngay cách tính diện tích siêu nhanh bằng phép bù trừ '
            '12 × 8 − 4 × 3 = 84 m² mà không cần công thức mới. Đồng thời, đường bao màu nổi quanh viền (khi đẩy 2 cạnh lõm ra góc ngoài) '
            'giải thích trực quan một bất ngờ thú vị: khuyết một góc làm diện tích giảm đi 12 m², nhưng chu vi vẫn giữ nguyên (12 + 8) × 2 = 40 m!'
        ),
        'applications': {
            'math': [
                'Hình học không gian (Lớp 7–8): Diện tích đáy và chu vi đáy là thành phần bắt buộc để tính diện tích xung quanh và thể tích hình lăng trụ đứng, hình hộp chữ nhật.',
                'Đại số & Bài toán tối ưu: Bài toán “nửa chu vi cố định, tìm diện tích lớn nhất” là bước khởi đầu trực quan cho bất đẳng thức và cực trị bậc THCS.',
                'Đổi đơn vị đo diện tích: Rèn luyện chính xác quy đổi m² ↔ dm² ↔ cm² khi giải bài lát gạch, trồng cỏ.',
                'Vật lý & Kỹ thuật: Tính diện tích tiếp xúc mặt phẳng để xác định áp suất (p = F/S) hoặc diện tích tấm pin mặt trời.',
            ],
            'realWorld': [
                'Lát gạch sàn nhà & Sơn tường: Đo chiều dài, rộng phòng học hay phòng ngủ (kể cả góc khuyết hình chữ L) để tính đúng số viên gạch hoặc thùng sơn cần mua.',
                'Làm hàng rào khu vườn có cổng: Tính chu vi khu vườn rồi trừ chiều rộng cổng để đặt đúng số mét lưới rào, không thừa không thiếu.',
                'Thiết kế mảnh vườn hình chữ nhật rộng nhất: Với cùng một cuộn lưới rào cố định, làm vườn càng gần hình vuông thì diện tích trồng rau càng lớn.',
                'Thủ công & Thiết kế bảng hiệu: Cắt giấy màu hình thoi, hình bình hành, hình thang cân để trang trí báo tường hoặc làm diều đúng kích thước.',
            ],
        },
        'takeaways': [
            'Phân biệt rạch ròi: Chu vi = đường viền ngoài (m, cm); Diện tích = mặt phẳng bên trong (m², cm²). Hình bình hành dùng chiều cao vuông góc (S = a × h); hình thoi nhớ chia 2 (S = m × n : 2).',
            'Hình chữ L: Tính diện tích bằng cách cắt thành 2 hình chữ nhật hoặc lấy hình lớn trừ góc khuyết; còn chu vi hình khuyết 1 góc KHÔNG đổi so với hình chữ nhật lớn.',
            'Bài lát gạch & hàng rào: Đổi tất cả kích thước về CÙNG đơn vị trước khi tính Số viên gạch = S_nền : S_1 viên; hàng rào có cổng thì nhớ trừ độ rộng cổng.',
            'Biết chu vi hình chữ nhật luôn chia 2 ra NỬA CHU VI = dài + rộng; khi tổng (dài + rộng) cố định, hai cạnh càng gần nhau thì diện tích càng lớn.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Đếm số viên gạch vuông lát dọc chiều dài và chiều rộng nền phòng ngủ nhà em: biết cạnh một viên gạch (ví dụ 40 cm hay 60 cm), em ước lượng được diện tích phòng là bao nhiêu m² không?'},
            {'place': 'home', 'q': 'Nếu phòng khách nhà em có một góc cột hoặc cầu thang lấn vào tạo thành sàn hình chữ L, em sẽ đo những cạnh nào để tính diện tích sàn bằng cách trừ góc khuyết?'},
            {'place': 'home', 'q': 'Mẹ muốn mua dây đèn LED viền quanh mép khung gương hoặc khung tranh hình chữ nhật ở phòng khách: em cần tính chu vi hay diện tích?'},
            {'place': 'home', 'q': 'Nếu có 20 m lưới rào để quây một luống rau hình chữ nhật (cạnh là số tự nhiên theo mét, dài > rộng), em chọn dài và rộng bao nhiêu mét để luống rau rộng nhất?'},
            {'place': 'road', 'q': 'Quan sát một ô bồn hoa hình thoi hoặc hình bình hành ở công viên trên đường đi học: muốn tính diện tích trồng hoa, em cần đo hai đường chéo (hoặc đáy và chiều cao vuông góc) nào?'},
            {'place': 'road', 'q': 'Nhìn một mảnh đất góc phố hình chữ L được rào tôn xung quanh. Nếu người ta xây thêm cho đầy phần góc khuyết đó, chiều dài hàng rào tôn xung quanh có tăng thêm mét nào không?'},
            {'place': 'road', 'q': 'Thấy bác thợ đang lát vỉa hè bằng gạch vuông cạnh 30 cm trên một đoạn dài 9 m, rộng 1,5 m: em nhẩm xem cần khoảng bao nhiêu viên gạch?'},
            {'place': 'school', 'q': 'Nhìn mặt bảng xanh lớp học hình chữ nhật: muốn bọc nẹp nhôm quanh viền bảng thì tính chu vi, còn muốn sơn lại mặt bảng thì tính gì?'},
            {'place': 'school', 'q': 'Sân bóng rổ của trường có chu vi khoảng 86 m, chiều dài hơn chiều rộng 13 m: dùng công thức nửa chu vi và Tổng – Hiệu, em tính được dài và rộng sân bóng là bao nhiêu?'},
            {'place': 'school', 'q': 'Khi làm con diều hình thoi cho buổi ngoại khóa với hai thanh tre chéo dài 60 cm và 40 cm, em cần tối thiểu bao nhiêu cm² giấy dán mặt diều?'},
        ],
    },
    'G06T10': {
        'pilotLayout': True,
        'coreIdea': (
            'Tính đối xứng tạo nên vẻ cân đối hài hòa cho cả hình học lẫn thiên nhiên quanh em, gồm hai dạng rõ rệt: '
            'trục đối xứng (gấp đôi theo đường thẳng sao cho hai nửa chồng khít) và tâm đối xứng (quay nửa vòng 180° quanh điểm O '
            'sao cho hình trùng khít vị trí cũ). Nhiều hình chỉ có một trong hai loại, nên kiểm tra bằng cách gấp và quay trong đầu sẽ giúp em không bao giờ nhầm.'
        ),
        'imageWhy': (
            'Hình đặt cạnh nhau hai đối tượng rất hay bị học sinh nhầm nhất: hình chữ nhật có đúng 2 trục đối xứng '
            '(hai đường nét đứt đi qua trung điểm cạnh đối để gấp đôi, KHÔNG phải đường chéo) bên cạnh hình bình hành '
            'không có trục đối xứng nhưng có tâm đối xứng O (mũi tên quay 180° đưa mỗi đỉnh khớp vào đỉnh đối diện). '
            'So sánh trực diện như vậy giúp em tách bạch hẳn thao tác “gấp đôi” (trục) với thao tác “quay 180°” (tâm).'
        ),
        'applications': {
            'math': [
                'Hình học phẳng (Lớp 8): Nền tảng của phép đối xứng trục, đối xứng tâm và tính chất đường chéo của hình bình hành, hình chữ nhật, hình thoi, hình vuông.',
                'Hệ trục tọa độ & Đồ thị hàm số (Lớp 7–10): Công thức đổi dấu (a; b) → (−a; −b) qua gốc O(0; 0) là chìa khóa nhận biết hàm số lẻ có đồ thị đối xứng qua gốc tọa độ.',
                'Thiết kế & Cắt gấp hình: Chỉ cần vẽ một nửa (hoặc một phần tư) hình rồi lấy đối xứng là dựng được trọn vẹn hình cân đối hoàn hảo.',
                'Sinh học & Hóa học: Phân loại đối xứng hai bên của cơ thể động vật, đối xứng tỏa tròn của sao biển và cấu trúc đối xứng của tinh thể, phân tử.',
            ],
            'realWorld': [
                'Kiến trúc & Công trình biểu tượng: Chùa Một Cột, Văn Miếu, mái đình hay cầu dây văng đều dùng trục đối xứng để vừa vững chắc vừa đẹp mắt.',
                'Biển báo giao thông & Logo thương hiệu: Biển cấm đi ngược chiều (có cả trục và tâm), biển báo nguy hiểm tam giác đều (chỉ có trục) giúp tài xế nhận diện từ xa.',
                'Cánh quạt, chong chóng & La-zăng xe: Những vật quay đều quanh trục có tâm đối xứng giúp cân bằng lực, chạy êm không bị rung lắc.',
                'Nghệ thuật cắt giấy & Gấp hạc Origami: Gấp đôi tờ giấy rồi cắt theo nửa đường viền tạo ra bông hoa, cánh bướm hay chữ H đối xứng tăm tắp.',
            ],
        },
        'takeaways': [
            'Trục đối xứng = GẤP ĐÔI chồng khít: Hình chữ nhật (2 trục — không tính đường chéo), hình thoi (2 trục), hình vuông (4 trục), tam giác đều (3 trục), hình thang cân (1 trục), hình bình hành thường (0 trục).',
            'Tâm đối xứng = QUAY 180° quanh O chồng khít: Đoạn thẳng, hình bình hành, hình chữ nhật, hình thoi, hình vuông, hình tròn đều CÓ tâm; tam giác đều và hình thang cân KHÔNG có tâm.',
            'Trên lưới ô vuông tâm O(0; 0), ảnh đối xứng qua O của điểm (a; b) là (−a; −b) (đổi dấu cả hai số vì đảo ngược cả hai chiều ngang – dọc).',
            'Chữ cái in hoa chuẩn: Chỉ có trục (A, M, T, B, C, D, E...); Chỉ có tâm (N, S, Z); Có cả trục và tâm (H, I, O, X).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Nhìn chiếc cánh quạt trần (3 cánh hoặc 4 cánh) đang đứng yên trong nhà: loại nào có tâm đối xứng khi quay 180°, loại nào không?'},
            {'place': 'home', 'q': 'Cầm một tờ giấy A4 hình chữ nhật trên bàn học: thử gấp theo đường chéo xem hai góc có chồng khít không — điều đó chứng minh hình chữ nhật có mấy trục đối xứng?'},
            {'place': 'home', 'q': 'Quan sát mặt trước chiếc đồng hồ treo tường hoặc đĩa ăn hình tròn ở nhà. Nếu bỏ qua kim đồng hồ, hình tròn có bao nhiêu trục đối xứng và có tâm đối xứng không?'},
            {'place': 'home', 'q': 'Nhìn khuôn mặt em trong gương hoặc một chiếc lá cây ngoài ban công: đó là ví dụ quen thuộc của trục đối xứng hay tâm đối xứng?'},
            {'place': 'road', 'q': 'Trên đường đi học, nhìn biển báo “Cấm đi ngược chiều” (hình tròn đỏ có gạch trắng ngang ở giữa): biển này có trục đối xứng, tâm đối xứng hay cả hai?'},
            {'place': 'road', 'q': 'Quan sát biển báo nguy hiểm hình tam giác đều viền đỏ trên đường (bỏ qua hình vẽ nhỏ bên trong). Nếu quay ngược 180° thì biển có chồng khít vị trí cũ không?'},
            {'place': 'road', 'q': 'Nhìn logo các hãng xe hơi hay bảng hiệu cửa hàng dọc phố (ví dụ chữ H, chữ N, chữ S). Tìm một chữ cái chỉ có tâm đối xứng mà không có trục đối xứng!'},
            {'place': 'school', 'q': 'Viết tên em bằng chữ in hoa trên bảng nháp ở lớp: những chữ cái nào trong tên em có trục đối xứng dọc, chữ nào có tâm đối xứng?'},
            {'place': 'school', 'q': 'Quan sát chiếc thước ê-ke tam giác vuông của em và viên phấn/tẩy hình chữ nhật trong hộp bút: đồ vật nào có cả trục lẫn tâm đối xứng?'},
            {'place': 'school', 'q': 'Trên vở ô ly ở lớp, chọn chấm giao O làm tâm rồi đánh dấu một điểm cách O sang phải 3 ô, lên trên 2 ô: nếu quay 180° quanh O, điểm đối xứng của nó nằm ở vị trí nào?'},
        ],
    },
    'G06T11': {
        'pilotLayout': True,
        'coreIdea': (
            'Điểm, đường thẳng, tia và đoạn thẳng là bốn “viên gạch khởi đầu” của toàn bộ môn Hình học. '
            'Khi xác định đúng thứ tự ba điểm thẳng hàng và điểm nằm giữa, em sẽ dễ dàng cộng – trừ độ dài đoạn thẳng '
            'và xác định chính xác trung điểm M bằng đủ hai điều kiện: nằm giữa hai đầu mút và cách đều hai đầu mút.'
        ),
        'imageWhy': (
            'Hình vẽ đoạn thẳng AB có điểm M ở chính giữa với hai ký hiệu gạch bằng nhau nhấn mạnh điều kiện “kép” bắt buộc: '
            'M phải đồng thời nằm trên đoạn AB (nằm giữa A và B) VÀ thỏa MA = MB = AB : 2. '
            'Nhìn trực tiếp vào hình giúp em tránh ngay cái bẫy kinh điển: chỉ thấy MA = MB mà M nằm lệch lên trên tạo thành '
            'tam giác cân thì M tuyệt đối KHÔNG phải trung điểm đoạn AB.'
        ),
        'applications': {
            'math': [
                'Hình học phẳng THCS (Lớp 7–9): Trung điểm là nền tảng để dựng đường trung tuyến tam giác, đường trung trực của đoạn thẳng và đường trung bình.',
                'Hệ trục tọa độ & Vectơ (Lớp 10): Công thức tọa độ trung điểm M = (A + B) : 2 trên trục số mở rộng trực tiếp lên mặt phẳng Oxy và không gian Oxyz.',
                'Bài toán đếm tổ hợp: Đếm số đoạn thẳng hoặc số đường thẳng tạo bởi n điểm thẳng hàng hay không thẳng hàng.',
                'Vật lý (Trọng tâm & Đòn bẩy): Thanh thước đồng chất đặt lên điểm tựa ngay tại trung điểm sẽ giữ thăng bằng hoàn hảo.',
            ],
            'realWorld': [
                'Căng dây thẳng hàng trong xây dựng & trồng cây: Cắm hai cọc ở hai đầu rồi căng sợi dây thẳng giúp mọi hàng gạch hay gốc cây nằm đúng trên một đường thẳng.',
                'Treo khung tranh cân giữa bức tường: Đo chiều rộng tường AB rồi chia 2 để tìm đúng trung điểm M đóng đinh treo tranh không bị lệch.',
                'Chùm ánh sáng đèn pin & Tia laser: Có một điểm phát gốc O và chiếu thẳng mãi về một phía — hình ảnh sống động nhất của một tia.',
                'Hẹn gặp nhau công bằng trên cùng một con đường thẳng: Hai bạn ở hai điểm A và B chọn tiệm sách ngay trung điểm M để quãng đường đi của cả hai bằng nhau.',
            ],
        },
        'takeaways': [
            'Ba điểm thẳng hàng có duy nhất một điểm nằm giữa; hai tia đối nhau bắt buộc phải có CÙNG GỐC (ví dụ MA và MB, KHÔNG phải AB và BA).',
            'Nếu điểm M nằm giữa A và B thì AM + MB = AB; trên cùng tia Ox, nếu OM < ON thì M nằm giữa O và N nên MN = ON − OM.',
            'Để M là trung điểm đoạn AB phải có ĐỦ 2 ĐIỀU KIỆN: (1) M nằm giữa A và B (AM + MB = AB) và (2) MA = MB = AB : 2.',
            'Trên trục số: Biết hai đầu mút A, B → M = (A + B) : 2; biết trung điểm M và đầu mút A → B = 2 × M − A (cẩn thận dấu khi A âm).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Muốn đóng đinh treo chiếc đồng hồ vào chính giữa bức tường rộng 3,6 m ở phòng khách, em đo từ mép tường vào bao nhiêu mét để tìm đúng trung điểm?'},
            {'place': 'home', 'q': 'Bật chiếc đèn pin ở nhà chiếu thẳng lên tường trong phòng tối: chùm sáng đó minh họa hình ảnh của đoạn thẳng, đường thẳng hay tia — gốc của nó ở đâu?'},
            {'place': 'home', 'q': 'Cắt một sợi dây gói quà dài 48 cm, em muốn chia đôi thành hai đoạn bằng nhau mà không có thước đo: em gấp sợi dây thế nào để tìm đúng trung điểm?'},
            {'place': 'home', 'q': 'Đặt chiếc thước kẻ dài 30 cm lên đầu ngón tay trỏ sao cho thước thăng bằng không đổ: ngón tay em đang đặt ở vạch số mấy (trung điểm)?'},
            {'place': 'road', 'q': 'Trên con đường thẳng từ nhà (A) đến trường (B) dài 1 200 m có tiệm bánh (M) nằm giữa, cách nhà 450 m: quãng đường từ tiệm bánh đến trường dài bao nhiêu mét?'},
            {'place': 'road', 'q': 'Em và bạn thân sống trên cùng một đoạn phố thẳng cách nhau 800 m: hai bạn muốn chọn một quán nước nằm chính giữa để đi quãng đường bằng nhau thì quán cách mỗi nhà bao xa?'},
            {'place': 'road', 'q': 'Khi đứng ở vạch dừng đèn đỏ M giữa đoạn đường thẳng AB, hướng đi tiếp về trường (tia MB) và hướng quay ngược về nhà (tia MA) gọi là hai tia gì?'},
            {'place': 'school', 'q': 'Khi xếp hàng thể dục ở sân trường, thầy hô “nhìn thẳng trước mặt”: thầy đang áp dụng khái niệm ba điểm (và nhiều điểm) như thế nào?'},
            {'place': 'school', 'q': 'Đoạn thước kẻ 20 cm của em có đầu A ở vạch 2 cm và đầu B ở vạch 16 cm: trung điểm của đoạn AB nằm ngay vạch bao nhiêu cm?'},
            {'place': 'school', 'q': 'Một bạn vẽ điểm M nằm phía trên đoạn thẳng AB sao cho MA = MB = 5 cm rồi bảo M là trung điểm AB. Em chỉ ra ngay bạn đang thiếu điều kiện nào?'},
        ],
    },
    'G06T12': {
        'pilotLayout': True,
        'coreIdea': (
            'Góc đo độ mở giữa hai tia chung gốc — từ góc nhọn hẹp hơn góc tờ giấy, góc vuông đúng 90°, góc tù mở rộng hơn 90° '
            'cho tới góc bẹt thẳng hàng 180°. Khi làm chủ cách đặt thước đo góc không đọc nhầm thang, tính chất hai góc kề bù '
            'tổng 180° và góc đồng vị nhận biết hai đường song song, em đã sẵn sàng chinh phục Hình học THCS.'
        ),
        'imageWhy': (
            'Hàng 4 góc chuẩn (nhọn, vuông, tù, bẹt) giúp mắt em “thuộc lòng” ngay độ mở ước lượng để không bao giờ đọc nhầm '
            'thang trong với thang ngoài trên thước đo góc (như nhầm góc nhọn 55° thành 125°). '
            'Ngay bên cạnh, hình hai góc kề bù ghép khít trên một đường thẳng cho thấy trực quan vì sao tổng số đo của chúng '
            'luôn bằng đúng góc bẹt 180° — chỉ cần biết một góc là trừ ngay ra góc kia.'
        ),
        'applications': {
            'math': [
                'Hình học lớp 7: Nền tảng trực tiếp cho hai góc đối đỉnh, góc so le trong, góc đồng vị, dấu hiệu hai đường thẳng song song và tổng 3 góc tam giác bằng 180°.',
                'Biểu đồ hình quạt tròn: Chia vòng tròn 360° theo tỉ lệ góc tương ứng với tỉ số phần trăm của từng nhóm dữ liệu.',
                'Vật lý (Quang học & Cơ học): Định luật phản xạ ánh sáng (góc tới = góc phản xạ) và tính góc nghiêng mặt phẳng nghiêng.',
                'Lập trình Robot & Game (Scratch, Python): Ra lệnh cho nhân vật xoay trái/phải đúng số độ (90° để rẽ vuông góc, 180° để quay đầu).',
            ],
            'realWorld': [
                'Đọc đồng hồ kim: Hai kim lúc 3 giờ tạo góc vuông 90°, lúc 6 giờ tạo góc bẹt 180°, lúc 2 giờ tạo góc nhọn 60°.',
                'Xây dựng & Thiết kế dốc xe lăn, cầu thang: Đo đúng góc nghiêng đảm bảo an toàn, còn các mép tường luôn dựng góc vuông 90° để nhà đứng vững.',
                'Thể thao (Bóng đá, Bida, Cầu lông): Chọn góc sút hay góc đánh bật tường chuẩn xác giúp bóng đi đúng mục tiêu.',
                'Hàng hải & Hàng không: Phi công và thủy thủ dùng la bàn chia 360° để xác định hướng bay, hướng tàu đi chính xác từng độ.',
            ],
        },
        'takeaways': [
            '4 loại góc chuẩn: Nhọn (0° < α < 90°), Vuông (90°), Tù (90° < α < 180°), Bẹt (180°).',
            'Đo góc 3 bước: Đặt tâm thước trùng ĐỈNH → một cạnh trùng vạch 0° → đọc cạnh kia theo ĐÚNG thang xuất phát từ 0° đó và tự kiểm bằng mắt (nhọn < 90°, tù > 90°).',
            'Hai góc kề bù luôn có tổng bằng 180° (góc còn lại = 180° − góc đã biết); chia góc bẹt theo tỉ lệ dùng bài toán Tổng – Tỉ với tổng 180°.',
            'Góc đồng vị (hình chữ F): Hai đường thẳng song song ⇒ hai góc đồng vị bằng nhau; ngược lại, có một cặp góc đồng vị bằng nhau ĐỦ kết luận hai đường thẳng song song.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Nhìn đồng hồ treo tường ở nhà lúc 3 giờ đúng, 4 giờ đúng và 6 giờ đúng: kim giờ và kim phút lần lượt tạo ra loại góc nào (nhọn, vuông, tù hay bẹt)?'},
            {'place': 'home', 'q': 'Mở cánh cửa phòng em hé nhỏ, mở nửa chừng vuông góc tường và mở rộng hơn nữa. Em đang tạo ra lần lượt những loại góc nào với khung cửa?'},
            {'place': 'home', 'q': 'Gập màn hình laptop hoặc nắp hộp đồ chơi lên một góc 115° so với mặt bàn: góc kề bù phía sau bản lề giữa nắp và mặt bàn có số đo bao nhiêu độ?'},
            {'place': 'home', 'q': 'Mở chiếc kéo cắt giấy trên bàn học. Khi hai lưỡi kéo mở góc 40°, góc kề bù nằm ngay bên cạnh khớp xoay bằng bao nhiêu độ?'},
            {'place': 'road', 'q': 'Trên đường đi học đi qua ngã tư vuông góc và một ngã ba rẽ chếch: góc rẽ ở mỗi giao lộ đó là góc vuông, góc nhọn hay góc tù?'},
            {'place': 'road', 'q': 'Nhìn thanh chắn tàu hỏa hoặc barie gửi xe đang nâng lên tạo với mặt đường ngang góc 65°: góc tù kề bù phía bên kia giữa thanh chắn và mặt đường là bao nhiêu độ?'},
            {'place': 'road', 'q': 'Quan sát hai mép vỉa hè song song hai bên con đường thẳng và một vạch kẻ đường chéo cắt ngang qua chúng. Em có nhìn ra cặp góc đồng vị hình chữ F bằng nhau không?'},
            {'place': 'school', 'q': 'Đặt thước đo góc lên góc tờ giấy vở hoặc góc ê-ke ở lớp: nếu cạnh thứ hai đi qua vạch ghi cả 60 và 120 nhưng mắt thấy góc hẹp hơn góc vuông, số đo đúng là bao nhiêu?'},
            {'place': 'school', 'q': 'Mở chiếc compa trong hộp bút một góc 35° để vẽ đường tròn: đó là loại góc gì, và nếu mở gấp 3 lần lên 105° thì chuyển thành loại góc nào?'},
            {'place': 'school', 'q': 'Nhìn các dòng kẻ ngang song song trên trang vở ô ly khi em kẻ một đường thẳng nghiêng cắt chéo qua chúng: các góc đồng vị tạo ra tại từng dòng kẻ có bằng nhau không?'},
        ],
    },
    'G06T13': {
        'pilotLayout': True,
        'coreIdea': (
            'Thống kê giúp em biến những con số rời rạc từ khảo sát thành bảng tần số và biểu đồ dễ hiểu chỉ trong vài giây. '
            'Biết phân biệt dữ liệu số – dữ liệu chữ, lọc điểm bất hợp lý, đọc đúng chú giải biểu đồ tranh/cột kép '
            'và tôn trọng phạm vi mẫu sẽ giúp em rút ra kết luận sắc bén, trung thực từ mọi bảng số liệu.'
        ),
        'imageWhy': (
            'Biểu đồ cột kép đặt hai cột khác màu đứng sát cạnh nhau cho từng hạng mục giúp em so sánh ngay sự chênh lệch '
            'giữa hai nhóm (như Nam – Nữ hay Học kỳ 1 – Học kỳ 2) mà không cần dò từng con số rời. '
            'Bảng tần số đặt liền kề minh họa rõ cách cộng nhanh tổng số liệu và lấy tổng trừ các nhóm đã biết '
            'để tìm ra chính xác ô dữ liệu bị thiếu.'
        ),
        'applications': {
            'math': [
                'Thống kê lớp 7–9: Bước đệm trực tiếp cho biểu đồ đoạn thẳng, biểu đồ hình quạt tròn, số trung bình cộng, trung vị và mốt.',
                'Xác suất thực nghiệm (ngay chủ đề tiếp theo): Dữ liệu tần số ghi lại từ bảng kiểm đếm chính là đầu vào để tính xác suất thực nghiệm k/n.',
                'Tỉ số phần trăm: Tính cơ cấu phần trăm của từng nhóm dữ liệu so với tổng thể.',
                'Khoa học dữ liệu & Tin học (Excel, Google Sheets): Làm sạch dữ liệu lỗi (data cleaning) và trực quan hóa dữ liệu bằng biểu đồ.',
            ],
            'realWorld': [
                'Theo dõi hóa đơn điện, nước hằng tháng của gia đình: Biểu đồ cột kép so sánh tiền điện năm nay với năm ngoái để thấy tháng nào dùng tăng vọt.',
                'Báo cáo doanh số cửa hàng & Dự báo thời tiết: Biểu đồ cột nhiệt độ/lượng mưa giúp người xem nắm xu hướng cả tuần chỉ bằng một cái liếc mắt.',
                'Quản lý học tập cá nhân: Lập bảng điểm các môn giữa Học kỳ 1 và Học kỳ 2 bằng biểu đồ cột kép để nhận ra môn nào tiến bộ, môn nào cần ôn thêm.',
                'Đọc tin tức & Quảng cáo có tư duy phản biện: Kiểm tra xem một khảo sát nhỏ chỉ hỏi 10 người có đủ cơ sở kết luận cho cả thành phố hay không.',
            ],
        },
        'takeaways': [
            'Phân biệt dữ liệu SỐ (chiều cao, điểm số, số lượng) và dữ liệu CHỮ/NHÃN (tên môn, màu sắc); luôn lọc bỏ dữ liệu sai định dạng hoặc phi thực tế (nhớ: số 0 vẫn hợp lý khi đếm, còn ô trống KHÔNG phải là 0).',
            'Khi đọc biểu đồ tranh hoặc cột kép, bước đầu tiên luôn là đọc CHÚ GIẢI (1 biểu tượng = k vật; màu nào ứng với nhóm nào).',
            'Nhóm còn thiếu = Tổng − các nhóm đã biết; tỉ lệ phần trăm của một nhóm = (Số liệu nhóm đó : Tổng) × 100%.',
            'Tư duy phạm vi dữ liệu: Kết luận rút ra CHỈ ĐÚNG cho các nhóm có mặt trong bảng khảo sát — không được tự suy ra chắc chắn cho các nhóm ngoài bảng.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Xem lại hóa đơn tiền điện 3 tháng gần nhất của nhà em (hoặc hỏi bố mẹ). Nếu vẽ biểu đồ cột kép so với cùng 3 tháng năm ngoái, em sẽ nhìn ra xu hướng gì ngay?'},
            {'place': 'home', 'q': 'Lập nhanh bảng ghi số phút đọc sách và số phút xem màn hình của em từ thứ Hai đến Chủ nhật: đây là dữ liệu số hay dữ liệu chữ, và biểu đồ cột kép có hợp để so sánh không?'},
            {'place': 'home', 'q': 'Nếu em khảo sát món ăn sáng yêu thích của 4 người trong nhà, có ai ghi số “5” vào cột tên món ăn thì dữ liệu đó vi phạm tính hợp lý ở điểm nào?'},
            {'place': 'home', 'q': 'Trong tủ giày nhà em có tổng 16 đôi gồm giày thể thao, dép quai hậu và dép đi trong nhà: biết hai loại đầu có 6 đôi và 5 đôi, em tìm ngay được số đôi còn lại bằng cách nào?'},
            {'place': 'road', 'q': 'Đứng 2 phút trước cổng nhà hoặc ngã tư an toàn trên đường đi học, em kiểm đếm số xe đạp, xe máy, ô tô đi qua: nếu vẽ biểu đồ tranh với 1 hình = 2 chiếc thì 7 chiếc xe máy vẽ mấy hình?'},
            {'place': 'road', 'q': 'Trên bảng điện tử dự báo thời tiết dọc phố hiển thị nhiệt độ cao nhất và thấp nhất của 5 ngày tới: vì sao họ hay đặt hai cột sát nhau cho từng ngày?'},
            {'place': 'road', 'q': 'Một bảng quảng cáo ngoài đường ghi “9 trên 10 người dùng thử đều khen ngon” nhưng chỉ hỏi đúng 10 khách đầu tiên: theo bài học về phạm vi dữ liệu, em có nên tin cả thành phố đều thích không?'},
            {'place': 'school', 'q': 'Lớp em muốn so sánh số học sinh Nam và Nữ đăng ký 4 câu lạc bộ (Bóng đá, Mỹ thuật, Tiếng Anh, Cờ vua): biểu đồ nào giúp cả lớp nhìn ra sự khác biệt rõ nhất?'},
            {'place': 'school', 'q': 'Trong bảng khảo sát chiều cao của tổ em ghi: An 148 cm, Bình 152 cm, Chi 15 m, Dũng 145 cm — ô nào chắc chắn có dữ liệu bất hợp lý do gõ nhầm đơn vị?'},
            {'place': 'school', 'q': 'Biết tổng số sách quyên góp của 3 tổ là 90 quyển, Tổ 1 góp 28 quyển và Tổ 2 góp 35 quyển: em tính ngay Tổ 3 góp bao nhiêu quyển và chiếm bao nhiêu phần trăm tổng số?'},
        ],
    },
    'G06T14': {
        'pilotLayout': True,
        'coreIdea': (
            'Xác suất thực nghiệm (tần số tương đối) đo mức độ hay xảy ra của một sự kiện qua các lần thử thực tế bằng tỉ số '
            'P(A) = k / n. Dù không thể đoán chắc 100% kết quả của lượt thử ngẫu nhiên tiếp theo, xác suất thực nghiệm giúp em '
            'gộp dữ liệu nhiều đợt thử chuẩn xác và ước lượng đáng tin cậy khi lặp lại phép thử trên quy mô lớn.'
        ),
        'imageWhy': (
            'Vòng quay thử nghiệm chia các ô màu kết nối ngay hành động thực tế (quay n lần, đếm k lần trúng ô A) '
            'với công thức P(A) = k / n. Đặt ngay cạnh đó là hai công thức rất hay gặp trong bài toán ứng dụng: '
            'gộp hai đợt thử phải cộng tổng số lần xảy ra chia tổng số lần thử (k₁ + k₂)/(n₁ + n₂) (không lấy trung bình cộng!), '
            'và nhân N × P(A) để ước lượng kết quả khi thử nghiệm số lượng lớn.'
        ),
        'applications': {
            'math': [
                'Xác suất lý thuyết (Lớp 7–9): Khi số lần thử n càng lớn, xác suất thực nghiệm k/n tiến càng sát về xác suất lý thuyết.',
                'Thống kê & Tỉ lệ: Liên kết chặt giữa bảng tần số, rút gọn phân số tối giản và đổi sang phần trăm.',
                'Bài toán đại lượng không đổi: Kỹ thuật giải bài “cần thêm bao nhiêu lượt thành công liên tiếp để đạt tỉ lệ 1/2” rèn tư duy phương trình cực sắc.',
                'Khoa học & Trí tuệ nhân tạo (AI): Dự báo thời tiết, thử nghiệm thuốc y học và mô hình học máy đều dựa trên tần số tương đối từ dữ liệu lớn.',
            ],
            'realWorld': [
                'Kiểm tra chất lượng nhà máy: Lấy thử 200 bóng đèn thấy 4 bóng lỗi (P = 2%) để ước lượng ngay số bóng lỗi trong cả lô 10 000 bóng mà không phải phá hỏng hết.',
                'Thể thao & Luyện tập: Tính tỉ lệ ném bóng rổ trúng rổ (ví dụ 14/20 = 70%) qua nhiều buổi tập gộp lại để đánh giá phong độ thật sự.',
                'Trò chơi boardgame, xúc xắc & vòng quay may mắn: Hiểu rằng dù 3 lần trước vừa ra mặt sấp, lượt tung đồng xu tiếp theo vẫn không bị ép phải ra mặt ngửa.',
                'Dự báo lượng khách quán ăn hay tiệm sách: Dựa trên tỉ lệ khách mua từng món trong 100 lượt đầu để ước lượng nguyên liệu cần chuẩn bị cho 500 khách cuối tuần.',
            ],
        },
        'takeaways': [
            'Phân biệt rõ Phép thử nghiệm, Tập kết quả có thể và 3 loại sự kiện (Chắc chắn, Không thể, Có thể — “có thể” không có nghĩa là 50–50!).',
            'Xác suất thực nghiệm (tần số tương đối): P(A) = k / n (rút gọn phân số tối giản); khi gộp hai đợt thử phải tính P_gộp = (k₁ + k₂) / (n₁ + n₂), KHÔNG lấy trung bình cộng hai tỉ số.',
            'Lượt thử ngẫu nhiên kế tiếp mang tính độc lập (tỉ lệ quá khứ không bảo đảm chắc chắn cho 1 lượt tiếp theo), nhưng ước lượng trên N lượt lớn bằng N × P(A).',
            'Bài toán bổ sung lượt thành công liên tiếp để đạt tỉ lệ 1/2: Bám chặt vào SỐ LẦN KHÔNG THÀNH CÔNG (giữ nguyên không đổi) để tìm tổng lượt cần đạt.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Lấy một đồng xu ở nhà tung thử 20 lần và ghi số lần ra mặt ngửa: xác suất thực nghiệm của em có đúng y 1/2 không, và nếu tung thêm 20 lần nữa thì gộp hai đợt bằng công thức nào?'},
            {'place': 'home', 'q': 'Trong ngăn kéo có 6 đôi tất đen và 2 đôi tất trắng (nhắm mắt rút bừa 1 chiếc): sự kiện “rút được tất xanh lá” và “rút được tất trắng” thuộc loại sự kiện nào?'},
            {'place': 'home', 'q': 'Chơi cờ cá ngựa với em trai, gieo con xúc xắc 6 mặt 30 lần thấy ra mặt 6 đúng 5 lần: dựa vào tỉ lệ đó, ước lượng nếu gieo 120 lần sẽ ra mặt 6 khoảng bao nhiêu lần?'},
            {'place': 'home', 'q': 'Nếu 4 lần tung đồng xu liên tiếp ở nhà đều ra mặt ngửa, em trai bảo “lần thứ 5 chắc chắn phải ra mặt sấp để bù lại” — em giải thích sao để em trai hiểu quy tắc độc lập?'},
            {'place': 'road', 'q': 'Trong 10 buổi sáng đi học gần nhất, em gặp đèn đỏ ở ngã tư lớn 6 buổi: theo xác suất thực nghiệm, trong 25 buổi đi học của tháng này em dự kiến gặp đèn đỏ khoảng mấy buổi?'},
            {'place': 'road', 'q': 'Hôm qua em đứng chờ xe buýt 5 lần gặp 2 chuyến xe sơn màu xanh, hôm nay chờ 15 lần gặp 6 chuyến màu xanh: gộp cả hai ngày lại, tần số tương đối của xe màu xanh là bao nhiêu?'},
            {'place': 'road', 'q': 'Khi đi ngang máy gắp thú hay vòng quay trúng thưởng ở hội chợ có 1 ô trúng lớn trên 12 ô bằng nhau: việc “có thể trúng” có đồng nghĩa cơ hội thắng là 50–50 không?'},
            {'place': 'school', 'q': 'Trong giờ Thể dục, em ném bóng rổ 15 quả trúng 6 quả, bạn cùng nhóm ném 25 quả trúng 14 quả: gộp thành tích cả hai bạn, xác suất thực nghiệm ném trúng của nhóm là bao nhiêu?'},
            {'place': 'school', 'q': 'Ở lớp, em chơi vòng quay chia màu đã quay 24 lần và mới có 8 lần trúng ô đỏ: nếu các lượt tới đều trúng ô đỏ, cần thêm ít nhất mấy lượt để tỉ lệ trúng đỏ đạt đúng một nửa (1/2)?'},
            {'place': 'school', 'q': 'Cô giáo để trong hộp kín 5 thẻ tên môn Toán và 5 thẻ tên môn Văn để bốc thăm ôn tập: liệt kê tập kết quả có thể và thử bốc có hoàn lại 20 lần xem tần số tương đối là bao nhiêu!'},
        ],
    },
}
