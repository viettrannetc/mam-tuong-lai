import {englishTests} from './dist/english-tests.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {course} from './dist/course-data.js';
import {newState,validCourseState,answerCorrect,makeDraft,submitDraft,unitEvidence,chooseSet,weakUnits} from './dist/course-core.js';
const bank=course.questions;
test('all 22 units have three substantive lessons, illustrations, four tiers, independent and recall sets',()=>{
 assert.equal(Object.keys(course.units).length,22);assert.ok(Object.keys(bank).length>=900);
 for(const u of Object.values(course.units)){
  assert.equal(u.lessons.length,3);assert.ok(u.lessons.every(l=>l.body.trim()&&l.example.trim()&&l.trap.trim()));assert.ok(u.image.endsWith('.svg'));
  for(const tier of 'CVNT')assert.equal(u.practice.filter(id=>bank[id].tier===tier).length,3);
  assert.equal(u.checks.length,3);assert.ok(u.checks.every(x=>x.length===6));assert.ok(u.recalls.every(x=>x.length===3));
  assert.ok(u.methods.every(m=>course.methods[m]));
 }
 for(const q of Object.values(bank)){assert.ok(q.solution.trim());assert.equal(q.hints.length,3);assert.equal(q.labels.length,q.answers.length);assert.ok(answerCorrect(q,q.answers));assert.ok(!answerCorrect(q,q.answers.map(()=>'')))}
});
test('fraction answers allow equivalents, spaces and decimals without accepting division by zero or code',()=>{
 const q={answers:['3/4','song song']};assert.ok(answerCorrect(q,['6 / 8','Song song']));assert.ok(answerCorrect(q,['0,75','song song']));assert.ok(!answerCorrect(q,['3/0','song song']));assert.ok(!answerCorrect(q,['3/4;alert(1)','song song']));assert.ok(!answerCorrect({answers:['1']},['']));
});
test('study and assistance remain separate from independent evidence; corrupted drafts are rejected',()=>{
 let s=newState();s.read['M02-0']=Date.now();assert.equal(unitEvidence(s,'M02').level,0);s.draft=makeDraft('practice','M02-C1',['M02-C1'],0);s.draft.answers[0]=bank['M02-C1'].answers;s.draft.hints[0]=1;assert.ok(validCourseState(s,bank));submitDraft(s,bank);assert.equal(unitEvidence(s,'M02').level,1);assert.equal(s.attempts[0].assisted,true);s.draft=makeDraft('check','M02',course.units.M02.checks[0],20);s.draft.answers=[null];assert.ok(!validCourseState(s,bank));
});
test('assessment deadlines expire once, retain answers and mark repeated factual prompts as familiar',()=>{
 let s=newState(),now=1800000000000;s.draft=makeDraft('check','M12',course.units.M12.checks[0],20,now);s.draft.ids.forEach((id,i)=>s.draft.answers[i]=bank[id].answers);let copy=JSON.parse(JSON.stringify(s));assert.ok(validCourseState(copy,bank));submitDraft(copy,bank,now+30*60000);assert.equal(copy.attempts.length,6);assert.equal(copy.attempts[0].elapsed,20*60000);assert.ok(copy.attempts.every(x=>x.correct&&x.expired));assert.equal(submitDraft(copy,bank),false);
 copy.draft=makeDraft('check','M12',course.units.M12.checks[1],20,now+86400000);copy.draft.ids.forEach((id,i)=>copy.draft.answers[i]=bank[id].answers);submitDraft(copy,bank,now+86400000+1000);assert.ok(copy.attempts.slice(-6).some(x=>!x.fresh));assert.equal(chooseSet(course.units.M12,copy,'check'),course.units.M12.checks[2]);
});
test('remembering needs new independent questions and at least seven days; recall today does not award it',()=>{
 const run=(s,mode,ids,start)=>{s.draft=makeDraft(mode,'M06',ids,20,start);ids.forEach((id,i)=>s.draft.answers[i]=bank[id].answers);submitDraft(s,bank,start+1000)};
 const start=1800000000000,s=newState();run(s,'check',course.units.M06.checks[0],start);run(s,'recall',course.units.M06.recalls[0],start+10000);assert.notEqual(unitEvidence(s,'M06').level,3);run(s,'recall',course.units.M06.recalls[1],start+8*86400000);assert.equal(unitEvidence(s,'M06').level,3);
});
test('five cumulative reviews stay inside learned scope; targeted review has material for every unit',()=>{
 assert.equal(course.reviews.length,5);for(const r of course.reviews){for(const id of r.questions){assert.ok(r.units.includes(Number(bank[id].unit.slice(1))));assert.notEqual(bank[id].tier,'T')}}
 const adaptive=course.reviews.find(r=>r.id==='R4');assert.equal(Object.keys(adaptive.adaptive).length,22);assert.deepEqual(weakUnits(newState(),Object.keys(course.units)),['M01','M02']);
});

test('both subjects offer three actual test tiers with independent, valid answer keys',()=>{
 for(const r of course.reviews){for(const tier of ['basic','advanced','challenge']){assert.equal(r.tests[tier].length,6);assert.ok(r.tests[tier].every(id=>bank[id]));if(tier==='basic')assert.ok(r.tests[tier].every(id=>['C','V'].includes(bank[id].tier)));else assert.ok(r.tests[tier].every(id=>bank[id].tier===(tier==='advanced'?'N':'T')))}}
 const combined={...bank};for(const [tier,qs] of Object.entries(englishTests)){assert.equal(qs.length,6);for(const q of qs){combined[q.id]=q;assert.ok(q.options.includes(q.answers[0]));assert.equal(q.options.filter(x=>x===q.answers[0]).length,1);assert.ok(answerCorrect(q,q.answers))}}
 let s=newState();s.draft=makeDraft('review','EN1.basic',englishTests.basic.map(q=>q.id),15);assert.ok(validCourseState(s,combined));s.draft.ids.forEach((id,i)=>s.draft.answers[i]=combined[id].answers);submitDraft(s,combined);assert.ok(validCourseState(s,combined));assert.ok(s.attempts.every(x=>x.correct));
});


import {profileStorageKeys,buildFullBackup,parseFullBackup} from './dist/course-core.js';
test('multi-profile storage keys preserve legacy default keys and isolate new profiles',()=>{
 const def=profileStorageKeys('default'),p2=profileStorageKeys('p_bo');
 assert.equal(def.course,'mam.grade4.course.v2');
 assert.equal(def.grade,'mam.selectedGrade');
 assert.equal(def.notePrefix,'mam.skill.note.');
 assert.notEqual(p2.course,def.course);
 assert.notEqual(p2.notePrefix,def.notePrefix);
 assert.ok(p2.course.includes('p_bo'));
});
test('full backup exports and restores course state, skill notes and legacy v2 exports while rejecting corrupt files',()=>{
 const s=newState();s.read['M01-0']=Date.now();s.draft=makeDraft('practice','M01-C1',['M01-C1'],0);s.draft.answers[0]=bank['M01-C1'].answers;submitDraft(s,bank);
 const notes={'S01':'Em tự vẽ hình chữ nhật','S02':'Đã kiểm tra lại'};
 const pack=buildFullBackup({id:'p_na',name:'Bé Na'},s,notes,5,'curriculum');
 const restored=parseFullBackup(JSON.stringify(pack),bank);
 assert.equal(restored.ok,true);
 assert.equal(restored.course.attempts.length,1);
 assert.deepEqual(restored.skillNotes,notes);
 assert.equal(restored.selectedGrade,5);
 // Legacy v2 raw export compatibility
 const legacyRestored=parseFullBackup(JSON.stringify(s),bank);
 assert.equal(legacyRestored.ok,true);
 assert.equal(legacyRestored.course.attempts.length,1);
 assert.deepEqual(legacyRestored.skillNotes,{});
 // Corrupt inputs rejected
 assert.equal(parseFullBackup('{bad json',bank).ok,false);
 assert.equal(parseFullBackup(JSON.stringify({...pack,skillNotes:'bad'}),bank).ok,false);
 assert.equal(parseFullBackup(JSON.stringify({version:2,read:{},attempts:'broken'}),bank).ok,false);
});

import {makeFeedbackRecord,formatFeedbackForChat} from './dist/feedback.js';
test('feedback record captures context cleanly and formats chat snippet',()=>{
 const rec=makeFeedbackRecord({profile:'Bé Na',grade:5,route:'solve/G05T01-V1',tag:'Đề khó hiểu',message:'  Câu này hơi dài  ',viewport:'390x844'});
 assert.equal(rec.grade,5);
 assert.equal(rec.route,'solve/G05T01-V1');
 assert.equal(rec.message,'Câu này hơi dài');
 const text=formatFeedbackForChat(rec);
 assert.ok(text.includes('Lớp 5')&&text.includes('#solve/G05T01-V1')&&text.includes('Đề khó hiểu')&&text.includes('Câu này hơi dài'));
});
