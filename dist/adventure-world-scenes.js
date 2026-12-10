// Parameterized mathematical models for the additional grades. No evaluated
// strings: graph functions are selected explicitly and use numeric coefficients.
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(x,y,s,attrs='')=>`<text x="${x}" y="${y}" ${attrs}>${E(s)}</text>`;
const R=(x,y,w,h,fill='#dcebe2',attrs='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" ${attrs}/>`;
const L=(a,b,c,d,color='#345d4c',w=2)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${w}"/>`;
const C=(x,y,r,fill='#247b58',attrs='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attrs}/>`;
const F=n=>Number(n).toLocaleString('vi-VN',{maximumFractionDigits:3});
const at=(s,n)=>s?.[n]??0;
const project=([x,y,z])=>[200+20*x-12*y,300-22*z-8*y];
function axes3d(){const o=project([0,0,0]);return L(...o,...project([11,0,0]),'#9db8a8')+L(...o,...project([0,9,0]),'#9db8a8')+L(...o,...project([0,0,10]),'#9db8a8')+T(425,305,'x')+T(80,232,'y')+T(200,65,'z')+T(180,320,'O');}
function hit(action,value,label,body,on=false){return `<g role="button" tabindex="0" aria-label="${E(label)}" aria-pressed="${on}" data-adv-action="${action}" data-adv-val="${E(value)}" class="adv-object">${body}</g>`;}
const set=(key,n,body)=>hit('set',`${key}:${n}`,`Đặt ${key} = ${n}`,body);
const dots=(n,x,y,color='#247b58',size=22,cols=10)=>Array.from({length:Math.max(0,Math.min(100,n))},(_,i)=>C(x+i%cols*size,y+Math.floor(i/cols)*size,Math.max(3,size*.32),color)).join('');
function heading(source){return source?T(260,30,source,'text-anchor="middle" font-size="14"'):'';}
function choiceShapes(v,c){
 return c.shapes.map((shape,i)=>{
  const x=100+i*160,on=v.n===i+1,fill=on?'#efbf59':'#c2ddcd';
  const figure=shape==='circle'?C(x,180,53,fill):shape==='triangle'?`<polygon points="${x},115 ${x-55},225 ${x+55},225" fill="${fill}" stroke="#345d4c"/>`:shape==='rectangle'?R(x-65,140,130,80,fill,'stroke="#345d4c"'):`<rect x="${x-45}" y="135" width="90" height="90" transform="rotate(35 ${x} 180)" fill="${fill}" stroke="#345d4c"/>`;
  return set('n',i+1,figure+T(x,280,`${i+1}${on?' ✓':''}`,'text-anchor="middle"'));
 }).join('');
}
function triangle(c,v){
 let s='',pts;
 if(c.midline){
  pts=[[100,280],[420,280],[260,60]];
  s+=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="#d8ebdf" stroke="#247b58" stroke-width="2"/>`+L(180,170,180+Math.min(8,v.n)*32,170,'#bc6634',5)+T(260,313,'Đáy 10 m','text-anchor="middle"')+T(260,145,`Thanh đang đặt ${v.n} m`,'text-anchor="middle"');
  return s;
 }
 if(c.isosceles){
  const h=80/Math.tan(c.apex*Math.PI/360);
  pts=[[260,60],[180,60+h],[340,60+h]];
  s+=T(260,43,`Đỉnh ${c.apex}°`,'text-anchor="middle"')+T(175,307,`Đáy: ${v.n}°`)+T(330,307,`Đáy: ${v.n}°`);
 }else if(c.included){
  const [a,b]=c.sides,sc=250/Math.max(a,b),angle=c.included*Math.PI/180;
  pts=[[100,280],[100+b*sc,280],[100+a*sc*Math.cos(angle),280-a*sc*Math.sin(angle)]];
  s+=T(170,305,`Cạnh ${b}`)+T(85,150,`Cạnh ${a}`)+T(125,260,`${c.included}°`);
 }else if(c.third){
  const [a,b]=c.sides,d=v.n;
  if(d<=Math.abs(a-b)||d>=a+b)return T(260,85,'Ba thanh chưa khép được tam giác','text-anchor="middle"')+R(70,150,a*35,15,'#6cac87')+R(70,195,b*35,15,'#72a9cd')+R(70,240,Math.min(d,10)*35,15,'#dca267')+T(260,300,`Đang thử cạnh ${d}; hai cạnh cố định ${a}, ${b}`,'text-anchor="middle"');
  const x=(a*a+d*d-b*b)/(2*d),h=Math.sqrt(a*a-x*x),scale=250/Math.max(a,b,d);
  pts=[[140,285],[140+d*scale,285],[140+x*scale,285-h*scale]];
  s+=T(260,320,`Các cạnh: ${a}, ${b}, ${d}`,'text-anchor="middle"');
 }else{
  pts=[[120,280],[360,280],[120,100]];
  s+=T(100,190,'3','text-anchor="middle"')+T(245,310,'4','text-anchor="middle"')+T(250,175,'5','text-anchor="middle"');
  if(c.right||c.ratio)s+=`<path d="M120 263h17v17" fill="none" stroke="#345d4c"/>`;
  if(c.ratio)s+=T(335,268,'α');
 }
 s=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="#d8ebdf" stroke="#247b58" stroke-width="2"/>`+s;
 if(c.pair){
  const scale=c.scale||1;
  s=`<path d="M70 270h72v-54Z" fill="#d8ebdf" stroke="#247b58"/>`+`<path d="M270 270h${(c.scale?v.n:4)*18}v-${54*scale}Z" fill="#c8dfef" stroke="#2879b6"/>`+T(95,300,'3 – 4 – 5')+T(315,300,c.scale?`6 – ${v.n} – 10`:'3 – 4 – 5');
 }
 return s;
}
function solid(c){
 const [a,b,h]=c.dims||[4,3,3],sc=145/Math.max(a,b,h),dx=b*sc*.6,dy=b*sc*.45,w=a*sc,z=h*sc;
 if(c.shape==='cylinder')return `<ellipse cx="260" cy="110" rx="80" ry="25" fill="#d7eaf4" stroke="#2879b6"/><path d="M180 110v150a80 25 0 0 0 160 0V110" fill="#b9dce9" stroke="#2879b6"/><ellipse cx="260" cy="110" rx="80" ry="25" fill="#e8f4f8" stroke="#2879b6"/>`+L(260,110,340,110,'#bc6634',3)+T(280,95,`r=${a}`)+T(355,200,`h=${h}`);
 if(c.shape==='pyramid')return `<polygon points="130,270 320,290 400,230 210,210" fill="#b8d7c6" stroke="#247b58"/><path d="M130 270L260 65 320 290M400 230L260 65 210 210" fill="none" stroke="#247b58" stroke-width="2"/>`+L(260,65,260,250,'#bc6634',3)+T(270,170,`h=${h}`)+T(240,320,`Đáy ${a} × ${b}`,'text-anchor="middle"');
 const x=160,y=280;
 return `<path d="M${x} ${y}h${w}v-${z}h-${w}Z" fill="#9fceb5" stroke="#247b58"/><path d="M${x+w} ${y}l${dx} -${dy}v-${z}l-${dx} ${dy}Z" fill="#5c9d7c" stroke="#247b58"/><path d="M${x} ${y-z}l${dx} -${dy}h${w}l-${dx} ${dy}Z" fill="#d5eadf" stroke="#247b58"/>`+T(x+w/2,307,`${a}`,'text-anchor="middle"')+T(x+w+dx+12,y-dy/2,`${b}`)+T(x-25,y-z/2,`${h}`)+(c.diagonal?L(x,y,x+w+dx,y-z-dy,'#bc6634',3):'');
}
function graph(c,v){
 const range=c.range||5,xmin=c.interval?.[0]??-range,xmax=c.interval?.[1]??range;
 let fn;
 if(c.curve==='quadratic')fn=x=>at(c.coeff,0)*x*x+at(c.coeff,1)*x+at(c.coeff,2);
 else if(c.curve==='cubic')fn=x=>at(c.coeff,0)*x*x*x+at(c.coeff,1)*x*x+at(c.coeff,2)*x+at(c.coeff,3);
 else if(c.curve==='rational')fn=x=>(2*x+1)/(x-3);
 else if(c.curve==='system'||c.curve==='region')fn=x=>5-x;
 else fn=x=>at(c.coeff,0)*x+at(c.coeff,1);
 const samples=Array.from({length:101},(_,i)=>fn(xmin+(xmax-xmin)*i/100)).filter(y=>Number.isFinite(y)&&Math.abs(y)<150);
 const ymin=c.curve==='rational'?-8:Math.min(-4,...samples),ymax=c.curve==='rational'?8:Math.max(6,...samples),px=x=>50+(x-xmin)/(xmax-xmin)*420,py=y=>325-(y-ymin)/(ymax-ymin)*255;
 let s='';
 const path=f=>{
  let d='',open=false;
  for(let i=0;i<=240;i++){
   const x=xmin+(xmax-xmin)*i/240,y=f(x);
   if(!Number.isFinite(y)||y<ymin||y>ymax){open=false;continue;}
   d+=`${open?'L':'M'}${px(x).toFixed(2)} ${py(y).toFixed(2)} `;open=true;
  }return d;
 };
 if(c.curve==='region')s+=`<polygon points="${px(xmin)},${py(ymin)} ${px(xmax)},${py(ymin)} ${px(xmax)},${py(fn(xmax))} ${px(xmin)},${py(fn(xmin))}" fill="#d9ecdf"/>`;
 s+=L(45,py(0),480,py(0),'#92ab9e')+L(px(0),65,px(0),330,'#92ab9e');
 for(let x=Math.ceil(xmin);x<=xmax;x++){if((x-xmin)%Math.max(1,Math.ceil(range/5))===0)s+=T(px(x),py(0)+18,x,'text-anchor="middle" font-size="12"');}
 for(let i=0;i<=4;i++){const y=ymin+(ymax-ymin)*i/4;s+=T(px(0)-8,py(y)+4,F(y),'text-anchor="end" font-size="11"');}
 s+=`<path d="${path(fn)}" fill="none" stroke="#2879b6" stroke-width="3"/>`;
 if(c.curve==='system')s+=`<path d="${path(x=>x-1)}" fill="none" stroke="#247b58" stroke-width="3"/>`;
 if(c.fit)s+=`<path d="${path(x=>v.m*x+v.b)}" fill="none" stroke="#bc6634" stroke-width="3"/>`;
 if(c.tangent||c.query==='derivative'||c.query==='motion'){
  const x=c.at||0,m=c.tangent?v.m:c.query==='motion'?v.velocity:v.n,b=c.tangent?v.b:fn(x)-m*x;
  s+=`<path d="${path(t=>m*t+b)}" fill="none" stroke="#bc6634" stroke-width="3"/>`+C(px(x),py(fn(x)),5,'#247b58');
 }
 if(c.curve==='rational')s+=L(px(v.a),65,px(v.a),330,'#bc6634')+L(50,py(v.b),470,py(v.b),'#bc6634');
 else if(c.roots||c.critical){for(const key of ['a','b'])s+=C(px(v[key]),py(c.critical?fn(v[key]):0),6,'#bc6634');}
 else if(c.hole){s+=C(px(c.hole[0]),py(c.hole[1]),7,'white','stroke="#2879b6" stroke-width="2"')+C(px(c.hole[0]),py(v.n),4,'#bc6634');}
 else if(c.vertex||c.curve==='system')s+=C(px(v.x),py(v.y),7,'#bc6634');
 else if(c.curve==='region')s+=C(px(c.at),py(v.y),7,'#bc6634');
 else if(c.query==='value')s+=C(px(c.at),py(v.n),7,'#bc6634')+L(px(c.at),py(0),px(c.at),py(v.n),'#bc6634');
 return s+T(260,365,'Đường xanh: dữ kiện · cam: vị trí/đường em đặt','text-anchor="middle" font-size="12"');
}

export function renderWorldScene(t,v){
 const k=t.kind.slice(6),c=t.scene||{};
 let s=heading(c.source),caption='';
 const output=()=>Object.entries(v).filter(([key])=>!['selected'].includes(key)).map(([key,value])=>`${t.fields.find(f=>f.key===key)?.label||key}: ${F(value)}`).join(' · ');
 if(k==='count'){
  for(let i=0;i<c.total;i++){const x=90+i%5*85,y=100+Math.floor(i/5)*100,on=v.selected.includes(i);s+=hit('select',i,`Nhặt hạt ${i+1}`,`<ellipse cx="${x}" cy="${y}" rx="23" ry="31" fill="${on?'#247b58':'#dba95e'}"/>`+T(x,y+7,on?'✓':i+1,`text-anchor="middle" fill="${on?'white':'#503618'}" font-size="22"`),on);}
  caption=`Đã nhặt ${v.selected.length} hạt, mỗi hạt chỉ đếm một lần.`;
 }else if(k==='compare'){
  s+=dots(c.a,70,100,'#247b58',40,10)+dots(c.b,70,210,'#2879b6',40,10);
  for(let i=0;i<Math.min(c.a,c.b);i++)s+=L(70+i*40,120,70+i*40,190,'#b7c9bd');
  s+=T(260,315,`${c.a} ${v.n<0?'<':v.n>0?'>':'='} ${c.b}`,'text-anchor="middle" font-size="28"');
 }else if(k==='objects'){
  s+=dots(c.a,50,100,'#247b58',30,12)+T(30,65,`Ban đầu: ${c.a}`);
  if(c.mode==='take')for(let i=0;i<c.b;i++){const x=50+i%12*30,y=100+Math.floor(i/12)*30;s+=L(x-9,y-9,x+9,y+9,'#bc6634',4);}
  else s+=dots(c.b,50,200,'#2879b6',30,12)+T(30,168,`Thêm: ${c.b}`);
  s+=set('n',Math.min(t.fields[0].max,v.n+1),R(65,285,390,55,'#f7e8bf','rx="10"')+T(260,320,`Em đặt ${v.n} · Bấm khay để thêm 1`,'text-anchor="middle"'));
 }else if(k==='shapes')s+=choiceShapes(v,c);
 else if(k==='place'||k==='digits'){
  if(v.a!==undefined){
   const keys=['a','b','c'].filter(key=>v[key]!==undefined),value=keys.reduce((n,key)=>n*10+v[key],0);
   keys.forEach((key,i)=>{const x=85+i*145;s+=set(key,(v[key]+1)%10,R(x,105,115,100,'#dcebe2','stroke="#345d4c" rx="10"')+T(x+57,170,v[key],'text-anchor="middle" font-size="36"'));});
   s+=T(260,255,`Mô hình đang ghép: ${F(value)}`,'text-anchor="middle"');
   if(keys.length===2)s+=dots(v.a,75,302,'#247b58',25,10)+T(75,285,'Bó chục')+dots(v.b,75,350,'#bc6634',25,10);
  }else s+=T(260,145,F(v.n*(c.multiplier||1)),'text-anchor="middle" font-size="42"')+T(260,235,`Phiếu cần đọc: ${c.source||F(c.target)}`,'text-anchor="middle"');
  caption='Bấm từng thẻ chữ số hoặc dùng nút để chỉnh hàng; vị trí chữ số làm thay đổi giá trị.';
 }else if(k==='groups'){
  const groups=c.capacity?v.n:c.divide?(c.groups||v.n):c.groups,each=c.divide&&c.groups?v.n:c.each;
  const unit=c.source?.includes('nghìn')?'nghìn':c.capacity?'chỗ':'vật';
  for(let i=0;i<Math.min(16,groups||0);i++){
   const x=50+i%4*118,y=75+Math.floor(i/4)*65;
   s+=R(x,y,105,52,'#e3efe7','stroke="#8bb39b" rx="7"');
   if(unit!=='nghìn')for(let j=0;j<Math.min(10,each||0);j++)s+=C(x+20+j%5*16,y+12+Math.floor(j/5)*13,4,c.capacity&&i*each+j>=c.total?'#d1d7d3':'#247b58');
   s+=T(x+52,y+(unit==='nghìn'?33:46),`${each??0} ${unit}${each>10?' …':''}`,'text-anchor="middle" font-size="12"');
  }
  caption=`${groups||0} nhóm × ${each||0} · ${c.total?`Tổng vật: ${c.total}`:`Tổng em đặt: ${v.n}`}`;
 }else if(k==='machine'){
  const tokens=c.tokens||[c.source||'Dữ kiện'];
  tokens.slice(0,3).forEach((token,i)=>{s+=R(45+i*155,90,135,75,'#dcebe2','rx="12" stroke="#247b58"')+T(112+i*155,134,token,'text-anchor="middle"');if(i<2)s+=T(187+i*155,135,'→','text-anchor="middle"');});
  s+=set('n',Math.min(t.fields[0].max,v.n+1),R(145,230,230,75,'#fff0c9','rx="14" stroke="#bc6634"')+T(260,278,F(v.n),'text-anchor="middle" font-size="30"'));
 }else if(k==='ruler'){
  const max=c.maxScale||(c.length<=20?Math.max(10,c.length+3):Math.ceil(c.length/50)*50),px=n=>50+n/max*420,tick=max>20?Math.ceil(max/8/10)*10:1;
  s+=R(50,215,420,45,'#f9e9be','stroke="#ad8d46"')+L(50,140,px(c.length),140,'#247b58',12)+T(50,105,'Dây/vật mẫu');
  for(let n=0;n<=max;n+=tick)s+=set('n',n,L(px(n),215,px(n),230)+T(px(n),250,n,'text-anchor="middle" font-size="12"'));
  s+=L(px(v.n),125,px(v.n),265,'#bc6634',3);
  caption=`Vạch đo em đặt: ${v.n}; đầu mẫu ở vạch 0.`;
 }else if(k==='clock'){
  s+=C(260,195,130,'#fff','stroke="#247b58" stroke-width="3"');
  for(let h=0;h<12;h++){const a=h*Math.PI/6-Math.PI/2,x=260+110*Math.cos(a),y=195+110*Math.sin(a);s+=set('hour',h,C(x,y-5,16,'transparent')+T(x,y+2,h||12,'text-anchor="middle" font-size="20"'));}
  const a=(v.hour+v.minute/60)*Math.PI/6-Math.PI/2,b=v.minute*Math.PI/30-Math.PI/2;
  s+=L(260,195,260+70*Math.cos(a),195+70*Math.sin(a),'#247b58',6)+L(260,195,260+100*Math.cos(b),195+100*Math.sin(b),'#bc6634',3)+C(260,195,6,'#173d2f');
  caption=`Đồng hồ em đặt: ${v.hour||12}:${String(v.minute).padStart(2,'0')}. Kim dài chỉ phút, kim ngắn chỉ giờ.`;
 }else if(k==='tank'){
  const h=Math.min(1,Math.max(0,v.n/c.capacity))*220;
  s+=R(140,80,240,220,'#eef7fb','stroke="#2879b6" stroke-width="3"')+R(143,300-h,234,h,'#82c4e0')+T(260,332,`${v.n} lít / sức chứa ${c.capacity} lít`,'text-anchor="middle"');
 }else if(k==='chance'){
  s+=R(100,100,320,150,'#f7e5bc','rx="16" stroke="#ab8c49"')+dots(c.red,145,150,'#bc6634',45,6)+dots(c.blue,145,210,'#2879b6',45,6)+T(260,295,'Hộp chỉ có những thẻ được vẽ ở đây','text-anchor="middle"');
 }else if(k==='pictograph'){
  for(let i=0;i<c.icons;i++)s+=T(90+i*95,180,'●','font-size="55" fill="#247b58"');
  s+=T(260,265,`1 hình = ${c.scale} quả`,'text-anchor="middle"');
 }else if(k==='balance'){
  const amount=c.a*v.x+c.b,tilt=Math.max(-12,Math.min(12,(amount-c.rhs)/2));
  s+=`<path d="M235 315L260 130L285 315Z" fill="#c6a968"/><g transform="translate(260 135) rotate(${tilt})"><path d="M-150 0h300M-150 0v70m300-70v70" stroke="#96713d" stroke-width="4" fill="none"/><path d="M-190 70Q-150 105-110 70Z M110 70Q150 105 190 70Z" fill="#e4c788"/>${T(-150,60,`${F(amount)}`,'text-anchor="middle"')}${T(150,60,`${c.rhs}`,'text-anchor="middle"')}</g>`;
  caption=c.source||`${c.a} × x + ${c.b} = ${c.rhs}; em đặt x=${v.x}.`;
 }else if(k==='division'){
  s+=R(60,90,400,70,'#e0eee5','rx="10"')+T(260,132,`${c.total} = ${c.divisor} × ${v.q} + ${v.r}`,'text-anchor="middle" font-size="23"')+T(260,210,`Số vật mô hình: ${c.divisor*v.q+v.r}`,'text-anchor="middle"')+T(260,270,`Số dư phải từ 0 đến ${c.divisor-1}`,'text-anchor="middle"');
 }else if(k==='rectangle'){
  const w=c.optimization?v.x:c.width,h=c.optimization?20-v.x:c.height,scale=Math.min(330/Math.max(w,1),210/Math.max(h,1));
  s+=R(260-w*scale/2,190-h*scale/2,w*scale,h*scale,'#d5e9dd','stroke="#247b58" stroke-width="3"')+T(260,320,`${F(w)} × ${F(h)} ${c.optimization?'m':''}`,'text-anchor="middle"');
  if(w*h<=100&&Number.isInteger(w)&&Number.isInteger(h)){
   for(let i=1;i<w;i++)s+=L(260-w*scale/2+i*scale,190-h*scale/2,260-w*scale/2+i*scale,190+h*scale/2,'#abc8b7',1);
   for(let i=1;i<h;i++)s+=L(260-w*scale/2,190-h*scale/2+i*scale,260+w*scale/2,190-h*scale/2+i*scale,'#abc8b7',1);
  }
 }else if(k==='diamond'||k==='parallelogram'){
  if(k==='diamond')s+=`<polygon points="260,70 420,190 260,310 100,190" fill="#d5e9dd" stroke="#247b58"/>`+L(100,190,420,190,'#bc6634')+L(260,70,260,310,'#2879b6')+T(270,112,`d₁=${c.d1}`)+T(330,215,`d₂=${c.d2}`);
  else s+=`<polygon points="100,270 380,270 440,100 160,100" fill="#d5e9dd" stroke="#247b58"/>`+T(250,300,`Cạnh ${c.width}`,'text-anchor="middle"')+T(95,175,`Cạnh ${c.side}`);
 }else if(k==='fraction'||k==='fractionCompare'){
  if(k==='fractionCompare'){
   [c.a,c.b].forEach((n,row)=>{for(let i=0;i<c.d;i++)s+=R(60+i*400/c.d,100+row*95,400/c.d-2,55,i<n?(row?'#2879b6':'#247b58'):'#eef5f0','stroke="#9db8a8"');});
   s+=T(260,310,`${c.a}/${c.d} ${v.n<0?'<':v.n>0?'>':'='} ${c.b}/${c.d}`,'text-anchor="middle" font-size="25"');
  }else{
   const d=c.total||v.d||c.denominator||1,n=v.n,ratio=n/d;
   if(n<0){
    s+=L(60,180,460,180,'#345d4c',3)+L(260,180,260-Math.min(1,Math.abs(ratio))*200,180,'#bc6634',7)+C(260-Math.min(1,Math.abs(ratio))*200,180,7,'#bc6634');
    for(let i=-d;i<=d;i++)s+=L(260+i/d*200,173,260+i/d*200,187);
    s+=T(60,215,'−1','text-anchor="middle"')+T(260,215,'0','text-anchor="middle"')+T(460,215,'1','text-anchor="middle"')+T(260,285,`Điểm em đặt: ${n}/${d}`,'text-anchor="middle" font-size="22"');
    return {body:s,caption:Math.abs(ratio)>1?'Khung trục đang hiển thị từ −1 tới 1; giá trị em đặt nằm ngoài khung.':'Một đơn vị chia thành các phần bằng nhau; số âm nằm bên trái 0.'};
   }
   if(ratio>1){
    for(let row=0;row<Math.min(3,Math.ceil(ratio));row++){s+=R(60,90+row*70,400,50,'#eef5f0','stroke="#9db8a8"')+R(60,90+row*70,400*Math.min(1,ratio-row),50,'#66a987');for(let i=1;i<d;i++)s+=L(60+i*400/d,90+row*70,60+i*400/d,140+row*70,'#9db8a8');}
    s+=T(260,330,`Phần em đặt: ${n}/${d}`,'text-anchor="middle" font-size="22"');
    return {body:s,caption:`Mỗi thanh là một đơn vị đầy đủ.${ratio>3?' Khung chỉ hiển thị ba đơn vị đầu.':''}`};
   }
   s+=R(60,145,400,70,'#eef5f0','stroke="#9db8a8"');
   if(n>=0)s+=R(60,145,Math.min(400,400*ratio),70,'#66a987');
   else s+=R(260-Math.min(200,Math.abs(ratio)*200),145,Math.min(200,Math.abs(ratio)*200),70,'#c68a68')+L(260,125,260,235,'#345d4c');
   if(d<=20)for(let i=1;i<d;i++)s+=L(60+i*400/d,145,60+i*400/d,215,'#9db8a8');
   s+=T(260,285,c.total?`Em lấy ${n} vật trong tổng ${d}`:`Phần em đặt: ${n}/${d}`,'text-anchor="middle" font-size="22"');
   if(Math.abs(ratio)>1)caption=`Phân số ${n}/${d} vượt một đơn vị; thanh chỉ biểu diễn tối đa một đơn vị trên khung này.`;
  }
 }else if(k==='chart'||k==='statistics'){
  const values=c.weights||c.values,max=Math.max(...values,1),cols=values.length,w=350/cols;
  values.forEach((n,i)=>{const x=85+i*w,h=200*n/max;s+=R(x,290-h,w*.65,h,['#247b58','#2879b6','#bc6634'][i%3])+T(x+w*.325,280-h,n,'text-anchor="middle"')+T(x+w*.325,315,c.weights?`Giữa ${c.values[i]}`:c.labels?.[i]||`Nhóm ${i+1}`,'text-anchor="middle" font-size="12"');});
  if(c.mean||v.mean!==undefined){const mean=v.mean??v.n;s+=T(260,60,`Mức trung bình em đặt: ${mean}`,'text-anchor="middle"');}
  caption=c.weights?'Cột là tần số; nhãn dưới cột là trung điểm nhóm. Kết quả từ bảng ghép nhóm là ước lượng.':'Số trên cột là dữ liệu gốc, em đọc đúng nhóm và đơn vị.';
 }else if(k==='numberline'||k==='interval'){
  const range=c.range||10,px=n=>260+n/range*210,y=200;
  s+=L(40,y,480,y);
  const tick=range>10?2:1;
  for(let n=-range;n<=range;n+=tick)s+=L(px(n),y-5,px(n),y+5)+T(px(n),y+25,n,'text-anchor="middle" font-size="12"');
  if(k==='numberline')s+=C(px(c.point),y,6,'#2879b6')+T(px(c.point),y-25,`Điểm ${c.point}`,'text-anchor="middle"')+(c.source?C(px(v.n),y,9,'none','stroke="#bc6634" stroke-width="3"'):L(px(0),y+60,px(Math.min(range,Math.abs(v.n))),y+60,'#bc6634',5))+T(260,310,`${c.source?'Giá trị':'Khoảng cách'} em đặt: ${v.n}`,'text-anchor="middle"');
  else if(c.domain){s+=C(px(v.excluded),y,8,'white','stroke="#bc6634" stroke-width="3"')+L(px(v.bound),y+70,480,y+70,'#247b58',5)+C(px(v.bound),y+70,6,'#247b58');caption='Trên: điểm loại của f; dưới: miền x≥biên của g.';}
  else if(v.low!==undefined){s+=L(px(v.low),y,px(v.high),y,'#bc6634',6)+C(px(v.low),y,7,c.strict?'white':'#bc6634','stroke="#bc6634" stroke-width="3"')+C(px(v.high),y,7,c.strict?'white':'#bc6634','stroke="#bc6634" stroke-width="3"');if(c.segments)c.segments.forEach((p,i)=>{s+=L(px(p[0]),90+i*35,px(p[1]),90+i*35,i?'#247b58':'#2879b6',5);});}
  else{s+=L(px(v.bound),y,v.side>0?480:v.side<0?40:px(v.bound),y,'#bc6634',5)+C(px(v.bound),y,7,c.strict?'white':'#bc6634','stroke="#bc6634" stroke-width="3"');}
 }else if(k==='ratio'){
  const total=Math.max(c.total,v.a+v.b,1),width=390/total;
  s+=R(60,100,v.a*width,65,'#247b58')+R(60+v.a*width,100,v.b*width,65,'#2879b6')+T(260,220,`A=${v.a}, B=${v.b}; tổng em đặt ${v.a+v.b}`,'text-anchor="middle"')+T(260,270,`Phiếu tổng: ${c.total}`,'text-anchor="middle"');
 }else if(k==='inverse'){
  s+=dots(c.people,65,100,'#247b58',29,12)+dots(c.newPeople,65,200,'#2879b6',29,12)+T(260,55,`${c.people} người × ${c.days} ngày = lượng công việc cố định`,'text-anchor="middle" font-size="14"')+T(260,300,`${c.newPeople} người × ${v.n} ngày = ${c.newPeople*v.n} người-ngày`,'text-anchor="middle"');
 }else if(k==='triangle')s+=triangle(c,v);
 else if(k==='angle'){
  if(c.parallel){
   const a=c.given*Math.PI/180,b=v.n*Math.PI/180;
   s+=L(70,120,460,120,'#2879b6',3)+L(70,240,460,240,'#2879b6',3)+L(200-60*Math.cos(a),240+60*Math.sin(a),200+200*Math.cos(a),240-200*Math.sin(a),'#247b58',3)+L(200,240,200+100*Math.cos(b),240-100*Math.sin(b),'#bc6634',5)+T(270,105,`${c.given}°`)+T(330,160,'Song song')+T(260,330,`Góc đồng vị em đặt: ${v.n}°`,'text-anchor="middle"');
   return {body:s,caption:'Đường cắt đi qua cả hai đường song song. Tia cam kiểm vị trí của góc đồng vị ở giao điểm dưới.'};
  }
  const x=190,y=275,r=150,angle=v.n*Math.PI/180;
  s+=L(x,y,x+r,y)+L(x,y,x+r*Math.cos(angle),y-r*Math.sin(angle),'#bc6634',4)+T(260,65,`Góc em đặt ${v.n}°`,'text-anchor="middle" font-size="24"');
  const a=(c.given||0)*Math.PI/180;s+=L(x,y,x+r*Math.cos(a),y-r*Math.sin(a),'#247b58',2);
  for(let n=0;n<=180;n+=30){const a=n*Math.PI/180;s+=set('n',n,C(x+r*Math.cos(a),y-r*Math.sin(a),15,'transparent')+T(x+(r+16)*Math.cos(a),y-(r+16)*Math.sin(a),n,'text-anchor="middle" font-size="12"'));}
  if(c.parallel)s+=L(75,120,445,120,'#2879b6')+L(75,220,445,220,'#2879b6')+T(390,150,'Hai đường song song','font-size="10"');
 }else if(k==='algebraTiles'){
  if(c.square){s+=R(80,80,180,180,'#a5d0ba','stroke="#345d4c"')+R(260,80,70,180,'#a6cce5','stroke="#345d4c"')+R(80,260,180,70,'#a6cce5','stroke="#345d4c"')+R(260,260,70,70,'#e8c278','stroke="#345d4c"')+T(170,175,'x²','text-anchor="middle" font-size="30"')+T(290,175,'3x','text-anchor="middle"')+T(160,302,'3x','text-anchor="middle"')+T(295,302,'9','text-anchor="middle"');}
  else if(c.difference){s+=R(150,70,200,200,'#a5d0ba','stroke="#345d4c"')+R(350-Math.min(v.n,6)*25,270-Math.min(v.n,6)*25,Math.min(v.n,6)*25,Math.min(v.n,6)*25,'#dfb18d','stroke="#bc6634"')+T(200,135,'x²')+T(315,250,`${v.n}²`,'text-anchor="middle"')+T(260,310,`x² − ${c.difference} = (x − ${v.n})(x + ${v.n})`,'text-anchor="middle"')+T(260,350,'Hình cắt minh họa với x>3; đẳng thức đúng với mọi x','text-anchor="middle" font-size="12"');}
  else{(c.terms||[1,1]).forEach((n,i)=>{const x=55+i*85,h=n*22,term=c.terms?.length===5?['1','x','x²','x³','x⁴'][i]:c.symbol||'x²';s+=R(x,280-h,70,h,i%2?'#a6cce5':'#a5d0ba','stroke="#345d4c"')+T(x+35,270-h,n,'text-anchor="middle"')+T(x+35,320,term,'text-anchor="middle"');});}
 }else if(k==='solid')s+=solid(c);
 else if(k==='graph')s+=graph(c,v);
 else if(k==='circle'){
  const cx=260,cy=200,r=110;
  s+=C(cx,cy,r,'#e4f1e9','stroke="#247b58" stroke-width="2"');
  if(c.chord){const dy=c.distance/c.radius*r,half=Math.sqrt(c.radius**2-c.distance**2)/c.radius*r;s+=L(cx-half,cy-dy,cx+half,cy-dy,'#2879b6',4)+L(cx,cy,cx,cy-dy,'#bc6634',3)+L(cx,cy,cx+half,cy-dy,'#247b58')+T(cx+10,cy-15,`${c.distance}`)+T(cx+half/2+15,cy-dy/2,`r=${c.radius}`);}
  else{const angle=c.central*Math.PI/180,a=[cx+r*Math.cos(-angle/2),cy+r*Math.sin(-angle/2)],b=[cx+r*Math.cos(angle/2),cy+r*Math.sin(angle/2)],p=[cx-r,cy];s+=L(cx,cy,...a)+L(cx,cy,...b)+L(...p,...a,'#2879b6')+L(...p,...b,'#2879b6')+T(cx+22,cy,`${c.central}°`)+T(p[0]-15,p[1]+3,'C')+T(a[0]+8,a[1],'A')+T(b[0]+8,b[1],'B');}
 }else if(k==='polygon'){
  const pts=Array.from({length:c.sides},(_,i)=>[260+115*Math.cos(i*2*Math.PI/c.sides),200-115*Math.sin(i*2*Math.PI/c.sides)]);
  s+=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="#d5e9dd" stroke="#247b58"/>`;
  const a=v.n*Math.PI/180;s+=L(260,200,375,200)+L(260,200,260+115*Math.cos(a),200-115*Math.sin(a),'#bc6634',4)+C(260,200,5);
 }else if(k==='coordinateCircle'){
  const px=x=>260+x*14,py=y=>190-y*14;
  s+=L(70,py(0),450,py(0),'#9eb9a9')+L(px(0),50,px(0),330,'#9eb9a9')+C(px(c.center[0]),py(c.center[1]),c.radius*14,'none','stroke="#2879b6" stroke-width="3"')+C(px(v.x),py(v.y),Math.min(v.r,8)*14,'none','stroke="#bc6634" stroke-width="2"')+C(px(v.x),py(v.y),5,'#bc6634');caption='Xanh: vòng phủ theo dữ kiện; cam: tâm và bán kính em đặt.';
  for(let i=-8;i<=8;i+=2)s+=T(px(i),py(0)+18,i,'text-anchor="middle" font-size="11"')+(i?T(px(0)-10,py(i)+3,i,'text-anchor="end" font-size="11"'):'');
 }else if(k==='conic'){
  const px=x=>260+x*24,py=y=>200-y*24;
  s+=L(60,200,460,200,'#adc7b7')+L(260,50,260,335,'#adc7b7');
  if(c.parabola){let d='';for(let y=-5;y<=5;y+=.1)d+=`${d?'L':'M'}${px(y*y/(2*c.p))} ${py(y)} `;s+=`<path d="${d}" fill="none" stroke="#2879b6" stroke-width="3"/>`+C(px(v.focus),py(0),6,'#bc6634')+L(px(v.directrix),55,px(v.directrix),330,'#bc6634',2);}
  else s+=`<ellipse cx="260" cy="200" rx="${c.a*24}" ry="${c.b*24}" fill="#e5f1e9" stroke="#2879b6" stroke-width="3"/>`+C(px(v.n),200,6,'#bc6634')+C(px(-v.n),200,6,'#bc6634')+T(260,330,`Tiêu điểm em đặt: (±${v.n};0)`,'text-anchor="middle"');
 }else if(k==='combinations'){
  s+=dots(c.total,95,110,'#247b58',80,5)+T(260,205,'Không phân vai: cặp {A,B} = {B,A}','text-anchor="middle"')+T(260,265,'Trưởng/phó: (A,B) khác (B,A)','text-anchor="middle"');
 }else if(k==='trig'){
  s+=C(260,190,115,'#e8f3ed','stroke="#247b58" stroke-width="2"')+L(110,190,410,190,'#a0bdab')+L(260,45,260,335,'#a0bdab');
  const a=c.angle*Math.PI/180,x=260+115*Math.cos(a),y=190-115*Math.sin(a);s+=L(260,190,x,y,'#bc6634',3)+L(x,y,x,190,'#2879b6',3)+C(x,y,6,'#bc6634')+T(365,175,`${c.angle}°`);
  if(c.roots)s+=T(260,360,'Đoạn kín: 0 → π → 2π','text-anchor="middle"');
 }else if(k==='sequence'){
  const values=Array.from({length:c.count},(_,i)=>i===c.count-1?v.n:c.ratio?c.first*c.ratio**i:c.first+c.difference*i),max=Math.max(1,...values);
  values.forEach((n,i)=>{const x=65+i*85,h=n/max*200;s+=R(x,295-h,55,h,i===values.length-1?'#bc6634':'#247b58')+T(x+27,285-h,n,'text-anchor="middle"')+T(x+27,320,`u${i+1}`,'text-anchor="middle"');});
 }else if(k==='limit'){
  const value=n=>(c.numerator[0]*n+c.numerator[1])/(c.denominator[0]*n+c.denominator[1]);
  for(let n=1;n<=10;n++){const x=50+n*40,y=300-value(n)*110;s+=C(x,y,4,'#2879b6');}
  const candidate=v.n/v.d;s+=L(50,Math.max(60,300-candidate*110),470,Math.max(60,300-candidate*110),'#bc6634',2)+T(260,55,`Giới hạn em đặt ${v.n}/${v.d}`,'text-anchor="middle"');caption='Các điểm là những số hạng đầu; đường cam là giới hạn em thử đặt.';
 }else if(k==='exponential'){
  const max=c.log?5:32,xmin=c.log?1.05:-3,xmax=c.log?12:4,fn=x=>c.log?Math.log(x+c.offset)/Math.log(c.base):c.base**(x+c.offset),px=x=>70+(x-xmin)/(xmax-xmin)*380,py=y=>310-y/max*220;
  let d='';for(let i=0;i<=100;i++){const x=xmin+(xmax-xmin)*i/100,y=fn(x);if(y>=0&&y<=max)d+=`${d?'L':'M'}${px(x)} ${py(y)} `;}
  s+=L(60,310,470,310)+`<path d="${d}" fill="none" stroke="#2879b6" stroke-width="3"/>`+L(70,py(c.target),450,py(c.target),'#247b58');
  const y=fn(v.x);if(Number.isFinite(y)&&y>=0&&y<=max)s+=C(px(v.x),py(y),7,'#bc6634');else caption='Giá trị em đặt chưa nằm trong miền/khung quan sát; kiểm điều kiện của biểu thức.';
  s+=T(260,45,c.log?`log₂(x−1) cần đạt ${c.target}`:`2^(x+1) cần đạt ${c.target}`,'text-anchor="middle"');
 }else if(k==='space'){
  if(c.plane){
   const o=project([0,0,0]),a=project([9,0,0]),b=project([0,4.5,0]),d=project([0,0,4.5]),h=project([1,2,2]);
   s+=axes3d()+`<polygon points="${a} ${b} ${d}" fill="#b9dcea" fill-opacity=".7" stroke="#2879b6" stroke-width="2"/>`+L(...o,...h,'#bc6634',4)+C(...h,5,'#bc6634')+T(260,35,'x + 2y + 2z − 9 = 0','text-anchor="middle"')+T(210,225,'H(1;2;2)')+T(370,330,'(9;0;0)')+T(85,270,'(0;4,5;0)','font-size="12"')+T(208,190,'(0;0;4,5)','font-size="12"');
   return {body:s,caption:'OH theo pháp tuyến (1;2;2), H thuộc mặt phẳng. Khoảng cách tính bằng tọa độ, không đo hình phối cảnh.'};
  }
  if(c.point){
   const a=project(c.point),m=project([v.x,v.y,v.z]),start=project(c.point.map((p,i)=>p-c.direction[i])),end=project(c.point.map((p,i)=>p+3*c.direction[i]));
   s+=axes3d()+L(...start,...end,'#2879b6',3)+C(...a,6,'#247b58')+C(...m,7,'#bc6634')+T(a[0]-8,a[1]-14,'A(1;2;3)')+T(m[0]+8,m[1]-12,`M(${v.x};${v.y};${v.z})`)+T(260,35,'M = A + 2u, u=(2;0;−1)','text-anchor="middle"');
   return {body:s,caption:'Cả ba tọa độ dùng cùng t=2. Đường xanh là tuyến tham số; cam là vị trí em đang đặt.'};
  }
  const p=[[140,290],[320,290],[385,225],[205,225],[140,140],[320,140],[385,75],[205,75]],edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  edges.forEach(([i,j])=>{s+=L(...p[i],...p[j],i===0&&j===1?'#bc6634':i===2&&j===6?'#2879b6':'#6f9c83',2);});
  p.forEach(([x,y],i)=>{s+=T(x-12,y+(i<4?20:-10),['A','B','C','D','A′','B′','C′','D′'][i]);});
  caption=c.plane?'Sơ đồ minh họa không gian; khoảng cách được tính từ phương trình và pháp tuyến.':c.point?'Tính từng tọa độ theo cùng tham số t, không đọc tọa độ từ hình phối cảnh.':'Các cạnh được đặt tên; quan hệ hình học phải dựa vào giả thiết, không suy từ góc nhìn.';
 }else if(k==='vector'){
  if(c.dimension===3){
   const o=project([0,0,0]),p=project(c.u),a=project([c.u[0],0,0]),b=project([c.u[0],c.u[1],0]);
   s+=axes3d()+L(...o,...a,'#bbc8c0')+L(...a,...b,'#bbc8c0')+L(...b,...p,'#bbc8c0')+L(...o,...p,'#247b58',4)+C(...p,6,'#247b58')+T(p[0]+12,p[1]-12,'u=(2;3;6)')+T(260,35,'Độ dài trong Oxyz dùng đủ ba thành phần','text-anchor="middle"');
   return {body:s,caption:'Hình là phối cảnh. Tính độ dài từ ba tọa độ, không đo độ dài mũi tên chiếu trên màn hình.'};
  }
  const origin=[180,230],sc=35,u=c.u.slice(0,2),vv=c.v;
  s+=L(60,230,460,230,'#a8c1b1')+L(180,70,180,325,'#a8c1b1')+L(...origin,origin[0]+u[0]*sc,origin[1]-u[1]*sc,'#247b58',4)+T(origin[0]+u[0]*sc+8,origin[1]-u[1]*sc,'u');
  if(vv)s+=L(...origin,origin[0]+vv[0]*sc,origin[1]-vv[1]*sc,'#2879b6',4)+T(410,310,`v=(${vv.join(';')})`,'text-anchor="end"');
  if(c.dimension===3)caption='Hình biểu diễn hai thành phần đầu; độ dài không gian phải tính đủ (2;3;6), không đo hình chiếu.';
 }else if(k==='integral'){
  if(c.antiderivative){
   const px=x=>90+x/3*340,py=y=>310-(y+4)/18*240;
   let d='';for(let i=0;i<=120;i++){const x=i/40,y=x*x+v.c;if(y>=-4&&y<=14)d+=`${d?'L':'M'}${px(x)} ${py(y)} `;}
   s+=L(70,py(0),455,py(0),'#9eb9a9')+L(90,55,90,330,'#9eb9a9')+`<path d="${d}" fill="none" stroke="#2879b6" stroke-width="3"/>`+C(px(1),py(3),7,'#247b58')+T(px(1)+12,py(3),'(1;3)')+T(260,45,`F đang thử: x² + (${v.c})`,'text-anchor="middle"')+T(260,350,`F(1) đang là ${1+v.c}; điều kiện cần 3`,'text-anchor="middle"');
   return {body:s,caption:'Đạo hàm F′=2x không đổi khi dịch đồ thị F lên/xuống. Điểm (1;3) giúp xác định C.'};
  }
  const upper=c.upper||2,power=c.power||1,coef=c.coefficient||1,fn=x=>coef*x**power,max=Math.max(4,fn(upper)),px=x=>90+x/upper*340,py=y=>310-y/max*230;
  let curve=`M${px(0)} ${py(0)}`;
  for(let i=0;i<=100;i++){const x=upper*i/100;curve+=`L${px(x)} ${py(fn(x))}`;}
  s+=`<path d="${curve}L${px(upper)} ${py(0)}Z" fill="#d7e9df"/><path d="${curve}" fill="none" stroke="#247b58" stroke-width="3"/>`+L(70,310,450,310)+L(90,55,90,320);
  if(v.panels){for(let i=0;i<v.panels;i++){const x=upper*i/v.panels,dx=upper/v.panels,h=fn(x)/max*230;s+=R(px(x),310-h,340/v.panels,h,'#f1bf54','fill-opacity=".5" stroke="#aa8b3f"');}}
  s+=T(90,338,'0','text-anchor="middle"')+T(430,338,upper,'text-anchor="middle"')+T(260,55,`y=${coef===1?'':coef}x${power===2?'²':''}`,'text-anchor="middle"');
  caption=c.antiderivative?'Diện tích biến đổi theo x; điều kiện ban đầu xác định hằng số của nguyên hàm.':c.rotation?'Miền tô là diện tích. Quay quanh Ox cần bình phương bán kính để tính thể tích.':'Các dải vàng là xấp xỉ trái; lời giải chính xác dùng nguyên hàm và hai cận.';
 }else if(k==='probability'){
  const total=c.counts.reduce((a,b)=>a+b,0),scale=400/total;
  let x=60;c.counts.forEach((n,i)=>{s+=R(x,120,n*scale,75,i?'#d2ad63':'#69ac87','stroke="white"')+T(x+n*scale/2,165,n,'text-anchor="middle"');x+=n*scale;});
  s+=T(260,240,`Tổng kết quả/lượt trong bảng: ${total}`,'text-anchor="middle"')+T(260,295,`Tỉ số em đặt: ${v.n}/${v.d}`,'text-anchor="middle"');
  caption=c.bayes?'Đã biết sản phẩm lỗi: mẫu số chỉ gồm toàn bộ 32 sản phẩm lỗi, không phải 1.000 sản phẩm.':'Bảng chỉ có nghĩa theo luật đã nêu: phân biệt dữ liệu thực nghiệm và kết quả đồng khả năng.';
 }
 return {body:s,caption:caption||output()};
}
