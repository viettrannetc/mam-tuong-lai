from fractions import Fraction as F
import math,itertools
def Q(p,a,s,method='diagram',labels=None,formula=None):
 if not isinstance(a,list):a=[a]
 return dict(prompt=p,answers=[str(v) for v in a],labels=labels or (['Kết quả'] if len(a)==1 else [f'Kết quả {i+1}' for i in range(len(a))]),solution=s,method=method,formula=formula)
def make(t,level,k):
 f=t['family'];p=t['params'];g=t['grade'];j=k%3;v=k//3;a=2+j+(v if g>=2 else 0);b=3+j+(v if g>=2 else 0);d={'C':0,'V':1,'N':2,'T':3}[level]
 if f in ['count','compare','place']:
  limit=p.get('limit',100);base=10 if limit<=20 else (100 if limit<=1000 else 10000)
  x=(2+j if limit==10 else (12+j if limit==20 else min(limit-2,base*3+12+v)));y=x-2
  if f=='count':
   a,b=[(1,2),(2,3),(3,4),(1,4),(2,5),(1,6),(1,8),(2,7),(3,6),(2,4),(3,5),(2,6),(1,7),(1,5),(2,8),(1,3),(4,5),(3,7),(1,9),(1,2),(2,3)][k%21]
   if d==1:return Q(f'Có {a+b} chấm tròn. An che đi {a} chấm. Em còn nhìn thấy mấy chấm?',b,f'Tất cả có {a+b} chấm. Bớt {a} chấm bị che, em còn nhìn thấy {a+b} − {a} = {b} chấm.','diagram')
   if d==0:return Q(f'Có {a} chấm xanh và {b} chấm vàng. Tất cả có mấy chấm?',a+b,f'Đếm {a} chấm xanh, rồi đếm tiếp {b} chấm vàng. Gộp hai nhóm lại, em có {a} + {b} = {a+b} chấm.',formula=f'{a}+{b}')
   return Q(f'Hai hộp có tất cả {a+b} chấm tròn. Hộp A nhiều hơn hộp B {b-a} chấm. Hộp A có mấy chấm?',b,f'Bớt tạm {b-a} chấm ở hộp A cho hai hộp bằng nhau. Chia đều {2*a} chấm còn lại, mỗi hộp có {a} chấm. Trả lại cho A thì A có {a} + {b-a} = {b} chấm.','table')
  if f=='compare':
   if d==0:return Q(f'Chọn dấu <, > hoặc = để điền vào ô trống. {x} □ {y}','>',f'Đếm từ {y} thêm hai bước, em đến {x}. Số {x} lớn hơn nên viết {x} > {y}.','place')
   if d==1:return Q(f'Xếp ba số {x}, {y}, {x-1} theo thứ tự từ bé đến lớn.',[y,x-1,x],f'Đếm từ {y} thêm từng đơn vị, em gặp {x-1} rồi đến {x}. Vậy thứ tự từ bé đến lớn là {y}, {x-1}, {x}.','place',['Số nhỏ','Số giữa','Số lớn'])
   return Q(f'Số nào lớn hơn {y} và nhỏ hơn {x}?',x-1,f'Đếm ba số liền nhau là {y}, {x-1}, {x}. Chỉ có {x-1} lớn hơn {y} và nhỏ hơn {x}.','table')
  if d==0:return Q(f'Nếu tách {x} thành các nhóm chục thì được tất cả bao nhiêu chục và còn lẻ mấy đơn vị?',[x//10,x%10],f'Cứ 10 đơn vị được 1 chục. Có {x//10} chục và còn lẻ {x%10} đơn vị.','place',['Số chục','Đơn vị còn lại'])
  if d==1:return Q(f'Viết số liền trước rồi viết số liền sau của {x}.',[x-1,x+1],f'Bớt 1 từ {x}, ta được {x-1}. Thêm 1 vào {x}, ta được {x+1}. Viết {x-1} trước rồi viết {x+1}.','place',['Liền trước','Liền sau'])
  if d==2 and limit<=20:return Q(f'Số nào lớn hơn {10+j} và nhỏ hơn {12+j}?',11+j,f'Đếm thêm 1 từ {10+j}, ta được {11+j}. Thêm 1 nữa thì đã tới {12+j}. Vậy chỉ có {11+j} nằm giữa hai số đã cho.','table')
  if d==2:return Q(f'Một số có hai chữ số. Tổng hai chữ số là {7+j}. Chữ số hàng chục lớn hơn chữ số hàng đơn vị {1+j}. Tìm số đó.',10*((8+2*j)//2)+3, f'Bớt {1+j} ở chữ số hàng chục thì hai chữ số bằng nhau và có tổng là {7+j} − {1+j} = 6. Mỗi chữ số lúc này bằng 3. Thêm lại {1+j} vào hàng chục được {4+j}. Số cần tìm là {4+j}3.','diagram')
  # bounded digit filter fits grade1 by using only 0..9 and no algebra
  valid=[n for n in range(1,min(limit,100)) if n%10==j+2 and n>10 and n<min(limit+1,40)]
  return Q(f'Có bao nhiêu số lớn hơn 10 và nhỏ hơn {min(limit+1,40)} mà chữ số hàng đơn vị là {j+2}?',len(valid),f'Bắt đầu từ {valid[0]}. Cứ thêm 10 thì chữ số hàng đơn vị vẫn là {j+2}. Các số trong khoảng là ' + ', '.join(map(str,valid)) + f'. Đếm được {len(valid)} số.','table')
 if f in ['add','subtract','mixed']:
  limit=p.get('limit',100);x=6+j if limit==10 else (8+j if limit==20 else 34+10*v+j);y=2 if limit==10 else (5 if limit==20 else 25+j)
  if f=='subtract':x+=y
  if p.get('nocarry'):x=34+j;y=20+j
  ans=x-y if f=='subtract' else x+y
  if d==0:return Q(f'Tính {x} {"-" if f=="subtract" else "+"} {y}.',ans,(f'Bớt {y} từ {x} thì còn {x} − {y} = {ans}. Thử cộng lại, {ans} + {y} = {x}.' if f=='subtract' else f'Đếm thêm {y} từ {x} được {ans}. Vậy {x} + {y} = {ans}. Thử bớt {y} từ {ans} sẽ trở về {x}.'),'group',formula=f'{x}{"-" if f=="subtract" else "+"}{y}')
  if d==1:return Q(f'An có {x} nhãn vở. An {"cho bạn" if f=="subtract" else "được tặng thêm"} {y} nhãn. Bây giờ An có bao nhiêu nhãn vở?',ans,(f'An cho đi nên số nhãn vở giảm. An còn {x} − {y} = {ans} nhãn vở.' if f=='subtract' else f'An nhận thêm nên số nhãn vở tăng. Gộp số đã có với số được tặng, ta có {x} + {y} = {ans} nhãn vở.'),'diagram')
  if d==2:return Q(f'Điền số còn thiếu vào ô vuông. □ + {y} = {x+y}.',x,f'Bớt phần đã thêm để tìm số ban đầu. Ta có {x+y} − {y} = {x}. Thử điền {x} vào ô, ta được {x} + {y} = {x+y}.','reverse',formula=f'{x+y}-{y}')
  total=8 if limit==10 else 12 if limit==20 else 30+j*2
  cases=[(u,total-u) for u in range(total+1) if u<total-u]
  return Q(f'Hai số tự nhiên khác nhau có tổng là {total}. Tìm hai số có hiệu nhỏ nhất. Viết số bé trước.',[cases[-1][0],cases[-1][1]],f'Chia đều thì được {total//2} và {total//2}, nhưng đề cần hai số khác nhau. Chuyển 1 từ bên này sang bên kia, ta có {total//2-1} và {total//2+1}. Chuyển thêm nữa thì hiệu sẽ lớn hơn.','table',['Số thứ nhất','Số thứ hai'])
 if f in ['multiply','divide']:
  n=p.get('table',p.get('divisor',4));n=n if isinstance(n,int) else 4;x=4+j+v;groups=x if not p.get('large') else 120+3*j+v
  if g==3 and p.get('table')==7:
   n=(3,4,6,7,8,9)[(k+2*d)%6]
   if (k+d)%2==1:
    f='divide'
  if f=='multiply':
   if d==0:return Q(f'Tính {groups} × {n}.',groups*n,f'Có {groups} nhóm, mỗi nhóm {n} phần tử. Ta tính {groups} × {n} = {groups*n}. Chia lại {groups*n} cho {n} được đúng {groups} nhóm.','group',formula=f'{groups}*{n}')
   if d==1:return Q(f'Có {groups} túi bi, mỗi túi có {n} viên. Bình lấy ra {j+1} viên để tặng bạn. Còn lại tất cả bao nhiêu viên bi?',groups*n-j-1,f'Lúc đầu có {groups} × {n} = {groups*n} viên bi. Sau khi Bình tặng bạn, còn lại {groups*n} − {j+1} = {groups*n-j-1} viên.','diagram')
   if d==2:return Q(f'Lấy một số nhân với {n} rồi cộng thêm {a} thì được {groups*n+a}. Số ban đầu là bao nhiêu?',groups,f'Làm ngược từ kết quả. Trừ phần đã thêm, ta có {groups*n+a} − {a} = {groups*n}. Chia cho {n} để tìm số ban đầu, được {groups*n} : {n} = {groups}.','reverse')
   total=n*(6+j);opts=[(u,total-u*n) for u in range(total//n+1) if total-u*n>=0]
   return Q(f'Có {total} viên bi. Mỗi túi đầy đựng đúng {n} viên. Xếp được nhiều nhất bao nhiêu túi đầy và còn dư mấy viên?',[total//n,total%n],f'Xếp {total//n} túi thì dùng {total//n} × {n} = {total} viên. Không còn viên nào nên số dư là 0 và không thể xếp thêm túi đầy.','table',['Số túi','Viên lẻ'])
  rem=j+1 if p.get('remainder') else 0;total=n*x+rem
  if d==0:return Q(f'Chia {total} cho {n}, tìm thương và số dư.',[x,rem],f'Lấy {n} × {x} = {n*x}. Còn {total} − {n*x} = {rem}, nhỏ hơn {n}, nên thương là {x} và số dư là {rem}.','group',['Thương','Dư'])
  if d==1:return Q(f'Có {n*x+1} hành khách. Mỗi xe chở được nhiều nhất {n} hành khách. Cần ít nhất bao nhiêu xe để chở hết mọi người?',x+1,f'Nếu dùng {x} xe thì chỉ chở được {x} × {n} = {n*x} người. Còn 1 người nên cần thêm 1 xe. Vậy cần ít nhất {x+1} xe.','diagram')
  if d==2:return Q(f'Một số chia {n} được thương {x}, dư {n-1}. Tìm số đó.',n*x+n-1,f'Có {x} nhóm đủ {n} và dư {n-1}. Số ban đầu là {n} × {x} + {n-1} = {n*x+n-1}.','reverse',formula=f'{n}*{x}+{n-1}')
  return Q(f'Số tự nhiên lớn nhất nhỏ hơn {n*x+3} mà chia {n} dư 1 là bao nhiêu?',max(u for u in range(n*x+3) if u%n==1),f'Số {n*x+1} bằng {n} × {x} + 1 nên chia cho {n} dư 1. Số tiếp theo cũng dư 1 là {n*x+1+n}, đã tới hoặc vượt {n*x+3}. Vậy chọn {n*x+1}.','pattern')
 if f in ['expression','powers']:
  if p.get('simple'):
   if d<2:return Q(f'Điền số thích hợp vào ô vuông. □ + {12+j} = {30+2*j}.',18+j,f'Để tìm số còn thiếu, lấy tổng trừ phần đã biết. Ta có {30+2*j} − {12+j} = {18+j}. Thử lại, {18+j} + {12+j} = {30+2*j}.','reverse')
   return Q(f'Bớt {a} khỏi một số rồi cộng thêm {b} thì được {20+j}. Số ban đầu là bao nhiêu?',19+j,f'Trừ phần vừa cộng, còn {20+j} − {b} = {20+j-b}. Bù lại phần đã bớt lúc đầu, được {20+j-b} + {a} = {19+j}.','reverse')
  if f=='powers':
   if d==0:return Q(f'Tính {a}³.',a**3,f'Bước 1: Lũy thừa bậc 3 là tích của 3 thừa số bằng nhau: {a}³ = {a} × {a} × {a}.\nBước 2: Tính lần lượt: {a} × {a} = {a*a}, rồi {a*a} × {a} = {a**3}.\nĐáp số: {a**3}.','group',formula=f'{a}**3')
   if d==1:return Q(f'Tính giá trị của biểu thức {a}² + 3 × {b}.',a*a+3*b,f'Bước 1: Theo thứ tự phép tính, tính lũy thừa trước: {a}² = {a} × {a} = {a*a}.\nBước 2: Tính phép nhân: 3 × {b} = {3*b}.\nBước 3: Cộng hai kết quả: {a*a} + {3*b} = {a*a+3*b}.\nĐáp số: {a*a+3*b}.','group',formula=f'{a}**2+3*{b}')
   if d==2:return Q(f'Tìm số nguyên không âm n thỏa mãn 2^n = {2**(4+j)}.',4+j,f'Bước 1: Liệt kê các lũy thừa của 2: ' + ', '.join(f'2^{m} = {2**m}' for m in range(1,5+j)) + f'.\nBước 2: So sánh thấy 2^{4+j} = {2**(4+j)}, nên n = {4+j}.\nKiểm tra lại: 2^{4+j} = {2**(4+j)} (đúng).','table')
   return Q(f'Trong các số nguyên n từ 0 đến {6+j}, có bao nhiêu n để 2^n < {2**(4+j)}?',4+j,f'Bước 1: Tính lần lượt các lũy thừa 2^n với n = 0, 1, 2, …: ' + ', '.join(f'2^{m} = {2**m}' for m in range(0,5+j)) + f'.\nBước 2: Vì 2^n tăng dần và 2^{4+j} = {2**(4+j)} không nhỏ hơn {2**(4+j)}, các giá trị thỏa mãn là n ∈ {{' + ', '.join(str(m) for m in range(0,4+j)) + f'}}.\nBước 3: Đếm số phần tử từ 0 đến {3+j}: có {3+j} − 0 + 1 = {4+j} giá trị n.\nĐáp số: {4+j}.','pattern')
  if d<2:return Q(f'Tính ({20+a} + {10-a}) : 3 + {b} × 2.',10+2*b,f'Trong ngoặc có {20+a} + {10-a} = 30. Tính 30 : 3 = 10 và {b} × 2 = {2*b} trước khi cộng. Kết quả là 10 + {2*b} = {10+2*b}.','group',formula=f'30/3+{b}*2')
  if d==2:return Q(f'Điền x: {a} × x + {b} = {a*(10+j)+b}.',10+j,f'Trừ {b} ở hai vế, còn {a} × x = {a*(10+j)}. Chia hai vế cho {a}, ta được x = {a*(10+j)} : {a} = {10+j}.','reverse')
  vals=[a,a+2,a+5];best=max(x+y*z for x,y,z in itertools.permutations(vals));return Q(f'Dùng mỗi số trong {vals} đúng một lần để thay vào x, y, z. Giá trị lớn nhất của x + y × z là bao nhiêu?',best,f'Đổi chỗ hai thừa số không làm đổi tích nên chỉ cần thử ba cách chọn x. Với x lần lượt là {a}, {a+2}, {a+5}, ta được {a+(a+2)*(a+5)}, {a+2+a*(a+5)}, {a+5+a*(a+2)}. Số lớn nhất là {best}.','table')
 if f=='shape':
  if d==0:return Q('Một tam giác có bao nhiêu cạnh?',3,'Chọn một góc làm điểm bắt đầu. Lần theo các cạnh đến khi trở lại góc đó. Em đi qua 3 cạnh, mỗi cạnh đúng một lần.','measure')
  if d==1:return Q(f'Có {a} hình vuông rời nhau. Nếu đếm cạnh của tất cả các hình thì được bao nhiêu cạnh?',4*a,f'Một hình vuông có 4 cạnh. Các hình rời nhau nên em đếm đủ 4 cạnh của mỗi hình. Có tất cả {a} × 4 = {4*a} cạnh.','measure')
  if d==2:return Q(f'Xếp {a+1} ô vuông cạnh 1 đơn vị sát nhau thành một hàng. Đường bao quanh cả hàng dài bao nhiêu đơn vị?',2*(a+2),f'Chỉ đếm những cạnh ở bên ngoài. Hàng trên và hàng dưới mỗi hàng dài {a+1} đơn vị. Hai đầu mỗi đầu dài 1 đơn vị. Chu vi là {a+1} + {a+1} + 1 + 1 = {2*(a+2)} đơn vị.','measure')
  return Q('Chỉ biết một hình có 4 cạnh bằng nhau, em đã chắc chắn đó là hình vuông chưa? Trả lời có hoặc không.','không','Chưa chắc. Em có thể vẽ một hình thoi có bốn cạnh bằng nhau nhưng có góc nhọn. Hình vuông phải có bốn góc vuông.','table')
 if f in ['units','time','money','unitary','speed']:
  if f=='units':
   factor=p.get('factor',100);name=p.get('unit','cm');x=a+v
   if d==0:
    unit={(10000,'m²'):'ha',(100,'cm'):'m',(1000,'g'):'kg'}.get((factor,name),name)
    if factor==1:
     story=(f'Can thứ nhất có {x} lít nước. Can thứ hai có {b} lít. Cả hai can có bao nhiêu lít nước?' if name=='lít' else f'Hai đoạn dây dài {x} cm và {b} cm. Tổng độ dài hai đoạn dây là bao nhiêu cm?')
     return Q(story,x+b,f'Cộng hai số đo cùng đơn vị: {x} + {b} = {x+b} {name}.','common',formula=f'{factor}*{x}+{b}')
    return Q(f'Đổi {x} {unit} và {b} {name} ra {name}. Biết 1 {unit} = {factor} {name}.',factor*x+b,f'Đổi {x} {unit} thành {x} × {factor} = {factor*x} {name}. Cộng thêm {b} {name} được {factor*x+b} {name}.','common',formula=f'{factor}*{x}+{b}')
   if d==1:return Q(f'Có {factor*x+b} {name}, dùng {factor+b} {name}. Còn bao nhiêu {name}?',factor*(x-1),f'Bước 1: Hai số đo đã cùng đơn vị ({name}) nên trừ trực tiếp.\nBước 2: {factor*x+b} − {factor+b} = {factor*(x-1)} {name}.\nKiểm tra ngược: {factor*(x-1)} + {factor+b} = {factor*x+b} {name} (đúng).','common')
   if d==2:
    amount=factor*x+b
    full,left=divmod(amount,factor)
    extra=f' Còn {left} {name} nên cần thêm một phần.' if left else ' Không còn dư nên không cần thêm phần nào.'
    return Q(f'Chia {amount} {name} thành các phần, mỗi phần tối đa {factor} {name}. Cần ít nhất bao nhiêu phần?',full+bool(left),f'{amount} : {factor} = {full} (dư {left}).{extra} Vậy cần {full+bool(left)} phần.','table')
   return Q(f'Tổng hai đoạn dây dài {2*(10+a)} cm. Đoạn thứ nhất dài hơn đoạn thứ hai {2*a} cm. Tìm độ dài từng đoạn theo cm.',[10+2*a,10],f'Bước 1: Áp dụng bài toán Tổng – Hiệu cho hai đoạn cùng đơn vị.\nBước 2: Đoạn dài = (Tổng + Hiệu) : 2 = ({2*(10+a)} + {2*a}) : 2 = {10+2*a}.\nBước 3: Đoạn ngắn = Đoạn dài − Hiệu = {10+2*a} − {2*a} = 10.\nKiểm tra lại: {10+2*a} + 10 = {2*(10+a)} và {10+2*a} − 10 = {2*a} (đúng).','diagram',['Đoạn dài','Đoạn ngắn'])
  if f=='time':
   hour=p.get('kind')=='hour';mins=0 if hour else 45;add=a if hour else 20+5*j
   if d==1:return Q(f'Buổi học bắt đầu lúc 8 giờ và kết thúc lúc {8+a} giờ cùng ngày. Buổi học kéo dài mấy giờ?',a,f'Từ 8 giờ đến {8+a} giờ cùng ngày là {8+a} − 8 = {a} giờ. Có thể đếm từng giờ từ lúc bắt đầu để kiểm tra.','diagram')
   if d==0:return Q(f'Đồng hồ đang chỉ 8 giờ {mins} phút. Sau {add} {"giờ" if hour else "phút"} nữa, đồng hồ chỉ mấy giờ mấy phút?',[8+add if hour else 8+(mins+add)//60,0 if hour else (mins+add)%60],(f'Thêm {add} giờ vào 8 giờ được {8+add} giờ. Số phút không đổi nên điền {8+add} giờ và 0 phút.' if hour else f'Cộng số phút trước, được 45 + {add} = {45+add} phút. Đổi 60 phút thành 1 giờ, còn {45+add-60} phút. Vậy đồng hồ chỉ 9 giờ {45+add-60} phút.'),'diagram',['Giờ','Phút'])
   if d==2:return Q(f'An bắt đầu đọc sách lúc 9 giờ. An đọc {10+a} phút rồi vẽ tranh thêm {15+b} phút. Khi An vẽ xong thì đã qua bao nhiêu phút kể từ 9 giờ?',25+a+b,f'Tính thời gian An làm cả hai việc. An đọc {10+a} phút rồi vẽ {15+b} phút nên đã qua {10+a} + {15+b} = {25+a+b} phút. 9 giờ chỉ là lúc bắt đầu.','diagram')
   return Q(f'Ngày 1, An tưới cây lần đầu. Cứ sau {a} ngày, An lại tưới một lần. Từ ngày 1 đến hết ngày {1+5*a}, An tưới cây mấy lần? Tính cả lần đầu.',6,'An tưới cây vào các ngày ' + ', '.join(str(1+t*a) for t in range(6)) + '. Có 5 khoảng chờ giữa các lần tưới. Tính cả lần đầu thì có 6 lần tưới.','pattern')
  if f=='unitary':
   if d<2:return Q(f'Mua {a} quyển vở hết {7000*a} đồng. Với cùng giá bán, mua {b+2} quyển vở hết bao nhiêu đồng?',7000*(b+2),f'Một quyển vở giá {7000*a} : {a} = 7000 đồng. Mua {b+2} quyển như thế hết 7000 × {b+2} = {7000*(b+2)} đồng.','unit')
   if d==2:return Q(f'An mua {a} quyển vở cùng giá và 1 chiếc bút, hết {7000*a+5000} đồng. Chiếc bút giá 5000 đồng. Mỗi quyển vở giá bao nhiêu đồng?',7000,f'Bớt tiền bút, ta được số tiền mua vở là {7000*a+5000} − 5000 = {7000*a} đồng. Mỗi quyển giá {7000*a} : {a} = 7000 đồng.','reverse')
  if f=='money' or f=='unitary':
   n=8+j
   if d==1:return Q(f'Bình có {20000+10000*a} đồng. Bình mua {a} quyển vở, mỗi quyển 10000 đồng, và một chiếc bút giá 5000 đồng. Bình còn bao nhiêu đồng?',15000,f'Tiền vở là {a} × 10000 = {a*10000} đồng. Cộng tiền bút được {a*10000+5000} đồng. Bình còn {20000+a*10000} − {a*10000+5000} = 15000 đồng.','diagram')
   if d==0:return Q(f'An có {20000+10000*a} đồng. An mua {a} món đồ, mỗi món giá 10000 đồng. An còn bao nhiêu đồng?',20000,f'An đã trả {a} × 10000 = {a*10000} đồng. Số tiền còn lại là {20000+a*10000} − {a*10000} = 20000 đồng.','diagram')
   cost=min(18000*x+7000*y for x in range(n+1) for y in range(n+1) if 3*x+y==n)
   return Q(f'Một gói 3 chiếc bút giá 18000 đồng. Mua lẻ mỗi chiếc giá 7000 đồng. Muốn mua đúng {n} chiếc bút thì phải trả ít nhất bao nhiêu đồng?',cost,f'Mua lẻ 3 chiếc hết 3 × 7000 = 21000 đồng, đắt hơn 1 gói 3000 đồng. Mua được càng nhiều gói càng tốt. Với {n} chiếc, mua {n//3} gói và {n%3} chiếc lẻ hết {n//3} × 18000 + {n%3} × 7000 = {cost} đồng.','table')
  if d==0:return Q(f'Một xe chạy đều với vận tốc {a*10} km/h trong {b} giờ. Xe đi được bao nhiêu ki-lô-mét?',a*10*b,f'Bước 1: Kiểm tra đơn vị: vận tốc tính theo km/h, thời gian tính theo giờ (đã đồng bộ).\nBước 2: Áp dụng công thức s = v × t = {a*10} × {b} = {a*10*b} (km).\nĐáp số: {a*10*b} km.','diagram',formula=f'{a*10}*{b}')
  if d==1:return Q(f'Một xe chạy đều với vận tốc {a*20} km/h trong 30 phút. Xe đi được bao nhiêu ki-lô-mét?',a*10,f'Bước 1: Đổi thời gian sang giờ để khớp với đơn vị km/h: 30 phút = 30/60 giờ = 1/2 giờ = 0,5 giờ.\nBước 2: Quãng đường s = v × t = {a*20} × 0,5 = {a*10} (km).\nĐáp số: {a*10} km.','common')
  if d==2:return Q(f'Đi {30*a} km trong {a} giờ chạy xe. Ngoài thời gian chạy, xe nghỉ thêm 30 phút. Vận tốc khi đang đi là bao nhiêu km/h?',30,f'Bước 1: Phân biệt thời gian chạy thực tế ({a} giờ) với thời gian nghỉ (30 phút). Khi tính vận tốc lúc đang đi, KHÔNG cộng giờ nghỉ.\nBước 2: Áp dụng v = s : t = {30*a} : {a} = 30 (km/h).\nĐáp số: 30 km/h.','diagram')
  return Q(f'Hai xe xuất phát cùng lúc, đi về phía nhau từ A và B. Quãng đường AB dài {30*(a+b)} km. Xe từ A chạy {30*a} km/h. Xe từ B chạy {30*b} km/h. Sau mấy giờ gặp nhau?',1,f'Bước 1: Hai xe đi ngược chiều gặp nhau nên mỗi giờ khoảng cách giảm một lượng bằng tổng hai vận tốc: {30*a} + {30*b} = {30*(a+b)} (km/h).\nBước 2: Thời gian để gặp nhau: t = s : (v₁ + v₂) = {30*(a+b)} : {30*(a+b)} = 1 (giờ).\nĐáp số: 1 giờ.','diagram')
 if f in ['fraction','decimal','percent','ratio','proportion']:
  if f=='fraction':
   op=p.get('op','add');x=F(-a if op=='signed' else a,6);y=F(1,3)
   if op=='part':
    if d<2:return Q(f'Hộp có {a*(b+3)} viên bi. Lấy ra 1/{a} số bi trong hộp thì được bao nhiêu viên?',b+3,f'Bước 1: 1/{a} nghĩa là chia tổng thành {a} phần bằng nhau rồi lấy 1 phần.\nBước 2: {a*(b+3)} : {a} = {b+3} (viên).\nĐáp số: {b+3} viên.','diagram')
    return Q(f'An lấy 1/{a} số bi trong hộp thì được {b+3} viên. Lúc đầu hộp có bao nhiêu viên bi?',a*(b+3),f'Bước 1: Biết 1 phần trong {a} phần bằng nhau là {b+3} viên.\nBước 2: Tổng số viên = {b+3} × {a} = {a*(b+3)} (viên).\nĐáp số: {a*(b+3)} viên.','reverse')
   if d==0:
    num=x.numerator*(6//x.denominator)+y.numerator*(6//y.denominator)
    if x.denominator==y.denominator:
     sol=f'Bước 1: Hai phân số có cùng mẫu số {x.denominator}, ta giữ nguyên mẫu và cộng tử số: {x.numerator} + {y.numerator} = {x.numerator+y.numerator}.\nBước 2: Kết quả là {x.numerator+y.numerator}/{x.denominator}'+(f', rút gọn thành {x+y}.' if (x+y).denominator!=x.denominator else '.')+f'\nĐáp số: {x+y}.'
    else:
     sol=f'Bước 1: Tìm mẫu số chung nhỏ nhất của {x.denominator} và {y.denominator} là 6.\nBước 2: Quy đồng: {x} = {x.numerator*(6//x.denominator)}/6 và {y} = {y.numerator*(6//y.denominator)}/6.\nBước 3: Cộng tử số, giữ nguyên mẫu: ({x.numerator*(6//x.denominator)} + {y.numerator*(6//y.denominator)})/6 = {num}/6'+(f' = {x+y}.' if (x+y).denominator!=6 else '.')+f'\nĐáp số: {x+y}.'
    return Q(f'Tính {x} + {y}.',x+y,sol,'common',formula=f'{x}+{y}')
   if d==1:
    sol=f'Bước 1: Quy đồng về mẫu số chung 6: {x} = {x.numerator*(6//x.denominator)}/6.\nBước 2: Cộng hai phân số cùng mẫu: {x.numerator*(6//x.denominator)}/6 + 1/6 = {x.numerator*(6//x.denominator)+1}/6'+(f', rút gọn thành {x+F(1,6)}.' if (x+F(1,6)).denominator!=6 else '.')+f'\nĐáp số: {x+F(1,6)}.'
    if op=='signed':
     return Q(f'Mực nước thay đổi {x} m trong giờ đầu rồi tăng 1/6 m trong giờ tiếp theo. So với lúc đầu, mực nước thay đổi bao nhiêu mét? Nếu mực nước giảm, ghi số âm.',x+F(1,6),sol,'common')
    return Q(f'Lần đầu, An dùng {x} lít nước. Lần thứ hai, An dùng 1/6 lít nước. Cả hai lần An dùng bao nhiêu lít nước?',x+F(1,6),sol,'common')
   if d==2:
    rhs=2*(x+F(1,3));half=x+F(1,3)
    return Q(f'Một số cộng 1/3 rồi nhân 2 được {rhs}. Tìm số đó.',x,f'Bước 1: Dùng cách đi ngược từ kết quả cuối ({rhs}): phép làm sau cùng là “nhân 2”, nên ta chia 2 trước: {rhs} : 2 = {half}.\nBước 2: Phép trước đó là “cộng 1/3”, nên ta trừ 1/3: {half} − 1/3 = {x}.\nKiểm tra ngược: ({x} + 1/3) × 2 = {half} × 2 = {rhs} (đúng).\nĐáp số: {x}.','reverse')
   den=12+4*j;target_num=3*den//4;pairs=[(u,w) for u in range(1,den) for w in range(u+1,den) if F(u+w,den)==F(3,4)]
   pair_str=', '.join(f'({u}, {w})' for u,w in pairs)
   return Q(f'Hai phân số dương cùng mẫu {den}, tử thứ nhất bé hơn tử thứ hai, tổng bằng 3/4. Có bao nhiêu cặp tử?',len(pairs),f'Bước 1: Đưa 3/4 về cùng mẫu {den}: 3/4 = {target_num}/{den}, nên tổng hai tử số bằng {target_num}.\nBước 2: Vì tử thứ nhất bé hơn tử thứ hai và cả hai đều dương, liệt kê theo tử nhỏ tăng dần: {pair_str}.\nBước 3: Đếm được {len(pairs)} cặp thỏa mãn (không đảo ngược thứ tự vì đề yêu cầu tử thứ nhất bé hơn tử thứ hai).\nĐáp số: {len(pairs)} cặp.','table')
  if f=='decimal':
   op=p.get('op');x=F(125+10*j,100)
   def decimal(number):
    return format(float(number), '.5f').rstrip('0').rstrip('.').replace('.',',')
   if op=='multiply' and d==1:
    size=F(25+25*j,100)
    return Q(f'Bình có {decimal(size*(4+v))} lít sữa. Mỗi cốc đầy chứa {decimal(size)} lít. Bình rót đầy được mấy cốc?',4+v,f'Bước 1: Để chia cho số thập phân không nhầm dấu phẩy, đổi cả hai lượng sang mi-li-lít (nhân 1 000): {decimal(size*(4+v))} lít = {int(size*(4+v)*1000)} ml và {decimal(size)} lít = {int(size*1000)} ml.\nBước 2: Chia hai số tự nhiên: {int(size*(4+v)*1000)} : {int(size*1000)} = {4+v} (cốc).\nKiểm tra lại: {4+v} × {decimal(size)} = {decimal(size*(4+v))} lít (đúng).\nĐáp số: {4+v} cốc.','unit')
   if op=='place' and d==0:
    num=125+10*j
    return Q(f'Viết {num}/100 dưới dạng số thập phân.',x,f'Bước 1: Mẫu số là 100 (có 2 chữ số 0), nên phần thập phân có đúng 2 chữ số.\nBước 2: Đếm từ phải sang trái 2 chữ số trên tử số {num} rồi đặt dấu phẩy: {num}/100 = {decimal(x)}.\nĐáp số: {decimal(x)}.','place')
   if op=='round' and d==0:
    raw_val=decimal(F(4375+100*j,1000));rounded=decimal(F(438+10*j,100))
    return Q(f'Làm tròn số {raw_val} đến hàng phần trăm (giữ hai chữ số sau dấu phẩy).',rounded.replace(',','.'),f'Bước 1: Hai chữ số phần thập phân là đến hàng phần trăm (chữ số 7 ở {raw_val}).\nBước 2: Nhìn chữ số ngay bên phải hàng phần trăm là 5 (≥ 5), nên cộng thêm 1 vào chữ số hàng phần trăm và bỏ phần sau.\nBước 3: Kết quả làm tròn là {rounded}.\nĐáp số: {rounded}.','place')
   if d==0:
    if op=='multiply':
     ans=x*F(2,5);int_x=int(x*100)
     return Q(f'Tính {decimal(x)} × 0,4.',ans,f'Bước 1: Nhân như hai số tự nhiên (tạm bỏ dấu phẩy): {int_x} × 4 = {int_x*4}.\nBước 2: Đếm tổng số chữ số ở phần thập phân của cả hai thừa số: {decimal(x)} có 2 chữ số, 0,4 có 1 chữ số → tổng cộng 3 chữ số.\nBước 3: Tách ở tích {int_x*4} từ phải sang trái 3 chữ số được {decimal(ans)}.\nĐáp số: {decimal(ans)}.','common')
    ans=x+F(2,5)
    return Q(f'Tính {decimal(x)} + 0,4.',ans,f'Bước 1: Đặt tính thẳng cột dấu phẩy, viết 0,4 = 0,40 để cùng có 2 chữ số phần thập phân với {decimal(x)}.\nBước 2: Cộng từng hàng từ phải sang trái: {decimal(x)} + 0,40 = {decimal(ans)}.\nĐáp số: {decimal(ans)}.','common')
   if d==1:return Q(f'Mỗi quyển vở giá {decimal(x)} nghìn đồng. Mua 4 quyển vở cùng loại hết bao nhiêu nghìn đồng?',decimal(4*x),f'Bước 1: Mỗi món có giá {decimal(x)} nghìn đồng, mua 4 món nên thực hiện phép nhân {decimal(x)} × 4.\nBước 2: Nhân {int(x*100)} × 4 = {int(x*400)}, tách 2 chữ số phần thập phân được {decimal(4*x)} (nghìn đồng).\nĐáp số: {decimal(4*x)} nghìn đồng.','unit')
   if d==2:
    rhs=x+F(6,5)
    return Q(f'Một số nhân với 0,5 rồi cộng thêm 1,2 thì được {decimal(rhs)}. Tìm số ban đầu.',2*x,f'Bước 1: Đi ngược từ kết quả cuối ({decimal(rhs)}): phép làm sau cùng là cộng 1,2, nên trừ 1,2 trước: {decimal(rhs)} − 1,2 = {decimal(x)}.\nBước 2: Phép trước đó là nhân 0,5, nên chia cho 0,5 (chia cho 0,5 bằng nhân 2): {decimal(x)} : 0,5 = {decimal(2*x)}.\nKiểm tra ngược: {decimal(2*x)} × 0,5 + 1,2 = {decimal(x)} + 1,2 = {decimal(rhs)} (đúng).\nĐáp số: {decimal(2*x)}.','reverse')
   lo=decimal(F(12+j,10));hi=decimal(F(13+j,10))
   return Q(f'Số thập phân có đúng hai chữ số sau dấu phẩy, nằm hẳn giữa {lo} và {hi}. Có bao nhiêu giá trị?',9,f'Bước 1: Thêm chữ số 0 vào tận cùng để đưa hai mốc về hàng phần trăm: {lo} = {lo}0 và {hi} = {hi}0.\nBước 2: Các số có hai chữ số phần thập phân nằm hẳn giữa hai mốc (không lấy hai đầu) là: {lo}1, {lo}2, {lo}3, {lo}4, {lo}5, {lo}6, {lo}7, {lo}8, {lo}9.\nBước 3: Đếm được đúng 9 giá trị.\nĐáp số: 9 giá trị.','table')
  if f=='percent':
   total=200+40*j;pc=20+5*j
   if d==0:
    ans=F(total*pc,100)
    return Q(f'Tìm {pc}% của {total}.',ans,f'Bước 1: Muốn tìm {pc}% của {total}, ta lấy {total} nhân {pc} rồi chia cho 100.\nBước 2: {total} × {pc} : 100 = {total*pc} : 100 = {ans}.\nĐáp số: {ans}.','common',formula=f'{total}*{pc}/100')
   if d==1:
    remain=100-pc;ans=F(total*remain,100)
    return Q(f'Một chiếc áo giá {total} nghìn đồng, được giảm {pc}%. Sau khi giảm, chiếc áo giá bao nhiêu nghìn đồng?',ans,f'Bước 1: Coi giá cũ là 100%. Sau khi giảm {pc}%, giá mới chiếm: 100% − {pc}% = {remain}% giá cũ.\nBước 2: Giá mới là: {total} × {remain} : 100 = {ans} (nghìn đồng).\n(Cách 2: Tiền giảm là {total} × {pc} : 100 = {F(total*pc,100)} nghìn; giá mới = {total} − {F(total*pc,100)} = {ans} nghìn.)\nĐáp số: {ans} nghìn đồng.','common')
   if d==2:
    ans=F(total*5,4)
    return Q(f'Sau khi giảm 20%, một chiếc áo còn giá {total} nghìn đồng. Giá cũ của chiếc áo là bao nhiêu nghìn đồng?',ans,f'Bước 1: Giá cũ là 100%. Giảm 20% thì giá mới ({total} nghìn) ứng với 100% − 20% = 80% giá cũ.\nBước 2: Tìm toàn thể (giá cũ) bằng phép chia cho tỉ lệ tương ứng: {total} : 80 × 100 = {ans} (nghìn đồng).\nKiểm tra ngược: Giảm 20% của {ans} nghìn còn {ans} × 0,8 = {total} nghìn (đúng).\nĐáp số: {ans} nghìn đồng.','reverse')
   after_up=F(total*6,5);final=F(total*24,25)
   return Q(f'Món hàng có giá {total} nghìn đồng. Cửa hàng tăng 20% rồi giảm 20% trên giá vừa tăng. Cuối cùng món hàng giá bao nhiêu nghìn đồng?',final,f'Bước 1: Sau khi tăng 20%, giá mới bằng 120% giá đầu: {total} × 1,2 = {after_up}.\nBước 2: Giảm 20% trên giá VỪA TĂNG ({after_up}), tức còn 80% của {after_up}: {after_up} × 0,8 = {final}.\nLưu ý: Tăng 20% rồi giảm 20% không quay về {total} vì hai lần tính trên hai mốc gốc khác nhau.\nĐáp số: {final}.','diagram')
  if f=='ratio':
   parts=(2,3+j);value=8+j;total=sum(parts)*value
   if d<2:return Q(f'Tổng của hai số là {total}. Tỉ số của số thứ nhất và số thứ hai là {parts[0]} : {parts[1]}. Tìm hai số theo thứ tự đó.',[parts[0]*value,parts[1]*value],f'Bước 1: Tổng số phần bằng nhau: {parts[0]} + {parts[1]} = {sum(parts)} (phần).\nBước 2: Giá trị một phần: {total} : {sum(parts)} = {value}.\nBước 3: Lượng thứ nhất = {value} × {parts[0]} = {parts[0]*value}; Lượng thứ hai = {value} × {parts[1]} = {parts[1]*value}.\nKiểm tra: {parts[0]*value} + {parts[1]*value} = {total} (đúng).\nĐáp số: {parts[0]*value} và {parts[1]*value}.','diagram',['Lượng 1','Lượng 2'])
   if d==2:
    diff_parts=1+j;diff_val=diff_parts*value
    return Q(f'Tỉ số của hai số là 2 : {3+j}. Hiệu của số lớn và số bé là {diff_val}. Tìm số bé.',2*value,f'Bước 1: Hiệu số phần bằng nhau: {3+j} − 2 = {diff_parts} (phần).\nBước 2: Giá trị một phần: {diff_val} : {diff_parts} = {value}.\nBước 3: Lượng bé ứng với 2 phần: {value} × 2 = {2*value}.\nKiểm tra: Lượng lớn = {value} × {3+j} = {(3+j)*value}; hiệu = {(3+j)*value} − {2*value} = {diff_val} (đúng).\nĐáp số: {2*value}.','diagram')
   vals=[(u,w) for u in range(1,61) for w in range(1,61) if F(u,w)==F(2,3+j) and u+w<40]
   list_str=', '.join(f'({u}, {w})' for u,w in vals)
   return Q(f'Hai số nguyên dương có tỉ số 2:{3+j}, tổng nhỏ hơn 40. Có bao nhiêu cặp?',len(vals),f'Bước 1: Rút gọn tỉ số 2:{3+j} về tối giản là {vals[0][0]}:{vals[0][1]} (tổng tối thiểu là {vals[0][0]+vals[0][1]}).\nBước 2: Nhân cả hai số lần lượt với k = 1, 2, 3, … sao cho tổng nhỏ hơn 40, ta được các cặp: {list_str}.\nBước 3: Đếm được tất cả {len(vals)} cặp.\nĐáp số: {len(vals)} cặp.','table')
  if d<2:return Q(f'{a} người cùng năng suất làm xong việc trong {b*2} ngày. {a*2} người cùng năng suất cần bao nhiêu ngày?',b,f'Cùng làm một khối lượng việc, số người tăng từ {a} lên {2*a}, tức gấp đôi. Mỗi người làm ít đi một nửa nên thời gian cần là {2*b} : 2 = {b} ngày.','unit')
  if d==2:return Q(f'Hai đại lượng x và y tỉ lệ thuận. Khi x = {b} thì y = {a}. Tính y khi x = {b*3}.',3*a,f'Từ {b} lên {3*b} là gấp 3 lần. Vì x và y tỉ lệ thuận, y cũng gấp 3 lần, tức là {a} × 3 = {3*a}.','unit')
  return Q(f'Có bao nhiêu cặp số nguyên dương (x, y) thỏa mãn xy = {a*b*6} và x < y?',sum(1 for x in range(1,a*b*6+1) if (a*b*6)%x==0 and x<(a*b*6)//x),f'Xét từng ước dương x nhỏ hơn √{6*a*b}, rồi lấy y = {6*a*b} : x. Điều kiện này giữ đúng x < y. Các cặp là ' + ', '.join(f'({i}, {6*a*b//i})' for i in range(1,math.isqrt(6*a*b)+1) if 6*a*b%i==0 and i*i<6*a*b) + '.','table')
 if f in ['rectangle','triangle','trapezoid','circle','box','pyramid','solid']:
  l=8+2*j;w=4+j;h=3+j
  if f=='rectangle':
   kind=p.get('kind')
   if kind=='rhombus':return Q(f'Hai đường chéo của một hình thoi dài {l} cm và {w} cm. Tính diện tích hình thoi theo cm².',F(l*w,2),f'Bước 1: Hai đường chéo hình thoi vuông góc nên diện tích bằng nửa tích hai đường chéo: S = (d₁ × d₂) : 2.\nBước 2: S = ({l} × {w}) : 2 = {F(l*w,2)} (cm²).\nĐáp số: {F(l*w,2)} cm².','measure',formula=f'{l}*{w}/2')
   if d==0:
    if kind=='perimeter':
     return Q(f'Hình chữ nhật dài {l} cm và rộng {w} cm. Chu vi hình chữ nhật bằng bao nhiêu xăng-ti-mét?',2*(l+w),f'Bước 1: Chu vi hình chữ nhật = (dài + rộng) × 2.\nBước 2: P = ({l} + {w}) × 2 = {l+w} × 2 = {2*(l+w)} (cm).\nĐáp số: {2*(l+w)} cm.','measure')
    return Q(f'Hình chữ nhật dài {l} cm và rộng {w} cm. Diện tích hình chữ nhật bằng bao nhiêu cm²?',l*w,f'Bước 1: Hai kích thước cùng đơn vị cm; diện tích hình chữ nhật = dài × rộng.\nBước 2: S = {l} × {w} = {l*w} (cm²).\nĐáp số: {l*w} cm².','measure')
   if d==1:return Q(f'Một sân hình chữ nhật dài {l} m, rộng {w} m. Người ta dành một góc hình chữ nhật 2 m × 3 m để trồng hoa. Phần sân còn lại rộng bao nhiêu mét vuông?',l*w-6,f'Bước 1: Diện tích sân ban đầu (hình lớn): {l} × {w} = {l*w} (m²).\nBước 2: Diện tích phần khuyết góc: 2 × 3 = 6 (m²).\nBước 3: Diện tích còn lại: {l*w} − 6 = {l*w-6} (m²).\nĐáp số: {l*w-6} m².','measure')
   if d==2:return Q(f'Hình chữ nhật chu vi {2*(l+w)} cm, chiều dài hơn chiều rộng {l-w} cm. Tìm diện tích (cm²).',l*w,f'Bước 1: Nửa chu vi (tổng chiều dài và chiều rộng): {2*(l+w)} : 2 = {l+w} (cm).\nBước 2: Áp dụng bài toán Tổng – Hiệu: chiều dài = ({l+w} + {l-w}) : 2 = {l} (cm); chiều rộng = {l} − {l-w} = {w} (cm).\nBước 3: Diện tích = {l} × {w} = {l*w} (cm²).\nĐáp số: {l*w} cm².','diagram')
   total=l+w;opts=[(x,total-x) for x in range(1,total) if x<total-x];best=max(x*y for x,y in opts);best_pair=max(opts,key=lambda pair:pair[0]*pair[1])
   return Q(f'Hình chữ nhật có các cạnh nguyên dương, dài hơn rộng, nửa chu vi (tổng chiều dài và chiều rộng) bằng {total}. Diện tích lớn nhất là bao nhiêu?',best,f'Bước 1: Liệt kê các cặp (rộng, dài) nguyên dương có tổng bằng {total} và rộng < dài: ' + ', '.join(f'({x} × {y} = {x*y})' for x,y in opts) + f'.\nBước 2: Hai cạnh càng gần nhau (nhưng không bằng nhau vì dài > rộng) thì tích càng lớn → chọn rộng = {best_pair[0]}, dài = {best_pair[1]}.\nBước 3: Diện tích lớn nhất = {best_pair[0]} × {best_pair[1]} = {best}.\nĐáp số: {best}.','table')
  if f=='triangle':
   mode=p.get('mode')
   if mode=='angles':
    if d==1:return Q(f'Hai góc trong không kề với một góc ngoài của tam giác lần lượt bằng {40+5*j}° và {60+5*j}°. Tính số đo góc ngoài đó.',100+10*j,f'Góc ngoài bằng tổng hai góc trong không kề với nó. Cộng hai số đo đã cho, ta được {40+5*j}° + {60+5*j}° = {100+10*j}°.','measure')
    if d==0:return Q(f'Một tam giác có hai góc bằng {40+5*j}° và {60+5*j}°. Góc thứ ba bằng bao nhiêu độ?',80-10*j,f'Ba góc của một tam giác có tổng 180°. Hai góc đã biết có tổng {40+5*j}° + {60+5*j}° = {100+10*j}°. Góc còn lại là 180° − {100+10*j}° = {80-10*j}°.','measure')
    return Q('Hai tam giác có hai cạnh tương ứng bằng nhau và góc xen giữa bằng nhau. Có đủ kết luận bằng nhau không?','có','Có. Góc đã cho nằm giữa hai cạnh đang xét ở mỗi tam giác. Vì vậy có thể dùng trường hợp bằng nhau cạnh – góc – cạnh.','measure')
   if mode=='isosceles':return Q(f'Một tam giác cân có góc ở đỉnh bằng {40+10*j}°. Mỗi góc ở đáy bằng bao nhiêu độ?',70-5*j,f'Hai góc ở đáy có tổng 180° − {40+10*j}° = {140-10*j}°. Vì tam giác cân nên hai góc này bằng nhau. Mỗi góc bằng {140-10*j}° : 2 = {70-5*j}°.','measure')
   if mode=='inequality':return Q(f'Một tam giác có ba cạnh dài 3, {4+j} và x đơn vị. Có bao nhiêu giá trị nguyên dương của x để ba cạnh này tạo thành tam giác?',sum(1 for x in range(1,20) if abs(3-(4+j))<x<7+j),f'Cạnh thứ ba phải lớn hơn hiệu và nhỏ hơn tổng hai cạnh kia, nên {1+j} < x < {7+j}. Từ {2+j} đến {6+j} có đúng 5 số nguyên. Hai đầu bị loại vì khi đó ba đỉnh thẳng hàng.','table')
   if d==1:return Q(f'Tam giác đáy {l} cm, cao {h} cm. Tăng gấp đôi đáy, giữ nguyên chiều cao, diện tích mới bằng bao nhiêu cm²?',l*h,f'Bước 1: Đáy mới sau khi tăng gấp đôi là: {l} × 2 = {2*l} (cm).\nBước 2: Áp dụng công thức S = (đáy × cao) : 2 = ({2*l} × {h}) : 2 = {l*h} (cm²).\n(Mẹo nhanh: Diện tích ban đầu là {F(l*h,2)} cm²; giữ chiều cao, đáy gấp 2 lần thì diện tích cũng gấp 2 lần = {l*h} cm².)\nĐáp số: {l*h} cm².','measure')
   if d==0:return Q(f'Một tam giác có đáy dài {l} cm và chiều cao tương ứng {h} cm. Tính diện tích tam giác theo cm².',F(l*h,2),f'Bước 1: Ghép hai tam giác bằng nhau tạo thành hình bình hành diện tích đáy × cao, nên diện tích 1 tam giác bằng một nửa: S = (đáy × cao) : 2.\nBước 2: Thay số: S = ({l} × {h}) : 2 = {l*h} : 2 = {F(l*h,2)} (cm²).\nĐáp số: {F(l*h,2)} cm².','measure',formula=f'{l}*{h}/2')
   if d==2:return Q(f'Tam giác có diện tích {l*h} cm² và đáy dài {l} cm. Chiều cao ứng với đáy đó bằng bao nhiêu cm?',2*h,f'Bước 1: Từ công thức S = (đáy × cao) : 2, suy ngược lại: cao = (2 × S) : đáy.\nBước 2: Thay số: cao = (2 × {l*h}) : {l} = {2*l*h} : {l} = {2*h} (cm).\nKiểm tra ngược: ({l} × {2*h}) : 2 = {l*h} cm² (đúng).\nĐáp số: {2*h} cm.','measure')
   return Q(f'Hai tam giác cùng đáy, cao lần lượt {h} cm và {h+2} cm. Tổng diện tích {l*(h+1)} cm². Đáy chung dài bao nhiêu cm?',l,f'Bước 1: Đặt đáy chung là a. Tổng diện tích hai tam giác: (a × {h}) : 2 + (a × {h+2}) : 2 = a × ({h} + {h+2}) : 2 = a × {h+1}.\nBước 2: Suy ra đáy chung a = {l*(h+1)} : {h+1} = {l} (cm).\nKiểm tra ngược: ({l}×{h})/2 + ({l}×{h+2})/2 = {F(l*h,2)} + {F(l*(h+2),2)} = {l*(h+1)} cm² (đúng).\nĐáp số: {l} cm.','diagram')
  if f=='trapezoid':
   s_trap=F((l+w)*h,2)
   if d==1:return Q(f'Mảnh hình thang có hai đáy {l} m và {w} m, chiều cao {h} m, bớt đi một ô vuông 1 m² nằm bên trong. Diện tích phần còn lại là bao nhiêu m²?',s_trap-1,f'Bước 1: Tính diện tích cả hình thang: S = ({l} + {w}) × {h} : 2 = {l+w} × {h} : 2 = {s_trap} (m²).\nBước 2: Trừ phần ô vuông 1 m² nằm bên trong: {s_trap} − 1 = {s_trap-1} (m²).\nĐáp số: {s_trap-1} m².','measure')
   if d==0:return Q(f'Một hình thang có hai đáy dài {l} m và {w} m. Chiều cao hình thang là {h} m. Tính diện tích theo m².',s_trap,f'Bước 1: Áp dụng công thức diện tích hình thang: S = (đáy lớn + đáy bé) × chiều cao : 2.\nBước 2: Tổng hai đáy = {l} + {w} = {l+w} (m).\nBước 3: S = {l+w} × {h} : 2 = {s_trap} (m²).\nĐáp số: {s_trap} m².','measure',formula=f'({l}+{w})*{h}/2')
   return Q(f'Hình thang có diện tích {(l+w)*h} m², chiều cao {2*h} m, đáy bé {w} m. Đáy lớn dài bao nhiêu m?',l,f'Bước 1: Từ S = (đáy lớn + đáy bé) × cao : 2, tìm tổng hai đáy trước: Tổng hai đáy = (2 × S) : cao = (2 × {(l+w)*h}) : {2*h} = {l+w} (m).\nBước 2: Đáy lớn = Tổng hai đáy − đáy bé = {l+w} − {w} = {l} (m).\nKiểm tra ngược: ({l} + {w}) × {2*h} : 2 = {(l+w)*h} m² (đúng).\nĐáp số: {l} m.','reverse')
  if f=='circle':
   r=a+1;pi=F(157,50)
   def dstr(val): return format(float(val), '.4f').rstrip('0').rstrip('.').replace('.',',')
   if d==0:return Q(f'Một hình tròn có bán kính {r} cm. Lấy π = 3,14. Tính chu vi hình tròn theo cm.',2*pi*r,f'Bước 1: Công thức chu vi hình tròn khi biết bán kính r: C = 2 × r × 3,14.\nBước 2: Thay r = {r} cm: C = 2 × {r} × 3,14 = {2*r} × 3,14 = {dstr(2*pi*r)} (cm).\nĐáp số: {dstr(2*pi*r)} cm.','measure')
   if d==1:return Q(f'Một hình tròn có bán kính {r} cm. Lấy π = 3,14. Tính diện tích hình tròn theo cm².',pi*r*r,f'Bước 1: Công thức diện tích hình tròn: S = r × r × 3,14.\nBước 2: Thay r = {r} cm: S = {r} × {r} × 3,14 = {r*r} × 3,14 = {dstr(pi*r*r)} (cm²).\nĐáp số: {dstr(pi*r*r)} cm².','measure')
   if d==2:return Q(f'Hình tròn có chu vi {dstr(2*pi*r)} cm (tức {2*pi*r} cm), lấy π = 3,14. Tính bán kính (cm).',r,f'Bước 1: Từ công thức C = 2 × r × 3,14, suy ngược bán kính: r = C : (2 × 3,14) = C : 6,28.\nBước 2: Thay số: r = {dstr(2*pi*r)} : 6,28 = {r} (cm).\nKiểm tra ngược: 2 × {r} × 3,14 = {dstr(2*pi*r)} cm (đúng).\nĐáp số: {r} cm.','reverse')
   R=r+2;s_out=pi*R*R;s_in=pi*r*r;s_ring=s_out-s_in
   return Q(f'Hình vành khăn có bán kính ngoài {R} cm, bán kính trong {r} cm, lấy π = 3,14. Tính diện tích phần vành (cm²).',s_ring,f'Bước 1: Diện tích hình tròn ngoài (R = {R} cm): {R} × {R} × 3,14 = {dstr(s_out)} (cm²).\nBước 2: Diện tích hình tròn trong (r = {r} cm): {r} × {r} × 3,14 = {dstr(s_in)} (cm²).\nBước 3: Diện tích phần vành khăn = S ngoài − S trong = {dstr(s_out)} − {dstr(s_in)} = {dstr(s_ring)} (cm²).\nLưu ý: KHÔNG tính ({R} − {r})² × 3,14 vì đó là hình tròn bán kính 2 cm, không phải phần vành khăn.\nĐáp số: {dstr(s_ring)} cm².','measure')
  if f=='box':
   if p.get('prism'):
    return Q(f'Đáy của một lăng trụ đứng là tam giác vuông có hai cạnh góc vuông dài {a} và {b} đơn vị. Chiều cao lăng trụ bằng {h} đơn vị. Tính thể tích lăng trụ.',F(a*b*h,2),f'Diện tích một đáy là {a} × {b} : 2 = {F(a*b,2)}. Nhân diện tích đáy với chiều cao lăng trụ, ta được thể tích {F(a*b,2)} × {h} = {F(a*b*h,2)} đơn vị khối.','measure')
   if d==0:return Q(f'Một hình hộp chữ nhật dài {l} cm, rộng {w} cm và cao {h} cm. Thể tích hình hộp bằng bao nhiêu cm³?',l*w*h,f'Bước 1: Kiểm tra cả ba kích thước đã cùng đơn vị cm.\nBước 2: Công thức thể tích: V = dài × rộng × cao = {l} × {w} × {h} = {l*w*h} (cm³).\nĐáp số: {l*w*h} cm³.','measure',formula=f'{l}*{w}*{h}')
   if d==1:
    sxq=2*(l+w)*h;sday=l*w;stp=sxq+2*sday
    return Q(f'Hình hộp chữ nhật kích thước {l} cm × {w} cm × {h} cm. Tính diện tích toàn phần (cm²).',stp,f'Bước 1: Diện tích xung quanh (4 mặt bên): Sxq = 2 × ({l} + {w}) × {h} = {sxq} (cm²).\nBước 2: Diện tích hai mặt đáy: 2 × ({l} × {w}) = 2 × {sday} = {2*sday} (cm²).\nBước 3: Diện tích toàn phần = Sxq + 2 × Sđáy = {sxq} + {2*sday} = {stp} (cm²).\nĐáp số: {stp} cm².','measure')
   if d==2:return Q(f'Hình hộp chữ nhật có thể tích {l*w*h} cm³, đáy dài {l} cm và rộng {w} cm. Chiều cao là bao nhiêu cm?',h,f'Bước 1: Diện tích mặt đáy: Sđáy = {l} × {w} = {l*w} (cm²).\nBước 2: Từ V = Sđáy × cao, suy ra cao = V : Sđáy = {l*w*h} : {l*w} = {h} (cm).\nKiểm tra ngược: {l} × {w} × {h} = {l*w*h} cm³ (đúng).\nĐáp số: {h} cm.','reverse')
   return Q(f'Một hình hộp chữ nhật không nắp có đáy dài {l} cm, rộng {w} cm và chiều cao {h} cm. Bỏ qua mép dán, cần bao nhiêu cm² vật liệu để làm hộp?',l*w+2*h*(l+w),f'Bước 1: Vì hộp KHÔNG NẮP nên chỉ tính 1 mặt đáy + 4 mặt bên.\nBước 2: Diện tích 1 mặt đáy = {l} × {w} = {l*w} (cm²).\nBước 3: Diện tích 4 mặt bên (diện tích xung quanh) = 2 × ({l} + {w}) × {h} = {2*h*(l+w)} (cm²).\nBước 4: Tổng diện tích vật liệu = {l*w} + {2*h*(l+w)} = {l*w+2*h*(l+w)} (cm²).\nĐáp số: {l*w+2*h*(l+w)} cm².','measure')
  if f=='pyramid':
   if d<2:return Q(f'Hình chóp có đáy là hình vuông cạnh {2*a} cm và chiều cao {3*b} cm. Tính thể tích hình chóp theo cm³.',4*a*a*b,f'Đáy là hình vuông có diện tích {2*a}² = {4*a*a} cm². Thể tích hình chóp bằng một phần ba tích diện tích đáy và chiều cao, tức {4*a*a} × {3*b} : 3 = {4*a*a*b} cm³.','measure',formula=f'({2*a})**2*{3*b}/3')
   return Q(f'Một hình chóp có thể tích {a*a*b} và đáy là hình vuông cạnh {a}. Tính chiều cao của hình chóp.',3*b,f'Đáy hình vuông có diện tích {a}² = {a*a}. Từ V = S × h : 3, suy ra h = 3 × V : S = 3 × {a*a*b} : {a*a} = {3*b}.','reverse')
  pi=F(157,50);r=a;h=b
  if d==0:return Q(f'Hình trụ có bán kính đáy {r} cm và chiều cao {h} cm. Lấy π = 3,14. Tính thể tích hình trụ theo cm³.',pi*r*r*h,f'Diện tích đáy là π × {r}². Nhân với chiều cao, ta có V = 3,14 × {r*r} × {h} = {pi*r*r*h} cm³.','measure')
  if d==1:return Q(f'Hình nón có bán kính đáy {r} cm và chiều cao {3*h} cm. Lấy π = 3,14. Tính thể tích hình nón theo cm³.',pi*r*r*h,f'Hình nón có thể tích bằng một phần ba hình trụ cùng đáy và chiều cao. Ta có V = 3,14 × {r}² × {3*h} : 3 = {pi*r*r*h} cm³.','measure')
  if d==2:return Q(f'Hình cầu có bán kính {3*r} cm. Lấy π = 3,14. Tính thể tích hình cầu theo cm³.',36*pi*r**3,f'Bán kính bằng {3*r} cm. Thay vào công thức thể tích hình cầu, ta được V = 4 × 3,14 × {3*r}³ : 3 = {36*pi*r**3} cm³.','measure')
  return Q(f'Hình trụ và hình nón có cùng bán kính đáy {r} và cùng chiều cao {h}. Thể tích hình trụ gấp mấy lần thể tích hình nón?',3,f'Gọi S là diện tích đáy chung. Hình trụ có thể tích S × {h}, hình nón có thể tích S × {h} : 3. Chia hai thể tích, ta được 3 lần.','diagram')
 if f in ['data','statistics','chance','probability','conditional']:
  if f=='chance':
   return Q(['Hộp chỉ có bi đỏ. Nếu lấy một viên, việc lấy được bi xanh là chắc chắn, có thể hay không thể?','Hộp có bi đỏ và bi xanh. Lần rút tiếp theo có chắc chắn được bi đỏ không?','Ba lần liền em rút được bi đỏ. Mỗi lần em đều bỏ bi lại hộp và trộn đều. Lần tới có nhất thiết rút được bi xanh không?','Nếu một việc có thể xảy ra, liệu việc đó có chắc chắn xảy ra không?'][d],['không thể','không','không','không'][d],['Trong hộp chỉ có bi đỏ. Dù chọn viên nào, em cũng không thể lấy được bi xanh.', 'Trong hộp có cả bi xanh, nên em có thể rút trúng bi xanh. Lấy được bi đỏ là có thể, chưa chắc chắn.', 'Mỗi lần đều bỏ viên bi lại nên số bi từng màu vẫn như cũ. Em vẫn có thể rút trúng bi đỏ lần nữa.', 'Ví dụ, trong hộp có một viên đỏ và một viên xanh. Em có thể lấy được bi đỏ, nhưng cũng có thể lấy trúng bi xanh.'][d],'data')
  if f=='data':
   vals=[6+2*j,10+2*j,8+2*j];scale=p.get('scale',2)
   if d==0:return Q(f'Mỗi ngôi sao trong bảng thay cho {scale} quyển sách. Có {a+2} ngôi sao. Bảng cho biết có tất cả bao nhiêu quyển sách?',scale*(a+2),f'Bước 1: Chỉ tay vào từng ngôi sao. Mỗi lần, em đếm thêm {scale} quyển sách.\nBước 2: Em đếm được {", ".join(str(scale*n) for n in range(1,a+3))}.\nĐáp số: {scale*(a+2)} quyển sách.','data')
   if d==1:return Q(f'Nhóm A có {vals[0]} đồ vật, nhóm B có {vals[1]} đồ vật, nhóm C có {vals[2]} đồ vật. Cả ba nhóm có bao nhiêu đồ vật?',sum(vals),f'Bước 1: Gộp đồ vật của cả ba nhóm, em cộng ba số trong bảng.\nBước 2: {vals[0]} + {vals[1]} + {vals[2]} = {sum(vals)} (vật).\nĐáp số: {sum(vals)} vật.','data')
   if d==2:return Q(f'Ba nhóm có tổng {sum(vals)} vật, trong đó nhóm 1 có {vals[0]} vật, nhóm 2 có {vals[1]} vật. Hỏi nhóm 3 có bao nhiêu vật?',vals[2],f'Bước 1: Tổng số vật của nhóm 1 và nhóm 2: {vals[0]} + {vals[1]} = {vals[0]+vals[1]} (vật).\nBước 2: Số vật của nhóm 3 = Tổng − hai nhóm đã biết = {sum(vals)} − {vals[0]+vals[1]} = {vals[2]} (vật).\nĐáp số: {vals[2]} vật.','reverse')
   return Q(f'Bảng ghi số vật của ba nhóm A, B, C lần lượt là {vals[0]}, {vals[1]} và {vals[2]}. Chỉ dựa vào bảng, có thể khẳng định mọi nhóm ngoài bảng đều có ít vật hơn nhóm B không? Trả lời có hoặc không.','không',f'Bước 1: B ({vals[1]}) là nhóm lớn nhất trong ba nhóm A, B, C đã ghi trong bảng.\nBước 2: Bảng không có thông tin gì về các nhóm khác ngoài bảng, nên không thể khẳng định chắc chắn về chúng.\nĐáp số: không.','data')
  if f=='statistics':
   if p.get('grouped'):
    centers=[5,15];freq=[2+j,3+j];n=sum(freq);mean=F(sum(x*y for x,y in zip(centers,freq)),n);variance=F(sum(y*(F(x)-mean)**2 for x,y in zip(centers,freq)),n)
    if d<2:return Q(f'Hai nhóm có trung điểm lần lượt là 5 và 15. Tần số tương ứng là {freq[0]} và {freq[1]}. Dùng trung điểm để ước lượng số trung bình của mẫu.',mean,f'Có {freq[0]} + {freq[1]} = {n} giá trị. Dùng trung điểm đại diện cho từng nhóm, ta ước lượng số trung bình bằng (5 × {freq[0]} + 15 × {freq[1]}) : {n} = {mean}.','data')
    if d==2:return Q(f'Hai nhóm có trung điểm 5 và 15 với tần số tương ứng {freq[0]} và {freq[1]}. Dùng trung điểm để tính phương sai. Chia tổng bình phương độ lệch có trọng số cho tổng tần số.',variance,f'Số trung bình theo trung điểm là (5 × {freq[0]} + 15 × {freq[1]}) : {n} = {mean}. Mỗi độ lệch được tính theo số lần xuất hiện của nhóm. Phương sai bằng [{freq[0]} × (5 − {mean})² + {freq[1]} × (15 − {mean})²] : {n} = {variance}.','data')
    return Q('Khi tính trung bình từ bảng số liệu ghép nhóm, ta dùng trung điểm của mỗi nhóm. Kết quả có luôn bằng trung bình của số liệu gốc không?','không','Không. Ví dụ, 2 và 8 đều nằm trong nhóm từ 0 đến dưới 10. Nếu chỉ có một quan sát, dùng trung điểm đều cho 5, còn giá trị thật có thể là 2 hoặc 8.','table')
   vals=[a,a+2,a+4]
   if d==0:return Q(f'Tính số trung bình cộng của mẫu số liệu {vals}.',a+2,f'Cộng ba giá trị rồi chia cho số giá trị, ta được ({a} + {a+2} + {a+4}) : 3 = {3*a+6} : 3 = {a+2}.','data')
   if d==1:return Q(f'Tìm trung vị của mẫu số liệu {[a+4,a,a+2]}.',a+2,f'Sắp xếp từ bé đến lớn, ta được {a}, {a+2}, {a+4}. Có ba số nên trung vị là số đứng giữa, tức {a+2}.','data')
   if d==2:return Q(f'Tính phương sai của mẫu số liệu {vals}. Dùng số phần tử n làm mẫu số.',F(8,3),f'Trung bình là ({a} + {a+2} + {a+4}) : 3 = {a+2}. Các độ lệch lần lượt là −2, 0, 2. Phương sai bằng [(−2)² + 0² + 2²] : 3 = 8/3.','data')
   return Q(f'Cho mẫu số liệu {vals}. Cộng {b} vào từng giá trị. Phương sai mới bằng mấy lần phương sai cũ?',1,f'Trung bình tăng từ {a+2} lên {a+2+b}. Mỗi giá trị cũng tăng đúng {b} nên các độ lệch vẫn là −2, 0, 2. Phương sai giữ nguyên, tức bằng 1 lần phương sai cũ.','data')
  if f=='conditional':
   totalA=60;totalB=40;rateA=F(2+j,100);rateB=F(5+j,100);pa=F(3,5);joint=pa*rateA;prob=joint+F(2,5)*rateB
   if d==1:return Q(f'Hai xưởng A và B sản xuất lần lượt 60% và 40% số sản phẩm. Tỉ lệ lỗi tương ứng là {2+j}% và {5+j}%. Trong 1000 sản phẩm, số sản phẩm lỗi kì vọng là bao nhiêu?',1000*prob,f'Trong 1000 sản phẩm, A sản xuất 600 và B sản xuất 400. Số sản phẩm lỗi dự kiến là 600 × {2+j}% + 400 × {5+j}% = {joint*1000} + {(prob-joint)*1000} = {1000*prob}. Đây là mức dự kiến cho cả lô.','data')
   if d==0:return Q(f'Hai xưởng A và B sản xuất lần lượt 60% và 40% số sản phẩm. Tỉ lệ lỗi tương ứng là {2+j}% và {5+j}%. Tính xác suất một sản phẩm chọn ngẫu nhiên bị lỗi.',prob,f'Một sản phẩm lỗi có thể đến từ A hoặc B. Cộng hai xác suất này, ta có 60% × {2+j}% + 40% × {5+j}% = {joint} + {prob-joint} = {prob}.','data')
   if d==2:return Q(f'Hai xưởng A và B sản xuất lần lượt 60% và 40% số sản phẩm. Tỉ lệ lỗi tương ứng là {2+j}% và {5+j}%. Biết một sản phẩm chọn ngẫu nhiên bị lỗi, tính xác suất nó đến từ A.',joint/prob,f'Trong 1000 sản phẩm, dự kiến có 600 × {2+j}% = {1000*joint} sản phẩm lỗi của A và 400 × {5+j}% = {1000*(prob-joint)} của B. Chỉ xét {1000*prob} sản phẩm lỗi. Xác suất cần tìm là {1000*joint}/{1000*prob} = {joint/prob}.','data')
   return Q('Biết P(A|B) = 1/2. Chỉ với dữ kiện này, có thể kết luận P(B|A) = 1/2 không? Trả lời có hoặc không.','không','Không. Chọn đều một số trong 1, 2, 3, 4. Gọi A là lấy được số 1, B là lấy được số nhỏ hơn 3. Trong B chỉ một nửa kết quả thuộc A, nhưng khi A xảy ra thì B luôn xảy ra.','table')
  mode=p.get('mode');n=10+2*j;win=3+j
  if mode=='empirical':
   if d<2:return Q(f'Trong {n} lần thử có {win} lần thành công. Tính xác suất thực nghiệm của sự kiện thành công.',F(win,n),f'Bước 1: Xác suất thực nghiệm = (Số lần sự kiện xảy ra) / (Tổng số lần thử).\nBước 2: Thay số: {win}/{n}' + (f', rút gọn thành {F(win,n)}.' if F(win,n).denominator!=n else '.') + f'\nĐáp số: {F(win,n)}.','data')
   return Q(f'Trong {n} lần thử, có {win} lần thành công. Kết quả đó có bảo đảm lần thử tiếp theo sẽ thành công không?','không',f'Bước 1: Xác suất thực nghiệm {win}/{n} chỉ mô tả tỉ lệ đã xảy ra trong {n} lần thử vừa qua.\nBước 2: Mỗi lượt thử ngẫu nhiên tiếp theo vẫn có thể thành công hoặc không, dữ liệu cũ không ép kết quả lượt sau.\nĐáp số: không.','data')
  if mode=='independent':
   if d<2:return Q(f'Hai biến cố A và B độc lập. P(A)={F(a,a+3)}, P(B)=1/2. Tính P(A∩B).',F(a,2*(a+3)),f'Vì A và B độc lập, xác suất cả hai cùng xảy ra bằng tích hai xác suất. P(A ∩ B) = {F(a,a+3)} × 1/2 = {F(a,2*(a+3))}.','data')
   if d==2:return Q(f'Cho P(A) = 1/2, P(B) = 1/3 và P(A ∩ B) = 1/6. Tính P(A ∪ B).',F(2,3),'Cộng P(A) và P(B) sẽ tính phần giao hai lần. Trừ đi một lần, ta được P(A ∪ B) = 1/2 + 1/3 − 1/6 = 2/3.','data')
   return Q('Hai biến cố A và B xung khắc và đều có xác suất dương. Chúng có độc lập với nhau không? Trả lời có hoặc không.','không','Không. Hai biến cố xung khắc nên P(A ∩ B) = 0. Nếu độc lập thì xác suất này phải bằng P(A) × P(B), một số dương. Hai giá trị khác nhau.','table')
  if d==0:return Q(f'Có {n} thẻ giống nhau được đánh số từ 1 đến {n}. Rút ngẫu nhiên một thẻ. Tính xác suất rút được thẻ mang số chẵn.',F(1,2),f'Cứ hai số liên tiếp ghép từ 1 và 2 thì có một số chẵn. Từ 1 đến {n} có {n//2} cặp. Mỗi thẻ có cơ hội như nhau nên xác suất là {n//2}/{n} = 1/2.','data')
  if d==1:return Q(f'Hộp có {win} viên bi đỏ và {n-win} viên bi xanh. Lấy ngẫu nhiên một viên. Xác suất lấy được bi đỏ là bao nhiêu?',F(win,n),f'Có {win} + {n-win} = {n} viên, trong đó {win} viên đỏ. Mỗi viên có khả năng được chọn như nhau nên xác suất rút được bi đỏ là {win}/{n} = {F(win,n)}.','data')
  if d==2:return Q(f'Hộp có {win} viên bi đỏ và {n-win} viên bi xanh. Lấy ngẫu nhiên lần lượt hai viên, không bỏ lại. Tính xác suất cả hai viên đều màu đỏ.',F(win*(win-1),n*(n-1)),f'Lần đầu, xác suất lấy bi đỏ là {win}/{n}. Nếu đã lấy 1 bi đỏ và không bỏ lại, hộp còn {win-1} bi đỏ trong {n-1} viên. Xác suất cả hai lần lấy bi đỏ là {win}/{n} × {win-1}/{n-1} = {F(win*(win-1),n*(n-1))}.','data')
  return Q('Tung hai con xúc xắc cân đối một cách độc lập. Xác suất để tổng số chấm bằng 7 là bao nhiêu?',F(1,6),'Có 6 × 6 = 36 cặp kết quả đồng khả năng. Với mỗi số chấm của xúc xắc thứ nhất chỉ có một số bù cho đủ 7 trên xúc xắc thứ hai, từ (1, 6) đến (6, 1). Xác suất là 6/36 = 1/6.','table')
 if f in ['signed','root','gcd','sets']:
  if f=='signed':
   if p.get('mode')=='absolute':
    if d==1:return Q(f'Trên trục số, hai điểm có tọa độ −{a+5} và {b}. Khoảng cách giữa hai điểm bằng bao nhiêu đơn vị?',a+5+b,f'Bước 1: Điểm −{a+5} nằm bên trái gốc 0 và cách 0 một đoạn bằng |−{a+5}| = {a+5} đơn vị.\nBước 2: Điểm {b} nằm bên phải gốc 0 và cách 0 một đoạn bằng {b} đơn vị.\nBước 3: Vì hai điểm nằm ở hai phía của 0 nên khoảng cách giữa chúng bằng tổng hai đoạn: {a+5} + {b} = {a+5+b} (đơn vị).\nĐáp số: {a+5+b}.','diagram')
    if d==0:return Q(f'Tính |−{a+5}|.',a+5,f'Bước 1: Giá trị tuyệt đối của một số là khoảng cách từ điểm biểu diễn số đó đến gốc 0 trên trục số (luôn không âm).\nBước 2: Điểm −{a+5} cách gốc 0 đúng {a+5} đơn vị nên |−{a+5}| = {a+5}.\nĐáp số: {a+5}.','diagram')
    return Q(f'Có bao nhiêu {"số nguyên" if g==6 else "số thực"} x thỏa mãn |x| = {a+5}?',2,f'Bước 1: |x| = {a+5} nghĩa là điểm x cách gốc 0 đúng {a+5} đơn vị trên trục số.\nBước 2: Có đúng hai điểm như vậy: một điểm bên trái là x = −{a+5} và một điểm bên phải là x = {a+5}.\nĐáp số: 2 số.','table')
   if d==0:
    ans=b-a-5
    return Q(f'Tính −{a+5} + {b}.',ans,f'Bước 1: Đây là phép cộng hai số nguyên khác dấu (âm {a+5} và dương {b}).\nBước 2: Lấy hiệu hai phần số tự nhiên: {a+5} − {b} = {a+5-b}.\nBước 3: Vì {a+5} > {b} nên kết quả giữ dấu âm của −{a+5}: −{a+5} + {b} = {ans}.\nĐáp số: {ans}.','diagram')
   if d==1:
    ans=b+3-a
    return Q(f'Lúc đầu, nhiệt độ là −{a} °C. Sau khi tăng thêm {b+3} °C, nhiệt độ là bao nhiêu độ C?',ans,f'Bước 1: Nhiệt độ tăng thêm nên ta thực hiện phép cộng: (−{a}) + {b+3}.\nBước 2: Hai số khác dấu, lấy {b+3} − {a} = {ans}; vì {b+3} > {a} nên giữ dấu dương.\nĐáp số: {ans}°C.','diagram')
   if d==2:
    ans=a-b-6
    return Q(f'Tìm số nguyên x biết: x − {a} = −{b+6}.',ans,f'Bước 1: Muốn tìm số bị trừ x, ta lấy hiệu cộng với số trừ (chuyển −{a} sang vế phải thành +{a}): x = −{b+6} + {a}.\nBước 2: Tính phép cộng hai số nguyên khác dấu: x = −({b+6} − {a}) = {ans}.\nKiểm tra ngược: {ans} − {a} = −{b+6} (đúng).\nĐáp số: {ans}.','reverse')
   bound=a+2;vals=list(range(-(bound-1),bound))
   return Q(f'Có bao nhiêu số nguyên x để |x|<{bound}?',2*bound-1,f'Bước 1: |x| < {bound} nghĩa là số nguyên x nằm hẳn giữa −{bound} và {bound} (không lấy hai đầu mút −{bound} và {bound}).\nBước 2: Liệt kê các số nguyên thỏa mãn: ' + ', '.join(str(u) for u in vals) + f'.\nBước 3: Đếm tất cả có {len(vals)} số nguyên.\nĐáp số: {len(vals)} số.','table')
  if f=='root':
   cube=p.get('mode')=='cube'
   if cube and d==1:return Q(f'Một khối lập phương có thể tích {a**3} cm³. Cạnh dài bao nhiêu cm?',a,f'Cạnh nhân với chính nó ba lần cho thể tích. Vì {a}³ = {a**3} nên cạnh dài {a} cm.','reverse')
   if cube and d==2:return Q(f'Tìm x biết căn bậc ba của 2x + 1 bằng −{2*a+1}.',(-((2*a+1)**3)-1)//2,f'Lập phương hai vế, ta được 2x + 1 = (−{2*a+1})³ = −{(2*a+1)**3}. Trừ 1 rồi chia cho 2, suy ra x = {(-(2*a+1)**3-1)//2}.','reverse')
   if cube and d==3:return Q(f'Có bao nhiêu số nguyên n sao cho căn bậc ba của n lớn hơn −{a} và nhỏ hơn {a+1}?',(a+1)**3+a**3-1,f'Lập phương giữ nguyên thứ tự, nên −{a**3} < n < {(a+1)**3}. Bỏ hai đầu, ta đếm được {(a+1)**3} − (−{a**3}) − 1 = {(a+1)**3+a**3-1} số nguyên.','table')
   if d==0:return Q(f'Tính {"căn bậc ba của" if cube else "căn bậc hai số học của"} {-(a+2)**3 if cube else (a+2)**2}.',-(a+2) if cube else a+2,(f'Số cần tìm khi nhân ba thừa số giống nhau phải cho −{(a+2)**3}. Ta có (−{a+2})³ = −{(a+2)**3}, nên căn bậc ba là −{a+2}.' if cube else f'Ta có {a+2} × {a+2} = {(a+2)**2}. Căn bậc hai số học luôn không âm nên chọn {a+2}.'),'reverse')
   if d==1:return Q(f'Tính căn bậc hai số học của ({-(a+3)})².',a+3,f'Bình phương của −{a+3} bằng {(a+3)**2}. Căn bậc hai số học lấy giá trị không âm, nên kết quả là |−{a+3}| = {a+3}.','group')
   if d==2:return Q(f'Phương trình x² = {a*a} có bao nhiêu nghiệm thực?',2,f'Khi bình phương, cả {a} và −{a} đều cho {a*a}. Từ x² = {a*a} suy ra |x| = {a}, nên có đúng 2 nghiệm.','table')
   return Q(f'Có bao nhiêu số nguyên x nhỏ hơn {a+6} để biểu thức √(x − {a}) xác định?',6,f'Biểu thức dưới dấu căn phải không âm nên x ≥ {a}. Kết hợp x < {a+6}, các số nguyên có thể chọn chạy từ {a} đến {a+5}. Tính cả hai đầu được {a+5} − {a} + 1 = 6 số.','table')
  if f=='gcd':
   x=12+6*j;y=18+6*j;gcd=math.gcd(x,y);lcm=math.lcm(x,y)
   def pfac(n):
    out=[];m=n;d0=2
    while d0*d0<=m:
     c=0
     while m%d0==0:m//=d0;c+=1
     if c:out.append(f'{d0}^{c}' if c>1 else str(d0))
     d0+=1
    if m>1:out.append(str(m))
    return ' × '.join(out)
   if d==0:
    if p.get('mode')=='lcm':
     return Q(f'Tìm BCNN của {x} và {y}.',lcm,f'Bước 1: Phân tích ra thừa số nguyên tố: {x} = {pfac(x)} và {y} = {pfac(y)}.\nBước 2: Chọn các thừa số nguyên tố chung và riêng, mỗi thừa số lấy số mũ LỚN nhất rồi nhân lại → BCNN({x}, {y}) = {lcm}.\nKiểm tra: {lcm} : {x} = {lcm//x} và {lcm} : {y} = {lcm//y} (đều chia hết).\nĐáp số: {lcm}.','table')
    return Q(f'Tìm ƯCLN của {x} và {y}.',gcd,f'Bước 1: Phân tích ra thừa số nguyên tố: {x} = {pfac(x)} và {y} = {pfac(y)}.\nBước 2: Chọn các thừa số nguyên tố CHUNG, mỗi thừa số lấy số mũ NHỎ nhất rồi nhân lại → ƯCLN({x}, {y}) = {gcd}.\nKiểm tra: {x} : {gcd} = {x//gcd} và {y} : {gcd} = {y//gcd} (đều chia hết và nguyên tố cùng nhau).\nĐáp số: {gcd}.','table')
   if d==1:return Q(f'Hai đèn vừa cùng chớp. Đèn A cứ {x} giây chớp một lần. Đèn B cứ {y} giây chớp một lần. Sau ít nhất bao nhiêu giây chúng lại cùng chớp?',lcm,f'Bước 1: Muốn hai đèn lại cùng chớp thì số giây chờ phải chia hết cho cả {x} và {y}. Ta cần số dương nhỏ nhất thỏa mãn điều này, gọi là bội chung nhỏ nhất (BCNN).\nBước 2: Phân tích {x} = {pfac(x)} và {y} = {pfac(y)} ⇒ BCNN({x}, {y}) = {lcm}.\nBước 3: Sau {lcm} giây, đèn A đã chớp thêm {lcm//x} lần, đèn B đã chớp thêm {lcm//y} lần.\nĐáp số: {lcm} giây.','pattern')
   if d==2:return Q(f'Có {x} chiếc bút và {y} quyển vở, cần chia đều vào nhiều phần quà giống nhau nhất và không dư. Chia được nhiều nhất bao nhiêu phần quà?',gcd,f'Bước 1: Chia đều không dư vào nhiều phần nhất nghĩa là số phần quà phải là ước chung lớn nhất của {x} và {y}: ƯCLN({x}, {y}).\nBước 2: Phân tích {x} = {pfac(x)} và {y} = {pfac(y)} ⇒ ƯCLN({x}, {y}) = {gcd}.\nKiểm tra: Mỗi phần có {x//gcd} bút và {y//gcd} vở (không dư).\nĐáp số: {gcd} phần quà.','table')
   return Q(f'Biết ƯCLN của hai số là {gcd}, BCNN là {lcm} và một trong hai số là {x}. Tìm số còn lại.',y,f'Bước 1: Dùng tính chất quan trọng: Tích hai số = ƯCLN × BCNN = {gcd} × {lcm} = {gcd*lcm}.\nBước 2: Số còn lại = ({gcd} × {lcm}) : {x} = {gcd*lcm} : {x} = {y}.\nKiểm tra ngược: ƯCLN({x}, {y}) = {gcd}, BCNN({x}, {y}) = {lcm} (đúng).\nĐáp số: {y}.','reverse')
  A=set(range(1,a+4));B=set(range(a,a+6))
  fmt_set=lambda s:'{'+', '.join(map(str,sorted(s)))+'}'
  if d==0:return Q(f'A = {fmt_set(A)}, B = {fmt_set(B)}. Có bao nhiêu phần tử thuộc giao của hai tập hợp A và B?',len(A&B),f'Bước 1: Giao A ∩ B gồm các phần tử thuộc ĐỒNG THỜI cả A và B.\nBước 2: Liệt kê các phần tử chung: A ∩ B = {fmt_set(A&B)}.\nBước 3: Đếm được {len(A&B)} phần tử.\nĐáp số: {len(A&B)} phần tử.','table')
  if d==1:return Q(f'A = {fmt_set(A)}, B = {fmt_set(B)}. Hợp của hai tập hợp A và B có bao nhiêu phần tử?',len(A|B),f'Bước 1: Hợp A ∪ B gồm mọi phần tử thuộc A hoặc B, mỗi phần tử chỉ viết MỘT lần (không đếm lặp).\nBước 2: A ∪ B = {fmt_set(A|B)}, gồm {len(A|B)} phần tử.\n(Kiểm tra bằng công thức: |A| + |B| − |A ∩ B| = {len(A)} + {len(B)} − {len(A&B)} = {len(A|B)}.)\nĐáp số: {len(A|B)} phần tử.','table')
  if d==2:return Q(f'Tập A có {len(A)} phần tử, tập B có {len(B)} phần tử, phần giao A ∩ B có {len(A&B)} phần tử. Có bao nhiêu phần tử chỉ thuộc ĐÚNG MỘT trong hai tập?',len(A^B),f'Bước 1: Số phần tử chỉ thuộc A (không thuộc B): {len(A)} − {len(A&B)} = {len(A)-len(A&B)}.\nBước 2: Số phần tử chỉ thuộc B (không thuộc A): {len(B)} − {len(A&B)} = {len(B)-len(A&B)}.\nBước 3: Tổng số phần tử chỉ thuộc đúng một tập: {len(A)-len(A&B)} + {len(B)-len(A&B)} = {len(A^B)}.\nĐáp số: {len(A^B)} phần tử.','table')
  return Q('Phủ định mệnh đề “Mọi số trong A đều chẵn” là gì? Nhập A hoặc B. A: có ít nhất một số trong A không chẵn. B: mọi số trong A đều lẻ.','A','Bước 1: Câu “Mọi số trong A đều chẵn” bị sai ngay khi chỉ cần tìm được MỘT số trong A không chẵn (phản ví dụ).\nBước 2: Không cần mọi số trong A đều lẻ (ví dụ A = {2, 3} đã làm mệnh đề gốc sai nhưng không phải mọi số đều lẻ).\nĐáp số: A.','table')
 if f in ['linear','system','inequality','region','polynomial','identity','factor','rational','quadratic','parabola','quadraticfunction','quadsign']:
  if f=='linear':
   x=4+j;coef=a+1;const=b
   if d==1:return Q(f'Nhân một số với {coef} rồi cộng {const} thì được {coef*x+const}. Tìm số ban đầu.',x,f'Trừ phần đã cộng, ta được {coef*x+const} − {const} = {coef*x}. Đây là {coef} lần số ban đầu nên số đó là {coef*x} : {coef} = {x}.','diagram')
   if d==0:return Q(f'Giải phương trình {coef}x + {const} = {coef*x+const}.',x,f'Trừ {const} ở hai vế, ta có {coef}x = {coef*x+const} − {const} = {coef*x}. Chia cho {coef} được x = {x}.','reverse')
   if d==2:return Q(f'Vé loại A giá 20 nghìn đồng, vé loại B giá 30 nghìn đồng. Mua {10+j} vé hết {20*(10+j)+10*x} nghìn đồng. Có bao nhiêu vé loại B?',x,f'Nếu tất cả là vé A, số tiền là {10+j} × 20 = {20*(10+j)} nghìn đồng. Mỗi vé B thay cho vé A làm tăng 10 nghìn đồng. Thực tế nhiều hơn {10*x} nghìn đồng, nên có {10*x} : 10 = {x} vé B.','diagram')
   return Q(f'Tìm m để phương trình ({a}m − {a*b})x = {a} vô nghiệm.',b,f'Nếu hệ số của x khác 0 thì chia hai vế cho hệ số đó sẽ tìm được x. Để vô nghiệm cần {a}m − {a*b} = 0, tức m = {b}. Khi ấy 0 × x = {a} là điều không thể.','table')
  if f=='system':
   x=4+j;y=3+j
   if d==0:return Q(f'Giải hệ phương trình x + y = {x+y} và x − y = 1. Nhập x trước, y sau.',[x,y],f'Cộng hai phương trình để khử y, ta có 2x = {x+y} + 1 = {2*x}, nên x = {x}. Thay vào x + y = {x+y}, ta được y = {x+y} − {x} = {y}.','reverse',['x','y'])
   if d==1:return Q(f'Có hai loại vé giá 20 nghìn đồng và 30 nghìn đồng. Quầy bán {x+y} vé, thu được {20*x+30*y} nghìn đồng. Tìm số vé loại 20 nghìn rồi đến số vé loại 30 nghìn.',[x,y],f'Nếu bán toàn vé 20 nghìn thì thu {20*(x+y)} nghìn, ít hơn thực tế {10*y} nghìn. Mỗi vé 30 nghìn bù được 10 nghìn nên có {10*y} : 10 = {y} vé loại này. Số vé 20 nghìn là {x+y} − {y} = {x}.','diagram',['Vé 20','Vé 30'])
   if d==2:return Q(f'Tìm m để hệ phương trình x + y = {a} và 2x + 2y = m có vô số nghiệm.',2*a,f'Nhân cả hai vế của phương trình đầu với 2 được 2x + 2y = {2*a}. Khi m = {2*a}, hai phương trình cùng mô tả một đường thẳng nên hệ có vô số nghiệm.','table')
   return Q('Hệ gồm hai phương trình x + y = 2 và 2x + 2y = 5 có bao nhiêu nghiệm?',0,'Từ x + y = 2 suy ra 2x + 2y = 4. Cùng một biểu thức không thể vừa bằng 4 vừa bằng 5, nên hệ có 0 nghiệm.','table')
  if f=='inequality':
   if d==0:return Q(f'Nghiệm của bất phương trình −{a}x < {a*b} có dạng x > c. Tìm c.',-b,f'Chia hai vế cho −{a}. Vì chia cho số âm, ta đổi chiều bất đẳng thức. Kết quả là x > {a*b} : (−{a}) = −{b}, nên c = −{b}.','reverse')
   if d==1:return Q(f'Có bao nhiêu số nguyên x thỏa mãn −{a} ≤ x ≤ {b}?',a+b+1,f'Có {a} số nguyên âm từ −{a} đến −1, có thêm số 0 và {b} số nguyên dương. Tổng cộng {a} + 1 + {b} = {a+b+1} số.','table')
   if d==2:return Q(f'Bất phương trình {a}x + {b} ≤ {a*(j+5)+b} có tập nghiệm gồm các số x ≤ c. Tìm c.',j+5,f'Trừ {b} ở cả hai vế, còn {a}x ≤ {a*(j+5)}. Chia cho số dương {a} nên giữ chiều, được x ≤ {j+5}. Vậy c = {j+5}.','reverse')
   return Q(f'Có bao nhiêu số nguyên x thỏa mãn |x − {a}| < {b}?',2*b-1,f'Khoảng cách từ x đến {a} nhỏ hơn {b} nên {a-b} < x < {a+b}. Bỏ hai đầu, có {a+b} − ({a-b}) − 1 = {2*b-1} số nguyên.','table')
  if f=='region':
   if d<2:return Q(f'Điểm ({a}; {b}) có thuộc miền nghiệm của x + y ≤ {a+b-1} không? Trả lời có hoặc không.','không',f'Thay tọa độ điểm vào vế trái, ta được {a} + {b} = {a+b}. Kết quả lớn hơn {a+b-1}, nên điểm này không thuộc miền nghiệm.','table')
   bound=5+j;pts=[(x,y) for x in range(bound+1) for y in range(bound+1) if x+y<=bound]
   if d==2:return Q(f'Có bao nhiêu cặp số nguyên không âm (x, y) thỏa mãn x + y ≤ {bound}?',len(pts),f'Với mỗi x từ 0 đến {bound}, y nhận giá trị từ 0 đến {bound} − x. Số cách chọn y lần lượt là {bound+1}, {bound}, …, 1. Cộng lại được {bound+1} × {bound+2} : 2 = {len(pts)} cặp.','table')
   return Q(f'Cho x ≥ 0, y ≥ 0 và x + y ≤ {bound}. Tìm giá trị lớn nhất của 2x + y.',2*bound,f'Vì y ≥ 0 nên x ≤ {bound}. Viết 2x + y = x + (x + y) ≤ {bound} + {bound} = {2*bound}. Chọn x = {bound}, y = 0 thỏa đề và đạt giá trị này.','diagram')
  if f=='polynomial':
   if p.get('mode')=='many' and d==0:return Q(f'Thu gọn {a}xy + {b}xy. Hệ số của xy trong kết quả là bao nhiêu?',a+b,f'Hai hạng tử có cùng phần biến xy. Đặt xy ra ngoài, ta có ({a} + {b})xy = {a+b}xy. Hệ số cần điền là {a+b}.','group')
   if p.get('mode')=='many' and d==1:return Q(f'Cho P(x, y) = {a}x²y − {b}xy. Tính P(2, 3).',12*a-6*b,f'Thay x = 2, y = 3, ta có P(2, 3) = {a} × 2² × 3 − {b} × 2 × 3 = {12*a} − {6*b} = {12*a-6*b}.','group')
   if d==0:return Q(f'Thu gọn {a}x² + {b}x² rồi tìm hệ số của x².',a+b,f'Cả hai hạng tử đều chứa x². Giữ nguyên x² và cộng hai hệ số, ta được ({a} + {b})x² = {a+b}x². Hệ số là {a+b}.','group')
   if d==1:return Q(f'Cho P(x) = {a}x² − {b}x + 1. Tính P(2).',4*a-2*b+1,f'Thay x = 2 vào từng hạng tử. Ta có P(2) = {a} × 2² − {b} × 2 + 1 = {4*a} − {2*b} + 1 = {4*a-2*b+1}.','group',formula=f'{a}*4-{b}*2+1')
   if d==2:return Q(f'Cho P(x) = ({a}x² + 3x) − ({a}x² − {b}x). Sau khi thu gọn, P có bậc bao nhiêu?',1,f'Khi bỏ ngoặc sau dấu trừ, đổi dấu cả hai hạng tử bên trong. Hai hạng tử bậc hai triệt tiêu, còn 3x + {b}x = {3+b}x. Số mũ lớn nhất còn lại là 1.','group')
   return Q(f'Cho P(x) = mx² + ({a}m − {a*b})x + 1. Có giá trị nào của m để P(x) là một đa thức hằng không?','không','Để mất hạng tử bậc hai cần m = 0. Khi đó hệ số của x vẫn khác 0 nên đa thức không thể là hằng số.','table')
  if f=='identity':
   if d==0:return Q(f'Khai triển (x + {a})² = x² + bx + {a*a}. Tìm b.',2*a,f'Viết (x + {a})² thành (x + {a})(x + {a}). Hai tích chéo là {a}x và {a}x, cộng lại thành {2*a}x. Do đó b = {2*a}.','group')
   if d==1:return Q(f'Tính nhanh {100+a}² − {100-a}².',400*a,f'Hiệu hai bình phương bằng tích của hiệu và tổng. Ta có ({100+a} − {100-a}) × ({100+a} + {100-a}) = {2*a} × 200 = {400*a}.','group',formula=f'({100+a})**2-({100-a})**2')
   if d==2:return Q(f'Tìm nghiệm của phương trình x² + {2*a}x + {a*a} = 0.',-a,f'Vế trái là (x + {a})². Bình phương bằng 0 khi và chỉ khi x + {a} = 0. Vậy x = −{a}.','reverse')
   return Q(f'Tìm giá trị nhỏ nhất của biểu thức x² − {2*a}x + {a*a+1} với x là số thực.',1,f'Viết biểu thức thành (x − {a})² + 1. Bình phương luôn không âm và bằng 0 khi x = {a}. Vậy giá trị nhỏ nhất là 1.','group')
  if f=='factor':
   if d==0:return Q(f'Biết x² − {a*a} = (x − {a})(x + b) với mọi x. Tìm b.',a,f'Vì {a*a} = {a}², ta tách hiệu hai bình phương thành (x − {a})(x + {a}). So sánh với đề bài, ta được b = {a}.','group')
   if d==1:return Q(f'Phương trình x² − {a}x = 0 có bao nhiêu nghiệm thực phân biệt?',2,f'Đặt x làm nhân tử chung, ta được x(x − {a}) = 0. Một trong hai thừa số phải bằng 0 nên có hai nghiệm khác nhau là 0 và {a}.','table')
   if d==2:return Q(f'Giải (x-{a})(x-{b})=0. Nhập hai nghiệm tăng dần.',[a,b],f'Tích bằng 0 khi ít nhất một thừa số bằng 0. Giải x − {a} = 0 hoặc x − {b} = 0, ta có hai nghiệm theo thứ tự tăng dần là {a} và {b}.','reverse',['Nghiệm nhỏ','Nghiệm lớn'])
   return Q(f'Tính tổng các nghiệm nguyên dương của phương trình x² − {a}x = 0.',a,f'Từ x(x − {a}) = 0, ta có x = 0 hoặc x = {a}. Số 0 không dương, chỉ còn {a}. Tổng các nghiệm nguyên dương là {a}.','table')
  if f=='rational':
   if d==0:return Q(f'Phân thức (x² − {a*a})/(x − {a}) không xác định tại giá trị nào của x?',a,f'Mẫu x − {a} bằng 0 khi x = {a}. Phép chia cho 0 không xác định nên phải loại giá trị {a}, kể cả khi tử cũng bằng 0.','table')
   if d==1:return Q(f'Tính giá trị của (x² − {a*a})/(x − {a}) tại x = {a+2}.',2*a+2,f'Với x khác {a}, tách tử thành (x − {a})(x + {a}) và rút gọn được x + {a}. Thay x = {a+2}, ta được {a+2} + {a} = {2*a+2}.','group')
   if d==2:return Q(f'Phương trình (x² − {a*a})/(x − {a}) = {2*a} có nghiệm thực nào thỏa mãn điều kiện xác định không?','không',f'Mẫu khác 0 nên x phải khác {a}. Rút gọn vế trái thành x + {a}, ta có x + {a} = {2*a} nên x = {a}. Giá trị này đã bị loại. Phương trình vô nghiệm.','table')
   return Q(f'Có bao nhiêu số nguyên x trong đoạn [0; {a+4}] để phân thức (x² − {a*a})/(x − {a}) xác định và nhận giá trị nguyên?',a+4,f'Với x khác {a}, rút gọn phân thức thành x + {a}, luôn nguyên khi x nguyên. Từ 0 đến {a+4} có {a+5} số nguyên. Loại x = {a} vì mẫu bằng 0, còn {a+4} số.','table')
  if f=='quadratic':
   if d==0:return Q(f'Giải phương trình x² − {a+b}x + {a*b} = 0. Viết hai nghiệm theo thứ tự tăng dần.', [a,b],f'Tìm hai số có tổng {a+b} và tích {a*b}, đó là {a} và {b}. Phương trình trở thành (x − {a})(x − {b}) = 0. Hai nghiệm là {a} và {b}.','reverse',['Nghiệm nhỏ','Nghiệm lớn'])
   if d==1:return Q(f'Gọi hai nghiệm của x² − {a+b}x + {a*b} = 0 là x₁ và x₂. Tính x₁² + x₂².',a*a+b*b,f'Theo định lý Viète, x₁ + x₂ = {a+b} và x₁x₂ = {a*b}. Khai triển bình phương của tổng, ta được x₁² + x₂² = {a+b}² − 2 × {a*b} = {a*a+b*b}.','group')
   if d==2:return Q(f'Tìm m để phương trình x² − 2x + m = 0 có nghiệm kép.',1,'Ta có x² − 2x + m = (x − 1)² + m − 1. Để phương trình có nghiệm kép, cần (x − 1)² = 0, tức 1 − m = 0. Vậy m = 1.','reverse')
   return Q(f'Gọi x₁ và x₂ là hai nghiệm của phương trình x² − {a+b}x + {a*b} = 0. Tính 1/x₁ + 1/x₂.',F(a+b,a*b),f'Theo Viète, tổng hai nghiệm là {a+b} và tích là {a*b}, khác 0. Quy đồng hai phân số, ta được (x₁ + x₂)/(x₁x₂) = {a+b}/{a*b} = {F(a+b,a*b)}.','group')
  if f=='parabola':
   if d==0:return Q(f'Cho hàm số y = {a}x². Tính y khi x = −{b}.',a*b*b,f'Thay x bằng −{b}, nhớ đặt số âm trong ngoặc trước khi bình phương. Ta có y = {a} × (−{b})² = {a} × {b*b} = {a*b*b}.','group')
   if d==1:return Q(f'Đồ thị y = cx² đi qua điểm ({b}; {a*b*b}). Tìm c.',a,f'Điểm thuộc đồ thị nên tọa độ phải thỏa mãn phương trình. Thay vào, ta có {a*b*b} = c × {b}². Suy ra c = {a*b*b} : {b*b} = {a}.','reverse')
   if d==2:return Q(f'Parabol y = {a}x² và đường thẳng y = {a*b*b} có bao nhiêu giao điểm?',2,f'Tại giao điểm, {a}x² = {a*b*b}, tức x² = {b*b}. Có hai giá trị x là −{b} và {b}, mỗi giá trị cho một giao điểm.','table')
   return Q(f'Tính tổng hoành độ các giao điểm của parabol y = {a}x² và đường thẳng y = {a*b*b}.',0,f'Tại giao điểm ta có {a}x² = {a*b*b}. Suy ra x² = {b*b}. Hai hoành độ là −{b} và {b} nên tổng bằng 0.','diagram')
  if f=='quadraticfunction':
   if d==0:return Q(f'Tìm tọa độ đỉnh của parabol y = x² − {2*a}x + {a*a-1}.',[a,-1],f'Viết lại y = (x − {a})² − 1. Khi x = {a}, bình phương bằng 0 và y đạt giá trị nhỏ nhất là −1. Đỉnh có tọa độ ({a}, −1).','group',['Hoành độ','Tung độ'])
   if d==1:return Q(f'Tìm giá trị nhỏ nhất của hàm số y = x² − {2*a}x + {a*a+3} trên tập số thực.',3,f'Tách thành y = (x − {a})² + 3. Bình phương nhỏ nhất bằng 0 khi x = {a}, nên giá trị nhỏ nhất của y là 3.','group')
   if d==2:return Q(f'Tìm giá trị lớn nhất của hàm số y = −x² + {2*a}x + {b} trên tập số thực.',a*a+b,f'Viết lại y = {a*a+b} − (x − {a})². Trừ đi một số không âm nên y không vượt quá {a*a+b}. Khi x = {a} thì y bằng {a*a+b}, đó là giá trị lớn nhất.','group')
   return Q(f'Tìm giá trị nhỏ nhất của (x − {a})² trên đoạn [{a+1}; {a+3}].',1,f'Với mọi x trong đoạn, x − {a} ≥ 1 nên bình phương ít nhất bằng 1. Đầu trái x = {a+1} cho đúng ({a+1} − {a})² = 1. Đỉnh x = {a} nằm ngoài đoạn.','diagram')
  if d==0:return Q(f'Bất phương trình (x − {a})(x − {b}) < 0 có tập nghiệm là khoảng (l; r). Tìm l và r.',[a,b],f'Tích âm khi hai thừa số trái dấu. Vì {a} < {b}, cần x − {a} > 0 và x − {b} < 0. Khoảng nghiệm là ({a}, {b}), hai đầu đều bị loại vì tích bằng 0.','table',['l','r'])
  if d==1:return Q(f'Có bao nhiêu số nguyên x thỏa mãn (x − {a})(x − {b+3}) < 0?',b+3-a-1,f'Tích âm khi x nằm giữa {a} và {b+3}. Các số nguyên được chọn từ {a+1} đến {b+2} nên có {b+2} − {a+1} + 1 = {b+2-a} số.','table')
  if d==2:return Q(f'Bất phương trình (x − {a})² < 0 có bao nhiêu nghiệm thực?',0,f'Với mọi số thực x, (x − {a})² luôn lớn hơn hoặc bằng 0. Ngay cả khi x = {a}, bình phương cũng chỉ bằng 0. Bất phương trình có 0 nghiệm.','table')
  return Q(f'Tìm giá trị nhỏ nhất của m để x² − {2*a}x + m ≥ 0 với mọi số thực x.',a*a,f'Ta có x² − {2*a}x + m = (x − {a})² + m − {a*a}. Khi x = {a}, biểu thức đạt giá trị nhỏ nhất là m − {a*a}. Do đó m ≥ {a*a}.','group')
 if f in ['angle','quadrilateral','symmetry','midpoint','pythagoras','similar','righttrig','circlegeometry','polygon','space']:
  if f=='angle' and g==3:
   if d==0:return Q(f'Bán kính một hình tròn dài {a} cm. Đường kính hình tròn đó dài bao nhiêu xăng-ti-mét?',2*a,f'Đường kính gồm hai bán kính nối tiếp nhau qua tâm. Mỗi bán kính dài {a} cm, nên đường kính dài {a} + {a} = {2*a} cm.','measure')
   if d==1:return Q(f'Đường kính AB dài {2*a} cm. Tâm O nằm giữa A và B. OA dài bao nhiêu cm?',a,f'Tâm O chia đường kính AB thành hai đoạn bằng nhau. Vì AB dài {2*a} cm nên OA dài {2*a} : 2 = {a} cm.','measure')
   if d==2:return Q(f'Vẽ hai đường tròn cùng tâm, bán kính {a} cm và {a+b} cm. Trên cùng một tia từ tâm, khoảng cách giữa hai giao điểm với hai đường tròn là bao nhiêu cm?',b,f'Hai giao điểm cùng nằm trên một tia từ tâm. Để tìm đoạn giữa chúng, lấy khoảng cách xa trừ khoảng cách gần, được {a+b} − {a} = {b} cm.','measure')
   return Q('An nói mọi đoạn nối hai điểm khác nhau trên đường tròn đều là đường kính. Vẽ thử hai điểm gần nhau và nối lại. An nói đúng không? Nhập có hoặc không.','không','An nói chưa đúng. Một đường kính phải đi qua tâm. Đoạn nối hai điểm gần nhau trên đường tròn có thể nằm hẳn về một phía của tâm.','measure')
  if f=='angle':
   theta=40+10*j
   if d==0:return Q(f'Trong hai góc kề bù, một góc có số đo {theta}°. Góc còn lại bằng bao nhiêu độ?',180-theta,f'Bước 1: Hai góc kề bù có tổng số đo bằng 180°.\nBước 2: Góc còn lại = 180° − {theta}° = {180-theta}°.\nKiểm tra: {theta}° + {180-theta}° = 180° (đúng).\nĐáp số: {180-theta}°.','measure')
   if d==1:return Q(f'Hai đường thẳng song song bị cắt bởi một đường thẳng thứ ba. Góc đồng vị với góc {theta}° có số đo bao nhiêu độ?',theta,f'Bước 1: Khi một đường thẳng cắt hai đường thẳng SONG SONG, hai góc ở vị trí đồng vị luôn bằng nhau.\nBước 2: Do đó góc đồng vị với góc {theta}° cũng có số đo bằng {theta}°.\nĐáp số: {theta}°.','measure')
   if d==2:return Q(f'Góc bẹt (180°) được chia thành 3 góc kề nhau theo tỉ lệ 1 : 2 : 3. Góc lớn nhất bằng bao nhiêu độ?',90,f'Bước 1: Góc bẹt có số đo 180°. Tổng số phần bằng nhau: 1 + 2 + 3 = 6 (phần).\nBước 2: Mỗi phần ứng với: 180° : 6 = 30°.\nBước 3: Góc lớn nhất chiếm 3 phần: 30° × 3 = 90° (góc vuông).\nKiểm tra: 30° + 60° + 90° = 180° (đúng).\nĐáp số: 90°.','diagram')
   return Q('Một đường thẳng cắt hai đường thẳng phân biệt trong mặt phẳng tạo ra một cặp góc đồng vị bằng nhau. Có đủ kết luận hai đường thẳng đó song song không?','có','Bước 1: Theo dấu hiệu nhận biết hai đường thẳng song song, nếu đường thẳng c cắt a, b và có một cặp góc đồng vị bằng nhau thì a ∥ b.\nBước 2: Dữ kiện đã đủ để kết luận chắc chắn (không cần đo thêm góc khác).\nĐáp số: có.','measure')
  if f=='quadrilateral':
   if d==0:return Q(f'Ba góc của một tứ giác có số đo 90°, 80° và {70+10*j}°. Góc còn lại bằng bao nhiêu độ?',120-10*j,f'Nối hai đỉnh đối diện để chia tứ giác thành hai tam giác. Tổng bốn góc là 2 × 180° = 360°. Góc còn lại bằng 360° − 90° − 80° − {70+10*j}° = {120-10*j}°.','measure')
   if d==1:return Q(f'Một hình bình hành có một góc bằng {60+10*j}°. Góc kề với góc đó bằng bao nhiêu độ?',120-10*j,f'Hai cạnh đối song song nên hai góc kề một cạnh của hình bình hành có tổng 180°. Góc cần tìm là 180° − {60+10*j}° = {120-10*j}°.','measure')
   if d==2:return Q('Hai đường chéo của một tứ giác cắt nhau tại trung điểm của mỗi đường. Có thể kết luận đó là hình bình hành không? Trả lời có hoặc không.','có','Có. Giao điểm chia mỗi đường chéo thành hai đoạn bằng nhau. Hai cặp tam giác đối đỉnh bằng nhau theo cạnh – góc – cạnh, suy ra hai cặp cạnh đối bằng nhau. Đó là hình bình hành.','measure')
   return Q('Một tứ giác có một cặp cạnh đối bằng nhau. Chỉ với dữ kiện này, có thể kết luận đó là hình bình hành không?','không','Chưa đủ. Chẳng hạn, hình thang cân có hai đáy dài 6 cm và 4 cm vẫn có hai cạnh bên bằng nhau. Hai đáy không bằng nhau nên hình đó không phải hình bình hành.','table')
  if f=='symmetry':
   if d==0:return Q('Một hình chữ nhật có chiều dài lớn hơn chiều rộng. Hình đó có bao nhiêu trục đối xứng?',2,'Bước 1: Gấp hình chữ nhật theo hai đường nối trung điểm hai cặp cạnh đối thì hai nửa chồng khít lên nhau (2 trục).\nBước 2: Thử gấp theo đường chéo, hai góc không trùng khít (trừ hình vuông).\nĐáp số: 2 trục đối xứng.','measure')
   if d==1:return Q('Hình vuông có bao nhiêu trục đối xứng?',4,'Bước 1: Hình vuông có 2 trục nối trung điểm các cặp cạnh đối (giống hình chữ nhật).\nBước 2: Vì 4 cạnh bằng nhau nên 2 đường chéo cũng là 2 trục đối xứng.\nBước 3: Tổng cộng: 2 + 2 = 4 trục đối xứng.\nĐáp số: 4 trục đối xứng.','measure')
   if d==2:return Q(f'Ảnh đối xứng của điểm ({a}; {b}) qua tâm O(0; 0) trên lưới ô vuông có tọa độ là gì?',[-a,-b],f'Bước 1: Khi hai điểm đối xứng nhau qua tâm O(0; 0) trên lưới ô vuông, O là trung điểm của đoạn nối hai điểm đó.\nBước 2: Quay 180° quanh O làm đảo ngược cả chiều ngang (số đầu) và chiều dọc (số sau) → đổi dấu cả hai số: ({a}; {b}) → (−{a}; −{b}).\nKiểm tra: ({a} + (−{a}))/2 = 0 và ({b} + (−{b}))/2 = 0 (đúng).\nĐáp số: −{a} và −{b}.','diagram',['x ảnh','y ảnh'])
   return Q('Tam giác đều có tâm đối xứng không?','không','Bước 1: Một hình có tâm đối xứng nếu quay 180° quanh tâm thì hình trùng khít với chính nó.\nBước 2: Quay tam giác đều 180°, đỉnh trên cùng quay xuống dưới không trùng với tam giác ban đầu.\nLưu ý: Có 3 trục đối xứng không đồng nghĩa với có tâm đối xứng.\nĐáp số: không.','table')
  if f=='midpoint':
   left=2+j;right=10+j;mid=F(left+right,2)
   if d<2:return Q(f'Trên trục số, A có tọa độ {left} và B có tọa độ {right}. Tìm tọa độ trung điểm M của đoạn thẳng AB.',mid,f'Bước 1: Trung điểm M cách đều A và B, nên tọa độ của M bằng trung bình cộng hai đầu mút.\nBước 2: M = ({left} + {right}) : 2 = {left+right} : 2 = {mid}.\nKiểm tra: AM = {mid} − {left} = {mid-left}; MB = {right} − {mid} = {right-mid} (bằng nhau).\nĐáp số: {mid}.','diagram')
   if d==2:return Q(f'Trên trục số, M là trung điểm đoạn thẳng AB. Biết M ở tọa độ {a}, A ở tọa độ −{b}. Hỏi B ở tọa độ nào?',2*a+b,f'Bước 1: Từ công thức trung điểm M = (A + B) : 2, suy ra B = 2 × M − A.\nBước 2: Thay M = {a} và A = −{b}: B = 2 × {a} − (−{b}) = {2*a} + {b} = {2*a+b}.\nKiểm tra ngược: Trung điểm của −{b} và {2*a+b} là (−{b} + {2*a+b}) : 2 = {a} (đúng).\nĐáp số: {2*a+b}.','reverse')
   return Q('Cho MA = MB = 5 cm nhưng chưa biết M có nằm trên đoạn thẳng AB hay không. Có đủ kết luận M là trung điểm của AB không?','không','Bước 1: Để M là trung điểm đoạn thẳng AB cần ĐỦ HAI điều kiện: (1) M nằm giữa A và B (thuộc đoạn AB), và (2) MA = MB.\nBước 2: Nếu chỉ có MA = MB = 5 cm, M có thể nằm ngoài đường thẳng AB (tạo thành tam giác cân MAB).\nĐáp số: không.','table')
  if f=='pythagoras':
   if d==0:return Q(f'Một tam giác vuông có hai cạnh góc vuông dài {3*a} và {4*a} đơn vị. Tính độ dài cạnh huyền.',5*a,f'Cạnh huyền nằm đối diện góc vuông. Theo định lý Pythagore, bình phương cạnh huyền là {3*a}² + {4*a}² = {25*a*a}. Lấy căn dương được {5*a} đơn vị.','measure')
   if d==1:return Q(f'Một chiếc thang dài {5*a} m tựa vào tường. Chân thang cách tường {3*a} m. Tường vuông góc với mặt đất. Đầu trên của thang cách mặt đất bao nhiêu mét?',4*a,f'Thang là cạnh huyền, đoạn từ chân thang đến tường là một cạnh góc vuông. Bình phương chiều cao là {5*a}² − {3*a}² = {16*a*a}. Do đó đầu thang cách mặt đất {4*a} m.','measure')
   if d==2:return Q(f'Ba đoạn thẳng dài {3*a}, {4*a} và {5*a} đơn vị có tạo thành một tam giác vuông không? Trả lời có hoặc không.','có',f'Cạnh dài nhất là {5*a}. Ta có {3*a}² + {4*a}² = {25*a*a} = {5*a}². Theo định lý Pythagore đảo, ba đoạn này tạo thành tam giác vuông.','measure')
   return Q(f'Một hình chữ nhật có đường chéo dài {5*a} và một cạnh dài {3*a}. Tính diện tích hình chữ nhật.',12*a*a,f'Đường chéo là cạnh huyền của tam giác vuông có hai cạnh là hai cạnh hình chữ nhật. Cạnh còn lại dài √({5*a}² − {3*a}²) = {4*a}. Diện tích là {3*a} × {4*a} = {12*a*a}.','diagram')
  if f=='similar':
   if d==0:return Q(f'Hai tam giác đồng dạng có tỉ số cạnh tương ứng của hình nhỏ và hình lớn là 2/3. Một cạnh của hình lớn dài {3*a}. Cạnh tương ứng của hình nhỏ dài bao nhiêu?',2*a,f'Cạnh lớn ứng với 3 phần, nên mỗi phần dài {3*a} : 3 = {a}. Cạnh nhỏ ứng với 2 phần nên dài {a} × 2 = {2*a}.','measure')
   if d==1:return Q('Hai tam giác đồng dạng có tỉ số độ dài hai cạnh tương ứng là 2 : 3. Tính tỉ số diện tích tam giác nhỏ so với tam giác lớn.',F(4,9),'Tỉ số đáy bằng 2/3 và tỉ số hai chiều cao tương ứng cũng bằng 2/3. Diện tích tỉ lệ với tích đáy và chiều cao nên tỉ số cần tìm là 2/3 × 2/3 = 4/9.','measure')
   if d==2:return Q(f'Trong tam giác ABC, D thuộc AB, E thuộc AC và DE ∥ BC. Biết AD/AB = 2/3 và BC = {3*b}. Tính DE.',2*b,f'Vì DE song song với BC nên tam giác ADE đồng dạng với tam giác ABC. Do đó DE/BC = AD/AB = 2/3. Nhân với BC, ta có DE = {3*b} × 2/3 = {2*b}.','measure')
   return Q(f'Hai tam giác đồng dạng có tổng chu vi bằng {5*a}. Tỉ số hai cạnh tương ứng là 2 : 3. Tính hiệu giữa chu vi lớn và chu vi nhỏ.',a,f'Chu vi có cùng tỉ số 2 : 3 như độ dài cạnh tương ứng. Tổng gồm 5 phần, mỗi phần bằng {5*a} : 5 = {a}. Hai chu vi chênh nhau 3 − 2 = 1 phần, tức {a}.','diagram')
  if f=='righttrig':
   if d==0:return Q('Trong một tam giác vuông, cạnh đối diện góc A dài 3 và cạnh huyền dài 5. Tính sin A.',F(3,5),'Muốn tính sin A, dùng cạnh đối diện góc A và cạnh huyền. Chia độ dài cạnh đối cho cạnh huyền, ta được sin A = 3/5.','measure')
   if d==1:return Q('Trong một tam giác vuông, cạnh đối và cạnh kề của góc A lần lượt dài 3 và 4. Tính tan A.',F(3,4),'Nhìn từ góc A, cạnh đối dài 3 và cạnh góc vuông kề dài 4. Chia cạnh đối cho cạnh kề, ta được tan A = 3/4.','measure')
   if d==2:return Q(f'Một tam giác vuông có cạnh huyền dài {5*a} và sin A = 3/5. Tính độ dài cạnh góc vuông kề góc A.',4*a,f'Từ sin A = 3/5, cạnh đối bằng {5*a} × 3/5 = {3*a}. Áp dụng định lý Pythagore, cạnh kề bằng √({5*a}² − {3*a}²) = {4*a}.','diagram')
   return Q('A và B là hai góc nhọn của một tam giác vuông. Biết sin A = 3/5. Tính cos B.',F(3,5),'Cạnh đối với góc A cũng là cạnh kề với góc B. Hai tỉ số có cùng mẫu là cạnh huyền nên cos B = sin A = 3/5.','measure')
  if f=='circlegeometry':
   if p.get('mode')=='chord':
    if d<2:return Q(f'Một đường tròn có bán kính {5*a}. Khoảng cách từ tâm đến một dây cung bằng {3*a}. Tính độ dài dây cung đó.',8*a,f'Đoạn vuông góc từ tâm đến dây chia dây thành hai nửa bằng nhau. Mỗi nửa dài √({5*a}² − {3*a}²) = {4*a}. Cả dây dài 2 × {4*a} = {8*a}.','measure')
    return Q(f'Từ điểm A nằm ngoài đường tròn, kẻ hai tiếp tuyến AB và AC với B, C là các tiếp điểm. Biết AB = {a+5}. Tính độ dài AC.',a+5,f'AB và AC là hai đoạn tiếp tuyến kẻ từ cùng điểm A đến một đường tròn nên bằng nhau. Biết AB = {a+5}, suy ra AC = {a+5}.','measure')
   if d<2:return Q(f'Một góc ở tâm chắn cung nhỏ có số đo {80+10*j}°. Góc nội tiếp cùng chắn cung đó bằng bao nhiêu độ?',40+5*j,f'Hai góc chắn cùng một cung. Góc nội tiếp bằng nửa góc ở tâm nên có số đo {80+10*j}° : 2 = {40+5*j}°.','measure')
   if d==2:return Q(f'Tứ giác ABCD nội tiếp một đường tròn. Biết góc A bằng {70+10*j}°. Tính số đo góc C.',110-10*j,f'Trong tứ giác nội tiếp, hai góc đối nhau có tổng 180°. Vì A đối diện C, số đo góc C bằng 180° − {70+10*j}° = {110-10*j}°.','measure')
   return Q('Một tứ giác lồi có hai góc đối nhau với tổng số đo bằng 180°. Có thể kết luận tứ giác đó nội tiếp một đường tròn không?','có','Có. Nếu hai góc đối của một tứ giác lồi bù nhau thì bốn đỉnh cùng thuộc một đường tròn. Tổng 180° trong đề chính là điều kiện hai góc bù nhau.','measure')
  if f=='polygon':
   n=5+j+v
   if d==0:return Q(f'Một đa giác đều có {n} đỉnh. Góc ở tâm chắn cung giữa hai đỉnh liên tiếp bằng bao nhiêu độ?',F(360,n),f'Các đỉnh liên tiếp chia đường tròn thành {n} cung bằng nhau. Một vòng có 360° nên mỗi góc ở tâm bằng 360° : {n} = {F(360,n)}°.','measure')
   if d==1:return Q(f'Đa giác lồi{n}cạnh có tổng góc trong bao nhiêu độ?',180*(n-2),f'Kẻ các đường chéo từ một đỉnh, ta chia đa giác thành {n} − 2 = {n-2} tam giác. Mỗi tam giác có tổng ba góc 180°, nên tổng cần tìm là {n-2} × 180° = {(n-2)*180}°.','measure')
   if d==2:return Q(f'Đa giác đều{n}cạnh có mỗi góc trong bao nhiêu độ?',F(180*(n-2),n),f'Đa giác {n} cạnh có tổng các góc trong là ({n} − 2) × 180° = {(n-2)*180}°. Vì đa giác đều, các góc này bằng nhau. Mỗi góc bằng {(n-2)*180}° : {n} = {F((n-2)*180,n)}°.','measure')
   return Q('Đa giác đều có góc trong150°. Có bao nhiêu cạnh?',12,'Góc ngoài kề với góc trong có số đo 180° − 150° = 30°. Đi một vòng ta quay đủ 360°, mỗi đỉnh quay 30°. Vậy đa giác có 360 : 30 = 12 cạnh.','reverse')
  if p.get('kind')=='distance' and d==0:
   return Q(f'AH vuông góc với mặt phẳng sàn tại H, AH={a} m. B nằm trên sàn và HB={b} m. Khoảng cách từ A đến mặt phẳng sàn bằng bao nhiêu mét?',a,f'Khoảng cách từ A đến sàn là độ dài đoạn vuông góc từ A xuống sàn. Đó là AH = {a} m. Thay đổi vị trí B trên sàn cũng không làm thay đổi AH.','measure')
  if d==0:return Q('Trong không gian, hai đường thẳng phân biệt không cắt nhau có nhất thiết song song với nhau không?','không','Không. Hãy nhìn một hộp chữ nhật. Cạnh trước ở mặt trên và cạnh thẳng đứng phía sau không cắt nhau, cũng không song song. Đó là hai đường chéo nhau trong không gian.','table')
  if d==1:return Q(f'Một hình hộp chữ nhật có ba kích thước {3*a}, {4*a} và {12*a}. Tính độ dài đường chéo không gian.',13*a,f'Áp dụng định lý Pythagore cho mặt đáy, rồi cho tam giác chứa đường chéo đáy và chiều cao. Đường chéo không gian dài √({3*a}² + {4*a}² + {12*a}²) = √{169*a*a} = {13*a}.','measure')
  if d==2:return Q('Đường thẳng d vuông góc với hai đường thẳng cắt nhau nằm trong mặt phẳng (P). Có thể kết luận d vuông góc với (P) không? Trả lời có hoặc không.','có','Có. Hai đường thẳng trong (P) cắt nhau nên xác định hai phương khác nhau của mặt phẳng. Đường thẳng d vuông góc với cả hai nên d vuông góc với (P).','measure')
  return Q('Trong không gian, hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba có nhất thiết song song với nhau không?','không','Chẳng hạn, hai trục Ox và Oy cùng vuông góc với Oz nhưng cắt nhau tại O.','table')
 if f in ['vector','line','plane','line3d','coordinatecircle','conic','cosine']:
  if f=='vector':
   dim=p.get('dim',2);u=[a,b,2] if dim==3 else[a,b];w=[b,-a,3] if dim==3 else[b,-a]
   if d==0:return Q(f'Cho hai vectơ u = {u} và v = {w}. Tính tích vô hướng u · v.',sum(x*y for x,y in zip(u,w)),(f'Nhân từng cặp tọa độ cùng vị trí rồi cộng lại. Hai tích đầu là {a} × {b} và {b} × (−{a}), chúng triệt tiêu nhau. ' + ('Còn 2 × 3 = 6, nên tích vô hướng bằng 6.' if dim==3 else 'Vậy tích vô hướng bằng 0.')),'group')
   if d==1:return Q(f'Cho hai điểm A và B có tọa độ lần lượt là {([1,2,3] if dim==3 else[1,2])} và {([1+a,2+b,5] if dim==3 else[1+a,2+b])}. Tìm tọa độ của vectơ AB.',u,f'Lấy từng tọa độ của B trừ tọa độ tương ứng của A. Ta có {1+a} − 1 = {a}, {2+b} − 2 = {b}' + (', 5 − 3 = 2' if dim==3 else '') + f'. Vậy vectơ AB có các tọa độ {u}.','diagram',[f'Tọa độ {i+1}' for i in range(dim)])
   if d==2:return Q(f'Cho u = ({a}; {b}) và v = (m; {-a}). Tìm m để hai vectơ vuông góc với nhau.',b,f'Điều kiện vuông góc là tích vô hướng bằng 0. Ta có {a}m + {b} × (−{a}) = 0, nên {a}m = {a*b}. Chia hai vế cho {a}, được m = {b}.','reverse')
   return Q('Hai vectơ u và v khác vectơ không, thỏa mãn u · v = ‖u‖ ‖v‖. Góc giữa hai vectơ bằng bao nhiêu độ?',0,'Tích vô hướng bằng tích độ dài nhân với cos của góc giữa hai vectơ. Chia hai vế cho tích độ dài khác 0, ta được cos của góc bằng 1. Vậy góc bằng 0°.','diagram')
  if f=='line':
   if d==0:return Q(f'Cho đường thẳng y = {a}x + {b}. Tính tung độ y khi x = 2.',2*a+b,f'Thay x = 2 vào phương trình đường thẳng. Nhân trước rồi cộng, ta được y = {a} × 2 + {b} = {2*a+b}.','group')
   if d==1:return Q(f'Đường thẳng y = mx + {b} đi qua điểm (2; {2*a+b}). Tìm m.',a,f'Đường thẳng đi qua điểm đã cho nên {2*a+b} = 2m + {b}. Bớt {b} ở cả hai vế, ta có 2m = {2*a}. Vậy m = {a}.','reverse')
   if d==2:return Q(f'Tìm hoành độ giao điểm của hai đường thẳng y = {a}x + {b} và y = {a+1}x + {b-2}.',2,f'Tại giao điểm, hai tung độ bằng nhau nên {a}x + {b} = {a+1}x + {b-2}. Trừ {a}x và {b-2} ở cả hai vế, ta được x = 2.','reverse')
   return Q(f'Hai đường thẳng y = {a}x + {b} và y = {a}x + {b+1} có bao nhiêu giao điểm?',0,f'Hai đường có cùng hệ số góc {a} nhưng cắt trục tung ở hai điểm khác nhau, với tung độ {b} và {b+1}. Chúng song song nên có 0 giao điểm.','diagram')
  if f=='plane':
   if d==0:return Q(f'Tính khoảng cách từ gốc tọa độ O đến mặt phẳng x + 2y + 2z − {3*a} = 0.',a,f'Thay O(0, 0, 0) vào vế trái rồi lấy giá trị tuyệt đối được {3*a}. Độ dài vectơ pháp tuyến là √(1² + 2² + 2²) = 3. Khoảng cách bằng {3*a} : 3 = {a}.','measure')
   if d==1:return Q(f'Mặt phẳng x + 2y + 2z + d = 0 đi qua điểm ({a}; 0; 0). Tìm d.',-a,f'Điểm đã cho thuộc mặt phẳng nên {a} + 2 × 0 + 2 × 0 + d = 0. Rút gọn thành {a} + d = 0, do đó d = −{a}.','reverse')
   if d==2:return Q(f'Tính khoảng cách giữa hai mặt phẳng x + 2y + 2z = 0 và x + 2y + 2z = {3*a}.',a,f'Hai mặt phẳng có cùng vectơ pháp tuyến (1, 2, 2) nên song song. Gốc O thuộc mặt phẳng thứ nhất. Khoảng cách từ O tới mặt phẳng thứ hai bằng {3*a}/√(1² + 2² + 2²) = {a}.','measure')
   return Q('Mặt phẳng (P) có vectơ pháp tuyến (1; 2; 2). Đường thẳng d có vectơ chỉ phương (2; −1; 0). Có thể kết luận d song song với (P) hoặc nằm trong (P) không? Trả lời có hoặc không.','có','Tích vô hướng là 1 × 2 + 2 × (−1) + 2 × 0 = 0. Điều này vẫn đúng khi d nằm trong (P). Cần biết thêm vị trí một điểm của d mới phân biệt được hai trường hợp.','diagram')
  if f=='line3d':
   if d==0:return Q(f'Điểm M có tọa độ (1; 2; 3) + t({a}; 0; −1). Tìm tọa độ của M khi t = {b}.',[1+a*b,2,3-b],f'Thay t = {b} vào từng tọa độ, ta có x = 1 + {a} × {b} = {1+a*b}, y = 2 + 0 = 2 và z = 3 − {b} = {3-b}. Viết theo thứ tự x, y, z.','group',['x','y','z'])
   if d==1:return Q(f'Mặt cầu có tâm (1; 2; 3) và bán kính {a}. Điểm (1 + {a}; 2; 3) có nằm trên mặt cầu không? Trả lời có hoặc không.','có',f'Chỉ hoành độ thay đổi, hai tọa độ kia giữ nguyên. Khoảng cách từ điểm này tới tâm là (1 + {a}) − 1 = {a}, đúng bằng bán kính. Vậy điểm thuộc mặt cầu.','measure')
   if d==2:return Q(f'Đường thẳng (x; y; z) = (t; 2t; 3t) cắt mặt phẳng x + y + z = {6*a}. Tìm giá trị của t tại giao điểm.',a,f'Thay x = t, y = 2t và z = 3t vào phương trình mặt phẳng, ta được t + 2t + 3t = {6*a}. Chia hai vế cho 6, suy ra t = {a}.','reverse')
   return Q(f'Đường thẳng (x; y; z) = (t; 0; 0) cắt mặt cầu tâm O bán kính {a} tại bao nhiêu điểm?',2,f'Điểm (t, 0, 0) cách O một đoạn |t|. Muốn nằm trên mặt cầu, cần |t| = {a}. Hai giá trị t = −{a} và t = {a} cho hai giao điểm.','table')
  if f=='coordinatecircle':
   if d==0:return Q(f'Tìm tọa độ tâm và bán kính của đường tròn (x − {a})² + (y + {b})² = 25.',[a,-b,5],f'Để hai bình phương đều bằng 0, cần x = {a}, y = −{b}. Đó là tọa độ tâm. Vế phải là bình phương bán kính, nên bán kính bằng √25 = 5.','measure',['Tâm x','Tâm y','R'])
   if d==1:return Q(f'Đường tròn có tâm ({a}; {b}) và đi qua điểm ({a+3}; {b+4}). Tính bán kính.',5,'Từ tâm đến điểm trên đường tròn, hoành độ tăng 3 và tung độ tăng 4. Bán kính là khoảng cách giữa hai điểm, bằng √(3² + 4²) = 5.','measure')
   if d==2:return Q(f'Đường thẳng x = {a+5} cắt hoặc tiếp xúc với đường tròn (x − {a})² + (y − {b})² = 25 tại bao nhiêu điểm?',1,f'Đường thẳng cách tâm một đoạn |{a+5} − {a}| = 5. Bán kính cũng bằng √25 = 5 nên đường thẳng tiếp xúc với đường tròn tại đúng một điểm.','table')
   return Q(f'Phương trình x² + y² − {2*a}x − {2*b}y + c = 0 biểu diễn một đường tròn có bán kính bằng 1. Tìm c.',a*a+b*b-1,f'Viết lại thành (x − {a})² + (y − {b})² = {a*a+b*b} − c. Bán kính bằng 1 nên {a*a+b*b} − c = 1, suy ra c = {a*a+b*b-1}.','reverse')
  if f=='conic':
   if p.get('mode')=='parabola':
    if d==1:return Q(f'Cho parabol y² = {4*a}x. Tính khoảng cách từ tiêu điểm đến đường chuẩn.',2*a,f'Viết y² = 4 × {a} × x. Tiêu điểm là ({a}, 0) và đường chuẩn là x = −{a}. Khoảng cách bằng {a} − (−{a}) = {2*a}.','measure')
    if d==0:return Q(f'Tìm hoành độ tiêu điểm của parabol y² = {4*a}x.',a,f'Dạng y² = 4px có tiêu điểm (p, 0). So sánh hệ số, ta có 4p = {4*a}, suy ra hoành độ tiêu điểm là p = {a}.','measure')
    if d==2:return Q(f'Parabol y² = {4*a}x có đường chuẩn x = c. Tìm c.',-a,f'Trong dạng y² = 4px, đường chuẩn có phương trình x = −p. Vì 4p = {4*a} nên p = {a}, do đó c = −{a}.','measure')
    return Q(f'Điểm ({a}; {2*a}) có cách đều tiêu điểm và đường chuẩn của parabol y² = {4*a}x không? Trả lời có hoặc không.','có',f'Có. Từ điểm đã cho đến tiêu điểm ({a}, 0) là {2*a} đơn vị. Đến đường chuẩn x = −{a} cũng là {a} − (−{a}) = {2*a} đơn vị.','measure')
   if d==0:return Q(f'Cho elip x²/{25*a*a} + y²/{9*a*a} = 1. Tìm độ dài bán trục lớn rồi đến bán trục nhỏ.',[5*a,3*a],f'Mẫu lớn hơn là bình phương độ dài bán trục lớn. Lấy căn dương của hai mẫu theo thứ tự, ta có √{25*a*a} = {5*a} và √{9*a*a} = {3*a}.','measure',['Bán trục lớn','Bán trục bé'])
   if d==1:return Q(f'Elip x²/{25*a*a}+y²/{9*a*a}=1. Khoảng cách từ tâm tới mỗi tiêu điểm?',4*a,f'Với elip, bình phương khoảng cách từ tâm đến tiêu điểm bằng hiệu hai mẫu. Ta có c² = {25*a*a} − {9*a*a} = {16*a*a}. Lấy căn dương được c = {4*a}.','measure')
   if d==2:return Q(f'Hypebol x²/{9*a*a}-y²/{16*a*a}=1. Khoảng cách tâm tới tiêu điểm?',5*a,f'Với hypebol, bình phương khoảng cách từ tâm đến tiêu điểm bằng tổng hai mẫu dương. Ta có c² = {9*a*a} + {16*a*a} = {25*a*a}. Vậy c = {5*a}.','measure')
   return Q('Công thức c² = a² − b² có áp dụng cho cả elip và hypebol không? Trả lời có hoặc không.','không','Không. Với elip có bán trục lớn a và bán trục nhỏ b, ta dùng c² = a² − b². Với hypebol dạng x²/a² − y²/b² = 1, ta dùng c² = a² + b².','table')
  if d==1:return Q(f'Một tam giác có hai cạnh dài {a} và {b} với góc xen giữa bằng 30°. Tính diện tích tam giác.',F(a*b,4),f'Lấy một nửa tích hai cạnh nhân với sin của góc xen giữa. Vì sin 30° = 1/2, diện tích bằng {a} × {b} × 1/2 × 1/2 = {F(a*b,4)}.','measure')
  if d==0:return Q(f'Một tam giác có hai cạnh dài {a} và {b} với góc xen giữa bằng 60°. Tính bình phương độ dài cạnh thứ ba.',a*a+b*b-a*b,f'Gọi c là cạnh còn lại. Theo định lý cosin, c² = {a}² + {b}² − 2 × {a} × {b} × cos 60°. Vì cos 60° = 1/2 nên c² = {a*a+b*b-a*b}.','measure',formula=f'{a}**2+{b}**2-{a}*{b}')
  if d==2:return Q(f'Một tam giác có hai cạnh dài {a} và {b} với góc xen giữa bằng 90°. Tính bình phương độ dài cạnh đối diện góc đó.',a*a+b*b,f'Góc 90° cho biết cạnh còn lại là cạnh huyền. Theo định lý Pythagore, bình phương cần tìm bằng {a}² + {b}² = {a*a+b*b}. Đề chỉ hỏi bình phương nên dừng ở đây.','measure')
  return Q('Giữ nguyên độ dài hai cạnh a và b của tam giác. Nếu góc xen giữa tăng từ 60° lên 120° thì cạnh thứ ba tăng hay giảm? Nhập tăng hoặc giảm.','tăng','Cạnh thứ ba tăng. Trong công thức c² = a² + b² − 2ab cos C, cos C giảm từ 1/2 xuống −1/2. Vì vậy c² tăng thêm 2ab, nên chiều dài c cũng tăng.','diagram')
 if f in ['combinations','binomial','trig','sequence','limit','exponential','logarithm','derivative','optimization','asymptote','integral']:
  if f=='combinations':
   n=5+j+v
   if d==0:return Q(f'Trong nhóm {n} bạn, có bao nhiêu cách chọn 2 bạn mà không phân biệt thứ tự?',math.comb(n,2),f'Chọn bạn thứ nhất có {n} cách, bạn thứ hai còn {n-1} cách. Đổi thứ tự vẫn là cùng một cặp nên chia cho 2. Số cặp là {n} × {n-1} : 2 = {math.comb(n,2)}.','table')
   if d==1:return Q(f'Từ {n} bạn, có bao nhiêu cách chọn một trưởng nhóm và một phó nhóm khác nhau?',n*(n-1),f'Có {n} cách chọn trưởng nhóm. Sau mỗi cách, còn {n-1} bạn có thể làm phó nhóm. Hai chức vụ khác nhau nên có {n} × {n-1} = {n*(n-1)} cách.','table')
   if d==2:return Q(f'Có bao nhiêu cách chọn 2 bạn từ nhóm {n} bạn nếu bạn A bắt buộc phải có mặt trong cặp được chọn?',n-1,f'A đã chiếm một vị trí trong cặp. Chỉ cần chọn người còn lại từ {n} − 1 = {n-1} bạn. Mỗi lựa chọn cho một cặp khác nhau.','table')
   return Q(f'Từ nhóm {n} bạn, chọn 3 bạn sao cho có ít nhất một trong hai bạn A và B. Có bao nhiêu cách chọn?',math.comb(n,3)-math.comb(n-2,3),f'Chọn 3 bạn trong {n} bạn có {math.comb(n,3)} cách. Nếu bỏ cả A và B, còn {n-2} bạn và có {math.comb(n-2,3)} cách chọn 3. Trừ các nhóm này, ta có {math.comb(n,3)} − {math.comb(n-2,3)} = {math.comb(n,3)-math.comb(n-2,3)} nhóm có A hoặc B hoặc cả hai.','table')
  if f=='binomial':
   n=4+j
   if d==0:return Q(f'Tìm hệ số của x² trong khai triển (1 + x)^{n}.',math.comb(n,2),f'Để tạo x², chọn x từ đúng hai trong {n} thừa số (1 + x), các thừa số còn lại chọn 1. Có {n} × {n-1} : 2 = {math.comb(n,2)} cặp vị trí nên hệ số bằng {math.comb(n,2)}.','table')
   if d==1:return Q(f'Tìm hệ số của x² trong khai triển (1 + 2x)^{n}.',math.comb(n,2)*4,f'Chọn 2x từ hai trong {n} thừa số, có {n} × {n-1} : 2 = {math.comb(n,2)} cách. Mỗi cách tạo (2x)² = 4x², nên hệ số là 4 × {math.comb(n,2)} = {4*math.comb(n,2)}.','group')
   if d==2:return Q(f'Tính tổng tất cả các hệ số trong khai triển (2 + x)^{n}.',3**n,f'Thay x = 1 để mọi lũy thừa của x đều bằng 1. Giá trị biểu thức lúc này là tổng các hệ số, bằng (2 + 1)^{n} = {3**n}.','group')
   return Q(f'Tính tổng các hệ số của những hạng tử có số mũ chẵn trong khai triển (1 + x)^{n}.',2**(n-1),f'Thay x = 1 được tổng mọi hệ số là {2**n}. Thay x = −1, các hạng tử bậc lẻ đổi dấu, ta được 0. Cộng hai kết quả, phần lẻ triệt tiêu và phần chẵn được tính hai lần. Tổng cần tìm là {2**n} : 2 = {2**(n-1)}.','group')
  if f=='trig':
   if p.get('mode')=='equation':
    if d<2:return Q(f'Phương trình sin x = 0 có bao nhiêu nghiệm trên đoạn [0; {2*a}π]?',2*a+1,f'sin x = 0 khi x = kπ với k nguyên. Hai đầu đoạn đều được lấy nên k chạy từ 0 đến {2*a}. Có {2*a} − 0 + 1 = {2*a+1} nghiệm.','table')
    if d==2:return Q('Phương trình cos x = 1 có bao nhiêu nghiệm trên nửa khoảng [0; 2π)?',1,'cos x = 1 tại các bội nguyên của 2π. Khoảng đã cho lấy 0 và loại 2π, nên chỉ có một nghiệm x = 0.','table')
    return Q('Phương trình sin x = 1/2 có bao nhiêu nghiệm trên đoạn [0; 2π]?',2,'Trên đường tròn lượng giác, đường ngang có tung độ 1/2 cắt đường tròn tại hai điểm. Trong một vòng, hai góc tương ứng là π/6 và 5π/6. Có 2 nghiệm.','table')
   if d==0:return Q('Tính sin(π/6).',F(1,2),'Góc π/6 tương ứng với 30°. Trong tam giác vuông có góc 30°, cạnh đối với góc này bằng nửa cạnh huyền, nên sin(π/6) = 1/2.','measure')
   if d==1:return Q(f'Tính sin(π/6 + {2*a}π).',F(1,2),f'Phần cộng thêm {2*a}π bằng {a} vòng tròn đầy đủ. Mỗi vòng dài 2π và giữ nguyên giá trị sin. Do đó kết quả là sin(π/6) = 1/2.','pattern')
   if d==2:return Q('Giá trị tan(π/2) có xác định trong tập số thực không? Trả lời có hoặc không.','không','Ta có tan x = sin x / cos x khi cos x khác 0. Tại π/2, mẫu bằng 0. Không thể chia cho 0 nên tan(π/2) không xác định.','table')
   return Q('Biết sin x + cos x = 1. Tính tích sin x · cos x.',0,'Bình phương hai vế, ta có sin²x + cos²x + 2 sin x cos x = 1. Hai số hạng đầu có tổng bằng 1 nên 2 sin x cos x = 0. Vậy tích cần tìm bằng 0.','group')
  if f=='sequence':
   if p.get('kind')=='geometric':
    first=a;ratio=2;n=4+j
    if d==0:return Q(f'Một cấp số nhân có số hạng đầu {first} và công bội 2. Tìm số hạng thứ {n}.',first*2**(n-1),f'Từ số hạng đầu tới số hạng thứ {n} có {n-1} lần nhân với 2. Vậy số hạng cần tìm bằng {first} × 2^{n-1} = {first*2**(n-1)}.','pattern')
    if d==1:return Q(f'Một cấp số nhân có số hạng đầu {first} và công bội 2. Tính tổng {n} số hạng đầu tiên.',first*(2**n-1),f'Gọi tổng cần tìm là S. Khi lấy 2S trừ S, các số hạng ở giữa triệt tiêu, chỉ còn {first} × 2^{n} − {first}. Vậy S = {first} × (2^{n} − 1) = {first*(2**n-1)}.','group')
    if d==2:return Q(f'Tính tổng của cấp số nhân lùi vô hạn có số hạng đầu {first} và công bội 1/2.',2*first,f'Công bội 1/2 có trị tuyệt đối nhỏ hơn 1 nên tổng vô hạn tồn tại. Lấy số hạng đầu chia cho 1 trừ công bội, ta được {first} : (1 − 1/2) = {2*first}.','pattern')
    return Q(f'Ban đầu có {first} ô sáng. Sau mỗi nhịp, số ô sáng tăng gấp đôi. Sau {n} nhịp có bao nhiêu ô sáng?',first*2**n,f'Ban đầu có {first} ô sáng trước khi có nhịp đầu tiên. Sau {n} nhịp, số ô đã được nhân đôi {n} lần, nên có {first} × 2^{n} = {first*2**n} ô sáng.','pattern')
   first=3+j;diff=4;n=5+j+v
   if d==0:return Q(f'Cấp số cộng có số hạng đầu {first} và công sai 4. Tìm số hạng thứ {n}.',first+(n-1)*4,f'Từ số hạng đầu đến số hạng thứ {n} có {n-1} lần cộng thêm 4. Vậy số cần tìm là {first} + {n-1} × 4 = {first+4*(n-1)}.','pattern')
   if d==1:return Q(f'Cấp số cộng có số hạng đầu {first} và công sai 4. Tính tổng {n} số hạng đầu tiên.',F(n*(2*first+(n-1)*4),2),f'Số hạng cuối là {first} + {n-1} × 4 = {first+(n-1)*4}. Trung bình của dãy cách đều bằng trung bình của hai đầu. Tổng là {n} × ({first} + {first+4*(n-1)}) : 2 = {n*(2*first+(n-1)*4)//2}.','group')
   if d==2:return Q(f'Một cấp số cộng có số hạng đầu {first} và số hạng thứ {n} bằng {first+(n-1)*4}. Tìm công sai.',4,f'Từ số hạng đầu đến số hạng thứ {n} có {n-1} khoảng bằng nhau. Mỗi khoảng bằng ({first+4*(n-1)} − {first}) : {n-1} = 4. Đó là công sai.','reverse')
   return Q(f'Cấp số cộng có số hạng đầu {first} và công sai 4. Có bao nhiêu số hạng nhỏ hơn {first+4*n}?',n,f'Sau {n} lần cộng 4, ta được {first} + {n} × 4 = {first+4*n}. Đây là số hạng thứ {n+1} và vừa bằng mốc cần loại. Vậy có {n} số hạng đứng trước, đều nhỏ hơn mốc.','table')
  if f=='limit':
   if p.get('kind')=='sequence':
    if d<2:return Q(f'Tính giới hạn của dãy số ({a}n + 1)/({b}n + 5) khi n tiến tới dương vô cùng.',F(a,b),f'Chia tử và mẫu cho n, ta có ({a} + 1/n)/({b} + 5/n). Khi n tăng vô hạn, 1/n và 5/n đều tiến tới 0, mẫu tiến tới {b} khác 0. Giới hạn bằng {F(a,b)}.','group')
    if d==2:return Q(f'Tính tổng vô hạn {a} + {F(a,2)} + {F(a,4)} + …',2*a,f'Mỗi số hạng bằng một nửa số trước nên công bội là 1/2. Vì |1/2| < 1, tổng vô hạn bằng số hạng đầu chia cho 1 − 1/2, tức {a} : (1 − 1/2) = {2*a}.','pattern')
    return Q('Dãy số 1/n có giới hạn bằng 0. Có nhất thiết phải tồn tại số nguyên dương n sao cho 1/n = 0 không? Trả lời có hoặc không.','không','Không. Với mọi n nguyên dương, 1/n vẫn dương. Tăng n có thể làm 1/n gần 0 tùy ý, dù không có số hạng nào bằng 0.','table')
   if d==1:return Q(f'Cho f(x) = (x² − {a*a})/(x − {a}) khi x ≠ {a} và f({a}) = m. Tìm m để f liên tục tại x = {a}.',2*a,f'Khi x ≠ {a}, phân tích tử thành (x − {a})(x + {a}) rồi rút gọn được x + {a}. Khi x tiến tới {a}, giới hạn là {2*a}. Để liên tục, f({a}) phải bằng giới hạn, nên m = {2*a}.','reverse')
   if d==0:return Q(f'Tính giới hạn của (x² − {a*a})/(x − {a}) khi x tiến tới {a}.',2*a,f'Với x ≠ {a}, tử số bằng (x − {a})(x + {a}). Rút gọn được x + {a}. Khi x tiến tới {a}, biểu thức này tiến tới {a} + {a} = {2*a}.','group')
   if d==2:return Q(f'Tại x ≠ {a}, hàm số có công thức f(x) = (x² − {a*a})/(x − {a}). Biết f({a}) = m. Tìm m để hàm số liên tục tại {a}.',2*a,f'Ở các điểm gần {a} và khác {a}, rút gọn (x − {a})(x + {a})/(x − {a}) thành x + {a}. Giới hạn là {2*a}. Muốn hàm liên tục, giá trị m tại {a} cũng phải bằng {2*a}.','reverse')
   return Q('Cho f(x) = 1/x. Giới hạn hai phía của f tại 0 có phải là một số thực không? Trả lời có hoặc không.','không','Từ bên phải, 1/x tăng tới dương vô cùng. Từ bên trái, 1/x giảm tới âm vô cùng. Hai giới hạn một phía khác nhau, nên giới hạn hai phía không tồn tại.','table')
  if f=='exponential':
   if d==0:return Q(f'Giải phương trình 2^x = {2**(a+2)}.',a+2,f'Viết {2**(a+2)} = 2^{a+2}. Hàm mũ cơ số 2 tăng nghiêm ngặt nên hai lũy thừa bằng nhau chỉ khi số mũ bằng nhau. Vậy x = {a+2}.','reverse')
   if d==1:return Q(f'Giải phương trình 2^(x + 1) = {2**(a+2)}.',a+1,f'Viết lại vế phải thành 2^{a+2}. So sánh số mũ của cùng cơ số 2, ta có x + 1 = {a+2}. Trừ 1, được x = {a+1}.','reverse')
   if d==2:return Q(f'Có bao nhiêu số nguyên không âm x thỏa mãn 2^x < {2**(a+2)}?',a+2,f'Vì {2**(a+2)} = 2^{a+2} và cơ số 2 lớn hơn 1 nên x < {a+2}. Các số nguyên không âm từ 0 đến {a+1} cho đúng {a+2} giá trị.','table')
   return Q('Bất phương trình (1/2)^x > 1 có tập nghiệm x < c. Tìm c.',0,'Tại x = 0 ta có (1/2)^0 = 1. Vì 0 < 1/2 < 1, hàm mũ này giảm. Giá trị lớn hơn 1 ứng với x < 0.','diagram')
  if f=='logarithm':
   if d==0:return Q(f'Tính log₂({2**(a+2)}).',a+2,f'Tìm logarit cơ số 2 nghĩa là tìm số mũ cần đặt cho 2. Ta có 2^{a+2} = {2**(a+2)}, nên log₂({2**(a+2)}) = {a+2}.','reverse')
   if d==1:return Q(f'Giải phương trình log₂(x − 1) = {a}.',2**a+1,f'Điều kiện là x − 1 > 0. Đổi sang dạng lũy thừa được x − 1 = 2^{a} = {2**a}. Vậy x = {2**a+1}, thỏa x > 1.','reverse')
   if d==2:return Q(f'Tìm nghiệm thực của phương trình log₂(x − {a}) + log₂(x + {a}) = log₂({3*a*a}).',2*a,f'Cả hai biểu thức trong logarit phải dương nên x > {a}. Gộp hai logarit, ta có (x − {a})(x + {a}) = {3*a*a}. Suy ra x² = {4*a*a}. Chỉ x = {2*a} thỏa điều kiện, loại −{2*a}.','table')
   return Q('Đẳng thức log₂(x²) = 2 log₂(x) có đúng với mọi x ≠ 0 không? Trả lời có hoặc không.','không','Thử x = −1. Vế trái là log₂(1) = 0, trong khi log₂(−1) ở vế phải không xác định trong tập số thực. Muốn viết vế phải như đề bài, cần x > 0.','table')
  if f=='derivative':
   kind=p.get('kind')
   if kind=='chain':
    if d==0:return Q(f'Cho f(x) = ({a}x + 1)². Tính f′(1).',2*a*(a+1),f'Đặt u = {a}x + 1. Đạo hàm của u² là 2u nhân với u′. Vì u′ = {a}, ta được f′(1) = 2 × {a+1} × {a} = {2*a*(a+1)}.','group')
    if d==1:return Q(f'Cho f(x) = x(x + {a}). Tính f′(2).',4+a,f'Khai triển f(x) = x² + {a}x, suy ra f′(x) = 2x + {a}. Thay x = 2, được f′(2) = 4 + {a} = {4+a}.','group')
    if d==2:return Q(f'Cho f(x) = 1/(x + {a}). Tính f′(0).',F(-1,a*a),f'Đạo hàm của 1/u là −u′/u². Với u = x + {a} thì u′ = 1. Thay x = 0, ta được f′(0) = −1/(0 + {a})² = −1/{a*a}.','group')
    return Q('Cho f(x) = sin(2x), với x tính bằng rađian. Tính f′(0).',2,'Hàm bên trong là 2x, có đạo hàm bằng 2. Do đó f′(x) = 2 cos(2x). Thay x = 0 được 2 cos(0) = 2.','group')
   if kind=='motion':
    if d<2:return Q(f'Một vật có tọa độ s(t) = t² − {2*a}t mét tại thời điểm t giây. Tính vận tốc của vật khi t = {a+1} giây.',2,f'Vận tốc là đạo hàm của tọa độ theo thời gian. Ta có v(t) = 2t − {2*a}. Khi t = {a+1}, vận tốc bằng 2 × {a+1} − {2*a} = 2 m/s.','group')
    if d==2:return Q(f'Một vật chuyển động theo phương trình s(t) = t² − {2*a}t. Tính tốc độ của vật tại t = {a-1}.',2,f'Vận tốc v(t) = s′(t) = 2t − {2*a}. Thay t = {a-1} được v = −2. Tốc độ là độ lớn của vận tốc, nên kết quả bằng |−2| = 2.','group')
    return Q(f'Một vật chuyển động theo phương trình s(t) = t³ − {3*a}t. Tính gia tốc của vật tại t = 2.',12,f'Lấy đạo hàm lần thứ nhất được vận tốc v(t) = 3t² − {3*a}. Lấy đạo hàm lần nữa được gia tốc 6t. Tại t = 2, gia tốc bằng 6 × 2 = 12.','group')
   if kind=='variation':
    if d<2:return Q(f'Cho f(x) = x³ − {3*a*a}x. Tính f′({a+1}).',3*((a+1)**2-a*a),f'Đạo hàm từng số hạng, ta có f′(x) = 3x² − {3*a*a}. Thay x = {a+1} được f′({a+1}) = 3 × {a+1}² − {3*a*a} = {3*((a+1)**2-a*a)}.','group')
    if d==2:return Q(f'Cho f(x) = x³ − {3*a*a}x. Tìm hoành độ hai điểm cực trị theo thứ tự tăng dần.',[-a,a],f'Ta có f′(x) = 3(x − {a})(x + {a}). Đạo hàm dương ở ngoài khoảng (−{a}, {a}) và âm ở trong. Vì vậy hàm đổi từ tăng sang giảm tại −{a}, rồi từ giảm sang tăng tại {a}.','table',['x nhỏ','x lớn'])
    return Q('Hàm số f(x) = x³ có f′(0) = 0. Hàm số có đạt cực trị tại x = 0 không? Trả lời có hoặc không.','không','Đạo hàm 3x² không đổi dấu khi đi qua 0. Hàm số vẫn tăng nên không đạt cực trị tại đó.','table')
   if d==0:return Q(f'Cho f(x) = x^{a}. Tính f′(2).',a*2**(a-1),f'Áp dụng quy tắc đạo hàm của x^n, đưa số mũ ra trước rồi giảm số mũ đi 1. Tại x = 2, ta có f′(2) = {a} × 2^{a-1} = {a*2**(a-1)}.','group')
   if d==1:return Q(f'Tìm hệ số góc của tiếp tuyến với đồ thị y = x² tại điểm có hoành độ {a}.',2*a,f'Đạo hàm của x² là 2x. Hệ số góc tiếp tuyến bằng đạo hàm tại hoành độ tiếp điểm, tức 2 × {a} = {2*a}.','group')
   if d==2:return Q(f'Tiếp tuyến của đồ thị y = x² tại điểm có hoành độ {a} có dạng y = mx + b. Tìm b.',-a*a,f'Tiếp điểm là ({a}, {a*a}) và hệ số góc bằng 2 × {a} = {2*a}. Thay vào y = mx + b, ta được {a*a} = {2*a} × {a} + b. Vậy b = −{a*a}.','group')
   return Q(f'Đồ thị y = x² có bao nhiêu tiếp tuyến có hệ số góc bằng {2*a}?',1,f'Đạo hàm của x² là 2x. Muốn hệ số góc bằng {2*a}, ta giải 2x = {2*a}, được duy nhất x = {a}. Chỉ có một tiếp điểm, do đó có một tiếp tuyến.','reverse')
  if f=='optimization':
   if p.get('kind')=='rectangle':
    semi=20+2*j
    if d<2:return Q(f'Một hình chữ nhật có chu vi {2*semi} và hai kích thước là các số thực dương. Tìm diện tích lớn nhất có thể.',F(semi*semi,4),f'Nửa chu vi bằng {semi}. Nếu hai cạnh là {semi//2} − t và {semi//2} + t, diện tích bằng {semi**2//4} − t². Diện tích lớn nhất là {semi**2//4} khi t = 0, tức mỗi cạnh bằng {semi//2}.','group')
    if d==2:return Q(f'Một hình chữ nhật có chiều dài và chiều rộng là hai số nguyên dương khác nhau, tổng bằng {semi}. Tìm diện tích lớn nhất có thể.',(semi//2-1)*(semi//2+1),f'Hai cạnh nguyên khác nhau có dạng {semi//2} − k và {semi//2} + k với k nguyên dương. Tích bằng {semi**2//4} − k², lớn nhất khi k = 1. Hai cạnh là {semi//2-1} và {semi//2+1}, cho diện tích {semi**2//4-1}.','table')
    return Q(f'Một cạnh của mảnh đất hình chữ nhật nằm sát tường nên không cần rào. Tổng chiều dài hàng rào ở ba cạnh còn lại là {2*semi} m. Diện tích lớn nhất của mảnh đất là bao nhiêu m²?',F((2*semi)**2,8),f'Gọi x là cạnh vuông góc với tường. Cạnh còn lại dài {2*semi} − 2x. Diện tích là x({2*semi} − 2x) = {semi**2//2} − 2(x − {semi//2})². Khi x = {semi//2} m, diện tích đạt giá trị lớn nhất là {semi**2//2} m².','group')
   if d==0:return Q(f'Tìm giá trị nhỏ nhất của f(x) = (x − {a})² + 1 trên tập số thực.',1,f'Bình phương (x − {a})² không âm nên f(x) ≥ 1. Thay x = {a}, ta được f({a}) = 0 + 1 = 1. Vậy giá trị nhỏ nhất là 1.','group')
   if d==1:return Q(f'Tìm giá trị lớn nhất của f(x) = (x − {a})² + 1 trên đoạn [{a-1}; {a+3}].',10,f'So sánh giá trị tại hai đầu và tại đỉnh. Ta có f({a-1}) = 2, f({a}) = 1 và f({a+3}) = 10. Hàm giảm đến đỉnh rồi tăng, nên giá trị lớn nhất trên đoạn là 10.','table')
   if d==2:return Q(f'Tìm giá trị nhỏ nhất của f(x) = (x − {a})² trên đoạn [{a+1}; {a+4}].',1,f'Đỉnh x = {a} nằm ngoài đoạn. Mọi x trong đoạn đều lớn hơn {a} nên càng xa {a} thì bình phương càng lớn. Chọn đầu gần nhất x = {a+1}, được ({a+1} − {a})² = 1.','table')
   return Q(f'Với x > 0, giá trị nhỏ nhất của x + {a*a}/x là bao nhiêu?',2*a,f'Trừ {2*a} khỏi biểu thức, ta được (x − {a})²/x. Vì x > 0 nên phân số này không âm và bằng 0 khi x = {a}. Giá trị nhỏ nhất là {2*a}.','group')
  if f=='asymptote':
   if d==0:return Q(f'Đồ thị y = ({a}x + 1)/(x − {b}) có tiệm cận đứng x = a. Tìm a.',b,f'Mẫu bằng 0 tại x = {b}. Tử khi đó là {a} × {b} + 1 = {a*b+1}, khác 0. Giá trị tuyệt đối của thương tăng vô hạn khi x tiến tới {b}. Vậy tiệm cận đứng là x = {b}.','table')
   if d==1:return Q(f'Đồ thị y = ({a}x + 1)/(x − {b}) có tiệm cận ngang y = b. Tìm b.',a,f'Chia tử và mẫu cho x được ({a} + 1/x)/(1 − {b}/x). Khi |x| tăng vô hạn, các phân số chứa 1/x tiến về 0, nên tiệm cận ngang là y = {a}.','group')
   if d==2:return Q(f'Đồ thị y = (x² − {a*a})/(x − {a}) có tiệm cận đứng tại x = {a} không? Trả lời có hoặc không.','không',f'Với x khác {a}, rút gọn thương được x + {a}. Giới hạn tại {a} là {2*a}, hữu hạn, nên x = {a} không phải tiệm cận đứng. Đồ thị chỉ thiếu điểm ({a}, {2*a}).','table')
   return Q(f'Tìm hệ số góc của tiệm cận xiên của đồ thị y = (x² + {a})/x.',1,f'Chia từng hạng tử cho x, ta có y = x + {a}/x. Hiệu y − x tiến về 0 khi |x| tăng vô hạn. Tiệm cận xiên là y = x, có hệ số góc bằng 1.','group')
  kind=p.get('kind')
  if kind=='antiderivative':
   if d==0:return Q(f'Biết F′(x) = {a}x và F(0) = {b}. Tính F(2).',2*a+b,f'Lấy nguyên hàm, ta có F(x) = {a}x²/2 + C. Điều kiện F(0) = {b} cho C = {b}. Vậy F(2) = {a} × 4/2 + {b} = {2*a+b}.','reverse')
   if d==1:return Q(f'Biết F′(x) = 2x và F({a}) = {a*a+b}. Tìm hằng số C trong biểu thức F(x) = x² + C.',b,f'Thay x = {a} vào F(x) = x² + C. Ta có {a*a+b} = {a*a} + C, nên C = {a*a+b} − {a*a} = {b}.','reverse')
   if d==2:return Q('Hai nguyên hàm của cùng một hàm số trên một khoảng có thể có hiệu thay đổi theo x không? Trả lời có hoặc không.','không','Không. Nếu F và G có cùng đạo hàm thì (F − G)′ = 0. Trên một khoảng, hàm có đạo hàm bằng 0 là hàm hằng. Do đó hiệu F − G không đổi.','group')
   return Q('Cho F(x) = ln|x| với x < 0. Tính F′(−2).',F(-1,2),'Khi x < 0, ta có ln|x| = ln(−x). Lấy đạo hàm được (−1)/(−x) = 1/x. Thay x = −2, ta có F′(−2) = −1/2.','group')
  if kind=='area':
   if d==0:return Q(f'Tính diện tích miền giới hạn bởi đồ thị y = x, trục Ox và hai đường thẳng x = 0, x = {a}.',F(a*a,2),f'Miền cần tính là tam giác vuông có đáy dài {a} và chiều cao bằng giá trị của y tại x = {a}, tức {a}. Diện tích bằng {a} × {a} : 2 = {F(a*a,2)}.','measure')
   if d==1:return Q(f'Tính diện tích miền nằm giữa y = x và y = {a} trên đoạn [0; {a}].',F(a*a,2),f'Trên đoạn đã cho, y = {a} nằm phía trên hoặc trùng với y = x. Khoảng cách theo chiều dọc giảm từ {a} về 0. Miền là một tam giác vuông có diện tích {a} × {a} : 2 = {F(a*a,2)}.','measure')
   if d==2:return Q(f'Tính diện tích miền nằm giữa đường thẳng y = x và trục Ox trên đoạn [−{a}; {a}].',a*a,f'Đồ thị cắt trục Ox ở 0. Hai bên tạo hai tam giác vuông bằng nhau. Mỗi tam giác có diện tích {a} × {a} : 2, nên tổng là {a*a}. Phần dưới trục vẫn được cộng vào diện tích.','measure')
   return Q(f'Quay miền nằm giữa y = x và trục Ox trên đoạn [0; {a}] quanh trục Ox. Nếu thể tích khối tròn xoay là V = kπ, hãy tìm k.',F(a**3,3),f'Tại x, bán kính đĩa tròn là x, nên diện tích mặt cắt là πx². Chia thể tích cho π, ta cần tích phân của x² từ 0 đến {a}. Thay hai cận vào x³/3, được k = {a}³/3 − 0 = {F(a**3,3)}.','measure')
  if d==0:return Q(f'Tính tích phân của 2x theo x từ 0 đến {a}.',a*a,f'Một nguyên hàm của 2x là x². Lấy giá trị tại cận trên trừ giá trị tại cận dưới, ta có {a}² − 0² = {a*a}.','group')
  if d==1:return Q(f'Tính tích phân của 2x theo x với cận dưới là {a} và cận trên là 0.',-a*a,f'Một nguyên hàm của 2x là F(x) = x². Giá trị tích phân bằng F(0) − F({a}) = 0 − {a*a} = −{a*a}.','group')
  if d==2:return Q(f'Trên đoạn [0; {a}], tích phân của f bằng {b} và tích phân của g bằng 2. Tính tích phân của 3f − g trên cùng đoạn đó.',3*b-2,f'Tích phân của 3f bằng ba lần tích phân của f. Vì cả hai tích phân có cùng cận, ta lấy 3 × {b} − 2 = {3*b-2}.','group')
  return Q(f'Tính tích phân của hàm số y = x trên đoạn [−{a}; {a}].',0,f'Một nguyên hàm của x là x²/2. Thay hai cận, ta được {a}²/2 − (−{a})²/2 = 0. Hai phần trái dấu triệt tiêu trong tích phân này.','group')
 raise NotImplementedError(f)
