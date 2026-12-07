"""Deep, step-by-step Vietnamese Math theory & custom geometry SVGs for Grades 4, 5, and 6."""
import html

# Each entry maps unit_id -> list of 3 lessons: (title, body, example, trap)
# Multiline strings use '\n' so the UI renders crisp paragraphs and step-by-step blocks.

GRADE5_LESSONS = {
    'G05T01': [
        (
            'Phân số tương đương, rút gọn & quy đồng',
            'Quy tắc 1 (Tính chất cơ bản): Nhân hoặc chia cả tử số và mẫu số của một phân số với cùng một số tự nhiên khác 0 thì được phân số mới bằng phân số đã cho.\n'
            'Quy tắc 2 (Rút gọn): Chia cả tử và mẫu cho cùng một số tự nhiên lớn hơn 1 mà cả hai cùng chia hết, làm vậy cho đến khi không chia chung được nữa (phân số tối giản).\n'
            'Quy tắc 3 (Quy đồng): Chọn mẫu số chung nhỏ nhất (ưu tiên mẫu lớn nếu nó chia hết cho mẫu bé), rồi nhân cả tử và mẫu từng phân số với số thích hợp để đạt mẫu chung.',
            'Ví dụ: Tính 2/3 + 5/6 − 1/4.\n'
            'Bước 1: Tìm mẫu số chung nhỏ nhất của 3, 6 và 4 là 12.\n'
            'Bước 2: Quy đồng mẫu 12: 2/3 = (2×4)/(3×4) = 8/12; 5/6 = (5×2)/(6×2) = 10/12; 1/4 = (1×3)/(4×3) = 3/12.\n'
            'Bước 3: Tính tử số và giữ nguyên mẫu: (8 + 10 − 3)/12 = 15/12.\n'
            'Bước 4: Rút gọn cho 3: 15/12 = 5/4.',
            'Lỗi hay sai: Cộng luôn cả mẫu số (viết 2/3 + 1/6 = 3/9) hoặc quên rút gọn kết quả cuối cùng. Luôn đưa về cùng mẫu trước rồi chỉ cộng/trừ tử số.'
        ),
        (
            'Hỗn số & Bốn phép tính với phân số',
            'Quy tắc đổi hỗn số sang phân số: Lấy phần nguyên nhân với mẫu số rồi cộng tử số làm tử mới, giữ nguyên mẫu số.\n'
            'Phép nhân phân số: Tử nhân tử, mẫu nhân mẫu (nên rút gọn chéo trước khi nhân để số nhỏ gọn).\n'
            'Phép chia phân số: Giữ nguyên phân số thứ nhất, nhân với phân số đảo ngược của phân số thứ hai (số chia khác 0).',
            'Ví dụ: Tính 1 và 2/3 × 3/5 : 2/7.\n'
            'Bước 1: Đổi hỗn số: 1 và 2/3 = (1 × 3 + 2)/3 = 5/3.\n'
            'Bước 2: Nhân trước: 5/3 × 3/5 = 15/15 = 1.\n'
            'Bước 3: Chia cho 2/7 bằng nhân với 7/2: 1 × 7/2 = 7/2.\n'
            'Kiểm tra lại: 7/2 × 2/7 = 1 (đúng).',
            'Lỗi hay sai: Đảo ngược cả hai phân số trong phép chia, hoặc đổi hỗn số 2 và 3/4 thành (2 + 3)/4 = 5/4 thay vì (2 × 4 + 3)/4 = 11/4.'
        ),
        (
            'Thứ tự phép tính & Bài toán phân số thực tế',
            'Thứ tự thực hiện: Trong ngoặc trước → Nhân, chia trước (từ trái sang phải) → Cộng, trừ sau.\n'
            'Khi gặp bài toán có lời văn về phân số, phải xác định rõ mỗi phân số là "của cả tổng ban đầu" hay "của phần còn lại".\n'
            'Mẹo kiểm tra: Tổng các phần đã dùng và phần còn lại của cùng một toàn thể luôn bằng 1.',
            'Ví dụ: Một thùng có 36 lít dầu. Lần đầu rót ra 1/3 thùng, lần sau rót tiếp 1/4 số dầu CÒN LẠI. Hỏi còn bao nhiêu lít?\n'
            'Bước 1: Lần đầu rót: 36 × 1/3 = 12 (lít).\n'
            'Bước 2: Sau lần đầu còn: 36 − 12 = 24 (lít).\n'
            'Bước 3: Lần sau rót 1/4 của 24 lít: 24 × 1/4 = 6 (lít).\n'
            'Bước 4: Cuối cùng còn: 24 − 6 = 18 (lít).',
            'Lỗi hay sai: Cộng ngay 1/3 + 1/4 = 7/12 khi đề ghi "1/4 số còn lại". Chỉ được cộng trực tiếp hai phân số khi chúng cùng chỉ một toàn thể.'
        ),
    ],
    'G05T02': [
        (
            'Cấu tạo số thập phân & Bảng giá trị hàng',
            'Số thập phân gồm hai phần cách nhau bởi dấu phẩy:\n'
            '• Phần nguyên (bên trái dấu phẩy): hàng đơn vị, chục, trăm, nghìn...\n'
            '• Phần thập phân (bên phải dấu phẩy): hàng phần mười (1/10), phần trăm (1/100), phần nghìn (1/1000)...\n'
            'Quy tắc quan hệ hàng: Mỗi đơn vị của một hàng bằng 10 đơn vị của hàng thấp hơn liền kề và bằng 1/10 đơn vị của hàng cao hơn liền kề.',
            'Ví dụ: Phân tích số 24,307.\n'
            'Bước 1: Phần nguyên là 24 (2 chục và 4 đơn vị).\n'
            'Bước 2: Phần thập phân là 307 phần nghìn gồm: 3 phần mười (0,3), 0 phần trăm và 7 phần nghìn (0,007).\n'
            'Bước 3: Viết tổng: 24,307 = 20 + 4 + 3/10 + 7/1000.\n'
            'Đọc là: Hai mươi tư phẩy ba trăm linh bảy.',
            'Lỗi hay sai: Nhầm chữ số 7 trong 24,307 ở hàng phần trăm vì thấy nó là chữ số thứ hai khác 0 sau dấu phẩy. Chữ số 0 ở hàng phần trăm vẫn giữ chỗ!'
        ),
        (
            'Đổi phân số thập phân & Số thập phân bằng nhau',
            'Quy tắc 1: Phân số có mẫu 10, 100, 1000... đổi ngay sang số thập phân bằng cách đếm số chữ số 0 ở mẫu để đặt dấu phẩy từ phải sang trái trên tử số.\n'
            'Quy tắc 2: Viết thêm hoặc bỏ bớt chữ số 0 ở tận cùng bên phải phần thập phân thì giá trị số thập phân KHÔNG ĐỔI.',
            'Ví dụ: Đổi 3/4 và 7/100 sang số thập phân.\n'
            'Bước 1: Với 3/4, nhân cả tử và mẫu với 25 để có mẫu 100: 3/4 = 75/100 = 0,75.\n'
            'Bước 2: Với 7/100, mẫu có hai chữ số 0 nên phần thập phân có hai chữ số: 7/100 = 0,07.\n'
            'Bước 3: Ta có 0,75 = 0,750 = 0,7500 (nhưng 0,07 khác 0,7).',
            'Lỗi hay sai: Bỏ nhầm chữ số 0 nằm GIỮA dấu phẩy và chữ số khác 0 (viết 0,07 = 0,7 là sai hoàn toàn; 0,7 lớn gấp 10 lần 0,07).'
        ),
        (
            'Viết số đo độ dài, khối lượng dưới dạng số thập phân',
            'Quy tắc đổi đơn vị: Xác định hai đơn vị hơn kém nhau 10, 100 hay 1 000 lần, viết thành hỗn số rồi chuyển sang số thập phân.\n'
            'Mốc hay dùng: 1 m = 10 dm = 100 cm = 1 000 mm; 1 km = 1 000 m; 1 tấn = 1 000 kg; 1 kg = 1 000 g.',
            'Ví dụ: Viết 5 m 6 cm theo đơn vị mét.\n'
            'Bước 1: Biết 1 m = 100 cm nên 6 cm = 6/100 m = 0,06 m.\n'
            'Bước 2: Ghép phần nguyên 5 m với 0,06 m được 5,06 m.\n'
            'Kiểm tra lại: 5,06 × 100 = 506 cm = 5 m 6 cm (đúng).',
            'Lỗi hay sai: Viết 5 m 6 cm = 5,6 m. Nhớ rằng 5,6 m = 5 m 60 cm = 5 m 6 dm, không phải 5 m 6 cm!'
        ),
    ],
    'G05T03': [
        (
            'Quy tắc so sánh hai số thập phân',
            'Bước 1: So sánh phần nguyên trước — số nào có phần nguyên lớn hơn thì lớn hơn.\n'
            'Bước 2: Nếu phần nguyên bằng nhau, so sánh phần thập phân từ TRÁI SANG PHẢI: hàng phần mười trước, rồi đến phần trăm, phần nghìn...\n'
            'Mẹo trực quan: Có thể thêm chữ số 0 vào tận cùng bên phải để hai số có cùng số chữ số phần thập phân rồi so sánh.',
            'Ví dụ: So sánh 4,38 và 4,4.\n'
            'Bước 1: Phần nguyên đều là 4 (bằng nhau).\n'
            'Bước 2: So hàng phần mười: 3 < 4 nên 4,38 < 4,4.\n'
            'Cách kiểm tra bằng thêm 0: 4,4 = 4,40. Vì 38 phần trăm < 40 phần trăm nên 4,38 < 4,40.',
            'Lỗi hay sai: Nghĩ 4,38 > 4,4 vì thấy "38 > 4". Số thập phân không so sánh bằng cách đếm nhiều chữ số hơn.'
        ),
        (
            'Quy tắc làm tròn số thập phân',
            'Muốn làm tròn một số thập phân đến một hàng cho trước (đơn vị, phần mười, phần trăm...):\n'
            '• Nhìn chữ số NGAY BÊN PHẢI hàng cần làm tròn.\n'
            '• Nếu chữ số đó là 0, 1, 2, 3, 4: giữ nguyên chữ số ở hàng làm tròn và bỏ phần sau.\n'
            '• Nếu chữ số đó là 5, 6, 7, 8, 9: cộng thêm 1 vào chữ số ở hàng làm tròn và bỏ phần sau.',
            'Ví dụ: Làm tròn số 6,475 đến hàng phần mười và hàng phần trăm.\n'
            'Bước 1 (đến hàng phần mười): Hàng phần mười là 4, chữ số ngay sau là 7 (≥ 5) → tăng 4 thành 5 → kết quả 6,5.\n'
            'Bước 2 (đến hàng phần trăm): Hàng phần trăm là 7, chữ số ngay sau là 5 (≥ 5) → tăng 7 thành 8 → kết quả 6,48.',
            'Lỗi hay sai: Làm tròn dây chuyền hai lần (làm tròn 6,447 → 6,45 rồi lại làm tròn thành 6,5 khi đề yêu cầu làm tròn trực tiếp đến hàng phần mười — đúng phải là 6,4).'
        ),
        (
            'Tìm số thập phân ở giữa & Xếp thứ tự',
            'Giữa hai số thập phân bất kỳ luôn có vô số số thập phân khác.\n'
            'Cách tìm nhanh: Viết thêm chữ số 0 vào bên phải cả hai số để mở rộng khoảng chia (từ phần mười sang phần trăm, phần nghìn).\n'
            'Khi xếp thứ tự nhiều số, hãy xếp dọc thẳng dấu phẩy để tránh bỏ sót.',
            'Ví dụ: Tìm hai số thập phân nằm giữa 2,3 và 2,4.\n'
            'Bước 1: Viết 2,3 = 2,30 và 2,4 = 2,40.\n'
            'Bước 2: Chọn các số ở giữa 30 và 40 phần trăm, ví dụ 2,31; 2,35; 2,39.\n'
            'Kiểm tra: 2,30 < 2,31 < 2,35 < 2,40 (thỏa mãn).',
            'Lỗi hay sai: Kết luận không có số nào nằm giữa 2,3 và 2,4 vì tưởng giống số tự nhiên liên tiếp.'
        ),
    ],
    'G05T04': [
        (
            'Đặt tính thẳng cột dấu phẩy khi cộng, trừ',
            'Quy tắc vàng: Viết số này dưới số kia sao cho các chữ số cùng một hàng thẳng cột và HAI DẤU PHẨY THẲNG CỘT NHAU.\n'
            'Nếu một số có ít chữ số phần thập phân hơn (hoặc là số tự nhiên), viết thêm dấu phẩy và các chữ số 0 vào bên phải cho đều cột.\n'
            'Thực hiện cộng hoặc trừ như số tự nhiên, sau đó đặt dấu phẩy ở kết quả thẳng cột với các dấu phẩy trên.',
            'Ví dụ: Tính 12 − 4,75.\n'
            'Bước 1: Viết 12 thành 12,00 để thẳng cột với 4,75.\n'
            'Bước 2: Đặt tính: 12,00 − 4,75.\n'
            'Bước 3: Trừ từ phải sang trái có nhớ: 100 − 75 = 25 (nhớ 1 sang 4 thành 5); 12 − 5 = 7.\n'
            'Kết quả: 7,25. Kiểm tra ngược: 7,25 + 4,75 = 12,00 (đúng).',
            'Lỗi hay sai: Đặt số 12 thẳng cột với chữ số 75 ở tận cùng bên phải (tính thành 4,75 − 12 hoặc ra 4,63). Số tự nhiên 12 luôn có dấu phẩy ẩn ở ngay sau số 2 (12,00).'
        ),
        (
            'Tính chất phép cộng & Tính nhanh số thập phân',
            'Phép cộng số thập phân có tính chất giao hoán (a + b = b + a) và kết hợp ((a + b) + c = a + (b + c)).\n'
            'Quy tắc trừ một tổng: a − b − c = a − (b + c).\n'
            'Mẹo tính nhanh: Tìm các cặp có phần thập phân cộng lại tròn 1 (như 0,25 + 0,75 = 1; 0,4 + 0,6 = 1; 0,125 + 0,875 = 1).',
            'Ví dụ: Tính bằng cách thuận tiện: 18,75 − 3,42 − 6,58 + 1,25.\n'
            'Bước 1: Nhóm cặp cộng tròn: (18,75 + 1,25) = 20.\n'
            'Bước 2: Nhóm hai số bị trừ: − (3,42 + 6,58) = − 10.\n'
            'Bước 3: Tính gọn: 20 − 10 = 10.',
            'Lỗi hay sai: Viết 18,75 − 3,42 − 6,58 = 18,75 − (3,42 − 6,58). Khi đưa vào trong ngoặc có dấu trừ đứng trước, phải đổi dấu trừ thành cộng.'
        ),
        (
            'Ước lượng & Kiểm tra kết quả bài toán thực tế',
            'Trước khi tính chính xác, hãy làm tròn phần nguyên để ước lượng đáp án nằm trong khoảng nào.\n'
            'Nếu kết quả lệch gấp 10 lần so với ước lượng, gần như chắc chắn đã đặt lệch dấu phẩy.\n'
            'Luôn thử lại phép trừ bằng phép cộng (Hiệu + Số trừ = Số bị trừ).',
            'Ví dụ: Bình nước có 2,5 lít. Em rót ra cốc thứ nhất 0,45 lít và cốc thứ hai 0,35 lít. Hỏi còn lại mấy lít?\n'
            'Bước 1: Tổng nước đã rót: 0,45 + 0,35 = 0,80 = 0,8 (lít).\n'
            'Bước 2: Lượng nước còn lại: 2,5 − 0,8 = 1,7 (lít).\n'
            'Ước lượng kiểm tra: Gần 2,5 trừ gần 1 còn khoảng 1,5 → 1,7 rất hợp lý.',
            'Lỗi hay sai: Tính 2,5 − 0,8 ra 2,3 hoặc 1,3 vì trừ nhẩm quên mượn 1 từ hàng đơn vị.'
        ),
    ],
    'G05T05': [
        (
            'Quy tắc nhân số thập phân & Nhân nhẩm 10, 100, 0,1',
            'Quy tắc nhân hai số thập phân:\n'
            '• Bước 1: Đặt tính và nhân như hai số tự nhiên (tạm quên dấu phẩy).\n'
            '• Bước 2: Đếm TỔNG số chữ số ở phần thập phân của cả hai thừa số.\n'
            '• Bước 3: Dùng dấu phẩy tách ở tích ra bấy nhiêu chữ số kể từ phải sang trái.\n'
            'Nhân nhẩm nhanh: Nhân với 10, 100, 1000 → dịch dấu phẩy sang PHẢI 1, 2, 3 hàng. Nhân với 0,1; 0,01; 0,001 → dịch dấu phẩy sang TRÁI 1, 2, 3 hàng.',
            'Ví dụ: Tính 2,35 × 1,4.\n'
            'Bước 1: Nhân như số tự nhiên: 235 × 14 = 235 × 10 + 235 × 4 = 2 350 + 940 = 3 290.\n'
            'Bước 2: Đếm phần thập phân: 2,35 có 2 chữ số; 1,4 có 1 chữ số → tổng cộng 3 chữ số.\n'
            'Bước 3: Tách 3 chữ số từ phải sang trái ở 3 290 → được 3,290 = 3,29.\n'
            'Ước lượng kiểm tra: 2,35 × 1,4 gần 2,5 × 1,4 = 3,5 → 3,29 hợp lý.',
            'Lỗi hay sai: Chỉ lấy số chữ số thập phân của thừa số lớn hơn (tách 2 chữ số ra 32,9) hoặc quên chữ số 0 ở tận cùng khi đếm bước tách dấu phẩy.'
        ),
        (
            'Chia số thập phân cho số tự nhiên & Chia cho số thập phân',
            'Trường hợp 1 (Chia cho số tự nhiên): Chia phần nguyên trước; trước khi lấy chữ số đầu tiên của phần thập phân để chia, đặt dấu phẩy vào thương rồi chia tiếp.\n'
            'Trường hợp 2 (Chia cho số thập phân — Quy tắc cốt lõi): Đếm xem số chia có bao nhiêu chữ số phần thập phân, rồi nhân CẢ SỐ BỊ CHIA VÀ SỐ CHIA với 10, 100, 1000... (dịch dấu phẩy sang phải cùng số hàng) để số chia thành số tự nhiên, sau đó chia bình thường.\n'
            'Nhớ: Chia cho 0,5 bằng nhân 2; chia cho 0,25 bằng nhân 4; chia cho 0,1 bằng nhân 10.',
            'Ví dụ: Có 4,5 lít nước chia đều vào các chai 0,75 lít. Được bao nhiêu chai?\n'
            'Bước 1: Lập phép chia 4,5 : 0,75.\n'
            'Bước 2: Số chia 0,75 có 2 chữ số thập phân → nhân cả hai số với 100 (dịch dấu phẩy sang phải 2 hàng): 4,5 → 450; 0,75 → 75.\n'
            'Bước 3: Chia số tự nhiên: 450 : 75 = 6 (chai).\n'
            'Kiểm tra ngược: 6 × 0,75 = 4,5 lít (chính xác!).',
            'Lỗi hay sai: Chỉ dịch dấu phẩy ở số chia mà quên dịch ở số bị chia (hoặc dịch không đều số hàng), khiến thương bị sai lệch gấp 10 hoặc 100 lần.'
        ),
        (
            'Tìm số dư của phép chia số thập phân & Tính thuận tiện',
            'Trong phép chia số thập phân dừng ở một hàng của thương, muốn tìm SỐ DƯ thật phải gióng thẳng dấu phẩy của số bị chia ban đầu xuống hàng số dư.\n'
            'Tính chất phân phối rất hay ra thi: a × b + a × c = a × (b + c); chú ý nếu đứng một mình thì a = a × 1.',
            'Ví dụ: Tính nhanh 3,7 × 6,4 + 3,7 × 2,6 + 3,7.\n'
            'Bước 1: Viết 3,7 cuối cùng thành 3,7 × 1 để thấy thừa số chung là 3,7.\n'
            'Bước 2: Đặt thừa số chung: 3,7 × (6,4 + 2,6 + 1).\n'
            'Bước 3: Tính trong ngoặc: 6,4 + 2,6 + 1 = 10.\n'
            'Bước 4: Nhân nhẩm: 3,7 × 10 = 37.',
            'Lỗi hay sai: Quên cộng thêm 1 khi đặt thừa số chung cho số hạng đứng một mình (viết thành 3,7 × (6,4 + 2,6) là mất hẳn một lần 3,7).'
        ),
    ],
    'G05T06': [
        (
            'Bảng đơn vị diện tích & Héc-ta (ha)',
            'Thứ tự từ lớn đến bé: km² → ha (hm²) → dam² → m² → dm² → cm² → mm².\n'
            'Quy tắc bậc 100: Hai đơn vị đo diện tích liền kề hơn kém nhau 100 lần (đổi xuôi nhân 100, đổi ngược chia 100).\n'
            'Mốc đặc biệt cần thuộc lòng: 1 ha = 10 000 m²; 1 km² = 100 ha = 1 000 000 m².',
            'Ví dụ: Đổi 2,35 ha ra m² và 450 cm² ra dm².\n'
            'Bước 1: 1 ha = 10 000 m² → 2,35 ha = 2,35 × 10 000 = 23 500 m².\n'
            'Bước 2: 1 dm² = 100 cm² → 450 cm² = 450 : 100 = 4,5 dm².',
            'Lỗi hay sai: Dùng hệ số 10 như đơn vị độ dài (viết 1 m² = 10 dm² là sai; đúng phải là 1 m² = 10 dm × 10 dm = 100 dm²).'
        ),
        (
            'Bảng đơn vị thể tích & Liên hệ với Lít',
            'Thứ tự: m³ → dm³ → cm³.\n'
            'Quy tắc bậc 1 000: Hai đơn vị đo thể tích liền kề hơn kém nhau 1 000 lần vì 1 m³ = 10 dm × 10 dm × 10 dm = 1 000 dm³.\n'
            'Liên hệ dung tích cực kỳ quan trọng: 1 dm³ = 1 lít; 1 cm³ = 1 ml; 1 m³ = 1 000 lít.',
            'Ví dụ: Một bể nước chứa 1,8 m³ nước. Hỏi trong bể có bao nhiêu lít nước?\n'
            'Bước 1: Đổi m³ sang dm³ bằng cách nhân 1 000: 1,8 m³ = 1 800 dm³.\n'
            'Bước 2: Vì 1 dm³ = 1 lít nên bể chứa 1 800 lít nước.',
            'Lỗi hay sai: Nhầm 1 m³ = 100 dm³ (nhầm với diện tích) hoặc nhầm 1 m³ = 1 lít.'
        ),
        (
            'Đổi hỗn hợp hai đơn vị sang số thập phân',
            'Cách làm chắc ăn nhất:\n'
            '• Bước 1: Giữ nguyên đơn vị lớn làm phần nguyên.\n'
            '• Bước 2: Chia đơn vị bé cho hệ số bậc (100 với diện tích, 1 000 với thể tích) để viết phần thập phân.\n'
            '• Lưu ý: Phần thập phân của mỗi bậc diện tích chiếm 2 chữ số, mỗi bậc thể tích chiếm 3 chữ số.',
            'Ví dụ: Viết 3 m³ 45 dm³ theo đơn vị m³.\n'
            'Bước 1: 45 dm³ = 45/1000 m³ = 0,045 m³ (chiếm đủ 3 chữ số thập phân).\n'
            'Bước 2: Cộng với 3 m³ được 3,045 m³.\n'
            'Kiểm tra ngược: 3,045 × 1 000 = 3 045 dm³ = 3 m³ 45 dm³ (đúng).',
            'Lỗi hay sai: Viết 3 m³ 45 dm³ = 3,45 m³ (thiếu số 0 ở hàng phần mười; 3,45 m³ thực chất là 3 m³ 450 dm³).'
        ),
    ],
    'G05T07': [
        (
            'Ý nghĩa tỉ số & Bài toán Tổng – Tỉ',
            'Tỉ số của a và b (b ≠ 0) là a : b hay a/b — cho biết lượng a gấp mấy lần (hoặc bằng mấy phần) lượng b.\n'
            'Quy trình giải bài toán Tổng – Tỉ:\n'
            '• Bước 1: Vẽ sơ đồ đoạn thẳng biểu diễn số phần bằng nhau.\n'
            '• Bước 2: Tính tổng số phần bằng nhau.\n'
            '• Bước 3: Tìm giá trị 1 phần = Tổng : Tổng số phần.\n'
            '• Bước 4: Nhân giá trị 1 phần với số phần của từng đại lượng.',
            'Ví dụ: Tổng hai số là 60, tỉ số hai số là 2/3. Tìm hai số.\n'
            'Bước 1: Số bé 2 phần, số lớn 3 phần.\n'
            'Bước 2: Tổng số phần bằng nhau: 2 + 3 = 5 (phần).\n'
            'Bước 3: Giá trị 1 phần: 60 : 5 = 12.\n'
            'Bước 4: Số bé = 12 × 2 = 24; Số lớn = 12 × 3 = 36.\n'
            'Kiểm tra: 24 + 36 = 60 và 24/36 = 2/3 (đúng).',
            'Lỗi hay sai: Lấy luôn 60 × 2/3 = 40 làm số bé. Nhớ rằng 2/3 là tỉ số giữa hai số, không phải 2/3 của tổng!'
        ),
        (
            'Bài toán Hiệu – Tỉ & Tỉ số ẩn',
            'Quy trình giải bài toán Hiệu – Tỉ:\n'
            '• Bước 1: Vẽ sơ đồ đoạn thẳng.\n'
            '• Bước 2: Tính hiệu số phần bằng nhau = Số phần lớn − Số phần bé.\n'
            '• Bước 3: Giá trị 1 phần = Hiệu : Hiệu số phần.\n'
            '• Bước 4: Tính từng số rồi kiểm tra lại cả hiệu và tỉ số.\n'
            'Lưu ý hay gặp: Đề cho "nửa chu vi" là Tổng (dài + rộng), còn "tuổi mẹ hơn tuổi con" là Hiệu không đổi theo thời gian.',
            'Ví dụ: Mẹ hơn con 28 tuổi. Hiện nay tuổi con bằng 1/5 tuổi mẹ. Tính tuổi mỗi người.\n'
            'Bước 1: Con 1 phần, mẹ 5 phần.\n'
            'Bước 2: Hiệu số phần: 5 − 1 = 4 (phần).\n'
            'Bước 3: Tuổi con (1 phần): 28 : 4 = 7 (tuổi).\n'
            'Bước 4: Tuổi mẹ: 7 × 5 = 35 (tuổi). Kiểm tra: 35 − 7 = 28 (đúng).',
            'Lỗi hay sai: Chia hiệu cho tổng số phần (28 : 6) hoặc lấy cả chu vi hình chữ nhật làm tổng dài và rộng mà quên chia 2.'
        ),
        (
            'Tỉ số không đổi & Biến đổi tỉ số',
            'Nhiều bài nâng cao lớp 5 thay đổi một hoặc hai đại lượng:\n'
            '• Nếu chuyển qua lại giữa hai nhóm: TỔNG không đổi.\n'
            '• Nếu cùng thêm hoặc cùng bớt một lượng như nhau (ví dụ tăng tuổi): HIỆU không đổi.\n'
            '• Nếu chỉ thêm/bớt một nhóm: nhóm còn lại KHÔNG ĐỔI — hãy quy đồng số phần của nhóm không đổi để so sánh.',
            'Ví dụ: Hai ngăn sách có tổng 80 quyển. Chuyển 5 quyển từ ngăn trên xuống ngăn dưới thì ngăn trên bằng 3/5 ngăn dưới. Tìm số sách ban đầu ngăn trên.\n'
            'Bước 1: Chuyển qua lại nên tổng vẫn là 80 quyển.\n'
            'Bước 2: Sau khi chuyển, tổng số phần: 3 + 5 = 8 (phần).\n'
            'Bước 3: Ngăn trên sau chuyển: 80 : 8 × 3 = 30 (quyển).\n'
            'Bước 4: Ngăn trên ban đầu: 30 + 5 = 35 (quyển).',
            'Lỗi hay sai: Quên trả lại 5 quyển ở bước cuối nên ghi đáp số là số sách sau khi chuyển (30) thay vì ban đầu (35).'
        ),
    ],
    'G05T08': [
        (
            'Khái niệm Tỉ số phần trăm & Ba dạng cơ bản',
            'Phần trăm (%) là phân số có mẫu số bằng 100: p% = p/100.\n'
            'Ba dạng bài cốt lõi phải phân biệt rõ:\n'
            '• Dạng 1 (Tìm tỉ số phần trăm của a và b): (a : b) × 100 rồi viết thêm ký hiệu %.\n'
            '• Dạng 2 (Tìm p% của số A): A × p : 100.\n'
            '• Dạng 3 (Tìm số A khi biết p% của nó là B): B : p × 100 (hoặc B : p%).',
            'Ví dụ Dạng 3: Một lớp có 12 bạn nữ, chiếm 40% cả lớp. Hỏi cả lớp có bao nhiêu học sinh?\n'
            'Bước 1: Xác định 40% của cả lớp ứng với 12 bạn.\n'
            'Bước 2: Tìm 1% cả lớp: 12 : 40 = 0,3.\n'
            'Bước 3: Tìm 100% cả lớp: 0,3 × 100 = 30 (học sinh).\n'
            'Kiểm tra ngược: 40% của 30 là 30 × 40 : 100 = 12 (đúng).',
            'Lỗi hay sai: Nhầm Dạng 3 thành Dạng 2 (lấy 12 × 40 : 100 = 4,8 bạn — vô lý vì cả lớp phải lớn hơn số bạn nữ!).'
        ),
        (
            'Bài toán Tăng giá, Giảm giá & Lãi suất',
            'Quy ước gốc ban đầu luôn là 100%:\n'
            '• Tăng thêm p% → giá trị mới bằng (100% + p%) của giá trị cũ.\n'
            '• Giảm đi p% → giá trị mới bằng (100% − p%) của giá trị cũ.\n'
            'Chú ý: Nếu biết giá SAU KHI GIẢM p%, muốn tìm giá gốc phải lấy giá mới chia cho (100% − p%).',
            'Ví dụ: Chiếc cặp giảm 20% còn 240 000 đồng. Hỏi giá ban đầu bao nhiêu?\n'
            'Bước 1: Giá sau giảm ứng với: 100% − 20% = 80% giá gốc.\n'
            'Bước 2: Giá gốc ban đầu: 240 000 : 80 × 100 = 300 000 (đồng).\n'
            'Kiểm tra: Giảm 20% của 300 000 là giảm 60 000 → còn 240 000 đồng (đúng).',
            'Lỗi hay sai: Lấy 240 000 cộng thêm 20% của 240 000 (= 288 000 đ). Phần trăm giảm 20% tính trên giá gốc, không phải trên giá đã giảm.'
        ),
        (
            'Tăng giảm liên tiếp & Bài toán nồng độ/nước',
            'Khi tăng p% rồi lại giảm p%, kết quả KHÔNG quay về ban đầu vì lần sau tính phần trăm trên một gốc mới.\n'
            'Với bài toán hạt tươi/hạt khô hay dung dịch muối: xác định lượng KHÔNG ĐỔI (lượng chất khô hoặc lượng muối nguyên chất) để làm cầu nối.',
            'Ví dụ: Giá một món hàng là 100 000 đ, tăng 10% rồi sau đó giảm 10%. Hỏi giá cuối cùng là bao nhiêu?\n'
            'Bước 1: Sau khi tăng 10%: 100 000 × 110% = 110 000 (đồng).\n'
            'Bước 2: Giảm 10% của 110 000 đ (giảm 11 000 đ): 110 000 × 90% = 99 000 (đồng).\n'
            'Kết luận: Giá cuối cùng giảm 1% so với ban đầu (99 000 đ < 100 000 đ).',
            'Lỗi hay sai: Nghĩ tăng 10% rồi giảm 10% thì hòa vốn 100 000 đ.'
        ),
    ],
    'G05T09': [
        (
            'Đáy, đường cao và công thức diện tích tam giác',
            'Mỗi tam giác có 3 cạnh đáy và 3 đường cao tương ứng.\n'
            'Đường cao là đoạn thẳng hạ từ một đỉnh VUÔNG GÓC xuống cạnh đáy đối diện (hoặc đường thẳng kéo dài của cạnh đáy đó với tam giác tù).\n'
            'Công thức cốt lõi: S = (a × h) : 2\n'
            '(Trong đó a là độ dài đáy, h là chiều cao tương ứng — CÙNG ĐƠN VỊ ĐO).\n'
            'Vì sao phải chia 2? Vì ghép 2 tam giác bằng nhau sẽ tạo thành một hình bình hành có diện tích a × h.',
            'Ví dụ: Tính diện tích tam giác có đáy a = 12 cm và chiều cao h = 7 cm.\n'
            'Bước 1: Kiểm tra đơn vị: đều là cm (cùng đơn vị).\n'
            'Bước 2: Áp dụng công thức: S = (12 × 7) : 2 = 84 : 2 = 42 (cm²).\n'
            'Trường hợp tam giác vuông: Hai cạnh góc vuông chính là đáy và chiều cao tương ứng.',
            'Lỗi hay sai: Quên chia 2 trong công thức, hoặc lấy nhầm cạnh bên nghiêng làm chiều cao khi nó không vuông góc với đáy.'
        ),
        (
            'Tìm đáy hoặc chiều cao khi biết diện tích',
            'Từ công thức S = (a × h) : 2, nhân hai vế với 2 ta có a × h = S × 2.\n'
            '• Muốn tìm đáy a: a = (S × 2) : h.\n'
            '• Muốn tìm chiều cao h: h = (S × 2) : a.\n'
            'Mẹo nhớ: Thấy diện tích tam giác muốn tìm cạnh/cao thì PHẢI NHÂN ĐÔI DIỆN TÍCH TRƯỚC rồi mới chia.',
            'Ví dụ: Một tam giác có diện tích 45 cm² và đáy dài 15 cm. Tính chiều cao tương ứng.\n'
            'Bước 1: Nhân đôi diện tích: 45 × 2 = 90.\n'
            'Bước 2: Chia cho độ dài đáy: h = 90 : 15 = 6 (cm).\n'
            'Kiểm tra ngược: S = (15 × 6) : 2 = 45 cm² (đúng).',
            'Lỗi hay sai: Lấy thẳng 45 : 15 = 3 cm (quên nhân 2 với diện tích).'
        ),
        (
            'Tỉ số diện tích tam giác (chung chiều cao hoặc chung đáy)',
            'Tính chất vàng trong đề nâng cao & thi vào lớp 6:\n'
            '• Hai tam giác có CHUNG CHIỀU CAO: tỉ số diện tích bằng tỉ số hai cạnh đáy.\n'
            '• Hai tam giác có CHUNG ĐÁY: tỉ số diện tích bằng tỉ số hai chiều cao.\n'
            'Đặc biệt: Đường trung tuyến (nối đỉnh với trung điểm cạnh đối diện) chia tam giác thành hai tam giác nhỏ có diện tích BẰNG NHAU.',
            'Ví dụ: Cho tam giác ABC có diện tích 36 cm². Lấy điểm M trên BC sao cho BM = 1/3 BC. Tính diện tích tam giác ABM.\n'
            'Bước 1: Xét hai tam giác ABM và ABC: chúng có chung đường cao hạ từ đỉnh A xuống đáy BC.\n'
            'Bước 2: Vì đáy BM = 1/3 BC nên S(ABM) = 1/3 × S(ABC).\n'
            'Bước 3: S(ABM) = 36 × 1/3 = 12 (cm²).',
            'Lỗi hay sai: Nhầm tỉ số đáy thành tỉ số cạnh bên khi hai tam giác không có chung chiều cao.'
        ),
    ],
    'G05T10': [
        (
            'Nhận diện hình thang & Công thức diện tích',
            'Hình thang là tứ giác có một cặp cạnh đối SONG SONG — gọi là đáy bé (a) và đáy lớn (b).\n'
            'Chiều cao (h) là đoạn thẳng vuông góc giữa hai đáy song song (với hình thang vuông, cạnh bên vuông góc với hai đáy chính là chiều cao).\n'
            'Công thức diện tích: S = (a + b) × h : 2\n'
            '(Tổng độ dài hai đáy nhân chiều cao, cùng đơn vị đo, rồi chia cho 2).',
            'Ví dụ: Hình thang có đáy lớn 14 cm, đáy bé 10 cm, chiều cao 6 cm. Tính diện tích.\n'
            'Bước 1: Tính tổng hai đáy: 14 + 10 = 24 (cm).\n'
            'Bước 2: Nhân với chiều cao rồi chia 2: S = 24 × 6 : 2 = 72 (cm²).\n'
            'Cách hiểu khác: Trung bình cộng hai đáy là (14 + 10) : 2 = 12 cm; S = 12 × 6 = 72 cm².',
            'Lỗi hay sai: Cộng nhầm một cạnh đáy với một cạnh bên, hoặc quên đặt dấu ngoặc (a + b) khi bấm/viết phép tính.'
        ),
        (
            'Tìm chiều cao và tìm hai đáy khi biết diện tích',
            'Từ S = (a + b) × h : 2 ta suy ra (a + b) × h = S × 2.\n'
            '• Tìm chiều cao: h = (S × 2) : (a + b).\n'
            '• Tìm tổng hai đáy: a + b = (S × 2) : h.\n'
            'Khi biết tổng hai đáy và thêm dữ kiện "đáy lớn hơn đáy bé" hoặc "đáy bé bằng 2/3 đáy lớn", ta đưa ngay về bài toán Tổng – Hiệu hoặc Tổng – Tỉ.',
            'Ví dụ: Hình thang có diện tích 60 m², chiều cao 5 m, đáy lớn hơn đáy bé 4 m. Tìm độ dài mỗi đáy.\n'
            'Bước 1: Tổng hai đáy: (60 × 2) : 5 = 24 (m).\n'
            'Bước 2: Giải Tổng – Hiệu (tổng 24, hiệu 4): Đáy lớn = (24 + 4) : 2 = 14 (m); Đáy bé = 14 − 4 = 10 (m).\n'
            'Kiểm tra: (14 + 10) × 5 : 2 = 60 m² (đúng).',
            'Lỗi hay sai: Quên nhân đôi diện tích trước khi chia cho chiều cao (tính tổng hai đáy thành 60 : 5 = 12 m).'
        ),
        (
            'Mở rộng đáy hình thang & Bài toán tăng diện tích',
            'Khi kéo dài đáy lớn (hoặc đáy bé) thêm một đoạn m mà giữ nguyên chiều cao h, phần diện tích tăng thêm chính là một TAM GIÁC có đáy m và chiều cao h.\n'
            'Nhờ đó ta tìm ngay được chiều cao h của hình thang: h = (S_tăng × 2) : m.',
            'Ví dụ: Một thửa ruộng hình thang có tổng hai đáy là 30 m. Nếu kéo dài đáy lớn thêm 4 m thì diện tích tăng thêm 16 m². Tính diện tích ban đầu.\n'
            'Bước 1: Phần tăng thêm là tam giác đáy 4 m, diện tích 16 m² → chiều cao h = (16 × 2) : 4 = 8 (m).\n'
            'Bước 2: Diện tích hình thang ban đầu: S = 30 × 8 : 2 = 120 (m²).',
            'Lỗi hay sai: Chia 16 cho 4 ra chiều cao 4 m (tưởng phần tăng thêm là hình chữ nhật thay vì hình tam giác).'
        ),
    ],
    'G05T11': [
        (
            'Tâm, bán kính, đường kính & Chu vi hình tròn',
            'Đường tròn tâm O gồm các điểm cách đều O một khoảng bằng bán kính r.\n'
            'Đường kính d đi qua tâm O và dài gấp đôi bán kính: d = 2 × r (hay r = d : 2).\n'
            'Công thức Chu vi (độ dài đường bao quanh hình tròn):\n'
            '• C = d × 3,14\n'
            '• C = r × 2 × 3,14\n'
            '(Tìm ngược đường kính: d = C : 3,14; bán kính: r = C : 3,14 : 2).',
            'Ví dụ: Bánh xe đạp có bán kính r = 30 cm. Hỏi bánh xe lăn 1 vòng đi được bao nhiêu cm?\n'
            'Bước 1: 1 vòng lăn chính là chu vi hình tròn.\n'
            'Bước 2: C = 30 × 2 × 3,14 = 60 × 3,14 = 188,4 (cm).\n'
            'Nếu bánh xe lăn 10 vòng thì đi được: 188,4 × 10 = 1 884 cm = 18,84 m.',
            'Lỗi hay sai: Dùng bán kính nhân thẳng 3,14 (quên nhân 2) khi tính chu vi, hoặc dùng công thức diện tích để tính quãng đường bánh xe lăn.'
        ),
        (
            'Công thức Diện tích hình tròn',
            'Công thức Diện tích hình tròn bán kính r:\n'
            '• S = r × r × 3,14\n'
            'Nếu đề bài cho ĐƯỜNG KÍNH d, bắt buộc phải chia 2 để tìm bán kính r = d : 2 trước khi áp dụng công thức.\n'
            'Nếu biết diện tích S, muốn tìm bán kính ta tính r × r = S : 3,14 rồi tìm số r sao cho r × r bằng kết quả đó.',
            'Ví dụ: Tính diện tích mặt bàn hình tròn có đường kính d = 1,2 m.\n'
            'Bước 1: Tìm bán kính: r = 1,2 : 2 = 0,6 (m).\n'
            'Bước 2: Tính diện tích: S = 0,6 × 0,6 × 3,14 = 0,36 × 3,14 = 1,1304 (m²).',
            'Lỗi hay sai: Thay thẳng đường kính vào công thức (1,2 × 1,2 × 3,14) làm kết quả lớn gấp 4 lần, hoặc tính r × 2 × 3,14 thay vì r × r × 3,14.'
        ),
        (
            'Hình bán nguyệt, hình vành khăn & Tỉ lệ bán kính',
            'Mẹo nâng cao hay gặp:\n'
            '• Chu vi NỬA hình tròn (hình bán nguyệt) = (nửa chu vi đường tròn) + đường kính = r × 3,14 + 2 × r.\n'
            '• Diện tích hình vành khăn (giữa hai hình tròn đồng tâm bán kính R và r): S = (R × R − r × r) × 3,14.\n'
            '• Nếu bán kính tăng gấp k lần thì Chu vi tăng k lần, còn Diện tích tăng k × k lần.',
            'Ví dụ: Nếu tăng bán kính hình tròn gấp 3 lần thì diện tích tăng gấp mấy lần?\n'
            'Bước 1: Bán kính mới là 3 × r.\n'
            'Bước 2: Diện tích mới = (3 × r) × (3 × r) × 3,14 = 9 × (r × r × 3,14).\n'
            'Kết luận: Diện tích tăng gấp 9 lần (chứ không phải 3 lần).',
            'Lỗi hay sai: Tính chu vi nửa hình tròn bằng C : 2 mà quên cộng thêm đoạn đường kính khép kín ở dưới.'
        ),
    ],
    'G05T12': [
        (
            'Hình hộp chữ nhật: Diện tích xung quanh & Toàn phần',
            'Hình hộp chữ nhật có 6 mặt (gồm 2 mặt đáy và 4 mặt bên), 8 đỉnh, 12 cạnh với 3 kích thước: dài (a), rộng (b), cao (c) — phải đổi về CÙNG ĐƠN VỊ.\n'
            '• Diện tích xung quanh (4 mặt bên): Sxq = (a + b) × 2 × c (Chu vi đáy × chiều cao).\n'
            '• Diện tích toàn phần (6 mặt): Stp = Sxq + 2 × (a × b).\n'
            'Lưu ý thực tế: Bể cá không nắp hoặc quét sơn 4 tường + trần nhà chỉ tính 1 mặt đáy!',
            'Ví dụ: Làm một cái bể kính KHÔNG NẮP dài 8 dm, rộng 5 dm, cao 4 dm. Tính diện tích kính cần dùng.\n'
            'Bước 1: Diện tích xung quanh (4 mặt bên): (8 + 5) × 2 × 4 = 104 (dm²).\n'
            'Bước 2: Diện tích 1 mặt đáy: 8 × 5 = 40 (dm²).\n'
            'Bước 3: Tổng diện tích kính: 104 + 40 = 144 (dm²).',
            'Lỗi hay sai: Cộng cả 2 mặt đáy dù đề ghi "không nắp", hoặc quên nhân 2 trong chu vi đáy (a + b) × 2.'
        ),
        (
            'Hình lập phương & Công thức Thể tích',
            'Hình lập phương là hình hộp chữ nhật đặc biệt có 6 mặt là 6 hình vuông bằng nhau cạnh a:\n'
            '• Sxq = a × a × 4;   Stp = a × a × 6.\n'
            '• Thể tích hình lập phương: V = a × a × a.\n'
            '• Thể tích hình hộp chữ nhật: V = a × b × c (dài × rộng × cao, cùng đơn vị đo).',
            'Ví dụ: Bể nước hình hộp chữ nhật dài 1,5 m, rộng 1 m, cao 0,8 m. Bể chứa đầy được bao nhiêu lít nước?\n'
            'Bước 1: Thể tích bể: V = 1,5 × 1 × 0,8 = 1,2 (m³).\n'
            'Bước 2: Đổi sang dm³ (= lít): 1,2 m³ = 1 200 dm³ = 1 200 lít.',
            'Lỗi hay sai: Tính thể tích hình lập phương cạnh 4 cm thành 4 × 3 = 12 cm³ thay vì 4 × 4 × 4 = 64 cm³.'
        ),
        (
            'Mực nước trong bể & Thả vật chìm vào nước',
            'Khi nước trong bể cao h_nước (nhỏ hơn chiều cao bể):\n'
            '• Thể tích nước = diện tích đáy × chiều cao mực nước = (a × b) × h_nước.\n'
            '• Chiều cao mực nước = Thể tích nước : (a × b).\n'
            'Khi thả chìm hoàn toàn một hòn đá vào bể (nước không tràn): Thể tích hòn đá = Diện tích đáy × phần chiều cao nước dâng thêm.',
            'Ví dụ: Bể dài 5 dm, rộng 4 dm. Thả chìm một khối đá thì mực nước dâng thêm 0,5 dm. Tính thể tích khối đá.\n'
            'Bước 1: Diện tích đáy bể: 5 × 4 = 20 (dm²).\n'
            'Bước 2: Thể tích khối đá bằng thể tích phần nước dâng lên: 20 × 0,5 = 10 (dm³).',
            'Lỗi hay sai: Lấy chiều cao cả bể thay cho phần nước dâng thêm, hoặc quên đổi cm và dm về cùng đơn vị.'
        ),
    ],
    'G05T13': [
        (
            'Đổi đơn vị thời gian & Ba công thức chuyển động đều',
            'Đổi thời gian sang số thập phân (1 giờ = 60 phút): Muốn đổi phút ra giờ thì CHIA CHO 60 (ví dụ: 15 phút = 0,25 giờ; 30 phút = 0,5 giờ; 45 phút = 0,75 giờ; 1 giờ 12 phút = 1,2 giờ).\n'
            'Bộ ba công thức cốt lõi (phải khớp đơn vị km/giờ với km và giờ, hoặc m/giây với m và giây):\n'
            '• Quãng đường: s = v × t\n'
            '• Vận tốc: v = s : t\n'
            '• Thời gian: t = s : v',
            'Ví dụ: Một ô tô đi với vận tốc 54 km/giờ trong 1 giờ 20 phút. Tính quãng đường đi được.\n'
            'Bước 1: Đổi 1 giờ 20 phút = 1 + 20/60 = 4/3 giờ (giữ phân số để không bị số thập phân vô hạn!).\n'
            'Bước 2: Quãng đường s = 54 × 4/3 = 72 (km).',
            'Lỗi hay sai: Đổi 1 giờ 30 phút = 1,3 giờ (sai! Phải là 1,5 giờ vì 30/60 = 0,5). Khi gặp 20 phút hay 40 phút nên giữ dạng phân số 1/3, 2/3 giờ để tính chính xác.'
        ),
        (
            'Chuyển động ngược chiều (gặp nhau) & Cùng chiều (đuổi kịp)',
            'Hai xe xuất phát CÙNG LÚC cách nhau quãng đường s, vận tốc v1 và v2:\n'
            '• Đi ngược chiều gặp nhau: Tổng vận tốc = v1 + v2 → Thời gian gặp nhau: t = s : (v1 + v2).\n'
            '• Đi cùng chiều đuổi kịp (v1 > v2): Hiệu vận tốc = v1 − v2 → Thời gian đuổi kịp: t = s : (v1 − v2).\n'
            'Nếu một xe xuất phát TRƯỚC: hãy tính quãng đường xe đó đi trước để tìm khoảng cách giữa hai xe tại thời điểm xe thứ hai bắt đầu đi.',
            'Ví dụ: Hai thành phố A, B cách nhau 180 km. Lúc 7 giờ, xe máy đi từ A với vận tốc 40 km/giờ và ô tô đi từ B ngược chiều với vận tốc 50 km/giờ. Hỏi hai xe gặp nhau lúc mấy giờ?\n'
            'Bước 1: Tổng vận tốc hai xe: 40 + 50 = 90 (km/giờ).\n'
            'Bước 2: Thời gian để hai xe gặp nhau: 180 : 90 = 2 (giờ).\n'
            'Bước 3: Thời điểm gặp nhau: 7 giờ + 2 giờ = 9 giờ.',
            'Lỗi hay sai: Quên cộng vào giờ xuất phát (trả lời 2 giờ thay vì 9 giờ), hoặc lấy khoảng cách chia cho hiệu vận tốc khi hai xe đi ngược chiều.'
        ),
        (
            'Chuyển động trên dòng nước & Vận tốc trung bình',
            'Trên dòng nước có vận tốc dòng nước là v_nước:\n'
            '• v_xuôi = v_thuyền + v_nước\n'
            '• v_ngược = v_thuyền − v_nước\n'
            '• Suy ra: v_nước = (v_xuôi − v_ngược) : 2 và v_thuyền = (v_xuôi + v_ngược) : 2.\n'
            'Vận tốc trung bình cả hành trình = (Tổng quãng đường) : (Tổng thời gian) — KHÔNG phải trung bình cộng hai vận tốc!',
            'Ví dụ: Ca nô xuôi dòng với vận tốc 28 km/giờ và ngược dòng với vận tốc 20 km/giờ. Tìm vận tốc dòng nước.\n'
            'Bước 1: Hiệu vận tốc xuôi và ngược gấp 2 lần vận tốc dòng nước: 28 − 20 = 8 (km/giờ).\n'
            'Bước 2: Vận tốc dòng nước: 8 : 2 = 4 (km/giờ). Vận tốc thực của ca nô: 20 + 4 = 24 (km/giờ).',
            'Lỗi hay sai: Lấy v_xuôi − v_ngược làm luôn vận tốc dòng nước (quên chia 2), hoặc tính vận tốc trung bình bằng (v1 + v2) : 2.'
        ),
    ],
    'G05T14': [
        (
            'Đọc biểu đồ hình quạt tròn & Biểu đồ cột',
            'Biểu đồ hình quạt tròn biểu diễn tổng thể bằng 100% (cả hình tròn):\n'
            '• Tổng phần trăm của tất cả các quạt luôn bằng 100%.\n'
            '• Muốn tìm số lượng của một nhóm: lấy Tổng số lượng × tỉ lệ % của nhóm đó : 100.\n'
            '• Muốn tìm tổng khi biết một nhóm: lấy Số lượng nhóm đó : tỉ lệ % × 100.',
            'Ví dụ: Khảo sát 200 học sinh khối 5 về môn thể thao yêu thích: Bóng đá 45%, Bơi lội 30%, Cầu lông 25%. Tính số bạn thích Bơi lội.\n'
            'Bước 1: Kiểm tra tổng %: 45% + 30% + 25% = 100% (hợp lệ).\n'
            'Bước 2: Số bạn thích Bơi lội: 200 × 30 : 100 = 60 (bạn).',
            'Lỗi hay sai: Đoán tỉ lệ phần trăm bằng mắt khi biểu đồ không ghi số, hoặc không kiểm tra tổng các nhóm có đúng 100% chưa.'
        ),
        (
            'Tỉ số lần lặp lại của một sự kiện',
            'Khi thực hiện một thí nghiệm lặp lại n lần (tung đồng xu, gieo xúc xắc, rút thẻ có hoàn lại) và sự kiện A xảy ra k lần:\n'
            '• Tỉ số mô tả số lần lặp lại của A là k/n (có thể viết dưới dạng phân số tối giản hoặc phần trăm).\n'
            'Tỉ số này chỉ mô tả KẾT QUẢ ĐÃ XẢY RA trong n lần thử đó.',
            'Ví dụ: Nam tung đồng xu 20 lần, thấy mặt Sấp xuất hiện 12 lần.\n'
            'Bước 1: Số lần xuất hiện mặt Ngửa là 20 − 12 = 8 (lần).\n'
            'Bước 2: Tỉ số lần xuất hiện mặt Sấp là 12/20 = 3/5 (hay 60%).\n'
            'Bước 3: Tỉ số lần xuất hiện mặt Ngửa là 8/20 = 2/5 (hay 40%).',
            'Lỗi hay sai: Lấy số lần mặt Sấp chia cho số lần mặt Ngửa (12/8) thay vì chia cho TỔNG số lần tung (20).'
        ),
        (
            'Phân biệt kết quả quan sát và dự đoán tương lai',
            'Nếu đồng xu hoặc xúc xắc cân đối, mỗi lần tung độc lập với các lần trước.\n'
            'Dù vừa tung ra 4 lần Sấp liên tiếp, ở lần thứ 5 mặt Sấp và mặt Ngửa vẫn đều CÓ THỂ xảy ra (không bắt buộc phải ra Ngửa để "bù").\n'
            'Chỉ có "chắc chắn" khi mọi khả năng đều thỏa mãn và "không thể" khi không có khả năng nào thỏa mãn.',
            'Ví dụ: Trong túi có 3 bi đỏ và 1 bi xanh. Rút ngẫu nhiên 1 bi không nhìn.\n'
            'Bước 1: Liệt kê các màu có trong túi: Đỏ và Xanh.\n'
            'Bước 2: "Rút được bi vàng" là KHÔNG THỂ; "Rút được bi xanh" là CÓ THỂ (dù ít hơn bi đỏ); "Rút được bi đỏ hoặc xanh" là CHẮC CHẮN.',
            'Lỗi hay sai: Cho rằng vì có nhiều bi đỏ hơn nên "chắc chắn" rút được bi đỏ.'
        ),
    ],
}

GRADE6_LESSONS = {
    'G06T01': [
        (
            'Tập hợp, phần tử và hai cách mô tả tập hợp',
            'Tập hợp thường đặt tên bằng chữ in hoa (A, B, C...), các phần tử đặt trong ngoặc nhọn { } cách nhau bởi dấu chấm phẩy hoặc phẩy.\n'
            'Ký hiệu: x ∈ A (x thuộc A), y ∉ A (y không thuộc A).\n'
            'Hai cách viết tập hợp:\n'
            '• Liệt kê các phần tử: mỗi phần tử chỉ viết MỘT LẦN, thứ tự tùy ý.\n'
            '• Chỉ ra tính chất đặc trưng: ví dụ A = {x ∈ N | 2 < x ≤ 6} = {3; 4; 5; 6}.',
            'Ví dụ: Viết tập hợp B các số tự nhiên chẵn lớn hơn 2 và nhỏ hơn hoặc bằng 10 bằng cách liệt kê.\n'
            'Bước 1: Đọc kỹ điều kiện biên: "lớn hơn 2" → không lấy 2; "nhỏ hơn hoặc bằng 10" → có lấy 10.\n'
            'Bước 2: Liệt kê các số chẵn thỏa mãn: B = {4; 6; 8; 10}.\n'
            'Số phần tử của B là 4.',
            'Lỗi hay sai: Nhầm dấu < (không lấy đầu mút) với ≤ (có lấy đầu mút), hoặc liệt kê lặp phần tử khi viết tập hợp chữ cái của một từ (ví dụ từ "TOAN HOC" chỉ lấy chữ O một lần).'
        ),
        (
            'Tập hợp số tự nhiên N, N* & Cấu tạo thập phân',
            'Phân biệt hai tập hợp:\n'
            '• N = {0; 1; 2; 3; ...} (có số 0).\n'
            '• N* = {1; 2; 3; ...} (tập hợp số tự nhiên KHÁC 0).\n'
            'Mỗi số tự nhiên có chữ số hàng chục a, hàng đơn vị b được viết: ab (gạch trên) = 10 × a + b (với a ≠ 0).',
            'Ví dụ: Tính số phần tử của tập hợp C = {10; 12; 14; ...; 50}.\n'
            'Bước 1: Đây là dãy cách đều khoảng cách d = 2.\n'
            'Bước 2: Áp dụng công thức đếm: (Số cuối − Số đầu) : khoảng cách + 1.\n'
            'Bước 3: (50 − 10) : 2 + 1 = 40 : 2 + 1 = 21 (phần tử).',
            'Lỗi hay sai: Quên cộng 1 trong công thức đếm số phần tử dãy cách đều, hoặc quên rằng 0 ∈ N nhưng 0 ∉ N*.'
        ),
        (
            'Giao, hợp của hai tập hợp & Đếm không trùng lặp',
            '• Giao của A và B (A ∩ B): gồm các phần tử thuộc CẢ A VÀ B.\n'
            '• Hợp của A và B (A ∪ B): gồm các phần tử thuộc A HOẶC thuộc B (phần tử chung chỉ tính một lần).\n'
            'Công thức đếm (biểu đồ Ven): |A ∪ B| = |A| + |B| − |A ∩ B|.',
            'Ví dụ: Lớp 6A có 25 bạn thích Toán, 20 bạn thích Văn và 8 bạn thích cả hai môn. Hỏi có bao nhiêu bạn thích ít nhất một trong hai môn?\n'
            'Bước 1: Nếu cộng 25 + 20 = 45 thì 8 bạn thích cả hai môn bị đếm HAI LẦN.\n'
            'Bước 2: Trừ đi phần bị đếm lặp: 25 + 20 − 8 = 37 (bạn).',
            'Lỗi hay sai: Cộng thẳng 25 + 20 = 45 mà quên trừ đi số bạn ở phần giao bị đếm lặp.'
        ),
    ],
    'G06T02': [
        (
            'Lũy thừa với số mũ tự nhiên & Quy tắc nhân/chia cùng cơ số',
            'Định nghĩa: aⁿ = a × a × ... × a (n thừa số a, với n ∈ N*). Quy ước: a¹ = a và a⁰ = 1 (với a ≠ 0).\n'
            'Quy tắc cùng cơ số:\n'
            '• Nhân hai lũy thừa cùng cơ số: aᵐ × aⁿ = aᵐ⁺ⁿ (giữ cơ số, CỘNG số mũ).\n'
            '• Chia hai lũy thừa cùng cơ số (a ≠ 0, m ≥ n): aᵐ : aⁿ = aᵐ⁻ⁿ (giữ cơ số, TRỪ số mũ).',
            'Ví dụ: Viết gọn rồi tính 2⁵ × 2³ : 2⁶.\n'
            'Bước 1: Nhân cùng cơ số 2: 2⁵ × 2³ = 2⁵⁺³ = 2⁸.\n'
            'Bước 2: Chia cùng cơ số 2: 2⁸ : 2⁶ = 2⁸⁻⁶ = 2² = 4.\n'
            'Kiểm tra: 32 × 8 : 64 = 256 : 64 = 4 (đúng).',
            'Lỗi hay sai: Tính 2³ = 2 × 3 = 6 (đúng phải là 2 × 2 × 2 = 8), hoặc nhân luôn cả cơ số khi tính 2³ × 2⁴ thành 4⁷.'
        ),
        (
            'Thứ tự thực hiện phép tính có lũy thừa và ba loại ngoặc',
            'Không có ngoặc: Lũy thừa → Nhân và chia → Cộng và trừ.\n'
            'Có nhiều dấu ngoặc: Làm từ trong ra ngoài theo thứ tự ( ) → [ ] → { }.\n'
            'Mẹo tránh sai: Mỗi bước chỉ thu gọn một lớp phép tính và viết thẳng hàng dấu bằng.',
            'Ví dụ: Tính 120 − [50 − (7 − 3)² × 2].\n'
            'Bước 1 (ngoặc tròn): 7 − 3 = 4.\n'
            'Bước 2 (lũy thừa): 4² = 16.\n'
            'Bước 3 (nhân trong ngoặc vuông): 16 × 2 = 32.\n'
            'Bước 4 (trừ trong ngoặc vuông): 50 − 32 = 18.\n'
            'Bước 5 (ngoài ngoặc): 120 − 18 = 102.',
            'Lỗi hay sai: Tính 50 − 16 trước rồi mới nhân 2, hoặc tính (7 − 3)² thành 7² − 3² = 40.'
        ),
        (
            'Tìm x trong lũy thừa & So sánh lũy thừa',
            'Để tìm x ở số mũ (ví dụ 3ˣ = 81): đưa hai vế về CÙNG CƠ SỐ (81 = 3⁴ ⇒ x = 4).\n'
            'Để tìm x ở cơ số (ví dụ (x − 1)³ = 27): đưa hai vế về CÙNG SỐ MŨ (27 = 3³ ⇒ x − 1 = 3 ⇒ x = 4).\n'
            'Chú ý: Nếu số mũ CHẴN (x² = 16) trong tập số tự nhiên thì x = 4 (sang chương số nguyên sẽ có thêm x = −4).',
            'Ví dụ: Tìm số tự nhiên x biết 2 × 3ˣ⁺¹ = 54.\n'
            'Bước 1: Chia hai vế cho 2: 3ˣ⁺¹ = 54 : 2 = 27.\n'
            'Bước 2: Đưa 27 về cơ số 3: 27 = 3³.\n'
            'Bước 3: Suy ra x + 1 = 3 ⇒ x = 2. Kiểm tra: 2 × 3³ = 2 × 27 = 54 (đúng).',
            'Lỗi hay sai: Nhân 2 × 3 thành 6ˣ⁺¹ = 54 (sai hoàn toàn vì lũy thừa phải tính trước phép nhân!).'
        ),
    ],
    'G06T03': [
        (
            'Quan hệ chia hết & Dấu hiệu chia hết cho 2, 3, 5, 9',
            'Tính chất chia hết của một tổng: Nếu mọi số hạng đều chia hết cho m thì tổng chia hết cho m. Nếu chỉ có đúng một số hạng KHÔNG chia hết cho m thì tổng không chia hết cho m.\n'
            'Dấu hiệu cần thuộc:\n'
            '• Chia hết cho 2: chữ số tận cùng là 0, 2, 4, 6, 8.\n'
            '• Chia hết cho 5: chữ số tận cùng là 0 hoặc 5.\n'
            '• Chia hết cho 3 (hoặc 9): TỔNG CÁC CHỮ SỐ chia hết cho 3 (hoặc 9).',
            'Ví dụ: Tìm chữ số a để số 4a5 chia hết cho cả 5 và 9.\n'
            'Bước 1: Chữ số tận cùng là 5 nên 4a5 luôn chia hết cho 5.\n'
            'Bước 2: Để chia hết cho 9 thì tổng chữ số 4 + a + 5 = 9 + a phải chia hết cho 9.\n'
            'Bước 3: Vì a là chữ số (0 đến 9) nên a = 0 hoặc a = 9 (được 405 và 495).',
            'Lỗi hay sai: Quên nghiệm a = 0 hoặc tưởng số chia hết cho 3 thì cũng chia hết cho 9 (ví dụ 12 chia hết cho 3 nhưng không chia hết cho 9).'
        ),
        (
            'Số nguyên tố, Hợp số & Vì sao 1 không phải số nguyên tố',
            '• Số nguyên tố là số tự nhiên LỚN HƠN 1, chỉ có đúng hai ước là 1 và chính nó (ví dụ: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29...).\n'
            '• Hợp số là số tự nhiên lớn hơn 1 có nhiều hơn hai ước.\n'
            '• Số 0 và số 1 KHÔNG là số nguyên tố, cũng KHÔNG là hợp số (vì 1 chỉ có duy nhất một ước là 1).\n'
            'Đặc biệt: Số 2 là số nguyên tố CHẴN duy nhất.',
            'Ví dụ: Phân loại các số 1, 2, 17, 21, 51.\n'
            'Bước 1: 1 không phải số nguyên tố cũng không phải hợp số.\n'
            'Bước 2: 2 và 17 chỉ chia hết cho 1 và chính nó → số nguyên tố.\n'
            'Bước 3: 21 = 3 × 7 và 51 = 3 × 17 (tổng chữ số 5 + 1 = 6 chia hết cho 3) → hợp số.',
            'Lỗi hay sai: Thấy số lẻ như 51, 57, 91 liền đoán là số nguyên tố (thực tế 51 = 3×17, 57 = 3×19, 91 = 7×13 đều là hợp số).'
        ),
        (
            'Phân tích một số ra thừa số nguyên tố',
            'Mọi số tự nhiên lớn hơn 1 đều viết được duy nhất thành tích các thừa số nguyên tố (dùng sơ đồ cột dọc chia dần cho 2, 3, 5, 7, 11...).\n'
            'Ứng dụng đếm số ước: Nếu n = pᵃ × qᵇ thì số ước dương của n bằng (a + 1)(b + 1).',
            'Ví dụ: Phân tích 72 ra thừa số nguyên tố và đếm số ước dương của 72.\n'
            'Bước 1: Chia dọc: 72 : 2 = 36; 36 : 2 = 18; 18 : 2 = 9; 9 : 3 = 3; 3 : 3 = 1.\n'
            'Bước 2: Viết dạng lũy thừa: 72 = 2³ × 3².\n'
            'Bước 3: Số ước dương của 72 là (3 + 1) × (2 + 1) = 4 × 3 = 12 ước.',
            'Lỗi hay sai: Dừng phân tích khi còn hợp số (viết 72 = 8 × 9 hoặc 2 × 4 × 9 thay vì đưa hết về số nguyên tố 2³ × 3²).'
        ),
    ],
    'G06T04': [
        (
            'Cách tìm ƯCLN bằng phân tích thừa số nguyên tố',
            'Ba bước tìm ƯCLN(a, b):\n'
            '• Bước 1: Phân tích mỗi số ra thừa số nguyên tố.\n'
            '• Bước 2: Chọn ra các thừa số nguyên tố CHUNG.\n'
            '• Bước 3: Lập tích các thừa số chung, mỗi thừa số lấy với SỐ MŨ NHỎ NHẤT.\n'
            'Mọi ước chung của a và b đều là ước của ƯCLN(a, b). Nếu ƯCLN(a, b) = 1 thì a và b là hai số nguyên tố cùng nhau.',
            'Ví dụ: Tìm ƯCLN(36, 48) và tập hợp ƯC(36, 48).\n'
            'Bước 1: 36 = 2² × 3²;   48 = 2⁴ × 3.\n'
            'Bước 2: Thừa số chung là 2 và 3.\n'
            'Bước 3: Lấy mũ nhỏ nhất: ƯCLN(36, 48) = 2² × 3¹ = 4 × 3 = 12.\n'
            'Bước 4: ƯC(36, 48) = Ư(12) = {1; 2; 3; 4; 6; 12}.',
            'Lỗi hay sai: Lấy thừa số riêng hoặc lấy số mũ lớn nhất khi tìm ƯCLN.'
        ),
        (
            'Cách tìm BCNN & Quy đồng phân số nhanh',
            'Ba bước tìm BCNN(a, b):\n'
            '• Bước 1: Phân tích mỗi số ra thừa số nguyên tố.\n'
            '• Bước 2: Chọn ra các thừa số nguyên tố CHUNG VÀ RIÊNG.\n'
            '• Bước 3: Lập tích các thừa số đã chọn, mỗi thừa số lấy với SỐ MŨ LỚN NHẤT.\n'
            'Tính chất hữu ích: a × b = ƯCLN(a, b) × BCNN(a, b).',
            'Ví dụ: Tìm BCNN(18, 24).\n'
            'Bước 1: 18 = 2 × 3²;   24 = 2³ × 3.\n'
            'Bước 2: Thừa số chung và riêng là 2 và 3.\n'
            'Bước 3: Lấy mũ lớn nhất: BCNN(18, 24) = 2³ × 3² = 8 × 9 = 72.\n'
            'Kiểm tra: ƯCLN = 6; 6 × 72 = 432 = 18 × 24 (đúng!).',
            'Lỗi hay sai: Nhân thẳng 18 × 24 = 432 làm BCNN mà quên chia cho phần ước chung.'
        ),
        (
            'Phân biệt bài toán thực tế dùng ƯCLN hay BCNN',
            'Dấu hiệu nhận biết cực nhanh:\n'
            '• Dùng ƯCLN khi đề yêu cầu CHIA ĐỀU các nhóm lớn thành nhiều phần/nhóm nhỏ bằng nhau (số nhóm nhiều nhất, cạnh gạch lát lớn nhất).\n'
            '• Dùng BCNN khi đề hỏi LẦN GẶP LẠI / TRÙNG NHAU gần nhất của các chu kỳ, hoặc tìm số lượng xếp vừa đủ nhiều cách chia.',
            'Ví dụ: An cứ 6 ngày trực nhật một lần, Bình cứ 8 ngày một lần. Hôm nay cả hai cùng trực nhật. Hỏi ít nhất bao nhiêu ngày nữa hai bạn lại cùng trực nhật?\n'
            'Bước 1: Số ngày cần tìm phải chia hết cho cả 6 và 8, và nhỏ nhất → tìm BCNN(6, 8).\n'
            'Bước 2: 6 = 2 × 3; 8 = 2³ → BCNN(6, 8) = 2³ × 3 = 24.\n'
            'Kết luận: Ít nhất 24 ngày nữa hai bạn lại cùng trực nhật.',
            'Lỗi hay sai: Đọc từ "nhiều nhất" hay "ít nhất" một cách máy móc mà không xem đại lượng cần tìm là ƯỚC (nhỏ hơn số đã cho) hay BỘI (lớn hơn số đã cho).'
        ),
    ],
    'G06T05': [
        (
            'Tập hợp số nguyên Z & Biểu diễn trên trục số',
            'Tập hợp số nguyên Z = {..., −3; −2; −1; 0; 1; 2; 3; ...} gồm số nguyên âm, số 0 và số nguyên dương.\n'
            'Số nguyên âm dùng để mô tả nhiệt độ dưới 0°C, độ sâu dưới mực nước biển, tiền nợ, năm trước Công nguyên.\n'
            'Trên trục số nằm ngang: chiều từ trái sang phải là chiều TĂNG DẦN (điểm a nằm bên trái điểm b thì a < b).',
            'Ví dụ: Sắp xếp tăng dần: −8; 3; 0; −2; −15; 5.\n'
            'Bước 1: Tách nhóm số âm (−8; −2; −15), số 0, và số dương (3; 5).\n'
            'Bước 2: Với số âm, số nào đứng xa 0 về bên trái hơn thì NHỎ hơn: −15 < −8 < −2.\n'
            'Bước 3: Ghép toàn bộ: −15 < −8 < −2 < 0 < 3 < 5.',
            'Lỗi hay sai: Viết −15 > −2 vì thấy 15 > 2. Trên trục số, −15 nằm xa về bên trái hơn nên nhỏ hơn −2 rất nhiều!'
        ),
        (
            'Số đối & Khoảng cách đến điểm 0',
            'Hai số nguyên nằm ở hai phía của điểm 0 và cách đều điểm 0 gọi là hai SỐ ĐỐI nhau (ví dụ: 7 và −7; số đối của 0 là 0).\n'
            'Tổng của hai số đối nhau luôn bằng 0: a + (−a) = 0.\n'
            'Khoảng cách từ điểm a đến 0 (giá trị tuyệt đối |a|) luôn không âm: |−7| = 7 và |7| = 7.',
            'Ví dụ: Tìm các số nguyên x cách điểm 0 đúng 5 đơn vị trên trục số.\n'
            'Bước 1: Đi về bên phải điểm 0 năm đơn vị được x = 5.\n'
            'Bước 2: Đi về bên trái điểm 0 năm đơn vị được x = −5.\n'
            'Kết luận: Có hai số thỏa mãn là x = 5 và x = −5.',
            'Lỗi hay sai: Chỉ trả lời x = 5 mà bỏ sót giá trị âm x = −5.'
        ),
        (
            'Số nguyên liền trước, liền sau & Đếm số nguyên trong khoảng',
            'Số liền sau của a là a + 1; số liền trước của a là a − 1.\n'
            'Chú ý đặc biệt với số âm: số liền sau của −5 là −4 (vì −5 + 1 = −4), còn số liền trước của −5 là −6.\n'
            'Đếm số nguyên từ a đến b (a ≤ b): b − a + 1.',
            'Ví dụ: Có bao nhiêu số nguyên x thỏa mãn −4 < x ≤ 3?\n'
            'Bước 1: Liệt kê từ −3 đến 3: {−3; −2; −1; 0; 1; 2; 3}.\n'
            'Bước 2: Đếm: 3 − (−3) + 1 = 7 số nguyên (đừng quên số 0!).',
            'Lỗi hay sai: Cho rằng số liền sau của −5 là −6, hoặc quên đếm số 0 khi liệt kê số nguyên từ âm sang dương.'
        ),
    ],
    'G06T06': [
        (
            'Cộng và trừ hai số nguyên',
            'Quy tắc cộng hai số nguyên:\n'
            '• Cùng dấu: Cộng hai phần số tự nhiên rồi đặt dấu chung trước kết quả.\n'
            '• Khác dấu: Lấy phần số tự nhiên LỚN trừ phần số tự nhiên BÉ, rồi đặt dấu của số có phần tự nhiên lớn hơn.\n'
            'Quy tắc trừ: Muốn trừ số nguyên a cho b, ta cộng a với SỐ ĐỐI của b: a − b = a + (−b).',
            'Ví dụ: Tính (−12) + 7 và (−5) − (−9).\n'
            'Bước 1: (−12) + 7 khác dấu; lấy 12 − 7 = 5, mang dấu của −12 → kết quả −5.\n'
            'Bước 2: (−5) − (−9) = (−5) + 9 (cộng số đối của −9 là 9) = 9 − 5 = 4.',
            'Lỗi hay sai: Tính (−12) + 7 = −19 (cộng nhầm hai số khác dấu) hoặc tính (−5) − (−9) = −14.'
        ),
        (
            'Quy tắc dấu ngoặc & Chuyển vế',
            'Quy tắc bỏ ngoặc:\n'
            '• Trước ngoặc là dấu "+": GIỮ NGUYÊN dấu mọi số hạng bên trong.\n'
            '• Trước ngoặc là dấu "−": ĐỔI DẤU tất cả các số hạng bên trong ("+" thành "−", "−" thành "+").\n'
            'Quy tắc chuyển vế: Khi chuyển một số hạng từ vế này sang vế kia của đẳng thức phải ĐỔI DẤU số hạng đó.',
            'Ví dụ: Tính nhanh 25 − (25 − 18 + 7).\n'
            'Bước 1: Bỏ ngoặc có dấu trừ đứng trước (đổi dấu cả 3 số trong ngoặc): 25 − 25 + 18 − 7.\n'
            'Bước 2: Nhóm gọn: (25 − 25) + (18 − 7) = 0 + 11 = 11.',
            'Lỗi hay sai: Chỉ đổi dấu số hạng đầu tiên trong ngoặc (viết thành 25 − 25 − 18 + 7 = −11).'
        ),
        (
            'Nhân, chia số nguyên & Quy tắc dấu',
            'Quy tắc dấu cực gọn cho cả phép nhân và phép chia hết:\n'
            '• Cùng dấu → KẾT QUẢ DƯƠNG: (+) × (+) = (+);   (−) × (−) = (+).\n'
            '• Khác dấu → KẾT QUẢ ÂM: (+) × (−) = (−);   (−) × (+) = (−).\n'
            'Mẹo tích nhiều thừa số: Đếm số thừa số âm — chẵn thừa số âm thì tích dương, lẻ thừa số âm thì tích âm.',
            'Ví dụ: Tính (−4) × (−5) × (−3) và (−48) : (−6).\n'
            'Bước 1: Tích có 3 thừa số âm (số lẻ) nên kết quả âm: −(4 × 5 × 3) = −60.\n'
            'Bước 2: (−48) : (−6) hai số cùng dấu âm nên thương dương: 48 : 6 = 8.',
            'Lỗi hay sai: Nghĩ (−4) × (−5) = −20 (nhầm quy tắc nhân hai số âm với quy tắc cộng hai số âm).'
        ),
    ],
    'G06T07': [
        (
            'Phân số với tử và mẫu là số nguyên & So sánh',
            'Phân số mở rộng có dạng a/b với a, b ∈ Z và b ≠ 0.\n'
            'Quy ước chuẩn hóa: Luôn đưa mẫu số về DƯƠNG trước khi so sánh hoặc tính toán (ví dụ: 3/(−5) = −3/5; (−2)/(−7) = 2/7).\n'
            'Hai phân số a/b = c/d khi và chỉ khi tích chéo a × d = b × c.',
            'Ví dụ: So sánh −3/4 và −5/6.\n'
            'Bước 1: Quy đồng về mẫu chung dương 12: −3/4 = −9/12; −5/6 = −10/12.\n'
            'Bước 2: So sánh hai tử số nguyên: vì −9 > −10 nên −9/12 > −10/12, tức là −3/4 > −5/6.',
            'Lỗi hay sai: Thấy 10 > 9 liền kết luận −10/12 > −9/12, hoặc quy đồng quên giữ dấu âm ở tử.'
        ),
        (
            'Cộng, trừ, nhân, chia phân số có dấu âm',
            '• Cộng/trừ: Đưa về mẫu dương chung rồi cộng/trừ tử số theo quy tắc số nguyên.\n'
            '• Nhân: Nhân tử với tử, mẫu với mẫu (áp dụng quy tắc dấu số nguyên).\n'
            '• Chia: Nhân phân số bị chia với nghịch đảo của phân số chia (nghịch đảo của −a/b là −b/a).',
            'Ví dụ: Tính (−2/3) + 5/6 × (−3/5).\n'
            'Bước 1: Nhân trước (rút gọn chéo 5 với 5, 3 với 6): 5/6 × (−3/5) = −1/2.\n'
            'Bước 2: Cộng hai phân số âm: (−2/3) + (−1/2) = (−4/6) + (−3/6) = −7/6.',
            'Lỗi hay sai: Cộng trước khi nhân, hoặc rút gọn nhầm làm mất dấu trừ.'
        ),
        (
            'Hai bài toán cơ bản về phân số',
            '• Bài toán 1 (Tìm giá trị phân số m/n của số a): lấy a × (m/n).\n'
            '• Bài toán 2 (Tìm một số biết m/n của nó bằng b): lấy b : (m/n) = b × (n/m).\n'
            'Cách không bao giờ nhầm: Đọc xem số đã cho là TOÀN THỂ (dùng nhân) hay là MỘT PHẦN (dùng chia).',
            'Ví dụ: Biết 3/5 quãng đường AB dài 24 km. Tính độ dài quãng đường AB.\n'
            'Bước 1: 24 km là một phần (3/5), cần tìm toàn thể AB → dùng phép chia.\n'
            'Bước 2: AB = 24 : 3/5 = 24 × 5/3 = 40 (km).\n'
            'Kiểm tra ngược: 3/5 của 40 là 40 × 3/5 = 24 km (đúng).',
            'Lỗi hay sai: Lấy 24 × 3/5 = 14,4 km (nhầm sang bài toán 1).'
        ),
    ],
    'G06T08': [
        (
            'Số thập phân âm & Các phép tính',
            'Số thập phân âm có dấu "−" ở trước (ví dụ −3,5 là số đối của 3,5).\n'
            'Quy tắc cộng, trừ, nhân, chia số thập phân âm giống hệt quy tắc dấu của số nguyên kết hợp kỹ thuật đặt tính số thập phân.\n'
            'Mọi số thập phân hữu hạn đều viết được dưới dạng phân số thập phân.',
            'Ví dụ: Tính (−4,5) + 1,8 và (−2,4) × (−0,5).\n'
            'Bước 1: (−4,5) + 1,8 khác dấu → lấy 4,5 − 1,8 = 2,7, giữ dấu âm → −2,7.\n'
            'Bước 2: (−2,4) × (−0,5) cùng dấu âm → kết quả dương: 2,4 × 0,5 = 1,2.',
            'Lỗi hay sai: Quên dấu âm khi cộng số âm lớn hơn số dương, hoặc trừ nhẩm 4,5 − 1,8 thành 3,3.'
        ),
        (
            'Tỉ số, Tỉ số phần trăm & Làm tròn ước lượng',
            'Tỉ số của hai đại lượng cùng loại (đã đổi cùng đơn vị) là thương a/b.\n'
            'Đổi nhanh: 0,35 = 35% (nhân 100 rồi thêm %); ngược lại 35% = 35/100 = 0,35.\n'
            'Ước lượng kết quả giúp kiểm soát nhanh sai sót dấu phẩy trong tính toán thực tế.',
            'Ví dụ: Một cửa hàng nhập áo giá 200 000 đ, bán lãi 25% so với giá nhập. Tính giá bán.\n'
            'Bước 1: Tiền lãi = 200 000 × 25% = 200 000 × 0,25 = 50 000 (đồng).\n'
            'Bước 2: Giá bán = 200 000 + 50 000 = 250 000 (đồng).',
            'Lỗi hay sai: Viết 0,35 = 0,35% (sai gấp 100 lần! 0,35 = 35%).'
        ),
        (
            'Bài toán chiết khấu, thuế VAT & Lãi suất ngân hàng',
            'Bài toán lớp 6 thường kết hợp hai bước phần trăm liên tiếp (ví dụ: giảm giá rồi tính thuế VAT 10%, hoặc giảm giá lần 1 rồi giảm tiếp cho khách VIP).\n'
            'Luôn tính lần lượt từng mốc: Giá mới = Giá trước đó × (100% ± p%).',
            'Ví dụ: Món hàng niêm yết 500 000 đ, giảm 20% dịp lễ, sau đó khách có thẻ thành viên được giảm thêm 10% trên giá đã giảm. Tính số tiền phải trả.\n'
            'Bước 1: Sau khi giảm 20%: 500 000 × 80% = 400 000 (đồng).\n'
            'Bước 2: Giảm tiếp 10% trên 400 000 đ: 400 000 × 90% = 360 000 (đồng).',
            'Lỗi hay sai: Cộng gộp 20% + 10% = 30% rồi tính 500 000 × 70% = 350 000 đ (sai vì 10% sau tính trên 400 000 đ, không phải trên 500 000 đ).'
        ),
    ],
    'G06T09': [
        (
            'Hiểu bản chất Chu vi, Diện tích & 5 hình phẳng quen thuộc',
            'Hình dung thật đơn giản trước khi nhớ công thức:\n'
            '• Chu vi (C) là chiều dài HÀNG RÀO bao quanh bên ngoài hình (đơn vị: cm, m).\n'
            '• Diện tích (S) là SỐ Ô VUÔNG ĐƠN VỊ (1 cm² hoặc 1 m²) lát kín mặt bên trong hình.\n'
            '5 công thức cốt lõi lớp 6 cần thuộc:\n'
            '• Hình vuông cạnh a: C = 4 × a;   S = a × a.\n'
            '• Hình chữ nhật dài a, rộng b: C = (a + b) × 2;   S = a × b.\n'
            '• Hình bình hành đáy a, cạnh bên b, chiều cao h: C = (a + b) × 2;   S = a × h (cắt 1 tam giác ở đầu ghép sang đầu kia sẽ thành đúng hình chữ nhật dài a, rộng h!).\n'
            '• Hình thoi cạnh a, hai đường chéo m và n: C = 4 × a;   S = (m × n) : 2.\n'
            '• Hình thang cân đáy bé a, đáy lớn b, chiều cao h: S = (a + b) × h : 2.',
            'Ví dụ: Một khu vườn hình bình hành có cạnh đáy 15 m, cạnh bên 10 m và chiều cao hạ xuống đáy là 8 m. Tính chu vi và diện tích.\n'
            'Bước 1 (Chu vi = độ dài hàng rào quanh vườn): C = (15 + 10) × 2 = 50 (m).\n'
            'Bước 2 (Diện tích = đáy × chiều cao vuông góc, KHÔNG dùng cạnh bên nghiêng): S = 15 × 8 = 120 (m²).',
            'Lỗi hay sai: Lấy hai cạnh kề 15 × 10 = 150 m² làm diện tích hình bình hành (sai vì hai cạnh đó không vuông góc nhau!), hoặc quên chia 2 khi tính diện tích hình thoi.'
        ),
        (
            'Tính diện tích & chu vi hình chữ L (bằng cách cắt nhỏ hoặc trừ góc khuyết)',
            'Khi gặp một sân nhà hình chữ L hoặc có góc lõm, em không có công thức sẵn mà hãy biến nó thành hình chữ nhật quen thuộc bằng 1 trong 2 cách:\n'
            '• Cách 1 (Cắt hình): Kẻ một đường nét đứt chia hình chữ L thành 2 hình chữ nhật nhỏ không chồng lên nhau, tính diện tích từng miếng rồi CỘNG lại.\n'
            '• Cách 2 (Trừ góc khuyết — nhanh hơn): Coi như sân là hình chữ nhật lớn đầy đủ, rồi TRỪ đi miếng hình chữ nhật bị khuyết ở góc.\n'
            'Mẹo hiểu Chu vi hình chữ L bị khuyết 1 góc: Hãy tưởng tượng "đẩy" hai cạnh lõm bên trong ra sát viền ngoài — chúng khớp khít thành đúng hình chữ nhật lớn ban đầu nên Chu vi KHÔNG HỀ GIẢM!',
            'Ví dụ: Sân hình chữ nhật lớn 12 m × 8 m bị khuyết một góc chữ nhật 4 m × 3 m (như hình minh họa phía trên).\n'
            'Bước 1 (Tính diện tích bằng Cách 2): Hình lớn = 12 × 8 = 96 m². Phần khuyết = 4 × 3 = 12 m². Diện tích sân thật = 96 − 12 = 84 (m²).\n'
            'Bước 2 (Tính chu vi): Đi một vòng quanh sân hoặc đẩy 2 cạnh lõm (4 m và 3 m) ra góc ngoài → Chu vi đúng bằng chu vi hình lớn: (12 + 8) × 2 = 40 (m).',
            'Lỗi hay sai: Thấy sân bị cắt mất một góc liền lấy chu vi hình lớn trừ đi chu vi góc khuyết (40 − 14 = 26 m là sai!). Hãy luôn lần theo đường viền ngoài cùng.'
        ),
        (
            'Bài toán lát gạch nền nhà & làm hàng rào thực tế',
            'Quy trình 3 bước không bao giờ sai cho bài toán lát gạch:\n'
            '• Bước 1: Đổi chiều dài, chiều rộng căn phòng và cạnh viên gạch về CÙNG MỘT ĐƠN VỊ (thường đổi hết ra cm hoặc dm).\n'
            '• Bước 2: Tính diện tích nền phòng (S_nền) và diện tích 1 viên gạch (S_gạch).\n'
            '• Bước 3: Số viên gạch = S_nền : S_gạch. (Nếu hỏi tiền mua gạch: lấy Số viên × giá 1 viên).\n'
            'Lưu ý bài làm hàng rào: Tính chu vi mảnh vườn, nếu đề ghi "chừa cổng rộng 2 m" thì nhớ TRỪ 2 m cổng trước khi tính tiền lưới rào.',
            'Ví dụ: Cần lát nền một phòng học dài 6 m, rộng 4 m bằng gạch hình vuông cạnh 40 cm. Hỏi cần bao nhiêu viên gạch?\n'
            'Bước 1: Đổi sang cm cho cùng đơn vị: 6 m = 600 cm; 4 m = 400 cm.\n'
            'Bước 2: Diện tích nền phòng = 600 × 400 = 240 000 (cm²). Diện tích 1 viên gạch = 40 × 40 = 1 600 (cm²).\n'
            'Bước 3: Số viên gạch cần dùng = 240 000 : 1 600 = 150 (viên).',
            'Lỗi hay sai: Quên đổi m sang cm, hoặc lấy diện tích nền chia cho CẠNH viên gạch (40 cm) thay vì chia cho DIỆN TÍCH viên gạch (1 600 cm²).'
        ),
    ],
    'G06T10': [
        (
            'Hình có trục đối xứng',
            'Đường thẳng d là TRỤC ĐỐI XỨNG của một hình nếu khi gấp hình theo đường d, hai nửa của hình trùng khít lên nhau.\n'
            'Số trục đối xứng của các hình quen thuộc cần nhớ:\n'
            '• Hình chữ nhật (không vuông): 2 trục (hai đường qua trung điểm cạnh đối).\n'
            '• Hình thoi (không vuông): 2 trục (hai đường chéo).\n'
            '• Hình vuông: 4 trục;   Tam giác đều: 3 trục;   Hình thang cân: 1 trục;   Hình tròn: vô số trục.\n'
            '• Hình bình hành (thường): KHÔNG có trục đối xứng!',
            'Ví dụ: Đường chéo của hình chữ nhật (dài 6 cm, rộng 4 cm) có phải trục đối xứng không?\n'
            'Bước 1: Thử gấp tờ giấy hình chữ nhật theo đường chéo.\n'
            'Bước 2: Hai góc vuông đối diện bị lệch ra ngoài, không trùng khít nhau.\n'
            'Kết luận: Đường chéo KHÔNG phải trục đối xứng của hình chữ nhật (chỉ là trục đối xứng của hình vuông và hình thoi).',
            'Lỗi hay sai: Tưởng đường chéo hình chữ nhật và đường chéo hình bình hành là trục đối xứng.'
        ),
        (
            'Hình có tâm đối xứng',
            'Điểm O là TÂM ĐỐI XỨNG của hình nếu khi quay hình đúng nửa vòng (180°) quanh điểm O, hình mới trùng khít với hình ban đầu.\n'
            'Mọi điểm A trên hình đều có điểm đối xứng A′ sao cho O là trung điểm của đoạn AA′.\n'
            'Các hình có tâm đối xứng: Đoạn thẳng, hình bình hành, hình chữ nhật, hình thoi, hình vuông, lục giác đều, hình tròn (tâm là giao hai đường chéo hoặc tâm đường tròn).\n'
            'Các hình KHÔNG có tâm đối xứng: Tam giác đều, hình thang cân.',
            'Ví dụ: Phân biệt tam giác đều và lục giác đều về tính đối xứng.\n'
            'Bước 1: Tam giác đều quay 180° thì đỉnh trên chúc xuống dưới → KHÔNG có tâm đối xứng (chỉ có 3 trục đối xứng).\n'
            'Bước 2: Lục giác đều quay 180° vẫn trùng khít → có CẢ tâm đối xứng VÀ 6 trục đối xứng.',
            'Lỗi hay sai: Nghĩ hình nào có trục đối xứng thì chắc chắn có tâm đối xứng (tam giác đều và hình thang cân là phản ví dụ kinh điển!).'
        ),
        (
            'Ứng dụng đối xứng trong thực tế & Chữ cái',
            'Kiểm tra nhanh các chữ cái in hoa chuẩn:\n'
            '• Chỉ có trục đối xứng: A, M, T, U, V, W, Y (trục dọc); B, C, D, E, K (trục ngang).\n'
            '• Chỉ có tâm đối xứng: N, S, Z.\n'
            '• Có CẢ trục và tâm đối xứng: H, I, O, X.',
            'Ví dụ: Trong 4 chữ cái A, H, N, M, chữ nào có tâm đối xứng nhưng KHÔNG có trục đối xứng?\n'
            'Bước 1: A và M có trục dọc, không có tâm đối xứng.\n'
            'Bước 2: H có cả 2 trục và 1 tâm đối xứng.\n'
            'Bước 3: Chữ N quay 180° vẫn là N, nhưng gấp theo mọi đường đều không trùng → Đáp án là chữ N.',
            'Lỗi hay sai: Nhầm chữ N hoặc Z có trục đối xứng chéo.'
        ),
    ],
    'G06T11': [
        (
            'Điểm, đường thẳng, tia & Ba điểm thẳng hàng',
            '• Điểm ký hiệu chữ in hoa (A, B, M); đường thẳng ký hiệu chữ thường (a, d) hoặc hai điểm (AB).\n'
            '• Ba điểm cùng nằm trên một đường thẳng gọi là ba điểm thẳng hàng; trong ba điểm thẳng hàng có DUY NHẤT một điểm nằm giữa hai điểm còn lại.\n'
            '• Tia Ox bị giới hạn ở gốc O và kéo dài vô tận về phía x. Hai tia chung gốc tạo thành đường thẳng gọi là hai tia ĐỐI nhau (ví dụ Ox và Oy).',
            'Ví dụ: Cho điểm M nằm giữa hai điểm A và B. Kể tên hai tia đối nhau gốc M.\n'
            'Bước 1: Gốc chung phải là M.\n'
            'Bước 2: Hai tia đi về hai phía ngược nhau trên đường thẳng AB là tia MA và tia MB.',
            'Lỗi hay sai: Gọi tia AB và tia BA là hai tia đối nhau (sai vì chúng KHÔNG chung gốc: một tia gốc A, một tia gốc B).'
        ),
        (
            'Độ dài đoạn thẳng & Quan hệ điểm nằm giữa',
            'Đoạn thẳng AB bị giới hạn bởi hai đầu mút A và B nên đo được độ dài.\n'
            'Tính chất cộng đoạn thẳng: Nếu điểm M nằm giữa A và B thì AM + MB = AB.\n'
            'Trên tia Ox, nếu OM < ON thì điểm M nằm giữa O và N, suy ra MN = ON − OM.',
            'Ví dụ: Trên tia Ox lấy hai điểm A, B sao cho OA = 3 cm, OB = 8 cm. Tính độ dài AB.\n'
            'Bước 1: Vì A và B cùng nằm trên tia Ox và OA < OB (3 cm < 8 cm) nên A nằm giữa O và B.\n'
            'Bước 2: Ta có OA + AB = OB ⇒ 3 + AB = 8 ⇒ AB = 5 (cm).',
            'Lỗi hay sai: Cộng OA + OB = 11 cm mà không kiểm tra hai điểm nằm cùng tia hay trên hai tia đối nhau.'
        ),
        (
            'Trung điểm của đoạn thẳng',
            'Điểm M là TRUNG ĐIỂM của đoạn thẳng AB khi thỏa mãn ĐỒNG THỜI hai điều kiện:\n'
            '1) M nằm giữa A và B (tức AM + MB = AB).\n'
            '2) M cách đều hai đầu mút: MA = MB.\n'
            'Công thức nhanh: MA = MB = AB : 2.',
            'Ví dụ: Đoạn thẳng AB dài 10 cm, M là trung điểm AB, N là trung điểm MB. Tính độ dài AN.\n'
            'Bước 1: Vì M là trung điểm AB nên AM = MB = 10 : 2 = 5 (cm).\n'
            'Bước 2: Vì N là trung điểm MB nên MN = NB = 5 : 2 = 2,5 (cm).\n'
            'Bước 3: M nằm giữa A và N nên AN = AM + MN = 5 + 2,5 = 7,5 (cm).',
            'Lỗi hay sai: Chỉ kiểm tra MA = MB rồi vội kết luận M là trung điểm (nếu M nằm ngoài đường thẳng AB như đỉnh tam giác cân thì MA = MB nhưng M không phải trung điểm!).'
        ),
    ],
    'G06T12': [
        (
            'Khái niệm góc & Phân loại 4 loại góc',
            'Góc là hình gồm hai tia chung gốc (gốc gọi là đỉnh, hai tia là hai cạnh). Ký hiệu: ∠xOy (đỉnh O viết ở giữa).\n'
            'Phân loại theo số đo độ:\n'
            '• Góc nhọn: lớn hơn 0° và nhỏ hơn 90°.\n'
            '• Góc vuông: đúng bằng 90°.\n'
            '• Góc tù: lớn hơn 90° và nhỏ hơn 180°.\n'
            '• Góc bẹt: đúng bằng 180° (hai cạnh là hai tia đối nhau).',
            'Ví dụ: Kim giờ và kim phút lúc 3 giờ, 4 giờ và 6 giờ tạo thành góc bao nhiêu độ?\n'
            'Bước 1: Mặt đồng hồ 360° chia đều 12 khoảng → mỗi khoảng ứng với 360° : 12 = 30°.\n'
            'Bước 2: Lúc 3 giờ cách 3 khoảng → 90° (góc vuông); lúc 4 giờ cách 4 khoảng → 120° (góc tù); lúc 6 giờ cách 6 khoảng → 180° (góc bẹt).',
            'Lỗi hay sai: Nhìn cạnh góc vẽ dài hơn liền tưởng góc đó lớn hơn. Số đo góc chỉ phụ thuộc vào độ mở giữa hai cạnh.'
        ),
        (
            'Cách dùng thước đo góc không đọc nhầm thang',
            'Quy tắc 3 bước đo góc:\n'
            '• Bước 1: Đặt tâm thước trùng khít đỉnh góc.\n'
            '• Bước 2: Xoay thước để một cạnh góc đi qua vạch 0°.\n'
            '• Bước 3: Đọc số đo ở cạnh còn lại trên CÙNG VÒNG SỐ bắt đầu từ vạch 0° đó.\n'
            'Mẹo kiểm tra ngay: Nhìn bằng mắt xem góc hẹp hơn góc vuông (nhọn < 90°) hay rộng hơn góc vuông (tù > 90°) để không bao giờ đọc nhầm 60° thành 120°.',
            'Ví dụ: Một góc nhìn thấy hẹp hơn góc vuông, cạnh thứ hai chỉ đúng vạch 55° / 125° trên thước.\n'
            'Bước 1: Góc nhọn phải nhỏ hơn 90°.\n'
            'Bước 2: Chọn 55° (nếu đọc 125° là đã nhìn sang thang đo ngược chiều).',
            'Lỗi hay sai: Đọc nhầm sang vòng số còn lại của thước đo góc (nhầm góc 60° với 120°).'
        ),
        (
            'Cộng góc, hai góc kề bù & Tia nằm giữa',
            '• Nếu tia Oy nằm giữa hai tia Ox và Oz thì ∠xOy + ∠yOz = ∠xOz.\n'
            '• Hai góc kề bù (chung một cạnh, hai cạnh còn lại là hai tia đối nhau) có tổng bằng 180°.\n'
            '• Hai góc phụ nhau có tổng bằng 90°.',
            'Ví dụ: Hai góc ∠xOy và ∠yOz kề bù nhau. Biết ∠xOy = 65°. Tính ∠yOz.\n'
            'Bước 1: Hai góc kề bù nên ∠xOy + ∠yOz = 180°.\n'
            'Bước 2: ∠yOz = 180° − 65° = 115° (góc tù).\n'
            'Kiểm tra: 65° + 115° = 180° (đúng).',
            'Lỗi hay sai: Nhầm "phụ nhau" (tổng 90°) với "bù nhau" (tổng 180°).'
        ),
    ],
    'G06T13': [
        (
            'Thu thập dữ liệu & Tính hợp lý của dữ liệu',
            'Dữ liệu chia thành hai loại: Dữ liệu số (chiều cao, điểm số, số lượng) và Dữ liệu không phải số (màu sắc, môn học yêu thích).\n'
            'Kiểm tra tính hợp lý: Loại bỏ ngay dữ liệu sai định dạng, vượt quá giới hạn thực tế (ví dụ: điểm kiểm tra là 15 trên thang 10, hay cân nặng học sinh là −35 kg).',
            'Ví dụ: Bảng ghi sĩ số 4 lớp khối 6 là: 6A: 38; 6B: 40; 6C: −39; 6D: 41. Tìm dữ liệu không hợp lý.\n'
            'Bước 1: Sĩ số học sinh phải là số tự nhiên dương.\n'
            'Bước 2: Giá trị −39 ở lớp 6C không hợp lý (có thể do gõ nhầm dấu trừ).',
            'Lỗi hay sai: Cộng luôn dữ liệu lỗi hoặc dữ liệu thiếu coi như bằng 0 mà không kiểm tra tính hợp lý trước.'
        ),
        (
            'Đọc biểu đồ tranh, biểu đồ cột & Biểu đồ cột kép',
            'Biểu đồ cột kép đặt hai cột sát nhau tại mỗi mốc để SO SÁNH trực tiếp hai nhóm (ví dụ: Nam và Nữ, hoặc Năm 2024 và Năm 2025).\n'
            'Luôn đọc kỹ CHÚ GIẢI màu sắc của từng cột và ĐƠN VỊ trên trục đứng trước khi tính tổng hay chênh lệch.',
            'Ví dụ: Biểu đồ cột kép cho biết tổ 1 có 6 nam, 8 nữ; tổ 2 có 7 nam, 5 nữ. Hỏi tổng số học sinh nam nhiều hơn hay ít hơn nữ bao nhiêu?\n'
            'Bước 1: Tổng nam = 6 + 7 = 13 (bạn).\n'
            'Bước 2: Tổng nữ = 8 + 5 = 13 (bạn).\n'
            'Kết luận: Số bạn nam và nữ bằng nhau (chênh lệch 0).',
            'Lỗi hay sai: Đọc nhầm cột của nhóm A sang nhóm B khi không đối chiếu bảng chú giải màu.'
        ),
        (
            'Tính tỉ lệ & Rút nhận xét chuẩn từ bảng thống kê',
            'Từ bảng thống kê, ta có thể tính tổng, hiệu, giá trị lớn nhất/nhỏ nhất, trung bình cộng và tỉ số phần trăm của từng nhóm so với tổng.\n'
            'Nguyên tắc trung thực dữ liệu: Kết luận chỉ áp dụng cho ĐÚNG đối tượng và thời gian đã khảo sát, không suy diễn quá phạm vi bảng.',
            'Ví dụ: Khảo sát 40 bạn lớp 6A thấy 10 bạn đi xe đạp, 18 bạn đi bộ, 12 bạn được ba mẹ chở. Tính % bạn đi xe đạp.\n'
            'Bước 1: Kiểm tra tổng: 10 + 18 + 12 = 40 (khớp).\n'
            'Bước 2: Tỉ lệ đi xe đạp: (10 : 40) × 100% = 25%.',
            'Lỗi hay sai: Chia 10 cho 30 (phần còn lại) thay vì chia cho tổng 40.'
        ),
    ],
    'G06T14': [
        (
            'Phép thử nghiệm, kết quả có thể & Sự kiện',
            'Khi thực hiện một phép thử ngẫu nhiên (gieo xúc xắc, quay vòng quay, rút thẻ):\n'
            '• Tập hợp tất cả các kết quả có thể xảy ra phải liệt kê ĐỦ và KHÔNG TRÙNG.\n'
            '• Một sự kiện có thể xảy ra hoặc không xảy ra tùy theo kết quả thu được của phép thử.',
            'Ví dụ: Gieo một con xúc xắc 6 mặt. Liệt kê các kết quả thuận lợi cho sự kiện "số chấm là số nguyên tố".\n'
            'Bước 1: Tất cả kết quả có thể: {1; 2; 3; 4; 5; 6}.\n'
            'Bước 2: Lọc các số nguyên tố: {2; 3; 5} (nhớ 1 không phải số nguyên tố!).\n'
            'Kết luận: Có 3 kết quả thuận lợi.',
            'Lỗi hay sai: Đưa số 1 vào danh sách số nguyên tố hoặc đếm thiếu mặt 2.'
        ),
        (
            'Công thức tính Xác suất thực nghiệm',
            'Thực hiện phép thử lặp đi lặp lại n lần; gọi k là số lần sự kiện A xảy ra.\n'
            'Công thức Xác suất thực nghiệm của sự kiện A:\n'
            '• P(A) = k / n\n'
            'Nhận xét: Giá trị xác suất thực nghiệm luôn nằm từ 0 đến 1 (tức 0% đến 100%).',
            'Ví dụ: Một cầu thủ sút phạt đền 25 lần và ghi bàn 18 lần. Tính xác suất thực nghiệm ghi bàn.\n'
            'Bước 1: Tổng số lần thử n = 25; số lần thành công k = 18.\n'
            'Bước 2: P = 18/25 = 0,72 = 72%.\n'
            'Xác suất thực nghiệm sút hỏng là (25 − 18)/25 = 7/25 = 28%.',
            'Lỗi hay sai: Viết ngược phân số thành n/k = 25/18 (lớn hơn 1 — vô lý với xác suất!).'
        ),
        (
            'Dùng xác suất thực nghiệm để ước lượng số lượng',
            'Khi số lần thử n đủ lớn, xác suất thực nghiệm thường ổn định gần một giá trị.\n'
            'Ta có thể dùng P(A) để ƯỚC LƯỢNG số lần xảy ra trong một đợt thử lớn hơn (N × P(A)), nhưng luôn hiểu đây chỉ là con số dự báo chứ không phải đảm bảo tuyệt đối.',
            'Ví dụ: Kiểm tra 50 bóng đèn thấy có 2 bóng hỏng. Ước lượng trong lô 1 000 bóng có khoảng bao nhiêu bóng hỏng.\n'
            'Bước 1: Xác suất thực nghiệm bóng hỏng: 2/50 = 1/25 = 0,04 (4%).\n'
            'Bước 2: Ước lượng trong 1 000 bóng: 1 000 × 0,04 = 40 (bóng hỏng).',
            'Lỗi hay sai: Khẳng định "chắc chắn có đúng 40 bóng hỏng" — thực tế xác suất thực nghiệm chỉ cho giá trị ước lượng.'
        ),
    ],
}

def _svg_wrap(title, body):
    t = html.escape(title)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 470">'
        '<rect width="800" height="470" rx="20" fill="#fbfcf6"/>'
        f'<text x="30" y="42" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">{t}</text>'
        f'{body}</svg>'
    )

def custom_math_svg(uid, title):
    """High-clarity, labeled geometry & concept SVGs for Grades 5 and 6."""
    if uid == 'G05T06':
        body = (
            '<rect x="55" y="75" width="690" height="145" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="78" y="108" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Đơn vị Diện tích (mỗi bậc × 100)</text>'
            '<text x="78" y="150" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#2b5f47">km²  →  ha  →  dam²  →  m²  →  dm²  →  cm²</text>'
            '<text x="78" y="192" font-family="Arial,sans-serif" font-size="19" fill="#355849">Mốc nhớ: 1 ha = 10 000 m²  ·  1 km² = 100 ha  ·  1 m² = 100 dm²</text>'
            '<rect x="55" y="250" width="690" height="160" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="78" y="284" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#6f4b18">Đơn vị Thể tích (mỗi bậc × 1 000)</text>'
            '<text x="78" y="330" font-family="Arial,sans-serif" font-size="23" font-weight="700" fill="#8b5a19">m³   —(×1000)→   dm³ (lít)   —(×1000)→   cm³ (ml)</text>'
            '<text x="78" y="378" font-family="Arial,sans-serif" font-size="19" fill="#6f4b18">Mốc nhớ: 1 dm³ = 1 lít  ·  1 m³ = 1 000 lít</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T09':
        body = (
            # Left: Acute triangle with interior altitude
            '<polygon points="75,320 215,105 355,320" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="215" y1="105" x2="215" y2="320" stroke="#c85a32" stroke-width="3" stroke-dasharray="8 6"/>'
            '<polyline points="215,298 237,298 237,320" fill="none" stroke="#c85a32" stroke-width="2.5"/>'
            '<text x="208" y="92" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">A</text>'
            '<text x="54" y="336" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">B</text>'
            '<text x="362" y="336" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">C</text>'
            '<text x="224" y="220" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">h (cao)</text>'
            '<text x="180" y="352" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">đáy a</text>'
            '<text x="90" y="382" font-family="Arial,sans-serif" font-size="17" fill="#466357">Tam giác nhọn: đường cao ở trong</text>'
            # Right: Obtuse triangle with exterior altitude
            '<polygon points="465,320 675,320 735,115" fill="#f3e5c7" stroke="#8a5a1e" stroke-width="3"/>'
            '<line x1="675" y1="320" x2="735" y2="320" stroke="#8a5a1e" stroke-width="2" stroke-dasharray="6 6"/>'
            '<line x1="735" y1="115" x2="735" y2="320" stroke="#c85a32" stroke-width="3" stroke-dasharray="8 6"/>'
            '<polyline points="715,320 715,300 735,300" fill="none" stroke="#c85a32" stroke-width="2.5"/>'
            '<text x="742" y="225" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">h</text>'
            '<text x="545" y="352" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#8a5a1e">đáy a</text>'
            '<text x="455" y="382" font-family="Arial,sans-serif" font-size="17" fill="#6f4b18">Tam giác tù: đường cao nằm ngoài</text>'
            # Formula banner
            '<rect x="130" y="404" width="540" height="46" rx="12" fill="#244d3e"/>'
            '<text x="195" y="434" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#ffffff">S = (a × h) : 2   |   a = (S × 2) : h   |   h = (S × 2) : a</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T10':
        body = (
            '<polygon points="220,120 530,120 645,320 135,320" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="220" y1="120" x2="220" y2="320" stroke="#c85a32" stroke-width="3" stroke-dasharray="8 6"/>'
            '<polyline points="220,298 242,298 242,320" fill="none" stroke="#c85a32" stroke-width="2.5"/>'
            '<text x="330" y="102" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#2f664b">đáy bé a (song song b)</text>'
            '<text x="345" y="352" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#2f664b">đáy lớn b</text>'
            '<text x="232" y="232" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#c85a32">chiều cao h</text>'
            '<text x="580" y="210" font-family="Arial,sans-serif" font-size="18" fill="#5b6f65">cạnh bên</text>'
            '<rect x="110" y="395" width="580" height="50" rx="12" fill="#244d3e"/>'
            '<text x="155" y="427" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#ffffff">S = (a + b) × h : 2   |   h = (S × 2) : (a + b)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T11':
        body = (
            '<circle cx="245" cy="235" r="128" fill="#e2efd4" stroke="#2f664b" stroke-width="4"/>'
            '<line x1="117" y1="235" x2="373" y2="235" stroke="#2f664b" stroke-width="2.5" stroke-dasharray="7 5"/>'
            '<line x1="245" y1="235" x2="335" y2="145" stroke="#c85a32" stroke-width="3.5"/>'
            '<circle cx="245" cy="235" r="6" fill="#1d4436"/>'
            '<text x="235" y="264" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">O</text>'
            '<text x="295" y="182" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#c85a32">r</text>'
            '<text x="165" y="222" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">d = 2 × r</text>'
            '<rect x="425" y="105" width="330" height="260" rx="16" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="450" y="148" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Công thức cần nhớ</text>'
            '<text x="450" y="192" font-family="Arial,sans-serif" font-size="19" fill="#2f664b">• Đường kính: d = 2 × r</text>'
            '<text x="450" y="236" font-family="Arial,sans-serif" font-size="19" fill="#2f664b">• Chu vi: C = d × 3,14</text>'
            '<text x="450" y="266" font-family="Arial,sans-serif" font-size="19" fill="#2f664b">          C = r × 2 × 3,14</text>'
            '<text x="450" y="314" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">• Diện tích: S = r × r × 3,14</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T12':
        body = (
            # Rectangular prism
            '<polygon points="90,175 310,175 385,115 165,115" fill="#f1e1bc" stroke="#2f664b" stroke-width="2.5"/>'
            '<polygon points="310,175 385,115 385,285 310,345" fill="#c4dbb0" stroke="#2f664b" stroke-width="2.5"/>'
            '<rect x="90" y="175" width="220" height="170" fill="#e2efd4" stroke="#2f664b" stroke-width="2.5"/>'
            '<text x="175" y="372" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">dài a</text>'
            '<text x="355" y="330" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">rộng b</text>'
            '<text x="395" y="210" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">cao c</text>'
            '<text x="95" y="405" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">Sxq = (a + b) × 2 × c</text>'
            '<text x="95" y="435" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">V = a × b × c</text>'
            # Cube
            '<polygon points="515,180 655,180 705,135 565,135" fill="#f1e1bc" stroke="#8a5a1e" stroke-width="2.5"/>'
            '<polygon points="655,180 705,135 705,275 655,320" fill="#e3c68f" stroke="#8a5a1e" stroke-width="2.5"/>'
            '<rect x="515" y="180" width="140" height="140" fill="#f7ebd0" stroke="#8a5a1e" stroke-width="2.5"/>'
            '<text x="575" y="348" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#6f4b18">cạnh a</text>'
            '<text x="485" y="405" font-family="Arial,sans-serif" font-size="18" fill="#6f4b18">Stp = a × a × 6</text>'
            '<text x="485" y="435" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#6f4b18">V = a × a × a</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T13':
        body = (
            '<line x1="85" y1="165" x2="715" y2="165" stroke="#2f664b" stroke-width="4"/>'
            '<circle cx="85" cy="165" r="9" fill="#2f664b"/><circle cx="715" cy="165" r="9" fill="#c85a32"/>'
            '<text x="72" y="142" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">A</text>'
            '<text x="705" y="142" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">B</text>'
            '<text x="295" y="140" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#2f664b">Quãng đường s = v × t</text>'
            '<rect x="75" y="215" width="200" height="95" rx="14" fill="#e2efd4" stroke="#477659" stroke-width="2"/>'
            '<text x="112" y="255" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">s = v × t</text>'
            '<text x="102" y="288" font-family="Arial,sans-serif" font-size="16" fill="#466357">Quãng đường (km)</text>'
            '<rect x="300" y="215" width="200" height="95" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="342" y="255" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#6f4b18">v = s : t</text>'
            '<text x="332" y="288" font-family="Arial,sans-serif" font-size="16" fill="#6f4b18">Vận tốc (km/giờ)</text>'
            '<rect x="525" y="215" width="200" height="95" rx="14" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="568" y="255" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1e446b">t = s : v</text>'
            '<text x="558" y="288" font-family="Arial,sans-serif" font-size="16" fill="#35557a">Thời gian (giờ)</text>'
            '<text x="80" y="365" font-family="Arial,sans-serif" font-size="18" fill="#244d3e">• Ngược chiều gặp nhau: t = s : (v1 + v2)</text>'
            '<text x="80" y="400" font-family="Arial,sans-serif" font-size="18" fill="#244d3e">• Cùng chiều đuổi kịp: t = s : (v1 − v2)  ·  Chú ý: 30 phút = 0,5 giờ!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T02':
        body = (
            # Top-left: Visual doubling progression 2^0 -> 2^1 -> 2^2 -> 2^3
            '<rect x="30" y="66" width="450" height="194" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Lũy thừa = nhân lặp cùng một số (mỗi bước × 2)</text>'
            # 2^0 = 1
            '<circle cx="84" cy="158" r="9" fill="#2f664b"/>'
            '<text x="58" y="214" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">2⁰ = 1</text>'
            '<text x="53" y="236" font-family="Arial,sans-serif" font-size="13" fill="#466357">(quy ước)</text>'
            # Arrow 1
            '<line x1="112" y1="158" x2="148" y2="158" stroke="#c85a32" stroke-width="2.5"/>'
            '<polygon points="148,153 158,158 148,163" fill="#c85a32"/>'
            '<text x="122" y="146" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">×2</text>'
            # 2^1 = 2
            '<circle cx="176" cy="158" r="8.5" fill="#2f664b"/><circle cx="200" cy="158" r="8.5" fill="#2f664b"/>'
            '<text x="163" y="214" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">2¹ = 2</text>'
            '<text x="163" y="236" font-family="Arial,sans-serif" font-size="13" fill="#466357">1 số 2</text>'
            # Arrow 2
            '<line x1="218" y1="158" x2="252" y2="158" stroke="#c85a32" stroke-width="2.5"/>'
            '<polygon points="252,153 262,158 252,163" fill="#c85a32"/>'
            '<text x="228" y="146" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">×2</text>'
            # 2^2 = 4 (2x2)
            '<circle cx="282" cy="146" r="8" fill="#2f664b"/><circle cx="306" cy="146" r="8" fill="#2f664b"/>'
            '<circle cx="282" cy="170" r="8" fill="#2f664b"/><circle cx="306" cy="170" r="8" fill="#2f664b"/>'
            '<text x="268" y="214" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">2² = 4</text>'
            '<text x="275" y="236" font-family="Arial,sans-serif" font-size="13" fill="#466357">2 × 2</text>'
            # Arrow 3
            '<line x1="324" y1="158" x2="356" y2="158" stroke="#c85a32" stroke-width="2.5"/>'
            '<polygon points="356,153 366,158 356,163" fill="#c85a32"/>'
            '<text x="333" y="146" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">×2</text>'
            # 2^3 = 8 (4x2)
            '<circle cx="384" cy="146" r="7" fill="#c85a32"/><circle cx="404" cy="146" r="7" fill="#c85a32"/>'
            '<circle cx="424" cy="146" r="7" fill="#c85a32"/><circle cx="444" cy="146" r="7" fill="#c85a32"/>'
            '<circle cx="384" cy="170" r="7" fill="#c85a32"/><circle cx="404" cy="170" r="7" fill="#c85a32"/>'
            '<circle cx="424" cy="170" r="7" fill="#c85a32"/><circle cx="444" cy="170" r="7" fill="#c85a32"/>'
            '<text x="387" y="214" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">2³ = 8</text>'
            '<text x="383" y="236" font-family="Arial,sans-serif" font-size="13" fill="#8a441a">2 × 2 × 2</text>'
            # Top-right: Anatomy of a^n + common trap
            '<rect x="496" y="66" width="274" height="194" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="514" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Cấu tạo ký hiệu lũy thừa</text>'
            '<text x="536" y="162" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#1d4436">2</text>'
            '<text x="568" y="132" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#c85a32">3</text>'
            '<text x="598" y="158" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#2f664b">= 8</text>'
            '<text x="514" y="192" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• <tspan font-weight="700">2</tspan> là cơ số (số được nhân)</text>'
            '<text x="514" y="214" font-family="Arial,sans-serif" font-size="14" fill="#c85a32">• <tspan font-weight="700">3</tspan> là số mũ (số lần nhân)</text>'
            '<rect x="512" y="226" width="242" height="24" rx="6" fill="#fff0d8" stroke="#e4bc7c" stroke-width="1"/>'
            '<text x="522" y="242" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#9a4a12">⚠ 2³ = 8 (KHÔNG phải 2 × 3 = 6)</text>'
            # Bottom-left: Same-base rules
            '<rect x="30" y="276" width="300" height="172" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="305" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Quy tắc cùng cơ số (giữ nguyên a)</text>'
            '<rect x="46" y="318" width="268" height="38" rx="8" fill="#edf5e3"/>'
            '<text x="60" y="343" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">aᵐ × aⁿ = aᵐ⁺ⁿ <tspan font-size="13" font-weight="400" fill="#466357">(cộng mũ)</tspan></text>'
            '<rect x="46" y="364" width="268" height="38" rx="8" fill="#f7efdd"/>'
            '<text x="60" y="389" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#6f4b18">aᵐ : aⁿ = aᵐ⁻ⁿ <tspan font-size="13" font-weight="400" fill="#7b5a28">(trừ mũ)</tspan></text>'
            '<text x="48" y="429" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">VD: 2⁵ × 2³ : 2⁶ = 2⁵⁺³⁻⁶ = 2² = 4</text>'
            # Bottom-right: Order of operations
            '<rect x="346" y="276" width="424" height="172" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="364" y="305" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Thứ tự ưu tiên phép tính (từ trái sang phải)</text>'
            '<rect x="362" y="320" width="90" height="72" rx="10" fill="#e6eef7" stroke="#5b82ad" stroke-width="1.5"/>'
            '<text x="373" y="347" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">1. Ngoặc</text>'
            '<text x="371" y="373" font-family="Arial,sans-serif" font-size="14" fill="#2f567d">( ) → [ ] → { }</text>'
            '<rect x="462" y="320" width="92" height="72" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="470" y="347" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#a8431b">2. Lũy thừa</text>'
            '<text x="476" y="373" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#a8431b">aⁿ (ưu tiên)</text>'
            '<rect x="564" y="320" width="92" height="72" rx="10" fill="#e2efd4" stroke="#477659" stroke-width="1.5"/>'
            '<text x="572" y="347" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3. Nhân · Chia</text>'
            '<text x="588" y="373" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">×   và   :</text>'
            '<rect x="666" y="320" width="90" height="72" rx="10" fill="#f3f6ec" stroke="#859e83" stroke-width="1.5"/>'
            '<text x="673" y="347" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#355244">4. Cộng · Trừ</text>'
            '<text x="688" y="373" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#355244">+   và   −</text>'
            '<text x="364" y="429" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">VD: 2 + 3 × 2² = 2 + 3 × 4 = 14 <tspan font-weight="400" fill="#9a4a12">(không cộng 2+3 trước!)</tspan></text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T09':
        body = (
            # L-shape with dashed cut line and missing corner
            '<polygon points="95,115 395,115 395,215 275,215 275,325 95,325" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<rect x="275" y="215" width="120" height="110" fill="#f7e5d6" fill-opacity="0.7" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="7 5"/>'
            '<line x1="95" y1="215" x2="275" y2="215" stroke="#2f664b" stroke-width="2" stroke-dasharray="6 5"/>'
            '<text x="215" y="102" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">12 m</text>'
            '<text x="48" y="230" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">8 m</text>'
            '<text x="292" y="276" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">Khuyết 4×3</text>'
            '<rect x="445" y="110" width="315" height="240" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="468" y="148" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Hai cách tính diện tích</text>'
            '<text x="468" y="188" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">1) Trừ phần khuyết:</text>'
            '<text x="468" y="216" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">   S = 12 × 8 − 4 × 3 = 84 m²</text>'
            '<text x="468" y="262" font-family="Arial,sans-serif" font-size="18" fill="#8a5a1e">2) Chu vi theo đường bao:</text>'
            '<text x="468" y="290" font-family="Arial,sans-serif" font-size="18" fill="#8a5a1e">   C = (12 + 8) × 2 = 40 m</text>'
            '<text x="95" y="395" font-family="Arial,sans-serif" font-size="18" fill="#355849">Cắt ngang/dọc thành hình chữ nhật nhỏ hoặc lấy hình lớn trừ góc khuyết.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T10':
        body = (
            # Left: Rectangle with 2 axes of symmetry
            '<rect x="80" y="135" width="250" height="160" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="205" y1="95" x2="205" y2="335" stroke="#c85a32" stroke-width="3" stroke-dasharray="8 6"/>'
            '<line x1="45" y1="215" x2="365" y2="215" stroke="#c85a32" stroke-width="3" stroke-dasharray="8 6"/>'
            '<text x="85" y="370" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Đối xứng trục (gấp đôi trùng khít)</text>'
            '<text x="85" y="398" font-family="Arial,sans-serif" font-size="17" fill="#466357">Hình chữ nhật có 2 trục đối xứng</text>'
            # Right: Parallelogram with center of symmetry O
            '<polygon points="485,135 710,135 655,295 430,295" fill="#f3e5c7" stroke="#8a5a1e" stroke-width="3"/>'
            '<line x1="485" y1="135" x2="655" y2="295" stroke="#8a5a1e" stroke-width="2" stroke-dasharray="6 5"/>'
            '<line x1="710" y1="135" x2="430" y2="295" stroke="#8a5a1e" stroke-width="2" stroke-dasharray="6 5"/>'
            '<circle cx="570" cy="215" r="7" fill="#c85a32"/>'
            '<text x="582" y="210" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">O</text>'
            '<text x="470" y="125" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#6f4b18">A</text>'
            '<text x="662" y="315" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#6f4b18">A′</text>'
            '<text x="435" y="370" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#6f4b18">Đối xứng tâm (quay 180° quanh O)</text>'
            '<text x="435" y="398" font-family="Arial,sans-serif" font-size="17" fill="#6f4b18">Hình bình hành có tâm O, không có trục</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T11':
        body = (
            '<line x1="90" y1="210" x2="710" y2="210" stroke="#2f664b" stroke-width="4"/>'
            '<circle cx="150" cy="210" r="8" fill="#1d4436"/><circle cx="400" cy="210" r="9" fill="#c85a32"/><circle cx="650" cy="210" r="8" fill="#1d4436"/>'
            # Equal tick marks
            '<line x1="270" y1="196" x2="280" y2="224" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="520" y1="196" x2="530" y2="224" stroke="#c85a32" stroke-width="3"/>'
            '<text x="140" y="182" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">A</text>'
            '<text x="390" y="182" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#c85a32">M (trung điểm)</text>'
            '<text x="642" y="182" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">B</text>'
            '<text x="245" y="255" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">AM = 5 cm</text>'
            '<text x="495" y="255" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">MB = 5 cm</text>'
            '<rect x="115" y="315" width="570" height="96" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="142" y="352" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">M là trung điểm AB khi thỏa ĐỦ 2 điều kiện:</text>'
            '<text x="142" y="388" font-family="Arial,sans-serif" font-size="19" fill="#2f664b">1) M nằm giữa A và B (AM + MB = AB)   và   2) MA = MB = AB : 2</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T12':
        body = (
            # Acute
            '<line x1="70" y1="215" x2="190" y2="215" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="70" y1="215" x2="155" y2="125" stroke="#2f664b" stroke-width="3.5"/>'
            '<path d="M 115 215 A 45 45 0 0 0 101 182" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="72" y="250" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Nhọn (&lt; 90°)</text>'
            # Right
            '<line x1="255" y1="215" x2="365" y2="215" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="255" y1="215" x2="255" y2="115" stroke="#2f664b" stroke-width="3.5"/>'
            '<polyline points="255,190 280,190 280,215" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="250" y="250" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Vuông (90°)</text>'
            # Obtuse
            '<line x1="470" y1="215" x2="575" y2="215" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="470" y1="215" x2="415" y2="130" stroke="#2f664b" stroke-width="3.5"/>'
            '<path d="M 510 215 A 40 40 0 0 0 448 182" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="425" y="250" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Tù (90°–180°)</text>'
            # Straight
            '<line x1="615" y1="215" x2="755" y2="215" stroke="#2f664b" stroke-width="3.5"/>'
            '<circle cx="685" cy="215" r="5" fill="#c85a32"/>'
            '<path d="M 720 215 A 35 35 0 0 0 650 215" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="640" y="250" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Bẹt (180°)</text>'
            # Supplementary angles example
            '<rect x="115" y="305" width="570" height="115" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="145" y="346" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Hai góc kề bù có tổng bằng 180°</text>'
            '<text x="145" y="384" font-family="Arial,sans-serif" font-size="19" fill="#2f664b">Ví dụ: ∠xOy = 65°  ⇒  ∠yOz = 180° − 65° = 115° (đặt đúng vạch 0°)</text>'
        )
        return _svg_wrap(title, body)

    return None

def apply_deep_grade56(units, assets_dir, titles=None):
    """Apply deep lessons, structured overviews, and custom SVGs for Grade 5 & 6 units."""
    from deep_math_g5_v2 import GRADE5_LESSONS_V2
    from deep_math_g6_v2 import GRADE6_LESSONS_V2
    from overviews_math_g5 import GRADE5_OVERVIEWS
    from overviews_math_g6 import GRADE6_OVERVIEWS
    from custom_svgs_g56 import custom_math_svg_extra
    titles = titles or {}
    all_deep = {}
    all_deep.update(GRADE5_LESSONS)
    all_deep.update(GRADE6_LESSONS)
    all_deep.update(GRADE5_LESSONS_V2)
    all_deep.update(GRADE6_LESSONS_V2)
    all_overviews = {}
    all_overviews.update(GRADE5_OVERVIEWS)
    all_overviews.update(GRADE6_OVERVIEWS)
    for uid, lesson_tuples in all_deep.items():
        if uid not in units:
            continue
        units[uid]['lessons'] = [
            dict(title=t, body=b, example=e, trap=tr)
            for (t, b, e, tr) in lesson_tuples
        ]
        if uid in all_overviews:
            units[uid]['overview'] = all_overviews[uid]
        svg_text = custom_math_svg(uid, titles.get(uid, uid)) or custom_math_svg_extra(uid, titles.get(uid, uid))
        if svg_text:
            (assets_dir / f'{uid}.svg').write_text(svg_text, encoding='utf-8')
