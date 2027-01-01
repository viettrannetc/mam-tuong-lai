import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {allGrades} from './dist/all-grades-data.js';
import {course} from './dist/course-data.js';
import {ADVENTURE_STORAGE_KEY,ADVENTURE_CHAPTERS,ADVENTURE_STAGES,createAdventureSession,createInitialStageState,handleAdventureAction,evaluateAdventureStage,evaluateAdventureTask,renderAdventureSession,renderAdventureBanner,loadAdventureProgress,saveAdventureProgress} from './dist/adventure-engine.js';
const cases={...JSON.parse(readFileSync(new URL('./content/adventure-qa-cases.json',import.meta.url),'utf8')),...JSON.parse(readFileSync(new URL('./content/adventure-world-cases.json',import.meta.url),'utf8'))};
function storage(fn){
 const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage'),data=new Map();
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}});
 try{return fn(data);}finally{if(old)Object.defineProperty(globalThis,'localStorage',old);else delete globalThis.localStorage;}
}
function play(s,stage){
 for(const a of cases[stage.id]){
  const st=s.states[stage.id];
  if(a==='COUNT_LOG'){
   const log=st.values[st.part].log;
   assert.ok(handleAdventureAction(s,'set','green:'+log.filter(c=>c==='X').length));
   assert.ok(handleAdventureAction(s,'set','total:'+log.length));
  }else if(a==='CHECK'){
   const part=st.part;
   assert.ok(handleAdventureAction(s,'check'));
   assert.equal(s.feedback.ok,true,stage.id+' part '+part+': '+s.feedback.msg);
   if(part<stage.tasks.length-1)assert.ok(handleAdventureAction(s,'next-part'));
  }else assert.ok(handleAdventureAction(s,...a),stage.id+': '+JSON.stringify(a));
 }
}

test('adventure: each stage has its own dialogue and each step has a readable instruction',()=>{
 const seen=new Set();
 for(const stage of Object.values(ADVENTURE_STAGES)){
  const line=stage.dialogue.trim().replace(/\s+/g,' ');
  assert.ok(line && !seen.has(line),stage.id);
  seen.add(line);
  for(const task of stage.tasks){
   assert.ok(task.prompt.trim(),stage.id);
   assert.doesNotMatch(task.prompt,/undefined|NaN|Chỉnh lượng tổng/,stage.id);
  }
 }
 assert.equal(seen.size,175);
});

test('adventure: all twelve grades cover exactly 173 real topics, with 39 chapters and 175 working SVG stages',()=>{
 const ids=new Set();
 for(let g=1;g<=12;g++){
  const chapters=ADVENTURE_CHAPTERS[g];assert.equal(chapters.length,g===4?5:g===11?4:3);
  const topics=new Set();assert.ok(renderAdventureBanner(g).includes(chapters.reduce((n,m)=>n+m.stages.length,0)+' CHẶNG'));
  for(const m of chapters){
   assert.ok(m.stages.length>=3&&m.stages.length<=5);
   assert.ok(m.intro.length>50&&m.ending.length>20);
   const s=createAdventureSession(g,m.id);
   for(const [i,stage] of m.stages.entries()){
    assert.ok(!ids.has(stage.id));ids.add(stage.id);assert.ok(cases[stage.id]);
    for(const id of stage.topics){assert.ok((g===4?course.units:allGrades.units)[id]);if(g!==4)assert.equal(allGrades.units[id].grade,g);topics.add(id);}
    assert.ok(stage.after.length>20);
    s.stageIndex=i;
    for(let p=0;p<stage.tasks.length;p++){
     s.states[stage.id].part=p;
     const html=renderAdventureSession(g,s);
     assert.ok(html.includes('<svg')&&html.includes('Bước '+(p+1)));
     assert.ok(!html.includes('<header')&&!html.includes('NaN')&&!html.includes('undefined'));
     assert.ok(!/data-[a-z-]+-\d/.test(html));
    }
   }
  }
  assert.deepEqual([...topics].sort(),(g===4?Object.keys(course.units):[...allGrades.grades[g].units]).sort());
 }
 assert.equal(ids.size,175);
});

test('adventure: all 175 stages reject initial state, then complete 209 steps via legal actions',()=>storage(()=>{
 let parts=0;
 for(const chapters of Object.values(ADVENTURE_CHAPTERS))for(const m of chapters){
  const s=createAdventureSession(m.grade,m.id);
  for(const [i,stage] of m.stages.entries()){
   handleAdventureAction(s,'goto-stage',i);
   assert.equal(handleAdventureAction(s,'next-stage'),false);
   assert.equal(evaluateAdventureStage(stage.id,s.states[stage.id]).ok,false,stage.id+' initially fails');
   handleAdventureAction(s,'check');assert.equal(s.feedback.ok,false);
   play(s,stage);assert.equal(s.cleared[i],true,stage.id);parts+=stage.tasks.length;
   assert.ok(renderAdventureSession(m.grade,s).includes(stage.after));
  }
  assert.equal(s.cleared.filter(Boolean).length,m.stages.length);
  handleAdventureAction(s,'show-victory');
  assert.ok(renderAdventureSession(m.grade,s).includes('Cây Mầm đã nở hoa'));
  const restored=createAdventureSession(m.grade,m.id);
  assert.deepEqual(restored.states,s.states);assert.equal(restored.showVictory,true);
  assert.equal(loadAdventureProgress().chapterRecords[m.id].version,2);
 }
 assert.equal(parts,209);
}));

test('adventure: mathematical alternate solutions, strict time, numeric domains and invalid item IDs',()=>{
 const task=(id,p=0)=>ADVENTURE_STAGES[id].tasks[p];
 assert.equal(evaluateAdventureTask(task('g5-bridge'),{selected:[1,1]}).ok,false);
 assert.equal(evaluateAdventureTask(task('g5-pizza'),{selected:[2,3,4,5,6,7]}).ok,true);
 assert.equal(evaluateAdventureTask(task('g5-pizza'),{selected:[0,1,2,3,4,99]}).ok,false);
 for(const selected of [[0,1,2],[0,1,3]])assert.equal(evaluateAdventureTask(task('g5-gate',1),{selected}).ok,true);
 for(const selected of [[0,3],[1,2]])assert.equal(evaluateAdventureTask(task('g6-scale'),{selected}).ok,true);
 for(const [speed,minutes] of [[6,24],[8,18]]){
  const r=evaluateAdventureTask(task('g5-bike'),{speed,minutes});assert.equal(r.ok,false);assert.equal(r.mathCorrect,true);
 }
 for(const values of [{speed:12,minutes:15},{speed:9.6,minutes:15},{speed:12,minutes:NaN},{speed:12,minutes:'12'}])assert.equal(evaluateAdventureTask(task('g5-bike'),values).ok,false);
 assert.equal(evaluateAdventureTask(task('g5-bike'),{speed:12,minutes:12}).ok,true);
 for(const code of [405,450])assert.equal(evaluateAdventureTask(task('g6-vault'),{d1:4,d2:Math.floor(code/10)%10,d3:code%10}).ok,false);
 assert.equal(evaluateAdventureTask(task('g6-vault'),{d1:4,d2:9,d3:5}).ok,true);
 assert.equal(evaluateAdventureTask(task('g6-station-chance'),{green:0,total:0,log:[]}).ok,false);
 assert.equal(evaluateAdventureTask(task('g6-station-chance'),{green:2,total:3,log:['X','V','X']}).ok,true);
 assert.equal(evaluateAdventureTask(task('g6-station-chance'),{green:6,total:10,log:['X','V','X']}).ok,false);
 assert.equal(evaluateAdventureTask(task('g6-city-symmetry'),{selected:['2,1','1,2','2,-1','0,0']}).ok,false);
 assert.equal(evaluateAdventureTask(task('g6-station-powers',1),{nodes:['bracket','inner','power','brace','multiply']}).ok,false);
});

test('adventure: no skipped steps, completed-step editing, answer reveal before submission, or cross-grade chapter routes',()=>storage(()=>{
 const s=createAdventureSession(5),original=JSON.stringify(s.states);
 assert.equal(handleAdventureAction(s,'next-part'),false);
 assert.equal(handleAdventureAction(s,'show-victory'),false);
 assert.equal(handleAdventureAction(s,'set','__proto__:1'),false);
 assert.equal(handleAdventureAction(s,'select',999),false);
 assert.equal(JSON.stringify(s.states),original);
 for(let i=0;i<8;i++)handleAdventureAction(s,'hint');
 assert.equal(s.states['g5-pizza'].hints[0],2);
 assert.ok(!renderAdventureSession(5,s).includes('Lời giải cả chặng'));
 handleAdventureAction(s,'check');handleAdventureAction(s,'hint');
 assert.ok(renderAdventureSession(5,s).includes('Lời giải cả chặng'));
 play(s,ADVENTURE_CHAPTERS[5][0].stages[0]);
 assert.equal(handleAdventureAction(s,'set','parts:1'),false);
 assert.equal(createAdventureSession(5,'ADV-G6-CITY'),null);
 assert.ok(renderAdventureSession(5,null,'ADV-G6-CITY').includes('Không tìm thấy'));
}));

test('adventure: legacy awards and academic storage survive reload and replay; malformed storage is never overwritten',()=>storage(data=>{
 const legacy={completed:{'ADV-G5-RAIN':{at:123,stars:5}},muted:true};
 data.set(ADVENTURE_STORAGE_KEY,JSON.stringify(legacy));
 data.set('mam.grade4.course.v2','ACADEMIC_SENTINEL');
 const a=createAdventureSession(5);assert.ok(a.muted);assert.ok(a.cleared.every(x=>!x));
 handleAdventureAction(a,'select',2);
 const b=createAdventureSession(5);assert.deepEqual(b.states,a.states);
 handleAdventureAction(b,'replay-mission');assert.equal(b.states['g5-pizza'].values[0].selected.length,0);
 assert.deepEqual(loadAdventureProgress().completed,legacy.completed);
 assert.equal(data.get('mam.grade4.course.v2'),'ACADEMIC_SENTINEL');
 for(const raw of ['{broken','[]',JSON.stringify({completed:{},sessions:{bad:{}}})]){
  data.set(ADVENTURE_STORAGE_KEY,raw);
  assert.equal(loadAdventureProgress().storageBlocked,true);
  assert.equal(saveAdventureProgress({completed:{}}),false);
  const s=createAdventureSession(6);handleAdventureAction(s,'toggle-mute');
  assert.equal(data.get(ADVENTURE_STORAGE_KEY),raw);
  assert.ok(renderAdventureSession(6,s).includes('giữ nguyên bản cũ'));
 }
}));


test('adventure feedback points to a specific correction in the current attempt',()=>{
 const tasks=Object.values(ADVENTURE_STAGES).flatMap(s=>s.tasks);
 const feedback=(kind,v)=>evaluateAdventureTask(tasks.find(t=>t.kind===kind),v).msg;
 assert.match(feedback('bridge',{selected:[0,1]}),/thiếu 50 cm/);
 assert.match(feedback('bridge',{selected:[1,4]}),/thừa 20 cm/);
 assert.match(feedback('primes',{selected:[1]}),/một ước/);
 assert.match(feedback('primes',{selected:[2,9]}),/9 = 3 × 3/);
 assert.match(feedback('venn',{regions:[1,1,1,2,0],card:0}),/Bình/);
 assert.match(feedback('world-count',{selected:[2,4]}),/2 hạt/);
});
