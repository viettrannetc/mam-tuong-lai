import {examScene,introScene,deepScenes} from '../dist/exam-reading.js';
// Run with node content/first_read_questions.mjs OUTPUT_DIR. The input file is
// deliberately independent of the scoring keys, review copy and hint panels.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import {promptParts,solutionText,questionAudio} from '../dist/question-reading.js';
import {questionPicture} from '../dist/question-pictures.js';
import {generateMathBankExam} from '../dist/math-exam-gen.js';
import {generateEnglishBankExam} from '../dist/english-exam-gen.js';
import {generateTopicQuickCheck,topicQuickCheckCount} from '../dist/topic-quick-checks.js';
import {course} from '../dist/course-data.js';
import {allGrades} from '../dist/all-grades-data.js';
import {englishCourse} from '../dist/english-data.js';
import {englishTests} from '../dist/english-tests.js';
import {installReasoning} from '../dist/reasoning.js';
import {installIntlExams} from '../dist/intl-exams.js';
import {installSchoolExams} from '../dist/school-exams-5to6.js';
import {installSchoolExams910} from '../dist/school-exams-9to10.js';
import {installG6TermExams} from '../dist/school-exams-g6-term.js';
import {installUniExams} from '../dist/school-exams-uni.js';
import {installOlympiaPacks} from '../dist/olympia-arena.js';
import {ADVENTURE_CHAPTERS,ADVENTURE_STAGES} from '../dist/adventure-engine.js';
import {questions} from '../dist/learning-data.js';
import {practice} from '../dist/year-data.js';
import {deepQuestions} from '../dist/deep-data.js';

const dir=process.argv[2];assert.ok(dir,'Supply a destination outside dist');mkdirSync(dir,{recursive:true});
const inputs=[], references=[], occurrences=[], unique=new Map(), keys=new Map(), totals={};
function put(pool,map,item){
  const s=JSON.stringify(item);
  if(!map.has(s)){map.set(s,pool.length);pool.push(item)}
  return map.get(s);
}
function add(bank,id,grade,body,ref,context=''){
  assert.ok(body?.trim() && grade>=1 && grade<=12,`${bank} ${id} ${grade}`);
  const idx=put(inputs,unique,{grade,body:body.trim().normalize('NFC'),...(context?{context:context.trim().normalize('NFC')}:{})});
  const answer=put(references,keys,ref);
  occurrences.push([bank,id,idx,answer]);totals[bank]=(totals[bank]||0)+1;
}
function visibleFigure(q){
  const alt=q.image&&!q.image.includes('assets/english-grades/')?q.imageAlt:'';
  const sketch=questionPicture(q);
  if(!sketch)return alt;
  const labels=Array.from(sketch.matchAll(/aria-label="([^"]+)"/gu),m=>m[1]);
  // The accessible description already gives both digit orders. Do not
  // append a second, unpunctuated copy of their individual labels.
  if(sketch.includes('data-sketch="insert-zero"')){
    assert.ok(labels.some(s=>s.includes('a, 0, b')),q.id);
    return [alt,...labels].filter(Boolean).join(' · ');
  }
  // Captions that teach a strategy stay with the reviewer. Keep only the givens.
  const text=sketch.replace(/<figcaption>.*?<\/figcaption>/gs,'').replace(/<[^>]*>/g,' ').replace(/\s+/gu,' ').trim();
  return [alt,...labels,text].filter(Boolean).join(' · ');
}
function record(bank,q,grade=q.grade??4,id=q.id){
  const {text}=promptParts(q);
  const pic=visibleFigure(q);
  const body=[q.passage,examScene(q,text),text,q.listeningOnly&&'Nghe: '+questionAudio(q),pic&&'Hình: '+pic,
    q.options?.length?'Các lựa chọn: '+q.options.join(' | '):'',q.labels?.length?'Ô trả lời: '+q.labels.join(' | '):''].filter(Boolean).join('\n');
  assert.ok(!q.listeningOnly||questionAudio(q),id);
  if(!q.listeningOnly && q.listen)assert.ok(!body.includes('\nNghe: '),id);
  const ref={answers:q.answers,solution:solutionText(q),rubric:q.rubric};
  add(bank,id,grade,body,ref);
}
const bank={...course.questions,...allGrades.questions,...englishCourse.questions};
for(const q of Object.values(englishTests).flat())bank[q.id]=q;
for(const install of [installReasoning,installIntlExams,installSchoolExams,installSchoolExams910,installG6TermExams,installUniExams,installOlympiaPacks])install(bank,{});
for(const q of Object.values(bank))record('bank',q);
for(const [unit,items] of Object.entries(questions))for(const [mode,list] of Object.entries(items)){
  for(const q of list)add('intro',unit+'/'+mode+'/'+q.id,4,[q.passage,introScene(q),q.prompt,q.options.join(' | ')].filter(Boolean).join('\n'),{answers:[q.options[q.answer]],solution:q.explanation});
}
for(const q of Object.values(practice))record('year',q,4);
for(const q of deepQuestions){
  if(q.image)assert.ok(q.imageAlt?.trim(),`Missing diagram description for deep question ${q.n}`);
  const body=[deepScenes[q.n],q.q,q.image&&'Hình: '+q.imageAlt].filter(Boolean).join('\n');
  add('deep',String(q.n),4,body,{solution:q.answer,rubric:q.rubric});
}
// The legacy mission lookup intentionally exposes only chapter 1 of each grade.
// Traverse the actual chapter list, retaining the order and the speaker shown on screen.
const chapters=Object.values(ADVENTURE_CHAPTERS).flat();
const visited=new Set(), taskKeys=new Set();
assert.deepEqual([...new Set(chapters.map(m=>m.grade))].sort((a,b)=>a-b),Array.from({length:12},(_,i)=>i+1));
assert.ok(chapters.length>=39 && new Set(chapters.map(m=>m.id)).size===chapters.length);
for(const m of chapters){
  assert.ok(m.intro && m.ending && m.stages.length,m.id);
  add('story',m.id+'/intro',m.grade,m.intro,{});
  // A reader can see the introduction and the preceding transition. Do not
  // append the answer to a mission, a future event or the expected input.
  let previous='';
  for(const stage of m.stages){
    assert.ok(!visited.has(stage.id) && stage.grade===m.grade && stage.chapter===m.chapter,stage.id);
    assert.ok(stage.speaker && stage.dialogue && stage.after && stage.tasks.length,stage.id);
    visited.add(stage.id);
    const speech=`${stage.speaker} nói “${stage.dialogue}”`;
    const lead=[m.intro,previous].filter(Boolean).join('\n');
    const dialogue=[stage.title,speech].join('\n');
    add('story',stage.id+'/dialogue',m.grade,dialogue,{},lead);
    stage.tasks.forEach((t,i)=>{
      const key=`${stage.id}/${i}`;
      assert.ok(!taskKeys.has(key)&&t.prompt,key);
      taskKeys.add(key);
      const labels=t.labels||t.items;
      const items=labels?.length ? (t.displayOrder||labels.map((_,j)=>j)).map(j=>labels[j]) : [];
      const fields=t.fields.map(f=>[f.label,f.choices?.map(v=>f.labels?.[v]??v).join(' / '),f.unit].filter(Boolean).join(' '));
      const visible=[stage.title,speech,t.prompt,items.length?'Các thẻ: '+items.join(' · '):'',fields.length?'Ô trả lời: '+fields.join(' | '):''];
      add('mission',key,m.grade,visible.filter(Boolean).join('\n'),{expected:t.expected,solution:stage.solution});
    });
    add('story',stage.id+'/after',m.grade,stage.after,{},dialogue);
    previous=stage.after;
  }
  add('story',m.id+'/ending',m.grade,m.ending,{},previous===m.ending?m.intro:previous);
}
assert.deepEqual([...visited].sort(),Object.keys(ADVENTURE_STAGES).sort());
assert.ok(visited.size>=175 && taskKeys.size>=209);
assert.equal(totals.mission,taskKeys.size);
assert.equal(totals.story,2*(chapters.length+visited.size));
const storyById=new Map(occurrences.filter(([kind])=>kind==='story').map(([,id,idx])=>[id,inputs[idx]]));
for(const m of chapters){
  assert.ok(!storyById.get(m.id+'/intro').context);
  m.stages.forEach((stage,i)=>{
    const item=storyById.get(stage.id+'/dialogue');
    assert.equal(item.context,i?m.intro+'\n'+m.stages[i-1].after:m.intro,stage.id);
    assert.equal(storyById.get(stage.id+'/after').context,item.body,stage.id);
  });
}
for(const [kind,id,idx] of occurrences)if(kind!=='story')assert.ok(!inputs[idx].context,id);
function paper(kind,key,collection,exam,g){
  assert.ok(exam.ids.length,key);
  for(const [i,id] of exam.ids.entries()){
    const q=collection[id];assert.ok(q,key);
    record(kind,q,g??q.grade??4,`${key}/${i}/${id}`);
  }
}
for(const units of [allGrades.units,course.units,englishCourse.units])for(const [id,u] of Object.entries(units)){
  for(let n=1;n<=topicQuickCheckCount(id);n++){
    const b={};paper('quick',id+'/'+n,b,generateTopicQuickCheck(id,n,b),u.grade??4);
  }
}
for(const [kind,generate,tiers] of [
  ['math',generateMathBankExam,['basic','advanced','challenge','breakthrough']],
  ['english',generateEnglishBankExam,['basic','advanced','challenge']]
])for(let g=1;g<=12;g++)for(const tier of tiers)for(let n=1;n<=500;n++){
  const b={};paper(kind,`${g}/${tier}/${n}`,b,generate(g,tier,n,b),g);
}
console.log(totals,'unique',inputs.length,'refs',references.length,'all',occurrences.length);
assert.ok(totals.bank>=8558 && totals.intro===40 && totals.year===16 && totals.deep===8);
assert.ok(totals.quick>=14700 && totals.math>=336000 && totals.english>=256500);
const storyIds=new Set(occurrences.filter(x=>x[0]==='story').map(x=>x[2]));
const rows=inputs.map((input,i)=>({...input,key:`q-${i}`,seq:0,part:storyIds.has(i)?'story':'question'}));
writeFileSync(join(dir,'questions.json'),JSON.stringify(rows));
for(const [name,data] of Object.entries({references,occurrences}))writeFileSync(join(dir,`${name}.json.gz`),gzipSync(JSON.stringify(data)));
