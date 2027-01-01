// Draw the givens only. Never read the key or the learner's answers. A second,
// worked view can be requested from a lesson or an explicit solution panel.
const range = n => Array.from({length:n}, (_,i)=>i);
const figure = (kind,html,caption) => `<figure class="math-sketch" data-sketch="${kind}">${html}<figcaption>${caption}</figcaption></figure>`;
const drawing = (label,body,height=116,width=310) => `<svg role="img" aria-label="${label}" viewBox="0 0 ${width} ${height}" class="sketch-art" xmlns="http://www.w3.org/2000/svg"><g stroke="#215846" stroke-width="2" stroke-linejoin="round" fill="#d7eee5">${body}</g></svg>`;
const label = (x,y,s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-weight="600" fill="#193b34" stroke="none">${s}</text>`;
const path = d => `<path d="${d}" fill="none"/>`;
const colors=[['đỏ','#cc3742'],['xanh','#2067b8'],['vàng','#efb512']];
const shapes=[
 ['ngôi sao','<path d="M16 1 20 11 31 12 23 20 25 31 16 25 7 31 9 20 1 12 12 11Z"/>'],
 ['hình tròn','<circle cx="16" cy="16" r="13"/>'],
 ['tam giác','<path d="M16 2 31 29H1Z"/>'],
 ['hình vuông','<rect x="3" y="3" width="26" height="26" rx="2"/>'],
 ['trái tim','<path d="M16 29C-14 9 10 -5 16 8C22 -5 46 9 16 29Z"/>']
];
function stamps(nColors,nShapes,count,worked){
 const cells=range(count).map(i=>{
  const [color,fill]=colors[i%nColors], [name,icon]=shapes[i%nShapes];
  const match=!(i%nColors || i%nShapes);
  return `<span class="stamp${match?' same-pair':''}" role="img" aria-label="Ô ${i+1}, ${name} màu ${color==='xanh'?'xanh dương':color}"><b>${i+1}</b><svg viewBox="-1 -1 34 34" aria-hidden="true" stroke="${color==='vàng'?'#946307':fill}" fill="${fill}" stroke-width="1.4" stroke-linejoin="round">${icon}</svg><span>${color}</span></span>`;
 });
 const note=worked?`Hai ô viền đậm có cùng ngôi sao đỏ. Từ ô 1 tới ô ${count}, em đi ${count-1} bước.`: 'So với ô 1, ô 4 cùng màu đỏ nhưng là hình vuông. Ô 6 cũng là ngôi sao nhưng có màu vàng. Em viết tiếp hai hàng trên giấy. Sau số 1, số nào có mặt ở cả hai hàng trước tiên?';
 const guide=worked?'':`<div class="stamp-guide"><div class="sketch-row"><b>Ô màu đỏ</b><span>1 → 4 → 7 → …</span><small>Cộng 3</small></div><div class="sketch-row"><b>Ô có sao</b><span>1 → 6 → …</span><small>Cộng 5</small></div></div>`;
 return figure('stamps',`<div class="stamp-strip${worked&&count===16?' double-strip':''}">${cells.join('')}</div>${guide}`,note);
}
// A timetable lists actual occurrences per line. Dots only represent events
// that are given. Unknown later occurrences stay blank until review.
function clocks(unit,rows,end,worked,comment){
 const body=rows.map(([who,first,every])=>{
  const marks=range(1+Math.floor((end-first)/every)).map(i=>first+i*every);
  return `<div class="tick-line"><b>${who}</b>${marks.map(t=>{
   const same=worked&&rows.every(([,a,b])=>t>=a&&(t-a)%b===0)&&t>0;
   return `<span${same?' class="tick-both"':''}>${t}</span>`;
  }).join('')}<small>+${every} ${unit} →</small></div>`;
 }).join('');
 return figure('clock',body,comment||`Mỗi hàng bắt đầu từ lần đầu tiên. Đọc các số theo đơn vị ${unit}.`);
}
function paths(blocked,worked){
 const w=blocked?4:2,offset=155-32*w;
 const cells=range(2*w).map(i=>{
  const col=i%w,row=1-Math.floor(i/w),x=offset+col*64,y=12+(1-row)*60;
  const text=blocked?`(${col},${row})`:`${col?'B':'A'}${row+1}`;
  const stop=blocked&&row===1&&col===1;
  const endpoint=(!row&&!col)||(row&&col===w-1);
  return `<rect x="${x}" y="${y}" width="64" height="60" fill="${stop?'#ffe3d9':endpoint?'#cce9ce':'white'}"/>`+label(x+32,y+22,text)+(stop?label(x+32,y+46,'×'):endpoint?label(x+32,y+46,row?'Đích':'Đi'):'');
 });
 const extra=worked?'<div class="sketch-flow"><span>'+(blocked?'→ → ↑ →':'→ ↑')+'</span><span>'+(blocked?'→ → → ↑':'↑ →')+'</span></div>':'';
 return figure('paths',drawing(blocked?'Đi từ ô (0,0) đến (3,1), tránh ô (1,1).':'Đi từ A1 dưới bên trái tới B2 trên bên phải.',cells.join(''),142)+extra,'Mỗi bước đi một ô sang phải (→) hoặc lên trên (↑).'+(blocked?' Tránh ô có dấu ×.':''));
}
// The letters and measurements here belong to the worked example only.
// Each segment is one equal part. Use the same scale across every row.
function bars(rows,caption){
 const width=Math.min(52,205/Math.max(...rows.map(row=>row[1])));
 const body=rows.map(([name,n],i)=>label(48,27+39*i,name)+range(n).map(j=>`<rect x="${93+j*width}" y="${8+39*i}" width="${width}" height="28" fill="${i===0?'#f9d797':'#c3e9dc'}"/>`).join('')).join('');
 return figure('parts',drawing(rows.map(([name,n])=>`${name} có ${n} phần`).join('. '),body,rows.length*39+6),caption);
}
function geometryExample(key){
 const points=(...items)=>items.map(item=>label(...item)).join('');
 const ink=d=>`<path d="${d}" stroke="#ae4816" stroke-width="3" fill="none"/>`;
 const dash=d=>`<path d="${d}" stroke-dasharray="5 4" fill="none"/>`;
 const shape=(alt,body,h,caption)=>figure('geometry',drawing(alt,body,h),caption);
 switch(key){
 case 'G01T01-2':return shape('Chín quả. Đếm từ trái sang phải rồi đếm lại từ phải sang trái, cả hai lần đều bắt đầu từ 1.',range(9).map(i=>{const x=23+32*i+(i>=5?8:0);return `<circle cx="${x}" cy="47" r="12" fill="#ed8f76"/>`+label(x,22,i+1)+label(x,81,9-i)}).join('')+path('M14 6H294l-6-4M294 92H14l6 4'),102,'Dòng trên bắt đầu ở bên trái. Dòng dưới bắt đầu ở bên phải. Đặt tay vào số 1 của mỗi dòng rồi đếm theo mũi tên.');
 case 'G02T03-1':return splitRows([['Ban đầu','5 trăm · 0 chục · 4 đơn vị'],['Đổi 1 trăm','4 trăm · 10 chục · 4 đơn vị'],['Đổi 1 chục','4 trăm · 9 chục · 14 đơn vị']],'Cả ba dòng đều bằng 504. Chỉ ở dòng cuối em mới có đủ 8 đơn vị để lấy đi.');
 case 'M20-2':return shape('Bảy phần sữa bằng nhau. Ba cặp vừa đủ ba cốc, còn lại một phần tám lít.',range(7).map(i=>`<rect x="${10+40*i+4*Math.floor(i/2)}" y="19" width="40" height="40" fill="${i===6?'#f6cc9a':'#d7eee5'}"/>`+label(30+40*i+4*Math.floor(i/2),44,'⅛')).join('')+points([50,81,'Cốc 1'],[134,81,'Cốc 2'],[218,81,'Cốc 3'],[282,81,'Dư']),96,'Mỗi ô là 1/8 lít. Hai ô liền nhau mới đầy một cốc. Ô cuối cùng chỉ đủ nửa cốc.');
 case 'G10T06-0':return shape('Hai đường đi từ A và C đều qua D. Ghép chặng C tới D với chặng D tới B.',path('M34 33L151 65L271 24M139 56l12 9-15 2M257 23l14 1-9 11')+ink('M50 107L151 65l-11 11M151 65l-15-1')+points([20,28,'A'],[154,50,'D'],[285,23,'B'],[32,115,'C']),128,'Bắt đầu ở C. Dò đường C → D → B. Chữ D là điểm cuối của CD⃗ và cũng là điểm đầu của DB⃗. Viết hai mũi tên theo thứ tự đó, em có CD⃗ + DB⃗ = CB⃗.');
 case 'G11T04-2':return shape('Rơi 4 mét. Nảy lên 2 mét rồi xuống 2 mét. Lần tiếp theo lên 1 mét rồi xuống 1 mét.',path('M10 132H299M24 12V132l-6-12M24 132l6-12')+ink('M24 132Q90 12 156 132Q217 72 278 132')+points([53,25,'4 m'],[90,61,'2 m'],[217,91,'1 m']),144,'Chỉ tính độ cao theo chiều thẳng đứng. Đoạn đầu chỉ đi xuống. Các lần nảy đều có cả chiều lên và chiều xuống.');
 case 'G01T02-2':return splitRows([['Lúc đầu','7 · 2 · 9 · 5'],['Bé đến lớn','2 · 5 · 7 · 9']],'Tìm số bé nhất ở hàng trên. Mỗi lần viết một số xuống hàng dưới, em gạch số đó ở hàng trên.');
 case 'G01T05-0':return shape('Từ trái sang phải có ô tô, gấu bông và quả bóng.',points([51,36,'🚗'],[155,36,'🧸'],[259,36,'⚽'],[51,64,'Ô tô'],[155,64,'Gấu bông'],[259,64,'Quả bóng']),75,'Đặt ngón tay lên gấu bông ở giữa. Nhìn sang trái, em thấy ô tô. Nhìn sang phải, em thấy quả bóng.');
 case 'G01T05-1':return shape('Hộp phấn và xúc xắc có mặt phẳng. Quả bóng tròn chỉ chạm bàn ở một điểm.',path('M10 103H300')+`<rect x="17" y="61" width="85" height="42"/><rect x="21" y="19" width="77" height="42" fill="#ffe6b6"/><rect x="125" y="43" width="60" height="60" rx="5"/><circle cx="155" cy="73" r="5" fill="#215846"/><circle cx="249" cy="66" r="37" fill="#ffe6b6"/>`+points([59,126,'Hộp phấn'],[155,126,'Xúc xắc'],[249,126,'Quả bóng']),137,'Mặt dưới của hộp phấn nằm sát mặt bàn. Chạm nhẹ vào quả bóng, em thấy nó dễ lăn.');
 case 'G02T06-0':return shape('Hai rổ. Mỗi rổ có bảy quả bóng. Đếm theo từng cặp dọc.',range(2).map(r=>`<rect x="5" y="${6+55*r}" width="300" height="46" rx="14" fill="white"/>`+label(37,35+55*r,`Rổ ${r+1}`)+range(7).map(i=>`<circle cx="${81+34*i}" cy="${29+55*r}" r="13" fill="#ffd187"/>`).join('')).join(''),113,'Nhìn theo hàng, có 2 rổ, mỗi rổ 7 quả. Nhìn theo cột, có 7 cặp, mỗi cặp 2 quả. Nếu xếp mỗi cặp vào một rổ riêng, em cần 7 rổ.');
 case 'LOG-2-0-0':return splitRows([['Lúc đầu','● ● ● ● ● ●'],['Thêm 4','● ● ● ● ● ●  +  ★ ★ ★ ★']],'Có 10 nhãn dán. Che 4 ngôi sao vừa được tặng. Đếm các chấm tròn còn lại để biết lúc đầu em có bao nhiêu nhãn.');
 case 'G03T13-1':return shape('Đoạn AB trên thước từ 0 đến 6 cm. O ở vạch 3 cm.',path('M35 54H275')+range(7).map(i=>path(`M${35+40*i} 54v12`)+label(35+40*i,85,i)).join('')+ink('M35 54H155')+points([35,38,'A'],[155,38,'O'],[275,38,'B']),94,'Đặt A trùng với vạch 0. Từ A tới O có 3 khoảng dài 1 cm. Từ O tới B cũng có 3 khoảng như thế.');
 case 'M15-1':return shape('Bốn bút xanh và năm bút đỏ. Tất cả ở trong cùng một hộp.',`<rect x="9" y="7" width="292" height="104" rx="8" fill="white"/>`+range(9).map(i=>`<path d="M${18+32*i} 83v-61l9-10 9 10v61Z" fill="${i<4?'#4385d0':'#eb6857'}"/>`+label(27+32*i,104,i+1)).join(''),118,'Đếm hết bút trong khung để tìm mẫu số. Đếm riêng bút xanh để tìm tử số.');
 case 'LOG-4-0-2':return splitRows([['Robot đi','13 → 19 → 15'],['Dò ngược','15 → 19 → 13']],'Lúc đi, robot tiến 6 bước rồi lùi 4 bước. Dò ngược từ ô 15, em phải tiến 4 bước trước, sau đó lùi 6 bước.');
 case 'LOG-4-2-2':return steps(4,'Đếm riêng từng hàng được 1, 2, 3, 4 ô. Dùng giấy che rồi mở lần lượt từng hàng từ trên xuống. Tổng số ô nhìn thấy là 1, 3, 6, 10. Nếu vẽ thêm một hàng nữa, em cần mấy ô mới? Cả hình khi đó có bao nhiêu ô?');
 case 'G05T07-0':return bars([['Tổ 1',2],['Tổ 2',3]],'Cả hai hàng có 5 phần bằng nhau, ứng với 45 cây. Muốn biết mỗi phần có mấy cây, em lấy 45 chia cho 5.');
 case 'G05T07-1':return bars([['Con',1],['Mẹ',5]],'Che ô đầu của mỗi hàng. Bốn ô còn lại là phần tuổi mẹ hơn tuổi con. Chỉ bốn ô ấy mới ứng với 28 tuổi.');
 case 'G05T13-0':return splitRows([['Xe chạy','90 km trong 2 giờ'],['Xe nghỉ','0 km trong 30 phút']],'Đề hỏi vận tốc lúc xe chạy. Em dùng thời gian ở hàng đầu. Nếu tính từ lúc khởi hành tới lúc đến nơi thì phải cộng cả thời gian nghỉ.');
 case 'G06T11-2':return pointLine('A = 3','B = 11','M = 7','Trong ví dụ 1, từ 3 đến 7 là 4 đơn vị. Từ 7 đến 11 cũng là 4 đơn vị. M chia đoạn AB thành hai phần bằng nhau.');
 case 'G07T04-1':return bars([['x',2],['y',3],['z',5]],'Mỗi ô có giá trị như nhau vì x : 2, y : 3 và z : 5 bằng nhau. Cả 10 ô có tổng là 50.');
 case 'G07T04-2':return grid(3,4,()=>false,'Hai cạnh dài 3k và 4k. Mỗi ô vuông cạnh k có diện tích k². Ghép 12 ô được hình chữ nhật diện tích xy = 48.');
 case 'G08T06-1':return splitRows([['Đi từ A đến B','50 km/h → x : 50 giờ'],['Về từ B đến A','40 km/h → x : 40 giờ']],'Hai lượt đều dài x km. Lượt về chậm hơn nên mất nhiều thời gian hơn. Lấy thời gian về trừ thời gian đi, em được nửa giờ.');
 case 'G09T09-1':{
  const x=82+300/13,dy=720/13;
  return shape('Hai tiếp tuyến từ M chạm đường tròn tâm O tại A và B. OA vuông góc với MA.',`<circle cx="82" cy="90" r="60" fill="white"/>`+ink(`M82 90L${x} ${90-dy}L238 90`)+path(`M82 90H238L${x} ${90+dy}Z`)+path(`M${x-50/13} ${90-dy+120/13}l${120/13} ${50/13} ${50/13} ${-120/13}`)+points([69,95,'O'],[105,23,'A'],[105,168,'B'],[254,95,'M'],[71,57,'5 cm'],[178,111,'13 cm']),177,'Xét tam giác OAM. Cạnh OM đối diện góc vuông ở A nên là cạnh huyền. Em đã biết OM và OA.');
 }
 case 'G09T09-2':{
  const names=['Rời nhau','Chạm ngoài','Cắt nhau','Chạm trong','Nằm trong'];
  return shape('Hai đường tròn bán kính 5 và 3. Khoảng cách hai tâm lần lượt là 9, 8, 6, 2 và 1.',[9,8,6,2,1].map((d,i)=>{
   const x=53+(i%3)*102+(i>2?52:0)-d*2.5,y=33+100*Math.floor(i/3);
   return `<circle cx="${x}" cy="${y}" r="25"/><circle cx="${x+d*5}" cy="${y}" r="15" stroke="#a34321" fill="none"/>`+label(x+d*2.5,y+44,`d = ${d}`)+label(x+d*2.5,y+61,names[i]);
  }).join(''),202,'Hai đường tròn chạm nhau ở đúng một điểm khi khoảng cách hai tâm bằng tổng hoặc hiệu hai bán kính.');
 }
 case 'G03T04-2':{
  const groups=range(8).map(g=>{
   const x=4+77*(g%4),y=5+60*Math.floor(g/4);
   const dots=range(4).map(j=>`<circle cx="${x+11+15*j}" cy="${y+16}" r="5.7" fill="${g<7||!j?'#ebbc56':'white'}"/>`).join('');
   return `<rect x="${x}" y="${y}" width="67" height="31" rx="8" fill="white"/>`+dots+label(x+33,y+49,`Xe ${g+1}`);
  });
  return shape('Bảy xe đầu mỗi xe có bốn bạn. Xe thứ tám có một bạn và ba chỗ trống.',groups.join(''),123,'Mỗi chấm vàng là một bạn. Bảy xe đầy chở được 28 bạn. Bạn thứ 29 ngồi trên xe thứ tám. Nếu chỉ hỏi có mấy xe đầy, em đếm được 7 xe.');
 }
 case 'G11T10-1':return splitRows([['Giây thứ','0 · 1 · 2 · 3 · 4 · 5'],['Vận tốc (m/s)','20 · 16 · 12 · 8 · 4 · 0']],'Bắt đầu tính giờ lúc đạp phanh. Cứ mỗi giây vận tốc giảm 4 m/s. Đến giây thứ 5 xe vừa dừng.');
 case 'G12T07-1':return shape('Đường d và mặt phẳng tạo góc 30 độ. Pháp tuyến vuông góc với mặt phẳng và tạo với d góc 60 độ.',path('M19 145H288M69 145V13M69 130h15v15')+ink('M69 145L263 32.994')+path('M122 145A53 53 0 0 0 114.899 118.5M105.373 124A42 42 0 0 0 69 103')+points([53,20,'n'],[278,34,'d'],[141,132,'30°'],[98,91,'60°'],[215,166,'Hình chiếu của d']),175,'Nhìn trong mặt phẳng chứa d và pháp tuyến n qua giao điểm. Góc cần tìm nằm giữa d và hình chiếu của nó. Hai góc nhọn cộng lại bằng 90°.');
 case 'G03T04-1':
  return figure('groups',drawing('Tháo 1 bó 10 que, thêm 8 que rời được 18 que. Chia thành 3 nhóm, mỗi nhóm 6 que.',`
   <rect x="5" y="2" width="153" height="36" rx="6"/>
   ${range(18).map(i=>`<path d="M${14+15*i+(i>=10?21:0)} 9v22" stroke="${i<10?'#17654f':'#a2401a'}" stroke-width="4"/>`).join('')}
   ${label(80,56,'1 bó 10 que')}${label(245,56,'8 que rời')}
   ${range(3).map(j=>`<rect x="${5+j*103}" y="68" width="94" height="36" rx="6" fill="#fff"/>
     ${range(6).map(i=>`<path d="M${15+103*j+15*i} 75v22" stroke="${6*j+i<10?'#17654f':'#a2401a'}" stroke-width="4"/>`).join('')}`).join('')}
   `,108)+`<div class="sketch-row"><b>618 : 3</b><span>1 : 3 được 0, dư 1 chục. <br>10 + 8 = 18. 18 : 3 = 6.</span></div>
   <div class="sketch-row"><b>642 : 3</b><span>4 : 3 được 1, dư 1 chục. <br>10 + 2 = 12. 12 : 3 = 4.</span></div>`,
   'Hình trên minh họa 618 : 3. Mỗi bạn nhận 6 que lẻ.');
 case 'G03T07-0':return grid(1,4,(_,c)=>c===0,'Mỗi ô là một miếng bánh bằng nhau. Miếng màu vàng là phần Lan ăn.');
 case 'G03T07-1':
  return shape('Ba hàng cam, mỗi hàng có tám quả. Hàng đầu là phần biếu bà.',range(24).map(i=>`<circle cx="${43+i%8*32}" cy="${20+36*Math.floor(i/8)}" r="13" fill="${i<8?'#f8bf60':'white'}"/>`).join(''),112,'Chia 24 quả cam thành 3 hàng bằng nhau. Mẹ biếu bà một hàng. Đếm các quả ở hàng màu vàng.');
 case 'LOG-3-0-0':return grid(4,6,(r,c)=>r<3||c<3,'Ô vàng đã lát gạch. Ba ô trắng ở hàng dưới cùng là phần bỏ trống trong hình minh họa.');
 case 'LOG-3-0-1':case 'LOG-3-0-2':return grid(5,5,(r,c)=>!r||!c||r===4||c===4,'Đi một vòng theo các ô vàng. Em đã đếm bốn góc khi đi qua hàng trên và hàng dưới. Mỗi bên chỉ còn ba ô ở giữa.');
 case 'LOG-4-1-0':case 'LOG-4-1-1':{
  const n=key.endsWith('0')?3:2,x=155-40*n;
  return shape(`${n} hình vuông ghép thành một hàng. Các nét đứt chia ô nằm bên trong.`,`<rect x="${x}" y="20" width="${80*n}" height="80"/>`+range(n-1).map(i=>dash(`M${x+80*(i+1)} 20v80`)).join('')+range(n).map(i=>label(x+40+80*i,65,i+1)).join('')+ink(`M${x} 20h${n*80}v80H${x}Z`),120,`Đếm dọc viền cam. Có ${n} đoạn ở trên, ${n} đoạn ở dưới và 2 đoạn ở hai bên. Nét đứt nằm trong hình nên không tính vào chu vi.`);
 }
 case 'LOG-4-2-0':return logic('LOG-4-2-1',true);
 case 'LOG-4-2-1':
  return shape('Ba ô đầu tiên. Que bên trái ngoài cùng đứng riêng. Mỗi ô thêm ba que.',ink('M35 17V97')+range(3).map(i=>path(`M${39+80*i} 17h72m4 4v72m-4 4h-72`)+label(75+80*i,62,'+3')).join(''),114,'Nhìn ba ô đầu. Bắt đầu với một que bên trái. Mỗi lần xếp thêm một ô, em chỉ cần thêm ba que.');
 case 'M06-2':
  return splitRows([['Thùng A','48 lít − 6 lít → 42 lít'],['Thùng B','36 lít + 6 lít → 42 lít']],'Một thùng bớt 6 lít, một thùng thêm 6 lít. Khoảng cách giữa hai lượng dầu giảm 12 lít.');
 case 'G05T12-2':return blocks(2,1);
 case 'G05T13-2':case 'G09T07-0':{
  const known=key.startsWith('G05');
  return shape('Nước chảy sang phải. Lượt xuôi đi sang phải, lượt ngược đi sang trái.',path('M28 20H114l-9-8M114 20l-9 8')+ink('M28 59H114l-9-8M114 59l-9 8M114 98H28l9-8M28 98l9 8')+points([210,25,known?'Nước chảy':'Nước chảy 4 km/h'],[210,64,known?'Xuôi dòng 28 km/h':'Xuôi dòng 30 km'],[210,103,known?'Ngược dòng 20 km/h':'Ngược dòng 30 km']),119,known?'Mũi tên cùng chiều thì cộng thêm vận tốc nước. Ngược chiều thì trừ đi.':'Hai lượt dài bằng nhau. Khi ngược dòng, ca nô đi chậm hơn nên mất nhiều thời gian hơn.');
 }
 case 'G07T08-1':
  return shape('AB và CD cắt nhau tại O. A và C ở bên trái, B và D ở bên phải.',`<path d="M48 23L262 133V23L48 133Z" fill-rule="evenodd"/>`+points([32,27,'A'],[32,138,'C'],[278,27,'D'],[278,138,'B'],[155,64,'O']),153,'Đi thẳng từ A qua O sẽ tới B. Đổi sang đường kia, từ C qua O sẽ tới D. Hai góc ở O đối diện nhau.');
 case 'G07T08-2':
  return shape('Hai cạnh AB và AC bằng nhau. AH vuông góc với BC.',`<path d="M155 24 38 138H272Z"/>`+ink('M155 24V138')+path('M155 124h14v14M89 74l15 15M206 89l15-15')+points([155,17,'A'],[23,143,'B'],[286,143,'C'],[155,157,'H']),165,'AH chia hình thành hai tam giác vuông. Em lần theo cạnh AH ở mỗi tam giác để thấy đây là cạnh chung.');
 case 'G08T08-2':
  return shape('Theo đường bao từ A sang B, xuống D rồi về C. AD và BC gặp nhau tại M.',`<path d="M93 26H276L217 136H34Z"/>`+ink('M93 26L217 136M276 26L34 136')+points([83,19,'A'],[287,24,'B'],[226,153,'D'],[23,147,'C'],[157,67,'M']),162,'Đi theo viền qua A, B, D, C. AD và BC nối các đỉnh đối diện nên là hai đường chéo.');
 case 'G08T11-0':case 'G08T11-1':{
  const half=key.endsWith('-1'),t=half ? 0.5 : 0.4,y=24+120*t;
  return shape(half?'M là trung điểm của AB, N là trung điểm của AC. BC dài 14 cm.':'AD dài 4, DB dài 6. DE song song với đáy BC dài 15.',`<path d="M155 24 35 144H275Z"/>`+ink(`M${155-120*t} ${y}h${240*t}`)+points([155,17,'A'],[22,149,'B'],[289,149,'C'],[138-120*t,y+3,half?'M':'D'],[172+120*t,y+3,half?'N':'E'],[155,163,half?'14 cm':'15'])+(half?path('M119 48l12 12M59 108l12 12M179 60l12-12M184 65l12-12M239 120l12-12M244 125l12-12'):points([117,44,'4'],[54,109,'6'])),171,half?'Các đoạn có cùng số vạch thì dài bằng nhau. Nối hai trung điểm M và N, em được đường trung bình.':'Từ A đến D mới đi được 4 phần. Đi tiếp 6 phần nữa mới đến B. Hãy so AD với cả cạnh AB.');
 }
 case 'G08T12-0':
  return shape('BD vuông góc với AC tại D. CE vuông góc với AB tại E. Hai đường cao gặp nhau tại H.',`<path d="M125 20 45 160H265Z"/>`+ink('M45 160L155 50M265 160L99.154 65.231')+path('M148 57l7 7 7-7M94.154 73.981l8.75 5 5-8.75')+points([125,14,'A'],[31,164,'B'],[279,164,'C'],[167,44,'D'],[84,61,'E'],[127,102,'H']),172,'D nằm trên AC, E nằm trên AB. Tô lại góc vuông ở D và E rồi tìm góc chung ở A.');
 case 'G08T12-1':
  return shape('Góc BAC vuông. AH hạ từ A xuống BC, chia BC thành BH dài 4 cm và HC dài 9 cm.',`<path d="M105 28 25 148H285Z"/>`+ink('M105 28V148')+path('M105 135h13v13M97 40l12 8 8-12')+ink('M87.249 54.626A32 32 0 0 0 105 60M253 148A32 32 0 0 1 258.374 130.249')+points([105,19,'A'],[14,153,'B'],[297,153,'C'],[105,167,'H'],[63,167,'4 cm'],[195,167,'9 cm']),176,'Hai cung màu cam đánh dấu góc BAH và góc ACH. Hai góc này bằng nhau. Ô vuông tại H đánh dấu góc vuông.');
 case 'G08T12-2':
  return shape('Cọc cao 2 m có bóng dài 3 m. Bóng cây dài 9 m. Hai tia nắng song song.',path('M8 138H302')+ink('M38 138V100M116 138V24')+dash('M38 100L95 138M116 24L287 138')+points([18,119,'2 m'],[66,157,'3 m'],[98,82,'?'],[201,157,'9 m'],[38,88,'Cọc'],[116,17,'Cây']),165,'Nét đứt là tia nắng. Từ chân mỗi vật đến chỗ tia nắng gặp đất là bóng của vật đó.');
 case 'G09T08-0':
  return shape('Tam giác ABC vuông tại A. AB bằng 3, AC bằng 4 và BC bằng 5.',`<path d="M69 20V146H237Z"/>`+path('M69 131h15v15M69 51Q84 51 94 39')+points([53,151,'A'],[54,24,'B'],[252,151,'C'],[54,92,'3'],[153,165,'4'],[163,72,'5']),173,'Đứng ở B, em thấy cạnh AC ở phía đối diện. Trong hai cạnh chạm B, BC là cạnh huyền.');
 case 'G09T08-2':
  return shape('Tia nhìn từ mắt tới đỉnh tháp nghiêng 35 độ so với đường ngang qua mắt. Đáy tháp thấp hơn mắt 1,5 m.',path('M14 173H294M253 173V19')+ink('M73 145L253 19')+dash('M73 145H253')+path('M73 145V173M120 145Q120 131 111 118M239 145v-14h14')+points([46,144,'Mắt'],[38,170,'1,5 m'],[164,165,'20 m'],[145,129,'35°'],[273,88,'h₁']),182,'h₁ là phần tháp trên tầm mắt. Còn 1,5 m ở dưới. Hình vẽ không theo tỉ lệ.');
 case 'G09T09-0':
  return shape('Tâm O nằm dưới dây AB. OH vuông góc với dây tại H. OA dài 5 cm và OH dài 3 cm.',`<circle cx="155" cy="92" r="85" fill="white"/><path d="M87 41H155V92Z"/>`+path('M87 41H223M143 41v12h12')+points([75,41,'A'],[236,41,'B'],[155,32,'H'],[155,110,'O'],[105,87,'5 cm'],[184,72,'3 cm']),185,'Trong tam giác vuông OHA, cạnh huyền là bán kính OA. Khi tìm được HA, em mới có một nửa dây AB.');
 case 'G09T11-2':{
  const corners=range(6).map(i=>`${155+84*Math.cos(i*Math.PI/3)},${86+84*Math.sin(i*Math.PI/3)}`);
  return shape('Nối tâm với sáu đỉnh của lục giác đều. Mỗi tam giác có ba cạnh dài 10 cm.',`<polygon points="${corners.join(' ')}"/>`+corners.map(pt=>path(`M155 86L${pt}`)).join('')+ink('M155 86H239')+points([191,77,'10']),172,'Mỗi góc ở tâm bằng 360° : 6 = 60°. Hai cạnh bên là bán kính nên mỗi tam giác là tam giác đều.');
 }
 case 'G09T13-0':
  return shape('Mỗi chấm là một bạn. Hai bạn chạy 12 giây, một bạn 13 giây, một bạn 15 giây và hai bạn 16 giây.',path('M26 86H284')+[2,1,0,1,2].map((n,i)=>label(55+50*i,106,12+i)+range(n).map(j=>`<circle cx="${55+50*i}" cy="${63-j*32}" r="12"/>`).join('')).join(''),115,'Mỗi chấm là một bạn. Hàng số ghi thời gian chạy theo giây. Không có chấm ở 14 vì không ai chạy hết đúng 14 giây.');
 case 'G10T01-2':
  return shape('A từ âm 2 đến 5, bỏ âm 2 và lấy 5. B từ 1 đến 7, lấy 1 và bỏ 7.',dash('M130 18V96M226 18V96')+path('M58 32H226M130 80H274')+points([25,37,'A'],[25,85,'B'],[58,112,'−2'],[130,112,'1'],[226,112,'5'],[274,112,'7'])+[[58,32,false],[226,32,true],[130,80,true],[274,80,false]].map(([x,y,filled])=>`<circle cx="${x}" cy="${y}" r="6" fill="${filled?'#215846':'white'}"/>`).join(''),121,'Chấm đặc là lấy, vòng tròn rỗng là bỏ. Dò dọc để tìm những số có mặt ở cả hai hàng.');
 case 'G10T13-0':
  return shape('Hàng là số chấm của viên đỏ, cột là số chấm của viên xanh. Sáu ô đánh dấu có tổng bằng 7.',range(6).map(i=>label(92+26*i,19,i+1)+label(63,44+i*26,i+1)+range(6).map(j=>`<rect x="${79+j*26}" y="${26+i*26}" width="26" height="26" fill="${i+j===5?'#f7cc83':'white'}" stroke-width="1"/>`+(i+j===5?label(92+26*j,44+i*26,7):'')).join('')).join(''),190,'Mỗi hàng ứng với viên đỏ, mỗi cột ứng với viên xanh. Đỏ 1 và xanh 6 nằm ở ô khác với đỏ 6 và xanh 1.');
 case 'G11T13-1':
  return splitRows([['Chỉ A trúng','0,8 × 0,3 = 0,24'],['Chỉ B trúng','0,2 × 0,7 = 0,14']],'Muốn đúng một người trúng, người kia phải trượt. Hai trường hợp này không thể xảy ra cùng lúc.');
 case 'G12T11-0':
  return shape('Xếp 20 bạn từ nhanh đến chậm. Vị trí thứ 5 ở nhóm thứ hai, vị trí thứ 15 ở nhóm thứ ba.',[4,6,6,4].map((n,i)=>{
   const start=[0,4,10,16][i];
   return label(76,20+30*i,`${10+5*i} đến dưới ${15+5*i}`)+range(n).map(j=>`<circle cx="${157+25*j}" cy="${15+30*i}" r="11" fill="${[4,14].includes(start+j)?'#f7cc83':'white'}"/>`+label(157+25*j,20+30*i,start+j+1)).join('');
  }).join(''),122,'Bên trái là số phút. Số trong mỗi ô tròn là thứ tự của bạn. Bạn thứ 5 thuộc nhóm từ 15 đến dưới 20 phút.');
 case 'LOG-12-0-1':return boxNet(12);
 case 'G10T02-1':
  return shape('Tứ giác OABC nằm trong góc phần tư thứ nhất và ở dưới cả hai đường biên, kể cả biên.',`<path d="M95 150H159L127 86 95 54Z"/>`+path('M76 150H244M95 162V9M95 54L191 150')+ink('M95 22L159 150')+points([82,167,'O'],[159,167,'A'],[142,78,'B'],[81,58,'C'],[246,166,'x'],[79,19,'y']),177,'Đi từ O dọc theo mép vùng tô màu. Mỗi chỗ đổi hướng là một đỉnh. B là nơi hai đường xiên cắt nhau.');
 case 'G10T05-2':
  return shape('Tam giác có ba cạnh 5, 7 và 8. Đường tròn bên trong tiếp xúc với cả ba cạnh.',`<path d="M60 150H252L192 ${150-60*Math.sqrt(3)}Z"/><circle cx="180" cy="${150-24*Math.sqrt(3)}" r="${24*Math.sqrt(3)}" fill="white"/>`+ink(`M180 ${150-24*Math.sqrt(3)}V150`)+path('M180 139h11v11')+points([117,85,'7'],[239,92,'5'],[156,168,'8'],[168,130,'r']),176,'Kẻ từ tâm đến chỗ đường tròn chạm mỗi cạnh. Ba đoạn vuông góc đó đều dài r.');
 case 'G11T12-0':case 'G11T12-1':{
  const angle=key.endsWith('-1');
  return shape('S nằm thẳng trên A. Đáy là tam giác ABC. Đoạn SB chiếu xuống đáy thành AB.',`<path d="M76 120 237 120 162 161Z"/>`+path('M76 120V17L237 120M76 17L162 161M76 107h13v13')+ink('M76 120H237')+points([61,125,'A'],[251,125,'B'],[162,177,'C'],[60,20,'S'])+(angle?path('M197 120Q197 109 203 98')+points([48,72,'a√3'],[151,111,'a']):''),185,angle?'Hạ S xuống A, còn B đã ở trên đáy. Góc giữa SB và hình chiếu AB có đỉnh B. Hình vẽ không theo tỉ lệ.':'Dò hai đường AB và SA cùng nằm trên mặt SAB. Chúng cắt nhau tại A. Hãy kiểm tra từng đường với BC.');
 }
 case 'G12T04-1':return boxNet(12);
 case 'G12T10-0':
  return shape('Từ x bằng 0 đến x bằng 2, đường thẳng y bằng 2x nằm trên parabol y bằng x bình phương. Hai đường gặp nhau ở hai đầu.',`<path d="M82 151L210 23Q146 151 82 151Z"/>`+path('M56 151H271M82 166V10M41 137.867Q61.5 151 82 151M210 23Q213 17 216 10.72')+ink('M146 87V119')+points([69,168,'0'],[146,168,'1'],[210,168,'2'],[62,21,'y'],[279,155,'x'],[245,74,'y = x²'],[137,52,'y = 2x'])+dash('M210 23V151M146 119V151'),177,'Ở x = 1, đoạn dọc đi từ y = 1 đến y = 2. Chiều dài của đoạn bằng giá trị trên trừ giá trị dưới.');
 default:return '';
 }
}
export function skillPicture(id){
 if(id!=='skill-2-12')return '';
 const buttons=range(3).map(j=>label(48,33+j*45,`Hàng ${j+1}`)+range(4).map(i=>{
  const x=110+i*53,y=28+j*45;
  return `<circle cx="${x}" cy="${y}" r="16" fill="#ffd995"/><path d="M${x-4} ${y}h8" stroke-width="5" stroke-linecap="round"/>`;
 }).join('')).join('');
 return figure('buttons',drawing('Ba hàng cúc áo, mỗi hàng bốn chiếc.',buttons,146),'Đếm theo hàng để tìm tổng số cúc. Sau đó che hai hàng dưới để xem một hàng có mấy chiếc.');
}

// A fresh self-check uses its own initial state. Never copy the worked diagram.
export function eggTray(inside=9, moved=0, stock=5){
 const free=10-inside, outside=stock-moved;
 if(!Number.isInteger(stock)||stock<free||stock>6)throw new RangeError('Invalid stock');
 if(![7,8,9].includes(inside)||!Number.isInteger(moved)||moved<0||moved>free)throw new RangeError('Invalid tray');
 const tray='<rect x="6" y="33" width="165" height="70" rx="9"/>'+range(10).map(i=>{
  const fill=i<inside?'white':i<inside+moved?'#ffcf60':'none';
  return `<ellipse cx="${25+i%5*32}" cy="${52+Math.floor(i/5)*32}" rx="11" ry="13" fill="${fill}" ${fill==='none'?'stroke-dasharray="3 3"':''}/>`;
 }).join('');
 const table=range(outside).map(i=>`<ellipse cx="${211+i%3*34}" cy="${52+Math.floor(i/3)*32}" rx="11" ry="13" fill="#ffcf60"/>`).join('');
 const description=`Khay đựng được 10 quả. Trong khay có ${inside+moved} quả trứng. Trên bàn có ${outside} quả.`;
 return drawing(description,label(88,22,'Trong khay')+label(244,22,'Trên bàn')+tray+table,112);
}
export function marbleDraw(colour=''){
 const names=['đỏ','xanh'];
 if(colour&&!names.includes(colour))throw new RangeError('Invalid colour');
 const rows=names.map((name,j)=>{
  const y=26+44*j;
  const balls=range(3+Number(name===colour)).map(i=>`<circle cx="${94+49*i}" cy="${y}" r="14" fill="${j?'#2567b1':'#c3363c'}"/>`).join('');
  const slot=name===colour?`<circle cx="241" cy="${y}" r="19" fill="none" stroke="#9c5b12"/>`:`<circle cx="241" cy="${y}" r="14" stroke-dasharray="3 4" fill="none"/>`;
  return label(38,y+5,j?'Xanh':'Đỏ')+balls+slot;
 }).join('');
 return drawing(`Ban đầu có 3 viên đỏ và 3 viên xanh.${colour?` Thử thêm đúng 1 viên ${colour}.`:''}`,rows,98);
}

export function checkPicture(id){
 if(id==='G01T07')return eggTray()+`<div class="tray-controls">
  <button type="button" data-egg-move>Đặt 1 quả vào khay</button>
  <button type="button" data-egg-reset disabled>Xếp lại</button>
  <button type="button" data-egg-next>Thử khay khác</button>
  <span role="status" aria-live="polite"></span>
 </div>`;
 if(id==='G02T05'){
  const bag=range(4).map(i=>`<g transform="translate(${6+i*76} 0)"><path d="M9 10 Q34 19 59 10 L65 70 Q35 84 3 70 Z" fill="#f5ecd2"/><path d="M8 23H60"/>${[[20,39],[47,39],[34,50],[20,62],[47,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#288374"/>`).join('')}</g>`).join('');
  return drawing('Bốn túi đặt cạnh nhau. Trong mỗi túi có năm viên bi.',bag,86);
 }
 if(id==='G03T07'){
  const cup=range(4).map(i=>`<g transform="translate(${6+i*76} 0)"><path d="M6 10H64L58 76H12Z" fill="${i<2?'#f9e6a3':'#e4f1f7'}"/>${[[22,34],[47,34],[35,57]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#34779b"/>`).join('')}</g>`).join('');
  return drawing('Bốn cốc đựng đều 12 viên bi. Em lấy hai cốc bên trái.',cup+path('M9 85v5h140v-5')+label(79,110,'Lấy 2 cốc'),118);
 }
 if(id==='M19')return drawing('Mười hai ô chia thành bốn cột bằng nhau. Ba cột bên trái được tô màu.',range(12).map(i=>`<rect x="${75+i%4*40}" y="${5+Math.floor(i/4)*31}" width="40" height="31" fill="${i%4===3?'white':'#9ed0b0'}"/>`).join(''),104);
 if(id==='G05T08')return drawing('Năm hàng, mỗi hàng mười ô. Năm cột bên trái được tô màu.',range(50).map(i=>`<rect x="${25+i%10*26}" y="${5+Math.floor(i/10)*26}" width="26" height="26" fill="${i%10<5?'#9ed0b0':'white'}"/>`).join(''),140);
 if(id==='LOG-6-1')return drawing('Thử lần lượt bốn phép chia. Tìm các phép chia không dư.',range(4).map(i=>{
  const x=5+153*(i%2), y=5+Math.floor(i/2)*45;
  return `<rect x="${x}" y="${y}" width="146" height="40" rx="7" fill="#f0f7e9"/>`+label(x+73,y+26,`4 : ${i+1} = ?`);
 }).join(''),96);
 if(id==='G07T13')return drawing('Trong hộp có hai thẻ đỏ và ba thẻ xanh.',range(5).map(i=>`<rect x="${6+i*61}" y="6" width="54" height="64" rx="6" fill="${i<2?'#f7d7d4':'#cce6fa'}"/>`+label(33+i*61,44,i<2?'Đỏ':'Xanh')).join(''),76);
 if(id==='G10T13')return drawing('Sáu mặt của một con xúc xắc ghi các số từ 1 đến 6.',range(6).map(i=>`<rect x="${6+i*51}" y="6" width="43" height="43" rx="6" fill="#fff"/>`+label(27+i*51,33,i+1)).join(''),55);
 if(id==='G01T04')return drawing('Đĩa mới có 10 quả nho. Chưa lấy quả nào.',range(10).map(i=>`<circle cx="${20+i*30}" cy="25" r="11" fill="#8ec884"/>`).join(''),50);
 if(id==='G01T03')return drawing('Bảy chấm xanh và hai chấm vàng.',range(9).map(i=>`<circle cx="${19+i*32+(i>=7?13:0)}" cy="25" r="11" fill="${i>=7?'#ffcf60':'#207452'}"/>`).join(''),50);
 if(id==='LOG-6-3')return marbleDraw()+`<div class="draw-practice">
  <p>Trong hộp chỉ còn bi đỏ và bi xanh. Em thắng ngay khi có 4 viên đỏ hoặc 4 viên xanh. Chỉ cần đủ một màu.</p>
  <p>Thử màu của viên tiếp theo. Mỗi lần thử đều bắt đầu lại với 3 đỏ và 3 xanh.</p>
  <div class="tray-controls"><button type="button" data-marble="đỏ" aria-pressed="false">Thử thêm 1 viên đỏ</button>
   <button type="button" data-marble="xanh" aria-pressed="false">Thử thêm 1 viên xanh</button>
   <button type="button" data-draw-reset disabled>Xếp lại</button></div>
  <p role="status" data-draw-question></p>
  <p data-draw-why hidden>Luật chơi là chỉ cần một màu đạt 4 viên thì em thắng. Đỏ hay xanh đều được. Em có 3 viên đỏ và 3 viên xanh. Trong hộp chỉ có bi đỏ và bi xanh. Em bốc thêm đúng 1 viên. Em có chắc thắng không? Hãy kể cả hai trường hợp để giải thích.</p>
  <p data-draw-total hidden>Em đã bốc 6 viên. Em bốc thêm đúng 1 viên rồi dừng. Em đã bốc tất cả bao nhiêu viên?</p>
 </div>`;
 return '';
}

// Keep the teaching diagram separate from the later worked example.
export function conceptPicture(id,i){
 if(id!=='LOG-6-3'||i!==1)return '';
 const rows=[[8],[4],[1,7],[2,6],[3,5]];
 const cards=rows.map((row,j)=>{
  const y=13+j*43;
  return `<rect x="5" y="${y}" width="300" height="39" rx="8" fill="${row.length===2?'#edf7f2':'#fff6e4'}" stroke="none"/>`+
   label(33,y+25,row.length===1?'Riêng':'Đôi')+row.map((n,k)=>`<rect x="${66+39*k}" y="${y+4}" width="33" height="31" rx="5" fill="#fff"/>`+label(82+39*k,y+25,n)).join('')+
   label(222,y+25,row.length===2?`${row[0]} + ${row[1]} = 8`:row[0]===8?'Thiếu thẻ 0':'Thiếu thẻ 4 thứ hai');
 }).join('');
 const description=rows.map((row,j)=>row.length===1?(row[0]===8?'Thẻ 8 đứng riêng vì không có thẻ 0':'Thẻ 4 đứng riêng vì không có thẻ 4 thứ hai'):`Thẻ ${row[0]} ghép với thẻ ${row[1]}`).join('. ');
 return figure('card-pairs',drawing(description,cards,230),'Em có 8 thẻ từ 1 đến 8, mỗi số một thẻ. Hai thẻ khác nhau ghép thành một đôi nếu tổng bằng 8. Vì sao thẻ 8 và thẻ 4 đều phải đứng riêng?');
}
export function lessonPicture(id,i){
 if(id==='G01T05'&&i===2){
  const square=(x,angle)=>`<g transform="translate(${x} 68) rotate(${angle})"><rect x="-38" y="-38" width="76" height="76"/>`+
   range(4).map(k=>`<path d="M-38 -27h11v-11" fill="none" transform="rotate(${k*90})"/>`).join('')+
   `<circle cx="-38" cy="-38" r="5" fill="#bd492f" stroke="#fff"/></g>`;
  return figure('turn',drawing('Cùng một hình vuông trước và sau khi xoay. Góc có chấm đỏ từ bên trái lên phía trên.',square(68,0)+square(242,45)+path('M129 68h50m-11 -10l11 10 -11 10')+label(68,144,'Lúc đầu')+label(242,144,'Sau khi xoay'),155),'Tìm góc có chấm đỏ ở cả hai hình. Xoay tờ giấy không làm dài thêm cạnh nào. Bốn góc vẫn vuông.');
 }
 if(id==='G01T06'&&i===0){
  const sticks=(x,y,n)=>range(n).map(k=>`<path d="M${x+k*3} ${y}v32" stroke-linecap="round"/>`).join('');
  const row=(y,tens,ones)=>label(24,y+21,10*tens+ones)+range(tens).map(j=>sticks(54+42*j,y,10)+`<rect x="${51+42*j}" y="${y+12}" width="33" height="8" rx="2" fill="#f5bc4c"/>`).join('')+range(ones).map(j=>sticks(239+j*16,y,1)).join('');
  return figure('bundles',drawing('14 gồm một bó và bốn que rời. 41 gồm bốn bó và một que rời.',label(129,22,'Bó chục')+label(264,22,'Que rời')+path('M220 3v126M8 78h293')+row(34,1,4)+row(90,4,1),134),'Mỗi bó có 10 que. Chỉ vào các bó trước rồi đến các que rời. Em thấy 14 và 41 khác nhau ở đâu?');
 }
 if(id==='G01T04'&&i===2)return flow(['Có 10 que','Cho 4, còn 6','Nhận lại 2, có 8'],'Bạn trả lại que nên em thêm 2 vào số que đang cầm.');
 if(id==='LOG-6-3'){
  if(i===0)return colourGroups([4,4,2],['Đỏ','Xanh','Tím'],'Một chấm là một chiếc bút đã lấy. Cả 2 bút tím đã được lấy ra.');
  if(i===1){
   const rows=[[5],[1,4],[2,3]];
   const columns=rows.map((row,j)=>row.map((n,k)=>{
    const x=66+k*166,y=37+j*40;
    return `<rect x="${x-22}" y="${y}" width="44" height="32" rx="6" fill="${k?'white':'#ffe6ac'}"/>`+label(x,y+22,n);
   }).join('')).join('');
   return figure('card-example',drawing('Đã lấy thẻ 5, 1 và 2. Còn thẻ 4 cùng hàng với 1 và thẻ 3 cùng hàng với 2.',label(66,22,'Đã lấy')+label(232,22,'Còn lại')+path('M150 5V156M92 93H206M92 133H206')+columns,158),'Mỗi hàng đã lấy một thẻ. Thẻ 5 đứng riêng. Thẻ 4 còn lại ghép với 1, thẻ 3 ghép với 2. Lấy thêm thẻ nào cũng được một đôi có tổng bằng 5.');
  }
  if(i===2)return figure('groups',drawing('Hai tháng mỗi tháng 4 bạn, mười tháng mỗi tháng 3 bạn.',range(12).map(n=>{
   const x=28+50*(n%6),y=10+84*Math.floor(n/6);
   return `<rect x="${x-21}" y="${y}" width="42" height="43" rx="8"/>`+range(n<2?4:3).map(k=>`<circle cx="${x-9+18*(k%2)}" cy="${y+12+18*Math.floor(k/2)}" r="5" fill="#206749"/>`).join('')+label(x,y+62,'T'+(n+1));
  }).join(''),164),'Mỗi chấm là một bạn. T1 là tháng 1. Đây là một cách xếp đủ 38 bạn mà không có tháng nào tới 5 bạn.');
 }

 if(id==='EN02T05'&&i===1){
  const faces=[30,40,45].map((minute,i)=>{
   const x=52+103*i;
   const hand=(turn,r,color,width)=>`<path d="M${x} 50l${r*Math.sin(turn*2*Math.PI)} ${-r*Math.cos(turn*2*Math.PI)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
   const ticks=range(12).map(n=>`<circle cx="${x+39*Math.sin(n*Math.PI/6)}" cy="${50-39*Math.cos(n*Math.PI/6)}" r="${n===minute/5?3:1.6}" fill="#215846" stroke="none"/>`).join('');
   return `<circle cx="${x}" cy="50" r="44" fill="white"/>`+ticks+hand((6+minute/60)/12,23,'#a34321',4)+hand(minute/60,35,'#215846',3)+label(x,115,`6:${minute}`)+label(x,136,['thirty','forty','forty-five'][i]);
  });
  return figure('time',drawing('Ba đồng hồ cùng chỉ hơn 6 giờ. Kim dài ở số 6 là 30 phút, ở số 8 là 40 phút, ở số 9 là 45 phút.',faces.join(''),146),'6 giờ 30 đọc là “half past six” hoặc “six thirty”. Từ 6 giờ 40 đến 6 giờ 45, kim dài đi thêm một vạch lớn. Em đọc “six forty” rồi “six forty-five”.');
 }
 if(id==='EN06T06'&&i===1)return splitRows([['Chọn A','A2 · A4'],['Chọn I','I2 · I4'],['Chọn O','O2 · O4']],'Mỗi hàng có hai mã. Số 1 và 3 là số lẻ nên không xuất hiện trong bảng.');
 if(id==='EN04T06'&&i===1)return paths(false,true);
 if(id==='G02T13'&&i===2)return splitRows([['2A','★ ★ ★ ★'],['2B','★ ★ ★ ★ ★ ★'],['2C','★ ★ ★']],'Mỗi ngôi sao thay cho 2 quả táo. Đọc từ đầu mỗi hàng và đếm thêm 2.');
 if(id==='G02T14'&&i===1)return splitRows([['Mặt có thể ra','1 · 2 · 3 · 4 · 5 · 6']],'Tìm một số khác 6 trên xúc xắc. Sau đó thử tìm một số không bé hơn 10.');
 if(id==='G06T04'&&i===2)return clocks('giây',[['A',0,15],['B',0,20]],60,true,'Trong bài B, hai hàng cùng có số 60. Bỏ qua giây 0 vì đề hỏi lần tiếp theo.');
 if(id==='EN06T06'&&i===2)return clocks('giây',[['Đỏ',0,2],['Xanh',0,3]],12,true,'Hai hàng đều có 6 và 12. Bỏ qua giây 0.');
 if(id==='LOG-4-0'&&i===1)return figure('parts',drawing('Ba phần bằng nhau, một phần đã cho, hai phần còn lại gồm 16 viên.',`<rect x="14" y="28" width="282" height="42"/><rect x="14" y="28" width="94" height="42" fill="#f6cc9a"/>`+path('M202 28v42M108 78v8h188v-8')+label(61,54,'Đã cho')+label(155,54,'Còn')+label(249,54,'Còn')+label(202,105,'16 viên'),115),'Hãy lấy riêng 5 viên vừa nhận ra. Hai phần xanh còn lại có tất cả 16 viên.');
 if(id==='LOG-1-0'&&i===0)return flow(['Vỗ','Vỗ','Giậm','Vỗ','Vỗ','Giậm'],'Mỗi ô là một động tác. Mỗi lần giậm chân là hết một nhóm.');
 if(id==='LOG-1-0'&&i===2)return splitRows([['Hạt 1 đến 3','🔴 🔴 🔵'],['Hạt 4 đến 6','🔴 🔴 🔵'],['Hạt 7 và 8','🔴 🔴']],'Em đọc từ trên xuống. Hai hạt cuối là hai hạt đầu của nhóm mới.');
 if(id!=='LOG-6-0')return geometryExample(`${id}-${i}`);
 if(i===0)return clocks('giây',[['A',0,6],['B',0,10]],30,true,'Mỗi số là một lần chớp. Bỏ qua giây 0, hai hàng cùng có số 30.');
 if(i===1)return stamps(2,3,7,true);
 if(i===2)return figure('timetable',[
  ['Phút',2,5,8,14,20,23,26,32],
  ['Xe A',2,8,14,20,26,32],
  ['Xe B',5,14,23,32]
 ].map(([name,...minutes])=>`<div class="bus-times" aria-label="${name} ${minutes.join(', ')}"><b>${name}</b>${[2,5,8,14,20,23,26,32].map(t=>`<span${t===14||t===32?' class="together"':''}>${name==='Phút'?t:minutes.includes(t)?'●':'–'}</span>`).join('')}</div>`).join(''),'Mỗi chấm là một chuyến xe. Dò từ trái sang phải. Xe B đến ở phút 5, 14, 23 và 32. Cột đầu có hai chấm là phút 14. Dò tiếp, bỏ qua các cột chỉ có một chấm. Cột thứ hai có đủ hai chấm là phút 32.');
 return '';
}
function flow(parts,note){
 return figure('flow',`<div class="sketch-flow">${parts.map(x=>`<span>${x}</span>`).join('<b aria-hidden="true">→</b>')}</div>`,note);
}
function grid(h,w,hot,caption){
 const size=Math.min(36,286/w,204/h), origin=(310-size*w)/2;
 const cells=range(h*w).map(i=>{
  const r=Math.floor(i/w),c=i%w,t=hot(r,c);
  return `<rect x="${origin+c*size}" y="${4+r*size}" width="${size}" height="${size}" stroke-width="1.3" fill="${t?'#ebbc56':'#fff'}"/>`;
 });
 return figure('grid',drawing(`${h} hàng, mỗi hàng ${w} ô. ${caption}`,cells.join(''),8+h*size),caption);
}
function joined(n,caption){return grid(1,n,()=>false,caption);}
function steps(n,caption){return figure('stairs',drawing('Mỗi hàng dưới thêm một ô.',range(n).map(i=>`<rect x="${155-16*n}" y="${4+i*32}" width="${(i+1)*32}" height="32"/>`+range(i).map(j=>path(`M${155-16*n+(j+1)*32} ${4+i*32}v32`)).join('')).join(''),8+32*n),caption);}
function route(a,b,note,toward=true){
 return figure('road',drawing(`${a} đi sang phải. ${b} đi sang ${toward?'trái':'phải'}.`,label(65,22,a)+label(244,22,b)+path('M26 47H117M106 37l11 10-11 10')+path(toward?'M286 47H194M205 37l-11 10 11 10':'M194 47H286M275 37l11 10-11 10')+path('M12 69H298M12 63v12M298 63v12'),80),note);
}
function rectangle(w,h,note,detail=''){
 return figure('rectangle',drawing(`${w} theo chiều ngang, ${h} theo chiều dọc. ${note}`,`<rect x="76" y="32" width="164" height="86"/>${detail}`+label(158,23,w)+label(44,80,h),126),note);
}
function fence(){return rectangle('Tường','x','Chỉ ba cạnh nét liền cần rào. Hai cạnh bên đều dài x.','<path fill="none" stroke="#f6faf7" stroke-width="5" d="M77 32h162"/><path stroke-dasharray="5 4" d="M76 32h164"/>'+label(265,80,'x')+label(158,105,'y'));}
function splitRows(data,caption){
 return figure('groups',data.map(([a,b])=>`<div class="sketch-row"><b>${a}</b><span>${b}</span></div>`).join(''),caption);
}
function numberBoxes(n){return flow(range(n).map(i=>`Vị trí ${i+1}<br>0 hoặc 1`),'Đọc theo thứ tự từ trái sang phải. Chữ số đầu tiên có thể là 0.');}
function colourGroups(counts,names,caption){
 const rows=counts.map((n,i)=>{
  const y=23+42*i,white=names[i]==='Trắng';
  const fill=white?'#fff':names[i]==='Tím'?'#8657bc':colors[i][1];
  const step=Math.min(27,Math.floor(222/Math.max(1,n-1)));
  return label(31,y+5,names[i])+range(n).map(j=>`<circle cx="${76+step*j}" cy="${y}" r="${Math.min(10,(step-2)/2)}" fill="${fill}" stroke="${white?'#435d58':'none'}"/>`).join('');
 }).join('');
 return figure('groups',drawing(counts.map((n,i)=>names[i]+' '+n).join(', '),rows,42*counts.length+4),caption);
}
function marbleBox(counts,goal,worked){
 const names=['Đỏ','Xanh','Vàng','Trắng'].slice(0,counts.length);
 return colourGroups(worked?counts.map(()=>goal-1):counts,names,worked?
  `Có thể lấy mỗi màu ${goal-1} viên mà chưa màu nào đủ ${goal} viên. Nếu lấy thêm một viên, hàng nào sẽ dài ra?`:
  'Mỗi chấm là một viên bi. Hình cho biết số bi từng màu trước khi em lấy.');
}
function logic(id,worked){
 switch(id){
  case 'LOG-1-0-0':return flow(['●','▲','●','▲','?'],'Đọc lần lượt từng hình rồi tìm hình bị thiếu.');
  case 'LOG-1-0-1':return flow(['Vỗ','Vỗ','Giậm','…'],'Làm lại ba động tác theo đúng thứ tự này.');
  case 'LOG-1-0-2':return flow(['🔴 Đỏ','🔴 Đỏ','🔵 Xanh','…'],'Ba hạt đầu là một nhóm. Em nối thêm cho đủ 8 hạt.');
  case 'LOG-1-0-3':return flow(['★','☾','☾','★','☾','☾','?'],'Hình đầu ở vị trí 1. Em thử vẽ thêm sau hình số 6.');
  case 'LOG-1-0-4':return flow(['Ngắn','Dài','Dài','…'],'Đọc mỗi ô thành một tiếng. Lặp lại cho đủ 7 tiếng.');
  case 'LOG-1-0-5':return flow(['🟨 Vàng','🟨 Vàng','🟦 Xanh','…'],'Bắt đầu từ viên vàng bên trái. Hết ba viên, bắt đầu lại.');
  case 'LOG-1-1-4':return flow(['2 toa','Trong hầm ?','3 toa'],'Cả đoàn có 8 toa. Hãy tìm phần ở trong hầm.');
  case 'LOG-2-0-0':return flow(['? nhãn','Thêm 4','10 nhãn'],'Đi từ trái sang phải để xem điều gì đã xảy ra.');
  case 'LOG-2-0-1':return flow(['? viên','Cho 5','Nhận 2','12 viên'],'Bình làm hai việc. Số 12 là số bi sau cả hai việc.');
  case 'LOG-2-0-2':return flow(['?','Thêm 6','Bớt 10','18'],'Một chục là 10.');
  case 'LOG-2-0-3':return route('Mai, 4 bước','Hà, 3 bước','Cả hai dừng ở ô số 15. Mỗi bước đi qua một ô.');
  case 'LOG-2-0-4':return flow(['? bạn','3 bạn về','7 bạn đến','20 bạn'],'Đếm các bạn còn ở sân sau mỗi việc.');
  case 'LOG-2-0-5':return flow(['? quả','Thêm 6','Lấy 2','17 quả'],'Trên cân còn 17 quả sau khi lấy đi 2 quả.');
  case 'LOG-3-0-0':return joinedRows(2,5);
  case 'LOG-3-0-1':return grid(4,6,(r,c)=>r===1&&c>=1&&c<=3,'Ba ô vàng để trồng cây. Các ô trắng được lát gạch.');
  case 'LOG-3-0-2':return grid(5,5,(r,c)=>!r||!c||r===4||c===4,'Ô vàng nằm sát mép. Mỗi ô ở góc chỉ là một ô.');
  case 'LOG-3-0-3':return grid(4,7,(r,c)=>!r||!c||r===3,'Hàng trên, hàng dưới và cột bên trái được tô vàng.');
  case 'LOG-3-0-4':return grid(6,5,(r,c)=>!r||!c||r===5||c===4,'Mỗi ô là một cây. Cây ở rìa được đánh dấu vàng.');
  case 'LOG-3-0-5':return grid(8,4,(r,c)=>!c||r===7,'Ô vàng được dán nhãn. Góc dưới bên trái thuộc cả hàng cuối và cột đầu.');
  case 'LOG-4-0-5':return splitRows([['Đã cắt','8 cm'],['Còn lại','11 cm + 11 cm + 11 cm']],'Đặt bốn đoạn nối tiếp nhau để được sợi dây ban đầu.');
  case 'LOG-5-6-5':return seats();
  case 'LOG-6-4-1':return picking(21,'viên kẹo',3);
  case 'LOG-6-4-3':return domino(worked);
  case 'LOG-6-4-5':return picking(27,'viên sỏi',4);
  case 'LOG-7-1-1':return splitRows([['Lượt 1 đến 4','Tổng cộng 31 phút'],['Lượt 5','? phút']],'Trung bình cả 5 lượt là 8 phút mỗi lượt. Thời gian chạy từng lượt có thể khác nhau.');
  case 'LOG-4-1-0':return grid(1,1,()=>false,'Mỗi cạnh dài 4 cm.');
  case 'LOG-4-1-1':return joined(3,'Mỗi ô có cạnh 2 cm. Đường bao chỉ đi quanh mép ngoài.');
  case 'LOG-4-1-2':return joined(2,'Hai ô có cùng kích thước. Đường bao bên ngoài dài 30 cm.');
  case 'LOG-4-1-3':return grid(6,6,(r,c)=>!r&&c===2,'Ô màu vàng là phần sẽ cắt bỏ.');
  case 'LOG-4-1-4':return joined(2,'Mỗi ô là một khu vườn. Chừa một đoạn 2 m trên đường bao để làm cổng.');
  case 'LOG-4-1-5':return figure('tables',drawing('Bốn bàn ghép thành hai hàng, sau đó ghép thành một hàng.',`<path d="M32 22h64v64H32ZM160 38h128v32H160Z"/>`+path('M64 22v64M32 54h64M192 38v32M224 38v32M256 38v32M108 54h36l-8-8M144 54l-8 8'),104),'Vẫn là bốn bàn. So sánh đường bao bên ngoài trước và sau khi kê lại.');
  case 'LOG-4-2-0':return steps(3,'Đếm từng hàng từ trên xuống.');
  case 'LOG-4-2-1':return figure('sticks',drawing('Năm tam giác nối tiếp nhau, mỗi đường là một que.',`<path d="M10 95L58 12H250L298 95Z"/>`+path('M58 12l48 83 48-83 48 83 48-83'),105),'Hai tam giác liền nhau dùng chung một que ở chỗ tiếp giáp.');
  case 'LOG-4-2-2':return joined(3,'Đây chỉ là ba ô đầu. Dãy còn kéo dài đến khi dùng hết 31 que.');
  case 'LOG-4-2-3':return joined(6,'Tách ở giữa bàn thứ 3 và thứ 4, rồi đặt hai dãy cách nhau.');
  case 'LOG-4-2-4':return figure('posts',drawing('Một phần hàng rào có hai khoang kề nhau.',path('M35 60H275M35 32v55M155 32v55M275 32v55')+label(94,47,'Khoang')+label(215,47,'Khoang')+label(155,104,'Trụ chung'),110),'Hình chỉ vẽ hai khoang mẫu. Mỗi vạch đứng là một trụ.');
  case 'LOG-5-3-1':return blocks(3,1);
  case 'LOG-5-3-2':return blocks(3,2);
  case 'LOG-10-0-4':return dice();
  case 'LOG-5-4-0':return joinedRows(3,3);
  case 'LOG-5-4-1':return grid(5,5,(r,c)=>r===4||c===4,'Phần trắng là hình cũ. Ô vàng thuộc phần mới thêm.');
  case 'LOG-5-4-2':return steps(4,'Hình chỉ vẽ bốn hàng đầu. Hãy tiếp tục đến hàng 8.');
  case 'LOG-6-0-0':return clocks('giây',[['Đèn',0,3]],9,false,'Mỗi số ghi một lần chớp. Em đi tiếp từ giây 9.');
  case 'LOG-6-0-1':return clocks('phút',[['A',0,6],['B',0,8]],worked?24:12,worked,'Lúc cả hai máy cùng phát là phút 0.');
  case 'LOG-6-0-2':return clocks('phút',[['A',0,4],['B',0,10]],worked?60:12,worked,'Số 0 là lúc bắt đầu. Chỉ đếm từ phút 1 đến hết phút 60.');
  case 'LOG-6-0-3':return clocks('phút',[['A',2,6],['B',5,9]],worked?14:8,worked,'Mỗi số là một lần xe đến. Hai tuyến bắt đầu ở hai phút khác nhau.');
  case 'LOG-6-3-1':return colourGroups(worked?[3,3,3]:[8,6,5],['Đỏ','Xanh','Vàng'],worked?'Đây là một cách bốc 9 viên. Viên tiếp theo vào hàng nào thì hàng đó đủ 4 viên.':'Đây là toàn bộ số bi trong hộp trước khi bốc. Mỗi chấm là một viên bi.');
  case 'LOG-6-3-4':return colourGroups(worked?[4,4,4]:[7,9,4],['Đỏ','Xanh','Tím'],worked?'Nếu đã lấy 4 chiếc mỗi màu thì bút tím đã hết.':'Mỗi chấm ứng với một chiếc bút trong hộp trước khi lấy.');
  case 'LOG-6-0-4':return stamps(3,5,worked?16:7,worked);
  case 'LOG-6-0-5':return clocks('ngày',[['An',1,4],['Bình',3,6]],worked?9:5,worked,'Mỗi số là một ngày trực. An bắt đầu ở ngày 1, Bình ở ngày 3.');
  case 'LOG-7-0-3':return flow(['3 thợ','Sau 2 giờ','Thêm 3 thợ','Xong việc'],'Công việc đã bắt đầu trước khi nhóm sau đến.');
  case 'LOG-7-0-4':return rectangle('12 cm','8 cm','Chiều cao tăng 4 cm. Cả hai chiều được nhân với cùng một số.');
  case 'LOG-7-0-5':return flow(['0 phút<br>? lít','3 phút<br>17 lít','5 phút<br>25 lít'],'Vòi chảy đều. Hai lần đo cách nhau 2 phút.');
  case 'LOG-7-1-4':return flow(['20 gói','28 gói','24 gói','? gói'],'Mỗi ô là một ngày. Cần đủ số gói cho cả bốn ngày.');
  case 'LOG-8-0-3':return splitRows([['Nửa đầu','30 km/h'],['Nửa sau','60 km/h']],'Hai đoạn đường dài bằng nhau. Tổng thời gian đi là 3 giờ.');
  case 'LOG-8-0-4':return rectangle('Khung ảnh','1 cm','Khung rộng 1 cm ở cả bốn phía. Hình chữ nhật bên trong là ảnh.','<rect x="90" y="46" width="136" height="58" fill="white"/>'+label(158,82,'Ảnh')+path('M76 74h14'));
  case 'LOG-8-0-5':return flow(['Bồn A<br>50 lít','3 lít mỗi phút','Bồn B<br>14 lít'],'Lượng nước rời bồn A chính là lượng nước vào bồn B.');
  case 'LOG-8-1-5':return rectangle('Dài + 1 cm','', 'Hình trắng là hình cũ. Dải mới ở trên và bên phải có chung một ô vuông ở góc.', '<rect x="76" y="48" width="148" height="70" fill="white"/>'+path('M224 32v16h16'));
  case 'LOG-9-1-4':return grid(1,1,()=>false,'Mỗi cạnh dài x mét. Diện tích là 2x + 8 mét vuông.');
  case 'LOG-10-0-0':return numberBoxes(2);
  case 'LOG-10-0-1':return numberBoxes(4);
  case 'LOG-10-1-2':return fence();
  case 'LOG-11-0-0':return flow(['7','+ 3','+ 3','+ 3'],'Số 7 đã là số hạng thứ nhất. Mỗi mũi tên là một bước.');
  case 'LOG-11-0-1':return flow(['80 g','Còn một nửa','Còn một nửa','Còn một nửa'],'Mỗi mũi tên ứng với một giờ đã qua.');
  case 'LOG-11-0-2':return flow(['100 cây','Tăng 10%','Thêm 10 cây'],'Đây là một tháng. Lặp lại hai thao tác trên với số cây mới.');
  case 'LOG-11-0-3':return flow(['Điểm đầu tháng','Nhân 2','Cộng 3'],'Dùng kết quả cuối tháng này làm số đầu tháng sau.');
  case 'LOG-11-0-4':return flow(['Có 2','Thêm 3','Thêm 6','…'],'Mỗi lần nhân đôi phần thêm của lượt trước.');
  case 'LOG-11-0-5':return flow(['5 byte','7 byte','9 byte','…'],'Mỗi ô ghi lượng dữ liệu mới của riêng lượt đó.');
  case 'LOG-12-0-2':return boxNet(12);
  case 'LOG-12-1-1':return splitRows([['Trực tuyến','60 vé, 6 vé đổi ngày'],['Tại quầy','40 vé, 4 vé đổi ngày']],'Chọn trong các vé đã đổi ngày.');
  case 'LOG-12-1-2':return splitRows([['Xưởng A','80% sản lượng, 1% trong số đó bị lỗi'],['Xưởng B','Phần còn lại, 4% trong số đó bị lỗi']],'Mỗi tỉ lệ lỗi tính riêng trong sản phẩm của xưởng đó.');
  case 'LOG-12-1-3':return splitRows([['Tin rác','20 tin, bị đánh dấu 18 tin'],['Tin thường','Bị đánh dấu 49 tin']],'Có tất cả 1 000 tin. Em chỉ xét các tin chưa bị đánh dấu.');
  case 'LOG-12-1-4':return splitRows([['Túi A','🔴 🔴 🔵'],['Túi B','🔴 🔵 🔵 🔵']],'Hai túi có cơ hội được chọn như nhau. Mỗi chấm là một viên bi.');
  case 'LOG-12-1-5':return splitRows([['Xe buýt','12 bạn, 3 bạn muộn'],['Đi bộ','8 bạn, 1 bạn muộn']],'Chỉ chọn trong những bạn đến đúng giờ.');
  default:return '';
 }
}
function boxNet(edge){
 return figure('net',drawing('Cắt bỏ bốn góc hình vuông, gấp dọc nét đứt quanh phần đáy.',`<rect x="69" y="26" width="172" height="172"/><rect x="103" y="60" width="104" height="104" fill="white" stroke-dasharray="5 4"/>`+[69,207].flatMap(x=>[26,164].map(y=>`<rect x="${x}" y="${y}" width="34" height="34" fill="#f8d38d"/>`+path(`M${x} ${y}l34 34m-34 0 34-34`))).join('')+label(155,17,edge+' cm')+label(155,118,'Đáy')+label(51,48,'x'),208),'Bỏ bốn ô vàng cạnh x. Gấp bốn dải xanh lên theo nét đứt. Hình minh họa không theo tỉ lệ.');
}
function seats(){
 return figure('seats',drawing('Ghế số 1 nằm giữa ghế số 4 và ghế số 2.',`<circle cx="155" cy="82" r="45"/>`+[[155,18],[220,82],[155,147],[90,82]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="15" fill="white"/>`+label(x,y+5,i+1)).join(''),165),'Đi quanh bàn theo thứ tự 1, 2, 3, 4 rồi trở về 1. Ghế 4 cũng kề ghế 1.');
}
function joinedRows(h,w){return grid(h,w,()=>false,`Có ${h} hàng. Mỗi hàng có ${w} ô.`);}
function picking(n,what,cap){
 const choices=range(cap).map(i=>i+1).join(', ');
 return splitRows([['Ban đầu',`${n} ${what}`],['An lấy',choices+' viên'],['Bình lấy',choices+' viên'],['Đến lượt An','…']],`Mỗi lượt chỉ chọn một số trên hàng của mình, miễn là còn đủ ${what}. Ai lấy viên cuối thì thắng.`);
}
function domino(worked){
 const cells=range(16).map(i=>{
  const x=67+44*(i%4), y=5+44*Math.floor(i/4);
  if(i===0||i===15)return path(`M${x+13} ${y+13}l18 18m-18 0 18-18`);
  return `<rect x="${x}" y="${y}" width="44" height="44" fill="${(i%4+Math.floor(i/4))%2?'#87bfad':'white'}"/>`;
 });
 const pairs=[[1,0],[0,1],[2,1],[0,2],[2,2],[0,3]];
 const tiles=worked?pairs.map(([c,r],i)=>`<rect x="${71+44*c}" y="${9+44*r}" width="80" height="36" rx="8" fill="#ffda874d" stroke="#8c3e0a" stroke-width="3"/>`+label(93+44*c,32+44*r,i+1)).join(''):'';
 const desc=worked?'Mỗi khung nâu là một quân. Xếp ngang 1 quân ở hàng trên cùng, 2 quân ở mỗi hàng giữa và 1 quân ở hàng cuối.':'Dấu × là chỗ đã bỏ. Em thử đặt một quân lên hai ô chung cạnh. Hai ô ấy có màu gì?';
 return figure('domino',drawing('Bàn cờ 4 hàng, 4 cột đã bỏ hai góc trên trái và dưới phải. '+desc,cells.join('')+tiles,186),desc);
}
function corner(length){
 const left=155-length*7,top=34,x=155+length*7-42;
 const body=`<path d="M${left} 34H${x}v28h42v84H${left}Z"/><rect x="${x}" y="${top}" width="42" height="28" fill="#ffe1a4" stroke-dasharray="4 3"/>`;
 return figure('garden',drawing('Phần đất trồng hoa ở góc trên bên phải, dài 3 m và rộng 2 m.',body+label(155,24,length+' m')+label(left-21,94,'8 m')+label(x+21,53,'3 m')+label(x+63,53,'2 m'),155),'Phần màu vàng là vườn hoa. Em đi một vòng quanh phần xanh, cả chỗ đường viền rẽ vào trong.');
}
function arrangements(n){
 const layout=(rows,d,y)=>range(n).map(i=>`<rect stroke-width="1.2" x="${155+(i%(n/rows)-n/(rows*2))*d}" y="${y+Math.floor(i/(n/rows))*d}" width="${d}" height="${d}"/>`).join('');
 return figure('rows',drawing(`${n} ô ở hàng trên được xếp lại thành 4 hàng bằng nhau ở dưới.`,layout(1,288/n,5)+layout(4,29,49),172),'Mỗi ô vuông đều có cạnh dài 1 cm. Hình trên được thu nhỏ để em nhìn thấy cả hàng.');
}
function kings(n){
 const cells=range(n*n).map(i=>{
  const c=i%n,r=Math.floor(i/n);
  return `<rect x="${155+46*(c-n/2)}" y="${4+46*r}" width="46" height="46" fill="${c<2&&r<2?'#ffdfa8':'white'}"/>`;
 });
 return figure('kings',drawing('Ví dụ đặt vua trắng ở góc trên bên trái. Ba ô sát vua cũng được tô màu.',cells.join('')+label(178-23*n,32,'Vua'),8+46*n),'Thử đặt vua trắng ở góc. Vua đen không được đứng trong vùng vàng. Hãy thử chuyển vua trắng sang ô khác.');
}
function box(open,diagonal){
 const inside=path('M49 77l63-45h149v94l-63 45H49ZM198 171V77H49M198 77l63-45');
 const back=`<path d="M112 32v94H261M49 171l63-45" fill="none" stroke-dasharray="5 4"/>`;
 const section=diagonal?'<path d="M49 171L261 32" fill="none" stroke="#ad4513" stroke-width="3"/>':'';
 const note=diagonal?'Đoạn màu nâu nối hai đỉnh đối diện trong không gian. Thử tìm đường chéo của đáy trước.':open?'Mặt trên để trống. Đếm riêng đáy và từng mặt bên.':'Đáy là hình chữ nhật. Chiều cao đo từ đáy lên mặt trên.';
 return figure('box',drawing('Hình hộp chữ nhật. '+note,inside+back+section+label(123,195,'Dài')+label(253,163,'Rộng')+label(27,132,'Cao')+(open?label(155,59,'Hở') : ''),202),note);
}
function trains(){
 const train=(x,y)=>`<rect x="${x}" y="${y}" width="78" height="21" rx="4" fill="#efd07a"/>`+path(`M${x+26} ${y}v21m26 0v-21`);
 return figure('bridge',drawing('Lúc bắt đầu, đầu tàu ở đầu cầu. Lúc kết thúc, đuôi tàu ở cuối cầu.',label(153,16,'Cầu')+path('M92 22v90M218 22v90M92 57H218M92 104H218')+train(14,34)+train(218,81)+label(262,49,'Lúc đầu')+label(44,97,'Lúc cuối'),119),'Đọc hình trên rồi đến hình dưới. Tàu chạy sang phải. Hai vạch đứng đánh dấu hai đầu cầu.');
}
function pointLine(a,b,middle,caption){
 return figure('points',drawing(caption,path('M15 47H295l-9-7M295 47l-9 7')+[[47,a],[155,middle],[263,b]].map(([x,txt])=>txt?`<circle cx="${x}" cy="47" r="4" fill="#285645"/>${label(x,30,txt)}`:'').join(''),65),caption);
}
function dice(){
 return figure('dice',drawing('Ô giao giữa hàng và cột ghi một cặp kết quả.',range(6).map(i=>label(93+30*i,21,i+1)+label(60,48+i*30,i+1)+range(6).map(j=>`<rect x="${78+j*30}" y="${28+i*30}" width="30" height="30" fill="white" stroke-width="1"/>`).join('')).join(''),216),'Chọn một hàng cho xúc xắc thứ nhất và một cột cho xúc xắc thứ hai. Em đánh dấu những ô thỏa đề.');
}
function triangle(a,b){
 return figure('triangle',drawing('Hai cạnh ghi số gặp nhau ở góc vuông.',`<path d="M76 22V137H245Z"/>`+path('M76 117h20v20')+label(48,85,a)+label(159,158,b)+label(178,72,'?'),164),'Ô vuông nhỏ đánh dấu góc vuông. Cạnh đối diện góc đó là cạnh huyền. Hình vẽ không theo tỉ lệ.');
}
function blocks(w,h){
 const faces=[];
 const u=240/(w+.55*h), left=35, top=12+.36*h*u;
 for(let i=0;i<w;i++){
  const x=left+i*u;
  faces.push(`<rect x="${x}" y="${top}" width="${u}" height="${u}"/>`);
  for(let j=0;j<h;j++){
   const X=x+j*.55*u,Y=top-j*.36*u;
   faces.push(`<path fill="#f7db8a" d="M${X} ${Y}h${u}l${.55*u} ${-.36*u}h${-u}Z"/>`);
   if(i===w-1)faces.push(`<path fill="#95cbbb" d="M${X+u} ${Y}v${u}l${.55*u} ${-.36*u}v${-u}Z"/>`);
  }
 }
 return figure('blocks',drawing(`${h} hàng, ${w} khối mỗi hàng, cao một tầng.`,faces.join(''),top+u+9),'Mỗi ô vàng là mặt trên của một khối. Các mặt áp vào nhau bị khuất bên trong.');
}
function oddTable(){
 const columns=Array.from('ABCD',(c,i)=>label(93+i*53,19,c)).join('');
 const rows=range(3).map(r=>{
  const y=27+48*r;
  const cells=range(4).map(c=>{
   const n=1+2*(4*r+(r%2?3-c:c));
   return `<rect x="${67+c*53}" y="${y}" width="53" height="48" fill="${r%2?'#fff2cd':'#e4f5eb'}"/>`+label(93+c*53,y+23,n);
  }).join('');
  const arrow=r%2?'M254 0H86l7 -5M86 0l7 5':'M86 0H254l-7 -5M254 0l-7 5';
  return cells+label(32,y+27,'Hàng '+(r+1))+`<g transform="translate(0 ${y+35})">${path(arrow)}</g>`;
 }).join('');
 return figure('zigzag',drawing('Từ cột A sang D, hàng 1 có 1, 3, 5, 7. Hàng 2 có 15, 13, 11, 9. Hàng 3 có 17, 19, 21, 23.',columns+rows,180),
  'Theo chiều mũi tên, sau 7 em viết 9 ngay bên dưới. Sau 15 em viết 17 ngay bên dưới rồi lại đi sang phải.');
}
function notebookPrices(first,cost,second,worked,unit,tender=0){
 const price=cost/first;
 const row=(n,y,name,total)=>label(36,y+17,name)+range(n).map(i=>{
  const x=72+i*18;
  return `<rect x="${x}" y="${y}" width="14" height="22" rx="2" fill="#e3f2eb"/>`+path(`M${x+3} ${y+2}v18M${x+6} ${y+6}h6`);
 }).join('')+label(155,y+45,`${n} quyển hết ${total} ${unit}`);
 const change=tender?label(155,141,`Minh đưa ${tender} đồng`):'';
 const alt=`Lan mua ${first} quyển hết ${cost} ${unit}. Minh mua ${second} quyển.`;
 return figure('notebooks',drawing(alt,row(first,7,'Lan',cost)+row(second,69,'Minh',worked?price*second:'?')+change,tender?153:126),
  worked?`Mỗi quyển đều có giá ${cost} : ${first} = ${price} ${unit}.`:'Mỗi hình là một quyển vở. Giá mỗi quyển ở hai hàng đều như nhau.');
}
// Each preview shows only what the reader has at the start. The worked
// diagram is rendered inside the answer panel after submission.
function packObjects(total,capacity,bus,worked,division=false){
 const full=Math.floor(total/capacity),rem=total%capacity;
 const clusters=worked?Math.ceil(total/capacity):0;
 const dot=(x,y,filled)=>`<circle cx="${x}" cy="${y}" r="5" fill="${filled?'#1b6250':'#fff'}" stroke="${filled?'none':'#6b8c80'}"/>`;
 const space=capacity*14+16,perRow=Math.floor(302/space);
 const unit=bus?'hành khách':division?'chấm':'viên bi',container=bus?'xe':division?'nhóm':'túi';
 const group=(x,y,count)=>`<g transform="translate(${x} ${y})"><rect width="${space-6}" height="26" rx="7" fill="#fff1ce"/>`+
   range(capacity).map(i=>dot(12+i*14,13,i<count)).join('')+(bus?path(`M9 27v4h7v-4M${space-22} 27v4h7v-4`):'')+'</g>';
 if(!worked){
  const rows=Math.ceil(total/15),y=rows*17+47;
  const dots=range(total).map(i=>dot(155-9*(Math.min(15,total)-1)+18*(i%15),37+Math.floor(i/15)*17,true)).join('');
  const desc=bus?`Một xe chở tối đa ${capacity} khách`:division?`Một nhóm có ${capacity} chấm`:`Mỗi túi đầy có ${capacity} viên`;
  return figure(division?'division':'packing',drawing(`${total} ${unit}. ${desc}.`,label(155,18,`${total} ${unit}`)+dots+label(155,y+4,desc)+group((316-space)/2,y+15,0),y+54),
   division?'Em khoanh các chấm xanh thành từng nhóm theo mẫu bên dưới. Chấm nào còn lẻ thì để riêng.':bus?'Mỗi chấm xanh là một hành khách. Mỗi vòng tròn trống là một chỗ ngồi trên xe mẫu.':'Mỗi chấm xanh là một viên bi. Hàng vòng tròn trống cho thấy sức chứa của một túi.');
 }
 const illustrated=range(clusters).map(i=>{
  const x=5+i%perRow*space,y=6+Math.floor(i/perRow)*40;
  return !bus&&i===full?range(rem).map(j=>dot(x+12+j*14,y+13,true)).join(''):group(x,y,Math.min(total-i*capacity,capacity));
 }).join('');
 const text=bus&&rem?`${full} xe đầy chỗ. Còn ${rem} người nên cần thêm một xe, dù xe này chưa đầy.`:
  `${full} ${container} đầy. ${rem?`Còn ${rem} ${unit} chưa đủ một ${container}.`:`Vừa hết ${total} ${unit}.`}`;
 return figure(division?'division':'packing',drawing(text,illustrated,Math.ceil(clusters/perRow)*40+6),text);
}
function ladder(length,foot,worked){
 const height=worked?`${Math.sqrt(length*length-foot*foot)} m`:'? m';
 const rails=`<g transform="translate(84 22) rotate(53.130102)"><rect x="0" y="-7" width="180" height="14" rx="3" fill="#ffedbf"/>`+range(9).map(i=>path(`M${18+i*18} -7v14`)).join('')+'</g>';
 return figure('ladder',drawing(`Thang dài ${length} m. Chân thang cách tường ${foot} m. Tường và mặt đất tạo góc vuông.`,
  path('M84 7V166H257M85 151h14v15')+rails+label(44,86,'Tường')+label(44,108,height)+label(181,78,length+' m')+label(138,189,foot+' m')+label(239,189,'Mặt đất'),201),
  'Đầu trên chạm tường, chân thang chạm đất. Cạnh nằm nghiêng là chiếc thang. Ô vuông nhỏ đánh dấu góc giữa tường và mặt đất.');
}
function chord(radius,distance,worked){
 const span=worked?Math.sqrt(radius**2-distance**2):'?';
 return figure('chord',drawing(`Tâm O, bán kính OA dài ${radius} cm. H nằm trên dây AB. OH dài ${distance} cm và vuông góc với AB.`,
  '<circle cx="155" cy="112" r="100" fill="#eff8f2"/>'+path('M75 52H235M75 52L155 112M155 52V112M155 64h12V52')+
  '<circle cx="155" cy="112" r="3"/>'+label(60,49,'A')+label(250,49,'B')+label(155,43,'H')+label(155,132,'O')+
  label(101,110,`${radius} cm`)+label(197,84,`${distance} cm`)+label(155,173,worked?`AH = HB = ${span} cm`:'AB = ? cm'),222),
  'Đường nối hai điểm A và B là dây cung. Đoạn OH cho biết khoảng cách từ tâm O đến dây AB.');
}
function sequenceGaps(first,n,last,worked){
 const delta=(last-first)/(n-1),step=272/(n-1);
 const marks=range(n).map(i=>{
  const x=19+i*step,term=worked||i===0||i===n-1?first+i*delta:'?';
  return label(x,22,i+1)+`<circle cx="${x}" cy="44" r="4" fill="#185740"/>`+label(x,70,term);
 }).join('');
 return figure('sequence',drawing(`Số hạng đầu là ${first}. Vị trí thứ ${n} có giá trị ${last}.`,path('M19 44H291')+marks,82),
  worked?`Từ vị trí 1 đến vị trí ${n} có ${n-1} khoảng. Mỗi bước tăng thêm ${delta}.`:'Hàng trên ghi vị trí. Hàng dưới ghi giá trị. Em đi từ chấm đầu đến chấm cuối, mỗi lần sang chấm kế tiếp là một bước.');
}
function factories(a,b,worked){
 const result=worked?label(78,147,`${6*a} lỗi / 600`)+label(232,147,`${4*b} lỗi / 400`):'';
 return figure('factories',drawing(`A làm 60% tổng số sản phẩm, trong đó ${a}% lỗi. B làm 40% tổng số sản phẩm, trong đó ${b}% lỗi.`,
  label(155,20,worked?'Giả sử có 1 000 sản phẩm':'Toàn bộ sản phẩm')+path('M155 26v11H78v12M155 37h77v12')+
  [a,b].map((rate,i)=>`<rect x="${9+154*i}" y="49" width="138" height="72" rx="9" fill="${i?'#fff1cd':'#dcf0e7'}"/>`+
   label(78+154*i,70,i?'Xưởng B':'Xưởng A')+label(78+154*i,91,i?'Làm 40%':'Làm 60%')+label(78+154*i,112,`${rate}% bị lỗi`)).join('')+result,worked?158:131),
  'Tỉ lệ làm ra sản phẩm tính trên cả hai xưởng. Tỉ lệ bị lỗi của mỗi xưởng chỉ tính trên những sản phẩm do chính xưởng đó làm.');
}
function insertZero(factor,worked){
 const match=worked?range(90).map(i=>10+i).find(n=>100*Math.floor(n/10)+n%10===factor*n):null;
 const tens=worked?Math.floor(match/10):'a',units=worked?match%10:'b';
 const card=(x,y,v,fill)=>`<rect x="${x}" y="${y}" width="33" height="38" rx="6" fill="${fill}"/>`+label(x+16.5,y+25,v);
 const digits=(x,y,zero)=>card(x,y,tens,'#d9eeff')+card(x+(zero?90:45),y,units,'#fce4ef')+(zero?card(x+45,y,0,'#ffedb4'):'');
 return figure('insert-zero',drawing(worked?`Số ban đầu ${match}. Số mới ${factor*match}.`:`Hai chữ số theo thứ tự a, b. Số mới có thứ tự a, 0, b.`,
  label(58,35,'Lúc đầu')+digits(165,11,false)+path('M139 54v21l-5-7M139 75l5-7')+label(58,72,`Gấp ${factor} lần`)+label(58,110,'Sau khi chèn')+digits(142.5,86,true),132),
  worked?`Kiểm tra lại bằng phép nhân. ${match} × ${factor} = ${factor*match}.`:'Hai ô cùng màu giữ cùng một chữ số. Chỉ ô vàng ghi số 0 là ô mới. Chữ số hàng đơn vị vẫn ở bên phải.');
}
function ringArea(outer,inner){
 const small=82*inner/outer;
 return figure('annulus',drawing(`Hai đường tròn cùng tâm có bán kính ${outer} cm và ${inner} cm. Phần giữa hai đường tròn được tô màu.`,
 `<circle cx="155" cy="97" r="82" fill="#f7cb70"/><circle cx="155" cy="97" r="${small}" fill="white"/>`+
 path(`M73 97H155V${97-small}`)+'<circle cx="155" cy="97" r="3"/>'+label(110,89,`${outer} cm`)+label(181,80,`${inner} cm`)+label(166,117,'O'),192),
 'Phần trắng ở giữa đã bị cắt bỏ. Phần màu vàng là phần bìa còn lại. Cả hai bán kính đều bắt đầu từ tâm O.');
}
function sharedBase(h,k){
 const base=24+h*12;
 return figure('base-heights',drawing(`Hai tam giác nằm ở hai phía của đáy chung AB, có chiều cao ${h} cm và ${k} cm.`,
 `<path d="M47 ${base}L106 24L263 ${base}Z" fill="#fce1a7"/><path d="M47 ${base}L193 ${base+12*k}L263 ${base}Z" fill="#cee6ff"/>`+
 path(`M106 24V${base}M106 ${base-9}h9v9M193 ${base}v${12*k}M184 ${base}v9h9`)+
 label(27,base+5,'A')+label(281,base+5,'B')+label(140,base-11,`${h} cm`)+label(156,base+24,`${k} cm`),base+12*k+14),
 'Cạnh AB thuộc cả hai tam giác. Hai đoạn vuông góc với AB cho biết hai chiều cao. Hình chỉ minh họa, em dùng số đo trong đề.');
}
function treeRatio(total,a,b,worked){
 const parts=(n,y,who)=>label(35,y+21,who)+range(n).map(i=>`<rect x="${73+43*i}" y="${y}" width="43" height="32" fill="${y===36?'#d9eddf':'#ffe6aa'}"/>`+label(94+43*i,y+22,worked?total/(a+b):'?')).join('');
 return figure('trees',drawing(`Lớp A có ${a} phần, lớp B có ${b} phần bằng nhau. Tổng cộng ${total} cây.`,label(155,21,`Cả hai lớp trồng ${total} cây`)+parts(a,36,'Lớp A')+parts(b,81,'Lớp B'),126),
  worked?`Mỗi phần ứng với ${total} : (${a} + ${b}) = ${total/(a+b)} cây.`:'Các ô đều ứng với cùng một số cây. Cả hai hàng gộp lại mới là tổng số cây trong đề.');
}
function englishCases(s,worked){
 if(s.startsWith('A flag has a top stripe and a bottom stripe.')){
  const flag=`<rect x="82" y="8" width="146" height="44" fill="#fff"/><rect x="82" y="52" width="146" height="44" fill="#fff"/>`+label(155,35,'Top')+label(155,79,'Bottom');
  return figure('flag',drawing('A flag with two stripes, top and bottom. Choose red, blue or green.',flag+
   ['red','blue','green'].map((v,i)=>`<circle cx="${41+i*92}" cy="119" r="9" fill="${['#bd3543','#1863b3','#198356'][i]}" stroke="none"/>`+label(73+i*92,124,v)).join(''),137),
   worked?'Nếu sọc trên màu đỏ, sọc dưới có thể màu xanh dương hoặc xanh lá. Đổi màu sọc trên rồi thử tiếp.':'Chọn màu cho sọc trên và sọc dưới. Hai sọc cần có màu khác nhau.');
 }
 if(s.startsWith('There are three boxes numbered 1, 2 and 3.'))return figure('boxes',drawing('Box 1, Box 2, Box 3. One coin, one key, one ring.',
  ['ring','key','coin'].map((v,i)=>`<rect x="${11+100*i}" y="34" width="88" height="54" rx="6" fill="#ffedc9"/>`+label(55+i*100,22,'Box '+(i+1))+label(55+i*100,67,worked?v:'?')).join(''),99),
  worked?'Box 2 chỉ có thể chứa chìa khóa. Đồng xu nằm ở Box 3, nên chiếc nhẫn ở Box 1.':'Có ba vật là một đồng xu, một chìa khóa và một chiếc nhẫn. Mỗi hộp chứa đúng một vật.');
 if(s.startsWith('Roll a red die and a blue die.'))return dice();
 if(s.startsWith('Flip a gold coin and a silver coin.'))return splitRows([['Gold','Heads / Tails'],['Silver','Heads / Tails']], 'Ghi mặt của đồng vàng trước rồi ghi mặt của đồng bạc. Mỗi lần tung cho một cặp kết quả.');
 if(s.startsWith('An, Bình and Chi each sit on a different chair'))return figure('chairs',drawing('Five chairs in one row. An, Bình and Chi each need a seat.',range(5).map(i=>{
  const x=15+i*58;
  return `<rect x="${x}" y="14" width="44" height="36" rx="7" fill="${worked&&i%2===0?'#ffd17c':'white'}"/>`+path(`M${x+4} 51v14M${x+40} 51v14`)+label(x+22,39,i+1);
 }).join(''),75),worked?'Chỉ có thể dùng ghế 1, 3 và 5. Đổi người ngồi trên các ghế đó sẽ tạo ra cách ngồi khác.':'Có năm ghế liên tiếp. Hai bạn ngồi cạnh nhau nếu số ghế của họ hơn kém nhau 1.');
 return '';
}
// Use anchored wording for families reused by the curriculum, quick quizzes
// and generated papers. Interpolate only bounded numbers and static labels.
export function questionPicture(q,worked=false){
 if(!q)return '';
 if(q.listeningOnly||q.listen){
  if(worked&&q.id==='EN06T06-R1')return lessonPicture('EN06T06',2);
  return '';
 }
 if(/^A robot starts at A1 and can only move RIGHT or UP, one square at a time/.test(q.prompt))return paths(false,worked);
 if(/^Start at \(0,0\). Move one square RIGHT or UP at a time/.test(q.prompt))return paths(true,worked);
 if(q.prompt?.startsWith('Sign: “BUSES EVERY 15 MINUTES FROM 7:00.” Minh arrives at 7:20.'))return flow(['7:00','7:15',worked?'7:30':'?'],'Mỗi mũi tên ứng với 15 phút chờ. Minh tới sau chuyến 7:15.');
 if(q.englishCourse)return englishCases(q.prompt||'',worked);
 if(q.image)return '';
 if(q.reasoning)return logic(q.id,worked);
 const s=q.prompt||'';
 let m;
 if((m=s.match(/^Tính (\d{1,2}) : ([2-9])\. Viết thương vào ô đầu và số dư vào ô sau\./u)))return packObjects(+m[1],+m[2],false,worked,true);
 if((m=s.match(/^Em có ba thẻ ghi số (\d{1,2}), (\d{1,2}) và (\d{1,2})\. Đặt mỗi thẻ vào một ô trong phép tính □ \+ □ × □\./u))){
  const cards=m.slice(1).map(Number);
  const tiles=cards.map((n,i)=>`<rect x="${44+86*i}" y="5" width="48" height="48" rx="7" fill="#ffedbf"/>`+label(68+86*i,34,n)+`<rect x="${44+86*i}" y="77" width="48" height="42" rx="6" fill="white" stroke-dasharray="5 3"/>`+label(68+86*i,104,worked?n:'?')).join('');
  return figure('three-cards',drawing(`Ba thẻ ${cards.join(', ')}. Hàng dưới có ba ô, dấu cộng rồi dấu nhân.`,tiles+label(111,105,'+')+label(197,105,'×'),128),worked?'Đây là một cách đặt ba thẻ. Em thử đổi thẻ đứng trước dấu cộng rồi so sánh kết quả.':'Mỗi thẻ đặt vào đúng một ô. Em có thể thử nhiều cách xếp khác nhau trên giấy.');
 }
 if((m=s.match(/^Có (\d{1,2}) hành khách\. Mỗi xe chở được nhiều nhất ([2-9]) hành khách\./u)))return packObjects(+m[1],+m[2],true,worked);
 if((m=s.match(/^Có (\d{1,2}) viên bi\. Mỗi túi đầy đựng đúng ([2-9]) viên\./u)))return packObjects(+m[1],+m[2],false,worked);
 if((m=s.match(/^Hộp có (\d{1,2}) viên bi đỏ và (\d{1,2}) viên bi xanh\. Các viên bi chỉ khác nhau về màu\./u))&&Math.max(+m[1],+m[2])<=16){
  const reduced=worked&&s.includes('giữ viên đó ở ngoài hộp');
  return colourGroups([+m[1]-Number(reduced),+m[2]],['Đỏ','Xanh'],reduced?'Nếu lần đầu rút được bi đỏ, đây là số bi còn trong hộp trước lần rút thứ hai.':'Mỗi chấm biểu diễn một viên bi trong hộp trước khi rút.');
 }
 if((m=s.match(/^Một chiếc thang dài (\d+) m tựa vào tường\. Chân thang cách tường (\d+) m\./u))&&+m[1]*3===+m[2]*5)return ladder(+m[1],+m[2],worked);
 if((m=s.match(/^Đường tròn tâm O có bán kính (\d+) cm\. Dây AB cách tâm O một đoạn (\d+) cm\./u))&&+m[1]*3===+m[2]*5)return chord(+m[1],+m[2],worked);
 if((m=s.match(/^Một cấp số cộng có số hạng đầu là (\d+)\. Số hạng thứ (\d+) bằng (\d+)\./u))&&+m[2]>=3&&+m[2]<=12)return sequenceGaps(+m[1],+m[2],+m[3],worked);
 if(s.startsWith('Xưởng A làm 60% số sản phẩm, xưởng B làm 40%.')){
  const rates=[...s.matchAll(/(\d+)%/g)].map(m=>+m[1]);
  if(rates.length===4)return factories(rates[2],rates[3],worked);
 }
 if((m=s.match(/^Mỗi quyển vở có cùng một giá\. Lan mua ([2-9]|10) quyển hết (\d{2,5}) (nghìn đồng|đồng)\. Minh mua ([5-9]|1[0-3]) quyển\./u)))return notebookPrices(+m[1],+m[2],+m[4],worked,m[3]);
 if((m=s.match(/^Các quyển vở đều có cùng giá\. Lan mua 4 quyển hết (\d+) đồng\. Minh mua 7 quyển và đưa cho người bán (\d+) đồng\./u)))return notebookPrices(4,+m[1],7,worked,'đồng',+m[2]);
 if((m=s.match(/^Một tấm bìa hình tròn có bán kính (\d+) cm\. Người ta cắt bỏ một hình tròn nhỏ hơn, cùng tâm và có bán kính (\d+) cm\./u))&&+m[2]>0&&+m[2]<+m[1])return ringArea(+m[1],+m[2]);
 if((m=s.match(/^Hai tam giác có chung đáy AB\. Chiều cao ứng với AB của tam giác thứ nhất là ([3-5]) cm, của tam giác thứ hai là ([5-7]) cm/u)))return sharedBase(+m[1],+m[2]);
 if((m=s.match(/^Hai lớp A và B trồng tất cả (\d+) cây\..*có tỉ số ([1-5]) : ([1-5])\./u)))return treeRatio(+m[1],+m[2],+m[3],worked);
 if((m=s.match(/^An ném bóng vào rổ (\d+) lần\. Có (\d+) lần bóng lọt vào rổ\./u))&&+m[1]<=16&&+m[2]<=+m[1])return grid(1,+m[1],(_,i)=>i<+m[2],`Mỗi ô là một lần ném. ${m[2]} ô tô màu là những lần bóng vào rổ. Hình chỉ gom theo kết quả, không cho biết thứ tự ném.`);
 if(q.mathBankExam&&(m=s.match(/viết thêm chữ số 0 vào giữa hai chữ số.*gấp ([679]) lần/u)))return insertZero(+m[1],worked);
 if(q.mathBankExam){
  if((m=s.match(/^Cô có (\d+) quyển vở và (\d+) chiếc bút\. Cô muốn chia hết/u)))return splitRows([['Vở',`${m[1]} quyển`],['Bút',`${m[2]} chiếc`],['Số phần','?']],'Cùng một số phần thưởng cho cả hai hàng. Chia xong phải hết cả vở lẫn bút.');
  if((m=s.match(/^Một nhóm (\d+) người thợ làm xong một công việc trong (\d+) ngày\..*ngay từ đầu có (\d+) người/u)))return splitRows([[`${m[1]} người`,`${m[2]} ngày`],[`${m[3]} người`,'? ngày']],'Hai hàng là hai cách làm cùng một công việc. Cả hai nhóm đều bắt đầu từ lúc chưa làm gì.');
  if((m=s.match(/^Hộp có (10|[5-9]) viên bi đỏ, (10|[5-9]) viên bi xanh và (10|[5-9]) viên bi vàng\.[\s\S]*em cũng có ([3-5]) viên cùng màu\?$/u)))return marbleBox(m.slice(1,4).map(Number),+m[4],worked);
  if((m=s.match(/^Túi có 10 viên bi đỏ, 10 viên bi xanh, 10 viên bi vàng và 10 viên bi trắng\.[\s\S]*chắc chắn có ([3-5]) viên cùng màu,/u)))return marbleBox([10,10,10,10],+m[1],worked);
 }
 if((m=s.match(/^Có (\d{1,2}) chấm xanh và (\d{1,2}) chấm vàng\./))&& +m[1]+ +m[2]<=12){
  return splitRows([['Xanh','🔵 '.repeat(+m[1])],['Vàng','🟡 '.repeat(+m[2])]],'Mỗi chấm được đếm một lần.');
 }
 if((m=s.match(/^Có (\d{1,2}) chấm tròn\. An che đi (\d{1,2}) chấm/))&&+m[1]<=12)return splitRows([['Lúc đầu','● '.repeat(+m[1])],['Che đi',`${+m[2]} chấm`]],'Em lấy tay che số chấm như đề bài rồi nhìn phần còn lại.');
 if((m=s.match(/^Chia (\d{1,2}) chấm vào hai ô/))&&+m[1]<=12)return splitRows([['Cần chia','● '.repeat(+m[1])],['Ô trái','? chấm'],['Ô phải','? chấm']],'Em thử chia sao cho cả hai ô đều có chấm.');
 if((m=s.match(/^Xếp (\d{1,2}) ô vuông cạnh 1 đơn vị sát nhau thành một hàng/))&&+m[1]<=14)return joined(+m[1],'Lần ngón tay quanh đường bao của cả hàng.');
 if(s.startsWith('Một tam giác có bao nhiêu cạnh'))return figure('triangle',drawing('Một hình tam giác','<path d="M50 102 148 13 260 102Z"/>'),'Em đặt ngón tay ở một góc rồi đi dọc mép hình cho đến khi về chỗ cũ.');
 if((m=s.match(/^Có ([1-9]|10) hình vuông rời nhau\./)))return figure('squares',drawing(`${m[1]} hình vuông không chạm nhau.`,range(+m[1]).map(i=>`<rect x="${10+290*i/m[1]}" y="12" width="${Math.min(74,244/m[1])}" height="${Math.min(74,244/m[1])}"/>`).join(''),98),'Đếm các cạnh của từng hình riêng.');
 if((m=s.match(/^An bắt đầu đọc sách lúc (\d+) giờ\. An đọc (\d+) phút rồi vẽ tranh thêm (\d+) phút/)))return flow([`${m[1]} giờ`,`Đọc ${m[2]} phút`,`Vẽ ${m[3]} phút`],'Em cần tìm tổng thời gian của hai việc.');
 if((m=s.match(/^Lan có một số nhãn vở\. Lần đầu Lan cho em một nửa số nhãn\. Lần sau Lan cho em thêm (\d+) nhãn\. Sau cả hai lần, Lan còn (\d+) nhãn/)))return flow(['? nhãn','Cho một nửa',`Cho ${m[1]} nhãn`,`Còn ${m[2]} nhãn`],'Đi ngược từ ô cuối. Trước lần cho thứ hai, Lan còn đúng một nửa số nhãn ban đầu.');
 if((m=s.match(/^Buổi sáng cửa hàng bán 1\/([345]) số gạo ban đầu\. Buổi chiều cửa hàng bán thêm (\d+) kg\. Cuối ngày còn (\d+) kg/)))return grid(1,+m[1],(r,c)=>c===0,`Chia số gạo ban đầu thành ${m[1]} phần bằng nhau. Phần vàng đã bán lúc sáng. Các phần trắng gồm ${m[2]} kg bán lúc chiều và ${m[3]} kg còn lại.`);
 if((m=s.match(/^Một xe máy đi từ A với vận tốc (\d+) km\/h\. Sau (\d+) phút, một ô tô xuất phát từ A/)))return splitRows([['Lượt đi',`Xe máy rời A trước ${m[2]} phút. Hai xe gặp ở C.`],['Xe máy','C → A'],['Ô tô','C → D → C → A']],'Hai hàng cuối bắt đầu cùng lúc ở C và kết thúc cùng lúc ở A. Ô tô đi qua đoạn CD hai lần.');
 if(s.startsWith('Một tháp gạch xếp '))return steps(4,'Bốn hàng trên cùng của tháp. Mỗi ô là một viên gạch. Hãy thêm từng hàng theo quy luật này.');
 if((m=s.match(/^Một khối có (\d+) bạn thích Toán, (\d+) bạn thích Tiếng Anh, trong đó có (\d+) bạn thích cả hai môn/)))return figure('sets',drawing('Hai vòng tròn giao nhau. Mỗi bạn ở phần chung được tính vào cả hai nhóm.',`<circle cx="116" cy="111" r="80" fill-opacity=".6"/><circle cx="194" cy="111" r="80" fill-opacity=".6"/>`+label(84,22,'Toán ('+m[1]+')')+label(155,103,'Cả hai')+label(155,124,m[3])+label(227,22,'Anh ('+m[2]+')'),198),`Cả vòng bên trái có ${m[1]} bạn, cả vòng bên phải có ${m[2]} bạn. ${m[3]} bạn ở giữa thuộc cả hai vòng.`);
 if(/^TDN23-B3[AB]$/.test(q.id)||s.startsWith('Lan viết các số lẻ từ 1 vào bảng, mỗi hàng 4 số.'))return oddTable();
 if(s.startsWith('Một người đi bộ từ A lên đỉnh dốc B, xuống dốc đến C rồi đi trên đường bằng đến D.'))return figure('hill',drawing('Hai dốc AB và BC dài bằng nhau. Đoạn CD nằm ngang.',path('M18 98L100 25 182 98H293')+label(18,119,'A')+label(100,18,'B')+label(182,119,'C')+label(293,119,'D')+label(35,47,'4 km/h')+label(171,47,'6 km/h')+label(239,84,'5 km/h'),127),'Đọc từ A đến D. Các số ghi trên hình là vận tốc. Em cần tìm độ dài cả ba đoạn cộng lại.');
 if((m=s.match(/^Trên bàn cờ ô vuông ([34]) × \1, hai quân vua/)))return kings(+m[1]);
 if((m=s.match(/^Mỗi ngôi sao trong bảng thay cho (\d+) quyển sách\. Có (\d{1,2}) ngôi sao/))&&+m[2]<=18)return splitRows([['Bảng','★ '.repeat(+m[2])],['Mỗi ★',m[1]+' quyển sách']],'Em đếm sao trước rồi tìm số sách.');
 if((m=s.match(/^Nhóm A có (\d+) đồ vật, nhóm B có (\d+) đồ vật, nhóm C có (\d+) đồ vật|^Bảng ghi số vật của ba nhóm A, B, C lần lượt là (\d+), (\d+) và (\d+)/))){const counts=m.slice(1).filter(Boolean);return splitRows(counts.map((v,i)=>['Nhóm '+'ABC'[i],v+' đồ vật']),'Mỗi hàng cho biết số đồ vật của một nhóm.');}
 if((m=s.match(/^Ba nhóm có tổng (\d+) vật, trong đó nhóm 1 có (\d+) vật, nhóm 2 có (\d+) vật/)))return splitRows([['Nhóm 1',m[2]],['Nhóm 2',m[3]],['Nhóm 3','?']],'Cả ba nhóm có '+m[1]+' đồ vật.');
 if((m=s.match(/^Một mảnh đất hình chữ nhật dài (1[2-5]) m, rộng 8 m\. Ở góc trên bên phải,/)))return corner(+m[1]);
 if((m=s.match(/^Em có (\d{2}) ô vuông cạnh 1 cm\. Lần đầu, em xếp tất cả thành một hàng/))&&+m[1]%4===0&&+m[1]>=12&&+m[1]<=36)return arrangements(+m[1]);
 if((m=s.match(/^Chia một dải giấy thành (\d{1,2}) phần bằng nhau rồi tô màu (\d{1,2}) phần/))&&+m[1]<=32&&+m[1]>0)return grid(1,+m[1],(_,c)=>c<m[2],`Dải giấy gồm ${m[1]} phần. ${m[2]} phần màu vàng là phần đã tô.`);
 if((m=s.match(/^Em kẻ ([2-9]) đường dọc và ([2-9]) đường ngang/)))return grid(m[2]-1,m[1]-1,()=>false,'Đặt bút vào từng chỗ hai đường gặp nhau. Đếm cả các điểm ở mép và ở góc.');
 if((m=s.match(/^Đã quay vòng quay (\d{1,2}) lần và có (\d{1,2}) lần vào ô đỏ/))&&+m[1]===20)return splitRows([['Đã quay',`${m[2]} lần đỏ trong 20 lần`],['Quay tiếp','Mỗi lượt thêm 1 lần đỏ']],'Mỗi lượt mới làm tăng cả số lần đỏ và tổng số lần quay.');
 if(s.startsWith('Một hình hộp chữ nhật dài '))return box(false,false);
 if(s.startsWith('Một hình hộp chữ nhật không nắp có đáy'))return box(true,false);
 if(s.startsWith('Một hình hộp chữ nhật có ba kích thước')&&s.includes('đường chéo không gian'))return box(false,true);
 if(s.startsWith('Từ tấm bìa hình vuông cạnh 30 cm, cắt ở mỗi góc'))return boxNet(30);
 if(/^(?:Xếp ba khối lập phương cạnh 2 cm thành một hàng|Đặt ba khối lập phương cạnh 2 cm sát nhau thành một hàng trên bàn)/.test(s))return blocks(3,1);
 if((m=s.match(/^Xếp (\d{1,2}) khối lập phương giống nhau sát nhau thành một hàng thẳng/))&&+m[1]>0&&+m[1]<=18)return blocks(+m[1],1);
 if((m=s.match(/^Xếp một lớp khối lập phương thành hình chữ nhật (\d) × (\d) khối/)))return blocks(+m[1],+m[2]);
 if((m=s.match(/^Lưới gồm (\d) đường dọc và (\d) đường ngang/))&&+m[1]>1&&+m[2]>1)return grid(m[2]-1,m[1]-1,()=>false,'Một hình chữ nhật có thể chứa nhiều ô nhỏ.');
 if(s.startsWith('ABCD là hình chữ nhật, các đỉnh theo thứ tự quanh hình.'))return figure('edges',drawing('Hình chữ nhật ABCD.',`<rect x="63" y="24" width="184" height="77"/>`+label(45,28,'A')+label(265,28,'B')+label(265,105,'C')+label(45,105,'D')),'Đọc tên các đỉnh theo chiều kim đồng hồ.');
 if((m=s.match(/^Trên trục số, hai điểm có tọa độ (−?\d+) và (−?\d+)\./)))return pointLine(m[1],m[2],'','Tìm độ dài đoạn thẳng giữa hai chấm, không phụ thuộc chiều đi.');
 if((m=s.match(/^Trên trục số, A có tọa độ (−?\d+) và B có tọa độ (−?\d+)\. Tìm tọa độ trung điểm M/)))return pointLine('A = '+m[1],'B = '+m[2],'M = ?','M ở chính giữa A và B. Hai đoạn AM và MB dài bằng nhau.');
 if((m=s.match(/^Trên trục số, M là trung điểm (?:đoạn thẳng )?AB(?: và có tọa độ |\. Biết M ở tọa độ )(−?\d+)(?:\. A có tọa độ |, A ở tọa độ )(−?\d+)/)))return pointLine('A = '+m[2],'B = ?','M = '+m[1],'Đi từ A đến M, rồi đi tiếp đúng quãng ấy theo cùng chiều để đến B.');
 if((m=s.match(/^Một tam giác vuông có hai cạnh góc vuông dài (\d+) và (\d+) đơn vị/)))return triangle(m[1],m[2]);
 if(s.startsWith('Trong tam giác ABC, D thuộc AB, E thuộc AC và DE ∥ BC'))return figure('parallel',drawing('D trên AB, E trên AC, DE song song với BC.',`<path d="M155 25 41 151H269Z"/>`+path('M79 109h152')+label(155,18,'A')+label(25,156,'B')+label(287,156,'C')+label(60,110,'D')+label(250,110,'E'),169),'So sánh tam giác nhỏ ADE với toàn bộ tam giác ABC. Hình vẽ minh họa vị trí các điểm.');
 if(s.startsWith('Một cạnh của mảnh đất hình chữ nhật nằm sát tường nên không cần rào'))return fence();
 if(s.startsWith('Tung hai con xúc xắc cân đối một cách độc lập.'))return dice();
 if((m=s.match(/^Một hình tròn có bán kính (\d+) cm/)))return figure('circle',drawing('Bán kính nối tâm với một điểm trên đường tròn.',`<circle cx="155" cy="76" r="66"/><circle cx="155" cy="76" r="3"/>`+path('M155 76h66')+label(187,65,m[1]+' cm'),152),'Đoạn thẳng trong hình là một bán kính.');
 if((m=s.match(/^Hai đèn (?:vừa cùng chớp|tín hiệu cùng sáng lúc 0 giây)\. Đèn A (?:cứ |nháy mỗi )(\d{1,3}) giây.*?đèn B (?:cứ |nháy mỗi )(\d{1,3}) giây/i))&&+m[1]&&+m[2])return clocks('giây',[['A',0,+m[1]],['B',0,+m[2]]],0,false,'Hai đèn cùng chớp ở giây 0. Tiếp tục mỗi hàng bằng cách cộng thêm số giây ghi ở cuối hàng.');
 if((m=s.match(/^Ba chuông cùng reo lúc 7 giờ sáng\. Chuông 1 reo mỗi (\d+) phút, chuông 2 mỗi (\d+) phút, chuông 3 mỗi (\d+) phút/)))return clocks('phút',m.slice(1).map((v,i)=>['Chuông '+(i+1),0,+v]),0,false,'Số 0 là lúc 7 giờ. Ghi số phút đã chờ vào mỗi hàng.');
 if(s.startsWith('Bốn ghế đặt quanh một bàn tròn, đánh số lần lượt 1, 2, 3, 4.'))return seats();
 if(s.startsWith('Mỗi hạt trên dây được ghi một số.'))return splitRows([['Vị trí','1 · 2 · 3 · 4 · 5 · 6 · 7 · …'],['Số ghi','1 · 2 · 3 · 4 · 5 · 1 · 2 · …']],'Hạt thứ 6 mang số 1. Số chỉ vị trí vẫn tăng, chỉ số ghi trên hạt bắt đầu lại.');
 if(/^Một đoàn tàu .*cây cầu/.test(s))return trains();
 if(/^Hai đoàn tàu chạy ngược chiều/.test(s))return route('Tàu thứ nhất','Tàu thứ hai','Hai đoàn tàu chạy trên hai đường ray song song. Bắt đầu tính khi hai đầu tàu ngang nhau.');
 if(/^Hai xe xuất phát cùng lúc, đi về phía nhau|^Hai xe khởi hành cùng lúc từ A và B, đi về phía nhau|^Hai xe xuất phát cùng lúc từ A và B, đi về phía nhau|^Xe máy đi từ A .*ngược chiều|^Quãng đường AB dài .*Xe A .*đi trước 1 giờ/.test(s))return route('Từ A','Từ B',s.includes('đi trước 1 giờ')?'Xe từ A đi trước một giờ. Sau đó cả hai cùng tiến về phía nhau.':'Hai xe đi về phía nhau. Hai mũi tên chỉ hướng đi lúc đầu.');
 if(/^Xe B đi sau xe A .*đuổi theo cùng chiều|^Lúc 7 giờ, xe đạp .*đã đi trước xe máy|^Hai xe đi cùng chiều, xe sau/.test(s))return route('Xe sau','Xe trước','Hai xe chạy cùng hướng. Khoảng cách ban đầu nằm giữa hai xe.',false);
 return '';
}
