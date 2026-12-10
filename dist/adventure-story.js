// Generated from ADVENTURE-STORY-G5-G6.md by content/build_adventure_story.py
export const ADVENTURE_STORY = {
  "g5-pizza": {
    "id": "g5-pizza",
    "grade": 5,
    "chapter": 1,
    "number": 1,
    "title": "Chia bánh mang về",
    "topics": [
      "G05T01"
    ],
    "speaker": "Bình",
    "dialogue": "Một bánh chia thành 8 phần bằng nhau. Cậu giúp tớ lấy 3/4 bánh cho buổi thử món nhé.",
    "hints": [
      "So lượng bánh, đừng chỉ so số lát.",
      "Một phần tư tương ứng mấy phần tám?"
    ],
    "solution": "3/4 = 6/8; chọn bất kỳ 6 lát khác nhau. Không chấm trùng ID lát. Tùy chọn ghép 1 bánh và 2/8 bánh để biểu diễn hỗn số 1 1/4."
  },
  "g5-bridge": {
    "id": "g5-bridge",
    "grade": 5,
    "chapter": 1,
    "number": 2,
    "title": "Ghép cầu trên sa bàn",
    "topics": [
      "G05T04"
    ],
    "speaker": "An",
    "dialogue": "Đoạn cầu mô hình còn thiếu 2,40 m theo thước tỉ lệ. Chọn hai thanh vừa đủ để mình đánh dấu đường đi.",
    "hints": [
      "Đặt dấu phẩy cùng cột.",
      "Thử lấy 2,40 trừ chiều dài một thanh rồi tìm thanh còn lại."
    ],
    "solution": "1,15 + 1,25 = 2,40 m. Với bộ thanh hiện có chỉ có một cặp đạt; không cho dùng lại cùng một thanh. Bước kiểm ngắn: thiếu 1,25 m sau khi đặt 1,15 m."
  },
  "g5-garden": {
    "id": "g5-garden",
    "grade": 5,
    "chapter": 1,
    "number": 3,
    "title": "Tấm phủ cho luống cây",
    "topics": [
      "G05T10"
    ],
    "speaker": "Bình",
    "dialogue": "Cô Mai cần một tấm phủ có diện tích 15 m². Mình kiểm tra từng mẫu bằng cách ghép hình nhé.",
    "hints": [
      "Chiều cao vuông góc với hai đáy.",
      "Ghép hai hình thang bằng nhau rồi chia đôi diện tích."
    ],
    "solution": "A = 20; B = (4 + 6) × 3 / 2 = 15; C = 12 m². Sửa hình SVG C thành đáy đúng 6 ô, cao 4 ô; hình hiện tại có đáy vẽ 5 ô dù nhãn ghi 6 m."
  },
  "g5-bike": {
    "id": "g5-bike",
    "grade": 5,
    "chapter": 1,
    "number": 4,
    "title": "Thử chuyến xe về nhà",
    "topics": [
      "G05T13"
    ],
    "speaker": "An",
    "dialogue": "Trên sa bàn, mình xuất phát lúc 16:45 và còn 2,4 km. Cậu chọn vận tốc đều rồi xem có tới trước 17:00 không nhé.",
    "hints": [
      "Kiểm tra đơn vị giờ và phút.",
      "t = s : v; đổi số giờ sang phút bằng nhân 60."
    ],
    "solution": "6 → 24 phút, 17:09; 8 → 18 phút, 17:03; 12 → 12 phút, 16:57. Chọn 12 và ghép 12 phút để hoàn thành. Nếu mở tốc độ khác về sau: đúng 17:00 chưa phải “trước 17:00”, không làm tròn trước khi so."
  },
  "g5-gate": {
    "id": "g5-gate",
    "grade": 5,
    "chapter": 1,
    "number": 5,
    "title": "Đón giỏ đồ dưới mái hiên",
    "topics": [
      "G05T08"
    ],
    "speaker": "Bình",
    "dialogue": "Đơn hàng hội chợ vừa giao tới mái hiên rồi! Giá 150.000 đồng được giảm 20%, mình kiểm tiền giúp cô Mai nhé.",
    "hints": [
      "20% là phần bớt đi.",
      "Tìm số tiền giảm rồi trừ khỏi giá gốc."
    ],
    "solution": "Giảm 30.000, trả 120.000 đồng. Hai tờ 20.000 có ID khác nhau, chọn tờ nào cùng hai tờ 50.000 cũng đúng. Chấp nhận mọi tổ hợp tờ tiền khác ID có tổng đúng; không ép một cách ghép cụ thể."
  },
  "g5-fair-place": {
    "id": "g5-fair-place",
    "grade": 5,
    "chapter": 2,
    "number": 1,
    "title": "Những chữ số trên cân",
    "topics": [
      "G05T02"
    ],
    "speaker": "An",
    "dialogue": "Cân báo 2.350 g bột. Mình cần nhãn theo kilôgam để cô Mai chia mẻ bánh.",
    "hints": [
      "Một kilôgam có bao nhiêu gam?",
      "Chia số gam cho 1.000; so từng hàng của phần thập phân."
    ],
    "solution": "2.350 g = 2,350 kg = 2,35 kg = 2 + 3/10 + 5/100. Chữ số 5 có giá trị 0,05 kg. Số 0 cuối không đổi lượng."
  },
  "g5-fair-round": {
    "id": "g5-fair-round",
    "grade": 5,
    "chapter": 2,
    "number": 2,
    "title": "Xếp túi và in nhãn",
    "topics": [
      "G05T03"
    ],
    "speaker": "Bình",
    "dialogue": "Ba túi bột đang lẫn thứ tự. Xếp từ nhẹ đến nặng rồi làm tròn nhãn túi được đánh dấu giúp tớ nhé.",
    "hints": [
      "Thêm chữ số 0 để so cùng số hàng.",
      "2,305 nằm giữa 2,30 và 2,31; chữ số ngay sau phần trăm quyết định."
    ],
    "solution": "2,305 < 2,350 < 2,500; 2,305 làm tròn đến phần trăm là 2,31 kg. Nhãn làm tròn dùng để đọc nhanh, không thay số cân thật khi chia bột."
  },
  "g5-fair-pour": {
    "id": "g5-fair-pour",
    "grade": 5,
    "chapter": 2,
    "number": 3,
    "title": "Chiếc bình chia đều",
    "topics": [
      "G05T05"
    ],
    "speaker": "An",
    "dialogue": "Có 3,6 lít nước quả, mỗi chai chứa 0,3 lít. Mình chia thành các chai đủ dung tích cho quầy nhé.",
    "hints": [
      "Mỗi lần rót lấy đi đúng 0,3 lít.",
      "Đổi 3,6 : 0,3 thành 36 : 3; kiểm bằng số chai × 0,3."
    ],
    "solution": "3,6 : 0,3 = 12; 12 × 0,3 = 3,6. Tùy chọn máy ngược x × 0,3 = 3,6, x = 12; dùng số nguyên mililít để kiểm trạng thái rót."
  },
  "g5-fair-ratio": {
    "id": "g5-fair-ratio",
    "grade": 5,
    "chapter": 2,
    "number": 4,
    "title": "Hai quầy cùng chia bánh",
    "topics": [
      "G05T07"
    ],
    "speaker": "Bình",
    "dialogue": "Hai quầy chia 40 chiếc bánh theo tỉ số 2 : 3. Cậu xếp các phần bằng nhau để quầy nào cũng nhận đúng nhé.",
    "hints": [
      "Hai số trong tỉ số đếm số phần của mỗi quầy.",
      "Tổng dùng 2 + 3 phần; hiệu dùng 3 − 2 phần."
    ],
    "solution": "Tổng–tỉ: một phần 40/5 = 8; An 16, Bình 24. Hiệu–tỉ: một phần 8/(3−2) = 8; vẫn 16 và 24. Tùy chọn rút về đơn vị: 5 khay có 40 bánh → 1 khay 8 → 3 khay 24."
  },
  "g5-fair-data": {
    "id": "g5-fair-data",
    "grade": 5,
    "chapter": 2,
    "number": 5,
    "title": "Bảng bình chọn món yêu thích",
    "topics": [
      "G05T14"
    ],
    "speaker": "An",
    "dialogue": "40 bạn vừa bình chọn mỗi bạn một món. Mình dựng biểu đồ để chọn thực đơn cho lần hội chợ sau nhé.",
    "hints": [
      "Xem tổng phiếu và chú giải trước.",
      "Tỉ lệ = số phần đang xét : tổng số; lượt quay là dữ liệu đã quan sát."
    ],
    "solution": "20/40 = 50%, 12/40 = 30%, 8/40 = 20%; xanh 6/10 = 60% của 10 lượt đã ghi. Không kết luận lượt tới chắc chắn xanh hoặc buộc 10 lượt sau phải có 6 xanh. Nhật ký là dữ liệu mẫu có sẵn, không giả làm lượt ngẫu nhiên vừa sinh."
  },
  "g5-garden-units": {
    "id": "g5-garden-units",
    "grade": 5,
    "chapter": 3,
    "number": 1,
    "title": "Hai thước đo khác nhau",
    "topics": [
      "G05T06"
    ],
    "speaker": "An",
    "dialogue": "Phiếu đất dùng héc-ta, còn bình tưới dùng lít. Mình chọn đúng thước đo cho từng việc nhé.",
    "hints": [
      "Đất phủ mặt phẳng; nước chiếm không gian.",
      "1 ha = 10.000 m²; 1 m³ = 1.000 dm³; 1 dm³ = 1 lít."
    ],
    "solution": "0,025 ha = 250 m²; 12 dm³ = 12 lít = 0,012 m³. Tùy chọn: 1 km² = 100 ha; 0,02 km² = 2 ha. Không nhân 10 cho mọi đổi đơn vị."
  },
  "g5-garden-triangle": {
    "id": "g5-garden-triangle",
    "grade": 5,
    "chapter": 3,
    "number": 2,
    "title": "Mái che tam giác nghiêng",
    "topics": [
      "G05T09"
    ],
    "speaker": "Bình",
    "dialogue": "Mái che bị nghiêng nên chiều cao nằm ngoài đáy. Cậu giúp tớ đặt thước vuông góc thay vì đo cạnh xiên nhé.",
    "hints": [
      "Chiều cao tới đường chứa đáy, không bắt buộc tới bên trong đoạn đáy.",
      "S = đáy × cao : 2; cùng chiều cao thì so độ dài hai đáy."
    ],
    "solution": "h = 4 m, S = 6 × 4 / 2 = 12 m². M(3;0), AM = MB = 3, mỗi phần 6 m². Tọa độ là thông tin cho người vẽ SVG; trẻ đọc các đoạn và số ô, không cần học tọa độ phẳng."
  },
  "g5-garden-circle": {
    "id": "g5-garden-circle",
    "grade": 5,
    "chapter": 3,
    "number": 3,
    "title": "Bánh xe và bồn hoa tròn",
    "topics": [
      "G05T11"
    ],
    "speaker": "An",
    "dialogue": "Bánh xe đo đường kính 1 m sẽ lăn được bao xa sau một vòng? Xong rồi mình đo bồn hoa tròn nhé.",
    "hints": [
      "Lăn một vòng là trải chu vi.",
      "C = d × 3,14; S = r × r × 3,14."
    ],
    "solution": "Bánh d = 1 → C = 3,14 m. Bồn r = 2 → C = 12,56 m và S = 12,56 m²; số bằng nhau ở ví dụ này nhưng đơn vị và đại lượng khác nhau. Tùy chọn vành khăn R = 3, r = 2 → 15,70 m²; bán nguyệt r = 2 → diện tích 6,28 m², chu vi gồm cung và đường kính = 10,28 m."
  },
  "g5-garden-box": {
    "id": "g5-garden-box",
    "grade": 5,
    "chapter": 3,
    "number": 4,
    "title": "Chiếc hộp có thể mở phẳng",
    "topics": [
      "G05T12"
    ],
    "speaker": "Bình",
    "dialogue": "Hộp mô hình dài 4 dm, rộng 3 dm, cao 2 dm. Mở từng mặt rồi xếp khối để biết cần bao nhiêu tấm và bao nhiêu chỗ chứa nhé.",
    "hints": [
      "Diện tích đếm mặt; thể tích đếm khối.",
      "Sxq = 2(d + r)h; Stp = Sxq + 2dr; V = drh."
    ],
    "solution": "Bốn mặt bên: 8 + 6 + 8 + 6 = 28 dm²; hai đáy 12 + 12, toàn phần 52 dm²; thể tích 24 dm³. Hộp bỏ nắp có diện tích vật liệu 40 dm². Bỏ qua độ dày và mép dán, nêu rõ trên phiếu. Tùy chọn lập phương cạnh 2 dm: Sxq 16, Stp 24 dm², V 8 dm³."
  },
  "g5-garden-finale": {
    "id": "g5-garden-finale",
    "grade": 5,
    "chapter": 3,
    "number": 5,
    "title": "Ghép góc vườn hoàn chỉnh",
    "topics": [
      "G05T06",
      "G05T09",
      "G05T11",
      "G05T12"
    ],
    "speaker": "An",
    "dialogue": "Mái che, bồn tròn và bể mô hình đều đã có bản vẽ. Mình kiểm tra lần cuối trước khi bàn giao cho cô Mai nhé!",
    "hints": [
      "Chọn đúng loại thước cho từng bộ phận.",
      "Mái dùng diện tích; dây dùng chu vi; nước dùng thể tích."
    ],
    "solution": "Mái 6 m²; dây 6,28 m; nước 12 dm³ = 12 lít, bằng nửa sức chứa bể 24 dm³. Đúng cả ba thì ráp mô hình và Cây Mầm nở hoa."
  },
  "g6-elevator": {
    "id": "g6-elevator",
    "grade": 6,
    "chapter": 1,
    "number": 1,
    "title": "Thang máy tìm chìa",
    "topics": [
      "G06T06"
    ],
    "speaker": "Bình",
    "dialogue": "Buồng mô phỏng ở tầng −3. Mình lên 7 tầng lấy chìa ở +4, rồi xuống 9 tầng tới kho bản đồ nhé.",
    "hints": [
      "Lên là tăng, xuống là giảm.",
      "−3 + 7, rồi lấy kết quả trừ 9; ba lần −2 là 3 × (−2)."
    ],
    "solution": "+4 rồi −5; tổng biến thiên 7 − 9 = −2 tầng. Ba gói pin: 3 × (−2) = −6, chia ngược −6 : 3 = −2. Không yêu cầu một chuỗi nút duy nhất nếu đã ghé đúng mốc và đạt đích."
  },
  "g6-gears": {
    "id": "g6-gears",
    "grade": 6,
    "chapter": 1,
    "number": 2,
    "title": "Hai vòng máy đồng bộ",
    "topics": [
      "G06T04"
    ],
    "speaker": "An",
    "dialogue": "Hai vòng máy có chu kỳ 8 và 12 nhịp. Tìm lần đầu cả hai cùng về vạch xuất phát, rồi chia vật tư cho các đội nhé.",
    "hints": [
      "Tìm nhịp cùng lặp đầu tiên lớn hơn 0; còn chia túi thì tìm số chia chung.",
      "Chu kỳ dùng BCNN; số túi lớn nhất dùng ƯCLN."
    ],
    "solution": "BCNN(8,12) = 24, tương ứng 3 và 2 vòng; ƯCLN(8,12) = 4 túi, mỗi túi 2 bút + 3 thẻ."
  },
  "g6-scale": {
    "id": "g6-scale",
    "grade": 6,
    "chapter": 1,
    "number": 3,
    "title": "Cân cổ và thanh hiệu chỉnh",
    "topics": [
      "G06T07"
    ],
    "speaker": "Bình",
    "dialogue": "Cân giúp mình gộp hai lượng pha lê. Thanh bên cạnh ghi phần năng lượng tăng hoặc giảm, nên có cả phân số âm nữa.",
    "hints": [
      "Chia thanh theo cùng đơn vị phần tư.",
      "1/2 = 2/4; cộng số có dấu sau khi quy đồng."
    ],
    "solution": "Cân cần 5/4 kg; thanh năng lượng −3/4 + 1/2 = −1/4. Tùy chọn nhân/chia trên thanh: (−3/4) × 2 = −3/2; (−3/4) : (1/2) = −3/2. Không gộp kết quả hai mô hình thành một đại lượng."
  },
  "g6-laser": {
    "id": "g6-laser",
    "grade": 6,
    "chapter": 1,
    "number": 4,
    "title": "Tia sáng và thước góc",
    "topics": [
      "G06T12"
    ],
    "speaker": "An",
    "dialogue": "Tấm bản đồ chỉ hiện dưới tia sáng của mô hình. Đặt tâm thước đúng chỗ rồi chỉnh góc kề bù với 50° nhé.",
    "hints": [
      "Hai cạnh ngoài phải là hai tia đối nhau.",
      "Góc bẹt bằng 180°; phần còn lại là 180° − 50°."
    ],
    "solution": "∠COD = 130°, là góc tù; ∠AOD = 50°. Cần vẽ tia và thang đo nhất quán trước khi tái dùng hướng xoay cũ."
  },
  "g6-vault": {
    "id": "g6-vault",
    "grade": 6,
    "chapter": 1,
    "number": 5,
    "title": "Ngăn bản đồ số học",
    "topics": [
      "G06T03"
    ],
    "speaker": "Bình",
    "dialogue": "Mã ngăn là số lớn nhất có ba chữ số khác nhau, bắt đầu bằng 4, chia hết cho 5 và 9. Mở xong mình còn phải tìm các thẻ số nguyên tố nữa.",
    "hints": [
      "Chữ số tận cùng và tổng chữ số cho hai điều kiện khác nhau.",
      "Chia hết 5: cuối 0 hoặc 5; chia hết 9: tổng chữ số chia hết 9. Nguyên tố có đúng hai ước dương."
    ],
    "solution": "Các mã hợp lệ 405, 450, 495; lớn nhất 495. Nguyên tố 1–20: 2, 3, 5, 7, 11, 13, 17, 19; 1 không phải nguyên tố. 495 = 3² × 5 × 11. Tùy chọn dấu hiệu chia hết 2 và 3 với 450: chẵn và tổng chữ số 9."
  },
  "g6-station-sets": {
    "id": "g6-station-sets",
    "grade": 6,
    "chapter": 2,
    "number": 1,
    "title": "Thẻ thành viên hai đội",
    "topics": [
      "G06T01"
    ],
    "speaker": "Bình",
    "dialogue": "Đội đo nước có An, Bình, Chi; đội vẽ bản đồ có Bình, Dũng. Mỗi bạn chỉ có một thẻ, cậu xếp giúp vào hai vòng nhé.",
    "hints": [
      "Bạn thuộc cả hai đội nằm ở đâu?",
      "Phần giao chỉ đếm một lần trong hợp."
    ],
    "solution": "A∩B = {Bình}; A∪B = {An, Bình, Chi, Dũng}, 4 người; chỉ A có An, Chi; chỉ B có Dũng; Hà ngoài hợp. Bình ∈ A, Hà ∉ A. Không coi ngoài hai vòng là “không thuộc bất kỳ tập hợp nào”."
  },
  "g6-station-powers": {
    "id": "g6-station-powers",
    "grade": 6,
    "chapter": 2,
    "number": 2,
    "title": "Máy nhân đôi năng lượng",
    "topics": [
      "G06T02"
    ],
    "speaker": "An",
    "dialogue": "Mỗi nhịp máy nhân đôi số ô sáng. Mình chạy ba nhịp rồi mở các lớp ngoặc theo đúng thứ tự nhé.",
    "hints": [
      "Số mũ đếm số thừa số bằng nhau.",
      "Tính ngoặc trong, lũy thừa rồi thực hiện nhân chia trước cộng trừ trong từng nhóm."
    ],
    "solution": "2³ = 8; (5−3)=2; [8−2]=6; {3+6}=9; 2×9=18. Chấp nhận tính 2³ trước (5−3) vì hai nhánh độc lập; không ép một trình tự duy nhất không cần thiết."
  },
  "g6-station-depth": {
    "id": "g6-station-depth",
    "grade": 6,
    "chapter": 2,
    "number": 3,
    "title": "Cặp tín hiệu qua mực nước",
    "topics": [
      "G06T05"
    ],
    "speaker": "Bình",
    "dialogue": "Mặt nước là mốc 0; điểm dưới nước mang số âm. Đặt tín hiệu đối của −4 rồi so hai vị trí −12 và −4 nhé.",
    "hints": [
      "Số đối ở hai phía của 0, cách 0 bằng nhau.",
      "Bên phải lớn hơn; khoảng cách đến 0 không âm."
    ],
    "solution": "Số đối −4 là +4; −12 < −4; |−12| = 12, khoảng cách tới mốc 0 là 12 m. Không gọi “độ sâu −12 m”; gọi tọa độ cao độ −12 m, sâu 12 m dưới mốc."
  },
  "g6-station-budget": {
    "id": "g6-station-budget",
    "grade": 6,
    "chapter": 2,
    "number": 4,
    "title": "Phiếu mua cảm biến",
    "topics": [
      "G06T08"
    ],
    "speaker": "An",
    "dialogue": "Phiếu cảm biến giá 200.000 đồng, giảm 10% rồi cộng 10% phí trên giá đã giảm. Mình kiểm tra thứ tự để không vượt quỹ nhé.",
    "hints": [
      "Mỗi phần trăm đang tính trên số tiền nào?",
      "Giảm còn 90%; sau đó nhân 110% của số tiền còn lại."
    ],
    "solution": "200.000×0,9 = 180.000; phí 18.000; tổng 198.000 đồng. Quỹ 190.000 − 198.000 = −8.000 đồng = −8 nghìn đồng. Tỉ số tổng/giá gốc = 99%, không phải 100%. Hoàn thành khi hóa đơn và phần thiếu đúng; cô phụ trách điều chỉnh phương án, trẻ không phải vay tiền."
  },
  "g6-station-chance": {
    "id": "g6-station-chance",
    "grade": 6,
    "chapter": 2,
    "number": 5,
    "title": "Nhật ký rút thẻ tín hiệu",
    "topics": [
      "G06T14"
    ],
    "speaker": "Bình",
    "dialogue": "Máy mô phỏng rút một thẻ rồi bỏ lại hộp trước lượt sau. Mình ghi số lượt xanh đã quan sát, đừng đoán chắc màu lượt tới nhé.",
    "hints": [
      "Mẫu số là tổng số lần thử.",
      "Cộng số lần xanh và tổng số lượt trước khi tính tỉ số mới."
    ],
    "solution": "Nhật ký mẫu 6/10 = 0,6 = 60%; sau bổ sung 11/20 = 0,55 = 55%. Lượt ngẫu nhiên dùng tỉ số tính từ nhật ký hiện tại, không so cứng với 55%. 0 lượt hiển thị “chưa có dữ liệu”, không tính 0/0; không khẳng định càng thử nhiều tỉ số luôn gần 1/2 hơn ở mọi bước."
  },
  "g6-city-tiles": {
    "id": "g6-city-tiles",
    "grade": 6,
    "chapter": 3,
    "number": 1,
    "title": "Sân chữ L và đường viền",
    "topics": [
      "G06T09"
    ],
    "speaker": "Bình",
    "dialogue": "Sân 8 × 6 m khuyết một góc 3 × 2 m. Cậu lát phần còn lại rồi đo riêng đường bao nhé.",
    "hints": [
      "Tách phần phủ và đường bao thành hai việc.",
      "Diện tích lấy hình lớn trừ phần khuyết; chu vi cộng các đoạn biên."
    ],
    "solution": "S = 8×6 − 3×2 = 42 m²; đường bao theo thứ tự dài 8, 4, 3, 2, 5, 6 m nên P = 28 m. Chu vi bằng hình chữ nhật gốc trong đúng trường hợp khuyết góc này; không khái quát mọi phần khuyết đều giữ chu vi."
  },
  "g6-city-symmetry": {
    "id": "g6-city-symmetry",
    "grade": 6,
    "chapter": 3,
    "number": 2,
    "title": "Hai kiểu gương của cổng",
    "topics": [
      "G06T10"
    ],
    "speaker": "An",
    "dialogue": "Cổng có một mẫu gấp theo trục và một mẫu quay nửa vòng quanh tâm. Mình thử riêng hai cách nhé.",
    "hints": [
      "Gấp gương khác quay nửa vòng.",
      "Qua trục dọc giữ hàng, đổi phía cùng khoảng cách; qua tâm đổi cả phía ngang và dọc."
    ],
    "solution": "Ảnh qua trục {(2;1), (1;2), (2;−1)}; ảnh qua tâm {(-1;−1), (-2;−1), (-1;−2)}. Hình có trục không tự động có tâm; không chấp nhận chỉ phản chiếu ngang cho bài tâm."
  },
  "g6-city-midpoint": {
    "id": "g6-city-midpoint",
    "grade": 6,
    "chapter": 3,
    "number": 3,
    "title": "Trạm nằm giữa hai đầu đường",
    "topics": [
      "G06T11"
    ],
    "speaker": "Bình",
    "dialogue": "Trên đường thẳng, A ở mốc 2 km và B ở mốc 10 km. Đặt trạm M nằm giữa và cách đều hai đầu nhé.",
    "hints": [
      "Khoảng đường từ 2 tới 10 dài bao nhiêu?",
      "Chia AB làm hai phần bằng nhau, rồi tính vị trí tính từ A."
    ],
    "solution": "AB = 8 km; AM = MB = 4 km; M ở mốc 6 km. Tia AB bắt đầu A, qua B và tiếp tục sau B; đoạn AB không kéo dài qua hai đầu."
  },
  "g6-city-chart": {
    "id": "g6-city-chart",
    "grade": 6,
    "chapter": 3,
    "number": 4,
    "title": "Biểu đồ vật liệu hai ngày",
    "topics": [
      "G06T13"
    ],
    "speaker": "An",
    "dialogue": "Ba đội ghi số cây trong hai ngày. Mình xem đội nào tăng nhiều nhất để bố trí người hỗ trợ nhé.",
    "hints": [
      "Đọc chú giải ngày trước khi so.",
      "Độ tăng = ngày 2 − ngày 1; biểu tượng có giá trị theo chú giải."
    ],
    "solution": "A tăng 6, B tăng 3, C tăng 9; C tăng nhiều nhất dù B có số cây ngày 2 cao nhất. Tổng ngày 1 = 39, ngày 2 = 57, tăng 18. Biểu đồ tranh ngày 2 có 6, 7, 6 biểu tượng."
  },
  "g6-city-finale": {
    "id": "g6-city-finale",
    "grade": 6,
    "chapter": 3,
    "number": 5,
    "title": "Bàn giao quảng trường Mầm",
    "topics": [
      "G06T04",
      "G06T09",
      "G06T11",
      "G06T13"
    ],
    "speaker": "Bình",
    "dialogue": "Bản vẽ cuối có sân, trạm nước và các phần cây giống. Cậu kiểm từng mục để mình bàn giao cả mô hình cùng số liệu nhé!",
    "hints": [
      "Dùng lại bốn công cụ đã quen.",
      "Trừ phần khuyết; chia đôi đoạn; chia đều theo ƯCLN; đọc lại tổng trong bảng."
    ],
    "solution": "S = 24−2 = 22 m²; M ở mốc 5, cách mỗi đầu 3 đơn vị; ƯCLN(18,24)=6 khay, mỗi khay 3 cây hoa + 4 cây lá; tổng 42 cây, 7 cây/khay. Khi tất cả khớp, sa bàn sáng và Cây Mầm nở hoa."
  }
};
