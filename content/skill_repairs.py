"""Original replacements for questions previously shared by multiple difficulty tiers."""
def alternatives(n):
    return {
        ('G01T01', 'T'): (f"Chia 8 chấm vào hai ô, mỗi ô có ít nhất một chấm. Ô trái có ít hơn ô phải. Có mấy cách chia?", f"3", "Thử cho ô trái 1, 2, rồi 3 chấm. Nếu cho 4 thì hai ô bằng nhau."),
        ('G01T02', 'T'): (f"Xếp ba thẻ 2, 5, 8 thành một hàng. Thẻ giữa lớn hơn cả hai thẻ bên. Có mấy cách xếp?", f"2", "Thẻ 8 phải đứng giữa. Hai thẻ còn lại có thể đổi chỗ."),
        ('G02T08', 'V'): (f"Có {n+12} nhãn dán. Tặng bạn một ít rồi nhận thêm 4 nhãn, cuối cùng còn {n+9} nhãn. Đã tặng bao nhiêu nhãn?", f"7", "Đi ngược từ số cuối: bớt 4 để tìm số còn sau khi tặng, rồi so với lúc đầu."),
        ('G02T08', 'T'): (f"An điền hai số khác nhau từ 1 đến 9 vào hai ô để tổng bằng 10. Ô bên trái lớn hơn ô bên phải. Có mấy cách?", f"4", "Xét ô nhỏ từ 1 tới 4. Nếu chọn 5 thì hai ô bằng nhau."),
        ('G03T05', 'V'): (f"Bốn hộp có {n+4} bút mỗi hộp. Chuyển 3 bút sang bàn giáo viên. Còn bao nhiêu bút trong bốn hộp?", f"{4*(n+4)-3}", "Tính số bút trong bốn hộp trước rồi bớt ba."),
        ('G03T06', 'V'): (f"Ba quyển vở cùng giá hết {3*(n+2)} nghìn đồng. Có {5*(n+2)+1} nghìn, mua 5 quyển thì còn bao nhiêu nghìn đồng?", f"1", "Chia giá ba quyển cho 3 rồi nhân với 5. Lấy tiền mang theo trừ tiền mua."),
        ('G03T06', 'T'): (f"Sáu hộp như nhau đựng 42 bút. Bớt một bút khỏi mỗi hộp rồi gom lại. Cần ít nhất bao nhiêu túi đựng tối đa 5 bút một túi?", f"8", "Còn 36 bút. Bảy túi chỉ chứa 35 bút nên cần thêm một túi."),
        ('G03T12', 'T'): (f"Mua đúng 11 bút. Gói 4 bút giá 10 nghìn, gói 3 bút giá 8 nghìn, bút lẻ 3 nghìn. Ít nhất cần bao nhiêu nghìn đồng?", f"28", "Nếu mua hai gói 4 thì 3 bút còn lại mua theo gói, hết 28 nghìn. Với một gói 4, phần rẻ nhất cho 7 bút là 19 nghìn. Nếu chỉ mua gói 3 và bút lẻ, rẻ nhất là 30 nghìn."),
        ('G03T07', 'V'): (f"Có {4*n} quả cam. Dùng một phần tư số cam để ép. Còn bao nhiêu quả?", f"{3*n}", "Chia tổng số quả thành bốn phần đều nhau rồi giữ ba phần."),
        ('G03T07', 'T'): (f"Một phần ba số thẻ của An bằng một nửa số thẻ của Bình. Bình có 8 thẻ. Cả hai có mấy thẻ?", f"20", "Một phần bằng 4 thẻ. An có ba phần tức 12 thẻ. Cộng thêm 8 thẻ của Bình."),
        ('G05T07', 'V'): (f"Nước và siro ban đầu có tỉ số 4 : 1 theo thể tích, tổng cộng {5*n} lít. Thêm {n} lít nước. Có bao nhiêu lít nước trong hỗn hợp mới?", f"{5*n}", f"Bước 1: Tổng số phần bằng nhau lúc đầu: 4 + 1 = 5 (phần).\nBước 2: Giá trị 1 phần: {5*n} : 5 = {n} (lít).\nBước 3: Lượng nước lúc đầu chiếm 4 phần: 4 × {n} = {4*n} (lít).\nBước 4: Sau khi thêm {n} lít nước, lượng nước mới là: {4*n} + {n} = {5*n} (lít).\nĐáp số: {5*n} lít."),
        ('G05T10', 'T'): (f"Giữ nguyên chiều cao một hình thang. Nếu tăng đáy bé 4 cm và giảm đáy lớn 1 cm, diện tích tăng {3*n} cm². Chiều cao bao nhiêu cm?", f"{2*n}", f"Bước 1: Tổng hai đáy thay đổi: +4 − 1 = +3 (cm).\nBước 2: Vì chiều cao h giữ nguyên, phần diện tích tăng thêm bằng (độ tăng tổng hai đáy × h) : 2 = (3 × h) : 2.\nBước 3: Theo đề (3 × h) : 2 = {3*n} ⇒ 3 × h = {6*n} ⇒ h = {6*n} : 3 = {2*n} (cm).\nĐáp số: {2*n} cm."),
        ('G06T05', 'T'): (f"Trên trục số, A ở −3 và B ở 5. Có mấy điểm tọa độ nguyên có khoảng cách đến A lớn hơn đến B và đồng thời nằm giữa A và B?", f"3", "Bước 1: Tìm trung điểm M của AB: M = (−3 + 5) : 2 = 1. M cách đều A và B.\nBước 2: Để điểm đó gần B hơn A (khoảng cách đến A lớn hơn đến B), điểm phải nằm bên PHẢI trung điểm 1.\nBước 3: Vì điểm còn phải nằm hẳn giữa A (−3) và B (5), các tọa độ nguyên thỏa mãn là: 2, 3, 4.\nBước 4: Đếm được 3 điểm.\nĐáp số: 3 điểm."),
        ('G06T11', 'V'): (f"Trên trục số, M là trung điểm AB và có tọa độ {n}. A có tọa độ −2. B có tọa độ bao nhiêu?", f"{2*n+2}", f"Bước 1: Khoảng cách từ A (−2) tới trung điểm M ({n}) là: {n} − (−2) = {n+2} (đơn vị).\nBước 2: Vì M là trung điểm nên từ M đi tiếp sang phải đúng {n+2} đơn vị tới B: {n} + {n+2} = {2*n+2}.\n(Hoặc dùng công thức B = 2 × M − A = 2 × {n} − (−2) = {2*n+2}.)\nKiểm tra: (−2 + {2*n+2}) : 2 = {n} (đúng).\nĐáp số: {2*n+2}."),
        ('G06T14', 'V'): (f"Nhóm 1 tung đồng xu 10 lần thấy 3 mặt ngửa. Nhóm 2 tung 20 lần thấy 9 mặt ngửa. Tần số tương đối mặt ngửa sau khi gộp hai nhóm là bao nhiêu?", f"2/5", "Bước 1: Tính tổng số lần ra mặt ngửa của cả hai nhóm: 3 + 9 = 12 (lần).\nBước 2: Tính tổng số lần tung của cả hai nhóm: 10 + 20 = 30 (lần).\nBước 3: Tần số tương đối sau khi gộp: 12/30 = 2/5.\nLưu ý: KHÔNG lấy trung bình cộng của 3/10 và 9/20 vì hai nhóm có số lần thử khác nhau.\nĐáp số: 2/5."),
        ('G06T14', 'T'): (f"Đã quay vòng quay 20 lần và có 6 lần vào ô đỏ. Nếu mọi lần tiếp theo đều vào ô đỏ, cần ít nhất mấy lượt nữa để tỉ lệ đỏ đạt một nửa?", f"8", "Bước 1: Số lần KHÔNG vào ô đỏ hiện tại là: 20 − 6 = 14 (lần).\nBước 2: Nếu các lượt sau đều vào ô đỏ thì số lần không đỏ vẫn giữ nguyên là 14.\nBước 3: Để tỉ lệ ô đỏ đạt một nửa (50%), số lần ô đỏ phải bằng đúng số lần không đỏ, tức là 14 lần.\nBước 4: Số lượt đỏ cần thêm: 14 − 6 = 8 (lượt).\nKiểm tra: (6 + 8) / (20 + 8) = 14/28 = 1/2 (đúng).\nĐáp số: 8 lượt."),
        ('G07T03', 'T'): (f"Có bao nhiêu số nguyên x thỏa đồng thời ", f"x−2", "≤3 và "),
        ('G07T04', 'V'): (f"Hai lớp trồng cây theo tỉ lệ 3 : 5. Lớp trồng nhiều hơn trồng thêm {2*n} cây so với lớp kia. Tổng số cây hai lớp trồng là bao nhiêu?", f"{8*n}", "Hiệu hai phần tỉ lệ bằng 2. Chia hiệu cho 2 để tìm một phần, nhân 8 để tìm tổng."),
        ('G07T05', 'V'): (f"Hai bánh răng ăn khớp có 12 và 18 răng. Bánh nhỏ quay {3*n} vòng. Bánh lớn quay mấy vòng?", f"{2*n}", "Số răng đi qua điểm tiếp xúc bằng nhau. Nhân số vòng bánh nhỏ với 12 rồi chia 18."),
        ('G07T08', 'T'): (f"Tam giác ABC cân tại A, có góc A bằng 40°. Trên tia đối của BC lấy D sao cho BD=BA. Góc ADB bằng bao nhiêu độ?", f"35", "Hai góc ở đáy ABC bằng 70°. Góc ABD bù với ABC nên bằng 110°. Tam giác ABD cân tại B nên góc đáy bằng 35°."),
        ('G07T09', 'V'): (f"Tam giác cân tại A có góc A bằng {2*n}°. Trung tuyến AM tới đáy cũng là phân giác. Góc BAM bằng bao nhiêu độ?", f"{n}", "Vì AM chia góc đỉnh thành hai phần bằng nhau, lấy nửa số đo góc A."),
        ('G07T09', 'N'): (f"Tam giác ABC cân tại A có hai góc đáy bằng 38°. Phân giác góc A tạo với cạnh AB góc bao nhiêu độ?", f"52", "Trừ hai góc đáy khỏi 180° rồi chia đôi góc đỉnh."),
        ('G07T09', 'T'): (f"Tam giác cân có một góc bằng 40°. Tổng các giá trị có thể có của góc đỉnh là bao nhiêu độ?", f"140", "Nếu 40° ở đỉnh thì giữ 40°. Nếu ở đáy thì đỉnh bằng 100°. Cả hai trường hợp đều tạo được tam giác."),
        ('G07T10', 'V'): (f"Hai cạnh tam giác dài 4 và 7 cm. Cạnh thứ ba dài nguyên cm và lớn hơn 7 cm. Có bao nhiêu độ dài phù hợp?", f"3", "Cạnh thứ ba phải nhỏ hơn 11. Ba lựa chọn là 8, 9, 10."),
        ('G07T10', 'N'): (f"Tam giác cân có hai cạnh dài 3 và 7 cm. Chu vi bằng bao nhiêu cm?", f"17", "Nếu hai cạnh bằng 3 thì tổng 6 chưa bằng 7. Vì vậy cạnh lặp lại phải là 7."),
        ('G07T10', 'T'): (f"Tam giác có các cạnh nguyên dương, chu vi 12 cm. Có bao nhiêu bộ độ dài nếu đổi thứ tự các cạnh vẫn tính là một bộ?", f"3", "Xếp a≤b≤c. Phải có 4≤c<6. Với c=4 được (4,4,4). Với c=5 được (2,5,5) và (3,4,5)."),
        ('G07T11', 'V'): (f"Lăng trụ đứng có đáy tam giác vuông hai cạnh góc vuông 3 và 4 cm. Nếu thể tích bằng {6*n} cm³ thì chiều cao bằng bao nhiêu cm?", f"{n}", "Đáy có diện tích 6 cm². Chia thể tích cho diện tích đáy."),
        ('G07T11', 'N'): (f"Một lăng trụ đứng có đáy là tam giác cạnh 3, 4, 5 cm. Diện tích xung quanh là 72 cm². Thể tích bằng bao nhiêu cm³?", f"36", "Chu vi đáy là 12 nên cao 6. Đáy là tam giác vuông có diện tích 6. Nhân với chiều cao."),
        ('G07T11', 'T'): (f"Lăng trụ đứng đáy tam giác vuông cạnh 6, 8, 10 cm. Sơn toàn bộ các mặt hết 240 cm². Chiều cao bằng bao nhiêu cm?", f"8", "Hai đáy chiếm 48 cm². Phần còn lại 192 bằng chu vi đáy 24 nhân chiều cao."),
        ('G08T09', 'V'): (f"Một hình thoi có cạnh 5 cm, đường chéo thứ nhất dài 6 cm. Đường chéo kia dài bao nhiêu cm?", f"8", "Hai nửa đường chéo vuông góc. Với cạnh huyền 5 và cạnh góc vuông 3, cạnh góc vuông kia bằng 4. Nhân đôi."),
        ('G08T09', 'N'): (f"Hình thoi có hai đường chéo dài 10 và 24 cm. Chu vi bằng bao nhiêu cm?", f"52", "Mỗi cạnh là cạnh huyền của tam giác vuông hai cạnh 5 và 12 nên dài 13."),
        ('G08T09', 'T'): (f"Hình thoi có cạnh 5 cm và diện tích 24 cm². Tổng hai đường chéo bằng bao nhiêu cm?", f"14", "Gọi hai nửa đường chéo là u,v. Có u²+v²=25 và 2uv=24. Do đó (u+v)²=49. Hai đường chéo có tổng 14."),
        ('G08T13', 'V'): (f"Chóp tứ giác đều có đáy cạnh {n} cm và cao 6 cm. Một khối hộp có cùng đáy và cùng thể tích với chóp. Khối hộp cao bao nhiêu cm?", f"2", "Thể tích chóp bằng một phần ba tích đáy và chiều cao. Giữ nguyên đáy thì chiều cao hộp bằng một phần ba chiều cao chóp."),
        ('G08T13', 'T'): (f"Chóp tứ giác đều có đáy cạnh 6 cm, trung đoạn của mặt bên dài 5 cm. Thể tích chóp bằng bao nhiêu cm³?", f"48", "Từ tâm đáy đến trung điểm cạnh dài 3 cm. Chiều cao là cạnh còn lại của tam giác vuông 3–4–5. Thể tích bằng 36×4/3."),
        ('G08T14', 'V'): (f"Kiểm tra 30 sản phẩm thấy 2 lỗi. Đợt sau kiểm tra 70 sản phẩm thấy 3 lỗi. Tỉ lệ lỗi chung bằng bao nhiêu phần trăm?", f"5", "Gộp thành 5 lỗi trên 100 sản phẩm."),
        ('G08T14', 'T'): (f"Một nhóm ghi 8 lần thành công trong 20 lần thử. Một nhóm khác có tỉ lệ thành công đúng 60%. Gộp lại tỉ lệ là 55%. Nhóm thứ hai đã thử bao nhiêu lần?", f"60", "So với mốc 55%, nhóm đầu thiếu 3 lần thành công. Nhóm sau bù 0,05 lần trên mỗi lượt. Cần 3/0,05=60 lượt."),
        ('G09T09', 'V'): (f"Dây AB dài 24 cm trong đường tròn bán kính 13 cm. Từ tâm O hạ OH vuông góc AB. Diện tích tam giác OAB bằng bao nhiêu cm²?", f"60", "AH=12, OH=5 từ định lý Pythagore. Diện tích bằng 24×5/2."),
        ('G09T09', 'T'): (f"Hai dây song song ở cùng phía của tâm, dài 12 cm và 16 cm trong đường tròn bán kính 10 cm. Khoảng cách giữa hai dây bằng bao nhiêu cm?", f"2", "Hai khoảng cách đến tâm lần lượt là 8 và 6. Vì ở cùng phía nên lấy hiệu."),
        ('G09T10', 'V'): (f"Tứ giác ABCD nội tiếp có góc A là 75°. Tia phân giác góc C chia góc C thành hai góc bằng nhau. Mỗi góc bao nhiêu độ?", f"52.5", "Hai góc đối bù nhau nên góc C là 105°. Chia hai được 52,5°."),
        ('G10T02', 'V'): (f"Một bàn chứa được tối đa 20 kg. Đã đặt {n} hộp nặng 2 kg mỗi hộp. Có thể thêm tối đa bao nhiêu hộp 1 kg?", f"{20-2*n}", "Khối lượng đã dùng bằng số hộp ban đầu nhân 2. Mỗi kg còn lại cho phép thêm một hộp."),
        ('G11T02', 'V'): (f"Bánh xe quay một vòng trong 8 giây. Độ cao điểm đánh dấu là 5+3sin(πt/4) mét sau t giây. Trong khoảng 0<t<8, điểm ở độ cao 5 m lúc giây thứ mấy?", f"4", "Độ cao bằng 5 khi sin bằng 0. Giữa 0 và 2π chỉ có π làm sin bằng 0."),
        ('G11T05', 'V'): (f"Một bể có nồng độ muối sau n lần khuấy bằng 2+6/(n+1) g/l. Nồng độ tiến tới bao nhiêu g/l khi tiếp tục khuấy theo mô hình?", f"2", "Phần 6/(n+1) tiến về 0. Phần nền 2 giữ nguyên."),
        ('G11T10', 'V'): (f"Quãng đường tính từ lúc khởi hành là s(t)=t²+2t mét với t≥0 tính bằng giây. Khi vận tốc bằng {2*n+2} m/s, xe đã đi bao nhiêu mét?", f"{n*n+2*n}", "Đạo hàm được v(t)=2t+2. Tìm thời điểm từ vận tốc rồi thế thời điểm vào s."),
        ('G11T13', 'V'): (f"Hai máy hoạt động độc lập, xác suất hỏng lần lượt là 0,1 và 0,2. Xác suất có đúng một máy hỏng bằng bao nhiêu?", f"0.26", "Cộng hai trường hợp rời nhau: máy đầu hỏng còn máy sau tốt, hoặc ngược lại. Kết quả 0,1×0,8+0,9×0,2."),
        ('G11T14', 'V'): (f"Bảng có ba khoảng [0,10), [10,20), [20,30) với tần số 3, 4, 5. Ước lượng trung bình bằng trung điểm lớp. Kết quả bằng bao nhiêu?", f"50/3", "Tổng có trọng số bằng 3×5+4×15+5×25=200. Chia cho 12."),
        ('G12T01', 'V'): (f"Biết f′(x)=(x−1)(x−4). Trong ba khoảng (−∞,1), (1,4), (4,+∞), có mấy khoảng mà f tăng?", f"2", "Đạo hàm dương ở ngoài hai nghiệm và âm ở giữa."),
        ('G12T02', 'V'): (f"Hàm f(x)=(x−5)²+2 trên đoạn [1,3] có giá trị nhỏ nhất bằng bao nhiêu?", f"6", "Đỉnh nằm ngoài đoạn. Hàm giảm trên cả đoạn nên lấy giá trị tại 3."),
        ('G12T04', 'V'): (f"Xưởng bán x món, lãi P(x)=−x²+18x−20 triệu đồng. Công suất chỉ cho phép 0≤x≤7. Lãi tối đa bao nhiêu triệu đồng?", f"57", "Đỉnh ở 9 vượt công suất. Hàm tăng trên miền cho phép nên P(7)=57."),
        ('G12T05', 'V'): (f"Một vật đi từ A(1,2,3) đến B(3,4,4), rồi dịch chuyển thêm đúng vectơ AB. Tọa độ z cuối cùng bằng bao nhiêu?", f"5", "Mỗi bước tăng z thêm 4−3=1. Bước sau bắt đầu ở B."),
        ('G12T06', 'V'): (f"Điểm A(1,2,3) cách mặt phẳng x+2y+2z=2 bao nhiêu đơn vị?", f"3", "Lấy trị tuyệt đối 1+4+6−2 rồi chia độ dài pháp tuyến là 3."),
        ('G12T08', 'V'): (f"Tốc độ tăng của lượng nước là 3t² lít/phút. Ban đầu có 7 lít. Sau 2 phút bể có bao nhiêu lít?", f"15", "Nguyên hàm là t³+C. Dữ kiện ban đầu cho C=7."),
        ('G12T09', 'V'): (f"Lưu lượng vào bể là 4−t lít/phút trên khoảng từ phút 0 đến phút 3. Có bao nhiêu lít nước chảy thêm?", f"7.5", "Tích phân bằng 4×3−9/2=7,5 lít."),
        ('G12T10', 'V'): (f"Hai đường y=x và y=x² giới hạn một miền kín. Diện tích miền bằng bao nhiêu?", f"1/6", "Hai giao điểm có hoành độ 0 và 1. Trên khoảng này x≥x² nên lấy tích phân x−x²."),
        ('G12T11', 'V'): (f"Hai nhóm số liệu có phương sai lần lượt là 4 và 9. Độ lệch chuẩn nhóm sau lớn hơn nhóm trước bao nhiêu đơn vị?", f"1", "Lấy căn từng phương sai rồi tính 3−2."),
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
                     why=solution,family='skill-'+q['unit']+'-'+q['tier'])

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
