"""Rich topic overviews for Grade 5 Math (14 topics: G05T01 through G05T14).

Aligned 100% with the 3-lesson structure of `deep_math_g5_v2.py` and matching
the pilot overview schema used in `deep_math_g6_v2.py`.
"""

GRADE5_OVERVIEWS = {
    'G05T01': {
        'pilotLayout': True,
        'coreIdea': (
            'Phân số và hỗn số giúp em chia đều và đo chính xác những phần “lẻ” nhỏ hơn hoặc lớn hơn 1 cái nguyên vẹn. '
            'Khi nắm vững quy đồng, rút gọn, bốn phép tính phân số và kỹ thuật “tua ngược cuốn phim” để đi ngược tìm số, '
            'em có thể ghép, tách hay chia sẻ mọi đại lượng một cách thật gọn gàng mà không bao giờ bị rối.'
        ),
        'imageWhy': (
            'Nhìn cặp thanh phân số trên hình: 3 phần trong 4 phần bằng nhau (3/4) có chiều dài bằng hệt 6 phần trong 8 phần (6/8) — '
            'chỉ cắt nhỏ từng miếng ra chứ lượng bánh KHÔNG ĐỔI, đó chính là bản chất của phân số tương đương, rút gọn và quy đồng. '
            'Còn hình hỗn số 1 và 2/3 đặt cạnh 5/3 cho em thấy ngay 1 thanh nguyên (3/3) ghép thêm 2/3 thanh nữa chính bằng 5/3, '
            'nên đổi hỗn số sang phân số chỉ là đếm tổng số miếng nhỏ cùng cỡ.'
        ),
        'applications': {
            'math': [
                'Toán 5 (ngay bài tiếp theo): Chuyển phân số thập phân và phân số thường (như 3/4 = 75/100) sang số thập phân để tính nhanh.',
                'Giải toán có lời văn & tỉ số: Nền tảng để giải các bài toán phân số của “phần còn lại”, bài tìm x đi ngược và đếm cặp phân số.',
                'Toán 6: Bước đệm trực tiếp sang chương Phân số mở rộng (cả phân số âm), hỗn số và rút gọn bằng ƯCLN, quy đồng bằng BCNN.',
                'Âm nhạc & Khoa học: Ký hiệu nhịp nhạc (nhịp 3/4, nốt đen 1/4, nốt móc đơn 1/8) và tỉ lệ pha chế nguyên liệu đều viết bằng phân số.',
            ],
            'realWorld': [
                'Nấu ăn & Làm bánh: Công thức hay ghi 1 và 1/2 cốc bột, 3/4 thìa đường — cần nhân đôi hay chia nửa công thức là phải dùng phép nhân, chia phân số ngay.',
                'Chia bánh & Hoa quả công bằng: Cắt bánh pizza làm 8 miếng rồi biết 6/8 chiếc bánh vẫn bằng 3/4 chiếc bánh để chia đều cho các bạn.',
                'Đo thời gian hằng ngày: Nửa giờ là 1/2 giờ, 15 phút là 1/4 giờ, 1 tiếng rưỡi viết gọn thành hỗn số 1 và 1/2 giờ.',
                'Thủ công & Cắt vải: Cắt băng giấy hay cuộn ruy-băng dài 2 và 1/2 m thành các đoạn bằng nhau dài 1/4 m để trang trí góc học tập.',
            ],
        },
        'takeaways': [
            'Nhân hoặc chia cả tử và mẫu với cùng một số khác 0 giữ nguyên giá trị phân số — dùng để rút gọn tối giản và quy đồng cùng mẫu trước khi cộng/trừ.',
            'Đổi hỗn số sang phân số: lấy phần nguyên × mẫu + tử làm tử mới; nhân phân số thì rút gọn chéo trước; chia phân số thì nhân đảo ngược phân số CHIA.',
            'Tuân thủ thứ tự phép tính (ngoặc → nhân/chia → cộng/trừ); khi gặp bài “đi ngược tìm số”, hãy đảo ngược từng phép tính từ cuối về đầu.',
            'Khi đếm cặp phân số cùng mẫu có tổng cho trước, đưa tổng về đúng mẫu đó rồi liệt kê tử nhỏ tăng dần (tử nhỏ < tử lớn); đọc kỹ phân số “của toàn thể” hay “của phần còn lại”.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Mở tủ lạnh xem hộp sữa tươi hoặc khay trứng: nếu nhà em đã dùng hết 3/8 khay trứng 8 quả, còn lại phân số nào và rút gọn được không?'},
            {'place': 'home', 'q': 'Lần tới cả nhà ăn bánh pizza hoặc dưa hấu cắt 8 miếng bằng nhau, em thử xem nếu mình ăn 2 miếng thì phân số đó tương đương với mấy phần tư chiếc bánh?'},
            {'place': 'home', 'q': 'Khi phụ bố mẹ pha nước chanh cần 1 và 1/2 quả chanh cho một bình, nếu muốn pha 2 bình cho khách thì cần tất cả bao nhiêu quả chanh?'},
            {'place': 'home', 'q': 'Em nhìn đồng hồ xem từ lúc ăn tối xong đến lúc đi ngủ kéo dài khoảng mấy phần giờ (ví dụ 1 và 3/4 giờ), rồi đổi thử ra phân số nhé!'},
            {'place': 'road', 'q': 'Trên đường từ nhà đến trường, điểm nào nằm đúng giữa đường (1/2 quãng đường) và điểm nào đánh dấu em đã đi được 3/4 quãng đường rồi?'},
            {'place': 'road', 'q': 'Quan sát vạch xăng hoặc vạch pin trên xe máy, xe đạp điện của bố mẹ: kim đang chỉ gần mốc 1/4, 1/2 hay 3/4 bình, và còn thiếu bao nhiêu phần nữa thì đầy?'},
            {'place': 'road', 'q': 'Khi đi qua tiệm bánh mì hoặc hàng trái cây, nếu 1/2 kg táo có 3 quả thì 1 và 1/2 kg táo sẽ có khoảng bao nhiêu quả giống vậy?'},
            {'place': 'school', 'q': 'Nhìn danh sách tổ của em hôm nay: số bạn nữ chiếm phân số nào của cả tổ, và em có rút gọn phân số đó về tối giản được không?'},
            {'place': 'school', 'q': 'Một tiết học kéo dài 35 phút, giờ ra chơi 15 phút: thử tính xem khi đồng hồ chạy được 3/5 tiết học thì đã trôi qua bao nhiêu phút rồi!'},
            {'place': 'school', 'q': 'Trong tiết Mỹ thuật, nếu cả bàn dùng chung 1 tờ giấy lớn mà nhóm em cắt lấy 1/3 tờ, nhóm bạn lấy tiếp 1/2 phần CÒN LẠI, liệu hai nhóm có phần giấy bằng nhau không?'},
        ],
    },
    'G05T02': {
        'pilotLayout': True,
        'coreIdea': (
            'Số thập phân là “cầu nối kỳ diệu” biến mọi phân số mẫu 10, 100, 1 000 thành cách viết một dòng siêu gọn có dấu phẩy ngăn cách phần nguyên và phần lẻ. '
            'Mỗi hàng bên phải dấu phẩy đều nhỏ hơn hàng liền trước đúng 10 lần, giúp em đọc, viết và đổi mọi số đo độ dài, khối lượng cực nhanh.'
        ),
        'imageWhy': (
            'Nhìn vào bảng giá trị hàng của số 24,307 trên hình: dấu phẩy đứng như chiếc “cột mốc” tách rõ phần nguyên 24 (2 chục, 4 đơn vị) bên trái '
            'với phần thập phân bên phải gồm hàng phần mười (3), hàng phần trăm (0) và hàng phần nghìn (7). '
            'Ô chữ số 0 ở hàng phần trăm được tô nổi để nhắc em rằng chữ số 0 giữ chỗ rất quan trọng — không được bỏ nó đi kẻo 7 phần nghìn bị tụt nhầm thành 7 phần trăm!'
        ),
        'applications': {
            'math': [
                'Toán 5 (các chương tiếp theo): Mọi phép so sánh, làm tròn và cộng, trừ, nhân, chia số thập phân đều dựa vào việc đọc đúng hàng của từng chữ số.',
                'Đo lường & Hình học: Viết gọn chiều dài, cân nặng, chu vi, diện tích (như 5,06 m hay 3,14) mà không cần ghi lắt nhắt nhiều đơn vị.',
                'Tỉ số phần trăm: Đổi nhanh giữa phân số, số thập phân và phần trăm (ví dụ 3/4 = 0,75 = 75%).',
                'Khoa học tự nhiên: Ghi chép chính xác nhiệt độ cơ thể (36,8 °C), chiều cao cây thí nghiệm hay khối lượng mẫu vật bằng cân điện tử.',
            ],
            'realWorld': [
                'Đi siêu thị & Cân hoa quả: Nhãn dán trên túi nho ghi 1,250 kg hay chai nước ghi 1,5 lít — hiểu đúng giá trị từng hàng giúp em biết ngay 1,250 kg là 1 kg 250 g.',
                'Đo chiều cao & Khám sức khỏe: Sổ sức khỏe ghi em cao 1,42 m (1 m 42 cm), nhiệt kế hiện 37,2 °C.',
                'Đọc bảng thành tích thể thao: Thời gian chạy 100 m tính đến hàng phần trăm giây (ví dụ 12,08 giây — lệch 0,01 giây cũng phân thắng bại!).',
                'Theo dõi quãng đường GPS: Bản đồ trên điện thoại báo khoảng cách từ nhà đến công viên là 2,35 km, tức 2 km 350 m.',
            ],
        },
        'takeaways': [
            'Dấu phẩy tách phần nguyên (bên trái) và phần thập phân (bên phải: phần mười, phần trăm, phần nghìn...); mỗi hàng gấp 10 lần hàng liền sau nó.',
            'Thêm hoặc bỏ chữ số 0 ở TẬN CÙNG bên phải phần thập phân không làm đổi giá trị (0,75 = 0,750), nhưng TUYỆT ĐỐI không bỏ chữ số 0 giữ chỗ ở giữa (0,07 ≠ 0,7).',
            'Muốn đổi phân số thường (mẫu 2, 4, 5, 8, 20, 25...) sang số thập phân, nhân cả tử và mẫu để đưa mẫu về 10, 100 hoặc 1 000.',
            'Khi viết số đo độ dài, khối lượng sang số thập phân, đếm đủ chữ số 0 của hệ số đổi (1 m = 100 cm → 2 chữ số sau dấu phẩy; 1 kg = 1 000 g → 3 chữ số sau dấu phẩy).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Em hãy xem mặt sau 3 chai nước hoặc hộp sữa trong nhà: dung tích hay khối lượng của chúng có viết bằng số thập phân như 1,5 lít hay 0,25 kg không?'},
            {'place': 'home', 'q': 'Dùng thước dây đo chiều cao của em bằng mét và xăng-ti-mét (ví dụ 1 m 45 cm), rồi viết gọn lại dưới dạng số thập phân theo đơn vị mét nhé!'},
            {'place': 'home', 'q': 'Khi bố mẹ cặp nhiệt kế điện tử (ví dụ 36,7 °C), chữ số 7 đứng ở hàng nào và nếu tăng thêm 3 phần mười độ nữa thì nhiệt kế chỉ bao nhiêu?'},
            {'place': 'home', 'q': 'Kiểm tra một gói đường hoặc túi gạo trong bếp nặng 500 g hay 250 g: viết số đo đó thành số thập phân theo đơn vị ki-lô-gam thì sẽ là bao nhiêu kg?'},
            {'place': 'road', 'q': 'Quan sát cột mốc cây số hoặc bảng chỉ đường trên phố (ví dụ “Cách trung tâm 3,5 km”): khoảng cách đó bằng bao nhiêu ki-lô-mét và bao nhiêu mét?'},
            {'place': 'road', 'q': 'Ghé ngang cửa hàng tiện lợi hoặc siêu thị, em thử tìm một nhãn cân điện tử ghi kiểu 0,450 kg: nếu bỏ chữ số 0 ở cuối thành 0,45 kg thì khối lượng có đổi không?'},
            {'place': 'road', 'q': 'Nhìn màn hình đồng hồ công-tơ-mét trên xe máy của bố mẹ (chữ số cuối thường khác màu biểu thị hàng phần mười km): sau 10 lần số đó tăng 1 nấc thì xe đã đi thêm mấy km?'},
            {'place': 'school', 'q': 'Dùng thước kẻ đo chiều dài chiếc bút chì của em (ví dụ 14 cm 6 mm): em hãy viết độ dài đó thành số thập phân theo đơn vị xăng-ti-mét và theo đơn vị đề-xi-mét!'},
            {'place': 'school', 'q': 'Nếu chiếc bàn học của em dài 1 m 20 cm và rộng 50 cm, em thử đổi cả hai kích thước sang mét dưới dạng số thập phân xem có chữ số 0 nào ở tận cùng bỏ gọn được không?'},
            {'place': 'school', 'q': 'Trong tiết Thể dục, cô giáo đo bật xa của một bạn là 1 m 8 cm — nếu viết nhầm thành 1,8 m thì thành tích của bạn ấy bị phóng đại lên thêm bao nhiêu xăng-ti-mét?'},
        ],
    },
    'G05T03': {
        'pilotLayout': True,
        'coreIdea': (
            'So sánh số thập phân luôn đi từ hàng lớn nhất (trái sang phải), không bao giờ nhìn số nào viết dài hơn mà vội kết luận. '
            'Còn làm tròn số giống như chọn vạch chia gần nhất trên thước kẻ để ước lượng nhanh và đọc số liệu thật gọn mắt.'
        ),
        'imageWhy': (
            'Nhìn tia số từ 4,3 đến 4,5 trên hình: khi viết thêm chữ số 0 để 4,4 thành 4,40, em thấy rõ ngay điểm 4,38 đứng BÊN TRÁI điểm 4,40 (nên 4,38 < 4,40) '
            'dù 4,38 có nhiều chữ số hơn. Bên cạnh đó, quy tắc làm tròn 0–4 (giữ nguyên) / 5–9 (tăng thêm 1) gắn ngay trên tia số cho em thấy '
            'số nào đứng gần mốc trên thì nhảy lên, đứng gần mốc dưới thì lùi về.'
        ),
        'applications': {
            'math': [
                'Ước lượng kết quả phép tính: Làm tròn nhanh số thập phân giúp em phát hiện ngay nếu lỡ đặt nhầm dấu phẩy trong phép cộng, trừ, nhân, chia.',
                'Tìm và đếm số thập phân trong khoảng: Biết cách thêm 0 để đưa về cùng hàng (như 3,50 đến 3,60) giúp liệt kê đủ mọi số nằm giữa.',
                'Thống kê & Xếp hạng: Sắp xếp điểm trung bình, chiều cao, thành tích theo thứ tự từ bé đến lớn hoặc lớn đến bé.',
                'Vật lý & Hóa học cấp THCS: Kết quả đo đạc và phép chia vô hạn luôn phải làm tròn đến 1 hoặc 2 chữ số thập phân theo yêu cầu.',
            ],
            'realWorld': [
                'Xếp huy chương thể thao: Trong bơi lội hay chạy ngắn, ai có thời gian NHỎ hơn (ví dụ 11,48 giây so với 11,5 giây) sẽ về đích trước và thắng cuộc!',
                'So sánh giá & Trọng lượng hàng hóa: Nhìn hai hộp bánh 0,38 kg và 0,4 kg trên kệ để biết ngay hộp 0,4 kg nặng hơn dù viết ngắn hơn.',
                'Đọc điểm kiểm tra & Tổng kết học kỳ: Điểm trung bình 8,75 làm tròn đến hàng phần mười thành 8,8 hay đến hàng đơn vị thành 9.',
                'Dự báo thời tiết & Bản đồ: Ứng dụng hay làm tròn khoảng cách 2,48 km thành “khoảng 2,5 km” hoặc lượng mưa 14,2 mm thành 14 mm để dễ nhớ.',
            ],
        },
        'takeaways': [
            'So sánh hai số thập phân: So phần nguyên trước; nếu bằng nhau thì so từng hàng phần thập phân từ trái sang phải (mẹo hay: thêm chữ số 0 ở cuối cho đều hàng rồi so).',
            'Số viết nhiều chữ số hơn KHÔNG có nghĩa là lớn hơn (ví dụ 4,38 < 4,4 vì 4,38 < 4,40).',
            'Làm tròn đến một hàng: CHỈ nhìn duy nhất chữ số ngay bên phải hàng đó — từ 0 đến 4 thì giữ nguyên, từ 5 đến 9 thì cộng thêm 1 (không làm tròn dây chuyền 2 lần!).',
            'Giữa hai số thập phân bất kỳ có vô số số thập phân; muốn đếm các số có 2 chữ số thập phân nằm hẳn giữa 3,5 và 3,6, đổi thành 3,50 và 3,60 rồi đếm từ 3,51 đến 3,59 (9 số).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'So sánh dung tích của hai chai nước hoặc chai dầu gội trong nhà (ví dụ 0,45 lít và 0,5 lít): chai nào chứa được nhiều hơn dù số viết ngắn hơn?'},
            {'place': 'home', 'q': 'Cân thử chiếc ba lô đi học của em trên cân điện tử (ví dụ 3,64 kg): nếu làm tròn đến hàng phần mười và đến hàng đơn vị thì em sẽ báo với bố mẹ con số nào?'},
            {'place': 'home', 'q': 'Ghi lại chiều cao (theo mét) của tất cả thành viên trong gia đình em rồi sắp xếp theo thứ tự từ thấp đến cao nhé!'},
            {'place': 'home', 'q': 'Nhìn nhiệt kế phòng hoặc nhiệt độ trên điện thoại hôm nay (ví dụ 28,6 °C): làm tròn đến số tự nhiên gần nhất là bao nhiêu độ?'},
            {'place': 'road', 'q': 'Trên đường đi học, em thử so sánh hai biển báo chỉ khoảng cách (ví dụ 1,25 km và 1,3 km) xem nơi nào ở gần vị trí em đứng hơn!'},
            {'place': 'road', 'q': 'Ở tiệm tạp hóa hay siêu thị, thấy hai gói bánh quy nặng 0,18 kg và 0,2 kg bằng giá tiền nhau — em chọn gói nào để được nhiều bánh hơn?'},
            {'place': 'road', 'q': 'Nếu ứng dụng bản đồ báo quãng đường từ nhà đến công viên là 2,448 km, làm tròn đến 1 chữ số thập phân là 2,4 km hay 2,5 km — em nhớ đừng làm tròn dây chuyền nhé!'},
            {'place': 'school', 'q': 'Trên chiếc thước kẻ của em, nhìn vào đoạn giữa vạch 5,2 cm và 5,3 cm: nếu chia đoạn đó thành 10 phần siêu nhỏ, em đọc tên được mấy số thập phân có 2 chữ số sau dấu phẩy nằm giữa?'},
            {'place': 'school', 'q': 'Trong giờ Thể dục chạy 60 m, bạn A chạy hết 10,85 giây còn bạn B chạy hết 10,9 giây: bạn nào chạy NHANH hơn và vì sao?'},
            {'place': 'school', 'q': 'Giả sử điểm trung bình môn của em là 9,46 điểm: làm tròn đến hàng phần mười được mấy điểm, còn làm tròn đến hàng đơn vị được mấy điểm?'},
        ],
    },
    'G05T04': {
        'pilotLayout': True,
        'coreIdea': (
            'Cộng và trừ số thập phân giống hệt cộng trừ số tự nhiên, chỉ cần nhớ một “luật vàng” duy nhất: đặt hai dấu phẩy thẳng tắp một cột '
            'để đúng hàng nào cộng trừ với hàng ấy. Khi biết ghép các cặp phần lẻ tròn 1 và ước lượng nhanh, em sẽ tính cực nhanh mà không bao giờ lệch dấu phẩy.'
        ),
        'imageWhy': (
            'Nhìn phép đặt tính 12,00 − 4,75 = 7,25 trên hình: số tự nhiên 12 được viết thêm “,00” để hai dấu phẩy thẳng tắp như một sợi dây dọi, '
            'tránh ngay lỗi đặt lệch số 12 thẳng đuôi 75. Bên cạnh đó, sơ đồ ghép cặp tròn 1 (như 0,25 + 0,75 = 1; 0,4 + 0,6 = 1) cho em thấy '
            'chỉ cần đổi chỗ và nhóm khéo léo là phép cộng dài biến thành tính nhẩm trong nháy mắt.'
        ),
        'applications': {
            'math': [
                'Tính chu vi các hình: Cộng độ dài các cạnh hình tam giác, hình thang, hình chữ nhật khi số đo là số thập phân.',
                'Giải toán tìm x & Bài toán có lời văn nhiều bước: Tính tổng lượng, phần còn lại hoặc hiệu giữa hai số đo sau khi đổi về cùng đơn vị.',
                'Toán 6: Nền tảng trực tiếp khi mở rộng sang cộng, trừ số thập phân âm và quy tắc bỏ dấu ngoặc có dấu trừ đằng trước.',
                'Kỹ năng tự kiểm tra: Kết hợp ước lượng phần nguyên và phép thử ngược (Hiệu + Số trừ = Số bị trừ) cho mọi dạng toán.',
            ],
            'realWorld': [
                'Tính tiền mua sắm & Tiền thối: Cộng nhiều món đồ trên hóa đơn (ví dụ 12,5 nghìn + 7,5 nghìn = 20 nghìn) và tính tiền thừa trả lại.',
                'Theo dõi chiều cao & Cân nặng: Lấy chiều cao năm nay (1,46 m) trừ chiều cao năm ngoái (1,39 m) để biết em đã cao thêm đúng 0,07 m (= 7 cm)!',
                'Đo nguyên liệu trong bếp: Bình nước có 2,5 lít, rót ra 0,45 lít và 0,35 lít thì nhẩm nhanh tổng đã rót là 0,8 lít, còn lại 1,7 lít.',
                'Tính tổng quãng đường chuyến đi: Cộng các chặng xe buýt, đi bộ (1,25 km + 3,4 km + 0,75 km) bằng cách ghép 1,25 + 0,75 = 2 km trước cho siêu nhanh.',
            ],
        },
        'takeaways': [
            'Quy tắc vàng đặt tính: Hai dấu phẩy PHẢI thẳng cột nhau; số tự nhiên hoặc số thiếu hàng thì viết thêm dấu phẩy và các chữ số 0 vào bên phải (12 = 12,00) rồi tính như số tự nhiên.',
            'Tính nhanh bằng cách ghép cặp phần lẻ tròn 1: 0,25 + 0,75 = 1; 0,4 + 0,6 = 1; 0,2 + 0,8 = 1; 0,125 + 0,875 = 1.',
            'Trừ một tổng: a − b − c = a − (b + c) — khi đưa hai số cùng bị trừ vào sau dấu trừ, bên trong ngoặc phải đổi thành dấu CỘNG.',
            'Luôn ước lượng nhanh bằng phần nguyên, kiểm tra cùng đơn vị đo và thử lại phép trừ bằng phép cộng ngược (Hiệu + Số trừ = Số bị trừ).',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Cầm hóa đơn đi siêu thị gần nhất của gia đình: em thử chọn 2 hoặc 3 món tính theo nghìn đồng (ví dụ 18,5 nghìn và 11,5 nghìn) rồi ghép cặp nhẩm tổng xem có khớp hóa đơn không!'},
            {'place': 'home', 'q': 'Đo chiều cao của em và của bố (hoặc mẹ) theo đơn vị mét (ví dụ 1,45 m và 1,68 m): em cần cao thêm đúng bao nhiêu mét nữa thì bằng bố mẹ?'},
            {'place': 'home', 'q': 'Trong bếp có chai nước 1,5 lít, nếu em rót đầy 2 cốc, mỗi cốc 0,25 lít, thì trong chai còn lại bao nhiêu lít nước?'},
            {'place': 'home', 'q': 'Đặt hai quyển sách dày khác nhau lên bàn, đo độ dày mỗi quyển bằng xăng-ti-mét (ví dụ 1,4 cm và 0,85 cm): xếp chồng lên nhau chúng dày bao nhiêu cm?'},
            {'place': 'road', 'q': 'Nếu từ nhà đến ngã tư đầu tiên dài 0,65 km, từ ngã tư đến trường dài thêm 1,35 km, em có nhẩm ngay ra tổng quãng đường nhờ cặp 0,65 + 0,35 = 1 không?'},
            {'place': 'road', 'q': 'Em cầm tờ 50 nghìn đồng đi mua cuốn truyện giá 24,5 nghìn và cây bút giá 5,5 nghìn: dùng mẹo a − (b + c) tính xem cô bán hàng phải thối lại bao nhiêu nghìn nhé!'},
            {'place': 'road', 'q': 'Nếu quãng đường đi học bằng đường chính dài 2,4 km, còn đi đường tắt dài 1,85 km, em tiết kiệm được bao nhiêu ki-lô-mét mỗi lượt đi?'},
            {'place': 'school', 'q': 'Đo chiều dài và chiều rộng quyển sách giáo khoa Toán 5 của em bằng xăng-ti-mét (có 1 chữ số thập phân) rồi cộng thử xem chu vi bìa sách dài bao nhiêu!'},
            {'place': 'school', 'q': 'Cuộn dây nhảy thể dục dài 2,5 m nhưng bị đứt mất 0,35 m: thử trừ nhanh xem sợi dây còn lại bao nhiêu mét và tự thử lại bằng phép cộng nhé!'},
            {'place': 'school', 'q': 'Nếu nhóm em nộp 3 túi giấy vụn nặng lần lượt 1,75 kg; 2,4 kg và 1,25 kg, em sẽ ghép hai túi nào trước để nhẩm tổng cân nặng trong 3 giây?'},
        ],
    },
    'G05T05': {
        'pilotLayout': True,
        'coreIdea': (
            'Nhân và chia số thập phân thực chất vẫn là nhân chia số tự nhiên, nhưng em làm chủ được “vị trí dấu phẩy” — '
            'biết đếm tổng chữ số phần thập phân khi nhân và dịch đều dấu phẩy ở cả hai số khi chia. '
            'Nắm thêm mẹo nhân/chia nhẩm với 10, 100, 0,1, 0,5, 0,25, em sẽ giải vèo vèo cả bài tìm x lẫn tìm số dư chính xác.'
        ),
        'imageWhy': (
            'Nhìn bên trái của hình với phép nhân 2,35 × 1,4: mũi tên đếm rõ 2 chữ số thập phân + 1 chữ số thập phân = 3 chữ số cần tách ở tích 3 290 → 3,290 = 3,29, '
            'nhắc em luôn tách dấu phẩy TRƯỚC rồi mới bỏ số 0 tận cùng. Nhìn bên phải: sơ đồ mũi tên dịch dấu phẩy sang phải khi nhân 10, 100 '
            'và sang trái khi nhân 0,1, 0,01 giúp em ghi nhớ quy tắc tính nhẩm mà không cần đặt tính dài dòng.'
        ),
        'applications': {
            'math': [
                'Hình học lớp 5: Tính chu vi, diện tích hình tròn (nhân với 3,14), diện tích tam giác, hình thang và thể tích hình hộp có cạnh thập phân.',
                'Chuyển động đều & Tỉ số phần trăm: Áp dụng trực tiếp phép nhân/chia số thập phân trong công thức s = v × t, v = s : t và tính phần trăm.',
                'Tìm x đi ngược & Tính thuận tiện: Dùng tính chất phân phối a × b + a × c = a × (b + c) và các cặp tròn (0,25 × 4 = 1; 0,125 × 8 = 1).',
                'Kiểm soát số dư thực tế: Tìm đúng số dư thập phân nhỏ hơn số chia bằng công thức Số dư = Số bị chia − Số chia × Thương.',
            ],
            'realWorld': [
                'Đi chợ tính tiền theo cân nặng: Mua 1,4 kg cam giá 23,5 nghìn/kg — đặt tính nhân số thập phân là biết ngay số tiền cần trả.',
                'Chia đều nước hoặc sữa vào cốc: Có bình 4,5 lít rót vào các cốc 0,75 lít thì chia 4,5 : 0,75 = 6 cốc gọn ơ (bằng 4 500 ml : 750 ml).',
                'Đổi đơn vị tiền tệ & Bản đồ: Quy đổi tiền nước ngoài hay tính chiều dài thực tế từ tỉ lệ bản đồ đều cần nhân chia số thập phân.',
                'Chia tiền quỹ nhóm: Nhóm 4 bạn cùng mua bộ đồ làm mô hình hết 55 nghìn đồng — chia 55 : 4 = 13,75 nghìn mỗi bạn.',
            ],
        },
        'takeaways': [
            'Nhân số thập phân: Nhân như số tự nhiên, đếm TỔNG số chữ số phần thập phân của cả hai thừa số rồi tách từ phải sang trái TRƯỚC khi bỏ chữ số 0 tận cùng.',
            'Nhẩm siêu tốc: Nhân 10, 100 → dịch phẩy sang PHẢI; nhân 0,1; 0,01 → dịch phẩy sang TRÁI; chia cho 0,5 = nhân 2; chia cho 0,25 = nhân 4.',
            'Chia cho số thập phân: Đếm số chữ số thập phân ở SỐ CHIA rồi dịch dấu phẩy của CẢ hai số sang phải bấy nhiêu hàng (thiếu thì thêm 0) để chia cho số tự nhiên.',
            'Tìm x đi ngược từ ngoài vào trong; khi tìm số dư của phép chia thập phân, luôn kiểm tra Số dư = Số bị chia − (Số chia × Thương) để bảo đảm số dư nhỏ hơn số chia.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Nếu 1 hộp sữa tươi loại nhỏ có dung tích 0,18 lít, em hãy nhẩm siêu nhanh xem một lốc 10 hộp và một thùng 100 hộp chứa bao nhiêu lít sữa!'},
            {'place': 'home', 'q': 'Mẹ mua 1,5 kg nho với giá 64 nghìn đồng mỗi ki-lô-gam: em hãy tính tổng số tiền mẹ phải trả mà không cần máy tính nhé!'},
            {'place': 'home', 'q': 'Nhà em có chai nước lọc 1,5 lít, muốn rót đầy vào các cốc 0,25 lít cho khách: dùng mẹo “chia cho 0,25 bằng nhân 4” xem rót được mấy cốc!'},
            {'place': 'home', 'q': 'Một thanh sô-cô-la dài 12,5 cm, em muốn bẻ thành các đoạn đều nhau dài 2 cm để chia cho các em: được tối đa mấy đoạn và còn dư đúng bao nhiêu xăng-ti-mét?'},
            {'place': 'road', 'q': 'Bố đổ 3,5 lít xăng với giá 22,4 nghìn đồng/lít (hoặc xem bảng giá xăng thật ở cây xăng gần nhà): em ước lượng rồi tính xem hết khoảng bao nhiêu tiền nhé!'},
            {'place': 'road', 'q': 'Mỗi bước chân của em dài khoảng 0,55 m: nếu đi 100 bước dọc vỉa hè tới trường thì em đã đi được bao nhiêu mét rồi?'},
            {'place': 'road', 'q': 'Trên phố có hàng bánh rán bán 4 chiếc hết 18 nghìn đồng: chia nhanh 18 : 4 để biết đúng giá mỗi chiếc bánh là bao nhiêu nghìn đồng!'},
            {'place': 'school', 'q': 'Một tập giấy kiểm tra dày 100 tờ đo được 1,2 cm: chia cho 100 bằng cách dịch dấu phẩy sang trái xem 1 tờ giấy mỏng bao nhiêu xăng-ti-mét!'},
            {'place': 'school', 'q': 'Cả tổ em có 8 bạn cùng góp tiền mua 1 quả bóng giá 92 nghìn đồng: mỗi bạn cần góp bao nhiêu nghìn đồng để vừa đủ?'},
            {'place': 'school', 'q': 'Nếu 1 quyển vở giá 7,5 nghìn đồng, em hãy dùng tính chất phân phối tính nhẩm tổng tiền mua 6 quyển vở Toán và 4 quyển vở Tiếng Việt cùng loại đó trong 3 giây!'},
        ],
    },
    'G05T06': {
        'pilotLayout': True,
        'coreIdea': (
            'Đơn vị độ dài chỉ đo một chiều nên mỗi bậc cách nhau 10 lần, nhưng diện tích đo mặt phẳng 2 chiều nên mỗi bậc nhảy tới 100 lần (10 × 10), '
            'còn thể tích đo không gian 3 chiều nên mỗi bậc nhảy tới 1 000 lần (10 × 10 × 10). '
            'Nhớ thêm hai “mốc vàng” 1 ha = 10 000 m² và 1 dm³ = 1 lít, em sẽ không bao giờ đổi nhầm giữa đất đai, phòng ở và nước trong bể!'
        ),
        'imageWhy': (
            'Nhìn hai cầu thang đổi đơn vị đặt song song trên hình: bậc diện tích ghi rõ “×100” ở từng nấc (và đặc biệt 1 ha nhảy 2 nấc sang m² thành 10 000 m²), '
            'còn bậc thể tích ghi rõ “×1 000” kèm hộp nước vuông cạnh 1 dm ghi “1 dm³ = 1 lít”. '
            'Đặt cạnh nhau như vậy giúp mắt em phân biệt ngay số mũ 2 ứng với 2 chữ số 0, số mũ 3 ứng với 3 chữ số 0 để không bao giờ trộn lẫn!'
        ),
        'applications': {
            'math': [
                'Hình học phẳng & Hình học không gian: Bắt buộc phải đổi mọi cạnh về cùng đơn vị rồi đổi kết quả diện tích (m², cm², ha) hay thể tích (m³, dm³, lít).',
                'Bài toán chia có dư (+1): Khi chia đất vào các khu hay đóng nước vào các thùng mà còn dư, phần dư vẫn cần thêm 1 khu/1 thùng mới.',
                'Ôn tập Tổng – Hiệu cho số đo: Biết đổi về cùng đơn vị trước khi áp dụng công thức Đoạn dài = (Tổng + Hiệu) : 2.',
                'Địa lý & Khoa học: Đọc diện tích rừng, công viên, nông trại bằng héc-ta (ha) hoặc km² và đo thể tích chất lỏng bằng lít, ml (= cm³).',
            ],
            'realWorld': [
                'Hóa đơn nước hằng tháng: Đồng hồ nước gia đình tính bằng “khối” (m³) — biết 1 m³ = 1 000 lít giúp em hình dung nhà mình dùng 15 m³ nước là tới 15 000 lít!',
                'Nuôi cá cảnh & Đong nước: Thùng nước hoặc bể cá có thể tích 60 dm³ nghĩa là chứa tối đa đúng 60 lít nước; chai nhỏ 500 ml đúng bằng 500 cm³.',
                'Đo diện tích sân bóng & Công viên: Một sân bóng đá tiêu chuẩn rộng gần 0,7 ha (khoảng 7 000 m²), còn một khu công viên lớn thường rộng vài ha.',
                'Lát gạch nền nhà: Phòng rộng 20 m² (= 200 000 cm²), mỗi viên gạch 50 cm × 50 cm rộng 2 500 cm² — đổi cùng đơn vị là tính ra ngay số viên gạch cần mua.',
            ],
        },
        'takeaways': [
            'Diện tích (mũ 2): Hai đơn vị liền kề (km² → ha → dam² → m² → dm² → cm² → mm²) hơn kém nhau 100 lần; mốc lớn cần thuộc lòng là 1 ha = 10 000 m² và 1 km² = 100 ha.',
            'Thể tích (mũ 3): Hai đơn vị liền kề (m³ → dm³ → cm³) hơn kém nhau 1 000 lần; mốc vàng đổi sang nước là 1 dm³ = 1 lít, 1 m³ = 1 000 lít và 1 cm³ = 1 ml.',
            'Đổi hỗn hợp sang số thập phân: Phần dm² chiếm 2 chữ số sau dấu phẩy của m²; phần dm³ chiếm 3 chữ số sau dấu phẩy của m³ (thiếu thì thêm 0 giữ chỗ!).',
            'Trong bài toán đóng thùng/chia khu tìm số phần ÍT NHẤT: nếu phép chia còn dư (dù chỉ dư 1), bắt buộc cộng thêm 1 phần; với bài Tổng – Hiệu số đo phải đổi về cùng đơn vị trước.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Cầm chai nước ngọt 500 ml hoặc hộp sữa 1 lít trong tủ lạnh: em hãy nói ngay thể tích bên trong chúng bằng bao nhiêu cm³ và bao nhiêu dm³!'},
            {'place': 'home', 'q': 'Hỏi bố mẹ xem hóa đơn tiền nước tháng vừa rồi nhà em dùng hết bao nhiêu m³ nước, rồi đổi ra xem tương đương với bao nhiêu nghìn lít nước nhé!'},
            {'place': 'home', 'q': 'Nhìn một viên gạch vuông lát nền phòng khách nhà em (ví dụ cạnh 60 cm → 3 600 cm²): diện tích viên gạch đó bằng bao nhiêu dm² và bao nhiêu m²?'},
            {'place': 'home', 'q': 'Nếu bình lọc nước nhà em chứa được 8,5 lít và mỗi chai mang đi dã ngoại đựng tối đa 1 lít, cần ÍT NHẤT bao nhiêu chai để đựng hết cả bình nước đó?'},
            {'place': 'road', 'q': 'Đi qua một công viên hay khu đô thị có bảng thông tin diện tích ghi bằng ha (ví dụ 2,5 ha): em hãy nhẩm ngay xem nơi đó rộng bao nhiêu mét vuông!'},
            {'place': 'road', 'q': 'Thấy chiếc xe bồn chở nước tưới cây trên đường ghi sức chứa 5 m³: chiếc xe đó đang chở bao nhiêu lít nước để tưới cho hàng cây xanh?'},
            {'place': 'road', 'q': 'Thử ước lượng một đoạn vỉa hè dài 10 m, rộng 2 m (20 m²): phải ghép bao nhiêu đoạn vỉa hè giống hệt thế mới rộng bằng 1 héc-ta (10 000 m²)?'},
            {'place': 'school', 'q': 'Phòng học của em rộng khoảng 48 m²: nếu muốn trải các tấm xốp vuông diện tích 1 m² hoặc 100 dm² thì cần đúng bao nhiêu tấm?'},
            {'place': 'school', 'q': 'Quan sát chiếc bình nước uống chung 20 lít đặt ở góc lớp: thể tích nước trong bình là bao nhiêu dm³ và bao nhiêu cm³?'},
            {'place': 'school', 'q': 'Sân trường em dài khoảng 50 m, rộng 40 m (2 000 m²): vậy sân trường bằng bao nhiêu phần của 1 héc-ta (ha)?'},
        ],
    },
    'G05T07': {
        'pilotLayout': True,
        'coreIdea': (
            'Tỉ số cho em biết mối quan hệ “mấy phần so với mấy phần” giữa hai đại lượng — giống như cắt chiếc bánh thành những miếng đều tăm tắp rồi chia phần. '
            'Chỉ cần vẽ sơ đồ đoạn thẳng là em nhìn thấy ngay tổng số phần (bài Tổng – Tỉ), phần chênh lệch (bài Hiệu – Tỉ) hay tổng ngày công (tỉ lệ nghịch) để giải gọn gàng!'
        ),
        'imageWhy': (
            'Nhìn hai sơ đồ đoạn thẳng trên hình: ở bài Tổng – Tỉ, hai đoạn thẳng xếp cạnh nhau gồm các khúc bằng nhau (ví dụ 2 khúc và 3 khúc) '
            'nên em thấy ngay cả hai cộng lại bằng 5 khúc ứng với Tổng; còn ở bài Hiệu – Tỉ, đoạn dài thừa ra đúng 3 khúc so với đoạn ngắn ứng ngay với Hiệu. '
            'Chính hình ảnh “đếm khúc bằng nhau” này giúp em không bao giờ nhầm giữa chia cho tổng số phần với chia cho hiệu số phần!'
        ),
        'applications': {
            'math': [
                'Giải toán có lời văn lớp 5: Xử lý trọn vẹn bài toán tuổi (hiệu số tuổi không đổi!), bài chia quà, bài thêm/bớt một đại lượng và đếm cặp số theo tỉ số.',
                'Hình học: Tìm chiều dài, chiều rộng hình chữ nhật hoặc hai đáy hình thang khi biết chu vi/diện tích kèm tỉ số giữa hai kích thước.',
                'Tỉ lệ thuận & Tỉ lệ nghịch: Rút về đơn vị và dùng công thức Tổng ngày công = Số người × Số ngày khi số người tăng thì thời gian làm giảm.',
                'Toán 6–7: Nền tảng trực tiếp cho bài toán tỉ số, tỉ lệ xích bản đồ và dãy tỉ số bằng nhau ở THCS.',
            ],
            'realWorld': [
                'Pha chế đồ uống & Nấu ăn: Pha siro theo tỉ lệ 1 phần siro : 4 phần nước, hoặc nấu cơm theo tỉ lệ gạo : nước để lúc nào cũng ngon đều vị.',
                'Phân công dọn dẹp & Làm việc nhóm: 4 bạn trực nhật mất 20 phút thì 8 bạn cùng làm (cùng năng suất) chỉ mất một nửa thời gian là 10 phút!',
                'Đọc bản đồ & Mô hình đồ chơi: Xe ô tô mô hình tỉ lệ 1 : 50 nghĩa là chiều dài thật gấp đúng 50 lần chiều dài chiếc xe đồ chơi.',
                'So sánh tuổi trong gia đình: Mẹ luôn hơn em một số tuổi không đổi suốt cả đời — dựa vào đó em tính được mấy năm nữa tuổi mẹ gấp 3 hay gấp 2 lần tuổi em.',
            ],
        },
        'takeaways': [
            'Bài toán Tổng – Tỉ: Vẽ sơ đồ → Tính TỔNG số phần bằng nhau → Tìm giá trị 1 phần = Tổng : Tổng số phần → Nhân số phần từng đại lượng.',
            'Bài toán Hiệu – Tỉ: Tính HIỆU số phần bằng nhau → Giá trị 1 phần = Hiệu : Hiệu số phần; nhớ nhận diện tỉ số ẩn (“gấp 4 lần” là 4 : 1) và hiệu số tuổi KHÔNG ĐỔI theo thời gian.',
            'Đếm cặp số nguyên dương theo tỉ số a : b: Luôn rút gọn tỉ số về tối giản trước, rồi nhân cả hai số với k = 1, 2, 3... cho đến khi chạm giới hạn đề bài.',
            'Bài toán công việc (tỉ lệ nghịch): Nhiều người làm hơn thì thời gian NGẮN đi — luôn tính Tổng ngày công = Số người × Số ngày rồi chia cho số người mới.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Hỏi tuổi hiện tại của em và của bố (hoặc mẹ): hiệu số tuổi giữa hai người là bao nhiêu, và hiệu số đó có thay đổi sau 10 năm nữa không?'},
            {'place': 'home', 'q': 'Khi pha nước cam đường với tỉ số 1 phần nước cốt : 3 phần nước lọc, nếu em muốn pha đầy bình 800 ml thì cần bao nhiêu ml nước cốt và bao nhiêu ml nước lọc?'},
            {'place': 'home', 'q': 'Trên giá sách nhà em có sách truyện và sách học tập: thử đếm xem tỉ số giữa hai loại sách đang gần với 1 : 2, 2 : 3 hay 1 : 1 nhé!'},
            {'place': 'home', 'q': 'Nếu một mình em xếp gọn cả phòng đồ chơi mất 30 phút, theo bài toán tỉ lệ nghịch thì rủ thêm 2 người em/bạn làm cùng sức sẽ xong trong mấy phút?'},
            {'place': 'road', 'q': 'Đứng chờ đèn đỏ 1 phút, em thử đếm số xe máy và số ô tô chạy qua rồi viết tỉ số gần đúng giữa xe máy và ô tô trên con đường đó!'},
            {'place': 'road', 'q': 'Quan sát một chiếc xe mô hình bày trong tủ kính ghi tỉ lệ 1 : 24: nếu chiếc mô hình dài 20 cm thì chiếc ô tô ngoài đời thật dài bao nhiêu mét?'},
            {'place': 'road', 'q': 'Một cửa hàng bán gói bánh lớn và gói bánh nhỏ có tổng giá 60 nghìn đồng, giá gói lớn gấp đôi gói nhỏ (tỉ số 2 : 1) — nhẩm nhanh giá từng gói nhé!'},
            {'place': 'school', 'q': 'Lớp em có tổng cộng bao nhiêu bạn, và tỉ số giữa số bạn nam với số bạn nữ trong lớp (hoặc trong tổ) rút gọn thành bao nhiêu?'},
            {'place': 'school', 'q': 'Nếu 6 bạn trực nhật dọn sân lớp mất 12 phút, hôm nay có tới 9 bạn cùng làm (năng suất như nhau) thì dùng “tổng số phút công” tính xem mấy phút là xong sạch bong?'},
            {'place': 'school', 'q': 'Chiều dài và chiều rộng tấm bảng lớp em có tỉ số gần bằng 3 : 1 (hoặc 2 : 1): nếu biết tổng dài và rộng là 4 m thì em có tìm ngược ra từng cạnh không?'},
        ],
    },
    'G05T08': {
        'pilotLayout': True,
        'coreIdea': (
            'Tỉ số phần trăm (%) là cách đưa mọi tỉ số về chung một “mẫu số chuẩn là 100” để em nhìn một phát là biết ngay lớn hay bé (như 25% = 25/100 = 1/4). '
            'Bí quyết giải mọi bài toán phần trăm — từ giảm giá, tìm giá gốc đến pha dung dịch — là luôn xác định đúng đâu là toàn thể 100%!'
        ),
        'imageWhy': (
            'Nhìn lưới 100 ô vuông trên hình: 25 ô được tô màu nổi bật chiếm đúng 1/4 bảng lớn, cho em thấy bằng mắt mối liên hệ 25% = 25/100 = 1/4 = 0,25. '
            'Bên cạnh lưới 100 ô là sơ đồ 3 dạng tỉ số phần trăm đặt sát nhau để em phân biệt tức thì: tìm % (chia rồi ×100), tìm phần khi biết toàn thể (×p : 100), '
            'và tìm ngược toàn thể 100% khi mới biết một phần (: p × 100).'
        ),
        'applications': {
            'math': [
                'Ba dạng toán phần trăm cơ bản & Nâng cao: Xử lý gọn bài giảm giá, tăng giá, tìm giá niêm yết gốc và tăng giảm liên tiếp hai lần.',
                'Bài toán dung dịch & Hóa học sau này: Tính nồng độ % = (Lượng muối : Tổng dung dịch) × 100%, và mẹo giữ nguyên lượng muối khi đổ thêm nước lọc.',
                'Thống kê biểu đồ hình quạt tròn: Đọc và tính số lượng từng nhóm từ các mảnh quạt ghi theo phần trăm (tổng cả vòng tròn luôn là 100%).',
                'Tài chính cá nhân & Toán 6: Tính tiền lãi tiết kiệm ngân hàng, thuế VAT và chiết khấu mua hàng.',
            ],
            'realWorld': [
                'Săn giảm giá siêu thị & Nhà sách: Thấy biển “Giảm 20%” trên quyển truyện 100 nghìn, em biết ngay chỉ cần trả 80% tức 80 nghìn đồng!',
                'Pin điện thoại & Tải tệp máy tính: Biểu tượng pin 75% nghĩa là còn 3/4 dung lượng pin; thanh tải game chạy đến 50% là đã xong một nửa.',
                'Đọc thành phần dinh dưỡng & Quần áo: Mác áo ghi “80% cotton, 20% polyester” hay hộp nước ép ghi “100% nước cam nguyên chất”.',
                'Pha nước muối súc miệng: Hiểu nước muối sinh lý 0,9% nghĩa là trong 100 g dung dịch chỉ có 0,9 g muối tinh khiết pha với 99,1 g nước.',
            ],
        },
        'takeaways': [
            'Nhớ thuộc lòng các mốc đổi nhanh: 50% = 1/2 = 0,5; 25% = 1/4 = 0,25; 75% = 3/4 = 0,75; 20% = 1/5 = 0,2; 10% = 1/10 = 0,1.',
            'Luôn hỏi “Đề đã cho TOÀN THỂ (100%) chưa?”: Biết toàn thể tìm p% → lấy Toàn thể × p : 100; chưa biết toàn thể → lấy Giá trị phần : p × 100.',
            'Giảm p% thì còn lại (100 − p)% giá gốc; tìm GIÁ GỐC sau khi giảm p% phải chia cho (100 − p) rồi nhân 100 (tuyệt đối không cộng p% của giá mới!).',
            'Tăng 20% rồi giảm 20% KHÔNG hòa vốn (chỉ còn 96% giá gốc); bài nồng độ muối luôn chia cho TỔNG dung dịch (muối + nước), và đổ thêm nước lọc thì lượng muối không đổi.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Nhìn vào mức pin trên điện thoại hoặc máy tính bảng ở nhà ngay lúc này (ví dụ 60%): pin đã dùng hết bao nhiêu phần trăm và 60% rút gọn thành phân số nào?'},
            {'place': 'home', 'q': 'Kiểm tra nhãn mác sau cổ một chiếc áo của em xem ghi tỉ lệ vải bao nhiêu phần trăm cotton, bao nhiêu phần trăm sợi khác — cộng lại có đúng bằng 100% không?'},
            {'place': 'home', 'q': 'Nếu chai nước muối súc miệng ở nhà ghi nồng độ 0,9%, em thử đoán xem trong 1 000 g nước muối đó có bao nhiêu gam muối nhé!'},
            {'place': 'home', 'q': 'Em đang đọc một cuốn truyện dày 200 trang và đã đọc đến trang 50: em đã hoàn thành bao nhiêu phần trăm cuốn truyện và còn lại bao nhiêu phần trăm?'},
            {'place': 'road', 'q': 'Trên đường đi học, để ý biển quảng cáo “Sale 20%” hay “Giảm 30%” ở một cửa hàng: nếu một đôi giày niêm yết 300 nghìn đồng giảm 20% thì chỉ còn trả bao nhiêu?'},
            {'place': 'road', 'q': 'Thử thách siêu vui: thấy chiếc ba lô ghi “Đã giảm 20%, giá mới 240 nghìn” — đố em tính đúng giá gốc ban đầu là 300 nghìn chứ không phải 288 nghìn nhé!'},
            {'place': 'road', 'q': 'Giả sử một quán trà sữa tăng giá 10% vào dịp lễ rồi sau lễ giảm lại 10% — giá cuối cùng có quay về đúng giá ban đầu không hay rẻ hơn một chút?'},
            {'place': 'school', 'q': 'Nếu lớp em có 40 bạn và hôm nay có 10 bạn mặc áo khoác xanh, số bạn mặc áo khoác xanh chiếm bao nhiêu phần trăm cả lớp?'},
            {'place': 'school', 'q': 'Bài kiểm tra Toán có 20 câu và em làm đúng 18 câu: em đã đạt tỉ lệ đúng bao nhiêu phần trăm?'},
            {'place': 'school', 'q': 'Trong tiết Khoa học hoặc giờ ra chơi, nếu cả lớp biểu quyết 50% chọn đá bóng, 25% chọn cầu lông, còn lại chọn nhảy dây thì nhóm nhảy dây chiếm bao nhiêu phần trăm?'},
        ],
    },
    'G05T09': {
        'pilotLayout': True,
        'coreIdea': (
            'Mọi hình tam giác đều bằng đúng một nửa hình bình hành ghép từ hai tam giác giống hệt nó, nên diện tích luôn bằng đáy nhân chiều cao rồi chia 2: S = (a × h) : 2. '
            'Điều quan trọng nhất là chiều cao phải VUÔNG GÓC với đường thẳng chứa đáy — kể cả khi ở tam giác tù, đường cao rơi ra ngoài cạnh đáy!'
        ),
        'imageWhy': (
            'Hình vẽ đặt song song hai trường hợp cực dễ nhầm: tam giác nhọn có đường cao h nằm gọn bên trong, '
            'và tam giác tù có đường cao h hạ vuông góc xuống phần KÉO DÀI của cạnh đáy ở bên ngoài (nét đứt). '
            'Kèm ngay công thức S = (a × h) : 2 và ký hiệu góc vuông, hình nhắc em rằng dù chân đường cao nằm ngoài, cạnh đáy a dùng để tính VẪN CHỈ LÀ cạnh của tam giác!'
        ),
        'applications': {
            'math': [
                'Suy ngược tìm kích thước: Từ S = (a × h) : 2, nhân đôi diện tích trước (2 × S) để tìm đáy a = (2 × S) : h hoặc chiều cao h = (2 × S) : a.',
                'Chia nhỏ đa giác phức tạp: Mọi hình tứ giác, ngũ giác hay mảnh đất méo đều cắt được thành các tam giác để tính diện tích (kể cả kỹ thuật “trừ các tam giác vuông ở góc”).',
                'Tỉ số diện tích & Chung đáy: So sánh diện tích hai tam giác khi chung chiều cao hoặc chung đáy — vũ khí quen thuộc trong đề thi vào lớp 6.',
                'Kiến trúc & Vật lý: Tam giác là hình cứng vững nhất trong tự nhiên nên dùng làm khung cầu thép, giàn mái nhà và tháp truyền hình.',
            ],
            'realWorld': [
                'Biển báo giao thông hình tam giác: Tính diện tích tôn hoặc sơn phản quang cần dùng cho biển báo nguy hiểm dọc đường.',
                'Cắt cờ dây & Làm diều giấy: Tính lượng giấy màu cần mua khi cắt hàng chục lá cờ đuôi nheo tam giác trang trí lớp học.',
                'Thiết kế mái nhà chữ A & Lều cắm trại: Đo bề ngang mái (đáy) và chiều cao đỉnh mái để tính diện tích mặt tam giác ở hai đầu hồi.',
                'Bánh sandwich cắt chéo: Cắt đôi miếng bánh mì vuông theo đường chéo tạo ngay hai tam giác vuông có diện tích bằng đúng nửa miếng bánh ban đầu!',
            ],
        },
        'takeaways': [
            'Công thức diện tích tam giác (cùng đơn vị đo): S = (a × h) : 2; chiều cao h bắt buộc vuông góc với đường thẳng chứa đáy a (không bao giờ lấy cạnh bên nghiêng!).',
            'Với tam giác tù, đường cao có thể nằm ngoài tam giác trên phần đáy kéo dài — nhưng độ dài đáy a trong công thức CHỈ tính độ dài cạnh của tam giác, không cộng đoạn kéo dài.',
            'Công thức suy ngược: Muốn tìm đáy hoặc chiều cao, PHẢI NHÂN ĐÔI DIỆN TÍCH TRƯỚC: h = (2 × S) : a và a = (2 × S) : h.',
            'Kỹ thuật nâng cao: Giữ nguyên chiều cao thì diện tích tỉ lệ thuận với đáy; hai tam giác chung đáy đặt nhân tử chung a; tam giác nghiêng trong hình vuông/chữ nhật hãy lấy hình lớn trừ các tam giác vuông ở góc.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Cắt chéo một lát bánh mì sandwich hình vuông cạnh 10 cm thành hai miếng tam giác: em có nhẩm ngay ra diện tích mỗi miếng tam giác mà chẳng cần đo đường chéo không?'},
            {'place': 'home', 'q': 'Tìm một chiếc móc treo quần áo hình tam giác trong tủ đồ: đo thử thanh ngang (đáy) và khoảng vuông góc từ đỉnh móc xuống thanh ngang (chiều cao) để tính diện tích bên trong móc nhé!'},
            {'place': 'home', 'q': 'Nếu em gấp một tờ giấy hình chữ nhật kích thước 20 cm × 12 cm thành một lá cờ tam giác có chung đáy và chung chiều cao với tờ giấy, diện tích lá cờ bằng bao nhiêu?'},
            {'place': 'home', 'q': 'Quan sát đầu hồi mái nhà hoặc kệ góc tường hình tam giác trong nhà: thử chỉ xem cạnh nào là đáy và đường vuông góc ở đâu là chiều cao thật sự!'},
            {'place': 'road', 'q': 'Trên đường đi học, khi thấy một biển báo giao thông nguy hiểm hình tam giác (đáy khoảng 70 cm, cao khoảng 60 cm), em nhẩm thử diện tích mặt biển báo đó là bao nhiêu cm²!'},
            {'place': 'road', 'q': 'Nhìn lên giàn khung sắt của một cây cầu hoặc cột điện cao thế ven đường: vì sao các kỹ sư lại ghép rất nhiều hình tam giác cạnh nhau như vậy?'},
            {'place': 'road', 'q': 'Nếu đi qua một bồn hoa hình tam giác tù ở góc ngã ba đường, em thử tưởng tượng xem đường cao từ đỉnh đối diện hạ vuông góc xuống cạnh đáy ngắn sẽ rơi ở trong hay ra ngoài bồn hoa?'},
            {'place': 'school', 'q': 'Cầm chiếc thước ê-ke tam giác vuông trong hộp bút của em: đo hai cạnh góc vuông rồi tính ngay diện tích mặt chiếc ê-ke đó nhé!'},
            {'place': 'school', 'q': 'Lớp em làm dây cờ tam giác trang trí ngày lễ, mỗi lá cờ đáy 16 cm và cao 20 cm: diện tích 1 lá cờ là bao nhiêu và 10 lá cờ cần tối thiểu bao nhiêu cm² giấy màu?'},
            {'place': 'school', 'q': 'Vẽ một hình chữ nhật trên vở ô ly rồi chọn một điểm bất kỳ trên cạnh trên nối xuống hai góc dưới: nếu em trượt điểm đó sang trái hay sang phải dọc cạnh trên thì diện tích tam giác có đổi không?'},
        ],
    },
    'G05T10': {
        'pilotLayout': True,
        'coreIdea': (
            'Hình thang là hình tứ giác có một cặp cạnh đối diện song song nhau (gọi là hai đáy). '
            'Nếu ghép hai hình thang giống hệt nhau ngược đầu lại, ta được một hình bình hành có đáy là (a + b) — '
            'vì thế diện tích một hình thang luôn bằng trung bình cộng hai đáy nhân với chiều cao: S = (a + b) × h : 2.'
        ),
        'imageWhy': (
            'Nhìn hình thang trên sơ đồ: hai cạnh song song trên và dưới được đánh dấu rõ là đáy bé a và đáy lớn b, '
            'còn đoạn kẻ thẳng đứng có ký hiệu góc vuông nối giữa hai đáy chính là chiều cao h — tách biệt hẳn với hai cạnh bên nghiêng. '
            'Công thức S = (a + b) × h : 2 đặt ngay cạnh giúp em ghi nhớ phải cộng hai đáy trong ngoặc trước, nhân chiều cao vuông góc rồi chia 2.'
        ),
        'applications': {
            'math': [
                'Bài toán ngược hình thang: Nhân đôi diện tích (2 × S) trước để suy ra chiều cao h = (2 × S) : (a + b) hoặc tổng hai đáy (a + b) = (2 × S) : h, rồi kết hợp Tổng – Hiệu, Tổng – Tỉ.',
                'Bài toán thay đổi hai đáy: Khi giữ nguyên chiều cao h và tổng hai đáy thay đổi một lượng Δ, phần diện tích tăng/giảm đúng bằng một tam giác (Δ × h) : 2.',
                'Tách – trừ hình khuyết: Tính diện tích mảnh đất hình thang trừ đi ao cá, giếng nước hay lối đi bên trong.',
                'Hình học THCS & Kỹ thuật: Cơ sở để học hình thang cân, đường trung bình hình thang ở lớp 8 và tính diện tích mặt cắt con đê, con kênh.',
            ],
            'realWorld': [
                'Đo đạc ruộng đất & Mảnh vườn: Rất nhiều thửa ruộng, ao cá ven đường hoặc góc phố có hình thang (thường là hình thang vuông) — cần công thức này để tính diện tích chính xác.',
                'Thiết kế mái nhà & Thuyền gỗ: Hai mặt bên của mái ngói vát hay thân một chiếc thuyền nan đều mang dáng hình thang quen thuộc.',
                'Làm bàn học nhóm & Hộp đựng đồ: Nhiều chiếc bàn học sinh xếp thành vòng tròn hoặc mặt bên chậu cây, đèn chụp đều có mặt hình thang.',
                'Xây dựng con đê & Kênh mương: Mặt cắt ngang của một con đê chắn lũ có đáy dưới rộng vững chắc, đáy trên là mặt đường đi — đúng chuẩn hình thang!',
            ],
        },
        'takeaways': [
            'Nhận diện đúng: Hai đáy a, b là cặp cạnh SONG SONG; chiều cao h là đoạn VUÔNG GÓC nối giữa hai đáy (trong hình thang vuông, cạnh bên vuông góc chính là chiều cao).',
            'Công thức diện tích (cùng đơn vị đo): S = (a + b) × h : 2 — luôn cộng hai đáy trong ngoặc trước rồi mới nhân h và chia 2.',
            'Mọi bài toán ngược hình thang đều bắt đầu bằng 2 × S: tìm chiều cao h = (2 × S) : (a + b); tìm tổng hai đáy (a + b) = (2 × S) : h rồi trừ đáy đã biết.',
            'Khi giữ nguyên chiều cao và thay đổi hai đáy sao cho tổng hai đáy tăng thêm Δ, diện tích tăng thêm S_tăng = (Δ × h) : 2; với hình có phần khuyết, lấy diện tích hình thang lớn trừ phần khuyết.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Tìm một đồ vật trong nhà có mặt bên dạng hình thang (như chiếc chậu cây, chao đèn bàn, hộp bỏng ngô hay xô nhựa): em chỉ ra đâu là hai đáy song song và đâu là chiều cao nhé!'},
            {'place': 'home', 'q': 'Quan sát chiếc túi xách hoặc chiếc thang gấp chữ A đặt nghiêng: khoảng không gian giữa hai bậc thang liên tiếp tạo thành hình gì và đo thử hai đáy xem đáy nào lớn hơn?'},
            {'place': 'home', 'q': 'Giả sử tấm thảm hình thang đặt ở cửa nhà có đáy bé 60 cm, đáy lớn 80 cm và chiều cao 40 cm — em nhẩm nhanh diện tích tấm thảm bằng cách lấy trung bình hai đáy nhân chiều cao nhé!'},
            {'place': 'home', 'q': 'Gấp hai tờ giấy hình thang giống hệt nhau rồi úp ngược một tờ ghép cạnh bên vào nhau: em có thấy chúng biến thành một hình bình hành đúng như công thức đã học không?'},
            {'place': 'road', 'q': 'Trên đường đi học, nhìn vào mái nhà vát hai bên hoặc mặt kính bên hông ô tô: em phát hiện được mấy hình thang xuất hiện trên chiếc xe hay ngôi nhà đó?'},
            {'place': 'road', 'q': 'Khi đi qua một cây cầu nhỏ, con mương hay bờ kè dốc thoai thoải hai bên, thử nhìn mặt cắt ngang của nó xem có giống một hình thang úp ngược hoặc hình thang đứng không!'},
            {'place': 'road', 'q': 'Một mảnh vườn ven đường hình thang có đáy lớn 14 m, đáy bé 10 m, cao 6 m; nếu ở giữa họ xây một bồn hoa hình vuông cạnh 2 m thì phần đất trồng rau còn lại bao nhiêu m²?'},
            {'place': 'school', 'q': 'Quan sát mặt bàn học nhóm (hoặc bục gỗ, hộp đựng dụng cụ) ở lớp em: có món đồ nào có mặt hình thang không, nếu ghép 2 mặt hình thang đó lại có thành hình chữ nhật hay lục giác không?'},
            {'place': 'school', 'q': 'Trong tiết Thủ công, em cắt một hình thang có diện tích 45 cm² và chiều cao 5 cm: dùng công thức 2 × S : h tìm ngay xem tổng hai đáy hình thang đó dài bao nhiêu cm!'},
            {'place': 'school', 'q': 'Nếu em vẽ một hình thang trên giấy ô ly, giữ nguyên chiều cao 4 ô nhưng kéo dài đáy lớn thêm 2 ô và đáy bé thêm 1 ô, thì diện tích hình thang sẽ tăng thêm đúng bao nhiêu ô vuông?'},
        ],
    },
    'G05T11': {
        'pilotLayout': True,
        'coreIdea': (
            'Hình tròn không có góc nhọn nào mà mọi điểm trên viền đều cách đều tâm O một khoảng đúng bằng bán kính r (nửa đường kính d). '
            'Điều kỳ diệu nhất của mọi hình tròn — từ nắp chai nhỏ xíu đến bánh xe khổng lồ — là chu vi luôn gấp khoảng 3,14 lần đường kính, '
            'còn diện tích luôn bằng 3,14 lần hình vuông cạnh r!'
        ),
        'imageWhy': (
            'Nhìn hình tròn tâm O trên sơ đồ: bán kính r đi từ tâm ra viền và đường kính d = 2 × r đi xuyên qua tâm được vẽ rõ ràng hai màu khác nhau '
            'để em không bao giờ thay nhầm d vào chỗ của r. Hai công thức Chu vi (C = d × 3,14 = 2 × r × 3,14) và Diện tích (S = r × r × 3,14) '
            'đặt ngay kế bên giúp em đối chiếu trực tiếp: chu vi nhân 2 × r, còn diện tích là r × r!'
        ),
        'applications': {
            'math': [
                'Suy ngược từ Chu vi & Diện tích: Tìm đường kính d = C : 3,14, tìm bán kính r = C : 6,28, hoặc tìm r × r = S : 3,14 rồi nhẩm số nhân với chính nó.',
                'Hình phức hợp lớp 5: Tính diện tích hình vành khăn (S_ngoài − S_trong), chu vi hình bán nguyệt (nửa đường tròn + đường kính) và 4 góc thừa khi hình tròn nằm trong hình vuông.',
                'Quy luật tỉ lệ bán kính: Khi bán kính tăng gấp k lần, chu vi tăng k lần nhưng diện tích tăng tới k × k lần (gấp 2 thì diện tích gấp 4!).',
                'Hình học THCS & Vật lý: Mở rộng sang số Pi (π), độ dài cung tròn, hình quạt tròn, hình trụ, hình nón và chuyển động quay của bánh xe.',
            ],
            'realWorld': [
                'Bánh xe đạp & Quãng đường lăn: Mỗi vòng bánh xe lăn trên mặt đường tiến lên được một đoạn ĐÚNG BẰNG chu vi bánh xe (d × 3,14)!',
                'So sánh cỡ bánh pizza: Chiếc pizza đường kính 30 cm có diện tích lớn hơn hẳn 2 lần chiếc pizza đường kính 20 cm (vì r × r tăng theo bình phương)!',
                'Đo mặt bàn tròn & Khăn trải bàn: Tính diện tích kính cắt mặt bàn tròn hoặc độ dài dây đèn LED quấn 1 vòng quanh bồn hoa tròn ở sân vườn.',
                'Đĩa CD & Lối đi quanh hồ: Lối đi lát gạch chạy vòng quanh một hồ nước tròn chính là hình vành khăn trong thực tế.',
            ],
        },
        'takeaways': [
            'Đường kính gấp đôi bán kính: d = 2 × r và r = d : 2; luôn kiểm tra kỹ đề cho đường kính hay bán kính trước khi thay số.',
            'Chu vi hình tròn (độ dài đường viền, đơn vị cm, m): C = d × 3,14 = 2 × r × 3,14; suy ngược d = C : 3,14 và r = C : 6,28.',
            'Diện tích hình tròn (bề mặt bên trong, đơn vị cm², m²): S = r × r × 3,14 — nếu đề cho đường kính d, BẮT BUỘC chia 2 tìm r trước!',
            'Hình vành khăn: S_vành = (R × R − r × r) × 3,14 (tuyệt đối KHÔNG dùng (R − r)² × 3,14); chu vi hình bán nguyệt phải cộng thêm đường kính; khi r gấp k lần thì S gấp k × k lần.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Lấy một chiếc bát tròn hoặc nắp hộp tròn và một sợi dây: quấn dây 1 vòng quanh miệng bát rồi đo bằng thước, sau đó chia cho đường kính miệng bát xem có xấp xỉ 3,14 không nhé!'},
            {'place': 'home', 'q': 'Nhìn chiếc đồng hồ treo tường hình tròn ở nhà: đo khoảng cách từ trục kim (tâm O) ra mép ngoài để biết bán kính r, rồi tính thử diện tích mặt đồng hồ!'},
            {'place': 'home', 'q': 'Nếu gia đình đặt bánh pizza, một chiếc bánh cỡ nhỏ bán kính 10 cm còn chiếc cỡ lớn bán kính 20 cm (gấp đôi): chiếc cỡ lớn rộng gấp mấy lần chiếc cỡ nhỏ?'},
            {'place': 'home', 'q': 'Tìm một chiếc đĩa CD cũ hoặc chiếc bánh vòng (donut): thử đo bán kính vòng ngoài R và bán kính lỗ tròn bên trong r để tính diện tích phần vành khăn nhé!'},
            {'place': 'road', 'q': 'Đo đường kính bánh xe đạp của em (ví dụ 50 cm = 0,5 m): mỗi lần bánh xe quay đúng 1 vòng thì xe đi tiến lên được bao nhiêu mét, và 100 vòng là đi được mấy mét?'},
            {'place': 'road', 'q': 'Trên đường đi học, thấy một biển báo cấm hình tròn có đường kính khoảng 60 cm: em tính nhanh chu vi viền đỏ và diện tích cả mặt biển báo đó xem!'},
            {'place': 'road', 'q': 'Đi qua vòng xuyến hoặc bồn hoa hình tròn giữa ngã tư: nếu có một lối đi rộng 2 m bao quanh hồ tròn bán kính 5 m, bán kính vòng ngoài của cả khu vực là bao nhiêu mét?'},
            {'place': 'school', 'q': 'Quan sát vòng tròn trung tâm giữa sân bóng đá hoặc sân bóng rổ ở trường: nếu em bước đếm từ tâm vòng tròn ra vạch trắng mất 3 bước (mỗi bước ~0,5 m) thì chu vi vòng tròn khoảng bao nhiêu mét?'},
            {'place': 'school', 'q': 'Dùng compa vẽ trên vở một hình tròn bán kính 4 cm rồi cắt đôi thành hình bán nguyệt: nhớ cộng thêm đường kính 8 cm để tính đúng chu vi nửa hình tròn nhé!'},
            {'place': 'school', 'q': 'Vẽ một hình tròn nằm khít bên trong hình vuông cạnh 10 cm (vậy bán kính hình tròn là 5 cm): em thử tính xem diện tích 4 góc thừa ngoài hình tròn bằng bao nhiêu cm²!'},
        ],
    },
    'G05T12': {
        'pilotLayout': True,
        'coreIdea': (
            'Hình hộp chữ nhật (3 kích thước a, b, c) và hình lập phương (6 mặt vuông cạnh a) là những khối 3 chiều quen thuộc nhất quanh em. '
            'Nếu diện tích xung quanh và toàn phần đo lượng giấy, sơn bọc BÊN NGOÀI vỏ hộp, thì thể tích đo sức chứa BÊN TRONG hộp bằng cách đếm số khối lập phương đơn vị xếp đầy kín!'
        ),
        'imageWhy': (
            'Hình vẽ đặt cạnh nhau một hình hộp chữ nhật (gắn rõ 3 chiều dài a, rộng b, cao c) và một hình lập phương (6 mặt vuông đều cạnh a), '
            'kèm đủ 3 công thức Sxq, Stp và V ngay dưới mỗi khối. '
            'Nhìn cấu trúc 6 mặt của khối hộp trên hình giúp em dễ dàng đếm đúng số mặt khi gặp bài hộp KHÔNG NẮP (5 mặt) hoặc chỉ sơn 4 bức tường (4 mặt), đồng thời nhớ thể tích là tích của cả 3 chiều!'
        ),
        'applications': {
            'math': [
                'Bài toán vỏ hộp & Quét sơn: Phân biệt 4 mặt (Sxq), 5 mặt (hộp/bể cá không nắp, tường + trần nhà) và 6 mặt (Stp) sau khi đổi về cùng đơn vị.',
                'Tìm kích thước & Mực nước trong bể: Suy ngược chiều cao c = V : (a × b); tính thể tích vật thả chìm bằng diện tích đáy × phần mực nước dâng thêm.',
                'Xếp khối lập phương & Sơn mặt: Đếm số mặt bị che khuất khi ghép khối (mỗi cặp mặt áp sát trừ 2 mặt) và phân loại khối sơn 3, 2, 1, 0 mặt.',
                'Hình học không gian THCS: Bước nền trực tiếp cho hình lăng trụ đứng và quy luật tỉ lệ diện tích (k²) – thể tích (k³) khi phóng to khối hình.',
            ],
            'realWorld': [
                'Nuôi cá cảnh & Bể nước: Đo dài, rộng, cao bể kính để tính diện tích kính cần cắt (bể không nắp chỉ có 5 mặt!) và số lít nước bể chứa được (1 dm³ = 1 lít).',
                'Sơn sửa phòng ngủ: Tính diện tích 4 bức tường và trần nhà (trừ diện tích cửa sổ, cửa ra vào) để ước lượng đúng số thùng sơn cần mua.',
                'Đóng gói bưu kiện & Xếp hàng vào thùng: Tính xem một thùng các-tông lớn xếp gọn được bao nhiêu hộp sữa hoặc khối rubik nhỏ bên trong.',
                'Đo thể tích hòn sỏi méo: Thả chìm hòn sỏi vào cốc nước hình hộp, đo mực nước dâng lên là tính ra ngay thể tích hòn sỏi (nguyên lý Ác-si-mét!).',
            ],
        },
        'takeaways': [
            'Hình hộp chữ nhật (dài a, rộng b, cao c cùng đơn vị): Sxq = 2 × (a + b) × c; Stp = Sxq + 2 × (a × b); hộp KHÔNG NẮP chỉ cộng 1 mặt đáy (5 mặt)!',
            'Hình lập phương cạnh a: Sxq = 4 × a × a; Stp = 6 × a × a; V = a × a × a (nhớ cạnh gấp 2 lần thì diện tích gấp 4 lần, còn thể tích gấp 8 lần!).',
            'Thể tích hình hộp chữ nhật: V = a × b × c = S_đáy × c; suy ngược chiều cao (hoặc mực nước) = V : S_đáy; khi thả ngập vật chìm: V_vật = S_đáy × (h_sau − h_trước).',
            'Khi xếp các khối lập phương sát mặt nhau, cứ mỗi chỗ tiếp xúc sẽ che khuất đúng 2 mặt vuông; nhớ đọc kỹ xem đề có trừ mặt đáy chạm sàn hay không.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Cầm một hộp sữa tươi hoặc hộp kem đánh răng hình hộp chữ nhật: dùng thước đo dài, rộng, cao (theo cm) rồi tính xem vỏ hộp đó có thể tích gần bằng số ml ghi trên hộp không!'},
            {'place': 'home', 'q': 'Nếu nhà em có bể cá cảnh (hoặc một chiếc chậu/thùng nhựa chữ nhật), nhớ rằng bể KHÔNG CÓ NẮP nên cần tính mấy mặt kính để làm bể, và đổ nước cao 30 cm thì được mấy lít?'},
            {'place': 'home', 'q': 'Cầm khối Rubik 3 × 3 quen thuộc của em lên đếm thử xem: có đúng 8 khối góc (3 mặt màu), 12 khối cạnh (2 mặt màu), 6 khối tâm mặt (1 mặt màu) và 1 khối lõi ẩn bên trong không?'},
            {'place': 'home', 'q': 'Ước lượng kích thước phòng ngủ của em (ví dụ dài 4 m, rộng 3 m, cao 3 m): nếu sơn 4 bức tường và trần nhà (bỏ qua cửa), em tính xem tổng diện tích cần sơn khoảng bao nhiêu m²?'},
            {'place': 'road', 'q': 'Nhìn thùng sau của một chiếc xe tải chở hàng hoặc thùng công-ten-nơ trên đường: em thử ước lượng dài, rộng, cao của thùng xe xem thể tích khoảng bao nhiêu mét khối nhé!'},
            {'place': 'road', 'q': 'Ghé siêu thị thấy các thùng giấy xếp chồng khít lên nhau thành hàng: nếu xếp 3 khối lập phương sát nhau thành 1 hàng ngang thì bao nhiêu mặt hộp đã bị che khuất bên trong?'},
            {'place': 'road', 'q': 'Quan sát những chiếc hộp quà hình lập phương trong tiệm lưu niệm: nếu hộp lớn có cạnh gấp đôi hộp nhỏ, thể tích quà đựng bên trong hộp lớn sẽ gấp mấy lần hộp nhỏ?'},
            {'place': 'school', 'q': 'Đo kích thước chiếc hộp phấn hoặc hộp bút hình hộp chữ nhật trên bàn em rồi tính diện tích toàn phần cần để bọc kín giấy màu quanh hộp nhé!'},
            {'place': 'school', 'q': 'Nếu phòng học của em dài 8 m, rộng 6 m, cao 3,5 m, thể tích không khí bên trong cả lớp là bao nhiêu m³, và chia đều cho 40 bạn thì mỗi bạn có mấy m³ không khí?'},
            {'place': 'school', 'q': 'Trong tiết Khoa học, nếu thả ngập một hòn đá vào bình hình hộp có đáy 10 cm × 10 cm làm mực nước dâng thêm 2 cm, em nói ngay thể tích hòn đá là bao nhiêu cm³ nhé!'},
        ],
    },
    'G05T13': {
        'pilotLayout': True,
        'coreIdea': (
            'Mọi bài toán chuyển động đều xoay quanh bộ ba đại lượng gắn chặt với nhau: Quãng đường (s), Vận tốc (v) và Thời gian (t). '
            'Chỉ cần đồng bộ đơn vị (nhớ 1 giờ = 60 phút, không phải 100 phút!), tách riêng giờ nghỉ và vẽ sơ đồ quãng đường AB, '
            'em sẽ giải gọn từ bài một xe đến hai xe gặp nhau, đuổi kịp, tàu qua cầu và thuyền đi trên sông!'
        ),
        'imageWhy': (
            'Nhìn sơ đồ quãng đường AB trên hình: hai mũi tên hướng vào nhau (ngược chiều) cho thấy mỗi giờ khoảng cách rút ngắn bằng TỔNG vận tốc (v₁ + v₂), '
            'còn hai mũi tên hướng cùng chiều cho thấy xe sau chỉ rút ngắn được phần CHÊNH LỆCH vận tốc (v_lớn − v_bé). '
            'Tam giác bộ 3 công thức s = v × t, v = s : t, t = s : v đặt ngay bên dưới giúp em che đại lượng cần tìm là đọc ra ngay phép nhân hay phép chia!'
        ),
        'applications': {
            'math': [
                'Đổi thời gian & Tách giờ nghỉ: Đổi thành thạo phút sang giờ (15 phút = 0,25 giờ; 30 phút = 0,5 giờ; 45 phút = 0,75 giờ) và bỏ thời gian dừng nghỉ khi tính vận tốc đang chạy.',
                'Các dạng toán chuyển động đặc biệt: Hai xe gặp nhau, hai xe đuổi kịp, đoàn tàu dài đi qua cầu (quãng đường = L_tàu + L_cầu) và ca nô xuôi/ngược dòng nước.',
                'Vận tốc trung bình cả hành trình: Hiểu sâu v_TB = Tổng quãng đường : Tổng thời gian (không phải trung bình cộng hai vận tốc!).',
                'Vật lý lớp 7–8–10: Toàn bộ chương Tốc độ và Chuyển động cơ học ở cấp THCS và THPT đều mở rộng trực tiếp từ bộ 3 công thức này.',
            ],
            'realWorld': [
                'Lên lịch đi học & Đi du lịch: Biết nhà cách trường 3 km và em đạp xe đều 12 km/h thì tính ngay mất 0,25 giờ = 15 phút để xuất phát không trễ giờ.',
                'Đọc đồng hồ tốc độ & Bản đồ Google Maps: Ứng dụng dự đoán giờ đến đích (ETA) bằng cách lấy quãng đường còn lại chia cho vận tốc trung bình trên tuyến đường.',
                'Bơi lội & Chèo thuyền trên sông: Em cảm nhận rõ bơi xuôi dòng nhẹ và nhanh hơn (+ v_nước), còn bơi ngược dòng nặng và chậm hơn (− v_nước).',
                'An toàn giao thông & Hàng không: Hiểu xe chạy 60 km/h nghĩa là mỗi giây xe lao đi gần 17 mét — nhờ vậy biết giữ khoảng cách an toàn khi qua đường.',
            ],
        },
        'takeaways': [
            'Đồng bộ đơn vị trước khi tính (km với km/h và giờ; m với m/giây và giây); đổi phút ra giờ bằng cách chia 60 (30 phút = 0,5 giờ, KHÔNG phải 0,3 giờ!), và nhớ trừ giờ nghỉ khỏi thời gian chạy.',
            'Bộ 3 công thức gốc: s = v × t | v = s : t | t = s : v; với đoàn tàu qua cầu hoặc qua hầm, tổng quãng đường đầu tàu phải đi là L_tàu + L_cầu.',
            'Hai xe xuất phát cùng lúc: Đi NGƯỢC CHIỀU gặp nhau → t = s : (v₁ + v₂); đi CÙNG CHIỀU đuổi kịp → t = s : (v_lớn − v_bé).',
            'Trên dòng nước: v_xuôi = v_thuyền + v_nước; v_ngược = v_thuyền − v_nước ⇒ v_nước = (v_xuôi − v_ngược) : 2; vận tốc trung bình = Tổng quãng đường : Tổng thời gian.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Nếu gia đình em đi chơi xa cách nhà 90 km và xe chạy đều 45 km/h, nhưng giữa đường dừng ăn sáng mất 30 phút, thì tổng cộng từ lúc đi đến lúc tới nơi hết mấy giờ?'},
            {'place': 'home', 'q': 'Em thử bật bấm giờ trên điện thoại xem mình đi bộ đều một vòng quanh sân/hành lang dài 20 m hết mấy giây, rồi tính vận tốc đi bộ của em theo đơn vị m/giây nhé!'},
            {'place': 'home', 'q': 'Giả sử em và em gái cùng xuất phát từ hai đầu hành lang dài 15 m đi về phía nhau (ngược chiều), em đi 1,5 m/giây còn em gái đi 1 m/giây — sau đúng mấy giây hai anh em/chị em gặp nhau?'},
            {'place': 'home', 'q': 'Khi đi thang cuốn ở siêu thị: nếu em bước xuôi chiều thang cuốn đang chạy thì thấy nhanh vù vù giống thuyền xuôi dòng, còn đứng yên trên thang thì vận tốc của em bằng đúng vận tốc gì?'},
            {'place': 'road', 'q': 'Nhìn bảng giới hạn tốc độ “50” (50 km/h) trên đường đi học: nếu xe chạy đúng tốc độ đó liên tục trong 30 phút (= 0,5 giờ) thì đi được bao nhiêu ki-lô-mét?'},
            {'place': 'road', 'q': 'Bấm đồng hồ từ lúc em bước ra khỏi cổng nhà đến lúc tới cổng trường (ví dụ 15 phút = 0,25 giờ) và hỏi bố mẹ quãng đường dài mấy km để tự tính vận tốc trung bình buổi sáng nhé!'},
            {'place': 'road', 'q': 'Khi đứng chờ tàu hỏa dài 120 m chạy ngang qua một cây cầu dài 180 m, vì sao từ lúc đầu tàu lên cầu đến lúc toa cuối rời hẳn cầu, đầu tàu lại phải chạy quãng đường dài tới 300 m?'},
            {'place': 'school', 'q': 'Trong giờ Thể dục chạy 60 m, nếu em chạy hết 12 giây thì vận tốc trung bình của em là bao nhiêu mét mỗi giây?'},
            {'place': 'school', 'q': 'Hai bạn A và B chạy đuổi nhau quanh sân: A đứng trước B 20 m, A chạy 4 m/giây còn B chạy 5 m/giây — mỗi giây B rút ngắn được mấy mét và sau mấy giây thì B đuổi kịp A?'},
            {'place': 'school', 'q': 'Nếu em đi từ nhà đến trường dài 2 km với vận tốc 10 km/h, lúc về mệt hơn chỉ đi 5 km/h: thử tính tổng quãng đường chia tổng thời gian xem vận tốc trung bình có phải 7,5 km/h không nhé!'},
        ],
    },
    'G05T14': {
        'pilotLayout': True,
        'coreIdea': (
            'Thống kê (biểu đồ tranh, cột, quạt tròn, bảng số liệu) giúp em đọc nhanh câu chuyện ẩn sau những con số, '
            'còn tỉ số lần lặp lại (k/n) đo mức độ thường xuyên của một sự kiện trong thí nghiệm. '
            'Điều thú vị nhất em cần nhớ: số liệu quá khứ giúp ước lượng xu hướng nhưng KHÔNG BAO GIỜ ép buộc kết quả ngẫu nhiên của lượt kế tiếp!'
        ),
        'imageWhy': (
            'Hình vẽ đặt cạnh nhau hai công cụ cốt lõi: bên trái là biểu đồ cột có trục đơn vị và số liệu rõ ràng để em đọc tổng, so sánh nhóm và tìm nhóm thiếu '
            '(chỉ kết luận trong phạm vi các nhóm có trên biểu đồ); bên phải là vòng quay xác suất ghi tỉ số k/n kèm lời nhắc phân biệt '
            '“kết quả đã quan sát ở quá khứ” với “dự đoán cho lượt quay tiếp theo” vì vòng quay không hề có trí nhớ.'
        ),
        'applications': {
            'math': [
                'Đọc mọi dạng biểu đồ: Biểu đồ tranh (nhớ nhân chú giải!), biểu đồ cột, bảng số liệu (tìm tổng, trung bình cộng, nhóm thiếu) và biểu đồ hình quạt tròn (%).',
                'Tư duy phản biện dữ liệu: Phân biệt rõ điều chắc chắn suy ra được từ bảng với điều KHÔNG đủ cơ sở kết luận (những nhóm ngoài bảng).',
                'Xác suất thực nghiệm lớp 6: Tỉ số lần lặp lại k/n là nền móng trực tiếp cho khái niệm tần số tương đối và bài toán gộp hai đợt thử nghiệm ở lớp 6.',
                'Khoa học & Tin học: Thu thập dữ liệu thí nghiệm, lập bảng biểu Excel và đánh giá xem thí nghiệm đã lặp lại đủ nhiều lần hay chưa.',
            ],
            'realWorld': [
                'Theo dõi thời tiết & Hóa đơn điện: Nhìn biểu đồ cột tiền điện 6 tháng trên ứng dụng để thấy ngay tháng nào nắng nóng dùng điện cao nhất.',
                'Trò chơi bảng (cờ cá ngựa, rút thăm, vòng quay): Hiểu rằng dù 3 lần trước chưa tung được mặt 6 chấm, lần tung thứ 4 khả năng ra mặt 6 vẫn như cũ — con xúc xắc không có trí nhớ!',
                'Khảo sát sở thích lớp học & Cửa hàng: Dùng biểu đồ để chọn món ăn liên hoan hay màu áo lớp được nhiều bạn yêu thích nhất.',
                'Thể thao & Dự đoán: Tỉ lệ sút phạt thành công 16/20 (= 80%) cho thấy cầu thủ sút rất tốt, nhưng không bảo đảm 100% cú sút tiếp theo chắc chắn vào lưới.',
            ],
        },
        'takeaways': [
            'Trước khi đọc bất kỳ biểu đồ nào, ĐẦU TIÊN phải đọc CHÚ GIẢI (1 biểu tượng bằng mấy vật) và ĐƠN VỊ đo; chỉ kết luận chắc chắn cho các nhóm CÓ MẶT trong bảng.',
            'Muốn tìm nhóm còn thiếu = Tổng − các nhóm đã biết; với biểu đồ hình quạt tròn, cả vòng tròn luôn là 100% và số lượng một nhóm = Tổng × % nhóm : 100.',
            'Tỉ số lần lặp lại của một sự kiện = (Số lần sự kiện xảy ra) / (TỔNG số lần thử nghiệm) = k/n (luôn nằm từ 0 đến 1, nhớ rút gọn phân số và không chia cho số lần không xảy ra!).',
            'Đồng xu, xúc xắc, vòng quay KHÔNG có trí nhớ: kết quả đã quan sát chỉ mô tả quá khứ, không bảo đảm chắc chắn cho lượt thử tiếp theo; thử càng nhiều lần thì tỉ số càng ổn định dần.',
        ],
        'lifeQuestions': [
            {'place': 'home', 'q': 'Em hãy tự tung một đồng xu 20 lần rồi ghi lại số lần ra mặt sấp và mặt ngửa: tính tỉ số lần lặp lại của mặt ngửa và xem lần tung thứ 21 có chắc chắn bù cho mặt ít hơn không nhé!'},
            {'place': 'home', 'q': 'Nhìn biểu đồ cột lượng điện (kWh) mấy tháng gần nhất trên hóa đơn hoặc điện thoại của bố mẹ: tháng nào nhà em dùng nhiều điện nhất và chênh bao nhiêu so với tháng ít nhất?'},
            {'place': 'home', 'q': 'Gieo một con xúc xắc 6 mặt 12 lần trong trò chơi cờ cá ngựa cùng cả nhà: đếm xem mặt chẵn (2, 4, 6) xuất hiện bao nhiêu lần và viết tỉ số k/12 ở dạng tối giản!'},
            {'place': 'home', 'q': 'Thử lập một bảng thống kê nhỏ đếm số lượng 4 loại quả hoặc món đồ uống trong tủ lạnh, rồi vẽ nhanh 4 cột đơn giản ra giấy nháp xem loại nào nhiều nhất nhé!'},
            {'place': 'road', 'q': 'Đứng trên vỉa hè an toàn đếm 20 chiếc ô tô chạy qua (chỉ tính xe trắng và xe màu khác): viết tỉ số lần lặp lại của ô tô màu trắng trong 20 xe vừa quan sát!'},
            {'place': 'road', 'q': 'Nếu 3 lần đi qua ngã tư gần nhà gần đây em đều gặp đèn đỏ, liệu sáng mai tới ngã tư đó có CHẮC CHẮN 100% lại gặp đèn đỏ nữa không? Vì sao?'},
            {'place': 'road', 'q': 'Nhìn bảng thông báo hay màn hình dự báo thời tiết ghi “khả năng mưa 70%”: con số đó nghĩa là chắc chắn trời sẽ mưa, hay chỉ là khả năng mưa khá cao?'},
            {'place': 'school', 'q': 'Khảo sát nhanh 10 bạn trong tổ xem môn học yêu thích nhất là gì (Toán, Tiếng Việt, Thể dục, Mỹ thuật...): em có thể dựa vào bảng của riêng tổ 1 để khẳng định chắc chắn cả tổ 4 cũng thích giống hệt không?'},
            {'place': 'school', 'q': 'Nếu bảng thi đua lớp vẽ biểu đồ tranh với chú giải “1 bông hoa = 5 điểm tốt” và tổ em có 6 bông hoa, tổ em đang được tất cả bao nhiêu điểm tốt?'},
            {'place': 'school', 'q': 'Tự cắt một vòng quay giấy chia 4 phần bằng nhau (2 phần xanh, 1 phần đỏ, 1 phần vàng) rồi quay 20 lần với bạn cùng bàn: so sánh tỉ số thực nghiệm vào ô xanh với mốc 1/2 xem có gần nhau không nhé!'},
        ],
    },
}
