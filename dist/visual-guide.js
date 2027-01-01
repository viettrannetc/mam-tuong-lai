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
  <div data-card-end hidden>
   <h3>Lấy thẻ từ bàn lên tay</h3>
   <div class="card-piles">
    <section><b>Trên bàn</b><div data-on-table></div></section>
    <section><b>Trong tay em</b><div data-in-hand></div></section>
   </div>
   <p role="status" data-take-prompt></p>
   <div class="card-actions" data-take-options></div>
   <p data-no-pair hidden></p>
   <details hidden><summary>Kiểm tra cách lấy</summary><p></p></details>
   <button type="button" data-take-again>Lấy lại từ đầu</button>
  </div>
  <button type="button" data-card-next>Đổi bộ thẻ</button></details>`;
}

function bindCards(box){
 const get=selector=>box.querySelector(selector);
 const hand=get('.number-hand'), rows=get('.card-rows'), status=get('.card-message');
 const single=get('[data-single]'), end=get('[data-card-end]'), review=get('[data-card-end] details');
 const table=get('[data-on-table]'), held=get('[data-in-hand]'), options=get('[data-take-options]');
 const prompt=get('[data-take-prompt]'), again=get('[data-take-again]');
 let index=0, target, remaining, selected, pairs, taken;
 function start(){
  const [size,sum]=cardSets[index];target=sum;
  remaining=new Set(Array.from({length:size},(_,i)=>size-i));selected=null;pairs=[];
  get('[data-card-prompt]').textContent=`Có ${size} thẻ từ 1 đến ${size}, mỗi số đúng một thẻ. Em cần ghép hai thẻ khác nhau sao cho tổng bằng ${sum}. Mỗi thẻ chỉ dùng một lần. Em chọn một thẻ rồi tìm thẻ thứ hai trong số thẻ chưa xếp. Nếu không tìm được, chọn “Để thẻ này đứng riêng”.`;
  hand.replaceChildren();rows.replaceChildren();end.hidden=true;review.open=false;review.querySelector('p').textContent='';
  options.replaceChildren();table.replaceChildren();held.replaceChildren();prompt.textContent='';taken=[];review.hidden=true;
  single.disabled=true;status.textContent=`Còn ${size} thẻ chưa xếp.`;
  for(const n of remaining){
   const button=document.createElement('button');button.type='button';button.textContent=n;
   button.setAttribute('aria-pressed','false');button.onclick=()=>choose(n,button);hand.append(button);
  }
 }
 function choose(n,button){
  if(selected===null){
   selected=n;button.setAttribute('aria-pressed','true');single.disabled=false;
   const other=target-n;
   if(n>target)status.textContent=`Thẻ ${n} lớn hơn ${target}. Ghép thêm thẻ nào thì tổng cũng lớn hơn ${target}. Em để thẻ ${n} đứng riêng nhé.`;
   else if(other===n)status.textContent=`${target} − ${n} = ${n}. Muốn ghép đôi, em cần hai thẻ cùng ghi số ${n}. Em chỉ có một thẻ ${n} nên hãy để thẻ này đứng riêng.`;
   else if(!remaining.has(other))status.textContent=`${target} − ${n} = ${other}. Không có thẻ ${other} để ghép với ${n}. Em để thẻ ${n} đứng riêng nhé.`;
   else status.textContent=`Em đã chọn thẻ ${n}. Lấy tổng cần tìm trừ đi số trên thẻ, tức ${target} − ${n}. Em chọn thẻ mang số còn thiếu nhé.`;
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
  item.textContent=b?`${a} + ${b} = ${target}`:`Thẻ ${a} đứng riêng. ${missing===a?`Chỉ có một thẻ ${a}.`:a>target?`${a} lớn hơn ${target}.`:`Không có thẻ ${missing}.`}`;
  rows.append(item);single.disabled=true;selected=null;
  const count=remaining.size;
  status.textContent=`Đã xếp ${cardSets[index][0]-count} thẻ. Còn ${count} thẻ chưa xếp.`;
  if(count){hand.querySelector('button:enabled').focus({preventScroll:true});return;}
  end.hidden=false;
  takeFromRows();
 }
 // First take one card per row. Only then may a second card leave a row.
 function takeFromRows(){
  const picked=new Set(taken), rest=pairs.flat().filter(n=>!picked.has(n));
  const full=taken.length>=pairs.length, extra=taken.length>pairs.length;
  review.open=false;review.hidden=!full;
  const limit=get('[data-no-pair]');limit.hidden=true;limit.textContent='';
  again.disabled=!taken.length;
  const chips=(dest,numbers)=>{
   dest.replaceChildren();
   if(!numbers.length){dest.textContent='Trống';return;}
   for(const number of numbers){
    const chip=document.createElement('span');chip.textContent=number;
    if(extra&&number===taken.at(-1))chip.className='new-card';
    dest.append(chip);
   }
  };
  chips(table,rest);chips(held,taken);
  const row=pairs[taken.length];
  if(!full){
   prompt.textContent=`Mỗi hàng em lấy đúng 1 thẻ. `+(row.length===1?
    `Hàng này chỉ có thẻ ${row[0]}. Em lấy thẻ đó lên tay.`:
    `Hàng này có thẻ ${row[0]} và thẻ ${row[1]}. Em lấy thẻ nào cũng được, miễn là chỉ lấy một thẻ. Thẻ kia ở lại trên bàn.`);
  }else if(extra){
   const last=taken.at(-1);
   prompt.textContent=`Trong tay em có các thẻ ${taken.slice(0,-1).join(', ')}. Em lấy thêm thẻ ${last} từ trên bàn. Em cần ghép thẻ ${last} với thẻ nào đã có sẵn trong tay để được tổng ${target}? Viết phép cộng để kiểm tra.`;
   review.querySelector('p').textContent=`Thẻ mới là ${last}. Em đã cầm thẻ ${target-last}, nên ${last} + ${target-last} = ${target}. `+review.querySelector('p').textContent;
  }else{
   const heldList=`Trong tay em có các thẻ ${taken.join(', ')}. `;
   prompt.textContent=heldList+'Em đếm từng thẻ, mỗi thẻ tính một lần dù trên đó ghi số nào. Em đang cầm bao nhiêu thẻ?';
   if(!rest.length){
    limit.textContent=heldList+`Đây là toàn bộ số thẻ của trò chơi. Em chọn hai thẻ khác nhau có số lớn nhất rồi cộng lại. Tổng đó nhỏ hơn, bằng hay lớn hơn ${target}? Em có thể ghép được đôi nào có tổng bằng ${target} không?`;
    limit.hidden=false;
   }
   const links=rest.map(n=>`${n} + ${target-n} = ${target}`).join(', ');
   review.querySelector('p').textContent=`Có ${pairs.length} hàng. Mỗi hàng em lấy một thẻ, nên em cầm ${pairs.length} thẻ mà chưa có đôi. `+(rest.length?
    `Thẻ còn trên bàn ghép với thẻ trong tay theo các phép cộng sau. ${links}. Với ${pairs.length+1} thẻ, chắc chắn em đã lấy cả hai thẻ của ít nhất một hàng. Vì thế em chắc chắn có một đôi.`:
    `Hết thẻ rồi. Hai thẻ lớn nhất là ${taken.length} và ${taken.length-1}. Tổng lớn nhất là ${taken.length} + ${taken.length-1} = ${2*taken.length-1}, vẫn nhỏ hơn ${target}.`);
  }
  options.replaceChildren();
  for(const n of (extra?[]:full?rest:row)){
   const button=document.createElement('button');button.type='button';button.dataset.takeCard=n;
   button.textContent=full?`Lấy thêm thẻ ${n}`:`Lấy thẻ ${n}`;
   button.onclick=()=>{if(!options.contains(button))return;taken.push(n);takeFromRows();};
   options.append(button);
  }
  (options.firstElementChild||review.querySelector('summary')).focus();
 }
 review.ontoggle=()=>{
  if(taken.length<=pairs.length)return;
  for(const chip of held.children){
   const n=Number(chip.textContent);
   chip.classList.toggle('paired',review.open&&(n===taken.at(-1)||n+taken.at(-1)===target));
  }
 };
 again.onclick=()=>{taken=[];takeFromRows();};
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
  box.querySelector('[data-draw-why]').hidden=total.hidden;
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
