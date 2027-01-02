import {examScene,problemParts,reviewLesson} from './exam-reading.js';
import {storyOpening,moreExamples,bindStory} from './story-opening.js';
import {topicMethod} from './primary-methods.js';
import {questionPicture,lessonPicture,skillPicture} from './question-pictures.js';
import {visualGuide,bindFigures} from './visual-guide.js';
import {questionAudio, solutionText, reviewFields, checkSubmission, promptParts, answerInstruction, answerPlaceholder, paperBreakdown, essayMethod} from './question-reading.js';
import {introWeeks, installReasoning, reasoningPage, reasoningEvidence, reviewMix} from './reasoning.js';
import {englishCourse} from './english-data.js';
import {installIntlExams, intlExamsPage, intlTarget, examPacks} from './intl-exams.js';
import {generateMathBankExam, hydrateMathBankId} from './math-exam-gen.js';
import {generateEnglishBankExam, hydrateEnglishBankId} from './english-exam-gen.js';
import {generateTopicQuickCheck, hydrateTopicQuickCheckId, topicQuickCheckCount} from './topic-quick-checks.js';
import {EXAM_COUNTRIES_56, OFFICIAL_SCHOOLS_56, OFFICIAL_PAPERS_56, installSchoolExams, schoolExamTarget, paperForSchoolYear, hydrateLegacySchoolExamId} from './school-exams-5to6.js';
import {EXAM_COUNTRIES_910, OFFICIAL_SCHOOLS_910, OFFICIAL_PAPERS_910, installSchoolExams910, schoolExam910Target, paperForSchool910Year} from './school-exams-9to10.js';
import {G6_TERM_PERIODS, G6_TERM_SCHOOLS, G6_TERM_PAPERS, installG6TermExams, g6TermTarget, g6TermPapersFor} from './school-exams-g6-term.js';
import {UNI_TRACKS_12, OFFICIAL_PAPERS_UNI, installUniExams, uniExamTarget, paperForUniTrackYear} from './school-exams-uni.js';
import {OLYMPIA_CURRICULUM_UPGRADES, OLYMPIA_PACKS, installOlympiaPacks, olympiaTarget} from './olympia-arena.js';
import {ADVENTURE_MISSIONS, renderAdventureBanner, renderAdventureSession, createAdventureSession, handleAdventureAction, rememberAdventureSession, renderAdventureReturnLink, loadAdventureProgress} from './adventure-engine.js';
import {OVERVIEWS_G14} from './overviews-g14.js';
import {OVERVIEWS_G79} from './overviews-g79.js';
import {OVERVIEWS_G1012} from './overviews-g1012.js';
import {skillsByGrade} from './reasoning-data.js';
import {allGrades} from './all-grades-data.js';
import {englishTests} from './english-tests.js';
import {lessons as introLessons} from './learning-data.js';
import {course} from './course-data.js';
import {modules as baseModules} from './year-data.js';
import {COURSE_KEY,PROFILES_KEY,profileStorageKeys,buildFullBackup,parseFullBackup,newState,validCourseState,makeDraft,submitDraft,unitEvidence,chooseSet,weakUnits,answerCorrect} from './course-core.js';
import {renderYear as legacyRender,bindYear as legacyBind} from './year-app.js';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderQuestionPrompt(q,attempt=false) {
 const {source,text}=promptParts(q);
 const scene=attempt?examScene(q,text):'';
 const [setup,ask]=problemParts(text);
 const intro=scene?`<p class="exam-scene">${source||q.officialPastPaper?'<b>Mầm · Tình huống</b> ':''}${esc(scene)}</p>`:'';
 return `${intro}${source?`<span class="question-source">${esc(source)}</span>`:''}<p class="course-prompt">${esc(setup)}${ask?`<strong class="exam-task">${esc(ask)}</strong>`:''}</p>`;
}
function reviewSteps(q){
 const body=fmtProse(solutionText(q));
 return `<div class="theory-prose" data-review-steps>${body}</div>`;
}
function bindReviewSteps(root){
 for(const prose of root.querySelectorAll('[data-review-steps]')){
  const parts=[...prose.children];
  if(parts.length<2)continue;
  const controls=document.createElement('div');controls.className='review-step-controls';
  const progress=document.createElement('span');progress.setAttribute('role','status');
  const toggle=document.createElement('button'),next=document.createElement('button');
  toggle.type=next.type='button';toggle.textContent='Đọc từng bước';next.hidden=true;
  toggle.dataset.reviewToggle='';next.dataset.reviewNext='';
  let count=parts.length;
  function show(n){
   count=n;
   parts.forEach((el,i)=>{el.hidden=i>=count;});
   const done=count===parts.length;
   next.hidden=done;next.textContent='Xem bước tiếp';
   progress.textContent=`${count} / ${parts.length} bước`;
   toggle.textContent=done?'Đọc từng bước':'Xem toàn bộ';
  }
  toggle.onclick=()=>show(count===parts.length?1:parts.length);
  next.onclick=()=>{show(Math.min(count+1,parts.length));if(next.hidden)toggle.focus({preventScroll:true});};
  controls.append(progress,next,toggle);prose.after(controls);show(1);
 }
}
const modules=[...baseModules.map(m=>({...m,grade:4,number:Number(m.id.slice(1))})),...allGrades.modules];
const bank=course.questions,units=course.units;Object.assign(bank,allGrades.questions);Object.assign(units,allGrades.units);Object.assign(course.methods,allGrades.methods);for(const r of course.reviews)r.grade=4;course.reviews.push(...allGrades.reviews);course.sources.push({title:'Chương trình môn Toán GDPT2018, bản Bộ do TH Nguyễn Du đăng lại',url:'https://fileth.hcm.shieldix.app/data/hcmedu/thnguyendu/2020_4/file202004251434273_cttoan_264202017.pdf'});for(const list of Object.values(englishTests))for(const q of list)bank[q.id]=q;
installReasoning(bank,course.methods);
Object.assign(bank,englishCourse.questions);
course.methods['EN-METHOD']={title:'Đọc hiểu, Nghe hiểu & Ngữ pháp Tiếng Anh',signal:'Đọc kỹ câu hỏi và từ khóa trước khi nghe hoặc đọc đoạn văn; phân biệt thông tin có nêu với thông tin không nêu (not stated).',steps:['Với câu Nghe hiểu: bấm nghe hết câu, chú ý bẫy đổi thông tin ở vế sau.','Với câu Điền từ / Viết lại câu: kiểm tra từ loại, thì và giới hạn số từ.'],example:'Nghe “maximum 12 people, 20 chairs” → đáp án giới hạn nhóm là 12.',limit:'Giọng đọc thiết bị dùng để luyện nghe offline; chưa thay thế bài thi nghe thu âm.'};
installIntlExams(bank,course.methods);
installSchoolExams(bank);
installSchoolExams910(bank);
installG6TermExams(bank);
installUniExams(bank);
installOlympiaPacks(bank);
for(const [id,ov] of Object.entries({...OVERVIEWS_G14,...OVERVIEWS_G79,...OVERVIEWS_G1012})){if(units[id]&&!units[id].overview?.pilotLayout)units[id].overview=ov;if(englishCourse.units[id]&&!englishCourse.units[id].overview?.pilotLayout)englishCourse.units[id].overview=ov}
const allSchoolPapers=()=>[...OFFICIAL_PAPERS_56,...OFFICIAL_PAPERS_910,...G6_TERM_PAPERS,...OFFICIAL_PAPERS_UNI,...OLYMPIA_PACKS];
const findSchoolPaper=id=>allSchoolPapers().find(p=>p.id===id)||null;
const schoolPaperBackRoute=paper=>paper?.id?.startsWith('OLY-')?'olympia':paper?.track?'exit/12':paper?.term?'term-exams/6':paper?.grade===9?'exit/9':'exit/5';
const schoolPaperBackLabel=paper=>paper?.id?.startsWith('OLY-')?'Đấu trường Đường lên đỉnh Olympia':paper?.track?'Kho Đề Đại học 2005–2025':paper?.term?'Kho đề Giữa kỳ & Học kỳ Lớp 6':paper?.grade===9?'Chặng chuyển cấp Lớp 9 → 10':'Chặng chuyển cấp Lớp 5 → 6';
const hydrateBankId=(id,b)=>{hydrateMathBankId(id,b);hydrateEnglishBankId(id,b);hydrateTopicQuickCheckId(id,b);hydrateLegacySchoolExamId(id,b)};
const openPilotLessons=new Set();
const adventureSessions={};
function getAdventureSession(g,id){const key=g+'/'+(id||ADVENTURE_MISSIONS[g]?.id||'');if(!adventureSessions[key])adventureSessions[key]=createAdventureSession(g,id);const p=loadAdventureProgress();if(adventureSessions[key]&&!p.storageBlocked)adventureSessions[key].muted=Boolean(p.muted);return adventureSessions[key]}
let profiles={active:'default',list:[{id:'default',name:'Hồ sơ chính',grade:4}]};
try{const rawP=localStorage.getItem(PROFILES_KEY);if(rawP){const p=JSON.parse(rawP);if(p&&Array.isArray(p.list)&&p.list.length&&p.list.every(x=>x&&typeof x.id==='string'&&typeof x.name==='string')){profiles={active:p.list.some(x=>x.id===p.active)?p.active:p.list[0].id,list:p.list}}}}catch{}
const saveProfiles=()=>{try{localStorage.setItem(PROFILES_KEY,JSON.stringify(profiles))}catch{}};
const activeProfile=()=>profiles.list.find(x=>x.id===profiles.active)||profiles.list[0];
const activeKeys=()=>profileStorageKeys(activeProfile().id);
let state=newState(),warning='',rerender,clock;
let selectedGrade=4,englishGoal='curriculum',selectedExamCountry='VN',selectedExamCountry910='VN',selectedG6Term='HK1',selectedUniTrack='KHOI-A';
function loadActiveProfile(){
 const keys=activeKeys();state=newState();warning='';selectedGrade=activeProfile().grade||4;englishGoal='curriculum';
 try{const g=Number(localStorage.getItem(keys.grade));if(g>=1&&g<=12)selectedGrade=g}catch{}
 try{const eg=localStorage.getItem(keys.enGoal);if(['curriculum','specialized','intl'].includes(eg))englishGoal=eg}catch{}
 try{const raw=localStorage.getItem(keys.course);if(raw){const data=JSON.parse(raw);(data?.attempts||[]).forEach(a=>hydrateBankId(a.q,bank));(data?.draft?.ids||[]).forEach(id=>hydrateBankId(id,bank));if(validCourseState(data,bank))state=data;else warning='Bản lưu khóa học chưa đọc được. Chưa ghi đè dữ liệu cũ.'}}catch{warning='Không đọc được bản lưu khóa học; chưa ghi đè dữ liệu cũ.'}
}
loadActiveProfile();
function switchProfile(id){if(!profiles.list.some(x=>x.id===id))return;profiles.active=id;saveProfiles();loadActiveProfile();rerender?.()}
function collectSkillNotes(){const prefix=activeKeys().notePrefix,notes={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(prefix))notes[k.slice(prefix.length)]=localStorage.getItem(k)||''}}catch{}return notes}
function save(){if(warning)return;try{localStorage.setItem(activeKeys().course,JSON.stringify(state))}catch{warning='Chưa lưu được tiến bộ. Em có thể tải bản sao trước khi rời trang.'}}
const a=(label,route,secondary=false)=>`<a class="button ${secondary?'secondary':''}" href="#${route}">${label}</a>`;
const btn=(label,attrs='',secondary=false)=>`<button class="button ${secondary?'secondary':''}" ${attrs}>${label}</button>`;
const head=(tag,title,desc)=>`<div class="section-heading"><span class="eyebrow">${tag}</span><h1>${title}</h1><p>${desc}</p></div>`;
let lastMathTab='year';
export const getSelectedGrade=()=>selectedGrade;
export const getActiveProfileName=()=>activeProfile().name;
export function syncGrade(r){let g;if(/^(?:lesson|english-topic)\//.test(r))g=4;else if(r.startsWith('adventure/'))g=Number(r.split('/')[1])||5;else if(r.startsWith('school-exam/')){const p=findSchoolPaper(r.split('/')[1]);g=p?.grade||5}else if(r.startsWith('term-exams/'))g=Number(r.split('/')[1])||6;else if(r.startsWith('reasoning/')||r.startsWith('english-challenge/')||r.startsWith('math-bank-exam/')||r.startsWith('english-bank-exam/'))g=Number(r.split('/')[1]);else if(/LOG-(\d+)-/.test(r))g=Number(r.match(/LOG-(\d+)-/)[1]);else if(/EN(\d{2})[TR]\d+/.test(r))g=Number(r.match(/EN(\d{2})[TR]\d+/)[1]);else if(/^year-(?:legacy|lesson|practice|check|recall|result|q)(?:$|\/)/.test(r))g=4;else if(r.startsWith('grade/')||r.startsWith('exit/')||r.startsWith('exit-test/'))g=Number(r.split('/')[1].split('.')[0]);else{const m=r.match(/G(\d{2})[TR]\d+/);if(m)g=Number(m[1]);else if(/(?:^|\/)M\d{2}/.test(r))g=4}if(g>=1&&g<=12){selectedGrade=g;try{localStorage.setItem(activeKeys().grade,String(g))}catch{}}return selectedGrade}
const gradeModules=()=>modules.filter(m=>m.grade===selectedGrade).sort((a,b)=>a.number-b.number),gradeReviews=()=>course.reviews.filter(r=>r.grade===selectedGrade),activeIds=()=>gradeModules().map(m=>m.id),topicNumber=id=>units[id]?.number||englishCourse.units[id]?.number||Number(id.slice(1));
const enModules=()=>englishCourse.modules.filter(m=>m.grade===selectedGrade).sort((a,b)=>a.number-b.number),enReviews=()=>englishCourse.reviews.filter(r=>r.grade===selectedGrade);
const title=id=>/^MX(\d+)$/.test(id)?'Toán Lớp '+id.slice(2)+' · Kho 500 đề':/^EX(\d+)$/.test(id)?'Tiếng Anh Lớp '+id.slice(2)+' · Kho 500 đề':findSchoolPaper(id)?.title||OFFICIAL_SCHOOLS_56.find(p=>p.id===id)?.school||OFFICIAL_SCHOOLS_910.find(p=>p.id===id)?.school||G6_TERM_SCHOOLS.find(p=>p.id===id)?.name||course.methods[id]?.title||englishCourse.units[id]?.title||examPacks.find(p=>p.id===id)?.title||modules.find(m=>m.id===id)?.title||introLessons.find(l=>l.id===id?.toLowerCase())?.title||id;
const tabs=(subject='math')=>{const r=location.hash.slice(1),en=subject==='english';if(!en){return r==='math-tests'||r==='math-tests/vault'?'':`<nav class="year-tabs course-tabs" aria-label="Trong môn Toán"><a class="button secondary" href="#math-tests">Luyện đề thi →</a></nav>`}const current=r==='english-tests'?'english-tests':r.startsWith('english-challenge/')?'english-challenge/'+selectedGrade:'english';return `<nav class="year-tabs course-tabs" aria-label="Trong môn Anh">${[['english','Lộ trình'],['english-challenge/'+selectedGrade,'Nghe & Thử thách'],['english-tests','Luyện đề thi']].map(([id,t])=>`<a class="button ${current===id?'':'secondary'}" href="#${id}" ${current===id?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`};
const navBack=id=>`<a class="back-link" href="#unit/${id}">← ${title(id)}</a>`;
function statStrip(){const read=Object.keys(state.read).filter(k=>activeIds().some(id=>k.startsWith(id+'-'))).length,touched=activeIds().filter(id=>unitEvidence(state,id).all.length).length,independent=activeIds().filter(id=>unitEvidence(state,id).level>=2).length;return `<div class="year-stats"><div><strong>${read}<small>/${gradeModules().length*3}</small></strong><span>bài nhỏ đã đánh dấu xem</span></div><div><strong>${touched}<small>/${gradeModules().length}</small></strong><span>mục đã có bài làm</span></div><div><strong>${independent}</strong><span>mục tự làm được trong lượt kiểm tra</span></div><div><strong>${activeIds().filter(id=>unitEvidence(state,id).level===3).length}</strong><span>mục có bằng chứng nhớ lại</span></div></div>`}
const testLevels=[['basic','Cơ bản'],['advanced','Nâng cao'],['challenge','Thử thách']];
function levelLinks(id,en=false){return `<div class="test-level-links">${testLevels.map(([key,label])=>a(label,en==='grade'?'english-grade-test/'+id+'.'+key:en?'english-test/'+key:'review/'+id+'/'+key,true)).join('')}</div>`}
function overview(){lastMathTab='year';const items=[...gradeModules().map(m=>({...m,type:'unit'})),...gradeReviews().map((r,i)=>({...r,index:i+1,type:'test'})),...skillsByGrade[selectedGrade].map((s,i)=>({type:'logic',week:introWeeks[i],title:s.name,slot:i}))].sort((x,y)=>parseInt(x.week)-parseInt(y.week));return head('TOÁN · LỚP '+selectedGrade,'Lộ trình học','Chọn một chủ đề để đọc bài hoặc luyện tập. Khi đến bài ôn tập, em thử tự làm trước rồi xem phần cần ôn thêm.')+tabs()+renderAdventureBanner(selectedGrade)+`<div class="subject-utility"><span>${gradeModules().length} chủ đề · 35 tuần · ${gradeReviews().length} bài ôn tập · ${skillsByGrade[selectedGrade].length} bài tư duy mở rộng</span><a href="#year-progress">Xem tiến bộ →</a></div><div class="timeline-legend" aria-label="Phân loại nội dung trong lộ trình"><span class="legend-item legend-core"><i></i>Chủ đề chính</span><span class="legend-item legend-test"><i></i>Bài ôn tập định kỳ</span><span class="legend-item legend-logic"><i></i>Bài học thêm tư duy (ngoài chương trình Bộ GD&amp;ĐT · tự chọn)</span></div><div class="year-timeline">${items.map(m=>{if(m.type==='logic')return `<article class="timeline-group logic-group"><a class="year-node logic-node" href="#reasoning/${selectedGrade}/${m.slot}"><div class="week-marker logic-marker"><small>TƯ DUY</small><strong>✦</strong><span>Tuần ${m.week}</span></div><div class="node-content"><div class="logic-badges"><span class="logic-pill">BÀI HỌC THÊM TƯ DUY</span><span class="logic-sub-pill">Ngoài chương trình chính của Bộ GD&amp;ĐT · Tự chọn</span></div><h2>${m.title}</h2><p>Em có thể thử thêm các bài suy luận hoặc học tiếp chủ đề trên lớp.</p></div><span class="node-state logic-cta">Mở bài →</span></a></article>`;const topic=m.type==='unit',e=topic?unitEvidence(state,m.id):null;return `<details class="timeline-group ${topic?'':'test-group'}"><summary class="year-node ${topic?'':'review-node'}"><div class="week-marker"><small>TUẦN</small><strong>${m.week}</strong></div><div class="node-content"><span class="eyebrow">${topic?'CHỦ ĐỀ '+topicNumber(m.id):'ÔN TẬP SỐ '+m.index}</span><h2>${topic?m.title:'Bài ôn tập số '+m.index}</h2><p>${topic?m.goal:m.title+' · '+reviewScope(m)}</p><small>${topic?e.read+'/3 bài đã xem · '+e.label:'Cơ bản · Nâng cao · Thử thách'}</small></div><span class="node-state">Mở ra <span aria-hidden="true">⌄</span></span></summary><div class="timeline-children">${topic?`<a href="#topic/${m.id}/theory"><span>▤</span><div><b>Lý thuyết</b><small>Giải thích, hình minh họa và phương pháp giải</small></div><span>→</span></a><a href="#topic/${m.id}/practice"><span>✎</span><div><b>Thực hành</b><small>Bài luyện theo mức và tự kiểm tra chủ đề này</small></div><span>→</span></a>`:levelLinks(m.id)}</div></details>`}).join('')}${transitionNode()}</div><p class="small">Thứ tự và thời gian là gợi ý của Mầm; có thể khác bộ sách trên lớp. Em có thể học bài tiếp theo dù chưa làm phần Tư duy mở rộng và Thử thách.</p>`}
function transitionNode(){
 if(selectedGrade===6){
  return `<details class="timeline-group test-group transition-node"><summary class="year-node review-node"><div class="week-marker"><small>TRƯỜNG</small><strong>★</strong></div><div class="node-content"><span class="eyebrow">ĐỀ TRƯỜNG ĐIỂM &amp; ĐÍCH NGẮM CHUYÊN 10</span><h2>Đề Giữa kỳ / Học kỳ Lớp 6 &amp; Nền Chuyên 10 sớm</h2><p>Thử làm đề giữa kỳ và cuối kỳ của các trường Ams, Cầu Giấy, Archimedes, Ngô Sĩ Liên, Trần Đại Nghĩa và thử sức sớm các câu Số học / Tổ hợp trong Kho đề 9→10.</p></div><span>⌄</span></summary><div class="timeline-children">${a('Kho đề Giữa kỳ & Học kỳ Lớp 6','term-exams/6')}${a('Xem đích ngắm Kho đề Chuyên 9→10','exit/9',true)}</div></details>`;
 }
 const t=allGrades.transitions[selectedGrade];if(!t)return '';return `<details class="timeline-group test-group transition-node"><summary class="year-node review-node"><div class="week-marker"><small>MỐC</small><strong>★</strong></div><div class="node-content"><span class="eyebrow">CHUYỂN CẤP</span><h2>${t.title}</h2><p>${selectedGrade===5?'Nền vào 6 và phần Toán khảo sát chọn lọc':selectedGrade===9?'Vào 10 phổ thông và luyện chuyên':'Toán THPT và định lượng dùng xét tuyển đại học'}</p></div><span>⌄</span></summary><div class="timeline-children">${a('Chọn bài chuyển cấp','exit/'+selectedGrade)}</div></details>`
}
function schoolHub56(){
 const countrySchools=OFFICIAL_SCHOOLS_56.filter(s=>s.country===selectedExamCountry);
 const curCountry=EXAM_COUNTRIES_56.find(c=>c.id===selectedExamCountry)||EXAM_COUNTRIES_56[0];
 const totalOfficialPapers=OFFICIAL_PAPERS_56.length;
 const totalOfficialQs=OFFICIAL_PAPERS_56.reduce((n,p)=>n+p.items.length,0);
 return `<section class="school-hub-section">
  <div class="pilot-section-head"><div><span class="eyebrow">KHO ĐỀ TRƯỜNG CHUYÊN CHÍNH THỨC · QUỐC GIA → TRƯỜNG → NĂM</span><h2>Đề tuyển sinh vào lớp 6</h2></div><span class="pill">Đã có ${totalOfficialPapers} đề chính thức (${totalOfficialQs} câu)</span></div>
  <p class="small" style="margin:-4px 0 14px">Chọn quốc gia, trường rồi chọn năm có nhãn <b>Đề chính thức</b>. Mỗi đề có ghi nguồn và thời gian làm bài.</p>
  <div class="country-tabs" role="tablist" aria-label="Chọn quốc gia">${EXAM_COUNTRIES_56.map(c=>{
   const sCount=OFFICIAL_SCHOOLS_56.filter(s=>s.country===c.id).length;
   const pCount=OFFICIAL_PAPERS_56.filter(p=>OFFICIAL_SCHOOLS_56.find(s=>s.id===p.schoolId)?.country===c.id).length;
   const active=c.id===selectedExamCountry;
   return `<button type="button" role="tab" aria-selected="${active}" class="country-tab ${active?'is-active':''}" data-exam-country="${c.id}"><strong>${c.flag} ${esc(c.name)}</strong><small>${sCount} trường${pCount?` · ${pCount} đề thật`:' · Đợt 3'}</small></button>`;
  }).join('')}</div>
  <p class="country-desc">${curCountry.flag} <b>${esc(curCountry.name)}:</b> ${esc(curCountry.desc)}</p>
  <div class="school-card-list">${countrySchools.map(s=>{
   const readyCount=s.years.filter(y=>paperForSchoolYear(s.id,y)).length;
   return `<article class="year-panel school-card">
    <div class="school-card-top">
     <div class="logic-badges"><span class="pill">${esc(s.badge)}</span><span class="school-city-tag">📍 ${esc(s.city)}</span><span class="pill ${readyCount?'school-score-pill':''}">${readyCount?`✓ Đã có ${readyCount} đề chính thức`:'Đợt 2 · Sắp nhập đề gốc'}</span></div>
     <h3>${esc(s.school)}</h3>
     <p class="school-format"><b>Cấu trúc đề thật:</b> ${esc(s.realFormat)}</p>
     <p class="small school-honest-note">ℹ ${esc(s.statusNote)}</p>
    </div>
    <details class="coverage-accordion"><summary class="coverage-bar"><span>📋 Hướng dẫn cấu trúc &amp; Đối chiếu độ phủ chương trình Mầm</span><span class="lesson-bar-status"><span class="lesson-open-lbl">Mở đối chiếu ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span></span></summary><div class="coverage-body"><p class="coverage-summary"><b>Đánh giá trung thực:</b> ${esc(s.coverageSummary)}</p><div class="coverage-rows">${s.coverage.map(c=>`<div class="coverage-row cov-${c.status}"><span class="cov-badge cov-badge-${c.status}">${esc(c.label)}</span><div class="cov-main"><b>${esc(c.topic)}</b>${c.links?.length?`<div class="cov-links">${c.links.map(l=>`<a href="#${l.route}">${esc(l.label)} →</a>`).join('')}</div>`:''}</div></div>`).join('')}</div></div></details>
    <div class="year-archive-block">
     <h4>📅 Chọn đề theo năm (${s.years[s.years.length-1]}–${s.years[0]})</h4>
     <div class="year-archive-grid">${s.years.map(y=>{
      const paper=paperForSchoolYear(s.id,y);
      if(!paper)return `<div class="year-paper-chip is-pending"><strong>Năm ${y}</strong><small>Sắp nhập đề gốc</small></div>`;
      const ctx='SCHOOL.'+paper.id;
      const sessions=[...new Map(state.attempts.filter(x=>x.context===ctx).map(x=>[x.session,state.attempts.filter(y2=>y2.session===x.session)])).values()];
      const lastSess=sessions.at(-1);
      const autoLast=lastSess?.filter(x=>!bank[x.q]?.selfCheck);
      const sub=paperBreakdown(paper)+` · ${paper.minutes} phút`+(autoLast?.length?` · Lần gần nhất đúng ${autoLast.filter(x=>x.correct).length}/${autoLast.length} câu chấm tự động`:'');
      return `<a class="year-paper-chip is-official ${lastSess?'is-done':''}" href="#school-exam/${paper.id}" title="${esc(paper.title)}"><em>Đề chính thức</em><strong>Năm ${y}</strong><small>${sub}</small></a>`;
     }).join('')}</div>
    </div>
   </article>`;
  }).join('')}</div>
 </section>`;
}
function nextUndoneBankNo(grade,tier){
 const done=new Set(state.attempts.filter(x=>x.context?.startsWith(`MATH_GEN.${grade}.${tier}.`)).map(x=>Number(x.context.split('.')[3])));
 for(let n=1;n<=500;n++)if(!done.has(n))return n;
 return 1;
}
function dualVaultGuide56(){
 const nextChg=nextUndoneBankNo(5,'challenge'),nextBrk=nextUndoneBankNo(5,'breakthrough');
 return `<section class="year-panel dual-vault-guide">
  <span class="eyebrow">GỢI Ý ÔN THI VÀO LỚP 6</span>
  <h2>Luyện theo chủ đề mỗi tuần, sau đó thử sức với đề các năm trước</h2>
  <div class="dual-vault-grid">
   <article class="dual-vault-card is-gym">
    <span class="pill">Luyện hằng tuần</span>
    <h3>Kho 500 đề Toán lớp 5 của Mầm</h3>
    <p>Chọn dạng bài em muốn luyện, chẳng hạn như tính thời gian hai xe gặp nhau hoặc tìm tỉ số diện tích. Sau khi nộp bài, hãy xem lại câu sai và mở bài học liên quan. Thử một mã đề khác để tập giải với số liệu mới.</p>
   </article>
   <article class="dual-vault-card is-arena">
    <span class="pill">Thi thử</span>
    <h3>Đề tuyển sinh các năm trước</h3>
    <p>Chọn một đề của trường em muốn thi và làm trong thời gian quy định. Khi xem kết quả, hãy ghi lại những câu em chưa kịp làm và những câu em cần ôn thêm.</p>
   </article>
  </div>
  <div class="dual-vault-actions">${a(`Luyện đề Thử thách – Trường chuyên #${nextChg}`,'math-bank-exam/5/challenge/'+nextChg)}${a(`Thử sức đề Đột phá 60p #${nextBrk}`,'math-bank-exam/5/breakthrough/'+nextBrk,true)}${a('Mở toàn bộ Kho 500 đề Toán 5','math-tests/vault',true)}</div>
 </section>`;
}
function schoolHub910(){
 const countrySchools=OFFICIAL_SCHOOLS_910.filter(s=>s.country===selectedExamCountry910);
 const curCountry=EXAM_COUNTRIES_910.find(c=>c.id===selectedExamCountry910)||EXAM_COUNTRIES_910[0];
 const totalOfficialPapers=OFFICIAL_PAPERS_910.length;
 const totalOfficialQs=OFFICIAL_PAPERS_910.reduce((n,p)=>n+p.items.length,0);
 const g6ReadyCount=OFFICIAL_PAPERS_910.reduce((n,p)=>n+p.items.filter(x=>x.g6Ready).length,0);
 return `<section class="school-hub-section">
  <div class="pilot-section-head"><div><span class="eyebrow">KHO ĐỀ CHUYÊN 9 → 10 CHÍNH THỨC · QUỐC GIA → TRƯỜNG → NĂM</span><h2>Đề tuyển sinh vào lớp 10 và đề thi quốc tế</h2></div><span class="pill">Đã có ${totalOfficialPapers} đề chính thức (${totalOfficialQs} câu)</span></div>
  <p class="small" style="margin:-4px 0 12px">Mầm chấm tự động các câu trắc nghiệm và câu nhập đáp số. Với câu tự luận, em làm trên giấy rồi mở lời giải sau khi nộp để đối chiếu từng bước. Có <b>${g6ReadyCount} câu</b> gắn nhãn <span class="g6-ready-badge">🌱 Lớp 6 có thể thử sức</span>.</p>
  <article class="year-panel g6-bridge-banner" style="margin:0 0 14px;padding:12px 16px"><p style="margin:0;font-size:14px"><b>🎯 Dành cho học sinh Lớp 6 muốn chuẩn bị sớm Chuyên 10:</b> Đừng học vẹt kiến thức lớp 8–9 — hãy rèn trước <b>4 kỹ năng Nền Chuyên 10 ngay trong Lớp 6</b>: <a href="#reasoning/6/2">Số học &amp; Nghiệm nguyên</a> · <a href="#reasoning/6/3">Nguyên lý Dirichlet</a> · <a href="#reasoning/6/4">Bất biến &amp; Trò chơi</a> · <a href="#reasoning/6/5">Cực trị rời rạc</a>, rồi thử sức các câu gắn nhãn xanh bên dưới!</p></article>
  <div class="country-tabs country-tabs-4" role="tablist" aria-label="Chọn quốc gia 9 lên 10">${EXAM_COUNTRIES_910.map(c=>{
   const sCount=OFFICIAL_SCHOOLS_910.filter(s=>s.country===c.id).length;
   const pCount=OFFICIAL_PAPERS_910.filter(p=>OFFICIAL_SCHOOLS_910.find(s=>s.id===p.schoolId)?.country===c.id).length;
   const active=c.id===selectedExamCountry910;
   return `<button type="button" role="tab" aria-selected="${active}" class="country-tab ${active?'is-active':''}" data-country910="${c.id}"><strong>${c.flag} ${esc(c.name)}</strong><small>${sCount} trường · ${pCount} đề thật</small></button>`;
  }).join('')}</div>
  <p class="country-desc">${curCountry.flag} <b>${esc(curCountry.name)}:</b> ${esc(curCountry.desc)}</p>
  <div class="school-card-list">${countrySchools.map(s=>{
   const readyCount=s.years.filter(y=>paperForSchool910Year(s.id,y)).length;
   return `<article class="year-panel school-card">
    <div class="school-card-top">
     <div class="logic-badges"><span class="pill">${esc(s.badge)}</span><span class="school-city-tag">📍 ${esc(s.city)}</span><span class="pill ${readyCount?'school-score-pill':''}">${readyCount?`✓ Đã có ${readyCount} đề chính thức`:'Sắp nhập đề gốc'}</span></div>
     <h3>${esc(s.school)}</h3>
     <p class="school-format"><b>Cấu trúc đề thật:</b> ${esc(s.realFormat)}</p>
     <p class="small school-honest-note">ℹ ${esc(s.statusNote)}</p>
    </div>
    <details class="coverage-accordion"><summary class="coverage-bar"><span>📋 Hướng dẫn cấu trúc &amp; Bản đồ chuẩn bị sớm từ Lớp 6 → Lớp 9</span><span class="lesson-bar-status"><span class="lesson-open-lbl">Mở đối chiếu ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span></span></summary><div class="coverage-body"><p class="coverage-summary"><b>Đánh giá trung thực:</b> ${esc(s.coverageSummary)}</p><div class="coverage-rows">${s.coverage.map(c=>`<div class="coverage-row cov-${c.status}"><span class="cov-badge cov-badge-${c.status}">${esc(c.label)}</span><div class="cov-main"><b>${esc(c.topic)}</b>${c.links?.length?`<div class="cov-links">${c.links.map(l=>`<a href="#${l.route}">${esc(l.label)} →</a>`).join('')}</div>`:''}</div></div>`).join('')}</div></div></details>
    <div class="year-archive-block">
     <h4>📅 Chọn đề theo năm (${s.years[s.years.length-1]}–${s.years[0]})</h4>
     <div class="year-archive-grid">${s.years.map(y=>{
      const paper=paperForSchool910Year(s.id,y);
      if(!paper)return `<div class="year-paper-chip is-pending"><strong>Năm ${y}</strong><small>Sắp nhập đề gốc</small></div>`;
      const g6N=paper.items.filter(x=>x.g6Ready).length;
      const sub=paperBreakdown(paper)+(g6N?` · 🌱 ${g6N} câu cho lớp 6`: '');
      return `<a class="year-paper-chip is-official" href="#school-exam/${paper.id}" title="${esc(paper.title)}"><em>Đề chính thức</em><strong>Năm ${y}</strong><small>${sub}</small></a>`;
     }).join('')}</div>
    </div>
   </article>`;
  }).join('')}</div>
 </section>`;
}
function g6TermExamsPage(){
 const curTerm=G6_TERM_PERIODS.find(t=>t.id===selectedG6Term)||G6_TERM_PERIODS[0];
 const totalPapers=G6_TERM_PAPERS.length;
 const totalQs=G6_TERM_PAPERS.reduce((n,p)=>n+p.items.length,0);
 const termPapers=g6TermPapersFor(selectedG6Term);
 return `<a class="back-link" href="#year">← Lộ trình Toán lớp 6</a>`+head('TOÁN LỚP 6','Đề kiểm tra giữa kỳ và cuối kỳ',`Chọn kỳ kiểm tra rồi chọn trường. Kho đề có ${totalPapers} đề với ${totalQs} câu. Em làm phần tự luận trên giấy và xem lời giải sau khi nộp bài.`)+`<section class="school-hub-section">
  <div class="country-tabs country-tabs-4" role="tablist" aria-label="Chọn kỳ kiểm tra Lớp 6">${G6_TERM_PERIODS.map(t=>{
   const cnt=g6TermPapersFor(t.id).length;
   const active=t.id===selectedG6Term;
   return `<button type="button" role="tab" aria-selected="${active}" class="country-tab ${active?'is-active':''}" data-g6-term="${t.id}"><strong>📘 ${esc(t.name)}</strong><small>${t.badge} · ${cnt} đề thật</small></button>`;
  }).join('')}</div>
  <p class="country-desc">📘 <b>${esc(curTerm.name)} (${curTerm.badge}):</b> ${esc(curTerm.desc)}</p>
  <div class="school-card-list">${termPapers.map(paper=>{
   const sch=G6_TERM_SCHOOLS.find(s=>s.id===paper.schoolId);
   const ctx='SCHOOL.'+paper.id;
   const sessions=[...new Map(state.attempts.filter(x=>x.context===ctx).map(x=>[x.session,state.attempts.filter(y2=>y2.session===x.session)])).values()];
   const lastSess=sessions.at(-1);
   const autoLast=lastSess?lastSess.filter(x=>!bank[x.q]?.selfCheck):[];
   const doneTxt=lastSess?(autoLast.length?`✓ Lần gần nhất: ${autoLast.filter(x=>x.correct).length}/${autoLast.length} câu tự động`:'✓ Đã nộp bài'):'Chưa làm';
   return `<article class="year-panel school-card">
    <div class="school-card-top">
     <div class="logic-badges"><span class="pill">${esc(sch?.badge||'TRƯỜNG ĐIỂM')}</span><span class="school-city-tag">📍 ${esc(sch?.city||'Việt Nam')}</span><span class="pill school-score-pill">Năm ${paper.year} · ${paper.minutes} phút</span></div>
     <h3>${esc(paper.title)}</h3>
     <p class="small school-honest-note">ℹ ${esc(paper.source)}</p>
    </div>
    <div class="school-card-actions">${a(`Làm đề này · ${paperBreakdown(paper)}`,'school-exam/'+paper.id)}<span class="pill" style="align-self:center">${doneTxt}</span></div>
   </article>`;
  }).join('')}</div>
  <article class="year-panel g6-bridge-banner" style="margin-top:18px"><h2>Thử sức với một số câu thi vào lớp 10</h2><p>Em có thể bắt đầu với các câu có nhãn 🌱. Nếu gặp bài khó, hãy xem lại cách đếm, chia nhóm hoặc tìm quy luật trong phần rèn luyện tư duy.</p><div class="dual-vault-actions">${a('Xem đề thi vào lớp 10','exit/9')}${a('Rèn luyện tư duy lớp 6','reasoning/6',true)}</div></article>
 </section>`;
}
function uniHub12(){
 const curTrack=UNI_TRACKS_12.find(t=>t.id===selectedUniTrack)||UNI_TRACKS_12[0];
 const totalPapers=OFFICIAL_PAPERS_UNI.length;
 const totalQs=OFFICIAL_PAPERS_UNI.reduce((n,p)=>n+p.items.length,0);
 return `<section class="school-hub-section">
  <div class="pilot-section-head"><div><span class="eyebrow">KHO ĐỀ THI ĐẠI HỌC CHÍNH THỨC BỘ GD&amp;ĐT (2005 → 2025)</span><h2>Đề Toán Đại học Khối A, Khối B &amp; THPT Quốc gia</h2></div><span class="pill">Đã có ${totalPapers} đề chính thức (${totalQs} câu)</span></div>
  <p class="small" style="margin:-4px 0 12px">Chọn <b>khối A hoặc khối B</b> để xem đề từ năm 2005 đến 2014. Chọn <b>THPT</b> để xem đề từ năm 2015 đến 2025. Với câu tự luận, em làm bài trên giấy rồi mở lời giải và tiêu chí tự chấm sau khi nộp.</p>
  <div class="country-tabs" style="grid-template-columns:repeat(3,minmax(0,1fr))" role="tablist" aria-label="Chọn khối thi Đại học">${UNI_TRACKS_12.map(tr=>{
   const cnt=OFFICIAL_PAPERS_UNI.filter(p=>p.track===tr.id).length;
   const active=tr.id===selectedUniTrack;
   return `<button type="button" role="tab" aria-selected="${active}" class="country-tab ${active?'is-active':''}" data-unitrack="${tr.id}"><strong>🎓 ${esc(tr.name)}</strong><small>${cnt}/${tr.years.length} năm sẵn sàng</small></button>`;
  }).join('')}</div>
  <p class="country-desc">🎓 <b>${esc(curTrack.name)}:</b> ${esc(curTrack.desc)}</p>
  <article class="year-panel school-card">
   <div class="school-card-top">
    <div class="logic-badges"><span class="pill">${esc(curTrack.badge)}</span><span class="pill school-score-pill">✓ Đã có ${OFFICIAL_PAPERS_UNI.filter(p=>p.track===curTrack.id).length}/${curTrack.years.length} năm</span></div>
    <h3>${esc(curTrack.name)}</h3>
   </div>
   <details class="coverage-accordion"><summary class="coverage-bar"><span>📋 Đối chiếu độ phủ chương trình Toán THPT của Mầm</span><span class="lesson-bar-status"><span class="lesson-open-lbl">Mở đối chiếu ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span></span></summary><div class="coverage-body"><div class="coverage-rows">${curTrack.coverage.map(c=>`<div class="coverage-row cov-${c.status}"><span class="cov-badge cov-badge-${c.status}">${esc(c.label)}</span><div class="cov-main"><b>${esc(c.topic)}</b>${c.links?.length?`<div class="cov-links">${c.links.map(l=>`<a href="#${l.route}">${esc(l.label)} →</a>`).join('')}</div>`:''}</div></div>`).join('')}</div></div></details>
   <div class="year-archive-block">
    <h4>📅 Chọn đề theo năm (${curTrack.years[curTrack.years.length-1]}–${curTrack.years[0]})</h4>
    <div class="year-archive-grid">${curTrack.years.map(y=>{
     const paper=paperForUniTrackYear(curTrack.id,y);
     if(!paper)return `<div class="year-paper-chip is-pending"><strong>Năm ${y}</strong><small>Sắp nhập đề gốc</small></div>`;
     const sub=paperBreakdown(paper)+(paper.id==='UNI-THPT-2025'?' · 3 phần':'');
     return `<a class="year-paper-chip is-official" href="#school-exam/${paper.id}" title="${esc(paper.title)}"><em>Đề chính thức</em><strong>Năm ${y}</strong><small>${sub}</small></a>`;
    }).join('')}</div>
   </div>
  </article>
  <article class="year-panel g6-bridge-banner" style="margin-top:16px"><span class="eyebrow">TƯ DUY TỐC ĐỘ &amp; PHẢN XẠ LIÊN MÔN</span><h2>🏔️ Đấu trường Đường lên đỉnh Olympia (Toán Tư duy &amp; Bẫy ngôn từ)</h2><p>Chọn một gói câu hỏi để luyện tính nhẩm, suy luận và đọc kỹ dữ kiện trong thời gian giới hạn.</p><div class="dual-vault-actions">${a('Vào Đấu trường Olympia','olympia')}</div></article>
 </section>`;
}
function olympiaPage(){
 const totalQs=OLYMPIA_PACKS.reduce((n,p)=>n+p.items.length,0);
 return `<a class="back-link" href="#year">← Lộ trình Toán lớp ${selectedGrade}</a>`+head('ĐẤU TRƯỜNG OLYMPIA','Luyện tính nhanh và suy luận',`Có ${totalQs} câu chia thành ${OLYMPIA_PACKS.length} gói. Em chọn một gói, xem số câu và thời gian làm bài rồi bắt đầu khi sẵn sàng.`)+`<section class="school-hub-section">
  <div class="school-card-list">${OLYMPIA_PACKS.map(pack=>{
   const g6N=pack.items.filter(x=>x.g6Ready).length;
   return `<article class="year-panel school-card">
    <div class="school-card-top">
     <div class="logic-badges"><span class="pill">${esc(pack.badge)}</span><span class="g6-ready-badge">🌱 ${g6N}/${pack.items.length} câu cho lớp 5–6</span><span class="pill school-score-pill">${pack.items.length} câu · ${pack.minutes} phút</span></div>
     <h3>${esc(pack.title)}</h3>
     <p class="small school-honest-note">ℹ ${esc(pack.source)}</p>
    </div>
    <div class="school-card-actions">${a('Làm gói câu hỏi này →','school-exam/'+pack.id)}</div>
   </article>`;
  }).join('')}</div>
  <section class="year-panel dual-vault-guide" style="margin-top:18px">
   <span class="eyebrow">GỢI Ý LUYỆN TẬP</span>
   <h2>Bốn kỹ năng có thể luyện thêm sau khi thi thử</h2>
   <p class="small" style="margin:-4px 0 14px">Chọn kỹ năng em muốn cải thiện rồi mở bài tập theo lớp ở bên dưới.</p>
   <div class="coverage-rows">${OLYMPIA_CURRICULUM_UPGRADES.map(u=>`<div class="coverage-row cov-full"><span class="cov-badge cov-badge-full">${esc(u.targetGrades)}</span><div class="cov-main"><b>🏔️ Từ Olympia: ${esc(u.olympiaSignal)}</b><p class="small" style="margin:4px 0"><b>Điểm dễ nhầm</b> ${esc(u.gapInSchool)}</p><p class="small" style="margin:4px 0;color:#1b4d37"><b>Gợi ý luyện tập</b> ${esc(u.mUpgrade)}</p><div class="cov-links">${u.links.map(l=>`<a href="#${l.route}">${esc(l.label)} →</a>`).join('')}</div></div></div>`).join('')}</div>
  </section>
 </section>`;
}
function exitPage(g){
 const t=allGrades.transitions[g];if(!t)return overview();
 const subtitle=g===5?'Chọn quốc gia, trường và năm để xem đề tuyển sinh vào lớp 6. Em cũng có thể luyện theo chủ đề trong kho đề của Mầm.':g===9?'Chọn quốc gia, trường và năm để xem đề thi vào lớp 10. Câu có nhãn 🌱 phù hợp để học sinh lớp 6 thử sức.':'Chọn khối thi và năm để xem đề. Em cũng có thể luyện đề 22 câu theo cấu trúc năm 2025 hoặc thử sức với các gói câu hỏi Olympia.';
 const legacyExitBlock=g===5?dualVaultGuide56():`<section class="year-panel"><h2>${g===9?'Bộ đề tổng hợp Mầm (Nền vào 10 & Luyện chuyên)':'Bộ đề bổ trợ Mầm (Toán cuối THPT)'}</h2><p>${t.note}</p><div class="test-level-links">${testLevels.map(([key,label])=>a(label+' · '+t.minutes[key]+' phút','exit-test/'+g+'.'+key,true)).join('')}</div><p class="small">Mỗi bộ gồm 12 câu trong phạm vi Toán do Mầm tự biên soạn để luyện bổ trợ song song với Kho đề chính thức theo năm ở trên.</p></section>`;
 const sourcesBlock=g===5||g===9||g===12
  ? `<details class="coverage-accordion exit-sources-accordion"><summary class="coverage-bar"><span>🔗 Nguồn đề và thông tin tuyển sinh</span><span class="lesson-bar-status"><span class="lesson-open-lbl">Mở danh sách nguồn ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span></span></summary><div class="coverage-body">${t.sources.map(x=>`<p style="margin:4px 0"><a href="${x.url}" target="_blank" rel="noopener">${x.title} →</a></p>`).join('')}<p class="small" style="margin:6px 0 0">Đã kiểm tra nguồn vào tháng 12/2026. Ba mẹ nên đối chiếu thông báo tuyển sinh đúng năm dự thi của Sở GD&amp;ĐT và nhà trường.</p></div></details>`
  : `<section class="year-panel"><h2>Đề gốc và thông tin tuyến tuyển sinh</h2>${t.sources.map(x=>`<p><a href="${x.url}" target="_blank" rel="noopener">${x.title}</a></p>`).join('')}<p class="small">Đã kiểm tra nguồn vào tháng 12/2026. Cần đối chiếu thông báo đúng năm dự thi; các đường dẫn nguồn không có nghĩa Mầm đã nhập và chấm toàn bộ đề gốc.</p></section>`;
 return `<a class="back-link" href="#year">← Lộ trình lớp ${g}</a>`+head('CHẶNG CHUYỂN CẤP',t.title,subtitle)+(g===5?schoolHub56():g===9?schoolHub910():g===12?uniHub12():'')+legacyExitBlock+(t.thpt?`<section class="year-panel"><h2>Làm quen định dạng Toán THPT · 90 phút</h2><p>${t.thpt.note}</p>${a('Làm đề 3 dạng câu hỏi','exit-test/12.thpt')}<p>ĐGNL/ĐGTD bên dưới có cấu trúc đa năng lực khác; bộ Toán này không thay toàn bộ các kỳ thi đó.</p></section><section class="year-panel"><h2>${t.quant.title}</h2><p>${t.quant.note}</p>${a('Luyện định lượng · 60 phút','exit-test/12.quant')}</section>`:'')+sourcesBlock;
}
function bankExamPanel(subject,grade){
 if(!(grade>=1&&grade<=12))return '';
 const isEn=subject==='english';
 const doneSet=new Set(state.attempts.filter(a=>a.context?.startsWith(isEn?`EN_GEN.${grade}.`:`MATH_GEN.${grade}.`)).map(a=>a.context));
 const tierOptions=isEn
  ? `<option value="basic">Cơ bản</option><option value="advanced">Nâng cao</option><option value="challenge">Thử thách</option>`
  : `<option value="basic">Cơ bản</option><option value="advanced">Nâng cao</option><option value="challenge">Thử thách - Trường chuyên</option><option value="breakthrough">Đột phá - 60 phút</option>`;
 const g5ParentTip=!isEn&&grade===5?`<p class="small" style="margin:6px 0 10px;color:#274c3b"><b>Gợi ý cho ba mẹ:</b> Hai mức <b>Thử thách – Trường chuyên</b> và <b>Đột phá</b> gồm hơn 40 khuôn bài sát các dạng Toán trọng tâm của Ams / Cầu Giấy / Nguyễn Tất Thành / Trần Đại Nghĩa và tự đổi số liệu mỗi mã đề để con luyện phản xạ thật, không học vẹt đáp án. Nên luyện hằng tuần song song với <a href="#exit/5">Kho đề chính thức các trường theo năm →</a>.</p>`:'';
 const mathDesc=grade<=3?'10 câu / 25 phút':'12–18 câu / 40–60 phút';
 return `<div class="course-method-teaser"><h3>Kho 500 đề ${isEn?'Tiếng Anh':'Toán'} · Lớp ${grade}</h3><p>${isEn?(grade<=3?'12 câu':'15 câu')+' / 35 phút theo ma trận chuẩn (Nghe ẩn lời thoại, Ngữ âm, Ngữ pháp, Đọc hiểu, Viết lại câu).':mathDesc+' với 4 mức độ từ Cơ bản, Nâng cao, Thử thách - Trường chuyên đến Đột phá.'} Đã hoàn thành: <b>${doneSet.size}</b> đề.</p>${g5ParentTip}<div class="course-listen" style="background:#f4f8ef"><label>Mức độ <select id="bank-tier-${subject}">${tierOptions}</select></label><label>Đề số (1–500) <input id="bank-no-${subject}" type="number" min="1" max="500" value="1" style="width:86px"></label>${btn('Mở đề này',`type="button" data-open-bank="${subject}"`)}${btn('Chọn đề ngẫu nhiên',`type="button" data-random-bank="${subject}"`,true)}</div></div>`;
}
function mathTestsPage(){
 lastMathTab='math-tests';
 const mathPacks=examPacks.filter(p=>p.subject==='math'&&selectedGrade>=p.minGrade&&selectedGrade<=p.maxGrade);
 const hasBank=selectedGrade>=1&&selectedGrade<=12;
 const t=allGrades.transitions[selectedGrade];
 const g6SpecialTeasers=selectedGrade===6?`<div class="course-method-teaser"><h3>Đề kiểm tra Toán lớp 6</h3><p>Chọn đề giữa kỳ hoặc cuối kỳ của học kỳ I và II. Sau khi nộp bài, em có thể đối chiếu từng bước của phần tự luận.</p>${a('Chọn kỳ kiểm tra','term-exams/6')}</div><div class="course-method-teaser"><h3>Thử sức với đề thi vào lớp 10</h3><p>Tìm các câu số học và tổ hợp có nhãn 🌱 dành cho học sinh lớp 6.</p>${a('Xem đề thi vào lớp 10','exit/9',true)}</div>`:'';
 const olympiaTeaser=selectedGrade>=5?`<div class="course-method-teaser"><h3>🏔️ Đấu trường Đường lên đỉnh Olympia (Toán · Logic · Liên môn)</h3><p>Chọn một gói câu hỏi để luyện tính nhẩm, tìm quy luật và đọc kỹ yêu cầu làm tròn trong thời gian giới hạn.</p>${a('Mở Đấu trường Olympia','olympia',true)}</div>`:'';
 const unifiedVault=(hasBank||t||mathPacks.length||selectedGrade>=5)?`<section id="exam-vault" class="year-panel"><span class="eyebrow">TỔNG HỢP CUỐI NĂM &amp; LUYỆN THI</span><h2>Kho đề tổng hợp · Toán Lớp ${selectedGrade}</h2><p>Gộp toàn bộ kho đề luyện thi, chặng chuyển cấp và đề tham khảo trường chuyên của lớp ${selectedGrade} vào một chỗ.</p>${bankExamPanel('math',selectedGrade)}${g6SpecialTeasers}${olympiaTeaser}${t?`<div class="course-method-teaser"><h3>Chặng chuyển cấp: ${t.title}</h3><p>${t.note}</p>${a('Mở bộ đề chuyển cấp','exit/'+selectedGrade,true)}</div>`:''}${mathPacks.length?`<div class="course-method-teaser"><h3>Đề tham khảo Trường Chuyên</h3><p>Các câu trích từ đề thi công bố thật (như Đề Chuyên Toán Hà Nội 2024–2025) để tham khảo độ khó.</p><div class="test-level-links">${mathPacks.map(p=>a(p.title,'math-exam/'+p.id,true)).join('')}</div></div>`:''}</section>`:'';
 return `<a class="back-link" href="#year">← Lộ trình Toán</a>`+head('TOÁN · LỚP '+selectedGrade,'Luyện đề thi','Ôn theo từng chặng trong năm ở trên, và luyện đề tổng hợp / chuyển cấp / trường chuyên ở khối Kho đề bên dưới.')+`<div class="subject-utility"><span>Ôn kiến thức đã học &amp; luyện đề thi</span><a href="#year-progress">Xem tiến bộ →</a></div>${gradeReviews().map((r,i)=>`<article class="year-panel"><span class="eyebrow">CHẶNG ÔN · TUẦN ${r.week}</span><h2>Bài ôn tập số ${i+1}</h2><p>${r.title} · ${reviewScope(r)}</p>${levelLinks(r.id)}</article>`).join('')}${unifiedVault}`;
}
function skillActivities(unit, view, selected) {
 if (!unit.skills?.length) return '';
 const practice = view === 'practice';
 return '<section class="year-panel"><h2>'+ (practice ? 'Bài tự làm theo kỹ năng' : 'Hoạt động thực hành vẽ &amp; lắp ghép') + '</h2>'+
  unit.skills.map(skill => `<details id="${skill.id}" ${selected===skill.id?'open':''}><summary>${skill.optional && !skill.title.startsWith('Chuyên đề') ? 'Chuyên đề lựa chọn · ' : ''}${esc(skill.title)}</summary>${practice ?
   `<div class="theory-prose">${fmtProse(skill.task)}</div><label>Nháp của em (tùy chọn)<textarea rows="2" maxlength="4000" data-skill-note="${skill.id}" aria-label="Nháp của em"></textarea></label><button type="button" data-show-criteria aria-expanded="false">Em đã làm · Tự đối chiếu</button><div class="theory-prose" hidden>${fmtProse(skill.criteria)}</div>` :
   `<div class="theory-prose">${fmtProse(skill.method)}</div>${skillPicture(skill.id)}<p style="margin-top:10px"><a href="#topic/${unit.id}/practice/${skill.id}">Sang bài tự làm →</a></p>`}</details>`).join('')+'</section>';
}
function workshopPanel(unit, view) {
 const w = unit.workshop;
 if (!w) return '';
 const action = a('Tự làm bài áp dụng', 'solve/'+w.exercise);
 if (view === 'practice') return `<section class="year-panel"><h2>${esc(w.title)}</h2>${action}</section>`;
 return `<section class="year-theory"><h2>${esc(w.title)}</h2><p>${esc(w.body)}</p><details><summary>Xem ví dụ và cách giải</summary><p>${esc(w.example)}</p><p>${esc(w.trap)}</p></details>${action}</section>`;
}
function fmtProse(s){
 const lines=String(s||'').split('\n').filter(x=>x.trim());
 let out='',inList=false;
 const closeList=()=>{if(inList){out+='</ul>';inList=false}};
 for(const raw of lines){
  const line=raw.trim();
  if(/^[•\-–]\s+/.test(line)){
   if(!inList){out+='<ul class="prose-list">';inList=true}
   const item=esc(line.replace(/^[•\-–]\s+/,'')).replace(/^([^:]{2,42}:)/,'<b>$1</b>');
   out+=`<li>${item}</li>`;
   continue;
  }
  closeList();
  const safe=esc(line).replace(/^([^:]{2,42}:)/,'<b>$1</b>');
  const isKey=/^(Công thức|Ghi nhớ|Quy tắc vàng|Cấu trúc|Mẹo nhớ|Tóm tắt nhanh)[^:]{0,20}:/i.test(line);
  const isApply=/^(Vận dụng|Ứng dụng|Khi nào dùng)[^:]{0,24}:/i.test(line);
  out+=`<p class="${isKey?'prose-callout':isApply?'prose-apply':''}">${safe}</p>`;
 }
 closeList();
 return out;
}
function formatAnswerDisplay(answers, q){
 const preferDec=q&&(/thập phân|3,14|π|\d,\d/.test(q.prompt||'')||q.unit==='G05T02'||q.unit==='G05T03'||q.unit==='G05T04'||q.unit==='G05T05'||q.unit==='G05T11');
 return (answers||[]).map(a=>{
  const s=String(a);
  if(s.includes('|')){
   const parts=s.split('|').map(x=>x.trim()).filter(Boolean);
   return parts.length>1?`${parts[0]} (hoặc ${parts.slice(1).join(' / ')})`:parts[0];
  }
  if(preferDec&&/^-?\d+\/\d+$/.test(s)){
   const [n,d]=s.split('/').map(Number);
   if(d&&10000%d===0){
    const dec=String(Number((n/d).toFixed(4))).replace('.',',');
    return `${dec} (hoặc ${s})`;
   }
  }
  return s;
 }).join('; ');
}
function describeRef(ref){
 const route=ref.route||'';
 let badge=ref.badge||'',titleText=ref.title||'';
 const mLearn=route.match(/^learn\/([^/]+)\/(\d+)$/);
 if(mLearn){
  const u=units[mLearn[1]],idx=Number(mLearn[2]),l=u?.lessons?.[idx];
  if(u&&l){
   badge=badge||`Toán ${u.grade||4} · Chủ đề ${topicNumber(u.id)} · Bài ${idx+1}/3`;
   titleText=titleText||`${title(u.id)} — ${l.title}`;
  }
 }
 const mTopic=route.match(/^topic\/([^/]+)\/theory$/);
 if(mTopic&&units[mTopic[1]]){
  const u=units[mTopic[1]];
  badge=badge||`Toán ${u.grade||4} · Chủ đề ${topicNumber(u.id)}`;
  titleText=titleText||`Lý thuyết: ${title(u.id)}`;
 }
 const mEnLesson=route.match(/^english-lesson\/([^/]+)\/(\d+)$/);
 if(mEnLesson){
  const u=englishCourse.units[mEnLesson[1]],idx=Number(mEnLesson[2]),l=u?.lessons?.[idx];
  if(u&&l){
   badge=badge||`Tiếng Anh ${u.grade} · Chủ đề ${u.number} · Bài ${idx+1}/3`;
   titleText=titleText||`${u.title} — ${l.title}`;
  }
 }
 const mEnUnit=route.match(/^english-unit\/([^/]+)\/theory$/);
 if(mEnUnit&&englishCourse.units[mEnUnit[1]]){
  const u=englishCourse.units[mEnUnit[1]];
  badge=badge||`Tiếng Anh ${u.grade} · Chủ đề ${u.number}`;
  titleText=titleText||`Lý thuyết: ${u.title}`;
 }
 const mReason=route.match(/^reasoning\/(\d+)\/(\d+)$/);
 if(mReason){
  const g=Number(mReason[1]),slot=Number(mReason[2]),sk=skillsByGrade[g]?.[slot];
  if(sk){
   badge=badge||`Tư duy Toán ${g} · Kỹ năng ${slot+1}`;
   titleText=titleText||sk.name;
  }
 }
 const mMethod=route.match(/^methods\/([^/]+)$/);
 if(mMethod&&course.methods[mMethod[1]]){
  badge=badge||'Hộp phương pháp';
  titleText=titleText||course.methods[mMethod[1]].title;
 }
 const mEnIntro=route.match(/^english-topic\/([^/]+)\/theory$/);
 if(mEnIntro){
  const l=introLessons.find(x=>x.id===mEnIntro[1]);
  if(l){badge=badge||'Tiếng Anh 4 · Nhập môn';titleText=titleText||l.title}
 }
 if(!titleText)return null;
 return {route,badge:badge||'Bài học liên quan',title:titleText,note:ref.note||''};
}
function resolveLessonRefs(q){
 const raw=[];
 if(Array.isArray(q.refs)&&q.refs.length){
  for(const r of q.refs)raw.push(typeof r==='string'?{route:r}:r);
 }else{
  if(q.englishCourse&&englishCourse.units[q.unit]){
   const idx=q.kind==='vocab'?0:q.kind==='listening'||q.kind==='reading'?2:1;
   raw.push({route:`english-lesson/${q.unit}/${idx}`,note:'Ôn quy tắc và ví dụ mẫu của chủ đề này'});
   if(idx!==0)raw.push({route:`english-lesson/${q.unit}/0`,note:'Ôn từ vựng và ngữ cảnh cốt lõi'});
  }else if(q.reasoning){
   const slot=Number(String(q.unit).split('-')[2]);
   if(!Number.isNaN(slot))raw.push({route:`reasoning/${q.grade}/${slot}`,note:'Xem lại dấu hiệu nhận biết và ví dụ mẫu của kỹ năng tư duy này'});
  }else if(units[q.unit]){
   const idx=q.tier==='C'?0:q.tier==='V'?1:2;
   raw.push({route:`learn/${q.unit}/${idx}`,note:'Ôn quy tắc, ví dụ từng bước và lỗi hay sai trực tiếp liên quan'});
   if(idx!==0)raw.push({route:`learn/${q.unit}/0`,note:'Xem lại khái niệm và công thức nền tảng của topic'});
  }else if(q.unit?.startsWith('E')&&introLessons.some(l=>l.id===q.unit.toLowerCase())){
   raw.push({route:`english-topic/${q.unit.toLowerCase()}/theory`,note:'Ôn lại bài học nhập môn liên quan'});
  }
 }
 if(q.method&&course.methods[q.method]&&!raw.some(r=>r.route==='methods/'+q.method)&&raw.length<3&&!q.reasoning){
  raw.push({route:'methods/'+q.method,note:'Phương pháp chung áp dụng cho dạng bài này'});
 }
 const seen=new Set(),out=[];
 for(const r of raw){
  if(!r?.route||seen.has(r.route))continue;
  const d=describeRef(r);
  if(d){seen.add(r.route);out.push(d)}
 }
 return out;
}
function renderLessonRefList(refs){
 if(!refs.length)return '';
 return `<div class="lesson-ref-list">${refs.map(ref=>`<a class="lesson-ref-card" href="#${ref.route}"><span class="lesson-ref-badge">${esc(ref.badge)}</span><span class="lesson-ref-main"><b>${esc(ref.title)}</b>${ref.note?`<small>${esc(ref.note)}</small>`:''}</span><span class="lesson-ref-arrow" aria-hidden="true">Ôn bài →</span></a>`).join('')}</div>`;
}
function renderMethodAccordions(list){
 if(!list?.length)return '';
 return `<div class="method-accordion-list">${list.map(m=>`<details class="method-accordion"><summary class="method-accordion-bar"><span class="method-pill">PHƯƠNG PHÁP</span><div class="method-bar-main"><h3>${esc(m.title)}</h3><p>${esc(m.signal)}</p></div><span class="lesson-bar-status"><span class="lesson-open-lbl">Xem chi tiết ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span></span></summary><div class="method-accordion-body"><div class="method-block"><h4>Khi nào nghĩ tới cách này?</h4><p>${esc(m.signal)}</p></div><div class="method-block"><h4>Các bước thực hiện</h4><ol>${(m.steps||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div><div class="course-worked"><b>Ví dụ minh họa</b><p>${esc(m.example)}</p></div>${m.limit?`<p class="small method-limit"><b>Lưu ý:</b> ${esc(m.limit)}</p>`:''}</div></details>`).join('')}</div>`;
}
function renderLifeQuestions(lifeQuestions,isEn=false){
 if(!Array.isArray(lifeQuestions)||!lifeQuestions.length)return '';
 const groups=[['home','🏠 Trong nhà'],['road','🚶 Trên đường đi học'],['school','🏫 Ở trường']].map(([key,label])=>({key,label,items:lifeQuestions.filter(x=>x.place===key)})).filter(g=>g.items.length);
 let idx=0;
 return `<section class="year-panel pilot-life-section"><span class="eyebrow">VẬN DỤNG THỰC TẾ MỖI NGÀY</span><h2>Thử ở nhà và ở trường</h2><p class="small" style="margin:-4px 0 14px">${isEn?'Chọn một tình huống rồi thử nói hoặc viết bằng tiếng Anh. Phần này không tính điểm.':'Chọn một việc em muốn thử. Em có thể ước lượng, đo hoặc tính nhẩm. Phần này không tính điểm.'}</p><div class="life-groups-grid">${groups.map(g=>`<article class="life-group-card life-${g.key}"><h3>${g.label}</h3><ol class="life-q-list" start="${idx+1}">${g.items.map(item=>{idx++;return `<li>${esc(item.q)}</li>`}).join('')}</ol></article>`).join('')}</div></section>`;
}
function pilotTopicPage(id,u,view,selected=''){
 const mod=modules.find(m=>m.id===id),ov=u.overview;
 const header=`<a class="back-link" href="#year">← Lộ trình Toán</a>`+(view==='theory'?storyOpening(id,'Toán · '+title(id)): head('CHỦ ĐỀ '+topicNumber(id),title(id),esc(view==='theory'?mod?.goal||'Em đọc ví dụ rồi thử trả lời câu hỏi dưới hình.':'Chọn một bài để làm thử. Em có thể mở gợi ý nếu chưa biết bắt đầu từ đâu.')))+`<nav class="year-tabs course-tabs" aria-label="Trong chủ đề">${a('Lý thuyết','topic/'+id+'/theory',view!=='theory')}${a('Thực hành','topic/'+id+'/practice',view!=='practice')}</nav>`;
 const methodAccordions=renderMethodAccordions((u.methods||[]).map(k=>topicMethod(u,k,course.methods[k])).filter(Boolean));
 if(view==='theory'){
  const readCount=u.lessons.filter((_,i)=>state.read[id+'-'+i]).length;
  const valueSection=`<section class="year-panel pilot-value-section">
   <div class="pilot-section-head"><div><span class="eyebrow">TỔNG QUAN TRƯỚC KHI HỌC</span><h2>Bắt đầu từ đâu?</h2></div><a class="pilot-progress-link" href="#year-progress/${id}">Tiến bộ chủ đề →</a></div>
   <div class="pilot-core-idea"><h3>Ý chính</h3><p>${esc(ov.coreIdea)}</p></div>
   ${visualGuide(id,ov,u)}
   <div class="pilot-apply-wrap"><h3>🚀 Áp dụng vào đâu?</h3><div class="pilot-apply-grid"><article class="pilot-apply-card pilot-apply-math"><h4>📐 Trong Toán học</h4><ul>${(ov.applications?.math||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article><article class="pilot-apply-card pilot-apply-real"><h4>🌍 Ứng dụng thực tế</h4><ul>${(ov.applications?.realWorld||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article></div></div>
  </section>`;
  const lessonsSection=`<section class="pilot-lessons-section"><div class="pilot-section-head"><div><span class="eyebrow">NỘI DUNG TỰ HỌC (${readCount}/${u.lessons.length} BÀI ĐÃ XEM)</span><h2>Các bài học nhỏ</h2></div><p class="small">Chọn tên bài để đọc.</p></div><div class="lesson-accordion-list">${u.lessons.map((l,i)=>{const key=id+'-'+i,isRead=Boolean(state.read[key]),isOpen=openPilotLessons.has(key);const preview=String(l.body||'').split('\n')[0].replace(/^Hiểu trực quan:\s*/,'');return `<details class="lesson-accordion ${isRead?'is-read':''}" data-lesson-toggle="${key}" ${isOpen?'open':''}><summary class="lesson-accordion-bar"><span class="lesson-num-pill">BÀI ${i+1}</span><div class="lesson-bar-main"><h3>${esc(l.title)}</h3><p>${esc(preview)}</p></div><span class="lesson-bar-status">${isRead?'✓ Đã xem':'<span class="lesson-open-lbl">Mở bài ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span>'}</span></summary><div class="lesson-accordion-body"><div class="lesson-body-block"><h4>1. Quy tắc &amp; Cách hiểu</h4><div class="theory-prose">${fmtProse(l.body)}</div></div><div class="lesson-body-block"><h4>2. Ví dụ mẫu từng bước</h4><div class="course-worked">${fmtProse(l.example)}</div>${lessonPicture(id,i)}</div><div class="theory-trap"><h4>Chỗ dễ nhầm</h4>${fmtProse(l.trap)}</div><div class="lesson-accordion-actions">${btn(isRead?'Đã đánh dấu xem ✓':'Em đã xem bài',`type="button" data-read="${key}"`,isRead)}</div></div></details>`}).join('')}</div></section>`;
  const takeawaysSection=`<section class="year-panel pilot-takeaways"><span class="eyebrow">TỔNG KẾT LÝ THUYẾT</span><h2>Ý chính học được trong bài</h2><ul class="pilot-takeaway-list">${(ov.takeaways||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="pilot-inline-methods"><h3>🧭 Phương pháp hỗ trợ (bấm để mở ngay tại đây)</h3>${methodAccordions}</div></section>`;
  const lifeSection=renderLifeQuestions(ov.lifeQuestions,false);
  const bottomCta=`<section class="pilot-bottom-cta"><div><b>Đã nắm xong ý chính và 3 bài học?</b><p>Chuyển ngay sang Thực hành để luyện 4 mức độ hoặc làm Bài kiểm tra nhanh.</p></div>${a('Sang Thực hành →','topic/'+id+'/practice')}</section>`;
  return header+moreExamples(id,valueSection)+lessonsSection+skillActivities(u,view,selected)+workshopPanel(u,view)+takeawaysSection+lifeSection+bottomCta;
 }
 const tierMeta=[['C','Cơ bản','Luyện chắc định nghĩa, quy tắc cơ bản trước khi tăng tốc'],['V','Vận dụng','Kết hợp nhiều bước tính, dấu ngoặc và tìm ẩn'],['N','Nâng cao','Bài toán suy luận, bất đẳng thức và bẫy hay sai'],['T','Thử thách','Tự chọn thêm để thử sức — không bắt buộc']];
 const tierAccordions=`<section class="pilot-practice-section"><div class="pilot-section-head"><div><span class="eyebrow">LUYỆN TẬP CÓ HỖ TRỢ</span><h2>Chọn luyện 4 mức</h2></div><a class="pilot-progress-link" href="#year-progress/${id}">Tiến bộ chủ đề →</a></div><p class="small" style="margin:-6px 0 14px">Bấm từng mức để mở rộng hoặc thu gọn danh sách bài tập. Gợi ý và phương pháp chỉ mở khi em cần.</p><div class="tier-accordion-list">${tierMeta.map(([t,label,desc],idx)=>{const qids=u.practice.filter(qid=>bank[qid].tier===t);const tried=qids.filter(qid=>state.attempts.some(a=>a.q===qid)).length;const right=qids.filter(qid=>state.attempts.filter(a=>a.q===qid).at(-1)?.correct).length;return `<details class="tier-accordion tier-${t.toLowerCase()}" ${idx===0?'open':''}><summary class="tier-accordion-bar"><span class="pill tier-pill-${t.toLowerCase()}">${label}</span><div class="tier-bar-main"><h3>Mức ${label} (${qids.length} bài)</h3><p>${desc}</p></div><span class="tier-bar-stat">${tried}/${qids.length} đã thử${right?` · ${right} ✓`:''}</span></summary><div class="tier-accordion-body">${qids.map(qid=>{const q=bank[qid],last=state.attempts.filter(a=>a.q===qid).at(-1);return `<a class="year-question-link" href="#solve/${qid}"><b>${qid.split('-').at(-1)}</b><span>${esc(q.prompt)}<small class="course-last">${last?(last.correct?'✓ Lượt gần nhất đúng':'Cần xem lại')+(last.assisted?' · Có hỗ trợ':''):'Chưa làm'}</small></span><span>→</span></a>`}).join('')}</div></details>`}).join('')}</div></section>`;
 const qcCount=topicQuickCheckCount(id);
 const quickCheckSection=qcCount?`<section class="year-panel pilot-quick-check"><span class="eyebrow">BÀI TỰ LUYỆN RIÊNG CHỦ ĐỀ · TÙY CHỌN</span><h2>Bài kiểm tra nhanh (${qcCount} đề tự chọn)</h2><p>Mỗi đề gồm <b>6 câu · 15 phút</b> đổi mới số liệu, có lời giải chi tiết và đường dẫn về bài học sau khi em nộp bài. Em chỉ cần chọn vài đề để kiểm tra lại kiến thức — <b>không bắt buộc làm hết cả ${qcCount} đề</b>.</p><div class="quick-check-grid">${Array.from({length:qcCount},(_,i)=>{const no=i+1,ctx=`QUICK.${id}.${no}`;const sessions=[...new Map(state.attempts.filter(x=>x.context===ctx).map(x=>[x.session,state.attempts.filter(y=>y.session===x.session)])).values()];const lastSess=sessions.at(-1);const score=lastSess?`${lastSess.filter(x=>x.correct).length}/${lastSess.length} ✓`:'6 câu · 15p';return `<a class="quick-check-card ${lastSess?'is-done':''}" href="#quick-check/${id}/${no}"><strong>Đề ${no}</strong><small>${score}</small></a>`}).join('')}</div></section>`:`<section class="year-panel pilot-quick-check"><span class="eyebrow">BÀI TỰ LUYỆN RIÊNG CHỦ ĐỀ</span><h2>Bài kiểm tra nhanh</h2><p>6 câu · 20 phút để tự kiểm tra kiến thức không dùng gợi ý.</p>${a('Làm bài kiểm tra nhanh','check/'+id)}</section>`;
 const methodsSection=`<section class="year-panel pilot-practice-methods"><span class="eyebrow">CHIẾN LƯỢC GIẢI BÀI</span><h2>Phương pháp dùng trong bài này</h2><p class="small" style="margin:-4px 0 12px">Bấm từng phương pháp để xem nhanh các bước làm và ví dụ ngay tại đây.</p>${methodAccordions}</section>`;
 return header+skillActivities(u,view,selected)+workshopPanel(u,view)+tierAccordions+quickCheckSection+methodsSection;
}
function topicPage(id,view='theory',selected=''){const u=units[id];if(!u)return overview();if(u.overview?.pilotLayout)return pilotTopicPage(id,u,view,selected);const heroVisual=view==='theory'&&u.image?`<div class="topic-hero-visual"><div class="zoom-img-wrap"><img src="${u.image}" alt="${esc(u.imageAlt)}" title="Bấm để phóng to hình minh họa"><span class="zoom-hint">🔍 Bấm vào hình để phóng to</span></div><div><span class="pill">HÌNH MINH HỌA CHỦ ĐỀ</span><p style="margin:8px 0 0">${esc(modules.find(m=>m.id===id)?.goal||'')}</p></div></div>`:'';return `<a class="back-link" href="#year">← Lộ trình Toán</a>`+head('CHỦ ĐỀ '+topicNumber(id),title(id),modules.find(m=>m.id===id).goal)+`<nav class="year-tabs course-tabs" aria-label="Trong chủ đề">${a('Lý thuyết','topic/'+id+'/theory',view!=='theory')}${a('Thực hành','topic/'+id+'/practice',view!=='practice')}</nav><div class="subject-utility"><span>${view==='theory'?'Hiểu ý chính trước khi làm bài':'Tự thử trước, mở hỗ trợ khi cần'}</span><a href="#year-progress/${id}">Tiến bộ chủ đề →</a></div>`+heroVisual+skillActivities(u,view,selected)+workshopPanel(u,view)+(view==='practice'?`<div class="year-actions">${a('Chọn bài luyện bốn mức','practice/'+id)}${a('Tự kiểm tra chủ đề này','check/'+id,true)}${a('Ôn lại sau 7–10 ngày','recall/'+id,true)}</div>`+practicePage(id).replace(navBack(id),''): `<div class="year-detail-grid">${u.lessons.map((l,i)=>`<a class="year-panel" href="#learn/${id}/${i}"><span class="eyebrow">BÀI ${i+1}</span><h2>${l.title}</h2><p>${esc(l.body.split('\n')[0])}</p><b>${state.read[id+'-'+i]?'Đã xem ✓':'Học bài này →'}</b></a>`).join('')}</div><details class="year-panel"><summary>Các cách giải trong chủ đề này</summary>${u.methods.map(m=>`<p><a href="#methods/${m}">${course.methods[m].title}</a></p>`).join('')}</details>`)}
function enReviewLinks(rid){return `<div class="test-level-links">${testLevels.map(([key,label])=>a(label,'english-review/'+rid+'/'+key,true)).join('')}</div>`}
function pilotEnglishUnitPage(uid,u,view){
 const ov=u.overview;
 const header=`<a class="back-link" href="#english">← Lộ trình Tiếng Anh lớp ${u.grade}</a>`+(view==='theory'?storyOpening(uid,'Tiếng Anh lớp '+u.grade+' · '+u.title): head(`ANH · LỚP ${u.grade} · CHUẨN ${u.cefr}`,u.title,esc(view==='theory'?(u.opening||u.goal):'Đọc yêu cầu của từng câu. Khi làm xong, em có thể xem lời giải và thử lại.')))+`<nav class="year-tabs course-tabs" aria-label="Trong chủ đề Tiếng Anh">${a('Lý thuyết','english-unit/'+uid+'/theory',view!=='theory')}${a('Thực hành','english-unit/'+uid+'/practice',view!=='practice')}</nav>`;
 const methodAccordions=renderMethodAccordions(ov.methods?.length?ov.methods:[u.readingMethod||course.methods['EN-METHOD']]);
 if(view==='theory'){
  const readCount=u.lessons.filter((_,i)=>state.read[uid+'-'+i]).length;
  const valueSection=`<section class="year-panel pilot-value-section">
   <div class="pilot-section-head"><div><span class="eyebrow">TỔNG QUAN TRƯỚC KHI HỌC</span><h2>Bắt đầu từ đâu?</h2></div><span class="pill">Chuẩn ${esc(u.cefr)}</span></div>
   <div class="pilot-core-idea"><h3>Ý chính</h3><p>${esc(ov.coreIdea)}</p></div>
   ${visualGuide(uid,ov,u)}
   <div class="pilot-apply-wrap"><h3>🚀 Áp dụng vào đâu?</h3><div class="pilot-apply-grid"><article class="pilot-apply-card pilot-apply-math"><h4>📚 Trong học tập &amp; thi cử</h4><ul>${(ov.applications?.math||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article><article class="pilot-apply-card pilot-apply-real"><h4>🌍 Trong giao tiếp &amp; đời sống</h4><ul>${(ov.applications?.realWorld||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article></div></div>
  </section>`;
  const lessonsSection=`<section class="pilot-lessons-section"><div class="pilot-section-head"><div><span class="eyebrow">NỘI DUNG TỰ HỌC (${readCount}/${u.lessons.length} BÀI ĐÃ XEM)</span><h2>Các bài học nhỏ</h2></div><p class="small">Chọn tên bài để đọc. Bấm nút nghe rồi thử nói lại câu mẫu.</p></div><div class="lesson-accordion-list">${u.lessons.map((l,i)=>{const key=uid+'-'+i,isRead=Boolean(state.read[key]),isOpen=openPilotLessons.has(key);const preview=String(l.body||'').split('\n')[0].replace(/^Hiểu trực quan:\s*/,'');return `<details class="lesson-accordion ${isRead?'is-read':''}" data-lesson-toggle="${key}" ${isOpen?'open':''}><summary class="lesson-accordion-bar"><span class="lesson-num-pill">BÀI ${i+1}</span><div class="lesson-bar-main"><h3>${esc(l.title)}</h3><p>${esc(preview)}</p></div><span class="lesson-bar-status">${isRead?'✓ Đã xem':'<span class="lesson-open-lbl">Mở bài ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span>'}</span></summary><div class="lesson-accordion-body"><div class="lesson-body-block"><h4>1. Kiến thức cốt lõi &amp; Cách hiểu</h4><div class="theory-prose">${fmtProse(l.body)}</div></div><div class="lesson-body-block"><h4>2. Ví dụ mẫu phân tích từng bước</h4><div class="course-worked">${fmtProse(l.example)}</div>${lessonPicture(uid,i)}${l.listen?`<div class="course-listen">${btn('🔊 Nghe câu mẫu','type="button" data-speak-text="'+esc(l.listen)+'"',true)}<span class="small" data-audio-status role="status">Em có thể bấm nghe lại.</span></div>`:''}</div><div class="theory-trap"><h4>Chỗ dễ nhầm</h4>${fmtProse(l.trap)}</div><div class="lesson-accordion-actions">${btn(isRead?'Đã đánh dấu xem ✓':'Em đã xem bài',`type="button" data-read="${key}"`,isRead)}</div></div></details>`}).join('')}</div></section>`;
  const takeawaysSection=`<section class="year-panel pilot-takeaways"><span class="eyebrow">TỔNG KẾT LÝ THUYẾT</span><h2>Ý chính học được trong bài</h2><ul class="pilot-takeaway-list">${(ov.takeaways||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="pilot-inline-methods"><h3>🧭 Chiến lược làm bài (bấm để mở ngay tại đây)</h3>${methodAccordions}</div></section>`;
  const lifeSection=renderLifeQuestions(ov.lifeQuestions,true);
  const bottomCta=`<section class="pilot-bottom-cta"><div><b>Đã nắm xong từ vựng, ngữ pháp và 3 bài học?</b><p>Chuyển ngay sang Thực hành để luyện 4 mức độ (có Nghe hiểu ẩn lời thoại) hoặc làm 10 đề kiểm tra nhanh.</p></div>${a('Sang Thực hành →','english-unit/'+uid+'/practice')}</section>`;
  return header+moreExamples(uid,valueSection)+lessonsSection+takeawaysSection+lifeSection+bottomCta;
 }
 const tierMeta=[['C','Cơ bản','Luyện chắc từ vựng và cấu trúc cốt lõi'],['V','Vận dụng','Áp dụng vào câu ngắn, biển báo và biến đổi câu'],['N','Nâng cao','Nghe hiểu ẩn lời thoại, đọc hiểu và tránh bẫy'],['T','Thử thách','Tự chọn thêm để thử sức — không bắt buộc']];
 const tierAccordions=`<section class="pilot-practice-section"><div class="pilot-section-head"><div><span class="eyebrow">LUYỆN TẬP CÓ HỖ TRỢ</span><h2>Chọn luyện 4 mức</h2></div><span class="pill">Nghe hiểu ẩn lời thoại</span></div><p class="small" style="margin:-6px 0 14px">Bấm từng mức để mở rộng hoặc thu gọn. Câu Nghe hiểu ẩn hoàn toàn đoạn thoại cho tới khi nộp bài.</p><div class="tier-accordion-list">${tierMeta.map(([t,label,desc],idx)=>{const qids=u.practice.filter(qid=>bank[qid].tier===t);const tried=qids.filter(qid=>state.attempts.some(a=>a.q===qid)).length;const right=qids.filter(qid=>state.attempts.filter(a=>a.q===qid).at(-1)?.correct).length;return `<details class="tier-accordion tier-${t.toLowerCase()}" ${idx===0?'open':''}><summary class="tier-accordion-bar"><span class="pill tier-pill-${t.toLowerCase()}">${label}</span><div class="tier-bar-main"><h3>Mức ${label} (${qids.length} bài)</h3><p>${desc}</p></div><span class="tier-bar-stat">${tried}/${qids.length} đã thử${right?` · ${right} ✓`:''}</span></summary><div class="tier-accordion-body">${qids.map(qid=>{const q=bank[qid],last=state.attempts.filter(a=>a.q===qid).at(-1);return `<a class="year-question-link" href="#solve/${qid}"><b>${q.listeningOnly?'🎧':'✎'}</b><span>${q.listeningOnly?'[Nghe hiểu · ẩn lời thoại] ':''}${esc(q.prompt)}<small class="course-last">${last?(last.correct?'✓ Lượt gần nhất đúng':'Cần xem lại')+(last.assisted?' · Có hỗ trợ':''):'Chưa làm'}</small></span><span>→</span></a>`}).join('')}</div></details>`}).join('')}</div></section>`;
 const qcCount=topicQuickCheckCount(uid);
 const quickCheckSection=qcCount?`<section class="year-panel pilot-quick-check"><span class="eyebrow">BÀI TỰ LUYỆN RIÊNG CHỦ ĐỀ · TÙY CHỌN</span><h2>Bài kiểm tra nhanh (${qcCount} đề tự chọn)</h2><p>Mỗi đề gồm <b>6 câu · 12 phút</b> xoay quanh đúng chủ đề này (từ vựng, ngữ pháp, đọc/nghe hiểu), có lời giải chi tiết tiếng Việt và đường dẫn về bài học sau khi em nộp bài. Em chỉ cần chọn vài đề để ôn kỹ — <b>không bắt buộc làm hết cả ${qcCount} đề</b>.</p><div class="quick-check-grid">${Array.from({length:qcCount},(_,i)=>{const no=i+1,ctx=`QUICK.${uid}.${no}`;const sessions=[...new Map(state.attempts.filter(x=>x.context===ctx).map(x=>[x.session,state.attempts.filter(y=>y.session===x.session)])).values()];const lastSess=sessions.at(-1);const score=lastSess?`${lastSess.filter(x=>x.correct).length}/${lastSess.length} ✓`:'6 câu · 12p';return `<a class="quick-check-card ${lastSess?'is-done':''}" href="#quick-check/${uid}/${no}"><strong>Đề ${no}</strong><small>${score}</small></a>`}).join('')}</div></section>`:'';
 const methodsSection=`<section class="year-panel pilot-practice-methods"><span class="eyebrow">CHIẾN LƯỢC LÀM BÀI</span><h2>Phương pháp dùng trong bài này</h2><p class="small" style="margin:-4px 0 12px">Bấm từng phương pháp để xem các bước làm bài và ví dụ ngay tại đây.</p>${methodAccordions}</section>`;
 return header+tierAccordions+quickCheckSection+methodsSection;
}
function englishUnitPage(uid,view='theory'){
 const u=englishCourse.units[uid];if(!u)return englishPage();
 if(u.overview?.pilotLayout)return pilotEnglishUnitPage(uid,u,view);
 const tried=new Set(state.attempts.filter(x=>x.unit===uid&&x.mode==='practice').map(x=>x.q)).size;
 return `<a class="back-link" href="#english">← Lộ trình Tiếng Anh lớp ${u.grade}</a>`+head(`ANH · LỚP ${u.grade} · CHUẨN ${u.cefr}`,u.title,u.goal)+`<nav class="year-tabs course-tabs" aria-label="Trong chủ đề Tiếng Anh">${a('Lý thuyết','english-unit/'+uid+'/theory',view!=='theory')}${a('Thực hành (4 mức)','english-unit/'+uid+'/practice',view!=='practice')}</nav>`+(view==='theory'
  ? `<div class="year-detail-grid">${u.lessons.map((l,i)=>`<a class="year-panel" href="#english-lesson/${uid}/${i}"><span class="eyebrow">BÀI ${i+1}/3</span><h2>${l.title}</h2><p>${esc(String(l.body||'').split('\n')[0])}</p><b>${state.read[uid+'-'+i]?'Đã xem ✓':'Học bài này →'}</b></a>`).join('')}</div>`
  : `<div class="year-level-grid">${[['C','Cơ bản'],['V','Vận dụng'],['N','Nâng cao'],['T','Thử thách']].map(([t,label])=>`<section class="year-panel"><span class="pill">${label}</span>${u.practice.filter(qid=>bank[qid].tier===t).map(qid=>{const q=bank[qid],last=state.attempts.filter(a=>a.q===qid).at(-1);return `<a class="year-question-link" href="#solve/${qid}"><b>${q.listeningOnly?'🎧':'✎'}</b><span>${q.listeningOnly?'[Nghe hiểu · ẩn lời thoại] ':''}${esc(q.prompt)}<small class="course-last">${last?(last.correct?'✓ Đúng':'Cần xem lại')+(last.assisted?' · Có hỗ trợ':''):'Chưa làm'}</small></span><span>→</span></a>`}).join('')}</section>`).join('')}</div><p class="small">Đã thử ${tried}/${u.practice.length} mức của chủ đề này. Câu Nghe hiểu ẩn hoàn toàn đoạn thoại khi làm bài.</p>`);
}
function englishLessonPage(uid,index){
 const u=englishCourse.units[uid],l=u?.lessons[index];if(!l)return englishPage();
 return `<a class="back-link" href="#english-unit/${uid}/theory">← ${u.title}</a>`+head(`BÀI ${index+1}/3 · TIẾNG ANH LỚP ${u.grade}`,l.title,`Mức tham khảo ${u.cefr} · Em đọc ví dụ, nghe câu mẫu rồi thử nói lại.`)+`<article class="year-theory"><section><h2>1. Kiến thức cốt lõi &amp; Cách hiểu</h2><div class="theory-prose">${fmtProse(l.body)}</div><figure><img src="${u.image}" alt="${esc(u.imageAlt)}"><figcaption>Minh họa chủ đề ${u.title}.</figcaption></figure></section><section><h2>2. Ví dụ mẫu phân tích từng bước</h2><div class="course-worked">${fmtProse(l.example)}</div>${lessonPicture(uid,index)}${l.listen?`<div class="course-listen">${btn('🔊 Nghe câu mẫu','type="button" data-speak-text="'+esc(l.listen)+'"',true)}<span class="small" data-audio-status role="status">Em có thể bấm nghe lại.</span></div>`:''}<div class="theory-trap"><h3>Chỗ dễ nhầm</h3>${fmtProse(l.trap)}</div></section><section><h2>Hoàn thành bài nhỏ</h2><p>Em đã nắm chắc quy tắc, tự đọc lại ví dụ mẫu và biết cách tránh lỗi dễ nhầm chưa?</p>${btn(state.read[uid+'-'+index]?'Đã đánh dấu xem ✓':'Em đã xem bài',`data-read="${uid}-${index}"`)}<p class="small">Nút này đánh dấu bài em đã đọc. Để xem mình đã hiểu chưa, em hãy thử làm một câu mà không mở gợi ý.</p></section></article><div class="year-actions">${index<2?a('Sang bài tiếp theo','english-lesson/'+uid+'/'+(index+1))+a('Sang Thực hành (4 mức)','english-unit/'+uid+'/practice',true):a('Sang Thực hành (4 mức)','english-unit/'+uid+'/practice')}${a('Về chủ đề','english-unit/'+uid+'/theory',true)}</div>`;
}
function englishChallengeTab(grade){
 const mods=englishCourse.modules.filter(m=>m.grade===grade);
 const allQs=mods.flatMap(m=>englishCourse.units[m.id].practice.map(id=>bank[id]));
 const listenQs=allQs.filter(q=>q.listeningOnly);
 const hardQs=allQs.filter(q=>!q.listeningOnly&&(q.tier==='N'||q.tier==='T'||!q.options));
 return head(`ANH · LỚP ${grade} · CHUẨN ${englishCourse.grades[String(grade)]?.cefr||''}`,'Nghe hiểu (ẩn lời thoại) & Thử thách','Luyện trực tiếp toàn bộ câu Nghe hiểu ẩn đoạn văn và câu Nâng cao / Điền từ / Viết lại câu của lớp '+grade+'.')+`<div class="year-detail-grid"><section class="year-panel"><span class="pill">🎧 NGHE HIỂU · ẨN LỜI THOẠI</span><h2>${listenQs.length} câu Nghe hiểu · Lớp ${grade}</h2><p>Chỉ hiện câu hỏi và nút nghe. Lời thoại chỉ mở sau khi em nộp bài.</p>${listenQs.map(q=>`<a class="year-question-link" href="#solve/${q.id}"><b>🎧</b><span>${esc(q.prompt)}</span><span>→</span></a>`).join('')}</section><section class="year-panel"><span class="pill">★ NÂNG CAO &amp; TỰ GÕ</span><h2>${hardQs.length} câu Đọc / Ngữ pháp / Điền từ</h2><p>Gồm câu tự điền từ, biến đổi câu và suy luận không gợi ý.</p>${hardQs.map(q=>`<a class="year-question-link" href="#solve/${q.id}"><b>${q.tier}</b><span>${esc(q.prompt)}</span><span>→</span></a>`).join('')}</section></div>`;
}
function englishCourseEvidence(grade,attempts){
 const mods=englishCourse.modules.filter(m=>m.grade===grade);if(!mods.length)return '';
 const uids=new Set(mods.map(m=>m.id));
 const all=attempts.filter(a=>uids.has(a.unit)&&a.values.some(v=>v.trim()));
 const listen=all.filter(a=>bank[a.q]?.listeningOnly);
 const readGram=all.filter(a=>bank[a.q]&&!bank[a.q].listeningOnly);
 const ok=xs=>new Set(xs.filter(a=>a.correct&&!a.assisted).map(a=>a.q)).size;
 const tried=xs=>new Set(xs.map(a=>a.q)).size;
 return `<section class="year-panel"><h2>Tiến bộ Tiếng Anh · Lớp ${grade} (${englishCourse.grades[String(grade)]?.cefr||''})</h2><div class="course-result-strip"><div><b>🎧 Nghe hiểu (ẩn lời thoại)</b><p>${ok(listen)}/${tried(listen)} câu tự nghe đúng</p></div><div><b>📖 Đọc, Ngữ pháp &amp; Tự gõ</b><p>${ok(readGram)}/${tried(readGram)} câu tự làm đúng</p></div><div><b>Lưu ý cho ba mẹ</b><p>Câu nghe dùng giọng thiết bị offline và ẩn hoàn toàn đoạn văn lúc làm bài.</p></div></div>${mods.map(m=>{const uAll=all.filter(a=>a.unit===m.id),read=[0,1,2].filter(i=>state.read[m.id+'-'+i]).length,uOk=ok(uAll);return `<div class="course-history"><a href="#english-unit/${m.id}/theory"><b>${m.title}</b></a><p>${read}/3 bài lý thuyết đã xem · Tự làm đúng ${uOk} câu</p></div>`}).join('')}</section>`;
}
function englishPage(testTab=false){
 const mods=enModules(),revs=enReviews(),cefr=englishCourse.grades[String(selectedGrade)]?.cefr||'';
 const goalBar=`<section class="goal-strip" aria-label="Chọn mục tiêu Tiếng Anh"><div><b>Mục tiêu Tiếng Anh · Lớp ${selectedGrade}</b><span>Chỉ hiện bộ đề phù hợp với đúng lớp ${selectedGrade}.</span></div><div class="segmented" role="group">${[['curriculum','Cơ bản'],['specialized','Chuyên Anh'],['intl','Cambridge / IELTS / AEIS']].map(([k,lbl])=>`<button type="button" data-en-goal="${k}" aria-pressed="${englishGoal===k}">${lbl}</button>`).join('')}</div></section>`;
 const goalPacks=englishGoal==='specialized'?examPacks.filter(p=>p.group==='vn'&&p.subject==='english'&&selectedGrade>=p.minGrade&&selectedGrade<=p.maxGrade):englishGoal==='intl'?examPacks.filter(p=>p.group==='intl'&&p.subject==='english'&&selectedGrade>=p.minGrade&&selectedGrade<=p.maxGrade):[];
 const emptyGoalNote=englishGoal==='specialized'&&!goalPacks.length?`<p class="note">Lớp ${selectedGrade} chưa có kỳ thi tuyển sinh Chuyên Anh riêng. Em luyện chắc 6 chủ đề chuẩn ${cefr} và bài Nghe ẩn lời thoại bên dưới.</p>`:'';
 const packCards=goalPacks.length?`<div class="year-detail-grid" style="margin:20px 0">${goalPacks.map(p=>`<article class="year-panel"><span class="pill">${p.badge}</span><h2>${p.title}</h2><p>${p.desc}</p><p class="small">${p.items.length} câu · ${p.minutes} phút · ${p.note}</p>${a('Làm đề này','english-exam/'+p.id)}</article>`).join('')}</div>`:emptyGoalNote;
 const timelineItems=[...mods.map(m=>({...m,type:'unit'})),...revs.map((r,i)=>({...r,index:i+1,type:'test'}))].sort((x,y)=>parseInt(x.week)-parseInt(y.week));
  return head(`ANH · LỚP ${selectedGrade} · CHUẨN ${cefr}`,testTab?'Luyện đề thi':'Lộ trình học',testTab?`Ôn theo chặng ở trên và luyện Kho đề tổng hợp / chuẩn quốc tế đúng lớp ${selectedGrade} bên dưới.`:`6 chủ đề có Lý thuyết (3 bài nhỏ tiếng Việt) và Thực hành 4 mức, xen kẽ 2 bài ôn tập.`)+tabs('english')+goalBar+(testTab
  ? `${revs.map((r,i)=>`<article class="year-panel"><span class="eyebrow">CHẶNG ÔN · TUẦN ${r.week}</span><h2>Bài ôn tập số ${i+1} · Lớp ${selectedGrade}</h2><p>${r.title} (gồm Nghe ẩn lời thoại, Đọc hiểu và Tự gõ từ)</p>${enReviewLinks(r.id)}</article>`).join('')}${selectedGrade===4?`<article class="year-panel"><span class="eyebrow">BỘ NHẬP MÔN LỚP 4</span><h2>Bài làm quen tiếng Anh</h2><p>Giữ nguyên bộ 18 câu nhập môn lớp 4 trước đây.</p>${levelLinks('EN1',true)}</article>`:''}${(selectedGrade>=1&&selectedGrade<=12||goalPacks.length||emptyGoalNote)?`<section id="exam-vault" class="year-panel"><span class="eyebrow">TỔNG HỢP CUỐI NĂM &amp; LUYỆN THI</span><h2>Kho đề tổng hợp · Tiếng Anh Lớp ${selectedGrade}</h2>${bankExamPanel('english',selectedGrade)}${packCards}</section>`:''}`
  : `${packCards}<div class="year-timeline">${timelineItems.map(m=>{if(m.type==='test')return `<details class="timeline-group test-group"><summary class="year-node review-node"><div class="week-marker"><small>TUẦN</small><strong>${m.week}</strong></div><div class="node-content"><span class="eyebrow">ÔN TẬP SỐ ${m.index}</span><h2>Bài ôn tập số ${m.index} · Lớp ${selectedGrade}</h2><p>${m.title}</p><small>Cơ bản · Nâng cao · Thử thách</small></div><span class="node-state">Mở ra ⌄</span></summary><div class="timeline-children">${enReviewLinks(m.id)}</div></details>`;const read=[0,1,2].filter(i=>state.read[m.id+'-'+i]).length;return `<details class="timeline-group"><summary class="year-node"><div class="week-marker"><small>TUẦN</small><strong>${m.week}</strong></div><div class="node-content"><span class="eyebrow">CHỦ ĐỀ ${m.number} · ${m.cefr}</span><h2>${m.title}</h2><p>${m.goal}</p><small>${read}/3 bài lý thuyết đã xem</small></div><span class="node-state">Mở ra ⌄</span></summary><div class="timeline-children"><a href="#english-unit/${m.id}/theory"><span>▤</span><div><b>Lý thuyết (3 bài tiếng Việt)</b><small>Từ vựng, ngữ pháp, ví dụ có nút nghe và lỗi dễ nhầm</small></div><span>→</span></a><a href="#english-unit/${m.id}/practice"><span>✎</span><div><b>Thực hành (4 mức)</b><small>Cơ bản · Vận dụng · Nâng cao · Thử thách (có Nghe ẩn lời thoại)</small></div><span>→</span></a></div></details>`}).join('')}</div><p class="small">Giọng đọc thiết bị (TTS offline) dùng để luyện nghe với lời thoại ẩn hoàn toàn khi làm bài; chưa thay bài thi nghe thu âm.</p>`);
}
function englishTopic(id,view){if(selectedGrade!==4)return englishPage();const l=introLessons.find(l=>l.id===id&&id.startsWith('e'));if(!l)return englishPage();return `<a class="back-link" href="#english">← Lộ trình Anh</a>`+head('ANH · CHỦ ĐỀ '+id.slice(1),l.title,l.goal)+`<nav class="year-tabs course-tabs" aria-label="Trong chủ đề Anh">${a('Lý thuyết','english-topic/'+id+'/theory',view!=='theory')}${a('Thực hành','english-topic/'+id+'/practice',view!=='practice')}</nav>`+(view==='practice'?`<article class="year-panel"><h2>Luyện tập theo chủ đề</h2><p>Tự chọn đáp án; có gợi ý khi cần. Kết quả phần luyện được lưu vào tiến bộ nhập môn hiện có.</p>${btn('Bắt đầu thực hành',`data-practice="${id}"`)}</article>`:`<article class="year-theory">${l.sections.map(([h,p])=>`<section><h2>${h}</h2><p>${p}</p></section>`).join('')}<section><h2>Ví dụ</h2><p>${l.worked}</p>${a('Sang thực hành','english-topic/'+id+'/practice')}</section></article>`)}

function unitPage(id){return topicPage(id,'theory')}
function oldUnitPage(id){const u=units[id];if(!u)return overview();let e=unitEvidence(state,id);return `<a class="back-link" href="#year">← Lịch trình cả năm</a>`+head(id+' · TUẦN '+modules.find(m=>m.id===id).week,title(id),modules.find(m=>m.id===id).goal)+`<div class="year-unit-path"><span>01 · Hiểu và nhìn hình</span><span>02 · Chọn cách giải</span><span>03 · Luyện & tự làm</span><span>04 · Ôn lại</span></div><div class="course-goal"><b>Trước khi bắt đầu</b><p>${modules.find(m=>m.id===id).prereq}</p></div><div class="year-detail-grid"><section class="year-panel"><span class="year-icon">▤</span><h2>Ba bài nhỏ dễ theo dõi</h2>${u.lessons.map((l,i)=>`<a class="year-question-link" href="#learn/${id}/${i}"><b>${state.read[id+'-'+i]?'✓':i+1}</b><span>${l.title}</span><span>→</span></a>`).join('')}<p class="small">${e.read}/3 bài đã xem · chưa đồng nghĩa nắm vững.</p></section><section class="year-panel"><span class="year-icon">⌘</span><h2>Giải bằng cách nào?</h2>${u.methods.map(m=>`<a class="year-question-link" href="#methods/${m}"><span>${course.methods[m].title}</span><span>→</span></a>`).join('')}<p class="small">Nhận ra tín hiệu, chọn cách làm gọn rồi kiểm lại điều kiện.</p></section><a class="year-panel" href="#practice/${id}"><span class="year-icon">✎</span><h2>Luyện bốn mức</h2><p>12 câu · Cơ bản, Vận dụng, Nâng cao, Thử thách. Mỗi câu có phương pháp và gợi ý mở theo nhu cầu.</p><b>${new Set(e.practice.map(x=>x.q)).size}/12 câu đã thử →</b></a><a class="year-panel" href="#check/${id}"><span class="year-icon">✓</span><h2>Thử tự làm</h2><p>6 câu · 20 phút · 5 câu nền/vận dụng, 1 câu nâng cao tùy sức. Không có nút gợi ý; phần nền được báo riêng.</p><b>${e.label} →</b></a><a class="year-panel" href="#recall/${id}"><span class="year-icon">↻</span><h2>Mình còn nhớ chứ?</h2><p>3 câu khác dữ kiện · 8 phút · nên quay lại sau 7–10 ngày.</p><b>${dueText(id)} →</b></a><a class="year-panel" href="#year-progress/${id}"><span class="year-icon">▥</span><h2>Bằng chứng của em</h2><p>Tách đã xem, luyện có hỗ trợ, tự làm và còn nhớ. Xem từng câu để biết chỗ cần ôn.</p><b>Mở tiến bộ mục →</b></a></div>${id==='M06'?`<div class="note"><p>Cả cộng–trừ và tổng–hiệu đã có trong mục này. Bộ Tổng–hiệu cũ và dữ liệu trước đây vẫn giữ riêng.</p>${a('Mở bộ luyện Tổng–hiệu cũ','year-practice',true)}</div>`:''}<div class="year-actions">${a('Học bài nhỏ đầu tiên','learn/'+id+'/0')}${a('Chọn mục khác','year',true)}</div>`}
function dueText(id){const first=state.attempts.find(x=>x.unit===id&&x.mode==='check');if(!first)return 'Sau bài tự làm, hẹn quay lại';return 'Gợi ý từ '+new Date(first.at+7*86400000).toLocaleDateString('vi-VN')}
function lessonPage(id,index){const u=units[id],l=u?.lessons[index];if(!l)return unitPage(id);return navBack(id)+head('BÀI NHỎ '+(index+1)+'/3 · TỰ HỌC',l.title,'Đọc theo nhịp của em. Nắm chắc quy tắc, ví dụ mẫu từng bước và tránh lỗi hay sai.')+`<article class="year-theory"><section><h2>1. Quy tắc &amp; Cách hiểu</h2><div class="theory-prose">${fmtProse(l.body)}</div><figure><img src="${u.image}" alt="${esc(u.imageAlt)}"><figcaption>Hình minh họa chủ đề ${title(id)}.</figcaption></figure></section><section><h2>2. Ví dụ mẫu từng bước</h2><div class="course-worked">${fmtProse(l.example)}</div>${lessonPicture(id,index)}<div class="theory-trap"><h3>Chỗ dễ nhầm</h3>${fmtProse(l.trap)}</div></section><section><h2>3. Phương pháp liên quan</h2>${u.methods.map(m=>`<div class="course-method-teaser"><b>${course.methods[m].title}</b><p>${course.methods[m].signal}</p>${a('Xem khi nào dùng & ví dụ','methods/'+m,true)}</div>`).join('')}</section><section><h2>Hoàn thành bài nhỏ</h2><p>Em đã hiểu quy tắc, tự nhẩm lại ví dụ và nhớ lỗi cần tránh chưa?</p>${btn(state.read[id+'-'+index]?'Đã đánh dấu xem ✓':'Em đã xem bài',`data-read="${id}-${index}"`)}<p class="small">Chỉ ghi nhận đã xem; điểm tiến bộ thật được tính từ bài tự làm và đề thi.</p></section></article><div class="year-actions">${index<2?a('Sang bài nhỏ tiếp','learn/'+id+'/'+(index+1))+a('Sang Thực hành','topic/'+id+'/practice',true):a('Vào luyện tập','practice/'+id)}${a('Về mục học','unit/'+id,true)}</div>`}
function methodCard(key,full=false){const m=course.methods[key];return `<article class="year-panel course-method"><span class="pill">PHƯƠNG PHÁP</span><h2>${m.title}</h2><h3>Khi nào nghĩ tới cách này?</h3><p>${m.signal}</p>${full?`<ol>${m.steps.map(x=>`<li>${x}</li>`).join('')}</ol><div class="course-worked"><b>Ví dụ</b><p>${m.example}</p></div><h3>Chọn cách gọn nhưng vẫn đúng</h3><p>${m.limit}</p>`:a('Mở phương pháp','methods/'+key,true)}</article>`}
function methodsPage(key){return head('HỘP PHƯƠNG PHÁP','Nhìn ra cấu trúc. Chọn đúng cách.','Không cần giải mọi câu bằng cách dài nhất. Cách nhanh có ích khi em hiểu vì sao dùng được.')+tabs()+`<div class="course-strategy-flow"><b>Đề hỏi gì?</b><span>→ Quan hệ nào đã biết?</span><span>→ Sơ đồ / bảng / tính gọn / đi ngược?</span><span>→ Kiểm đủ điều kiện</span></div>${key&&course.methods[key]?methodCard(key,true):`<div class="year-detail-grid">${Object.keys(course.methods).map(m=>methodCard(m)).join('')}</div>`}<section class="year-panel"><h2>Vậy có đủ thời gian không?</h2><p>Khi mới học, thử và vẽ từng bước là cách hiểu cấu trúc. Khi đã quen, nhóm phép tính, đặt bảng có thứ tự hoặc đi ngược giúp bớt thử mò. Bé không cần ghi mọi suy nghĩ; chỉ cần đủ bước chính để tự kiểm, và có thể chỉ nhập đáp số.</p><p>Bài Thử thách có thể cần nhiều thời gian. Không dùng việc giải nhanh một dạng đã thuộc để kết luận bé giải tốt mọi dạng mới. Thời gian 20 phút/bài tự làm là gợi ý bản đầu, chưa phải định mức đã thử với học sinh.</p><p>Với dãy số không nêu luật: nhiều quy luật có thể khớp. Mầm sẽ ghi điều kiện hoặc hỏi các khả năng, tránh ép một đáp án đoán ý người ra đề.</p><p>Tham khảo phương pháp: <a href="https://nrich.maths.org/articles/problem-solving-classroom" target="_blank" rel="noopener">NRICH · The Problem-Solving Classroom</a>.</p></section>`}
function practicePage(id){const u=units[id];if(!u)return overview();return navBack(id)+head('LUYỆN RIÊNG MỤC',title(id),'Chọn mức vừa sức. Gợi ý và phương pháp chỉ mở khi em cần; đáp án ở sau khi nộp.')+`<div class="year-level-grid">${[['C','Cơ bản'],['V','Vận dụng'],['N','Nâng cao'],['T','Thử thách']].map(([t,label])=>`<section class="year-panel"><span class="pill">${label}</span>${u.practice.filter(qid=>bank[qid].tier===t).map(qid=>{const q=bank[qid],last=state.attempts.filter(a=>a.q===qid).at(-1);return `<a class="year-question-link" href="#solve/${qid}"><b>${qid.split('-').at(-1)}</b><span>${esc(q.prompt)}<small class="course-last">${last?(last.correct?'✓ Lượt gần nhất đúng':'Cần xem lại')+(last.assisted?' · Có hỗ trợ':''):'Chưa làm'}</small></span><span>→</span></a>`}).join('')}</section>`).join('')}</div><p class="note">Mỗi mức có 3 câu luyện theo các dạng. Nâng cao và Thử thách là phần tự chọn thêm để thử sức.</p>`}
function reviewScope(r){return r.id==='R4'?'Chọn hai chủ đề em muốn ôn sau khi xem lại bài':r.week===35?'Ôn một số bài từ đầu năm đến nay':'Ôn các chủ đề đã học đến tuần này'}

function reviewIds(r){if(r.id!=='R4')return r.questions;const ids=weakUnits(state,activeIds());return ids.flatMap(id=>r.adaptive[id]);}
function reviewPage(id,tier){const r=course.reviews.find(x=>x.id===id);if(!r)return overview();const index=gradeReviews().indexOf(r)+1;const backHref=lastMathTab==='math-tests'?'#math-tests':'#year',backText=lastMathTab==='math-tests'?'← Luyện đề thi Toán':'← Lộ trình Toán';if(!tier)return `<a class="back-link" href="${backHref}">${backText}</a>`+head('TOÁN · ÔN TẬP SỐ '+index,'Chọn mức cho bài ôn tập số '+index,r.title)+`<section class="year-panel"><p>${reviewScope(r)}</p>${levelLinks(id)}</section>`;if(!r.tests[tier])return reviewPage(id);const t=target('review',id+'.'+tier),covered=[...new Set(t.ids.filter(q=>!bank[q].reasoning).map(q=>bank[q].unit))];return `<a class="back-link" href="${backHref}">${backText}</a>`+head('ÔN TẬP SỐ '+index, testLevels.find(x=>x[0]===tier)[1],r.title)+`<section class="year-panel"><h2>Phạm vi lượt này</h2><div class="course-scope">${covered.map(uid=>`<a href="#topic/${uid}/theory">${title(uid)}</a>`).join('')}</div><p>${t.ids.length} câu · ${t.minutes} phút. Đồng hồ chỉ bắt đầu khi em sẵn sàng; đáp án mở sau khi nộp.</p>${r.id==='R4'?'<p>Mầm gợi ý hai chủ đề dựa trên những bài em đã làm. Nếu em mới bắt đầu, Mầm chọn hai chủ đề đầu để em thử sức.</p>':''}${a('Chuẩn bị làm Test','review-test/'+id+'.'+tier)}</section>`}

function target(mode,context){if(context.startsWith('SCHOOL.')){const sid=context.slice(7);return schoolExamTarget(sid)||schoolExam910Target(sid)||g6TermTarget(sid)||uniExamTarget(sid)||olympiaTarget(sid)}if(context.startsWith('QUICK.')){const [,uid,no]=context.split('.');return generateTopicQuickCheck(uid,Number(no),bank)}if(context.startsWith('MATH_GEN.')){const [,g,tier,no]=context.split('.');return generateMathBankExam(Number(g),tier,Number(no),bank)}if(context.startsWith('EN_GEN.')){const [,g,tier,no]=context.split('.');return generateEnglishBankExam(Number(g),tier,Number(no),bank)}if(context.startsWith('EN1.')){const tier=context.split('.')[1];return englishTests[tier]?{ids:englishTests[tier].map(q=>q.id),minutes:{basic:15,advanced:20,challenge:25}[tier]}:null}if(context.startsWith('EN_REV.')){const [,rid,tier]=context.split('.'),r=englishCourse.reviews.find(x=>x.id===rid);return r&&r.tests[tier]?{ids:r.tests[tier],minutes:r.testMinutes[tier]}:null}if(context.startsWith('EN_PACK.'))return intlTarget(context.slice(8));if(context.startsWith('MATH_PACK.'))return intlTarget(context.slice(10));if(context.startsWith('INTL.'))return intlTarget(context.slice(5));if(context.startsWith('EXIT.')){const [,g,level]=context.split('.'),t=allGrades.transitions[g];if(!t)return null;return (level==='thpt'||level==='quant')&&t[level]?{ids:t[level].ids,minutes:t[level].minutes}:t.tests[level]?{ids:t.tests[level],minutes:t.minutes[level]}:null}if(mode==='practice')return {ids:[context],minutes:0};if(mode==='review'){const [rid,tier]=context.split('.'),r=course.reviews.find(x=>x.id===rid);if(!r)return null;if(tier){const ids=r.id==='R4'?weakUnits(state,activeIds()).flatMap(uid=>r.adaptiveTests[tier]?.[uid]||[]):r.tests[tier];return ids?mixedReview(r,ids,r.testMinutes[tier]):null}return mixedReview(r,reviewIds(r),r.minutes)}const u=units[context];return u?{ids:chooseSet(u,state,mode),minutes:mode==='check'?(selectedGrade<=2?10:20):(selectedGrade<=2?5:8)}:null}
function mixedReview(review,ids,minutes){
 const index=course.reviews.filter(r=>r.grade===review.grade).indexOf(review);
 const id=reviewMix(review.grade,index);
 if(!id.length)return {ids,minutes};
 const mixed=[...ids];
 id.forEach((qid,i)=>mixed.splice(Math.floor((i+1)*ids.length/(id.length+1))+i,0,qid));
 return {ids:mixed,minutes:minutes+3*id.length};
}
function sessionRoute(d){if(d.context.startsWith('SCHOOL.'))return 'school-exam/'+d.context.slice(7);if(d.context.startsWith('QUICK.')){const [,uid,no]=d.context.split('.');return `quick-check/${uid}/${no}`}if(d.context.startsWith('MATH_GEN.')){const [,g,tier,no]=d.context.split('.');return `math-bank-exam/${g}/${tier}/${no}`}if(d.context.startsWith('EN_GEN.')){const [,g,tier,no]=d.context.split('.');return `english-bank-exam/${g}/${tier}/${no}`}if(d.context.startsWith('EN_PACK.'))return 'english-exam/'+d.context.slice(8);if(d.context.startsWith('EN_REV.'))return 'english-review/'+d.context.split('.')[1]+'/'+d.context.split('.')[2];if(d.context.startsWith('MATH_PACK.'))return 'math-exam/'+d.context.slice(10);if(d.context.startsWith('INTL.'))return 'intl-test/'+d.context.slice(5);if(d.context.startsWith('EXIT.'))return 'exit-test/'+d.context.split('.')[1]+'.'+d.context.split('.')[2];if(d.context.startsWith('EN1.'))return 'english-test/'+d.context.split('.')[1];return d.mode==='practice'?'solve/'+d.context:d.mode==='review'?'review-test/'+d.context:d.mode+'/'+d.context}
function assessment(mode,context){const t=target(mode,context);if(!t||!t.ids.every(id=>bank[id]))return overview();const d=state.draft;
 if(d&&(d.mode!==mode||d.context!==context))return head('CÒN MỘT LƯỢT ĐANG DỞ','Tiếp tục hay chuyển bài?','Những bài đã nộp vẫn được giữ. Chuyển sẽ bỏ đáp án của lượt chưa nộp.')+`<div class="year-actions">${a('Tiếp tục lượt đang dở',sessionRoute(d))}${btn('Bỏ lượt dở và mở bài này',`data-start="${mode}" data-context="${context}"`,true)}</div>`;
 const uid=context.startsWith('QUICK.')?context.split('.')[1]:mode==='practice'?bank[context].unit:context;
 const schoolPaper=context.startsWith('SCHOOL.')?findSchoolPaper(context.slice(7)):null;
 if(!d)return (context.startsWith('SCHOOL.')?`<a class="back-link" href="#${schoolPaperBackRoute(schoolPaper)}">← ${schoolPaperBackLabel(schoolPaper)}</a>`:context.startsWith('QUICK.')?`<a class="back-link" href="#${uid.startsWith('EN')?'english-unit':'topic'}/${uid}/practice">← Thực hành · ${title(uid)}</a>`:context.startsWith('EN_PACK.')||context.startsWith('EN_REV.')||context.startsWith('EN_GEN.')||context.startsWith('EN1.')?`<a class="back-link" href="#english-tests">← Bài ôn tập Tiếng Anh</a>`:context.startsWith('MATH_PACK.')||context.startsWith('MATH_GEN.')?`<a class="back-link" href="#math-tests">← Bài ôn tập Toán</a>`:context.startsWith('INTL.')?`<a class="back-link" href="#intl-exams">← Mục Chuyên &amp; Quốc tế</a>`:context.startsWith('EXIT.')?`<a class="back-link" href="#exit/${selectedGrade}">← Chặng chuyển cấp</a>`:bank[context]?.englishCourse?`<a class="back-link" href="#english-unit/${uid}/practice">← ${title(uid)}</a>`:bank[context]?.reasoning?a('← Về kỹ năng','reasoning/'+bank[context].grade+'/'+uid.split('-')[2],true):units[uid]?navBack(uid):`<a class="back-link" href="#review/${context.replace('.', '/')}">← Về bài kiểm tra</a>`)+head(mode==='practice'?'LUYỆN TẬP · KHÔNG GIỚI HẠN':'TỰ LÀM · ĐỒNG HỒ BẮT ĐẦU KHI EM SẴN SÀNG',mode==='practice'?bank[context].level+' · '+title(uid):context.startsWith('QUICK.')?(t.title+' · '+title(uid)):mode==='review'?(t.title||(context.startsWith('EN_PACK.')?(examPacks.find(p=>p.id===context.slice(8))?.title||'Bài thi Tiếng Anh'):context.startsWith('EN_REV.')?(englishCourse.reviews.find(r=>r.id===context.split('.')[1])?.title||'Test Tiếng Anh'):context.startsWith('MATH_PACK.')?(examPacks.find(p=>p.id===context.slice(10))?.title||'Bài thi Toán'):context.startsWith('INTL.')?(examPacks.find(p=>p.id===context.slice(5))?.title||'Luyện thi'):context.startsWith('EXIT.')?'Chuyển cấp · '+(context.endsWith('.thpt')?'Toán THPT':context.endsWith('.quant')?'Toán định lượng':testLevels.find(x=>x[0]===context.split('.')[2])?.[1]):context.startsWith('EN1.')?'Test Anh · '+englishTests[context.split('.')[1]][0].level:'Test · '+testLevels.find(x=>x[0]===context.split('.')[1])?.[1]||'Ôn lại & kết nối')):mode==='check'?'Thử tự làm · '+title(uid):'Mình còn nhớ chứ? · '+title(uid),mode==='practice'?'Thử trước, mở phương pháp hoặc gợi ý khi cần. Chỉ nhập kết quả cũng được.':`${t.ids.length} câu · ${t.minutes} phút. Bài sẽ tự lưu khi em nhập và tự nộp khi hết giờ.`)+`${mode==='recall'?`<p class="note">${dueText(uid)} · Có thể mở sớm, nhưng chưa đủ khoảng nghỉ thì chưa gọi là bằng chứng nhớ lâu.</p>`:''}${schoolPaper?`<p class="note"><b>Nguồn đề</b> · ${esc(schoolPaper.source||'')}</p>`:''}${btn('Bắt đầu '+(mode==='practice'?'luyện tập':'tính giờ'),`data-start="${mode}" data-context="${context}"`)}`;
 const q=bank[d.ids[d.index]],i=d.index;
 const isCompareSign=q.answers.length===1&&['<','>','='].includes(q.answers[0])&&!q.options;
 const isTF4=q.id.startsWith('EXIT12-TF-');
 const hintNote=answerInstruction(q);
 const answerWidget=q.selfCheck
  ? `<div class="essay-box"><div class="essay-box-head"><span class="essay-badge">📝 Tự luận · Tự đối chiếu sau khi nộp</span>${q.g6Ready?'<span class="g6-ready-badge">🌱 Lớp 6 có thể thử sức</span>':''}</div><p class="small" style="margin:0 0 6px">${esc(hintNote)} Sau khi nộp, em có thể mở lời giải và kiểm tra từng bước.</p><label for="answer-0">${esc(q.labels[0]||'Nháp ý chính (tùy chọn)')}<textarea id="answer-0" rows="4" maxlength="1500" data-answer="0" placeholder="Ghi cách làm hoặc đáp số nếu em muốn.">${esc(d.answers[i][0]||'')}</textarea></label><div class="essay-quick-row"><button type="button" class="button secondary" data-essay-done>${d.answers[i][0]?'✓ Đã làm trên giấy':'Đánh dấu đã làm trên giấy'}</button></div></div>`
  : q.options
   ? `<div class="course-answer-options">${q.options.map((v,j)=>`<button type="button" class="button secondary" data-option="${j}" aria-pressed="${d.answers[i][0]===v}">${esc(v)}</button>`).join('')}</div>`
   : isCompareSign
    ? `<div class="course-answer-options" style="flex-direction:row;flex-wrap:wrap">${['<','>','='].map(v=>`<button type="button" class="button secondary" data-option-val="${v}" aria-pressed="${d.answers[i][0]===v}" style="min-width:64px;text-align:center;font-size:20px">${esc(v)}</button>`).join('')}</div>`
    : isTF4
     ? `<div class="year-inputs">${q.labels.map((label,j)=>`<div><span style="display:block;font-size:14px;margin-bottom:6px">${esc(label)}</span><div style="display:flex;gap:8px">${[['đúng','Đúng'],['sai','Sai']].map(([val,lbl])=>`<button type="button" class="button secondary" data-tf-idx="${j}" data-tf-val="${val}" aria-pressed="${(d.answers[i][j]||'').toLowerCase()===val}" style="${(d.answers[i][j]||'').toLowerCase()===val?'background:#244d3e;color:#fff':''}">${lbl}</button>`).join('')}</div></div>`).join('')}</div>`
     : `<div class="year-inputs">${q.labels.map((label,j)=>`<label for="answer-${j}">${esc(label)}<input id="answer-${j}" type="text" inputmode="text" autocomplete="off" maxlength="150" data-answer="${j}" value="${esc(d.answers[i][j]||'')}" placeholder="${esc(answerPlaceholder(q,j))}"></label>`).join('')}</div>`;
 return `<div class="year-quiz-head"><div><span class="eyebrow">${mode==='practice'?'LUYỆN CÓ HỖ TRỢ':mode==='review'?'ÔN NHIỀU MỤC':mode==='check'?'TỰ LÀM RIÊNG MỤC':'NHỚ LẠI'} · CÂU ${i+1}/${d.ids.length}</span><h1>${q.transfer&&!q.englishCourse?'Bài toán mới':title(q.unit)}</h1></div>${d.deadline?'<b id="course-clock" role="timer" aria-label="Thời gian còn lại"></b>':'<span class="pill">Luyện tập · không giới hạn</span>'}</div><div class="course-question-nav" aria-label="Chọn câu">${d.ids.map((id,j)=>`<button data-question="${j}" aria-pressed="${i===j}" class="${d.answers[j].some(x=>x.trim())?'answered':''}">${j+1}</button>`).join('')}</div>${d.supported?'<p class="note">Lượt này có mở học liệu hỗ trợ. Kết quả sẽ ghi rõ, không tính là làm độc lập.</p>':''}<form id="course-form"><fieldset class="year-panel year-question"><legend>${q.level}${q.listeningOnly?' · 🎧 Nghe hiểu':''}${q.g6Ready&&!q.selfCheck?' · 🌱 Lớp 6 có thể thử sức':''}${q.tier==='N'&&mode!=='practice'?' · Tùy sức, báo riêng':''}</legend>${renderQuestionPrompt(q,true)}${q.viHint?`<p class="small">💡 Yêu cầu bằng tiếng Việt — ${esc(q.viHint)}</p>`:''}${q.selfCheck?'':`<p class="question-instruction">${esc(hintNote)}</p>`}${questionAudio(q)?`<div class="course-listen">${btn('🔊 Nghe đọc tiếng Anh','type="button" data-speak',true)}<span class="small" id="course-audio-status">Em có thể bấm nghe lại.</span></div>`:''}${q.image&&!q.image.includes('assets/english-grades/')?`<img src="${q.image}" alt="${esc(q.imageAlt)}">`:''}${questionPicture(q)}${answerWidget}${mode==='practice'?`<div class="year-hints">${q.hints.slice(0,d.hints[i]).map((h,j)=>`<p><b>Gợi ý ${j+1}:</b> ${h}</p>`).join('')}${d.hints[i]<3?btn('Mở gợi ý '+(d.hints[i]+1),'type="button" id="course-hint"',true):''}<details id="course-method-help"><summary>Em chưa biết chọn phương pháp nào</summary><h3>${course.methods[q.method].title}</h3><p>${course.methods[q.method].signal}</p><ol>${course.methods[q.method].steps.map(x=>`<li>${x}</li>`).join('')}</ol>${(()=>{const refs=resolveLessonRefs(q).filter(r=>!r.route.startsWith('methods/'));return refs.length?`<div class="practice-ref-strip"><b>📖 Xem lại bài học liên quan:</b>${renderLessonRefList(refs)}</div>`:''})()}</details></div>`:''}</fieldset><div class="year-actions">${i>0?btn('← Câu trước',`type="button" data-question="${i-1}"`,true):''}${i<d.ids.length-1?btn('Lưu & sang câu tiếp',`type="button" data-question="${i+1}"`):''}${btn('Nộp toàn bộ kết quả','type="submit"',i<d.ids.length-1)}</div><p class="small">${q.selfCheck?'Bài tự luận không tính vào điểm tự động.':'Câu bỏ trống được tính là chưa đúng.'}${d.deadline?' Đồng hồ vẫn chạy khi em rời trang. Nếu hết giờ, bài sẽ được nộp khi em quay lại.':''}</p></form>`;
}
function finish(){if(!state.draft)return;const ctx=state.draft.context;if(!ctx.startsWith('EN_PACK.')&&!ctx.startsWith('MATH_PACK.')){const grade=ctx.startsWith('EXIT.')?Number(ctx.split('.')[1]):bank[state.draft.ids[0]].grade||4;syncGrade('grade/'+grade)}const en=ctx.startsWith('EN')||(ctx.startsWith('INTL.')&&bank[state.draft.ids[0]]?.subject==='english')||bank[state.draft.ids[0]]?.subject==='english';submitDraft(state,bank);save();location.hash=en?'english-result':'course-result';rerender?.()}
function measurableProgress(grade,attempts){
 const gAttempts=attempts.filter(a=>bank[a.q]&&!bank[a.q].selfCheck&&(bank[a.q].grade===grade||(!bank[a.q].grade&&grade===4))&&a.mode!=='practice');
 const sessions=[...new Map(gAttempts.map(a=>[a.session,gAttempts.filter(x=>x.session===a.session)])).values()];
 if(!sessions.length)return `<section class="year-panel"><span class="eyebrow">ĐO LƯỜNG TIẾN BỘ · LỚP ${grade}</span><h2>Điểm số · Độ khó · Tốc độ làm bài</h2><p>Chưa có lượt làm đề tính giờ ở lớp ${grade}. Tiến bộ thật được đo bằng 3 chỉ số: <b>tỉ lệ đúng theo độ khó</b>, <b>xu hướng điểm so với lượt trước</b> và <b>tốc độ phút/câu</b> (đọc lý thuyết không tự tăng chỉ số tiến bộ).</p></section>`;
 const pct=xs=>Math.round((xs.filter(x=>x.correct&&!x.assisted).length/xs.length)*100);
 const last=sessions.at(-1),prev=sessions.length>=2?sessions.at(-2):null;
 const lastPct=pct(last),diff=prev?lastPct-pct(prev):null;
 const totalMs=sessions.reduce((s,xs)=>s+(xs[0].elapsed||0),0),totalQs=sessions.reduce((s,xs)=>s+xs.length,0);
 const minPerQ=totalQs?(totalMs/60000/totalQs).toFixed(1):'0.0';
 const byTier=['C','V','N','T'].map(t=>{const xs=gAttempts.filter(a=>bank[a.q].tier===t);return xs.length?`${{C:'Cơ bản',V:'Vận dụng/NC',N:'Thử thách',T:'Đột phá'}[t]}: ${pct(xs)}%`:null}).filter(Boolean).join(' · ');
 return `<section class="year-panel"><span class="eyebrow">ĐO LƯỜNG TIẾN BỘ THỰC CHẤT · LỚP ${grade}</span><h2>Điểm số · Độ khó · Tốc độ (${sessions.length} lượt làm đề)</h2><div class="metric-grid"><div class="metric-card"><small>Điểm tự làm gần nhất</small><strong>${lastPct}%</strong><p>${diff===null?'Lượt làm đề đầu tiên của lớp '+grade:(diff>=0?`▲ Tăng ${diff}% so với lượt trước`:`▼ Giảm ${Math.abs(diff)}% so với lượt trước`)}</p></div><div class="metric-card"><small>Tốc độ trung bình</small><strong>${minPerQ} phút/câu</strong><p>Tính trên ${totalQs} câu thuộc ${sessions.length} lượt tính giờ.</p></div><div class="metric-card"><small>Tỉ lệ đúng theo độ khó</small><strong>${Math.round((gAttempts.filter(a=>a.correct&&!a.assisted).length/gAttempts.length)*100)}% chung</strong><p>${byTier||'Chưa đủ dữ liệu từng mức'}</p></div></div></section>`;
}
function reviewComparison(q, values) {
 const rows=reviewFields(q,values);
 if(!rows.length){
  const note=checkSubmission(q,values);
  const check=note?`<div class="explain-block" data-answer-check><b>Thử lại với số em đã nhập</b><p>${esc(note)}</p></div>`:'';
  return `${check}<div class="explain-answer"><span class="explain-label">Đáp án đúng</span><strong>${esc(formatAnswerDisplay(q.answers,q))}</strong></div>`;
 }
 const parts=rows.map(({label,value,answer})=>{
  const correct=answerCorrect({answers:[answer]},[value]);
  const status=correct?'✓ Khớp':String(value).trim()?'Xem lại':'Chưa trả lời';
  return `<li><b>${esc(label)} · ${status}</b><span>Em trả lời <strong>${esc(String(value).trim()||'—')}</strong></span><span>Đáp án <strong>${esc(formatAnswerDisplay([answer],q))}</strong></span></li>`;
 });
 return `<div class="explain-block"><b>Đối chiếu từng phần</b><ul class="review-fields">${parts.join('')}</ul><p class="small">Các dấu ✓ giúp em xem lại từng phần. Mầm tính kết quả chung cho cả câu.</p></div>`;
}
function reviewTranscript(q) {
 if(!q.listen)return '';
 if(!q.listeningOnly){
  if(questionAudio(q))return '';
  return `<div class="explain-block explain-transcript"><b>Nghe cách phát âm</b><p lang="en">${esc(q.listen)}</p><div class="course-listen"><button type="button" data-speak-text="${esc(q.listen)}">Nghe và đọc theo</button><span role="status" data-audio-status></span></div></div>`;
 }
 return `<div class="explain-block explain-transcript"><b>Lời thoại đã nghe</b><p lang="en">${esc(q.listen)}</p><div class="course-listen"><button type="button" data-speak-text="${esc(q.listen)}">Nghe lại và dò theo lời thoại</button><span role="status" data-audio-status></span></div></div>`;
}
function resultPage(){
 const answers=state.attempts.filter(x=>x.session===state.lastSession);if(!answers.length)return progressPage();
 const autoAnswers=answers.filter(x=>!bank[x.q].selfCheck),essayAnswers=answers.filter(x=>bank[x.q].selfCheck);
 const core=autoAnswers.filter(x=>bank[x.q].tier!=='N'&&bank[x.q].tier!=='T'),advanced=autoAnswers.filter(x=>!core.includes(x));
 const wrongCount=autoAnswers.filter(x=>!x.correct).length,rightCount=autoAnswers.length-wrongCount;
 const isEn=answers[0]?.unit.startsWith('E')||bank[answers[0]?.q]?.subject==='english';
 const fromBank=bank[answers[0]?.q]?.mathBankExam||bank[answers[0]?.q]?.englishBankExam;
 const isExit=answers[0]?.context?.startsWith('EXIT.');
 const isSchoolExam=answers[0]?.context?.startsWith('SCHOOL.');
 const schoolPaper=isSchoolExam?findSchoolPaper(answers[0].context.slice(7)):null;
 const isTopicPractice=(answers[0]?.mode==='practice'||answers[0]?.context?.startsWith('QUICK.'))&&units[answers[0]?.unit];
 const isEnUnitPractice=(answers[0]?.mode==='practice'||answers[0]?.context?.startsWith('QUICK.'))&&englishCourse.units[answers[0]?.unit];
 const backVaultRoute=isEn?'english-tests/vault':'math-tests/vault';
 const headTitle=essayAnswers.length
  ?(autoAnswers.length?`${rightCount}/${autoAnswers.length} câu chấm tự động đúng · ${essayAnswers.length} câu tự luận đối chiếu`:`${essayAnswers.length} câu tự luận · Mở hướng dẫn & tự đối chiếu`)
  :`${rightCount}/${answers.length} câu đúng`;
 const readEssayNote=k=>{try{return localStorage.getItem(activeKeys().notePrefix+k)||''}catch{return ''}};
 return head('ĐÃ LƯU BÀI LÀM',headTitle,`${answers.some(x=>x.expired)?'Đã hết giờ và tự nộp. ':''}${essayAnswers.length?'Câu tự luận được tính riêng. Em mở lời giải để đối chiếu từng bước.':'Em chọn câu muốn xem lại rồi mở phần đáp án và lời giải bên dưới.'}`)+`<div class="course-result-strip"><div><b>Phần nền & vận dụng</b><p>${core.length?core.filter(x=>x.correct).length+'/'+core.length+' câu đúng':(essayAnswers.length?'Đề chuyên sâu tự luận':'Không có phần nền trong mức này')}</p></div><div><b>${essayAnswers.length?'Tự luận · Tự đối chiếu':'Nâng cao / Thử thách / Đột phá'}</b><p>${essayAnswers.length?essayAnswers.length+' câu (tách khỏi điểm tự động)':(advanced.length?advanced.filter(x=>x.correct).length+'/'+advanced.length:'Không có trong lượt này')}</p></div><div><b>Thời gian cả lượt</b><p>${Math.floor(answers[0].elapsed/60000)} phút ${Math.floor(answers[0].elapsed/1000)%60} giây</p></div></div><div class="year-actions">${fromBank?a('Về Kho 500 đề',backVaultRoute):isSchoolExam?a('← Về '+schoolPaperBackLabel(schoolPaper),schoolPaperBackRoute(schoolPaper)):isTopicPractice?a('← Quay lại '+title(answers[0].unit),'topic/'+answers[0].unit+'/practice'):isEnUnitPractice?a('← Quay lại '+title(answers[0].unit),'english-unit/'+answers[0].unit+'/practice'):isExit?a('← Về Chặng chuyển cấp','exit/'+answers[0].context.split('.')[1]):''}${isEn?a('Về Luyện đề thi Anh','english-tests',fromBank||isEnUnitPractice||isSchoolExam)+a('Lộ trình Anh','english',true):a('Xem tiến bộ','year-progress',fromBank||isTopicPractice||isExit||isSchoolExam)+a('Về Luyện đề thi Toán','math-tests',true)}</div><div class="result-filter-bar"><h2>Chi tiết từng câu (${answers.length} câu)</h2><div class="segmented" role="group" aria-label="Lọc câu kết quả"><button type="button" data-result-filter="all" aria-pressed="true">Tất cả (${answers.length})</button>${autoAnswers.length?`<button type="button" data-result-filter="wrong" aria-pressed="false">Cần xem lại (${wrongCount})</button><button type="button" data-result-filter="correct" aria-pressed="false">Đúng (${rightCount})</button>`:''}${essayAnswers.length?`<button type="button" data-result-filter="essay" aria-pressed="false">Tự luận đối chiếu (${essayAnswers.length})</button>`:''}</div></div>${answers.map((x,idx)=>{const q=bank[x.q],refs=resolveLessonRefs(q),contextNote=q.why&&q.why!==q.solution&&!q.schoolExam&&!q.intlExam&&!q.mathBankExam&&!q.englishBankExam&&!q.englishCourse?q.why:'',methodInfo=reviewLesson(q)||(!q.englishCourse&&!q.schoolExam&&!q.intlExam&&!q.englishBankExam&&!q.mathBankExam&&!q.unit?.startsWith('E')&&course.methods[q.method]?.signal?`${course.methods[q.method].title} — ${course.methods[q.method].signal}`:'');
  if(q.selfCheck){
   const curRate=readEssayNote('essay.'+q.id);
   const methodNote=essayMethod(q);
   const noteHtml=methodNote?`<p class="small"><b>Gợi ý cách làm</b> · ${esc(methodNote)}</p>`:'';
   const rubricHtml=Array.isArray(q.rubric)&&q.rubric.length?`<div class="rubric-box"><b>Đánh dấu các bước em đã làm được</b><div class="rubric-list">${q.rubric.map((step,ri)=>{const rk=`rubric.${q.id}.${ri}`;const checked=readEssayNote(rk)==='1';return `<label class="rubric-item"><input type="checkbox" data-rubric-check="${esc(rk)}" ${checked?'checked':''}><span>${esc(step)}</span></label>`}).join('')}</div><div class="essay-self-rate"><b style="margin-bottom:4px">Em làm được đến đâu? Phần này không tính vào điểm tự động.</b><div class="essay-self-rate-btns">${[['full','✓ Đạt trọn vẹn'],['partial','◐ Đúng hướng, còn thiếu ý'],['review','○ Em muốn thử lại']].map(([val,lbl])=>`<button type="button" class="essay-rate-btn ${curRate===val?'is-selected':''}" data-essay-rate="${esc(q.id)}" data-rate="${val}">${lbl}</button>`).join('')}</div></div></div>`:'';
   return `<article class="year-panel result-card is-essay" data-result-state="essay"><div class="essay-box-head"><span class="essay-badge">Câu ${idx+1} · 📝 Tự luận · Tự đối chiếu</span>${q.g6Ready?'<span class="g6-ready-badge">🌱 Lớp 6 có thể thử sức</span>':''}</div><h2>${title(q.unit)} · ${q.level}</h2>${renderQuestionPrompt(q)}${x.values.some(v=>v.trim())?`<p class="result-user-answer">Ghi chú của em: <b>${esc(x.values.join('; '))}</b></p>`:'<p class="result-user-answer small">Em có thể đối chiếu bài làm trên giấy với từng bước trong lời giải.</p>'}<details class="explain-box"><summary>Xem lời giải và tiêu chí tự chấm</summary><div class="explain-body"><div class="explain-block explain-steps"><b>Lời giải tham khảo</b>${questionPicture(q,true)}${noteHtml}${reviewSteps(q)}</div>${methodInfo?`<div class="explain-block explain-method"><b>Điều cần nhớ</b><p>${esc(methodInfo)}</p></div>`:''}${rubricHtml}<div class="explain-block explain-refs"><b>Bài học em có thể xem lại</b>${renderLessonRefList(refs)}</div></div></details><div class="year-actions">${a('Về '+schoolPaperBackLabel(schoolPaper),schoolPaperBackRoute(schoolPaper),true)}</div></article>`;
  }
  return `<article class="year-panel result-card ${x.correct?'is-correct':'is-wrong'}" data-result-state="${x.correct?'correct':'wrong'}"><span class="pill">Câu ${idx+1} · ${x.correct?'✓ Đúng':'Cần xem lại'}${q.g6Ready?' · 🌱 Lớp 6 thử được':''}${q.reasoning?(q.reasoningKind==='cases'?' · Xét đủ các cách':' · Tìm đáp án'):''}${x.assisted?' · Có hỗ trợ':''}${!x.fresh?' · Câu đã gặp':''}</span><h2>${title(q.unit)} · ${q.level}</h2>${renderQuestionPrompt(q)}<p class="result-user-answer">Em trả lời: <b>${esc(x.values.join('; ')||'Chưa trả lời')}</b></p><details class="explain-box"><summary>Xem đáp án và cách làm</summary><div class="explain-body">${reviewTranscript(q)}${reviewComparison(q,x.values)}<div class="explain-block explain-steps"><b>Cách làm</b>${questionPicture(q,true)}${reviewSteps(q)}</div>${methodInfo||contextNote?`<div class="explain-block explain-method"><b>Điều cần nhớ</b>${methodInfo?`<p>${esc(methodInfo)}</p>`:''}${contextNote?`<p class="small">${esc(contextNote)}</p>`:''}</div>`:''}<div class="explain-block explain-refs"><b>📚 Ôn lại phần liên quan</b><p class="small">Chọn phần em muốn ôn, rồi quay lại thử giải câu này.</p>${renderLessonRefList(refs)}</div></div></details><div class="year-actions">${q.schoolExam?a('Về '+schoolPaperBackLabel(schoolPaper),schoolPaperBackRoute(schoolPaper),true):q.mathBankExam?a('Về Kho 500 đề Toán','math-tests/vault',true):q.englishBankExam?a('Về Kho 500 đề Tiếng Anh','english-tests/vault',true):q.intlExam?a(q.subject==='english'?'Về Luyện đề thi Anh':'Về Luyện đề thi Toán',q.subject==='english'?'english-tests/vault':'math-tests/vault',true):q.englishCourse?a('Ôn Lý thuyết chủ đề','english-unit/'+q.unit+'/theory',true)+a('Luyện chủ đề này','english-unit/'+q.unit+'/practice',true):q.reasoning?a('Về kỹ năng','reasoning/'+q.grade+'/'+q.unit.split('-')[2],true):q.unit.startsWith('E')?a('Ôn chủ đề này','english-topic/'+q.unit.toLowerCase()+'/theory',true):a('Ôn lại bài học','topic/'+q.unit+'/theory',true)+a('Luyện mục này','practice/'+q.unit,true)}</div></article>`}).join('')}`;
}
function progressPage(id){if(id&&units[id]){const u=units[id],e=unitEvidence(state,id);return `<a class="back-link" href="#year-progress">← Tiến bộ cả năm</a>`+head('TIẾN BỘ THEO MỤC',title(id),e.label)+`<div class="year-detail-grid"><section class="year-panel"><h2>▤ Bài học · ${e.read}/3 đã xem</h2>${u.lessons.map((l,i)=>`<p>${state.read[id+'-'+i]?'✓':'○'} <a href="#learn/${id}/${i}">${l.title}</a></p>`).join('')}<p class="small">Đã xem không đồng nghĩa đã hiểu.</p></section><section class="year-panel"><h2>✎ Luyện tập bốn mức</h2><div class="year-tier-bars">${['C','V','N','T'].map(t=>{const items=e.practice.filter(x=>bank[x.q].tier===t),tried=new Set(items.map(x=>x.q)).size;return `<label>${{C:'Cơ bản',V:'Vận dụng',N:'Nâng cao',T:'Thử thách'}[t]} · ${tried}/3 câu đã thử<progress value="${tried}" max="3"></progress><small>${items.filter(x=>x.correct).length} lượt đúng · ${items.filter(x=>x.assisted).length} lượt có hỗ trợ</small></label>`}).join('')}</div>${a('Chọn câu luyện','practice/'+id,true)}</section><section class="year-panel"><h2>✓ Bài tự làm gần nhất</h2><p>${e.last.length?`${e.core.filter(x=>x.correct).length}/${e.core.length} câu nền/vận dụng đúng · ${e.last.filter(x=>bank[x.q].tier==='N'&&x.correct).length}/1 câu nâng cao đúng`:'Chưa có lượt tự làm riêng mục.'}</p><p>${e.independentDays} ngày có câu mới đúng không hỗ trợ. Vẫn cần tình huống khác để xác nhận.</p>${a('Thử tự làm','check/'+id,true)}</section><section class="year-panel"><h2>↻ Sau khoảng nghỉ</h2><p>${e.recall.length?e.recall.filter(x=>x.correct).length+'/'+e.recall.length+' câu đúng':'Chưa làm lượt nhớ lại'}</p><p>${dueText(id)}. Làm sớm vẫn được, nhưng chưa xác nhận nhớ sau 7 ngày.</p>${a('Mở lượt nhớ lại','recall/'+id,true)}</section></div><section class="year-panel"><h2>Nên làm gì tiếp?</h2><p>${e.core.length&&e.core.some(x=>!x.correct)?'Ưu tiên các câu chưa đúng bên dưới. Xem phương pháp liên quan rồi thử dữ kiện khác.':e.practice.length?'Thử bài tự làm với dữ kiện khác, rồi quay lại sau khoảng nghỉ.':'Xem một bài nhỏ rồi thử Cơ bản. Có thể học tiếp mục khác nếu em muốn.'}</p><p>Ba mẹ chỉ cần xem phần này khi con nhờ; có thể hỏi “Con đang vướng dữ kiện hay cách giải?”. Không cần giảng và chấm từng câu.</p></section><section class="year-panel"><h2>Bằng chứng từng câu gần đây</h2>${e.all.length?e.all.slice(-40).reverse().map(x=>`<details class="course-history"><summary>${x.correct?'✓':'○'} ${bank[x.q].level} · ${{practice:'Luyện',check:'Tự làm',recall:'Nhớ lại',review:'Ôn trộn'}[x.mode]}${x.assisted?' · Có hỗ trợ':''}${!x.fresh?' · Câu đã gặp':''} · ${new Date(x.at).toLocaleDateString('vi-VN')}</summary>${renderQuestionPrompt(bank[x.q])}<p>Kết quả em nhập: ${esc(x.values.join('; ')||'Chưa trả lời')}</p><a href="#methods/${bank[x.q].method}">Ôn phương pháp liên quan</a></details>`).join(''):'<p>Chưa có bài làm. Không tạo dữ liệu minh họa vào tiến bộ của em.</p>'}</section>`}return head('TOÁN LỚP '+selectedGrade+' · TIẾN BỘ','Xem đã học gì và tự làm được gì.','Bấm từng mục để xem bài học, bốn mức luyện, bài tự làm và lượt nhớ lại. Các mục chưa làm không có điểm giả.')+tabs()+statStrip()+`<div class="year-assessment-key"><span>○ Chưa có bài làm</span><span>◐ Đang luyện / cần củng cố</span><span>✓ Tự làm được trong lượt này</span><span>↻ Có bằng chứng nhớ lại</span></div><div class="year-progress-columns"><section><h2>▤ Bài học</h2><p class="small">Chỉ ghi em đã xem, không thay bài đánh giá</p>${gradeModules().map(m=>{const e=unitEvidence(state,m.id);return `<a class="year-progress-row" href="#year-progress/${m.id}"><span class="progress-dot ${e.read===3?'done':''}">${e.read===3?'✓':'○'}</span><div><b>${m.title}</b><small>${e.read}/3 bài nhỏ đã đánh dấu xem</small><progress max="3" value="${e.read}" aria-label="Bài đã xem mục ${m.id}"></progress></div><span>→</span></a>`}).join('')}</section><section><h2>✎ Luyện tập & tự làm</h2><p class="small">Tách kết quả không hỗ trợ và có hỗ trợ</p>${gradeModules().map(m=>{const e=unitEvidence(state,m.id);return `<a class="year-progress-row" href="#year-progress/${m.id}"><span class="progress-dot ${e.level>=2?'done':''}">${['○','◐','✓','↻'][e.level]}</span><div><b>${m.title}</b><small>${e.label} · ${new Set(e.practice.map(x=>x.q)).size}/12 câu luyện đã thử</small></div><span>→</span></a>`}).join('')}</section></div><details class="note"><summary>Giới hạn đánh giá & giữ dữ liệu</summary><p>Làm lại một câu quen có thể giúp em nhớ cách giải. Hãy thử thêm câu có dữ kiện khác để xem em đã hiểu chưa. Mầm lưu tiến bộ trên trình duyệt này. Kết quả ở bộ bài cũ và bộ 0002 vẫn được giữ riêng.</p><div class="year-actions">${btn('Tải bản sao đầy đủ','id="course-export"',true)}<label class="button secondary">Khôi phục từ bản sao<input type="file" accept=".json,application/json" id="course-import" hidden></label>${a('Quản lý hồ sơ học sinh','family',true)}${a('Tiến bộ bộ Tổng–hiệu cũ','year-legacy',true)}${a('Tiến bộ nhập môn cũ','progress',true)}</div><div id="course-import-box"></div></details>`}
const legacy=r=>r==='year-legacy'||r==='year-lesson'||r==='year-practice'||r.startsWith('year-q/')||['year-check','year-recall','year-result'].includes(r);
function sourcesPage(){return head('NGUỒN & PHẠM VI','Biết mình đang học từ đâu.','Các bài Mầm tự biên soạn, không gắn nhãn đề thi chính thức của trường.')+`<section class="year-panel"><h2>Toán lớp ${selectedGrade}</h2><p>${gradeModules().length} mục của lớp ${selectedGrade} có lý thuyết, hình minh họa, luyện bốn mức, bài tự làm và nhớ lại. Thứ tự là cách tổ chức của Mầm, không khẳng định trùng mọi bộ sách. Các chặng ôn lấy mẫu kiến thức, không kiểm hết mọi kỹ năng trong một lượt.</p><h2>Tiếng Anh</h2><p>Hiện có bốn bài nhập môn; chưa phải chương trình cả năm, chưa đánh giá nghe/nói độc lập.</p><h2>Tài liệu tham khảo</h2>${course.sources.map(s=>`<p><a href="${s.url}" target="_blank" rel="noopener">${s.title}</a></p>`).join('')}<h2>Giới hạn</h2><p>Chưa có thử nghiệm trẻ thật hoặc giáo viên duyệt toàn bộ. Nhãn khó và thời gian là lựa chọn biên tập cần kiểm nghiệm. Không suy từ hoàn thành bài sang chứng nhận thành thạo hay dự đoán tuyển sinh.</p></section>`}
function profilesAndBackupPanel(){
 const cur=activeProfile(),notesCount=Object.keys(collectSkillNotes()).length;
 return `<section class="year-panel"><h2>Hồ sơ học sinh trên máy này</h2><p>Đang dùng: <b>${esc(cur.name)}</b> (Lớp ${selectedGrade} · ${state.attempts.length} lượt làm bài · ${notesCount} nháp kỹ năng). Mỗi hồ sơ lưu tiến độ riêng biệt, không trộn lẫn dữ liệu cũ.</p><div class="test-level-links" style="margin:14px 0">${profiles.list.map(p=>`<button type="button" class="button ${p.id===cur.id?'':'secondary'}" data-switch-profile="${esc(p.id)}" ${p.id===cur.id?'aria-pressed="true"':''}>${esc(p.name)} (Lớp ${p.grade||4})${p.id===cur.id?' ✓':''}</button>`).join('')}</div><form id="profile-create-form" class="course-listen" style="background:#f4f8ef"><label>Thêm hồ sơ bé mới <input id="new-profile-name" type="text" maxlength="40" placeholder="Ví dụ: Bé Bo" required></label><label>Lớp <select id="new-profile-grade">${Array.from({length:12},(_,i)=>`<option value="${i+1}" ${i+1===selectedGrade?'selected':''}>Lớp ${i+1}</option>`).join('')}</select></label>${btn('Tạo & chuyển sang','type="submit"')}</form><div class="year-actions">${btn('Đổi tên hồ sơ đang dùng','type="button" id="profile-rename-btn"',true)}${btn('Tải bản sao đầy đủ','type="button" id="course-export"')}<label class="button secondary">Khôi phục từ bản sao<input type="file" accept=".json,application/json" id="course-import" hidden></label></div><div id="course-import-box"></div><p class="small">Bản sao đầy đủ gồm toàn bộ bài làm Toán/Anh/Suy luận, trạng thái đã xem và nháp tự làm kỹ năng của hồ sơ đang chọn. Khôi phục luôn yêu cầu xác nhận trước khi thay dữ liệu.</p></section>`;
}
function familyPage(){const ids=weakUnits(state,activeIds());return head('DÀNH CHO BA MẸ','Xem nhanh, để con tự đi tiếp.','Không cần đứng cạnh và chấm từng bài. Tiến bộ phản ánh bài làm, không xếp hạng hay dự đoán điểm thi.')+profilesAndBackupPanel()+statStrip()+`<div class="year-detail-grid"><section class="year-panel"><h2>Con đang cần gì?</h2><p>${state.attempts.length?'Hai mục nên xem thêm từ bài làm hiện có:':'Chưa có bài làm để xác định chỗ yếu. Có thể bắt đầu từ nền tảng:'}</p>${ids.map(id=>`<p><a href="#year-progress/${id}">${title(id)}</a> · ${unitEvidence(state,id).label}</p>`).join('')}${a('Xem tiến bộ theo mục','year-progress',true)}</section><section class="year-panel"><h2>Một câu hỏi có ích</h2><p>“Con muốn ba mẹ nghe con giải thích, gợi một cách nghĩ hay giúp thao tác máy?”</p><p>Nếu con vướng: hỏi con đang biết đại lượng nào và thử dùng sơ đồ/bảng nào. Để con chọn; tránh đọc đáp số ngay.</p><p>Khi cho nhiều bé học chung máy, ba mẹ tạo mỗi bé một hồ sơ ở khung trên để tách riêng tiến độ.</p></section></div>`}
export function isYearRoute(r){return r.startsWith('adventure/')||r==='intl-exams'||r==='olympia'||r.startsWith('intl-test/')||r.startsWith('school-exam/')||r.startsWith('term-exams/')||r.startsWith('english-')||r==='english'||r.startsWith('math-exam/')||r.startsWith('math-bank-exam/')||r.startsWith('quick-check/')||r.startsWith('reasoning/')||r==='year'||r.startsWith('grade/')||r.startsWith('exit/')||r.startsWith('exit-test/')||r==='math-tests'||r==='math-tests/vault'||r.startsWith('topic/')||r==='sources'||r==='family'||r==='methods'||r.startsWith('methods/')||r.startsWith('year-')||['unit/','learn/','practice/','solve/','check/','recall/','review/','review-test/'].some(x=>r.startsWith(x))||r==='course-result'}
export function renderYear(r){
 syncGrade(r);if(r.startsWith('grade/'))r='year';
 if(legacy(r))return legacyRender(r==='year-legacy'?'year-progress':r);
 if(state.draft&&(r.startsWith('learn/')||r.startsWith('english-lesson/')||r.startsWith('reasoning/')||r.startsWith('english-challenge/')||r.startsWith('methods')||(r.startsWith('topic/')&&r.endsWith('/theory'))||(r.startsWith('english-unit/')&&r.endsWith('/theory'))||(r.startsWith('english-topic/')&&r.endsWith('/theory')))){state.draft.supported=true;save()}
 let html=r.startsWith('adventure/')?renderAdventureSession(Number(r.split('/')[1]),getAdventureSession(Number(r.split('/')[1]),r.split('/')[2]),r.split('/')[2]):r==='intl-exams'?intlExamsPage():r==='olympia'?olympiaPage():r.startsWith('term-exams/')?g6TermExamsPage():r.startsWith('school-exam/')?assessment('review','SCHOOL.'+r.split('/')[1]):r.startsWith('quick-check/')?assessment('check','QUICK.'+r.split('/')[1]+'.'+(r.split('/')[2]||'1')):r.startsWith('english-bank-exam/')?assessment('review','EN_GEN.'+r.split('/').slice(1).join('.')):r.startsWith('math-bank-exam/')?assessment('review','MATH_GEN.'+r.split('/').slice(1).join('.')):r.startsWith('english-exam/')?assessment('review','EN_PACK.'+r.split('/')[1]):r.startsWith('english-review/')?assessment('review','EN_REV.'+r.split('/')[1]+'.'+r.split('/')[2]):r.startsWith('english-unit/')?englishUnitPage(r.split('/')[1],r.split('/')[2]||'theory'):r.startsWith('english-lesson/')?englishLessonPage(r.split('/')[1],+r.split('/')[2]||0):r.startsWith('math-exam/')?assessment('review','MATH_PACK.'+r.split('/')[1]):r.startsWith('intl-test/')?assessment('review','INTL.'+r.split('/')[1]):r.startsWith('reasoning/')?reasoningPage(selectedGrade,r.split('/')[2],state.attempts):r.startsWith('english-challenge/')?tabs('english')+englishChallengeTab(selectedGrade):r.startsWith('exit-test/')?assessment('review','EXIT.'+r.split('/')[1]):r.startsWith('exit/')?exitPage(Number(r.split('/')[1])):r==='english'?englishPage():r==='english-tests'||r==='english-tests/vault'?englishPage(true):r.startsWith('english-topic/')?englishTopic(r.split('/')[1],r.split('/')[2]):r.startsWith('english-test/')?assessment('review','EN1.'+r.split('/')[1]):r==='english-result'?resultPage():r==='math-tests'||r==='math-tests/vault'?mathTestsPage():r.startsWith('topic/')?renderAdventureReturnLink(r.split('/')[1])+topicPage(r.split('/')[1],r.split('/')[2],r.split('/')[3]):r==='year'?overview():r==='sources'?sourcesPage():r==='family'?familyPage():r.startsWith('unit/')?unitPage(r.split('/')[1]):r.startsWith('learn/')?lessonPage(r.split('/')[1],+r.split('/')[2]||0):r.startsWith('methods')?methodsPage(r.split('/')[1]):r.startsWith('practice/')?practicePage(r.split('/')[1]):r.startsWith('solve/')?assessment('practice',r.split('/')[1]):r.startsWith('check/')?assessment('check',r.split('/')[1]):r.startsWith('recall/')?assessment('recall',r.split('/')[1]):r.startsWith('review-test/')?assessment('review',r.split('/')[1]):r.startsWith('review/')?reviewPage(r.split('/')[1],r.split('/')[2]):r==='course-result'?resultPage():progressPage(r.split('/')[1]);
 if(r==='family'||r==='year-progress')html=measurableProgress(selectedGrade,state.attempts)+reasoningEvidence(selectedGrade,state.attempts)+englishCourseEvidence(selectedGrade,state.attempts)+html;
 const d=state.draft,showResume=d&&r!==sessionRoute(d);return (warning?`<p class="warning" role="alert">${warning}</p>`:'')+(showResume?`<div class="resume-banner"><span>Đang làm ${d.mode==='practice'?'câu luyện':'bài tính giờ'} · câu ${d.index+1}/${d.ids.length}${d.deadline?' · đồng hồ vẫn chạy':''}</span>${a('Tiếp tục',sessionRoute(d),true)}</div>`:'')+html;
}
export function bindYear(r,render){
 rerender=render;clearInterval(clock);if(legacy(r)){legacyBind(r==='year-legacy'?'year-progress':r,render);return}
 document.querySelectorAll('[data-skill-note]').forEach(input => {
  const key = activeKeys().notePrefix+input.dataset.skillNote;
  try { input.value = localStorage.getItem(key) || ''; } catch {}
  input.oninput = () => { try { if (input.value) localStorage.setItem(key,input.value); else localStorage.removeItem(key); } catch {} };
 });
 document.querySelectorAll('[data-show-criteria]').forEach(button => {
  button.onclick = () => {
   const criteria = button.nextElementSibling;
   criteria.hidden = !criteria.hidden;
   button.setAttribute('aria-expanded', String(!criteria.hidden));
   button.textContent = criteria.hidden ? 'Em đã làm · Tự đối chiếu' : 'Ẩn hướng dẫn đối chiếu';
  };
 });
 document.querySelectorAll('[data-read]').forEach(b=>b.onclick=()=>{const key=b.dataset.read;state.read[key]=Date.now();save();
  if(b.closest('details')?.open)openPilotLessons.add(key);
  render();
  const marked=[...document.querySelectorAll('[data-read]')].find(el=>el.dataset.read===key);
  marked?.focus({preventScroll:true});marked?.scrollIntoView({block:'nearest',behavior:'instant'});});
 document.querySelectorAll('details[data-lesson-toggle]').forEach(el=>el.ontoggle=()=>{if(el.open)openPilotLessons.add(el.dataset.lessonToggle);else openPilotLessons.delete(el.dataset.lessonToggle)});
 document.querySelectorAll('[data-en-goal]').forEach(b=>b.onclick=()=>{englishGoal=b.dataset.enGoal;try{localStorage.setItem(activeKeys().enGoal,englishGoal)}catch{}render()});
 document.querySelectorAll('[data-exam-country]').forEach(b=>b.onclick=()=>{selectedExamCountry=b.dataset.examCountry;render()});
 document.querySelectorAll('[data-country910]').forEach(b=>b.onclick=()=>{selectedExamCountry910=b.dataset.country910;render()});
 document.querySelectorAll('[data-g6-term]').forEach(b=>b.onclick=()=>{selectedG6Term=b.dataset.g6Term;render()});
 document.querySelectorAll('[data-unitrack]').forEach(b=>b.onclick=()=>{selectedUniTrack=b.dataset.unitrack;render()});
 if(r.startsWith('adventure/')){
  const advG=Number(r.split('/')[1]),sess=getAdventureSession(advG,r.split('/')[2]);
  const bindAdvActions=(root=document)=>root.querySelectorAll('[data-adv-action]').forEach(el=>{
   const run=()=>{
    if(!sess)return;
    const invalid=[...document.querySelectorAll('[data-adv-field]')].find(input=>!input.checkValidity());
    if(invalid&&el.dataset.advAction==='check'){invalid.reportValidity();return;}
    const action=el.dataset.advAction,val=el.dataset.advVal;
    handleAdventureAction(sess,action,val);render();
    const next=[...document.querySelectorAll('[data-adv-action]')].find(node=>node.dataset.advAction===action&&node.dataset.advVal===val);
    if(['next-part','next-stage','goto-stage'].includes(action)){
     const card=document.querySelector('.adv-stage-card');if(card){card.tabIndex=-1;card.focus({preventScroll:true});card.scrollIntoView({block:'start'});}
    }else if(next)next.focus({preventScroll:true});
    else document.querySelector('.adv-stage-card>.adv-btn-row button')?.focus({preventScroll:true});
   };
   el.onclick=run;
   if(el.tagName!=='BUTTON')el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run()}};
  });
  bindAdvActions();
  document.querySelectorAll('[data-adv-field]').forEach(el=>{
   // Keep the input node while typing: replacing it on blur would swallow a
   // click on Check or reset Tab focus to the first link on the page.
   el.oninput=()=>{
    if(!sess)return;
    const ok=el.value!==''&&handleAdventureAction(sess,'set',el.dataset.advField+':'+el.value);
    el.setCustomValidity(ok?'':'Chọn số trong giới hạn và đúng bước của ô này nhé.');
    el.setAttribute('aria-invalid',String(!ok));
    if(ok){
     const template=document.createElement('template');template.innerHTML=renderAdventureSession(advG,sess,r.split('/')[2]);
     const fresh=template.content.querySelector('.adv-scene-wrap'),current=document.querySelector('.adv-scene-wrap');
     if(fresh&&current){current.replaceWith(fresh);bindAdvActions(fresh);}
     document.querySelector('.adv-feedback')?.remove();
    }
   };
  });
  document.querySelectorAll('[data-adv-lesson]').forEach(el=>el.onclick=()=>{if(sess)rememberAdventureSession(sess)});
 }
 document.querySelectorAll('[data-essay-done]').forEach(b=>b.onclick=()=>{if(!state.draft)return;const idx=state.draft.index;if(!String(state.draft.answers[idx][0]||'').trim())state.draft.answers[idx][0]='Đã tự giải ra giấy';save();render()});
 document.querySelectorAll('[data-rubric-check]').forEach(cb=>cb.onchange=()=>{const key=activeKeys().notePrefix+cb.dataset.rubricCheck;try{if(cb.checked)localStorage.setItem(key,'1');else localStorage.removeItem(key)}catch{}});
 document.querySelectorAll('[data-essay-rate]').forEach(b=>b.onclick=()=>{const qid=b.dataset.essayRate,rate=b.dataset.rate,key=activeKeys().notePrefix+'essay.'+qid;try{localStorage.setItem(key,rate)}catch{}document.querySelectorAll(`[data-essay-rate="${qid}"]`).forEach(x=>x.classList.toggle('is-selected',x===b))});
 document.querySelectorAll('[data-switch-profile]').forEach(b=>b.onclick=()=>switchProfile(b.dataset.switchProfile));
 $('#profile-create-form')?.addEventListener('submit',e=>{e.preventDefault();const name=($('#new-profile-name')?.value||'').trim().slice(0,40),g=Number($('#new-profile-grade')?.value)||selectedGrade;if(!name)return;const id='p_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,5);profiles.list.push({id,name,grade:g});switchProfile(id)});
 $('#profile-rename-btn')?.addEventListener('click',()=>{const cur=activeProfile(),nextName=prompt('Nhập tên mới cho hồ sơ đang dùng:',cur.name);if(nextName&&nextName.trim()){cur.name=nextName.trim().slice(0,40);saveProfiles();render()}});
 document.querySelectorAll('[data-open-bank]').forEach(b=>b.onclick=()=>{const sub=b.dataset.openBank,tier=$('#bank-tier-'+sub)?.value||'basic',no=Math.max(1,Math.min(500,Number($('#bank-no-'+sub)?.value)||1));location.hash=`${sub==='english'?'english-bank-exam':'math-bank-exam'}/${selectedGrade}/${tier}/${no}`});
 document.querySelectorAll('[data-random-bank]').forEach(b=>b.onclick=()=>{const sub=b.dataset.randomBank,tier=$('#bank-tier-'+sub)?.value||'basic',no=1+Math.floor(Math.random()*500);location.hash=`${sub==='english'?'english-bank-exam':'math-bank-exam'}/${selectedGrade}/${tier}/${no}`});
 document.querySelectorAll('[data-result-filter]').forEach(b=>b.onclick=()=>{const mode=b.dataset.resultFilter;document.querySelectorAll('[data-result-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.result-card').forEach(card=>{card.hidden=mode!=='all'&&card.dataset.resultState!==mode})});
 bindReviewSteps(document.getElementById('main'));
 bindStory(document.getElementById('main'));
 bindFigures(document.getElementById('main'));
 document.querySelectorAll('.topic-hero-visual img, .year-theory figure img, .year-question img').forEach(img=>{img.style.cursor='zoom-in';img.onclick=()=>{const old=document.querySelector('.mam-lightbox');if(old)old.remove();const box=document.createElement('div');box.className='mam-lightbox';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.innerHTML=`<div class="mam-lightbox-inner"><button type="button" class="mam-lightbox-close" aria-label="Đóng hình phóng to">✕ Đóng</button><img src="${img.src}" alt="${esc(img.alt)}">${img.alt?`<p>${esc(img.alt)}</p>`:''}</div>`;const close=()=>{box.remove();window.removeEventListener('keydown',onKey)};const onKey=e=>{if(e.key==='Escape')close()};box.onclick=e=>{if(e.target===box)close()};box.querySelector('.mam-lightbox-close').onclick=close;window.addEventListener('keydown',onKey);document.body.append(box)}});
 if(r.endsWith('/vault'))setTimeout(()=>$('#exam-vault')?.scrollIntoView({behavior:'smooth',block:'start'}),60);
 document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{const t=target(b.dataset.start,b.dataset.context);state.draft=makeDraft(b.dataset.start,b.dataset.context,t.ids,t.minutes);save();render()});
 document.querySelectorAll('[data-answer]').forEach(input=>input.oninput=()=>{if(!state.draft)return;state.draft.answers[state.draft.index][+input.dataset.answer]=input.value;save()});
 document.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>{state.draft.index=+b.dataset.question;save();render();$('#course-form')?.scrollIntoView({block:'start'})});
 document.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{const d=state.draft,q=bank[d.ids[d.index]];d.answers[d.index][0]=q.options[+b.dataset.option];save();render()});
 document.querySelectorAll('[data-option-val]').forEach(b=>b.onclick=()=>{const d=state.draft;if(!d)return;d.answers[d.index][0]=b.dataset.optionVal;save();render()});
 document.querySelectorAll('[data-tf-idx]').forEach(b=>b.onclick=()=>{const d=state.draft;if(!d)return;d.answers[d.index][+b.dataset.tfIdx]=b.dataset.tfVal;save();render()});
 let lastSpeech;
 const speak=(text,st=$('#course-audio-status'))=>{
  if(!text)return;
  const status=message=>{if(st)st.textContent=message};
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){status('Thiết bị chưa hỗ trợ giọng đọc. Em có thể đọc câu mẫu trên màn hình.');return}
  if(lastSpeech){lastSpeech.onend=lastSpeech.onerror=null;lastSpeech.resetStatus()}
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);lastSpeech=u;u.lang='en-US';u.rate=0.86;
  u.resetStatus=()=>status('Em có thể bấm nghe lại.');
  status('Đang đọc câu mẫu…');
  const finish=msg=>{if(u===lastSpeech){lastSpeech=null;status(msg)}};
  u.onend=()=>finish('Đã đọc xong. Em có thể bấm nghe lại.');
  u.onerror=()=>finish('Thiết bị chưa phát được giọng đọc. Em có thể thử lại.');
  window.speechSynthesis.speak(u);
 };
 $('[data-speak]')?.addEventListener('click',()=>{const d=state.draft,q=d&&bank[d.ids[d.index]];const audio=q&&questionAudio(q);if(audio)speak(audio)});
 document.querySelectorAll('[data-speak-text]').forEach(b=>b.onclick=()=>speak(b.dataset.speakText,b.closest('.course-listen').querySelector('[data-audio-status]')));
 $('#course-hint')?.addEventListener('click',()=>{state.draft.hints[state.draft.index]=Math.min(3,state.draft.hints[state.draft.index]+1);save();render()});
 $('#course-method-help')?.addEventListener('toggle',e=>{if(e.currentTarget.open&&state.draft){state.draft.hints[state.draft.index]=Math.max(1,state.draft.hints[state.draft.index]);save()}});
 $('#course-form')?.addEventListener('submit',e=>{e.preventDefault();const d=state.draft,missing=d.ids.filter((id,i)=>!bank[id].selfCheck&&bank[id].answers.some((_,j)=>!String(d.answers[i][j]||'').trim())).length;if(missing&&d.mode!=='practice'){if($('#course-submit-confirm'))return;const box=document.createElement('section');box.id='course-submit-confirm';box.className='year-panel';box.setAttribute('role','alert');box.innerHTML=`<p>Còn ${missing} câu chưa nhập đủ kết quả. Em muốn quay lại hay nộp phần đã làm?</p><div class="year-actions">${btn('Quay lại làm tiếp','type="button" id="course-continue"',true)}${btn('Nộp phần đã làm','type="button" id="course-confirm-submit"')}</div>`;e.currentTarget.append(box);$('#course-continue').onclick=()=>box.remove();$('#course-confirm-submit').onclick=finish;box.scrollIntoView({block:'center'});return}finish()});
 $('#course-export')?.addEventListener('click',()=>{const cur=activeProfile(),backup=buildFullBackup(cur,state,collectSkillNotes(),selectedGrade,englishGoal),slug=cur.name.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'ho-so';const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download=`mam-backup-${slug}-${new Date().toISOString().slice(0,10)}.json`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 $('#course-import')?.addEventListener('change',async e=>{
  const box=$('#course-import-box');const file=e.target.files?.[0];if(!file||!box)return;
  if(file.size>5e6){box.innerHTML='<p class="warning" role="alert">Tệp sao lưu vượt quá giới hạn 5 MB.</p>';e.target.value='';return}
  const parsed=parseFullBackup(await file.text(),bank,hydrateBankId);
  if(!parsed.ok){box.innerHTML=`<p class="warning" role="alert">${esc(parsed.error)}</p>`;e.target.value='';return}
  const cur=activeProfile(),noteCount=Object.keys(parsed.skillNotes).length;
  box.innerHTML=`<section class="year-panel" role="alert" style="margin-top:14px"><h3>Xác nhận khôi phục vào hồ sơ “${esc(cur.name)}”?</h3><p>Bản sao có <b>${parsed.course.attempts.length}</b> lượt bài làm, <b>${Object.keys(parsed.course.read).length}</b> bài đã xem và <b>${noteCount}</b> nháp kỹ năng. Dữ liệu hiện tại của hồ sơ “${esc(cur.name)}” sẽ được thay bằng bản sao này.</p><div class="year-actions">${btn('Xác nhận khôi phục','type="button" id="confirm-course-import"')}${btn('Hủy','type="button" id="cancel-course-import"',true)}</div></section>`;
  $('#cancel-course-import').onclick=()=>{box.innerHTML='';e.target.value=''};
  $('#confirm-course-import').onclick=()=>{
   const keys=activeKeys();state=parsed.course;warning='';save();
   if(parsed.selectedGrade){selectedGrade=parsed.selectedGrade;cur.grade=selectedGrade;try{localStorage.setItem(keys.grade,String(selectedGrade))}catch{}}
   if(parsed.englishGoal){englishGoal=parsed.englishGoal;try{localStorage.setItem(keys.enGoal,englishGoal)}catch{}}
   try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith(keys.notePrefix))localStorage.removeItem(k)}for(const [nk,nv] of Object.entries(parsed.skillNotes))localStorage.setItem(keys.notePrefix+nk,nv)}catch{}
   saveProfiles();render();
  };
 });
 const tick=()=>{const d=state.draft;if(!d?.deadline)return;if(Date.now()>=d.deadline){finish();return}let seconds=Math.ceil((d.deadline-Date.now())/1000);if($('#course-clock'))$('#course-clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' còn lại'};
 if(state.draft?.deadline){clock=setInterval(tick,1000);tick()}
}
