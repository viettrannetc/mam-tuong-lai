// Only author-supplied SVG markup is inserted as HTML. All text is escaped.
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

import {checkPicture} from './question-pictures.js';

export function visualGuide(id, guide, unit) {
 const {check,comparisons=[],imageWhy}=guide;
 const figure=unit?`<img src="${esc(unit.image)}" alt="${esc(unit.imageAlt)}">`:guide.svg;
 const extra=comparisons.map(([claim,example,why])=>`<details class="claim-example"><summary>“${esc(claim)}”</summary><p><b>${esc(example)}</b></p><p>${esc(why)}</p></details>`).join('');
 return `<div class="pilot-visual-grid" data-guide="${esc(id)}">
  <div class="pilot-visual-wrap"><button class="figure-zoom" type="button" aria-label="Phóng to hình minh họa" aria-haspopup="dialog">${figure}<span>Phóng to hình</span></button></div>
  <div class="pilot-image-why"><h3>${unit?.cefr?'Đọc ví dụ':'Cách đọc hình'}</h3><p>${esc(imageWhy)}</p></div>
  ${check?`<div class="figure-check"><h3>Em thử giải thích</h3><p>${esc(check[0])}</p>${checkPicture(id)}${guide.followUp?`<p>${esc(guide.followUp)}</p>`:''}<details><summary>Xem cách trả lời</summary><p>${esc(check[1])}</p></details></div>`:''}
  ${extra?`<div class="claim-list"><h3>Còn những câu này thì sao?</h3><p>Chọn một câu. Em thử tìm một ngoại lệ trước khi mở xem.</p>${extra}</div>`:''}
 </div>`;
}

export function bindFigures(root) {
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
