import {ADVENTURE_STORY} from './adventure-story.js';
import {WORLD_CHAPTERS} from './adventure-worlds.js';

// All physical quantities use integer base units (cm, ml, dong, eighths).
// Fields describe legal actions, never accept arbitrary state keys from the DOM.
const n = (key, label, min, max, step = 1, unit = '') => ({key, label, min, max, step, unit});
const task = (kind, prompt, fields, expected, config = {}) => ({kind, prompt, fields, expected, ...config});
const q = (kind, prompt, key, label, max, answer, config = {}) => task(kind, prompt, [n(key, label, 0, max)], {[key]:answer}, config);
const line = (prompt, min, max, answer, config={}) => task('line', prompt, [n('point','Vị trí trên trục',min,max)], {point:answer}, config);
const water = (prompt, answer, max=24, config={}) => q('water',prompt,'litres','Mực nước (lít)',max,answer,config);
const tasks = {
 'g5-pizza': [
  task('pizza','Bấm lấy 3/4 chiếc bánh, mỗi lát bằng 1/8.',[],{selected:[0,1,2,3,4,5]},{selection:'count',count:6,total:8}),
  q('strip','Trên thanh chia 4 phần, tô cùng lượng bánh vừa lấy.','parts','Phần tư đã tô',4,3,{total:4}),
 ],
 'g5-bridge': [task('bridge','Ghép hai thanh đủ 2,40 m trên sa bàn.',[],{selected:[1,2]},{selection:'sum',items:[75,115,125,90,145],target:240,count:2,unit:'cm'})],
 'g5-garden': [task('decks','Chọn tấm phủ có diện tích 15 m², rồi ghép hai bản sao để kiểm tra.',[n('copy','Số bản sao đang ghép',1,2)],{picked:1,copy:2},{pickCount:3})],
 'g5-bike': [task('bike','Chọn vận tốc, ghép thời gian đúng và tới trước 17:00.',[
  {...n('speed','Vận tốc (km/giờ)',6,12),choices:[6,8,12],initial:6},n('minutes','Thời gian dự đoán (phút)',0,30)
 ],{speed:12,minutes:12})],
 'g5-gate': [
  q('percent','Tô phần được giảm trên 100 ô.','parts','Phần trăm giảm',100,20,{total:100}),
  task('money','Giá gốc 150.000 đồng, giảm 20%. Đặt tiền cần trả vào khay.',[],{selected:[0,1,2]}, {selection:'sum',items:[50000,50000,20000,20000,10000],target:120000,unit:'đồng'}),
 ],
 'g5-fair-place': [task('place','Đặt chữ số theo hàng để đổi 2.350 g sang kg.',[
  n('ones','Đơn vị',0,9),n('tenths','Phần mười',0,9),n('hundredths','Phần trăm',0,9),n('thousandths','Phần nghìn',0,9)
 ],{ones:2,tenths:3,hundredths:5,thousandths:0})],
 'g5-fair-round': [
  task('order','Bấm ba túi theo thứ tự từ nhẹ đến nặng.',[],{selected:[0,1,2]},{selection:'order',items:[2305,2350,2500],labels:['2,305 kg','2,350 kg','2,500 kg'],displayOrder:[2,0,1]}),
  task('round','Đặt nhãn 2,305 kg làm tròn đến hàng phần trăm.',[{...n('hundredths','Nhãn làm tròn',230,231),initial:230,labels:{230:'2,30 kg',231:'2,31 kg'}}],{hundredths:231}),
 ],
 'g5-fair-pour': [
  q('pour','Mỗi chai 0,3 lít. Rót hết 3,6 lít nước quả.','bottles','Số chai đã rót',13,12),
  q('pour','Kiểm ngược: x chai × 0,3 lít = 3,6 lít. Chỉnh máy về x chai.','bottles','Số chai trên máy',15,12),
 ],
 'g5-fair-ratio': [
  task('ratio','Chia tổng 40 bánh theo tỉ số 2 : 3. Mỗi phần có bao nhiêu bánh?', [n('part','Bánh trong một phần',0,15)],{part:8},{mode:'total'}),
  task('ratio','Đổi phiếu: Bình nhiều hơn An 8 bánh, tỉ số vẫn là 2 : 3. Chỉnh một phần.',[n('part','Bánh trong một phần',0,15)],{part:8},{mode:'difference'}),
 ],
 'g5-fair-data': [
  task('chart','40 phiếu: bánh 20, nước quả 12, trái cây 8. Dựng ba cột.',[n('a','Bánh',0,40),n('b','Nước quả',0,40),n('c','Trái cây',0,40)],{a:20,b:12,c:8},{labels:['Bánh','Nước','Trái cây'],source:[20,12,8],max:40}),
  task('pie','Chia hình quạt theo cùng bảng: 20, 12, 8 trong tổng 40 phiếu.',[n('a','Bánh (%)',0,100,10),n('b','Nước quả (%)',0,100,10),n('c','Trái cây (%)',0,100,10)],{a:50,b:30,c:20}),
  q('journal','Nhật ký mẫu có 6 xanh, 3 vàng, 1 đỏ trong 10 lượt. Tô phần xanh.','parts','Lượt xanh đã tô',10,6,{total:10,counts:[6,3,1]}),
 ],
 'g5-garden-units': [
  q('area','Phiếu đất 0,025 ha. Tô số ô 1 m² tương ứng.','area','Diện tích (m²)',500,250,{step:10}),
  water('Ghép các khối 1 dm³ để được 12 lít nước.',12),
  q('conversion','12 lít bằng bao nhiêu phần nghìn m³?','thousandths','Số phần nghìn m³',24,12),
 ],
 'g5-garden-triangle': [
  task('triangle','Đặt chân đường cao từ C xuống đường chứa đáy AB.',[n('foot','Vị trí chân H (ô tính từ A)',-3,6)],{foot:-2}),
  task('triangleArea','Đáy AB = 6 m, chiều cao 4 m. Ghép hai bản sao rồi đặt diện tích một mái.',[n('copies','Số bản sao ghép',1,2),n('area','Diện tích một mái (m²)',0,30)],{copies:2,area:12}),
  q('triangleSplit','Đặt M để AM = MB. Hai mảnh có chung chiều cao.','mid','AM (m)',6,3),
 ],
 'g5-garden-circle': [
  task('roll','Lăn bánh d = 1 m đúng một vòng, rồi đặt vạch chiều dài.',[n('turn','Góc lăn (độ)',0,360,90),n('cm','Vạch chiều dài (cm)',0,400)],{turn:360,cm:314}),
  task('circle','Bồn hoa r = 2 m, π = 3,14. Trải các quạt tròn để quan sát rồi đặt dây và diện tích phủ.',[n('unfold','Trải quạt tròn (%)',0,100,25),n('circ','Dây (cm)',0,2000),n('area','Diện tích phủ (dm²)',0,2000)],{unfold:100,circ:1256,area:1256}),
 ],
 'g5-garden-box': [
  task('box','Hộp 4 × 3 × 2 dm. Mở phẳng, bấm chọn đúng bốn mặt bên.',[n('fold','Mở hộp (%)',0,100,25)],{fold:100,selected:[0,1,2,3]},{selection:'exact',items:[8,6,8,6,12,12],faceMode:'sides'}),
  task('box','Thêm đáy và nắp để tính toàn phần của hộp kín.',[n('fold','Mở hộp (%)',0,100,25)],{fold:100,selected:[0,1,2,3,4,5]},{selection:'exact',items:[8,6,8,6,12,12],faceMode:'all'}),
  q('cubes','Xếp từng lớp 12 khối 1 dm³, đủ hai lớp để lấp hộp.','cubes','Khối 1 dm³',24,24),
 ],
 'g5-garden-finale': [
  q('roof','Phủ mái tam giác đáy 4 m, cao 3 m.','area','Diện tích phủ (m²)',20,6),
  q('smallCircle','Quấn dây quanh bồn r = 1 m; π = 3,14.','cm','Dây (cm)',1000,628),
  water('Bể đáy 4 × 3 dm: rót đến cao 1 dm, bằng nửa bể.',12),
 ],
 'g6-elevator': [
  task('elevator','Từ −3, ghé +4 lấy chìa, rồi xuống tầng −5.',[n('floor','Tầng',-6,6)],{floor:-5,key:true},{initial:{floor:-3}}),
  q('signed','Ba gói pin, mỗi gói biến thiên −2 đơn vị. Đặt điểm kết thúc.','point','Biến thiên tổng',6,-6,{min:-8,max:6,pack:true}),
 ],
 'g6-gears': [
  q('gears','Quay hai vòng chu kỳ 8 và 12. Tìm lần đầu cùng trở về vạch sau lúc bắt đầu.','ticks','Nhịp chung',48,24,{step:4}),
  q('bags','Chia 8 bút, 12 thẻ vào nhiều túi giống nhau nhất, không dư.','bags','Số túi',12,4,{items:[8,12]}),
 ],
 'g6-scale': [
  task('scale','Cân trái: 3/4 + 1/2 kg. Đặt quả cân bên phải cho thăng bằng.',[],{selected:[0,3]},{selection:'sum',items:[8,6,4,2,1],target:10,labels:['1 kg','3/4 kg','1/2 kg','1/4 kg','1/8 kg'],unit:'phần tám kg'}),
  line('Thanh năng lượng: bắt đầu 0, giảm 3/4 rồi tăng 1/2. Đặt điểm cuối (đơn vị 1/4).',-6,6,-1,{quarter:true,energy:true}),
 ],
 'g6-laser': [
  task('protractor','Đặt tâm thước và cạnh chuẩn OA đúng trước khi đo.',[{...n('center','Tâm thước',0,1),labels:{0:'Đang lệch O',1:'Đặt trùng O'}},{...n('baseline','Cạnh chuẩn',0,1),labels:{0:'Đang lệch OA',1:'Căn theo OA'}}],{center:1,baseline:1}),
  task('angle','OA và OC đối nhau; OB tạo 50° với OA. Đặt góc COB theo vạch 0 từ OC.',[n('angle','Góc COB (độ)',5,175,5)],{angle:130}),
 ],
 'g6-vault': [
  task('vault','Số lớn nhất bắt đầu 4, ba chữ số khác nhau, chia hết 5 và 9.',[n('d1','Trăm',0,9),n('d2','Chục',0,9),n('d3','Đơn vị',0,9)],{d1:4,d2:9,d3:5}),
  task('primes','Giữ lại các số nguyên tố từ 1 đến 20. Bấm thẻ để giữ hoặc gỡ.',[],{selected:[2,3,5,7,11,13,17,19]},{selection:'exact',items:Array.from({length:20},(_,i)=>i+1),useValues:true}),
 ],
 'g6-station-sets': [
  task('venn','A: An, Bình, Chi. B: Bình, Dũng. Chọn thẻ rồi đặt vào một vùng.',[],{regions:[1,3,1,2,0]},{cards:['An','Bình','Chi','Dũng','Hà']}),
  task('vennCount','Đếm người trong hợp, rồi đặt ký hiệu thuộc/không thuộc tập A.',[n('people','Người thuộc A hoặc B',0,5),{...n('binh','Bình với A',0,1),labels:{0:'Bình ∉ A',1:'Bình ∈ A'}},{...n('ha','Hà với A',0,1),labels:{0:'Hà ∉ A',1:'Hà ∈ A'}}],{people:4,binh:1,ha:0}),
 ],
 'g6-station-powers': [
  q('power','Bắt đầu 1 ô, mỗi nhịp nhân đôi. Chạy đúng 3 nhịp.','beat','Nhịp nhân đôi',5,3),
  task('expression','Bấm nhóm có thể tính tiếp trong biểu thức. Các nhánh độc lập có thể làm theo hai thứ tự.',[],{nodes:['power','inner','bracket','brace','multiply']},{selection:'expression'}),
 ],
 'g6-station-depth': [
  line('Mặt nước là 0. Đặt tín hiệu đối của điểm −4 m.',-12,12,4,{depth:true}),
  task('depthCompare','So −12 với −4 và đo khoảng cách từ −12 tới 0.',[{...n('relation','Dấu giữa −12 và −4',-1,1),labels:{'-1':'<',0:'=',1:'>'}},n('distance','Khoảng cách đến 0 (m)',0,15)],{relation:-1,distance:12}),
 ],
 'g6-station-budget': [
  q('discount','Giá gốc 200.000 đồng, giảm 10%. Chỉnh giá sau giảm.','money','Giá sau giảm (nghìn đồng)',250,180),
  q('fee','Cộng phí giả định 10% trên giá đã giảm 180.000 đồng.','money','Tổng sau phí (nghìn đồng)',250,198),
  task('budget','Quỹ 190.000 đồng, tổng chi 198.000 đồng. Đặt số dư kế hoạch.',[n('point','Số dư (nghìn đồng)',-30,30)],{point:-8}),
 ],
 'g6-station-chance': [
  task('experiment','Chạy ít nhất một lượt, mỗi lần bỏ thẻ lại hộp; ghi số xanh và tổng lượt đã quan sát.',[n('green','Số xanh em đếm',0,100),n('total','Tổng lượt em đếm',0,100)],{}, {empirical:true}),
  q('frequency','Nhật ký mẫu: 6 xanh/10 lượt; thêm 5 xanh/10 lượt. Tô tỉ lệ xanh mới trên 100 phần.','parts','Tỉ lệ xanh (%)',100,55,{total:100,counts:[11,9]}),
 ],
 'g6-city-tiles': [
  task('lshape','Sân 8 × 6 m khuyết góc trên phải 3 × 2 m. Bấm lát mọi ô còn lại.',[],{selected:Array.from({length:48},(_,i)=>i).filter(i=>!(i%8>=5 && Math.floor(i/8)<2))},{selection:'exact',grid:[8,6],cut:[3,2]}),
  task('boundary','Bấm lần theo đủ sáu đoạn đường bao sân chữ L, rồi đặt tổng chiều dài.',[n('perimeter','Chu vi (m)',0,60)],{selected:[0,1,2,3,4,5],perimeter:28},{selection:'exact',items:[8,4,3,2,5,6]}),
 ],
 'g6-city-symmetry': [
  task('symmetry','Hoàn thiện ảnh qua trục dọc: giữ hàng, đổi phía cách trục bằng nhau.',[],{selected:['2,1','1,2','2,-1']},{selection:'exact',axis:true,source:[[-2,1],[-1,2],[-2,-1]]}),
  task('symmetry','Đổi sang quay nửa vòng quanh O: bật ảnh của ba ô đã cho.',[],{selected:['-1,-1','-2,-1','-1,-2']},{selection:'exact',axis:false,source:[[1,1],[2,1],[1,2]]}),
 ],
 'g6-city-midpoint': [
  task('segment','A ở 2, B ở 10. Bấm lần lượt để xem đoạn AB, tia AB và đường thẳng AB.',[{...n('mode','Cách vẽ qua A, B',0,2),labels:{0:'Đoạn AB',1:'Tia AB',2:'Đường thẳng AB'}}],{mode:2,seen:[0,1,2]}),
  line('Đặt M nằm giữa A=2 và B=10, sao cho AM=MB.',0,12,6,{ends:[2,10]}),
 ],
 'g6-city-chart': [
  task('doubleChart','Ngày 1: 12,18,9; ngày 2: 18,21,18. Chọn đội tăng nhiều nhất.',[{...n('team','Đội tăng nhiều nhất',0,2),labels:{0:'Đội A',1:'Đội B',2:'Đội C'}}],{team:2}),
  task('pictogram','Ngày 2, mỗi hình cây = 3 cây. Đặt số hình cho từng đội.',[n('a','Hình đội A',0,10),n('b','Hình đội B',0,10),n('c','Hình đội C',0,10)],{a:6,b:7,c:6}),
 ],
 'g6-city-finale': [
  q('smallL','Sân 6 × 4 m khuyết góc 2 × 1 m. Chỉnh diện tích cần lát.','area','Diện tích (m²)',30,22),
  line('Đặt trạm M giữa hai mốc 2 và 8, cách đều hai đầu.',0,10,5,{ends:[2,8]}),
  q('bags','Chia 18 cây hoa và 24 cây lá vào số khay giống nhau nhiều nhất, không dư.','bags','Số khay',24,6,{items:[18,24]}),
  task('finalChart','Kiểm số cây mỗi khay và tổng cây, dùng 6 khay.',[n('a','Hoa mỗi khay',0,10),n('b','Lá mỗi khay',0,10),n('total','Tổng cây',0,60)],{a:3,b:4,total:42}),
 ],
};

// Explicit bounds for quantities with negative values or larger adjustment steps.
for (const list of Object.values(tasks)) for (const t of list) {
 if (t.min !== undefined) t.fields[0].min = t.min;
 if (t.step !== undefined) t.fields[0].step = t.step;
}

const chapters = {
 5:[
  ['ADV-G5-RAIN','Chiều trước ngày hội','rain','Giỏ đồ đã khô ráo! Mai mình mở quầy bánh và góp sức cho góc vườn.',['Nhà văn hóa','Bánh','Sa bàn','Tấm phủ','Chuyến xe','Mái hiên']],
  ['ADV-G5-FAIR','Hội chợ và bếp bánh','fair','Sổ hội chợ đã đủ số liệu. Cô Mai đã chuẩn bị vật tư cho xưởng vườn.',['Kho bếp','Bàn cân','Kệ bột','Bình nước','Chia bánh','Sổ hội chợ']],
  ['ADV-G5-GARDEN','Xưởng vườn Mầm','garden','Từ giỏ đồ đến hội chợ, cả nhóm đã có mô hình Vườn Mầm cùng bản vẽ để kiểm tra.',['Bản vẽ','Đổi đơn vị','Mái che','Bồn tròn','Xưởng hộp','Vườn Mầm']],
 ],
 6:[
  ['ADV-G6-LIBRARY','Bản đồ trong thư viện','library','Trong ngăn là bản đồ trạm quan sát và bản thiết kế vườn cũ. Mình tới trạm kiểm tra dữ liệu nhé!',['Sảnh','Thang máy','Vòng máy','Cân cổ','Tia sáng','Bản đồ']],
  ['ADV-G6-STATION','Trạm quan sát dưới mặt nước','station','Nhật ký đã ghi cả số liệu và điều chưa thể kết luận. Mang tới xưởng thiết kế nào!',['Cửa trạm','Phân đội','Năng lượng','Mực nước','Vật tư','Nhật ký']],
  ['ADV-G6-CITY','Xưởng thành phố đối xứng','city','Bản đồ cũ đã thành phương án mới có số liệu để kiểm tra. Mình giữ bản vẽ cho lần thiết kế sau!',['Quy hoạch','Sân chữ L','Cổng gương','Trạm giữa','Vật liệu','Quảng trường']],
 ],
};
const openings={
 'ADV-G5-RAIN':'Chiều trước hội chợ, cô Mai nhờ An và Bình mang giỏ đồ về. Robot xe kéo Nếp chạy tới, reo “Tớ nhớ đường!” rồi chìa ra một bản sa bàn còn thiếu cầu và tấm phủ. Cả nhóm quyết định kiểm tra bản đồ ngay tại nhà văn hóa.',
 'ADV-G5-FAIR':'Sáng hôm sau, Nếp hớn hở chở nguyên liệu tới quầy bánh. Một cơn gió thổi tung các nhãn cân! An chụp được túi bột, Bình giữ bình nước, còn Nếp ngượng nghịu: “Cứu tớ dán lại nhãn trước khi mở quầy với!”',
 'ADV-G5-GARDEN':'Quầy bánh vừa dọn xong thì Nếp phát hiện chậu cây nằm lọt thỏm trong chiếc hộp. Cô Mai cười: “Hay mình thiết kế hẳn một góc vườn?” Nhưng phiếu đất, bản vẽ mái và nhãn bể lại dùng ba loại đơn vị khác nhau. Xưởng kiến trúc nhí bắt đầu mở cửa!',
 'ADV-G6-LIBRARY':'Cô thủ thư đang chuẩn bị triển lãm Thành phố biết quan sát. Robot khảo sát Rêu tìm thấy một ngăn bản đồ cũ: “Tớ nhớ có vườn cây ở đây, nhưng các nhãn bị mờ rồi!” Cô mời cả nhóm thử năm mô hình để đọc lại bản đồ; lối ra luôn mở.',
 'ADV-G6-STATION':'Theo bản đồ, cả nhóm tới buồng tàu ngầm mô phỏng. Rêu vừa bật bảng điều khiển thì màn hình báo “Thẻ đội lẫn nhau — mốc nước chưa kiểm — nhật ký còn thiếu!” Bình bật cười: “Vậy chuyến đi của mình thành ca trực quan sát rồi!”',
 'ADV-G6-CITY':'Rêu đem nhật ký tới xưởng quy hoạch nhưng mở nhầm bản vẽ cũ: sân có góc khuyết, cổng chỉ có nửa hoa văn, trạm nước lệch khỏi giữa đường. An trải tờ giấy lớn: “Không sao, mình sửa từng chỗ bằng số liệu vừa mang về!”',
};
const events={
 'g5-pizza':'Nếp ôm hộp bánh đã chia đều: “Lần này tớ không đếm nhầm lát nữa!” Cả nhóm quay sang khoảng cầu còn trống trên sa bàn.',
 'g5-bridge':'Hai thanh nối đúng vạch. Cô Mai xác nhận đường thật đã an toàn, nhưng nhắc cả nhóm chọn thêm tấm phủ cho luống cây trước khi đi.',
 'g5-garden':'Mẫu phủ được dán lên phiếu vật tư. Nếp nhìn đám mây trên sa bàn: “Mình thử tính chuyến xe cuối rồi về thôi!”',
 'g5-bike':'Xe mô phỏng tới trước mưa. Ngoài hiên, người giao hàng vừa mang tới giỏ đồ cho hội chợ; cô Mai nhờ các bạn đối chiếu hóa đơn.',
 'g5-gate':'Giỏ đồ đã cất dưới mái hiên. Nếp hẹn sáng mai cùng mở quầy bánh — và hứa sẽ giữ nhãn thật cẩn thận.',
 'g5-fair-place':'Nhãn đầu tiên đã trở về đúng túi. Nhưng ba túi khác vẫn xếp lộn xộn trên kệ, làm Nếp cứ lấy nhầm túi nặng nhất.',
 'g5-fair-round':'Kệ đã gọn, nhãn làm tròn để đọc nhanh đã sẵn sàng. Từ quầy bên cạnh có tiếng gọi: “Ai giúp chia bình nước quả với?”',
 'g5-fair-pour':'Các chai được chia đều, không thiếu giọt nào trong mô hình. Hai quầy bánh cùng vẫy tay nhờ phân phần bánh theo phiếu của cô Mai.',
 'g5-fair-ratio':'Hai quầy nhận đúng phần. Nếp đẩy xe đi phát phiếu bình chọn, rồi quay về với một chồng phiếu cần vẽ thành biểu đồ.',
 'g5-fair-data':'Sổ hội chợ đã rõ cả số đếm và tỉ lệ. Cô Mai mang tới bộ vật tư: “Mai cả nhóm thử biến bản vẽ khu vườn thành mô hình nhé!”',
 'g5-garden-units':'Phiếu đất và nhãn nước đã cùng dùng đúng đơn vị. Nếp ngẩng lên bản vẽ mái nghiêng: “Ủa, thước cao lại rơi ra ngoài mái kìa?”',
 'g5-garden-triangle':'Chiều cao nằm ngoài đáy vẫn đo được! An giữ bản mái, còn Bình mang bánh xe đo đường tới để đánh dấu bồn hoa tròn.',
 'g5-garden-circle':'Dây viền và tấm phủ đã có số đo riêng. Trong góc xưởng, Nếp đang cố nhét hộp vào hình khai triển: “Hình như tớ quên mất một mặt!”',
 'g5-garden-box':'Mỗi mặt đã được tính đúng một lần, các khối vừa lấp đầy hộp. Cô Mai đặt ba bản vẽ nhỏ lên bàn: “Kiểm tra lần cuối là mình bàn giao được rồi.”',
 'g5-garden-finale':'Mái che, dây viền và mực nước đều khớp. Nếp đặt chậu cây vào sa bàn, cả nhóm cùng nhìn Cây Mầm nở hoa.',
 'g6-elevator':'Chìa và các gói pin đã tới đúng chỗ. Rêu bật hai vòng máy dẫn tới gian trưng bày bản đồ tiếp theo.',
 'g6-gears':'Hai vòng trở lại vạch cùng lúc; các túi vật tư cũng chia hết. An phát hiện một chiếc cân cổ bên cạnh tấm biển năng lượng có dấu âm.',
 'g6-scale':'Cân và thanh năng lượng đã rõ hai ý nghĩa khác nhau. Một tia đèn hắt lên mép bản đồ, nhưng cần căn thước đúng góc để đọc tiếp.',
 'g6-laser':'Tia sáng mô phỏng gặp đúng đường OB. Hiện ra một dòng chữ nhỏ chỉ điều kiện của mã ngăn bản đồ.',
 'g6-vault':'Ngăn bản đồ mở ra, bộ thẻ nguyên tố đã sắp xong. Rêu nhận ra ký hiệu trạm quan sát dưới nước ở góc giấy: chuyến đi tiếp theo có điểm đến rồi!',
 'g6-station-sets':'Mỗi người có đúng một thẻ ở đúng vùng. Cả nhóm đã có đội đo nước và đội vẽ, chỉ còn khởi động máy năng lượng.',
 'g6-station-powers':'Các nhánh phép tính đã cấp đủ năng lượng mô phỏng. Rêu nhìn mốc nước: “Khoan, dấu âm trên màn hình của tớ có nghĩa gì nhỉ?”',
 'g6-station-depth':'Mốc 0 và các tín hiệu đối nhau đã rõ. Cô phụ trách gửi phiếu vật tư, nhờ nhóm kiểm tra khoản phí trước khi chọn phương án.',
 'g6-station-budget':'Phần thiếu đã được ghi rõ, cô phụ trách sẽ điều chỉnh phương án. Trong lúc chờ, Bình tìm thấy nhật ký thử thẻ tín hiệu cần đối chiếu.',
 'g6-station-chance':'Nhật ký ghi đúng những lượt đã quan sát. Rêu cất cả lời nhắc “chưa chắc lượt sau” vào túi, rồi dẫn nhóm tới xưởng quy hoạch.',
 'g6-city-tiles':'Sân khuyết góc được đo rõ cả mặt và đường bao. An nhìn sang chiếc cổng: một nửa hoa văn vẫn còn trắng!',
 'g6-city-symmetry':'Cả hai mẫu gấp và quay đã khớp. Rêu muốn đặt trạm tiếp tế cạnh cổng, nhưng Bình đề nghị tìm vị trí cách đều hai đầu đường trước.',
 'g6-city-midpoint':'Trạm đã nằm đúng giữa đường. Ba đội trồng cây vừa mang số liệu hai ngày tới; cần biết đội nào tăng nhiều nhất để bố trí người hỗ trợ.',
 'g6-city-chart':'Bảng cột kép và hình cây đã đọc đúng chú giải. Cô phụ trách xưởng đưa phiếu bàn giao cuối cùng cho cả nhóm.',
 'g6-city-finale':'Sân, trạm và các khay cây đều khớp bản vẽ. Rêu cuộn bản đồ mới, ghi thêm tên ba thành viên vào góc Quảng trường Mầm.',
};
const topicNames={
 G05T01:'Phân số và hỗn số',G05T02:'Số thập phân và giá trị hàng',G05T03:'So sánh và làm tròn',G05T04:'Cộng trừ số thập phân',G05T05:'Nhân chia số thập phân',G05T06:'Đổi đơn vị diện tích và thể tích',G05T07:'Tỉ số và chia theo số phần',G05T08:'Tỉ số phần trăm',G05T09:'Diện tích tam giác',G05T10:'Diện tích hình thang',G05T11:'Đường tròn và hình tròn',G05T12:'Hộp và thể tích',G05T13:'Thời gian và chuyển động đều',G05T14:'Biểu đồ và xác suất',
 G06T01:'Tập hợp',G06T02:'Lũy thừa và thứ tự phép tính',G06T03:'Chia hết và số nguyên tố',G06T04:'ƯCLN và BCNN',G06T05:'Số nguyên và trục số',G06T06:'Phép tính số nguyên',G06T07:'Phép tính phân số',G06T08:'Thập phân và phần trăm',G06T09:'Hình phẳng và diện tích',G06T10:'Đối xứng trục và tâm',G06T11:'Đoạn thẳng và trung điểm',G06T12:'Góc và cách đo',G06T13:'Bảng và biểu đồ',G06T14:'Xác suất thực nghiệm',
};
// Child-facing worked solutions omit editorial notes from the handover spec.
const solutions={
 'g5-pizza':'Mỗi phần tư gồm 2 phần tám. Vì thế 3/4 = 6/8: lấy 6 lát trong 8 lát bằng nhau. Trên thanh chia 4, tô 3 phần sẽ có cùng lượng.',
 'g5-bridge':'Đổi về cùng đơn vị: 1,15 m = 115 cm và 1,25 m = 125 cm. Tổng 115 + 125 = 240 cm = 2,40 m. Sau thanh 1,15 m còn thiếu 2,40 − 1,15 = 1,25 m.',
 'g5-garden':'Mẫu chữ nhật có 5 × 4 = 20 m². Mẫu thang có (4 + 6) × 3 : 2 = 15 m². Mẫu tam giác có 6 × 4 : 2 = 12 m². Ghép hai hình thang được hình bình hành đáy 10 m, cao 3 m; mỗi bản sao chiếm một nửa diện tích 30 m². Chọn mẫu thang để có diện tích 15 m², không suy ra cùng diện tích là cùng hình dạng.',
 'g5-bike':'Thời gian = quãng đường : vận tốc. Với 6 km/giờ: 2,4 : 6 × 60 = 24 phút, tới 17:09. Với 8 km/giờ: 18 phút, tới 17:03. Với 12 km/giờ: 12 phút, tới 16:57, trước 17:00. Đây là chuyến xe mô phỏng.',
 'g5-gate':'Giảm 20% của 150.000 đồng là 150.000 × 20 : 100 = 30.000 đồng. Cần trả 150.000 − 30.000 = 120.000 đồng. Hai tờ 50.000 và một tờ 20.000 là đủ.',
 'g5-fair-place':'1 kg = 1.000 g nên 2.350 g = 2,350 kg = 2,35 kg. Bảng hàng: 2 đơn vị, 3 phần mười, 5 phần trăm, 0 phần nghìn. Chữ số 5 có giá trị 0,05 kg = 50 g; số 0 cuối không đổi lượng.',
 'g5-fair-round':'Viết cùng ba hàng sau dấu phẩy: 2,305 < 2,350 < 2,500. Khi làm tròn 2,305 đến hàng phần trăm, chữ số phần nghìn là 5 nên tăng chữ số phần trăm thêm 1: được 2,31 kg.',
 'g5-fair-pour':'3,6 : 0,3 = 36 : 3 = 12 chai. Kiểm ngược: 12 × 0,3 = 3,6 lít. Rót 12 chai thì bình vừa hết; thêm chai thứ 13 sẽ thiếu 0,3 lít.',
 'g5-fair-ratio':'Tỉ số 2 : 3 cho tổng 5 phần. Tổng 40 bánh nên một phần là 40 : 5 = 8; An nhận 16, Bình nhận 24. Khi chỉ biết hiệu là 8, hiệu số phần là 3 − 2 = 1, nên một phần vẫn là 8 bánh.',
 'g5-fair-data':'Tổng 40 phiếu: 20/40 = 50%, 12/40 = 30%, 8/40 = 20%. Ba tỉ lệ cộng thành 100%. Nhật ký quay riêng có 6/10 = 60% lượt xanh trong 10 lượt đã ghi; không chắc lượt sau sẽ xanh.',
 'g5-garden-units':'1 ha = 10.000 m² nên 0,025 ha = 250 m². Mỗi dm³ bằng 1 lít, vì vậy 12 dm³ = 12 lít. 1 m³ = 1.000 dm³ nên 12 dm³ = 12/1.000 m³ = 0,012 m³.',
 'g5-garden-triangle':'Đường cao từ C vuông góc với đường chứa AB tại H, nằm ngoài đoạn AB về phía A. Chiều cao 4 m, đáy 6 m nên diện tích là 6 × 4 : 2 = 12 m². Hai bản sao ghép thành hình bình hành diện tích 24 m². Khi AM = MB = 3 m, hai tam giác con chung chiều cao, mỗi tam giác có diện tích 3 × 4 : 2 = 6 m².',
 'g5-garden-circle':'Bánh đường kính 1 m lăn một vòng dài 1 × 3,14 = 3,14 m = 314 cm. Bồn bán kính 2 m: chu vi 2 × 2 × 3,14 = 12,56 m = 1.256 cm; diện tích 2 × 2 × 3,14 = 12,56 m² = 1.256 dm². Hai kết quả tình cờ cùng số nhưng khác đơn vị. Chuyển các quạt giữ nguyên diện tích; càng chia nhiều quạt, hình ghép càng gần hình chữ nhật đáy bằng nửa chu vi, cao bằng bán kính.',
 'g5-garden-box':'Bốn mặt bên có diện tích 8, 6, 8, 6 dm², tổng 28 dm². Đáy và nắp mỗi mặt 4 × 3 = 12 dm²; toàn phần 28 + 12 + 12 = 52 dm². Một lớp chứa 4 × 3 = 12 khối 1 dm³; 2 lớp có 24 khối, thể tích 24 dm³. Không tính độ dày vật liệu hay mép dán.',
 'g5-garden-finale':'Mái tam giác: 4 × 3 : 2 = 6 m². Dây quanh bồn bán kính 1 m: 2 × 1 × 3,14 = 6,28 m = 628 cm. Nước cao 1 dm trên đáy 4 × 3 dm có thể tích 4 × 3 × 1 = 12 dm³ = 12 lít, bằng nửa sức chứa bể.',
 'g6-elevator':'Từ −3 lên 7 tầng: −3 + 7 = 4, lấy chìa. Từ +4 xuống 9 tầng: 4 − 9 = −5. Ba gói pin, mỗi gói biến thiên −2: 3 × (−2) = −6; kiểm ngược −6 : 3 = −2.',
 'g6-gears':'Nhịp cùng lặp đầu tiên sau lúc bắt đầu là BCNN(8,12) = 24; hai vòng đi được 3 và 2 vòng. Chia 8 bút, 12 thẻ vào nhiều túi giống nhau nhất dùng ƯCLN(8,12) = 4; mỗi túi 2 bút và 3 thẻ.',
 'g6-scale':'Cân trái: 3/4 + 1/2 = 3/4 + 2/4 = 5/4 kg. Có thể đặt 1 kg + 1/4 kg, hoặc 3/4 kg + 1/2 kg bên phải. Với biến thiên năng lượng: −3/4 + 1/2 = −3/4 + 2/4 = −1/4; điểm cuối ở −1 trên thước mỗi nấc bằng 1/4. Khối lượng trên cân đều dương.',
 'g6-laser':'Căn tâm thước tại O, cạnh chuẩn theo OA. OC và OA là hai tia đối nhau, góc AOB = 50°. Góc COB kề bù với AOB nên bằng 180° − 50° = 130°. Khi đọc từ vạch 0 ở OC, tia sáng trùng OB ở số 130°.',
 'g6-vault':'Chia hết 5 thì chữ số cuối là 0 hoặc 5; chia hết 9 thì tổng chữ số chia hết 9. Các mã phù hợp là 405, 450, 495, lớn nhất 495. Số nguyên tố từ 1 tới 20 là 2, 3, 5, 7, 11, 13, 17, 19. Số 1 chỉ có một ước dương nên không phải nguyên tố.',
 'g6-station-sets':'Chỉ A: An, Chi. Chỉ B: Dũng. Cả A và B: Bình, đặt một thẻ ở vùng giao. Hà ngoài cả hai vòng nhưng vẫn ở trong khung người tham gia. Hợp gồm 4 người, không đếm Bình hai lần. Bình ∈ A, Hà ∉ A.',
 'g6-station-powers':'Ba nhịp nhân đôi từ 1 tạo 2, 4, 8: 2³ = 2 × 2 × 2 = 8. Trong biểu thức, (5 − 3) = 2 và 2³ = 8 có thể tính độc lập. Sau đó [8 − 2] = 6, {3 + 6} = 9, 2 × 9 = 18.',
 'g6-station-depth':'Số đối của −4 là +4: hai điểm khác phía mốc 0, cùng cách 0 bốn đơn vị. Trên trục tăng sang phải, −12 nằm bên trái −4 nên −12 < −4. Khoảng cách từ −12 đến 0 bằng |−12| = 12 m.',
 'g6-station-budget':'Giảm 10% từ 200.000 đồng: 200.000 × 0,9 = 180.000 đồng. Phí giả định 10% trên giá sau giảm: 18.000 đồng. Tổng 198.000 đồng, bằng 99% giá gốc. Quỹ 190.000 trừ 198.000 còn −8.000 đồng: kế hoạch thiếu 8 nghìn, cần cô phụ trách điều chỉnh.',
 'g6-station-chance':'Với nhật ký vừa chạy, đếm số thẻ xanh và chia cho tổng lượt, kể cả lượt vàng. Chưa chạy lượt nào thì chưa tính được tỉ số. Nhật ký mẫu riêng có 6 + 5 = 11 xanh trong 10 + 10 = 20 lượt, nên 11/20 = 55%. Tỉ lệ này mô tả quá khứ, không chắc màu lượt tới và không buộc các lượt mới phải bù cho lượt cũ.',
 'g6-city-tiles':'Sân có diện tích 8 × 6 − 3 × 2 = 42 m². Đi hết đường bao đúng một vòng qua các đoạn 8, 4, 3, 2, 5, 6 m: chu vi 28 m. Phần khuyết ở góc này giữ nguyên tổng chu vi; không suy ra mọi hình bị khuyết đều như vậy.',
 'g6-city-symmetry':'Qua trục dọc, mỗi ô ảnh cùng hàng với ô gốc và cách trục bằng nhau ở phía bên kia. Qua tâm O, quay mẫu nửa vòng: đổi cả phía ngang và phía dọc. Gấp theo trục và quay quanh tâm là hai phép khác nhau; dùng các ô đã cho để đối chiếu từng cặp.',
 'g6-city-midpoint':'Đoạn AB có hai đầu; tia AB bắt đầu A và kéo dài sau B; đường thẳng AB kéo dài cả hai phía. A ở 2, B ở 10 nên AB = 8 km. Trung điểm chia đôi đoạn: AM = MB = 4 km, M ở mốc 2 + 4 = 6 km.',
 'g6-city-chart':'A tăng 18 − 12 = 6 cây, B tăng 21 − 18 = 3, C tăng 18 − 9 = 9. C tăng nhiều nhất dù B có tổng ngày 2 lớn nhất. Mỗi hình cây biểu diễn 3 cây, nên ngày 2 có 6, 7, 6 hình. Tổng ngày 1 là 39, ngày 2 là 57, tăng 18 cây.',
 'g6-city-finale':'Sân: 6 × 4 − 2 × 1 = 22 m². Trạm giữa mốc 2 và 8 nằm tại 5, cách mỗi đầu 3 đơn vị. ƯCLN(18,24) = 6 khay; mỗi khay có 3 cây hoa và 4 cây lá. Tổng 18 + 24 = 42 cây, cũng bằng 6 × (3 + 4).',
};
const PILOT_CHAPTERS = Object.fromEntries(Object.entries(chapters).map(([grade,rows])=>[grade,rows.map(([id,title,theme,ending,stops],i)=>({
 id,grade:Number(grade),chapter:i+1,title,theme,ending,stops,version:2,intro:openings[id],
 badge:`LỚP ${grade} · CHƯƠNG ${i+1} · 5 CHẶNG`,characters:'An & Bình',
 heroLine:Number(grade)===5?'Cùng An và Bình chuẩn bị hội chợ, rồi thiết kế Vườn Mầm.':'Cùng An và Bình tìm bản đồ, quan sát dữ liệu và thiết kế thành phố.',
 rewardBadge:Number(grade)===5?'Người thiết kế Vườn Mầm':'Người đọc bản đồ và thiết kế',
 stages:Object.values(ADVENTURE_STORY).filter(s=>s.grade===Number(grade)&&s.chapter===i+1).map(s=>({
  ...s,solution:solutions[s.id],stopIndex:s.number,lessonRef:`topic/${s.topics[0]}/theory`,lessonLabel:`Toán ${grade} · ${topicNames[s.topics[0]]}`,lessonLinks:s.topics.map(id=>({id,label:topicNames[id]})),skillTitle:s.title,tasks:tasks[s.id],after:events[s.id],
 })),
}))]));
export const ADVENTURE_CHAPTERS = {...WORLD_CHAPTERS,...PILOT_CHAPTERS};
// Backward-compatible lookup for the original entry points and mission IDs.
export const ADVENTURE_MISSIONS = Object.fromEntries(Object.entries(ADVENTURE_CHAPTERS).map(([g,m])=>[g,m[0]]));
export const ADVENTURE_STAGES = Object.fromEntries(Object.values(ADVENTURE_CHAPTERS).flat().flatMap(m=>m.stages).map(s=>[s.id,s]));
export function getAdventureMission(grade,id) { return ADVENTURE_CHAPTERS[grade]?.find(m=>id?m.id===id:m.chapter===1); }
