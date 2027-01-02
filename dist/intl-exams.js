export const examPacks = [
  {
    id: 'VN6-MATH',
    group: 'vn',
    subject: 'math',
    minGrade: 5,
    maxGrade: 5,
    title: 'Làm quen Toán Vào 6 CLC (6 câu mẫu)',
    badge: 'MẪU NỀN · TOÁN 5→6',
    minutes: 25,
    desc: '6 câu điền đáp số làm quen dạng cấu tạo số, chuyển động, tỉ số phần trăm, diện tích và chia hết.',
    note: 'Chỉ là 6 câu mẫu ngắn tự biên soạn (chưa tương đương đề khảo sát 45–60 phút của Ams/Archimedes/TĐN).',
    items: [
      {id: 'VN6M-1', prompt: 'Viết chữ số 0 vào giữa hai chữ số của một số tự nhiên thì được số mới gấp 7 lần số ban đầu. Tìm số ban đầu.', answers: ['15'], labels: ['Số cần tìm'], solution: 'Bước 1: Gọi số có 2 chữ số là ab (10a + b, với a từ 1 đến 9, b từ 0 đến 9).\nBước 2: Viết thêm 0 vào giữa được số mới a0b = 100a + b.\nBước 3: Theo đề: 100a + b = 7 × (10a + b) = 70a + 7b ⇒ 30a = 6b ⇒ b = 5 × a.\nBước 4: Vì b là chữ số (≤ 9) và a ≥ 1 nên chỉ có a = 1, b = 5 → số cần tìm là 15.\nKiểm tra: 105 : 15 = 7 (đúng).\nĐáp số: 15.', refs: [{route: 'learn/G05T07/0', note: 'Phân tích tỉ số gấp 7 lần và cấu tạo số'}, {route: 'learn/G06T01/1', note: 'Biểu diễn cấu tạo thập phân số tự nhiên'}]},
      {id: 'VN6M-2', prompt: 'Một xe máy đi từ A đến B với vận tốc 36 km/h, rồi quay về A với vận tốc 45 km/h. Tổng thời gian cả đi và về là 4 giờ 30 phút. Tính quãng đường AB (km).', answers: ['90'], labels: ['Quãng đường (km)'], solution: 'Bước 1: Đổi 4 giờ 30 phút = 4,5 giờ = 9/2 giờ.\nBước 2: Trên cùng quãng đường AB, tỉ số vận tốc đi và về là 36 : 45 = 4 : 5, nên tỉ số thời gian đi và về là tỉ lệ nghịch 5 : 4.\nBước 3: Tổng số phần thời gian: 5 + 4 = 9 phần ứng với 4,5 giờ ⇒ 1 phần = 0,5 giờ.\nBước 4: Thời gian lúc đi là 5 × 0,5 = 2,5 giờ ⇒ Quãng đường AB = 36 × 2,5 = 90 (km).\nKiểm tra: Về hết 90 : 45 = 2 giờ; tổng 2,5 + 2 = 4,5 giờ (đúng).\nĐáp số: 90 km.', refs: [{route: 'learn/G05T13/0', note: 'Công thức s = v × t và đổi giờ–phút'}, {route: 'learn/G05T07/0', note: 'Bài toán Tổng – Tỉ (tỉ lệ nghịch giữa vận tốc và thời gian)'}]},
      {id: 'VN6M-3', prompt: 'Giá một chiếc áo sau khi giảm 20% là 160 nghìn đồng. Nếu giảm 25% so với giá niêm yết ban đầu thì giá áo là bao nhiêu nghìn đồng?', answers: ['150'], labels: ['Giá (nghìn đồng)'], solution: 'Bước 1: Sau khi giảm 20%, giá bán 160 nghìn ứng với 100% − 20% = 80% giá niêm yết.\nBước 2: Giá niêm yết ban đầu: 160 : 80 × 100 = 200 (nghìn đồng).\nBước 3: Nếu giảm 25% thì giá mới bằng 75% giá niêm yết: 200 × 75 : 100 = 150 (nghìn đồng).\nĐáp số: 150 nghìn đồng.', refs: [{route: 'learn/G05T08/1', note: 'Tìm giá gốc từ giá sau khi giảm phần trăm'}, {route: 'reasoning/5/5', note: 'Suy ngược với tỉ số và phần trăm'}]},
      {id: 'VN6M-4', prompt: 'Cho hình vuông ABCD cạnh 12 cm. Lấy M là trung điểm AB, N là trung điểm BC. Tính diện tích tam giác DMN (cm²).', answers: ['54'], labels: ['Diện tích (cm²)'], solution: 'Bước 1: Diện tích hình vuông ABCD: 12 × 12 = 144 (cm²).\nBước 2: Tính diện tích 3 tam giác vuông xung quanh (AM = MB = BN = NC = 6 cm):\n• S(DAM) = (12 × 6) : 2 = 36 cm².\n• S(MBN) = (6 × 6) : 2 = 18 cm².\n• S(NCD) = (12 × 6) : 2 = 36 cm².\nBước 3: S(DMN) = 144 − (36 + 18 + 36) = 144 − 90 = 54 (cm²).\nĐáp số: 54 cm².', refs: [{route: 'learn/G05T09/2', note: 'Phương pháp trừ các tam giác vuông bao quanh trong hình vuông'}, {route: 'learn/G05T09/0', note: 'Công thức diện tích tam giác S = (đáy × cao) : 2'}]},
      {id: 'VN6M-5', prompt: 'Dùng các chữ số 0, 2, 3, 5 và 8, lập được bao nhiêu số có ba chữ số khác nhau và chia hết cho 5?', answers: ['21'], labels: ['Số lượng'], solution: 'Bước 1: Số chia hết cho 5 phải có chữ số tận cùng là 0 hoặc 5 → chia 2 trường hợp rời nhau:\n• Trường hợp 1 (tận cùng là 0): Hàng trăm có 4 cách chọn (từ {2, 3, 5, 8}), hàng chục có 3 cách chọn còn lại ⇒ 4 × 3 = 12 số.\n• Trường hợp 2 (tận cùng là 5): Hàng trăm khác 0 và 5 nên có 3 cách chọn (từ {2, 3, 8}), hàng chục có 3 cách chọn còn lại (gồm cả 0) ⇒ 3 × 3 = 9 số.\nBước 2: Tổng cộng: 12 + 9 = 21 số.\nĐáp số: 21 số.', refs: [{route: 'reasoning/5/6', note: 'Chia trường hợp và đếm đủ cấu hình'}, {route: 'learn/G06T03/0', note: 'Dấu hiệu chia hết cho 5'}]},
      {id: 'VN6M-6', prompt: 'Tìm số dư khi chia 2²⁰ cho 3.', answers: ['1'], labels: ['Số dư'], solution: 'Bước 1: Xét quy luật số dư của các lũy thừa của 2 khi chia cho 3:\n• 2¹ = 2 (dư 2), 2² = 4 (dư 1), 2³ = 8 (dư 2), 2⁴ = 16 (dư 1)...\nBước 2: Quy luật lặp theo chu kỳ 2: số mũ lẻ chia 3 dư 2, số mũ chẵn chia 3 dư 1.\nBước 3: Vì 20 là số chẵn nên 2²⁰ chia cho 3 dư 1.\nĐáp số: 1.', refs: [{route: 'learn/G06T02/0', note: 'Lũy thừa với số mũ tự nhiên'}, {route: 'reasoning/6/0', note: 'Tìm chu kỳ lặp của số dư'}]}
    ]
  },
  {
    id: 'VN6-ENG',
    group: 'vn',
    subject: 'english',
    minGrade: 5,
    maxGrade: 5,
    title: 'Làm quen Tiếng Anh Vào 6 CLC (6 câu mẫu)',
    badge: 'MẪU NỀN · ANH 5→6',
    minutes: 20,
    desc: '6 câu tiếng Anh làm quen: nghe ẩn lời thoại, ngữ âm/trọng âm, chia dạng từ, đọc hiểu và viết lại câu.',
    note: 'Chỉ là 6 câu mẫu ngắn (đề thật vào 6 CLC thường 45–60 câu trong 45 phút).',
    items: [
      {id: 'VN6E-1', prompt: '[Đề Khảo sát Lớp 6 Trần Đại Nghĩa 2024–2025] Among the foods below, which one contains plant-based protein?', options: ['Tofu', 'Eggs', 'Cheese', 'Fish'], answers: ['Tofu'], labels: ['Chọn đáp án đúng'], solution: 'Bước 1: “plant-based protein” là đạm có nguồn gốc thực vật.\nBước 2: Eggs (trứng), Cheese (phô mai), Fish (cá) đều có nguồn gốc động vật; chỉ có Tofu (đậu hũ từ đậu nành) là thực vật.\nĐáp án: Tofu.', refs: [{route: 'english-lesson/EN05T04/0', note: 'Từ vựng khoa học dinh dưỡng (chuẩn Trần Đại Nghĩa)'}]},
      {id: 'VN6E-2', prompt: '[Đề Khảo sát Lớp 6 Trần Đại Nghĩa 2024–2025] Which of the following is the main function of the human skeleton?', options: ['Digestion', 'Support', 'Respiration', 'Circulation'], answers: ['Support'], labels: ['Chọn đáp án đúng'], solution: 'Bước 1: “human skeleton” là bộ xương người; “main function” là chức năng chính.\nBước 2: Bộ xương giúp nâng đỡ (Support) cơ thể; loại Digestion (tiêu hóa), Respiration (hô hấp), Circulation (tuần hoàn).\nĐáp án: Support.', refs: [{route: 'english-lesson/EN05T04/0', note: 'Từ vựng chức năng cơ thể người bằng tiếng Anh'}]},
      {id: 'VN6E-3', prompt: '[Đề Khảo sát Lớp 6 Trần Đại Nghĩa 2024–2025] What kind of energy does the sun provide?', options: ['Wind energy', 'Solar energy', 'Nuclear waste', 'Tidal energy'], answers: ['Solar energy'], labels: ['Chọn đáp án đúng'], solution: 'Bước 1: Câu hỏi hỏi nguồn năng lượng do Mặt Trời (“the sun”) cung cấp.\nBước 2: “Solar energy” là năng lượng mặt trời.\nĐáp án: Solar energy.', refs: [{route: 'english-lesson/EN05T04/0', note: 'Từ vựng các dạng năng lượng trong Khoa học'}]},
      {id: 'VN6E-4', prompt: 'Listen to the announcement. At what time does the Science Club start today?', options: ['3:15 PM', '3:30 PM', '3:45 PM'], answers: ['3:30 PM'], labels: ['Chọn đáp án đúng'], listen: 'Attention students. Science Club usually starts at three fifteen, but today Room 4 is being cleaned, so we will start at three thirty instead.', listeningOnly: true, solution: 'Bước 1: Lời thoại nêu 3:15 là giờ thường lệ (“usually starts at three fifteen” — bẫy).\nBước 2: Hôm nay dời sang “three thirty instead” → 3:30 PM.\nĐáp án: 3:30 PM.', refs: [{route: 'english-lesson/EN05T06/2', note: 'Bẫy đổi giờ trong bài nghe thông báo'}]},
      {id: 'VN6E-5', prompt: 'Word Formation (1 word): “Lan speaks English very _______.” (FLUENT)', answers: ['fluently'], labels: ['Nhập 1 từ tiếng Anh'], solution: 'Bước 1: Từ cần điền bổ nghĩa cho động từ thường “speaks” → cần TRẠNG TỪ.\nBước 2: Thêm đuôi -ly vào “fluent” → “fluently”.\nĐáp án: fluently.', refs: [{route: 'english-lesson/EN05T03/1', note: 'Quy tắc động từ thường đi với trạng từ (-ly)'}]},
      {id: 'VN6E-6', prompt: 'Sentence Transformation (1 word): “The box is too heavy for me to lift.”\n→ The box is _______ heavy that I cannot lift it. (Nhập 1 từ)', answers: ['so'], labels: ['Nhập 1 từ'], solution: 'Bước 1: Chiếc hộp quá nặng nên em không nhấc lên được. Câu mới dùng “so heavy that…” để diễn đạt cùng ý.\nBước 2: Điền “so” trước tính từ “heavy”.\nĐáp án: so.', refs: [{route: 'english-lesson/EN05T02/0', note: 'Cấu trúc diễn đạt nguyên nhân – kết quả Lớp 5'}]}
    ]
  },
  {
    id: 'VN10-MATH',
    group: 'vn',
    subject: 'math',
    minGrade: 8,
    maxGrade: 9,
    title: 'Làm quen dạng bài Toán Chuyên (6 câu mẫu · 45 phút)',
    badge: 'MẪU NỀN · TOÁN 9→10',
    minutes: 45,
    desc: '6 câu điền đáp số ngắn (Vi-ét, AM-GM cơ bản, nghiệm nguyên, hệ thức lượng, phương trình vô tỷ, chia hết).',
    note: 'Lưu ý trung thực: đây mới là bài tập nền tảng lớp 9 để hệ thống tự chấm đáp số. Đề thi Chuyên Toán thật (Ams/KHTN/SP/PTNK) là 150 phút tự luận 100%, độ khó cao hơn nhiều.',
    items: [
      {id: 'VN10M-1', prompt: '[Đề Chuyên Toán Hà Nội 2024–2025 · Câu I.2] Cho a, b, c là các số thực khác 0 thỏa mãn a² + 2a(b + c) = b² + 2b(c + a) = c² + 2c(a + b) (các mẫu số đều khác 0). Tính giá trị biểu thức M = a/(a + b) + b/(b + c) + c/(c + a).', answers: ['3/2'], labels: ['Giá trị M (phân số)'], solution: 'Trừ từng cặp: (a − b)(a + b + 2c) = 0, tương tự với b, c. Nếu a = b = c thì M = 3/2. Nếu hai số bằng nhau (ví dụ a = b) và b + c + 2a = 0 thì c = −3a, thay vào vẫn được M = 1/2 − 1/2 + 3/2 = 3/2.'},
      {id: 'VN10M-2', prompt: 'Tìm giá trị nhỏ nhất của biểu thức P = x² + 16/x² với x ≠ 0.', answers: ['8'], labels: ['Giá trị nhỏ nhất'], solution: 'Hai số x² và 16/x² đều dương vì x khác 0. Tích của chúng luôn bằng 16 nên theo bất đẳng thức trung bình cộng và trung bình nhân, tổng ít nhất là 2√16 = 8. Khi x = 2 hoặc x = −2, cả hai số đều bằng 4 nên đạt được tổng 8.'},
      {id: 'VN10M-3', prompt: '[Đề Chuyên Toán Hà Nội 2024–2025 · Câu II.1] Tìm các số nguyên (x, y) thỏa mãn x² + 4y² − 2xy(x − 2y) − 5 = 0. Nhập tổng x + y của nghiệm nguyên duy nhất.', answers: ['-3'], labels: ['Tổng x + y'], solution: 'Đặt u = x, v = 2y (v chẵn). Biến đổi thành (u − v − 2)(u − v + 2 − uv) = 1. Xét ước ±1 tìm được u = −1, v = −4 ⇒ (x, y) = (−1, −2), tổng x + y = −3.'},
      {id: 'VN10M-4', prompt: 'Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 4 cm và CH = 9 cm. Tính độ dài đường cao AH (cm).', answers: ['6'], labels: ['Độ dài AH (cm)'], solution: 'Trong tam giác vuông, đường cao tới cạnh huyền có bình phương bằng tích hai đoạn nó chia trên cạnh huyền. Vậy AH² = BH × CH = 4 × 9 = 36. Vì độ dài dương nên AH = 6 cm.'},
      {id: 'VN10M-5', prompt: 'Giải phương trình √(x + 7) = x + 1. Nhập nghiệm thỏa mãn phương trình.', answers: ['2'], labels: ['Nghiệm x'], solution: 'Căn bậc hai không âm nên vế phải x + 1 phải từ 0 trở lên. Bình phương hai vế rồi chuyển vế, ta có (x − 2)(x + 3) = 0. Loại −3 vì nhỏ hơn −1. Thử x = 2, hai vế cùng bằng 3.'},
      {id: 'VN10M-6', prompt: 'Có bao nhiêu số nguyên dương n sao cho n² + 11 chia hết cho n + 1?', answers: ['5'], labels: ['Số giá trị n'], solution: 'Tách n² + 11 = (n + 1)(n − 1) + 12. Phần đầu chia hết cho n + 1 nên chỉ cần xét 12. Vì n dương, n + 1 có thể bằng 2, 3, 4, 6 hoặc 12. Trừ 1 được năm giá trị n là 1, 2, 3, 5, 11.'}
    ]
  },
  {
    id: 'VN10-ENG',
    group: 'vn',
    subject: 'english',
    minGrade: 8,
    maxGrade: 9,
    title: 'Làm quen dạng bài Chuyên Anh (6 câu mẫu · 30 phút)',
    badge: 'MẪU NỀN · ANH 9→10',
    minutes: 30,
    desc: '6 câu làm quen các dạng: nghe ẩn lời thoại, Word Formation, Phrasal Verb, đảo ngữ Hardly và đọc hiểu.',
    note: 'Lưu ý trung thực: đây chỉ là 6 câu mẫu ngắn. Đề Vào 10 Chuyên Anh thật kéo dài 120–150 phút với bài nghe dài, Open Cloze và viết luận.',
    items: [
      {id: 'VN10E-1', prompt: 'Listen to the announcement. What is the new deadline for submitting the science project?', options: ['Wednesday afternoon', 'Thursday morning', 'Friday noon'], answers: ['Thursday morning'], labels: ['Chọn đáp án'], listen: 'Attention students. Due to the school assembly on Wednesday afternoon, the science project deadline has been moved from Wednesday to Thursday morning at nine.', listeningOnly: true, solution: 'Chú ý cụm “moved from ... to ...”. Sau “from” là hạn cũ vào thứ Tư. Sau “to” mới là hạn mới, lúc 9 giờ sáng thứ Năm. Em chọn “Thursday morning”.'},
      {id: 'VN10E-2', prompt: 'Word Formation: Complete the sentence with the correct form of “RELY”:\n“Public transport here is remarkably _______; trains almost never run late.”', answers: ['reliable'], labels: ['Nhập 1 từ tiếng Anh'], solution: 'Từ cần điền mô tả phương tiện công cộng. Cụm “almost never run late” cho thấy tàu hiếm khi trễ. Từ “rely” chuyển thành tính từ “reliable”, nghĩa là đáng tin cậy.'},
      {id: 'VN10E-3', prompt: 'Word Formation: Complete the sentence with the correct form of “DECIDE”:\n“Her quick _______ during the emergency saved the whole team.”', answers: ['decision'], labels: ['Nhập 1 từ tiếng Anh'], solution: 'Sau “her quick” cần tên một việc đã giúp cả đội. Đổi động từ “decide” thành danh từ “decision”. Cụm “her quick decision” nghĩa là quyết định nhanh chóng của cô ấy.'},
      {id: 'VN10E-4', prompt: 'Choose the best phrasal verb: “We had to _______ the outdoor concert because of the sudden storm.”', options: ['call off', 'put up with', 'look up to', 'turn down'], answers: ['call off'], labels: ['Chọn đáp án'], solution: 'Cơn bão bất ngờ khiến buổi hòa nhạc ngoài trời phải hủy. Cụm động từ “call off” nghĩa là hủy một sự kiện đã định. Sau “had to”, em giữ nguyên dạng “call off”.'},
      {id: 'VN10E-5', prompt: 'Sentence Transformation (Inversion): Complete the second sentence so it means the same:\n“She had barely entered the room when the phone rang.”\n→ Hardly _______ the room when the phone rang. (Nhập 3 từ còn thiếu)', answers: ['had she entered'], labels: ['Nhập 3 từ'], solution: 'Cô ấy vừa bước vào phòng thì điện thoại reo. Đặt “Hardly” ở đầu câu, em chuyển “had” lên trước “she” và giữ “entered” ở sau. Ba từ cần điền là “had she entered”.'},
      {id: 'VN10E-6', prompt: 'Reading Inference: “While urban vertical farms cut water use by 90%, the high cost of electricity currently limits them to leafy greens.” Which is supported?', options: ['Vertical farms grow all crops cheaply', 'High energy cost restricts crop variety', 'Vertical farms waste 90% of water'], answers: ['High energy cost restricts crop variety'], labels: ['Chọn đáp án'], solution: 'Cụm “limits them to leafy greens” cho thấy hiện chỉ trồng được rau ăn lá vì chi phí điện cao. Con số 90% nói về lượng nước tiết kiệm được, không nói về chi phí trồng rau.'}
    ]
  },
  {
    id: 'TOEIC-LR',
    group: 'intl',
    subject: 'english',
    minGrade: 10,
    maxGrade: 12,
    title: 'TOEIC Practice · Listening & Reading (Parts 1–7)',
    badge: 'QUỐC TẾ · TOEIC',
    minutes: 25,
    desc: 'Mô phỏng 6 câu theo chuẩn ETS TOEIC: Part 1 (nhìn hình + nghe mô tả), Part 2 (nghe hỏi–đáp ẩn text), Part 3 (nghe hội thoại), Part 5 (ngữ pháp) và Part 7 (đọc hiểu email/lịch).',
    note: 'Câu mô phỏng chuẩn cấu trúc TOEIC (không sao chép đề thi bản quyền ETS). Phần Listening ẩn hoàn toàn lời thoại khi làm bài.',
    items: [
      {id: 'TOEIC-1', prompt: 'TOEIC Part 1 (Listen & look at the picture): Which statement best describes the shelf?', options: ['Statement A', 'Statement B', 'Statement C', 'Statement D'], answers: ['Statement B'], labels: ['Chọn đáp án'], image: './assets/english/boxes-shelf.svg', imageAlt: 'Three boxes on a shelf: red, blue, and green', listen: 'Statement A: All three boxes are empty on the floor. Statement B: Three coloured boxes are placed side by side on a shelf. Statement C: A worker is painting the shelf blue. Statement D: Only two boxes remain on the table.', listeningOnly: true, solution: 'Nhìn vị trí ba chiếc hộp. Chúng ở cạnh nhau trên cùng một kệ. Câu B có cả “side by side” (cạnh nhau) và “on a shelf” (trên kệ), đúng với hình.'},
      {id: 'TOEIC-2', prompt: 'TOEIC Part 2 (Listen to the question and 3 responses): Choose the best response.', options: ['Response A', 'Response B', 'Response C'], answers: ['Response C'], labels: ['Chọn đáp án'], listen: 'Where did you leave the quarterly sales report? Response A: Yes, I reported it yesterday. Response B: At three thirty in the afternoon. Response C: It is on the manager’s desk.', listeningOnly: true, solution: 'Câu hỏi mở đầu bằng “Where”, yêu cầu tìm nơi để bản báo cáo. Câu C có cụm “on the manager’s desk”, nghĩa là trên bàn của người quản lý. Đây là câu trả lời chỉ địa điểm.'},
      {id: 'TOEIC-3', prompt: 'TOEIC Part 3 (Listen to the conversation): Why does the woman call the supplier?', options: ['To cancel an order', 'To check a delivery time', 'To change the product colour'], answers: ['To check a delivery time'], labels: ['Chọn đáp án'], listen: 'Man: Good morning, Apex Logistics. Woman: Hi, this is Linh from GreenTech. I am calling to ask when our shipment of 20 monitors will arrive. Man: Let me check. It is scheduled for 2 PM tomorrow.', listeningOnly: true, solution: 'Người gọi hỏi “when our shipment will arrive”. “When” hỏi thời điểm và “shipment” là lô hàng. Vậy cô ấy muốn kiểm tra thời gian giao hàng.'},
      {id: 'TOEIC-4', prompt: 'TOEIC Part 5: “All staff members are required _______ the safety briefing before Friday.”', options: ['attend', 'attending', 'to attend', 'attended'], answers: ['to attend'], labels: ['Chọn đáp án'], solution: 'Sau “are required”, ta dùng “to” và động từ nguyên mẫu để nói nhân viên cần làm gì. Điền “to attend” tạo thành “are required to attend”, nghĩa là được yêu cầu tham dự.'},
      {id: 'TOEIC-5', prompt: 'TOEIC Part 5: “The new software update runs _______ than the previous version.”', options: ['smooth', 'smoothly', 'more smoothly', 'most smoothly'], answers: ['more smoothly'], labels: ['Chọn đáp án'], solution: 'Chỗ trống mô tả phần mềm chạy thế nào nên cần trạng từ “smoothly”. Từ “than” báo hiệu đang so sánh hai phiên bản. Dùng “more smoothly”, tức chạy mượt hơn.'},
      {id: 'TOEIC-6', prompt: 'TOEIC Part 7: “Notice: The main elevator will be closed for maintenance on May 12 from 9:00 to 13:00. Please use the east stairs or the service lift.” Who CANNOT use the main elevator at 11:00 on May 12?', options: ['Only visitors', 'Everyone', 'Only maintenance staff'], answers: ['Everyone'], labels: ['Chọn đáp án'], solution: 'Lúc 11 giờ nằm trong khoảng bảo trì từ 9 đến 13 giờ. Thang máy chính đóng trong thời gian đó nên mọi người đều phải dùng lối khác. Câu hỏi hỏi ai không thể dùng thang này, vì vậy chọn “Everyone”.'}
    ]
  },
  {
    id: 'IELTS-LR',
    group: 'intl',
    subject: 'english',
    minGrade: 10,
    maxGrade: 12,
    title: 'IELTS Practice · Listening & Academic Reading',
    badge: 'QUỐC TẾ · IELTS',
    minutes: 30,
    desc: 'Luyện các dạng bẫy kinh điển của IELTS: Listening Note Completion (nghe ẩn text & tự gõ từ/số), True / False / Not Given và Summary Completion (lấy từ chính xác trong bài đọc).',
    note: 'Câu mô phỏng chuẩn dạng IELTS Academic (không phải đề thi thật của IDP/British Council). Phần Listening ẩn lời thoại khi làm bài.',
    items: [
      {id: 'IELTS-1', prompt: 'IELTS Listening · Note Completion (ONE WORD AND/OR A NUMBER): Listen and complete the note:\n“Library Tour — Meeting point: Main _______”', answers: ['entrance'], labels: ['Nhập 1 từ nghe được'], listen: 'Welcome to the City Library orientation. Our guided tour starts at ten fifteen, and please meet your guide at the main entrance, right next to the information desk.', listeningOnly: true, solution: 'Em nghe “meet your guide at the main entrance”, tức gặp hướng dẫn viên ở lối vào chính. Đề đã có “Main” nên chỉ cần điền “entrance”.'},
      {id: 'IELTS-2', prompt: 'IELTS Listening · Note Completion (A NUMBER): Listen and write the maximum group size:\n“Maximum group size: _______ people”', answers: ['12'], labels: ['Nhập số nghe được'], listen: 'To keep the workshop interactive, we limit each session to a maximum of twelve people, although twenty chairs are in the room.', listeningOnly: true, solution: 'Cụm “a maximum of twelve people” cho biết nhóm có tối đa 12 người. Số 20 đi với “chairs”, chỉ số ghế trong phòng. Ô hỏi số người nên em điền 12.'},
      {id: 'IELTS-3', prompt: 'IELTS Reading · True / False / Not Given:\nPassage: “Honeybees navigate using the sun’s position, even when clouds partially cover the sky, by detecting polarized light.”\n\nIs this statement true, false or not given in the passage?\n“Honeybees cannot navigate if there are any clouds in the sky.”', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answers: ['FALSE'], labels: ['Chọn TRUE / FALSE / NOT GIVEN'], solution: 'Bài đọc nói ong vẫn định hướng được ngay cả khi mây che một phần (“even when clouds partially cover the sky”) → trái ngược phát biểu → FALSE.'},
      {id: 'IELTS-4', prompt: 'IELTS Reading · True / False / Not Given:\nPassage: “Honeybees navigate using the sun’s position, even when clouds partially cover the sky, by detecting polarized light.”\n\nIs this statement true, false or not given in the passage?\n“Polarized light navigation is faster than landmark navigation.”', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answers: ['NOT GIVEN'], labels: ['Chọn TRUE / FALSE / NOT GIVEN'], solution: 'Nhận định nói cách nào nhanh hơn. Đoạn văn chỉ giải thích cách ong định hướng, không so sánh tốc độ. Chưa có thông tin để nói đúng hay sai nên chọn “NOT GIVEN”.'},
      {id: 'IELTS-5', prompt: 'IELTS Reading · Summary Completion (ONE WORD ONLY from the passage):\nPassage: “Urban wetlands act like giant sponges, absorbing excess rainwater during storms and slowly releasing it during dry months.”\nComplete: “Urban wetlands help store extra _______ during storms.”', answers: ['rainwater'], labels: ['Nhập 1 từ từ đoạn văn'], solution: '“Store extra” trong câu hỏi gần nghĩa với “absorbing excess” trong bài. Ngay sau cụm này là “rainwater”, tức nước mưa. Đề chỉ cho phép một từ nên em chép nguyên từ đó.'},
      {id: 'IELTS-6', prompt: 'IELTS Reading · Inference:\n“Although electric buses reduce tailpipe emissions to zero, their overall environmental benefit depends heavily on how the electricity grid is powered.” What is the writer’s view?', options: ['Electric buses never pollute', 'The power source matters for total impact', 'Diesel buses are cleaner than electric buses'], answers: ['The power source matters for total impact'], labels: ['Chọn đáp án'], solution: '“Although” mở đầu một ý nhượng bộ. Xe không thải khí ở ống xả, nhưng lợi ích tổng thể còn phụ thuộc cách sản xuất điện. Vì thế đáp án cần nhắc đến nguồn điện.'}
    ]
  },
  {
    id: 'CAMBRIDGE-STARTERS',
    group: 'intl',
    subject: 'english',
    minGrade: 1,
    maxGrade: 2,
    title: 'Cambridge Pre-A1 Starters (Lớp 1–2)',
    badge: 'QUỐC TẾ · STARTERS',
    minutes: 15,
    desc: '6 câu làm quen chuẩn Cambridge Starters: nghe ẩn lời thoại về màu sắc, số lượng, vị trí và con vật.',
    note: 'Tự biên soạn theo khung Pre-A1 Starters; toàn bộ câu nghe ẩn lời thoại khi làm bài.',
    items: [
      {id: 'ST-1', prompt: 'Listen.\nWhat colour is the bird in the tree?', options: ['red', 'blue', 'yellow', 'green'], answers: ['blue'], labels: ['Chọn màu đúng'], listen: 'Look up in the tree. There is a small blue bird singing.', listeningOnly: true, solution: 'Câu hỏi có “What colour”, tức hỏi màu gì. Trong “a small blue bird”, “small” là nhỏ, còn “blue” là màu xanh dương. Em chọn “blue”.'},
      {id: 'ST-2', prompt: 'Listen.\nHow many apples are in the basket?', options: ['3', '4', '5', '6'], answers: ['5'], labels: ['Chọn số đúng'], listen: 'Mom puts three red apples and two green apples into the basket.', listeningOnly: true, solution: '“Three red apples” là 3 quả táo đỏ. “Two green apples” là 2 quả táo xanh. Câu hỏi hỏi tất cả số táo trong giỏ, nên em cộng 3 + 2 = 5 quả.'},
      {id: 'ST-3', prompt: 'Listen.\nWhere is the cat?', options: ['on the bed', 'under the chair', 'in the box', 'on the table'], answers: ['under the chair'], labels: ['Chọn vị trí đúng'], listen: 'Where is the white cat? Oh, it is sleeping under the chair.', listeningOnly: true, solution: 'Em nghe “under the chair”. “Under” là ở dưới, còn “the chair” là chiếc ghế. Ghép lại, em biết chú mèo đang ngủ dưới ghế.'},
      {id: 'ST-4', prompt: 'Choose the correct phrase for “hai chiếc bút mực màu đỏ”:', options: ['two red pen', 'two red pens', 'two pens red', 'a red pens'], answers: ['two red pens'], labels: ['Chọn cụm từ đúng'], solution: 'Đọc từ trái sang phải, “two” cho biết số lượng, “red” chỉ màu, “pens” là những chiếc bút. Có hai chiếc nên em thêm “s” vào “pen” và viết “two red pens”.'},
      {id: 'ST-5', prompt: 'Listen.\nWhat drink does Ben want?', options: ['milk', 'water', 'orange juice', 'tea'], answers: ['water'], labels: ['Chọn đồ uống'], listen: 'Ben is thirsty after running. He wants a glass of cold water, not milk.', listeningOnly: true, solution: 'Ben muốn “a glass of cold water”, tức một cốc nước lạnh. Cụm “not milk” cho biết Ben không chọn sữa. Tên đồ uống cần tìm là “water”.'},
      {id: 'ST-6', prompt: 'Type the English word for “con cá”:', answers: ['fish'], labels: ['Nhập 1 từ tiếng Anh'], solution: '“Fish” nghĩa là con cá. Em đọc thử “I see a fish” (Em thấy một con cá). Đề chỉ hỏi tên con vật nên em gõ “fish”.'}
    ]
  },
  {
    id: 'CAMBRIDGE-MOVERS',
    group: 'intl',
    subject: 'english',
    minGrade: 3,
    maxGrade: 4,
    title: 'Cambridge A1 Movers (Lớp 3–4)',
    badge: 'QUỐC TẾ · MOVERS',
    minutes: 20,
    desc: '6 câu theo khung Cambridge A1 Movers: nghe ẩn lời thoại về thói quen, chỉ đường, so sánh và thì quá khứ đơn.',
    note: 'Tự biên soạn theo khung A1 Movers dành riêng cho học sinh lớp 3–4.',
    items: [
      {id: 'MV-1', prompt: 'Listen.\nHow does Linh usually go to school?', options: ['by bus', 'by bike', 'on foot', 'by car'], answers: ['by bike'], labels: ['Chọn phương tiện'], listen: 'Linh lives close to school. She usually rides her bike, except on rainy days when her dad drives her.', listeningOnly: true, solution: '“Usually” hỏi việc thường làm. Linh thường đạp xe tới trường, còn ngày mưa là ngoại lệ. Cách nói đi bằng xe đạp là “by bike”.'},
      {id: 'MV-2', prompt: 'Listen.\nWhere is the library?', options: ['next to the bank', 'opposite the park', 'behind the bakery', 'in the school'], answers: ['opposite the park'], labels: ['Chọn vị trí'], listen: 'Walk straight down Oak Street. The new library is right opposite the park.', listeningOnly: true, solution: 'Từ “opposite” nghĩa là đối diện. Nghe cụm “right opposite the park”, em hình dung thư viện ở ngay phía bên kia đường, đối diện công viên.'},
      {id: 'MV-3', prompt: 'Listen.\nWhat was the weather like last Sunday?', options: ['sunny', 'windy', 'rainy', 'snowy'], answers: ['rainy'], labels: ['Chọn thời tiết'], listen: 'We planned a picnic last Sunday, but it was rainy all afternoon, so we stayed indoors.', listeningOnly: true, solution: 'Câu hỏi hỏi thời tiết Chủ nhật tuần trước. Em nghe “it was rainy all afternoon”, nghĩa là trời mưa suốt buổi chiều. Từ chỉ thời tiết là “rainy”.'},
      {id: 'MV-4', prompt: 'Complete the sentence.\n“A giraffe is _______ than a zebra.”', options: ['tall', 'taller', 'tallest', 'more tall'], answers: ['taller'], labels: ['Chọn đáp án đúng'], solution: 'Có “than” nên câu đang so sánh chiều cao của hai con vật. Thêm “er” vào tính từ ngắn “tall” để được “taller”, nghĩa là cao hơn.'},
      {id: 'MV-5', prompt: 'Read: “You mustn’t eat or drink in the computer room.” What is NOT allowed?', options: ['using a mouse', 'typing a story', 'drinking juice', 'reading on screen'], answers: ['drinking juice'], labels: ['Chọn hành động bị cấm'], solution: '“Mustn’t” nghĩa là không được phép. “Eat or drink” gồm cả ăn và uống, nên uống nước trái cây (“drinking juice”) cũng là việc bị cấm trong phòng máy.'},
      {id: 'MV-6', prompt: 'Type the past tense of “go”: “Yesterday we _______ to the zoo.”', answers: ['went'], labels: ['Nhập 1 từ tiếng Anh'], solution: '“Yesterday” là hôm qua, nên động từ chỉ hành động đã xảy ra. “Go” có dạng quá khứ đặc biệt là “went”. Đọc cả câu là “Yesterday we went to the zoo.”'}
    ]
  },
  {
    id: 'CAMBRIDGE-EN',
    group: 'intl',
    subject: 'english',
    minGrade: 5,
    maxGrade: 9,
    title: 'Cambridge English · Flyers / KET / PET',
    badge: 'QUỐC TẾ · CAMBRIDGE',
    minutes: 25,
    desc: '6 câu theo chuẩn Cambridge (Flyers–KET–PET): nghe thông báo ẩn lời thoại, đọc biển báo, điền từ ngữ pháp, đọc hiểu suy luận và biến đổi câu.',
    note: 'Tự biên soạn theo cấu trúc Cambridge English; câu nghe dùng giọng đọc thiết bị ẩn lời thoại.',
    items: [
      {id: 'CAM-1', prompt: 'Cambridge Listening (Listen to the message): What should students bring for the museum trip?', options: ['snacks', 'a water bottle', 'a camera'], answers: ['a water bottle'], labels: ['Chọn đáp án'], listen: 'Good morning everyone. For tomorrow’s museum trip, please wear your school uniform and bring a water bottle. Lunch will be provided, so do not bring snacks.', listeningOnly: true, solution: 'Bước 1: Lời thoại dặn rõ “bring a water bottle” (mang bình nước).\nBước 2: Loại snacks vì bài nói “do not bring snacks”.\nĐáp án: a water bottle.', refs: [{route: 'english-lesson/EN05T06/2', note: 'Nghe thông báo và tránh bẫy phủ định “do not bring”'}]},
      {id: 'CAM-2', prompt: 'Cambridge KET · Notice: “HALF-PRICE TICKETS FOR STUDENTS UNDER 16 WITH VALID ID.” Who can buy a half-price ticket?', options: ['All students', 'Students aged 15 with a student card', 'Adults with a child'], answers: ['Students aged 15 with a student card'], labels: ['Chọn đáp án'], solution: 'Bước 1: Biển báo yêu cầu ĐỦ 2 điều kiện: dưới 16 tuổi (“UNDER 16”) và có thẻ hợp lệ (“WITH VALID ID”).\nBước 2: Học sinh 15 tuổi có thẻ học sinh thỏa mãn cả hai điều kiện.\nĐáp án: Students aged 15 with a student card.', refs: [{route: 'english-lesson/EN06T02/0', note: 'Đọc biển báo và kiểm đủ điều kiện (chuẩn KET)'}]},
      {id: 'CAM-3', prompt: 'Cambridge KET · Open Cloze (1 word): “My sister has lived in Da Nang _______ 2021.”', answers: ['since'], labels: ['Nhập 1 từ tiếng Anh'], solution: 'Bước 1: Thì Hiện tại hoàn thành (“has lived”) kết hợp năm cụ thể “2021” (mốc thời gian).\nBước 2: Trước mốc thời gian dùng “since”.\nĐáp án: since.', refs: [{route: 'english-lesson/EN05T01/1', note: 'Phân biệt since + mốc năm với for + khoảng thời gian'}]},
      {id: 'CAM-4', prompt: 'Cambridge PET · Reading: “Although the new sports hall is smaller than the old one, its lighting and floor are much better.” What is true about the new sports hall?', options: ['It is larger than the old one', 'It has better lighting', 'It is closed on weekends'], answers: ['It has better lighting'], labels: ['Chọn đáp án'], solution: 'Bước 1: Vế sau của “Although” nêu ưu điểm của nhà thi đấu mới: “its lighting and floor are much better”.\nBước 2: Do đó “It has better lighting” là đúng (loại larger vì ngược nghĩa với smaller).\nĐáp án: It has better lighting.', refs: [{route: 'english-lesson/EN06T03/2', note: 'Đọc hiểu ý chính trong câu tương phản dùng Although'}]},
      {id: 'CAM-5', prompt: 'Cambridge PET · Listening (Listen to Mia): Why was Mia late for music class?', options: ['She missed the bus at home', 'Her bike had a flat tyre', 'She forgot her music book'], answers: ['Her bike had a flat tyre'], labels: ['Chọn đáp án'], listen: 'Hi Tom, sorry I missed the start of music class. My bike had a flat tyre, so I had to walk to the bus stop and wait for the next bus.', listeningOnly: true, solution: 'Bước 1: Lắng nghe nguyên nhân đứng trước “so”: “My bike had a flat tyre” (xe đạp bị xịt lốp).\nBước 2: Việc phải đi bộ ra trạm xe buýt là hệ quả sau đó.\nĐáp án: Her bike had a flat tyre.', refs: [{route: 'english-lesson/EN06T03/2', note: 'Nghe phân biệt nguyên nhân trước “so” với kết quả sau “so”'}]},
      {id: 'CAM-6', prompt: 'Cambridge PET · Sentence Transformation (1 word): “It isn’t necessary for you to bring a dictionary.”\n→ You don’t _______ to bring a dictionary.', answers: ['have|need'], labels: ['Nhập 1 từ tiếng Anh'], solution: 'Bước 1: “It isn’t necessary to V” (không cần thiết phải...) đồng nghĩa với “don’t have to V” hoặc “don’t need to V”.\nBước 2: Điền “have” hoặc “need”.\nĐáp án: have (hoặc need).', refs: [{route: 'english-lesson/EN06T02/0', note: 'Cấu trúc diễn đạt nghĩa tương đương trong bài thi Cambridge'}]}
    ]
  },
  {
    id: 'AEIS-SG',
    group: 'intl',
    subject: 'english',
    minGrade: 5,
    maxGrade: 9,
    title: 'AEIS Singapore · English & Math Reasoning',
    badge: 'QUỐC TẾ · AEIS',
    minutes: 30,
    desc: 'Mô phỏng bài thi nhập học Singapore (AEIS): điền từ ngữ cảnh, đọc hiểu, nghe đổi cổng bay ẩn lời thoại, và giải toán/quy luật bằng tiếng Anh.',
    note: 'Tự biên soạn theo cấu trúc AEIS Singapore; kết hợp Tiếng Anh và Toán tư duy bằng tiếng Anh.',
    items: [
      {id: 'AEIS-1', prompt: 'AEIS English · Cloze: “The hikers decided to turn back _______ the sudden fog made the trail unsafe.”', options: ['because', 'although', 'unless'], answers: ['because'], labels: ['Chọn liên từ đúng'], solution: 'Bước 1: Xét quan hệ hai vế: sương mù bất ngờ làm đường mòn nguy hiểm là NGUYÊN NHÂN khiến nhóm quay lại.\nBước 2: Sau chỗ trống là mệnh đề đầy đủ (S + V) → dùng “because”.\nĐáp án: because.', refs: [{route: 'english-lesson/EN05T02/0', note: 'Chọn liên từ nguyên nhân (because) vs tương phản (although)'}, {route: 'english-lesson/EN06T03/0', note: 'Nhóm liên từ nguyên nhân – kết quả Lớp 6'}]},
      {id: 'AEIS-2', prompt: 'AEIS English · Comprehension: “Singapore’s Changi Airport uses rainwater harvesting to supply water for non-drinking uses such as cooling and watering plants.” What is harvested rainwater used for?', options: ['Drinking water for passengers', 'Cooling and watering plants', 'Washing airplanes only'], answers: ['Cooling and watering plants'], labels: ['Chọn đáp án'], solution: 'Bước 1: Tìm cụm mục đích trong đoạn: “for non-drinking uses such as cooling and watering plants”.\nBước 2: Chọn đúng “Cooling and watering plants” (loại Drinking water vì đoạn ghi “non-drinking”).\nĐáp án: Cooling and watering plants.', refs: [{route: 'english-lesson/EN05T04/1', note: 'Đọc hiểu văn bản khoa học và nhận diện cụm phủ định “non-drinking”'}]},
      {id: 'AEIS-3', prompt: 'AEIS Listening (Listen to the airport announcement): Which gate should passengers for Flight SQ108 go to?', answers: ['B7'], labels: ['Nhập mã cổng (ví dụ A1)'], listen: 'Passengers for Singapore Airlines flight S Q one zero eight to Hanoi, please note your departure gate has changed from Gate A four to Gate B seven. Boarding begins in fifteen minutes.', listeningOnly: true, solution: 'Bước 1: Lắng nghe cụm đổi cổng: “changed from Gate A four to Gate B seven”.\nBước 2: A4 là cổng cũ, cổng mới là B7.\nĐáp án: B7.', refs: [{route: 'english-lesson/EN05T06/2', note: 'Nghe thông báo đổi cổng sân bay “changed from X to Y”'}]},
      {id: 'AEIS-4', prompt: 'AEIS Math in English: A ribbon is 3.6 m long. Mei cuts off 1/4 of it and divides the remaining ribbon equally into 3 pieces. How long is each piece in metres?', answers: ['0.9'], labels: ['Chiều dài mỗi đoạn (m)'], solution: 'Bước 1: Cắt bỏ 1/4 sợi dây thì phần còn lại chiếm 1 − 1/4 = 3/4 sợi dây.\nBước 2: Chiều dài phần còn lại: 3,6 × 3 : 4 = 2,7 (m).\nBước 3: Chia đều phần còn lại thành 3 đoạn: 2,7 : 3 = 0,9 (m).\nĐáp số: 0.9 m.', refs: [{route: 'learn/G05T01/2', note: 'Bài toán phân số thực tế (tính phần còn lại)'}, {route: 'learn/G05T05/1', note: 'Nhân, chia số thập phân'}]},
      {id: 'AEIS-5', prompt: 'AEIS Math in English: The ratio of boys to girls in a hall is 3 : 5. There are 24 more girls than boys. How many children are in the hall altogether?', answers: ['96'], labels: ['Tổng số học sinh'], solution: 'Bước 1: Hiệu số phần giữa nữ (5 phần) và nam (3 phần) là: 5 − 3 = 2 (phần), ứng với 24 bạn.\nBước 2: Giá trị 1 phần: 24 : 2 = 12 (bạn).\nBước 3: Tổng số phần cả nam và nữ: 3 + 5 = 8 (phần) ⇒ Tổng số học sinh = 12 × 8 = 96 (bạn).\nĐáp số: 96 bạn.', refs: [{route: 'learn/G05T07/1', note: 'Bài toán Hiệu – Tỉ (tìm giá trị một phần rồi tính tổng)'}]},
      {id: 'AEIS-6', prompt: 'What number comes next in this sequence?\n2, 6, 12, 20, 30, ___', answers: ['42'], labels: ['Số tiếp theo'], solution: 'Bước 1: Tính hiệu giữa hai số liên tiếp: 6 − 2 = 4; 12 − 6 = 6; 20 − 12 = 8; 30 − 20 = 10.\nBước 2: Khoảng cách tăng đều thêm 2 mỗi bước, nên khoảng cách tiếp theo là 10 + 2 = 12.\nBước 3: Số cần tìm = 30 + 12 = 42. (Cách 2: dãy là 1×2, 2×3, 3×4, 4×5, 5×6 → tiếp theo 6×7 = 42.)\nĐáp số: 42.', refs: [{route: 'reasoning/5/4', note: 'Tìm quy luật phần tăng trong dãy/hình lặp'}]}
    ]
  }
];

export function installIntlExams(bank, methods) {
  methods['VN-MATH-EXAMS'] = {
    title: 'Toán Tư duy & Luyện thi Vào 6 CLC / Chuyên',
    signal: 'Đọc kỹ giả thiết bài toán, xác định đơn vị và đối tượng cần tìm. Thử vẽ hình, lập bảng hoặc đi ngược từ kết quả cuối.',
    example: 'Bài toán chuyển qua lại giữa các nhóm: giữ tổng không đổi rồi lần ngược từng lượt từ trạng thái cuối cùng.',
    steps: ['Tóm tắt dữ kiện bằng sơ đồ hoặc bảng giá trị nhỏ.', 'Kiểm tra lại đáp số bằng cách thế ngược vào mọi điều kiện của đề.'],
    limit: 'Bộ câu hỏi tự biên soạn theo cấu trúc tham khảo; phần tự luận trình bày chưa được chấm tự động.'
  };
  methods['INTL-EXAMS'] = {
    title: 'Luyện thi Chuyên Anh & Chuẩn Quốc tế',
    signal: 'Đọc kỹ yêu cầu giới hạn từ/đơn vị. Với câu Listening, nghe kỹ trước khi chọn; với True/False/Not Given, phân biệt điều trái ngược (False) và điều không nêu (Not Given).',
    example: 'IELTS Note Completion: nghe câu bẫy số ghế (20) vs giới hạn nhóm (12) — phải nghe đúng từ khóa “maximum”.',
    steps: ['Đọc kỹ yêu cầu định dạng đáp án (số, 1 từ, hay chọn phương án).', 'Không đoán khi văn bản không nêu (Not Stated / Not Given).'],
    limit: 'Bộ câu hỏi tự biên soạn theo cấu trúc các kỳ thi; phần tự luận viết chưa được chấm tự động.'
  };
  for (const pack of examPacks) {
    pack.items.forEach(item => {
      bank[item.id] = {
        id: item.id,
        grade: pack.id.startsWith('VN6') ? 5 : pack.id.startsWith('VN10') ? 9 : 12,
        unit: pack.id,
        subject: pack.subject,
        method: pack.subject === 'math' ? 'VN-MATH-EXAMS' : 'INTL-EXAMS',
        intlExam: true,
        tier: 'T',
        level: pack.badge,
        prompt: item.prompt,
        options: item.options,
        labels: item.labels,
        answers: item.answers,
        solution: item.solution,
        refs: item.refs || [],
        why: pack.note,
        listen: item.listen || '',
        listeningOnly: !!item.listeningOnly,
        image: item.image || '',
        imageAlt: item.imageAlt || '',
        hints: [methods[pack.subject === 'math' ? 'VN-MATH-EXAMS' : 'INTL-EXAMS'].signal]
      };
    });
  }
}

export function intlTarget(packId) {
  const pack = examPacks.find(p => p.id === packId);
  return pack ? {ids: pack.items.map(i => i.id), minutes: pack.minutes} : null;
}

export function intlExamsPage() {
  const vnPacks = examPacks.filter(p => p.group === 'vn');
  const intlPacks = examPacks.filter(p => p.group === 'intl');
  const renderCard = p => `<article class="year-panel"><span class="pill">${p.badge}</span><h2>${p.title}</h2><p>${p.desc}</p><p class="small">${p.items.length} câu · ${p.minutes} phút · ${p.note}</p><a class="button" href="#intl-test/${p.id}">Làm đề này</a></article>`;
  return `<a class="back-link" href="#year">← Về Lộ trình</a><div class="section-heading"><span class="eyebrow">MỤC RIÊNG · ĐỘ KHÓ NÂNG CAO</span><h1>Luyện thi Chuyên VN &amp; Chuẩn Quốc tế (TOEIC / IELTS)</h1><p>Các bộ đề điền đáp số, tự gõ từ, nghe ẩn lời thoại và bẫy suy luận theo cấu trúc thật của các kỳ thi chuyên và quốc tế.</p></div>
  <section><h2>1. Đề thi Chuyên Việt Nam (Vào 6 CLC &amp; Vào 10 Chuyên)</h2><div class="year-detail-grid">${vnPacks.map(renderCard).join('')}</div></section>
  <section style="margin-top:28px"><h2>2. Đề chuẩn Quốc tế (Cambridge / IELTS / AEIS / TOEIC)</h2><div class="year-detail-grid">${intlPacks.map(renderCard).join('')}</div></section>
  <section class="year-panel" style="margin-top:24px"><h2>Nguồn tham khảo cấu trúc đề</h2>
    <p><a href="https://www.ets.org/toeic/test-takers/listening-reading/about.html" target="_blank" rel="noopener">ETS TOEIC Listening &amp; Reading Format (Parts 1–7)</a></p>
    <p><a href="https://ielts.org/take-a-test/test-types/ielts-academic-test" target="_blank" rel="noopener">IELTS Academic Test Format (Listening &amp; Reading)</a></p>
    <p><a href="https://ptnk.edu.vn/de-thi-chinh-thuc-ky-thi-tuyen-sinh-vao-lop-10-nam-2026-cua-truong-ptnk/" target="_blank" rel="noopener">Phổ thông Năng khiếu (ĐHQG-HCM) · Đề thi vào 10</a> · <a href="https://www.thpt-lehongphong-tphcm.edu.vn/vi/node/2011" target="_blank" rel="noopener">THPT Chuyên Lê Hồng Phong</a></p>
    <p class="small">Các câu hỏi trên là đề Mầm tự biên soạn dựa trên cấu trúc tham khảo, không sao chép đề bản quyền và không dùng để dự báo điểm thi chính thức.</p>
  </section>`;
}
