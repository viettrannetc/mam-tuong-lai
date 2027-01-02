// Match the visible prompt, including when an exercise is reused in a quiz.
// Scenes never read keys, hints, solutions or learner answers.
export function upperScene(q, text) {
  const grade = Number(q?.grade);
  if (!Number.isInteger(grade) || grade < 7 || grade > 12 || typeof text !== 'string') return '';
  if (q.subject === 'english' || q.englishCourse || q.englishBankExam || q.listeningOnly || q.listen || q.passage || q.reasoning || q.olympiaExam) return '';
  const s = text.trim().replace(/\s+/gu, ' ');
  if (!s) return '';
  let m;

  // Numbers, measurement and algebra.
  if ((m = s.match(/^Tính [-−](\d+(?:\/\d+)?) \+ (\d+\/\d+)\.$/u))) return `Trong trò chơi, em đang âm ${m[1]} điểm rồi được cộng ${m[2]} điểm. Em cần ghi số điểm mới lên bảng.`;
  if ((m = s.match(/^Tính [|]([−-]\d+)[|]\.$/u))) return `Trên bản đồ đường chạy, em đứng ở mốc ${m[1]}. Em cần biết mình cách vạch số 0 bao xa.`;
  if (/^Trên trục số, hai điểm có tọa độ .+ Khoảng cách giữa hai điểm/u.test(s)) return 'Hai cọc tiêu nằm trên cùng một đường thẳng. Em cần dây vừa đủ căng từ cọc này đến cọc kia.';
  if (/^Có bao nhiêu số thực x thỏa mãn [|]x[|] =/u.test(s)) return 'Bản tin chỉ ghi khoảng cách tới mốc 0. Em muốn biết có bao nhiêu vị trí phù hợp trên trục số.';
  if ((m = s.match(/^Tính căn bậc hai số học của (\d+)\.$/u))) return `Tấm bìa vuông có diện tích ${m[1]} cm². Em cần biết mỗi cạnh dài bao nhiêu xăng-ti-mét để cắt nẹp.`;
  if (/^Tính căn bậc hai số học của \([−-]\d+\)²/u.test(s)) return 'Một bạn bình phương số âm rồi lấy căn bậc hai số học. Em kiểm tra xem có được số ban đầu không.';
  if ((m = s.match(/^Phương trình x² = (\d+) có bao nhiêu nghiệm thực/u))) return `Máy chỉ lưu bình phương của số em nhập là ${m[1]}. Có bao nhiêu số ban đầu có thể cho kết quả này?`;
  if (/^Tính căn bậc ba của [−-]\d+/u.test(s)) return 'Màn hình hiện một số âm sau khi máy lập phương số đã nhập. Em cần tìm lại số ban đầu.';
  if (/^Một khối lập phương có thể tích .+ Cạnh dài bao nhiêu/u.test(s)) return 'Xưởng đã ghi thể tích của khối mẫu nhưng quên ghi độ dài cạnh. Em cần số đo đó để làm hộp đựng.';
  if (/^Tổng của hai số là \d+\. Tỉ số của số thứ nhất/u.test(s)) return 'Hai đội cùng nhận một lô cây giống. Phiếu giao hàng ghi tổng số cây và tỉ lệ chia, còn số cây của từng đội bị mờ.';
  if (/^Tỉ số của hai số là .+ Hiệu của số lớn và số bé/u.test(s)) return 'Người bán chỉ nhớ tỉ lệ chiều dài hai cuộn dây và phần chênh nhau. Em cần độ dài cuộn ngắn.';
  if (/^Hai đại lượng x và y tỉ lệ thuận .+ Khi x tăng/u.test(s)) return 'Trong công thức pha màu, x và y là lượng hai màu sơn. Em muốn tăng lượng màu thứ nhất mà vẫn giữ đúng màu mẫu.';
  if (/^Có bao nhiêu cặp số nguyên dương \(x, y\) thỏa mãn xy = \d+ và x < y/u.test(s)) return 'Em xếp bộ ô vuông thành các hình chữ nhật có số hàng ít hơn số cột. Mỗi cặp kích thước là một kiểu xếp.';
  if (/^Thu gọn \d+xy \+ \d+xy/u.test(s)) return 'Hai nhóm cùng đặt các tấm bìa chữ nhật có cạnh x và y. Em cần gộp hai dòng diện tích trên phiếu đặt hàng.';
  if (/^Thu gọn \d+x² \+ \d+x²/u.test(s)) return 'Hai phòng dùng chung một loại gạch vuông cạnh x. Em cần gộp diện tích lát của cả hai phòng.';
  if (/^Cho P\(x(?:, y)?\) = .+ Tính P\(/u.test(s)) return 'Một ô trong bảng tính dùng công thức P. Em muốn kiểm tra con số ô đó phải hiện với dữ liệu đã nhập.';
  if (/^Cho P\(x\) = .+ thu gọn, P có bậc/u.test(s)) return 'Lớp đang phân loại các đa thức theo bậc. Hai bạn chưa thống nhất xếp biểu thức có nhiều dấu ngoặc này vào nhóm nào.';
  if (/^Khai triển \(x \+ \d+\)² =/u.test(s)) return 'Khi tăng cạnh của một tấm bìa vuông, em muốn viết diện tích mới theo cạnh cũ x.';
  if ((m = s.match(/^Tính nhanh (\d+)² − (\d+)²\.$/u))) return `Tranh ghép hình vuông có ${m[1]} viên mỗi cạnh. Phần giữa là hình vuông có ${m[2]} viên mỗi cạnh. Em cần đếm riêng số viên viền.`;
  if (/^Biết x² .+ với mọi x\. Tìm b/u.test(s)) return 'Cùng một biểu thức được viết theo hai cách. Em cần điền hệ số bị mờ để hai bản khớp nhau.';
  if (/^Phân thức .+ không xác định tại/u.test(s)) return 'Em đang viết công thức cho một bảng tính. Cần biết giá trị nào của ô x sẽ làm công thức báo lỗi.';
  if (/^Có bao nhiêu số nguyên x .+ (?:phân thức|biểu thức √)/u.test(s)) return 'Một chương trình chỉ thử các giá trị nguyên của x. Em cần đếm số lần chương trình có thể cho ra kết quả hợp lệ.';
  if (/^(?:Nhân một số với .+ rồi cộng|Một số cộng .+ rồi nhân)/u.test(s)) return 'Sau hai lượt tính, trên màn hình chỉ còn kết quả cuối. Em muốn khôi phục số bạn mình đã nhập lúc đầu.';
  if ((m = s.match(/^Giải phương trình (\d+)x \+ (\d+) = (\d+)\.$/u))) return `Cân đĩa thăng bằng. Một bên có ${m[1]} quả cân cùng khối lượng x gam và một quả cân ${m[2]} gam. Bên kia có ${m[3]} gam. Em cần ghi khối lượng trên mỗi quả cân chưa có nhãn.`;
  if (/^Giải hệ phương trình x \+ y = \d+ và x − y = \d+\./u.test(s)) return 'Buổi tổng kết chỉ ghi tổng điểm của hai đội và số điểm đội thứ nhất hơn đội thứ hai. Em cần điền điểm từng đội vào biên bản.';
  if (/^Tìm m để (?:hệ )?phương trình .+ (?:vô nghiệm|vô số nghiệm|nghiệm kép)/u.test(s)) return 'Trên màn hình, em có thể thay đổi m để xem số nghiệm thay đổi ra sao.';
  if (/^Nghiệm của bất phương trình .+ có dạng x [<>]/u.test(s)) return 'Trên trục số đã có phần tô màu biểu diễn các giá trị được phép. Em cần khôi phục nhãn ở đầu mút bị mờ.';
  if (/^Có bao nhiêu số nguyên x thỏa mãn [−-]?\d+ ≤ x ≤/u.test(s)) return 'Trên thước có các vạch đánh số nguyên. Em cần đếm các vạch nằm trong đoạn được phép đặt cảm biến.';
  if (/^Tìm hoành độ giao điểm của hai đường thẳng/u.test(s)) return 'Bản đồ vẽ hai con đường bằng hai đường thẳng. Em cần xác định vị trí giao lộ theo trục ngang.';
  if (/^Hai đường thẳng y = .+ có bao nhiêu giao điểm/u.test(s)) return 'Trên bản đồ, hai tuyến đường thẳng mới chỉ hiện một đoạn ngắn. Em muốn biết khi kéo dài chúng sẽ gặp nhau ở bao nhiêu điểm.';
  if (/^Đường thẳng y = mx .+ đi qua điểm/u.test(s)) return 'Bản vẽ đường dốc còn một điểm đã đo và điểm cắt trục đứng. Em cần khôi phục hệ số góc để vẽ tiếp.';
  if (/^Cho đường thẳng y = .+ Tính tung độ/u.test(s)) return 'Một đường dẫn thẳng đã có công thức trên bản đồ. Biết vị trí theo chiều ngang, em cần tìm tọa độ theo chiều dọc.';
  if (/^Đồ thị y = cx² đi qua điểm/u.test(s)) return 'Bản vẽ mặt cắt một chiếc máng còn vị trí đỉnh và một điểm trên thành máng. Em cần khôi phục hệ số quyết định độ mở của đường cong.';
  if (/^Cho hàm số y = .+x²\. Tính y khi/u.test(s)) return 'Đường cong mô tả mặt cắt của lòng chảo. Em cần độ cao tại vị trí đã đánh dấu trên trục ngang.';
  if (/^Tìm tọa độ đỉnh của parabol/u.test(s)) return 'Em muốn đánh dấu chính xác điểm đường cong đổi chiều trên bản vẽ.';
  if (/^Giải phương trình x² .+ hai nghiệm theo thứ tự/u.test(s)) return 'Một đường cong cắt trục ngang ở hai vị trí. Em cần ghi hai hoành độ theo thứ tự từ trái sang phải.';
  if (/^Tìm giá trị nhỏ nhất của m để .+ với mọi số thực x/u.test(s)) return 'Thay đổi m làm đồ thị dịch lên hoặc xuống. Em muốn tìm mức thấp nhất mà đồ thị vẫn không xuống dưới trục ngang.';
  if (/^Bất phương trình .+ tập nghiệm là khoảng/u.test(s)) return 'Đồ thị có một phần nằm dưới trục ngang. Em cần xác định hai đầu của khoảng đó để tô đúng đoạn.';
  if (/^Có bao nhiêu số nguyên x thỏa mãn \(x .+\)\(x .+\) < 0/u.test(s)) return 'Các vị trí trên đường chạy thử được đánh số nguyên. Đèn chỉ bật ở những vị trí mà tín hiệu có giá trị âm.';
  if (/^Có bao nhiêu cặp số nguyên không âm \(x, y\).+x \+ y ≤/u.test(s)) return 'Một khay có chỗ cho hai loại bánh. Em cần đếm các phương án theo số bánh từng loại, kể cả khi khay chưa đầy.';
  if (/^Cho x ≥ 0, y ≥ 0 và x \+ y ≤ .+ lớn nhất của 2x \+ y/u.test(s)) return 'Hai hoạt động chia nhau một quỹ thời gian. Mỗi giờ dành cho hoạt động thứ nhất đem lại số điểm gấp đôi hoạt động thứ hai.';
  if (/^A = \{.+ B = \{.+ giao của hai tập hợp/u.test(s)) return 'Hai câu lạc bộ dùng mã học sinh để ghi danh. Em cần đếm những bạn có tên ở cả hai nơi.';
  if (/^A = \{.+ B = \{.+ Hợp của hai tập hợp/u.test(s)) return 'Hai nhóm cùng gửi danh sách mã học sinh để nhận quà. Em cần biết có bao nhiêu người khác nhau trên hai danh sách.';
  if (/^Tập A có .+ chỉ thuộc ĐÚNG MỘT/u.test(s)) return 'Có bạn đăng ký hai câu lạc bộ cùng lúc. Ban tổ chức muốn thống kê riêng số bạn chỉ đăng ký một câu lạc bộ.';

  // Geometry in the classroom, in a workshop and on a map.
  if (/^Trong hai góc kề bù/u.test(s)) return 'Một thanh chống đặt trên nền thẳng tạo hai góc kề nhau. Em chỉ đo được góc bên này nhưng bản vẽ cần góc bên kia.';
  if (/^Hai đường thẳng song song bị cắt bởi/u.test(s)) return 'Hai đường ray trên bản vẽ bị một đường kẻ cắt ngang. Em cần ghi số đo góc ở chỗ cắt thứ hai.';
  if (/^Góc bẹt .+ chia thành 3 góc/u.test(s)) return 'Em chia một chiếc quạt giấy mở hết cỡ thành ba mảng màu. Bản mẫu chỉ ghi tỉ lệ góc của ba mảng.';
  if (/^Một tam giác có hai góc bằng/u.test(s)) return 'Trên khuôn cắt cờ tam giác chỉ còn hai nhãn góc. Em cần điền nhãn còn lại để in lại khuôn.';
  if (/^Trong tam giác ABC, góc A .+ Góc ngoài/u.test(s)) return 'Em nối dài một mép của tấm biển tam giác. Góc phía ngoài quyết định hướng của thanh đỡ.';
  if (/^Cho hai tam giác ABC và DEF/u.test(s)) return 'Hai mảnh bìa tam giác chỉ ghi một số kích thước. Em muốn biết các số đo này có đủ để khẳng định hai mảnh chồng khít không.';
  if (/^Tam giác (?:ABC )?cân tại A/u.test(s)) return 'Hai mép mái gặp nhau ở đỉnh A của một khung tam giác cân. Em cần ghi góc còn thiếu trên bản vẽ.';
  if (/^Hai cạnh tam giác dài/u.test(s)) return 'Khung tam giác đang thiếu một thanh. Em cần biết những độ dài nào lắp được vào khung.';
  if (/^(?:Một )?lăng trụ đứng.+thể tích/iu.test(s)) {
    if (/chiều cao bằng bao nhiêu/iu.test(s)) return 'Một khuôn đúc có dạng lăng trụ đứng. Em biết lượng vật liệu lấp đầy khuôn và kích thước đáy, nhưng nhãn ghi chiều cao đã mờ.';
    return 'Một khuôn đúc có dạng lăng trụ đứng. Em muốn biết cần bao nhiêu vật liệu để lấp đầy khuôn.';
  }
  if (/^Ba góc của một tứ giác/u.test(s)) return 'Bản vẽ một ô cửa bốn cạnh bị mất số đo ở một góc. Em cần điền lại để làm khung cửa.';
  if (/^Một hình bình hành có một góc/u.test(s)) return 'Khi cắt các miếng ghép hình bình hành, em cần cả góc đã đánh dấu và góc ngay bên cạnh.';
  if (/^(?:Hai đường chéo của một tứ giác|Một tứ giác có một cặp cạnh đối)/u.test(s)) return 'Xưởng cần một khung hình bình hành. Em phải kiểm tra xem thông tin trên bản vẽ đã đủ để nhận ra hình đó chưa.';
  if (/^Một hình thoi có hai đường chéo/u.test(s)) return 'Một cánh diều hình thoi chỉ ghi độ dài hai thanh chéo. Em cần biết phần giấy phủ kín mặt diều rộng bao nhiêu.';
  if (/^Một hình thoi có cạnh .+ đường chéo/iu.test(s)) return 'Em phải thay thanh chéo bị gãy của một khung hình thoi. Thanh chéo kia và các cạnh vẫn còn nguyên.';
  if (/^Một tam giác vuông có hai cạnh góc vuông/u.test(s)) return 'Hai thanh tạo thành một góc vuông. Em cần cắt thêm thanh nối hai đầu còn trống để làm giá đỡ.';
  if (/^Ba đoạn thẳng dài .+ tam giác vuông/u.test(s)) return 'Em có ba thanh nẹp và muốn biết khi ghép thành khung tam giác có tạo được một góc vuông không.';
  if (/^Một hình chữ nhật có đường chéo .+ Diện tích/u.test(s)) return 'Thợ đã đo một cạnh và đường chéo của tấm kính chữ nhật. Em cần biết diện tích để đặt phim dán kín mặt kính.';
  if (/^Hai tam giác đồng dạng có tỉ số .+ diện tích/u.test(s)) return 'Cùng một hình tam giác được in ở hai cỡ. Em muốn so diện tích giấy cần cho mỗi cỡ.';
  if (/^Hai tam giác đồng dạng có tổng chu vi/u.test(s)) return 'Em dùng hai đoạn dây viền quanh hai lá cờ cùng hình nhưng khác cỡ. Em cần biết hai đoạn dây chênh nhau bao nhiêu.';
  if (/^Hai tam giác đồng dạng\. Với mỗi cặp cạnh/u.test(s)) return 'Em đang vẽ lại một mẫu tam giác theo tỉ lệ thu nhỏ. Một cạnh của bản nhỏ chưa có số đo.';
  if (/^Trong tam giác ABC, D thuộc AB, E thuộc AC và DE/u.test(s)) return 'Khung mái tam giác cần một thanh ngang DE. Em cần biết đoạn đó dài bao nhiêu để cắt vật liệu.';
  if (/^Hình chóp có đáy .+ thể tích/u.test(s)) return 'Mẫu trang trí có dạng hình chóp đặc. Em cần tính lượng sáp vừa đủ để đúc một mẫu.';
  if (/^Một hình chóp có thể tích .+ cao/u.test(s)) return 'Kệ trưng bày cần đủ chỗ cho một mô hình hình chóp. Em phải khôi phục số đo chiều cao từ phiếu ghi kích thước.';
  if (/^Trong một tam giác vuông, cạnh đối/u.test(s)) return 'Một thanh dốc và nền ngang tạo góc A. Để so độ nghiêng của các thanh, nhóm em ghi tỉ số lượng giác của góc này.';
  if (/^Đường tròn tâm O có bán kính .+ Dây AB/u.test(s)) return 'Trên mặt bàn tròn, em đặt một thanh thẳng có hai đầu chạm vành bàn. Em cần biết chiều dài thanh.';
  if (/^Dây AB dài .+ đường tròn bán kính.+diện tích tam giác OAB/iu.test(s)) return 'Trên tấm bìa tròn tâm O, em nối O với hai đầu của dây AB. Em cần biết diện tích phần tam giác OAB để dán giấy màu.';
  if (/^(?:Dây AB dài .+ đường tròn bán kính|Trong một đường tròn bán kính).+khoảng cách từ tâm/iu.test(s)) return 'Em kẻ một đường cắt qua tấm bìa tròn. Thợ cần biết đường cắt này cách tâm bao xa.';
  if (/^Từ điểm A nằm ngoài đường tròn, kẻ hai tiếp tuyến/u.test(s)) return 'Hai sợi dây cùng xuất phát từ A và vừa chạm vành tròn tại hai điểm khác nhau. Em cần độ dài dây còn thiếu.';
  if (/^Trên đường tròn tâm O, góc AOB/u.test(s)) return 'Hai ngọn đèn nằm ở A và B trên vành sân tròn. Em muốn biết từ một chỗ trên vành sân, góc nhìn hai đèn lớn đến đâu.';
  if (/^Tứ giác ABCD nội tiếp/u.test(s)) return 'Bốn đinh ghim trên vành tròn tạo thành một khung. Em cần xác định góc còn thiếu để cắt nẹp.';
  if (/^Một đa giác đều có .+ Góc ở tâm/u.test(s)) return 'Các đèn ở đỉnh của một đa giác đều. Em cần cài góc quay để đèn chiếu ở tâm rọi từ đỉnh này sang đỉnh kế tiếp.';
  if (/^Một đa giác đều có .+ Mỗi góc trong/u.test(s)) return 'Em làm khung trang trí từ những thanh bằng nhau. Mẫu khung cho biết số cạnh, còn em cần số đo góc ở mỗi mối nối.';
  if (/^Mỗi góc trong của một đa giác đều/u.test(s)) return 'Một mảnh khung đa giác đều còn nguyên góc nối. Em muốn biết phải ghép bao nhiêu cạnh để khép kín cả khung.';
  if (/^Hình (?:trụ|nón|cầu) có .+ thể tích/u.test(s)) return 'Xưởng muốn đúc một vật đặc theo bản vẽ. Để chuẩn bị đủ vật liệu, em cần tìm thể tích của vật.';
  if (/^Hình trụ và hình nón đều có/u.test(s)) return 'Hai khuôn có cùng kích thước đáy và chiều cao nhưng khác hình dạng. Em muốn so lượng vật liệu để đổ đầy mỗi khuôn.';
  if (/^Một tam giác có hai cạnh dài .+ diện tích/u.test(s)) return 'Một tấm vải tam giác chỉ còn số đo hai cạnh và góc xen giữa. Em cần biết tấm vải rộng bao nhiêu.';
  if (/^Một tam giác có hai cạnh dài .+ bình phương độ dài/u.test(s)) return 'Hai lối đi thẳng tách ra từ một gốc chung. Em muốn mô tả khoảng cách giữa hai đầu lối đi bằng số liệu trên bản vẽ.';
  if (/^Giữ nguyên độ dài hai cạnh a và b/u.test(s)) return 'Hai thanh gắn vào một bản lề. Em muốn biết khoảng cách giữa hai đầu tự do thay đổi thế nào khi mở rộng góc.';
  if (/^Cho hai điểm A và B có tọa độ .+ vectơ AB/u.test(s)) return 'Em cần gửi cho robot độ dời từ vị trí A tới vị trí B theo từng trục tọa độ.';
  if (/^Cho hai vectơ .+ tích vô hướng/u.test(s)) return 'Một phần mềm dựng hình dùng tích vô hướng để so sánh hai hướng chuyển động. Em cần kiểm tra giá trị mà phần mềm hiển thị.';
  if (/^Cho u = .+ vuông góc/u.test(s)) return 'Em đang chỉnh một hướng trên bản vẽ sao cho nó vuông góc với hướng đã cố định.';
  if (/^Hai vectơ u và v khác vectơ không/u.test(s)) return 'Bộ điều khiển cho biết mối liên hệ giữa tích vô hướng và độ dài hai vectơ. Em muốn biết chúng tạo với nhau góc bao nhiêu.';
  if (/^Tìm tọa độ tâm và bán kính của đường tròn/u.test(s)) return 'Để vẽ lại một đường tròn bằng compa, em cần biết đặt mũi nhọn ở đâu và mở compa rộng bao nhiêu.';
  if (/^Đường tròn có tâm .+ đi qua điểm/u.test(s)) return 'Bản đồ đã đánh dấu tâm và một điểm trên vành tròn. Em cần lấy đúng kích thước để vẽ nốt phần vành bị khuyết.';
  if (/^Cho elip .+ bán trục/u.test(s)) return 'Em làm khung ảnh hình elip và cần hai số đo từ tâm tới mép khung theo hai trục.';
  if (/^(?:Cho )?(?:elip|hypebol) .+tiêu điểm/iu.test(s)) {
    if (/elip.+hai tiêu điểm cách nhau/iu.test(s)) return 'Em muốn vẽ elip bằng dây và hai chiếc đinh ở hai tiêu điểm. Hai đinh cần đặt cách nhau bao xa?';
    return 'Trên bản vẽ đường cong, vị trí hai tiêu điểm đã bị xóa. Em cần biết mỗi tiêu điểm cách tâm bao xa.';
  }
  if (/^(?:Tìm hoành độ tiêu điểm của parabol|Cho parabol y² =|Parabol y² =)/u.test(s)) return 'Mặt cắt của chảo thu tín hiệu là một parabol. Em đang xác định các mốc hình học của chảo trên bản vẽ.';
  if (/^Một hình hộp chữ nhật có ba kích thước .+ chéo/u.test(s)) return 'Em cần cắt một thanh giằng nối hai đỉnh đối diện của khung hộp, đi xuyên qua lòng hộp.';
  if (/^Trong không gian, hai đường thẳng phân biệt/u.test(s)) return 'Hai thanh thẳng trên mô hình nhìn khác nhau khi đổi góc quan sát. Em cần kiểm tra quan hệ thật giữa hai đường thẳng chứa chúng.';
  if (/^Điểm M có tọa độ .+ \+ t\(/u.test(s)) return 'Con trỏ trong mô hình ba chiều di chuyển theo tham số t. Em cần đặt lại nó ở vị trí ứng với giá trị đã cho.';
  if (/^Mặt cầu có tâm .+ có nằm trên mặt cầu/u.test(s)) return 'Em định gắn một điểm đánh dấu lên vỏ quả cầu và cần biết tọa độ dự kiến có nằm đúng trên vỏ không.';
  if (/^Đường thẳng .+ cắt mặt phẳng .+ tại giao điểm/u.test(s)) return 'Đường bay thẳng đi xuyên qua một mặt phẳng trong mô hình. Em cần xác định mốc t khi nó chạm mặt phẳng.';

  // Data and analysis. Leave an existing story or experiment intact.
  if (/^Tính số trung bình cộng của mẫu số liệu/u.test(s)) return 'Nhóm em đã ghi các số đo sau mỗi lần chạy thử. Em cần một giá trị trung bình để ghi vào báo cáo.';
  if (/^Tìm trung vị của mẫu số liệu/u.test(s)) return 'Sổ đo ghi các kết quả theo thứ tự thu được. Em muốn biết giá trị nào nằm giữa về độ lớn.';
  if (/^Tính phương sai của mẫu số liệu/u.test(s)) return 'Một nhóm vừa ghi xong các lần đo. Em muốn biết các kết quả phân tán đến đâu quanh số trung bình.';
  if (/^Cho mẫu số liệu .+ Phương sai mới/u.test(s)) return 'Cân bị lệch mốc nên tất cả số đo đều được chỉnh cùng một lượng. Em muốn biết độ phân tán có thay đổi không.';
  if (/^(?:Bảng số liệu|Bảng có ba khoảng|Các khoảng \[0,10\))/u.test(s) && /trung điểm|tần số/u.test(s)) return 'Nhóm khảo sát chỉ còn bảng ghép nhóm. Em cần hoàn thành báo cáo dù không còn từng số đo ban đầu.';
  if (/^Hai nhóm số liệu có phương sai/u.test(s)) return 'Em muốn so độ dao động của hai nhóm số liệu trên cùng một thang đo.';
  if (/^Trong \d+ lần thử.+xác suất thực nghiệm/u.test(s)) return 'Đội thử máy cần báo cáo tỉ lệ chạy thành công dựa trên số lượt đã ghi nhận.';
  if (/^Hai biến cố A và B độc lập\. Biết P/u.test(s)) return 'Hai đèn báo hoạt động độc lập. A và B là hai sự kiện tương ứng với từng đèn sáng trong một lần thử.';
  if (/^Cho P\(A\) = .+ Tính P\(A ∪ B\)/u.test(s)) return 'Hai kênh cùng có thể nhận tín hiệu. Em quan tâm đến khả năng ít nhất một trong hai kênh nhận được tin.';
  if (/^Tính sin\(π/u.test(s)) return 'Trên đường tròn đơn vị, chấm sáng đi từ (1; 0) ngược chiều kim đồng hồ. Em muốn đọc tung độ của nó sau một góc quay cho trước.';
  if (/^Phương trình (?:sin|cos) x = .+ bao nhiêu nghiệm/u.test(s)) return 'Màn hình ghi tín hiệu theo góc quay. Em cần đếm các mốc góc mà tín hiệu chạm mức đã đặt.';
  if (/^(?:Một |Cho )?cấp số cộng /iu.test(s)) {
    if (/tìm công sai/iu.test(s)) return 'Rạp chỉ còn số ghế của hàng đầu và một hàng phía sau. Em cần biết mỗi hàng tăng thêm bao nhiêu ghế.';
    if (/tổng/iu.test(s)) return 'Một rạp xếp ghế theo hàng, số ghế tăng đều. Em cần đếm tất cả chỗ ngồi trong những hàng đầu.';
    if (/bao nhiêu số hạng nhỏ hơn/u.test(s)) return 'Số ghế mỗi hàng tăng đều từ hàng đầu. Em cần đếm những hàng còn dưới mức giới hạn đã cho.';
    if (/số hạng thứ|giá trị của u/iu.test(s)) return 'Một dãy đèn được lắp theo hàng, số bóng mỗi hàng tăng đều. Em cần đặt đủ bóng cho một hàng cụ thể.';
  }
  if (/^(?:Một |Cho )?cấp số nhân /iu.test(s) && /công bội 2|công bội q = 3|gấp đôi|bằng 2 lần số hạng trước/u.test(s)) return 'Các tầng trên mô hình có số điểm sáng tăng theo cùng một tỉ lệ. Em cần dự trù số đèn cho phần sắp lắp.';
  if (/^Tính tổng của cấp số nhân lùi vô hạn|^Xét tổng vô hạn/u.test(s)) return 'Một trò chơi cộng điểm qua nhiều lượt, mỗi lượt ít hơn lượt trước. Em muốn biết tổng điểm tiến đến mức nào.';
  if (/^Tính giới hạn của dãy số/u.test(s)) return 'Máy ghi một chỉ số sau mỗi lượt chạy. Khi số lượt tăng mãi, em muốn biết chỉ số tiến gần giá trị nào.';
  if (/^Tính giới hạn của \(x²/u.test(s)) return 'Đồ thị trên màn hình bị khuyết một điểm. Em muốn biết đường vẽ tiến về độ cao nào ở chỗ khuyết.';
  if (/^(?:Cho f\(x\) =|Tại x ≠).+ f\(.+\) = m.+liên tục/u.test(s)) return 'Em có thể kéo một điểm lên hoặc xuống trên đồ thị. Em cần chọn đúng độ cao để nét vẽ liền mạch.';
  if (/^Giải phương trình 2\^x = \d+\.$|^Tính log₂\(\d+\)\.$/u.test(s)) return 'Từ một ô sáng, số ô sáng tăng gấp đôi sau mỗi nhịp. Em cần biết đã qua bao nhiêu nhịp để đạt mức trên màn hình.';
  if (/^Cho f\(x\) = .+ Tính f′\(|^Cho F\(x\) = ln.+ Tính F′\(/u.test(s)) return 'Em đang đặt một dấu mốc trên đồ thị. Cần biết đường cong dốc thế nào ngay tại mốc đó.';
  if (/^Tìm hệ số góc của tiếp tuyến/u.test(s)) return 'Em nối đoạn đường cong với một đoạn thẳng. Em muốn giữ độ dốc ngay chỗ nối để đường vẽ không bị gãy.';
  if (/^Tiếp tuyến của .+ (?:Tìm b|cắt trục tung)/u.test(s)) return 'Trên bản vẽ còn một tiếp tuyến chưa ghi điểm cắt trục đứng. Em cần điền tung độ của điểm ấy.';
  if (/^Đồ thị .+ bao nhiêu tiếp tuyến/u.test(s)) return 'Một đoạn thẳng đã có độ dốc cố định. Em cần đếm các vị trí có thể đặt nó tiếp xúc với đường cong.';
  if (/^Biết F′\(x\) = .+ và F\(/u.test(s)) return 'Em chỉ còn công thức tốc độ thay đổi của một đại lượng và một số đo cũ. Em muốn khôi phục phần dữ liệu bị mất.';
  if (/^Tính tích phân của 2x theo x/u.test(s)) return 'Một thiết bị tính mức thay đổi giữa hai mốc. Em đang kiểm tra con số thiết bị báo khi đi từ mốc đầu đến mốc cuối.';
  if (/^Tính diện tích miền |^Hai đường y=x và|^Diện tích hình phẳng giới hạn/iu.test(s)) return 'Bản vẽ có một vùng cần phủ màu. Em muốn biết phần nằm giữa các đường biên chiếm bao nhiêu diện tích.';
  if (/^Quay miền nằm giữa|^Thể tích (?:của )?khối tròn xoay/iu.test(s)) return 'Một xưởng tạo mẫu bằng cách quay một hình phẳng quanh trục. Em cần thể tích khối tạo ra để dự trù vật liệu.';
  if (/^Tính khoảng cách từ gốc tọa độ O đến mặt phẳng/u.test(s)) return 'Trên mô hình ba chiều, em đặt đầu đo ở gốc tọa độ và cần biết nó cách bề mặt phẳng bao xa.';
  if (/^Tính khoảng cách giữa hai mặt phẳng/u.test(s)) return 'Trên bản thiết kế, hai tấm phẳng tạo thành một khe. Em cần biết bề rộng của khe đó.';
  if (/tiệm cận (?:đứng|ngang|xiên)/iu.test(s) && /^(?:Đồ thị|Đường tiệm cận|Tìm hệ số góc của tiệm cận)/iu.test(s)) {
    if (/có tiệm cận đứng .+ không\?/iu.test(s)) return 'Một bạn vừa kẻ thêm một đường thẳng đứng trên bản vẽ. Em cần kiểm tra xem có nên giữ đường này làm tiệm cận hay không.';
    return 'Trước khi phác đồ thị, em muốn đặt đúng đường thẳng mà một nhánh đồ thị tiến sát tới.';
  }
  if (/^(?:Cho hàm số .+|[1.]*)\s*khảo sát sự biến thiên/iu.test(s) || /^Khảo sát sự biến thiên/iu.test(s)) return 'Em cần dựng lại đường cong từ công thức và giải thích hình dạng của nó cho người xem bản vẽ.';
  if (/^Cho (?:hàm số |f\(x\) = ).+ Tìm hoành độ hai điểm cực trị/u.test(s)) return 'Trên bản vẽ đường cong, em cần đánh dấu nơi đồ thị đổi từ đi lên sang đi xuống hoặc ngược lại.';
  if ((m = s.match(/^Tìm giá trị (lớn|nhỏ) nhất của .+ trên đoạn/iu))) return `Núm điều chỉnh của máy chỉ xoay trong một khoảng nhất định. Em muốn biết số đo ${m[1].toLowerCase()} nhất có thể hiện trên màn hình.`;
  if (/^Một hình chữ nhật có chu vi .+ diện tích/iu.test(s)) return 'Em có sẵn một đoạn dây làm hàng rào. Đổi hai kích thước của khu vườn sẽ làm diện tích bên trong thay đổi.';

  // Original archive tasks keep both their source and mathematical statement.
  if (!q.schoolExam && !q.officialPastPaper && !q.uniExam && !q.schoolExam910) return '';
  if (/flycam|vận tốc|chuyển động|năng suất|hành khách|nhà máy|xưởng may|thể thao|thời lượng|điểm kiểm tra|chọn ngẫu nhiên|từ một hộp/iu.test(s)) return '';
  if (/^Trong không gian .+mặt cầu.+bán kính.+đường tròn/iu.test(s)) return 'Mép cắt trên vỏ quả cầu là một đường tròn. Em cần biết bán kính của đường tròn này để cắt một tấm đậy vừa khít.';
  if (/^Trong không gian .+ (?:tâm|bán kính)/iu.test(s) && /mặt cầu/iu.test(s)) return 'Em đang dựng một mặt cầu trên máy tính. Bản vẽ cần ghi đúng vị trí và kích thước của mặt cầu này.';
  if (/^Trong không gian .+ khoảng cách/iu.test(s)) return 'Trên bản vẽ ba chiều, hai vị trí có thể trông rất gần nhau. Em cần xác định khoảng cách theo đúng các tọa độ đã cho.';
  if (/^Trong không gian .+ (?:mặt phẳng|đường thẳng)/iu.test(s)) return 'Em đang dựng hình trong không gian. Các đường và mặt phẳng phải khớp với những mốc đã ghi trên bản thiết kế.';
  if (/^Trong mặt phẳng .+ parabol/iu.test(s)) return 'Một nét thẳng và một nét cong cùng xuất hiện trên bản đồ. Em muốn xác định chúng gặp nhau như thế nào.';
  if (/^Trong mặt phẳng .+ (?:hình chữ nhật|hình vuông|tam giác)/iu.test(s)) return 'Một số nhãn trên bản vẽ đã mờ. Em cần khôi phục các thông tin của hình từ các điểm và đường thẳng đã cho.';
  if (/^Thể tích của khối (?:trụ|nón|cầu|lăng trụ|chóp)/iu.test(s)) return 'Xưởng muốn đúc một khối đặc theo mẫu. Em cần biết thể tích của khối để chuẩn bị vật liệu.';
  if (/^(?:Cho |Tính thể tích).*(?:lăng trụ|hình chóp|khối chóp).*(?:thể tích|khoảng cách|góc)/iu.test(s)) return 'Nhóm thiết kế chỉ có một bản vẽ phẳng của mô hình. Em cần xác định các số đo của khối trong không gian.';
  if (/^(?:Giải phương trình lượng giác|Giải phương trình.*(?:sin|cos|tan))/iu.test(s)) return 'Một bộ điều khiển thay đổi theo góc quay. Em muốn xác định các góc làm cho hai vế của phương trình khớp nhau.';
  if (/^(?:Cho (?:hai )?số phức|Tìm |Mô-đun)/iu.test(s) && /số phức/iu.test(s) && /mô-đun/iu.test(s)) {
    if (/bình phương mô-đun/iu.test(s)) return 'Trên mặt phẳng phức, phần mềm cần bình phương khoảng cách từ điểm biểu diễn số đang xét đến gốc tọa độ.';
    return 'Trên mặt phẳng phức, em muốn biết điểm biểu diễn số đang xét cách gốc tọa độ bao xa.';
  }
  if (/^(?:Cho hai số phức|Cho số phức).+phần (?:thực|ảo)/iu.test(s)) return 'Khi ghi vị trí một điểm trên mặt phẳng phức, em cần điền đúng thành phần còn thiếu trên phiếu tọa độ.';
  if (/^(?:Giải hệ phương trình|Cho .+ thỏa mãn hệ phương trình)/iu.test(s)) return 'Một bộ số chỉ được chấp nhận khi thỏa mãn tất cả các phương trình cùng lúc. Em cần kiểm tra những bộ số có thể dùng.';
  if (/^Cho .+(?:giá trị lớn nhất|giá trị nhỏ nhất)/iu.test(s)) return 'Em muốn biết biểu thức có thể đạt đến mức nào khi các số thay đổi mà vẫn giữ đúng điều kiện đề cho.';
  if (/^(?:Tính tích phân|Giá trị của tích phân)/iu.test(s)) return 'Nhóm em đang đối chiếu kết quả tích lũy của một hàm trên đoạn đã cho. Em cần xác định giá trị chính xác.';
  if (/^(?:Họ nguyên hàm|Nguyên hàm của hàm số)/iu.test(s)) return 'Bản ghi chỉ giữ lại tốc độ thay đổi của một đại lượng. Em cần tìm các công thức ban đầu có thể tạo ra cùng tốc độ ấy.';
  return '';
}
