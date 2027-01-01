def make_question(n,level,k):
 a=k+2; slot=k%3
 if n==1:
  if level=='C':
   if slot==0:return q(f'Tính {24+a} + 6 × 4.',48+a,f'Làm phép nhân trước, được 6 × 4 = 24. Bây giờ cộng {24+a} + 24 = {48+a}.','group')
   if slot==1:return q(f'Có {a} hộp bút, mỗi hộp có 8 chiếc. Tất cả có bao nhiêu chiếc bút?',a*8,f'Mỗi hộp có 8 chiếc bút. Có {a} hộp như vậy nên số bút là {a} × 8 = {a*8} chiếc.','diagram')
   return q(f'Một hình chữ nhật dài {a+5} cm và rộng {a} cm. Tính chu vi theo cm.',2*(2*a+5),f'Đi quanh hình chữ nhật, em đi qua hai cạnh dài và hai cạnh rộng. Chu vi bằng ({a+5} + {a}) × 2 = {2*(2*a+5)} cm.','measure')
  if level=='V':return q(f'Có {a+4} hộp, mỗi hộp có 6 chiếc bút. An tặng bạn {2*a} chiếc rồi chia đều số còn lại vào 2 ngăn. Mỗi ngăn có bao nhiêu chiếc bút?',2*a+12,f'Lúc đầu có {a+4} × 6 = {(a+4)*6} chiếc bút. Tặng bạn {2*a} chiếc, còn {(a+4)*6-2*a} chiếc. Chia đều vào 2 ngăn, mỗi ngăn có {(a+4)*6-2*a} : 2 = {2*a+12} chiếc.','diagram')
  if level=='N':return q(f'Một số nhân 4 rồi bớt {a} được {4*(20+a)-a}. Tìm số ban đầu.',20+a,f'Trước khi bớt {a}, kết quả là {4*(20+a)-a} + {a} = {4*(20+a)}. Chia cho 4 để tìm số ban đầu, được {4*(20+a)} : 4 = {20+a}.','reverse')
  total=24+2*k;return q(f'Một hình chữ nhật có chiều dài và chiều rộng là số nguyên dương tính theo cm. Chiều dài lớn hơn chiều rộng và tổng hai kích thước là {total} cm. Tìm chiều dài, chiều rộng để diện tích lớn nhất và tính diện tích đó.',[total//2+1,total//2-1,(total//2+1)*(total//2-1)],f'Khi tổng hai cạnh không đổi, hai cạnh càng gần nhau thì tích càng lớn. Hai cạnh phải khác nhau nên từ {total//2} và {total//2}, ta bớt 1 ở cạnh này và thêm 1 ở cạnh kia. Dài {total//2+1} cm, rộng {total//2-1} cm, diện tích {total//2+1} × {total//2-1} = {(total//2+1)*(total//2-1)} cm².','table',['Dài (cm)','Rộng (cm)','Diện tích (cm²)'])
 if n==2:
  if level=='C':
   if slot==0:return q(f'Trong số {a} 305 617, chữ số 3 có giá trị bao nhiêu?',300000,'Đếm từ bên phải sang, chữ số 3 đứng ở hàng trăm nghìn. Giá trị của nó là 3 × 100 000 = 300 000.','place')
   if slot==1:
    x=1234567+k*10000;return q(f'Làm tròn {x:,} đến hàng nghìn (dấu phẩy ngăn nhóm nghìn).',((x+500)//1000)*1000,f'Chữ số hàng trăm là 5 nên tăng chữ số hàng nghìn thêm 1, rồi thay ba chữ số cuối bằng 0. Kết quả là {((x+500)//1000)*1000}.','place')
   return q(f'Từ 0 đến {20+2*k}, kể cả hai đầu, có bao nhiêu số chẵn?',11+k,f'Dãy 0, 2, 4, …, {20+2*k} có {20+2*k} : 2 = {10+k} khoảng cách. Tính cả số 0 ở đầu, ta có {10+k} + 1 = {11+k} số chẵn.','pattern')
  if level=='V':return q(f'Điền một chữ số vào ô vuông trong số 4□2. Có mấy cách điền để số nhận được lớn hơn {472+10*(k%2)}?',2-k%2,f'Hàng trăm và hàng đơn vị giống nhau. Để số mới lớn hơn, hàng chục phải lớn hơn {7+k%2}. ' + ('Chọn 8 hoặc 9, có 2 cách.' if k%2==0 else 'Chỉ chọn được 9, có 1 cách.'),'place')
  if level=='N':
   start=10+a;steps=5+a;return q(f'Dãy bắt đầu ở {start}. Quy tắc: lần lượt cộng 2,4,6,8,… (mỗi lần số cộng tăng 2). Sau {steps} lần cộng, được số nào?',start+steps*(steps+1),f'Các số cộng thêm là 2, 4, …, {2*steps}. Trung bình của dãy cách đều này là (2 + {2*steps}) : 2 = {steps+1}. Tổng các số cộng thêm là {steps} × {steps+1} = {steps*(steps+1)}. Cộng với số đầu, ta được {start+steps*(steps+1)}.','pattern')
  # digit enumeration independently verifiable
  digits=[0,2,4,7];nums=[]
  import itertools
  for p in itertools.permutations(digits):
   if p[0] and p[-1]%2==0:nums.append(int(''.join(map(str,p))))
  bound=3000+k*100;opts=[x for x in nums if x>bound];return q(f'Dùng mỗi chữ số 0,2,4,7 đúng một lần lập số chẵn có bốn chữ số lớn hơn {bound}. Có bao nhiêu số? Số nhỏ nhất thỏa điều kiện là số nào?',[len(opts),min(opts)],f'Hàng nghìn phải là 4 hoặc 7. Hàng đơn vị phải chẵn và khác chữ số đã dùng. Đổi chỗ hai chữ số còn lại, rồi giữ các số lớn hơn {bound}. Ta có ' + ', '.join(map(str,sorted(opts))) + f'. Vậy có {len(opts)} số, nhỏ nhất là {min(opts)}.','table',['Số cách','Số nhỏ nhất'])
 if n==3:
  if level=='C':
   if slot==0:return q(f'Tính 72 : (3 × 4) + {a}.',6+a,f'Tính trong ngoặc trước, 3 × 4 = 12. Chia 72 cho 12 được 6. Cuối cùng, 6 + {a} = {6+a}.','group')
   if slot==1:return q(f'a={a}, b=5, c=4. Tính a + b × c.',a+20,f'Thay các chữ bằng số được {a} + 5 × 4. Nhân trước, 5 × 4 = 20. Cộng sau, {a} + 20 = {a+20}.','group')
   return q(f'Tính ({30+a} + {70-a}) × 8.',800,f'Trong ngoặc, {30+a} + {70-a} = 100. Nhân tổng vừa tìm với 8, ta có 100 × 8 = 800.','group')
  if level=='V':return q(f'Tính {37+a} × 6 + {63-a} × 6 bằng cách thuận tiện nhất.',600,f'Cả hai tích đều có thừa số 6. Gộp lại thành ({37+a} + {63-a}) × 6 = 100 × 6 = 600.','group')
  if level=='N':return q(f'Điền số vào ô: □ × 7 + {a} = {7*(a+9)+a}.',a+9,f'Bớt {a} ở hai vế để tìm tích, được {7*(a+9)+a} − {a} = {7*(a+9)}. Chia tích cho 7, ta tìm được số cần điền là {a+9}.','reverse')
  # finite placement choices 3x3
  vals=[a,a+2,a+5];import itertools
  cases=[(p,p[0]+p[1]*p[2]) for p in itertools.permutations(vals)];v=min(x[1] for x in cases)
  return q(f'Có ba thẻ số {vals[0]}, {vals[1]}, {vals[2]}. Dùng mỗi thẻ một lần điền vào a + b × c. Giá trị nhỏ nhất là bao nhiêu?',v,f'Đổi chỗ hai thừa số không làm đổi tích. Lần lượt chọn {a}, {a+2}, {a+5} làm số đứng trước dấu cộng, ta được {a+(a+2)*(a+5)}, {a+2+a*(a+5)}, {a+5+a*(a+2)}. Nhỏ nhất là {v}.','table')
 if n==4:
  angle=[60,90,120][slot]
  if level=='C':return q(f'Góc có số đo {angle}°. Đó là góc nhọn, góc vuông hay góc tù? Nhập nhọn, vuông hoặc tù.',{60:'nhọn',90:'vuông',120:'tù'}[angle],{60:'Lấy góc vuông 90° làm mốc. Góc 60° nhỏ hơn góc vuông nên là góc nhọn.',90:'Góc vuông có số đo 90°. Góc đã cho có đúng số đo đó nên là góc vuông.',120:'Góc 120° lớn hơn góc vuông 90° và nhỏ hơn góc bẹt 180°. Đó là góc tù.'}[angle],'measure')
  if level=='V':return q(f'Một góc bẹt được chia thành hai góc kề nhau. Góc thứ nhất bằng {50+5*k}°. Góc thứ hai bằng bao nhiêu độ?',130-5*k,f'Góc bẹt có số đo 180°. Bớt số đo góc thứ nhất, góc thứ hai bằng 180° − {50+5*k}° = {130-5*k}°.','diagram')
  if level=='N':return q(f'Một góc vuông chia thành ba góc kề nhau. Góc thứ hai hơn góc thứ nhất {3*a}°, góc thứ ba bằng góc thứ nhất. Tìm ba góc theo thứ tự.',[30-a,30+2*a,30-a],f'Bớt {3*a}° ở góc thứ hai để ba góc bằng nhau. Góc thứ nhất và góc thứ ba đều bằng (90° − {3*a}°) : 3 = {30-a}°. Cộng lại phần hơn, góc thứ hai bằng {30-a}° + {3*a}° = {30+2*a}°.','diagram',['Góc 1 (độ)','Góc 2 (độ)','Góc 3 (độ)'])
  # ensure integer larger values bounded, no fractional angle issue accepted fractions
  target=150+5*(k%3);cases=[(x,y) for x in range(10,90,10) for y in range(x+10,90,10) if x+y==target];return q(f'Hai góc nhọn khác nhau đều có số đo là bội của 10°. Góc bé nhỏ hơn góc lớn; tổng hai góc là {target if target%10==0 else 140}°. Có bao nhiêu cặp số đo? (Không đổi ngược thứ tự.)',len(cases) if target%10==0 else 1,{150:'Góc nhọn lớn nhất là bội của 10° chỉ có thể tới 80°. Ghép với 70° vừa đủ 150°. Nếu giảm góc lớn thì tổng không đạt 150°, nên có 1 cặp.',155:'Tổng cần đạt là 140°. Nếu hai góc bằng nhau thì mỗi góc là 70°, trái với đề. Góc lớn hơn 70° chỉ có thể là 80°, khi ấy góc bé là 60°. Có 1 cặp.',160:'Hai góc nhọn khác nhau lớn nhất được chọn là 80° và 70°. Tổng chỉ bằng 150°, nhỏ hơn 160°, nên có 0 cặp.'}[target],'table')
 if n==5:
  if level=='C':
   if slot==0:return q(f'{a} tạ 35 kg bằng bao nhiêu kg?',100*a+35,f'Mỗi tạ bằng 100 kg. Đổi {a} tạ được {a} × 100 = {100*a} kg. Cộng thêm 35 kg được {100*a+35} kg.','common')
   if slot==1:return q(f'{a} phút 15 giây bằng bao nhiêu giây?',60*a+15,f'Một phút có 60 giây. Đổi {a} phút được {a} × 60 = {60*a} giây. Cộng thêm 15 giây được {60*a+15} giây.','common')
   year=1900+k;return q(f'Năm {year} thuộc thế kỉ nào? Nhập số thế kỉ bằng chữ số thường.',(year-1)//100+1,f'Thế kỉ thứ {(year-1)//100+1} bắt đầu từ năm {((year-1)//100)*100+1} và kết thúc vào năm {((year-1)//100+1)*100}. Năm {year} nằm trong khoảng này.','common')
  if level=='V':return q(f'Buổi học bắt đầu 8 giờ {10+a} phút, kéo dài 45 phút. Kết thúc lúc mấy giờ mấy phút?',[8+(55+a)//60,(55+a)%60],f'Cộng số phút, ta có {10+a} + 45 = {55+a} phút. ' + (f'Đổi 60 phút thành 1 giờ, còn {a-5} phút. Buổi học kết thúc lúc 9 giờ {a-5} phút.' if a>=5 else f'Chưa đủ 60 phút nên vẫn là 8 giờ. Buổi học kết thúc lúc 8 giờ {55+a} phút.'),'diagram',['Giờ','Phút'])
  if level=='N':return q(f'Kho có {200+a*10} kg gạo. Mỗi chuyến xe chở được nhiều nhất 90 kg. Cần ít nhất mấy chuyến để chở hết số gạo?',math.ceil((200+a*10)/90),f'Mỗi chuyến chở tối đa 90 kg. Sau {(200+a*10)//90} chuyến chở đầy, còn {(200+a*10)%90} kg. ' + (f'Cần thêm một chuyến, tổng cộng {math.ceil((200+a*10)/90)} chuyến.' if (200+a*10)%90 else 'Đã chở hết nên dừng ở đây.'),'table')
  # cartons weights positive integers only, safe brute force
  w=120+10*k;opts=[(x,y) for x in range(w//30+1) for y in range(w//20+1) if x*30+y*20==w];return q(f'Có các bao gạo nguyên bao 30 kg và 20 kg, đủ mỗi loại. Chọn đúng {w} kg, không mở bao; có thể không chọn một loại. Có bao nhiêu cách chọn số bao mỗi loại?',len(opts),f'Thử từ 0 đến {w//30} bao loại 30 kg. Chỉ giữ những cách mà số ki-lô-gam còn lại chia hết cho 20. Các cặp số bao (loại 30 kg, loại 20 kg) là ' + ', '.join(f'({x}, {y})' for x,y in opts) + f'. Có {len(opts)} cách.','table')
 if n==6:
  if level=='C':
   if slot==0:return q(f'Tính {40003+100*k} − 17586.',22417+100*k,f'Tách 17586 thành 17000 và 586. Trừ 17000 trước, còn {23003+100*k}. Trừ tiếp 586, được {22417+100*k}. Thử cộng lại, {22417+100*k} + 17586 = {40003+100*k}.','group')
   small=20+a;diff=12;return q(f'Hai số có tổng {2*small+diff}, hiệu 12. Tìm số lớn và số bé.',[small+12,small],f'Bớt 12 ở số lớn thì hai số bằng nhau. Số bé bằng ({2*small+12} − 12) : 2 = {small}. Cộng lại phần hơn, số lớn là {small+12}. Viết số lớn trước.','diagram',['Số lớn','Số bé'])
  if level=='V':return q(f'Hai ngăn tủ có tất cả {100+4*k} quyển sách. Ngăn trên nhiều hơn ngăn dưới {20+2*k} quyển. Mỗi ngăn có bao nhiêu quyển sách?',[60+3*k,40+k],f'Bớt {20+2*k} quyển ở ngăn trên thì hai ngăn bằng nhau. Ngăn dưới có ({100+4*k} − {20+2*k}) : 2 = {40+k} quyển. Ngăn trên có {40+k} + {20+2*k} = {60+3*k} quyển.','diagram',['Ngăn trên','Ngăn dưới'])
  if level=='N':return q(f'A và B có {100+4*k} viên bi. Chuyển {8+k} viên từ A sang B thì B hơn A 4 viên. Ban đầu A và B có bao nhiêu viên?',[56+3*k,44+k],f'Sau khi chuyển, A có ({100+4*k} − 4) : 2 = {48+2*k} viên, B có {52+2*k} viên. Trả lại {8+k} viên từ B về A. Ban đầu A có {56+3*k} viên và B có {44+k} viên.','reverse',['A ban đầu','B ban đầu'])
  x=60+3*k;return q(f'Ba hộp có {3*x} viên. A cho B 12; B cho C 18; C cho A 6. Cuối cùng ba hộp bằng nhau. Tìm số bi ban đầu A, B, C.',[x+6,x+6,x-12],f'Cuối cùng mỗi hộp có {x} viên. Làm ngược, chuyển lại 6 viên từ A sang C, rồi 18 viên từ C sang B, sau cùng 12 viên từ B sang A. Vậy ban đầu A có {x} − 6 + 12 = {x+6}, B có {x} + 18 − 12 = {x+6}, C có {x} + 6 − 18 = {x-12} viên.','reverse',['A','B','C'])
 if n==7:
  if level=='C':
   if slot==0:return q(f'Tính {246+a} × 23.',(246+a)*23,f'Tách 23 thành 20 và 3. Hai tích lần lượt là {246+a} × 20 = {(246+a)*20} và {246+a} × 3 = {(246+a)*3}. Cộng lại được {(246+a)*23}.','group')
   if slot==1:return q(f'Tính {36+a} × 100.',(36+a)*100,f'Nhân số tự nhiên với 100 tức là nhân với 10 hai lần. Ta có {36+a} × 10 = {(36+a)*10}, rồi {(36+a)*10} × 10 = {(36+a)*100}.','place')
   return q(f'Tính gọn 25 × {4*(a+3)}.',100*(a+3),f'Tách {4*(a+3)} thành 4 × {a+3}. Ghép 25 với 4 để được 100. Kết quả là 100 × {a+3} = {100*(a+3)}.','group')
  if level=='V':return q(f'Có {a+12} hộp bút. Mỗi hộp đầy có 24 chiếc. Có 3 hộp, mỗi hộp thiếu 4 chiếc. Các hộp khác đều đầy. Có tất cả bao nhiêu bút?',(a+12)*24-12,f'Nếu các hộp đều đầy thì có {a+12} × 24 = {(a+12)*24} chiếc. Ba hộp thiếu tất cả 3 × 4 = 12 chiếc. Vậy có {(a+12)*24} − 12 = {(a+12)*24-12} chiếc bút.','diagram')
  if level=='N':return q(f'Bạn tính một số nhân 19 bằng nhân 20 rồi trừ số đó. Kết quả là {19*(a+30)}. Số đó là bao nhiêu?',a+30,f'Nhân 20 rồi trừ một lần số đó nghĩa là lấy 19 lần số ban đầu. Chia kết quả cho 19, ta được {19*(a+30)} : 19 = {a+30}.','reverse')
  import itertools
  digits=[[2,3,4,6],[1,3,5,8],[2,4,5,7]][slot];opts=[(10*p[0]+p[1],10*p[2]+p[3]) for p in itertools.permutations(digits)];best=max(x*y for x,y in opts);return q(f'Bốn thẻ {", ".join(map(str,digits))}. Dùng mỗi thẻ đúng một lần lập hai số có hai chữ số. Tích lớn nhất là bao nhiêu?',best,'Xét các cách đặt hàng chục trước rồi hàng đơn vị. Các cách tối ưu: '+', '.join(f'{x}×{y}={best}' for x,y in opts if x*y==best and x<y)+'. Kiểm mọi cặp không trùng để xác nhận lớn nhất.','table')
 if n==8:
  divisor=24;quot=30+a;rem=11
  if level=='C':
   if slot==0:return q(f'Chia {divisor*quot+rem} cho 24, tìm thương và số dư.',[quot,rem],f'Ta có 24 × {quot} = {24*quot}. Lấy {divisor*quot+rem} − {24*quot} được {rem}. Vì {rem} nhỏ hơn 24 nên thương là {quot}, số dư là {rem}.','group',['Thương','Số dư'])
   if slot==1:return q(f'Tính {3600+100*k} : 100.',36+k,f'Mỗi trăm gồm 100 đơn vị. Vì {36+k} × 100 = {3600+100*k} nên {3600+100*k} : 100 = {36+k}.','place')
   return q(f'{37+a} × 15 = {(37+a)*15}. Vậy {(37+a)*15} : 15 bằng bao nhiêu?',37+a,f'Nhìn phép nhân {37+a} × 15 = {(37+a)*15}. Lấy tích chia cho thừa số 15, ta được thừa số còn lại là {37+a}.','reverse')
  if level=='V':return q(f'Có {98+24*k} khách, mỗi xe 24 chỗ. Ít nhất cần mấy xe?',5+k,f'Nếu dùng {4+k} xe thì chỉ chở được {4+k} × 24 = {(4+k)*24} khách. Còn 2 khách nên cần thêm 1 xe. Ít nhất phải dùng {5+k} xe.','diagram')
  if level=='N':return q(f'Khi chia một số cho {a+10}, ta được thương là 17 và số dư là 5. Tìm số bị chia.',(a+10)*17+5,f'Nhân thương với số chia rồi cộng số dư. Số ban đầu bằng {a+10} × 17 + 5 = {(a+10)*17+5}. Thử chia lại, số dư 5 nhỏ hơn 17.','reverse')
  divisor=7+k;total=300+10*k;return q(f'Số tự nhiên n nhỏ hơn {total}. Chia n cho {divisor} dư 3. Số n lớn nhất là bao nhiêu?',((total-1-3)//divisor)*divisor+3,f'Số cần tìm bằng một bội của {divisor} cộng 3. Vì số đó nhỏ hơn {total}, bội này không vượt quá {total-4}. Bội lớn nhất phù hợp là {(total-4)//divisor*divisor}. Cộng 3 được {(total-4)//divisor*divisor+3}.','pattern')
 if n==9:
  if level=='C':
   if slot==0:return q(f'Ba ngày liên tiếp, Mai đọc lần lượt {12+a}, {18+a} và {15+a} trang sách. Trung bình mỗi ngày Mai đọc được bao nhiêu trang?',15+a,f'Cả ba ngày Mai đọc {12+a} + {18+a} + {15+a} = {45+3*a} trang. Chia đều cho 3 ngày, trung bình mỗi ngày Mai đọc {45+3*a} : 3 = {15+a} trang.','data')
   if slot==1:return q(f'Trong 4 ngày, An đọc trung bình {20+a} trang sách mỗi ngày. Cả 4 ngày An đọc được bao nhiêu trang?',4*(20+a),f'Trung bình mỗi ngày An đọc {20+a} trang. Cả 4 ngày An đọc {20+a} × 4 = {4*(20+a)} trang.','data')
   return q(f'Ba bạn lần lượt đọc được 0, {12+a*3} và {15+a*3} trang sách. Trung bình mỗi bạn đọc được bao nhiêu trang?',9+2*a,f'Bạn đọc 0 trang vẫn được tính trong nhóm. Tổng là 0 + {12+3*a} + {15+3*a} = {27+6*a} trang. Chia cho 3 bạn, trung bình mỗi bạn đọc {9+2*a} trang.','data')
  if level=='V':return q(f'4 ngày trung bình {20+a} trang. Ba ngày đầu đọc {18+a}, {22+a}, {17+a} trang. Ngày cuối đọc mấy trang?',23+a,f'Bốn ngày cần đọc 4 × {20+a} = {80+4*a} trang. Ba ngày đầu đọc {18+a} + {22+a} + {17+a} = {57+3*a} trang. Ngày cuối đọc {80+4*a} − {57+3*a} = {23+a} trang.','reverse')
  if level=='N':return q(f'Trung bình của ba số là {30+a}. Thêm một số thì trung bình bốn số là {32+a}. Số thêm là bao nhiêu?',38+a,f'Tổng cũ là 3 × {30+a} = {3*(30+a)}. Tổng mới là 4 × {32+a} = {4*(32+a)}. Số vừa thêm bằng tổng mới trừ tổng cũ, tức {4*(32+a)} − {3*(30+a)} = {38+a}.','reverse')
  avg=20+a;total=3*avg;diff=6;# middle=avg, first=avg-6,last=avg+6
  return q(f'Ba số nguyên dương khác nhau tăng dần có trung bình {avg}. Số sau hơn số trước cùng một lượng. Hiệu số lớn nhất và bé nhất là 12. Tìm ba số.',[avg-6,avg,avg+6],f'Ba số cách đều nên số giữa bằng trung bình {avg}. Hai khoảng có tổng 12, mỗi khoảng bằng 6. Bớt 6 rồi thêm 6 từ số giữa, ta tìm được ba số {avg-6}, {avg}, {avg+6}.','diagram',['Số bé','Số giữa','Số lớn'])
 if n==10:
  price=7000+1000*k
  if level=='C':
   if slot==0:return q(f'Mua 5 quyển vở cùng giá hết {5*price} đồng. Mỗi quyển vở giá bao nhiêu đồng?',price,f'Chia đều số tiền mua 5 quyển để tìm giá một quyển. Mỗi quyển giá {5*price} : 5 = {price} đồng.','unit')
   if slot==1:return q(f'Mỗi bút giá {price} đồng. Mua 6 bút hết bao nhiêu đồng?',6*price,f'Cả 6 chiếc bút cùng giá. Lấy giá một chiếc nhân với số chiếc, ta có {price} × 6 = {6*price} đồng.','unit')
   return q(f'Bình có {10*price} đồng. Bình mua 4 món đồ, mỗi món giá {price} đồng. Bình còn bao nhiêu đồng?',6*price,f'Bình mua hết 4 × {price} = {4*price} đồng. Bớt số đã trả khỏi số mang theo, Bình còn {10*price} − {4*price} = {6*price} đồng.','diagram')
  if level=='V':return q(f'4 vở cùng giá hết {4*price} đồng. Mua 7 vở cùng loại với {10*price} đồng. Được trả lại bao nhiêu đồng?',3*price,f'Một quyển vở giá {4*price} : 4 = {price} đồng. Bảy quyển hết {7*price} đồng. Tiền được trả lại là {10*price} − {7*price} = {3*price} đồng.','unit')
  if level=='N':return q(f'Gói 3 bút giá {3*price-3000} đồng, bút lẻ {price} đồng. Cần đúng 8 bút. Ít nhất trả bao nhiêu đồng?',8*price-6000,f'Mua 1 gói tiết kiệm 3000 đồng so với mua lẻ 3 chiếc. Để đủ 8 chiếc, mua nhiều nhất 2 gói rồi thêm 2 chiếc lẻ. Hết 2 × {3*price-3000} + 2 × {price} = {8*price-6000} đồng.','table')
  budget=120+10*k;# cost 15 and 10 thousands; exact budget max count packages4/2? choose exact pens with budget constraint
  cap=10+k;opts=[(x,y) for x in range(cap//3+1) for y in range(cap+1) if 3*x+y==cap];cost=lambda p:18*p[0]+7*p[1];best=min(map(cost,opts));return q(f'Gói 3 bút giá 18 nghìn đồng; bút lẻ giá 7 nghìn. Cần đúng {cap} bút. Có bao nhiêu cách phối số gói và số bút lẻ? Cách rẻ nhất tốn bao nhiêu nghìn đồng?',[len(opts),best],f'Có thể mua từ 0 đến {cap//3} gói, nên có {len(opts)} cách. Mỗi gói thay cho 3 bút lẻ giúp tiết kiệm 3 × 7 − 18 = 3 nghìn đồng. Rẻ nhất là mua {cap//3} gói và {cap%3} bút lẻ, hết {cap//3} × 18 + {cap%3} × 7 = {best} nghìn đồng.','table',['Số cách','Chi phí nhỏ nhất (nghìn đồng)'])
 if n==11:
  if level=='C':
   if slot==0:return q(f'{a} dm² 20 cm² bằng bao nhiêu cm²?',100*a+20,f'Mỗi đề-xi-mét vuông bằng 100 cm². Đổi {a} dm² được {100*a} cm². Cộng thêm 20 cm², kết quả là {100*a+20} cm².','common')
   if slot==1:return q(f'Một hình chữ nhật dài {a+7} cm và rộng 6 cm. Tính diện tích theo cm².',6*(a+7),f'Mỗi hàng có {a+7} ô vuông 1 cm². Có 6 hàng như vậy nên diện tích là {a+7} × 6 = {6*(a+7)} cm².','measure')
   return q(f'{a} cm² bằng bao nhiêu mm²?',100*a,f'Một hình vuông cạnh 1 cm có cạnh dài 10 mm nên diện tích là 10 × 10 = 100 mm². Vậy {a} cm² bằng {a} × 100 = {100*a} mm².','common')
  if level=='V':
   w=12+a;l=w+6;return q(f'Hình chữ nhật chu vi {2*(l+w)} m, chiều dài hơn rộng 6 m. Tìm diện tích.',l*w,f'Nửa chu vi bằng {l+w} m. Chiều rộng là ({l+w} − 6) : 2 = {w} m. Chiều dài là {w} + 6 = {l} m. Diện tích bằng {l} × {w} = {l*w} m².','diagram')
  if level=='N':
   l=10+a;w=8;return q(f'Hình chữ nhật {l} m × 8 m bị cắt ở một góc một hình chữ nhật 3 m × 2 m. Tìm diện tích phần còn và chu vi đường bao phần còn. Các cạnh cắt song song cạnh ban đầu.',[l*w-6,2*(l+w)],f'Diện tích còn lại bằng {l} × 8 − 3 × 2 = {l*w-6} m². Hai đoạn dài 3 m và 2 m mất ở góc được thay bằng hai đoạn dài đúng như vậy ở chỗ lõm. Chu vi vẫn là ({l} + 8) × 2 = {2*(l+w)} m.','measure',['Diện tích (m²)','Chu vi (m)'])
  total=24+2*k;target=(total//2+2)*(total//2-2);pairs=[(l,total-l) for l in range(total//2+1,total) if l*(total-l)==target];return q(f'Hình chữ nhật có cạnh nguyên dương, dài hơn rộng, chu vi {2*total} m, diện tích {target} m². Tìm dài và rộng.',list(pairs[0]),f'Hai cạnh có tổng bằng nửa chu vi, tức {total} m. Thử các chiều rộng nguyên từ 1 đến {total//2-1} m, lấy {total} trừ chiều rộng để tìm chiều dài. Chỉ có {pairs[0][0]} × {pairs[0][1]} = {target} cho đúng diện tích. Chiều dài là {pairs[0][0]} m, chiều rộng là {pairs[0][1]} m.','table',['Dài (m)','Rộng (m)'])
 if n==12:
  if level=='C':
   if slot==0:return q('ABCD là hình chữ nhật, các đỉnh theo thứ tự quanh hình. AB và CD có quan hệ gì? Nhập: song song hoặc vuông góc.','song song','Trên hình chữ nhật ABCD, AB và CD là hai cạnh đối. Kéo dài hai cạnh đó, chúng không cắt nhau. Vậy AB song song với CD.','measure')
   if slot==1:return q('ABCD là hình chữ nhật. AB và BC có quan hệ gì? Nhập: song song hoặc vuông góc.','vuông góc','Hai cạnh kề của hình chữ nhật gặp nhau ở một góc vuông. Vì góc này bằng 90° nên hai cạnh vuông góc với nhau.','measure')
   return q('Một đường thẳng d đi qua A. Qua A có bao nhiêu đường thẳng vuông góc với d trong mặt phẳng?',1,'Qua một điểm cho trước chỉ có một đường vuông góc với d. Vẽ bằng êke.','measure')
  if level=='V':return q(f'Trên giấy kẻ ô có {a+2} đường dọc và {a} đường ngang. Mỗi đường dọc cắt tất cả các đường ngang. Có bao nhiêu giao điểm?',a*(a+2),f'Mỗi đường dọc cắt {a} đường ngang, cho {a} giao điểm. Có {a+2} đường dọc nên tất cả có {a+2} × {a} = {(a+2)*a} giao điểm.','table')
  if level=='N':return q(f'Có {a+2} đường thẳng khác nhau cùng vuông góc với đường d. Chúng cùng nằm trên mặt phẳng. Trong nhóm {a+2} đường đó có bao nhiêu cặp song song?',(a+2)*(a+1)//2,f'Các đường cùng vuông góc với d trong một mặt phẳng nên song song với nhau. Chọn một đường có {a+2} cách, chọn đường thứ hai còn {a+1} cách. Mỗi cặp được tính hai lần nên có {a+2} × {a+1} : 2 = {(a+2)*(a+1)//2} cặp.','table')
  vertical=3+slot;horizontal=3;count=math.comb(vertical,2)*math.comb(horizontal,2);return q(f'Lưới gồm {vertical} đường dọc và 3 đường ngang, mỗi đường dọc vuông góc mỗi đường ngang. Có bao nhiêu hình chữ nhật có cạnh nằm trên các đường đó? Tính cả hình vuông.',count,f'Chọn hai đường dọc làm hai cạnh bên, có {vertical} × {vertical-1} : 2 = {math.comb(vertical,2)} cách. Chọn hai trong ba đường ngang có 3 cách. Số hình chữ nhật là {math.comb(vertical,2)} × 3 = {count}.','table')
 if n==13:
  if level=='C':
   if slot==0:return q(f'Hình bình hành có hai cạnh kề {a+3} cm và {a+6} cm. Tính chu vi.',2*(2*a+9),f'Hình bình hành có hai cặp cạnh đối bằng nhau. Đi một vòng gồm hai lần tổng hai cạnh kề nên chu vi bằng ({a+3} + {a+6}) × 2 = {2*(2*a+9)} cm.','measure')
   if slot==1:return q(f'Hình thoi có cạnh {a+4} cm. Chu vi bao nhiêu cm?',4*(a+4),f'Bốn cạnh của hình thoi bằng nhau. Cộng bốn lần độ dài một cạnh, ta có chu vi {a+4} × 4 = {4*(a+4)} cm.','measure')
   return q('Hình lập phương có bao nhiêu mặt, cạnh, đỉnh?',[6,12,8],'Hình lập phương có mặt trên, mặt đáy và 4 mặt bên, tất cả 6 mặt. Đếm 4 cạnh trên, 4 cạnh dưới và 4 cạnh đứng được 12 cạnh. Trên có 4 đỉnh và dưới có 4 đỉnh, tất cả 8 đỉnh.','measure',['Số mặt','Số cạnh','Số đỉnh'])
  if level=='V':return q(f'Xếp {a+1} khối lập phương giống nhau sát nhau thành một hàng thẳng. Hai khối liền nhau áp trọn một mặt vào nhau. Có bao nhiêu mặt vuông nhỏ lộ ra ngoài, kể cả các mặt đáy?',4*(a+1)+2,f'Nếu để rời có 6 × {a+1} = {6*(a+1)} mặt. Mỗi chỗ ghép che 2 mặt. Có {a} chỗ ghép, nên còn {6*(a+1)} − 2 × {a} = {4*(a+1)+2} mặt lộ ra.','pattern')
  if level=='N':return q(f'Có {4*(a+2)} ô vuông cạnh 1 cm. Ghép kín thành hình chữ nhật theo hai cách: 1 hàng và 4 hàng. Chu vi hai hình lần lượt là bao nhiêu cm?',[2*(1+4*(a+2)),2*(4+a+2)],f'Một hàng có hai cạnh dài {4*(a+2)} cm và hai cạnh dài 1 cm, chu vi {2*(1+4*(a+2))} cm. Nếu chia 4 hàng thì mỗi hàng có {a+2} ô. Chu vi bằng (4 + {a+2}) × 2 = {2*(4+a+2)} cm.','measure',['Chu vi cách 1','Chu vi cách 2'])
  length=3+slot;width=2+slot;return q(f'Xếp một lớp khối lập phương thành hình chữ nhật {length} × {width} khối, không chồng tầng. Có bao nhiêu mặt vuông nhỏ ở ngoài, kể cả đáy?',2*length*width+2*(length+width),f'Mặt trên và mặt dưới có 2 × {length} × {width} = {2*length*width} ô. Bốn mặt bên cao một ô nên thêm 2 × ({length} + {width}) = {2*(length+width)} ô. Cộng lại có {2*length*width+2*(length+width)} mặt vuông.','measure')
 if n==14:
  data=[8+2*k,12+2*k,10+2*k,14+2*k]
  if level=='C':
   if slot==0:return q(f'Biểu đồ ghi 1 vạch = 2 quyển sách. Cột A cao {a+3} vạch. A đọc bao nhiêu quyển?',2*(a+3),f'Mỗi vạch ứng với 2 quyển. Cột A có {a+3} vạch nên nhóm A đọc {a+3} × 2 = {2*(a+3)} quyển sách.','data')
   if slot==1:return q(f'Bốn nhóm A, B, C, D lần lượt đọc được {data[0]}, {data[1]}, {data[2]} và {data[3]} quyển sách. Cả bốn nhóm đọc được bao nhiêu quyển?',sum(data),f'Cộng số sách của cả bốn nhóm, mỗi nhóm chỉ tính một lần. Ta có {data[0]} + {data[1]} + {data[2]} + {data[3]} = {sum(data)} quyển.','data')
   return q(f'Bốn nhóm A, B, C, D lần lượt đọc được {data[0]}, {data[1]}, {data[2]} và {data[3]} quyển sách. Nhóm D đọc nhiều hơn nhóm A bao nhiêu quyển?',6,f'So sánh hai nhóm bằng cách lấy số lớn trừ số bé. Nhóm D đọc nhiều hơn nhóm A là {data[3]} − {data[0]} = 6 quyển.','data')
  if level=='V':return q(f'Bốn nhóm đọc {", ".join(map(str,data))} quyển sách. Trung bình mỗi nhóm bao nhiêu quyển?',sum(data)//4,f'Tổng số sách là {data[0]} + {data[1]} + {data[2]} + {data[3]} = {sum(data)} quyển. Trung bình mỗi nhóm đọc {sum(data)} : 4 = {sum(data)//4} quyển.','data')
  if level=='N':return q(f'Bảng đọc sách: A {10+a}, B chưa ghi, C {14+a}, D {16+a}. Biết trung bình 4 nhóm là {14+a}. Nhóm B đọc bao nhiêu quyển?',16+a,f'Bốn nhóm đọc tổng cộng {14+a} × 4 = {56+4*a} quyển. Ba nhóm đã biết đọc {10+a} + {14+a} + {16+a} = {40+3*a} quyển. Nhóm B đọc {56+4*a} − {40+3*a} = {16+a} quyển.','reverse')
  return q(f'Biểu đồ dùng số nguyên vạch, mỗi vạch 2 quyển. Hai nhóm có tổng {28+4*k} quyển; nhóm A hơn B 4 quyển. Hãy tìm A, B và số vạch cột A.',[16+2*k,12+2*k,8+k],f'Bỏ phần hơn, B có ({28+4*k} − 4) : 2 = {12+2*k} quyển. A có {12+2*k} + 4 = {16+2*k} quyển. Mỗi vạch ứng với 2 quyển nên cột A có {16+2*k} : 2 = {8+k} vạch.','diagram',['Sách A','Sách B','Vạch cột A'])
 if n==15:
  d=8+2*(k%3);num=3+k%3
  if level=='C':
   if slot==0:return q(f'Chia một chiếc bánh thành {d} phần bằng nhau rồi lấy {num} phần. Viết phân số chỉ phần bánh đã lấy.',F(num,d),f'Mẫu số là {d} vì bánh được chia thành {d} phần bằng nhau. Tử số là {num} vì đã lấy {num} phần. Vậy phần lấy đi là {num}/{d} chiếc bánh.','diagram')
   if slot==1:return q(f'Phân số {d+num}/{d} lớn hơn, bằng hay nhỏ hơn 1? Nhập: lớn hơn, bằng hoặc nhỏ hơn.','lớn hơn',f'Nếu có đủ {d} phần thì được 1 đơn vị. Tử số {d+num} lớn hơn mẫu số {d}, nên phân số đã cho lớn hơn 1.','diagram')
   return q(f'Đoạn 0 đến 1 chia {d} khoảng bằng nhau. Vạch thứ {num} tính từ 0 là số nào?',F(num,d),f'Mỗi khoảng nhỏ ứng với 1/{d}. Đi {num} khoảng từ 0, ta đến vị trí {num}/{d} trên tia số.','diagram')
  if level=='V':return q(f'Hộp có {d} viên bi đỏ và {num} viên bi xanh. Số bi đỏ chiếm bao nhiêu phần tổng số bi trong hộp? Viết dưới dạng phân số.',F(d,d+num),f'Cả hộp có {d} + {num} = {d+num} viên. Lấy số bi đỏ làm tử và tổng số bi làm mẫu, ta được {d}/{d+num}.','diagram')
  if level=='N':return q(f'Một dải gồm {d} ô bằng nhau. Tô {num} ô xanh rồi tô đỏ thêm 2 ô khác chưa tô. Phân số phần chưa tô của dải ban đầu là bao nhiêu?',F(d-num-2,d),f'Hai màu đã chiếm {num} + 2 = {num+2} ô. Còn {d} − {num+2} = {d-num-2} ô chưa tô trong {d} ô ban đầu. Phần chưa tô bằng {F(d-num-2,d)} dải.','diagram')
  return q(f'Có {d} ô bằng nhau. Tô xanh một số ô lớn hơn 1/2 cả dải nhưng nhỏ hơn 3/4 cả dải. Có bao nhiêu số lượng ô xanh nguyên thỏa điều kiện?',len([x for x in range(d+1) if F(1,2)<F(x,d)<F(3,4)]),f'Một nửa dải có {d//2} ô. Ba phần tư dải ứng với {F(3*d,4)} ô. Chỉ lấy số nguyên nằm hẳn giữa hai mốc. Các giá trị phù hợp là ' + ', '.join(str(x) for x in range(d+1) if F(1,2)<F(x,d)<F(3,4)) + '.','table')
 if n==16:
  if level=='C':
   if slot==0:return q(f'Rút gọn {6*a}/{8*a} đến tối giản.',F(3,4),f'Chia cả tử và mẫu cho {2*a}. Tử mới là {6*a} : {2*a} = 3, mẫu mới là {8*a} : {2*a} = 4. Vì 3 và 4 chỉ có ước chung là 1 nên kết quả tối giản là 3/4.','common')
   if slot==1:return q(f'Điền tử số: 3/5 = □/{5*a}.',3*a,f'Từ 5 đến {5*a}, mẫu đã nhân với {a}. Để phân số giữ nguyên giá trị, tử cũng phải nhân với {a}. Điền 3 × {a} = {3*a}.','common')
   return q(f'Điền mẫu số: 2/7 = {2*a}/□.',7*a,f'Tử số tăng từ 2 lên {2*a}, tức gấp {a} lần. Nhân cả mẫu với {a} để được phân số bằng phân số ban đầu. Mẫu mới là 7 × {a} = {7*a}.','common')
  if level=='V':return q(f'Chia một dải giấy thành {4*a} phần bằng nhau rồi tô màu {3*a} phần. Viết phân số tối giản chỉ phần đã tô màu.',F(3,4),f'Có {3*a} trong {4*a} phần được tô nên viết {3*a}/{4*a}. Chia tử và mẫu cho {a}, ta được 3/4. Hai số 3 và 4 không cùng chia hết cho số tự nhiên nào lớn hơn 1.','common')
  if level=='N':return q(f'Phân số 3/5 được nhân cả tử và mẫu cùng một số tự nhiên khác 0. Tử mới và mẫu mới cộng lại bằng {8*a}. Tìm tử mới và mẫu mới.',[3*a,5*a],f'Tổng hai số ban đầu bằng 3 + 5 = 8. Tổng mới gấp {8*a} : 8 = {a} lần. Vậy tử là 3 × {a} = {3*a}, mẫu là 5 × {a} = {5*a}.','reverse',['Tử mới','Mẫu mới'])
  limit=30+5*k;cases=[(3*t,4*t) for t in range(1,limit+1) if 4*t<=limit and (3*t)%2==0];return q(f'Phân số bằng 3/4 có tử và mẫu là số nguyên dương, mẫu không vượt {limit}, tử là số chẵn. Có bao nhiêu cặp tử/mẫu?',len(cases),f'Mỗi phân số bằng 3/4 có tử và mẫu lần lượt gấp 3 và 4 lần cùng một số. Muốn tử chẵn, số đó phải chẵn. Thử từ 2, 4, 6, … đến khi mẫu vượt {limit}. Các phân số là ' + ', '.join(f'{x}/{y}' for x,y in cases) + f'. Có {len(cases)} cặp.','table')
 if n==17:
  if level=='C':
   if slot==0:return q(f'Chọn dấu <, > hoặc = để điền vào ô vuông. {a}/16 □ {a+3}/16.','<',f'Hai phân số có cùng mẫu 16, nên chỉ cần so sánh tử số. Vì {a} nhỏ hơn {a+3} nên điền dấu <.','common')
   if slot==1:return q('Chọn dấu <, > hoặc = để điền vào ô vuông. 3/4 □ 5/8.','>','Đổi 3/4 thành 6/8 bằng cách nhân cả tử và mẫu với 2. Có 6 phần tám nhiều hơn 5 phần tám, nên 3/4 > 5/8.','common')
   return q(f'Chọn dấu <, > hoặc = để điền vào ô vuông. 3/{a+3} □ 3/{2*(a+3)}.','>',f'Hai phân số có cùng tử số 3. Cùng một đơn vị chia thành {a+3} phần thì mỗi phần lớn hơn khi chia thành {2*(a+3)} phần. Lấy 3 phần ở mỗi bên, bên trái lớn hơn.','diagram')
  if level=='V':return q(f'Hai bạn dùng cùng một dải. A tô 3/4 dải, B tô {5+k%2}/8 dải. Phần A có lớn hơn B không? Nhập có hoặc không.','có' if k%2==0 else 'không',f'Đổi 3/4 thành 6/8 rồi so với {5+k%2}/8. ' + ('Vì 6 > 5 nên A tô nhiều hơn B.' if k%2==0 else 'Hai bạn đều tô 6/8 dải, nên phần A không lớn hơn phần B.'),'common')
  if level=='N':
   d=16+8*(k%3);return q(f'Có bao nhiêu phân số tử nguyên, mẫu {d}, lớn hơn 1/2 và nhỏ hơn 3/4?',len([t for t in range(d+1) if F(1,2)<F(t,d)<F(3,4)]),f'Với mẫu {d}, hai mốc là {d//2}/{d} và {3*d//4}/{d}. Tử số chạy từ {d//2+1} đến {3*d//4-1}. Có {3*d//4-d//2-1} cách vì không lấy hai đầu.','table')
  # inequalities over fixed finite integer denominator
  num=3+slot;opts=[d for d in range(1,31) if F(1,2)<F(num,d)<F(3,4)];return q(f'Với tử số {num}, xét các mẫu nguyên dương d không vượt 30 để 1/2 < {num}/d < 3/4. Có mấy mẫu thỏa? Mẫu nhỏ nhất và lớn nhất là bao nhiêu?',[len(opts),min(opts),max(opts)],f'Muốn lớn hơn 1/2, mẫu d phải nhỏ hơn {2*num}. Muốn nhỏ hơn 3/4, ta cần 3 × d lớn hơn {4*num}. Các mẫu thỏa cả hai điều kiện là ' + ', '.join(map(str,opts)) + f'. Có {len(opts)} mẫu, từ {min(opts)} đến {max(opts)}.','table',['Số mẫu','Mẫu nhỏ nhất','Mẫu lớn nhất'])
 if n==18:
  if level=='C':
   if slot==0:return q(f'Tính {a}/16 + 3/16.',F(a+3,16),f'Hai phân số có cùng mẫu 16. Giữ nguyên mẫu, cộng các tử số, ta được ({a} + 3)/16 = {F(a+3,16)}.','common')
   if slot==1:return q(f'Tính {a+5}/20 − {a}/20.',F(1,4),f'Giữ nguyên mẫu 20, trừ các tử số, ta có ({a+5} − {a})/20 = 5/20. Chia cả tử và mẫu cho 5 được 1/4.','common')
   return q('Tính 1 − 3/8.',F(5,8),'Viết 1 thành 8/8. Bớt 3 phần trong 8 phần, còn 8/8 − 3/8 = 5/8.','common')
  if level=='V':return q(f'Một bình chứa đầy nước. Lần đầu dùng 1/4 bình, lần sau dùng thêm {3+k%2}/8 bình. Cả hai lần đều tính theo lượng nước ban đầu. Còn lại bao nhiêu phần bình?',F(3-k%2,8),f'Lần đầu dùng 1/4 tức 2/8 bình. Tổng hai lần dùng là 2/8 + {3+k%2}/8 = {5+k%2}/8 bình. Bình đầy là 8/8, nên còn {3-k%2}/8 bình.','common')
  if level=='N':return q(f'Một số cộng 3/8 rồi trừ 1/4 được {5+k}/8. Số ban đầu là bao nhiêu?',F(4+k,8),f'Làm ngược lại, cộng lại 1/4 tức 2/8, rồi trừ 3/8. Số cần tìm bằng ({5+k} + 2 − 3)/8 = {F(4+k,8)}.','reverse')
  total=12+4*(k%3);opts=[(x,y) for x in range(1,total) for y in range(1,total) if F(x,total)+F(y,total)==F(3,4) and x<y];return q(f'Hai phân số dương có cùng mẫu {total}, phân số thứ nhất nhỏ hơn thứ hai. Tổng bằng 3/4. Có bao nhiêu cặp tử số nguyên thỏa? Không tính đổi thứ tự.',len(opts),f'Tổng hai tử phải bằng {3*total//4} vì 3/4 = {3*total//4}/{total}. Thử tử đầu từ 1, lấy tổng trừ đi để tìm tử sau. Dừng khi tử đầu không còn bé hơn tử sau. Các cặp là ' + ', '.join(f'({x}, {y})' for x,y in opts) + f'. Có {len(opts)} cặp.','table')
 if n==19:
  if level=='C':
   if slot==0:return q(f'Tính {a}/6 × 3/4.',F(a,8),f'Nhân tử với tử, mẫu với mẫu, ta được ({a} × 3)/(6 × 4) = {3*a}/24. Rút gọn được {F(a,8)}.','common')
   if slot==1:return q(f'Tìm 3/8 của {8*(a+3)} quyển sách.',3*(a+3),f'Chia {8*(a+3)} quyển thành 8 phần bằng nhau, mỗi phần có {a+3} quyển. Lấy 3 phần thì được {a+3} × 3 = {3*(a+3)} quyển.','diagram')
   return q(f'Tính 2 × {a}/5.',F(2*a,5),f'Viết 2 thành 2/1 rồi nhân hai phân số. Ta có (2 × {a})/(1 × 5) = {2*a}/5.','common')
  if level=='V':return q(f'Có {12*(a+2)} viên bi. Lần đầu, An cho bạn 1/4 số bi. Lần sau, An cho thêm 1/3 số bi còn lại. Cuối cùng An còn mấy viên bi?',6*(a+2),f'Lần đầu An giữ lại 3/4 số bi, tức {12*(a+2)} × 3/4 = {9*(a+2)} viên. Lần sau tính trên số vừa còn lại. An giữ 2/3 của {9*(a+2)} viên, tức {6*(a+2)} viên.','diagram')
  if level=='N':return q(f'3/5 số sách trong tủ là {3*(a+10)} quyển. Tủ có bao nhiêu quyển?',5*(a+10),f'Ba phần bằng nhau có {3*(a+10)} quyển nên một phần có {3*(a+10)} : 3 = {a+10} quyển. Cả tủ có 5 phần, tức {a+10} × 5 = {5*(a+10)} quyển.','reverse')
  start=12*(a+2);return q(f'Hộp có {start} viên. A lấy 1/3 số ban đầu, B lấy 1/4 số còn sau A. Sau đó C lấy 1/2 số còn sau B. Tìm số viên A, B, C và số cuối cùng.',[4*(a+2),2*(a+2),3*(a+2),3*(a+2)],f'Ban đầu A lấy {start} : 3 = {4*(a+2)} viên, còn {8*(a+2)}. B lấy {8*(a+2)} : 4 = {2*(a+2)} viên, còn {6*(a+2)}. C lấy một nửa số này nên C lấy {3*(a+2)} viên và còn {3*(a+2)} viên.','diagram',['A lấy','B lấy','C lấy','Còn cuối'])
 if n==20:
  if level=='C':
   if slot==0:return q(f'Tính {a}/6 : 2/3.',F(a,4),f'Chia cho 2/3 nghĩa là nhân với phân số đảo 3/2. Ta có {a}/6 × 3/2 = {3*a}/12. Rút gọn được {F(a,4)}.','common')
   if slot==1:return q(f'Chia đều {a}/4 lít nước vào 2 chai. Mỗi chai có bao nhiêu lít nước?',F(a,8),f'Chia đều cho 2 thì mỗi phần bằng một nửa lượng nước. Mỗi phần có {a}/4 × 1/2 = {F(a,8)} lít.','diagram')
   return q(f'Rót {a}/2 lít nước vào các cốc, mỗi cốc chứa 1/4 lít. Rót đầy được bao nhiêu cốc?',2*a,f'Một lít rót đầy 4 cốc. Có {a}/2 lít nên số cốc là {a}/2 : 1/4 = {a}/2 × 4 = {2*a} cốc.','diagram')
  if level=='V':return q(f'Có {4*a+3}/8 lít nước, mỗi cốc đầy cần 1/4 lít. Rót được bao nhiêu cốc đầy và còn bao nhiêu lít?',[2*a+1,F(1,8)],f'Mỗi cốc cần 1/4 lít, bằng 2/8 lít. Lấy {4*a+3} phần tám chia thành từng nhóm 2 phần, được {2*a+1} nhóm và dư 1 phần. Vậy rót đầy {2*a+1} cốc, còn 1/8 lít.','diagram',['Số cốc đầy','Lít còn dư'])
  if level=='N':return q(f'Một số chia cho 3/4 rồi cộng 1/2 được {2*a+1}/2. Số ban đầu bao nhiêu?',F(3*a,4),f'Bớt 1/2 khỏi {2*a+1}/2 được {a}. Đây là kết quả sau khi chia cho 3/4. Nhân lại với 3/4 ta tìm được số ban đầu là {a} × 3/4 = {F(3*a,4)}.','reverse')
  total=F(3+a,2);small=F(1,4);large=F(3,8);cases=[(x,y) for x in range(int(total/small)+1) for y in range(int(total/large)+1) if x*small+y*large==total and x>0 and y>0];return q(f'Rót hết {total} lít vào các cốc 1/4 lít và 3/8 lít, mọi cốc đều đầy, dùng ít nhất một cốc mỗi loại. Có bao nhiêu cách chọn số cốc hai loại?',len(cases),f'Lấy 1/8 lít làm một phần. Cốc nhỏ chứa 2 phần, cốc lớn chứa 3 phần, tổng cộng có {total*8} phần. Thử số cốc lớn từ 1 trở lên, giữ các cách mà phần còn lại dương và chia hết cho 2. Các cặp (cốc nhỏ, cốc lớn) là ' + ', '.join(f'({x}, {y})' for x,y in cases) + f'. Có {len(cases)} cách.','table')
 if n==21:
  if level=='C':
   if slot==0:return q(f'Một quyển sách có {12*(a+2)} trang. An đã đọc 1/3 số trang. An còn bao nhiêu trang chưa đọc?',8*(a+2),f'Đã đọc 1 trong 3 phần, còn 2 phần. Một phần có {12*(a+2)} : 3 = {4*(a+2)} trang nên còn {4*(a+2)} × 2 = {8*(a+2)} trang chưa đọc.','diagram')
   if slot==1:return q(f'Một dải ruy băng dài {a} m. Sau khi cắt đi 1/4 chiều dài ban đầu, dải ruy băng còn dài bao nhiêu mét?',F(3*a,4),f'Tính cả dải là 4/4, cắt đi 1/4 thì còn 3/4. Chiều dài còn lại là {a} × 3/4 = {F(3*a,4)} m.','common')
   return q(f'Bình có 3/4 lít nước. Rót thêm {a}/8 lít vào bình. Bây giờ bình chứa bao nhiêu lít nước?',F(a+6,8),f'Đổi 3/4 lít thành 6/8 lít. Cộng số nước rót thêm vào, ta được 6/8 + {a}/8 = {F(a+6,8)} lít.','common')
  if level=='V':return q(f'Sân hình chữ nhật {a+6} m × 8 m. Dùng 1/4 diện tích trồng hoa. Diện tích còn lại bao nhiêu m²?',6*(a+6),f'Diện tích sân là {a+6} × 8 = {8*(a+6)} m². Trồng hoa hết một phần tư, còn ba phần tư. Diện tích còn lại là {8*(a+6)} : 4 × 3 = {6*(a+6)} m².','measure')
  if level=='N':return q(f'Đọc 1/3 số trang ban đầu rồi đọc tiếp 1/4 số còn lại. Cuối còn {6*(a+2)} trang. Ban đầu có bao nhiêu trang?',12*(a+2),f'Sau lần đọc thứ hai còn 3/4 số trang của lần trước, tức {6*(a+2)} trang. Trước lần này còn {6*(a+2)} : 3 × 4 = {8*(a+2)} trang. Đó là 2/3 số ban đầu, nên sách có {8*(a+2)} : 2 × 3 = {12*(a+2)} trang.','reverse')
  length=3+slot;# lengths 3,4,5 and segments3/8 1/4 exact fill integer # count
  cases=[(x,y) for x in range(4*length+1) for y in range(8*length//3+1) if F(x,4)+F(3*y,8)==length and x>0 and y>0];best=min(x+y for x,y in cases);return q(f'Dải dài {length} m được cắt hết thành các đoạn 1/4 m và 3/8 m, có ít nhất một đoạn mỗi loại, không hao hụt. Ít nhất có bao nhiêu đoạn?',best,f'Mỗi đoạn ngắn dài 2 phần tám mét, đoạn dài 3 phần tám mét. Tất cả có {8*length} phần. Liệt kê các cặp (số đoạn ngắn, số đoạn dài) sao cho tổng độ dài vừa đủ và mỗi loại có ít nhất một đoạn. Ta có ' + ', '.join(f'({x}, {y})' for x,y in cases) + f'. Cộng hai số trong từng cặp, tổng nhỏ nhất bằng {best}.','table')
 if n==22:
  red=6+a;blue=4+a;green=2+a;total=red+blue+green
  if level=='C':
   if slot==0:return q(f'Mỗi lượt quay, kim chỉ vào một màu. Kim đã chỉ màu đỏ {red} lần, xanh {blue} lần và vàng {green} lần. Có tất cả bao nhiêu lượt quay?',total,f'Mỗi lượt chỉ được đếm ở một màu. Cộng ba số lần kim chỉ màu đỏ, xanh và vàng, ta có {red} + {blue} + {green} = {total} lượt.','data')
   if slot==1:return q('Hộp chỉ có bi đỏ. Rút một bi: ra màu xanh là chắc chắn, có thể hay không thể? Nhập đúng một cụm.','không thể','Trong hộp không có viên bi xanh nào. Em lấy viên nào cũng được màu đỏ, nên không thể lấy được bi xanh.','data')
   return q('Hộp chỉ có bi đỏ. Rút một bi: ra màu đỏ là chắc chắn, có thể hay không thể?','chắc chắn','Vì mọi viên bi trong hộp đều màu đỏ, dù chọn viên nào em cũng lấy được bi đỏ. Việc này chắc chắn xảy ra.','data')
  if level=='V':return q(f'Sau {total} lượt quay, kim chỉ màu đỏ {red} lần và màu xanh {blue} lần. Các lượt còn lại đều là màu vàng. Kim chỉ màu vàng bao nhiêu lần?',green,f'Lấy tổng số lượt trừ hai màu đã biết. Kim chỉ màu vàng {total} − {red} − {blue} = {green} lượt.','data')
  if level=='N':return q(f'Hộp có bi đỏ và xanh. Mỗi lượt rút một bi rồi bỏ lại và trộn. Đã ra đỏ {a} lượt liên tiếp. Lượt tiếp theo chắc chắn ra xanh không? Nhập có hoặc không.','không','Không. Sau mỗi lần rút em lại bỏ bi vào và trộn đều. Hộp vẫn có cả hai màu nên lần tiếp theo vẫn có thể rút được bi đỏ.','data')
  counts=[(x,2*x) for x in range(1,total+1) if 3*x==total];# make feasible set and reconstruction by given count not formal probability
  nsmall=5+a;return q(f'Bảng trò chơi có ba màu, tổng {6*nsmall} lượt. Đỏ nhiều gấp đôi xanh; vàng bằng xanh và thêm {2*nsmall} lượt. Tìm số lượt đỏ, xanh, vàng.',[2*nsmall,nsmall,3*nsmall],f'Coi số lượt xanh là 1 phần. Đỏ có 2 phần, vàng có 1 phần và thêm {2*nsmall} lượt. Bỏ phần thêm, còn {4*nsmall} lượt chia đều cho 4 phần. Xanh có {nsmall} lượt, đỏ có {2*nsmall} lượt, vàng có {3*nsmall} lượt.','diagram',['Đỏ','Xanh','Vàng'])
 raise ValueError((n,level,k))
