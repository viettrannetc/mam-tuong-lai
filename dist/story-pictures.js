// Only authored labels and the givens go in an opening picture. No worked values.
const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const shape=(description,art,h=164)=>`<div class="story-art"><svg viewBox="0 0 300 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${description}" font-family="Arial, sans-serif" font-size="15" fill="#1c463b" stroke-linecap="round" stroke-linejoin="round">${art}</svg></div>`;
const t=(x,y,label,size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600">${label}</text>`;
const line=(d,color='#245746',w=2)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const rect=(x,y,w,h,fill='#fff',stroke='#8db7aa',r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
const dot=(x,y,r,fill='#dceee5')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const icons=(symbol,n,y,step=35,size=25)=>row(n,i=>t(150+(i-(n-1)/2)*step,y,symbol,size));
const strip=(labels,background='#fff')=>labels.map((v,i)=>{
 const x=150+(i-(labels.length-1)/2)*Math.min(84,275/labels.length),w=Math.min(76,265/labels.length);
 return rect(x-w/2,45,w,52,background)+t(x,77,v);
}).join('');
const two=(left,right,caption)=>shape(`${left}. ${right}. ${caption}`,rect(10,14,133,62,'#dcefed')+rect(157,14,133,62,'#fff3d5')+t(76,51,left)+t(223,51,right)+t(150,111,caption),132);
const clock=(cx,cy,h,m)=>{
 const hand=(a,len,c)=>line(`M${cx} ${cy}l${Math.sin(a)*len} ${-Math.cos(a)*len}`,c,3.3);
 return dot(cx,cy,56,'#a2beb2')+dot(cx,cy,54,'white')+row(12,i=>t(cx+44*Math.sin(i*Math.PI/6),cy-44*Math.cos(i*Math.PI/6)+4,i||12,12))+hand((h+m/60)*Math.PI/6,25,'#144b36')+hand(m*Math.PI/30,35,'#bc5539')+dot(cx,cy,4,'#144b36');
};
const sticks=x=>row(10,i=>line(`M${x+4*i} 36v80`,i%2?'#c9752b':'#eeb757',3))+rect(x-2,69,40,10,'#699cac','#296278',3);
const seats=(r,c)=>row(r,i=>row(c,j=>rect(150+(j-c/2)*24+3,10+i*20,18,15,'#a9cfbf','#508876',3)));
const baseBox=(w,h)=>shape(`Hình chữ nhật dài ${w} cm, rộng ${h} cm.`,rect(52,34,175,175*h/w,'#e1f2ec','#285b4e',0)+t(140,22,w+' cm')+t(258,39+87.5*h/w,h+' cm'),52+175*h/w);
export function storyPicture(id){
 switch(id){
  case 'G01T01':return shape('Trên đĩa có ba quả dâu. Trên lá có hai quả.',
   '<ellipse cx="82" cy="73" rx="69" ry="50" fill="#e7f1fa" stroke="#94b8cb" stroke-width="2"/><ellipse cx="82" cy="73" rx="55" ry="38" fill="white"/>'+
   '<path d="M167 109Q165 27 284 29Q290 124 167 109Z" fill="#c2e7ad" stroke="#74aa61" stroke-width="2"/>'+line('M157 119L274 39','#74aa61')+
   t(59,74,'🍓',29)+t(103,74,'🍓',29)+t(81,101,'🍓',29)+t(204,94,'🍓',29)+t(246,74,'🍓',29)+t(82,148,'Trên đĩa')+t(221,148,'Trên lá'));
  case 'G01T02':return shape('Sáu bạn và bốn cốc.',icons('🙂',6,54,40,29)+icons('🥛',4,118,40,30),144);
  case 'G01T03':return shape('Bốn thỏ trên xe, ba thỏ ở gốc cây.',rect(18,15,185,53,'#ffdfa3','#c99956')+dot(51,73,11,'#334a42')+dot(165,73,11,'#334a42')+row(4,i=>t(49+i*41,50,'🐰',27))+t(237,122,'🌳',47)+row(3,i=>t(114+i*40,127,'🐰',28)));
  case 'G01T04':return shape('Có tám thuyền giấy. Em thả ba chiếc xuống nước.',row(8,i=>{const x=31+i%4*66,y=25+42*Math.floor(i/4);return `<path d="M${x} ${y+16}h41l-9 12h-23Z" fill="#e8a456"/><path d="M${x+20} ${y-3}v18h-16Z" fill="#398b7a"/>`})+t(150,136,'Thả xuống nước 3 chiếc'));
  case 'G01T05':return shape('Ba miếng bìa, lần lượt là hình vuông, hình tròn và hình tam giác.',rect(18,35,70,70,'#ffd773','#c38d32',0)+dot(150,70,36,'#82bfac')+'<path d="M246 32L284 105H208Z" fill="#ee967b"/>',138);
  case 'G01T06':return shape('Một bó mười que và bốn que rời.',sticks(70)+row(4,i=>line(`M${194+i*13} 36v80`,'#ca712d',5))+t(87,141,'1 bó')+t(214,141,'Que rời'));
  case 'G01T07':return shape('Khay có mười ô và tám quả trứng. Năm quả trứng trên bàn.',rect(38,6,224,90,'#dce9d6','#87ad7a')+row(10,i=>`<ellipse cx="${64+43*(i%5)}" cy="${29+43*Math.floor(i/5)}" rx="14" ry="18" fill="${i<8?'#ffedca':'none'}" stroke="#978160" stroke-width="1.6" ${i<8?'':'stroke-dasharray="3 3"'}/>`)+row(5,i=>`<ellipse cx="${64+43*i}" cy="133" rx="14" ry="18" fill="#ffedca" stroke="#978160" stroke-width="1.6"/>`));
  case 'G01T08':return shape('Mười nhãn trong túi, ba nhãn trên bàn.',rect(40,9,220,85,'#fefbf3')+icons('⭐',5,44,36)+icons('⭐',5,79,36)+icons('⭐',3,139,36));
  case 'G01T09':return shape('Bốn bó que và một que rời.',row(4,i=>sticks(22+i*56))+line('M263 36v80','#ca712d',5)+t(150,145,'Mỗi bó có 10 que'));
  case 'G01T10':return two('23 đèn đỏ','14 đèn vàng','Mỗi đèn một móc');
  case 'G01T11':return shape('Hai đầu lá ở vạch 2 và vạch 8 trên thước.',rect(8,80,284,51,'#ffe4a8','#c49b60')+row(10,i=>line(`M${24+i*28} 80v13`)+t(24+i*28,117,i?i:'?'))+'<path d="M80 67Q150 -10 248 67Q165 90 80 67Z" fill="#82bb67"/>'+line('M80 80v-13H248v13','#387544'),145);
  case 'G01T12':return two('Thứ Sáu','Ngày mai','Giờ diễn · 9 giờ sáng');
  case 'G02T01':return shape('Ba túi mỗi túi 100 hạt và năm hạt rời.',row(3,i=>rect(22+i*88,22,78,56,'#ffedc0')+t(61+i*88,55,'100 hạt'))+row(5,i=>dot(104+i*23,114,7,'#7b552a')),143);
  case 'G02T02':return two('Cổng trước · 28','Cổng sau · 17','Một người một vé');
  case 'G02T03':return two('52 tấm thiệp','Đã phát 27','Còn lại bao nhiêu tấm?');
  case 'G02T04':return shape('Có sáu bạn. Mỗi bạn cần một đôi dép.',icons('🙂',6,50,39,27)+t(150,89,'Mỗi bạn cần')+icons('🩴',2,128,40,29),150);
  case 'G02T05':return shape('Bốn lượt, mỗi lượt năm thẻ.',row(4,i=>t(50,26+i*36,'Lượt '+(i+1))+row(5,j=>rect(96+35*j,7+i*36,24,26,'#e7f1bf','#7f9a58',4))),151);
  case 'G02T06':return shape('Mười sáu quả quýt, hai đĩa trống.',icons('🍊',8,32,31,23)+icons('🍊',8,66,31,23)+[80,220].map(x=>`<ellipse cx="${x}" cy="113" rx="57" ry="26" fill="white" stroke="#8cb8c4" stroke-width="3"/>`).join(''),151);
  case 'G02T07':return shape('35 bông cúc, mỗi bó cần 5 bông.',row(5,i=>icons('🌼',7,22+i*23,27,18))+t(150,146,'5 bông một bó'));
  case 'G02T08':return two('Sáng · 18','Chiều · ?','Cả ngày · 43 cuốn sách');
  case 'G02T09':return shape('Đường đi dọc hai cạnh sách dài 2 dm và 15 cm.',rect(53,35,160,120,'#ebf5e4','#92b69a',0)+line('M53 155V35H213','#ae591a',4)+t(132,23,'2 dm')+t(27,96,'15 cm')+t(214,45,'🐜',22),170);
  case 'G02T10':return two('Bình · 6 lít','Chai · 2 lít','Cần mấy chai?');
  case 'G02T11':return shape('Tại ga lúc 8 giờ 15. Tàu chạy lúc 8 giờ 30.',clock(75,63,8,15)+clock(225,63,8,30)+t(75,145,'Đến ga')+t(225,145,'Tàu chạy'));
  case 'G02T12':return shape('Bốn que kem rời nhau.',row(4,i=>rect(21+i*70,18,16,102,'#ffdda6','#ae844e',8)),138);
  case 'G02T13':return shape('Tổ Chim có bốn hình táo. Tổ Cá có ba hình táo.',t(47,40,'Tổ Chim')+t(47,84,'Tổ Cá')+row(4,i=>t(110+i*39,43,'🍎',26))+row(3,i=>t(110+i*39,88,'🍎',26))+t(150,134,'Một hình là 2 quả thật'));
  case 'G02T14':return shape('Ba thẻ vàng và một thẻ xanh.',row(4,i=>rect(20+i*68,25,52,81,i<3?'#f6c533':'#4f88c6','#596d6d',8)),132);
  case 'G03T01':return shape('Từ cổng rừng đến thác dài 34 567 m.',t(48,56,'🌲',39)+t(252,56,'💧',35)+line('M48 77H252m-8 -6l8 6-8 6')+t(150,110,'34 567 m'),136);
  case 'G03T02':return shape('Bảy hàng ghế, mỗi hàng sáu ghế.',seats(7,6),154);
  case 'G03T03':return shape('Bốn đội, mỗi đội 126 tờ.',row(4,i=>rect(15+140*(i%2),15+63*Math.floor(i/2),130,54,'#fff0d5')+t(80+140*(i%2),47+63*Math.floor(i/2),'126 tờ')),150);
  case 'G03T04':return two('29 bạn','4 chỗ mỗi bàn','Tất cả cùng làm gốm');
  case 'G03T05':return shape('Ba hộp, mỗi hộp sáu bánh. Bốn bánh ở ngoài.',row(3,i=>rect(9+i*98,10,84,71)+row(6,j=>t(24+i*98+j%3*26,37+31*Math.floor(j/3),'🍪',20)))+icons('🍪',4,125,35,21),149);
  case 'G03T06':return shape('Ba hộp giá 24 000 đồng. Cần mua năm hộp.',t(76,44,'3 hộp')+t(224,44,'5 hộp')+rect(9,59,134,43,'#deecff')+rect(157,59,134,43,'#ffeec8')+t(76,86,'24 000 đồng')+t(224,86,'? đồng'),130);
  case 'G03T07':return shape('Hai mươi bốn chậu cây.',row(4,i=>icons('🪴',6,31+i*36,40,24)),161);
  case 'G03T08':return baseBox(14,9);
  case 'G03T09':return shape('Sân giấy 7 cm × 4 cm, mỗi ô cạnh 1 cm.',row(4,r=>row(7,c=>rect(52+c*28,30+r*28,28,28,'#e5f5d7','#80a573',0)))+t(150,21,'7 cm')+t(268,90,'4 cm'),154);
  case 'G03T10':return two('1 lít','200 ml','Bình lớn và một cốc');
  case 'G03T11':return two('9 giờ 48','10 giờ 12','Kết thúc và trở lại sân khấu');
  case 'G03T12':return two('36 000 đồng','8 000 đồng','Truyện và bút');
  case 'G03T13':return shape('Đoạn AB dài 18 cm, buộc dây ở giữa.',line('M35 60H265M35 51v18M265 51v18M150 51v18')+t(35,39,'A')+t(265,39,'B')+t(150,39,'?')+t(150,93,'18 cm'),115);
  case 'G03T14':return shape('10 lượt. Đỏ 4, xanh 3, vàng chưa biết.',strip(['Đỏ · 4','Xanh · 3','Vàng · ?'])+t(150,128,'10 lượt quay'),148);
  case 'EN01T01':return shape('Một bút màu xanh và một bút màu đỏ.',[0,1].map(i=>`<g transform="translate(10 ${33+61*i})"><path fill="${i?'#cc4345':'#3279ba'}" d="M33 0h174v24H33Z"/><path fill="#f4ce92" d="M207 0l37 12-37 12Z"/><path d="M232 8l12 4-12 4Z"/><rect x="20" width="23" height="24" rx="4" fill="#b5c6c7"/></g>`).join(''),143);
  case 'EN01T02':return shape('Ba bạn gấu chờ uống trà.',icons('🧸',3,62,65,42)+icons('☕',1,119,40,32),140);
  case 'EN01T03':return shape('Ảnh gia đình.',rect(38,10,224,137,'white')+t(150,102,'👩‍👧',66));
  case 'EN01T04':return shape('Thẻ có hình con thỏ.',rect(90,14,120,126,'#ffeac6')+t(150,100,'🐰',60));
  case 'EN01T05':return shape('Chuối và sữa.',t(94,96,'🍌',49)+t(204,96,'🥛',49),136);
  case 'EN01T06':return shape('Bóng ở dưới ghế.',line('M89 18v113M89 65h122v66','#896037',9)+t(149,119,'⚽',36),147);
  case 'EN02T01':return shape('Monday, Tuesday, Wednesday.',row(3,i=>rect(57,9+48*i,186,39,'#fff')+t(150,35+48*i,['Monday','Tuesday','Wednesday'][i])),156);
  case 'EN02T02':return shape('Hai nhãn áo.',strip(['raincoat','T-shirt']));
  case 'EN02T03':return shape('Hai chiếc giường trong phòng.',icons('🛏️',2,99,83,53),143);
  case 'EN02T04':return shape('Hươu cao cổ và ngựa vằn.',t(90,107,'🦒',65)+t(213,107,'🦓',38),152);
  case 'EN02T05':return two('7 giờ','7 giờ 30','Chọn giờ mở màn');
  case 'EN02T06':return shape('Chim ở ô dưới bên phải, mèo ở bên trái chim và tổ chim ngay trên mèo.',row(4,i=>rect(79+i%2*71,10+71*Math.floor(i/2),71,71,'#fff','#8ebcaa',0))+t(115,58,'🪺',34)+t(115,132,'🐱',34)+t(185,132,'🐦',34));
  case 'LOG-1-0':return shape('Đỏ, vàng, vàng, đỏ, vàng, vàng, rồi đến hạt nào?',row(6,i=>dot(34+i*36,60,14,i%3?'#eab831':'#cc4847'))+t(250,67,'?',22),120);
  case 'LOG-1-1':return shape('Bốn con thỏ trên cỏ. Phần sau bụi cây chưa nhìn thấy.',icons('🐇',4,54,42,30)+icons('🌳',3,118,44,44)+t(150,117,'?',23));
  case 'LOG-2-0':return shape('Có 12 sao.',icons('⭐',6,54,39)+icons('⭐',6,99,39),130);
  case 'LOG-2-1':return two('2 áo','3 mũ','Một áo và một mũ');
  case 'LOG-3-0':return shape('Bốn hàng sáu viên, góc hai hàng hai viên đã thay.',row(4,r=>row(6,c=>rect(45+c*35,12+r*35,35,35,r<2&&c<2?'#f8d59a':'#c9e4d2','#74927d',0))));
  case 'LOG-3-1':return shape('Bốn chìa mang số 12, 14, 17, 19.',strip([12,14,17,19]));
  case 'LOG-4-1':return shape('Hai hình vuông chung một cạnh.',rect(42,32,108,108,'#f9e0b8','#8eac92',0)+rect(150,32,108,108,'#e7efd4','#8eac92',0)+t(96,23,'6 cm')+t(204,23,'6 cm'));
  case 'LOG-4-6':return shape('Thẻ 0, 2 và 5.',strip([0,2,5]));
  case 'LOG-5-4':return shape('Một hàng gạch bao quanh bồn 3 ô nhân 3 ô.',row(5,r=>row(5,c=>rect(75+c*30,7+r*30,30,30,r*c===0||r===4||c===4?'#fcdda2':'#aacf9b','#739379',0))));
  case 'LOG-6-1':return shape('Hai số cần xét là 2 và 4.',strip([2,4]));
  case 'LOG-6-4':return shape('Năm đồng xu đang ngửa.',row(5,i=>dot(46+i*52,72,22,'#f5c76d')+t(46+i*52,77,'N')),140);
  case 'LOG-8-0':return two('A · 20 + 10x','B · 15x','x là số giờ thuê xe');
  case 'LOG-10-0':return shape('Mã gồm ba chữ số, mỗi ô từ 0 đến 9.',strip(['0–9','0–9','0–9']));
  case 'LOG-11-0':return shape('Lúc đầu có hai đèn sáng.',icons('💡',2,73,52,40)+t(150,123,'Trước nhịp đầu'));
  case 'LOG-12-1':return two('A · 3 lỗi / 60','B · 5 lỗi / 40','Áo đã chọn bị lỗi');
  case 'M01':return two('86 viên phấn','8 viên / hộp','Chia cho các lớp');
  case 'M12':return shape('Một vạch ngang nối hai mép đường song song.',line('M90 14v135M210 14v135M90 76H210M90 60h16v16')+t(190,66,'?'));
  case 'G05T07':return shape('Hai phần cho luống trước và ba phần cho luống sau.',t(150,23,'45 cây')+row(2,i=>t(53,64+i*52,i?'Sau':'Trước')+row(i+2,c=>rect(99+c*50,40+i*52,50,40,i?'#fbe4ad':'#cce4d5','#729f99',0))));
  case 'G05T09':return shape('Tấm vải hình chữ nhật cắt theo đường chéo.',rect(60,30,180,120,'#ffedcb','#7c9f84',0)+line('M60 150L240 30')+t(150,21,'12 cm')+t(268,96,'8 cm'));
  case 'G07T01':return shape('Vạch xuất phát ở bên trái đích 0.',line('M18 77H281l-7-5M281 77l-7 5M150 62v30M57 66v22')+t(150,47,'0')+t(57,47,'−3/4')+t(150,121,'Tiến thêm 5/6 m'));
  case 'G08T10':return shape('Sân khấu hình chữ nhật, dây căng theo đường chéo.',rect(54,38,192,80,'#cce8db','#7faa98',0)+line('M54 118L246 38','#ba5b30',3)+t(150,28,'12 m')+t(272,83,'5 m')+t(150,147,'Dây đèn · 14 m'));
  case 'G09T09':return shape('Đường cắt ngang tấm gỗ bán kính 25 cm, cách tâm 7 cm.',dot(150,88,75,'#f5ddaf')+line('M78 67H222M150 88V67M150 88l60 45')+dot(150,88,3,'#285c49')+t(184,85,'7 cm')+t(153,134,'25 cm'),177);
  case 'G10T01':return shape('Giờ tập của hai đội.',t(60,45,'Đội kịch')+t(60,108,'Đội nhạc')+rect(28,57,160,13,'#7bbd98')+rect(148,120,120,13,'#e9bc74')+t(209,46,'15:00 – 17:00')+t(210,108,'16:30 – 18:00'));
  case 'G11T03':return two('Hàng 1 · 14 ghế','Thêm 2 mỗi hàng','12 hàng ghế');
  case 'G12T06':return shape('Mặt phẳng mái và cảm biến P.',line('M33 90L202 90L266 134H97Z')+line('M154 24V111M154 98h13v13')+dot(154,24,4,'#1f6c4a')+t(154,14,'P')+t(141,63,'?')+t(230,127,'Mái kính'));
  default:return '';
 }
}
