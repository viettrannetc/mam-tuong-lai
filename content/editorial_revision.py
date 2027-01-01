"""Editorial revisions to the annual lessons and assessment selections."""
import json
from pathlib import Path

# Each example isolates a misconception and demonstrates how to check it.
LESSONS = {
    'G01T05': ('Lăn hay xếp chồng?', 'Tưởng tượng đặt một quả bóng và một con xúc xắc trên bàn. Chạm nhẹ vào mỗi vật. Mặt cong của quả bóng cho phép nó lăn theo nhiều hướng.', 'Muốn dựng một tòa tháp, hãy chọn xúc xắc. Hai mặt phẳng úp lên nhau tạo chỗ tựa. Xoay xúc xắc rồi đặt xuống, nó vẫn là khối lập phương.', 'Hình tròn vẽ trên giấy là hình phẳng. Quả bóng chiếm chỗ trong không gian.'),
    'G02T10': ('Một lít có đổi khi đổi bình?', 'Hai ca, mỗi ca nửa lít, cùng đổ vào một bình rỗng. Đánh dấu mực nước. Lượng nước vừa đổ là một lít.', 'Rót hết sang bình rộng hơn. Mực nước có thể thấp hơn nhưng vẫn là một lít nếu không đổ tràn.', 'Nhìn độ cao của nước chỉ đủ để so lượng nước khi hai bình giống nhau.'),
    'G03T02': ('Từ một phép nhân tìm hai phép chia', 'Xếp 24 chấm thành 3 hàng, mỗi hàng 8 chấm. Đọc theo hàng rồi xoay giấy, ta có 3 × 8 = 8 × 3 = 24.', 'Chia 24 chấm đều thành 3 hàng thì được 8 chấm mỗi hàng. Nếu mỗi hàng có 8 chấm thì được 3 hàng. Thử lại với 36 chấm thành 4 hàng.', 'Đọc kỹ xem đề hỏi số nhóm hay số chấm mỗi nhóm.'),
    'G05T05': ('Chia cho số thập phân bằng đổi đơn vị', 'Có 4,5 lít nước, mỗi chai chứa 0,75 lít. Đổi cả hai lượng sang mi-li-lít để số chai không đổi.', '4 500 : 750 = 6. Kiểm lại bằng 6 × 0,75 = 4,5. Chia cho một số bé hơn 1 có thể cho kết quả lớn hơn số bị chia.', 'Nếu chỉ nhân số chia với 100 thì thương sẽ thay đổi.'),
    'G06T03': ('Vì sao 1 không phải số nguyên tố?', 'Viết các cặp số tự nhiên dương có tích bằng số cần xét. Một số nguyên tố có đúng hai ước dương khác nhau.', 'Với 17 chỉ có 1 × 17. Với 21 còn có 3 × 7. Với 1 chỉ có 1 × 1, tức chỉ một ước.', 'Một số lẻ vẫn có thể là hợp số như 21.'),
    'G07T08': ('Cạnh và góc nào tương ứng?', 'Hai tam giác có hai cạnh lần lượt bằng 4 cm và 6 cm. Hình dung hai thanh nối bằng bản lề. Mở bản lề thì cạnh thứ ba thay đổi.', 'Nếu cả hai góc xen giữa đều bằng 50°, bản lề có cùng độ mở. Ghép đúng hai cặp cạnh rồi dùng cạnh–góc–cạnh để kết luận hai tam giác bằng nhau.', 'Góc nằm đối diện cạnh 6 cm khác góc xen giữa hai cạnh đã biết.'),
    'G08T04': ('Giữ các giá trị bị loại khi quy đồng', 'Muốn cộng 1/(x−1) và 1/(x+1), trước hết loại x=1 và x=−1 rồi dùng mẫu chung (x−1)(x+1).', 'Tổng có tử (x+1)+(x−1)=2x. Thử x=2, hai cách tính cùng cho 4/3. Thử x=1 thì biểu thức gốc không tồn tại.', 'Cộng hai phân thức không được cộng hai mẫu số.'),
    'G09T04': ('So sánh hai căn bậc ba âm', 'Hàm lập phương tăng trên toàn trục số. Để kẹp căn bậc ba của −20, tìm hai lập phương liên tiếp bao quanh −20.', 'Vì −27 < −20 < −8 nên căn nằm giữa −3 và −2. Nếu tính ra số dương, lập phương ngược lại sẽ thấy sai dấu.', 'Căn bậc ba của số âm có nghĩa trong tập số thực.'),
    'G10T12': ('Khi trung bình che mất sự khác biệt', 'So hai dãy 4, 4, 6, 6 và 1, 1, 9, 9. Cả hai có trung bình 5. Sắp từng dãy rồi tìm trung vị của nửa dưới và nửa trên.', 'Dãy đầu có Q1=4, Q3=6 nên khoảng tứ phân vị là 2. Dãy sau có Q1=1, Q3=9 nên khoảng này là 8. Dữ liệu dãy sau phân tán rộng hơn.', 'Trung bình bằng nhau chưa đủ kết luận hai nhóm ổn định như nhau.'),
    'G11T14': ('Tìm trung vị trong một lớp ghép nhóm', 'Các khoảng [0,10), [10,20), [20,30) có tần số 4, 10, 6. Mốc giữa của 20 quan sát là vị trí 10. Tần số tích lũy 4 rồi 14 cho biết mốc nằm trong khoảng thứ hai.', 'Nội suy từ đầu khoảng thứ hai. Phải tiến (10−4)/10 bề rộng khoảng nên trung vị ước lượng là 10+0,6×10=16.', 'Số 16 là giá trị ước lượng từ bảng. Bảng không cho biết chính xác từng quan sát.'),
    'G12T08': ('Tìm hệ số bằng đạo hàm ngược', 'Để tìm nguyên hàm của cos(3x), thử sin(3x). Đạo hàm tạo hệ số 3, nên cần chia cho 3.', 'Đạo hàm của sin(3x)/3 là cos(3x). Cùng cách đó, nguyên hàm của exp(2x) là exp(2x)/2 + C.', 'Phải thêm hằng số khi trả lời cả họ nguyên hàm.'),
}

def revise_lessons(units):
    for uid, (title, body, example, trap) in LESSONS.items():
        units[uid]['lessons'][1] = dict(title=title, body=body, example=example, trap=trap)

def revise_exams(bank, transitions, grades, levels):
    cases = json.loads(Path(__file__).with_name('transition_cases.json').read_text(encoding='utf8'))
    for grade, rows in cases.items():
        for i, (topic, prompt, answer, solution) in enumerate(rows):
            name, tier = [('basic','C'), ('advanced','N'), ('challenge','T')][i//3]
            ids = transitions[grade]['tests'][name]
            pos = ([1, 7, 10] if name != 'challenge' else [2, 7, 10])[i%3]
            uid = grades[grade]['units'][topic-1]
            qid = f'EXIT{grade}-v2-{name}-{i+1}'
            bank[qid] = dict(id=qid, grade=int(grade), unit=uid, prompt=prompt, answers=[str(answer)], labels=['Kết quả'], solution=solution, method='diagram', tier=tier, level=levels[tier], hints=[], why=solution, family=qid)
            ids[pos] = qid
    # Remove repeated prompts from active transition papers, across their three tiers.
    for grade, assessment in transitions.items():
        seen = set()
        for ids in assessment['tests'].values():
            for index, qid in enumerate(ids):
                q = bank[qid]
                if q['prompt'] in seen:
                    alternatives = (v for v in bank.values() if v['unit']==q['unit'] and v['tier']==q['tier'] and v['prompt'] not in seen and not v['id'].startswith('EXIT'))
                    alternative = next(alternatives, None)
                    if alternative:
                        q = alternative
                        ids[index] = q['id']
                seen.add(q['prompt'])
    short = [
        (4,'Với giá 80 nghìn đồng mỗi vé, rạp bán được 100 vé. Cứ giảm 2 nghìn đồng mỗi vé thì rạp bán thêm được 5 vé. Rạp có thể giảm giá từ 0 đến 20 lần. Nên giảm giá bao nhiêu lần để doanh thu lớn nhất?',10,'Doanh thu là (80−2n)(100+5n)=9000−10(n−10)² nghìn đồng.'),
        (12,'Kho A có 3 đèn tốt và 2 đèn hỏng. Kho B có 4 đèn tốt và 1 đèn hỏng. Chọn ngẫu nhiên một trong hai kho với xác suất như nhau, rồi lấy ngẫu nhiên một đèn trong kho đó. Biết đèn lấy ra bị hỏng, tính xác suất đèn đó đến từ kho A.','2/3','Hai nhánh hỏng có xác suất 1/5 và 1/10. Tỉ lệ của nhánh A trong tổng là 2/3.'),
        (5,'Máy bay bay thẳng từ A(0; 0; 0) đến B(6; 8; 0), rồi bay thẳng đến C(6; 8; 12). Mỗi đơn vị tọa độ ứng với 1 km. Bay qua B dài hơn bay thẳng từ A đến C bao nhiêu ki-lô-mét? Làm tròn đến hàng phần mười.','6.4','Hai chặng dài 10 và 12. Đường thẳng dài căn của 244. Hiệu xấp xỉ 6,3795 km.'),
        (7,'Một khối cầu có tâm I(2; 0; 0) và bán kính 5 m. Một đường ống thẳng đi qua khối cầu theo đường thẳng (x; y; z) = (t; 4; 0), với tọa độ tính bằng mét. Đoạn ống nằm trong khối cầu dài bao nhiêu mét?',6,'Giải (t−2)²+16≤25 được −1≤t≤5. Hai đầu có cùng tung độ và cao độ.'),
        (10,'Ở độ cao h mét tính từ đáy bồn, mặt cắt ngang của bồn có diện tích (2 + h²) m². Khi mực nước cao 3 m so với đáy, trong bồn có bao nhiêu mét khối nước?',15,'Lát mỏng có thể tích (2+h²)dh. Tích phân từ 0 đến 3 bằng 6+9.'),
        (9,'Khi người lái nhận thấy chướng ngại vật, xe đang chạy với vận tốc 18 m/s. Xe giữ nguyên vận tốc trong 1 giây rồi phanh với gia tốc không đổi −3 m/s² đến khi dừng hẳn. Từ lúc người lái nhận thấy chướng ngại vật đến lúc dừng, xe đi được bao nhiêu mét?',72,'Trong giây phản ứng xe đi 18 m. Sáu giây phanh có vận tốc giảm đều từ 18 về 0, đi thêm 54 m.'),
    ]
    for i,(topic,prompt,answer,solution) in enumerate(short):
        old = transitions['12']['thpt']['ids'][16+i]
        qid = old+'-v2'
        bank[qid] = dict(bank[old], id=qid, unit=grades['12']['units'][topic-1], prompt=prompt, answers=[str(answer)], labels=['Kết quả'],solution=solution, formula=None)
        transitions['12']['thpt']['ids'][16+i] = qid

    contexts = [
        (2, 'Cho hàm số f(x) = x³ − 3x trên đoạn [−2; 2].', ['Đạo hàm của hàm số là f′(x) = 3x² − 3.', 'Hàm số đồng biến trên khoảng (−1; 1).', 'Giá trị lớn nhất trên đoạn bằng 2.', 'Chỉ có một điểm trên đoạn đạt giá trị lớn nhất.'], ['đúng','sai','đúng','sai'], 'Đạo hàm âm giữa −1 và 1. Tính tại −2, −1, 1, 2 lần lượt được −2, 2, −2, 2.'),
        (9, 'Ban đầu bể có 8 lít nước. Tại thời điểm t phút kể từ khi mở vòi (0 ≤ t ≤ 4), nước chảy vào bể với lưu lượng (2t + 1) lít/phút. Không có nước chảy ra.', ['Lưu lượng ban đầu bằng 0.', 'Trong 2 phút đầu, có 6 lít nước chảy vào bể.', 'Sau t phút, tổng lượng nước trong bể là (t² + t) lít.', 'Sau 4 phút trong bể có 28 lít.'], ['sai','đúng','sai','đúng'], 'Lưu lượng ban đầu bằng 1. Tích phân từ 0 đến t là t²+t lít nước thêm. Tổng còn gồm 8 lít ban đầu.'),
        (7, 'Cảm biến tại O(0; 0; 0) nhận được tín hiệu khi robot cách O không quá 5 m. Tại thời điểm t giây (0 ≤ t ≤ 6), robot ở vị trí (t; 4; 0). Các tọa độ tính bằng mét.', ['Tại t = 0, cảm biến nhận được tín hiệu của robot.', 'Khoảng cách từ robot đến cảm biến là (t + 4) m.', 'Tại t = 3, robot nằm trên biên của vùng nhận tín hiệu.', 'Tại t = 4, cảm biến vẫn nhận được tín hiệu của robot.'], ['đúng','sai','đúng','sai'], 'Bình phương khoảng cách bằng t²+16. Vùng nhận đòi hỏi t²+16≤25 nên 0≤t≤3.'),
        (12, 'Một lớp có 30 bạn, trong đó 18 bạn đi xe đạp. Có 12 bạn đeo kính và 6 bạn vừa đi xe đạp vừa đeo kính. Chọn ngẫu nhiên một bạn trong lớp, mỗi bạn có cơ hội được chọn như nhau.', ['Xác suất chọn được bạn vừa đi xe đạp vừa đeo kính là 1/5.', 'Biết bạn được chọn đi xe đạp, xác suất bạn đó đeo kính là 1/2.', 'Có 6 bạn không đi xe đạp và cũng không đeo kính.', 'Hai biến cố đi xe đạp và đeo kính độc lập.'], ['đúng','sai','đúng','sai'], 'Giao có 6 bạn. Thu hẹp mẫu về 18 bạn thì xác suất là 6/18. Hợp có 18+12−6=24 bạn. Tích (18/30)(12/30) khác 6/30.'),
    ]
    for i,(topic,context,claims,answers,solution) in enumerate(contexts):
        ids = transitions['12']['thpt']['ids']
        old = ids[12+i]
        qid = old+'-v2'
        prompt = context+'\n\n'+'\n\n'.join(f'{letter}) {claim}' for letter,claim in zip('abcd',claims))
        bank[qid] = dict(bank[old], id=qid, unit=grades['12']['units'][topic-1], prompt=prompt, answers=answers,solution=solution)
        ids[12+i] = qid
    references = {
        '5': ('Khảo sát Trần Đại Nghĩa 2024 · phần Toán và tư duy logic', 'https://img.loigiaihay.com/picture/share_img/2024/0706/de-thi-vao-lop-6-mon-toan-truong-chuyen-tran-dai-nghia-nam-2024-1720236112.pdf'),
        '9': ('Toán chuyên PTNK 2025 · bản ghi lại và lời giải của STAR Education', 'https://star-education.net/hot-news/dap-an-de-thi-toan-chuyen-ptnk-2025-2026/'),
        '12': ('Toán tốt nghiệp THPT 2025 · mã đề 0101', 'https://hs.edu.vn/public/uploads/thi-thu-2025/e-thi-tn-thpt-toan-2025.pdf'),
    }
    for grade,(title,url) in references.items():
        transitions[grade]['sources'].insert(0, dict(title=title,url=url))
