"""Build a review of the two simulated readers from their paired Chromium runs."""
from collections import Counter
from pathlib import Path
import argparse
import html
import json
import re

ROOT = Path(__file__).resolve().parent
KINDS = dict(math='Toán', en='Tiếng Anh', logic='Tư duy', workshop='Chuyên đề thực hành',
             skill='Kỹ năng tự làm', intro='Nhập môn', year='Tổng và hiệu', deep='Học sâu 0002',
             ai='Khám phá AI', project='Dự án AI', method='Thẻ phương pháp')
EXPECTED = dict(math=519, en=216, logic=114, workshop=24, skill=179, intro=8, year=1,
                deep=8, ai=36, project=12, method=55)
# Each entry is a possible misunderstanding, not a statement by a real child.
# In each line the three situations follow the order of the original lessons.
MATH = {
1: '''
Em không thấy kẹo để chỉ tay đếm.|Đếm nhóm thứ hai, em lại bắt đầu từ một.|Đếm đến giữa hàng, em quên quả nào đã đếm.
Em biết bên nào nhiều nhưng chưa biết nhiều hơn mấy.|Em hay quay dấu về phía số bé.|Em dễ viết lại số mình vừa chọn.
Em tính luôn số 6 là một lần đếm thêm.|Em tưởng thấy số 0 là kết quả bằng 0.|Em mới đếm số chim đến lần đầu đã dừng.
Em gạch cả các chấm còn lại.|Em lẫn bớt hết với không bớt gì.|Em không nhớ đang dừng ở số nào sau khi trừ.
Em đổi bên trái và bên phải khi quay người.|Em chưa biết nhìn mặt nào để xếp chồng.|Xoay hình rồi em tưởng nó thành hình khác.
Em đếm cả bó như một que.|Em chưa tách được trước và sau 18.|Em bớt cả bó khi chỉ cần bớt que lẻ.
Em ghép đủ 10 rồi quên phần còn lại.|Em không biết lấy bao nhiêu từ số thứ hai.|Em đọc thấy hai số nhưng chưa biết gộp hay bớt.
Em đã về 10 lại trừ nguyên 5.|Em không nhớ đã bớt đi bao nhiêu.|Em nhầm số cam ăn rồi với số cam còn lại.
Em đọc được 65 nhưng chưa biết 6 chỉ gì.|Em nhìn ngay chữ số cuối.|Cả 72 và 75 đều có 7 chục, em chưa biết chọn số nào.
Em xếp lệch hai cột khi viết phép cộng.|Em chưa biết bắt đầu trừ ở cột nào.|Em cộng thêm số bạn nữ vào sĩ số lớp.
Nếu hai bút đặt lệch, em không biết cái nào dài hơn.|Em đếm cả vạch 0.|Em dùng một phép tính cho cả hai câu hỏi.
Em lẫn ngày hôm qua và ngày mai.|Em nhìn kim dài rồi đọc 12 giờ.|Em tính giờ bắt đầu là giờ đã trôi qua.
''',
2: '''
Em dễ bỏ mất hàng chục có số 0.|Hai số đều bắt đầu bằng 3 nên em nhìn ngay số cuối.|Qua mốc tròn trăm em ngại lùi một đơn vị.
Em viết cả 15 vào cột đơn vị.|Em quên cộng số nhớ khi sang cột bên cạnh.|Em cộng hai số đầu rồi thấy khó nhẩm.
Em lấy 7 trừ 2 vì 2 bé hơn 7.|Em không biết đổi từ đâu khi hàng chục là 0.|Em nhầm thùng nào chứa ít hơn.
Em đếm số đĩa thay cho số quả.|Em quên một dòng trong bảng nhân 2.|Em đếm đôi găng tay trong khi đề hỏi từng chiếc.
Em chưa biết ghép hai nhóm 5 thành chục.|Em không biết số nào chỉ số lọ.|Em trừ 12 trước khi tính tích.
Em lẫn chia vào hai rổ và chia mỗi rổ hai quả.|Em nhớ phép nhân nhưng chưa biết dùng để chia.|Em chưa hiểu một nửa là một phần của mấy phần.
Em đọc được bảng nhân nhưng quên tìm số nhóm.|Em nhầm số hoa mỗi bó với số bó.|Em không biết số 5 là số hộp hay số cam mỗi hộp.
Em chưa thấy ô trống là một phần của tổng.|Em dùng cùng một phép tính dù ô trống đã đổi chỗ.|Em chưa biết làm phép nào trước.
Em ghép số mét với số xăng-ti-mét mà chưa đổi.|Em bỏ sót đoạn ở giữa đường gấp khúc.|Em chọn đơn vị theo số ghi trước chỗ trống.
Em chưa biết có cần đổi đơn vị hai túi không.|Em không rõ bình nhận nước đã có nước hay chưa.|Đọc đến buổi chiều em quên số lít buổi sáng.
Em đọc kim dài ở số 6 thành 6 phút.|Em tính luôn thứ Hai đầu tiên khi đếm thêm một tuần.|Em lấy tiền đưa trừ riêng tiền vở.
Em chưa biết điểm nào ở giữa nếu chỉ thấy tên ba điểm.|Em quên cạnh nối trở lại M.|Em thấy vật lăn được là gọi luôn là quả cầu.
Em lẫn tên quả với số bạn chọn.|Em đếm được bốn hình rồi trả lời bốn quả.|Em mới so hai lớp đầu đã kết luận.
Em nghe nói rút ngẫu nhiên nên tưởng màu nào cũng có thể ra.|Em không rõ số nào có trên xúc xắc.|Em nghĩ sau ba lượt đỏ thì lượt sau bắt buộc xanh.
''',
3: '''
Em chưa biết số 0 giữ hàng nào.|Em so chữ số đầu của 9 980 với 12 460.|Em lẫn hàng cần làm tròn với hàng cần nhìn.
Em quên tích của 8 và 7.|Em chưa biết số nào đứng trước dấu chia.|Em hiểu gấp 3 lần là cộng thêm 3.
Em quên số nhớ khi nhân sang hàng kế.|Thấy số 0 giữa số bị nhân em bỏ qua cả cột.|Em lẫn kết quả ước lượng với kết quả chính xác.
Em chưa biết khi nào dừng để lấy số dư.|Một lượt không chia đủ, em bỏ chữ số 0 trong thương.|Em chỉ đếm xe đầy nên còn bạn chưa có chỗ.
Hai phép tính có cùng các số, em bỏ qua ngoặc.|Em nhầm số bị chia với số chia khi tìm ô trống.|Em nghĩ lúc nào cũng phải nhân hai số đầu.
Em tìm được lượng dầu thùng hai rồi tưởng đã xong.|Em chưa hiểu vì sao phải tìm giá một quyển.|Em lấy 42 chia cho số hộp ban đầu.
Em đếm số miếng còn mà quên cả chiếc bánh.|Em chưa rõ một phần ba của 24 nghĩa là chia thế nào.|Em trả lời số sách cho mượn thay vì số còn.
Em cộng hai cạnh rồi quên cạnh còn lại.|Em tính xong tổng chiều dài và chiều rộng rồi dừng.|Em chưa biết lúc có chu vi thì làm ngược thế nào.
Đề kể số ô nhưng em không rõ cần so sánh hay tính hiệu.|Em chưa hình dung được số hàng ô vuông.|Cùng ra số 16 nên em tưởng hai đại lượng như nhau.
Em nhầm yêu cầu đổi đơn vị với yêu cầu dùng thước đo.|Em trộn gam với mi-li-lít của ý sau.|Em chưa biết nhiệt độ tăng thì cộng hay trừ.
Em đọc được vị trí kim nhưng chưa biết cần ghi giờ gì.|Qua mốc 9 giờ em khó tính số phút.|Em chưa rõ khi nào I được cộng hoặc trừ.
Em đếm tờ tiền mà quên mệnh giá.|Em tưởng chỉ có một tờ mỗi loại nên cách thứ hai không làm được.|Em tính tiền vở rồi quên còn phải trả tiền bút.
Em chưa biết đặt góc ê ke vào đâu.|Em đánh dấu ở giữa bằng mắt mà chưa đo lại.|Em nhầm bán kính với đường kính.
Em mới so từng lớp đã quên câu hỏi tổng.|Em không biết kiểm tra bảng có thiếu lượt rút không.|Em nghĩ rút nhiều lần một màu sẽ làm hết màu đó.
''',
4: '''
Em dùng cùng đáp số cho số túi đầy và số túi đựng hết.|Em trừ trực tiếp các số khác đơn vị.|Em chưa biết ước lượng đủ để phát hiện phép tính sai.
Em tách số theo từng chữ số mà quên giá trị của hàng.|Em làm tròn nhầm hàng.|Em chưa kiểm tra bước tăng giữa hai số liên tiếp.
Em trừ trước vì phép trừ đứng đầu.|Em khó nhớ chữ nào ứng với số nào.|Em chưa nhận ra 47 có mặt trong cả hai tích.
Em nhầm góc tù và góc bẹt.|Cùng một vạch ghi hai số, em chưa biết đọc bên nào.|Em không biết tổng hai phần của góc bẹt là bao nhiêu.
Em đổi tấn sang ki-lô-gam rồi quên 45 kg.|Em lấy hai chữ số đầu của năm làm thế kỉ.|Em trừ kg trực tiếp khỏi số tạ.
Em chưa biết đổi qua ba chữ số 0.|Em lẫn số sách cả hai ngăn với phần hơn.|Em nghĩ rót 6 lít thì chênh lệch ban đầu chỉ là 6 lít.
Em đặt tích riêng thứ hai thẳng với tích thứ nhất.|Em bỏ sót số 0 khi nhẩm.|Em nhân số hàng với giá vé trước khi đếm ghế.
Em khó ước lượng thương khi số chia có hai chữ số.|Em bỏ số 0 chỉ ở số bị chia.|Em lẫn số hộp lẻ với số thùng đầy.
Em có tổng nhưng chưa biết chia cho mấy.|Em trừ hai điểm đã biết trực tiếp từ điểm trung bình.|Em dùng 25 làm tổng của hai số.
Em chưa biết cách suy từ năm quyển ra một quyển.|Em trừ số cam bán khỏi một thùng.|Em lấy giá một lốc so với một hộp lẻ.
Em dùng cách đổi độ dài cho đơn vị diện tích.|Em lấy cả chu vi làm tổng hai cạnh.|Em quên cạnh viên gạch tính theo đề-xi-mét.
Em chưa biết cạnh nào tạo góc vuông.|Em lẫn hai đường cùng vuông góc với một đường.|Em tưởng hai cạnh song song phải dài bằng nhau.
Em dùng bốn lần một cạnh cho cả hai hình.|Em cộng chu vi của cả hai hình ban đầu.|Em chỉ trừ một mặt tại chỗ dán hai khối.
Em chưa biết tìm số chênh lệch giữa hai bạn nào.|Em dễ quên một bạn khi cộng dữ liệu.|Em cần nhìn lại cả số của Bình và Chi để kết luận.
Em dùng số miếng còn lại làm mẫu.|Em lấy số bút đỏ làm mẫu số.|Em chưa biết phân số nào bằng 1.
Em thay đổi tử mà quên đổi mẫu.|Em dừng khi phân số vẫn còn rút gọn được.|Em biết mẫu thành 20 nhưng chưa rõ tử thay đổi ra sao.
Em dùng cách so cùng mẫu cho cả trường hợp cùng tử.|Em chưa biết chọn mẫu nào để so sánh.|Em định nhân chéo ngay dù có thể so với 1.
Em cộng cả mẫu số.|Em chưa biết viết số 2 dưới dạng phân số cùng mẫu.|Em tính phần đã đọc rồi quên tìm phần còn lại.
Em quy đồng dù đây là phép nhân.|Em chưa biết phân số được tính trên nhóm nào.|Em dùng lại 40 viên cho lần cho thứ hai.
Em đảo cả hai phân số.|Em lẫn vai trò của số 3 trước và sau dấu chia.|Em chưa biết phần sữa dư có đủ thêm một cốc không.
Em tính lần hai trên lượng gạo còn lại.|Em dùng nhầm số phút trong một giờ với số gam trong một ki-lô-gam.|Em mở thẳng bài này nên không thấy đề kho gạo ở trên.
Em đếm số mặt thay vì số lượt.|Em chưa rõ màu nào không thể rút.|Em cho rằng đồng xu phải bù lại các lượt trước.
''',
5: '''
Em nhân cả ba mẫu ngay nên ra số lớn khó tính.|Em đọc phần nguyên như một số hạng rời của phép tính.|Em chưa biết đảo thao tác nào trước.
Em đọc 307 mà chưa phân biệt từng hàng sau dấu phẩy.|Em viết thiếu số 0 trước chữ số hàng phần trăm.|Em ghi 6 cm thành sáu phần mười mét.
Em thấy 38 lớn hơn 4 nên chọn 4,38.|Em lấy kết quả đã làm tròn lần trước để làm tiếp.|Em đếm cả hai đầu mút 3,5 và 3,6.
Em đặt thẳng chữ số cuối thay vì dấu phẩy.|Em chưa nhận ra cặp số cộng thành số tròn.|Em quên trừ lượng rót lần hai.
Em nhân được nhưng chưa biết đặt lại dấu phẩy.|Em chỉ dời dấu phẩy của 0,75.|Em chia cho 0,5 trước khi bỏ phần cộng thêm.
Em dùng nhầm hệ số đổi của mét và mét vuông.|Em chưa nối được mét khối với lít.|Em bỏ qua 5 mét vuông còn lẻ.
Em chưa biết 45 cây tương ứng với mấy phần.|Em lấy tổng số phần để chia phần hơn 28 tuổi.|Em liệt kê tới tổng bằng 25 dù đề yêu cầu nhỏ hơn.
Em hiểu 35% là 35 bạn.|Em tính phần giảm trên giá đã giảm.|Em tưởng thêm nước lọc làm thay đổi số gam muối.
Em thấy chân đường cao nằm ngoài đáy nên không dám dùng.|Em lấy diện tích chia đáy mà quên hệ số 2.|Em không nhận ra có thể gộp chiều cao khi chung đáy.
Em chỉ dùng một đáy trong công thức.|Em tìm được tổng hai đáy rồi tưởng là đáy lớn.|Em cộng hai thay đổi dù một đáy giảm.
Em thay bán kính vào chỗ đường kính.|Em bình phương đường kính thay cho bán kính.|Em lấy hiệu hai bán kính rồi mới bình phương.
Em tính cả nắp của hộp.|Em chưa biết phải chia thể tích cho đại lượng nào.|Em đếm cả hai mặt đã bị che ở chỗ ghép.
Em cộng cả thời gian nghỉ khi tính vận tốc lúc chạy.|Em chưa biết hai xe cùng thu hẹp khoảng cách thế nào.|Em xem hiệu hai vận tốc là vận tốc dòng nước.
Em đếm số hình làm số vở.|Em nhầm số lần ô đỏ với tổng số lượt.|Em tưởng lượt kế tiếp phải bù cho bảy lần ngửa.
''',
6: '''
Em lẫn lớn hơn 2 với lớn hơn hoặc bằng 2.|Em chỉ đếm số khoảng mà quên một đầu mút.|Em trừ phần giao một lần dù đề cần đúng một nhóm.
Em nhân cơ số với số mũ.|Em bỏ qua ngoặc trong cùng.|Em quên thử n bằng 0.
Em đọc 4a5 thành phép nhân.|Em chỉ thử chia cho 2 rồi kết luận.|Em dừng khi một thừa số còn là hợp số.
Em quên chọn số mũ nào với ước chung.|Em dùng quy tắc của ước chung cho bội chung.|Em chưa rõ phải tìm ước chung hay bội chung khi chia quà.
Em xếp số âm có giá trị tuyệt đối lớn hơn về bên phải.|Em tìm được 9 rồi bỏ sót −9.|Em lấy cả hai đầu mút của khoảng mở.
Em chưa rõ phải dịch về phía nào từ −9.|Em đổi dấu nhưng không giữ hai vế bằng nhau.|Em quên đếm số dấu âm trước khi tính tích.
Em khó so khi dấu âm nằm dưới mẫu.|Em bỏ dấu âm của lần thay đổi đầu.|Em chưa rõ phải làm ngược phép nhân hay phép cộng trước.
Em chưa biết dấu của tổng hai số trái dấu.|Em trả lời số tiền được giảm thay vì giá mới.|Em lấy 20% của 280 nghìn cộng ngược vào giá.
Em dùng cạnh bên thay chiều cao.|Em trừ luôn chu vi phần cắt khỏi chu vi sân.|Em chưa biết đổi chu vi thành tổng hai cạnh.
Em tưởng đường chéo nào cũng là trục đối xứng.|Em nhầm quay nửa vòng với gấp đôi hình.|Kiểu chữ khác nhau khiến em khó thử phép quay.
Em kể hai tia không cùng gốc.|Em không biết khi nào được lấy AB trừ AC.|Em lấy hiệu hai tọa độ chia đôi rồi quên vị trí đầu.
Em chưa nhớ hai mốc phân loại góc.|Em thấy hai số trên cùng một vạch đo.|Em không nhớ kề bù khác hai góc kề thường thế nào.
Em nghĩ câu trả lời “nhiều” cũng là số liệu.|Em đếm số ký hiệu thay cho số sách.|Em so hai nhóm đã biết rồi quên nhóm thứ ba.
Em chưa biết xét từng mặt hay từng lượt.|Em lấy trung bình hai tỉ lệ dù số lượt khác nhau.|Em tăng số lần đỏ nhưng giữ nguyên mẫu số.
''',
}
MATH.update({
7: '''
Em xếp số âm có phần số lớn hơn về bên phải.|Em chưa biết phải cộng hay trừ 2/3 ở hai vế.|Em quên dấu âm cũng nằm trong ngoặc được bình phương.
Em chưa liên hệ căn với hai số chính phương gần nhất.|Em thấy dấu căn liền xếp vào nhóm vô tỉ.|Em không biết so sánh khi một bên còn dấu căn.
Em bỏ luôn hai dấu gạch quanh hiệu dù hiệu âm.|Em quên một số âm cũng có thể cách 0 đúng 5 đơn vị.|Em chưa biết độ chính xác gợi ra hàng làm tròn nào.
Em chỉ nhân chéo x, bỏ quên phần trừ 2.|Em chưa hiểu tổng 50 ứng với bao nhiêu phần.|Em dùng tổng số phần cho dữ kiện là tích.
Em nghĩ tỉ lệ thuận luôn cho hệ số dương.|Em giảm cả giờ làm khi giảm số người.|Em chưa biết các máy làm nhanh như nhau hay khác nhau.
Em đọc bậc theo số mũ đầu tiên nhìn thấy.|Em quên nhân một trong hai hạng tử ở ngoặc sau.|Em không biết thử nghiệm bằng cách nào.
Em nghĩ ba góc còn lại đều bằng nhau.|Em lẫn hai góc trong cùng phía với hai góc so le trong.|Em chưa biết góc nào được chuyển sang giao điểm kia.
Em tính góc ngoài như góc còn thiếu trong tam giác.|Em chưa thấy hai đoạn bị chia đôi tạo ra hai cặp cạnh bằng nhau.|Em không biết hai tam giác dùng chung cạnh nào.
Em chia luôn góc đỉnh cho hai để tìm góc đáy.|Em đảo đoạn gần đỉnh và đoạn gần trung điểm.|Em đo khoảng cách đến cạnh theo đường xiên.
Em ghép nhầm góc với một cạnh ngay bên góc ấy.|Em chưa biết so hai đoạn khi điểm M ở trong cạnh.|Em quên so tổng hai cạnh ngắn với cạnh dài nhất.
Em chưa biết cạnh nào là chiều cao của hộp.|Em lấy cạnh vuông của đáy làm chiều cao lăng trụ.|Em tính các mặt bên rồi quên cả hai đáy.
Em tưởng hỏi thật nhiều bạn cùng nhóm là đủ.|Em lấy số bạn từng nhóm chia cho số nhóm.|Em nhìn ngày đầu và cuối nên bỏ mất chỗ tăng rồi giảm.
Em lẫn việc chắc chắn với việc có thể xảy ra.|Em đếm các số trúng yêu cầu nhưng chưa đếm cả bộ thẻ.|Em nghĩ ba màu được rút ra dễ như nhau.
''',
8: '''
Em chỉ nhìn số mũ của x để tìm bậc.|Em chỉ đổi dấu số hạng đầu khi trừ Q.|Em mới chia hạng tử đầu cho 2xy.
Em bình phương từng số rồi bỏ quên tích ở giữa.|Em lẫn dấu các số hạng khi lập phương một hiệu.|Em chưa thấy 8x³ và 27 đều là lập phương.
Em dừng ngay sau khi đưa x ra ngoài.|Em chưa biết thử các cặp thừa số nào của 6.|Em chưa nhìn ra hai nhóm có thể cùng chứa x − 3.
Em chưa hiểu chữ ĐKXĐ và dễ bỏ mất giá trị bị loại.|Em chưa biết hai mẫu có chung nhân tử nào.|Em quên kiểm tra xem số chia có bằng 0 không.
Em chia 3 trước nhưng quên chia cả phần trừ 7.|Em bỏ mất ngoặc sau dấu trừ khi khử mẫu.|Hai bên mất hết x, em không biết kết luận thế nào.
Em chưa biết gọi số nào là x.|Em tưởng thời gian đi và về bằng nhau vì cùng đường.|Em dùng cả chu vi làm tổng chiều dài và chiều rộng.
Em đọc f(2) như phép nhân với 2.|Em không nhớ trên trục ngang thì tọa độ nào bằng 0.|Em tìm được x rồi tưởng đó đã là giao điểm.
Em dùng tổng góc của tam giác cho tứ giác.|Em ghép hai góc cùng đáy thành một cặp bù.|Em chưa thấy hai đường chéo cắt nhau ở đâu.
Em chưa biết phải tìm cạnh huyền trước khi tính AM.|Em lấy cả đường chéo làm cạnh của tam giác vuông.|Em nghĩ đường chéo bằng hai cạnh cộng lại.
Em trừ các độ dài rồi mới bình phương.|Em chưa biết thử cạnh nào làm cạnh huyền.|Em nhìn chiếc thang như chiều cao cần tìm.
Em lấy đoạn DB làm cả cạnh AB.|Em quên kiểm tra M và N có phải hai trung điểm không.|Em ghép đoạn ở gần B với cạnh ở gần C.
Em chưa nhìn thấy hai góc vuông khi hình có nhiều đường.|Em dùng tổng hai đoạn trên cạnh huyền để tính AH.|Em không chắc phải ghép chiều cao của vật với bóng nào.
Em nhầm trung đoạn với cạnh bên.|Em tính một mặt tam giác rồi dừng.|Em lấy chiều cao đứng làm chiều cao tấm vải nghiêng.
Em chưa rõ cần so hai nhóm hay tính tỉ lệ khi gộp.|Em cho rằng hai màu luôn có cơ hội như nhau.|Em tưởng mỗi nhóm bắt buộc rút đúng tỉ lệ trong túi.
''',
9: '''
Em nhân hai vế với mẫu mà chưa loại x = 2.|Em chỉ thử cặp số ở phương trình đầu.|Em chưa biết cộng hay trừ để mất một ẩn.
Em quên đổi chiều khi nhân số âm.|Em không biết có tô kín điểm đầu của tia không.|Em tính tiền vở mà quên trừ tiền hộp bút.
Em mang điều kiện của câu đầu sang câu sau.|Em cộng các số trong dấu căn ngay.|Em chưa hiểu “trục căn thức” là phải làm gì với mẫu số.
Em nghĩ không lấy được căn bậc ba của số âm.|Em nhìn 9 lớn hơn 8 rồi quên cả hai số đều âm.|Em chưa biết làm gì để mất dấu căn bậc ba.
Em gộp dấu trừ ngoài hệ số vào bình phương.|Em chọn toàn điểm bên phải nên khó vẽ nửa còn lại.|Em chỉ giải ra các hoành độ rồi dừng.
Em ghi hệ số của x là 5 vì quên dấu trừ.|Em chưa biết tìm tổng nghiệm khi không giải phương trình.|Em dùng 28 làm tổng hai kích thước.
Em dùng cùng vận tốc cho hai chiều nước chảy.|Em cộng số giờ thay vì phần bể mỗi vòi chảy được.|Em tìm đủ 12 vé nhưng chưa so với tiền bán vé.
Em không biết cạnh đối thay đổi thế nào khi đổi góc.|Em chưa thấy cặp bình phương có cùng góc.|Em tính từ tầm mắt rồi quên đoạn xuống mặt đất.
Em tìm được nửa dây rồi ghi luôn kết quả.|Em chưa biết tam giác nào vuông ở tiếp điểm.|Em chỉ so khoảng cách hai tâm với tổng hai bán kính.
Em lẫn đơn vị đo cung và diện tích quạt.|Em không biết góc chắn đường kính có gì đặc biệt.|Em hay đổi công thức bán kính trong và ngoài cho nhau.
Em lẫn góc ở đỉnh với góc tại tâm.|Em đếm cả 0° và 360° như hai lần khác nhau.|Em chưa biết chia lục giác thành các tam giác thế nào.
Em quên diện tích hai nắp hình trụ.|Em thay chiều cao vào chỗ đường sinh.|Em lẫn số mũ ở công thức diện tích và thể tích.
Em ghi mỗi thời gian một lần nên bỏ mất những bạn bằng điểm.|Em xếp bạn chạy đúng 15 giây vào hai nhóm.|Em đếm số mốc thời gian khác nhau thay cho số bạn.
''',
10: '''
Em chỉ đổi dấu so sánh mà quên đổi lượng từ.|Em chưa phân biệt phần chung với tất cả phần tử.|Em không biết giữ hay bỏ đầu mút có ngoặc vuông.
Em vẽ xong đường thẳng nhưng chưa biết tô phía nào.|Em lấy cả giao điểm ở ngoài miền chung.|Em mới thử một đỉnh rồi chọn ngay.
Em chỉ xét điều kiện trong căn, bỏ qua mẫu.|Em nhầm trục đối xứng với tọa độ đỉnh.|Em chưa biết đặt gốc ở đâu để dùng chiều cao cổng.
Em xét dấu như khi hệ số bậc hai dương.|Em không rõ có được cho tam thức bằng 0 hay không.|Em nhận cả nghiệm âm sau khi bình phương.
Em chọn dấu căn mà chưa xét góc nằm ở phần nào.|Em chưa ghép được cạnh a với góc xen giữa hai cạnh đã cho.|Em chưa biết làm gì khi chỉ có ba độ dài.
Em ghép hai vectơ chưa nối đuôi với đầu.|Em lấy tọa độ điểm đầu trừ điểm cuối.|Em chọn hai vectơ không cùng gốc B để kiểm tra góc B.
Em dùng nhầm vectơ chỉ phương làm pháp tuyến.|Em quên góc giữa hai đường thẳng được lấy đến 90°.|Em thay điểm vào rồi quên chia cho độ dài pháp tuyến.
Em đọc hệ số của x thành hoành độ tâm.|Em chưa biết tiếp xúc cho biết gì về bán kính.|Em tưởng bán kính cùng hướng với tiếp tuyến.
Em lấy luôn 25 làm độ dài trục lớn.|Em dùng hiệu như khi tìm tiêu điểm elip.|Em chưa đưa vế phải về 1 trước khi đọc mẫu số.
Em cho chữ số 0 đứng đầu số có ba chữ số.|Em chưa phân biệt đổi vai trò và đổi thứ tự ghi tên.|Em hiểu ít nhất một là đúng một.
Em bỏ dấu âm khi chọn một số lẻ thừa số −2.|Em chọn ba thừa số tự do vì đề hỏi x³.|Em chưa nhận ra các hệ số 1, 2, 4, 8 là lũy thừa.
Em không biết độ chính xác ảnh hưởng đến chữ số nào.|Em lẫn trung bình với số ở giữa.|Em tính xong phương sai rồi quên lấy căn.
Em coi hai cách đổi chỗ kết quả xúc xắc là một.|Em chưa biết có cần phân biệt thứ tự ba viên không.|Em gộp hai bạn lại rồi quên đổi vị trí trong cặp.
Em cho cả hai biểu thức trong căn bằng 0 được.|Em nhận ra đoạn đi lên nhưng chưa rõ phải tìm thêm những gì.|Em chưa thấy m là độ cao của đường thẳng ngang.
Em thay x với y lẫn nhau khi dùng tọa độ A.|Em nhầm hệ số của x với khoảng cách từ đỉnh tới tiêu điểm.|Em dùng cả đường kính làm khoảng cách đến trục.
''',
11: '''
Em chưa biết 180° ứng với bao nhiêu radian.|Em chọn căn dương dù góc nằm ở phần tư thứ hai.|Em quên xét hệ số bên ngoài sin khi tìm hai đầu.
Em mới tìm một góc có sin đúng giá trị.|Em lọc theo khoảng của x khi vẫn đang tìm 2x.|Em giải được cos x rồi chưa biết quay lại tìm x.
Em cộng công sai 20 lần để tính số hạng thứ 20.|Em chỉ tính số ghế hàng cuối.|Em chưa biết biểu diễn hai số hạng bằng cùng u₁ và d.
Em quên dấu âm thuộc cả cơ số khi nâng lũy thừa.|Em nhầm số hạng thứ sáu với tổng sáu số.|Em chưa rõ lần thả đầu có tính cả lượt đi lên không.
Em thay vô cực trực tiếp vào tử và mẫu.|Em thấy hai số cùng rất lớn nên cho hiệu bằng 0.|Em chưa biết chia cả tử và mẫu cho lũy thừa nào.
Em thấy 0 chia 0 rồi kết luận giới hạn bằng 0.|Em đưa x âm ra ngoài căn mà quên giá trị tuyệt đối.|Em chỉ thay 3 vào phân thức mà chưa xét giá trị m.
Em chưa đổi căn bậc sáu thành lũy thừa.|Em so số mũ theo cùng một chiều cho mọi cơ số.|Em cộng lãi cố định theo số tiền gốc mỗi năm.
Em lấy hiệu hai số bên trong log thay vì thương.|Em cho phép biểu thức trong log bằng 0.|Em quên thử lại điều kiện của từng log trước khi gộp.
Em chưa biết viết căn x dưới dạng lũy thừa.|Em nhầm tung độ tiếp điểm với hệ số góc.|Em dừng sau lần lấy đạo hàm đầu.
Em thay thời gian vào quãng đường khi đề hỏi vận tốc.|Em chưa biết dấu hiệu nào cho biết xe dừng.|Em nhầm số lượng tại một thời điểm với tốc độ tăng.
Em mới thấy một điểm chung của hai mặt phẳng.|Em chưa nhận ra đường trung bình trong một mặt bên.|Em suy ra độ dài thật chỉ từ hình vẽ nghiêng.
Em mới chứng minh vuông góc với một đường trong mặt phẳng.|Em chưa biết phải chiếu cạnh xuống đáy thế nào.|Em thay độ dài hai cạnh đáy vào chỗ diện tích.
Em cộng hai tỉ lệ rồi đếm hai lần các bạn giỏi cả hai.|Em mới xét người thứ nhất trúng khi cần đúng một người trúng.|Em tính nhánh trời mưa rồi bỏ quên nhánh còn lại.
Em lấy đầu trái làm số đại diện cho cả nhóm.|Em đọc tần số của nhóm thay cho số bạn đã cộng dồn.|Em nhầm nhóm đông nhất với giá trị mốt cần ước lượng.
Em lấy đạo hàm riêng tử và mẫu rồi chia.|Em quên nhân với đạo hàm của phần ở trong.|Em cho chính biểu thức trong ln bằng 0.
Em quên cơ số một nửa làm đổi chiều bất đẳng thức.|Em đổi chiều rồi quên điều kiện của log.|Em không nhận ra 4ˣ là bình phương của 2ˣ.
''',
12: '''
Em tìm nghiệm đạo hàm nhưng chưa biết xét dấu ở đâu.|Em thấy đồ thị đi lên mà quên đây là đồ thị đạo hàm.|Em chưa biết chuyển điều kiện đồng biến thành điều kiện về dấu.
Em lẫn hoành độ cực trị với giá trị cực trị.|Em chỉ thử các điểm ở trong đoạn.|Em không biết làm gì khi khoảng không có hai đầu mút để thế.
Em đổi chỗ phương trình đường đứng và đường ngang.|Em dừng sau khi tìm tiệm cận đứng.|Em chưa biết nhánh bên phải cho biết dấu hệ số nào.
Em nối hai nhánh qua điểm làm mẫu bằng 0.|Em chỉ bớt một lần x khỏi cạnh tấm bìa.|Em lấy ngay kết quả liên tục dù số sản phẩm phải nguyên.
Em trừ từng tọa độ rồi dùng luôn kết quả làm trung điểm.|Em chưa biết vuông góc cho phương trình nào về m.|Em chưa chọn được hai cạnh cùng gốc để tính diện tích.
Em tưởng tọa độ điểm chính là ba hệ số mặt phẳng.|Em quên lấy trị tuyệt đối ở tử.|Em chưa biết dùng cặp vectơ nào để thay hai mặt phẳng.
Em chưa tách được điểm đi qua với hướng của đường thẳng.|Em tính góc với pháp tuyến rồi dừng.|Em quên bù hằng số khi hoàn thành ba bình phương.
Em áp dụng công thức lũy thừa cho cả 1/x.|Em quên chia cho hệ số của x trong từng hàm.|Em thay điều kiện vào hàm ban đầu thay vì nguyên hàm.
Em thay hai cận vào hàm dưới dấu tích phân.|Em bỏ dấu giá trị tuyệt đối cho cả đoạn.|Em chưa biết từ vận tốc thay đổi tìm quãng đường ra sao.
Em chưa tìm hai điểm cắt để đặt cận.|Em quên bình phương bán kính mỗi lát cắt.|Em bình phương hiệu thay vì lấy hiệu hai bình phương.
Em đọc nhầm số bạn trong nhóm thành số phút.|Em coi mỗi khoảng có cùng số lần đo.|Em tưởng hai máy ổn định như nhau vì có cùng trung bình.
Em vẫn đếm đủ mười viên ở lần rút sau.|Em chỉ xét hàng lỗi ở xưởng sản xuất nhiều hơn.|Em lẫn tỉ lệ lỗi trong một xưởng với tỉ lệ hàng của xưởng đó trong số hàng lỗi.
''',
})

ENGLISH = '''
Em nhớ tên đồ vật nhưng quên màu.|Em nghe pen mà bỏ qua từ ngay trước nó.|Em xếp từ chỉ màu sau đồ vật như tiếng Việt.
Em nghe balls mà chưa biết mấy quả.|Em chỉ nhớ con vật, không nhớ số con.|Em quên so số ngón giơ lên với one.
Em tưởng she là một người mới.|Em lẫn tên bạn và tuổi của bạn ấy.|Em dùng he khi nói về mẹ.
Em chỉ nghe được tên con ếch.|Em nghe can rồi bỏ lỡ động tác của chim.|Em thêm đuôi vào động từ sau can.
Em nghe món đầu rồi quên món tiếp theo.|Em bỏ sót từ phủ định trước like.|Em biết milk nhưng chưa nói được câu trả lời đồng ý.
Em nhớ có bàn nhưng quên mèo ở phía nào.|Em nghe box mà chưa rõ bóng ở trong hay ở trên.|Em chưa biết dùng từ nào khi sách chạm mặt bàn.
Em chỉ nhớ hoạt động chơi bóng.|Em nhầm ngày đi bơi với ngày khác trong câu.|Em dùng từ chỉ giờ trước Friday.
Em nhớ áo ấm nhưng không biết trời thế nào.|Em lẫn từ tả thời tiết với tên đồ đội đầu.|Em chọn a trước umbrella theo thói quen.
Em nghe được số ghế nhưng quên phòng.|Em tưởng bed và bedroom đều là cái giường.|Em quên đổi động từ khi nghe two tables.
Em chưa biết con vật nào to hơn.|Em lẫn cao hơn với to hơn.|Em chưa nhận ra than báo hiệu so sánh.
Em nhầm số chỉ giờ với số đồ vật.|Em chưa biết half past là đã qua mấy phút.|Em dùng on trước giờ vì nhớ cách nói ngày.
Em làm theo từ cuối cùng nghe được.|Em đổi thứ tự hai việc.|Em nghe hướng đi nhưng quên số bước.
Em chưa nhận ra việc đang làm.|Em chỉ nghe một từ trong cụm chỉ việc đang viết.|Em dùng is với cả nhóm bạn.
Em bỏ qua điều thay đổi sau but.|Em thêm s sau khi đã có trợ động từ phủ định.|Em quên đổi động từ theo Ben.
Em mới tìm được một phía của tiệm bánh.|Em nhầm ở đối diện với ở bên cạnh.|Em chỉ nêu một địa điểm sau between.
Em chưa nhận ra thứ gì đã hết.|Em đếm water như đếm từng cái cốc.|Em chưa biết chọn từ chỉ lượng cho nhiều quả táo.
Em nhận ra hôm qua nhưng quên ai ở công viên.|Em nghe tên Lan mà quên dấu hiệu quá khứ.|Em chọn was cho cả nhóm We.
Em cộng số bánh với số đồ uống.|Em chọn cả hai món có chữ or ở giữa.|Em ghép mỗi bánh với đúng một đồ uống rồi dừng.
Em chỉ kể lại một trong hai việc đã làm.|Em vẫn chia buy ở quá khứ sau did not.|Em không để ý trợ động từ ở đầu câu hỏi.
Em chọn màu đầu tiên được nhắc tới.|Em nhầm lighter với nặng hơn.|Em so hai túi dù câu hỏi nói cả nhóm.
Em tưởng going luôn diễn tả di chuyển.|Em chỉ nghe địa điểm, quên ngày dự định đi.|Em chưa chọn được dạng của be đi với Lan.
Em bỏ qua not nên hiểu ngược nội quy.|Em xem lời khuyên như điều bắt buộc.|Em mới đọc must đã chọn đáp án.
Em nhớ màu nhưng câu hỏi có thể hỏi giá.|Em tưởng a bag và the bag là hai chiếc.|Em chọn chi tiết về màu cho câu hỏi về thời gian.
Em chỉ nghĩ được cách đi sang phải trước.|Em quên thứ tự các mũi tên sau khi nghe.|Em đếm trùng đường khi thay bước đầu.
Em nhớ twice nhưng không biết gắn với địa điểm nào.|Em nhầm khoảng thời gian và thời điểm bắt đầu.|Em đặt already và yet vào cùng một chỗ.
Em dùng câu đầy đủ sau because of.|Em lẫn điều kiện với việc sẽ xảy ra.|Em chưa thấy điều trái với dự đoán sau mặc dù.
Em chọn từ theo nghĩa mà chưa xét từ loại.|Em tưởng carefully mô tả người.|Em chưa biết cần loại từ gì sau his.
Em chỉ nhận ra protein.|Em lẫn hấp thụ với thải ra.|Em nhớ tên loại rác nhưng gắn nhầm màu thùng.
Em đảo vị trí hai người khi đọc before.|Em không nhớ món nào đã bị loại.|Em tin ngay vào nhãn Mixed.
Em gộp các khung giờ qua cả giờ nghỉ.|Em bỏ qua một đầu khi loại chỗ giữa.|Em lấy mã đứng trước to.
Em dùng một thì cho cả hai mốc.|Em chia quá khứ hai lần trong câu phủ định.|Em gán hai hoạt động cho cùng một tuần.
Em mới xét một điều kiện giảm giá.|Em đọc five như số tiền phạt.|Em thấy closed rồi tưởng cả tòa nhà đóng cửa.
Em không rõ therefore báo hiệu phần nào.|Em đặt mệnh đề sau despite.|Em không biết đội đã vượt qua được trở ngại chưa.
Em không tìm được nhóm chung để nối hai câu.|Em hiểu only theo cả hai chiều.|Em cộng cả hai nhóm mà quên phần trùng.
Em nghĩ paper tự làm hành động.|Em chỉ nghe động từ chính, bỏ mất were.|Em đảo năm xây và năm sửa.
Em giữ đúng A trước B nhưng bỏ sót chỗ cho C.|Em đảo thứ tự khi gặp followed by.|Em đếm lần chớp lúc bắt đầu như một lần gặp lại.
Em không biết where bổ sung cho nơi nào.|Em gắn who với nhầm người.|Em lẫn từ nối chỉ người và chỉ nơi gặp nhau.
Em nhầm mưa bắt đầu với việc kéo dài.|Em chỉ nhớ tiếng chuông.|Em dùng cùng một thì cho cả hai hành động.
Em tưởng up to loại cả số ở giới hạn.|Em lẫn trước hạn với sau hạn.|Em loại người chạm đúng ngưỡng.
Em quên ai là người nói ban đầu.|Em không biết he thay tên ai.|Em giữ nguyên will trong lời kể quá khứ.
Em chỉ học mỗi từ famous.|Em đoán giới từ sau interested theo tiếng Việt.|Em chưa nhớ giới từ đi cùng tính từ chỉ sự nổi tiếng.
Em loại tuyến cấm trước khi hiểu cách ghép.|Em đọc lướt qua only.|Em loại luôn các tuyến có chung một chặng.
Em dùng would cho cả hai vế.|Em tưởng chiếc xe trong giả định là có thật.|Em đọc lived như sự việc thật trong quá khứ.
Em thấy lowest rồi suy ra cả fastest.|Em không nhìn phần đứng sau although.|Em dùng liên từ cần một câu hoàn chỉnh trước cụm danh từ.
Em dùng to ngay sau avoided.|Em nghe decided và take nhưng bỏ từ ở giữa.|Em chọn dạng động từ chỉ theo chỗ trống.
Em dịch từng từ call và off.|Em nghe turn nhưng không rõ bật hay tắt.|Em tưởng called chỉ có nghĩa là gọi.
Em chưa thấy màu thẻ quyết định điều gì.|Em suy ngược điều đúng cho mọi vé.|Em không biết phải tìm ví dụ nào để bác bỏ.
Em cộng hai nhóm mà chưa dò số trùng.|Em đếm hai bạn chơi cả hai môn hai lần.|Em trừ phần chung ở cả hai nhóm.
Em giữ nguyên thứ tự sau Not only.|Em bỏ mất vị trí của have khi nghe never.|Em ghép nhầm when với no sooner.
Em chỉ nhìn phần quen thuộc trong từ.|Em bỏ qua un nên hiểu ngược nghĩa.|Em chọn tính từ để mô tả spoke.
Em hiểu lời ước là chuyện hiện tại dù có yesterday.|Em lẫn kết quả giả định với sự việc đã xảy ra.|Em không biết việc muốn thay đổi nằm ở thời điểm nào.
Em mở rộng miễn kiểm tra cho mọi người.|Em đảo ngược điều kiện có thẻ.|Em tự thêm nghĩa chỉ khi đề không nêu.
Em xem nhận xét được kể lại như sự thật đã kiểm tra.|Em giữ hai chủ ngữ khi đổi sang bị động.|Em quên dạng động từ sau is said.
Em chưa hình dung các ghế cách nhau.|Em tưởng immediately after chỉ cần ở phía sau.|Em đảo thứ tự hai người phải đứng liền nhau.
Em chưa nhận ra cấu trúc sau the first.|Em tưởng sách tự thực hiện hành động viết.|Em bỏ qua việc chủ ngữ tự làm hành động.
Em chỉ nhìn số người được phỏng vấn.|Em nghĩ hỏi khách xe buýt là đã hỏi cả người đi bộ.|Em không nghĩ đến nhóm không có cơ hội trả lời.
Em nhớ việc cần làm nhưng quên hạn.|Em chỉ nghe giờ, bỏ sót ngày.|Em nhầm ngày mở lại với ngày đóng cửa.
Em hiểu cannot have là cấm làm.|Em nghe might như lời khẳng định chắc chắn.|Em dùng dạng hiện tại để bác bỏ chuyện quá khứ.
Em lấy số ghế làm giới hạn người.|Em nghe nhầm hai số gần âm.|Em ghi số đầu và bỏ sót lời đính chính.
Em chọn cả hai người từ cùng nhóm.|Em chưa tách số người cần lấy ở từng phía.|Em loại cặp bị cấm nhiều lần.
Em bỏ mất ngoại lệ sau even when.|Em suy ra giá vé từ giờ mở cửa.|Em xem thiếu thông tin là thông tin sai.
Em đổi some thành all.|Em tưởng có vé luôn đủ để vào.|Em chưa phân biệt điều cần với điều đủ.
Em đổi người làm giữa hai hành động.|Em bỏ qua chủ thể của cụm mở đầu.|Em chọn chủ ngữ chỉ làm được việc thứ hai.
Em chỉ dịch riêng pose.|Em chưa nghe rõ động từ đi cùng study.|Em ghép progress với động từ theo tiếng Việt.
Em lẫn chiều thay đổi với mức thay đổi.|Em nhớ giá nhưng không rõ đó là điểm trừ hay điểm cộng.|Em đọc sharply như hướng tăng.
Em chỉ xét lần kiểm tra đầu.|Em tưởng lần tung trước quyết định lần sau.|Em chưa biết trường hợp nào đối với có ít nhất một mặt ngửa.
Em bỏ mất một tác động sau while.|Em nhớ nhận xét đầu nhưng bỏ qua giới hạn.|Em biến nhận xét dè dặt về một số người thành khẳng định chung.
Em chờ ý sau nevertheless cùng chiều với ý trước.|Em đảo nguyên nhân và kết quả.|Em không biết chọn từ nối khi kết quả trái dự đoán.
Em đọc Should you require như một lời khuyên.|Em không nhận ra if đã bị lược.|Em chia động từ theo he sau recommend that.
Em chọn lời đề nghị đầu tiên.|Em ghi địa điểm được nêu trước khi hai người thống nhất.|Em bỏ qua dấu hiệu đổi ý actually.
Em thấy còn hạn là cho rằng hỏng gì cũng được bảo hành.|Em lẫn ngày lập và ngày đến hạn.|Em ghép hai văn bản chỉ vì mã đơn nhìn gần giống.
Em chưa xác định nhóm đã được chọn sẵn.|Em không biết those eight quay lại nhóm nào.|Em dùng tổng số người dù đã có điều kiện.
'''

LOGIC = '''
Em dừng ở hai nhịp giống nhau.|Em không chắc hai hình đầu đã tạo thành một vòng.|Em đếm hai màu riêng rồi quên kiểm tra có đủ tám hạt.
Em không biết phần bị che là phần nào.|Em tưởng chỉ đếm một loại.|Em coi cả 5 quả đều đang ở ngoài.
Em cộng thêm cả khi đi ngược.|Em bắt đầu từ việc xảy ra trước.|Em chưa biết thử đáp số theo chiều nào.
Em chỉ ghép bánh với một đồ uống.|Em đếm luôn lá cờ không được dùng.|Em cộng số hàng với số cột.
Em trừ ba ô khỏi số hàng trước khi biết tổng số ô.|Em bớt một hàng mà quên viền phía đối diện.|Em chưa biết liên hệ số ô viền với số ô lõi.
Em quên mất một số chẵn ở giữa.|Em tính đảo chỗ là cách chọn mới.|Em không biết thử từng số theo điều kiện nào.
Em nhân đôi tiếp khi muốn quay về ban đầu.|Em lẫn một phần ba đã cho với phần còn lại.|Em lùi thêm khi phải đi ngược thao tác lùi.
Em cộng cả các cạnh bên trong.|Em tính cả hai cạnh bị ghép kín.|Em đếm cạnh để tính diện tích.
Em cứ thêm ba que cho mỗi tam giác.|Em chia luôn tổng số que cho ba.|Em bỏ bậc đầu khi cộng.
Em đếm cặp đảo thứ tự thêm lần nữa.|Em thử theo hàng chục trước.|Em ghép một bút với đúng một vở.
Em xét mọi điều kiện cùng lúc nên sót số.|Em chỉ thử số đầu tiên.|Em chưa biết thu hẹp danh sách từ đâu.
Em hoàn lại phần phân số trước phần cho thêm.|Em không biết thử lại lượng còn sau khi thêm.|Em nhầm phần đã cho và phần còn lại.
Em viết cả số bắt đầu bằng 0.|Em chưa trừ phần đã biết.|Em thử cả số tiền lẻ không thể ghép được.
Em chưa biết mỗi trang từ 1 đến 9 cần mấy chữ số.|Em quên tính một trong hai đầu.|Em dùng cùng một số chữ số cho mọi trang.
Em nghĩ biết số chẵn là chọn được ngay một thẻ.|Em xếp ngược người về trước.|Em lẫn tổng với từng số hạng.
Em tìm số bán rồi quên số còn.|Em dùng lại số sách ban đầu ở lượt sau.|Em không biết kiểm tra sau khi làm ngược.
Em đếm khối thay cho chỗ ghép.|Em chỉ bỏ lớp ngoài ở một chiều.|Em chỉ đếm ô trên một mặt rồi dừng.
Em đếm lại cả phần sân cũ.|Em ghép cả hai bạn cũ với nhau.|Em định tìm công thức dù có thể đếm ba hàng ô.
Em trả lại phần chia trước ba quả cuối.|Em trừ sách chuyển giữa các tổ khỏi tổng.|Em không biết phần trăm tính theo rổ lúc nào.
Em đổi hai loại tờ cùng lúc nên sót cách.|Em chưa hình dung tổng của ba số lẻ chẵn hay lẻ.|Em bỏ sót cách dùng 0 tờ một loại.
Em viết hai dãy bội không biết dừng ở đâu.|Em bỏ mất mốc khởi đầu.|Em coi hai dãy cùng xuất phát từ 0.
Em đưa ra ví dụ sai cả giả thiết.|Em quên kiểm tra số 0.|Em nghĩ số nguyên tố nào cũng lẻ.
Em chưa biết đọc số mũ của từng thừa số.|Em nhân ra nhưng không so phần hằng số.|Em chưa hiểu vì sao phải thêm 2 khi ghép thành tích.
Em dừng ở mức vẫn có thể thiếu một chiếc.|Em không biết ghép hai số theo cách nào.|Em chia đều rồi bỏ qua bạn còn dư.
Em chỉ xét phần mất đi.|Em chưa theo dõi màu thay đổi mỗi bước.|Em chưa nhìn ra phần bù để được 5.
Em cho rằng bình phương luôn dương.|Em xét một tích mà không so với tích kia.|Em quên điều kiện các số phải khác nhau.
Em tăng cả thời gian và tốc độ.|Em chưa biết phí có tăng đúng theo quãng đường không.|Em so tổng tiền dù số chai khác nhau.
Em coi trung bình là tổng.|Em tính cả bài chưa làm.|Em lấy trung bình hai nhóm dù số người khác nhau.
Em trừ phí chung ở mỗi món.|Em so hai gói ở hai mức dùng khác nhau.|Em chỉ tính tiền thuế.
Em không biết dấu của hiệu cho biết số nào lớn hơn.|Em bỏ sót giá trị ngay tại biên.|Em thấy x ở hai vế nên chưa biết giản lược.
Em tưởng biết tổng là tìm được cả hai số.|Em quên hàng chục có giá trị gấp mười.|Em dùng giá vé trong phương trình đếm số vé.
Em chưa đặt điều kiện trong căn.|Em chỉ xét biểu thức trong căn, quên dấu vế kia.|Em tin luôn kết quả sau khi bình phương.
Em chưa hình dung trường hợp bị loại.|Em nhầm phủ định với đúng một.|Em đếm thiếu một nhóm theo chữ số đầu.
Em chọn đỉnh dù ở ngoài miền.|Em chỉ trừ một đoạn x.|Em quên tính đối xứng của hai nghiệm.
Em đếm số hạng thay cho số bước.|Em luôn lấy 10% theo tháng đầu.|Em tính cả thời điểm bắt đầu thành một chu kỳ.
Em cộng xác suất khi cần cả hai việc.|Em quên một nhánh đối nhau.|Em chỉ xét trúng ở lần đầu.
Em quên so với hai đầu đoạn.|Em chỉ cắt một bên trên mỗi chiều.|Em chọn số sản phẩm không nguyên.
Em lấy cả nhóm ban đầu dù đã biết màu.|Em dùng ngay tỉ lệ trong xưởng A cho tổng thể.|Em đổi mẫu số giữa chừng khi đã biết điều kiện.
'''

# Each key is the suffix of a skill ID, including separately playable continuations.
SKILLS = '''
1 Em bị lẫn các chấm khi đổi từ 8 sang 16.
3 Em vẽ lẫn số quả mới với số đã có.
6 Em đếm lại từ 1 khi chỉ cần thêm 2.
9 Em chưa biết viên nào còn sau khi cho.
5 Em làm liền hai phép rồi quên số ở giữa.
8 Em thấy hai số mà chưa biết thêm hay bớt.
10 Em không chừa chỗ giữa hai bút.
11 Em chưa biết cần mấy nét để khép hình.
12 Em chỉ nhìn thấy một mặt của khối.
2 Em xét hàng đơn vị trước khi xếp số.
4 Em xếp 5 dưới hàng chục.
7 Em chưa nhìn ra các bó chục trong 40 và 30.
13 Em so hai đầu khi các dải chưa đặt sát nhau.
14 Em quên ghi đơn vị sau kết quả.
17 Em đo luôn, quên phần đoán trước.
18 Em đặt mép thước thay cho vạch đầu.
15 Em lẫn ngày xuất phát với ngày tiếp theo.
16 Em đặt nhầm số 3 ở bên trái.
19 Em xoay cả hai kim khi đổi giờ đúng.
20 Em lẫn thứ trong tuần với ngày trong tháng.
21 Em ghi giờ hẹn nhưng thiếu ngày.

1 Em đọc thiếu hàng chục trong 406.
2 Em chỉ nhìn chữ số 0 cuối cùng.
3 Em ngại lùi qua mốc 600.
4 Em đọc 7 thành bảy đơn vị khi tách 732.
5 Em chia hiệu cho số vạch thay vì số khoảng.
6 Em dừng khi thấy hai số cùng có 6 trăm.
7 Em xếp bốn số cùng lúc nên bỏ sót một số.
8 Em chưa biết làm sao để đoán gần đúng.
10 Em quên đổi mười đơn vị sang một chục.
16 Em chưa biết tách 6 để ghép với 9.
17 Em bớt 40 khỏi 16 chục mà không đổi.
12 Em nhầm 4 hàng với 4 chấm mỗi hàng.
18 Em vẽ cả nhóm vào một đĩa.
14 Em trả lời theo đôi khi cần đếm từng chiếc.
13 Em gọi số chia là thương.
15 Em nhớ bảng nhân nhưng chưa dùng để chia.
9 Em lẫn số đầu và kết quả phép trừ.
11 Em cộng trước khi tính 75 trừ 28.
19 Em vẽ Bình nhiều hơn Lan.
23 Em dời thước rồi đổi cả độ dài đoạn.
29 Em chưa biết 2 m bằng mấy chục dm.
36 Em chưa hình dung chiều rộng bàn dài mấy thước.
37 Em đếm đoạn ở chỗ gấp hai lần.
26 Em cho rằng đĩa cao hơn là bên nặng.
27 Em viết 16 khi nghe một trăm linh sáu.
28 Em đọc chữ l như số 1.
33 Em ghi số cân xong không nhớ đơn vị.
35 Em cộng các số khi chưa kiểm tra đơn vị.
30 Em tính hai mốc giờ là hai giờ.
31 Em đếm cả ngày sinh nhật khi tính thêm.
32 Em đếm tờ thay cho đọc tiền trên tờ.
34 Em đọc số 3 trên mặt đồng hồ là 3 phút.
20 Em chấm ba điểm rồi mới cố nối thẳng.
21 Em không nhận ra khe hở ở chỗ cuối.
22 Em dựng lon đứng nên khó thử lăn.
24 Em gấp lệch mép nên hai nửa khác nhau.
25 Em chọn mặt nhỏ làm đế nên hộp dễ đổ.
38 Em quên trả thẻ sau khi rút.

1 Em đọc liền 12 460 rồi quên tên từng hàng.
10 Em không biết mỗi hàng mới thêm mấy chấm.
11 Em lẫn số viên mỗi gói với số gói.
8 Em không biết kiểm tra phép cộng bằng phép trừ.
19 Em gấp hai lần nhưng các phần không đều.
19-suite Em tô một ô mà chưa chia đều cả thanh.
41 Em chưa rõ cần cộng những đoạn nào.
25 Em không hình dung hàng đầu có mấy ô.
32 Em ước lượng bằng cm khi cần mm.
4 Em lẫn IV với VI khi viết 14.
36 Em quên đọc mệnh giá từng tờ.
21 Em đặt chấm giữa bằng mắt rồi dừng.
44 Em không nhớ đã rút bao nhiêu lượt.

1 Em chỉ so các chữ số ở hàng triệu.
16 Em cố dùng đủ cả ba chữ cái ngay ở ý đầu.
28 Em đặt tâm thước lệch khỏi đỉnh.
35 Em cộng phút và giây như cùng đơn vị.
7 Em chỉ tính tiền sách của cả nhóm.
10 Em chưa thấy cách tìm thừa số 8 trong 24.
34 Em dùng hệ số đổi độ dài cho diện tích.
29 Em xoay ê ke khiến hai đường không song song.
42 Em bỏ một số 4 vì thấy trùng.
18 Em tô trước khi kiểm tra đủ tám phần.
23 Em chỉ nhân mẫu để được 8.
26 Em đếm số cốc trước khi biết lượng nước cần rót.

1 Em chưa biết so tiếp hai số cùng bắt đầu bằng 7.
5 Em nhân hết trước nên khó rút gọn.
11 Em chưa biết dấu phẩy dịch mấy hàng khi đổi sang mét.
17 Em lẫn đổ thêm với rót bớt.
32 Em quên đổi phần nửa héc-ta.
23 Em tưởng 50 cây là số cây của riêng một đội.
26 Em chưa biết chọn cạnh nào phải song song.
37 Em dùng cạnh nghiêng làm chiều cao trên đáy 8 m.
27 Em tính luôn hai đáy khi chỉ cần bốn mặt bên.
35 Em coi 30 phút là 0,3 giờ.
43 Em chỉ ghi số bạn thay cho tỉ lệ của môn.

1 Em lẫn dấu có bằng ở hai đầu khoảng.
6 Em chưa thấy cần nhân số hộp với số bút mỗi hộp.
12 Em dừng ở thừa số vẫn còn chia tiếp được.
19 Em đặt các số âm cách nhau không đều.
28 Em để dấu âm ở cả tử và mẫu.
38 Em tưởng số có nhiều chữ số thập phân hơn là lớn hơn.
46 Em lấy hai bán kính khác nhau.
53 Em chưa thử chồng hai nửa hình lên nhau.
59 Em chỉ thấy ba điểm, quên thứ tự đã cho.
67 Em lấy số lượt cả hai nhóm trừ số lần ngửa một nhóm.

1 Em không rõ một đơn vị trên trục chia thành mấy đoạn.
10 Em tưởng mọi số có căn đều là vô tỉ.
19 Em chia ngay cho ba đội dù tỉ lệ khác nhau.
24 Em nhìn chữ x giống dấu nhân.
37 Em chưa xác định được đỉnh đối diện BC.
45 Em chưa biết dùng compa để đặt đỉnh cuối ở đâu.
44 Em đo từ B rồi quên kiểm tra khoảng cách đến C.
32 Em nhầm cạnh bên với cạnh nằm trên đáy.
53 Em chưa chọn đúng tổng số để đổi sang phần trăm.

1 Em nhân thiếu một hạng tử khi viết diện tích.
7 Em quên tích chéo khi bình phương tổng.
10 Em bỏ mất điều kiện của mẫu đã rút gọn.
14 Em chưa nhận ra phần phải trả khi chưa dùng gì.
31 Em chưa biết dùng tổng ba góc cho tứ giác ra sao.
28 Em chưa thấy phần hình còn trống sau khi ghép.
43 Em tính tỉ số khi chưa xác định hai trung điểm.
43-suite Em nghĩ hai tam giác khác đáy thì khác chiều cao.
25 Em nhầm chiều cao của chóp với chiều cao mặt bên.
53 Em lấy lẫn số lượt xanh của hai nhóm.

10 Em chia hai vế cho một thừa số và mất nghiệm.
21 Em giữ nguyên chiều sau khi chia số âm.
1 Em áp dụng điều kiện căn bậc hai cho căn bậc ba.
6 Em tính lại từng điểm đối xứng nên dễ nhầm dấu.
17 Em dùng chu vi cho tổng hai cạnh kề.
30 Em chưa biết tạo tam giác vuông từ tam giác đều.
35 Em chỉ dùng mốc tổng hai bán kính.
40 Em chưa thấy đường kính trong tam giác vuông.
44 Em chia đôi đường cao để tìm tâm chung.
51 Em lấy góc ở đỉnh thay cho góc ở tâm.
24 Em lấy đường kính làm cạnh hình chữ nhật trải ra.
56 Em chưa biết ghi các thời gian xuất hiện nhiều lần.

1 Em vừa đảo vừa phủ định hai vế.
6 Em chọn điểm thử ngay trên đường biên.
78 Em trộn số vé và tiền vào cùng một tổng.
9 Em chưa biết dùng các cặp x đối nhau để kiểm tra.
21 Em bình phương khi chưa xét dấu.
26 Em chọn góc không nằm giữa hai lối đi.
31 Em trừ tọa độ theo thứ tự ngược.
41 Em không biết điểm nào ứng với tham số bằng 0.
48 Em chưa thấy hai cạnh đi theo hai trục vuông góc.
51 Em cứ thấy bình phương là nghĩ ngay tới đường tròn.
22 Em không xét xem đổi chỗ có tạo cách mới không.
72 Em bắt đầu ở bước giả sử, quên trường hợp đầu.
54 Em xóa số đo trùng nhau.
66 Em vẽ nhánh mà thiếu một lần tung.

1 Em dùng số đo độ trong phép tính theo radian.
5 Em không nhìn thấy hai số hạng trái dấu.
14 Em chưa tách được phần lượng giác khỏi hằng số.
18 Em đếm 12 lần thêm ghế cho 12 hàng.
25 Em so hiệu khi cần nhận ra công bội.
33 Em khử mẫu rồi thay x ngay tại điểm bị loại.
41 Em lấy số giờ làm số chu kỳ.
57 Em quên ngoặc khi thay t bằng t + h.
68 Em tìm một điểm rồi vẽ luôn giao tuyến.
87 Em đưa cả ba kích thước vào một hình chiếu.
128 Em lẫn đối xứng qua trục với đối xứng qua tâm.
140 Em chọn đường ít cạnh thay vì xét tổng trọng số.
91 Em chỉ kiểm tra một đường trong đáy.
117 Em dùng độ dài thay cho diện tích hai đáy.
97 Em chưa hình dung điểm A nằm phía trên H.
124 Em mới tách nhánh cho một máy.
120 Em dùng cột trung điểm để tìm vị trí trung vị.

1 Em bỏ hai đầu đoạn khi tìm giá trị lớn nhất.
53 Em tìm đỉnh rồi mới nhớ sản lượng có giới hạn.
55 Em chưa đổi mục tiêu năm thành từng tháng.
18 Em bỏ qua chặng dừng tại B.
23 Em chưa biết lấy pháp tuyến từ ba điểm thế nào.
28 Em dùng tham số khác nhau cho mỗi trục.
10 Em chưa biết lấy đạo hàm để tự kiểm tra nguyên hàm.
12 Em cố áp dụng công thức lũy thừa cho số mũ −1.
14 Em cộng cả phần vận tốc âm vào quãng đường.
36 Em trộn tần số hai máy trước khi so sánh.
40 Em chưa tách nguồn sản phẩm và tình trạng lỗi.
45 Em gộp các kết quả có cùng số mặt ngửa.
'''

OTHER = {
    'm1':'Em đọc số phần được lấy thành mẫu số.', 'm2':'Em quên kiểm tra các miếng có bằng nhau không.',
    'm3':'Em không rõ rào quanh sân cần đo gì.', 'm4':'Em bớt trước khi tìm tổng số quả.',
    'e1':'Em nghe stop rồi dừng ngay.', 'e2':'Em chưa thấy tên hộp đổi khi có nhiều hộp.',
    'e3':'Em trả lời tên nơi chốn cho câu hỏi về lúc nào.', 'e4':'Em lẫn thứ tự first và finally.',
    'year-lesson':'Em chia đôi ngay khi hai hộp chưa bằng nhau.',
    'method-diagram':'Em chưa biết đoạn nào ứng với lượng lớn hơn.', 'method-place':'Em nhìn chính hàng cần làm tròn.',
    'method-group':'Em chưa nghĩ đến tách 48 để ghép với 25.', 'method-reverse':'Em chia trước khi bỏ phần cộng thêm.',
    'method-table':'Em không biết bắt đầu từ chiều rộng nào.', 'method-pattern':'Em nhìn các số mà quên xét các khoảng tăng.',
    'method-unit':'Em nhảy từ giá bốn quyển sang giá sáu quyển.', 'method-common':'Em cộng số miếng dù kích thước khác nhau.',
    'method-measure':'Em vẫn lần theo mép cũ sau khi cắt.', 'method-data':'Em hiểu trung bình là ngày nào cũng vậy.',
    'method-algebra':'Em thay số sau khi rút gọn mà quên mẫu gốc.', 'method-calculus':'Em chọn điểm nằm ngoài đoạn.',
    'method-sample':'Em quên số bi đỏ cũng giảm sau khi rút.', 'method-coordinate':'Em lẫn tọa độ điểm với bước dịch chuyển.',
    'method-EN-METHOD':'Em thấy 20 ghế nên nghĩ được nhận 20 bạn.', 'method-VN-MATH-EXAMS':'Em chỉ xét hộp đã chuyển bi đi.',
    'method-INTL-EXAMS':'Em suy ra quy định từ số chỗ ngồi.'}
DEEP = '''Em lấy một phần ba số bi lúc đầu của B.
Em đo hình vẽ thay vì so các diện tích.
Em đi thẳng qua miệng khoét khi đo chu vi.
Em lẫn thứ trong tuần với con số ghi ngày.
Em bỏ quên thẻ 0 hoặc dùng lại một thẻ.
Em chưa hiểu các hình giống nhau có cùng cân nặng.
Em dừng ở 12 vé nhìn thấy trong hình.
Em nghĩ đứng trước thì phải đứng ngay cạnh.'''
WORKSHOPS = '''Em ghi số que khi cần số bó.|Em lấy vạch cuối làm độ dài.
Em chưa rõ số 0 trong 402 giữ hàng nào.|Em đếm tiếp sang ngày 31 tháng 4.
Em chưa tìm được hai mốc để so.|Em đảo IV và VI.
Em đọc thước từ đầu bên kia.|Em chưa biết so phân số bằng phần thiếu.
Em thấy chia mà kết quả lớn hơn nên nghĩ sai.|Em tưởng chân đường cao luôn nằm trên đoạn đáy.
Em chưa biết khi nào dừng thử các ước.|Em tưởng đường chéo luôn chia hình thành hai nửa gấp khít.
Em không biết tìm hạng đầu của thương.|Em cần tìm được trung điểm trước khi kẻ trung trực.
Em xét mẫu mà quên bản thân số chia phải khác 0.|Em viết tỉ số hai đoạn theo thứ tự ngược.
Em lấy góc chia cho 180° khi cần cả vòng.|Em chưa đối chiếu tổng ba nhóm với sĩ số.
Em dùng nhầm công thức của hypebol.|Em vẫn cho phép chọn lại chữ cái đầu.
Em tính ngay y khi đề hỏi độ dốc.|Em lẫn vị trí của Q₁ với giá trị ước lượng.
Em lẫn chiều dài đường đi và độ dời.|Em thay x bằng 0 rồi quên hằng số C.'''
AI = '''Em tưởng dùng điện tức là có AI.|Em chưa biết thử lại lệnh nào khi máy làm khác ý.|Em muốn nhận quà nên quên giữ kín địa chỉ.|Em vẽ được máy nhưng chưa nói khi nào cần người lớn.
Em tưởng mỗi bộ thẻ chỉ có một cách chia.|Em tin ngay nhãn máy gợi ý.|Em không biết nên nói rõ thêm chi tiết nào.|Em chưa biết thử thẻ khó xếp vào nhóm nào.
Em nghĩ nhãn sai cũng không ảnh hưởng gì.|Em tưởng nhiều người nói giống nhau thì đúng.|Em thấy phải dùng hết gợi ý mới được.|Em chưa biết ghi phần tự làm vào sổ tay.
Em nghĩ hỏi rõ là đủ để tin câu trả lời.|Em tính hai bản chép lại thành hai nguồn.|Em đổi tên nhưng quên bỏ địa chỉ.|Em viết lời khuyên mà chưa thử làm theo.
Em dùng luôn thẻ vừa học để thử.|Em chỉ đếm số ví dụ, quên nhóm bị thiếu.|Em chép được nhưng chưa tự giải thích được.|Em chưa giữ lại thẻ mới để thử cách phân loại.
Em tưởng mọi chương trình đều tự học.|Em thấy câu văn trôi chảy nên tin ngay.|Em không biết có thể sửa thỏa thuận đã lập.|Em vẽ đầu vào và kết quả nhưng thiếu bước kiểm tra.
Em không thấy lỗi ảnh nên tưởng ảnh thật.|Em nghĩ nội dung xuất hiện nhiều là đáng tin.|Em suy từ vài phiếu ra cả trường.|Em chưa phân biệt bản tin với bằng chứng kèm theo.
Em mặc định phải dùng AI trong mọi bài.|Em thấy hai hệ thống bằng điểm nên nghĩ tốt ngang nhau.|Em tưởng người dùng luôn có lỗi khi bị mắc.|Em chưa ghi lại món đồ bị phân loại sai.
Em nghĩ bỏ tên là hết thiên lệch.|Em tưởng ghi nguồn là được dùng trong mọi bài.|Em suy cả nghề từ một công việc nhỏ.|Em chưa biết ghi rủi ro cho người bị ảnh hưởng.
Em dùng kết quả cũ cho hoàn cảnh mới.|Em để chính công cụ tự xác nhận câu trả lời.|Em nản sau một lần thử khó.|Em chưa biết chọn bằng chứng cho kết luận.
Em coi một lần làm nhanh hơn là đủ.|Em không tính công sức khi công cụ miễn phí.|Em ngại đổi ý sau khi nghe phản biện.|Em mới thử sản phẩm trong tình huống dễ nhất.
Em chưa tách phần mình làm khỏi phần công cụ tạo.|Em ngại thay kế hoạch khi hoàn cảnh đổi.|Em nghĩ công cụ sẽ chịu trách nhiệm thay mình.|Em chưa chỉ ra bằng chứng cho từng kỹ năng trong hồ sơ.'''

# Grade, issue found in the old edition and change to inspect on a repeat visit.
EXAMPLES = [
 ('G01T01-0','Đề hỏi số kẹo nhưng thiếu vật để chỉ tay đếm. Đã đặt bảy viên ngay bên câu hỏi và chỉ cách đếm mỗi viên đúng một lần.'),
 ('G02T13-1','Bốn hình và số táo thật dễ bị hiểu là một. Câu hỏi nay ghi rõ cần đếm táo thật, gợi ý nhắc đếm cách hai.'),
 ('G03T09-0','Có hai việc trong bài ô vuông. Đã tách câu hỏi hình nào lớn hơn và lớn hơn bao nhiêu cm².'),
 ('M06-2','Rót 6 lít khiến một thùng giảm và thùng kia tăng. Đã nêu cả hai thay đổi trước khi tính độ chênh 12 lít.'),
 ('G05T01-1','Cách viết hỗn số có thể bị đọc thành hai phép tính rời. Đã thêm ngoặc cho (1 + 2/3) và đọc thành lời.'),
 ('G06T04-2','Tách rõ số phần quà và số đồ trong mỗi phần. Đã nêu vì sao cần ước chung trước khi chia 24 bút và 36 quyển vở.'),
 ('G07T05-2','Thiếu giả thiết về năng suất khiến tỉ lệ nghịch khó hiểu. Đã ghi mỗi máy cày được cùng diện tích mỗi ngày.'),
 ('G08T04-0','Chữ viết tắt ĐKXĐ xuất hiện trước lời giải thích. Đã viết đầy đủ và chỉ cách loại các giá trị làm mẫu gốc bằng 0.'),
 ('G09T03-0','Hai ý có điều kiện khác nhau. Đã báo rõ đây là hai ý độc lập để tránh mang x ≥ 2 sang ý dùng x < 2.'),
 ('EN10T02-1','Bài nghe về mẫu khảo sát cần một câu hỏi để tự xét. Đã hướng người học tìm nhóm bị bỏ sót khi chỉ hỏi khách xe buýt.'),
 ('G11T14-1','Đã bổ sung đơn vị giây và số người từng khoảng, rồi chỉ cách cộng dồn để xác định nhóm chứa trung vị.'),
 ('G12T12-2','Đã đưa đủ sản lượng và tỉ lệ lỗi của hai xưởng vào cùng câu. Gợi ý yêu cầu chỉ xét những sản phẩm đã biết là lỗi.'),
]


def require(ok, message):
    if not ok:
        raise ValueError(message)


WORKSHOP_PAIRS = [(10,11),(3,11),(1,11),(4,17),(5,9),(3,10),
                  (6,9),(4,11),(10,13),(9,10),(9,14),(5,8)]
LOGIC_TOPICS = [f'LOG-{g}-{t}' for g, count in enumerate([2,2,2,7,7,6,2,2,2,2,2,2], 1) for t in range(count)]


def concerns():
    entries = OTHER.copy()

    def add(prefix, line, size):
        parts = line.split('|')
        require(len(parts) == size, prefix)
        for i, text in enumerate(parts):
            entries[f'{prefix}-{i}'] = text

    for grade, notes in MATH.items():
        for num, line in enumerate(notes.strip().splitlines(), 1):
            prefix = f'M{num:02d}' if grade == 4 else f'G{grade:02d}T{num:02d}'
            add(prefix, line, 3)
    for i, line in enumerate(ENGLISH.strip().splitlines()):
        add(f'EN{i//6+1:02d}T{i%6+1:02d}', line, 3)
    for key, line in zip(LOGIC_TOPICS, LOGIC.strip().splitlines(), strict=True):
        add(key, line, 3)
        entries['method-'+key] = entries[key+'-0']
    for grade, notes in enumerate(SKILLS.strip().split('\n\n'), 1):
        for line in notes.splitlines():
            suffix, text = line.split(' ', 1)
            entries[f'skill-{grade}-{suffix}'] = text
    for grade, line in enumerate(AI.splitlines(), 1):
        add(f'AI-{grade}', line, 4)
    for i, line in enumerate(DEEP.splitlines(), 1):
        entries[f'deep-{i}'] = line
    for g, (pair, line) in enumerate(zip(WORKSHOP_PAIRS,
                                         WORKSHOPS.splitlines(), strict=True), 1):
        for n, text in zip(pair, line.split('|'), strict=True):
            key = f'M{n:02d}' if g == 4 else f'G{g:02d}T{n:02d}'
            entries[key+'-workshop'] = text
    return entries


def read(path):
    return json.loads(path.read_text('utf8'))


def paired(folder, before):
    require(read(folder/'completed.json') == dict(first=1, last=12, before=before,
                                                  profiles=['Mai', 'Nam']), f'Lượt đọc chưa đủ {folder}')
    require(read(folder/'errors.json') == [], f'Lỗi trình duyệt {folder}')
    result = {}
    for reader, limit in [('Mai',844), ('Nam',900)]:
        rows = {}
        for g, size in enumerate([89,112,87,164,105,100,80,84,83,91,97,80], 1):
            prefixes = ['', 'AI-'] + (['Deep-'] if g == 4 else [])
            group = [row for prefix in prefixes for row in read(folder/f'{prefix}{reader}-{g}.json')]
            require(len(group) == size, f'Lớp {g} thiếu mục')
            for r in group:
                key = r['key']
                require(key not in rows and r['grade'] == g and r['body'] and r['example'], key)
                if not before:
                    require(r['start'] and r['hint'] and r['pages'] >= 3 and r['overflow'] <= 2, key)
                    require(not r.get('repeated') and not r.get('duplicateAudioId'), key)
                    if r['kind'] in ('ai','project'):
                        require(r['task'].splitlines()[:2] == [r['start'],r['hint']] and r['question'], key)
                    elif r['kind'] == 'deep':
                        require(r['worked'].startswith(r['start']) and r['trap'].startswith(r['hint']), key)
                    else:
                        require(r['worked'] and r['pages'] >= 5 and 0 < r['maxHeight'] <= limit, key)
                rows[key] = r
        require(Counter(r['kind'] for r in rows.values()) == EXPECTED, f'Sai danh mục {reader}')
        if not before:
            for field in ('hint','question','example'):
                require(len({r[field] for r in rows.values() if r['kind']=='project'})==12, f'Trùng nội dung dự án {field}')
            require(sum(bool(r.get('direct')) for r in rows.values()) == 739, 'Thiếu đường dẫn phụ')
            require(len({r['hint'] for r in rows.values() if 'maxHeight' in r and r['kind']!='method'}) == 1061,
                    'Trùng gợi ý hoặc thiếu bài chính')
        result[reader] = rows
    comparable = lambda x: {k:v for k,v in x.items() if k not in ('height','maxHeight','y','overflow')}
    for key, row in result['Mai'].items():
        require(comparable(row) == comparable(result['Nam'][key]), f'Hai bạn gặp hai nội dung khác nhau ở {key}')
    return result


def cell(value):
    raw = html.escape(' '.join(str(value).split()), quote=False)
    return re.sub(r'([\\`*_\[\]~])', r'\\\1', raw).replace('|','&#124;')


def changed(a,b):
    return any(a.get(k) != b.get(k) for k in ('title','body','example','trap','sample','task','sections','method','question'))


# Nam wants to test an idea before reading the demonstration. Each prompt
# describes the next obstacle, even when the first cue is enough for Mai.
NAM_MATH = '''
Em vừa đếm tới đâu rồi?|Hết chấm xanh thì đọc số nào tiếp?|Em dùng ngón tay đếm từng nhóm thế nào?
Có cần đếm lại cả hai bên không?|Miệng dấu mở về bên nào?|Làm sao nhớ số nào đã xếp?
Em có cần đếm lại sáu ngón không?|Bắt đầu từ số lớn có được không?|Vẽ thế nào để thấy cả hai lần chim đến?
Em vẽ mấy chấm trước?|Lấy hết tám cái thì viết gì?|Khi nào em làm phép cộng?
Từ ô tô đến quả bóng có món gì?|Làm sao thử hộp có đứng vững?|Xoay giấy rồi có cần đo lại không?
Mở bó ra đếm lại có cần không?|Em đọc các số quanh 18 được không?|Bớt chín que có tháo bó không?
Lấy mấy từ 5 để đủ chục?|Thêm mấy vào 9 trước?|Em đặt nhãn mới bên cạnh nhãn cũ rồi đếm chung được không?
Từ 13 xuống 10 đã bớt mấy?|Em tách 7 ra sao?|Có thể về 10 quả trước không?
Chữ số nào cho biết số bó?|Có cần so cả hai hàng ngay không?|Nếu có hai số cùng nhiều chục thì sao?
Viết 25 dưới 34 thế nào?|Em bắt đầu ở chữ số 8 hay chữ số 6?|Trong 35 bạn đã có 12 bạn nữ chưa?
Em đặt hai bút sát vào đâu?|Em đếm vạch hay khoảng trống?|Khi nào nối hai sợi, khi nào so hai đầu?
Từ thứ Năm, em đi tới hay lùi lại?|Kim nào chỉ 8 giờ?|Khi vừa ngồi vẽ đã tính một giờ chưa?

Sao ở giữa 306 lại có số 0?|Có thể khoanh hàng khác nhau đầu tiên không?|Đi lùi qua 500 thì hàng trăm đổi thế nào?
Viết số nào và nhớ số nào?|Chục mới chuyển sang đâu?|Đổi thứ tự hai số nào dễ cộng hơn?
Mượn một chục thì được mấy đơn vị?|Không có chục thì đổi từ hàng nào?|Đoạn nào vẽ ngắn hơn 62 lít?
Em vẽ mấy đĩa trước?|Quên bảng nhân thì đếm từng đôi được không?|Mỗi bạn có bao nhiêu chiếc?
Cứ hai nhóm 5 thì được bao nhiêu?|Mỗi lọ đếm thêm mấy?|Nhân hay bớt 12 trước?
Chia lần lượt để hai rổ đều nhau được không?|Phép nhân nào giúp em kiểm tra?|Chia vở thành mấy phần bằng nhau?
Đếm tới 35 thì làm sao nhớ số lần?|Mấy bông mới được một bó?|Số 5 cho biết điều gì về mỗi hộp?
Biết tổng và một phần thì sao?|Có phải ô trống lúc nào cũng ở đầu phép trừ?|Đặt dấu dưới phép cần làm trước được không?
Đổi riêng 2 m trước được không?|Đi từ A đến D qua đoạn nào?|Đơn vị nào hợp với vật ngắn?
Hai túi đã cùng đơn vị chưa?|Bình lúc đầu có nước chưa và nước sẽ chuyển từ đâu sang đâu?|Em gộp hai buổi thế nào?
Từ số 12 đến số 6 có bao nhiêu khoảng 5 phút?|Tuần sau cách đúng mấy ngày?|Tìm tiền cả hai món ở bước nào?
Em lần từ A qua điểm nào?|Đếm đến Q đã hết vòng chưa?|Lon và bi đều lăn, phân biệt thế nào?
Ghi mỗi loại quả vào đâu?|Đếm mỗi hình thêm mấy quả?|Cần so số của cả ba lớp chứ?
Có thể gặp viên xanh trong hộp không?|Muốn biết có ra 7 được thì nhìn đâu?|Sau khi trả lại thẻ còn những màu nào?

Tách nhóm nghìn đầu tiên ra sao?|Số có ít chữ số hơn đứng đâu?|Làm tròn đến trăm thì nhìn sang đâu?
Em nhớ 8 nhân 5, dùng được không?|Số 42 đặt ở đâu trong phép chia?|Mỗi nhóm của Mai có mấy bông?
Em ghi số nhớ ở đâu?|Chỗ có 0 có cộng số nhớ không?|So tích với kết quả nhẩm nào?
Bội nào của 4 gần 29 mà không vượt quá 29?|Hàng chục không chia đủ thì viết gì?|Thêm một bạn thì có cần thêm một xe?
Có ngoặc thì đổi thứ tự thế nào?|Ở mỗi ý, ô trống gọi là gì?|Có đổi chỗ 9 và 5 được không?
Muốn cộng hai thùng thì còn thiếu số nào?|Tìm tiền một quyển thế nào?|Bốn hộp cho biết mấy bánh mỗi hộp?
Cần đếm miếng bánh trước hay sau khi ăn?|Chia cho 3 rồi lấy mấy phần?|Có cần trừ số sách cho mượn không?
Đi đến cạnh thứ ba có quay lại điểm đầu chưa?|Cạnh dài xuất hiện mấy lần?|Tìm cạnh từ chu vi dùng phép tính nào?
Một ô ứng với bao nhiêu cm²?|Em vẽ mỗi hàng mấy ô?|Cùng là 16, ghi hai đơn vị nào?
Đổi 3 cm xong có cộng 4 mm không?|Em ghi 50 g lẻ vào đâu?|Mốc ban đầu là mấy độ?
Kim phút đi qua một số là bao nhiêu phút?|Từ 8 giờ 45 tới 9 giờ còn mấy phút?|Đổi vị trí I và V có đổi số không?
Có mấy tờ hai mươi nghìn?|Dùng tờ năm mươi nghìn thì thiếu bao nhiêu?|Cần tính tiền mấy quyển trước?
Em đặt góc ê ke trùng vào đâu?|Đo từ A đến điểm giữa mấy cm?|Một đường kính gồm mấy bán kính?
Em phải cộng số sách của những lớp nào?|Lấy tổng nào đối chiếu với tám lượt?|Rút xong có thả lại bóng không?

Một túi chưa đầy có tính vào cả hai ý không?|Em đổi dây ban đầu về đơn vị nào?|Có cách nào thử 647 mà chưa phải trừ chính xác không?
Em tách nhóm từ bên nào?|Hai lần làm tròn có cùng nhìn một chữ số không?|Em kiểm tra khoảng cách giữa hai cặp thế nào?
Em khoanh phép trừ nào trước?|Thay m và n ở chỗ nào?|Có thể tách một lần 47 ra ngoài không?
Dùng góc vuông làm mốc thế nào?|Có cách loại một trong hai số trên thước không?|Hai góc nhỏ ghép lại bằng mấy độ?
Ba tấn đã bao gồm 45 kg lẻ chưa?|Thế kỉ đầu kết thúc vào năm nào?|Đổi tấn và tạ rồi mới trừ đúng không?
Em đổi từ hàng nào khi liền ba số 0?|Bớt 16 thì hai ngăn thay đổi thế nào?|Thùng nhận dầu cũng thay đổi bao nhiêu?
Em nhân với 5 hay 20 trước?|Viết 250 và 40 dưới dạng tích ra sao?|Em đang tính số ghế hay tiền vé?
Em dùng phép nhân nào để thử thương?|Chia gọn cả hai số cùng lúc được không?|Số dư tính bằng hộp hay thùng?
Trước khi chia đều cần có số nào?|Biết trung bình 8 có suy ra tổng điểm được không?|Làm sao đổi trung bình 25 thành tổng?
Muốn biết tiền một quyển thì chia cho mấy?|Sáu thùng có bao nhiêu cam trước khi bán?|Mua đủ tám hộp thì cần mấy lốc?
Em vẽ một hàng có mấy ô cm²?|Tổng hai cạnh có phải là 84 m không?|Đổi số đo nào trước khi tính số viên?
Em đi theo cạnh kề hay cạnh đối?|Hai đường có chung đường mốc nào?|Độ dài khác nhau có cản trở song song không?
Có mấy cặp cạnh bằng nhau?|Còn phải đo đường ghép ở giữa không?|Mỗi khối mất mấy mặt nhìn thấy?
Em cần đọc tên cạnh hai số nào?|Muốn chia đều thì có mấy bạn?|Có thể thử nhân đôi số của Chi không?
Mẫu có đổi sau khi ăn bánh không?|Tổng số bút có tính cả hai màu không?|So tử với mẫu có đủ không?
Em được tự chọn số để nhân không?|Có thể chia cả hai số một lần không?|Số nào biến 5 thành 20?
Khi tử bằng nhau thì phần nào lớn hơn?|Số nào chia hết cho cả 4 và 6?|Có thể dùng 1 làm mốc thay vì quy đồng không?
Vì sao số phần chia ban đầu không đổi?|Nửa chiếc bánh là bao nhiêu phần tám?|Gộp hai ngày rồi làm gì để tìm phần chưa đọc?
Có thể rút gọn trước khi nhân không?|Tìm một phần của 32 bạn bằng cách nào?|Cần biết số còn lại sau lần đầu không?
Phân số đứng sau dấu chia đổi thế nào?|Em viết số 3 với mẫu số nào?|Một cốc chiếm mấy phần tám lít?
Ngày hai tính trên số gạo ban đầu hay còn lại?|Mỗi đại lượng cần đổi theo mốc nào?|Em cộng những lượng nào để kiểm tra về 45 tấn?
Tổng lượt chẵn và lẻ phải bằng mấy?|Em đối chiếu từng màu với dữ kiện nào?|Sau bốn lượt, hai mặt xu còn nguyên không?

Có cách tìm mẫu số chung gọn hơn không?|Một và hai phần ba là mấy phần ba?|Em có phải chia cho 3 trước không?
Chữ số 0 sau dấu phẩy giữ hàng nào?|Bảy phần trăm cần viết bao nhiêu chữ số sau dấu phẩy?|Một mét có bao nhiêu xăng-ti-mét?
Thêm số 0 vào 4,4 có đổi giá trị không?|Có quay lại số 6,475 khi làm ý hai không?|Viết hai đầu mút đến hàng phần trăm giúp được gì?
Em phải đặt 12 như thế nào so với 4,75?|Hai số trừ nào ghép được với nhau?|Em tìm tổng lượng rót ra trước được không?
Tích cần mấy chữ số sau dấu phẩy?|Nhân số bị chia và số chia cùng bao nhiêu?|Cần bớt 1,4 ở bước nào?
Một héc-ta có mấy mét vuông?|Một mét khối chứa mấy lít?|Hai khu đủ chứa cả 5 m² lẻ không?
Đếm số phần của hai tổ thế nào?|Tính phần chênh từ sơ đồ tuổi ra sao?|Khi nào cần ngừng thử các cặp?
Mỗi phần trăm tính theo cả lớp nào?|Sau giảm, 240 nghìn là mấy phần trăm giá cũ?|Đổ thêm nước thì lượng muối còn mấy gam?
Em kéo dài cạnh nào để hạ vuông góc?|Muốn tìm chiều cao thì cần gấp đôi đại lượng nào?|Hai tam giác có chung yếu tố nào?
Phải cộng hai đáy hay lấy trung bình hai đáy?|Tìm tổng hai đáy rồi trừ đi gì?|Tổng hai đáy thực tế tăng bao nhiêu?
Có cần đổi 5 cm thành đường kính không?|Đường kính 8 cm cho bán kính nào?|Tìm diện tích vành khăn bằng hiệu hai phần nào?
Hộp không nắp còn mấy mặt phải làm?|Biết diện tích đáy thì tìm chiều cao thế nào?|Hai khối dính nhau che mấy mặt vuông?
Thời gian chạy có bao gồm lúc nghỉ không?|Hai xe đi thêm một giờ thì gần nhau bao nhiêu?|Vì sao cần chia đôi chênh lệch hai vận tốc?
Mỗi hình phải đếm thêm bao nhiêu?|Tổng số lần quay đặt ở đâu?|Bảy lần ngửa có làm thay đổi đồng xu không?

Dấu lớn hơn có lấy mốc 2 không?|Vì sao đếm số hạng lại phải cộng 1?|Phần giao đang được đếm mấy lần?
Em phải viết bao nhiêu thừa số 3?|Giữa ngoặc vuông và ngoặc tròn làm cái nào trước?|Không âm có tính số 0 không?
Chữ a là một số hay một chữ số?|Cần thử những số nguyên tố nào với 53?|Em biết đã tách đủ 72 bằng cách nào?
Khi nào lấy số mũ nhỏ hơn?|Bội cần chứa đủ những thừa số nào?|Có thể thử xem mỗi phần được mấy bút, mấy vở không?
Số âm nào gần 0 nhất?|Hai điểm nào cùng cách 0 chín đơn vị?|Có tính −3 và 3 không?
Cộng 4 nghĩa là di chuyển mấy đơn vị?|Muốn bỏ trừ 5 thì làm gì với hai vế?|Có thể xét dấu trước khi nhân không?
Em chuyển dấu trừ ở mẫu sang đâu?|Có thể đổi cả hai lần về phần mười mét không?|Bắt đầu ở kết quả 0 thì đảo phép nào?
Số nào có giá trị tuyệt đối lớn hơn?|Giảm 25% là bớt bao nhiêu tiền?|Có thể coi giá cũ là 100 phần không?
Công thức nào cần chiều cao vuông góc?|Hai cạnh mới thay thế những đoạn cũ nào?|Từ 28 cm, em tìm tổng dài và rộng ra sao?
Gấp theo đường nào để hai cạnh đối trùng nhau?|Đỉnh tam giác đi đâu khi quay nửa vòng?|Em cần kiểm tra cả phép gấp lẫn phép quay chứ?
Em đọc tên tia từ điểm nào?|Vẽ A, C, B theo thứ tự nào?|Đi từ điểm 3 đến giữa đoạn cần thêm mấy đơn vị?
So với hai góc mốc nào?|Ở góc nhọn có thể bỏ số nào trên thước?|Biết một góc thì trừ khỏi bao nhiêu độ?
Từ nào chưa cho phép ghi một con số?|Mỗi ký hiệu là mấy quyển sách?|Em lấy 30 trừ đi hai số nào?
Em cần liệt kê những mặt nào chia hết cho 3?|Gộp hai nhóm có phải gộp luôn số lượt tung không?|Thêm một lượt đỏ thì mẫu số đổi thế nào?

Có thể đổi số thập phân về cùng mẫu không?|Muốn x đứng riêng thì cộng mấy phần vào hai vế?|Phép chia ở cuối thực hiện lúc nào?
Hai bình phương nào kẹp được 10?|Căn của số chính phương thuộc nhóm nào?|Bình phương hai số có giữ chiều so sánh không?
Hiệu trong dấu giá trị tuyệt đối có âm không?|Biểu thức trong hai vạch có thể nhận mấy giá trị?|Độ chính xác 0,005 bằng một nửa của số nào?
Em nhân cả ngoặc với số nào?|Tổng ba mẫu giúp tìm tỉ số chung thế nào?|Gọi tỉ số chung là k thì tích chứa k hay k²?
Lấy y chia x có giữ dấu âm không?|Ít người hơn mà cùng việc thì thời gian tăng hay giảm?|Số máy nhân số ngày cho biết điều gì?
Những hạng nào triệt tiêu nhau?|Em nhân trở lại để kiểm tra được không?|Thay 2 vào thì cần được bao nhiêu?
Góc kề và đối có cùng cách tính không?|Cộng hai góc được bao nhiêu thì kết luận song song?|Em nên tìm góc đồng vị hay góc bù trước?
Góc ngoài và góc C cộng lại bằng mấy độ?|Có cặp góc nào bằng nhau ở O?|Hai tam giác vuông có cạnh nào chung?
Phần còn lại sau khi bớt góc A chia cho mấy?|Đoạn nào dài gấp đôi đoạn kia?|Hai đường phân giác cho những cặp khoảng cách nào?
Đối diện BC là góc nào?|AM ngắn hơn AC thì hai cạnh huyền thay đổi ra sao?|Nếu hai cạnh ngắn ghép lại vẫn thiếu thì sao?
Em đặt đáy 4 × 3 ở đâu?|Tính diện tích đáy từ hai cạnh nào?|Có phải cộng giấy của cả hai đáy không?
Những bạn nào không có cơ hội được hỏi?|Mỗi nhóm chia cho tổng nào?|Từ thứ Hai tới thứ Tư, có ngày nào đảo chiều không?
Em so từng điều với những mặt nào?|Có bao nhiêu bội của 3 không quá 10?|Những màu nào được tính là không đỏ?

Nhân x cùng cơ số thì làm gì với số mũ?|Dấu trừ trước Q tác động đến mấy hạng tử?|Hạng tử cuối chia cho chính nó được bao nhiêu?
Hai biểu thức đóng vai a và b là gì?|Em dùng công thức tổng hay hiệu cho mỗi ý?|Số nào lập phương được 8x³?
Đưa 2x ra rồi còn hiệu gì?|Hai số có tích 6 phải có tổng bao nhiêu?|Tách −2 ở nhóm cuối giúp thấy gì?
Mẫu ban đầu bằng 0 tại những điểm nào?|Có thể tách x² − 1 thành tích nào?|Số chia có được bằng 0 không?
Cộng 7 vào hai vế rồi làm gì?|Nhân hai vế với số nào hết cả hai mẫu?|Nếu hai vế chỉ còn số thì so sánh thế nào?
Gọi số bé là x thì số lớn viết sao?|Ba mươi phút là bao nhiêu giờ?|Có thể tìm nửa chu vi trước không?
Tọa độ nào thay vào x để kiểm tra A?|Gặp trục đứng thì đặt x hay y bằng 0?|Vì sao hai vế chứa x lại bằng nhau?
Tổng các góc của hai tam giác bằng bao nhiêu?|Hai góc nào kề cùng đáy?|Điểm M có vai trò gì trên cả hai đường chéo?
Sau khi có BC thì AM bằng phần nào?|Mỗi nửa đường chéo dài mấy cm?|Có thể coi đường chéo như cạnh huyền không?
Muốn tìm cạnh góc vuông phải cộng hay trừ bình phương?|Thử bình phương cạnh 15 trước được không?|Góc vuông trong hình chiếc thang nằm ở đâu?
Em cần dùng AD/DB hay AD/AB?|Có đủ dấu hiệu đường trung bình chưa?|BD đi cùng AB hay AC?
Hai tam giác còn có góc chung nào?|Hai đoạn trên cạnh huyền liên hệ với AH thế nào?|Bóng của cọc ứng với đoạn nào ở vật kia?
Một mặt bên dùng đáy và chiều cao nào?|Có thể dùng trung đoạn để suy ra chiều cao đứng không?|Nửa cạnh đáy và chiều cao đứng tạo ra tam giác nào?
Hai câu hỏi cần hai loại biểu đồ khác nhau không?|Có phải đếm từng viên thay vì đếm theo màu?|Kết quả hai nhóm có nhất thiết cùng 40% không?

Giá trị nào làm mẫu bằng 0?|Nếu đúng dòng đầu mà sai dòng sau thì sao?|Hệ số của y cho phép khử thế nào?
Cộng cùng 5 có đổi chiều vừa tìm không?|Đến phép tính nào em phải đảo chiều?|Tiền còn lại cho vở là bao nhiêu?
Có cần dùng x bé hơn 2 cho cả bài không?|Em tách 12 thành tích có bình phương nào?|Em nhân thêm gì để dưới mẫu thành hiệu hai bình phương?
Số âm nào lập phương bằng −8?|Đưa hệ số 2 vào căn bậc ba thế nào?|Lập phương số âm có giữ dấu không?
Tại x và −x thì hai tung độ có giống nhau không?|Chọn cặp hoành độ nào để tính ít lần hơn?|Có x rồi thì thay vào hàm nào để tìm y?
Em ghi b là số có dấu nào?|Có thể tìm tích nghiệm mà chưa biết từng nghiệm không?|Em lập phương trình từ nửa chu vi và diện tích thế nào?
Tốc độ nào phải lớn hơn 4 km/h?|Sau một giờ, mỗi vòi cho được phần bể nào?|Dữ kiện nào cho tổng tiền vé?
Đổi từ góc B sang C thì cạnh huyền đổi không?|Hai bình phương cùng góc ghép được bao nhiêu?|Chiều cao mắt được cộng ở bước nào?
Đường vuông góc từ tâm chia dây ra sao?|Bán kính và tiếp tuyến gặp nhau theo góc nào?|Hai mốc cần so với khoảng cách tâm là gì?
Góc 60° ứng với bao nhiêu phần của vòng tròn?|Hai góc nào cùng chắn cung CB?|Cạnh 5 cm giúp tìm bán kính nào trước?
Vì sao góc trong khác góc ở tâm?|Mỗi lần quay nhỏ nhất thêm bao nhiêu độ?|Kẻ các bán kính có tạo tam giác đều không?
Từ diện tích xung quanh cần thêm gì để phủ kín?|Đường sinh là cạnh nào của tam giác vuông?|Em kiểm tra đơn vị của diện tích và thể tích thế nào?
Thời gian 12 giây xuất hiện mấy lần?|Dấu ngoặc tròn bên phải có nhận 15 không?|Bạn đúng 15 giây có tính là dưới 15 không?

Phủ định của mọi x cần tìm mấy ví dụ?|Phần tử lặp ở hai tập được ghi mấy lần?|Điểm 5 có được lấy ở cả hai tập không?
Thử một điểm giúp biết phía nào thỏa điều kiện?|Cần thế mỗi đỉnh vào mấy bất phương trình?|Em ghi giá trị theo từng đỉnh vào bảng được không?
Hai điều kiện có cần đúng đồng thời không?|Hoàn thành bình phương cho biết tung độ nhỏ nhất ra sao?|Hai chân cổng cách trục giữa bao xa?
Xét dấu bên ngoài hai nghiệm dựa vào đâu?|Đồ thị chạm trục ngang có được chấp nhận không?|Thử lại nghiệm vào phương trình nào?
Ở góc đã cho thì sin có dấu gì?|Biết hai cạnh và góc xen giữa dùng định lí nào?|Nửa chu vi giúp tính diện tích bằng cách nào?
Chọn một gốc chung để viết bốn vectơ được không?|Độ dài và tọa độ có cùng cách ghi không?|Lấy tích vô hướng cặp vectơ nào để xét góc B?
Loại vectơ nào dùng cho dạng tham số?|Làm sao chọn góc nhỏ hơn giữa hai đường?|Độ dài pháp tuyến nằm trên hay dưới dấu chia?
Khi gom bình phương phải bù thêm gì?|Khoảng cách nào chính là bán kính?|Điểm tiếp xúc và tâm cho hướng nào?
Độ dài trục lớn lấy từ mẫu số nào?|Khoảng cách hai tiêu điểm có phải là c không?|Có thể chia cả hai vế về dạng chuẩn không?
Chọn chữ số nào trước để tránh số 0 đứng đầu?|Đổi tổ trưởng với bạn kia có tạo cách mới không?|Loại nhóm nào thì còn ít nhất một nữ?
Lũy thừa lẻ của −2 mang dấu gì?|Phải chọn 2x mấy lần để có x³?|Tổng này ứng với khai triển của cặp số nào?
Nhìn chữ số nào của độ chính xác trước?|Em tìm trung vị trước tứ phân vị được không?|Ghi độ lệch rồi bình phương từng dòng đúng không?
Hai con đổi mặt cho nhau được đếm riêng không?|Trường hợp không có bi xanh tính dễ hơn không?|Gộp An và Bình rồi còn mấy cách xếp trong cặp?
Căn nào nằm dưới mẫu số?|Đọc trục ngang trước hay trục đứng trước?|Khi nào đường ngang cắt parabol ở hai điểm?
Em thay hai tọa độ A vào đâu?|Từ 12x suy ra 2p hay p bằng 12?|Cần dùng nửa đường kính hay cả đường kính?

Góc này ở phần tư nào?|Từ sin đã biết, em chọn dấu cos thế nào?|Có thể bắt đầu ở hai giá trị biên của sin không?
Em đặt cả góc trong sin làm ẩn được không?|Chia đôi công thức nghiệm trước khi chọn khoảng chứ?|Có phải loại giá trị nằm ngoài đoạn từ −1 đến 1 không?
Từ số đầu tới số thứ 20 có mấy khoảng?|Muốn tính tổng thì cần biết hàng cuối có mấy ghế?|Viết u₂ và u₅ theo những ẩn nào?
Để đến u₆ cần nhân công bội mấy lần?|Số mũ trong công thức tổng là mấy?|Những đoạn bóng nảy nào được tính hai lượt?
Vì sao chia cả tử và mẫu cho n²?|Nhân với liên hợp thì tử còn gì?|So các lũy thừa nào sau khi chia cho 5ⁿ?
Hai dạng 0/0 cần hai cách biến đổi nào?|Vì sao căn x² không thể bằng x lúc này?|Giá trị hàm tại 3 cần bằng giới hạn nào?
Căn bậc hai có số mũ bao nhiêu?|Cơ số nào làm thứ tự đảo lại?|Năm sau lãi tính trên số tiền nào?
Có thể gộp hai logarit cơ số 2 trước không?|Đặt điều kiện dương cho biểu thức nào?|Có phải thử từng điều kiện sau khi giải không?
Tách đạo hàm của hằng số và căn thế nào?|Em tìm tung độ tiếp điểm từ hàm nào?|Khi lấy đạo hàm sin, hệ số 2 xuất hiện ở đâu?
Vật dừng lại thì đại lượng nào bằng 0?|Phải tìm thời điểm xe dừng trước chứ?|Đề hỏi N hay đạo hàm của N?
Ngoài đỉnh S còn điểm chung nào?|Hai trung điểm cùng thuộc tam giác nào?|Phép biểu diễn còn giữ quan hệ song song nào?
Trong mặt (SAB) cần chọn hai đường nào?|Cạnh SB chiếu xuống đáy thành đoạn gì?|Có cần bình phương từng cạnh đáy trước không?
Phần giỏi cả hai môn bị cộng mấy lần?|Trường hợp người thứ hai trúng một mình tính ra sao?|Nếu không mưa thì có đi xe buýt được không?
Mỗi nhóm tính theo trung điểm mấy giây?|Bạn thứ mười thuộc nhóm nào?|Nhóm đông nhất hơn hai nhóm kề bao nhiêu bạn?
Quy tắc tích và thương khác nhau ở chỗ nào?|Đâu là biểu thức phải lấy đạo hàm bên trong?|Sau khi lấy đạo hàm, tử hay mẫu cần bằng 0?
Viết 1/4 theo cùng cơ số được không?|Điều kiện nào cần giữ sau khi đảo chiều?|Ẩn phụ có thể âm hoặc bằng 0 không?

Bảng dấu chia tại những x nào?|Phần dưới trục ngang báo hàm gốc thay đổi thế nào?|Đạo hàm có được bằng 0 ở một điểm không?
Em ghi tọa độ điểm hay chỉ giá trị hàm?|Lập bảng giá trị ở cả hai đầu được không?|Vì sao chỉ thử nghiệm dương?
Mẫu bằng 0 rồi còn phải xét tử không?|Chia đa thức xong lấy phần nào làm tiệm cận?|Nhìn giao điểm với trục đứng để biết dấu hệ số nào?
Em ngắt bảng biến thiên ở đâu?|Mỗi cạnh tấm bìa bị cắt ở mấy đầu?|Những số nguyên nào sát đỉnh cần thử?
Mỗi tọa độ trung điểm lấy tổng hay hiệu?|Điều kiện vuông góc cho tích bằng mấy?|Vì sao phải chia đôi diện tích hình bình hành?
Tính vectơ AB từ hai điểm nào?|Có cần chia cho độ dài pháp tuyến không?|Em tìm góc giữa hai pháp tuyến như thế nào?
Điểm A và vectơ AB được dùng vào hai chỗ nào?|Góc với mặt phẳng và với pháp tuyến liên hệ ra sao?|Phải xử lý từng biến trước khi đọc bán kính chứ?
Với 1/x có cần giá trị tuyệt đối trong logarit không?|Hệ số 2 và 3 trở thành gì sau khi lấy nguyên hàm?|Tìm hằng số C trước khi tính giá trị khác ra sao?
Cận nào thay vào trước khi lấy hiệu?|Dấu của x − 1 đổi ở đâu?|Có phải tách khoảng đổi chiều chuyển động không?
Trên khoảng giữa hai giao điểm thì đường nào ở trên?|Bán kính lát cắt là x hay căn x?|Ở cùng x, hàm nào tạo bán kính ngoài?
Hai đầu mút nào dùng cho khoảng biến thiên?|Trung điểm nhóm phải tính mấy lần?|Độ lệch chuẩn nhỏ hơn nghĩa là đều hơn chứ?
Còn bao nhiêu bi đỏ trong mấy viên?|Có thể cộng hai phần đóng góp của hai xưởng không?|Mẫu số tính trên tất cả sản phẩm hay chỉ sản phẩm lỗi?
'''


NAM_ENGLISH = '''Từ nào nói màu, từ nào gọi tên vật?|Nếu bỏ red còn biết màu bút không?|Tên chiếc cặp đọc trước hay sau green?
Có cần nghe cả màu bóng để biết số lượng không?|Nghe số con ở chỗ nào trong câu?|Sau one có thêm s không?
Sister và she có phải cùng một người?|Ten chỉ tuổi của ai?|Em đang nói về mẹ thì thay tên bằng gì?
Sau can và cannot có gì khác nhau?|Có thể nghe riêng phần sau can không?|Vì sao jump không thêm s khi nói về thỏ?
And nối mấy món?|Nghe thấy tea đã đủ biết bạn thích không?|Em trả lời bằng do hay like?
Table là chỗ mốc, vậy từ nào chỉ vị trí?|Quả bóng nằm trong hộp hay trên mặt hộp?|Sách đặt trên mặt bàn thì dùng từ nào?
Từ nào sau on là ngày đá bóng?|Em phải nghe tên môn hay tên ngày?|Ngày trong tuần đi với giới từ nào?
Vì sao người nói nhắc đến áo ấm?|Em nghe sunny rồi phải tìm thêm tên vật gì?|Từ nào sau an hợp với trời mưa?
Kitchen chỉ vật hay nơi đặt vật?|Bed có phải tên cả căn phòng không?|Em nhìn số hai ở đâu để chọn động từ?
Bên nào của bigger là con vật to hơn?|Con nào cao hơn trong câu nghe?|Trước than có cần đuôi er không?
Em tìm thời gian bắt đầu sau từ nào?|Half past six là trước hay sau sáu giờ?|Nine o’clock chỉ giờ hay ngày?
Rửa tay và ăn trưa, việc nào làm trước?|Em phải đứng dậy rồi mới rẽ chứ?|Dừng lại sau mấy bước về hướng nào?
Nhìn đuôi từ nào để nhận ra việc đang làm?|Chỉ nghe writing thì có thiếu động từ đứng trước không?|Có mấy bạn trong the girls?
Thói quen có đúng cả hôm nay không?|Có cần thêm s cho walk sau does not?|Usually giúp em nhận ra thì nào?
Sau between cần tìm mấy nơi?|Hai địa điểm nào nhìn sang nhau?|Làm sao tìm đủ hai phía của quán?
Có trứng rồi thì còn thiếu gì?|Em nghe some trước hay sau water?|Có thể đếm từng apple để chọn từ không?
We là một người hay cả nhóm cùng ở công viên?|Em nghe được từ nào để biết đó là chuyện hôm qua?|Last Monday có ảnh hưởng tới cách chọn was và were không?
Thử giữ nguyên một bánh thì thay được mấy loại nước?|Bun với cake lấy cùng lúc được không?|Em có thể vẽ từng cặp theo hai hàng không?
Ngoài đi hiệu sách, bạn còn làm gì?|Did not đã báo quá khứ chưa?|Đứng sau did thì dùng go hay went?
Heavier và heaviest nói về hai chiếc cặp nào?|Nghe lighter rồi xác định hộp nào nhẹ hơn ra sao?|Nhìn cụm nào để biết đang so với cả nhóm?
Going to nói dự định làm gì?|Mốc nào đi cùng chuyến đi Huế?|Lan đi với dạng nào của be?
Nghe must có cần chờ thêm một từ không?|Người nghe có bắt buộc phải nghỉ không?|Nếu bỏ sót not thì nội quy đổi ra sao?
Đề cho màu túi hay giá túi?|The có nhắc lại túi ở câu trước không?|Có từ nào cho biết ngày mua không?
Đổi thứ tự hai mũi tên thì còn tới đích không?|Em vẽ mũi tên sang đâu trước?|Chọn bước đi lên trước được không?
Twice và never gắn với nơi nào?|For và since cho hai kiểu thời gian nào?|Em tìm yet ở đầu hay cuối câu hỏi?
Sau because of có động từ chia thì không?|Đâu là phần sẽ xảy ra nếu trời mưa?|Việc làm xong bài có trái với dự đoán không?
Em tìm danh từ ngay sau the được không?|Cẩn thận là cách nghe hay vị của súp?|Sau his phải dùng dạng nào của helpful?
Plant-based nói gì về nguồn đạm?|Loại khí nào cây lấy vào, loại nào thải ra?|Giấy sạch và rác thức ăn có bỏ chung không?
Giữa Max và Tom ai đứng trước?|Sau khi loại bút và thước, còn vật gì?|Vì sao không thể tin chữ Mixed trên nhãn?
Cửa hàng có mở liền qua trưa không?|An có thể ngồi ở mấy đầu hàng?|Gate nào là cửa mới sau khi đổi?
Em nghe được hai dấu hiệu thời gian nào?|Trong câu có did not thì em chọn go hay went?|Tuần nào trồng cây, tuần nào kiểm tra nước?
Chỉ dưới mười sáu tuổi đã đủ mua vé rẻ chưa?|Five days cho biết hạn trả hay số tiền phạt?|Nghe tên tầng nào sát với closed?
Sau therefore là lý do hay điều xảy ra tiếp?|The rain khác it rained ở đâu?|Động cơ hỏng có khiến đội trễ giờ không?
Điều đúng với mọi chim có áp dụng cho chim cánh cụt không?|Có được bỏ buổi tập thứ Ba không?|Bốn bạn thích cả hai môn đã được tính mấy lần?
Paper đứng đầu câu có tự làm ra thứ gì không?|Vì sao cùng bị động lại có were và was?|Thư viện được xây trước hay sửa trước?
Nếu giữ thứ tự A và B thì C chen vào đâu?|Mã bắt đầu bằng nguyên âm hay chữ số?|Có cần tính cả lần bật đèn đầu tiên không?
Từ nào trước where là tên địa điểm?|Who chỉ cô gái hay người kể?|Chỗ trống cần nói nơi gặp hay người đã gặp?
Việc đi bộ bắt đầu trước hay sau lúc mưa?|Em tách việc nấu ăn khỏi lúc chuông reo thế nào?|Việc đọc sách còn tiếp diễn lúc chuông reo chứ?
Ba quyển là tối đa hay tối thiểu?|Đúng năm giờ có còn kịp không?|Up to có kể cả số bốn không?
Ai sẽ tới lúc sáu giờ?|Đưa lời Minh kể về câu trực tiếp ra sao?|Khi kể lại, will chuyển thành gì?
Nổi tiếng về điều gì thì dùng giới từ nào?|Em nghe cả interested in như một cụm được không?|Famous và bridges nối với nhau bằng gì?
Khi nào mới bỏ cách chọn không được phép?|Tuyến nào tránh được đồi?|Đóng một tuyến thì bớt mấy cách đi?
Vế nào là giả định về làn xe?|Người nói đã có xe chưa?|Nếu dùng lived ở vế if thì vế kia dùng gì?
Ngân sách ít và robot nhanh có trái dự đoán không?|Sau although là cả câu hay tên sự vật?|Với the cold weather có cần thêm chủ ngữ không?
Theo sau avoided là dạng động từ nào?|Nằm giữa decided và take là từ gì?|Em dựa vào động từ nào để chọn dạng sau nó?
Concert còn diễn ra sau call off không?|Chỉ nghe turn có biết phải tắt đèn chưa?|Cả cụm called off nói gì về trận đấu?
Thẻ xanh là điều kiện gì để vào phòng?|Chiếc vé đỏ có thể thuộc bộ vé đang nói không?|Chỉ một con chó có đủ bác bỏ all không?
Bội nào lọt vào cả hai danh sách?|Hai bạn vừa bơi vừa chạy bị tính mấy lần?|Một bạn vừa đọc vừa vẽ chỉ nên tính mấy lần?
Did xuất hiện trước hay sau he?|Có phải đưa have lên trước I không?|Hardly thường đi với từ nào ở vế sau?
Reliable nhận xét điều gì về dịch vụ?|Thêm un làm đổi nghĩa thế nào?|Em cần tả người nói hay cách nói?
Bạn muốn đổi chuyện hôm qua hay hôm nay?|Việc nào là điều kiện đã không xảy ra?|Sau wish cần lùi về thời điểm nào?
Người không có B2 có được bỏ qua kiểm tra không?|Đảo ngược quy tắc có thẻ thì vào có đúng không?|Người không vào chung kết có thể có huy hiệu không?
Có biết chính xác ai nhận xét hay không?|Đưa she lên trước rồi thay people say thế nào?|Sau is said có cần giữ lives nguyên dạng không?
Ghế nào có thể bỏ trống để không ngồi kề?|Immediately có cho đứng cách một người không?|Em ghép BA hay AB trước khi xếp C?
Sau the first woman thì dùng động từ ở dạng gì?|Books tự viết hay được viết?|Ai là người thực hiện hành động live?
Người ít tập có thể vắng trong mẫu không?|Hỏi khách xe buýt đã bao gồm người chỉ đi bộ chưa?|Ai đọc sách mà không đến thư viện?
Cụm nào nêu bắt buộc và cụm nào nêu hạn?|Hạn nộp gồm cả giờ và ngày nào?|Từ nào ngay sau on cho biết ngày mở lại?
Chi tiết ở Đà Nẵng giúp loại khả năng nào?|Might có khẳng định chắc là đã lỡ xe không?|Làm sao bác bỏ việc có mặt trực tiếp trong quá khứ?
Có hai mươi ghế thì được nhận đủ hai mươi người không?|Từ not bác bỏ giá nào?|Em giữ giờ trước hay sau sorry?
Phải loại những ban chỉ có một loại thành viên nào?|Chọn mấy người mỗi bên?|Cặp bị cấm được trừ mấy lần?
Khi có mây, ong còn làm được gì?|Thông báo giờ mở cửa có nhắc phí vào không?|Muốn chọn False phải thấy câu nào trái với nhận định?
Phần nào chỉ nói một số, phần nào nói tất cả?|Only if cho phép kết luận theo chiều nào?|Nếu vào đúng quy định thì cần có vật gì?
Người thực hiện hai việc có phải cùng một người?|Phần mở đầu có nói về Mai không?|Ai vừa khóa cửa vừa đi được?
Hai từ nào tạo cụm chỉ mối đe dọa?|Động từ nào đi với a study?|Progress thường đi với make hay do?
Chiều giảm và mức giảm được diễn tả bằng từ nào?|Drawback cho em biết giá là lợi hay bất lợi?|Drop và rise, từ nào cùng nghĩa với fell?
Có thể tính khả năng bỏ sót cả hai lần trước không?|Lần gieo trước có ảnh hưởng lần sau không?|Biến cố đối của có ít nhất một lần ngửa là gì?
While nối việc mất đi và việc mới nào?|Giá đắt làm thay đổi nhận xét đầu ra sao?|May có chắc chắn và some có chỉ tất cả không?
Nghiên cứu nhỏ có còn đáng xem xét tiếp không?|Đi đường vòng là nguyên nhân hay kết quả?|Trời mưa mà vẫn chơi thì cần từ nối nào?
Nếu thay Should bằng If thì sắp xếp thế nào?|Đưa if trở lại thì đặt had ở đâu?|Sau recommend that có thêm s cho arrive không?
Phương án nào thay cho khảo sát lớn?|Thư viện hay hội trường mới là nơi đã thống nhất?|Có cần nghe đến chữ Agreed mới chốt không?
Hỏng loại nào thì mới xét mười hai tháng?|Ngày trả tiền nằm sau từ nào?|Mã 31 và 13 có phải một đơn không?
Given giới hạn nhóm người nào?|Mẫu số khi đã biết người đó bơi là 8 hay 20?|Đang chọn trong nhóm đọc hay trong nhóm viết?'''

NAM_LOGIC = '''Giậm có nằm trong mẫu cần lặp không?|Che một cặp rồi còn thấy cặp giống vậy không?|Tám hạt chia thành hai màu thế nào?
Biết bốn viên nhìn thấy thì tìm phần bị che ra sao?|Có tính bóng chung với ô tô được không?|Ba quả ở ngoài thuộc cả năm quả chưa?
Nhận thêm thì lúc quay lại phải bớt mấy?|Bắt đầu đi ngược từ phép cộng hay phép bớt?|Thử cho ba viên từ năm viên có ra tám không?
Giữ chiếc bánh thì đổi được bao nhiêu đồ uống?|Xe đỏ có được thử các màu cờ khác không?|Chưa bỏ ô cấm thì bảng có mấy ô?
Em đếm cả sân trước hay trừ ô trống trước?|Viền trên và dưới lấy mất bao nhiêu hàng?|Bớt phần lõi thì còn phần nào?
Số chẵn nào liền sau 4?|Đổi hai thẻ cho nhau có thay lựa chọn không?|Số nào trong 8 và 9 qua cả hai điều kiện?
Muốn quay về trước khi bớt thì thêm mấy?|Em vẽ ba phần rồi giữ lại mấy phần?|Lùi bốn bước thì đi ngược theo hướng nào?
Dọc cạnh dài có mấy cạnh nhỏ?|Cạnh bị che ở giữa có tính vào đường bao không?|Đổi cách xếp có đổi số ô không?
Cạnh chung có cần thêm que nữa không?|Cần bỏ que đầu trước khi chia mấy nhóm?|Ô bậc đầu có được tính không?
Cố định số 1 rồi chọn số nào tiếp?|Chữ số nào làm cả số chẵn?|Mỗi bút được chọn với mấy vở?
Loại số 6 rồi cần so tiếp điều kiện nào?|Thử từng thẻ chia cho 3 được không?|Bắt đầu từ bội của 4 có nhanh hơn không?
Bốn nhãn cuối nên hoàn lại lúc nào?|Nếu sau khi thêm có 10 viên thì trước đó có mấy?|Muốn biết số còn phải trừ đi những gì?
Đặt 0 trước số 3 có thành số hai chữ số không?|Biết tổng 6 thì tìm hàng đơn vị ra sao?|Dùng một tờ 5 nghìn rồi còn đổi được bằng tờ 2 nghìn không?
Đến trang nào mới cần hai chữ số?|Tính hiệu rồi có phải thêm trang đầu không?|Mỗi trang từ 10 trở đi tốn thêm mấy chữ số?
Đếm được mấy thẻ chẵn có thể là của A?|Ai được xếp bên trái trên hàng tên?|Đề cần hai cái tên hay một con số?
Bán một phần ba là còn mấy phần ba?|Lần sau chia đôi lượng ban đầu hay lượng còn?|Có thử làm lại từ 20 lít được không?
Đặt dấu ở đâu giữa bốn khối?|Khối ở chính giữa có dính sơn không?|Cần tính một hay cả hai mặt 3 × 1?
Ô góc mới có thuộc cả hàng lẫn cột không?|Mỗi cặp mới có bắt buộc chứa bạn mới không?|Có thể đếm ô từng hàng rồi cộng lại không?
Chưa bán thêm thì phải trả lại mấy quả?|Vở có đi ra khỏi cả ba tổ không?|Rổ còn 18 quả ứng với mấy phần trăm?
Em dùng được bao nhiêu tờ lớn nhất?|Cộng thử ba số lẻ khác nhau được không?|Dùng toàn tờ 2 nghìn có được xét không?
Mốc 0 có được xem là lần gặp lại đầu tiên không?|Đếm mấy bước rồi cộng lại ô xuất phát?|Em trừ từng mốc đầu trước khi kiểm tra được không?
Số 6 có thỏa phần đầu của câu không?|Có thể thử số 0 để bác bỏ không?|Có ngoại lệ nào trong các số nguyên tố chẵn không?
Thừa số 5 không ghi mũ nghĩa là mũ mấy?|Khai triển 2(n + 1) thì còn thiếu bao nhiêu?|Hằng số nào xuất hiện thêm trong tích mới?
Mỗi màu lấy bốn thì tổng là mấy?|Có thể ghép 1 với 20 trước không?|Mười hai nhóm có chứa hết 37 bạn không?
Phần thay vào nhỏ hơn tổng cũ bao nhiêu?|Đến góc đối diện qua mấy lần đổi màu?|Bạn bốc 2 rồi còn thiếu mấy để đủ 5?
Nếu bình phương bằng 0 thì biểu thức bằng bao nhiêu?|Hai cặp có cùng tổng thì tích có bằng nhau không?|Làm sao dành tổng lớn nhất cho số cuối?
Quãng đường giữ nguyên thì tích nào cũng giữ nguyên?|Thử tiền của 1 km và 2 km được không?|Em nên so giá mỗi chai thế nào?
Từ trung bình suy ngược về tổng ra sao?|Đã có mấy bài được đưa vào trung bình?|Cần tính tổng từng nhóm trước khi gộp không?
Phí chung phải trừ mấy lần?|Lấy cùng số lần dùng mới so được chứ?|Thuế cộng vào giá gốc hay thay thế giá gốc?
Em cộng lại B vào hai bên được không?|Không âm có cho phép bằng 0 không?|Trừ 3x ở cả hai bên còn gì?
Có hai cặp khác nhau cùng tổng được không?|Khi đổi chỗ, chữ số nào nhân với 10?|Em kiểm tra số vé rồi còn phải kiểm tra gì?
Số bên trong căn nhận 0 được chứ?|Giá trị căn có thể bằng số âm không?|Thử −16 ở đâu để biết bị loại?
Không có số 1 thì xâu còn những chữ số nào?|Trường hợp nào không có bạn nữ nào?|Chữ số đầu bằng 0 có bị loại không?
Điểm 2 có thuộc đoạn đã cho không?|Hai đoạn x chiếm tổng bao nhiêu dây?|Trục nằm giữa hai nghiệm ở đâu?
Vẽ mấy mũi tên từ số hạng đầu đến số thứ tư?|Mười phần trăm tính trước hay sau khi thêm cây?|Có tính cả mốc giờ 0 không?
Em nhân hay cộng cho hai lần cùng ngửa?|Biết phần hỏng thì lấy phần còn lại thế nào?|Lần trúng duy nhất có mấy vị trí?
Nghiệm 4 nằm ngoài đoạn thì em thử các điểm nào?|Mất một hay hai đoạn x trên mỗi cạnh?|Có nên thử cả 12 lẫn 13 chiếc áo không?
Đã biết màu đỏ thì giữ bao nhiêu món?|Một phần trăm tính trên bao nhiêu sản phẩm của A?|Chọn trong cả lớp hay chỉ trong nhóm học nhạc?'''


NAM_SKILLS = '''
1 Em vẽ hết các chấm một lần hay từng số một?
3 Quả thêm vào phải vẽ ở hàng nào?
6 Hai ngón tay giúp nhẩm thêm 2 thế nào?
9 Em khoanh bi của Mai hay bi đã cho Nam?
5 Sau khi bớt 4 cần ghi lại số gì?
8 Có ba bạn chạy vào thì trên sân thay đổi ra sao?
10 Phải để khoảng trống ở đâu cho tẩy?
11 Đầu và cuối nét cuối có phải chạm nhau không?
12 Khối nào nhìn giống xúc xắc nhất?
2 So hàng nào để xếp 14 với 41?
4 Đơn vị của 25 viết dưới số nào?
7 Được bảy bó thì viết bao nhiêu que?
13 Em phải đặt lại hai dải thế nào cho công bằng?
14 Em viết xăng-ti-mét bằng chữ gì?
17 Đoán sai số gang tay có được đo lại không?
18 Nếu quay thước lại thì đoạn dài có đổi không?
15 Thứ Sáu có được tính là ngày đầu không?
16 Số 3 nằm bên nào so với số 12?
19 Khi kim dài ở 12 thì đọc kim nào?
20 Trên lịch, số 14 có phải tên thứ không?
21 Em cần ghi đủ những gì để khỏi lỡ hẹn?

1 Đọc 406 khác 460 ở tiếng nào?
2 Chỉ có một số 0 cuối đã là tròn trăm chưa?
3 Muốn tìm số bên trái 600 phải làm gì?
4 Bảy trăm viết thế nào trong tổng?
5 Có mấy bước bằng nhau từ 340 tới 360?
6 Hàng nào quyết định giữa 608 và 680?
7 Em tách bốn số theo hàng nào trước?
8 Sáu chấm lẻ gần thêm một chục chưa?
10 Cộng được 13 đơn vị thì em ghi số nào?
16 Có thể chuyển một từ 6 sang 9 không?
17 Bốn mươi có mấy chục để bớt?
12 Em vẽ mấy chấm ở từng hàng?
18 Mỗi đĩa có mấy bánh trước khi thêm?
14 Sáu đôi có phải là sáu chiếc không?
13 Thương nằm trước hay sau dấu bằng?
15 Có thể thử nhân ngược lại với 2 không?
9 Số 37 giữ hai vai trò nào?
11 Em có được viết kết quả giữa hai phép tính không?
19 Phần thiếu của Bình nằm ở đâu trên sơ đồ?
23 Bắt đầu ở vạch 2 thì đọc đầu kia thế nào?
29 Đổi 2 m rồi có tính cả 3 dm lẻ không?
36 Em cần đặt thước nối tiếp theo hướng nào?
37 Em phải đi qua mấy đoạn từ đầu tới cuối?
26 Nhìn đĩa thấp hơn, em biết bên nào nặng?
27 Chữ linh cho biết thiếu hàng nào?
28 Khi ghi lít dùng chữ gì sau số 15?
33 Kết quả cân ghi kèm đơn vị nào?
35 Phép tính nào cần đổi đơn vị trước?
30 Một khoảng giờ có bao nhiêu phút?
31 Sau 29 tháng Ba nên đếm ngày nào đầu tiên?
32 Muốn biết giá trị tờ tiền, em nhìn vào đâu?
34 Mười lăm phút đi qua mấy số lớn trên đồng hồ?
20 Em kẻ trước hay đặt ba điểm trước?
21 Hình nghiêng đi nhưng còn khép kín không?
22 Khi để lon nằm ngang thì lon lăn được chứ?
24 Cách gấp nào giúp hai mảnh đều nhau?
25 Hộp ở dưới nên đặt mặt nào vào bàn?
38 Em ghi màu rồi trả thẻ hay rút liên tiếp?

1 Bắt đầu đọc 12 460 từ nhóm nào?
10 Tích sau tăng mấy khi thêm một nhóm bốn?
11 Mỗi gói có ba viên thì lặp lại bao nhiêu lần?
8 Muốn thử lại tổng thì trừ đi số nào?
19 Mấy lần gấp đôi cho bốn phần?
19-suite Thanh thứ nhất chia mấy ô, tô mấy ô?
41 Em đánh dấu những cạnh nào đã cộng rồi?
25 Từ cạnh 3 cm em vẽ được mấy ô ở một hàng?
32 Bắt đầu đo độ dày sách ở vạch nào?
4 Từ X cần viết thêm gì để thành mười bốn?
36 Nhìn số 0 thế nào để biết tờ một trăm nghìn?
21 Đo từ hai đầu tới O có được cùng số không?
44 Ghi bằng cách nào để biết đã đủ tám lượt?

1 Sau hàng triệu, hai số đầu khác nhau ở hàng nào?
16 Có cần thay cả b và c vào a + 3 không?
28 Tâm của thước đo góc đặt ở đâu?
35 Tính bao nhiêu giây rồi mới cộng thêm 15?
7 Phải mua những món nào mới được một bộ?
10 Ghép 125 với 8 xong còn nhân với mấy?
34 Em dùng bao nhiêu ô vuông nhỏ cho một hàng?
29 Khi trượt ê ke phải giữ cạnh nào cố định?
42 Bốn ngày có hai kết quả giống nhau, ghi mấy lần?
18 Làm sao thử đã tô đúng sáu phần tám?
23 Tử số phải thay đổi ra sao khi mẫu tăng gấp đôi?
26 Hai phần ba tính theo một lít hay theo lượng trong bình?

1 Khi cùng có bảy trăm nghìn, cần so tiếp ở đâu?
5 Tử và mẫu cùng chia được cho số nào?
11 Bảy xăng-ti-mét ứng với phần mấy của mét?
17 Ở bước rót nước đi em viết dấu gì?
32 Nửa héc-ta tương ứng mấy mét vuông?
23 Năm mươi cây chia thành bao nhiêu phần?
26 Có thể dùng dòng kẻ để vẽ hai đáy không?
37 Đoạn nào phải vuông góc với đáy 8 m?
27 Bốn mặt bên chung kích thước nào?
35 Có cần đổi nửa giờ trước khi chia không?
43 Tỉ lệ của từng môn có cùng mẫu số không?

1 Hai mốc 25 và 30 có ở trong tập không?
6 Hai lũy thừa mô tả hai số lượng nào?
12 Sau khi chia 2, lúc nào em phải chuyển sang 3?
19 Chấm −6 và số đối cách 0 bao xa?
28 Mẫu âm đổi về dương có phải đổi cả tử không?
38 Viết thêm 0 vào −1,2 giúp so hàng nào?
46 Hai cung tròn phải có cùng bán kính mấy cm?
53 Gấp thế nào mới biết đó là trục đối xứng?
59 B nằm ở giữa thì có chắc là trung điểm không?
67 Mỗi nhóm có bao nhiêu lượt cả sấp lẫn ngửa?

1 Em biểu diễn một phần tư bằng đoạn nào?
10 Số thập phân tuần hoàn có viết được thành phân số không?
19 Tổng các số 2, 3, 4 có ý nghĩa gì?
24 Dấu × có phải cùng nghĩa với chữ x không?
37 Đường song song cần đi qua điểm nào?
45 Cố định cạnh dài nhất rồi dùng compa ra sao?
44 Có thể tìm A từ hai cung tròn tâm B và C không?
32 Nối hai đáy được những cạnh nào?
53 Lấy 15 chia cho bao nhiêu để tìm tỉ lệ đi bộ?

1 Nhân 2x với cả ngoặc hay chỉ với x?
7 Có cách tự khai triển nếu quên công thức không?
10 Rút gọn xong còn giữ điều kiện ở mẫu cũ chứ?
14 Ở 0 km, hai gói đã tốn tiền chưa?
31 Kẻ một đường nào để dùng được tổng ba góc?
28 Bốn góc vuông của bốn tam giác đặt ở đâu?
43 Từ trung điểm suy ra tỉ số nào bằng một nửa?
43-suite Hai tam giác có dùng chung đường cao từ A không?
25 Trung đoạn nằm ở đáy hay ở một mặt bên?
53 Từ lượt xanh tìm lượt đỏ trong mỗi nhóm ra sao?

10 Nếu chỉ một ngoặc bằng 0 thì tích đã bằng 0 chưa?
21 Tại sao trừ 5 không đổi chiều nhưng chia −2 lại đổi?
1 Căn nào cho phép giữ số âm bên trong?
6 Có thể tính một điểm rồi suy ra điểm đối xứng không?
17 Dữ kiện nào cho tổng, dữ kiện nào cho tích hai cạnh?
30 Kẻ đường nào để tạo góc 30° ở đỉnh?
35 Hai đường tròn tiếp xúc khi khoảng cách bằng mốc nào?
40 Tâm ngoại tiếp nằm giữa cạnh nào của tam giác vuông?
44 Đo từ đỉnh đến tâm chung được mấy phần đường cao?
51 Góc giữa hai bán kính liên tiếp tìm thế nào?
24 Mặt bên trải ra thì cạnh nào bằng chu vi đáy?
56 Em ghi một thời gian lặp lại bằng cách nào?

1 Đảo mệnh đề có cùng nghĩa với phủ định không?
6 Nếu điểm thử nằm trên biên thì phân biệt hai phía ra sao?
78 Ba loại vé cùng xuất hiện trong phương trình nào?
9 Chiều cao cổng ở hai điểm đối nhau có bằng nhau không?
21 Hai vế cần thỏa điều gì trước khi bình phương?
26 Góc 60° được đặt giữa những cạnh nào?
31 Đi từ A sang B rồi sang C thì trừ từng cặp theo thứ tự nào?
41 Đặt tham số bằng 0 thì được điểm nào?
48 Có thể nhận góc vuông qua các trục tọa độ không?
51 Nhìn vào dấu nào để phân biệt elip và hypebol?
22 Cùng hai bạn nhưng đổi vai có tính thêm một cách không?
72 Thay n bằng 1 thì hai vế cho gì?
54 Hai lần đo bằng 2 có ghi đủ hai lần không?
66 Ba lần tung có mấy tầng trên cây?

1 Đổi sang radian bằng tỉ lệ nào?
5 Cộng hai công thức thì tích nào mất đi?
14 Phải đưa h(t) về dạng nào mới tìm được góc?
18 Mười hai hàng thì có mấy lần tăng số ghế?
25 So độ dài chặng sau với chặng trước bằng phép gì?
33 Tại sao rút gọn khi x khác 2 mà vẫn tìm giới hạn tại 2?
41 Sau sáu giờ đã qua mấy chu kỳ?
57 Trong s(t + h) có phải bình phương cả ngoặc không?
68 Hai điểm nào thuộc cả đáy lẫn mặt bên?
87 Nhìn từ trên xuống còn thấy kích thước nào?
128 Với đỉnh A, mỗi phép biến hình đổi tọa độ nào?
140 Tuyến có ít cạnh nhất đã chắc ngắn nhất chưa?
91 Muốn chứng minh vuông góc mặt đáy cần xét mấy đường?
117 Hai đáy vuông có diện tích bao nhiêu?
97 H là bóng chiếu của A, dùng được đoạn HB thế nào?
124 Sau nhánh máy đầu hỏng còn những nhánh nào?
120 Cột nào để tính trung bình, cột nào để tìm trung vị?

1 Thử cả điểm dừng lẫn hai đầu đoạn ở bước nào?
53 Đỉnh không nguyên thì phải kiểm tra những sản lượng nào?
55 Mục tiêu mười hai triệu được chia cho mấy tháng?
18 Cộng hai vectơ từng chặng có ra vectơ AC không?
23 Vectơ nào vuông góc cả AB và AC?
28 Tọa độ nào thay đổi khi chỉ đi theo trục x?
10 Làm sao biết em đã chia đúng hệ số trong hàm mũ?
12 Tại sao phải tách riêng số mũ âm một?
14 Khi nào phải đổi dấu để tính quãng đường?
36 Các khoảng giống nhau nhưng tần số có giống nhau không?
40 Đặt hai số 12 lỗi ở ô nào trong bảng?
45 Một mặt ngửa có thể ở mấy vị trí?
'''
NAM_AI = '''Em có thể kiểm tra từng vật bằng cách nào?|Người lớn cần làm đúng lời em hay tự đoán?|Em dùng hình nào để nhớ điều phải giữ kín?|Em thử cho người máy cất món đồ nào trước?
Đổi tiêu chí thì có đổi nhóm của thẻ không?|Thêm một con mèo khác màu thì máy còn nhận ra không?|Em muốn truyện ngắn hơn thì nói thêm gì?|Cả nhà có thể thử chia cùng bộ thẻ theo cách khác không?
Nên để riêng mấy thẻ để thử?|Em tìm bằng chứng ở đâu ngoài lời kể?|Có thể bỏ một gợi ý khi thấy không hợp không?|Em ghi ví dụ nào vào sổ để tự kiểm tra?
Muốn người khác hiểu đề thì em thêm điều kiện gì?|Em tìm dấu hiệu hai bài lấy từ cùng nguồn ở đâu?|Ngoài tên, em cần bỏ thông tin nào?|Em thử sửa một câu hỏi quá rộng như thế nào?
Dùng lại thẻ mẫu có biết máy làm được với thẻ lạ không?|Em xem nhóm nào có ít ví dụ nhất được không?|Em có thể chỉ xin bước đầu rồi tự làm không?|Thẻ mới nào giúp thử quy tắc trên giấy?
Dựa vào đâu để tách luật đặt sẵn khỏi ví dụ đã học?|Câu trả lời nghe hợp lý thì còn kiểm tra chi tiết nào?|Gia đình cần hẹn xem lại vào lúc nào?|Em đánh dấu chỗ con người kiểm tra ở đâu trên sơ đồ?
Em có thể tìm bản gốc của ảnh ở đâu?|Những gì em đã xem ảnh hưởng thế nào đến gợi ý?|Mười phiếu thử có thể thiếu những ai?|Em cần thêm nguồn nào vào bản tin?
Có thể thử một cách đơn giản trước không?|Hai lần sai có hậu quả giống nhau không?|Làm sao ghi lại đúng bước người thử bị kẹt?|Thử phân loại món đồ khó xếp nào trước?
Khi thiếu tên, điều gì vẫn làm lệch kết quả?|Trước khi dùng công cụ, cần xem quy định nào?|Có thể chia nghề thành các việc nhỏ nào?|Em nên thử đặt mình vào vị trí ai khi xem đề xuất?
Nếu đổi nhóm người thì kết quả còn đúng chứ?|Bước nào cần một nguồn kiểm tra độc lập?|Em thử thêm việc gì trước khi chọn lĩnh vực?|Em ghi bằng chứng cho từng kết luận ở đâu?
Muốn so thời gian hai cách thì giữ điều kiện nào giống nhau?|Ngoài tiền, em cần tính thêm nguồn lực nào?|Bằng chứng nào có thể khiến em đổi ý?|Sau khi thử nguyên mẫu, em ghi lỗi ở bước nào?
Em ghi phần được người khác hỗ trợ ở đâu?|Sau mỗi chặng ba mươi ngày cần kiểm tra điều gì?|Trước khi công bố, người nào cần xem lại nội dung?|Dùng sản phẩm nào để người khác thấy em tự làm được gì?'''
NAM_WORKSHOPS = '''Đếm ba bó hay ba mươi que?|Bắt đầu ở vạch 2 thì phải trừ đi bao nhiêu?
Số 0 ảnh hưởng thế nào khi cần đổi chục?|Có cần xem tháng Tư có đủ ngày 31 không?
Hai số tròn trăm nào ở sát 3 748?|I nằm trước V thì được cộng hay trừ?
Tia ban đầu hướng sang trái thì đọc thước từ đâu?|Từ 7/8 thêm bao nhiêu phần tám là đủ?
Em thử rót đầy bốn chai có vừa một lít không?|Đường cao có thể chạm phần đáy kéo dài không?
Đến số nguyên tố nào em có thể dừng thử?|Đường chéo chia đều diện tích có chắc là trục đối xứng?
Nhân x với gì để có x²?|Em đo từ A tới trung điểm bao nhiêu ô?
Phân thức bị chia hay số chia cần khác 0?|Em ghép BD với cạnh nào để không đảo tỉ số?
Một vòng có bao nhiêu góc 120°?|Em thử cộng số bạn ba nhóm trước được không?
Biết a và b thì dùng tổng hay hiệu bình phương?|Dùng A rồi thì nhánh thứ hai có còn A không?
Tính hàm số hay đạo hàm tại 3?|Tìm vị trí một phần tư trước hay tìm nhóm trước?
Quãng đường gồm một hay cả hai chặng?|Thay 0 vào số mũ thì còn hằng số nào?'''
NAM_OTHER = {
    'm1':'Em đếm cả năm phần hay chỉ hai phần được lấy?', 'm2':'Mỗi miếng có cùng kích thước thì chỉ so số miếng được không?',
    'm3':'Em thử đi dọc mép sân có đủ không?', 'm4':'Mỗi túi có tám quả, em vẽ mấy nhóm?',
    'e1':'Từ then đứng sau việc nào?', 'e2':'Từ three cho biết đã có bao nhiêu hộp?',
    'e3':'When hỏi lúc nào hay nơi nào?', 'e4':'Em tìm từ nào để biết việc phải làm trước?',
    'year-lesson':'Bỏ phần hơn khỏi hộp nào thì hai hộp bằng nhau?',
    'method-diagram':'Hai đoạn vẽ từ cùng chỗ có dễ so hơn không?', 'method-place':'Em nhìn ngay hàng nào bên phải?',
    'method-group':'Tách 48 thế nào để nhân 25 cho tròn trăm?', 'method-reverse':'Phép ngược của cộng 7 là gì?',
    'method-table':'Chọn rộng bằng 1 thì suy ra dài bằng cách nào?', 'method-pattern':'Em tìm số đã cộng vào 14 bằng phép gì?',
    'method-unit':'Từ giá bốn quyển tìm giá một quyển ra sao?', 'method-common':'Chia đôi mỗi nửa bánh thì được mấy phần tư?',
    'method-measure':'Mép nào mới xuất hiện sau khi cắt?', 'method-data':'Có ngày nào không đọc đúng mười lăm trang không?',
    'method-algebra':'Mẫu ban đầu bằng bao nhiêu khi x bằng 3?', 'method-calculus':'Điểm 2 có thuộc đoạn từ 3 đến 5 không?',
    'method-sample':'Có phải trừ cả số đỏ và tổng số bi không?', 'method-coordinate':'Điểm mới dịch theo mỗi trục bao nhiêu đơn vị?',
    'method-EN-METHOD':'Số nào đứng sau maximum?', 'method-VN-MATH-EXAMS':'Hộp nhận được bao nhiêu viên khi hộp kia mất ba?',
    'method-INTL-EXAMS':'Có câu nào quy định số người được vào không?',
    'deep-1':'Lần sau chuyển một phần ba của lượng bi lúc nào?', 'deep-2':'Hai phần có cùng chiều cao thì nên so cạnh nào?',
    'deep-3':'Trước khi khoét vườn thì đường bao dài mấy mét?', 'deep-4':'Chủ nhật sau cách Chủ nhật trước mấy ngày?',
    'deep-5':'Hai hàng trăm có thể lấy cùng một thẻ không?', 'deep-6':'Cộng những dòng cân nào trước để bớt vật?',
    'deep-7':'Các vé có sao tăng từng mấy số?', 'deep-8':'Có thể tạm cất thẻ E rồi xét bốn thẻ kia không?'}


def nam_questions():
    result = {}
    for grade, block in enumerate(NAM_MATH.strip().split('\n\n'), 1):
        for num, line in enumerate(block.splitlines(), 1):
            prefix = f'M{num:02d}' if grade == 4 else f'G{grade:02d}T{num:02d}'
            for i, cue in enumerate(line.split('|')):
                result[f'{prefix}-{i}'] = cue
    for i, line in enumerate(NAM_ENGLISH.splitlines()):
        for j, cue in enumerate(line.split('|')):
            result[f'EN{i//6+1:02d}T{i%6+1:02d}-{j}'] = cue
    for key, line in zip(LOGIC_TOPICS, NAM_LOGIC.splitlines(), strict=True):
        for j, cue in enumerate(line.split('|')):
            result[f'{key}-{j}'] = cue
        result['method-'+key] = result[key+'-0']
    for grade, block in enumerate(NAM_SKILLS.strip().split('\n\n'), 1):
        for line in block.splitlines():
            key, cue = line.split(' ',1)
            result[f'skill-{grade}-{key}'] = cue
    for grade, line in enumerate(NAM_AI.splitlines(), 1):
        for j, cue in enumerate(line.split('|')):
            result[f'AI-{grade}-{j}'] = cue
    for grade, (pair, line) in enumerate(zip(WORKSHOP_PAIRS, NAM_WORKSHOPS.splitlines(), strict=True), 1):
        for n, cue in zip(pair, line.split('|'), strict=True):
            key = f'M{n:02d}' if grade == 4 else f'G{grade:02d}T{n:02d}'
            result[key+'-workshop'] = cue
    return result | NAM_OTHER


NAM_QUESTIONS = nam_questions()


def grade_report(g, keys, base, current, notes):
    key, change = EXAMPLES[g-1]
    require(key in keys, key)
    lines = [f'# Lớp {g} · Hai lượt đọc mô phỏng', '', '[Về báo cáo chung](../LEARNER-REVIEW.md)', '',
             f'**{key}** · {change}', '',
             'Mai đọc tuần tự trên điện thoại. Nam tìm ví dụ trước, thử dùng gợi ý rồi quay lại chỗ chưa hiểu. '
             'Nhận xét là tình huống mô phỏng. Câu in nghiêng dưới nhận xét của Nam lấy từ giao diện đã sửa.', '',
             'Cột cuối ghi nội dung được thấy khi thử lại. Số px là chiều cao lớn nhất của một thẻ trên màn hình Mai cao 844 px. '
             'Dấu **◆** chỉ những mục có thay đổi cả văn bản gốc ngoài phần hỗ trợ mới.', '']
    for kind, label in KINDS.items():
        group = [k for k in keys if current['Mai'][k]['kind']==kind]
        if not group:
            continue
        lines.extend([f'## {label} ({len(group)})',''])
        if kind == 'method' and g == 4:
            lines.extend(['Có 7 thẻ Tư duy lớp 4 và 17 thẻ dùng chung toàn trang. Các thẻ dùng chung chỉ được ghi một lần, không tính vào chương trình lớp 4.', ''])
        if kind == 'skill':
            lines.extend(['Cả hai thử đọc đến cuối khi tiêu chí còn ẩn, sau đó chủ động mở để đối chiếu.', ''])
        if kind in ('ai','project'):
            lines.extend(['Câu in nghiêng là bước hai. Cột cuối là câu tự kiểm tra trước khi mở lời giải thích.', ''])
        if kind == 'deep':
            lines.extend(['Câu in nghiêng là gợi ý thứ nhất, chỉ hiện sau khi bấm xin gợi ý. Cột cuối là phần đọc lại đề miễn phí khi luyện. Khi thi thử, cả hai phần đều ẩn.', ''])
        lines.extend(['| Mã và tên | Mai dễ vướng ở đâu? | Nam cần gì? Gợi ý đã thử | Đọc lại sau khi sửa |', '| --- | --- | --- | --- |'])
        for k in group:
            original, mai, nam = base['Nam'][k], current['Mai'][k], current['Nam'][k]
            marker = ' **◆**' if changed(original,nam) else ''
            title = f'`{k}`{marker}<br>{cell(mai["title"])}'
            need = NAM_QUESTIONS[k]
            cue = f'{cell(need)}<br>*{cell(nam["hint"])}*'
            text = mai['question'] if kind in ('ai','project') else mai['worked']
            measurement = f'{mai["pages"]} bước' if kind != 'deep' else f'{mai["pages"]} ý'
            if 'maxHeight' in mai:
                measurement += f' · {mai["maxHeight"]} px'
            lines.append(f'| {title} | {cell(notes[k])} | {cue} | {cell(text)}<br>{measurement} |')
        lines.append('')
    return '\n'.join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('before',type=Path)
    parser.add_argument('after',type=Path)
    args=parser.parse_args()
    base, current = paired(args.before, True), paired(args.after, False)
    notes = concerns()
    require(NAM_QUESTIONS.keys()==current['Nam'].keys(), sorted(NAM_QUESTIONS.keys() ^ current['Nam'].keys()))
    rows = current['Mai']
    require(list(base['Mai']) == list(rows), 'Danh mục trước và sau khác nhau')
    require(rows.keys()==notes.keys(), sorted(rows.keys() ^ notes.keys()))
    reports = {}
    table = []
    for g in range(1,13):
        keys=[k for k,row in rows.items() if row['grade']==g]
        reports[f'lop-{g:02d}.md'] = grade_report(g, keys, base, current, notes)
        methods = sum(rows[k]['kind']=='method' for k in keys)
        edits = sum(changed(base['Mai'][k], rows[k]) for k in keys)
        h = max(rows[k].get('maxHeight',0) for k in keys)
        table.append(f'| [Lớp {g}](learner-feedback/lop-{g:02d}.md) | {len(keys)-methods} | {methods} | {edits} | {h} px |')
    edits=sum(changed(base['Mai'][k],v) for k,v in rows.items())
    maxheight=max(r.get('maxHeight',0) for r in rows.values())
    long=sum(r['pages']>15 for r in rows.values())
    oldtall=sum(base['Mai'][k]['height']>844 for k,r in rows.items() if 'maxHeight' in r)
    repeated=sum(bool(x.get('repeated')) for x in base['Mai'].values())
    table.append(f'| **Tổng** | **1.117** | **55** | **{edits}** | **{maxheight} px** |')
    summary = SUMMARY.format(table='\n'.join(table), edits=edits, maxheight=maxheight, long=long, oldtall=oldtall, repeated=repeated)
    out = ROOT/'learner-feedback'
    out.mkdir(exist_ok=True)
    for name, text in reports.items():
        (out/name).write_text(text,encoding='utf8')
    (ROOT/'LEARNER-REVIEW.md').write_text(summary,encoding='utf8')
    print(f'{len(rows)} mục × 2 hồ sơ × 2 phiên bản, {edits} mục đổi văn bản gốc, {len(reports)} lớp')

SUMMARY = r'''# Mầm · Đọc lại từng bài lớp 1–12

Hai hồ sơ mô phỏng đã mở cùng **1.117 bài và hoạt động**, cùng **55 thẻ phương pháp** trên bản `ca9327f` và trên bản đã sửa. Mỗi lượt đi theo thứ tự lớp 1 đến 12 trong từng phần của Mầm. Mỗi dòng trong bảng dưới đây dẫn tới nhận xét từng bài, gợi ý thực sự xuất hiện trên màn hình và kết quả khi đọc lại.

Đây là thử nghiệm bằng Chromium và tình huống sư phạm do người biên tập đặt ra. Không có học sinh thật tham gia. Lượt đọc lại kiểm chứng được cách mở, nội dung, thứ tự và khả năng quay lại. Chưa có bằng chứng đo mức tiến bộ hay thời gian hiểu bài của trẻ.

## Hai cách đọc

- **Mai** đọc chậm và dễ quên dữ kiện ở đầu câu. Màn hình 390 × 844 px. Mai đọc phần giải thích, ví dụ, lỗi thường gặp rồi đi hết từng bước. Mỗi dòng ghi một chỗ có thể gây nhầm. Với thẻ đọc, bài kiểm tra đo thẻ cao nhất và kiểm tra tràn ngang.
- **Nam** yếu kiến thức nền và thường tìm lời giải ngay khi mắc. Màn hình 1.280 × 900 px. Nam đọc ví dụ trước, quay lại tìm quy tắc, thử gợi ý rồi quay ngược từ cuối về đầu. Với bài dài, cả hai thử chuyển thẳng đến một phần. Với hoạt động tự làm, cả hai kiểm tra tiêu chí có còn ẩn trước khi chủ động mở.

## Kết quả theo lớp

Số ở cột “Đổi chữ gốc” đếm mục có thay đổi ở tiêu đề, bài đọc, ví dụ, lưu ý, câu nghe, câu tự kiểm tra hoặc nhiệm vụ. Phần hướng dẫn mới và thay đổi giao diện được tính riêng. Chiều cao tính trên thẻ **Đọc từng bước** của Mai, không tính toàn bộ trang.

| Xem nhận xét | Bài và hoạt động | Thẻ phương pháp | Đổi chữ gốc | Thẻ cao nhất |
| --- | ---: | ---: | ---: | ---: |
{table}

- **1.061 mục trên trang học** gồm 519 bài Toán, 216 bài Tiếng Anh, 114 bài Tư duy, 179 hoạt động kỹ năng, 24 chuyên đề thực hành, 8 bài nhập môn và 1 bài Tổng và hiệu. Mỗi mục có câu mở đầu, gợi ý riêng và bước để đối chiếu. Vẫn có thể xem đầy đủ cả bài.
- **56 mục ở hai trang riêng** gồm 36 bài, 12 dự án trong Hành trình AI và 8 bài học sâu lớp 4 bộ 0002. Hành trình AI tách việc cần làm thành ba bước. Mỗi dự án có tình huống thử và câu tự kiểm tra riêng theo lớp. Lúc luyện 0002, học sinh có thể đọc lại yêu cầu mà chưa cần mở gợi ý. Đã kiểm tra cả tám câu trong lượt thi thử để xác nhận phần hỗ trợ vẫn ẩn.
- **55 thẻ phương pháp** gồm 38 thẻ theo chủ đề Tư duy và 17 thẻ dùng chung toàn trang. Nhóm dùng chung ghi một lần ở tệp lớp 4 để tiện tra cứu. Không cộng các đường dẫn khác nhau của cùng bài vào số bài.

## Phản hồi dẫn đến thay đổi gì?

- Mai gặp {oldtall} trong 1.116 mục trang học và thẻ phương pháp dài hơn một màn hình khi mở toàn văn ở bản cũ. Trên bản mới, từng thẻ đọc cao tối đa {maxheight} px ở màn hình của Mai. Đề vẫn hiện trong lúc xem gợi ý và bước đầu. Có {long} mục dài hơn 15 bước. Từ 10 bước, học sinh có thể chọn phần cần đọc lại sau khi đã tới bước đối chiếu.
- Nam gặp {repeated} lượt bài Tiếng Anh có ví dụ lặp ngay bài trước trong cùng chủ đề. Lượt mới còn 0. Cả 72 chủ đề có ba câu nghe và ba ví dụ riêng. Trong bài tự chọn đáp án, câu mẫu có thể tiết lộ đáp án chỉ được phát khi đến phần đối chiếu. Trạng thái nghe gắn với đúng bài.
- Đã chỉnh trực tiếp chữ gốc của {edits} mục. Ví dụ, lớp 4 phân biệt số lít chuyển đi với chênh lệch hai thùng. Lớp 8 hỏi riêng cách so sánh hai nhóm và cách thể hiện tỉ lệ khi gộp. Lớp 12 nêu đủ dữ kiện hai xưởng trước khi hỏi về một sản phẩm lỗi.
- Đã so 8.126 bản ghi câu hỏi Toán và 432 bản ghi Tiếng Anh với `ca9327f`. Chỉ trường gợi ý của 1 câu Toán và 24 câu Tiếng Anh thay đổi. Mã câu, lựa chọn, đáp án và quy tắc chấm trong ba kho này giữ nguyên. Xem thêm [lượt rà câu chuyện, bài tập và đề thi](READABILITY-1-12.md).

## Cách kiểm tra lại

Chạy ở thư mục gốc của Mầm với Python 3.10 trở lên, Playwright và Chromium. Mỗi lần dùng hồ sơ mới và máy chủ nội bộ với cổng tạm. Chương trình đóng máy chủ sau khi chạy. Thư mục tạm chứa các bản ghi màn hình dạng văn bản, tách khỏi dữ liệu người dùng.

```powershell
$run = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $run | Out-Null
git archive --format=zip -o "$run/base.zip" ca9327f dist
Expand-Archive -LiteralPath "$run/base.zip" -DestinationPath "$run/base"
python content/qa_learner_walkthrough.py "$run/before" --site "$run/base/dist" --before
python content/qa_learner_walkthrough.py "$run/after"
python content/learner_feedback.py "$run/before" "$run/after"
node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs
python content/validate_all_grades.py
python content/validate_math.py
python content/validate_english.py
```

Hai lượt sau sửa đều qua 739 đường dẫn phụ. Đã thử chuyển từ lớp 12 về bài nhập môn lớp 4, mở bài chưa đọc tiếp theo, đổi bài đang nghe, xem lại tiêu chí, nộp bài luyện rồi chủ động mở lời giải. Không ghi nhận lỗi trang, lỗi mạng, lỗi console hay tràn ngang vượt 2 px. Thiết bị đọc được mô phỏng để kiểm tra đúng câu và xử lý ngắt hoặc lỗi phát âm thanh. Chất giọng và phát âm thật chưa được thẩm định. Kết quả đo bố cục có thể thay đổi theo phông chữ và phiên bản trình duyệt.
'''

if __name__ == '__main__':
    main()
