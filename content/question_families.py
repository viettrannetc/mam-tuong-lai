def make_question(n,level,k):
 a=k+2; slot=k%3
 if n==1:
  if level=='C':
   if slot==0:return q(f'Tính {24+a} + 6 × 4.',48+a,f'Nhân trước:6×4=24; cộng {24+a}+24={48+a}.','group')
   if slot==1:return q(f'Có {a} hộp bút, mỗi hộp có 8 chiếc. Tất cả có bao nhiêu chiếc bút?',a*8,f'{a} nhóm bằng nhau: {a}×8={a*8}.','diagram')
   return q(f'Một hình chữ nhật dài {a+5} cm và rộng {a} cm. Tính chu vi theo cm.',2*(2*a+5),f'Cộng hai cạnh rồi nhân2:({a+5}+{a})×2={2*(2*a+5)}cm.','measure')
  if level=='V':return q(f'Có {a+4} hộp, mỗi hộp có 6 chiếc bút. An tặng bạn {2*a} chiếc rồi chia đều số còn lại vào 2 ngăn. Mỗi ngăn có bao nhiêu chiếc bút?',2*a+12,f'Tổng {(a+4)*6}bút; còn{(a+4)*6-2*a}; chia2 được{2*a+12}bút/ngăn.','diagram')
  if level=='N':return q(f'Một số nhân 4 rồi bớt {a} được {4*(20+a)-a}. Tìm số ban đầu.',20+a,f'Đi ngược: cộng{a}, rồi chia4, được{20+a}. Chạy xuôi kiểm.','reverse')
  total=24+2*k;return q(f'Một hình chữ nhật có chiều dài và chiều rộng là số nguyên dương tính theo cm. Chiều dài lớn hơn chiều rộng và tổng hai kích thước là {total} cm. Tìm chiều dài, chiều rộng để diện tích lớn nhất và tính diện tích đó.',[total//2+1,total//2-1,(total//2+1)*(total//2-1)],f'Lập bảng rộng1đến{total//2-1}, dài={total}−rộng. Tích lớn nhất khi hai cạnh gần nhau nhất, vẫn dài>rộng: {total//2+1}×{total//2-1}={(total//2+1)*(total//2-1)}.','table',['Dài (cm)','Rộng (cm)','Diện tích (cm²)'])
 if n==2:
  if level=='C':
   if slot==0:return q(f'Trong số {a} 305 617, chữ số 3 có giá trị bao nhiêu?',300000,'3 ở hàng trăm nghìn nên có giá trị300000.','place')
   if slot==1:
    x=1234567+k*10000;return q(f'Làm tròn {x:,} đến hàng nghìn (dấu phẩy ngăn nhóm nghìn).',((x+500)//1000)*1000,'Nhìn hàng trăm là5: tăng hàng nghìn một, thay ba chữ số cuối bằng0.','place')
   return q(f'Từ 0 đến {20+2*k}, kể cả hai đầu, có bao nhiêu số chẵn?',11+k,f'Số chẵn:0,2,…,{20+2*k}; có{(20+2*k)//2}+1={11+k} số.','pattern')
  if level=='V':return q(f'Điền một chữ số vào ô vuông trong số 4□2. Có mấy cách điền để số nhận được lớn hơn {472+10*(k%2)}?',2-k%2,f'So hàng trăm bằng4, hàng chục phải lớn hơn{7+k%2}; chữ số hợp lệ là '+('8,9.' if k%2==0 else '9.'),'place')
  if level=='N':
   start=10+a;steps=5+a;return q(f'Dãy bắt đầu ở {start}. Quy tắc: lần lượt cộng 2,4,6,8,… (mỗi lần số cộng tăng 2). Sau {steps} lần cộng, được số nào?',start+steps*(steps+1),f'Ghép tổng2+4+…+{2*steps}: có{steps}số; tổng={steps}×{steps+1}={steps*(steps+1)}. Cộng ban đầu{start}. Có thể lập bảng thay vì dùng công thức.','pattern')
  # digit enumeration independently verifiable
  digits=[0,2,4,7];nums=[]
  import itertools
  for p in itertools.permutations(digits):
   if p[0] and p[-1]%2==0:nums.append(int(''.join(map(str,p))))
  bound=3000+k*100;opts=[x for x in nums if x>bound];return q(f'Dùng mỗi chữ số 0,2,4,7 đúng một lần lập số chẵn có bốn chữ số lớn hơn {bound}. Có bao nhiêu số? Số nhỏ nhất thỏa điều kiện là số nào?',[len(opts),min(opts)],f'Xét hàng nghìn4hoặc7; hàng đơn vị0,2hoặc4khác chữ số đã dùng. Liệt kê có thứ tự, lọc >{bound}: '+', '.join(map(str,sorted(opts)))+'.','table',['Số cách','Số nhỏ nhất'])
 if n==3:
  if level=='C':
   if slot==0:return q(f'Tính 72 : (3 × 4) + {a}.',6+a,f'Ngoặc3×4=12;72:12=6;6+{a}={6+a}.','group')
   if slot==1:return q(f'a={a}, b=5, c=4. Tính a + b × c.',a+20,f'Thay số:{a}+5×4={a}+20={a+20}.','group')
   return q(f'Tính ({30+a} + {70-a}) × 8.',800,'Trong ngoặc bằng100;100×8=800.','group')
  if level=='V':return q(f'Tính {37+a} × 6 + {63-a} × 6 bằng cách thuận tiện nhất.',600,f'Cùng thừa số6:({37+a}+{63-a})×6=100×6=600.','group')
  if level=='N':return q(f'Điền số vào ô: □ × 7 + {a} = {7*(a+9)+a}.',a+9,f'Bớt{a}khỏi kết quả rồi chia7, được{a+9}.','reverse')
  # finite placement choices 3x3
  vals=[a,a+2,a+5];import itertools
  cases=[(p,p[0]+p[1]*p[2]) for p in itertools.permutations(vals)];v=min(x[1] for x in cases)
  return q(f'Có ba thẻ số {vals[0]}, {vals[1]}, {vals[2]}. Dùng mỗi thẻ một lần điền vào a + b × c. Giá trị nhỏ nhất là bao nhiêu?',v,'Thử có hệ thống theo thẻ ở vị trí a; b,c đổi chỗ không đổi tích. '+ '; '.join(f'a={p[0]} → {p[1]}×{p[2]}+{p[0]}={z}' for p,z in cases[::2])+f'. Nhỏ nhất{v}.','table')
 if n==4:
  angle=[60,90,120][slot]
  if level=='C':return q(f'Góc có số đo {angle}°. Đó là góc nhọn, góc vuông hay góc tù? Nhập nhọn, vuông hoặc tù.',{60:'nhọn',90:'vuông',120:'tù'}[angle],f'So {angle} với90°: '+{60:'bé hơn nên nhọn.',90:'bằng nên vuông.',120:'lớn hơn90° và bé hơn180° nên tù.'}[angle],'measure')
  if level=='V':return q(f'Một góc bẹt được chia thành hai góc kề nhau. Góc thứ nhất bằng {50+5*k}°. Góc thứ hai bằng bao nhiêu độ?',130-5*k,f'Tổng180°; phần còn180−{50+5*k}={130-5*k}°.','diagram')
  if level=='N':return q(f'Một góc vuông chia thành ba góc kề nhau. Góc thứ hai hơn góc thứ nhất {3*a}°, góc thứ ba bằng góc thứ nhất. Tìm ba góc theo thứ tự.',[30-a,30+2*a,30-a],f'Bỏ phần hơn{3*a}° khỏi90°, còn{90-3*a}° chia3phần bằng nhau. Góc giữa thêm{3*a}°.','diagram',['Góc 1 (độ)','Góc 2 (độ)','Góc 3 (độ)'])
  # ensure integer larger values bounded, no fractional angle issue accepted fractions
  target=150+5*(k%3);cases=[(x,y) for x in range(10,90,10) for y in range(x+10,90,10) if x+y==target];return q(f'Hai góc nhọn khác nhau đều có số đo là bội của 10°. Góc bé nhỏ hơn góc lớn; tổng hai góc là {target if target%10==0 else 140}°. Có bao nhiêu cặp số đo? (Không đổi ngược thứ tự.)',len(cases) if target%10==0 else 1,('Các cặp: '+', '.join(f'{x}°/{y}°' for x,y in cases)+'.' if cases else 'Không có cặp: hai góc nhọn khác nhau là bội10lớn nhất là70°và80°,tổng150°,không đạt160°.') if target%10==0 else 'Tổng140°: chỉ có60°và80°. 70°/70° bị loại vì phải khác nhau.','table')
 if n==5:
  if level=='C':
   if slot==0:return q(f'{a} tạ 35 kg bằng bao nhiêu kg?',100*a+35,f'1tạ100kg;{a}×100+35={100*a+35}kg.','common')
   if slot==1:return q(f'{a} phút 15 giây bằng bao nhiêu giây?',60*a+15,f'1phút60giây;{a}×60+15={60*a+15}.','common')
   year=1900+k;return q(f'Năm {year} thuộc thế kỉ nào? Nhập số thế kỉ bằng chữ số thường.',(year-1)//100+1,f'Thế kỉ{(year-1)//100+1}gồm các năm{((year-1)//100)*100+1}–{((year-1)//100+1)*100}.','common')
  if level=='V':return q(f'Buổi học bắt đầu 8 giờ {10+a} phút, kéo dài 45 phút. Kết thúc lúc mấy giờ mấy phút?',[8+(55+a)//60,(55+a)%60],f'Cộng phút:{10+a}+45={55+a}; đủ60thì đổi1giờ.','diagram',['Giờ','Phút'])
  if level=='N':return q(f'Kho có {200+a*10} kg gạo. Mỗi chuyến xe chở được nhiều nhất 90 kg. Cần ít nhất mấy chuyến để chở hết số gạo?',math.ceil((200+a*10)/90),f'Chia{200+a*10}cho90; phải tăng lên đủ chuyến để phần dư cũng được chở.','table')
  # cartons weights positive integers only, safe brute force
  w=120+10*k;opts=[(x,y) for x in range(w//30+1) for y in range(w//20+1) if x*30+y*20==w];return q(f'Có các bao gạo nguyên bao 30 kg và 20 kg, đủ mỗi loại. Chọn đúng {w} kg, không mở bao; có thể không chọn một loại. Có bao nhiêu cách chọn số bao mỗi loại?',len(opts),'Xét số bao30kg từ0đến'+str(w//30)+', phần còn phải chia hết20. Các cặp (30kg;20kg): '+', '.join(f'{x}/{y}' for x,y in opts)+'.','table')
 if n==6:
  if level=='C':
   if slot==0:return q(f'Tính {40003+100*k} − 17586.',22417+100*k,f'Đặt đúng hàng; kết quả{22417+100*k}. Kiểm cộng17586lại được{40003+100*k}.','group')
   small=20+a;diff=12;return q(f'Hai số có tổng {2*small+diff}, hiệu 12. Tìm số lớn và số bé.',[small+12,small],f'Bé=({2*small+12}−12):2={small};lớn={small+12}.','diagram',['Số lớn','Số bé'])
  if level=='V':return q(f'Hai ngăn tủ có tất cả {100+4*k} quyển sách. Ngăn trên nhiều hơn ngăn dưới {20+2*k} quyển. Mỗi ngăn có bao nhiêu quyển sách?',[60+3*k,40+k],f'Bỏ phần hơn rồi chia2: dưới{40+k},trên{60+3*k}.','diagram',['Ngăn trên','Ngăn dưới'])
  if level=='N':return q(f'A và B có {100+4*k} viên bi. Chuyển {8+k} viên từ A sang B thì B hơn A 4 viên. Ban đầu A và B có bao nhiêu viên?',[56+3*k,44+k],f'Cuối:A{48+2*k},B{52+2*k}. Đi ngược: A thêm{8+k}, B bớt{8+k}; đầu{56+3*k}/{44+k}.','reverse',['A ban đầu','B ban đầu'])
  x=60+3*k;return q(f'Ba hộp có {3*x} viên. A cho B 12; B cho C 18; C cho A 6. Cuối cùng ba hộp bằng nhau. Tìm số bi ban đầu A, B, C.',[x+6,x+6,x-12],f'Cuối mỗi hộp{x}. Đảo C→A: A{x-6},B{x},C{x+6}; đảo B→C: A{x-6},B{x+18},C{x-12}; đảo A→B: A{x+6},B{x+6},C{x-12}.','reverse',['A','B','C'])
 if n==7:
  if level=='C':
   if slot==0:return q(f'Tính {246+a} × 23.',(246+a)*23,f'{246+a}×20 + {246+a}×3 = {(246+a)*20}+{(246+a)*3}={(246+a)*23}.','group')
   if slot==1:return q(f'Tính {36+a} × 100.',(36+a)*100,'Nhân100làm mỗi chữ số chuyển sang hàng gấp100.','place')
   return q(f'Tính gọn 25 × {4*(a+3)}.',100*(a+3),f'Tách{4*(a+3)}=4×{a+3};25×4×{a+3}=100×{a+3}.','group')
  if level=='V':return q(f'Có {a+12} hộp bút. Mỗi hộp đầy có 24 chiếc. Có 3 hộp, mỗi hộp thiếu 4 chiếc. Các hộp khác đều đầy. Có tất cả bao nhiêu bút?',(a+12)*24-12,f'Đủ hộp:{a+12}×24={(a+12)*24}. Thiếu3×4=12; còn{(a+12)*24-12}.','diagram')
  if level=='N':return q(f'Bạn tính một số nhân 19 bằng nhân 20 rồi trừ số đó. Kết quả là {19*(a+30)}. Số đó là bao nhiêu?',a+30,f'19nhóm bằng20nhóm trừ1nhóm. Chia{19*(a+30)}cho19được{a+30};kiểm×20rồi trừ.','reverse')
  import itertools
  digits=[[2,3,4,6],[1,3,5,8],[2,4,5,7]][slot];opts=[(10*p[0]+p[1],10*p[2]+p[3]) for p in itertools.permutations(digits)];best=max(x*y for x,y in opts);return q(f'Bốn thẻ {", ".join(map(str,digits))}. Dùng mỗi thẻ đúng một lần lập hai số có hai chữ số. Tích lớn nhất là bao nhiêu?',best,'Xét các cách đặt hàng chục trước rồi hàng đơn vị. Các cách tối ưu: '+', '.join(f'{x}×{y}={best}' for x,y in opts if x*y==best and x<y)+'. Kiểm mọi cặp không trùng để xác nhận lớn nhất.','table')
 if n==8:
  divisor=24;quot=30+a;rem=11
  if level=='C':
   if slot==0:return q(f'Chia {divisor*quot+rem} cho 24, tìm thương và số dư.',[quot,rem],f'24×{quot}={24*quot}; còn11<24.','group',['Thương','Số dư'])
   if slot==1:return q(f'Tính {3600+100*k} : 100.',36+k,'Số bị chia là số trăm tương ứng, chia100được số lượng trăm.','place')
   return q(f'{37+a} × 15 = {(37+a)*15}. Vậy {(37+a)*15} : 15 bằng bao nhiêu?',37+a,'Nhân và chia là phép ngược.','reverse')
  if level=='V':return q(f'Có {98+24*k} khách, mỗi xe 24 chỗ. Ít nhất cần mấy xe?',5+k,f'{98+24*k}:24 được{4+k}dư2; cần thêm1xe, tổng{5+k}.','diagram')
  if level=='N':return q(f'Khi chia một số cho {a+10}, ta được thương là 17 và số dư là 5. Tìm số bị chia.',(a+10)*17+5,f'Số bị chia=({a+10})×17+5={(a+10)*17+5}. Kiểm5<{a+10}.','reverse')
  divisor=7+k;total=300+10*k;return q(f'Số tự nhiên n nhỏ hơn {total}. Chia n cho {divisor} dư 3. Số n lớn nhất là bao nhiêu?',((total-1-3)//divisor)*divisor+3,f'Các số thỏa là3,{divisor+3},{2*divisor+3},…; tìm bội{divisor}lớn nhất không vượt{total-1-3}, rồi cộng3.','pattern')
 if n==9:
  if level=='C':
   if slot==0:return q(f'Ba ngày liên tiếp, Mai đọc lần lượt {12+a}, {18+a} và {15+a} trang sách. Trung bình mỗi ngày Mai đọc được bao nhiêu trang?',15+a,f'Tổng{45+3*a};chia3được{15+a}.','data')
   if slot==1:return q(f'Trong 4 ngày, An đọc trung bình {20+a} trang sách mỗi ngày. Cả 4 ngày An đọc được bao nhiêu trang?',4*(20+a),f'Tổng=trung bình×số lượng={20+a}×4.','data')
   return q(f'Ba bạn lần lượt đọc được 0, {12+a*3} và {15+a*3} trang sách. Trung bình mỗi bạn đọc được bao nhiêu trang?',9+2*a,f'Có3bạn, kể cả bạn đọc0. Tổng{27+6*a};chia3={9+2*a}.','data')
  if level=='V':return q(f'4 ngày trung bình {20+a} trang. Ba ngày đầu đọc {18+a}, {22+a}, {17+a} trang. Ngày cuối đọc mấy trang?',23+a,f'Tổng cần{80+4*a};ba ngày{57+3*a};ngày cuối{23+a}.','reverse')
  if level=='N':return q(f'Trung bình của ba số là {30+a}. Thêm một số thì trung bình bốn số là {32+a}. Số thêm là bao nhiêu?',38+a,f'Tổng mới{4*(32+a)}trừ tổng cũ{3*(30+a)}bằng{38+a}.','reverse')
  avg=20+a;total=3*avg;diff=6;# middle=avg, first=avg-6,last=avg+6
  return q(f'Ba số nguyên dương khác nhau tăng dần có trung bình {avg}. Số sau hơn số trước cùng một lượng. Hiệu số lớn nhất và bé nhất là 12. Tìm ba số.',[avg-6,avg,avg+6],f'Ba số cách đều, số giữa bằng trung bình{avg}. Hai khoảng cộng12nên mỗi khoảng6; bộ{avg-6}/{avg}/{avg+6}. Kiểm tổng{total}.','diagram',['Số bé','Số giữa','Số lớn'])
 if n==10:
  price=7000+1000*k
  if level=='C':
   if slot==0:return q(f'Mua 5 quyển vở cùng giá hết {5*price} đồng. Mỗi quyển vở giá bao nhiêu đồng?',price,f'Giá một quyển={5*price}:5={price}đồng.','unit')
   if slot==1:return q(f'Mỗi bút giá {price} đồng. Mua 6 bút hết bao nhiêu đồng?',6*price,f'6phần bằng nhau:6×{price}={6*price}.','unit')
   return q(f'Bình có {10*price} đồng. Bình mua 4 món đồ, mỗi món giá {price} đồng. Bình còn bao nhiêu đồng?',6*price,f'Đã tiêu4×{price}={4*price};còn{6*price}.','diagram')
  if level=='V':return q(f'4 vở cùng giá hết {4*price} đồng. Mua 7 vở cùng loại với {10*price} đồng. Được trả lại bao nhiêu đồng?',3*price,f'Giá1vở{price},7vở{7*price},tiền thừa{3*price}.','unit')
  if level=='N':return q(f'Gói 3 bút giá {3*price-3000} đồng, bút lẻ {price} đồng. Cần đúng 8 bút. Ít nhất trả bao nhiêu đồng?',8*price-6000,f'Thử số gói0,1,2(từ3gói trở lên vượt8bút). Hai gói+2lẻ:2×{3*price-3000}+2×{price}={8*price-6000};mỗi gói tiết kiệm3000nên chọn2gói.','table')
  budget=120+10*k;# cost 15 and 10 thousands; exact budget max count packages4/2? choose exact pens with budget constraint
  cap=10+k;opts=[(x,y) for x in range(cap//3+1) for y in range(cap+1) if 3*x+y==cap];cost=lambda p:18*p[0]+7*p[1];best=min(map(cost,opts));return q(f'Gói 3 bút giá 18 nghìn đồng; bút lẻ giá 7 nghìn. Cần đúng {cap} bút. Có bao nhiêu cách phối số gói và số bút lẻ? Cách rẻ nhất tốn bao nhiêu nghìn đồng?',[len(opts),best],f'Số gói từ0đến{cap//3}, số lẻ={cap}−3×số gói. Chi phí từng cách: '+', '.join(f'{x}gói+{y}lẻ={cost((x,y))}' for x,y in opts)+f'(nghìn). Nhỏ nhất{best}.','table',['Số cách','Chi phí nhỏ nhất (nghìn đồng)'])
 if n==11:
  if level=='C':
   if slot==0:return q(f'{a} dm² 20 cm² bằng bao nhiêu cm²?',100*a+20,f'1dm²=100cm²;{a}×100+20={100*a+20}.','common')
   if slot==1:return q(f'Một hình chữ nhật dài {a+7} cm và rộng 6 cm. Tính diện tích theo cm².',6*(a+7),f'Dài×rộng={a+7}×6={6*(a+7)}cm².','measure')
   return q(f'{a} cm² bằng bao nhiêu mm²?',100*a,'1cm²=100mm², nên nhân100.','common')
  if level=='V':
   w=12+a;l=w+6;return q(f'Hình chữ nhật chu vi {2*(l+w)} m, chiều dài hơn rộng 6 m. Tìm diện tích.',l*w,f'Tổng hai cạnh{l+w};rộng({l+w}−6):2={w};dài{l};diện tích{l*w}m².','diagram')
  if level=='N':
   l=10+a;w=8;return q(f'Hình chữ nhật {l} m × 8 m bị cắt ở một góc một hình chữ nhật 3 m × 2 m. Tìm diện tích phần còn và chu vi đường bao phần còn. Các cạnh cắt song song cạnh ban đầu.',[l*w-6,2*(l+w)],f'Diện tích{l}×8−3×2={l*w-6}. Chu vi: mất3+2m đường ngoài nhưng thêm3+2m đường lõm nên vẫn{2*(l+w)}m.','measure',['Diện tích (m²)','Chu vi (m)'])
  total=24+2*k;target=(total//2+2)*(total//2-2);pairs=[(l,total-l) for l in range(total//2+1,total) if l*(total-l)==target];return q(f'Hình chữ nhật có cạnh nguyên dương, dài hơn rộng, chu vi {2*total} m, diện tích {target} m². Tìm dài và rộng.',list(pairs[0]),f'Nửa chu vi{total};lập bảng rộng1đến{total//2-1},dài={total}−rộng;chỉ cặp{pairs[0][0]}/{pairs[0][1]}cho tích{target}.','table',['Dài (m)','Rộng (m)'])
 if n==12:
  if level=='C':
   if slot==0:return q('ABCD là hình chữ nhật, các đỉnh theo thứ tự quanh hình. AB và CD có quan hệ gì? Nhập: song song hoặc vuông góc.','song song','AB,CD là hai cạnh đối của hình chữ nhật.','measure')
   if slot==1:return q('ABCD là hình chữ nhật. AB và BC có quan hệ gì? Nhập: song song hoặc vuông góc.','vuông góc','Hai cạnh kề hình chữ nhật tạo góc90°.','measure')
   return q('Một đường thẳng d đi qua A. Qua A có bao nhiêu đường thẳng vuông góc với d trong mặt phẳng?',1,'Qua một điểm cho trước chỉ có một đường vuông góc với d. Vẽ bằng êke.','measure')
  if level=='V':return q(f'Trên giấy kẻ ô có {a+2} đường dọc và {a} đường ngang. Mỗi đường dọc cắt tất cả các đường ngang. Có bao nhiêu giao điểm?',a*(a+2),f'Mỗi đường dọc gặp{a}đường ngang;{a+2}×{a}={a*(a+2)}.','table')
  if level=='N':return q(f'Có {a+2} đường thẳng khác nhau cùng vuông góc với đường d. Chúng cùng nằm trên mặt phẳng. Trong nhóm {a+2} đường đó có bao nhiêu cặp song song?',(a+2)*(a+1)//2,f'Mọi cặp trong nhóm đều song song. Ghép đường1với các đường sau:{a+1}cặp, đường2còn{a},…;tổng{(a+2)*(a+1)//2}. Không tính d trong nhóm.','table')
  vertical=3+slot;horizontal=3;count=math.comb(vertical,2)*math.comb(horizontal,2);return q(f'Lưới gồm {vertical} đường dọc và 3 đường ngang, mỗi đường dọc vuông góc mỗi đường ngang. Có bao nhiêu hình chữ nhật có cạnh nằm trên các đường đó? Tính cả hình vuông.',count,f'Chọn2đường dọc làm cạnh bên:có{math.comb(vertical,2)}cách. Chọn2trong3đường ngang:có3cách. Ghép được{count}hình. Có thể liệt kê các khoảng dọc/ngang, không cần học công thức tổ hợp.','table')
 if n==13:
  if level=='C':
   if slot==0:return q(f'Hình bình hành có hai cạnh kề {a+3} cm và {a+6} cm. Tính chu vi.',2*(2*a+9),f'Hai cặp cạnh đối bằng nhau:P=({a+3}+{a+6})×2={4*a+18}cm.','measure')
   if slot==1:return q(f'Hình thoi có cạnh {a+4} cm. Chu vi bao nhiêu cm?',4*(a+4),'Bốn cạnh bằng nhau;chu vi=4×cạnh.','measure')
   return q('Hình lập phương có bao nhiêu mặt, cạnh, đỉnh?',[6,12,8],'Đếm có hệ thống:6mặt,12cạnh,8đỉnh.','measure',['Số mặt','Số cạnh','Số đỉnh'])
  if level=='V':return q(f'Xếp {a+1} khối lập phương giống nhau sát nhau thành một hàng thẳng. Hai khối liền nhau áp trọn một mặt vào nhau. Có bao nhiêu mặt vuông nhỏ lộ ra ngoài, kể cả các mặt đáy?',4*(a+1)+2,f'{a+1}khối có{6*(a+1)}mặt;{a}chỗ dính che2mặt/chỗ. Còn{6*(a+1)}−{2*a}={4*(a+1)+2}.','pattern')
  if level=='N':return q(f'Có {4*(a+2)} ô vuông cạnh 1 cm. Ghép kín thành hình chữ nhật theo hai cách: 1 hàng và 4 hàng. Chu vi hai hình lần lượt là bao nhiêu cm?',[2*(1+4*(a+2)),2*(4+a+2)],f'Cách1:dài{4*(a+2)},rộng1,chu vi{2*(1+4*(a+2))}. Cách2:dài{a+2},rộng4,chu vi{2*(a+6)}. Diện tích giữ nguyên nhưng chu vi khác.','measure',['Chu vi cách 1','Chu vi cách 2'])
  length=3+slot;width=2+slot;return q(f'Xếp một lớp khối lập phương thành hình chữ nhật {length} × {width} khối, không chồng tầng. Có bao nhiêu mặt vuông nhỏ ở ngoài, kể cả đáy?',2*length*width+2*(length+width),f'Mặt trên+đáy:2×{length}×{width}={2*length*width}. Bốn bên:{2*(length+width)}. Tổng{2*length*width+2*(length+width)}. Không đếm mặt khối dính bên trong.','measure')
 if n==14:
  data=[8+2*k,12+2*k,10+2*k,14+2*k]
  if level=='C':
   if slot==0:return q(f'Biểu đồ ghi 1 vạch = 2 quyển sách. Cột A cao {a+3} vạch. A đọc bao nhiêu quyển?',2*(a+3),f'Đọc chú giải trước: {a+3}×2={2*(a+3)}quyển.','data')
   if slot==1:return q(f'Bốn nhóm A, B, C, D lần lượt đọc được {data[0]}, {data[1]}, {data[2]} và {data[3]} quyển sách. Cả bốn nhóm đọc được bao nhiêu quyển?',sum(data),f'Cộng4giá trị:{sum(data)}quyển.','data')
   return q(f'Bốn nhóm A, B, C, D lần lượt đọc được {data[0]}, {data[1]}, {data[2]} và {data[3]} quyển sách. Nhóm D đọc nhiều hơn nhóm A bao nhiêu quyển?',6,f'{data[3]}−{data[0]}=6.','data')
  if level=='V':return q(f'Bốn nhóm đọc {", ".join(map(str,data))} quyển sách. Trung bình mỗi nhóm bao nhiêu quyển?',sum(data)//4,f'Tổng{sum(data)};chia4={sum(data)//4}.','data')
  if level=='N':return q(f'Bảng đọc sách: A {10+a}, B chưa ghi, C {14+a}, D {16+a}. Biết trung bình 4 nhóm là {14+a}. Nhóm B đọc bao nhiêu quyển?',16+a,f'Tổng4×{14+a}={56+4*a};trừ3nhóm đã biết{40+3*a},còn{16+a}. Ô trống không được tự hiểu là0.','reverse')
  return q(f'Biểu đồ dùng số nguyên vạch, mỗi vạch 2 quyển. Hai nhóm có tổng {28+4*k} quyển; nhóm A hơn B 4 quyển. Hãy tìm A, B và số vạch cột A.',[16+2*k,12+2*k,8+k],f'Tổng–hiệu:A{16+2*k},B{12+2*k};cột A ({16+2*k}):2={8+k}vạch. Kiểm tổng và chú giải.','diagram',['Sách A','Sách B','Vạch cột A'])
 if n==15:
  d=8+2*(k%3);num=3+k%3
  if level=='C':
   if slot==0:return q(f'Chia một chiếc bánh thành {d} phần bằng nhau rồi lấy {num} phần. Viết phân số chỉ phần bánh đã lấy.',F(num,d),f'Chọn{num}trong{d}phần bằng nhau: {num}/{d}. Chấp nhận phân số tương đương.','diagram')
   if slot==1:return q(f'Phân số {d+num}/{d} lớn hơn, bằng hay nhỏ hơn 1? Nhập: lớn hơn, bằng hoặc nhỏ hơn.','lớn hơn',f'Tử{d+num}>mẫu{d}nên lớn hơn1.','diagram')
   return q(f'Đoạn 0 đến 1 chia {d} khoảng bằng nhau. Vạch thứ {num} tính từ 0 là số nào?',F(num,d),f'Mỗi khoảng1/{d};{num}khoảng là{num}/{d}.','diagram')
  if level=='V':return q(f'Hộp có {d} viên bi đỏ và {num} viên bi xanh. Số bi đỏ chiếm bao nhiêu phần tổng số bi trong hộp? Viết dưới dạng phân số.',F(d,d+num),f'Toàn nhóm{d}+{num}={d+num};đỏ{d}nên{d}/{d+num}.','diagram')
  if level=='N':return q(f'Một dải gồm {d} ô bằng nhau. Tô {num} ô xanh rồi tô đỏ thêm 2 ô khác chưa tô. Phân số phần chưa tô của dải ban đầu là bao nhiêu?',F(d-num-2,d),f'Đã tô{num+2};còn{d-num-2}trong{d}ôban đầu nên{F(d-num-2,d)}.','diagram')
  return q(f'Có {d} ô bằng nhau. Tô xanh một số ô lớn hơn 1/2 cả dải nhưng nhỏ hơn 3/4 cả dải. Có bao nhiêu số lượng ô xanh nguyên thỏa điều kiện?',len([x for x in range(d+1) if F(1,2)<F(x,d)<F(3,4)]),f'1/2dải là{d//2}ô;3/4dải là{F(3*d,4)}ô. Xét các số nguyên nằm hẳn giữa hai mốc: '+', '.join(str(x) for x in range(d+1) if F(1,2)<F(x,d)<F(3,4))+'.','table')
 if n==16:
  if level=='C':
   if slot==0:return q(f'Rút gọn {6*a}/{8*a} đến tối giản.',F(3,4),f'Cả tử và mẫu chia{2*a}:được3/4.','common')
   if slot==1:return q(f'Điền tử số: 3/5 = □/{5*a}.',3*a,f'Mẫu nhân{a},tử cũng nhân{a}:3×{a}={3*a}.','common')
   return q(f'Điền mẫu số: 2/7 = {2*a}/□.',7*a,f'Tử nhân{a},mẫu7cũng nhân{a}={7*a}.','common')
  if level=='V':return q(f'Chia một dải giấy thành {4*a} phần bằng nhau rồi tô màu {3*a} phần. Viết phân số tối giản chỉ phần đã tô màu.',F(3,4),f'{3*a}/{4*a};chia cả hai cho{a},được3/4.','common')
  if level=='N':return q(f'Phân số 3/5 được nhân cả tử và mẫu cùng một số tự nhiên khác 0. Tử mới và mẫu mới cộng lại bằng {8*a}. Tìm tử mới và mẫu mới.',[3*a,5*a],f'Tổng tử+mẫu ban đầu8;hệ số={8*a}:8={a};tử{3*a},mẫu{5*a}.','reverse',['Tử mới','Mẫu mới'])
  limit=30+5*k;cases=[(3*t,4*t) for t in range(1,limit+1) if 4*t<=limit and (3*t)%2==0];return q(f'Phân số bằng 3/4 có tử và mẫu là số nguyên dương, mẫu không vượt {limit}, tử là số chẵn. Có bao nhiêu cặp tử/mẫu?',len(cases),'Mọi cặp có dạng3lần/4lần của cùng số. Để tử chẵn, hệ số chẵn. Các cặp: '+', '.join(f'{x}/{y}' for x,y in cases)+'.','table')
 if n==17:
  if level=='C':
   if slot==0:return q(f'Chọn dấu <, > hoặc = để điền vào ô vuông. {a}/16 □ {a+3}/16.','<','Cùng mẫu16,tử bên trái nhỏ hơn3.','common')
   if slot==1:return q('Chọn dấu <, > hoặc = để điền vào ô vuông. 3/4 □ 5/8.','>','3/4=6/8>5/8.','common')
   return q(f'Chọn dấu <, > hoặc = để điền vào ô vuông. 3/{a+3} □ 3/{2*(a+3)}.','>','Cùng tử dương,mẫu bên trái nhỏ hơn nên phần lớn hơn.','diagram')
  if level=='V':return q(f'Hai bạn dùng cùng một dải. A tô 3/4 dải, B tô {5+k%2}/8 dải. Phần A có lớn hơn B không? Nhập có hoặc không.','có' if k%2==0 else 'không','3/4=6/8;so với'+str(5+k%2)+'/8. Bằng nhau thì không phải lớn hơn.','common')
  if level=='N':
   d=16+8*(k%3);return q(f'Có bao nhiêu phân số tử nguyên, mẫu {d}, lớn hơn 1/2 và nhỏ hơn 3/4?',len([t for t in range(d+1) if F(1,2)<F(t,d)<F(3,4)]),f'Quy đồng hai đầu thành{d//2}/{d}và{3*d//4}/{d};đếm các tử nằm giữa,không lấy hai đầu.','table')
  # inequalities over fixed finite integer denominator
  num=3+slot;opts=[d for d in range(1,31) if F(1,2)<F(num,d)<F(3,4)];return q(f'Với tử số {num}, xét các mẫu nguyên dương d không vượt 30 để 1/2 < {num}/d < 3/4. Có mấy mẫu thỏa? Mẫu nhỏ nhất và lớn nhất là bao nhiêu?',[len(opts),min(opts),max(opts)],f'Thử có hệ thống,so bằng phân số tương đương. Các mẫu thỏa: '+', '.join(map(str,opts))+'. Không lấy trường hợp bằng đầu mút.','table',['Số mẫu','Mẫu nhỏ nhất','Mẫu lớn nhất'])
 if n==18:
  if level=='C':
   if slot==0:return q(f'Tính {a}/16 + 3/16.',F(a+3,16),f'Cộng tử giữ mẫu:({a}+3)/16={F(a+3,16)}.','common')
   if slot==1:return q(f'Tính {a+5}/20 − {a}/20.',F(1,4),'Trừ tử:5/20=1/4.','common')
   return q('Tính 1 − 3/8.',F(5,8),'1=8/8;8/8−3/8=5/8.','common')
  if level=='V':return q(f'Một bình chứa đầy nước. Lần đầu dùng 1/4 bình, lần sau dùng thêm {3+k%2}/8 bình. Cả hai lần đều tính theo lượng nước ban đầu. Còn lại bao nhiêu phần bình?',F(3-k%2,8),f'Đưa1/4thành2/8;đã dùng{5+k%2}/8;còn{3-k%2}/8.','common')
  if level=='N':return q(f'Một số cộng 3/8 rồi trừ 1/4 được {5+k}/8. Số ban đầu là bao nhiêu?',F(4+k,8),f'Đi ngược:{5+k}/8+1/4−3/8={4+k}/8.','reverse')
  total=12+4*(k%3);opts=[(x,y) for x in range(1,total) for y in range(1,total) if F(x,total)+F(y,total)==F(3,4) and x<y];return q(f'Hai phân số dương có cùng mẫu {total}, phân số thứ nhất nhỏ hơn thứ hai. Tổng bằng 3/4. Có bao nhiêu cặp tử số nguyên thỏa? Không tính đổi thứ tự.',len(opts),f'Tổng hai tử bằng{3*total//4}. Xét tử đầu từ1,ngừng khi không còn nhỏ hơn tử sau. Cặp tử: '+', '.join(f'{x}/{y}' for x,y in opts)+'.','table')
 if n==19:
  if level=='C':
   if slot==0:return q(f'Tính {a}/6 × 3/4.',F(a,8),f'Nhân tử/mẫu:{3*a}/24={F(a,8)}.','common')
   if slot==1:return q(f'Tìm 3/8 của {8*(a+3)} quyển sách.',3*(a+3),f'{8*(a+3)}:8×3={3*(a+3)}quyển.','diagram')
   return q(f'Tính 2 × {a}/5.',F(2*a,5),f'2=2/1;nhân tử2×{a},mẫu1×5.','common')
  if level=='V':return q(f'Có {12*(a+2)} viên bi. Lần đầu, An cho bạn 1/4 số bi. Lần sau, An cho thêm 1/3 số bi còn lại. Cuối cùng An còn mấy viên bi?',6*(a+2),f'Lần1còn3/4×{12*(a+2)}={9*(a+2)};lần2còn2/3×{9*(a+2)}={6*(a+2)}.','diagram')
  if level=='N':return q(f'3/5 số sách trong tủ là {3*(a+10)} quyển. Tủ có bao nhiêu quyển?',5*(a+10),f'1/5là{a+10};5/5là{5*(a+10)}quyển.','reverse')
  start=12*(a+2);return q(f'Hộp có {start} viên. A lấy 1/3 số ban đầu, B lấy 1/4 số còn sau A. Sau đó C lấy 1/2 số còn sau B. Tìm số viên A, B, C và số cuối cùng.',[4*(a+2),2*(a+2),3*(a+2),3*(a+2)],f'A lấy{4*(a+2)},còn{8*(a+2)}.B lấy{2*(a+2)},còn{6*(a+2)}.C lấy{3*(a+2)},cuối{3*(a+2)}. Các phần phải theo đúng toàn thể ở từng bước.','diagram',['A lấy','B lấy','C lấy','Còn cuối'])
 if n==20:
  if level=='C':
   if slot==0:return q(f'Tính {a}/6 : 2/3.',F(a,4),f'Nhân phân số đảo của số chia:{a}/6×3/2={F(a,4)}.','common')
   if slot==1:return q(f'Chia đều {a}/4 lít nước vào 2 chai. Mỗi chai có bao nhiêu lít nước?',F(a,8),f'{a}/4:2={a}/8.','diagram')
   return q(f'Rót {a}/2 lít nước vào các cốc, mỗi cốc chứa 1/4 lít. Rót đầy được bao nhiêu cốc?',2*a,f'{a}/2:1/4={a}/2×4={2*a}cốc.','diagram')
  if level=='V':return q(f'Có {4*a+3}/8 lít nước, mỗi cốc đầy cần 1/4 lít. Rót được bao nhiêu cốc đầy và còn bao nhiêu lít?',[2*a+1,F(1,8)],f'Mỗi cốc2/8lít;{4*a+3}:2được{2*a+1}dư1(phần tám). Dư1/8lít.','diagram',['Số cốc đầy','Lít còn dư'])
  if level=='N':return q(f'Một số chia cho 3/4 rồi cộng 1/2 được {2*a+1}/2. Số ban đầu bao nhiêu?',F(3*a,4),f'Đi ngược:trừ1/2được{a};nhân3/4được{F(3*a,4)}.','reverse')
  total=F(3+a,2);small=F(1,4);large=F(3,8);cases=[(x,y) for x in range(int(total/small)+1) for y in range(int(total/large)+1) if x*small+y*large==total and x>0 and y>0];return q(f'Rót hết {total} lít vào các cốc 1/4 lít và 3/8 lít, mọi cốc đều đầy, dùng ít nhất một cốc mỗi loại. Có bao nhiêu cách chọn số cốc hai loại?',len(cases),'Đổi về1/8lít: cốc nhỏ2phần,cốc lớn3phần,tổng'+str(total*8)+'phần. Xét số cốc lớn tăng dần,phần còn chia hết2. Các cặp (nhỏ,lớn): '+', '.join(f'{x}/{y}' for x,y in cases)+'.','table')
 if n==21:
  if level=='C':
   if slot==0:return q(f'Một quyển sách có {12*(a+2)} trang. An đã đọc 1/3 số trang. An còn bao nhiêu trang chưa đọc?',8*(a+2),f'Đã đọc{4*(a+2)},còn{8*(a+2)}.','diagram')
   if slot==1:return q(f'Một dải ruy băng dài {a} m. Sau khi cắt đi 1/4 chiều dài ban đầu, dải ruy băng còn dài bao nhiêu mét?',F(3*a,4),f'Còn3/4dải: {a}×3/4={F(3*a,4)}m.','common')
   return q(f'Bình có 3/4 lít nước. Rót thêm {a}/8 lít vào bình. Bây giờ bình chứa bao nhiêu lít nước?',F(a+6,8),f'3/4=6/8;cộng{a}/8được{F(a+6,8)}.','common')
  if level=='V':return q(f'Sân hình chữ nhật {a+6} m × 8 m. Dùng 1/4 diện tích trồng hoa. Diện tích còn lại bao nhiêu m²?',6*(a+6),f'Tổng8×{a+6}={8*(a+6)};còn3/4nên{6*(a+6)}m².','measure')
  if level=='N':return q(f'Đọc 1/3 số trang ban đầu rồi đọc tiếp 1/4 số còn lại. Cuối còn {6*(a+2)} trang. Ban đầu có bao nhiêu trang?',12*(a+2),f'Cuối là3/4số sau lượt1,nên sau lượt1={8*(a+2)}. Đó là2/3ban đầu,nên ban đầu={12*(a+2)}.','reverse')
  length=3+slot;# lengths 3,4,5 and segments3/8 1/4 exact fill integer # count
  cases=[(x,y) for x in range(4*length+1) for y in range(8*length//3+1) if F(x,4)+F(3*y,8)==length and x>0 and y>0];best=min(x+y for x,y in cases);return q(f'Dải dài {length} m được cắt hết thành các đoạn 1/4 m và 3/8 m, có ít nhất một đoạn mỗi loại, không hao hụt. Ít nhất có bao nhiêu đoạn?',best,f'Đổi1/8m:tổng{8*length},đoạn ngắn2phần,dài3phần. Cặp số đoạn (ngắn,dài) hợp lệ: '+', '.join(f'{x}/{y}' for x,y in cases)+f'. Tính tổng từng cặp,nhỏ nhất{best}.','table')
 if n==22:
  red=6+a;blue=4+a;green=2+a;total=red+blue+green
  if level=='C':
   if slot==0:return q(f'Mỗi lượt quay, kim chỉ vào một màu. Kim đã chỉ màu đỏ {red} lần, xanh {blue} lần và vàng {green} lần. Có tất cả bao nhiêu lượt quay?',total,f'Mỗi lượt đúng một màu;tổng{red}+{blue}+{green}={total}.','data')
   if slot==1:return q('Hộp chỉ có bi đỏ. Rút một bi: ra màu xanh là chắc chắn, có thể hay không thể? Nhập đúng một cụm.','không thể','Không có bi xanh trong hộp nên không thể rút xanh.','data')
   return q('Hộp chỉ có bi đỏ. Rút một bi: ra màu đỏ là chắc chắn, có thể hay không thể?','chắc chắn','Mọi bi trong hộp đều đỏ.','data')
  if level=='V':return q(f'Sau {total} lượt quay, kim chỉ màu đỏ {red} lần và màu xanh {blue} lần. Các lượt còn lại đều là màu vàng. Kim chỉ màu vàng bao nhiêu lần?',green,f'{total}−{red}−{blue}={green}.','data')
  if level=='N':return q(f'Hộp có bi đỏ và xanh. Mỗi lượt rút một bi rồi bỏ lại và trộn. Đã ra đỏ {a} lượt liên tiếp. Lượt tiếp theo chắc chắn ra xanh không? Nhập có hoặc không.','không','Các lượt trước không buộc lần sau đổi màu. Vì bỏ lại và trộn,hộp vẫn có cả đỏ và xanh.','data')
  counts=[(x,2*x) for x in range(1,total+1) if 3*x==total];# make feasible set and reconstruction by given count not formal probability
  nsmall=5+a;return q(f'Bảng trò chơi có ba màu, tổng {6*nsmall} lượt. Đỏ nhiều gấp đôi xanh; vàng bằng xanh và thêm {2*nsmall} lượt. Tìm số lượt đỏ, xanh, vàng.',[2*nsmall,nsmall,3*nsmall],f'Lấy xanh làm1đoạn. Đỏ2đoạn,vàng1đoạn+{2*nsmall}. Bỏ phần thêm,còn{4*nsmall}cho4đoạn. Xanh{nsmall},đỏ{2*nsmall},vàng{3*nsmall}. Đây là kiểm bảng đếm,không dự đoán lượt sau.','diagram',['Đỏ','Xanh','Vàng'])
 raise ValueError((n,level,k))
