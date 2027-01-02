import {skillHints, firstMoves, englishFocus, listening, listening56, thinking, tryFirst} from './lesson-hints.js';

// Keep a calculation, decimal, abbreviation or numbered step intact. Combine
// short sentences in a paragraph. Keep introductory clauses with their main verb.
export function readingParts(text, grade) {
 const limit = grade <= 2 ? 18 : grade <= 5 ? 28 : 38;
 const parts = [];
 for (const line of text.split(/\n+/).map(v=>v.trim()).filter(Boolean)) {
  let part = '';
  for (const phrase of line.split(/\s+(?=•\s)|(?<=[!?。]|[\p{Ll}\d)°”»]\.)\s+(?=[\p{Lu}“"(\d])|(?<=;)\s+(?=(?:\([abc123]\)|sin |cos |[A-ZĐÀ-Ỹ][a-zà-ỹ]))/u)) {
   if (part && (part+' '+phrase).split(/\s+/).length > limit && !/^\d+\.$/.test(part)) {
    parts.push(part); part = '';
   }
   part = [part,phrase].filter(Boolean).join(' ');
  }
  if (part) parts.push(part);
 }
 return parts;
}

const specialExamples = {
 'G05T07-2':['Có bao nhiêu cặp số nguyên dương có tỉ số 2 : 3 và tổng nhỏ hơn 25?','Cặp nhỏ nhất là (2, 3), có tổng 5. Thử gấp đôi cả hai số rồi so tổng mới với 25.'],
 'G05T11-0':['Hình tròn có bán kính 5 cm. Dùng π ≈ 3,14 để tính chu vi.','Đường kính là 2 × 5 = 10 cm. Chu vi gần bằng 10 × 3,14 = 31,4 cm.'],
 'G05T14-0':['Một hình quyển vở thay cho 5 quyển. Có 4 hình thì có bao nhiêu quyển?','Có 4 nhóm, mỗi nhóm 5 quyển nên có 4 × 5 = 20 quyển.'],
 'G06T04-1':['Tìm bội chung nhỏ nhất của 12 và 18.','12 = 2² × 3, còn 18 = 2 × 3². Lấy số mũ lớn nhất của mỗi thừa số, được 2² × 3² = 36.'],
 'G06T04-2':['Chia đều 24 bút và 36 quyển vở. Nhiều nhất được mấy phần giống nhau?','Ước chung lớn nhất của 24 và 36 là 12. Mỗi phần có 2 bút và 3 quyển vở.'],
 'G06T11-2':['A ở tọa độ 3 và B ở tọa độ 11. Trung điểm ở đâu?','Lấy (3 + 11) : 2 = 7. Từ 7 tới mỗi đầu đều là 4 đơn vị.'],
 'G06T12-2':['Hai góc kề bù. Một góc bằng 65°. Góc kia bằng bao nhiêu?','Góc kia bằng 180° − 65° = 115°.'],
 'G06T13-1':['Mỗi ký hiệu đại diện cho 3 quyển sách. Nhóm A có 5 ký hiệu. Nhóm A có bao nhiêu quyển?','Năm nhóm ba quyển cho 5 × 3 = 15 quyển.'],
 'G07T13-0':['Gieo xúc xắc đánh số từ 1 đến 6. Ra số nhỏ hơn 7, ra số 8, ra số chẵn. Điều nào chắc chắn? Điều nào không thể?','Mọi mặt đều nhỏ hơn 7. Không có mặt số 8. Có thể ra số chẵn là 2, 4 hoặc 6.'],
};

export function starter(key, lesson) {
 if (tryFirst[key]) return tryFirst[key];
 const i = Number(key.slice(-1)), id = key.slice(0,-2);
 if (id.startsWith('LOG-')) return thinking[id.slice(4)][i];
 if (listening56[id]) return [lesson.listen, ...listening56[id][i]];
 if (listening[id]) {
  if (i===0) return [lesson.listen, ...listening[id]];
  if (i===1) return [lesson.listen, englishFocus[id], lesson.example.split('\n').slice(1).join(' ')];
  return [lesson.body,lesson.trap,lesson.example];
 }
 const [question,move,line] = specialExamples[key] || lesson.example.split(/\n+/);
 const first=move.endsWith(':') && line ? move+' '+line : move;
 return [question.replace(/^Ví dụ(?: \d+)?(?: \([^\n]*?\))?:\s*/,''), firstMoves[id][i], first.replace(/^Bước 1:\s*/, '')];
}


// These assignments combine several tasks. The first card needs both the
// relevant data and one action. The complete task remains in the next section.
const firstTask = {
 '2-16':'Em tính nhẩm 9 + 6. Em thêm mấy để được 10, rồi thêm mấy nữa?',
 '1-11':'Vẽ một hình tam giác, một hình tròn, một hình vuông và một hình chữ nhật có hai cạnh kề khác nhau.',
 '1-21':'Hôm nay là thứ Tư ngày 6. Em hẹn bạn lúc 4 giờ chiều mai. Hãy ghi thứ, ngày và giờ hẹn.',
 '2-38':'Túi có hai thẻ đỏ và một thẻ xanh. Rút 6 lượt, mỗi lượt ghi màu rồi trả thẻ vào túi.',
 '3-41':'Tính chu vi hình tam giác có ba cạnh dài 3 cm, 4 cm và 5 cm.',
 '3-44':'Rút một thẻ trong túi có thẻ đỏ và xanh rồi trả lại. Lặp lại cho đủ 8 lượt. Lập bảng đếm số lượt mỗi màu.',
 '4-16':'Cho a = 7, b = 4, c = 2. Hãy tính a + 3.',
 '4-42':'Mỗi ngày tung đồng xu 6 lần. Số lần ngửa trong bốn ngày là 2, 4, 4, 6. Xếp các số này theo thứ tự giảm dần.',
 '5-1':'Xếp ba số 795 000, 800 000 và 759 000 theo thứ tự từ bé đến lớn.',
 '5-43':'Trong 40 bạn có 20 bạn chọn bóng đá, 10 bạn chọn bơi và 10 bạn chọn cầu lông. Tính tỉ số phần trăm của từng môn.',
 '6-46':'Vẽ một tam giác đều cạnh 3 cm. Dùng thước và compa để ba cạnh bằng nhau.',
 '7-24':'So sánh hai biểu thức 2 × 3 + 1 và 2x + 1. Biểu thức nào chỉ gồm số và dấu phép tính?',
 '7-32':'Phác hình hộp chữ nhật dài 4 cm, rộng 3 cm, cao 6 cm. Chỉ rõ mặt đáy và cạnh bên.',
 '8-53':'Túi chỉ có bi xanh và đỏ. Mỗi nhóm rút 20 lượt có hoàn lại. Nhóm 1 rút được 7 lượt xanh, nhóm 2 được 9 lượt xanh. Mỗi nhóm có mấy lượt đỏ?',
 '11-97':'Trên mặt sàn lấy H(0,0), B(3,0), D(3,4). Dựng A cao 4 đơn vị ngay trên H. Chứng minh BD vuông góc với AB.',
};
const firstMethod = {
 '2-16':'Tách 6 thành 1 và 5. Lấy 9 cộng 1 được 10, rồi cộng thêm 5 được 15.',
 '2-1':'Trong 406, hàng chục là 0 nhưng hàng đơn vị là 6 nên đọc “bốn trăm linh sáu”. Trong 460, 6 là số chục. Em đọc “bốn trăm sáu mươi”.',
 '1-3':'Đếm 5 quả ở hàng thứ nhất. Đếm tiếp hai quả ở hàng dưới, mỗi lần chỉ vào một quả.',
 '1-8':'Vẽ 6 chấm cho 6 bạn có sẵn. Khoanh riêng 3 chấm mới rồi đếm cả hai nhóm.',
 '3-10':'Bắt đầu bằng 2 × 4. Mỗi khi số nhóm tăng thêm 1, tích tăng thêm 4.',
 '3-32':'Ghi số mi-li-mét em đoán. Kẹp sách lại, đặt vạch 0 ở mép dưới và đọc số ở mép trên.',
 '4-16':'Thay a bằng 7. Trong a + 3 chỉ có chữ a, nên chưa cần dùng b và c.',
 '4-29':'Kẻ đường thứ nhất theo một cạnh ê ke. Tì cạnh kia vào thước thẳng và trượt ê ke dọc theo thước để kẻ đường song song.',
 '4-34':'Hình vuông cạnh 1 m có 10 hàng, mỗi hàng 10 ô vuông cạnh 1 dm. Vậy 1 m² bằng 100 dm².',
 '4-42':'Viết 6 trước. Tiếp theo là hai lần xuất hiện của 4, rồi đến số còn lại.',
 '5-1':'Hai số bắt đầu bằng 7 đều nhỏ hơn số bắt đầu bằng 8. So tiếp 5 với 9 ở hàng chục nghìn của hai số đó.',
 '5-37':'Nhân độ dài đáy với chiều cao tương ứng rồi chia cho 2. Diện tích được tính bằng mét vuông.',
 '6-12':'36 = 2 × 18, còn 60 = 2 × 30. Tiếp tục tách 18 và 30 cho tới khi mọi thừa số đều là số nguyên tố.',
 '6-46':'Gọi hai đầu cạnh là A và B. Lấy một giao điểm C của hai cung bán kính 3 cm. Nối AC và BC.',
 '7-24':'Trong 2 × 3 + 1, mọi số đều đã biết. Trong 2x + 1, giá trị còn phụ thuộc vào chữ x.',
 '9-30':'Kẻ đường cao chia cạnh 2 thành hai đoạn dài 1. Tam giác vuông mới có cạnh huyền 2 và hai cạnh góc vuông 1, √3.',
};

export function skillStarter(skill,grade){
 const id=skill.id.slice(6);
 const task=skill.task.split(/\n(?:• )?2[.)] /)[0].replace(/(?:^|\n)(?:• )?1[.)] /,' ').trim();
 const sentences=task.split(/(?<=[.?!])\s+(?=\p{Lu})/u);
 const first=task.split(/\s+/).length>(grade<=2?30:42)?sentences.slice(0,2).join(' '):task;
 return [firstTask[id]||first,skillHints[id],firstMethod[id]||readingParts(skill.method,grade)[0]];
}

// Only read the lesson currently in view. Pages are transient: no changes to
// answers, progress, notes or hash navigation. No lesson markup is re-parsed.
function attach(root, key, grade, source, {after, audio, focus=[], skill=false}={}) {
 const box=document.createElement('div');
 box.className='lesson-reader';box.dataset.reading=key;
 box.innerHTML=`<button type="button" class="reader-toggle" data-reading-start aria-expanded="false">Đọc từng bước</button>
 <div class="reader-card" hidden>
  <div role="status" aria-atomic="true"><div class="reader-label"></div><div class="reader-context" hidden></div><div data-reading-pane></div></div>
  <div class="reader-controls"><button type="button" data-reading-back>Quay lại</button><button type="button" data-reading-next>Gợi ý</button></div>
  <label class="reader-nav" hidden>Chuyển đến phần <select data-reading-section></select></label>
  <div class="reader-actions"><button type="button" data-read-full>Xem bài đầy đủ</button></div>
 </div>`;
 if (after) after.after(box);else root.prepend(box);
 const find=s=>box.querySelector(s);
 const start=find('[data-reading-start]'), card=find('.reader-card'), pane=find('[data-reading-pane]');
 const back=find('[data-reading-back]'),next=find('[data-reading-next]'),full=find('[data-read-full]');
 let pages=[], pos=0;
 const media=focus.flatMap(el=>Array.from(el.querySelectorAll('img')));
 const illustrations=document.createElement('div');
 if(media.length){
  illustrations.className='reader-images';
  for(const img of media) illustrations.append(img.cloneNode(false));
  find('.reader-controls').before(illustrations);
 }
 const concept=root.querySelector('[data-sketch=card-pairs], [data-sketch=buttons]')?.cloneNode(true);
 if(concept)find('.reader-controls').before(concept);
 const examplePicture=root.querySelector('.math-sketch:not([data-sketch=card-pairs],[data-sketch=buttons])')?.cloneNode(true);
 if(examplePicture)find('.reader-controls').before(examplePicture);
 const audioHome=audio?.parentNode;
 const audioAnchor=audio?.nextSibling;
 const sectionsMenu=find('[data-reading-section]');
 sectionsMenu.onchange=()=>{pos=Number(sectionsMenu.value);display();pane.focus({preventScroll:true});};
 pane.tabIndex=-1;
 function display() {
  const [label,content]=pages[pos];
  const context=find('.reader-context');
  context.hidden=pos!==1 && pos!==2;
  context.lang=audio && (!key.endsWith('-2') || listening56[key.slice(0,-2)])?'en':'vi';
  context.textContent=context.hidden?'':pages[0][1];
  find('.reader-label').textContent=`${label} · ${pos+1}/${pages.length}`;
  pane.textContent=content;
  pane.lang=audio && pos===0 && (!key.endsWith('-2') || listening56[key.slice(0,-2)]) ? 'en' : 'vi';
  sectionsMenu.parentNode.hidden=pos<2||pages.length<10;
  sectionsMenu.value=String(pages.findIndex(p=>p[0]===label));
  back.disabled=pos===0;
  next.disabled=pos===pages.length-1;
  next.textContent=next.disabled?'Đã đến cuối':pos===0?'Gợi ý':pos===1?(skill?'Xem cách làm':'Đối chiếu'):pos===2?'Đọc tiếp bài':'Tiếp';
  illustrations.hidden=pos<3;
  if(concept)concept.hidden=label!==(skill?'Cách làm':'Cách hiểu');
  if(examplePicture)examplePicture.hidden=label!=='Ví dụ';
  if (audio) audio.hidden=pos<2 && key.endsWith('-2') && !listening56[key.slice(0,-2)];
  if (next.disabled && document.activeElement===document.body)full.focus({preventScroll:true});
  const r=box.getBoundingClientRect();
  if(r.top<0 || r.bottom>window.innerHeight){
   const target=r.height>window.innerHeight ? pane : box;
   target.scrollIntoView({block:'start',behavior:'instant'});
  }
 }
 function close(){
  if(audio){audioHome.insertBefore(audio,audioAnchor);audio.hidden=false;}
  focus.forEach(el=>el.classList.remove('reader-away'));
  start.setAttribute('aria-expanded','false');start.textContent='Đọc từng bước';card.hidden=true;
  start.focus({preventScroll:true});
 }
 start.onclick=()=>{
  if(!card.hidden){close();return;}
  const {intro,sections}=source();
  const math=key.startsWith('G')||key.startsWith('M');
  const labels=skill?['Đọc phần đầu','Việc đầu tiên','Cách bắt đầu']:['Thử trước','Gợi ý',math&&!key.endsWith('-workshop')?'Bắt đầu giải':'Đối chiếu'];
  pages=intro.map((part,i)=>[labels[i],part]);
  for (const [title,text] of sections) {
   const parts=readingParts(text,grade);
   if(parts[0]?.includes('Lỗi hay sai & Cách tránh') && parts.length>1) parts.splice(0,2,parts.slice(0,2).join('\n'));
   for(const part of parts) pages.push([title,part]);
  }
  sectionsMenu.replaceChildren();
  const seen=new Set();
  pages.forEach(([title],i)=>{
   if(!seen.has(title))sectionsMenu.add(new Option(title,String(i)));
   seen.add(title);
  });
  if(audio)find('.reader-controls').before(audio);
  focus.forEach(el=>el.classList.add('reader-away'));
  start.setAttribute('aria-expanded','true');start.textContent='Đóng phần đọc từng bước';
  card.hidden=false;pos=0;display();
 };
 full.onclick=close;
 back.onclick=()=>{if(pos>0){pos--;display();}};
 next.onclick=()=>{if(pos<pages.length-1){pos++;display();}};
 return {box,start,close};
}

function addLesson(root,key,grade){
 const text=s=>root.querySelector(s).innerText.trim();
 const audio=root.querySelector('.course-listen');
 const focus=Array.from(root.children).filter(el=>!el.matches('.lesson-accordion-actions')&&!el.querySelector('[data-read]'));
 return attach(root,key,grade,()=>{
  const body=text('.theory-prose'),example=text('.course-worked'),trap=text('.theory-trap');
  const listen=audio?.querySelector('[data-speak-text]').dataset.speakText;
  const intro=starter(key,{body,example,trap:trap.split('\n').slice(1).join(' ').trim(),listen});
  return {intro,sections:[['Cách hiểu',body],['Ví dụ',example],['Chỗ dễ nhầm',trap]]};
 },{audio,focus});
}

export function bindLessonReaders(route,grade,units){
 const main=document.getElementById('main');
 const [page,id,view]=route.split('/');
 const lessons=[...main.querySelectorAll('details.lesson-accordion')];
 const readers=lessons.map((el,i)=>addLesson(el.querySelector('.lesson-accordion-body'),el.dataset.lessonToggle||`LOG-${id}-${view}-${i}`,grade));
 if(lessons.length){
  const jump=document.createElement('button');jump.type='button';jump.className='reader-jump';
  const target=Math.max(0,lessons.findIndex(el=>!el.classList.contains('is-read')));
  jump.textContent=`Đọc từng bước từ bài ${target+1} ↓`;
  jump.onclick=()=>{
   const {box,start}=readers[target];lessons[target].open=true;
   if(start.getAttribute('aria-expanded')==='false')start.click();
   start.focus({preventScroll:true});box.scrollIntoView({block:'start',behavior:'instant'});
  };
  const section=main.querySelector('[data-story]')&&main.querySelector('.pilot-lessons-section .pilot-section-head');
  if(section)section.append(jump);else main.querySelector('h1')?.after(jump);
 }
 if(page==='learn'||page==='english-lesson'){
  const root=main.querySelector('article.year-theory');
  if(root?.querySelector('.course-worked'))addLesson(root,root.querySelector('[data-read]').dataset.read,grade);
 }
 if(page==='methods' && id){
  const root=main.querySelector('.course-method');
  const key='method-'+id;
  const intro=id.startsWith('LOG-')?thinking[id.slice(4)]?.[0]:tryFirst[key];
  if(!root||!intro)return;
  const focus=Array.from(root.children).filter(el=>!el.matches('h2,.pill'));
  attach(root,key,grade,()=>{
   const steps=[...root.querySelectorAll('ol li')].map(el=>el.innerText.trim());
   const signal=root.querySelector('p').innerText.trim();
   const sections=[['Khi nào dùng?',signal],...steps.filter(t=>t!==signal).map(t=>['Cách làm',t]),
    ['Ví dụ',root.querySelector('.course-worked').innerText],['Kiểm tra',root.querySelector(':scope > p:last-child').innerText]];
   return {intro,sections};
  },{after:root.querySelector('h2'),focus});
 }
 if(page==='topic'){
  const unit=units[id];if(!unit)return;
  const workshop=main.querySelector('section.year-theory');
  if(workshop && unit.workshop){
   const {body,example,trap}=unit.workshop, key=id+'-workshop';
   attach(workshop,key,grade,()=>({intro:tryFirst[key],sections:[['Cách làm',body],['Ví dụ',example],['Ghi nhớ',trap]]}),
    {after:workshop.querySelector('h2'),focus:[workshop.querySelector('p'),workshop.querySelector('details')]});
  }
  for(const skill of unit.skills||[]){
   const root=document.getElementById(skill.id);if(!root)continue;
   const compare=root.querySelector('[data-show-criteria]');
   const reader=attach(root,skill.id,grade,()=>{
    const sections=[['Đề bài',skill.task],['Cách làm',skill.method]];
    if(compare && !compare.nextElementSibling.hidden)sections.push(['Tự đối chiếu',skill.criteria]);
    const intro=skillStarter(skill,grade);
    return {intro,sections};
   },{after:root.querySelector('summary'),skill:true,focus:[...root.querySelectorAll('.theory-prose, [data-sketch=buttons]')]});
   compare?.addEventListener('click',()=>{if(!reader.box.querySelector('.reader-card').hidden) reader.close();});
  }
 }
 if(page==='lesson'||page==='year-lesson'||(page==='english-topic'&&view!=='practice')){
  const root=main.querySelector('article.lesson-content, article.year-theory');
  const key=page==='year-lesson'?page:id;
  if(!root||!tryFirst[key])return;
  const focus=[...root.querySelectorAll(':scope > .objective,:scope > section,:scope > .worked')].filter(el=>!el.querySelector('[data-speak]'));
  attach(root,key,grade,()=>({intro:tryFirst[key],sections:focus.map(el=>['Đọc tiếp',[...el.querySelectorAll('h2,p,li')].map(v=>v.innerText).join('\n')])}),{focus});
 }
}
