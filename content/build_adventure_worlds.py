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


def add(g, number, title, prompt, kind, fields, solution, hint, **scene):
    assert (g, number) not in rows
    rows[g, number] = dict(title=title, prompt=prompt, kind='world-'+kind,
                          fields=fields, solution=solution, hint=hint, scene=scene)


# Grade 1: the story starts with visible objects rather than text-heavy equations.
add(1,1,'Bảy hạt giống thất lạc','Nếp làm rơi 7 hạt giống. Bấm từng hạt một lần để nhặt đủ vào giỏ.', 'count', [],'Đếm mỗi hạt đúng một lần: có 7 hạt. Số cuối cùng khi đếm cho biết tổng số hạt.','Hạt đã nhặt có dấu kiểm; đừng đếm lại.',count=7,total=7)
add(1,2,'Hai luống hoa','Luống An có 7 bông, luống Bình có 5 bông. Ghép từng cặp rồi chọn dấu giữa 7 và 5.','compare',[N('Dấu so sánh',1,'sign(7-5)',lo=-1,hi=1,labels={-1:'<',0:'=',1:'>'})],'Ghép 5 cặp, luống An còn thừa 2 bông nên 7 > 5.','Ghép một bông bên này với một bông bên kia.',a=7,b=5)
add(1,3,'Đón thêm ong nhỏ','Có 6 chú ong, thêm 3 chú bay tới. Chỉnh số chỗ đậu cho cả đàn.','objects',[N('Chỗ đậu',9,'6+3')],'6 + 3 = 9. Đếm tiếp từ 6: 7, 8, 9.','Giữ số 6 rồi đếm thêm 3.',a=6,b=3,mode='add')
add(1,4,'Giỏ táo mang về','Giỏ có 9 quả, Nếp mang đi 4 quả. Đặt số quả còn lại.','objects',[N('Quả còn lại',5,'9-4')],'9 − 4 = 5; kiểm 5 + 4 = 9.','Che 4 quả rồi đếm phần chưa che.',a=9,b=4,mode='take')
add(1,5,'Tấm biển bị xoay','Chọn tấm biển hình vuông để gắn ở cửa vườn. Hình bị xoay vẫn giữ tên cũ.','shapes',[N('Tấm biển',3,'3',lo=1,hi=3,labels={1:'Hình tròn',2:'Tam giác',3:'Hình vuông xoay'})],'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông; xoay hình không đổi các đặc điểm ấy.','Đếm cạnh và nhìn góc, đừng chỉ nhìn hướng đặt.',shapes=['circle','triangle','square'],targetSides=4)
add(1,6,'Bó que của Nếp','Ghép 14 que thành bó chục và que lẻ.','place',[field('a','Bó 10 que',1,'floor(14/10)',lo=0,hi=3),field('b','Que lẻ',4,'Mod(14,10)',lo=0,hi=9)],'14 = 1 chục + 4 đơn vị.','Cứ đủ 10 que thì bó lại.',target=14,base=10)
add(1,7,'Bắc qua bến mười','Có 8 viên, thêm 5 viên. Chỉnh lượng tổng sau khi bù cho đủ 10.','objects',[N('Tổng số viên',13,'8+5')],'Tách 5 = 2 + 3; 8 + 2 = 10, thêm 3 được 13.','8 còn thiếu 2 để thành 10.',a=8,b=5,mode='add')
add(1,8,'Đường về qua mốc mười','Có 13 quả, cho đi 5 quả. Đặt số còn sau hai lần bớt qua mốc 10.','objects',[N('Quả còn lại',8,'13-5')],'13 − 3 = 10, còn bớt 2 nên 13 − 5 = 8.','Tách 5 thành 3 và 2.',a=13,b=5,mode='take')
add(1,9,'Địa chỉ vườn 47','Dựng biển số 47 bằng chục và đơn vị, đừng đảo thành 74.','place',[field('a','Chục',4,'floor(47/10)',lo=0,hi=9),field('b','Đơn vị',7,'Mod(47,10)',lo=0,hi=9)],'47 = 4 chục + 7 đơn vị.','Đọc chục trước, đơn vị sau.',target=47,base=10)
add(1,10,'Gộp hai thùng lá','Thùng đầu có 34 lá, thùng sau có 25 lá. Chỉnh máy đếm tổng.','place',[field('a','Chục của tổng',5,'floor((34+25)/10)',lo=0,hi=9),field('b','Đơn vị của tổng',9,'Mod(34+25,10)',lo=0,hi=9)],'4 + 5 = 9 đơn vị, 3 + 2 = 5 chục: tổng 59.','Cộng các chục với nhau, các đơn vị với nhau.',target=59,source='34 + 25',base=10)
add(1,11,'Sợi dây cho cờ','Sợi dây bắt đầu ở vạch 0 và kết thúc ở vạch 7 cm. Đặt vạch đo đúng đầu dây.','ruler',[N('Chiều dài (cm)',7,'7-0',hi=12)],'Điểm đầu ở 0, điểm cuối ở 7: dây dài 7 cm.','Đọc số ở đầu dây khi đầu kia trùng vạch 0.',length=7)
add(1,12,'Hẹn nhau tưới cây','An bắt đầu lúc 7 giờ, hẹn sau 2 giờ. Đặt đồng hồ giờ đúng của cuộc hẹn.','clock',[field('hour','Giờ',9,'7+2',lo=0,hi=11),field('minute','Phút',0,'0',lo=0,hi=59)],'7 giờ thêm 2 giờ là 9 giờ. Kim phút ở số 12, kim giờ ở số 9.','Kim phút của giờ đúng luôn chỉ 12.',source='7 giờ + 2 giờ')

# Grade 2: delivery train, units, groups, and return change.
add(2,1,'Mã toa 306','Biển toa bị mất số. Dựng số 306 bằng trăm, chục và đơn vị.','digits',[field('a','Trăm',3,'floor(306/100)',hi=9),field('b','Chục',0,'Mod(floor(306/10),10)',hi=9),field('c','Đơn vị',6,'Mod(306,10)',hi=9)],'306 = 300 + 0 + 6. Hàng chục bằng 0 vẫn cần ghi.','Đừng bỏ số 0 giữa.',target=306)
add(2,2,'Hai toa hàng gặp nhau','Có 47 thùng, thêm 28 thùng. Đặt tổng sau khi đổi 10 đơn vị thành 1 chục.','place',[field('a','Chục',7,'floor((47+28)/10)',hi=9),field('b','Đơn vị',5,'Mod(47+28,10)',hi=9)],'7 + 8 = 15: ghi 5 đơn vị, nhớ 1 chục; 4 + 2 + 1 = 7 chục. Tổng 75.','Nhớ cộng chục vừa đổi.',target=75,source='47 + 28',base=10)
add(2,3,'Dỡ hàng ở bến nhỏ','Toa có 52 thùng, dỡ 27 thùng. Chỉnh máy đếm lượng còn lại.','place',[field('a','Chục',2,'floor((52-27)/10)',hi=9),field('b','Đơn vị',5,'Mod(52-27,10)',hi=9)],'Đổi 1 chục thành 10 đơn vị: 12 − 7 = 5, còn 4 chục trừ 2 chục được 2. Còn 25.','Hàng cho đổi phải giảm một.',target=25,source='52 − 27',base=10)
add(2,4,'Ghế đôi trên tàu','6 toa nhỏ, mỗi toa 2 ghế. Điều chỉnh số ghế cần chuẩn bị.','groups',[N('Tổng ghế',12,'6*2')],'6 nhóm, mỗi nhóm 2: 6 × 2 = 12 ghế.','Đếm mỗi toa là một nhóm.',groups=6,each=2)
add(2,5,'Năm đèn trên một toa','8 toa, mỗi toa cần 5 đèn. Đặt tổng số đèn.','groups',[N('Tổng đèn',40,'8*5')],'8 × 5 = 40 đèn; hai nhóm 5 có thể ghép thành 10.','Đếm cách 5 theo số toa.',groups=8,each=5)
add(2,6,'Chia bánh cho hai đội','12 bánh chia đều 2 đội. Đặt số bánh mỗi đội nhận.','groups',[N('Bánh mỗi đội',6,'12/2')],'12 : 2 = 6 bánh mỗi đội. Kiểm 2 × 6 = 12.','Hai đội phải nhận bằng nhau.',groups=2,total=12,divide=True)
add(2,7,'Hộp năm viên','35 viên xếp thành các hộp, mỗi hộp 5 viên. Đặt số hộp.','groups',[N('Số hộp',7,'35/5')],'35 : 5 = 7 hộp. Kiểm 7 × 5 = 35.','Tìm số nhóm 5 trong 35.',each=5,total=35,divide=True)
add(2,8,'Vé còn thiếu','Máy có ô trống + 17 = 42. Chỉnh ô trống để hai bên cân bằng.','balance',[field('x','Số còn thiếu',25,'42-17')],'Số hạng thiếu bằng tổng trừ số đã biết: 42 − 17 = 25.','Dùng phép tính ngược.',a=1,b=17,rhs=42)
add(2,9,'Đường ray qua hai khúc','Đường gồm 2 m và 30 cm. Đặt tổng theo cm.','ruler',[N('Tổng chiều dài (cm)',230,'2*100+30',hi=400)],'2 m = 200 cm; tổng 200 + 30 = 230 cm.','Đổi cùng đơn vị rồi cộng.',length=230,maxScale=400,source='2 m + 30 cm')
add(2,10,'Can nước ở ga','Can có 5 lít, dùng 2 lít. Đặt lượng còn lại.','tank',[N('Nước còn (lít)',3,'5-2',hi=8)],'5 − 2 = 3 lít. Không cộng số lít với số kg của các kiện hàng.','Đây là dung tích, cùng đơn vị lít.',capacity=5,source='5 lít − 2 lít')
add(2,11,'Chuyến tàu sau nửa giờ','Tàu báo 8:15, chờ thêm 30 phút. Đặt thời điểm khởi hành.','clock',[field('hour','Giờ',8,'8',lo=0,hi=11),field('minute','Phút',45,'15+30',lo=0,hi=59)],'8 giờ 15 phút + 30 phút = 8 giờ 45 phút.','Một giờ có 60 phút.',source='8:15 + 30 phút')
add(2,12,'Tấm biển bốn cạnh','Gắn biển có 4 cạnh thẳng: chọn hình chữ nhật, không chọn khối hộp.','shapes',[N('Biển',3,'3',lo=1,hi=3,labels={1:'Hình tròn',2:'Tam giác',3:'Chữ nhật'})],'Chữ nhật là tứ giác có 4 cạnh; đường chéo không là cạnh đường bao.','Đếm các cạnh đi quanh ngoài.',shapes=['circle','triangle','rectangle'],targetSides=4)
add(2,13,'Bảng táo trong toa','Mỗi hình táo biểu diễn 2 quả. Có 4 hình: đặt số quả thật.','pictograph',[N('Số quả',8,'4*2')],'4 hình × 2 quả/hình = 8 quả.','Đọc chú giải trước khi đếm.',icons=4,scale=2)
add(2,14,'Hộp thẻ một màu','Hộp chỉ có 5 thẻ đỏ. Chọn khả năng rút được một thẻ xanh.','chance',[N('Rút xanh',0,'0',lo=0,hi=2,labels={0:'Không thể',1:'Có thể',2:'Chắc chắn'})],'Không có thẻ xanh trong hộp nên rút xanh là không thể.','Xem màu nào thật sự có trong hộp.',red=5,blue=0,initial=1)

# Grade 3: travelling post office and field camp.
add(3,1,'Cột mốc 34.567','Làm tròn số 34.567 đến hàng nghìn để in biển đường.','digits',[N('Số nghìn trên biển',35,'floor((34567+500)/1000)',hi=60)],'34.567 làm tròn đến nghìn là 35.000 vì hàng trăm là 5.','Xem hàng trăm, không làm tròn từng chữ số.',target=35000,source='34.567 → hàng nghìn',multiplier=1000)
add(3,2,'Bảy xe tám kiện','7 xe, mỗi xe 8 kiện. Đặt tổng hàng cho trạm bưu điện.','groups',[N('Kiện hàng',56,'7*8')],'7 × 8 = 56; có thể tách 7 × (5 + 3) = 35 + 21.','Chia phép nhân thành phần quen thuộc.',groups=7,each=8)
add(3,3,'Tem theo từng trăm','Mỗi tập có 123 tem, cần 4 tập. Chỉnh máy đếm tổng tem.','machine',[N('Tổng tem',492,'123*4',hi=700)],'123 × 4 = 100 × 4 + 20 × 4 + 3 × 4 = 492.','Tách theo hàng rồi cộng.',tokens=['100×4','20×4','3×4'],source='123 × 4')
add(3,4,'Xe cho tất cả các bạn','29 bạn, mỗi xe mô hình 4 chỗ. Đặt số xe ít nhất để không ai bị bỏ lại.','groups',[N('Số xe',8,'ceiling(Rational(29,4))')],'29 : 4 = 7 dư 1; cần thêm 1 xe cho bạn còn lại, tổng 8 xe.','Bài hỏi chứa hết, không chỉ thương nguyên.',total=29,each=4,capacity=True)
add(3,5,'Cổng có ngoặc','Máy chia 24 kiện cho (2 + 4) đội. Đặt số kiện mỗi đội.','machine',[N('Kiện mỗi đội',4,'24/(2+4)')],'Tính ngoặc 2 + 4 = 6 trước, rồi 24 : 6 = 4.','Ngoặc đổi cách nhóm phép tính.',tokens=['2+4','24 : …'],source='24 : (2 + 4)')
add(3,6,'Mua sổ cho trạm','3 sổ giá 21 nghìn đồng. Cùng đơn giá, 5 sổ giá bao nhiêu nghìn?','groups',[N('Giá 5 sổ (nghìn đồng)',35,'21/3*5',hi=60)],'Một sổ 21 : 3 = 7 nghìn; 5 sổ 7 × 5 = 35 nghìn.','Tìm giá một sổ trước.',groups=5,each=7,source='3 sổ: 21 nghìn; mua 5 sổ')
add(3,7,'Quà cho một phần tư đội','Có 20 huy hiệu, lấy 1/4 số đó. Đặt số huy hiệu cần lấy.','fraction',[field('n','Huy hiệu cần lấy',5,'20/4')],'Chia 20 thành 4 phần bằng nhau, mỗi phần 5 huy hiệu.','Mẫu số nói số phần bằng nhau.',source='1/4 của 20',total=20,denominator=4)
add(3,8,'Hàng rào trại','Trại hình chữ nhật 6 m × 4 m. Chỉnh chiều dài hàng rào bao quanh.','rectangle',[N('Hàng rào (m)',20,'2*(6+4)',hi=40)],'Chu vi = (6 + 4) × 2 = 20 m.','Đi quanh đủ bốn cạnh.',width=6,height=4,measure='perimeter')
add(3,9,'Thảm trải lều','Lều hình chữ nhật 8 m × 3 m. Đặt số ô thảm 1 m² cần phủ.','rectangle',[N('Diện tích (m²)',24,'8*3',hi=40)],'8 hàng theo chiều dài, 3 theo chiều rộng: 8 × 3 = 24 m².','Đếm hàng nhân số ô mỗi hàng.',width=8,height=3,measure='area')
add(3,10,'Cân hàng đổi nhãn','Kiện hàng 2 kg 50 g cần ghi nhãn g. Đặt số gam.','digits',[N('Khối lượng (g)',2050,'2*1000+50',hi=3000)],'2 kg = 2.000 g; thêm 50 g thành 2.050 g.','Không đổi 50 g thành 500 g.',target=2050,source='2 kg 50 g')
add(3,11,'Bưu điện qua giờ tròn','Xuất phát 8:45, đi 30 phút. Đặt giờ tới trạm.','clock',[field('hour','Giờ',9,'9',lo=0,hi=11),field('minute','Phút',15,'Mod(8*60+45+30,60)',lo=0,hi=59)],'15 phút tới 9 giờ, thêm 15 phút thành 9:15.','Đổi qua giờ tròn khi phút đủ 60.',source='8:45 + 30 phút')
add(3,12,'Ngân sách bữa trưa','Có 50 nghìn, mua 3 suất giá 8 nghìn mỗi suất. Đặt tiền còn lại theo nghìn.','machine',[N('Tiền còn (nghìn đồng)',26,'50-3*8',hi=60)],'Mua hết 3 × 8 = 24 nghìn, còn 50 − 24 = 26 nghìn.','Tính tiền mua trước rồi trừ.',tokens=['3×8','50 − …'],source='50 − 3 × 8')
add(3,13,'Êke ở bàn bản vẽ','Căn êke để tạo góc vuông cho góc lều. Đặt số độ góc vuông.','angle',[N('Góc (độ)',90,'90',hi=180)],'Góc vuông có số đo 90°. Đặt đỉnh và một cạnh êke trùng hai cạnh cần kiểm.','Góc vuông bằng một phần tư vòng.',given=90)
add(3,14,'Ba nhóm thu gom','Ba nhóm thu được 8, 10 và 12 chai. Đặt tổng và độ chênh nhóm cuối với đầu.','chart',[field('n','Tổng chai',30,'8+10+12'),field('d','Chênh cuối − đầu',4,'12-8')],'Tổng 8 + 10 + 12 = 30; nhóm cuối hơn nhóm đầu 12 − 8 = 4.','Đọc số trên từng cột.',values=[8,10,12])

# Grade 4: five chapters, covering all 22 original M01..M22 topics.
add(4,1,'Đóng thùng có dư','58 vật chia thùng 7 vật. Đặt thương và số dư để kiểm máy đóng gói.','division',[field('q','Thùng đầy',8,'floor(58/7)'),field('r','Vật dư',2,'Mod(58,7)',hi=6)],'58 = 7 × 8 + 2, số dư 2 nhỏ hơn số chia 7.','Số dư không được lớn hơn hoặc bằng số chia.',total=58,divisor=7)
add(4,2,'Mã kho một triệu','Trong số 1.234.567, chữ số 3 ở hàng nào có giá trị bao nhiêu? Đặt giá trị chữ số 3.','digits',[N('Giá trị chữ số 3',30000,'3*10**4',hi=90000)],'Chữ số 3 ở hàng chục nghìn, có giá trị 30.000.','Đếm hàng từ phải sang trái.',target=30000,source='1.234.567 · chữ số 3')
add(4,3,'Máy nâng có ngoặc','Điều khiển máy tính (36 + 24) : 6 × 2. Đặt kết quả.','machine',[N('Kết quả',20,'(36+24)/6*2',hi=40)],'36 + 24 = 60; 60 : 6 = 10; 10 × 2 = 20. Nhân chia cùng mức làm từ trái sang phải.','Ngoặc trước, nhân chia từ trái sang phải.',tokens=['36+24',':6','×2'],source='(36 + 24) : 6 × 2')
add(4,4,'Góc mở cánh buồm','Cánh buồm cần góc tù 120°. Đặt góc mở theo yêu cầu.','angle',[N('Góc mở (độ)',120,'120',hi=180)],'120° lớn hơn 90° và nhỏ hơn 180°, là góc tù.','Góc tù nằm giữa góc vuông và góc bẹt.',given=120)
add(4,5,'Hàng nặng ở bến','Kiện hàng 2 tấn 35 kg. Đặt khối lượng theo kg.','digits',[N('Khối lượng (kg)',2035,'2*1000+35',hi=4000)],'1 tấn = 1.000 kg; 2 tấn 35 kg = 2.035 kg.','Giữ nguyên 35 kg sau khi đổi tấn.',target=2035,source='2 tấn 35 kg')
add(4,6,'Máy đếm qua số không','Kho có 10.002 thùng, xuất 3.578 thùng. Đặt số còn lại.','machine',[N('Thùng còn',6424,'10002-3578',hi=12000)],'10.002 − 3.578 = 6.424. Có thể kiểm bằng 6.424 + 3.578 = 10.002.','Khi đổi qua hàng có số 0, theo dõi từng hàng.',source='10.002 − 3.578',tokens=['10.002','−3.578'])
add(4,7,'Nhân lô vật tư','Mỗi kiện có 24 món, nhận 36 kiện. Đặt tổng số món.','rectangle',[N('Tổng món',864,'24*36',hi=1200)],'24 × 36 = 24 × 30 + 24 × 6 = 720 + 144 = 864.','Tách 36 thành 30 và 6.',width=24,height=36,measure='product')
add(4,8,'Chia hàng hai chữ số','864 món chia đều 24 thùng. Đặt số món mỗi thùng.','division',[field('q','Món mỗi thùng',36,'864/24',hi=60),field('r','Số dư',0,'Mod(864,24)',hi=23)],'864 : 24 = 36, dư 0; kiểm 24 × 36 = 864.','Ước lượng 864 gần 24 × 36.',total=864,divisor=24)
add(4,9,'San đều ba giỏ','Ba giỏ có 8, 12, 16 quả. Điều chỉnh mức san đều cho mỗi giỏ.','chart',[N('Trung bình mỗi giỏ',12,'(8+12+16)/3')],'Tổng 36 quả; chia đều 3 giỏ thì mỗi giỏ 12 quả.','Tổng chia số giỏ, không lấy trung bình hai đầu nếu chưa kiểm.',values=[8,12,16],mean=True)
add(4,10,'Phiếu mua bảy hộp','4 hộp giá 28 nghìn. Cùng đơn giá, 7 hộp giá bao nhiêu nghìn?','groups',[N('Tiền 7 hộp (nghìn)',49,'28/4*7',hi=80)],'Một hộp 28 : 4 = 7 nghìn; 7 hộp giá 49 nghìn.','Rút về một hộp trước.',groups=7,each=7,source='4 hộp: 28 nghìn; cần 7 hộp')
add(4,11,'Tấm nhãn diện tích','Tấm phủ 3 m² cần ghi theo dm². Đặt số dm².','rectangle',[N('Diện tích (dm²)',300,'3*100',hi=500)],'1 m² = 100 dm² nên 3 m² = 300 dm².','Đổi diện tích dùng hệ số 100 mỗi bậc.',width=30,height=10,measure='area',source='3 m² → dm²')
add(4,12,'Giao nhau trên hải đồ','Hai tuyến cắt nhau thành góc vuông. Đặt góc và chọn quan hệ đúng.','angle',[N('Góc (độ)',90,'90',hi=180),field('relation','Quan hệ',1,'1',lo=0,hi=1,labels={0:'Song song',1:'Vuông góc'})],'Hai đường cắt nhau tạo góc 90° thì vuông góc; hai đường song song không có điểm chung trong mặt phẳng.','Kiểm góc ở giao điểm.',given=90)
add(4,13,'Mảnh buồm hình thoi','Hình thoi có hai đường chéo 6 m và 8 m. Đặt diện tích để cắt vải.','diamond',[N('Diện tích (m²)',24,'6*8/2',hi=50)],'Diện tích hình thoi = 6 × 8 : 2 = 24 m².','Hai đường chéo khác với hai cạnh.',d1=6,d2=8)
add(4,14,'Nhật ký bến cảng','Ba bến nhận 12, 18, 15 kiện. Đặt tổng và lượng bến nhiều nhất hơn ít nhất.','chart',[N('Tổng kiện',45,'12+18+15'),field('d','Chênh lớn nhất − nhỏ nhất',6,'18-12')],'Tổng 45; lớn nhất 18, nhỏ nhất 12, chênh 6.','Đọc đơn vị kiện ở các cột.',values=[12,18,15])
add(4,15,'Ba phần trong tám','Chia thanh thành 8 phần bằng nhau và tô 3 phần. Đặt tử và mẫu cho phần đã tô.','fraction',[field('n','Tử số',3,'3',hi=8),field('d','Mẫu số',8,'8',lo=1,hi=12)],'Có 8 phần bằng nhau, lấy 3 phần: phân số 3/8.','Mẫu đếm toàn bộ số phần; tử đếm số phần lấy.',source='Lấy 3 trong 8 phần',denominator=8)
add(4,16,'Cùng lượng hai cách chia','Giữ lượng 3/4 trên thanh chia 8 phần. Đặt tử số mới.','fraction',[N('Tử số trên mẫu 8',6,'3*8/4',hi=8)],'Nhân cả tử và mẫu của 3/4 với 2 được 6/8.','Một phần tư bằng hai phần tám.',source='3/4 = ?/8',denominator=8)
add(4,17,'So hai bình chia phần','So 3/8 và 5/8 để chọn bình còn nhiều nước hơn. Đặt dấu giữa hai phân số.','fractionCompare',[N('3/8 … 5/8',-1,'sign(Rational(3,8)-Rational(5,8))',lo=-1,hi=1,labels={-1:'<',0:'=',1:'>'})],'Cùng mẫu 8, tử 3 < 5 nên 3/8 < 5/8.','Các phần đang cùng kích thước.',a=3,b=5,d=8)
add(4,18,'Gộp nước cùng vạch','Gộp 2/7 bình và 3/7 bình. Đặt tử số của tổng trên mẫu 7.','fraction',[N('Tử số tổng (mẫu 7)',5,'2+3',hi=7)],'Cộng tử, giữ mẫu: 2/7 + 3/7 = 5/7.','Không cộng hai mẫu.',source='2/7 + 3/7',denominator=7)
add(4,19,'Phần của tấm bản đồ','Lấy 3/4 của phần rộng 2/3 tấm bản đồ. Viết kết quả tối giản.','fraction',[field('n','Tử số',1,'numer(Rational(3,4)*Rational(2,3))',hi=12),field('d','Mẫu số',2,'denom(Rational(3,4)*Rational(2,3))',lo=1,hi=12)],'3/4 × 2/3 = 6/12 = 1/2.','Nhân tử với tử, mẫu với mẫu rồi rút gọn.',source='3/4 × 2/3',denominator=12)
add(4,20,'Chia phần cho đội','Có 3/4 bình, chia mỗi phần 1/2 bình. Đặt thương dưới dạng phân số tối giản.','fraction',[field('n','Tử số',3,'numer(Rational(3,4)/Rational(1,2))',hi=12),field('d','Mẫu số',2,'denom(Rational(3,4)/Rational(1,2))',lo=1,hi=12)],'3/4 : 1/2 = 3/4 × 2/1 = 3/2. Thương có thể lớn hơn 1.','Chia phân số bằng nhân nghịch đảo số chia khác 0.',source='3/4 : 1/2')
add(4,21,'Hai lần dùng nước','Bể có 24 lít. Lần đầu dùng 1/3 lượng ban đầu, lần sau dùng 1/4 lượng còn lại. Đặt số lít cuối.','tank',[N('Nước còn (lít)',12,'(24-24/3)*(1-Rational(1,4))',hi=30)],'Lần đầu dùng 8, còn 16. Lần hai dùng 16 : 4 = 4, còn 12 lít.','Lần hai lấy một phần tư của lượng còn lại, không phải ban đầu.',capacity=24,source='24 lít → dùng 1/3 → dùng 1/4 phần còn')
add(4,22,'Bảng thử thẻ tín hiệu','Nhật ký 20 lượt ghi 12 xanh. Đặt tử và mẫu của tỉ số xanh tối giản.','probability',[field('n','Tử số',3,'numer(Rational(12,20))',hi=20),field('d','Mẫu số',5,'denom(Rational(12,20))',lo=1,hi=25)],'12/20 = 3/5 số lượt đã quan sát. Không thể từ đây khẳng định màu lượt tới.','Mẫu là tổng lượt, không phải số lượt màu khác.',counts=[12,8],source='Nhật ký: 12 xanh, 8 vàng')

# Secondary and upper-secondary authored rows follow below.
add(7,1,'Pin có lượng hữu tỉ','Máy cần gộp −2/3 và 1/6 đơn vị năng lượng. Đặt kết quả tối giản.','fraction',[field('n','Tử số',-1,'numer(-Rational(2,3)+Rational(1,6))',lo=-12,hi=12),field('d','Mẫu số',2,'denom(-Rational(2,3)+Rational(1,6))',lo=1,hi=12)],'−2/3 + 1/6 = −4/6 + 1/6 = −3/6 = −1/2.','Đưa về cùng mẫu trước khi cộng.',source='−2/3 + 1/6',signed=True)
add(7,2,'Thước căn bậc hai','Bàn thiết kế có ô vuông diện tích 49 cm². Đặt cạnh dương của ô.','rectangle',[N('Cạnh (cm)',7,'sqrt(49)',hi=15)],'Cạnh không âm bằng √49 = 7 cm. Căn bậc hai số học không là ±7.','Tìm số không âm có bình phương bằng 49.',width=7,height=7,measure='squareRoot')
add(7,3,'Khoảng cách tới trạm gốc','Tín hiệu ở −7 trên trục số. Đặt khoảng cách tới 0.','numberline',[N('Khoảng cách',7,'Abs(-7)',hi=12)],'Khoảng cách bằng |−7| = 7, luôn không âm.','Khoảng cách không mang dấu hướng.',point=-7,range=12)
add(7,4,'Hai đội cùng tỉ lệ','Chia 40 mẫu cho hai đội theo tỉ số 2 : 3. Đặt lượng mỗi đội.','ratio',[field('a','Đội A',16,'40*Rational(2,5)'),field('b','Đội B',24,'40*Rational(3,5)')],'Tổng 5 phần, mỗi phần 8. Hai đội có 16 và 24 mẫu.','Tỉ số hai đội khác tỉ số một đội với tổng.',parts=[2,3],total=40)
add(7,5,'Chuyến xe thay số đội','12 người hoàn thành một việc trong 6 ngày. Cùng năng suất, 8 người cần mấy ngày?','inverse',[N('Ngày cần',9,'12*6/8')],'Khối lượng cố định: 12 × 6 = 72 người-ngày. 8 người cần 72 : 8 = 9 ngày.','Số người và thời gian tỉ lệ nghịch nếu công việc và năng suất giữ nguyên.',people=12,days=6,newPeople=8)
add(7,6,'Máy tính đa thức','Bộ điều khiển nhận P(x)=2x²−3x+1. Đặt giá trị tại x=3.','graph',[N('P(3)',10,'2*3**2-3*3+1',hi=25)],'P(3) = 18 − 9 + 1 = 10.','Thay cùng một giá trị x vào mọi chỗ.',curve='quadratic',coeff=[2,-3,1],at=3,range=4,query='value')
add(7,7,'Hai đường ray song song','Hai đường song song bị cắt bởi một đường. Góc đồng vị với góc 65° bằng bao nhiêu?','angle',[N('Góc đồng vị (độ)',65,'65',hi=180)],'Hai góc đồng vị bằng nhau khi hai đường thẳng song song: 65°.','Điều kiện song song là cần thiết.',given=65,parallel=True)
add(7,8,'Hai khung sườn bằng nhau','Hai khung có ba cạnh tương ứng 3, 4, 5. Chọn tiêu chuẩn bảo đảm hai tam giác bằng nhau.','triangle',[N('Tiêu chuẩn',1,'1',lo=1,hi=3,labels={1:'Cạnh – cạnh – cạnh',2:'Chỉ một cạnh bằng nhau',3:'Chỉ một góc bằng nhau'})],'Ba cặp cạnh tương ứng bằng nhau bảo đảm hai tam giác bằng nhau theo c.c.c. Một cạnh hay một góc riêng lẻ chưa đủ.','Đối chiếu đủ ba cặp cạnh.',sides=[3,4,5],pair=True)
add(7,9,'Dây neo của tam giác cân','Khung cân tại A, góc đỉnh 40°. Đặt mỗi góc ở đáy.','triangle',[N('Góc đáy (độ)',70,'(180-40)/2',hi=90)],'Hai góc đáy bằng nhau, tổng 180 − 40 = 140°, mỗi góc 70°.','Dùng tổng ba góc và hai góc đáy bằng nhau.',isosceles=True,apex=40)
add(7,10,'Chọn thanh thứ ba','Hai cạnh dài 3 và 5. Cạnh thứ ba là số nguyên lớn nhất nào để dựng được tam giác?','triangle',[N('Cạnh thứ ba',7,'3+5-1',hi=10)],'Bất đẳng thức tam giác: 2 < cạnh thứ ba < 8. Số nguyên lớn nhất là 7.','Bất đẳng thức là nghiêm; 8 tạo hình suy biến.',sides=[3,5],third=True)
add(7,11,'Thể tích kho di động','Kho hình hộp 3 × 4 × 5 m. Đặt thể tích để xếp vật tư.','solid',[N('Thể tích (m³)',60,'3*4*5',hi=100)],'Thể tích hộp = dài × rộng × cao = 60 m³.','Đổi cùng đơn vị trước khi nhân.',shape='box',dims=[3,4,5])
add(7,12,'Bảng mẫu tại ba trạm','Số mẫu ở ba trạm là 12, 18, 15. Đặt tổng và lượng trạm thứ hai nhiều hơn thứ nhất.','chart',[N('Tổng mẫu',45,'12+18+15'),field('d','Chênh trạm 2 − 1',6,'18-12')],'Tổng 45, chênh 18 − 12 = 6 mẫu.','Phân biệt số liệu thiếu với số 0.',values=[12,18,15])
add(7,13,'Hộp thẻ số công bằng','Rút đều một thẻ trong các số 1–6. Đặt xác suất rút số chẵn, dạng tối giản.','probability',[field('n','Tử số',1,'numer(Rational(3,6))',hi=6),field('d','Mẫu số',2,'denom(Rational(3,6))',lo=1,hi=8)],'Ba thẻ chẵn 2,4,6 trong sáu thẻ đồng khả năng: 3/6 = 1/2.','Đếm kết quả thuận lợi và toàn bộ kết quả.',counts=[3,3],source='1, 2, 3, 4, 5, 6 · rút đều')

add(8,1,'Gộp các ô cùng loại','Gộp 2x²y + 3x²y. Đặt hệ số của x²y sau khi gộp.','algebraTiles',[N('Hệ số',5,'2+3',hi=10)],'Hai đơn thức đồng dạng: cộng hệ số 2 + 3 = 5, giữ x²y.','Cùng phần biến mới gộp hệ số.',terms=[2,3],symbol='x²y')
add(8,2,'Tấm nền bình phương','Mở (x + 3)² theo diện tích. Đặt hệ số x và hằng số trong x² + bx + c.','algebraTiles',[field('b','Hệ số x',6,'2*3'),field('c','Hằng số',9,'3**2')],'(x + 3)² = x² + 2 × 3 × x + 3² = x² + 6x + 9.','Có hai hình chữ nhật 3x, không chỉ một.',square=3,symbol='x')
add(8,3,'Cắt gọn tấm ván','Phân tích x² − 9 thành (x − a)(x + a), với a dương. Đặt a.','algebraTiles',[N('a',3,'sqrt(9)',hi=10)],'x² − 9 = x² − 3² = (x − 3)(x + 3).','Nhận hiệu hai bình phương.',difference=9,symbol='x')
add(8,4,'Cổng phân thức','Rút gọn (x²−1)/(x−1) thành x+k, đồng thời giữ điều kiện loại.','balance',[field('x','k trong x+k',1,'1',hi=5),field('excluded','Giá trị x bị loại',1,'1',hi=5)],'x²−1=(x−1)(x+1); với x≠1, rút gọn được x+1. Rút gọn không xóa điều kiện gốc.','Kiểm mẫu trước khi rút gọn.',source='(x²−1)/(x−1) = x+k, x≠…',a=1,b=0,rhs=1)
add(8,5,'Hiệu chỉnh cân hàng','Cân ghi 3x + 5 = 17. Đặt x để cân bằng.','balance',[field('x','x',4,'(17-5)/3',lo=-5,hi=12)],'3x = 12 nên x = 4; kiểm 3×4+5=17.','Bớt 5 ở hai vế rồi chia 3.',a=3,b=5,rhs=17)
add(8,6,'Vé qua bến','Một vé 12 nghìn, phí chung 5 nghìn, tổng 53 nghìn. Đặt số vé nguyên.','balance',[field('x','Số vé',4,'(53-5)/12',hi=10)],'12x+5=53, x=4. Số vé nguyên và không âm, hợp bối cảnh.','Tách phí chung khỏi tiền vé.',a=12,b=5,rhs=53)
add(8,7,'Tuyến đường trên tọa độ','Đường qua (0;1) và (2;5). Chỉnh m,b để y=mx+b khớp hai điểm.','graph',[field('m','Hệ số góc m',2,'(5-1)/(2-0)',lo=-5,hi=5),field('b','Tung độ gốc b',1,'1',lo=-5,hi=5)],'Tại x=0 có b=1. Từ hai điểm, m=(5−1)/(2−0)=2. Đường là y=2x+1.','Đọc tung độ gốc, rồi lấy độ tăng y chia độ tăng x.',curve='line',coeff=[2,1],fit=True,range=5)
add(8,8,'Khung bình hành','Hình bình hành có cạnh 6 m và 4 m. Đặt chu vi, không cộng đường chéo.','parallelogram',[N('Chu vi (m)',20,'2*(6+4)',hi=40)],'Hai cặp cạnh đối bằng nhau: chu vi 2×(6+4)=20 m.','Đi theo đường bao, không theo đường chéo.',width=6,height=3,side=4)
add(8,9,'Tấm bảng chữ nhật','Tấm bảng dài 8 m, rộng 3 m. Đặt diện tích và chu vi.','rectangle',[N('Diện tích (m²)',24,'8*3',hi=40),field('p','Chu vi (m)',22,'2*(8+3)',hi=40)],'Diện tích 8×3=24 m²; chu vi 2×(8+3)=22 m.','Không nhầm đại lượng đo mặt với đường bao.',width=8,height=3,measure='area')
add(8,10,'Dây chéo thang','Tam giác vuông có hai cạnh góc vuông 3 và 4 m. Đặt cạnh huyền.','triangle',[N('Cạnh huyền (m)',5,'sqrt(3**2+4**2)',hi=10)],'Theo Pythagore, cạnh huyền²=9+16=25, cạnh huyền=5 m.','Chỉ dùng Pythagore khi đã có góc vuông.',sides=[3,4,5],right=True)
add(8,11,'Thanh nối trung điểm','Tam giác có đáy 10 m. Thanh nối trung điểm hai cạnh còn lại dài bao nhiêu?','triangle',[N('Thanh nối (m)',5,'10/2',hi=12)],'Đường trung bình song song đáy và bằng nửa đáy: 5 m.','Cả hai đầu thanh phải là trung điểm.',base=10,midline=True)
add(8,12,'Phóng lớn bản vẽ','Hai tam giác đồng dạng. Cạnh tương ứng 3 thành 6; cạnh khác 4 thành bao nhiêu?','triangle',[N('Cạnh tương ứng mới',8,'4*6/3',hi=15)],'Tỉ số phóng lớn 6/3=2; cạnh tương ứng 4×2=8.','Dùng cùng một tỉ số cho các cạnh tương ứng.',sides=[3,4,5],pair=True,scale=2)
add(8,13,'Mái chóp của trạm','Mái chóp đáy vuông cạnh 6 m, cao vuông góc 4 m. Đặt thể tích.','solid',[N('Thể tích (m³)',48,'6**2*4/3',hi=100)],'V = diện tích đáy × cao : 3 = 36×4:3=48 m³. Chiều cao khác đường sinh.','Đáy vuông có diện tích 6².',shape='pyramid',dims=[6,6,4])
add(8,14,'Thử cảm biến có nhật ký','Cảm biến ghi 18 lần thành công trong 30 lượt. Viết tỉ số thực nghiệm tối giản.','probability',[field('n','Tử số',3,'numer(Rational(18,30))',hi=30),field('d','Mẫu số',5,'denom(Rational(18,30))',lo=1,hi=35)],'18/30 = 3/5; mô tả 30 lượt đã ghi, không bảo đảm mọi lượt sau.','Mẫu là toàn bộ số lượt.',counts=[18,12],source='18 thành công / 30 lượt')

add(9,1,'Hai máy chia tải','Hai số tải x,y thỏa x+y=5 và x−y=1. Đặt giao điểm của hai đường.','graph',[field('x','x',3,'(5+1)/2',lo=-5,hi=8),field('y','y',2,'(5-1)/2',lo=-5,hi=8)],'Cộng hai phương trình: 2x=6 → x=3; y=5−3=2. Kiểm cả hai phương trình.','Giao điểm phải thuộc cả hai đường.',curve='system',range=6)
add(9,2,'Giới hạn van áp suất','Giải −2x < 6. Đặt mốc biên và chọn phía nghiệm; không lấy mốc biên.','interval',[field('bound','Mốc biên',-3,'6/(-2)',lo=-8,hi=8),field('side','Phía nghiệm',1,'1',lo=-1,hi=1,labels={-1:'Bên trái',0:'Chỉ mốc biên',1:'Bên phải'})],'Chia hai vế cho −2 phải đổi chiều: x>−3. Mốc −3 không thuộc nghiệm.','Chia số âm làm đổi chiều bất đẳng thức.',strict=True,source='−2x < 6',range=8)
add(9,3,'Rút gọn thước căn','Viết √72 = a√2 với a không âm. Đặt a.','rectangle',[N('Hệ số a',6,'sqrt(72/2)',hi=12)],'72=36×2 nên √72=6√2.','Tách một thừa số là số chính phương.',width=6,height=6,source='√72 = a√2')
add(9,4,'Khối lập phương có dấu','Tìm căn bậc ba của −27 để đọc tọa độ tín hiệu.','numberline',[N('Căn bậc ba',-3,'-real_root(27,3)',lo=-8,hi=8)],'Vì (−3)³=−27 nên ∛(−27)=−3. Căn bậc ba giữ dấu của số âm.','Phân biệt với căn bậc hai số học.',point=-3,range=8,source='∛(−27)')
add(9,5,'Quỹ đạo đối xứng','Đồ thị y=2x². Tại x=−2, đặt tung độ của tín hiệu.','graph',[N('Tung độ',8,'2*(-2)**2',hi=20)],'y=2×(−2)²=8. Hai điểm tại x=−2 và x=2 có cùng tung độ.','Bình phương số âm trước khi nhân 2.',curve='quadratic',coeff=[2,0,0],at=-2,range=3,query='value')
add(9,6,'Hai khóa nghiệm','Tìm hai nghiệm tăng dần của x²−5x+6=0. Đặt hai điểm trên đồ thị.','graph',[field('a','Nghiệm nhỏ',2,'2',lo=-5,hi=8),field('b','Nghiệm lớn',3,'3',lo=-5,hi=8)],'x²−5x+6=(x−2)(x−3). Nghiệm 2,3 có tổng 5 và tích 6.','Tìm hai số có tổng 5, tích 6 rồi kiểm lại.',curve='quadratic',coeff=[1,-5,6],roots=True,range=5)
add(9,7,'Hai loại vé triển lãm','Có 10 vé, loại 20 và 30 nghìn, tổng 240 nghìn. Đặt số vé mỗi loại.','ratio',[field('a','Vé 20 nghìn',6,'(30*10-240)/(30-20)'),field('b','Vé 30 nghìn',4,'(240-20*10)/(30-20)')],'x+y=10,20x+30y=240. Trừ 20(x+y)=200 được 10y=40, y=4,x=6.','Kiểm cả số lượng lẫn tiền.',parts=[6,4],total=10,source='x+y=10; 20x+30y=240')
add(9,8,'Độ nghiêng dây neo','Tam giác vuông 3–4–5, cạnh đối góc α là 3. Viết sin α tối giản.','triangle',[field('n','Tử số sin α',3,'numer(Rational(3,5))',hi=8),field('d','Mẫu số sin α',5,'denom(Rational(3,5))',lo=1,hi=10)],'sin α = đối/huyền = 3/5. Chọn góc trước khi gọi đối và kề.','Cạnh huyền dài nhất, đối diện góc vuông.',sides=[3,4,5],right=True,ratio=True)
add(9,9,'Dây cung qua trạm','Đường tròn r=5 m, khoảng cách từ tâm tới dây 3 m. Đặt độ dài cả dây.','circle',[N('Dây cung (m)',8,'2*sqrt(5**2-3**2)',hi=15)],'Đường vuông góc từ tâm chia đôi dây. Nửa dây=√(25−9)=4, cả dây=8 m.','Tính nửa dây bằng Pythagore rồi nhân 2.',radius=5,distance=3,chord=True)
add(9,10,'Góc nhìn từ mép hồ','Góc ở tâm chắn cung nhỏ AB là 100°. C ở cung lớn AB: đặt góc nội tiếp ACB.','circle',[N('Góc ACB (độ)',50,'100/2',hi=180)],'Góc nội tiếp ACB chắn cùng cung nhỏ AB nên bằng nửa góc ở tâm: 50°.','Kiểm hai góc cùng chắn đúng một cung.',central=100,inscribed=True,radius=5)
add(9,11,'Bánh xe lục giác','Bánh trang trí là lục giác đều. Đặt góc quay nhỏ nhất đưa đỉnh tới đỉnh kế.','polygon',[N('Góc quay (độ)',60,'360/6',hi=180)],'Sáu khoảng đỉnh bằng nhau quanh tâm: 360°:6=60°.','Góc ở tâm khác góc trong đa giác.',sides=6)
add(9,12,'Bồn hình trụ','Bồn trụ r=3 m, cao 5 m. Viết thể tích dưới dạng kπ m³.','solid',[N('Hệ số k',45,'3**2*5',hi=100)],'V = πr²h = π×9×5 =45π m³. Không thay π nếu đề yêu cầu hệ số của π.','Bán kính phải bình phương.',shape='cylinder',dims=[3,3,5])
add(9,13,'Tần số trên đường đi','40 lượt ghi 14 tín hiệu đỏ. Đặt tần số và phần trăm thực nghiệm.','chart',[N('Tần số đỏ',14,'14',hi=40),field('p','Tần số tương đối (%)',35,'14/40*100',hi=100)],'Tần số 14; tần số tương đối 14/40=0,35=35%.','Tần số là số lần, tần số tương đối là tỉ lệ.',values=[14,26],labels=['Đỏ','Khác'])

add(10,1,'Hai vùng hẹn gặp','Giao [1;5] và [3;7] là đoạn nào? Đặt hai đầu của phần chung.','interval',[field('low','Đầu trái',3,'Max(1,3)',lo=0,hi=8),field('high','Đầu phải',5,'Min(5,7)',lo=0,hi=8)],'Điểm thuộc cả hai đoạn phải ≥3 và ≤5. Giao là [3;5], có lấy hai đầu.','Giao là thỏa đồng thời cả hai điều kiện.',segments=[[1,5],[3,7]],range=8)
add(10,2,'Giới hạn khu bay','Drone có x=2. Đặt y lớn nhất vẫn thuộc miền x+y≤5.','graph',[field('y','y lớn nhất khi x=2',3,'5-2',lo=-2,hi=8)],'Thay x=2: y≤3. Giá trị lớn nhất là 3 và được lấy vì dấu ≤.','Đường biên được lấy; cố định x trước.',curve='region',at=2,range=6)
add(10,3,'Đỉnh đường bay','Đường bay y=x²−4x+3. Đặt tọa độ đỉnh.','graph',[field('x','Hoành độ đỉnh',2,'4/2',lo=-4,hi=6),field('y','Tung độ đỉnh',-1,'2**2-4*2+3',lo=-6,hi=6)],'y=(x−2)²−1 nên đỉnh (2;−1), trục x=2, mở lên.','Có thể hoàn thành bình phương.',curve='quadratic',coeff=[1,-4,3],vertex=True,range=5)
add(10,4,'Khoảng chạy an toàn','Giải (x−2)(x−5)<0. Đặt khoảng nghiệm, không lấy hai đầu.','interval',[field('low','Biên trái',2,'2',lo=0,hi=8),field('high','Biên phải',5,'5',lo=0,hi=8)],'Tam thức hệ số đầu dương: âm giữa hai nghiệm, nên 2<x<5. Không lấy 2,5 vì dấu <.','Lập dấu ở ba khoảng trước khi chọn.',strict=True,range=8,source='(x−2)(x−5)<0')
add(10,5,'Khoảng cách giữa hai trạm','Hai cạnh từ trạm gốc dài 3 và 5 km, góc giữa 60°. Đặt bình phương cạnh còn lại.','triangle',[N('Bình phương cạnh (km²)',19,'3**2+5**2-2*3*5*cos(pi/3)',hi=40)],'Định lí cos: c²=9+25−2×3×5×1/2=19. Cạnh c=√19 km.','Góc không vuông nên không tự dùng Pythagore.',sides=[3,5],included=60)
add(10,6,'Hai vectơ điều hướng','u=(2;3), v=(4;−1). Đặt u·v.','vector',[N('Tích vô hướng',5,'2*4+3*(-1)',lo=-20,hi=20)],'u·v=2×4+3×(−1)=5. Đây là một số, không phải vectơ.','Nhân tọa độ tương ứng rồi cộng.',u=[2,3],v=[4,-1])
add(10,7,'Pháp tuyến tuyến phố','Tuyến phố 2x+y−5=0. Đặt một pháp tuyến đúng dạng (2;k), rồi kiểm điểm (1;3).','graph',[field('n','k của pháp tuyến',1,'1',lo=-4,hi=4),field('value','2·1+3−5',0,'2*1+3-5',lo=-5,hi=5)],'Pháp tuyến (2;1) lấy từ hệ số x,y. Thế (1;3) được 0 nên điểm thuộc đường.','Pháp tuyến khác vectơ chỉ phương.',curve='line',coeff=[-2,5],at=1,range=6)
add(10,8,'Vòng phủ sóng','Vòng phủ sóng (x−2)²+(y+3)²=25. Đặt tâm và bán kính.','coordinateCircle',[field('x','Tâm x',2,'2',lo=-6,hi=6),field('y','Tâm y',-3,'-3',lo=-6,hi=6),field('r','Bán kính',5,'sqrt(25)',lo=1,hi=8)],'Tâm (2;−3), bán kính √25=5. Số 25 là bình phương bán kính.','Đọc dấu trong các ngoặc.',center=[2,-3],radius=5)
add(10,9,'Quỹ đạo elip','Elip x²/25+y²/9=1. Đặt c dương để xác định hai tiêu điểm (±c;0).','conic',[N('c',4,'sqrt(25-9)',hi=8)],'c²=a²−b²=25−9=16, c=4. Hai tiêu điểm (−4;0),(4;0).','Elip dùng hiệu hai bình phương bán trục.',a=5,b=3)
add(10,10,'Chọn đội và phân vai','Từ 5 bạn: chọn 2 người không phân vai, rồi chọn trưởng/phó. Đặt hai số cách.','combinations',[field('a','Cặp không phân vai',10,'binomial(5,2)'),field('b','Trưởng và phó',20,'5*4')],'Không phân vai: C(5,2)=10. Phân vai khác nhau: 5×4=20.','Đổi vai có tạo phương án mới không?',total=5,choose=2)
add(10,11,'Mở mã nhị thức','Trong (1+x)^4, đặt hệ số của x².','algebraTiles',[N('Hệ số x²',6,'binomial(4,2)',hi=12)],'Chọn 2 trong 4 thừa số để lấy x: C(4,2)=6. Hạng là 6x².','Số mũ x cho biết số thừa số chọn x.',symbol='x²',terms=[1,4,6,4,1],source='(1+x)^4')
add(10,12,'Độ phân tán phép đo','Dữ liệu 2,4,6. Đặt trung bình và phương sai chia n dưới dạng tử/mẫu tối giản.','statistics',[field('mean','Trung bình',4,'(2+4+6)/3'),field('n','Tử số phương sai',8,'numer(Rational(8,3))'),field('d','Mẫu số phương sai',3,'denom(Rational(8,3))',lo=1,hi=10)],'Trung bình 4. Phương sai=[(2−4)²+(4−4)²+(6−4)²]/3=8/3.','Ở đây chia n=3, không chia n−1.',values=[2,4,6])
add(10,13,'Hai đồng xu công bằng','Hai xu cân đối độc lập. Đặt xác suất có đúng một ngửa, dạng tối giản.','probability',[field('n','Tử số',1,'numer(Rational(2,4))',hi=4),field('d','Mẫu số',2,'denom(Rational(2,4))',lo=1,hi=6)],'Không gian mẫu NN,NS,SN,SS đồng khả năng. NS,SN thuận lợi: 2/4=1/2.','Đếm cặp có thứ tự, không coi số mặt ngửa 0,1,2 là đồng khả năng.',counts=[2,2],source='NN · NS · SN · SS')
add(10,14,'Miền chạy của cảm biến','f(x)=1/(x−2), g(x)=√(x−3). Đặt giá trị loại của f và biên nhỏ nhất của g.','interval',[field('excluded','f loại x=',2,'2',lo=-2,hi=8),field('bound','g nhận x≥',3,'3',lo=-2,hi=8)],'f cần x≠2. g cần x−3≥0 nên x≥3, có lấy 3.','Điều kiện mẫu và căn được kiểm từ biểu thức gốc.',domain=True,range=8)
add(10,15,'Gương parabol','Parabol y²=8x có dạng y²=2px. Đặt hoành độ tiêu điểm và đường chuẩn.','conic',[field('focus','Tiêu điểm F có x=',2,'8/4',lo=-6,hi=6),field('directrix','Đường chuẩn x=',-2,'-8/4',lo=-6,hi=6)],'2p=8 nên p=4. F(p/2;0)=(2;0), đường chuẩn x=−2.','Phân biệt 2p, p và p/2.',parabola=True,p=4)

add(11,1,'Vòng quay đổi đơn vị','Góc 30° trên vòng tròn đơn vị bằng nπ/d radian. Viết n/d tối giản.','trig',[field('n','Tử của hệ số π',1,'numer(Rational(30,180))',hi=12),field('d','Mẫu của hệ số π',6,'denom(Rational(30,180))',lo=1,hi=12)],'30° × π/180° = π/6 radian. sin(π/6)=1/2.','180° tương ứng π radian.',angle=30)
add(11,2,'Những lần tín hiệu về 0','Giải sin x=0 trên [0;2π]. Đặt số nghiệm trong đoạn kín.','trig',[N('Số nghiệm',3,'3',hi=8)],'Nghiệm x=kπ. Trong đoạn kín có 0,π,2π: ba nghiệm, gồm cả hai đầu.','Đừng bỏ hai đầu đoạn.',angle=0,roots=True)
add(11,3,'Các tầng đèn tăng đều','Dãy u₁=3,d=4. Đặt u₅ và tổng 5 tầng đầu.','sequence',[N('u₅',19,'3+(5-1)*4',hi=40),field('sum','S₅',55,'5*(3+19)/2',hi=80)],'u₅=3+4×4=19; S₅=5×(3+19)/2=55.','Từ số đầu tới số thứ năm có 4 khoảng.',first=3,difference=4,count=5)
add(11,4,'Nhánh robot nhân ba','Dãy u₁=2,q=3. Đặt u₄ của mô hình phân nhánh.','sequence',[N('u₄',54,'2*3**3',hi=100)],'u₄=2×3^(4−1)=54.','Mỗi bước nhân cùng hệ số, không cộng 3.',first=2,ratio=3,count=4)
add(11,5,'Tín hiệu tiến gần','uₙ=(3n+1)/(2n+5). Đặt giới hạn dưới dạng tối giản.','limit',[field('n','Tử số giới hạn',3,'numer(Rational(3,2))',hi=8),field('d','Mẫu số giới hạn',2,'denom(Rational(3,2))',lo=1,hi=8)],'Chia tử mẫu cho n: (3+1/n)/(2+5/n) → 3/2. Không cần dãy đạt đúng giới hạn.','So bậc cao nhất, không thay vô cực như một số.',numerator=[3,1],denominator=[2,5])
add(11,6,'Điểm khuyết của đường truyền','Tính giới hạn (x²−4)/(x−2) khi x→2. Đặt giá trị có thể bổ sung để liên tục.','graph',[N('Giá trị bổ sung tại 2',4,'2+2',hi=10)],'Với x≠2, biểu thức bằng x+2, giới hạn là 4. Biểu thức gốc chưa xác định tại 2; định nghĩa thêm f(2)=4 mới lấp điểm khuyết.','Giới hạn xét lân cận, khác thay thẳng vào biểu thức 0/0.',curve='line',coeff=[1,2],hole=[2,4],range=5)
add(11,7,'Máy khuếch đại hai lần','Điều chỉnh x để 2^(x+1)=16.','exponential',[field('x','x',3,'4-1',lo=-3,hi=8)],'16=2⁴ nên x+1=4, x=3.','Đưa về cùng cơ số.',base=2,offset=1,target=16)
add(11,8,'Cổng logarit','Giải log₂(x−1)=3. Đặt x thỏa cả phương trình và miền x>1.','exponential',[field('x','x',9,'2**3+1',lo=0,hi=20)],'x−1=2³=8 nên x=9; kiểm 9>1 hợp miền.','Logarit yêu cầu đối số dương.',base=2,log=True,offset=-1,target=3)
add(11,9,'Tiếp tuyến của đường bay','f(x)=x² tại x₀=3. Chỉnh tiếp tuyến y=mx+b.','graph',[field('m','m',6,'2*3',lo=-10,hi=10),field('b','b',-9,'3**2-6*3',lo=-15,hi=15)],'f′(3)=6, điểm tiếp xúc (3;9); y=6(x−3)+9=6x−9.','Tiếp tuyến phải có đúng độ dốc và đi qua điểm tiếp xúc.',curve='quadratic',coeff=[1,0,0],tangent=True,at=3,range=5)
add(11,10,'Vận tốc và tốc độ','s(t)=t²−4t. Ở t=1, đặt vận tốc có dấu và tốc độ.','graph',[field('velocity','Vận tốc',-2,'2*1-4',lo=-8,hi=8),field('speed','Tốc độ',2,'Abs(2*1-4)',hi=10)],'v=s′=2t−4 nên v(1)=−2. Tốc độ=|v|=2.','Vận tốc âm chỉ hướng, tốc độ không âm.',curve='quadratic',coeff=[1,-4,0],at=1,query='motion',range=5)
add(11,11,'Hai thanh trên khung hộp','Trong hộp ABCD.A′B′C′D′, chọn quan hệ giữa AB và C′C.','space',[N('Quan hệ AB và C′C',2,'2',lo=0,hi=2,labels={0:'Cắt nhau',1:'Song song',2:'Chéo nhau'})],'AB và C′C không song song, không cắt, không đồng phẳng nên chéo nhau. Hình phối cảnh không tự cho phép kết luận góc thật.','Xem cả quan hệ mặt phẳng, không chỉ nét vẽ.',relation='skew')
add(11,12,'Đường chéo kho không gian','Hộp có ba cạnh 3,4,12 m. Đặt đường chéo không gian.','solid',[N('Đường chéo (m)',13,'sqrt(3**2+4**2+12**2)',hi=25)],'Đường chéo=√(9+16+144)=√169=13 m.','Dùng Pythagore hai lần hoặc cộng bình phương ba cạnh vuông góc.',shape='box',dims=[3,4,12],diagonal=True)
add(11,13,'Hai phép thử độc lập','Hai xu cân đối tung độc lập. Viết xác suất cả hai ngửa, dạng tối giản.','probability',[field('n','Tử số',1,'numer(Rational(1,2)*Rational(1,2))',hi=4),field('d','Mẫu số',4,'denom(Rational(1,2)*Rational(1,2))',lo=1,hi=8)],'Độc lập nên P(NN)=1/2×1/2=1/4. Độc lập không đồng nghĩa xung khắc.','Nhân xác suất khi đã biết độc lập.',counts=[1,3],source='NN thuận lợi trong NN, NS, SN, SS')
add(11,14,'Trung bình theo nhóm','Hai nhóm có trung điểm 5 và 15, tần số 2 và 3. Đặt trung bình ước lượng.','statistics',[N('Trung bình ước lượng',11,'(5*2+15*3)/(2+3)',hi=20)],'Trung bình xấp xỉ (5×2+15×3)/5=11. Dùng trung điểm nên là ước lượng.','Trung điểm phải có trọng số là tần số.',values=[5,15],weights=[2,3])
add(11,15,'Độ dốc bộ khuếch đại','f(x)=(3x+1)². Đặt f′(1).','graph',[N('f′(1)',24,'2*(3*1+1)*3',hi=50)],'Đạo hàm hàm hợp f′(x)=2(3x+1)×3. Tại 1 được 24.','Đừng quên đạo hàm bên trong bằng 3.',curve='quadratic',coeff=[9,6,1],at=1,query='derivative',range=2)
add(11,16,'Cơ số nhỏ hơn một','Giải (1/2)^x>1. Đặt mốc biên và phía nghiệm, không lấy biên.','interval',[field('bound','Mốc',0,'0',lo=-5,hi=5),field('side','Phía nghiệm',-1,'-1',lo=-1,hi=1,labels={-1:'Bên trái',0:'Chỉ mốc',1:'Bên phải'})],'Cơ số 1/2 nằm giữa 0 và 1 nên hàm giảm. (1/2)^0=1, vì vậy nghiệm x<0.','Hàm mũ cơ số nhỏ hơn 1 giảm.',strict=True,range=5,source='(1/2)^x > 1')

add(12,1,'Bảng điều khiển biến thiên','f=x³−3x. Đặt hai nghiệm tăng dần của f′ để chia các khoảng biến thiên.','graph',[field('a','Nghiệm nhỏ của f′',-1,'-1',lo=-4,hi=4),field('b','Nghiệm lớn của f′',1,'1',lo=-4,hi=4)],'f′=3x²−3=3(x−1)(x+1). Tăng trên (−∞;−1),(1;+∞), giảm trên (−1;1).','Nghiệm đạo hàm chỉ là mốc; phải xét dấu hai bên.',curve='cubic',coeff=[1,0,-3,0],critical=True,range=3)
add(12,2,'So cả hai đầu đường','f=(x−2)²+1 trên [0;5]. Đặt giá trị nhỏ nhất và lớn nhất.','graph',[field('min','Giá trị nhỏ nhất',1,'(2-2)**2+1'),field('max','Giá trị lớn nhất',10,'(5-2)**2+1')],'Điểm dừng x=2 cho 1; hai đầu cho f(0)=5, f(5)=10. Min 1, max 10.','Đừng quên hai đầu đoạn.',curve='quadratic',coeff=[1,-4,5],interval=[0,5],query='extrema',range=5)
add(12,3,'Đường truyền có tiệm cận','f=(2x+1)/(x−3). Đặt tiệm cận đứng x=a và ngang y=b.','graph',[field('a','a',3,'3',lo=-6,hi=6),field('b','b',2,'2',lo=-6,hi=6)],'Mẫu bằng 0 tại 3, tử tại đó bằng 7 khác 0 nên x=3 là tiệm cận đứng. Tỉ số hệ số bậc nhất là 2 nên y=2 là tiệm cận ngang.','Kiểm nhân tử có bị khử không.',curve='rational',range=7)
add(12,4,'Vườn lớn nhất với dây cố định','Hàng rào dài 40 m tạo hình chữ nhật. Đặt cạnh x để diện tích lớn nhất và diện tích ấy.','rectangle',[field('x','Cạnh x (m)',10,'20/2',lo=1,hi=19),field('area','Diện tích lớn nhất (m²)',100,'10*(20-10)',hi=150)],'Cạnh kia 20−x; S=x(20−x), 0<x<20. S′=20−2x=0 tại 10, cho cực đại 100 m².','Cực đại phải thuộc miền kích thước dương.',width=10,height=10,optimization=True)
add(12,5,'Vectơ trong kho Oxyz','Vectơ u=(2;3;6). Đặt độ dài.','vector',[N('Độ dài',7,'sqrt(2**2+3**2+6**2)',hi=15)],'|u|=√(4+9+36)=7.','Bình phương đủ ba tọa độ.',u=[2,3,6],dimension=3)
add(12,6,'Khoảng cách tới mặt phẳng','Mặt phẳng x+2y+2z−9=0. Đặt khoảng cách từ O.','space',[N('Khoảng cách',3,'Abs(-9)/sqrt(1**2+2**2+2**2)',hi=10)],'d=|−9|/√(1+4+4)=9/3=3. Pháp tuyến (1;2;2) khác vectơ 0.','Chia trị tuyệt đối biểu thức cho độ dài pháp tuyến.',plane=[1,2,2,-9])
add(12,7,'Drone theo tham số','A=(1;2;3), u=(2;0;−1). Tại t=2, đặt M=A+tu.','space',[field('x','Mₓ',5,'1+2*2',lo=-10,hi=10),field('y','Mᵧ',2,'2+2*0',lo=-10,hi=10),field('z','M𝓏',1,'3+2*(-1)',lo=-10,hi=10)],'M=(1+4;2+0;3−2)=(5;2;1).','Dùng cùng tham số t=2 cho cả ba tọa độ.',point=[1,2,3],direction=[2,0,-1],parameter=2)
add(12,8,'Lắp nguyên hàm','F′(x)=2x, F(1)=3. Với F=x²+C, đặt C.','integral',[field('c','Hằng số C',2,'3-1**2',lo=-5,hi=8)],'Nguyên hàm F=x²+C. Thế 1: 1+C=3 nên C=2.','Hằng số cần điều kiện ban đầu để xác định.',power=1,coefficient=2,antiderivative=True)
add(12,9,'Tổng tích lũy qua trạm','Tính ∫ từ 0 đến 2 của 3x² dx. Điều chỉnh độ chia để xem mô hình rồi đặt kết quả chính xác.','integral',[N('Tích phân chính xác',8,'2**3-0**3',hi=20),field('panels','Số dải quan sát',4,'4',lo=2,hi=16)],'Một nguyên hàm là x³; kết quả [x³]₀²=8. Các cột xấp xỉ không thay lời giải chính xác.','Lấy giá trị nguyên hàm cận trên trừ cận dưới.',power=2,coefficient=3,lower=0,upper=2,explore=['panels'])
add(12,10,'Diện tích và dấu','Dưới đường y=x trên [0;2], đặt diện tích hình học và hệ số k khi quay miền quanh Ox được V=kπ.','integral',[field('area','Diện tích',2,'2**2/2'),field('n','Tử số k',8,'numer(Rational(8,3))'),field('d','Mẫu số k',3,'denom(Rational(8,3))',lo=1,hi=10)],'S=∫₀² x dx=2. V=π∫₀² x² dx=8π/3. Diện tích không được âm.','Thể tích tròn xoay bình phương hàm bán kính.',power=1,coefficient=1,lower=0,upper=2,rotation=True)
add(12,11,'Phương sai phép đo ghép nhóm','Trung điểm 5,15, mỗi nhóm tần số 2. Đặt trung bình và phương sai ước lượng (chia tổng tần số).','statistics',[field('mean','Trung bình',10,'(5*2+15*2)/4'),field('n','Phương sai',25,'((5-10)**2*2+(15-10)**2*2)/4')],'Trung bình 10. Phương sai=(25×2+25×2)/4=25; độ lệch chuẩn 5. Dùng trung điểm nên là ước lượng.','Tần số phải có trong cả tổng và mẫu số.',values=[5,15],weights=[2,2])
add(12,12,'Truy dấu lô lỗi','A chiếm 60% sản phẩm, lỗi 2%; B chiếm 40%, lỗi 5%. Biết sản phẩm lỗi, viết P(A|lỗi) tối giản.','probability',[field('n','Tử số',3,'numer((Rational(60,100)*Rational(2,100))/(Rational(60,100)*Rational(2,100)+Rational(40,100)*Rational(5,100)))'),field('d','Mẫu số',8,'denom((Rational(60,100)*Rational(2,100))/(Rational(60,100)*Rational(2,100)+Rational(40,100)*Rational(5,100)))',lo=1,hi=20)],'P(lỗi)=0,6×0,02+0,4×0,05=0,032. P(A|lỗi)=0,012/0,032=3/8. Với mô hình 1.000 sản phẩm: A lỗi 12, B lỗi 20, tổng lỗi 32.','Đảo điều kiện phải chia cho xác suất lỗi của cả hai nhóm.',counts=[12,20],source='Trong 1.000: A lỗi 12 · B lỗi 20',bayes=True)

WORLDS = {
 1: ('Khu vườn của những hạt giống','An & Nếp',
     'Mèo Mướp chui vào xe hạt giống làm rơi giỏ và xoay mất biển chỉ đường. An cùng robot Nếp đi nhặt hạt, dựng lại biển rồi hẹn các bạn tưới vườn.',
     ['Giỏ hạt bị đổ','Qua bến mười','Hẹn ngày vườn nở'],
     ['Giỏ đã đủ hạt để đem tới luống.','Biển chỉ đường đã dựng lại, Nếp không còn chạy nhầm.','Đồng hồ đã đặt đúng, mọi người tới tưới cây cùng nhau.']),
 2: ('Chuyến tàu quà tặng','Bình & Nếp',
     'Chuyến tàu mô hình mang quà tới ngày hội. Nếp làm rơi sổ toa vào vũng nước khiến số hàng và lịch tàu bị nhòe. Bình nhận nhiệm vụ phục hồi từng tờ trước khi tàu rời ga.',
     ['Khôi phục sổ toa','Chia hàng ở bến','Vé tới ngày hội'],
     ['Các toa đã có nhãn và tổng hàng rõ ràng.','Hàng chia đúng nhóm, không để rơi phần của ai.','Lịch và vé đã sẵn sàng, tàu mô hình mang quà tới ngày hội.']),
 3: ('Bưu điện bên rừng','An & Bình',
     'Chú đưa thư nhờ An và Bình chuyển bản đồ cho trại nghiên cứu. Qua ba bến, các bạn phát hiện kiện hàng, đồng hồ và sổ mua đồ đều cần kiểm lại trước khi dựng trại mô hình.',
     ['Các bến chuyển thư','Dựng trại bản đồ','Nhật ký chuyến đi'],
     ['Các kiện thư được chia đủ xe, không bỏ quên kiện lẻ.','Khung trại và tấm trải đã có số đo đúng.','Thư tới nơi, cả nhóm gửi lại nhật ký để trại sau dùng tiếp.']),
 4: ('Hải trình bản đồ sao','An, Bình & Nếp',
     'Trong triển lãm hàng hải, Nếp mở một bản đồ sao bị chia thành các mảnh. Cô hướng dẫn nhờ cả nhóm kiểm vật tư, sửa khung buồm và ghép các mảnh bằng cùng một tỉ lệ trước khi bật mô hình hải đăng.',
     ['Bến vật tư','Máy nâng và hàng hóa','Khung buồm','Những mảnh bản đồ','Hải đăng tín hiệu'],
     ['Kho bến đã ghi đúng từng đơn vị.','Máy nâng nhận được kế hoạch đã kiểm lại.','Khung buồm có góc, cạnh và diện tích phù hợp.','Các phần bản đồ đã thống nhất cách chia.','Hải đăng sáng trên sa bàn, bản đồ mới có cả nhật ký thử tín hiệu.']),
 7: ('Đoàn khảo sát thung lũng','An, Bình & Rêu',
     'Đội khảo sát đang dựng sa bàn thung lũng thì Rêu phát hiện pin lệch dấu, vật tư chia chưa đều và khung trạm chưa khớp. Nhóm lần theo các phiếu để khôi phục trạm quan sát.',
     ['Pin và vật tư','Khung trạm khảo sát','Nhật ký thung lũng'],
     ['Năng lượng và lịch phân công đã được đối chiếu.','Khung trạm có các quan hệ hình học được kiểm bằng dữ kiện.','Sa bàn thung lũng đã có kho và nhật ký xác suất đúng luật.']),
 8: ('Xưởng cầu và cánh buồm','An, Bình & Rêu',
     'Triển lãm cần một cây cầu và bến thuyền mô hình. Gió từ quạt thử làm bung nhãn đa thức và dây neo. Rêu giữ bản vẽ, còn nhóm sửa từng kết cấu trên sa bàn trước khi thử lại.',
     ['Xưởng biểu thức','Tuyến cầu tọa độ','Cánh buồm và mái trạm'],
     ['Các nhãn biểu thức đã gọn, vẫn giữ điều kiện xác định.','Tuyến cầu và các tấm nền đã có thông số để kiểm.','Mô hình được bàn giao cùng bản vẽ và nhật ký thử, không đoán độ bền từ hình phối cảnh.']),
 9: ('Bến cảng tín hiệu','An & Bình',
     'Bộ điều khiển bến cảng mô hình mất bộ nhớ sau buổi triển lãm. Hai bạn khôi phục phương trình, đường bay và góc nhìn của cảm biến để dựng lại hành lang tín hiệu trên sa bàn.',
     ['Khôi phục bộ điều khiển','Đường bay và dây neo','Vòng tín hiệu quanh cảng'],
     ['Bộ điều khiển đã có nghiệm và miền hợp lệ.','Các tuyến bay, vé và dây neo khớp điều kiện.','Vòng cảm biến khôi phục, nhật ký ghi rõ tần số khác với xác suất dự đoán.']),
 10: ('Trung tâm bản đồ quỹ đạo','An, Bình & Rêu',
     'Rêu nhận bản đồ giao thông từ hai nguồn nhưng các lớp vùng, tuyến và quỹ đạo chưa khớp. Nhóm mở trung tâm mô phỏng, chỉnh ràng buộc và tọa độ rồi kiểm các phương án đếm trước khi xuất bản đồ.',
     ['Miền an toàn và đường bay','Hệ tọa độ điều hướng','Mã chọn và kiểm dữ liệu'],
     ['Các miền và đường bay đã có biên cùng điều kiện rõ ràng.','Vectơ, đường thẳng và các quỹ đạo đã được căn tọa độ.','Bản đồ xuất kèm phương án đếm, thống kê và miền xác định để người sau kiểm lại.']),
 11: ('Đài quan sát thời gian','An, Bình & Rêu',
     'Đồng hồ đài quan sát mô phỏng bị lệch nhịp. Rêu thấy vòng quay, dãy đèn và đường truyền báo những quy luật khác nhau. Nhóm phải phân biệt từng quy luật, sửa tiếp tuyến và kiểm dữ liệu trước khi đồng bộ đài.',
     ['Nhịp vòng quay','Tín hiệu tiến gần','Độ dốc và khung đài','Xác suất và bộ khuếch đại'],
     ['Các chu kỳ và dãy tăng trưởng được ghi bằng đúng quy luật.','Tín hiệu được hiệu chỉnh cả giới hạn và điều kiện xác định.','Độ dốc chuyển động và khung không gian đã được kiểm bằng dữ kiện.','Đài đồng bộ, giữ cả dữ liệu nhóm và điều kiện để không suy quá điều quan sát được.']),
 12: ('Mạng lưới thành phố tương lai','An, Bình & Rêu',
     'Mô hình thành phố cần một mạng lưới liên lạc và kế hoạch dùng vật tư. Rêu mang tới đường truyền có điểm khuyết, bản vẽ Oxyz và biểu đồ tích lũy. Nhóm lần lượt chọn phương án, định vị trạm và kiểm dữ liệu để bàn giao thiết kế.',
     ['Chọn phương án tối ưu','Định vị trong không gian','Tích lũy và kiểm định'],
     ['Các phương án đã xét cả miền, điểm dừng và đầu mút.','Tọa độ trạm và điều kiện ban đầu đã được xác định.','Thành phố mô hình sáng lên cùng bản kiểm diện tích, tích lũy và xác suất có điều kiện.']),
}

DIALOGUES = {
 1:['Mướp lại đẩy giỏ đi rồi! Mình nhặt và xếp lại nhé.','Tớ giữ giỏ, cậu giúp tớ chỉnh phần này nhé!','Sắp tới luống cây rồi. Mình nhìn kỹ để khỏi đặt nhầm nhé.'],
 2:['Toa hàng vừa tới nhưng một dòng trong sổ đã nhòe. Mình khôi phục lại trước khi xếp hàng nhé.','Nếp đẩy khay tới cửa ga rồi. Cậu giúp kiểm phần của các đội để không ai nhận thiếu nhé.','Cô trưởng ga để lại phiếu này. Mình kiểm đúng số và đơn vị rồi dán lại lên toa.'],
 3:['Bưu kiện có thêm một phiếu cần kiểm trước khi chuyển bến. Cậu cùng tớ đối chiếu nhé.','Hai đội đang chờ đồ để dựng trại. Mình thử phương án trên mô hình trước.','An vừa giữ được tờ lịch khỏi bay mất. Còn thông tin này cần kiểm lại rồi mới ghi vào nhật ký.'],
 4:['Nếp tìm được thêm một mảnh bản đồ trong thùng vật tư. Mình kiểm thông tin trên đó nhé.','Cô hướng dẫn đặt mẫu lên bàn rồi. Mình thử ghép theo dữ kiện, không đoán từ nét vẽ.','Bình giữ khung mô hình, còn mình kiểm phiếu này trước khi gắn vào hải đồ.'],
 7:['Rêu mang phiếu mới từ trạm quan sát về. Mình dùng dữ kiện để kiểm mô hình nhé.','Hai đội đã chuẩn bị xong phần của mình. Còn thông số này cần thống nhất trước khi lắp trạm.','Gió quạt thử vừa làm lệch một nhãn. Mình kiểm quan hệ thật rồi gắn lại, không đoán theo hình.'],
 8:['Quạt thử đã tắt, Nếp giữ các mảnh không cho bay nữa. Mình chỉnh thông số trên bản vẽ nhé.','Rêu vừa đối chiếu hai cách ghi nhưng chúng chưa khớp. Cậu thử mô hình để tìm chỗ lệch.','Bến thuyền đang đợi bộ phận này. Mình kiểm cả điều kiện trước khi bàn giao.'],
 9:['Bộ nhớ bến cảng vừa khôi phục thêm một phiếu. Mình xác định lại thông số còn thiếu nhé.','Bình đánh dấu dữ kiện đã chắc chắn trên bản vẽ. Cậu thử chỉnh phần còn lại để nó khớp cả hai điều kiện.','Trạm tín hiệu gửi tới phép kiểm này. Mình kiểm cả kết quả lẫn ý nghĩa trong mô hình nhé.'],
 10:['Rêu mở lớp dữ liệu tiếp theo của bản đồ. Mình căn mô hình trước khi ghép nó với các lớp khác.','Hai nguồn dữ liệu đang diễn tả cùng một tuyến theo hai cách. Cậu thử điều chỉnh để đối chiếu nhé.','Trung tâm cần một phương án có thể kiểm lại. Mình ghi rõ điều kiện, rồi chọn thông số cho mô hình.'],
 11:['Đài vừa báo thêm một nhịp chưa đồng bộ. Mình xem quy luật của tín hiệu này trước nhé.','Rêu giữ nguyên dữ kiện gốc, chỉ cho mình chỉnh phương án thử. Cậu đối chiếu đồ thị và phép tính nhé.','Nhật ký vừa ghi xong đoạn tín hiệu mới. Mình phân biệt giá trị quan sát với quy luật cần suy ra.'],
 12:['Rêu mở bản thiết kế tiếp theo của mạng lưới. Mình kiểm cả miền hợp lệ và thông số trên mô hình nhé.','Thành phố mô phỏng đang chờ phần này để ghép vào kế hoạch chung. Cậu thử phương án rồi đối chiếu dữ kiện.','Nhóm thiết kế cần kết quả có thể kiểm lại. Mình dùng cả hình và phép tính, không suy quá điều dữ kiện cho biết.'],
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
        world_title, characters, intro, names, endings = world
        topic_rows = list(grade4.items()) if grade == 4 else [(f'G{grade:02}T{i:02}', row) for i,row in enumerate(catalog[grade],1)]
        assert len([k for k in rows if k[0] == grade]) == len(topic_rows)
        q, rem = divmod(len(topic_rows), len(names))
        chapters[str(grade)] = []
        offset = 0
        for ci, name in enumerate(names):
            size = q + (ci < rem)
            mid = f'ADV-G{grade}-C{ci+1}'
            mission = dict(id=mid,grade=grade,chapter=ci+1,title=name,worldTitle=world_title,theme='world',version=2,
                characters=characters,intro=intro+' '+(endings[ci-1] if ci else 'Mình bắt đầu từ phiếu đầu tiên nhé!'),
                heroLine=f'{world_title} · Cùng {characters} khôi phục mô hình bằng dữ kiện.',
                ending=endings[ci],rewardBadge='Người hoàn thành hành trình '+world_title,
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
                after = endings[ci] if local == size-1 else f'{row["title"]} đã được kiểm xong. {characters.split(" & ")[-1]} mang phiếu kết quả tới nhiệm vụ “{rows[grade,num+1]["title"]}”, vì mô hình vẫn còn một phần chưa khớp.'
                stage = dict(id=sid,grade=grade,chapter=ci+1,number=local+1,title=row['title'],topics=[tid],speaker=speaker,
                    dialogue=DIALOGUES[grade][local % len(DIALOGUES[grade])],
                    hints=[row['hint'],'Xem đơn vị và đối chiếu kết quả trên mô hình; em có thể đặt lại bước để thử một cách khác.'],
                    solution=row['solution'],after=after,tasks=[task],lessonRef=f'topic/{tid}/theory',lessonLabel=f'Toán {grade} · {title}',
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
