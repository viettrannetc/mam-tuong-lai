// Only author-supplied SVG markup is inserted as HTML. All text is escaped.
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

import {checkPicture,eggTray,marbleDraw} from './question-pictures.js';

export function visualGuide(id, guide, unit) {
 const {check,comparisons=[],imageWhy}=guide;
 const figure=unit?`<img src="${esc(unit.image)}" alt="${esc(unit.imageAlt)}">`:guide.svg;
 const extra=comparisons.map(([claim,example,why])=>`<details class="claim-example"><summary>“${esc(claim)}”</summary><p><b>${esc(example)}</b></p><p>${esc(why)}</p></details>`).join('');
 return `<div class="pilot-visual-grid" data-guide="${esc(id)}">
  <div class="pilot-visual-wrap"><button class="figure-zoom" type="button" aria-label="Phóng to hình minh họa" aria-haspopup="dialog">${figure}<span>Phóng to hình</span></button></div>
  <div class="pilot-image-why"><h3>${unit?.cefr?'Đọc ví dụ':'Cách đọc hình'}</h3><p>${esc(imageWhy)}</p></div>
  ${check?`<div class="figure-check"><h3>Em thử giải thích</h3><p>${esc(check[0])}</p>${checkPicture(id)}${guide.followUp?`<p data-egg-question hidden>${esc(guide.followUp)}</p>`:''}<details><summary>Xem cách trả lời</summary><p>${esc(check[1])}</p></details></div>`:''}
  ${id==='LOG-6-3'?cardPractice():''}
  ${extra?`<div class="claim-list"><h3>Còn những câu này thì sao?</h3><p>Chọn một câu. Em thử tìm một ngoại lệ trước khi mở xem.</p>${extra}</div>`:''}
 </div>`;
}

// A new set starts unsorted. Only the selected card and its possible partner
// are checked. No saved progress or grading data is used in this activity.
const cardSets=[[6,6],[9,8],[8,8],[8,9],[5,15],[7,5]];
function cardPractice(){
 return `<details class="card-practice"><summary>Thử ghép thẻ số</summary>
  <p data-card-prompt></p>
  <div class="number-hand" aria-label="Thẻ chưa xếp" role="group"></div>
  <div class="card-actions"><button type="button" data-single>Để thẻ này đứng riêng</button><button type="button" data-clear>Xếp lại</button></div>
  <p class="card-message" aria-live="polite" role="status"></p>
  <ul class="card-rows" aria-label="Các hàng đã xếp"></ul>
  <div data-card-end hidden><p>Bây giờ em lấy thẻ đầu của từng hàng. Thẻ đứng riêng cũng lấy. Em thử đếm số thẻ đã lấy rồi xem thẻ nào còn trên bàn.</p>
   <details><summary>Kiểm tra cách lấy</summary><p></p></details></div>
  <button type="button" data-card-next>Đổi bộ thẻ</button></details>`;
}

function bindCards(box){
 const get=selector=>box.querySelector(selector);
 const hand=get('.number-hand'), rows=get('.card-rows'), status=get('.card-message');
 const single=get('[data-single]'), end=get('[data-card-end]'), review=get('[data-card-end] details');
 let index=0, target, remaining, selected, pairs;
 function start(){
  const [size,sum]=cardSets[index];target=sum;
  remaining=new Set(Array.from({length:size},(_,i)=>size-i));selected=null;pairs=[];
  get('[data-card-prompt]').textContent=`Có ${size} thẻ từ 1 đến ${size}, mỗi số đúng một thẻ. Hai thẻ ghép thành đôi khi tổng bằng ${sum}. Chọn thẻ lớn nhất chưa xếp. Lấy ${sum} trừ số vừa chọn để tìm thẻ ghép cùng. Nếu không có thẻ thứ hai phù hợp, em để thẻ đã chọn đứng riêng. Xếp hết thẻ rồi đếm lại xem đủ chưa.`;
  hand.replaceChildren();rows.replaceChildren();end.hidden=true;review.open=false;review.querySelector('p').textContent='';
  single.disabled=true;status.textContent=`Còn ${size} thẻ chưa xếp.`;
  for(const n of remaining){
   const button=document.createElement('button');button.type='button';button.textContent=n;
   button.setAttribute('aria-pressed','false');button.onclick=()=>choose(n,button);hand.append(button);
  }
 }
 function choose(n,button){
  if(selected===null){
   selected=n;button.setAttribute('aria-pressed','true');single.disabled=false;
   status.textContent=`Em đã chọn ${n}. Tìm thẻ còn lại bằng phép trừ ${target} − ${n}. Mỗi thẻ chỉ dùng được một lần.`;
  }else if(selected===n){
   selected=null;single.disabled=true;button.setAttribute('aria-pressed','false');status.textContent='Em có thể chọn lại một thẻ.';
  }else if(selected+n!==target){
   status.textContent=`${selected} + ${n} = ${selected+n}. Tổng cần tìm là ${target}. Em thử thẻ khác nhé.`;
  }else place([selected,n]);
 }
 function place(row){
  const item=document.createElement('li');
  for(const n of row)remaining.delete(n);
  for(const b of hand.children)if(!remaining.has(Number(b.textContent))){b.disabled=true;b.setAttribute('aria-pressed','false');}
  pairs.push(row);
  const [a,b]=row,missing=target-a;
  item.textContent=b?`${a} + ${b} = ${target}`:`Thẻ ${a} đứng riêng. ${missing===a?`Chỉ có một thẻ ${a}.`:`Không có thẻ ${missing}.`}`;
  rows.append(item);single.disabled=true;selected=null;
  const count=remaining.size;
  status.textContent=`Đã xếp ${cardSets[index][0]-count} thẻ. Còn ${count} thẻ chưa xếp.`;
  if(count){hand.querySelector('button:enabled').focus({preventScroll:true});return;}
  const picked=pairs.map(r=>r[0]), rest=pairs.filter(r=>r.length===2).map(r=>r[1]);
  end.hidden=false;
  const list=review.querySelector('p');
  list.textContent=`Có ${pairs.length} hàng. Lấy thẻ đầu mỗi hàng được ${picked.join(', ')}. `+(rest.length?
   `Còn ${rest.join(', ')}. Mỗi thẻ còn lại đều ghép được với một thẻ đã lấy. Lấy ${pairs.length} thẻ có thể chưa có đôi. Với ${pairs.length+1} thẻ, chắc chắn một hàng phải được lấy cả đôi.`:
   `Mỗi thẻ nằm riêng một hàng. Hết thẻ rồi. Ngay cả khi lấy tất cả các thẻ, em vẫn không có đôi nào có tổng bằng ${target}.`);
  if(rest.length){
   const connections=pairs.filter(r=>r.length===2).map(([a,b])=>`Lấy thêm ${b} thì ghép với ${a} đã lấy, vì ${b} + ${a} = ${target}.`);
   list.textContent+=' '+connections.join(' ');
  }
  review.querySelector('summary').focus({preventScroll:true});
 }
 single.onclick=()=>{
  if(selected===null)return;
  const missing=target-selected;
  if(missing!==selected&&remaining.has(missing))status.textContent=`Vẫn còn thẻ ghép được với ${selected}. Thử tính lại ${target} − ${selected}.`;
  else place([selected]);
 };
 get('[data-clear]').onclick=()=>{start();hand.firstChild.focus({preventScroll:true});};
 get('[data-card-next]').onclick=()=>{index=(index+1)%cardSets.length;start();hand.firstChild.focus({preventScroll:true});};
 start();
}

function bindDraw(box){
 const parent=box.closest('.figure-check'), choices=box.querySelectorAll('[data-marble]');
 const reset=box.querySelector('[data-draw-reset]'), question=box.querySelector('[data-draw-question]');
 const total=box.querySelector('[data-draw-total]'), tried=new Set();
 function show(colour){
  if(colour)tried.add(colour);else tried.clear();
  parent.querySelector(':scope > svg').outerHTML=marbleDraw(colour);
  parent.querySelector('details').open=false;
  for(const button of choices)button.setAttribute('aria-pressed',String(button.dataset.marble===colour));
  question.textContent=colour?`Em thắng ngay khi có 4 viên đỏ hoặc 4 viên xanh. Chỉ cần đủ một màu. Em có 3 đỏ và 3 xanh. Em bốc thêm 1 viên ${colour}. Bây giờ em có mấy viên ${colour}? Em thắng chưa?`:'';
  total.hidden=tried.size<2;
  reset.disabled=!colour;
  if(!colour)choices[0].focus({preventScroll:true});
 }
 for(const button of choices)button.onclick=()=>show(button.dataset.marble);
 reset.onclick=()=>show('');
}

function bindTray(controls){
 const move=controls.querySelector('[data-egg-move]'), reset=controls.querySelector('[data-egg-reset]');
 const status=controls.querySelector('[role=status]');
 const parent=controls.closest('.figure-check');
 const next=controls.querySelector('[data-egg-next]');
 const prompt=parent.querySelector(':scope > p'), follow=parent.querySelector('[data-egg-question]');
 const details=parent.querySelector('details'), answer=details.querySelector('p');
 const initial=[prompt.textContent,follow.textContent,answer.textContent];
 const trays=[[9,5],[7,6],[8,4]];
 let index=0, moved=0;
 function show(count){
  const [inside,stock]=trays[index];
  if(count<0||count>10-inside)return;
  moved=count;
  parent.querySelector(':scope > svg').outerHTML=eggTray(inside,moved,stock);
  move.disabled=inside+moved===10;
  reset.disabled=moved===0;
  follow.hidden=!move.disabled;
  details.open=false;
  status.textContent=moved===0?'Đã xếp lại như lúc đầu.':move.disabled?'Khay đã đầy.':'Còn chỗ trống trong khay.';
  if(move.disabled)reset.focus({preventScroll:true});
  if(reset.disabled)move.focus({preventScroll:true});
 }
 next.onclick=()=>{
  index=(index+1)%trays.length;
  const [inside,stock]=trays[index], need=10-inside;
  prompt.textContent=index?`Khay có 10 ô. Đã có trứng trong ${inside} ô. Còn mấy ô trống? Mỗi ô chỉ đựng 1 quả. Em thử lấp đầy khay nhé.`:initial[0];
  follow.textContent=index?`Trên bàn có ${stock} quả trứng. Em vừa chuyển ${need} quả vào khay. Trên bàn còn mấy quả? Em nói phép trừ rồi đếm lại trên hình nhé.`:initial[1];
  answer.textContent=index?`Em thêm ${need} quả vì ${inside} + ${need} = 10. Trên bàn còn ${stock} − ${need} = ${stock-need} quả. Đếm cả khay và bàn, em có 10 + ${stock-need} = ${inside+stock} quả.`:initial[2];
  show(0);
  status.textContent=`Khay mới có ${inside} quả trứng. Trên bàn có ${stock} quả.`;
 };
 move.onclick=()=>show(moved+1);
 reset.onclick=()=>show(0);
}

export function bindFigures(root) {
 for(const box of root.querySelectorAll('.draw-practice'))bindDraw(box);
 for(const box of root.querySelectorAll('.card-practice'))bindCards(box);
 for(const move of root.querySelectorAll('[data-egg-move]'))bindTray(move.closest('.tray-controls'));
 for(const button of root.querySelectorAll('.figure-zoom')) {
  button.onclick=()=>{
   const source=button.querySelector('svg,img');
   const dialog=document.createElement('dialog');
   dialog.className='guide-dialog';dialog.setAttribute('aria-label','Hình minh họa phóng to');
   dialog.innerHTML=`<form method="dialog"><button class="mam-lightbox-close" autofocus>Đóng hình</button></form><div class="figure-pan" tabindex="0" aria-label="Cuộn để xem toàn bộ hình"></div><p></p>`;
   const image=source.cloneNode(true);
   const width=source.viewBox?.baseVal.width || source.naturalWidth || 800;
   image.style.minWidth=Math.ceil(width*(width>620?1.28:1.04))+'px';
   dialog.querySelector('.figure-pan').append(image);
   dialog.querySelector('p').textContent=button.closest('[data-guide]').querySelector('.pilot-image-why p').textContent;
   const dispose=()=>{window.removeEventListener('hashchange',close);dialog.remove()};
   const close=()=>dialog.close();
   dialog.addEventListener('close',dispose,{once:true});
   dialog.onclick=e=>{if(e.target===dialog)close()};
   window.addEventListener('hashchange',close,{once:true});
   document.body.append(dialog);dialog.showModal();
  };
 }
}
