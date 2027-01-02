// Keep the exam wording intact. A returned scene is a separate reading aid.
// Only accept patterns whose quantities and roles are unambiguous in the prompt.
export function primaryScene(q, text) {
  if (!q || typeof text !== 'string' || q.subject === 'english' || q.englishCourse || q.listeningOnly || q.listen || q.passage) return '';
  const grade = Number(q.grade ?? 4);
  if (!Number.isInteger(grade) || grade < 1 || grade > 6) return '';
  const s = text.trim().replace(/\s+/gu, ' ');
  if (!s) return '';
  let m;

  // For the youngest readers, relate each number to something they can move or count.
  if ((m = s.match(/^Tính (\d+) ([+−×-]) (\d+)[.?]?$/u)) && grade <= 3) {
    const [,a,op,b] = m;
    if (op === '+') return `Em có ${a} miếng ghép và được bạn cho thêm ${b} miếng. Em muốn biết có tất cả bao nhiêu miếng để ghép tranh.`;
    if (op === '×') return `Có ${b} túi, mỗi túi đựng ${a} hạt giống. Cô nhờ em ghi tổng số hạt lên phiếu giao hàng.`;
    if (+a >= +b) return `Trên cành có ${a} con chim, rồi ${b} con bay đi. Em muốn vẽ lại những con còn đậu trên cành.`;
    return '';
  }
  if ((m = s.match(/^Tính (\d+) : (\d+)\. Viết thương vào ô đầu và số dư vào ô sau\./u))) {
    return `Em xếp ${m[1]} viên phấn vào các hộp, mỗi hộp đầy có ${m[2]} viên. Em ghi lại số hộp đầy và số viên còn lẻ.`;
  }
  if ((m = s.match(/^(?:Số nào cần điền vào ô vuông để phép cộng đúng\?|Điền số thích hợp vào ô vuông\.) □ \+ (\d+) = (\d+)[.?]?$/u))) {
    return `Trong túi đã có vài hạt cườm. Em bỏ thêm ${m[1]} hạt thì được ${m[2]} hạt. Em muốn biết lúc đầu trong túi có bao nhiêu hạt.`;
  }
  if ((m = s.match(/^Chọn dấu <, > hoặc = để điền vào ô trống\. (\d+) □ (\d+)[.?]?$/u))) {
    return `Đĩa bên trái có ${m[1]} cái bánh, đĩa bên phải có ${m[2]} cái. Em chọn dấu để so số bánh trên hai đĩa.`;
  }
  if (/^Viết số liền trước rồi viết số liền sau của /u.test(s)) return 'Trong rạp, ghế được đánh số liên tiếp. Em giúp cô viết lại số ghế ở hai bên chỗ em ngồi.';
  if (/^(?:Khi đếm|Em đếm) từ \d+ đến \d+[,.] (?:em đọc số nào ở giữa|Số nào nằm giữa)/u.test(s)) return 'Trên đường nhảy ô, số ở ô giữa bị mờ. Em cần viết lại số ấy để các bạn nhảy theo thứ tự.';
  if (/^Em đếm từ \d+ đến \d+\. Có mấy số có chữ số hàng đơn vị/u.test(s)) return 'Em phát vé số thứ tự. Ai có vé kết thúc bằng chữ số được chọn sẽ nhận một nhãn dán, nên em cần đếm số vé được nhận quà.';
  if (/^Xếp ba số .* theo thứ tự từ (?:bé|lớn)/u.test(s)) return 'Ba thẻ số rơi khỏi bảng. Em gắn lại từng thẻ theo thứ tự ghi trên bảng.';
  if (/^Một tam giác có bao nhiêu cạnh/u.test(s)) return 'Em làm khung cờ hình tam giác. Mỗi cạnh cần một que tre, em phải lấy đủ que để ghép kín khung.';
  if (/^Có \d+ hình vuông rời nhau\./u.test(s)) return 'Em ghép hình bằng que tính. Mỗi cạnh dùng một que riêng, em cần lấy đủ que cho tất cả các hình.';
  if (/^Có \d+ chấm xanh và \d+ chấm vàng\./u.test(s)) return 'Em định dán một ngôi sao lên từng chấm màu. Em cần chuẩn bị đủ sao trước khi dán.';
  if (/^Có \d+ chấm tròn\. An che đi/u.test(s)) return 'An chơi trò che hình. Em chỉ tính điểm cho những chấm mình còn nhìn thấy.';
  if (/^Bây giờ là \d+ giờ.*Sau \d+ (?:giờ|phút) nữa là mấy giờ/u.test(s)) return 'Em vừa bật đồng hồ hẹn giờ. Em muốn báo cho bạn lúc chuông sẽ reo.';
  if (/^Khi chia một số cho \d+, em được thương là \d+ và số dư là \d+/u.test(s)) return 'Em đã ghi số bánh trong mỗi hộp đầy, số hộp đầy và số bánh lẻ. Em muốn tìm lại tổng số bánh trước khi đóng hộp.';
  if (/^Lấy một số nhân với \d+ rồi cộng thêm \d+ thì được/u.test(s)) return 'Em thử một máy biến đổi số. Màn hình chỉ còn hiện kết quả, em cần tìm lại số đã nhập.';

  // Count a physical quantity only when the unit and operation in the question fit it.
  if (/^Đổi \d+ (?:m|dm) và \d+ cm ra cm/u.test(s)) return 'Máy cắt dây chỉ nhận độ dài theo xăng-ti-mét. Em muốn nhập đúng số đo đã ghi trên cuộn dây.';
  if (/^Đổi \d+ kg và \d+ g ra g/u.test(s)) return 'Phiếu gửi hàng chỉ có ô ghi số gam. Em cần ghi khối lượng của cả kiện hàng vào đó.';
  if (/^\d+ phút \d+ giây bằng bao nhiêu giây/u.test(s)) return 'Đồng hồ bấm giờ hiện cả phút và giây. Em cần ghi thành tích chạy vào cột chỉ tính bằng giây.';
  if (/^\d+ (?:tạ|tấn|yến).*bằng bao nhiêu kg/u.test(s)) return 'Bác tài cần so khối lượng hàng với mức xe chở được. Trên xe, mức này ghi bằng ki-lô-gam.';
  if (/^(?:Đổi (?:và tính )?(?:ra )?)?\d*\s*(?:mm|cm|dm|m|ha)[²³]?(?: |$)/u.test(s) && /(?:bằng bao nhiêu|gấp| = )/u.test(s)) {
    if (/³/u.test(s)) return 'Phiếu đo thể tích và bảng nhập liệu dùng đơn vị khác nhau. Em muốn ghi cùng một lượng theo đơn vị trên bảng.';
    if (/²|ha/u.test(s)) return 'Em đang đối chiếu số đo diện tích trên hai bản vẽ dùng đơn vị khác nhau.';
  }
  if (/^(?:Đổi và tính ra cm³|Điền số thích hợp: .*m³)/u.test(s)) return 'Phòng thí nghiệm cần ghi thể tích vào cùng một cột theo đơn vị in trên phiếu.';
  if (/^(?:Đường kính AB dài|Bán kính một hình tròn dài)/u.test(s)) return 'Em muốn cắt một tấm bìa tròn. Em cần biết độ mở của compa và bề ngang qua tâm tấm bìa.';
  if (/^Một hình chữ nhật có chu vi/u.test(s) && /diện tích .*giảm|diện tích phần bị giảm/iu.test(s)) return 'Một tấm bìa chữ nhật được cắt cho nhỏ lại. Em muốn biết phần bìa bị cắt đi rộng bao nhiêu.';
  if (/^Một hình chữ nhật có chiều dài .*tăng chiều dài/u.test(s)) return 'Bạn vừa nối thêm một dải giấy vào tấm bìa chữ nhật. Em cần tìm lại diện tích tấm bìa lúc chưa nối.';
  if (/^(?:Một )?[Hh]ình chữ nhật .*chu vi/iu.test(s) && !/diện tích|ghép|cắt|vườn|lát|cây/iu.test(s)) return 'Em cần cắt dây vừa đủ để viền quanh khung tranh hình chữ nhật, hai đầu dây vừa chạm nhau.';
  if (/^(?:Một )?[Hh]ình chữ nhật /u.test(s) && /diện tích/iu.test(s) && !/vườn|lát|cây|bìa/iu.test(s)) return 'Em đang làm một tấm bảng hình chữ nhật. Em cần biết phải dùng bao nhiêu giấy để phủ kín một mặt bảng.';
  if (/^(?:Một )?[Hh]ình bình hành .*diện tích/iu.test(s)) return 'Nhóm em dùng những miếng vải hình bình hành để may cờ. Em cần tính phần vải cho mỗi miếng.';
  if (/^(?:Một )?[Hh]ình thoi .*diện tích/iu.test(s)) return 'Em cần biết diện tích giấy màu để dán kín một mặt con diều hình thoi.';
  if (/^Một tam giác có đáy .*diện tích/iu.test(s)) return 'Lớp muốn in họa tiết lên kín một mặt lá cờ hình tam giác. Cửa hàng tính tiền theo diện tích in.';
  if (/^Một hình thang có hai đáy .*diện tích/iu.test(s)) return 'Trên bản vẽ, phần sân cần trải cỏ là một hình thang. Em cần biết phải đặt bao nhiêu cỏ để phủ kín sân.';
  if (/^Một hình thang có diện tích.*kéo dài đáy/iu.test(s)) return 'Bản vẽ mảnh đất vừa thay đổi. Em cần biết chiều dài hàng rào chạy dọc hai cạnh đáy sau khi mở rộng.';
  if (/^Một hình thang có diện tích/iu.test(s)) return 'Bản vẽ mảnh đất hình thang bị mờ một số đo. Em cần khôi phục số đo đó trước khi vẽ lại.';
  if (/^Một hình tròn .*nằm vừa khít bên trong một hình vuông/u.test(s)) return 'Em khoét một lỗ tròn trên tấm bìa vuông. Em muốn biết phần bìa còn lại ở các góc rộng bao nhiêu.';
  if (/^Cho hình vuông ABCD.*diện tích tam giác/iu.test(s)) return 'Trên mẫu gạch vuông, chỉ vùng tam giác ở bên trong được tô màu. Em cần tính diện tích vùng ấy.';
  if (/^Cho hình (?:vuông|chữ nhật|thang).*diện tích/iu.test(s)) return 'Em đang chia một tấm bìa theo bản vẽ để làm tranh ghép. Em cần biết phần được hỏi chiếm bao nhiêu diện tích.';
  if (/^Một hình hộp chữ nhật có thể tích/u.test(s) && /cao/iu.test(s)) return 'Kệ để hộp có thể điều chỉnh độ cao. Em cần tìm chiều cao của hộp để chọn khoảng cách giữa hai ngăn.';
  if (/^Một hình hộp chữ nhật.*thể tích/iu.test(s)) return 'Em muốn so chỗ chứa bên trong các hộp. Trên phiếu cần ghi thể tích của chiếc hộp đang xét.';
  if (/^Tính diện tích toàn phần của hình lập phương/u.test(s)) return 'Em muốn dán giấy kín tất cả các mặt của một khối đồ chơi, không để giấy chồng lên nhau.';
  if (/^Một hình lập phương có bao nhiêu mặt/u.test(s)) return 'Em cần thống kê số tấm làm mặt, số que làm cạnh và số chốt nối ở các đỉnh của mô hình.';
  if (/^Hình vuông có bao nhiêu trục đối xứng/u.test(s)) return 'Em muốn tìm hết các nếp gấp thẳng khiến hai nửa tờ giấy vuông chồng khít lên nhau.';
  if (/^Trên lưới ô vuông, điểm A có tọa độ/iu.test(s)) return 'Em đang ghép một họa tiết trên giấy ô vuông. Em cần xác định đúng vị trí chấm còn thiếu để hai phần khớp nhau.';
  if (/^(?:Góc có số đo|Một góc có số đo)/u.test(s)) return 'Em phân loại các góc trên bản vẽ để cất từng mẫu vào đúng ngăn.';
  if (/^(?:Hai tia chia một góc vuông|Một góc bẹt|Trong hai góc kề bù|Cho hai góc kề bù)/u.test(s)) return 'Khớp xoay của đèn có các vạch chia góc. Một vạch bị mờ, em cần tìm lại số đo để chỉnh đúng hướng đèn.';
  if (/^(?:Cho đoạn thẳng AB|Trên tia Ox|Cho điểm M thuộc đường thẳng)/u.test(s)) return 'Em đang đánh dấu các điểm trên một thanh thẳng. Em cần xác định khoảng cách giữa những vạch trên thanh.';
  if (/^Trên trục số, (?:A có tọa độ|M là trung điểm)/u.test(s)) return 'Bản đồ tuyến đường chỉ ghi các mốc trên một đường thẳng. Em cần khôi phục vị trí điểm bị mờ.';
  if (/^Cho \d+ điểm trên đường thẳng.*đoạn thẳng/iu.test(s)) return 'Trên thước đã có các vạch. Em muốn biết có thể chọn hai vạch làm hai đầu một đoạn theo bao nhiêu cách.';

  // Some problems really are about numbers. A puzzle, a table or a broken
  // display provides the goal without adding a second mathematical condition.
  if (/^(?:Số \d+ có tất cả bao nhiêu ước nguyên dương|Có bao nhiêu số nguyên dương d sao cho \d+ chia hết cho d)/u.test(s)) return 'Em xếp quân cờ thành các hàng đều nhau. Em muốn biết có mấy cách chọn số quân mỗi hàng để xếp vừa hết.';
  if (/^Tìm (?:ước chung lớn nhất|ƯCLN)/iu.test(s)) return 'Em chia hai loại hạt thành các túi giống nhau và dùng hết cả hai loại. Em muốn biết số túi lớn nhất có thể chia.';
  if (/^Tìm (?:bội chung nhỏ nhất|BCNN)/iu.test(s)) return 'Hai đèn vừa chớp cùng lúc. Mỗi số trong đề là số giây giữa hai lần chớp của một đèn. Em muốn hẹn giờ lần tới hai đèn cùng chớp.';
  if (/^(?:Cho n là số nguyên dương.*ước chung lớn nhất|Hai số tự nhiên khác 0 có ước chung lớn nhất)/u.test(s)) return 'Em đang kiểm tra bảng chia nhóm. Các nhóm phải đều nhau và không được để thừa phần tử nào.';
  if (/^Từ \d+ đến \d+ có bao nhiêu số nguyên tố/u.test(s)) return 'Em phụ trách phát quà cho những bạn có số báo danh là số nguyên tố. Em cần đếm đúng số phần quà.';
  if (/^Tìm (?:chữ số tận cùng|chữ số hàng đơn vị) của/u.test(s)) return 'Thẻ dự thi chỉ yêu cầu ghi chữ số cuối cùng của kết quả. Em muốn biết phải ghi chữ số nào.';
  if (/^(?:Tìm số dư khi chia|Khi chia .* thì dư)/u.test(s)) return 'Trên màn hình máy chia, ô ghi số dư bị tắt. Em cần điền lại ô đó để kiểm tra phép chia.';
  if (/^Tìm (?:số tự nhiên|số nguyên dương) (?:x )?nhỏ nhất .*chia .*dư/u.test(s)) return 'Cô đưa ra vài manh mối về cùng một số bí mật. Em cần tìm số nhỏ nhất khớp với tất cả manh mối.';
  if (/^Tìm số tự nhiên .*viết thêm chữ số 0 vào giữa|^Viết chữ số 0 vào giữa hai chữ số/u.test(s)) return 'Bạn đã chèn số 0 vào giữa hai chữ số trên thẻ rồi che cả thẻ. Bạn cho biết số mới gấp mấy lần số cũ để em đoán lại số ban đầu.';
  if (/^Một số tự nhiên được viết bởi/u.test(s)) return '';
  if (/^Có bao nhiêu số tự nhiên x thỏa mãn x chia hết/u.test(s)) return 'Em cần đếm những mã trong khoảng cho phép vượt qua tất cả các phép kiểm tra chia hết.';
  if (/^(?:Một số|Cho một số|Cho số|Biết số|Tìm số tự nhiên).*chữ số.*(?:chia hết|tổng hai chữ số|hàng chục)|^Tìm chữ số [a-z] /iu.test(s)) return 'Mã trên nhãn bị mờ một phần. Em cần tìm lại chữ số còn thiếu sao cho mã khớp với tất cả các điều kiện.';
  if (/^(?:Có bao nhiêu cặp chữ số|Dùng các chữ số|Có bao nhiêu số tự nhiên có .*chữ số|Có bao nhiêu số thập phân có đúng)/iu.test(s)) return 'Em làm bộ thẻ cho trò chơi tìm số. Mỗi số hợp lệ chỉ in một lần, nên em cần biết phải in bao nhiêu thẻ.';
  if (/^Cho dãy số.*chia cho .*dư mấy/iu.test(s)) return 'Mỗi số trong dãy ứng với một mã. Máy kiểm tra chỉ cần phần dư của mã được chọn.';
  if (/^(?:Ba số đầu của một dãy số|Cho dãy số|Dãy số |Bắt đầu từ \d+\. Lần đầu)/u.test(s)) return 'Em đang đánh số các ô trên đường đua theo một quy luật. Em cần khôi phục phần nhãn bị mất.';
  if (/^Trong số \d[\d ]*, chữ số/u.test(s)) return 'Bảng đếm có nhiều hàng số. Em cần biết chữ số đang được chỉ vào đại diện cho bao nhiêu đơn vị.';
  if (/^Số (?:bé bằng|lớn hơn số bé)|^Hai số (?:có |dương có |tự nhiên khác 0 có tổng)|^Tổng của hai số|^Cho ba số có tổng/iu.test(s)) return 'Bảng kết quả bị nhòe mực. Em cần dựa vào những thông tin còn đọc được để khôi phục phần bị mất.';
  if (/^Trung bình cộng của .* số chẵn liên tiếp/u.test(s)) return 'Hai đầu của dãy thẻ số bị che. Em muốn so sánh hai số ở đó bằng thông tin còn đọc được.';
  if (/^Trung bình cộng của .* số/u.test(s)) return 'Em ghi kết quả từng lượt chơi vào sổ. Một lượt bị nhòe, nhưng phần ghi điểm trung bình vẫn còn rõ.';
  if (/^Làm tròn số \d/u.test(s)) return 'Màn hình máy đo hiện nhiều chữ số hơn ô ghi kết quả. Em cần ghi số gần đúng theo yêu cầu của phiếu.';
  if (/^(?:Viết (?:hỗn số|\d+\/\d+).*dưới dạng số thập phân|Điền tử số|Điền mẫu số|Phân số .*được nhân cả tử)/iu.test(s)) return 'Hai thẻ ghi cùng một lượng theo hai cách khác nhau. Em cần hoàn thành thẻ còn thiếu để ghép chúng thành một đôi.';
  if (/^Phân số .*lớn hơn, bằng hay nhỏ hơn 1/u.test(s)) return 'Em có một vạch đánh dấu cả đơn vị trên thước. Em muốn biết điểm biểu diễn phân số nằm ở đâu so với vạch đó.';
  if (/^Tìm \d+% của \d+[.?]?$/u.test(s)) return 'Cửa hàng tặng phiếu mua hàng trị giá một phần giá niêm yết. Em cần tính đúng giá trị tấm phiếu.';
  if (/^Tính tổng (?:tất cả )?các số (?:tự nhiên|lẻ)/u.test(s)) return 'Mỗi thẻ được tính điểm đúng bằng số in trên thẻ. Em cần cộng điểm của cả bộ.';
  if (/^Giá trị tuyệt đối của/u.test(s)) return 'Em cần biết một điểm trên trục số cách gốc bao xa để chọn độ dài sợi dây nối hai điểm ấy.';
  if (/^Tính tổng tất cả các số nguyên|^Có bao nhiêu số nguyên x/u.test(s)) return 'Trò chơi có các mốc ở cả hai phía của gốc trên trục số. Em cần xác định đúng các mốc được tính.';
  if (/^Cho hai tập hợp A =/u.test(s)) return 'Hai nhóm có danh sách mã thành viên riêng. Em cần đối chiếu xem từng mã thuộc nhóm nào.';
  if (/^(?:Có bao nhiêu cặp \(x, y\)|Tìm số cặp \(x, y\)|Có bao nhiêu cặp số tự nhiên)/u.test(s)) return 'Ổ khóa có hai ô nhập, một ô cho mỗi số. Em cần đếm hết các cặp có thể mở khóa theo quy tắc đã cho.';
  if (/^Cho x là số nguyên\. Tìm giá trị nhỏ nhất .*\|x/u.test(s)) return 'Trên tuyến đường thẳng có vài điểm giao hàng. Em muốn chọn vị trí kho sao cho tổng khoảng cách từ kho tới các điểm ấy ngắn nhất.';
  if (/^Tìm giá trị (?:lớn|nhỏ) nhất của biểu thức/u.test(s)) return 'Một trò chơi cho phép em chọn giá trị của x. Biểu thức trong đề cho biết điểm nhận được với mỗi lựa chọn.';
  if (/^Có bao nhiêu số nguyên n để phân số/u.test(s)) return 'Bảng tính chỉ chấp nhận kết quả là số nguyên. Em muốn đếm các giá trị có thể nhập để bảng nhận kết quả.';
  if (/^Tìm (?:số mũ |số tự nhiên |số nguyên )?[xny] (?:biết|sao cho)|^Tìm số x để phép tính|^Điền số nào vào ô vuông để phép tính/u.test(s)) return 'Một ô trên bảng tính bị xóa. Em cần điền lại số thích hợp để kết quả khớp với bản ghi cũ.';
  if (/^Trên lưới ô vuông kích thước.*bao nhiêu hình vuông/u.test(s)) return 'Em muốn đặt khung vuông lên tờ giấy kẻ ô. Đổi vị trí hoặc đổi kích thước khung đều tạo ra một cách đặt mới.';
  if (/^Từ đỉnh trên của một tam giác.*bao nhiêu tam giác/u.test(s)) return 'Trên một lá cờ có những đường chỉ thẳng nối từ đỉnh xuống đáy. Em muốn tìm tất cả hình tam giác tạo bởi các đường chỉ và mép cờ.';
  if (/^Tính nhanh \d+ × \d+ \+ \d+ × \d+/u.test(s)) return 'Cô ghi hai đợt phát quà trên cùng một dòng. Mỗi tích là số quà của một đợt, em cần biết tổng số quà đã phát.';
  if (/^Tính \(\d+ \+ \d+\) : \d+ \+ \d+ × \d+/u.test(s)) return 'Trong trò chơi, em được một phần điểm chia đều cho cả đội và thêm điểm thưởng riêng. Bảng ghi cách tính cả hai phần.';
  if (/^Tính \d+ \+ \d+ × \d+\./u.test(s)) return 'Em có sẵn điểm khi bắt đầu trò chơi. Mỗi lượt ném trúng lại được cùng một số điểm thưởng.';
  if (/^Tính [\d ]{3,} [−-] [\d ]{2,}[.?]?$/u.test(s)) return 'Sổ kho ghi số tờ giấy lúc đầu và số tờ đã phát cho các lớp. Em cần ghi số tờ còn lại.';
  if (/^Tính \d+ : 100[.?]?$/u.test(s)) return 'Xưởng đóng hàng thành các gói giống nhau. Em muốn xem số hàng đã chuẩn bị đủ đóng được bao nhiêu gói.';
  if (/^Cho a = .*Tính giá trị/u.test(s)) return 'Mỗi chữ trên màn hình ứng với một số ghi trên thẻ. Em cần tính điểm của lượt chơi theo đúng các thẻ được phát.';
  if (/^(?:Tính|Thực hiện).*\d[⁰¹²³⁴⁵⁶⁷⁸⁹]/u.test(s)) return 'Em đang kiểm tra kết quả máy tính cầm tay. Trên phiếu có những số nhỏ viết phía trên, đó là các số mũ.';
  if (/^Tính .*\(−|^Tính hợp lí.*−/u.test(s)) return 'Trong trò chơi, mỗi lượt có thể làm tăng hoặc giảm điểm. Em cần tính điểm cuối cùng theo dòng ghi trên bảng.';
  if (/^Tính (?:giá trị (?:của )?biểu thức|nhanh|gọn|hợp l[íý])|^Thực hiện phép tính|^Cho a = .*Tính giá trị/u.test(s)) return 'Em làm trọng tài cho vòng thi tính nhẩm. Các đội đang đợi em xác nhận kết quả của phép tính này.';
  if (/^Tính [−-]?\d+ [−+-] [−-]?\d+[.?]?$/u.test(s) && grade === 6) return 'Trong trò chơi này, điểm có thể âm. Em cần cập nhật số điểm trên bảng sau lượt vừa rồi.';
  if (/^Tính \d+[,.]\d+ [+×−:] \d+[,.]\d+[.?]?$/u.test(s)) return 'Em đang soát một dòng tính trên phiếu đo. Dấu phẩy ở ô kết quả bị mờ nên em phải tính lại.';
  if (/^Tính \d+\/\d+ [−+×:] \d+\/\d+[.?]?$/u.test(s) && grade <= 5) {
    if (s.includes(' × ')) return 'Em lấy một phần của dải giấy rồi lấy tiếp một phần trong đoạn vừa cắt. Em cần biết đoạn cuối chiếm bao nhiêu phần dải ban đầu.';
    if (s.includes(' : ')) return 'Em so hai đoạn ruy băng cùng đo bằng mét. Em muốn biết độ dài đoạn đầu bằng bao nhiêu lần độ dài đoạn sau.';
    if (s.includes(' + ')) return 'Em cần ghi lại tổng độ dài hai đoạn ruy băng. Cả hai đoạn đều được đo theo mét.';
    return 'Em cắt bớt một đoạn ruy băng rồi đo phần còn lại. Hai số đo trong phép tính đều tính bằng mét.';
  }
  return '';
}
