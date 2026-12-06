import html,math
def specific_visual(row):
 f=row['family'];g=row['grade'];p=row['params'];title=html.escape(row['title']);body=''
 def text(x,y,t,size=21):return f'<text x="{x}" y="{y}" fill="#244d3e" font-family="Arial,sans-serif" font-size="{size}">{html.escape(str(t))}</text>'
 def line(x,y,a,b,color='#537b59',dash=False):return f'<line x1="{x}" y1="{y}" x2="{a}" y2="{b}" stroke="{color}" stroke-width="3"'+(' stroke-dasharray="8 6"' if dash else '')+'/>'
 def box(x,y,w,h,t,fill='#e3efd4'):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="9" fill="{fill}" stroke="#537b59"/>'+text(x+15,y+h/2+8,t)
 def curve(points):return '<polyline points="'+' '.join(f'{x:.1f},{y:.1f}' for x,y in points)+'" fill="none" stroke="#6f974f" stroke-width="4"/>'
 if f=='place':
  for i,(label,n) in enumerate([('Chục','1'),('Đơn vị','4')]):body+=box(150+i*270,115,220,125,n)+text(180+i*270,95,label)
  body+=text(110,315,'14 = 1 chục + 4 đơn vị')+text(110,375,'Giá trị phụ thuộc vào vị trí chữ số.')
 elif f in ['multiply','divide']:
  for r in range(3):
   for c in range(4):body+=f'<circle cx="{190+c*120}" cy="{110+r*80}" r="24" fill="#b6d395"/>'
  body+=text(110,390,'3 nhóm, mỗi nhóm 4 → 3 × 4 = 12')
 elif f=='units':body=box(90,100,620,85,'1 đơn vị lớn')+box(90,245,620,85,str(p.get('factor',100))+' '+p.get('unit','đơn vị bé'))+line(400,190,400,240)+text(80,405,'Đổi về cùng đơn vị trước khi tính.')
 elif f=='time':
  body='<circle cx="400" cy="230" r="145" fill="#fbfcf4" stroke="#537b59" stroke-width="4"/>'
  for n in range(1,13):
   t=math.pi*n/6-math.pi/2;body+=text(390+122*math.cos(t),238+122*math.sin(t),n,22)
  body+=line(400,230,400,120)+line(400,230,330,270)+text(300,420,'Ví dụ: 8 giờ đúng')
 elif f=='money':body=box(80,100,310,90,'Đưa: 20 000đ')+box(430,100,280,90,'Giá: 7 000đ','#f2dfb9')+box(150,270,500,90,'Trả lại: 13 000đ')
 elif f=='unitary':body=box(100,90,600,70,'4 vở → 28 000đ')+box(100,205,600,70,'1 vở → 7 000đ')+box(100,320,600,70,'6 vở → 42 000đ')
 elif f=='speed':body=line(120,240,690,240)+text(110,220,'A')+text(690,220,'B')+text(180,150,'v = 60 km/h · t = 1,5 giờ')+text(250,330,'s = 90 km')
 elif f=='compare' and row.get('grade',6)<=5:
  body=line(70,220,730,220)
  for idx in range(11):
   px=90+idx*62;body+=line(px,205,px,235)+text(px-8,265,idx,18)
  body+=text(80,340,'Tia số từ 0 đến 10: số bên phải lớn hơn số bên trái.',20)
 elif f in ['signed','midpoint','compare','root']:
  body=line(80,240,730,240)
  for i in range(-4,5):body+=line(400+i*70,230,400+i*70,250)+text(392+i*70,285,i,19)
  body+='<circle cx="190" cy="240" r="9" fill="#bd8352"/><circle cx="610" cy="240" r="9" fill="#739954"/>'+text(150,160,'−3')+text(595,160,'3')+text(120,390,'Hai phía của 0 · Mỗi khoảng dài một đơn vị')
 elif f in ['sets','gcd']:
  body='<circle cx="310" cy="235" r="140" fill="#d5e6bc" fill-opacity=".7" stroke="#537b59"/><circle cx="490" cy="235" r="140" fill="#f0d7ab" fill-opacity=".7" stroke="#a2804c"/>'+text(215,230,'1, 2')+text(385,230,'3')+text(515,230,'4, 5')+text(80,420,'Ví dụ: phần chung chỉ được đếm một lần.')
 elif f in ['expression','identity','polynomial','factor']:
  body=box(180,90,260,200,'x²')+box(440,90,130,200,'ax','#f2dfb9')+box(180,290,260,100,'ax','#f2dfb9')+box(440,290,130,100,'a²')+text(70,430,'Diện tích hình vuông: (x+a)² = x²+2ax+a²',20)
 elif f in ['linear','system','line']:
  body=line(80,340,730,340)+line(220,410,220,80)+line(130,350,560,135)+line(160,100,650,345)+text(330,190,'hai đường cắt nhau')+text(80,435,'Giao điểm thỏa đồng thời hai phương trình.',20)
 elif f in ['inequality','region']:
  body='<polygon points="150,350 150,100 650,350" fill="#e0eccf"/>'+line(100,350,730,350)+line(150,410,150,70)+line(150,100,650,350)+text(250,235,'x + y ≤ 5')+text(70,435,'Ví dụ miền trong góc phần tư thứ nhất.',20)
 elif f in ['rational','asymptote','limit']:
  body=line(80,240,730,240)+line(400,410,400,70)
  for sign in [-1,1]:body+=curve([(400+sign*x*60,240-sign*70/x) for x in [i/10 for i in range(5,51)]])
  body+=text(80,435,'Ví dụ y=1/x: miền x≠0, không nối qua điểm loại.',19)
 elif f=='conic':
  if p.get('mode')=='parabola':
   body=line(80,250,730,250)+line(240,60,240,440,'#b58c53',True)+curve([(300+y*y*15,250+y*60) for y in [i/10 for i in range(-30,31)]])+'<circle cx="360" cy="250" r="8" fill="#bd8352"/>'+text(365,230,'F')+text(75,420,'Tiêu điểm và đường chuẩn',20)
  else:body='<ellipse cx="400" cy="230" rx="250" ry="140" fill="#e4eed7" stroke="#537b59" stroke-width="3"/>'+line(100,230,700,230)+'<circle cx="230" cy="230" r="7" fill="#bd8352"/><circle cx="570" cy="230" r="7" fill="#bd8352"/>'+text(200,270,'F1')+text(550,270,'F2')+text(80,425,'Ví dụ elip: hai tiêu điểm trên trục lớn.',20)
 elif f in ['exponential','logarithm','trig','sequence']:
  if f=='sequence':
   vals=[2**i for i in range(4)] if p.get('kind')=='geometric' else [1,3,5,7]
   for i,val in enumerate(vals):body+=box(80+180*i,170,150,95,val)
   body+=text(80,365,'Xét hiệu hoặc tỉ số các số hạng liên tiếp.',20)
  else:
   body=line(80,260,730,260)+line(130,410,130,70)
   if f=='trig':body+=curve([(130+x*90,260-100*math.sin(x)) for x in [i*math.pi/60 for i in range(121)]])+text(260,405,'Ví dụ y=sin x, x theo radian',20)
   elif f=='exponential':body+=curve([(130+x*100,260-20*(2**x)) for x in [i/20 for i in range(61)]])+text(290,400,'Ví dụ y=2^x',20)
   else:body+=curve([(130+x*100,260-70*math.log(x,2)) for x in [i/20 for i in range(5,101)]])+text(280,400,'Ví dụ y=log2(x), x>0',20)
 elif f in ['vector','line3d','plane']:
  if f=='plane':body='<polygon points="150,240 450,120 690,230 390,360" fill="#e1edcf" stroke="#537b59"/>'+line(410,240,410,70)+text(430,100,'n')+text(480,330,'(P)')+text(80,420,'Pháp tuyến vuông góc với mặt phẳng.',20)
  else:body=line(300,320,680,320)+line(300,320,110,410)+line(300,320,300,70)+line(300,320,545,160,'#b68546')+text(690,325,'x')+text(80,420,'y')+text(310,80,'z')+text(540,140,'u')+text(370,410,'Tọa độ biểu diễn độ dời.',19)
 elif f=='conditional':
  body=line(120,240,360,140)+line(120,240,360,340)+line(360,140,650,90)+line(360,340,650,280)+text(230,115,'A: 0,6')+text(230,390,'B: 0,4')+text(480,70,'lỗi | A: 0,02')+text(460,315,'lỗi | B: 0,05')+text(70,440,'Theo đường: nhân. Gom các nhánh lỗi: cộng.',19)
 elif f in ['combinations','binomial']:
  if f=='binomial':
   for r,values in enumerate([[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]):
    for c,v in enumerate(values):body+=text(390-r*55+c*110,100+r*65,v,26)
   body+=text(80,430,'Các hệ số của (1+x)^n',21)
  else:
   for r in range(3):
    for c in range(2):body+=box(170+c*230,90+r*95,210,80,f'Áo {r+1}, quần {c+1}')
   body+=text(100,430,'3 lựa chọn áo × 2 lựa chọn quần = 6 cách.',20)
 elif f=='integral':
  body='<polygon points="200,350 200,350 580,120 580,350" fill="#dfedcc"/>'+line(100,350,720,350)+line(200,410,200,80)+line(200,350,630,90)+text(220,385,'0')+text(570,385,'b')+text(400,130,'y=x')+text(80,435,'Diện tích dưới đường và tích phân đúng cận.',20)
 else:return None
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 470"><rect width="800" height="470" rx="20" fill="#fbfcf6"/>{text(30,40,row["title"],22)}{body}</svg>'
