from html import escape
def visual(kind):
 def text(x,y,t,size=24,color='#234e40'):return f'<text x="{x}" y="{y}" font-family="Arial, sans-serif" font-size="{size}" fill="{color}">{escape(str(t))}</text>'
 def box(x,y,w,h,t='',fill='#deecd0'):
  return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}" stroke="#537958"/>'+ (text(x+12,y+h/2+8,t) if t else '')
 def line(x,y,x2,y2,c='#346d59'):return f'<line x1="{x}" y1="{y}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="4"/>'
 body='';title=''
 if kind=='operations':
  title='Thứ tự phép tính & Chia đều'
  body=box(80,95,620,75,'36 + 4 × 5 = 36 + 20 = 56')+box(80,205,620,75,'24 : 6 = 4 (chia đều 6 nhóm)')+text(85,340,'Làm nhân/chia trước, cộng/trừ sau khi không có ngoặc.',20)
 elif kind in ['rectangle','area','integrated']:
  title='Đường bao khác với phần phủ';body=box(110,95,440,200,'', '#e3efdc')
  for x in range(1,8):body+=line(110+x*55,95,110+x*55,295,'#c0d2b2')
  for y in range(1,5):body+=line(110,95+y*40,550,95+y*40,'#c0d2b2')
  body+=text(270,80,'8 cm')+text(570,210,'5 cm')+text(85,350,'P = (8 + 5) × 2 = 26 cm')+text(85,390,'S = 8 × 5 = 40 cm²')
 elif kind=='place':
  title='Mỗi chữ số có một vị trí';heads=['Triệu','Trăm nghìn','Chục nghìn','Nghìn','Trăm','Chục','Đơn vị'];digits=['4','3','0','5','6','1','7']
  for i,(h,d) in enumerate(zip(heads,digits)):body+=box(35+i*105,110,100,100)+text(42+i*105,90,h,14)+text(70+i*105,175,d,38)
  body+=text(60,290,'3 ở hàng trăm nghìn → 300 000')+text(60,345,'Số: 4 305 617')
 elif kind=='expression':
  title='Một biểu thức, đúng thứ tự';body=box(90,85,600,65,'8 + 3 × 4')+box(90,185,600,65,'8 + 12')+box(90,285,600,65,'20')+text(490,175,'Nhân trước',20)+text(490,275,'Cộng sau',20)
 elif kind=='angles':
  title='Độ mở, không phải độ dài nét';
  for i,deg in enumerate([60,90,120]):
   x=110+250*i;y=240;body+=line(x,y,x+100,y)+line(x,y,x+100*math.cos(math.radians(deg)),y-100*math.sin(math.radians(deg)))+text(x-10,290,f'{deg}°')+text(x-30,330,['Nhọn','Vuông','Tù'][i])
  body+=text(70,390,'Hình minh họa; khi làm bài dùng số đo đề cho.',19)
 elif kind=='units':
  title='Đổi về cùng đơn vị rồi tính';body=box(50,110,200,90,'1 tấn')+box(300,110,200,90,'10 tạ')+box(550,110,200,90,'1 000 kg')+text(265,165,'=')+text(515,165,'=')+text(70,290,'1 giờ = 60 phút · 1 phút = 60 giây')+text(70,350,'Đơn vị thời gian không đổi theo bậc 10.')
 elif kind in ['sumdiff','average','unitary']:
  title={'sumdiff':'Bỏ phần hơn, hai đoạn bằng nhau','average':'Chia đều tổng, không đổi tổng','unitary':'Tìm một phần rồi tìm nhiều phần'}[kind]
  if kind=='sumdiff':body=box(100,100,360,65,'Số lớn: 50')+box(460,100,160,65,'16','#f5dbac')+box(100,220,360,65,'Số bé: 34')+text(100,350,'Tổng 84 − phần hơn 16 = hai phần 34')
  if kind=='average':body=box(80,100,170,65,'12 trang')+box(300,100,170,65,'18 trang')+box(520,100,170,65,'15 trang')+text(70,230,'Tổng 45 trang → chia đều 3 ngày')+box(80,290,170,65,'15')+box(300,290,170,65,'15')+box(520,290,170,65,'15')
  if kind=='unitary':body=box(100,80,580,65,'4 vở → 28 000đ')+box(100,185,580,65,'1 vở → 7 000đ (chia 4)')+box(100,290,580,65,'6 vở → 42 000đ (nhân 6)')
 elif kind in ['multiply','divide']:
  title='Tách để nhìn phép tính'
  if kind=='multiply':body=box(70,100,450,100,'246 × 20')+box(520,100,210,100,'246 × 3','#f5dbac')+text(80,280,'246 × 23 = 4 920 + 738 = 5 658')
  else:body=box(80,100,640,90,'875 = 24 × 36 + 11')+text(90,280,'Thương 36 · Số dư 11 < số chia 24')+text(90,345,'Nhân ngược và cộng dư để kiểm tra.')
 elif kind=='parallel':
  title='Song song và vuông góc';body=line(100,120,700,120)+line(100,300,700,300)+line(300,70,300,365)+text(710,130,'a')+text(710,310,'b')+text(305,390,'d')+box(300,120,24,24,'','#f5dbac')+text(70,430,'a song song b · d vuông góc cả a và b',21)
 elif kind=='shapes':
  title='Nhận hình theo đặc điểm';body='<polygon points="100,130 340,130 280,280 40,280" fill="#deecd0" stroke="#537958" stroke-width="4"/><polygon points="570,90 710,210 570,330 430,210" fill="#f5dbac" stroke="#537958" stroke-width="4"/>'+text(70,365,'Bình hành',23)+text(500,365,'Hình thoi',23)+text(50,425,'Hình bị xoay vẫn giữ đặc điểm cạnh/góc.',20)
 elif kind=='chart':
  title='Đọc chú giải trước khi đọc cột'
  for i,v in enumerate([8,12,10,14]):body+=box(110+150*i,330-v*12,70,v*12,'', '#deecd0')+text(130+150*i,360,chr(65+i))+text(130+150*i,320-v*12,v)
  body+=line(80,330,720,330)+text(60,410,'Số quyển: A 8 · B 12 · C 10 · D 14',21)
 elif kind=='fractionmultiply':
  title='Lấy 2/3 của 3/4 cùng một hình'
  for row in range(4):
   for col in range(3):body+=box(100+col*180,90+row*65,177,62,'','#a9c984' if row<3 and col<2 else '#e5eddc' if row<3 else '#f5f6f0')
  body+=text(70,395,'6 ô đậm trong 12 ô: 2/3 × 3/4 = 6/12 = 1/2',23)
 elif kind in ['fractions','equivalent','compare','fractionadd','fractiondivide']:
  configs={'fractions':[(8,3,'3/8: chọn 3 trong 8 phần')], 'equivalent':[(2,1,'1/2'),(4,2,'2/4'),(8,4,'4/8')], 'compare':[(8,6,'3/4 = 6/8'),(8,5,'5/8')], 'fractionadd':[(8,3,'3/8'),(8,2,'2/8'),(8,5,'Tổng 5/8')], 'fractionmultiply':[(12,6,'2/3 × 3/4 = 6/12 = 1/2')], 'fractiondivide':[(8,6,'3/4 = 6/8 → 6 nhóm 1/8')]}[kind]
  title='Cùng một toàn thể, chia đều các phần'
  for r,(d,t,label) in enumerate(configs):
   y=80+r*105;body+=text(50,y,label,21)
   for j in range(d):body+=box(50+j*700/d,y+12,700/d-3,55,'','#b8d395' if j<t else '#f3f5ee')
  body+=text(60,435,'Các phần trong mỗi dải bằng nhau.',20)
 elif kind=='events':
  title='Bảng đếm mô tả điều đã xảy ra';body=box(80,90,640,70,'Đỏ: 6 lần')+box(80,180,640,70,'Xanh: 4 lần','#d9eaf4')+text(90,320,'Tổng: 10 lượt · Lượt sau: chưa biết')+text(90,380,'Không thể hứa màu tiếp theo từ bảng đếm.',20)
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" role="img"><rect width="800" height="480" rx="20" fill="#fafcf5"/>'+text(35,40,title,25)+body+'</svg>'

def question_visual(n,tier,k):
 def txt(x,y,t):return f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-size="22" fill="#234e40">{escape(str(t))}</text>'
 def line(x,y,x2,y2):return f'<line x1="{x}" y1="{y}" x2="{x2}" y2="{y2}" stroke="#537958" stroke-width="3"/>'
 a=k+2;body=''
 if n==11 and tier=='V':
  w=12+a;l=w+6;body='<rect x="150" y="100" width="450" height="200" fill="#e3efdc" stroke="#537958" stroke-width="3"/>'+txt(70,60,f'Chu vi {2*(l+w)} m · Dài hơn rộng 6 m')+txt(310,85,'Dài ?')+txt(620,205,'Rộng ?')+txt(70,370,'Hình không theo tỉ lệ · Dùng dữ kiện đề cho.')
 elif n==12 and tier=='T':
  v=3+k%3
  for x in range(v):body+=line(140+x*120,90,140+x*120,320)
  for y in range(3):body+=line(100,110+y*90,140+(v-1)*120+40,110+y*90)
  body+=txt(70,390,f'{v} đường dọc · 3 đường ngang')
 elif n==14 and tier=='V':
  vals=[8+2*k,12+2*k,10+2*k,14+2*k];scale=200/max(vals)
  for i,v in enumerate(vals):body+=f'<rect x="{100+150*i}" y="{300-v*scale}" width="70" height="{v*scale}" fill="#a9c984"/>'+txt(110+150*i,335,chr(65+i))+txt(110+150*i,285-v*scale,v)
  body+=line(65,300,720,300)+txt(65,395,'Số quyển sách từng nhóm · số ghi ở đầu cột')
 elif n==15 and tier=='C' and k%3==0:
  d=8+2*(k%3);num=3+k%3
  for i in range(d):body+=f'<rect x="{50+i*700/d}" y="120" width="{700/d-3}" height="100" fill="{"#a9c984" if i<num else "#f4f6ee"}" stroke="#537958"/>'
  body+=txt(50,300,'Các phần trong dải bằng nhau.')
 else:return None
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 440"><rect width="800" height="440" rx="20" fill="#fafcf5"/>'+body+'</svg>'
