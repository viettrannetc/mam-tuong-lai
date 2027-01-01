"""Deep, step-by-step Vietnamese Math theory & custom geometry SVGs for Grades 1, 2, and 3."""
import html

# Each entry maps unit_id -> list of 3 lessons: (title, body, example, trap)
# Multiline strings use '\n' so the UI renders crisp paragraphs and step-by-step blocks.

GRADE1_LESSONS = {
    'G01T01': [
        (
            'Đếm đúng từng vật & Số 0 đến 10',
            'Quy tắc đếm không nhầm:\n'
            '• Chạm tay vào từng vật và đếm từ 1. Mỗi vật chỉ đếm một lần.\n'
            '• Em đếm “một, hai, ba” rồi hết kẹo. Số cuối là 3. Vậy em có 3 viên kẹo.\n'
            '• Giỏ trống, không có quả táo nào. Em nói “Có 0 quả táo”.',
            'Ví dụ: Có mấy viên kẹo? 🍬 🍬 🍬 🍬 🍬 🍬 🍬\n'
            'Bước 1: Đếm lần lượt từ trái sang phải: 1, 2, 3, 4, 5, 6, 7.\n'
            'Bước 2: Không còn viên kẹo nào chưa đếm. Số đọc cuối cùng là 7 nên có tất cả 7 viên kẹo.',
            'Nếu kẹo xếp thành vòng tròn, em đánh dấu viên đầu tiên. Đi hết một vòng thì dừng lại trước khi đếm viên đó lần nữa.'
        ),
        (
            'Tách và gộp số trong phạm vi 10',
            'Hai tay em có tất cả 6 que tính. Em thử chia số que ấy cho hai tay theo nhiều cách.\n'
            '• Tay trái cầm 5 que, tay phải cầm 1 que. Chuyển 1 que từ trái sang phải, em có 4 que và 2 que. Chuyển thêm 1 que nữa thì mỗi tay có 3 que.\n'
            '• Gộp 4 que và 2 que lại, em vẫn có 6 que. Dù em đếm tay nào trước, số que cũng bằng nhau sau khi gộp.\n'
            'Em thử với 10 que. Đặt 9 que bên trái, 1 que bên phải. Chuyển dần từng que sang phải, em sẽ thấy 8 và 2, 7 và 3, 6 và 4, rồi 5 và 5.',
            'Ví dụ: Có tất cả mấy chấm? 🔵🔵🔵🔵🔵  🟡🟡🟡\n'
            'Bước 1: Nhìn nhanh nhóm chấm xanh có 5 chấm, không cần đếm lại từ 1.\n'
            'Bước 2: Đếm thêm 3 chấm vàng: 6, 7, 8.\n'
            'Kết luận: Gộp 5 và 3 được 8 (tách 8 được 5 và 3).',
            'Lỗi hay sai: Nghĩ rằng mỗi số chỉ tách được theo một cách duy nhất. Thực ra 7 có thể tách thành 6 và 1, 5 và 2, hoặc 4 và 3.'
        ),
        (
            'Đếm từng nhóm rồi đếm lại',
            'Quả dâu nằm rải rác dễ làm em đếm trùng. Em thử xếp thành hai nhóm.\n'
            '• Xếp 5 quả sang bên trái. Đếm tiếp từ 6 khi chạm vào quả đầu tiên bên phải.\n'
            '• Thử lại từ bên phải. Chạm vào quả ngoài cùng bên phải và đọc “một”. Đi dần sang trái, đếm tiếp “hai, ba…” cho đến hết.',
            'Ví dụ: Đĩa bên trái có 5 quả dâu 🍓 🍓 🍓 🍓 🍓. Đĩa bên phải có 4 quả dâu 🍓 🍓 🍓 🍓. Cả hai đĩa có mấy quả dâu?\n'
            'Bước 1: Đếm nhóm bên trái được 5 quả. Đếm thêm nhóm bên phải được 6, 7, 8, 9.\n'
            'Bước 2: Bắt đầu từ quả ngoài cùng bên phải. Đếm 1, 2, 3, 4 rồi đếm tiếp 5, 6, 7, 8, 9. Đổi hướng đếm, em vẫn được 9 quả.',
            'Em kéo các quả dâu ra xa nhau. Hàng dâu dài hơn nhưng em không thêm quả nào nên số quả vẫn như cũ.'
        ),
    ],
    'G01T02': [
        (
            'So sánh nhiều hơn, ít hơn và bằng nhau',
            'Cách so sánh hai nhóm đồ vật:\n'
            '• Ghép đôi 1 vật bên này với 1 vật bên kia.\n'
            '• Nhóm nào còn thừa ra vật chưa có cặp thì nhóm đó NHIỀU HƠN; nhóm hết trước thì ÍT HƠN.\n'
            '• Nếu ghép vừa khít không bên nào thừa thì hai nhóm BẰNG NHAU.',
            'Ví dụ: Có 6 cái cốc và 4 cái thìa. Cốc hay thìa nhiều hơn? Nhiều hơn mấy cái?\n'
            'Bước 1: Đặt mỗi cái thìa vào một cái cốc.\n'
            'Bước 2: Hết 4 cái thìa nhưng vẫn thừa 2 cái cốc.\n'
            'Kết luận: Số cốc nhiều hơn số thìa (6 > 4); số thìa ít hơn số cốc (4 < 6).',
            'Lỗi hay sai: Nhìn quả bưởi to hơn quả nhãn nên nói 2 quả bưởi nhiều hơn 5 quả nhãn. So sánh số lượng chỉ đếm SỐ QUẢ, không nhìn kích thước!'
        ),
        (
            'Dùng đúng dấu >, <, = và mẹo miệng cá sấu',
            'Ba dấu so sánh quan trọng:\n'
            '• Dấu > đọc là "lớn hơn" (ví dụ: 8 > 5).\n'
            '• Dấu < đọc là "bé hơn" (ví dụ: 3 < 7).\n'
            '• Dấu = đọc là "bằng" (ví dụ: 6 = 6).\n'
            'Mẹo dễ nhớ: Miệng nhọn của dấu luôn hướng về SỐ BÉ, miệng mở rộng như miệng cá sấu luôn hướng về SỐ LỚN.',
            'Ví dụ: Điền dấu >, < hoặc = vào chỗ chấm: 4 ... 9 và 7 ... 5.\n'
            'Bước 1: So 4 và 9: 9 lớn hơn nên miệng mở hướng về 9 → viết 4 < 9.\n'
            'Bước 2: So 7 và 5: 7 lớn hơn nên miệng mở hướng về 7 → viết 7 > 5.',
            'Lỗi hay sai: Viết nhầm chiều dấu > thành < khi đọc nhanh. Hãy kiểm tra lại: đầu nhọn đã chỉ vào số bé hơn chưa?'
        ),
        (
            'Sắp xếp các số theo thứ tự từ bé đến lớn và ngược lại',
            'Trên tia số 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10:\n'
            '• Trên tia số này, số bên trái bé hơn số bên phải. Nếu các thẻ chưa xếp, thẻ bên trái có thể lớn hơn. Ví dụ, trong hai thẻ 7, 2 thì 7 vẫn lớn hơn 2.\n'
            '• Khi xếp từ bé đến lớn: chọn số bé nhất viết trước, gạch số đó đi rồi chọn tiếp.\n'
            '• Khi xếp từ lớn đến bé: làm ngược lại, chọn số lớn nhất trước.',
            'Ví dụ: Xếp các số 7, 2, 9, 5 theo thứ tự từ bé đến lớn.\n'
            'Bước 1: Trong 4 số, số bé nhất là 2 → viết 2.\n'
            'Bước 2: Còn 7, 9, 5 → bé nhất là 5 → viết 5.\n'
            'Bước 3: Còn 7 và 9 → viết 7 rồi đến 9. Kết quả: 2, 5, 7, 9.',
            'Lỗi hay sai: Đề yêu cầu xếp "từ lớn đến bé" nhưng quen tay xếp "từ bé đến lớn", hoặc bỏ sót một số trong dãy ban đầu.'
        ),
    ],
    'G01T03': [
        (
            'Thêm từng chiếc bút rồi đếm tiếp',
            'Có 5 bút chì và 3 bút mực. Muốn biết có tất cả mấy chiếc bút, em gộp hai nhóm lại.\n'
            'Em đã biết có 5 bút chì. Chỉ vào 3 bút mực và đếm tiếp 6, 7, 8. Em có 8 chiếc bút.\n'
            'Em viết 5 + 3 = 8. Đếm bút mực trước rồi đến bút chì cũng được 8 chiếc. Vậy 3 + 5 = 8.',
            'Ví dụ: Tính 6 + 3.\n'
            'Bước 1: Giữ số lớn là 6 trong đầu.\n'
            'Bước 2: Xòe 3 ngón tay và đếm tiếp sau 6: 7, 8, 9.\n'
            'Kết luận: 6 + 3 = 9.',
            'Em đã có 6 chiếc bút. Chiếc mới đầu tiên là chiếc thứ 7. Chỉ vào từng chiếc mới rồi đếm 7, 8, 9. Có đúng ba lần đếm thêm.'
        ),
        (
            'Cộng với số 0 & Bảng cộng trong phạm vi 10',
            'Quy tắc đặc biệt với số 0:\n'
            '• Bất kỳ số nào cộng với 0 cũng bằng chính số đó: 5 + 0 = 5; 0 + 8 = 8.\n'
            '• Học thuộc các phép cộng có kết quả bằng 10: 9 + 1, 8 + 2, 7 + 3, 6 + 4, 5 + 5.',
            'Ví dụ: Tính 2 + 7 và 0 + 9.\n'
            'Bước 1: Với 2 + 7, đổi chỗ thành 7 + 2 cho nhanh: giữ 7, đếm thêm 8, 9 → kết quả 9.\n'
            'Bước 2: Với 0 + 9, cộng với 0 không thêm gì → kết quả 9.',
            'Lỗi hay sai: Tưởng rằng 5 + 0 = 0 (nhầm sang phép nhân sau này). Có 5 cái kẹo, thêm 0 cái kẹo thì vẫn còn nguyên 5 cái kẹo!'
        ),
        (
            'Cộng nhiều số liên tiếp & Bài toán thêm vào',
            'Khi có phép cộng ba số (ví dụ 3 + 4 + 2):\n'
            '• Tính lần lượt từ trái sang phải: lấy số thứ nhất cộng số thứ hai, được bao nhiêu cộng tiếp số thứ ba.\n'
            '• Nếu biết số kẹo trong từng túi và muốn biết hai túi có tất cả bao nhiêu, em cộng hai số lại.',
            'Ví dụ: Trên cành có 4 con chim, bay đến thêm 3 con nữa, rồi lại thêm 2 con nữa. Hỏi có tất cả mấy con chim?\n'
            'Bước 1: Viết phép tính: 4 + 3 + 2.\n'
            'Bước 2: Tính 4 + 3 = 7, sau đó 7 + 2 = 9 (con chim).',
            'Lỗi hay sai: Quên cộng số thứ ba trong dãy tính (chỉ tính 4 + 3 = 7 rồi dừng lại).'
        ),
    ],
    'G01T04': [
        (
            'Ý nghĩa phép trừ: Bớt đi và Tìm phần còn lại',
            'Phép trừ (−) dùng khi BỚT ĐI, ăn mất, bay đi hoặc cho đi.\n'
            '• Cách làm trực quan: Vẽ số chấm ban đầu, gạch bỏ đúng số chấm lấy đi rồi đếm số chấm còn lại.\n'
            '• Hoặc đếm lùi từ số ban đầu đúng bằng số bị bớt.',
            'Ví dụ: Tính 9 − 4.\n'
            'Bước 1: Giữ 9, đếm lùi 4 bước: 8, 7, 6, 5.\n'
            'Bước 2: Kiểm tra bằng phép cộng ngược: 5 + 4 = 9 (đúng!).\n'
            'Kết luận: 9 − 4 = 5.',
            'Lúc đầu có 9 que. Bớt 1 que mới là bước lùi đầu tiên, còn 8 que. Bớt tiếp từng que, em đếm 7, 6, 5. Vậy đã bớt đúng 4 que.'
        ),
        (
            'Trừ với 0 & Hai số giống nhau trừ cho nhau',
            'Hai quy tắc rất dễ nhớ:\n'
            '• Một số trừ đi 0 vẫn bằng chính số đó: 7 − 0 = 7.\n'
            '• Một số trừ đi chính nó luôn bằng 0: 6 − 6 = 0.\n'
            '• Mối quan hệ cộng – trừ: Từ 4 + 5 = 9 ta biết ngay 9 − 4 = 5 và 9 − 5 = 4.',
            'Ví dụ: Tìm số thích hợp: 8 − 8 = ? và 8 − 3 = ?\n'
            'Bước 1: 8 − 8 = 0 (lấy đi hết cả 8 cái thì còn 0).\n'
            'Bước 2: Nhớ 3 + 5 = 8 nên 8 − 3 = 5.',
            'Em có 7 chiếc bánh. Cho bạn 3 chiếc thì em còn 4 chiếc. Nếu chỉ có 3 chiếc, em có thể cho bạn 7 chiếc được không? Em chỉ có thể cho nhiều nhất 3 chiếc. Vì vậy, khi tính số bánh còn lại, hãy viết số bánh em có trước dấu trừ.'
        ),
        (
            'Tính liên tiếp cộng trừ & Bài toán còn lại',
            'Mai có 8 viên kẹo. Mai cho An 3 viên rồi mẹ cho Mai thêm 4 viên. Bây giờ Mai có mấy viên?\n'
            'Mai cho đi 3 viên, còn 8 − 3 = 5 viên. Mai nhận thêm 4 viên, có 5 + 4 = 9 viên.\n'
            'Em viết 8 − 3 + 4. Đọc từ trái sang phải, em thấy việc nào xảy ra trước thì tính trước.',
            'Ví dụ: Tính 10 − 4 + 2.\n'
            'Bước 1: Tính từ trái sang phải: 10 − 4 = 6.\n'
            'Bước 2: Lấy 6 cộng tiếp 2: 6 + 2 = 8.\n'
            'Kết luận: 10 − 4 + 2 = 8.',
            'Em có 10 que. Cho bạn 4 que, rồi bạn trả lại 2 que. Em nhận lại 2 nên có 6 + 2 = 8 que. Nếu bạn xin thêm 2 que nữa thì em mới phải bớt tiếp 2, còn 6 − 2 = 4 que.'
        ),
    ],
    'G01T05': [
        (
            'Vị trí trong không gian: Trên – dưới, trái – phải, trước – sau',
            'Để nói đúng vị trí của một vật, em cần xác định rõ so với vật làm mốc:\n'
            '• Trên / dưới: Quyển sách ở TRÊN mặt bàn; đôi dép ở DƯỚI gầm bàn.\n'
            '• Trái / phải: Tay cầm bút viết (với đa số bạn) là bên PHẢI, tay giữ vở là bên TRÁI.\n'
            '• Trước / sau / ở giữa: Bạn đứng đầu hàng ở TRƯỚC, bạn đứng cuối ở SAU.',
            'Ví dụ: Ba đồ chơi xếp thành hàng ngang từ trái sang phải: ô tô, gấu bông, quả bóng. Đồ chơi nào ở giữa? Hai bên là đồ chơi nào?\n'
            'Bước 1: Gấu bông nằm Ở GIỮA xe ô tô và quả bóng.\n'
            'Bước 2: Xe ô tô nằm bên TRÁI gấu bông; quả bóng nằm bên PHẢI gấu bông.',
            'Lỗi hay sai: Nhầm tay trái và tay phải, hoặc quên nói rõ đang so vị trí với vật nào.'
        ),
        (
            'Lăn hay xếp chồng? Khối hộp chữ nhật & Khối lập phương',
            'Phân biệt các hình khối quen thuộc quanh em:\n'
            '• Khối lập phương (con xúc xắc, khối ru-bích): có 6 mặt đều là HÌNH VUÔNG bằng nhau, xếp chồng rất vững, không tự lăn tròn.\n'
            '• Khối hộp chữ nhật (hộp sữa, quyển sách, viên gạch): có 6 mặt phẳng là hình chữ nhật, xếp chồng được.\n'
            '• Quả bóng (khối cầu) có mặt cong nên LĂN được mọi hướng, không xếp chồng lên nhau được.',
            'Ví dụ: Em có một hộp phấn, một con xúc xắc và một quả bóng bàn. Vật nào dễ lăn? Vật nào dễ xếp chồng?\n'
            'Bước 1: Hộp phấn có dạng khối hộp chữ nhật; con xúc xắc có dạng khối lập phương → cả hai đều xếp chồng lên nhau được.\n'
            'Bước 2: Quả bóng bàn tròn đều → lăn được nhưng không xếp chồng vững được.',
            'Lỗi hay sai: Gọi khối lập phương (vật 3 chiều cầm nắm được) là "hình vuông" (hình phẳng vẽ trên giấy).'
        ),
        (
            'Nhận dạng hình vuông, hình chữ nhật, hình tròn, hình tam giác',
            'Cách nhận ra 4 hình phẳng dựa vào cạnh và góc (không phụ thuộc màu sắc hay hướng đặt):\n'
            '• Hình tam giác: có 3 cạnh thẳng và 3 góc.\n'
            '• Hình vuông có 4 cạnh dài bằng nhau. Cả 4 góc đều vừa khít với góc của một tờ giấy hình chữ nhật. Ta gọi đó là góc vuông.\n'
            '• Hình chữ nhật có 4 góc vuông. Hai cạnh đối diện dài bằng nhau. Tấm bảng lớp thường có dạng hình chữ nhật.\n'
            '• Hình tròn: có đường bao cong khép kín, không có cạnh thẳng hay góc nhọn.',
            'Ví dụ: Cô giáo xoay nghiêng một hình vuông sao cho một đỉnh chĩa lên trên. Hình đó có còn là hình vuông không?\n'
            'Em xoay một mảnh giấy vuông. Đưa góc một tờ giấy khác ướm vào từng góc. Cả bốn góc vẫn vừa khít. Mảnh giấy vẫn có bốn cạnh bằng nhau.\n'
            'Em chỉ đổi hướng đặt mảnh giấy. Hình đó vẫn là hình vuông.',
            'Lỗi hay sai: Thấy hình vuông xoay nghiêng thì tưởng không phải hình vuông, hoặc đếm nhầm hình ghép từ 2 tam giác.'
        ),
    ],
    'G01T06': [
        (
            'Một chục và các số từ 11 đến 20',
            'Em có 14 que tính. Cứ đủ 10 que, em bó lại thành một bó. Còn mấy que rời?\n'
            'Một bó 10 que là một chục. Mỗi que rời là một đơn vị.\n'
            'Có 1 bó và 4 que rời. Viết 1 ở bên trái để chỉ số bó chục. Viết 4 ở bên phải để chỉ số que rời. Ta được 14, đọc là mười bốn.\n'
            'Có 2 bó và không còn que rời. Em viết 20, đọc là hai mươi.',
            'Ví dụ: Em có 1 bó 10 que tính và 6 que tính rời. Có tất cả mấy que?\n'
            'Bước 1: 1 bó là 1 chục (10), thêm 6 que rời là 6 đơn vị.\n'
            'Bước 2: Ghép lại được số 16 (đọc là mười sáu).',
            'Lỗi hay sai: Viết số "mười sáu" thành 106 vì nghĩ 10 ghép với 6. Nhớ là số có 2 chữ số: chữ số 1 ở hàng chục, chữ số 6 ở hàng đơn vị → 16!'
        ),
        (
            'Số liền trước, số liền sau & So sánh số đến 20',
            'Trên dãy số 0, 1, 2, ..., 19, 20:\n'
            '• Số liền sau lớn hơn số đã cho 1 đơn vị (liền sau 15 là 16).\n'
            '• Số liền trước bé hơn số đã cho 1 đơn vị (liền trước 15 là 14).\n'
            '• Số có 2 chữ số luôn lớn hơn số có 1 chữ số (ví dụ 11 > 9).',
            'Ví dụ: Tìm số liền trước và số liền sau của 18.\n'
            'Bước 1: Đếm lùi 1 từ 18 được 17 → số liền trước là 17.\n'
            'Bước 2: Đếm thêm 1 từ 18 được 19 → số liền sau là 19.',
            'Lỗi hay sai: Đổi ngược vị trí hai chữ số như viết 12 thành 21 (12 gồm 1 chục 2 đơn vị, còn 21 gồm 2 chục 1 đơn vị).'
        ),
        (
            'Cộng trừ dạng 10 + 4 và 14 − 4, 14 − 10',
            'Khi đã hiểu cấu tạo chục – đơn vị, em nhẩm rất nhanh:\n'
            '• 10 + 7 = 17 (1 chục ghép thêm 7 đơn vị).\n'
            '• 17 − 7 = 10 (bớt đi 7 đơn vị còn lại tròn 1 chục).\n'
            '• 17 − 10 = 7 (bớt đi 1 chục còn lại 7 đơn vị).',
            'Ví dụ: Tính nhẩm 10 + 5 và 19 − 9.\n'
            'Bước 1: 10 + 5 = 15 (1 chục và 5 đơn vị).\n'
            'Bước 2: 19 − 9 = 10 (19 gồm 1 chục và 9 đơn vị, bớt 9 đơn vị còn 1 chục).',
            'Lỗi hay sai: Quên cấu tạo số nên phải đếm từng ngón tay rất lâu và dễ nhầm.'
        ),
    ],
    'G01T07': [
        (
            'Gộp cho đủ 10 (Cộng qua 10 bằng tách số)',
            'Khi cộng hai số có tổng lớn hơn 10 (như 8 + 5, 9 + 4):\n'
            '• Cách làm "Gộp cho đủ 10": Xem số đầu cần thêm mấy để tròn 10.\n'
            '• Tách số thứ hai thành hai phần: phần để gộp đủ 10 và phần còn lại.\n'
            '• Lấy 10 cộng với phần còn lại sẽ ra ngay đáp số!',
            'Ví dụ: Tính 8 + 5.\n'
            'Bước 1: Số 8 cần thêm 2 để đủ 10.\n'
            'Bước 2: Tách 5 thành 2 và 3.\n'
            'Bước 3: Gộp 8 + 2 = 10, rồi cộng tiếp 3: 10 + 3 = 13.',
            'Lỗi hay sai: Tách 5 thành 2 và 3, cộng 8 + 2 = 10 xong lại cộng nhầm với cả 5 (ra 15 thay vì 13).'
        ),
        (
            'Cộng 9, 8, 7, 6 với một số trong phạm vi 20',
            'Mẹo nhớ nhanh cho từng số đầu:\n'
            '• 9 cộng với một số: tách 1 ở số sau cho 9 thành 10 (9 + 6 = 10 + 5 = 15).\n'
            '• 8 cộng với một số: tách 2 ở số sau cho 8 thành 10 (8 + 7 = 10 + 5 = 15).\n'
            '• 7 cộng với một số: tách 3 ở số sau cho 7 thành 10 (7 + 6 = 10 + 3 = 13).',
            'Ví dụ: Tính 9 + 7 và 7 + 5.\n'
            'Bước 1: 9 + 7: tách 7 = 1 + 6 → (9 + 1) + 6 = 10 + 6 = 16.\n'
            'Bước 2: 7 + 5: tách 5 = 3 + 2 → (7 + 3) + 2 = 10 + 2 = 12.',
            'Lỗi hay sai: Gặp phép tính 4 + 9 vẫn tách số 9 rất khó; hãy đổi chỗ thành 9 + 4 để tách 4 = 1 + 3 cực nhanh!'
        ),
        (
            'Giải bài toán có lời văn cộng qua 10',
            'Quy trình 3 bước giải bài toán có lời văn:\n'
            '• Bước 1: Đọc kỹ xem lúc đầu có mấy và thêm vào mấy.\n'
            '• Bước 2: Viết phép tính cộng phù hợp và tính bằng cách gộp đủ 10.\n'
            '• Bước 3: Kiểm tra lại đơn vị (quả, quyển, bạn...) và trả lời đầy đủ.',
            'Ví dụ: Lan có 8 nhãn vở, mẹ mua thêm cho Lan 6 nhãn vở nữa. Hỏi Lan có tất cả bao nhiêu nhãn vở?\n'
            'Bước 1: Phép tính: 8 + 6.\n'
            'Bước 2: Tách 6 = 2 + 4 → 8 + 2 + 4 = 10 + 4 = 14.\n'
            'Trả lời: Lan có tất cả 14 nhãn vở.',
            'Lỗi hay sai: Tính nhầm 8 + 6 = 12 hoặc 13 do đếm ngón tay bị lệch một số.'
        ),
    ],
    'G01T08': [
        (
            'Trừ để được 10 rồi trừ tiếp (Trừ qua 10)',
            'Có 13 que tính. Em đặt 10 que bên trái và 3 que bên phải. Em cần cất 5 que.\n'
            'Cất 3 que bên phải trước. Trên bàn còn 10 que.\n'
            'Cần cất 5 que mà đã cất 3 que. Còn phải cất 5 − 3 = 2 que nữa.\n'
            'Cất thêm 2 que ở bên trái. Đếm lùi từ 10 hai bước, được 9 rồi 8. Còn 8 que. Lấy ra lại 5 que vừa cất, em có đủ 13 que.',
            'Ví dụ: Tính 13 − 5.\n'
            'Bước 1: 13 cần trừ 3 để về tròn 10.\n'
            'Bước 2: Tách 5 thành 3 và 2.\n'
            'Bước 3: 13 − 3 = 10, sau đó 10 − 2 = 8.\n'
            'Kiểm tra ngược: 8 + 5 = 13 (đúng!).',
            'Em vừa cất 3 que rồi cất 2 que. Thử đếm số que đã cất. Có đủ 5 que chưa? Cộng số que trên bàn với số que đã cất để kiểm tra.'
        ),
        (
            'Bảng trừ 11, 12, 13, 14, 15, 16, 17, 18 trừ đi một số',
            'Cách kiểm tra phép trừ cực chắc:\n'
            '• Muốn biết 15 − 8 bằng mấy, em có thể nghĩ ngược: "8 cộng thêm mấy để bằng 15?" (8 + 7 = 15 → 15 − 8 = 7).\n'
            '• Mẹo nhanh: 11 trừ đi số nào thì tách số đó thành 1 và phần còn; 12 thì tách 2 và phần còn.',
            'Ví dụ: Tính 12 − 7 và 16 − 9.\n'
            'Bước 1: 12 − 7 = 12 − 2 − 5 = 10 − 5 = 5.\n'
            'Bước 2: 16 − 9 = 16 − 6 − 3 = 10 − 3 = 7.',
            'Khi tính 16 − 9, em tách 9 thành 6 và 3. Bớt 6 để còn 10, rồi bớt tiếp 3 để còn 7. Em thử cộng lại 7 + 9 xem có được 16 không?'
        ),
        (
            'Bài toán bớt đi & So sánh hơn kém trong phạm vi 20',
            'Phép trừ còn dùng để trả lời hai dạng câu hỏi:\n'
            '• Còn lại bao nhiêu? (Lấy số ban đầu trừ số đã bớt).\n'
            '• Nhóm này nhiều hơn (hoặc ít hơn) nhóm kia mấy vật? (Lấy số lớn trừ số bé).',
            'Ví dụ: Trong rổ có 14 quả cam, đã ăn hết 6 quả. Hỏi trong rổ còn lại bao nhiêu quả cam?\n'
            'Bước 1: Viết phép tính: 14 − 6.\n'
            'Bước 2: Tính 14 − 4 = 10; 10 − 2 = 8.\n'
            'Trả lời: Còn lại 8 quả cam. Kiểm tra: 8 + 6 = 14 (đúng).',
            'Lỗi hay sai: Thấy chữ "nhiều hơn" trong câu hỏi "A nhiều hơn B mấy quả?" lại làm phép cộng thay vì phép trừ!'
        ),
    ],
    'G01T09': [
        (
            'Đọc, viết và cấu tạo số đến 100',
            'Mọi số có hai chữ số gồm hàng CHỤC (bên trái) và hàng ĐƠN VỊ (bên phải):\n'
            '• Số 47 gồm 4 chục và 7 đơn vị, viết 47 = 40 + 7.\n'
            '• Các số tròn chục: 10, 20, 30, 40, 50, 60, 70, 80, 90 và 100 (10 chục = 100).\n'
            '• Chú ý cách đọc đặc biệt: 21 đọc "hai mươi mốt", 24 đọc "hai mươi tư", 25 đọc "hai mươi lăm".',
            'Ví dụ: Phân tích số 65 và viết số gồm 8 chục và 1 đơn vị.\n'
            'Bước 1: 65 gồm 6 chục và 5 đơn vị (65 = 60 + 5), đọc là "sáu mươi lăm".\n'
            'Bước 2: 8 chục và 1 đơn vị viết là 81, đọc là "tám mươi mốt".',
            'Lỗi hay sai: Đọc 25 là "hai mươi năm" hoặc viết "bốn mươi mốt" thành 401 thay vì 41.'
        ),
        (
            'So sánh các số trong phạm vi 100',
            'Quy tắc so sánh hai số có hai chữ số:\n'
            '• Bước 1: So sánh chữ số HÀNG CHỤC trước. Số nào có hàng chục lớn hơn thì lớn hơn.\n'
            '• Bước 2: Chỉ khi hàng chục BẰNG NHAU mới so sánh tiếp chữ số HÀNG ĐƠN VỊ.',
            'Ví dụ: So sánh 47 với 52 và so sánh 68 với 63.\n'
            'Bước 1: 47 và 52: so hàng chục có 4 < 5 nên 47 < 52 (không cần nhìn hàng đơn vị!).\n'
            'Bước 2: 68 và 63: cùng có 6 chục, so đơn vị có 8 > 3 nên 68 > 63.',
            'Lỗi hay sai: Nhìn thấy số 49 có chữ số 9 rất to nên tưởng 49 > 51. Luôn so hàng CHỤC trước!'
        ),
        (
            'Bảng các số từ 1 đến 100 & Tìm số lớn nhất, bé nhất',
            'Mẹo nhận biết trên bảng số 1 đến 100:\n'
            '• Số lớn nhất có một chữ số là 9; số bé nhất có hai chữ số là 10.\n'
            '• Số lớn nhất có hai chữ số là 99; số liền sau 99 là 100.\n'
            '• Trong một nhóm số, muốn tìm số lớn nhất, hãy nhìn hàng chục lớn nhất trước.',
            'Ví dụ: Tìm số lớn nhất và bé nhất trong các số: 38, 72, 29, 75.\n'
            'Bước 1: Hàng chục nhỏ nhất là 2 → số bé nhất là 29.\n'
            'Bước 2: Hàng chục lớn nhất là 7 (có 72 và 75), so đơn vị 5 > 2 → số lớn nhất là 75.',
            'Lỗi hay sai: Nhầm số bé nhất có hai chữ số là 11 thay vì 10, hoặc nhầm 99 là số lớn nhất có hai chữ số khác nhau (đúng phải là 98).'
        ),
    ],
    'G01T10': [
        (
            'Đặt tính và cộng số hai chữ số không nhớ',
            'Quy tắc đặt tính thẳng cột:\n'
            '• Viết số thứ hai dưới số thứ nhất sao cho HÀNG ĐƠN VỊ thẳng hàng đơn vị, HÀNG CHỤC thẳng hàng chục.\n'
            '• Cộng từ PHẢI sang TRÁI: cộng hàng đơn vị trước, rồi cộng hàng chục.',
            'Ví dụ: Đặt tính rồi tính 34 + 25.\n'
            'Bước 1: Đặt 25 dưới 34 (5 thẳng 4, 2 thẳng 3).\n'
            'Bước 2: Hàng đơn vị: 4 + 5 = 9, viết 9.\n'
            'Bước 3: Hàng chục: 3 + 2 = 5, viết 5. Kết quả: 59.',
            'Lỗi hay sai: Khi cộng 42 + 5 lại viết số 5 thẳng dưới chữ số 4 (hàng chục) thành 92. Số có một chữ số phải đặt thẳng cột ĐƠN VỊ!'
        ),
        (
            'Đặt tính và trừ số hai chữ số không nhớ',
            'Quy tắc đặt tính trừ không nhớ:\n'
            '• Đặt tính thẳng cột (đơn vị thẳng đơn vị, chục thẳng chục).\n'
            '• Trừ lần lượt từ PHẢI sang TRÁI: lấy đơn vị trừ đơn vị, chục trừ chục.\n'
            '• Kiểm tra lại bằng phép cộng: lấy hiệu cộng với số trừ phải ra đúng số ban đầu.',
            'Ví dụ: Tính 68 − 23.\n'
            'Bước 1: Hàng đơn vị: 8 − 3 = 5, viết 5.\n'
            'Bước 2: Hàng chục: 6 − 2 = 4, viết 4. Kết quả: 45.\n'
            'Bước 3: Kiểm tra lại: 45 + 23 = 68 (chính xác!).',
            'Lỗi hay sai: Khi trừ 57 − 4 lại lấy 5 − 4 = 1 và giữ 7 thành 17. Chữ số 4 ở hàng đơn vị nên phải lấy 7 − 4 = 3, kết quả 53.'
        ),
        (
            'Cộng trừ tròn chục & Giải toán thực tế hai chữ số',
            'Tính nhẩm số tròn chục rất gọn:\n'
            '• 30 + 40 = 3 chục + 4 chục = 7 chục = 70.\n'
            '• 80 − 50 = 8 chục − 5 chục = 3 chục = 30.\n'
            'Với bài toán có lời văn, luôn xác định xem đề hỏi tổng (cộng) hay phần còn lại (trừ).',
            'Ví dụ: Lớp 1A có 35 bạn, trong đó có 12 bạn nữ. Hỏi lớp 1A có bao nhiêu bạn nam?\n'
            'Bước 1: Muốn tìm số bạn nam, lấy tổng số bạn trừ số bạn nữ: 35 − 12.\n'
            'Bước 2: Đơn vị 5 − 2 = 3; chục 3 − 1 = 2 → 23 bạn nam.',
            'Lỗi hay sai: Thấy hai số trong bài liền đem cộng lại (35 + 12 = 47) mà không đọc kỹ đề hỏi phần còn lại.'
        ),
    ],
    'G01T11': [
        (
            'So sánh độ dài trực tiếp & Đo bằng gang tay, bước chân',
            'Quy tắc so sánh độ dài hai vật:\n'
            '• Đặt hai vật nằm thẳng và cho MỘT ĐẦU BẰNG NHAU.\n'
            '• Nhìn đầu còn lại: vật nào thừa ra dài hơn là DÀI HƠN.\n'
            '• Em có thể ước lượng độ dài bằng gang tay, sải tay hoặc bước chân khi chưa có thước.',
            'Ví dụ: Đặt bút chì và bút mực cạnh nhau, hai đuôi bút cùng chạm mép sách. Đầu bút chì nhô xa hơn. Bút nào dài hơn?\n'
            'Bước 1: Đặt đuôi bút chì và đuôi bút mực chạm sát vào cùng một mép sách.\n'
            'Bước 2: Đầu bút chì nhô ra xa hơn đầu bút mực → bút chì dài hơn bút mực.',
            'Lỗi hay sai: Không đặt hai đầu bằng nhau mà nhìn lệch nên đoán sai vật nào dài hơn.'
        ),
        (
            'Đơn vị xăng-ti-mét (cm) & Cách đo đúng bằng thước kẻ',
            'Xăng-ti-mét viết tắt là cm.\n'
            'Cách đo độ dài một đoạn thẳng hoặc chiếc bút bằng thước có chia vạch cm:\n'
            '• Bước 1: Đặt một đầu vật trùng đúng VẠCH SỐ 0 của thước.\n'
            '• Bước 2: Đặt thân vật nằm sát dọc theo mép thước.\n'
            '• Bước 3: Nhìn thẳng vào đầu kia của vật xem trùng vạch số mấy — đó là độ dài theo cm.',
            'Ví dụ: Một đầu cục tẩy ở vạch 0 cm. Đầu kia ở vạch 4 cm. Cục tẩy dài mấy xăng-ti-mét?\n'
            'Bước 1: Đặt đầu bên trái cục tẩy ngay tại vạch 0 cm.\n'
            'Bước 2: Đầu bên phải cục tẩy chỉ đúng vạch số 4.\n'
            'Kết luận: Cục tẩy dài 4 cm.',
            'Lỗi hay sai: Đặt đầu vật ở mép nhựa ngoài cùng của thước thay vì vạch số 0 (nhiều thước có khoảng trống trước số 0!), hoặc đặt ở vạch số 1 rồi đọc luôn số ở đầu kia.'
        ),
        (
            'Cộng, trừ số đo độ dài có đơn vị xăng-ti-mét',
            'Quy tắc tính toán với đơn vị cm:\n'
            '• Khi các số đo CÙNG đơn vị cm, ta cộng hoặc trừ các con số như bình thường.\n'
            '• Sau khi tính xong, NHỚ VIẾT KÈM đơn vị cm ngay sau kết quả.',
            'Ví dụ: Sợi dây đỏ dài 12 cm, sợi dây xanh dài 5 cm. Hỏi cả hai sợi dây dài mấy cm và dây đỏ dài hơn dây xanh mấy cm?\n'
            'Bước 1: Tổng độ dài hai sợi dây: 12 cm + 5 cm = 17 cm.\n'
            'Bước 2: Dây đỏ dài hơn dây xanh: 12 cm − 5 cm = 7 cm.',
            'Lỗi hay sai: Tính đúng con số 17 và 7 nhưng quên ghi chữ "cm" ở đáp số.'
        ),
    ],
    'G01T12': [
        (
            'Bảy ngày trong tuần & Xem tờ lịch hằng ngày',
            'Một tuần lễ có 7 ngày theo đúng thứ tự:\n'
            '• Thứ Hai → Thứ Ba → Thứ Tư → Thứ Năm → Thứ Sáu → Thứ Bảy → Chủ nhật.\n'
            '• Sau Chủ nhật lại quay vòng về Thứ Hai của tuần mới.\n'
            '• Hôm qua là ngày đứng liền trước hôm nay; ngày mai là ngày đứng liền sau hôm nay.',
            'Ví dụ: Hôm nay là Thứ Năm ngày 14. Hỏi hôm qua và ngày mai là thứ mấy, ngày mấy?\n'
            'Bước 1: Hôm qua lùi 1 ngày: Thứ Tư ngày 13.\n'
            'Bước 2: Ngày mai tiến 1 ngày: Thứ Sáu ngày 15.',
            'Lỗi hay sai: Đếm quên Chủ nhật (tưởng một tuần chỉ có 6 ngày từ Thứ Hai đến Thứ Bảy) hoặc nhầm hôm qua với ngày mai.'
        ),
        (
            'Cách đọc giờ đúng trên mặt đồng hồ kim',
            'Mặt đồng hồ có 12 số từ 1 đến 12 và hai kim chính:\n'
            '• Kim NGẮN chỉ GIỜ.\n'
            '• Kim DÀI chỉ PHÚT.\n'
            '• Quy tắc giờ đúng: Khi kim DÀI chỉ thẳng vào số 12, kim NGẮN chỉ số mấy thì lúc đó là MẤY GIỜ ĐÚNG.',
            'Ví dụ: Kim dài chỉ số 12. Kim ngắn chỉ số 8. Bây giờ là mấy giờ?\n'
            'Bước 1: Thấy kim dài ở số 12 → đây là giờ đúng.\n'
            'Bước 2: Nhìn kim ngắn chỉ số 8 → đồng hồ chỉ 8 giờ.',
            'Lỗi hay sai: Nhìn nhầm kim dài thành kim giờ (thấy kim ngắn ở 8, kim dài ở 12 lại đọc thành "12 giờ 8").'
        ),
        (
            'Thời gian biểu trong ngày & Tính khoảng giờ đơn giản',
            'Các buổi trong ngày: Sáng → Trưa → Chiều → Tối → Đêm.\n'
            '• Khi tính giờ kết thúc: lấy giờ bắt đầu cộng thêm số giờ đã trôi qua.\n'
            '• Ví dụ: 7 giờ sáng vào học, 11 giờ trưa ăn cơm, 8 giờ tối đi ngủ.',
            'Ví dụ: An bắt đầu vẽ tranh lúc 3 giờ chiều và vẽ trong 2 giờ. Hỏi An vẽ xong lúc mấy giờ?\n'
            'Bước 1: Bắt đầu lúc 3 giờ, cộng thêm 2 giờ.\n'
            'Bước 2: 3 + 2 = 5 → An vẽ xong lúc 5 giờ chiều.',
            'Lỗi hay sai: Quên phân biệt buổi sáng và buổi chiều (ví dụ 7 giờ sáng đi học khác với 7 giờ tối ăn cơm).'
        ),
    ],
}

GRADE2_LESSONS = {
    'G02T01': [
        (
            'Hàng trăm, chục, đơn vị & Số đến 1 000',
            'Quan hệ giữa các hàng:\n'
            '• 10 đơn vị = 1 chục; 10 chục = 1 trăm (100); 10 trăm = 1 nghìn (1 000).\n'
            '• Số có 3 chữ số gồm: hàng TRĂM, hàng CHỤC, hàng ĐƠN VỊ.\n'
            '• Viết thành tổng: 425 = 400 + 20 + 5; 306 = 300 + 6 (chữ số 0 ở hàng chục đọc là "linh" hoặc "lẻ").',
            'Ví dụ: Đọc và phân tích số 306.\n'
            'Bước 1: 306 gồm 3 trăm, 0 chục và 6 đơn vị.\n'
            'Bước 2: Đọc là "ba trăm linh sáu", viết thành tổng: 306 = 300 + 6.',
            'Lỗi hay sai: Bỏ quên chữ số 0 giữ chỗ ở hàng chục nên viết "ba trăm linh sáu" thành 36 (đó là ba mươi sáu!).'
        ),
        (
            'So sánh và sắp thứ tự số có ba chữ số',
            'Quy tắc so sánh hai số có 3 chữ số:\n'
            '• Bước 1: So hàng TRĂM trước — số nào có hàng trăm lớn hơn thì lớn hơn.\n'
            '• Bước 2: Nếu hàng trăm bằng nhau, so tiếp hàng CHỤC.\n'
            '• Bước 3: Nếu hàng chục vẫn bằng nhau, so hàng ĐƠN VỊ.',
            'Ví dụ: So sánh 306 với 360 và xếp tăng dần: 512, 498, 521.\n'
            'Bước 1: 306 và 360 đều có 3 trăm; so hàng chục có 0 < 6 nên 306 < 360.\n'
            'Bước 2: Trong 512, 498, 521: 4 trăm bé nhất → 498 < 512 < 521.',
            'Lỗi hay sai: Thấy 498 có hai chữ số 9 và 8 rất to nên tưởng 498 > 512. Luôn so từ hàng lớn nhất (hàng trăm) trước!'
        ),
        (
            'Số tròn trăm, tròn chục & Tia số đến 1 000',
            'Nhận biết nhanh trên tia số:\n'
            '• Các số tròn trăm: 100, 200, 300, ..., 900, 1 000.\n'
            '• Số liền sau lớn hơn 1 đơn vị (liền sau 299 là 300); số liền trước bé hơn 1 đơn vị (liền trước 400 là 399).\n'
            '• Số lớn nhất có 3 chữ số là 999; thêm 1 được 1 000.',
            'Ví dụ: Tìm số liền trước và liền sau của 500.\n'
            'Bước 1: Lùi 1 từ 500 được 499 (số liền trước).\n'
            'Bước 2: Tiến 1 từ 500 được 501 (số liền sau).',
            'Lỗi hay sai: Viết số liền trước của 500 là 490 hoặc 409 thay vì 499.'
        ),
    ],
    'G02T02': [
        (
            'Cộng có nhớ trong phạm vi 100',
            'Quy tắc đặt tính cộng có nhớ:\n'
            '• Đặt tính thẳng cột (đơn vị thẳng đơn vị, chục thẳng chục).\n'
            '• Cộng hàng đơn vị trước: nếu tổng từ 10 trở lên (ví dụ 15), viết chữ số đơn vị (5) và NHỚ 1 sang hàng chục.\n'
            '• Cộng hàng chục rồi nhớ CỘNG THÊM 1 vừa nhớ.',
            'Ví dụ: Tính 47 + 28.\n'
            'Bước 1: Hàng đơn vị: 7 + 8 = 15, viết 5 nhớ 1.\n'
            'Bước 2: Hàng chục: 4 + 2 = 6, thêm 1 (nhớ) bằng 7, viết 7.\n'
            'Kết luận: 47 + 28 = 75.',
            'Lỗi hay sai: Quên cộng phần nhớ 1 sang hàng chục (ra 65 thay vì 75), hoặc viết luôn cả số 15 xuống hàng đơn vị thành 615!'
        ),
        (
            'Cộng có nhớ trong phạm vi 1 000',
            'Với số có 3 chữ số, quy tắc hoàn toàn tương tự:\n'
            '• Cộng từ PHẢI sang TRÁI: đơn vị → chục → trăm.\n'
            '• Đơn vị đủ 10 nhớ 1 sang chục; chục đủ 10 nhớ 1 sang trăm.\n'
            '• Mẹo kiểm tra: Ước lượng nhanh hàng trăm để xem kết quả có hợp lý không.',
            'Ví dụ: Tính 365 + 278.\n'
            'Bước 1: Đơn vị: 5 + 8 = 13, viết 3 nhớ 1.\n'
            'Bước 2: Chục: 6 + 7 + 1 = 14, viết 4 nhớ 1.\n'
            'Bước 3: Trăm: 3 + 2 + 1 = 6, viết 6. Kết quả: 643.',
            'Lỗi hay sai: Chỉ nhớ ở hàng chục mà quên nhớ tiếp từ hàng chục sang hàng trăm.'
        ),
        (
            'Tính nhanh bằng cách ghép tròn chục, tròn trăm',
            'Khi cộng ba số, em có thể đổi chỗ và nhóm hai số có hàng đơn vị cộng lại bằng 10:\n'
            '• Các cặp "bạn thân": (1 và 9), (2 và 8), (3 và 7), (4 và 6), (5 và 5).\n'
            '• Nhóm chúng lại tạo số tròn chục/tròn trăm rồi cộng số còn lại cực nhanh.',
            'Ví dụ: Tính thuận tiện 36 + 29 + 14.\n'
            'Bước 1: Thấy 6 + 4 = 10 nên nhóm 36 với 14: 36 + 14 = 50.\n'
            'Bước 2: Cộng tiếp 29: 50 + 29 = 79.',
            'Lỗi hay sai: Khi đổi chỗ các số lại viết sót một số hạng hoặc cộng nhầm 36 + 14 = 40 (quên nhớ 1 chục từ 6 + 4 = 10).'
        ),
    ],
    'G02T03': [
        (
            'Trừ có nhớ (đổi đơn vị) trong phạm vi 100',
            'Quy tắc đặt tính trừ có nhớ:\n'
            '• Đặt tính thẳng cột, trừ từ PHẢI sang TRÁI.\n'
            '• Nếu chữ số hàng đơn vị ở trên BÉ HƠN ở dưới (ví dụ 2 < 7): đổi 1 chục thành 10 đơn vị để lấy 12 − 7 = 5.\n'
            '• Hàng chục đã cho mượn 1 nên phải BỚT 1 trước khi trừ (hoặc cộng 1 vào số trừ ở hàng chục).',
            'Ví dụ: Tính 52 − 27.\n'
            'Bước 1: Đơn vị: 2 không trừ được 7, mượn 1 chục thành 12; 12 − 7 = 5, viết 5.\n'
            'Bước 2: Chục: 5 chục bớt 1 chục còn 4 chục; 4 − 2 = 2, viết 2.\n'
            'Kết luận: 52 − 27 = 25. Kiểm tra: 25 + 27 = 52 (đúng!).',
            'Lỗi hay sai: Quên bớt 1 ở hàng chục sau khi cho mượn (ra 35 thay vì 25), hoặc lấy 7 − 2 = 5 từ dưới lên trên!'
        ),
        (
            'Trừ có nhớ trong phạm vi 1 000',
            'Khi trừ, em có thể đổi 1 trăm thành 10 chục, hoặc 1 chục thành 10 đơn vị.\n'
            '• Trừ từ hàng đơn vị sang hàng chục rồi đến hàng trăm.\n'
            '• Nếu thiếu đơn vị mà hàng chục lại là 0, em phải đổi 1 trăm ra chục trước.',
            'Ví dụ: Tính 504 − 138.\n'
            'Bước 1: Chỉ có 4 đơn vị nên chưa lấy đi 8 được. Số 504 có 5 trăm, 0 chục và 4 đơn vị. Đổi 1 trăm ra 10 chục, còn 4 trăm.\n'
            'Bước 2: Đổi 1 trong 10 chục thành 10 đơn vị. Bây giờ em có 4 trăm, 9 chục và 14 đơn vị. Tổng vẫn là 504.\n'
            'Bước 3: Trừ từng hàng. Có 14 − 8 = 6 đơn vị, 9 − 3 = 6 chục, 4 − 1 = 3 trăm. Vậy 504 − 138 = 366.',
            'Lỗi hay sai: Sau khi đổi 1 chục ra 10 đơn vị, em chỉ còn 9 chục. Thử lại bằng phép cộng 366 + 138 = 504.'
        ),
        (
            'Bài toán nhiều hơn, ít hơn & Kiểm tra bằng phép cộng',
            'Phân biệt hai dạng lời văn rất hay gặp:\n'
            '• "B nhiều hơn A là 15 cái" → muốn tìm B lấy A + 15.\n'
            '• "B ít hơn A là 15 cái" → muốn tìm B lấy A − 15.\n'
            '• Luôn kiểm tra lại phép trừ bằng cách lấy Hiệu + Số trừ = Số bị trừ.',
            'Ví dụ: Thùng thứ nhất có 62 lít nước, thùng thứ hai có ít hơn thùng thứ nhất 18 lít. Hỏi thùng thứ hai có bao nhiêu lít?\n'
            'Bước 1: Ít hơn → làm phép trừ: 62 − 18.\n'
            'Bước 2: 12 − 8 = 4 (nhớ 1); 6 − 1 − 1 = 4 → 44 lít.\n'
            'Kiểm tra: 44 + 18 = 62 (đúng!).',
            'Lỗi hay sai: Chỉ nhìn chữ "nhiều hơn" mà không đọc xem đang hỏi số lớn hay số bé (ví dụ: "A nhiều hơn B 10 cái, biết A = 50, tìm B" thì phải lấy 50 − 10 = 40!).'
        ),
    ],
    'G02T04': [
        (
            'Phép nhân là tổng các số hạng bằng nhau',
            'Khi có nhiều nhóm mà MỖI NHÓM CÓ SỐ VẬT BẰNG NHAU, ta viết gọn phép cộng lặp thành phép nhân (×):\n'
            '• 2 + 2 + 2 + 2 = 2 × 4 = 8 (đọc là: hai nhân bốn bằng tám).\n'
            '• Trong phép nhân 2 × 4 = 8: 2 và 4 là THỪA SỐ, 8 là TÍCH.',
            'Ví dụ: Có 5 đĩa cam, mỗi đĩa có 2 quả cam. Viết phép nhân tìm tổng số cam.\n'
            'Bước 1: Phép cộng lặp là: 2 + 2 + 2 + 2 + 2.\n'
            'Bước 2: Số 2 được lấy 5 lần → viết phép nhân: 2 × 5 = 10 (quả cam).',
            'Lỗi hay sai: Dùng phép nhân khi các nhóm có số vật KHÁC NHAU (ví dụ 2 + 3 + 2 không viết được thành một phép nhân!).'
        ),
        (
            'Bảng nhân 2 & Mẹo đếm cách 2',
            'Bảng nhân 2 tăng dần thêm 2 sau mỗi bước:\n'
            '• 2 × 1 = 2; 2 × 2 = 4; 2 × 3 = 6; 2 × 4 = 8; 2 × 5 = 10\n'
            '• 2 × 6 = 12; 2 × 7 = 14; 2 × 8 = 16; 2 × 9 = 18; 2 × 10 = 20.\n'
            'Mẹo nhớ: Mọi tích trong bảng nhân 2 đều là SỐ CHẴN (tận cùng 0, 2, 4, 6, 8).',
            'Ví dụ: Tính 2 × 7 mà lỡ quên bảng nhân.\n'
            'Bước 1: Nhớ mốc dễ 2 × 5 = 10.\n'
            'Bước 2: Thêm 2 lần của 2 nữa (2 × 2 = 4): 10 + 4 = 14.\n'
            'Kết luận: 2 × 7 = 14.',
            'Lỗi hay sai: Nhầm 2 × 6 = 8 (lấy 2 + 6 thay vì nhân!). Phép nhân 2 × 6 là 6 lần số 2 cộng lại, bằng 12.'
        ),
        (
            'Bài toán thực tế dùng bảng nhân 2',
            'Các đồ vật hay đi theo đôi (nhóm 2): đôi đũa, đôi dép, đôi tất, hai bánh xe đạp, hai cánh chim.\n'
            '• Muốn tìm tổng số chiếc: lấy 2 × số đôi.\n'
            '• Ghi rõ đơn vị (chiếc, cái, quả...) trong câu trả lời.',
            'Ví dụ: Có 8 bạn học sinh, mỗi bạn mang 1 đôi găng tay. Hỏi có tất cả bao nhiêu chiếc găng tay?\n'
            'Bước 1: Mỗi đôi có 2 chiếc găng tay.\n'
            'Bước 2: 8 đôi có số chiếc là: 2 × 8 = 16 (chiếc găng tay).',
            'Lỗi hay sai: Nhầm đơn vị "đôi" và "chiếc" (trả lời 16 đôi găng tay thay vì 16 chiếc).'
        ),
    ],
    'G02T05': [
        (
            'Bảng nhân 5 & Đếm cách quãng 5',
            'Bảng nhân 5 tương ứng với đếm số bàn tay (mỗi bàn tay 5 ngón):\n'
            '• 5 × 1 = 5; 5 × 2 = 10; 5 × 3 = 15; 5 × 4 = 20; 5 × 5 = 25\n'
            '• 5 × 6 = 30; 5 × 7 = 35; 5 × 8 = 40; 5 × 9 = 45; 5 × 10 = 50.\n'
            'Mẹo nhớ: Tích của bảng nhân 5 luôn tận cùng là 5 (khi nhân số lẻ) hoặc 0 (khi nhân số chẵn).',
            'Ví dụ: Tính 5 × 8 bằng cách ghép cặp 10.\n'
            'Bước 1: Cứ hai nhóm 5 ghép thành 1 nhóm 10 (5 × 2 = 10).\n'
            'Bước 2: 8 nhóm 5 ghép thành 4 nhóm 10 → 40.\n'
            'Kết luận: 5 × 8 = 40.',
            'Lỗi hay sai: Ra kết quả tận cùng là 3 hay 7 (như 5 × 7 = 37). Tích với 5 CHỈ CÓ THỂ tận cùng là 0 hoặc 5!'
        ),
        (
            'Phân biệt số nhóm và số vật trong mỗi nhóm',
            'Trong bài toán nhân:\n'
            '• Cần phân biệt rõ: có bao nhiêu NHÓM và MỖI NHÓM có bao nhiêu vật.\n'
            '• Dù 5 × 4 và 4 × 5 cùng bằng 20, nhưng "4 túi, mỗi túi 5 viên kẹo" viết chuẩn theo ý nghĩa là 5 × 4 = 20 (viên kẹo).',
            'Ví dụ: Có 6 lọ hoa, mỗi lọ cắm 5 bông hoa. Tính tổng số bông hoa.\n'
            'Bước 1: Số hoa mỗi lọ là 5 bông; số lọ (số nhóm) là 6.\n'
            'Bước 2: Tổng số bông hoa: 5 × 6 = 30 (bông hoa).',
            'Lỗi hay sai: Lấy 5 + 6 = 11 bông hoa vì quên rằng mỗi lọ đều có 5 bông.'
        ),
        (
            'Nhân với 1, nhân với 0 & Bài toán hai phép tính đơn giản',
            'Hai quy tắc cần thuộc lòng:\n'
            '• Số nào nhân với 1 cũng bằng chính số đó: 5 × 1 = 5.\n'
            '• Số nào nhân với 0 cũng bằng 0: 5 × 0 = 0; 0 × 9 = 0.\n'
            'Khi biểu thức có phép nhân và cộng/trừ (ví dụ 5 × 4 + 7), ta tính phép NHÂN trước.',
            'Ví dụ: Tính 5 × 6 − 12.\n'
            'Bước 1: Tính phép nhân trước: 5 × 6 = 30.\n'
            'Bước 2: Trừ tiếp 12: 30 − 12 = 18.',
            'Lỗi hay sai: Nhầm 5 × 0 = 5 (lẫn với 5 + 0 = 5).'
        ),
    ],
    'G02T06': [
        (
            'Hai ý nghĩa của phép chia: Chia đều và Chia thành nhóm',
            'Cùng là phép chia 12 : 2, em có thể trả lời hai câu hỏi khác nhau.\n'
            '• Chia đều: Có 12 cái bánh chia đều cho 2 bạn → mỗi bạn được 12 : 2 = 6 (cái bánh).\n'
            '• Chia theo nhóm: Có 12 cái bánh, xếp mỗi đĩa 2 cái → xếp được 12 : 2 = 6 (đĩa).\n'
            'Trong 12 : 2 = 6: 12 là SỐ BỊ CHIA, 2 là SỐ CHIA, 6 là THƯƠNG.',
            'Ví dụ: Có 14 quả bóng chia đều vào 2 rổ. Hỏi mỗi rổ có mấy quả bóng?\n'
            'Bước 1: Chia đều vào 2 rổ → phép chia 14 : 2.\n'
            'Bước 2: Vì 2 × 7 = 14 nên mỗi rổ có 7 quả bóng.\nĐổi câu hỏi. Vẫn 14 quả bóng ấy, nếu mỗi rổ chỉ đựng 2 quả thì cần mấy rổ? Em ghép từng cặp, được 7 cặp. Vậy cần 7 rổ.',
            'Lỗi hay sai: Em nhìn xem số 2 chỉ gì. Chia vào 2 rổ thì tìm số bóng trong mỗi rổ. Xếp mỗi rổ 2 quả thì tìm số rổ.'
        ),
        (
            'Bảng chia 2 & Quan hệ ngược với bảng nhân 2',
            'Phép chia là phép tính NGƯỢC của phép nhân:\n'
            '• Từ 2 × 6 = 12 suy ra ngay 12 : 2 = 6 và 12 : 6 = 2.\n'
            '• Bảng chia 2: 2:2=1; 4:2=2; 6:2=3; 8:2=4; 10:2=5; 12:2=6; 14:2=7; 16:2=8; 18:2=9; 20:2=10.',
            'Ví dụ: Tìm thương của 18 : 2.\n'
            'Bước 1: Tự hỏi: "2 nhân mấy thì bằng 18?"\n'
            'Bước 2: Vì 2 × 9 = 18 nên 18 : 2 = 9.',
            'Lỗi hay sai: Lấy 18 − 2 = 16 thay vì chia cho 2. Chia cho 2 nghĩa là chia thành HAI PHẦN BẰNG NHAU (một nửa).'
        ),
        (
            'Một nửa (1/2) & Kiểm tra kết quả phép chia',
            'Chia cho 2 cũng chính là tìm MỘT NỬA của một số lượng:\n'
            '• Một nửa của 16 viên bi là 16 : 2 = 8 viên bi.\n'
            '• Quy tắc kiểm tra: Lấy Thương × Số chia, nếu ra đúng Số bị chia là làm chính xác!',
            'Ví dụ: Có 16 quyển vở, cô thưởng cho Lan một nửa số vở. Hỏi Lan nhận mấy quyển?\n'
            'Bước 1: Tìm một nửa → chia cho 2: 16 : 2 = 8 (quyển).\n'
            'Bước 2: Kiểm tra lại: 8 × 2 = 16 (đúng!).',
            'Lỗi hay sai: Quên kiểm tra ngược nên viết nhầm 16 : 2 = 7 hoặc 9.'
        ),
    ],
    'G02T07': [
        (
            'Bảng chia 5 từ bảng nhân 5',
            'Muốn chia một số cho 5, ta dùng bảng nhân 5 ngược lại:\n'
            '• 5:5=1; 10:5=2; 15:5=3; 20:5=4; 25:5=5\n'
            '• 30:5=6; 35:5=7; 40:5=8; 45:5=9; 50:5=10.\n'
            'Mẹo nhận biết: Các số chia hết cho 5 trong bảng đều tận cùng là 0 hoặc 5.',
            'Ví dụ: Tính 35 : 5.\n'
            'Bước 1: Tự hỏi: "5 nhân mấy bằng 35?"\n'
            'Bước 2: Vì 5 × 7 = 35 nên 35 : 5 = 7.\n'
            'Kiểm tra ngược: 7 × 5 = 35 (đúng!).',
            'Lỗi hay sai: Nhầm 35 : 5 = 6 hoặc 8 do chưa thuộc chắc bảng nhân 5.'
        ),
        (
            'Chia số 0 cho một số & Giải toán chia nhóm 5',
            'Quy tắc với số 0 trong phép chia:\n'
            '• Số 0 chia cho bất kỳ số nào khác 0 cũng bằng 0 (0 : 5 = 0; 0 : 2 = 0).\n'
            '• KHÔNG BAO GIỜ có phép chia cho 0.\n'
            'Trong bài toán chia nhóm 5, chú ý đơn vị là số túi/số hàng hay số vật mỗi túi.',
            'Ví dụ: Có 40 bông hoa, bó thành các bó, mỗi bó 5 bông. Hỏi bó được mấy bó hoa?\n'
            'Bước 1: Số bó hoa = Tổng số hoa : số hoa mỗi bó = 40 : 5.\n'
            'Bước 2: 40 : 5 = 8 (bó hoa).',
            'Lỗi hay sai: Thấy có số 40 và 5 lại lấy 40 − 5 = 35 thay vì chia cho 5.'
        ),
        (
            'So sánh phép chia 2 và chia 5 trong thực tế',
            'Cùng một tổng số vật (ví dụ 20 cái kẹo):\n'
            '• Nếu chia vào các túi nhỏ (mỗi túi 2 cái) thì được NHIỀU túi hơn: 20 : 2 = 10 túi.\n'
            '• Nếu chia vào các túi to (mỗi túi 5 cái) thì được ÍT túi hơn: 20 : 5 = 4 túi.',
            'Ví dụ: Có 30 quả cam. Nếu xếp mỗi hộp 5 quả thì được mấy hộp?\n'
            'Bước 1: Viết phép chia: 30 : 5.\n'
            'Bước 2: Vì 5 × 6 = 30 nên xếp được 6 hộp cam.',
            'Lỗi hay sai: Dùng số bị chia (30) làm số hộp hoặc nhầm lẫn giữa phép nhân 5 × 30 với phép chia 30 : 5.'
        ),
    ],
    'G02T08': [
        (
            'Tìm số hạng chưa biết trong phép cộng',
            'Trong phép cộng: Số hạng + Số hạng = Tổng.\n'
            '• Quy tắc: Muốn tìm một SỐ HẠNG chưa biết, ta lấy TỔNG TRỪ ĐI số hạng đã biết.\n'
            '• Mẹo kiểm tra: Thay số vừa tìm được vào ô trống rồi cộng lại xem có ra đúng tổng không!',
            'Ví dụ: Tìm số điền vào ô trống: □ + 17 = 42.\n'
            'Bước 1: Ô trống là số hạng chưa biết, tổng là 42, số hạng đã biết là 17.\n'
            'Bước 2: □ = 42 − 17 = 25.\n'
            'Bước 3: Thay lại kiểm tra: 25 + 17 = 42 (đúng!).',
            'Lỗi hay sai: Thấy dấu cộng (+) trong đề nên lấy 42 + 17 = 59. Muốn tìm phần thiếu của tổng phải làm phép TRỪ!'
        ),
        (
            'Tìm số bị trừ và số trừ chưa biết',
            'Trong phép trừ: Số bị trừ − Số trừ = Hiệu (Số bị trừ luôn là SỐ LỚN NHẤT).\n'
            '• Muốn tìm SỐ BỊ TRỪ (đứng trước dấu −): lấy HIỆU CỘNG SỐ TRỪ.\n'
            '• Muốn tìm SỐ TRỪ (đứng sau dấu −): lấy SỐ BỊ TRỪ TRỪ ĐI HIỆU.',
            'Ví dụ: Tìm □ trong hai câu: (a) □ − 15 = 28 và (b) 50 − □ = 19.\n'
            'Bước 1: Ở câu (a), □ là số bị trừ (đứng trước dấu trừ) → □ = 28 + 15 = 43.\n'
            'Bước 2: Ở câu (b), □ là số trừ → □ = 50 − 19 = 31.\n'
            'Kiểm tra: 43 − 15 = 28 và 50 − 31 = 19 (đều đúng!).',
            'Lỗi hay sai: Nhầm lẫn hai công thức nên lấy 28 − 15 = 13 cho câu (a). Hãy nhớ: số đứng TRƯỚC dấu trừ phải lớn hơn hiệu!'
        ),
        (
            'Tính giá trị biểu thức đơn giản từ trái sang phải',
            'Khi gặp biểu thức chỉ có cộng và trừ (ví dụ 45 − 18 + 23):\n'
            '• Tính lần lượt từng bước từ TRÁI sang PHẢI.\n'
            '• Nếu có phép nhân/chia cùng cộng/trừ (ví dụ 2 × 7 + 15), tính nhân/chia trước rồi mới cộng/trừ.',
            'Ví dụ: Tính 5 × 7 − 19.\n'
            'Bước 1: Làm phép nhân trước: 5 × 7 = 35.\n'
            'Bước 2: Lấy 35 trừ 19: 35 − 19 = 16.',
            'Lỗi hay sai: Lấy 7 − 19 trước hoặc cộng trừ nhảy cóc không theo thứ tự.'
        ),
    ],
    'G02T09': [
        (
            'Đơn vị đề-xi-mét (dm), mét (m) và ki-lô-mét (km)',
            'Hãy hình dung em đặt các thước ngắn nối tiếp nhau, không chừa khoảng trống.\n'
            '• 1 dm = 10 cm.\n'
            '• 1 m = 10 dm = 100 cm.\n'
            '• 1 km = 1 000 m (dùng để đo quãng đường dài giữa các xã, thành phố).\n'
            'Muốn cộng hoặc so sánh, em đổi về cùng một đơn vị. Đo cùng một đoạn bằng thước ngắn hơn, em sẽ cần nhiều lần đặt thước hơn.',
            'Ví dụ: Đổi 2 m 30 cm sang cm và so sánh 1 km với 850 m.\n'
            'Bước 1: Mỗi mét có 100 cm. Hai mét có 100 + 100 = 200 cm. Thêm 30 cm nữa, em được 230 cm.\n'
            'Bước 2: 1 km = 1 000 m; vì 1 000 m > 850 m nên 1 km > 850 m.',
            'Lỗi hay sai: So sánh 1 km với 850 m lại thấy 1 < 850 nên viết 1 km < 850 m! Phải đổi về cùng đơn vị mét trước!'
        ),
        (
            'Đường gấp khúc & Cách tính độ dài đường gấp khúc',
            'Đường gấp khúc gồm nhiều đoạn thẳng nối tiếp nhau (như hình chữ Z hoặc hình bậc thang).\n'
            '• Quy tắc: Độ dài đường gấp khúc bằng TỔNG độ dài các đoạn thẳng tạo nên nó (cùng đơn vị đo).',
            'Ví dụ: Đường gấp khúc ABCD gồm 3 đoạn thẳng: AB = 4 cm, BC = 6 cm, CD = 5 cm. Tính độ dài đường gấp khúc ABCD.\n'
            'Bước 1: Kiểm tra đơn vị: cả 3 đoạn đều đo bằng cm.\n'
            'Bước 2: Cộng tổng 3 đoạn: 4 + 6 + 5 = 15 (cm).\n'
            'Trả lời: Độ dài đường gấp khúc ABCD là 15 cm.',
            'Lỗi hay sai: Cộng thiếu một đoạn hoặc cộng trực tiếp 2 dm + 5 cm thành 7 cm (đúng phải đổi 2 dm = 20 cm, tổng là 25 cm!).'
        ),
        (
            'Ước lượng độ dài thực tế quanh em',
            'Mốc ước lượng quen thuộc để chọn đúng đơn vị:\n'
            '• Bề rộng ngón tay út khoảng 1 cm; gang tay em khoảng 1–2 dm.\n'
            '• Chiều cao cửa ra vào khoảng 2 m; độ dài sân trường khoảng vài chục mét.\n'
            '• Quãng đường từ nhà đến trường xa hoặc giữa hai tỉnh đo bằng km.',
            'Ví dụ: Chọn đơn vị phù hợp (cm, m hay km): (a) Cái bút chì dài 15 ...; (b) Cây cột điện cao 8 ...; (c) Quãng đường Hà Nội – Hải Phòng dài 105 ...\n'
            'Bước 1: Bút chì nhỏ → 15 cm.\n'
            'Bước 2: Cột điện cao → 8 m; quãng đường giữa hai thành phố → 105 km.',
            'Lỗi hay sai: Chọn "cây bút chì dài 15 m" (15 m cao bằng tòa nhà 4 tầng!). Luôn tưởng tượng độ lớn thực tế khi chọn đơn vị.'
        ),
    ],
    'G02T10': [
        (
            'Ki-lô-gam (kg) & Cách đọc cân đo khối lượng',
            'Ki-lô-gam viết tắt là kg, là đơn vị đo KHỐI LƯỢNG (nặng hay nhẹ).\n'
            '• Trên cân đĩa: kim thăng bằng ở giữa nghĩa là hai đĩa nặng bằng nhau.\n'
            '• Trên cân đồng hồ: nhìn mũi tên chỉ vào số nào thì vật nặng bấy nhiêu kg.\n'
            '• Tính toán với kg: cộng, trừ các số đo cùng đơn vị kg rồi ghi kèm "kg".',
            'Ví dụ: Một túi gạo nặng 5 kg và một túi đường nặng 2 kg. Hỏi cả hai túi nặng mấy kg?\n'
            'Bước 1: Cùng đơn vị kg → cộng số đo: 5 kg + 2 kg = 7 kg.\n'
            'Trả lời: Cả hai túi nặng 7 kg.',
            'Lỗi hay sai: Nhìn cân đĩa bên nào cao hơn lại tưởng bên đó nặng hơn (vật NẶNG HƠN luôn làm đĩa cân CHÌM XUỐNG THẤP hơn!).'
        ),
        (
            'Một lít có đổi khi đổi bình?',
            'Lít viết tắt là l, là đơn vị đo DUNG TÍCH (lượng chất lỏng như nước, sữa, dầu).\n'
            '• Quy tắc bảo toàn lượng nước: Rót ĐÚNG 1 lít nước từ ca thấp rộng sang chai cao hẹp thì lượng nước VẪN LÀ 1 LÍT — chỉ hình dáng thay đổi, lượng nước không tăng cũng không giảm!\n'
            '• Phép tính với lít: chỉ cộng/trừ các số đo cùng đơn vị lít.',
            'Ví dụ: Can A chứa 12 lít nước. Bình 5 lít đang rỗng. Rót nước từ can A cho đầy bình. Hỏi trong can A còn lại bao nhiêu lít nước?\n'
            'Bước 1: Rót đi → phép trừ: 12 l − 5 l = 7 l.\n'
            'Trả lời: Trong can A còn lại 7 lít nước.',
            'Lỗi hay sai: Thấy chai cao hơn mực nước dâng lên cao hơn nên tưởng chai cao chứa nhiều nước hơn ca thấp.'
        ),
        (
            'Phân biệt đại lượng: Không cộng lẫn kg, lít và cm',
            'Mỗi đại lượng có một đơn vị riêng:\n'
            '• Độ dài dùng cm, dm, m, km.\n'
            '• Khối lượng (nặng/nhẹ) dùng kg.\n'
            '• Dung tích (chứa chất lỏng) dùng lít (l).\n'
            'Tuyệt đối KHÔNG cộng hai đại lượng khác loại (như 3 kg + 4 lít là vô nghĩa!).',
            'Ví dụ: Một cửa hàng bán 15 lít dầu buổi sáng và 18 lít dầu buổi chiều. Hỏi cả ngày bán được bao nhiêu lít dầu?\n'
            'Bước 1: Cả hai số đo đều là lít dầu (cùng đại lượng).\n'
            'Bước 2: 15 l + 18 l = 33 l.',
            'Lỗi hay sai: Ghi nhầm đơn vị "kg" cho bài toán đong nước mắm bằng "lít" hoặc ngược lại.'
        ),
    ],
    'G02T11': [
        (
            'Đọc giờ trên đồng hồ: Giờ đúng, giờ rưỡi và hơn 15 phút',
            'Mặt đồng hồ có 12 số, mỗi khoảng giữa hai số liền nhau là 5 phút (1 giờ = 60 phút):\n'
            '• Kim dài ở số 12 → giờ ĐÚNG (ví dụ 8 giờ).\n'
            '• Kim dài ở số 3 → giờ hơn 15 phút (ví dụ 8 giờ 15 phút).\n'
            '• Kim dài ở số 6 → giờ RƯỠI, tức là hơn 30 phút (ví dụ 8 giờ 30 phút). Lúc này kim ngắn nằm GIỮA số 8 và số 9.',
            'Ví dụ: Kim ngắn nằm giữa số 7 và số 8, kim dài chỉ đúng số 6. Đồng hồ chỉ mấy giờ?\n'
            'Bước 1: Kim ngắn đã qua số 7 nhưng chưa đến số 8 → đang là 7 giờ.\n'
            'Bước 2: Kim dài chỉ số 6 → 30 phút. Kết luận: 7 giờ 30 phút (7 giờ rưỡi).',
            'Lỗi hay sai: Thấy kim dài chỉ số 3 lại đọc là "8 giờ 3 phút" (đúng là 8 giờ 15 phút), hoặc thấy kim ngắn giữa 7 và 8 lại đọc thành 8 giờ 30 phút!'
        ),
        (
            'Xem lịch tháng & Số ngày của các tháng trong năm',
            'Một năm có 12 tháng, nhưng KHÔNG PHẢI tháng nào cũng có 30 ngày:\n'
            '• Tháng có 31 ngày: tháng 1, 3, 5, 7, 8, 10, 12.\n'
            '• Tháng có 30 ngày: tháng 4, 6, 9, 11.\n'
            '• Tháng 2 đặc biệt: có 28 ngày (năm nhuận có 29 ngày).\n'
            'Cách nhau 7 ngày thì cùng thứ. Nếu hôm nay là thứ Hai, sau 7 ngày cũng là thứ Hai. Chỉ biết ngày trong tháng thì chưa biết hôm đó là thứ mấy.',
            'Ví dụ: Ngày 4 tháng 5 là Thứ Hai. Hỏi Thứ Hai tuần sau là ngày mấy?\n'
            'Bước 1: Một tuần có 7 ngày.\n'
            'Bước 2: 4 + 7 = 11 → Thứ Hai tuần sau là ngày 11 tháng 5.',
            'Nếu sang tháng mới, em đếm tiếp từ ngày 1. Chẳng hạn, sau ngày 30 tháng 5 là ngày 31 tháng 5, rồi đến các ngày 1, 2, 3, 4, 5, 6 tháng 6. Đếm đủ 7 ngày thì đến ngày 6 tháng 6.'
        ),
        (
            'Tiền Việt Nam & Tính tiền mua hàng, tiền thừa',
            'Các tờ tiền quen thuộc: 1 000 đồng, 2 000 đồng, 5 000 đồng, 10 000 đồng, 20 000 đồng, 50 000 đồng.\n'
            '• Tổng tiền phải trả = cộng giá tiền tất cả các món đã mua.\n'
            '• Tiền thừa nhận lại = Số tiền đưa cho người bán − Tổng tiền mua hàng.',
            'Ví dụ: Em mua 1 quyển vở giá 7 000 đồng và 1 cục tẩy giá 3 000 đồng. Em đưa cô bán hàng tờ 20 000 đồng. Hỏi cô trả lại bao nhiêu tiền?\n'
            'Bước 1: Tổng tiền mua hàng: 7 000 + 3 000 = 10 000 (đồng).\n'
            'Bước 2: Tiền thừa: 20 000 − 10 000 = 10 000 (đồng).',
            'Lỗi hay sai: Quên trừ đi một món đồ khi tính tổng, hoặc đếm nhầm số chữ số 0 giữa 2 000 đồng và 20 000 đồng.'
        ),
    ],
    'G02T12': [
        (
            'Điểm, đoạn thẳng, đường thẳng & Ba điểm thẳng hàng',
            'Phân biệt các hình cơ bản:\n'
            '• Điểm được đặt tên bằng chữ cái in hoa (A, B, C).\n'
            '• Đoạn thẳng AB bị giới hạn bởi hai đầu mút A và B nên ĐO ĐƯỢC ĐỘ DÀI.\n'
            '• Đường thẳng kéo dài mãi về hai phía, không có đầu mút.\n'
            '• Ba điểm thẳng hàng là ba điểm cùng nằm trên MỘT ĐƯỜNG THẲNG (kiểm tra bằng mép thước thẳng).',
            'Ví dụ: Ba điểm nằm trên một đường thẳng theo thứ tự A — B — C. Điểm nào ở giữa?\n'
            'Bước 1: Đặt mép thước thẳng đi qua cả 3 điểm → A, B, C là 3 điểm thẳng hàng.\n'
            'Bước 2: Điểm B nằm GIỮA điểm A và điểm C.',
            'Lỗi hay sai: Đoán ba điểm thẳng hàng bằng mắt mà không đặt thước kiểm tra, hoặc đếm thiếu đoạn thẳng lớn AC khi đã có AB và BC.'
        ),
        (
            'Hình tam giác và Hình tứ giác',
            'Cách nhận dạng qua số cạnh đường bao:\n'
            '• Hình tam giác: hình khép kín có ĐÚNG 3 cạnh thẳng và 3 đỉnh.\n'
            '• Hình tứ giác: hình khép kín có ĐÚNG 4 cạnh thẳng và 4 đỉnh (hình vuông và hình chữ nhật cũng là hình tứ giác đặc biệt!).',
            'Ví dụ: Nối M với N, N với P, P với Q rồi Q với M thành một hình kín, các cạnh không cắt nhau ở giữa. Hình này có mấy cạnh? Em gọi hình đó là gì?\n'
            'Bước 1: Đếm theo đường bao xung quanh: MN, NP, PQ, QM → có 4 cạnh.\n'
            'Bước 2: Kết luận MNPQ là hình tứ giác.',
            'Lỗi hay sai: Đếm luôn đường chéo nằm bên trong hình là cạnh của đường bao, hoặc quên rằng hình vuông cũng là một hình tứ giác.'
        ),
        (
            'Khối trụ và Khối cầu trong đời sống',
            'Nhận biết hai hình khối mới ở lớp 2:\n'
            '• Khối trụ (lon sữa, hộp phấn tròn, ống tre): có hai mặt đáy là hình tròn bằng nhau và mặt xung quanh cong; đặt đứng thì xếp chồng được, đặt nằm ngang thì lăn được.\n'
            '• Khối cầu (quả bóng đá, viên bi ve, quả địa cầu): tròn đều mọi phía, lăn được theo mọi hướng.',
            'Ví dụ: Phân loại các đồ vật: lon nước ngọt, viên bi, hộp bánh quy vuông.\n'
            'Bước 1: Lon nước ngọt có dạng khối trụ.\n'
            'Bước 2: Viên bi có dạng khối cầu; hộp bánh quy có dạng khối hộp chữ nhật hoặc khối lập phương.',
            'Lỗi hay sai: Nhầm khối trụ với hình chữ nhật (vì nhìn ngang lon nước giống hình chữ nhật phẳng).'
        ),
    ],
    'G02T13': [
        (
            'Thu thập, phân loại và lập bảng kiểm đếm',
            'Cách thu thập số liệu gọn gàng không bị sót:\n'
            '• Chia các đồ vật thành từng nhóm theo đặc điểm (màu sắc, loại quả, môn thể thao).\n'
            '• Đếm từng nhóm bằng vạch kiểm đếm (mỗi vạch 1 vật, cứ 5 vạch gạch chéo thành 1 bó 5 để đếm cực nhanh).',
            'Ví dụ: Tổ 1 bình chọn trái cây yêu thích: 6 bạn chọn Xoài, 4 bạn chọn Cam, 5 bạn chọn Nho. Mỗi bạn chỉ chọn một loại. Lập bảng và tính số bạn đã chọn.\n'
            'Bước 1: Lập bảng 3 dòng: Xoài (6), Cam (4), Nho (5).\n'
            'Bước 2: Kiểm tra tổng số bạn: 6 + 4 + 5 = 15 (bạn).',
            'Lỗi hay sai: Đếm xong quên cộng tổng các nhóm để đối chiếu xem có khớp tổng số bạn trong tổ không.'
        ),
        (
            'Đọc biểu đồ tranh có chú giải tỉ lệ',
            'Biểu đồ tranh dùng hình vẽ nhỏ để thể hiện số lượng:\n'
            '• Bước 1 (QUAN TRỌNG NHẤT): Đọc kỹ CHÚ GIẢI bên dưới xem 1 hình vẽ đại diện cho mấy vật (1 vật hay 2 vật, 5 vật?).\n'
            '• Bước 2: Đếm số hình vẽ ở mỗi hàng rồi NHÂN với giá trị ghi trong chú giải.',
            'Ví dụ: Biểu đồ tranh quy ước: 1 hình quả táo = 2 quả táo thật. Hàng của lớp 2A có 4 hình quả táo. Lớp 2A có mấy quả táo thật?\n'
            'Bước 1: Đếm được 4 hình quả táo.\n'
            'Bước 2: Nhân với 2 theo chú giải: 2 × 4 = 8 (quả táo).',
            'Lỗi hay sai: Quên đọc chú giải nên trả lời lớp 2A có 4 quả táo thay vì 8 quả táo!'
        ),
        (
            'So sánh số liệu từ biểu đồ tranh',
            'Đọc chú thích trước để biết một hình thay cho mấy vật. Đếm số vật ở từng hàng, rồi so sánh.\n'
            '• Nhóm nào nhiều nhất? Nhóm nào ít nhất?\n'
            '• Nhóm A nhiều hơn nhóm B bao nhiêu? (Lấy số lượng A trừ số lượng B).\n'
            '• Tổng số của tất cả các nhóm là bao nhiêu?',
            'Ví dụ: Một ngôi sao thay cho 2 quả táo. Lớp 2A có 4 sao, lớp 2B có 6 sao và lớp 2C có 3 sao. Lớp nào có nhiều táo nhất? Nhiều hơn lớp ít nhất mấy quả?\n'
            'Bước 1: Đếm thêm 2 cho mỗi sao. Lớp 2A có 8 quả, lớp 2B có 12 quả và lớp 2C có 6 quả. Lớp 2B nhiều nhất, lớp 2C ít nhất.\n'
            'Bước 2: Lớp 2B nhiều hơn lớp 2C: 12 − 6 = 6 (quả táo).',
            'Lỗi hay sai: Tự coi ô trống thiếu dữ liệu là số 0 mà không kiểm tra đề bài.'
        ),
    ],
    'G02T14': [
        (
            'Phân biệt Chắc chắn – Có thể – Không thể',
            'Khi quan sát một sự kiện ngẫu nhiên (rút bi, quay vòng quay, gieo xúc xắc):\n'
            '• CHẮC CHẮN: Mọi trường hợp có thể xảy ra đều cho kết quả đó.\n'
            '• KHÔNG THỂ: Không có vật nào trong hộp thỏa mãn kết quả đó.\n'
            '• CÓ THỂ: Trong hộp vừa có loại đó, vừa có loại khác nên có khi rút trúng, có khi không.',
            'Ví dụ: Trong hộp có 5 viên bi toàn màu đỏ. Em lấy ra 1 viên bi mà không nhìn. Em có chắc lấy được bi đỏ không?\n'
            'Bước 1: Lấy được viên bi đỏ → CHẮC CHẮN (vì cả hộp chỉ có bi đỏ).\n'
            'Bước 2: Lấy được viên bi xanh → KHÔNG THỂ (vì không có viên bi xanh nào).',
            'Lỗi hay sai: Gặp hộp có 9 bi đỏ và 1 bi xanh thì nói "chắc chắn lấy được bi đỏ". Dù chỉ có 1 bi xanh, vẫn CÓ THỂ rút trúng bi xanh!'
        ),
        (
            'Có bóng vàng thì có chắc lấy được bóng vàng?',
            'Trong túi chỉ có một bóng vàng và một bóng tím. Em lấy một bóng mà không nhìn.\n'
            '• Em có thể lấy được bóng vàng. Nhưng em cũng có thể lấy phải bóng tím, nên chưa chắc em lấy được bóng vàng. Em không thể lấy được bóng đen.\n'
            '• Nếu nói “bóng lấy ra có màu vàng hoặc tím” thì chắc chắn đúng. Em thử lấy từng quả xem có quả nào làm câu đó sai không.',
            'Ví dụ: Gieo xúc xắc có các mặt 1, 2, 3, 4, 5, 6. Có thể ra số 7 không? Còn số 6 thì sao?\n'
            'Bước 1: Ra mặt có số 7 → KHÔNG THỂ (vì chỉ có số từ 1 đến 6).\n'
            'Bước 2: Em có thể gieo được 6. Nhưng nếu mặt 5 ở trên thì em đâu được 6.\n'
            'Bước 3: Mặt lớn nhất cũng chỉ là 6, nên em chắc chắn gieo được một số bé hơn 10.',
            'Lỗi hay sai: Không đọc kỹ chữ "bé hơn 10" hoặc "hoặc" nên phân loại nhầm giữa Có thể và Chắc chắn.'
        ),
        (
            'Lượt rút sau không bị ép bởi lượt rút trước',
            'Khi rút thẻ xong rồi BỎ LẠI VÀO TÚI (có hoàn lại):\n'
            '• Lượt trước vừa rút ra thẻ đỏ KHÔNG làm thẻ đỏ biến mất ở lượt sau.\n'
            '• Ở lượt tiếp theo, cả hai màu có trong túi vẫn đều CÓ THỂ xuất hiện.',
            'Ví dụ: Trong túi có 1 thẻ đỏ và 1 thẻ xanh. Lan rút 3 lần liên tiếp (mỗi lần đều bỏ lại) và cả 3 lần đều ra thẻ đỏ. Lần thứ 4 có chắc sẽ ra thẻ xanh không?\n'
            'Bước 1: Lần thứ 4, trong túi vẫn còn 1 thẻ đỏ và 1 thẻ xanh.\n'
            'Bước 2: Vậy lần thứ 4, thẻ xanh và thẻ đỏ đều CÓ THỂ xuất hiện (không chắc chắn ra xanh).',
            'Lỗi hay sai: Nghĩ rằng "vừa ra 3 lần đỏ rồi nên lần thứ 4 chắc chắn phải ra xanh".'
        ),
    ],
}

GRADE3_LESSONS = {
    'G03T01': [
        (
            'Đọc, viết và phân tích số đến 100 000',
            'Số có đến 5 chữ số gồm 5 hàng từ phải sang trái:\n'
            '• Hàng đơn vị, hàng chục, hàng trăm (lớp đơn vị).\n'
            '• Hàng nghìn, hàng chục nghìn (lớp nghìn).\n'
            '• Cách đọc chuẩn: Tách 3 chữ số cuối riêng ra để đọc phần nghìn trước, phần đơn vị sau. Ví dụ 45 208 đọc là "bốn mươi lăm nghìn hai trăm linh tám".',
            'Ví dụ: Phân tích số 34 507 thành tổng theo các hàng.\n'
            'Bước 1: Xác định từng hàng: 3 chục nghìn, 4 nghìn, 5 trăm, 0 chục, 7 đơn vị.\n'
            'Bước 2: Viết thành tổng: 34 507 = 30 000 + 4 000 + 500 + 7.',
            'Lỗi hay sai: Bỏ sót chữ số 0 ở hàng chục hoặc hàng trăm khi viết số (ví dụ nghe "mười hai nghìn không trăm linh năm" lại viết thành 12 05 thay vì 12 005).'
        ),
        (
            'So sánh số đến 100 000 & Số chẵn, số lẻ',
            'Quy tắc so sánh hai số tự nhiên:\n'
            '• Số nào có NHIỀU CHỮ SỐ HƠN thì lớn hơn (10 000 > 9 999).\n'
            '• Nếu cùng số chữ số, so từng cặp chữ số từ TRÁI sang PHẢI (từ hàng lớn nhất).\n'
            '• Số chẵn có tận cùng là 0, 2, 4, 6, 8; số lẻ có tận cùng là 1, 3, 5, 7, 9.',
            'Ví dụ: Xếp từ bé đến lớn: 12 460; 9 980; 12 406; 13 000.\n'
            'Bước 1: 9 980 chỉ có 4 chữ số nên bé nhất.\n'
            'Bước 2: So 12 460 và 12 406: bằng nhau đến hàng trăm (4), so hàng chục 0 < 6 nên 12 406 < 12 460.\n'
            'Kết quả: 9 980 < 12 406 < 12 460 < 13 000.',
            'Lỗi hay sai: So sánh 9 980 với 10 000 lại nhìn chữ số đầu 9 > 1 mà quên đếm tổng số chữ số!'
        ),
        (
            'Làm tròn số đến hàng chục, trăm, nghìn, chục nghìn',
            'Muốn làm tròn, em cần nhìn hai chữ số đứng cạnh nhau.\n'
            '• Bước 1: Khoanh chữ số ở hàng cần làm tròn. Nhìn chữ số ngay bên phải vòng tròn.\n'
            '• Bước 2: Nếu chữ số vừa nhìn nhỏ hơn 5, giữ nguyên chữ số đã khoanh. Nếu là 5 hoặc lớn hơn, cộng thêm 1 vào hàng đã khoanh. Viết 0 vào tất cả các hàng bên phải.',
            'Ví dụ: Làm tròn số 34 567 đến hàng trăm và đến hàng nghìn.\n'
            'Bước 1 (đến hàng trăm): Chữ số hàng trăm là 5, bên phải là 6 (≥ 5) → làm tròn lên: 34 600.\n'
            'Bước 2 (đến hàng nghìn): Chữ số hàng nghìn là 4, bên phải là 5 (≥ 5) → làm tròn lên: 35 000.',
            'Lỗi hay sai: Làm tròn nối tiếp nhiều lần từ phải sang trái (làm tròn 34 460 thành 34 500 rồi lại làm tròn thành 35 000 là sai — đến hàng nghìn phải nhìn thẳng chữ số hàng trăm là 4 nên ra 34 000!).'
        ),
    ],
    'G03T02': [
        (
            'Mẹo thuộc nhanh bảng nhân 3, 4, 6, 7, 8, 9',
            'Không cần học vẹt rời rạc — hãy dùng 3 quy luật thông minh:\n'
            '• Tính chất giao hoán: Đổi chỗ hai thừa số tích không đổi (7 × 4 = 4 × 7 = 28) → giảm một nửa lượng phải học!\n'
            '• Tách thừa số quen thuộc: 7 × 8 = 7 × (5 + 3) = 35 + 21 = 56.\n'
            '• Bảng nhân 9: 9 × n = 10 × n − n (ví dụ 9 × 7 = 70 − 7 = 63; tổng hai chữ số 6 + 3 luôn bằng 9!).',
            'Ví dụ: Tính nhanh 8 × 7 và 9 × 6.\n'
            'Bước 1: 8 × 7 = 8 × 5 + 8 × 2 = 40 + 16 = 56.\n'
            'Bước 2: 9 × 6 = 60 − 6 = 54 (kiểm tra: 5 + 4 = 9, đúng!).',
            'Lỗi hay sai: Nhầm cặp gần nhau như 6 × 8 = 48 với 7 × 8 = 56, hoặc 7 × 9 = 63 với 8 × 9 = 72.'
        ),
        (
            'Từ một phép nhân tìm hai phép chia',
            'Phép nhân và phép chia luôn đi theo bộ ba số (gia đình phép tính):\n'
            '• Từ 7 × 8 = 56 ta viết ngay hai phép chia: 56 : 7 = 8 và 56 : 8 = 7.\n'
            '• Muốn tìm thương của 54 : 6, tự hỏi: "6 nhân mấy bằng 54?" → 6 × 9 = 54 nên 54 : 6 = 9.',
            'Ví dụ: Cho phép nhân 6 × 7 = 42. Viết hai phép chia tương ứng và tìm thương của 63 : 9.\n'
            'Bước 1: Từ 6 × 7 = 42 suy ra 42 : 6 = 7 và 42 : 7 = 6.\n'
            'Bước 2: Vì 9 × 7 = 63 nên 63 : 9 = 7.',
            'Lỗi hay sai: Tưởng phép chia cũng đổi chỗ được như phép nhân (42 : 6 = 7 nhưng 6 : 42 không bằng 7!).'
        ),
        (
            'Gấp một số lên nhiều lần & Giảm một số đi nhiều lần',
            'Phân biệt hai dạng toán lời văn then chốt lớp 3:\n'
            '• Gấp một số lên n lần: lấy số đó NHÂN với n (gấp 6 lên 4 lần: 6 × 4 = 24).\n'
            '• Giảm một số đi n lần: lấy số đó CHIA cho n (giảm 24 đi 4 lần: 24 : 4 = 6).\n'
            '• So sánh gấp mấy lần: lấy số lớn CHIA cho số bé.',
            'Ví dụ: Lan có 8 bông hoa, số hoa của Mai gấp 3 lần số hoa của Lan. Hỏi Mai có bao nhiêu bông hoa?\n'
            'Bước 1: "Gấp 3 lần" → phép nhân 8 × 3.\n'
            'Bước 2: 8 × 3 = 24 (bông hoa).',
            'Lỗi hay sai: Nhầm "gấp 3 lần" (nhân 3) với "thêm 3" (cộng 3), hoặc nhầm "giảm đi 3 lần" (chia 3) với "giảm đi 3 đơn vị" (trừ 3).'
        ),
    ],
    'G03T03': [
        (
            'Đặt tính nhân số có nhiều chữ số với số có một chữ số',
            'Quy tắc đặt tính nhân:\n'
            '• Viết thừa số có 1 chữ số thẳng dưới hàng ĐƠN VỊ của thừa số thứ nhất.\n'
            '• Nhân lần lượt từ PHẢI sang TRÁI: lấy thừa số thứ hai nhân với từng chữ số của thừa số thứ nhất.\n'
            '• Nếu lượt nhân nào từ 10 trở lên, viết chữ số đơn vị và NHỚ chữ số chục sang hàng kế tiếp bên trái.',
            'Ví dụ: Tính 123 × 4 và 246 × 3.\n'
            'Bước 1: 123 × 4: 4×3=12 (viết 2 nhớ 1); 4×2+1=9; 4×1=4 → 492.\n'
            'Bước 2: 246 × 3: 3×6=18 (viết 8 nhớ 1); 3×4+1=13 (viết 3 nhớ 1); 3×2+1=7 → 738.',
            'Lỗi hay sai: Cộng phần nhớ TRƯỚC khi nhân (ví dụ 246 × 3, ở hàng chục lại lấy (4 + 1) × 3 = 15 thay vì 4 × 3 + 1 = 13!). Luôn NHÂN XONG MỚI CỘNG NHỚ!'
        ),
        (
            'Nhân nhẩm với số tròn chục, tròn trăm, tròn nghìn',
            'Quy tắc nhân nhẩm gọn:\n'
            '• 300 × 4: lấy 3 × 4 = 12 rồi viết thêm hai chữ số 0 thành 1 200.\n'
            '• 2 000 × 5: lấy 2 × 5 = 10 rồi viết thêm ba chữ số 0 thành 10 000.\n'
            '• Nhân với số có chữ số 0 ở giữa (như 205 × 4): nhớ 4 × 0 = 0, cộng phần nhớ vào ngay hàng đó.',
            'Ví dụ: Tính 1 205 × 4.\n'
            'Bước 1: 4 × 5 = 20, viết 0 nhớ 2.\n'
            'Bước 2: 4 × 0 = 0, thêm 2 bằng 2, viết 2.\n'
            'Bước 3: 4 × 2 = 8; 4 × 1 = 4. Kết quả: 4 820.',
            'Lỗi hay sai: Gặp chữ số 0 ở giữa thì viết 0 luôn mà quên cộng phần nhớ 2 vào (ra 4 800 thay vì 4 820).'
        ),
        (
            'Ước lượng kết quả để tự phát hiện lỗi sai hàng',
            'Trước hoặc sau khi đặt tính, hãy làm tròn số lớn để ước lượng nhanh:\n'
            '• Ví dụ 1 980 × 4 gần với 2 000 × 4 = 8 000.\n'
            '• Nếu tính ra 792 hoặc 79 200 là biết ngay đã sai một hàng chữ số!',
            'Ví dụ: Ước lượng 312 × 3 rồi tính chính xác để kiểm tra.\n'
            'Bước 1: Làm tròn 312 gần 300 → 300 × 3 = 900.\n'
            'Bước 2: Tính chính xác: 312 × 3 = 936 (rất gần 900, hợp lý!).',
            'Lỗi hay sai: Tính xong không kiểm tra lại độ lớn nên không nhận ra mình viết thiếu chữ số 0.'
        ),
    ],
    'G03T04': [
        (
            'Phép chia hết và phép chia có dư',
            'Trong phép chia số tự nhiên:\n'
            '• Phép chia hết có số dư bằng 0.\n'
            '• Phép chia có dư thỏa mãn 2 quy tắc:\n'
            '  1) SỐ DƯ LUÔN BÉ HƠN SỐ CHIA (0 < số dư < số chia).\n'
            '  2) Số bị chia = Thương × Số chia + Số dư.',
            'Ví dụ: Thực hiện phép chia 29 : 4 và kiểm tra lại.\n'
            'Bước 1: Tìm số lớn nhất nhân 4 không vượt quá 29: 4 × 7 = 28.\n'
            'Bước 2: Số dư là 29 − 28 = 1 (kiểm tra: 1 < 4, hợp lệ!).\n'
            'Bước 3: Vậy 29 : 4 = 7 (dư 1). Kiểm tra ngược: 7 × 4 + 1 = 29 (đúng!).',
            'Lỗi hay sai: Để số dư lớn hơn hoặc bằng số chia (ví dụ viết 29 : 4 = 6 dư 5 là sai vì 5 vẫn còn chia được cho 4 thêm 1 lần nữa!).'
        ),
        (
            'Đặt tính chia số có nhiều chữ số cho số có một chữ số',
            'Chia từ trái sang phải. Mỗi lần hạ một chữ số, em chỉ mang theo phần còn dư. Phần đã chia hết thì không dùng lại.\nEm có thể kẻ ba cột Trăm, Chục, Đơn vị. Mỗi cột ghi phần một bạn nhận được. Một bó trăm đổi được 10 bó chục. Một bó chục đổi được 10 que rời.\n'
            '• Lấy chữ số đầu tiên chia cho số chia (nếu bé hơn số chia thì lấy 2 chữ số đầu).\n'
            '• Khi đã viết chữ số đầu của thương, mỗi lần hạ một chữ số em viết thêm một chữ số vào thương. Trước khi chia, em đổi phần dư sang hàng tiếp theo. Chẳng hạn, còn dư 1 chục thì đổi thành 10 đơn vị. Hạ 2 được 10 + 2 = 12. Nếu hạ 8 thì được 10 + 8 = 18.\n• Khi nào em viết 0? So sánh cả số vừa ghép với số chia. Nếu số đó bé hơn số chia, em viết 0 ở hàng đang tính rồi giữ lại cả số đó làm số dư.',
            'Ví dụ: Đặt tính rồi tính 618 : 3.\n'
            'Bước 1: Chia đều 6 trăm cho 3 bạn. Mỗi bạn được 2 trăm, còn dư 0 trăm. Viết 2 ở hàng trăm. Đã chia hết 6 trăm nên khi hạ 1, em chỉ có 1 chục.\n'
            'Bước 2: Có 1 bó chục mà có tới 3 bạn. Không bạn nào được một bó chục nguyên vẹn. Ghi 0 ở cột Chục để giữ chỗ. Em vẫn còn bó chục đó để chia tiếp.\n'
            'Bước 3: Hãy hình dung em còn 1 bó 10 que và 8 que rời. Tháo bó đó ra, em có 10 + 8 = 18 que. Chia 18 que cho 3 bạn, mỗi bạn được 6 que. Vậy mỗi bạn có 2 trăm, 0 chục và 6 đơn vị. Thương là 206.',
            'Lỗi hay sai: Nếu chỉ chia 8 cho 3, em đã bỏ quên cả bó 10 que. Nếu viết 26, chữ số 2 lại chỉ 2 chục. Mỗi bạn đã nhận 2 trăm nên em phải viết 206. Thử lại thấy 26 × 3 = 78, còn 206 × 3 = 618. Đổi sang 642 : 3. Sau khi chia 4 chục cho 3 còn dư 1 chục, hạ 2 được 12. Dù 2 bé hơn 3, em vẫn viết 4 vì 12 : 3 = 4. Vậy 642 : 3 = 214.\n\nTự thử với 824 que chia đều cho 4 bạn. Sau khi chia 8 trăm, em còn 2 bó chục và 4 que rời. Tháo cả hai bó, em có bao nhiêu que để chia tiếp? Hãy viết số que mỗi bạn nhận ở cả ba hàng rồi nhân với 4. Nếu không được 824, em kiểm tra xem đã dùng hết phần dư chưa.'
        ),
        (
            'Xử lý số dư trong bài toán thực tế',
            'Cùng một phép chia 29 : 4 = 7 (dư 1), nhưng đáp số thực tế tùy vào câu hỏi:\n'
            '• Hỏi "cần ÍT NHẤT bao nhiêu xe 4 chỗ để chở HẾT 29 người?": 7 xe chở 28 người, còn dư 1 người vẫn phải thêm 1 xe nữa → cần 7 + 1 = 8 xe.\n'
            '• Hỏi "đóng được NHIỀU NHẤT bao nhiêu hộp ĐẦY 4 cái bánh?": chỉ lấy phần thương → 7 hộp đầy (thừa 1 cái).',
            'Ví dụ: Có 29 học sinh đi tham quan, mỗi xe ô tô chở được nhiều nhất 4 học sinh. Hỏi cần ít nhất mấy xe để chở hết?\n'
            'Bước 1: Chia: 29 : 4 = 7 (dư 1).\n'
            'Bước 2: Vì còn dư 1 bạn nên cần thêm 1 xe nữa: 7 + 1 = 8 (xe).',
            'Lỗi hay sai: Bỏ quên số dư khi bài yêu cầu chở HẾT mọi người, hoặc cộng thêm 1 khi bài chỉ hỏi số hộp ĐẦY.'
        ),
    ],
    'G03T05': [
        (
            'Thứ tự thực hiện phép tính trong biểu thức số',
            'Ba quy tắc bất di bất dịch:\n'
            '• Quy tắc 1: Nếu chỉ có cộng và trừ, hoặc chỉ có nhân và chia → tính từ TRÁI sang PHẢI.\n'
            '• Quy tắc 2: Nếu có cả nhân, chia và cộng, trừ → làm NHÂN, CHIA TRƯỚC; CỘNG, TRỪ SAU.\n'
            '• Quy tắc 3: Nếu có dấu ngoặc đơn ( ) → làm TRONG NGOẶC TRƯỚC.',
            'Ví dụ: So sánh giá trị hai biểu thức: 18 + 6 : 3 và (18 + 6) : 3.\n'
            'Bước 1: Với 18 + 6 : 3 (không ngoặc, chia trước): 18 + 2 = 20.\n'
            'Bước 2: Với (18 + 6) : 3 (trong ngoặc trước): 24 : 3 = 8.\n'
            'Nhận xét: Dấu ngoặc làm thay đổi hoàn toàn kết quả!',
            'Lỗi hay sai: Tính 18 + 6 = 24 rồi mới chia 3 khi không có dấu ngoặc.'
        ),
        (
            'Tìm thành phần chưa biết trong phép nhân và phép chia',
            'Ghi nhớ 3 công thức cốt lõi:\n'
            '• Tìm THỪA SỐ chưa biết (□ × 4 = 28): lấy TÍCH chia thừa số đã biết (28 : 4 = 7).\n'
            '• Tìm SỐ BỊ CHIA (□ : 5 = 8): lấy THƯƠNG NHÂN SỐ CHIA (8 × 5 = 40).\n'
            '• Tìm SỐ CHIA (36 : □ = 4): lấy SỐ BỊ CHIA CHIA THƯƠNG (36 : 4 = 9).',
            'Ví dụ: Tìm □ biết (a) □ : 6 = 9 và (b) 48 : □ = 6.\n'
            'Bước 1: Câu (a) tìm số bị chia → □ = 9 × 6 = 54.\n'
            'Bước 2: Câu (b) tìm số chia → □ = 48 : 6 = 8.\n'
            'Kiểm tra lại: 54 : 6 = 9 và 48 : 8 = 6 (đều đúng!).',
            'Lỗi hay sai: Nhầm giữa tìm số bị chia (phép nhân) và tìm số chia (phép chia). Hãy nhớ: Số bị chia đứng trước dấu chia thường là số lớn nhất!'
        ),
        (
            'Tính nhanh bằng tính chất giao hoán & kết hợp',
            'Trong phép cộng hoặc phép nhân, em có thể đổi chỗ và ghép nhóm thuận tiện:\n'
            '• Phép cộng: 17 + 28 + 3 = (17 + 3) + 28 = 20 + 28 = 48.\n'
            '• Phép nhân: (2 × 7) × 5 = (2 × 5) × 7 = 10 × 7 = 70.',
            'Ví dụ: Tính nhanh 4 × 9 × 5.\n'
            'Bước 1: Thấy 4 × 5 = 20 (số tròn chục) nên ghép trước.\n'
            'Bước 2: 20 × 9 = 180.',
            'Lỗi hay sai: Tự ý đổi chỗ các số trong phép trừ hoặc phép chia (ví dụ 20 : 4 khác 4 : 20).'
        ),
    ],
    'G03T06': [
        (
            'Giải bài toán bằng hai bước tính',
            'Bài toán hai bước không thể tính ngay đáp số trong 1 phép tính mà cần một đại lượng trung gian:\n'
            '• Bước 1: Tóm tắt đề bài (bằng lời hoặc sơ đồ đoạn thẳng) để thấy điều chưa biết ở giữa.\n'
            '• Bước 2: Tính đại lượng trung gian trước.\n'
            '• Bước 3: Dùng kết quả bước 1 để tính câu hỏi cuối cùng của đề bài.',
            'Ví dụ: Thùng thứ nhất có 18 lít dầu, thùng thứ hai có gấp đôi thùng thứ nhất. Hỏi cả hai thùng có bao nhiêu lít dầu?\n'
            'Bước 1: Tìm số dầu thùng thứ hai: 18 × 2 = 36 (lít).\n'
            'Bước 2: Tìm tổng cả hai thùng: 18 + 36 = 54 (lít).',
            'Lỗi hay sai: Tính xong bước 1 (36 lít) rồi dừng luôn mà quên bước 2 tính tổng cả hai thùng!'
        ),
        (
            'Bài toán rút về đơn vị (Dạng 1: Chia rồi nhân)',
            'Khi các phần đều NHƯ NHAU, muốn biết nhiều phần có bao nhiêu ta tìm GIÁ TRỊ MỘT PHẦN trước:\n'
            '• Bước 1 (Rút về đơn vị): Chia để tìm giá trị của 1 phần (1 hộp, 1 quyển vở, 1 xe).\n'
            '• Bước 2: Nhân giá trị 1 phần với số phần đề bài hỏi.',
            'Ví dụ: Mua 3 quyển vở hết 21 000 đồng. Hỏi mua 5 quyển vở như thế hết bao nhiêu tiền?\n'
            'Bước 1: Giá tiền 1 quyển vở là: 21 000 : 3 = 7 000 (đồng).\n'
            'Bước 2: Giá tiền 5 quyển vở là: 7 000 × 5 = 35 000 (đồng).',
            'Lỗi hay sai: Lấy 21 000 × 5 ngay mà quên chia cho 3 để tìm giá 1 quyển trước.'
        ),
        (
            'Bài toán rút về đơn vị (Dạng 2: Chia rồi chia)',
            'Dạng thứ hai: biết số lượng của một số nhóm bằng nhau, hỏi một tổng mới chia được thành mấy nhóm:\n'
            '• Bước 1 (Rút về đơn vị): Chia để tìm số vật trong 1 nhóm.\n'
            '• Bước 2: Lấy tổng số vật mới CHIA cho số vật trong 1 nhóm.',
            'Ví dụ: Xếp đều 24 cái bánh vào 4 hộp. Hỏi có 42 cái bánh cùng loại thì xếp được mấy hộp như thế?\n'
            'Bước 1: Số bánh trong 1 hộp: 24 : 4 = 6 (cái).\n'
            'Bước 2: Số hộp xếp được với 42 cái bánh: 42 : 6 = 7 (hộp).',
            'Lỗi hay sai: Quen tay làm phép nhân 42 × 6 ở bước 2 thay vì phép chia 42 : 6. Luôn đọc kỹ đơn vị câu hỏi (hỏi số hộp hay hỏi số bánh)!'
        ),
    ],
    'G03T07': [
        (
            'Ý nghĩa của 1/2, 1/3, 1/4, ..., 1/9 của một hình',
            'Để tô màu đúng 1/n của một hình:\n'
            '• Điều kiện bắt buộc: Chia hình ban đầu thành n PHẦN BẰNG NHAU.\n'
            '• Lấy hoặc tô màu ĐÚNG 1 PHẦN trong n phần đó.\n'
            '• Ví dụ: 1/4 đọc là "một phần tư" (chia làm 4 phần bằng nhau, lấy 1 phần).',
            'Ví dụ: Một chiếc bánh hình chữ nhật được cắt thành 4 miếng bằng nhau. Lan ăn 1 miếng. Lan ăn mấy phần của chiếc bánh? Còn mấy miếng?\n'
            'Bước 1: Toàn bộ chiếc bánh chia thành 4 phần đều nhau.\n'
            'Bước 2: 1 miếng Lan ăn là 1/4 chiếc bánh; phần còn lại là 3 miếng.',
            'Lỗi hay sai: Chia hình thành 4 phần KHÔNG BẰNG NHAU rồi vẫn gọi 1 phần là 1/4.'
        ),
        (
            'Tìm một phần mấy của một số lượng',
            'Quy tắc tìm 1/n của một số:\n'
            '• Muốn tìm 1/n của một số, ta lấy số đó CHIA cho n.\n'
            '• Ví dụ: 1/4 của 20 viên bi là 20 : 4 = 5 (viên bi); 1/5 của 35 phút là 35 : 5 = 7 (phút).',
            'Ví dụ: Một rổ có 24 quả cam. Mẹ biếu bà 1/3 số cam trong rổ. Hỏi mẹ biếu bà bao nhiêu quả cam?\n'
            'Bước 1: Tìm 1/3 của 24 → lấy 24 chia cho 3.\n'
            'Bước 2: 24 : 3 = 8 (quả cam).',
            'Lỗi hay sai: Lấy 24 − 3 = 21 hoặc 24 × 3 = 72 thay vì chia cho 3.'
        ),
        (
            'So sánh các phần bằng nhau & Bài toán phần còn lại',
            'Nhận xét thú vị: Cùng một chiếc bánh, chia càng nhiều phần thì mỗi phần càng NHỎ (1/2 > 1/3 > 1/4 > 1/6).\n'
            'Khi bài hỏi phần CÒN LẠI sau khi đã lấy 1/n:\n'
            '• Bước 1: Tìm số lượng đã lấy bằng phép chia.\n'
            '• Bước 2: Lấy tổng ban đầu trừ đi số lượng đã lấy.',
            'Ví dụ: Có 36 quyển sách, đã cho mượn 1/4 số sách đó. Hỏi còn lại bao nhiêu quyển sách?\n'
            'Bước 1: Số sách đã cho mượn: 36 : 4 = 9 (quyển).\n'
            'Bước 2: Số sách còn lại: 36 − 9 = 27 (quyển).',
            'Lỗi hay sai: Tính ra 9 quyển rồi kết luận đó là số sách còn lại (quên bước trừ 36 − 9).'
        ),
    ],
    'G03T08': [
        (
            'Chu vi hình tam giác và hình tứ giác',
            'Chu vi của một hình phẳng là TỔNG ĐỘ DÀI đường bao khép kín xung quanh hình đó:\n'
            '• Chu vi hình tam giác = tổng độ dài 3 cạnh (cùng đơn vị đo).\n'
            '• Chu vi hình tứ giác = tổng độ dài 4 cạnh (cùng đơn vị đo).\n'
            '• Mẹo nhớ: Tưởng tượng em đi bộ một vòng quanh bờ rào rồi quay về điểm xuất phát.',
            'Ví dụ: Tính chu vi tam giác có độ dài 3 cạnh là 5 cm, 7 cm, 8 cm.\n'
            'Bước 1: Kiểm tra đơn vị: cả 3 cạnh đều là cm.\n'
            'Bước 2: Cộng 3 cạnh: 5 + 7 + 8 = 20 (cm).',
            'Lỗi hay sai: Cộng trực tiếp các cạnh khi chúng KHÁC ĐƠN VỊ (như 2 dm + 15 cm + 15 cm). Phải đổi 2 dm = 20 cm trước!'
        ),
        (
            'Chu vi hình chữ nhật',
            'Hình chữ nhật có 2 chiều dài bằng nhau và 2 chiều rộng bằng nhau.\n'
            '• Công thức: Chu vi hình chữ nhật = (Chiều dài + Chiều rộng) × 2 (cùng đơn vị đo).\n'
            '• Nửa chu vi hình chữ nhật = Chu vi : 2 = Chiều dài + Chiều rộng.',
            'Ví dụ: Một mảnh vườn hình chữ nhật có chiều dài 12 m, chiều rộng 8 m. Tính chu vi mảnh vườn.\n'
            'Bước 1: Tính tổng chiều dài và chiều rộng (trong ngoặc): 12 + 8 = 20 (m).\n'
            'Bước 2: Nhân 2: 20 × 2 = 40 (m).',
            'Lỗi hay sai: Quên dấu ngoặc nên tính 12 + 8 × 2 = 28 m, hoặc nhân nhầm dài × rộng (đó là DIỆN TÍCH, không phải chu vi!).'
        ),
        (
            'Chu vi hình vuông & Tìm cạnh khi biết chu vi',
            'Hình vuông có 4 cạnh đều bằng nhau:\n'
            '• Chu vi hình vuông = Độ dài một cạnh × 4.\n'
            '• Ngược lại, biết chu vi hình vuông → Độ dài một cạnh = Chu vi : 4.',
            'Ví dụ: (a) Tính chu vi hình vuông cạnh 9 cm. (b) Một khung ảnh hình vuông có chu vi 32 cm, tính độ dài một cạnh.\n'
            'Bước 1: (a) Chu vi = 9 × 4 = 36 (cm).\n'
            'Bước 2: (b) Độ dài một cạnh = 32 : 4 = 8 (cm).',
            'Lỗi hay sai: Tính chu vi hình vuông cạnh 9 cm thành 9 × 9 = 81 cm (nhầm sang công thức diện tích!).'
        ),
    ],
    'G03T09': [
        (
            'Khái niệm diện tích & Đơn vị xăng-ti-mét vuông (cm²)',
            'Diện tích là phần bề mặt nằm BÊN TRONG một hình.\n'
            '• Xăng-ti-mét vuông (viết là cm²) là diện tích của một hình vuông có cạnh dài 1 cm.\n'
            '• Để đo diện tích một hình trên lưới ô vuông 1 cm², ta đếm số ô vuông phủ kín hình đó (không chồng lên nhau).',
            'Ví dụ: Hình A gồm 6 ô vuông, hình B gồm 8 ô vuông. Mỗi ô có diện tích 1 cm². Hình nào có diện tích lớn hơn? Lớn hơn bao nhiêu cm²?\n'
            'Bước 1: Diện tích hình A là 6 cm², diện tích hình B là 8 cm².\n'
            'Bước 2: Diện tích hình B lớn hơn diện tích hình A là 8 − 6 = 2 (cm²).',
            'Lỗi hay sai: Viết thiếu số mũ 2 nhỏ ở trên (ghi 8 cm thay vì 8 cm²). Nhớ: độ dài là cm, diện tích phải là cm²!'
        ),
        (
            'Diện tích hình chữ nhật & Diện tích hình vuông',
            'Từ cách đếm số hàng × số ô mỗi hàng, ta có hai công thức chuẩn:\n'
            '• Diện tích hình chữ nhật = Chiều dài × Chiều rộng (cùng đơn vị đo).\n'
            '• Diện tích hình vuông = Cạnh × Cạnh.',
            'Ví dụ: Tính diện tích hình chữ nhật dài 8 cm, rộng 3 cm và hình vuông cạnh 5 cm.\n'
            'Bước 1: Diện tích hình chữ nhật: 8 × 3 = 24 (cm²).\n'
            'Bước 2: Diện tích hình vuông: 5 × 5 = 25 (cm²).',
            'Lỗi hay sai: Tính diện tích hình vuông cạnh 5 cm bằng 5 × 4 = 20 cm² (nhầm công thức chu vi!).'
        ),
        (
            'Phân biệt Chu vi với Diện tích & Khối hộp chữ nhật, lập phương',
            'Nhớ rõ sự khác biệt:\n'
            '• Chu vi là đường viền bao quanh (đơn vị cm, m).\n'
            '• Diện tích là bề mặt tô kín bên trong (đơn vị cm², m²).\n'
            '• Cả khối lập phương và khối hộp chữ nhật đều có ĐÚNG 6 mặt, 12 cạnh và 8 đỉnh.',
            'Ví dụ: Hình vuông cạnh 4 cm có chu vi và diện tích thế nào?\n'
            'Bước 1: Chu vi = 4 × 4 = 16 cm (độ dài đường viền).\n'
            'Bước 2: Diện tích = 4 × 4 = 16 cm² (bề mặt bên trong — cùng con số 16 nhưng khác hẳn đại lượng và đơn vị!).',
            'Lỗi hay sai: Đếm thiếu mặt khuất phía sau của khối hộp chữ nhật trên hình vẽ (nên tưởng chỉ có 3 mặt thay vì 6 mặt).'
        ),
    ],
    'G03T10': [
        (
            'Mi-li-mét (mm) & Đổi đơn vị độ dài',
            'Mi-li-mét viết tắt là mm, dùng để đo những vật rất nhỏ hoặc mỏng (độ dày đồng xu, quyển vở, ngòi bút):\n'
            '• 1 cm = 10 mm.\n'
            '• 1 dm = 100 mm; 1 m = 1 000 mm.\n'
            '• Trên thước học sinh, mỗi vạch chia nhỏ nhất giữa hai số cm liên tiếp chính là 1 mm.',
            'Ví dụ: Đổi 3 cm 4 mm sang mi-li-mét. Sau đó viết 25 mm dưới dạng xăng-ti-mét và mi-li-mét.\n'
            'Bước 1: 3 cm = 30 mm → 3 cm 4 mm = 30 + 4 = 34 mm.\n'
            'Bước 2: 25 mm = 20 mm + 5 mm = 2 cm 5 mm.',
            'Lỗi hay sai: Nghĩ 1 cm = 100 mm nên đổi nhầm 3 cm thành 300 mm.'
        ),
        (
            'Gam (g) và Mi-li-lít (ml) — Mốc đổi 1 000',
            'Hai đơn vị đo nhỏ của khối lượng và dung tích đều gắn với mốc 1 000:\n'
            '• Khối lượng: 1 kg = 1 000 g (100 g bằng một lạng).\n'
            '• Dung tích: 1 lít (l) = 1 000 ml (một hộp sữa nhỏ khoảng 180 ml, một chai nước suối khoảng 500 ml).',
            'Ví dụ: Đổi 2 kg 50 g sang gam và tính 1 lít nước rót đầy mấy cốc 250 ml?\n'
            'Bước 1: 2 kg = 2 000 g → 2 kg 50 g = 2 000 + 50 = 2 050 g.\n'
            'Bước 2: 1 lít = 1 000 ml; vì 250 × 4 = 1 000 nên rót được 4 cốc.',
            'Lỗi hay sai: Viết 2 kg 50 g = 250 g (quên chữ số 0 ở hàng trăm! Đúng là 2 050 g).'
        ),
        (
            'Nhiệt độ & Cách đọc nhiệt kế (°C)',
            'Độ C (viết tắt °C) là đơn vị đo NHIỆT ĐỘ (nóng hay lạnh):\n'
            '• Nước đá đang tan ở 0 °C; nước sôi ở 100 °C.\n'
            '• Nhiệt độ cơ thể người khỏe mạnh khoảng 37 °C; nếu trên 38 °C là bị sốt.\n'
            '• Khi đọc nhiệt kế, nhìn ngang tầm mắt vào đỉnh cột chất lỏng xem chỉ vạch nào.',
            'Ví dụ: Sáng nay nhiệt độ là 22 °C, đến trưa tăng thêm 7 °C. Hỏi buổi trưa nhiệt độ là bao nhiêu?\n'
            'Bước 1: Tăng thêm → cộng: 22 + 7 = 29.\n'
            'Bước 2: Ghi đúng đơn vị nhiệt độ: 29 °C.',
            'Lỗi hay sai: Quên ký hiệu độ (°) khi viết °C, hoặc nhầm vạch chia 2 độ thành 1 độ trên nhiệt kế.'
        ),
    ],
    'G03T11': [
        (
            'Đọc giờ chính xác đến từng phút & Giờ kém',
            'Mặt đồng hồ chia 60 vạch nhỏ ứng với 60 phút (1 giờ = 60 phút):\n'
            '• Mỗi số lớn cách nhau 5 phút; mỗi vạch nhỏ là 1 phút.\n'
            '• Cách đọc giờ hơn: đếm phút từ số 12 theo chiều kim đồng hồ (ví dụ 6 giờ 42 phút).\n'
            '• Cách đọc giờ kém (khi kim phút qua số 6): tính số phút còn thiếu đến giờ kế tiếp (6 giờ 42 phút còn gọi là 7 giờ kém 18 phút vì 60 − 42 = 18).',
            'Ví dụ: Kim giờ nằm giữa số 6 và số 7. Kim phút đi qua số 8 thêm 2 vạch nhỏ. Đồng hồ chỉ mấy giờ, mấy phút?\n'
            'Bước 1: Kim giờ qua số 6 → 6 giờ.\n'
            'Bước 2: Số 8 là 8 × 5 = 40 phút, thêm 2 vạch là 42 phút → 6 giờ 42 phút (hoặc 7 giờ kém 18 phút).',
            'Lỗi hay sai: Thấy kim giờ gần sát số 7 nên đọc nhầm 6 giờ 42 phút thành 7 giờ 42 phút!'
        ),
        (
            'Tính khoảng thời gian đi qua mốc giờ tròn',
            'Khi cộng thời gian mà số phút vượt quá 60:\n'
            '• Đổi mỗi 60 phút thành 1 giờ rồi cộng sang giờ.\n'
            '• Hoặc tách phút để nhảy đến GIỜ TRÒN trước, rồi cộng phần phút còn lại.',
            'Ví dụ: Tiết học bắt đầu lúc 8 giờ 45 phút và kéo dài 35 phút. Hỏi mấy giờ kết thúc?\n'
            'Bước 1: Từ 8 giờ 45 phút cần thêm 15 phút để tròn 9 giờ.\n'
            'Bước 2: Còn dư 35 − 15 = 20 phút → kết thúc lúc 9 giờ 20 phút.',
            'Lỗi hay sai: Viết kết quả là "8 giờ 80 phút" mà quên đổi 60 phút = 1 giờ.'
        ),
        (
            'Đọc và viết số La Mã từ 1 đến 20',
            'Ba chữ số La Mã cơ bản: I = 1; V = 5; X = 10.\n'
            '• Ghép bên PHẢI là CỘNG thêm: VI = 6, VII = 7, VIII = 8, XI = 11, XV = 15, XX = 20.\n'
            '• Ghép I bên TRÁI là BỚT đi 1: IV = 4 (5 − 1), IX = 9 (10 − 1), XIV = 14, XIX = 19.\n'
            '• Quy tắc: Không viết quá 3 chữ I hoặc 3 chữ X liền nhau.',
            'Ví dụ: Đọc các số La Mã VII, XIV, XIX và viết số 18 bằng số La Mã.\n'
            'Bước 1: VII = 5 + 2 = 7; XIV = 10 + 4 = 14; XIX = 10 + 9 = 19.\n'
            'Bước 2: 18 = 10 + 5 + 3 → viết là XVIII.',
            'Lỗi hay sai: Viết số 4 là IIII hoặc số 9 là VIIII (sai quy tắc viết tối đa 3 chữ I; đúng phải là IV và IX!).'
        ),
    ],
    'G03T12': [
        (
            'Nhận biết các mệnh giá tiền Việt Nam đến 500 000 đồng',
            'Các tờ tiền lớn hơn ở lớp 3: 100 000 đồng, 200 000 đồng, 500 000 đồng.\n'
            '• Luôn kiểm tra cả CON SỐ mệnh giá và DÒNG CHỮ in trên tờ tiền (ví dụ "MỘT TRĂM NGHÌN ĐỒNG").\n'
            '• Khi đếm nhiều tờ tiền: hãy xếp riêng các tờ cùng mệnh giá rồi nhân/cộng cho đỡ nhầm.',
            'Ví dụ: Trong ví có 1 tờ 50 000 đồng, 2 tờ 20 000 đồng và 1 tờ 10 000 đồng. Tính tổng số tiền.\n'
            'Bước 1: 2 tờ 20 000 đồng là 20 000 × 2 = 40 000 (đồng).\n'
            'Bước 2: Tổng tiền: 50 000 + 40 000 + 10 000 = 100 000 (đồng).',
            'Lỗi hay sai: Nhìn nhanh tờ 10 000 đồng với tờ 100 000 đồng bị lẫn số lượng chữ số 0.'
        ),
        (
            'Đổi tiền & Ghép nhiều cách trả đúng số tiền',
            'Một số tiền có thể ghép từ nhiều bộ tờ tiền khác nhau:\n'
            '• Mẹo tìm cách trả gọn nhất: ưu tiên chọn tờ tiền mệnh giá lớn nhất nhưng không vượt quá số tiền cần trả trước, rồi bù thêm các tờ nhỏ hơn.',
            'Ví dụ: Em có một tờ 50 000 đồng, một tờ 20 000 đồng và hai tờ 10 000 đồng. Tìm hai cách trả đúng 70 000 đồng.\n'
            'Bước 1: Cách 1: 1 tờ 50 000 + 1 tờ 20 000 = 70 000 (đồng).\n'
            'Bước 2: Cách 2: 1 tờ 50 000 + 2 tờ 10 000 = 70 000 (đồng).',
            'Lỗi hay sai: Đếm thiếu hoặc dư 1 tờ 10 000 đồng khi nhẩm mà không cộng kiểm tra lại.'
        ),
        (
            'Lập kế hoạch mua hàng & Kiểm tra tiền thừa',
            'Quy trình 3 bước khi đi mua nhiều món đồ:\n'
            '• Bước 1: Tính tiền từng loại món (Giá 1 món × Số lượng mua).\n'
            '• Bước 2: Cộng tổng tất cả các món và so với số tiền mình đang có (nếu tổng > tiền có thì không đủ mua!).\n'
            '• Bước 3: Tính tiền thừa = Tiền đưa − Tổng tiền mua.',
            'Ví dụ: Em có 50 000 đồng, mua 3 quyển vở giá 8 000 đồng/quyển và 1 cây bút giá 6 000 đồng. Sau khi mua vở và bút, em còn bao nhiêu tiền?\n'
            'Bước 1: Tiền mua 3 quyển vở: 8 000 × 3 = 24 000 (đồng).\n'
            'Bước 2: Tổng tiền mua hàng: 24 000 + 6 000 = 30 000 (đồng).\n'
            'Bước 3: Tiền thừa: 50 000 − 30 000 = 20 000 (đồng).',
            'Lỗi hay sai: Quên nhân giá 1 quyển vở với số lượng 3 (chỉ lấy 8 000 + 6 000 = 14 000 đồng).'
        ),
    ],
    'G03T13': [
        (
            'Góc vuông, góc không vuông & Cách dùng êke kiểm tra',
            'Góc được tạo bởi hai cạnh chung một đỉnh.\n'
            '• Cách dùng êke kiểm tra góc vuông:\n'
            '  1) Đặt đỉnh góc vuông của êke trùng khít đỉnh góc cần đo.\n'
            '  2) Đặt một cạnh góc vuông của êke trùng với một cạnh của góc.\n'
            '  3) Nếu cạnh còn lại trùng khít cạnh góc vuông kia của êke → đó là GÓC VUÔNG; nếu nằm lệch vào trong hay ra ngoài → GÓC KHÔNG VUÔNG.',
            'Ví dụ: Kiểm tra 4 góc của tờ giấy vở hình chữ nhật.\n'
            'Bước 1: Đặt góc vuông êke lần lượt vào từng góc của tờ giấy.\n'
            'Bước 2: Cả 4 góc đều khớp hoàn toàn với hai cạnh góc vuông của êke → hình chữ nhật có 4 góc vuông.',
            'Lỗi hay sai: Đặt nhầm góc nhọn của êke để đo thay vì góc vuông của êke!'
        ),
        (
            'Trung điểm của đoạn thẳng',
            'Điểm O là TRUNG ĐIỂM của đoạn thẳng AB khi thỏa mãn ĐỦ 2 điều kiện:\n'
            '• Điều kiện 1: O nằm GIỮA A và B (ba điểm A, O, B thẳng hàng).\n'
            '• Điều kiện 2: OA = OB = AB : 2 (O chia đoạn thẳng AB thành hai phần dài bằng nhau).',
            'Ví dụ: Vẽ đoạn thẳng AB dài 6 cm rồi xác định trung điểm O của AB.\n'
            'Bước 1: Dùng thước vẽ đoạn thẳng AB dài 6 cm.\n'
            'Bước 2: Tính 6 : 2 = 3 cm → đánh dấu điểm O trên đoạn AB tại vạch 3 cm.\n'
            'Kiểm tra: OA = OB = 3 cm và O nằm giữa A, B.',
            'Lỗi hay sai: Chọn điểm O cách đều A và B nhưng nằm lệch ra ngoài đoạn thẳng AB (tạo thành hình tam giác chứ không thẳng hàng!).'
        ),
        (
            'Hình tròn: Tâm, bán kính và đường kính',
            'Trong một hình tròn tâm O:\n'
            '• BÁN KÍNH (r): đoạn thẳng nối từ tâm O đến một điểm bất kỳ trên đường tròn. Mọi bán kính đều DÀI BẰNG NHAU.\n'
            '• ĐƯỜNG KÍNH (d): đoạn thẳng đi QUA TÂM O và nối hai điểm trên đường tròn.\n'
            '• Công thức: Đường kính gấp 2 lần bán kính (d = r × 2; r = d : 2).',
            'Ví dụ: Một hình tròn tâm O có bán kính OA = 4 cm. Tính độ dài đường kính AB.\n'
            'Bước 1: Đường kính gấp 2 lần bán kính.\n'
            'Bước 2: AB = 4 × 2 = 8 (cm). (Lưu ý O chính là trung điểm của đường kính AB).',
            'Lỗi hay sai: Gọi đoạn thẳng nối hai điểm trên đường tròn nhưng KHÔNG ĐI QUA TÂM O là đường kính.'
        ),
    ],
    'G03T14': [
        (
            'Thu thập, phân loại và đọc bảng số liệu thống kê',
            'Bảng số liệu giúp nhìn nhanh thông tin của nhiều nhóm:\n'
            '• Đọc kỹ tên hàng (dòng ngang) và tên cột (cột dọc) trước khi lấy con số.\n'
            '• Luôn kiểm tra tổng các thành phần bằng cách cộng lại tất cả các cột/hàng.',
            'Ví dụ: Bảng số sách quyên góp của 3 lớp: 3A (18 quyển), 3B (24 quyển), 3C (20 quyển). Cả ba lớp góp bao nhiêu quyển? Lớp góp nhiều nhất hơn lớp góp ít nhất mấy quyển?\n'
            'Bước 1: Tổng số sách cả 3 lớp: 18 + 24 + 20 = 62 (quyển).\n'
            'Bước 2: Lớp nhiều nhất là 3B (24 quyển), nhiều hơn lớp ít nhất 3A là: 24 − 18 = 6 (quyển).',
            'Lỗi hay sai: Dóng nhầm hàng trên sang cột dưới khi bảng có nhiều cột số liệu.'
        ),
        (
            'Ghi chép kết quả thử nghiệm ngẫu nhiên',
            'Khi lặp lại một trò chơi nhiều lượt (tung đồng xu, rút thẻ có trả lại):\n'
            '• Trước khi thử: liệt kê tất cả các kết quả CÓ THỂ xảy ra.\n'
            '• Trong khi thử: sau mỗi lượt, ghi ngay 1 vạch vào đúng ô của kết quả vừa xuất hiện.\n'
            '• Sau khi thử: cộng số lượt của tất cả các ô phải bằng ĐÚNG TỔNG SỐ LƯỢT đã thử.',
            'Ví dụ: Cho thẻ Đỏ và thẻ Xanh vào túi, rút rồi trả lại 8 lượt. Kết quả ghi được: 5 lượt Đỏ, 3 lượt Xanh. Có ghi đủ 8 lượt không? Màu nào xuất hiện nhiều hơn và hơn mấy lượt?\n'
            'Bước 1: Kiểm tra tổng: 5 + 3 = 8 lượt (khớp!).\n'
            'Bước 2: Nhận xét: Trong 8 lượt vừa rồi, thẻ Đỏ xuất hiện nhiều hơn thẻ Xanh 5 − 3 = 2 lượt.',
            'Lỗi hay sai: Quên đánh dấu một lượt nên tổng các hàng trong bảng không khớp với tổng số lượt chơi.'
        ),
        (
            'Mô tả khả năng xảy ra ở lượt tiếp theo',
            'Phân biệt kết quả ĐÃ QUAN SÁT với dự đoán LƯỢT TIẾP THEO:\n'
            '• Bảng số liệu chỉ cho biết chuyện ĐÃ XẢY RA trong các lượt trước.\n'
            '• Ở lượt tiếp theo (khi các thẻ vẫn còn đủ trong túi), MỌI kết quả có trong túi vẫn đều CÓ THỂ xảy ra — không chắc chắn sẽ giống lượt trước!',
            'Ví dụ: Trong hộp có 2 bóng vàng và 2 bóng xanh. Sau 4 lượt rút có hoàn lại đều ra bóng vàng. Hỏi lượt thứ 5 có thể ra màu gì?\n'
            'Bước 1: Trong hộp vẫn có cả bóng vàng và bóng xanh.\n'
            'Bước 2: Lượt thứ 5 CÓ THỂ ra bóng vàng và cũng CÓ THỂ ra bóng xanh (không thể khẳng định chắc chắn).',
            'Lỗi hay sai: Thấy 4 lượt đầu đều ra vàng nên kết luận "lượt thứ 5 chắc chắn ra vàng" hoặc "chắc chắn phải ra xanh".'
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
    """High-clarity, labeled geometry & concept SVGs for Grades 1, 2, and 3."""
    if uid == 'G01T05':
        body = (
            # Four 2D shapes on top row
            '<rect x="65" y="88" width="110" height="110" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<text x="72" y="226" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Hình vuông</text>'
            '<text x="68" y="248" font-family="Arial,sans-serif" font-size="15" fill="#466357">4 cạnh bằng nhau</text>'
            '<rect x="235" y="102" width="155" height="96" fill="#f7efdd" stroke="#c85a32" stroke-width="3"/>'
            '<text x="246" y="226" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Hình chữ nhật</text>'
            '<text x="246" y="248" font-family="Arial,sans-serif" font-size="15" fill="#466357">4 góc vuông</text>'
            '<polygon points="495,88 430,198 560,198" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<text x="438" y="226" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Hình tam giác</text>'
            '<text x="452" y="248" font-family="Arial,sans-serif" font-size="15" fill="#466357">3 cạnh, 3 góc</text>'
            '<circle cx="675" cy="143" r="55" fill="#f7efdd" stroke="#c85a32" stroke-width="3"/>'
            '<text x="633" y="226" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Hình tròn</text>'
            '<text x="625" y="248" font-family="Arial,sans-serif" font-size="15" fill="#466357">Đường bao cong</text>'
            # Bottom banner: 3D solids
            '<rect x="65" y="280" width="670" height="150" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<polygon points="105,342 165,342 190,320 130,320" fill="#f1e1bc" stroke="#2f664b" stroke-width="2"/>'
            '<polygon points="165,342 190,320 190,380 165,402" fill="#c4dbb0" stroke="#2f664b" stroke-width="2"/>'
            '<rect x="105" y="342" width="60" height="60" fill="#e2efd4" stroke="#2f664b" stroke-width="2"/>'
            '<text x="215" y="345" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Khối lập phương &amp; Khối hộp chữ nhật</text>'
            '<text x="215" y="376" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• Xếp chồng vững vì có các mặt phẳng.</text>'
            '<text x="215" y="405" font-family="Arial,sans-serif" font-size="17" fill="#c85a32">• Hình vuông xoay nghiêng vẫn là hình vuông!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G01T11':
        body = (
            # Pencil aligned at 0 cm to 7 cm
            '<polygon points="110,152 530,152 565,172 530,192 110,192" fill="#f7efdd" stroke="#c85a32" stroke-width="3"/>'
            '<polygon points="548,162 565,172 548,182" fill="#1d4436"/>'
            '<rect x="110" y="152" width="32" height="40" fill="#e2efd4" stroke="#2f664b" stroke-width="2"/>'
            '<text x="265" y="178" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Bút chì dài 7 cm</text>'
            # Dashed alignment guides
            '<line x1="110" y1="120" x2="110" y2="235" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="6 4"/>'
            '<line x1="565" y1="120" x2="565" y2="235" stroke="#2f664b" stroke-width="2.5" stroke-dasharray="6 4"/>'
            '<text x="72" y="112" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">Đặt đúng vạch 0</text>'
            '<text x="530" y="112" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">Đọc vạch 7 cm</text>'
            # Ruler
            '<rect x="70" y="235" width="660" height="72" rx="8" fill="#edf5e3" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="110" y1="235" x2="110" y2="270" stroke="#1d4436" stroke-width="3"/>'
            '<line x1="175" y1="235" x2="175" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="240" y1="235" x2="240" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="305" y1="235" x2="305" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="370" y1="235" x2="370" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="435" y1="235" x2="435" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="500" y1="235" x2="500" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="565" y1="235" x2="565" y2="270" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="630" y1="235" x2="630" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="695" y1="235" x2="695" y2="265" stroke="#1d4436" stroke-width="2.5"/>'
            '<text x="103" y="294" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">0</text>'
            '<text x="169" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">1</text>'
            '<text x="234" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">2</text>'
            '<text x="299" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">3</text>'
            '<text x="364" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">4</text>'
            '<text x="429" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">5</text>'
            '<text x="494" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">6</text>'
            '<text x="559" y="294" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">7</text>'
            '<text x="624" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">8</text>'
            '<text x="682" y="294" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">9 cm</text>'
            # Tip box
            '<rect x="70" y="342" width="660" height="86" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="95" y="378" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Quy tắc đo bằng thước xăng-ti-mét (cm):</text>'
            '<text x="95" y="408" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">Luôn đặt đầu vật ở VẠCH 0 (không đặt ở mép nhựa ngoài thước) rồi đọc số ở đầu kia.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G01T12':
        body = (
            # Clock showing 3:00
            '<circle cx="220" cy="235" r="122" fill="#ffffff" stroke="#2f664b" stroke-width="4"/>'
            '<text x="206" y="142" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">12</text>'
            '<text x="315" y="242" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#c85a32">3</text>'
            '<text x="213" y="344" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">6</text>'
            '<text x="114" y="242" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">9</text>'
            # Minute hand to 12, hour hand to 3
            '<line x1="220" y1="235" x2="220" y2="152" stroke="#2f664b" stroke-width="4.5" stroke-linecap="round"/>'
            '<line x1="220" y1="235" x2="292" y2="235" stroke="#c85a32" stroke-width="6" stroke-linecap="round"/>'
            '<circle cx="220" cy="235" r="7" fill="#1d4436"/>'
            '<text x="155" y="395" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">3 giờ đúng</text>'
            # Right explanation box
            '<rect x="390" y="105" width="360" height="295" rx="16" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="415" y="146" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Cách đọc giờ đúng</text>'
            '<text x="415" y="186" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">• Kim DÀI chỉ số 12 → giờ đúng</text>'
            '<text x="415" y="218" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">• Kim NGẮN chỉ số 3 → 3 giờ</text>'
            '<line x1="415" y1="248" x2="725" y2="248" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="415" y="286" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Một tuần có 7 ngày:</text>'
            '<text x="415" y="322" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">Thứ Hai → Thứ Ba → Thứ Tư → Thứ Năm</text>'
            '<text x="415" y="352" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">→ Thứ Sáu → Thứ Bảy → Chủ nhật</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G02T09':
        body = (
            # Polyline ABCD
            '<polyline points="90,260 250,130 460,245 680,125" fill="none" stroke="#2f664b" stroke-width="4.5"/>'
            '<circle cx="90" cy="260" r="8" fill="#c85a32"/>'
            '<circle cx="250" cy="130" r="8" fill="#c85a32"/>'
            '<circle cx="460" cy="245" r="8" fill="#c85a32"/>'
            '<circle cx="680" cy="125" r="8" fill="#c85a32"/>'
            '<text x="72" y="292" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">A</text>'
            '<text x="242" y="112" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">B</text>'
            '<text x="452" y="278" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">C</text>'
            '<text x="676" y="108" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">D</text>'
            '<text x="128" y="176" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">3 cm</text>'
            '<text x="348" y="172" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">4 cm</text>'
            '<text x="560" y="168" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">5 cm</text>'
            # Summary card
            '<rect x="70" y="315" width="660" height="120" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="95" y="352" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Độ dài đường gấp khúc ABCD = 3 + 4 + 5 = 12 (cm)</text>'
            '<text x="95" y="388" font-family="Arial,sans-serif" font-size="19" fill="#2f664b">Mốc đổi đơn vị độ dài:  1 dm = 10 cm  ·  1 m = 100 cm  ·  1 km = 1 000 m</text>'
            '<text x="95" y="418" font-family="Arial,sans-serif" font-size="17" fill="#c85a32">Luôn đổi về CÙNG ĐƠN VỊ trước khi cộng các đoạn thẳng!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G02T12':
        body = (
            # Segment AB
            '<line x1="75" y1="150" x2="255" y2="150" stroke="#2f664b" stroke-width="4"/>'
            '<circle cx="75" cy="150" r="7" fill="#c85a32"/><circle cx="255" cy="150" r="7" fill="#c85a32"/>'
            '<text x="68" y="130" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">A</text>'
            '<text x="248" y="130" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">B</text>'
            '<text x="82" y="192" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Đoạn thẳng AB</text>'
            '<text x="82" y="216" font-family="Arial,sans-serif" font-size="16" fill="#466357">Có 2 đầu mút, đo được</text>'
            # Triangle
            '<polygon points="395,95 315,215 475,215" fill="#e2efd4" stroke="#2f664b" stroke-width="3"/>'
            '<text x="335" y="248" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Tam giác (3 cạnh)</text>'
            # Quadrilateral
            '<polygon points="565,100 715,120 735,215 535,215" fill="#f7efdd" stroke="#c85a32" stroke-width="3"/>'
            '<text x="562" y="248" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Tứ giác (4 cạnh)</text>'
            # Bottom note on 3 collinear points & cylinder/sphere
            '<rect x="75" y="290" width="660" height="135" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<line x1="115" y1="335" x2="365" y2="335" stroke="#2f664b" stroke-width="3"/>'
            '<circle cx="145" cy="335" r="6" fill="#c85a32"/><circle cx="240" cy="335" r="6" fill="#c85a32"/><circle cx="335" cy="335" r="6" fill="#c85a32"/>'
            '<text x="138" y="320" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">M</text>'
            '<text x="234" y="320" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">N</text>'
            '<text x="328" y="320" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">P</text>'
            '<text x="115" y="372" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">M, N, P thẳng hàng</text>'
            '<text x="115" y="400" font-family="Arial,sans-serif" font-size="16" fill="#466357">(cùng nằm trên 1 đường thẳng)</text>'
            '<text x="415" y="340" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Lưu ý đếm cạnh:</text>'
            '<text x="415" y="372" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• Chỉ đếm các cạnh ở ĐƯỜNG BAO.</text>'
            '<text x="415" y="400" font-family="Arial,sans-serif" font-size="17" fill="#c85a32">• Không đếm đường chéo bên trong!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G03T08':
        body = (
            # Rectangle
            '<rect x="70" y="105" width="210" height="125" fill="#e2efd4" stroke="#2f664b" stroke-width="3.5"/>'
            '<text x="138" y="94" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">dài a</text>'
            '<text x="288" y="175" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">rộng b</text>'
            '<text x="88" y="268" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Hình chữ nhật</text>'
            '<text x="72" y="298" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">P = (a + b) × 2</text>'
            # Square
            '<rect x="400" y="105" width="125" height="125" fill="#f7efdd" stroke="#c85a32" stroke-width="3.5"/>'
            '<text x="432" y="94" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">cạnh a</text>'
            '<text x="405" y="268" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Hình vuông</text>'
            '<text x="405" y="298" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">P = a × 4</text>'
            # Triangle
            '<polygon points="650,105 575,230 730,230" fill="#e2efd4" stroke="#2f664b" stroke-width="3.5"/>'
            '<text x="598" y="268" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Tam giác</text>'
            '<text x="582" y="298" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">P = a + b + c</text>'
            # Footer banner
            '<rect x="70" y="340" width="660" height="92" rx="14" fill="#244d3e"/>'
            '<text x="100" y="378" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#ffffff">Chu vi = Tổng độ dài đường bao khép kín (cùng đơn vị đo)</text>'
            '<text x="100" y="410" font-family="Arial,sans-serif" font-size="18" fill="#e2efd4">Ví dụ: Hình chữ nhật 6 cm × 4 cm có chu vi P = (6 + 4) × 2 = 20 cm</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G03T09':
        # 5x3 grid of 1 cm² squares + 3x3 square grid
        cells = []
        for r in range(3):
            for c in range(5):
                x = 80 + c * 52
                y = 110 + r * 52
                cells.append(f'<rect x="{x}" y="{y}" width="52" height="52" fill="#e2efd4" stroke="#2f664b" stroke-width="2"/>')
        for r in range(3):
            for c in range(3):
                x = 480 + c * 52
                y = 110 + r * 52
                cells.append(f'<rect x="{x}" y="{y}" width="52" height="52" fill="#f7efdd" stroke="#c85a32" stroke-width="2"/>')
        body = (
            ''.join(cells)
            + '<text x="165" y="96" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">dài 5 cm</text>'
            + '<text x="352" y="195" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">rộng 3 cm</text>'
            + '<text x="515" y="96" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">cạnh 3 cm</text>'
            + '<text x="80" y="305" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Hình chữ nhật: S = a × b</text>'
            + '<text x="80" y="335" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">5 × 3 = 15 ô vuông → 15 cm²</text>'
            + '<text x="480" y="305" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Hình vuông: S = a × a</text>'
            + '<text x="480" y="335" font-family="Arial,sans-serif" font-size="18" fill="#c85a32">3 × 3 = 9 ô vuông → 9 cm²</text>'
            + '<rect x="80" y="368" width="640" height="66" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            + '<text x="108" y="408" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Mỗi ô vuông cạnh 1 cm có diện tích 1 cm² · Chú ý đơn vị cm² khác cm!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G03T11':
        import math
        ticks = ''.join(f'<circle cx="{220+118*math.sin(i*math.pi/30):.2f}" cy="{240-118*math.cos(i*math.pi/30):.2f}" r="{3 if i%5==0 else 1.3}" fill="#477659"/>' for i in range(60))
        body = (
            # Clock with Roman numerals showing 6:42
            '<circle cx="220" cy="240" r="128" fill="#ffffff" stroke="#2f664b" stroke-width="4"/>'
            '<text x="206" y="142" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">XII</text>'
            '<text x="316" y="247" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">III</text>'
            '<text x="210" y="352" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">VI</text>'
            '<text x="106" y="247" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">IX</text>'
            '<text x="118" y="300" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">VIII</text>'
            '<text x="158" y="338" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">VII</text>'
            + ticks +
            # Hour hand between 6 and 7, minute hand at 42 min (past VIII)
            '<line x1="220" y1="240" x2="194" y2="307" stroke="#c85a32" stroke-width="6" stroke-linecap="round"/>'
            '<line x1="220" y1="240" x2="127" y2="270" stroke="#2f664b" stroke-width="4" stroke-linecap="round"/>'
            '<circle cx="220" cy="240" r="7" fill="#1d4436"/>'
            '<text x="128" y="405" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">6 giờ 42 phút</text>'
            # Roman numeral rules card
            '<rect x="395" y="100" width="355" height="315" rx="16" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="420" y="140" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Quy tắc số La Mã (1 – 20)</text>'
            '<text x="420" y="182" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">I = 1   ·   V = 5   ·   X = 10</text>'
            '<text x="415" y="222" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• Ghép phải (cộng): VI=6, VII=7, XV=15</text>'
            '<text x="415" y="256" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">• Ghép trái (trừ): IV=4, IX=9, XIV=14, XIX=19</text>'
            '<line x1="415" y1="286" x2="725" y2="286" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="415" y="324" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">Mẹo đọc đồng hồ:</text>'
            '<text x="415" y="356" font-family="Arial,sans-serif" font-size="15" fill="#2f664b">Mỗi số lớn = 5 phút; mỗi vạch nhỏ = 1 phút.</text>'
            '<text x="415" y="384" font-family="Arial,sans-serif" font-size="15" fill="#2f664b">Số VIII (40 phút) + 2 vạch = 42 phút.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G03T13':
        body = (
            # Left: Right angle checked with set square
            '<line x1="95" y1="295" x2="310" y2="295" stroke="#2f664b" stroke-width="4"/>'
            '<line x1="95" y1="295" x2="95" y2="115" stroke="#2f664b" stroke-width="4"/>'
            '<polyline points="95,260 130,260 130,295" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            '<polygon points="95,295 235,295 95,155" fill="#f7efdd" fill-opacity="0.65" stroke="#c85a32" stroke-width="2" stroke-dasharray="6 4"/>'
            '<text x="72" y="315" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">A</text>'
            '<text x="140" y="255" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">Góc vuông (90°)</text>'
            '<text x="80" y="355" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Kiểm bằng êke:</text>'
            '<text x="80" y="385" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">2 cạnh khớp đúng 2 cạnh</text>'
            '<text x="80" y="410" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">góc vuông của thước êke.</text>'
            # Right: Circle with center O, radius r, diameter d
            '<circle cx="560" cy="215" r="115" fill="#e2efd4" stroke="#2f664b" stroke-width="4"/>'
            '<line x1="445" y1="215" x2="675" y2="215" stroke="#2f664b" stroke-width="3" stroke-dasharray="7 5"/>'
            '<line x1="560" y1="215" x2="642" y2="134" stroke="#c85a32" stroke-width="4"/>'
            '<circle cx="560" cy="215" r="7" fill="#1d4436"/>'
            '<text x="550" y="246" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">O</text>'
            '<text x="424" y="222" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">A</text>'
            '<text x="683" y="222" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">B</text>'
            '<text x="608" y="168" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">bán kính r</text>'
            '<text x="478" y="202" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">đường kính d</text>'
            '<rect x="415" y="352" width="315" height="72" rx="12" fill="#244d3e"/>'
            '<text x="438" y="384" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">Đường kính = Bán kính × 2</text>'
            '<text x="438" y="410" font-family="Arial,sans-serif" font-size="17" fill="#e2efd4">Tâm O là trung điểm đường kính AB</text>'
        )
        return _svg_wrap(title, body)

    return None


def apply_deep_grade123(units, assets_dir, titles=None):
    """Apply deep lessons and custom geometry SVGs for Grade 1, 2 & 3 units."""
    titles = titles or {}
    all_deep = {}
    all_deep.update(GRADE1_LESSONS)
    all_deep.update(GRADE2_LESSONS)
    all_deep.update(GRADE3_LESSONS)
    for uid, lesson_tuples in all_deep.items():
        if uid not in units:
            continue
        units[uid]['lessons'] = [
            dict(title=t, body=b, example=e, trap=tr)
            for (t, b, e, tr) in lesson_tuples
        ]
        svg_text = custom_math_svg(uid, titles.get(uid, uid))
        if svg_text:
            (assets_dir / f'{uid}.svg').write_text(svg_text, encoding='utf-8')
