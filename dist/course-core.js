export const COURSE_KEY='mam.grade4.course.v2';
export const PROFILES_KEY='mam.profiles.v1';
export function profileStorageKeys(id='default'){
 if(!id||id==='default')return {course:COURSE_KEY,grade:'mam.selectedGrade',enGoal:'mam.englishGoal',notePrefix:'mam.skill.note.'};
 const safe=String(id).replace(/[^a-zA-Z0-9_-]/g,'');
 return {course:`mam.p.${safe}.course.v2`,grade:`mam.p.${safe}.selectedGrade`,enGoal:`mam.p.${safe}.englishGoal`,notePrefix:`mam.p.${safe}.skill.note.`};
}
export function buildFullBackup(profileMeta,courseState,skillNotes={},selectedGrade=4,englishGoal='curriculum'){
 return {schema:'mam-full-backup-v1',exportedAt:new Date().toISOString(),profile:{id:profileMeta?.id||'default',name:String(profileMeta?.name||'Hồ sơ chính').slice(0,60)},selectedGrade:Number(selectedGrade)||4,englishGoal:['curriculum','specialized','intl'].includes(englishGoal)?englishGoal:'curriculum',course:courseState,skillNotes:plain(skillNotes)?skillNotes:{}};
}
export function parseFullBackup(raw,bank,hydrateFn=null){
 let data;try{data=typeof raw==='string'?JSON.parse(raw):raw}catch{return {ok:false,error:'Tệp JSON không hợp lệ, không thể đọc.'}}
 if(!plain(data))return {ok:false,error:'Định dạng bản sao không đúng.'};
 const isWrapped=data.schema==='mam-full-backup-v1';
 const course=isWrapped?data.course:data;
 if(!plain(course))return {ok:false,error:'Thiếu dữ liệu khóa học trong bản sao.'};
 if(typeof hydrateFn==='function'){
  (course.attempts||[]).forEach(a=>a?.q&&hydrateFn(a.q,bank));
  (course.draft?.ids||[]).forEach(id=>hydrateFn(id,bank));
 }
 if(!validCourseState(course,bank))return {ok:false,error:'Dữ liệu khóa học bị hỏng hoặc không đúng phiên bản Mầm.'};
 const notes=isWrapped&&data.skillNotes!==undefined?data.skillNotes:{};
 if(!plain(notes)||!Object.entries(notes).every(([k,v])=>typeof k==='string'&&k.length<=120&&typeof v==='string'&&v.length<=4000))return {ok:false,error:'Dữ liệu nháp kỹ năng không hợp lệ.'};
 const g=isWrapped&&Number.isInteger(data.selectedGrade)&&data.selectedGrade>=1&&data.selectedGrade<=12?data.selectedGrade:null;
 const eg=isWrapped&&['curriculum','specialized','intl'].includes(data.englishGoal)?data.englishGoal:null;
 return {ok:true,course,skillNotes:notes,selectedGrade:g,englishGoal:eg,profile:isWrapped&&plain(data.profile)?data.profile:null};
}
export const newState=()=>({version:2,read:{},attempts:[],draft:null,lastSession:null});
const plain=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
export function validCourseState(s,bank){
 const knownUnits=new Set(Object.values(bank).map(q=>q.unit));
 if(!plain(s)||s.version!==2||!plain(s.read)||!Object.entries(s.read).every(([k,v])=>/^(?:M\d{2}|G\d{2}T\d{2}|EN\d{2}T\d{2})-[0-2]$/.test(k)&&knownUnits.has(k.slice(0,-2))&&Number.isFinite(v))||!Array.isArray(s.attempts))return false;
 if(!s.attempts.every(a=>plain(a)&&bank[a.q]&&typeof a.session==='string'&&['practice','check','recall','review'].includes(a.mode)&&Number.isFinite(a.at)&&Number.isFinite(a.elapsed)&&a.elapsed>=0&&typeof a.correct==='boolean'&&typeof a.assisted==='boolean'&&typeof a.fresh==='boolean'&&Array.isArray(a.values)&&a.values.every(v=>typeof v==='string')))return false;
 const d=s.draft;if(!d)return true;
 return plain(d)&&typeof d.id==='string'&&['practice','check','recall','review'].includes(d.mode)&&typeof d.context==='string'&&Array.isArray(d.ids)&&d.ids.length>0&&d.ids.length<=60&&d.ids.every(id=>!!bank[id])&&new Set(d.ids).size===d.ids.length&&Array.isArray(d.answers)&&d.answers.length===d.ids.length&&d.answers.every((xs,i)=>Array.isArray(xs)&&xs.length<=bank[d.ids[i]].answers.length&&xs.every(v=>typeof v==='string'&&v.length<=(bank[d.ids[i]].selfCheck?1500:150)))&&Array.isArray(d.hints)&&d.hints.length===d.ids.length&&d.hints.every(h=>Number.isInteger(h)&&h>=0&&h<=3)&&Number.isFinite(d.start)&&d.start>0&&Number.isFinite(d.deadline)&&d.deadline>=0&&Number.isInteger(d.index)&&d.index>=0&&d.index<d.ids.length&&typeof d.supported==='boolean';
}
const normalize=x=>String(x??'').trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/đ/g,'d').replace(/\s+/g,' ');
export function rational(raw){const s=String(raw).trim().replace(/\s/g,'').replace(',','.').replace('−','-');let m=s.match(/^(-?\d+)\/(\d+)$/);if(m){let n=BigInt(m[1]),d=BigInt(m[2]);return d>0n?[n,d]:null}m=s.match(/^(-?)(\d+)(?:\.(\d+))?$/);if(!m)return null;const decimals=m[3]||'';return [BigInt((m[1]||'')+m[2]+decimals),10n**BigInt(decimals.length)];}
const UNIT_SUFFIX=/^([-\d.,/+\s−]+?)\s*(?:cm²|cm2|m²|m2|dm²|dm2|mm²|mm2|km²|km2|cm³|cm3|m³|m3|dm³|dm3|km\/h|m\/s|m\/phút|cm|mm|dm|km|m|kg|g|tấn|tan|tạ|ta|yến|yen|lít|lit|ml|l|giờ|gio|phút|phut|giây|giay|nghìn đồng|nghin dong|triệu đồng|trieu dong|đồng|dong|nghìn|nghin|đ|d|cái|cai|viên|vien|quyển|quyen|cây|cay|cuốn|cuon|quả|qua|chiếc|chiec|bạn|ban|học sinh|hs|cặp|cap|cách|cach|độ|do|°|%)$/i;
function rationalWithUnit(raw){const direct=rational(raw);if(direct)return direct;const m=String(raw).trim().match(UNIT_SUFFIX);return m?rational(m[1]):null;}
// The same three explicit task formats are used in the input instructions,
// the grader and the numerical check after submitting. Other exercises keep
// their own units, equivalent fractions, spellings and multi-field rules.
export function submissionKind(q){
 if(q.selfCheck||q.options||q.answers?.length!==1)return '';
 const s=q.prompt||'';
 if(q.mathBankExam&&/viết thêm chữ số 0 vào giữa hai chữ số.*gấp [679] lần/u.test(s))return 'digits';
 if(s.startsWith('Hai tam giác có chung đáy AB. Chiều cao ứng với AB')&&s.includes('Đáy AB dài bao nhiêu xăng-ti-mét?'))return 'centimetres';
 if(/^Có \d+ hành khách\. Mỗi xe chở được nhiều nhất \d+ hành khách\./u.test(s))return 'vehicles';
 return '';
}
export function submittedNumber(kind,raw){
 const text=String(raw??'').normalize('NFC').trim();
 if(!kind)return {value:rationalWithUnit(text)};
 const match=text.match(/^([−-]?\d+(?:(?:[.,]\d+)|(?:\s*\/\s*\d+))?)\s*(.*)$/u);
 if(!match)return {value:null};
 const suffix=normalize(match[2]);
 if(suffix){
  const fits=kind==='centimetres'?/^(?:cm|xang[- ]ti[- ]met)$/u.test(suffix):kind==='vehicles'&&/^(?:chiec )?xe(?: o to)?$/u.test(suffix);
  if(!fits)return {value:null,wrongUnit:true};
 }
 return {value:rational(match[1])};
}
export function answerCorrect(q,values){
 if(q.selfCheck||values.length!==q.answers.length)return false;
 const kind=submissionKind(q);
 return q.answers.every((a,i)=>{
  if(!String(values[i]).trim())return false;
  const got=submittedNumber(kind,values[i]).value;
  return String(a).split('|').some(alt=>{
   const expected=rational(alt);
   return expected?!!got&&expected[0]*got[1]===got[0]*expected[1]:normalize(alt)===normalize(values[i]);
  });
 });
}
export const signature=q=>JSON.stringify([q.prompt,q.answers]);
export function makeDraft(mode,context,ids,minutes,now=Date.now()){return {id:'s'+now+'-'+Math.random().toString(36).slice(2,8),mode,context,ids,answers:ids.map(()=>[]),hints:ids.map(()=>0),start:now,deadline:mode==='practice'?0:now+minutes*60000,index:0,supported:false};}
export function submitDraft(state,bank,now=Date.now()){
 const d=state.draft;if(!d)return false;const finish=d.deadline?Math.min(now,d.deadline):now;
 const seen=new Set(state.attempts.map(a=>signature(bank[a.q])));
 const elapsed=Math.max(0,finish-d.start);
 d.ids.forEach((id,i)=>{const q=bank[id];state.attempts.push({q:id,unit:q.unit,session:d.id,context:d.context,mode:d.mode,at:now,values:d.answers[i]||[],correct:answerCorrect(q,d.answers[i]||[]),assisted:d.supported||d.hints[i]>0,fresh:!seen.has(signature(q)),elapsed,expired:!!d.deadline&&now>=d.deadline});seen.add(signature(q));});
 state.lastSession=d.id;state.draft=null;return true;
}
export function unitEvidence(state,unit){
 const all=state.attempts.filter(a=>a.unit===unit),checks=all.filter(a=>a.mode==='check'),lastId=checks.at(-1)?.session,last=checks.filter(a=>a.session===lastId),core=last.filter(a=>!/-6$/.test(a.q)),recalls=all.filter(a=>a.mode==='recall'),rId=recalls.at(-1)?.session,r=recalls.filter(a=>a.session===rId);
 const independent=all.filter(a=>a.mode!=='practice'&&a.correct&&!a.assisted&&a.fresh),days=new Set(independent.map(a=>new Date(a.at).toLocaleDateString('sv-SE')));
 let label='Chưa có bài làm',level=0;if(all.length){label='Đang luyện';level=1}if(last.length){label=core.filter(a=>a.correct).length>=Math.ceil(core.length*.8)?last.some(a=>a.assisted)?'Làm được với hỗ trợ':'Tự làm được trong lượt này':'Cần củng cố';level=label.startsWith('Tự làm')?2:1}const firstCheck=checks[0];if(r.length&&firstCheck&&r[0].at-firstCheck.at>=7*86400000&&r.every(a=>a.correct&&!a.assisted&&a.fresh)&&days.size>=2){label='Có bằng chứng nhớ lại';level=3}
 return {all,last,core,recall:r,label,level,practice:all.filter(a=>a.mode==='practice'),read:[0,1,2].filter(i=>state.read[unit+'-'+i]).length,independentDays:days.size};
}
export function chooseSet(unit,state,mode){const lists=mode==='check'?unit.checks:unit.recalls;const attempts=state.attempts.filter(a=>a.unit===unit.id&&a.mode===mode);const sessions=new Set(attempts.map(a=>a.session)).size;return lists[sessions%lists.length];}
export function weakUnits(state,ids){const touched=ids.filter(id=>state.attempts.some(a=>a.unit===id)||[0,1,2].some(i=>state.read[id+'-'+i]));return (touched.length?touched:ids).map(id=>({id,e:unitEvidence(state,id)})).sort((a,b)=>a.e.level-b.e.level || (b.e.all.filter(x=>!x.correct).length-a.e.all.filter(x=>!x.correct).length)).slice(0,2).map(x=>x.id);}
