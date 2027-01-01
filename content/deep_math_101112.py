"""Deep, step-by-step Vietnamese Math theory & custom visual SVGs for Grades 10, 11, and 12 (THPT)."""
import html

# Each entry maps unit_id -> list of 3 lessons: (title, body, example, trap)
# Multiline strings use '\n' so the UI renders crisp paragraphs and step-by-step blocks.

GRADE10_LESSONS = {
    'G10T01': [
        (
            'Mệnh đề, phủ định và mệnh đề kéo theo – tương đương',
            'Mệnh đề là câu khẳng định có tính đúng HOẶC sai rõ ràng (không thể vừa đúng vừa sai).\n'
            'Quy tắc lập mệnh đề phủ định (P̄):\n'
            '• Phủ định của "∀x ∈ X, P(x)" là "∃x ∈ X, P̄(x)" (chỉ cần TỒN TẠI MỘT giá trị vi phạm).\n'
            '• Phủ định của "∃x ∈ X, P(x)" là "∀x ∈ X, P̄(x)".\n'
            '• Mệnh đề kéo theo P ⇒ Q chỉ SAI khi P đúng mà Q sai. Mệnh đề đảo là Q ⇒ P (P ⇒ Q đúng không tự suy ra Q ⇒ P đúng).\n'
            '• Mệnh đề tương đương P ⇔ Q đúng khi cả P ⇒ Q và Q ⇒ P cùng đúng (điều kiện cần và đủ).',
            'Ví dụ: Cho mệnh đề P: "∀x ∈ R, x² − 2x + 2 > 0". Xét tính đúng sai và viết mệnh đề phủ định P̄.\n'
            'Bước 1: Biến đổi x² − 2x + 2 = (x − 1)² + 1 ≥ 1 > 0 với mọi x ∈ R ⇒ Mệnh đề P ĐÚNG.\n'
            'Bước 2: Đổi lượng từ ∀ thành ∃ và đảo dấu > thành ≤.\n'
            'Bước 3: Mệnh đề phủ định P̄: "∃x ∈ R, x² − 2x + 2 ≤ 0" (mệnh đề này SAI).',
            'Lỗi hay sai: Phủ định "∀x, x > 0" thành "∀x, x ≤ 0" (sai lượng từ!) hoặc phủ định dấu ">" thành "<" mà quên dấu "=" (phủ định của > là ≤).'
        ),
        (
            'Các phép toán tập hợp & Biểu đồ Ven',
            'Cho hai tập hợp A và B:\n'
            '• Giao (A ∩ B): các phần tử thuộc CẢ A VÀ B (điều kiện đồng thời).\n'
            '• Hợp (A ∪ B): các phần tử thuộc A HOẶC B (điều kiện ít nhất một).\n'
            '• Hiệu (A \\ B): các phần tử thuộc A NHƯNG KHÔNG thuộc B.\n'
            '• Phần bù (C_E A = E \\ A): dùng khi A ⊂ E.\n'
            'Công thức đếm thực tế: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
            'Ví dụ: Cho A = {1; 2; 3; 4; 5} và B = {3; 4; 5; 6; 7}. Tìm A ∩ B, A ∪ B và A \\ B.\n'
            'Bước 1: Phần tử chung của cả A và B: A ∩ B = {3; 4; 5}.\n'
            'Bước 2: Gộp tất cả phần tử (không lặp): A ∪ B = {1; 2; 3; 4; 5; 6; 7}.\n'
            'Bước 3: Lấy phần tử thuộc A rồi bỏ đi phần thuộc B: A \\ B = {1; 2}.',
            'Lỗi hay sai: Nhầm A \\ B với B \\ A (phép hiệu không giao hoán), hoặc quên trừ phần giao n(A ∩ B) khi đếm tổng số phần tử hợp.'
        ),
        (
            'Các tập con của R: Khoảng, đoạn, nửa khoảng trên trục số',
            'Cách đọc ngoặc tròn và ngoặc vuông trên trục số:\n'
            '• Ngoặc tròn (a; b): KHÔNG lấy hai đầu mút (a < x < b).\n'
            '• Ngoặc vuông [a; b]: CÓ lấy hai đầu mút (a ≤ x ≤ b).\n'
            '• Ở đầu −∞ và +∞ LUÔN dùng ngoặc tròn.\n'
            'Quy trình tìm A ∩ B, A ∪ B, A \\ B: Vẽ trục số, gạch bỏ phần KHÔNG lấy (đối với phép giao) hoặc tô đậm phần lấy (đối với phép hợp), kiểm tra kỹ từng đầu mút.',
            'Ví dụ: Cho A = (−2; 5] và B = [1; 7). Tìm A ∩ B, A ∪ B và A \\ B.\n'
            'Bước 1: Giao A ∩ B lấy phần chung từ 1 đến 5, cả hai đầu mút đều thuộc hai tập ⇒ A ∩ B = [1; 5].\n'
            'Bước 2: Hợp gồm những số thuộc ít nhất một trong hai tập. Cả −2 và 7 đều không thuộc tập nào nên phải bỏ cả hai đầu. Do đó A ∪ B = (−2; 7).\n'
            'Bước 3: Hiệu A \\ B giữ phần thuộc A nhưng bỏ từ 1 trở đi (bỏ cả số 1 vì 1 ∈ B) ⇒ A \\ B = (−2; 1).',
            'Lỗi hay sai: Viết A \\ B = (−2; 1] dù số 1 đã thuộc B và phải bị loại; hoặc viết [−∞; 3] thay vì (−∞; 3].'
        ),
    ],
    'G10T02': [
        (
            'Bất phương trình bậc nhất hai ẩn & Cách xác định miền nghiệm',
            'Bất phương trình bậc nhất hai ẩn có dạng ax + by < c (hoặc ≤, >, ≥) với a, b không đồng thời bằng 0.\n'
            'Quy trình 3 bước biểu diễn miền nghiệm:\n'
            '• Bước 1: Vẽ đường thẳng biên d: ax + by = c (nét liền nếu có dấu =; nét đứt nếu < hoặc >).\n'
            '• Bước 2: Chọn điểm thử M₀(x₀; y₀) KHÔNG nằm trên d (ưu tiên gốc O(0; 0) nếu c ≠ 0).\n'
            '• Bước 3: Thay tọa độ M₀ vào bất phương trình: nếu ĐÚNG thì nửa mặt phẳng chứa M₀ là miền nghiệm; nếu SAI thì lấy nửa mặt phẳng còn lại.',
            'Ví dụ: Biểu diễn miền nghiệm của bất phương trình 2x + y ≤ 4.\n'
            'Bước 1: Vẽ đường thẳng d: 2x + y = 4 đi qua A(0; 4) và B(2; 0) bằng nét liền.\n'
            'Bước 2: Thử gốc tọa độ O(0; 0): 2(0) + 0 = 0 ≤ 4 (ĐÚNG).\n'
            'Bước 3: Miền nghiệm là nửa mặt phẳng bờ d chứa điểm O(0; 0), kể cả bờ d.',
            'Lỗi hay sai: Thử gốc O(0; 0) ngay cả khi đường biên đi qua O (như x − 2y ≥ 0), dẫn đến 0 ≥ 0 không phân biệt được hai nửa mặt phẳng! Khi d qua O phải chọn điểm thử khác như (1; 0).'
        ),
        (
            'Hệ bất phương trình bậc nhất hai ẩn & Miền đa giác nghiệm',
            'Miền nghiệm của hệ là GIAO của các miền nghiệm của từng bất phương trình trong hệ.\n'
            'Mẹo vẽ sạch đẹp: Với mỗi bất phương trình, gạch bỏ phần KHÔNG PHẢI miền nghiệm; phần trắng còn sót lại sau cùng chính là miền nghiệm của hệ.\n'
            'Đỉnh của miền nghiệm tìm bằng cách giải hệ phương trình giao điểm của hai đường biên cắt nhau.',
            'Ví dụ: Tìm các đỉnh miền nghiệm của hệ: x ≥ 0; y ≥ 0; x + y ≤ 6; 2x + y ≤ 8.\n'
            'Bước 1: Hai điều kiện x ≥ 0, y ≥ 0 giới hạn miền ở góc phần tư thứ nhất.\n'
            'Bước 2: Đường x + y = 6 qua (6; 0), (0; 6); đường 2x + y = 8 qua (4; 0), (0; 8). Giao điểm hai đường này: (2x + y) − (x + y) = 2 ⇒ x = 2, y = 4.\n'
            'Bước 3: Miền nghiệm là tứ giác có 4 đỉnh: O(0; 0), A(4; 0), B(2; 4), C(0; 6).',
            'Lỗi hay sai: Lấy nhầm điểm (6; 0) hoặc (0; 8) làm đỉnh miền nghiệm dù chúng vi phạm bất phương trình còn lại trong hệ.'
        ),
        (
            'Bài toán quy hoạch tuyến tính (tối ưu chi phí, lợi nhuận)',
            'Định lí cốt lõi: Nếu miền nghiệm là một đa giác lồi (bị chặn), thì biểu thức tuyến tính F(x; y) = ax + by luôn đạt Giá trị lớn nhất (GTLN) và Giá trị nhỏ nhất (GTNN) tại một trong các ĐỈNH của đa giác đó.\n'
            'Quy trình 4 bước giải bài toán thực tế:\n'
            '• Bước 1: Đặt ẩn x, y kèm điều kiện (x ≥ 0, y ≥ 0, có thể nguyên).\n'
            '• Bước 2: Lập hệ bất phương trình ràng buộc từ đề bài và hàm mục tiêu F(x; y).\n'
            '• Bước 3: Xác định tọa độ tất cả các đỉnh của miền nghiệm.\n'
            '• Bước 4: Tính F tại từng đỉnh rồi so sánh chọn giá trị tối ưu.',
            'Ví dụ: Với miền tứ giác O(0; 0), A(4; 0), B(2; 4), C(0; 6), tìm giá trị lớn nhất của lợi nhuận F(x; y) = 3x + 2y (triệu đồng).\n'
            'Bước 1: Tính F tại các đỉnh: F(0; 0) = 0; F(4; 0) = 12; F(2; 4) = 3(2) + 2(4) = 14; F(0; 6) = 12.\n'
            'Bước 2: So sánh các giá trị: 14 là lớn nhất.\n'
            'Bước 3: Kết luận lợi nhuận tối đa là 14 triệu đồng khi x = 2 và y = 4.',
            'Lỗi hay sai: Chỉ kiểm tra các giao điểm trên trục tọa độ mà bỏ sót đỉnh nằm bên trong góc phần tư thứ nhất (giao của hai đường ràng buộc).'
        ),
    ],
    'G10T03': [
        (
            'Khái niệm hàm số, tập xác định và tính đồng biến – nghịch biến',
            'Hàm số y = f(x) gán mỗi x ∈ D với DUY NHẤT một giá trị y.\n'
            'Ba điều kiện tìm tập xác định D thường gặp:\n'
            '• Có mẫu số A(x): điều kiện A(x) ≠ 0.\n'
            '• Có căn bậc hai √B(x): điều kiện B(x) ≥ 0 (nếu căn ở mẫu thì B(x) > 0).\n'
            'Tính biến thiên trên khoảng (a; b):\n'
            '• Đồng biến: x tăng ⇒ y tăng (đồ thị đi lên từ trái sang phải).\n'
            '• Nghịch biến: x tăng ⇒ y giảm (đồ thị đi xuống từ trái sang phải).',
            'Ví dụ: Tìm tập xác định của hàm số y = √(x − 1) / (x − 3).\n'
            'Bước 1: Điều kiện trong căn bậc hai: x − 1 ≥ 0 ⇔ x ≥ 1.\n'
            'Bước 2: Điều kiện mẫu số khác 0: x − 3 ≠ 0 ⇔ x ≠ 3.\n'
            'Bước 3: Kết hợp hai điều kiện: D = [1; +∞) \\ {3}.',
            'Lỗi hay sai: Quên loại giá trị làm mẫu bằng 0, hoặc giải √(x − 1) với điều kiện x − 1 > 0 dù căn nằm trên tử.'
        ),
        (
            'Hàm số bậc hai y = ax² + bx + c (a ≠ 0) & Parabol',
            'Đồ thị hàm bậc hai là một Parabol (P) có các yếu tố đặc trưng:\n'
            '• Đỉnh I(x_I; y_I) với x_I = −b/(2a) và y_I = f(x_I) = −Δ/(4a).\n'
            '• Trục đối xứng là đường thẳng thẳng đứng x = −b/(2a).\n'
            '• Nếu a > 0: bề lõm quay LÊN TRÊN (đỉnh I là điểm thấp nhất — GTNN); nghịch biến trên (−∞; x_I), đồng biến trên (x_I; +∞).\n'
            '• Nếu a < 0: bề lõm quay XUỐNG DƯỚI (đỉnh I là điểm cao nhất — GTLN); đồng biến trên (−∞; x_I), nghịch biến trên (x_I; +∞).',
            'Ví dụ: Xác định đỉnh, trục đối xứng và tập giá trị của y = x² − 4x + 3.\n'
            'Bước 1: Hệ số a = 1 > 0, b = −4, c = 3 ⇒ x_I = −(−4)/(2·1) = 2.\n'
            'Bước 2: Tung độ đỉnh y_I = 2² − 4(2) + 3 = −1 ⇒ Đỉnh I(2; −1), trục đối xứng x = 2.\n'
            'Bước 3: Vì a = 1 > 0 nên y ≥ −1 với mọi x ∈ R ⇒ Tập giá trị là [−1; +∞).',
            'Lỗi hay sai: Tính hoành độ đỉnh thiếu dấu trừ (viết b/(2a) thay vì −b/(2a)), hoặc quên xét dấu của a khi kết luận khoảng đồng biến/nghịch biến.'
        ),
        (
            'Lập phương trình Parabol & Bài toán tối ưu bậc hai',
            'Để xác định y = ax² + bx + c (a ≠ 0) cần 3 dữ kiện độc lập:\n'
            '• Đi qua điểm M(x₀; y₀) ⇒ ax₀² + bx₀ + c = y₀.\n'
            '• Có trục đối xứng x = k ⇒ −b/(2a) = k.\n'
            '• Có đỉnh I(x_I; y_I) ⇒ dùng nhanh dạng chính tắc y = a(x − x_I)² + y_I (chỉ còn 1 ẩn a!).\n'
            'Ứng dụng thực tế: Quỹ đạo ném bóng, cổng vòm parabol, bài toán tối đa hóa doanh thu/diện tích.',
            'Ví dụ: Một cổng vòm hình parabol có đỉnh cao 4 m so với mặt đất và chân cổng rộng 4 m. Tìm bề rộng cổng ở độ cao 3 m.\n'
            'Bước 1: Chọn gốc O ở giữa chân cổng ⇒ đỉnh I(0; 4) và chân cổng tại (−2; 0), (2; 0).\n'
            'Bước 2: Dùng dạng đỉnh y = a(x − 0)² + 4 = ax² + 4. Thay (2; 0): 4a + 4 = 0 ⇒ a = −1 ⇒ y = 4 − x².\n'
            'Bước 3: Tại độ cao y = 3: 4 − x² = 3 ⇒ x² = 1 ⇒ x = ±1. Bề rộng cổng ở độ cao 3 m là 1 − (−1) = 2 m.',
            'Lỗi hay sai: Chọn hệ trục lệch mà đặt nhầm tọa độ chân cổng, hoặc tìm được x = 1 rồi trả lời bề rộng là 1 m thay vì 2 m (quên tính đối xứng hai bên trục Oy).'
        ),
    ],
    'G10T04': [
        (
            'Định lí về dấu của tam thức bậc hai f(x) = ax² + bx + c',
            'Xét biệt thức Δ = b² − 4ac (hoặc Δ′ = b′² − ac) của tam thức f(x) = ax² + bx + c (a ≠ 0):\n'
            '• Nếu Δ < 0: f(x) luôn CÙNG DẤU với hệ số a với mọi x ∈ R.\n'
            '• Nếu Δ = 0: f(x) cùng dấu với a với mọi x ≠ −b/(2a) (tại x = −b/(2a) thì f(x) = 0).\n'
            '• Nếu Δ > 0: f(x) có hai nghiệm phân biệt x₁ < x₂; áp dụng câu thần chú "TRONG TRÁI – NGOÀI CÙNG" (trong khoảng (x₁; x₂) trái dấu a; ngoài khoảng nghiệm cùng dấu a).',
            'Ví dụ: Xét dấu tam thức f(x) = −x² + 5x − 6.\n'
            'Bước 1: Giải −x² + 5x − 6 = 0 được x₁ = 2, x₂ = 3; hệ số a = −1 < 0.\n'
            'Bước 2: Áp dụng "Trong trái – Ngoài cùng": trong khoảng (2; 3) mang dấu + (trái dấu a); ngoài hai khoảng (−∞; 2) và (3; +∞) mang dấu − (cùng dấu a).\n'
            'Bước 3: Kết luận f(x) > 0 ⇔ x ∈ (2; 3); f(x) < 0 ⇔ x ∈ (−∞; 2) ∪ (3; +∞).',
            'Lỗi hay sai: Thấy hai nghiệm 2 và 3 liền mặc định trong âm – ngoài dương mà quên nhìn hệ số a = −1 < 0!'
        ),
        (
            'Giải bất phương trình bậc hai & Điều kiện luôn dương/luôn âm',
            'Giải bất phương trình ax² + bx + c > 0 (hoặc ≥, <, ≤) chỉ cần lập bảng xét dấu tam thức rồi đọc khoảng thỏa mãn (chú ý lấy ngoặc vuông tại nghiệm nếu có dấu =).\n'
            'Điều kiện tham số m cực quan trọng cho kỳ thi THPT:\n'
            '• ax² + bx + c > 0, ∀x ∈ R ⇔ a > 0 và Δ < 0.\n'
            '• ax² + bx + c ≥ 0, ∀x ∈ R ⇔ a > 0 và Δ ≤ 0.\n'
            '• ax² + bx + c < 0, ∀x ∈ R ⇔ a < 0 và Δ < 0.\n'
            'Lưu ý: Nếu hệ số a chứa tham số m, PHẢI xét riêng trường hợp a = 0 trước!',
            'Ví dụ: Tìm m để x² − 2mx + m + 2 > 0 với mọi x ∈ R.\n'
            'Bước 1: Hệ số a = 1 > 0 (đã thỏa điều kiện dương).\n'
            'Bước 2: Yêu cầu Δ′ < 0 ⇔ (−m)² − 1·(m + 2) < 0 ⇔ m² − m − 2 < 0.\n'
            'Bước 3: Nghiệm của m² − m − 2 = 0 là m = −1 và m = 2; vì hệ số m² dương nên lấy khoảng trong: −1 < m < 2.',
            'Lỗi hay sai: Nghĩ f(x) > 0 ∀x cần Δ > 0 (ngược hoàn toàn! Δ > 0 thì đồ thị cắt trục Ox nên sẽ có lúc âm). Phải là Δ < 0 để đồ thị nằm hẳn phía trên trục Ox.'
        ),
        (
            'Phương trình quy về bậc hai chứa căn thức',
            'Hai dạng chuẩn trong chương trình lớp 10:\n'
            '• Dạng 1: √(ax² + bx + c) = √(dx² + ex + f) → Bình phương hai vế rồi THỬ LẠI nghiệm vào điều kiện trong căn ≥ 0 (chỉ cần kiểm tra một trong hai biểu thức trong căn).\n'
            '• Dạng 2: √(ax² + bx + c) = dx + e → Phải có điều kiện vế phải dx + e ≥ 0 trước khi bình phương (hoặc giải xong bắt buộc thử lại vào phương trình gốc!).\n'
            'Nguyên tắc vàng: Bình phương hai vế là phép biến đổi HỆ QUẢ (⇒), dễ sinh nghiệm ngoại lai nên luôn phải thử lại.',
            'Ví dụ: Giải phương trình √(x + 2) = x.\n'
            'Bước 1: Điều kiện vế phải không âm: x ≥ 0.\n'
            'Bước 2: Bình phương hai vế: x + 2 = x² ⇔ x² − x − 2 = 0 ⇔ x = 2 hoặc x = −1.\n'
            'Bước 3: Đối chiếu điều kiện x ≥ 0 (hoặc thử lại): x = 2 thỏa (√4 = 2); x = −1 loại (√1 = 1 ≠ −1). Nghiệm duy nhất x = 2.',
            'Lỗi hay sai: Kết luận cả hai nghiệm x = 2 và x = −1 vì quên đặt điều kiện vế phải không âm hoặc quên thử lại.'
        ),
    ],
    'G10T05': [
        (
            'Giá trị lượng giác của góc từ 0° đến 180° & Góc bù nhau',
            'Trên nửa đường tròn đơn vị (tâm O, bán kính R = 1), điểm M(x₀; y₀) ứng với góc α ∈ [0°; 180°] có:\n'
            '• sin α = y₀ (luôn ≥ 0 với mọi α ∈ [0°; 180°]).\n'
            '• cos α = x₀ (dương khi α nhọn; bằng 0 khi α = 90°; ÂM khi α tù!).\n'
            '• tan α = sin α / cos α (α ≠ 90°); cot α = cos α / sin α (0° < α < 180°).\n'
            'Quan hệ hai góc BÙ nhau (α và 180° − α):\n'
            '• sin(180° − α) = sin α (bằng nhau)\n'
            '• cos(180° − α) = −cos α; tan(180° − α) = −tan α; cot(180° − α) = −cot α (đổi dấu).',
            'Ví dụ: Cho cos α = −3/5 với 0° < α < 180°. Tính sin α và tan α.\n'
            'Bước 1: Dùng hệ thức cơ bản sin²α + cos²α = 1 ⇒ sin²α = 1 − (−3/5)² = 1 − 9/25 = 16/25.\n'
            'Bước 2: Vì 0° < α < 180° nên sin α > 0 ⇒ sin α = 4/5.\n'
            'Bước 3: tan α = sin α / cos α = (4/5) / (−3/5) = −4/3.',
            'Lỗi hay sai: Cho rằng cos 120° = cos 60° = 1/2 (sai! cos 120° = −1/2 vì 120° là góc tù), hoặc lấy sin α âm khi giải trong [0°; 180°].'
        ),
        (
            'Định lí Côsin & Định lí Sin trong tam giác',
            'Xét tam giác ABC có độ dài ba cạnh a = BC, b = CA, c = AB và bán kính đường tròn ngoại tiếp R:\n'
            '• Định lí Côsin: a² = b² + c² − 2bc·cos A (tương tự cho b², c²).\n'
            '  Hệ quả tìm góc từ 3 cạnh: cos A = (b² + c² − a²) / (2bc).\n'
            '• Định lí Sin: a / sin A = b / sin B = c / sin C = 2R.\n'
            'Mẹo chọn định lí:\n'
            '• Biết 2 cạnh + góc xen giữa (c-g-c) hoặc biết 3 cạnh (c-c-c) ⇒ dùng Định lí Côsin.\n'
            '• Biết 1 cạnh + góc đối diện hoặc cần tìm R ⇒ dùng Định lí Sin.',
            'Ví dụ: Cho tam giác ABC có b = 8, c = 5, góc A = 60°. Tính cạnh a và bán kính R.\n'
            'Bước 1: Áp dụng định lí Côsin: a² = 8² + 5² − 2·8·5·cos 60° = 64 + 25 − 80·(1/2) = 49 ⇒ a = 7.\n'
            'Bước 2: Áp dụng định lí Sin: 2R = a / sin A = 7 / (√3/2) = 14/√3.\n'
            'Bước 3: Suy ra R = 7/√3 = 7√3 / 3.',
            'Lỗi hay sai: Viết thiếu số 2 trong −2bc·cos A, hoặc viết a / sin A = R (thiếu hệ số 2 trước R!).'
        ),
        (
            'Biết những gì thì tính được diện tích tam giác?',
            'Tùy dữ kiện đề bài mà chọn công thức diện tích S nhanh nhất:\n'
            '1) S = (1/2)a·h_a (biết đáy và đường cao).\n'
            '2) S = (1/2)ab·sin C = (1/2)bc·sin A = (1/2)ca·sin B (biết 2 cạnh và góc xen giữa).\n'
            '3) S = abc / (4R) (liên hệ bán kính ngoại tiếp R).\n'
            '4) S = p·r với nửa chu vi p = (a + b + c)/2 (liên hệ bán kính nội tiếp r).\n'
            '5) Công thức Hê-rông: S = √[p(p − a)(p − b)(p − c)] (khi biết đủ 3 cạnh).',
            'Ví dụ: Tính diện tích tam giác có ba cạnh a = 5, b = 7, c = 8 và tìm bán kính nội tiếp r.\n'
            'Bước 1: Nửa chu vi p = (5 + 7 + 8)/2 = 10.\n'
            'Bước 2: Theo Hê-rông: S = √[10(10 − 5)(10 − 7)(10 − 8)] = √(10·5·3·2) = √300 = 10√3.\n'
            'Bước 3: Từ S = p·r ⇒ r = S / p = 10√3 / 10 = √3.',
            'Em thử kiểm tra p theo hai cách. Nhân đôi p phải ra chu vi. Ngoài ra, p phải lớn hơn cạnh dài nhất vì tổng hai cạnh kia lớn hơn cạnh ấy. Với ba cạnh 5, 7, 8 thì 2 × 10 = 20 và 10 > 8. Nếu p − 8 bằng 0 hoặc âm, em cần kiểm tra lại cả ba cạnh và phép tính.'
        ),
    ],
    'G10T06': [
        (
            'Khái niệm vectơ, quy tắc 3 điểm, quy tắc trừ & trung điểm',
            'Vectơ là đoạn thẳng có hướng (có điểm đầu, điểm cuối, giá, phương, hướng và độ dài).\n'
            'Các quy tắc biến đổi vectơ cốt lõi:\n'
            '• Quy tắc 3 điểm (nối đuôi): AB⃗ + BC⃗ = AC⃗.\n'
            '• Quy tắc trừ (chung gốc): OB⃗ − OA⃗ = AB⃗ (lấy NGỌN trừ GỐC theo thứ tự ngược lại!).\n'
            '• Quy tắc hình bình hành: ABCD là hình bình hành ⇒ AB⃗ + AD⃗ = AC⃗.\n'
            '• Trung điểm I của AB: IA⃗ + IB⃗ = 0⃗ và MA⃗ + MB⃗ = 2MI⃗ (với mọi M).\n'
            '• Trọng tâm G của ΔABC: GA⃗ + GB⃗ + GC⃗ = 0⃗ và MA⃗ + MB⃗ + MC⃗ = 3MG⃗.',
            'Ví dụ: Cho 4 điểm A, B, C, D bất kỳ. Chứng minh AB⃗ + CD⃗ = AD⃗ + CB⃗.\n'
            'Bước 1: Đi từ A qua D tới B có cùng độ dời với đi thẳng từ A tới B. Vì thế AB⃗ = AD⃗ + DB⃗. Điểm D không cần nằm trên đoạn AB.\n'
            'Bước 2: Đổi chỗ hai vectơ cuối trong tổng để ghép chặng từ C đến D với chặng từ D đến B. Vế trái bằng AD⃗ + DB⃗ + CD⃗ = AD⃗ + (CD⃗ + DB⃗).\n'
            'Bước 3: CD⃗ + DB⃗ = CB⃗. Vậy vế trái bằng AD⃗ + CB⃗, đúng bằng vế phải.',
            'Lỗi hay sai: Nhầm quy tắc trừ OB⃗ − OA⃗ thành BA⃗ (nhớ: chữ cái sau của vectơ bị trừ đứng đầu: OB⃗ − OA⃗ = AB⃗).'
        ),
        (
            'Tọa độ vectơ, tọa độ điểm và điều kiện cùng phương',
            'Trong mặt phẳng Oxy:\n'
            '• Cho A(x_A; y_A), B(x_B; y_B) ⇒ AB⃗ = (x_B − x_A; y_B − y_A) (lấy tọa độ ĐIỂM CUỐI trừ ĐIỂM ĐẦU).\n'
            '• Độ dài: |u⃗| = √(x² + y²); khoảng cách AB = √[(x_B − x_A)² + (y_B − y_A)²].\n'
            '• Trung điểm I của AB: x_I = (x_A + x_B)/2, y_I = (y_A + y_B)/2.\n'
            '• Trọng tâm G của ΔABC: x_G = (x_A + x_B + x_C)/3, y_G = (y_A + y_B + y_C)/3.\n'
            '• Hai vectơ u⃗(x₁; y₁), v⃗(x₂; y₂) cùng phương ⇔ x₁y₂ − x₂y₁ = 0.',
            'Ví dụ: Cho A(1; 2), B(4; 6), C(7; 2). Tìm tọa độ AB⃗, độ dài AB và trung điểm M của BC.\n'
            'Bước 1: AB⃗ = (4 − 1; 6 − 2) = (3; 4).\n'
            'Bước 2: AB = √(3² + 4²) = √25 = 5.\n'
            'Bước 3: M = ((4 + 7)/2; (6 + 2)/2) = (5,5; 4).',
            'Lỗi hay sai: Lấy tọa độ điểm đầu trừ điểm cuối khi tính AB⃗, hoặc quên dấu trừ trong công thức tính hoành độ/tung độ khi tọa độ có số âm.'
        ),
        (
            'Tích vô hướng, góc giữa hai vectơ & Điều kiện vuông góc',
            'Định nghĩa hình học: u⃗·v⃗ = |u⃗|·|v⃗|·cos(u⃗, v⃗) (kết quả là MỘT SỐ THỰC, không phải vectơ!).\n'
            'Biểu thức tọa độ: với u⃗ = (x₁; y₁), v⃗ = (x₂; y₂) thì:\n'
            '• u⃗·v⃗ = x₁x₂ + y₁y₂.\n'
            '• Hai vectơ vuông góc: u⃗ ⊥ v⃗ ⇔ u⃗·v⃗ = 0 ⇔ x₁x₂ + y₁y₂ = 0.\n'
            '• Công thức tính góc: cos(u⃗, v⃗) = (x₁x₂ + y₁y₂) / [√(x₁² + y₁²)·√(x₂² + y₂²)].',
            'Ví dụ: Cho A(1; 1), B(4; 5), C(8; 2). Chứng minh tam giác ABC vuông tại B.\n'
            'Bước 1: Tính hai vectơ xuất phát từ B: BA⃗ = (−3; −4) và BC⃗ = (4; −3).\n'
            'Bước 2: Tính tích vô hướng: BA⃗·BC⃗ = (−3)·4 + (−4)·(−3) = −12 + 12 = 0.\n'
            'Bước 3: Vì BA⃗·BC⃗ = 0 nên BA ⊥ BC ⇒ Tam giác ABC vuông tại B.',
            'Lỗi hay sai: Tính góc B của tam giác ABC bằng góc giữa AB⃗ và BC⃗ thay vì BA⃗ và BC⃗ (hai vectơ phải cùng gốc B, nếu không sẽ ra góc bù 180° − B!).'
        ),
    ],
    'G10T07': [
        (
            'Phương trình tham số & Phương trình tổng quát của đường thẳng',
            'Phân biệt hai loại vectơ đặc trưng của đường thẳng Δ:\n'
            '• Vectơ chỉ phương (VTCP) u⃗ = (u₁; u₂) có giá SONG SONG hoặc TRÙNG với Δ → lập phương trình THAM SỐ qua M₀(x₀; y₀): x = x₀ + u₁t; y = y₀ + u₂t.\n'
            '• Vectơ pháp tuyến (VTPT) n⃗ = (a; b) có giá VUÔNG GÓC với Δ → lập phương trình TỔNG QUÁT qua M₀(x₀; y₀): a(x − x₀) + b(y − y₀) = 0 ⇔ ax + by + c = 0.\n'
            'Chuyển đổi cực nhanh: u⃗ = (u₁; u₂) ⇔ n⃗ = (−u₂; u₁) hoặc n⃗ = (u₂; −u₁) (đổi chỗ rồi đổi dấu 1 thành phần).',
            'Ví dụ: Viết phương trình tham số và tổng quát của đường thẳng Δ qua A(1; 2) có vectơ chỉ phương u⃗ = (3; 4).\n'
            'Bước 1 (Tham số): x = 1 + 3t; y = 2 + 4t (t ∈ R).\n'
            'Bước 2 (Đổi sang VTPT): Từ u⃗ = (3; 4) chọn n⃗ = (4; −3) (kiểm tra: 3·4 + 4·(−3) = 0).\n'
            'Bước 3 (Tổng quát): 4(x − 1) − 3(y − 2) = 0 ⇔ 4x − 3y + 2 = 0.',
            'Lỗi hay sai: Lấy thẳng VTCP u⃗ = (3; 4) lắp vào phương trình tổng quát 3(x − 1) + 4(y − 2) = 0 (sai! Đó lại là đường vuông góc với Δ).'
        ),
        (
            'Vị trí tương đối & Góc giữa hai đường thẳng',
            'Cho Δ₁: a₁x + b₁y + c₁ = 0 (VTPT n₁⃗) và Δ₂: a₂x + b₂y + c₂ = 0 (VTPT n₂⃗):\n'
            '• Cắt nhau: a₁b₂ − a₂b₁ ≠ 0 (giải hệ 2 phương trình tìm giao điểm).\n'
            '• Song song: a₁/a₂ = b₁/b₂ ≠ c₁/c₂;   Trùng nhau: a₁/a₂ = b₁/b₂ = c₁/c₂.\n'
            '• Vuông góc: n₁⃗·n₂⃗ = 0 ⇔ a₁a₂ + b₁b₂ = 0.\n'
            'Góc φ giữa hai đường thẳng luôn nằm trong [0°; 90°]:\n'
            '• cos φ = |n₁⃗·n₂⃗| / (|n₁⃗|·|n₂⃗|) = |a₁a₂ + b₁b₂| / [√(a₁² + b₁²)·√(a₂² + b₂²)].',
            'Ví dụ: Tính góc giữa Δ₁: x + 2y − 3 = 0 và Δ₂: 3x − y + 1 = 0.\n'
            'Bước 1: Đọc vectơ pháp tuyến n₁⃗ = (1; 2) và n₂⃗ = (3; −1).\n'
            'Bước 2: Tính cos φ = |1·3 + 2·(−1)| / [√(1² + 2²)·√(3² + (−1)²)] = |1| / (√5·√10) = 1 / (5√2) = √2 / 10.\n'
            'Bước 3: Bấm arccos(√2 / 10) ≈ 81,87°.',
            'Lỗi hay sai: Quên dấu giá trị tuyệt đối ở tử số khi tính cos φ nên ra góc tù (góc giữa hai đường thẳng không bao giờ vượt quá 90°).'
        ),
        (
            'Khoảng cách từ một điểm đến đường thẳng',
            'Công thức khoảng cách từ điểm M(x₀; y₀) đến đường thẳng Δ: ax + by + c = 0:\n'
            '• d(M, Δ) = |ax₀ + by₀ + c| / √(a² + b²).\n'
            'Ứng dụng thường gặp:\n'
            '• Tính chiều cao h_A = d(A, BC) và diện tích tam giác S = (1/2)·BC·d(A, BC).\n'
            '• Khoảng cách giữa hai đường thẳng song song Δ₁, Δ₂: lấy 1 điểm bất kỳ M ∈ Δ₁ rồi tính d(M, Δ₂).',
            'Ví dụ: Tính khoảng cách từ gốc tọa độ O(0; 0) đến đường thẳng Δ: 4x − 3y + 10 = 0.\n'
            'Bước 1: Thay x₀ = 0, y₀ = 0 vào vế trái: |4(0) − 3(0) + 10| = 10.\n'
            'Bước 2: Hai hệ số của x và y là 4 và −3. Vectơ pháp tuyến (4; −3) có độ dài √(4² + (−3)²) = 5. Đây là mẫu số.\n'
            'Bước 3: d(O, Δ) = 10 / 5 = 2.',
            'Lỗi hay sai: Quên dấu trị tuyệt đối nên ra khoảng cách âm, hoặc quên chia cho √(a² + b²), hoặc chưa đưa phương trình đường thẳng về vế phải bằng 0.'
        ),
    ],
    'G10T08': [
        (
            'Hai dạng phương trình đường tròn & Điều kiện tồn tại',
            'Dạng 1 (Chính tắc): (x − a)² + (y − b)² = R² có tâm I(a; b) và bán kính R > 0.\n'
            'Dạng 2 (Khai triển): x² + y² − 2ax − 2by + c = 0.\n'
            '• Cách đọc nhanh từ Dạng 2: chia hệ số của x và y cho (−2) để được tâm I(a; b).\n'
            '• Điều kiện để Dạng 2 là đường tròn: a² + b² − c > 0; khi đó bán kính R = √(a² + b² − c).',
            'Ví dụ: Tìm tâm và bán kính của đường tròn (C): x² + y² − 6x + 4y − 3 = 0.\n'
            'Bước 1: Chia hệ số x và y cho (−2): a = (−6)/(−2) = 3; b = 4/(−2) = −2 ⇒ Tâm I(3; −2).\n'
            'Bước 2: Xác định c = −3. Kiểm tra a² + b² − c = 3² + (−2)² − (−3) = 9 + 4 + 3 = 16 > 0.\n'
            'Bước 3: Bán kính R = √16 = 4.',
            'Lỗi hay sai: Nhìn (x − 2)² + (y + 3)² = 25 rồi đọc nhầm tâm là (−2; 3) hoặc bán kính R = 25 (đúng phải là tâm (2; −3) và R = √25 = 5!).'
        ),
        (
            'Lập phương trình đường tròn (qua 3 điểm, đường kính, tiếp xúc)',
            'Các mẫu lập phương trình đường tròn chuẩn:\n'
            '• Nhận AB làm đường kính: tâm I là trung điểm AB, bán kính R = AB / 2.\n'
            '• Có tâm I và tiếp xúc đường thẳng Δ: bán kính R = d(I, Δ).\n'
            '• Đi qua 3 điểm không thẳng hàng A, B, C: gọi dạng khai triển x² + y² − 2ax − 2by + c = 0 rồi thay tọa độ 3 điểm lập hệ 3 phương trình tìm a, b, c.',
            'Ví dụ: Lập phương trình đường tròn tâm I(1; −2) và tiếp xúc đường thẳng Δ: 3x − 4y + 4 = 0.\n'
            'Bước 1: Vì đường tròn tiếp xúc Δ nên R = d(I, Δ).\n'
            'Bước 2: R = |3(1) − 4(−2) + 4| / √(3² + (−4)²) = |3 + 8 + 4| / 5 = 15 / 5 = 3.\n'
            'Bước 3: Phương trình đường tròn: (x − 1)² + (y + 2)² = 9.',
            'Lỗi hay sai: Quên bình phương bán kính R ở vế phải (viết = 3 thay vì = 9).'
        ),
        (
            'Phương trình tiếp tuyến của đường tròn',
            '• Tiếp tuyến tại điểm M₀(x₀; y₀) NẰM TRÊN đường tròn (C) tâm I(a; b):\n'
            '  Tiếp tuyến đi qua M₀ và nhận IM₀⃗ = (x₀ − a; y₀ − b) làm VTPT:\n'
            '  (x₀ − a)(x − x₀) + (y₀ − b)(y − y₀) = 0.\n'
            '• Tiếp tuyến song song/vuông góc đường thẳng cho trước hoặc qua điểm ngoài đường tròn: dùng điều kiện tiếp xúc d(I, d) = R để tìm tham số.',
            'Ví dụ: Viết phương trình tiếp tuyến của (C): (x − 1)² + (y + 2)² = 25 tại điểm M(4; 2).\n'
            'Bước 1: Kiểm tra M ∈ (C): (4 − 1)² + (2 + 2)² = 9 + 16 = 25 (đúng).\n'
            'Bước 2: Tâm I(1; −2) ⇒ VTPT của tiếp tuyến là IM⃗ = (4 − 1; 2 − (−2)) = (3; 4).\n'
            'Bước 3: Phương trình tiếp tuyến qua M(4; 2): 3(x − 4) + 4(y − 2) = 0 ⇔ 3x + 4y − 20 = 0.',
            'Lỗi hay sai: Áp dụng công thức tiếp tuyến tại điểm cho một điểm nằm NGOÀI đường tròn (luôn kiểm tra M có thuộc (C) hay không trước!).'
        ),
    ],
    'G10T09': [
        (
            'Elip (E): Phương trình chính tắc, tiêu điểm & độ dài trục',
            'Phương trình chính tắc của Elip: x²/a² + y²/b² = 1 (với a > b > 0).\n'
            'Các thông số cốt lõi cần nhớ:\n'
            '• Liên hệ tiêu cự: c² = a² − b² (a luôn LỚN NHẤT trong Elip!).\n'
            '• Hai tiêu điểm: F₁(−c; 0), F₂(c; 0); tiêu cự F₁F₂ = 2c.\n'
            '• Độ dài trục lớn = 2a; độ dài trục nhỏ = 2b.\n'
            '• Tính chất định nghĩa: M ∈ (E) ⇔ MF₁ + MF₂ = 2a.',
            'Ví dụ: Xác định trục lớn, trục nhỏ và hai tiêu điểm của Elip x²/25 + y²/9 = 1.\n'
            'Bước 1: Đọc a² = 25 ⇒ a = 5; b² = 9 ⇒ b = 3.\n'
            'Bước 2: Tính c² = a² − b² = 25 − 9 = 16 ⇒ c = 4.\n'
            'Bước 3: Trục lớn = 2a = 10; trục nhỏ = 2b = 6; hai tiêu điểm F₁(−4; 0) và F₂(4; 0).',
            'Lỗi hay sai: Dùng nhầm c² = a² + b² cho Elip, hoặc đọc a = 25 thay vì a = √25 = 5.'
        ),
        (
            'Hypebol (H): Phương trình chính tắc & Hai tiêu điểm',
            'Phương trình chính tắc của Hypebol: x²/a² − y²/b² = 1 (với a > 0, b > 0).\n'
            'Các thông số cốt lõi:\n'
            '• Liên hệ tiêu cự: c² = a² + b² (c luôn LỚN NHẤT trong Hypebol!).\n'
            '• Hai tiêu điểm: F₁(−c; 0), F₂(c; 0); tiêu cự F₁F₂ = 2c.\n'
            '• Trục thực = 2a; trục ảo = 2b.\n'
            '• Tính chất định nghĩa: M ∈ (H) ⇔ |MF₁ − MF₂| = 2a.',
            'Ví dụ: Tìm tọa độ hai tiêu điểm và tiêu cự của Hypebol x²/16 − y²/9 = 1.\n'
            'Bước 1: Đọc a² = 16 ⇒ a = 4; b² = 9 ⇒ b = 3.\n'
            'Bước 2: Tính c² = a² + b² = 16 + 9 = 25 ⇒ c = 5.\n'
            'Bước 3: Hai tiêu điểm F₁(−5; 0), F₂(5; 0) và tiêu cự F₁F₂ = 2c = 10.',
            'Lỗi hay sai: Nhầm dấu giữa Elip (c² = a² − b²) và Hypebol (c² = a² + b²), hoặc nghĩ a phải lớn hơn b trong Hypebol (trong Hypebol a có thể nhỏ hơn b).'
        ),
        (
            'Phân biệt nhanh 3 đường Conic & Ứng dụng thực tế',
            'Bảng nhận diện phương trình chính tắc của 3 đường Conic:\n'
            '• Elip: x²/a² + y²/b² = 1 (dấu CỘNG, hai biến cùng bậc 2, c² = a² − b²).\n'
            '• Hypebol: x²/a² − y²/b² = 1 (dấu TRỪ, hai biến cùng bậc 2, c² = a² + b²).\n'
            '• Parabol: y² = 2px (p > 0; một biến bậc 2, một biến bậc 1), tiêu điểm F(p/2; 0), đường chuẩn Δ: x = −p/2.\n'
            'Ứng dụng thực tế: Quỹ đạo hành tinh (Elip), gương chảo vệ tinh/đèn pha (Parabol), định vị vô tuyến LORAN/tháp làm mát (Hypebol).',
            'Ví dụ: Nhận dạng và tìm tiêu điểm của các đường conic: (1) 4x² + 9y² = 36; (2) y² = 8x.\n'
            'Bước 1: Chia hai vế (1) cho 36 được x²/9 + y²/4 = 1 ⇒ Elip với c = √(9 − 4) = √5, tiêu điểm (±√5; 0).\n'
            'Bước 2: Đường (2) có dạng y² = 2px với 2p = 8 ⇒ p = 4 ⇒ Parabol có tiêu điểm F(p/2; 0) = (2; 0) và đường chuẩn x = −2.',
            'Lỗi hay sai: Nhìn 4x² + 9y² = 36 liền đọc a² = 4, b² = 9 mà quên chia hai vế cho 36 để đưa vế phải về 1!'
        ),
    ],
    'G10T10': [
        (
            'Quy tắc cộng & Quy tắc nhân trong bài toán đếm',
            'Hai quy tắc nền tảng của Tổ hợp:\n'
            '• Quy tắc CỘNG: Dùng khi chia công việc thành các PHƯƠNG ÁN (trường hợp) ĐỘC LẬP, RỜI NHAU — hoàn thành bất kỳ 1 phương án nào là xong việc ⇒ cộng số cách.\n'
            '• Quy tắc NHÂN: Dùng khi công việc gồm nhiều CÔNG ĐOẠN (bước) LIÊN TIẾP — phải làm đủ tất cả các bước mới xong việc ⇒ nhân số cách.\n'
            'Mẹo lập số tự nhiên: Luôn chọn chữ số đứng ĐẦU (khác 0) hoặc chữ số tận cùng (nếu có điều kiện chẵn/lẻ/chia hết cho 5) TRƯỚC TIÊN.',
            'Ví dụ: Từ các chữ số {0; 1; 2; 3; 4}, lập được bao nhiêu số tự nhiên có 3 chữ số ĐÔI MỘT KHÁC NHAU?\n'
            'Bước 1: Gọi số có dạng abc (a ≠ 0). Chọn chữ số a ∈ {1; 2; 3; 4} có 4 cách.\n'
            'Bước 2: Chọn chữ số b (khác a, được lấy 0): còn 4 cách.\n'
            'Bước 3: Chọn chữ số c (khác a và b): còn 3 cách.\n'
            'Bước 4: Theo quy tắc nhân: 4 × 4 × 3 = 48 số.',
            'Lỗi hay sai: Chọn chữ số đầu a được phép bằng 0, hoặc cộng 4 + 4 + 3 = 11 thay vì nhân khi chọn liên tiếp các chữ số.'
        ),
        (
            'Hoán vị (Pₙ), Chỉnh hợp (Aₙᵏ) và Tổ hợp (Cₙᵏ)',
            'Ba công thức đếm cốt lõi khi chọn từ n phần tử khác nhau (không lặp):\n'
            '• Hoán vị (xếp TẤT CẢ n phần tử theo thứ tự): Pₙ = n! = 1·2·...·n.\n'
            '• Chỉnh hợp (chọn k phần tử và CÓ XẾP THỨ TỰ / phân vai): Aₙᵏ = n! / (n − k)!.\n'
            '• Tổ hợp (chọn k phần tử KHÔNG PHÂN BIỆT thứ tự): Cₙᵏ = n! / [k!(n − k)!].\n'
            'Câu hỏi kiểm tra nhanh: "Nếu đổi chỗ 2 phần tử vừa chọn thì có tạo ra kết quả MỚI không?" → CÓ thì dùng Aₙᵏ; KHÔNG thì dùng Cₙᵏ.',
            'Ví dụ: Một tổ có 10 học sinh. Tính số cách: (a) Chọn 1 tổ trưởng và 1 tổ phó; (b) Chọn 2 bạn đi trực nhật.\n'
            'Bước 1 (Câu a): Đổi vai tổ trưởng và tổ phó tạo ra cách chọn MỚI ⇒ có thứ tự ⇒ A₁₀² = 10 × 9 = 90 cách.\n'
            'Bước 2 (Câu b): Hai bạn cùng đi trực nhật không phân vai ⇒ không thứ tự ⇒ C₁₀² = (10 × 9)/2 = 45 cách.',
            'Lỗi hay sai: Dùng nhầm C₁₀² cho bài chọn trưởng/phó hoặc dùng A₁₀² cho bài chọn ban đại diện cùng chức vụ.'
        ),
        (
            'Bài toán đếm phối hợp & Kỹ thuật đếm phần bù',
            'Khi đề yêu cầu "CÓ ÍT NHẤT MỘT..." (ví dụ: ít nhất 1 nữ, ít nhất 1 bi đỏ), việc chia nhiều trường hợp rất dễ sót. Hãy dùng KỸ THUẬT PHẦN BÙ:\n'
            '• Số cách thỏa mãn = (Tổng số cách chọn tự do) − (Số cách KHÔNG có phần tử nào loại đó).\n'
            'Khi chia trường hợp, phải đảm bảo các trường hợp đôi một rời nhau (không đếm trùng).',
            'Ví dụ: Có 6 nam và 4 nữ. Chọn 3 học sinh sao cho có ÍT NHẤT 1 nữ.\n'
            'Bước 1: Tổng số cách chọn 3 bạn bất kỳ từ 10 bạn: C₁₀³ = 120 cách.\n'
            'Bước 2: Số cách chọn KHÔNG có nữ nào (tức chọn cả 3 nam): C₆³ = 20 cách.\n'
            'Bước 3: Số cách có ít nhất 1 nữ: 120 − 20 = 100 cách.',
            'Lỗi hay sai: Giải kiểu "chọn 1 nữ (4 cách), rồi chọn 2 người bất kỳ trong 9 người còn lại (C₉² = 36) ⇒ 4 × 36 = 144 cách" — cách này ĐẾM TRÙNG các nhóm có 2 hoặc 3 nữ!'
        ),
    ],
    'G10T11': [
        (
            'Công thức Nhị thức Newton & Tam giác Pascal',
            'Khai triển Nhị thức Newton cho bậc n (n ∈ N*, chương trình lớp 10 tập trung n = 4, 5 và dạng tổng quát):\n'
            '• (a + b)ⁿ = Cₙ⁰aⁿ + Cₙ¹aⁿ⁻¹b + Cₙ²aⁿ⁻²b² + ... + Cₙⁿbⁿ.\n'
            'Nhận xét dễ nhớ:\n'
            '• Khai triển có đúng (n + 1) số hạng.\n'
            '• Trong mỗi số hạng, số mũ của a giảm dần từ n về 0, số mũ của b tăng dần từ 0 lên n; tổng hai số mũ luôn bằng n.\n'
            '• Các hệ số Cₙᵏ đối xứng nhau (Cₙᵏ = Cₙⁿ⁻ᵏ) và đọc trực tiếp từ hàng n của Tam giác Pascal (hàng 4: 1, 4, 6, 4, 1; hàng 5: 1, 5, 10, 10, 5, 1).',
            'Ví dụ: Khai triển (x − 2)⁴.\n'
            'Bước 1: Xem a = x, b = −2 và dùng hàng 4 Tam giác Pascal (1, 4, 6, 4, 1).\n'
            'Bước 2: Viết từng số hạng: 1·x⁴ + 4·x³(−2) + 6·x²(−2)² + 4·x(−2)³ + 1·(−2)⁴.\n'
            'Bước 3: Thu gọn dấu và hệ số: x⁴ − 8x³ + 24x² − 32x + 16.',
            'Lỗi hay sai: Quên lũy thừa dấu âm của b = −2 nên sai dấu đan xen, hoặc quên nâng số 2 lên lũy thừa k.'
        ),
        (
            'Tìm hệ số và số hạng chứa xᵐ trong khai triển',
            'Số hạng tổng quát (số hạng thứ k + 1) trong khai triển (a + b)ⁿ là:\n'
            '• T_(k+1) = Cₙᵏ · aⁿ⁻ᵏ · bᵏ (với 0 ≤ k ≤ n).\n'
            'Quy trình 3 bước tìm hệ số của xᵐ:\n'
            '• Bước 1: Viết T_(k+1), tách riêng phần HỆ SỐ và phần LŨY THỪA CỦA x.\n'
            '• Bước 2: Cho số mũ của x bằng m để giải tìm k (kiểm tra k ∈ N và 0 ≤ k ≤ n).\n'
            '• Bước 3: Thay k vào phần hệ số (CHỈ lấy con số, KHÔNG viết kèm xᵐ!).',
            'Ví dụ: Tìm hệ số của x³ trong khai triển (2x − 1)⁵.\n'
            'Bước 1: Số hạng tổng quát: T_(k+1) = C₅ᵏ · (2x)⁵⁻ᵏ · (−1)ᵏ = C₅ᵏ · 2⁵⁻ᵏ · (−1)ᵏ · x⁵⁻ᵏ.\n'
            'Bước 2: Để chứa x³ thì 5 − k = 3 ⇔ k = 2.\n'
            'Bước 3: Hệ số cần tìm là C₅² · 2³ · (−1)² = 10 × 8 × 1 = 80.',
            'Lỗi hay sai: Đề hỏi "hệ số của x³" nhưng lại trả lời "80x³", hoặc quên nhân thêm 2⁵⁻ᵏ.'
        ),
        (
            'Tính tổng các hệ số tổ hợp bằng cách chọn giá trị x',
            'Mẹo thay giá trị đặc biệt vào khai triển (1 + x)ⁿ = Cₙ⁰ + Cₙ¹x + Cₙ²x² + ... + Cₙⁿxⁿ:\n'
            '• Chọn x = 1: Cₙ⁰ + Cₙ¹ + Cₙ² + ... + Cₙⁿ = 2ⁿ (tổng tất cả tập con của tập n phần tử).\n'
            '• Chọn x = −1: Cₙ⁰ − Cₙ¹ + Cₙ² − ... + (−1)ⁿCₙⁿ = 0 (tổng các hệ số chẵn bằng tổng các hệ số lẻ, đều bằng 2ⁿ⁻¹).\n'
            '• Chọn x = 2: Cₙ⁰ + 2Cₙ¹ + 2²Cₙ² + ... + 2ⁿCₙⁿ = 3ⁿ.',
            'Ví dụ: Tính nhanh tổng S = C₅⁰ + 2C₅¹ + 4C₅² + 8C₅³ + 16C₅⁴ + 32C₅⁵.\n'
            'Bước 1: Nhận thấy 2 = 2¹, 4 = 2², ..., 32 = 2⁵.\n'
            'Bước 2: So sánh với khai triển (1 + x)⁵ tại x = 2.\n'
            'Bước 3: S = (1 + 2)⁵ = 3⁵ = 243.',
            'Lỗi hay sai: Quên số hạng đầu Cₙ⁰ = 1 khi tổng đề bài bắt đầu từ Cₙ¹ (khi đó phải lấy 2ⁿ − 1).'
        ),
    ],
    'G10T12': [
        (
            'Số gần đúng, sai số tuyệt đối, sai số tương đối & Quy tròn',
            'Nếu a là số gần đúng của số đúng ā:\n'
            '• Sai số tuyệt đối: Δ_a = |ā − a| ≤ d (d gọi là độ chính xác, viết ā = a ± d).\n'
            '• Sai số tương đối: δ_a = Δ_a / |a| ≤ d / |a| (dùng để so sánh chất lượng hai phép đo có độ lớn khác nhau; δ_a càng nhỏ phép đo càng chính xác).\n'
            'Quy tắc làm tròn theo độ chính xác d: Nếu d ở hàng nào (ví dụ d = 0,02 ở hàng phần trăm) thì quy tròn số a đến HÀNG CAO HƠN LIỀN KỀ (hàng phần mười).',
            'Ví dụ: Cho ā = 12,348 ± 0,03. Hãy viết số quy tròn của a = 12,348.\n'
            'Bước 1: Độ chính xác d = 0,03 nằm ở hàng phần trăm.\n'
            'Bước 2: Quy tròn a đến hàng cao hơn liền kề là hàng phần mười.\n'
            'Bước 3: Chữ số sau hàng phần mười là 4 < 5 nên giữ nguyên ⇒ Số quy tròn là 12,3.',
            'Lỗi hay sai: Quy tròn đến đúng hàng của độ chính xác d (ra 12,35 thay vì 12,3), hoặc so sánh độ chính xác hai phép đo chỉ dựa vào d mà quên chia cho |a|.'
        ),
        (
            'Các số đặc trưng đo xu thế trung tâm (Trung bình, Trung vị, Tứ phân vị, Mốt)',
            'Cho mẫu số liệu x₁, x₂, ..., xₙ (phải SẮP XẾP KHÔNG GIẢM trước khi tìm trung vị và tứ phân vị!):\n'
            '• Số trung bình x̄ = (x₁ + ... + xₙ) / n (nhạy cảm với giá trị bất thường/ngoại lệ).\n'
            '• Trung vị M_e (hay Q₂): giá trị đứng chính giữa (nếu n lẻ là số thứ (n+1)/2; nếu n chẵn là trung bình cộng 2 số ở giữa).\n'
            '• Tứ phân vị Q₁, Q₂, Q₃ chia dãy thành 4 phần bằng nhau: Q₁ là trung vị nửa trái, Q₃ là trung vị nửa phải.\n'
            '• Mốt M₀: giá trị xuất hiện với tần số LỚN NHẤT.',
            'Ví dụ: Tìm trung bình, trung vị và tứ phân vị của mẫu: 2; 4; 5; 7; 8; 10; 20.\n'
            'Bước 1: Mẫu đã sắp tăng dần gồm n = 7 số. Trung bình x̄ = (2+4+5+7+8+10+20)/7 = 56/7 = 8.\n'
            'Bước 2: Trung vị Q₂ là số thứ 4: Q₂ = 7.\n'
            'Bước 3: Nửa trái là {2; 4; 5} ⇒ Q₁ = 4; nửa phải là {8; 10; 20} ⇒ Q₃ = 10.',
            'Lỗi hay sai: Quên sắp xếp dãy số theo thứ tự tăng dần trước khi lấy số ở giữa làm trung vị và tứ phân vị!'
        ),
        (
            'Đo độ phân tán: Khoảng biến thiên, IQR, Phương sai & Độ lệch chuẩn',
            'Hai mẫu có cùng số trung bình nhưng mức độ ổn định có thể rất khác nhau — cần đo ĐỘ PHÂN TÁN:\n'
            '• Khoảng biến thiên: R = x_max − x_min.\n'
            '• Khoảng tứ phân vị: Δ_Q = Q₃ − Q₁ (dùng phát hiện giá trị bất thường: x < Q₁ − 1,5Δ_Q hoặc x > Q₃ + 1,5Δ_Q).\n'
            '• Phương sai: s² = [ (x₁ − x̄)² + ... + (xₙ − x̄)² ] / n.\n'
            '• Độ lệch chuẩn: s = √(s²) (cùng đơn vị với dữ liệu gốc; s càng nhỏ dữ liệu càng đồng đều/ổn định).',
            'Ví dụ: Tính phương sai và độ lệch chuẩn của mẫu {2; 4; 6}.\n'
            'Bước 1: Trung bình x̄ = (2 + 4 + 6)/3 = 4.\n'
            'Bước 2: Phương sai s² = [(2 − 4)² + (4 − 4)² + (6 − 4)²] / 3 = (4 + 0 + 4) / 3 = 8/3 ≈ 2,67.\n'
            'Bước 3: Độ lệch chuẩn s = √(8/3) ≈ 1,63.',
            'Lỗi hay sai: Quên lấy căn bậc hai khi đề hỏi độ lệch chuẩn, hoặc quên bình phương độ lệch (x_i − x̄) làm tổng độ lệch luôn bằng 0.'
        ),
    ],
    'G10T13': [
        (
            'Không gian mẫu, Biến cố & Công thức xác suất cổ điển',
            'Khi phép thử có hữu hạn kết quả ĐỒNG KHẢ NĂNG:\n'
            '• Không gian mẫu Ω là tập hợp TẤT CẢ các kết quả có thể xảy ra; số phần tử là n(Ω).\n'
            '• Biến cố A là một tập con của Ω; số kết quả thuận lợi cho A là n(A).\n'
            '• Công thức xác suất cổ điển: P(A) = n(A) / n(Ω).\n'
            'Tính chất cơ bản: 0 ≤ P(A) ≤ 1; P(∅) = 0 (biến cố không thể); P(Ω) = 1 (biến cố chắc chắn).',
            'Ví dụ: Em gieo một xúc xắc đỏ và một xúc xắc xanh. Cả hai đều cân đối và kết quả độc lập với nhau. Xác suất để tổng số chấm bằng 7 là bao nhiêu?\n'
            'Bước 1: Ghi số chấm của viên đỏ trước, viên xanh sau. Mỗi kết quả của viên đỏ đi với 6 kết quả của viên xanh. Có 6 × 6 = 36 cặp đồng khả năng.\n'
            'Bước 2: Liệt kê các cặp có tổng 7: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1) ⇒ n(A) = 6.\n'
            'Bước 3: P(A) = 6 / 36 = 1/6.',
            'Lỗi hay sai: Coi cặp (2; 5) và (5; 2) là một kết quả duy nhất (làm mất tính đồng khả năng khi n(Ω) = 36)!'
        ),
        (
            'Biến cố đối & Quy tắc tính nhanh xác suất "có ít nhất một"',
            'Biến cố đối của A (ký hiệu Ā) là biến cố "A KHÔNG xảy ra".\n'
            '• Công thức: P(A) + P(Ā) = 1 ⇒ P(A) = 1 − P(Ā).\n'
            'Khi đề bài hỏi xác suất "có ít nhất 1 sản phẩm lỗi", "có ít nhất 1 bi xanh", "có ít nhất 1 mặt ngửa", hãy lập ngay biến cố đối Ā ("KHÔNG có cái nào") để tính chỉ trong 1 bước.',
            'Ví dụ: Hộp có 5 bi đỏ và 4 bi xanh. Rút ngẫu nhiên 3 bi. Tính xác suất rút được ÍT NHẤT 1 bi xanh.\n'
            'Bước 1: Không gian mẫu: n(Ω) = C₉³ = 84.\n'
            'Bước 2: Biến cố đối Ā: "không có bi xanh nào" (cả 3 bi đều đỏ) ⇒ n(Ā) = C₅³ = 10 ⇒ P(Ā) = 10/84 = 5/42.\n'
            'Bước 3: P(A) = 1 − P(Ā) = 1 − 5/42 = 37/42.',
            'Lỗi hay sai: Quên lấy 1 trừ đi P(Ā) ở bước cuối, nộp luôn đáp số của biến cố đối.'
        ),
        (
            'Phối hợp Tổ hợp – Chỉnh hợp trong bài toán xác suất',
            'Nguyên tắc đồng nhất khi đếm n(Ω) và n(A):\n'
            '• Nếu mẫu số n(Ω) đếm KHÔNG thứ tự (dùng Cₙᵏ) thì tử số n(A) cũng phải đếm KHÔNG thứ tự.\n'
            '• Nếu n(Ω) đếm CÓ thứ tự (dùng Aₙᵏ hoặc quy tắc nhân xếp hàng) thì n(A) cũng phải đếm CÓ thứ tự.\n'
            'Luôn kiểm tra: 0 ≤ n(A) ≤ n(Ω) và kết quả phân số tối giản.',
            'Ví dụ: Xếp ngẫu nhiên 5 bạn (gồm An, Bình và 3 bạn khác) thành một hàng ngang. Tính xác suất để An và Bình đứng CẠNH NHAU.\n'
            'Bước 1: Tổng số cách xếp hàng: n(Ω) = 5! = 120.\n'
            'Bước 2: Buộc An và Bình thành 1 "khối" (có 2! cách đổi chỗ trong khối), rồi xếp khối này cùng 3 bạn còn lại (4 phần tử) ⇒ n(A) = 2! × 4! = 2 × 24 = 48.\n'
            'Bước 3: P(A) = 48 / 120 = 2/5.',
            'Lỗi hay sai: Buộc An và Bình thành 1 khối nhưng quên nhân 2! cho hai cách đổi chỗ giữa An và Bình.'
        ),
    ],
    'G10T14': [
        (
            'Tìm miền xác định của hàm chứa căn, mẫu và hàm cho bởi nhiều công thức',
            'Nguyên tắc tìm tập xác định D:\n'
            '• Giao TẤT CẢ các điều kiện tồn tại (mẫu ≠ 0; trong căn bậc chẵn ≥ 0; trong căn bậc chẵn ở mẫu > 0).\n'
            '• Với hàm cho bởi nhiều công thức trên các miền khác nhau (hàm từng khúc): Tập xác định là HỢP của các miền xác định từng nhánh.\n'
            '• Không rút gọn nhân tử chung ở tử và mẫu TRƯỚC khi đặt điều kiện xác định!',
            'Ví dụ: Tìm tập xác định của y = √(4 − x) + 1 / √(x + 1).\n'
            'Bước 1: Điều kiện căn trên tử: 4 − x ≥ 0 ⇔ x ≤ 4.\n'
            'Bước 2: Điều kiện căn ở mẫu (nghiêm ngặt dương): x + 1 > 0 ⇔ x > −1.\n'
            'Bước 3: Giao hai điều kiện: D = (−1; 4].',
            'Lỗi hay sai: Viết x + 1 ≥ 0 cho căn ở mẫu (bị chia cho 0 tại x = −1), hoặc rút gọn (x² − 1)/(x − 1) thành x + 1 rồi quên điều kiện x ≠ 1.'
        ),
        (
            'Đọc đồ thị hàm số: Tập xác định, Tập giá trị & Khoảng biến thiên',
            'Cách đọc thông tin trực tiếp từ hình vẽ đồ thị y = f(x):\n'
            '• Tập xác định D: chiếu toàn bộ đồ thị xuống trục hoành Ox.\n'
            '• Tập giá trị T: chiếu toàn bộ đồ thị sang trục tung Oy (từ điểm thấp nhất đến điểm cao nhất).\n'
            '• Khoảng đồng biến / nghịch biến: LUÔN đọc theo giá trị trên trục hoành Ox (đi từ trái sang phải, thấy nét vẽ đi lên là đồng biến, đi xuống là nghịch biến).',
            'Ví dụ: Đồ thị hàm y = f(x) vẽ trên đoạn [−2; 4] đi lên từ (−2; −1) đến (1; 5) rồi đi xuống đến (4; 0). Tìm tập xác định, tập giá trị và các khoảng đồng biến, nghịch biến.\n'
            'Bước 1: Tập xác định D = [−2; 4].\n'
            'Bước 2: Tập giá trị T = [−1; 5] (tung độ thấp nhất −1, cao nhất 5).\n'
            'Bước 3: Hàm đồng biến trên (−2; 1) và nghịch biến trên (1; 4).',
            'Lỗi hay sai: Đọc khoảng đồng biến theo trục Oy (viết đồng biến trên (−1; 5) thay vì (−2; 1))!'
        ),
        (
            'Tương giao đồ thị & Giải phương trình, bất phương trình bằng đồ thị',
            'Số nghiệm của phương trình f(x) = m chính là SỐ GIAO ĐIỂM của đồ thị (C): y = f(x) và đường thẳng nằm ngang y = m.\n'
            'Giải bất phương trình f(x) > g(x) bằng đồ thị: tìm các khoảng hoành độ x mà phần đồ thị y = f(x) nằm PHÍA TRÊN đồ thị y = g(x).\n'
            'Mẹo biến đổi: Trước khi dùng đồ thị của f(x), hãy cô lập m về một vế.',
            'Ví dụ: Cho parabol y = x² − 2x có đỉnh I(1; −1). Tìm m để phương trình x² − 2x − m = 0 có 2 nghiệm phân biệt.\n'
            'Bước 1: Cô lập m: x² − 2x = m (giao của parabol y = x² − 2x và đường ngang y = m).\n'
            'Bước 2: Parabol có a = 1 > 0, điểm thấp nhất tại đỉnh có tung độ y_I = −1.\n'
            'Bước 3: Để đường ngang y = m cắt parabol tại 2 điểm phân biệt thì m > −1.',
            'Lỗi hay sai: Quên cô lập m đúng dấu (nhầm x² − 2x − m = 0 thành x² − 2x = −m) hoặc lấy luôn m ≥ −1 khi đề yêu cầu 2 nghiệm PHÂN BIỆT.'
        ),
    ],
    'G10T15': [
        (
            'Định nghĩa Parabol theo tiêu điểm và đường chuẩn',
            'Cho điểm cố định F (tiêu điểm) và đường thẳng Δ không đi qua F (đường chuẩn), khoảng cách d(F, Δ) = p > 0 (tham số tiêu).\n'
            '• Parabol (P) là tập hợp tất cả các điểm M trong mặt phẳng cách đều F và Δ: MF = d(M, Δ).\n'
            '• Chọn trục Ox đi qua F và vuông góc Δ, gốc O là trung điểm đoạn vuông góc từ F đến Δ:\n'
            '  Phương trình chính tắc của Parabol: y² = 2px (p > 0).',
            'Ví dụ: Lập phương trình chính tắc của Parabol (P) đi qua điểm A(2; 4).\n'
            'Bước 1: Gọi phương trình chính tắc (P): y² = 2px (p > 0).\n'
            'Bước 2: Vì A(2; 4) ∈ (P) nên 4² = 2p·2 ⇔ 16 = 4p ⇔ p = 4.\n'
            'Bước 3: Phương trình chính tắc là y² = 8x.',
            'Lỗi hay sai: Nhầm phương trình chính tắc y² = 2px với hàm số bậc hai y = ax² (trục đối xứng của y² = 2px là trục Ox, không phải Oy!).'
        ),
        (
            'Xác định tiêu điểm, đường chuẩn & Bán kính qua tiêu của Parabol',
            'Từ phương trình chính tắc y² = 2px (p > 0):\n'
            '• Tham số tiêu: p = (hệ số của x) / 2.\n'
            '• Tiêu điểm: F(p/2; 0).\n'
            '• Đường chuẩn: Δ: x + p/2 = 0 (tức x = −p/2).\n'
            '• Bán kính qua tiêu của điểm M(x₀; y₀) ∈ (P): MF = d(M, Δ) = x₀ + p/2.',
            'Ví dụ: Cho Parabol (P): y² = 12x. Tìm tiêu điểm F, đường chuẩn Δ và khoảng cách MF biết M ∈ (P) có hoành độ x_M = 5.\n'
            'Bước 1: 2p = 12 ⇒ p = 6 ⇒ p/2 = 3.\n'
            'Bước 2: Tiêu điểm F(3; 0); đường chuẩn Δ: x = −3.\n'
            'Bước 3: Bán kính qua tiêu MF = x_M + p/2 = 5 + 3 = 8.',
            'Lỗi hay sai: Lấy thẳng p = 12 thay vì 2p = 12 ⇒ p = 6, dẫn đến sai cả tiêu điểm lẫn đường chuẩn gấp đôi!'
        ),
        (
            'Ứng dụng quang học của Parabol (gương cầu lõm, ăng-ten, đèn pha)',
            'Tính chất phản xạ kỳ diệu của Parabol:\n'
            '• Mọi tia sáng (hoặc sóng vô tuyến) chiếu SONG SONG với trục đối xứng Ox đập vào mặt gương parabol đều phản xạ hội tụ đúng tại TIÊU ĐIỂM F.\n'
            '• Ngược lại, đặt bóng đèn tại tiêu điểm F thì chùm tia phản xạ chiếu ra song song thành luồng sáng xa (đèn pha ô tô, đèn pin).\n'
            'Cách giải bài toán chảo vệ tinh/đèn pha: Chọn hệ trục Oxy sao cho đỉnh ở O(0; 0), trục đối xứng là Ox (dạng y² = 2px) rồi thay tọa độ vành chảo (độ sâu; bán kính miệng) để tìm p và tiêu điểm F(p/2; 0).',
            'Ví dụ: Một chảo ăng-ten parabol có đường kính miệng 4 m và sâu 0,5 m. Cần đặt đầu thu tín hiệu cách đỉnh chảo bao xa?\n'
            'Bước 1: Chọn trục Ox là trục đối xứng, gốc O ở đỉnh chảo ⇒ mép vành chảo có tọa độ M(0,5; 2) (bán kính miệng = 4/2 = 2 m).\n'
            'Bước 2: Thay M(0,5; 2) vào y² = 2px: 2² = 2p·(0,5) ⇔ 4 = p.\n'
            'Bước 3: Đầu thu đặt tại tiêu điểm F(p/2; 0) = (2; 0), tức cách đỉnh chảo đúng 2 m.',
            'Lỗi hay sai: Thay ĐƯỜNG KÍNH (4 m) vào y thay vì BÁN KÍNH (2 m) khi xác định tọa độ điểm ở mép vành chảo.'
        ),
    ],
}

GRADE11_LESSONS = {
    'G11T01': [
        (
            'Góc lượng giác, đơn vị Radian & Đường tròn lượng giác',
            'Đổi giữa độ và radian: 180° = π rad.\n'
            '• Đổi độ → radian: α_rad = α° · π / 180.\n'
            '• Đổi radian → độ: α° = α_rad · 180 / π.\n'
            '• Độ dài cung tròn bán kính R chắn góc α (rad): l = R·α.\n'
            'Trên đường tròn lượng giác (bán kính R = 1, chiều dương ngược chiều kim đồng hồ):\n'
            '• Trục hoành là trục COS (x_M = cos α); trục tung là trục SIN (y_M = sin α).\n'
            '• Bảng dấu 4 góc phần tư (I, II, III, IV): I (cả 4 dương); II (chỉ sin dương); III (tan, cot dương); IV (chỉ cos dương).',
            'Ví dụ: Đổi 150° sang radian và xác định dấu của sin(150°), cos(150°), tan(150°).\n'
            'Bước 1: 150° = 150 · π / 180 = 5π/6 (rad).\n'
            'Bước 2: Góc 150° nằm ở góc phần tư thứ II (90° < 150° < 180°).\n'
            'Bước 3: Ở góc phần tư II: sin(5π/6) = 1/2 > 0; cos(5π/6) = −√3/2 < 0; tan(5π/6) = −√3/3 < 0.',
            'Lỗi hay sai: Quên đổi máy tính sang chế độ Radian (R) khi tính giá trị góc theo π, hoặc tính độ dài cung l = R·α bằng góc đo theo độ thay vì radian.'
        ),
        (
            'Các công thức lượng giác cốt lõi (Cộng, Nhân đôi, Biến đổi)',
            'Bộ công thức bắt buộc thuộc lòng để giải phương trình và tính đạo hàm:\n'
            '• Công thức cộng: sin(a ± b) = sin a cos b ± cos a sin b;   cos(a ± b) = cos a cos b ∓ sin a sin b.\n'
            '• Công thức nhân đôi: sin 2a = 2 sin a cos a;   cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a.\n'
            '• Công thức hạ bậc: cos²a = (1 + cos 2a)/2;   sin²a = (1 − cos 2a)/2.\n'
            '• Mẹo nhớ góc liên kết: "Cos đối – Sin bù – Phụ chéo – Khác π tan, cot".',
            'Ví dụ: Biết sin α = 3/5 và π/2 < α < π. Tính cos α và sin 2α.\n'
            'Bước 1: cos²α = 1 − sin²α = 1 − 9/25 = 16/25.\n'
            'Bước 2: Vì α ở góc phần tư II nên cos α < 0 ⇒ cos α = −4/5.\n'
            'Bước 3: sin 2α = 2 sin α cos α = 2·(3/5)·(−4/5) = −24/25.',
            'Lỗi hay sai: Viết sai dấu cos(a + b) thành cos a cos b + sin a sin b (đúng phải là dấu TRỪ!), hoặc quên xét góc phần tư khi khai căn tìm cos α.'
        ),
        (
            'Bốn hàm số lượng giác: Tập xác định, Tập giá trị, Tính chẵn lẻ & Tuần hoàn',
            'Bảng tóm tắt 4 hàm lượng giác cơ bản:\n'
            '• y = sin x: TXĐ R; TGT [−1; 1]; hàm LẺ; chu kỳ T = 2π.\n'
            '• y = cos x: TXĐ R; TGT [−1; 1]; hàm CHẴN; chu kỳ T = 2π.\n'
            '• y = tan x = sin x / cos x: TXĐ R \\ {π/2 + kπ}; TGT R; hàm LẺ; chu kỳ T = π.\n'
            '• y = cot x = cos x / sin x: TXĐ R \\ {kπ}; TGT R; hàm LẺ; chu kỳ T = π.\n'
            'Mẹo tìm GTLN/GTNN: Xuất phát từ −1 ≤ sin u ≤ 1 (hoặc 0 ≤ sin²u ≤ 1) rồi biến đổi từng bước.',
            'Ví dụ: Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số y = 3 sin(2x) − 1.\n'
            'Bước 1: Với mọi x ∈ R ta luôn có −1 ≤ sin(2x) ≤ 1.\n'
            'Bước 2: Nhân 3 các vế: −3 ≤ 3 sin(2x) ≤ 3.\n'
            'Bước 3: Trừ 1 các vế: −4 ≤ 3 sin(2x) − 1 ≤ 2 ⇒ GTNN = −4 (khi sin 2x = −1), GTLN = 2 (khi sin 2x = 1).',
            'Lỗi hay sai: Nghĩ chu kỳ của y = sin(2x) là 2π (đúng là T = 2π / |2| = π), hoặc quên kiểm tra dấu bất đẳng thức khi nhân với số âm (ví dụ y = −3 cos x + 1).'
        ),
    ],
    'G11T02': [
        (
            'Phương trình lượng giác cơ bản (sin, cos, tan, cot)',
            'Bốn công thức nghiệm chuẩn (với k ∈ Z):\n'
            '• sin x = sin α ⇔ x = α + k2π hoặc x = π − α + k2π (điều kiện |m| ≤ 1).\n'
            '• cos x = cos α ⇔ x = α + k2π hoặc x = −α + k2π (điều kiện |m| ≤ 1).\n'
            '• tan x = tan α ⇔ x = α + kπ (điều kiện cos x ≠ 0).\n'
            '• cot x = cot α ⇔ x = α + kπ (điều kiện sin x ≠ 0).\n'
            'Các giá trị đặc biệt (chỉ có 1 họ nghiệm gọn): sin x = 0 ⇔ x = kπ; sin x = 1 ⇔ x = π/2 + k2π; cos x = 0 ⇔ x = π/2 + kπ; cos x = −1 ⇔ x = π + k2π.',
            'Ví dụ: Giải phương trình 2 sin(x − π/6) = √3.\n'
            'Bước 1: Chia hai vế cho 2: sin(x − π/6) = √3 / 2 = sin(π/3).\n'
            'Bước 2: Áp dụng công thức nghiệm sin:\n'
            '  • x − π/6 = π/3 + k2π ⇒ x = π/2 + k2π.\n'
            '  • x − π/6 = π − π/3 + k2π = 2π/3 + k2π ⇒ x = 5π/6 + k2π (k ∈ Z).',
            'Lỗi hay sai: Dùng lẫn độ và radian trong cùng một công thức nghiệm (viết x = 60° + k2π là SAI! Phải đồng nhất π/3 + k2π hoặc 60° + k360°).'
        ),
        (
            'Tìm nghiệm phương trình lượng giác trên khoảng/đoạn cho trước',
            'Quy trình 3 bước lọc nghiệm trên đoạn [a; b] không bao giờ sót:\n'
            '• Bước 1: Giải ra các họ nghiệm tổng quát theo tham số k ∈ Z.\n'
            '• Bước 2: Với từng họ nghiệm, giải bất phương trình kép a ≤ x(k) ≤ b để tìm tất cả các số nguyên k thỏa mãn.\n'
            '• Bước 3: Thay từng giá trị nguyên k tìm được vào công thức nghiệm và đối chiếu điều kiện xác định (nếu có tan, cot, mẫu số).',
            'Ví dụ: Tìm các nghiệm của phương trình cos 2x = 1/2 thuộc đoạn [0; π].\n'
            'Bước 1: cos 2x = cos(π/3) ⇔ 2x = ±π/3 + k2π ⇔ x = ±π/6 + kπ (k ∈ Z).\n'
            'Bước 2: Với họ x = π/6 + kπ ∈ [0; π] ⇒ −1/6 ≤ k ≤ 5/6 ⇒ k = 0 ⇒ x = π/6.\n'
            'Bước 3: Với họ x = −π/6 + kπ ∈ [0; π] ⇒ 1/6 ≤ k ≤ 7/6 ⇒ k = 1 ⇒ x = 5π/6.\n'
            'Kết luận: Có 2 nghiệm là π/6 và 5π/6.',
            'Lỗi hay sai: Quên chia đôi cả đuôi k2π thành kπ khi giải từ 2x sang x, làm mất một nửa số nghiệm trên đoạn [0; π]!'
        ),
        (
            'Phương trình bậc hai theo một hàm lượng giác & Phương trình đưa về tích',
            'Dạng bậc hai (ví dụ a sin²x + b sin x + c = 0): Đặt t = sin x với điều kiện −1 ≤ t ≤ 1 (nhớ loại nghiệm |t| > 1!).\n'
            'Nếu phương trình chứa cả sin²x và cos x (hoặc cos 2x): dùng sin²x = 1 − cos²x hoặc cos 2x = 2cos²x − 1 để quy về CÙNG MỘT HÀM lượng giác.\n'
            'Dạng chứa tan/cot: Luôn đặt điều kiện mẫu khác 0 trước và đối chiếu nghiệm cuối cùng trên đường tròn lượng giác.',
            'Ví dụ: Giải phương trình 2 cos²x − 3 cos x + 1 = 0.\n'
            'Bước 1: Đặt t = cos x (−1 ≤ t ≤ 1) ⇒ 2t² − 3t + 1 = 0.\n'
            'Bước 2: Giải được t = 1 hoặc t = 1/2 (cả hai đều thỏa |t| ≤ 1).\n'
            'Bước 3: cos x = 1 ⇔ x = k2π;   cos x = 1/2 ⇔ x = ±π/3 + k2π (k ∈ Z).',
            'Lỗi hay sai: Không loại nghiệm t = 2 hoặc t = −3 khi đặt t = sin x (hoặc cos x), hoặc quên đối chiếu điều kiện cos x ≠ 0 khi giải phương trình chứa tan x.'
        ),
    ],
    'G11T03': [
        (
            'Định nghĩa Cấp số cộng & Công thức số hạng tổng quát',
            'Dãy số (uₙ) là Cấp số cộng (CSC) khi mỗi số hạng (từ số thứ 2) bằng số hạng đứng ngay trước nó CỘNG thêm một hằng số d không đổi (gọi là công sai):\n'
            '• Công thức truy hồi: u_(n+1) = uₙ + d.\n'
            '• Số hạng tổng quát: uₙ = u₁ + (n − 1)d.\n'
            '• Tính chất 3 số hạng liên tiếp: a, b, c lập thành CSC ⇔ a + c = 2b (số ở giữa là trung bình cộng hai số kề).',
            'Ví dụ: Cho cấp số cộng (uₙ) có u₁ = 5 và công sai d = 3. Tính u₂₀ và hỏi số 92 là số hạng thứ mấy?\n'
            'Bước 1: u₂₀ = u₁ + (20 − 1)d = 5 + 19 × 3 = 62.\n'
            'Bước 2: Đặt uₙ = 92 ⇔ 5 + (n − 1)·3 = 92 ⇔ 3(n − 1) = 87 ⇔ n − 1 = 29 ⇒ n = 30.\n'
            'Kết luận: 92 là số hạng thứ 30.',
            'Lỗi hay sai: Dùng nhầm công thức uₙ = u₁ + n·d (quên trừ 1 ở hệ số của d) nên mọi số hạng đều bị lệch đi 1 lần d!'
        ),
        (
            'Tổng n số hạng đầu của Cấp số cộng (Sₙ)',
            'Hai dạng công thức tính tổng Sₙ = u₁ + u₂ + ... + uₙ:\n'
            '• Dạng 1 (biết số đầu và số cuối): Sₙ = n(u₁ + uₙ) / 2.\n'
            '• Dạng 2 (biết u₁ và công sai d): Sₙ = n[2u₁ + (n − 1)d] / 2.\n'
            'Mẹo giải bài tập cho hệ 2 phương trình (ví dụ biết u₃ và u₇): Đưa tất cả về hai ẩn cơ bản u₁ và d rồi giải hệ bậc nhất hai ẩn.',
            'Ví dụ: Một rạp hát có 15 hàng ghế: hàng đầu có 18 ghế, mỗi hàng sau nhiều hơn hàng ngay trước 2 ghế. Tính tổng số ghế của rạp.\n'
            'Bước 1: Số ghế mỗi hàng lập thành cấp số cộng với u₁ = 18, d = 2, n = 15.\n'
            'Bước 2: Dùng Dạng 2: S₁₅ = 15·[2(18) + (15 − 1)·2] / 2 = 15·(36 + 28) / 2.\n'
            'Bước 3: S₁₅ = 15 × 64 / 2 = 15 × 32 = 480 (ghế).',
            'Lỗi hay sai: Quên số 2 ở chỗ 2u₁ trong công thức Dạng 2, hoặc nhầm lẫn giữa tìm u₁₅ (số ghế hàng 15) với tìm S₁₅ (tổng số ghế cả 15 hàng).'
        ),
        (
            'Chứng minh dãy số là CSC & Giải hệ điều kiện cấp số cộng',
            'Để chứng minh (uₙ) là CSC: tính hiệu u_(n+1) − uₙ; nếu kết quả là MỘT HẰNG SỐ d (không còn phụ thuộc vào n) thì dãy là CSC.\n'
            'Dấu hiệu nhận diện nhanh: Dãy có công thức bậc nhất theo n (uₙ = an + b) luôn là CSC với công sai d = a.\n'
            'Mẹo đặt ẩn đẹp cho 3 số lập thành CSC có tổng biết trước: đặt (x − d), x, (x + d) để tổng = 3x tìm ngay được x!',
            'Ví dụ: Cho cấp số cộng (uₙ) thỏa u₂ + u₅ = 24 và u₄ − u₁ = 9. Tìm u₁ và d.\n'
            'Bước 1: Chuyển hết về u₁ và d: u₄ − u₁ = (u₁ + 3d) − u₁ = 3d = 9 ⇒ d = 3.\n'
            'Bước 2: u₂ + u₅ = (u₁ + d) + (u₁ + 4d) = 2u₁ + 5d = 24.\n'
            'Bước 3: Thay d = 3: 2u₁ + 15 = 24 ⇒ 2u₁ = 9 ⇒ u₁ = 4,5.',
            'Lỗi hay sai: Chỉ kiểm tra u₂ − u₁ = u₃ − u₂ cho 3 số đầu rồi kết luận ngay cả dãy là CSC (phải chứng minh u_(n+1) − uₙ = const với mọi n ≥ 1).'
        ),
    ],
    'G11T04': [
        (
            'Định nghĩa Cấp số nhân & Công thức số hạng tổng quát',
            'Dãy số (uₙ) là Cấp số nhân (CSN) khi mỗi số hạng (từ số thứ 2) bằng số hạng đứng ngay trước nó NHÂN với một hằng số q không đổi (gọi là công bội):\n'
            '• Công thức truy hồi: u_(n+1) = uₙ · q.\n'
            '• Số hạng tổng quát: uₙ = u₁ · qⁿ⁻¹.\n'
            '• Tính chất 3 số hạng liên tiếp: a, b, c lập thành CSN ⇔ a·c = b².',
            'Ví dụ: Cho cấp số nhân (uₙ) có u₁ = 3 và q = −2. Tính u₆.\n'
            'Bước 1: Áp dụng uₙ = u₁ · qⁿ⁻¹ với n = 6.\n'
            'Bước 2: u₆ = 3 · (−2)⁶⁻¹ = 3 · (−2)⁵ = 3 · (−32) = −96.',
            'Lỗi hay sai: Dùng nhầm số mũ n thay vì n − 1, hoặc khi giải q² = 4 chỉ lấy q = 2 mà bỏ sót q = −2 (trừ khi đề cho dãy toàn số dương).'
        ),
        (
            'Tổng n số hạng đầu của Cấp số nhân (Sₙ)',
            'Tính tổng Sₙ = u₁ + u₂ + ... + uₙ của CSN:\n'
            '• Khi q ≠ 1: Sₙ = u₁ · (1 − qⁿ) / (1 − q) = u₁ · (qⁿ − 1) / (q − 1).\n'
            '• Khi q = 1: mọi số hạng đều bằng u₁ nên Sₙ = n · u₁.\n'
            'Mẹo chọn dạng: Nếu q > 1 dùng (qⁿ − 1)/(q − 1) cho cả tử và mẫu cùng dương; nếu |q| < 1 dùng (1 − qⁿ)/(1 − q).',
            'Ví dụ: Tính tổng 6 số hạng đầu của cấp số nhân có u₁ = 2 và q = 3.\n'
            'Bước 1: Vì q = 3 > 1 nên dùng S₆ = u₁ · (q⁶ − 1) / (q − 1).\n'
            'Bước 2: S₆ = 2 · (3⁶ − 1) / (3 − 1) = 2 · (729 − 1) / 2 = 728.',
            'Lỗi hay sai: Viết số mũ là qⁿ⁻¹ trong công thức tổng Sₙ (trong Sₙ phải là qⁿ, còn trong uₙ mới là qⁿ⁻¹!).'
        ),
        (
            'Tổng cấp số nhân lùi vô hạn & Ứng dụng tăng trưởng/quãng đường',
            'CSN có công bội thỏa |q| < 1 gọi là CSN LÙI VÔ HẠN.\n'
            '• Tổng vô hạn: S = u₁ + u₂ + u₃ + ... = u₁ / (1 − q) (vì qⁿ → 0 khi n → +∞).\n'
            'Ứng dụng: Đổi số thập phân vô hạn tuần hoàn sang phân số, tính tổng quãng đường quả bóng nảy giảm dần, tổng diện tích các hình đồng dạng lồng nhau.',
            'Ví dụ: Một quả bóng thả rơi từ độ cao 4 m; mỗi lần chạm đất lại nảy lên bằng 1/2 độ cao trước đó. Tính tổng quãng đường bóng đi được cho đến khi dừng hẳn.\n'
            'Bước 1: Bóng rơi 4 m đúng một lần. Sau đó bóng lên 2 m và xuống 2 m, tổng là 4 m. Lần tiếp theo lên 1 m và xuống 1 m, tổng là 2 m. Các đoạn cả lên lẫn xuống dài lần lượt 4 m, 2 m, 1 m, …\n'
            'Bước 2: Các đoạn này tạo thành cấp số nhân có số hạng đầu 2 × 4 × 1/2 = 4 và công bội 1/2. Tổng của chúng bằng 4 : (1 − 1/2) = 8 m.\n'
            'Bước 3: Tổng quãng đường = 4 + 8 = 12 m.',
            'Lỗi hay sai: Đổi tỉ lệ nảy thì phải tính lại cả độ cao lần nảy đầu. Nếu tỉ lệ là 1/3, lần đầu bóng lên 4/3 m, rồi xuống 4/3 m. Tổng các đoạn sau lần rơi đầu là (8/3) : (1 − 1/3) = 4 m. Tính cả 4 m rơi đầu tiên mới được 8 m. Công thức tổng vô hạn chỉ áp dụng khi |q| < 1.'
        ),
    ],
    'G11T05': [
        (
            'Giới hạn cơ bản của dãy số & Quy tắc chia cho lũy thừa bậc cao nhất',
            'Các giới hạn gốc cần nhớ (khi n → +∞):\n'
            '• lim(1/nᵏ) = 0 (với k > 0);   lim(c) = c.\n'
            '• lim(qⁿ) = 0 nếu |q| < 1;   lim(qⁿ) = +∞ nếu q > 1.\n'
            'Quy tắc tìm giới hạn phân thức đa thức lim P(n)/Q(n) (dạng ∞/∞):\n'
            '• Chia cả tử và mẫu cho nᵏ với k là SỐ MŨ CAO NHẤT của mẫu (hoặc của cả tử và mẫu).\n'
            '• Mẹo kiểm tra nhanh: Bậc tử = bậc mẫu ⇒ tỉ số 2 hệ số đầu; Bậc tử < bậc mẫu ⇒ 0; Bậc tử > bậc mẫu ⇒ ±∞.',
            'Ví dụ: Khi n → +∞, tính giới hạn của dãy (3n² − 5n + 1) / (2n² + n − 4).\n'
            'Bước 1: Bậc cao nhất ở cả tử và mẫu là n². Chia cả tử và mẫu cho n².\n'
            'Bước 2: Biểu thức thành (3 − 5/n + 1/n²) / (2 + 1/n − 4/n²).\n'
            'Bước 3: Khi n → +∞, các số hạng 1/n và 1/n² tiến về 0 ⇒ Giới hạn = 3/2.',
            'Lỗi hay sai: Quên chia tất cả các hạng tử cho n², hoặc nhầm rằng bậc tử > bậc mẫu luôn ra +∞ mà không xét dấu của hai hệ số đầu.'
        ),
        (
            'Giới hạn dãy chứa căn thức & Kỹ thuật nhân liên hợp',
            '• Nếu biểu thức có căn ở dạng ∞/∞ (ví dụ √(4n² + n) / (n + 1)): rút n ra ngoài căn (vì n > 0 nên √(n²) = n) rồi chia tử và mẫu cho n.\n'
            '• Nếu biểu thức ở dạng vô định ∞ − ∞ (ví dụ √(n² + 4n) − n): KHÔNG được tách lim từng phần! Phải NHÂN LƯỢNG LIÊN HỢP (√A − B)(√A + B) = A − B² để khử bậc cao nhất.',
            'Ví dụ: Khi n → +∞, tính giới hạn của dãy [√(n² + 4n) − n].\n'
            'Bước 1: Nhân và chia với lượng liên hợp √(n² + 4n) + n:\n'
            '  [(n² + 4n) − n²] / [√(n² + 4n) + n] = 4n / [√(n² + 4n) + n].\n'
            'Bước 2: Chia cả tử và mẫu cho n (đưa n vào trong căn thành n²): 4 / [√(1 + 4/n) + 1].\n'
            'Bước 3: Khi n → +∞: 4 / (√1 + 1) = 4 / 2 = 2.',
            'Nếu bỏ 4n dưới căn, em sẽ nhận được 0. Hãy nhân với biểu thức liên hợp trước. Khi đó tử số còn 4n, chia cả tử và mẫu cho n thì giới hạn là 4/(1 + 1) = 2.'
        ),
        (
            'Giới hạn dãy chứa lũy thừa aⁿ & Giới hạn vô cực',
            'Với phân thức chứa lũy thừa cơ số dương (dạng (aⁿ + bⁿ)/(cⁿ + dⁿ)):\n'
            '• Chia cả tử và mẫu cho CƠ SỐ LỚN NHẤT mũ n (khi đó mọi phân số dạng (r/M)ⁿ với |r/M| < 1 đều tiến về 0).\n'
            '• Quy tắc giới hạn vô cực: Nếu lim uₙ = L ≠ 0 và lim vₙ = 0 (vₙ giữ nguyên 1 dấu) thì lim (uₙ/vₙ) = ±∞ tùy tích dấu của L và vₙ.',
            'Ví dụ: Khi n → +∞, tính giới hạn của dãy (2·5ⁿ + 3ⁿ) / (5ⁿ⁺¹ − 4ⁿ).\n'
            'Bước 1: Đưa 5ⁿ⁺¹ = 5·5ⁿ. Cơ số lớn nhất là 5 ⇒ chia cả tử và mẫu cho 5ⁿ.\n'
            'Bước 2: Biểu thức thành [2 + (3/5)ⁿ] / [5 − (4/5)ⁿ].\n'
            'Bước 3: Vì 3/5 < 1 và 4/5 < 1 nên (3/5)ⁿ → 0 và (4/5)ⁿ → 0 ⇒ Giới hạn = 2/5.',
            'Lỗi hay sai: Quên tách 5ⁿ⁺¹ = 5·5ⁿ trước khi chia cho 5ⁿ, dẫn đến viết sai mẫu còn 1 thay vì 5.'
        ),
    ],
    'G11T06': [
        (
            'Giới hạn hàm số tại một điểm & Khử dạng vô định 0/0',
            '• Nếu hàm xác định và liên tục tại x₀: thay trực tiếp x = x₀ vào f(x).\n'
            '• Nếu thay x = x₀ ra dạng vô định 0/0:\n'
            '  - Đa thức/phân thức: phân tích tử và mẫu để rút gọn nhân tử chung (x − x₀).\n'
            '  - Có căn thức: nhân liên hợp ở tử hoặc mẫu để xuất hiện nhân tử (x − x₀) rồi rút gọn, sau đó mới thay x = x₀.',
            'Ví dụ: Tính lim_(x→2) (x² − 4) / (x − 2) và lim_(x→1) (√(x + 3) − 2) / (x − 1).\n'
            'Bước 1: Tại x = 2, cả tử và mẫu đều bằng 0. Khi x gần 2 nhưng khác 2, ta chia được cả tử và mẫu cho x − 2. Vì x² − 4 = (x − 2)(x + 2), thương còn x + 2, tiến tới 4.\n'
            'Bước 2: Với giới hạn thứ hai, nhân cả tử và mẫu với √(x + 3) + 2. Hiệu hai bình phương ở tử bằng (x + 3) − 4 = x − 1.\n'
            'Bước 3: Với x khác 1, chia cả tử và mẫu cho x − 1. Biểu thức còn 1 / (√(x + 3) + 2). Khi x tiến tới 1, mẫu tiến tới 4 nên giới hạn bằng 1/4.',
            'Lỗi hay sai: Thay x = 2 vào mẫu ra 0 rồi kết luận ngay hàm không có giới hạn (khi tử cũng bằng 0 thì đó là điểm khuyết, vẫn tồn tại giới hạn hữu hạn!).'
        ),
        (
            'Giới hạn một bên (x → x₀⁺, x → x₀⁻) & Giới hạn tại vô cực',
            '• Giới hạn lim_(x→x₀) f(x) = L tồn tại KHI VÀ CHỈ KHI hai giới hạn trái và phải cùng tồn tại và BẰNG NHAU: lim_(x→x₀⁺) f(x) = lim_(x→x₀⁻) f(x) = L.\n'
            '• Khi x → −∞ và cần đưa x ra khỏi căn bậc hai: √(x²) = |x| = −x (CÓ DẤU TRỪ vì x âm!).\n'
            'Đây là bẫy số 1 của giới hạn lớp 11.',
            'Ví dụ: Tính lim_(x→−∞) √(4x² + x) / (x − 1).\n'
            'Bước 1: Vì x → −∞ nên x < 0 ⇒ √(4x² + x) = |x|√(4 + 1/x) = −x√(4 + 1/x).\n'
            'Bước 2: Chia cả tử và mẫu cho x: −√(4 + 1/x) / (1 − 1/x).\n'
            'Bước 3: Cho x → −∞ (1/x → 0): kết quả = −√4 / 1 = −2.',
            'Lỗi hay sai: Bỏ qua dấu âm của x khi x → −∞, viết √(x²) = x nên ra +2 thay vì −2!'
        ),
        (
            'Hàm số liên tục tại một điểm & Ứng dụng chứng minh có nghiệm',
            'Hàm số y = f(x) liên tục tại x₀ khi thỏa ĐỦ 3 điều kiện:\n'
            '1) f(x₀) xác định.\n'
            '2) Tồn tại lim_(x→x₀) f(x) (tức giới hạn trái = giới hạn phải).\n'
            '3) lim_(x→x₀) f(x) = f(x₀).\n'
            'Định lí giá trị trung gian (tìm nghiệm): Nếu f liên tục trên [a; b] và f(a)·f(b) < 0 (trái dấu) thì phương trình f(x) = 0 có ÍT NHẤT 1 nghiệm thuộc (a; b).',
            'Ví dụ: Tìm m để hàm số f(x) = (x² − 9)/(x − 3) khi x ≠ 3 và f(x) = m khi x = 3 liên tục tại x = 3.\n'
            'Bước 1: Tính f(3) = m.\n'
            'Bước 2: Tính lim_(x→3) (x² − 9)/(x − 3) = lim_(x→3) (x + 3) = 6.\n'
            'Bước 3: Để hàm liên tục tại x = 3 thì lim_(x→3) f(x) = f(3) ⇔ m = 6.',
            'Lỗi hay sai: Quên kiểm tra f(x₀) xác định, hoặc với hàm cho hai nhánh (x < x₀ và x ≥ x₀) chỉ tính một giới hạn mà không so sánh cả giới hạn trái, phải và f(x₀).'
        ),
    ],
    'G11T07': [
        (
            'Lũy thừa với số mũ thực & Điều kiện cơ số',
            'Phân biệt điều kiện cơ số a theo loại số mũ:\n'
            '• Mũ nguyên dương (n ∈ N*): a ∈ R.\n'
            '• Mũ nguyên âm hoặc bằng 0: a ≠ 0 (với a⁻ⁿ = 1/aⁿ; a⁰ = 1).\n'
            '• Mũ KHÔNG NGUYÊN (hữu tỉ, vô tỉ): bắt buộc a > 0! Công thức đổi căn sang lũy thừa: ⁿ√(aᵐ) = a^(m/n).\n'
            '5 quy tắc tính toán với a, b > 0: aˣ·aʸ = aˣ⁺ʸ; aˣ/aʸ = aˣ⁻ʸ; (aˣ)ʸ = aˣʸ; (ab)ˣ = aˣbˣ; (a/b)ˣ = aˣ/bˣ.',
            'Ví dụ: Rút gọn biểu thức P = a^(1/3) · √a / ⁶√(a⁵) (với a > 0).\n'
            'Bước 1: Đưa toàn bộ căn về lũy thừa: √a = a^(1/2); ⁶√(a⁵) = a^(5/6).\n'
            'Bước 2: Cộng mũ khi nhân, trừ mũ khi chia: số mũ mới = 1/3 + 1/2 − 5/6 = 2/6 + 3/6 − 5/6 = 0.\n'
            'Bước 3: P = a⁰ = 1.',
            'Lỗi hay sai: Quên điều kiện cơ số a > 0 khi tìm tập xác định của hàm (x − 1)^(1/2) hoặc (x − 1)^π, hoặc tính (a²)³ = a⁵ (sai! Phải nhân mũ: a⁶).'
        ),
        (
            'Hàm số mũ y = aˣ (a > 0, a ≠ 1): Đồ thị & Tính đơn điệu',
            'Các tính chất vàng của hàm số mũ y = aˣ (a > 0, a ≠ 1):\n'
            '• Tập xác định: D = R.\n'
            '• Tập giá trị: (0; +∞) (luôn DƯƠNG, đồ thị nằm hoàn toàn phía trên trục Ox và nhận Ox làm tiệm cận ngang).\n'
            '• Luôn đi qua điểm cố định (0; 1) và điểm (1; a).\n'
            '• Nếu a > 1: hàm ĐỒNG BIẾN trên R (đồ thị đi lên).\n'
            '• Nếu 0 < a < 1: hàm NGHỊCH BIẾN trên R (đồ thị đi xuống).',
            'Ví dụ: So sánh 0,5^3 và 0,5^(2,5); so sánh 2^(√3) và 2^(1,7).\n'
            'Bước 1: Cơ số 0,5 thỏa 0 < 0,5 < 1 (nghịch biến): vì 3 > 2,5 nên ĐỔI CHIỀU ⇒ 0,5^3 < 0,5^(2,5).\n'
            'Bước 2: Cơ số 2 > 1 (đồng biến): vì √3 ≈ 1,732 > 1,7 nên GIỮ CHIỀU ⇒ 2^(√3) > 2^(1,7).',
            'Lỗi hay sai: So sánh hai lũy thừa cùng cơ số 0 < a < 1 mà quên ĐỔI CHIỀU bất đẳng thức.'
        ),
        (
            'Mô hình tăng trưởng mũ & Lãi suất kép thực tế',
            'Công thức lãi kép và tăng trưởng theo tỉ lệ r không đổi sau n kỳ:\n'
            '• A = P · (1 + r)ⁿ (P: số tiền/số lượng ban đầu; r: lãi suất/tốc độ tăng mỗi kỳ; n: số kỳ).\n'
            '• Công thức phân rã phóng xạ / khấu hao giảm r mỗi kỳ: A = P · (1 − r)ⁿ.\n'
            'Chú ý: Đơn vị của r và n phải KHỚP NHAU (nếu r theo tháng thì n là số tháng; nếu r theo năm thì n là số năm).',
            'Ví dụ: Gửi tiết kiệm 100 triệu đồng với lãi suất kép 6%/năm. Tính số tiền nhận được sau 5 năm.\n'
            'Bước 1: Xác định P = 100 (triệu), r = 6% = 0,06, n = 5.\n'
            'Bước 2: Thay vào công thức: A = 100 · (1 + 0,06)⁵ = 100 · (1,06)⁵.\n'
            'Bước 3: Bấm máy tính: A ≈ 133,82 (triệu đồng).',
            'Lỗi hay sai: Tính theo lãi đơn 100 × (1 + 5 × 0,06) = 130 triệu thay vì lãi kép (1,06)⁵, hoặc nhập r = 6 thay vì 0,06.'
        ),
    ],
    'G11T08': [
        (
            'Định nghĩa Logarit & Các quy tắc biến đổi logarit',
            'Với a > 0, a ≠ 1 và b > 0: log_a(b) = α ⇔ a^α = b ("logarit là đi tìm SỐ MŨ").\n'
            'Ký hiệu đặc biệt: log(b) = log₁₀(b) (logarit thập phân); ln(b) = log_e(b) (logarit tự nhiên, e ≈ 2,718).\n'
            '4 quy tắc tính toán bắt buộc nhớ (với b, c > 0):\n'
            '• log_a(b·c) = log_a(b) + log_a(c);   log_a(b/c) = log_a(b) − log_a(c).\n'
            '• log_a(b^α) = α·log_a(b);   log_(a^β)(b) = (1/β)·log_a(b).\n'
            '• Đổi cơ số: log_a(b) = log_c(b) / log_c(a) = 1 / log_b(a).',
            'Ví dụ: Tính giá trị biểu thức P = log₂(24) − log₂(3) + log₉(81).\n'
            'Bước 1: Gom hiệu hai logarit cùng cơ số 2: log₂(24) − log₂(3) = log₂(24/3) = log₂(8) = 3.\n'
            'Bước 2: Tính log₉(81) = log₉(9²) = 2.\n'
            'Bước 3: P = 3 + 2 = 5.',
            'Lỗi hay sai: Tách nhầm log_a(b + c) thành log_a(b) + log_a(c) (SAI NGHIÊM TRỌNG! Logarit chỉ tách TÍCH thành TỔNG, không tách tổng!).'
        ),
        (
            'Hàm số logarit y = log_a(x) & Tìm tập xác định',
            'Xét hàm y = log_a(x) với a > 0, a ≠ 1:\n'
            '• Tập xác định: D = (0; +∞) — biểu thức bên trong logarit phải NGHIÊM NGẶT DƯƠNG (> 0).\n'
            '• Tập giá trị: R; đồ thị nằm bên phải trục Oy, nhận Oy làm tiệm cận đứng và luôn đi qua (1; 0).\n'
            '• Nếu a > 1: hàm ĐỒNG BIẾN trên (0; +∞).\n'
            '• Nếu 0 < a < 1: hàm NGHỊCH BIẾN trên (0; +∞).',
            'Ví dụ: Tìm tập xác định của hàm số y = log₂(x² − 4x + 3).\n'
            'Bước 1: Điều kiện biểu thức trong logarit dương: x² − 4x + 3 > 0.\n'
            'Bước 2: Tam thức có 2 nghiệm x = 1, x = 3 và a = 1 > 0 ⇒ lấy ngoài khoảng nghiệm.\n'
            'Bước 3: Tập xác định D = (−∞; 1) ∪ (3; +∞).',
            'Lỗi hay sai: Đặt điều kiện biểu thức trong logarit ≥ 0 (sai! log_a(0) không tồn tại, phải là > 0).'
        ),
        (
            'Giải phương trình mũ & phương trình logarit cơ bản',
            '• Phương trình mũ a^(f(x)) = b (a > 0, a ≠ 1): Nếu b ≤ 0 ⇒ VÔ NGHIỆM; Nếu b > 0 ⇒ f(x) = log_a(b).\n'
            '• Đưa về cùng cơ số: a^(f(x)) = a^(g(x)) ⇔ f(x) = g(x).\n'
            '• Phương trình logarit log_a(f(x)) = b ⇔ f(x) = a^b (tự động dương vì a^b > 0).\n'
            '• Dạng log_a(f(x)) = log_a(g(x)): BẮT BUỘC đặt điều kiện f(x) > 0 (hoặc g(x) > 0) rồi mới bỏ log giải f(x) = g(x)!',
            'Ví dụ: Giải phương trình log₂(x − 1) + log₂(x + 1) = 3.\n'
            'Bước 1: Điều kiện xác định: x − 1 > 0 và x + 1 > 0 ⇔ x > 1.\n'
            'Bước 2: Gom tổng thành tích: log₂[(x − 1)(x + 1)] = 3 ⇔ x² − 1 = 2³ = 8 ⇔ x² = 9 ⇔ x = ±3.\n'
            'Bước 3: Đối chiếu điều kiện x > 1: loại x = −3, nhận nghiệm duy nhất x = 3.',
            'Lỗi hay sai: Quên đặt điều kiện x > 1 trước khi gom logarit nên nhận luôn nghiệm ngoại lai x = −3!'
        ),
    ],
    'G11T09': [
        (
            'Định nghĩa đạo hàm & Bảng đạo hàm các hàm sơ cấp cơ bản',
            'Đạo hàm của f(x) tại x₀ là giới hạn f′(x₀) = lim_(x→x₀) [f(x) − f(x₀)] / (x − x₀), đo tốc độ thay đổi tức thời của hàm số.\n'
            'Bảng đạo hàm bắt buộc thuộc nằm lòng:\n'
            '• (c)′ = 0;   (x)′ = 1;   (xⁿ)′ = n·xⁿ⁻¹;   (√x)′ = 1/(2√x);   (1/x)′ = −1/x².\n'
            '• (sin x)′ = cos x;   (cos x)′ = −sin x;   (tan x)′ = 1/cos²x;   (cot x)′ = −1/sin²x.\n'
            '• (eˣ)′ = eˣ;   (aˣ)′ = aˣ·ln a;   (ln x)′ = 1/x;   (log_a x)′ = 1/(x·ln a).',
            'Ví dụ: Tính đạo hàm của y = 3x⁴ − 2x² + 5x − 7 + √x.\n'
            'Bước 1: Áp dụng đạo hàm từng số hạng: (3x⁴)′ = 12x³; (−2x²)′ = −4x; (5x)′ = 5; (−7)′ = 0; (√x)′ = 1/(2√x).\n'
            'Bước 2: Ghép kết quả: y′ = 12x³ − 4x + 5 + 1/(2√x) (với x > 0).',
            'Lỗi hay sai: Quên dấu trừ ở (cos x)′ = −sin x và (1/x)′ = −1/x², hoặc tính (aˣ)′ = x·aˣ⁻¹ (nhầm sang công thức hàm lũy thừa xⁿ!).'
        ),
        (
            'Ý nghĩa hình học của đạo hàm & Phương trình tiếp tuyến',
            'Đạo hàm f′(x₀) chính là HỆ SỐ GÓC k của tiếp tuyến với đồ thị (C): y = f(x) tại tiếp điểm M₀(x₀; y₀).\n'
            'Phương trình tiếp tuyến tại M₀(x₀; y₀):\n'
            '• y = f′(x₀)·(x − x₀) + y₀.\n'
            'Ba dạng bài thường gặp:\n'
            '1) Cho hoành độ x₀ → tính y₀ = f(x₀) và k = f′(x₀).\n'
            '2) Cho tung độ y₀ → giải f(x₀) = y₀ tìm x₀ rồi tính k = f′(x₀).\n'
            '3) Cho hệ số góc k (hoặc song song/vuông góc đường thẳng) → giải f′(x₀) = k tìm x₀ rồi tìm y₀.',
            'Ví dụ: Viết phương trình tiếp tuyến của (C): y = x³ − 3x + 1 tại điểm có hoành độ x₀ = 2.\n'
            'Bước 1: Tính tung độ tiếp điểm: y₀ = 2³ − 3(2) + 1 = 3 ⇒ M₀(2; 3).\n'
            'Bước 2: Tính đạo hàm y′ = 3x² − 3 ⇒ Hệ số góc k = y′(2) = 3(4) − 3 = 9.\n'
            'Bước 3: Phương trình tiếp tuyến: y = 9(x − 2) + 3 ⇔ y = 9x − 15.',
            'Lỗi hay sai: Thay thẳng biểu thức đạo hàm y′(x) = 3x² − 3 vào chỗ hệ số góc thay vì thay giá trị số k = y′(x₀) = 9!'
        ),
        (
            'Đạo hàm cấp hai & Ý nghĩa trong nhận diện độ cong',
            'Đạo hàm cấp hai y″ (hay f″(x)) là đạo hàm của đạo hàm cấp một: y″ = (y′)′.\n'
            '• Quy trình: Tính y′ trước, rút gọn gọn gàng rồi tiếp tục đạo hàm một lần nữa để được y″.\n'
            '• Trong giải tích, y″ đo tốc độ thay đổi của độ dốc tiếp tuyến (còn dùng để kiểm tra điểm cực trị và tính gia tốc).',
            'Ví dụ: Tính đạo hàm cấp hai của y = sin(2x) + x³.\n'
            'Bước 1: Đạo hàm cấp một: y′ = 2 cos(2x) + 3x².\n'
            'Bước 2: Đạo hàm cấp hai: y″ = 2·(−2 sin(2x)) + 6x = −4 sin(2x) + 6x.',
            'Lỗi hay sai: Quên nhân hệ số góc 2 thêm một lần nữa khi đạo hàm cos(2x) sang −2 sin(2x).'
        ),
    ],
    'G11T10': [
        (
            'Vận tốc trung bình và vận tốc tại một thời điểm',
            'Chọn một chiều dương trên đường thẳng. Gọi s(t) là tọa độ của vật lúc t. Khi vật đi ngược chiều dương, tọa độ giảm dù quãng đường đã đi vẫn tăng.\n'
            '• Vận tốc trung bình trên khoảng [t₁; t₂]: v_tb = [s(t₂) − s(t₁)] / (t₂ − t₁).\n'
            '• Vận tốc tức thời tại thời điểm t₀: v(t₀) = s′(t₀) (đạo hàm bậc 1 của s theo t).\n'
            '• Vật dừng tức thời khi v(t) = 0. Để biết vật có đổi chiều hay không, so dấu của v trước và sau thời điểm đó.',
            'Ví dụ: Một vật chuyển động trên đường thẳng. Sau t giây, tọa độ của vật là s(t) = t³ − 6t² + 9t mét. Tính vận tốc sau 2 giây. Vật dừng lại ở những thời điểm nào?\n'
            'Bước 1: Tính hàm vận tốc v(t) = s′(t) = 3t² − 12t + 9.\n'
            'Bước 2: Thay t = 2 vào v(t), được v(2) = 3 × 4 − 12 × 2 + 9 = −3 m/s. Dấu âm cho biết vật đang đi ngược chiều dương. Tốc độ của vật là 3 m/s.\n'
            'Bước 3: Vật dừng lại khi v(t) = 0 ⇔ 3t² − 12t + 9 = 0 ⇔ t = 1s hoặc t = 3s.',
            'Lỗi hay sai: Giải s(t) = 0 khi đề hỏi "thời điểm vật dừng lại" (s(t) = 0 là vật ở gốc tọa độ, còn dừng lại phải là v(t) = s′(t) = 0!).'
        ),
        (
            'Gia tốc tức thời a(t) = v′(t) = s″(t) & Đọc chuyển động',
            'Khi vật chuyển động trên một đường thẳng, gọi s(t) là tọa độ tại thời điểm t. Gia tốc tức thời là đạo hàm của vận tốc.\n'
            '• a(t) = v′(t) = s″(t) (đơn vị m/s²).\n'
            '• Ý nghĩa dấu: Khi v(t) và a(t) cùng dấu thì vật chạy NHANH DẦN; khi v(t) và a(t) trái dấu thì vật chạy CHẬM DẦN.\n'
            '• Trong chuyển động ném thẳng đứng h(t) = h₀ + v₀t − (1/2)gt²: vật đạt độ cao cực đại khi v(t) = h′(t) = 0.',
            'Ví dụ: Người lái ô tô đạp phanh. Tính từ lúc đạp phanh đến khi xe dừng, quãng đường xe đi thêm sau t giây là s(t) = 20t − 2t² (m). Hỏi sau bao lâu xe dừng hẳn và gia tốc lúc phanh là bao nhiêu?\n'
            'Bước 1: Vận tốc v(t) = s′(t) = 20 − 4t.\n'
            'Bước 2: Xe dừng khi v(t) = 0 ⇔ 20 − 4t = 0 ⇔ t = 5 giây.\n'
            'Bước 3: Gia tốc a(t) = v′(t) = −4 m/s². Trước khi dừng, vận tốc dương và gia tốc âm. Xe chậm dần đều vì cứ sau một giây, tốc độ giảm 4 m/s.',
            'Lỗi hay sai: Quên ghi đơn vị m/s (vận tốc) và m/s² (gia tốc), hoặc kết luận xe đi được s(5) mà quên thay t = 5 vào s(t).'
        ),
        (
            'Tốc độ biến thiên trong vật lý, kinh tế & sinh học',
            'Đạo hàm f′(x) có ý nghĩa tổng quát là TỐC ĐỘ BIẾN THIÊN TỨC THỜI của đại lượng f theo x:\n'
            '• Điện học: cường độ dòng điện tức thời I(t) = Q′(t) (đạo hàm điện lượng theo thời gian).\n'
            '• Kinh tế học: chi phí biên C′(x) xấp xỉ chi phí sản xuất thêm 1 đơn vị sản phẩm thứ (x + 1).\n'
            '• Sinh học: tốc độ tăng trưởng quần thể N′(t) cho biết số cá thể tăng thêm mỗi đơn vị thời gian tại thời điểm t.',
            'Ví dụ: Số lượng vi khuẩn sau t giờ là N(t) = 1000 + 50t² − t³ (0 ≤ t ≤ 30). Tìm tốc độ tăng trưởng lúc t = 10 giờ.\n'
            'Bước 1: Hàm tốc độ tăng trưởng là N′(t) = 100t − 3t².\n'
            'Bước 2: Thay t = 10: N′(10) = 100(10) − 3(100) = 700 (vi khuẩn/giờ).',
            'Lỗi hay sai: Thay t = 10 vào N(t) (ra số lượng vi khuẩn) thay vì thay vào N′(t) (tốc độ tăng trưởng).'
        ),
    ],
    'G11T11': [
        (
            'Đường thẳng và mặt phẳng trong không gian — Giao tuyến & Giao điểm',
            'Ba cách xác định duy nhất một mặt phẳng: (1) Qua 3 điểm không thẳng hàng; (2) Qua 1 đường thẳng và 1 điểm ngoài nó; (3) Qua 2 đường thẳng cắt nhau hoặc song song.\n'
            '• Tìm GIAO TUYẾN của hai mặt phẳng (P) và (Q): tìm 2 ĐIỂM CHUNG phân biệt A, B ⇒ giao tuyến là đường thẳng AB.\n'
            '• Tìm GIAO ĐIỂM của đường thẳng d và mặt phẳng (P): chọn mặt phẳng phụ (Q) chứa d, tìm giao tuyến Δ = (P) ∩ (Q), rồi lấy giao điểm M = d ∩ Δ (trong mặt phẳng (Q)).',
            'Ví dụ: Cho hình chóp S.ABCD có đáy ABCD là tứ giác lồi (AB cắt CD tại E). Tìm giao tuyến của (SAB) và (SCD).\n'
            'Bước 1: Điểm chung thứ nhất là đỉnh S.\n'
            'Bước 2: Trong mặt đáy (ABCD), kéo dài AB cắt CD tại E ⇒ E ∈ AB ⊂ (SAB) và E ∈ CD ⊂ (SCD) nên E là điểm chung thứ hai.\n'
            'Bước 3: Giao tuyến của (SAB) và (SCD) là đường thẳng SE.',
            'Lỗi hay sai: Kéo dài hai đường thẳng CHÉO NHAU trong hình vẽ phẳng rồi tưởng chúng cắt nhau! Chỉ hai đường nằm trong CÙNG MỘT MẶT PHẲNG mới có thể cắt nhau.'
        ),
        (
            'Quan hệ song song trong không gian (đường // đường, đường // mặt, mặt // mặt)',
            'Ba định lí song song cốt lõi:\n'
            '• Đường // Mặt: Nếu d ⊄ (P) và d // d′ với d′ ⊂ (P) thì d // (P).\n'
            '• Giao tuyến khi có song song: Nếu d // (P) và (Q) chứa d cắt (P) theo giao tuyến Δ thì Δ // d.\n'
            '• Mặt // Mặt: Nếu (P) chứa 2 đường thẳng CẮT NHAU a, b cùng song song với (Q) thì (P) // (Q).\n'
            '• Định lí Ta-lét không gian: Ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kỳ những đoạn thẳng tương ứng tỉ lệ.',
            'Ví dụ: Cho hình chóp S.ABCD đáy là hình bình hành. M, N lần lượt là trung điểm SA, SB. Chứng minh MN // (SCD).\n'
            'Bước 1: Trong ΔSAB, MN là đường trung bình ⇒ MN // AB.\n'
            'Bước 2: Vì ABCD là hình bình hành nên AB // CD ⇒ MN // CD.\n'
            'Bước 3: Có MN ⊄ (SCD), CD ⊂ (SCD) và MN // CD ⇒ MN // (SCD).',
            'Lỗi hay sai: Chứng minh hai mặt phẳng song song mà chỉ chỉ ra MỘT đường thẳng của (P) song song với (Q) (phải có HAI đường CẮT NHAU!).'
        ),
        (
            'Phép chiếu song song & Hình biểu diễn hình không gian',
            'Phép chiếu song song theo phương l lên mặt phẳng chiếu (P) bảo toàn:\n'
            '• Tính thẳng hàng, thứ tự ba điểm thẳng hàng.\n'
            '• Tính song song của hai đường thẳng.\n'
            '• Tỉ số độ dài của hai đoạn thẳng CÙNG PHƯƠNG (đặc biệt: trung điểm chiếu thành trung điểm!).\n'
            'Không bảo toàn: Độ dài thực và số đo góc (ví dụ hình vuông hay hình chữ nhật trong không gian thường được vẽ thành hình bình hành; đường tròn vẽ thành elip).',
            'Ví dụ: Khi vẽ hình biểu diễn của hình lập phương ABCD.A′B′C′D′, vì sao các mặt đáy vẽ thành hình bình hành?\n'
            'Bước 1: Phép chiếu song song biến hai cặp cạnh đối song song của hình vuông thành hai cặp cạnh đối song song.\n'
            'Bước 2: Góc vuông không nhất thiết giữ nguyên 90° trên hình chiếu, nên hình vuông biểu diễn chuẩn là hình bình hành.',
            'Lỗi hay sai: Tưởng trên hình vẽ phẳng góc ∠ABC trông nhọn hoặc tù thì trong không gian nó không thể vuông (phải dựa vào giả thiết, không đoán góc bằng mắt!).'
        ),
    ],
    'G11T12': [
        (
            'Đường thẳng vuông góc với mặt phẳng & Hai mặt phẳng vuông góc',
            '• Điều kiện chứng minh d ⊥ (P): d vuông góc với HAI ĐƯỜNG THẲNG CẮT NHAU a, b nằm trong (P).\n'
            '• Hệ quả: Nếu d ⊥ (P) thì d vuông góc với MỌI đường thẳng nằm trong (P).\n'
            '• Định lí ba đường vuông góc: Cho a ⊂ (P), đường xiên d có hình chiếu d′ trên (P): a ⊥ d ⇔ a ⊥ d′.\n'
            '• Hai mặt phẳng vuông góc: (P) ⊥ (Q) khi (P) chứa 1 đường thẳng vuông góc với (Q).',
            'Ví dụ: Cho hình chóp S.ABC có SA ⊥ (ABC) và tam giác ABC vuông tại B. Chứng minh BC ⊥ (SAB).\n'
            'Bước 1: Vì ΔABC vuông tại B nên BC ⊥ AB.\n'
            'Bước 2: Vì SA ⊥ (ABC) và BC ⊂ (ABC) nên SA ⊥ BC.\n'
            'Bước 3: AB và SA cắt nhau tại A và cùng nằm trong (SAB) ⇒ BC ⊥ (SAB).',
            'Lỗi hay sai: Chỉ chứng minh d vuông góc với 1 đường thẳng trong (P) rồi vội kết luận d ⊥ (P).'
        ),
        (
            'Góc giữa đường thẳng và mặt phẳng & Góc nhị diện',
            '• Góc giữa đường thẳng d và mặt phẳng (P) là góc giữa d và HÌNH CHIẾU VUÔNG GÓC d′ của d lên (P) (luôn thuộc [0°; 90°]).\n'
            '  Quy trình 3 bước tìm góc giữa SC và (ABC): (1) Tìm giao điểm C; (2) Hạ đường vuông góc SH ⊥ (ABC) để tìm hình chiếu HC; (3) Góc cần tìm là ∠SCH (dùng tan ∠SCH = SH / HC).\n'
            '• Góc phẳng nhị diện [P, d, Q]: từ 1 điểm O ∈ d, dựng 2 tia Ox ⊂ (P), Oy ⊂ (Q) cùng vuông góc với giao tuyến d ⇒ góc nhị diện là ∠xOy ∈ [0°; 180°].',
            'Ví dụ: Cho hình chóp S.ABC có SA ⊥ (ABC), SA = a√3 và AB = a. Tính góc giữa SB và mặt phẳng (ABC).\n'
            'Bước 1: Giao điểm của SB và (ABC) là B.\n'
            'Bước 2: Vì SA ⊥ (ABC) nên A là hình chiếu của S ⇒ hình chiếu của SB lên (ABC) là AB.\n'
            'Bước 3: Góc cần tìm là ∠SBA. Trong ΔSAB vuông tại A: tan ∠SBA = SA / AB = (a√3)/a = √3 ⇒ ∠SBA = 60°.',
            'Lỗi hay sai: Nhầm đỉnh góc (lấy ∠ASB thay vì ∠SBA), hoặc quên xác định đúng chân đường vuông góc H trước khi kẻ hình chiếu.'
        ),
        (
            'Khoảng cách trong không gian & Thể tích khối chóp, lăng trụ, chóp cụt',
            '• Khoảng cách từ điểm M đến (P): d(M, (P)) = MH với H là hình chiếu vuông góc của M lên (P). Mẹo quy đổi: nếu AB // (P) thì d(A, (P)) = d(B, (P)); nếu AB cắt (P) tại I thì d(A, (P)) / d(B, (P)) = IA / IB.\n'
            '• Công thức thể tích cốt lõi:\n'
            '  - Khối lăng trụ: V = B · h (B: diện tích đáy, h: chiều cao).\n'
            '  - Khối chóp: V = (1/3) · B · h (NHỚ HỆ SỐ 1/3!).\n'
            '  - Khối chóp cụt đều: V = (h/3) · (B + B′ + √(B·B′)).',
            'Ví dụ: Tính thể tích chóp cụt tứ giác đều có đáy lớn cạnh 6 dm, đáy nhỏ cạnh 3 dm, chiều cao h = 4 dm.\n'
            'Bước 1: Diện tích hai đáy: B = 6² = 36 (dm²); B′ = 3² = 9 (dm²).\n'
            'Bước 2: Tính √(B·B′) = √(36 × 9) = 18 (dm²).\n'
            'Bước 3: V = (4/3) · (36 + 9 + 18) = (4/3) · 63 = 84 (dm³).',
            'Lỗi hay sai: Quên nhân 1/3 trong thể tích khối chóp, hoặc dùng (B + B′)/2 thay vì (B + B′ + √(BB′))/3 trong thể tích khối chóp cụt.'
        ),
    ],
    'G11T13': [
        (
            'Biến cố hợp, giao, xung khắc & Quy tắc cộng xác suất',
            '• Biến cố hợp A ∪ B: xảy ra khi ít nhất một trong hai biến cố A, B xảy ra.\n'
            '• Biến cố giao A ∩ B (viết gọn AB): xảy ra khi CẢ A VÀ B cùng xảy ra.\n'
            '• Hai biến cố XUNG KHẮC: không thể cùng xảy ra (A ∩ B = ∅ ⇒ P(AB) = 0).\n'
            'Quy tắc CỘNG xác suất:\n'
            '• Tổng quát: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\n'
            '• Nếu A, B xung khắc: P(A ∪ B) = P(A) + P(B).',
            'Ví dụ: Trong một lớp học, xác suất học sinh giỏi Toán là 0,4; giỏi Anh là 0,35; giỏi cả hai môn là 0,15. Tính xác suất chọn ngẫu nhiên 1 bạn giỏi ít nhất một trong hai môn.\n'
            'Bước 1: Gọi A = "giỏi Toán", B = "giỏi Anh" ⇒ P(A) = 0,4; P(B) = 0,35; P(A ∩ B) = 0,15.\n'
            'Bước 2: Vì A và B KHÔNG xung khắc nên dùng công thức tổng quát:\n'
            'Bước 3: P(A ∪ B) = 0,4 + 0,35 − 0,15 = 0,60 (60%).',
            'Lỗi hay sai: Cộng thẳng P(A) + P(B) mà quên trừ P(A ∩ B) khi hai biến cố có thể cùng xảy ra.'
        ),
        (
            'Biến cố độc lập & Quy tắc nhân xác suất',
            'Hai biến cố A và B gọi là ĐỘC LẬP nếu việc xảy ra hay không xảy ra của A không làm ảnh hưởng đến xác suất xảy ra của B (và ngược lại).\n'
            '• Quy tắc NHÂN cho hai biến cố độc lập: P(A ∩ B) = P(A) · P(B).\n'
            '• Hệ quả quan trọng: Nếu A, B độc lập thì (A, B̄), (Ā, B), (Ā, B̄) cũng độc lập!\n'
            'Phân biệt cực rõ: Xung khắc là A ∩ B = ∅ (P(AB) = 0); còn Độc lập là P(AB) = P(A)·P(B) (có thể cùng xảy ra!).',
            'Ví dụ: Hai xạ thủ bắn độc lập vào bia với xác suất trúng lần lượt là 0,8 và 0,7. Tính xác suất: (a) Cả hai cùng trúng; (b) Có đúng 1 người trúng.\n'
            'Bước 1: P(A) = 0,8 ⇒ P(Ā) = 0,2;   P(B) = 0,7 ⇒ P(B̄) = 0,3.\n'
            'Bước 2 (Câu a): P(A ∩ B) = 0,8 × 0,7 = 0,56.\n'
            'Bước 3 (Câu b): Hai trường hợp xung khắc (A trúng B trượt, hoặc A trượt B trúng):\n'
            '  P = P(A)·P(B̄) + P(Ā)·P(B) = 0,8×0,3 + 0,2×0,7 = 0,24 + 0,14 = 0,38.',
            'Lỗi hay sai: Nhầm lẫn giữa "xung khắc" và "độc lập", hoặc quên xét đủ cả hai trường hợp cho câu "đúng 1 người trúng".'
        ),
        (
            'Sơ đồ cây xác suất cho chuỗi phép thử nhiều bước',
            'Sơ đồ cây giúp không bao giờ bỏ sót nhánh khi có 2–3 bước liên tiếp:\n'
            '• Tổng xác suất các nhánh xuất phát từ CÙNG MỘT NÚT luôn bằng 1.\n'
            '• Xác suất đi hết một đường từ gốc đến lá = TÍCH các xác suất dọc theo nhánh đó.\n'
            '• Xác suất một biến cố gồm nhiều đường = TỔNG xác suất các đường thuận lợi.',
            'Ví dụ: Xác suất trời mưa là 0,3. Nếu mưa, xác suất An đi xe buýt là 0,8; nếu không mưa, xác suất An đi xe buýt là 0,2. Tính xác suất An đi xe buýt.\n'
            'Bước 1: Nhánh 1 (Mưa rồi đi buýt): 0,3 × 0,8 = 0,24.\n'
            'Bước 2: Nhánh 2 (Không mưa rồi đi buýt): (1 − 0,3) × 0,2 = 0,7 × 0,2 = 0,14.\n'
            'Bước 3: Tổng xác suất An đi xe buýt: 0,24 + 0,14 = 0,38.',
            'Lỗi hay sai: Quên nhân với xác suất của nhánh đầu tiên (cộng thẳng 0,8 + 0,2 = 1,0).'
        ),
    ],
    'G11T14': [
        (
            'Mẫu số liệu ghép nhóm & Tính số trung bình cộng',
            'Khi dữ liệu được gom thành các nhóm [aᵢ; aᵢ₊₁) với tần số mᵢ (tổng cỡ mẫu n = m₁ + m₂ + ... + mₖ):\n'
            '• Giá trị đại diện của mỗi nhóm là TRUNG ĐIỂM lớp: cᵢ = (aᵢ + aᵢ₊₁) / 2.\n'
            '• Số trung bình cộng ước lượng: x̄ = (m₁c₁ + m₂c₂ + ... + mₖcₖ) / n.\n'
            'Lưu ý: Nếu các nhóm đầu bài là số nguyên rời rạc (ví dụ 1–5; 6–10), phải hiệu chỉnh về nửa khoảng liên tục [0,5; 5,5); [5,5; 10,5) trước khi tính trung vị/tứ phân vị!',
            'Ví dụ: Thời gian chạy (giây) của 20 học sinh: [10; 12) có 4 bạn; [12; 14) có 10 bạn; [14; 16) có 6 bạn. Tính thời gian trung bình.\n'
            'Bước 1: Tìm giá trị đại diện các nhóm: c₁ = 11; c₂ = 13; c₃ = 15.\n'
            'Bước 2: Tính tổng tích: 4×11 + 10×13 + 6×15 = 44 + 130 + 90 = 264.\n'
            'Bước 3: x̄ = 264 / 20 = 13,2 (giây).',
            'Lỗi hay sai: Chia cho số nhóm (3) thay vì chia cho tổng tần số n (20), hoặc lấy đầu mút trái aᵢ làm giá trị đại diện thay vì trung điểm lớp.'
        ),
        (
            'Tìm Trung vị (M_e) & Tứ phân vị (Q₁, Q₂, Q₃) của mẫu ghép nhóm',
            'Công thức nội suy tuyến tính chuẩn sách giáo khoa mới:\n'
            '• Trung vị M_e (cũng là Q₂): xác định nhóm [uₘ; uₘ₊₁) đầu tiên có tần số tích lũy ≥ n/2:\n'
            '  M_e = uₘ + [ (n/2 − C) / nₘ ] · (uₘ₊₁ − uₘ)\n'
            '  (trong đó C là tần số tích lũy của các nhóm TRƯỚC nhóm chứa M_e, nₘ là tần số của nhóm chứa M_e).\n'
            '• Tứ phân vị Q₁ thay n/2 bằng n/4; tứ phân vị Q₃ thay n/2 bằng 3n/4.',
            'Ví dụ: Thời gian chạy của 20 học sinh được chia theo các khoảng sau (đơn vị giây). [10; 12): 4; [12; 14): 10; [14; 16): 6. Tính trung vị M_e.\n'
            'Bước 1: Tính n/2 = 10. Tần số tích lũy: nhóm 1 là 4 (< 10); nhóm 2 là 4 + 10 = 14 (≥ 10) ⇒ M_e thuộc [12; 14).\n'
            'Bước 2: Xác định uₘ = 12, C = 4, nₘ = 10, độ rộng lớp = 14 − 12 = 2.\n'
            'Bước 3: M_e = 12 + [(10 − 4) / 10] × 2 = 12 + 1,2 = 13,2 (giây).',
            'Lỗi hay sai: Lấy nhầm C là tần số tích lũy CỦA CHÍNH nhóm chứa trung vị (14) thay vì các nhóm đứng TRƯỚC nó (4)!'
        ),
        (
            'Tìm Mốt (M₀) của mẫu số liệu ghép nhóm',
            'Nhóm chứa mốt là nhóm [uₘ; uₘ₊₁) có TẦN SỐ LỚN NHẤT nₘ.\n'
            '• Công thức ước lượng Mốt:\n'
            '  M₀ = uₘ + [ (nₘ − nₘ₋₁) / ((nₘ − nₘ₋₁) + (nₘ − nₘ₊₁)) ] · (uₘ₊₁ − uₘ).\n'
            '  (Quy ước: nếu nhóm chứa mốt là nhóm đầu thì nₘ₋₁ = 0; nếu là nhóm cuối thì nₘ₊₁ = 0).\n'
            'Ý nghĩa: Mốt luôn nằm trong nhóm có cột cao nhất và bị kéo lệch về phía cột kề cao hơn.',
            'Ví dụ: Thời gian chạy tính bằng giây. Có 4 bạn ở nhóm [10; 12), 10 bạn ở [12; 14) và 6 bạn ở [14; 16). Hãy ước lượng mốt M₀.\n'
            'Bước 1: Nhóm tần số lớn nhất là [12; 14) với nₘ = 10; hai nhóm kề có nₘ₋₁ = 4 và nₘ₊₁ = 6.\n'
            'Bước 2: Hiệu với nhóm trước: 10 − 4 = 6; hiệu với nhóm sau: 10 − 6 = 4.\n'
            'Bước 3: M₀ = 12 + [6 / (6 + 4)] × 2 = 12 + 1,2 = 13,2.',
            'Lỗi hay sai: Quên nhân với độ rộng lớp (uₘ₊₁ − uₘ), hoặc lấy mẫu số là nₘ₋₁ + nₘ₊₁ thay vì tổng hai hiệu.'
        ),
    ],
    'G11T15': [
        (
            'Quy tắc đạo hàm của Tích (u·v)′ và Thương (u/v)′',
            'Hai quy tắc không thể nhầm lẫn:\n'
            '• Đạo hàm của tích: (u·v)′ = u′v + uv′.\n'
            '• Đạo hàm của thương: (u/v)′ = (u′v − uv′) / v² (v ≠ 0).\n'
            '• Công thức tính NHANH cho hàm phân thức bậc nhất trên bậc nhất y = (ax + b)/(cx + d):\n'
            '  y′ = (ad − bc) / (cx + d)² (tích đường chéo chính trừ tích đường chéo phụ chia mẫu bình phương!).',
            'Ví dụ: Tính đạo hàm của y = (2x + 1)/(x − 3) và y = x²·eˣ.\n'
            'Bước 1: Dùng công thức nhanh cho phân thức (a=2, b=1, c=1, d=−3):\n'
            '  y′ = [2·(−3) − 1·1] / (x − 3)² = −7 / (x − 3)².\n'
            'Bước 2: Dùng quy tắc tích cho y = x²·eˣ: y′ = (x²)′·eˣ + x²·(eˣ)′ = 2x·eˣ + x²·eˣ = (x² + 2x)eˣ.',
            'Với tích, em lấy đạo hàm từng thừa số và giữ nguyên thừa số kia rồi cộng hai kết quả. Ta có (uv)′ = u′v + uv′. Với thương, tử số là u′v − uv′ và mẫu số là v², với v ≠ 0.'
        ),
        (
            'Đạo hàm hàm hợp — Quy tắc dây chuyền [f(u)]′ = f′(u)·u′',
            'Khi bên trong hàm cơ bản không phải chữ x đơn lẻ mà là một biểu thức u(x), ta đạo hàm lớp ngoài rồi NHÂN THÊM u′:\n'
            '• (uⁿ)′ = n·uⁿ⁻¹·u′;   (√u)′ = u′ / (2√u).\n'
            '• (sin u)′ = u′·cos u;   (cos u)′ = −u′·sin u.\n'
            '• (eᵘ)′ = u′·eᵘ;   (ln u)′ = u′ / u.\n'
            'Mẹo nhớ: "Bóc hành từ ngoài vào trong — mỗi lớp đều nhân thêm đạo hàm phần lõi bên trong".',
            'Ví dụ: Tính đạo hàm của y = (3x² − 1)⁴ và y = √(x² + 2x).\n'
            'Bước 1: Với y = (3x² − 1)⁴ (lõi u = 3x² − 1 ⇒ u′ = 6x): y′ = 4(3x² − 1)³ · 6x = 24x(3x² − 1)³.\n'
            'Bước 2: Với y = √(x² + 2x) (lõi u = x² + 2x ⇒ u′ = 2x + 2): y′ = (2x + 2) / [2√(x² + 2x)] = (x + 1) / √(x² + 2x).',
            'Lỗi hay sai: Quên nhân thêm u′ (lỗi phổ biến nhất THPT — ví dụ viết (sin 3x)′ = cos 3x thay vì 3 cos 3x!).'
        ),
        (
            'Đạo hàm hàm hợp nhiều lớp & Ứng dụng giải phương trình y′ = 0',
            'Với hàm hợp 2–3 lớp (ví dụ sin²(3x) = [sin(3x)]²), tách rõ từng lớp từ ngoài vào trong:\n'
            '• Lớp 1: mũ 2 → 2·sin(3x).\n'
            '• Lớp 2: sin(3x) → cos(3x).\n'
            '• Lớp 3: 3x → 3.\n'
            'Nhân tất cả lại: 6·sin(3x)·cos(3x) = 3·sin(6x).\n'
            'Kỹ năng thu gọn y′ thành tích/phân thức là bước đệm sống còn cho chuyên đề khảo sát hàm số lớp 12.',
            'Ví dụ: Tính đạo hàm của y = ln(x² + 1) và giải phương trình y′ = 0.\n'
            'Bước 1: Áp dụng (ln u)′ = u′/u với u = x² + 1 (luôn > 0): y′ = 2x / (x² + 1).\n'
            'Bước 2: Giải y′ = 0 ⇔ 2x / (x² + 1) = 0 ⇔ x = 0.',
            'Lỗi hay sai: Nhầm sin²(3x) với sin(9x²), hoặc quên rút gọn thừa số chung trước khi giải y′ = 0.'
        ),
    ],
    'G11T16': [
        (
            'Bất phương trình mũ — Quy tắc giữ chiều & đổi chiều theo cơ số',
            'Xét bất phương trình cơ bản a^(f(x)) > a^(g(x)) (hoặc ≥, <, ≤):\n'
            '• Nếu cơ số a > 1: GIỮ NGUYÊN CHIỀU ⇔ f(x) > g(x).\n'
            '• Nếu cơ số 0 < a < 1: ĐỔI CHIỀU ⇔ f(x) < g(x).\n'
            'Với a^(f(x)) > b:\n'
            '• Nếu b ≤ 0: luôn ĐÚNG với mọi x thuộc TXĐ (vì a^(f(x)) > 0).\n'
            '• Nếu b > 0: lấy log_a hai vế (nhớ đổi chiều nếu 0 < a < 1).',
            'Ví dụ: Giải bất phương trình (1/2)^(x² − 3x) ≥ 1/4.\n'
            'Bước 1: Đưa về cùng cơ số 1/2: 1/4 = (1/2)² ⇒ (1/2)^(x² − 3x) ≥ (1/2)².\n'
            'Bước 2: Vì cơ số 0 < 1/2 < 1 nên ĐỔI CHIỀU bất đẳng thức: x² − 3x ≤ 2 ⇔ x² − 3x − 2 ≤ 0.\n'
            'Bước 3: Nghiệm của x² − 3x − 2 = 0 là (3 ± √17)/2 ⇒ Tập nghiệm S = [(3 − √17)/2; (3 + √17)/2].',
            'Lỗi hay sai: Quên đổi chiều bất đẳng thức khi cơ số thuộc (0; 1) như 1/2, 1/3, 0,5, (√3 − 1).'
        ),
        (
            'Bất phương trình logarit — Đừng bao giờ quên điều kiện xác định!',
            'Quy trình 3 bước bất biến cho bất phương trình logarit:\n'
            '• Bước 1: Đặt ĐIỀU KIỆN XÁC ĐỊNH cho TẤT CẢ các biểu thức trong logarit (> 0).\n'
            '• Bước 2: Đưa về cùng cơ số a rồi bỏ logarit:\n'
            '  - Nếu a > 1: log_a(f(x)) > log_a(g(x)) ⇔ f(x) > g(x).\n'
            '  - Nếu 0 < a < 1: log_a(f(x)) > log_a(g(x)) ⇔ f(x) < g(x).\n'
            '• Bước 3: GIAO nghiệm giải được với điều kiện ở Bước 1.',
            'Ví dụ: Giải bất phương trình log_(1/3)(2x − 1) > −1.\n'
            'Bước 1: Điều kiện xác định: 2x − 1 > 0 ⇔ x > 1/2.\n'
            'Bước 2: Vì cơ số 0 < 1/3 < 1 nên ĐỔI CHIỀU: 2x − 1 < (1/3)⁻¹ = 3 ⇔ 2x < 4 ⇔ x < 2.\n'
            'Bước 3: Giao với điều kiện x > 1/2 ⇒ Tập nghiệm S = (1/2; 2).',
            'Lỗi hay sai: Giải ra x < 2 rồi kết luận luôn S = (−∞; 2) mà quên chặn dưới bởi điều kiện 2x − 1 > 0 (làm sai hẳn tập nghiệm!).'
        ),
        (
            'Bất phương trình mũ – logarit quy về bậc hai (đặt ẩn phụ)',
            'Khi gặp dạng A·a^(2x) + B·aˣ + C > 0 hoặc A·log_a²(x) + B·log_a(x) + C ≤ 0:\n'
            '• Đặt t = aˣ (điều kiện t > 0) hoặc t = log_a(x) (t ∈ R, kèm điều kiện x > 0).\n'
            '• Giải bất phương trình bậc hai theo t.\n'
            '• Trả lại biến x bằng bất phương trình mũ/logarit cơ bản.',
            'Ví dụ: Giải bất phương trình 4ˣ − 3·2ˣ + 2 ≤ 0.\n'
            'Bước 1: Đặt t = 2ˣ (t > 0). Vì 4ˣ = (2ˣ)² = t² nên bất phương trình thành t² − 3t + 2 ≤ 0.\n'
            'Bước 2: Giải theo t được 1 ≤ t ≤ 2 (thỏa t > 0).\n'
            'Bước 3: Trả lại biến x: 1 ≤ 2ˣ ≤ 2 ⇔ 2⁰ ≤ 2ˣ ≤ 2¹ ⇔ 0 ≤ x ≤ 1 (vì cơ số 2 > 1).',
            'Lỗi hay sai: Khi giải ra −1 ≤ t ≤ 2 với t = 2ˣ, quên kết hợp điều kiện t > 0 thành 0 < 2ˣ ≤ 2 (tức x ≤ 1).'
        ),
    ],
}

GRADE12_LESSONS = {
    'G12T01': [
        (
            'Định lí dấu đạo hàm & Quy trình xét tính đơn điệu',
            'Cho hàm số y = f(x) có đạo hàm trên khoảng K:\n'
            '• Nếu f′(x) > 0 ∀x ∈ K (hoặc f′(x) ≥ 0 và chỉ bằng 0 tại hữu hạn điểm) ⇒ hàm số ĐỒNG BIẾN trên K.\n'
            '• Nếu f′(x) < 0 ∀x ∈ K (hoặc f′(x) ≤ 0 và chỉ bằng 0 tại hữu hạn điểm) ⇒ hàm số NGHỊCH BIẾN trên K.\n'
            'Quy trình 4 bước lập bảng biến thiên:\n'
            '1) Tìm tập xác định D.\n'
            '2) Tính y′, giải y′ = 0 và tìm điểm y′ không xác định.\n'
            '3) Lập bảng xét dấu y′ (lưu ý: qua nghiệm BỘI LẺ đổi dấu, qua nghiệm BỘI CHẴN giữ nguyên dấu!).\n'
            '4) Kết luận các khoảng đồng biến, nghịch biến (KHÔNG dùng dấu ∪ để gộp 2 khoảng!).',
            'Ví dụ: Tìm các khoảng đơn điệu của hàm số y = x³ − 3x + 2.\n'
            'Bước 1: Tập xác định D = R. Tính y′ = 3x² − 3 = 3(x − 1)(x + 1).\n'
            'Bước 2: y′ = 0 ⇔ x = −1 hoặc x = 1.\n'
            'Bước 3: Xét dấu tam thức bậc hai (a = 3 > 0): y′ > 0 trên (−∞; −1) và (1; +∞); y′ < 0 trên (−1; 1).\n'
            'Kết luận: Hàm đồng biến trên (−∞; −1) và (1; +∞); nghịch biến trên (−1; 1).',
            'Lỗi hay sai: Viết "hàm đồng biến trên (−∞; −1) ∪ (1; +∞)" (SAI ký hiệu thi THPT! Phải dùng chữ "và" hoặc dấu chấm phẩy vì tính đơn điệu không tự bảo toàn qua điểm bị ngắt quãng).'
        ),
        (
            'Đọc tính đơn điệu từ bảng biến thiên và đồ thị y = f′(x)',
            'Phân biệt cực rõ đề bài đang cho đồ thị của f(x) hay đồ thị của ĐẠO HÀM f′(x):\n'
            '• Nếu cho đồ thị f(x): nhìn CHIỀU ĐI LÊN (đồng biến) / ĐI XUỐNG (nghịch biến).\n'
            '• Nếu cho đồ thị f′(x): KHÔNG nhìn chiều lên xuống mà nhìn VỊ TRÍ SO VỚI TRỤC HOÀNH Ox:\n'
            '  - Phần đồ thị f′(x) nằm PHÍA TRÊN trục Ox (f′(x) > 0) ⇒ f(x) đồng biến.\n'
            '  - Phần đồ thị f′(x) nằm PHÍA DƯỚI trục Ox (f′(x) < 0) ⇒ f(x) nghịch biến.',
            'Ví dụ: Cho đồ thị y = f′(x) cắt trục Ox tại x = −2 và x = 3, nằm dưới Ox khi x ∈ (−2; 3) và nằm trên Ox ngoài đoạn này. Tìm khoảng nghịch biến của f(x).\n'
            'Bước 1: Hàm số f(x) nghịch biến khi f′(x) < 0 (đồ thị f′(x) nằm phía dưới Ox).\n'
            'Bước 2: Dựa vào giả thiết, f′(x) < 0 trên (−2; 3) ⇒ f(x) nghịch biến trên (−2; 3).',
            'Lỗi hay sai: Nhìn thấy nhánh đồ thị f′(x) đang đi lên nhưng vẫn nằm dưới trục Ox liền kết luận f(x) đồng biến (sai! Miễn f′(x) < 0 thì f(x) vẫn đang giảm!).'
        ),
        (
            'Bài toán tham số m để hàm bậc 3 và phân thức đơn điệu trên R hoặc khoảng',
            'Hai công thức liên quan đến tham số m trong đề thi THPT:\n'
            '• Hàm bậc 3 y = ax³ + bx² + cx + d (a ≠ 0) ĐỒNG BIẾN trên R ⇔ y′ = 3ax² + 2bx + c ≥ 0 ∀x ∈ R ⇔ a > 0 và Δ′_(y′) = b² − 3ac ≤ 0.\n'
            '  (Nghịch biến trên R ⇔ a < 0 và b² − 3ac ≤ 0).\n'
            '• Với y = (ax + b)/(cx + d) và c ≠ 0, loại x = −d/c rồi xét từng khoảng xác định.\n• Đạo hàm có mẫu là một bình phương dương. Dấu của đạo hàm là dấu của ad − bc.\n• Nếu ad − bc dương, hàm đồng biến trên từng khoảng. Nếu âm, hàm nghịch biến trên từng khoảng. Nếu bằng 0, hàm có giá trị không đổi trên tập xác định.',
            'Ví dụ: Tìm m để hàm số y = (1/3)x³ − mx² + (m + 2)x − 1 đồng biến trên R.\n'
            'Bước 1: y′ = x² − 2mx + m + 2.\n'
            'Bước 2: Hệ số a = 1 > 0. Yêu cầu Δ′ ≤ 0 ⇔ (−m)² − 1·(m + 2) ≤ 0 ⇔ m² − m − 2 ≤ 0.\n'
            'Bước 3: Giải bất phương trình bậc hai: −1 ≤ m ≤ 2.',
            'Lỗi hay sai: Lấy dấu ≤ 0 cho ad − bc ở hàm phân thức bậc nhất trên bậc nhất (sai! Phải nghiêm ngặt ad − bc > 0 hoặc < 0), hoặc quên xét a = 0 khi hệ số bậc 3 chứa m.'
        ),
    ],
    'G12T02': [
        (
            'Cực đại, Cực tiểu & Phân biệt 3 khái niệm dễ nhầm',
            'Điểm x₀ thuộc TXĐ là điểm cực trị của hàm số nếu y′ ĐỔI DẤU khi đi qua x₀ (dù y′(x₀) = 0 hay không xác định):\n'
            '• y′ đổi từ (+) sang (−) ⇒ x₀ là điểm CỰC ĐẠI.\n'
            '• y′ đổi từ (−) sang (+) ⇒ x₀ là điểm CỰC TIỂU.\n'
            'Phân biệt CHÍNH XÁC 3 cụm từ trong câu hỏi trắc nghiệm:\n'
            '1) "Điểm cực đại CỦA HÀM SỐ": trả lời hoành độ x_CĐ.\n'
            '2) "Giá trị cực đại (Cực đại) của hàm số": trả lời tung độ y_CĐ = f(x_CĐ).\n'
            '3) "Điểm cực đại CỦA ĐỒ THỊ hàm số": trả lời tọa độ điểm M(x_CĐ; y_CĐ).',
            'Ví dụ: Tìm điểm cực trị và giá trị cực trị của y = x³ − 3x² + 2.\n'
            'Bước 1: y′ = 3x² − 6x = 3x(x − 2) = 0 ⇔ x = 0 hoặc x = 2.\n'
            'Bước 2: Bảng dấu y′: (+) trên (−∞; 0), (−) trên (0; 2), (+) trên (2; +∞).\n'
            'Bước 3: Qua x = 0 đạo hàm đổi (+) → (−) ⇒ điểm cực đại x = 0, giá trị cực đại y_CĐ = 2; qua x = 2 đổi (−) → (+) ⇒ điểm cực tiểu x = 2, y_CT = −2.',
            'Lỗi hay sai: Thấy y′(x₀) = 0 liền kết luận có cực trị (phản ví dụ: y = x³ có y′(0) = 0 nhưng y′ = 3x² ≥ 0 không đổi dấu nên KHÔNG có cực trị!), hoặc đọc nhầm giữa x_CĐ và y_CĐ.'
        ),
        (
            'Tìm GTLN (Max) và GTNN (Min) trên đoạn [a; b]',
            'Quy trình 3 bước vàng tìm Max, Min của hàm liên tục trên đoạn kín [a; b]:\n'
            '• Bước 1: Tính f′(x), giải f′(x) = 0 và CHỈ GIỮ LẠI các nghiệm x₁, x₂, ... nằm TRONG khoảng (a; b).\n'
            '• Bước 2: Tính giá trị hàm số tại các nghiệm giữ lại VÀ tại HAI ĐẦU MÚT f(a), f(b).\n'
            '• Bước 3: Số lớn nhất là Max, số nhỏ nhất là Min trên [a; b].\n'
            'Lưu ý: Cực đại là giá trị lớn nhất CỤC BỘ; trên đoạn [a; b], Max hoàn toàn có thể rơi vào đầu mút a hoặc b!',
            'Ví dụ: Tìm giá trị lớn nhất và giá trị nhỏ nhất của f(x) = x³ − 3x + 1 trên đoạn [0; 2].\n'
            'Bước 1: f′(x) = 3x² − 3 = 0 ⇔ x = 1 (nhận vì 1 ∈ [0; 2]) hoặc x = −1 (LOẠI vì −1 ∉ [0; 2]).\n'
            'Bước 2: Tính tại đầu mút và điểm dừng: f(0) = 1; f(1) = −1; f(2) = 8 − 6 + 1 = 3.\n'
            'Bước 3: Kết luận Min_[0;2] f(x) = −1 (tại x = 1); Max_[0;2] f(x) = 3 (tại x = 2).',
            'Lỗi hay sai: Quên loại nghiệm x = −1 nằm ngoài đoạn [0; 2] rồi tính luôn f(−1) = 3, hoặc quên tính f(a) và f(b) ở hai đầu mút.'
        ),
        (
            'GTLN – GTNN trên khoảng mở & Bằng phương pháp đổi biến',
            'Khi xét trên khoảng mở (a; b) hoặc nửa khoảng [a; +∞): PHẢI lập bảng biến thiên và tính giới hạn tại các đầu mút để biết hàm có đạt Max/Min hay chỉ có giới hạn chặn.\n'
            'Khi gặp hàm hợp (ví dụ y = sin²x − 2 sin x + 3): đặt ẩn phụ t = sin x với miền t ∈ [−1; 1] để quy về tìm Max/Min của hàm đa thức trên đoạn kín [−1; 1].',
            'Ví dụ: Tìm giá trị nhỏ nhất của f(x) = x + 4/x trên khoảng (0; +∞).\n'
            'Bước 1: f′(x) = 1 − 4/x² = 0 ⇔ x² = 4 ⇒ x = 2 (vì x > 0).\n'
            'Bước 2: Bảng biến thiên trên (0; +∞): f′ < 0 trên (0; 2) (giảm), f′ > 0 trên (2; +∞) (tăng).\n'
            'Bước 3: GTNN của f(x) trên (0; +∞) là f(2) = 2 + 4/2 = 4 (khớp bất đẳng thức Cauchy x + 4/x ≥ 2√4 = 4).',
            'Lỗi hay sai: Áp dụng quy trình 3 bước đoạn kín cho khoảng mở mà không kiểm tra giới hạn tại biên, dẫn đến kết luận nhầm hàm có Max dù lim = +∞.'
        ),
    ],
    'G12T03': [
        (
            'Đường tiệm cận đứng & Đường tiệm cận ngang',
            'Định nghĩa bằng giới hạn của đồ thị hàm số y = f(x):\n'
            '• Tiệm cận NGANG y = y₀: nếu lim_(x→+∞) f(x) = y₀ HOẶC lim_(x→−∞) f(x) = y₀ (đồ thị có tối đa 2 tiệm cận ngang).\n'
            '• Tiệm cận ĐỨNG x = x₀: nếu ít nhất một trong hai giới hạn một bên lim_(x→x₀⁺) f(x) hoặc lim_(x→x₀⁻) f(x) bằng ±∞.\n'
            'Mẹo nhanh cho hàm phân thức y = (ax + b)/(cx + d) (c ≠ 0, ad − bc ≠ 0):\n'
            '• Tiệm cận đứng: x = −d/c (nghiệm mẫu);   Tiệm cận ngang: y = a/c (tỉ số hai hệ số bậc nhất).',
            'Ví dụ: Tìm các đường tiệm cận của đồ thị y = (2x − 1) / (x + 3).\n'
            'Bước 1: Tập xác định D = R \\ {−3}. Nghiệm mẫu x = −3 không làm tử bằng 0 (tử = −7 ≠ 0) ⇒ Tiệm cận đứng x = −3.\n'
            'Bước 2: lim_(x→±∞) (2x − 1)/(x + 3) = 2/1 = 2 ⇒ Tiệm cận ngang y = 2.',
            'Đừng đếm nghiệm của mẫu để kết luận ngay số tiệm cận đứng. Rút gọn nhân tử chung rồi xét giới hạn tại từng điểm bị loại. Nếu giới hạn hữu hạn thì đồ thị chỉ bị khuyết tại đó.'
        ),
        (
            'Đường tiệm cận xiên y = ax + b (a ≠ 0) của hàm hữu tỉ',
            'Đường thẳng y = ax + b (a ≠ 0) là tiệm cận xiên của đồ thị y = f(x) khi lim_(x→+∞) [f(x) − (ax + b)] = 0 (hoặc khi x → −∞).\n'
            'Cách tìm NHANH NHẤT cho hàm bậc 2 trên bậc 1 y = (Ax² + Bx + C)/(Dx + E):\n'
            '• Chia đa thức tử cho mẫu để tách về dạng y = ax + b + r/(Dx + E).\n'
            '• Vì r/(Dx + E) → 0 khi x → ±∞ nên tiệm cận xiên chính là đường thẳng y = ax + b!\n'
            'Công thức tổng quát: a = lim_(x→±∞) f(x)/x và b = lim_(x→±∞) [f(x) − ax].',
            'Ví dụ: Tìm tiệm cận đứng và tiệm cận xiên của đồ thị y = (x² − 2x + 3) / (x − 1).\n'
            'Bước 1: Chia tử cho mẫu: x² − 2x + 3 = (x − 1)(x − 1) + 2 ⇒ y = x − 1 + 2/(x − 1).\n'
            'Bước 2: Nghiệm mẫu x = 1 làm phần dư 2 ≠ 0 ⇒ Tiệm cận đứng x = 1.\n'
            'Bước 3: Khi x → ±∞ thì 2/(x − 1) → 0 ⇒ Tiệm cận xiên là y = x − 1.',
            'Khi chia đa thức, kiểm tra dấu của phần dư. Xét riêng từng phía vô cực. Nếu đã có tiệm cận ngang tại +∞ thì không thể có thêm tiệm cận xiên ở cùng phía đó.'
        ),
        (
            'Nhận diện đồ thị 3 hàm số trọng tâm thi THPT',
            'Bí quyết đọc dấu hệ số cực nhanh từ hình vẽ đồ thị:\n'
            '1) Hàm bậc 3 (y = ax³ + bx² + cx + d):\n'
            '   • Nhánh phải cùng đi LÊN ⇒ a > 0; đi XUỐNG ⇒ a < 0.\n'
            '   • Giao trục Oy tại (0; d) ⇒ đọc ngay dấu của d.\n'
            '   • Hoành độ điểm uốn (tâm đối xứng) x_u = −b/(3a) ⇒ suy ra dấu b.\n'
            '2) Hàm phân thức bậc 1/bậc 1 (y = (ax + b)/(cx + d)):\n'
            '   • Đọc TCĐ x = −d/c, TCN y = a/c, giao Oy tại (0; b/d) và chiều đi lên/xuống (ad − bc > 0 hay < 0).\n'
            '3) Hàm bậc 2/bậc 1: nhận diện 1 TCĐ + 1 TCX và tâm đối xứng là giao điểm của TCĐ và TCX.',
            'Ví dụ: Đồ thị hàm y = ax³ + bx² + cx + d có nhánh phải đi lên, cắt Oy phía dưới trục Ox và có hai điểm cực trị với hoành độ dương (x₁ > 0, x₂ > 0). Xác định dấu a, d, b, c.\n'
            'Bước 1: Nhánh phải đi lên ⇒ a > 0. Cắt Oy dưới Ox ⇒ d < 0.\n'
            'Bước 2: y′ = 3ax² + 2bx + c có 2 nghiệm dương x₁, x₂ ⇒ Tổng −2b/(3a) > 0 ⇒ b < 0; Tích c/(3a) > 0 ⇒ c > 0.',
            'Lỗi hay sai: Nhìn nhánh trái thay vì nhánh phải cùng để xác định dấu hệ số a, hoặc quên dấu trừ trong định lí Vi-ét x₁ + x₂ = −2b/(3a).'
        ),
    ],
    'G12T04': [
        (
            'Sơ đồ 5 bước khảo sát và vẽ đồ thị hàm số chuẩn',
            'Mọi bài khảo sát hàm bậc 3, phân thức bậc 1/bậc 1 và bậc 2/bậc 1 đều đi theo 5 bước rõ ràng:\n'
            '1) Tập xác định D.\n'
            '2) Sự biến thiên: tính y′, giải y′ = 0, tìm giới hạn vô cực và các đường tiệm cận (nếu có).\n'
            '3) Bảng biến thiên đầy đủ (dấu y′, chiều mũi tên, cực trị, giới hạn).\n'
            '4) Điểm đặc biệt: giao trục Oy (x = 0), giao trục Ox (y = 0), tâm đối xứng.\n'
            '5) Vẽ đồ thị trơn đẹp, đi qua các điểm đặc biệt và bám sát các đường tiệm cận.',
            'Ví dụ: Cho hàm số y = (x + 1)/(x − 1). Xét chiều biến thiên, tìm các tiệm cận, tâm đối xứng và giao điểm của đồ thị với hai trục tọa độ.\n'
            'Bước 1: Tập xác định D = R \\ {1}. y′ = −2/(x − 1)² < 0 ∀x ≠ 1 ⇒ hàm nghịch biến trên (−∞; 1) và (1; +∞).\n'
            'Bước 2: Viết y = 1 + 2/(x − 1). Tiệm cận đứng x = 1 cắt tiệm cận ngang y = 1 tại tâm đối xứng I(1; 1).\n'
            'Bước 3: Cắt Oy tại (0; −1); cắt Ox tại (−1; 0). Lấy thêm điểm (2; 3) đối xứng với (0; −1) qua I để vẽ hai nhánh hypebol.',
            'Lỗi hay sai: Vẽ đồ thị cắt qua đường tiệm cận đứng, hoặc quên vẽ nét đứt cho đường tiệm cận xiên/ngang/đứng.'
        ),
        (
            'Mô hình hóa bài toán tối ưu hình học & thực tế bằng đạo hàm',
            'Quy trình 4 bước giải bài toán tối ưu thực tế (làm hộp tối đa thể tích, rào vườn diện tích lớn nhất, quãng đường nhanh nhất):\n'
            '• Bước 1: Chọn một biến độc lập x phù hợp và xác định MIỀN RÀNG BUỘC chặt chẽ của x (ví dụ độ dài > 0).\n'
            '• Bước 2: Biểu diễn đại lượng cần tối ưu thành hàm một biến f(x).\n'
            '• Bước 3: Tính f′(x), giải f′(x) = 0, lập bảng biến thiên trên miền ràng buộc.\n'
            '• Bước 4: Kết luận rõ ràng kèm ĐƠN VỊ và kiểm tra xem nghiệm có cần là SỐ NGUYÊN không.',
            'Ví dụ: Từ tấm bìa hình vuông cạnh 12 cm, cắt bỏ 4 hình vuông nhỏ cạnh x ở 4 góc rồi gập lên thành hộp không nắp. Tìm x để thể tích hộp lớn nhất.\n'
            'Bước 1: Điều kiện kích thước cạnh đáy 12 − 2x > 0 và x > 0 ⇒ 0 < x < 6.\n'
            'Bước 2: Thể tích V(x) = x(12 − 2x)² = 4x³ − 48x² + 144x.\n'
            'Bước 3: V′(x) = 12x² − 96x + 144 = 12(x − 2)(x − 6) = 0 ⇒ x = 2 (thỏa 0 < x < 6).\n'
            'Bước 4: BBT cho thấy V đạt cực đại tại x = 2 cm, khi đó V_max = 2·(8)² = 128 (cm³).',
            'Lỗi hay sai: Quên đặt điều kiện 12 − 2x > 0 (viết nhầm 12 − x > 0 vì quên bị cắt ở CẢ HAI ĐẦU cạnh!), hoặc lấy luôn nghiệm x = 6 làm thể tích bằng 0.'
        ),
        (
            'Bài toán tối ưu kinh tế (Doanh thu, Chi phí, Lợi nhuận) & Tối ưu biến nguyên',
            'Ba hàm kinh tế cơ bản khi sản xuất/bán x đơn vị sản phẩm:\n'
            '• Doanh thu R(x) = x · p(x) (số lượng × giá bán đơn vị).\n'
            '• Lợi nhuận P(x) = R(x) − C(x) (Doanh thu trừ Tổng chi phí).\n'
            '• Chi phí trung bình mỗi sản phẩm: C̄(x) = C(x) / x.\n'
            'Số sản phẩm phải là số nguyên. Nếu lợi nhuận tăng đến x = 7,75 rồi giảm trên phần còn lại của miền xét, chỉ cần so sánh 7 và 8 sản phẩm khi cả hai đều hợp lệ. Nếu hàm đổi chiều nhiều lần, hãy xét các số nguyên gần từng điểm đổi chiều và cả hai đầu miền.',
            'Ví dụ: Lợi nhuận khi bán x sản phẩm (x nguyên, 0 ≤ x ≤ 12) là P(x) = −2x² + 31x − 40 (triệu đồng). Tìm x để lợi nhuận lớn nhất.\n'
            'Bước 1: P′(x) = −4x + 31 = 0 khi x = 7,75. Đạo hàm dương ở bên trái và âm ở bên phải điểm này nên lợi nhuận tăng rồi giảm.\n'
            'Bước 2: Vì x phải là số nguyên nên kiểm tra 2 số nguyên kề 7,75 là x = 7 và x = 8:\n'
            '  P(7) = −2(49) + 217 − 40 = 79;   P(8) = −2(64) + 248 − 40 = 80.\n'
            'Bước 3: Vậy bán x = 8 sản phẩm cho lợi nhuận tối đa 80 triệu đồng.',
            'Lỗi hay sai: Trả lời x = 7,75 sản phẩm dù sản phẩm không thể chia lẻ, hoặc chỉ thử mỗi phần nguyên 7 mà quên kiểm tra 8.'
        ),
    ],
    'G12T05': [
        (
            'Hệ tọa độ Oxyz & Các phép toán vectơ trong không gian',
            'Trong không gian Oxyz (ba trục Ox, Oy, Oz đôi một vuông góc với vectơ đơn vị i⃗, j⃗, k⃗):\n'
            '• Tọa độ điểm M(x; y; z) ⇔ OM⃗ = x·i⃗ + y·j⃗ + z·k⃗.\n'
            '• Hình chiếu vuông góc của M(x; y; z) lên:\n'
            '  - Mặt phẳng (Oxy): (x; y; 0) (khuyết trục nào thì tọa độ đó bằng 0!).\n'
            '  - Trục Ox: (x; 0; 0); trục Oy: (0; y; 0); trục Oz: (0; 0; z).\n'
            '• Cho A(x_A; y_A; z_A), B(x_B; y_B; z_B): AB⃗ = (x_B − x_A; y_B − y_A; z_B − z_A);   AB = √[(x_B − x_A)² + (y_B − y_A)² + (z_B − z_A)²].',
            'Ví dụ: Cho A(1; −2; 3) và B(3; 2; 7). Tìm tọa độ AB⃗, độ dài AB và trung điểm I của AB.\n'
            'Bước 1: AB⃗ = (3 − 1; 2 − (−2); 7 − 3) = (2; 4; 4).\n'
            'Bước 2: AB = √(2² + 4² + 4²) = √(4 + 16 + 16) = √36 = 6.\n'
            'Bước 3: Trung điểm I = ((1+3)/2; (−2+2)/2; (3+7)/2) = (2; 0; 5).',
            'Lỗi hay sai: Nhầm hình chiếu của M(1; 2; 3) lên (Oxy) thành (0; 0; 3) (nhớ: nằm trên (Oxy) thì giữ x, y và cho z = 0 ⇒ (1; 2; 0)!).'
        ),
        (
            'Tích vô hướng, Góc & Điều kiện vuông góc trong Oxyz',
            'Với hai vectơ u⃗ = (x₁; y₁; z₁) và v⃗ = (x₂; y₂; z₂):\n'
            '• Tích vô hướng: u⃗·v⃗ = x₁x₂ + y₁y₂ + z₁z₂ (là MỘT SỐ THỰC).\n'
            '• Vuông góc: u⃗ ⊥ v⃗ ⇔ x₁x₂ + y₁y₂ + z₁z₂ = 0.\n'
            '• Góc giữa hai vectơ: cos(u⃗, v⃗) = (x₁x₂ + y₁y₂ + z₁z₂) / [√(x₁² + y₁² + z₁²)·√(x₂² + y₂² + z₂²)].',
            'Ví dụ: Cho u⃗ = (1; 2; −1) và v⃗ = (2; m; 4). Tìm m để u⃗ ⊥ v⃗.\n'
            'Bước 1: Điều kiện vuông góc: u⃗·v⃗ = 0.\n'
            'Bước 2: 1·2 + 2·m + (−1)·4 = 0 ⇔ 2 + 2m − 4 = 0 ⇔ 2m = 2 ⇔ m = 1.',
            'Lỗi hay sai: Quên thành phần thứ ba z₁z₂ khi nhân tích vô hướng, hoặc quên điều kiện độ dài mẫu số khác 0.'
        ),
        (
            'Tích có hướng [u⃗, v⃗] & Ứng dụng tính diện tích, thể tích',
            'Tích có hướng của u⃗ = (x₁; y₁; z₁) và v⃗ = (x₂; y₂; z₂) là MỘT VECTƠ vuông góc với cả u⃗ và v⃗:\n'
            '• [u⃗, v⃗] = (y₁z₂ − z₁y₂;  z₁x₂ − x₁z₂;  x₁y₂ − y₁x₂).\n'
            '  (Mẹo nhớ: che cột 1 tính định thức → che cột 2 tính rồi ĐỔI DẤU → che cột 3 tính).\n'
            'Ba ứng dụng của tích có hướng:\n'
            '1) Tìm VTPT của mặt phẳng chứa 2 vectơ không cùng phương: n⃗ = [u⃗, v⃗].\n'
            '2) Diện tích tam giác ABC: S_ABC = (1/2)|[AB⃗, AC⃗]|.\n'
            '3) Thể tích tứ diện ABCD: V_ABCD = (1/6)|[AB⃗, AC⃗]·AD⃗| (đồng phẳng ⇔ tích hỗn tạp = 0).',
            'Ví dụ: Cho A(1; 0; 0), B(0; 2; 0), C(0; 0; 2). Tính diện tích tam giác ABC.\n'
            'Bước 1: AB⃗ = (−1; 2; 0); AC⃗ = (−1; 0; 2).\n'
            'Bước 2: Tính tích có hướng: [AB⃗, AC⃗] = (2·2 − 0·0;  0·(−1) − (−1)·2;  (−1)·0 − 2·(−1)) = (4; 2; 2).\n'
            'Bước 3: S_ABC = (1/2)√(4² + 2² + 2²) = (1/2)√24 = √6.',
            'Lỗi hay sai: Quên đổi dấu ở tọa độ giữa (tung độ y) khi tính tích có hướng, hoặc quên nhân 1/2 khi tính diện tích tam giác (và 1/6 cho tứ diện).'
        ),
    ],
    'G12T06': [
        (
            'Phương trình tổng quát mặt phẳng & Vectơ pháp tuyến',
            'Mặt phẳng (P) đi qua M₀(x₀; y₀; z₀) và có vectơ pháp tuyến (VTPT) n⃗ = (A; B; C) ≠ 0⃗ có phương trình:\n'
            '• A(x − x₀) + B(y − y₀) + C(z − z₀) = 0 ⇔ Ax + By + Cz + D = 0.\n'
            'Mặt phẳng theo đoạn chắn: đi qua A(a; 0; 0), B(0; b; 0), C(0; 0; c) (a, b, c ≠ 0) có phương trình cực gọn:\n'
            '• x/a + y/b + z/c = 1.\n'
            'Các mặt phẳng tọa độ: (Oxy): z = 0; (Oyz): x = 0; (Oxz): y = 0.',
            'Ví dụ: Viết phương trình mặt phẳng (P) đi qua M(1; −2; 3) và vuông góc với đường thẳng AB với A(2; 0; 1), B(4; −1; 3).\n'
            'Bước 1: Vì (P) ⊥ AB nên chọn vectơ pháp tuyến n⃗ = AB⃗ = (2; −1; 2).\n'
            'Bước 2: Viết phương trình qua M(1; −2; 3): 2(x − 1) − 1(y + 2) + 2(z − 3) = 0.\n'
            'Bước 3: Rút gọn: 2x − y + 2z − 10 = 0.',
            'Lỗi hay sai: Đọc sai hệ số VTPT khi phương trình khuyết một ẩn (ví dụ 2x − 3z + 1 = 0 có VTPT là (2; 0; −3), KHÔNG phải (2; −3; 1)!).'
        ),
        (
            'Khoảng cách từ điểm đến mặt phẳng & Khoảng cách hai mặt phẳng song song',
            '• Khoảng cách từ điểm M(x₀; y₀; z₀) đến (P): Ax + By + Cz + D = 0 là:\n'
            '  d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²).\n'
            '• Khoảng cách giữa hai mặt phẳng SONG SONG (P): Ax + By + Cz + D₁ = 0 và (Q): Ax + By + Cz + D₂ = 0 (đã đưa về CÙNG hệ số A, B, C!):\n'
            '  d((P), (Q)) = |D₁ − D₂| / √(A² + B² + C²).',
            'Ví dụ: Tính khoảng cách từ điểm M(1; 2; −1) đến mặt phẳng (P): x + 2y − 2z + 4 = 0.\n'
            'Bước 1: Thay tọa độ M vào vế trái (P): |1 + 2(2) − 2(−1) + 4| = |1 + 4 + 2 + 4| = 11.\n'
            'Bước 2: Độ dài VTPT: √(1² + 2² + (−2)²) = √9 = 3.\n'
            'Bước 3: d(M, (P)) = 11/3.',
            'Lỗi hay sai: Dùng công thức |D₁ − D₂|/√(A²+B²+C²) khi hai mặt phẳng song song có VTPT tỉ lệ nhau (ví dụ x+y+z−1=0 và 2x+2y+2z−5=0) mà quên quy về CÙNG hệ số A, B, C trước!'
        ),
        (
            'Vị trí tương đối & Góc giữa hai mặt phẳng',
            'Cho (P₁): A₁x + B₁y + C₁z + D₁ = 0 (VTPT n₁⃗) và (P₂): A₂x + B₂y + C₂z + D₂ = 0 (VTPT n₂⃗):\n'
            '• Song song: n₁⃗ = k·n₂⃗ và D₁ ≠ k·D₂.   Trùng nhau: tỉ lệ cả 4 hệ số.\n'
            '• Vuông góc: (P₁) ⊥ (P₂) ⇔ n₁⃗·n₂⃗ = 0 ⇔ A₁A₂ + B₁B₂ + C₁C₂ = 0.\n'
            '• Góc φ giữa hai mặt phẳng (0° ≤ φ ≤ 90°):\n'
            '  cos φ = |n₁⃗·n₂⃗| / (|n₁⃗|·|n₂⃗|).',
            'Ví dụ: Tính góc giữa hai mặt phẳng (P): x + y − 1 = 0 và (Q): y + z + 2 = 0.\n'
            'Bước 1: Đọc vectơ pháp tuyến n_P⃗ = (1; 1; 0) và n_Q⃗ = (0; 1; 1).\n'
            'Bước 2: cos φ = |1·0 + 1·1 + 0·1| / [√(1² + 1² + 0²)·√(0² + 1² + 1²)] = 1 / (√2·√2) = 1/2.\n'
            'Bước 3: Suy ra góc φ = 60°.',
            'Lỗi hay sai: Quên dấu trị tuyệt đối ở tử khi tính cos φ (ra cos âm và góc tù 120° thay vì 60°).'
        ),
    ],
    'G12T07': [
        (
            'Phương trình đường thẳng trong không gian (Tham số & Chính tắc)',
            'Đường thẳng d đi qua M₀(x₀; y₀; z₀) và có vectơ chỉ phương (VTCP) u⃗ = (a; b; c) ≠ 0⃗:\n'
            '• Phương trình THAM SỐ (luôn viết được): x = x₀ + at; y = y₀ + bt; z = z₀ + ct (t ∈ R).\n'
            '• Phương trình CHÍNH TẮC (chỉ viết khi a, b, c đều khác 0): (x − x₀)/a = (y − y₀)/b = (z − z₀)/c.\n'
            'Mẹo tìm VTCP nhanh:\n'
            '• Qua A, B ⇒ u⃗ = AB⃗.   • Vuông góc (P) ⇒ u⃗ = n_P⃗.   • Là giao tuyến (P) ∩ (Q) ⇒ u⃗ = [n_P⃗, n_Q⃗].',
            'Ví dụ: Viết phương trình tham số và chính tắc của đường thẳng d qua A(1; −2; 3) và B(3; 0; −1).\n'
            'Bước 1: Tính vectơ chỉ phương u⃗ = AB⃗ = (2; 2; −4), rút gọn chọn u⃗ = (1; 1; −2).\n'
            'Bước 2 (Tham số): x = 1 + t; y = −2 + t; z = 3 − 2t (t ∈ R).\n'
            'Bước 3 (Chính tắc): (x − 1)/1 = (y + 2)/1 = (z − 3)/(−2).',
            'Lỗi hay sai: Đọc sai dấu điểm đi qua từ phương trình chính tắc (x + 2)/1 = (y − 1)/2 = z/3 (điểm qua là (−2; 1; 0), KHÔNG phải (2; −1; 0)!).'
        ),
        (
            'Vị trí tương đối & Góc trong không gian Oxyz',
            '• Vị trí 2 đường thẳng d₁ (qua M₁, VTCP u₁⃗) và d₂ (qua M₂, VTCP u₂⃗):\n'
            '  - Nếu [u₁⃗, u₂⃗] = 0⃗ (cùng phương): thử M₁ ∈ d₂ để phân biệt TRÙNG hay SONG SONG.\n'
            '  - Nếu [u₁⃗, u₂⃗] ≠ 0⃗: tính tích hỗn tạp [u₁⃗, u₂⃗]·M₁M₂⃗ — bằng 0 thì CẮT NHAU, khác 0 thì CHÉO NHAU.\n'
            '• Công thức GÓC (CHÚ Ý sin vs cos!):\n'
            '  - Góc giữa 2 đường thẳng: cos(d₁, d₂) = |u₁⃗·u₂⃗| / (|u₁⃗|·|u₂⃗|).\n'
            '  - Góc giữa ĐƯỜNG THẲNG và MẶT PHẲNG: SIN(d, (P)) = |u_d⃗·n_P⃗| / (|u_d⃗|·|n_P⃗|) (dùng SIN vì n_P⃗ vuông góc (P)!).',
            'Ví dụ: Tính góc giữa đường thẳng d có vectơ chỉ phương u⃗ = (1; 0; 1) và mặt phẳng (P): x + y − 2 = 0.\n'
            'Bước 1: Viết đủ ba biến, ta có 1x + 1y + 0z − 2 = 0. Lấy các hệ số của x, y, z được vectơ pháp tuyến n_P⃗ = (1; 1; 0). Số −2 là hằng số, không phải hệ số của z.\n'
            'Bước 2: Dùng công thức SIN: sin φ = |1·1 + 0·1 + 1·0| / (√2 · √2) = 1/2.\n'
            'Bước 3: Suy ra góc φ = 30°.',
            'Lỗi hay sai: Dùng COS thay cho SIN khi tính góc giữa đường thẳng và mặt phẳng (ra 60° thay vì 30°).'
        ),
        (
            'Phương trình mặt cầu & Tương giao đường thẳng – mặt phẳng – mặt cầu',
            '• Dạng chính tắc mặt cầu (S) tâm I(a; b; c), bán kính R > 0: (x − a)² + (y − b)² + (z − c)² = R².\n'
            '• Dạng khai triển: x² + y² + z² − 2ax − 2by − 2cz + d = 0 (tâm I(a; b; c); điều kiện a² + b² + c² − d > 0; R = √(a² + b² + c² − d)).\n'
            '• Mặt phẳng (P) cắt mặt cầu (S) theo đường tròn bán kính r khi d(I, (P)) < R; liên hệ Pythagore: R² = d² + r².\n'
            '• Giao điểm đường thẳng d và (S): thế x(t), y(t), z(t) vào phương trình (S) giải phương trình bậc hai theo t.',
            'Ví dụ: Cho mặt cầu (S): x² + y² + z² − 2x + 4y − 6z − 2 = 0. Tìm tâm I, bán kính R và kiểm tra mặt phẳng (P): x + 2y + 2z − 1 = 0 có cắt (S) không.\n'
            'Bước 1: Chia hệ số x, y, z cho (−2) được tâm I(1; −2; 3); d = −2.\n'
            'Bước 2: R = √(1² + (−2)² + 3² − (−2)) = √16 = 4.\n'
            'Bước 3: d(I, (P)) = |1 + 2(−2) + 2(3) − 1| / √(1² + 2² + 2²) = |2| / 3 = 2/3 < 4 ⇒ (P) cắt (S) theo đường tròn bán kính r = √(16 − 4/9) = 2√35 / 3.',
            'Lỗi hay sai: Quên chia cho (−2) khi tìm tâm từ dạng khai triển, hoặc viết R² + d² = r² thay vì R² = d² + r² (R là cạnh huyền lớn nhất!).'
        ),
    ],
    'G12T08': [
        (
            'Định nghĩa Nguyên hàm & Bảng nguyên hàm cơ bản',
            'Hàm F(x) là một nguyên hàm của f(x) trên khoảng K nếu F′(x) = f(x) ∀x ∈ K.\n'
            '• Họ tất cả nguyên hàm: ∫f(x)dx = F(x) + C (LUÔN có hằng số + C!).\n'
            'Bảng nguyên hàm cơ bản bắt buộc thuộc:\n'
            '• ∫k dx = kx + C;   ∫x^α dx = x^(α+1)/(α+1) + C (α ≠ −1);   ∫(1/x) dx = ln|x| + C.\n'
            '• ∫eˣ dx = eˣ + C;   ∫aˣ dx = aˣ / ln a + C.\n'
            '• ∫sin x dx = −cos x + C;   ∫cos x dx = sin x + C;   ∫(1/cos²x) dx = tan x + C;   ∫(1/sin²x) dx = −cot x + C.',
            'Ví dụ: Tìm họ nguyên hàm của f(x) = 3x² − 2/x + eˣ − sin x.\n'
            'Bước 1: Tính nguyên hàm từng số hạng:\n'
            '  ∫3x² dx = x³;   ∫(−2/x) dx = −2 ln|x|;   ∫eˣ dx = eˣ;   ∫(−sin x) dx = +cos x.\n'
            'Bước 2: Ghép lại và cộng hằng số C: F(x) = x³ − 2 ln|x| + eˣ + cos x + C.\n'
            'Bước 3 (Kiểm tra ngược bằng đạo hàm): F′(x) = 3x² − 2/x + eˣ − sin x, đúng bằng f(x).',
            'Lỗi hay sai: Quên dấu trị tuyệt đối trong ln|x|, nhầm dấu của ∫sin x dx = −cos x + C với đạo hàm, hoặc quên cộng hằng số + C.'
        ),
        (
            'Nguyên hàm mở rộng dạng f(ax + b) — Quy tắc chia thêm 1/a',
            'Nếu ∫f(x)dx = F(x) + C thì với a ≠ 0:\n'
            '• ∫f(ax + b)dx = (1/a) · F(ax + b) + C (khi đạo hàm nhân thêm a, nên khi lấy nguyên hàm phải CHIA CHO a!).\n'
            'Các mẫu hay thi nhất:\n'
            '• ∫(ax + b)^α dx = (1/a) · (ax + b)^(α+1)/(α+1) + C.\n'
            '• ∫e^(ax+b) dx = (1/a)·e^(ax+b) + C;   ∫1/(ax + b) dx = (1/a)·ln|ax + b| + C.\n'
            '• ∫sin(ax + b) dx = −(1/a)·cos(ax + b) + C;   ∫cos(ax + b) dx = (1/a)·sin(ax + b) + C.',
            'Ví dụ: Tìm nguyên hàm ∫[e^(2x − 1) + cos(3x)] dx.\n'
            'Bước 1: Với e^(2x − 1) có a = 2 ⇒ (1/2)e^(2x − 1).\n'
            'Bước 2: Với cos(3x) có a = 3 ⇒ (1/3)sin(3x).\n'
            'Bước 3: Kết quả: (1/2)e^(2x − 1) + (1/3)sin(3x) + C.',
            'Lỗi hay sai: Nhân thêm a thay vì chia cho a (viết ∫cos(3x)dx = 3 sin(3x) + C — hãy luôn thử đạo hàm ngược kết quả để bắt lỗi ngay!).'
        ),
        (
            'Tìm nguyên hàm thỏa mãn điều kiện ban đầu F(x₀) = y₀',
            'Để tìm một nguyên hàm CỤ THỂ F(x) biết F(x₀) = y₀:\n'
            '• Bước 1: Tìm họ nguyên hàm tổng quát F(x) = G(x) + C.\n'
            '• Bước 2: Thay x = x₀ vào F(x₀) = y₀ để giải tìm duy nhất hằng số C.\n'
            '• Bước 3: Viết biểu thức F(x) hoàn chỉnh và tính giá trị yêu cầu (ví dụ F(2)).\n'
            'Ứng dụng vật lý: Biết gia tốc a(t) → nguyên hàm ra vận tốc v(t); biết vận tốc v(t) → nguyên hàm ra quãng đường s(t).',
            'Ví dụ: Tìm nguyên hàm F(x) của f(x) = 2x + 1 thỏa mãn F(1) = 5, rồi tính F(3).\n'
            'Bước 1: F(x) = ∫(2x + 1)dx = x² + x + C.\n'
            'Bước 2: Từ F(1) = 5 ⇒ 1² + 1 + C = 5 ⇒ C = 3 ⇒ F(x) = x² + x + 3.\n'
            'Bước 3: F(3) = 3² + 3 + 3 = 15.',
            'Lỗi hay sai: Quên điều kiện miền xác định (ví dụ nếu f(x) = 1/x và biết F(−1) = 2 thì hằng số C chỉ dùng cho nhánh x < 0, không tự áp cho nhánh x > 0!).'
        ),
    ],
    'G12T09': [
        (
            'Định nghĩa Tích phân xác định & Công thức Newton–Leibniz',
            'Nếu f(x) liên tục trên [a; b] và F(x) là một nguyên hàm của f(x) trên [a; b] thì:\n'
            '• ∫_a^b f(x)dx = F(b) − F(a) = [F(x)]|_a^b (CẬN TRÊN trừ CẬN DƯỚI).\n'
            'Lưu ý bản chất:\n'
            '• Tích phân xác định là MỘT CON SỐ THỰC cụ thể (KHÔNG có + C ở đáp số!).\n'
            '• Tích phân chỉ phụ thuộc vào hàm f và hai cận a, b, KHÔNG phụ thuộc tên biến: ∫_a^b f(x)dx = ∫_a^b f(t)dt.\n'
            '• Tích phân đại số có thể dương, bằng 0 hoặc ÂM (tùy dấu của f(x) trên [a; b]).',
            'Ví dụ: Tính tích phân I = ∫_0^2 (3x² − 2x + 1)dx.\n'
            'Bước 1: Tìm một nguyên hàm: F(x) = x³ − x² + x.\n'
            'Bước 2: Tính tại cận trên x = 2: F(2) = 8 − 4 + 2 = 6; tại cận dưới x = 0: F(0) = 0.\n'
            'Bước 3: I = F(2) − F(0) = 6 − 0 = 6.',
            'Lỗi hay sai: Tính ngược F(a) − F(b) (cận dưới trừ cận trên), hoặc khi thay cận dưới x = 0 cho hàm eˣ hay cos x liền tưởng F(0) = 0 (thực tế e⁰ = 1 và cos 0 = 1!).'
        ),
        (
            'Các tính chất cốt lõi của Tích phân & Tách cận',
            'Năm tính chất dùng liên tục trong đề thi:\n'
            '1) Đổi cận thì ĐỔI DẤU: ∫_a^b f(x)dx = −∫_b^a f(x)dx;   ∫_a^a f(x)dx = 0.\n'
            '2) Tính tuyến tính: ∫_a^b [k·f(x) ± m·g(x)]dx = k∫_a^b f(x)dx ± m∫_a^b g(x)dx.\n'
            '3) Tính chất CHÈN CẬN: ∫_a^b f(x)dx = ∫_a^c f(x)dx + ∫_c^b f(x)dx.\n'
            '4) Khử dấu trị tuyệt đối ∫_a^b |f(x)|dx: giải f(x) = 0 tìm nghiệm c ∈ (a; b), tách tích phân tại c để phá dấu trị tuyệt đối trên từng đoạn con.',
            'Ví dụ: Tính I = ∫_0^3 |x − 1|dx.\n'
            'Bước 1: Giải x − 1 = 0 ⇒ x = 1 ∈ (0; 3). Tách cận tại 1.\n'
            'Bước 2: Trên [0; 1], x − 1 ≤ 0 nên |x − 1| = 1 − x; trên [1; 3], x − 1 ≥ 0 nên |x − 1| = x − 1.\n'
            'Bước 3: I = ∫_0^1 (1 − x)dx + ∫_1^3 (x − 1)dx = [x − x²/2]|_0^1 + [x²/2 − x]|_1^3 = 1/2 + (3/2 − (−1/2)) = 1/2 + 2 = 5/2.',
            'Trên đoạn từ 0 đến 1, đồ thị nằm dưới trục hoành. Nếu tính tích phân trước rồi lấy trị tuyệt đối, phần này bị trừ đi. Tách tại x = 1 và cộng hai diện tích, em được 1/2 + 2 = 5/2.'
        ),
        (
            'Ý nghĩa vật lý của Tích phân (Quãng đường từ vận tốc)',
            'Liên hệ giữa vận tốc v(t) và chuyển động trên khoảng thời gian [t₁; t₂]:\n'
            '• Độ dịch chuyển: Δs = s(t₂) − s(t₁) = ∫_(t₁)^(t₂) v(t)dt.\n'
            '• Tổng quãng đường đi được (kể cả khi đổi chiều): S = ∫_(t₁)^(t₂) |v(t)|dt.\n'
            '• Nếu vật chuyển động theo một chiều (v(t) ≥ 0 trên [t₁; t₂]) thì Quãng đường = ∫_(t₁)^(t₂) v(t)dt.',
            'Ví dụ: Một ô tô đang chạy vận tốc 15 m/s thì tăng tốc với vận tốc v(t) = 15 + 2t (m/s). Tính quãng đường xe đi được trong 5 giây đầu tăng tốc.\n'
            'Bước 1: Vì v(t) = 15 + 2t > 0 trên [0; 5] nên quãng đường S = ∫_0^5 (15 + 2t)dt.\n'
            'Bước 2: Tính nguyên hàm [15t + t²]|_0^5 = (15·5 + 25) − 0 = 100 (m).',
            'Em kiểm tra lại bằng vận tốc trung bình. Xe tăng tốc đều từ 15 m/s đến 15 + 2 × 5 = 25 m/s. Vận tốc trung bình là (15 + 25) : 2 = 20 m/s. Trong 5 giây, xe đi được 20 × 5 = 100 m. Nếu vận tốc đổi dấu, em cần tách khoảng ở chỗ đổi dấu để tính tích phân của |v(t)|.'
        ),
    ],
    'G12T10': [
        (
            'Ứng dụng Tích phân tính Diện tích hình phẳng',
            '• Diện tích hình phẳng giới hạn bởi đồ thị y = f(x), trục hoành Ox (y = 0) và hai đường thẳng x = a, x = b:\n'
            '  S = ∫_a^b |f(x)|dx.\n'
            '• Diện tích hình phẳng giới hạn bởi HAI đồ thị y = f(x), y = g(x) và x = a, x = b:\n'
            '  S = ∫_a^b |f(x) − g(x)|dx.\n'
            'Khi miền được giới hạn bởi hai đồ thị, giải f(x) = g(x) để tìm hoành độ các giao điểm. Trong đoạn cần tính, tách ở những điểm mà f(x) − g(x) đổi dấu. Trên mỗi đoạn nhỏ, lấy hàm ở trên trừ hàm ở dưới rồi tính tích phân.',
            'Ví dụ: Tính diện tích hình phẳng giới hạn bởi parabol y = x² và đường thẳng y = 2x.\n'
            'Bước 1: Giải phương trình hoành độ giao điểm: x² = 2x ⇔ x(x − 2) = 0 ⇔ x = 0 hoặc x = 2.\n'
            'Bước 2: Trên [0; 2], ta có 2x ≥ x² nên |2x − x²| = 2x − x².\n'
            'Bước 3: S = ∫_0^2 (2x − x²)dx = [x² − x³/3]|_0^2 = (4 − 8/3) − 0 = 4/3.',
            'Lỗi hay sai: Quên dấu trị tuyệt đối nên ra diện tích âm, hoặc quên giải giao điểm để tìm cận.'
        ),
        (
            'Thể tích vật thể có thiết diện S(x) & Thể tích khối tròn xoay quanh Ox',
            '• Thể tích vật thể giới hạn bởi hai mặt phẳng x = a, x = b có diện tích thiết diện cắt vuông góc trục Ox là S(x):\n'
            '  V = ∫_a^b S(x)dx (KHÔNG có π vì S(x) đã là diện tích thiết diện!).\n'
            '• Thể tích KHỐI TRÒN XOAY tạo thành khi quay hình phẳng giới hạn bởi y = f(x), Ox, x = a, x = b quanh trục Ox:\n'
            '  V = π · ∫_a^b [f(x)]² dx (NHỚ HỆ SỐ π và BÌNH PHƯƠNG f(x)!).',
            'Ví dụ: Tính thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = √x, Ox, x = 0, x = 4 quanh trục Ox.\n'
            'Bước 1: Áp dụng công thức V = π ∫_0^4 (√x)² dx = π ∫_0^4 x dx.\n'
            'Bước 2: Tính tích phân: V = π · [x²/2]|_0^4 = π · (16/2 − 0) = 8π.',
            'Lỗi hay sai: Quên nhân π hoặc quên bình phương f(x) trong công thức khối tròn xoay; ngược lại, lại nhân thêm π vào công thức thiết diện tổng quát V = ∫S(x)dx!'
        ),
        (
            'Thể tích hình phẳng giữa hai đường quay quanh Ox & Bài toán thực tế',
            'Khi quay miền giới hạn bởi HAI đường y = f(x) và y = g(x) (cùng phía với Ox, với |f(x)| ≥ |g(x)| trên [a; b]) quanh trục Ox:\n'
            '• V = π · ∫_a^b | [f(x)]² − [g(x)]² | dx (hiệu hai bình phương — KHÔNG phải π∫[f(x) − g(x)]² dx!).\n'
            'Ứng dụng thực tế: Tính thể tích thùng rượu, bình hoa, mái vòm, cốc nước bằng cách đặt hệ trục Oxy thích hợp rồi tìm phương trình đường sinh y = f(x).',
            'Ví dụ: Quay miền giới hạn bởi y = x² và y = x trên [0; 1] quanh trục Ox. Tính thể tích tạo thành.\n'
            'Bước 1: Trên [0; 1], đường y = x nằm phía trên y = x² (x ≥ x² ≥ 0).\n'
            'Bước 2: V = π ∫_0^1 [x² − (x²)²] dx = π ∫_0^1 (x² − x⁴)dx.\n'
            'Bước 3: V = π · [x³/3 − x⁵/5]|_0^1 = π · (1/3 − 1/5) = 2π/15.',
            'Lỗi hay sai: Viết nhầm V = π ∫_0^1 (x − x²)² dx (sai bản chất hình học! Thể tích vành khăn là π(R² − r²), không phải π(R − r)²!).'
        ),
    ],
    'G12T11': [
        (
            'Khoảng biến thiên (R) và Khoảng tứ phân vị (Δ_Q) của mẫu ghép nhóm',
            'Xét mẫu số liệu ghép nhóm gồm k nhóm từ [u₁; u₂) đến [uₖ; uₖ₊₁) (với tần số nhóm đầu và nhóm cuối khác 0):\n'
            '• Khoảng biến thiên: R = u_(k+1) − u₁ (hiệu đầu mút phải nhóm cuối và đầu mút trái nhóm đầu).\n'
            '• Khoảng tứ phân vị: Δ_Q = Q₃ − Q₁ (trong đó Q₁, Q₃ tính theo công thức nội suy lớp ghép nhóm từ lớp 11).\n'
            'Ý nghĩa: R dễ bị ảnh hưởng bởi giá trị ngoại lệ; còn Δ_Q đo độ phân tán của 50% dữ liệu ở giữa nên ổn định và tin cậy hơn.',
            'Ví dụ: Thời gian hoàn thành bài (phút) của 20 học sinh: [10; 15): 4; [15; 20): 6; [20; 25): 6; [25; 30): 4. Tính khoảng biến thiên R và khoảng tứ phân vị Δ_Q.\n'
            'Bước 1: Khoảng biến thiên R = 30 − 10 = 20 (phút).\n'
            'Bước 2: Vị trí n/4 = 5 thuộc nhóm [15; 20) vì nhóm đầu chỉ có 4 bạn. Q₁ = 15 + [(5 − 4)/6] × 5 = 95/6 phút.\n'
            'Bước 3: Vị trí 3n/4 = 15 thuộc nhóm [20; 25) vì hai nhóm trước có 10 bạn và nhóm này có 6 bạn. Q₃ = 20 + [(15 − 10)/6] × 5 = 145/6 phút.\n'
            'Kết luận: Giữ nguyên phân số đến phép trừ cuối cùng. Δ_Q = Q₃ − Q₁ = (145 − 95)/6 = 25/3 ≈ 8,33 phút.',
            'Với R, lấy hai đầu ngoài cùng là 30 và 10. Với Q₁, Q₃, đếm xem có bao nhiêu bạn ở các nhóm trước. Nếu vị trí cần tìm đúng vào cuối một nhóm, em đã đi hết nhóm đó. Ví dụ, nhóm đầu từ 10 đến dưới 15 phút có 4 bạn. Ở vị trí thứ 4, công thức cho 10 + (4 − 0) : 4 × 5 = 15 phút. Đây là mốc ước lượng từ bảng, em chưa biết thời gian chính xác của từng bạn.'
        ),
        (
            'Phương sai (s²) và Độ lệch chuẩn (s) của mẫu ghép nhóm',
            'Gọi cᵢ là giá trị đại diện (trung điểm lớp) và mᵢ là tần số của nhóm thứ i (tổng n = ∑mᵢ), trung bình x̄ = (1/n)∑mᵢcᵢ:\n'
            '• Công thức định nghĩa phương sai: s² = (1/n) · ∑ mᵢ(cᵢ − x̄)².\n'
            '• Công thức tính NHANH (ít sai số làm tròn): s² = [ (1/n) · ∑ mᵢcᵢ² ] − x̄².\n'
            '• Độ lệch chuẩn: s = √(s²).\n'
            'Chú ý đơn vị: Phương sai mang bình phương đơn vị gốc (ví dụ giây²), còn độ lệch chuẩn cùng đơn vị với dữ liệu gốc (giây).',
            'Ví dụ: Cho 8 lần đo (giây): [0; 2): 2 lần; [2; 4): 4 lần; [4; 6): 2 lần. Tính phương sai và độ lệch chuẩn.\n'
            'Bước 1: Giá trị đại diện c₁ = 1, c₂ = 3, c₃ = 5; tổng n = 8.\n'
            'Bước 2: Trung bình x̄ = (2·1 + 4·3 + 2·5) / 8 = 24 / 8 = 3 (giây).\n'
            'Bước 3: Phương sai s² = [2(1 − 3)² + 4(3 − 3)² + 2(5 − 3)²] / 8 = (8 + 0 + 8) / 8 = 2 (giây²) ⇒ Độ lệch chuẩn s = √2 ≈ 1,41 (giây).',
            'Lỗi hay sai: Quên nhân với tần số mᵢ của từng nhóm khi cộng các bình phương độ lệch, hoặc quên lấy căn bậc hai khi đề hỏi độ lệch chuẩn.'
        ),
        (
            'So sánh độ ổn định/đồng đều giữa hai mẫu số liệu thực tế',
            'Khi so sánh hai dây chuyền máy, hai lớp học hoặc hai danh mục đầu tư:\n'
            '• So sánh mức trung bình (x̄) để biết bên nào có giá trị trung bình cao hơn.\n'
            '• So sánh ĐỘ LỆCH CHUẨN (s) hoặc KHOẢNG TỨ PHÂN VỊ (Δ_Q) để kết luận độ ổn định: s CÀNG NHỎ thì dữ liệu càng tập trung quanh trung bình ⇒ CÀNG ỔN ĐỊNH / ĐỒNG ĐỀU (ít rủi ro hơn).',
            'Ví dụ: Hai máy đóng gói có cùng thời gian trung bình 3 giây; máy A có s_A = √2 ≈ 1,41 giây, máy B có s_B = √3 ≈ 1,73 giây. Chọn máy ổn định hơn.\n'
            'Bước 1: Hai máy có cùng trung bình x̄ = 3 giây.\n'
            'Bước 2: Vì s_A < s_B (1,41 < 1,73) nên máy A có độ phân tán nhỏ hơn.\n'
            'Kết luận: Máy A hoạt động ổn định, đồng đều hơn máy B.',
            'Lỗi hay sai: Thấy độ lệch chuẩn lớn hơn liền kết luận máy đó "tốt hơn" (ngược! Độ lệch chuẩn lớn nghĩa là dao động mạnh, kém ổn định hơn).'
        ),
    ],
    'G12T12': [
        (
            'Xác suất có điều kiện P(A|B) & Công thức nhân tổng quát',
            'Xác suất của biến cố A KHI BIẾT biến cố B đã xảy ra (với P(B) > 0):\n'
            '• P(A|B) = P(A ∩ B) / P(B) = n(A ∩ B) / n(B).\n'
            'Bản chất trực giác: Khi biết B đã xảy ra, không gian mẫu thu hẹp lại chỉ còn trong B (mẫu số đổi thành P(B) hoặc n(B)!).\n'
            '• Công thức NHÂN xác suất tổng quát (dùng cho cả biến cố KHÔNG độc lập): P(A ∩ B) = P(B)·P(A|B) = P(A)·P(B|A).',
            'Ví dụ: Một hộp có 6 bi đỏ và 4 bi xanh. Rút lần lượt 2 bi KHÔNG hoàn lại. Tính xác suất bi thứ hai đỏ biết bi thứ nhất đã rút ra màu đỏ.\n'
            'Bước 1: Biết bi thứ nhất là bi đỏ (biến cố B đã xảy ra) ⇒ trong hộp còn lại 5 bi đỏ và 4 bi xanh (tổng 9 bi).\n'
            'Bước 2: Xác suất bi thứ hai đỏ trong điều kiện đó: P(A|B) = 5/9.\n'
            'Bước 3: Suy ra xác suất cả 2 bi đều đỏ: P(A ∩ B) = (6/10) × (5/9) = 1/3.',
            'Lỗi hay sai: Nhầm P(A|B) với P(B|A) (hai số này hoàn toàn khác nhau — ví dụ P(bị bệnh | xét nghiệm dương tính) khác hẳn P(xét nghiệm dương tính | bị bệnh)!).'
        ),
        (
            'Công thức Xác suất toàn phần',
            'Chia sản phẩm thành hai nhóm theo nơi sản xuất. Gọi B là nhóm từ xưởng I và B̄ là nhóm từ xưởng II. Muốn tìm xác suất A là sản phẩm bị lỗi, cộng xác suất nhận được sản phẩm lỗi từ từng xưởng.\n'
            '• P(A) = P(B)·P(A|B) + P(B̄)·P(A|B̄).\n'
            'Trên sơ đồ cây, tách hai xưởng ở tầng đầu. Từ mỗi xưởng, vẽ một nhánh lỗi và một nhánh đạt. Nhân dọc theo từng đường đi đến sản phẩm lỗi, rồi cộng hai kết quả.',
            'Ví dụ: Phân xưởng I sản xuất 60% sản phẩm với tỉ lệ lỗi 2%; phân xưởng II sản xuất 40% sản phẩm với tỉ lệ lỗi 3%. Lấy ngẫu nhiên 1 sản phẩm, tính xác suất nó bị lỗi.\n'
            'Bước 1: Đặt B = "do xưởng I làm" ⇒ P(B) = 0,6; P(B̄) = 0,4. Đặt A = "sản phẩm bị lỗi" ⇒ P(A|B) = 0,02; P(A|B̄) = 0,03.\n'
            'Bước 2: Áp dụng công thức xác suất toàn phần:\n'
            '  P(A) = 0,6 × 0,02 + 0,4 × 0,03 = 0,012 + 0,012 = 0,024 (tức 2,4%).\nNếu có 1 000 sản phẩm đúng theo các tỉ lệ trên, xưởng I có 600 × 2% = 12 sản phẩm lỗi. Xưởng II có 400 × 3% = 12 sản phẩm lỗi. Tính chung là 24 trong 1 000 sản phẩm.',
            'Lỗi hay sai: Cộng thẳng 2% + 3% = 5% hoặc lấy trung bình cộng (2% + 3%)/2 = 2,5% mà quên trọng số 60% và 40% của hai phân xưởng!'
        ),
        (
            'Công thức Bayes — Đảo ngược điều kiện từ kết quả quan sát',
            'Công thức Bayes giúp trả lời câu hỏi NGƯỢC: "Đã thấy kết quả A xảy ra, vậy xác suất nguyên nhân đến từ nhóm B là bao nhiêu?"\n'
            '• P(B|A) = [ P(B) · P(A|B) ] / P(A) = [ P(B)·P(A|B) ] / [ P(B)·P(A|B) + P(B̄)·P(A|B̄) ].\n'
            'Vì đã biết A xảy ra, ta chỉ xét những trường hợp thuộc A. Mẫu số là xác suất của cả nhóm A và phải lớn hơn 0. Tử số là xác suất vừa thuộc A vừa thuộc nhóm cần tìm.',
            'Ví dụ: Xưởng I làm 60% sản phẩm, xưởng II làm 40%. Tỉ lệ lỗi tương ứng là 2% và 3%. Chọn ngẫu nhiên một sản phẩm và thấy nó bị lỗi. Xác suất sản phẩm này đến từ xưởng II là bao nhiêu?\n'
            'Bước 1: Gọi A là biến cố sản phẩm bị lỗi, B là biến cố sản phẩm do xưởng I làm. Xưởng II ứng với B̄. Tính từ cả hai xưởng, P(A) = 0,6 × 0,02 + 0,4 × 0,03 = 0,024.\n'
            'Bước 2: Nhánh từ xưởng II bị lỗi: P(B̄)·P(A|B̄) = 0,4 × 0,03 = 0,012.\n'
            'Bước 3: P(B̄|A) = 0,012 / 0,024 = 0,5 (50%). Hình dung 24 sản phẩm lỗi ở ví dụ trước. Trong đó có 12 sản phẩm từ xưởng II, tức 12/24 = 1/2.',
            'Lỗi hay sai: Lấy luôn P(A|B̄) = 0,03 làm đáp số cho P(B̄|A), hoặc chia nhầm mẫu số cho P(B̄) thay vì P(A).'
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
    """High-clarity, labeled THPT Math SVGs for key visual topics in Grades 10, 11, and 12."""
    if uid == 'G10T03':
        # Parabola y = ax^2 + bx + c: vertex I, axis of symmetry, a > 0 vs a < 0
        body = (
            # Left graph: a > 0
            '<line x1="65" y1="290" x2="365" y2="290" stroke="#1d4436" stroke-width="2"/>'
            '<line x1="125" y1="360" x2="125" y2="85" stroke="#1d4436" stroke-width="2"/>'
            '<text x="358" y="310" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">x</text>'
            '<text x="108" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">y</text>'
            '<path d="M 110 115 Q 225 495 340 115" fill="none" stroke="#2f664b" stroke-width="4"/>'
            '<line x1="225" y1="90" x2="225" y2="355" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="7 5"/>'
            '<circle cx="225" cy="305" r="7" fill="#c85a32"/>'
            '<text x="236" y="328" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">Đỉnh I(−b/2a; −Δ/4a)</text>'
            '<text x="234" y="112" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">Trục x = −b/2a</text>'
            '<text x="85" y="388" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">a &gt; 0: bề lõm lên (I là GTNN)</text>'
            # Right card: a < 0 + summary
            '<rect x="435" y="90" width="325" height="295" rx="16" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<path d="M 485 230 Q 598 40 710 230" fill="none" stroke="#c85a32" stroke-width="4"/>'
            '<line x1="598" y1="115" x2="598" y2="240" stroke="#2f664b" stroke-width="2" stroke-dasharray="6 5"/>'
            '<circle cx="598" cy="135" r="7" fill="#1d4436"/>'
            '<text x="612" y="138" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">Đỉnh I (GTLN)</text>'
            '<text x="462" y="266" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">a &lt; 0: bề lõm quay xuống</text>'
            '<text x="462" y="302" font-family="Arial,sans-serif" font-size="17" fill="#1d4436">• Hoành độ đỉnh: x_I = −b / (2a)</text>'
            '<text x="462" y="332" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• Dạng đỉnh: y = a(x − x_I)² + y_I</text>'
            '<text x="462" y="362" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• Đổi chiều biến thiên tại x = x_I</text>'
            '<rect x="70" y="408" width="660" height="42" rx="12" fill="#1d4436"/>'
            '<text x="118" y="435" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">Parabol y = ax² + bx + c: kiểm tra dấu a trước khi kết luận tăng/giảm!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G10T06':
        # Vectors: triangle rule, parallelogram rule, dot product
        body = (
            # Left: Triangle rule AB + BC = AC
            '<rect x="45" y="72" width="340" height="295" rx="14" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="68" y="104" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Quy tắc 3 điểm &amp; Hình bình hành</text>'
            '<line x1="90" y1="305" x2="255" y2="305" stroke="#2f664b" stroke-width="4"/>'
            '<polygon points="255,305 241,297 241,313" fill="#2f664b"/>'
            '<line x1="255" y1="305" x2="335" y2="165" stroke="#2f664b" stroke-width="4"/>'
            '<polygon points="335,165 322,174 335,182" fill="#2f664b"/>'
            '<line x1="90" y1="305" x2="335" y2="165" stroke="#c85a32" stroke-width="4.5"/>'
            '<polygon points="335,165 318,166 326,180" fill="#c85a32"/>'
            '<line x1="90" y1="305" x2="170" y2="165" stroke="#2f664b" stroke-width="2" stroke-dasharray="6 5"/>'
            '<line x1="170" y1="165" x2="335" y2="165" stroke="#2f664b" stroke-width="2" stroke-dasharray="6 5"/>'
            '<text x="72" y="325" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">A</text>'
            '<text x="262" y="325" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">B</text>'
            '<text x="342" y="160" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">C</text>'
            '<text x="155" y="155" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">D</text>'
            '<text x="95" y="352" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">AB⃗ + BC⃗ = AC⃗   |   AB⃗ + AD⃗ = AC⃗</text>'
            # Right: Dot product & coordinates
            '<rect x="415" y="72" width="340" height="295" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="438" y="106" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Tọa độ &amp; Tích vô hướng</text>'
            '<text x="438" y="148" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• AB⃗ = (x_B − x_A ; y_B − y_A)</text>'
            '<text x="438" y="182" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• Độ dài: |u⃗| = √(x² + y²)</text>'
            '<text x="438" y="220" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">• u⃗ · v⃗ = x₁x₂ + y₁y₂</text>'
            '<text x="438" y="252" font-family="Arial,sans-serif" font-size="17" fill="#1d4436">          = |u⃗|·|v⃗|·cos(u⃗, v⃗)</text>'
            '<text x="438" y="294" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">• Vuông góc: u⃗ ⊥ v⃗ ⇔ u⃗ · v⃗ = 0</text>'
            '<text x="438" y="336" font-family="Arial,sans-serif" font-size="16" fill="#466357">Chú ý: Tích vô hướng là MỘT SỐ THỰC</text>'
            '<rect x="45" y="394" width="710" height="48" rx="12" fill="#1d4436"/>'
            '<text x="92" y="425" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">OB⃗ − OA⃗ = AB⃗. Lấy từng tọa độ của B trừ tọa độ tương ứng của A.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G10T09':
        # Conic sections: Ellipse, Hyperbola, Parabola comparison
        body = (
            # Ellipse
            '<rect x="35" y="75" width="230" height="315" rx="14" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="115" y="106" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">ELIP (E)</text>'
            '<ellipse cx="150" cy="185" rx="85" ry="50" fill="#ffffff" stroke="#2f664b" stroke-width="3"/>'
            '<circle cx="95" cy="185" r="5" fill="#c85a32"/><circle cx="205" cy="185" r="5" fill="#c85a32"/>'
            '<text x="84" y="208" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">F₁</text>'
            '<text x="198" y="208" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">F₂</text>'
            '<text x="68" y="275" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">x²/a² + y²/b² = 1</text>'
            '<text x="72" y="308" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">c² = a² − b² (a &gt; b)</text>'
            '<text x="64" y="344" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">MF₁ + MF₂ = 2a</text>'
            # Hyperbola
            '<rect x="285" y="75" width="230" height="315" rx="14" fill="#f7efdd" stroke="#c85a32" stroke-width="2"/>'
            '<text x="342" y="106" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">HYPEBOL (H)</text>'
            '<path d="M 320 135 Q 375 185 320 235" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            '<path d="M 480 135 Q 425 185 480 235" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            '<circle cx="322" cy="185" r="5" fill="#1d4436"/><circle cx="478" cy="185" r="5" fill="#1d4436"/>'
            '<text x="312" y="208" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">F₁</text>'
            '<text x="470" y="208" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">F₂</text>'
            '<text x="318" y="275" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">x²/a² − y²/b² = 1</text>'
            '<text x="328" y="308" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">c² = a² + b² (c max)</text>'
            '<text x="318" y="344" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">|MF₁ − MF₂| = 2a</text>'
            # Parabola
            '<rect x="535" y="75" width="230" height="315" rx="14" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>'
            '<text x="588" y="106" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">PARABOL (P)</text>'
            '<line x1="575" y1="130" x2="575" y2="240" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="6 5"/>'
            '<path d="M 730 130 Q 535 185 730 240" fill="none" stroke="#2f664b" stroke-width="3.5"/>'
            '<circle cx="672" cy="185" r="5" fill="#c85a32"/>'
            '<text x="680" y="180" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">F(p/2;0)</text>'
            '<text x="546" y="148" font-family="Arial,sans-serif" font-size="14" fill="#c85a32">Δ</text>'
            '<text x="595" y="275" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">y² = 2px (p &gt; 0)</text>'
            '<text x="568" y="308" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#c85a32">Chuẩn Δ: x = −p/2</text>'
            '<text x="572" y="344" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">MF = d(M, Δ)</text>'
            '<rect x="35" y="408" width="730" height="44" rx="12" fill="#1d4436"/>'
            '<text x="105" y="437" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">Mẹo không nhầm: Elip dấu (+) thì c² = a² − b²  |  Hypebol dấu (−) thì c² = a² + b²</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G11T01':
        # Trigonometric unit circle
        body = (
            # Unit circle
            '<circle cx="245" cy="245" r="135" fill="#edf5e3" stroke="#2f664b" stroke-width="3.5"/>'
            '<line x1="75" y1="245" x2="415" y2="245" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="245" y1="75" x2="245" y2="415" stroke="#1d4436" stroke-width="2.5"/>'
            '<text x="398" y="236" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">cos</text>'
            '<text x="254" y="88" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">sin</text>'
            # Point M at 50 deg
            '<line x1="245" y1="245" x2="332" y2="142" stroke="#c85a32" stroke-width="3.5"/>'
            '<line x1="332" y1="142" x2="332" y2="245" stroke="#c85a32" stroke-width="2" stroke-dasharray="6 5"/>'
            '<line x1="245" y1="142" x2="332" y2="142" stroke="#c85a32" stroke-width="2" stroke-dasharray="6 5"/>'
            '<circle cx="332" cy="142" r="7" fill="#c85a32"/>'
            '<text x="342" y="138" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">M(cos α; sin α)</text>'
            '<text x="275" y="226" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">α</text>'
            '<text x="320" y="268" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">cos α</text>'
            '<text x="195" y="148" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">sin α</text>'
            # Quadrant labels
            '<text x="295" y="190" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">I (+,+)</text>'
            '<text x="150" y="190" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">II (−,+)</text>'
            '<text x="148" y="315" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">III (−,−)</text>'
            '<text x="292" y="315" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">IV (+,−)</text>'
            # Right card: key identities
            '<rect x="445" y="88" width="320" height="325" rx="16" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="468" y="126" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Ghi nhớ nhanh lượng giác</text>'
            '<text x="468" y="166" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• Đổi đơn vị: 180° = π rad</text>'
            '<text x="468" y="200" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• sin²α + cos²α = 1</text>'
            '<text x="468" y="234" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">• −1 ≤ sin α ≤ 1;  −1 ≤ cos α ≤ 1</text>'
            '<text x="468" y="272" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">Dấu 4 góc phần tư:</text>'
            '<text x="468" y="302" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• I: Tất cả dương</text>'
            '<text x="468" y="328" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• II: Chỉ sin dương (cos &lt; 0)</text>'
            '<text x="468" y="354" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• III: Chỉ tan, cot dương</text>'
            '<text x="468" y="380" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• IV: Chỉ cos dương (sin &lt; 0)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G11T09':
        # Derivative & tangent line at M0(x0, y0)
        body = (
            '<line x1="65" y1="345" x2="435" y2="345" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="105" y1="385" x2="105" y2="75" stroke="#1d4436" stroke-width="2.5"/>'
            '<text x="428" y="368" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">x</text>'
            '<text x="86" y="88" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">y</text>'
            # Curve y = f(x)
            '<path d="M 115 320 Q 250 305 385 105" fill="none" stroke="#2f664b" stroke-width="4"/>'
            '<text x="355" y="102" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">y = f(x)</text>'
            # Tangent line at (260, 235)
            '<line x1="130" y1="365" x2="405" y2="90" stroke="#c85a32" stroke-width="3.5"/>'
            '<circle cx="265" cy="230" r="8" fill="#c85a32"/>'
            '<line x1="265" y1="230" x2="265" y2="345" stroke="#1d4436" stroke-width="2" stroke-dasharray="6 5"/>'
            '<line x1="105" y1="230" x2="265" y2="230" stroke="#1d4436" stroke-width="2" stroke-dasharray="6 5"/>'
            '<text x="255" y="368" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">x₀</text>'
            '<text x="72" y="236" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">y₀</text>'
            '<text x="278" y="248" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">M₀(x₀; y₀)</text>'
            '<text x="155" y="190" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">Tiếp tuyến (k = f′(x₀))</text>'
            # Right card: formula
            '<rect x="465" y="92" width="300" height="285" rx="16" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="488" y="132" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Phương trình tiếp tuyến</text>'
            '<rect x="485" y="152" width="260" height="54" rx="10" fill="#1d4436"/>'
            '<text x="504" y="186" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">y = f′(x₀)(x − x₀) + y₀</text>'
            '<text x="488" y="242" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">1) Tìm tiếp điểm M₀(x₀; y₀)</text>'
            '<text x="488" y="276" font-family="Arial,sans-serif" font-size="17" fill="#2f664b">2) Tính hệ số góc k = f′(x₀)</text>'
            '<text x="488" y="310" font-family="Arial,sans-serif" font-size="17" fill="#c85a32">3) Chú ý: k là CON SỐ,</text>'
            '<text x="488" y="336" font-family="Arial,sans-serif" font-size="17" fill="#c85a32">    không để nguyên biến x!</text>'
            '<text x="65" y="428" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Vật lý: v(t) = s′(t) (vận tốc tức thời)  ·  a(t) = v′(t) = s″(t) (gia tốc tức thời)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G11T12':
        # 3D perpendicularity: SA perp (ABC), projection, angle between line and plane
        body = (
            # Plane (P) as parallelogram
            '<polygon points="75,330 390,330 475,215 160,215" fill="#edf5e3" stroke="#2f664b" stroke-width="3"/>'
            '<text x="102" y="314" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">(P)</text>'
            # Vertical line SH perp (P)
            '<line x1="215" y1="100" x2="215" y2="275" stroke="#1d4436" stroke-width="3.5"/>'
            '<polyline points="215,255 235,255 235,275" fill="none" stroke="#c85a32" stroke-width="2.5"/>'
            # Slant line SB and projection HB
            '<line x1="215" y1="100" x2="365" y2="275" stroke="#c85a32" stroke-width="3.5"/>'
            '<line x1="215" y1="275" x2="365" y2="275" stroke="#2f664b" stroke-width="3" stroke-dasharray="7 5"/>'
            # Angle arc at B
            '<path d="M 325 275 A 40 40 0 0 1 339 245" fill="none" stroke="#c85a32" stroke-width="3"/>'
            '<circle cx="215" cy="100" r="6" fill="#1d4436"/><circle cx="215" cy="275" r="6" fill="#1d4436"/><circle cx="365" cy="275" r="6" fill="#c85a32"/>'
            '<text x="206" y="88" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">S</text>'
            '<text x="195" y="298" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">H</text>'
            '<text x="372" y="290" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#c85a32">B</text>'
            '<text x="145" y="195" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">SH ⊥ (P)</text>'
            '<text x="255" y="298" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">Hình chiếu HB</text>'
            '<text x="305" y="262" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">φ</text>'
            # Right card
            '<rect x="495" y="82" width="270" height="310" rx="16" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="515" y="118" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">3 bước tìm góc (SB, (P))</text>'
            '<text x="515" y="156" font-family="Arial,sans-serif" font-size="16" fill="#2f664b">1) Giao điểm: B = SB ∩ (P)</text>'
            '<text x="515" y="188" font-family="Arial,sans-serif" font-size="16" fill="#2f664b">2) Hạ SH ⊥ (P) ⇒ chiếu HB</text>'
            '<text x="515" y="220" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">3) Góc φ = ∠SBH</text>'
            '<text x="515" y="252" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">   tan φ = SH / HB</text>'
            '<line x1="515" y1="278" x2="745" y2="278" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="515" y="310" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Thể tích khối không gian:</text>'
            '<text x="515" y="340" font-family="Arial,sans-serif" font-size="16" fill="#2f664b">• Chóp: V = (1/3) · B · h</text>'
            '<text x="515" y="368" font-family="Arial,sans-serif" font-size="16" fill="#2f664b">• Lăng trụ: V = B · h</text>'
            '<rect x="75" y="408" width="690" height="44" rx="12" fill="#1d4436"/>'
            '<text x="122" y="436" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">Nếu d vuông góc với hai đường cắt nhau trong (P) thì d ⊥ (P).</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G12T01':
        # Variation table + cubic curve with local max/min
        body = (
            # Top: Variation table
            '<rect x="45" y="68" width="710" height="148" rx="12" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>'
            '<line x1="45" y1="112" x2="755" y2="112" stroke="#2f664b" stroke-width="1.8"/>'
            '<line x1="45" y1="156" x2="755" y2="156" stroke="#2f664b" stroke-width="1.8"/>'
            '<line x1="125" y1="68" x2="125" y2="216" stroke="#2f664b" stroke-width="1.8"/>'
            '<text x="76" y="96" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">x</text>'
            '<text x="72" y="140" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">y′</text>'
            '<text x="76" y="192" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">y</text>'
            '<text x="148" y="96" font-family="Arial,sans-serif" font-size="17" fill="#1d4436">−∞</text>'
            '<text x="320" y="96" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">−1</text>'
            '<text x="530" y="96" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">1</text>'
            '<text x="702" y="96" font-family="Arial,sans-serif" font-size="17" fill="#1d4436">+∞</text>'
            # y' signs
            '<text x="235" y="141" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#2f664b">+</text>'
            '<text x="326" y="141" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">0</text>'
            '<text x="430" y="141" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#c85a32">−</text>'
            '<text x="530" y="141" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">0</text>'
            '<text x="625" y="141" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#2f664b">+</text>'
            # Arrows in y row
            '<line x1="175" y1="204" x2="310" y2="172" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="350" y1="172" x2="515" y2="204" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="555" y1="204" x2="695" y2="172" stroke="#2f664b" stroke-width="3"/>'
            '<text x="315" y="176" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">CĐ (4)</text>'
            '<text x="518" y="206" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#c85a32">CT (0)</text>'
            # Bottom left: Cubic graph
            '<line x1="70" y1="365" x2="390" y2="365" stroke="#1d4436" stroke-width="2"/>'
            '<line x1="230" y1="435" x2="230" y2="235" stroke="#1d4436" stroke-width="2"/>'
            '<path d="M 105 425 C 145 250, 200 250, 230 315 C 260 380, 315 380, 355 240" fill="none" stroke="#2f664b" stroke-width="4"/>'
            '<circle cx="176" cy="272" r="7" fill="#c85a32"/><circle cx="284" cy="360" r="7" fill="#c85a32"/>'
            '<text x="132" y="258" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">Cực đại (−1;4)</text>'
            '<text x="270" y="392" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">Cực tiểu (1;0)</text>'
            # Bottom right: Rules box
            '<rect x="435" y="238" width="320" height="196" rx="14" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="456" y="272" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">Đọc nhanh y = x³ − 3x + 2</text>'
            '<text x="456" y="306" font-family="Arial,sans-serif" font-size="16" fill="#2f664b">• y′ &gt; 0 ⇒ đồng biến: (−∞; −1) và (1; +∞)</text>'
            '<text x="456" y="338" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">• y′ &lt; 0 ⇒ nghịch biến: (−1; 1)</text>'
            '<text x="456" y="372" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• Đổi dấu (+) → (−) ⇒ Cực đại</text>'
            '<text x="456" y="404" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• KHÔNG dùng dấu ∪ khi kết luận!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G12T06':
        # Oxyz coordinate plane (P), normal vector n, distance d(M, (P))
        body = (
            # 3D axes
            '<line x1="210" y1="295" x2="210" y2="85" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="210" y1="295" x2="430" y2="295" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="210" y1="295" x2="95" y2="395" stroke="#1d4436" stroke-width="2.5"/>'
            '<text x="192" y="96" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">z</text>'
            '<text x="424" y="316" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">y</text>'
            '<text x="78" y="405" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">x</text>'
            '<text x="188" y="312" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">O</text>'
            # Plane (P) intersecting axes
            '<polygon points="145,352 350,295 210,155" fill="#edf5e3" fill-opacity="0.85" stroke="#2f664b" stroke-width="3"/>'
            '<text x="225" y="268" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">(P)</text>'
            # Normal vector n and point M
            '<line x1="250" y1="242" x2="345" y2="148" stroke="#c85a32" stroke-width="4"/>'
            '<polygon points="345,148 329,153 340,164" fill="#c85a32"/>'
            '<circle cx="250" cy="242" r="5" fill="#1d4436"/>'
            '<circle cx="345" cy="148" r="6" fill="#c85a32"/>'
            '<text x="354" y="150" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">M(x₀; y₀; z₀)</text>'
            '<text x="292" y="214" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">n⃗ = (A; B; C)</text>'
            # Right card: formulas
            '<rect x="460" y="82" width="305" height="310" rx="16" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="482" y="118" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Công thức Mặt phẳng Oxyz</text>'
            '<text x="482" y="156" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">(P): Ax + By + Cz + D = 0</text>'
            '<text x="482" y="190" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• VTPT: n⃗ = (A; B; C) ⊥ (P)</text>'
            '<text x="482" y="224" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• Đoạn chắn: x/a + y/b + z/c = 1</text>'
            '<rect x="478" y="250" width="270" height="78" rx="12" fill="#edf5e3" stroke="#2f664b" stroke-width="1.5"/>'
            '<text x="492" y="280" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#c85a32">Khoảng cách d(M, (P)):</text>'
            '<text x="492" y="310" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">|Ax₀ + By₀ + Cz₀ + D| / √(A²+B²+C²)</text>'
            '<text x="482" y="364" font-family="Arial,sans-serif" font-size="16" fill="#466357">Góc (d, (P)) dùng SIN; góc (P, Q) dùng COS</text>'
            '<rect x="70" y="410" width="695" height="42" rx="12" fill="#1d4436"/>'
            '<text x="116" y="437" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">Nhớ: Mặt phẳng khuyết biến nào thì hệ số VTPT tại biến đó bằng 0!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G12T10':
        # Definite integral area between two curves
        body = (
            '<line x1="65" y1="350" x2="430" y2="350" stroke="#1d4436" stroke-width="2.5"/>'
            '<line x1="110" y1="385" x2="110" y2="85" stroke="#1d4436" stroke-width="2.5"/>'
            '<text x="422" y="372" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">x</text>'
            '<text x="90" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">y</text>'
            # Shaded region between f(x) and g(x) from x=165 to x=355
            '<path d="M 165 280 Q 260 110 355 155 L 355 250 Q 260 285 165 280 Z" fill="#e2efd4" stroke="none"/>'
            # Upper curve f(x) and lower curve g(x)
            '<path d="M 120 315 Q 250 95 395 165" fill="none" stroke="#2f664b" stroke-width="4"/>'
            '<path d="M 120 275 Q 255 295 395 235" fill="none" stroke="#c85a32" stroke-width="3.5"/>'
            # Vertical bounds x=a and x=b
            '<line x1="165" y1="155" x2="165" y2="350" stroke="#1d4436" stroke-width="2" stroke-dasharray="6 5"/>'
            '<line x1="355" y1="125" x2="355" y2="350" stroke="#1d4436" stroke-width="2" stroke-dasharray="6 5"/>'
            '<text x="158" y="374" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">a</text>'
            '<text x="348" y="374" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">b</text>'
            '<text x="242" y="232" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">S</text>'
            '<text x="362" y="148" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">y = f(x)</text>'
            '<text x="362" y="230" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">y = g(x)</text>'
            # Right card
            '<rect x="455" y="85" width="310" height="300" rx="16" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="478" y="122" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">Ứng dụng Tích phân</text>'
            '<rect x="475" y="142" width="270" height="58" rx="10" fill="#edf5e3" stroke="#2f664b" stroke-width="1.5"/>'
            '<text x="492" y="177" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">S = ∫_a^b |f(x) − g(x)| dx</text>'
            '<rect x="475" y="218" width="270" height="62" rx="10" fill="#f7efdd" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="492" y="246" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#c85a32">Thể tích tròn xoay quanh Ox:</text>'
            '<text x="492" y="271" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">V = π · ∫_a^b [f(x)]² dx</text>'
            '<text x="478" y="316" font-family="Arial,sans-serif" font-size="16" fill="#1d4436">• Giải f(x) = g(x) tìm cận nếu thiếu</text>'
            '<text x="478" y="346" font-family="Arial,sans-serif" font-size="16" fill="#c85a32">• Diện tích luôn ≥ 0 (nhớ dấu |...|)</text>'
            '<text x="478" y="372" font-family="Arial,sans-serif" font-size="16" fill="#2f664b">• Thiết diện S(x): V = ∫_a^b S(x)dx</text>'
            '<rect x="65" y="408" width="700" height="44" rx="12" fill="#1d4436"/>'
            '<text x="122" y="437" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">Khi tính diện tích giữa đồ thị và trục Ox, lấy tích phân của |f(x)|.</text>'
        )
        return _svg_wrap(title, body)

    return None


def apply_deep_grade101112(units, assets_dir, titles=None):
    """Apply deep lessons and custom visual SVGs for Grade 10, 11, and 12 units."""
    titles = titles or {}
    all_deep = {}
    all_deep.update(GRADE10_LESSONS)
    all_deep.update(GRADE11_LESSONS)
    all_deep.update(GRADE12_LESSONS)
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
