from pathlib import Path
from fractions import Fraction as F
import json,math,re,html
from editorial_revision import revise_lessons, revise_exams
from grades_catalog import catalog
from grade_families import make
from grade_visuals import specific_visual
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'dist';ASSETS=OUT/'assets/math-grades';ASSETS.mkdir(exist_ok=True)
units={};bank={};mods=[];reviews=[];grades={}
levels={'C':'Cơ bản','V':'Vận dụng','N':'Nâng cao','T':'Thử thách'}
methods={
 'algebra':dict(
  title='Tìm điều kiện và biến đổi tương đương',
  signal='Dùng khi rút gọn biểu thức, giải phương trình hoặc bất phương trình.',
  steps=['Ghi điều kiện xác định của biểu thức và các điều kiện thực tế trong đề.',
         'Trước khi chia, kiểm tra số chia khác 0. Khi chia hai vế của bất phương trình cho một số âm, nhớ đổi chiều bất đẳng thức.',
         'Thay từng nghiệm vào đề ban đầu và loại những nghiệm không thỏa mãn.'],
  example='Xét phương trình (x² − 9)/(x − 3) = 6. Mẫu số khác 0 nên x phải khác 3. Rút gọn được x + 3 = 6, suy ra x = 3. Giá trị này bị loại nên phương trình vô nghiệm.',
  limit='Sau khi rút gọn, vẫn phải giữ điều kiện ban đầu. Nếu đã bình phương hai vế, hãy thử lại từng nghiệm.'),
 'calculus':dict(
  title='Xác định miền cần xét và kiểm tra các điểm biên',
  signal='Dùng khi xét sự biến thiên, tìm cực trị, tìm tiệm cận hoặc tính tích phân.',
  steps=['Xác định đại lượng cần tìm và miền mà đề bài cho phép.',
         'Chọn phép tính phù hợp với yêu cầu. Nếu cần xét dấu, hãy chia miền thành các khoảng rồi xét từng khoảng.',
         'Kiểm tra các đầu mút, các điểm bị loại và đơn vị của kết quả.'],
  example='Xét f(x) = (x − 2)² trên đoạn [3; 5]. Điểm x = 2 nằm ngoài đoạn. Hàm số tăng trên cả đoạn nên giá trị nhỏ nhất là f(3) = 1 và giá trị lớn nhất là f(5) = 9.',
  limit='Điều kiện f′(x) = 0 chưa đủ để kết luận có cực trị. Khi tính diện tích, cần chú ý những khoảng mà hàm số đổi dấu.'),
 'sample':dict(
  title='Xác định các kết quả có thể xảy ra trước khi tính xác suất',
  signal='Dùng khi chọn ngẫu nhiên, rút nhiều lần hoặc tính xác suất khi đã biết một điều kiện.',
  steps=['Liệt kê các kết quả có thể xảy ra và kiểm tra xem chúng có cùng xác suất hay không.',
         'Chọn cách tính phù hợp. Khi đã biết một điều kiện, chỉ xét các trường hợp thỏa mãn điều kiện đó.',
         'Kiểm tra xem có đếm trùng hay bỏ sót trường hợp nào không. Xác suất phải nằm trong đoạn [0; 1].'],
  example='Hộp có 3 viên bi đỏ và 2 viên bi xanh. Rút ngẫu nhiên hai viên lần lượt, không bỏ lại. Nếu viên đầu màu đỏ, trong hộp còn 2 viên đỏ trên tổng số 4 viên. Xác suất cả hai viên đều đỏ là 3/5 × 2/4 = 3/10.',
  limit='Phân biệt hai biến cố độc lập với hai biến cố xung khắc. Khi đổi thứ tự điều kiện, P(A|B) và P(B|A) có thể khác nhau.'),
 'coordinate':dict(
  title='Dùng tọa độ để giải bài toán hình học',
  signal='Đề bài cho tọa độ của điểm, vectơ hoặc phương trình đường thẳng, mặt phẳng.',
  steps=['Xác định hệ trục và đơn vị đo. Nếu cần, hãy tìm vectơ chỉ phương hoặc vectơ pháp tuyến.',
         'Viết điều kiện hình học dưới dạng phương trình, tích vô hướng hoặc công thức khoảng cách.',
         'Thay tọa độ vào để kiểm tra cả phương và vị trí của đối tượng.'],
  example='Đường thẳng đi qua A(1; 2) và có vectơ chỉ phương (2; 1). Mỗi điểm trên đường thẳng có dạng M(1 + 2t; 2 + t). Vectơ (1; −2) là một vectơ pháp tuyến vì 1 × 2 + (−2) × 1 = 0.',
  limit='Hình vẽ phối cảnh có thể làm sai lệch góc. Trong không gian, hai đường thẳng không cắt nhau vẫn có thể chéo nhau.')
}
def clean(s):
 s=re.sub(r'(\d)([A-Za-zÀ-ỹ]{2,})', r'\1 \2', str(s))
 s=re.sub(r'([A-Za-zÀ-ỹ]{2,})(\d)', r'\1 \2', s)
 s=re.sub(r'(?<=[,;])(?=[A-Za-zÀ-ỹ])|(?<=;)(?=\d)', ' ', s)
 s=re.sub(r'(\d+)\s*(cm|mm|dm|km|m|kg|g|lít|ml)\s*×\s*(\d+)', r'\1 \2 × \3', s)
 terms={'biđỏ':'bi đỏ','bixanh':'bi xanh','vởmỗi':'vở mỗi','nhómA':'nhóm A','nhómB':'nhóm B','Achiếm':'A chiếm','Agiá':'A giá','Mx':'M x','Mlà':'M là','Olà':'O là','mđể':'m để','xnguyên':'x nguyên','ynguyên':'y nguyên','xthỏa':'x thỏa','xtăng':'x tăng','xgiảm':'x giảm','xnhỏ':'x nhỏ','xhợp':'x hợp','xđo':'x đo','vày':'và y','chof':'cho f','đểf':'để f','fvà':'f và','vếphải':'vế phải','phươngx':'phương x','pháp tuyến0':'pháp tuyến 0','Mẫu{':'Mẫu {','dvuông':'d vuông','Asau':'A sau','Acó':'A có','Bcó':'B có','Ađược':'A được','Bcòn':'B còn'}
 for a,b in terms.items():s=s.replace(a,b)
 # Preserve adjacent variables in monomials such as 3xy.
 s=re.sub(r'(\d) xy\b', r'\1xy', s)
 return re.sub(r' {2,}', ' ', s)

def svg(row):
 specific=specific_visual(row)
 if specific:return specific
 family=row['family'];g=row['grade'];title=html.escape(row['title']);body='';text=lambda x,y,t,size=22:f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-size="{size}" fill="#244d3e">{html.escape(str(t))}</text>'
 line=lambda x,y,a,b:f'<line x1="{x}" y1="{y}" x2="{a}" y2="{b}" stroke="#477659" stroke-width="3"/>'
 if family in ['triangle','pythagoras','righttrig','similar','trapezoid','rectangle','quadrilateral','pyramid','box','space','solid','circle','circlegeometry','coordinatecircle','polygon','shape','symmetry']:
  if family in ['circle','circlegeometry','coordinatecircle']:
   body='<circle cx="350" cy="220" r="120" fill="#e5efd9" stroke="#477659" stroke-width="3"/>'+line(350,220,470,220)+text(385,205,'r')+text(80,390,'Đọc tâm, bán kính và điều kiện trước khi tính.')
  elif family=='solid':
   body='<ellipse cx="250" cy="140" rx="100" ry="35" fill="#e5efd9" stroke="#477659"/><path d="M150 140 L150 320 M350 140 L350 320" stroke="#477659" fill="none"/><ellipse cx="250" cy="320" rx="100" ry="35" fill="#e5efd9" stroke="#477659"/><path d="M500 320 L600 110 L700 320" fill="#f0dfb9" stroke="#477659"/><ellipse cx="600" cy="320" rx="100" ry="30" fill="#e5efd9" stroke="#477659"/>'+text(210,390,'Trụ')+text(570,390,'Nón')
  elif family=='pyramid':
   body='<polygon points="150,320 400,380 650,300 420,245" fill="#dceacb" stroke="#477659"/><polygon points="150,320 400,90 400,380" fill="#f2dfb9" stroke="#477659"/><polygon points="400,90 650,300 400,380" fill="#c0d8a6" stroke="#477659"/>'+line(400,90,400,310)+text(415,210,'cao khối')+text(80,425,'Chiều cao vuông góc với mặt phẳng đáy.',20)
  elif family in ['box','space']:

   body='<polygon points="170,160 450,160 550,90 270,90" fill="#f0deb8" stroke="#477659"/><polygon points="450,160 550,90 550,280 450,350" fill="#c7ddb2" stroke="#477659"/><rect x="170" y="160" width="280" height="190" fill="#e4eed7" stroke="#477659"/>'+text(260,385,'dài')+text(565,205,'cao')+text(470,130,'rộng')
  elif family=='rectangle' or family=='symmetry':
   body='<rect x="150" y="120" width="480" height="210" fill="#e3eed8" stroke="#477659" stroke-width="3"/>'+text(320,100,'dài')+text(650,230,'rộng')+text(100,395,'Chu vi: đường bao · Diện tích: phần bên trong',20)
   if row['params'].get('kind')=='rhombus':body='<polygon points="400,90 650,240 400,390 150,240" fill="#e3eed8" stroke="#477659"/>'+line(400,90,400,390)+line(150,240,650,240)+text(80,435,'Hai đường chéo vuông góc của hình thoi.',20)
  elif family=='shape':
   body='<rect x="70" y="130" width="140" height="140" fill="#e3eed8" stroke="#477659"/><circle cx="350" cy="200" r="75" fill="#f1dfb9" stroke="#477659"/><polygon points="520,280 610,110 700,280" fill="#c6dcb1" stroke="#477659"/>'+text(75,330,'Vuông')+text(320,330,'Tròn')+text(535,330,'Tam giác')
  elif family in ['trapezoid','quadrilateral']:

   body='<polygon points="210,110 510,110 600,310 120,310" fill="#e3eed8" stroke="#477659" stroke-width="3"/>'+line(210,110,210,310)+text(220,220,'h')+text(300,90,'đáy a')+text(310,350,'đáy b')+text(80,405,'Hình minh họa không theo tỉ lệ.',19)
  else:body='<polygon points="180,300 180,100 550,300" fill="#e3eed8" stroke="#477659" stroke-width="3"/>'+line(180,275,205,275)+line(205,275,205,300)+text(120,220,'cao')+text(310,340,'đáy')+text(350,180,'cạnh bên')+text(80,400,'Chọn đúng cạnh và góc tương ứng.',20)
 elif family in ['fraction','decimal','percent','ratio','proportion']:
  for r,(n,t) in enumerate([(4,3),(8,6)]):
   for i in range(n):body+=f'<rect x="{80+i*640/n}" y="{110+r*120}" width="{640/n-3}" height="70" fill="{"#b1ce8f" if i<t else "#f2f5ec"}" stroke="#477659"/>'
   body+=text(85,95+r*120,f'{t}/{n}')
  body+=text(80,390,'Một lượng, nhiều cách chia: 3/4 = 6/8.')
 elif family in ['data','statistics','probability','chance','conditional','combinations','binomial']:
  for i,v in enumerate([2,4,3,5]):body+=f'<rect x="{120+150*i}" y="{330-v*40}" width="70" height="{v*40}" fill="#bad59c"/>'+text(140+150*i,360,chr(65+i))+text(140+150*i,315-v*40,v)
  body+=line(80,330,740,330)+text(80,415,'Ví dụ bảng đếm: A2, B4, C3, D5.',20)
 elif family in ['count','add','subtract','compare','place','mixed','multiply','divide','units','time','money','unitary'] and g<=5:
  if g==1 and family=='compare':
   body=line(70,220,730,220)
   for idx in range(11):
    px=90+idx*62;body+=line(px,205,px,235)+text(px-8,265,idx,18)
   body+=text(80,340,'Tia số từ 0 đến 10: số bên phải lớn hơn số bên trái.',20)
  else:
   for i in range(10):body+=f'<circle cx="{120+i%5*120}" cy="{140+i//5*110}" r="28" fill="{"#b3d092" if i<7 else "#f2dfb5"}"/>'
   body+=text(80,370,'7 phần xanh + 3 phần vàng = 10 phần')+text(80,410,'Ghép nhóm, tách phần rồi kiểm lại.',20)
 else:
  body=line(100,320,720,320)+line(380,390,380,80)
  pts=' '.join(f'{380+x*55},{320-(x*x-2)*28}' for x in [i/10 for i in range(-25,26)])
  body+=f'<polyline points="{pts}" fill="none" stroke="#6e974f" stroke-width="4"/>'+text(690,350,'x')+text(400,90,'y')+text(80,420,'y = x² − 2. Thay x = 0 để tìm tung độ đỉnh.',19)
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 470"><rect width="800" height="470" rx="20" fill="#fbfcf6"/>{text(30,40,title,22)}{body}</svg>'

def register(row,uid,tier,k,qid):
 item=make(row,tier,k);item.update(id=qid,unit=uid,grade=row['grade'],tier=tier,level=levels[tier],family=row['family']+'-'+tier+'-'+str(k%3),why={'C':'Dùng trực tiếp khái niệm hoặc quy tắc vừa học.','V':'Chuyển tình huống thành quan hệ rồi tính.','N':'Dựng lại dữ kiện, kiểm điều kiện hoặc nối nhiều bước.','T':'Chọn chiến lược, xét đủ trường hợp hoặc tìm phản ví dụ.'}[tier]);item['prompt']=clean(item['prompt']);item['solution']=clean(item['solution']);
 if row['grade']<=2:
  item['hints']=['Đọc kỹ câu hỏi xem đề hỏi tìm số nào.','Đếm từng bước hoặc vẽ hình nhỏ ra nháp để nhìn rõ.','Kiểm tra lại kết quả một lần nữa trước khi nộp.']
 else:
  diag_hint='tóm tắt giả thiết và đặt ẩn hoặc vẽ hình minh họa' if row['grade']>=6 else 'sơ đồ phần và toàn thể'
  item['hints']=[clean(h) for h in ['Đọc điều cần tìm, ghi đơn vị và điều kiện của dữ kiện.','Thử dùng '+{'diagram':diag_hint,'group':'tách–ghép hoặc tính chất phép tính','table':'bảng các trường hợp không lặp','reverse':'đi ngược từ kết quả','pattern':'quy luật đã nêu trong đề','unit':'rút về một đơn vị','common':'cùng đơn vị hoặc cùng mẫu','measure':'quan hệ trên hình','data':'dữ liệu và điều kiện','place':'giá trị theo hàng'}.get(item['method'],'quan hệ trong đề')+'. Xem ví dụ trong phần Lý thuyết nếu chưa chắc.','Kiểm bằng phép ngược hoặc đối chiếu đủ các điều kiện, không chỉ một điều kiện.']]
 bank[qid]=item;return qid

slots=[w for w in range(1,36) if w not in [9,18,27,35]]
for grade,rows in sorted(catalog.items()):
 ids=[];meta=[]
 order=([0,13,1,2,3,4,5,6,7,8,14,9,10,11,12] if grade==10 else [0,1,2,3,4,5,6,7,15,8,14,9,10,11,12,13] if grade==11 else list(range(len(rows))))
 for i,row in enumerate(rows):
  row['grade']=grade;uid=f'G{grade:02}T{i+1:02}';ids.append(uid);position=order.index(i);week=slots[(position*len(slots))//len(rows)];end=slots[min(len(slots)-1,((position+1)*len(slots))//len(rows)-1)]
  qs=[register(row,uid,l,k,f'{uid}-{l}{k+1}') for l in levels for k in range(3)];exampleQ=bank[qs[3]]
  methodKeys=list(dict.fromkeys(bank[q]['method'] for q in qs));special='calculus' if grade>=11 and row['family'] in ['derivative','optimization','integral','asymptote','limit'] else 'algebra' if grade>=8 and row['family'] in ['linear','quadratic','factor','rational','polynomial','identity','quadsign','logarithm','exponential'] else 'coordinate' if row['family'] in ['vector','line','plane','line3d','coordinatecircle','conic'] else 'sample' if grade>=6 and row['family'] in ['probability','conditional','statistics','combinations','binomial'] else None
  if special:methodKeys.insert(0,special)
  image=ASSETS/(uid+'.svg');image.write_text(svg(row),encoding='utf-8')
  units[uid]=dict(id=uid,grade=grade,number=position+1,lessons=[dict(title='Khái niệm và cách nhìn',body=clean(row['body']),example=clean(row['example']),trap=clean(row['trap'])),dict(title='Chọn cách giải',body=exampleQ['prompt'],example=exampleQ['solution'],trap=clean(row['trap'])),dict(title='Vận dụng và tự kiểm',body=clean('Thử số đơn giản hoặc một hình cụ thể,ghi điều kiện trước khi tính. Kết quả phải thỏa lại đề gốc. '+row['trap']),example=bank[qs[8]]['prompt']+' → '+bank[qs[8]]['solution'],trap='Đáp số đúng ở một câu chưa chứng minh hiểu mọi tình huống. Có thể diễn đạt cách làm bằng lời hoặc hình,không bắt viết dài.')],methods=methodKeys,image='assets/math-grades/'+image.name,imageAlt='Minh họa cho bài '+clean(row['title']),practice=qs,checks=[[register(row,uid,l,3+3*v+j,f'{uid}-K{v+1}-{j+1}') for j,l in enumerate(['C','C','C','V','V','N'])] for v in range(3)],recalls=[[register(row,uid,l,12+3*v+j,f'{uid}-R{v+1}-{j+1}') for j,l in enumerate(['C','V','C'])] for v in range(3)])
  m=dict(id=uid,grade=grade,number=position+1,week=str(week) if week==end else f'{week}–{end}',end=end,title=row['title'],goal=clean(row['body']),prereq='Em có thể học phần này ngay. Nếu thấy khó, hãy xem lại ví dụ ở chủ đề trước.');mods.append(m);meta.append(m)
 meta.sort(key=lambda m:m['number'])
 gids=[]
 for ri,w in enumerate([9,18,27,35]):
  eligible=[m['id'] for m in meta if m['end']<w] or[ids[0]];chosen=eligible if len(eligible)<=6 else [eligible[round(i*(len(eligible)-1)/5)] for i in range(6)];rid=f'G{grade:02}R{ri+1}';tests={}
  for level,tier in [('basic','C'),('advanced','N'),('challenge','T')]:
   testids=[]
   for qi in range(6):
    uid=chosen[qi%len(chosen)];row=rows[ids.index(uid)];testids.append(register(row,uid,tier if level!='basic' or qi%2==0 else 'V',9+qi%3,f'{rid}-{level}-{qi+1}'))
   tests[level]=testids
  r=dict(id=rid,grade=grade,week=w,title='Ôn lại và kết nối '+str(ri+1),units=eligible,questions=tests['basic'],tests=tests,testMinutes={'basic':12 if grade<=2 else 20,'advanced':20 if grade<=2 else 30,'challenge':30 if grade<=2 else 40},minutes=20)
  reviews.append(r);gids.append(rid)
 grades[str(grade)]=dict(grade=grade,units=ids,reviews=gids,status='Nội dung biên soạn đầu tiên;chưa giáo viên/trẻ thật hiệu chuẩn')
# Transition sets are original Mầm material. School names identify research tracks only.
transitions={}
for grade,label in [(5,'Lớp 5 → Lớp 6'),(9,'Lớp 9 → Lớp 10'),(12,'Lớp 12 → Đại học')]:
 rows=catalog[grade];uids=grades[str(grade)]['units'];tests={}
 for name,level in [('basic','C'),('advanced','N'),('challenge','T')]:
  ids=[]
  for j in range(12):
   index=round(j*(len(rows)-1)/11);ids.append(register(rows[index],uids[index],level if name!='basic' or j%2==0 else 'V',3+j%3,f'EXIT{grade}-{name}-{j+1}'))
  tests[name]=ids
 transitions[str(grade)]=dict(grade=grade,id='EXIT'+str(grade),title=label,week=36,tests=tests,minutes={'basic':45 if grade==5 else 60,'advanced':60 if grade==5 else 90,'challenge':75 if grade==5 else 90})
# A complete count/format rehearsal: 12 four-option, 4 four-statement, 6 short-answer items.
exam=[];rows=catalog[12];uids=grades['12']['units']
for i in range(12):
 raw=make(rows[i],'C' if i%2==0 else 'V',i%3);correct='; '.join(raw['answers']);options=[correct]
 if len(raw['answers'])==1:
  try:
   val=F(correct);options += [str(val+1),str(val-1),str(val+2)]
  except ValueError:options += ['không xác định','không đủ dữ kiện','không có giá trị nào']
 else:options += ['; '.join(reversed(raw['answers'])),'0','không đủ dữ kiện']
 options=list(dict.fromkeys(options))
 while len(options)<4:options.append(str(1000+i+len(options)))
 shift=i%4;options=options[shift:]+options[:shift]
 qid=f'EXIT12-MC-{i+1}';item=dict(raw,id=qid,unit=uids[i],grade=12,tier='C',level='Trắc nghiệm 4 lựa chọn',answers=[correct],labels=['Chọn đáp án'],options=options,hints=[],why='Làm quen định dạng trắc nghiệm,không phải đề Bộ.');bank[qid]=item;exam.append(qid)
for i in range(4):
 statements=[];answers=[];solutions=[]
 for j,level in enumerate('CVNT'):
  raw=make(rows[i],level,j%3);truth=(i+j)%2==0;candidate=raw['answers'][:]
  if not truth:
   try:candidate[0]=str(F(candidate[0])+1)
   except ValueError:candidate[0]='không' if candidate[0]=='có' else 'có'
  statements.append(chr(97+j)+') '+raw['prompt']+' Kết quả đề xuất là '+ '; '.join(candidate)+'.')
  answers.append('đúng' if truth else 'sai');solutions.append(chr(97+j)+') '+raw['solution']+' Đáp án đúng: '+'; '.join(raw['answers']))
 qid=f'EXIT12-TF-{i+1}';bank[qid]=dict(id=qid,unit=uids[i],grade=12,prompt='Xét riêng từng ý. Kết quả được nêu sau mỗi bài toán có đúng không?\n\n'+'\n\n'.join(statements),answers=answers,labels=['Ý a','Ý b','Ý c','Ý d'],solution=' | '.join(solutions),method='table',tier='V',level='Đúng / Sai · 4 ý',why='Chọn đúng/sai từng mệnh đề;phản ví dụ bác bỏ khẳng định sai.',hints=[]);exam.append(qid)
for j,index in enumerate([0,1,4,5,7,8]):
 raw=make(rows[index],'C',j%3);qid=f'EXIT12-SA-{j+1}';bank[qid]=dict(raw,id=qid,unit=uids[index],grade=12,tier='V',level='Trả lời ngắn',why='Nhập kết quả,không yêu cầu viết lập luận.',hints=[]);exam.append(qid)
transitions['12']['thpt']=dict(ids=exam,minutes=90,title='Mầm · Làm quen định dạng Toán THPT',note='Đề luyện tập của Mầm có 22 câu, gồm 12 câu trắc nghiệm, 4 câu đúng hoặc sai (mỗi câu 4 ý) và 6 câu trả lời ngắn. Điểm luyện tập không quy đổi sang điểm thi chính thức.')
quant=[]
for qi,(gr,index) in enumerate([(10,0),(10,1),(10,9),(10,10),(10,11),(10,12),(11,2),(11,3),(11,12),(12,3),(12,10),(12,11)]):
 row=catalog[gr][index];uid=grades[str(gr)]['units'][index];quant.append(register(row,uid,'V' if qi%2==0 else 'N',3+qi%3,f'EXIT12-QUANT-{qi+1}'))
transitions['12']['quant']=dict(ids=quant,minutes=60,title='Mầm · Toán định lượng và đọc dữ liệu',note='Luyện tư duy định lượng và đọc dữ liệu qua 12 câu Toán lớp 10–12. Bộ câu hỏi chỉ bao quát một phần nội dung thi đánh giá năng lực và đánh giá tư duy.')
transitions['5']['note']='Các bộ đề này giúp em ôn Toán để thi vào lớp 6. Nếu trường có phần thi tiếng Anh hoặc khảo sát năng lực, em cần ôn thêm các phần đó.'
transitions['9']['note']='Chọn mức cơ bản để ôn thi vào lớp 10 hoặc thử các bài nâng cao để luyện thi chuyên. Mầm chấm đáp số. Với bài chứng minh, em hãy viết đủ các bước ra giấy.'
transitions['12']['note']='Các bộ dưới đây giúp em ôn Toán cuối cấp. Muốn luyện theo cấu trúc thi tốt nghiệp THPT, em hãy chọn đề 22 câu.'
transitions['5']['sources']=[{'title':'THCS–THPT Trần Đại Nghĩa: tuyển sinh lớp 6 năm 2026–2027','url':'https://thcsthpttrandainghia.edu.vn/thong-bao-ve-ket-qua-khao-sat-tuyen-sinh-lop-6-nam-hoc-2026-2027'}]
transitions['9']['sources']=[{'title':'THPT chuyên Lê Hồng Phong · Tuyển sinh lớp 10 năm học 2026–2027','url':'https://www.thpt-lehongphong-tphcm.edu.vn/vi/node/2011'},{'title':'Phổ thông Năng khiếu · Đề thi vào lớp 10 năm 2026','url':'https://ptnk.edu.vn/de-thi-chinh-thuc-ky-thi-tuyen-sinh-vao-lop-10-nam-2026-cua-truong-ptnk/'}]
transitions['12']['sources']=[{'title':'Bộ GDĐT · Cấu trúc đề thi tốt nghiệp THPT từ năm 2025','url':'https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html'},{'title':'ĐHQG TP.HCM · Đề minh họa đánh giá năng lực','url':'https://www.cetqa.vnuhcm.edu.vn/bao-dam-chat-luong/de-thi-minh-hoa-danh-gia-nang-luc-dhqghcm-p-319.html'},{'title':'Đại học Bách khoa Hà Nội · Giới thiệu kỳ thi đánh giá tư duy','url':'https://ts.hust.edu.vn/vi/tin-tuc/gioi-thieu-ve-ky-thi-danh-gia-tu-duy-tsa'}]
from skill_repairs import repair_tiers, add_workshops, diversify_sets
from deep_math_123 import apply_deep_grade123
from deep_math_456 import apply_deep_grade56
from deep_math_789 import apply_deep_grade789
from deep_math_101112 import apply_deep_grade101112
revise_lessons(units)
title_map = {m['id']: m['title'] for m in mods}
apply_deep_grade123(units, ASSETS, title_map)
apply_deep_grade56(units, ASSETS, title_map)
apply_deep_grade789(units, ASSETS, title_map)
apply_deep_grade101112(units, ASSETS, title_map)
from reading_figures import write_readings
write_readings(units, ASSETS)
repair_tiers(bank)
add_workshops(units, bank)
diversify_sets(units, reviews, bank)
revise_exams(bank, transitions, grades, levels)
from reviewed_skills import attach, attach_sequences
from grade56_refs import attach_grade56_math_refs
attach(units)
attach_sequences(units)
attach_grade56_math_refs(bank, units)
for item in bank.values():
 item['prompt']=clean(item['prompt']);item['solution']=clean(item['solution'])
result=dict(grades=grades,units=units,questions=bank,modules=mods,reviews=reviews,methods=methods,transitions=transitions)
(OUT/'all-grades-data.js').write_text('export const allGrades='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
(ROOT/'content/all-grades-manifest.json').write_text(json.dumps(dict(grades={g:len(v['units']) for g,v in grades.items()},units=len(units),lessons=3*len(units),questions=len(bank),retainedGrade4Topics=22,totalMathTopics=len(units)+22,totalMathSmallLessons=3*len(units)+66,totalMathQuestionRecords=len(bank)+json.loads((ROOT/'content/course-manifest.json').read_text(encoding='utf-8'))['total'],proofAssessment='Final answers and choices only;proof writing not automatically evaluated.',note='Grade4 is retained separately. Authored families with variants,not distinct calibrated question types.'),ensure_ascii=False,indent=2),encoding='utf-8')
print(len(units),'new topics;',len(bank),'question records')
