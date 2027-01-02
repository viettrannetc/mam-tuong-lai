import {storyPicture} from './story-pictures.js';
import {lowerStories} from './story-math-lower.js';
import {upperStories} from './story-math-upper.js';
import {englishStories} from './story-english.js';
import {reasoningStories} from './story-reasoning.js';
import {questionPicture} from './question-pictures.js';

export const stories={...lowerStories,...upperStories,...englishStories,...reasoningStories};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fair='LOG-6-3';
const colours=['Đỏ','Xanh','Vàng'];
const stepsForFair=['4 vé đã đủ chưa?', '9 vé vẫn có thể thua', 'Điều gì xảy ra ở lượt thứ 10?'];
const balls=(counts,added=-1)=>counts.map((count,i)=>`<div class="fair-row"><b>${colours[i]}</b><span aria-hidden="true">${Array.from({length:count},(_,k)=>`<i class="fair-ball ball-${i===0?'red':i===1?'blue':'gold'}${i===added&&k===count-1?' last-ball':''}"></i>`).join('')}</span><strong>${count}</strong></div>`).join('');

// One ticket takes one ball out of this box. A round never changes a saved attempt.
export function drawTickets(n,random=Math.random){
 if(!Number.isInteger(n)||n<1||n>15)throw new RangeError('Expected 1 to 15 tickets');
 const counts=[0,0,0],box=Array.from({length:15},(_,i)=>i%3);
 for(let i=0;i<n;i++)counts[box.splice(Math.floor(random()*box.length),1)[0]]++;
 return {counts,won:counts.some(c=>c>=4)};
}

const prize=`<svg viewBox="0 0 128 128" width="94" height="94" role="img" aria-label="Phần thưởng là một chú gấu bông" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="64" cy="116" rx="50" ry="7" fill="#f2d79d"/>
 <g fill="#ce8948" stroke="#8c542c" stroke-width="2.5"><ellipse cx="64" cy="85" rx="32" ry="31"/>
 <ellipse cx="31" cy="81" rx="12" ry="17" transform="rotate(31 31 81)"/><ellipse cx="97" cy="81" rx="12" ry="17" transform="rotate(-31 97 81)"/>
 <circle cx="36" cy="104" r="16"/><circle cx="92" cy="104" r="16"/>
 <circle cx="33" cy="24" r="15"/><circle cx="95" cy="24" r="15"/></g>
 <g fill="#ffe2b8"><ellipse cx="64" cy="91" rx="17" ry="18"/><circle cx="36" cy="105" r="9"/><circle cx="92" cy="105" r="9"/><circle cx="33" cy="24" r="8"/><circle cx="95" cy="24" r="8"/></g>
 <ellipse cx="64" cy="44" rx="39" ry="32" fill="#e1a464" stroke="#8c542c" stroke-width="2.5"/>
 <ellipse cx="64" cy="54" rx="18" ry="14" fill="#ffe8ce"/><g fill="#442917"><circle cx="46" cy="41" r="4"/><circle cx="82" cy="41" r="4"/><ellipse cx="64" cy="50" rx="6" ry="4"/></g>
 <path d="M64 52v5m-9 0q4 6 9 0q5 6 9 0" fill="none" stroke="#442917" stroke-linecap="round" stroke-width="2.2"/>
 <path d="M64 81L49 73Q43 81 49 89L64 81L79 73Q85 81 79 89Z" fill="#c73536"/><circle cx="64" cy="81" r="5" fill="#ed6352"/></svg>`;

function fairBoard(){
 return `<aside class="fair-board" aria-label="Bi trong hộp trước khi chơi"><div class="fair-prize">${prize}<b>Hộp 15 viên bi</b></div><div class="fair-balls">${balls([5,5,5])}</div></aside>`;
}
function fairSteps(stage){
 if(stage===0)return `<div class="fair-compare"><div><b>Thắng</b>${balls([4,0,0])}</div><div><b>Chưa thắng</b>${balls([2,1,1])}</div></div>`;
 if(stage===1)return `<div class="fair-balls">${balls([3,3,3])}</div>`;
 return `<div class="fair-balls" data-last-draw aria-live="polite">${balls([4,3,3],0)}</div><div class="story-actions" role="group" aria-label="Thử đổi màu viên thứ 10">${colours.map((c,i)=>`<button type="button" data-final-ball="${i}" aria-pressed="${i===0}">Thử bi ${c.toLowerCase()}</button>`).join('')}</div>`;
}

export function storyOpening(id,subject){
 const entry=stories[id];if(!entry)return '';
 const game=id===fair;
 const scene=game?fairBoard():id==='LOG-6-0'?questionPicture({id:'LOG-6-0-4',reasoning:true}):storyPicture(id);
 return `<section class="story-opening section-heading${game?' fair-game':''}" data-story="${esc(id)}" aria-labelledby="story-title">
 <div class="story-content"><div class="story-copy">
 <div class="story-subject">${esc(subject)}</div>
 <h1 id="story-title">${esc(entry.title)}</h1>
 <p data-scene>${esc(entry.scene)}</p>
 <p data-goal>${esc(entry.goal)}</p>
 <p class="story-question" data-story-question>${esc(entry.question)}</p>
 </div>${scene}</div>
 <div class="story-actions">
 ${game?`<label class="ticket-input">Số vé <input type="number" min="1" max="15" step="1" inputmode="numeric" data-ticket-count placeholder="1–15"></label><button type="button" data-ticket-play>Thử chơi</button>`:`<button type="button" data-think aria-expanded="false">Em thử trả lời</button>`}
 <button type="button" class="story-secondary" data-story-next aria-expanded="false" aria-controls="story-discovery">Xem cách giải</button>
 </div>
 ${game?`<div data-round role="status" aria-live="polite" hidden></div>`:`<div data-story-note hidden><label>Chỗ viết nháp<textarea rows="2" maxlength="800" placeholder="Em có thể viết cách nghĩ hoặc nói thành lời."></textarea></label><small>Chỉ dùng để tự đối chiếu, không tính điểm.</small></div>`}
 <div id="story-discovery" hidden aria-live="polite"></div>
 </section>`;
}

// The reference lesson is still available, but the worked diagram and extra
// examples must not compete with or solve the opening question on first load.
export function moreExamples(id,body){
 if(!stories[id])return body;
 return `<details class="story-more" data-more-examples><summary>${id===fair?'Thử thêm với hai màu bi và bộ thẻ số':'Xem thêm ví dụ, hình minh họa và ứng dụng'}</summary>${body}</details>`;
}

export function bindStory(root){
 const host=root.querySelector('.story-opening[data-story]');if(!host)return;
 const id=host.dataset.story,story=stories[id],game=id===fair;
 const find=s=>host.querySelector(s),next=find('[data-story-next]'),panel=find('#story-discovery');
 const note=find('[data-story-note]'),think=find('[data-think]');
 if(think)think.onclick=()=>{
  note.hidden=!note.hidden;think.setAttribute('aria-expanded',String(!note.hidden));
  think.textContent=note.hidden?'Em thử trả lời':'Đóng nháp';
  if(!note.hidden)note.querySelector('textarea').focus();
 };
 let stage=0;
 function clear(){stage=0;panel.replaceChildren();panel.hidden=true;next.setAttribute('aria-expanded','false');next.textContent='Xem cách giải';}
 if(game){
  const field=find('[data-ticket-count]'),play=find('[data-ticket-play]'),round=find('[data-round]');
  const resetRound=()=>{round.hidden=true;round.replaceChildren();field.removeAttribute('aria-invalid');play.textContent='Thử chơi';};
  field.oninput=()=>{clear();resetRound();};
  field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();play.click();}};
  play.onclick=()=>{
   clear();resetRound();const n=field.valueAsNumber;round.hidden=false;
   if(!Number.isInteger(n)||n<1||n>15){field.setAttribute('aria-invalid','true');round.textContent='Em chọn từ 1 đến 15 vé, mỗi vé bốc một viên.';field.focus();return;}
   const {counts,won}=drawTickets(n);
   const outcome=won?(n<10?'Lần này em thắng! Thử lại cùng số vé xem lần nào em cũng thắng không nhé.':'Em đã trúng gấu bông! Thử bớt một vé xem em còn chắc thắng không nhé.'):'Chưa trúng gấu bông. Chưa màu nào có đủ 4 viên.';
   round.innerHTML=`<div class="fair-balls">${balls(counts)}</div><p><b>${n} vé · ${n} viên</b><br>${outcome}</p>`;
   play.textContent='Thử lại';
  };
 }
 next.onclick=()=>{
  if(stage===story.steps.length){clear();return;}
  if(game){const round=find('[data-round]');round.hidden=true;round.replaceChildren();}
  panel.hidden=false;next.setAttribute('aria-expanded','true');
  const step=document.createElement('div');step.className='story-step';
  const last=stage===story.steps.length-1;
  const title=game?stepsForFair[stage]:`Bước ${stage+1}`;
  step.innerHTML=`<div><b>${esc(title)}</b><p>${esc(story.steps[stage])}</p></div>${game?fairSteps(stage):''}`;
  panel.append(step);
  if(last) {
   const end=document.createElement('div');end.className='story-takeaway';
   end.innerHTML=`<b>Điều em vừa khám phá</b><p>${esc(story.takeaway)}</p>`;panel.append(end);
   for(const b of step.querySelectorAll('[data-final-ball]'))b.onclick=()=>{
    const index=Number(b.dataset.finalBall);const counts=[3,3,3];counts[index]++;
    find('[data-last-draw]').innerHTML=balls(counts,index);
    for(const other of step.querySelectorAll('[data-final-ball]'))other.setAttribute('aria-pressed',String(other===b));
   };
  }
  stage++;next.textContent=last?'Thu gọn lời giải':`Xem bước ${stage+1} / ${story.steps.length}`;
  const lastElement=panel.lastElementChild;
  if(lastElement.getBoundingClientRect().bottom>window.innerHeight-12)lastElement.scrollIntoView({block:'nearest'});
 };
}
