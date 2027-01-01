"""Deep, step-by-step Vietnamese Math theory & custom geometry SVGs for Grades 7, 8, and 9."""
import html

# Each entry maps unit_id -> list of 3 lessons: (title, body, example, trap)
# Multiline strings use '\n' so the UI renders crisp paragraphs and step-by-step blocks.

GRADE7_LESSONS = {
    'G07T01': [
        (
            'Số hữu tỉ, số đối & Thứ tự trên trục số',
            'Khái niệm: Số hữu tỉ (tập ℚ) là số viết được dưới dạng phân số a/b với a, b ∈ ℤ và b ≠ 0.\n'
            'Quy tắc biểu diễn & so sánh:\n'
            '• Đưa mọi số hữu tỉ về phân số có mẫu dương trước khi so sánh hoặc quy đồng.\n'
            '• Trên trục số nằm ngang, điểm biểu diễn số nhỏ hơn nằm bên trái điểm biểu diễn số lớn hơn.\n'
            '• Hai số đối nhau (a/b và −a/b) có tổng bằng 0 và nằm đối xứng nhau qua gốc 0.',
            'Ví dụ: Sắp xếp −3/4; 0,5; −1/2 theo thứ tự tăng dần.\n'
            'Bước 1: Đổi cùng về phân số mẫu dương 4: −3/4; 0,5 = 2/4; −1/2 = −2/4.\n'
            'Bước 2: So sánh tử số: −3 < −2 < 2.\n'
            'Bước 3: Kết luận thứ tự tăng dần: −3/4 < −1/2 < 0,5.',
            'Lỗi hay sai: So sánh hai số âm theo phần số dương rồi giữ nguyên chiều (tưởng −3/4 > −1/2 vì 3/4 > 1/2). Số âm càng xa 0 về bên trái thì càng bé.'
        ),
        (
            'Cộng, trừ, nhân, chia số hữu tỉ & Quy tắc chuyển vế',
            'Quy tắc phép tính:\n'
            '• Cộng/trừ: Quy đồng mẫu dương rồi cộng/trừ tử số; trừ một số bằng cộng với số đối của nó.\n'
            '• Nhân/chia: Nhân tử với tử, mẫu với mẫu (rút gọn chéo trước); chia cho x (x ≠ 0) là nhân với nghịch đảo 1/x.\n'
            '• Quy tắc dấu ngoặc: Bỏ ngoặc có dấu "−" đằng trước phải ĐỔI DẤU mọi số hạng bên trong.\n'
            '• Quy tắc chuyển vế: Chuyển một số hạng từ vế này sang vế kia của đẳng thức thì phải đổi dấu số hạng đó.',
            'Ví dụ: Tìm x biết x − 2/3 = −5/6.\n'
            'Bước 1: Chuyển −2/3 sang vế phải và đổi dấu thành +2/3: x = −5/6 + 2/3.\n'
            'Bước 2: Quy đồng mẫu 6: x = −5/6 + 4/6.\n'
            'Bước 3: Tính tử số: x = −1/6. Kiểm tra: −1/6 − 2/3 = −1/6 − 4/6 = −5/6 (đúng).',
            'Lỗi hay sai: Bỏ dấu ngoặc có dấu trừ đằng trước nhưng chỉ đổi dấu số hạng đầu tiên, ví dụ viết −(1/2 − 1/3) = −1/2 − 1/3 thay vì −1/2 + 1/3.'
        ),
        (
            'Lũy thừa với số mũ tự nhiên của số hữu tỉ',
            'Công thức cốt lõi (với x, y ∈ ℚ; m, n ∈ ℕ):\n'
            '• Nhân cùng cơ số: xᵐ · xⁿ = xᵐ⁺ⁿ.\n'
            '• Chia cùng cơ số (x ≠ 0, m ≥ n): xᵐ : xⁿ = xᵐ⁻ⁿ (quy ước x⁰ = 1 với x ≠ 0).\n'
            '• Lũy thừa của lũy thừa: (xᵐ)ⁿ = xᵐ·ⁿ.\n'
            '• Lũy thừa của tích, thương: (x · y)ⁿ = xⁿ · yⁿ; (x / y)ⁿ = xⁿ / yⁿ (y ≠ 0).\n'
            '• Lưu ý dấu: Số âm mũ CHẴN ra dương, mũ LẺ ra âm.',
            'Ví dụ: Tính giá trị A = (−2/3)² · (3/2)³ : (1/2)².\n'
            'Bước 1: Tính dấu và khai triển: (−2/3)² = 4/9; (3/2)³ = 27/8; (1/2)² = 1/4.\n'
            'Bước 2: Nhân trước rồi chia (nhân nghịch đảo): A = (4/9) · (27/8) · 4.\n'
            'Bước 3: Rút gọn chéo: (4 · 27 · 4) / (9 · 8) = (16 · 3) / 8 = 6.',
            'Lỗi hay sai: Nhầm (−3)² = 9 với −3² = −9, hoặc cộng số mũ trong (x²)³ thành x⁵ thay vì nhân số mũ ra x⁶.'
        ),
    ],
    'G07T02': [
        (
            'Căn bậc hai số học & Cách ước lượng căn',
            'Định nghĩa: Căn bậc hai số học của một số a KHÔNG ÂM (a ≥ 0), kí hiệu √a, là số x KHÔNG ÂM sao cho x² = a.\n'
            'Tính chất quan trọng:\n'
            '• Chỉ số a ≥ 0 mới có √a; và kết quả √a luôn ≥ 0.\n'
            '• (√a)² = a với mọi a ≥ 0.\n'
            '• Với 0 ≤ a < b thì √a < √b (dùng để kẹp căn giữa hai số chính phương liên tiếp).',
            'Ví dụ: Kẹp √10 giữa hai số nguyên liên tiếp và tính √(49/16).\n'
            'Bước 1: Tìm hai bình phương gần 10 nhất: 3² = 9 < 10 < 16 = 4².\n'
            'Bước 2: Lấy căn ba vế: 3 < √10 < 4 (vậy √10 ≈ 3,16).\n'
            'Bước 3: Vì (7/4)² = 49/16 và 7/4 > 0 nên √(49/16) = 7/4.',
            'Lỗi hay sai: Viết √9 = ±3. Kí hiệu √a chỉ căn bậc hai SỐ HỌC nên luôn không âm (√9 = 3); chỉ khi giải x² = 9 mới có hai nghiệm x = ±3.'
        ),
        (
            'Số thập phân vô hạn tuần hoàn & Số vô tỉ',
            'Phân loại số thập phân:\n'
            '• Số hữu tỉ (ℚ) biểu diễn được thành số thập phân hữu hạn (như 0,25) hoặc vô hạn tuần hoàn (như 0,(3) = 1/3).\n'
            '• Số vô tỉ (𝕀) là số viết dưới dạng số thập phân vô hạn KHÔNG tuần hoàn (như √2 ≈ 1,414213..., √3, π ≈ 3,14159...).\n'
            '• Nếu số nguyên dương n không phải số chính phương thì √n luôn là số vô tỉ.',
            'Ví dụ: Phân loại các số sau thành hữu tỉ hay vô tỉ: 0,75; −1,(6); √25; √7.\n'
            'Bước 1: 0,75 là thập phân hữu hạn; −1,(6) là vô hạn tuần hoàn → cả hai là số hữu tỉ.\n'
            'Bước 2: √25 = 5 ∈ ℤ → là số hữu tỉ.\n'
            'Bước 3: 7 không phải số chính phương nên √7 là số vô tỉ.',
            'Lỗi hay sai: Thấy dấu căn là vội kết luận số vô tỉ (ví dụ tưởng √25 hay √(9/4) là số vô tỉ), hoặc nhầm 0,333... (tuần hoàn) là số vô tỉ.'
        ),
        (
            'Tập hợp số thực ℝ & Trục số thực',
            'Tập hợp số thực ℝ gồm tất cả số hữu tỉ và số vô tỉ: ℝ = ℚ ∪ 𝕀 (và ℚ ∩ 𝕀 = ∅).\n'
            'Quan hệ bao hàm: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.\n'
            'Trục số thực: Mỗi số thực được biểu diễn bởi đúng một điểm trên trục số và ngược lại — số thực lấp đầy trục số.\n'
            'So sánh số thực: Đưa về cùng dạng thập phân hoặc so sánh bình phương (với các số dương).',
            'Ví dụ: So sánh 2,2 và √5.\n'
            'Bước 1: Cả 2,2 và √5 đều là số dương nên ta so sánh bình phương của chúng.\n'
            'Bước 2: Tính 2,2² = 4,84 và (√5)² = 5.\n'
            'Bước 3: Vì 4,84 < 5 nên 2,2 < √5.',
            'Lỗi hay sai: Bình phương hai số âm để so sánh mà quên đổi chiều (ví dụ −3 < −2 nhưng (−3)² = 9 > 4 = (−2)²).'
        ),
    ],
    'G07T03': [
        (
            'Định nghĩa & Tính chất Giá trị tuyệt đối',
            'Định nghĩa: Giá trị tuyệt đối của số thực x, kí hiệu |x|, là khoảng cách từ điểm x đến gốc 0 trên trục số.\n'
            'Công thức mở dấu giá trị tuyệt đối:\n'
            '• |x| = x nếu x ≥ 0.\n'
            '• |x| = −x nếu x < 0.\n'
            'Tính chất vàng:\n'
            '• |x| ≥ 0 với mọi x ∈ ℝ; và |x| = 0 ⇔ x = 0.\n'
            '• |−x| = |x| (hai số đối nhau có cùng giá trị tuyệt đối).',
            'Ví dụ: Tính |−3,5| + |0| − |2 − √5|.\n'
            'Bước 1: |−3,5| = 3,5 và |0| = 0.\n'
            'Bước 2: Xét dấu 2 − √5: vì 2 = √4 < √5 nên 2 − √5 < 0 ⇒ |2 − √5| = −(2 − √5) = √5 − 2.\n'
            'Bước 3: Thay vào: 3,5 + 0 − (√5 − 2) = 5,5 − √5.',
            'Lỗi hay sai: Nghĩ rằng "−x" luôn là số âm nên ngại viết |x| = −x khi x < 0. Khi x âm (ví dụ x = −4), thì −x = −(−4) = 4 (số dương).'
        ),
        (
            'Giải phương trình chứa dấu giá trị tuyệt đối cơ bản',
            'Quy tắc giải |A| = m:\n'
            '• Nếu m < 0: Phương trình VÔ NGHIỆM (vì |A| ≥ 0 với mọi A).\n'
            '• Nếu m = 0: A = 0.\n'
            '• Nếu m > 0: Chia 2 trường hợp: A = m hoặc A = −m.\n'
            'Nếu phương trình có dạng |A| = |B| thì A = B hoặc A = −B.',
            'Ví dụ: Tìm x biết |2x − 1| = 5.\n'
            'Bước 1: Vì 5 > 0 nên chia thành 2 trường hợp.\n'
            'Bước 2: Trường hợp 1: 2x − 1 = 5 ⇒ 2x = 6 ⇒ x = 3.\n'
            'Bước 3: Trường hợp 2: 2x − 1 = −5 ⇒ 2x = −4 ⇒ x = −2.\n'
            'Kết luận: x ∈ {−2; 3}.',
            'Lỗi hay sai: Bỏ luôn dấu | | chỉ giải một trường hợp 2x − 1 = 5 (mất nghiệm x = −2), hoặc không kiểm tra vế phải âm như |x + 1| = −3.'
        ),
        (
            'Làm tròn số với độ chính xác d cho trước',
            'Quy tắc làm tròn:\n'
            '• Xác định hàng làm tròn, nhìn chữ số ngay bên phải hàng đó: nếu < 5 thì giữ nguyên; nếu ≥ 5 thì cộng thêm 1 vào hàng làm tròn.\n'
            '• Làm tròn với độ chính xác d:\n'
            '  – d = 0,005 → làm tròn đến hàng phần trăm (0,01).\n'
            '  – d = 0,05 → làm tròn đến hàng phần mười (0,1).\n'
            '  – d = 50 → làm tròn đến hàng trăm (100).\n'
            'Mẹo nhớ: Hàng làm tròn gấp 2 lần chữ số 5 ở độ chính xác d (tức 2d cho bậc hàng).',
            'Ví dụ: Làm tròn số π ≈ 3,14159 với độ chính xác d = 0,005 và ước lượng 49,2 × 19,8.\n'
            'Bước 1: Độ chính xác d = 0,005 tương ứng làm tròn đến hàng phần trăm (0,01).\n'
            'Bước 2: Chữ số hàng phần nghìn là 1 (< 5) nên giữ nguyên → 3,14.\n'
            'Bước 3: Ước lượng: 49,2 ≈ 50 và 19,8 ≈ 20 ⇒ 49,2 × 19,8 ≈ 50 × 20 = 1 000.',
            'Lỗi hay sai: Nhầm độ chính xác d = 0,005 thành làm tròn đến hàng phần nghìn (0,001). Sai số tối đa khi làm tròn đến hàng phần trăm là một nửa đơn vị hàng đó = 0,005.'
        ),
    ],
    'G07T04': [
        (
            'Tỉ lệ thức & Tính chất tích chéo',
            'Định nghĩa: Tỉ lệ thức là đẳng thức của hai tỉ số: a/b = c/d (b, d ≠ 0).\n'
            'Tính chất cơ bản:\n'
            '• Tính chất 1 (Tích chéo): Nếu a/b = c/d thì a · d = b · c.\n'
            '• Tính chất 2 (Lập tỉ lệ thức): Nếu a · d = b · c (với a, b, c, d ≠ 0) thì lập được 4 tỉ lệ thức: a/b = c/d; a/c = b/d; d/b = c/a; d/c = b/a.',
            'Ví dụ: Tìm x trong tỉ lệ thức (x − 2)/6 = 5/3.\n'
            'Bước 1: Áp dụng tính chất tích chéo: 3(x − 2) = 6 · 5.\n'
            'Bước 2: Rút gọn: 3(x − 2) = 30 ⇒ x − 2 = 10.\n'
            'Bước 3: Suy ra x = 12. Thử lại: (12 − 2)/6 = 10/6 = 5/3 (đúng).',
            'Lỗi hay sai: Nhân ngang tử với tử thay vì nhân chéo, hoặc quên nhân phân phối 3 vào cả x lẫn −2 khi viết 3(x − 2).'
        ),
        (
            'Tính chất của dãy tỉ số bằng nhau',
            'Quy tắc cốt lõi:\n'
            '• Từ a/b = c/d ta suy ra a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d) (giả thiết các mẫu khác 0).\n'
            '• Mở rộng cho ba tỉ số: x/a = y/b = z/c = (x + y + z)/(a + b + c) = (x − y + z)/(a − b + c).\n'
            '• Mẹo xử lý hệ số: Nếu đề cho 2x + 3y = 26 và x/2 = y/3, hãy nhân cả tử và mẫu từng tỉ số để xuất hiện 2x và 3y: x/2 = 2x/4 và y/3 = 3y/9.',
            'Ví dụ: Tìm x, y, z biết x/2 = y/3 = z/5 và x + y + z = 50.\n'
            'Bước 1: Áp dụng tính chất dãy tỉ số bằng nhau:\n'
            'x/2 = y/3 = z/5 = (x + y + z)/(2 + 3 + 5) = 50/10 = 5.\n'
            'Bước 2: Tính từng ẩn: x = 2 · 5 = 10; y = 3 · 5 = 15; z = 5 · 5 = 25.\n'
            'Bước 3: Kiểm tra: 10 + 15 + 25 = 50 và 10/2 = 15/3 = 25/5 = 5 (đúng).',
            'Lỗi hay sai: Cộng tử nhưng trừ mẫu, hoặc cộng thẳng 2x + 3y trên tử mà quên nhân mẫu tương ứng (viết (2x + 3y)/(2 + 3) thay vì (2x + 3y)/(4 + 9)).'
        ),
        (
            'Đặt hệ số tỉ lệ k & Bài toán chia phần theo tỉ số',
            'Phương pháp đặt k (rất mạnh khi đề bài có phép NHÂN như x · y = 24 hoặc bình phương x² + y² = 52):\n'
            '• Từ x/a = y/b = z/c = k ⇒ x = ak, y = bk, z = ck.\n'
            '• Thay vào phương trình điều kiện để giải tìm k, rồi nhân ngược tìm x, y, z.\n'
            'Lưu ý: Khi đề nói "a, b, c tỉ lệ với 2; 3; 4" nghĩa là a/2 = b/3 = c/4.',
            'Ví dụ: Tìm hai số dương x, y biết x/3 = y/4 và x · y = 48.\n'
            'Bước 1: Đặt x/3 = y/4 = k (k > 0) ⇒ x = 3k, y = 4k.\n'
            'Bước 2: Thay vào x · y = 48: (3k)(4k) = 48 ⇒ 12k² = 48 ⇒ k² = 4 ⇒ k = 2 (vì k > 0).\n'
            'Bước 3: Suy ra x = 3 · 2 = 6 và y = 4 · 2 = 8. Kiểm tra: 6 · 8 = 48 (đúng).',
            'Lỗi hay sai: Dùng tính chất cộng dãy tỉ số cho phép nhân (viết sai x/3 = y/4 = (xy)/(3·4) — tính chất dãy tỉ số KHÔNG áp dụng cho phép nhân!).'
        ),
    ],
    'G07T05': [
        (
            'Đại lượng tỉ lệ thuận & Hệ số tỉ lệ',
            'Định nghĩa: Nếu y liên hệ với x theo công thức y = k · x (k là hằng số khác 0) thì y tỉ lệ thuận với x theo hệ số tỉ lệ k.\n'
            'Tính chất vàng:\n'
            '• Nếu y tỉ lệ thuận với x theo hệ số k thì x tỉ lệ thuận với y theo hệ số 1/k.\n'
            '• Tỉ số hai giá trị tương ứng luôn không đổi: y₁/x₁ = y₂/x₂ = k.\n'
            '• Tỉ số hai giá trị bất kì của đại lượng này bằng tỉ số hai giá trị tương ứng của đại lượng kia: x₁/x₂ = y₁/y₂.',
            'Ví dụ: Biết y tỉ lệ thuận với x và khi x = 4 thì y = −12. Tính y khi x = −5.\n'
            'Bước 1: Tìm hệ số tỉ lệ k = y/x = (−12)/4 = −3.\n'
            'Bước 2: Viết công thức liên hệ: y = −3x.\n'
            'Bước 3: Thay x = −5: y = (−3) · (−5) = 15.',
            'Lỗi hay sai: Nhầm hệ số tỉ lệ của y đối với x (y/x) với hệ số tỉ lệ của x đối với y (x/y).'
        ),
        (
            'Đại lượng tỉ lệ nghịch & Tích không đổi',
            'Định nghĩa: Nếu y = a/x hay x · y = a (a là hằng số khác 0) thì y tỉ lệ nghịch với x theo hệ số tỉ lệ a.\n'
            'Tính chất vàng:\n'
            '• Tích hai giá trị tương ứng luôn không đổi: x₁ · y₁ = x₂ · y₂ = a.\n'
            '• Tỉ số hai giá trị của đại lượng này bằng NGHỊCH ĐẢO tỉ số hai giá trị tương ứng của đại lượng kia: x₁/x₂ = y₂/y₁.\n'
            '• Ví dụ thực tế: Cùng một quãng đường (v · t = s không đổi), cùng một công việc (số người · số giờ không đổi).',
            'Ví dụ: 6 công nhân làm xong một công việc trong 8 giờ. Hỏi 4 công nhân (cùng năng suất) làm xong trong bao lâu?\n'
            'Bước 1: Cùng một công việc nên số công nhân và thời gian là hai đại lượng tỉ lệ nghịch.\n'
            'Bước 2: Gọi t là số giờ cần tìm. Ta có tích không đổi: 4 · t = 6 · 8 = 48.\n'
            'Bước 3: Suy ra t = 48 : 4 = 12 (giờ).',
            'Lỗi hay sai: Lập tỉ số thuận 6/4 = 8/t ⇒ t = 5,33 giờ (vô lý vì ít người hơn thì phải làm LÂU hơn!).'
        ),
        (
            'Phân biệt Tỉ lệ thuận – Tỉ lệ nghịch trong bài toán lời văn',
            'Quy trình 3 bước giải bài toán thực tế:\n'
            '• Bước 1: Xác định đại lượng KHÔNG ĐỔI (tỉ số không đổi → tỉ lệ thuận; tích không đổi → tỉ lệ nghịch).\n'
            '• Khi x, y, z tỉ lệ nghịch với 2, 3, 4 thì 2x = 3y = 4z.\n• Muốn đưa về ba tỉ số, chia từng vế cho 12, là bội chung nhỏ nhất của 2, 3, 4.\n• Ta được x/6 = y/4 = z/3.\n'
            '• Bước 3: Áp dụng tính chất dãy tỉ số bằng nhau để giải và kiểm tra tính hợp lý.',
            'Ví dụ: Ba đội cày ba cánh đồng có diện tích bằng nhau. Mỗi máy cày được cùng một diện tích trong một ngày. Đội 1, 2, 3 hoàn thành lần lượt trong 4, 6, 8 ngày. Tổng số máy là 26 máy. Tìm số máy mỗi đội.\n'
            'Bước 1: Gọi số máy ba đội là x, y, z. Cùng diện tích nên số máy tỉ lệ nghịch với số ngày: 4x = 6y = 8z.\n'
            'Bước 2: Chia cả ba vế cho BCNN(4, 6, 8) = 24: x/6 = y/4 = z/3.\n'
            'Bước 3: Áp dụng dãy tỉ số: x/6 = y/4 = z/3 = (x + y + z)/(6 + 4 + 3) = 26/13 = 2 ⇒ x = 12, y = 8, z = 6 (máy).',
            'Lỗi hay sai: Thấy "tỉ lệ nghịch với 4; 6; 8" nhưng lại viết x/4 = y/6 = z/8 (đó là tỉ lệ thuận!).'
        ),
    ],
    'G07T06': [
        (
            'Biểu thức đại số & Đa thức một biến',
            '• Biểu thức đại số gồm các số, các chữ (biến) nối với nhau bởi các phép toán cộng, trừ, nhân, chia, nâng lũy thừa.\n'
            '• Đa thức một biến (ví dụ P(x)) là tổng của những đơn thức cùng một biến x.\n'
            '• Dạng thu gọn & sắp xếp: Cộng các đơn thức cùng bậc rồi xếp theo lũy thừa giảm dần của x.\n'
            '• Bậc của đa thức (khác đa thức 0) là số mũ LỚN NHẤT của biến trong dạng thu gọn; hệ số của hạng tử bậc cao nhất gọi là hệ số cao nhất; số hạng không chứa biến là hệ số tự do.',
            'Ví dụ: Thu gọn, sắp xếp và tìm bậc của P(x) = 3x² − 2x³ + 5 − 3x² + x − 1.\n'
            'Bước 1: Nhóm các hạng tử cùng bậc: −2x³ + (3x² − 3x²) + x + (5 − 1).\n'
            'Bước 2: Thu gọn: P(x) = −2x³ + x + 4.\n'
            'Bước 3: Bậc là 3; hệ số cao nhất là −2; hệ số tự do là 4.',
            'Lỗi hay sai: Xác định bậc trước khi thu gọn (ví dụ thấy 3x² − 3x² chưa triệt tiêu nên kết luận sai bậc) hoặc quên dấu "−" của hệ số cao nhất.'
        ),
        (
            'Cộng, trừ, nhân, chia đa thức một biến',
            '• Cộng/trừ đa thức: Đặt thẳng cột theo từng bậc hoặc bỏ ngoặc (nhớ đổi dấu khi trước ngoặc là dấu "−") rồi gom hạng tử cùng bậc.\n'
            '• Nhân đa thức: Nhân từng hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích lại.\n'
            '• Khi chia A(x) cho B(x) khác đa thức 0, xếp các hạng tử theo bậc giảm dần.\n• Chia hạng tử bậc cao nhất của số bị chia cho hạng tử bậc cao nhất của số chia. Nhân ngược lại rồi trừ.\n• Dừng khi dư bằng 0 hoặc bậc của phần dư nhỏ hơn bậc của B(x).',
            'Ví dụ: Tính (x − 2)(x + 3) rồi chia kết quả cho (x − 2).\n'
            'Bước 1: Nhân từng hạng tử: (x − 2)(x + 3) = x² + 3x − 2x − 6 = x² + x − 6.\n'
            'Bước 2: Đặt chia (x² + x − 6) : (x − 2): x² : x = x; nhân ngược được x² − 2x; trừ đi còn 3x − 6.\n'
            'Bước 3: Tiếp tục 3x : x = 3; nhân ngược được 3x − 6; trừ đi dư 0. Thương là x + 3.',
            'Lỗi hay sai: Khi trừ đa thức trong phép chia, quên đổi dấu hạng tử thứ hai (ví dụ lấy x − (−2x) lại viết thành x − 2x = −x thay vì 3x).'
        ),
        (
            'Nghiệm của đa thức một biến',
            'Định nghĩa: Số a là NGHIỆM của đa thức P(x) nếu tại x = a, giá trị của đa thức bằng 0, tức P(a) = 0.\n'
            'Cách tìm nghiệm:\n'
            '• Cho P(x) = 0 rồi giải tìm x.\n'
            '• Nếu P(x) là tích A(x) · B(x) = 0 thì A(x) = 0 hoặc B(x) = 0.\n'
            '• Một đa thức có thể có 1 nghiệm, nhiều nghiệm, hoặc KHÔNG có nghiệm nào (ví dụ x² + 1 > 0 với mọi x nên vô nghiệm).',
            'Ví dụ: Kiểm tra x = 2 có là nghiệm của P(x) = x² + x − 6 không, và tìm nghiệm của Q(x) = 2x − 5.\n'
            'Bước 1: Thay x = 2 vào P(x): P(2) = 2² + 2 − 6 = 4 + 2 − 6 = 0 ⇒ x = 2 là nghiệm của P(x).\n'
            'Bước 2: Giải Q(x) = 0 ⇔ 2x − 5 = 0 ⇔ 2x = 5 ⇔ x = 5/2.\n'
            'Bước 3: Kết luận nghiệm của Q(x) là x = 5/2.',
            'Lỗi hay sai: Nhầm "giá trị của đa thức tại x = 0" với "nghiệm của đa thức". Nghiệm là giá trị của x làm cho P(x) = 0.'
        ),
    ],
    'G07T07': [
        (
            'Góc kề bù, góc đối đỉnh & Tia phân giác',
            '• Hai góc kề bù: Chung một cạnh, hai cạnh còn lại là hai tia đối nhau → tổng số đo bằng 180°.\n'
            '• Hai góc đối đỉnh: Mỗi cạnh của góc này là tia đối của một cạnh góc kia → HAI GÓC ĐỐI ĐỈNH THÌ BẰNG NHAU.\n'
            '• Tia phân giác của ∠xOy là tia nằm giữa hai cạnh góc và tạo với hai cạnh hai góc bằng nhau: ∠xOz = ∠zOy = ∠xOy / 2.',
            'Ví dụ: Hai đường thẳng cắt nhau tạo ra một góc bằng 70°. Tính ba góc còn lại và góc tạo bởi tia phân giác của góc 70°.\n'
            'Bước 1: Góc đối đỉnh với góc 70° cũng bằng 70°.\n'
            'Bước 2: Hai góc kề bù với góc 70° đều bằng 180° − 70° = 110°.\n'
            'Bước 3: Tia phân giác chia góc 70° thành hai góc bằng nhau, mỗi góc 70° : 2 = 35°.',
            'Lỗi hay sai: Thấy hai góc bằng nhau liền kết luận là hai góc đối đỉnh. Hai góc đối đỉnh thì bằng nhau, nhưng hai góc bằng nhau chưa chắc đối đỉnh!'
        ),
        (
            'Dấu hiệu nhận biết hai đường thẳng song song',
            'Khi đường thẳng c (cát tuyến) cắt hai đường thẳng a và b:\n'
            'Nếu có MỘT trong các điều kiện sau thì a // b:\n'
            '• Một cặp góc SO LE TRONG bằng nhau.\n'
            '• Một cặp góc ĐỒNG VỊ bằng nhau.\n'
            '• Một cặp góc TRONG CÙNG PHÍA bù nhau (tổng bằng 180°).\n'
            '• Cả a và b cùng vuông góc với đường thẳng c.',
            'Ví dụ: Đường thẳng c cắt a tại A, cắt b tại B. Hai góc trong cùng phía có số đo ∠A₁ = 65° và ∠B₂ = 115°. Chứng minh a // b.\n'
            'Bước 1: Tính tổng hai góc trong cùng phía: ∠A₁ + ∠B₂ = 65° + 115° = 180°.\n'
            'Bước 2: Hai góc này ở vị trí trong cùng phía và bù nhau.\n'
            'Bước 3: Kết luận a // b (theo dấu hiệu nhận biết hai đường thẳng song song).',
            'Lỗi hay sai: Nhầm hai góc trong cùng phía phải BẰNG NHAU thay vì BÙ NHAU (tổng 180°).'
        ),
        (
            'Tiên đề Euclid, tính chất đường song song & Định lí',
            '• Tiên đề Euclid: Qua một điểm ở ngoài một đường thẳng, chỉ có MỘT đường thẳng song song với đường thẳng đó.\n'
            '• Tính chất (chiều thuận): Nếu a // b và c cắt a, b thì:\n'
            '  1) Hai góc so le trong bằng nhau.\n'
            '  2) Hai góc đồng vị bằng nhau.\n'
            '  3) Hai góc trong cùng phía bù nhau.\n'
            '• Định lí gồm Giả thiết (điều đã cho) và Kết luận (điều phải suy ra); chứng minh là chuỗi suy luận có căn cứ từ giả thiết đến kết luận.',
            'Ví dụ: Cho a // b, đường thẳng c cắt a tại A, b tại B với ∠A₁ = 125°. Tính góc đồng vị ∠B₁ và góc trong cùng phía ∠B₂ với ∠A₁.\n'
            'Bước 1: Vì a // b nên hai góc đồng vị bằng nhau: ∠B₁ = ∠A₁ = 125°.\n'
            'Bước 2: Vì a // b nên hai góc trong cùng phía bù nhau: ∠A₁ + ∠B₂ = 180°.\n'
            'Bước 3: Suy ra ∠B₂ = 180° − 125° = 55°.',
            'Lỗi hay sai: Nhầm chiều "Dấu hiệu nhận biết" (từ góc suy ra song song) với "Tính chất" (từ song song suy ra góc) khi viết lí do chứng minh.'
        ),
    ],
    'G07T08': [
        (
            'Tổng ba góc của tam giác & Góc ngoài của tam giác',
            '• Định lí tổng ba góc: Tổng ba góc trong một tam giác luôn bằng 180°: ∠A + ∠B + ∠C = 180°.\n'
            '• Hệ quả tam giác vuông: Hai góc nhọn trong tam giác vuông phụ nhau (tổng bằng 90°).\n'
            '• Định lí góc ngoài: Mỗi góc ngoài của tam giác bằng TỔNG hai góc trong KHÔNG KỀ với nó (và lớn hơn mỗi góc trong không kề với nó).',
            'Ví dụ: Cho ΔABC có ∠A = 50°, ∠B = 75°. Tính ∠C và góc ngoài tại đỉnh C.\n'
            'Bước 1: Áp dụng tổng ba góc trong ΔABC: ∠C = 180° − (50° + 75°) = 55°.\n'
            'Bước 2: Góc ngoài tại đỉnh C bằng tổng hai góc trong không kề: ∠A + ∠B = 50° + 75° = 125°.\n'
            'Bước 3: Kiểm tra kề bù: 55° + 125° = 180° (đúng).',
            'Lỗi hay sai: Nhầm góc ngoài là góc đối đỉnh với góc trong, hoặc quên góc ngoài bằng tổng hai góc trong KHÔNG KỀ.'
        ),
        (
            'Ba trường hợp bằng nhau của tam giác thường (c.c.c – c.g.c – g.c.g)',
            'Hai tam giác bằng nhau khi các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau. Phải viết ĐÚNG THỨ TỰ ĐỈNH TƯƠNG ỨNG.\n'
            'Ba trường hợp bằng nhau:\n'
            '• c.c.c (Cạnh – Cạnh – Cạnh): 3 cạnh tương ứng bằng nhau.\n'
            '• c.g.c (Cạnh – Góc – Cạnh): 2 cạnh và góc XEN GIỮA hai cạnh đó bằng nhau.\n'
            '• g.c.g (Góc – Cạnh – Góc): 1 cạnh và 2 góc KỀ cạnh đó bằng nhau.',
            'Ví dụ: Cho đoạn AB và CD cắt nhau tại trung điểm O của mỗi đoạn. Chứng minh ΔOAC = ΔOBD.\n'
            'Bước 1: O là trung điểm của AB nên OA = OB. O cũng là trung điểm của CD nên OC = OD.\n'
            'Bước 2: ∠AOC = ∠BOD (hai góc đối đỉnh, xen giữa OA, OC và OB, OD).\n'
            'Bước 3: Vậy ΔOAC = ΔOBD (c.g.c). Suy ra AC = BD và ∠OAC = ∠OBD.',
            'Lỗi hay sai: Dùng trường hợp "cạnh – cạnh – góc không xen giữa" (c.c.g — KHÔNG phải dấu hiệu bằng nhau!) hoặc viết sai thứ tự đỉnh (ΔOAC = ΔODB là sai!).'
        ),
        (
            'Các trường hợp bằng nhau của tam giác vuông',
            'Ngoài 3 trường hợp của tam giác thường (dẫn tới: 2 cạnh góc vuông; 1 cạnh góc vuông và góc nhọn kề), tam giác vuông có 2 trường hợp đặc biệt:\n'
            '• Cạnh huyền – góc nhọn: Cạnh huyền và một góc nhọn tương ứng bằng nhau.\n'
            '• Cạnh huyền – cạnh góc vuông: Cạnh huyền và một cạnh góc vuông tương ứng bằng nhau.\n'
            'Mẹo trình bày: Luôn nêu rõ "Xét Δ... và Δ... vuông tại ... có:" trước khi liệt kê 2 yếu tố bằng nhau.',
            'Ví dụ: Cho ΔABC cân tại A, kẻ AH ⊥ BC (H ∈ BC). Chứng minh ΔAHB = ΔAHC.\n'
            'Bước 1: Xét ΔAHB và ΔAHC đều vuông tại H.\n'
            'Bước 2: Có cạnh huyền AB = AC (vì ΔABC cân tại A) và cạnh góc vuông AH chung.\n'
            'Bước 3: Suy ra ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông). Do đó HB = HC.',
            'Lỗi hay sai: Quên chỉ rõ hai tam giác VUÔNG TẠI ĐÂU trước khi dùng trường hợp cạnh huyền – cạnh góc vuông.'
        ),
    ],
    'G07T09': [
        (
            'Tam giác cân, tam giác đều & Tính chất đường trung trực',
            '• Tam giác cân tại A: AB = AC và hai góc ở đáy bằng nhau ∠B = ∠C. Ngược lại, có 2 góc bằng nhau thì tam giác cân.\n'
            '• Tam giác đều: 3 cạnh bằng nhau, 3 góc bằng 60°. (Tam giác cân có 1 góc 60° là tam giác đều).\n'
            '• Đường trung trực của đoạn AB là đường thẳng vuông góc với AB tại trung điểm của AB.\n'
            '• Tính chất trung trực: Mọi điểm nằm trên đường trung trực của AB đều CÁCH ĐỀU hai đầu mút A và B (MA = MB), và ngược lại.',
            'Ví dụ: Cho ΔABC cân tại A có ∠A = 40°. Tính ∠B và ∠C.\n'
            'Bước 1: Vì ΔABC cân tại A nên ∠B = ∠C.\n'
            'Bước 2: Tổng ba góc bằng 180° ⇒ ∠B + ∠C = 180° − 40° = 140°.\n'
            'Bước 3: Suy ra ∠B = ∠C = 140° : 2 = 70°.',
            'Nếu chỉ biết một góc của tam giác cân bằng 50°, em cần xét hai trường hợp. Góc 50° có thể là góc ở đỉnh hoặc một góc ở đáy.'
        ),
        (
            'Đường trung tuyến & Trọng tâm tam giác',
            '• Đường trung tuyến nối một đỉnh với trung điểm cạnh đối diện.\n'
            '• Tính chất đồng quy: Ba đường trung tuyến của tam giác cùng đi qua một điểm gọi là TRỌNG TÂM G.\n'
            '• Tỉ số vàng của trọng tâm G trên trung tuyến AM:\n'
            '  AG = (2/3) AM;   GM = (1/3) AM;   AG = 2 GM.',
            'Ví dụ: Cho ΔABC có trung tuyến AM = 12 cm và trọng tâm G. Tính AG và GM.\n'
            'Bước 1: Vì G là trọng tâm trên trung tuyến AM nên AG = (2/3) AM.\n'
            'Bước 2: Tính AG = (2/3) · 12 = 8 (cm).\n'
            'Bước 3: Tính GM = AM − AG = 12 − 8 = 4 (cm). Kiểm tra: AG = 2 GM (đúng).',
            'Lỗi hay sai: Nhầm ngược tỉ số thành AG = (1/3) AM. Luôn nhớ: đoạn từ đỉnh đến trọng tâm DÀI GẤP ĐÔI đoạn từ trọng tâm đến trung điểm cạnh.'
        ),
        (
            'Đường phân giác, đường cao & Các điểm đồng quy trong tam giác',
            'Bốn đường đồng quy quan trọng cần phân biệt rõ:\n'
            '• 3 đường TRUNG TUYẾN → đồng quy tại TRỌNG TÂM (cách đỉnh 2/3 trung tuyến).\n'
            '• 3 đường PHÂN GIÁC → đồng quy tại TÂM ĐƯỜNG TRÒN NỘI TIẾP (cách đều 3 cạnh).\n'
            '• 3 đường TRUNG TRỰC → đồng quy tại TÂM ĐƯỜNG TRÒN NGOẠI TIẾP (cách đều 3 đỉnh).\n'
            '• 3 đường CAO → đồng quy tại TRỰC TÂM.\n'
            'Đặc biệt trong tam giác cân tại A: Đường xuất phát từ đỉnh A vừa là trung tuyến, đường cao, phân giác, vừa là trung trực của cạnh đáy BC!',
            'Ví dụ: Cho ΔABC có I là giao điểm hai đường phân giác góc B và góc C. Kẻ IH ⊥ AB, IK ⊥ AC, IM ⊥ BC. So sánh IH, IK, IM.\n'
            'Bước 1: Vì I nằm trên phân giác góc B nên I cách đều hai cạnh BA, BC ⇒ IH = IM.\n'
            'Bước 2: Vì I nằm trên phân giác góc C nên I cách đều hai cạnh CA, CB ⇒ IK = IM.\n'
            'Bước 3: Suy ra IH = IK = IM (I cách đều 3 cạnh của tam giác).',
            'Lỗi hay sai: Nhầm tâm cách đều 3 ĐỈNH (giao 3 trung trực) với tâm cách đều 3 CẠNH (giao 3 phân giác).'
        ),
    ],
    'G07T10': [
        (
            'Quan hệ giữa góc và cạnh đối diện trong tam giác',
            'Định lí trong một tam giác:\n'
            '• Góc đối diện với cạnh LỚN HƠN là góc LỚN HƠN: AB < AC ⇔ ∠C < ∠B.\n'
            '• Cạnh đối diện với góc LỚN HƠN là cạnh LỚN HƠN.\n'
            'Hệ quả quan trọng:\n'
            '• Trong tam giác vuông, cạnh huyền là cạnh lớn nhất (đối diện góc 90°).\n'
            '• Trong tam giác tù, cạnh đối diện góc tù là cạnh lớn nhất.',
            'Ví dụ: Cho ΔABC có AB = 5 cm, BC = 7 cm, AC = 6 cm. So sánh các góc của ΔABC.\n'
            'Bước 1: Sắp xếp độ dài ba cạnh tăng dần: AB (5) < AC (6) < BC (7).\n'
            'Bước 2: Xác định góc đối diện từng cạnh: đối diện AB là ∠C; đối diện AC là ∠B; đối diện BC là ∠A.\n'
            'Bước 3: Kết luận thứ tự góc: ∠C < ∠B < ∠A.',
            'Lỗi hay sai: Gán nhầm góc kề thay vì góc ĐỐI DIỆN với cạnh (ví dụ nghĩ cạnh AB đối diện góc A thay vì góc C).'
        ),
        (
            'Đường vuông góc và đường xiên',
            'Từ một điểm A ở ngoài đường thẳng d, kẻ AH ⊥ d (H là chân đường vuông góc) và AB là đường xiên bất kì (B ∈ d, B ≠ H):\n'
            '• Đường vuông góc AH luôn NGẮN HƠN mọi đường xiên AB: AH < AB.\n'
            '• Độ dài AH gọi là KHOẢNG CÁCH từ điểm A đến đường thẳng d.\n'
            '• Hình chiếu lớn hơn thì đường xiên lớn hơn (HB > HC ⇔ AB > AC).',
            'Ví dụ: Cho ΔABC vuông tại A. Lấy điểm M nằm giữa A và C. Chứng minh BM < BC.\n'
            'Bước 1: Xét từ điểm B đến đường thẳng AC: BA là đường vuông góc, BM và BC là các đường xiên.\n'
            'Bước 2: Vì M nằm giữa A và C nên hình chiếu AM < AC.\n'
            'Bước 3: Do đó đường xiên BM < BC.',
            'Lỗi hay sai: Đo khoảng cách từ một điểm đến đường thẳng bằng một đoạn nghiêng bất kì thay vì đoạn VUÔNG GÓC.'
        ),
        (
            'Bất đẳng thức tam giác',
            'Định lí cốt lõi: Trong một tam giác, độ dài một cạnh bất kì luôn LỚN HƠN HIỆU và NHỎ HƠN TỔNG độ dài hai cạnh còn lại:\n'
            '• |b − c| < a < b + c.\n'
            'Mẹo kiểm tra nhanh bộ 3 số (a, b, c) có lập thành tam giác không:\n'
            'Chỉ cần kiểm tra: (Tổng hai cạnh BÉ NHẤT) > (Cạnh LỚN NHẤT).',
            'Ví dụ: Bộ ba đoạn thẳng 5 cm, 5 cm, 11 cm có lập thành tam giác không? Nếu hai cạnh là 4 cm và 9 cm thì cạnh thứ ba x nguyên nhỏ nhất là bao nhiêu?\n'
            'Bước 1: Kiểm tra 5 + 5 = 10 < 11 → KHÔNG lập thành tam giác.\n'
            'Bước 2: Với hai cạnh 4 và 9: áp dụng bất đẳng thức tam giác 9 − 4 < x < 9 + 4 ⇒ 5 < x < 13.\n'
            'Bước 3: Vì x là số nguyên nhỏ nhất lớn hơn 5 nên x = 6 (cm).',
            'Lỗi hay sai: Dùng dấu ≤ thay vì dấu < (ví dụ tưởng 3 cm, 4 cm, 7 cm tạo được tam giác — thực chất 3 + 4 = 7 chỉ tạo thành đoạn thẳng thẳng hàng!).'
        ),
    ],
    'G07T11': [
        (
            'Hình hộp chữ nhật & Hình lập phương',
            'Cấu tạo hình học:\n'
            '• Đều có 6 mặt, 8 đỉnh, 12 cạnh và 4 đường chéo.\n'
            '• Hình hộp chữ nhật (dài a, rộng b, cao h): Sxq = 2(a + b)h; Stp = Sxq + 2ab; V = a · b · h.\n'
            '• Hình lập phương (cạnh a): Sxq = 4a²; Stp = 6a²; V = a³.\n'
            'Lưu ý: Mọi kích thước phải đổi về CÙNG ĐƠN VỊ trước khi thế vào công thức.',
            'Ví dụ: Một hình hộp chữ nhật có đáy dài 4 cm, rộng 3 cm và chiều cao 6 cm. Tính diện tích xung quanh và thể tích.\n'
            'Bước 1: Chu vi đáy C = 2(3 + 4) = 14 (cm).\n'
            'Bước 2: Diện tích xung quanh Sxq = C · h = 14 · 6 = 84 (cm²).\n'
            'Bước 3: Thể tích V = 3 · 4 · 6 = 72 (cm³).',
            'Lỗi hay sai: Tính diện tích toàn phần nhưng lại dùng công thức diện tích xung quanh, hoặc nhầm đơn vị cm² (diện tích) với cm³ (thể tích).'
        ),
        (
            'Hình lăng trụ đứng tam giác & Lăng trụ đứng tứ giác',
            'Đặc điểm nhận dạng:\n'
            '• Có 2 mặt đáy SONG SONG và BẰNG NHAU (tam giác hoặc tứ giác).\n'
            '• Các mặt bên là các HÌNH CHỮ NHẬT vuông góc với mặt đáy; các cạnh bên song song và bằng nhau (bằng chiều cao h).\n'
            'Công thức tổng quát:\n'
            '• Diện tích xung quanh: Sxq = C_đáy · h (Chu vi đáy × chiều cao).\n'
            '• Thể tích: V = S_đáy · h (Diện tích đáy × chiều cao).',
            'Ví dụ: Lăng trụ đứng cao h = 6 cm, đáy là tam giác vuông có các cạnh 3 cm, 4 cm, 5 cm. Tính Sxq và V.\n'
            'Bước 1: Chu vi đáy: C_đáy = 3 + 4 + 5 = 12 (cm) ⇒ Sxq = 12 · 6 = 72 (cm²).\n'
            'Bước 2: Diện tích đáy (tam giác vuông cạnh góc vuông 3 và 4): S_đáy = (3 · 4)/2 = 6 (cm²).\n'
            'Bước 3: Thể tích: V = S_đáy · h = 6 · 6 = 36 (cm³).',
            'Lỗi hay sai: Tính diện tích đáy tam giác vuông lại nhân hai cạnh bất kì (như 4 × 5 : 2) thay vì hai CẠNH GÓC VUÔNG (3 × 4 : 2).'
        ),
        (
            'Khai triển (trải phẳng) & Bài toán vật liệu thực tế',
            'Khi trải phẳng các mặt bên của hình lăng trụ đứng, ta được một hình chữ nhật lớn có chiều rộng bằng chiều cao h và chiều dài bằng chu vi đáy C_đáy.\n'
            'Trong bài toán thực tế (làm hộp, sơn tường, bọc giấy): đọc thật kỹ xem có NẮP HAY KHÔNG, hay chỉ tính mặt xung quanh, rồi cộng đúng số mặt đáy cần thiết.',
            'Ví dụ: Cần làm một hộp giấy hình lăng trụ đứng tam giác có đủ hai đáy. Mỗi đáy có chu vi 12 cm và diện tích 6 cm². Chiều cao hộp là 6 cm. Tính diện tích giấy tối thiểu (không tính mép dán).\n'
            'Bước 1: Diện tích xung quanh: Sxq = 12 · 6 = 72 (cm²).\n'
            'Bước 2: Diện tích 2 mặt đáy: 2 · S_đáy = 2 · 6 = 12 (cm²).\n'
            'Bước 3: Diện tích toàn phần giấy cần dùng: Stp = 72 + 12 = 84 (cm²).',
            'Lỗi hay sai: Quên nhân 2 cho hai mặt đáy khi tính diện tích toàn phần, hoặc quên kiểm tra xem vật có đáy/nắp hay không.'
        ),
    ],
    'G07T12': [
        (
            'Thu thập, phân loại dữ liệu & Tính đại diện của mẫu',
            'Phân loại dữ liệu:\n'
            '• Dữ liệu định lượng (số liệu): đo đếm được bằng số (chiều cao, điểm số, thời gian).\n'
            '• Dữ liệu định tính (không phải số): tên loại, màu sắc, mức độ hài lòng.\n'
            'Tính đại diện: Mẫu khảo sát phải chọn ngẫu nhiên, khách quan trên đúng tổng thể quan tâm. Khảo sát một nhóm nhỏ thiên lệch (ví dụ chỉ hỏi học sinh CLB bóng đá về môn thể thao yêu thích) thì KHÔNG đại diện cho cả trường.',
            'Ví dụ: Để tìm hiểu phương tiện đi học của toàn trường 600 học sinh, bạn An chỉ khảo sát 30 bạn lớp 7A. Kết quả có đại diện cho toàn trường không?\n'
            'Bước 1: Đối tượng muốn kết luận là toàn trường (khối 6, 7, 8, 9).\n'
            'Bước 2: Mẫu chỉ lấy ở một lớp 7A (cùng độ tuổi, cùng khu vực) nên thiếu khách quan.\n'
            'Bước 3: Kết luận: Dữ liệu chỉ phản ánh lớp 7A, chưa đủ tính đại diện cho toàn trường.',
            'Lỗi hay sai: Suy rộng kết quả của một lớp hay một nhóm nhỏ thành kết luận chung cho toàn trường hoặc toàn xã hội.'
        ),
        (
            'Biểu đồ hình quạt tròn (tỉ lệ phần trăm các phần)',
            'Biểu đồ hình quạt tròn dùng để biểu diễn TỈ LỆ PHẦN TRĂM của từng thành phần trong một tổng thể (tổng luôn bằng 100%).\n'
            'Quy tắc đổi giữa phần trăm và góc ở tâm:\n'
            '• Cả hình tròn ứng với 100% và góc ở tâm 360°.\n'
            '• Tỉ lệ p% ứng với góc ở tâm: (p / 100) · 360° = 3,6° · p.\n'
            '• Tìm số lượng của nhóm chiếm p%: Tổng số lượng × p%.',
            'Ví dụ: Lớp có 30 bạn gồm 15 đi bộ, 9 đi xe đạp, 6 đi xe buýt. Tính tỉ lệ % và góc ở tâm từng hình quạt.\n'
            'Bước 1: Tính tỉ lệ %: Đi bộ 15/30 = 50%; Xe đạp 9/30 = 30%; Xe buýt 6/30 = 20%.\n'
            'Bước 2: Đổi sang góc ở tâm: 50% × 360° = 180°; 30% × 360° = 108°; 20% × 360° = 72°.\n'
            'Bước 3: Kiểm tra tổng: 50% + 30% + 20% = 100% và 180° + 108° + 72° = 360° (đúng).',
            'Lỗi hay sai: Quên kiểm tra tổng các phần trăm có bằng 100% không, hoặc lấy thẳng số lượng (15°) làm góc ở tâm.'
        ),
        (
            'Biểu đồ đoạn thẳng (xu hướng thay đổi theo thời gian)',
            'Biểu đồ đoạn thẳng dùng để biểu diễn sự THAY ĐỔI của một đại lượng theo THỜI GIAN (ngày, tháng, năm).\n'
            'Cách đọc chuẩn:\n'
            '• Trục ngang ghi các mốc thời gian; trục đứng ghi giá trị và đơn vị.\n'
            '• Đoạn thẳng đi lên → đại lượng tăng; đi xuống → giảm; nằm ngang → không đổi.\n'
            '• Độ dốc càng lớn → tốc độ tăng/giảm càng nhanh.',
            'Ví dụ: Số học sinh đi bộ trong 3 ngày thứ Hai, Ba, Tư lần lượt là 15, 18, 12. Nhận xét xu hướng.\n'
            'Bước 1: Từ thứ Hai sang thứ Ba: tăng từ 15 lên 18 (tăng 3 bạn, đoạn thẳng đi lên).\n'
            'Bước 2: Từ thứ Ba sang thứ Tư: giảm từ 18 xuống 12 (giảm 6 bạn, đoạn thẳng đi xuống dốc hơn).\n'
            'Bước 3: Kết luận: Số bạn đi bộ cao nhất vào thứ Ba và giảm mạnh vào thứ Tư.',
            'Lỗi hay sai: Dùng biểu đồ hình quạt tròn để vẽ dữ liệu biến thiên theo thời gian, hoặc không nhìn kỹ vạch gốc trên trục đứng (trục bị cắt gốc làm độ dốc trông phóng đại).'
        ),
    ],
    'G07T13': [
        (
            'Biến cố chắc chắn, không thể & Ngẫu nhiên',
            'Trong một phép thử ngẫu nhiên (gieo xúc xắc, rút thẻ, quay vòng quay):\n'
            '• Biến cố CHẮC CHẮN: Luôn xảy ra trong mọi lần thử (xác suất bằng 1).\n'
            '• Biến cố KHÔNG THỂ: Không bao giờ xảy ra (xác suất bằng 0).\n'
            '• Biến cố NGẪU NHIÊN: Có thể xảy ra hoặc không xảy ra (0 < P < 1).',
            'Ví dụ: Gieo một con xúc xắc 6 mặt cân đối. Phân loại các biến cố:\n'
            'A: "Số chấm nhỏ hơn 7"; B: "Số chấm bằng 8"; C: "Số chấm là số chẵn".\n'
            'Bước 1: Các kết quả có thể là {1; 2; 3; 4; 5; 6}.\n'
            'Bước 2: Mọi mặt đều < 7 → A chắc chắn (P = 1). Không có mặt 8 → B không thể (P = 0).\n'
            'Bước 3: Mặt chẵn {2; 4; 6} có thể ra hoặc không → C là biến cố ngẫu nhiên.',
            'Lỗi hay sai: Thấy một sự kiện rất khó xảy ra liền gọi là biến cố không thể, hoặc rất dễ xảy ra liền gọi là chắc chắn.'
        ),
        (
            'Xác suất của biến cố đồng khả năng',
            'Khi phép thử có n kết quả CÓ THỂ XẢY RA và ĐỒNG KHẢ NĂNG (công bằng như nhau), trong đó có m kết quả THUẬN LỢI cho biến cố A:\n'
            '• Công thức xác suất: P(A) = m / n.\n'
            'Tính chất: 0 ≤ P(A) ≤ 1; kết quả viết dưới dạng phân số tối giản, số thập phân hoặc phần trăm.',
            'Ví dụ: Trong hộp có 10 thẻ đánh số từ 1 đến 10. Rút ngẫu nhiên 1 thẻ. Tính xác suất rút được số chia hết cho 3.\n'
            'Bước 1: Tổng số kết quả đồng khả năng: n = 10.\n'
            'Bước 2: Các kết quả thuận lợi (chia hết cho 3): {3; 6; 9} → có m = 3 kết quả.\n'
            'Bước 3: Xác suất P = 3/10 = 0,3 (hay 30%).',
            'Lỗi hay sai: Đếm thiếu phần tử hoặc tính P = n/m (lớn hơn 1), hoặc dùng công thức m/n khi các kết quả KHÔNG đồng khả năng.'
        ),
        (
            'So sánh khả năng xảy ra & Liên hệ thực tế',
            'Quy tắc so sánh:\n'
            '• Biến cố nào có số kết quả thuận lợi lớn hơn (trong cùng phép thử đồng khả năng) thì có xác suất LỚN HƠN (dễ xảy ra hơn).\n'
            '• Tổng xác suất của biến cố A và biến cố đối "không xảy ra A" luôn bằng 1: P(không A) = 1 − P(A).',
            'Ví dụ: Hộp có 5 bi đỏ, 3 bi xanh, 2 bi vàng cùng kích thước. Rút ngẫu nhiên 1 bi. Tính xác suất rút được bi không phải màu đỏ.\n'
            'Bước 1: Tổng số bi: n = 5 + 3 + 2 = 10.\n'
            'Bước 2: Xác suất rút được bi đỏ: P(đỏ) = 5/10 = 1/2.\n'
            'Bước 3: Xác suất không phải bi đỏ: P = 1 − 1/2 = 1/2 (kiểm tra: 3 + 2 = 5 bi xanh/vàng ⇒ 5/10 = 1/2, khớp).',
            'Lỗi hay sai: Nghĩ rằng trong túi có 3 màu (đỏ, xanh, vàng) nên xác suất mỗi màu đều là 1/3 — sai vì số lượng bi mỗi màu khác nhau!'
        ),
    ],
}

GRADE8_LESSONS = {
    'G08T01': [
        (
            'Đơn thức nhiều biến, đơn thức đồng dạng & Bậc',
            '• Đơn thức là biểu thức đại số chỉ gồm một số, một biến hoặc một tích giữa các số và các biến.\n'
            '• Đơn thức thu gọn có dạng: (hệ số) × (các biến viết một lần với số mũ nguyên dương).\n'
            '• Bậc của đơn thức (khác 0) là TỔNG số mũ của tất cả các biến.\n'
            '• Hai đơn thức đồng dạng có cùng hệ số khác 0 và CÙNG PHẦN BIẾN (ví dụ 3x²y và −5x²y); cộng/trừ chúng bằng cách cộng/trừ hệ số và giữ nguyên phần biến.',
            'Ví dụ: Thu gọn và tìm bậc của đơn thức A = (−2x²y)(3xy³).\n'
            'Bước 1: Nhân hệ số với hệ số, nhân các lũy thừa cùng biến: A = (−2 · 3)(x² · x)(y · y³).\n'
            'Bước 2: Thu gọn: A = −6x³y⁴.\n'
            'Bước 3: Hệ số là −6; bậc của đơn thức là 3 + 4 = 7.',
            'Lỗi hay sai: Nhầm 3x²y và 3xy² là đồng dạng (phần biến khác nhau nên KHÔNG cộng lại được!), hoặc quên cộng số mũ 1 của biến x trong x² · x = x³.'
        ),
        (
            'Đa thức nhiều biến & Cộng, trừ đa thức',
            '• Đa thức nhiều biến là tổng của các đơn thức. Bậc của đa thức thu gọn (khác 0) là bậc CAO NHẤT trong các hạng tử của nó.\n'
            '• Cộng/trừ hai đa thức: Viết nối hai đa thức (nhớ đặt dấu ngoặc), bỏ ngoặc theo quy tắc dấu (gặp dấu "−" trước ngoặc phải đổi dấu TẤT CẢ hạng tử bên trong), rồi nhóm các đơn thức đồng dạng.',
            'Ví dụ: Cho P = 2x² + 3xy − y² và Q = x² − 2xy + 4y². Tính P − Q và tìm bậc kết quả.\n'
            'Bước 1: Viết P − Q = (2x² + 3xy − y²) − (x² − 2xy + 4y²).\n'
            'Bước 2: Bỏ ngoặc đổi dấu Q: 2x² + 3xy − y² − x² + 2xy − 4y².\n'
            'Bước 3: Gom đồng dạng: (2x² − x²) + (3xy + 2xy) + (−y² − 4y²) = x² + 5xy − 5y² (bậc 2).',
            'Lỗi hay sai: Khi tính P − Q, quên đổi dấu hạng tử −2xy thành +2xy hoặc +4y² thành −4y².'
        ),
        (
            'Nhân đa thức & Chia đa thức cho đơn thức',
            '• Nhân đơn thức với đa thức: A(B + C) = AB + AC.\n'
            '• Nhân đa thức với đa thức: (A + B)(C + D) = AC + AD + BC + BD.\n'
            '• Chia đa thức cho đơn thức (khi mọi hạng tử của đa thức đều chia hết cho đơn thức): Chia TỪNG hạng tử của đa thức cho đơn thức rồi cộng các thương lại.\n'
            '• Điều kiện chia hết: Mọi biến của đơn thức chia đều phải có mặt trong từng hạng tử của đa thức với số mũ lớn hơn hoặc bằng.',
            'Ví dụ: Tính (6x³y² − 4x²y + 2xy) : (2xy) (với x, y ≠ 0).\n'
            'Bước 1: Chia từng hạng tử cho 2xy: (6x³y² : 2xy) − (4x²y : 2xy) + (2xy : 2xy).\n'
            'Bước 2: Thực hiện từng phép chia: 3x²y − 2x + 1.\n'
            'Bước 3: Kiểm tra nhân ngược: 2xy(3x²y − 2x + 1) = 6x³y² − 4x²y + 2xy (đúng).',
            'Lỗi hay sai: Viết 2xy : 2xy = 0 thay vì bằng 1, hoặc chỉ chia hạng tử đầu tiên rồi giữ nguyên các hạng tử sau.'
        ),
    ],
    'G08T02': [
        (
            'Ba hằng đẳng thức bậc hai cốt lõi',
            'Bắt buộc thuộc lòng theo cả hai chiều (khai triển và viết gọn):\n'
            '1) Bình phương của một tổng: (A + B)² = A² + 2AB + B².\n'
            '2) Bình phương của một hiệu: (A − B)² = A² − 2AB + B².\n'
            '3) Hiệu hai bình phương: A² − B² = (A − B)(A + B).\n'
            'Chú ý: (A − B)² = (B − A)² vì hai số đối nhau có cùng bình phương.',
            'Ví dụ: Khai triển (2x − 3y)² và tính nhanh 99² − 1.\n'
            'Bước 1: Với A = 2x, B = 3y: (2x − 3y)² = (2x)² − 2(2x)(3y) + (3y)².\n'
            'Bước 2: Thu gọn: 4x² − 12xy + 9y².\n'
            'Bước 3: Áp dụng hiệu hai bình phương: 99² − 1² = (99 − 1)(99 + 1) = 98 · 100 = 9 800.',
            'Lỗi hay sai: Quên số hạng giữa 2AB (viết sai (a + b)² = a² + b²), hoặc quên bình phương hệ số (viết (2x)² = 2x² thay vì 4x²).'
        ),
        (
            'Lập phương của một tổng và một hiệu',
            'Công thức bậc ba (hệ số 1 – 3 – 3 – 1):\n'
            '4) Lập phương của một tổng: (A + B)³ = A³ + 3A²B + 3AB² + B³.\n'
            '5) Lập phương của một hiệu: (A − B)³ = A³ − 3A²B + 3AB² − B³.\n'
            'Mẹo nhớ dấu: Dấu cộng thì toàn dấu "+"; dấu trừ thì dấu xen kẽ "+  −  +  −"; bậc của A giảm dần (3→2→1→0), bậc của B tăng dần (0→1→2→3).',
            'Ví dụ: Khai triển (x − 2)³ và viết gọn x³ + 6x² + 12x + 8.\n'
            'Bước 1: (x − 2)³ = x³ − 3 · x² · 2 + 3 · x · 2² − 2³ = x³ − 6x² + 12x − 8.\n'
            'Bước 2: Nhận dạng x³ + 6x² + 12x + 8 = x³ + 3 · x² · 2 + 3 · x · 2² + 2³.\n'
            'Bước 3: Viết gọn thành (x + 2)³.',
            'Lỗi hay sai: Nhầm dấu hạng tử thứ ba của (A − B)³ thành −3AB² thay vì +3AB².'
        ),
        (
            'Tổng và hiệu hai lập phương',
            'Công thức tách nhân tử bậc ba:\n'
            '6) Tổng hai lập phương: A³ + B³ = (A + B)(A² − AB + B²).\n'
            '7) Hiệu hai lập phương: A³ − B³ = (A − B)(A² + AB + B²).\n'
            'Mẹo nhớ: Ngoặc đầu CÙNG DẤU với đề bài; ngoặc sau là "bình phương thiếu" (chỉ có ±AB chứ KHÔNG có hệ số 2) và TRÁI DẤU với ngoặc đầu!',
            'Ví dụ: Phân tích 8x³ − 27 thành nhân tử.\n'
            'Bước 1: Viết dưới dạng hiệu hai lập phương: (2x)³ − 3³.\n'
            'Bước 2: Áp dụng A³ − B³ với A = 2x, B = 3: (2x − 3)[(2x)² + (2x)(3) + 3²].\n'
            'Bước 3: Thu gọn: (2x − 3)(4x² + 6x + 9).',
            'Lỗi hay sai: Nhầm bình phương thiếu thành bình phương đủ (viết nhầm 4x² + 12x + 9 thay vì 4x² + 6x + 9) hoặc nhầm dấu giữa A³ − B³ với (A − B)³.'
        ),
    ],
    'G08T03': [
        (
            'Đặt nhân tử chung & Dùng hằng đẳng thức',
            'Phân tích đa thức thành nhân tử là biến đổi đa thức thành TÍCH của các đa thức.\n'
            'Nguyên tắc ưu tiên SỐ 1: LUÔN kiểm tra ĐẶT NHÂN TỬ CHUNG trước!\n'
            '• Tìm ƯCLN các hệ số nguyên và lũy thừa nhỏ nhất của các biến chung.\n'
            '• Đôi khi cần đổi dấu để làm xuất hiện nhân tử chung: B − A = −(A − B).\n'
            '• Sau khi đặt nhân tử chung, kiểm tra phần trong ngoặc có dùng tiếp được 7 hằng đẳng thức không.',
            'Ví dụ: Phân tích đa thức 2x³ − 8x thành nhân tử.\n'
            'Bước 1: Đặt nhân tử chung 2x: 2x³ − 8x = 2x(x² − 4).\n'
            'Bước 2: Nhận ra x² − 4 = x² − 2² là hiệu hai bình phương.\n'
            'Bước 3: Phân tích triệt để: 2x(x − 2)(x + 2).',
            'Lỗi hay sai: Dừng lại quá sớm ở 2x(x² − 4) mà chưa phân tích triệt để, hoặc khi đặt nhân tử chung ra ngoài thì bỏ sót số 1 (viết x² + x = x(x) thay vì x(x + 1)).'
        ),
        (
            'Nhóm hạng tử & Tách hạng tử bậc hai',
            '• Nhóm hạng tử: Khi không có nhân tử chung cho cả đa thức, hãy nhóm 2 hoặc 3 hạng tử sao cho sau khi phân tích từng nhóm lại xuất hiện nhân tử chung mới hoặc hằng đẳng thức A² − B².\n'
            '• Tách hạng tử cho tam thức ax² + bx + c: Tìm hai số m, n sao cho m + n = b và m · n = a · c, rồi tách bx = mx + nx và nhóm.',
            'Ví dụ: Phân tích x² − 5x + 6 thành nhân tử.\n'
            'Bước 1: Tìm hai số có tổng −5 và tích 1 · 6 = 6 → đó là −2 và −3.\n'
            'Bước 2: Tách −5x = −2x − 3x: x² − 2x − 3x + 6 = x(x − 2) − 3(x − 2).\n'
            'Bước 3: Đặt nhân tử chung (x − 2): (x − 2)(x − 3).',
            'Lỗi hay sai: Khi đặt dấu "−" ra ngoài ngoặc nhóm −3x + 6, quên đổi dấu +6 thành −2 (viết sai −3(x + 2) thay vì −3(x − 2)).'
        ),
        (
            'Ứng dụng phân tích nhân tử để giải phương trình tích & tính nhanh',
            'Quy tắc giải phương trình tích: A(x) · B(x) = 0 ⇔ A(x) = 0 hoặc B(x) = 0.\n'
            'Chiến lược giải: Chuyển hết các hạng tử sang vế trái (để vế phải bằng 0), phân tích vế trái thành nhân tử, rồi giải từng phương trình bậc nhất.',
            'Ví dụ: Tìm x biết x(x − 3) − 2x + 6 = 0.\n'
            'Bước 1: Nhóm hai hạng tử cuối: x(x − 3) − 2(x − 3) = 0.\n'
            'Bước 2: Đặt nhân tử chung (x − 3): (x − 3)(x − 2) = 0.\n'
            'Bước 3: Suy ra x − 3 = 0 hoặc x − 2 = 0 ⇒ x = 3 hoặc x = 2.',
            'Lỗi hay sai: Chia cả hai vế của phương trình cho biểu thức chứa ẩn (ví dụ chia x(x − 3) = 2(x − 3) cho x − 3 sẽ làm MẤT nghiệm x = 3!).'
        ),
    ],
    'G08T04': [
        (
            'Phân thức đại số, Điều kiện xác định & Rút gọn',
            '• Phân thức đại số có dạng A/B với A, B là các đa thức và B khác đa thức 0.\n'
            '• Điều kiện xác định (ĐKXĐ): Cho mẫu thức B ≠ 0 (luôn đặt ĐKXĐ TRƯỚC KHI rút gọn!).\n'
            '• Rút gọn phân thức: Phân tích cả tử và mẫu thành nhân tử → chia cả tử và mẫu cho nhân tử chung.\n'
            '• Quy tắc đổi dấu: A/B = (−A)/(−B) và −(A/B) = (−A)/B = A/(−B).',
            'Ví dụ: Tìm điều kiện xác định (ĐKXĐ) rồi rút gọn A = (x² − 1)/(x² − x).\n'
            'Bước 1: ĐKXĐ: x² − x ≠ 0 ⇔ x(x − 1) ≠ 0 ⇔ x ≠ 0 và x ≠ 1.\n'
            'Bước 2: Phân tích tử và mẫu: A = [(x − 1)(x + 1)] / [x(x − 1)].\n'
            'Bước 3: Chia cả tử và mẫu cho (x − 1) ≠ 0: A = (x + 1)/x (với x ≠ 0, x ≠ 1).',
            'Chỉ chia cả tử và mẫu cho một nhân tử chung khác 0. Trong (x + 2)/x, em không thể gạch hai chữ x vì x chỉ là một số hạng của tổng ở tử. Trong ví dụ trên, sau khi rút gọn vẫn phải giữ x ≠ 0 và x ≠ 1 vì hai giá trị này làm mẫu ban đầu bằng 0.'
        ),
        (
            'Quy đồng mẫu thức & Cộng, trừ phân thức',
            'Quy trình 4 bước:\n'
            '• Bước 1: Phân tích các mẫu thức thành nhân tử (đổi dấu nếu thấy A − B và B − A).\n'
            '• Bước 2: Tìm Mẫu thức chung (MTC) = tích tất cả các nhân tử chung và riêng, mỗi nhân tử lấy số mũ LỚN NHẤT.\n'
            '• Bước 3: Quy đồng tử và mẫu bằng nhân tử phụ tương ứng.\n'
            '• Bước 4: Cộng/trừ tử thức, giữ nguyên mẫu chung, rồi rút gọn kết quả cuối.',
            'Ví dụ: Tính 1/(x − 1) − 2/(x² − 1) (với x ≠ ±1).\n'
            'Bước 1: Phân tích mẫu: x² − 1 = (x − 1)(x + 1) → MTC là (x − 1)(x + 1).\n'
            'Bước 2: Quy đồng: (x + 1)/[(x − 1)(x + 1)] − 2/[(x − 1)(x + 1)].\n'
            'Bước 3: Trừ tử và rút gọn: (x + 1 − 2)/[(x − 1)(x + 1)] = (x − 1)/[(x − 1)(x + 1)] = 1/(x + 1).',
            'Lỗi hay sai: Khi trừ hai phân thức có tử là đa thức, quên đặt dấu ngoặc cho tử thức thứ hai nên sai dấu các hạng tử phía sau.'
        ),
        (
            'Nhân, chia phân thức & Tính giá trị biểu thức',
            '• Nhân phân thức: (A/B) · (C/D) = (A · C)/(B · D) — nên phân tích thành nhân tử để rút gọn chéo ngay.\n'
            '• Chia phân thức: (A/B) : (C/D) = (A/B) · (D/C) (ĐKXĐ phải thêm C ≠ 0 vì C là tử của phân thức chia!).\n'
            '• Tính giá trị tại x = x₀: Luôn kiểm tra x₀ có THỎA MÃN ĐKXĐ không trước khi thay vào biểu thức đã rút gọn.',
            'Ví dụ: Thực hiện phép chia [(x² − 4)/(x + 1)] : [(x − 2)/(x + 1)] (với x ≠ −1, x ≠ 2).\n'
            'Bước 1: Nhân với nghịch đảo: [(x − 2)(x + 2)/(x + 1)] · [(x + 1)/(x − 2)].\n'
            'Bước 2: Rút gọn chéo nhân tử chung (x + 1) và (x − 2).\n'
            'Bước 3: Kết quả là x + 2 (với x ≠ −1, x ≠ 2).',
            'Lỗi hay sai: Trong phép chia (A/B) : (C/D), quên đặt điều kiện C ≠ 0 (nếu C = 0 thì phân thức chia bằng 0, phép chia không xác định!).'
        ),
    ],
    'G08T05': [
        (
            'Phương trình bậc nhất một ẩn ax + b = 0 (a ≠ 0)',
            'Định nghĩa: Phương trình dạng ax + b = 0 với a, b là hai số đã cho và a ≠ 0 gọi là phương trình bậc nhất một ẩn.\n'
            'Hai quy tắc biến đổi tương đương:\n'
            '• Quy tắc chuyển vế: Chuyển hạng tử từ vế này sang vế kia thì phải ĐỔI DẤU.\n'
            '• Quy tắc nhân/chia: Nhân hoặc chia cả hai vế của phương trình với CÙNG MỘT SỐ KHÁC 0.\n'
            'Nghiệm duy nhất: x = −b/a.',
            'Ví dụ: Giải phương trình 3x − 7 = 5.\n'
            'Bước 1: Chuyển −7 sang vế phải thành +7: 3x = 5 + 7 = 12.\n'
            'Bước 2: Chia cả hai vế cho 3: x = 12 : 3 = 4.\n'
            'Bước 3: Kiểm tra: 3 · 4 − 7 = 12 − 7 = 5 (đúng). Vậy tập nghiệm S = {4}.',
            'Lỗi hay sai: Chuyển vế nhưng quên đổi dấu, hoặc chia nhầm 3x = 12 thành x = 12 − 3 = 9.'
        ),
        (
            'Phương trình đưa được về dạng ax + b = 0 (có ngoặc, có mẫu số)',
            'Quy trình 4 bước giải chuẩn:\n'
            '• Bước 1: Nếu có mẫu số là hằng số, quy đồng mẫu chung hai vế rồi KHỬ MẪU.\n'
            '• Bước 2: Bỏ dấu ngoặc (nhân phân phối cẩn thận dấu âm).\n'
            '• Bước 3: Chuyển các hạng tử chứa ẩn x về một vế, hằng số về vế kia.\n'
            '• Bước 4: Thu gọn về ax = c rồi chia cho a (nếu a ≠ 0).',
            'Ví dụ: Giải phương trình (x + 1)/2 − (x − 2)/3 = 1.\n'
            'Bước 1: Quy đồng mẫu chung 6 rồi khử mẫu: 3(x + 1) − 2(x − 2) = 6.\n'
            'Bước 2: Bỏ ngoặc: 3x + 3 − 2x + 4 = 6.\n'
            'Bước 3: Thu gọn và chuyển vế: x + 7 = 6 ⇒ x = −1. Vậy S = {−1}.',
            'Lỗi hay sai: Khi khử mẫu quên nhân mẫu chung với số hạng không có mẫu (viết vế phải vẫn là 1 thay vì 6), hoặc sai dấu −2(x − 2) thành −2x − 4.'
        ),
        (
            'Nhận diện phương trình vô nghiệm & Vô số nghiệm',
            'Sau khi thu gọn phương trình về dạng a · x = c:\n'
            '• Nếu a ≠ 0: Phương trình có NGHIỆM DUY NHẤT x = c/a.\n'
            '• Nếu a = 0 và c ≠ 0 (dạng 0x = 5): Phương trình VÔ NGHIỆM (S = ∅).\n'
            '• Nếu a = 0 và c = 0 (dạng 0x = 0): Phương trình có VÔ SỐ NGHIỆM (nghiệm đúng với mọi x ∈ ℝ).',
            'Ví dụ: Giải hai phương trình: (a) 2(x − 1) = 2x + 3; (b) 3x + 6 = 3(x + 2).\n'
            'Bước 1: Câu (a): 2x − 2 = 2x + 3 ⇔ 0x = 5 (vô lí) ⇒ phương trình vô nghiệm.\n'
            'Bước 2: Câu (b): 3x + 6 = 3x + 6 ⇔ 0x = 0 (luôn đúng) ⇒ phương trình nghiệm đúng với mọi x ∈ ℝ.',
            'Lỗi hay sai: Thấy 0x = 0 liền kết luận nghiệm là x = 0, hoặc thấy 0x = 5 liền viết x = 5/0.'
        ),
    ],
    'G08T06': [
        (
            'Quy trình 3 bước lập phương trình từ bài toán thực tế',
            'Mọi bài toán lời văn đều giải theo đúng 3 bước chuẩn:\n'
            '• Bước 1 (Lập phương trình): Chọn ẩn số (kèm đơn vị và ĐIỀU KIỆN thích hợp: nguyên dương, lớn hơn 0...); biểu diễn các đại lượng chưa biết qua ẩn; lập phương trình từ mối liên hệ của đề.\n'
            '• Bước 2 (Giải phương trình): Giải tìm giá trị của ẩn.\n'
            '• Bước 3 (Kiểm tra & Kết luận): Đối chiếu nghiệm với điều kiện đặt ra, rồi trả lời đúng câu hỏi của đề bài.',
            'Ví dụ: Tổng hai số là 35, số lớn hơn số bé 7 đơn vị. Tìm hai số đó.\n'
            'Bước 1: Gọi số bé là x (x ∈ ℝ) ⇒ số lớn là x + 7. Phương trình: x + (x + 7) = 35.\n'
            'Bước 2: Giải: 2x + 7 = 35 ⇒ 2x = 28 ⇒ x = 14.\n'
            'Bước 3: Kết luận: Số bé là 14, số lớn là 14 + 7 = 21. (Kiểm tra: 14 + 21 = 35, đúng).',
            'Lỗi hay sai: Quên đặt đơn vị và điều kiện cho ẩn (như số người phải là số nguyên dương), hoặc tìm ra ẩn x nhưng đề lại hỏi đại lượng khác (như số lớn hoặc chu vi).'
        ),
        (
            'Bài toán Chuyển động & Bảng s – v – t',
            'Công thức cốt lõi: s = v · t  ⇔  v = s / t  ⇔  t = s / v (chú ý đổi phút sang giờ: 30 phút = 1/2 giờ; 15 phút = 1/4 giờ).\n'
            'Mẹo lập bảng: Kẻ bảng 3 cột (Quãng đường s, Vận tốc v, Thời gian t) và 2 dòng (Lúc đi / Lúc về, hoặc Xe 1 / Xe 2). Chọn đại lượng đề hỏi làm ẩn x, viết các ô còn lại theo x, rồi dùng dữ kiện chênh lệch thời gian hoặc tổng quãng đường để lập phương trình.',
            'Ví dụ: Một ô tô đi từ A đến B với vận tốc 50 km/h, lúc về đi với vận tốc 40 km/h nên thời gian về nhiều hơn thời gian đi 30 phút. Tính quãng đường AB.\n'
            'Bước 1: Đổi 30 phút = 1/2 giờ. Gọi quãng đường AB là x (km, x > 0).\n'
            'Bước 2: Thời gian đi là x/50 (h), thời gian về là x/40 (h). Phương trình: x/40 − x/50 = 1/2.\n'
            'Bước 3: Quy đồng mẫu 200: 5x − 4x = 100 ⇒ x = 100 (thỏa mãn). Vậy AB = 100 km.',
            'Lỗi hay sai: Quên đổi 30 phút thành 0,5 giờ (để nguyên là 30!), hoặc trừ ngược thời gian (lấy thời gian đi trừ thời gian về ra số âm).'
        ),
        (
            'Bài toán Năng suất, Phần trăm & Hình học',
            '• Bài toán Năng suất: (Khối lượng công việc) = (Năng suất) × (Thời gian). Nếu làm chung cả công việc thì coi tổng công việc bằng 1.\n'
            '• Bài toán Phần trăm: Tăng p% → nhân với (1 + p/100); Giảm p% → nhân với (1 − p/100).\n'
            '• Bài toán Hình học: Đổi chu vi chữ nhật thành nửa chu vi (dài + rộng = C/2) trước khi đặt ẩn.',
            'Ví dụ: Một hình chữ nhật có chu vi 48 m, chiều dài hơn chiều rộng 4 m. Tính diện tích.\n'
            'Bước 1: Nửa chu vi là 48 : 2 = 24 (m). Gọi chiều rộng là x (m, 0 < x < 24) ⇒ chiều dài là x + 4.\n'
            'Bước 2: Phương trình: x + (x + 4) = 24 ⇒ 2x = 20 ⇒ x = 10 (m). Chiều dài là 14 m.\n'
            'Bước 3: Diện tích hình chữ nhật là 10 · 14 = 140 (m²).',
            'Lỗi hay sai: Đặt phương trình x + (x + 4) = 48 (quên chia đôi chu vi để lấy nửa chu vi!).'
        ),
    ],
    'G08T07': [
        (
            'Khái niệm Hàm số & Mặt phẳng tọa độ Oxy',
            '• Hàm số: Nếu đại lượng y phụ thuộc vào đại lượng x sao cho với mỗi giá trị của x ta xác định được DUY NHẤT một giá trị tương ứng của y thì y là hàm số của x (kí hiệu y = f(x)).\n'
            '• Mặt phẳng tọa độ Oxy: Gồm trục hoành Ox (nằm ngang) và trục tung Oy (thẳng đứng) vuông góc tại gốc O(0; 0).\n'
            '• Tọa độ điểm M(x₀; y₀): Viết HOÀNH ĐỘ x₀ TRƯỚC, TUNG ĐỘ y₀ SAU.\n'
            '• Điểm nằm trên trục Ox có y = 0; điểm nằm trên trục Oy có x = 0.',
            'Ví dụ: Cho hàm số y = f(x) = 2x − 3. Tính f(0), f(2) và kiểm tra điểm A(3; 3) có thuộc đồ thị không.\n'
            'Bước 1: f(0) = 2(0) − 3 = −3; f(2) = 2(2) − 3 = 1.\n'
            'Bước 2: Thay x = 3 vào công thức hàm số: y = 2(3) − 3 = 3.\n'
            'Bước 3: Vì tung độ tính được bằng đúng tung độ điểm A (3 = 3) nên A(3; 3) thuộc đồ thị.',
            'Lỗi hay sai: Viết ngược tọa độ thành (y; x) hoặc nhầm điểm (0; 3) nằm trên trục hoành Ox (thực tế x = 0 nên nó nằm trên trục tung Oy).'
        ),
        (
            'Hàm số bậc nhất y = ax + b (a ≠ 0) & Cách vẽ đồ thị',
            '• Hàm số bậc nhất có dạng y = ax + b (a ≠ 0). Đồ thị của nó là một ĐƯỜNG THẲNG.\n'
            '• Nếu b = 0 (y = ax): đường thẳng đi qua gốc tọa độ O(0; 0) và điểm A(1; a).\n'
            '• Nếu b ≠ 0: Cách vẽ chuẩn qua 2 giao điểm với hai trục tọa độ:\n'
            '  – Cho x = 0 ⇒ y = b → điểm P(0; b) trên trục Oy.\n'
            '  – Cho y = 0 ⇒ x = −b/a → điểm Q(−b/a; 0) trên trục Ox.\n'
            '  – Kẻ đường thẳng đi qua P và Q.',
            'Ví dụ: Tìm tọa độ hai giao điểm với trục tọa độ của đường thẳng y = 2x − 4.\n'
            'Bước 1: Cho x = 0 ⇒ y = −4 → cắt trục Oy tại P(0; −4).\n'
            'Bước 2: Cho y = 0 ⇒ 2x − 4 = 0 ⇒ x = 2 → cắt trục Ox tại Q(2; 0).\n'
            'Bước 3: Vẽ đường thẳng đi qua hai điểm P(0; −4) và Q(2; 0).',
            'Lỗi hay sai: Quên điều kiện a ≠ 0 khi nhận diện hàm bậc nhất (nếu a = 0 thì y = b là hàm hằng, không phải bậc nhất).'
        ),
        (
            'Hệ số góc a & Vị trí tương đối của hai đường thẳng',
            'Xét hai đường thẳng (d): y = ax + b (a ≠ 0) và (d′): y = a′x + b′ (a′ ≠ 0):\n'
            '• Hệ số góc a quyết định độ dốc: a > 0 đường đi lên (góc nhọn với chiều dương Ox); a < 0 đường đi xuống (góc tù).\n'
            '• Song song: (d) // (d′) ⇔ a = a′ và b ≠ b′.\n'
            '• Trùng nhau: (d) ≡ (d′) ⇔ a = a′ và b = b′.\n'
            '• Cắt nhau: (d) cắt (d′) ⇔ a ≠ a′ (tìm hoành độ giao điểm bằng phương trình ax + b = a′x + b′).',
            'Ví dụ: Tìm giao điểm của hai đường thẳng y = 3x + 10 và y = 5x + 4.\n'
            'Bước 1: Vì a = 3 ≠ 5 = a′ nên hai đường thẳng cắt nhau.\n'
            'Bước 2: Giải phương trình hoành độ giao điểm: 3x + 10 = 5x + 4 ⇔ 2x = 6 ⇔ x = 3.\n'
            'Bước 3: Thay x = 3 vào một trong hai hàm: y = 3(3) + 10 = 19. Vậy giao điểm là M(3; 19).',
            'Lỗi hay sai: Khi kiểm tra hai đường thẳng song song, chỉ xét a = a′ mà quên điều kiện b ≠ b′ (nếu b = b′ thì hai đường TRÙNG NHAU!).'
        ),
    ],
    'G08T08': [
        (
            'Tứ giác lồi & Định lí tổng bốn góc',
            '• Tứ giác lồi là tứ giác luôn nằm về một phía của đường thẳng chứa bất kì cạnh nào của nó.\n'
            '• Định lí tổng các góc: Tổng bốn góc trong một tứ giác luôn bằng 360°: ∠A + ∠B + ∠C + ∠D = 360° (vì một đường chéo chia tứ giác thành 2 tam giác, mỗi tam giác 180°).',
            'Ví dụ: Tứ giác ABCD có ∠A = 80°, ∠B = 110°, ∠C = 75°. Tính ∠D.\n'
            'Bước 1: Áp dụng định lí tổng bốn góc: ∠A + ∠B + ∠C + ∠D = 360°.\n'
            'Bước 2: Tính ∠D = 360° − (80° + 110° + 75°) = 360° − 265° = 95°.\n'
            'Bước 3: Kiểm tra tổng: 80° + 110° + 75° + 95° = 360° (đúng).',
            'Lỗi hay sai: Quên rằng tổng 4 góc tứ giác là 360° (nhầm thành 180° như tam giác).'
        ),
        (
            'Hình thang & Hình thang cân',
            '• Hình thang: Tứ giác có 2 cạnh đối song song (gọi là hai đáy).\n'
            '• Hình thang cân: Hình thang có 2 góc kề một đáy bằng nhau.\n'
            'Tính chất hình thang cân:\n'
            '  1) Hai cạnh bên bằng nhau.\n'
            '  2) Hai đường chéo bằng nhau.\n'
            'Dấu hiệu nhận biết hình thang cân:\n'
            '  • Hình thang có 2 góc kề một đáy bằng nhau, HOẶC\n'
            '  • Hình thang có 2 đường chéo bằng nhau.',
            'Ví dụ: Cho hình thang cân ABCD (AB // CD) có ∠D = 70°. Tính các góc còn lại.\n'
            'Bước 1: Vì hình thang cân có hai góc kề đáy CD bằng nhau nên ∠C = ∠D = 70°.\n'
            'Bước 2: Vì AB // CD nên ∠A và ∠D là hai góc trong cùng phía bù nhau: ∠A = 180° − 70° = 110°.\n'
            'Bước 3: Tương tự ∠B = ∠A = 110°.',
            'Lỗi hay sai: Nghĩ "hình thang có hai cạnh bên bằng nhau là hình thang cân" — SAI! Hình bình hành cũng là hình thang có hai cạnh bên bằng nhau nhưng không phải hình thang cân (trừ khi là hình chữ nhật).'
        ),
        (
            'Hình bình hành: Tính chất & 5 dấu hiệu nhận biết',
            'Định nghĩa: Tứ giác có các cạnh đối song song.\n'
            'Tính chất: Các cạnh đối bằng nhau; các góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm của mỗi đường.\n'
            '5 dấu hiệu nhận biết tứ giác là hình bình hành:\n'
            '1) Các cạnh đối song song.\n'
            '2) Các cạnh đối bằng nhau.\n'
            '3) Một cặp cạnh đối VỪA SONG SONG VỪA BẰNG NHAU.\n'
            '4) Các góc đối bằng nhau.\n'
            '5) Hai đường chéo cắt nhau tại trung điểm mỗi đường.',
            'Ví dụ: Cho ΔABC, M là trung điểm BC. Lấy D sao cho M là trung điểm AD. Chứng minh ABDC là hình bình hành.\n'
            'Bước 1: Nối A với B, B với D, D với C rồi C với A. Trong tứ giác ABDC vừa vẽ, AD và BC nối hai cặp đỉnh đối diện.\n'
            'Bước 2: Theo giả thiết, M vừa là trung điểm BC vừa là trung điểm AD.\n'
            'Bước 3: Mỗi đường chéo chia đường kia thành hai phần bằng nhau. Vì vậy ABDC là hình bình hành.',
            'Lỗi hay sai: Ghép nhầm hai cặp cạnh khác nhau (một cặp song song, cặp KIA bằng nhau — đó có thể là hình thang cân chứ không phải hình bình hành!). Phải là CÙNG MỘT CẶP cạnh đối vừa song song vừa bằng nhau.'
        ),
    ],
    'G08T09': [
        (
            'Hình chữ nhật & Đường trung tuyến ứng với cạnh huyền',
            '• Hình chữ nhật là tứ giác có 4 góc vuông (mọi tính chất của hình bình hành & hình thang cân + hai đường chéo BẰNG NHAU).\n'
            '• Dấu hiệu hay dùng: Tứ giác có 3 góc vuông; Hình bình hành có 1 góc vuông; Hình bình hành có 2 đường chéo bằng nhau.\n'
            '• Định lí vàng trong tam giác vuông: Đường trung tuyến ứng với cạnh huyền bằng NỬA cạnh huyền (AM = BC/2). Đảo lại: nếu trung tuyến bằng nửa cạnh đối diện thì tam giác đó vuông!',
            'Ví dụ: Cho ΔABC vuông tại A có AB = 6 cm, AC = 8 cm, trung tuyến AM. Tính AM.\n'
            'Bước 1: Áp dụng định lí Pythagore trong ΔABC vuông tại A: BC = √(6² + 8²) = √100 = 10 (cm).\n'
            'Bước 2: Vì AM là đường trung tuyến ứng với cạnh huyền BC nên AM = BC / 2.\n'
            'Bước 3: Suy ra AM = 10 : 2 = 5 (cm).',
            'Lỗi hay sai: Quên chứng minh tứ giác là hình bình hành trước khi dùng dấu hiệu "có 1 góc vuông" hoặc "2 đường chéo bằng nhau" để kết luận hình chữ nhật.'
        ),
        (
            'Hình thoi: Tính chất & Dấu hiệu nhận biết',
            '• Hình thoi là tứ giác có 4 cạnh bằng nhau.\n'
            '• Tính chất đặc trưng của 2 đường chéo hình thoi:\n'
            '  1) Hai đường chéo VUÔNG GÓC với nhau tại trung điểm mỗi đường.\n'
            '  2) Hai đường chéo là các ĐƯỜNG PHÂN GIÁC của các góc hình thoi.\n'
            '• Dấu hiệu hay dùng: Tứ giác có 4 cạnh bằng nhau; Hình bình hành có 2 cạnh kề bằng nhau; Hình bình hành có 2 đường chéo vuông góc; Hình bình hành có 1 đường chéo là phân giác của một góc.',
            'Ví dụ: Hình thoi ABCD có hai đường chéo AC = 12 cm, BD = 16 cm. Tính độ dài cạnh hình thoi và diện tích.\n'
            'Bước 1: Gọi O là giao điểm AC và BD ⇒ AC ⊥ BD, OA = 6 cm, OB = 8 cm.\n'
            'Bước 2: Trong ΔOAB vuông tại O: AB = √(6² + 8²) = 10 (cm).\n'
            'Bước 3: Diện tích hình thoi: S = (AC · BD)/2 = (12 · 16)/2 = 96 (cm²).',
            'Lỗi hay sai: Chỉ chứng minh tứ giác có 2 đường chéo vuông góc rồi kết luận hình thoi (cần có thêm cắt nhau tại TRUNG ĐIỂM mỗi đường, tức là hình bình hành trước!).'
        ),
        (
            'Hình vuông & Sơ đồ quan hệ các tứ giác đặc biệt',
            '• Hình vuông vừa là hình chữ nhật, vừa là hình thoi (4 góc vuông, 4 cạnh bằng nhau, 2 đường chéo bằng nhau, vuông góc tại trung điểm mỗi đường và là phân giác các góc).\n'
            '• Dấu hiệu chứng minh nhanh:\n'
            '  – Từ Hình chữ nhật → thêm 2 cạnh kề bằng nhau, HOẶC 2 đường chéo vuông góc, HOẶC 1 đường chéo là phân giác.\n'
            '  – Từ Hình thoi → thêm 1 góc vuông, HOẶC 2 đường chéo bằng nhau.',
            'Ví dụ: Hình vuông ABCD có cạnh a = 5 cm. Tính độ dài đường chéo AC.\n'
            'Bước 1: Xét ΔABC vuông cân tại B có AB = BC = 5 cm.\n'
            'Bước 2: Áp dụng định lí Pythagore: AC² = 5² + 5² = 50.\n'
            'Bước 3: Suy ra AC = √50 = 5√2 (cm). (Tổng quát: đường chéo hình vuông cạnh a là a√2).',
            'Lỗi hay sai: Chứng minh hình bình hành có 2 đường chéo bằng nhau rồi kết luận ngay hình vuông (thiếu điều kiện vuông góc — mới chỉ là hình chữ nhật!).'
        ),
    ],
    'G08T10': [
        (
            'Định lí Pythagore thuận & Cách tính cạnh trong tam giác vuông',
            'Định lí Pythagore: Trong một TAM GIÁC VUÔNG, bình phương cạnh huyền bằng tổng các bình phương của hai cạnh góc vuông:\n'
            '• c² = a² + b²  (với c là cạnh huyền đối diện góc vuông; a, b là hai cạnh góc vuông).\n'
            'Hệ quả tính nhanh:\n'
            '• Tìm cạnh huyền: c = √(a² + b²).\n'
            '• Tìm cạnh góc vuông: a = √(c² − b²).',
            'Ví dụ: Cho ΔABC vuông tại A, biết AB = 5 cm, BC = 13 cm. Tính cạnh AC.\n'
            'Bước 1: Xác định cạnh huyền là BC = 13 cm (đối diện góc vuông A).\n'
            'Bước 2: Áp dụng định lí Pythagore: AC² = BC² − AB² = 13² − 5² = 169 − 25 = 144.\n'
            'Bước 3: Suy ra AC = √144 = 12 (cm).',
            'Lỗi hay sai: Không xác định đúng cạnh huyền nên lấy hai cạnh đã cho cộng bình phương với nhau (viết sai AC² = 13² + 5²!). Luôn nhớ cạnh huyền là cạnh ĐỐI DIỆN GÓC VUÔNG.'
        ),
        (
            'Định lí Pythagore đảo & Các bộ ba Pythagore hay gặp',
            'Định lí Pythagore đảo: Nếu một tam giác có bình phương của CẠNH LỚN NHẤT bằng tổng bình phương hai cạnh còn lại thì tam giác đó là tam giác vuông (góc vuông đối diện cạnh lớn nhất).\n'
            'Các bộ ba số Pythagore siêu hữu ích nên nhớ:\n'
            '• (3; 4; 5) và bội số: (6; 8; 10), (9; 12; 15)...\n'
            '• (5; 12; 13), (8; 15; 17), (7; 24; 25).',
            'Ví dụ: Kiểm tra ΔMNP có MN = 9 cm, NP = 15 cm, MP = 12 cm có phải tam giác vuông không?\n'
            'Bước 1: Chọn cạnh lớn nhất là NP = 15 cm ⇒ NP² = 15² = 225.\n'
            'Bước 2: Tính tổng bình phương hai cạnh còn lại: MN² + MP² = 9² + 12² = 81 + 144 = 225.\n'
            'Bước 3: Vì NP² = MN² + MP² nên ΔMNP vuông tại M (định lí Pythagore đảo).',
            'Lỗi hay sai: Không chọn cạnh dài nhất đứng một mình một vế, hoặc kết luận sai đỉnh góc vuông (đỉnh góc vuông phải đối diện cạnh dài nhất NP, tức đỉnh M).'
        ),
        (
            'Ứng dụng Pythagore trong thực tế & Khoảng cách trên mặt phẳng tọa độ',
            'Chiến lược bài toán thực tế (chiếc thang tựa tường, dây néo cột cờ, đường chéo màn hình tivi):\n'
            '• Vẽ phác tam giác vuông mô hình hóa tình huống, ghi rõ đâu là cạnh huyền và hai cạnh góc vuông.\n'
            '• Đổi tất cả kích thước về cùng đơn vị (m hoặc cm) rồi áp dụng định lí Pythagore.\n'
            '• Khoảng cách giữa hai điểm A(x₁; y₁) và B(x₂; y₂): AB = √[(x₂ − x₁)² + (y₂ − y₁)²].',
            'Ví dụ: Chiếc thang tựa vào tường thẳng đứng, chân thang cách chân tường 1,5 m và đầu thang cao 2 m so với mặt đất. Tính chiều dài thang.\n'
            'Bước 1: Mặt đất và tường vuông góc nhau nên chiều dài thang là cạnh huyền c.\n'
            'Bước 2: Áp dụng Pythagore: c² = 1,5² + 2² = 2,25 + 4 = 6,25.\n'
            'Bước 3: Chiều dài thang là c = √6,25 = 2,5 (m).',
            'Lỗi hay sai: Quên lấy căn bậc hai ở bước cuối (trả lời thang dài 6,25 m thay vì 2,5 m).'
        ),
    ],
    'G08T11': [
        (
            'Định lí Thalès thuận, đảo & Hệ quả',
            'Cho ΔABC, một đường thẳng song song với BC cắt AB tại D và AC tại E:\n'
            '• Định lí Thalès thuận: AD/AB = AE/AC;  AD/DB = AE/EC;  DB/AB = EC/AC.\n'
            '• Hệ quả Thalès (có thêm đoạn song song ở giữa): AD/AB = AE/AC = DE/BC.\n'
            '• Định lí Thalès đảo: Nếu D ∈ AB, E ∈ AC sao cho AD/AB = AE/AC (hoặc AD/DB = AE/EC) thì DE // BC.',
            'Ví dụ: Cho ΔABC có DE // BC (D ∈ AB, E ∈ AC) với AD = 4, DB = 6, BC = 15. Tính DE.\n'
            'Bước 1: D nằm giữa A và B nên AB = AD + DB = 4 + 6 = 10.\n'
            'Bước 2: Áp dụng hệ quả Thalès (DE // BC): DE/BC = AD/AB.\n'
            'Bước 3: Thay số: DE/15 = 4/10 ⇒ DE = (15 · 4)/10 = 6.',
            'Lỗi hay sai: Viết sai hệ quả thành DE/BC = AD/DB (= 4/6)! Đoạn song song DE tương ứng với cả tam giác nhỏ ΔADE, nên phải chia cho CẢ CẠNH LỚN AB (AD/AB), không phải phần dưới DB!'
        ),
        (
            'Đường trung bình của tam giác',
            '• Định nghĩa: Đường trung bình của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác.\n'
            '• Đường trung bình song song với cạnh thứ ba và dài bằng một nửa cạnh ấy (D là trung điểm AB, E là trung điểm AC ⇒ DE // BC và DE = BC/2).\n'
            '• Dấu hiệu ngược: Đường thẳng đi qua trung điểm một cạnh và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba.',
            'Ví dụ: Cho ΔABC có BC = 14 cm. Gọi M, N lần lượt là trung điểm AB và AC. Tính MN.\n'
            'Bước 1: Vì M là trung điểm AB, N là trung điểm AC nên MN là đường trung bình của ΔABC.\n'
            'Bước 2: Theo tính chất đường trung bình: MN // BC và MN = BC/2.\n'
            'Bước 3: Suy ra MN = 14 : 2 = 7 (cm).',
            'Lỗi hay sai: Thấy DE = BC/2 rồi vội kết luận DE là đường trung bình mà không kiểm tra D, E có phải trung điểm hai cạnh không.'
        ),
        (
            'Tính chất đường phân giác của tam giác',
            'Định lí cốt lõi: Trong ΔABC, nếu AD là tia phân giác của góc A (D ∈ BC) thì đường phân giác chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy:\n'
            '• DB / DC = AB / AC   (hay DB / AB = DC / AC).\n'
            'Mẹo nhớ: Đứng từ đỉnh phân giác A, chia cạnh đáy BC thành DB (kề AB) và DC (kề AC) → "Đoạn nào kề cạnh nào thì ghép với cạnh đó".',
            'Ví dụ: Cho ΔABC có AB = 6 cm, AC = 9 cm, BC = 12 cm. Tia phân giác góc A cắt BC tại F. Tính BF.\n'
            'Bước 1: Áp dụng tính chất đường phân giác AF: BF/FC = AB/AC = 6/9 = 2/3.\n'
            'Bước 2: Áp dụng tính chất dãy tỉ số: BF/2 = FC/3 = (BF + FC)/(2 + 3) = BC/5 = 12/5 = 2,4.\n'
            'Bước 3: Suy ra BF = 2 · 2,4 = 4,8 (cm) và FC = 3 · 2,4 = 7,2 (cm).',
            'Lỗi hay sai: Ghép ngược tỉ số thành BF/FC = AC/AB (nhầm cạnh kề với cạnh đối).'
        ),
    ],
    'G08T12': [
        (
            'Khái niệm hai tam giác đồng dạng & Ba trường hợp đồng dạng',
            'ΔA′B′C′ ∽ ΔABC theo tỉ số k khi các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ: A′B′/AB = B′C′/BC = C′A′/CA = k.\n'
            'Ba trường hợp đồng dạng của tam giác thường (rất giống 3 trường hợp bằng nhau nhưng thay "bằng nhau" bằng "tỉ lệ"):\n'
            '1) c.c.c: 3 cặp cạnh tương ứng tỉ lệ.\n'
            '2) c.g.c: 2 cặp cạnh tương ứng tỉ lệ và góc XEN GIỮA bằng nhau.\n'
            '3) g.g (HAY DÙNG NHẤT): Chỉ cần 2 cặp góc tương ứng bằng nhau!',
            'Ví dụ: Cho tam giác nhọn ABC. Hai đường cao BD và CE cắt nhau tại H. Chứng minh ΔABD ∽ ΔACE.\n'
            'Bước 1: Xét ΔABD và ΔACE có: ∠ADB = ∠AEC = 90° (vì BD ⊥ AC, CE ⊥ AB).\n'
            'Bước 2: Có góc A chung (∠BAD = ∠CAE).\n'
            'Bước 3: Vậy ΔABD ∽ ΔACE (g.g). Suy ra AB/AC = AD/AE ⇒ AB · AE = AC · AD.',
            'Lỗi hay sai: Viết sai thứ tự đỉnh tương ứng khi kí hiệu đồng dạng (làm sai toàn bộ tỉ số cạnh suy ra ở bước sau!). Luôn khớp từng cặp góc bằng nhau theo đúng vị trí 1–2–3.'
        ),
        (
            'Các trường hợp đồng dạng của tam giác vuông',
            'Hai tam giác vuông đồng dạng nếu có MỘT trong các điều kiện:\n'
            '1) Một góc nhọn bằng nhau (trường hợp g.g).\n'
            '2) Hai cạnh góc vuông tỉ lệ (trường hợp c.g.c với góc xen giữa 90°).\n'
            '3) Cạnh huyền và một cạnh góc vuông tỉ lệ.\n'
            'Trong tam giác ABC vuông tại A, hạ AH vuông góc với BC tại H. Hai tam giác nhỏ và tam giác ban đầu đồng dạng với nhau: ΔAHB ∽ ΔCHA ∽ ΔCAB ⇒ AH² = HB · HC; AB² = BH · BC; AC² = CH · CB.',
            'Ví dụ: Cho ΔABC vuông tại A, đường cao AH. Biết BH = 4 cm, CH = 9 cm. Tính AH.\n'
            'Bước 1: Hai tam giác nhỏ đều vuông tại H. Tại A, hai góc BAH và HAC ghép lại thành góc vuông BAC. Trong tam giác AHC vuông tại H, hai góc HAC và ACH cũng có tổng 90°. Cùng bớt góc HAC ở hai tổng, ta được góc BAH bằng góc ACH. Vậy ΔAHB ∽ ΔCHA theo trường hợp góc – góc.\n'
            'Bước 2: Đọc đúng thứ tự các đỉnh. AH của tam giác thứ nhất ứng với CH, còn BH ứng với AH. Vì thế AH/CH = BH/AH. Nhân chéo được AH² = BH · CH.\n'
            'Bước 3: Thay số: AH² = 4 · 9 = 36 ⇒ AH = 6 (cm).',
            'Hai tam giác nhỏ có chung cạnh AH. Ở đỉnh A, một bên là góc BAH, bên kia là góc HAC. Em cần so góc BAH với góc ACH ở đỉnh C. Khi lập tỉ số, hãy ghép cạnh huyền AB với cạnh huyền AC.'
        ),
        (
            'Tỉ số chu vi, tỉ số diện tích & Đo gián tiếp chiều cao',
            'Nếu ΔA′B′C′ ∽ ΔABC theo tỉ số đồng dạng k = A′B′/AB thì:\n'
            '• Tỉ số hai đường cao (trung tuyến, phân giác) tương ứng = k.\n'
            '• Tỉ số chu vi: C′/C = k.\n'
            '• Tỉ số DIỆN TÍCH: S′/S = k² (BÌNH PHƯƠNG tỉ số đồng dạng!).\n'
            'Ứng dụng đo gián tiếp: Tia nắng mặt trời song song tạo ra hai tam giác vuông đồng dạng giữa (Cọc – Bóng cọc) và (Cây – Bóng cây).',
            'Ví dụ: Trên cùng một sân phẳng, một chiếc cọc và một cây đều thẳng đứng. Cọc cao 2 m. Cùng lúc, người ta đo được bóng cọc dài 3 m và bóng cây dài 9 m. Cây cao bao nhiêu mét?\n'
            'Bước 1: Vì tia nắng song song và cọc, cây đều vuông góc mặt đất nên hai tam giác vuông tạo bởi vật và bóng đồng dạng (g.g).\n'
            'Bước 2: Lập tỉ số: (Chiều cao cây) / (Chiều cao cọc) = (Bóng cây) / (Bóng cọc) ⇒ h / 2 = 9 / 3.\n'
            'Bước 3: Bóng cây dài gấp 9 : 3 = 3 lần bóng cọc. Chiều cao cũng gấp 3 lần, nên cây cao 2 × 3 = 6 m.',
            'Lỗi hay sai: Nhầm tỉ số diện tích của hai tam giác đồng dạng bằng k thay vì k² (ví dụ cạnh gấp 2 lần thì diện tích gấp 2² = 4 lần!).'
        ),
    ],
    'G08T13': [
        (
            'Hình chóp tam giác đều: Cấu tạo & Diện tích xung quanh',
            '• Hình chóp tam giác đều có đáy là TAM GIÁC ĐỀU và 3 mặt bên là 3 TAM GIÁC CÂN BẰNG NHAU chung đỉnh.\n'
            '• Phân biệt hai loại chiều cao:\n'
            '  – Trung đoạn (d): Chiều cao của MẶT BÊN (đoạn nghiêng từ đỉnh chóp vuông góc xuống cạnh đáy).\n'
            '  – Chiều cao chóp (h): Đoạn thẳng từ đỉnh chóp vuông góc xuống TÂM ĐÁY.\n'
            '• Công thức diện tích xung quanh: Sxq = p · d = (1/2) · C_đáy · d (nửa chu vi đáy × trung đoạn).',
            'Ví dụ: Hình chóp tam giác đều có cạnh đáy a = 6 cm, trung đoạn d = 8 cm. Tính diện tích xung quanh.\n'
            'Bước 1: Chu vi đáy tam giác đều: C_đáy = 3 · 6 = 18 (cm) ⇒ nửa chu vi p = 9 cm.\n'
            'Bước 2: Áp dụng công thức: Sxq = p · d = 9 · 8 = 72 (cm²).\n'
            'Bước 3: Kiểm tra bằng 3 mặt bên: 3 × (6 · 8 / 2) = 3 × 24 = 72 cm² (khớp).',
            'Lỗi hay sai: Quên hệ số 1/2 trong công thức Sxq (lấy C_đáy · d như hình lăng trụ đứng!), hoặc lấy nhầm chiều cao h của chóp thay cho trung đoạn d.'
        ),
        (
            'Hình chóp tứ giác đều & Công thức Thể tích',
            '• Hình chóp tứ giác đều có đáy là HÌNH VUÔNG cạnh a, 4 mặt bên là 4 tam giác cân bằng nhau.\n'
            '• Diện tích xung quanh: Sxq = p · d = 2 · a · d (vì nửa chu vi hình vuông là 2a).\n'
            '• Diện tích toàn phần: Stp = Sxq + S_đáy = 2ad + a².\n'
            '• Thể tích hình chóp đều (áp dụng cho cả chóp tam giác đều và tứ giác đều): V = (1/3) · S_đáy · h.',
            'Ví dụ: Hình chóp tứ giác đều có đáy vuông cạnh a = 6 cm, trung đoạn d = 5 cm. Tính Sxq, chiều cao h và thể tích V.\n'
            'Bước 1: Sxq = 4 · (6 · 5 / 2) = 60 (cm²).\n'
            'Bước 2: Khoảng cách từ tâm đáy đến trung điểm cạnh đáy là a/2 = 3 cm. Theo Pythagore: h = √(d² − 3²) = √(5² − 3²) = 4 (cm).\n'
            'Bước 3: Diện tích đáy S_đáy = 6² = 36 (cm²). Thể tích V = (1/3) · 36 · 4 = 48 (cm³).',
            'Lỗi hay sai: Quên nhân 1/3 trong công thức thể tích hình chóp, hoặc dùng trung đoạn d = 5 làm chiều cao h để tính thể tích.'
        ),
        (
            'Liên hệ giữa trung đoạn, chiều cao & Khai triển hình chóp',
            '• Trong hình chóp tứ giác đều cạnh đáy a, tam giác vuông tạo bởi (đỉnh S – tâm đáy O – trung điểm cạnh đáy M) luôn thỏa mãn: d² = h² + (a/2)².\n'
            '• Hình trải phẳng (hình khai triển) của hình chóp đều gồm 1 đa giác đáy ở giữa và các tam giác cân gắn vào từng cạnh đáy.\n'
            '• Khi tính vật liệu làm mái chóp (không có đáy), chỉ tính Sxq; khi làm hộp kín mới tính Stp.',
            'Ví dụ: Một lều trại dạng hình chóp tứ giác đều cạnh đáy 4 m, chiều cao đứng 3 m. Cần tối thiểu bao nhiêu m² vải bạt để làm 4 mặt mái (không tính sàn)?\n'
            'Bước 1: Tính nửa cạnh đáy: a/2 = 4 : 2 = 2 (m).\n'
            'Bước 2: Tính trung đoạn d = √(h² + (a/2)²) = √(3² + 2²) = √13 ≈ 3,61 (m).\n'
            'Bước 3: Diện tích vải bạt (4 mặt bên): Sxq = 2 · 4 · √13 = 8√13 ≈ 28,84 (m²).',
            'Lỗi hay sai: Nhầm cạnh bên của hình chóp với trung đoạn (trung đoạn vuông góc với cạnh đáy, ngắn hơn cạnh bên!).'
        ),
    ],
    'G08T14': [
        (
            'Phân loại dữ liệu & Lựa chọn biểu đồ phù hợp',
            '• Dữ liệu số gồm: Dữ liệu rời rạc (đếm được: số học sinh, số cuốn sách) và Dữ liệu liên tục (đo được trên một khoảng: chiều cao, cân nặng, nhiệt độ).\n'
            '• Quy tắc chọn biểu đồ chuẩn:\n'
            '  – Biểu đồ CỘT / CỘT KÉP: So sánh độ lớn giữa các nhóm hoặc giữa 2 đối tượng.\n'
            '  – Biểu đồ HÌNH QUẠT TRÒN: So sánh tỉ lệ phần trăm các phần trong cùng 1 tổng thể.\n'
            '  – Biểu đồ ĐOẠN THẲNG: Theo dõi xu hướng thay đổi theo thời gian.',
            'Ví dụ: Nhóm 1 rút được 7 lượt bi xanh và 13 lượt bi đỏ. Nhóm 2 có 9 lượt xanh và 11 lượt đỏ. Dùng biểu đồ nào để so sánh hai nhóm theo từng màu? Khi gộp cả 40 lượt, biểu đồ nào thể hiện tỉ lệ mỗi màu?\n'
            'Bước 1: Dùng biểu đồ cột kép. Với màu xanh, đặt hai cột cao 7 và 9 cạnh nhau. Với màu đỏ, làm tương tự với 13 và 11.\n'
            'Bước 2: Gộp hai nhóm, ta có 7 + 9 = 16 lượt xanh và 13 + 11 = 24 lượt đỏ. Trên biểu đồ hình quạt tròn, phần xanh chiếm 16/40 = 40% (144°), phần đỏ chiếm 24/40 = 60% (216°).\n'
            'Bước 3: Kiểm tra tổng: 16 + 24 = 40 lượt (khớp).',
            'Lỗi hay sai: Vẽ biểu đồ đoạn thẳng cho các nhóm không có thứ tự thời gian (như các tỉnh thành hoặc môn học).'
        ),
        (
            'Xác suất lí thuyết (mô hình) & Kết quả thuận lợi',
            'Khi mô hình hóa phép thử có n kết quả đồng khả năng và m kết quả thuận lợi cho biến cố E:\n'
            '• Xác suất lí thuyết: P(E) = m / n.\n'
            '• Mẹo liệt kê không sót: Khi rút 2 vật hoặc tung 2 đồng xu, hãy lập bảng hoặc viết theo thứ tự có hệ thống (ví dụ (N,N), (N,S), (S,N), (S,S) gồm 4 kết quả đồng khả năng).',
            'Ví dụ: Túi có 2 bi xanh và 3 bi đỏ cùng kích thước. Rút ngẫu nhiên 1 bi. Tính xác suất lí thuyết rút được bi xanh.\n'
            'Bước 1: Tổng số kết quả đồng khả năng: n = 2 + 3 = 5.\n'
            'Bước 2: Số kết quả thuận lợi cho biến cố "rút được bi xanh": m = 2.\n'
            'Bước 3: Xác suất lí thuyết: P = 2/5 = 0,4 = 40%.',
            'Tung hai đồng xu cân đối, độc lập. Gọi ngửa là N và sấp là S. Có bốn kết quả đồng khả năng gồm NN, NS, SN và SS. Một ngửa, một sấp có hai cách là NS và SN nên xác suất bằng 2/4 = 1/2.'
        ),
        (
            'Mối liên hệ giữa Xác suất thực nghiệm và Xác suất lí thuyết',
            '• Xác suất thực nghiệm sau n lần thử: f(E) = k / n (k là số lần E thực sự xảy ra).\n'
            '• Quy luật số lớn (ý niệm trực quan): Khi số lần thử n CÀNG LỚN, xác suất thực nghiệm k/n càng có xu hướng GẦN với xác suất lí thuyết P(E).\n'
            '• Với mẫu nhỏ, tần suất quan sát có thể lệch khỏi xác suất lí thuyết — điều đó hoàn toàn bình thường.',
            'Ví dụ: Túi có 2 bi xanh và 3 bi đỏ như nhau về kích thước. Mỗi nhóm rút ngẫu nhiên 20 lần, mỗi lần trả bi lại. Nhóm 1 được 7 lượt xanh, nhóm 2 được 9 lượt xanh. So sánh tỉ lệ xanh với xác suất lí thuyết 40%.\n'
            'Bước 1: Tần suất nhóm 1: 7/20 = 35%; nhóm 2: 9/20 = 45% (đều hơi lệch 40%).\n'
            'Bước 2: Gộp cả hai nhóm (40 lần): (7 + 9)/40 = 16/40 = 40%, trùng khớp xác suất lí thuyết.\n'
            'Bước 3: Kết luận: Mẫu càng lớn, tỉ lệ thực nghiệm càng ổn định gần 40%.',
            'Lỗi hay sai: Thấy tung đồng xu 4 lần ra cả 4 mặt Ngửa liền kết luận đồng xu bị hỏng hoặc xác suất Ngửa bằng 100% — cỡ mẫu n = 4 quá nhỏ!'
        ),
    ],
}

GRADE9_LESSONS = {
    'G09T01': [
        (
            'Phương trình quy về bậc nhất: Phương trình tích & Chứa ẩn ở mẫu',
            '• Phương trình tích: A(x) · B(x) = 0 ⇔ A(x) = 0 hoặc B(x) = 0.\n'
            '• Phương trình chứa ẩn ở mẫu — BẮT BUỘC đủ 4 bước:\n'
            '  1) Đặt Điều kiện xác định (ĐKXĐ): cho mọi mẫu thức chứa ẩn ≠ 0.\n'
            '  2) Quy đồng mẫu thức hai vế rồi khử mẫu (dùng dấu suy ra "⇒", KHÔNG dùng "⇔").\n'
            '  3) Giải phương trình vừa thu được.\n'
            '  4) Đối chiếu từng nghiệm với ĐKXĐ rồi kết luận.',
            'Ví dụ: Giải phương trình (x + 1)/(x − 2) = 2.\n'
            'Bước 1: Điều kiện xác định là x − 2 ≠ 0 ⇔ x ≠ 2.\n'
            'Bước 2: Quy đồng và khử mẫu: x + 1 = 2(x − 2) ⇒ x + 1 = 2x − 4.\n'
            'Bước 3: Giải ra x = 5. So sánh với ĐKXĐ (5 ≠ 2, thỏa mãn). Vậy nghiệm là x = 5.',
            'Lỗi hay sai: Quên bước đối chiếu ĐKXĐ nên nhận luôn nghiệm ngoại lai làm mẫu bằng 0!'
        ),
        (
            'Phương trình bậc nhất hai ẩn & Hệ hai phương trình bậc nhất hai ẩn',
            '• Phương trình bậc nhất hai ẩn có dạng ax + by = c (a ≠ 0 hoặc b ≠ 0); mỗi nghiệm là một cặp số (x₀; y₀) và tập nghiệm biểu diễn trên Oxy là một đường thẳng.\n'
            '• Hệ hai phương trình bậc nhất hai ẩn:\n'
            '  { a₁x + b₁y = c₁\n'
            '  { a₂x + b₂y = c₂\n'
            '• Cặp (x₀; y₀) là nghiệm của hệ khi nó thỏa mãn ĐỒNG THỜI cả hai phương trình (tọa độ giao điểm của hai đường thẳng).',
            'Ví dụ: Kiểm tra cặp (6; 6) có là nghiệm của hệ { x + y = 12 ; 20x + 35y = 330 } không.\n'
            'Bước 1: Thay x = 6, y = 6 vào phương trình (1): 6 + 6 = 12 (đúng).\n'
            'Bước 2: Thay x = 6, y = 6 vào phương trình (2): 20(6) + 35(6) = 120 + 210 = 330 (đúng).\n'
            'Bước 3: Vì thỏa mãn cả hai phương trình nên (6; 6) là nghiệm của hệ.',
            'Lỗi hay sai: Viết nghiệm hệ phương trình thành tập hợp {6; 6} thay vì cặp có thứ tự (x; y) = (6; 6), hoặc chỉ thử vào một phương trình.'
        ),
        (
            'Giải hệ phương trình bằng phương pháp Thế & Cộng đại số',
            'Hai phương pháp giải chuẩn:\n'
            '• Phương pháp Thế: Chọn ẩn có hệ số bằng 1 hoặc −1 để rút theo ẩn kia, thế vào phương trình còn lại để giải 1 ẩn, rồi tính ngược ẩn kia.\n'
            '• Phương pháp Cộng đại số: Nhân hai vế (nếu cần) sao cho hệ số của một ẩn bằng nhau (trừ vế theo vế) hoặc đối nhau (cộng vế theo vế) để khử ngay một ẩn.\n'
            'Mẹo: Luôn thế nghiệm (x; y) trở lại cả hai phương trình gốc để tự kiểm tra 100% chính xác.',
            'Ví dụ: Giải hệ { 2x + y = 7 ; x − y = 2 }.\n'
            'Bước 1: Hệ số của y đối nhau (+1 và −1) → dùng cộng đại số: cộng vế theo vế được 3x = 9.\n'
            'Bước 2: Giải ra x = 3.\n'
            'Bước 3: Thay x = 3 vào x − y = 2 ⇒ y = 1. Vậy hệ có nghiệm duy nhất (x; y) = (3; 1).',
            'Lỗi hay sai: Khi trừ vế theo vế hai phương trình, quên đổi dấu hạng tử mang dấu âm (ví dụ trừ (−y) lại ra −y thay vì +y).'
        ),
    ],
    'G09T02': [
        (
            'Bất đẳng thức & Liên hệ thứ tự với phép cộng, phép nhân',
            'Cho a, b, c ∈ ℝ:\n'
            '• Cộng cùng một số: Nếu a < b thì a + c < b + c (GIỮ NGUYÊN CHIỀU với mọi c).\n'
            '• Nhân với số DƯƠNG (c > 0): Nếu a < b thì a · c < b · c (GIỮ NGUYÊN CHIỀU).\n'
            '• Nhân với số ÂM (c < 0): Nếu a < b thì a · c > b · c (PHẢI ĐỔI CHIỀU!).\n'
            '• Tính chất bắc cầu: a < b và b < c ⇒ a < c.',
            'Ví dụ: Cho a < b. So sánh −2a + 5 và −2b + 5.\n'
            'Bước 1: Vì a < b và nhân hai vế với −2 < 0 nên đổi chiều: −2a > −2b.\n'
            'Bước 2: Cộng hai vế với 5 (giữ nguyên chiều): −2a + 5 > −2b + 5.\n'
            'Bước 3: Kết luận −2a + 5 > −2b + 5.',
            'Lỗi hay sai: Nhân hoặc chia hai vế bất đẳng thức với số âm nhưng QUÊN ĐỔI CHIỀU dấu bất đẳng thức.'
        ),
        (
            'Giải bất phương trình bậc nhất một ẩn',
            'Bất phương trình bậc nhất một ẩn có dạng ax + b > 0 (hoặc <, ≥, ≤) với a ≠ 0.\n'
            'Quy trình giải giống phương trình bậc nhất, CHỈ CẦN CẢNH GIÁC BƯỚC CUỐI:\n'
            '• Chuyển vế hạng tử thì đổi dấu (giữ nguyên chiều bất phương trình).\n'
            '• Chia hai vế cho hệ số a: nếu a > 0 giữ nguyên chiều; nếu a < 0 PHẢI ĐỔI CHIỀU (< thành >, ≤ thành ≥ và ngược lại).',
            'Ví dụ: Giải bất phương trình −2x + 5 ≤ 11 và biểu diễn nghiệm.\n'
            'Bước 1: Chuyển +5 sang vế phải: −2x ≤ 11 − 5 ⇔ −2x ≤ 6.\n'
            'Bước 2: Chia cả hai vế cho −2 < 0 (ĐỔI CHIỀU ≤ thành ≥): x ≥ −3.\n'
            'Bước 3: Tự kiểm tra nhanh: thử x = 0 (thỏa x ≥ −3) vào đề: −2(0) + 5 = 5 ≤ 11 (đúng).',
            'Lỗi hay sai: Chia −2x ≤ 6 cho −2 lại viết x ≤ −3! Mẹo vàng: luôn thử một số (như x = 0) vào bất phương trình gốc để kiểm tra chiều.'
        ),
        (
            'Biểu diễn tập nghiệm trên trục số & Ứng dụng bất phương trình',
            'Quy tắc biểu diễn trên trục số:\n'
            '• Dấu ≥ hoặc ≤: dùng ngoặc vuông "[" hoặc "]" (LẤY đầu mút).\n'
            '• Dấu > hoặc <: dùng ngoặc tròn "(" hoặc ")" (KHÔNG LẤY đầu mút).\n'
            '• Gạch bỏ phần không thuộc tập nghiệm.\n'
            'Ứng dụng thực tế: Dịch các cụm từ "không quá / tối đa" thành ≤; "ít nhất / tối thiểu" thành ≥; "nhỏ hơn / dưới" thành <; "vượt quá / trên" thành >.',
            'Ví dụ: Một bạn có 100 000 đ, mua 1 hộp bút giá 28 000 đ và x quyển vở giá 8 000 đ/quyển. Hỏi mua được nhiều nhất mấy quyển vở?\n'
            'Bước 1: Lập bất phương trình (tổng tiền không quá 100 000 đ): 28 000 + 8 000x ≤ 100 000.\n'
            'Bước 2: Giải: 8 000x ≤ 72 000 ⇔ x ≤ 9.\n'
            'Bước 3: Vì x là số nguyên dương nên mua được nhiều nhất 9 quyển vở.',
            'Lỗi hay sai: Nhầm "không quá" (≤) với "nhỏ hơn" (<), hoặc quên lấy phần nguyên khi ẩn đếm số đồ vật (ví dụ x ≤ 9,6 thì nhiều nhất là 9, không làm tròn lên 10!).'
        ),
    ],
    'G09T03': [
        (
            'Điều kiện xác định của căn thức & Hằng đẳng thức √(A²) = |A|',
            '• Căn thức bậc hai √A xác định (có nghĩa) khi và chỉ khi A ≥ 0.\n'
            '• Hằng đẳng thức QUAN TRỌNG NHẤT chương căn thức:\n'
            '  √(A²) = |A| = A (nếu A ≥ 0)  hoặc  −A (nếu A < 0).\n'
            '• Không bao giờ được viết thẳng √(A²) = A khi chưa biết dấu của A!',
            'Ví dụ: Làm hai ý độc lập. (a) Tìm điều kiện để √(2x − 4) có nghĩa. (b) Với x < 2, rút gọn √[(x − 2)²].\n'
            'Bước 1: √(2x − 4) xác định ⇔ 2x − 4 ≥ 0 ⇔ 2x ≥ 4 ⇔ x ≥ 2.\n'
            'Bước 2: √[(x − 2)²] = |x − 2|.\n'
            'Bước 3: Vì x < 2 nên x − 2 < 0 ⇒ |x − 2| = −(x − 2) = 2 − x.',
            'Lỗi hay sai: Bỏ thẳng căn và bình phương viết √[(x − 2)²] = x − 2 ngay cả khi x < 2 (ra số âm, trong khi √ luôn ≥ 0!).'
        ),
        (
            'Khai phương một tích, một thương & Đưa thừa số ra ngoài dấu căn',
            'Với A ≥ 0, B ≥ 0:\n'
            '• Quy tắc nhân: √(A · B) = √A · √B.\n'
            '• Quy tắc chia (với B > 0): √(A / B) = √A / √B.\n'
            '• Đưa thừa số ra ngoài dấu căn: √(A² · B) = |A| · √B (với B ≥ 0).\n'
            '• Đưa thừa số vào trong dấu căn: A√B = √(A²B) nếu A ≥ 0; và A√B = −√(A²B) nếu A < 0.',
            'Ví dụ: Rút gọn biểu thức P = 3√12 − 2√27 + √48.\n'
            'Bước 1: Tách số chính phương dưới căn: 12 = 4 · 3; 27 = 9 · 3; 48 = 16 · 3.\n'
            'Bước 2: Đưa ra ngoài dấu căn: P = 3 · 2√3 − 2 · 3√3 + 4√3 = 6√3 − 6√3 + 4√3.\n'
            'Bước 3: Thu gọn căn đồng dạng: P = 4√3.',
            'Lỗi hay sai: Tách căn của một tổng thành tổng các căn (viết sai √(a² + b²) = a + b — KHÔNG BAO GIỜ ĐÚNG! Ví dụ √(3² + 4²) = 5 ≠ 3 + 4 = 7).'
        ),
        (
            'Trục căn thức ở mẫu & Rút gọn biểu thức chứa căn tổng hợp',
            'Các mẫu trục căn thức cần nhớ:\n'
            '• Dạng 1: A / √B = (A√B) / B (với B > 0).\n'
            '• Dạng 2 (nhân biểu thức liên hợp): C / (√A ± √B) = [C(√A ∓ √B)] / (A − B) (với A, B ≥ 0, A ≠ B).\n'
            'Mẹo rút gọn biểu thức chứa √x: Luôn viết x = (√x)² để nhận diện ngay hằng đẳng thức (√x − 1)(√x + 1) = x − 1 hoặc (√x ± 1)².',
            'Ví dụ: Viết lại 6 / (√5 − √2) sao cho mẫu số không còn dấu căn. Cách làm này gọi là trục căn thức ở mẫu.\n'
            'Bước 1: Biểu thức liên hợp của (√5 − √2) là (√5 + √2).\n'
            'Bước 2: Nhân cả tử và mẫu với (√5 + √2): [6(√5 + √2)] / [(√5)² − (√2)²].\n'
            'Bước 3: Rút gọn mẫu (5 − 2 = 3): [6(√5 + √2)] / 3 = 2(√5 + √2).',
            'Lỗi hay sai: Chỉ nhân mẫu với biểu thức liên hợp mà quên nhân tử, hoặc quên đặt ĐKXĐ (x ≥ 0 và mẫu ≠ 0) khi rút gọn biểu thức chứa √x.'
        ),
    ],
    'G09T04': [
        (
            'Khái niệm Căn bậc ba & Điểm khác biệt với căn bậc hai',
            'Định nghĩa: Căn bậc ba của số thực a, kí hiệu ∛a, là số thực x sao cho x³ = a.\n'
            'Điểm KHÁC BIỆT VÀNG so với căn bậc hai:\n'
            '• MỌI số thực a (dương, 0 hay ÂM) đều có DUY NHẤT một căn bậc ba — KHÔNG cần điều kiện a ≥ 0!\n'
            '• Dấu của ∛a cùng dấu với a: a > 0 ⇒ ∛a > 0; a < 0 ⇒ ∛a < 0; đặc biệt ∛(−a) = −∛a.\n'
            '• (∛a)³ = ∛(a³) = a với mọi a ∈ ℝ (KHÔNG có dấu giá trị tuyệt đối!).',
            'Ví dụ: Tính ∛27; ∛(−8); ∛(−27/8).\n'
            'Bước 1: Vì 3³ = 27 nên ∛27 = 3.\n'
            'Bước 2: Vì (−2)³ = −8 nên ∛(−8) = −2.\n'
            'Bước 3: Vì (−3/2)³ = −27/8 nên ∛(−27/8) = −3/2.',
            'Lỗi hay sai: Thấy số âm trong căn bậc ba (như ∛(−8)) liền kết luận "không xác định" vì nhầm với căn bậc hai!'
        ),
        (
            'So sánh hai căn bậc ba (kể cả số âm)',
            'Tính chất thứ tự với MỌI a, b ∈ ℝ:\n'
            '• a < b  ⇔  ∛a < ∛b.\n'
            'Nhờ tính chất này (đúng cho cả số âm!), muốn so sánh hai biểu thức chứa căn bậc ba, ta chỉ cần LẬP PHƯƠNG HAI VẾ rồi so sánh bình thường — không bao giờ bị đảo chiều!',
            'Ví dụ: So sánh −2 và ∛(−9); so sánh 2∛3 và ∛23.\n'
            'Bước 1: Đưa −2 vào căn bậc ba: −2 = ∛[(−2)³] = ∛(−8).\n'
            'Bước 2: Vì −8 > −9 nên ∛(−8) > ∛(−9), tức −2 > ∛(−9).\n'
            'Bước 3: Với 2∛3 = ∛(2³ · 3) = ∛24. Vì 24 > 23 nên 2∛3 > ∛23.',
            'Lỗi hay sai: Nhầm lẫn khi so sánh hai căn bậc ba âm (nghĩ ∛(−9) > ∛(−8) vì 9 > 8 — sai vì −9 < −8!).'
        ),
        (
            'Phép toán, rút gọn & Giải phương trình chứa căn bậc ba',
            'Quy tắc phép toán (đúng với MỌI a, b ∈ ℝ):\n'
            '• ∛(a · b) = ∛a · ∛b.\n'
            '• ∛(a / b) = ∛a / ∛b (với b ≠ 0).\n'
            '• Giải phương trình ∛A = m ⇔ A = m³ (không cần điều kiện m ≥ 0 như căn bậc hai!).',
            'Ví dụ: Giải phương trình ∛(2x − 1) = −3.\n'
            'Bước 1: Lập phương hai vế: 2x − 1 = (−3)³.\n'
            'Bước 2: Tính vế phải: 2x − 1 = −27 ⇒ 2x = −26.\n'
            'Bước 3: Suy ra x = −13. Kiểm tra: ∛(2(−13) − 1) = ∛(−27) = −3 (đúng).',
            'Lỗi hay sai: Tính (−3)³ = 27 (nhầm thành dấu dương) hoặc quên đưa hệ số mũ 3 khi đưa vào trong căn bậc ba (viết 2∛3 = ∛6 thay vì ∛24).'
        ),
    ],
    'G09T05': [
        (
            'Hàm số y = ax² (a ≠ 0) & Tính chất biến thiên',
            'Hàm số bậc hai dạng cơ bản y = ax² (a ≠ 0) xác định với mọi x ∈ ℝ.\n'
            'Tính chất phụ thuộc vào DẤU của hệ số a:\n'
            '• Khi a > 0: y ≥ 0 với mọi x; giá trị nhỏ nhất y = 0 tại x = 0. Hàm nghịch biến khi x < 0, đồng biến khi x > 0.\n'
            '• Khi a < 0: y ≤ 0 với mọi x; giá trị lớn nhất y = 0 tại x = 0. Hàm đồng biến khi x < 0, nghịch biến khi x > 0.',
            'Ví dụ: Cho hàm số y = −(1/2)x². Tìm giá trị y tại x = −4; −2; 0; 2; 4.\n'
            'Bước 1: Vì a = −1/2 < 0 nên mọi giá trị y đều ≤ 0.\n'
            'Bước 2: Tại x = ±4: y = −(1/2) · 16 = −8; tại x = ±2: y = −(1/2) · 4 = −2; tại x = 0: y = 0.\n'
            'Bước 3: Nhận xét: Hai giá trị x đối nhau cho CÙNG một giá trị y.',
            'Lỗi hay sai: Tính y = −x² tại x = −3 thành (−3)² = 9 thay vì −(−3)² = −9!'
        ),
        (
            'Đồ thị Parabol y = ax² & Quy trình vẽ chuẩn 5 điểm',
            'Đồ thị hàm số y = ax² (a ≠ 0) là một đường cong PARABOL (P):\n'
            '• Đi qua gốc tọa độ O(0; 0) — đó là đỉnh của parabol.\n'
            '• Nhận trục tung Oy làm TRỤC ĐỐI XỨNG.\n'
            '• Nếu a > 0: parabol nằm phía TRÊN trục Ox (bề lõm quay lên); nếu a < 0: nằm phía DƯỚI trục Ox (bề lõm quay xuống).\n'
            'Cách vẽ chuẩn: Lập bảng giá trị 5 điểm đối xứng qua x = 0 (thường chọn x ∈ {−2; −1; 0; 1; 2}, hoặc chọn x chia hết cho mẫu của a để y là số đẹp), chấm 5 điểm rồi vẽ nét cong trơn đều.',
            'Ví dụ: Chọn 5 hoành độ, lập bảng tọa độ để vẽ parabol y = (1/8)x².\n'
            'Bước 1: Vì mẫu là 8, chọn x = 0; ±2; ±4 để tính y thuận tiện.\n'
            'Bước 2: Tính y tương ứng: x = −4 → y = 2; x = −2 → y = 0,5; x = 0 → y = 0; x = 2 → y = 0,5; x = 4 → y = 2.\n'
            'Bước 3: Vẽ 5 điểm đối xứng qua Oy và nối thành đường cong parabol quay lên trên.',
            'Lỗi hay sai: Nối các điểm bằng đoạn thẳng gấp khúc (tạo hình chữ V) thay vì đường cong trơn parabol, hoặc chọn bảng giá trị không đối xứng qua 0.'
        ),
        (
            'Tương giao Parabol y = ax² với đường thẳng & Mô hình thực tế',
            '• Muốn tìm tọa độ giao điểm của parabol (P): y = ax² và đường thẳng (d): y = mx + n, ta lập PHƯƠNG TRÌNH HOÀNH ĐỘ GIAO ĐIỂM:\n'
            '  ax² = mx + n  ⇔  ax² − mx − n = 0.\n'
            '• Số nghiệm của phương trình chính là số giao điểm (2 nghiệm: cắt tại 2 điểm; 1 nghiệm kép: tiếp xúc; vô nghiệm: không cắt).\n'
            '• Với mỗi hoành độ x tìm được, thay lại vào (P) hoặc (d) để tìm tung độ y tương ứng.',
            'Ví dụ: Tìm tọa độ giao điểm của (P): y = x² và (d): y = x + 2.\n'
            'Bước 1: Phương trình hoành độ giao điểm: x² = x + 2 ⇔ x² − x − 2 = 0.\n'
            'Bước 2: Phân tích (x − 2)(x + 1) = 0 ⇒ x₁ = 2 hoặc x₂ = −1.\n'
            'Bước 3: Thay vào y = x²: với x = 2 ⇒ y = 4; với x = −1 ⇒ y = 1. Vậy có 2 giao điểm (2; 4) và (−1; 1).',
            'Lỗi hay sai: Chỉ tìm hoành độ x rồi dừng lại mà quên tính tung độ y để viết đủ tọa độ giao điểm (x; y).'
        ),
    ],
    'G09T06': [
        (
            'Phương trình bậc hai ax² + bx + c = 0 (a ≠ 0) & Công thức nghiệm Δ',
            'Xét phương trình ax² + bx + c = 0 (a ≠ 0). Tính biệt thức Δ = b² − 4ac:\n'
            '• Δ > 0: Phương trình có 2 nghiệm phân biệt: x₁ = (−b + √Δ)/(2a);  x₂ = (−b − √Δ)/(2a).\n'
            '• Δ = 0: Phương trình có nghiệm kép: x₁ = x₂ = −b/(2a).\n'
            '• Δ < 0: Phương trình VÔ NGHIỆM.\n'
            'Công thức nghiệm thu gọn (khi b chẵn, đặt b′ = b/2): Δ′ = b′² − ac; x = (−b′ ± √Δ′)/a.',
            'Ví dụ: Giải phương trình x² − 5x + 6 = 0 bằng công thức nghiệm.\n'
            'Bước 1: Xác định hệ số a = 1, b = −5, c = 6.\n'
            'Bước 2: Tính Δ = (−5)² − 4 · 1 · 6 = 25 − 24 = 1 > 0 ⇒ √Δ = 1.\n'
            'Bước 3: Hai nghiệm phân biệt: x₁ = (5 + 1)/2 = 3; x₂ = (5 − 1)/2 = 2.',
            'Lỗi hay sai: Quên dấu "−" của hệ số b hoặc c khi thế vào Δ = b² − 4ac (ví dụ c = −6 mà tính −4ac = −24 thay vì +24!), hoặc viết mẫu là 2 thay vì 2a.'
        ),
        (
            'Định lí Viète & Nhẩm nghiệm nhanh',
            'Định lí Viète: Nếu phương trình ax² + bx + c = 0 (a ≠ 0) CÓ NGHIỆM (tức Δ ≥ 0) thì tổng và tích hai nghiệm là:\n'
            '• S = x₁ + x₂ = −b / a\n'
            '• P = x₁ · x₂ = c / a\n'
            'Hai cách nhẩm nghiệm có thể kiểm tra bằng phép thế:\n'
            '• Nếu a + b + c = 0 ⇒ x₁ = 1; x₂ = c / a.\n'
            '• Nếu a − b + c = 0 ⇒ x₁ = −1; x₂ = −c / a.',
            'Ví dụ: Không giải phương trình 2x² − 7x + 3 = 0, hãy tính S = x₁ + x₂, P = x₁x₂ và A = x₁² + x₂².\n'
            'Bước 1: Kiểm tra có nghiệm: Δ = (−7)² − 4(2)(3) = 49 − 24 = 25 > 0 (có 2 nghiệm phân biệt).\n'
            'Bước 2: Theo Viète: S = x₁ + x₂ = 7/2; P = x₁x₂ = 3/2.\n'
            'Bước 3: Biến đổi A = x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = (7/2)² − 2(3/2) = 49/4 − 3 = 37/4.',
            'Lỗi hay sai: Áp dụng định lí Viète khi CHƯA KIỂM TRA Δ ≥ 0 (nếu Δ < 0 thì phương trình vô nghiệm, không có x₁, x₂!), hoặc nhầm S = b/a (quên dấu trừ!).'
        ),
        (
            'Tìm hai số khi biết tổng S và tích P',
            'Định lí đảo Viète: Nếu hai số u, v có tổng u + v = S và tích u · v = P (với điều kiện S² − 4P ≥ 0) thì u và v là hai nghiệm của phương trình:\n'
            '• X² − SX + P = 0.\n'
            'Áp dụng vào bài toán tìm kích thước hình chữ nhật khi biết chu vi (suy ra nửa chu vi S) và diện tích (P).',
            'Ví dụ: Một khu vườn hình chữ nhật có chu vi 28 m và diện tích 48 m². Tìm hai kích thước của vườn.\n'
            'Bước 1: Nửa chu vi (tổng dài và rộng) S = 28 : 2 = 14 (m); tích P = 48 (m²).\n'
            'Bước 2: Hai kích thước là nghiệm của phương trình X² − 14X + 48 = 0.\n'
            'Bước 3: Tính Δ′ = 7² − 48 = 1 ⇒ X₁ = 8, X₂ = 6. Vậy chiều dài 8 m, chiều rộng 6 m.',
            'Lỗi hay sai: Viết nhầm dấu phương trình thành X² + SX + P = 0 (thiếu dấu trừ trước SX!), hoặc lấy cả chu vi 28 làm tổng S.'
        ),
    ],
    'G09T07': [
        (
            'Bài toán Chuyển động (canô xuôi/ngược dòng & hai xe gặp nhau)',
            'Công thức dòng nước:\n'
            '• v_xuôi = v_thực + v_nước;   v_ngược = v_thực − v_nước (điều kiện v_thực > v_nước > 0).\n'
            'Chiến lược lập phương trình/hệ:\n'
            '• Luôn quy đổi thời gian về giờ (phút : 60).\n'
            '• Lập bảng (s, v, t) cho từng chặng để viết phương trình tổng thời gian (t₁ + t₂ = T) hoặc hiệu thời gian (t_chậm − t_nhanh = Δt).',
            'Ví dụ: Ca nô đi 30 km theo chiều nước chảy rồi quay lại đúng chỗ xuất phát. Hai lượt đi hết 4 giờ. Nước chảy với vận tốc 4 km/h. Nếu nước đứng yên và động cơ vẫn chạy như cũ, ca nô đi được bao nhiêu ki-lô-mét trong một giờ?\n'
            'Bước 1: Gọi vận tốc ca nô khi nước lặng là x km/h. Xuôi dòng, nước đẩy thêm nên vận tốc là x + 4. Ngược dòng, vận tốc còn x − 4. Phải có x > 4 thì ca nô mới đi ngược dòng được.\n'
            'Bước 2: Phương trình tổng thời gian: 30/(x + 4) + 30/(x − 4) = 4.\n'
            'Bước 3: Quy đồng khử mẫu: 30(x − 4) + 30(x + 4) = 4(x² − 16) ⇒ 4x² − 60x − 64 = 0 ⇒ x² − 15x − 16 = 0 ⇒ x = 16 (nhận) hoặc x = −1 (loại). Vậy vận tốc khi nước lặng là 16 km/h. Thử lại, lượt đi mất 30 : 20 = 1,5 giờ và lượt về mất 30 : 12 = 2,5 giờ. Tổng đúng 4 giờ.',
            'Lỗi hay sai: Quên điều kiện x > v_nước (nếu x ≤ 4 canô không thể đi ngược dòng!), hoặc không loại nghiệm âm khi giải phương trình bậc hai.'
        ),
        (
            'Bài toán Làm chung – Làm riêng & Năng suất',
            'Mô hình năng suất chuẩn (coi toàn bộ công việc là 1 đơn vị):\n'
            '• Nếu đội 1 làm riêng xong trong x ngày thì mỗi ngày làm được 1/x công việc.\n'
            '• Nếu đội 2 làm riêng xong trong y ngày thì mỗi ngày làm được 1/y công việc.\n'
            '• Khi cả hai làm chung trong T ngày xong công việc: 1/x + 1/y = 1/T (đặt ẩn phụ u = 1/x, v = 1/y để giải hệ cực gọn!).',
            'Ví dụ: Hai vòi nước cùng chảy vào bể cạn sau 6 giờ thì đầy. Nếu vòi 1 chảy 2 giờ rồi khóa, vòi 2 chảy tiếp 3 giờ thì được 2/5 bể. Hỏi mỗi vòi chảy riêng bao lâu đầy bể?\n'
            'Bước 1: Gọi thời gian chảy riêng đầy bể của vòi 1, 2 là x, y (giờ; x, y > 6). Đặt u = 1/x, v = 1/y.\n'
            'Bước 2: Hệ phương trình: { u + v = 1/6 ; 2u + 3v = 2/5 }.\n'
            'Bước 3: Nhân PT(1) với 2 rồi trừ: v = 2/5 − 2/6 = 1/15 ⇒ u = 1/6 − 1/15 = 1/10. Vậy x = 10 giờ, y = 15 giờ.',
            'Lỗi hay sai: Cộng thẳng thời gian x + y = 6 (làm chung phải NHANH hơn làm riêng, nên x > 6 và y > 6!), hoặc tìm ra u = 1/10 mà quên nghịch đảo lại x = 10.'
        ),
        (
            'Bài toán Mua bán, Lãi suất, Phần trăm & Tự kiểm nghiệm thực tế',
            'Các bài toán tăng/giảm phần trăm và lập hệ 2 ẩn:\n'
            '• Gọi giá gốc hoặc số lượng ban đầu là x, y (kèm điều kiện x, y > 0; nếu đếm người/vé/sản phẩm phải thêm x, y ∈ ℕ*).\n'
            '• Tăng a%: giá trị mới là x(1 + a/100); Giảm b%: giá trị mới là y(1 − b/100).\n'
            '• Sau khi giải xong, BẮT BUỘC thử nghiệm ngược vào lời văn gốc của đề bài.',
            'Ví dụ: Một rạp bán tổng cộng 12 vé gồm vé trẻ em 20 nghìn và vé người lớn 35 nghìn, thu tổng cộng 330 nghìn đồng. Tính số vé mỗi loại.\n'
            'Bước 1: Gọi số vé trẻ em là x, số vé người lớn là y (x, y ∈ ℕ*; x, y < 12).\n'
            'Bước 2: Lập hệ: { x + y = 12 ; 20x + 35y = 330 }.\n'
            'Bước 3: Thế x = 12 − y vào PT(2): 20(12 − y) + 35y = 330 ⇒ 15y = 90 ⇒ y = 6 ⇒ x = 6 (thỏa mãn). Vậy có 6 vé trẻ em và 6 vé người lớn.',
            'Lỗi hay sai: Quên điều kiện nguyên dương x, y ∈ ℕ* cho số vé/số người, hoặc nhầm đơn vị nghìn đồng với đồng giữa hai vế phương trình.'
        ),
    ],
    'G09T08': [
        (
            'Định nghĩa bốn Tỉ số lượng giác của góc nhọn α',
            'Trong tam giác vuông có góc nhọn α, xác định đúng 3 cạnh: Cạnh HUYỀN (đối diện góc 90°), Cạnh ĐỐI (đối diện góc α), Cạnh KỀ (kề góc α).\n'
            'Bốn tỉ số lượng giác (câu thơ nhớ: "Sin đi học – Cos không hư – Tan đoàn kết – Cot kết đoàn"):\n'
            '• sin α = Đối / Huyền\n'
            '• cos α = Kề / Huyền\n'
            '• tan α = Đối / Kề = sin α / cos α\n'
            '• cot α = Kề / Đối = cos α / sin α = 1 / tan α',
            'Ví dụ: Cho ΔABC vuông tại A có AB = 3, AC = 4, BC = 5. Tính các tỉ số lượng giác của góc B.\n'
            'Bước 1: Với góc nhọn B: cạnh đối là AC = 4, cạnh kề là AB = 3, cạnh huyền là BC = 5.\n'
            'Bước 2: sin B = 4/5; cos B = 3/5.\n'
            'Bước 3: tan B = 4/3; cot B = 3/4.',
            'Lỗi hay sai: Gán nhầm cạnh đối và cạnh kề khi đổi sang góc nhọn còn lại (với góc C thì cạnh đối lại là AB = 3, cạnh kề là AC = 4!).'
        ),
        (
            'Tỉ số lượng giác góc đặc biệt (30° – 45° – 60°) & Hai góc phụ nhau',
            '• Hai góc phụ nhau (α + β = 90°): sin α = cos β; cos α = sin β; tan α = cot β; cot α = tan β.\n'
            '• Bảng giá trị đặc biệt cần thuộc:\n'
            '  – 30°: sin = 1/2; cos = √3/2; tan = √3/3; cot = √3.\n'
            '  – 45°: sin = √2/2; cos = √2/2; tan = 1; cot = 1.\n'
            '  – 60°: sin = √3/2; cos = 1/2; tan = √3; cot = √3/3.\n'
            '• Hệ thức cơ bản: sin²α + cos²α = 1; tan α · cot α = 1; 0 < sin α, cos α < 1.',
            'Ví dụ: Không dùng máy tính, tính A = sin 30° + cos 60° − tan 45° + sin²25° + sin²65°.\n'
            'Bước 1: Thay giá trị góc đặc biệt: sin 30° = 1/2; cos 60° = 1/2; tan 45° = 1.\n'
            'Bước 2: Vì 25° + 65° = 90° nên sin 65° = cos 25° ⇒ sin²25° + sin²65° = sin²25° + cos²25° = 1.\n'
            'Bước 3: Cộng lại: A = 1/2 + 1/2 − 1 + 1 = 1.',
            'Lỗi hay sai: Nhầm sin 30° = √3/2 (của 60°) hoặc quên chuyển máy tính sang chế độ Độ (DEG) trước khi bấm sin, cos, tan.'
        ),
        (
            'Hệ thức cạnh – góc trong tam giác vuông & Ứng dụng đo chiều cao',
            'Trong tam giác vuông, mỗi cạnh góc vuông bằng:\n'
            '• (Cạnh huyền) × sin(góc đối)  HOẶC  (Cạnh huyền) × cos(góc kề).\n'
            '• (Cạnh góc vuông kia) × tan(góc đối)  HOẶC  (Cạnh góc vuông kia) × cot(góc kề).\n'
            'Giải tam giác vuông: Tìm tất cả cạnh và góc còn lại khi biết (1 cạnh + 1 góc nhọn) hoặc (2 cạnh).',
            'Ví dụ: Em đứng trên sân phẳng, cách chân tháp 20 m. Mắt em cách mặt sân 1,5 m. Đường nhìn từ mắt lên đỉnh tháp tạo với đường ngang một góc 35°. Tháp cao khoảng bao nhiêu mét?\n'
            'Bước 1: Phần tháp cao hơn tầm mắt là cạnh đối góc 35°, khoảng cách 20 m là cạnh kề.\n'
            'Bước 2: Dùng tan: h₁ = 20 · tan 35° ≈ 20 · 0,7002 ≈ 14,0 (m).\n'
            'Bước 3: Cộng thêm chiều cao tầm mắt: H = 14,0 + 1,5 = 15,5 (m).',
            'Lỗi hay sai: Quên cộng chiều cao từ mặt đất đến mắt người quan sát (1,5 m), hoặc chọn nhầm sin thay vì tan khi bài toán cho hai cạnh góc vuông (đối và kề).'
        ),
    ],
    'G09T09': [
        (
            'Đường tròn, dây cung & Tính đối xứng',
            '• Đường tròn tâm O bán kính R, kí hiệu (O; R), có tâm đối xứng là tâm O và có VÔ SỐ trục đối xứng (mọi đường thẳng đi qua tâm O).\n'
            '• Quan hệ đường kính và dây: Trong một đường tròn, ĐƯỜNG KÍNH LÀ DÂY LỚN NHẤT (mọi dây AB đều thỏa AB ≤ 2R).\n'
            '• Định lí vuông góc đường kính – dây: Đường kính vuông góc với một dây thì đi qua TRUNG ĐIỂM của dây ấy (OH ⊥ AB ⇒ HA = HB; và áp dụng Pythagore: R² = OH² + (AB/2)²).',
            'Ví dụ: Cho đường tròn (O; 5 cm) và dây AB cách tâm O một khoảng OH = 3 cm. Tính độ dài dây AB.\n'
            'Bước 1: Kẻ OH ⊥ AB tại H ⇒ H là trung điểm AB và OH = 3 cm, OA = R = 5 cm.\n'
            'Bước 2: Áp dụng Pythagore trong ΔOHA vuông tại H: HA = √(OA² − OH²) = √(5² − 3²) = 4 (cm).\n'
            'Bước 3: Suy ra dây AB = 2 · HA = 8 (cm).',
            'Lỗi hay sai: Quên nhân đôi HA ở bước cuối (trả lời AB = 4 cm thay vì 8 cm!).'
        ),
        (
            'Vị trí tương đối của đường thẳng và đường tròn & Tiếp tuyến',
            'Gọi d là khoảng cách từ tâm O đến đường thẳng a, R là bán kính:\n'
            '• d < R: đường thẳng CẮT đường tròn tại 2 điểm (cát tuyến).\n'
            '• d = R: đường thẳng TIẾP XÚC với đường tròn tại 1 điểm (tiếp tuyến).\n'
            '• d > R: đường thẳng KHÔNG GIAO NHAU với đường tròn.\n'
            'Dấu hiệu nhận biết tiếp tuyến: Đường thẳng đi qua một điểm thuộc đường tròn và VUÔNG GÓC với bán kính đi qua điểm đó.\n'
            'Tính chất hai tiếp tuyến cắt nhau (từ M ngoài (O) kẻ tiếp tuyến MA, MB): MA = MB; MO là phân giác ∠AMB và ∠AOB.',
            'Ví dụ: Từ điểm M cách tâm O của (O; 5 cm) một khoảng OM = 13 cm, kẻ hai tiếp tuyến MA, MB. Tính độ dài MA.\n'
            'Bước 1: Vì MA là tiếp tuyến tại A nên OA ⊥ MA (ΔOAM vuông tại A).\n'
            'Bước 2: Áp dụng Pythagore: MA = √(OM² − OA²) = √(13² − 5²) = √144 = 12 (cm).\n'
            'Bước 3: Theo tính chất hai tiếp tuyến cắt nhau: MB = MA = 12 (cm).',
            'Lỗi hay sai: Quên chứng minh giao điểm thuộc đường tròn khi chứng minh tiếp tuyến, hoặc đặt sai góc vuông tại M thay vì tại tiếp điểm A!'
        ),
        (
            'Vị trí tương đối của hai đường tròn',
            'Cho (O; R) và (O′; r) với R ≥ r và khoảng cách hai tâm d = OO′:\n'
            '• Ở ngoài nhau (0 điểm chung): d > R + r.\n'
            '• Tiếp xúc ngoài (1 điểm chung): d = R + r.\n'
            '• Cắt nhau (2 điểm chung): R − r < d < R + r.\n'
            '• Tiếp xúc trong (1 điểm chung): d = R − r (R > r).\n'
            '• Đựng nhau (0 điểm chung): d < R − r.',
            'Ví dụ: Cho hai đường tròn bán kính R = 5 và r = 3. Xác định vị trí tương đối khi d = OO′ lần lượt bằng 9; 8; 6; 2; 1.\n'
            'Bước 1: Tính tổng R + r = 8 và hiệu R − r = 2.\n'
            'Bước 2: So sánh d với 2 và 8: d = 9 > 8 (ngoài nhau); d = 8 = R + r (tiếp xúc ngoài); 2 < 6 < 8 (cắt nhau).\n'
            'Bước 3: d = 2 = R − r (tiếp xúc trong); d = 1 < 2 (đựng nhau).',
            'Lỗi hay sai: Nhầm giữa "ngoài nhau" (d > R + r) với "đựng nhau" (d < R − r), hoặc quên kiểm tra điều kiện R − r < d khi kết luận hai đường tròn cắt nhau.'
        ),
    ],
    'G09T10': [
        (
            'Góc ở tâm, số đo cung, độ dài cung & Diện tích hình quạt tròn',
            '• Góc ở tâm ∠AOB có số đo bằng số đo cung nhỏ AB bị chắn (0° < sđ ⁀AB ≤ 180°); cung lớn có số đo 360° − sđ(cung nhỏ).\n'
            '• Độ dài đường tròn: C = 2πR. Độ dài cung n°: l = (πRn) / 180.\n'
            '• Diện tích hình tròn: S = πR². Diện tích hình quạt tròn cung n°: S_q = (πR²n) / 360 = (l · R) / 2.\n'
            '• Diện tích hình vành khuyên (bán kính R > r): S = π(R² − r²).',
            'Ví dụ: Với đường tròn bán kính R = 6 cm, tính độ dài cung 60°, diện tích hình quạt 60° và diện tích vành khuyên giới hạn bởi R = 6 cm, r = 4 cm.\n'
            'Bước 1: Độ dài cung 60°: l = (π · 6 · 60) / 180 = 2π (cm).\n'
            'Bước 2: Diện tích hình quạt 60°: S_q = (π · 6² · 60) / 360 = 6π (cm²).\n'
            'Bước 3: Diện tích hình vành khuyên: S = π(6² − 4²) = π(36 − 16) = 20π (cm²).',
            'Lỗi hay sai: Nhầm mẫu 180 (công thức độ dài cung) với mẫu 360 (công thức diện tích quạt), hoặc lấy π(R − r)² thay vì π(R² − r²) cho hình vành khuyên!'
        ),
        (
            'Góc nội tiếp & Các hệ quả siêu hay dùng trong chứng minh hình',
            '• Góc nội tiếp có đỉnh nằm TRÊN đường tròn và hai cạnh chứa hai dây cung.\n'
            '• Định lí cốt lõi: Số đo góc nội tiếp bằng NỬA số đo cung bị chắn (và bằng NỬA góc ở tâm cùng chắn một cung): ∠ACB = (1/2) ∠AOB.\n'
            'Hệ quả vàng:\n'
            '  1) Các góc nội tiếp cùng chắn một cung (hoặc hai cung bằng nhau) thì BẰNG NHAU.\n'
            '  2) Góc nội tiếp chắn NỬA ĐƯỜNG TRÒN là GÓC VUÔNG (90°)!',
            'Ví dụ: Cho đường tròn (O) đường kính AB, lấy điểm C trên đường tròn sao cho ∠CAB = 30°. Tính ∠ACB và ∠COB.\n'
            'Bước 1: Vì ∠ACB là góc nội tiếp chắn nửa đường tròn đường kính AB nên ∠ACB = 90°.\n'
            'Bước 2: ∠COB là góc ở tâm và ∠CAB là góc nội tiếp cùng chắn cung nhỏ CB.\n'
            'Bước 3: Suy ra ∠COB = 2 · ∠CAB = 2 · 30° = 60°.',
            'Lỗi hay sai: Nhầm góc có đỉnh nằm bên trong đường tròn (không phải tâm, không nằm trên đường tròn) là góc nội tiếp.'
        ),
        (
            'Đường tròn ngoại tiếp, nội tiếp tam giác & Tứ giác nội tiếp',
            '• Đường tròn ngoại tiếp ΔABC: tâm là giao 3 đường TRUNG TRỰC (với tam giác vuông: tâm là trung điểm cạnh huyền, R = cạnh huyền / 2).\n'
            '• Đường tròn nội tiếp ΔABC: tâm là giao 3 đường PHÂN GIÁC trong (diện tích S = p · r ⇒ r = S / p, với p là nửa chu vi).\n'
            '• Tứ giác nội tiếp đường tròn: Có 4 đỉnh cùng nằm trên một đường tròn.\n'
            '• Tính chất & Dấu hiệu VÀNG: Tứ giác nội tiếp khi và chỉ khi TỔNG HAI GÓC ĐỐI BẰNG 180° (∠A + ∠C = ∠B + ∠D = 180°).',
            'Ví dụ: Tìm bán kính đường tròn ngoại tiếp R và nội tiếp r của tam giác vuông có 3 cạnh 3 cm, 4 cm, 5 cm.\n'
            'Bước 1: Vì là tam giác vuông cạnh huyền 5 cm nên R = 5/2 = 2,5 (cm).\n'
            'Bước 2: Diện tích S = (3 · 4)/2 = 6 (cm²); nửa chu vi p = (3 + 4 + 5)/2 = 6 (cm).\n'
            'Bước 3: Bán kính đường tròn nội tiếp r = S / p = 6 / 6 = 1 (cm).',
            'Lỗi hay sai: Nhầm tổng hai góc KỀ bằng 180° với tổng hai góc ĐỐI bằng 180° khi kiểm tra tứ giác nội tiếp.'
        ),
    ],
    'G09T11': [
        (
            'Đa giác đều: Góc ở tâm & Góc trong của đa giác đều n cạnh',
            '• Đa giác đều n cạnh có tất cả n cạnh bằng nhau và n góc trong bằng nhau (tam giác đều n = 3, hình vuông n = 4, ngũ giác đều n = 5, lục giác đều n = 6...).\n'
            '• Mọi đa giác đều đều có một đường tròn ngoại tiếp tâm O (tâm của đa giác đều).\n'
            '• Công thức tính nhanh:\n'
            '  – Tổng các góc trong: (n − 2) · 180°.\n'
            '  – Mỗi góc trong: [(n − 2) · 180°] / n.\n'
            '  – Góc ở tâm chắn mỗi cạnh: 360° / n.',
            'Ví dụ: Tính số đo mỗi góc trong và góc ở tâm của lục giác đều (n = 6) và ngũ giác đều (n = 5).\n'
            'Bước 1: Với lục giác đều (n = 6): góc ở tâm = 360° / 6 = 60°; mỗi góc trong = (4 · 180°) / 6 = 120°.\n'
            'Bước 2: Với ngũ giác đều (n = 5): góc ở tâm = 360° / 5 = 72°; mỗi góc trong = (3 · 180°) / 5 = 108°.\n'
            'Bước 3: Nhận xét: Lục giác đều chia được thành 6 tam giác đều có cạnh bằng bán kính R.',
            'Lỗi hay sai: Nhầm góc ở tâm (360°/n) với góc trong của đa giác đều ([(n − 2) · 180°]/n).'
        ),
        (
            'Phép quay giữ nguyên hình & Góc quay cơ bản của đa giác đều',
            '• Phép quay tâm O góc α (thuận hoặc ngược chiều kim đồng hồ) biến mỗi điểm M thành M′ sao cho OM′ = OM và góc quay từ OM đến OM′ bằng α.\n'
            '• Phép quay giữ nguyên đa giác đều n cạnh: Có n góc quay trong khoảng [0°; 360°) biến đa giác đều thành chính nó là các bội của góc cơ bản α₀ = 360° / n:\n'
            '  k · (360° / n) với k = 0, 1, 2, ..., n − 1.',
            'Ví dụ: Liệt kê các góc quay từ 0° đến dưới 360° giữ nguyên lục giác đều và ngũ giác đều.\n'
            'Bước 1: Lục giác đều có bước quay α₀ = 360° / 6 = 60° → các góc quay là: 0°; 60°; 120°; 180°; 240°; 300°.\n'
            'Bước 2: Ngũ giác đều có bước quay α₀ = 360° / 5 = 72° → các góc quay là: 0°; 72°; 144°; 216°; 288°.\n'
            'Bước 3: Lưu ý: Dù khung hình chồng khít, các đỉnh có đánh dấu vẫn dịch chuyển sang vị trí đỉnh kế tiếp.',
            'Lỗi hay sai: Quên góc quay 0° (hoặc tính cả 360° trùng với 0°) khi liệt kê các góc quay trong [0°; 360°).'
        ),
        (
            'Tính cạnh, bán kính & Ứng dụng đa giác đều trong họa tiết',
            'Ba đa giác đều hay gặp nhất nội tiếp đường tròn (O; R):\n'
            '• Tam giác đều: cạnh a = R√3.\n'
            '• Hình vuông: cạnh a = R√2.\n'
            '• Lục giác đều: cạnh a = R (rất đẹp: cạnh đúng bằng bán kính đường tròn ngoại tiếp!).\n'
            'Lát phẳng (ghép gạch): Chỉ có 3 đa giác đều lát kín mặt phẳng bằng một loại gạch là tam giác đều (60°), hình vuông (90°) và lục giác đều (120°) vì 360° chia hết cho 60°, 90°, 120°.',
            'Ví dụ: Một viên gạch hình lục giác đều nội tiếp đường tròn bán kính R = 10 cm. Tính chu vi và diện tích viên gạch.\n'
            'Bước 1: Cạnh lục giác đều a = R = 10 cm ⇒ Chu vi C = 6 · 10 = 60 (cm).\n'
            'Bước 2: Lục giác đều gồm 6 tam giác đều cạnh 10 cm; mỗi tam giác có chiều cao h = 5√3 cm và diện tích (10 · 5√3)/2 = 25√3 cm².\n'
            'Bước 3: Tổng diện tích S = 6 · 25√3 = 150√3 ≈ 259,8 (cm²).',
            'Lỗi hay sai: Nghĩ ngũ giác đều (góc 108°) lát kín được mặt phẳng — 360° không chia hết cho 108° nên ghép lại luôn hở khe!'
        ),
    ],
    'G09T12': [
        (
            'Hình trụ: Diện tích xung quanh, Toàn phần & Thể tích',
            'Hình trụ tạo thành khi quay hình chữ nhật quanh một cạnh cố định; có bán kính đáy R và chiều cao h.\n'
            'Khi trải phẳng mặt xung quanh hình trụ, ta được một HÌNH CHỮ NHẬT có chiều rộng h và chiều dài bằng chu vi đáy 2πR.\n'
            'Công thức cốt lõi:\n'
            '• Diện tích xung quanh: Sxq = 2πRh.\n'
            '• Diện tích toàn phần (gồm 2 đáy tròn): Stp = 2πRh + 2πR².\n'
            '• Thể tích: V = S_đáy · h = πR²h.',
            'Ví dụ: Tính diện tích xung quanh (Sxq), diện tích toàn phần (Stp) và thể tích (V) của hình trụ có bán kính đáy R = 3 cm, chiều cao h = 4 cm.\n'
            'Bước 1: Sxq = 2π · 3 · 4 = 24π (cm²).\n'
            'Bước 2: Stp = 24π + 2 · π · 3² = 24π + 18π = 42π (cm²).\n'
            'Bước 3: V = π · 3² · 4 = 36π (cm³).',
            'Lỗi hay sai: Đề cho ĐƯỜNG KÍNH d mà thay thẳng vào R trong công thức πR²h (làm thể tích sai gấp 4 lần!).'
        ),
        (
            'Hình nón: Đường sinh, Diện tích xung quanh & Thể tích',
            'Hình nón tạo thành khi quay tam giác vuông quanh một cạnh góc vuông; có bán kính đáy R, chiều cao h và ĐƯỜNG SINH l.\n'
            '• Liên hệ Pythagore bắt buộc nhớ: l² = R² + h².\n'
            '• Diện tích xung quanh (hình quạt tròn trải ra): Sxq = πRl.\n'
            '• Diện tích toàn phần (thêm 1 đáy tròn): Stp = πRl + πR².\n'
            '• Thể tích (bằng 1/3 thể tích hình trụ cùng đáy, cùng chiều cao): V = (1/3)πR²h.',
            'Ví dụ: Hình nón có bán kính đáy R = 3 cm, chiều cao h = 4 cm. Tính đường sinh l, Sxq và V.\n'
            'Bước 1: Tính đường sinh theo Pythagore: l = √(R² + h²) = √(3² + 4²) = 5 (cm).\n'
            'Bước 2: Diện tích xung quanh: Sxq = π · 3 · 5 = 15π (cm²).\n'
            'Bước 3: Thể tích: V = (1/3)π · 3² · 4 = 12π (cm³).',
            'Lỗi hay sai: Nhầm chiều cao h với đường sinh l (dùng h để tính Sxq = πRh hoặc dùng l để tính thể tích!), hoặc quên hệ số 1/3 trong thể tích hình nón.'
        ),
        (
            'Hình cầu: Mặt cắt qua tâm, Diện tích mặt cầu & Thể tích',
            'Hình cầu tâm O bán kính R tạo thành khi quay nửa hình tròn quanh đường kính.\n'
            '• Thiết diện (mặt cắt) đi qua tâm O là hình tròn lớn nhất bán kính R.\n'
            'Công thức cốt lõi:\n'
            '• Diện tích mặt cầu: S = 4πR² (= πd²).\n'
            '• Thể tích hình cầu: V = (4/3)πR³.\n'
            'Mẹo nhớ bậc: Diện tích luôn có R² (4πR²); Thể tích luôn có R³ ((4/3)πR³).',
            'Ví dụ: Tính diện tích mặt cầu và thể tích của quả cầu có bán kính R = 3 cm.\n'
            'Bước 1: Diện tích mặt cầu: S = 4π · 3² = 36π (cm²).\n'
            'Bước 2: Thể tích hình cầu: V = (4/3)π · 3³ = (4/3)π · 27 = 36π (cm³).\n'
            'Bước 3: Nếu đề yêu cầu số thập phân, thay π ≈ 3,14 để tính và làm tròn theo đúng yêu cầu.',
            'Lỗi hay sai: Nhầm công thức thể tích hình cầu thành (4/3)πR² (thiếu mũ 3!) hoặc (1/3)πR³ (nhầm với hình nón).'
        ),
    ],
    'G09T13': [
        (
            'Bảng tần số, Tần số tương đối & Biểu đồ cột / quạt tròn',
            'Cho mẫu dữ liệu cỡ N:\n'
            '• Tần số (nᵢ): Số lần xuất hiện của giá trị xᵢ trong mẫu. Luôn kiểm tra: n₁ + n₂ + ... + nₖ = N.\n'
            '• Tần số tương đối (fᵢ): Tỉ số giữa tần số và cỡ mẫu, thường viết dưới dạng phần trăm:\n'
            '  fᵢ = (nᵢ / N) × 100%  (tổng tất cả các fᵢ luôn bằng 100%).\n'
            '• Vì sao cần tần số tương đối? Để SO SÁNH CÔNG BẰNG giữa hai lớp/nhóm có sĩ số N khác nhau!',
            'Ví dụ: Thời gian chạy (giây) của 6 bạn là: 12; 12; 13; 15; 16; 16. Lập bảng tần số và tần số tương đối.\n'
            'Bước 1: Cỡ mẫu N = 6. Các giá trị khác nhau: 12; 13; 15; 16.\n'
            'Bước 2: Tần số tương ứng: 2; 1; 1; 2 (kiểm tra tổng: 2 + 1 + 1 + 2 = 6).\n'
            'Bước 3: Chia số bạn ở mỗi mức cho 6. Có 2 trong 6 bạn chạy hết 12 giây nên tần số tương đối là 2/6 ≈ 33,3%. Với 13, 15 và 16 giây, ta lần lượt được khoảng 16,7%, 16,7% và 33,3%.',
            'Lỗi hay sai: So sánh trực tiếp số lượng (tần số) giữa hai lớp có sĩ số khác nhau thay vì so sánh tần số tương đối (%).'
        ),
        (
            'Bảng tần số ghép nhóm & Biểu đồ tần số ghép nhóm',
            'Khi dữ liệu liên tục hoặc có quá nhiều giá trị khác nhau, ta chia thành các nhóm dạng nửa khoảng [a; b):\n'
            '• Quy ước đầu mút RẤT QUAN TRỌNG: Nhóm [a; b) gồm các giá trị x thỏa mãn a ≤ x < b (LẤY đầu mút trái a, KHÔNG LẤY đầu mút phải b).\n'
            '• Biểu đồ tần số ghép nhóm gồm các cột hình chữ nhật đứng SÁT NHAU (không hở khe), chiều rộng bằng độ dài nhóm và chiều cao là tần số (hoặc tần số tương đối).',
            'Ví dụ: Ghép mẫu 12; 12; 13; 15; 16; 16 vào hai nhóm [12; 15) và [15; 18).\n'
            'Bước 1: Nhóm [12; 15) gồm các giá trị từ 12 đến nhỏ hơn 15: {12; 12; 13} → tần số 3 (50%).\n'
            'Bước 2: Giá trị 15 thuộc nhóm [15; 18) (vì đầu mút 15 bên nhóm đầu là ngoặc tròn)! Nhóm [15; 18) gồm {15; 16; 16} → tần số 3 (50%).\n'
            'Bước 3: Kiểm tra tổng tần số: 3 + 3 = 6 = N (đúng).',
            'Lỗi hay sai: Xếp nhầm giá trị ranh giới (như 15) vào cả hai nhóm hoặc vào nhầm nhóm [12; 15). Luôn nhớ: ngoặc vuông "[" lấy, ngoặc tròn ")" không lấy.'
        ),
        (
            'Không gian mẫu Ω & Tính xác suất của biến cố',
            '• Không gian mẫu Ω là tập hợp TẤT CẢ các kết quả có thể xảy ra của phép thử ngẫu nhiên.\n'
            '• Số phần tử không gian mẫu kí hiệu n(Ω); số kết quả thuận lợi cho biến cố A kí hiệu n(A).\n'
            '• Khi các kết quả trong Ω ĐỒNG KHẢ NĂNG: P(A) = n(A) / n(Ω).\n'
            '• Lưu ý đặc biệt: Không được gộp các cá thể khác nhau có cùng giá trị thành 1 kết quả đồng khả năng (ví dụ chọn 1 trong 6 bạn thì n(Ω) = 6, không phải 4 giá trị thời gian!).',
            'Ví dụ: Chọn ngẫu nhiên 1 bạn trong 6 bạn có thời gian chạy 12; 12; 13; 15; 16; 16 giây. Tính xác suất chọn được bạn chạy dưới 15 giây.\n'
            'Bước 1: Không gian mẫu Ω gồm 6 bạn riêng biệt (đồng khả năng) ⇒ n(Ω) = 6.\n'
            'Bước 2: Các kết quả thuận lợi (thời gian < 15 giây) có 3 bạn (12; 12; 13) ⇒ n(A) = 3.\n'
            'Bước 3: Xác suất P(A) = 3/6 = 1/2 = 50%.',
            'Lỗi hay sai: Đếm không gian mẫu theo 4 giá trị {12; 13; 15; 16} rồi tính P = 2/4 — sai vì giá trị 12 và 16 có tới 2 bạn nên không đồng khả năng với 13 và 15!'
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
    """High-clarity, labeled geometry & visual concept SVGs for Grades 7, 8, and 9."""
    if uid == 'G07T07':
        body = (
            # Parallel lines a, b and transversal c
            '<line x1="70" y1="150" x2="430" y2="150" stroke="#2f664b" stroke-width="4"/>'
            '<line x1="70" y1="295" x2="430" y2="295" stroke="#2f664b" stroke-width="4"/>'
            '<line x1="330" y1="80" x2="175" y2="370" stroke="#1d4436" stroke-width="3.5"/>'
            # Parallel arrow ticks
            '<polyline points="370,142 385,150 370,158" fill="none" stroke="#2f664b" stroke-width="3"/>'
            '<polyline points="370,287 385,295 370,303" fill="none" stroke="#2f664b" stroke-width="3"/>'
            # Angle arcs (alternate interior + corresponding)
            '<path d="M 262 150 A 32 32 0 0 0 278 178" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            '<path d="M 248 295 A 32 32 0 0 0 232 267" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            '<path d="M 218 295 A 32 32 0 0 1 202 323" fill="none" stroke="#2f664b" stroke-width="3.5"/>'
            # Labels
            '<text x="76" y="138" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">a</text>'
            '<text x="76" y="283" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">b (a // b)</text>'
            '<text x="336" y="96" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">c</text>'
            '<text x="242" y="185" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">A₁</text>'
            '<text x="244" y="274" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">B₁</text>'
            '<text x="172" y="328" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">B₂</text>'
            # Right summary card
            '<rect x="455" y="100" width="315" height="275" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="478" y="140" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Khi a // b bị c cắt:</text>'
            '<text x="478" y="182" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">• So le trong: A₁ = B₁</text>'
            '<text x="478" y="220" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">• Đồng vị: A₁ = B₂</text>'
            '<text x="478" y="258" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">• Trong cùng phía bù nhau:</text>'
            '<text x="492" y="286" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">Tổng bằng 180°</text>'
            '<text x="478" y="334" font-family="Arial,sans-serif" font-size="16" fill="#466357">Tiên đề Euclid: Qua 1 điểm</text>'
            '<text x="478" y="356" font-family="Arial,sans-serif" font-size="16" fill="#466357">ngoài b chỉ có 1 đường // b.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G07T08':
        body = (
            # Three cards for c.c.c, c.g.c, g.c.g
            '<rect x="35" y="85" width="230" height="255" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="115" y="118" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">1) c.c.c</text>'
            '<polygon points="75,270 150,155 225,270" fill="#ffffff" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="104" y1="208" x2="120" y2="218" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="180" y1="208" x2="196" y2="218" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="184" y1="214" x2="200" y2="224" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="145" y1="262" x2="145" y2="278" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="152" y1="262" x2="152" y2="278" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="159" y1="262" x2="159" y2="278" stroke="#c85a32" stroke-width="3"/>'
            '<text x="68" y="318" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">3 cặp cạnh tương ứng</text>'

            '<rect x="285" y="85" width="230" height="255" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="365" y="118" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#6f4b18">2) c.g.c</text>'
            '<polygon points="325,270 400,155 475,270" fill="#ffffff" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="354" y1="208" x2="370" y2="218" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="395" y1="262" x2="395" y2="278" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="403" y1="262" x2="403" y2="278" stroke="#c85a32" stroke-width="3"/>'
            '<path d="M 358 270 A 33 33 0 0 0 343 242" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            '<text x="308" y="318" font-family="Arial,sans-serif" font-size="16" fill="#6f4b18">2 cạnh &amp; góc XEN GIỮA</text>'

            '<rect x="535" y="85" width="230" height="255" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="615" y="118" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">3) g.c.g</text>'
            '<polygon points="575,270 650,155 725,270" fill="#ffffff" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="650" y1="262" x2="650" y2="278" stroke="#c85a32" stroke-width="3"/>'
            '<path d="M 608 270 A 33 33 0 0 0 593 242" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            '<path d="M 692 270 A 33 33 0 0 1 707 242" fill="none" stroke="#2f664b" stroke-width="3.5"/>'
            '<text x="562" y="318" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">1 cạnh &amp; 2 góc KỀ cạnh</text>'

            '<rect x="35" y="365" width="730" height="72" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="62" y="408" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">Viết ΔABC = ΔDEF khi A ứng với D, B ứng với E và C ứng với F.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G07T10':
        body = (
            # Scalene triangle illustrating side-angle relation
            '<polygon points="90,305 230,115 430,305" fill="#e2efd4" stroke="#2f664b" stroke-width="3.5"/>'
            '<text x="222" y="102" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">A</text>'
            '<text x="68" y="318" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">B</text>'
            '<text x="438" y="318" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">C</text>'
            '<text x="118" y="205" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">c = 5</text>'
            '<text x="335" y="200" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">b = 6</text>'
            '<text x="238" y="335" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">a = 7 (lớn nhất)</text>'
            '<path d="M 212 140 A 30 30 0 0 0 250 137" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            # Right rule panel
            '<rect x="475" y="105" width="295" height="295" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="498" y="145" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">1) Quan hệ cạnh – góc</text>'
            '<text x="498" y="178" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">Cạnh lớn hơn ⇔ Góc đối lớn hơn</text>'
            '<text x="498" y="208" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">5 &lt; 6 &lt; 7 ⇒ ∠C &lt; ∠B &lt; ∠A</text>'
            '<line x1="495" y1="235" x2="750" y2="235" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="498" y="272" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">2) Bất đẳng thức tam giác</text>'
            '<text x="498" y="310" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">|b − c| &lt; a &lt; b + c</text>'
            '<text x="498" y="346" font-family="Arial,sans-serif" font-size="16" fill="#466357">Mẹo: Tổng 2 cạnh bé &gt; cạnh lớn</text>'
            '<text x="498" y="372" font-family="Arial,sans-serif" font-size="16" fill="#466357">Kiểm tra: 5 + 6 = 11 &gt; 7 (đúng)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G08T09':
        body = (
            # Hierarchy diagram of special quadrilaterals
            '<rect x="275" y="75" width="250" height="58" rx="12" fill="#edf5e3" stroke="#2f664b" stroke-width="2.5"/>'
            '<text x="322" y="111" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Hình bình hành</text>'
            # Arrows down-left and down-right
            '<line x1="340" y1="133" x2="215" y2="195" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="460" y1="133" x2="585" y2="195" stroke="#2f664b" stroke-width="3"/>'
            '<text x="115" y="168" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">+ 1 góc vuông</text>'
            '<text x="115" y="186" font-family="Arial,sans-serif" font-size="15" fill="#c85a32">hoặc 2 đ.chéo =</text>'
            '<text x="538" y="168" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">+ 2 cạnh kề =</text>'
            '<text x="538" y="186" font-family="Arial,sans-serif" font-size="15" fill="#c85a32">hoặc 2 đ.chéo ⊥</text>'
            # Rectangle & Rhombus
            '<rect x="70" y="200" width="270" height="72" rx="12" fill="#ffffff" stroke="#2f664b" stroke-width="2.5"/>'
            '<text x="132" y="232" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Hình chữ nhật</text>'
            '<text x="102" y="258" font-family="Arial,sans-serif" font-size="15" fill="#466357">4 góc 90°, 2 đ.chéo bằng nhau</text>'

            '<rect x="460" y="200" width="270" height="72" rx="12" fill="#ffffff" stroke="#2f664b" stroke-width="2.5"/>'
            '<text x="546" y="232" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Hình thoi</text>'
            '<text x="486" y="258" font-family="Arial,sans-serif" font-size="15" fill="#466357">4 cạnh =, 2 đ.chéo ⊥ &amp; phân giác</text>'
            # Arrows converging to Square
            '<line x1="215" y1="272" x2="340" y2="338" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="585" y1="272" x2="460" y2="338" stroke="#c85a32" stroke-width="3"/>'
            '<text x="105" y="316" font-family="Arial,sans-serif" font-size="15" fill="#2f664b">+ 2 cạnh kề = / đ.chéo ⊥</text>'
            '<text x="530" y="316" font-family="Arial,sans-serif" font-size="15" fill="#2f664b">+ 1 góc 90° / đ.chéo =</text>'
            # Square
            '<rect x="245" y="342" width="310" height="86" rx="14" fill="#f7efdd" stroke="#c85a32" stroke-width="3"/>'
            '<text x="342" y="378" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#c85a32">Hình vuông</text>'
            '<text x="272" y="408" font-family="Arial,sans-serif" font-size="16" fill="#6f4b18">Hội tụ ĐỦ tính chất chữ nhật &amp; thoi</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G08T10':
        body = (
            # Right triangle 3-4-5 with squares/formula
            '<polygon points="120,335 120,145 370,335" fill="#e2efd4" stroke="#2f664b" stroke-width="4"/>'
            '<polyline points="120,308 147,308 147,335" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<text x="98" y="352" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">A</text>'
            '<text x="98" y="142" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">B</text>'
            '<text x="380" y="352" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">C</text>'
            '<text x="58" y="248" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#2f664b">a = 3</text>'
            '<text x="220" y="368" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#2f664b">b = 4</text>'
            '<text x="248" y="220" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#c85a32">c = 5 (huyền)</text>'
            # Right panel
            '<rect x="445" y="100" width="320" height="295" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="470" y="142" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#1d4436">Định lí Pythagore</text>'
            '<rect x="470" y="162" width="270" height="58" rx="10" fill="#f7efdd" stroke="#c85a32" stroke-width="2"/>'
            '<text x="528" y="200" font-family="Arial,sans-serif" font-size="26" font-weight="700" fill="#c85a32">c² = a² + b²</text>'
            '<text x="470" y="256" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">• Tìm huyền: c = √(a² + b²)</text>'
            '<text x="470" y="290" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">• Tìm cạnh góc vuông:</text>'
            '<text x="488" y="318" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">a = √(c² − b²)</text>'
            '<text x="470" y="362" font-family="Arial,sans-serif" font-size="16" fill="#466357">Bộ ba đẹp: (3,4,5) · (5,12,13) · (8,15,17)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G08T11':
        body = (
            # Triangle ABC with DE // BC
            '<polygon points="240,95 95,355 395,355" fill="#e2efd4" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="168" y1="225" x2="318" y2="225" stroke="#c85a32" stroke-width="4"/>'
            '<polyline points="235,217 250,225 235,233" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<polyline points="235,347 250,355 235,363" fill="none" stroke="#2f664b" stroke-width="3"/>'
            '<circle cx="168" cy="225" r="5" fill="#c85a32"/>'
            '<circle cx="318" cy="225" r="5" fill="#c85a32"/>'
            '<text x="232" y="84" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">A</text>'
            '<text x="72" y="366" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">B</text>'
            '<text x="404" y="366" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">C</text>'
            '<text x="142" y="230" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#c85a32">D</text>'
            '<text x="328" y="230" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="#c85a32">E</text>'
            # Right panel
            '<rect x="445" y="95" width="320" height="305" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="470" y="136" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Khi DE // BC:</text>'
            '<text x="470" y="178" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">1) Định lí Thalès:</text>'
            '<text x="488" y="210" font-family="Arial,sans-serif" font-size="19" fill="#1d4436">AD/AB = AE/AC = DE/BC</text>'
            '<text x="488" y="242" font-family="Arial,sans-serif" font-size="18" fill="#466357">và AD/DB = AE/EC</text>'
            '<line x1="468" y1="268" x2="742" y2="268" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="470" y="304" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">2) Đường trung bình:</text>'
            '<text x="470" y="336" font-family="Arial,sans-serif" font-size="17" fill="#1d4436">D, E là trung điểm AB, AC</text>'
            '<text x="470" y="366" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">⇒ DE // BC và DE = ½ BC</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G09T05':
        body = (
            # Left: a > 0 parabola
            '<line x1="65" y1="315" x2="365" y2="315" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="215" y1="95" x2="215" y2="355" stroke="#1d4436" stroke-width="2.5"/>'
            '<path d="M 105 125 Q 215 505 325 125" fill="none" stroke="#2f664b" stroke-width="4"/>'
            '<circle cx="215" cy="315" r="6" fill="#c85a32"/>'
            '<text x="355" y="338" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">x</text>'
            '<text x="224" y="110" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">y</text>'
            '<text x="224" y="336" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#c85a32">O(0;0)</text>'
            '<text x="115" y="395" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">a &gt; 0: quay LÊN (y ≥ 0)</text>'
            '<text x="115" y="422" font-family="Arial,sans-serif" font-size="16" fill="#466357">Đỉnh O là điểm thấp nhất</text>'
            # Right: a < 0 parabola
            '<line x1="435" y1="155" x2="735" y2="155" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="585" y1="100" x2="585" y2="355" stroke="#1d4436" stroke-width="2.5"/>'
            '<path d="M 475 345 Q 585 -35 695 345" fill="none" stroke="#c85a32" stroke-width="4"/>'
            '<circle cx="585" cy="155" r="6" fill="#2f664b"/>'
            '<text x="725" y="145" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">x</text>'
            '<text x="594" y="115" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">y</text>'
            '<text x="594" y="145" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">O(0;0)</text>'
            '<text x="480" y="395" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">a &lt; 0: quay XUỐNG (y ≤ 0)</text>'
            '<text x="480" y="422" font-family="Arial,sans-serif" font-size="16" fill="#466357">Cả hai đều đối xứng qua Oy</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G09T08':
        body = (
            # Right triangle with labeled angle alpha, Opposite, Adjacent, Hypotenuse
            '<polygon points="95,345 395,345 395,135" fill="#e2efd4" stroke="#2f664b" stroke-width="4"/>'
            '<polyline points="368,345 368,318 395,318" fill="none" stroke="#1d4436" stroke-width="3"/>'
            '<path d="M 160 345 A 65 65 0 0 0 148 308" fill="none" stroke="#c85a32" stroke-width="4"/>'
            '<text x="168" y="330" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#c85a32">α</text>'
            '<text x="215" y="378" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Cạnh KỀ</text>'
            '<text x="406" y="248" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">Cạnh ĐỐI</text>'
            '<text x="155" y="218" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#2f664b">Cạnh HUYỀN</text>'
            # Right formula box
            '<rect x="515" y="95" width="255" height="310" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="538" y="136" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">4 Tỉ số lượng giác</text>'
            '<text x="538" y="182" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">sin α = Đối / Huyền</text>'
            '<text x="538" y="222" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">cos α = Kề / Huyền</text>'
            '<text x="538" y="262" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">tan α = Đối / Kề</text>'
            '<text x="538" y="302" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">cot α = Kề / Đối</text>'
            '<line x1="535" y1="328" x2="750" y2="328" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="538" y="362" font-family="Arial,sans-serif" font-size="16" fill="#466357">sin²α + cos²α = 1</text>'
            '<text x="538" y="388" font-family="Arial,sans-serif" font-size="16" fill="#466357">tan α · cot α = 1</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G09T10':
        body = (
            # Circle centered at (240, 245) radius 135
            '<circle cx="240" cy="245" r="135" fill="#edf5e3" stroke="#2f664b" stroke-width="3.5"/>'
            # Points: O(240,245), A(135,330), B(345,330), C(240,110)
            '<line x1="240" y1="245" x2="135" y2="330" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="240" y1="245" x2="345" y2="330" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="240" y1="110" x2="135" y2="330" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="240" y1="110" x2="345" y2="330" stroke="#2f664b" stroke-width="3"/>'
            '<circle cx="240" cy="245" r="5" fill="#c85a32"/>'
            '<circle cx="240" cy="110" r="5" fill="#1d4436"/>'
            '<circle cx="135" cy="330" r="5" fill="#1d4436"/>'
            '<circle cx="345" cy="330" r="5" fill="#1d4436"/>'
            # Labels
            '<text x="232" y="98" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">C</text>'
            '<text x="250" y="242" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">O</text>'
            '<text x="112" y="346" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">A</text>'
            '<text x="352" y="346" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">B</text>'
            '<text x="226" y="160" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">α</text>'
            '<text x="224" y="294" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">2α</text>'
            # Right rule card
            '<rect x="425" y="100" width="345" height="295" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="450" y="140" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">Góc với đường tròn</text>'
            '<text x="450" y="182" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">• Góc nội tiếp = ½ Góc ở tâm</text>'
            '<text x="466" y="212" font-family="Arial,sans-serif" font-size="18" fill="#1d4436">∠ACB = ½ ∠AOB = ½ sđ ⁀AB</text>'
            '<text x="450" y="254" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">• Chắn nửa đường tròn = 90°</text>'
            '<line x1="448" y1="280" x2="745" y2="280" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="450" y="316" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">• Tứ giác nội tiếp ABCD:</text>'
            '<text x="466" y="348" font-family="Arial,sans-serif" font-size="18" fill="#2f664b">∠A + ∠C = ∠B + ∠D = 180°</text>'
        )
        return _svg_wrap(title, body)

    return None


def apply_deep_grade789(units, assets_dir, titles=None):
    """Apply deep lessons and custom geometry SVGs for Grade 7, 8, and 9 units."""
    titles = titles or {}
    all_deep = {}
    all_deep.update(GRADE7_LESSONS)
    all_deep.update(GRADE8_LESSONS)
    all_deep.update(GRADE9_LESSONS)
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
