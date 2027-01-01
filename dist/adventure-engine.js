import {ADVENTURE_CHAPTERS, ADVENTURE_MISSIONS, ADVENTURE_STAGES, getAdventureMission} from './adventure-content.js';
import {esc, advButton, renderAdventureScene} from './adventure-scenes.js';
export {ADVENTURE_CHAPTERS, ADVENTURE_MISSIONS, ADVENTURE_STAGES};
export const ADVENTURE_STORAGE_KEY = 'mam_adventure_pilot_v1';

const isObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const clone = v => JSON.parse(JSON.stringify(v));
const sameSet = (a,b) => a.length===b.length && a.every(v=>b.includes(v));
const validArray = a => Array.isArray(a) && new Set(a).size===a.length;
function initialTask(t) {
 const v={};
 for(const f of t.fields) v[f.key]=f.initial??(f.min<=0&&f.max>=0?0:f.min);
 if(t.selection) v.selected=[];
 if(t.kind==='decks') v.picked=null;
 if(t.kind==='elevator') {v.floor=-3;v.key=false;}
 if(t.kind==='venn'){v.regions=[0,0,0,0,0];v.card=0;}
 if(t.kind==='expression')v.nodes=[];
 if(t.kind==='segment')v.seen=[0];
 if(t.kind==='experiment')v.log=[];
 return v;
}
export function createInitialStageState(stageId) {
 const stage=ADVENTURE_STAGES[stageId];
 return stage?{part:0,values:stage.tasks.map(initialTask),solved:stage.tasks.map(()=>false),hints:stage.tasks.map(()=>0),tried:stage.tasks.map(()=>false)}:null;
}

function validTaskShape(t,v) {
 if(!isObject(v))return false;
 for(const f of t.fields){
  const val=v[f.key];
  if(!Number.isInteger(val)||val<f.min||val>f.max||(val-f.min)%(f.step||1)!==0||f.choices&&!f.choices.includes(val))return false;
 }
 if(t.selection && t.kind!=='expression'){
  if(!validArray(v.selected))return false;
  const allowed=t.kind==='symmetry'?Array.from({length:49},(_,i)=>`${i%7-3},${Math.floor(i/7)-3}`).filter(id=>!t.source.some(p=>p.join(',')===id)):
   t.kind==='lshape'?t.expected.selected:t.useValues?t.items:t.items?t.items.map((_,i)=>i):Array.from({length:t.total||0},(_,i)=>i);
  if(v.selected.some(id=>!allowed.includes(id)))return false;
 }
 if(t.kind==='decks' && v.picked!==null && ![0,1,2].includes(v.picked))return false;
 if(t.kind==='elevator'&&typeof v.key!=='boolean')return false;
 if(t.kind==='venn'&&(!Array.isArray(v.regions)||v.regions.length!==5||v.regions.some(r=>!Number.isInteger(r)||r<0||r>3)||!Number.isInteger(v.card)||v.card<0||v.card>4))return false;
 if(t.kind==='expression'){
  if(!validArray(v.nodes))return false;
  const available=new Set();
  for(const node of v.nodes){if(!canCompute(node,available))return false;available.add(node);}
 }
 if(t.kind==='segment'&&(!validArray(v.seen)||v.seen.some(n=>![0,1,2].includes(n))))return false;
 if(t.kind==='experiment'&&(!Array.isArray(v.log)||v.log.length>100||v.log.some(c=>!['X','V'].includes(c))))return false;
 return true;
}
function canCompute(node,done){
 return node==='power'||node==='inner'||node==='bracket'&&done.has('power')&&done.has('inner')||node==='brace'&&done.has('bracket')||node==='multiply'&&done.has('brace');
}
export function evaluateAdventureTask(t,v) {
 if(!validTaskShape(t,v))return {ok:false,msg:'Dữ kiện thao tác chưa hợp lệ. Em đặt lại bước này nhé.'};
 if(t.empirical){
  if(v.log.length===0)return {ok:false,msg:'Chưa có dữ liệu. Hãy rút ít nhất một lượt trước khi tính tỉ số.'};
  const green=v.log.filter(c=>c==='X').length;
  return v.green===green&&v.total===v.log.length?{ok:true,msg:`Đúng với nhật ký này: ${green}/${v.log.length} lượt xanh. Tỉ lệ đã quan sát không bảo đảm màu lượt tới.`}:{ok:false,msg:'Đếm tất cả các lượt để tìm mẫu số. Chỉ đếm các thẻ xanh để tìm tử số. Lượt nào rút thẻ vàng vẫn được tính vào tổng.'};
 }
 let ok=true;
 for(const [key,want] of Object.entries(t.expected)){
  if(key==='selected'){
   if(t.selection==='count')ok&&=v.selected.length===t.count;
   else if(t.selection==='sum')ok&&=(!t.count||v.selected.length===t.count)&&v.selected.reduce((s,i)=>s+t.items[i],0)===t.target;
   else if(t.selection==='order')ok&&=v.selected.length===want.length&&v.selected.every((x,i)=>x===want[i]);
   else ok&&=sameSet(v.selected,want);
  }else if(Array.isArray(want))ok&&=Array.isArray(v[key])&&(key==='regions'?want.every((x,i)=>v[key][i]===x):sameSet(v[key],want));
  else ok&&=v[key]===want;
 }
 if(ok)return {ok:true,msg:'Khớp rồi! Hình và các dữ kiện đã cùng đáp ứng yêu cầu.'};
 if(t.kind==='bike'){
  const minutes=144/v.speed;
  if(v.minutes===minutes)return {ok:false,mathCorrect:true,msg:'Em tính đúng thời gian. Từ 16 giờ 45 đến 17 giờ có 15 phút. Muốn đến sớm hơn, em cần đi trong chưa đầy 15 phút.'};
  return {ok:false,msg:'Lấy 2,4 km chia cho vận tốc để tìm thời gian tính bằng giờ. Nhân kết quả với 60 để đổi sang phút rồi so với thời gian em đã chọn.'};
 }
 if(t.selection==='sum'){
  const sum=v.selected.reduce((s,i)=>s+t.items[i],0);
  const diff=Math.abs(t.target-sum),unit=t.unit||'';
  const quantity=n=>unit==='phần tám kg'?`${n}/8 kg`:`${n.toLocaleString('vi-VN')} ${unit}`.trim();
  if(!diff)return {ok:false,msg:`Đã đủ ${quantity(sum)}. Em đang dùng ${v.selected.length} thanh gỗ. Hãy ghép lại bằng đúng ${t.count} thanh.`};
  return {ok:false,msg:`Em đã chọn ${quantity(sum)}, ${sum<t.target?'còn thiếu':'thừa'} ${quantity(diff)}. ${sum<t.target?'Thử thêm hoặc đổi sang phần lớn hơn.':'Thử bỏ bớt hoặc đổi sang phần nhỏ hơn.'}`};
 }
 if(t.kind==='primes'){
  const extra=v.selected.find(n=>!t.expected.selected.includes(n));
  if(extra===1)return {ok:false,msg:'Số 1 chỉ có một ước dương là chính nó. Một số nguyên tố phải có đúng hai ước dương.'};
  if(extra){
   const divisor=t.items.find(n=>n>1&&extra%n===0);
   return {ok:false,msg:`Xét thẻ ${extra}. Ta có ${extra} = ${divisor} × ${extra/divisor}. Ngoài 1 và chính nó, số này còn chia hết cho ${divisor}.`};
  }
  return {ok:false,msg:'Còn thiếu thẻ. Xem lại các số chưa chọn, bắt đầu từ 2. Số nào chỉ chia hết cho 1 và chính nó?'};
 }
 if(t.kind==='venn'){
  const i=t.expected.regions.findIndex((region,j)=>region!==v.regions[j]);
  return {ok:false,msg:`Tìm tên ${t.cards[i]} trong từng danh sách. Có tên ở cả hai đội thì đặt vào phần giao nhau. Không có ở đội nào thì đặt ngoài cả hai vòng.`};
 }
 if(t.selection==='count')return {ok:false,msg:t.kind==='world-count'?`Em đã nhặt ${v.selected.length} hạt. Nhìn trên cỏ xem còn hạt nào nhé.`:`Em đã chọn ${v.selected.length} trong ${t.total} lát. Mỗi phần tư chiếc bánh có mấy lát? Hãy lấy ba phần như vậy.`};
 const messages={
  triangle:'Từ C, nhìn thẳng xuống đường kẻ ngang qua A và B. Điểm H phải nằm ngay dưới C. Em có thể kéo H sang trái A.',
  symmetry:'Ảnh còn thiếu hoặc thừa ô. Đối chiếu từng ô gốc theo đúng kiểu gấp trục hoặc quay quanh tâm.',
  expression:'Vẫn còn nhóm chưa được tính. Kiểm tra các nhánh trong ngoặc trước.',
  segment:'Hãy xem đủ ba cách: đoạn, tia và đường thẳng. Đường thẳng kéo dài cả hai phía.',
  box:'Kiểm tra mức mở hộp và những mặt cần chọn. Mặt bên khác với đáy và nắp.',
  budget:'Đổi sang nghìn đồng rồi lấy 190 trừ 198. Quỹ ít hơn số đã chi nên em cần tìm một điểm bên trái số 0.',
 };
 if(messages[t.kind])return {ok:false,msg:messages[t.kind]};
 const field=t.fields.find(f=>Object.hasOwn(t.expected,f.key)&&t.expected[f.key]!==v[f.key]);
 if(field){
  const value=field.labels?.[v[field.key]]??v[field.key];
  return {ok:false,msg:`Xem lại ô “${field.label}”. Em đang chọn ${value}. Hãy so với hình hoặc mở gợi ý để thử lại.`};
 }
 return {ok:false,msg:'Em xem lại những phần đã chọn trên hình. Mở gợi ý để biết cần kiểm tra chỗ nào trước.'};
}
export function evaluateAdventureStage(stageId,st) {
 const stage=ADVENTURE_STAGES[stageId];
 if(!stage||!validStageShape(stage,st))return {ok:false,msg:'Bước chơi chưa hợp lệ. Hãy đặt lại chặng này.'};
 const result=evaluateAdventureTask(stage.tasks[st.part],st.values[st.part]);
 return {...result,stageComplete:result.ok&&stage.tasks.every((t,i)=>i===st.part||st.solved[i]&&evaluateAdventureTask(t,st.values[i]).ok)};
}
function validStageShape(stage,st) {
 if(!isObject(st)||!Number.isInteger(st.part)||st.part<0||st.part>=stage.tasks.length)return false;
 for(const key of ['values','solved','hints','tried'])if(!Array.isArray(st[key])||st[key].length!==stage.tasks.length)return false;
 return stage.tasks.every((t,i)=>validTaskShape(t,st.values[i])&&typeof st.solved[i]==='boolean'&&typeof st.tried[i]==='boolean'&&Number.isInteger(st.hints[i])&&st.hints[i]>=0&&st.hints[i]<=3&&(!st.solved[i]||evaluateAdventureTask(t,st.values[i]).ok));
}
function validSession(s,m) {
 return isObject(s)&&s.version===2&&s.grade===m.grade&&s.missionId===m.id&&Number.isInteger(s.stageIndex)&&s.stageIndex>=0&&s.stageIndex<m.stages.length&&isObject(s.states)&&m.stages.every(st=>validStageShape(st,s.states[st.id]))&&Array.isArray(s.cleared)&&s.cleared.length===m.stages.length&&s.cleared.every((c,i)=>typeof c==='boolean'&&(!c||s.states[m.stages[i].id].solved.every(Boolean)))&&typeof s.muted==='boolean'&&Number.isInteger(s.firstTryCount)&&s.firstTryCount>=0&&s.firstTryCount<=m.stages.length&&Number.isInteger(s.combo)&&s.combo>=0;
}
const emptyProgress=()=>({completed:{},chapterRecords:{},sessions:{},muted:false});
export function loadAdventureProgress() {
 try{
  if(typeof localStorage==='undefined')return emptyProgress();
  const raw=localStorage.getItem(ADVENTURE_STORAGE_KEY);
  if(!raw)return emptyProgress();
  const p=JSON.parse(raw);
  if(!isObject(p)||!isObject(p.completed)||p.chapterRecords!==undefined&&!isObject(p.chapterRecords)||p.sessions!==undefined&&!isObject(p.sessions))throw Error('shape');
  const result={...emptyProgress(),...p};
  for(const [id,s] of Object.entries(result.sessions)){
   const m=Object.values(ADVENTURE_CHAPTERS).flat().find(m=>m.id===id);
   if(!m||!validSession(s,m))throw Error('session');
  }
  return result;
 }catch{return {...emptyProgress(),storageBlocked:true};}
}
export function saveAdventureProgress(p) {
 if(p.storageBlocked||loadAdventureProgress().storageBlocked)return false;
 try{if(typeof localStorage!=='undefined')localStorage.setItem(ADVENTURE_STORAGE_KEY,JSON.stringify(p));return true;}catch{return false;}
}
export function rememberAdventureSession(s) {
 const m=getAdventureMission(s.grade,s.missionId);
 if(!m||!validSession(s,m))return false;
 const p=loadAdventureProgress();
 p.sessions[m.id]=clone(s);p.muted=s.muted;p.lastContext={grade:s.grade,missionId:m.id};
 return saveAdventureProgress(p);
}
export function createAdventureSession(grade,missionId) {
 const m=getAdventureMission(grade,missionId),p=loadAdventureProgress();
 if(!m)return null;
 if(p.sessions[m.id])return {...clone(p.sessions[m.id]),muted:Boolean(p.muted)};
 return {version:2,grade:Number(grade),missionId:m.id,stageIndex:0,states:Object.fromEntries(m.stages.map(s=>[s.id,createInitialStageState(s.id)])),cleared:m.stages.map(()=>false),combo:0,firstTryCount:0,feedback:null,showVictory:false,muted:Boolean(p.muted)};
}
export function handleAdventureAction(session,action,val) {
 const m=session&&getAdventureMission(session.grade,session.missionId);
 if(!m||!validSession(session,m))return false;
 const stage=m.stages[session.stageIndex],st=session.states[stage.id],t=stage.tasks[st.part],v=st.values[st.part];
 if(action==='toggle-mute')session.muted=!session.muted;
 else if(action==='replay-mission'){
  // A replay resets this mission only; historical completed records remain.
  Object.assign(session,{stageIndex:0,states:Object.fromEntries(m.stages.map(s=>[s.id,createInitialStageState(s.id)])),cleared:m.stages.map(()=>false),combo:0,firstTryCount:0,feedback:null,showVictory:false});
 }else if(action==='goto-stage'){
  const i=Number(val);if(!Number.isInteger(i)||i<0||i>=m.stages.length)return false;session.stageIndex=i;session.feedback=null;session.showVictory=false;
 }else if(action==='next-stage'){
  if(!session.cleared[session.stageIndex]||session.stageIndex>=m.stages.length-1)return false;
  session.stageIndex++;session.feedback=null;
 }else if(action==='show-victory'){
  if(!session.cleared.every(Boolean))return false;session.showVictory=true;
 }else if(action==='hint'){
  st.hints[st.part]=Math.min(st.tried[st.part]?3:2,st.hints[st.part]+1);
 }else if(action==='next-part'){
  if(!st.solved[st.part]||st.part>=stage.tasks.length-1)return false;
  st.part++;session.feedback=null;
 }else if(action==='check'){
  const result=evaluateAdventureStage(stage.id,st);session.feedback=result;st.tried[st.part]=true;
  if(result.ok){
   st.solved[st.part]=true;
   if(result.stageComplete&&!session.cleared[session.stageIndex]){
    session.cleared[session.stageIndex]=true;session.combo++;
    if(st.hints.every(h=>h===0)&&!st.hadWrong)session.firstTryCount++;
   }
   if(session.cleared.every(Boolean)){
    const p=loadAdventureProgress();
    p.chapterRecords[m.id]={version:2,at:Date.now(),firstTryCount:session.firstTryCount};
    saveAdventureProgress(p);
   }
  }else{st.hadWrong=true;session.combo=0;}
  playAdventureSfx(result.ok?'clear':'wrong',session.muted);
 }else{
  if(st.solved[st.part])return false;
  if(action==='reset-stage'){
   // Only reset the current unsolved step; completed steps are retained.
   st.values[st.part]=initialTask(t);session.feedback=null;
  }else if(action==='set'){
   const [key,raw]=String(val).split(':'),num=Number(raw),f=t.fields.find(f=>f.key===key);
   if(key==='picked'&&t.kind==='decks'&&[0,1,2].includes(num))v.picked=num;
   else{
    if(!f||!Number.isInteger(num)||num<f.min||num>f.max||(num-f.min)%(f.step||1)||f.choices&&!f.choices.includes(num))return false;
    v[key]=num;
    if(t.kind==='elevator'&&num===4)v.key=true;
    if(t.kind==='segment'&&!v.seen.includes(num))v.seen.push(num);
   }
  }else if(action==='select'){
   if(!t.selection||t.kind==='expression')return false;
   const id=t.kind==='symmetry'?String(val):Number(val),i=v.selected.indexOf(id);
   const next=clone(v);if(i>=0)next.selected.splice(i,1);else next.selected.push(id);
   if(!validTaskShape(t,next))return false;
   v.selected=next.selected;
  }else if(action==='clear-selection'&&t.selection)v.selected=[];
  else if(action==='tile-row'&&t.kind==='lshape'){
   const missing=t.expected.selected.filter(id=>!v.selected.includes(id));
   if(missing.length){const row=Math.floor(missing[0]/8);v.selected.push(...missing.filter(id=>Math.floor(id/8)===row));}
  }else if(action==='card'&&t.kind==='venn'){
   const card=Number(val);if(!Number.isInteger(card)||card<0||card>4)return false;v.card=card;
  }else if(action==='region'&&t.kind==='venn'){
   const region=Number(val);if(!Number.isInteger(region)||region<0||region>3)return false;v.regions[v.card]=region;
  }else if(action==='node'&&t.kind==='expression'){
   if(v.nodes.includes(String(val)))return false;
   if(!canCompute(String(val),new Set(v.nodes))){session.feedback={ok:false,msg:'Nhóm này còn phụ thuộc kết quả bên trong. Thử tính một nhánh đã đủ dữ kiện trước.'};rememberAdventureSession(session);return false;}
   v.nodes.push(String(val));
  }else if(action==='draw'&&t.kind==='experiment'){
   const count=val==10?10:1;
   for(let i=0;i<count&&v.log.length<100;i++){
    const bytes=new Uint32Array(1);globalThis.crypto.getRandomValues(bytes);
    v.log.push(bytes[0]%2?'X':'V');
   }
  }else return false;
  session.feedback=null;
 }
 rememberAdventureSession(session);
 return true;
}

function missionLink(m){return `#adventure/${m.grade}/${m.id}`;}
export function renderAdventureReturnLink(topicId){
 const p=loadAdventureProgress(),ctx=p.lastContext,m=ctx&&getAdventureMission(ctx.grade,ctx.missionId),s=m&&p.sessions[m.id];
 if(!s||!m.stages[s.stageIndex].topics.includes(topicId))return '';
 return `<p><a class="button secondary" href="${missionLink(m)}">← Trở lại Phiêu lưu · Chương ${m.chapter} · Chặng ${s.stageIndex+1}</a></p>`;
}
export function renderAdventureBanner(grade){
 const chapters=ADVENTURE_CHAPTERS[grade];if(!chapters)return '';
 const p=loadAdventureProgress(),done=chapters.filter(m=>p.chapterRecords[m.id]?.version===2).length;
 return `<article class="adv-entry-banner"><div><span class="adv-entry-pill">PHIÊU LƯU TOÁN ${grade} · ${chapters.length} CHƯƠNG · ${chapters.reduce((n,m)=>n+m.stages.length,0)} CHẶNG</span><h2>${esc(chapters[0].worldTitle||(grade===5?'Ngày hội gieo mầm':'Bản đồ thành phố Mầm'))}</h2><p>${chapters[0].heroLine}</p><a class="button adv-play-btn" href="#adventure/${grade}">Khám phá hành trình →</a><p>${done}/${chapters.length} chương đã hoàn thành · Thao tác trực tiếp trên hình</p></div>${renderMamPlantSvg(Math.round(done/chapters.length*5))}</article>`;
}
function chapterNav(grade,current){
 const p=loadAdventureProgress();
 return `<nav class="adv-chapter-nav" aria-label="Chọn chương">${ADVENTURE_CHAPTERS[grade].map(m=>`<a class="adv-chapter-link ${m.id===current?'is-active':''}" href="${missionLink(m)}" ${m.id===current?'aria-current="page"':''}><small>CHƯƠNG ${m.chapter}${p.chapterRecords[m.id]?.version===2?' · ✓':''}</small><strong>${m.title}</strong></a>`).join('')}</nav>`;
}
export function renderMapSvg(mission,cleared,activeIdx){
 const done=Array.isArray(cleared)?cleared:Array.from({length:mission.stages.length},(_,i)=>i<cleared);
 const xs=mission.stops.map((_,i)=>45+i*520/(mission.stops.length-1)),ys=mission.stops.map((_,i)=>i%2?45:70);
 return `<div class="adv-map-wrap"><svg viewBox="0 0 610 118" class="adv-map-svg" role="img" aria-label="Bản đồ chương ${mission.chapter}, chặng hiện tại ${activeIdx+1}"><path d="${xs.map((x,i)=>`${i?'L':'M'}${x} ${ys[i]}`).join(' ')}" fill="none" stroke="#b4d1c0" stroke-width="5" stroke-dasharray="8 5"/>${mission.stops.map((s,i)=>`<g><circle cx="${xs[i]}" cy="${ys[i]}" r="13" fill="${i===0||done[i-1]?'#247b58':i===activeIdx+1?'#bc6634':'#dcebe2'}"/><text x="${xs[i]}" y="${ys[i]+5}" text-anchor="middle" font-size="13" fill="${i===0||done[i-1]||i===activeIdx+1?'white':'#173d2f'}">${i===0?'⚑':done[i-1]?'✓':i}</text><text x="${xs[i]}" y="${ys[i]+31}" text-anchor="middle" font-size="12" fill="#173d2f">${esc(s)}</text></g>`).join('')}</svg></div>`;
}
export function renderAdventureSession(grade,session,missionId){
 const chapters=ADVENTURE_CHAPTERS[grade];
 if(!chapters)return '<p class="warning">Chọn một lớp từ 1 đến 12 để bắt đầu Phiêu lưu.</p><a href="#adventure/1">Mở lớp 1</a>';
 const m=getAdventureMission(grade,missionId||session?.missionId);
 if(!m||!session||!validSession(session,m))return `${chapterNav(grade)}<p class="warning">Không tìm thấy chương phù hợp với lớp này. Chọn một chương ở trên nhé.</p>`;
 const stage=m.stages[session.stageIndex],st=session.states[stage.id],t=stage.tasks[st.part],v=st.values[st.part];
 const count=session.cleared.filter(Boolean).length,allDone=session.cleared.every(Boolean),stepDone=st.solved[st.part];
 const p=loadAdventureProgress(),old=p.completed[m.id]&&!p.chapterRecords[m.id];
 const top=`<div class="adv-topbar"><a href="#grade/${grade}">← Lộ trình Toán ${grade}</a><details class="adv-grade-picker"><summary>Đổi lớp</summary><nav aria-label="Chọn lớp phiêu lưu">${Array.from({length:12},(_,i)=>`<a href="#adventure/${i+1}" ${grade===i+1?'aria-current="page"':''}>Lớp ${i+1}</a>`).join('')}</nav></details><button type="button" class="adv-mute-btn" data-adv-action="toggle-mute">${session.muted?'🔇 Tắt tiếng':'🔊 Âm thanh'}</button></div>${chapterNav(grade,m.id)}`;
 const warn=p.storageBlocked?'<p class="warning" role="status">Dữ liệu phiêu lưu đã lưu có phần không đọc được. Mầm giữ nguyên bản cũ; phiên chơi này chưa thể lưu tiến độ.</p>':'';
 if(allDone&&session.showVictory){
  const next=chapters[m.chapter];
  return `<div class="adv-shell adv-theme-${m.theme}">${top}${warn}<section class="adv-victory-card"><span class="adv-entry-pill">HOÀN THÀNH CHƯƠNG ${m.chapter}</span>${renderMamPlantSvg(5)}<h1>Cây Mầm đã nở hoa!</h1><p>${esc(m.ending)}</p><p>${count}/${m.stages.length} chặng hoàn thành. Huy hiệu hành trình không quy đổi thành điểm hoặc chứng nhận thành thạo.</p><div class="adv-btn-row">${next?`<a class="button" href="${missionLink(next)}">Sang Chương ${next.chapter} →</a>`:`<strong>${esc(m.rewardBadge)}</strong>`}${advButton('Chơi lại chương','replay-mission')}</div><div class="adv-recap-grid">${m.stages.map(s=>`<a class="adv-recap-item" data-adv-lesson href="#${s.lessonRef}">${esc(s.title)} · Học kỹ hơn →</a>`).join('')}</div></section></div>`;
 }
 return `<div class="adv-shell adv-theme-${m.theme}">${top}${warn}${old?'<p class="adv-legacy-note">Em vẫn giữ huy hiệu đã nhận ở bản thử nghiệm. Chương này có thêm bước mới để khám phá.</p>':''}<section class="adv-hud"><div class="adv-hud-text"><span class="adv-entry-pill">${m.badge}</span><h1>${m.title}</h1><p>${esc(m.heroLine)}</p><div class="adv-stage-tabs" aria-label="Các chặng">${m.stages.map((s,i)=>advButton(`${session.cleared[i]?'✓ ':''}Chặng ${i+1}`,'goto-stage',i,i===session.stageIndex)).join('')}</div></div>${renderMamPlantSvg(Math.round(count/m.stages.length*5))}</section>${renderMapSvg(m,session.cleared,session.stageIndex)}<aside class="adv-story-intro"><b>Chuyện đang xảy ra</b><p>${esc(m.intro)}</p></aside><section class="adv-stage-card"><div class="adv-dialogue-bar"><span class="adv-avatar">${stage.speaker==='An'?'🧒':['Nếp','Rêu'].includes(stage.speaker)?'🤖':'🧑'}</span><div><small class="adv-stage-kicker">Chặng ${session.stageIndex+1} · ${esc(stage.title)}</small><p class="adv-dialogue-text"><b>${stage.speaker}:</b> “${esc(stage.dialogue)}”</p></div></div><div class="adv-step-heading"><strong>Bước ${st.part+1}/${stage.tasks.length}</strong><p>${esc(t.prompt)}</p></div><div class="adv-interaction ${stepDone?'is-solved':''}" ${stepDone?'inert':''}>${renderAdventureScene(t,v)}</div><div class="adv-btn-row">${!stepDone?advButton('Kiểm tra bước này','check')+advButton('Đặt lại bước này','reset-stage'):st.part<stage.tasks.length-1?advButton('Sang bước tiếp theo →','next-part'):session.stageIndex<m.stages.length-1?advButton('Sang chặng tiếp theo →','next-stage'):''}${allDone?advButton('Nhận huy hiệu và xem cây nở hoa','show-victory'):''}</div>${session.feedback?`<div class="adv-feedback ${session.feedback.ok?'is-ok':'is-try'}" role="status" aria-live="polite"><p>${esc(session.feedback.msg)}</p></div>`:stepDone?'<p class="adv-feedback is-ok" role="status">✓ Bước này đã hoàn thành và được lưu.</p>':''}${session.cleared[session.stageIndex]?`<aside class="adv-story-after"><b>Chuyện tiếp theo…</b><p>${esc(stage.after)}</p></aside>`:''}<div class="adv-help">${advButton(st.hints[st.part]===0?'Gợi ý quan sát':st.hints[st.part]===1?'Gợi ý cách tính':'Mở lời giải đối chiếu','hint')}${st.hints[st.part]>0?`<p>${esc(stage.hints[0])}</p>`:''}${st.hints[st.part]>1?`<p>${esc(stage.hints[1])}</p>`:''}${st.hints[st.part]>2?`<div class="adv-solution"><b>Lời giải cả chặng</b><p>${esc(stage.solution)}</p></div>`:''}${st.hints[st.part]===2&&!st.tried[st.part]?'<small>Thử nộp bước này trước khi mở lời giải.</small>':''}</div><div class="adv-btn-row">${stage.lessonLinks.map(({id,label})=>`<a data-adv-lesson href="#topic/${id}/theory">Học kỹ hơn · ${esc(label)} →</a>`).join('')}</div></section></div>`;
}

let audioCtx = null;
export function playAdventureSfx(kind, muted = false) {
 if (muted || typeof window === 'undefined') return;
 const Ctx = window.AudioContext || window.webkitAudioContext;
 if (!Ctx) return;
 try {
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const now = audioCtx.currentTime;
  const playTone = (freq, start, dur, type = 'sine', vol = 0.08) => {
   const osc = audioCtx.createOscillator();
   const gain = audioCtx.createGain();
   osc.type = type;
   osc.frequency.setValueAtTime(freq, now + start);
   gain.gain.setValueAtTime(vol, now + start);
   gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
   osc.connect(gain);
   gain.connect(audioCtx.destination);
   osc.start(now + start);
   osc.stop(now + start + dur);
  };
  if (kind === 'tap') playTone(520, 0, 0.07, 'triangle', 0.05);
  else if (kind === 'key') { playTone(660, 0, 0.1, 'triangle', 0.08); playTone(880, 0.08, 0.16, 'sine', 0.08); }
  else if (kind === 'wrong') { playTone(240, 0, 0.12, 'sawtooth', 0.04); playTone(190, 0.1, 0.16, 'sawtooth', 0.04); }
  else if (kind === 'clear') { playTone(523.25, 0, 0.11, 'triangle', 0.08); playTone(659.25, 0.09, 0.11, 'triangle', 0.08); playTone(783.99, 0.18, 0.22, 'sine', 0.09); }
  else if (kind === 'win') { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.1, 0.28, 'triangle', 0.09)); }
 } catch {}
}

export function renderMamPlantSvg(clearedCount) {
 const n = Math.max(0, Math.min(5, Number(clearedCount) || 0));
 const labels = ['Hạt giống', 'Nảy mầm', 'Ra 2 lá', 'Vươn cao', 'Kết nụ', 'Nở hoa vàng!'];
 return `<div class="adv-plant-card" aria-label="Cây Mầm phát triển bậc ${n}/5">
  <svg viewBox="0 0 110 118" class="adv-plant-svg" role="img" aria-hidden="true">
   <defs>
    <linearGradient id="potGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d97b48"/><stop offset="100%" stop-color="#a85327"/></linearGradient>
    <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5cc86f"/><stop offset="100%" stop-color="#22854d"/></linearGradient>
   </defs>
   <ellipse cx="55" cy="108" rx="34" ry="6" fill="rgba(22,60,50,0.12)"/>
   <path d="M30 78 L80 78 L73 106 L37 106 Z" fill="url(#potGrad)"/>
   <rect x="26" y="72" width="58" height="9" rx="4" fill="#e58d58"/>
   <ellipse cx="55" cy="74" rx="22" ry="4" fill="#5e3c23"/>
   ${n === 0 ? '<ellipse cx="55" cy="70" rx="7" ry="4.5" fill="#9c6f3b"/>' : ''}
   ${n >= 1 ? `<path d="M55 73 Q55 ${73 - n * 9} 55 ${71 - n * 10}" stroke="#2f8f53" stroke-width="4.5" stroke-linecap="round" fill="none"/>` : ''}
   ${n >= 1 ? `<path d="M55 62 C44 58 38 50 42 46 C47 44 53 52 55 60 Z" fill="url(#leafGrad)"/>` : ''}
   ${n >= 2 ? `<path d="M55 58 C66 54 73 45 68 41 C63 39 57 48 55 56 Z" fill="url(#leafGrad)"/>` : ''}
   ${n >= 3 ? `<path d="M55 46 C42 40 36 31 41 27 C47 26 53 35 55 44 Z" fill="url(#leafGrad)"/><path d="M55 44 C68 38 74 29 69 25 C63 24 57 33 55 42 Z" fill="url(#leafGrad)"/>` : ''}
   ${n === 4 ? `<circle cx="55" cy="24" r="8" fill="#f7c948" stroke="#e09a14" stroke-width="2"/>` : ''}
   ${n >= 5 ? `<g class="adv-bloom">
     <circle cx="55" cy="12" r="7" fill="#ffd84d"/><circle cx="65" cy="19" r="7" fill="#ffd84d"/><circle cx="61" cy="30" r="7" fill="#ffd84d"/><circle cx="49" cy="30" r="7" fill="#ffd84d"/><circle cx="45" cy="19" r="7" fill="#ffd84d"/>
     <circle cx="55" cy="22" r="7" fill="#e67e22"/>
     <text x="16" y="22" font-size="12">✨</text><text x="82" y="26" font-size="12">✨</text>
   </g>` : ''}
  </svg>
  <div class="adv-plant-meta"><small>CÂY MẦM · ${n}/5</small><strong>${labels[n]}</strong></div>
 </div>`;
}
