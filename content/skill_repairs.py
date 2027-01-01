"""Original replacements for questions previously shared by multiple difficulty tiers."""
def alternatives(n):
    return {
        ('G01T01', 'T'): (f"Chia 8 chấm vào hai ô, mỗi ô có ít nhất một chấm. Ô trái có ít hơn ô phải. Có mấy cách chia?", f"3", "Đặt 1 chấm bên trái thì bên phải còn 7. Đặt 2 thì còn 6. Đặt 3 thì còn 5. Đến 4 chấm mỗi bên thì hai ô bằng nhau, nên chỉ có 3 cách."),
        ('G01T02', 'T'): (f"Xếp ba thẻ 2, 5, 8 thành một hàng. Thẻ giữa lớn hơn cả hai thẻ bên. Có mấy cách xếp?", f"2", "Thẻ 8 lớn nhất nên phải ở giữa. Em xếp được 2, 8, 5. Đổi chỗ hai thẻ bên ngoài được 5, 8, 2. Vậy có 2 cách."),
        ('G02T08', 'V'): (f"Có {n+12} nhãn dán. Tặng bạn một ít rồi nhận thêm 4 nhãn, cuối cùng còn {n+9} nhãn. Đã tặng bao nhiêu nhãn?", f"7", "Đi ngược từ số cuối: bớt 4 để tìm số còn sau khi tặng, rồi so với lúc đầu."),
        ('G02T08', 'T'): (f"An điền hai số khác nhau từ 1 đến 9 vào hai ô để tổng bằng 10. Ô bên trái lớn hơn ô bên phải. Có mấy cách?", f"4", "Viết số lớn trước để ô trái lớn hơn ô phải. Các cặp có tổng 10 là 9 và 1, 8 và 2, 7 và 3, 6 và 4. Không lấy 5 và 5 vì hai số phải khác nhau. Vậy có 4 cách."),
        ('G03T05', 'V'): (f"Bốn hộp có {n+4} bút mỗi hộp. Chuyển 3 bút sang bàn giáo viên. Còn bao nhiêu bút trong bốn hộp?", f"{4*(n+4)-3}", f"Lúc đầu có 4 × {n+4} = {4*(n+4)} chiếc bút. Chuyển đi 3 chiếc thì bốn hộp còn {4*(n+4)} − 3 = {4*(n+4)-3} chiếc."),
        ('G03T06', 'V'): (f"Ba quyển vở cùng giá hết {3*(n+2)} nghìn đồng. Có {5*(n+2)+1} nghìn, mua 5 quyển thì còn bao nhiêu nghìn đồng?", f"1", "Chia giá ba quyển cho 3 rồi nhân với 5. Lấy tiền mang theo trừ tiền mua."),
        ('G03T06', 'T'): (f"Sáu hộp có tất cả 42 chiếc bút. An lấy ra 1 chiếc từ mỗi hộp rồi xếp số bút còn trong các hộp vào túi. Mỗi túi đựng nhiều nhất 5 chiếc. An cần ít nhất bao nhiêu túi?", f"8", "An lấy ra 6 chiếc nên còn 42 − 6 = 36 chiếc bút. Xếp đầy 7 túi được 7 × 5 = 35 chiếc. Còn 1 chiếc cần thêm 1 túi nữa, nên An cần 8 túi."),
        ('G03T12', 'T'): (f"Mua đúng 11 bút. Gói 4 bút giá 10 nghìn, gói 3 bút giá 8 nghìn, bút lẻ 3 nghìn. Ít nhất cần bao nhiêu nghìn đồng?", f"28", "Nếu mua hai gói 4 thì 3 bút còn lại mua theo gói, hết 28 nghìn. Với một gói 4, phần rẻ nhất cho 7 bút là 19 nghìn. Nếu chỉ mua gói 3 và bút lẻ, rẻ nhất là 30 nghìn."),
        ('G03T07', 'V'): (f"Có {4*n} quả cam. Dùng một phần tư số cam để ép. Còn bao nhiêu quả?", f"{3*n}", f"Chia {4*n} quả thành 4 phần bằng nhau. Một phần dùng để ép có {4*n} : 4 = {n} quả. Vậy còn {4*n} − {n} = {3*n} quả cam."),
        ('G03T07', 'T'): (f"Một phần ba số thẻ của An bằng một nửa số thẻ của Bình. Bình có 8 thẻ. Cả hai có mấy thẻ?", f"20", "Một phần bằng 4 thẻ. An có ba phần tức 12 thẻ. Cộng thêm 8 thẻ của Bình."),
        ('G05T07', 'V'): (f"Nước và siro ban đầu có tỉ số 4 : 1 theo thể tích, tổng cộng {5*n} lít. Thêm {n} lít nước. Có bao nhiêu lít nước trong hỗn hợp mới?", f"{5*n}", f"Bước 1: Tổng số phần bằng nhau lúc đầu: 4 + 1 = 5 (phần).\nBước 2: Giá trị 1 phần: {5*n} : 5 = {n} (lít).\nBước 3: Lượng nước lúc đầu chiếm 4 phần: 4 × {n} = {4*n} (lít).\nBước 4: Sau khi thêm {n} lít nước, lượng nước mới là: {4*n} + {n} = {5*n} (lít).\nĐáp số: {5*n} lít."),
        ('G05T10', 'T'): (f"Giữ nguyên chiều cao một hình thang. Nếu tăng đáy bé 4 cm và giảm đáy lớn 1 cm, diện tích tăng {3*n} cm². Chiều cao bao nhiêu cm?", f"{2*n}", f"Bước 1: Tổng hai đáy thay đổi: +4 − 1 = +3 (cm).\nBước 2: Vì chiều cao h giữ nguyên, phần diện tích tăng thêm bằng (độ tăng tổng hai đáy × h) : 2 = (3 × h) : 2.\nBước 3: Theo đề (3 × h) : 2 = {3*n} ⇒ 3 × h = {6*n} ⇒ h = {6*n} : 3 = {2*n} (cm).\nĐáp số: {2*n} cm."),
        ('G06T05', 'T'): (f"Trên trục số, A ở −3 và B ở 5. Có mấy điểm tọa độ nguyên có khoảng cách đến A lớn hơn đến B và đồng thời nằm giữa A và B?", f"3", "Bước 1: Tìm trung điểm M của AB: M = (−3 + 5) : 2 = 1. M cách đều A và B.\nBước 2: Để điểm đó gần B hơn A (khoảng cách đến A lớn hơn đến B), điểm phải nằm bên PHẢI trung điểm 1.\nBước 3: Vì điểm còn phải nằm hẳn giữa A (−3) và B (5), các tọa độ nguyên thỏa mãn là: 2, 3, 4.\nBước 4: Đếm được 3 điểm.\nĐáp số: 3 điểm."),
        ('G06T11', 'V'): (f"Trên trục số, M là trung điểm AB và có tọa độ {n}. A có tọa độ −2. B có tọa độ bao nhiêu?", f"{2*n+2}", f"Bước 1: Khoảng cách từ A (−2) tới trung điểm M ({n}) là: {n} − (−2) = {n+2} (đơn vị).\nBước 2: Vì M là trung điểm nên từ M đi tiếp sang phải đúng {n+2} đơn vị tới B: {n} + {n+2} = {2*n+2}.\n(Hoặc dùng công thức B = 2 × M − A = 2 × {n} − (−2) = {2*n+2}.)\nKiểm tra: (−2 + {2*n+2}) : 2 = {n} (đúng).\nĐáp số: {2*n+2}."),
        ('G06T14', 'V'): (f"Nhóm 1 tung đồng xu 10 lần thấy 3 mặt ngửa. Nhóm 2 tung 20 lần thấy 9 mặt ngửa. Tần số tương đối mặt ngửa sau khi gộp hai nhóm là bao nhiêu?", f"2/5", "Bước 1: Tính tổng số lần ra mặt ngửa của cả hai nhóm: 3 + 9 = 12 (lần).\nBước 2: Tính tổng số lần tung của cả hai nhóm: 10 + 20 = 30 (lần).\nBước 3: Tần số tương đối sau khi gộp: 12/30 = 2/5.\nLưu ý: KHÔNG lấy trung bình cộng của 3/10 và 9/20 vì hai nhóm có số lần thử khác nhau.\nĐáp số: 2/5."),
        ('G06T14', 'T'): (f"Đã quay vòng quay 20 lần và có 6 lần vào ô đỏ. Nếu mọi lần tiếp theo đều vào ô đỏ, cần ít nhất mấy lượt nữa để tỉ lệ đỏ đạt một nửa?", f"8", "Bước 1: Số lần KHÔNG vào ô đỏ hiện tại là: 20 − 6 = 14 (lần).\nBước 2: Nếu các lượt sau đều vào ô đỏ thì số lần không đỏ vẫn giữ nguyên là 14.\nBước 3: Để tỉ lệ ô đỏ đạt một nửa (50%), số lần ô đỏ phải bằng đúng số lần không đỏ, tức là 14 lần.\nBước 4: Số lượt đỏ cần thêm: 14 − 6 = 8 (lượt).\nKiểm tra: (6 + 8) / (20 + 8) = 14/28 = 1/2 (đúng).\nĐáp số: 8 lượt."),
        ('G07T03', 'T'): ("Có bao nhiêu số nguyên x vừa thỏa mãn |x − 2| ≤ 3, vừa thỏa mãn |x| < 4?", "5", "Điều kiện đầu cho biết x cách 2 không quá 3 đơn vị, nên −1 ≤ x ≤ 5. Điều kiện sau cho −4 < x < 4. Giữ những số nguyên thuộc cả hai khoảng, ta có −1, 0, 1, 2, 3. Vậy có 5 số."),
        ('G07T04', 'V'): (f"Hai lớp trồng cây theo tỉ lệ 3 : 5. Lớp trồng nhiều hơn trồng thêm {2*n} cây so với lớp kia. Tổng số cây hai lớp trồng là bao nhiêu?", f"{8*n}", "Hiệu hai phần tỉ lệ bằng 2. Chia hiệu cho 2 để tìm một phần, nhân 8 để tìm tổng."),
        ('G07T05', 'V'): (f"Hai bánh răng ăn khớp có 12 và 18 răng. Bánh nhỏ quay {3*n} vòng. Bánh lớn quay mấy vòng?", f"{2*n}", "Số răng đi qua điểm tiếp xúc bằng nhau. Nhân số vòng bánh nhỏ với 12 rồi chia 18."),
        ('G07T08', 'T'): (f"Tam giác ABC cân tại A, có góc A bằng 40°. Trên tia đối của BC lấy D sao cho BD=BA. Góc ADB bằng bao nhiêu độ?", f"35", "Hai góc ở đáy ABC bằng 70°. Góc ABD bù với ABC nên bằng 110°. Tam giác ABD cân tại B nên góc đáy bằng 35°."),
        ('G07T09', 'V'): (f"Tam giác cân tại A có góc A bằng {2*n}°. Trung tuyến AM tới đáy cũng là phân giác. Góc BAM bằng bao nhiêu độ?", f"{n}", f"Góc BAM là một trong hai góc bằng nhau do tia phân giác AM tạo ra. Vậy góc BAM bằng {2*n}° : 2 = {n}°."),
        ('G07T09', 'N'): (f"Tam giác ABC cân tại A có hai góc đáy bằng 38°. Phân giác góc A tạo với cạnh AB góc bao nhiêu độ?", f"52", "Góc A bằng 180° − 38° − 38° = 104°. Tia phân giác chia góc A thành hai góc bằng nhau nên góc cần tìm là 104° : 2 = 52°."),
        ('G07T09', 'T'): (f"Tam giác cân có một góc bằng 40°. Tổng các giá trị có thể có của góc đỉnh là bao nhiêu độ?", f"140", "Nếu 40° ở đỉnh thì giữ 40°. Nếu ở đáy thì đỉnh bằng 100°. Cả hai trường hợp đều tạo được tam giác."),
        ('G07T10', 'V'): (f"Hai cạnh tam giác dài 4 và 7 cm. Cạnh thứ ba dài nguyên cm và lớn hơn 7 cm. Có bao nhiêu độ dài phù hợp?", f"3", "Theo bất đẳng thức tam giác, cạnh thứ ba ngắn hơn tổng hai cạnh kia là 4 + 7 = 11 cm. Số nguyên lớn hơn 7 và nhỏ hơn 11 chỉ có 8, 9 và 10. Vậy có 3 độ dài."),
        ('G07T10', 'N'): (f"Tam giác cân có hai cạnh dài 3 và 7 cm. Chu vi bằng bao nhiêu cm?", f"17", "Nếu hai cạnh bằng 3 thì tổng 6 chưa bằng 7. Vì vậy cạnh lặp lại phải là 7."),
        ('G07T10', 'T'): (f"Tam giác có các cạnh nguyên dương, chu vi 12 cm. Có bao nhiêu bộ độ dài nếu đổi thứ tự các cạnh vẫn tính là một bộ?", f"3", "Xếp a≤b≤c. Phải có 4≤c<6. Với c=4 được (4,4,4). Với c=5 được (2,5,5) và (3,4,5)."),
        ('G07T11', 'V'): (f"Lăng trụ đứng có đáy tam giác vuông hai cạnh góc vuông 3 và 4 cm. Nếu thể tích bằng {6*n} cm³ thì chiều cao bằng bao nhiêu cm?", f"{n}", f"Đáy là tam giác vuông nên diện tích bằng 3 × 4 : 2 = 6 cm². Thể tích lăng trụ bằng diện tích đáy nhân chiều cao. Chia ngược lại, chiều cao bằng {6*n} : 6 = {n} cm."),
        ('G07T11', 'N'): (f"Một lăng trụ đứng có đáy là tam giác cạnh 3, 4, 5 cm. Diện tích xung quanh là 72 cm². Thể tích bằng bao nhiêu cm³?", f"36", "Chu vi đáy là 12 nên cao 6. Đáy là tam giác vuông có diện tích 6. Nhân với chiều cao."),
        ('G07T11', 'T'): (f"Lăng trụ đứng đáy tam giác vuông cạnh 6, 8, 10 cm. Sơn toàn bộ các mặt hết 240 cm². Chiều cao bằng bao nhiêu cm?", f"8", "Hai đáy chiếm 48 cm². Phần còn lại 192 bằng chu vi đáy 24 nhân chiều cao."),
        ('G08T09', 'V'): (f"Một hình thoi có cạnh 5 cm, đường chéo thứ nhất dài 6 cm. Đường chéo kia dài bao nhiêu cm?", f"8", "Hai nửa đường chéo vuông góc. Với cạnh huyền 5 và cạnh góc vuông 3, cạnh góc vuông kia bằng 4. Nhân đôi."),
        ('G08T09', 'N'): (f"Hình thoi có hai đường chéo dài 10 và 24 cm. Chu vi bằng bao nhiêu cm?", f"52", "Mỗi cạnh là cạnh huyền của tam giác vuông hai cạnh 5 và 12 nên dài 13."),
        ('G08T09', 'T'): (f"Hình thoi có cạnh 5 cm và diện tích 24 cm². Tổng hai đường chéo bằng bao nhiêu cm?", f"14", "Gọi hai nửa đường chéo là u,v. Có u²+v²=25 và 2uv=24. Do đó (u+v)²=49. Hai đường chéo có tổng 14."),
        ('G08T13', 'V'): (f"Chóp tứ giác đều có đáy cạnh {n} cm và cao 6 cm. Một khối hộp có cùng đáy và cùng thể tích với chóp. Khối hộp cao bao nhiêu cm?", f"2", "Thể tích chóp bằng một phần ba tích đáy và chiều cao. Giữ nguyên đáy thì chiều cao hộp bằng một phần ba chiều cao chóp."),
        ('G08T13', 'T'): (f"Chóp tứ giác đều có đáy cạnh 6 cm, trung đoạn của mặt bên dài 5 cm. Thể tích chóp bằng bao nhiêu cm³?", f"48", "Từ tâm đáy đến trung điểm cạnh dài 3 cm. Chiều cao là cạnh còn lại của tam giác vuông 3–4–5. Thể tích bằng 36×4/3."),
        ('G08T14', 'V'): (f"Kiểm tra 30 sản phẩm thấy 2 lỗi. Đợt sau kiểm tra 70 sản phẩm thấy 3 lỗi. Tỉ lệ lỗi chung bằng bao nhiêu phần trăm?", f"5", "Hai đợt kiểm tra tổng cộng 30 + 70 = 100 sản phẩm. Có 2 + 3 = 5 sản phẩm lỗi nên tỉ lệ lỗi là 5/100 = 5%."),
        ('G08T14', 'T'): (f"Một nhóm ghi 8 lần thành công trong 20 lần thử. Một nhóm khác có tỉ lệ thành công đúng 60%. Gộp lại tỉ lệ là 55%. Nhóm thứ hai đã thử bao nhiêu lần?", f"60", "So với mốc 55%, nhóm đầu thiếu 3 lần thành công. Nhóm sau bù 0,05 lần trên mỗi lượt. Cần 3/0,05=60 lượt."),
        ('G09T09', 'V'): (f"Dây AB dài 24 cm trong đường tròn bán kính 13 cm. Từ tâm O hạ OH vuông góc AB. Diện tích tam giác OAB bằng bao nhiêu cm²?", f"60", "Đường vuông góc từ tâm đến dây chia đôi dây nên AH = 24 : 2 = 12 cm. Trong tam giác vuông OHA, OH² = OA² − AH² = 13² − 12² = 25, suy ra OH = 5 cm. Lấy AB làm đáy, diện tích tam giác OAB bằng 24 × 5 : 2 = 60 cm²."),
        ('G09T09', 'T'): (f"Hai dây song song ở cùng phía của tâm, dài 12 cm và 16 cm trong đường tròn bán kính 10 cm. Khoảng cách giữa hai dây bằng bao nhiêu cm?", f"2", "Hai khoảng cách đến tâm lần lượt là 8 và 6. Vì ở cùng phía nên lấy hiệu."),
        ('G09T10', 'V'): (f"Tứ giác ABCD nội tiếp có góc A là 75°. Tia phân giác góc C chia góc C thành hai góc bằng nhau. Mỗi góc bao nhiêu độ?", f"52.5", "Trong tứ giác nội tiếp, hai góc đối A và C có tổng 180°. Vì thế góc C bằng 180° − 75° = 105°. Tia phân giác chia đôi góc C nên mỗi góc bằng 105° : 2 = 52,5°."),
        ('G10T02', 'V'): (f"Một bàn chứa được tối đa 20 kg. Đã đặt {n} hộp nặng 2 kg mỗi hộp. Có thể thêm tối đa bao nhiêu hộp 1 kg?", f"{20-2*n}", "Khối lượng đã dùng bằng số hộp ban đầu nhân 2. Mỗi kg còn lại cho phép thêm một hộp."),
        ('G11T02', 'V'): (f"Bánh xe quay một vòng trong 8 giây. Độ cao điểm đánh dấu là 5+3sin(πt/4) mét sau t giây. Trong khoảng 0<t<8, điểm ở độ cao 5 m lúc giây thứ mấy?", f"4", "Để độ cao bằng 5 m, cần 3 sin(πt/4) = 0. Vì 0 < t < 8 nên góc πt/4 nằm giữa 0 và 2π, không kể hai đầu. Trong khoảng này sin chỉ bằng 0 tại π. Giải πt/4 = π được t = 4 giây."),
        ('G11T05', 'V'): (f"Một bể có nồng độ muối sau n lần khuấy bằng 2+6/(n+1) g/l. Nồng độ tiến tới bao nhiêu g/l khi tiếp tục khuấy theo mô hình?", f"2", "Khuấy 5 lần thì phần cộng thêm là 6/(5 + 1) = 1 g/l. Sau 59 lần, phần này chỉ còn 6/60 = 0,1 g/l. Khi n tăng mãi, 6/(n + 1) tiến về 0 nên nồng độ tiến về 2 g/l."),
        ('G11T10', 'V'): (f"Quãng đường tính từ lúc khởi hành là s(t)=t²+2t mét với t≥0 tính bằng giây. Khi vận tốc bằng {2*n+2} m/s, xe đã đi bao nhiêu mét?", f"{n*n+2*n}", "Đạo hàm được v(t)=2t+2. Tìm thời điểm từ vận tốc rồi thế thời điểm vào s."),
        ('G11T13', 'V'): (f"Hai máy hoạt động độc lập, xác suất hỏng lần lượt là 0,1 và 0,2. Xác suất có đúng một máy hỏng bằng bao nhiêu?", f"0.26", "Cộng hai trường hợp rời nhau: máy đầu hỏng còn máy sau tốt, hoặc ngược lại. Kết quả 0,1×0,8+0,9×0,2."),
        ('G11T14', 'V'): (f"Bảng có ba khoảng [0,10), [10,20), [20,30) với tần số 3, 4, 5. Ước lượng trung bình bằng trung điểm lớp. Kết quả bằng bao nhiêu?", f"50/3", "Trung điểm ba khoảng lần lượt là 5, 15, 25. Dùng mỗi trung điểm thay cho các giá trị trong nhóm, ta ước lượng tổng là 3 × 5 + 4 × 15 + 5 × 25 = 200. Có 3 + 4 + 5 = 12 giá trị nên trung bình ước lượng bằng 200/12 = 50/3."),
        ('G12T01', 'V'): (f"Biết f′(x)=(x−1)(x−4). Trong ba khoảng (−∞,1), (1,4), (4,+∞), có mấy khoảng mà f tăng?", f"2", "Khi x < 1, cả hai thừa số đều âm. Khi x > 4, cả hai đều dương. Vì vậy f′ dương trên hai khoảng này và âm trên (1, 4). Có 2 khoảng hàm tăng."),
        ('G12T02', 'V'): (f"Hàm f(x)=(x−5)²+2 trên đoạn [1,3] có giá trị nhỏ nhất bằng bao nhiêu?", f"6", "Muốn (x − 5)² nhỏ nhất, chọn x gần 5 nhất trong đoạn [1,3]. Điểm đó là x = 3. Thay vào hàm, ta được giá trị nhỏ nhất f(3) = (3 − 5)² + 2 = 6."),
        ('G12T04', 'V'): (f"Xưởng bán x món, lãi P(x)=−x²+18x−20 triệu đồng. Công suất chỉ cho phép 0≤x≤7. Lãi tối đa bao nhiêu triệu đồng?", f"57", "Viết lại P(x) = 61 − (x − 9)². Lợi nhuận tăng khi x tiến gần 9. Do x không vượt quá 7, giá trị gần 9 nhất là 7. Lãi tối đa là P(7) = 61 − (7 − 9)² = 57 triệu đồng."),
        ('G12T05', 'V'): (f"Một vật đi từ A(1,2,3) đến B(3,4,4), rồi dịch chuyển thêm đúng vectơ AB. Tọa độ z cuối cùng bằng bao nhiêu?", f"5", "Mỗi bước tăng z thêm 4−3=1. Bước sau bắt đầu ở B."),
        ('G12T06', 'V'): (f"Điểm A(1,2,3) cách mặt phẳng x+2y+2z=2 bao nhiêu đơn vị?", f"3", "Viết mặt phẳng dưới dạng x + 2y + 2z − 2 = 0. Thay tọa độ A vào vế trái rồi lấy giá trị tuyệt đối được |1 + 2 × 2 + 2 × 3 − 2| = 9. Vectơ pháp tuyến (1,2,2) dài √(1² + 2² + 2²) = 3. Khoảng cách bằng 9 : 3 = 3."),
        ('G12T08', 'V'): (f"Tốc độ tăng của lượng nước là 3t² lít/phút. Ban đầu có 7 lít. Sau 2 phút bể có bao nhiêu lít?", f"15", "Gọi V(t) là lượng nước trong bể sau t phút. Vì V′(t) = 3t² nên V(t) = t³ + C. Ban đầu V(0) = 7, do đó C = 7. Sau 2 phút, bể có V(2) = 2³ + 7 = 15 lít."),
        ('G12T09', 'V'): (f"Lưu lượng vào bể là 4−t lít/phút trên khoảng từ phút 0 đến phút 3. Có bao nhiêu lít nước chảy thêm?", f"7.5", "Lưu lượng thay đổi từng phút nên ta lấy tích phân từ 0 đến 3. Một nguyên hàm của 4 − t là 4t − t²/2. Thay cận trên rồi trừ giá trị ở cận dưới, ta được (4 × 3 − 9/2) − 0 = 7,5 lít."),
        ('G12T10', 'V'): (f"Hai đường y=x và y=x² giới hạn một miền kín. Diện tích miền bằng bao nhiêu?", f"1/6", "Hai giao điểm có hoành độ 0 và 1. Trên khoảng này x≥x² nên lấy tích phân x−x²."),
        ('G12T11', 'V'): (f"Hai nhóm số liệu có phương sai lần lượt là 4 và 9. Độ lệch chuẩn nhóm sau lớn hơn nhóm trước bao nhiêu đơn vị?", f"1", "Độ lệch chuẩn bằng căn bậc hai của phương sai. Nhóm đầu có √4 = 2, nhóm sau có √9 = 3. Độ chênh lệch là 3 − 2 = 1 đơn vị."),
        ('G12T12', 'V'): (f"Cửa hàng nhập 75% hàng từ A và 25% từ B. Tỉ lệ lỗi của A là 2%, của B là 6%. Nếu một món được chọn ngẫu nhiên bị lỗi, xác suất nó đến từ B là bao nhiêu?", f"1/2", "Hai nguồn đóng góp bằng nhau: 0,75×0,02 và 0,25×0,06 cùng bằng 0,015."),
    }

def repair_tiers(bank):
    """Keep a single level for each task and replace conflicting uses in-place."""
    from collections import defaultdict
    from unicodedata import normalize
    import re
    groups = defaultdict(list)
    for q in bank.values():
        signature = ''.join(normalize('NFC', q['prompt']).casefold().split())
        signature = re.sub(r'\d+(?:[.,]\d+)?', '#', signature)
        groups[q['grade'],signature].append(q)
    for questions in groups.values():
        tiers = {q['tier'] for q in questions}
        if len(tiers) < 2:
            continue
        retained = min(tiers, key='CVNT'.index)
        for i,q in enumerate(questions):
            if q['tier'] == retained:
                continue
            replacement = alternatives(2+i%8)[q['unit'],q['tier']]
            prompt,answer,solution = replacement
            q.update(prompt=prompt,answers=[answer],labels=['Kết quả'],solution=solution,
                     formula=None,hints=['Xác định đại lượng đề cho và đại lượng cần tìm.',solution.split('. ')[0]+'.'],
                     why='Kiểm tra xem kết quả có thỏa từng điều kiện trong đề hay không.',family='skill-'+q['unit']+'-'+q['tier'])

def add_workshops(units, bank):
    import json
    from pathlib import Path
    rows = json.loads(Path(__file__).with_name('skill_workshops.json').read_text(encoding='utf8'))
    rows += json.loads(Path(__file__).with_name('skill_workshops_extra.json').read_text(encoding='utf8'))
    for uid,title,body,example,trap,prompt,answer,solution in rows:
        if uid not in units:
            continue
        u = units[uid]
        u['workshop'] = dict(title=title,body=body,example=example,trap=trap)
        qid = uid+'-atelier'
        model = next(bank[k] for k in u['practice'] if bank[k]['tier']=='V')
        bank[qid] = dict(model,id=qid,prompt=prompt,answers=[answer],labels=['Kết quả'],solution=solution,
                         formula=None,verify=None,why=body,hints=[body,example,trap],family=qid)
        u['workshop']['exercise'] = qid

def diversify_sets(units,reviews,bank):
    """Use alternatives already authored for the same skill and level when available."""
    from collections import defaultdict
    pools = defaultdict(list)
    for q in bank.values():
        if q.get('options') or q['id'].startswith('EXIT'):
            continue
        pools[q['unit'],q['tier']].append(q)
    for ids in [s for u in units.values() for s in [u['practice'],*u['checks'],*u['recalls']]] + [s for r in reviews for s in r['tests'].values()]:
        seen = set()
        reserved = {bank[k]['prompt'] for k in ids}
        for i,k in enumerate(ids):
            q = bank[k]
            if q['prompt'] in seen:
                other = next((v for v in pools[q['unit'],q['tier']] if v['prompt'] not in reserved),None)
                if other:
                    ids[i]=other['id']
                    q=other
                    reserved.add(q['prompt'])
            seen.add(q['prompt'])
