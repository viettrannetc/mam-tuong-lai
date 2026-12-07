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
   if d==1:return Q(f'Có {a+b} chấm,che mất {a} chấm. Còn nhìn thấy mấy chấm?',b,'Tách tổng thành phần đã che và phần nhìn thấy.','diagram')
   if d==0:return Q(f'Có {a} chấm xanh và {b} chấm vàng. Tất cả có mấy chấm?',a+b,f'Gộp hai nhóm:{a}+{b}={a+b}.',formula=f'{a}+{b}')
   return Q(f'Hai hộp có tất cả {a+b} chấm. Hộp A có nhiều hơn hộp B {b-a} chấm. A có mấy chấm?',b,f'Thử các cặp cộng thành{a+b};chỉ cặpA{b},B{a}thỏa hơn{b-a}.','table')
  if f=='compare':
   if d==0:return Q(f'Điền <, > hoặc = : {x} □ {y}.','>',f'{x}nhiều hơn{y}.','place')
   if d==1:return Q(f'Sắp ba số tăng dần: {x}, {y}, {x-1}.',[y,x-1,x],'Từ ít đến nhiều;kiểm hai số liên tiếp.','place',['Số nhỏ','Số giữa','Số lớn'])
   return Q(f'Số nào lớn hơn {y} và nhỏ hơn {x}?',x-1,'Chỉ có một số nằm hẳn giữa hai đầu, không lấy đầu mút.','table')
  if d==0:return Q(f'Số {x} có bao nhiêu chục và bao nhiêu đơn vị còn lại?',[x//10,x%10],f'Gom10đơn vị thành một chục:{x//10}chục và{x%10}đơn vị.','place',['Số chục','Đơn vị còn lại'])
  if d==1:return Q(f'Số liền trước và liền sau {x} là gì?',[x-1,x+1],'Trừ1và cộng1.','place',['Liền trước','Liền sau'])
  if d==2 and limit<=20:return Q(f'Số nào lớn hơn {10+j} và nhỏ hơn {12+j}?',11+j,'Đếm từ số nhỏ hơn, không lấy hai đầu.','table')
  if d==2:return Q(f'Số có hai chữ số, tổng chữ số bằng {7+j}, chữ số chục hơn chữ số đơn vị {1+j}. Tìm số.',10*((8+2*j)//2)+3, f'Chục+đơn vị={7+j};chục-đơn vị={1+j};đơn vị3,chục{4+j}.','diagram')
  # bounded digit filter fits grade1 by using only 0..9 and no algebra
  valid=[n for n in range(1,min(limit,100)) if n%10==j+2 and n>10 and n<min(limit+1,40)]
  return Q(f'Các số lớn hơn 10, nhỏ hơn {min(limit+1,40)}, có chữ số đơn vị {j+2}. Có bao nhiêu số?',len(valid),'Liệt kê theo hàng chục:'+','.join(map(str,valid))+'.','table')
 if f in ['add','subtract','mixed']:
  limit=p.get('limit',100);x=6+j if limit==10 else (8+j if limit==20 else 34+10*v+j);y=2 if limit==10 else (5 if limit==20 else 25+j)
  if f=='subtract':x+=y
  if p.get('nocarry'):x=34+j;y=20+j
  ans=x-y if f=='subtract' else x+y
  if d==0:return Q(f'Tính {x} {"-" if f=="subtract" else "+"} {y}.',ans,f'Giữ đúng hàng,được{ans};kiểm bằng phép ngược.','group',formula=f'{x}{"-" if f=="subtract" else "+"}{y}')
  if d==1:return Q(f'Có {x} nhãn vở, {"cho đi" if f=="subtract" else "được thêm"} {y} nhãn. Bây giờ có bao nhiêu?',ans,f'{x}{"-" if f=="subtract" else "+"}{y}={ans}.','diagram')
  if d==2:return Q(f'Điền ô trống: □ + {y} = {x+y}.',x,f'Lấy tổng{x+y}trừ số thêm{y},được{x}.','reverse',formula=f'{x+y}-{y}')
  total=8 if limit==10 else 12 if limit==20 else 30+j*2
  cases=[(u,total-u) for u in range(total+1) if u<total-u]
  return Q(f'Tìm hai số tự nhiên có tổng {total}, số thứ nhất nhỏ hơn số thứ hai. Cặp có hiệu nhỏ nhất là cặp nào?',[cases[-1][0],cases[-1][1]],'Liệt kê các cặp từ0;hai số càng gần nhau thì hiệu càng nhỏ,nhưng không được bằng nhau.','table',['Số thứ nhất','Số thứ hai'])
 if f in ['multiply','divide']:
  n=p.get('table',p.get('divisor',4));n=n if isinstance(n,int) else 4;x=4+j+v;groups=x if not p.get('large') else 120+3*j+v
  if g==3 and p.get('table')==7:
   n=(3,4,6,7,8,9)[(k+2*d)%6]
   if (k+d)%2==1:
    f='divide'
  if f=='multiply':
   if d==0:return Q(f'Tính {groups} × {n}.',groups*n,f'{groups}nhóm{n}:tích{groups*n}.','group',formula=f'{groups}*{n}')
   if d==1:return Q(f'{groups} túi, mỗi túi {n} viên; cho đi {j+1} viên. Còn bao nhiêu?',groups*n-j-1,f'Tổng{groups*n};trừ{j+1}còn{groups*n-j-1}.','diagram')
   if d==2:return Q(f'Một số nhân {n}, rồi cộng {a}, được {groups*n+a}. Số đó?',groups,f'Đi ngược:trừ{a}rồi chia{n}.','reverse')
   total=n*(6+j);opts=[(u,total-u*n) for u in range(total//n+1) if total-u*n>=0]
   return Q(f'Có {total} viên, đóng các túi đúng {n} viên; có thể để vài viên lẻ. Muốn số túi nhiều nhất và số viên lẻ ít nhất thì có bao nhiêu túi và bao nhiêu viên lẻ?',[total//n,total%n],f'Mỗi túi dùng{n}viên;chia{total}cho{n}. Đây là lựa chọn tối đa,tăng thêm một túi sẽ thiếu viên.','table',['Số túi','Viên lẻ'])
  rem=j+1 if p.get('remainder') else 0;total=n*x+rem
  if d==0:return Q(f'Chia {total} cho {n}, tìm thương và số dư.',[x,rem],f'{total}={n}×{x}+{rem};dư<{n}.','group',['Thương','Dư'])
  if d==1:return Q(f'Có {n*x+1} khách, xe {n} chỗ. Cần ít nhất bao nhiêu xe để đủ chỗ?',x+1,f'{x}xe chỉ đủ{n*x};thêm1khách cần thêm1xe.','diagram')
  if d==2:return Q(f'Một số chia {n} được thương {x}, dư {n-1}. Tìm số đó.',n*x+n-1,'Số bị chia=số chia×thương+dư.','reverse',formula=f'{n}*{x}+{n-1}')
  return Q(f'Số tự nhiên lớn nhất nhỏ hơn {n*x+3} mà chia {n} dư 1 là bao nhiêu?',max(u for u in range(n*x+3) if u%n==1),f'Xét dãy1,{n+1},{2*n+1},…dừng trước{n*x+3}.','pattern')
 if f in ['expression','powers']:
  if p.get('simple'):
   if d<2:return Q(f'□ + {12+j} = {30+2*j}. Điền ô.',18+j,'Tổng trừ số đã biết.','reverse')
   return Q(f'Bớt {a} khỏi một số rồi thêm {b} được {20+j}. Số ban đầu?',19+j,f'Đi ngược:trừ{b},cộng{a}.','reverse')
  if f=='powers':
   if d==0:return Q(f'Tính {a}³.',a**3,f'Bước 1: Lũy thừa bậc 3 là tích của 3 thừa số bằng nhau: {a}³ = {a} × {a} × {a}.\nBước 2: Tính lần lượt: {a} × {a} = {a*a}, rồi {a*a} × {a} = {a**3}.\nĐáp số: {a**3}.','group',formula=f'{a}**3')
   if d==1:return Q(f'Tính {a}² + 3 × {b}.',a*a+3*b,f'Bước 1: Theo thứ tự phép tính, tính lũy thừa trước: {a}² = {a} × {a} = {a*a}.\nBước 2: Tính phép nhân: 3 × {b} = {3*b}.\nBước 3: Cộng hai kết quả: {a*a} + {3*b} = {a*a+3*b}.\nĐáp số: {a*a+3*b}.','group',formula=f'{a}**2+3*{b}')
   if d==2:return Q(f'Tìm n nguyên không âm: 2^n = {2**(4+j)}.',4+j,f'Bước 1: Liệt kê các lũy thừa của 2: ' + ', '.join(f'2^{m} = {2**m}' for m in range(1,5+j)) + f'.\nBước 2: So sánh thấy 2^{4+j} = {2**(4+j)}, nên n = {4+j}.\nKiểm tra lại: 2^{4+j} = {2**(4+j)} (đúng).','table')
   return Q(f'Trong các số nguyên n từ 0 đến {6+j}, có bao nhiêu n để 2^n < {2**(4+j)}?',4+j,f'Bước 1: Tính lần lượt các lũy thừa 2^n với n = 0, 1, 2, …: ' + ', '.join(f'2^{m} = {2**m}' for m in range(0,5+j)) + f'.\nBước 2: Vì 2^n tăng dần và 2^{4+j} = {2**(4+j)} không nhỏ hơn {2**(4+j)}, các giá trị thỏa mãn là n ∈ {{' + ', '.join(str(m) for m in range(0,4+j)) + f'}}.\nBước 3: Đếm số phần tử từ 0 đến {3+j}: có {3+j} − 0 + 1 = {4+j} giá trị n.\nĐáp số: {4+j}.','pattern')
  if d<2:return Q(f'Tính ({20+a} + {10-a}) : 3 + {b} × 2.',10+2*b,'Trong ngoặc30;chia3được10,nhân2rồi cộng.','group',formula=f'30/3+{b}*2')
  if d==2:return Q(f'Điền x: {a} × x + {b} = {a*(10+j)+b}.',10+j,'Trừ số đã cộng,rồi chia thừa số.','reverse')
  vals=[a,a+2,a+5];best=max(x+y*z for x,y,z in itertools.permutations(vals));return Q(f'Dùng mỗi số {vals} đúng một lần điền vào x + y × z. Giá trị lớn nhất?',best,'Thử lần lượt số đặt ở x;hai vị trí nhân đổi chỗ không đổi tích.','table')
 if f=='shape':
  if d==0:return Q('Một tam giác có bao nhiêu cạnh?',3,'Đi một vòng đường bao,đếm3cạnh.','measure')
  if d==1:return Q(f'Có {a} hình vuông rời nhau; tổng số cạnh của các hình là bao nhiêu?',4*a,'Mỗi hình4cạnh,không ghép nên không có cạnh chung.','measure')
  if d==2:return Q(f'Ghép {a+1} ô vuông cạnh1 thành một hàng thẳng. Chu vi đường bao dài bao nhiêu đơn vị?',2*(a+2),f'Hình dài{a+1},rộng1;đường bao2×({a+1}+1).','measure')
  return Q('Một hình có 4 cạnh bằng nhau. Chỉ dữ kiện đó đã chắc chắn là hình vuông chưa? Nhập có hoặc không.','không','Hình thoi có thể không có góc vuông;cần thêm điều kiện góc.','table')
 if f in ['units','time','money','unitary','speed']:
  if f=='units':
   factor=p.get('factor',100);name=p.get('unit','cm');x=a+v
   if d==0:
    big_unit='ha (1 ha = 10 000 m²)' if (factor==10000 and name=='m²') else f'đơn vị lớn (mỗi đơn vị lớn = {factor} {name})'
    big_short='ha' if (factor==10000 and name=='m²') else 'đơn vị lớn'
    return Q(f'Đổi {x} {big_unit} và {b} {name} ra đơn vị {name}.',factor*x+b,f'Bước 1: Đổi {x} {big_short} sang {name}: {x} × {factor} = {factor*x} {name}.\nBước 2: Cộng thêm phần lẻ {b} {name}: {factor*x} + {b} = {factor*x+b} {name}.\nĐáp số: {factor*x+b} {name}.','common',formula=f'{factor}*{x}+{b}')
   if d==1:return Q(f'Có {factor*x+b} {name}, dùng {factor+b} {name}. Còn bao nhiêu {name}?',factor*(x-1),f'Bước 1: Hai số đo đã cùng đơn vị ({name}) nên trừ trực tiếp.\nBước 2: {factor*x+b} − {factor+b} = {factor*(x-1)} {name}.\nKiểm tra ngược: {factor*(x-1)} + {factor+b} = {factor*x+b} {name} (đúng).','common')
   if d==2:return Q(f'Có {factor*x+b} {name}; mỗi phần chứa tối đa {factor} {name}. Cần ít nhất bao nhiêu phần?',math.ceil((factor*x+b)/factor),f'Bước 1: Thực hiện phép chia có dư: {factor*x+b} : {factor} = {x} (dư {b} {name}).\nBước 2: Vì còn dư {b} {name} vẫn cần chỗ chứa nên phải cộng thêm 1 phần: {x} + 1 = {x+1} phần.\nĐáp số: {x+1} phần.','table')
   return Q(f'Tổng hai đoạn đo cùng đơn vị là {2*(10+a)}, hiệu là {2*a}. Tìm độ dài mỗi đoạn.',[10+2*a,10],f'Bước 1: Áp dụng bài toán Tổng – Hiệu cho hai đoạn cùng đơn vị.\nBước 2: Đoạn dài = (Tổng + Hiệu) : 2 = ({2*(10+a)} + {2*a}) : 2 = {10+2*a}.\nBước 3: Đoạn ngắn = Đoạn dài − Hiệu = {10+2*a} − {2*a} = 10.\nKiểm tra lại: {10+2*a} + 10 = {2*(10+a)} và {10+2*a} − 10 = {2*a} (đúng).','diagram',['Đoạn dài','Đoạn ngắn'])
  if f=='time':
   hour=p.get('kind')=='hour';mins=0 if hour else 45;add=a if hour else 20+5*j
   if d==1:return Q(f'Bắt đầu lúc8giờ, kết thúc lúc{8+a}giờ cùng ngày. Thời gian hoạt động là mấy giờ?',a,'Lấy thời điểm cuối trừ thời điểm đầu,không cộng hai thời điểm.','diagram')
   if d==0:return Q(f'Bắt đầu lúc 8 giờ {mins} phút, sau {add} {"giờ" if hour else "phút"} là mấy giờ mấy phút?',[8+add if hour else 8+(mins+add)//60,0 if hour else (mins+add)%60],'Đủ60phút đổi1giờ;với giờ đúng cộng trực tiếp.','diagram',['Giờ','Phút'])
   if d==2:return Q(f'Hai hoạt động liên tiếp dài {10+a} và {15+b} phút. Bắt đầu lúc 9 giờ. Kết thúc phút thứ mấy sau 9 giờ?',25+a+b,'Hai thời lượng nối tiếp thì cộng;không tính thời điểm9giờthành thời lượng.','diagram')
   return Q(f'Lịch lặp mỗi {a} ngày. Có lịch vào ngày 1, tính cả ngày 1. Từ ngày 1 đến ngày {1+5*a} có bao nhiêu lần?',6,f'Các ngày1,1+{a},…1+5×{a}:6lần,không phải5.','pattern')
  if f=='unitary':
   if d<2:return Q(f'{a} vở cùng giá hết {7000*a} đồng. {b+2} vở cùng loại hết bao nhiêu đồng?',7000*(b+2),'Rút về1vở:7000đ,rồi nhân số vở cần.','unit')
   if d==2:return Q(f'Mua {a} vở và 1 bút giá 5000đ hết {7000*a+5000}đ. Một vở giá bao nhiêu?',7000,'Bớt tiền bút trước rồi chia số vở.','reverse')
  if f=='money' or f=='unitary':
   n=8+j
   if d==1:return Q(f'Có{20000+10000*a}đ,mua{a}vởmỗi vở10000đvà một bút5000đ. Còn bao nhiêu đồng?',15000,'Tính tiền vở cộng tiền bút,rồi trừ khỏi tiền có.','diagram')
   if d==0:return Q(f'Có {20000+10000*a} đồng,mua {a} món mỗi món10000đ. Tiền còn?',20000,'Tiền còn=tiền có-số món×giá.','diagram')
   cost=min(18000*x+7000*y for x in range(n+1) for y in range(n+1) if 3*x+y==n)
   return Q(f'Gói3bút18000đ,bút lẻ7000đ. Cần đúng{n}bút,chi ít nhất bao nhiêu đồng?',cost,'Liệt kê số gói0đến số đủ;phần còn mua lẻ,tính tổng từng cách.','table')
  if d==0:return Q(f'Đi đều {a*10} km/h trong {b} giờ. Quãng đường bao nhiêu km?',a*10*b,f'Bước 1: Kiểm tra đơn vị: vận tốc tính theo km/h, thời gian tính theo giờ (đã đồng bộ).\nBước 2: Áp dụng công thức s = v × t = {a*10} × {b} = {a*10*b} (km).\nĐáp số: {a*10*b} km.','diagram',formula=f'{a*10}*{b}')
  if d==1:return Q(f'Đi đều {a*20} km/h trong 30 phút. Quãng đường bao nhiêu km?',a*10,f'Bước 1: Đổi thời gian sang giờ để khớp với đơn vị km/h: 30 phút = 30/60 giờ = 1/2 giờ = 0,5 giờ.\nBước 2: Quãng đường s = v × t = {a*20} × 0,5 = {a*10} (km).\nĐáp số: {a*10} km.','common')
  if d==2:return Q(f'Đi {30*a} km trong {a} giờ chạy xe. Ngoài thời gian chạy, xe nghỉ thêm 30 phút. Vận tốc khi đang đi là bao nhiêu km/h?',30,f'Bước 1: Phân biệt thời gian chạy thực tế ({a} giờ) với thời gian nghỉ (30 phút). Khi tính vận tốc lúc đang đi, KHÔNG cộng giờ nghỉ.\nBước 2: Áp dụng v = s : t = {30*a} : {a} = 30 (km/h).\nĐáp số: 30 km/h.','diagram')
  return Q(f'Hai xe xuất phát cùng lúc, đi về phía nhau từ hai điểm cách {30*(a+b)} km, vận tốc {30*a} và {30*b} km/h. Sau mấy giờ gặp nhau?',1,f'Bước 1: Hai xe đi ngược chiều gặp nhau nên mỗi giờ khoảng cách giảm một lượng bằng tổng hai vận tốc: {30*a} + {30*b} = {30*(a+b)} (km/h).\nBước 2: Thời gian để gặp nhau: t = s : (v₁ + v₂) = {30*(a+b)} : {30*(a+b)} = 1 (giờ).\nĐáp số: 1 giờ.','diagram')
 if f in ['fraction','decimal','percent','ratio','proportion']:
  if f=='fraction':
   op=p.get('op','add');x=F(-a if op=='signed' else a,6);y=F(1,3)
   if op=='part':
    if d<2:return Q(f'Tìm 1/{a} của {a*(b+3)} viên.',b+3,f'Bước 1: 1/{a} nghĩa là chia tổng thành {a} phần bằng nhau rồi lấy 1 phần.\nBước 2: {a*(b+3)} : {a} = {b+3} (viên).\nĐáp số: {b+3} viên.','diagram')
    return Q(f'1/{a} số viên là {b+3}. Tổng có bao nhiêu viên?',a*(b+3),f'Bước 1: Biết 1 phần trong {a} phần bằng nhau là {b+3} viên.\nBước 2: Tổng số viên = {b+3} × {a} = {a*(b+3)} (viên).\nĐáp số: {a*(b+3)} viên.','reverse')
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
     return Q(f'Mực nước thay đổi {x} m rồi tăng thêm 1/6 m. Tổng độ thay đổi mực nước là bao nhiêu mét?',x+F(1,6),sol,'common')
    return Q(f'Dùng {x} lít rồi dùng thêm 1/6 lít. Cả hai lần dùng bao nhiêu lít?',x+F(1,6),sol,'common')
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
    return Q(f'Có {decimal(size*(4+v))} lít sữa. Rót đầy mỗi cốc {decimal(size)} lít. Rót được mấy cốc?',4+v,f'Bước 1: Để chia cho số thập phân không nhầm dấu phẩy, đổi cả hai lượng sang mi-li-lít (nhân 1 000): {decimal(size*(4+v))} lít = {int(size*(4+v)*1000)} ml và {decimal(size)} lít = {int(size*1000)} ml.\nBước 2: Chia hai số tự nhiên: {int(size*(4+v)*1000)} : {int(size*1000)} = {4+v} (cốc).\nKiểm tra lại: {4+v} × {decimal(size)} = {decimal(size*(4+v))} lít (đúng).\nĐáp số: {4+v} cốc.','unit')
   if op=='place' and d==0:
    num=125+10*j
    return Q(f'Viết {num}/100 dưới dạng số thập phân.',x,f'Bước 1: Mẫu số là 100 (có 2 chữ số 0), nên phần thập phân có đúng 2 chữ số.\nBước 2: Đếm từ phải sang trái 2 chữ số trên tử số {num} rồi đặt dấu phẩy: {num}/100 = {decimal(x)}.\nĐáp số: {decimal(x)}.','place')
   if op=='round' and d==0:
    raw_val=decimal(F(4375+100*j,1000));rounded=decimal(F(438+10*j,100))
    return Q(f'Làm tròn {raw_val} đến hai chữ số phần thập phân.',rounded.replace(',','.'),f'Bước 1: Hai chữ số phần thập phân là đến hàng phần trăm (chữ số 7 ở {raw_val}).\nBước 2: Nhìn chữ số ngay bên phải hàng phần trăm là 5 (≥ 5), nên cộng thêm 1 vào chữ số hàng phần trăm và bỏ phần sau.\nBước 3: Kết quả làm tròn là {rounded}.\nĐáp số: {rounded}.','place')
   if d==0:
    if op=='multiply':
     ans=x*F(2,5);int_x=int(x*100)
     return Q(f'Tính {decimal(x)} × 0,4.',ans,f'Bước 1: Nhân như hai số tự nhiên (tạm bỏ dấu phẩy): {int_x} × 4 = {int_x*4}.\nBước 2: Đếm tổng số chữ số ở phần thập phân của cả hai thừa số: {decimal(x)} có 2 chữ số, 0,4 có 1 chữ số → tổng cộng 3 chữ số.\nBước 3: Tách ở tích {int_x*4} từ phải sang trái 3 chữ số được {decimal(ans)}.\nĐáp số: {decimal(ans)}.','common')
    ans=x+F(2,5)
    return Q(f'Tính {decimal(x)} + 0,4.',ans,f'Bước 1: Đặt tính thẳng cột dấu phẩy, viết 0,4 = 0,40 để cùng có 2 chữ số phần thập phân với {decimal(x)}.\nBước 2: Cộng từng hàng từ phải sang trái: {decimal(x)} + 0,40 = {decimal(ans)}.\nĐáp số: {decimal(ans)}.','common')
   if d==1:return Q(f'Một món giá {decimal(x)} nghìn đồng. Mua 4 món cùng giá hết bao nhiêu nghìn đồng?',decimal(4*x),f'Bước 1: Mỗi món có giá {decimal(x)} nghìn đồng, mua 4 món nên thực hiện phép nhân {decimal(x)} × 4.\nBước 2: Nhân {int(x*100)} × 4 = {int(x*400)}, tách 2 chữ số phần thập phân được {decimal(4*x)} (nghìn đồng).\nĐáp số: {decimal(4*x)} nghìn đồng.','unit')
   if d==2:
    rhs=x+F(6,5)
    return Q(f'Một số nhân 0,5 rồi cộng 1,2 được {decimal(rhs)}. Tìm số đó.',2*x,f'Bước 1: Đi ngược từ kết quả cuối ({decimal(rhs)}): phép làm sau cùng là cộng 1,2, nên trừ 1,2 trước: {decimal(rhs)} − 1,2 = {decimal(x)}.\nBước 2: Phép trước đó là nhân 0,5, nên chia cho 0,5 (chia cho 0,5 bằng nhân 2): {decimal(x)} : 0,5 = {decimal(2*x)}.\nKiểm tra ngược: {decimal(2*x)} × 0,5 + 1,2 = {decimal(x)} + 1,2 = {decimal(rhs)} (đúng).\nĐáp số: {decimal(2*x)}.','reverse')
   lo=decimal(F(12+j,10));hi=decimal(F(13+j,10))
   return Q(f'Số thập phân có đúng hai chữ số sau dấu phẩy, nằm hẳn giữa {lo} và {hi}. Có bao nhiêu giá trị?',9,f'Bước 1: Thêm chữ số 0 vào tận cùng để đưa hai mốc về hàng phần trăm: {lo} = {lo}0 và {hi} = {hi}0.\nBước 2: Các số có hai chữ số phần thập phân nằm hẳn giữa hai mốc (không lấy hai đầu) là: {lo}1, {lo}2, {lo}3, {lo}4, {lo}5, {lo}6, {lo}7, {lo}8, {lo}9.\nBước 3: Đếm được đúng 9 giá trị.\nĐáp số: 9 giá trị.','table')
  if f=='percent':
   total=200+40*j;pc=20+5*j
   if d==0:
    ans=F(total*pc,100)
    return Q(f'Tìm {pc}% của {total}.',ans,f'Bước 1: Muốn tìm {pc}% của {total}, ta lấy {total} nhân {pc} rồi chia cho 100.\nBước 2: {total} × {pc} : 100 = {total*pc} : 100 = {ans}.\nĐáp số: {ans}.','common',formula=f'{total}*{pc}/100')
   if d==1:
    remain=100-pc;ans=F(total*remain,100)
    return Q(f'Áo giá {total} nghìn đồng, giảm {pc}%. Giá mới bao nhiêu nghìn?',ans,f'Bước 1: Coi giá cũ là 100%. Sau khi giảm {pc}%, giá mới chiếm: 100% − {pc}% = {remain}% giá cũ.\nBước 2: Giá mới là: {total} × {remain} : 100 = {ans} (nghìn đồng).\n(Cách 2: Tiền giảm là {total} × {pc} : 100 = {F(total*pc,100)} nghìn; giá mới = {total} − {F(total*pc,100)} = {ans} nghìn.)\nĐáp số: {ans} nghìn đồng.','common')
   if d==2:
    ans=F(total*5,4)
    return Q(f'Sau khi giảm 20%, giá còn {total} nghìn. Giá cũ bao nhiêu nghìn?',ans,f'Bước 1: Giá cũ là 100%. Giảm 20% thì giá mới ({total} nghìn) ứng với 100% − 20% = 80% giá cũ.\nBước 2: Tìm toàn thể (giá cũ) bằng phép chia cho tỉ lệ tương ứng: {total} : 80 × 100 = {ans} (nghìn đồng).\nKiểm tra ngược: Giảm 20% của {ans} nghìn còn {ans} × 0,8 = {total} nghìn (đúng).\nĐáp số: {ans} nghìn đồng.','reverse')
   after_up=F(total*6,5);final=F(total*24,25)
   return Q(f'Giá ban đầu {total}. Tăng 20% rồi giảm 20% trên giá vừa tăng. Giá cuối là bao nhiêu?',final,f'Bước 1: Sau khi tăng 20%, giá mới bằng 120% giá đầu: {total} × 1,2 = {after_up}.\nBước 2: Giảm 20% trên giá VỪA TĂNG ({after_up}), tức còn 80% của {after_up}: {after_up} × 0,8 = {final}.\nLưu ý: Tăng 20% rồi giảm 20% không quay về {total} vì hai lần tính trên hai mốc gốc khác nhau.\nĐáp số: {final}.','diagram')
  if f=='ratio':
   parts=(2,3+j);value=8+j;total=sum(parts)*value
   if d<2:return Q(f'Hai lượng có tỉ số {parts[0]}:{parts[1]}, tổng {total}. Tìm lượng thứ nhất và thứ hai.',[parts[0]*value,parts[1]*value],f'Bước 1: Tổng số phần bằng nhau: {parts[0]} + {parts[1]} = {sum(parts)} (phần).\nBước 2: Giá trị một phần: {total} : {sum(parts)} = {value}.\nBước 3: Lượng thứ nhất = {value} × {parts[0]} = {parts[0]*value}; Lượng thứ hai = {value} × {parts[1]} = {parts[1]*value}.\nKiểm tra: {parts[0]*value} + {parts[1]*value} = {total} (đúng).\nĐáp số: {parts[0]*value} và {parts[1]*value}.','diagram',['Lượng 1','Lượng 2'])
   if d==2:
    diff_parts=1+j;diff_val=diff_parts*value
    return Q(f'Hai lượng có tỉ số 2:{3+j}, hiệu {diff_val}. Tìm lượng bé.',2*value,f'Bước 1: Hiệu số phần bằng nhau: {3+j} − 2 = {diff_parts} (phần).\nBước 2: Giá trị một phần: {diff_val} : {diff_parts} = {value}.\nBước 3: Lượng bé ứng với 2 phần: {value} × 2 = {2*value}.\nKiểm tra: Lượng lớn = {value} × {3+j} = {(3+j)*value}; hiệu = {(3+j)*value} − {2*value} = {diff_val} (đúng).\nĐáp số: {2*value}.','diagram')
   vals=[(u,w) for u in range(1,61) for w in range(1,61) if F(u,w)==F(2,3+j) and u+w<40]
   list_str=', '.join(f'({u}, {w})' for u,w in vals)
   return Q(f'Hai số nguyên dương có tỉ số 2:{3+j}, tổng nhỏ hơn 40. Có bao nhiêu cặp?',len(vals),f'Bước 1: Rút gọn tỉ số 2:{3+j} về tối giản là {vals[0][0]}:{vals[0][1]} (tổng tối thiểu là {vals[0][0]+vals[0][1]}).\nBước 2: Nhân cả hai số lần lượt với k = 1, 2, 3, … sao cho tổng nhỏ hơn 40, ta được các cặp: {list_str}.\nBước 3: Đếm được tất cả {len(vals)} cặp.\nĐáp số: {len(vals)} cặp.','table')
  if d<2:return Q(f'{a} người cùng năng suất làm xong việc trong {b*2} ngày. {a*2} người cùng năng suất cần bao nhiêu ngày?',b,'Khối lượng không đổi;người gấp đôi thì thời gian bằng nửa.','unit')
  if d==2:return Q(f'x tỉ lệ thuận y, y={a} khi x={b}. Khi x={b*3},y=?',3*a,'Hệ số y/xkhông đổi;xgấp3,ycũng gấp3.','unit')
  return Q(f'xy={a*b*6},x,y nguyên dương,x<y. Có bao nhiêu cặp?',sum(1 for x in range(1,a*b*6+1) if (a*b*6)%x==0 and x<(a*b*6)//x),'Liệt kê các cặp ước không lặp,kiểm x<y.','table')
 if f in ['rectangle','triangle','trapezoid','circle','box','pyramid','solid']:
  l=8+2*j;w=4+j;h=3+j
  if f=='rectangle':
   kind=p.get('kind')
   if kind=='rhombus':return Q(f'Hình thoi có đường chéo {l} cm và {w} cm. Diện tích?',F(l*w,2),f'Bước 1: Hai đường chéo hình thoi vuông góc nên diện tích bằng nửa tích hai đường chéo: S = (d₁ × d₂) : 2.\nBước 2: S = ({l} × {w}) : 2 = {F(l*w,2)} (cm²).\nĐáp số: {F(l*w,2)} cm².','measure',formula=f'{l}*{w}/2')
   if d==0:
    if kind=='perimeter':
     return Q(f'Hình chữ nhật dài {l} cm, rộng {w} cm. Tính chu vi.',2*(l+w),f'Bước 1: Chu vi hình chữ nhật = (dài + rộng) × 2.\nBước 2: P = ({l} + {w}) × 2 = {l+w} × 2 = {2*(l+w)} (cm).\nĐáp số: {2*(l+w)} cm.','measure')
    return Q(f'Hình chữ nhật dài {l} cm, rộng {w} cm. Tính diện tích.',l*w,f'Bước 1: Hai kích thước cùng đơn vị cm; diện tích hình chữ nhật = dài × rộng.\nBước 2: S = {l} × {w} = {l*w} (cm²).\nĐáp số: {l*w} cm².','measure')
   if d==1:return Q(f'Sân hình chữ nhật {l} m × {w} m, khuyết góc 2 m × 3 m. Diện tích phần còn lại là bao nhiêu m²?',l*w-6,f'Bước 1: Diện tích sân ban đầu (hình lớn): {l} × {w} = {l*w} (m²).\nBước 2: Diện tích phần khuyết góc: 2 × 3 = 6 (m²).\nBước 3: Diện tích còn lại: {l*w} − 6 = {l*w-6} (m²).\nĐáp số: {l*w-6} m².','measure')
   if d==2:return Q(f'Hình chữ nhật chu vi {2*(l+w)} cm, chiều dài hơn chiều rộng {l-w} cm. Tìm diện tích (cm²).',l*w,f'Bước 1: Nửa chu vi (tổng chiều dài và chiều rộng): {2*(l+w)} : 2 = {l+w} (cm).\nBước 2: Áp dụng bài toán Tổng – Hiệu: chiều dài = ({l+w} + {l-w}) : 2 = {l} (cm); chiều rộng = {l} − {l-w} = {w} (cm).\nBước 3: Diện tích = {l} × {w} = {l*w} (cm²).\nĐáp số: {l*w} cm².','diagram')
   total=l+w;opts=[(x,total-x) for x in range(1,total) if x<total-x];best=max(x*y for x,y in opts);best_pair=max(opts,key=lambda pair:pair[0]*pair[1])
   return Q(f'Hình chữ nhật có các cạnh nguyên dương, dài hơn rộng, nửa chu vi (tổng chiều dài và chiều rộng) bằng {total}. Diện tích lớn nhất là bao nhiêu?',best,f'Bước 1: Liệt kê các cặp (rộng, dài) nguyên dương có tổng bằng {total} và rộng < dài: ' + ', '.join(f'({x} × {y} = {x*y})' for x,y in opts) + f'.\nBước 2: Hai cạnh càng gần nhau (nhưng không bằng nhau vì dài > rộng) thì tích càng lớn → chọn rộng = {best_pair[0]}, dài = {best_pair[1]}.\nBước 3: Diện tích lớn nhất = {best_pair[0]} × {best_pair[1]} = {best}.\nĐáp số: {best}.','table')
  if f=='triangle':
   mode=p.get('mode')
   if mode=='angles':
    if d==1:return Q(f'Tam giác có hai góc không kề với góc ngoài là{40+5*j}°và{60+5*j}°. Góc ngoài ấy?',100+10*j,'Góc ngoài bằng tổng hai góc trong không kề nó.','measure')
    if d==0:return Q(f'Tam giác có hai góc{40+5*j}°và{60+5*j}°. Góc còn?',80-10*j,'Tổng ba góc180°.','measure')
    return Q('Hai tam giác có hai cạnh tương ứng bằng nhau và góc xen giữa bằng nhau. Có đủ kết luận bằng nhau không? Nhập có/không.','có','Đúng điều kiện c.g.c,góc phải xen giữa hai cạnh.','measure')
   if mode=='isosceles':return Q(f'Tam giác cân có góc đỉnh{40+10*j}°. Mỗi góc đáy?',70-5*j,'Hai góc đáy bằng nhau,tổng bằng180trừ góc đỉnh.','measure')
   if mode=='inequality':return Q(f'Tam giác có cạnh3,{4+j},xnguyên dương. Có bao nhiêu giá trịx?',sum(1 for x in range(1,20) if abs(3-(4+j))<x<7+j),'Hiệu hai cạnh<x<tổng hai cạnh;đếm các số nguyên trong khoảng mở.','table')
   if d==1:return Q(f'Tam giác đáy {l} cm, cao {h} cm. Tăng gấp đôi đáy, giữ nguyên chiều cao, diện tích mới bằng bao nhiêu cm²?',l*h,f'Bước 1: Đáy mới sau khi tăng gấp đôi là: {l} × 2 = {2*l} (cm).\nBước 2: Áp dụng công thức S = (đáy × cao) : 2 = ({2*l} × {h}) : 2 = {l*h} (cm²).\n(Mẹo nhanh: Diện tích ban đầu là {F(l*h,2)} cm²; giữ chiều cao, đáy gấp 2 lần thì diện tích cũng gấp 2 lần = {l*h} cm².)\nĐáp số: {l*h} cm².','measure')
   if d==0:return Q(f'Tam giác đáy {l} cm, cao {h} cm. Tính diện tích (cm²).',F(l*h,2),f'Bước 1: Ghép hai tam giác bằng nhau tạo thành hình bình hành diện tích đáy × cao, nên diện tích 1 tam giác bằng một nửa: S = (đáy × cao) : 2.\nBước 2: Thay số: S = ({l} × {h}) : 2 = {l*h} : 2 = {F(l*h,2)} (cm²).\nĐáp số: {F(l*h,2)} cm².','measure',formula=f'{l}*{h}/2')
   if d==2:return Q(f'Tam giác diện tích {l*h} cm², đáy {l} cm. Chiều cao?',2*h,f'Bước 1: Từ công thức S = (đáy × cao) : 2, suy ngược lại: cao = (2 × S) : đáy.\nBước 2: Thay số: cao = (2 × {l*h}) : {l} = {2*l*h} : {l} = {2*h} (cm).\nKiểm tra ngược: ({l} × {2*h}) : 2 = {l*h} cm² (đúng).\nĐáp số: {2*h} cm.','measure')
   return Q(f'Hai tam giác cùng đáy, cao lần lượt {h} cm và {h+2} cm. Tổng diện tích {l*(h+1)} cm². Đáy chung dài bao nhiêu cm?',l,f'Bước 1: Đặt đáy chung là a. Tổng diện tích hai tam giác: (a × {h}) : 2 + (a × {h+2}) : 2 = a × ({h} + {h+2}) : 2 = a × {h+1}.\nBước 2: Suy ra đáy chung a = {l*(h+1)} : {h+1} = {l} (cm).\nKiểm tra ngược: ({l}×{h})/2 + ({l}×{h+2})/2 = {F(l*h,2)} + {F(l*(h+2),2)} = {l*(h+1)} cm² (đúng).\nĐáp số: {l} cm.','diagram')
  if f=='trapezoid':
   s_trap=F((l+w)*h,2)
   if d==1:return Q(f'Mảnh hình thang có hai đáy {l} m và {w} m, chiều cao {h} m, bớt đi một ô vuông 1 m² nằm bên trong. Diện tích phần còn lại là bao nhiêu m²?',s_trap-1,f'Bước 1: Tính diện tích cả hình thang: S = ({l} + {w}) × {h} : 2 = {l+w} × {h} : 2 = {s_trap} (m²).\nBước 2: Trừ phần ô vuông 1 m² nằm bên trong: {s_trap} − 1 = {s_trap-1} (m²).\nĐáp số: {s_trap-1} m².','measure')
   if d==0:return Q(f'Hình thang có hai đáy {l} m và {w} m, chiều cao {h} m. Tính diện tích (m²).',s_trap,f'Bước 1: Áp dụng công thức diện tích hình thang: S = (đáy lớn + đáy bé) × chiều cao : 2.\nBước 2: Tổng hai đáy = {l} + {w} = {l+w} (m).\nBước 3: S = {l+w} × {h} : 2 = {s_trap} (m²).\nĐáp số: {s_trap} m².','measure',formula=f'({l}+{w})*{h}/2')
   return Q(f'Hình thang có diện tích {(l+w)*h} m², chiều cao {2*h} m, đáy bé {w} m. Đáy lớn dài bao nhiêu m?',l,f'Bước 1: Từ S = (đáy lớn + đáy bé) × cao : 2, tìm tổng hai đáy trước: Tổng hai đáy = (2 × S) : cao = (2 × {(l+w)*h}) : {2*h} = {l+w} (m).\nBước 2: Đáy lớn = Tổng hai đáy − đáy bé = {l+w} − {w} = {l} (m).\nKiểm tra ngược: ({l} + {w}) × {2*h} : 2 = {(l+w)*h} m² (đúng).\nĐáp số: {l} m.','reverse')
  if f=='circle':
   r=a+1;pi=F(157,50)
   def dstr(val): return format(float(val), '.4f').rstrip('0').rstrip('.').replace('.',',')
   if d==0:return Q(f'Hình tròn bán kính {r} cm, lấy π = 3,14. Tính chu vi (cm).',2*pi*r,f'Bước 1: Công thức chu vi hình tròn khi biết bán kính r: C = 2 × r × 3,14.\nBước 2: Thay r = {r} cm: C = 2 × {r} × 3,14 = {2*r} × 3,14 = {dstr(2*pi*r)} (cm).\nĐáp số: {dstr(2*pi*r)} cm.','measure')
   if d==1:return Q(f'Hình tròn bán kính {r} cm, lấy π = 3,14. Tính diện tích (cm²).',pi*r*r,f'Bước 1: Công thức diện tích hình tròn: S = r × r × 3,14.\nBước 2: Thay r = {r} cm: S = {r} × {r} × 3,14 = {r*r} × 3,14 = {dstr(pi*r*r)} (cm²).\nĐáp số: {dstr(pi*r*r)} cm².','measure')
   if d==2:return Q(f'Hình tròn có chu vi {dstr(2*pi*r)} cm (tức {2*pi*r} cm), lấy π = 3,14. Tính bán kính (cm).',r,f'Bước 1: Từ công thức C = 2 × r × 3,14, suy ngược bán kính: r = C : (2 × 3,14) = C : 6,28.\nBước 2: Thay số: r = {dstr(2*pi*r)} : 6,28 = {r} (cm).\nKiểm tra ngược: 2 × {r} × 3,14 = {dstr(2*pi*r)} cm (đúng).\nĐáp số: {r} cm.','reverse')
   R=r+2;s_out=pi*R*R;s_in=pi*r*r;s_ring=s_out-s_in
   return Q(f'Hình vành khăn có bán kính ngoài {R} cm, bán kính trong {r} cm, lấy π = 3,14. Tính diện tích phần vành (cm²).',s_ring,f'Bước 1: Diện tích hình tròn ngoài (R = {R} cm): {R} × {R} × 3,14 = {dstr(s_out)} (cm²).\nBước 2: Diện tích hình tròn trong (r = {r} cm): {r} × {r} × 3,14 = {dstr(s_in)} (cm²).\nBước 3: Diện tích phần vành khăn = S ngoài − S trong = {dstr(s_out)} − {dstr(s_in)} = {dstr(s_ring)} (cm²).\nLưu ý: KHÔNG tính ({R} − {r})² × 3,14 vì đó là hình tròn bán kính 2 cm, không phải phần vành khăn.\nĐáp số: {dstr(s_ring)} cm².','measure')
  if f=='box':
   if p.get('prism'):
    return Q(f'Lăng trụ đứng đáy là tam giác vuông có hai cạnh góc vuông{a},{b};cao khối{h}. Thể tích?',F(a*b*h,2),'Diện tích tam giác đáy=a×b:2;rồi nhân cao khối.','measure')
   if d==0:return Q(f'Hình hộp chữ nhật dài {l} cm, rộng {w} cm, cao {h} cm. Tính thể tích (cm³).',l*w*h,f'Bước 1: Kiểm tra cả ba kích thước đã cùng đơn vị cm.\nBước 2: Công thức thể tích: V = dài × rộng × cao = {l} × {w} × {h} = {l*w*h} (cm³).\nĐáp số: {l*w*h} cm³.','measure',formula=f'{l}*{w}*{h}')
   if d==1:
    sxq=2*(l+w)*h;sday=l*w;stp=sxq+2*sday
    return Q(f'Hình hộp chữ nhật kích thước {l} cm × {w} cm × {h} cm. Tính diện tích toàn phần (cm²).',stp,f'Bước 1: Diện tích xung quanh (4 mặt bên): Sxq = 2 × ({l} + {w}) × {h} = {sxq} (cm²).\nBước 2: Diện tích hai mặt đáy: 2 × ({l} × {w}) = 2 × {sday} = {2*sday} (cm²).\nBước 3: Diện tích toàn phần = Sxq + 2 × Sđáy = {sxq} + {2*sday} = {stp} (cm²).\nĐáp số: {stp} cm².','measure')
   if d==2:return Q(f'Hình hộp chữ nhật có thể tích {l*w*h} cm³, đáy dài {l} cm và rộng {w} cm. Chiều cao là bao nhiêu cm?',h,f'Bước 1: Diện tích mặt đáy: Sđáy = {l} × {w} = {l*w} (cm²).\nBước 2: Từ V = Sđáy × cao, suy ra cao = V : Sđáy = {l*w*h} : {l*w} = {h} (cm).\nKiểm tra ngược: {l} × {w} × {h} = {l*w*h} cm³ (đúng).\nĐáp số: {h} cm.','reverse')
   return Q(f'Hộp chữ nhật không nắp có đáy dài {l} cm, rộng {w} cm và chiều cao {h} cm. Diện tích vật liệu làm hộp (không tính mép dán)?',l*w+2*h*(l+w),f'Bước 1: Vì hộp KHÔNG NẮP nên chỉ tính 1 mặt đáy + 4 mặt bên.\nBước 2: Diện tích 1 mặt đáy = {l} × {w} = {l*w} (cm²).\nBước 3: Diện tích 4 mặt bên (diện tích xung quanh) = 2 × ({l} + {w}) × {h} = {2*h*(l+w)} (cm²).\nBước 4: Tổng diện tích vật liệu = {l*w} + {2*h*(l+w)} = {l*w+2*h*(l+w)} (cm²).\nĐáp số: {l*w+2*h*(l+w)} cm².','measure')
  if f=='pyramid':
   if d<2:return Q(f'Chóp đáy vuông cạnh{2*a}cm,cao vuông góc đáy{3*b}cm. Thể tích?',4*a*a*b,'V=Sđáy×h:3.','measure',formula=f'({2*a})**2*{3*b}/3')
   return Q(f'Chóp có V={a*a*b},đáy vuông cạnh{a}. Cao khối?',3*b,'Cao=3V:Sđáy,không dùng đường cao mặt bên.','reverse')
  pi=F(157,50);r=a;h=b
  if d==0:return Q(f'Trụ bán kính{r},cao{h}cm,π=3,14. Thể tích?',pi*r*r*h,'V=πr²h.','measure')
  if d==1:return Q(f'Nón bán kính{r},cao{3*h}cm,π=3,14. Thể tích?',pi*r*r*h,'V=πr²h:3.','measure')
  if d==2:return Q(f'Cầu bán kính{3*r}cm,π=3,14. Thể tích?',36*pi*r**3,'V=4πR³:3.','measure')
  return Q(f'Trụ và nón có cùng bán kính{r},cao{h}. Thể tích trụ gấp mấy lần nón?',3,'Cùng Sđáy,cao;hệ số thể tích nón là1/3.','diagram')
 if f in ['data','statistics','chance','probability','conditional']:
  if f=='chance':
   return Q(['Hộp chỉ có bi đỏ. Rút xanh là chắc chắn,có thể hay không thể?','Hộp có bi đỏ và bi xanh. Chắc chắn lượt tới rút đỏ không? Nhập có/không.','Đã ra đỏ ba lần,đều bỏ lại và trộn. Lượt sau buộc phải xanh không? Nhập có/không.','Có thể xảy ra có đồng nghĩa chắc chắn xảy ra không? Nhập có/không.'][d],['không thể','không','không','không'][d],'Dựa vào những vật có trong hộp;quá khứ không ép kết quả lượt tiếp theo.','data')
  if f=='data':
   vals=[6+2*j,10+2*j,8+2*j];scale=p.get('scale',2)
   if d==0:return Q(f'Biểu đồ tranh có quy ước 1 ký hiệu = {scale} vật. Hỏi {a+2} ký hiệu ứng với bao nhiêu vật?',scale*(a+2),f'Bước 1: Đọc chú giải tỉ lệ: mỗi ký hiệu biểu diễn {scale} vật.\nBước 2: Nhân số ký hiệu với giá trị mỗi ký hiệu: {a+2} × {scale} = {scale*(a+2)} (vật).\nĐáp số: {scale*(a+2)} vật.','data')
   if d==1:return Q(f'Bảng số liệu ghi ba nhóm lần lượt là {vals[0]}, {vals[1]}, {vals[2]} vật. Tổng số vật của cả ba nhóm là bao nhiêu?',sum(vals),f'Bước 1: Các nhóm đều đo cùng một đại lượng nên cộng trực tiếp.\nBước 2: {vals[0]} + {vals[1]} + {vals[2]} = {sum(vals)} (vật).\nĐáp số: {sum(vals)} vật.','data')
   if d==2:return Q(f'Ba nhóm có tổng {sum(vals)} vật, trong đó nhóm 1 có {vals[0]} vật, nhóm 2 có {vals[1]} vật. Hỏi nhóm 3 có bao nhiêu vật?',vals[2],f'Bước 1: Tổng số vật của nhóm 1 và nhóm 2: {vals[0]} + {vals[1]} = {vals[0]+vals[1]} (vật).\nBước 2: Số vật của nhóm 3 = Tổng − hai nhóm đã biết = {sum(vals)} − {vals[0]+vals[1]} = {vals[2]} (vật).\nĐáp số: {vals[2]} vật.','reverse')
   return Q(f'Bảng ghi nhóm A có {vals[0]}, nhóm B có {vals[1]}, nhóm C có {vals[2]}. Có đủ dữ liệu để chắc chắn mọi nhóm khác ngoài bảng đều ít hơn B không? Nhập có/không.','không',f'Bước 1: B ({vals[1]}) là nhóm lớn nhất trong ba nhóm A, B, C đã ghi trong bảng.\nBước 2: Bảng không có thông tin gì về các nhóm khác ngoài bảng, nên không thể khẳng định chắc chắn về chúng.\nĐáp số: không.','data')
  if f=='statistics':
   if p.get('grouped'):
    centers=[5,15];freq=[2+j,3+j];n=sum(freq);mean=F(sum(x*y for x,y in zip(centers,freq)),n);variance=F(sum(y*(F(x)-mean)**2 for x,y in zip(centers,freq)),n)
    if d<2:return Q(f'Mẫu ghép nhóm có trung điểm5,15 với tần số{freq[0]},{freq[1]}. Trung bình theo trung điểm là bao nhiêu?',mean,'Nhân từng trung điểm với tần số,cộng rồi chia tổng tần số;đây là giá trị xấp xỉ từ bảng.','data')
    if d==2:return Q(f'Trung điểm5,15,tần số{freq[0]},{freq[1]}. Phương sai chia tổng tần số,theo trung điểm?',variance,f'Trung bình{mean};tính tổng tần số×bình phương độ lệch,chia{n}.','data')
    return Q('Từ bảng ghép nhóm,giá trị trung bình tính bằng trung điểm có nhất thiết đúng bằng trung bình dữ liệu gốc không? Nhập có/không.','không','Những số khác nhau trong cùng khoảng cho cùng bảng ghép nhóm;trung điểm là phép ước lượng.','table')
   vals=[a,a+2,a+4]
   if d==0:return Q(f'Mẫu{vals}. Trung bình?',a+2,'Cộng3giá trị rồi chia3.','data')
   if d==1:return Q(f'Mẫu{[a+4,a,a+2]}. Trung vị?',a+2,'Sắp tăng rồi lấy số giữa.','data')
   if d==2:return Q(f'Mẫu{vals}. Phương sai theo quy ước chia n?',F(8,3),'Trung bìnhởgiữa,độ lệch-2,0,2;bình phươngcộng8,chia3.','data')
   return Q(f'Mẫu{vals}. Cộng{b}vào mọi giá trị. Phương sai mới bằng mấy lần phương sai cũ?',1,'Mỗi giá trị và trung bình cùng tịnh tiến;độ lệch không đổi.','data')
  if f=='conditional':
   totalA=60;totalB=40;rateA=F(2+j,100);rateB=F(5+j,100);pa=F(3,5);joint=pa*rateA;prob=joint+F(2,5)*rateB
   if d==1:return Q(f'NhómA60%,lỗi{2+j}%;B40%,lỗi{5+j}%. Với1000sản phẩm,theo các tỉ lệ này số lỗi kỳ vọng bao nhiêu?',1000*prob,'Tính xác suất lỗi theo toàn phần,rồi nhân1000. Đây là kỳ vọng,không bảo đảm đúng số lỗi mỗi lô.','data')
   if d==0:return Q(f'NhómAchiếm60%,lỗi{2+j}%;nhómB40%,lỗi{5+j}%. Xác suất một sản phẩm lấy ngẫu nhiên bị lỗi?',prob,'Phân hoạch theo hai nhóm,cộng hai xác suất đồng thời.','data')
   if d==2:return Q(f'NhómA60%,lỗi{2+j}%;B40%,lỗi{5+j}%. Biết sản phẩm bị lỗi,xác suất nó thuộc A?',joint/prob,'Bayes:tửP(A)P(lỗi|A),mẫuP(lỗi)theo toàn phần.','data')
   return Q('Có P(A|B)=1/2. Chỉ dữ kiện đó đủ suy P(B|A)=1/2không? Nhập có/không.','không','Cần biết các xác suất nền;đảo điều kiện không giữ nguyên giá trị nói chung.','table')
  mode=p.get('mode');n=10+2*j;win=3+j
  if mode=='empirical':
   if d<2:return Q(f'Thực hiện {n} lần thử, thấy có {win} lần thành công. Tính xác suất thực nghiệm (tần số tương đối) của sự kiện thành công.',F(win,n),f'Bước 1: Xác suất thực nghiệm = (Số lần sự kiện xảy ra) / (Tổng số lần thử).\nBước 2: Thay số: {win}/{n}' + (f', rút gọn thành {F(win,n)}.' if F(win,n).denominator!=n else '.') + f'\nĐáp số: {F(win,n)}.','data')
   return Q(f'Xác suất thực nghiệm đo được là {win}/{n}. Kết quả đó có bảo đảm chắc chắn lượt thử tiếp theo sẽ thành công không? Nhập có/không.','không',f'Bước 1: Xác suất thực nghiệm {win}/{n} chỉ mô tả tỉ lệ đã xảy ra trong {n} lần thử vừa qua.\nBước 2: Mỗi lượt thử ngẫu nhiên tiếp theo vẫn có thể thành công hoặc không, dữ liệu cũ không ép kết quả lượt sau.\nĐáp số: không.','data')
  if mode=='independent':
   if d<2:return Q(f'Hai biến cố A và B độc lập. P(A)={F(a,a+3)}, P(B)=1/2. Tính P(A∩B).',F(a,2*(a+3)),'Độc lập nên nhân hai xác suất.','data')
   if d==2:return Q(f'P(A)=1/2,P(B)=1/3,P(A∩B)=1/6. P(A∪B)?',F(2,3),'Cộng hai xác suất rồi trừ giao đã đếm hai lần.','data')
   return Q('A,Bxung khắc và đều có xác suất dương. Chúng độc lập không? Nhập có/không.','không','Giao có xác suất0nhưng tích hai xác suất dương,khác nhau.','table')
  if d==0:return Q(f'Rút đều một thẻ trong1đến{n}. Xác suất thẻ chẵn?',F(1,2),'Có n/2sốchẵn trong nsố đồng khả năng.','data')
  if d==1:return Q(f'Hộp có{win}biđỏ và{n-win}bixanh. Rút đều một bi,xác suất đỏ?',F(win,n),'Đếm số bi thuận lợi/tổng bi,các bi đồng khả năng.','data')
  if d==2:return Q(f'Có{win}biđỏ,{n-win}bixanh. Rút hai bi không hoàn lại. Xác suất cả hai đỏ?',F(win*(win-1),n*(n-1)),'Lần1đỏ win/n,lần2còn(win-1)/(n-1);nhân theo chuỗi.','data')
  return Q('Tung hai xúc xắc cân đối độc lập. Xác suất tổng bằng7?',F(1,6),'Có36cặp có thứ tự đồng khả năng,6cặp tổng7;không coi11tổng khả dĩ là đồng khả năng.','table')
 if f in ['signed','root','gcd','sets']:
  if f=='signed':
   if p.get('mode')=='absolute':
    if d==1:return Q(f'Trên trục số, khoảng cách từ −{a+5} đến {b} là bao nhiêu đơn vị?',a+5+b,f'Bước 1: Điểm −{a+5} nằm bên trái gốc 0 và cách 0 một đoạn bằng |−{a+5}| = {a+5} đơn vị.\nBước 2: Điểm {b} nằm bên phải gốc 0 và cách 0 một đoạn bằng {b} đơn vị.\nBước 3: Vì hai điểm nằm ở hai phía của 0 nên khoảng cách giữa chúng bằng tổng hai đoạn: {a+5} + {b} = {a+5+b} (đơn vị).\nĐáp số: {a+5+b}.','diagram')
    if d==0:return Q(f'Tính |−{a+5}|.',a+5,f'Bước 1: Giá trị tuyệt đối của một số là khoảng cách từ điểm biểu diễn số đó đến gốc 0 trên trục số (luôn không âm).\nBước 2: Điểm −{a+5} cách gốc 0 đúng {a+5} đơn vị nên |−{a+5}| = {a+5}.\nĐáp số: {a+5}.','diagram')
    return Q(f'Có bao nhiêu {"số nguyên" if g==6 else "số thực"} x thỏa mãn |x| = {a+5}?',2,f'Bước 1: |x| = {a+5} nghĩa là điểm x cách gốc 0 đúng {a+5} đơn vị trên trục số.\nBước 2: Có đúng hai điểm như vậy: một điểm bên trái là x = −{a+5} và một điểm bên phải là x = {a+5}.\nĐáp số: 2 số.','table')
   if d==0:
    ans=b-a-5
    return Q(f'Tính −{a+5} + {b}.',ans,f'Bước 1: Đây là phép cộng hai số nguyên khác dấu (âm {a+5} và dương {b}).\nBước 2: Lấy hiệu hai phần số tự nhiên: {a+5} − {b} = {a+5-b}.\nBước 3: Vì {a+5} > {b} nên kết quả giữ dấu âm của −{a+5}: −{a+5} + {b} = {ans}.\nĐáp số: {ans}.','diagram')
   if d==1:
    ans=b+3-a
    return Q(f'Nhiệt độ hiện tại là −{a}°C, sau đó tăng thêm {b+3}°C. Nhiệt độ mới là bao nhiêu °C?',ans,f'Bước 1: Nhiệt độ tăng thêm nên ta thực hiện phép cộng: (−{a}) + {b+3}.\nBước 2: Hai số khác dấu, lấy {b+3} − {a} = {ans}; vì {b+3} > {a} nên giữ dấu dương.\nĐáp số: {ans}°C.','diagram')
   if d==2:
    ans=a-b-6
    return Q(f'Tìm số nguyên x biết: x − {a} = −{b+6}.',ans,f'Bước 1: Muốn tìm số bị trừ x, ta lấy hiệu cộng với số trừ (chuyển −{a} sang vế phải thành +{a}): x = −{b+6} + {a}.\nBước 2: Tính phép cộng hai số nguyên khác dấu: x = −({b+6} − {a}) = {ans}.\nKiểm tra ngược: {ans} − {a} = −{b+6} (đúng).\nĐáp số: {ans}.','reverse')
   bound=a+2;vals=list(range(-(bound-1),bound))
   return Q(f'Có bao nhiêu số nguyên x để |x|<{bound}?',2*bound-1,f'Bước 1: |x| < {bound} nghĩa là số nguyên x nằm hẳn giữa −{bound} và {bound} (không lấy hai đầu mút −{bound} và {bound}).\nBước 2: Liệt kê các số nguyên thỏa mãn: ' + ', '.join(str(u) for u in vals) + f'.\nBước 3: Đếm tất cả có {len(vals)} số nguyên.\nĐáp số: {len(vals)} số.','table')
  if f=='root':
   cube=p.get('mode')=='cube'
   if cube and d==1:return Q(f'Một khối lập phương có thể tích {a**3} cm³. Cạnh dài bao nhiêu cm?',a,f'Cạnh nhân với chính nó ba lần cho thể tích. Vì {a}³ = {a**3} nên cạnh dài {a} cm.','reverse')
   if cube and d==2:return Q(f'Căn bậc ba của (2x + 1) bằng −{2*a+1}. Tìm x.',(-((2*a+1)**3)-1)//2,'Lập phương hai vế để bỏ dấu căn, rồi trừ 1 và chia 2. Phép lập phương bảo toàn dấu.','reverse')
   if cube and d==3:return Q(f'Có bao nhiêu số nguyên n sao cho căn bậc ba của n lớn hơn −{a} và nhỏ hơn {a+1}?',(a+1)**3+a**3-1,'Lập phương hai mốc. Đếm các số nguyên nằm hẳn giữa hai kết quả, bỏ cả hai đầu.','table')
   if d==0:return Q(f'Tính {"căn bậc ba của" if cube else "căn bậc hai số học của"} {-(a+2)**3 if cube else (a+2)**2}.',-(a+2) if cube else a+2,'Dùng định nghĩa,kiểm bằng lũy thừa thích hợp.','reverse')
   if d==1:return Q(f'Tính √({-(a+3)})² (căn bao toàn bộ bình phương).',a+3,'√(x²)=|x|.','group')
   if d==2:return Q(f'Phương trình x²={a*a} có mấy nghiệm thực?',2,f'Nghiệm±{a};căn số học chỉ lấy số không âm,nhưng phương trình lấy cả hai.','table')
   return Q(f'Có bao nhiêu số nguyên x để √(x-{a}) xác định và x<{a+6}?',6,f'Điều kiện x≥{a};x={a},…,{a+5}.','table')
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
   if d==1:return Q(f'Hai đèn chớp theo chu kỳ {x} giây và {y} giây, cùng chớp lúc 0 giây. Sau ít nhất bao nhiêu giây hai đèn lại cùng chớp?',lcm,f'Bước 1: Thời điểm cùng chớp lần kế tiếp phải chia hết cho cả {x} và {y}, và nhỏ nhất khác 0 → đó chính là BCNN({x}, {y}).\nBước 2: Phân tích {x} = {pfac(x)} và {y} = {pfac(y)} ⇒ BCNN({x}, {y}) = {lcm}.\nĐáp số: {lcm} giây.','pattern')
   if d==2:return Q(f'Có {x} chiếc bút và {y} quyển vở, cần chia đều vào nhiều phần quà giống nhau nhất và không dư. Chia được nhiều nhất bao nhiêu phần quà?',gcd,f'Bước 1: Chia đều không dư vào nhiều phần nhất nghĩa là số phần quà phải là ước chung lớn nhất của {x} và {y}: ƯCLN({x}, {y}).\nBước 2: Phân tích {x} = {pfac(x)} và {y} = {pfac(y)} ⇒ ƯCLN({x}, {y}) = {gcd}.\nKiểm tra: Mỗi phần có {x//gcd} bút và {y//gcd} vở (không dư).\nĐáp số: {gcd} phần quà.','table')
   return Q(f'Biết ƯCLN của hai số là {gcd}, BCNN là {lcm} và một trong hai số là {x}. Tìm số còn lại.',y,f'Bước 1: Dùng tính chất quan trọng: Tích hai số = ƯCLN × BCNN = {gcd} × {lcm} = {gcd*lcm}.\nBước 2: Số còn lại = ({gcd} × {lcm}) : {x} = {gcd*lcm} : {x} = {y}.\nKiểm tra ngược: ƯCLN({x}, {y}) = {gcd}, BCNN({x}, {y}) = {lcm} (đúng).\nĐáp số: {y}.','reverse')
  A=set(range(1,a+4));B=set(range(a,a+6))
  fmt_set=lambda s:'{'+', '.join(map(str,sorted(s)))+'}'
  if d==0:return Q(f'A = {fmt_set(A)}, B = {fmt_set(B)}. Giao của A và B có bao nhiêu phần tử?',len(A&B),f'Bước 1: Giao A ∩ B gồm các phần tử thuộc ĐỒNG THỜI cả A và B.\nBước 2: Liệt kê các phần tử chung: A ∩ B = {fmt_set(A&B)}.\nBước 3: Đếm được {len(A&B)} phần tử.\nĐáp số: {len(A&B)} phần tử.','table')
  if d==1:return Q(f'A = {fmt_set(A)}, B = {fmt_set(B)}. Hợp của A và B có bao nhiêu phần tử?',len(A|B),f'Bước 1: Hợp A ∪ B gồm mọi phần tử thuộc A hoặc B, mỗi phần tử chỉ viết MỘT lần (không đếm lặp).\nBước 2: A ∪ B = {fmt_set(A|B)}, gồm {len(A|B)} phần tử.\n(Kiểm tra bằng công thức: |A| + |B| − |A ∩ B| = {len(A)} + {len(B)} − {len(A&B)} = {len(A|B)}.)\nĐáp số: {len(A|B)} phần tử.','table')
  if d==2:return Q(f'Tập A có {len(A)} phần tử, tập B có {len(B)} phần tử, phần giao A ∩ B có {len(A&B)} phần tử. Có bao nhiêu phần tử chỉ thuộc ĐÚNG MỘT trong hai tập?',len(A^B),f'Bước 1: Số phần tử chỉ thuộc A (không thuộc B): {len(A)} − {len(A&B)} = {len(A)-len(A&B)}.\nBước 2: Số phần tử chỉ thuộc B (không thuộc A): {len(B)} − {len(A&B)} = {len(B)-len(A&B)}.\nBước 3: Tổng số phần tử chỉ thuộc đúng một tập: {len(A)-len(A&B)} + {len(B)-len(A&B)} = {len(A^B)}.\nĐáp số: {len(A^B)} phần tử.','table')
  return Q('Phủ định mệnh đề “Mọi số trong A đều chẵn” là gì? Nhập A hoặc B. A: có ít nhất một số trong A không chẵn. B: mọi số trong A đều lẻ.','A','Bước 1: Câu “Mọi số trong A đều chẵn” bị sai ngay khi chỉ cần tìm được MỘT số trong A không chẵn (phản ví dụ).\nBước 2: Không cần mọi số trong A đều lẻ (ví dụ A = {2, 3} đã làm mệnh đề gốc sai nhưng không phải mọi số đều lẻ).\nĐáp số: A.','table')
 if f in ['linear','system','inequality','region','polynomial','identity','factor','rational','quadratic','parabola','quadraticfunction','quadsign']:
  if f=='linear':
   x=4+j;coef=a+1;const=b
   if d==1:return Q(f'Một số nhân{coef}rồi thêm{const}được{coef*x+const}. Số ban đầu?',x,'Gọi số ban đầu x,lập phương trình từ câu chuyện rồi đi ngược.','diagram')
   if d==0:return Q(f'Giải phương trình {coef}x+{const}={coef*x+const}.',x,'Trừ hằng số hai vế,rồi chia hệ số khác0;thay lại.','reverse')
   if d==2:return Q(f'Vé Agiá20nghìn,Vé Bgiá30nghìn. Mua{10+j}vé,tổng{20*(10+j)+10*x}nghìn. Có mấy vé B?',x,'Gọi số vé B là x;vé A= tổng vé-x;lập phương trình chi phí.','diagram')
   return Q(f'Phương trình ({a}m-{a*b})x={a}. Giá trị nào của m làm phương trình vô nghiệm?',b,'Hệ số x=0nhưng vế phải khác0thì vô nghiệm.','table')
  if f=='system':
   x=4+j;y=3+j
   if d==0:return Q(f'Giải hệ x+y={x+y},x-y=1.',[x,y],'Cộng hai phương trình tìm2x,rồi thế.','reverse',['x','y'])
   if d==1:return Q(f'Hai loại vé giá20và30nghìn,tổng{x+y}vé,tổng{20*x+30*y}nghìn. Tìm số vé loại20và30.',[x,y],'Gọi hai số lượng,lập hệ tổng số vé và tổng tiền.','diagram',['Vé 20','Vé 30'])
   if d==2:return Q(f'Hệ x+y={a},2x+2y=m. Giá trị m để hệ có vô số nghiệm?',2*a,'Phương trình hai phải bằng2lần phương trình một.','table')
   return Q('Hệ x+y=2,2x+2y=5 có bao nhiêu nghiệm?',0,'Nhân phương trình đầu2cho vế trái giống phương trình sau nhưng vế phải4≠5.','table')
  if f=='inequality':
   if d==0:return Q(f'-{a}x<{a*b} tương đương x>c. c=?',-b,'Chia cho số âm phải đổi chiều.','reverse')
   if d==1:return Q(f'Có bao nhiêu số nguyên x thỏa -{a}≤x≤{b}?',a+b+1,'Đếm cả hai đầu:phải-trái+1.','table')
   if d==2:return Q(f'Giải {a}x+{b}≤{a*(j+5)+b}. Nghiệm có dạng x≤c,c=?',j+5,'Bớt hằng số và chia số dương.','reverse')
   return Q(f'Có bao nhiêu số nguyên x thỏa |x-{a}|<{b}?',2*b-1,'Khoảng mở(a-b,a+b)chứa2b-1số nguyên.','table')
  if f=='region':
   if d<2:return Q(f'Điểm({a};{b})có thuộc miền x+y≤{a+b-1} không? Nhập có/không.','không','Thay cả hai tọa độ,tổng vượt biên một đơn vị.','table')
   bound=5+j;pts=[(x,y) for x in range(bound+1) for y in range(bound+1) if x+y<=bound]
   if d==2:return Q(f'Với x,ynguyên không âm,x+y≤{bound},có bao nhiêu cặp?',len(pts),'Liệt kê theo x:từng hàng có(bound-x+1)giá trị y.','table')
   return Q(f'x,y≥0,x+y≤{bound}. Giá trị lớn nhất của2x+y?',2*bound,'2x+y≤2(x+y)≤2bound,dấu bằng khi y=0,x=bound.','diagram')
  if f=='polynomial':
   if p.get('mode')=='many' and d==0:return Q(f'{a}xy+{b}xycó hệ sốxybằng?',a+b,'Chỉ cộng hệ số các hạng có cùng phần biếnxy.','group')
   if p.get('mode')=='many' and d==1:return Q(f'P(x,y)={a}x²y−{b}xy. TínhP(2,3).',12*a-6*b,'Thay cảx=2,y=3;giữ thứ tự lũy thừa rồi nhân.','group')
   if d==0:return Q(f'Thu gọn {a}x²+{b}x². Hệ số của x²?',a+b,'Hai hạng đồng dạng,cộng hệ số.','group')
   if d==1:return Q(f'P(x)={a}x²-{b}x+1. Tính P(2).',4*a-2*b+1,'Thay x=2rồi đúng thứ tự phép tính.','group',formula=f'{a}*4-{b}*2+1')
   if d==2:return Q(f'P(x)=({a}x²+3x)-({a}x²-{b}x). Bậc của P?',1,'Bậc2triệt tiêu,còn(3+b)x,hệ số khác0.','group')
   return Q(f'P(x)=mx²+({a}m-{a*b})x+1. Giá trị m để P là hằng số có tồn tại không? Nhập có/không.','không','Hệ sốx²bằng0đòi m=0,khi đó hệ sốx=-a*b≠0;không thể cùng triệt tiêu.','table')
  if f=='identity':
   if d==0:return Q(f'(x+{a})²=x²+bx+{a*a}. b=?',2*a,'Hạng giữa2ax.','group')
   if d==1:return Q(f'Tính gọn {100+a}²-{100-a}².',400*a,'Hiệu hai bình phương=(hiệu)(tổng).','group',formula=f'({100+a})**2-({100-a})**2')
   if d==2:return Q(f'x²+{2*a}x+{a*a}=0 có nghiệm x=?',-a,'Viết thành(x+a)²=0.','reverse')
   return Q(f'Giá trị nhỏ nhất của x²-{2*a}x+{a*a+1} trên R?',1,'Hoàn thành bình phương:(x-a)²+1≥1,dấu bằng tại x=a.','group')
  if f=='factor':
   if d==0:return Q(f'x²-{a*a}=(x-{a})(x+b). b=?',a,'Hiệu hai bình phương.','group')
   if d==1:return Q(f'x²-{a}x=0. Có bao nhiêu nghiệm thực phân biệt?',2,'x(x-a)=0,hai nghiệm0và a≠0.','table')
   if d==2:return Q(f'Giải (x-{a})(x-{b})=0. Nhập hai nghiệm tăng dần.',[a,b],'Một tích bằng0khi ít nhất một nhân tử bằng0.','reverse',['Nghiệm nhỏ','Nghiệm lớn'])
   return Q(f'Với xnguyên,x²-{a}x=0vàx>0. Tổng mọi nghiệm thỏa?',a,'Nghiệm0và a,chỉ giữ a>0.','table')
  if f=='rational':
   if d==0:return Q(f'Phân thức (x²-{a*a})/(x-{a})không xác định tại x=?',a,'Mẫu ban đầu bằng0tại x=a.','table')
   if d==1:return Q(f'Tính (x²-{a*a})/(x-{a})tại x={a+2}.',2*a+2,'Điều kiệnx≠a,rút gọn x+a rồi thay.','group')
   if d==2:return Q(f'(x²-{a*a})/(x-{a})={2*a}. Có nghiệm thực thỏa điều kiện không? Nhập có/không.','không','Rút gọn cho x=a,nhưng giá trị này bị loại bởi mẫu ban đầu.','table')
   return Q(f'Với xnguyên,0≤x≤{a+4},phân thức (x²-{a*a})/(x-{a})là số nguyên. Có bao nhiêu xhợp lệ?',a+4,'Mọi giá trị nguyên trong khoảng chox+a nguyên,trừ duy nhất x=a;ban đầu a+5giá trị.','table')
  if f=='quadratic':
   if d==0:return Q(f'Giải x²-{a+b}x+{a*b}=0. Hai nghiệm tăng dần?', [a,b],'Phân tích(x-a)(x-b)=0.','reverse',['Nghiệm nhỏ','Nghiệm lớn'])
   if d==1:return Q(f'Hai nghiệm của x²-{a+b}x+{a*b}=0. Tổng bình phương hai nghiệm?',a*a+b*b,'Viète:S²-2P.','group')
   if d==2:return Q(f'x²-2x+m=0 có nghiệm kép khi m=?',1,'Biệt thức4-4m=0.','reverse')
   return Q(f'x²-{a+b}x+{a*b}=0,có hai nghiệm. Giá trị 1/x1+1/x2?',F(a+b,a*b),'Tổng nghịch đảo=S/P,cầnP≠0ởđây thỏa.','group')
  if f=='parabola':
   if d==0:return Q(f'y={a}x². Khi x=-{b},y=?',a*b*b,'Bình phương số âm trước,rồi nhân hệ số.','group')
   if d==1:return Q(f'Điểm({b};{a*b*b})thuộc y=cx². c=?',a,'Thay tọa độ,chia tung độ cho bình phương hoành độ khác0.','reverse')
   if d==2:return Q(f'y={a}x² và y={a*b*b} có bao nhiêu giao điểm?',2,'x=±b,hai điểm phân biệt.','table')
   return Q(f'Tổng hoành độ tất cả giao điểm y={a}x² với y={a*b*b} là bao nhiêu?',0,'Hai giao điểm đối xứng qua Oy;hoành độ b,-b.','diagram')
  if f=='quadraticfunction':
   if d==0:return Q(f'y=x²-{2*a}x+{a*a-1}. Đỉnh có tọa độ gì?',[a,-1],'Hoàn thành bình phương(x-a)²-1.','group',['Hoành độ','Tung độ'])
   if d==1:return Q(f'Giá trị nhỏ nhất của x²-{2*a}x+{a*a+3} trên R?',3,'(x-a)²+3≥3.','group')
   if d==2:return Q(f'Giá trị lớn nhất của -x²+{2*a}x+{b} trên R?',a*a+b,'-(x-a)²+a²+b≤a²+b.','group')
   return Q(f'Giá trị nhỏ nhất (x-{a})² trên đoạn[{a+1};{a+3}]?',1,'Đỉnh x=aởngoài đoạn;điểm gần đỉnh nhất làa+1,giá trị1.','diagram')
  if d==0:return Q(f'(x-{a})(x-{b})<0tương đương l<x<r. Tìm l,r.',[a,b],'Hệ số đầu dương,âm giữa hai nghiệm.','table',['l','r'])
  if d==1:return Q(f'Có bao nhiêu số nguyên x để (x-{a})(x-{b+3})<0?',b+3-a-1,'Đếm số nguyên giữa hai nghiệm,không lấy biên.','table')
  if d==2:return Q(f'(x-{a})²<0có bao nhiêu nghiệm thực?',0,'Bình phương không âm.','table')
  return Q(f'Tam thức x²-{2*a}x+m không âm với mọi x thực khi m≥c. c=?',a*a,'Hoàn thành bình phương:(x-a)²+m-a²;min tại a.','group')
 if f in ['angle','quadrilateral','symmetry','midpoint','pythagoras','similar','righttrig','circlegeometry','polygon','space']:
  if f=='angle' and g==3:
   if d==0:return Q(f'Một hình tròn có bán kính {a} cm. Đường kính dài bao nhiêu cm?',2*a,f'Đường kính gồm hai bán kính, mỗi bán kính {a} cm.','measure')
   if d==1:return Q(f'Đường kính AB dài {2*a} cm. Tâm O nằm giữa A và B. OA dài bao nhiêu cm?',a,'Tâm là trung điểm của đường kính nên chia chiều dài AB cho hai.','measure')
   if d==2:return Q(f'Vẽ hai đường tròn cùng tâm, bán kính {a} cm và {a+b} cm. Trên cùng một tia từ tâm, khoảng cách giữa hai giao điểm với hai đường tròn là bao nhiêu cm?',b,'Hai đoạn cùng điểm đầu và cùng hướng. Lấy bán kính lớn trừ bán kính nhỏ.','measure')
   return Q('An nói mọi đoạn nối hai điểm khác nhau trên đường tròn đều là đường kính. Vẽ thử hai điểm gần nhau và nối lại. An nói đúng không? Nhập có hoặc không.','không','Chỉ đoạn nối hai điểm trên đường tròn và đi qua tâm mới là đường kính.','measure')
  if f=='angle':
   theta=40+10*j
   if d==0:return Q(f'Hai góc kề bù, biết một góc bằng {theta}°. Góc còn lại bằng bao nhiêu độ?',180-theta,f'Bước 1: Hai góc kề bù có tổng số đo bằng 180°.\nBước 2: Góc còn lại = 180° − {theta}° = {180-theta}°.\nKiểm tra: {theta}° + {180-theta}° = 180° (đúng).\nĐáp số: {180-theta}°.','measure')
   if d==1:return Q(f'Hai đường thẳng song song bị cắt bởi một đường thẳng thứ ba. Góc đồng vị với góc {theta}° có số đo bao nhiêu độ?',theta,f'Bước 1: Khi một đường thẳng cắt hai đường thẳng SONG SONG, hai góc ở vị trí đồng vị luôn bằng nhau.\nBước 2: Do đó góc đồng vị với góc {theta}° cũng có số đo bằng {theta}°.\nĐáp số: {theta}°.','measure')
   if d==2:return Q(f'Góc bẹt (180°) được chia thành 3 góc kề nhau theo tỉ lệ 1 : 2 : 3. Góc lớn nhất bằng bao nhiêu độ?',90,f'Bước 1: Góc bẹt có số đo 180°. Tổng số phần bằng nhau: 1 + 2 + 3 = 6 (phần).\nBước 2: Mỗi phần ứng với: 180° : 6 = 30°.\nBước 3: Góc lớn nhất chiếm 3 phần: 30° × 3 = 90° (góc vuông).\nKiểm tra: 30° + 60° + 90° = 180° (đúng).\nĐáp số: 90°.','diagram')
   return Q('Một đường thẳng cắt hai đường thẳng phân biệt trong mặt phẳng tạo ra một cặp góc đồng vị bằng nhau. Có đủ kết luận hai đường thẳng đó song song không? Nhập có/không.','có','Bước 1: Theo dấu hiệu nhận biết hai đường thẳng song song, nếu đường thẳng c cắt a, b và có một cặp góc đồng vị bằng nhau thì a ∥ b.\nBước 2: Dữ kiện đã đủ để kết luận chắc chắn (không cần đo thêm góc khác).\nĐáp số: có.','measure')
  if f=='quadrilateral':
   if d==0:return Q(f'Ba góc tứ giác:90°,80°,{70+10*j}°. Góc còn?',120-10*j,'Tổng góc tứ giác360°.','measure')
   if d==1:return Q(f'Bình hành có góc{60+10*j}°. Góc kề?',120-10*j,'Hai góc kề bù nhau.','measure')
   if d==2:return Q('Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường. Có đủ suy hình bình hành? Nhập có/không.','có','Điều kiện nhận biết hình bình hành.','measure')
   return Q('Tứ giác có hai cạnh đối bằng nhau,có chắc chắn là hình bình hành? Nhập có/không.','không','Một cặp bằng nhau chưa đủ;ví dụ có thể là hình thang cân với hai cạnh bên bằng nhau.','table')
  if f=='symmetry':
   if d==0:return Q('Hình chữ nhật (không phải hình vuông) có bao nhiêu trục đối xứng?',2,'Bước 1: Gấp hình chữ nhật theo hai đường nối trung điểm hai cặp cạnh đối thì hai nửa chồng khít lên nhau (2 trục).\nBước 2: Thử gấp theo đường chéo, hai góc không trùng khít (trừ hình vuông).\nĐáp số: 2 trục đối xứng.','measure')
   if d==1:return Q('Hình vuông có bao nhiêu trục đối xứng?',4,'Bước 1: Hình vuông có 2 trục nối trung điểm các cặp cạnh đối (giống hình chữ nhật).\nBước 2: Vì 4 cạnh bằng nhau nên 2 đường chéo cũng là 2 trục đối xứng.\nBước 3: Tổng cộng: 2 + 2 = 4 trục đối xứng.\nĐáp số: 4 trục đối xứng.','measure')
   if d==2:return Q(f'Ảnh đối xứng của điểm ({a}; {b}) qua tâm O(0; 0) trên lưới ô vuông có tọa độ là gì?',[-a,-b],f'Bước 1: Khi hai điểm đối xứng nhau qua tâm O(0; 0) trên lưới ô vuông, O là trung điểm của đoạn nối hai điểm đó.\nBước 2: Quay 180° quanh O làm đảo ngược cả chiều ngang (số đầu) và chiều dọc (số sau) → đổi dấu cả hai số: ({a}; {b}) → (−{a}; −{b}).\nKiểm tra: ({a} + (−{a}))/2 = 0 và ({b} + (−{b}))/2 = 0 (đúng).\nĐáp số: −{a} và −{b}.','diagram',['x ảnh','y ảnh'])
   return Q('Tam giác đều có tâm đối xứng không? Nhập có/không.','không','Bước 1: Một hình có tâm đối xứng nếu quay 180° quanh tâm thì hình trùng khít với chính nó.\nBước 2: Quay tam giác đều 180°, đỉnh trên cùng quay xuống dưới không trùng với tam giác ban đầu.\nLưu ý: Có 3 trục đối xứng không đồng nghĩa với có tâm đối xứng.\nĐáp số: không.','table')
  if f=='midpoint':
   left=2+j;right=10+j;mid=F(left+right,2)
   if d<2:return Q(f'Trên trục số, hai điểm A và B lần lượt ở tọa độ {left} và {right}. Trung điểm M của AB nằm ở tọa độ nào?',mid,f'Bước 1: Trung điểm M cách đều A và B, nên tọa độ của M bằng trung bình cộng hai đầu mút.\nBước 2: M = ({left} + {right}) : 2 = {left+right} : 2 = {mid}.\nKiểm tra: AM = {mid} − {left} = {mid-left}; MB = {right} − {mid} = {right-mid} (bằng nhau).\nĐáp số: {mid}.','diagram')
   if d==2:return Q(f'Trên trục số, M là trung điểm đoạn thẳng AB. Biết M ở tọa độ {a}, A ở tọa độ −{b}. Hỏi B ở tọa độ nào?',2*a+b,f'Bước 1: Từ công thức trung điểm M = (A + B) : 2, suy ra B = 2 × M − A.\nBước 2: Thay M = {a} và A = −{b}: B = 2 × {a} − (−{b}) = {2*a} + {b} = {2*a+b}.\nKiểm tra ngược: Trung điểm của −{b} và {2*a+b} là (−{b} + {2*a+b}) : 2 = {a} (đúng).\nĐáp số: {2*a+b}.','reverse')
   return Q('Cho MA = MB = 5 cm nhưng chưa biết M có nằm trên đoạn thẳng AB hay không. Có đủ kết luận M là trung điểm của AB không? Nhập có/không.','không','Bước 1: Để M là trung điểm đoạn thẳng AB cần ĐỦ HAI điều kiện: (1) M nằm giữa A và B (thuộc đoạn AB), và (2) MA = MB.\nBước 2: Nếu chỉ có MA = MB = 5 cm, M có thể nằm ngoài đường thẳng AB (tạo thành tam giác cân MAB).\nĐáp số: không.','table')
  if f=='pythagoras':
   if d==0:return Q(f'Tam giác vuông hai cạnh góc vuông{3*a},{4*a}. Cạnh huyền?',5*a,'Bộ3–4–5nhân cùng hệ số,hoặc căn tổng bình phương.','measure')
   if d==1:return Q(f'Thang dài{5*a},chân cách tường{3*a}. Tường vuông góc đất. Đỉnh thang cao bao nhiêu?',4*a,'Cao²=thang²-khoảng cách chân².','measure')
   if d==2:return Q(f'Các cạnh{3*a},{4*a},{5*a}có tạo tam giác vuông không? Nhập có/không.','có','Kiểm bình phương cạnh lớn nhất bằng tổng hai bình phương còn lại.','measure')
   return Q(f'Hình chữ nhật hai cạnh nguyên dương,đường chéo{5*a},một cạnh{3*a}. Diện tích?',12*a*a,'Tìm cạnh còn bằng Pythagore,rồi nhân hai cạnh.','diagram')
  if f=='similar':
   if d==0:return Q(f'Hai tam giác đồng dạng,tỉ số cạnh nhỏ/lớn=2/3. Cạnh lớn{3*a},cạnh tương ứng nhỏ?',2*a,'Nhân cạnh lớn với tỉ số đúng chiều.','measure')
   if d==1:return Q('Hai tam giác đồng dạng,cạnh tỉ lệ2:3. Diện tích nhỏ/lớn bằng?',F(4,9),'Diện tích theo bình phương tỉ số cạnh.','measure')
   if d==2:return Q(f'DE∥BCtrong tam giác ABC,AD/AB=2/3,BC={3*b}. DE=?',2*b,'Thalès cho DE/BC=AD/AB.','measure')
   return Q(f'Hai tam giác đồng dạng,tổng chu vi{5*a},tỉ số cạnh2:3. Hiệu chu vi?',a,'Chu vi theo cùng tỉ lệ2:3,tổng5phần.','diagram')
  if f=='righttrig':
   if d==0:return Q('Tam giác vuông có cạnh đối góc A là3,huyền5. sinA=?',F(3,5),'Sin=đối/huyền.','measure')
   if d==1:return Q('Tam giác vuông đối A là3,kề A là4. tanA=?',F(3,4),'Tan=đối/kề.','measure')
   if d==2:return Q(f'Tam giác vuông huyền{5*a},sinA=3/5. Cạnh kề góc A?',4*a,'Đối=3a,cạnh kề từPythagore=4a;không nhầm đối/kề.','diagram')
   return Q('A,Bhai góc nhọn cùng tam giác vuông. sinA=3/5. cosB=?',F(3,5),'A+B=90°,hai góc phụ nhau nêncosB=sinA.','measure')
  if f=='circlegeometry':
   if p.get('mode')=='chord':
    if d<2:return Q(f'Đường tròn bán kính{5*a},khoảng cách tâm tới dây{3*a}. Độ dài dây?',8*a,'Đường vuông góc từ tâm chia đôi dây;nửa dây=4a.','measure')
    return Q(f'Từ A ngoài đường tròn kẻ hai tiếp tuyến AB,AC. AB={a+5}. AC=?',a+5,'Hai tiếp tuyến từ cùng điểm ngoài bằng nhau.','measure')
   if d<2:return Q(f'Góc ở tâm chắn cung nhỏ có số đo{80+10*j}°. Góc nội tiếp cùng chắn cung đó?',40+5*j,'Góc nội tiếp bằng nửa góc ở tâm cùng cung.','measure')
   if d==2:return Q(f'Tứ giác nội tiếp có góc A={70+10*j}°. Góc C đối diện?',110-10*j,'Tổng hai góc đối180°.','measure')
   return Q('Hai góc đối một tứ giác lồi cộng180°. Có đủ kết luận tứ giác nội tiếp? Nhập có/không.','có','Dấu hiệu tứ giác nội tiếp với giả thiết tứ giác lồi.','measure')
  if f=='polygon':
   n=5+j+v
   if d==0:return Q(f'Đa giác đều{n}đỉnh. Góc ở tâm giữa hai đỉnh kề?',F(360,n),'Chia vòng360°thành ncung bằng nhau.','measure')
   if d==1:return Q(f'Đa giác lồi{n}cạnh có tổng góc trong bao nhiêu độ?',180*(n-2),'Tách thànhn-2tam giác từ một đỉnh.','measure')
   if d==2:return Q(f'Đa giác đều{n}cạnh có mỗi góc trong bao nhiêu độ?',F(180*(n-2),n),'Tổng góc chia n.','measure')
   return Q('Đa giác đều có góc trong150°. Có bao nhiêu cạnh?',12,'Góc ngoài30°,số cạnh360:30=12.','reverse')
  if p.get('kind')=='distance' and d==0:
   return Q(f'AH vuông góc với mặt phẳng sàn tại H, AH={a} m. B nằm trên sàn và HB={b} m. Khoảng cách từ A đến mặt phẳng sàn bằng bao nhiêu mét?',a,'Khoảng cách đo theo đoạn vuông góc AH. Đoạn HB nằm trên sàn.','measure')
  if d==0:return Q('Trong không gian,hai đường không cắt nhau có chắc song song? Nhập có/không.','không','Chúng có thể chéo nhau;phải xét đồng phẳng.','table')
  if d==1:return Q(f'Hộp chữ nhật cạnh{3*a},{4*a},{12*a}. Độ dài đường chéo?',13*a,'Pythagore hai lần:căn(9+16+144)a²=13a.','measure')
  if d==2:return Q('dvuông góc hai đường cắt nhau trong mặt phẳng(P). dvuông góc(P)không? Nhập có/không.','có','Đúng dấu hiệu;điều kiện hai đường cắt nhau quan trọng.','measure')
  return Q('Hai đường riêng biệt đều vuông góc cùng một đường trong không gian. Chúng có chắc song song? Nhập có/không.','không','Trong không gian,chẳng hạn OxvàOyđều vuông gócOznhưng không song song.','table')
 if f in ['vector','line','plane','line3d','coordinatecircle','conic','cosine']:
  if f=='vector':
   dim=p.get('dim',2);u=[a,b,2] if dim==3 else[a,b];w=[b,-a,3] if dim==3 else[b,-a]
   if d==0:return Q(f'u={u},v={w}. Tích vô hướng u·v?',sum(x*y for x,y in zip(u,w)),'Nhân tọa độ tương ứng rồi cộng.','group')
   if d==1:return Q(f'A={([1,2,3] if dim==3 else[1,2])},B={([1+a,2+b,5] if dim==3 else[1+a,2+b])}. Vectơ AB?',u,'Cuối trừ đầu theo từng tọa độ.','diagram',[f'Tọa độ {i+1}' for i in range(dim)])
   if d==2:return Q(f'u=({a};{b}),v=(m;{-a}). Để u⊥v,m=?',b,'Tích vô hướng a*m-b*a=0.','reverse')
   return Q('u,vkhác0,vàu·v=|u||v|. Góc giữa chúng bao nhiêu độ?',0,'Đẳng thức cho cosgóc=1,cùng hướng.','diagram')
  if f=='line':
   if d==0:return Q(f'y={a}x+{b}. Khi x=2,y=?',2*a+b,'Thay hoành độ vào biểu thức hàm.','group')
   if d==1:return Q(f'Đường y=mx+{b} đi qua(2;{2*a+b}). m=?',a,'Thế điểm rồi giải hệ số m.','reverse')
   if d==2:return Q(f'Giao y={a}x+{b}và y={a+1}x+{b-2}có hoành độ?',2,'Đặt hai tung độ bằng nhau,giải phương trình bậc nhất.','reverse')
   return Q(f'Đường y={a}x+{b} và y={a}x+{b+1} có bao nhiêu giao điểm?',0,'Cùng hệ số góc,khác tung độ gốc nên song song.','diagram')
  if f=='plane':
   if d==0:return Q(f'Mặt phẳng x+2y+2z-{3*a}=0. Khoảng cách gốc O đến mặt phẳng?',a,'|d|/√(1+4+4)=3a/3.','measure')
   if d==1:return Q(f'Mặt phẳng x+2y+2z+d=0 đi qua({a};0;0). d=?',-a,'Thế tọa độ điểm vào phương trình.','reverse')
   if d==2:return Q(f'Hai mặt phẳng x+2y+2z=0 và x+2y+2z={3*a}. Khoảng cách?',a,'Cùng pháp tuyến;đặt một điểm thuộc mặt thứ nhất vào công thức khoảng cách tới mặt hai.','measure')
   return Q('Mặt phẳng có pháp tuyến(1;2;2). Đường có vectơ chỉ phương(2;-1;0)vuông góc pháp tuyến. Có thể suy đường song song hoặc nằm trong mặt phẳng? Nhập có/không.','có','Hướng đường song song mặt phẳng;vị trí quyết định nằm trong hay song song rời.','diagram')
  if f=='line3d':
   if d==0:return Q(f'Đường M=(1;2;3)+t({a};0;-1). t={b}thì Mởđâu?',[1+a*b,2,3-b],'Thế cùng một tham số vào cả ba tọa độ.','group',['x','y','z'])
   if d==1:return Q(f'Mặt cầu tâm(1;2;3),bán kính{a}. Điểm(1+{a};2;3)có nằm trên cầu? Nhập có/không.','có','Khoảng cách tới tâm bằng bán kính.','measure')
   if d==2:return Q(f'Đường(x;y;z)=(t;2t;3t)cắt mặt phẳng x+y+z={6*a} tại t=?',a,'Thế đường vào mặt phẳng:6t=6a.','reverse')
   return Q(f'Đường(x;y;z)=(t;0;0)cắt mặt cầu tâm O,bán kính{a} tại mấy điểm?',2,'t²=a²,hai nghiệm±a.','table')
  if f=='coordinatecircle':
   if d==0:return Q(f'(x-{a})²+(y+{b})²=25. Tâm và bán kính?',[a,-b,5],'Đọc đúng dấu trong bình phương,R=√25.','measure',['Tâm x','Tâm y','R'])
   if d==1:return Q(f'Đường tròn tâm({a};{b}),qua({a+3};{b+4}). Bán kính?',5,'Khoảng cách hai điểm bằng5theo bộ3–4–5.','measure')
   if d==2:return Q(f'Đường x={a+5}với cầu tròn (x-{a})²+(y-{b})²=25 có mấy giao điểm?',1,'Thế xcho(y-b)²=0,tiếp xúc.','table')
   return Q(f'x²+y²-{2*a}x-{2*b}y+c=0 là đường tròn bán kính1. c=?',a*a+b*b-1,'Hoàn thành bình phương:R²=a²+b²-c=1.','reverse')
  if f=='conic':
   if p.get('mode')=='parabola':
    if d==1:return Q(f'Paraboly²={4*a}x. Khoảng cách từ tiêu điểm tới đường chuẩn?',2*a,'Tiêu điểm x=a,đường chuẩn x=-a,khoảng cách2a.','measure')
    if d==0:return Q(f'Paraboly²={4*a}x. Tiêu điểm có hoành độ?',a,'2p=4a,suyp=2a;hoành độ tiêu điểm=p/2=a.','measure')
    if d==2:return Q(f'Paraboly²={4*a}x. Đường chuẩn x=c,c=?',-a,'Đường chuẩn x=−p/2.','measure')
    return Q(f'Paraboly²={4*a}x. Điểm({a};{2*a})có cách đều tiêu điểm và đường chuẩn không? Nhập có/không.','có','Điểm thuộc parabol vìy²=4a²=4ax;nên thỏa định nghĩa cách đều.','measure')
   if d==0:return Q(f'Elip x²/{25*a*a}+y²/{9*a*a}=1. Bán trục lớn,bé?',[5*a,3*a],'Căn các mẫu số dương.','measure',['Bán trục lớn','Bán trục bé'])
   if d==1:return Q(f'Elip x²/{25*a*a}+y²/{9*a*a}=1. Khoảng cách từ tâm tới mỗi tiêu điểm?',4*a,'c²=a²-b².','measure')
   if d==2:return Q(f'Hypebol x²/{9*a*a}-y²/{16*a*a}=1. Khoảng cách tâm tới tiêu điểm?',5*a,'Hypebol c²=a²+b²,khác elip.','measure')
   return Q('Có thể dùng cùng công thức c²=a²-b²cho cả elip và hypebol không? Nhập có/không.','không','Hypebol dùng tổng hai bình phương bán trục.','table')
  if d==1:return Q(f'Tam giác có hai cạnh{a},{b},góc xen giữa30°. Diện tích?',F(a*b,4),'S=ab sin30°/2=ab/4.','measure')
  if d==0:return Q(f'Tam giác có hai cạnh{a},{b},góc xen giữa60°. Bình phương cạnh thứ ba?',a*a+b*b-a*b,'Định lí cos,cos60°=1/2.','measure',formula=f'{a}**2+{b}**2-{a}*{b}')
  if d==2:return Q(f'Hai cạnh{a},{b},góc xen giữa90°. Bình phương cạnh đối diện?',a*a+b*b,'Định lí cosvới cos90°=0.','measure')
  return Q('Hai cạnh cố định a,b,góc xen giữa tăng từ60°lên120°. Cạnh thứ ba tăng hay giảm? Nhập tăng/giảm.','tăng','Cosgiảm từ1/2xuống-1/2,biểu thức c²tăng.','diagram')
 if f in ['combinations','binomial','trig','sequence','limit','exponential','logarithm','derivative','optimization','asymptote','integral']:
  if f=='combinations':
   n=5+j+v
   if d==0:return Q(f'Chọn2bạn trong{n}bạn,không phân vai. Có bao nhiêu cặp?',math.comb(n,2),'Cặp không thứ tự,C(n,2).','table')
   if d==1:return Q(f'Chọn trưởng và phó khác nhau từ{n}bạn. Bao nhiêu cách?',n*(n-1),'Phân vai nên có thứ tự;nchọn trưởng,n-1chọn phó.','table')
   if d==2:return Q(f'Từ{n}bạn,chọn2bạn sao cho có bạn Ađược chọn. Bao nhiêu cách?',n-1,'Cố định A,chọn bạn còn từn-1người.','table')
   return Q(f'Từ{n}bạn chọn3người,cần có ít nhất một trong hai bạn A,B. Bao nhiêu cách?',math.comb(n,3)-math.comb(n-2,3),'Tất cả trừ trường hợp không chọn cả A,B.','table')
  if f=='binomial':
   n=4+j
   if d==0:return Q(f'Hệ số x²trong(1+x)^{n}?',math.comb(n,2),'Chọn2trong nthừa số lấy x.','table')
   if d==1:return Q(f'Hệ số x²trong(1+2x)^{n}?',math.comb(n,2)*4,'C(n,2)×2².','group')
   if d==2:return Q(f'Tổng mọi hệ số của(2+x)^{n}?',3**n,'Thay x=1.','group')
   return Q(f'Tổng các hệ số ở số mũ chẵn của(1+x)^{n}?',2**(n-1),'Gọi E,O;thay1choE+O=2^n,thay-1choE-O=0.','group')
  if f=='trig':
   if p.get('mode')=='equation':
    if d<2:return Q(f'Trên[0;{2*a}π],sinx=0có mấy nghiệm?',2*a+1,'x=kπ,k=0,…,2a;tính cả hai đầu.','table')
    if d==2:return Q('Trên[0;2π),cosx=1có bao nhiêu nghiệm?',1,'x=0;2πbị loại vì đầu phải mở.','table')
    return Q('Trên[0;2π],sinx=1/2có bao nhiêu nghiệm?',2,'π/6và5π/6,họ nghiệm và lọc đoạn.','table')
   if d==0:return Q('sin(π/6)=?',F(1,2),'Giá trị đặc biệt30°.','measure')
   if d==1:return Q(f'sin(π/6+{2*a}π)=?',F(1,2),'Chu kỳ2π.','pattern')
   if d==2:return Q('tan(π/2)có xác định trong số thực không? Nhập có/không.','không','Cosπ/2=0,không thể chia cho0.','table')
   return Q('sinx+cosx=1thìsinxcosx=?',0,'Bình phương hai vế:1+2sinxcosx=1.','group')
  if f=='sequence':
   if p.get('kind')=='geometric':
    first=a;ratio=2;n=4+j
    if d==0:return Q(f'Cấp số nhân u1={first},q=2. u{n}=?',first*2**(n-1),'un=u1q^(n-1).','pattern')
    if d==1:return Q(f'Cấp số nhân u1={first},q=2. Tổng{n}số hạng đầu?',first*(2**n-1),'Tổng hữu hạn u1(q^n-1)/(q-1).','group')
    if d==2:return Q(f'Cấp số nhân u1={first},q=1/2. Tổng lùi vô hạn?',2*first,'|q|<1,tổng u1/(1-q).','pattern')
    return Q(f'Số lượng ban đầu{first},mỗi lượt gấp2. Sau{n}lượt kể từ ban đầu có bao nhiêu?',first*2**n,'Có nlần nhân2,không phải n-1vì ban đầu là thời điểm0.','pattern')
   first=3+j;diff=4;n=5+j+v
   if d==0:return Q(f'Cấp số cộng u1={first},d=4. u{n}=?',first+(n-1)*4,'Có n-1khoảng từ số đầu tới số thứn.','pattern')
   if d==1:return Q(f'Cấp số cộng u1={first},d=4. Tổng{n}số hạng đầu?',F(n*(2*first+(n-1)*4),2),'Ghép số đầu và cuối,tổng n×(u1+un)/2.','group')
   if d==2:return Q(f'Cấp số cộng u1={first},u{n}={first+(n-1)*4}. Công sai?',4,'Lấy hiệu số hạng chia số khoảng n-1.','reverse')
   return Q(f'Cấp số cộng u1={first},d=4. Có bao nhiêu số hạng nhỏ hơn{first+4*n}?',n,'u_k< u1+4n⇔k-1<n;chỉ số k=1,…,n.','table')
  if f=='limit':
   if p.get('kind')=='sequence':
    if d<2:return Q(f'Giới hạn khi n→+∞của({a}n+1)/({b}n+5)?',F(a,b),'Chia tử,mẫu cho n;các hạng1/nvà5/nvề0.','group')
    if d==2:return Q(f'Tổng dãy vô hạn{a}+{F(a,2)}+{F(a,4)}+…?',2*a,'Cấp số nhân q=1/2,|q|<1.','pattern')
    return Q('Dãy1/ncó giới hạn0. Có bắt buộc tồn tại nchothực sự1/n=0không? Nhập có/không.','không','Giới hạn không có nghĩa đạt giá trị tại một chỉ số hữu hạn.','table')
   if d==1:return Q(f'f=(x²-{a*a})/(x-{a})khi x≠{a};f({a})=m. Tìm mđể nối liên tục.',2*a,'Giới hạn x+atại a bằng2a;nối giá trị hàm bằng giới hạn.','reverse')
   if d==0:return Q(f'Giới hạn (x²-{a*a})/(x-{a})khi x→{a}?',2*a,'Rút gọn với x≠athành x+a;rồi lấy giới hạn.','group')
   if d==2:return Q(f'f(x)=(x²-{a*a})/(x-{a})khi x≠{a};f({a})=m. mđểfliên tục?',2*a,'Giá trị tại a phải bằng giới hạn2a.','reverse')
   return Q('f(x)=1/x. Giới hạn hai phía tại0có là một số thực không? Nhập có/không.','không','Hai phía phân kỳ trái dấu,không có giới hạn hữu hạn hai phía.','table')
  if f=='exponential':
   if d==0:return Q(f'2^x={2**(a+2)}. x=?',a+2,'Nhận hai vế cùng cơ số2khác1.','reverse')
   if d==1:return Q(f'2^(x+1)={2**(a+2)}. x=?',a+1,'So số mũ rồi trừ1.','reverse')
   if d==2:return Q(f'Có bao nhiêu xnguyên không âm để2^x<{2**(a+2)}?',a+2,'x=0,…,a+1do hàm mũ cơ số>1tăng.','table')
   return Q('Giải(1/2)^x>1có dạngx<c. c=?',0,'Cơ số nằm(0;1)nên hàm giảm;giá trị bằng1tại0.','diagram')
  if f=='logarithm':
   if d==0:return Q(f'log2({2**(a+2)})=?',a+2,'Theo định nghĩa2mũ bao nhiêu bằng đối số.','reverse')
   if d==1:return Q(f'log2(x-1)={a}. x=?',2**a+1,'Điều kiệnx>1;đổi sang x-1=2^a.','reverse')
   if d==2:return Q(f'log2(x-{a})+log2(x+{a})=log2({3*a*a}). Nghiệm thực?',2*a,'Điều kiệnx>a;gộp log đượcx²-a²=3a²;giữx=2a,loại-2a.','table')
   return Q('log2(x²)=2log2(x)đúng với mọi x≠0không? Nhập có/không.','không','Vế phải còn đòi x>0;với x<0không xác định.','table')
  if f=='derivative':
   kind=p.get('kind')
   if kind=='chain':
    if d==0:return Q(f'f=({a}x+1)². f′(1)=?',2*a*(a+1),'Đạo hàm ngoài2(ax+1),nhân đạo hàm tronga.','group')
    if d==1:return Q(f'f=x(x+{a}). f′(2)=?',4+a,'Dùng tích1×(x+a)+x×1=2x+a.','group')
    if d==2:return Q(f'f=1/(x+{a}). f′(0)=?',F(-1,a*a),'Đạo hàm−1/(x+a)²;miềnkhôngchứax=−a.','group')
    return Q('f=sin(2x),xđo radian. f′(0)=?',2,'Chuỗi:2cos(2x),thay0được2.','group')
   if kind=='motion':
    if d<2:return Q(f's(t)=t²-{2*a}t mét. Vận tốc tại t={a+1}giây?',2,'v=2t-2a,thay t=a+1.','group')
    if d==2:return Q(f's=t²-{2*a}t. Tốc độ tại t={a-1}?',2,'v=-2,tốc độ là|v|=2.','group')
    return Q(f's=t³-{3*a}t. Gia tốc tại t=2?',12,'Đạo hàm hai lần:s″=6t.','group')
   if kind=='variation':
    if d<2:return Q(f'f(x)=x³-{3*a*a}x. f′({a+1})=?',3*((a+1)**2-a*a),'Đạo hàm3x²-3a²,rồi thay.','group')
    if d==2:return Q(f'f=x³-{3*a*a}x. Hai hoành độ cực trị tăng dần?',[-a,a],f'f′ = 3(x − {a})(x + {a}); đạo hàm đổi dấu tại x = −{a} và x = {a}.','table',['x nhỏ','x lớn'])
    return Q('f=x³có f′(0)=0. Tại0có cực trị không? Nhập có/không.','không','Đạo hàm3x²không đổi dấu qua0;hàm vẫn tăng.','table')
   if d==0:return Q(f'f=x^{a}. Tính f′(2).',a*2**(a-1),'Quy tắc hàm lũy thừa.','group')
   if d==1:return Q(f'Tiếp tuyến y=x²tại x={a}. Hệ số góc?',2*a,'Hệ số góc=f′(a)=2a.','group')
   if d==2:return Q(f'Tiếp tuyến y=x²tại x={a}có dạngy=mx+b. b=?',-a*a,'y=2a(x-a)+a²=2ax-a².','group')
   return Q(f'Có bao nhiêu tiếp tuyến của y=x²có hệ số góc{2*a}?',1,'Giải2x0=2ađược đúng một tiếp điểm.','reverse')
  if f=='optimization':
   if p.get('kind')=='rectangle':
    semi=20+2*j
    if d<2:return Q(f'Hình chữ nhật có chu vi{2*semi},kích thước thực dương. Diện tích lớn nhất?',F(semi*semi,4),'Đặt cạnhx,cạnh kia=semi-x;hàm bậc hai đạt max tại x=semi/2.','group')
    if d==2:return Q(f'Hình chữ nhật có tổng hai cạnh{semi},dài và rộng nguyên dương,khác nhau. Diện tích lớn nhất?',(semi//2-1)*(semi//2+1),'Gần hình vuông nhất nhưng loại hai cạnh bằng nhau.','table')
    return Q(f'Ba cạnh rào của mảnh đất chữ nhật tựa tường có tổng{2*semi}. Một cạnh dọc tường không rào. Diện tích lớn nhất?',F((2*semi)**2,8),'Đặt hai cạnh vuông tườngx,tổng2x+y=P;S=x(P-2x),đỉnh x=P/4.','group')
   if d==0:return Q(f'f=(x-{a})²+1. Min trên R?',1,'Bình phương không âm,dấu bằng tại a.','group')
   if d==1:return Q(f'f=(x-{a})²+1trên[{a-1};{a+3}]. Max?',10,'So hai đầu và điểm dừng;x=a+3cho10.','table')
   if d==2:return Q(f'f=(x-{a})²trên[{a+1};{a+4}]. Min?',1,'Điểm dừng ở ngoài đoạn;x=a+1gần đỉnh nhất.','table')
   return Q(f'Min của x+{a*a}/x với x>0?',2*a,'(√x-a/√x)²≥0,suyx+a²/x≥2a;hoặc đạo hàm,dấu bằng x=a.','group')
  if f=='asymptote':
   if d==0:return Q(f'y=({a}x+1)/(x-{b}). Tiệm cận đứng x=?',b,'Tử tại bkhác0,mẫu bằng0.','table')
   if d==1:return Q(f'y=({a}x+1)/(x-{b}). Tiệm cận ngang y=?',a,'Tỉ số hệ số bậc cao nhất.','group')
   if d==2:return Q(f'y=(x²-{a*a})/(x-{a}). Có tiệm cận đứng tại x={a}không? Nhập có/không.','không','Rút gọn x+a ngoài điểm bị loại;giới hạn hữu hạn2a,chỉ điểm khuyết.','table')
   return Q(f'y=(x²+{a})/x. Tiệm cận xiên có hệ số góc?',1,'Chia thành x+a/x,hiệu với đường y=xvề0.','group')
  kind=p.get('kind')
  if kind=='antiderivative':
   if d==0:return Q(f'F′(x)={a}x,F(0)={b}. F(2)=?',2*a+b,'F=ax²/2+C,C=b.','reverse')
   if d==1:return Q(f'F′=2x,F({a})={a*a+b}. Hằng số Ctrong F=x²+C?',b,'Thay điều kiện điểm.','reverse')
   if d==2:return Q('Hai nguyên hàm của cùng một hàm trên một khoảng có hiệu thay đổi theo xkhông? Nhập có/không.','không','Hiệu có đạo hàm0nên hằng trên khoảng.','group')
   return Q('F=ln|x|trênx<0. F′(-2)=?',F(-1,2),'Đạo hàm1/xtrên mỗi khoảng không qua0.','group')
  if kind=='area':
   if d==0:return Q(f'Diện tích dưới y=x,từ0đến{a}?',F(a*a,2),'Tích phân xdxhoặc diện tích tam giác.','measure')
   if d==1:return Q(f'Diện tích giữa y=xvày={a},trên[0;{a}]?',F(a*a,2),'Trên đoạn đó a≥x,tích phân(a-x).','measure')
   if d==2:return Q(f'Diện tích giữa y=xvàOxtrên[-{a};{a}]?',a*a,'Tách tại0,tích phân|x|;không để hai phần âm,dương triệt tiêu.','measure')
   return Q(f'Quay miền dưới y=xtrên[0;{a}]quanh Ox. Thể tích chia choπbằng?',F(a**3,3),'V/π=∫x²dx=a³/3.','measure')
  if d==0:return Q(f'Tính tích phân0đến{a}của2x dx.',a*a,'Nguyên hàmx²;F(a)-F(0).','group')
  if d==1:return Q(f'Tích phân{a}đến0của2x dx=?',-a*a,'Đổi cận đổi dấu.','group')
  if d==2:return Q(f'∫0^{a} f(x)dx={b},∫0^{a} g(x)dx=2. ∫0^{a}(3f-g)dx=?',3*b-2,'Tính tuyến tính,không cần biết từng hàm.','group')
  return Q(f'∫-{a}^{a} x dx=?',0,'Hàm lẻ trên đoạn đối xứng,hoặc tính nguyên hàm hai đầu.','group')
 raise NotImplementedError(f)
