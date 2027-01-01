"""Upgraded, intuitive, self-study Grade 6 Math theory (14 topics × 3 lessons = 42 lessons)."""

GRADE6_LESSONS_V2 = {
    'G06T01': [
        (
            'Tập hợp, phần tử và hai cách mô tả tập hợp',
            'Hiểu trực quan: Tập hợp giống như một “chiếc hộp có nhãn” đựng các phần tử rõ ràng. Một vật hoặc nằm trong hộp (thuộc: ∈), hoặc nằm ngoài hộp (không thuộc: ∉) — và mỗi phần tử chỉ bỏ vào hộp MỘT lần (không lặp!).\n'
            '• Quy ước viết: Tên tập hợp viết bằng chữ in hoa (A, B), các phần tử đặt trong ngoặc nhọn { ... } cách nhau bởi dấu chấm phẩy “;” hoặc dấu phẩy “,”.\n'
            '• Hai cách mô tả:\n'
            '  - Cách 1 (Liệt kê): viết đủ từng phần tử, ví dụ A = {3; 4; 5; 6}.\n'
            '  - Cách 2 (Tính chất đặc trưng): nêu quy tắc nhận biết, ví dụ A = {x ∈ N | 2 < x ≤ 6}.\n'
            'Ghi nhớ: Phân biệt dấu “<” (KHÔNG lấy đầu mút) với dấu “≤” (CÓ lấy đầu mút)!\n'
            'Vận dụng: Viết đúng tập hợp các số thỏa điều kiện và đếm chính xác số phần tử không thiếu, không thừa.',
            'Ví dụ: Viết tập hợp B các số tự nhiên chẵn lớn hơn 2 và nhỏ hơn hoặc bằng 10 bằng cách liệt kê.\n'
            'Bước 1: “lớn hơn 2” → bỏ số 2; “nhỏ hơn hoặc bằng 10” → lấy số 10.\n'
            'Bước 2: Liệt kê các số chẵn thỏa mãn: B = {4; 6; 8; 10}.\n'
            'Kết luận: Tập B có 4 phần tử.',
            'Sai: Lấy cả số 2 khi đề ghi “lớn hơn 2”, hoặc viết lặp chữ O hai lần trong tập hợp chữ cái của từ “TOAN HOC”.\n'
            'Đúng: Kiểm tra kỹ dấu < / ≤ ở hai đầu mút và mỗi phần tử chỉ liệt kê duy nhất 1 lần.'
        ),
        (
            'Tập hợp số tự nhiên N, N* & Cấu tạo thập phân',
            'Hiểu trực quan: Tập N chứa mọi số đếm từ 0 trở đi, còn N* có dấu sao (*) nghĩa là “bỏ số 0 ra” (chỉ bắt đầu từ 1). Với các dãy số cách đều như 10, 12, 14, ..., 50, số khoảng cách luôn ít hơn số phần tử đúng 1 (giống như trồng cây ở cả hai đầu đường)!\n'
            '• N = {0; 1; 2; 3; ...} (có số 0)   |   N* = {1; 2; 3; ...} (khác 0).\n'
            '• Cấu tạo thập phân số có 2 chữ số ab (gạch trên): 10 × a + b (với a ≠ 0); số có 3 chữ số abc: 100 × a + 10 × b + c.\n'
            'Công thức đếm số phần tử dãy cách đều khoảng cách d: Số phần tử = (Số cuối − Số đầu) : d + 1.\n'
            'Vận dụng: Đếm nhanh số phần tử của tập hợp số chẵn/lẻ và giải bài toán cấu tạo số (như thêm chữ số 0 vào giữa).',
            'Ví dụ: Tính số phần tử của tập hợp C = {10; 12; 14; ...; 50}.\n'
            'Bước 1: Khoảng cách giữa hai số liền nhau là d = 2.\n'
            'Bước 2: Số phần tử = (50 − 10) : 2 + 1 = 40 : 2 + 1 = 21 (phần tử).\n'
            'Kiểm tra nhanh với dãy nhỏ {10; 12; 14}: (14 − 10) : 2 + 1 = 3 phần tử (đúng!).',
            'Sai: Quên cộng 1 trong công thức đếm (tính (50 − 10) : 2 = 20), hoặc tưởng 0 thuộc N*.\n'
            'Đúng: Luôn nhớ cộng 1 khi tính cả hai đầu mút; 0 ∈ N nhưng 0 ∉ N*.'
        ),
        (
            'Giao – Hợp hai tập hợp, Biểu đồ Ven & Phản ví dụ (Phủ định)',
            'Hiểu trực quan: Vẽ hai vòng tròn A và B cắt nhau (biểu đồ Ven) — bức tranh chia thành ĐÚNG 3 vùng tách biệt: (1) Chỉ thuộc A, (2) Phần chung ở giữa A ∩ B, và (3) Chỉ thuộc B!\n'
            '• Giao A ∩ B: các phần tử thuộc ĐỒNG THỜI cả A và B.\n'
            '• Hợp A ∪ B: các phần tử thuộc A HOẶC B (phần tử chung chỉ đếm 1 lần).\n'
            'Công thức biểu đồ Ven:\n'
            '• |A ∪ B| = |A| + |B| − |A ∩ B|.\n'
            '• Chỉ thuộc A = |A| − |A ∩ B|; Chỉ thuộc B = |B| − |A ∩ B|.\n'
            '• Chỉ thuộc ĐÚNG MỘT trong hai tập = (|A| − |A ∩ B|) + (|B| − |A ∩ B|) = |A| + |B| − 2 × |A ∩ B|.\n'
            '• Làm sao bác bỏ câu “Mọi số trong A đều chẵn”?\n• Chỉ cần tìm một số lẻ thuộc A. Số này là một phản ví dụ. Các số khác vẫn có thể chẵn.\n'
            'Vận dụng: Giải chuẩn xác các bài đếm phần tử giao/hợp/chỉ thuộc 1 tập và bài toán bác bỏ khẳng định bằng phản ví dụ.',
            'Ví dụ 1 (Chỉ thuộc đúng 1 tập): Tập A có 10 phần tử, tập B có 8 phần tử, phần giao có 3 phần tử. Có bao nhiêu phần tử chỉ thuộc đúng một trong hai tập?\n'
            '• Chỉ thuộc A: 10 − 3 = 7; Chỉ thuộc B: 8 − 3 = 5.\n'
            '• Chỉ thuộc đúng một tập: 7 + 5 = 12 (phần tử). Hợp |A ∪ B| = 10 + 8 − 3 = 15.\n'
            'Ví dụ 2 (Phản ví dụ): Để phủ định câu “Mọi bạn trong lớp đều thích bơi”, ta nói “Có ít nhất một bạn trong lớp không thích bơi” (chỉ cần 1 bạn không thích là đủ!).',
            'Sai: Khi phủ định “Mọi số đều chẵn” lại chọn “Mọi số đều lẻ” (quá mạnh — tập {2, 4, 5} đã làm câu gốc sai dù không phải mọi số đều lẻ!), hoặc tìm “chỉ thuộc 1 tập” mà chỉ trừ 1 lần phần giao.\n'
            'Đúng: Phủ định của “Mọi ... đều P” là “Có ít nhất một ... không P”; phần giao bị đếm ở CẢ A và B nên muốn bỏ hẳn phần giao phải trừ HAI lần |A ∩ B|.'
        ),
    ],
    'G06T02': [
        (
            'Lũy thừa với số mũ tự nhiên & Quy tắc nhân/chia cùng cơ số',
            'Hiểu trực quan: Nếu phép nhân là viết gọn của phép cộng lặp (2 + 2 + 2 = 2 × 3), thì LŨY THỪA là viết gọn của phép NHÂN lặp cùng một số (2 × 2 × 2 = 2³ = 8)! Còn vì sao a⁰ = 1 (với a ≠ 0)? Hãy nhìn quy luật chia cho 2: 2³ = 8 → 2² = 4 → 2¹ = 2 → chia thêm 2 nữa được 2⁰ = 1!\n'
            '• Định nghĩa: aⁿ = a × a × ... × a (n thừa số a). Quy ước: a¹ = a và a⁰ = 1 (a ≠ 0).\n'
            'Công thức cùng cơ số:\n'
            '• Nhân cùng cơ số: aᵐ × aⁿ = aᵐ⁺ⁿ (giữ nguyên cơ số, CỘNG số mũ).\n'
            '• Chia cùng cơ số (a ≠ 0, m ≥ n): aᵐ : aⁿ = aᵐ⁻ⁿ (giữ nguyên cơ số, TRỪ số mũ).\n'
            'Vận dụng: Tính nhanh biểu thức lũy thừa, rút gọn tích/thương lũy thừa và đọc các số rất lớn trong khoa học.',
            'Ví dụ: Tính 3³ và viết gọn 2⁵ × 2³ : 2⁶.\n'
            'Bước 1: 3³ = 3 × 3 × 3 = 9 × 3 = 27.\n'
            'Bước 2: 2⁵ × 2³ : 2⁶ = 2⁵⁺³⁻⁶ = 2² = 4.\n'
            'Kiểm tra: 32 × 8 : 64 = 256 : 64 = 4 (đúng).',
            'Sai: Tính 2³ = 2 × 3 = 6, tính 2⁰ = 0, hoặc nhân luôn cơ số (2³ × 2⁴ = 4⁷).\n'
            'Đúng: 2³ = 2 × 2 × 2 = 8; mọi số khác 0 mũ 0 đều bằng 1; nhân/chia cùng cơ số phải GIỮ NGUYÊN cơ số.'
        ),
        (
            'Thứ tự thực hiện phép tính có lũy thừa và ba loại ngoặc',
            'Hiểu trực quan: Lũy thừa có “quyền ưu tiên cao nhất” so với nhân/chia và cộng/trừ — giống như khách VIP đi trước! Nếu có nhiều lớp ngoặc lồng nhau thì bóc từng lớp từ trong ra ngoài: ( ) → [ ] → { }.\n'
            'Khi không có dấu ngoặc: Lũy thừa → Nhân và chia (trái sang phải) → Cộng và trừ.\n'
            '• Mẹo trình bày sạch: Mỗi dòng chỉ thu gọn 1 lớp phép tính, giữ nguyên phần còn lại để không bao giờ quên dấu hay nhân nhầm.\n'
            'Vận dụng: Tính chính xác mọi biểu thức hỗn hợp có lũy thừa, phép nhân và ngoặc ở Toán 6.',
            'Ví dụ: Tính 120 − [50 − (7 − 3)² × 2].\n'
            'Bước 1 (ngoặc tròn): 7 − 3 = 4.\n'
            'Bước 2 (lũy thừa trước phép nhân): 4² = 16.\n'
            'Bước 3 (nhân trước trừ): 16 × 2 = 32.\n'
            'Bước 4 (ngoặc vuông): 50 − 32 = 18.\n'
            'Bước 5 (ngoài ngoặc): 120 − 18 = 102.',
            'Sai: Tính 50 − 16 = 34 trước rồi mới nhân 2, hoặc tính 2² + 3 × 5 thành (4 + 3) × 5 = 35.\n'
            'Đúng: Lũy thừa trước → Nhân/chia trước → Cộng/trừ sau (4 + 15 = 19).'
        ),
        (
            'Tìm số mũ, So sánh & Đếm giá trị n trong bất đẳng thức lũy thừa',
            'Hiểu trực quan: Với cơ số lớn hơn 1, tăng số mũ thì giá trị lũy thừa cũng tăng. Thử nhân đôi liên tiếp từ 1.\n2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32, 2⁶ = 64.\nDùng bảng này để kiểm tra từng số mũ.\n'
            '• Tìm số mũ (ví dụ 2ⁿ = 32): Đưa hai vế về CÙNG CƠ SỐ (32 = 2⁵ ⇒ n = 5).\n'
            '• Tìm cơ số (ví dụ (x − 1)³ = 27): Đưa hai vế về CÙNG SỐ MŨ (27 = 3³ ⇒ x − 1 = 3 ⇒ x = 4).\n'
            '• Đếm số nguyên n ≥ 0 thỏa mãn 2ⁿ < M: Liệt kê bảng bắt đầu từ n = 0 (NHỚ 2⁰ = 1!) và dừng ngay trước mốc đạt M.\n'
            'Vận dụng: Giải bài tìm số mũ, tìm x có lũy thừa và đếm số giá trị thỏa điều kiện lũy thừa.',
            'Ví dụ: Có bao nhiêu số nguyên không âm n (từ 0 đến 8) để 2ⁿ < 32?\n'
            'Bước 1: Lập bảng bắt đầu từ n = 0: 2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32.\n'
            'Bước 2: Cần 2ⁿ < 32 (nhỏ hơn hẳn 32) nên nhận n ∈ {0; 1; 2; 3; 4} (loại n = 5 vì 32 không nhỏ hơn 32).\n'
            'Bước 3: Đếm được 5 giá trị n.',
            'Sai: Bắt đầu đếm từ n = 1 (bỏ quên n = 0 vì quên 2⁰ = 1), hoặc nhân 2 × 3ˣ thành 6ˣ.\n'
            'Đúng: Với “n nguyên không âm” luôn kiểm tra cả n = 0; muốn giải 2 × 3ˣ = 54 phải chia 2 trước (3ˣ = 27 = 3³ ⇒ x = 3).'
        ),
    ],
    'G06T03': [
        (
            'Quan hệ chia hết & Dấu hiệu chia hết cho 2, 3, 5, 9',
            'Hiểu trực quan: Dấu hiệu chia hết giúp em “nhìn xuyên” một số rất lớn mà không cần đặt phép chia! Chữ số tận cùng quyết định chia hết cho 2 và 5 (vì 10 chia hết cho cả 2 và 5), còn TỔNG CÁC CHỮ SỐ quyết định chia hết cho 3 và 9.\n'
            '• Chia hết cho 2: tận cùng là 0, 2, 4, 6, 8 (số chẵn).\n'
            '• Chia hết cho 5: tận cùng là 0 hoặc 5 (chia hết cho cả 2 và 5 thì tận cùng phải là 0).\n'
            '• Chia hết cho 3 (hoặc 9): TỔNG các chữ số chia hết cho 3 (hoặc 9).\n'
            '• Tính chất chia hết của tổng: Mọi số hạng chia hết cho m ⇒ tổng chia hết cho m. Nếu có ĐÚNG MỘT số hạng không chia hết cho m ⇒ tổng không chia hết cho m.\n'
            'Vận dụng: Tìm chữ số ẩn, sàng nhanh hợp số và kiểm tra nhanh tính chia hết của biểu thức lớn.',
            'Ví dụ: Số 4a5 có hàng trăm là 4, hàng chục là a và hàng đơn vị là 5. Chữ số a nhận những giá trị nào để số đó chia hết cho cả 5 và 9?\n'
            'Bước 1: Tận cùng là 5 nên 4a5 luôn chia hết cho 5.\n'
            'Bước 2: Tổng các chữ số = 4 + a + 5 = 9 + a. Để chia hết cho 9 (với a từ 0 đến 9), ta có a = 0 hoặc a = 9.\n'
            'Kết luận: Có hai số thỏa mãn là 405 và 495.',
            'Sai: Quên chữ số a = 0, hoặc tưởng số chia hết cho 3 thì cũng chia hết cho 9 (ví dụ 15 chia hết cho 3 nhưng không chia hết cho 9).\n'
            'Đúng: Mọi số chia hết cho 9 đều chia hết cho 3, nhưng chiều ngược lại KHÔNG đúng!'
        ),
        (
            'Số nguyên tố, Hợp số & Vì sao 1 không phải số nguyên tố',
            'Hiểu trực quan: Số nguyên tố giống như “những viên gạch cơ bản” không thể tách thành tích của hai số bé hơn (như 2, 3, 5, 7, 11, 13...). Mọi hợp số đều được lắp ghép từ những viên gạch nguyên tố này!\n'
            '• Số nguyên tố: số tự nhiên LỚN HƠN 1, chỉ có ĐÚNG HAI ước là 1 và chính nó.\n'
            '• Hợp số: số tự nhiên lớn hơn 1, có nhiều hơn hai ước.\n'
            '• Vì sao 0 và 1 không phải số nguyên tố cũng không phải hợp số? Vì 1 chỉ có DUY NHẤT 1 ước (là 1), không đủ 2 ước phân biệt!\n'
            'Mẹo kiểm tra số nhỏ n có nguyên tố không: Chia thử lần lượt cho các số nguyên tố 2, 3, 5, 7... cho đến khi p × p > n. Nếu không chia hết cho số nào thì n là số nguyên tố!\n'
            'Ghi nhớ: Số 2 là số nguyên tố CHẴN duy nhất (và là số nguyên tố nhỏ nhất).\n'
            'Vận dụng: Sàng số nguyên tố trong một khoảng ngắn và giải bài toán phản ví dụ về số nguyên tố.',
            'Ví dụ: Kiểm tra xem 53 và 57 có phải số nguyên tố không.\n'
            'Bước 1: Với 57, tổng chữ số 5 + 7 = 12 chia hết cho 3 (57 = 3 × 19) → 57 là hợp số.\n'
            'Bước 2: Với 53, chỉ cần thử các số nguyên tố p sao cho p² ≤ 53, tức 2, 3, 5, 7 (vì 11² = 121 > 53). 53 không chia hết cho 2, 3, 5, 7 → 53 là số nguyên tố.',
            'Sai: Nhầm số 1 là số nguyên tố, hoặc tưởng mọi số lẻ đều là số nguyên tố (quên 9 = 3×3, 21 = 3×7, 49 = 7×7, 51 = 3×17).\n'
            'Đúng: Luôn kiểm tra chia hết cho 3 (tổng chữ số) và 7 trước khi kết luận một số lẻ là nguyên tố.'
        ),
        (
            'Phân tích thừa số nguyên tố & Công thức đếm số ước',
            'Hiểu trực quan: Phân tích một số ra thừa số nguyên tố giống như “tháo rời” số đó thành các viên gạch nguyên tố (2, 3, 5, 7...) nhân với nhau. Từ dạng phân tích này, ta đếm được ngay số ước mà không sợ liệt kê sót!\n'
            '• Cách chia cột dọc: Chia dần cho các số nguyên tố từ nhỏ đến lớn (2 → 3 → 5 → 7...) đến khi thương bằng 1, rồi viết gọn bằng lũy thừa.\n'
            'Công thức đếm số ước nguyên dương: Nếu n = p₁ᵃ × p₂ᵇ × ... thì số ước nguyên dương của n bằng (a + 1) × (b + 1) × ...\n'
            '• Vì sao cộng 1 vào mỗi số mũ? Hãy xét 12 = 2² × 3¹.\n• Số mũ của 2 được chọn từ 0, 1, 2. Có 3 cách vì tính cả số 0.\n• Số mũ của 3 được chọn từ 0, 1. Có 2 cách.\n• Ghép lại có 3 × 2 = 6 ước. Đó là 1, 2, 3, 4, 6, 12.\n'
            'Vận dụng: Bước nền tảng bắt buộc để tìm ƯCLN, BCNN và đếm nhanh số ước của một số lớn.',
            'Ví dụ: Phân tích 72 ra thừa số nguyên tố và đếm số ước nguyên dương của 72.\n'
            'Bước 1: 72 : 2 = 36 → : 2 = 18 → : 2 = 9 → : 3 = 3 → : 3 = 1 ⇒ 72 = 2³ × 3².\n'
            'Bước 2: Số ước nguyên dương = (3 + 1) × (2 + 1) = 4 × 3 = 12 (ước).',
            'Sai: Để thừa số chưa nguyên tố trong kết quả (viết 72 = 8 × 9 hay 12 = 4 × 3), hoặc quên cộng 1 vào số mũ khi đếm số ước.\n'
            'Đúng: Mọi cơ số cuối cùng phải là số nguyên tố (2, 3, 5, 7...); công thức số ước là tích các (số mũ + 1).'
        ),
    ],
    'G06T04': [
        (
            'Cách tìm ƯCLN bằng phân tích thừa số nguyên tố',
            'Hiểu trực quan: Ước chung lớn nhất (ƯCLN) là “khối chia chung lớn nhất” để chia đều cả hai số mà không dư. Muốn chia hết đồng thời cả hai số, ta chỉ được lấy những viên gạch nguyên tố có mặt ở CẢ HAI số và lấy số lượng ít hơn (mũ NHỎ nhất) để số nào cũng đủ chia!\n'
            'Quy tắc 3 bước tìm ƯCLN(a, b):\n'
            '• Bước 1: Phân tích mỗi số ra thừa số nguyên tố.\n'
            '• Bước 2: Chọn ra các thừa số nguyên tố CHUNG.\n'
            '• Bước 3: Lập tích các thừa số chung đó, mỗi thừa số lấy với số mũ NHỎ NHẤT.\n'
            '• Nếu hai số không có thừa số nguyên tố chung nào thì ƯCLN = 1 (gọi là hai số nguyên tố cùng nhau).\n'
            'Vận dụng: Rút gọn phân số về tối giản chỉ trong 1 bước và giải bài chia đều quà/nhóm nhiều nhất không dư.',
            'Ví dụ: Tìm ước chung lớn nhất (ƯCLN) của 24 và 36.\n'
            'Bước 1: 24 = 2³ × 3¹ và 36 = 2² × 3².\n'
            'Bước 2: Thừa số nguyên tố chung là 2 và 3.\n'
            'Bước 3: Lấy mũ nhỏ nhất: 2² và 3¹ ⇒ ƯCLN(24, 36) = 2² × 3 = 4 × 3 = 12.\n'
            'Kiểm tra: 24 : 12 = 2; 36 : 12 = 3 (đều chia hết và 2, 3 nguyên tố cùng nhau — đúng!).',
            'Sai: Lấy nhầm số mũ LỚN nhất (2³ × 3² = 72 — đó là BCNN, không phải ƯCLN!).\n'
            'Đúng: ƯCLN luôn NHỎ HƠN HOẶC BẰNG hai số ban đầu → chỉ lấy thừa số CHUNG với số mũ NHỎ NHẤT.'
        ),
        (
            'Cách tìm BCNN & Tính chất Tích hai số = ƯCLN × BCNN',
            'Hiểu trực quan: Bội chung nhỏ nhất (BCNN) là số dương nhỏ nhất cùng chia hết cho cả a và b. Muốn chứa trọn cả a lẫn b, ta phải lấy TẤT CẢ các loại gạch nguyên tố (chung và riêng), mỗi loại lấy số lượng nhiều nhất (mũ LỚN nhất)!\n'
            'Quy tắc 3 bước tìm BCNN(a, b):\n'
            '• Bước 1: Phân tích mỗi số ra thừa số nguyên tố.\n'
            '• Bước 2: Chọn tất cả thừa số nguyên tố CHUNG VÀ RIÊNG.\n'
            '• Bước 3: Lập tích các thừa số đó, mỗi thừa số lấy với số mũ LỚN NHẤT.\n'
            'Mối liên hệ giữa ƯCLN và BCNN: Với mọi cặp số nguyên dương a, b, ta luôn có: a × b = ƯCLN(a, b) × BCNN(a, b).\n'
            'Vận dụng: Tìm mẫu số chung nhỏ nhất khi quy đồng phân số, tìm lần trùng chu kỳ và tìm số còn lại khi biết ƯCLN, BCNN.',
            'Ví dụ 1 (Tìm BCNN): 12 = 2² × 3 và 18 = 2 × 3² → Chọn 2² và 3² ⇒ BCNN(12, 18) = 4 × 9 = 36.\n'
            'Ví dụ 2 (Dùng tính chất tích): Biết ƯCLN(a, b) = 6, BCNN(a, b) = 72 và a = 18. Tìm b.\n'
            '• Từ a × b = ƯCLN × BCNN ⇒ 18 × b = 6 × 72 = 432 ⇒ b = 432 : 18 = 24.\n'
            '• Kiểm tra: ƯCLN(18, 24) = 6, BCNN(18, 24) = 72 (đúng).',
            'Sai: Nhân luôn a × b làm BCNN mà quên chia cho ƯCLN (lấy 12 × 18 = 216 thay vì 36!).\n'
            'Đúng: Luôn phân tích thừa số nguyên tố hoặc lấy (a × b) : ƯCLN(a, b) để tìm BCNN.'
        ),
        (
            'Phân biệt bài toán thực tế dùng ƯCLN hay BCNN',
            'Hiểu trực quan: Số nào phải chia hết cho số nào? Hãy thử đặt tên cho số cần tìm rồi viết một phép chia.\n'
            '• Chia quà thành các phần giống nhau và dùng hết mọi thứ. Số bút và số vở đều phải chia hết cho số phần. Muốn chia được nhiều phần nhất, em tìm ước chung lớn nhất (ƯCLN).\n'
            '• Hai đèn vừa cùng chớp. Khoảng chờ giữa hai lần chớp liên tiếp của một đèn gọi là chu kỳ của đèn đó. Để hai đèn lại cùng chớp, số giây chờ phải chia hết cho cả hai chu kỳ. Muốn tìm thời gian chờ ngắn nhất, em tìm bội chung nhỏ nhất (BCNN).\n'
            'Vận dụng: Thử với 4 và 8. ƯCLN là 4 vì cả hai số đều chia hết cho 4. BCNN là 8 vì 8 chia hết cho cả 4 và 8. Kết quả có thể bằng một số đã cho.',
            'Ví dụ đối chiếu:\n'
            '• Bài A (Chia quà): Có 24 bút và 36 vở, chia đều vào nhiều nhất mấy phần? → Cả 24 và 36 đều phải chia hết cho số phần. Ta cần ước chung lớn nhất → dùng ƯCLN(24, 36) = 12 phần.\n'
            '• Bài B (Chu kỳ): Hai đèn cùng chớp lúc 0 giây. Đèn thứ nhất cứ 15 giây chớp một lần. Đèn thứ hai cứ 20 giây chớp một lần. Sau ít nhất mấy giây lại cùng chớp? → Đèn thứ nhất chớp ở giây 15, 30, 45, 60. Đèn thứ hai chớp ở giây 20, 40, 60. Mốc chung đầu tiên sau khi bật là giây 60. Vậy BCNN(15, 20) = 60.',
            'Sai: Thấy “nhiều nhất” nên chọn bội chung lớn nhất. Các bội chung dương còn tăng mãi, nên không có bội chung lớn nhất.\n'
            'Đúng: Kiểm tra bằng phép chia. Với 12 phần quà, mỗi phần có 24 : 12 = 2 bút và 36 : 12 = 3 vở. Sau 60 giây, hai đèn đã đi hết 60 : 15 = 4 và 60 : 20 = 3 chu kỳ.'
        ),
    ],
    'G06T05': [
        (
            'Tập hợp số nguyên Z & Biểu diễn trên trục số',
            'Hiểu trực quan: Hãy tưởng tượng nhiệt kế mùa đông (0°C là mốc đóng băng, dưới 0°C là −1°C, −2°C, −5°C...) hoặc tầng hầm tòa nhà (tầng trệt là 0, hầm B1 là −1, hầm B2 là −2). Tập hợp số nguyên Z gồm số nguyên âm, số 0 và số nguyên dương!\n'
            '• Ký hiệu: Z = {..., −3; −2; −1; 0; 1; 2; 3; ...}.\n'
            'Quy tắc trên trục số nằm ngang: Số nằm BÊN PHẢI luôn LỚN HƠN số nằm BÊN TRÁI!\n'
            '• Mọi số nguyên âm đều nhỏ hơn 0 và nhỏ hơn mọi số nguyên dương.\n'
            '• Giữa hai số nguyên âm, số nào có phần số tự nhiên LỚN hơn lại nằm xa về bên trái hơn nên NHỎ hơn (ví dụ −7 < −3 vì −7°C lạnh hơn −3°C).\n'
            'Vận dụng: So sánh nhiệt độ, độ cao/độ sâu dưới mực nước biển và sắp xếp dãy số nguyên.',
            'Ví dụ: Sắp xếp −8, 3, −2, 0, −5 theo thứ tự tăng dần.\n'
            'Bước 1: Các số âm đứng trước 0; so phần số tự nhiên: 8 > 5 > 2 nên đảo chiều thành −8 < −5 < −2.\n'
            'Bước 2: Ghép 0 và số dương: −8 < −5 < −2 < 0 < 3.',
            'Sai: Nghĩ −8 > −2 vì thấy 8 > 2.\n'
            'Đúng: Nghĩ ngay tới nhiệt kế: −8°C lạnh hơn −2°C nên −8 < −2 (nằm bên trái −2 trên trục số).'
        ),
        (
            'Số đối, Giá trị tuyệt đối & Khoảng cách hai điểm trên trục số',
            'Hiểu trực quan: Giá trị tuyệt đối |a| chính là KHOẢNG CÁCH (số bước chân) từ điểm a đến vạch 0 trên trục số — vì khoảng cách không bao giờ âm nên |a| luôn ≥ 0! Ví dụ cả −5 và +5 đều cách vạch 0 đúng 5 bước.\n'
            '• Hai số đối nhau (như 5 và −5): nằm ở hai phía của 0, cách đều 0 và có tổng bằng 0.\n'
            '• Phương trình |x| = k (với k > 0): luôn có ĐÚNG HAI số nguyên thỏa mãn là x = k và x = −k.\n'
            'Công thức Khoảng cách giữa hai điểm a và b trên trục số:\n'
            '• Nếu a âm, b dương (nằm hai phía của 0): Khoảng cách = |a| + |b| (đi từ a về 0 rồi đi tiếp từ 0 tới b).\n'
            '• Tổng quát: Khoảng cách = Số lớn − Số bé (luôn dương).\n'
            'Vận dụng: Tính độ chênh lệch nhiệt độ âm–dương, độ dài đoạn thẳng trên trục số và tìm số nguyên theo |x|.',
            'Ví dụ 1: Tính |−9| và tìm các số nguyên x thỏa |x| = 9.\n'
            '• |−9| = 9 (cách 0 đúng 9 đơn vị). Có 2 số nguyên thỏa |x| = 9 là x = −9 và x = 9.\n'
            'Ví dụ 2: Tính khoảng cách từ điểm −6 đến điểm 4 trên trục số.\n'
            '• Từ −6 tới 0 là 6 đơn vị; từ 0 tới 4 là 4 đơn vị → Tổng khoảng cách = 6 + 4 = 10 (đơn vị). (Kiểm tra: 4 − (−6) = 10.)',
            'Sai: Tính khoảng cách từ −6 đến 4 là 6 − 4 = 2 (quên rằng hai điểm nằm ở HAI PHÍA của 0!), hoặc chỉ kể 1 nghiệm x = 9 khi giải |x| = 9.\n'
            'Đúng: Hai điểm trái dấu nằm hai bên gốc 0 nên CỘNG hai khoảng cách tới 0; phương trình |x| = k (k > 0) luôn có 2 giá trị đối nhau.'
        ),
        (
            'Đếm số nguyên trong khoảng, |x| < k & Điểm gần đầu mút hơn',
            'Hiểu trực quan: Trên trục số, các số nguyên đứng cách nhau đều 1 đơn vị như các bậc thang. Để đếm không bao giờ sót số 0 hay nhầm biên, em hãy hình dung rõ hai mốc biên trước khi đếm!\n'
            '• Dạng 1 (Đếm số nguyên thỏa |x| < k, với k nguyên dương): |x| < k nghĩa là x cách 0 ÍT HƠN k bước, tức −k < x < k (KHÔNG lấy −k và k). Các số nguyên chạy từ −(k − 1) đến (k − 1) → có đúng 2k − 1 số (gồm k−1 số âm, số 0 và k−1 số dương).\n'
            '• Dạng 2 (Tìm điểm nằm giữa A và B mà gần B hơn A): Tìm trung điểm M = (A + B) : 2 (điểm cách đều A và B). Mọi điểm nằm về phía B (bên phải M nếu A < B) và đứng trước B đều gần B hơn A!\n'
            'Vận dụng: Giải chuẩn xác các câu thử thách đếm số nguyên trên trục số và điều kiện khoảng cách.',
            'Ví dụ 1: Có bao nhiêu số nguyên x thỏa mãn |x| < 3?\n'
            '• Các số cách 0 ít hơn 3 đơn vị là: −2; −1; 0; 1; 2 → Đếm được 5 số (không lấy −3 và 3).\n'
            'Ví dụ 2: Trên trục số, A ở −2 và B ở 6. Có mấy điểm nguyên nằm giữa A, B và gần B hơn A?\n'
            '• Trung điểm M = (−2 + 6) : 2 = 2. Các điểm nguyên nằm giữa 2 và 6 là: 3, 4, 5 → có 3 điểm.',
            'Sai: Quên đếm số 0 trong khoảng từ −2 đến 2, hoặc đếm luôn cả điểm trung điểm M (M cách đều A và B, không gần B hơn!).\n'
            'Đúng: Luôn liệt kê rõ danh sách khi khoảng nhỏ và kiểm kỹ điều kiện “nhỏ hơn hẳn (<)” so với “nhỏ hơn hoặc bằng (≤)”.'
        ),
    ],
    'G06T06': [
        (
            'Cộng và trừ hai số nguyên',
            'Hiểu trực quan: Hãy coi số DƯƠNG là “tiền có” (hoặc bước đi sang phải) và số ÂM là “tiền nợ” (hoặc bước đi sang trái)! Nợ 5 nghìn + nợ thêm 3 nghìn = nợ 8 nghìn (−8). Nợ 7 nghìn nhưng có 3 nghìn trả bớt = vẫn còn nợ 4 nghìn (−4)!\n'
            'Công thức:\n'
            '• Cộng cùng dấu: Cộng hai phần số tự nhiên rồi giữ nguyên dấu chung.\n'
            '• Cộng khác dấu: So khoảng cách của mỗi số đến 0. Lấy khoảng cách lớn trừ khoảng cách nhỏ và giữ dấu của số xa 0 hơn. Nếu hai số cách đều 0 thì tổng bằng 0.\n'
            '• Phép trừ số nguyên: Đổi thành cộng với số đối: a − b = a + (−b); đặc biệt trừ đi số âm thành CỘNG: a − (−b) = a + b!\n'
            'Vận dụng: Tính thay đổi nhiệt độ, độ cao/sâu và cộng trừ nhanh mọi số nguyên.',
            'Ví dụ: Tính −9 + 4 và 5 − (−7).\n'
            'Bước 1: −9 + 4 là hai số trái dấu: lấy 9 − 4 = 5; vì −9 xa 0 hơn 4 nên tổng là −5.\n'
            'Bước 2: 5 − (−7) = 5 + 7 = 12 (trừ đi số âm thành cộng).\n'
            'Ví dụ thực tế: Nhiệt độ −3°C tăng thêm 8°C → (−3) + 8 = +5°C.',
            'Sai: Tính −9 + 4 = −13 (cộng hai phần số thay vì trừ!) hoặc tính 5 − (−7) = −2.\n'
            'Đúng: Khi cộng hai số trái dấu, hãy so khoảng cách tới 0. Khi trừ một số âm, hai dấu trừ cạnh nhau “− (−b)” biến thành dấu cộng “+ b”.'
        ),
        (
            'Quy tắc dấu ngoặc & Tìm x bằng Chuyển vế đổi dấu',
            'Hiểu trực quan: Dấu “+” đứng trước ngoặc giống như “cửa kính trong suốt” (mở ngoặc mọi dấu bên trong giữ nguyên). Dấu “−” đứng trước ngoặc giống như “gương đảo ngược” (mở ngoặc phải ĐỔI DẤU tất cả mọi số hạng bên trong)!\n'
            '• Bỏ ngoặc có dấu “−” đằng trước: −(a − b + c) = −a + b − c.\n'
            'Chuyển vế khi tìm x: Khi chuyển một số hạng từ vế này sang vế kia của dấu “=”, BẮT BUỘC phải ĐỔI DẤU số hạng đó (“+” thành “−”, “−” thành “+”)!\n'
            '• Mẹo kiểm tra 100% đúng: Tìm ra x xong, thay ngay vào phương trình ban đầu xem vế trái có bằng vế phải không.\n'
            'Vận dụng: Rút gọn nhanh tổng đại số nhiều ngoặc và giải mọi bài tìm số nguyên x.',
            'Ví dụ 1 (Tìm x chuyển vế): Tìm số nguyên x biết x − 5 = −12.\n'
            '• Bước 1: Chuyển −5 từ vế trái sang vế phải và đổi dấu thành +5: x = −12 + 5.\n'
            '• Bước 2: Tính −12 + 5 = −7.\n'
            '• Kiểm tra lại: (−7) − 5 = −12 (đúng!).\n'
            'Ví dụ 2 (Bỏ ngoặc): 15 − (15 − 8) = 15 − 15 + 8 = 8.',
            'Sai: Chỉ đổi dấu số hạng đầu tiên khi bỏ ngoặc trừ (viết 15 − (15 − 8) = 15 − 15 − 8 = −8!), hoặc chuyển −5 sang vế phải vẫn giữ nguyên −5.\n'
            'Đúng: Dấu trừ trước ngoặc đổi dấu TẤT CẢ các số hạng bên trong; chuyển vế luôn đi kèm ĐỔI DẤU.'
        ),
        (
            'Nhân, chia số nguyên & Quy tắc dấu',
            'Hiểu trực quan: Nhân với số âm giống như “quay ngược hướng”. Quay ngược 1 lần (dương × âm) ra hướng âm; quay ngược 2 lần (âm × âm) lại quay về hướng dương!\n'
            'Quy tắc về dấu (dùng chung cho cả NHÂN và CHIA):\n'
            '• CÙNG DẤU → Kết quả DƯƠNG: (+) × (+) = (+); (−) × (−) = (+).\n'
            '• KHÁC DẤU → Kết quả ÂM: (+) × (−) = (−); (−) × (+) = (−).\n'
            '• Tích nhiều thừa số (khác 0): Đếm số thừa số ÂM — số thừa số âm CHẴN thì tích dương, LẺ thì tích âm!\n'
            'Vận dụng: Tính giá trị biểu thức, lũy thừa số nguyên âm và tìm x trong phép nhân/chia số nguyên.',
            'Ví dụ: Tính (−4) × (−6) và (−3) × 5 × (−2).\n'
            'Bước 1: (−4) × (−6) cùng dấu âm → kết quả dương: +(4 × 6) = 24.\n'
            'Bước 2: (−3) × 5 × (−2) có 2 thừa số âm (chẵn) → dương: 3 × 5 × 2 = 30.',
            'Sai: Tưởng (−4) × (−6) = −24 (nhầm với quy tắc cộng hai số âm!).\n'
            'Đúng: Cộng hai số âm mới ra âm (−4 + (−6) = −10); còn NHÂN / CHIA hai số âm luôn ra DƯƠNG (+24).'
        ),
    ],
    'G06T07': [
        (
            'Phân số với tử và mẫu là số nguyên & So sánh',
            'Hiểu trực quan: Lên lớp 6, tử số và mẫu số được phép là SỐ NGUYÊN ÂM (nhưng mẫu số vẫn luôn khác 0!). Để đỡ nhầm dấu, quy tắc tiện nhất là luôn đẩy dấu trừ lên tử số (ví dụ 3/(−4) = −3/4) sao cho mọi mẫu số đều DƯƠNG!\n'
            '• Phân số bằng nhau: a/b = c/d khi và chỉ khi tích chéo bằng nhau: a × d = b × c (vì quy đồng mẫu b×d thì hai tử đúng là a×d và b×c!).\n'
            '• So sánh hai phân số: Đưa về MẪU DƯƠNG chung rồi so sánh hai tử số (nhớ: với tử âm, −5 < −2 nên −5/6 < −2/6!).\n'
            'Vận dụng: Rút gọn phân số âm, tìm x qua tích chéo và so sánh phân số âm/dương.',
            'Ví dụ: So sánh −2/3 và 3/(−4).\n'
            'Bước 1: Đưa mẫu âm về mẫu dương: 3/(−4) = −3/4.\n'
            'Bước 2: Quy đồng mẫu chung 12: −2/3 = −8/12; −3/4 = −9/12.\n'
            'Bước 3: Vì −8 > −9 nên −8/12 > −9/12 ⇒ −2/3 > 3/(−4).',
            'Sai: Thấy 9 > 8 liền kết luận −9/12 > −8/12, hoặc nhân chéo khi mẫu còn âm mà không đổi chiều bất đẳng thức.\n'
            'Đúng: Luôn chuyển mọi mẫu số thành số DƯƠNG trước khi quy đồng và so sánh.'
        ),
        (
            'Cộng, trừ, nhân, chia phân số có dấu âm',
            'Hiểu trực quan: Bốn phép tính phân số lớp 6 dùng y hệt quy tắc lớp 5, chỉ ghép thêm quy tắc dấu của số nguyên cho tử số!\n'
            'Công thức:\n'
            '• Cộng/trừ: Đưa về cùng mẫu DƯƠNG, giữ nguyên mẫu rồi cộng/trừ tử số theo quy tắc số nguyên.\n'
            '• Nhân: (a/b) × (c/d) = (a × c)/(b × d) (chú ý dấu tích tử và rút gọn chéo).\n'
            '• Chia: Nhân với phân số nghịch đảo (giữ nguyên dấu của số chia: nghịch đảo của −2/5 là −5/2!).\n'
            'Vận dụng: Tính các bài thay đổi mực nước/độ cao âm–dương và biểu thức phân số lớp 6.',
            'Ví dụ: Mực nước thay đổi −2/5 m rồi tăng thêm 3/10 m. Tổng độ thay đổi là bao nhiêu?\n'
            'Bước 1: Quy đồng mẫu chung 10: −2/5 = −4/10.\n'
            'Bước 2: Cộng tử số: (−4 + 3)/10 = −1/10 (m).\n'
            'Kiểm tra: Giảm 4/10 m rồi tăng lại 3/10 m → vẫn giảm 1/10 m (−1/10 m, đúng!).',
            'Sai: Nhân chéo khi cộng phân số, hoặc quên dấu âm ở tử khi quy đồng (−1/3 viết nhầm thành 2/6).\n'
            'Đúng: Giữ chặt dấu trừ đi cùng tử số suốt quá trình quy đồng và cộng trừ.'
        ),
        (
            'Hai bài toán cơ bản, Tìm x đi ngược & Đếm cặp phân số',
            'Hiểu trực quan: Mọi bài toán phân số lớp 6 tập trung vào 3 kỹ năng thực chiến:\n'
            '• Bài toán 1 (Tìm giá trị phân số m/n của số a): Lấy a × (m/n).\n'
            '• Bài toán 2 (Tìm số a biết m/n của nó bằng b): Lấy b : (m/n) = b × (n/m).\n'
            '• Tìm x bằng cách đi ngược. Đảo từng phép tính, bắt đầu từ phép làm cuối cùng. Kết quả có thể là số âm hoặc 0.\n• Muốn tìm hai phân số cùng mẫu m và có tổng p/q, hãy đưa tổng về mẫu m nếu được.\n• Để đếm các cặp tử dương có tử thứ nhất nhỏ hơn tử thứ hai, liệt kê theo tử nhỏ tăng dần.\n'
            'Vận dụng: Giải nhanh cả bài toán thực tế, tìm x chứa phân số âm và bài đếm cặp phân số nâng cao.',
            'Ví dụ 1 (Đi ngược): Một số cộng 1/4 rồi nhân 2 được 0. Tìm số đó.\n'
            '• Bước 1 (Chia 2): 0 : 2 = 0.\n'
            '• Bước 2 (Trừ 1/4): 0 − 1/4 = −1/4.\n'
            '• Kiểm tra xuôi: (−1/4 + 1/4) × 2 = 0 × 2 = 0 (đúng!).\n'
            'Ví dụ 2 (Bài toán 2): Biết 2/5 đoạn đường dài 14 km → Cả đoạn đường = 14 : (2/5) = 14 × 5/2 = 35 km.',
            'Sai: Nghĩ không có số nào cộng 1/3 bằng 0 (quên số âm −1/3!), hoặc nhầm phép nhân với phép chia giữa Bài toán 1 và Bài toán 2.\n'
            'Đúng: Lớp 6 đã có số âm nên 0 − 1/3 = −1/3 hoàn toàn hợp lệ; biết toàn thể thì nhân, tìm toàn thể thì chia.'
        ),
    ],
    'G06T08': [
        (
            'Số thập phân âm & Các phép tính',
            'Hiểu trực quan: Số thập phân âm như −2,5 hay −0,75 giống hệt số nguyên âm nhưng nằm ở giữa các vạch nguyên trên trục số (ví dụ −2,5 nằm chính giữa −2 và −3). Quy tắc dấu y hệt số nguyên!\n'
            '• So sánh hai số thập phân âm: Số nào có phần bỏ dấu trừ LỚN hơn thì số đó NHỎ hơn (ví dụ −3,2 < −1,5).\n'
            '• Cộng, trừ, nhân, chia: Áp dụng đúng quy tắc dấu số nguyên, còn phần giá trị tính như số thập phân dương (đặt thẳng dấu phẩy khi cộng/trừ).\n'
            'Vận dụng: Tính nhiệt độ lẻ âm (−1,5°C), độ cao địa lý và tính toán biểu thức số thập phân lớp 6.',
            'Ví dụ: Tính (−3,4) + 1,9 và (−1,5) × (−0,4).\n'
            'Bước 1: (−3,4) + 1,9 khác dấu → lấy 3,4 − 1,9 = 1,5, giữ dấu âm của −3,4 ⇒ −1,5.\n'
            'Bước 2: (−1,5) × (−0,4) cùng dấu âm → kết quả dương: 1,5 × 0,4 = 0,6.',
            'Sai: Viết −3,4 > −1,9 vì thấy 3,4 > 1,9, hoặc quên tách đủ số chữ số phần thập phân khi nhân số âm.\n'
            'Đúng: Xác định DẤU của kết quả trước theo quy tắc số nguyên, rồi mới tính phần số thập phân.'
        ),
        (
            'Tỉ số, Tỉ số phần trăm & Làm tròn ước lượng',
            'Hiểu trực quan: Tỉ số phần trăm đưa mọi tỉ lệ về cùng “thước đo 100 phần” để dễ so sánh (ví dụ 20% = 20/100 = 0,20). Làm tròn giúp ước lượng nhanh độ lớn kết quả trước khi bấm/đặt tính.\n'
            'Công thức cốt lõi:\n'
            '• Tìm p% của số A: A × p : 100 (hoặc A × (p/100)).\n'
            '• Tỉ số phần trăm của a và b (cùng đơn vị): (a : b) × 100%.\n'
            '• Giảm p%: Giá mới = Giá cũ × (100 − p) : 100.\n'
            'Vận dụng: Tính tiền giảm giá, tỉ lệ hoàn thành kế hoạch và đổi nhanh giữa phân số – thập phân – phần trăm.',
            'Ví dụ: Một chiếc áo giá 240 nghìn đồng, giảm 25%. Tính giá mới.\n'
            'Bước 1: Sau khi giảm 25%, giá mới chiếm 100% − 25% = 75% giá cũ.\n'
            'Bước 2: Giá mới = 240 × 75 : 100 = 180 (nghìn đồng).',
            'Sai: Quên đổi cùng đơn vị trước khi lập tỉ số (lấy 40 cm : 2 m), hoặc viết 0,25 = 0,25%.\n'
            'Đúng: 0,25 = 25%; luôn đưa hai đại lượng về cùng đơn vị rồi mới chia.'
        ),
        (
            'Tìm giá gốc ngược, Tăng giảm liên tiếp, Thuế VAT & Lãi suất',
            'Hiểu trực quan: Khi cửa hàng giảm giá 20% rồi ghi giá bán 160 nghìn, con số 160 nghìn là 80% của giá cũ — muốn quay về giá gốc 100%, em phải CHIA cho 80% (tức chia 0,8), KHÔNG phải cộng thêm 20% của 160 nghìn!\n'
            'Công thức:\n'
            '• Tìm giá gốc ngược sau khi giảm p%: Giá gốc = Giá sau giảm : (100 − p) × 100.\n'
            '• Tăng p% rồi giảm p% trên giá vừa tăng: Giá cuối = Giá gốc × (1 + p/100) × (1 − p/100) — luôn THẤP HƠN giá gốc vì hai lần tính trên hai mốc gốc khác nhau!\n'
            '• Thuế VAT (+10%): Tiền phải trả = Giá chưa thuế × 1,10.\n'
            '• Tiền lãi ngân hàng 1 năm: Tiền lãi = Tiền gửi × Lãi suất (%/năm).\n'
            'Vận dụng: Xử lý trọn vẹn mọi bài toán giảm giá ngược, tăng–giảm % liên tiếp và tài chính thực tế Lớp 6.',
            'Ví dụ 1 (Tìm giá gốc): Sau khi giảm 20%, giá còn 280 nghìn. Giá cũ là bao nhiêu?\n'
            '• 280 nghìn ứng với 80% giá cũ ⇒ Giá cũ = 280 : 80 × 100 = 350 (nghìn).\n'
            'Ví dụ 2 (Tăng 10% rồi giảm 10%): Giá gốc 500 nghìn → tăng 10% thành 500 × 1,1 = 550 nghìn → giảm 10% trên 550 còn 550 × 0,9 = 495 nghìn.',
            'Sai: Tưởng tăng 20% rồi giảm 20% thì giá không đổi, hoặc lấy 280 × 1,2 để tìm ngược giá cũ.\n'
            'Đúng: Tìm giá gốc luôn dùng phép CHIA cho tỉ lệ phần trăm tương ứng (80% = 0,8); hai lần đổi % liên tiếp luôn tính theo mốc mới nhất.'
        ),
    ],
    'G06T09': [
        (
            'Hiểu bản chất Chu vi, Diện tích & 5 hình phẳng quen thuộc',
            'Hiểu trực quan: Hãy phân biệt thật rõ hai khái niệm bằng hình ảnh một khu vườn:\n'
            '• Chu vi (C): là độ dài HÀNG RÀO bao quanh bên ngoài khu vườn (đơn vị m, cm).\n'
            '• Diện tích (S): là phần MẶT ĐẤT bên trong để trồng cỏ hoặc lát gạch (đơn vị m², cm²).\n'
            'Công thức 5 hình phẳng cốt lõi lớp 6:\n'
            '• Hình vuông cạnh a: C = 4 × a; S = a × a.\n'
            '• Hình chữ nhật dài a, rộng b: C = (a + b) × 2; S = a × b.\n'
            '• Hình bình hành đáy a, cạnh bên b, chiều cao h: C = (a + b) × 2; S = a × h (cắt 1 tam giác ở đầu ghép sang đầu kia thành đúng hình chữ nhật a × h!).\n'
            '• Hình thoi cạnh a, hai đường chéo m, n: C = 4 × a; S = (m × n) : 2.\n'
            '• Hình thang cân đáy a, b, chiều cao h: S = (a + b) × h : 2.\n'
            'Vận dụng: Tính chính xác chu vi và diện tích mọi mảnh đất, bảng hiệu hay ô gạch trong thực tế.',
            'Ví dụ: Vườn hình bình hành có đáy 15 m, cạnh bên 10 m, chiều cao ứng với đáy là 8 m. Tính chu vi và diện tích vườn.\n'
            'Bước 1 (Chu vi = hàng rào): C = (15 + 10) × 2 = 50 (m).\n'
            'Bước 2 (Diện tích = đáy × chiều cao vuông góc): S = 15 × 8 = 120 (m²).',
            'Sai: Lấy 15 × 10 = 150 m² làm diện tích hình bình hành, hoặc quên chia 2 ở diện tích hình thoi.\n'
            'Đúng: Diện tích hình bình hành dùng CHIỀU CAO VUÔNG GÓC (không dùng cạnh bên nghiêng); diện tích hình thoi luôn chia 2.'
        ),
        (
            'Tính diện tích & chu vi hình chữ L (cắt nhỏ hoặc trừ góc khuyết)',
            'Hiểu trực quan: Khi sân có góc khuyết hình chữ L, em không cần nhớ công thức mới mà biến về hình chữ nhật quen thuộc theo 2 cách:\n'
            '• Cách 1 (Cắt hình): Chia thành 2 hình chữ nhật nhỏ không chồng nhau rồi CỘNG diện tích.\n'
            '• Cách 2 (Trừ góc khuyết — nhanh nhất): Lấy diện tích hình chữ nhật lớn đầy đủ TRỪ đi phần góc khuyết.\n'
            'Ghi nhớ về Chu vi hình khuyết 1 góc: “Đẩy” hai cạnh lõm ra sát viền ngoài — chúng khớp khít thành hình chữ nhật lớn ban đầu nên Chu vi KHÔNG HỀ GIẢM!\n'
            'Vận dụng: Tính nhanh diện tích sân vườn, mặt bằng căn phòng có góc khuyết.',
            'Ví dụ: Từ sân hình chữ nhật 12 m × 8 m, cắt đi ở một góc một hình chữ nhật 4 m × 3 m dọc theo hai cạnh sân. Tính diện tích và chu vi phần còn lại.\n'
            'Bước 1 (Diện tích): S_lớn = 12 × 8 = 96 m²; S_khuyết = 4 × 3 = 12 m² ⇒ S_còn = 96 − 12 = 84 (m²).\n'
            'Bước 2 (Chu vi): Đẩy hai cạnh lõm ra góc ngoài ⇒ Chu vi vẫn bằng (12 + 8) × 2 = 40 (m).',
            'Sai: Lấy chu vi hình lớn trừ chu vi phần khuyết (40 − 14 = 26 m là SAI!).\n'
            'Đúng: Phần khuyết làm giảm diện tích, nhưng khuyết ở góc KHÔNG làm giảm chu vi.'
        ),
        (
            'Lát gạch, Tìm kích thước từ chu vi (Tổng–Hiệu) & Diện tích lớn nhất',
            'Hiểu trực quan: Từ chu vi hình chữ nhật C = (dài + rộng) × 2, ta luôn rút ra NỬA CHU VI = dài + rộng. Khi biết tổng hai cạnh cố định, hình càng gần hình vuông thì diện tích càng lớn!\n'
            '• Dạng 1 (Lát gạch & Hàng rào): Đổi hết về cùng đơn vị (cm hoặc dm) → Số viên gạch = S_nền : S_1 viên. Làm hàng rào có cổng thì nhớ trừ chiều rộng cổng.\n'
            '• Dạng 2 (Biết chu vi và hiệu dài – rộng): Tìm nửa chu vi (tổng) = C : 2 → dùng Tổng – Hiệu tìm dài và rộng → nhân lại ra diện tích!\n'
            '• Nếu nửa chu vi cố định, tổng chiều rộng và chiều dài không đổi.\n• Liệt kê các cặp số nguyên dương có tổng đó và chiều rộng nhỏ hơn chiều dài.\n• Cặp gần nhau nhất cho diện tích lớn nhất. Không chọn hai số bằng nhau nếu đề yêu cầu dài hơn rộng.\n'
            'Vận dụng: Giải quyết trọn vẹn các bài lát gạch thực tế, tìm diện tích từ chu vi và bài tối ưu diện tích.',
            'Ví dụ 1 (Tổng – Hiệu): Hình chữ nhật có chu vi 28 cm, chiều dài hơn chiều rộng 4 cm. Tính diện tích hình chữ nhật.\n'
            '• Nửa chu vi = 28 : 2 = 14 cm → Dài = (14 + 4) : 2 = 9 cm; Rộng = 9 − 4 = 5 cm → S = 9 × 5 = 45 (cm²).\n'
            'Ví dụ 2 (Diện tích lớn nhất): Nửa chu vi bằng 10 (dài > rộng nguyên dương) → Các cặp (1,9)=9; (2,8)=16; (3,7)=21; (4,6)=24 (loại 5,5 vì dài > rộng) → Lớn nhất là 24.',
            'Sai: Dùng luôn cả chu vi làm tổng hai cạnh (quên chia 2 tìm nửa chu vi!), hoặc chọn trường hợp hai cạnh bằng nhau khi đề ghi rõ “dài hơn rộng”.\n'
            'Đúng: Luôn chia 2 chu vi để ra tổng (dài + rộng); đọc kỹ xem hai cạnh có được phép bằng nhau hay phải dài > rộng.'
        ),
    ],
    'G06T10': [
        (
            'Hình có trục đối xứng',
            'Hiểu trực quan: Hãy tưởng tượng em cắt hình ra từ tờ giấy rồi GẤP ĐÔI theo một đường thẳng d. Nếu hai nửa chồng khít lên nhau từng mép một thì d chính là TRỤC ĐỐI XỨNG!\n'
            'Bảng số trục đối xứng cốt lõi cần thuộc:\n'
            '• Hình chữ nhật (không phải hình vuông): 2 trục (hai đường qua trung điểm cạnh đối — đường chéo KHÔNG phải trục!).\n'
            '• Hình thoi (không phải hình vuông): 2 trục (hai đường chéo).\n'
            '• Hình vuông: 4 trục (2 đường qua trung điểm cạnh + 2 đường chéo).\n'
            '• Tam giác đều: 3 trục; Hình thang cân: 1 trục; Hình tròn: vô số trục; Hình bình hành thường: 0 trục!\n'
            'Vận dụng: Đếm nhanh số trục đối xứng của hình học phẳng và kiểm tra bằng cách gấp giấy trong đầu.',
            'Ví dụ: Hình chữ nhật dài 10 cm, rộng 6 cm có mấy trục đối xứng?\n'
            'Bước 1: Gấp theo hai đường nối trung điểm hai cặp cạnh đối → chồng khít (2 trục).\n'
            'Bước 2: Gấp theo đường chéo → vì 10 ≠ 6 nên hai góc không khớp nhau (loại).\n'
            'Kết luận: Có đúng 2 trục đối xứng.',
            'Sai: Đếm cả 2 đường chéo của hình chữ nhật thành 4 trục, hoặc tưởng hình bình hành có trục đối xứng.\n'
            'Đúng: Chỉ hình vuông (4 cạnh bằng nhau, 4 góc vuông) mới có 4 trục; hình chữ nhật thường chỉ có 2 trục.'
        ),
        (
            'Hình có tâm đối xứng & Ảnh đối xứng qua tâm O trên lưới ô vuông',
            'Hiểu trực quan: Cắm một chiếc ghim tại tâm O rồi QUAY HÌNH ĐÚNG NỬA VÒNG (180°). Nếu hình quay xong chồng khít vào vị trí cũ thì O là TÂM ĐỐI XỨNG! Khi quay nửa vòng quanh tâm O(0; 0) trên giấy kẻ ô, điểm đi “sang phải a ô, lên trên b ô” (a; b) sẽ quay thành “sang trái a ô, xuống dưới b ô” (−a; −b)!\n'
            '• Các hình CÓ tâm đối xứng: Đoạn thẳng, hình bình hành, hình chữ nhật, hình thoi, hình vuông, lục giác đều, hình tròn.\n'
            '• Các hình KHÔNG có tâm đối xứng (dù có trục đối xứng!): Tam giác đều, hình thang cân.\n'
            'Công thức ảnh đối xứng trên lưới ô vuông tâm O(0; 0): Vì O là trung điểm nối hai điểm đối xứng nên điểm (a; b) có ảnh đối xứng qua O là (−a; −b) (đổi dấu cả hai số!).\n'
            'Vận dụng: Phân biệt ngay hình có tâm/không có tâm và xác định vị trí điểm đối xứng qua tâm O.',
            'Ví dụ 1: Tam giác đều có tâm đối xứng không?\n'
            '• Quay tam giác đều 180° quanh tâm thì đỉnh nhọn hướng lên trên bị chúc xuống dưới, không trùng hình cũ → KHÔNG có tâm đối xứng.\n'
            'Ví dụ 2 (Lưới ô vuông tâm O): Ảnh đối xứng của điểm (3; 4) qua tâm O(0; 0) là (−3; −4) vì trung bình của 3 và −3 là 0, của 4 và −4 là 0.',
            'Sai: Nghĩ hình có trục đối xứng (như tam giác đều) thì chắc chắn có tâm đối xứng, hoặc chỉ đổi dấu một số khi lấy đối xứng qua O(0; 0).\n'
            'Đúng: Tam giác đều có 3 trục nhưng 0 tâm đối xứng; quay 180° quanh O(0; 0) đảo ngược cả hai chiều ngang và dọc → đổi dấu cả hai số.'
        ),
        (
            'Phân biệt Trục – Tâm đối xứng trong thực tế & Chữ cái',
            'Hiểu trực quan: Một hình có thể chỉ có trục (cánh bướm, chữ A), chỉ có tâm (chong chóng 2 cánh, chữ N, S, Z), có cả hai (bông tuyết 6 cánh, chữ H, I, O, X) hoặc không có cái nào!\n'
            'Bảng chữ cái in hoa chuẩn:\n'
            '• Chỉ có trục đối xứng: A, M, T, U, V, W, Y (trục dọc); B, C, D, E, K (trục ngang).\n'
            '• Chỉ có tâm đối xứng: N, S, Z.\n'
            '• Có CẢ trục và tâm đối xứng: H, I, O, X.\n'
            'Vận dụng: Nhận diện nhanh tính đối xứng của chữ cái, biển báo giao thông và họa tiết trang trí.',
            'Ví dụ: Xét các chữ in hoa A, H, N, M viết bằng nét thẳng đều, không chân, hai bên cân đối về kích thước. Chữ nào chỉ có tâm đối xứng mà không có trục đối xứng?\n'
            'Bước 1: A và M có trục dọc, quay 180° bị lộn ngược → chỉ có trục.\n'
            'Bước 2: H có cả 2 trục và tâm.\n'
            'Bước 3: N quay 180° vẫn là N, nhưng gấp mọi đường đều không khớp → Chọn chữ N.',
            'Sai: Tưởng chữ N hoặc Z có trục đối xứng chéo.\n'
            'Đúng: Thử gấp đôi chữ N theo đường chéo — hai nét đứng sẽ nằm lệch vuông góc, không chồng lên nhau.'
        ),
    ],
    'G06T11': [
        (
            'Điểm, đường thẳng, tia & Ba điểm thẳng hàng',
            'Hiểu trực quan: Điểm giống như một dấu chấm nhỏ (A, B, M); đường thẳng kéo dài mãi về hai phía; tia giống như chùm đèn pin có điểm bắt đầu (gốc O) và chiếu thẳng mãi về một phía!\n'
            '• Ba điểm cùng nằm trên một đường thẳng gọi là ba điểm thẳng hàng; trong đó có DUY NHẤT một điểm nằm giữa hai điểm còn lại.\n'
            '• Hai tia đối nhau: phải có CÙNG GỐC và hợp thành một đường thẳng (ví dụ M nằm giữa A và B thì tia MA và tia MB là hai tia đối nhau).\n'
            'Vận dụng: Đọc đúng tên tia, xác định điểm nằm giữa và đếm số đoạn thẳng tạo bởi n điểm thẳng hàng.',
            'Ví dụ: Điểm M nằm giữa A và B. Kể tên hai tia đối nhau gốc M.\n'
            'Bước 1: Chọn đúng gốc chung M.\n'
            'Bước 2: Hai tia đi về hai phía ngược nhau trên đường thẳng AB là tia MA và tia MB.',
            'Sai: Gọi tia AB và tia BA là hai tia đối nhau (sai vì chúng KHÔNG chung gốc!).\n'
            'Đúng: Hai tia đối nhau bắt buộc bắt đầu từ CÙNG MỘT CHỮ CÁI gốc (MA và MB).'
        ),
        (
            'Độ dài đoạn thẳng & Quan hệ điểm nằm giữa',
            'Hiểu trực quan: Nếu em đi thẳng từ nhà A đến trường B và dừng ghé tiệm sách M nằm trên đường đi, thì quãng đường AM cộng quãng đường MB đúng bằng cả đoạn AB!\n'
            'Công thức cộng đoạn thẳng: Nếu điểm M nằm giữa A và B thì AM + MB = AB ⇒ suy ngược MB = AB − AM.\n'
            '• Trên cùng một tia Ox, nếu OM < ON thì điểm M nằm giữa O và N ⇒ MN = ON − OM.\n'
            'Vận dụng: Tính độ dài đoạn thẳng còn lại khi biết điểm nằm giữa trên đường thẳng hoặc tia.',
            'Ví dụ: Đoạn thẳng AB dài 14 cm. Điểm C nằm giữa A và B sao cho AC = 5 cm. Tính CB.\n'
            'Bước 1: Vì C nằm giữa A và B nên AC + CB = AB.\n'
            'Bước 2: CB = 14 − 5 = 9 (cm). Kiểm tra: 5 + 9 = 14 cm (đúng).',
            'Sai: Cộng thẳng độ dài khi điểm cần tìm nằm giữa, hoặc trừ sai thứ tự khi chưa xét điểm nào nằm giữa.\n'
            'Đúng: Luôn vẽ nhanh 1 đoạn thẳng nháp, đánh dấu thứ tự 3 điểm rồi mới viết đẳng thức cộng đoạn.'
        ),
        (
            'Trung điểm của đoạn thẳng & Công thức tọa độ trên trục số',
            'Hiểu trực quan: Trung điểm M của sợi dây AB là điểm CHÍNH GIỮA chia sợi dây thành hai phần dài bằng nhau! Nếu chỉ biết MA = MB mà M không nằm trên đoạn AB (ví dụ M nằm ở đỉnh phía trên tạo thành tam giác cân) thì M KHÔNG phải trung điểm!\n'
            'Điểm M là trung điểm của đoạn thẳng AB khi thỏa cả hai điều kiện sau:\n'
            '• Điều kiện 1: M nằm giữa A và B (thuộc đoạn AB, tức AM + MB = AB).\n'
            '• Điều kiện 2: M cách đều hai đầu mút (MA = MB = AB : 2).\n'
            'Công thức tọa độ trung điểm trên trục số:\n'
            '• Biết tọa độ hai đầu mút A, B → Tọa độ trung điểm: M = (A + B) : 2 (trung bình cộng hai đầu mút!).\n'
            '• Biết trung điểm M và một đầu mút A → Tọa độ đầu mút còn lại: B = 2 × M − A (hoặc đi tiếp từ M một khoảng đúng bằng khoảng cách từ A tới M).\n'
            'Vận dụng: Giải chuẩn mọi bài tính đoạn trung điểm, tìm tọa độ trên trục số và câu hỏi kiểm tra đủ điều kiện.',
            'Ví dụ 1 (Tìm trung điểm trên trục số): A ở tọa độ 3, B ở tọa độ 11 → M = (3 + 11) : 2 = 7.\n'
            'Ví dụ 2 (Tìm đầu mút B): M là trung điểm AB, M ở 4, A ở −2.\n'
            '• Bước 1: B = 2 × M − A = 2 × 4 − (−2) = 8 + 2 = 10.\n'
            '• Kiểm tra lại: (−2 + 10) : 2 = 4 (đúng!).',
            'Sai: Chỉ thấy MA = MB = 5 cm (chưa biết M có thuộc đoạn AB không) đã vội kết luận M là trung điểm, hoặc khi tính B = 2M − A quên đổi dấu trừ của số âm A.\n'
            'Đúng: Thiếu điều kiện “M nằm trên đoạn AB” thì KHÔNG đủ kết luận trung điểm; tính B = 2 × M − A nhớ quy tắc trừ số âm thành cộng.'
        ),
    ],
    'G06T12': [
        (
            'Khái niệm góc & Phân loại 4 loại góc',
            'Hiểu trực quan: Hãy nhìn hai kim đồng hồ — độ mở giữa kim giờ và kim phút chính là GÓC! Mở đúng góc tờ giấy vở (như 3 giờ đúng) là góc vuông 90°; mở thẳng hàng thành đường thẳng (6 giờ đúng) là góc bẹt 180°.\n'
            '4 loại góc cần thuộc:\n'
            '• Góc nhọn: lớn hơn 0° và nhỏ hơn 90° (hẹp hơn góc vuông).\n'
            '• Góc vuông: đúng bằng 90°.\n'
            '• Góc tù: lớn hơn 90° và nhỏ hơn 180° (rộng hơn góc vuông, chưa thẳng hàng).\n'
            '• Góc bẹt: đúng bằng 180° (hai cạnh là hai tia đối nhau).\n'
            'Vận dụng: Nhận diện nhanh loại góc bằng mắt để tự kiểm tra khi dùng thước đo góc.',
            'Ví dụ: Phân loại các góc 35°, 90°, 125°, 180°.\n'
            '• 35° < 90° → góc nhọn; 90° → góc vuông; 90° < 125° < 180° → góc tù; 180° → góc bẹt.',
            'Sai: Gọi góc 90° là góc nhọn/tù hoặc nghĩ góc 180° không phải là góc.\n'
            'Đúng: 90° là mốc ranh giới riêng (góc vuông), 180° là góc bẹt.'
        ),
        (
            'Cách dùng thước đo góc không đọc nhầm thang',
            'Hiểu trực quan: Trên thước đo góc nửa vòng tròn luôn in HAI vòng số chạy ngược chiều nhau (0° → 180° từ phải sang trái và từ trái sang phải). Quy tắc sống còn là tia đầu tiên chỉ vào số 0 nào thì đọc theo đúng vòng số đó!\n'
            '3 bước đo góc chuẩn xác:\n'
            '• Bước 1: Đặt tâm thước trùng khít vào ĐỈNH góc.\n'
            '• Bước 2: Xoay thước sao cho một cạnh góc đi qua vạch 0°.\n'
            '• Bước 3: Đọc số đo tại cạnh còn lại theo đúng thang bắt đầu từ vạch 0° đó, rồi kiểm bằng mắt (góc nhọn phải < 90°, góc tù phải > 90°!).\n'
            'Vận dụng: Đo và vẽ chính xác số đo góc trên giấy mà không bao giờ đọc nhầm 60° thành 120°.',
            'Ví dụ: Khi đo một góc nhọn, cạnh thứ hai đi qua vạch ghi hai số 55 và 125. Em chọn số đo nào? Vì sao?\n'
            '• Vì mắt nhìn thấy góc mở HẸP hơn góc vuông 90° (góc nhọn) nên số đo đúng chắc chắn là 55°.',
            'Sai: Đọc nhầm thang ngoài với thang trong khiến góc nhọn 55° lại ghi thành 125°.\n'
            'Đúng: Luôn kiểm tra chéo bằng mắt (nhọn < 90°, tù > 90°) ngay sau khi đọc số.'
        ),
        (
            'Hai góc kề bù, Chia góc theo tỉ lệ & Góc đồng vị – Hai đường song song',
            'Hiểu trực quan: Khi đặt một tia bất kỳ lên giữa một đường thẳng (góc bẹt 180°), nó tách góc bẹt thành HAI GÓC KỀ BÙ luôn cộng lại vừa khít 180°!\n'
            '• Hai góc kề bù: có tổng bằng 180° ⇒ Góc còn lại = 180° − góc đã biết.\n'
            '• Chia góc bẹt (180°) thành nhiều góc kề nhau theo tỉ lệ (ví dụ 1 : 2 : 3): Dùng bài toán Tổng – Tỉ với tổng = 180°! (Tổng số phần = 6 → mỗi phần 180° : 6 = 30°).\n'
            '• Một đường thẳng cắt hai đường thẳng khác tại hai điểm. Hãy nhìn cùng một vị trí ở hai giao điểm.\n• Chẳng hạn, chọn góc phía trên bên phải ở mỗi giao điểm. Ta được một cặp góc đồng vị.\n'
            'Công thức song song: (1) Nếu hai đường thẳng SONG SONG thì hai góc đồng vị BẰNG NHAU; (2) Ngược lại (dấu hiệu nhận biết), nếu có một cặp góc đồng vị bằng nhau thì ĐỦ kết luận hai đường thẳng đó SONG SONG!\n'
            'Vận dụng: Tính nhanh góc kề bù, chia góc bẹt theo tỉ số và nhận biết hai đường thẳng song song qua góc đồng vị.',
            'Ví dụ 1 (Kề bù): Hai góc kề bù, một góc 65° → Góc kia = 180° − 65° = 115°.\n'
            'Ví dụ 2 (Chia góc tỉ lệ): Chia góc bẹt 180° theo tỉ lệ 1 : 2 : 6 → Tổng 9 phần = 180° ⇒ 1 phần = 20° ⇒ 3 góc là 20°, 40°, 120°.\n'
            'Ví dụ 3 (Đồng vị): Đường c cắt hai đường song song a ∥ b, một góc bằng 50° → góc đồng vị với nó cũng bằng 50°.',
            'Sai: Quên tổng hai góc kề bù là 180° (nhầm thành 90°), hoặc nghĩ có hai góc đồng vị bằng nhau vẫn chưa đủ kết luận song song.\n'
            'Đúng: Kề bù tổng 180° (phụ nhau mới tổng 90°); một cặp góc đồng vị bằng nhau là dấu hiệu ĐỦ để kết luận hai đường thẳng song song.'
        ),
    ],
    'G06T13': [
        (
            'Thu thập dữ liệu & Tính hợp lý của dữ liệu',
            'Hiểu trực quan: Dữ liệu thu thập được chia làm 2 loại rõ rệt: Dữ liệu SỐ (định lượng: chiều cao, điểm số, số lượng) và Dữ liệu CHỮ / NHÃN (định tính: màu yêu thích, tên môn học). Trước khi tính toán, luôn rà soát xem có con số nào “vô lý” không!\n'
            '• Kiểm tra tính hợp lý: Loại dữ liệu sai định dạng (ví dụ hỏi chiều cao lại ghi tên bạn), hoặc số vượt phạm vi thực tế (ví dụ học sinh lớp 6 cao 5 m hay nặng −10 kg).\n'
            'Ghi nhớ: Không bao giờ cộng các nhãn định tính như cộng số, và dữ liệu bỏ trống KHÔNG tự động hiểu là số 0.\n'
            'Vận dụng: Phát hiện điểm bất thường trong bảng khảo sát lớp học và phân loại đúng loại dữ liệu.',
            'Ví dụ: Bảng ghi số anh chị em của 4 bạn: An (1), Bình (0), Chi (“nhiều”), Dũng (2). Cần hỏi lại bạn nào để có đủ số liệu?\n'
            '• Dữ liệu chưa hợp lý là ô của Chi (“nhiều”) vì đây là câu hỏi lấy dữ liệu số, không ghi chữ mơ hồ.',
            'Sai: Coi số 0 (không có anh chị em) là dữ liệu vô lý, hoặc coi ô trống là 0.\n'
            'Đúng: Số 0 hoàn toàn hợp lý khi đếm số lượng; chỉ từ ngữ không đúng định dạng hoặc số phi thực tế mới là bất hợp lý.'
        ),
        (
            'Đọc biểu đồ tranh, biểu đồ cột & Biểu đồ cột kép',
            'Hiểu trực quan: Biểu đồ tranh dùng hình ảnh nhỏ lặp lại (ví dụ 1 hình quả bóng = 3 bạn), còn biểu đồ cột kép đặt 2 cột khác màu đứng sát cạnh nhau để em so sánh ngay hai nhóm (như Nam vs Nữ hoặc Học kỳ 1 vs Học kỳ 2)!\n'
            '• Cách đọc biểu đồ tranh: Đọc ngay CHÚ GIẢI (1 ký hiệu = k vật) → Số lượng = Số ký hiệu × k (nửa ký hiệu = k : 2).\n'
            '• Cách đọc biểu đồ cột & cột kép: Đọc đúng tên trục ngang, đơn vị trục dọc và chú giải màu sắc của từng nhóm.\n'
            'Vận dụng: Đọc nhanh và chính xác số liệu từ mọi loại biểu đồ tranh, cột đơn, cột kép ở Lớp 6.',
            'Ví dụ: Biểu đồ tranh có quy ước 1 ký hiệu = 3 quyển sách. Nhóm A có 5 ký hiệu → Số sách của nhóm A = 5 × 3 = 15 (quyển).',
            'Sai: Đếm số ký hiệu trên biểu đồ tranh mà quên nhân với tỉ lệ chú giải, hoặc đọc nhầm màu cột của hai nhóm trên biểu đồ cột kép.\n'
            'Đúng: Bước 1 luôn đọc Chú giải (Legend) trước khi đọc bất kỳ số liệu nào.'
        ),
        (
            'Tính tổng, Tìm nhóm thiếu & Đánh giá phạm vi dữ liệu',
            'Hiểu trực quan: Một bảng thống kê giúp em trả lời ba câu hỏi lớn: Tổng là bao nhiêu? Nhóm còn thiếu bằng bao nhiêu? Và kết luận nào được phép rút ra từ bảng?\n'
            '• Tính tổng & tìm nhóm thiếu: Cộng các nhóm cùng đơn vị ra tổng; Nhóm thiếu = Tổng − các nhóm đã biết.\n'
            '• Tính tỉ lệ phần trăm của 1 nhóm: (Số liệu nhóm đó : Tổng số liệu) × 100%.\n'
            'Ghi nhớ phạm vi mẫu: Kết luận rút ra CHỈ ĐÚNG cho các nhóm có mặt trong bảng! Nếu bảng chỉ ghi nhóm A, B, C thì KHÔNG đủ cơ sở khẳng định chắc chắn về nhóm D, E ngoài bảng.\n'
            'Vận dụng: Giải quyết trọn vẹn các câu tính tổng, tìm ô thiếu và câu hỏi tư duy phản biện phạm vi dữ liệu.',
            'Ví dụ: Bảng ghi 3 nhóm có tổng 30 vật; nhóm 1 có 9 vật, nhóm 2 có 13 vật. Nhóm 3 có mấy vật? Nhóm nào có nhiều nhất trong bảng?\n'
            '• Nhóm 3 có: 30 − (9 + 13) = 8 (vật). Nhóm 2 lớn nhất trong 3 nhóm đã ghi, nhưng không thể kết luận nhóm 2 lớn hơn mọi nhóm khác ngoài bảng.',
            'Sai: Lấy phần tử lớn nhất trong bảng (nhóm B) rồi khẳng định “chắc chắn lớn hơn mọi nhóm khác” dù chưa khảo sát các nhóm ngoài bảng.\n'
            'Đúng: Phân biệt rõ “lớn nhất trong các nhóm đã ghi” với “lớn nhất trong tất cả mọi nhóm”.'
        ),
    ],
    'G06T14': [
        (
            'Phép thử nghiệm, kết quả có thể & Sự kiện',
            'Hiểu trực quan: Khi em tung một con xúc xắc 6 mặt, việc tung gọi là PHÉP THỬ NGHIỆM; 6 mặt có thể xuất hiện {1, 2, 3, 4, 5, 6} là TẬP KẾT QUẢ CÓ THỂ; còn việc “ra mặt chẵn” là một SỰ KIỆN.\n'
            '• Các loại sự kiện:\n'
            '  - Chắc chắn xảy ra (luôn đúng mọi lần, ví dụ rút bi đỏ từ hộp chỉ toàn bi đỏ).\n'
            '  - Không thể xảy ra (không bao giờ đúng, ví dụ tung xúc xắc 6 mặt ra số 7).\n'
            '  - Có thể xảy ra (lúc xảy ra, lúc không).\n'
            'Vận dụng: Liệt kê đủ không gian kết quả có thể trước khi tính xác suất.',
            'Ví dụ: Gieo xúc xắc có 6 mặt đánh số từ 1 đến 6. Những mặt nào cho số chia hết cho 3?\nTập kết quả có thể là {1; 2; 3; 4; 5; 6}.\n'
            '• Sự kiện “ra số chia hết cho 3” có 2 kết quả thuận lợi là {3; 6} → Có thể xảy ra.',
            'Sai: Nghĩ “có thể xảy ra” đồng nghĩa với “khả năng 50–50” (một hộp 9 bi đỏ, 1 bi xanh thì rút bi xanh vẫn “có thể xảy ra” nhưng ít khả năng hơn nhiều!).\n'
            'Đúng: Luôn dựa vào đúng danh sách các vật/kết quả thực tế có trong phép thử.'
        ),
        (
            'Công thức Xác suất thực nghiệm (Tần số tương đối) & Gộp hai đợt thử',
            'Hiểu trực quan: Xác suất thực nghiệm (còn gọi là TẦN SỐ TƯƠNG ĐỐI) đo xem sự kiện A xảy ra bao nhiêu phần trong tổng số lần đã thử nghiệm!\n'
            'Công thức: Xác suất thực nghiệm = k / n (trong đó k là số lần sự kiện xảy ra, n là tổng số lần thử nghiệm; rút gọn về phân số tối giản).\n'
            '• Quy tắc khi GỘP HAI ĐỢT THỬ NGHIỆM (nhóm 1 thử n₁ lần ra k₁ lần; nhóm 2 thử n₂ lần ra k₂ lần):\n'
            'Công thức gộp: P_gộp = (k₁ + k₂) / (n₁ + n₂) (cộng tổng số lần xảy ra chia cho TỔNG số lần thử của cả hai nhóm!).\n'
            'Vận dụng: Tính chuẩn xác tần số tương đối của một đợt và của nhiều đợt khảo sát gộp lại.',
            'Ví dụ (Gộp hai nhóm): Nhóm 1 tung xu 15 lần ra 4 mặt ngửa; Nhóm 2 tung 25 lần ra 12 mặt ngửa. Tính tần số tương đối sau khi gộp.\n'
            'Bước 1: Tổng số lần mặt ngửa = 4 + 12 = 16.\n'
            'Bước 2: Tổng số lần tung = 15 + 25 = 40.\n'
            'Bước 3: Tần số tương đối chung = 16/40 = 2/5 (tức 40%).',
            'Sai: Lấy trung bình cộng hai phân số (3/10 + 9/20) : 2 = 37,5% (SAI vì hai nhóm có số lần tung 10 và 20 khác nhau!).\n'
            'Đúng: Luôn cộng TỬ với TỬ (tổng lần xảy ra) rồi chia cho MẪU cộng MẪU (tổng số lần thử).'
        ),
        (
            'Ý nghĩa xác suất thực nghiệm, Ước lượng & Bổ sung lượt thử',
            'Hiểu trực quan: Tỉ số thực nghiệm 3/10 giống như “ảnh chụp quá khứ” — nó giúp ước lượng số lần dự kiến khi làm số lượng lớn, nhưng KHÔNG BAO GIỜ ép buộc kết quả ngẫu nhiên của lượt kế tiếp!\n'
            '• Quy tắc 1 (Tính độc lập): Biết xác suất thực nghiệm là 3/10 KHÔNG bảo đảm lượt thử tiếp theo chắc chắn thành công.\n'
            '• Quy tắc 2 (Ước lượng trên quy mô lớn): Số lần dự kiến ≈ Tổng số lượt mới × Xác suất thực nghiệm.\n'
            '• Quy tắc 3 (Bổ sung lượt thử liên tiếp để đạt tỉ lệ mục tiêu, ví dụ đạt 1/2 = 50%): Chú ý ĐẠI LƯỢNG KHÔNG ĐỔI! Nếu mọi lượt sau đều thành công (đỏ), thì SỐ LẦN KHÔNG THÀNH CÔNG (không đỏ) GIỮ NGUYÊN! Muốn đỏ chiếm 1/2 thì tổng số lần đỏ cuối cùng phải bằng đúng số lần không đỏ đó!\n'
            'Vận dụng: Giải tự tin cả câu lý luận xác suất lẫn bài toán thử thách tìm số lượt quay cần thêm.',
            'Ví dụ (Bổ sung lượt thử): Đã quay 24 lần, có 8 lần vào ô đỏ. Nếu các lượt tiếp theo đều vào ô đỏ, cần thêm ít nhất mấy lượt để tỉ lệ đỏ đạt một nửa (1/2)?\n'
            'Bước 1: Số lần KHÔNG đỏ hiện tại (giữ nguyên không đổi) = 24 − 8 = 16 (lần).\n'
            'Bước 2: Để tỉ lệ đỏ đạt 1/2, số lần đỏ cần bằng đúng 16 lần.\n'
            'Bước 3: Số lượt đỏ cần thêm = 16 − 8 = 8 (lượt).\n'
            'Kiểm tra: (8 + 8) / (24 + 8) = 16/32 = 1/2 (đúng!).',
            'Sai: Thấy 24 lần có 8 đỏ liền nghĩ cần thêm 4 lượt cho đủ 12 (quên rằng khi quay thêm 4 lượt thì TỔNG số lần quay cũng tăng từ 24 lên 28, nên 12/28 ≠ 1/2!).\n'
            'Đúng: Luôn bám vào số lần KHÔNG ĐỔI (16 lần không đỏ) vì cả tử và mẫu đều tăng cùng một lượng khi quay thêm.'
        ),
    ],
}

GRADE6_OVERVIEWS = {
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
    },
}
