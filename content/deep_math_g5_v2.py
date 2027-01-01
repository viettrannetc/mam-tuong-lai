"""Upgraded, intuitive, self-study Grade 5 Math theory (14 topics × 3 lessons = 42 lessons)."""

GRADE5_LESSONS_V2 = {
    'G05T01': [
        (
            'Phân số tương đương, rút gọn & quy đồng',
            'Hiểu trực quan: Hãy tưởng tượng một chiếc bánh cắt làm 4 phần bằng nhau rồi ăn 3 phần (3/4). Nếu cắt đôi từng miếng thành 8 phần nhỏ thì phần đã ăn đúng bằng 6 miếng (6/8) — lượng bánh KHÔNG ĐỔI!\n'
            '• Tính chất cơ bản: Nhân hoặc chia cả tử số và mẫu số với cùng một số tự nhiên khác 0 thì được phân số mới bằng phân số đã cho.\n'
            '• Rút gọn phân số: Chia cả tử và mẫu cho ước chung lớn hơn 1 cho đến khi không còn chia chung được nữa (phân số tối giản).\n'
            '• Quy đồng mẫu số: Chọn mẫu số chung nhỏ nhất (ưu tiên mẫu lớn nếu nó chia hết cho mẫu bé), rồi nhân cả tử và mẫu từng phân số để đưa về cùng mẫu.\n'
            'Công thức: Cộng/trừ phân số cùng mẫu: a/m ± b/m = (a ± b)/m (giữ nguyên mẫu số, chỉ cộng/trừ tử số).\n'
            'Vận dụng: Dùng để tính nhanh tổng/hiệu phân số, so sánh phân số và giải bài toán gom phần nguyên liệu trong đời sống.',
            'Ví dụ: Tính 2/3 + 5/6 − 1/4.\n'
            'Bước 1: Tìm mẫu số chung nhỏ nhất của 3, 6 và 4 là 12.\n'
            'Bước 2: Quy đồng về mẫu 12: 2/3 = 8/12; 5/6 = 10/12; 1/4 = 3/12.\n'
            'Bước 3: Giữ nguyên mẫu 12, tính tử số: (8 + 10 − 3)/12 = 15/12.\n'
            'Bước 4: Rút gọn cho 3: 15/12 = 5/4.\n'
            'Kiểm tra lại: 8/12 + 10/12 = 18/12 = 1,5; trừ 0,25 còn 1,25 = 5/4 (đúng).',
            'Sai: Cộng luôn cả mẫu số (viết 2/3 + 1/6 = 3/9) hoặc quên rút gọn kết quả 15/12.\n'
            'Đúng: Luôn quy đồng về cùng mẫu trước, chỉ cộng/trừ tử số và rút gọn kết quả về tối giản.'
        ),
        (
            'Hỗn số & Bốn phép tính với phân số',
            'Hiểu trực quan: Hỗn số 1 và 2/3 nghĩa là có 1 chiếc bánh nguyên (3/3) cộng thêm 2/3 chiếc bánh nữa → tổng cộng 5/3 chiếc bánh. Còn phép chia cho 1/2 nghĩa là hỏi “có bao nhiêu nửa chiếc bánh?” — mỗi chiếc bánh nguyên cắt được 2 nửa nên chia cho 1/2 chính là nhân với 2!\n'
            '• Đổi hỗn số sang phân số: Lấy phần nguyên × mẫu số + tử số làm tử mới, giữ nguyên mẫu số.\n'
            '• Nhân phân số: Tử nhân tử, mẫu nhân mẫu (nên rút gọn chéo trước khi nhân để số thật nhỏ).\n'
            'Công thức: Phép chia phân số: (a/b) : (c/d) = (a/b) × (d/c) (giữ phân số đầu, nhân đảo ngược phân số thứ hai với c ≠ 0).\n'
            'Vận dụng: Dùng để tính giá trị biểu thức có hỗn số, chia đều lượng nước/vải vào từng phần bằng nhau.',
            'Ví dụ: Tính (1 + 2/3) × 3/5 : 2/7. Số trong ngoặc là hỗn số một và hai phần ba.\n'
            'Bước 1: Đổi hỗn số sang phân số: 1 và 2/3 = (1 × 3 + 2)/3 = 5/3.\n'
            'Bước 2: Nhân trước (rút gọn chéo 3 với 3, 5 với 5): 5/3 × 3/5 = 1.\n'
            'Bước 3: Chia cho 2/7 bằng nhân với 7/2: 1 × 7/2 = 7/2.\n'
            'Kiểm tra lại: 7/2 × 2/7 = 1 (đúng).',
            'Sai: Đảo ngược cả hai phân số trong phép chia, hoặc đổi hỗn số 2 và 3/4 thành (2 + 3)/4 = 5/4.\n'
            'Đúng: Chỉ đảo ngược phân số CHIA (phân số đứng sau dấu chia); 2 và 3/4 = (2 × 4 + 3)/4 = 11/4.'
        ),
        (
            'Thứ tự phép tính, đi ngược tìm số & Đếm cặp phân số',
            'Hiểu trực quan: Khi bài toán kể một chuỗi hành động “một số cộng A rồi nhân B được C”, em chỉ cần tua ngược cuốn phim từ cuối về đầu: làm phép tính NGƯỢC LẠI theo thứ tự ngược lại!\n'
            '• Thứ tự phép tính: Trong ngoặc trước → Nhân, chia (trái sang phải) → Cộng, trừ sau.\n'
            '• Kỹ thuật đi ngược (Tìm số ban đầu): Cuối cùng là nhân → chia ngược; trước đó là cộng → trừ ngược. Luôn thay kết quả vào đề xuôi để kiểm tra!\n'
            '• Kỹ thuật đếm cặp phân số dương cùng mẫu m có tổng bằng p/q (tử 1 < tử 2): Đưa p/q về mẫu m để biết tổng hai tử số S, rồi liệt kê tử nhỏ tăng dần từ 1, 2, 3... sao cho tử nhỏ < tử lớn (không đổi thứ tự cặp).\n'
            'Ghi nhớ: Trong bài toán có lời văn, phải đọc kỹ phân số là “của tổng ban đầu” hay “của phần CÒN LẠI”.\n'
            'Vận dụng: Giải quyết trọn vẹn các bài tìm x đi ngược, đếm cặp phân số và bài toán phân số nhiều bước thực tế.',
            'Ví dụ 1 (Đi ngược): Một số cộng 1/4 rồi nhân 3 được 9/4. Tìm số đó.\n'
            '• Bước 1 (Chia ngược cho 3): 9/4 : 3 = 3/4.\n'
            '• Bước 2 (Trừ ngược 1/4): 3/4 − 1/4 = 2/4 = 1/2.\n'
            '• Kiểm tra xuôi: (1/2 + 1/4) × 3 = 3/4 × 3 = 9/4 (đúng).\n'
            'Ví dụ 2 (Đếm cặp tử): Hai phân số dương cùng mẫu 10, tử nhỏ < tử lớn, tổng bằng 4/5.\n'
            '• Đổi 4/5 = 8/10 → tổng hai tử là 8.\n'
            '• Liệt kê (tử nhỏ, tử lớn): (1, 7), (2, 6), (3, 5) — dừng trước (4, 4) vì tử nhỏ < tử lớn → có 3 cặp.',
            'Sai: Cộng ngay 1/3 + 1/4 khi đề ghi “1/4 số CÒN LẠI”, hoặc đi ngược sai thứ tự (trừ trước rồi mới chia).\n'
            'Đúng: Phép nào làm SAU CÙNG theo chiều xuôi thì phải đảo ngược ĐẦU TIÊN; chỉ cộng trực tiếp hai phân số khi chúng cùng chỉ một toàn thể.'
        ),
    ],
    'G05T02': [
        (
            'Cấu tạo số thập phân & Bảng giá trị hàng',
            'Hiểu trực quan: Hãy tưởng tượng 1 ô vuông lớn chia thành 10 cột dài (mỗi cột là 1 phần mười = 0,1), rồi cắt ngang thành 100 ô nhỏ (mỗi ô nhỏ là 1 phần trăm = 0,01). Số thập phân dùng dấu phẩy để tách phần nguyên (số ô vuông lớn nguyên vẹn) với phần lẻ nhỏ hơn 1!\n'
            '• Phần nguyên (bên trái dấu phẩy): hàng đơn vị, chục, trăm, nghìn...\n'
            '• Phần thập phân (bên phải dấu phẩy): hàng phần mười (1/10), phần trăm (1/100), phần nghìn (1/1000)...\n'
            'Ghi nhớ: Mỗi đơn vị ở một hàng luôn gấp 10 lần hàng liền sau nó và bằng 1/10 hàng liền trước nó.\n'
            'Vận dụng: Đọc – viết chính xác giá tiền, chiều cao, cân nặng và phân tích giá trị từng chữ số trong số thập phân.',
            'Ví dụ: Phân tích cấu tạo số 24,307.\n'
            'Bước 1: Phần nguyên là 24 (gồm 2 chục và 4 đơn vị).\n'
            'Bước 2: Phần thập phân là 307 phần nghìn: chữ số 3 ở hàng phần mười (3/10 = 0,3), chữ số 0 giữ chỗ hàng phần trăm, chữ số 7 ở hàng phần nghìn (7/1000 = 0,007).\n'
            'Bước 3: Viết thành tổng: 24,307 = 20 + 4 + 3/10 + 7/1000.\n'
            'Đọc là: Hai mươi tư phẩy ba trăm linh bảy.',
            'Sai: Nghĩ chữ số 7 trong 24,307 ở hàng phần trăm vì thấy nó là chữ số khác 0 thứ hai sau dấu phẩy.\n'
            'Đúng: Chữ số 0 ở hàng phần trăm vẫn GIỮ VỊ TRÍ — đếm từ trái sang phải ngay sau dấu phẩy: phần mười (3) → phần trăm (0) → phần nghìn (7).'
        ),
        (
            'Đổi phân số thập phân & Số thập phân bằng nhau',
            'Hiểu trực quan: 3 cột dọc trong 10 cột (3/10 = 0,3) đúng bằng 30 ô nhỏ trong 100 ô (30/100 = 0,30). Vì vậy thêm chữ số 0 vào TẬN CÙNG bên phải phần thập phân không làm thay đổi giá trị số!\n'
            '• Đổi phân số mẫu 10, 100, 1000... sang số thập phân: Đếm số chữ số 0 ở mẫu rồi tách từ phải sang trái trên tử số bấy nhiêu chữ số để đặt dấu phẩy (thiếu chữ số thì thêm 0 ở trước).\n'
            '• Đổi phân số thường (mẫu 2, 4, 5, 8, 20, 25...): Nhân cả tử và mẫu để đưa mẫu về 10, 100 hoặc 1 000.\n'
            'Công thức: a/10 → 1 chữ số thập phân; a/100 → 2 chữ số thập phân; a/1000 → 3 chữ số thập phân.\n'
            'Vận dụng: Chuyển đổi linh hoạt giữa phân số và số thập phân khi tính toán hoặc so sánh.',
            'Ví dụ: Đổi 135/100, 3/4 và 7/100 sang số thập phân.\n'
            'Bước 1: 135/100 có mẫu 100 (2 chữ số 0) → tách 2 chữ số từ phải sang trái trên 135 được 1,35.\n'
            'Bước 2: 3/4 nhân cả tử và mẫu với 25 được 75/100 = 0,75.\n'
            'Bước 3: 7/100 cần 2 chữ số sau dấu phẩy nên thêm 0 giữ chỗ: 0,07.\n'
            'Kiểm tra: 0,75 = 0,750 = 0,7500 (giá trị không đổi).',
            'Sai: Bỏ chữ số 0 nằm GIỮA dấu phẩy và chữ số khác 0 (viết 0,07 = 0,7).\n'
            'Đúng: Chỉ được thêm hoặc bỏ chữ số 0 ở TẬN CÙNG BÊN PHẢI phần thập phân; 0,7 lớn gấp 10 lần 0,07!'
        ),
        (
            'Viết số đo độ dài, khối lượng dưới dạng số thập phân',
            'Hiểu trực quan: Khi đổi số đo hỗn hợp (ví dụ 5 m 6 cm) sang mét, phần mét nguyên (5) nằm trước dấu phẩy, còn phần lẻ (6 cm) chia cho tỉ lệ đổi (100) để đặt vào đúng hàng sau dấu phẩy!\n'
            '• Mốc đổi quen thuộc: 1 m = 10 dm = 100 cm = 1 000 mm; 1 km = 1 000 m; 1 tấn = 1 000 kg; 1 kg = 1 000 g.\n'
            '• Quy trình 2 bước: Đổi phần đơn vị nhỏ thành phân số thập phân của đơn vị lớn → ghép vào sau phần nguyên.\n'
            'Ghi nhớ: 1 m = 100 cm có 2 chữ số 0 → phần cm chiếm 2 vị trí sau dấu phẩy; 1 kg = 1 000 g có 3 chữ số 0 → phần g chiếm 3 vị trí sau dấu phẩy.\n'
            'Vận dụng: Đổi nhanh chiều dài, quãng đường, cân nặng hàng hóa về cùng một đơn vị trước khi cộng, trừ, nhân, chia.',
            'Ví dụ: Viết 5 m 6 cm theo đơn vị mét và 3 kg 45 g theo đơn vị ki-lô-gam.\n'
            'Bước 1: 1 m = 100 cm ⇒ 6 cm = 6/100 m = 0,06 m ⇒ 5 m 6 cm = 5,06 m.\n'
            'Bước 2: 1 kg = 1 000 g ⇒ 45 g = 45/1000 kg = 0,045 kg ⇒ 3 kg 45 g = 3,045 kg.\n'
            'Kiểm tra ngược: 5,06 × 100 = 506 cm = 5 m 6 cm (đúng).',
            'Sai: Viết 5 m 6 cm = 5,6 m hoặc 3 kg 45 g = 3,45 kg (quên chữ số 0 giữ chỗ).\n'
            'Đúng: Đếm đủ số chữ số 0 trong hệ số đổi (100 → 2 chữ số sau dấu phẩy; 1 000 → 3 chữ số sau dấu phẩy).'
        ),
    ],
    'G05T03': [
        (
            'Quy tắc so sánh hai số thập phân',
            'Hiểu trực quan: So sánh hai số thập phân giống như so sánh tiền (nghìn đồng và trăm đồng): luôn so hàng LỚN nhất từ trái sang phải, KHÔNG đếm xem số nào viết dài hơn!\n'
            '• Bước 1: So sánh phần nguyên trước — số nào có phần nguyên lớn hơn thì lớn hơn.\n'
            '• Bước 2: Nếu phần nguyên bằng nhau, so từng hàng phần thập phân từ TRÁI SANG PHẢI: hàng phần mười trước, rồi phần trăm, phần nghìn...\n'
            'Mẹo trực quan: Thêm chữ số 0 vào tận cùng bên phải để hai số có cùng độ dài phần thập phân rồi so sánh như số tự nhiên (4,4 = 4,40 so với 4,38 → vì 40 > 38 nên 4,4 > 4,38).\n'
            'Vận dụng: Xếp thứ tự thành tích chạy, so sánh giá sản phẩm và kiểm tra ước lượng kết quả.',
            'Ví dụ: So sánh 4,38 và 4,4.\n'
            'Bước 1: Phần nguyên cả hai số đều là 4 (bằng nhau).\n'
            'Bước 2: So hàng phần mười: 3 < 4 ⇒ 4,38 < 4,4.\n'
            'Kiểm tra bằng mẹo thêm 0: 4,4 = 4,40. So 38 phần trăm với 40 phần trăm: 38 < 40 nên 4,38 < 4,40 (đúng).',
            'Sai: Nghĩ 4,38 > 4,4 vì thấy “38 lớn hơn 4”.\n'
            'Đúng: Số chữ số nhiều hơn KHÔNG làm số thập phân lớn hơn — luôn thêm 0 cho đều hàng (4,40) hoặc so từ hàng phần mười trước.'
        ),
        (
            'Quy tắc làm tròn số thập phân',
            'Hiểu trực quan: Trên trục số, làm tròn nghĩa là chọn “vạch chia” gần với số ban đầu nhất. Nếu đứng đúng chính giữa (chữ số tiếp theo là 5), quy ước tiến lên vạch lớn hơn!\n'
            'Công thức: Muốn làm tròn đến một hàng cho trước (đơn vị, phần mười = 1 chữ số thập phân, phần trăm = 2 chữ số thập phân):\n'
            '• Bước 1: Xác định đúng chữ số ở hàng cần làm tròn.\n'
            '• Bước 2: Nhìn chữ số NGAY BÊN PHẢI hàng đó (chỉ nhìn đúng 1 chữ số này!).\n'
            '• Nếu chữ số đó là 0, 1, 2, 3, 4: giữ nguyên hàng làm tròn, bỏ toàn bộ phần sau.\n'
            '• Nếu chữ số đó là 5, 6, 7, 8, 9: cộng thêm 1 vào hàng làm tròn, bỏ toàn bộ phần sau.\n'
            'Vận dụng: Làm tròn điểm trung bình, số đo mét/gam hoặc kết quả tính có nhiều chữ số thập phân.',
            'Ví dụ: Làm tròn 6,475 đến hàng phần mười (1 chữ số) và đến hàng phần trăm (2 chữ số).\n'
            'Bước 1 (đến hàng phần mười): Hàng phần mười là 4, chữ số ngay sau là 7 (≥ 5) → tăng 4 lên 5 → 6,5.\n'
            'Bước 2 (đến hàng phần trăm): Hàng phần trăm là 7, chữ số ngay sau là 5 (≥ 5) → tăng 7 lên 8 → 6,48.',
            'Sai: Làm tròn dây chuyền 2 lần (làm tròn 6,447 → 6,45 rồi lại làm tròn thành 6,5 khi đề hỏi hàng phần mười).\n'
            'Đúng: Chỉ nhìn duy nhất chữ số ngay sau hàng cần giữ: với 6,447 làm tròn đến hàng phần mười, sau số 4 là số 4 (< 5) → kết quả đúng là 6,4.'
        ),
        (
            'Tìm & đếm số thập phân nằm giữa hai mốc',
            'Hiểu trực quan: Giữa hai số tự nhiên 2 và 3 không có số tự nhiên nào, nhưng trên thước kẻ giữa 2,3 cm và 2,4 cm em vẫn chia nhỏ thành 10 vạch mi-li-mét (2,31; 2,32; ...; 2,39)! Càng chia nhỏ, giữa hai số thập phân có VÔ SỐ số thập phân.\n'
            '• Kỹ thuật đếm số có đúng 2 chữ số thập phân nằm hẳn giữa hai mốc (ví dụ giữa 2,3 và 2,4):\n'
            '  - Bước 1: Thêm chữ số 0 vào tận cùng để đưa cả hai mốc về hàng phần trăm: 2,3 = 2,30 và 2,4 = 2,40.\n'
            '  - Bước 2: Liệt kê các số nằm hẳn giữa (KHÔNG lấy hai đầu mút): 2,31; 2,32; ...; 2,39 → có đúng 9 số!\n'
            '• Khi xếp thứ tự nhiều số: Viết thẳng cột dấu phẩy và thêm 0 cho đều hàng để không bỏ sót.\n'
            'Vận dụng: Giải chuẩn xác các câu đếm số thập phân nằm trong khoảng cho trước và sắp xếp số liệu.',
            'Ví dụ: Có bao nhiêu số thập phân có đúng hai chữ số sau dấu phẩy nằm hẳn giữa 3,5 và 3,6?\n'
            'Bước 1: Viết 3,5 = 3,50 và 3,6 = 3,60.\n'
            'Bước 2: Các số thỏa mãn là 3,51; 3,52; 3,53; 3,54; 3,55; 3,56; 3,57; 3,58; 3,59.\n'
            'Bước 3: Đếm được 9 số (không lấy 3,50 và 3,60 vì đề ghi “nằm hẳn giữa”).',
            'Sai: Kết luận không có số nào nằm giữa 3,5 và 3,6, hoặc đếm luôn cả hai đầu mút thành 11 số.\n'
            'Đúng: Luôn thêm 0 về cùng hàng phần trăm (3,50 và 3,60) rồi đếm các số nằm hẳn ở giữa (3,51 đến 3,59 → 9 số).'
        ),
    ],
    'G05T04': [
        (
            'Đặt tính thẳng cột dấu phẩy khi cộng, trừ',
            'Hiểu trực quan: Khi cộng tiền, ta phải cộng hàng nghìn với hàng nghìn, trăm đồng với trăm đồng — dấu phẩy chính là “vạch ranh giới” giữa đồng nguyên và phần lẻ! Nếu đặt lệch dấu phẩy là cộng nhầm hàng phần mười vào hàng phần trăm ngay.\n'
            'Quy tắc: Đặt tính sao cho HAI DẤU PHẨY THẲNG CỘT NHAU. Số nào thiếu chữ số phần thập phân (hoặc là số tự nhiên như 12) thì viết thêm dấu phẩy và chữ số 0 vào bên phải (12 = 12,00) cho đều cột.\n'
            '• Cộng/trừ từng cột từ phải sang trái như số tự nhiên, rồi hạ dấu phẩy thẳng cột xuống kết quả.\n'
            'Vận dụng: Tính chính xác tổng chi phí, tiền thừa, hiệu độ dài/khối lượng trong bài tập và đời sống.',
            'Ví dụ: Tính 12 − 4,75 và 1,65 + 0,4.\n'
            '• Phép trừ: Viết 12 = 12,00 thẳng dấu phẩy với 4,75 → 12,00 − 4,75 = 7,25. Kiểm tra ngược: 7,25 + 4,75 = 12,00 (đúng).\n'
            '• Phép cộng: Viết 0,4 = 0,40 thẳng dấu phẩy với 1,65 → 1,65 + 0,40 = 2,05.',
            'Sai: Đặt 0,4 thẳng đuôi bên phải với chữ số 5 của 1,65 (tính thành 1,69!), hoặc đặt số 12 thẳng đuôi 75.\n'
            'Đúng: Luôn thẳng cột DẤU PHẨY trước rồi mới viết các chữ số (0,40 + 1,65 = 2,05).'
        ),
        (
            'Tính chất phép cộng & Tính nhanh số thập phân',
            'Hiểu trực quan: Để tính nhẩm thật nhanh, em ghép các số thập phân có phần lẻ “bù nhau vừa tròn 1” (giống như ghép 25 xu + 75 xu = 1 đồng!).\n'
            '• Các cặp tròn 1 hay gặp: 0,25 + 0,75 = 1; 0,4 + 0,6 = 1; 0,2 + 0,8 = 1; 0,125 + 0,875 = 1.\n'
            'Công thức: Giao hoán (a + b = b + a); Kết hợp ((a + b) + c = a + (b + c)); Trừ một tổng: a − b − c = a − (b + c).\n'
            'Vận dụng: Rút gọn biểu thức nhiều số hạng trong bài tập thực hành và đề kiểm tra mà không cần đặt tính dài.',
            'Ví dụ: Tính bằng cách thuận tiện: 18,75 − 3,42 − 6,58 + 1,25.\n'
            'Bước 1: Ghép cặp cộng tròn: (18,75 + 1,25) = 20.\n'
            'Bước 2: Lần đầu bớt 3,42. Lần sau bớt 6,58. Gộp lại, ta cần bớt 3,42 + 6,58 = 10.\n'
            'Bước 3: Kết quả: 20 − 10 = 10.',
            'Sai: Viết 18,75 − 3,42 − 6,58 = 18,75 − (3,42 − 6,58).\n'
            'Đúng: Khi gộp hai lần bớt, em cộng hai lượng cần bớt rồi trừ tổng đó một lần. a − b − c = a − (b + c).'
        ),
        (
            'Ước lượng & Kiểm tra kết quả bài toán thực tế',
            'Hiểu trực quan: Trước khi chốt đáp án, hãy nhẩm tròn phần nguyên để “ướm chừng” kết quả. Nếu ước lượng ra khoảng 2 mà em tính ra 20 hoặc 0,2 thì chắc chắn đã đặt nhầm dấu phẩy!\n'
            '• Quy trình kiểm tra 2 bước: (1) Ước lượng nhanh bằng phần nguyên; (2) Thử lại phép trừ bằng phép cộng (Hiệu + Số trừ = Số bị trừ).\n'
            'Ghi nhớ: Phép cộng/trừ số thập phân nhiều bước luôn cần kiểm xem tất cả số đo đã CÙNG ĐƠN VỊ chưa (mét với mét, lít với lít).\n'
            'Vận dụng: Tự phát hiện và sửa lỗi đặt nhầm dấu phẩy trong mọi bài toán có lời văn.',
            'Ví dụ: Bình nước có 2,5 lít. Rót ra cốc thứ nhất 0,45 lít và cốc thứ hai 0,35 lít. Hỏi còn lại mấy lít?\n'
            'Bước 1: Tổng nước đã rót: 0,45 + 0,35 = 0,80 = 0,8 (lít).\n'
            'Bước 2: Nước còn lại: 2,5 − 0,8 = 1,7 (lít).\n'
            'Kiểm tra ngược: 1,7 + 0,8 = 2,5 lít (đúng); ước lượng 2,5 trừ gần 1 còn khoảng 1,5 → 1,7 rất hợp lý.',
            'Sai: Trừ nhẩm 2,5 − 0,8 ra 2,3 hoặc 1,3 vì quên nhớ 1 từ hàng đơn vị.\n'
            'Đúng: Viết thẳng dấu phẩy và thử cộng ngược lại (1,7 + 0,8 = 2,5) để kiểm tra phép trừ.'
        ),
    ],
    'G05T05': [
        (
            'Quy tắc nhân số thập phân & Nhân nhẩm 10, 100, 0,1',
            'Hiểu trực quan: Vì sao 1,25 × 0,4 lại tách 3 chữ số thập phân? Vì 1,25 = 125/100 và 0,4 = 4/10, khi nhân mẫu 100 × 10 = 1 000 (có 2 + 1 = 3 chữ số 0)! Do đó ta cứ nhân số tự nhiên rồi tách đúng TỔNG số chữ số phần thập phân.\n'
            '• Quy tắc nhân: (1) Nhân như hai số tự nhiên; (2) Đếm TỔNG số chữ số phần thập phân của cả hai thừa số; (3) Tách ở tích từ phải sang trái bấy nhiêu chữ số.\n'
            'Công thức nhẩm nhanh: Nhân với 10, 100, 1 000 → dịch dấu phẩy sang PHẢI 1, 2, 3 hàng. Nhân với 0,1; 0,01; 0,001 → dịch dấu phẩy sang TRÁI 1, 2, 3 hàng.\n'
            'Vận dụng: Tính tiền mua nhiều món hàng giá thập phân, tính diện tích và chu vi hình tròn (nhân với 3,14).',
            'Ví dụ: Tính 2,35 × 1,4.\n'
            'Bước 1: Nhân số tự nhiên: 235 × 14 = 3 290.\n'
            'Bước 2: Đếm phần thập phân: 2,35 (2 chữ số) + 1,4 (1 chữ số) = 3 chữ số.\n'
            'Bước 3: Tách 3 chữ số từ phải sang trái: 3,290 = 3,29.\n'
            'Ước lượng kiểm tra: Gần 2 × 1,5 = 3 → 3,29 rất hợp lý!',
            'Sai: Bỏ chữ số 0 tận cùng của tích (3 290 → 329) TRƯỚC khi đếm tách dấu phẩy, làm kết quả lệch 10 lần.\n'
            'Đúng: Luôn đặt dấu phẩy TRƯỚC (3,290), sau đó mới được rút gọn chữ số 0 tận cùng thành 3,29.'
        ),
        (
            'Chia cho số tự nhiên & Chia cho số thập phân',
            'Hiểu trực quan: Có 4,5 lít nước rót vào các chai 0,75 lít. Nếu em đổi cả hai sang mi-li-lít (4 500 ml : 750 ml = 6 chai) thì số chai KHÔNG ĐỔI! Đó chính là lý do ta nhân cả số bị chia và số chia với cùng 10, 100, 1 000 để số chia biến thành số tự nhiên.\n'
            '• Chia cho số tự nhiên: Chia phần nguyên trước → gặp dấu phẩy thì viết dấu phẩy vào thương rồi hạ tiếp phần thập phân.\n'
            'Đếm các chữ số sau dấu phẩy của số chia. Dịch dấu phẩy ở cả hai số sang phải bấy nhiêu hàng. Nếu thiếu chữ số, viết thêm số 0 bên phải. Bây giờ em có thể chia cho số tự nhiên.\n'
            '• Mẹo hay: Chia cho 0,5 bằng nhân 2; chia cho 0,25 bằng nhân 4; chia cho 0,1 bằng nhân 10.\n'
            'Vận dụng: Chia lượng sữa/nước vào cốc, tính vận tốc/thời gian và chia đều chi phí.',
            'Ví dụ: Có 4,5 lít sữa rót đầy mỗi cốc 0,75 lít. Rót được mấy cốc?\n'
            'Bước 1: Số chia 0,75 có 2 chữ số phần thập phân → nhân cả hai số với 100 (dịch dấu phẩy sang phải 2 hàng): 4,5 → 450; 0,75 → 75.\n'
            'Bước 2: Chia số tự nhiên: 450 : 75 = 6 (cốc).\n'
            'Kiểm tra ngược: 6 × 0,75 = 4,5 lít (đúng). Chú ý: chia cho số bé hơn 1 thì thương LỚN HƠN số bị chia!',
            'Sai: Chỉ bỏ dấu phẩy ở số chia (0,75 → 75) mà quên dịch dấu phẩy tương ứng ở số bị chia (4,5).\n'
            'Đúng: Cả số bị chia và số chia phải cùng nhân với 10, 100 hoặc 1 000 (hoặc cùng đổi sang đơn vị nhỏ như lít → ml).'
        ),
        (
            'Tìm x đi ngược, Số dư phép chia & Tính thuận tiện',
            'Hiểu trực quan: Bài toán tìm số thập phân chưa biết kiểu “x × 0,5 + 1,2 = 2,45” giống như gỡ từng lớp vỏ bọc quanh x — gỡ phép cộng/trừ bên ngoài trước, rồi mới gỡ phép nhân/chia sát x!\n'
            '• Kỹ thuật tìm x đi ngược: Thực hiện phép ngược từ ngoài vào trong (cộng ↔ trừ; nhân ↔ chia). Luôn nhớ chia 0,5 = nhân 2, chia 0,25 = nhân 4.\n'
            '• Tìm số dư đúng của phép chia thập phân: Hạ thẳng dấu phẩy của SỐ BỊ CHIA BAN ĐẦU xuống hàng số dư để xác định giá trị thật của số dư (số dư luôn nhỏ hơn số chia).\n'
            '• Tính thuận tiện: Dùng tính chất phân phối a × b + a × c = a × (b + c) và các cặp tròn 10/100 (0,25 × 4 = 1; 0,125 × 8 = 1; 0,5 × 2 = 1).\n'
            'Vận dụng: Giải quyết gọn các câu tìm x, tìm số dư và tính nhanh trong đề thi vào lớp 6.',
            'Ví dụ 1 (Tìm x đi ngược): Một số nhân 0,5 rồi cộng 1,4 được 3,2. Tìm số đó.\n'
            '• Bước 1 (Gỡ +1,4 bằng −1,4): 3,2 − 1,4 = 1,8.\n'
            '• Bước 2 (Gỡ ×0,5 bằng :0,5 = ×2): 1,8 : 0,5 = 3,6.\n'
            '• Kiểm tra ngược: 3,6 × 0,5 + 1,4 = 1,8 + 1,4 = 3,2 (đúng).\n'
            'Ví dụ 2 (Số dư): Chia 2,5 : 0,4 lấy thương có 1 chữ số thập phân là 6,2 → Số dư thật = 2,5 − 0,4 × 6,2 = 2,5 − 2,48 = 0,02.',
            'Sai: Khi tìm số dư của 2,5 : 0,4 (đổi thành 25 : 4 dư 1), kết luận số dư ban đầu là 1 hoặc 2 (vô lý vì lớn hơn số chia 0,4!).\n'
            'Đúng: Luôn kiểm số dư thật bằng công thức: Số dư = Số bị chia − (Số chia × Thương), bảo đảm số dư < số chia.'
        ),
    ],
    'G05T06': [
        (
            'Bảng đơn vị diện tích & Héc-ta (ha)',
            'Hiểu trực quan: Vì sao 1 m = 10 dm nhưng 1 m² lại bằng 100 dm²? Hãy tưởng tượng một tấm gạch vuông cạnh 1 m (= 10 dm): chia ngang 10 hàng, chia dọc 10 cột → đếm được đúng 10 × 10 = 100 ô vuông cạnh 1 dm!\n'
            '• Bảng đơn vị từ lớn đến bé: km² → ha (hm²) → dam² → m² → dm² → cm² → mm².\n'
            'Công thức: Hai đơn vị diện tích LIỀN KỀ nhau hơn kém nhau 100 lần (đổi xuôi nhân 100, đổi ngược chia 100).\n'
            '• Héc-ta (ha): Dùng đo ruộng đất, khu rừng. 1 ha là diện tích hình vuông cạnh 100 m ⇒ 1 ha = 100 × 100 = 10 000 m²; 1 km² = 100 ha.\n'
            'Vận dụng: Đổi diện tích mảnh đất, sân trường từ ha sang m² và ngược lại trước khi tính toán.',
            'Ví dụ: Đổi 3 ha 45 m² sang m² và đổi 2,5 ha sang m².\n'
            'Bước 1: Biết 1 ha = 10 000 m² ⇒ 3 ha = 3 × 10 000 = 30 000 m².\n'
            'Bước 2: Cộng phần lẻ: 30 000 + 45 = 30 045 (m²).\n'
            'Bước 3: 2,5 ha = 2,5 × 10 000 = 25 000 (m²).',
            'Sai: Dùng hệ số 10 hoặc 1 000 cho diện tích (viết 1 ha = 1 000 m² hay 1 m² = 10 dm²).\n'
            'Đúng: Diện tích có số mũ 2 → mỗi bậc là 100 (2 chữ số 0); riêng ha sang m² cách 2 bậc nên nhân 10 000 (4 chữ số 0).'
        ),
        (
            'Bảng đơn vị thể tích & Liên hệ với Lít',
            'Hiểu trực quan: Một khối lập phương cạnh 1 dm (= 10 cm) xếp được 10 hàng × 10 cột × 10 tầng = 1 000 khối lập phương nhỏ cạnh 1 cm! Và một hộp rỗng đúng 1 dm³ chứa vừa khít 1 lít nước.\n'
            'Công thức: Hai đơn vị thể tích liền kề (m³ → dm³ → cm³) hơn kém nhau 1 000 lần.\n'
            '• Mốc vàng đổi sang Lít: 1 dm³ = 1 lít; 1 m³ = 1 000 lít; 1 cm³ = 1 ml (1 lít = 1 000 ml).\n'
            'Vận dụng: Tính số lít nước chứa trong bể cá, bồn nước khi biết kích thước theo m, dm hoặc cm.',
            'Ví dụ: Một bể kính có thể tích 1,2 m³. Bể chứa tối đa bao nhiêu lít nước?\n'
            'Bước 1: Đổi m³ sang dm³ (nhân 1 000): 1,2 m³ = 1 200 dm³.\n'
            'Bước 2: Vì 1 dm³ = 1 lít nên bể chứa được 1 200 lít nước.\n'
            'Kiểm tra ngược: 1 200 : 1 000 = 1,2 m³ (đúng).',
            'Sai: Nhầm 1 m³ = 100 dm³ (dùng nhầm bậc diện tích) hoặc nghĩ 1 cm³ = 1 lít.\n'
            'Đúng: Thể tích có số mũ 3 → mỗi bậc nhân/chia 1 000 (3 chữ số 0); luôn nhớ 1 dm³ = 1 lít.'
        ),
        (
            'Đổi hỗn hợp đơn vị, Chia có dư (+1) & Tổng – Hiệu số đo',
            'Hiểu trực quan: Trong thực tế, các bài toán số đo thường kết hợp với 3 tình huống rất quen thuộc sau:\n'
            '• Tình huống 1 (Đổi hỗn hợp sang số thập phân): 1 m² = 100 dm² → phần dm² chiếm 2 chữ số sau dấu phẩy; 1 m³ = 1 000 dm³ → phần dm³ chiếm 3 chữ số sau dấu phẩy.\n'
            '• Tình huống 2 (Chia có dư tìm số phần ÍT NHẤT): Khi chia tổng lượng cho sức chứa mỗi túi/thùng mà CÒN DƯ (dù chỉ dư 1 đơn vị nhỏ), phần dư vẫn cần chỗ chứa nên phải CỘNG THÊM 1 phần!\n'
            '• Tình huống 3 (Ôn nhanh bài toán Tổng – Hiệu cho hai đoạn đo cùng đơn vị):\n'
            'Công thức: Đoạn dài = (Tổng + Hiệu) : 2 | Đoạn ngắn = (Tổng − Hiệu) : 2 (hoặc Đoạn dài − Hiệu).\n'
            'Vận dụng: Giải chuẩn xác cả bài đổi đơn vị, bài đóng gói/chia thùng còn dư và bài tìm độ dài hai đoạn đo.',
            'Ví dụ 1 (Chia có dư +1): Có 20 005 m² đất, mỗi khu tối đa 10 000 m². Cần ít nhất mấy khu?\n'
            '• 20 005 : 10 000 = 2 (dư 5 m²). Vì còn dư 5 m² nên cần ít nhất 2 + 1 = 3 khu.\n'
            'Ví dụ 2 (Tổng – Hiệu): Hai đoạn dây có tổng 28 m, hiệu 6 m.\n'
            '• Đoạn dài = (28 + 6) : 2 = 17 m; Đoạn ngắn = 17 − 6 = 11 m. Kiểm tra: 17 + 11 = 28 m (đúng).',
            'Sai: Bỏ qua phần dư khi tìm số thùng/xe ít nhất (20 005 : 10 000 lấy 2 khu là thiếu chỗ cho 5 m² dư!), hoặc quên đổi về cùng đơn vị trước khi tính Tổng – Hiệu.\n'
            'Đúng: Còn dư bất kỳ > 0 thì phải cộng thêm 1 phần; mọi phép cộng/trừ số đo đều phải cùng một đơn vị trước.'
        ),
    ],
    'G05T07': [
        (
            'Ý nghĩa tỉ số & Bài toán Tổng – Tỉ',
            'Hiểu trực quan: Tỉ số 2 : 3 giống như chia bánh thành những miếng BẰNG NHAU: nhóm thứ nhất nhận 2 miếng, nhóm thứ hai nhận 3 miếng — vậy cả hai nhóm ghép lại có 2 + 3 = 5 miếng bằng nhau!\n'
            'Quy trình 4 bước giải bài toán Tổng – Tỉ (vẽ sơ đồ đoạn thẳng):\n'
            '• Bước 1: Vẽ sơ đồ số phần bằng nhau của từng đại lượng.\n'
            '• Bước 2: Tính TỔNG số phần bằng nhau.\n'
            '• Bước 3: Tính giá trị 1 phần = Tổng ÷ Tổng số phần.\n'
            '• Bước 4: Nhân giá trị 1 phần với số phần của từng đại lượng rồi thử cộng lại kiểm tra.\n'
            'Vận dụng: Chia phần quà, chia tiền, tìm hai số khi biết tổng và tỉ số (hoặc biết “số lớn gấp k lần số bé”).',
            'Ví dụ: Hai tổ trồng được 45 cây, tỉ số cây của tổ 1 và tổ 2 là 2 : 3. Mỗi tổ trồng bao nhiêu cây?\n'
            'Bước 1: Tổng số phần bằng nhau: 2 + 3 = 5 (phần).\n'
            'Bước 2: Giá trị 1 phần: 45 : 5 = 9 (cây).\n'
            'Bước 3: Tổ 1 trồng: 9 × 2 = 18 (cây); Tổ 2 trồng: 9 × 3 = 27 (cây).\n'
            'Kiểm tra: 18 + 27 = 45 cây và 18/27 = 2/3 (đúng).',
            'Sai: Thấy tỉ số 2 : 3 liền lấy 45 × 2/3 = 30 cây (nhầm 2/3 tổng với tỉ số 2 : 3!).\n'
            'Đúng: Tỉ số 2 : 3 nghĩa là tổng có 2 + 3 = 5 phần → nhóm đầu chiếm 2/5 tổng, nhóm sau chiếm 3/5 tổng.'
        ),
        (
            'Bài toán Hiệu – Tỉ & Tỉ số ẩn',
            'Hiểu trực quan: Hai số có tỉ số 2 : 5. Vẽ một đoạn 2 phần và một đoạn 5 phần bằng nhau. Đoạn dài hơn có thêm 5 − 2 = 3 phần. Ba phần ấy chính là hiệu của hai số.\n'
            'Quy trình giải bài toán Hiệu – Tỉ:\n'
            '• Bước 1: Tính HIỆU số phần bằng nhau (Số phần lớn − Số phần bé).\n'
            '• Bước 2: Giá trị 1 phần = Hiệu ÷ Hiệu số phần.\n'
            '• Bước 3: Nhân với số phần để tìm số bé, số lớn (và kiểm tra hiệu).\n'
            '• Nhận diện tỉ số ẩn: “Số lớn gấp 4 lần số bé” → tỉ số 4 : 1; “Số bé bằng 1/3 số lớn” → tỉ số 1 : 3; “Hiệu số tuổi hai người KHÔNG ĐỔI theo thời gian”!\n'
            'Vận dụng: Giải nhanh bài toán tuổi, bài hơn kém nhiều lần và bài chuyển động cùng quãng đường.',
            'Ví dụ: Mẹ hơn con 28 tuổi. Hiện nay tuổi con bằng 1/5 tuổi mẹ. Tính tuổi mỗi người.\n'
            'Bước 1: Tuổi con = 1 phần, tuổi mẹ = 5 phần → Hiệu số phần: 5 − 1 = 4 (phần).\n'
            'Bước 2: Giá trị 1 phần (tuổi con): 28 : 4 = 7 (tuổi).\n'
            'Bước 3: Tuổi mẹ: 7 × 5 = 35 (tuổi). Kiểm tra: 35 − 7 = 28 tuổi (đúng).',
            'Sai: Lấy hiệu chia cho tổng số phần (28 : 6) hoặc quên rằng hiệu số tuổi không thay đổi sau nhiều năm.\n'
            'Đúng: Biết TỔNG thì chia cho TỔNG số phần; biết HIỆU thì chia cho HIỆU số phần.'
        ),
        (
            'Biến đổi tỉ số, Đếm cặp theo tỉ số & Rút về đơn vị / Công việc',
            'Hiểu trực quan: Ngoài Tổng – Tỉ và Hiệu – Tỉ cơ bản, tỉ số còn xuất hiện trong 3 dạng vận dụng rất hay thi:\n'
            '• Dạng 1 (Thêm/bớt 1 đại lượng): Tìm lượng ban đầu của từng chất theo tỉ số, rồi cộng/trừ đúng lượng vừa thêm vào chất đó (chất không thêm giữ nguyên!).\n'
            '• Dạng 2 (Đếm cặp số nguyên dương có tỉ số a : b và tổng < M): Rút gọn tỉ số a : b về tối giản (ví dụ 2 : 3, tổng tối thiểu 5), rồi nhân cả hai số lần lượt với k = 1, 2, 3... cho đến trước khi tổng đạt M.\n'
            '• Khi mỗi người làm được lượng việc như nhau mỗi ngày, lấy số người nhân số ngày để tính tổng số ngày công. Ví dụ, 4 người làm trong 3 ngày cần 4 × 3 = 12 ngày công. Cùng việc ấy, nếu có 6 người thì cần 12 : 6 = 2 ngày.\n'
            'Vận dụng: Xử lý trọn vẹn các bài hỗn hợp nước–siro, bài đếm cặp theo tỉ số và bài toán năng suất/công việc.',
            'Ví dụ 1 (Đếm cặp theo tỉ số): Có bao nhiêu cặp số nguyên dương tỉ số 2 : 3 có tổng nhỏ hơn 25?\n'
            '• Tỉ số tối giản là 2 : 3 (tổng = 5). Nhân lần lượt với k = 1, 2, 3, 4:\n'
            '  (2, 3) tổng 5; (4, 6) tổng 10; (6, 9) tổng 15; (8, 12) tổng 20. (k = 5 cho tổng 25 không nhỏ hơn 25 → dừng). Có 4 cặp.\n'
            'Ví dụ 2 (Tổng ngày công): 6 người làm xong việc trong 8 ngày. Nếu mỗi người làm được cùng một lượng việc mỗi ngày thì 12 người làm xong công việc đó trong mấy ngày?\n'
            '• Tổng ngày công = 6 × 8 = 48 (ngày công) → 12 người cần 48 : 12 = 4 (ngày).',
            'Sai: Khi số người tăng gấp đôi lại nhân đôi số ngày (tưởng tỉ lệ thuận!), hoặc quên rút gọn tỉ số về tối giản (ví dụ 2 : 4 phải rút thành 1 : 2) trước khi đếm cặp.\n'
            'Đúng: Nhiều người hơn → làm NHANH hơn (tỉ lệ nghịch, dùng Tổng ngày công = Người × Ngày); luôn rút gọn tỉ số về tối giản trước khi nhân k = 1, 2, 3...'
        ),
    ],
    'G05T08': [
        (
            'Khái niệm Tỉ số phần trăm & Ba dạng cơ bản',
            'Hiểu trực quan: Hãy tưởng tượng một tấm bảng gồm đúng 100 ô vuông nhỏ bằng nhau. Tô màu 25 ô nghĩa là tô 25/100 = 25% (hai mươi lăm phần trăm) — đúng bằng 1/4 bảng!\n'
            '• Đổi nhanh: 0,35 = 35%; 1/4 = 25%; 1/2 = 50%; 3/4 = 75%; 1/5 = 20%.\n'
            'Công thức 3 dạng cơ bản (luôn xác định đâu là TOÀN THỂ = 100%):\n'
            '• Dạng 1 (Tìm tỉ số % của A và B): Lấy A : B rồi nhân 100 và thêm ký hiệu %.\n'
            '• Dạng 2 (Tìm p% của số A): Lấy A × p : 100 (hoặc A × (p/100)).\n'
            '• Dạng 3 (Tìm toàn thể khi biết p% của nó là B): Lấy B : p × 100 (tìm 1% rồi nhân 100).\n'
            'Vận dụng: Đọc bảng giảm giá siêu thị, tính số học sinh đạt loại tốt và tìm tổng số ban đầu.',
            'Ví dụ: Lớp 5A có 40 học sinh, trong đó 35% thích bơi. Hỏi có bao nhiêu bạn thích bơi?\n'
            'Bước 1: Toàn thể (100%) là 40 học sinh; cần tìm 35% của 40 (Dạng 2).\n'
            'Bước 2: Số bạn thích bơi = 40 × 35 : 100 = 1 400 : 100 = 14 (bạn).\n'
            'Kiểm tra: 14 : 40 = 0,35 = 35% (đúng).',
            'Sai: Nhầm giữa Dạng 2 (nhân p chia 100) với Dạng 3 (chia p nhân 100), hoặc viết 0,35 = 0,35%.\n'
            'Đúng: Tự hỏi “Đề đã cho TOÀN THỂ (100%) chưa?” — Đã cho toàn thể → nhân p : 100; Chưa biết toàn thể → chia p × 100.'
        ),
        (
            'Bài toán Tăng giá, Giảm giá, Tìm giá gốc & Lãi suất',
            'Hiểu trực quan: Giá niêm yết ban đầu LUÔN đóng vai trò là 100%. Khi cửa hàng giảm giá 20%, em không phải trả 20% đó mà chỉ cần trả phần còn lại: 100% − 20% = 80% giá gốc!\n'
            'Công thức:\n'
            '• Giảm p% → Giá mới = Giá cũ × (100 − p) : 100.\n'
            '• Tăng p% → Giá mới = Giá cũ × (100 + p) : 100.\n'
            '• Tìm GIÁ GỐC khi biết giá sau giảm p%: Giá cũ = Giá mới : (100 − p) × 100.\n'
            'Vận dụng: Tính ngay số tiền cần trả khi mua hàng khuyến mãi hoặc lần ngược tìm giá niêm yết ban đầu.',
            'Ví dụ (Tìm giá gốc): Một chiếc ba lô sau khi giảm 20% có giá 240 nghìn đồng. Hỏi giá gốc là bao nhiêu?\n'
            'Bước 1: Giá sau giảm 20% ứng với: 100% − 20% = 80% giá gốc.\n'
            'Bước 2: Giá gốc (100%) là: 240 : 80 × 100 = 300 (nghìn đồng).\n'
            'Kiểm tra xuôi: 20% của 300 là 60 nghìn; 300 − 60 = 240 nghìn (đúng!).',
            'Sai: Thấy giảm 20% còn 240 nghìn liền cộng thêm 20% của 240 nghìn (240 + 48 = 288 nghìn — SAI vì 20% tính trên giá gốc, không tính trên 240!).\n'
            'Đúng: Xác định 240 nghìn ứng với 80% rồi chia 80 nhân 100 để tìm đúng giá gốc 300 nghìn.'
        ),
        (
            'Tăng giảm liên tiếp & Bài toán nồng độ dung dịch',
            'Hiểu trực quan: Vì sao tăng 20% rồi lại giảm 20% KHÔNG quay về giá ban đầu? Vì lần giảm 20% sau tính trên GIÁ ĐÃ TĂNG (lớn hơn giá gốc), nên phần bị trừ đi lớn hơn phần vừa cộng vào!\n'
            '• Quy tắc 2 mốc gốc: Giá mới sau tăng 20% = 1,2 × Giá gốc; sau đó giảm 20% trên giá mới còn 0,8 × (1,2 × Giá gốc) = 0,96 × Giá gốc (thấp hơn 4% so với ban đầu!).\n'
            '• Bài toán nồng độ muối / đường:\n'
            'Công thức: Nồng độ (%) = (Lượng muối : Tổng lượng dung dịch) × 100% (nhớ Tổng dung dịch = Muối + Nước!).\n'
            '• Mẹo bài đổ thêm nước lọc: Khi chỉ đổ thêm nước lọc, LƯỢNG MUỐI KHÔNG ĐỔI! Dùng lượng muối không đổi chia cho nồng độ mới để tìm tổng dung dịch mới, rồi trừ dung dịch cũ ra lượng nước cần đổ thêm.\n'
            'Vận dụng: Giải chuẩn các câu thử thách phần trăm liên tiếp và bài pha dung dịch trong Kho đề thi Vào 6.',
            'Ví dụ (Đổ thêm nước): Có 400 g nước muối 10%. Đổ thêm bao nhiêu gam nước lọc để được nước muối 5%?\n'
            'Bước 1: Lượng muối (không đổi) = 400 × 10 : 100 = 40 (g).\n'
            'Bước 2: Trong dung dịch mới 5%, 40 g muối chiếm 5% → Tổng dung dịch mới = 40 : 5 × 100 = 800 (g).\n'
            'Bước 3: Lượng nước lọc cần đổ thêm = 800 − 400 = 400 (g).\n'
            'Kiểm tra: 40 : 800 = 0,05 = 5% (đúng).',
            'Sai: Nghĩ tăng 20% rồi giảm 20% sẽ hòa vốn về 100%, hoặc tính nồng độ lấy muối chia cho nước thay vì chia cho (muối + nước).\n'
            'Đúng: Luôn tính từng bước theo đúng mốc gốc hiện tại; nồng độ luôn chia cho TỔNG dung dịch (muối + nước).'
        ),
    ],
    'G05T09': [
        (
            'Đáy, đường cao (kể cả tam giác tù) & Công thức diện tích tam giác',
            'Hiểu trực quan: Lấy hai tấm bìa tam giác bằng hệt nhau rồi ghép lại, ta luôn tạo thành một hình bình hành có diện tích = đáy × chiều cao. Vì thế diện tích MỘT tam giác bằng đúng một nửa!\n'
            'Công thức: S = (a × h) : 2 (trong đó a là độ dài đáy, h là chiều cao vuông góc hạ từ đỉnh đối diện xuống đường thẳng chứa đáy a, cùng đơn vị đo).\n'
            '• Lưu ý đặc biệt với TAM GIÁC TÙ: Khi góc ở đáy là góc tù, đường cao hạ từ đỉnh vuông góc xuống cạnh đáy sẽ rơi RA NGOÀI cạnh đáy (trên phần đường thẳng kéo dài của cạnh đáy). Dù chân đường cao H nằm ngoài cạnh AB, đáy dùng trong công thức VẪN CHỈ LÀ đoạn AB!\n'
            'Vận dụng: Tính chính xác diện tích mọi loại tam giác (nhọn, vuông, tù) mà không nhầm cạnh bên với chiều cao.',
            'Ví dụ: Tam giác tù ABC có đáy AB = 10 cm. Từ C hạ đường vuông góc CH xuống đường thẳng AB (H nằm ngoài đoạn AB), biết CH = 6 cm. Tính diện tích tam giác ABC.\n'
            'Bước 1: Xác định đúng đáy là AB = 10 cm (KHÔNG cộng đoạn kéo dài BH) và chiều cao tương ứng là CH = 6 cm.\n'
            'Bước 2: S = (10 × 6) : 2 = 30 (cm²).',
            'Sai: Quên chia 2, lấy cạnh bên nghiêng làm chiều cao, hoặc ở tam giác tù lại lấy cả đoạn AH (gồm phần kéo dài) làm đáy.\n'
            'Đúng: Đường cao bắt buộc vuông góc với đường thẳng chứa đáy, nhưng độ dài đáy chỉ tính đúng độ dài cạnh của tam giác.'
        ),
        (
            'Tìm đáy hoặc chiều cao khi biết diện tích',
            'Hiểu trực quan: Vì S = (a × h) : 2 nên 2 × S chính bằng tích (a × h) của hình bình hành ghép đôi. Từ đó muốn tìm đáy hoặc chiều cao, chỉ việc NHÂN ĐÔI DIỆN TÍCH rồi chia cho kích thước đã biết!\n'
            'Công thức suy ngược:\n'
            '• Tìm chiều cao: h = (2 × S) : a.\n'
            '• Tìm cạnh đáy: a = (2 × S) : h.\n'
            'Ghi nhớ: Phải luôn nhân 2 với diện tích S TRƯỚC khi chia — quên nhân 2 sẽ làm kết quả bị bé đi một nửa!\n'
            'Vận dụng: Giải các bài toán ngược tìm chiều cao, cạnh đáy của mảnh đất hoặc biển báo tam giác.',
            'Ví dụ: Một tam giác có diện tích 36 cm² và cạnh đáy 9 cm. Tính chiều cao ứng với đáy đó.\n'
            'Bước 1: Nhân đôi diện tích: 2 × 36 = 72.\n'
            'Bước 2: Chia cho độ dài đáy: h = 72 : 9 = 8 (cm).\n'
            'Kiểm tra xuôi: (9 × 8) : 2 = 36 cm² (đúng).',
            'Sai: Lấy thẳng S : a = 36 : 9 = 4 cm (quên nhân đôi diện tích!).\n'
            'Đúng: Luôn kiểm tra lại bằng cách thay đáy và chiều cao vừa tìm vào công thức (a × h) : 2 xem có ra đúng S không.'
        ),
        (
            'Tỉ số diện tích, Chung đáy & Trừ các tam giác bao quanh',
            'Hiểu trực quan: Diện tích tam giác tỉ lệ thuận với đáy (khi giữ nguyên chiều cao) và tỉ lệ thuận với chiều cao (khi giữ nguyên đáy).\n'
            'Ba cách so sánh diện tích tam giác:\n'
            '• Quy tắc 1 (Tỉ số diện tích): Giữ nguyên chiều cao, đáy gấp k lần ⇒ diện tích gấp k lần (ví dụ đáy tăng gấp đôi → diện tích tăng gấp đôi!). Tương tự khi chung đáy, tỉ số diện tích bằng tỉ số hai chiều cao.\n'
            '• Hai tam giác có chung đáy a và chiều cao lần lượt là h₁, h₂.\n• Tổng diện tích là S₁ + S₂ = a × (h₁ + h₂) : 2.\n• Để tìm đáy, tính a = 2 × (S₁ + S₂) : (h₁ + h₂).\n'
            '• Khi khó đo đáy và chiều cao của tam giác DMN, em thử tính phần bao quanh.\n• Nếu ba tam giác vuông ở góc cùng với DMN ghép kín hình vuông ABCD, hãy tính diện tích từng tam giác vuông.\n• Lấy diện tích hình vuông trừ tổng diện tích ba tam giác đó.\n'
            'Vận dụng: Chinh phục các câu Vận dụng, Thử thách và bài toán hình học nổi tiếng trong đề thi Vào 6 CLC.',
            'Ví dụ (Tổng diện tích hai tam giác chung đáy): Hai tam giác cùng đáy a, chiều cao 4 cm và 6 cm, tổng diện tích 45 cm². Tìm đáy chung a.\n'
            'Bước 1: Tổng diện tích = a × (4 + 6) : 2 = a × 5.\n'
            'Bước 2: Suy ra đáy chung a = 45 : 5 = 9 (cm).\n'
            'Kiểm tra: (9 × 4)/2 + (9 × 6)/2 = 18 + 27 = 45 cm² (đúng).',
            'Sai: Cố tìm diện tích từng tam giác riêng lẻ khi chưa biết đáy, hoặc cố đo cạnh chéo DM, DN để tính diện tích tam giác DMN trong hình vuông.\n'
            'Đúng: Đặt nhân tử chung đáy a cho hai tam giác chung đáy; với tam giác nghiêng trong hình vuông/chữ nhật, luôn dùng “Diện tích hình lớn − tổng các tam giác vuông ở góc”.'
        ),
    ],
    'G05T10': [
        (
            'Nhận diện hình thang & Công thức diện tích',
            'Hiểu trực quan: Lấy hai hình thang giống hệt nhau, lật ngược một hình rồi ghép cạnh bên sát nhau — ta thu được một hình bình hành có cạnh đáy bằng (đáy lớn + đáy bé) và giữ nguyên chiều cao h! Vì vậy diện tích MỘT hình thang bằng đúng một nửa hình bình hành đó!\n'
            '• Nhận diện đúng: Hai đáy (a và b) là CẶP CẠNH SONG SONG nhau; chiều cao (h) là đoạn vuông góc nối giữa hai đáy.\n'
            'Công thức: S = (a + b) × h : 2 (trung bình cộng hai đáy nhân chiều cao, cùng đơn vị đo).\n'
            'Vận dụng: Tính diện tích ruộng, ao cá, mái nhà dạng hình thang (kể cả hình thang vuông có cạnh bên vuông góc chính là chiều cao).',
            'Ví dụ: Hình thang có đáy lớn 12 m, đáy bé 8 m, chiều cao 5 m. Tính diện tích.\n'
            'Bước 1: Tổng độ dài hai đáy: 12 + 8 = 20 (m).\n'
            'Bước 2: Diện tích hình thang: S = 20 × 5 : 2 = 50 (m²).\n'
            'Kiểm tra: Trung bình hai đáy là 10 m; 10 × 5 = 50 m² (đúng).',
            'Sai: Quên dấu ngoặc (tính 12 + 8 × 5 : 2), quên chia 2, hoặc lấy cạnh bên nghiêng làm chiều cao.\n'
            'Đúng: Cộng hai đáy trong ngoặc trước, nhân chiều cao vuông góc rồi chia 2.'
        ),
        (
            'Tìm chiều cao và tìm hai đáy khi biết diện tích',
            'Hiểu trực quan: Từ công thức S = (a + b) × h : 2, nhân đôi diện tích ta luôn có: 2 × S = (a + b) × h. Mọi bài toán ngược hình thang đều bắt đầu bằng bước tính 2 × S!\n'
            'Công thức suy ngược:\n'
            '• Tìm chiều cao: h = (2 × S) : (a + b).\n'
            '• Tìm TỔNG hai đáy: (a + b) = (2 × S) : h.\n'
            '• Nếu biết thêm đáy bé b → Đáy lớn a = Tổng hai đáy − b. Nếu biết thêm hiệu/tỉ số hai đáy → giải tiếp bằng Tổng – Hiệu hoặc Tổng – Tỉ!\n'
            'Vận dụng: Tìm đáy lớn, đáy bé hoặc chiều cao khi đã biết diện tích hình thang.',
            'Ví dụ: Hình thang có diện tích 54 m², chiều cao 6 m và đáy bé 7 m. Tính đáy lớn.\n'
            'Bước 1: Tổng độ dài hai đáy: (2 × 54) : 6 = 108 : 6 = 18 (m).\n'
            'Bước 2: Đáy lớn = 18 − 7 = 11 (m).\n'
            'Kiểm tra xuôi: (11 + 7) × 6 : 2 = 54 m² (đúng).',
            'Sai: Quên nhân 2 với S (lấy 54 : 6 = 9 m làm tổng hai đáy!).\n'
            'Đúng: Luôn tính 2 × S trước, rồi chia h để ra TỔNG hai đáy, cuối cùng trừ đáy đã biết.'
        ),
        (
            'Thay đổi tổng hai đáy (Δ) & Tách – trừ phần hình khuyết',
            'Hiểu trực quan: Giữ nguyên chiều cao h của hình thang. Ta chỉ thay đổi hai đáy.\nNếu đáy bé tăng 4 cm và đáy lớn giảm 1 cm, tổng hai đáy tăng 4 − 1 = 3 cm.\nGọi phần tăng của tổng hai đáy là Δ. Diện tích tăng thêm bằng diện tích một tam giác có đáy Δ và chiều cao h.\n'
            'Công thức: Khi giữ nguyên chiều cao h và tổng hai đáy tăng thêm Δ:\n'
            '• Diện tích tăng thêm: S_tăng = (Δ × h) : 2 ⇒ Suy ngược chiều cao: h = (2 × S_tăng) : Δ.\n'
            '• Bài toán hình thang có phần khuyết bên trong (ví dụ trừ giếng nước/ô vuông/bồn hoa): Tính diện tích toàn bộ hình thang lớn trước, rồi TRỪ ĐI diện tích phần khuyết (giữ nguyên các kích thước đáy ban đầu).\n'
            'Vận dụng: Giải quyết gọn gàng các bài toán mở rộng/thay đổi đáy và mảnh đất hình thang có bồn hoa bên trong.',
            'Ví dụ 1 (Thay đổi cả hai đáy): Giữ nguyên chiều cao hình thang. Tăng đáy bé 5 cm, giảm đáy lớn 2 cm thì diện tích tăng 12 cm². Tính chiều cao.\n'
            '• Bước 1: Tổng hai đáy tăng thêm: Δ = 5 − 2 = 3 (cm).\n'
            '• Bước 2: Từ (3 × h) : 2 = 12 ⇒ h = (2 × 12) : 3 = 8 (cm).\n'
            'Ví dụ 2 (Phần khuyết): Mảnh đất hình thang diện tích 30 m², ở giữa đào ao vuông cạnh 2 m (4 m²) → Phần trồng cây còn 30 − 4 = 26 m².',
            'Sai: Nhầm S_tăng = Δ × h (quên chia 2!) hoặc ở bài thay đổi hai đáy lại cộng 5 + 2 = 7 thay vì lấy hiệu 5 − 2 = 3.\n'
            'Đúng: Tính đúng độ thay đổi ròng của TỔNG hai đáy (tăng cộng, giảm trừ) rồi dùng h = (2 × S_tăng) : Δ.'
        ),
    ],
    'G05T11': [
        (
            'Tâm, bán kính, đường kính & Chu vi hình tròn',
            'Hiểu trực quan: Nếu em quấn một sợi dây đúng 1 vòng quanh nắp hộp tròn rồi trải thẳng ra đo, độ dài sợi dây (Chu vi C) LUÔN gấp khoảng 3,14 lần chiều ngang đi qua tâm (Đường kính d)! Con số kỳ diệu đó gọi là số Pi (π ≈ 3,14).\n'
            '• Quan hệ đường kính và bán kính: d = 2 × r và r = d : 2.\n'
            'Công thức Chu vi hình tròn: C = d × 3,14 = 2 × r × 3,14.\n'
            '• Suy ngược từ Chu vi: d = C : 3,14 và r = C : (2 × 3,14) = C : 6,28.\n'
            'Vận dụng: Tính độ dài viền tròn, quãng đường bánh xe lăn 1 vòng hoặc tìm ngược bán kính khi biết chu vi.',
            'Ví dụ 1 (Tính chu vi): Hình tròn bán kính r = 5 cm → C = 2 × 5 × 3,14 = 31,4 (cm).\n'
            'Ví dụ 2 (Tìm bán kính từ chu vi): Hình tròn có chu vi 25,12 cm.\n'
            '• Bước 1: Đường kính d = 25,12 : 3,14 = 8 (cm).\n'
            '• Bước 2: Bán kính r = 8 : 2 = 4 (cm). Kiểm tra: 2 × 4 × 3,14 = 25,12 cm (đúng).',
            'Sai: Dùng nhầm công thức C = r × 3,14 (quên nhân 2 khi đề cho bán kính!), hoặc viết đơn vị chu vi là cm².\n'
            'Đúng: Chu vi là độ dài đường viền (đơn vị cm, m); nhớ có đường kính d thì nhân 3,14, có bán kính r thì nhân 2 rồi nhân 3,14.'
        ),
        (
            'Công thức Diện tích hình tròn',
            'Hiểu trực quan: Hãy hình dung một hình vuông cạnh r (diện tích r × r). Nếu vẽ hình tròn bán kính r, phần bề mặt bên trong hình tròn luôn rộng bằng khoảng 3,14 lần hình vuông cạnh r đó!\n'
            'Công thức: S = r × r × 3,14 (đơn vị cm², m²...).\n'
            '• Nếu đề bài cho ĐƯỜNG KÍNH d: Bắt buộc phải chia 2 để tìm bán kính r = d : 2 TRƯỚC, rồi mới tính S = r × r × 3,14.\n'
            '• Mẹo tìm r khi biết diện tích S: Tính r × r = S : 3,14, rồi nhẩm xem số nào nhân với chính nó bằng kết quả đó (ví dụ 25 = 5 × 5 → r = 5).\n'
            'Vận dụng: Tính diện tích mặt bàn tròn, bồn hoa tròn và các phần hình tròn lồng trong hình vuông.',
            'Ví dụ: Tính diện tích hình tròn có đường kính 8 cm.\n'
            'Bước 1: Tìm bán kính: r = 8 : 2 = 4 (cm).\n'
            'Bước 2: Tính diện tích: S = 4 × 4 × 3,14 = 16 × 3,14 = 50,24 (cm²).\n'
            'Kiểm tra ước lượng: 16 × 3 ≈ 48 → 50,24 cm² rất hợp lý!',
            'Sai: Thay thẳng đường kính 8 vào công thức (8 × 8 × 3,14 — lớn gấp 4 lần đáp án đúng!) hoặc nhầm r × r thành r × 2.\n'
            'Đúng: Diện tích luôn dùng BÁN KÍNH nhân với CHÍNH NÓ (r × r), không phải r × 2.'
        ),
        (
            'Hình bán nguyệt, Hình vành khăn & Tỉ lệ bán kính',
            'Hiểu trực quan: Hình vành khăn giống như mặt chiếc đĩa CD hay con đường đi bao quanh hồ tròn — muốn tính diện tích phần vành, em lấy hình tròn LỚN bên ngoài trừ đi cái lỗ tròn NHỎ bên trong!\n'
            'Công thức:\n'
            '• Hình vành khăn (bán kính ngoài R, bán kính trong r): S_vành = S_ngoài − S_trong = R × R × 3,14 − r × r × 3,14 = (R × R − r × r) × 3,14.\n'
            '• Chu vi hình bán nguyệt (nửa hình tròn): C = nửa đường tròn + đường kính = (d × 3,14) : 2 + d.\n'
            '• Tỉ lệ bán kính: Bán kính tăng gấp k lần → Chu vi tăng k lần, nhưng Diện tích tăng k × k lần (ví dụ r gấp 2 thì S gấp 4!).\n'
            'Vận dụng: Giải các bài toán lối đi quanh hồ tròn, hình vành khăn và 4 góc thừa khi hình tròn nằm trong hình vuông.',
            'Ví dụ (Hình vành khăn): Bán kính ngoài R = 6 cm, bán kính trong r = 4 cm. Tính diện tích phần vành khăn.\n'
            'Bước 1: Diện tích hình tròn ngoài: 6 × 6 × 3,14 = 36 × 3,14 = 113,04 (cm²).\n'
            'Bước 2: Diện tích hình tròn trong: 4 × 4 × 3,14 = 16 × 3,14 = 50,24 (cm²).\n'
            'Bước 3: Diện tích phần vành: 113,04 − 50,24 = 62,8 (cm²).\n'
            '(Cách gọn: (6 × 6 − 4 × 4) × 3,14 = (36 − 16) × 3,14 = 20 × 3,14 = 62,8 cm².)',
            'Sai: Dùng 6 − 4 = 2 cm làm bán kính rồi tính 2 × 2 × 3,14. Số 2 cm là bề rộng của vành. Phép tính ấy cho diện tích một hình tròn nhỏ khác.\n'
            'Đúng: Để tìm diện tích vành, em lấy diện tích hình tròn lớn trừ diện tích hình tròn nhỏ ở giữa. Kết quả là 113,04 − 50,24 = 62,8 cm².'
        ),
    ],
    'G05T12': [
        (
            'Hình hộp chữ nhật: Sxq, Stp & Hộp không nắp',
            'Hiểu trực quan: Tưởng tượng em mở dọc một mép đứng của hộp giấy rồi trải phẳng bốn mặt bên.\nHình vừa trải là một hình chữ nhật. Một cạnh bằng chu vi đáy 2 × (a + b). Cạnh kia bằng chiều cao c của hộp.\n'
            'Công thức (cùng đơn vị đo, dài a, rộng b, cao c):\n'
            '• Diện tích xung quanh (4 mặt bên): Sxq = 2 × (a + b) × c.\n'
            '• Diện tích toàn phần (đủ 6 mặt = 4 mặt bên + 2 đáy): Stp = Sxq + 2 × (a × b).\n'
            '• Hộp KHÔNG NẮP (bể cá, thùng rác, phòng sơn tường & trần): Chỉ có 1 đáy (hoặc 1 trần) ⇒ S_vật liệu = Sxq + (a × b) (tổng 5 mặt!).\n'
            'Vận dụng: Tính diện tích bìa làm hộp có nắp/không nắp, diện tích kính làm bể cá và diện tích quét sơn phòng học.',
            'Ví dụ: Làm một hộp giấy KHÔNG NẮP dài 10 cm, rộng 6 cm, cao 5 cm. Tính diện tích giấy (không tính mép dán).\n'
            'Bước 1: Diện tích 4 mặt bên (Sxq): 2 × (10 + 6) × 5 = 32 × 5 = 160 (cm²).\n'
            'Bước 2: Vì hộp KHÔNG NẮP nên chỉ cộng 1 mặt đáy: 10 × 6 = 60 (cm²).\n'
            'Bước 3: Tổng diện tích giấy: 160 + 60 = 220 (cm²).',
            'Sai: Hộp không nắp hoặc bể cá không nắp nhưng vẫn cộng 2 mặt đáy (tính ra 280 cm²), hoặc quên đổi các kích thước về cùng đơn vị.\n'
            'Đúng: Đọc kỹ đề đếm xem cần tính 4 mặt (quét vôi tường), 5 mặt (hộp không nắp) hay đủ 6 mặt (toàn phần).'
        ),
        (
            'Hình lập phương, Công thức Thể tích & Tìm kích thước còn thiếu',
            'Hiểu trực quan: Thể tích chính là SỐ KHỐI LẬP PHƯƠNG NHỎ cạnh 1 cm xếp đầy kín bên trong hộp! Tầng dưới cùng xếp được (a × b) khối, xếp chồng lên c tầng thì tổng cộng có a × b × c khối!\n'
            'Công thức (cùng đơn vị đo):\n'
            '• Thể tích hình hộp chữ nhật: V = a × b × c = S_đáy × c.\n'
            '• Tìm kích thước còn thiếu (suy ngược): Chiều cao c = V : (a × b) = V : S_đáy.\n'
            '• Hình lập phương cạnh a (6 mặt đều là hình vuông bằng nhau): Sxq = 4 × a × a; Stp = 6 × a × a; V = a × a × a.\n'
            'Ghi nhớ: Cạnh hình lập phương tăng gấp k lần → Diện tích tăng k × k lần, còn Thể tích tăng k × k × k lần (gấp 2 thì V gấp 8!).\n'
            'Vận dụng: Tính thể tích hộp, bể nước, tìm chiều cao nước và so sánh kích thước khối lập phương.',
            'Ví dụ: Một hình hộp chữ nhật có thể tích 120 cm³, đáy dài 6 cm và rộng 5 cm. Tính chiều cao hộp.\n'
            'Bước 1: Tính diện tích mặt đáy: S_đáy = 6 × 5 = 30 (cm²).\n'
            'Bước 2: Chiều cao = V : S_đáy = 120 : 30 = 4 (cm).\n'
            'Kiểm tra xuôi: 6 × 5 × 4 = 120 cm³ (đúng).',
            'Sai: Tính thể tích hình lập phương cạnh 3 cm thành 3 × 3 = 9 cm³ hoặc 3 × 6 = 18 cm³.\n'
            'Đúng: Thể tích hình lập phương là tích BA lần cạnh: 3 × 3 × 3 = 27 cm³ (đơn vị cm³, dm³, m³).'
        ),
        (
            'Mực nước trong bể & Xếp khối lập phương đếm mặt sơn',
            'Hiểu trực quan: Khi thả ngập hoàn toàn một hòn đá vào bể nước, nước dâng lên thêm một lớp — thể tích phần nước dâng thêm ĐÚNG BẰNG thể tích hòn đá! Còn khi xếp các khối lập phương sát mặt nhau, cứ mỗi chỗ áp sát nhau sẽ CHE KHUẤT 2 mặt vuông.\n'
            '2 dạng bài nâng cao trọng tâm Lớp 5:\n'
            '• Dạng 1 (Mực nước & Thả vật chìm): Chiều cao mực nước h_nước = V_nước : S_đáy. Khi thả chìm vật: V_vật = S_đáy × (h_sau − h_trước).\n'
            '• Dạng 2 (Xếp khối lập phương & Đếm mặt sơn lộ ra):\n'
            '  - Xếp k khối lập phương cạnh a thẳng hàng sát mặt nhau → chiều dài thành k × a, rộng a, cao a; số mặt lộ ra ngoài (kể cả đáy) = 6 × k − 2 × (k − 1) = 4 × k + 2.\n'
            '  • Ghép n³ khối đơn vị thành khối lập phương cạnh n, với n từ 2 trở lên. Sơn sáu mặt ngoài.\n• Ở tám góc có 8 khối được sơn 3 mặt.\n• Dọc theo cạnh, bỏ các góc, có 12 × (n − 2) khối được sơn 2 mặt.\n• Giữa các mặt có 6 × (n − 2)² khối được sơn 1 mặt.\n• Trong lõi có (n − 2)³ khối không dính sơn.\n'
            'Vận dụng: Giải tự tin các bài mực nước, xếp bậc khối gỗ và sơn khối lập phương trong đề Vào 6 CLC.',
            'Ví dụ (Xếp khối): Xếp 2 khối lập phương cạnh 5 cm thành một hàng sát mặt nhau. Tính diện tích toàn phần khối mới.\n'
            'Bước 1: Hai khối có tổng 2 × 6 = 12 mặt vuông; chỗ ghép sát che mất 2 mặt → còn lộ ra 12 − 2 = 10 mặt vuông.\n'
            'Bước 2: Diện tích 1 mặt vuông = 5 × 5 = 25 (cm²) ⇒ Stp = 10 × 25 = 250 (cm²).\n'
            '(Kiểm tra bằng hình hộp 10 × 5 × 5: 2×(10+5)×5 + 2×10×5 = 150 + 100 = 250 cm² — đúng!)',
            'Sai: Cộng thẳng diện tích toàn phần 2 khối rời nhau (12 mặt) mà quên trừ 2 mặt áp sát bên trong bị che, hoặc quên trừ mặt đáy chạm bàn khi đề hỏi “không sơn mặt đáy”.\n'
            'Đúng: Mỗi cặp mặt áp sát nhau bớt đi ĐÚNG 2 mặt; đọc kỹ xem có trừ mặt đáy chạm sàn không.'
        ),
    ],
    'G05T13': [
        (
            'Đổi giờ–phút, Tách giờ nghỉ & Ba công thức chuyển động đều',
            'Hiểu trực quan: Vận tốc 40 km/h nghĩa là “cứ chạy đều 1 giờ thì đi được 40 km”. Nếu xe dừng nghỉ ven đường 30 phút thì lúc nghỉ xe KHÔNG đi thêm mét nào — nên muốn tính vận tốc lúc đang chạy, PHẢI BỎ GIỜ NGHỈ ra!\n'
            '• Đổi thời gian sang giờ (vì 1 giờ = 60 phút): lấy số phút chia cho 60. Mốc hay dùng: 15 phút = 0,25 giờ; 30 phút = 0,5 giờ; 45 phút = 0,75 giờ.\n'
            '• Tách thời gian chạy thực tế: Thời gian chạy = (Giờ đến − Giờ đi) − Thời gian nghỉ.\n'
            'Công thức chuyển động đều (phải ĐỒNG BỘ đơn vị: km với km/h và giờ; m với m/giây và giây):\n'
            '• Quãng đường: s = v × t   |   Vận tốc: v = s : t   |   Thời gian: t = s : v.\n'
            'Vận dụng: Tính quãng đường, vận tốc, thời gian đi thực tế khi xe có nghỉ dọc đường.',
            'Ví dụ: Xe chạy quãng đường 90 km trong 2 giờ chạy thực tế, giữa đường xe nghỉ thêm 30 phút. Tính vận tốc khi xe đang chạy.\n'
            'Bước 1: Chỉ lấy thời gian xe thực sự đang chạy là t = 2 giờ (KHÔNG cộng 30 phút nghỉ).\n'
            'Bước 2: Vận tốc v = s : t = 90 : 2 = 45 (km/h).\n'
            'Ví dụ đổi phút: Đi 50 km/h trong 30 phút (= 0,5 giờ) → s = 50 × 0,5 = 25 (km).',
            'Sai: Đổi 30 phút thành 0,3 giờ (sai vì 1 giờ có 60 phút, không phải 100 phút!), hoặc cộng luôn giờ nghỉ vào thời gian chạy khi tìm vận tốc.\n'
            'Đúng: 30 phút = 30/60 = 0,5 giờ; vận tốc lúc đang đi luôn chia cho thời gian ĐANG CHẠY thực tế.'
        ),
        (
            'Ngược chiều gặp nhau, Cùng chiều đuổi kịp & Đoàn tàu qua cầu',
            'Hiểu trực quan: Khi hai bạn đi về phía nhau (ngược chiều), mỗi giờ khoảng cách giữa hai bạn rút ngắn bằng TỔNG hai vận tốc nên gặp nhau rất nhanh! Còn khi đuổi nhau (cùng chiều), mỗi giờ người sau chỉ rút ngắn được phần CHÊNH LỆCH (HIỆU) vận tốc.\n'
            'Công thức:\n'
            '• Hai xe xuất phát cùng lúc đi NGƯỢC CHIỀU gặp nhau: t_gặp = Khoảng cách s : (v₁ + v₂).\n'
            '• Hai xe xuất phát cùng lúc đi CÙNG CHIỀU đuổi kịp: t_đuổi kịp = Khoảng cách ban đầu s : (v_lớn − v_bé).\n'
            '• Đoàn tàu dài L_tàu đi qua cây cầu dài L_cầu: Từ lúc đầu tàu chạm cầu đến lúc toa cuối rời hẳn cầu, đầu tàu phải đi hết quãng đường = L_tàu + L_cầu ⇒ Thời gian qua cầu = (L_tàu + L_cầu) : v_tàu.\n'
            'Vận dụng: Giải nhanh mọi bài hai xe gặp nhau, đuổi kịp và bài toán đoàn tàu qua cầu/hầm.',
            'Ví dụ 1 (Ngược chiều): Hai điểm A, B cách nhau 180 km. Hai xe xuất phát cùng lúc đi ngược chiều với vận tốc 40 km/h và 50 km/h. Sau mấy giờ gặp nhau?\n'
            '• Bước 1: Tổng vận tốc: 40 + 50 = 90 (km/h).\n'
            '• Bước 2: Thời gian gặp nhau: 180 : 90 = 2 (giờ).\n'
            'Ví dụ 2 (Tàu qua cầu): Tàu dài 100 m chạy 20 m/giây qua cầu dài 200 m → Tổng quãng đường = 100 + 200 = 300 m → Thời gian = 300 : 20 = 15 (giây).',
            'Sai: Bài đoàn tàu qua cầu quên cộng chiều dài đoàn tàu (chỉ lấy L_cầu : v_tàu), hoặc dùng hiệu vận tốc cho bài ngược chiều.\n'
            'Đúng: Ngược chiều → CỘNG vận tốc; Cùng chiều → TRỪ vận tốc; Tàu qua cầu → quãng đường = L_tàu + L_cầu.'
        ),
        (
            'Chuyển động trên dòng nước & Vận tốc trung bình',
            'Hiểu trực quan: Khi bơi xuôi dòng, nước đẩy em đi nhanh hơn (+ v_nước); khi bơi ngược dòng, nước cản lại (− v_nước). Vì một bên cộng thêm v_nước, một bên trừ đi v_nước nên hiệu giữa xuôi dòng và ngược dòng chênh nhau ĐÚNG 2 LẦN vận tốc dòng nước!\n'
            'Công thức dòng nước:\n'
            '• v_xuôi = v_thuyền + v_nước   |   v_ngược = v_thuyền − v_nước.\n'
            '• v_nước = (v_xuôi − v_ngược) : 2   |   v_thuyền (khi nước lặng) = (v_xuôi + v_ngược) : 2.\n'
            'Công thức Vận tốc trung bình cả hành trình: v_TB = (Tổng quãng đường) : (Tổng thời gian).\n'
            'Vận dụng: Giải bài ca nô/thuyền đi sông và bài toán tính vận tốc trung bình cả đi lẫn về.',
            'Ví dụ: Ca nô đi xuôi dòng 28 km/h, ngược dòng 20 km/h. Tính vận tốc dòng nước và vận tốc ca nô khi nước lặng.\n'
            'Bước 1: Xuôi dòng, nước đẩy ca nô đi nhanh thêm. Ngược dòng, nước làm ca nô chậm đi đúng chừng ấy. Chênh lệch 28 − 20 = 8 km/h bằng hai lần vận tốc dòng nước. Nước chảy với vận tốc 8 : 2 = 4 km/h.\n'
            'Bước 2: Bớt phần nước đẩy thêm ở lượt xuôi dòng, ta được vận tốc khi nước lặng là 28 − 4 = 24 km/h.\n'
            'Kiểm tra: 24 + 4 = 28; 24 − 4 = 20 (đúng).',
            'Sai: Quên chia 2 khi tìm vận tốc dòng nước (lấy 28 − 20 = 8 km/h), hoặc tính vận tốc trung bình bằng (v₁ + v₂) : 2 khi hai chặng có thời gian khác nhau.\n'
            'Đúng: Luôn chia 2 hiệu (v_xuôi − v_ngược); vận tốc trung bình bắt buộc bằng Tổng quãng đường chia Tổng thời gian.'
        ),
    ],
    'G05T14': [
        (
            'Biểu đồ tranh, Biểu đồ cột/quạt tròn & Đọc bảng số liệu',
            'Hiểu trực quan: Biểu đồ giống như “bức tranh tóm tắt” giúp em nhìn số liệu thật nhanh — nhưng trước khi đọc bất kỳ con số nào, việc ĐẦU TIÊN bắt buộc phải làm là đọc CHÚ GIẢI (tỉ lệ) và ĐƠN VỊ!\n'
            '• Biểu đồ tranh: Đọc kỹ quy ước 1 ký hiệu bằng mấy vật (ví dụ 1 ngôi sao = 5 cuốn sách → 4 ngôi sao = 4 × 5 = 20 cuốn).\n'
            '• Biểu đồ cột & bảng số liệu: Cộng các nhóm cùng đại lượng để tìm Tổng; tìm nhóm còn thiếu = Tổng − các nhóm đã biết; Trung bình cộng = Tổng giá trị : Số phần tử.\n'
            '• Biểu đồ hình quạt tròn: Cả vòng tròn luôn là 100%; số lượng một nhóm = Tổng × (phần trăm nhóm) : 100.\n'
            'Ghi nhớ về phạm vi dữ liệu: Bảng chỉ cho biết thông tin của CÁC NHÓM ĐÃ GHI TRONG BẢNG — tuyệt đối KHÔNG suy đoán chắc chắn cho các nhóm ngoài bảng không được khảo sát!\n'
            'Vận dụng: Đọc chuẩn xác mọi biểu đồ tranh, biểu đồ quạt tròn, bảng thống kê và câu hỏi đánh giá dữ liệu.',
            'Ví dụ 1 (Biểu đồ tranh): Quy ước 1 hình quyển vở = 5 quyển. Có 4 hình → 4 × 5 = 20 (quyển).\n'
            'Ví dụ 2 (Tìm nhóm thiếu): Ba nhóm góp tổng 30 quyển; nhóm 1 góp 8, nhóm 2 góp 12 → Nhóm 3 góp: 30 − (8 + 12) = 10 (quyển).\n'
            'Ví dụ 3 (Phạm vi): Bảng chỉ ghi lớp 5A, 5B, 5C thì không thể khẳng định chắc chắn lớp 5D (ngoài bảng) ít hơn 5B.',
            'Sai: Đếm số ký hiệu trên biểu đồ tranh mà quên nhân với giá trị quy ước ở chú giải, hoặc tự suy diễn về các nhóm không có mặt trong bảng.\n'
            'Đúng: Đọc chú giải đầu tiên; chỉ kết luận chắc chắn trong đúng phạm vi những nhóm đã có số liệu.'
        ),
        (
            'Tỉ số lần lặp lại của một sự kiện',
            'Hiểu trực quan: Khi em tung đồng xu 20 lần và thấy 11 lần ra mặt sấp, phân số 11/20 cho biết mức độ thường xuyên của mặt sấp trong đợt thử nghiệm vừa rồi.\n'
            'Công thức: Tỉ số lần lặp lại = (Số lần sự kiện xảy ra) / (Tổng số lần thực hiện thử nghiệm).\n'
            '• Kết quả luôn nằm trong khoảng từ 0 (không xảy ra lần nào) đến 1 (lần nào cũng xảy ra).\n'
            '• Nên rút gọn phân số kết quả về tối giản nếu rút gọn được.\n'
            'Vận dụng: Mô tả kết quả tung xu, quay vòng quay hoặc rút bi nhiều lần trong thí nghiệm đơn giản.',
            'Ví dụ: An quay vòng quay 25 lần, trong đó mũi tên dừng ở ô đỏ 10 lần. Tìm tỉ số lần lặp lại của ô đỏ.\n'
            'Bước 1: Số lần vào ô đỏ = 10; tổng số lần quay = 25.\n'
            'Bước 2: Tỉ số = 10/25, rút gọn cho 5 được 2/5 (tức 40%).',
            'Sai: Lấy số lần xảy ra chia cho số lần KHÔNG xảy ra (10/15 thay vì 10/25).\n'
            'Đúng: Mẫu số luôn là TỔNG số lần thử nghiệm (bao gồm cả xảy ra lẫn không xảy ra).'
        ),
        (
            'Phân biệt kết quả quan sát và dự đoán tương lai',
            'Hiểu trực quan: Đồng xu hay con xúc xắc KHÔNG có trí nhớ! Dù 4 lượt trước đều ra mặt ngửa, sang lượt thứ 5 mặt ngửa và mặt sấp vẫn có khả năng như nhau.\n'
            '• Quy tắc 1: Tỉ số đã quan sát chỉ mô tả quá khứ, KHÔNG bảo đảm chắc chắn tuyệt đối cho lượt thử kế tiếp.\n'
            '• Quy tắc 2: Khi thử nghiệm lặp lại càng nhiều lần (ví dụ 100 lần, 1 000 lần), tỉ số thực nghiệm có xu hướng ổn định dần gần với khả năng thật của mô hình.\n'
            'Vận dụng: Trả lời chính xác các câu hỏi tư duy xác suất (“có chắc chắn không?”) mà không bị đánh lừa bởi chuỗi kết quả trước đó.',
            'Ví dụ: Tung đồng xu cân đối 10 lần thấy 7 ngửa, 3 sấp. Có chắc chắn lượt thứ 11 sẽ ra sấp để cân bằng không?\n'
            'Bước 1: Mỗi lượt tung là độc lập, đồng xu không nhớ 10 lượt trước.\n'
            'Bước 2: Lượt thứ 11 vẫn có thể ra ngửa hoặc sấp → Kết luận: KHÔNG chắc chắn.',
            'Sai: Tin rằng “đã ra ngửa nhiều rồi nên lượt sau chắc chắn phải ra sấp”.\n'
            'Đúng: Kết quả đã qua không ép buộc kết quả ngẫu nhiên của lượt kế tiếp.'
        ),
    ],
}
