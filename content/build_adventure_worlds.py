"""Authored adventures for the ten additional grades.

Answers are authored explicitly and independently checked with exact SymPy
expressions before any browser bundle or QA commands are written.
"""
import json
import sys
from pathlib import Path
import sympy as sp
from grades_catalog import catalog

ROOT = Path(__file__).resolve().parents[1]
rows = {}


def field(key, label, answer, expression, lo=None, hi=None, labels=None):
    return dict(key=key, label=label, answer=answer, audit=expression,
                min=lo if lo is not None else min(0, answer*2-2),
                max=hi if hi is not None else max(20, abs(answer)*2+5), step=1,
                **({'labels': labels} if labels else {}))


def N(label, answer, expression, **kwargs):
    return field('n', label, answer, expression, **kwargs)


def add(g, number, title, prompt, kind, fields, solution, hint, *, dialogue, guide, after=None, **scene):
    assert (g, number) not in rows
    rows[g, number] = dict(title=title, prompt=prompt, kind='world-'+kind,
                          fields=fields, solution=solution, hint=hint, scene=scene,
                          dialogue=dialogue, guide=guide, after=after)


# Grade 1: the story starts with visible objects rather than text-heavy equations.
add(1,1,'Bảy hạt giống thất lạc','Có 7 hạt trên cỏ. Em bấm vào từng hạt để nhặt hết vào giỏ nhé.', 'count', [],'Đếm mỗi hạt đúng một lần: có 7 hạt. Số cuối cùng khi đếm cho biết tổng số hạt.','Hạt đã nhặt có dấu kiểm; đừng đếm lại.',count=7,total=7,
    dialogue='Mướp ơi, đừng khều hạt nữa nhé! Để tớ nhặt hết hạt vào giỏ nào.',
    guide='Nhìn lại cả chiếc giỏ và bãi cỏ. Nếu trên cỏ còn hạt, hãy nhặt nốt nhé.',
    after='An đem giỏ hạt đến chỗ hai luống hoa.')
add(1,2,'Hai luống hoa','Luống của An có 7 bông. Luống của Bình có 5 bông. Em chọn dấu <, > hoặc = giữa 7 và 5.','compare',[N('Dấu so sánh',1,'sign(7-5)',lo=-1,hi=1,labels={-1:'<',0:'=',1:'>'})],'Ghép 5 cặp, luống An còn thừa 2 bông nên 7 > 5.','Ghép một bông bên này với một bông bên kia.',a=7,b=5,
    dialogue='Tớ hái một bông ở luống của An và một bông ở luống của Bình để ghép thành một đôi. Luống nào còn thừa hoa nhỉ?',
    guide='Bên nào còn thừa hoa sau khi ghép đôi?',
    after='Vừa lúc ấy, mấy chú ong bay tới tìm hoa.')
add(1,3,'Đón thêm ong nhỏ','Có 6 chú ong trên cành. Thêm 3 chú bay đến. Mỗi chú cần một chỗ đậu. Cả đàn cần mấy chỗ đậu?','objects',[N('Chỗ đậu',9,'6+3')],'Mỗi chú ong cần một chỗ. Bắt đầu từ 6 rồi đếm thêm 3 lần, em được 7, 8, 9. Cần tất cả 9 chỗ đậu.','Giữ số 6 rồi đếm thêm 3.',a=6,b=3,mode='add',
    dialogue='Mỗi chú ong cần một chỗ đậu riêng đấy!',
    guide='Đếm thêm một lần cho mỗi chú ong mới đến.',
    after='Đàn ong đậu yên. An trông thấy một giỏ táo dưới gốc cây.')
add(1,4,'Giỏ táo mang về','Giỏ có 9 quả táo. Nếp lấy đi 4 quả. Trong giỏ còn mấy quả?','objects',[N('Quả còn lại',5,'9-4')],'Trong 9 quả táo, Nếp lấy đi 4 quả nên còn 9 − 4 = 5 quả. Thử đặt lại 4 quả, em thấy 5 + 4 = 9 quả như ban đầu.','Che 4 quả rồi đếm phần chưa che.',a=9,b=4,mode='take',
    dialogue='Tớ mang ít táo sang luống bên kia cho các bạn nhé.',
    guide='Đếm cả số táo còn lại và số táo Nếp đã lấy. Có đủ 9 quả không?')
add(1,5,'Tấm biển bị xoay','Cổng vườn cần một tấm biển hình vuông. Em chọn giúp An nhé.','shapes',[N('Tấm biển',3,'3',lo=1,hi=3,labels={1:'Hình tròn',2:'Tam giác',3:'Hình vuông xoay'})],'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông; xoay hình không đổi các đặc điểm ấy.','Đếm cạnh và nhìn góc, đừng chỉ nhìn hướng đặt.',shapes=['circle','triangle','square'],targetSides=4,
    dialogue='Gió xoay nghiêng cả mấy tấm biển rồi!',
    guide='Tìm hình có 4 cạnh bằng nhau và 4 góc vuông.',
    after='Tìm thấy biển rồi! Giờ cần bó que để dựng biển.')
add(1,6,'Bó que của Nếp','An có 14 que. Cứ 10 que thì bó lại. Được mấy bó và còn mấy que lẻ?','place',[field('a','Bó 10 que',1,'floor(14/10)',lo=0,hi=3),field('b','Que lẻ',4,'Mod(14,10)',lo=0,hi=9)],'Lấy 10 que trong 14 que để buộc thành một bó. Còn lại 14 − 10 = 4 que, chưa đủ bó tiếp. Vậy có 1 bó và 4 que lẻ.','Cứ đủ 10 que thì bó lại.',target=14,base=10,
    dialogue='Tớ sẽ buộc dây quanh từng bó. Cậu đếm giúp tớ nhé!',
    guide='Đếm số que chưa đủ để buộc thêm một bó.',
    after='An cầm bó que, còn Nếp đi tìm sỏi.')
add(1,7,'Sỏi chèn chân biển','An nhặt được 8 viên sỏi. Nếp mang thêm 5 viên. Cả hai có mấy viên sỏi?','objects',[N('Tổng số viên',13,'8+5')],'An có 8 viên sỏi. Lấy 2 trong 5 viên của Nếp để ghép cho đủ 10 viên. Còn 3 viên nữa, nên cả hai có 10 + 3 = 13 viên sỏi.','8 còn thiếu 2 để thành 10.',a=8,b=5,mode='add',
    dialogue='Chân biển còn lung lay. Mình chèn thêm sỏi nhé!',
    guide='Lấy vài viên trong 5 viên để đủ 10 rồi đếm tiếp.',
    after='Biển hết lung lay. Nếp mở túi táo mời các bạn.')
add(1,8,'Nếp chia táo cho các bạn','Nếp có 13 quả táo. Nếp tặng các bạn 5 quả. Nếp còn mấy quả?','objects',[N('Quả còn lại',8,'13-5')],'Tặng 3 quả trước, Nếp còn 10 quả. Để tặng đủ 5 quả, Nếp tặng thêm 2 quả. Trong túi còn 10 − 2 = 8 quả táo.','Tách 5 thành 3 và 2.',a=13,b=5,mode='take',
    dialogue='Mướp cứ nhìn theo túi táo của tớ kìa!',
    guide='Bớt 3 quả trước cho còn 10. Em còn phải bớt mấy quả nữa?')
add(1,9,'Địa chỉ vườn 47','Vườn ở nhà số 47. Số 47 có mấy chục và mấy đơn vị?','place',[field('a','Chục',4,'floor(47/10)',lo=0,hi=9),field('b','Đơn vị',7,'Mod(47,10)',lo=0,hi=9)],'Đọc 47 là bốn mươi bảy. Bốn mươi là 4 chục. Bảy là 7 đơn vị. Em điền 4 vào ô chục và 7 vào ô đơn vị.','Đọc chục trước, đơn vị sau.',target=47,base=10,
    dialogue='Khách đến tưới cây sẽ nhìn số trên cổng để tìm vườn.',
    guide='Trong số 47, chữ số nào đứng ở hàng chục?',
    after='An gắn số lên biển. Nếp đẩy hai thùng lá tới.')
add(1,10,'Gộp hai thùng lá','Thùng thứ nhất có 34 chiếc lá. Thùng thứ hai có 25 chiếc lá. Cả hai thùng có bao nhiêu chiếc lá?','place',[field('a','Chục của tổng',5,'floor((34+25)/10)',lo=0,hi=9),field('b','Đơn vị của tổng',9,'Mod(34+25,10)',lo=0,hi=9)],'Gộp 4 lá lẻ với 5 lá lẻ được 9 lá. Gộp 3 chục với 2 chục được 5 chục. Vậy cả hai thùng có 59 chiếc lá.','Cộng các chục với nhau, các đơn vị với nhau.',target=59,source='34 + 25',base=10,
    dialogue='Mình gom lá khô để phủ gốc cây nhé!',
    guide='Đếm riêng số lá lẻ rồi đếm số bó chục.',
    after='Lá đã phủ kín gốc. An tìm dây buộc lá cờ lên cổng.')
add(1,11,'Sợi dây cho cờ','Sợi dây nằm từ vạch 0 đến vạch 7 cm. Dây dài mấy xăng-ti-mét? Em kéo vạch đo đến cuối dây.','ruler',[N('Chiều dài (cm)',7,'7-0',hi=12)],'Từ vạch 0 đến vạch 1 là 1 cm. Đếm đến vạch 7 có 7 khoảng như vậy, nên sợi dây dài 7 cm.','Đọc số ở đầu dây khi đầu kia trùng vạch 0.',length=7,
    dialogue='Đầu dây vừa chạm vạch đầu của thước rồi.',
    guide='Mỗi khoảng giữa hai vạch liên tiếp dài 1 cm.',
    after='Lá cờ đã bay trên cổng. Chỉ còn hẹn giờ tưới cây nữa thôi.')
add(1,12,'Hẹn nhau tưới cây','Bây giờ là 7 giờ sáng. Sau 2 giờ nữa, các bạn sẽ tưới cây. Em chỉnh đồng hồ đến giờ hẹn nhé.','clock',[field('hour','Giờ',9,'7+2',lo=0,hi=11),field('minute','Phút',0,'0',lo=0,hi=59)],'7 giờ thêm 2 giờ là 9 giờ. Kim phút ở số 12, kim giờ ở số 9.','Kim phút của giờ đúng luôn chỉ 12.',source='7 giờ + 2 giờ',
    dialogue='Để tớ đặt chuông gọi cả nhóm!',
    guide='Cho kim giờ đi thêm 2 vạch số. Kim phút vẫn ở chỗ cũ.')

# Grade 2: delivery train, units, groups, and return change.
add(2,1,'Mã toa 306','Toa của Bình mang số 306. Em điền chữ số hàng trăm, hàng chục và hàng đơn vị.','digits',[field('a','Trăm',3,'floor(306/100)',hi=9),field('b','Chục',0,'Mod(floor(306/10),10)',hi=9),field('c','Đơn vị',6,'Mod(306,10)',hi=9)],'Đọc 306 là ba trăm linh sáu. Số này có 3 trăm, 0 chục và 6 đơn vị. Viết cả số 0 ở giữa để giữ đúng hàng cho chữ số 3.','Đừng bỏ số 0 giữa.',target=306,
    dialogue='Số toa trong sổ bị nhòe rồi. May quá, tớ vẫn đọc được số trên thành toa!',
    guide='Số này có 3 trăm, không có chục nào và còn 6 đơn vị.',
    after='Nếp tìm đúng toa khi xe hàng vừa tới.')
add(2,2,'Chuyển quà lên tàu','Trên tàu có 47 thùng quà. Bình chuyển thêm 28 thùng lên tàu. Bây giờ tàu có bao nhiêu thùng?','place',[field('a','Chục',7,'floor((47+28)/10)',hi=9),field('b','Đơn vị',5,'Mod(47+28,10)',hi=9)],'7 + 8 = 15: ghi 5 đơn vị, nhớ 1 chục; 4 + 2 + 1 = 7 chục. Tổng 75.','Nhớ cộng chục vừa đổi.',target=75,source='47 + 28',base=10,
    dialogue='Đếm cả số thùng trên xe vừa đến nữa nhé.',
    guide='Khi cộng các đơn vị, em có đủ 10 để đổi lấy một chục không?',
    after='Tàu đến bến nhỏ. Một nhóm bạn đã đợi sẵn để nhận quà.')
add(2,3,'Dỡ hàng ở bến nhỏ','Một toa có 52 thùng. Các bạn dỡ xuống 27 thùng. Trên toa còn bao nhiêu thùng?','place',[field('a','Chục',2,'floor((52-27)/10)',hi=9),field('b','Đơn vị',5,'Mod(52-27,10)',hi=9)],'Đổi 1 chục thành 10 đơn vị: 12 − 7 = 5, còn 4 chục trừ 2 chục được 2. Còn 25.','Hàng đơn vị có 2, chưa đủ để bớt 7.',target=25,source='52 − 27',base=10,
    dialogue='Tớ sẽ cập nhật sổ ngay khi dỡ hàng xong.',
    guide='Khi đổi 1 chục thành 10 đơn vị, hàng chục còn lại mấy chục?',
    after='Chỗ trống vừa đủ để kê ghế cho khách.')
add(2,4,'Ghế đôi trên tàu','Có 6 toa nhỏ. Mỗi toa cần 2 ghế. Bình phải chuẩn bị tất cả bao nhiêu ghế?','groups',[N('Tổng ghế',12,'6*2')],'Mỗi toa cần 2 ghế. Đếm thêm 2 cho mỗi toa, em được 2, 4, 6, 8, 10, 12. Vậy 6 toa cần 12 ghế.','Đếm mỗi toa là một nhóm.',groups=6,each=2,
    dialogue='Tớ muốn ngồi cạnh cửa sổ để ngắm cảnh!',
    guide='Cộng 2 cho mỗi toa, đủ 6 toa thì dừng.',
    after='Khách đã có chỗ ngồi. Trời tối dần, Nếp đi bật đèn.')
add(2,5,'Năm đèn trên một toa','Mỗi toa có 5 đèn. Cả 8 toa có bao nhiêu đèn?','groups',[N('Tổng đèn',40,'8*5')],'Ghép mỗi hai toa thành một cặp. Mỗi cặp có 5 + 5 = 10 đèn. Có 4 cặp nên cả tàu có 4 × 10 = 40 đèn.','Đếm cách 5 theo số toa.',groups=8,each=5,
    dialogue='Bật đèn lên để mọi người nhìn thấy đoàn tàu nào!',
    guide='Hai toa có 10 đèn. Có mấy cặp toa như thế?')
add(2,6,'Chia bánh cho hai đội','Bình chia đều 12 chiếc bánh cho 2 đội. Mỗi đội được mấy chiếc bánh?','groups',[N('Bánh mỗi đội',6,'12/2')],'Chia đều 12 bánh cho 2 đội, mỗi đội được 12 : 2 = 6 bánh. Gộp lại thì 6 + 6 = 12 bánh, vừa đủ.','Hai đội phải nhận bằng nhau.',groups=2,total=12,divide=True,
    dialogue='Hai đội cùng phụ bốc hàng. Mình mời các bạn ăn bánh nhé.',
    guide='Nếu gộp phần của hai đội lại, em phải có đúng 12 chiếc bánh.',
    after='Ăn bánh xong, hai đội giúp Nếp đóng hộp quà.')
add(2,7,'Hộp bi năm viên','Nếp xếp 35 viên bi vào các hộp. Mỗi hộp có 5 viên. Nếp dùng hết mấy hộp?','groups',[N('Số hộp',7,'35/5')],'Mỗi hộp đựng 5 viên. Đếm xem có bao nhiêu nhóm 5 trong 35, ta lấy 35 : 5 = 7. Nếp dùng hết 7 hộp.','Tìm số nhóm 5 trong 35.',each=5,total=35,divide=True,
    dialogue='Mỗi hộp chỉ vừa một hàng bi thôi.',
    guide='Lấy số hộp em chọn nhân với 5. Có đủ 35 viên không?',
    after='Bình cất các hộp bi rồi mở sổ kiểm vé.')
add(2,8,'Vé còn thiếu','Ga chỉ bán vé vào buổi sáng và buổi chiều. Cả ngày ga bán được 42 vé, trong đó có 17 vé bán vào buổi chiều. Buổi sáng ga bán được bao nhiêu vé?','balance',[field('x','Số còn thiếu',25,'42-17')],'Trong 42 vé cả ngày có 17 vé bán buổi chiều. Bớt 17 vé ấy đi, ta được 42 − 17 = 25 vé bán buổi sáng.','Dùng phép tính ngược.',a=1,b=17,rhs=42,
    dialogue='Ô bị nhòe là số vé bán buổi sáng.',
    guide='Điền số còn thiếu vào phép cộng □ + 17 = 42.',
    after='Đủ vé rồi! Bình ra xem đoạn ray mới.')
add(2,9,'Nối hai đoạn ray','Một đoạn ray dài 2 m. Đoạn kia dài 30 cm. Nối lại, đường ray dài bao nhiêu xăng-ti-mét?','ruler',[N('Tổng chiều dài (cm)',230,'2*100+30',hi=400)],'Mỗi mét có 100 cm nên 2 m là 200 cm. Cả hai đoạn ray đã cùng đơn vị, ta cộng 200 + 30 = 230 cm.','Đổi cùng đơn vị rồi cộng.',length=230,maxScale=400,source='2 m + 30 cm',
    dialogue='Hai đoạn ray nối liền nhau, không chồng lên nhau.',
    guide='Mỗi mét bằng 100 cm. Đổi đoạn dài hơn ra xăng-ti-mét trước.',
    after='Đường ray đã nối xong. Nếp mang nước tới cho cả đội.')
add(2,10,'Can nước ở ga','Can có 5 lít nước. Các bạn đã dùng 2 lít. Trong can còn mấy lít nước?','tank',[N('Nước còn (lít)',3,'5-2',hi=8)],'Trong can có 5 lít. Mỗi lần dùng 1 lít thì lượng nước bớt đi 1 lít. Dùng 2 lít, trong can còn 5 − 2 = 3 lít nước.','Đây là dung tích, cùng đơn vị lít.',capacity=5,source='5 lít − 2 lít',
    dialogue='Tớ muốn biết trong can còn đủ nước cho chặng sau không.',
    guide='Số lít đã dùng cộng với số lít còn lại phải bằng 5.')
add(2,11,'Chuyến tàu sau nửa giờ','Bây giờ là 8 giờ 15 phút. Sau 30 phút nữa tàu chạy. Em chỉnh đồng hồ đến giờ tàu chạy.','clock',[field('hour','Giờ',8,'8',lo=0,hi=11),field('minute','Phút',45,'15+30',lo=0,hi=59)],'Giữ kim giờ trong khoảng từ 8 đến 9. Sau 30 phút, kim phút đi nửa vòng từ số 3 đến số 9. Lúc đó là 8 giờ 45 phút.','Một giờ có 60 phút.',source='8:15 + 30 phút',
    dialogue='Mình chỉnh đồng hồ để khách biết lúc nào lên tàu nhé.',
    guide='Sau nửa giờ, kim phút đi được nửa vòng.',
    after='Nếp treo đồng hồ cạnh chỗ gắn biển chỉ đường.')
add(2,12,'Tấm biển bốn cạnh','Trong các tấm biển, em chọn tấm có 4 cạnh thẳng nhé.','shapes',[N('Biển',3,'3',lo=1,hi=3,labels={1:'Hình tròn',2:'Tam giác',3:'Chữ nhật'})],'Dùng ngón tay đi một vòng theo viền tấm biển. Hình chữ nhật có 4 cạnh thẳng. Đường chéo nằm bên trong nên em không đếm đường đó.','Đếm các cạnh đi quanh ngoài.',shapes=['circle','triangle','rectangle'],targetSides=4,
    dialogue='Biển đón khách có bốn cạnh thẳng. Nó nằm ở đâu nhỉ?',
    guide='Đi một vòng quanh mỗi hình và đếm các cạnh.',
    after='Mũi tên trên biển dẫn tới toa chở táo.')
add(2,13,'Bảng táo trong toa','Trên bảng có 4 hình quả táo. Mỗi hình thay cho 2 quả táo thật trên tàu. Toa tàu chở mấy quả táo?','pictograph',[N('Số quả',8,'4*2')],'Mỗi hình thay cho 2 quả táo. Bảng có 4 hình, nên số táo thật là 2 + 2 + 2 + 2 = 8 quả.','Đọc chú giải trước khi đếm.',icons=4,scale=2,
    dialogue='Một hình trên bảng thay cho cả đôi táo đấy!',
    guide='Đếm thêm 2 mỗi lần em chỉ vào một hình.',
    after='Bình đặt giỏ táo cạnh hộp thẻ trò chơi.')
add(2,14,'Hộp thẻ một màu','Hộp chỉ có 5 thẻ đỏ. Nếu rút một thẻ, việc rút được thẻ xanh là không thể, có thể hay chắc chắn?','chance',[N('Rút xanh',0,'0',lo=0,hi=2,labels={0:'Không thể',1:'Có thể',2:'Chắc chắn'})],'Không có thẻ xanh trong hộp nên rút xanh là không thể.','Xem màu nào thật sự có trong hộp.',red=5,blue=0,initial=1,
    dialogue='Bạn nào rút được thẻ xanh sẽ được đi trước.',
    guide='Muốn rút được thẻ xanh thì trong hộp phải có gì?')

# Grade 3: travelling post office and field camp.
add(3,1,'Đường đến trại dài bao xa?','Từ bưu điện đến trại dài 34 567 m. Em làm tròn đến hàng nghìn mét rồi đổi ra ki-lô-mét. Biết 1 km bằng 1 000 m, em ghi số nào lên biển chỉ đường?','digits',[N('Khoảng cách trên biển (km)',35,'floor((34567+500)/1000)',hi=60)],'Trong 34 567, chữ số hàng trăm là 5 nên ta tăng số nghìn từ 34 lên 35. Kết quả làm tròn là 35 000 m. Vì 35 000 m bằng 35 km nên em nhập 35.','Xem hàng trăm, không làm tròn từng chữ số.',target=35000,source='34 567 → hàng nghìn',multiplier=1000,
    dialogue='Biển chỉ đường còn trống. Chú đưa thư nhờ tớ ghi số ki-lô-mét gần đúng từ đây đến trại.',
    guide='Nếu chữ số hàng trăm từ 5 trở lên, em thêm 1 vào số nghìn.',
    after='Nhìn thấy biển, đoàn xe chở hàng rẽ vào bến.')
add(3,2,'Bảy xe tám kiện','Có 7 xe chở hàng. Mỗi xe chở 8 kiện. Cả đoàn chở bao nhiêu kiện hàng?','groups',[N('Kiện hàng',56,'7*8')],'Mỗi xe có 8 kiện. Tính 5 kiện mỗi xe trước được 7 × 5 = 35 kiện. Còn 3 kiện mỗi xe, tức 7 × 3 = 21 kiện. Tất cả là 35 + 21 = 56 kiện.','Chia phép nhân thành phần quen thuộc.',groups=7,each=8,
    dialogue='Tớ sẽ đánh dấu mỗi xe sau khi đếm xong.',
    guide='Có thể tính số kiện trên 5 xe rồi cộng số kiện trên 2 xe nữa.',
    after='Các kiện đã vào kho. Bình lấy tem để gửi thư báo tin.')
add(3,3,'Tem theo từng trăm','Bưu điện có 4 tập tem. Mỗi tập có 123 con tem. Bốn tập có tất cả bao nhiêu con tem?','machine',[N('Tổng tem',492,'123*4',hi=700)],'Mỗi tập có 1 trăm, 2 chục và 3 con tem lẻ. Bốn tập có 400 + 80 + 12 = 492 con tem.','Tách theo hàng rồi cộng.',tokens=['100×4','20×4','3×4'],source='123 × 4',
    dialogue='Chú đưa thư bảo đếm tem theo tập sẽ nhanh hơn.',
    guide='Tính riêng 4 lần 100, 4 lần 20 và 4 lần 3 rồi cộng lại.',
    after='Tem đã đủ. Giờ đến lượt các bạn lên xe.')
add(3,4,'Xe cho tất cả các bạn','Có 29 bạn đi trại. Mỗi xe chở được nhiều nhất 4 bạn. Cần ít nhất bao nhiêu xe để chở hết các bạn?','groups',[N('Số xe',8,'ceiling(Rational(29,4))')],'Xếp đủ 4 bạn mỗi xe thì 7 xe chỉ chở được 28 bạn. Bạn thứ 29 vẫn cần một chỗ, nên phải thêm 1 xe. Cần ít nhất 8 xe.','Mọi bạn đều phải có chỗ ngồi.',total=29,each=4,capacity=True,
    dialogue='Đừng để bạn cuối hàng phải đứng lại ở bến nhé!',
    guide='Nếu còn bạn chưa có chỗ thì phải thêm một xe, dù xe đó chưa đầy.',
    after='Chiếc xe cuối đã đón đủ người. Các đội tập trung nhận hàng.')
add(3,5,'Cổng có ngoặc','Có 2 đội ở bến và 4 đội ở trại. Chú đưa thư chia 24 kiện hàng cho tất cả các đội, đội nào cũng nhận như nhau. Mỗi đội nhận mấy kiện?','machine',[N('Kiện mỗi đội',4,'24/(2+4)')],'Phải tính cả các đội ở bến và ở trại. Có 2 + 4 = 6 đội. Chia đều 24 kiện cho 6 đội, mỗi đội nhận 24 : 6 = 4 kiện.','Ngoặc đổi cách nhóm phép tính.',tokens=['2+4','24 : …'],source='24 : (2 + 4)',
    dialogue='Hai đội ở bến và bốn đội ở trại đều nhận phần như nhau.',
    guide='Trong phép tính 24 : (2 + 4), số trong ngoặc cho biết điều gì?')
add(3,6,'Mua sổ cho trạm','Các quyển sổ đều có cùng giá. An mua 3 quyển hết 21 nghìn đồng. Bình muốn mua 5 quyển. Bình cần trả bao nhiêu nghìn đồng?','groups',[N('Giá 5 sổ (nghìn đồng)',35,'21/3*5',hi=60)],'Ba quyển sổ giá như nhau nên một quyển giá 21 : 3 = 7 nghìn đồng. Mua 5 quyển hết 7 × 5 = 35 nghìn đồng.','Tìm giá một sổ trước.',groups=5,each=7,source='3 sổ: 21 nghìn; mua 5 sổ',
    dialogue='Mỗi đội muốn có một quyển sổ để ghi đường đi.',
    guide='Chia số tiền cho 3 rồi nhân giá một quyển với 5.',
    after='An tìm thấy trong túi sổ một gói huy hiệu dành cho các đội.')
add(3,7,'Quà cho một phần tư đội','Có 20 huy hiệu. Đội mang bản đồ nhận 1/4 số huy hiệu đó. Đội nhận bao nhiêu huy hiệu?','fraction',[field('n','Huy hiệu cần lấy',5,'20/4')],'Một phần tư nghĩa là chia đều thành 4 phần rồi lấy 1 phần. Mỗi phần có 20 : 4 = 5 huy hiệu. Đội mang bản đồ nhận 5 huy hiệu.','Mẫu số nói số phần bằng nhau.',source='1/4 của 20',total=20,denominator=4,
    dialogue='Mình dành một phần huy hiệu cho đội mang bản đồ.',
    guide='Chia đều 20 huy hiệu thành 4 nhóm rồi lấy một nhóm.',
    after='Đội đeo huy hiệu dẫn mọi người đến khu cắm trại.')
add(3,8,'Hàng rào trại','Khu trại hình chữ nhật dài 6 m, rộng 4 m. Cần bao nhiêu mét dây để rào kín khu trại?','rectangle',[N('Hàng rào (m)',20,'2*(6+4)',hi=40)],'Dây rào đi dọc hai cạnh dài và hai cạnh rộng. Cộng bốn cạnh được 6 + 4 + 6 + 4 = 20 m dây.','Đi quanh đủ bốn cạnh.',width=6,height=4,measure='perimeter',
    dialogue='Mình căng dây kín một vòng quanh trại nhé.',
    guide='Có hai cạnh dài 6 m và hai cạnh dài 4 m.',
    after='Hàng rào đã xong. Bình xách những tấm thảm vào lều.')
add(3,9,'Thảm trải lều','Sàn lều hình chữ nhật dài 8 m, rộng 3 m. Cần bao nhiêu tấm thảm hình vuông cạnh 1 m để phủ kín sàn mà không chồng lên nhau?','rectangle',[N('Diện tích (m²)',24,'8*3',hi=40)],'Xếp 8 tấm thảm vuông thành một hàng dọc theo chiều dài. Cần 3 hàng như thế để phủ hết chiều rộng. Số thảm cần dùng là 8 × 3 = 24 tấm.','Đếm hàng nhân số ô mỗi hàng.',width=8,height=3,measure='area',
    dialogue='Các tấm thảm phải nằm sát nhau, không chồng lên nhau.',
    guide='Xếp 3 hàng, mỗi hàng có số tấm bằng chiều dài tính theo mét.',
    after='Lều đã sẵn sàng. An cân kiện hàng còn lại ở cửa lều.')
add(3,10,'Cân hàng đổi nhãn','Kiện hàng nặng 2 kg 50 g. Em ghi bao nhiêu gam lên nhãn?','digits',[N('Khối lượng (g)',2050,'2*1000+50',hi=3000)],'Mỗi ki-lô-gam bằng 1.000 g. Đổi 2 kg thành 2.000 g rồi cộng thêm 50 g. Trên nhãn cần ghi 2.050 g.','Không đổi 50 g thành 500 g.',target=2050,source='2 kg 50 g',
    dialogue='Máy in nhãn chỉ nhận số gam thôi.',
    guide='Đổi 2 kg ra gam rồi cộng thêm 50 g.')
add(3,11,'Bưu điện qua giờ tròn','Xe rời bến lúc 8 giờ 45 phút và đi hết 30 phút. Em chỉnh đồng hồ đến giờ xe tới trạm.','clock',[field('hour','Giờ',9,'9',lo=0,hi=11),field('minute','Phút',15,'Mod(8*60+45+30,60)',lo=0,hi=59)],'Từ 8 giờ 45 phút đến 9 giờ là 15 phút. Xe đi 30 phút nên còn đi thêm 15 phút nữa. Xe tới trạm lúc 9 giờ 15 phút.','Đổi qua giờ tròn khi phút đủ 60.',source='8:45 + 30 phút',
    dialogue='Tớ quên ghi giờ đến trạm vào nhật ký rồi!',
    guide='Từ 8 giờ 45 phút đến 9 giờ là bao lâu? Sau đó còn đi mấy phút nữa?',
    after='Đúng lúc cả đoàn dừng xe ăn trưa, Bình mở túi tiền.')
add(3,12,'Ngân sách bữa trưa','An có 50 nghìn đồng. An mua 3 suất ăn, mỗi suất 8 nghìn đồng. An còn bao nhiêu nghìn đồng?','machine',[N('Tiền còn (nghìn đồng)',26,'50-3*8',hi=60)],'Ba suất ăn hết 3 × 8 = 24 nghìn đồng. Lấy số tiền mang theo trừ số đã trả, An còn 50 − 24 = 26 nghìn đồng.','Tính tiền mua trước rồi trừ.',tokens=['3×8','50 − …'],source='50 − 3 × 8',
    dialogue='Mình phải để dành tiền mua vé về nữa.',
    guide='Trừ giá của cả 3 suất khỏi số tiền ban đầu.',
    after='Gấp sổ chi tiêu lại, An giúp Bình kiểm tra bản vẽ lều.')
add(3,13,'Ê ke trên bàn vẽ','Em chỉnh hai cạnh trên hình để tạo một góc vuông. Góc ấy có số đo bao nhiêu độ?','angle',[N('Góc (độ)',90,'90',hi=180)],'Đặt đỉnh góc vuông của êke vào đỉnh góc cần đo. Cho một cạnh của góc vuông trùng với một cạnh của góc trên hình. Khi hai cạnh còn lại cũng trùng nhau, góc trên hình bằng 90°.','Góc vuông bằng một phần tư vòng.',given=90,
    dialogue='Góc lều phải vừa khít góc vuông trên ê ke.',
    guide='Một vòng tròn có 360°. Chia đều một vòng thành 4 góc.',
    after='Bản vẽ đã khớp. Ngoài sân, ba nhóm mang chai về điểm tập kết.')
add(3,14,'Ba nhóm thu gom','Ba nhóm lần lượt thu được 8, 10 và 12 chai. Cả ba nhóm thu được bao nhiêu chai? Nhóm cuối nhiều hơn nhóm đầu mấy chai?','chart',[field('n','Tổng chai',30,'8+10+12'),field('d','Chênh cuối − đầu',4,'12-8')],'Cộng cả 3 nhóm được 8 + 10 + 12 = 30 chai. Để tìm số chai nhiều hơn, chỉ so nhóm cuối với nhóm đầu. Hiệu là 12 − 8 = 4 chai.','Đọc số trên từng cột.',values=[8,10,12],
    dialogue='Mình ghi cả số chai thu được và mức chênh lệch nhé.',
    guide='Cộng số chai của ba nhóm. Sau đó lấy số chai nhóm cuối trừ số chai nhóm đầu.')

# Grade 4: five chapters, covering all 22 original M01..M22 topics.
add(4,1,'Đóng thùng có dư','Có 58 món đồ. Mỗi thùng đầy chứa 7 món. Xếp được bao nhiêu thùng đầy và còn dư mấy món?','division',[field('q','Thùng đầy',8,'floor(58/7)'),field('r','Vật dư',2,'Mod(58,7)',hi=6)],'Tám thùng đầy chứa 8 × 7 = 56 món. Còn 58 − 56 = 2 món, chưa đủ xếp đầy thùng thứ chín. Vậy có 8 thùng đầy và dư 2 món.','Số dư không được lớn hơn hoặc bằng số chia.',total=58,divisor=7,
    dialogue='Mỗi thùng vừa đủ 7 món. Tớ sẽ đóng nắp từng thùng đầy, cậu đếm giúp tớ số món còn ở ngoài nhé.',
    guide='Chia 58 cho 7. Kiểm tra bằng cách nhân số thùng đầy với 7 rồi cộng số dư.',
    after='Nếp đánh dấu thùng cuối rồi đọc mã kho.')
add(4,2,'Mã kho một triệu','Trong mã kho 1.234.567, chữ số 3 có giá trị bao nhiêu?','digits',[N('Giá trị chữ số 3',30000,'3*10**4',hi=90000)],'Đếm từ bên phải, chữ số 3 đứng ở vị trí thứ năm, tức hàng chục nghìn. Giá trị của chữ số ấy là 3 × 10.000 = 30.000.','Đếm hàng từ phải sang trái.',target=30000,source='1.234.567 · chữ số 3',
    dialogue='Mã kho có nhiều chữ số. Mình cần đọc đúng giá trị ghi ở từng hàng.',
    guide='Đếm từ hàng đơn vị đến vị trí của chữ số 3 rồi nhân 3 với giá trị một đơn vị của hàng đó.',
    after='Cửa kho mở ra, để lộ bảng điều khiển máy nâng.')
add(4,3,'Máy nâng có ngoặc','Tính giá trị của biểu thức (36 + 24) : 6 × 2 rồi nhập kết quả vào máy.','machine',[N('Kết quả',20,'(36+24)/6*2',hi=40)],'36 + 24 = 60; 60 : 6 = 10; 10 × 2 = 20. Nhân chia cùng mức làm từ trái sang phải.','Ngoặc trước, nhân chia từ trái sang phải.',tokens=['36+24',':6','×2'],source='(36 + 24) : 6 × 2',
    dialogue='Máy nâng chỉ chạy khi mình tính đúng lệnh trên màn hình.',
    guide='Sau khi tính trong ngoặc, thực hiện phép chia trước rồi mới nhân với 2.',
    after='Máy nâng đưa cánh buồm lên ngang tầm mắt.')
add(4,4,'Góc mở cánh buồm','Bản vẽ ghi góc mở của buồm là 120°. Em chỉnh góc trên mô hình cho khớp.','angle',[N('Góc mở (độ)',120,'120',hi=180)],'120° lớn hơn 90° và nhỏ hơn 180°, là góc tù.','Góc tù nằm giữa góc vuông và góc bẹt.',given=120,
    dialogue='Mình cần mở buồm đúng như trên bản vẽ.',
    guide='Quay quá một góc vuông thêm 30°.',
    after='Buồm đã mở. Kiện hàng đầu tiên đang chờ lên cân.')
add(4,5,'Hàng nặng ở bến','Kiện hàng nặng 2 tấn 35 kg. Trên cân sẽ hiện bao nhiêu ki-lô-gam?','digits',[N('Khối lượng (kg)',2035,'2*1000+35',hi=4000)],'Đổi 2 tấn thành 2 × 1.000 = 2.000 kg. Phần 35 kg đã đúng đơn vị, ta cộng thêm một lần. Cân chỉ 2.035 kg.','Giữ nguyên 35 kg sau khi đổi tấn.',target=2035,source='2 tấn 35 kg',
    dialogue='Cân ở bến chỉ hiện ki-lô-gam.',
    guide='Đổi mỗi tấn thành 1.000 kg rồi cộng thêm 35 kg.')
add(4,6,'Máy đếm qua số không','Kho có 10.002 thùng hàng. Sau khi chuyển đi 3.578 thùng, kho còn bao nhiêu thùng?','machine',[N('Thùng còn',6424,'10002-3578',hi=12000)],'10.002 − 3.578 = 6.424. Có thể kiểm bằng 6.424 + 3.578 = 10.002.','Khi đổi qua hàng có số 0, theo dõi từng hàng.',source='10.002 − 3.578',tokens=['10.002','−3.578'],
    dialogue='Đếm lại kho sau chuyến chuyển hàng sáng nay nhé.',
    guide='Lấy số thùng còn lại cộng số đã chuyển đi để kiểm tra.',
    after='Bình ghi số thùng còn lại, An kiểm đếm đợt hàng mới.')
add(4,7,'Nhân lô vật tư','Bến tàu nhận 36 kiện hàng. Mỗi kiện có 24 món. Có tất cả bao nhiêu món?','rectangle',[N('Tổng món',864,'24*36',hi=1200)],'Tách 36 kiện thành 30 kiện và 6 kiện. Hai nhóm có 24 × 30 = 720 món và 24 × 6 = 144 món. Cả bến nhận 720 + 144 = 864 món.','Tách 36 thành 30 và 6.',width=24,height=36,measure='product',
    dialogue='Tớ đếm kiện, cậu tính số món ở bên trong nhé!',
    guide='Tính số món trong 30 kiện và 6 kiện rồi cộng lại.',
    after='An lấy các thùng rỗng ra để chia hàng.')
add(4,8,'Chia hàng hai chữ số','Chia đều 864 món đồ vào 24 thùng. Mỗi thùng được bao nhiêu món? Còn dư mấy món?','division',[field('q','Món mỗi thùng',36,'864/24',hi=60),field('r','Số dư',0,'Mod(864,24)',hi=23)],'Xếp 30 món vào mỗi thùng trước thì dùng 24 × 30 = 720 món. Còn 144 món, mỗi thùng thêm 144 : 24 = 6 món. Mỗi thùng có 36 món và không còn dư.','Ước lượng 864 gần 24 × 36.',total=864,divisor=24,
    dialogue='Mỗi thùng phải có cùng số món để dễ kiểm hàng.',
    guide='Nhân số món trong mỗi thùng với 24 rồi so với 864. Nếu chia hết, ghi số dư là 0.',
    after='Máy đóng thùng chạy xong, Nếp mang ba giỏ quả tới.')
add(4,9,'San đều ba giỏ','Ba giỏ có lần lượt 8, 12 và 16 quả. Nếu chia đều lại, mỗi giỏ có mấy quả?','chart',[N('Trung bình mỗi giỏ',12,'(8+12+16)/3')],'Gộp ba giỏ được 8 + 12 + 16 = 36 quả. Chia lại thành 3 phần bằng nhau, mỗi giỏ có 36 : 3 = 12 quả.','Tổng chia số giỏ, không lấy trung bình hai đầu nếu chưa kiểm.',values=[8,12,16],mean=True,
    dialogue='Chia lại để ba đội có phần trái cây bằng nhau nhé.',
    guide='Tổng số quả giữ nguyên dù ta chuyển quả giữa các giỏ.',
    after='Mỗi đội nhận một giỏ rồi cùng ghé quầy bán hộp.')
add(4,10,'Phiếu mua bảy hộp','Mua 4 hộp hết 28 nghìn đồng. Nếu giá mỗi hộp không đổi, mua 7 hộp hết bao nhiêu nghìn đồng?','groups',[N('Tiền 7 hộp (nghìn)',49,'28/4*7',hi=80)],'Tìm giá một hộp trước. Mỗi hộp giá 28 : 4 = 7 nghìn đồng. Vậy 7 hộp giá 7 × 7 = 49 nghìn đồng.','Rút về một hộp trước.',groups=7,each=7,source='4 hộp: 28 nghìn; cần 7 hộp',
    dialogue='Mình cần thêm hộp để cất linh kiện cho buồm.',
    guide='Tính giá một hộp trước, sau đó nhân với số hộp cần mua.')
add(4,11,'Tấm nhãn diện tích','Tấm vải phủ buồm có diện tích 3 m². Diện tích đó bằng bao nhiêu dm²?','rectangle',[N('Diện tích (dm²)',300,'3*100',hi=500)],'Hình vuông cạnh 1 m có mỗi cạnh dài 10 dm. Bên trong có 10 × 10 = 100 ô vuông diện tích 1 dm². Vậy 3 m² bằng 3 × 100 = 300 dm².','Đổi diện tích dùng hệ số 100 mỗi bậc.',width=30,height=10,measure='area',source='3 m² → dm²',
    dialogue='Trên cuộn vải, diện tích được ghi bằng đề-xi-mét vuông.',
    guide='Một hình vuông cạnh 1 m gồm 10 hàng, mỗi hàng 10 ô vuông cạnh 1 dm.',
    after='Nếp trải vải dọc theo hai thanh của khung.')
add(4,12,'Giao nhau trên hải đồ','Hai đường thẳng cắt nhau tạo thành một góc vuông. Nhập số đo góc đó và chọn quan hệ giữa hai đường thẳng.','angle',[N('Góc (độ)',90,'90',hi=180),field('relation','Quan hệ',1,'1',lo=0,hi=1,labels={0:'Song song',1:'Vuông góc'})],'Hai đường cắt nhau tạo góc 90° thì vuông góc; hai đường song song không có điểm chung trong mặt phẳng.','Kiểm góc ở giao điểm.',given=90,
    dialogue='Nhìn chỗ giao nhau của hai đường trên bản vẽ này!',
    guide='Góc vuông bằng một phần tư vòng tròn. Hai đường tạo góc ấy có tên gọi gì?',
    after='Hai đường dẫn giúp An đặt đúng tâm của mảnh vải hình thoi.')
add(4,13,'Mảnh buồm hình thoi','Mảnh vải hình thoi có hai đường chéo dài 6 m và 8 m. Diện tích mảnh vải là bao nhiêu mét vuông?','diamond',[N('Diện tích (m²)',24,'6*8/2',hi=50)],'Diện tích hình thoi bằng nửa tích hai đường chéo. Nhân 6 với 8 rồi chia đôi, ta được 6 × 8 : 2 = 24 m² vải.','Hai đường chéo khác với hai cạnh.',d1=6,d2=8,
    dialogue='Đo đường chéo sẽ dễ hơn đo chiều cao của mảnh vải này.',
    guide='Hình thoi chiếm một nửa hình chữ nhật có hai kích thước bằng hai đường chéo ấy.',
    after='Vải đã cắt xong. Ba bến lần lượt báo số kiện gửi đến.')
add(4,14,'Nhật ký bến cảng','Ba bến lần lượt nhận 12, 18 và 15 kiện. Tính tổng số kiện và chênh lệch giữa bến nhận nhiều nhất với bến nhận ít nhất.','chart',[N('Tổng kiện',45,'12+18+15'),field('d','Chênh lớn nhất − nhỏ nhất',6,'18-12')],'Ba bến nhận tất cả 12 + 18 + 15 = 45 kiện. Bến nhận nhiều nhất có 18 kiện, ít nhất có 12 kiện. Hai bến chênh nhau 18 − 12 = 6 kiện.','Đọc đơn vị kiện ở các cột.',values=[12,18,15],
    dialogue='Tớ muốn biết bến nào cần thêm người dỡ hàng.',
    guide='Để tìm chênh lệch, lấy số lớn nhất trừ số nhỏ nhất trong ba số đã cho.')
add(4,15,'Ba phần trong tám','Dải giấy được chia thành 8 phần bằng nhau, trong đó 3 phần được tô màu. Viết phân số chỉ phần đã tô.','fraction',[field('n','Tử số',3,'3',hi=8),field('d','Mẫu số',8,'8',lo=1,hi=12)],'Mẫu số 8 cho biết dải giấy được chia thành 8 phần bằng nhau. Tử số 3 cho biết đã tô 3 phần. Phần đã tô là 3/8 dải giấy.','Mẫu đếm toàn bộ số phần; tử đếm số phần lấy.',source='Lấy 3 trong 8 phần',denominator=8,
    dialogue='Bình đã tô một số ô trên dải giấy. Phần được tô cho biết mình đã đi được bao nhiêu phần đường.',
    guide='Mẫu số đếm tất cả các phần bằng nhau. Tử số đếm các phần được tô.',
    after='Bình ghép dải giấy với một dải có vạch chia khác.')
add(4,16,'Hai cách chia cùng một quãng đường','Một đoạn đường chiếm 3/4 dải giấy. Nếu chia dải giấy thành 8 phần bằng nhau, đoạn đường đó chiếm mấy phần?','fraction',[N('Tử số trên mẫu 8',6,'3*8/4',hi=8)],'Chia đôi mỗi phần tư, cả dải có 8 phần bằng nhau. Ba phần tư ban đầu trở thành 3 × 2 = 6 phần tám. Em điền 6.','Một phần tư bằng hai phần tám.',source='3/4 = ?/8',denominator=8,
    dialogue='Hai bản đồ cùng một tuyến nhưng chia vạch khác nhau.',
    guide='Từ 4 phần thành 8 phần, mỗi phần cũ được tách thành mấy phần mới?',
    after='Các vạch đã trùng nhau. An quay sang xem hai bình nước.')
add(4,17,'Bình nào nhiều nước hơn?','Hai bình có cùng dung tích, lần lượt chứa 3/8 và 5/8 bình nước. Chọn dấu <, > hoặc = giữa hai phân số theo thứ tự trên.','fractionCompare',[N('3/8 … 5/8',-1,'sign(Rational(3,8)-Rational(5,8))',lo=-1,hi=1,labels={-1:'<',0:'=',1:'>'})],'Hai bình cùng dung tích và đều được chia thành 8 phần bằng nhau. Lấy 3 phần thì ít hơn lấy 5 phần, nên 3/8 < 5/8.','Các phần đang cùng kích thước.',a=3,b=5,d=8,
    dialogue='Mình lấy bình nhiều nước hơn cho chuyến đi nhé.',
    guide='Mỗi phần tám lớn như nhau. Chỉ cần so số phần ở hai bình.',
    after='Nếp đặt bình đã chọn cạnh hai phần nước dự trữ.')
add(4,18,'Gộp nước cùng vạch','Lượng nước trong bình bằng 2/7 dung tích bình. Rót thêm lượng nước bằng 3/7 dung tích bình. Bây giờ nước chiếm mấy phần bảy bình?','fraction',[N('Tử số tổng (mẫu 7)',5,'2+3',hi=7)],'Mỗi phần vẫn là một phần bảy của bình. Có 2 phần, rót thêm 3 phần được 5 phần. Vậy 2/7 + 3/7 = 5/7 bình.','Không cộng hai mẫu.',source='2/7 + 3/7',denominator=7,
    dialogue='Mình gộp hai phần nước dự trữ vào một bình.',
    guide='Mỗi phần vẫn bằng 1/7 bình. Hãy cộng số phần đã có và số phần mới rót.')
add(4,19,'Phần của tấm bản đồ','Vùng biển chiếm 2/3 tấm bản đồ. Khu vực cần xem chiếm 3/4 vùng biển. Khu vực đó chiếm bao nhiêu phần tấm bản đồ? Viết phân số tối giản.','fraction',[field('n','Tử số',1,'numer(Rational(3,4)*Rational(2,3))',hi=12),field('d','Mẫu số',2,'denom(Rational(3,4)*Rational(2,3))',lo=1,hi=12)],'Chia bản đồ thành 3 phần bằng nhau rồi chia mỗi phần thành 4 ô. Biển chiếm 2 trong 3 phần, tức 8 trong 12 ô. Lấy 3/4 của 8 ô là 6 ô, bằng 6/12 = 1/2 bản đồ.','Nhân tử với tử, mẫu với mẫu rồi rút gọn.',source='3/4 × 2/3',denominator=12,
    dialogue='Hải đăng nằm trong vùng được khoanh trên bản đồ.',
    guide='Chia phần 2/3 thành 4 phần bằng nhau rồi lấy 3 phần.',
    after='Đã thấy vị trí hải đăng. Cả nhóm chuẩn bị nước cho hành trình.')
add(4,20,'Chia phần cho đội','Bình còn 3/4 lượng nước khi đầy. Một ca đầy chứa được 1/2 bình nước. Lượng nước còn lại bằng bao nhiêu ca? Viết phân số tối giản.','fraction',[field('n','Tử số',3,'numer(Rational(3,4)/Rational(1,2))',hi=12),field('d','Mẫu số',2,'denom(Rational(3,4)/Rational(1,2))',lo=1,hi=12)],'Một ca đầy chứa 1/2 bình, tức 2/4 bình. Rót một ca xong còn 1/4 bình, vừa đủ nửa ca nữa. Tổng cộng được 1 ca rưỡi, viết là 3/2 ca.','Chia phân số bằng nhân nghịch đảo số chia khác 0.',source='3/4 : 1/2',
    dialogue='Một bình nước có thể rót được mấy ca, kể cả phần ca chưa đầy?',
    guide='Chia lượng nước đang có cho dung tích một ca, cùng tính theo bình.',
    after='An cất ca vào túi. Nếp kiểm tra bể nước trên tàu.')
add(4,21,'Hai lần dùng nước','Bể có 24 lít nước. Lần đầu dùng 1/3 số nước trong bể. Lần sau dùng 1/4 số nước còn lại. Cuối cùng bể còn bao nhiêu lít?','tank',[N('Nước còn (lít)',12,'(24-24/3)*(1-Rational(1,4))',hi=30)],'Lần đầu dùng 24 : 3 = 8 lít, còn 24 − 8 = 16 lít. Lần sau chỉ tính trên 16 lít còn lại nên dùng 16 : 4 = 4 lít. Bể còn 16 − 4 = 12 lít.','Lần hai lấy một phần tư của lượng còn lại, không phải ban đầu.',capacity=24,source='24 lít → dùng 1/3 → dùng 1/4 phần còn',
    dialogue='Lần dùng nước thứ hai chỉ tính trên lượng còn lại đấy!',
    guide='Sau lần đầu, trừ lượng đã dùng khỏi 24 lít rồi mới tính một phần tư.',
    after='Tàu đã tới chân tháp. Bình bật máy thử đèn.')
add(4,22,'Bảng thử thẻ tín hiệu','Trong 20 lần thử đèn, có 12 lần đèn sáng màu xanh. Viết tỉ số giữa số lần đèn sáng xanh và tổng số lần thử dưới dạng phân số tối giản.','probability',[field('n','Tử số',3,'numer(Rational(12,20))',hi=20),field('d','Mẫu số',5,'denom(Rational(12,20))',lo=1,hi=25)],'Có 12 lần sáng xanh trong 20 lần thử. Chia cả tử và mẫu của 12/20 cho 4 được 3/5. Tỉ số này mô tả các lần đã thử, chưa cho biết màu ở lần sau.','Mẫu là tổng lượt, không phải số lượt màu khác.',counts=[12,8],source='Nhật ký: 12 xanh, 8 vàng',
    dialogue='Tớ sẽ ghi lại số lần đèn xanh sáng để lần sau so sánh.',
    guide='Lấy số lần thấy đèn xanh làm tử số, tổng số lần thử làm mẫu số. Rút gọn cả hai cùng một số.')

# Secondary and upper-secondary authored rows follow below.
add(7,1,'Sau khi sạc, mức pin thay đổi bao nhiêu?','Pin giảm 2/3 đơn vị rồi tăng 1/6 đơn vị. So với lúc xuất phát, mức pin thay đổi bao nhiêu đơn vị? Viết phân số tối giản, dùng dấu âm nếu mức pin giảm.','fraction',[field('n','Tử số',-1,'numer(-Rational(2,3)+Rational(1,6))',lo=-12,hi=12),field('d','Mẫu số',2,'denom(-Rational(2,3)+Rational(1,6))',lo=1,hi=12)],'Đổi −2/3 thành −4/6 để cả hai thay đổi cùng mẫu. Tổng là (−4 + 1)/6 = −3/6. Chia cả tử và mẫu cho 3 được −1/2, tức mức pin giảm nửa đơn vị.','Đưa về cùng mẫu trước khi cộng.',source='−2/3 + 1/6',signed=True,
    dialogue='Xe chạy thì pin vơi đi. Khi xe dừng, mình sạc thêm pin. So với lúc xuất phát, mức pin tăng hay giảm nhỉ?',
    guide='Quy đồng về mẫu 6, cộng hai tử số rồi rút gọn kết quả.',
    after='Pin đủ để bật đèn soi ô vuông trên bàn thiết kế.')
add(7,2,'Thước căn bậc hai','Một ô vuông trên bản vẽ có diện tích 49 cm². Cạnh của ô dài bao nhiêu xăng-ti-mét?','rectangle',[N('Cạnh (cm)',7,'sqrt(49)',hi=15)],'Diện tích hình vuông bằng cạnh nhân với chính nó. Vì 7 × 7 = 49 và độ dài phải dương, cạnh của ô vuông là 7 cm.','Tìm số không âm có bình phương bằng 49.',width=7,height=7,measure='squareRoot',
    dialogue='Tớ cần một cạnh của ô vuông để đặt thước cho đúng.',
    guide='Tìm số dương mà khi nhân với chính nó em được 49.',
    after='Thước đã đặt đúng. Trên thước xuất hiện một tín hiệu bên trái số 0.')
add(7,3,'Khoảng cách tới trạm gốc','Tín hiệu nằm ở điểm −7 trên trục số. Điểm đó cách gốc 0 bao nhiêu đơn vị?','numberline',[N('Khoảng cách',7,'Abs(-7)',hi=12)],'Trên trục số, đi từ −7 đến 0 mất 7 bước, mỗi bước một đơn vị. Dấu trừ cho biết vị trí ở bên trái. Khoảng cách là |−7| = 7 đơn vị.','Khoảng cách không mang dấu hướng.',point=-7,range=12,
    dialogue='Máy ghi vị trí có dấu, còn tớ cần biết cách mốc bao xa.',
    guide='Khoảng cách giữa hai điểm được tính bằng giá trị tuyệt đối của hiệu hai tọa độ.',
    after='Đội khảo sát tìm thấy túi mẫu ngay tại điểm phát tín hiệu.')
add(7,4,'Chia mẫu cho hai đội','Chia 40 mẫu cho hai đội A và B sao cho tỉ số số mẫu của A và B là 2 : 3. Mỗi đội nhận bao nhiêu mẫu?','ratio',[field('a','Đội A',16,'40*Rational(2,5)'),field('b','Đội B',24,'40*Rational(3,5)')],'Chia 40 mẫu thành 2 + 3 = 5 phần bằng nhau. Mỗi phần có 40 : 5 = 8 mẫu. Đội A nhận 2 × 8 = 16 mẫu, đội B nhận 3 × 8 = 24 mẫu.','Tỉ số hai đội khác tỉ số một đội với tổng.',parts=[2,3],total=40,
    dialogue='Đội B có nhiều người hơn nên sẽ nhận phần lớn hơn.',
    guide='Tính số mẫu trong một phần bằng cách chia 40 cho tổng 2 + 3.',
    after='Hai đội đã nhận mẫu. Bình xem lại lịch trực vì có người xin nghỉ.')
add(7,5,'Đội ít người cần mấy ngày?','Một đội 12 người làm xong việc trong 6 ngày. Mỗi người làm được cùng một lượng việc mỗi ngày. Nếu chỉ có 8 người làm từ đầu, họ cần mấy ngày để xong việc?','inverse',[N('Ngày cần',9,'12*6/8')],'Mỗi người làm một ngày được tính là một ngày công. Việc này cần 12 × 6 = 72 ngày công. Với cùng năng suất, 8 người cần 72 : 8 = 9 ngày.','Số người và thời gian tỉ lệ nghịch nếu công việc và năng suất giữ nguyên.',people=12,days=6,newPeople=8,
    dialogue='Nếu ít người hơn, mình phải dành thêm thời gian cho công việc này.',
    guide='Tổng số ngày công không đổi. Hãy chia 12 × 6 cho số người hiện có.')
add(7,6,'Máy tính đa thức','Bộ điều khiển dùng đa thức P(x) = 2x² − 3x + 1. Tính P(3).','graph',[N('P(3)',10,'2*3**2-3*3+1',hi=25)],'Thay cả hai chữ x trong đa thức bằng 3. Tính bình phương trước, ta được P(3) = 2 × 9 − 3 × 3 + 1 = 18 − 9 + 1 = 10.','Thay cùng một giá trị x vào mọi chỗ.',curve='quadratic',coeff=[2,-3,1],at=3,range=4,query='value',
    dialogue='Máy cần một thông số trước khi cắt thanh đầu tiên.',
    guide='Thay cả hai chữ x bằng 3 rồi thực hiện phép bình phương trước.',
    after='Thanh đầu tiên ra khỏi máy. Rêu căn nó song song với thanh thứ hai.')
add(7,7,'Hai đường ray song song','Một đường thẳng cắt hai đường thẳng song song. Một góc tạo thành có số đo 65°. Góc đồng vị với nó có số đo bao nhiêu độ?','angle',[N('Góc đồng vị (độ)',65,'65',hi=180)],'Hai góc đồng vị nằm ở cùng vị trí tại hai giao điểm. Vì hai đường bị cắt song song nên hai góc ấy bằng nhau. Góc cần tìm cũng bằng 65°.','Điều kiện song song là cần thiết.',given=65,parallel=True,
    dialogue='Thanh ngang cắt cả hai thanh ray song song.',
    guide='Tìm hai góc ở cùng vị trí tại hai giao điểm. Số đo của chúng có quan hệ gì?',
    after='Hai thanh ray đã song song với nhau. An đưa lên hai khung tam giác.')
add(7,8,'Hai khung sườn bằng nhau','Mỗi khung có dạng một tam giác với các cạnh dài 3, 4 và 5 đơn vị. Dùng trường hợp nào để kết luận hai tam giác bằng nhau từ các số đo này?','triangle',[N('Tiêu chuẩn',1,'1',lo=1,hi=3,labels={1:'Cạnh – cạnh – cạnh',2:'Chỉ một cạnh bằng nhau',3:'Chỉ một góc bằng nhau'})],'Ba cặp cạnh tương ứng bằng nhau bảo đảm hai tam giác bằng nhau theo c.c.c. Ở đây, c.c.c. là viết tắt của cạnh, cạnh, cạnh.','Đối chiếu đủ ba cặp cạnh.',sides=[3,4,5],pair=True,
    dialogue='Tớ chỉ đo được các cạnh, chưa đo được góc nào.',
    guide='Em đã biết độ dài của cả ba cặp cạnh tương ứng.',
    after='Hai khung đã khớp. Còn phải chỉnh góc ở chân mái.')
add(7,9,'Dây neo của tam giác cân','Tam giác ABC cân tại A và có góc A bằng 40°. Mỗi góc ở đáy bằng bao nhiêu độ?','triangle',[N('Góc đáy (độ)',70,'(180-40)/2',hi=90)],'Hai góc ở đáy có tổng là 180° − 40° = 140°. Tam giác cân tại A nên hai góc ấy bằng nhau. Mỗi góc bằng 140° : 2 = 70°.','Dùng tổng ba góc và hai góc đáy bằng nhau.',isosceles=True,apex=40,
    dialogue='Mái phải cân để máy đo nằm ngay giữa hai chân trạm.',
    guide='Trừ góc ở đỉnh khỏi 180° rồi chia đều phần còn lại cho hai góc đáy.')
add(7,10,'Chọn thanh thứ ba','Hai thanh dài 3 và 5 đơn vị. Độ dài nguyên lớn nhất của thanh thứ ba là bao nhiêu để ba thanh tạo thành một tam giác?','triangle',[N('Cạnh thứ ba',7,'3+5-1',hi=10)],'Cạnh thứ ba phải lớn hơn hiệu 5 − 3 = 2 và nhỏ hơn tổng 5 + 3 = 8. Nếu dài đúng 8 thì ba thanh nằm thẳng hàng. Số nguyên lớn nhất thỏa mãn là 7.','Bất đẳng thức là nghiêm; 8 tạo hình suy biến.',sides=[3,5],third=True,
    dialogue='Nếu thanh cuối quá dài hoặc quá ngắn thì ba thanh không khép thành tam giác được.',
    guide='Nếu cạnh thứ ba bằng tổng hai cạnh kia thì cả ba cùng nằm trên một đường thẳng.',
    after='Khung đã chắc. Bình đưa thước vào đo kho vật tư.')
add(7,11,'Thể tích kho di động','Kho có dạng hình hộp chữ nhật dài 5 m, rộng 4 m và cao 3 m. Tính thể tích của kho theo mét khối.','solid',[N('Thể tích (m³)',60,'3*4*5',hi=100)],'Sàn kho có diện tích 5 × 4 = 20 m². Chiều cao 3 m nên thể tích kho bằng diện tích sàn nhân chiều cao, tức 20 × 3 = 60 m³.','Đổi cùng đơn vị trước khi nhân.',shape='box',dims=[3,4,5],
    dialogue='Tớ cần biết trong kho còn bao nhiêu chỗ để xếp mẫu.',
    guide='Tính diện tích sàn kho rồi nhân với chiều cao.',
    after='Rêu mở sổ nhận mẫu từ ba trạm.')
add(7,12,'Bảng mẫu tại ba trạm','Ba trạm lần lượt gửi 12, 18 và 15 mẫu. Tính tổng số mẫu và cho biết trạm thứ hai gửi nhiều hơn trạm thứ nhất bao nhiêu mẫu.','chart',[N('Tổng mẫu',45,'12+18+15'),field('d','Chênh trạm 2 − 1',6,'18-12')],'Ba trạm gửi 12 + 18 + 15 = 45 mẫu. So riêng hai trạm đầu, trạm thứ hai gửi nhiều hơn trạm thứ nhất 18 − 12 = 6 mẫu.','Phân biệt số liệu thiếu với số 0.',values=[12,18,15],
    dialogue='Trạm thứ hai vừa gửi thêm một túi. Kiểm lại số mẫu giúp tớ nhé.',
    guide='Tổng dùng số liệu cả ba trạm. Độ chênh chỉ dùng số liệu hai trạm đầu.',
    after='Các túi mẫu đã vào kho. An lấy thẻ ra để chọn lượt kiểm tra.')
add(7,13,'Hộp thẻ số công bằng','Có 6 thẻ giống nhau, đánh số từ 1 đến 6. Rút ngẫu nhiên một thẻ. Viết xác suất rút được số chẵn dưới dạng phân số tối giản.','probability',[field('n','Tử số',1,'numer(Rational(3,6))',hi=6),field('d','Mẫu số',2,'denom(Rational(3,6))',lo=1,hi=8)],'Mỗi thẻ có cùng cơ hội được rút. Trong 6 thẻ có 3 thẻ mang số chẵn là 2, 4 và 6. Xác suất cần tìm bằng 3/6 = 1/2.','Đếm kết quả thuận lợi và toàn bộ kết quả.',counts=[3,3],source='1, 2, 3, 4, 5, 6 · rút đều',
    dialogue='Mỗi thẻ ứng với một lượt kiểm tra. Mình thử rút ngẫu nhiên nhé.',
    guide='Đếm các số chia hết cho 2 rồi chia cho tổng số thẻ.')

add(8,1,'Gộp hai dòng ghi cùng loại ốc','Thu gọn 2x²y + 3x²y. Hệ số của x²y trong kết quả là bao nhiêu?','algebraTiles',[N('Hệ số',5,'2+3',hi=10)],'Cả hai hạng tử đều có phần biến x²y. Cộng hai hệ số, ta có (2 + 3)x²y = 5x²y. Ô hỏi hệ số nên em nhập 5.','Cùng phần biến mới gộp hệ số.',terms=[2,3],symbol='x²y',
    dialogue='Trên bản vẽ, x²y là mã của một loại ốc vít. Tớ muốn gộp hai dòng ghi cùng loại ốc này thành một dòng.',
    guide='Hai đơn thức có cùng phần biến nên em chỉ cộng các hệ số.',
    after='Rêu ghép hai nhãn thành một rồi mở bản vẽ tấm nền vuông.')
add(8,2,'Tấm nền bình phương','Khai triển (x + 3)² thành x² + bx + c. Tìm b và c.','algebraTiles',[field('b','Hệ số x',6,'2*3'),field('c','Hằng số',9,'3**2')],'Nhân (x + 3) với chính nó, ta được x² + 3x + 3x + 9 = x² + 6x + 9. So với x² + bx + c, ta có b = 6 và c = 9.','Có hai hình chữ nhật 3x, không chỉ một.',square=3,symbol='x',
    dialogue='Tớ chia tấm vuông thành các mảnh để kiểm tra diện tích.',
    guide='Hai hình chữ nhật kích thước x và 3 tạo thành hạng tử chứa x.',
    after='Tấm nền đã đủ diện tích. An lấy khuôn cắt hai thanh nẹp.')
add(8,3,'Cắt gọn tấm ván','Viết x² − 9 dưới dạng (x − a)(x + a), với a > 0. Tìm a.','algebraTiles',[N('a',3,'sqrt(9)',hi=10)],'Viết 9 thành 3² để nhận ra hiệu hai bình phương. Ta có x² − 3² = (x − 3)(x + 3). Vì đề yêu cầu a dương nên a = 3.','Nhận hiệu hai bình phương.',difference=9,symbol='x',
    dialogue='Một thanh nẹp ngắn hơn x, một thanh dài hơn x. Tớ biết tích hai độ dài là x² − 9. Mỗi thanh chênh bao nhiêu so với x nhỉ?',
    guide='Trong hiệu hai bình phương, a² bằng số bị trừ khỏi x².',
    after='Bình gắn nhãn lên thanh nẹp rồi tra bảng tỉ lệ.')
add(8,4,'Cổng phân thức','Rút gọn (x² − 1)/(x − 1) thành x + k. Tìm k và giá trị x bị loại trong biểu thức ban đầu.','balance',[field('x','k trong x+k',1,'1',hi=5),field('excluded','Giá trị x bị loại',1,'1',hi=5)],'Mẫu x − 1 bằng 0 khi x = 1 nên phải loại giá trị này. Với x khác 1, chia (x − 1)(x + 1) cho x − 1 được x + 1. Vậy k = 1 và vẫn phải loại x = 1.','Kiểm mẫu trước khi rút gọn.',source='(x²−1)/(x−1) = x+k, x≠…',a=1,b=0,rhs=1,
    dialogue='Có một giá trị làm mẫu số trên nhãn bằng 0. Nhớ ghi lại nhé.',
    guide='Tìm nghiệm của x − 1 = 0 trước khi khử nhân tử chung.',
    after='Bảng tỉ lệ đã rõ. Đến lượt kiểm tra cân linh kiện.')
add(8,5,'Hiệu chỉnh cân hàng','Cân thăng bằng khi 3x + 5 = 17. Tìm x.','balance',[field('x','x',4,'(17-5)/3',lo=-5,hi=12)],'Bớt 5 ở cả hai bên cân, ta có 3x = 17 − 5 = 12. Chia đều hai bên cho 3 được x = 4. Thử lại, 3 × 4 + 5 = 17.','Bớt 5 ở hai vế rồi chia 3.',a=3,b=5,rhs=17,
    dialogue='Hai đĩa cân chỉ ngang nhau khi chọn đúng khối lượng x.',
    guide='Bớt 5 ở hai vế rồi chia cả hai vế cho 3.')
add(8,6,'Vé qua bến','Mỗi vé giá 12 nghìn đồng. Cả nhóm trả 53 nghìn đồng, trong đó có 5 nghìn đồng phí chung. Nhóm đã mua bao nhiêu vé?','balance',[field('x','Số vé',4,'(53-5)/12',hi=10)],'Trừ phí chung một lần, tiền mua vé là 53 − 5 = 48 nghìn đồng. Mỗi vé giá 12 nghìn đồng nên cả nhóm mua 48 : 12 = 4 vé.','Tách phí chung khỏi tiền vé.',a=12,b=5,rhs=53,
    dialogue='Cả nhóm chỉ phải trả phí đặt vé một lần.',
    guide='Trừ phí chung khỏi tổng tiền trước khi chia cho giá một vé.',
    after='Khách lên cầu. An đánh dấu hai điểm đầu tuyến trên bản đồ.')
add(8,7,'Tuyến đường trên tọa độ','Đường thẳng y = mx + b đi qua (0; 1) và (2; 5). Tìm hệ số góc m và tung độ gốc b.','graph',[field('m','Hệ số góc m',2,'(5-1)/(2-0)',lo=-5,hi=5),field('b','Tung độ gốc b',1,'1',lo=-5,hi=5)],'Thay (0; 1) vào y = mx + b được b = 1. Thay (2; 5) vào, ta có 5 = 2m + 1 nên m = 2. Đường thẳng cần tìm là y = 2x + 1.','Đọc tung độ gốc, rồi lấy độ tăng y chia độ tăng x.',curve='line',coeff=[2,1],fit=True,range=5,
    dialogue='Tuyến cầu phải đi qua cả hai mốc vừa đánh dấu.',
    guide='Thay x = 0 để tìm b. Dùng điểm còn lại để tìm m.',
    after='Đường tim cầu đã khớp. Rêu mang dây tới viền tấm nền.')
add(8,8,'Khung bình hành','Tấm nền hình bình hành có hai cạnh kề dài 6 m và 4 m. Chu vi tấm nền bằng bao nhiêu mét?','parallelogram',[N('Chu vi (m)',20,'2*(6+4)',hi=40)],'Hai cạnh đối của hình bình hành bằng nhau. Đi trọn một vòng tấm nền, em đi qua hai cạnh dài 6 m và hai cạnh dài 4 m. Chu vi là 2 × (6 + 4) = 20 m.','Đi theo đường bao, không theo đường chéo.',width=6,height=3,side=4,
    dialogue='Tớ cần đủ dây để đi đúng một vòng quanh tấm nền.',
    guide='Mỗi cạnh đều có một cạnh đối diện dài bằng nó.',
    after='Dây viền đã cắt xong. Bên cạnh còn một tấm biển cần sơn.')
add(8,9,'Tấm bảng chữ nhật','Biển hình chữ nhật dài 8 m, rộng 3 m. Tính diện tích cần sơn theo m² và chiều dài dây viền quanh biển theo mét.','rectangle',[N('Diện tích (m²)',24,'8*3',hi=40),field('p','Chu vi (m)',22,'2*(8+3)',hi=40)],'Sơn cả mặt biển nên tính diện tích 8 × 3 = 24 m². Dây chỉ chạy quanh mép nên tính chu vi 2 × (8 + 3) = 22 m.','Không nhầm đại lượng đo mặt với đường bao.',width=8,height=3,measure='area',
    dialogue='Phần sơn và dải viền trên biển cần hai số đo khác nhau.',
    guide='Nhân hai kích thước để tính diện tích. Cộng độ dài bốn cạnh để tính chu vi.',
    after='Biển được treo ở lối lên cầu. Bình đo nốt thanh chống xiên.')
add(8,10,'Dây chéo thang','Khung tam giác vuông có hai cạnh góc vuông dài 3 m và 4 m. Cạnh huyền dài bao nhiêu mét?','triangle',[N('Cạnh huyền (m)',5,'sqrt(3**2+4**2)',hi=10)],'Theo định lí Pythagore, bình phương cạnh huyền là 3² + 4² = 25. Lấy căn bậc hai số học, em được cạnh huyền dài 5 m.','Chỉ dùng Pythagore khi đã có góc vuông.',sides=[3,4,5],right=True,
    dialogue='Thanh chống nằm đối diện góc vuông của khung.',
    guide='Cộng bình phương hai cạnh góc vuông rồi lấy căn bậc hai của tổng.')
add(8,11,'Thanh nối trung điểm','Buồm hình tam giác có đáy dài 10 m. Đoạn nối trung điểm hai cạnh còn lại dài bao nhiêu mét?','triangle',[N('Thanh nối (m)',5,'10/2',hi=12)],'Đoạn nối trung điểm hai cạnh của tam giác là đường trung bình. Độ dài của đoạn này bằng một nửa độ dài đáy, tức 10 : 2 = 5 m.','Cả hai đầu thanh phải là trung điểm.',base=10,midline=True,
    dialogue='Hai đầu thanh giằng được gắn vào trung điểm của hai cạnh bên cánh buồm. Mình cần biết thanh dài bao nhiêu.',
    guide='Đường trung bình của tam giác bằng một nửa cạnh song song với nó.',
    after='Giằng đã lắp xong. An đặt bản vẽ nhỏ cạnh cánh buồm thật.')
add(8,12,'Phóng lớn bản vẽ','Hai tam giác đồng dạng. Một cạnh dài 3 cm ở hình nhỏ ứng với cạnh dài 6 cm ở hình lớn. Vậy cạnh dài 4 cm ở hình nhỏ ứng với cạnh dài bao nhiêu xăng-ti-mét ở hình lớn?','triangle',[N('Cạnh tương ứng mới',8,'4*6/3',hi=15)],'Từ hình nhỏ sang hình lớn, cạnh 3 tăng lên 6 nên mọi cạnh tương ứng đều gấp 6 : 3 = 2 lần. Cạnh cần tìm dài 4 × 2 = 8 đơn vị.','Dùng cùng một tỉ số cho các cạnh tương ứng.',sides=[3,4,5],pair=True,scale=2,
    dialogue='Tớ muốn phóng to cánh buồm mà vẫn giữ nguyên hình dạng.',
    guide='Dùng cùng tỉ số phóng to 6 : 3 cho cả hai cặp cạnh.',
    after='Cánh buồm đã căng. Rêu nâng mái trạm lên khỏi mặt bàn.')
add(8,13,'Mái chóp của trạm','Mái trạm có dạng hình chóp đáy vuông cạnh 6 m, chiều cao 4 m. Tính thể tích của mái theo mét khối.','solid',[N('Thể tích (m³)',48,'6**2*4/3',hi=100)],'Mặt đáy hình vuông có diện tích 6 × 6 = 36 m². Thể tích khối chóp bằng một phần ba tích diện tích đáy và chiều cao, tức 36 × 4 : 3 = 48 m³.','Đáy vuông có diện tích 6².',shape='pyramid',dims=[6,6,4],
    dialogue='Chiều cao phải đo vuông góc với mặt đáy nhé.',
    guide='Thể tích hình chóp bằng một phần ba tích của diện tích đáy và chiều cao.',
    after='Mái đã vào vị trí. Bình bật quạt để thử cảm biến.')
add(8,14,'Thử cảm biến có nhật ký','Trong 30 lần thử, cảm biến hoạt động đúng 18 lần. Viết tỉ lệ số lần thành công dưới dạng phân số tối giản.','probability',[field('n','Tử số',3,'numer(Rational(18,30))',hi=30),field('d','Mẫu số',5,'denom(Rational(18,30))',lo=1,hi=35)],'Có 18 lần hoạt động đúng trong 30 lần thử. Chia cả tử và mẫu của 18/30 cho 6 được 3/5. Kết quả này chỉ mô tả 30 lần đã ghi.','Mẫu là toàn bộ số lượt.',counts=[18,12],source='18 thành công / 30 lượt',
    dialogue='Mình ghi kết quả từng lần bật quạt để lần sau còn so sánh.',
    guide='Chia số lần thành công cho tổng số lần thử rồi rút gọn.')

add(9,1,'Mỗi máy nâng bao nhiêu tấn?','Hai máy cùng nâng 5 tấn hàng. Máy thứ nhất nâng nhiều hơn máy thứ hai 1 tấn. Gọi số tấn mỗi máy nâng là x và y. Tìm giao điểm của hai đường thẳng x + y = 5 và x − y = 1. Nhập x trước, rồi nhập y.','graph',[field('x','x',3,'(5+1)/2',lo=-5,hi=8),field('y','y',2,'(5-1)/2',lo=-5,hi=8)],'Cộng hai phương trình để y và −y triệt tiêu. Ta có 2x = 6 nên x = 3. Thay vào x + y = 5 được y = 2. Thử lại 3 − 2 = 1 nên giao điểm là (3; 2).','Giao điểm phải thuộc cả hai đường.',curve='system',range=6,
    dialogue='Hai máy cùng nâng 5 tấn hàng. Máy thứ nhất nâng nhiều hơn máy thứ hai 1 tấn. Gọi số tấn mỗi máy nâng lần lượt là x và y.',
    guide='Cộng hai phương trình để khử y rồi thay x vào một trong hai phương trình.',
    after='Hai máy đã chia tải. Tiếp theo là van giới hạn áp suất.')
add(9,2,'Giới hạn van áp suất','Giải bất phương trình −2x < 6. Xác định mốc biên và chọn phía chứa các nghiệm, không lấy điểm biên.','interval',[field('bound','Mốc biên',-3,'6/(-2)',lo=-8,hi=8),field('side','Phía nghiệm',1,'1',lo=-1,hi=1,labels={-1:'Bên trái',0:'Chỉ mốc biên',1:'Bên phải'})],'Chia hai vế của −2x < 6 cho −2, ta phải đổi chiều bất đẳng thức. Kết quả là x > −3. Đánh dấu −3 rồi chọn phía bên phải, bỏ chính điểm −3.','Chia số âm làm đổi chiều bất đẳng thức.',strict=True,source='−2x < 6',range=8,
    dialogue='Trên thước có một vạch giới hạn mà van không được chạm tới.',
    guide='Khi chia hai vế cho số âm, em phải đổi chiều bất phương trình.',
    after='Van mở. Một số đo trên thước vẫn còn ở dạng căn.')
add(9,3,'Rút gọn thước căn','Viết √72 dưới dạng a√2, với a không âm. Tìm a.','rectangle',[N('Hệ số a',6,'sqrt(72/2)',hi=12)],'Tìm thừa số chính phương lớn nhất của 72. Vì 72 = 36 × 2 nên √72 = √36 × √2 = 6√2. Hệ số cần điền là 6.','Tách một thừa số là số chính phương.',width=6,height=6,source='√72 = a√2',
    dialogue='Thước của tớ chia vạch theo từng bội của √2.',
    guide='Tách 72 thành tích của 2 và một số chính phương.',
    after='An đánh dấu vạch vừa tìm được. Bình nhận tọa độ tiếp theo.')
add(9,4,'Khối lập phương có dấu','Tọa độ cần tìm là số có lập phương bằng −27. Tính căn bậc ba của −27.','numberline',[N('Căn bậc ba',-3,'-real_root(27,3)',lo=-8,hi=8)],'Vì (−3)³=−27 nên ∛(−27)=−3. Căn bậc ba giữ dấu của số âm.','Phân biệt với căn bậc hai số học.',point=-3,range=8,source='∛(−27)',
    dialogue='Tín hiệu nằm phía nào của gốc tọa độ nhỉ?',
    guide='Lập phương của một số âm vẫn là số âm.',
    after='Máy đã nhận tọa độ. Trên màn hình xuất hiện một parabol.')
add(9,5,'Quỹ đạo đối xứng','Tín hiệu nằm trên đồ thị y = 2x² và có hoành độ x = −2. Tung độ của tín hiệu bằng bao nhiêu?','graph',[N('Tung độ',8,'2*(-2)**2',hi=20)],'Thay x = −2 vào y = 2x². Bình phương cả số âm trước, ta có (−2)² = 4. Vậy y = 2 × 4 = 8.','Bình phương số âm trước khi nhân 2.',curve='quadratic',coeff=[2,0,0],at=-2,range=3,query='value',
    dialogue='Máy đã nhận hoành độ, chỉ còn thiếu độ cao trên đồ thị.',
    guide='Thay x bằng (−2), bình phương cả số trong ngoặc rồi nhân với 2.')
add(9,6,'Hai điểm đặt đèn','Giải phương trình x² − 5x + 6 = 0. Nhập hai nghiệm theo thứ tự từ nhỏ đến lớn.','graph',[field('a','Nghiệm nhỏ',2,'2',lo=-5,hi=8),field('b','Nghiệm lớn',3,'3',lo=-5,hi=8)],'Tìm hai số có tổng 5 và tích 6, đó là 2 và 3. Viết lại phương trình thành (x − 2)(x − 3) = 0. Một trong hai thừa số phải bằng 0 nên hai nghiệm là 2 và 3.','Tìm hai số có tổng 5, tích 6 rồi kiểm lại.',curve='quadratic',coeff=[1,-5,6],roots=True,range=5,
    dialogue='Hai đèn chỉ đường nằm ở những điểm đường bay cắt trục hoành.',
    guide='Tìm hai số có tổng bằng 5 và tích bằng 6.',
    after='Cả hai đèn đều sáng. Quầy vé có thể mở cửa rồi.')
add(9,7,'Hai loại vé triển lãm','Quầy bán 10 vé, gồm loại 20 nghìn đồng và loại 30 nghìn đồng, thu được 240 nghìn đồng. Mỗi loại bán được bao nhiêu vé?','ratio',[field('a','Vé 20 nghìn',6,'(30*10-240)/(30-20)'),field('b','Vé 30 nghìn',4,'(240-20*10)/(30-20)')],'Nếu cả 10 vé đều giá 20 nghìn thì chỉ thu được 200 nghìn đồng. Số tiền thực thu nhiều hơn 40 nghìn. Mỗi vé 30 nghìn tạo thêm 10 nghìn, nên có 4 vé loại 30 nghìn và 6 vé loại 20 nghìn.','Kiểm cả số lượng lẫn tiền.',parts=[6,4],total=10,source='x+y=10; 20x+30y=240',
    dialogue='Cuống vé bị trộn lẫn, may mà mình còn tổng tiền.',
    guide='Gọi số vé mỗi loại là x và y. Lập một phương trình theo số vé và một phương trình theo số tiền.',
    after='Khách đã xuống bến. Bình kiểm tra độ nghiêng của dây neo.')
add(9,8,'Độ nghiêng dây neo','Một tam giác vuông có ba cạnh dài 3, 4 và 5 đơn vị. Cạnh đối diện góc α dài 3 đơn vị. Viết sin α dưới dạng phân số tối giản.','triangle',[field('n','Tử số sin α',3,'numer(Rational(3,5))',hi=8),field('d','Mẫu số sin α',5,'denom(Rational(3,5))',lo=1,hi=10)],'Cạnh huyền là cạnh dài nhất, dài 5 đơn vị. Cạnh đối diện góc α dài 3 đơn vị. Chia độ dài cạnh đối cho độ dài cạnh huyền được sin α = 3/5.','Cạnh huyền dài nhất, đối diện góc vuông.',sides=[3,4,5],right=True,ratio=True,
    dialogue='Dây neo là cạnh dài nhất của tam giác trên bản vẽ.',
    guide='Lấy độ dài cạnh đối diện góc α chia cho độ dài cạnh huyền.',
    after='Bình đã biết độ nghiêng. An đo dây căng ngang vành tròn của bến.')
add(9,9,'Dây cung qua trạm','Đường tròn bán kính 5 m có một dây cung cách tâm 3 m. Dây cung đó dài bao nhiêu mét?','circle',[N('Dây cung (m)',8,'2*sqrt(5**2-3**2)',hi=15)],'Đường vuông góc từ tâm đến dây chia dây thành hai phần bằng nhau. Mỗi nửa dây là cạnh góc vuông dài √(5² − 3²) = 4 m. Cả dây dài 2 × 4 = 8 m.','Tính nửa dây bằng Pythagore rồi nhân 2.',radius=5,distance=3,chord=True,
    dialogue='Thước mới đo tới giữa dây. Tớ cần chiều dài cả sợi.',
    guide='Đường vuông góc từ tâm chia đôi dây. Dùng định lí Pythagore để tìm nửa dây rồi nhân đôi.')
add(9,10,'Góc nhìn từ mép hồ','Trên một đường tròn, cung nhỏ AB có góc ở tâm bằng 100°. Điểm C nằm trên cung lớn AB. Tính số đo góc nội tiếp ACB.','circle',[N('Góc ACB (độ)',50,'100/2',hi=180)],'Điểm C nằm trên cung lớn nên góc ACB chắn cung nhỏ AB. Góc nội tiếp bằng nửa góc ở tâm cùng chắn cung ấy, tức 100° : 2 = 50°.','Kiểm hai góc cùng chắn đúng một cung.',central=100,inscribed=True,radius=5,
    dialogue='Từ chỗ tớ đứng, hai đèn A và B tạo thành một góc.',
    guide='Góc nội tiếp và góc ở tâm cùng chắn cung nhỏ AB. So sánh số đo của chúng.',
    after='Hai đèn đã lọt vào tầm nhìn. An quay bánh xe gắn đèn kế tiếp.')
add(9,11,'Bánh xe lục giác','Bánh xe có dạng lục giác đều. Góc quay dương nhỏ nhất quanh tâm để một đỉnh đến vị trí đỉnh kế tiếp là bao nhiêu độ?','polygon',[N('Góc quay (độ)',60,'360/6',hi=180)],'Một vòng quay 360° đưa đỉnh trở lại chỗ cũ. Sáu đỉnh chia vòng quay thành 6 góc bằng nhau nên từ một đỉnh đến đỉnh kế tiếp cần quay 360° : 6 = 60°.','Góc ở tâm khác góc trong đa giác.',sides=6,
    dialogue='Mỗi đỉnh của bánh xe mang một bóng đèn.',
    guide='Một vòng quay 360° được chia thành 6 góc bằng nhau.',
    after='Vành đèn đã khớp nhau. Bình mở bản vẽ bồn chứa ở cầu cảng.')
add(9,12,'Bồn hình trụ','Bồn hình trụ có bán kính đáy 3 m và chiều cao 5 m. Thể tích của bồn bằng kπ m³. Tìm k.','solid',[N('Hệ số k',45,'3**2*5',hi=100)],'Diện tích đáy là π × 3² = 9π m². Nhân với chiều cao 5 m được thể tích 45π m³. Đề hỏi hệ số của π nên em nhập 45.','Bán kính phải bình phương.',shape='cylinder',dims=[3,3,5],
    dialogue='Bản vẽ yêu cầu giữ nguyên π để tránh làm tròn sớm.',
    guide='Nhân diện tích đáy tròn với chiều cao rồi lấy hệ số của π.',
    after='An ghi thể tích lên bồn rồi mở nhật ký chạy thử.')
add(9,13,'Tần số trên đường đi','Trong 40 lượt quan sát, có 14 lượt đèn đỏ. Tìm tần số và tần số tương đối tính theo phần trăm của tín hiệu đỏ.','chart',[N('Tần số đỏ',14,'14',hi=40),field('p','Tần số tương đối (%)',35,'14/40*100',hi=100)],'Tần số là số lượt quan sát thấy đèn đỏ, tức 14 lượt. Chia 14 cho tổng số 40 lượt rồi đổi sang phần trăm, ta được tần số tương đối là 35%.','Tần số là số lần, tần số tương đối là tỉ lệ.',values=[14,26],labels=['Đỏ','Khác'],
    dialogue='Sổ trực cần cả số lần đèn đỏ lẫn tỉ lệ đèn đỏ.',
    guide='Tần số là số lượt đèn đỏ. Chia số đó cho 40 rồi nhân với 100 để tìm phần trăm.')

add(10,1,'Hai vùng hẹn gặp','Tìm giao của hai đoạn [1; 5] và [3; 7]. Nhập đầu mút trái rồi đến đầu mút phải của đoạn chung.','interval',[field('low','Đầu trái',3,'Max(1,3)',lo=0,hi=8),field('high','Đầu phải',5,'Min(5,7)',lo=0,hi=8)],'Một số thuộc cả hai đoạn phải từ 3 trở lên và không quá 5. Cả 3 và 5 đều thuộc hai đoạn nên phần chung là [3; 5].','Giao là thỏa đồng thời cả hai điều kiện.',segments=[[1,5],[3,7]],range=8,
    dialogue='Đội thứ nhất được đi từ mốc 1 đến mốc 5. Đội thứ hai được đi từ mốc 3 đến mốc 7 trên cùng con đường. Đoạn nào cả hai đội đều đến được?',
    guide='Đầu mút trái phải thuộc cả hai đoạn. Chọn số lớn hơn trong hai đầu trái rồi xét hai đầu phải.',
    after='Hai đội đã thống nhất điểm hẹn. Bình mở bản đồ vùng bay.')
add(10,2,'Giới hạn khu bay','Máy bay ở điểm (x; y) với x = 2 và phải thỏa mãn x + y ≤ 5. Giá trị lớn nhất có thể của y là bao nhiêu?','graph',[field('y','y lớn nhất khi x=2',3,'5-2',lo=-2,hi=8)],'Thay x = 2 vào x + y ≤ 5 được 2 + y ≤ 5. Trừ 2 ở cả hai vế ta có y ≤ 3. Giá trị y = 3 thỏa dấu bằng nên đây là giá trị lớn nhất.','Đường biên được lấy; cố định x trước.',curve='region',at=2,range=6,
    dialogue='Máy bay đã cố định hoành độ. Tớ muốn đưa nó lên cao nhất có thể.',
    guide='Thay 2 vào x, trừ 2 ở cả hai vế và kiểm tra xem dấu bằng có được phép không.',
    after='Máy bay chạm biên vùng cho phép rồi đổi hướng theo một parabol.')
add(10,3,'Đỉnh đường bay','Đường bay có phương trình y = x² − 4x + 3. Tìm tọa độ đỉnh của parabol này.','graph',[field('x','Hoành độ đỉnh',2,'4/2',lo=-4,hi=6),field('y','Tung độ đỉnh',-1,'2**2-4*2+3',lo=-6,hi=6)],'Thêm rồi bớt 1 để viết y = x² − 4x + 4 − 1 = (x − 2)² − 1. Bình phương nhỏ nhất bằng 0 khi x = 2. Lúc đó y = −1, nên đỉnh là (2; −1).','Có thể hoàn thành bình phương.',curve='quadratic',coeff=[1,-4,3],vertex=True,range=5,
    dialogue='Điểm thấp nhất của đường bay nằm ở đâu trên bản đồ?',
    guide='Viết biểu thức dưới dạng bình phương của một hiệu cộng với một hằng số.',
    after='An đánh dấu đỉnh parabol và bật lớp bản đồ an toàn.')
add(10,4,'Khoảng chạy an toàn','Giải (x − 2)(x − 5) < 0. Nhập hai đầu mút của khoảng nghiệm theo thứ tự tăng dần. Không lấy hai đầu mút.','interval',[field('low','Biên trái',2,'2',lo=0,hi=8),field('high','Biên phải',5,'5',lo=0,hi=8)],'Tích âm khi hai thừa số trái dấu. Vì x − 2 lớn hơn x − 5 nên cần x − 2 > 0 và x − 5 < 0. Vậy 2 < x < 5. Tại 2 hoặc 5, tích bằng 0 nên bỏ cả hai đầu mút.','Lập dấu ở ba khoảng trước khi chọn.',strict=True,range=8,source='(x−2)(x−5)<0',
    dialogue='Hai mốc vừa hiện lên là giới hạn của đoạn bay thử.',
    guide='Tích âm khi hai thừa số trái dấu. Xét dấu ở hai phía của mỗi nghiệm.',
    after='Vùng bay đã rõ. Bình nối hai trạm để đo khoảng cách.')
add(10,5,'Khoảng cách giữa hai trạm','Hai trạm A và B cách O lần lượt 3 km và 5 km. Góc AOB bằng 60°. Tính bình phương khoảng cách AB theo km².','triangle',[N('Bình phương cạnh (km²)',19,'3**2+5**2-2*3*5*cos(pi/3)',hi=40)],'Hai cạnh đã biết kẹp góc 60°, nên dùng định lí côsin. Ta có AB² = 3² + 5² − 2 × 3 × 5 × cos 60° = 34 − 15 = 19 km². Đề hỏi AB² nên dừng ở 19.','Góc không vuông nên không tự dùng Pythagore.',sides=[3,5],included=60,
    dialogue='Cả hai trạm đều nhìn thấy cột mốc O.',
    guide='Dùng định lí côsin cho cạnh đối diện góc 60°. Đề hỏi AB² nên không cần lấy căn.')
add(10,6,'Hai vectơ điều hướng','Cho hai vectơ u = (2; 3) và v = (4; −1). Tính tích vô hướng u · v.','vector',[N('Tích vô hướng',5,'2*4+3*(-1)',lo=-20,hi=20)],'Nhân các tọa độ cùng vị trí rồi cộng hai tích. Ta được u · v = 2 × 4 + 3 × (−1) = 8 − 3 = 5. Tích vô hướng là một số.','Nhân tọa độ tương ứng rồi cộng.',u=[2,3],v=[4,-1],
    dialogue='Bộ điều hướng cần so sánh hai hướng di chuyển.',
    guide='Nhân các hoành độ với nhau, nhân các tung độ với nhau rồi cộng hai tích.',
    after='Rêu đưa hai hướng lên bản đồ rồi đánh dấu một tuyến phố.')
add(10,7,'Đường thẳng biểu diễn con phố','Tuyến phố có phương trình 2x + y − 5 = 0. Tìm k để (2; k) là vectơ pháp tuyến. Sau đó tính vế trái tại (1; 3).','graph',[field('n','k của pháp tuyến',1,'1',lo=-4,hi=4),field('value','2·1+3−5',0,'2*1+3-5',lo=-5,hi=5)],'Hai hệ số của x và y cho một vectơ pháp tuyến (2; 1), vì thế k = 1. Thay điểm (1; 3) vào vế trái được 2 × 1 + 3 − 5 = 0. Điểm ấy nằm trên đường thẳng.','Pháp tuyến khác vectơ chỉ phương.',curve='line',coeff=[-2,5],at=1,range=6,
    dialogue='Tớ muốn kiểm tra xem trạm ở điểm này có nằm trên tuyến phố không.',
    guide='Hai hệ số của x và y cho một vectơ pháp tuyến. Điểm thuộc đường thẳng khi vế trái bằng 0.',
    after='Điểm đặt trạm đã được xác nhận. An mở vòng phủ sóng.')
add(10,8,'Vòng phủ sóng','Đường tròn giới hạn vùng phủ sóng có phương trình (x − 2)² + (y + 3)² = 25. Tìm tọa độ tâm và bán kính.','coordinateCircle',[field('x','Tâm x',2,'2',lo=-6,hi=6),field('y','Tâm y',-3,'-3',lo=-6,hi=6),field('r','Bán kính',5,'sqrt(25)',lo=1,hi=8)],'Viết y + 3 thành y − (−3). So với (x − a)² + (y − b)² = r², ta được tâm (2; −3) và bán kính r = √25 = 5.','Đọc dấu trong các ngoặc.',center=[2,-3],radius=5,
    dialogue='Mình cần đặt trạm ở chính giữa vùng phủ sóng.',
    guide='So với (x − a)² + (y − b)² = R². Chú ý dấu của tung độ tâm.',
    after='Máy thu bắt được tín hiệu từ một quỹ đạo hình elip.')
add(10,9,'Quỹ đạo elip','Elip x²/25 + y²/9 = 1 có hai tiêu điểm (−c; 0) và (c; 0), với c > 0. Tìm c.','conic',[N('c',4,'sqrt(25-9)',hi=8)],'Bình phương hai bán trục là 25 và 9. Với elip này, c² bằng hiệu hai số đó nên c² = 25 − 9 = 16. Do c > 0, ta lấy c = 4.','Elip dùng hiệu hai bình phương bán trục.',a=5,b=3,
    dialogue='Hai tiêu điểm sẽ giúp đội bay vẽ lại quỹ đạo.',
    guide='Lấy bình phương bán trục lớn trừ bình phương bán trục nhỏ để tìm c².',
    after='Đường bay đã rõ. Giờ cần cử hai bạn trực máy.')
add(10,10,'Chọn đội và phân vai','Từ 5 bạn, có bao nhiêu cách chọn một cặp? Cũng từ 5 bạn ấy, có bao nhiêu cách chọn một trưởng nhóm và một phó nhóm khác nhau?','combinations',[field('a','Cặp không phân vai',10,'binomial(5,2)'),field('b','Trưởng và phó',20,'5*4')],'Có 5 cách chọn trưởng nhóm và 4 cách chọn phó nhóm, tức 20 cách phân vai. Nếu chỉ chọn một cặp, đổi chỗ hai bạn vẫn là cùng một cặp. Chia 20 cho 2 được 10 cặp.','Đổi vai có tạo phương án mới không?',total=5,choose=2,
    dialogue='Một danh sách chỉ ghi tên, còn danh sách trực phải ghi rõ vai trò.',
    guide='Đổi vai hai người trong một cặp tạo ra cách phân công mới nhưng không tạo ra cặp mới.')
add(10,11,'Mở mã nhị thức','Tìm hệ số của x² trong khai triển (1 + x)⁴.','algebraTiles',[N('Hệ số x²',6,'binomial(4,2)',hi=12)],'Viết (1 + x)⁴ thành tích bốn thừa số. Để được x², ta lấy x từ hai thừa số và lấy 1 từ hai thừa số còn lại. Có 4 × 3 : 2 = 6 cách chọn nên hệ số là 6.','Số mũ x cho biết số thừa số chọn x.',symbol='x²',terms=[1,4,6,4,1],source='(1+x)^4',
    dialogue='Mã của bản ghi nằm ở hạng tử bậc hai.',
    guide='Đếm số cách chọn x từ đúng hai trong bốn thừa số.',
    after='Mã đúng. Ba số đo đầu tiên xuất hiện trên màn hình.')
add(10,12,'Độ phân tán phép đo','Với mẫu số liệu 2, 4, 6, tính trung bình và phương sai bằng cách chia tổng bình phương độ lệch cho số quan sát. Viết phương sai dưới dạng phân số tối giản.','statistics',[field('mean','Trung bình',4,'(2+4+6)/3'),field('n','Tử số phương sai',8,'numer(Rational(8,3))'),field('d','Mẫu số phương sai',3,'denom(Rational(8,3))',lo=1,hi=10)],'Trung bình là (2 + 4 + 6)/3 = 4. Ba độ lệch so với 4 là −2, 0 và 2. Bình phương rồi lấy trung bình được phương sai (4 + 0 + 4)/3 = 8/3.','Ở đây chia n=3, không chia n−1.',values=[2,4,6],
    dialogue='Ba lần đo có cùng khoảng cách giữa hai giá trị liên tiếp.',
    guide='Tính từng độ lệch so với trung bình, bình phương rồi lấy trung bình ba bình phương đó.',
    after='Rêu lưu kết quả đo rồi mở chương trình thử ngẫu nhiên.')
add(10,13,'Hai đồng xu công bằng','Tung độc lập hai đồng xu cân đối. Tính xác suất có đúng một đồng xu ngửa. Viết kết quả dưới dạng phân số tối giản.','probability',[field('n','Tử số',1,'numer(Rational(2,4))',hi=4),field('d','Mẫu số',2,'denom(Rational(2,4))',lo=1,hi=6)],'Kí hiệu N là ngửa, S là sấp. Có 4 kết quả cùng khả năng là NN, NS, SN và SS. Chỉ NS và SN có đúng một mặt ngửa. Xác suất bằng 2/4 = 1/2.','Đếm cặp có thứ tự, không coi số mặt ngửa 0,1,2 là đồng khả năng.',counts=[2,2],source='NN · NS · SN · SS',
    dialogue='Đổi thứ tự hai đồng xu thì kết quả ghi trong sổ cũng đổi.',
    guide='Liệt kê bốn cặp mặt theo thứ tự đồng thứ nhất và đồng thứ hai.',
    after='Chương trình thử đã chạy xong. An kiểm tra hai cảm biến.')
add(10,14,'Miền chạy của cảm biến','Cho f(x) = 1/(x − 2) và g(x) = √(x − 3). Tìm giá trị x làm f không xác định và giá trị x nhỏ nhất để g xác định trên tập số thực.','interval',[field('excluded','f loại x=',2,'2',lo=-2,hi=8),field('bound','g nhận x≥',3,'3',lo=-2,hi=8)],'Mẫu của f bằng 0 khi x = 2 nên f không xác định tại 2. Với g, số dưới căn phải không âm. Từ x − 3 ≥ 0 suy ra x ≥ 3, vậy 3 là giá trị nhỏ nhất.','Điều kiện mẫu và căn được kiểm từ biểu thức gốc.',domain=True,range=8,
    dialogue='Hai cảm biến ngừng hoạt động trong những trường hợp khác nhau.',
    guide='Mẫu của f phải khác 0. Biểu thức trong căn của g phải lớn hơn hoặc bằng 0.',
    after='Cảm biến hoạt động trở lại. Chỉ còn chỉnh gương thu tín hiệu.')
add(10,15,'Gương parabol','Gương có dạng parabol y² = 8x. Tìm hoành độ tiêu điểm và số a trong phương trình đường chuẩn x = a.','conic',[field('focus','Tiêu điểm F có x=',2,'8/4',lo=-6,hi=6),field('directrix','Đường chuẩn x=',-2,'-8/4',lo=-6,hi=6)],'So y² = 8x với y² = 2px được 2p = 8, tức p = 4. Tiêu điểm có hoành độ p/2 = 2. Đường chuẩn là x = −p/2 = −2, nên a = −2.','Phân biệt 2p, p và p/2.',parabola=True,p=4,
    dialogue='Tấm gương parabol sẽ gom các tia tới vào một điểm.',
    guide='So với dạng y² = 4fx. Tiêu điểm có hoành độ f, đường chuẩn có phương trình x = −f.')

add(11,1,'Vòng quay đổi đơn vị','Đổi góc 30° sang rađian dưới dạng nπ/d, trong đó n/d là phân số tối giản. Tìm n và d.','trig',[field('n','Tử của hệ số π',1,'numer(Rational(30,180))',hi=12),field('d','Mẫu của hệ số π',6,'denom(Rational(30,180))',lo=1,hi=12)],'Vì 180° bằng π rađian nên 30° bằng 30π/180 = π/6 rađian. Phân số 1/6 đã tối giản, do đó n = 1 và d = 6.','180° tương ứng π radian.',angle=30,
    dialogue='Vạch trên vòng quay ghi góc bằng độ. Máy điều khiển lại dùng rađian. Mình cần viết cùng một góc theo đơn vị máy yêu cầu.',
    guide='Một góc 180° bằng π rađian. Hãy lấy tỉ số giữa 30° và 180°.',
    after='Bình đã nhập góc 30° theo đơn vị máy yêu cầu. Bây giờ nhóm cho vòng quay chạy một vòng trọn vẹn từ góc 0 để quan sát tín hiệu.')
add(11,2,'Những lần tín hiệu về 0','Phương trình sin x = 0 có bao nhiêu nghiệm trên đoạn [0; 2π], tính cả hai đầu mút?','trig',[N('Số nghiệm',3,'3',hi=8)],'Sin bằng 0 tại các bội nguyên của π. Trong đoạn từ 0 đến 2π có ba giá trị là 0, π và 2π. Hai đầu mút đều được tính nên có 3 nghiệm.','Đừng bỏ hai đầu đoạn.',angle=0,roots=True,
    dialogue='Màn hình hiện giá trị sin của góc quay. Mình ghi lại lúc màn hình hiện số 0, kể cả lúc bắt đầu và lúc kết thúc nhé.',
    guide='Các nghiệm là bội nguyên của π. Đếm các bội nằm trong đoạn đã cho.',
    after='Các mốc thời gian hiện rõ. Dãy đèn thứ nhất nhấp nháy.')
add(11,3,'Các tầng đèn tăng đều','Số bóng đèn ở mỗi tầng tạo thành cấp số cộng có u₁ = 3, công sai d = 4. Tính số bóng ở tầng 5 và tổng số bóng của 5 tầng đầu.','sequence',[N('u₅',19,'3+(5-1)*4',hi=40),field('sum','S₅',55,'5*(3+19)/2',hi=80)],'Từ tầng 1 lên tầng 5 có 4 lần tăng, mỗi lần thêm 4 bóng. Tầng 5 có 3 + 4 × 4 = 19 bóng. Số bóng trung bình mỗi tầng là (3 + 19)/2 = 11 nên cả 5 tầng có 55 bóng.','Từ số đầu tới số thứ năm có 4 khoảng.',first=3,difference=4,count=5,
    dialogue='Cứ lên một tầng, số bóng đèn lại tăng thêm cùng một lượng.',
    guide='Từ tầng 1 đến tầng 5 có bốn lần tăng. Dùng số đầu và số cuối để tính tổng.',
    after='Dãy đèn đầu đã sáng. Rêu bật dãy đèn phân nhánh.')
add(11,4,'Nhánh robot nhân ba','Số đèn sáng qua từng nhịp tạo thành cấp số nhân với u₁ = 2 và công bội q = 3. Tính số đèn sáng ở nhịp thứ 4.','sequence',[N('u₄',54,'2*3**3',hi=100)],'Mỗi nhịp có số đèn gấp 3 lần nhịp trước. Từ nhịp 1 đến nhịp 4 có ba lần nhân với 3. Dãy số đèn là 2, 6, 18, 54 nên nhịp thứ 4 có 54 đèn.','Mỗi bước nhân cùng hệ số, không cộng 3.',first=2,ratio=3,count=4,
    dialogue='Dãy đèn này tách nhánh sau mỗi nhịp.',
    guide='Từ nhịp đầu tới nhịp thứ tư, cần nhân với công bội mấy lần?')
add(11,5,'Tín hiệu tiến gần','Cho uₙ = (3n + 1)/(2n + 5). Tính giới hạn của uₙ khi n tiến tới dương vô cùng. Viết kết quả dưới dạng phân số tối giản.','limit',[field('n','Tử số giới hạn',3,'numer(Rational(3,2))',hi=8),field('d','Mẫu số giới hạn',2,'denom(Rational(3,2))',lo=1,hi=8)],'Chia cả tử và mẫu cho n, ta được (3 + 1/n)/(2 + 5/n). Khi n tăng mãi, 1/n và 5/n đều tiến về 0. Mẫu tiến về 2 khác 0 nên giới hạn của thương là 3/2.','So bậc cao nhất, không thay vô cực như một số.',numerator=[3,1],denominator=[2,5],
    dialogue='Khi số thứ tự lần đo tăng lên, số trên màn hình tiến gần đến giá trị nào nhỉ?',
    guide='Chia cả tử và mẫu cho n rồi xét các số hạng chứa 1/n.',
    after='Màn hình ổn định nhưng đồ thị vẫn thiếu một điểm.')
add(11,6,'Điểm khuyết của đường truyền','Với x ≠ 2, cho f(x) = (x² − 4)/(x − 2). Tính giới hạn khi x tiến tới 2 để chọn giá trị f(2) sao cho hàm số liên tục.','graph',[N('Giá trị bổ sung tại 2',4,'2+2',hi=10)],'Với x ≠ 2, ta có x² − 4 = (x − 2)(x + 2). Chia cho x − 2 được x + 2, tiến về 4 khi x tiến tới 2. Để hàm liên tục, gán f(2) = 4.','Giới hạn xét lân cận, khác thay thẳng vào biểu thức 0/0.',curve='line',coeff=[1,2],hole=[2,4],range=5,
    dialogue='Đường tín hiệu bị ngắt đúng ở vị trí x = 2.',
    guide='Phân tích tử số thành tích. Khi x ≠ 2, có thể khử nhân tử chung trước khi lấy giới hạn.',
    after='Khoảng trống trên đường tín hiệu đã biến mất. Bình bật bộ khuếch đại.')
add(11,7,'Máy khuếch đại hai lần','Tìm x để bộ khuếch đại đạt mức 2^(x + 1) = 16.','exponential',[field('x','x',3,'4-1',lo=-3,hi=8)],'Viết 16 thành 2⁴. Hai lũy thừa cùng cơ số 2 bằng nhau khi các số mũ bằng nhau. Vậy x + 1 = 4, suy ra x = 3.','Đưa về cùng cơ số.',base=2,offset=1,target=16,
    dialogue='Mỗi nấc tăng của máy làm tín hiệu mạnh gấp đôi.',
    guide='Viết 16 thành một lũy thừa của 2 rồi so sánh các số mũ.',
    after='Máy đã đạt mức yêu cầu. An đọc lệnh trên cổng logarit.')
add(11,8,'Cổng logarit','Giải phương trình log₂(x − 1) = 3 với điều kiện x > 1.','exponential',[field('x','x',9,'2**3+1',lo=0,hi=20)],'Theo định nghĩa lôgarit, log₂(x − 1) = 3 có nghĩa là x − 1 = 2³. Cộng 1 vào hai vế được x = 9. Giá trị này thỏa điều kiện x > 1.','Logarit yêu cầu đối số dương.',base=2,log=True,offset=-1,target=3,
    dialogue='Cổng chỉ chấp nhận giá trị làm biểu thức trong logarit dương.',
    guide='Viết x − 1 dưới dạng lũy thừa cơ số 2 rồi kiểm tra điều kiện của x.')
add(11,9,'Tiếp tuyến của đường bay','Viết phương trình tiếp tuyến của đồ thị y = x² tại điểm có hoành độ 3 dưới dạng y = mx + b. Tìm m và b.','graph',[field('m','m',6,'2*3',lo=-10,hi=10),field('b','b',-9,'3**2-6*3',lo=-15,hi=15)],'Đạo hàm của x² là 2x. Tại x = 3, hệ số góc bằng 6 và điểm tiếp xúc là (3; 9). Thế vào y = 6x + b được 9 = 18 + b, nên m = 6 và b = −9.','Tiếp tuyến phải có đúng độ dốc và đi qua điểm tiếp xúc.',curve='quadratic',coeff=[1,0,0],tangent=True,at=3,range=5,
    dialogue='Tớ muốn biết đường đi hướng về đâu ngay tại điểm này.',
    guide='Hệ số góc là f′(3). Thay tọa độ tiếp điểm vào phương trình tiếp tuyến để tìm b.',
    after='Trên đồ thị xuất hiện một tiếp tuyến. Bình chuyển sang xem chuyển động của xe.')
add(11,10,'Vận tốc và tốc độ','Vị trí của xe trên trục số là s(t) = t² − 4t. Tại t = 1, tính vận tốc có dấu và tốc độ của xe.','graph',[field('velocity','Vận tốc',-2,'2*1-4',lo=-8,hi=8),field('speed','Tốc độ',2,'Abs(2*1-4)',hi=10)],'Lấy đạo hàm của vị trí theo thời gian được v(t) = 2t − 4. Thay t = 1 được vận tốc −2. Dấu âm cho biết xe đi ngược chiều dương. Tốc độ là |−2| = 2.','Vận tốc âm chỉ hướng, tốc độ không âm.',curve='quadratic',coeff=[1,-4,0],at=1,query='motion',range=5,
    dialogue='Xe chạy ngược chiều dương. Đồng hồ tốc độ sẽ báo gì nhỉ?',
    guide='Vận tốc là đạo hàm của s theo t. Tốc độ là giá trị tuyệt đối của vận tốc.',
    after='Xe dừng ở kho. Rêu kéo bản vẽ khung máy xuống.')
add(11,11,'Hai thanh trên khung hộp','Cho hình hộp ABCD.A′B′C′D′. Chọn quan hệ vị trí giữa hai đường thẳng AB và C′C.','space',[N('Quan hệ AB và C′C',2,'2',lo=0,hi=2,labels={0:'Cắt nhau',1:'Song song',2:'Chéo nhau'})],'AB nằm trong mặt đáy ABCD. Đường C′C chỉ gặp mặt đáy tại C, mà C không thuộc AB. Hai đường không cắt nhau và cũng không song song, nên chúng chéo nhau.','Xem cả quan hệ mặt phẳng, không chỉ nét vẽ.',relation='skew',
    dialogue='Nhìn từ phía này hai thanh như cắt nhau. Mình xem lại trong không gian nhé.',
    guide='Xét xem hai đường có cùng nằm trong một mặt phẳng hay không.',
    after='Bình đánh dấu hai thanh lên bản vẽ rồi đo đường chéo của kho.')
add(11,12,'Đường chéo kho không gian','Kho hình hộp chữ nhật có ba kích thước 3 m, 4 m và 12 m. Đường chéo không gian của kho dài bao nhiêu mét?','solid',[N('Đường chéo (m)',13,'sqrt(3**2+4**2+12**2)',hi=25)],'Đường chéo mặt đáy dài √(3² + 4²) = 5 m. Đường chéo này và chiều cao 12 m là hai cạnh góc vuông của một tam giác vuông. Đường chéo không gian dài √(5² + 12²) = 13 m.','Dùng Pythagore hai lần hoặc cộng bình phương ba cạnh vuông góc.',shape='box',dims=[3,4,12],diagonal=True,
    dialogue='Dây tín hiệu phải đi từ một đỉnh kho đến đỉnh đối diện.',
    guide='Tìm đường chéo đáy rồi dùng định lí Pythagore với chiều cao của kho.')
add(11,13,'Hai phép thử độc lập','Tung độc lập hai đồng xu cân đối. Viết xác suất cả hai đồng xu đều ngửa dưới dạng phân số tối giản.','probability',[field('n','Tử số',1,'numer(Rational(1,2)*Rational(1,2))',hi=4),field('d','Mẫu số',4,'denom(Rational(1,2)*Rational(1,2))',lo=1,hi=8)],'Mỗi đồng xu có xác suất ngửa bằng 1/2. Vì hai lần xuất hiện mặt ngửa độc lập, ta nhân hai xác suất. Xác suất cả hai đồng đều ngửa bằng 1/2 × 1/2 = 1/4.','Nhân xác suất khi đã biết độc lập.',counts=[1,3],source='NN thuận lợi trong NN, NS, SN, SS',
    dialogue='Mỗi đồng xu đại diện cho một kênh tín hiệu.',
    guide='Vì hai lần tung độc lập, hãy nhân xác suất ngửa của từng đồng xu.',
    after='Hai kênh đều phản hồi. An mở bảng số liệu phân nhóm.')
add(11,14,'Trung bình theo nhóm','Hai nhóm số liệu có trung điểm lần lượt là 5 và 15, với tần số tương ứng là 2 và 3. Dùng trung điểm để ước lượng số trung bình của mẫu.','statistics',[N('Trung bình ước lượng',11,'(5*2+15*3)/(2+3)',hi=20)],'Thay mỗi giá trị bằng trung điểm nhóm của nó, ta có hai số 5 và ba số 15. Tổng ước lượng là 5 × 2 + 15 × 3 = 55. Chia cho 5 quan sát được trung bình xấp xỉ 11.','Trung điểm phải có trọng số là tần số.',values=[5,15],weights=[2,3],
    dialogue='Tớ chỉ có bảng ghép nhóm, không còn từng số đo ban đầu.',
    guide='Mỗi trung điểm được tính số lần bằng tần số của nhóm. Chia tổng có trọng số cho tổng tần số.',
    after='Rêu ghi chú đây là giá trị ước lượng rồi mở đồ thị khuếch đại.')
add(11,15,'Độ dốc bộ khuếch đại','Cho f(x) = (3x + 1)². Tính đạo hàm của hàm số tại x = 1.','graph',[N('f′(1)',24,'2*(3*1+1)*3',hi=50)],'Đặt u = 3x + 1. Đạo hàm của u² theo x là 2u × u′, trong đó u′ = 3. Thay x = 1 được u = 4 nên f′(1) = 2 × 4 × 3 = 24.','Đừng quên đạo hàm bên trong bằng 3.',curve='quadratic',coeff=[9,6,1],at=1,query='derivative',range=2,
    dialogue='Tớ cần biết đầu ra thay đổi nhanh thế nào khi đầu vào ở mức 1.',
    guide='Lấy đạo hàm của bình phương rồi nhân với đạo hàm của biểu thức trong ngoặc.',
    after='Đồ thị đã có độ dốc đúng. Bình chuyển máy sang chế độ giảm tín hiệu.')
add(11,16,'Cơ số nhỏ hơn một','Giải bất phương trình (1/2)^x > 1. Nhập điểm biên rồi chọn phía chứa nghiệm. Không lấy điểm biên.','interval',[field('bound','Mốc',0,'0',lo=-5,hi=5),field('side','Phía nghiệm',-1,'-1',lo=-1,hi=1,labels={-1:'Bên trái',0:'Chỉ mốc',1:'Bên phải'})],'Viết 1 thành (1/2)⁰. Vì cơ số 1/2 nằm giữa 0 và 1 nên hàm số giảm. Muốn giá trị lớn hơn tại 0, số mũ phải nhỏ hơn 0. Chọn phía trái mốc 0 và bỏ chính mốc này.','Hàm mũ cơ số nhỏ hơn 1 giảm.',strict=True,range=5,source='(1/2)^x > 1',
    dialogue='Nút cuối cùng dùng cơ số nằm giữa 0 và 1.',
    guide='Viết 1 thành lũy thừa có cùng cơ số và dùng tính nghịch biến của hàm mũ.')

add(12,1,'Bảng điều khiển biến thiên','Cho f(x) = x³ − 3x. Giải phương trình f′(x) = 0 và nhập hai nghiệm theo thứ tự tăng dần.','graph',[field('a','Nghiệm nhỏ của f′',-1,'-1',lo=-4,hi=4),field('b','Nghiệm lớn của f′',1,'1',lo=-4,hi=4)],'Lấy đạo hàm được f′(x) = 3x² − 3. Đặt bằng 0 rồi chia hai vế cho 3, ta có x² = 1. Cả −1 và 1 đều có bình phương bằng 1. Nhập −1 trước rồi đến 1.','Nghiệm đạo hàm chỉ là mốc; phải xét dấu hai bên.',curve='cubic',coeff=[1,0,-3,0],critical=True,range=3,
    dialogue='Tớ muốn biết khi nào giá trị trên màn hình tăng, khi nào giảm. Trước khi lập bảng biến thiên, mình tìm những vị trí mà đạo hàm bằng 0 nhé.',
    guide='Tính đạo hàm rồi đặt nhân tử chung để đưa phương trình về hiệu hai bình phương.',
    after='Bảng điều khiển đã có các mốc. An chuyển sang xem giới hạn vận hành.')
add(12,2,'Giá trị lớn nhất và nhỏ nhất trên một đoạn','Tìm giá trị nhỏ nhất và giá trị lớn nhất của f(x) = (x − 2)² + 1 trên đoạn [0; 5].','graph',[field('min','Giá trị nhỏ nhất',1,'(2-2)**2+1'),field('max','Giá trị lớn nhất',10,'(5-2)**2+1')],'Bình phương (x − 2)² nhỏ nhất bằng 0 khi x = 2 nên giá trị nhỏ nhất của hàm là 1. Trên đoạn đã cho, 5 cách 2 xa nhất. Giá trị lớn nhất là f(5) = 3² + 1 = 10.','Đừng quên hai đầu đoạn.',curve='quadratic',coeff=[1,-4,5],interval=[0,5],query='extrema',range=5,
    dialogue='Bộ điều khiển chỉ hoạt động trên đoạn được đánh dấu.',
    guide='So sánh giá trị hàm số tại điểm dừng trong đoạn và tại cả hai đầu mút.',
    after='Phạm vi hoạt động đã rõ. Rêu phát hiện một chỗ đứt trên đồ thị tín hiệu.')
add(12,3,'Đường truyền có tiệm cận','Đồ thị hàm số y = (2x + 1)/(x − 3) có tiệm cận đứng x = a và tiệm cận ngang y = b. Tìm a và b.','graph',[field('a','a',3,'3',lo=-6,hi=6),field('b','b',2,'2',lo=-6,hi=6)],'Mẫu bằng 0 tại 3, tử tại đó bằng 7 khác 0 nên x=3 là tiệm cận đứng. Tỉ số hệ số bậc nhất là 2 nên y=2 là tiệm cận ngang.','Kiểm nhân tử có bị khử không.',curve='rational',range=7,
    dialogue='Tín hiệu thay đổi rất nhanh khi tới gần một giá trị của x.',
    guide='Xét nghiệm của mẫu số và giới hạn của hàm khi x tiến tới vô cực.',
    after='Bình khoanh vùng cần tránh rồi mang bản vẽ vườn ra sân.')
add(12,4,'Vườn lớn nhất với dây cố định','Dùng 40 m dây rào kín một khu vườn hình chữ nhật. Một cạnh dài x mét. Tìm x để diện tích lớn nhất và tính diện tích đó.','rectangle',[field('x','Cạnh x (m)',10,'20/2',lo=1,hi=19),field('area','Diện tích lớn nhất (m²)',100,'10*(20-10)',hi=150)],'Nửa chu vi là 20 m nên cạnh kia dài 20 − x. Diện tích x(20 − x) = 100 − (x − 10)² không thể vượt quá 100. Dấu bằng xảy ra khi x = 10 m. Khi đó diện tích lớn nhất là 100 m².','Cực đại phải thuộc miền kích thước dương.',width=10,height=10,optimization=True,
    dialogue='Mình muốn dùng hết cuộn dây để rào được khu vườn rộng nhất.',
    guide='Từ nửa chu vi, biểu diễn cạnh kia theo x rồi tìm đỉnh của parabol diện tích.')
add(12,5,'Vectơ trong kho Oxyz','Trong hệ tọa độ Oxyz, vectơ dịch chuyển là u = (2; 3; 6). Tính độ dài của u.','vector',[N('Độ dài',7,'sqrt(2**2+3**2+6**2)',hi=15)],'Bình phương độ dài vectơ bằng tổng bình phương ba tọa độ. Ta có |u|² = 2² + 3² + 6² = 49. Độ dài không âm nên |u| = 7.','Bình phương đủ ba tọa độ.',u=[2,3,6],dimension=3,
    dialogue='Đường từ kho đến trạm có cả độ cao, đừng bỏ qua tọa độ thứ ba nhé.',
    guide='Lấy căn bậc hai của tổng bình phương ba tọa độ.',
    after='An vẽ đường nối kho với trạm. Một mặt phẳng giới hạn hiện trên màn hình.')
add(12,6,'Khoảng cách tới mặt phẳng','Trong hệ tọa độ Oxyz, tính khoảng cách từ gốc O đến mặt phẳng x + 2y + 2z − 9 = 0.','space',[N('Khoảng cách',3,'Abs(-9)/sqrt(1**2+2**2+2**2)',hi=10)],'Thay tọa độ (0; 0; 0) vào vế trái của phương trình mặt phẳng rồi lấy giá trị tuyệt đối, ta được 9. Chia cho độ dài vectơ pháp tuyến (1; 2; 2), ta có d = 9/√(1 + 4 + 4) = 3.','Chia trị tuyệt đối biểu thức cho độ dài pháp tuyến.',plane=[1,2,2,-9],
    dialogue='Máy bay xuất phát ở O. Mình cần biết khoảng cách ngắn nhất tới mặt phẳng này.',
    guide='Thay tọa độ O vào vế trái, lấy giá trị tuyệt đối rồi chia cho độ dài vectơ pháp tuyến.',
    after='Bình ghi khoảng cách an toàn rồi cho máy bay chạy thử.')
add(12,7,'Vị trí máy bay theo thời gian','Máy bay xuất phát từ A = (1; 2; 3) và chuyển động theo vectơ u = (2; 0; −1). Tìm tọa độ M = A + tu khi t = 2.','space',[field('x','Mₓ',5,'1+2*2',lo=-10,hi=10),field('y','Mᵧ',2,'2+2*0',lo=-10,hi=10),field('z','M𝓏',1,'3+2*(-1)',lo=-10,hi=10)],'Trong hai đơn vị thời gian, độ dịch chuyển là 2u = (4; 0; −2). Cộng từng tọa độ với A, ta được M = (1 + 4; 2 + 0; 3 − 2) = (5; 2; 1).','Dùng cùng tham số t=2 cho cả ba tọa độ.',point=[1,2,3],direction=[2,0,-1],parameter=2,
    dialogue='Tớ sẽ đánh dấu vị trí máy bay sau hai đơn vị thời gian.',
    guide='Tính từng tọa độ của 2u rồi cộng với tọa độ tương ứng của A.',
    after='Máy bay chuyển về bản ghi đầu tiên. An tìm hằng số còn thiếu.')
add(12,8,'Khôi phục công thức từ đạo hàm','Biết F′(x) = 2x và F(1) = 3. Viết F(x) = x² + C. Tìm hằng số C.','integral',[field('c','Hằng số C',2,'3-1**2',lo=-5,hi=8)],'Vì đạo hàm của hằng số bằng 0, ta cần dùng điều kiện F(1) để tìm C. Thay x = 1 được 1² + C = 3. Trừ 1 ở hai vế ta có C = 2.','Hằng số cần điều kiện ban đầu để xác định.',power=1,coefficient=2,antiderivative=True,
    dialogue='Mình chỉ còn tốc độ thay đổi và một giá trị đo được của tín hiệu.',
    guide='Thay x = 1 vào công thức của F rồi dùng số đo đã biết.')
add(12,9,'Trạm dùng bao nhiêu điện trong hai giờ?','Sau x giờ, công suất của trạm là 3x² kW. Tính điện năng trạm dùng trong hai giờ đầu, tính bằng kWh. Em cần tính tích phân của 3x² từ 0 đến 2. Thử đổi số dải trên hình để quan sát.','integral',[N('Điện năng (kWh)',8,'2**3-0**3',hi=20),field('panels','Số dải quan sát',4,'4',lo=2,hi=16)],'Vì đạo hàm của x³ là 3x², ta dùng nguyên hàm x³. Lấy giá trị tại cận trên trừ giá trị tại cận dưới, tích phân bằng 2³ − 0³ = 8. Vậy trong hai giờ đầu, trạm dùng 8 kWh điện.','Lấy giá trị nguyên hàm cận trên trừ cận dưới.',power=2,coefficient=3,lower=0,upper=2,explore=['panels'],
    dialogue='Mỗi dải trên đồ thị cho biết gần đúng điện năng trong một khoảng thời gian ngắn. Tớ cần tính chính xác tổng điện năng trong cả hai giờ.',
    guide='Tìm một nguyên hàm của 3x² rồi lấy giá trị ở cận trên trừ giá trị ở cận dưới.',
    after='Sổ điện đã ghi đủ. Rêu mang tới bản vẽ bộ phận quay của trạm.')
add(12,10,'Diện tích và dấu','Tính diện tích miền giữa y = x và trục Ox trên [0; 2]. Quay miền đó quanh Ox được khối có thể tích V = kπ. Viết k dưới dạng phân số tối giản.','integral',[field('area','Diện tích',2,'2**2/2'),field('n','Tử số k',8,'numer(Rational(8,3))'),field('d','Mẫu số k',3,'denom(Rational(8,3))',lo=1,hi=10)],'Trên [0; 2], x không âm nên diện tích là ∫₀² x dx = [x²/2]₀² = 2. Khi quay quanh Ox, mỗi lát cắt có bán kính x và diện tích πx². Thể tích là π∫₀² x² dx = 8π/3, nên k = 8/3.','Thể tích tròn xoay bình phương hàm bán kính.',power=1,coefficient=1,lower=0,upper=2,rotation=True,
    dialogue='Cùng một miền phẳng, khi quay quanh trục sẽ tạo ra một khối.',
    guide='Diện tích dùng tích phân của x. Khi quay, mỗi lát cắt là hình tròn bán kính x nên cần tích phân của x² để tìm k.',
    after='Bộ phận quay đã khớp. Bình nhận số đo thử từ hai nhóm linh kiện.')
add(12,11,'Phương sai phép đo ghép nhóm','Hai nhóm có trung điểm 5 và 15, mỗi nhóm có tần số 2. Dùng trung điểm để ước lượng trung bình và phương sai, với mẫu số là tổng tần số.','statistics',[field('mean','Trung bình',10,'(5*2+15*2)/4'),field('n','Phương sai',25,'((5-10)**2*2+(15-10)**2*2)/4')],'Dùng trung điểm, ta được bốn giá trị 5, 5, 15, 15. Trung bình là 40/4 = 10. Mỗi giá trị cách 10 đúng 5 đơn vị, nên trung bình các bình phương độ lệch bằng 5² = 25. Đây là phương sai ước lượng.','Tần số phải có trong cả tổng và mẫu số.',values=[5,15],weights=[2,2],
    dialogue='Mình cần so sánh độ phân tán của các số đo từ xưởng.',
    guide='Tính trung bình có trọng số trước. Sau đó lấy trung bình có trọng số của các bình phương độ lệch.',
    after='Độ phân tán đã được ghi lại. Một linh kiện lỗi cần được truy về đúng xưởng.')
add(12,12,'Linh kiện lỗi đến từ xưởng nào?','Xưởng A sản xuất 60% số linh kiện, xưởng B sản xuất 40%. Tỉ lệ lỗi tương ứng là 2% và 5%. Chọn ngẫu nhiên một linh kiện và thấy nó bị lỗi. Tính xác suất linh kiện đó do A sản xuất, dưới dạng phân số tối giản.','probability',[field('n','Tử số',3,'numer((Rational(60,100)*Rational(2,100))/(Rational(60,100)*Rational(2,100)+Rational(40,100)*Rational(5,100)))'),field('d','Mẫu số',8,'denom((Rational(60,100)*Rational(2,100))/(Rational(60,100)*Rational(2,100)+Rational(40,100)*Rational(5,100)))',lo=1,hi=20)],'Hình dung 1.000 linh kiện. Xưởng A làm 600 chiếc, có 600 × 2% = 12 chiếc lỗi. Xưởng B làm 400 chiếc, có 400 × 5% = 20 chiếc lỗi. Trong 32 chiếc lỗi có 12 chiếc từ A nên xác suất cần tìm là 12/32 = 3/8.','Đảo điều kiện phải chia cho xác suất lỗi của cả hai nhóm.',counts=[12,20],source='Trong 1.000: A lỗi 12 · B lỗi 20',bayes=True,
    dialogue='Khi đã biết linh kiện bị lỗi, mình cần xét riêng những linh kiện lỗi.',
    guide='Tính xác suất vừa thuộc A vừa lỗi rồi chia cho xác suất bị lỗi từ cả hai xưởng.')

# Each chapter has its own opening and ending, including when opened directly.
WORLDS = {
    1: ('Khu vườn của những hạt giống', 'An & Nếp', [
        ('Giỏ hạt bị đổ',
         'Mèo Mướp nhảy lên xe. Giỏ hạt giống đổ xuống cỏ. An và robot Nếp phải nhặt hết hạt cho vào giỏ rồi mới mang ra vườn gieo.',
         'Giỏ hạt đã đầy. Nếp cất táo vào túi. Bỗng một cơn gió làm tấm biển ở cổng vườn nghiêng hẳn đi.'),
        ('Dựng biển ở cổng vườn',
         'Gió xoay tấm biển ở cổng vườn. An nhặt được mấy que tre để dựng biển. Nếp chạy đi tìm sỏi chèn chân biển.',
         'Biển đã đứng vững. Hai bạn chia nhau mang táo về nhà.'),
        ('Hẹn ngày vườn nở',
         'Tấm biển mới còn thiếu số nhà. Phải ghi đúng địa chỉ và giờ hẹn thì các bạn mới tìm được vườn cây.',
         'Đúng giờ hẹn, các bạn mang bình tưới tới. Bên tấm biển mới, một mầm xanh vừa nhú lên.'),
    ]),
    2: ('Chuyến tàu quà tặng', 'Bình & Nếp', [
        ('Khôi phục sổ toa',
         'Nước làm nhòe cuốn sổ ở nhà ga. Bình đọc số ghi trên từng toa tàu. Robot Nếp đếm số thùng quà trên toa để cả hai cùng ghi lại vào sổ.',
         'Đèn trên các toa cùng sáng. Qua cửa sổ, Bình thấy hai đội bốc hàng ở bến tiếp theo.'),
        ('Chia hàng ở bến',
         'Tàu dừng ở bến tiếp theo. Bình mang bánh mời hai đội bốc hàng. Sau đó, bạn còn phải kiểm vé và đo đoạn đường ray vừa nối.',
         'Hai đội đã nhận đủ bánh. Nếp cất can nước lên tàu để dùng dọc đường.'),
        ('Vé tới ngày hội',
         'Tàu sắp chạy chuyến cuối. Nếp lo giờ khởi hành, còn Bình chuẩn bị biển chỉ đường và trò bốc thẻ ở ngày hội.',
         'Còi tàu vang lên. Các bạn ở ngày hội ùa ra đón những toa quà sáng đèn.'),
    ]),
    3: ('Bưu điện bên rừng', 'An & Bình', [
        ('Các bến chuyển thư',
         'Chú đưa thư nhờ An và Bình chuyển bản đồ đến trại bên rừng. Đầu tiên, hai bạn phải chọn đúng đường và xếp đủ xe cho đoàn.',
         'Cả người và hàng đều đã có xe. Từng đội nhận phần việc của mình.'),
        ('Dựng trại bản đồ',
         'Đến bìa rừng, An lấy sổ ghi vật tư. Bình mở bản đồ, tìm chỗ dựng hàng rào và trải thảm trong lều.',
         'Thảm đã trải kín sàn lều, kiện hàng cuối cũng đã có nhãn mới.'),
        ('Nhật ký chuyến đi',
         'Trước khi trao bản đồ cho trại, hai bạn cần ghi lại giờ đến, tiền ăn cùng kết quả thu gom chai.',
         'Chú đưa thư nhận được tin báo. Bản đồ đã tới trại, kèm một trang nhật ký cho đoàn sau.'),
    ]),
    4: ('Hải trình bản đồ sao', 'An, Bình & Nếp', [
        ('Bến vật tư',
         'Một cơn gió thổi tung bản đồ sao ở triển lãm. An và Bình cùng robot Nếp thu dọn vật tư, chuẩn bị căng lại buồm cho con tàu mô hình.',
         'Góc buồm đã mở, kiện hàng đầu tiên cũng vừa lên tàu.'),
        ('Máy nâng và hàng hóa',
         'Máy nâng báo sai số thùng. Nếp nhờ hai bạn kiểm lại sổ kho, chia hàng và tính tiền mua các hộp đựng linh kiện.',
         'Những hộp linh kiện cuối cùng đã được xếp gọn bên cạnh máy nâng.'),
        ('Khung buồm',
         'Khi căng buồm, An phát hiện tấm vải bị thiếu một góc. Cả nhóm cần đo lại vải, kiểm tra khung và gọi hàng từ ba bến.',
         'Mảnh vải hình thoi vừa khít khung. Từ ba bến, các kiện hàng cũng đã về đủ.'),
        ('Những mảnh bản đồ',
         'Bình tìm được những mảnh bản đồ sao trong hộp vải. Muốn ghép được đường đi, hai bạn phải đọc các phần trên cùng một thang chia.',
         'Các vạch trên bản đồ nối liền nhau. Đường đến hải đăng đã hiện ra.'),
        ('Hải đăng tín hiệu',
         'Hải đăng ở cuối bản đồ vẫn chưa sáng. Nhóm cần đọc phần bản đồ còn lại, kiểm nước và thử tín hiệu ở đỉnh tháp.',
         'Đèn xanh lóe lên trên sa bàn. Nếp đặt bản đồ đã ghép bên cạnh nhật ký thử đèn.'),
    ]),
    7: ('Đoàn khảo sát thung lũng', 'An, Bình & Rêu', [
        ('Pin và vật tư',
         'Trạm quan sát trong thung lũng vừa tắt đèn. Robot Rêu thấy màn hình ghi cả lượng pin đã dùng và lượng pin vừa sạc. An và Bình phải tính lại mức pin và chia việc để kịp dựng trạm.',
         'Đèn báo pin đã sáng. Mỗi đội nhận đủ mẫu và biết mình có bao nhiêu ngày làm việc.'),
        ('Khung trạm khảo sát',
         'Đội khảo sát đã tới chân dốc. Muốn lắp khung trạm, cả nhóm cần đọc thông số của máy và ráp đúng hai giá đỡ hình tam giác.',
         'Hai giá đỡ khớp nhau. Rêu đặt máy đo lên khung, hướng về phía kho.'),
        ('Nhật ký thung lũng',
         'Còn một thanh giằng chưa lắp và một kho mẫu chưa đo. Trước khi rời thung lũng, cả nhóm cần ghi rõ cách chọn mẫu cho ca sau.',
         'Trạm đã hoạt động. Rêu cất thẻ rút mẫu cùng bản ghi số liệu vào ngăn kéo cho ca sau.'),
    ]),
    8: ('Xưởng cầu và cánh buồm', 'An, Bình & Rêu', [
        ('Xưởng biểu thức',
         'Quạt thử gió thổi bay nhãn linh kiện của mô hình cầu. Rêu nhặt được bản vẽ. An và Bình dựa vào các biểu thức còn lại để ghép nhãn về đúng chỗ.',
         'Từng linh kiện đã có nhãn. Chiếc cân báo hai bên vừa bằng nhau.'),
        ('Tuyến cầu tọa độ',
         'Khách bắt đầu tới bến. Bình nhận quầy vé, An đánh dấu tuyến cầu, còn Rêu đo những tấm nền phải lắp trước giờ mở cửa.',
         'Tuyến cầu đã nối hai bờ. Tấm nền cuối cùng vừa khít khoảng trống.'),
        ('Cánh buồm và mái trạm',
         'Gió thử lại nổi lên. Cả nhóm cần lắp thanh giằng cho buồm, dựng mái trạm và xem cảm biến đã ghi được bao nhiêu lần thử thành công.',
         'Mái trạm đứng vững trên sa bàn. Rêu gửi kèm số lần thử thành công để đội sau đối chiếu.'),
    ]),
    9: ('Bến cảng tín hiệu', 'An & Bình', [
        ('Khôi phục bộ điều khiển',
         'Bộ điều khiển cảng mô hình vừa mất bộ nhớ. An và Bình mở bản ghi dự phòng để tìm lại mức tải và vị trí của tín hiệu đầu tiên.',
         'Đèn báo tải chuyển sang màu xanh. Màn hình vẽ lại được đoạn đầu của đường bay.'),
        ('Đường bay và dây neo',
         'Hai đèn chỉ đường vẫn tắt. Để đưa khách ra bến, hai bạn phải xác định nơi đặt đèn, kiểm vé và đo lại dây neo.',
         'Hai đèn đã vào vị trí. Dây neo căng vừa đủ để giữ tàu ở bến.'),
        ('Vòng tín hiệu quanh cảng',
         'Từ mép hồ, An thấy đèn phản chiếu trên mặt nước. Bình cần căn góc nhìn, đo bồn chứa và kiểm lại bản ghi tín hiệu trước khi mở cảng.',
         'Dải đèn quanh cảng đã sáng trở lại. Trong sổ, Bình ghi riêng số lần đèn đỏ và tỉ lệ của chúng.'),
    ]),
    10: ('Trung tâm bản đồ quỹ đạo', 'An, Bình & Rêu', [
        ('Miền an toàn và đường bay',
         'Hai đội cần gặp nhau trên cùng một con đường. Bản đồ của mỗi đội chỉ cho phép họ đi trên một đoạn. Rêu nhờ An và Bình tìm chỗ cả hai đội đều đến được trước khi thử đường bay.',
         'Hai bản đồ đã khớp vùng hẹn. Khoảng cách giữa các trạm cũng được ghi lên bản vẽ.'),
        ('Hệ tọa độ điều hướng',
         'Một máy bay thử nghiệm vừa mất tín hiệu. Muốn tìm lại nó, cả nhóm phải đưa tuyến phố, vùng phủ sóng và quỹ đạo lên cùng hệ tọa độ.',
         'Máy bay đã trở lại vùng phủ sóng. Đội điều hướng cũng đã có danh sách phân công.'),
        ('Mã chọn và kiểm dữ liệu',
         'Máy bay mang về một loạt số đo mới. Trước khi in bản đồ, An kiểm tra mã, độ phân tán của số liệu và vùng cảm biến có thể hoạt động.',
         'Rêu in bản đồ có đủ vị trí ăng ten, giới hạn cảm biến và chú thích cho từng phép đo.'),
    ]),
    11: ('Đài quan sát thời gian', 'An, Bình & Rêu', [
        ('Nhịp vòng quay',
         'Khi đồng hồ đài quan sát chạy sai nhịp, các dãy đèn trên tháp bật tắt lộn xộn. Cả nhóm bắt đầu từ vòng quay điều khiển đèn.',
         'Vòng quay và hai dãy đèn đã cùng khởi động đúng nhịp.'),
        ('Tín hiệu tiến gần',
         'Một điểm trên đường truyền vẫn bị mất tín hiệu. Bình muốn biết tín hiệu tiến tới đâu trước khi chỉnh lại hai bộ khuếch đại.',
         'Điểm bị khuyết đã được nối lại. Màn hình đài quan sát hiện rõ đường chuyển động.'),
        ('Độ dốc và khung đài',
         'Bây giờ đài đã nhận được vị trí của xe quan sát. An cần tìm hướng chuyển động, còn Bình đo khung đỡ máy thu trên nóc kho.',
         'Hướng xe và kích thước khung đã khớp với bản vẽ. Máy thu bắt đầu gửi về số liệu.'),
        ('Xác suất và bộ khuếch đại',
         'Ca trực cuối phải kiểm tra hai kênh nhận tín hiệu và chọn mức khuếch đại. Rêu lưu lại cả những số liệu chỉ có thể ước lượng.',
         'Kim đồng hồ trở về đúng nhịp. Trên tháp, hai dãy đèn sáng lên theo hiệu lệnh của đài.'),
    ]),
    12: ('Mạng lưới thành phố tương lai', 'An, Bình & Rêu', [
        ('Chọn phương án tối ưu',
         'Để thắp sáng thành phố mô hình, An và Bình phải kiểm tra tín hiệu của trạm điều khiển đèn. Sau đó, hai bạn sẽ tính cách rào khu vườn sao cho có nhiều đất trồng cây nhất.',
         'Vùng đặt trạm và khu vườn đã được đánh dấu trên bản đồ. Đội khảo sát bắt đầu định vị trong không gian.'),
        ('Định vị trong không gian',
         'Rêu gửi về tọa độ của máy bay và bản vẽ mặt phẳng giới hạn. Cả nhóm phải kiểm đường bay trước khi khôi phục bản ghi đầu tiên của trạm.',
         'Máy bay đã tới trạm. Từ số đo ban đầu, Bình khôi phục được công thức lưu dữ liệu.'),
        ('Tích lũy và kiểm định',
         'Trước giờ bật đèn, Bình tổng hợp lượng điện đã dùng. An đo bộ phận quay của trạm và kiểm tra lô linh kiện có dấu hiệu bị lỗi.',
         'Đèn sáng dọc các tuyến phố. Rêu gửi đội bảo trì kết quả kiểm tra cùng thông tin về lô linh kiện cần xem lại.'),
    ]),
}


def build():
    math_checks, chapters, cases = [], {}, {}
    x = sp.Symbol('x', real=True)
    def verify(label, grade, number, keys, computed):
        expected = {f['key']:f['answer'] for f in rows[grade,number]['fields']}
        keys = [keys] if isinstance(keys,str) else keys
        computed = [computed] if len(keys)==1 else computed
        for key, value in zip(keys,computed):
            assert sp.simplify(value-expected[key]) == 0, (label,key,value,expected[key])
        math_checks.append(dict(stage=f'g{grade}-world-{number:02}',check=label,passed=True))
    verify('largest integer satisfying strict triangle inequalities',7,10,'n',max(n for n in range(1,10) if abs(3-5)<n<3+5))
    verify('expand (x+3)^2 and read both coefficients',8,2,['b','c'],[sp.expand((x+3)**2).coeff(x),sp.expand((x+3)**2).coeff(x,0)])
    verify('factor difference of squares',8,3,'n',max(sp.solve(x*x-9,x)))
    verify('solve linear equation',8,5,'x',sp.solve(3*x+5-17,x)[0])
    verify('word equation and integer ticket count',8,6,'x',sp.solve(12*x+5-53,x)[0])
    verify('solve two simultaneous equations',9,1,['x','y'],[3,2])
    assert sp.linsolve([x+sp.Symbol('y')-5,x-sp.Symbol('y')-1],(x,sp.Symbol('y'))) == sp.FiniteSet((3,2))
    assert sp.solve_univariate_inequality(-2*x<6,x).as_set() == sp.Interval.open(-3,sp.oo)
    verify('quadratic roots derived symbolically',9,6,['a','b'],sp.solve(x*x-5*x+6,x))
    verify('chord from right triangle',9,9,'n',2*sp.sqrt(5**2-3**2))
    assert sp.Interval(1,5).intersect(sp.Interval(3,7)) == sp.Interval(3,5)
    verify('vertex derived from derivative',10,3,['x','y'],[sp.solve(sp.diff(x*x-4*x+3,x),x)[0],(x*x-4*x+3).subs(x,2)])
    assert sp.solve_univariate_inequality((x-2)*(x-5)<0,x).as_set() == sp.Interval.open(2,5)
    verify('cosine rule at exact angle',10,5,'n',3**2+5**2-2*3*5*sp.cos(sp.pi/3))
    verify('population variance recomputed from observations',10,12,['mean','n','d'],[sp.Rational(2+4+6,3),sp.numer(sum((sp.Integer(v)-4)**2 for v in [2,4,6])/3),sp.denom(sum((sp.Integer(v)-4)**2 for v in [2,4,6])/3)])
    verify('sequence limit from symbolic rational function',11,5,['n','d'],[sp.numer(sp.limit((3*x+1)/(2*x+5),x,sp.oo)),sp.denom(sp.limit((3*x+1)/(2*x+5),x,sp.oo))])
    verify('removable hole: two-sided limit',11,6,'n',sp.limit((x*x-4)/(x-2),x,2))
    slope = sp.diff(x*x,x).subs(x,3)
    verify('tangent slope and intercept derived symbolically',11,9,['m','b'],[slope,9-slope*3])
    velocity=sp.diff(x*x-4*x,x).subs(x,1)
    verify('signed velocity and nonnegative speed',11,10,['velocity','speed'],[velocity,abs(velocity)])
    verify('chain rule derivative',11,15,'n',sp.diff((3*x+1)**2,x).subs(x,1))
    verify('stationary points from derivative',12,1,['a','b'],sp.solve(sp.diff(x**3-3*x,x),x))
    values=[((x-2)**2+1).subs(x,k) for k in [0,2,5]]
    verify('closed interval extrema include both endpoints',12,2,['min','max'],[min(values),max(values)])
    verify('horizontal asymptote at infinity',12,3,'b',sp.limit((2*x+1)/(x-3),x,sp.oo))
    verify('optimum rectangle from derivative',12,4,['x','area'],[sp.solve(sp.diff(x*(20-x),x),x)[0],(x*(20-x)).subs(x,10)])
    verify('primitive constant from initial value',12,8,'c',3-sp.integrate(2*x,x).subs(x,1))
    verify('definite integral independently integrated',12,9,'n',sp.integrate(3*x*x,(x,0,2)))
    volume=sp.integrate(x*x,(x,0,2))
    verify('geometric area and volume integral',12,10,['area','n','d'],[sp.integrate(x,(x,0,2)),sp.numer(volume),sp.denom(volume)])
    grade4 = json.loads((ROOT/'dist/course-data.js').read_text(encoding='utf-8').split('=',1)[1].strip().removesuffix(';'))['units']
    for grade, world in WORLDS.items():
        world_title, characters, stories = world
        topic_rows = list(grade4.items()) if grade == 4 else [(f'G{grade:02}T{i:02}', row) for i,row in enumerate(catalog[grade],1)]
        assert len([k for k in rows if k[0] == grade]) == len(topic_rows)
        q, rem = divmod(len(topic_rows), len(stories))
        chapters[str(grade)] = []
        offset = 0
        for ci, (name, intro, ending) in enumerate(stories):
            size = q + (ci < rem)
            mid = f'ADV-G{grade}-C{ci+1}'
            mission = dict(id=mid,grade=grade,chapter=ci+1,title=name,worldTitle=world_title,theme='world',version=2,
                characters=characters,intro=intro,
                heroLine=f'{world_title} · Đồng hành cùng {characters}.',
                ending=ending,rewardBadge='Người hoàn thành hành trình '+world_title,
                badge=f'LỚP {grade} · CHƯƠNG {ci+1} · {size} CHẶNG',stops=['Xuất phát'],stages=[])
            for local in range(size):
                num = offset + local + 1
                tid, topic = topic_rows[num-1]
                row = rows[grade,num]
                sid = f'g{grade}-world-{num:02}'
                fs, expected, commands = [], {}, []
                for authored in row['fields']:
                    f = dict(authored)
                    expr, answer = f.pop('audit'), f.pop('answer')
                    value = sp.simplify(sp.sympify(expr, locals={'numer':sp.numer,'denom':sp.denom}))
                    assert value == answer, (sid,f['key'],answer,expr,value)
                    math_checks.append(dict(stage=sid,field=f['key'],answer=answer,expression=expr,passed=True))
                    assert f['min'] <= answer <= f['max']
                    if f['key'] not in row['scene'].get('explore',[]): expected[f['key']] = answer
                    commands.append(['set',f"{f['key']}:{answer}"])
                    fs.append(f)
                if expected and all(expected.get(f['key']) == (0 if f['min'] <= 0 <= f['max'] else f['min']) for f in fs if f['key'] in expected):
                    f = next(f for f in fs if f['key'] in expected)
                    f['initial'] = next(n for n in range(f['min'],f['max']+1) if n != expected[f['key']])
                task = dict(kind=row['kind'],prompt=row['prompt'],fields=fs,expected=expected,scene=row['scene'])
                if row['kind'] == 'world-count':
                    task.update(selection='count',total=row['scene']['total'],count=row['scene']['count'])
                    task['expected'] = {'selected':list(range(row['scene']['count']))}
                    commands = [['select',i] for i in range(row['scene']['count'])]
                    math_checks.append(dict(stage=sid,field='count',answer=row['scene']['count'],expression=str(row['scene']['total']),passed=True))
                title = topic['lessons'][0]['title'] if grade == 4 else topic['title']
                speaker = ('An' if num%2 else 'Nếp') if grade==1 else ('Bình' if num%2 else 'Nếp') if grade==2 else 'An' if num%2 else 'Bình'
                assert bool(row['after']) == (local < size-1), sid
                stage = dict(id=sid,grade=grade,chapter=ci+1,number=local+1,title=row['title'],topics=[tid],speaker=speaker,
                    dialogue=row['dialogue'],
                    hints=[row['hint'], row['guide']],
                    solution=row['solution'],after=row['after'] or ending,tasks=[task],lessonRef=f'topic/{tid}/theory',lessonLabel=f'Toán {grade} · {title}',
                    lessonLinks=[dict(id=tid,label=title)],skillTitle=title,stopIndex=local+1)
                mission['stages'].append(stage)
                mission['stops'].append(f'Trạm {local+1}')
                cases[sid] = commands+['CHECK']
            offset += size
            chapters[str(grade)].append(mission)
    assert len(rows)==145
    (ROOT/'dist/adventure-worlds.js').write_text('// Generated by content/build_adventure_worlds.py; exact arithmetic audited before generation.\nexport const WORLD_CHAPTERS = '+json.dumps(chapters,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    (ROOT/'content/adventure-world-cases.json').write_text(json.dumps(cases,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    report=dict(stages=len(rows),chapters=sum(map(len,chapters.values())),math_checks=len(math_checks),checks=math_checks)
    (ROOT/'content/adventure-world-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{len(rows)} stages / {report["chapters"]} chapters; {len(math_checks)} exact arithmetic checks passed.')


if __name__ == '__main__':
    build()
