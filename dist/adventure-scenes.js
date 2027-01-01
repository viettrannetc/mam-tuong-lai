import {renderWorldScene} from './adventure-world-scenes.js';
// Scene geometry uses one coordinate system per diagram; controls have the
// same actions as the SVG so touch, mouse and keyboard remain equivalent.
export const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = v => Number(v).toLocaleString('vi-VN',{maximumFractionDigits:3});
const colors = ['#247b58','#2879b6','#bc6634','#8453ae'];
const text = (x,y,s,extra='') => `<text x="${x}" y="${y}" ${extra}>${esc(s)}</text>`;
const rect = (x,y,w,h,fill='#dcebe2',extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const line = (x1,y1,x2,y2,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
const selected = (v,k) => Array.isArray(v.selected)&&v.selected.includes(k);
const action = (act,val,label,body,on=false)=>`<g role="button" tabindex="0" aria-label="${esc(label)}" aria-pressed="${on}" data-adv-action="${act}" data-adv-val="${esc(val)}" class="adv-object">${body}</g>`;
const set = (key,value,label,body,on=false)=>action('set',`${key}:${value}`,label,body,on);
const toggle = (key,label,body,on)=>action('select',key,label,body,on);
export const advButton = (label,act,val='',on=false)=>`<button type="button" class="adv-tile-btn ${on?'is-on':''}" data-adv-action="${act}" data-adv-val="${esc(val)}" aria-pressed="${on}">${esc(label)}</button>`;
export function renderFields(task,v) {
 return task.fields.map(f=>f.labels?`<fieldset class="adv-field-options"><legend>${esc(f.label)}</legend><div class="adv-choice-row">${Object.entries(f.labels).map(([value,label])=>advButton(label,'set',`${f.key}:${value}`,v[f.key]===Number(value))).join('')}</div></fieldset>`:`<label class="adv-number-field"><span>${esc(f.label)}</span><span class="adv-number-row">${advButton('−','set',`${f.key}:${v[f.key]-(f.step||1)}`)}<input type="number" inputmode="decimal" min="${f.min}" max="${f.max}" step="${f.step||1}" value="${v[f.key]}" data-adv-field="${f.key}" aria-label="${esc(f.label)}">${advButton('+','set',`${f.key}:${v[f.key]+(f.step||1)}`)}</span>${f.choices?`<span class="adv-choice-row">${f.choices.map(x=>advButton(x,'set',`${f.key}:${x}`,v[f.key]===x)).join('')}</span>`:''}</label>`).join('');
}
function cells(count,filled,cols=10,size=23,x0=40,y0=45) {
 return Array.from({length:count},(_,i)=>rect(x0+i%cols*size,y0+Math.floor(i/cols)*size,size-2,size-2,i<filled?'#247b58':'#eef4ef','rx="2" stroke="#9bb8a7"')).join('');
}
function numberLine(v,min=-12,max=12,key='point',ends) {
 const px = n=>40+(n-min)*440/(max-min), y=155;
 let s = line(35,y,490,y,'stroke="#345d4c" stroke-width="3"');
 const tick=max-min>30?5:max-min>16?2:1;
 for(let i=min;i<=max;i+=tick) s+=set(key,i,`Đặt điểm ở ${i}`,rect(px(i)-9,y-18,18,38,'transparent')+line(px(i),y-6,px(i),y+6,'stroke="#345d4c"')+text(px(i),y+30,i,'text-anchor="middle"'),v[key]===i);
 s+=`<circle cx="${px(v[key])}" cy="${y}" r="8" fill="#bc6634"/>`+text(px(v[key]),y-24,`M: ${v[key]}`,'text-anchor="middle"');
 if(ends) s+=ends.map((e,i)=>`<circle cx="${px(e)}" cy="${y}" r="5" fill="#2879b6"/>`+text(px(e),y+58,`${i?'B':'A'}: ${e}`,'text-anchor="middle"')).join('')+text(260,70,`AM = ${fmt(Math.abs(v[key]-ends[0]))} · MB = ${fmt(Math.abs(ends[1]-v[key]))}`,'text-anchor="middle"');
 return s;
}
function bars(vals,labels,max=40,source) {
 return vals.map((n,i)=>{
  const x=65+i*140,h=n/max*185;
  return rect(x,250-h,75,h,colors[i])+text(x+37,276,labels[i],'text-anchor="middle"')+text(x+37,240-h,n,'text-anchor="middle"')+(source?text(x+37,40,`Phiếu: ${source[i]}`,'text-anchor="middle"'):'');
 }).join('')+line(45,250,480,250,'stroke="#345d4c" stroke-width="2"');
}
function triangle(kind,v) {
 const A=[180,240],B=[420,240],C=[100,80];
 let s=`<defs><pattern id="adv-tri-grid" x="20" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#d6e6dc"/></pattern></defs>`+rect(40,40,440,240,'url(#adv-tri-grid)');
 if(kind==='roof') return `<polygon points="140,240 380,240 210,60" fill="#b5d8c4" stroke="#247b58" stroke-width="2"/>`+line(210,60,210,240,'stroke="#bc6634" stroke-width="2" stroke-dasharray="5 4"')+text(260,270,'Đáy 4 m · cao 3 m','text-anchor="middle"')+text(260,35,`Phần phủ đang chọn: ${v.area} m²`,'text-anchor="middle"');
 s+=`<polygon points="${A} ${B} ${C}" fill="#b5d8c4" stroke="#247b58" stroke-width="2"/>`+line(55,240,450,240,'stroke="#345d4c" stroke-dasharray="5 4"')+text(180,266,'A')+text(425,266,'B')+text(90,65,'C')+text(300,288,'AB = 6 m','text-anchor="middle"');
 if(kind==='triangle') {
  const hx=180+v.foot*40;
  s+=line(100,80,hx,240,'stroke="#bc6634" stroke-width="3"')+text(hx,230,'H');
  for(let n=-3;n<=6;n++)s+=set('foot',n,`Chân H tại ô ${n}`,`<circle cx="${180+n*40}" cy="240" r="9" fill="${v.foot===n?'#bc6634':'#fff'}" stroke="#345d4c"/>`);
  if(v.foot===-2)s+=`<path d="M100 226h14v14" fill="none" stroke="#bc6634"/>`+text(62,158,'4 m');
 } else if(kind==='triangleSplit') {
  s+=line(100,80,180+v.mid*40,240,'stroke="#bc6634" stroke-width="3"')+text(180+v.mid*40,230,'M')+text(260,28,`AM = ${v.mid} m; MB = ${6-v.mid} m`,'text-anchor="middle"');
 } else {
  if(v.copies===2)s+=`<polygon points="420,240 100,80 340,80" fill="#a7c8e0" stroke="#2879b6" stroke-width="2"/>`;
  s+=text(260,28,`Một mái: ${v.area} m² · đang ghép ${v.copies} bản sao`,'text-anchor="middle"');
 }
 return s;
}
function shapeL(cols,rows,cw,ch,v,clickable) {
 const cell=36,x0=(520-cols*cell)/2,y0=48;
 let s='';
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  const id=y*cols+x,cut=x>=cols-cw&&y<ch,on=selected(v,id);
  const tile=rect(x0+x*cell,y0+y*cell,cell,cell,cut?'#fff':on?'#247b58':'#e2eee6',`stroke="${cut?'#eee':'#799c89'}"`);
  s+=cut?tile+text(x0+x*cell+18,y0+y*cell+24,'×','text-anchor="middle" fill="#947568"'):clickable?toggle(id,`Ô ${id+1}`,tile,on):tile;
 }
 s+=text(260,30,`${cols} m × ${rows} m · khuyết góc ${cw} m × ${ch} m`,'text-anchor="middle"');
 return s;
}
function boxScene(t,v) {
 const folded=[[[180,200],[276,200],[276,136],[180,136]],[[276,200],[312,170],[312,106],[276,136]],[[216,170],[312,170],[312,106],[216,106]],[[180,200],[216,170],[216,106],[180,136]],[[180,200],[276,200],[312,170],[216,170]],[[180,136],[276,136],[312,106],[216,106]]];
 const dims=[[80,140,80,40],[160,140,60,40],[220,140,80,40],[300,140,60,40],[80,180,80,60],[80,80,80,60]];
 const labels=['Bên 4×2','Bên 3×2','Bên 4×2','Bên 3×2','Đáy 4×3','Nắp 4×3'];
 const a=v.fold/100;
 let s=text(260,30,`Hộp 4 × 3 × 2 dm · mở ${v.fold}%`,'text-anchor="middle"');
 for(const i of [2,3,4,0,1,5]){
  const [x,y,w,h]=dims[i],net=[[x,y+h],[x+w,y+h],[x+w,y],[x,y]];
  const pts=folded[i].map((p,k)=>p.map((n,j)=>n*(1-a)+net[k][j]*a));
  const cx=pts.reduce((s,p)=>s+p[0],0)/4,cy=pts.reduce((s,p)=>s+p[1],0)/4;
  s+=toggle(i,`Mặt ${i+1}: ${labels[i]}`,`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${selected(v,i)?'#f1bf54':colors[i%3]}" fill-opacity=".86" stroke="#173d2f" stroke-width="2"/>`+(a>.7?text(cx,cy+4,labels[i],'text-anchor="middle" font-size="12"'):''),selected(v,i));
 }
 const total=(v.selected||[]).reduce((s,i)=>s+t.items[i],0);
 return s+text(260,285,`Đã chọn ${(v.selected||[]).length} mặt · ${total} dm²`,'text-anchor="middle"');
}
function cubes(v) {
 let s=text(260,30,`${v.cubes}/24 khối · mỗi lớp 4 × 3 = 12 khối`,'text-anchor="middle"');
 for(let z=0;z<2;z++)for(let y=0;y<3;y++)for(let x=0;x<4;x++){
  const id=z*12+y*4+x,px=150+x*43-y*23,py=160+y*17-z*40;
  if(id>=v.cubes){s+=`<path d="M${px} ${py}l43 0 0 40 -43 0Z" fill="none" stroke="#bed3c6" stroke-dasharray="3 3"/>`;continue;}
  s+=`<path d="M${px} ${py}l43 0 0 40 -43 0Z" fill="#68af8b" stroke="#245b42"/><path d="M${px} ${py}l23 -17 43 0 -23 17Z" fill="#c0e3d2" stroke="#245b42"/><path d="M${px+43} ${py}l23 -17 0 40 -23 17Z" fill="#3a8c65" stroke="#245b42"/>`;
 }
 return s;
}
export function renderAdventureScene(t,v) {
 let s='',extra='',summary='';
 const k=t.kind;
 if(k.startsWith('world-')){const world=renderWorldScene(t,v);s=world.body;summary=world.caption;}else if(k==='pizza'){
  for(let i=0;i<8;i++){
   const a=(i*45-90)*Math.PI/180,b=((i+1)*45-90)*Math.PI/180;
   const p=`M260 150 L${260+110*Math.cos(a)} ${150+110*Math.sin(a)} A110 110 0 0 1 ${260+110*Math.cos(b)} ${150+110*Math.sin(b)}Z`;
   s+=toggle(i,`Lát bánh ${i+1}`,`<path d="${p}" fill="${selected(v,i)?'#f3be52':'#f8ebcf'}" stroke="#8e6831" stroke-width="3"/>`,selected(v,i));
  }
  summary=`Đã chọn ${v.selected.length}/8 chiếc bánh. Bấm lại vào một lát để bỏ chọn.`;
  s+=text(260,285,`${v.selected.length}/8 bánh trong hộp`,'text-anchor="middle"');
  extra=Array.from({length:8},(_,i)=>advButton(`Lát ${i+1}`,'select',i,selected(v,i))).join('');
 } else if(k==='strip'||k==='percent'||k==='frequency'||k==='journal'){
  const total=t.total||100,key='parts';
  s+=text(260,28, k==='journal'?'Nhật ký mẫu: 6 xanh · 3 vàng · 1 đỏ':k==='frequency'?'Nhật ký mẫu: 11 xanh trong 20 lượt':'Mỗi ô là một phần bằng nhau','text-anchor="middle"');
  if(total===4){
   for(let i=0;i<4;i++)s+=set(key,i+1,`Tô ${i+1}/4`,rect(50+i*105,105,103,100,i<v.parts?'#247b58':'#e8f0e9','stroke="#345d4c"'),v.parts===i+1);
  }else{
   s+=cells(total,v.parts,10,23,145,45);
   // Clicking a cell sets a prefix, identical to the numeric control.
   for(let i=0;i<total;i++)s+=set(key,i+1,`Tô ${i+1}/${total}`,rect(145+i%10*23,45+Math.floor(i/10)*23,21,21,'transparent'));
  }
  summary=`Đang tô ${v.parts}/${total} phần`;
 } else if(k==='bridge'){
  const sum=v.selected.reduce((a,i)=>a+t.items[i],0),scale=1.4;
  s+=rect(60,90,336,30,'#eef4ef','stroke="#345d4c" stroke-dasharray="5 4"')+text(228,75,'Mục tiêu 240 cm = 2,40 m','text-anchor="middle"');
  let x=60; for(const i of v.selected){s+=rect(x,90,t.items[i]*scale,30,colors[i%3],'stroke="#173d2f"');x+=t.items[i]*scale;}
  t.items.forEach((p,i)=>{s+=toggle(i,`${fmt(p/100)} m`,rect(50,145+i*27,p*scale,20,selected(v,i)?'#bc6634':'#a8cdb6')+text(280,161+i*27,`${fmt(p/100)} m`),selected(v,i));});
  summary=`Đã ghép ${sum} cm · ${sum<240?'còn hụt':sum>240?'vượt vạch':'chạm vạch'}`;
  extra=t.items.map((p,i)=>advButton(`${fmt(p/100)} m`,'select',i,selected(v,i))).join('');
 } else if(k==='decks'){
  s+=`<defs><pattern id="adv-deck-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b9cfc1"/></pattern></defs>`+rect(20,40,480,240,'url(#adv-deck-grid)');
  const shapes=[rect(40,80,100,80,v.picked===0?'#f1bf54':'#b5d8c4','stroke="#345d4c"'),`<polygon points="220,80 300,80 320,140 200,140" fill="${v.picked===1?'#f1bf54':'#b5d8c4'}" stroke="#345d4c"/>`,`<polygon points="360,160 480,160 420,80" fill="${v.picked===2?'#f1bf54':'#b5d8c4'}" stroke="#345d4c"/>`];
  ['5 × 4 m','Đáy 4,6 · cao 3 m','Đáy 6 · cao 4 m'].forEach((label,i)=>{s+=set('picked',i,`Mẫu ${i+1}`,shapes[i]+text([90,260,420][i],190,label,'text-anchor="middle" font-size="12"'));});
  if(v.copy===2 && v.picked===1)s=s.slice(0,s.indexOf('</defs>')+7)+rect(20,40,480,240,'url(#adv-deck-grid)')+`<g transform="translate(60 0)"><polygon points="220,80 300,80 320,140 200,140" fill="#f1bf54" stroke="#345d4c"/><polygon points="220,80 200,140 120,140 100,80" fill="#a7c8e0" stroke="#2879b6"/></g>`+text(260,190,'Hai bản sao hình thang, không chồng lên nhau','text-anchor="middle"')+text(260,240,'Hình bình hành: đáy 10 m × cao 3 m','text-anchor="middle"');
  summary=v.picked===null?'Chọn một mẫu trên lưới 1 m × 1 m.':`Mẫu ${v.picked+1} · đang ghép ${v.copy} bản sao`;
  extra=[0,1,2].map(i=>advButton(`Mẫu ${i+1}`,'set',`picked:${i}`,v.picked===i)).join('');
 } else if(k==='bike'){
  s+=line(50,220,470,220,'stroke="#647c70" stroke-width="18"')+rect(440,155,45,55,'#dca774')+text(260,45,'2,4 km · Xuất phát 16:45 · Mưa lúc 17:00','text-anchor="middle"')+text(260,80,`Vận tốc chọn: ${v.speed} km/giờ`,'text-anchor="middle"');
  const mins=v.minutes,dist=v.speed*mins/60,x=50+Math.min(1,dist/2.4)*390;
  s+=`<circle cx="${x-12}" cy="210" r="12" fill="none" stroke="#247b58" stroke-width="3"/><circle cx="${x+16}" cy="210" r="12" fill="none" stroke="#247b58" stroke-width="3"/>`+text(x,180,'🚲','text-anchor="middle" font-size="32"')+text(260,125,`${mins} phút đã đặt → mô hình đi ${fmt(dist)} km`,'text-anchor="middle"');
  summary='Ghép thời gian với đúng vận tốc đang chọn.';
 } else if(k==='money'){
  const sum=v.selected.reduce((a,i)=>a+t.items[i],0);
  s+=rect(70,70,380,180,'#fff8e6','rx="12" stroke="#b18d4b"')+text(260,105,'ĐƠN HÀNG HỘI CHỢ','text-anchor="middle"')+text(260,143,'Giá gốc: 150.000 đồng · giảm 20%','text-anchor="middle"')+text(260,190,`Khay tiền: ${fmt(sum)} đồng`,'text-anchor="middle"')+text(260,226,'Nhận giỏ đồ dưới mái hiên','text-anchor="middle"');
  extra=t.items.map((p,i)=>advButton(`Tờ ${i+1}: ${fmt(p)} đ`,'select',i,selected(v,i))).join('');
  summary='Đặt/gỡ từng tờ tiền trong bộ, không dùng lại một tờ.';
 } else if(k==='place'){
  ['ones','tenths','hundredths','thousandths'].forEach((f,i)=>{s+=set(f,(v[f]+1)%10,`Đổi chữ số hàng ${i+1}`,rect(50+i*112,100,100,90,'#edf6ef','stroke="#345d4c"')+text(100+i*112,157,v[f],'text-anchor="middle" font-size="32"'));});
  s+=text(260,60,'Cân gốc: 2.350 g · Bấm từng hàng để đổi chữ số','text-anchor="middle"');
  const grams=v.ones*1000+v.tenths*100+v.hundredths*10+v.thousandths;
  s+=text(260,230,`Nhãn ${v.ones},${v.tenths}${v.hundredths}${v.thousandths} kg = ${fmt(grams)} g`,'text-anchor="middle"')+rect(80,260,Math.min(360,grams/10),15,'#2879b6')+line(315,252,315,282,'stroke="#bc6634" stroke-width="3"');
 } else if(k==='order'){
  (t.displayOrder||[0,1,2]).forEach((i,j)=>{s+=toggle(i,t.labels[i],rect(45+j*158,70,145,90,selected(v,i)?'#b5d8c4':'#f6e9c9','rx="15" stroke="#345d4c"')+text(117+j*158,122,t.labels[i],'text-anchor="middle"'),selected(v,i));});
  s+=text(260,210,v.selected.length?v.selected.map(i=>t.labels[i]).join(' → '):'Bấm túi thứ nhất, rồi túi thứ hai, thứ ba','text-anchor="middle"')+line(70,250,450,250,'stroke="#345d4c" stroke-width="2"');
  extra=(t.displayOrder||[0,1,2]).map(i=>advButton(t.labels[i],'select',i,selected(v,i))).join('');
 } else if(k==='round'){
  s+=line(70,180,450,180,'stroke="#345d4c" stroke-width="3"')+text(70,215,'2,30','text-anchor="middle"')+text(450,215,'2,31','text-anchor="middle"')+text(260,130,'2,305: đúng giữa hai mốc','text-anchor="middle"')+`<circle cx="260" cy="180" r="8" fill="#bc6634"/>`;
  for(const [val,x] of [[230,70],[231,450]])s+=set('hundredths',val,`Nhãn ${fmt(val/100)} kg`,`<circle cx="${x}" cy="180" r="12" fill="${v.hundredths===val?'#247b58':'#fff'}" stroke="#345d4c"/>`);
  summary=`Nhãn chọn: ${fmt(v.hundredths/100)} kg`;
 } else if(k==='pour'){
  const remaining=3600-v.bottles*300;
  s+=rect(40,55,100,210,'#edf5fa','stroke="#2879b6" stroke-width="3"')+rect(42,265-Math.max(0,remaining)/3600*200,96,Math.max(0,remaining)/3600*200,'#85c8e8')+text(90,35,'Bình 3,6 lít','text-anchor="middle"');
  for(let i=0;i<Math.min(v.bottles,15);i++){const x=190+i%5*55,y=55+Math.floor(i/5)*75;s+=rect(x,y,28,48,i<12?'#85c8e8':'#fff','rx="5" stroke="#2879b6"')+text(x+14,y+65,i+1,'text-anchor="middle" font-size="12"');}
  summary=remaining>=0?`Còn ${fmt(remaining/1000)} lít · mỗi chai 0,3 lít`:`Thiếu ${fmt(-remaining/1000)} lít cho số chai này`;
 } else if(k==='ratio'){
  [2,3].forEach((count,row)=>{for(let i=0;i<count;i++)s+=rect(80+i*110,80+row*90,108,55,colors[row],'stroke="#173d2f"')+text(134+i*110,114+row*90,v.part,'text-anchor="middle" fill="white"');s+=text(450,114+row*90,`${row?'Bình':'An'}: ${count*v.part}`,'text-anchor="middle"');});
  summary=t.mode==='total'?`Tổng mô hình: ${5*v.part} bánh (phiếu tổng 40)`:`Hiệu mô hình: ${v.part} bánh (phiếu hiệu 8)`;
 } else if(k==='chart'){
  s+=bars([v.a,v.b,v.c],t.labels,t.max,t.source);summary=`Tổng cột: ${v.a+v.b+v.c}`;
 } else if(k==='pie'){
  let start=-90;
  for(const [i,key] of ['a','b','c'].entries()){
   const end=start+v[key]*3.6,rad=90,cx=260,cy=155;
   if(v[key]>=100)s+=`<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${colors[i]}"/>`;
   else if(v[key]>0){const xy=d=>`${cx+rad*Math.cos(d*Math.PI/180)} ${cy+rad*Math.sin(d*Math.PI/180)}`;s+=`<path d="M${cx} ${cy}L${xy(start)} A${rad} ${rad} 0 ${v[key]>50?1:0} 1 ${xy(end)}Z" fill="${colors[i]}" stroke="white"/>`;}
   start=end;
  }
  ['a','b','c'].forEach((key,i)=>{s+=rect(380,105+i*40,14,14,colors[i])+text(402,117+i*40,`${['Bánh','Nước','Trái cây'][i]} ${v[key]}%`,'font-size="12"');});
  summary=`Bánh ${v.a}% · Nước ${v.b}% · Trái cây ${v.c}% · Tổng ${v.a+v.b+v.c}%`;
 } else if(k==='area'){
  // Every individual cell is exactly 1 m²; 25 columns × 20 rows.
  s+=cells(500,v.area,25,13,97,25);summary=`${v.area} ô 1 m² đang tô · phiếu đất 0,025 ha`;
 } else if(k==='water'){
  const h=v.litres/24*180;
  s+=rect(130,60,240,180,'#eef6fa','stroke="#2879b6" stroke-width="3"')+rect(132,240-h,236,h,'#80c7e7')+line(115,150,385,150,'stroke="#bc6634" stroke-width="2" stroke-dasharray="6 4"')+text(400,155,'1 dm')+text(260,275,'Đáy 4 dm × 3 dm · cao tối đa 2 dm','text-anchor="middle"')+text(260,35,`${v.litres} dm³ = ${v.litres} lít`,'text-anchor="middle"');
 } else if(k==='conversion'){
  s+=cubes({cubes:v.thousandths})+text(260,285,`0,${String(v.thousandths).padStart(3,'0')} m³ · mỗi khối là 1 dm³`,'text-anchor="middle"');
 } else if(['triangle','triangleArea','triangleSplit','roof'].includes(k))s+=triangle(k,v);
 else if(k==='roll'){
  const r=35,x=75+2*Math.PI*r*v.turn/360;
  s+=line(50,235,470,235,'stroke="#345d4c" stroke-width="3"')+`<g transform="translate(${x},200) rotate(${v.turn})"><circle r="${r}" fill="#d4e9dd" stroke="#247b58" stroke-width="3"/><line x1="0" y1="0" x2="0" y2="35" stroke="#bc6634" stroke-width="4"/></g>`;
  s+=rect(75,240,v.cm/100*70,12,'#f1bf54')+text(260,50,`Bánh d = 1 m · đã lăn ${v.turn}°`,'text-anchor="middle"')+text(260,90,`Dải đo đang đặt: ${fmt(v.cm/100)} m`,'text-anchor="middle"');
  // One metre is represented by 70 pixels (same as the wheel diameter).
 } else if(k==='circle'||k==='smallCircle'){
  const r=k==='circle'?2:1;
  s+=`<circle cx="260" cy="155" r="90" fill="#d8ebdf" stroke="#247b58" stroke-width="3"/>`+line(260,155,350,155,'stroke="#bc6634" stroke-width="3"')+text(302,145,`r=${r} m`,'text-anchor="middle"')+text(260,35,'π = 3,14 · dây đo viền, tấm phủ đo mặt','text-anchor="middle"');
  summary=k==='circle'?`Dây ${fmt(v.circ/100)} m · phủ ${fmt(v.area/100)} m²`:`Dây đang đặt: ${fmt(v.cm/100)} m`;
  // Show the proposed length as a perimeter sweep, capped visually at one turn.
  const ratio=(k==='circle'?v.circ/100:v.cm/100)/(2*r*3.14);
  s+=`<circle cx="260" cy="155" r="96" fill="none" stroke="#bc6634" stroke-width="5" pathLength="100" stroke-dasharray="${Math.min(100,ratio*100)} 100" transform="rotate(-90 260 155)"/>`;
  if(k==='circle'){
   const a=v.unfold/100,radius=80,half=radius*Math.sin(Math.PI/12),height=radius*Math.cos(Math.PI/12);
   s=text(260,28,`Bán kính 2 m · trải quạt ${v.unfold}%`,'text-anchor="middle"');
   for(let i=0;i<12;i++){
    const tx=150+Math.floor(i/2)*2*half+(i%2?half:0),ty=i%2?240-height:240;
    const x=260*(1-a)+tx*a,y=155*(1-a)+ty*a,rotation=i*30*(1-a)+(i%2?180:0)*a;
    s+=`<path d="M0 0L${-half} ${-height}A${radius} ${radius} 0 0 1 ${half} ${-height}Z" transform="translate(${x} ${y}) rotate(${rotation})" fill="${i%2?'#8ebcdd':'#b5d8c4'}" stroke="#345d4c"/>`;
   }
   s+=text(260,70,'Diện tích được giữ nguyên khi chuyển các mảnh','text-anchor="middle"')+text(260,290,'Chia càng nhiều quạt: gần hình chữ nhật đáy C/2, cao r','text-anchor="middle" font-size="13"');
   summary+=` · Trải ${v.unfold}%: hình ghép vẫn có mép cong.`;
  }
 } else if(k==='box'){
  s+=boxScene(t,v);extra=t.items.map((_,i)=>advButton(['Bên 4×2 (1)','Bên 3×2 (2)','Bên 4×2 (3)','Bên 3×2 (4)','Đáy 4×3','Nắp 4×3'][i],'select',i,selected(v,i))).join('');
 } else if(k==='cubes')s+=cubes(v);
 else if(k==='elevator'){
  s+=rect(190,28,85,245,'#dce9f2','rx="8"');
  for(let f=-6;f<=6;f++){const y=260-(f+6)*18;s+=line(170,y,290,y,'stroke="#9db5c5"')+text(150,y+5,f,'text-anchor="middle"');}
  s+=rect(198,245-(v.floor+6)*18,68,18,'#f1bf54','rx="3"')+text(310,85,`+4: ${v.key?'chìa đã lấy':'chìa'}`)+text(310,244,'−5: kho bản đồ');
  summary=`Tầng ${v.floor} · ${v.key?'đã có chìa':'chưa lấy chìa'}`;
 } else if(k==='signed'){
  s+=numberLine(v,-8,6)+text(260,40,'3 gói pin, mỗi gói biến thiên −2','text-anchor="middle"');
 } else if(k==='gears'){
  for(const [i,cycle] of [8,12].entries()){
   const cx=155+i*220,cy=150,r=75,angle=v.ticks%cycle/cycle*2*Math.PI-Math.PI/2;
   s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f6e6b8" stroke="#947031" stroke-width="3"/>`;
   for(let n=0;n<cycle;n++){const a=n/cycle*2*Math.PI-Math.PI/2;s+=`<circle cx="${cx+r*Math.cos(a)}" cy="${cy+r*Math.sin(a)}" r="5" fill="#947031"/>`;}
   s+=line(cx,cy,cx+r*Math.cos(angle),cy+r*Math.sin(angle),'stroke="#bc6634" stroke-width="4"')+text(cx,48,`Chu kỳ ${cycle} nhịp`,'text-anchor="middle"')+text(cx,260,`${fmt(v.ticks/cycle)} vòng`,'text-anchor="middle"')+line(cx,65,cx,86,'stroke="#2879b6" stroke-width="5"');
  }
  summary=`Nhịp chung: ${v.ticks}; mốc ban đầu 0 chưa phải lần trở lại.`;
 } else if(k==='bags'){
  const b=v.bags,[a,c]=t.items;
  for(let i=0;i<Math.min(b,24);i++){const x=40+i%6*78,y=48+Math.floor(i/6)*57;s+=rect(x,y,65,45,'#dfecdf','rx="7" stroke="#247b58"')+text(x+32,y+29,b?`${Math.floor(a/b)} + ${Math.floor(c/b)}`:'','text-anchor="middle" font-size="12"');}
  summary=b?`${b} túi/khay · mỗi túi ${Math.floor(a/b)} và ${Math.floor(c/b)} · dư ${a%b} và ${c%b}`:`Chưa đặt túi · tổng ${a} và ${c}`;
 } else if(k==='scale'){
  const sum=v.selected.reduce((a,i)=>a+t.items[i],0),tilt=Math.max(-12,Math.min(12,(sum-10)*2));
  s+=`<path d="M240 260L260 110L280 260Z" fill="#b89657"/><g transform="translate(260 110) rotate(${tilt})"><line x1="-140" y1="0" x2="140" y2="0" stroke="#947031" stroke-width="9"/><path d="M-140 0v80m280-80v80" stroke="#947031" fill="none"/><path d="M-185 80Q-140 115-95 80Z M95 80Q140 115 185 80Z" fill="#d4b672"/>${text(-140,70,'3/4 + 1/2','text-anchor="middle"')}${text(140,70,`${sum}/8 kg`,'text-anchor="middle"')}</g>`;
  extra=t.items.map((_,i)=>advButton(t.labels[i],'select',i,selected(v,i))).join('');summary=sum<10?'Đĩa trái nặng hơn':sum>10?'Đĩa phải nặng hơn':'Cân đang thăng bằng';
 } else if(k==='line'){
  s+=numberLine(v,t.fields[0].min,t.fields[0].max,'point',t.ends);
  if(t.quarter)s+=text(260,55,`M = ${v.point}/4 đơn vị năng lượng`,'text-anchor="middle"')+line(260,85,260-3*440/12,85,'stroke="#bc6634" stroke-width="3"')+line(260-3*440/12,100,260-440/12,100,'stroke="#2879b6" stroke-width="3"');
  if(t.depth)s+=text(260,55,'−4 và số đối phải cách mốc 0 bằng nhau','text-anchor="middle"')+`<circle cx="${40+8*440/24}" cy="155" r="5" fill="#2879b6"/>`+text(40+8*440/24,220,'Điểm gốc −4','text-anchor="middle"');
 } else if(k==='protractor'||k==='angle'){
  const center=k==='protractor'?(v.center?260:225):260,cy=245,baseline=k==='protractor'?(v.baseline?0:15):0;
  s+=`<g transform="translate(${center} ${cy}) rotate(${-baseline})"><path d="M-170 0 A170 170 0 0 1 170 0" fill="#e4eff5" fill-opacity=".7" stroke="#547b96"/>`;
  for(let d=0;d<=180;d+=10){const a=d*Math.PI/180;s+=line(154*Math.cos(a),-154*Math.sin(a),168*Math.cos(a),-168*Math.sin(a),'stroke="#547b96"')+text(138*Math.cos(a),-138*Math.sin(a)+4,180-d,'text-anchor="middle" font-size="11"');}
  s+='</g>'+line(65,245,455,245,'stroke="#345d4c" stroke-width="3"')+text(470,250,'A')+text(45,250,'C')+text(260,270,'O','text-anchor="middle"');
  const x=260+170*Math.cos(50*Math.PI/180),y=245-170*Math.sin(50*Math.PI/180);
  s+=line(260,245,x,y,'stroke="#247b58" stroke-width="3"')+text(x+8,y,'B')+text(355,229,'50°');
  if(k==='angle'){
   const a=(180-v.angle)*Math.PI/180;
   s+=line(260,245,260+170*Math.cos(a),245-170*Math.sin(a),'stroke="#bc6634" stroke-width="4"')+text(260,40,`Góc từ OC đang chọn: ${v.angle}°`,'text-anchor="middle"');
  }else summary='Thang 0 của phép đo COB bắt đầu ở OC; căn thước theo OA trước, rồi đọc thang ngược.';
 } else if(k==='vault'){
  ['d1','d2','d3'].forEach((key,i)=>{s+=set(key,(v[key]+1)%10,`Xoay ${key}`,rect(100+i*110,85,90,110,'#f8e7b9','rx="10" stroke="#947031"')+text(145+i*110,158,v[key],'text-anchor="middle" font-size="40"'));});
  const value=v.d1*100+v.d2*10+v.d3;
  summary=`Mã ${v.d1}${v.d2}${v.d3} · tổng chữ số ${v.d1+v.d2+v.d3} · ${value%5?'chưa chia hết 5':'chia hết 5'} · ${value%9?'chưa chia hết 9':'chia hết 9'}`;
 } else if(k==='primes'){
  t.items.forEach((n,i)=>{const x=50+i%5*90,y=40+Math.floor(i/5)*58;s+=toggle(n,`Số ${n}`,rect(x,y,78,45,selected(v,n)?'#247b58':'#e4eee7','rx="7"')+text(x+39,y+30,n,`text-anchor="middle" fill="${selected(v,n)?'white':'#173d2f'}"`),selected(v,n));});
  extra=t.items.map(n=>advButton(n,'select',n,selected(v,n))).join('');summary=`Đang giữ ${v.selected.length} thẻ số`;
 } else if(k==='venn'||k==='vennCount'){
  s+=rect(25,25,470,250,'#fff','stroke="#9bb8a7"')+`<circle cx="210" cy="150" r="95" fill="#70b995" fill-opacity=".25" stroke="#247b58" stroke-width="2"/><circle cx="325" cy="150" r="95" fill="#8ebcdd" fill-opacity=".25" stroke="#2879b6" stroke-width="2"/>`+text(170,65,'A')+text(350,65,'B');
  const names=['An','Bình','Chi','Dũng','Hà'],regions=k==='venn'?v.regions:[1,3,1,2,0];
  const pos=[[65,65],[165,120],[365,120],[267,145]];
  const counts=[0,0,0,0];
  names.forEach((name,i)=>{const r=regions[i]??0,[x,y]=pos[r],dy=counts[r]++*29;s+=text(x,y+dy,name,'text-anchor="middle" font-size="14"');});
  if(k==='venn'){
   for(let i=0;i<4;i++)s+=action('region',i,['Ngoài cả hai','Chỉ A','Chỉ B','Giao A và B'][i],rect([30,125,335,245][i],[35,85,85,85][i],[75,100,85,50][i],i===0?230:150,'transparent'));
   extra=t.cards.map((name,i)=>advButton(name,'card',i,v.card===i)).join('')+['Ngoài cả hai','Chỉ A','Chỉ B','Giao A và B'].map((name,i)=>advButton(name,'region',i)).join('');
   summary=`Chọn thẻ rồi chọn vùng · thẻ hiện tại: ${t.cards[v.card]}`;
  }else summary=`Bộ đếm hợp: ${v.people} người · Bình ${v.binh?'∈':'∉'} A · Hà ${v.ha?'∈':'∉'} A`;
 } else if(k==='power'){
  s+=cells(2**v.beat,2**v.beat,8,28,148,70)+text(260,35,`2 mũ ${v.beat} = ${Array(v.beat).fill('2').join(' × ')||'1'}`,'text-anchor="middle"');
 } else if(k==='expression'){
  const done=v.nodes||[];
  s+=text(260,50,`2 × {3 + [${done.includes('power')?'8':'2³'} − ${done.includes('inner')?'2':'(5 − 3)'}]}`,'text-anchor="middle" font-size="22"');
  if(done.includes('bracket'))s+=text(260,90,'2 × {3 + 6}','text-anchor="middle"');
  if(done.includes('brace'))s+=text(260,125,'2 × 9','text-anchor="middle"');
  if(done.includes('multiply'))s+=text(260,160,'18 đơn vị năng lượng','text-anchor="middle"');
  extra=[['power','2³'],['inner','(5 − 3)'],['bracket','[ … − … ]'],['brace','{3 + …}'],['multiply','2 × …']].map(([id,label])=>advButton(label,'node',id,done.includes(id))).join('');
  summary=done.length?`Đã tính ${done.length}/5 nhóm`:'Chọn nhóm có thể tính tiếp';
 } else if(k==='depthCompare'){
  s+=numberLine({point:-12},-12,0)+text(260,50,`−12 ${v.relation===-1?'<':v.relation===1?'>':'='} −4`,'text-anchor="middle" font-size="24"')+text(260,90,`Khoảng cách đặt: ${v.distance} m`,'text-anchor="middle"');
 } else if(k==='discount'||k==='fee'){
  s+=rect(60,65,400,60,'#dcebe2','stroke="#345d4c"')+rect(60,65,Math.min(400,v.money/250*400),60,'#80b99c')+text(260,45,k==='discount'?'Giá gốc 200 nghìn · giảm 10%':'Giá sau giảm 180 nghìn · phí 10% trên 180','text-anchor="middle"')+text(260,165,`Hóa đơn đang đặt: ${v.money} nghìn đồng`,'text-anchor="middle"');
 } else if(k==='budget'){
  s+=numberLine(v,-30,30)+text(260,55,'Quỹ 190 − Chi 198 (nghìn đồng)','text-anchor="middle"');
 } else if(k==='experiment'){
  const log=v.log||[],green=log.filter(x=>x==='X').length;
  s+=text(260,35,'Hộp: 1 xanh + 1 vàng · bỏ lại thẻ sau mỗi lượt','text-anchor="middle"');
  log.forEach((c,i)=>{s+=rect(60+i%15*27,65+Math.floor(i/15)*30,23,25,c==='X'?'#247b58':'#f1bf54','rx="3"')+text(71+i%15*27,84+Math.floor(i/15)*30,c,`text-anchor="middle" fill="${c==='X'?'white':'#402b0c'}" font-size="12"`);});
  summary=log.length?`${green} xanh / ${log.length} lượt đã quan sát · ${fmt(green/log.length*100)}%`:'Chưa có dữ liệu · chưa tính tỉ số';
  extra=advButton('Rút 1 lượt mới','draw')+advButton('Rút thêm 10 lượt','draw',10);
 } else if(k==='lshape'){
  s+=shapeL(8,6,3,2,v,true);summary=`Đã lát ${v.selected.length} ô, mỗi ô 1 m²`;
  extra=advButton('Lát hàng tiếp theo','tile-row')+advButton('Gỡ toàn bộ gạch','clear-selection');
 } else if(k==='boundary'){
  s+=shapeL(8,6,3,2,{},false);
  const points=[[116,264],[404,264],[404,120],[296,120],[296,48],[116,48]];
  points.forEach((p,i)=>{const q=points[(i+1)%6],on=selected(v,i);s+=toggle(i,`Đoạn ${i+1}: ${t.items[i]} m`,line(...p,...q,`stroke="${on?'#bc6634':'#345d4c'}" stroke-width="8"`)+text((p[0]+q[0])/2+12,(i===4?70:(p[1]+q[1])/2-10),`${t.items[i]} m`),on);});
  extra=t.items.map((n,i)=>advButton(`Đoạn ${i+1} (${n} m)`,'select',i,selected(v,i))).join('');
  summary=`Đã đo ${v.selected.length}/6 đoạn · Dây viền đang đặt: ${v.perimeter} m`;
 } else if(k==='smallL'){
  s+=shapeL(6,4,2,1,{},false);summary=`Diện tích đang đặt: ${v.area} m²`;
 } else if(k==='symmetry'){
  const size=60,x0=30,y0=30;
  for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){
   const id=`${x},${y}`,given=t.source.some(p=>p[0]===x&&p[1]===y),on=selected(v,id),px=x0+(x+3)*size,py=y0+(3-y)*size;
   const tile=rect(px-28,py-28,56,56,given?'#2879b6':on?'#f1bf54':'#eef4ef','stroke="#a5bfaf"');
   s+=given?tile+text(px,py+5,'●','text-anchor="middle" fill="white"'):toggle(id,`Ô ${x}; ${y}`,tile+(on?text(px,py+5,'✓','text-anchor="middle"'):''),on);
  }
  if(t.axis)s+=line(210,1,210,419,'stroke="#bc6634" stroke-width="3"');
  else s+=`<circle cx="210" cy="210" r="5" fill="#bc6634"/>`+text(222,217,'O');
  summary=t.axis?'Ô xanh: mẫu gốc · ô vàng: ảnh em bật · trục đi qua tâm cột giữa':'Ô xanh: mẫu gốc · quay 180° quanh O, không chỉ lật ngang';
 } else if(k==='segment'){
  const start=v.mode===2?35:110,end=v.mode===0?400:490;
  s+=line(start,150,end,150,'stroke="#247b58" stroke-width="4"')+`<circle cx="110" cy="150" r="6" fill="#bc6634"/><circle cx="400" cy="150" r="6" fill="#bc6634"/>`+text(110,183,'A: 2','text-anchor="middle"')+text(400,183,'B: 10','text-anchor="middle"');
  if(v.mode>0)s+=`<path d="M480 143l10 7-10 7" fill="none" stroke="#247b58" stroke-width="3"/>`;
  if(v.mode===2)s+=`<path d="M45 143l-10 7 10 7" fill="none" stroke="#247b58" stroke-width="3"/>`;
  summary=['Đoạn AB: có hai đầu A, B','Tia AB: bắt đầu A, qua B, kéo dài sau B','Đường thẳng AB: kéo dài cả hai phía'][v.mode];
 } else if(k==='doubleChart'){
  const a=[12,18,9],b=[18,21,18];
  for(let i=0;i<3;i++){
   const x=65+i*145;
   if(v.team===i)s+=rect(x-10,65,105,220,'#fff2cf','rx="8" stroke="#b98a28"');
   s+=set('team',i,`Chọn đội ${'ABC'[i]}`,rect(x,250-a[i]*7,40,a[i]*7,'#2879b6')+rect(x+44,250-b[i]*7,40,b[i]*7,'#247b58')+text(x+20,240-a[i]*7,a[i],'text-anchor="middle"')+text(x+64,240-b[i]*7,b[i],'text-anchor="middle"')+text(x+20,264,'N1','text-anchor="middle" font-size="11"')+text(x+64,264,'N2','text-anchor="middle" font-size="11"')+text(x+42,290,`Đội ${'ABC'[i]}`,'text-anchor="middle"'),v.team===i);
  }
  summary=`Xanh lam: ngày 1 · Xanh lá: ngày 2 · Đang chọn đội ${'ABC'[v.team]}`;
 } else if(k==='pictogram'){
  ['a','b','c'].forEach((key,row)=>{s+=text(60,85+row*70,`Đội ${'ABC'[row]}`);for(let i=0;i<v[key];i++)s+=text(150+i*30,85+row*70,'♣','font-size="26" fill="#247b58"');});
  summary='Mỗi hình cây = 3 cây · ngày 2: 18, 21, 18 cây';
 } else if(k==='finalChart'){
  s+=bars([v.a*6,v.b*6],['Hoa','Lá'],30)+text(260,38,`6 khay × (${v.a} hoa + ${v.b} lá)`,'text-anchor="middle"');summary=`Bảng kiểm tổng: ${v.total} cây · tổng theo khay: ${6*(v.a+v.b)}`;
 }
 const [width,height]=k==='symmetry'?[420,420]:k.startsWith('world-')?[520,380]:[520,310];
 const svg=`<svg viewBox="0 0 ${width} ${height}" class="adv-scene-svg" role="group" aria-label="${esc(t.prompt)}"><rect width="${width}" height="${height}" rx="14" fill="#f5faf7"/><g fill="#173d2f" font-family="system-ui,sans-serif" font-size="15">${s}</g></svg>`;
 return `<div class="adv-stage-grid ${!t.fields.length&&!extra?'adv-scene-only':''}"><div class="adv-scene-wrap">${svg}<p class="adv-scene-caption" aria-live="polite">${esc(summary||t.prompt)}</p></div><div class="adv-controls-panel">${renderFields(t,v)}${extra?`<div class="adv-choice-row">${extra}</div>`:''}</div></div>`;
}
