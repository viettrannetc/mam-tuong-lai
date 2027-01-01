"""Deep Grade 4 Math theory & enhanced geometry SVGs (M01-M22)."""
import html

# Enriched step-by-step Grade 4 lessons for core & geometry topics;
# remaining units get clean multi-line formatting so every Grade 4 lesson reads clearly.
GRADE4_DEEP = {
    'M04': [
        (
            'Góc nhọn, góc vuông, góc tù & góc bẹt',
            'Góc được tạo bởi hai tia chung gốc (gốc gọi là đỉnh góc, hai tia là hai cạnh).\n'
            'Phân loại 4 góc chuẩn:\n'
            '• Góc nhọn: bé hơn góc vuông (< 90°).\n'
            '• Góc vuông: đúng bằng 90° (kiểm tra bằng góc vuông của êke).\n'
            '• Góc tù: lớn hơn góc vuông và bé hơn góc bẹt (90° < x < 180°).\n'
            '• Góc bẹt: đúng bằng 180° (bằng hai góc vuông ghép lại).',
            'Ví dụ: Phân loại các góc 45°, 90°, 135°, 180°.\n'
            'Bước 1: 45° < 90° → góc nhọn.\n'
            'Bước 2: 90° → góc vuông.\n'
            'Bước 3: 90° < 135° < 180° → góc tù.\n'
            'Bước 4: 180° → góc bẹt.',
            'Lỗi hay sai: Nhìn cạnh góc vẽ dài hơn liền nghĩ góc đó lớn hơn. Độ lớn của góc chỉ phụ thuộc vào độ mở giữa hai cạnh.'
        ),
        (
            'Cách dùng thước đo góc chuẩn 3 bước',
            'Bước 1: Đặt tâm thước đo góc trùng khít với ĐỈNH góc.\n'
            'Bước 2: Xoay thước sao cho một cạnh của góc nằm trùng lên vạch 0°.\n'
            'Bước 3: Đọc số đo tại cạnh còn lại trên ĐÚNG VÒNG SỐ bắt đầu từ 0° đó.\n'
            'Mẹo tự kiểm: Nhìn bằng mắt xem góc hẹp hay rộng hơn góc vuông 90° để không đọc nhầm hai vòng số (ví dụ 60° và 120°).',
            'Ví dụ: Một góc hẹp hơn góc vuông. Một cạnh trùng vạch 0°, cạnh kia đi qua vạch ghi cả 60° và 120°. Em đọc số nào?\n'
            'Bước 1: Vì góc hẹp hơn góc vuông nên là góc nhọn (< 90°).\n'
            'Bước 2: Kết luận số đo đúng là 60° (không phải 120°).',
            'Lỗi hay sai: Đọc nhầm vòng số ngược chiều trên thước đo góc, làm góc nhọn 60° bị ghi thành 120°.'
        ),
        (
            'Ghép góc & Tìm góc còn lại trên góc bẹt',
            'Khi hai góc kề nhau ghép lại thành một góc vuông: tổng hai góc bằng 90°.\n'
            'Khi hai góc kề nhau ghép lại thành một góc bẹt (hai cạnh ngoài thẳng hàng): tổng hai góc bằng 180°.\n'
            'Muốn tìm góc còn lại, lấy 90° (hoặc 180°) trừ đi góc đã biết.',
            'Ví dụ: Một góc bẹt được chia làm hai góc, biết một góc là 65°. Tính góc còn lại.\n'
            'Bước 1: Góc bẹt có số đo 180°.\n'
            'Bước 2: Góc còn lại = 180° − 65° = 115° (góc tù).\n'
            'Kiểm tra: 65° + 115° = 180° (đúng).',
            'Lỗi hay sai: Lấy 90° trừ đi khi đề cho góc bẹt 180°, hoặc cộng nhầm hai góc không kề nhau.'
        ),
    ],
    'M06': [
        (
            'Cộng trừ nhiều chữ số có nhớ & mượn qua chữ số 0',
            'Quy tắc đặt tính: Viết các chữ số cùng hàng thẳng cột nhau (đơn vị thẳng đơn vị, chục thẳng chục...).\n'
            'Khi cộng: tổng từ 10 trở lên thì viết chữ số đơn vị và NHỚ 1 sang hàng bên trái.\n'
            'Khi trừ: hàng nào không đủ trừ thì mượn 1 chục ở hàng kế bên trái, rồi TRẢ 1 vào số trừ ở hàng bên trái đó.',
            'Ví dụ: Tính 40 003 − 17 586.\n'
            'Bước 1: Đặt tính thẳng 5 cột.\n'
            'Bước 2: Trừ từng hàng từ phải sang trái: 13 − 6 = 7 (nhớ 1); 10 − 9 = 1 (nhớ 1); 10 − 6 = 4 (nhớ 1); 10 − 8 = 2 (nhớ 1); 4 − 2 = 2.\n'
            'Kết quả: 22 417. Kiểm tra ngược: 22 417 + 17 586 = 40 003 (đúng).',
            'Lỗi hay sai: Quên trả nhớ khi đi qua nhiều chữ số 0 liên tiếp.'
        ),
        (
            'Bài toán Tổng – Hiệu & Công thức hai bước',
            'Khi biết TỔNG và HIỆU của hai số:\n'
            '• Số bé = (Tổng − Hiệu) : 2\n'
            '• Số lớn = (Tổng + Hiệu) : 2 (hoặc Số bé + Hiệu)\n'
            'Mẹo hiểu bản chất: Vẽ 2 đoạn thẳng; cắt bỏ phần hơn (Hiệu) thì hai đoạn bằng nhau, chia 2 ra ngay số bé.',
            'Ví dụ: Hai ngăn sách có tất cả 84 quyển. Ngăn trên nhiều hơn ngăn dưới 16 quyển. Tìm số sách mỗi ngăn.\n'
            'Bước 1: Số sách ngăn dưới (số bé): (84 − 16) : 2 = 68 : 2 = 34 (quyển).\n'
            'Bước 2: Số sách ngăn trên (số lớn): 34 + 16 = 50 (quyển).\n'
            'Kiểm tra: 50 + 34 = 84 và 50 − 34 = 16 (đúng cả hai điều kiện!).',
            'Lỗi hay sai: Lấy thẳng 84 : 2 = 42 rồi cộng/trừ 16 (ra 58 và 26 — hiệu lúc này thành 32 thay vì 16!).'
        ),
        (
            'Tổng – Hiệu ẩn: Chuyển qua lại & Trung bình cộng',
            'Hai dạng Tổng – Hiệu ẩn rất hay ra thi:\n'
            '• Biết TRUNG BÌNH CỘNG của hai số → Tổng = Trung bình cộng × 2.\n'
            '• Chuyển k đơn vị từ A sang B mà hai bên bằng nhau → ban đầu A hơn B đúng 2 × k (vì A giảm k còn B tăng k).',
            'Ví dụ: Hai thùng có tổng 84 lít dầu. Nếu rót 6 lít từ thùng A sang thùng B thì hai thùng bằng nhau. Tìm số dầu ban đầu thùng A.\n'
            'Bước 1: Rót 6 lít từ A sang B thì bằng nhau → ban đầu A hơn B là: 6 × 2 = 12 (lít).\n'
            'Bước 2: Thùng A ban đầu: (84 + 12) : 2 = 48 (lít). Thùng B ban đầu: 84 − 48 = 36 (lít).\n'
            'Kiểm tra: 48 − 6 = 42 và 36 + 6 = 42 (bằng nhau!).',
            'Lỗi hay sai: Tưởng rót 6 lít thì bằng nhau nghĩa là hiệu chỉ là 6 lít (quên nhân 2).'
        ),
    ],
    'M11': [
        (
            'Đơn vị đo diện tích: mm², cm², dm², m²',
            'Diện tích là phần bề mặt phủ kín bên trong hình.\n'
            'Quy tắc đổi đơn vị diện tích (BẬC 100):\n'
            '• 1 m² = 100 dm² = 10 000 cm²\n'
            '• 1 dm² = 100 cm²\n'
            '• 1 cm² = 100 mm²\n'
            'Đổi từ đơn vị lớn sang bé liền kề: nhân 100; ngược lại chia 100.',
            'Ví dụ: Đổi 3 dm² 20 cm² ra cm² và 500 dm² ra m².\n'
            'Bước 1: 3 dm² = 300 cm² → 3 dm² 20 cm² = 300 + 20 = 320 cm².\n'
            'Bước 2: 500 dm² = 500 : 100 = 5 m².',
            'Lỗi hay sai: Đổi 3 dm² = 30 cm² (nhầm bậc 10 của độ dài với bậc 100 của diện tích).'
        ),
        (
            'Chu vi và Diện tích hình chữ nhật, hình vuông',
            'Công thức cần thuộc lòng (phải cùng đơn vị đo):\n'
            '• Hình chữ nhật (dài a, rộng b): Chu vi P = (a + b) × 2;   Diện tích S = a × b.\n'
            '• Hình vuông (cạnh a): Chu vi P = a × 4;   Diện tích S = a × a.\n'
            'Khi biết Chu vi hình chữ nhật, bước đầu tiên luôn là tìm NỬA CHU VI = P : 2 = dài + rộng.',
            'Ví dụ: Mảnh vườn hình chữ nhật có chu vi 84 m, chiều dài hơn chiều rộng 6 m. Tính diện tích.\n'
            'Bước 1: Nửa chu vi (tổng dài và rộng): 84 : 2 = 42 (m).\n'
            'Bước 2: Giải Tổng – Hiệu: Dài = (42 + 6) : 2 = 24 (m); Rộng = 24 − 6 = 18 (m).\n'
            'Bước 3: Diện tích: S = 24 × 18 = 432 (m²).',
            'Lỗi hay sai: Lấy cả chu vi 84 m làm tổng chiều dài và chiều rộng (quên chia 2).'
        ),
        (
            'Hình ghép & Bài toán lát gạch nền nhà',
            'Với hình chữ L hoặc hình bị khuyết góc: chia thành các hình chữ nhật nhỏ không chồng lên nhau để cộng, hoặc lấy hình lớn trừ phần khuyết.\n'
            'Bài toán lát gạch: Đổi chiều dài, chiều rộng sân sang CÙNG ĐƠN VỊ với viên gạch → tính S_sân và S_1_viên → Số viên = S_sân : S_1_viên.',
            'Ví dụ: Sân hình chữ nhật dài 6 m, rộng 4 m. Lát bằng gạch vuông cạnh 2 dm cần bao nhiêu viên?\n'
            'Bước 1: Đổi 6 m = 60 dm; 4 m = 40 dm.\n'
            'Bước 2: S_sân = 60 × 40 = 2 400 (dm²); S_1_viên = 2 × 2 = 4 (dm²).\n'
            'Bước 3: Số viên gạch: 2 400 : 4 = 600 (viên).',
            'Lỗi hay sai: Chia diện tích sân cho cạnh viên gạch (2 dm) thay vì diện tích 1 viên gạch (4 dm²).'
        ),
    ],
    'M12': [
        (
            'Hai đường thẳng vuông góc & Hai đường thẳng song song',
            '• Hai đường thẳng VUÔNG GÓC với nhau khi chúng cắt nhau và tạo thành 4 góc vuông (90°).\n'
            '• Hai đường thẳng SONG SONG với nhau là hai đường thẳng trên cùng mặt phẳng và KHÔNG BAO GIỜ CẮT NHAU dù kéo dài vô tận.\n'
            'Trong hình chữ nhật ABCD: hai cạnh kề nhau vuông góc (AB ⊥ BC), hai cạnh đối diện song song và bằng nhau (AB ∥ CD).',
            'Ví dụ: Cho hình chữ nhật ABCD. Kể tên các cặp cạnh vuông góc và song song.\n'
            'Bước 1 (Vuông góc): AB ⊥ BC, BC ⊥ CD, CD ⊥ DA, DA ⊥ AB (4 góc vuông).\n'
            'Bước 2 (Song song): AB ∥ CD và AD ∥ BC (2 cặp cạnh đối).',
            'Lỗi hay sai: Thấy hai đoạn thẳng ngắn chưa chạm nhau trên hình liền kết luận chúng song song (khi kéo dài chúng vẫn có thể cắt nhau!).'
        ),
        (
            'Cách vẽ vuông góc và song song bằng thước & êke',
            '• Vẽ đường thẳng vuông góc qua điểm M: Đặt một cạnh góc vuông của êke trùng đường thẳng gốc, trượt sao cho cạnh góc vuông kia đi qua M rồi kẻ.\n'
            '• Vẽ đường thẳng song song: Vẽ một đường vuông góc trung gian, hoặc dùng thước thẳng làm đường ray trượt êke giữ nguyên hướng qua điểm M.',
            'Ví dụ: Trên đường thẳng d, lấy hai điểm A và B khác nhau. Qua A kẻ a vuông góc với d. Qua B kẻ b vuông góc với d. Hai đường a và b có song song không?\n'
            'Nhận xét quan trọng: Hai đường thẳng phân biệt cùng vuông góc với đường thẳng d thì SONG SONG với nhau (a ∥ b).',
            'Lỗi hay sai: Chỉ vẽ theo cảm giác "nằm ngang" hoặc "thẳng đứng" mà không đặt êke kiểm góc vuông khi hình bị xoay nghiêng.'
        ),
        (
            'Đọc quan hệ hình học từ dữ kiện bài toán',
            'Chỉ kết luận vuông góc hoặc song song khi có ký hiệu góc vuông, đo bằng êke, hoặc suy từ tính chất hình chữ nhật / hình vuông / hình bình hành.\n'
            'Chú ý: Hai đoạn thẳng song song KHÔNG nhất thiết phải dài bằng nhau (ví dụ hai đáy của hình thang).',
            'Ví dụ: Trong hình thang vuông ABCD (góc A và góc D vuông), cạnh AB dài 5 cm, cạnh DC dài 9 cm. Hai cạnh này có song song không? Độ dài có bằng nhau không?\n'
            'Bước 1: AB và DC cùng vuông góc với AD nên AB ∥ DC.\n'
            'Bước 2: Dù AB ∥ DC nhưng độ dài chúng khác nhau (5 cm ≠ 9 cm).',
            'Lỗi hay sai: Thấy hai đoạn song song liền cho rằng độ dài chúng bằng nhau.'
        ),
    ],
    'M13': [
        (
            'Hình bình hành & Hình thoi',
            '• Hình bình hành: có hai cặp cạnh đối diện SONG SONG và BẰNG NHAU (Chu vi = (a + b) × 2).\n'
            '• Hình thoi: có BỐN CẠNH BẰNG NHAU và hai cặp cạnh đối song song (Chu vi = a × 4). Hai đường chéo hình thoi vuông góc và cắt nhau tại trung điểm mỗi đường.\n'
            'Liên hệ đặc biệt: Hình vuông vừa là hình chữ nhật, vừa là hình thoi, vừa là hình bình hành.',
            'Ví dụ: Hình bình hành có hai cạnh kề dài 7 cm và 4 cm. Hình thoi có cạnh dài 6 cm. Tính chu vi mỗi hình.\n'
            'Bước 1: Chu vi hình bình hành: (7 + 4) × 2 = 22 (cm).\n'
            'Bước 2: Chu vi hình thoi: 6 × 4 = 24 (cm).',
            'Lỗi hay sai: Cho rằng mọi hình thoi đều có 4 góc vuông (chỉ hình vuông mới có 4 góc vuông; hình thoi thường có 2 góc nhọn và 2 góc tù).'
        ),
        (
            'Ghép hình, tách hình & Bảo toàn diện tích',
            'Khi cắt một hình thành nhiều mảnh rồi ghép lại (không chồng lên nhau, không bỏ sót mảnh nào), TỔNG DIỆN TÍCH không đổi, nhưng CHU VI có thể thay đổi.\n'
            'Ví dụ: Cắt một tam giác vuông ở đầu hình bình hành chuyển sang đầu kia sẽ ghép thành đúng một hình chữ nhật!',
            'Ví dụ: Ghép hai hình vuông cạnh 5 cm dọc theo một cạnh chung. Tính diện tích và chu vi hình chữ nhật vừa ghép.\n'
            'Bước 1: Chiều dài mới là 5 + 5 = 10 cm, chiều rộng giữ nguyên 5 cm.\n'
            'Bước 2: Tổng diện tích giữ nguyên: 25 + 25 = 50 cm² (= 10 × 5).\n'
            'Bước 3: Chu vi mới là (10 + 5) × 2 = 30 cm (nhỏ hơn tổng chu vi hai hình vuông ban đầu là 40 cm vì mất đi 2 cạnh dính bên trong!).',
            'Lỗi hay sai: Cộng chu vi hai hình vuông ban đầu (20 + 20 = 40 cm) làm chu vi hình chữ nhật mới sau khi ghép.'
        ),
        (
            'Hình lập phương & Hình hộp chữ nhật (Đếm mặt, cạnh, đỉnh)',
            'Cả hình lập phương và hình hộp chữ nhật đều có:\n'
            '• 6 mặt (hình lập phương: 6 mặt vuông bằng nhau; hình hộp chữ nhật: 6 mặt hình chữ nhật).\n'
            '• 12 cạnh và 8 đỉnh.\n'
            'Khi xếp các khối lập phương dính vào nhau, các mặt úp vào nhau nằm BÊN TRONG không còn là mặt ngoài.',
            'Ví dụ: Dán 2 khối lập phương nhỏ dính sát nhau theo 1 mặt. Hỏi khối mới có bao nhiêu mặt vuông nhỏ ở bên ngoài?\n'
            'Bước 1: Ban đầu 2 khối có: 6 × 2 = 12 mặt.\n'
            'Bước 2: Có 1 cặp mặt (tức 2 mặt) úp vào nhau bị che khuất bên trong.\n'
            'Bước 3: Số mặt nhìn thấy bên ngoài: 12 − 2 = 10 (mặt).',
            'Lỗi hay sai: Chỉ trừ đi 1 mặt thay vì 2 mặt khi hai khối dán sát vào nhau.'
        ),
    ],
    'M18': [
        (
            'Cộng, trừ hai phân số cùng mẫu số',
            'Quy tắc: Muốn cộng (hoặc trừ) hai phân số CÙNG MẪU SỐ, ta cộng (hoặc trừ) hai tử số với nhau và GIỮ NGUYÊN mẫu số.\n'
            'Sau khi tính xong, luôn kiểm tra xem kết quả có rút gọn được về phân số tối giản không.',
            'Ví dụ: Tính 5/12 + 3/12 và 7/9 − 4/9.\n'
            'Bước 1: 5/12 + 3/12 = (5 + 3)/12 = 8/12; rút gọn cho 4 được 2/3.\n'
            'Bước 2: 7/9 − 4/9 = (7 − 4)/9 = 3/9; rút gọn cho 3 được 1/3.',
            'Lỗi hay sai: Cộng luôn mẫu số (viết 5/12 + 3/12 = 8/24).'
        ),
        (
            'Cộng, trừ hai phân số khác mẫu & Trừ từ số tự nhiên',
            'Bước 1: Quy đồng mẫu số để đưa về cùng mẫu.\n'
            'Bước 2: Cộng hoặc trừ hai tử số, giữ nguyên mẫu số chung.\n'
            'Khi cộng/trừ với số tự nhiên (như 1 − 3/5): viết số tự nhiên dưới dạng phân số có cùng mẫu (1 = 5/5) rồi tính.',
            'Ví dụ: Tính 1/2 + 3/8 và 2 − 3/5.\n'
            'Bước 1: Quy đồng 1/2 = 4/8 → 4/8 + 3/8 = 7/8.\n'
            'Bước 2: Viết 2 = 10/5 → 10/5 − 3/5 = 7/5.',
            'Lỗi hay sai: Tính 2 − 3/5 thành (2 − 3)/5 hoặc viết 1 = 1/5.'
        ),
        (
            'Tìm phần còn lại trong bài toán phân số',
            'Toàn bộ một chiếc bánh, một bình nước hay một quãng đường luôn được biểu diễn bằng số 1.\n'
            'Muốn tìm phân số chỉ phần còn lại: lấy 1 trừ đi tổng các phân số đã dùng (nếu các phân số đó đều tính trên CÙNG toàn thể ban đầu).',
            'Ví dụ: Ngày thứ nhất đọc 1/4 quyển sách, ngày thứ hai đọc 3/8 quyển sách. Hỏi còn lại mấy phần quyển sách?\n'
            'Bước 1: Tổng phần đã đọc: 1/4 + 3/8 = 2/8 + 3/8 = 5/8 (quyển sách).\n'
            'Bước 2: Phần còn lại: 1 − 5/8 = 8/8 − 5/8 = 3/8 (quyển sách).',
            'Lỗi hay sai: Lấy 3/8 − 1/4 thay vì cộng hai phần đã đọc rồi lấy 1 trừ đi.'
        ),
    ],
    'M19': [
        (
            'Quy tắc nhân hai phân số & Nhân phân số với số tự nhiên',
            '• Nhân hai phân số: Lấy tử số nhân với tử số, mẫu số nhân với mẫu số (a/b × c/d = (a × c)/(b × d)).\n'
            '• Nhân phân số với số tự nhiên: Lấy tử số nhân với số tự nhiên và giữ nguyên mẫu số.\n'
            'Mẹo hay: Rút gọn tử và mẫu (kể cả rút gọn chéo) trước khi nhân để không phải tính số lớn.',
            'Ví dụ: Tính 2/3 × 9/10.\n'
            'Bước 1: Nhân tử với tử, mẫu với mẫu: (2 × 9)/(3 × 10) = 18/30.\n'
            'Bước 2: Rút gọn cả tử và mẫu cho 6: 18/30 = 3/5.',
            'Lỗi hay sai: Quy đồng mẫu số trước khi nhân (không cần thiết!) hoặc nhân cả tử và mẫu với số tự nhiên.'
        ),
        (
            'Tìm phân số của một số',
            'Quy tắc: Muốn tìm phân số m/n của một số A, ta lấy số A nhân với phân số m/n (tức là chia A cho mẫu số n để tìm 1 phần, rồi nhân với tử số m).\n'
            'Ví dụ thực tế: Tìm 3/5 của 40 quyển vở là 40 × 3/5 = 24 quyển.',
            'Ví dụ: Lớp 4A có 32 học sinh, trong đó 3/8 số học sinh tham gia câu lạc bộ cờ vua. Tính số bạn chơi cờ vua.\n'
            'Bước 1: 1/8 số học sinh là: 32 : 8 = 4 (bạn).\n'
            'Bước 2: 3/8 số học sinh là: 4 × 3 = 12 (bạn). (Viết gọn: 32 × 3/8 = 12).',
            'Lỗi hay sai: Lấy 32 chia cho tử số 3 rồi nhân với mẫu số 8.'
        ),
        (
            'Bài toán hai bước: Lấy đi một phần rồi lấy tiếp phần còn lại',
            'Khi đề bài có cụm từ "của số còn lại", bắt buộc phải tính số còn lại sau bước 1 rồi mới nhân tiếp ở bước 2.\n'
            'Luôn kiểm tra: tổng các phần lấy ra + phần cuối cùng = số ban đầu.',
            'Ví dụ: Có 40 viên bi. An cho bạn 1/4 số bi, sau đó cho em 1/3 số bi CÒN LẠI. Hỏi An còn bao nhiêu viên?\n'
            'Bước 1: Cho bạn: 40 × 1/4 = 10 (viên) → Còn lại: 40 − 10 = 30 (viên).\n'
            'Bước 2: Cho em 1/3 của 30 viên: 30 × 1/3 = 10 (viên).\n'
            'Bước 3: An còn cuối cùng: 30 − 10 = 20 (viên).',
            'Lỗi hay sai: Tính 1/3 của 40 viên ban đầu thay vì 1/3 của 30 viên còn lại.'
        ),
    ],
    'M20': [
        (
            'Phân số đảo ngược & Quy tắc chia hai phân số',
            'Phân số đảo ngược của a/b (với a, b ≠ 0) là b/a.\n'
            'Quy tắc chia: Muốn chia một phân số cho một phân số khác 0, ta lấy phân số thứ nhất NHÂN VỚI PHÂN SỐ ĐẢO NGƯỢC của phân số thứ hai:\n'
            '• (a/b) : (c/d) = (a/b) × (d/c).',
            'Ví dụ: Tính 2/3 : 4/5.\n'
            'Bước 1: Giữ nguyên 2/3, đổi dấu chia thành nhân và đảo ngược 4/5 thành 5/4.\n'
            'Bước 2: 2/3 × 5/4 = 10/12 = 5/6.\n'
            'Kiểm tra ngược: 5/6 × 4/5 = 20/30 = 2/3 (đúng).',
            'Lỗi hay sai: Đảo ngược luôn phân số thứ nhất, hoặc lấy tử chia tử, mẫu chia mẫu tùy tiện.'
        ),
        (
            'Chia số tự nhiên cho phân số & Chia phân số cho số tự nhiên',
            'Viết số tự nhiên n dưới dạng phân số n/1 rồi áp dụng đúng quy tắc chia:\n'
            '• n : (a/b) = n × (b/a).\n'
            '• (a/b) : n = (a/b) × (1/n) = a / (b × n).',
            'Ví dụ: Tính 3 : 3/4 và 6/7 : 3.\n'
            'Bước 1: 3 : 3/4 = 3 × 4/3 = 12/3 = 4.\n'
            'Bước 2: 6/7 : 3 = 6 / (7 × 3) = 6/21 = 2/7.',
            'Lỗi hay sai: Tính 6/7 : 3 thành (6 × 3)/7 = 18/7 (làm kết quả lớn gấp 3 lần thay vì nhỏ đi 3 lần!).'
        ),
        (
            'Bài toán chia nhóm thực tế & Xử lý phần dư',
            'Khi chia một lượng thành các phần bằng nhau (rót nước vào cốc, cắt dây thành đoạn):\n'
            '• Nếu hỏi "được tối đa bao nhiêu cốc ĐẦY", chỉ lấy phần nguyên của thương.\n'
            '• Lượng còn dư = Lượng ban đầu − (Số cốc đầy × dung tích 1 cốc).',
            'Ví dụ: Có 7/8 lít sữa, rót vào các cốc, mỗi cốc 1/4 lít. Được mấy cốc đầy và dư bao nhiêu lít?\n'
            'Bước 1: Đưa về cùng mẫu 8: 1/4 = 2/8 lít.\n'
            'Bước 2: Cứ 2 phần tám lít thì đầy 1 cốc. Có 7 phần như vậy, em ghép được 3 cặp và còn 1 phần. Vậy có 3 cốc đầy.\n'
            'Bước 3: Ba cốc chứa 3 × 2/8 = 6/8 lít. Còn lại 7/8 − 6/8 = 1/8 lít. Phần này bằng nửa cốc vì 1/8 chỉ bằng một nửa của 2/8.',
            'Lỗi hay sai: Trả lời "3,5 cốc đầy" hoặc nhầm phần dư 1/2 cốc thành 1/2 lít.'
        ),
    ],
    'M01': [
        (
            'Ôn tính cộng, trừ, nhân, chia & phép chia có dư',
            'Quy tắc kiểm tra phép tính:\n'
            '• Cộng và Trừ là phép tính ngược nhau: nếu a + b = c thì c − b = a.\n'
            '• Trong phép chia có dư: Số bị chia = Thương × Số chia + Số dư, và Số dư LUÔN BÉ HƠN Số chia.\n'
            'Khi chia đều đồ vật (bánh, vở, ghế) mà còn dư, cần đọc kỹ đề hỏi "được nhiều nhất mấy nhóm đầy" hay "cần ít nhất mấy hộp để đựng hết".',
            'Ví dụ: Có 47 quyển vở xếp vào các túi, mỗi túi 6 quyển. Hỏi xếp được nhiều nhất mấy túi đầy và cần ít nhất mấy túi để đựng hết?\n'
            'Bước 1: 47 : 6 = 7 (dư 5).\n'
            'Bước 2: Xếp được nhiều nhất 7 túi đầy (còn lẻ 5 quyển).\n'
            'Bước 3: Để đựng hết cả 5 quyển lẻ đó cần thêm 1 túi nữa → 7 + 1 = 8 túi.',
            'Lỗi hay sai: Ra số dư lớn hơn hoặc bằng số chia (ví dụ chia cho 6 mà dư 7), hoặc quên cộng thêm 1 túi khi đề hỏi "đựng hết".'
        ),
        (
            'Đo độ dài, khối lượng & đọc tình huống thực tế',
            'Trước khi tính toán với các số đo, luôn kiểm tra xem chúng đã CÙNG ĐƠN VỊ chưa:\n'
            '• Độ dài: 1 m = 10 dm = 100 cm = 1 000 mm; 1 km = 1 000 m.\n'
            '• Khối lượng: 1 kg = 1 000 g.\n'
            '• Dung tích: 1 lít = 1 000 ml.\n'
            'Gặp bài toán lời văn, gạch chân 2 thứ: đề cho biết gì và đề hỏi đơn vị gì.',
            'Ví dụ: Một sợi dây dài 2 m 40 cm, cắt bớt 65 cm. Hỏi sợi dây còn lại dài bao nhiêu cm?\n'
            'Bước 1: Đổi về cùng đơn vị cm: 2 m 40 cm = 240 cm.\n'
            'Bước 2: Phần còn lại: 240 − 65 = 175 (cm).',
            'Lỗi hay sai: Lấy 2 m 40 cm trừ thẳng 65 cm mà quên đổi 2 m = 200 cm, hoặc ghi nhầm đơn vị kết quả.'
        ),
        (
            'Tự kiểm tra bài làm bằng ước lượng & tính ngược',
            'Mọi học sinh giỏi đều có thói quen kiểm tra lại sau khi ra đáp số bằng 2 cách:\n'
            '• Ước lượng nhanh: Làm tròn các số ra số tròn chục/trăm để xem đáp số có hợp lý không (ví dụ 298 + 405 phải gần 300 + 400 = 700).\n'
            '• Tính ngược lại: Làm phép trừ thì cộng ngược; làm phép chia thì nhân ngược.',
            'Ví dụ: Lan tính 815 − 268 = 647. Hãy kiểm tra nhanh xem đúng hay sai.\n'
            'Bước 1 (Ước lượng): Làm tròn đến hàng chục, ta có 820 − 270 = 550. Số 647 cách khá xa 550, nên em cần tính lại.\n'
            'Bước 2 (Tính lại): 815 − 268 = 547. Kiểm tra ngược: 547 + 268 = 815 (đúng).',
            'Lỗi hay sai: Tính xong viết đáp số luôn mà không kiểm tra, dẫn đến mất điểm oan vì sai nhớ 1 đơn vị.'
        ),
    ],
    'M02': [
        (
            'Số đến lớp triệu & giá trị của từng chữ số',
            'Để đọc đúng các số lớn có 6–9 chữ số, tách số thành từng nhóm 3 chữ số từ PHẢI sang TRÁI:\n'
            '• Lớp đơn vị: hàng trăm, hàng chục, hàng đơn vị.\n'
            '• Lớp nghìn: hàng trăm nghìn, hàng chục nghìn, hàng nghìn.\n'
            '• Lớp triệu: hàng trăm triệu, hàng chục triệu, hàng triệu.\n'
            'Giá trị của một chữ số phụ thuộc vào HÀNG mà nó đứng (chữ số 5 ở hàng chục nghìn có giá trị là 50 000).',
            'Ví dụ: Phân tích số 4 352 809.\n'
            'Bước 1: Tách lớp: 4 (lớp triệu) | 352 (lớp nghìn) | 809 (lớp đơn vị).\n'
            'Bước 2: Đọc là: "Bốn triệu ba trăm năm mươi hai nghìn tám trăm linh chín".\n'
            'Bước 3: Chữ số 5 thuộc hàng chục nghìn, có giá trị là 50 000.',
            'Lỗi hay sai: Đọc thiếu chữ "nghìn" hoặc nhầm giá trị chữ số 5 ở hàng chục nghìn thành 5.'
        ),
        (
            'So sánh số lớn, số chẵn lẻ & làm tròn số',
            'Quy tắc so sánh hai số tự nhiên:\n'
            '• Số nào có NHIỀU chữ số hơn thì lớn hơn.\n'
            '• Nếu có cùng số chữ số, so sánh từng cặp chữ số từ TRÁI sang PHẢI.\n'
            'Quy tắc làm tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó — nếu là 0, 1, 2, 3, 4 thì giữ nguyên (làm tròn xuống); nếu là 5, 6, 7, 8, 9 thì cộng thêm 1 (làm tròn lên).',
            'Ví dụ: Làm tròn số 648 320 đến hàng nghìn và đến hàng trăm nghìn.\n'
            'Bước 1 (Hàng nghìn — chữ số 8): Chữ số bên phải là 3 (< 5) → giữ nguyên → 648 000.\n'
            'Bước 2 (Hàng trăm nghìn — chữ số 6): Chữ số bên phải là 4 (< 5) → giữ nguyên → 600 000.',
            'Lỗi hay sai: Khi làm tròn xong quên đổi tất cả các chữ số bên phải hàng làm tròn thành chữ số 0.'
        ),
        (
            'Dãy số tự nhiên & tìm số bị che theo quy luật',
            'Hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị; hai số chẵn (hoặc hai số lẻ) liên tiếp hơn kém nhau 2 đơn vị.\n'
            'Muốn tìm số bị che trong một dãy số, hãy tính hiệu giữa hai số đứng liền nhau để tìm ra "bước nhảy" (quy luật tăng hoặc giảm đều).',
            'Ví dụ: Tìm số tiếp theo của dãy: 1 250; 1 500; 1 750; ...\n'
            'Bước 1: Tính hiệu hai số liền kề: 1 500 − 1 250 = 250; 1 750 − 1 500 = 250.\n'
            'Bước 2: Quy luật là mỗi số sau tăng thêm 250 đơn vị.\n'
            'Bước 3: Số tiếp theo là: 1 750 + 250 = 2 000.',
            'Lỗi hay sai: Chỉ nhìn hai số đầu rồi đoán vội mà không kiểm tra xem quy luật có đúng với số thứ ba không.'
        ),
    ],
    'M03': [
        (
            'Thứ tự thực hiện phép tính trong biểu thức có ngoặc',
            'Ba quy tắc khi tính giá trị biểu thức số:\n'
            '1. Có dấu ngoặc ( ): Tính TRONG NGOẶC TRƯỚC.\n'
            '2. Có cộng, trừ, nhân, chia: Làm NHÂN, CHIA TRƯỚC; CỘNG, TRỪ SAU.\n'
            '3. Chỉ có cộng và trừ (hoặc chỉ có nhân và chia): Tính lần lượt từ TRÁI sang PHẢI.',
            'Ví dụ: Tính 120 − 20 × (15 − 11).\n'
            'Bước 1 (Trong ngoặc): 15 − 11 = 4 → còn 120 − 20 × 4.\n'
            'Bước 2 (Nhân trước): 20 × 4 = 80 → còn 120 − 80.\n'
            'Bước 3 (Trừ sau): 120 − 80 = 40.',
            'Trong 120 − 20 × 4, em tìm giá trị của 20 × 4 trước. Ta bớt 80 khỏi 120 nên còn 40. Muốn trừ trước, đề phải có ngoặc như (120 − 20) × 4.'
        ),
        (
            'Biểu thức chứa chữ (1 chữ, 2 chữ, 3 chữ)',
            'Biểu thức chứa chữ là biểu thức có mặt chữ cái như a, b, c đại diện cho một số.\n'
            'Mỗi khi thay chữ bằng một giá trị cụ thể, ta nhận được một biểu thức số và tính ra đúng một giá trị.\n'
            'Cách trình bày chuẩn: "Với a = ..., b = ..., giá trị của biểu thức là: ...".',
            'Ví dụ: Tính giá trị của biểu thức m × 4 + n với m = 15 và n = 28.\n'
            'Bước 1: Thay m = 15, n = 28 vào biểu thức: 15 × 4 + 28.\n'
            'Bước 2: Tính nhân trước, cộng sau: 60 + 28 = 88.',
            'Lỗi hay sai: Thay nhầm giá trị của chữ này sang chữ kia, hoặc quên giữ đúng thứ tự nhân chia trước cộng trừ sau khi thay số.'
        ),
        (
            'Dùng tính chất giao hoán, kết hợp & phân phối để tính nhanh',
            'Ba tính chất giúp tính nhẩm cực nhanh:\n'
            '• Giao hoán: a + b = b + a; a × b = b × a.\n'
            '• Kết hợp: Ghép các cặp số cộng ra tròn trăm/nghìn (như 37 + 63 = 100) hoặc nhân ra tròn trăm/nghìn (25 × 4 = 100; 125 × 8 = 1 000).\n'
            '• Phân phối: a × b + a × c = a × (b + c).',
            'Ví dụ: Tính bằng cách thuận tiện nhất: 47 × 68 + 47 × 32.\n'
            'Bước 1: Thấy chung thừa số 47 → đặt 47 ra ngoài: 47 × (68 + 32).\n'
            'Bước 2: 68 + 32 = 100 → 47 × 100 = 4 700.',
            'Lỗi hay sai: Đề yêu cầu "tính bằng cách thuận tiện" nhưng lại đặt tính nhân từng vế rất dài và dễ sai.'
        ),
    ],
    'M05': [
        (
            'Bảng đơn vị đo khối lượng: tấn, tạ, yến, kg, g',
            'Thứ tự từ LỚN đến BÉ: tấn → tạ → yến → kg → (hg → dag →) g.\n'
            'Các mốc đổi bắt buộc thuộc lòng:\n'
            '• 1 tấn = 10 tạ = 100 yến = 1 000 kg.\n'
            '• 1 tạ = 10 yến = 100 kg.\n'
            '• 1 yến = 10 kg;  1 kg = 1 000 g.\n'
            'Đổi từ lớn sang bé thì NHÂN (thêm chữ số 0); đổi từ bé sang lớn thì CHIA (bớt chữ số 0).',
            'Ví dụ: Đổi 3 tấn 45 kg sang kg.\n'
            'Bước 1: 3 tấn = 3 000 kg.\n'
            'Bước 2: 3 000 kg + 45 kg = 3 045 kg.',
            'Lỗi hay sai: Viết 3 tấn 45 kg = 345 kg (quên chữ số 0 ở hàng trăm vì 1 tấn = 1 000 kg, không phải 100 kg!).'
        ),
        (
            'Đơn vị đo thời gian: giây, phút, giờ, ngày, năm, thế kỉ',
            'Các mốc thời gian chuẩn:\n'
            '• 1 phút = 60 giây;  1 giờ = 60 phút;  1 ngày = 24 giờ.\n'
            '• 1 năm thường = 365 ngày; năm nhuận = 366 ngày (tháng 2 có 29 ngày).\n'
            '• 1 thế kỉ = 100 năm. Cách xác định thế kỉ của năm N: Từ năm 1 đến 100 là thế kỉ I; từ 1901 đến 2000 là thế kỉ XX; từ 2001 đến 2100 là thế kỉ XXI.',
            'Ví dụ: Năm 1945 và năm 2026 thuộc thế kỉ nào?\n'
            'Bước 1: Năm 1945 nằm trong khoảng 1901–2000 → thế kỉ XX (20).\n'
            'Bước 2: Năm 2026 nằm trong khoảng 2001–2100 → thế kỉ XXI (21).',
            'Lỗi hay sai: Nghĩ năm 2000 thuộc thế kỉ XXI (thực tế năm 2000 là năm cuối cùng của thế kỉ XX!), hoặc đổi 1 phút = 100 giây.'
        ),
        (
            'Ước lượng đơn vị thực tế & giải bài toán đo lường',
            'Gắn mỗi đơn vị với một vật quen thuộc để không bao giờ chọn nhầm:\n'
            '• 1 g ≈ chiếc kẹp giấy; 1 kg ≈ túi đường/chai nước 1 lít; 1 tấn ≈ một chiếc ô tô con.\n'
            '• 1 giây ≈ một nhịp tim; 1 phút ≈ thời gian rửa tay kỹ.\n'
            'Khi cộng trừ hai số đo hỗn hợp, đổi hết về đơn vị bé nhất rồi mới tính.',
            'Ví dụ: Một xe tải chở 2 tấn 5 tạ gạo, đã giao 1 800 kg. Hỏi trên xe còn bao nhiêu kg gạo?\n'
            'Bước 1: Đổi 2 tấn 5 tạ = 2 000 kg + 500 kg = 2 500 kg.\n'
            'Bước 2: Số gạo còn lại: 2 500 − 1 800 = 700 (kg).',
            'Lỗi hay sai: Cộng trừ trực tiếp khi một số là tạ còn một số là kg.'
        ),
    ],
    'M07': [
        (
            'Đặt tính nhân với số có hai chữ số',
            'Quy tắc 3 bước khi nhân một số với số có hai chữ số:\n'
            'Bước 1 (Tích riêng thứ nhất): Nhân thừa số thứ nhất với chữ số HÀNG ĐƠN VỊ của thừa số thứ hai.\n'
            'Bước 2 (Tích riêng thứ hai): Nhân thừa số thứ nhất với chữ số HÀNG CHỤC, viết LÙI SANG TRÁI MỘT CỘT (vì đó là hàng chục).\n'
            'Bước 3: Cộng hai tích riêng theo từng cột dọc.',
            'Ví dụ: Đặt tính 234 × 25.\n'
            'Bước 1: Tích riêng 1 = 234 × 5 = 1 170.\n'
            'Bước 2: Tích riêng 2 = 234 × 2 = 468 (viết lùi sang trái 1 cột, ứng với 4 680).\n'
            'Bước 3: Cộng lại: 1 170 + 4 680 = 5 850.',
            'Lỗi hay sai: Viết tích riêng thứ hai thẳng hàng với tích riêng thứ nhất (quên lùi sang trái 1 cột), biến 234 × 25 thành 234 × 7!'
        ),
        (
            'Nhân nhẩm với 10, 100, 1 000 & nhân số có tận cùng bằng 0',
            'Quy tắc nhân nhẩm:\n'
            '• Nhân với 10, 100, 1 000: viết thêm 1, 2, 3 chữ số 0 vào bên phải số đó.\n'
            '• Nhân hai số có tận cùng là chữ số 0 (như 320 × 400): nhân phần khác 0 trước (32 × 4 = 128), rồi đếm tổng số chữ số 0 ở tận cùng cả hai thừa số (1 + 2 = 3 số 0) viết thêm vào sau → 128 000.',
            'Ví dụ: Tính nhẩm 250 × 40.\n'
            'Bước 1: Lấy 25 × 4 = 100.\n'
            'Bước 2: Hai thừa số có tổng cộng 1 + 1 = 2 chữ số 0 tận cùng.\n'
            'Bước 3: Viết thêm 2 chữ số 0 vào sau 100 → 10 000.',
            'Lỗi hay sai: Khi 25 × 4 = 100 đã có sẵn số 0, học sinh hay đếm nhầm và viết thiếu số 0 tận cùng.'
        ),
        (
            'Nhân nhẩm với 11 & bài toán thực tế nhiều bước',
            'Mẹo nhân nhẩm số có 2 chữ số với 11:\n'
            '• Nếu tổng 2 chữ số < 10: viết tổng đó vào giữa (ví dụ 35 × 11 → 3 + 5 = 8 → 385).\n'
            '• Nếu tổng 2 chữ số ≥ 10: viết chữ số đơn vị của tổng vào giữa và cộng nhớ 1 vào chữ số hàng chục (ví dụ 68 × 11 → 6 + 8 = 14 → (6+1)48 = 748).',
            'Ví dụ: Một rạp chiếu phim có 18 hàng ghế, mỗi hàng có 25 ghế. Giá vé mỗi ghế là 40 000 đồng. Nếu bán hết vé thì thu được bao nhiêu tiền?\n'
            'Bước 1: Tổng số ghế: 18 × 25 = 9 × 2 × 25 = 9 × 50 = 450 (ghế).\n'
            'Bước 2: Tổng tiền: 450 × 40 000 = 18 000 000 (đồng).',
            'Lỗi hay sai: Tính 68 × 11 thành 6148 thay vì cộng nhớ 1 sang chữ số 6.'
        ),
    ],
    'M08': [
        (
            'Chia cho số có hai chữ số & mẹo ước lượng thương',
            'Khi chia cho số có hai chữ số (ví dụ chia cho 28 hoặc 42), ta ước lượng thương bằng cách LÀM TRÒN số chia về số tròn chục gần nhất:\n'
            '• 42 gần 40 → lấy chữ số đầu chia cho 4 để nhẩm thương.\n'
            '• 28 gần 30 → lấy chữ số đầu chia cho 3 để nhẩm thương.\n'
            'Nếu tích (thương × số chia) lớn hơn số bị chia thì hạ thương xuống 1; nếu số dư lớn hơn hoặc bằng số chia thì tăng thương lên 1.',
            'Ví dụ: Tính 252 : 28.\n'
            'Bước 1: Làm tròn 28 ≈ 30, 252 ≈ 270 → ước lượng thương là 9.\n'
            'Bước 2: Thử nhân: 9 × 28 = 252 (vừa khít!).\n'
            'Kết quả: 252 : 28 = 9.',
            'Lỗi hay sai: Để số dư lớn hơn số chia rồi dừng luôn mà không tăng thương lên.'
        ),
        (
            'Chia cho 10, 100, 1 000 & chia số có tận cùng bằng 0',
            'Quy tắc chia nhẩm:\n'
            '• Chia số tròn chục, tròn trăm, tròn nghìn cho 10, 100, 1 000: bỏ bớt 1, 2, 3 chữ số 0 ở tận cùng bên phải.\n'
            '• Khi cả số bị chia và số chia đều có chữ số 0 tận cùng (như 4 200 : 60), ta cùng xóa bớt số lượng chữ số 0 BẰNG NHAU ở cả hai số → 420 : 6 = 70.',
            'Ví dụ: Tính 7 200 : 80 và kiểm tra lại.\n'
            'Bước 1: Cùng xóa 1 chữ số 0 ở cả hai số: 720 : 8.\n'
            'Bước 2: 720 : 8 = 90.\n'
            'Kiểm tra ngược: 90 × 80 = 7 200 (đúng).',
            'Lỗi hay sai: Xóa hết cả 2 số 0 của 7 200 trong khi số chia 80 chỉ có 1 số 0, làm kết quả sai gấp 10 lần!'
        ),
        (
            'Giải bài toán chia trong tình huống thực tế',
            'Trong thực tế, phép chia giúp trả lời 2 câu hỏi:\n'
            '• Chia đều: "Mỗi nhóm được bao nhiêu?" (lấy Tổng : Số nhóm).\n'
            '• Chia theo nhóm: "Chia được mấy nhóm?" (lấy Tổng : Số lượng 1 nhóm).\n'
            'Luôn thử lại bằng công thức: Thương × Số chia + Số dư = Số bị chia.',
            'Ví dụ: Xếp 380 hộp sữa vào các thùng, mỗi thùng 24 hộp. Hỏi xếp được nhiều nhất mấy thùng đầy và còn thừa mấy hộp?\n'
            'Bước 1: Đặt tính 380 : 24: 38 : 24 = 1 (dư 14); hạ 0 được 140; 140 : 24 = 5 (vì 5 × 24 = 120), dư 20.\n'
            'Bước 2: Kết luận: 15 thùng đầy và còn thừa 20 hộp.\n'
            'Kiểm tra: 15 × 24 + 20 = 360 + 20 = 380 (đúng).',
            'Lỗi hay sai: Quên hạ chữ số 0 ở thương khi số bị chia nhỏ hơn số chia ở bước chia giữa chừng.'
        ),
    ],
    'M09': [
        (
            'Tìm số trung bình cộng là "san đều tổng"',
            'Quy tắc: Muốn tìm trung bình cộng của nhiều số, ta tính TỔNG của các số đó rồi CHIA cho SỐ CÁC SỐ HẠNG.\n'
            'Hiểu bằng hình ảnh: Trung bình cộng giống như đổ tất cả nước ở mấy cốc khác nhau vào một bình lớn rồi chia đều lại cho từng cốc.\n'
            'Mẹo tự kiểm: Số trung bình cộng LUÔN nằm giữa số bé nhất và số lớn nhất!',
            'Ví dụ: Tìm trung bình cộng của 3 số: 18; 24 và 30.\n'
            'Bước 1: Tính tổng: 18 + 24 + 30 = 72.\n'
            'Bước 2: Chia cho 3 số hạng: 72 : 3 = 24.\n'
            'Kiểm tra: 18 < 24 < 30 (hợp lý).',
            'Lỗi hay sai: Có 4 số hạng (trong đó có một số bằng 0) nhưng lại chỉ chia cho 3 vì bỏ quên số 0!'
        ),
        (
            'Tìm tổng & tìm số còn thiếu khi biết trung bình cộng',
            'Công thức ngược cực quan trọng:\n'
            '• Tổng của n số = Trung bình cộng × n.\n'
            'Muốn tìm một số chưa biết khi biết trung bình cộng và các số còn lại:\n'
            'Bước 1: Tính Tổng của tất cả các số (= TBC × số các số hạng).\n'
            'Bước 2: Lấy Tổng trừ đi các số đã biết.',
            'Ví dụ: Trung bình cộng của 3 bài kiểm tra là 8 điểm. Hai bài đầu Lan được 7 điểm và 8 điểm. Hỏi bài thứ ba Lan được mấy điểm?\n'
            'Bước 1: Tổng điểm 3 bài: 8 × 3 = 24 (điểm).\n'
            'Bước 2: Điểm bài thứ ba: 24 − (7 + 8) = 24 − 15 = 9 (điểm).',
            'Lỗi hay sai: Quên nhân trung bình cộng với số các số hạng mà lấy thẳng trung bình cộng trừ đi các số đã biết.'
        ),
        (
            'Bài toán trung bình cộng kết hợp Tổng – Hiệu',
            'Khi đề cho biết "Trung bình cộng của hai số là A, hiệu của hai số là B":\n'
            'Bước 1: Đổi trung bình cộng thành TỔNG hai số: Tổng = A × 2.\n'
            'Bước 2: Áp dụng ngay công thức Tổng – Hiệu quen thuộc:\n'
            '• Số lớn = (Tổng + Hiệu) : 2;  Số bé = (Tổng − Hiệu) : 2.',
            'Ví dụ: Trung bình cộng của hai số là 25, biết số lớn hơn số bé 8 đơn vị. Tìm hai số đó.\n'
            'Bước 1: Tổng hai số là: 25 × 2 = 50.\n'
            'Bước 2: Số lớn = (50 + 8) : 2 = 29; Số bé = 50 − 29 = 21.\n'
            'Kiểm tra: (29 + 21) : 2 = 25 và 29 − 21 = 8 (đúng).',
            'Lỗi hay sai: Lấy thẳng 25 làm Tổng thay vì nhân 2 lên thành 50!'
        ),
    ],
    'M10': [
        (
            'Bài toán Rút về đơn vị (Dạng thuận & Dạng nghịch)',
            'Phương pháp 2 bước cho bài toán Rút về đơn vị:\n'
            '• Bước 1 (Rút về 1 đơn vị): Tìm giá trị của 1 phần (1 quyển, 1 hộp, 1 giờ...) bằng phép CHIA.\n'
            '• Bước 2: Dùng giá trị 1 phần vừa tìm để tính đáp số (nhân lên nếu biết số phần, hoặc chia tiếp nếu biết tổng mới).',
            'Ví dụ: Mua 5 quyển vở hết 40 000 đồng. Hỏi mua 8 quyển vở như thế hết bao nhiêu tiền?\n'
            'Bước 1 (Giá 1 quyển): 40 000 : 5 = 8 000 (đồng).\n'
            'Bước 2 (Giá 8 quyển): 8 000 × 8 = 64 000 (đồng).',
            'Lỗi hay sai: Ở bước 2 không đọc kỹ đề hỏi "tổng tiền" (nhân) hay "số quyển mua được" (chia).'
        ),
        (
            'Lập kế hoạch giải bài toán lời văn 2–3 bước',
            'Khi gặp bài toán dài có nhiều dữ kiện, đừng vội viết phép tính ngay — hãy đi ngược từ câu hỏi:\n'
            'Bước 1: Đề hỏi cái gì? Muốn tính nó cần biết 2 thông tin nào?\n'
            'Bước 2: Thông tin nào đề đã cho, thông tin nào phải tính trước?\n'
            'Bước 3: Viết từng lời giải rõ ràng, ghi đúng đơn vị ở cuối mỗi dòng.',
            'Ví dụ: Cửa hàng có 6 thùng cam, mỗi thùng 15 kg. Buổi sáng bán được 38 kg. Hỏi còn lại bao nhiêu kg cam?\n'
            'Bước 1 (Tổng số cam ban đầu): 6 × 15 = 90 (kg).\n'
            'Bước 2 (Số cam còn lại): 90 − 38 = 52 (kg).',
            'Lỗi hay sai: Cộng hoặc trừ nhầm số thùng (6) với số ki-lô-gam (38) khi chưa đổi ra tổng số kg.'
        ),
        (
            'So sánh phương án mua sắm & kiểm tra điều kiện ngân sách',
            'Khi đề yêu cầu chọn cách mua tiết kiệm hơn hoặc kiểm tra xem có đủ tiền không:\n'
            'Bước 1: Tính tổng chi phí của TỪNG phương án (ví dụ: mua lẻ từng chai so với mua cả lốc 6 chai).\n'
            'Bước 2: So sánh hai tổng tiền (hoặc so với ngân sách đang có) rồi trả lời rõ ràng phương án nào lợi hơn và tiết kiệm bao nhiêu tiền.',
            'Ví dụ: Sữa bán lẻ 8 000 đồng/hộp, hoặc bán theo lốc 4 hộp giá 29 000 đồng. Mua 8 hộp theo lốc rẻ hơn mua lẻ bao nhiêu tiền?\n'
            'Bước 1: Mua lẻ 8 hộp: 8 × 8 000 = 64 000 (đồng).\n'
            'Bước 2: Mua 8 hộp = 2 lốc: 2 × 29 000 = 58 000 (đồng).\n'
            'Bước 3: Rẻ hơn: 64 000 − 58 000 = 6 000 (đồng).',
            'Lỗi hay sai: Quên đổi 8 hộp thành 2 lốc, lấy 8 × 29 000.'
        ),
    ],
    'M14': [
        (
            'Đọc dãy số liệu, bảng thống kê & biểu đồ cột',
            'Khi đọc biểu đồ cột, em làm theo thứ tự sau.\n'
            '• Nhìn trục ngang (tên các nhóm: lớp, ngày, loại sách...).\n'
            '• Nhìn trục đứng (số lượng và đơn vị; chú ý mỗi vạch cách nhau 1, 2, 5 hay 10 đơn vị!).\n'
            '• Đọc số ghi ngay trên đỉnh mỗi cột để tìm cột cao nhất (nhiều nhất), thấp nhất (ít nhất) và hiệu giữa hai cột.',
            'Ví dụ: Biểu đồ số sách đọc trong tháng của 4 bạn: An 8 quyển, Bình 12 quyển, Chi 6 quyển, Dũng 10 quyển. Bạn đọc nhiều nhất hơn bạn đọc ít nhất mấy quyển?\n'
            'Bước 1: Bạn đọc nhiều nhất là Bình (12 quyển), ít nhất là Chi (6 quyển).\n'
            'Bước 2: Bình đọc nhiều hơn Chi: 12 − 6 = 6 (quyển).',
            'Lỗi hay sai: Đếm số ô trên trục đứng rồi quên nhân với giá trị của 1 ô (ví dụ mỗi ô ứng với 5 quyển).'
        ),
        (
            'Thu thập dữ liệu, tính tổng & trung bình từ biểu đồ',
            'Từ bảng thống kê hoặc biểu đồ cột, ta thường phải làm 3 phép tính:\n'
            '• Tổng số liệu: cộng giá trị của tất cả các cột.\n'
            '• Trung bình cộng: lấy Tổng chia cho số cột.\n'
            '• Đếm số nhóm đạt điều kiện (ví dụ: có mấy lớp đọc trên 10 quyển?).',
            'Ví dụ: Với số liệu 4 bạn (8, 12, 6, 10 quyển), tính tổng và trung bình mỗi bạn.\n'
            'Bước 1: Tổng số sách: 8 + 12 + 6 + 10 = 36 (quyển).\n'
            'Bước 2: Trung bình mỗi bạn đọc: 36 : 4 = 9 (quyển).',
            'Lỗi hay sai: Nhầm giữa "số bạn đọc trên 9 quyển" (2 bạn: Bình và Dũng) với "tổng số sách của các bạn đó" (22 quyển).'
        ),
        (
            'Kiểm tra kết luận đúng/sai từ số liệu thống kê',
            'Khi đề đưa ra một nhận xét và hỏi "Đúng hay Sai?", chỉ được kết luận dựa trên ĐÚNG SỐ LIỆU có trong bảng/biểu đồ:\n'
            '• Kiểm tra cẩn thận các từ: "nhiều hơn", "ít hơn", "gấp đôi", "bằng tổng của...".\n'
            '• Không tự suy đoán điều không có trong bảng (ví dụ: tháng này đọc nhiều không chắc chắn tháng sau cũng đọc nhiều nhất).',
            'Ví dụ: Nhận xét "Số sách của Bình gấp đôi số sách của Chi" đúng hay sai? (Bình: 12, Chi: 6).\n'
            'Bước 1: Kiểm tra 6 × 2 = 12 → khớp với số liệu của Bình.\n'
            'Bước 2: Kết luận nhận xét ĐÚNG.',
            'Lỗi hay sai: Nhìn bằng mắt ước lượng cột cao gấp đôi mà không kiểm tra con số cụ thể trên trục đứng.'
        ),
    ],
    'M15': [
        (
            'Khái niệm phân số: Tử số & Mẫu số',
            'Khi chia một hình (hoặc một vật) thành b phần BẰNG NHAU rồi lấy a phần, ta viết phân số a/b:\n'
            '• Mẫu số (b, viết dưới gạch ngang): cho biết toàn thể được chia thành mấy phần bằng nhau (mẫu số LUÔN KHÁC 0).\n'
            '• Tử số (a, viết trên gạch ngang): cho biết số phần bằng nhau được lấy/tô màu.\n'
            'Mọi phép chia hai số tự nhiên a : b (b ≠ 0) đều viết được thành phân số a/b.',
            'Ví dụ: Một chiếc bánh chia thành 8 miếng bằng nhau, Lan ăn 3 miếng. Viết phân số chỉ phần bánh Lan đã ăn và phần bánh còn lại.\n'
            'Bước 1: Toàn bộ chiếc bánh là 8 phần bằng nhau → mẫu số là 8.\n'
            'Bước 2: Lan ăn 3 miếng → 3/8 chiếc bánh. Còn lại 8 − 3 = 5 miếng → 5/8 chiếc bánh.',
            'Lỗi hay sai: Viết ngược tử số và mẫu số (viết 8/3 thay vì 3/8), hoặc đếm phần không bằng nhau.'
        ),
        (
            'Phân số của nhóm đồ vật & vị trí trên tia số',
            'Phân số không chỉ dùng cho 1 cái bánh mà còn dùng cho 1 nhóm đồ vật (ví dụ 5 quả táo trong rổ có 12 quả là 5/12 số quả).\n'
            'Trên tia số từ 0 đến 1: chia đoạn từ 0 đến 1 thành b đoạn nhỏ bằng nhau, mỗi vạch nhỏ ứng với 1/b, 2/b, ..., b/b (= 1).',
            'Ví dụ: Trong hộp có 4 bút xanh và 5 bút đỏ. Viết phân số chỉ số bút xanh so với cả hộp.\n'
            'Bước 1: Tổng số bút trong hộp là 4 + 5 = 9 (chiếc) → mẫu số là 9.\n'
            'Bước 2: Số bút xanh là 4 → phân số là 4/9.',
            'Lỗi hay sai: Viết 4/5 (lấy bút xanh chia bút đỏ) thay vì 4/9 (bút xanh so với TỔNG cả hộp)!'
        ),
        (
            'So sánh phân số với 1',
            'Ba quy tắc so sánh cực nhanh một phân số với 1:\n'
            '• Tử số < Mẫu số  ⇒  Phân số BÉ HƠN 1 (ví dụ 3/5 < 1).\n'
            '• Tử số = Mẫu số  ⇒  Phân số BẰNG 1 (ví dụ 5/5 = 1).\n'
            '• Tử số > Mẫu số  ⇒  Phân số LỚN HƠN 1 (ví dụ 7/5 > 1).',
            'Ví dụ: Phân loại các phân số 4/7; 9/9; 11/8 so với 1.\n'
            'Bước 1: 4 < 7 nên 4/7 < 1.\n'
            'Bước 2: 9 = 9 nên 9/9 = 1.\n'
            'Bước 3: 11 > 8 nên 11/8 > 1.',
            'Lỗi hay sai: Nhầm phân số có tử lớn hơn mẫu (như 11/8) là "phân số sai" — thực tế đó là phân số lớn hơn 1 hoàn toàn hợp lệ!'
        ),
    ],
    'M16': [
        (
            'Tính chất cơ bản của phân số & Phân số bằng nhau',
            'Tính chất quan trọng nhất của phân số:\n'
            '• Nếu NHÂN cả tử số và mẫu số với cùng một số tự nhiên khác 0 thì được một phân số BẰNG phân số đã cho.\n'
            '• Nếu CHIA hết cả tử số và mẫu số cho cùng một số tự nhiên khác 0 thì cũng được một phân số BẰNG phân số đã cho.\n'
            'Cấm tuyệt đối: Cộng hoặc trừ cùng một số vào tử và mẫu sẽ LÀM THAY ĐỔI giá trị phân số!',
            'Ví dụ: Tìm 2 phân số bằng phân số 2/3.\n'
            'Bước 1: Nhân cả tử và mẫu với 2: (2 × 2)/(3 × 2) = 4/6.\n'
            'Bước 2: Nhân cả tử và mẫu với 5: (2 × 5)/(3 × 5) = 10/15.\n'
            'Vậy 2/3 = 4/6 = 10/15.',
            'Lỗi hay sai: Cộng thêm 2 vào cả tử và mẫu (2/3 thành 4/5) rồi tưởng chúng bằng nhau!'
        ),
        (
            'Rút gọn phân số đến tối giản',
            'Phân số TỐI GIẢN là phân số mà tử số và mẫu số KHÔNG cùng chia hết cho số tự nhiên nào lớn hơn 1.\n'
            'Cách rút gọn nhanh: Kiểm tra dấu hiệu chia hết cho 2, 3, 5, 9 để chia cả tử và mẫu nhiều lần cho đến khi không thể chia chung được nữa.',
            'Ví dụ: Rút gọn phân số 24/36 đến tối giản.\n'
            'Bước 1: Cả 24 và 36 đều chia hết cho 12 (hoặc chia dần cho 2 rồi cho 6).\n'
            'Bước 2: 24/36 = (24 : 12)/(36 : 12) = 2/3.\n'
            'Kiểm tra: 2 và 3 không cùng chia hết cho số nào > 1 → đã tối giản.',
            'Lỗi hay sai: Mới chia cho 2 ra 12/18 rồi dừng lại luôn (chưa rút gọn đến tối giản!).'
        ),
        (
            'Tìm số còn thiếu trong cặp phân số bằng nhau',
            'Khi gặp dạng a/b = ?/d (hoặc a/b = c/?):\n'
            'Bước 1: So sánh cặp đã biết đầy đủ (mẫu với mẫu, hoặc tử với tử) xem nó đã NHÂN hay CHIA cho mấy.\n'
            'Bước 2: Làm ĐÚNG phép nhân (hoặc chia) đó cho cặp còn lại để tìm dấu ?.',
            'Ví dụ: Tìm số thích hợp điền vào dấu ?:  3/5 = ?/20.\n'
            'Bước 1: Mẫu số tăng từ 5 lên 20, tức là đã nhân với 4 (vì 20 : 5 = 4).\n'
            'Bước 2: Nhân tử số với 4: ? = 3 × 4 = 12. Vậy 3/5 = 12/20.',
            'Từ 5 đến 20, em nhân với 4. Hãy nhân cả tử với 4 để được 12/20. Nếu cùng cộng 15, em được 18/20, lớn hơn 12/20 nên phân số đã thay đổi.'
        ),
    ],
    'M17': [
        (
            'So sánh hai phân số cùng mẫu số & cùng tử số',
            'Hai quy tắc đối lập cần nhớ rõ:\n'
            '• CÙNG MẪU SỐ: Phân số nào có tử số LỚN HƠN thì lớn hơn (ví dụ 5/7 > 3/7).\n'
            '• CÙNG TỬ SỐ: Phân số nào có mẫu số BÉ HƠN thì LỚN HƠN (chia càng ít phần thì mỗi miếng bánh càng to! Ví dụ 1/3 > 1/5).',
            'Ví dụ: So sánh 4/9 với 7/9 và so sánh 3/5 với 3/8.\n'
            'Bước 1: Cùng mẫu 9, vì 4 < 7 nên 4/9 < 7/9.\n'
            'Bước 2: Cùng tử 3, vì 5 < 8 nên 3/5 > 3/8.',
            'Lỗi hay sai: Thấy 8 > 5 nên vội kết luận 3/8 > 3/5 — quên quy tắc cùng tử thì mẫu càng bé phân số càng lớn!'
        ),
        (
            'Quy đồng mẫu số để so sánh phân số khác mẫu',
            'Khi hai phân số khác cả tử lẫn mẫu:\n'
            '• Trường hợp đặc biệt (nhanh): Nếu mẫu lớn chia hết cho mẫu bé (như 8 chia hết cho 4), chỉ cần quy đồng 1 phân số về mẫu lớn!\n'
            '• Trường hợp chung: Nhân cả tử và mẫu của phân số này với mẫu của phân số kia, rồi so sánh tử số.',
            'Ví dụ: So sánh 3/4 và 5/6.\n'
            'Bước 1: Chọn mẫu số chung là 12 (vì 12 chia hết cho cả 4 và 6).\n'
            'Bước 2: 3/4 = 9/12 và 5/6 = 10/12.\n'
            'Bước 3: Vì 9/12 < 10/12 nên 3/4 < 5/6.',
            'Lỗi hay sai: Nhân mẫu số để quy đồng nhưng quên nhân tử số với cùng số đó.'
        ),
        (
            'So sánh nhanh bằng mốc 1 & phần bù đến 1',
            'Mẹo thi hay dùng khi mẫu số rất lớn:\n'
            '• So sánh qua mốc 1: Nếu phân số A < 1 còn phân số B > 1 thì chắc chắn A < B (không cần quy đồng!).\n'
            '• Phần bù đến 1: Với 2 phân số nhỏ hơn 1 (như 98/99 và 99/100), phân số nào thiếu ÍT hơn để đủ 1 thì phân số đó LỚN HƠN.',
            'Ví dụ: So sánh 7/8 và 9/7.\n'
            'Bước 1: Vì 7 < 8 nên 7/8 < 1.\n'
            'Bước 2: Vì 9 > 7 nên 9/7 > 1.\n'
            'Bước 3: Vì 7/8 < 1 và 9/7 > 1 nên 7/8 < 9/7.',
            'Lỗi hay sai: Cắm đầu quy đồng mẫu lớn mà không để ý một phân số bé hơn 1, một phân số lớn hơn 1.'
        ),
    ],
    'M21': [
        (
            'Giải bài toán có chuỗi hành động phân số (Lần 1, Lần 2)',
            'Khi gặp bài toán "lần thứ nhất dùng..., lần thứ hai dùng...", phải đọc cực kỹ xem lần 2 tính theo CẢ TỔNG ban đầu hay theo PHẦN CÒN LẠI:\n'
            '• Nếu cả hai lần đều tính theo tổng ban đầu: Tổng phần đã dùng = Lần 1 + Lần 2; Phần còn lại = 1 − (Lần 1 + Lần 2).\n'
            '• Sau đó nhân với tổng ban đầu để ra số lượng thật.',
            'Ví dụ: Kho có 45 tấn gạo. Ngày đầu xuất 1/5 số gạo, ngày sau xuất 2/5 số gạo ban đầu. Hỏi kho còn mấy tấn?\n'
            'Bước 1: Tổng phần gạo đã xuất: 1/5 + 2/5 = 3/5 (số gạo).\n'
            'Bước 2: Phần gạo còn lại: 1 − 3/5 = 2/5 (số gạo).\n'
            'Bước 3: Số tấn gạo còn lại: 45 × 2/5 = 18 (tấn).',
            'Lỗi hay sai: Lấy 45 − 1/5 − 2/5 (trừ tấn cho phân số không có đơn vị!).'
        ),
        (
            'Kết hợp phân số với đơn vị đo lường',
            'Khi gặp "3/4 giờ = ? phút" hoặc "2/5 mét = ? cm":\n'
            'Bước 1: Đổi 1 đơn vị lớn ra đơn vị nhỏ (1 giờ = 60 phút; 1 m = 100 cm; 1 kg = 1 000 g).\n'
            'Bước 2: Lấy số vừa đổi NHÂN với phân số (tức là chia cho mẫu rồi nhân với tử).',
            'Ví dụ: Đổi 3/4 giờ ra phút và 2/5 kg ra gam.\n'
            'Bước 1: 1 giờ = 60 phút → 3/4 giờ = 60 × 3/4 = 45 (phút).\n'
            'Bước 2: 1 kg = 1 000 g → 2/5 kg = 1 000 × 2/5 = 400 (g).',
            'Lỗi hay sai: Nhầm 3/4 giờ = 34 phút hoặc chia nhầm 60 cho tử số thay vì chia cho mẫu số.'
        ),
        (
            'Tự lập phương án & kiểm tra đáp số bằng cộng ngược',
            'Sau khi giải xong bài toán phân số nhiều bước, luôn kiểm tra bằng cách cộng tất cả các phần (lần 1 + lần 2 + phần còn lại) xem có bằng ĐÚNG tổng ban đầu không.',
            'Ví dụ: Kho có 45 tấn gạo. Hai ngày lần lượt xuất 1/5 và 2/5 số gạo ban đầu. Một bạn tính còn 18 tấn. Em thử cộng ngược để kiểm tra.\n'
            'Bước 1: Ngày đầu xuất: 45 × 1/5 = 9 (tấn).\n'
            'Bước 2: Ngày sau xuất: 45 × 2/5 = 18 (tấn).\n'
            'Bước 3: Em cộng số đã dùng với số còn lại để kiểm tra. Ta có 9 + 18 + 18 = 45 tấn, đúng bằng số lúc đầu.',
            'Lỗi hay sai: Không kiểm tra tổng các phần, nên không phát hiện ra mình đã tính dư hoặc thiếu.'
        ),
    ],
    'M22': [
        (
            'Ghi nhận kết quả trò chơi lặp (Tung xu, rút thẻ, gieo xúc xắc)',
            'Khi lặp lại một thí nghiệm nhiều lần (như tung đồng xu 10 lần hoặc gieo xúc xắc 12 lần):\n'
            '• Dùng bảng kiểm đếm (vạch gạch hoặc ghi N/S) để không bị sót lượt nào.\n'
            '• Tổng số lần xuất hiện của tất cả các mặt PHẢI BẰNG đúng tổng số lượt thử.',
            'Ví dụ: Gieo xúc xắc 10 lần, ghi được: 6 lần ra mặt chẵn (2, 4, 6). Hỏi có mấy lần ra mặt lẻ?\n'
            'Bước 1: Mỗi lượt chỉ có thể ra chẵn hoặc lẻ.\n'
            'Bước 2: Số lần ra mặt lẻ = 10 − 6 = 4 (lần).',
            'Lỗi hay sai: Cộng tổng các kết quả không khớp với tổng số lần thực hiện thí nghiệm.'
        ),
        (
            'Phân biệt 3 khả năng: Chắc chắn · Có thể · Không thể',
            'Ba mức độ xảy ra của một sự kiện:\n'
            '• CHẮC CHẮN xảy ra: Mọi kết quả đều thỏa mãn (ví dụ: trong hộp chỉ có bóng đỏ, lấy ra 1 quả chắc chắn là bóng đỏ).\n'
            '• KHÔNG THỂ xảy ra: Không có kết quả nào thỏa mãn (ví dụ: hộp chỉ có bóng đỏ, không thể lấy ra bóng xanh).\n'
            '• CÓ THỂ xảy ra: Vừa có khả năng xảy ra, vừa có khả năng không xảy ra (ví dụ: hộp có cả bóng đỏ và bóng xanh).',
            'Ví dụ: Hộp chỉ có 5 viên bi xanh và 2 viên bi vàng. Lấy ngẫu nhiên 1 viên. Có thể lấy được bi đỏ không? Những màu nào có thể lấy được?\n'
            'Bước 1: "Lấy được bi đỏ" → KHÔNG THỂ (vì không có bi đỏ).\n'
            'Bước 2: "Lấy được bi xanh hoặc vàng" → CHẮC CHẮN.\n'
            'Bước 3: "Lấy được bi vàng" → CÓ THỂ (dù ít bi vàng hơn bi xanh).',
            'Lỗi hay sai: Thấy chỉ có 2 bi vàng ít hơn 5 bi xanh nên kết luận "không thể lấy được bi vàng" — chỉ cần có ít nhất 1 bi vàng là vẫn CÓ THỂ!'
        ),
        (
            'Hiểu đúng về sự ngẫu nhiên: Dữ liệu cũ không ép kết quả lần tới',
            'Với đồng xu hay xúc xắc bình thường, mỗi lần tung là hoàn toàn độc lập:\n'
            '• Dù 3 lần trước đều ra mặt Ngửa, lần thứ 4 vẫn CÓ THỂ ra Ngửa hoặc Sấp (không hề "chắc chắn phải ra Sấp"!).\n'
            '• Thống kê giúp mô tả những gì đã xảy ra, nên chưa cho biết chắc điều gì sẽ xảy ra ở lượt tiếp theo.',
            'Ví dụ: Nam tung đồng xu 4 lần liên tiếp đều ra mặt Sấp. Lần thứ 5 Nam nói: "Chắc chắn lần này ra Ngửa!". Nam nói đúng hay sai?\n'
            'Bước 1: Đồng xu vẫn có đủ 2 mặt Sấp và Ngửa ở lần tung thứ 5.\n'
            'Bước 2: Nam nói SAI — lần thứ 5 chỉ là "có thể" ra Ngửa (và cũng có thể lại ra Sấp).',
            'Lỗi hay sai: Tin vào "đến lượt phải đổi mặt" khi tung đồng xu hoặc gieo xúc xắc.'
        ),
    ],
}

def _svg4(title, body):
    t = html.escape(title)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 470">'
        '<rect width="800" height="470" rx="20" fill="#fbfcf6"/>'
        f'<text x="30" y="42" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">{t}</text>'
        f'{body}</svg>'
    )

def custom_grade4_svg(uid):
    if uid == 'M04':
        return _svg4('Góc nhọn · Góc vuông · Góc tù · Góc bẹt', (
            '<line x1="65" y1="220" x2="185" y2="220" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="65" y1="220" x2="150" y2="125" stroke="#2f664b" stroke-width="3.5"/>'
            '<path d="M 110 220 A 45 45 0 0 0 96 186" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="68" y="256" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Nhọn (&lt; 90°)</text>'
            '<line x1="250" y1="220" x2="365" y2="220" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="250" y1="220" x2="250" y2="115" stroke="#2f664b" stroke-width="3.5"/>'
            '<polyline points="250,195 275,195 275,220" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="245" y="256" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Vuông (90°)</text>'
            '<line x1="470" y1="220" x2="575" y2="220" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="470" y1="220" x2="412" y2="132" stroke="#2f664b" stroke-width="3.5"/>'
            '<path d="M 510 220 A 40 40 0 0 0 448 186" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="425" y="256" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Tù (90°–180°)</text>'
            '<line x1="615" y1="220" x2="755" y2="220" stroke="#2f664b" stroke-width="3.5"/>'
            '<circle cx="685" cy="220" r="5" fill="#c85a32"/>'
            '<path d="M 720 220 A 35 35 0 0 0 650 220" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="640" y="256" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Bẹt (180°)</text>'
            '<rect x="95" y="318" width="610" height="96" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="125" y="356" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Mẹo đo góc không đọc nhầm vòng số:</text>'
            '<text x="125" y="390" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">Đặt tâm thước trùng đỉnh, một cạnh trùng 0°, so với góc vuông 90° trước!</text>'
        ))
    if uid == 'M11':
        return _svg4('Chu vi & Diện tích hình chữ nhật, hình vuông', (
            '<rect x="80" y="105" width="320" height="190" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<text x="200" y="92" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">dài a = 8 cm</text>'
            '<text x="412" y="205" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">rộng b = 5 cm</text>'
            '<text x="135" y="206" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">S = a × b = 40 cm²</text>'
            '<rect x="545" y="120" width="170" height="170" fill="#f3e5c7" stroke="#8a5a1e" stroke-width="3"/>'
            '<text x="585" y="106" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#6f4b18">cạnh a</text>'
            '<text x="572" y="212" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#6f4b18">S = a × a</text>'
            '<rect x="80" y="340" width="640" height="90" rx="14" fill="#244d3e"/>'
            '<text x="115" y="376" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">Chu vi (đường bao): P = (a + b) × 2   |   Nửa chu vi: P : 2 = a + b</text>'
            '<text x="115" y="408" font-family="Arial,sans-serif" font-size="18" fill="#d9ebd3">Đổi diện tích mỗi bậc × 100:  1 m² = 100 dm²  ·  1 dm² = 100 cm²</text>'
        ))
    if uid == 'M12':
        return _svg4('Hai đường thẳng vuông góc & song song', (
            # Perpendicular
            '<line x1="100" y1="245" x2="340" y2="245" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="220" y1="105" x2="220" y2="335" stroke="#c85a32" stroke-width="3.5"/>'
            '<polyline points="220,220 245,220 245,245" fill="none" stroke="#c85a32" stroke-width="2.5"/>'
            '<text x="120" y="378" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Vuông góc (cắt nhau 90°)</text>'
            # Parallel
            '<line x1="455" y1="155" x2="725" y2="155" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="455" y1="255" x2="725" y2="255" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="590" y1="155" x2="590" y2="255" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="6 5"/>'
            '<text x="455" y="378" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Song song (không bao giờ cắt nhau)</text>'
            '<text x="105" y="425" font-family="Arial,sans-serif" font-size="18" fill="#466357">Trên mặt giấy, hai đường khác nhau cùng vuông góc với d thì song song.</text>'
        ))
    if uid == 'M13':
        return _svg4('Hình bình hành & Hình thoi', (
            # Parallelogram
            '<polygon points="115,130 355,130 295,290 55,290" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<text x="195" y="116" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">cạnh a</text>'
            '<text x="335" y="220" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">cạnh b</text>'
            '<text x="80" y="340" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Hình bình hành</text>'
            '<text x="80" y="370" font-family="Arial,sans-serif" font-size="17" fill="#466357">2 cặp cạnh đối song song &amp; bằng nhau</text>'
            '<text x="80" y="398" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">Chu vi = (a + b) × 2</text>'
            # Rhombus
            '<polygon points="590,105 720,210 590,315 460,210" fill="#f3e5c7" stroke="#8a5a1e" stroke-width="3"/>'
            '<line x1="590" y1="105" x2="590" y2="315" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="7 5"/>'
            '<line x1="460" y1="210" x2="720" y2="210" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="7 5"/>'
            '<polyline points="590,192 608,192 608,210" fill="none" stroke="#c85a32" stroke-width="2"/>'
            '<text x="485" y="340" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#6f4b18">Hình thoi (4 cạnh bằng nhau)</text>'
            '<text x="485" y="370" font-family="Arial,sans-serif" font-size="17" fill="#6f4b18">2 đường chéo vuông góc nhau</text>'
            '<text x="485" y="398" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#8a5a1e">Chu vi = a × 4</text>'
        ))
    return None

def apply_deep_grade4(units, assets_dir):
    """Apply deep Grade 4 lessons and custom geometry SVGs."""
    for uid, lesson_tuples in GRADE4_DEEP.items():
        if uid not in units:
            continue
        units[uid]['lessons'] = [
            dict(title=t, body=b, example=e, trap=tr)
            for (t, b, e, tr) in lesson_tuples
        ]
    for uid in ['M04', 'M11', 'M12', 'M13']:
        svg_text = custom_grade4_svg(uid)
        if svg_text:
            (assets_dir / f'{uid}.svg').write_text(svg_text, encoding='utf-8')
