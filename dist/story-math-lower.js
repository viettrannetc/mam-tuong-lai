// Show the situation and question first. Each subsequent step is a separate reveal.
export const lowerStories = {
  // Lớp 1
  G01T01: {
    title: 'Mời gấu ăn dâu',
    scene: 'Em bày 3 quả dâu trên đĩa và 2 quả trên lá. Các chú gấu bông đang chờ ăn.',
    goal: 'Em muốn mời mỗi chú gấu một quả dâu.',
    question: 'Có đủ dâu cho mấy chú gấu?',
    steps: [
      'Chỉ vào từng quả trên đĩa và đếm 1, 2, 3. Sang chiếc lá, em đếm tiếp 4, 5.',
      'Có 5 quả. Đặt mỗi quả trước một chú gấu, em mời được 5 chú.'
    ],
    takeaway: 'Đếm mỗi vật một lần, số cuối cùng cho biết có tất cả bao nhiêu vật.'
  },
  G01T02: {
    title: 'Cốc cho đội múa',
    scene: 'Có 6 bạn vừa tập múa xong. Trên khay có 4 chiếc cốc.',
    goal: 'Em muốn mỗi bạn có một cốc để uống nước.',
    question: 'Đã đủ cốc chưa? Nếu thiếu, em lấy thêm mấy chiếc?',
    steps: [
      'Em đưa 4 cốc cho 4 bạn. Vẫn còn 2 bạn chưa có cốc.',
      'Em lấy thêm 2 cốc. Bây giờ cả 6 bạn đều có cốc.'
    ],
    takeaway: 'Ghép mỗi bạn với một chiếc cốc để nhìn ra bên nào còn thiếu.'
  },
  G01T03: {
    title: 'Chuyến xe của thỏ',
    scene: 'Trên xe có 4 bạn thỏ. Đến gốc cây, 3 bạn nữa lên xe.',
    goal: 'Bác tài muốn phát cho mỗi bạn thỏ một chiếc vé.',
    question: 'Bác cần phát tất cả mấy vé?',
    steps: [
      'Trên xe đã có 4 bạn. Đếm tiếp từng bạn mới lên, em đọc 5, 6, 7.',
      'Có 4 + 3 = 7 bạn thỏ. Phát 4 vé cho nhóm đầu và 3 vé cho nhóm sau là vừa đủ 7 vé.'
    ],
    takeaway: 'Khi có thêm bạn, em đếm tiếp từ số bạn đã có.'
  },
  G01T04: {
    title: 'Những chiếc thuyền giấy',
    scene: 'Em gấp được 8 chiếc thuyền. Em thả 3 chiếc xuống nước.',
    goal: 'Em muốn cất mỗi chiếc chưa thả vào một ngăn hộp.',
    question: 'Em cần mấy ngăn hộp?',
    steps: [
      'Vẽ 8 chiếc thuyền rồi gạch đi 3 chiếc đã thả. Em còn 8 − 3 = 5 chiếc.',
      'Cần 5 ngăn. Đếm cả 5 chiếc trong hộp và 3 chiếc dưới nước thì đủ 8 chiếc.'
    ],
    takeaway: 'Muốn biết còn lại bao nhiêu, em bớt đi phần đã lấy ra.'
  },
  G01T05: {
    title: 'Bánh xe của ô tô giấy',
    scene: 'Em đang làm ô tô giấy. Trên bàn có ba miếng bìa như hình.',
    goal: 'Em cần một miếng có đường viền cong, không có góc để làm bánh xe.',
    question: 'Em chọn miếng bên trái, ở giữa hay bên phải? Miếng đó có hình gì?',
    steps: [
      'Em thử lần ngón tay theo viền mỗi miếng. Hình vuông và hình tam giác đều có góc.',
      'Miếng ở giữa có viền cong liền một vòng. Đó là hình tròn, vừa làm bánh xe.'
    ],
    takeaway: 'Em có thể tìm một hình bằng cách nhìn đường viền và vị trí của nó.'
  },
  G01T06: {
    title: 'Bó que làm hàng rào',
    scene: 'Em có một bó 10 que và 4 que rời.',
    goal: 'Em muốn dựng hàng rào cho nhà búp bê, mỗi que làm một cọc.',
    question: 'Em dựng được tất cả mấy cọc?',
    steps: [
      'Một bó có 10 que. Đếm tiếp 4 que rời, em được 11, 12, 13, 14.',
      'Em dựng được 14 cọc. Chỉ vào 10 cọc đầu thì còn đúng 4 cọc nữa.'
    ],
    takeaway: 'Một chục là 10, thêm mấy que rời thì đếm tiếp bấy nhiêu.'
  },
  G01T07: {
    title: 'Khay trứng sắp đầy',
    scene: 'Khay có 10 ô, mỗi ô đựng 1 quả. Trong khay đã có 8 quả trứng, trên bàn còn 5 quả.',
    goal: 'Em muốn xếp đầy khay rồi cất số trứng còn lại vào rổ.',
    question: 'Khi khay đầy, em cho mấy quả vào rổ? Tất cả có mấy quả trứng?',
    steps: [
      'Khay còn 10 − 8 = 2 ô trống. Em chuyển 2 quả từ bàn vào khay.',
      'Còn 5 − 2 = 3 quả cho vào rổ. Đếm cả khay và rổ, em có 10 + 3 = 13 quả trứng.'
    ],
    takeaway: 'Khi cộng qua 10, em lấy vừa đủ cho tròn 10 rồi cộng phần còn lại.'
  },
  G01T08: {
    title: 'Tặng nhãn dán',
    scene: 'Em có 10 nhãn dán trong túi và 3 nhãn để trên bàn.',
    goal: 'Em muốn tặng bạn 5 nhãn và lấy những nhãn trên bàn trước.',
    question: 'Tặng xong, em còn mấy nhãn?',
    steps: [
      'Em đưa bạn 3 nhãn trên bàn. Muốn đủ 5 nhãn, em lấy thêm 2 nhãn trong túi.',
      'Túi còn 10 − 2 = 8 nhãn. Em giữ 8, bạn có 5, cộng lại vẫn là 13 nhãn.'
    ],
    takeaway: 'Khi bớt qua 10, em có thể bớt đến 10 rồi bớt tiếp.'
  },
  G01T09: {
    title: 'Tìm đúng tủ giày',
    scene: 'Trên thẻ của em có 4 bó que, mỗi bó 10 que, và 1 que rời.',
    goal: 'Em phải mở tủ có số bằng số que trên thẻ.',
    question: 'Trước mặt có tủ 14 và tủ 41. Em mở tủ nào?',
    steps: [
      'Bốn bó là 4 chục, tức 40 que. Thêm 1 que rời, em có 41 que.',
      'Em mở tủ 41. Số 14 chỉ có 1 chục và 4 đơn vị.'
    ],
    takeaway: 'Trong số có hai chữ số, chữ số bên trái cho biết số chục, bên phải cho biết số đơn vị.'
  },
  G01T10: {
    title: 'Đèn lồng cho sân trường',
    scene: 'Lớp em làm được 23 đèn lồng đỏ và 14 đèn lồng vàng.',
    goal: 'Cô muốn treo mỗi đèn vào một chiếc móc.',
    question: 'Cô cần chuẩn bị bao nhiêu móc?',
    steps: [
      'Gộp 3 đèn lẻ với 4 đèn lẻ, em được 7 đèn. Gộp 2 chục với 1 chục, em được 3 chục.',
      'Cần 37 móc vì 23 + 14 = 37. Treo 23 đèn đỏ xong, còn vừa 14 móc cho đèn vàng.'
    ],
    takeaway: 'Khi cộng hai số, em gộp đơn vị với đơn vị, chục với chục.'
  },
  G01T11: {
    title: 'Đo chiếc lá',
    scene: 'Vạch 0 trên thước đã mờ. Em đặt một đầu chiếc lá ở vạch 2 cm, đầu kia tới vạch 8 cm.',
    goal: 'Em cần ghi chiều dài chiếc lá vào sổ cây.',
    question: 'Em ghi mấy xăng-ti-mét?',
    steps: [
      'Từ vạch 2 đến vạch 3 là 1 cm. Em đếm tiếp các khoảng đến vạch 8.',
      'Có 6 khoảng, mỗi khoảng 1 cm. Lá dài 8 − 2 = 6 cm.'
    ],
    takeaway: 'Để đo chiều dài, em nhìn số ở hai đầu chiếc lá rồi lấy số lớn trừ số bé.'
  },
  G01T12: {
    title: 'Hẹn nhau xem múa rối',
    scene: 'Hôm nay là thứ Sáu. Rạp diễn vào 9 giờ sáng mai.',
    goal: 'Em muốn nhờ bố đặt chuông để cả nhà nhớ giờ xem.',
    question: 'Buổi diễn vào thứ mấy? Lúc đó kim ngắn và kim dài chỉ số nào?',
    steps: [
      'Sau thứ Sáu là thứ Bảy. Vậy buổi diễn vào sáng thứ Bảy.',
      'Đúng 9 giờ, kim ngắn chỉ 9, kim dài chỉ 12. Em nhắc bố cả ngày và giờ đó.'
    ],
    takeaway: 'Khi hẹn ai, em xem ngày trên lịch và xem giờ trên đồng hồ.'
  },
  // Lớp 2
  G02T01: {
    title: 'Mã mở rương kho báu',
    scene: 'Trên nắp rương có hình 3 túi, mỗi túi 100 hạt, và 5 hạt rời.',
    goal: 'Em cần nhập số hạt vào ba ô theo thứ tự trăm, chục, đơn vị.',
    question: 'Em nhập 305 hay 350?',
    steps: [
      'Ba túi là 3 trăm. Có 5 hạt rời, chưa đủ 1 chục, nên ô hàng chục ghi 0.',
      'Em nhập 305. Nếu nhập 350 thì phần lẻ sẽ thành 5 chục, tức 50 hạt.'
    ],
    takeaway: 'Sau khi tách các trăm, nếu số hạt còn lại chưa đủ một chục thì em viết 0 ở hàng chục.'
  },
  G02T02: {
    title: 'Vườn hoa sắp mở cửa',
    scene: 'Có 28 khách đang chờ ở cổng trước và 17 khách ở cổng sau.',
    goal: 'Quầy vé cần in đủ vé cho cả hai nhóm, mỗi khách một vé.',
    question: 'Quầy cần in mấy vé?',
    steps: [
      'Tách 2 người trong nhóm 17 để ghép với 28 thành 30. Nhóm sau còn 15 người.',
      'Cần 30 + 15 = 45 vé. Phát 28 vé ở cổng trước thì còn đúng 17 vé cho cổng sau.'
    ],
    takeaway: 'Em có thể chuyển vài đơn vị từ nhóm này sang nhóm kia cho tròn chục mà tổng vẫn giữ nguyên.'
  },
  G02T03: {
    title: 'Gửi thiệp cho bạn',
    scene: 'Lúc đầu, hòm thư lớp có 52 tấm thiệp. Cô đã phát 27 tấm.',
    goal: 'Em muốn cho mỗi tấm chưa phát vào một phong bì.',
    question: 'Em cần bao nhiêu phong bì?',
    steps: [
      '52 có 5 chục và 2 đơn vị. Đổi 1 chục lấy 10 đơn vị, em có 4 chục và 12 đơn vị.',
      'Bớt 7 đơn vị còn 5, bớt 2 chục còn 2 chục. Cần 25 phong bì.',
      'Thử lại, 25 + 27 = 52 tấm thiệp.'
    ],
    takeaway: 'Khi không đủ đơn vị để trừ, em đổi một chục lấy mười đơn vị.'
  },
  G02T04: {
    title: 'Dép cho các bạn nhỏ',
    scene: 'Có 6 bạn muốn vào phòng chơi. Mỗi bạn cần một đôi dép.',
    goal: 'Em phụ cô lấy dép ở kệ, từng chiếc một.',
    question: 'Em lấy mấy chiếc dép cho đủ 6 đôi?',
    steps: [
      'Mỗi đôi có 2 chiếc. Chỉ vào từng đôi và đếm 2, 4, 6, 8, 10, 12.',
      'Có 6 nhóm, mỗi nhóm 2 chiếc. Em lấy 2 × 6 = 12 chiếc, ghép lại vừa đủ 6 đôi.'
    ],
    takeaway: 'Khi các nhóm có cùng số đồ vật, em có thể đếm cách đều hoặc dùng phép nhân.'
  },
  G02T05: {
    title: 'Quầy vé trò chơi',
    scene: 'Một lượt ném vòng cần 5 thẻ. Nhóm em muốn chơi 4 lượt.',
    goal: 'Nhóm em đang có 18 thẻ.',
    question: 'Nhóm em đã đủ thẻ chưa? Nếu thiếu, cần đổi thêm mấy thẻ?',
    steps: [
      'Đếm 5, 10, 15, 20. Bốn lượt cần 5 × 4 = 20 thẻ.',
      'Em còn thiếu 20 − 18 = 2 thẻ. Thêm 2 vào 18 là vừa đủ 20.'
    ],
    takeaway: 'Đếm số thẻ cho tất cả các lượt trước rồi so với số đang có.'
  },
  G02T06: {
    title: 'Chia quýt cho hai đội',
    scene: 'Em có 16 quả quýt và 2 đĩa trống.',
    goal: 'Em muốn chia đều quýt cho hai đội, mỗi đội nhận một đĩa.',
    question: 'Mỗi đĩa có mấy quả khi em chia hết quýt?',
    steps: [
      'Mỗi lượt em đặt 1 quả lên từng đĩa. Sau 8 lượt thì hết 16 quả.',
      'Mỗi đĩa có 16 : 2 = 8 quả. Gộp hai đĩa lại được 8 + 8 = 16 quả.'
    ],
    takeaway: 'Chia đều thành hai phần thì mỗi phần là một nửa của cả nhóm.'
  },
  G02T07: {
    title: 'Những bó hoa nhỏ',
    scene: 'Lớp em vừa hái được 35 bông cúc ở vườn trường.',
    goal: 'Cứ đủ 5 bông, em buộc thành một bó để tặng các cô.',
    question: 'Em cần mấy sợi dây nếu mỗi bó buộc một sợi?',
    steps: [
      'Em đếm theo từng bó, được 5, 10, 15, 20, 25, 30, 35 bông.',
      'Có 35 : 5 = 7 bó nên cần 7 sợi dây. Thử lại, 5 × 7 = 35 bông.'
    ],
    takeaway: 'Khi biết mỗi nhóm có mấy vật, em chia tổng số vật cho số vật trong một nhóm để tìm số nhóm.'
  },
  G02T08: {
    title: 'Dòng số bị nước làm nhòe',
    scene: 'Thư viện chỉ mở buổi sáng và buổi chiều. Cả ngày có 43 cuốn sách được mượn, trong đó buổi sáng có 18 cuốn.',
    goal: 'Nước làm nhòe số sách cô thủ thư ghi cho buổi chiều.',
    question: 'Buổi chiều, thư viện cho mượn mấy cuốn sách?',
    steps: [
      'Cộng số sách hai buổi thì được 43. Em đã biết buổi sáng có 18 cuốn.',
      'Buổi chiều có 43 − 18 = 25 cuốn. Điền thử vào sổ, 18 + 25 = 43.'
    ],
    takeaway: 'Muốn tìm một phần còn thiếu trong phép cộng, em lấy tổng trừ phần đã biết.'
  },
  G02T09: {
    title: 'Đo đường kiến đi',
    scene: 'Kiến bò hết một cạnh sách dài 2 dm rồi rẽ ở góc sách và bò hết cạnh dài 15 cm.',
    goal: 'Em muốn đặt một sợi chỉ vừa khít theo đường kiến bò.',
    question: 'Sợi chỉ phải dài bao nhiêu xăng-ti-mét?',
    steps: [
      'Đổi 2 dm thành 20 cm để hai đoạn cùng đơn vị.',
      'Sợi chỉ cần dài 20 + 15 = 35 cm. Gập ở mốc 20 cm thì đoạn còn lại dài đúng 15 cm.'
    ],
    takeaway: 'Muốn tìm độ dài đường gấp khúc, em đổi các đoạn về cùng đơn vị rồi cộng lại.'
  },
  G02T10: {
    title: 'Đổi bình đựng nước',
    scene: 'Bình lớn đang có 6 lít nước. Mỗi chai nhỏ đựng đầy được 2 lít.',
    goal: 'Em muốn rót hết nước vào các chai để mang đi dã ngoại, không làm đổ giọt nào.',
    question: 'Em cần ít nhất mấy chai?',
    steps: [
      'Hai chai đầy chỉ đựng được 2 + 2 = 4 lít. Vẫn còn 2 lít trong bình.',
      'Rót nốt vào chai thứ ba thì vừa hết. Cần 3 chai vì 2 + 2 + 2 = 6 lít.'
    ],
    takeaway: 'Rót sang bình khác mà không làm đổ thì tổng số lít nước vẫn giữ nguyên.'
  },
  G02T11: {
    title: 'Kịp giờ tàu chạy',
    scene: 'Em đến cửa ga lúc 8 giờ 15 phút. Tàu chạy lúc 8 giờ 30 phút.',
    goal: 'Em cần 10 phút để đi từ cửa ga đến chỗ lên tàu.',
    question: 'Nếu đi ngay, em đến sớm hay muộn so với giờ tàu chạy? Bao nhiêu phút?',
    steps: [
      'Đi 10 phút từ 8 giờ 15 phút, em tới nơi lúc 8 giờ 25 phút.',
      'Từ phút 25 đến phút 30 còn 5 phút. Em đến sớm 5 phút.'
    ],
    takeaway: 'So giờ đến nơi với giờ tàu chạy để biết mình còn bao nhiêu thời gian.'
  },
  G02T12: {
    title: 'Khung cửa sổ cho nhà giấy',
    scene: 'Em có 4 que kem để làm khung cửa sổ cho nhà giấy. Mỗi que làm đúng một cạnh thẳng.',
    goal: 'Em ghép hết 4 que thành một khung kín để dán giấy màu vào bên trong.',
    question: 'Khung của em có dạng hình tam giác hay hình tứ giác? Vì sao?',
    steps: [
      'Em lần theo viền khung, mỗi que là một cạnh. Dùng hết 4 que thì có 4 cạnh.',
      'Khung là hình tứ giác. Tam giác chỉ có 3 cạnh nên sẽ thừa một que.'
    ],
    takeaway: 'Em nhận ra hình tam giác và hình tứ giác bằng cách đếm các cạnh thẳng bao quanh hình.'
  },
  G02T13: {
    title: 'Bảng táo của hai tổ',
    scene: 'Trên bảng, mỗi hình quả táo thay cho 2 quả táo thật. Tổ Chim có 4 hình, tổ Cá có 3 hình.',
    goal: 'Cô muốn thêm táo cho tổ có ít táo hơn để hai tổ có số táo bằng nhau.',
    question: 'Cô cần thêm táo cho tổ nào? Thêm mấy quả táo thật?',
    steps: [
      'Tổ Cá ít hơn tổ Chim 1 hình táo. Mỗi hình thay cho 2 quả thật.',
      'Tổ Cá cần thêm 2 quả. Kiểm tra bằng cách đếm, tổ Cá có 6 quả, thêm 2 quả là bằng 8 quả của tổ Chim.'
    ],
    takeaway: 'Trước khi đếm trên biểu đồ tranh, em xem mỗi hình thay cho bao nhiêu vật thật.'
  },
  G02T14: {
    title: 'Cánh cửa kho báu',
    scene: 'Túi có 3 thẻ vàng và 1 thẻ xanh. Em nhắm mắt rút một thẻ.',
    goal: 'Trò chơi quy định ai rút được thẻ vàng thì được mở cửa kho báu.',
    question: 'Em có chắc mở được cửa không? Vì sao?',
    steps: [
      'Nếu rút thẻ vàng, em mở được cửa. Nhưng thẻ xanh cũng có thể được rút ra.',
      'Vì vẫn có thể gặp thẻ xanh nên em chưa chắc mở được cửa, dù thẻ vàng nhiều hơn.'
    ],
    takeaway: 'Muốn biết việc gì có chắc xảy ra không, em thử tìm một cách khiến việc ấy không xảy ra.'
  },
  // Lớp 3
  G03T01: {
    title: 'Biển chỉ đường đến thác',
    scene: 'Bản đồ ghi từ cổng rừng đến thác dài 34 567 m.',
    goal: 'Em phụ chú kiểm lâm làm tấm biển mới, chỉ ghi số mét tròn nghìn gần nhất.',
    question: 'Em ghi 34 000 m hay 35 000 m?',
    steps: [
      'Từ 34 000 đến 34 567 là 567 m. Từ 34 567 đến 35 000 là 433 m.',
      'Vì 433 bé hơn 567 nên 34 567 gần 35 000 hơn. Em ghi 35 000 m.'
    ],
    takeaway: 'Khi làm tròn đến hàng nghìn, em chọn mốc nghìn gần nhất. Nếu cách đều hai mốc, em chọn mốc lớn hơn.'
  },
  G03T02: {
    title: 'Hàng ghế trong rạp xiếc',
    scene: 'Khán đài nhỏ có 7 hàng ghế. Mỗi hàng có 6 ghế và mỗi ghế dành cho một bạn.',
    goal: 'Em phụ trách xếp chỗ cho đoàn 40 bạn.',
    question: 'Cả đoàn có đủ chỗ ngồi không? Nếu đủ, còn trống mấy ghế?',
    steps: [
      'Năm hàng đầu có 6 × 5 = 30 ghế. Hai hàng cuối có 6 × 2 = 12 ghế.',
      'Khán đài có 30 + 12 = 42 ghế, đủ cho cả đoàn và còn trống 42 − 40 = 2 ghế.'
    ],
    takeaway: 'Khi quên một phép nhân, em có thể tách số nhóm thành hai phần dễ tính rồi cộng hai kết quả.'
  },
  G03T03: {
    title: 'In tờ rơi cho ngày hội',
    scene: 'Bốn đội cùng đi phát tờ rơi. Mỗi đội đăng ký 126 tờ.',
    goal: 'Máy in chỉ còn 500 tờ giấy, mỗi tờ giấy in được một tờ rơi.',
    question: 'Số giấy còn lại đã đủ chưa? Nếu thiếu thì thiếu mấy tờ?',
    steps: [
      'Mỗi đội lấy 125 tờ thì 4 đội cần 125 × 4 = 500 tờ.',
      'Mỗi đội còn cần thêm 1 tờ. Tổng số cần in là 126 × 4 = 504 tờ, thiếu 4 tờ giấy.'
    ],
    takeaway: 'Em có thể nhân một số gần đó trước rồi bù đúng phần chênh lệch cho từng nhóm.'
  },
  G03T04: {
    title: 'Bàn cho lớp học làm gốm',
    scene: 'Lớp có 29 bạn. Mỗi bàn làm gốm chỉ có chỗ cho 4 bạn.',
    goal: 'Cả lớp làm gốm cùng lúc nên ai cũng cần có chỗ ngồi.',
    question: 'Em phải đặt ít nhất bao nhiêu bàn?',
    steps: [
      'Xếp 4 bạn một bàn thì 29 : 4 được 7, dư 1. Bảy bàn chỉ đủ chỗ cho 28 bạn.',
      'Bạn còn lại cũng cần ngồi nên phải thêm một bàn. Tám bàn có 32 chỗ, đủ cho cả lớp.'
    ],
    takeaway: 'Khi tất cả mọi người đều cần chỗ, dù chỉ dư một người cũng phải thêm chỗ cho người ấy.'
  },
  G03T05: {
    title: 'Quầy bánh cuối buổi',
    scene: 'Trên quầy có 3 hộp, mỗi hộp 6 chiếc bánh. Bên cạnh còn 4 chiếc bánh lẻ.',
    goal: 'Em muốn chuyển hết bánh sang một khay chỉ đựng được 20 chiếc.',
    question: 'Khay có đủ chỗ không? Vì sao?',
    steps: [
      'Ba hộp có 6 × 3 = 18 chiếc. Tính cả bánh lẻ được 18 + 4 = 22 chiếc.',
      'Khay chỉ đựng được 20 chiếc nên còn 2 chiếc ở ngoài. Thử lại, 20 + 2 = 22.'
    ],
    takeaway: 'Trong phép tính 4 + 6 × 3, em nhân trước để đếm bánh trong hộp rồi mới cộng bánh lẻ.'
  },
  G03T06: {
    title: 'Mua đất nặn ở cửa hàng',
    scene: 'Lần trước, lớp mua 3 hộp đất nặn cùng giá hết 24 000 đồng. Hôm nay giá mỗi hộp vẫn như cũ.',
    goal: 'Em cần mua thêm 5 hộp và muốn mang vừa đủ tiền.',
    question: 'Em cần mang bao nhiêu đồng?',
    steps: [
      'Chia tiền lần trước cho 3, em được giá một hộp là 24 000 : 3 = 8 000 đồng.',
      'Năm hộp hết 8 000 × 5 = 40 000 đồng. Ba hộp hết 24 000 đồng và hai hộp hết 16 000 đồng, cộng lại cũng được 40 000 đồng.'
    ],
    takeaway: 'Muốn tìm tiền của một số hộp khác, em tìm giá một hộp trước.'
  },
  G03T07: {
    title: 'Góc trồng cây thơm',
    scene: 'Em có 24 chậu cây. Cô dặn dành 1/3 số chậu để trồng húng quế.',
    goal: 'Em cần viết cho mỗi chậu trồng húng quế một nhãn “Húng quế”.',
    question: 'Em cần viết mấy nhãn?',
    steps: [
      'Chia đều 24 chậu thành 3 nhóm. Mỗi nhóm có 24 : 3 = 8 chậu.',
      'Lấy một nhóm để trồng húng quế, em cần 8 nhãn. Ba nhóm 8 chậu gộp lại vừa đủ 24 chậu.'
    ],
    takeaway: 'Tìm một phần ba của một số là chia số đó thành ba phần bằng nhau rồi lấy một phần.'
  },
  G03T08: {
    title: 'Viền tranh bằng dây màu',
    scene: 'Bức tranh hình chữ nhật rộng 9 cm, dài 14 cm.',
    goal: 'Em muốn dán dây màu quanh đủ bốn cạnh, hai đầu dây vừa chạm nhau.',
    question: 'Em cắt một đoạn dây dài bao nhiêu xăng-ti-mét?',
    steps: [
      'Đi một vòng quanh tranh, em qua hai cạnh dài 14 cm và hai cạnh rộng 9 cm.',
      'Dây cần dài (14 + 9) × 2 = 46 cm. Cộng từng cạnh 14 + 9 + 14 + 9 cũng được 46 cm.'
    ],
    takeaway: 'Độ dài đường viền chính là chu vi, nên em tính cả bốn cạnh.'
  },
  G03T09: {
    title: 'Lát sân cho ngôi nhà mô hình',
    scene: 'Sân hình chữ nhật dài 7 cm, rộng 4 cm. Mỗi miếng gạch giấy là hình vuông cạnh 1 cm.',
    goal: 'Em muốn phủ kín mặt sân, không để hở và không chồng gạch.',
    question: 'Em cần mấy miếng gạch? Diện tích sân bằng bao nhiêu xăng-ti-mét vuông?',
    steps: [
      'Dọc theo chiều dài xếp được 7 miếng. Theo chiều rộng có 4 hàng như vậy.',
      'Em cần 7 × 4 = 28 miếng. Mỗi miếng phủ 1 cm² nên diện tích sân là 28 cm².'
    ],
    takeaway: 'Diện tích cho biết có bao nhiêu ô vuông đơn vị phủ kín một mặt.'
  },
  G03T10: {
    title: 'Pha nước chanh cho đội bóng',
    scene: 'Bình có 1 lít nước chanh. Mỗi cốc của đội đựng đầy được 200 ml.',
    goal: 'Em muốn rót đầy cả 4 cốc rồi cất phần còn lại.',
    question: 'Sau khi rót, trong bình còn bao nhiêu mi-li-lít?',
    steps: [
      'Đổi 1 lít thành 1 000 ml. Bốn cốc đựng 200 × 4 = 800 ml.',
      'Trong bình còn 1 000 − 800 = 200 ml. Đổ lại cả 4 cốc vào bình thì đủ 1 000 ml.'
    ],
    takeaway: 'Khi đề cho cả lít và mi-li-lít, em đổi về cùng một đơn vị trước khi tính.'
  },
  G03T11: {
    title: 'Khoảng nghỉ giữa hai tiết mục',
    scene: 'Tiết mục của em kết thúc lúc 9 giờ 48 phút. Đến 10 giờ 12 phút, em phải trở lại sân khấu.',
    goal: 'Em muốn biết mình có đủ 20 phút để thay trang phục không.',
    question: 'Em có đủ thời gian không? Nếu đủ, còn dư bao nhiêu phút?',
    steps: [
      'Từ 9 giờ 48 phút đến 10 giờ là 12 phút. Từ 10 giờ đến 10 giờ 12 phút là 12 phút nữa.',
      'Em có 12 + 12 = 24 phút. Thay trang phục mất 20 phút nên còn dư 4 phút.'
    ],
    takeaway: 'Khi khoảng thời gian đi qua một giờ tròn, em tính từng đoạn rồi cộng lại.'
  },
  G03T12: {
    title: 'Tiền thừa ở quầy sách',
    scene: 'Em mua một quyển truyện giá 36 000 đồng và một chiếc bút giá 8 000 đồng. Em đưa cô bán hàng 50 000 đồng.',
    goal: 'Cô trả lại một tờ 5 000 đồng và một tờ 1 000 đồng.',
    question: 'Em nhận lại đúng số tiền thừa chưa?',
    steps: [
      'Hai món hết 36 000 + 8 000 = 44 000 đồng. Tiền thừa phải là 50 000 − 44 000 = 6 000 đồng.',
      'Hai tờ cô trả có giá trị 5 000 + 1 000 = 6 000 đồng. Vậy em đã nhận đủ.'
    ],
    takeaway: 'Tiền mua hàng cộng với tiền thừa phải bằng số tiền em đã đưa.'
  },
  G03T13: {
    title: 'Chỗ buộc dây cho biển tên',
    scene: 'Thanh gỗ AB dài 18 cm. Em cần buộc dây ở chính giữa thanh để treo biển tên.',
    goal: 'Bạn định buộc dây cách đầu A 8 cm. Em hãy so chỗ đó với vị trí dấu hỏi trên hình.',
    question: 'Chỗ bạn chọn đã đúng chưa? Nếu chưa, em dịch dây mấy xăng-ti-mét về phía nào?',
    steps: [
      'Chính giữa thanh là chỗ cách mỗi đầu 18 : 2 = 9 cm. Chỗ bạn chọn chỉ cách A 8 cm, còn thiếu 1 cm.',
      'Em dịch dây 1 cm về phía B. Lúc này hai đoạn đều dài 9 cm và 9 + 9 = 18 cm.'
    ],
    takeaway: 'Trung điểm nằm trên đoạn thẳng và cách đều hai đầu mút.'
  },
  G03T14: {
    title: 'Sổ ghi kết quả vòng quay',
    scene: 'Vòng quay có ba màu đỏ, xanh, vàng. Em quay 10 lượt và mỗi lượt kim chỉ đúng một màu.',
    goal: 'Sổ chỉ còn ghi 4 lượt đỏ và 3 lượt xanh vì dòng màu vàng bị xóa.',
    question: 'Kim đã chỉ màu vàng mấy lượt? Lượt sau có chắc vào màu vàng không?',
    steps: [
      'Màu đỏ và xanh có 4 + 3 = 7 lượt. Màu vàng có 10 − 7 = 3 lượt.',
      'Kiểm tra lại, 4 + 3 + 3 = 10 lượt. Cả ba màu vẫn có thể xuất hiện ở lượt tiếp nên chưa chắc kim chỉ màu vàng.'
    ],
    takeaway: 'Sổ ghi giúp em biết những gì đã xảy ra, còn lượt quay tiếp theo vẫn có nhiều khả năng.'
  },
  // Lớp 4
  M01: {
    title: 'Hộp phấn cho các lớp',
    scene: 'Kho có 86 viên phấn màu. Cứ 8 viên thì đóng thành một hộp.',
    goal: 'Mỗi lớp cần nhận một hộp đầy, số phấn lẻ được giữ lại ở kho.',
    question: 'Phát được cho mấy lớp? Kho còn mấy viên lẻ?',
    steps: [
      'Mười hộp dùng 8 × 10 = 80 viên. Còn lại 86 − 80 = 6 viên.',
      'Sáu viên chưa đủ thêm một hộp. Phát được cho 10 lớp, còn 6 viên lẻ. Thử lại, 8 × 10 + 6 = 86.'
    ],
    takeaway: 'Trong phép chia có dư, số dư phải nhỏ hơn số chia.'
  },
  M02: {
    title: 'Con số trên bảng quyên góp',
    scene: 'Màn hình ở hội sách hiện số tiền 2 053 000 đồng.',
    goal: 'Một bạn đọc phần sau hai triệu là 530 nghìn đồng, bạn khác đọc là 53 nghìn đồng.',
    question: 'Ai đọc đúng? Em giải thích bằng giá trị các chữ số được không?',
    steps: [
      'Tách số thành ba lớp từ phải sang trái, em có 2 triệu, 053 nghìn và 000 đơn vị.',
      'Chữ số 5 ở hàng chục nghìn, chữ số 3 ở hàng nghìn. Cộng 50 000 và 3 000 được 53 000 đồng. Bạn thứ hai đọc đúng.'
    ],
    takeaway: 'Tách số thành từng nhóm ba chữ số từ phải sang trái để đọc đúng từng lớp.'
  },
  M03: {
    title: 'Mỗi đội nhận một túi đồ',
    scene: 'Có 4 đội thi vẽ. Mỗi túi đồ có 6 bút chì và 3 bút màu.',
    goal: 'Em cần làm cho mỗi đội một túi giống nhau và tính tổng số bút phải lấy.',
    question: 'Em chọn phép tính 6 + 3 × 4 hay (6 + 3) × 4? Vì sao?',
    steps: [
      'Một túi có 6 + 3 = 9 bút. Bốn túi cần (6 + 3) × 4 = 36 bút.',
      'Thử đếm riêng từng loại, có 6 × 4 = 24 bút chì và 3 × 4 = 12 bút màu. Tổng vẫn là 36 bút.'
    ],
    takeaway: 'Dùng ngoặc để gộp đúng những thứ cùng lặp lại trong mỗi nhóm.'
  },
  M04: {
    title: 'Cánh quạt giấy',
    scene: 'Em mở quạt cho hai nan ngoài cùng tạo thành một góc vuông. Sau đó em mở rộng thêm 35°.',
    goal: 'Em muốn chọn nhãn “góc nhọn”, “góc vuông” hoặc “góc tù” cho chiếc quạt đang mở.',
    question: 'Hai nan ngoài tạo thành góc bao nhiêu độ? Em chọn nhãn nào?',
    steps: [
      'Góc vuông có số đo 90°. Mở thêm 35° thì góc tăng lên 90° + 35° = 125°.',
      'Góc 125° lớn hơn 90° nhưng nhỏ hơn 180°. Em chọn nhãn “góc tù”.'
    ],
    takeaway: 'Em dùng mốc 90° và 180° để nhận ra một góc tù.'
  },
  M05: {
    title: 'Chuyến chở gạo cuối ngày',
    scene: 'Xe chở được nhiều nhất 1 tấn hàng. Trong kho có 8 bao gạo, mỗi bao nặng 1 tạ, và 5 bao nhỏ, mỗi bao nặng 30 kg.',
    goal: 'Bác tài muốn chở hết gạo trong một chuyến mà vẫn đúng tải trọng.',
    question: 'Xe có chở hết được không? Nếu được, xe còn chở thêm được bao nhiêu ki-lô-gam?',
    steps: [
      'Một tạ bằng 100 kg nên 8 bao lớn nặng 800 kg. Năm bao nhỏ nặng 30 × 5 = 150 kg.',
      'Tổng khối lượng là 950 kg. Một tấn bằng 1 000 kg nên xe chở hết và còn chở thêm được 1 000 − 950 = 50 kg.'
    ],
    takeaway: 'Khi so với giới hạn tải trọng, em đổi tất cả khối lượng về cùng một đơn vị.'
  },
  M06: {
    title: 'Hai thùng truyện vừa tới',
    scene: 'Hai thùng có tổng cộng 96 quyển truyện. Thùng xanh nhiều hơn thùng đỏ 18 quyển.',
    goal: 'Em phải dán nhãn số sách lên từng thùng trước khi chuyển vào thư viện.',
    question: 'Mỗi thùng có bao nhiêu quyển?',
    steps: [
      'Tạm lấy 18 quyển ra khỏi thùng xanh. Hai thùng còn bằng nhau và có tất cả 96 − 18 = 78 quyển.',
      'Thùng đỏ có 78 : 2 = 39 quyển. Trả lại 18 quyển, thùng xanh có 39 + 18 = 57 quyển.',
      'Kiểm tra, 57 + 39 = 96 và 57 − 39 = 18.'
    ],
    takeaway: 'Biết tổng và hiệu, em có thể bớt phần hơn để tìm hai phần bằng nhau.'
  },
  M07: {
    title: 'Tấm rèm hạt gỗ',
    scene: 'Một tấm rèm gồm 14 sợi dây. Mỗi sợi cần 23 hạt gỗ.',
    goal: 'Cửa hàng chỉ còn một túi 320 hạt.',
    question: 'Cả rèm cần bao nhiêu hạt? Túi ấy có đủ không? Nếu thiếu thì thiếu mấy hạt?',
    steps: [
      'Tách 14 sợi thành 10 sợi và 4 sợi. Mười sợi dùng 230 hạt, bốn sợi dùng 23 × 4 = 92 hạt.',
      'Cả rèm cần 230 + 92 = 322 hạt. Mua 320 hạt thì thiếu 2 hạt.'
    ],
    takeaway: 'Nhân với số có hai chữ số, em có thể nhân riêng với phần chục và phần đơn vị rồi cộng hai tích.'
  },
  M08: {
    title: 'Xe đưa đón ngày tham quan',
    scene: 'Có 205 người cùng đi tham quan. Mỗi xe chở tối đa 24 hành khách.',
    goal: 'Cô cần đặt ít xe nhất mà vẫn đủ chỗ cho cả đoàn đi cùng lúc.',
    question: 'Cô cần đặt bao nhiêu xe?',
    steps: [
      'Tám xe có 24 × 8 = 192 chỗ. Còn 205 − 192 = 13 người chưa có chỗ.',
      'Mười ba người ngồi vừa trên một xe nữa vì 13 bé hơn 24. Cô đặt 9 xe, có 216 chỗ.'
    ],
    takeaway: 'Khi chia người lên xe, em kiểm tra xem số người còn dư có cần thêm một xe không.'
  },
  M09: {
    title: 'Chia lại hạt giống',
    scene: 'Ba tổ mang tới 18, 27 và 21 gói hạt giống.',
    goal: 'Ba tổ sẽ chăm ba khu vườn rộng bằng nhau nên cả lớp muốn chia đều số gói hạt.',
    question: 'Sau khi chia, mỗi tổ có mấy gói? Tổ nào cần đưa bớt gói cho hai tổ kia?',
    steps: [
      'Gộp lại có 18 + 27 + 21 = 66 gói. Chia đều cho 3 tổ thì mỗi tổ nhận 66 : 3 = 22 gói.',
      'Tổ có 27 gói đưa 4 gói cho tổ có 18 và 1 gói cho tổ có 21. Cả ba tổ đều có 22 gói.'
    ],
    takeaway: 'Trung bình cộng cho biết mỗi nhóm sẽ có bao nhiêu nếu chia đều tổng số.'
  },
  M10: {
    title: 'Chọn quầy bán sổ',
    scene: 'Quầy A bán gói 3 quyển sổ với giá 27 000 đồng. Quầy B bán gói 2 quyển cùng loại với giá 20 000 đồng.',
    goal: 'Em cần mua đúng 6 quyển và muốn chọn quầy có giá rẻ hơn.',
    question: 'Mua cả 6 quyển ở quầy nào thì tiết kiệm hơn? Tiết kiệm mấy đồng?',
    steps: [
      'Ở quầy A, mỗi quyển giá 27 000 : 3 = 9 000 đồng. Ở quầy B, mỗi quyển giá 20 000 : 2 = 10 000 đồng.',
      'Mua 6 quyển ở A hết 54 000 đồng, ở B hết 60 000 đồng. Chọn quầy A tiết kiệm 6 000 đồng.'
    ],
    takeaway: 'Hai gói có số quyển khác nhau thì em so giá một quyển trước.'
  },
  M11: {
    title: 'Sàn đọc sách bên cửa sổ',
    scene: 'Góc đọc sách có nền hình chữ nhật dài 3 m, rộng 2 m. Mỗi tấm xốp hình vuông có cạnh 5 dm.',
    goal: 'Em muốn trải kín nền, không cắt và không xếp chồng các tấm xốp.',
    question: 'Em cần bao nhiêu tấm xốp?',
    steps: [
      'Nền dài 30 dm, rộng 20 dm. Dọc chiều dài xếp được 30 : 5 = 6 tấm, dọc chiều rộng xếp được 20 : 5 = 4 tấm.',
      'Bốn hàng, mỗi hàng 6 tấm, cần 24 tấm. Mỗi tấm phủ 25 dm². Cả 24 tấm phủ 24 × 25 = 600 dm², đúng bằng diện tích nền.'
    ],
    takeaway: 'Lát kín nền bằng các tấm vuông, em kiểm tra số tấm theo cả chiều dài lẫn chiều rộng.'
  },
  M12: {
    title: 'Vạch qua đường trên sa bàn',
    scene: 'Hai mép đường thẳng song song với nhau. Em đã kẻ một vạch cắt cả hai mép và vuông góc với mép thứ nhất.',
    goal: 'Em muốn kiểm tra xem vạch qua đường có vuông góc với cả hai mép không.',
    question: 'Vạch đó tạo với mép thứ hai góc bao nhiêu độ? Em kiểm tra bằng ê ke thế nào?',
    steps: [
      'Vì hai mép đường song song nên vạch vuông góc với mép thứ nhất cũng vuông góc với mép thứ hai. Góc cần tìm là 90°.',
      'Đặt đỉnh góc vuông của ê ke vào giao điểm. Khi một cạnh góc vuông trùng với mép đường, cạnh kia phải trùng với vạch.'
    ],
    takeaway: 'Một đường thẳng vuông góc với một trong hai đường song song thì cũng vuông góc với đường còn lại.'
  },
  M13: {
    title: 'Chọn kính cho khung cửa',
    scene: 'Khung cửa có dạng hình bình hành. Hai thanh kề nhau dài 30 cm và 24 cm.',
    goal: 'Thợ làm kính cần biết có thể dùng mẫu hình thoi cho khung này không.',
    question: 'Khung cửa có phải hình thoi không? Chi tiết nào giúp em biết?',
    steps: [
      'Hai cặp cạnh đối của hình bình hành bằng nhau. Đi quanh khung, độ dài các cạnh lần lượt là 30, 24, 30 và 24 cm.',
      'Khung có hai cạnh kề dài khác nhau. Hình thoi phải có cả bốn cạnh bằng nhau nên mẫu hình thoi không phù hợp.'
    ],
    takeaway: 'Để nhận ra hình thoi, hãy kiểm tra độ dài cả bốn cạnh thay vì chỉ nhìn dáng nghiêng của hình.'
  },
  M14: {
    title: 'Báo cáo thu gom giấy',
    scene: 'Trên biểu đồ thu gom giấy, cột lớp 4A cao 7 ô, cột lớp 4B cao 5 ô. Cả hai cột đều bắt đầu từ 0, mỗi ô ứng với 3 kg giấy.',
    goal: 'Một bạn ghi lớp 4A thu nhiều hơn 4B đúng 2 kg và nhờ em kiểm tra trước khi nộp báo cáo.',
    question: 'Bạn ghi đúng chưa? Hai lớp hơn kém nhau mấy ki-lô-gam?',
    steps: [
      'Hai cột chênh nhau 7 − 5 = 2 ô. Một ô ứng với 3 kg nên 2 ô ứng với 6 kg.',
      'Lớp 4A thu 21 kg, lớp 4B thu 15 kg. Hiệu là 6 kg, nên em sửa con số 2 kg thành 6 kg.'
    ],
    takeaway: 'Khi đọc biểu đồ, em phải đổi số ô thành giá trị theo chú giải.'
  },
  M15: {
    title: 'Đường đua của hai bạn ốc sên',
    scene: 'Đường đua dài 1 m được chia thành 8 đoạn bằng nhau. Ốc Nâu đi được 5 đoạn, Ốc Vàng đi được 3 đoạn từ cùng vạch xuất phát.',
    goal: 'Em muốn ghi thành tích của từng bạn theo phần đường đã đi.',
    question: 'Mỗi bạn đi được bao nhiêu phần của cả đường đua?',
    steps: [
      'Cả đường có 8 đoạn bằng nhau, nên mỗi đoạn là 1/8 đường đua.',
      'Ốc Nâu đi 5/8 đường đua, Ốc Vàng đi 3/8. Cộng hai quãng đường được 8/8, đúng bằng chiều dài đường đua.'
    ],
    takeaway: 'Mẫu số cho biết cả đoạn đường được chia thành mấy phần bằng nhau, tử số đếm số phần đã đi.'
  },
  M16: {
    title: 'Hai thanh sô-cô-la',
    scene: 'Hai thanh sô-cô-la giống hệt nhau. Em ăn 2 trong 3 phần bằng nhau của thanh đầu, bạn ăn 4 trong 6 phần bằng nhau của thanh sau.',
    goal: 'Bạn nói mình ăn nhiều hơn vì đã ăn nhiều miếng hơn.',
    question: 'Ai ăn nhiều hơn hay hai bạn ăn bằng nhau?',
    steps: [
      'Hãy hình dung lúc chưa ăn, em chia đôi từng miếng của thanh đầu. Cả thanh có 6 miếng nhỏ. Phần em ăn bằng 4 miếng nhỏ.',
      'Hai bạn ăn bằng nhau vì 2/3 = 4/6. Rút gọn 4/6 bằng cách chia cả tử và mẫu cho 2 cũng được 2/3.'
    ],
    takeaway: 'Đổi cách chia nhỏ có thể làm số miếng tăng lên mà lượng sô-cô-la vẫn giữ nguyên.'
  },
  M17: {
    title: 'Cuộc đua đọc sách',
    scene: 'Hai bạn đọc hai bản giống nhau của cùng một cuốn sách. Linh đã đọc 3/4 cuốn, Khoa đã đọc 5/8 cuốn.',
    goal: 'Cô muốn trao cờ cho bạn đã đọc được nhiều trang hơn.',
    question: 'Ai nhận cờ? Bạn ấy đọc hơn bao nhiêu phần cuốn sách?',
    steps: [
      'Đổi 3/4 thành 6/8 vì mỗi phần tư gồm hai phần tám.',
      'Linh nhận cờ vì 6/8 lớn hơn 5/8. Linh đọc hơn 6/8 − 5/8 = 1/8 cuốn sách.'
    ],
    takeaway: 'Muốn so hai phân số, em có thể đổi chúng về cùng mẫu số rồi so tử số.'
  },
  M18: {
    title: 'Mảnh vườn dành cho hoa',
    scene: 'Em dùng 1/2 khu vườn trồng rau và 1/4 khu vườn trồng cây ăn quả. Hai phần này không chồng lên nhau.',
    goal: 'Em muốn trồng hoa trên toàn bộ phần đất còn trống.',
    question: 'Phần trồng hoa chiếm bao nhiêu phần khu vườn?',
    steps: [
      'Chia vườn thành 4 phần bằng nhau. Rau chiếm 2 phần, cây ăn quả chiếm 1 phần, đã dùng 3/4 vườn.',
      'Còn 4/4 − 3/4 = 1/4 vườn để trồng hoa. Cộng lại, 1/2 + 1/4 + 1/4 = 1.'
    ],
    takeaway: 'Muốn tìm phần còn lại, em lấy cả đơn vị trừ tổng các phần đã dùng.'
  },
  M19: {
    title: 'Tranh treo ở hành lang',
    scene: 'Triển lãm có 36 bức tranh. Trong đó, 2/3 là tranh phong cảnh và 1/4 số tranh phong cảnh vẽ biển.',
    goal: 'Em cần chuẩn bị móc cho những bức tranh phong cảnh vẽ biển, mỗi bức một móc.',
    question: 'Em cần mấy móc treo?',
    steps: [
      'Số tranh phong cảnh là 36 × 2/3 = 24 bức. Phần 1/4 chỉ tính trong 24 bức này.',
      'Có 24 × 1/4 = 6 bức vẽ biển nên cần 6 móc. Kiểm tra, 6 × 4 = 24 bức phong cảnh.'
    ],
    takeaway: 'Trước khi lấy một phân số của một số lượng, em xác định phân số ấy đang nói về nhóm nào.'
  },
  M20: {
    title: 'Rót si-rô vào chai nhỏ',
    scene: 'Cô có 3 lít si-rô. Mỗi chai đựng đầy được 3/4 lít.',
    goal: 'Em cần lấy vừa đủ số chai để rót hết si-rô, chai nào cũng đầy.',
    question: 'Em cần mấy chai?',
    steps: [
      'Mỗi lít có 4 phần tư lít. Ba lít có 12 phần tư lít, mỗi chai chứa 3 phần như vậy.',
      'Em cần 12 : 3 = 4 chai. Kiểm tra, 4 × 3/4 = 3 lít.'
    ],
    takeaway: 'Muốn biết có bao nhiêu phần 3/4 lít trong 3 lít, em tính 3 : 3/4.'
  },
  M21: {
    title: 'Cuộn dây trang trí',
    scene: 'Cuộn dây dài 24 m. Em dùng 1/3 cuộn để treo cờ rồi dùng một nửa số dây còn lại để treo đèn.',
    goal: 'Em cần thêm 9 m dây để viền sân khấu.',
    question: 'Phần dây chưa dùng có đủ viền sân khấu không? Nếu thiếu thì thiếu mấy mét?',
    steps: [
      'Treo cờ dùng 24 : 3 = 8 m nên còn 16 m. Treo đèn dùng một nửa của 16 m, tức 8 m.',
      'Em còn 16 − 8 = 8 m, thiếu 1 m để viền sân khấu. Kiểm tra, 8 + 8 + 8 = 24 m.'
    ],
    takeaway: 'Từ “còn lại” cho biết lần sau em cần lấy một phần của lượng mới.'
  },
  M22: {
    title: 'Sau ba lần mặt ngửa',
    scene: 'Em tung một đồng xu cân đối 3 lần, lần nào cũng được mặt ngửa. Em sẽ tung lại như cũ.',
    goal: 'Bạn quả quyết lần tới nhất định ra mặt sấp để bù cho ba lần trước.',
    question: 'Em có đồng ý với bạn không? Vì sao?',
    steps: [
      'Ở lần tung tiếp theo, đồng xu vẫn có thể rơi ngửa hoặc sấp. Ba lần trước không làm mặt nào biến mất.',
      'Thử nghĩ đến chuỗi ngửa, ngửa, ngửa, ngửa. Chuỗi đó vẫn có thể xảy ra, nên bạn chưa thể nói chắc lần thứ tư ra sấp.'
    ],
    takeaway: 'Kết quả những lần tung độc lập trước đó không quyết định kết quả lần tung sau.'
  },
  // Lớp 5
  G05T01: {
    title: 'Mẻ bánh đầu tiên',
    scene: 'Trong hũ còn 3/4 kg bột. Mẹ mua thêm một gói 1/2 kg.',
    goal: 'Em cần 1 kg bột để làm một mẻ bánh.',
    question: 'Gộp cả hai phần bột có đủ không? Nếu đủ thì còn dư bao nhiêu ki-lô-gam?',
    steps: [
      'Đổi 1/2 kg thành 2/4 kg. Tổng lượng bột là 3/4 + 2/4 = 5/4 kg.',
      'Tách 5/4 thành 4/4 và 1/4, em có đủ 1 kg và dư 1/4 kg.'
    ],
    takeaway: 'Quy đồng giúp em đếm những phần cùng cỡ, rồi ghép đủ một đơn vị nếu có thể.'
  },
  G05T02: {
    title: 'Đặt hộp đựng huy hiệu',
    scene: 'Huy hiệu của đội dài 3 cm 5 mm. Cửa hàng cần biết chiều dài huy hiệu tính bằng xăng-ti-mét.',
    goal: 'Em có hai phiếu đặt hộp, một phiếu ghi 3,05 cm, phiếu kia ghi 3,5 cm.',
    question: 'Em gửi phiếu nào cho cửa hàng? Vì sao?',
    steps: [
      'Một xăng-ti-mét bằng 10 mm nên 5 mm bằng 5/10 cm, tức 0,5 cm.',
      'Em chọn 3,5 cm. Đổi ngược ra mi-li-mét, 3,5 cm bằng 35 mm, đúng bằng 3 cm 5 mm.'
    ],
    takeaway: 'Chữ số đầu tiên sau dấu phẩy chỉ phần mười của đơn vị đang dùng.'
  },
  G05T03: {
    title: 'Chọn đường chạy tiếp sức',
    scene: 'Hai đường chạy từ sân tới cổng dài 1,8 km và 1,75 km. Cả hai đều bằng phẳng.',
    goal: 'Đội muốn chọn đường ngắn hơn để tiết kiệm sức.',
    question: 'Đội chọn đường nào? Đường đó ngắn hơn bao nhiêu mét?',
    steps: [
      'Viết 1,8 km thành 1,80 km. Hai số có phần nguyên bằng nhau, so tiếp hàng phần mười thì 7 bé hơn 8.',
      'Đội chọn đường 1,75 km. Đổi ra mét, đường này dài 1 750 m, ngắn hơn đường 1 800 m đúng 50 m.'
    ],
    takeaway: 'Thêm chữ số 0 vào cuối phần thập phân không làm đổi giá trị và giúp em so từng hàng.'
  },
  G05T04: {
    title: 'Cuộn dây thả diều',
    scene: 'Cuộn dây dài 12,5 m. Em cắt 3,75 m cho diều đỏ và 2,6 m cho diều xanh.',
    goal: 'Bạn cần một đoạn dài 6 m để thả chiếc diều cuối.',
    question: 'Em có đủ dây cho bạn không? Nếu đủ, cắt xong còn lại bao nhiêu mét?',
    steps: [
      'Hai lần đầu dùng 3,75 + 2,60 = 6,35 m. Cuộn dây còn 12,50 − 6,35 = 6,15 m.',
      'Em cắt được 6 m cho bạn, còn 0,15 m. Kiểm tra, 6,35 + 6 + 0,15 = 12,5 m.'
    ],
    takeaway: 'Khi cộng hoặc trừ số thập phân, em đặt các dấu phẩy thẳng cột để các chữ số cùng hàng gặp nhau.'
  },
  G05T05: {
    title: 'Bình nước rửa tay',
    scene: 'Cô có 4,5 lít nước rửa tay. Mỗi bình nhỏ đựng đầy 0,75 lít.',
    goal: 'Em cần rót đầy các bình để đặt ở các bồn rửa, không để thừa nước.',
    question: 'Em rót đầy được mấy bình?',
    steps: [
      'Đổi về mi-li-lít, em có 4 500 ml và mỗi bình đựng 750 ml. Cần tính 4 500 : 750 = 6.',
      'Em rót đầy 6 bình. Kiểm tra, 0,75 × 6 = 4,5 lít.'
    ],
    takeaway: 'Để số chia thành số tự nhiên, em có thể nhân cả số bị chia và số chia với cùng một số như 10, 100 hoặc 1 000.'
  },
  G05T06: {
    title: 'Khu đất dành cho vườn cây',
    scene: 'Trường được sử dụng khu đất rộng 0,8 ha. Lối đi và nhà kho chiếm 1 500 m².',
    goal: 'Đội trồng cây cần ít nhất 6 000 m² đất trống.',
    question: 'Đất trống có đủ cho đội không? Nếu dùng 6 000 m² thì còn dư bao nhiêu mét vuông?',
    steps: [
      'Vì 1 ha bằng 10 000 m², khu đất có diện tích 0,8 × 10 000 = 8 000 m².',
      'Trừ lối đi và nhà kho, em còn 8 000 − 1 500 = 6 500 m². Đủ cho đội và còn dư 500 m².'
    ],
    takeaway: 'Muốn biết diện tích còn dùng được, em đổi về cùng đơn vị rồi trừ phần đã có công trình.'
  },
  G05T07: {
    title: 'Hai luống hoa bên hiên',
    scene: 'Lớp có 45 cây hoa. Cứ trồng 2 cây ở luống trước thì trồng 3 cây ở luống sau.',
    goal: 'Em cần chia hết cây thành hai nhóm để các bạn mang đến đúng luống.',
    question: 'Mỗi luống nhận bao nhiêu cây?',
    steps: [
      'Một lượt chia cần 2 + 3 = 5 cây. Chia 45 cây được 45 : 5 = 9 lượt.',
      'Luống trước nhận 2 × 9 = 18 cây, luống sau nhận 3 × 9 = 27 cây. Cộng lại được 45 cây.'
    ],
    takeaway: 'Khi biết tổng và tỉ số, em cộng số phần của hai nhóm rồi tìm giá trị một phần.'
  },
  G05T08: {
    title: 'Tấm vé đang giảm giá',
    scene: 'Quầy bán vé trượt băng treo biển giảm 20%. Sau khi giảm, một vé có giá 64 000 đồng.',
    goal: 'Em muốn biết nếu mua hôm nay thì tiết kiệm được bao nhiêu so với giá gốc.',
    question: 'Giá gốc là bao nhiêu? Em tiết kiệm được mấy đồng?',
    steps: [
      'Sau khi giảm 20%, em trả 80% giá gốc. Vậy 1% giá gốc là 64 000 : 80 = 800 đồng.',
      'Giá gốc là 800 × 100 = 80 000 đồng. Em tiết kiệm 16 000 đồng, đúng bằng 20% của 80 000 đồng.'
    ],
    takeaway: 'Muốn tìm giá gốc, em xác định giá đã giảm ứng với bao nhiêu phần trăm của giá gốc.'
  },
  G05T09: {
    title: 'Cắt cờ tam giác',
    scene: 'Em có một tấm vải hình chữ nhật dài 12 cm, rộng 8 cm.',
    goal: 'Em cắt theo một đường chéo để làm hai lá cờ tam giác cho hai đội.',
    question: 'Hai lá cờ có diện tích bằng nhau không? Mỗi lá cờ có diện tích bao nhiêu?',
    steps: [
      'Cắt theo đường chéo, em được hai tam giác có thể đặt chồng khít lên nhau. Mỗi lá cờ chiếm một nửa tấm vải.',
      'Tấm vải có diện tích 12 × 8 = 96 cm². Mỗi lá cờ có diện tích 96 : 2 = 48 cm². Hai lá ghép lại vừa đủ 96 cm².'
    ],
    takeaway: 'Với tam giác, em nhân độ dài đáy với chiều cao tương ứng rồi chia cho 2.'
  },
  G05T10: {
    title: 'Tấm biển hình thang',
    scene: 'Tấm biển có dạng hình thang với hai đáy dài 80 cm và 120 cm. Khoảng cách vuông góc giữa hai đáy là 50 cm.',
    goal: 'Cửa hàng tính tiền in theo diện tích một mặt biển.',
    question: 'Em cần đặt in bao nhiêu xăng-ti-mét vuông?',
    steps: [
      'Xoay một hình thang giống hệt nửa vòng rồi ghép hai hình dọc theo một cạnh bên. Em được hình bình hành có đáy 80 + 120 = 200 cm, chiều cao 50 cm.',
      'Hình ghép có diện tích 200 × 50 = 10 000 cm². Một tấm biển chiếm một nửa, tức 5 000 cm².'
    ],
    takeaway: 'Diện tích hình thang bằng tổng độ dài hai đáy nhân chiều cao rồi chia cho 2.'
  },
  G05T11: {
    title: 'Dây đèn quanh bồn hoa',
    scene: 'Bồn hoa hình tròn có đường kính 4 m. Em có một dây đèn dài 13 m.',
    goal: 'Em muốn quấn dây một vòng theo mép bồn. Khi tính, em lấy π gần bằng 3,14.',
    question: 'Dây có đủ dài không? Nếu đủ, còn thừa khoảng bao nhiêu mét?',
    steps: [
      'Một vòng theo mép bồn là chu vi hình tròn. Độ dài cần dùng xấp xỉ 4 × 3,14 = 12,56 m.',
      'Dây dài 13 m nên đủ quấn một vòng và thừa khoảng 13 − 12,56 = 0,44 m.'
    ],
    takeaway: 'Khi đã biết đường kính, em nhân trực tiếp với π để tìm chu vi hình tròn.'
  },
  G05T12: {
    title: 'Hộp quà không nắp',
    scene: 'Em làm một hộp chữ nhật không nắp, dài 20 cm, rộng 12 cm và cao 8 cm.',
    goal: 'Em cần tính diện tích bìa cho đáy và bốn mặt bên, bỏ qua các mép dán.',
    question: 'Em cần bao nhiêu xăng-ti-mét vuông bìa?',
    steps: [
      'Đáy cần 20 × 12 = 240 cm². Hai mặt dài cần 2 × 20 × 8 = 320 cm², hai mặt ngắn cần 2 × 12 × 8 = 192 cm².',
      'Cộng diện tích năm mặt được 240 + 320 + 192 = 752 cm². Em đã tính một đáy và đủ bốn mặt bên.'
    ],
    takeaway: 'Trước khi tính bìa làm hộp, hãy đếm đúng các mặt thật sự có trên hộp.'
  },
  G05T13: {
    title: 'Cuộc hẹn trên đường ven hồ',
    scene: 'Lan và Minh ở hai đầu một con đường dài 9 km. Lúc 7 giờ, hai bạn cùng đạp xe về phía nhau với vận tốc không đổi lần lượt là 8 km/giờ và 10 km/giờ.',
    goal: 'Đội tiếp sức cần biết giờ hai bạn gặp nhau để chuẩn bị nước uống.',
    question: 'Hai bạn gặp nhau lúc mấy giờ?',
    steps: [
      'Hai bạn đi về phía nhau với tổng vận tốc 8 + 10 = 18 km/giờ. Thời gian đến lúc gặp nhau là 9 : 18 = 0,5 giờ.',
      'Nửa giờ là 30 phút. Hai bạn gặp nhau lúc 7 giờ 30 phút. Lúc đó Lan đã đi 4 km, Minh đi 5 km, cộng lại vừa 9 km.'
    ],
    takeaway: 'Khi hai bạn đi đều từ hai đầu đường về phía nhau, em chia quãng đường ban đầu cho tổng hai vận tốc để tìm thời gian gặp nhau.'
  },
  G05T14: {
    title: 'Bản tin của đội bóng rổ',
    scene: 'Trong 20 lần ném thử, Mai ném trúng rổ 15 lần.',
    goal: 'Bạn viết bản tin muốn ghi “Mai chắc chắn sẽ ném trúng 3 trong 4 lần tiếp theo”.',
    question: 'Em có nên giữ câu đó không? Em sẽ viết thế nào cho đúng với kết quả đã ghi?',
    steps: [
      'Trong buổi thử, tỉ số lần ném trúng là 15/20 = 3/4. Đây là kết quả của 20 lần đã ném.',
      'Trong 4 lần ném tiếp theo, Mai có thể trúng 3 lần, cũng có thể trúng cả 4. Em viết “Trong buổi thử, Mai ném trúng 15 trong 20 lần.”'
    ],
    takeaway: 'Tỉ số quan sát được mô tả các lượt đã thử và chưa bảo đảm số lần trúng ở lượt sau.'
  },
  // Lớp 6
  G06T01: {
    title: 'Danh sách nhận huy hiệu',
    scene: 'Nhóm vẽ có An, Bình, Chi, Duy. Nhóm cờ vua có Chi, Duy, Hà, Khoa.',
    goal: 'Cô tặng mỗi bạn tham gia ít nhất một nhóm đúng một huy hiệu, kể cả bạn tham gia cả hai nhóm.',
    question: 'Cô cần chuẩn bị bao nhiêu huy hiệu?',
    steps: [
      'An, Bình chỉ tham gia nhóm vẽ. Hà, Khoa chỉ tham gia cờ vua. Chi và Duy có tên ở cả hai danh sách.',
      'Cô cần 2 + 2 + 2 = 6 huy hiệu cho 6 bạn. Nếu cộng 4 + 4, em đã đếm Chi và Duy hai lần nên phải trừ đi 2.'
    ],
    takeaway: 'Khi gộp hai tập hợp, mỗi phần tử chung chỉ được tính một lần.'
  },
  G06T02: {
    title: 'Tờ giấy gấp đôi',
    scene: 'Lúc đầu tờ giấy chỉ có một lớp. Mỗi lần gấp đôi cả tờ, số lớp giấy tăng gấp đôi.',
    goal: 'Em muốn tạo ít nhất 20 lớp giấy nhưng không muốn gấp thêm lần nào thừa.',
    question: 'Em cần gấp ít nhất mấy lần?',
    steps: [
      'Sau 1, 2, 3, 4 lần gấp, số lớp lần lượt là 2, 4, 8, 16. Bốn lần vẫn chưa đủ 20 lớp.',
      'Gấp lần thứ 5, em có 16 × 2 = 32 lớp. Vậy 2⁴ = 16 chưa đủ, còn 2⁵ = 32 đã đủ.'
    ],
    takeaway: 'Khi một lượng liên tiếp tăng gấp đôi, mỗi lần tăng tương ứng với một lần nhân thêm 2.'
  },
  G06T03: {
    title: 'Một thùng bóng bị ghi sai số',
    scene: 'Xưởng đóng bóng vào từng túi 9 quả. Mỗi thùng chỉ chứa những túi đầy.',
    goal: 'Em kiểm tra hai nhãn ghi 243 quả và 245 quả trước khi chuyển bóng cho các lớp.',
    question: 'Nhãn nào chắc chắn sai? Em kiểm tra nhanh bằng cách nào?',
    steps: [
      'Cộng các chữ số của 243 được 2 + 4 + 3 = 9. Với 245, tổng là 2 + 4 + 5 = 11.',
      'Số 245 không chia hết cho 9 nên nhãn ghi 245 quả sai. Thử lại, 27 túi có 243 quả, còn 245 quả thì lẻ 2 quả.'
    ],
    takeaway: 'Một số chia hết cho 9 khi và chỉ khi tổng các chữ số của nó chia hết cho 9.'
  },
  G06T04: {
    title: 'Hai chuyến xe cùng rời bến',
    scene: 'Xe buýt tuyến A rời bến mỗi 12 phút, tuyến B mỗi 18 phút. Lúc 7 giờ, hai xe cùng xuất phát.',
    goal: 'Em muốn chụp ảnh vào lần tiếp theo cả hai tuyến cùng có xe rời bến.',
    question: 'Em cần đợi đến mấy giờ?',
    steps: [
      'Tính từ 7 giờ, tuyến A có các chuyến sau 12, 24, 36 phút. Tuyến B có các chuyến sau 18, 36 phút.',
      'Mốc chung đầu tiên sau lúc xuất phát là 36 phút. Hai xe cùng rời bến lúc 7 giờ 36 phút.'
    ],
    takeaway: 'Để tìm lần trùng tiếp theo của hai lịch lặp đều vừa trùng nhau, em tìm bội chung nhỏ nhất của hai khoảng thời gian.'
  },
  G06T05: {
    title: 'Máy quay đi qua mặt nước',
    scene: 'Máy quay ở độ cao 3 m trên mặt nước. Em cần hạ máy thẳng xuống đến độ sâu 5 m.',
    goal: 'Em lấy mặt nước làm mốc 0 m và chọn chiều lên là chiều dương.',
    question: 'Máy đi từ vị trí nào đến vị trí nào trên trục số? Em cần thả thêm mấy mét dây?',
    steps: [
      'Phía trên mặt nước ghi số dương, phía dưới ghi số âm. Máy đi từ điểm 3 đến điểm −5 trên trục số.',
      'Máy đi 3 m để đến mặt nước rồi thêm 5 m xuống dưới. Tổng quãng đường là 3 + 5 = 8 m.'
    ],
    takeaway: 'Khi hai điểm nằm khác phía mốc 0, khoảng cách giữa chúng bằng tổng khoảng cách từ mỗi điểm đến 0.'
  },
  G06T06: {
    title: 'Điểm số bị che trên bảng',
    scene: 'Trò chơi cho phép điểm âm. Đội em đang có −3 điểm, sau đó thắng một vòng rồi bị trừ 4 điểm.',
    goal: 'Bảng cuối trận hiện 5 điểm nhưng số điểm thưởng của vòng thắng đã bị che.',
    question: 'Đội em đã được thưởng bao nhiêu điểm?',
    steps: [
      'Trước khi bị trừ 4 điểm, đội có 5 + 4 = 9 điểm.',
      'Từ −3 lên 0 cần 3 điểm, từ 0 lên 9 cần thêm 9 điểm. Vậy điểm thưởng là 12.',
      'Kiểm tra theo đúng thứ tự, −3 + 12 − 4 = 5.'
    ],
    takeaway: 'Khi biết kết quả cuối, em có thể lần ngược từng thay đổi và đổi phép trừ thành phép cộng.'
  },
  G06T07: {
    title: 'Bể nước trước giờ tưới',
    scene: 'Bể đang chứa nước bằng 3/4 dung tích bể. Bác làm vườn dùng lượng nước bằng 1/3 dung tích bể để tưới rau.',
    goal: 'Bác muốn biết lượng nước còn lại có đủ cho đợt tưới hoa cần nửa bể không.',
    question: 'Bể còn bao nhiêu phần dung tích? Nếu thiếu, phải thêm bao nhiêu phần bể?',
    steps: [
      'Cả hai phân số đều tính theo dung tích bể. Quy đồng, em có 3/4 = 9/12 và 1/3 = 4/12.',
      'Bể còn 9/12 − 4/12 = 5/12. Tưới hoa cần 1/2 = 6/12 bể nên thiếu 1/12 bể.'
    ],
    takeaway: 'Cùng một bể, em phải phân biệt “một phần ba dung tích bể” với “một phần ba số nước đang có”.'
  },
  G06T08: {
    title: 'Hai lần đổi giá giày',
    scene: 'Đôi giày giá 300 000 đồng. Cửa hàng tăng giá 10% rồi giảm 10% trên giá vừa tăng.',
    goal: 'Em mang theo 300 000 đồng để mua đôi giày đó.',
    question: 'Em phải trả bao nhiêu đồng? Số tiền em mang theo thừa hay thiếu bao nhiêu?',
    steps: [
      'Lần đầu tăng 300 000 × 10% = 30 000 đồng, giá mới là 330 000 đồng.',
      'Lần sau giảm 330 000 × 10% = 33 000 đồng. Em phải trả 330 000 − 33 000 = 297 000 đồng.',
      'Em còn 3 000 đồng, đúng bằng chênh lệch giữa số tiền giảm và số tiền tăng.'
    ],
    takeaway: 'Cùng một tỉ lệ phần trăm nhưng tính trên hai mức giá khác nhau thì số tiền thay đổi cũng khác nhau.'
  },
  G06T09: {
    title: 'Khoảng sân bị khuyết một góc',
    scene: 'Sân hình chữ nhật dài 8 m, rộng 6 m. Ở một góc sân, bồn cây hình chữ nhật chiếm 3 m theo chiều dài và 2 m theo chiều rộng của sân.',
    goal: 'Nhà trường chỉ lát gạch phần sân còn lại, mỗi viên gạch vuông có cạnh 1 m.',
    question: 'Cần bao nhiêu viên gạch để lát kín phần sân còn lại, không tính mạch vữa?',
    steps: [
      'Cả sân rộng 8 × 6 = 48 m². Bồn cây chiếm 3 × 2 = 6 m², còn 42 m² để lát.',
      'Mỗi viên phủ 1 m² nên cần 42 viên. Thử chia sân thành 4 hàng đủ 8 viên và 2 hàng chỉ có 5 viên, tổng là 32 + 10 = 42 viên.'
    ],
    takeaway: 'Với hình bị khuyết một góc, em có thể tính diện tích hình đầy đủ rồi trừ phần khuyết.'
  },
  G06T10: {
    title: 'Chấm sáng bên kia tấm bảng',
    scene: 'Tấm bảng ô vuông có tâm O. Một chấm sáng nằm cách O 2 ô về bên phải và 1 ô lên trên.',
    goal: 'Em muốn gắn thêm một chấm để khi xoay bảng nửa vòng quanh O, hai chấm đổi chỗ cho nhau.',
    question: 'Từ O, em đi mấy ô theo hướng nào để gắn chấm thứ hai?',
    steps: [
      'Xoay nửa vòng thì hướng phải đổi thành trái, hướng lên đổi thành xuống. Số ô theo mỗi hướng vẫn giữ nguyên.',
      'Từ O, em đi 2 ô sang trái rồi 1 ô xuống dưới. Nối hai chấm, O nằm chính giữa đoạn nối đó.'
    ],
    takeaway: 'Hai điểm đối xứng qua tâm O nằm ở hai phía của O và nhận O làm trung điểm.'
  },
  G06T11: {
    title: 'Trạm nước trên đường chạy',
    scene: 'Dọc một đường chạy thẳng, hai điểm nghỉ A và B nằm ở mốc 2 km và 10 km.',
    goal: 'Em muốn đặt trạm nước giữa A và B sao cho hai điểm nghỉ cách trạm nước bằng nhau.',
    question: 'Em đặt trạm ở mốc ki-lô-mét thứ mấy?',
    steps: [
      'Đoạn AB dài 10 − 2 = 8 km. Nửa đoạn dài 8 : 2 = 4 km.',
      'Từ A ở mốc 2, đi thêm 4 km thì đến mốc 6. Kiểm tra, 6 − 2 = 10 − 6 = 4 km.'
    ],
    takeaway: 'Tìm trung điểm trên đường có đánh số, em cộng nửa độ dài đoạn đường vào mốc nhỏ hơn.'
  },
  G06T12: {
    title: 'Xoay đèn sân khấu',
    scene: 'Trên sàn, hai tia OA và OB ngược hướng nhau trên một đường thẳng. Đèn tại O đang chiếu theo tia OC, tạo với OA một góc 65°.',
    goal: 'Em muốn xoay đèn theo đường ngắn nhất từ hướng OC về hướng OB.',
    question: 'Em cần xoay đèn bao nhiêu độ?',
    steps: [
      'Hai tia OA và OB đối nhau nên góc AOB bằng 180°. Tia OC chia góc bẹt ấy thành hai góc kề nhau.',
      'Góc COB bằng 180° − 65° = 115°. Cộng lại, 65° + 115° = 180°.'
    ],
    takeaway: 'Hai góc kề nhau có hai cạnh ngoài là hai tia đối nhau thì tổng số đo bằng 180°.'
  },
  G06T13: {
    title: 'Lá cờ thi đua',
    scene: 'Tuần trước, lớp A thu 12 kg giấy và lớp B thu 18 kg. Tuần này, lớp A thu 19 kg và lớp B thu 22 kg.',
    goal: 'Cô muốn trao cờ cho lớp tăng được nhiều ki-lô-gam giấy hơn so với tuần trước.',
    question: 'Lớp nào nhận cờ? Vì sao chỉ nhìn số giấy tuần này dễ chọn nhầm?',
    steps: [
      'Lớp A tăng 19 − 12 = 7 kg. Lớp B tăng 22 − 18 = 4 kg.',
      'Lớp A nhận cờ vì tăng nhiều hơn 3 kg. Lớp B thu được nhiều giấy hơn trong tuần này nhưng mức tăng lại nhỏ hơn.'
    ],
    takeaway: 'Để so mức tăng, em tính chênh lệch giữa hai lần của từng nhóm trước khi so các nhóm.'
  },
  G06T14: {
    title: 'Gộp kết quả hai buổi tập',
    scene: 'Buổi sáng, Huy ném bóng 10 lần, trúng rổ 6 lần. Buổi chiều, Huy ném 20 lần, trúng rổ 9 lần.',
    goal: 'Huấn luyện viên cần ghi tỉ lệ ném trúng của cả ngày để theo dõi tiến bộ.',
    question: 'Trong cả ngày, số lần trúng chiếm bao nhiêu phần trăm tổng số lần ném?',
    steps: [
      'Cả ngày Huy ném 10 + 20 = 30 lần và trúng 6 + 9 = 15 lần.',
      'Tỉ lệ ném trúng là 15/30 = 1/2 = 50%. Kiểm tra, một nửa của 30 lần đúng bằng 15 lần.'
    ],
    takeaway: 'Khi gộp hai buổi có số lần thử khác nhau, em cộng số lần trúng và cộng số lần thử rồi mới chia.'
  },
};
