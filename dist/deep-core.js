export const DEEP_KEY='mam.grade4.deep0002.v1';
export const VERSION='0002.1';
export const MINUTE=60000;
export const topics=['fractionTransfer','linkedArea','notchPerimeter','calendarLogic','digitOptimisation','symbolBalance','combinedPatterns','cardOrder'];
export function emptyDeep(){return {schema:1,seen:[],history:[],session:null}}
const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const finite=x=>Number.isFinite(x)&&x>=0;
export function validSession(s){return obj(s)&&s.version===VERSION&&typeof s.id==='string'&&['practice','exam'].includes(s.mode)&&['active','expired','finished'].includes(s.status)&&Array.isArray(s.ids)&&s.ids.length>0&&s.ids.length<=8&&new Set(s.ids).size===s.ids.length&&s.ids.every(n=>Number.isInteger(n)&&n>=1&&n<=8)&&Number.isInteger(s.index)&&s.index>=0&&s.index<s.ids.length&&finite(s.startedAt)&&finite(s.deadline)&&s.deadline>s.startedAt&&finite(s.extraMs)&&finite(s.activeSince)&&obj(s.entries)&&s.ids.every(n=>{const e=s.entries[n];return obj(e)&&obj(e.inputs)&&Object.values(e.inputs).every(v=>typeof v==='string'&&v.length<=5000)&&typeof e.work==='string'&&e.work.length<=6000&&Number.isInteger(e.hints)&&e.hints>=0&&e.hints<=3&&typeof e.solutionViewed==='boolean'&&typeof e.previouslySeen==='boolean'&&typeof e.reasonReviewed==='boolean'&&finite(e.spentMs)&&(!e.submittedAt||finite(e.submittedAt))&&(!e.grade||obj(e.grade)&&typeof e.grade.allCorrect==='boolean'&&Array.isArray(e.grade.fields)&&e.grade.fields.every(f=>obj(f)&&typeof f.correct==='boolean'&&typeof f.key==='string'))})&&(s.mode==='exam'?JSON.stringify(s.ids)==='[1,2,3,4,5,6,7,8]':s.ids.length===1)&&(s.status!=='finished'||finite(s.finishedAt)&&s.finishedAt>=s.startedAt&&s.ids.every(n=>!!s.entries[n].grade))&&(!s.finishedAt||finite(s.finishedAt))&&(!s.finishedReason||['submitted','timeout'].includes(s.finishedReason))}
export function validDeep(s){return obj(s)&&s.schema===1&&Array.isArray(s.seen)&&s.seen.length<=8&&s.seen.every(n=>Number.isInteger(n)&&n>=1&&n<=8)&&Array.isArray(s.history)&&s.history.length<=100&&s.history.every(a=>validSession(a)&&a.status==='finished')&&(s.session===null||validSession(s.session))}
export function startDeep(state,mode,question,now=Date.now()){
 if(state.session&&state.session.status!=='finished')throw Error('Em còn một lượt đang làm. Tiếp tục hoặc kết thúc lượt đó trước.');
 const ids=mode==='exam'?[1,2,3,4,5,6,7,8]:[question];
 if(!['exam','practice'].includes(mode)||ids.some(n=>!Number.isInteger(n)||n<1||n>8))throw Error('Lượt học chưa hợp lệ.');
 const minutes=mode==='exam'?90:question<=4?12:18;
 const s={id:`deep-${now}-${Math.random().toString(36).slice(2,8)}`,version:VERSION,mode,ids,index:0,startedAt:now,deadline:now+minutes*MINUTE,extraMs:0,activeSince:now,status:'active',entries:{}};
 ids.forEach(id=>s.entries[id]={inputs:{},work:'',hints:0,solutionViewed:false,reasonReviewed:false,previouslySeen:state.seen.includes(id),spentMs:0});
 state.seen=[...new Set([...state.seen,...ids])];state.session=s;return s;
}
export const remaining=(s,now=Date.now())=>s?.status==='active'?Math.max(0,s.deadline-now):0;
export const editable=(s,id,now=Date.now())=>!!s&&s.status==='active'&&now<s.deadline&&!s.entries[id]?.submittedAt;
export function accrue(s,now=Date.now()){if(s.status!=='active')return;const end=Math.min(now,s.deadline);s.entries[s.ids[s.index]].spentMs+=Math.max(0,end-s.activeSince);s.activeSince=end}
export function selectDeep(s,index,now=Date.now()){if(s.status!=='active'||now>=s.deadline||index<0||index>=s.ids.length)return false;accrue(s,now);s.index=index;s.activeSince=now;return true}
export function setDeepInput(s,id,key,value,now=Date.now()){if(!editable(s,id,now))return false;s.entries[id].inputs[key]=String(value).slice(0,5000);return true}
export function setDeepWork(s,id,value,now=Date.now()){if(!editable(s,id,now))return false;s.entries[id].work=String(value).slice(0,6000);return true}
export function takeHint(s,id,now=Date.now()){if(s.mode!=='practice'||!editable(s,id,now)||s.entries[id].hints>=3)return false;s.entries[id].hints++;return true}
export function extendPractice(s,now=Date.now()){if(s.mode!=='practice'||s.status!=='expired')return false;s.deadline=now+5*MINUTE;s.extraMs+=5*MINUTE;s.activeSince=now;s.status='active';return true}
function number(text){const str=String(text??'').trim().replace(/\s/g,'').replace(/,/g,'.');if(!/^[+-]?\d+(?:\.\d+)?$/.test(str))return NaN;return Number(str)}
function fraction(text){const p=String(text??'').replace(/\s/g,'').split('/');if(p.length!==2)return NaN;const d=number(p[1]);return d!==0?number(p[0])/d:NaN}
export function parseNumbers(text){const str=String(text??'').trim();if(!str||!/^[\d\s,;]+$/.test(str))return null;const a=str.split(/[\s,;]+/).filter(Boolean).map(Number);return new Set(a).size===a.length?a.sort((a,b)=>a-b):null}
export function parseOrders(text){const str=String(text??'').toUpperCase().replace(/[\s,;|\-]/g,'');if(!str||/[^A-E]/.test(str)||str.length%5)return null;const a=str.match(/.{5}/g);return a&&new Set(a).size===a.length?a.sort():null}
export function matches(field,value){if(field.kind==='number')return number(value)===field.expected;if(field.kind==='fraction')return Math.abs(fraction(value)-field.expected)<1e-10;if(field.kind==='list'){const a=parseNumbers(value);return !!a&&JSON.stringify(a)===JSON.stringify([...field.expected].sort((a,b)=>a-b))}if(field.kind==='orders'){const a=parseOrders(value);return !!a&&JSON.stringify(a)===JSON.stringify([...field.expected].sort())}return String(value??'').trim()===String(field.expected)}
export function gradeDeep(q,entry){const fields=q.fields.map(f=>({key:f.key,correct:matches(f,entry.inputs[f.key])}));return {fields,allCorrect:fields.every(f=>f.correct),reasonNeedsReview:true}}
export function hasAnswer(e){return Object.values(e.inputs).some(s=>s.trim())||!!e.work.trim()}
export function finishDeep(state,bank,reason='submitted',now=Date.now()){
 const s=state.session;if(!s||s.status==='finished')return false;
 if(s.status==='active')accrue(s,now);
 const end=reason==='timeout'?Math.min(now,s.deadline):now;
 for(const id of s.ids){const e=s.entries[id];e.submittedAt=e.submittedAt||end;e.grade=gradeDeep(bank.find(q=>q.n===id),e)}
 s.status='finished';s.finishedReason=reason;s.finishedAt=end;
 const snap=JSON.parse(JSON.stringify(s));const i=state.history.findIndex(a=>a.id===s.id);if(i<0)state.history.push(snap);else state.history[i]=snap;
 state.history=state.history.slice(-100);return true;
}
export function expireDeep(state,bank,now=Date.now()){const s=state.session;if(!s||s.status!=='active'||now<s.deadline)return false;if(s.mode==='exam')return finishDeep(state,bank,'timeout',now);accrue(s,now);s.status='expired';return true}
export function syncHistory(state){const s=state.session;if(!s||s.status!=='finished')return;const i=state.history.findIndex(a=>a.id===s.id);if(i>=0)state.history[i]=JSON.parse(JSON.stringify(s))}
export function revealDeep(state,id){const s=state.session;if(!s||s.status!=='finished'||!s.entries[id]?.submittedAt)return false;s.entries[id].solutionViewed=true;syncHistory(state);return true}
export function topicEvidence(state,id){const rows=state.history.filter(s=>s.entries[id]).map(s=>({s,e:s.entries[id]}));if(!rows.length)return {label:'Chưa có bài nộp',count:0,detail:'Chọn câu để tự thử.'};const {s,e}=rows.at(-1);let label=e.grade.allCorrect?'Đáp số khớp':'Còn đáp số cần thử lại';if(e.grade.allCorrect&&e.hints)label='Đáp số khớp với gợi ý';else if(e.grade.allCorrect&&e.previouslySeen)label='Đáp số khớp ở câu đã gặp';return {label,count:rows.length,detail:`${s.mode==='exam'?'Thi thử':'Luyện tập'} · ${e.hints} gợi ý · ${e.previouslySeen?'Câu đã gặp':'Lượt đầu trong bộ mẫu'}${s.extraMs?' · Có thêm giờ':''}${e.solutionViewed?' · Đã xem lời giải':''}${e.reasonReviewed?' · Em đã tự đối chiếu cách giải':''}`,spentMs:e.spentMs,fields:e.grade.fields}}
