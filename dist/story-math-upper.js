// One opening problem per topic. Reveal the reasoning only after the question.
export const upperStories = {
  // Lớp 7
  G07T01: {
    title: 'Robot có qua vạch đích?',
    scene: 'Robot của em đi theo chiều tăng trên một trục số. Vạch đích ở mốc 0.',
    goal: 'Em cần biết có phải cho robot chạy tiếp để qua đích không.',
    question: 'Robot ở mốc −3/4 m rồi tiến thêm 5/6 m về phía các số lớn hơn. Nó dừng ở đâu so với đích?',
    steps: [
      'Từ −3/4 m về 0 cần đi 3/4 m. Quy đồng mẫu số, 3/4 m bằng 9/12 m.',
      'Robot đi được 5/6 m, tức 10/12 m. Đi tới vạch mất 9/12 m nên robot đi thêm 10/12 − 9/12 = 1/12 m sau vạch.',
      'Đi lùi 1/12 m từ chỗ dừng thì vừa về 0. Vậy robot đã qua đích 1/12 m.'
    ],
    takeaway: 'Khi đi qua mốc 0, dấu của kết quả cho biết em dừng ở phía nào.'
  },
  G07T02: {
    title: 'Tấm kính có lọt qua khung?',
    scene: 'Tiệm kính báo một tấm kính vuông có diện tích 2 m². Khung trưng bày hình vuông có lòng rộng 1,42 m mỗi cạnh.',
    goal: 'Em muốn lắp kính vào khung, các cạnh kính song song với cạnh khung.',
    question: 'Cạnh tấm kính dài hơn hay ngắn hơn 1,42 m? Em có cần cắt bớt không?',
    steps: [
      'Cạnh kính dài √2 m vì diện tích hình vuông bằng cạnh nhân với chính nó.',
      'Bình phương hai số gần đó, em được 1,41² = 1,9881 và 1,42² = 2,0164.',
      'Số 2 nằm giữa hai kết quả, nên 1,41 < √2 < 1,42. Tấm kính lọt vào khung.'
    ],
    takeaway: 'Muốn so sánh một căn bậc hai với một độ dài dương, em có thể so sánh bình phương của chúng.'
  },
  G07T03: {
    title: 'Viên bi nào gần tâm hơn?',
    scene: 'Em và Quân lăn bi trên một đường thẳng đi qua tâm bia. Lấy tâm bia làm mốc 0, bi của em dừng ở −2,8 cm, bi của Quân ở 3,1 cm.',
    goal: 'Bạn nào có viên bi gần tâm hơn sẽ được chơi trước ở vòng sau.',
    question: 'Ai thắng và gần tâm hơn bao nhiêu?',
    steps: [
      'Khoảng cách tới tâm là giá trị tuyệt đối của tọa độ. Bi của em cách tâm 2,8 cm, bi của Quân cách tâm 3,1 cm.',
      'Vì 2,8 < 3,1 nên em thắng. Em gần tâm hơn 3,1 − 2,8 = 0,3 cm.',
      'Nếu bi của em dừng xa tâm thêm 0,3 cm thì hai viên bi sẽ cách tâm bằng nhau vì 2,8 + 0,3 = 3,1.'
    ],
    takeaway: 'Trên trục số, khoảng cách từ một điểm đến mốc 0 bằng giá trị tuyệt đối của tọa độ điểm đó.'
  },
  G07T04: {
    title: 'Giữ đúng màu phông sân khấu',
    scene: 'Nhóm mỹ thuật đã chọn được một màu xanh lá ưng ý bằng cách pha 2 phần sơn xanh dương với 3 phần sơn vàng.',
    goal: 'Để sơn cả phông mà vẫn giữ đúng màu mẫu, nhóm cần pha một mẻ lớn hơn.',
    question: 'Muốn pha 15 lít sơn theo tỉ lệ xanh dương và vàng là 2 : 3, em cần bao nhiêu lít mỗi màu?',
    steps: [
      'Cứ 2 phần xanh dương đi với 3 phần vàng. Một mẻ gồm 2 + 3 = 5 phần bằng nhau.',
      'Mỗi phần là 15 : 5 = 3 lít. Đong 2 × 3 = 6 lít xanh dương và 3 × 3 = 9 lít vàng.',
      'Cả mẻ có 6 + 9 = 15 lít và 6 : 9 rút gọn thành 2 : 3.'
    ],
    takeaway: 'Khi chia một tổng theo tỉ lệ, hãy cộng số phần trước rồi tìm lượng ứng với một phần.'
  },
  G07T05: {
    title: 'In kịp giờ đón khách',
    scene: 'Một máy in chạy đều mất 30 phút để in đủ số tờ rơi cho lớp. Phòng thiết bị có thêm nhiều máy cùng tốc độ.',
    goal: 'Em cần in xong trước khi đón khách sau 12 phút nữa.',
    question: 'Nếu các máy cùng bắt đầu và chia đều việc in, em cần dùng ít nhất bao nhiêu máy tất cả?',
    steps: [
      'Hai máy chia đôi công việc nên cần 30 : 2 = 15 phút. Như vậy vẫn trễ.',
      'Ba máy chia đều công việc thì cần 30 : 3 = 10 phút, kịp trước giờ đón khách 2 phút.',
      'Hai máy chưa kịp còn ba máy đã kịp, vậy cần ít nhất 3 máy.'
    ],
    takeaway: 'Với cùng lượng việc và các máy chạy đều như nhau, số máy nhân với thời gian là một hằng số.'
  },
  G07T06: {
    title: 'Chọn quầy thuê giày trượt',
    scene: 'Sân trượt có hai quầy cho thuê giày theo giờ. Quầy A thu 20 nghìn đồng lúc nhận giày rồi thêm 5 nghìn mỗi giờ, quầy B thu 9 nghìn mỗi giờ và miễn phí nhận giày.',
    goal: 'Quầy A có phí nhận giày cao hơn nhưng giá mỗi giờ lại thấp hơn. Em muốn biết thuê bao lâu thì bù được khoản phí ban đầu.',
    question: 'Hai quầy tính giá bằng nhau khi em thuê mấy giờ?',
    steps: [
      'Gọi x là số giờ thuê. Tính theo nghìn đồng, em trả 20 + 5x ở A và 9x ở B. Số tiền chênh lệch là 20 + 5x − 9x = 20 − 4x.',
      'Hai giá bằng nhau khi chênh lệch bằng 0. Từ 20 − 4x = 0 suy ra 4x = 20, nên x = 20 : 4 = 5.',
      'Thuê 5 giờ ở A hết 20 + 5 × 5 = 45 nghìn đồng. Ở B cũng hết 9 × 5 = 45 nghìn đồng.'
    ],
    takeaway: 'Để tìm lúc hai biểu thức bằng nhau, hãy tìm nghiệm của đa thức hiệu.'
  },
  G07T07: {
    title: 'Chỉnh hai đường kẻ sân',
    scene: 'Lớp em dùng băng dính để kẻ hai đường biên thẳng trên sân. Một đường phấn cắt cả hai đường biên.',
    goal: 'Em muốn kiểm tra hai đường biên có song song trước khi dán cố định.',
    question: 'Hai góc trong cùng phía của đường phấn lần lượt là 68° và 112°. Hai đường biên đã song song chưa?',
    steps: [
      'Nhìn vào phần nằm giữa hai đường biên. Hai góc được đo ở cùng một phía của đường phấn.',
      'Cộng hai số đo, em được 68° + 112° = 180°.',
      'Hai góc trong cùng phía bù nhau, nên hai đường biên song song. Em có thể giữ nguyên vị trí băng dính.'
    ],
    takeaway: 'Khi một đường thẳng cắt hai đường khác, một cặp góc trong cùng phía có tổng 180° là dấu hiệu nhận ra hai đường song song.'
  },
  G07T08: {
    title: 'Hai lá cờ có chồng khít?',
    scene: 'Tổ em cắt hai lá cờ tam giác, mỗi lá có cạnh đáy dài 24 cm. Hai góc ở đáy lá thứ nhất là 50° và 70°.',
    goal: 'Em muốn dùng chung một khuôn in cho cả hai lá cờ, kể cả khi cần lật khuôn.',
    question: 'Lá thứ hai cũng có đáy 24 cm, góc ở đầu trái của đáy là 50° và góc ở đỉnh đối diện đáy là 60°. Hai lá có chồng khít được không?',
    steps: [
      'Ba góc trong một tam giác cộng lại bằng 180°. Góc còn thiếu ở đáy lá thứ hai bằng 180° − 50° − 60° = 70°.',
      'Cả hai lá đều có cạnh 24 cm nằm giữa hai góc 50° và 70°.',
      'Hai tam giác bằng nhau theo trường hợp góc – cạnh – góc. Một khuôn dùng được cho cả hai lá.'
    ],
    takeaway: 'Nếu biết hai góc của một tam giác, hãy tính góc còn lại để tìm đúng hai góc kề cạnh cần so sánh.'
  },
  G07T09: {
    title: 'Chiếc móc treo tấm biển',
    scene: 'Tấm biển tam giác làm từ một tấm gỗ đồng chất, dày đều. Em đã kẻ trung tuyến từ đỉnh A đến trung điểm M của cạnh đối diện.',
    goal: 'Em cần khoan lỗ ở điểm cân bằng để treo biển nằm ngang.',
    question: 'Trung tuyến AM dài 36 cm. Nếu đặt móc tại trọng tâm G của tấm biển thì móc cách đỉnh A bao nhiêu xăng-ti-mét?',
    steps: [
      'Trọng tâm nằm trên trung tuyến và chia trung tuyến theo tỉ lệ AG : GM = 2 : 1.',
      'Ba phần bằng nhau trải dài 36 cm nên mỗi phần dài 12 cm. Từ A đến G có hai phần, tức 24 cm.',
      'Từ G đến M còn 12 cm. Hai đoạn cộng lại đủ 36 cm và 24 gấp đôi 12.'
    ],
    takeaway: 'Khi đo từ đỉnh, trọng tâm nằm ở hai phần ba chiều dài trung tuyến.'
  },
  G07T10: {
    title: 'Ba que tre có dựng được khung?',
    scene: 'Em có hai que tre dài 5 cm và 8 cm. Trong hộp còn hai que dài 12 cm và 13 cm.',
    goal: 'Em chỉ được chọn thêm một que để ghép thành khung tam giác, không cắt hay bẻ que.',
    question: 'Với hai cạnh 5 cm và 8 cm, nên chọn que 12 cm hay 13 cm làm cạnh thứ ba?',
    steps: [
      'Hai que ngắn nối thẳng hàng dài 5 + 8 = 13 cm. Muốn tạo một góc, khoảng cách giữa hai đầu ngoài phải ngắn hơn 13 cm.',
      'Vì thế que 13 cm chỉ làm ba que nằm thẳng hàng. Que 12 cm ngắn hơn 13 cm và dài hơn 8 − 5 = 3 cm.',
      'Chọn que 12 cm. Khi đó ngay cả tổng hai cạnh ngắn nhất cũng dài hơn cạnh còn lại.'
    ],
    takeaway: 'Ba đoạn thẳng tạo được tam giác khi tổng độ dài hai đoạn ngắn nhất lớn hơn độ dài đoạn dài nhất.'
  },
  G07T11: {
    title: 'May vải cho lều đọc sách',
    scene: 'Một chiếc lều có dạng lăng trụ đứng, dài 2 m. Mặt trước và mặt sau là hai tam giác giống nhau, mỗi tam giác có hai cạnh mái dài 1,5 m.',
    goal: 'Em chỉ may hai tấm mái nghiêng, để hở hai đầu lều và bỏ qua mép may.',
    question: 'Tấm vải rộng 1,5 m và dài 4 m có đủ để phủ hai mái không?',
    steps: [
      'Trải phẳng hai mái được hai hình chữ nhật. Mỗi hình có diện tích 2 × 1,5 = 3 m².',
      'Cả hai mái cần 6 m². Tấm vải cũng có diện tích 1,5 × 4 = 6 m².',
      'Cắt ngang tấm vải tại mốc 2 m được đúng hai tấm 1,5 m × 2 m, nên vừa đủ.'
    ],
    takeaway: 'Khi tính vật liệu, hãy trải phẳng đúng những mặt cần phủ rồi kiểm tra cả cách cắt.'
  },
  G07T12: {
    title: 'Chọn tiết mục cho đêm hội',
    scene: 'Em phụ trách hỏi ý kiến cả khối về tiết mục khai mạc. Trong 30 bạn ở câu lạc bộ nhảy được hỏi, 24 bạn chọn nhảy hiện đại.',
    goal: 'Ban tổ chức cần biết liệu có thể dùng kết quả này để chốt tiết mục cho cả khối.',
    question: 'Trong nhóm được hỏi, bao nhiêu phần trăm chọn nhảy hiện đại? Em có thể dùng tỉ lệ ấy để kết luận cho cả khối không?',
    steps: [
      'Trong nhóm đã hỏi, tỉ lệ chọn nhảy hiện đại là 24 : 30 = 80%.',
      'Tất cả người trả lời đều tham gia câu lạc bộ nhảy. Các bạn ngoài câu lạc bộ chưa có cơ hội nêu ý kiến.',
      'Chưa thể kết luận cho toàn khối. Em có thể chọn ngẫu nhiên học sinh ở từng lớp rồi hỏi lại.'
    ],
    takeaway: 'Trước khi dùng một tỉ lệ cho cả tập thể, hãy kiểm tra xem nhóm được hỏi có đại diện cho tập thể ấy không.'
  },
  G07T13: {
    title: 'Chọn hộp rút thăm',
    scene: 'Ở quầy đổi quà, hộp A có 3 thẻ trúng và 7 thẻ trượt. Hộp B có 2 thẻ trúng và 3 thẻ trượt.',
    goal: 'Em chỉ được rút ngẫu nhiên một thẻ từ một hộp và muốn có cơ hội trúng cao hơn.',
    question: 'Nếu mỗi thẻ trong một hộp đều có cơ hội được rút như nhau, em chọn hộp nào?',
    steps: [
      'Ở hộp A, cơ hội trúng là 3/10. Ở hộp B, cơ hội trúng là 2/5.',
      'Quy đồng, 2/5 = 4/10. So với 3/10 thì 4/10 lớn hơn, nên chọn hộp B.',
      'Hộp B chỉ có hai thẻ trúng nhưng cũng chỉ có năm thẻ để rút. Em vẫn có thể rút phải thẻ trượt.'
    ],
    takeaway: 'Khi mỗi thẻ có cùng cơ hội được rút, hãy so tỉ lệ thẻ trúng trong từng hộp.'
  },
  // Lớp 8
  G08T01: {
    title: 'Đặt bìa cho hai mẫu thiệp',
    scene: 'Xưởng thủ công nhận làm 5 thiệp chữ nhật dài x cm, rộng y cm và 2 thiệp vuông cạnh x cm. Khách hủy 3 thiệp chữ nhật trước khi cắt bìa.',
    goal: 'Em cần sửa số liệu trên phiếu đặt bìa.',
    question: 'Bạn phụ trách ghi tổng diện tích bìa cần dùng là 4xy cm². Công thức này có đúng với mọi x và y dương không?',
    steps: [
      'Khách còn đặt 5 − 3 = 2 thiệp chữ nhật, cần 2xy cm² bìa. Hai thiệp vuông cần 2x² cm².',
      'Tổng diện tích là 2xy + 2x². Hai phần biến xy và x² khác nhau nên không thể cộng gộp thành 4xy.',
      'Thử x = 4 và y = 3. Diện tích thật là 24 + 32 = 56 cm², còn 4xy chỉ cho 48 cm².'
    ],
    takeaway: 'Chỉ gộp hệ số của các đơn thức có cùng phần biến, kể cả số mũ.'
  },
  G08T02: {
    title: 'Nới rộng sàn diễn',
    scene: 'Sàn diễn cũ là hình vuông cạnh 8 m. Ban tổ chức muốn tăng mỗi kích thước thêm 2 m để có chỗ cho dàn nhạc.',
    goal: 'Em cần biết phần sàn mới chiếm bao nhiêu mét vuông để đặt thêm thảm.',
    question: 'Khi cạnh hình vuông tăng từ 8 m lên 10 m, diện tích tăng bao nhiêu?',
    steps: [
      'Vẽ sàn cũ vào một góc sàn mới. Phần tăng thêm gồm hai dải 8 m × 2 m và một ô vuông 2 m × 2 m.',
      'Diện tích tăng 2 × 8 × 2 + 2² = 36 m².',
      'Kiểm tra bằng cách lấy diện tích mới trừ diện tích cũ, 10² − 8² = 36 m².'
    ],
    takeaway: 'Trong (a + b)² = a² + 2ab + b², phần 2ab chính là hai dải hình chữ nhật.'
  },
  G08T03: {
    title: 'Tính nhẩm số viên gạch viền',
    scene: 'Một bức tranh ghép hình vuông có 101 hàng, mỗi hàng 101 viên. Phần tranh ở giữa là hình vuông gồm 99 hàng, mỗi hàng 99 viên.',
    goal: 'Em cần đếm riêng số viên viền để chọn màu khác cho chúng.',
    question: 'Có cách nào tính 101² − 99² mà không phải nhân hai số lớn với chính chúng?',
    steps: [
      'Viết hiệu hai bình phương thành tích, 101² − 99² = (101 − 99) × (101 + 99).',
      'Hai thừa số là 2 và 200. Em cần 400 viên viền.',
      'Đếm hai hàng trên và dưới được 202 viên. Hai cạnh bên bỏ bốn góc đã tính có thêm 2 × 99 = 198 viên, vừa đủ 400.'
    ],
    takeaway: 'Khi hai số gần nhau, tách hiệu hai bình phương thành tích của hiệu và tổng giúp em tính nhẩm nhanh.'
  },
  G08T04: {
    title: 'Một dòng rút gọn bị thiếu',
    scene: 'Lúc chữa bài, Linh viết x(x − 1)/(x − 1) = x rồi kết luận đẳng thức đúng với mọi số thực x.',
    goal: 'Em muốn kiểm tra lời giải trước khi chép vào vở.',
    question: 'Có giá trị nào của x mà Linh cần loại không? Vì sao?',
    steps: [
      'Thử x = 1. Tử số và mẫu số đều bằng 0. Phép chia 0/0 không có nghĩa.',
      'Với x khác 1, ta chia cả tử và mẫu cho x − 1 được x. Vậy Linh cần ghi điều kiện x khác 1.',
      'Chẳng hạn khi x = 4, phân thức ban đầu bằng 12/3 = 4, khớp với kết quả rút gọn.'
    ],
    takeaway: 'Trước khi rút gọn phân thức, hãy ghi lại những giá trị làm mẫu ban đầu bằng 0.'
  },
  G08T05: {
    title: 'Tìm giá vé trên hóa đơn ướt',
    scene: 'Mưa làm nhòe đơn giá trên hóa đơn của nhóm em. Tổng tiền là 170 nghìn đồng, đã gồm 4 vé cùng giá và một khoản phí đặt vé chung 10 nghìn đồng.',
    goal: 'Một bạn muốn trả lại em đúng phần tiền của một vé, chưa tính phí.',
    question: 'Một vé giá bao nhiêu nghìn đồng?',
    steps: [
      'Gọi x là giá một vé, tính bằng nghìn đồng. Hóa đơn cho phương trình 4x + 10 = 170.',
      'Bỏ phí chung còn 4x = 160. Chia đều cho 4, em được x = 40.',
      'Thử lại, 4 × 40 + 10 = 170. Mỗi vé giá 40 nghìn đồng.'
    ],
    takeaway: 'Khi có một khoản phí chung, hãy tách khoản đó trước khi chia đều cho số món.'
  },
  G08T06: {
    title: 'Gặp nhau ở đâu trên đường đạp xe?',
    scene: 'Em và bạn xuất phát cùng lúc từ hai đầu một con đường dài 15 km, đạp xe về phía nhau. Em đi đều với vận tốc 12 km/h, bạn đi đều với vận tốc 18 km/h.',
    goal: 'Em muốn báo cho nhóm biết chỗ hai bạn sẽ gặp nhau để cả nhóm cùng nghỉ ở đó.',
    question: 'Sau bao lâu hai bạn gặp nhau và khi ấy em đã đi được bao xa?',
    steps: [
      'Gọi t là số giờ đã đi. Hai bạn đi được 12t và 18t km. Lúc gặp nhau, hai quãng đường cộng lại vừa đủ 15 km.',
      'Từ 12t + 18t = 15, em có 30t = 15, nên t = 0,5 giờ, tức 30 phút. Em đi được 12 × 0,5 = 6 km.',
      'Bạn kia đi 18 × 0,5 = 9 km. Hai đoạn 6 km và 9 km nối lại đúng 15 km.'
    ],
    takeaway: 'Hai người đi ngược chiều để gặp nhau có cùng thời gian di chuyển nếu cùng xuất phát và không nghỉ.'
  },
  G08T07: {
    title: 'Chọn gói thuê xe đạp',
    scene: 'Ở công viên, gói A thu 12 nghìn đồng phí mở khóa và 4 nghìn đồng mỗi giờ. Gói B miễn phí mở khóa nhưng thu 7 nghìn đồng mỗi giờ.',
    goal: 'Em dự định đạp xe 5 giờ và đang phân vân giữa hai gói.',
    question: 'Sau mấy giờ thì hai gói có giá bằng nhau? Đi 5 giờ nên chọn gói nào?',
    steps: [
      'Với x giờ, số tiền tính bằng nghìn đồng là A = 12 + 4x và B = 7x.',
      'Hai mức giá bằng nhau khi 12 + 4x = 7x, tức x = 4. Sau mốc này, mỗi giờ gói A tăng ít hơn gói B 3 nghìn đồng.',
      'Đi 5 giờ hết 32 nghìn đồng với gói A và 35 nghìn với gói B. Chọn A tiết kiệm 3 nghìn đồng.'
    ],
    takeaway: 'Giao điểm hai đường giá cho biết lúc chi phí bằng nhau, còn hệ số góc cho biết chi phí tăng nhanh thế nào.'
  },
  G08T08: {
    title: 'Hai thanh giằng của khung tranh',
    scene: 'Em đóng một khung tranh tứ giác ABCD. Hai thanh giằng AC và BD cắt nhau tại O, với OA = OC = 30 cm và OB = OD = 20 cm.',
    goal: 'Em muốn biết hai cặp cạnh đối đã song song chưa để lắp các dải nẹp.',
    question: 'Chỉ dựa vào các số đo trên, em có thể kết luận khung là hình bình hành không?',
    steps: [
      'Vì OA = OC nên O là trung điểm AC. Tương tự, OB = OD nên O là trung điểm BD.',
      'Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường là hình bình hành. Vậy AB song song CD và AD song song BC.',
      'Độ dài hai đường chéo là 60 cm và 40 cm. Chúng khác nhau nên khung này chưa phải hình chữ nhật.'
    ],
    takeaway: 'Muốn nhận ra hình bình hành, em có thể kiểm tra từng đường chéo có bị đường kia chia đôi hay không.'
  },
  G08T09: {
    title: 'Ô cửa có thật sự vuông?',
    scene: 'Bốn thanh gỗ dài bằng nhau đã được ghép thành một khung hình thoi. Đo theo hai đường chéo, em được 60 cm và 80 cm.',
    goal: 'Em định đặt một tấm kính hình vuông vào khung nên cần kiểm tra trước khi cắt kính.',
    question: 'Hai đường chéo dài 60 cm và 80 cm có thể thuộc cùng một hình vuông không?',
    steps: [
      'Trong một hình vuông, hai đường chéo có độ dài bằng nhau.',
      'Khung này có hai đường chéo chênh nhau 80 − 60 = 20 cm, nên chưa thể là hình vuông.',
      'Em cần chỉnh lại các góc của khung hình thoi đến khi hai đường chéo bằng nhau rồi mới đo để cắt kính.'
    ],
    takeaway: 'Bốn cạnh bằng nhau cho em một hình thoi, thêm hai đường chéo bằng nhau thì được hình vuông.'
  },
  G08T10: {
    title: 'Dây đèn có đủ dài?',
    scene: 'Sân khấu hình chữ nhật dài 12 m, rộng 5 m. Em có một dây đèn dài 14 m để căng thẳng từ một góc đến góc đối diện.',
    goal: 'Em cần chừa tổng cộng 1 m dây cho hai đầu nối.',
    question: 'Dây 14 m có đủ cho đường chéo của sân khấu 12 m × 5 m và 1 m dành cho đầu nối không?',
    steps: [
      'Đường chéo tạo với hai cạnh sân một tam giác vuông. Bình phương độ dài đường chéo là 12² + 5² = 169.',
      'Đường chéo dài √169 = 13 m. Cộng 1 m dành cho hai đầu nối, em cần 14 m.',
      'Dây vừa đủ nếu căng thẳng. Kiểm tra lại, 13² − 12² = 25 = 5².'
    ],
    takeaway: 'Trước khi dùng định lí Pythagore, hãy tìm góc vuông và xác định cạnh nào đối diện góc đó.'
  },
  G08T11: {
    title: 'Thanh ngang trên khung diều',
    scene: 'Khung diều có dạng tam giác ABC với đáy BC dài 80 cm. Em đánh dấu M, N lần lượt ở chính giữa hai cạnh AB, AC.',
    goal: 'Em muốn cắt một thanh tre nối M với N để giữ khung diều.',
    question: 'Thanh MN dài bao nhiêu và có song song với cạnh đáy BC không?',
    steps: [
      'Hai điểm M, N là trung điểm của hai cạnh tam giác. Đoạn nối chúng là đường trung bình.',
      'Đường trung bình song song với cạnh còn lại và dài bằng một nửa cạnh ấy. Vậy MN song song BC và dài 80 : 2 = 40 cm.',
      'Kiểm tra tỉ lệ, MN/BC = 40/80 = 1/2, bằng AM/AB.'
    ],
    takeaway: 'Trước khi lấy nửa độ dài cạnh đáy, hãy kiểm tra cả hai đầu thanh đều là trung điểm.'
  },
  G08T12: {
    title: 'Đo cây bằng bóng nắng',
    scene: 'Trên sân nằm ngang, cây phượng và một cây gậy cao 1,2 m đều đứng thẳng. Đo cùng lúc, em thấy bóng gậy dài 0,8 m và bóng cây dài 6 m.',
    goal: 'Em muốn ước lượng chiều cao cây mà không cần trèo lên.',
    question: 'Nếu các tia nắng song song, em tính được chiều cao cây phượng là bao nhiêu?',
    steps: [
      'Cây và gậy đều vuông góc với sân. Các tia nắng song song tạo hai tam giác vuông đồng dạng.',
      'Tỉ số chiều cao và chiều dài bóng là 1,2 : 0,8 = 1,5. Cây cao 6 × 1,5 = 9 m.',
      'Lấy 9 : 6 cũng được 1,5, đúng bằng tỉ số em đo ở gậy.'
    ],
    takeaway: 'Khi đo gián tiếp bằng bóng, em cần đo cùng lúc và ghép đúng chiều cao với bóng của từng vật.'
  },
  G08T13: {
    title: 'Giấy bọc mái tháp',
    scene: 'Mái một mô hình tháp là hình chóp tứ giác đều có cạnh đáy 12 cm. Trên mỗi mặt bên, đường cao kẻ từ đỉnh chóp xuống cạnh đáy dài 10 cm.',
    goal: 'Quầy làm mô hình tính tiền theo diện tích giấy thực sự dùng để bọc bốn mặt bên.',
    question: 'Bỏ qua mép dán và đáy tháp, em cần bao nhiêu xăng-ti-mét vuông giấy?',
    steps: [
      'Một mặt bên là tam giác có đáy 12 cm và chiều cao 10 cm. Diện tích một mặt bằng 12 × 10 : 2 = 60 cm².',
      'Bốn mặt bằng nhau cần 4 × 60 = 240 cm² giấy.',
      'Kiểm tra bằng cách ghép bốn mặt thành hai cặp. Mỗi cặp có diện tích bằng một hình chữ nhật 12 cm × 10 cm. Cả hai cặp cần 240 cm².'
    ],
    takeaway: 'Tính diện tích mặt bên hình chóp cần chiều cao của chính tam giác bên ấy.'
  },
  G08T14: {
    title: 'Vòng quay có bị lệch?',
    scene: 'Vòng quay ở hội chợ chia thành 4 ô bằng nhau, chỉ một ô tặng quà. Có 14 lượt trúng trong 40 lượt chơi đầu.',
    goal: 'Một bạn cho rằng vòng quay bị lệch vì số lượt trúng nhiều hơn dự tính.',
    question: 'Nếu các ô có cơ hội như nhau, xác suất trúng là bao nhiêu? Kết quả quan sát có đủ để kết luận vòng quay bị lệch không?',
    steps: [
      'Theo mô hình, xác suất trúng bằng 1/4 = 25%. Trong 40 lượt, số lần trúng dự kiến là 40 × 25% = 10.',
      'Tỉ lệ trúng quan sát được là 14/40 = 35%, cao hơn 10 điểm phần trăm.',
      'Chỉ với 40 lượt này, chưa thể khẳng định vòng quay bị lệch. Em có thể ghi thêm nhiều lượt để kiểm tra nhận xét của bạn.'
    ],
    takeaway: 'Xác suất thực nghiệm có thể khác xác suất dự đoán ngay cả khi các ô có cơ hội bằng nhau.'
  },
  // Lớp 9
  G09T01: {
    title: 'Quầy vé mất một cột số liệu',
    scene: 'Rạp chiếu phim của trường bán 30 vé, gồm vé học sinh giá 20 nghìn đồng và vé người lớn giá 35 nghìn đồng. Máy chỉ lưu được tổng tiền 750 nghìn đồng.',
    goal: 'Em cần khôi phục số vé mỗi loại để đối chiếu với hai tập cuống vé.',
    question: 'Rạp đã bán bao nhiêu vé học sinh và bao nhiêu vé người lớn?',
    steps: [
      'Gọi x, y lần lượt là số vé học sinh và người lớn. Đếm vé được x + y = 30. Đếm tiền theo nghìn đồng được 20x + 35y = 750.',
      'Nhân phương trình đầu với 20 rồi lấy phương trình tiền trừ đi, còn 15y = 150. Vậy y = 10 và x = 20.',
      'Có 20 vé học sinh và 10 vé người lớn. Kiểm tra, 20 × 20 + 35 × 10 = 750 nghìn đồng.'
    ],
    takeaway: 'Cùng một giao dịch có thể cho hai phương trình khi em đếm số món rồi tính tổng tiền.'
  },
  G09T02: {
    title: 'Ngân sách cho buổi làm gốm',
    scene: 'Xưởng gốm tính 120 nghìn đồng tiền thuê bàn cho cả nhóm và 35 nghìn đồng cho mỗi người tham gia. Quỹ lớp còn 400 nghìn đồng.',
    goal: 'Em muốn mời được nhiều bạn nhất mà vẫn đủ tiền thanh toán.',
    question: 'Nhóm có thể có tối đa bao nhiêu người?',
    steps: [
      'Gọi n là số người tham gia. Chi phí theo nghìn đồng không vượt quỹ khi 120 + 35n ≤ 400.',
      'Chuyển tiền bàn sang vế phải được 35n ≤ 280, nên n ≤ 8.',
      'Tám người hết đúng 400 nghìn đồng. Chín người sẽ cần 435 nghìn đồng. Vậy nhóm đông nhất có 8 người.'
    ],
    takeaway: 'Với câu hỏi “nhiều nhất”, hãy thử cả số vừa tìm được và số lớn hơn một đơn vị.'
  },
  G09T03: {
    title: 'Ghép hai đoạn dây chéo',
    scene: 'Trên bản thiết kế, hai đoạn dây cần nối tiếp có độ dài √18 m và √8 m. Trong kho có một cuộn dây dài 7 m.',
    goal: 'Em cần quyết định có phải lấy thêm dây trước khi ra sân lắp mô hình hay không.',
    question: 'Bỏ qua phần nối, cuộn dây có đủ dài không?',
    steps: [
      'Tách thừa số chính phương, √18 = √(9 × 2) = 3√2 và √8 = √(4 × 2) = 2√2.',
      'Tổng chiều dài là 5√2 m. Vì (5√2)² = 50 còn 7² = 49 nên 5√2 lớn hơn 7.',
      'Cuộn 7 m thiếu một chút. Tính gần đúng, 5√2 ≈ 7,07 m.'
    ],
    takeaway: 'Đưa các căn về cùng phần dưới dấu căn trước khi cộng, rồi so sánh chính xác trước khi làm tròn.'
  },
  G09T04: {
    title: 'Khuôn lập phương mới',
    scene: 'Xưởng đổ sáp đầy một khuôn hình lập phương có thể tích 216 cm³. Xưởng muốn làm khuôn mới cũng hình lập phương, có thể tích gấp 8 lần khuôn cũ.',
    goal: 'Thợ cần số đo cạnh của khuôn cũ và khuôn mới để cắt các tấm làm khuôn.',
    question: 'Mỗi khuôn có cạnh dài bao nhiêu xăng-ti-mét? Cạnh khuôn mới dài gấp mấy lần cạnh khuôn cũ?',
    steps: [
      'Cạnh khuôn cũ là ∛216 = 6 cm vì 6 × 6 × 6 = 216.',
      'Thể tích khuôn mới là 216 × 8 = 1 728 cm³. Cạnh khuôn mới dài 12 cm vì 12 × 12 × 12 = 1 728.',
      'Cạnh mới dài 12 : 6 = 2 lần cạnh cũ. Tăng mỗi chiều gấp đôi thì thể tích tăng 2³ = 8 lần.'
    ],
    takeaway: 'Tỉ số độ dài hai cạnh của hai khối lập phương bằng căn bậc ba của tỉ số thể tích tương ứng.'
  },
  G09T05: {
    title: 'Máng trượt ở hai phía',
    scene: 'Trên bản vẽ mặt cắt một máng trượt, đáy máng ở gốc tọa độ. Độ cao y mét tại vị trí ngang x mét được tính bằng y = x²/4.',
    goal: 'Em cần đánh dấu hai điểm cùng cao 1 m để dán vạch cảnh báo ở hai bên máng.',
    question: 'Hai điểm có độ cao 1 m nằm ở đâu và cách nhau bao xa?',
    steps: [
      'Thay y = 1 vào công thức, em được x²/4 = 1, hay x² = 4.',
      'Cả −2 và 2 đều có bình phương bằng 4. Hai điểm cần đánh dấu là (−2, 1) và (2, 1).',
      'Hai điểm cùng cao nên khoảng cách giữa chúng là 2 − (−2) = 4 m.'
    ],
    takeaway: 'Với đồ thị y = ax², hai giá trị x đối nhau cho cùng một độ cao.'
  },
  G09T06: {
    title: 'Tìm lại kích thước vườn rau',
    scene: 'Sổ làm vườn chỉ còn dòng ghi chu vi 34 m và diện tích 60 m² của một luống rau hình chữ nhật.',
    goal: 'Em cần biết hai kích thước để đặt lại khung che cho luống rau.',
    question: 'Luống rau dài và rộng bao nhiêu mét?',
    steps: [
      'Nửa chu vi là 17 m, nên hai kích thước có tổng 17 và tích 60.',
      'Hai kích thước là nghiệm của x² − 17x + 60 = 0 theo hệ thức Viète. Thử các cặp thừa số của 60, em thấy 5 + 12 = 17 nên (x − 5)(x − 12) = 0.',
      'Luống dài 12 m, rộng 5 m. Kiểm tra, 2 × (12 + 5) = 34 và 12 × 5 = 60.'
    ],
    takeaway: 'Khi biết tổng S và tích P của hai số, em có thể tìm chúng từ phương trình x² − Sx + P = 0.'
  },
  G09T07: {
    title: 'Chuyến thuyền giao sách',
    scene: 'Thuyền giao sách đi xuôi dòng 24 km hết 2 giờ, quay ngược lại cùng quãng đường hết 3 giờ. Tốc độ dòng nước và tốc độ thuyền so với nước đều không đổi.',
    goal: 'Bác lái muốn biết thuyền đi được bao xa trong một giờ trên hồ nước đứng yên.',
    question: 'Tốc độ riêng của thuyền và tốc độ dòng nước là bao nhiêu?',
    steps: [
      'Khi xuôi dòng, thuyền đi 24 : 2 = 12 km/h. Khi ngược dòng, thuyền đi 24 : 3 = 8 km/h.',
      'Gọi v là tốc độ riêng, u là tốc độ dòng nước. Ta có v + u = 12 và v − u = 8. Cộng hai phương trình được 2v = 20.',
      'Thuyền đi 10 km/h so với nước, dòng nước chảy 2 km/h. Quả thật, 10 + 2 = 12 và 10 − 2 = 8.'
    ],
    takeaway: 'Tính riêng vận tốc từng lượt từ quãng đường và thời gian trước khi lập hệ cho chuyển động xuôi và ngược dòng.'
  },
  G09T08: {
    title: 'Đo chiều cao cột cờ từ sân',
    scene: 'Trên mặt sân nằm ngang, em đứng cách chân cột cờ 12 m. Mắt em cao 1,5 m so với sân. Từ mắt em, hướng nhìn lên đỉnh cột tạo với phương ngang góc 45°.',
    goal: 'Cô phụ trách cần chiều cao từ mặt sân đến đỉnh cột để vẽ mô hình.',
    question: 'Từ vị trí đo này, em tính được cột cờ thẳng đứng cao bao nhiêu mét?',
    steps: [
      'Kẻ đường ngang từ mắt tới cột cờ. Phần cột cao hơn mắt là cạnh đối diện góc 45° trong một tam giác vuông.',
      'Gọi độ dài phần đó là h. Vì tan 45° = h/12 = 1 nên h = 12 m.',
      'Cộng thêm 1,5 m từ sân tới mắt, cột cao 13,5 m. Kiểm tra, (13,5 − 1,5) : 12 = 1.'
    ],
    takeaway: 'Đo chiều cao bằng góc nâng cần cộng cả độ cao của vị trí quan sát so với mặt đất.'
  },
  G09T09: {
    title: 'Đường cắt trên tấm gỗ tròn',
    scene: 'Một tấm gỗ tròn có bán kính 25 cm. Em kẻ đường cắt thẳng qua tấm gỗ, cách tâm 7 cm.',
    goal: 'Em muốn biết cạnh thẳng sau khi cắt có đủ dài để gắn một dải nẹp 47 cm hay không.',
    question: 'Đoạn cắt dài bao nhiêu và có gắn vừa dải nẹp không?',
    steps: [
      'Gọi A, B là hai đầu đoạn cắt. Từ tâm O hạ OH vuông góc AB. Khi đó OH = 7 cm và H là trung điểm AB.',
      'Trong tam giác vuông OHA, cạnh OA dài 25 cm. Suy ra AH = √(25² − 7²) = √576 = 24 cm.',
      'Đoạn AB dài 2 × 24 = 48 cm. Gắn dải nẹp 47 cm còn dư 1 cm trên cạnh gỗ.'
    ],
    takeaway: 'Đường vuông góc từ tâm đến một dây cung chia dây thành hai nửa bằng nhau.'
  },
  G09T10: {
    title: 'Góc nhìn hai ngọn đèn',
    scene: 'Trên vành một sân tròn có hai đèn A và B. Từ tâm O nhìn ra, góc AOB bằng 100°.',
    goal: 'Máy ảnh của em có góc mở 55°. Em định chụp cả hai đèn từ điểm C trên cung lớn AB.',
    question: 'Góc ACB bằng bao nhiêu? Nếu hướng ống kính theo tia phân giác của góc ACB, em có chụp được cả hai đèn không?',
    steps: [
      'Vì C nằm trên cung lớn nên góc nội tiếp ACB chắn cung nhỏ AB. Góc ở tâm chắn cùng cung này là 100°.',
      'Góc nội tiếp bằng một nửa góc ở tâm cùng chắn cung, nên góc ACB bằng 100° : 2 = 50°.',
      'Mỗi đèn cách hướng ngắm 50° : 2 = 25°. Máy thu được hình trong phạm vi 55° : 2 = 27,5° mỗi bên nên cả hai đèn đều lọt vào ảnh.'
    ],
    takeaway: 'Khi so góc ở tâm với góc nội tiếp, hãy kiểm tra chúng có cùng chắn một cung hay không.'
  },
  G09T11: {
    title: 'Xoay con dấu hoa tám cánh',
    scene: 'Trên mặt con dấu có tám cánh hoa giống hệt nhau, xếp đều quanh tâm. Em vừa in một bông hoa màu vàng.',
    goal: 'Em muốn xoay con dấu quanh tâm rồi in thêm một lớp màu đỏ trùng khít với bông hoa vừa in.',
    question: 'Em cần xoay ít nhất bao nhiêu độ theo chiều kim đồng hồ để một cánh đến đúng vị trí của cánh khác và cả bông hoa trùng lại?',
    steps: [
      'Một vòng đủ 360°. Tám cánh cách đều nhau chia vòng quay thành tám góc bằng nhau.',
      'Từ một cánh tới cánh kế tiếp là 360° : 8 = 45°. Quay 45° thì mỗi cánh thế vào vị trí cánh bên cạnh.',
      'Quay ít hơn 45° chưa đưa được đầu cánh tới đầu cánh kế tiếp. Tám lần quay 45° vừa đủ một vòng.'
    ],
    takeaway: 'Với n phần giống nhau xếp đều quanh tâm, góc từ một phần đến phần liền kề bằng 360° chia cho n.'
  },
  G09T12: {
    title: 'Dán nhãn quanh ống đựng bút',
    scene: 'Lớp em làm ống đựng bút hình trụ có đường kính ngoài 8 cm và chiều cao 10 cm. Nhãn giấy cần quấn kín quanh thân và chồng mép 1 cm theo chiều quấn.',
    goal: 'Em phải cắt nhãn hình chữ nhật đủ dài để dán kín, không phủ hai đáy.',
    question: 'Nhãn cần rộng và dài bao nhiêu xăng-ti-mét nếu lấy π ≈ 3,14?',
    steps: [
      'Trải phẳng mặt xung quanh, cạnh theo chiều cao của nhãn là 10 cm. Cạnh theo chiều quấn bằng chu vi đáy cộng phần chồng mép.',
      'Một vòng quanh ống dài khoảng 3,14 × 8 = 25,12 cm. Thêm 1 cm chồng mép được 26,12 cm.',
      'Cắt nhãn rộng 10 cm và dài khoảng 26,12 cm. Trừ mép dán đi còn đúng một vòng theo giá trị π đã chọn.'
    ],
    takeaway: 'Khi trải mặt xung quanh hình trụ, chiều quấn theo chu vi đáy và chiều còn lại theo chiều cao.'
  },
  G09T13: {
    title: 'Hai thủ môn cùng cứu được 12 quả',
    scene: 'Trong buổi tập, Hà cản được 12 trong 20 cú sút, còn Minh cản được 12 trong 15 cú sút.',
    goal: 'Huấn luyện viên muốn so tỉ lệ cản bóng thành công của hai bạn trong buổi này.',
    question: 'Bạn nào có tỉ lệ cản bóng thành công cao hơn và hơn bao nhiêu điểm phần trăm?',
    steps: [
      'Hà thành công 12/20 = 60% số lần. Minh thành công 12/15 = 80% số lần.',
      'Minh có tỉ lệ cản thành công cao hơn 80 − 60 = 20 điểm phần trăm.',
      'Kiểm tra lại, 60% của 20 và 80% của 15 đều bằng 12. Kết quả này chỉ mô tả buổi tập vừa xét.'
    ],
    takeaway: 'Khi số lần thử khác nhau, so tần số tương đối giúp em đặt hai kết quả về cùng thang đo.'
  },
  // Lớp 10
  G10T01: {
    title: 'Hai đội có thể tập chung lúc nào?',
    scene: 'Đội kịch tập từ 15 giờ đến 17 giờ, còn đội nhạc tập từ 16 giờ 30 đến 18 giờ cùng ngày. Hai đội cần ghép một cảnh có cả lời thoại và nhạc sống.',
    goal: 'Em phụ trách đặt phòng tập chung và muốn dùng trọn khoảng thời gian hai đội đều có mặt.',
    question: 'Hai đội có thể tập cùng nhau trong khoảng nào và có đủ 40 phút cho cảnh cuối không?',
    steps: [
      'Muốn có đủ cả hai đội thì phải đợi đến khi đội đến muộn hơn bắt đầu, tức 16 giờ 30.',
      'Đội kịch kết thúc lúc 17 giờ. Khoảng thời gian chung là từ 16 giờ 30 đến 17 giờ.',
      'Hai đội có 30 phút, còn thiếu 10 phút để tập trọn cảnh cuối.'
    ],
    takeaway: 'Giao của hai khoảng thời gian bắt đầu ở mốc muộn hơn và kết thúc ở mốc sớm hơn nếu hai khoảng có phần chung.'
  },
  G10T02: {
    title: 'Nên gói bao nhiêu phần quà?',
    scene: 'Quầy gây quỹ còn 12 quyển vở và 9 bút. Gói A cần 2 vở và 1 bút, gói B cần 1 vở và 2 bút.',
    goal: 'Hai loại bán cùng giá và khách sẽ mua hết, nên em muốn làm được nhiều gói nhất.',
    question: 'Em có thể làm tối đa bao nhiêu gói và nên làm mấy gói mỗi loại?',
    steps: [
      'Gọi x, y là số gói A và B, đều là số nguyên không âm. Vì có 12 vở và 9 bút nên 2x + y ≤ 12 và x + 2y ≤ 9.',
      'Cộng hai bất phương trình được 3(x + y) ≤ 21, nên nhiều nhất có 7 gói. Để đạt 7 gói phải dùng hết vở và bút. Thay y = 7 − x vào 2x + y = 12 được x + 7 = 12.',
      'Làm 5 gói A và 2 gói B dùng 2 × 5 + 2 = 12 vở và 5 + 2 × 2 = 9 bút. Vậy tối đa là 7 gói.'
    ],
    takeaway: 'Để chứng minh một số là lớn nhất, em cần chỉ ra cả giới hạn trên và một phương án đạt giới hạn đó.'
  },
  G10T03: {
    title: 'Chiếc máy ảnh bên sân bóng',
    scene: 'Một quả bóng được tung lên từ độ cao 1 m. Trong đường bay đầu tiên, độ cao sau t giây là h(t) = −5t² + 10t + 1 mét.',
    goal: 'Em muốn hẹn giờ cho máy ảnh chụp đúng lúc quả bóng đạt vị trí cao nhất.',
    question: 'Em nên chụp sau bao nhiêu giây và lúc đó bóng cao bao nhiêu mét?',
    steps: [
      'Ta có t² − 2t = (t − 1)² − 1. Thay vào h(t) = −5(t² − 2t) + 1, em được h(t) = 6 − 5(t − 1)².',
      'Bình phương luôn không âm. Giá trị lớn nhất của h là 6 khi t = 1.',
      'Hẹn máy sau 1 giây. Thay vào công thức ban đầu được −5 + 10 + 1 = 6 m.'
    ],
    takeaway: 'Đưa hàm bậc hai về dạng có bình phương giúp em đọc được cả thời điểm lẫn giá trị ở đỉnh parabol.'
  },
  G10T04: {
    title: 'Lúc nào đèn tự bật?',
    scene: 'Trong 6 phút biểu diễn, bộ điều khiển tính tín hiệu f(t) = t² − 6t + 8, với t là số phút từ lúc mở màn. Khi tín hiệu âm, đèn bật. Khi tín hiệu bằng 0 hoặc dương, đèn tắt.',
    goal: 'Đội múa cần biết chính xác lúc nào có thể bước vào vùng sáng.',
    question: 'Đèn bật trong khoảng thời gian nào? Đúng hai đầu khoảng ấy, đèn bật hay tắt?',
    steps: [
      'Tách f(t) = (t − 2)(t − 4). Tín hiệu bằng 0 ở phút 2 và phút 4.',
      'Giữa 2 và 4, thừa số thứ nhất dương, thừa số thứ hai âm nên tích âm. Bên ngoài khoảng ấy, hai thừa số cùng dấu.',
      'Đèn bật khi 2 < t < 4. Ở phút 3 tín hiệu là −1, còn đúng phút 2 và phút 4 đèn tắt.'
    ],
    takeaway: 'Sau khi tìm các nghiệm, xét dấu từng khoảng và đọc kỹ điều kiện có cho phép giá trị 0 hay không.'
  },
  G10T05: {
    title: 'Hai cọc mốc trên hồ',
    scene: 'Từ bến O, em đo được khoảng cách tới hai cọc A và B là 30 m và 50 m. Góc giữa hai hướng ngắm OA và OB bằng 60°.',
    goal: 'Đội làm mô hình cần độ dài đoạn AB nhưng không thể căng thước qua mặt nước.',
    question: 'Đoạn AB dài bao nhiêu mét, làm tròn đến mét gần nhất?',
    steps: [
      'Biết hai cạnh và góc xen giữa, áp dụng định lí côsin cho cạnh đối diện góc 60°.',
      'AB² = 30² + 50² − 2 × 30 × 50 × cos 60° = 1 900.',
      'AB = √(1 900) ≈ 43,59 m, làm tròn thành 44 m. Độ dài này lớn hơn 50 − 30 và nhỏ hơn 50 + 30, phù hợp với bất đẳng thức tam giác.'
    ],
    takeaway: 'Khi không thể đo trực tiếp cạnh thứ ba, em có thể dùng hai cạnh còn lại và góc xen giữa chúng.'
  },
  G10T06: {
    title: 'Hai lối đi trong công viên',
    scene: 'Hai lối đi thẳng cùng xuất phát tại O trên bản đồ ô vuông. So với O, điểm cuối lối thứ nhất ở bên phải 3 ô và phía trên 4 ô, điểm cuối lối thứ hai ở bên trái 4 ô và phía trên 3 ô.',
    goal: 'Em cần kiểm tra góc giữa hai lối để chọn mẫu biển chỉ đường.',
    question: 'Hai lối đi tạo với nhau góc bao nhiêu độ?',
    steps: [
      'Với chiều dương sang phải và lên trên, hai vectơ chỉ hướng là (3, 4) và (−4, 3). Tích vô hướng bằng 3 × (−4) + 4 × 3 = 0.',
      'Hai vectơ đều khác vectơ không nên tích vô hướng bằng 0 cho biết chúng vuông góc. Góc giữa hai lối là 90°.',
      'Quay hướng (3, 4) một góc 90° ngược chiều kim đồng hồ cũng cho hướng (−4, 3).'
    ],
    takeaway: 'Tích vô hướng bằng 0 là cách kiểm tra hai hướng có vuông góc trên bản đồ tọa độ hay không.'
  },
  G10T07: {
    title: 'Đường ống ngắn nhất tới vườn',
    scene: 'Trên bản đồ tính bằng mét, đường ống nước chính chạy theo đường thẳng 3x + 4y − 25 = 0. Vòi tưới nằm tại gốc tọa độ O.',
    goal: 'Em muốn nối vòi vào ống chính bằng một đoạn ống thẳng ngắn nhất.',
    question: 'Từ O tới đường ống chính cần ít nhất bao nhiêu mét ống nối?',
    steps: [
      'Khoảng cách ngắn nhất là độ dài đoạn vuông góc từ O đến ống chính. Với đường thẳng ax + by + c = 0, khoảng cách từ O là |c|/√(a² + b²).',
      'Ở đây a = 3, b = 4 và c = −25. Vì √(3² + 4²) = 5 nên khoảng cách cần tìm là |−25| : 5 = 5 m.',
      'Điểm (3, 4) cách O đúng 5 m và nằm trên đường ống vì 3 × 3 + 4 × 4 = 25. Vậy có thể nối bằng đoạn ống dài 5 m.'
    ],
    takeaway: 'Khoảng cách từ điểm đến đường thẳng là độ dài đoạn vuông góc, nên kết quả luôn không âm.'
  },
  G10T08: {
    title: 'Vòi phun có chạm luống hoa?',
    scene: 'Một vòi phun ở điểm I(2, 3) tưới được mọi điểm cách I không quá 5 m. Bản đồ dùng đơn vị mét.',
    goal: 'Em muốn biết hai luống hoa nhỏ ở A(5, 7) và B(6, 7) có cần tưới tay thêm hay không.',
    question: 'A và B nằm trong, trên biên hay ngoài vùng tưới?',
    steps: [
      'Đường biên có phương trình (x − 2)² + (y − 3)² = 25. So sánh bình phương khoảng cách với 25.',
      'Tại A, 3² + 4² = 25 nên A nằm đúng trên biên và vẫn được tưới.',
      'Tại B, 4² + 4² = 32 > 25 nên B ở ngoài. Em cần tưới tay cho luống B.'
    ],
    takeaway: 'So bình phương khoảng cách đến tâm với bình phương bán kính giúp phân biệt bên trong, trên biên và bên ngoài.'
  },
  G10T09: {
    title: 'Đóng đinh để vẽ elip',
    scene: 'Em dùng vòng dây và hai chiếc đinh làm điểm tựa để vẽ một elip. Bản mẫu có trục lớn dài 20 cm và trục nhỏ dài 16 cm.',
    goal: 'Em cần đóng hai chiếc đinh đúng tại hai tiêu điểm trên trục lớn.',
    question: 'Hai chiếc đinh cần cách nhau bao nhiêu xăng-ti-mét?',
    steps: [
      'Hai bán trục là a = 10 cm và b = 8 cm. Khoảng cách từ tâm tới mỗi tiêu điểm là c với c² = a² − b².',
      'Tính được c² = 100 − 64 = 36, nên c = 6 cm.',
      'Trên trục lớn, đặt hai đinh về hai phía của tâm, mỗi đinh cách tâm 6 cm. Hai đinh cách nhau 6 + 6 = 12 cm. Kiểm tra, 6² + 8² = 10².'
    ],
    takeaway: 'Để tìm khoảng cách giữa hai tiêu điểm, dùng độ dài hai bán trục trong c² = a² − b² rồi tính 2c.'
  },
  G10T10: {
    title: 'Chọn bạn dẫn chương trình',
    scene: 'Năm bạn đăng ký dẫn buổi phát thanh. Buổi sáng cần một người mở đầu, buổi chiều cần một người khác tổng kết.',
    goal: 'Ban tổ chức đang phân vân liệu đổi ca của hai bạn có tạo ra lịch mới hay không.',
    question: 'Có bao nhiêu lịch phân công hai ca từ 5 bạn, biết mỗi người chỉ được nhận tối đa một ca?',
    steps: [
      'Có 5 cách chọn người cho buổi sáng. Sau khi chọn xong, còn 4 cách chọn người cho buổi chiều.',
      'Mỗi lựa chọn buổi sáng ghép được với 4 lựa chọn buổi chiều. Số lịch là 5 × 4 = 20.',
      'Cũng có thể chọn một cặp trong 10 cặp rồi xếp ca theo 2 cách. Kết quả vẫn là 10 × 2 = 20 lịch.'
    ],
    takeaway: 'Nếu đổi vai trò của hai người làm thay đổi kết quả, em cần tính cả thứ tự phân công.'
  },
  G10T11: {
    title: 'Dải đèn đổi màu',
    scene: 'Một dải trang trí có 5 bóng theo thứ tự từ trái sang phải. Mỗi bóng chỉ có hai trạng thái là đỏ hoặc xanh.',
    goal: 'Em muốn lập danh sách các kiểu sáng có đúng hai bóng đỏ để chạy luân phiên.',
    question: 'Đánh dấu bóng đỏ bằng x, bóng xanh bằng 1. Hệ số của x² trong (1 + x)⁵ cho biết điều gì và bằng bao nhiêu?',
    steps: [
      'Mỗi thừa số (1 + x) ứng với một bóng. Muốn được x², em chọn x ở đúng hai trong năm thừa số.',
      'Có 5 × 4 : 2 = 10 cặp vị trí. Vậy hệ số của x² là 10, ứng với 10 kiểu sáng.',
      'Đếm theo vị trí bóng đỏ đầu tiên, em có lần lượt 4, 3, 2, 1 cách chọn bóng đỏ thứ hai. Tổng cũng bằng 10.'
    ],
    takeaway: 'Trong (1 + x)ⁿ, hệ số của xᵏ đếm số cách chọn đúng k vị trí từ n vị trí.'
  },
  G10T12: {
    title: 'Một chuyến xe đến quá muộn',
    scene: 'Năm buổi sáng, em chờ xe buýt lần lượt 4, 5, 5, 6 và 30 phút. Riêng hôm cuối có một chiếc xe hỏng giữa đường.',
    goal: 'Em muốn báo cho bạn một con số gần với thời gian chờ của phần lớn các buổi.',
    question: 'Số trung bình và trung vị khác nhau thế nào? Số nào phù hợp hơn cho lời nhắn?',
    steps: [
      'Tổng thời gian là 50 phút. Trung bình mỗi buổi là 50 : 5 = 10 phút.',
      'Sắp xếp theo thứ tự tăng dần, giá trị ở giữa là 5 phút. Đó là trung vị.',
      'Bốn trong năm buổi chỉ chờ 4–6 phút. Vì thế trung vị 5 phút mô tả những buổi này sát hơn mức trung bình 10 phút.'
    ],
    takeaway: 'Khi một giá trị lớn bất thường kéo số trung bình lên cao, hãy xem thêm trung vị.'
  },
  G10T13: {
    title: 'Cơ hội nhận quà khi rút hai vé',
    scene: 'Trong hộp có 5 vé giống nhau ở mặt sau, gồm 2 vé trúng và 3 vé trượt. Em rút ngẫu nhiên 2 vé cùng lúc.',
    goal: 'Muốn nhận quà, em chỉ cần một trong hai vé trúng, hoặc cả hai cùng trúng.',
    question: 'Xác suất em nhận được quà khi rút 2 trong 5 vé là bao nhiêu?',
    steps: [
      'Có 5 × 4 : 2 = 10 cặp vé đồng khả năng. Cách duy nhất để không có quà là cả hai vé đều trượt.',
      'Trong 3 vé trượt, có 3 × 2 : 2 = 3 cặp. Vậy xác suất có quà là 1 − 3/10 = 7/10.',
      'Đếm trực tiếp cũng có 2 × 3 = 6 cặp trúng một vé và 1 cặp trúng cả hai, đủ 7 cặp.'
    ],
    takeaway: 'Gặp điều kiện “ít nhất một”, hãy thử đếm trường hợp không có lần nào rồi lấy phần còn lại.'
  },
  G10T14: {
    title: 'Chọn diện tích làm nhãn',
    scene: 'Trong một trò ghép hình, em có 12 cm² bìa. Em có thể dành x cm² làm nhãn hoặc bỏ qua nhãn. Phần còn lại dùng để ghép thành một ô vuông.',
    goal: 'Em muốn so sánh một hàng dài 20 cm với cạnh ô vuông. Chương trình lấy độ dài hàng chia cho độ dài cạnh ô.',
    question: 'Trong trò chơi này, em có thể chọn những giá trị nào của x để phép tính 20/√(12 − x) có nghĩa?',
    steps: [
      'Vì x là diện tích đã cắt nên x ≥ 0. Muốn lấy căn bậc hai cần 12 − x ≥ 0.',
      'Căn còn nằm ở mẫu nên phải khác 0. Vậy 12 − x > 0, hay x < 12.',
      'Gộp hai điều kiện được 0 ≤ x < 12. Khi x = 0 vẫn tính được, còn x = 12 khiến mẫu bằng 0.'
    ],
    takeaway: 'Miền giá trị dùng được phải thỏa cả điều kiện của công thức lẫn giới hạn của tình huống.'
  },
  G10T15: {
    title: 'Đặt đầu thu của chảo ăng-ten',
    scene: 'Trên bản vẽ mặt cắt của chảo ăng-ten, đường parabol có phương trình y² = 24x, đơn vị xăng-ti-mét. Đỉnh chảo ở gốc O và trục đối xứng là Ox.',
    goal: 'Em cần đặt đầu thu đúng tiêu điểm để đón các tín hiệu tới song song với trục chảo.',
    question: 'Với parabol y² = 24x, đầu thu phải cách đỉnh O bao nhiêu xăng-ti-mét và đặt về phía nào?',
    steps: [
      'Gọi f là khoảng cách từ đỉnh đến tiêu điểm. Với parabol mở về chiều dương của Ox, phương trình có dạng y² = 4fx.',
      'So hệ số được 4f = 24 nên f = 6 cm. Đặt đầu thu tại điểm có hoành độ 6 và tung độ 0.',
      'Đường chuẩn là x = −6. Đỉnh O cách đường chuẩn và tiêu điểm cùng 6 cm, đúng theo định nghĩa parabol.'
    ],
    takeaway: 'Khi dùng dạng y² = 4fx, chia hệ số của x cho 4 để tìm khoảng cách từ đỉnh tới tiêu điểm.'
  },
  // Lớp 11
  G11T01: {
    title: 'Khi cabin về vị trí cũ',
    scene: 'Một cabin trên vòng quay có độ cao h(t) = 12 − 10cos(πt/20) mét, với t tính bằng giây. Lúc t = 0, em lên cabin ở điểm thấp nhất.',
    goal: 'Em muốn quay một đoạn phim bắt đầu và kết thúc khi cabin ở điểm thấp nhất.',
    question: 'Từ lúc khởi hành, sau ít nhất bao nhiêu giây thì cabin lại ở điểm thấp nhất và lúc ấy cao bao nhiêu mét?',
    steps: [
      'Độ cao nhỏ nhất khi cos(πt/20) = 1. Thay vào, h = 12 − 10 = 2 m.',
      'Sau góc 0, góc dương nhỏ nhất để côsin trở lại 1 là 2π. Giải πt/20 = 2π được t = 40 giây.',
      'Ở giây 20, cabin cao 22 m. Đến giây 40, h(40) = 2 m, đúng độ cao ban đầu.'
    ],
    takeaway: 'Để tìm chu kì của một chuyển động dạng côsin, hãy tính thời gian để góc trong hàm tăng thêm 2π.'
  },
  G11T02: {
    title: 'Khi nào chấm sáng chạm vạch?',
    scene: 'Một chấm sáng chạy đều trên đường tròn bán kính 1 m, bắt đầu từ điểm ngoài cùng bên phải rồi đi ngược chiều kim đồng hồ. Em lấy độ cao của tâm làm mốc 0.',
    goal: 'Em cần ghi lại những góc quay mà chấm sáng chạm vạch ngang cao 0,5 m.',
    question: 'Trong một vòng từ 0° đến dưới 360°, các góc x nào làm độ cao sin x bằng 1/2?',
    steps: [
      'Chấm sáng ở phía trên tâm nên x nằm giữa 0° và 180°. Góc nhọn có sin bằng 1/2 là 30°.',
      'Hai điểm trên cùng một đường ngang đối xứng qua trục thẳng đứng. Góc còn lại là 180° − 30° = 150°.',
      'Kiểm tra, sin 30° = sin 150° = 1/2. Ở nửa vòng dưới, độ cao không dương nên không còn nghiệm.'
    ],
    takeaway: 'Giải phương trình sin trên một vòng cần kiểm tra cả hai phía của trục thẳng đứng và giới hạn góc đề cho.'
  },
  G11T03: {
    title: 'Đủ ghế cho khách mời?',
    scene: 'Hội trường có 12 hàng ghế. Hàng đầu có 14 ghế, mỗi hàng sau nhiều hơn hàng ngay trước 2 ghế.',
    goal: 'Ban tổ chức muốn biết có thể phát 300 vé mà không cần kê thêm ghế hay không.',
    question: 'Cả hội trường có bao nhiêu chỗ và có đủ cho 300 khách không?',
    steps: [
      'Từ hàng 1 đến hàng 12 có 11 lần tăng. Hàng cuối có 14 + 11 × 2 = 36 ghế.',
      'Ghép hàng đầu với hàng cuối được 50 ghế. Hàng 2 và hàng 11 cũng có 16 + 34 = 50 ghế. Sáu cặp đều như vậy.',
      'Tổng là 6 × 50 = 300 ghế. Phát 300 vé thì vừa đủ chỗ và không còn ghế dự phòng.'
    ],
    takeaway: 'Trong một cấp số cộng, hai số hạng cách đều hai đầu luôn có cùng tổng.'
  },
  G11T04: {
    title: 'Đường đi của quả bóng nảy',
    scene: 'Em thả một quả bóng từ độ cao 2 m. Sau mỗi lần chạm đất, bóng nảy lên đúng một nửa độ cao của lần rơi vừa rồi.',
    goal: 'Em cần ghi tổng quãng đường bóng đã đi khi chạm đất lần thứ ba.',
    question: 'Tới lần chạm đất thứ ba, bóng đã đi tổng cộng bao nhiêu mét?',
    steps: [
      'Chặng đầu bóng chỉ rơi 2 m. Bóng nảy lên 1 m rồi rơi xuống 1 m, chạm đất lần hai.',
      'Lần nảy tiếp theo chỉ cao 0,5 m. Bóng đi lên 0,5 m rồi đi xuống 0,5 m để chạm đất lần ba.',
      'Cộng các chặng được 2 + 2 × 1 + 2 × 0,5 = 5 m. Dãy độ cao 2, 1, 0,5 giảm theo cùng tỉ số 1/2.'
    ],
    takeaway: 'Khi độ cao giảm theo cấp số nhân, em vẫn cần đếm riêng mỗi lượt đi lên và đi xuống.'
  },
  G11T05: {
    title: 'Tiếp nước cho bể cá ảo',
    scene: 'Bể cá trong trò chơi chứa tối đa 100 lít và ban đầu trống. Mỗi lượt, em rót vào đúng một nửa lượng nước còn thiếu để đầy bể.',
    goal: 'Bạn cùng chơi cho rằng chỉ cần bấm đủ nhiều lần là bể sẽ đầy hẳn.',
    question: 'Sau n lượt, trong bể có bao nhiêu lít nước? Khi n tăng mãi, lượng nước tiến tới mức nào? Có lượt nào bể đầy hẳn không?',
    steps: [
      'Sau một lượt còn thiếu 50 lít, sau hai lượt còn thiếu 25 lít. Phần thiếu sau n lượt là 100 × (1/2)ⁿ lít.',
      'Lượng nước đã có là 100 − 100 × (1/2)ⁿ. Khi n tăng mãi, (1/2)ⁿ tiến tới 0 nên lượng nước tiến tới 100 lít.',
      'Với mọi n hữu hạn, phần thiếu vẫn dương. Bể có thể sát mức 100 lít tùy ý mà chưa lần nào đầy hẳn.'
    ],
    takeaway: 'Giới hạn cho biết dãy tiến tới đâu, còn muốn biết có đạt đúng giá trị ấy không phải xét từng số hạng.'
  },
  G11T06: {
    title: 'Điểm trống trên màn hình',
    scene: 'Đồ thị trong bài trình chiếu dùng công thức f(x) = (x² − 9)/(x − 3) khi x khác 3. Đúng tại x = 3, chương trình để trống một điểm.',
    goal: 'Em cần điền giá trị tại điểm trống để đường vẽ liền mạch.',
    question: 'Phải đặt f(3) bằng bao nhiêu để hàm số liên tục tại x = 3?',
    steps: [
      'Khi x khác 3, tử số bằng (x − 3)(x + 3). Chia cho x − 3 thì còn x + 3.',
      'Khi x tiến tới 3 từ trái hay phải, x + 3 đều tiến tới 6. Đặt f(3) = 6 để nối hai phía.',
      'Chẳng hạn f(2,99) = 5,99 và f(3,01) = 6,01. Hai giá trị ở hai phía đều sát 6.'
    ],
    takeaway: 'Tại điểm khuyết có giới hạn hai phía bằng nhau và hữu hạn, gán giá trị bằng giới hạn đó sẽ làm hàm liên tục.'
  },
  G11T07: {
    title: 'Quỹ mua máy chiếu',
    scene: 'Một quỹ có 10 triệu đồng, gửi tiết kiệm với lãi suất cố định 5% mỗi năm. Cuối năm, toàn bộ tiền lãi được nhập vào vốn và không rút ra.',
    goal: 'Nhóm em hẹn sau hai năm sẽ mua một máy chiếu giá 11 triệu đồng nếu đủ tiền.',
    question: 'Sau hai năm, tiền cả gốc lẫn lãi có đủ mua máy không?',
    steps: [
      'Mỗi năm số tiền tăng lên 1,05 lần. Hết năm thứ nhất quỹ có 10 × 1,05 = 10,5 triệu đồng.',
      'Năm thứ hai, tiền lãi tính trên cả 10,5 triệu. Tổng mới là 10 × 1,05² = 11,025 triệu đồng.',
      'Trừ giá máy còn 0,025 triệu đồng, tức 25 000 đồng. Quỹ đủ mua máy.'
    ],
    takeaway: 'Nếu lãi được nhập vào vốn, hãy nhân với cùng hệ số tăng trưởng sau mỗi kì.'
  },
  G11T08: {
    title: 'Bao lâu thì màn hình sáng đủ ô?',
    scene: 'Một trò chơi trí nhớ bắt đầu với 3 ô sáng. Cứ hết một phút, hệ thống nhân đôi số ô sáng đang có.',
    goal: 'Khi đủ 96 ô sáng, trò chơi sẽ chuyển màn. Em muốn hẹn đồng hồ để kịp quan sát lúc đó.',
    question: 'Sau bao nhiêu phút thì màn hình đạt 96 ô sáng?',
    steps: [
      'Gọi t là số phút đã qua. Sau t lần nhân đôi có 3 × 2ᵗ ô sáng. Chia 96 cho 3, em cần tìm t để 2ᵗ = 32.',
      'Theo định nghĩa logarit, t = log₂32. Vì 2⁵ = 32 nên t = 5 phút.',
      'Kiểm tra bằng cách đếm các mốc sau mỗi phút, 6, 12, 24, 48 rồi 96 ô.'
    ],
    takeaway: 'Logarit cơ số a của một số dương cho biết cần nâng a lên số mũ nào để được số đó, với a > 0 và a khác 1.'
  },
  G11T09: {
    title: 'Đường trượt nối vào đoạn thẳng',
    scene: 'Mô hình máng trượt có mặt cắt y = x² theo đơn vị mét. Từ điểm có hoành độ x = 2, nhóm em muốn nối thêm một đoạn thẳng.',
    goal: 'Để tránh tạo góc gãy ở chỗ nối, đường thẳng phải có cùng độ dốc với đường cong ngay tại đó.',
    question: 'Đường thẳng nối tiếp máng trượt có phương trình nào?',
    steps: [
      'Điểm nối có tung độ 2² = 4. Đạo hàm y′ = 2x cho hệ số góc tại x = 2 là 4.',
      'Đường thẳng qua điểm (2, 4) có hệ số góc 4 thỏa y − 4 = 4(x − 2), tức y = 4x − 4.',
      'Thay x = 2 vào đường thẳng được y = 4. Hiệu x² − (4x − 4) = (x − 2)² bằng 0 đúng tại điểm nối.'
    ],
    takeaway: 'Viết tiếp tuyến cần hai dữ kiện là tọa độ điểm tiếp xúc và đạo hàm tại điểm đó.'
  },
  G11T10: {
    title: 'Đồng hồ tốc độ lúc xe quay đầu',
    scene: 'Xe đồ chơi chạy trên một đường thẳng. Tọa độ của xe sau t giây là s(t) = t² − 6t + 10 mét, với 0 ≤ t ≤ 5.',
    goal: 'Em đang xem lại video và cần tìm đúng khoảnh khắc chiếc xe đổi chiều.',
    question: 'Xe đổi chiều sau bao nhiêu giây? Đúng lúc đó, vận tốc và gia tốc của xe bằng bao nhiêu?',
    steps: [
      'Lấy đạo hàm của tọa độ được vận tốc v(t) = 2t − 6. Vận tốc bằng 0 khi t = 3 giây.',
      'Trước giây 3, vận tốc âm. Sau giây 3, vận tốc dương. Xe thực sự đổi chiều tại t = 3.',
      'Gia tốc a(t) = v′(t) = 2 m/s². Đúng lúc quay đầu, vận tốc bằng 0 m/s nhưng gia tốc vẫn bằng 2 m/s².'
    ],
    takeaway: 'Để xác nhận vật đổi chiều, em cần kiểm tra vận tốc có đổi dấu ở hai phía của thời điểm dừng hay không.'
  },
  G11T11: {
    title: 'Dây đèn dưới trần phòng',
    scene: 'Phòng triển lãm có dạng hình hộp chữ nhật. Em căng một dây đèn thẳng nối trung điểm hai cạnh đứng của một bức tường.',
    goal: 'Nhóm trang trí muốn mọi điểm trên dây đều cách trần nhà một khoảng như nhau.',
    question: 'Dây đèn có song song với mặt phẳng trần không? Vì sao?',
    steps: [
      'Trên bức tường, hai trung điểm cùng cách sàn một nửa chiều cao phòng. Đoạn nối chúng song song với mép trên của tường.',
      'Mép trên nằm trong mặt phẳng trần. Dây đèn ở nửa chiều cao nên không nằm trong mặt phẳng ấy.',
      'Vì song song với mép trần và nằm ngoài mặt phẳng trần, dây song song với mặt phẳng trần.'
    ],
    takeaway: 'Muốn chứng minh một đường song song với mặt phẳng, tìm một đường trong mặt phẳng song song với nó và kiểm tra nó không nằm trong mặt phẳng.'
  },
  G11T12: {
    title: 'Sợi dây neo tạo góc bao nhiêu?',
    scene: 'Cột buồm cao 3 m, dựng vuông góc với boong phẳng. Sợi dây neo được kéo căng từ đỉnh cột tới một móc trên boong, cách chân cột 3 m.',
    goal: 'Em phải chọn đúng góc giữa dây neo và mặt boong khi vẽ mặt cắt của mô hình.',
    question: 'Góc giữa dây và mặt boong bằng bao nhiêu độ?',
    steps: [
      'Hình chiếu vuông góc của dây lên boong là đoạn từ móc tới chân cột. Góc cần tìm nằm ở móc, giữa dây và đoạn này.',
      'Ba điểm là đỉnh cột, chân cột và móc tạo thành một tam giác vuông. Hai cạnh góc vuông cùng dài 3 m nên tam giác vuông cân.',
      'Hai góc nhọn bằng nhau và có tổng 90°. Vậy góc giữa dây và boong là 45°.'
    ],
    takeaway: 'Góc giữa một đường xiên và mặt phẳng là góc giữa đường ấy với hình chiếu vuông góc của nó trên mặt phẳng.'
  },
  G11T13: {
    title: 'Hai đèn báo độc lập',
    scene: 'Trong mô hình giao thông, hai đèn báo hoạt động độc lập. Trong một lần thử, xác suất đèn A sáng là 0,9 và xác suất đèn B sáng là 0,8.',
    goal: 'Chỉ cần một đèn sáng là mô hình gửi được tín hiệu. Nếu cả hai đèn đều tắt, mô hình không gửi được tín hiệu.',
    question: 'Xác suất mô hình gửi được tín hiệu trong một lần thử là bao nhiêu?',
    steps: [
      'Đèn A không sáng với xác suất 1 − 0,9 = 0,1. Đèn B không sáng với xác suất 1 − 0,8 = 0,2.',
      'Vì hai đèn độc lập nên xác suất cả hai đều tắt là 0,1 × 0,2 = 0,02.',
      'Mọi trường hợp còn lại đều gửi được tín hiệu. Xác suất là 1 − 0,02 = 0,98, tức 98%.'
    ],
    takeaway: 'Khi chỉ cần một trong hai thiết bị hoạt động, thử tính xác suất cả hai cùng hỏng rồi lấy phần bù.'
  },
  G11T14: {
    title: 'Từ bảng khảo sát đến thời gian chờ',
    scene: 'Quầy ăn ghi thời gian chờ của 10 bạn theo nhóm. Có 4 bạn chờ từ 0 đến dưới 10 phút và 6 bạn chờ từ 10 đến dưới 20 phút.',
    goal: 'Để xếp giờ nghỉ, lớp cần biết trung bình mỗi bạn đã đợi bao lâu dù quầy chỉ lưu số liệu theo nhóm.',
    question: 'Em ước lượng thời gian chờ trung bình của 10 bạn bằng trung điểm mỗi nhóm như thế nào?',
    steps: [
      'Lấy 5 phút đại diện cho nhóm đầu và 15 phút đại diện cho nhóm sau.',
      'Tổng thời gian chờ ước tính là 4 × 5 + 6 × 15 = 110 phút. Chia cho 10 bạn được 11 phút mỗi bạn.',
      'Kết quả 11 phút nằm giữa 5 và 15 và gần 15 hơn vì nhóm thứ hai đông hơn. Đây chỉ là số ước lượng.'
    ],
    takeaway: 'Khi dữ liệu được ghép nhóm, nhân trung điểm mỗi nhóm với số quan sát trong nhóm trước khi tính trung bình.'
  },
  G11T15: {
    title: 'Mảng màu tròn đang lan rộng',
    scene: 'Trong phần mềm vẽ, bán kính một mảng màu tròn tăng theo công thức r(t) = 2t + 1 cm sau t giây. Diện tích mảng màu là S(t) = πr(t)².',
    goal: 'Em cần chỉnh hiệu ứng khi mảng màu lan quá nhanh.',
    question: 'Vào thời điểm t = 2, diện tích tăng bao nhiêu xăng-ti-mét vuông mỗi giây?',
    steps: [
      'Từ S(t) = π(2t + 1)², lấy đạo hàm theo t được S′(t) = 2π(2t + 1) × 2. Thừa số 2 cuối là tốc độ tăng bán kính.',
      'Ở giây thứ hai, bán kính là 2 × 2 + 1 = 5 cm. Vậy S′(2) = 2π × 5 × 2 = 20π cm²/s.',
      'Khai triển S(t) = π(4t² + 4t + 1) rồi lấy đạo hàm cũng cho S′(2) = π(8 × 2 + 4) = 20π.'
    ],
    takeaway: 'Khi lấy đạo hàm của hàm hợp, hãy nhân thêm đạo hàm của biểu thức bên trong.'
  },
  G11T16: {
    title: 'Khi nào màn hình đủ tối?',
    scene: 'Sau mỗi phút ở chế độ nghỉ, độ sáng màn hình còn một nửa so với phút trước. Lúc bắt đầu, độ sáng là 80 đơn vị.',
    goal: 'Em muốn cài cảm biến ở phút nguyên đầu tiên mà độ sáng xuống dưới 10 đơn vị.',
    question: 'Nếu sau n phút độ sáng là 80 × (1/2)ⁿ, số nguyên n nhỏ nhất để độ sáng dưới 10 là bao nhiêu?',
    steps: [
      'Chia hai vế cho 80 được (1/2)ⁿ < 1/8. Viết 1/8 thành (1/2)³.',
      'Vì cơ số 1/2 nằm giữa 0 và 1, số mũ càng lớn thì giá trị càng nhỏ. Vậy n > 3.',
      'Phút 3 còn đúng 10 đơn vị, chưa thấp hơn 10. Phút 4 còn 5 đơn vị nên chọn n = 4.'
    ],
    takeaway: 'Với cơ số nằm giữa 0 và 1, khi so sánh hai lũy thừa cùng cơ số, số mũ lớn hơn cho giá trị nhỏ hơn.'
  },
  // Lớp 12
  G12T01: {
    title: 'Bể nước vơi đi khi nào?',
    scene: 'Trong 4 giờ chạy thử, lượng nước trong một bể tính bằng mét khối là V(t) = t³ − 6t² + 9t + 10, với t là số giờ từ khi bắt đầu.',
    goal: 'Nhân viên trực cần biết khi nào lượng nước giảm để kiểm tra van xả.',
    question: 'Trong khoảng 0 ≤ t ≤ 4, bể mất dần nước ở khoảng thời gian nào?',
    steps: [
      'Tốc độ thay đổi lượng nước là V′(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).',
      'Khi 1 < t < 3, hai thừa số t − 1 và t − 3 trái dấu nên V′(t) < 0. Khi 0 < t < 1 hoặc 3 < t < 4, chúng cùng dấu nên V′(t) > 0.',
      'Bể vơi dần từ cuối giờ thứ nhất đến cuối giờ thứ ba. Lượng nước giảm từ V(1) = 14 m³ xuống V(3) = 10 m³. Lúc t = 2, bể có 12 m³.'
    ],
    takeaway: 'Tìm các mốc đạo hàm bằng 0 rồi xét dấu trên từng khoảng để biết hàm tăng hay giảm.'
  },
  G12T02: {
    title: 'Lúc nào phòng triển lãm vắng nhất?',
    scene: 'Buổi triển lãm kéo dài 3 giờ. Sau t giờ, số khách dự kiến trong phòng được mô tả bởi N(t) = t² − 2t + 8.',
    goal: 'Em định quay một cảnh lúc phòng vắng nhất và báo cho ban tổ chức khi nào khách đông nhất.',
    question: 'Trên đoạn từ 0 đến 3 giờ, khi nào N(t) nhỏ nhất và khi nào lớn nhất?',
    steps: [
      'Đạo hàm N′(t) = 2t − 2 bằng 0 khi t = 1. Đây là mốc bên trong đoạn cần kiểm tra.',
      'Tính cả hai đầu đoạn và mốc ở giữa, N(0) = 8, N(1) = 7 và N(3) = 11.',
      'Chọn lúc sau 1 giờ để quay vì chỉ có 7 khách theo mô hình. Mức cao nhất là 11 khách sau 3 giờ, ngay ở đầu mút phải.'
    ],
    takeaway: 'Trên một đoạn kín, muốn tìm giá trị lớn nhất và nhỏ nhất phải so sánh cả các điểm tới hạn trong đoạn lẫn hai đầu mút.'
  },
  G12T03: {
    title: 'Chia tiền thuê phòng tập',
    scene: 'Thuê phòng tập hết 300 nghìn đồng cho cả nhóm. Mỗi người còn đóng riêng 20 nghìn đồng tiền nước và dụng cụ.',
    goal: 'Các bạn tính rủ thêm người để hạ số tiền mỗi người phải trả xuống đúng 20 nghìn đồng.',
    question: 'Nếu có n người chia đều tiền phòng, dự định đó có thực hiện được không? Đồ thị chi phí có tiệm cận ngang nào?',
    steps: [
      'Tính theo nghìn đồng, mỗi người trả 20 + 300/n. Với mọi số người n nguyên dương, phần 300/n vẫn lớn hơn 0.',
      'Xét hàm f(x) = 20 + 300/x với x > 0. Khi x tăng mãi, 300/x tiến về 0 nên đồ thị có tiệm cận ngang y = 20.',
      'Với 10 người, mỗi người trả 50 nghìn đồng. Với 30 người, mỗi người trả 30 nghìn. Không có nhóm hữu hạn nào đạt đúng 20 nghìn.'
    ],
    takeaway: 'Tiệm cận ngang cho biết mức hàm tiến tới khi biến tăng mãi, còn việc hàm có chạm mức ấy phải kiểm tra bằng công thức.'
  },
  G12T04: {
    title: 'Hộp giấy đựng bánh',
    scene: 'Em cắt bốn hình vuông bằng nhau ở bốn góc tấm bìa vuông cạnh 24 cm rồi gấp các thành lên để làm hộp không nắp. Gọi x là cạnh mỗi hình vuông bị cắt.',
    goal: 'Em muốn hộp đựng được nhiều nhất và bỏ qua độ dày của bìa.',
    question: 'Phải cắt mỗi góc một hình vuông cạnh bao nhiêu xăng-ti-mét để thể tích hộp lớn nhất?',
    steps: [
      'Hộp cao x, đáy vuông cạnh 24 − 2x. Vậy V(x) = x(24 − 2x)² với 0 < x < 12.',
      'Ta có V′(x) = (24 − 2x)(24 − 6x). Trong miền đã chọn, V′(x) dương khi x < 4 và âm khi x > 4.',
      'Thể tích tăng rồi giảm qua x = 4. Cắt cạnh 4 cm, hộp có đáy 16 cm × 16 cm và thể tích lớn nhất 4 × 16² = 1 024 cm³.'
    ],
    takeaway: 'Khi tối ưu một vật thật, hãy viết các kích thước theo cùng một biến và loại những giá trị làm vật không thể tạo thành.'
  },
  G12T05: {
    title: 'Máy bay có đủ pin để tới đích?',
    scene: 'Máy bay gắn camera cần bay thẳng từ A(1, 2, 3) đến B(4, 6, 15) trong nhà thi đấu. Trên bản vẽ, mỗi đơn vị tọa độ ứng với 1 m và trục Oz thẳng đứng.',
    goal: 'Pin còn đủ cho 14 m đường bay. Em muốn kiểm tra quãng đường trước khi gửi lệnh.',
    question: 'Máy bay có tới B trước khi hết pin không?',
    steps: [
      'Lấy tọa độ đích trừ tọa độ đầu, vectơ AB có ba thành phần 4 − 1 = 3, 6 − 2 = 4 và 15 − 3 = 12.',
      'Độ dài AB bằng √(3² + 4² + 12²) = √169 = 13 m, nên pin đủ và còn dư quãng bay 1 m.',
      'Hình chiếu ngang dài 5 m và chênh lệch độ cao là 12 m. Kiểm tra, 5² + 12² = 13².'
    ],
    takeaway: 'Khoảng cách trong không gian cần tính cả ba độ chênh tọa độ, kể cả độ cao.'
  },
  G12T06: {
    title: 'Cảm biến dưới mái nghiêng',
    scene: 'Trong bản vẽ tính bằng mét, mái kính nằm trên mặt phẳng 2x + y + 2z − 12 = 0. Cảm biến tại P(1, 2, 1) phát tín hiệu đến mọi điểm cách nó không quá 2,5 m.',
    goal: 'Em cần biết tín hiệu có chạm mặt phẳng của mái hay không.',
    question: 'Điểm P(1, 2, 1) cách mặt phẳng mái bao nhiêu mét và khoảng cách ấy có nằm trong tầm 2,5 m không?',
    steps: [
      'Mặt phẳng có vectơ pháp tuyến (2, 1, 2), độ dài √(2² + 1² + 2²) = 3.',
      'Thay P vào vế trái được 2 × 1 + 2 + 2 × 1 − 12 = −6. Khoảng cách là giá trị tuyệt đối của −6 chia cho 3, bằng 2 m.',
      'Vì 2 < 2,5 nên tín hiệu chạm được mặt phẳng mái. Khoảng cách ngắn nhất nhỏ hơn tầm phát 0,5 m.'
    ],
    takeaway: 'Để tính khoảng cách đến mặt phẳng, lấy giá trị tuyệt đối khi thay tọa độ điểm vào vế trái rồi chia cho độ dài vectơ pháp tuyến.'
  },
  G12T07: {
    title: 'Xe tự hành đi qua vùng phủ sóng',
    scene: 'Trạm ở gốc tọa độ O phủ sóng trong khối cầu bán kính 5 m. Sau t giây, xe ở vị trí P(t) = (t − 6, 3, 0), với 0 ≤ t ≤ 12. Mỗi đơn vị tọa độ ứng với 1 m.',
    goal: 'Em cần hẹn giờ truyền dữ liệu trong lúc xe còn nhận được tín hiệu, kể cả trên mặt cầu.',
    question: 'Xe bắt đầu và kết thúc nhận sóng ở giây nào trong suốt 12 giây di chuyển?',
    steps: [
      'Xe nhận sóng khi OP ≤ 5. Bình phương hai vế, em được (t − 6)² + 3² ≤ 25.',
      'Suy ra (t − 6)² ≤ 16, tức −4 ≤ t − 6 ≤ 4. Vậy 2 ≤ t ≤ 10.',
      'Xe nhận sóng từ giây 2 tới giây 10, tổng cộng 8 giây. Ở cả hai đầu quãng này, OP = √(4² + 3²) = 5 m.'
    ],
    takeaway: 'Thay tọa độ chuyển động vào điều kiện khoảng cách đến tâm sẽ biến bài toán vùng cầu thành bài toán theo thời gian.'
  },
  G12T08: {
    title: 'Khôi phục số trên đồng hồ nước',
    scene: 'Đồng hồ bể tưới hỏng phần hiển thị thể tích. Máy vẫn lưu tốc độ nước chảy vào V′(t) = 2t + 3 lít mỗi phút, với t tính bằng phút, và bể không thoát nước.',
    goal: 'Em biết ban đầu bể có 10 lít và muốn khôi phục số chỉ sau 4 phút.',
    question: 'Với V′(t) = 2t + 3 và V(0) = 10, thể tích V(4) bằng bao nhiêu lít?',
    steps: [
      'Một nguyên hàm của 2t + 3 là t² + 3t. Vậy V(t) = t² + 3t + C.',
      'Ban đầu V(0) = C = 10. Sau 4 phút, bể có 4² + 3 × 4 + 10 = 38 lít.',
      'Lấy đạo hàm của t² + 3t + 10 được 2t + 3, đúng bằng tốc độ nước vào đã ghi.'
    ],
    takeaway: 'Nguyên hàm cho cả một họ công thức, còn giá trị ban đầu giúp em tìm hằng số của bài toán.'
  },
  G12T09: {
    title: 'Xe trượt đi được bao xa?',
    scene: 'Một xe trượt chạy trên đường thẳng với vận tốc v(t) = 2t + 1 m/s trong 4 giây đầu. Máy chỉ ghi lại vận tốc theo thời gian.',
    goal: 'Em cần đặt vạch kết thúc đúng nơi xe tới sau 4 giây.',
    question: 'Trong 4 giây đầu, xe đã đi được bao nhiêu mét?',
    steps: [
      'Vận tốc luôn dương trong khoảng đo, nên quãng đường bằng tích phân của 2t + 1 từ 0 đến 4.',
      'Một nguyên hàm là t² + t. Lấy giá trị ở 4 trừ giá trị ở 0 được 4² + 4 − 0 = 20 m.',
      'Vận tốc tăng đều từ 1 lên 9 m/s. Vận tốc trung bình là 5 m/s, nhân với 4 giây cũng được 20 m.'
    ],
    takeaway: 'Tích phân vận tốc cho độ dời, và khi vận tốc không âm suốt chặng thì độ dời cũng bằng quãng đường.'
  },
  G12T10: {
    title: 'Mảnh kính cong trên cửa sổ',
    scene: 'Một ô cửa trang trí được giới hạn bởi đường thẳng y = 2x và parabol y = x². Trên bản vẽ, mỗi đơn vị theo hai trục đều ứng với 1 m.',
    goal: 'Em cần tính diện tích phần kính nằm giữa hai đường để đặt vật liệu.',
    question: 'Em cần bao nhiêu mét vuông kính?',
    steps: [
      'Tìm hai đầu miền bằng cách giải 2x = x², được x = 0 và x = 2. Trong khoảng này đường thẳng nằm phía trên parabol.',
      'Mỗi dải dọc có chiều cao 2x − x². Tính tích phân của 2x − x² từ 0 đến 2 bằng nguyên hàm x² − x³/3.',
      'Tại 2, nguyên hàm bằng 4 − 8/3 = 4/3. Tại 0, nguyên hàm bằng 0. Diện tích là 4/3 m², nhỏ hơn diện tích tam giác dưới đường thẳng là 4 m².'
    ],
    takeaway: 'Muốn tính diện tích giữa hai đồ thị bằng dải dọc, hãy tìm giao điểm và lấy hàm phía trên trừ hàm phía dưới trên từng khoảng.'
  },
  G12T11: {
    title: 'Chọn máy rót nước ổn định hơn',
    scene: 'Mỗi máy rót thử 10 cốc. Em chia các cốc theo ba mức thể tích, từ 90 đến dưới 100 ml, từ 100 đến dưới 110 ml và từ 110 đến dưới 120 ml.',
    goal: 'Em cần chọn máy cho lượng nước đều hơn khi so sánh bằng trung điểm của từng nhóm.',
    question: 'Số cốc trong ba nhóm của máy A lần lượt là 1, 8, 1, còn máy B là 4, 2, 4. Máy nào có độ lệch chuẩn ước tính nhỏ hơn?',
    steps: [
      'Dùng các trung điểm 95, 105 và 115 ml. Hai bảng đều đối xứng quanh 105 nên trung bình ước tính của mỗi máy là 105 ml.',
      'Bình phương các độ lệch so với 105 được 100, 0 và 100. Phương sai của A là (1 × 100 + 8 × 0 + 1 × 100) : 10 = 20 ml². Với B, ta có (4 × 100 + 2 × 0 + 4 × 100) : 10 = 80 ml².',
      'Độ lệch chuẩn của A là √20 ml, nhỏ hơn √80 ml của B. Chọn A, cũng là máy có nhiều cốc nhất ở nhóm giữa.'
    ],
    takeaway: 'Khi hai mẫu có cùng trung bình, hãy dùng độ lệch chuẩn để so mức phân tán quanh trung bình ấy.'
  },
  G12T12: {
    title: 'Truy tìm nguồn gốc một chiếc đèn lỗi',
    scene: 'Hai xưởng cùng làm một lô đèn. Xưởng A làm 60% cả lô, xưởng B làm 40%.',
    goal: 'Em chọn ngẫu nhiên một đèn trong lô, phát hiện nó bị lỗi và muốn biết nó có khả năng đến từ xưởng nào hơn.',
    question: 'Trong số đèn do A làm có 2% bị lỗi, còn ở B là 5%. Biết chiếc đèn đã chọn bị lỗi, xác suất nó do A làm là bao nhiêu?',
    steps: [
      'Hình dung lô 1 000 đèn có đúng các tỉ lệ đã cho. A làm 600 đèn, có 600 × 2% = 12 đèn lỗi. B làm 400 đèn, có 400 × 5% = 20 đèn lỗi.',
      'Trong 32 đèn lỗi, có 12 chiếc do A làm. Xác suất cần tìm là 12/32 = 3/8.',
      'Xác suất đến từ B là 20/32 = 5/8, lớn hơn 3/8. Hai xác suất cộng lại bằng 1.'
    ],
    takeaway: 'Khi đã biết chiếc đèn bị lỗi, hãy đổi nhóm xét sang tất cả đèn lỗi trước khi tính tỉ lệ của từng xưởng.'
  },
};
