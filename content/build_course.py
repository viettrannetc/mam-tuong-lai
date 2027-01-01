"""Original Mầm grade-4 content. Deterministic authored families, not AI at runtime."""
from pathlib import Path
from fractions import Fraction as F
import json, math
ROOT=Path(__file__).resolve().parents[1]
out=ROOT/'dist'
units={}
def unit(n,parts,methods,visual):
 units[f'M{n:02}']={'id':f'M{n:02}','lessons':[{'title':t,'body':b,'example':e,'trap':x} for t,b,e,x in parts],'methods':methods,'visual':visual}
def q(prompt,answers,solution,method='diagram',labels=None,verify=None):
 if not isinstance(answers,list):answers=[answers]
 return {'prompt':prompt,'answers':[str(x) for x in answers],'labels':labels or (['Kết quả'] if len(answers)==1 else [f'Kết quả {i+1}' for i in range(len(answers))]),'solution':solution,'method':method,'verify':verify}
def frac(x):return str(F(x))
METHODS={
 'diagram':{
  'title':'Vẽ sơ đồ để nhìn rõ các phần',
  'signal':'Đề cho biết tổng, phần hơn hoặc các phần bằng nhau. Em có thể dùng đoạn thẳng để biểu diễn từng phần.',
  'steps':['Ghi tên và đơn vị bên cạnh mỗi đoạn thẳng.','Đánh dấu những phần bằng nhau. Ghi số đã biết và đặt dấu hỏi ở chỗ cần tìm.','Viết phép tính theo sơ đồ rồi thay kết quả vào đề để kiểm tra.'],
  'example':'Hai ngăn tủ có tất cả 96 quyển sách. Ngăn trên nhiều hơn ngăn dưới 18 quyển. Vẽ đoạn trên dài hơn đoạn dưới một phần ghi 18. Bớt phần hơn, hai đoạn còn lại bằng nhau. Ngăn dưới có (96 − 18) : 2 = 39 quyển. Ngăn trên có 39 + 18 = 57 quyển.',
  'limit':'Sơ đồ giúp em thấy phần nào hơn, phần nào bằng nhau. Hãy dùng số liệu của đề để tính vì hình vẽ có thể không đúng tỉ lệ.'},
 'place':{
  'title':'Xác định hàng của từng chữ số',
  'signal':'Em cần đọc số, tìm chữ số bị che, so sánh hai số tự nhiên hoặc làm tròn một số.',
  'steps':['Đếm từ phải sang trái để xác định hàng đơn vị, hàng chục, hàng trăm và các hàng tiếp theo.','Khi so sánh hai số có cùng số chữ số, em so từng cặp từ trái sang phải đến khi gặp hai chữ số khác nhau.','Khi làm tròn, nhìn chữ số ngay bên phải hàng cần làm tròn. Nếu chữ số đó từ 5 trở lên, em tăng thêm một ở hàng cần làm tròn. Thay các chữ số bên phải bằng 0.'],
  'example':'Làm tròn 4 398 200 đến hàng trăm nghìn. Bên phải chữ số 3 ở hàng trăm nghìn là chữ số 9. Vì 9 lớn hơn 5, em tăng 3 lên 4 rồi thay năm chữ số bên phải bằng 0. Kết quả là 4 400 000.',
  'limit':'Trong số 4 000 004, chữ số 4 bên trái có giá trị 4 000 000, còn chữ số 4 bên phải có giá trị 4.'},
 'group':{
  'title':'Tách và ghép số để tính gọn',
  'signal':'Trong phép cộng hoặc phép nhân, em thấy những số có thể ghép thành số tròn chục, tròn trăm.',
  'steps':['Tìm hai số cộng hoặc nhân với nhau dễ tính.','Nếu cần, tách một số thành một tổng hoặc một tích.','Tính từng nhóm rồi ghép kết quả lại. Kiểm tra xem em có bỏ sót số nào không.'],
  'example':'Tính 25 × 48. Vì 25 × 4 = 100 nên em tách 48 thành 4 × 12. Khi đó 25 × 48 = (25 × 4) × 12 = 100 × 12 = 1 200.',
  'limit':'Với phép trừ, đổi chỗ dấu ngoặc có thể làm thay đổi kết quả. Chẳng hạn, 18 − (8 − 3) = 13 còn (18 − 8) − 3 = 7.'},
 'reverse':{
  'title':'Tìm số ban đầu bằng cách làm ngược',
  'signal':'Em biết kết quả cuối cùng và biết người ta đã làm gì với số ban đầu.',
  'steps':['Ghi các việc theo đúng thứ tự đã làm.','Bắt đầu từ kết quả cuối. Làm ngược việc cuối cùng trước, rồi lùi dần về đầu.','Lấy số vừa tìm được làm lại từng bước theo đề. Kết quả có khớp không?'],
  'example':'Mai nhân một số với 3 rồi cộng 7 thì được 40. Trước khi cộng 7, Mai có 40 − 7 = 33. Số ban đầu là 33 : 3 = 11. Thử lại, 11 × 3 + 7 = 40.',
  'limit':'Khi chuyển bi từ hộp A sang hộp B, số bi ở cả hai hộp đều thay đổi. Muốn quay lại lúc đầu, em phải chuyển đúng số bi đó từ B về A.'},
 'table':{
  'title':'Lập bảng để tìm đủ các cách',
  'signal':'Đề yêu cầu tìm tất cả các cách hoặc chọn cách lớn nhất, nhỏ nhất trong nhiều khả năng.',
  'steps':['Chọn một số để thử lần lượt từ bé đến lớn.','Mỗi lần thử, ghi một dòng. Tính số còn lại rồi đối chiếu với từng điều kiện.','Đếm các dòng thỏa mãn và giải thích vì sao có thể dừng ở đó.'],
  'example':'Chiều dài và chiều rộng một mảnh vườn cộng lại bằng 12 m. Số đo mỗi cạnh theo mét là số tự nhiên khác 0. Chiều rộng bé hơn chiều dài. Thử chiều rộng từ 1 m rồi lấy 12 m trừ đi chiều rộng. Các cặp (rộng, dài) là (1, 11), (2, 10), (3, 9), (4, 8), (5, 7). Dừng ở đây vì nếu rộng 6 m thì dài cũng 6 m. Tăng chiều rộng nữa thì nó sẽ lớn hơn chiều dài.',
  'limit':'Tìm được một cách đúng rồi, em vẫn cần kiểm tra xem còn cách nào khác không.'},
 'pattern':{
  'title':'Tìm quy luật rồi kiểm tra lại',
  'signal':'Em thấy một dãy số hoặc một nhóm hình thay đổi theo từng bước.',
  'steps':['So hai số liền nhau hoặc hai nhóm hình liên tiếp. Điều gì thay đổi?','Thử quy luật vừa tìm ở từng bước đã biết.','Dùng đúng quy tắc đề cho để viết tiếp.'],
  'example':'Bắt đầu ở số 2. Mỗi lần cộng thêm một số chẵn, lần lượt là 2, 4, 6, 8, 10. Em được dãy 2, 4, 8, 14, 22, 32. Từ 22 đến 32, em cộng thêm 10.',
  'limit':'Nếu đề chỉ cho vài số đầu mà chưa nêu quy tắc, có thể có nhiều cách viết tiếp.'},
 'unit':{
  'title':'Tìm giá một món rồi tính tiền nhiều món',
  'signal':'Các món có cùng giá. Em biết tổng tiền của một số món và muốn tính tiền cho số lượng khác.',
  'steps':['Kiểm tra xem mỗi món có cùng giá hay không.','Lấy tổng số tiền chia cho số món đã mua để tìm giá một món.','Nhân giá một món với số món cần mua. Kiểm tra đơn vị tiền.'],
  'example':'Các quyển vở có cùng giá. Mua 4 quyển hết 28 000 đồng. Một quyển giá 28 000 : 4 = 7 000 đồng. Mua 6 quyển hết 7 000 × 6 = 42 000 đồng.',
  'limit':'Nếu mua cả gói được giảm giá, em phải so giá mua theo gói với giá mua lẻ.'},
 'common':{
  'title':'Đổi về cùng đơn vị hoặc cùng mẫu số',
  'signal':'Em cần cộng, trừ hoặc so sánh hai số đo khác đơn vị hay hai phân số khác mẫu số.',
  'steps':['Chọn đơn vị đo chung hoặc mẫu số chung.','Đổi cách viết sao cho giá trị vẫn giữ nguyên.','Cộng, trừ hoặc so sánh rồi kiểm tra kết quả.'],
  'example':'Muốn cộng 1/2 và 1/4, em chia mỗi nửa thành hai phần bằng nhau. Như vậy 1/2 bằng 2/4. Cộng thêm 1/4 được 2/4 + 1/4 = 3/4.',
  'limit':'Cùng là một nửa nhưng nửa chiếc bánh to có thể nhiều hơn nửa chiếc bánh nhỏ. Em cần biết mỗi phân số chỉ phần của chiếc bánh nào.'},
 'measure':{
  'title':'Đọc hình và chọn cách đo',
  'signal':'Đề hỏi về góc, độ dài, chu vi, diện tích hoặc hình ghép.',
  'steps':['Đọc số đo ghi trên hình và xem đề cần tìm gì.','Để tính chu vi, lần theo đường bao. Để tính diện tích, xem phần nào cần phủ kín.','Độ dài và chu vi dùng đơn vị như cm. Diện tích dùng đơn vị như cm².'],
  'example':'Một hình chữ nhật dài 8 cm, rộng 5 cm. Muốn viền quanh hình, cần đoạn dây dài (8 + 5) × 2 = 26 cm. Muốn phủ kín hình bằng các ô vuông 1 cm², cần 8 × 5 = 40 ô.',
  'limit':'Nếu hình chỉ để minh họa, dùng số đo ghi trong đề. Chỉ đo trực tiếp khi đề yêu cầu.'},
 'data':{
  'title':'Đọc bảng và biểu đồ',
  'signal':'Đề cho bảng, biểu đồ, số trung bình hoặc kết quả nhiều lượt chơi.',
  'steps':['Đọc tên từng hàng, từng cột và đơn vị tính.','Xem một ô hoặc một hình trên biểu đồ ứng với bao nhiêu vật.','Lấy đúng số liệu cần dùng rồi tính. Kiểm tra lại tên nhóm và đơn vị của kết quả.'],
  'example':'Ba ngày liền, An lần lượt đọc 12, 18 và 15 trang. Tổng cộng An đọc 12 + 18 + 15 = 45 trang. Trung bình mỗi ngày An đọc 45 : 3 = 15 trang. Ngày đầu An chỉ đọc 12 trang.',
  'limit':'Bảng kết quả cho biết những lượt đã chơi. Nếu lần nào em cũng bỏ bi lại vào hộp có đủ hai màu, các lượt trước không cho biết chắc lần tới em sẽ rút được màu nào.'}
}

unit(1,[('Ôn tính và chia đều','Đọc đề để biết cần gộp, bớt, nhóm bằng nhau hay chia đều. Làm nhân/chia trước cộng/trừ khi không có ngoặc.','36 + 4 × 5 = 36 + 20 = 56. 24 bút chia đều 6 hộp: 24 : 6 = 4 bút/hộp.','Không làm từ trái sang phải bất kể phép tính.'),('Đo và đọc tình huống','Độ dài đo bằng cm/m; chu vi là đường bao, diện tích là phần phủ bên trong.','Hình chữ nhật 8 cm × 5 cm: P = (8 + 5) × 2 = 26 cm; S = 8 × 5 = 40 cm².','26 cm và 40 cm² mô tả hai đại lượng khác nhau.'),('Tự chọn điểm cần ôn','Nếu chưa chắc, thử ví dụ nhỏ, vẽ nhóm hoặc kiểm bằng phép ngược. Không cần làm nhanh ngay.','5 hộp × 6 bút = 30; kiểm 30 : 5 = 6.','Một lượt sai không có nghĩa phải học lại toàn bộ lớp 3.')],['diagram','group'], 'operations')
unit(2,[('Lớp triệu và giá trị chữ số','Từ phải sang trái: đơn vị, chục, trăm; nghìn, chục nghìn, trăm nghìn; triệu, chục triệu, trăm triệu. Mỗi hàng gấp hàng ngay bên phải 10 lần.','Trong 24 305 617, chữ số 3 có giá trị 300 000; đọc: hai mươi bốn triệu ba trăm linh năm nghìn sáu trăm mười bảy.','Chữ số và giá trị chữ số không giống nhau.'),('So sánh, chẵn lẻ, làm tròn','So số chữ số trước, rồi so từ hàng cao. Chữ số tận cùng 0,2,4,6,8 là số chẵn. Làm tròn: chữ số ngay bên phải từ 5 trở lên thì tăng một.','3 456 789 làm tròn đến nghìn được 3 457 000. Dãy tự nhiên bắt đầu 0; hai số liên tiếp hơn kém 1.','Không nhìn hàng đơn vị để làm tròn mọi hàng.'),('Dãy và số bị che','Đọc điều kiện trước khi thử chữ số; loại sớm khả năng vi phạm. Với dãy phải kiểm quy tắc trên nhiều bước.','Số 4□2 lớn hơn 472: hàng chục chỉ có thể là 8 hoặc 9.','Không suy ra một quy luật duy nhất từ vài số nếu đề không nêu điều kiện.')],['place','pattern','table'],'place')
unit(3,[('Đọc biểu thức và ngoặc','Trong ngoặc trước; nhân/chia trước cộng/trừ; các phép cùng ưu tiên làm từ trái sang phải.','72 : (3 × 4) = 6; còn 72 : 3 × 4 = 96.','Bỏ ngoặc tùy tiện làm đổi nghĩa.'),('Biểu thức có chữ','Chữ đại diện cho một số. Thay đúng giá trị mỗi chữ rồi tính. Có thể có một, hai hoặc ba chữ.','a + b × c với a=8,b=3,c=4: 8 + 3 × 4 = 20.','Không đọc 3 × 4 thành 34.'),('Tính chất để tính gọn','Cộng/nhân có thể đổi chỗ và nhóm. Nhân một tổng có thể tách thành tổng hai tích.','37 × 6 + 63 × 6 = (37 + 63) × 6 = 600.','Phép trừ và chia không có tính giao hoán.')],['group','reverse','table'],'expression')
unit(4,[('Góc là độ mở','Hai tia chung gốc tạo thành góc. Góc nhọn nhỏ hơn 90°, vuông 90°, tù lớn hơn 90° nhỏ hơn 180°, bẹt 180°.','60° nhọn; 90° vuông; 120° tù; 180° bẹt. Độ dài nét vẽ không quyết định độ lớn góc.','Góc có cạnh dài hơn chưa chắc lớn hơn.'),('Đo bằng thước đo góc','Đặt tâm thước vào đỉnh; một cạnh trùng vạch 0. Đọc đúng dãy bắt đầu từ 0 của cạnh đó. Trên web dùng số đo đề cho, không đo ảnh thu nhỏ.','Vẽ tia AB trên giấy. Đặt tâm thước tại A, vạch 0 theo AB. Chấm C tại vạch 60° rồi nối AC. Đổi cạnh gốc sang AC và đo ngược về AB. Nếu đọc được 120°, hãy nhìn hình: góc hẹp hơn góc vuông nên đã chọn nhầm dãy số.','Hai dãy 60/120 cần chọn theo cạnh gốc.'),('Ghép và chia góc','Khi các góc kề nhau cùng phía, góc ghép bằng tổng; góc bẹt chia thành các góc có tổng 180°.','Một góc bẹt có phần 65°, phần còn lại 180 − 65 = 115°.','Không cộng các góc ở vị trí không tạo thành góc đang hỏi.')],['measure','diagram','table'],'angles')
unit(5,[('Khối lượng và cách đổi','1 yến = 10 kg; 1 tạ = 100 kg; 1 tấn = 1 000 kg. Đưa về cùng đơn vị trước khi cộng/so sánh.','2 tạ 35 kg = 235 kg. 3 tấn − 750 kg = 2 250 kg.','Không cộng chữ số của hai đơn vị khác nhau.'),('Thời gian và thế kỉ','1 phút = 60 giây, 1 giờ = 60 phút. Thế kỉ I gồm năm 1–100; II:101–200; X:901–1000.','Năm 938 thuộc thế kỉ X. 2 phút 15 giây = 135 giây.','Năm 1900 thuộc XIX; 1901 thuộc XX. Không cứ nhìn hai chữ số đầu rồi cộng 1.'),('Ước lượng trước khi tính','Đọc đơn vị để chọn mức hợp lí. Tính giờ qua mốc giờ bằng các đoạn ngắn; sức chở cần đủ cho toàn bộ hàng.','Xe chở tối đa 100 kg/chuyến, có 235 kg: 2 chuyến chưa đủ, cần 3 chuyến.','Số chuyến không thể là 2,35; cần tăng lên đủ chuyến.')],['common','diagram','table'],'units')
unit(6,[('Cộng–trừ nhiều chữ số','Viết các chữ số cùng hàng thẳng cột. Cộng từ hàng đơn vị; nhớ khi đủ 10. Trừ không đủ thì đổi một đơn vị hàng bên trái thành 10 đơn vị hàng đang xét.','40 003 − 17 586 = 22 417. Kiểm: 22 417 + 17 586 = 40 003.','Khi đi qua chữ số 0 phải theo dõi các hàng đã đổi.'),('Tổng–hiệu qua sơ đồ','Hai đoạn gồm hai phần bằng nhau và một phần hơn. Bỏ phần hơn khỏi tổng rồi chia hai để tìm số bé.','Tổng 84, hiệu 16: bé (84−16):2=34; lớn 50. Kiểm cả tổng lẫn hiệu.','Không lấy tổng chia hai khi hai lượng chưa bằng nhau.'),('Chuyển vật và đi ngược','Chuyển x từ A sang B giữ tổng, làm chênh lệch A−B giảm 2×x. Ghi ban đầu và cuối riêng nhau.','A48/B36 chuyển6: A42/B42. Nếu biết cuối, đảo lần chuyển để tìm đầu.','A bớt mà B thêm: không chỉ một bên thay đổi.')],['diagram','reverse','group'],'sumdiff')
unit(7,[('Nhân với số có hai chữ số','Tách thừa số thành chục và đơn vị, tính hai tích riêng, rồi cộng.','246 × 23 = 246 × 20 + 246 × 3 = 4 920 + 738 = 5 658.','Tích riêng hàng chục phải có giá trị gấp 10, không cộng như hàng đơn vị.'),('Nhân 10,100,1000 và tính gọn','Nhân số tự nhiên với 10/100/1000 làm mỗi chữ số dịch sang hàng lớn hơn. Dùng kết hợp và phân phối khi thuận tiện.','125 × 24 = 125 × 8 × 3 = 1 000 × 3 = 3 000.','Mẹo nhóm phải giữ nguyên tích; không tự đổi 24 thành 8 + 3.'),('Chọn cách nhân trong bài thực tế','Ghi số nhóm và số món mỗi nhóm. Đề có hàng bị thiếu thì tính toàn bộ rồi trừ phần thiếu hoặc chia thành các nhóm.','18 hộp, mỗi hộp24 bút: 18×24=432. Nếu4hộp chỉ có20 bút: bớt4×4=16, còn416.','Không coi mọi hộp bằng nhau khi đề nói có hộp thiếu.')],['group','diagram','reverse'],'multiply')
unit(8,[('Chia và ước lượng thương','Làm từ trái sang phải. Mỗi bước: chia, nhân, trừ, hạ. Số dư phải nhỏ hơn số chia.','875 : 24 được36 dư11 vì24×36=864 và875−864=11.','Không chấp nhận số dư bằng hoặc lớn hơn số chia.'),('Kiểm phép chia','Số bị chia = số chia × thương + số dư. Chia cho10/100/1000 cần xét có dư hay chia hết.','3 600 : 100 = 36. 367 : 10 = 36 dư7.','Không bỏ số dư nếu câu chuyện cần xếp hết đồ.'),('Chia trong tình huống','Phân biệt hỏi nhóm đủ, nhóm cần để chứa hết và số còn lại. Dùng ước lượng để thu hẹp thương trước khi nhân thử.','Có98khách, xe24chỗ:4xe chở96chưa đủ, cần5xe.','Cùng một phép chia có thể cho câu trả lời thực tế khác nhau tùy câu hỏi.')],['group','reverse','table'],'divide')
unit(9,[('Trung bình là chia đều tổng','Cộng các lượng rồi chia cho số lượng. Giá trị trung bình không nhất thiết xuất hiện trong dữ liệu.','12,18,15 có tổng45; trung bình45:3=15.','Không chia cho số lớn nhất hay số ngày có dữ liệu khác 0.'),('Tìm tổng khi biết trung bình','Tổng = trung bình × số lượng. Tìm phần thiếu bằng tổng cần có trừ phần đã biết.','4ngày trung bình20trang: tổng80. Ba ngày đã đọc18,22,17, ngày cuối80−57=23.','Thêm một ngày thì số lượng ngày cũng tăng.'),('Cân bằng và nối tổng–hiệu','Lượng bù lên và giảm xuống cân bằng quanh trung bình. Trung bình hai số chính là nửa tổng.','Hai số trung bình34, hiệu12: tổng68; số40 và28.','Không dùng34 làm tổng trong công thức tổng–hiệu.')],['data','diagram','reverse'],'average')
unit(10,[('Rút về đơn vị','Chỉ rút về một đơn vị khi các phần cùng giá hoặc cùng mức. Chia tìm một phần, rồi nhân số phần cần.','5vở giá35 000đ: một vở7 000đ;8vở56 000đ.','Giá gói giảm khác giá lẻ thì phải tách gói và lẻ.'),('Lập kế hoạch hai/ba bước','Nói bằng lời: cần biết gì trước? Chỉ dùng dữ kiện liên quan, ghi đơn vị sau mỗi kết quả.','Có60 000đ, mua4bút giá8 000đ: còn60 000−32 000=28 000đ. Mua vở7 000đ được4quyển.','Đề có nhiều số không có nghĩa dùng hết mọi số.'),('So phương án và điều kiện','Lập bảng chi phí cho từng lựa chọn, kiểm đủ nhu cầu và tiền còn.','Gói3bút18 000đ, lẻ7 000đ; cần4bút: gói+lẻ25 000đ, rẻ hơn4lẻ28 000đ.','Rẻ nhất một món chưa chắc rẻ nhất giỏ hàng đủ món.')],['unit','table','reverse'],'unitary')
unit(11,[('Diện tích qua ô vuông','Diện tích đếm số ô vuông đơn vị phủ kín, không chồng/hở. 1cm²=100mm²;1dm²=100cm²;1m²=100dm².','3dm²20cm²=320cm². Hình chữ nhật8×5cm có40cm².','Đổi diện tích mỗi bậc nhân/chia100, không phải10.'),('Đường bao và phần phủ','P=(dài+rộng)×2; S=dài×rộng. Biết P thì chia2 để có tổng hai cạnh.','P84m, dài hơn rộng6m: tổng42; dài24,rộng18;S432m².','Không lấy nửa chu vi làm một cạnh.'),('Hình ghép và lát kín','Tách hình thành hình chữ nhật không chồng hoặc lấy hình lớn trừ phần khuyết. Lát nền: cùng đơn vị diện tích và xét điều kiện lát kín.','Sân6m×4m có24m². Gạch vuông2dm:4dm²; sân2400dm²; cần600viên khi lát kín, không hao hụt.','Diện tích khuyết không cho ngay chu vi mới; phải theo đường bao.')],['measure','common','table'],'area')
unit(12,[('Vuông góc và song song','Hai đường vuông góc gặp nhau tạo góc vuông. Hai đường song song cùng nằm trên mặt phẳng và không gặp nhau dù kéo dài.','Trong hình chữ nhật ABCD: AB vuông góc BC; AB song song CD.','Hai đoạn chưa gặp trên hình vẫn có thể là hai đường sẽ cắt nhau khi kéo dài.'),('Vẽ bằng êke và thước','Vẽ đường vuông góc qua điểm: một cạnh êke trùng đường gốc, cạnh kia qua điểm. Vẽ song song bằng cách trượt êke dọc thước giữ nguyên hướng.','Muốn qua A vẽ đường vuông góc d: giữ đúng góc90°, không vẽ chỉ theo cảm giác thẳng đứng.','Ngang/dọc trên màn hình không phải định nghĩa; hình xoay vẫn có vuông góc.'),('Đọc quan hệ từ dữ kiện','Chỉ kết luận khi đề cho hoặc có dấu hiệu đủ. Dùng đường song song để so hướng, không so độ dài.','Hai đường a,b cùng vuông góc với d trong mặt phẳng thì a song song b nếu a và b khác nhau.','Song song không có nghĩa hai đoạn dài bằng nhau.')],['measure','table'],'parallel')
unit(13,[('Nhận dạng hình','Hình bình hành có hai cặp cạnh đối song song. Hình thoi có bốn cạnh bằng nhau; hình vuông là một trường hợp đặc biệt của hình thoi và hình chữ nhật.','Một hình bình hành có cạnh4cm và7cm thì chu vi2×(4+7)=22cm.','Không loại hình chỉ vì nó bị xoay; không mặc định mọi hình thoi có góc vuông.'),('Ghép và tách','Tách theo đường đã cho, đếm phần không lặp. Di chuyển mảnh không làm đổi tổng diện tích nếu không cắt bỏ hoặc chồng lên.','Ghép hai tam giác bằng nhau theo cạnh phù hợp có thể tạo hình bình hành.','Hình có cùng diện tích có thể có chu vi khác nhau.'),('Hình khối đã quen','Hình lập phương có6mặt vuông,12cạnh,8đỉnh. Hộp chữ nhật có6mặt chữ nhật. Lắp khối: không đếm các mặt dính bên trong là mặt ngoài.','Hai khối lập phương dính một mặt: số mặt vuông nhỏ ngoài là6+6−2=10.','Mặt nhìn thấy trong ảnh khác tổng mặt ngoài của vật; không cần công thức thể tích ở mục này.')],['measure','table','pattern'],'shapes')
unit(14,[('Đọc bảng và cột','Đọc tên biểu đồ, đơn vị, giá trị mỗi vạch. Cột cao bao nhiêu vạch phải nhân đúng số lượng mỗi vạch.','Một vạch tương ứng2quyển, cột cao6vạch nghĩa là12quyển.','Đừng đọc6vạch thành6quyển khi chú giải nói2quyển/vạch.'),('Thu thập và tính từ dữ liệu','Ghi cùng loại dữ liệu, cộng tổng, so sánh chênh lệch, tìm trung bình nếu phù hợp.','Bốn nhóm đọc8,12,10,14quyển: tổng44, trung bình11.','Trung bình11 không có nghĩa mỗi nhóm đều đọc11.'),('Kiểm kết luận','Một bảng chỉ nói về nhóm và thời điểm đã đo. Dữ kiện thiếu thì nói chưa biết; không tự điền0.','Khảo sát10bạn thích bóng đá không đủ để nói mọi học sinh đều thích bóng đá.','Có thể nhiều nhóm đồng hạng cao nhất; không ép chỉ chọn một.')],['data','table'],'chart')
unit(15,[('Phần bằng nhau và toàn thể','Mẫu số cho biết một toàn thể chia thành bao nhiêu phần bằng nhau; tử số đếm phần đang xét. Có thể tử lớn hơn mẫu.','Chia bánh thành8phần bằng nhau, lấy3phần là3/8;11/8 là1bánh và3/8bánh.','Các phần không bằng nhau thì không đếm tùy tiện để viết phân số diện tích.'),('Nhóm đồ vật và tia số','Phân số cũng mô tả một phần của nhóm bằng nhau về số lượng. Trên tia số phải giữ khoảng đơn vị từ0đến1.','12viên có8đỏ: phần đỏ8/12. Trên đoạn0đến1 chia4bằng nhau, vạch thứ3là3/4.','1/2của bánh lớn không nhất thiết bằng1/2của bánh nhỏ.'),('So với một đơn vị','Tử bé hơn mẫu: nhỏ hơn1; bằng mẫu: bằng1; lớn hơn mẫu: lớn hơn1. Muốn tìm phân số của phần còn lại, xác định toàn thể ban đầu.','Tô5/8bảng thì phần chưa tô3/8cùng bảng.','Mẫu số là số phần của toàn thể, không phải số phần chưa chọn.')],['diagram','common'],'fractions')
unit(16,[('Cách chia khác, lượng giữ nguyên','Nhân cả tử và mẫu cùng một số tự nhiên khác0 cho phân số bằng nó. Chia cả tử và mẫu cho cùng một ước chung cũng vậy.','1/2=2/4=4/8: các dải cùng dài được chia khác nhau nhưng tô cùng một lượng.','Cộng cùng một số vào tử và mẫu không giữ phân số.'),('Rút gọn đến tối giản','Tìm số lớn hơn1chia hết cả tử và mẫu, chia cả hai. Lặp lại nếu còn ước chung.','18/24 →9/12 →3/4; hoặc chia6một lần.','Chỉ chia tử hoặc chỉ chia mẫu sẽ đổi giá trị.'),('Điền số còn thiếu','Dùng cùng hệ số cho cả tử và mẫu. Chưa học nhân chéo cũng có thể chia hoặc nhân từ số đã biết.','3/5=□/20: mẫu gấp4, tử3×4=12.','Không so hai tử riêng lẻ khi hai mẫu khác nhau.')],['common','group','table'],'equivalent')
unit(17,[('So sánh cùng mẫu','Cùng toàn thể, cùng mẫu dương, tử lớn hơn thì lượng lớn hơn. Cùng tử dương, mẫu bé hơn thì phần lớn hơn.','3/8<5/8;3/5>3/10.','Mẫu lớn không tự động phân số lớn.'),('Đưa về mẫu chung','Nếu một mẫu chia hết cho mẫu kia, nhân cả tử/mẫu của phân số đó để có cùng mẫu.','3/4 và5/8:3/4=6/8 nên3/4>5/8.','Không đổi mẫu mà giữ tử.'),('Mốc 1 và tìm số ở giữa','So với0,1 hoặc1/2nếu tiện. Khi cần tìm đủ phân số có mẫu cho trước, liệt kê các tử thỏa điều kiện.','Giữa1/2=4/8 và7/8, các phân số mẫu8là5/8,6/8.','Đề nói nằm giữa thì không lấy hai đầu mút.')],['common','table','diagram'],'compare')
unit(18,[('Cộng trừ cùng mẫu','Các phần phải cùng toàn thể và cùng độ chia. Cộng/trừ số phần ở tử, giữ mẫu.','3/8+2/8=5/8.7/9−4/9=3/9=1/3.','Không cộng mẫu thành16khi cộng hai phân số mẫu8.'),('Mẫu liên quan','Quy đồng trước rồi tính. Trong phần lõi, dùng cùng mẫu hoặc một mẫu là bội của mẫu còn lại.','1/2+3/8=4/8+3/8=7/8;1−3/5=2/5.','Số1 cần biểu diễn theo mẫu đang dùng khi trừ.'),('Chọn toàn thể và thứ tự','Phần dùng ngày sau nếu nói của toàn bộ khác với của phần còn lại. Đọc đúng câu trước khi tính.','Dùng1/4bình ban đầu rồi dùng3/8bình ban đầu: tổng5/8, còn3/8.','Không cộng trực tiếp1/4và1/2nếu1/2là của phần còn lại.')],['common','diagram','reverse'],'fractionadd')
unit(19,[('Nhân hai phân số','Có thể nhìn là lấy một phần của một phần. Nhân tử với tử, mẫu với mẫu, rồi rút gọn.','2/3×3/4=6/12=1/2. Hình chữ nhật chia3cột4hàng minh họa phần giao.','Nhân phân số có thể cho kết quả bé hơn từng thừa số; không phải lúc nào cũng lớn hơn.'),('Tìm phân số của một số','Chia số lượng cho mẫu để tìm một phần rồi nhân tử, hoặc nhân với phân số nếu phù hợp.','3/8của40quyển:40:8×3=15quyển.','Tử và mẫu có vai trò khác nhau; không chia cho tử.'),('Nhiều giai đoạn','Sau khi lấy một phần, cập nhật số còn trước khi tính phần ở bước sau. Có thể dùng phần bù của cùng toàn thể.','40viên, cho1/4còn30; cho tiếp1/3của30là10, cuối20.','1/3của số còn không phải1/3của40.')],['diagram','common','reverse'],'fractionmultiply')
unit(20,[('Chia theo nhóm','Hỏi trong một lượng có bao nhiêu nhóm bằng một phần cho trước. Dùng hình hoặc phép nhân ngược.','3/4lít chia mỗi cốc1/8lít:3/4=6/8nên được6cốc.','Phải cùng đơn vị lít trước khi chia.'),('Chia hai phân số','Chia cho phân số khác0bằng nhân với phân số đảo ngược của số chia. Chỉ đảo số chia.','2/3:4/5=2/3×5/4=10/12=5/6. Kiểm5/6×4/5=2/3.','Không đảo cả hai phân số; không chia cho0.'),('Cốc đủ và phần dư','Nếu hỏi cốc đầy, lấy số nhóm nguyên đủ, rồi tìm lượng còn. Nếu kết quả là độ dài mỗi phần, giữ kết quả phân số.','7/8lít, mỗi cốc1/4: có3cốc đầy dùng6/8, dư1/8lít.','Không trả lời3,5cốc đầy; nửa cốc không phải cốc đầy.')],['common','diagram','reverse'],'fractiondivide')
unit(21,[('Đọc chuỗi hành động','Khoanh toàn thể ở từng bước. Vẽ sơ đồ trước/sau; tách dữ kiện số lượng với phân số.','Có60trang; đọc1/3tổng là20, còn40. Đọc1/4của40là10; còn30.','Không cộng1/3và1/4nếu hai phân số chỉ hai toàn thể khác nhau.'),('Nối đo lường và phân số','Chọn cùng đơn vị trước. Tìm phần của chiều dài không giống phần của diện tích; đọc đúng đại lượng.','Mảnh đất8×6m, dùng1/4diện tích:48:4=12m²; còn36m².','Dùng1/4diện tích không có nghĩa cả dài lẫn rộng đều giảm1/4.'),('Lập phương án và kiểm','Khi có nhiều lựa chọn, lập bảng, thử từ một điều kiện mạnh và kiểm điều còn lại. Cách gọn vẫn phải có lý do.','Dải dài3m chia từng đoạn3/8m:3:3/8=8đoạn. Kiểm8×3/8=3m.','Không dùng phép tính chỉ vì thấy từ nhiều hơn hoặc còn lại; phải hiểu quan hệ.')],['diagram','table','reverse'],'integrated')
unit(22,[('Ghi nhận trò chơi lặp','Mỗi lượt ghi đúng một kết quả theo quy tắc, đếm tổng số lượt và số lần sự kiện xảy ra.','10lượt có6đỏ,4xanh: ghi đỏ6lần, xanh4lần.','Quên ghi một lượt khiến tổng đếm không khớp.'),('Có thể, chắc chắn, không thể','Dựa vào vật thực sự có trong hộp và luật rút. Hộp chỉ có bi đỏ thì rút đỏ chắc chắn, rút xanh không thể. Có cả đỏ/xanh thì mỗi màu đều có thể xuất hiện.','Hộp có3biđỏ,2bixanh: có thể rút xanh, nhưng không chắc lượt tới xanh.','Nhiều biđỏ hơn không có nghĩa mọi lượt đều đỏ.'),('Dữ liệu không hứa tương lai','Bảng đếm mô tả những lượt đã làm. Một chuỗi liên tiếp không bắt buộc lượt sau phải đổi màu.','Đã rút đỏ4lần, mỗi lần bỏ bi lại và trộn: lượt sau vẫn có thể đỏ hoặc xanh nếu hộp có cả hai.','Không cần công thức xác suất tổ hợp; phân biệt luật chơi và phỏng đoán.')],['data','table','pattern'],'events')


exec((Path(__file__).parent/'question_families.py').read_text(encoding='utf-8'))
exec((Path(__file__).parent/'course_visuals.py').read_text(encoding='utf-8'))
levels={'C':'Cơ bản','V':'Vận dụng','N':'Nâng cao','T':'Thử thách'}
reasons={'C':'Dữ kiện trực tiếp; thực hiện một quy tắc đã học.','V':'Đọc tình huống rồi nối các kiến thức quen thuộc, chọn đúng đại lượng.','N':'Phải dựng lại dữ kiện ẩn hoặc kết nối nhiều bước, không chỉ thế số.','T':'Cần chọn chiến lược, xét đủ trường hợp hoặc kiểm tối ưu/đủ điều kiện. Độ khó chưa được hiệu chuẩn với học sinh.'}
assets=out/'assets/grade4-course';assets.mkdir(exist_ok=True)
questions={}
def register(n,tier,k,qid):
 item=make_question(n,tier,k);item.update(id=qid,unit=f'M{n:02}',tier=tier,level=levels[tier],why=reasons[tier],family=f'{n}-{tier}-{k%3}')
 method=METHODS[item['method']]
 item['hints']=[method['signal'],method['steps'][0]+' '+method['steps'][1],method['steps'][2]+' Hãy đối chiếu lại từng điều kiện đã cho.']
 picture=question_visual(n,tier,k)
 if picture:
  name=qid+'.svg';(assets/name).write_text(picture,encoding='utf-8');item['image']='assets/grade4-course/'+name;item['imageAlt']='Hình minh họa đúng dữ kiện của câu: '+item['prompt']
 questions[qid]=item
 return qid
# Match the final diagrams, including the replacements made by apply_deep_grade4.
OVERVIEW_ALT={
 'M01':'Trong 36 + 4 × 5, nhân 4 với 5 rồi cộng 36. Hình bên dưới chia đều 24 vật thành 6 nhóm.',
 'M02':'Bảng hàng của số 4 305 617. Chữ số 3 ở hàng trăm nghìn, có giá trị 300 000.',
 'M03':'Ba dòng lần lượt là 8 + 3 × 4, 8 + 12 và 20. Nhân trước rồi cộng.',
 'M04':'Bốn góc từ trái sang phải là góc nhọn, góc vuông, góc tù và góc bẹt.',
 'M05':'Một tấn bằng 10 tạ, bằng 1 000 kg. Một giờ bằng 60 phút. Một phút bằng 60 giây.',
 'M06':'Hai đoạn biểu diễn 50 và 34. Tổng là 84. Bớt phần hơn 16 ở đoạn dài thì hai đoạn bằng nhau.',
 'M07':'Tách 246 × 23 thành 246 × 20 và 246 × 3. Cộng hai tích được 5 658.',
 'M08':'875 = 24 × 36 + 11. Khi chia 875 cho 24, thương là 36 và số dư 11 nhỏ hơn số chia 24.',
 'M09':'Ba ngày đọc 12, 18 và 15 trang. Chia đều 45 trang cho 3 ngày thì mỗi ngày được 15 trang.',
 'M10':'Bốn quyển vở hết 28 000 đồng. Một quyển giá 7 000 đồng. Sáu quyển hết 42 000 đồng.',
 'M11':'Hình chữ nhật dài 8 cm, rộng 5 cm, có diện tích 40 cm². Bên cạnh là hình vuông cạnh a.',
 'M12':'Bên trái là hai đường thẳng cắt nhau tạo góc vuông. Bên phải là hai đường thẳng song song.',
 'M13':'Hình bình hành có hai cặp cạnh đối bằng nhau. Hình thoi có bốn cạnh bằng nhau và hai đường chéo vuông góc.',
 'M14':'Biểu đồ số sách đã đọc. Nhóm A đọc 8 quyển, B đọc 12 quyển, C đọc 10 quyển và D đọc 14 quyển.',
 'M15':'Dải giấy có 8 ô bằng nhau, trong đó 3 ô được tô màu.',
 'M16':'Ba dải dài bằng nhau. Phần tô màu của từng dải lần lượt là 1/2, 2/4 và 4/8. Ba phần tô dài bằng nhau.',
 'M17':'Hai dải đều có 8 ô bằng nhau. Dải trên tô 6 ô, tức 3/4 dải. Dải dưới tô 5 ô, tức 5/8 dải.',
 'M18':'Ba dải lần lượt tô 3/8, 2/8 và 5/8. Dải cuối cho thấy tổng hai phần đã tô.',
 'M19':'Hình có 3 cột và 4 hàng. Trong 3 hàng đã tô, 2 cột được tô đậm. Có 6 ô đậm trong 12 ô.',
 'M20':'Dải giấy chia thành 8 phần bằng nhau. Phần tô màu chiếm 3/4 dải, gồm 6 nhóm, mỗi nhóm 1/8 dải.',
 'M21':'Hình chữ nhật dài 8 cm và rộng 5 cm. Đường bao dài 26 cm, diện tích là 40 cm².',
 'M22':'Trong 10 lượt chơi có 6 lượt đỏ, 4 lượt xanh. Chưa biết màu của lượt sau.'
}
for uid,u in units.items():
 n=int(uid[1:]);u['practice']=[register(n,t,k,f'{uid}-{t}{k+1}') for t in levels for k in range(3)]
 u['checks']=[[register(n,t,3+3*v+i,f'{uid}-K{v+1}-{i+1}') for i,t in enumerate(['C','C','C','V','V','N'])] for v in range(3)]
 u['recalls']=[[register(n,t,12+3*v+i,f'{uid}-R{v+1}-{i+1}') for i,t in enumerate(['C','V','C'])] for v in range(3)]
 svgname=f'{uid}.svg';(assets/svgname).write_text(visual(u['visual']),encoding='utf-8');u['image']='assets/grade4-course/'+svgname
 u['imageAlt']=OVERVIEW_ALT[uid]
reviews=[{'id':'R1','week':9,'title':'Ôn lại & thử sức 01','units':list(range(1,7)),'minutes':35}, {'id':'R2','week':18,'title':'Ôn lại & thử sức 02','units':[2,3,5,6,7,8,9,10,11],'minutes':40}, {'id':'R3','week':27,'title':'Ôn lại & thử sức 03','units':[3,5,9,11,12,13,14,15,16,17],'minutes':40}, {'id':'R4','week':34,'title':'Ôn đúng chỗ cần nhớ','units':list(range(1,23)),'minutes':20}, {'id':'R5','week':35,'title':'Nhìn lại cả hành trình','units':[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],'minutes':45}]
for ri,r in enumerate(reviews):
 ids=[]
 if r['id']=='R4':
  r['adaptive']={f'M{n:02}':[register(n,t,9+i,f'ADAPT-M{n:02}-{i+1}') for i,t in enumerate(['C','V','N'])] for n in range(1,23)}
  r['questions']=r['adaptive']['M01']+r['adaptive']['M02']
  continue
 count=6 if r['id']=='R4' else 12
 for i in range(count):
  n=([2,3,5,6,8,11,14,16,18,19,21,22][i] if r['id']=='R5' else r['units'][i%len(r['units'])]);tier='N' if i==count-1 else ('C' if i%3==0 else 'V')
  ids.append(register(n,tier,9+i%3,f'REV-{r["id"]}-{i+1}'))
 r['questions']=ids
# Three explicitly selected test tiers; practice retains the owner-approved four levels.
for r in reviews:
 r['tests']={'basic':[id for id in r['questions'] if questions[id]['tier'] in ['C','V']][:6]}
 r['testMinutes']={'basic':20,'advanced':30,'challenge':40}
 if r['id']!='R4':
  base={'R1':[1,2,3,4,5,6],'R2':[3,6,8,9,10,11],'R3':[11,12,14,15,16,17],'R5':[2,8,11,14,18,22]}[r['id']]
  r['tests']['basic']=[register(n,'C' if i%2==0 else 'V',9+i%3,f'TEST-{r["id"]}-basic-{i}') for i,n in enumerate(base)]
 if r['id']=='R4':
  r['adaptiveTests']={tier:{f'M{n:02}':[register(n,t,9+i,f'TEST-R4-{tier}-M{n:02}-{i}') for i in range(3)] for n in range(1,23)} for tier,t in [('basic','C'),('advanced','N'),('challenge','T')]}
  for tier in r['adaptiveTests']:r['tests'][tier]=r['adaptiveTests'][tier]['M01']+r['adaptiveTests'][tier]['M02']
 else:
  chosen=([11,12,14,15,16,17] if r['id']=='R3' else [11,14,17,19,20,21] if r['id']=='R5' else r['units'][:6])
  for tier,t in [('advanced','N'),('challenge','T')]:r['tests'][tier]=[register(n,t,9+i%3,f'TEST-{r["id"]}-{tier}-{i}') for i,n in enumerate(chosen)]
# Improve spacing in the human-facing prose only; preserve IDs and numeric keys.
import re
def readable(s):
 return re.sub(r'(?<=\d)(?=[A-Za-zÀ-ỹ])|(?<=[A-Za-zÀ-ỹ])(?=\d)', ' ', s)
for u in units.values():
 for lesson in u['lessons']:
  for field in ['body','example','trap']:lesson[field]=readable(lesson[field])
for item in questions.values():
 for field in ['prompt','solution','why']:item[field]=readable(item[field])
from skill_repairs import add_workshops
from deep_grade4 import apply_deep_grade4
apply_deep_grade4(units, assets)
add_workshops(units, questions)
from reviewed_skills import attach, attach_sequences
attach(units)
attach_sequences(units)
result={'version':2,'units':units,'questions':questions,'methods':METHODS,'reviews':reviews,'sources':[{'title':'NRICH: phương pháp giải quyết vấn đề','url':'https://nrich.maths.org/articles/problem-solving-classroom'},{'title':'NRICH: làm việc có hệ thống','url':'https://nrich.maths.org/working-systematically-primary-students'},{'title':'Yêu cầu Toán lớp 4, bản trích đăng NAVI','url':'https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-4.pdf'}]}
(out/'course-data.js').write_text('export const course='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
(ROOT/'content/course-manifest.json').write_text(json.dumps({'units':len(units),'lessons':sum(len(u['lessons']) for u in units.values()),'practice':sum(len(u['practice']) for u in units.values()),'checkQuestions':sum(sum(map(len,u['checks'])) for u in units.values()),'recallQuestions':sum(sum(map(len,u['recalls'])) for u in units.values()),'reviewQuestions':len(questions)-sum(len(u['practice'])+sum(map(len,u['checks']))+sum(map(len,u['recalls'])) for u in units.values()),'total':len(questions),'note':'Original authored families with deterministic variants; not a large validated bank or school papers.'},ensure_ascii=False,indent=2),encoding='utf-8')
print('Built',len(units),'units;',len(questions),'questions')
