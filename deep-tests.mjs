import test from 'node:test';
import assert from 'node:assert/strict';
import {deepQuestions as bank} from './dist/deep-data.js';
import * as c from './dist/deep-core.js';
const now=1000000;
test('bank has eight valid answer keys and three progressive hints each',()=>{
 assert.equal(bank.length,8);
 for(const q of bank){assert.equal(q.hints.length,3);assert.ok(q.q&&q.answer&&q.why);assert.ok(q.fields.length);for(const f of q.fields){const value=Array.isArray(f.expected)?f.expected.join(';'):f.kind==='fraction'?'3/8':String(f.expected);assert.ok(c.matches(f,value),`q${q.n}:${f.key}`)}}
});
test('timers use 12, 18 and 90 minutes and survive serialization',()=>{
 for(const [mode,q,minutes] of [['practice',1,12],['practice',8,18],['exam',1,90]]){const state=c.emptyDeep();c.startDeep(state,mode,q,now);const copy=JSON.parse(JSON.stringify(state));assert.ok(c.validDeep(copy));assert.equal(c.remaining(copy.session,now+60000),(minutes-1)*60000)}
});
test('exam timeout submits once with the saved answers and deadline timestamp',()=>{
 const state=c.emptyDeep(),s=c.startDeep(state,'exam',1,now);c.setDeepInput(s,1,'a','24',now);c.setDeepInput(s,1,'b','48',now);assert.ok(c.expireDeep(state,bank,s.deadline+60000));assert.equal(s.status,'finished');assert.equal(s.finishedAt,s.deadline);assert.equal(s.entries[1].grade.allCorrect,true);assert.equal(s.entries[2].grade.allCorrect,false);assert.equal(s.entries[1].solutionViewed,false);assert.equal(c.expireDeep(state,bank,s.deadline+120000),false);assert.equal(state.history.length,1);assert.ok(c.validDeep(state));
});
test('practice timeout locks input, reveals nothing and permits recorded five-minute extension',()=>{
 const state=c.emptyDeep(),s=c.startDeep(state,'practice',2,now);assert.equal(c.revealDeep(state,2),false);assert.ok(c.expireDeep(state,bank,s.deadline));assert.equal(s.status,'expired');assert.equal(state.history.length,0);assert.equal(c.setDeepInput(s,2,'d','60',s.deadline),false);assert.ok(c.extendPractice(s,s.deadline+1000));assert.equal(s.extraMs,300000);assert.equal(c.remaining(s,s.activeSince),300000);assert.equal(s.entries[2].solutionViewed,false);
});
test('hints are capped, denied in exams and denied after expiry',()=>{
 const a=c.emptyDeep(),s=c.startDeep(a,'practice',1,now);for(let i=0;i<3;i++)assert.ok(c.takeHint(s,1,now));assert.equal(c.takeHint(s,1,now),false);assert.equal(c.takeHint(s,1,s.deadline),false);const b=c.startDeep(c.emptyDeep(),'exam',1,now);assert.equal(c.takeHint(b,1,now),false);assert.equal(c.extendPractice(b,now),false);
});
test('exact complete sets accept order variations but reject duplicates and omissions',()=>{
 const q7=bank[6].fields.find(f=>f.kind==='list'),q8=bank[7].fields.find(f=>f.kind==='orders');for(const f of [q7,q8]){assert.ok(c.matches(f,[...f.expected].reverse().join(';')));assert.equal(c.matches(f,f.expected.slice(1).join(';')),false);assert.equal(c.matches(f,[...f.expected,f.expected[0]].join(';')),false)}assert.ok(c.matches(bank[1].fields.find(f=>f.kind==='fraction'),'6/16'));assert.equal(c.matches({kind:'number',expected:24},'24abc'),false);
});
test('time is attributed per opened question and capped at the deadline',()=>{
 const state=c.emptyDeep(),s=c.startDeep(state,'exam',1,now);c.selectDeep(s,1,now+60000);c.expireDeep(state,bank,s.deadline+500000);assert.equal(s.entries[1].spentMs,60000);assert.equal(s.entries[2].spentMs,89*60000);
});
test('history distinguishes assistance, repeated prompts and explicit solution viewing',()=>{
 const state=c.emptyDeep(),s=c.startDeep(state,'practice',1,now);c.setDeepInput(s,1,'a','24',now);c.setDeepInput(s,1,'b','48',now);c.takeHint(s,1,now);c.finishDeep(state,bank,'submitted',now+60000);assert.match(c.topicEvidence(state,1).label,/gợi ý/);assert.ok(c.revealDeep(state,1));assert.ok(state.history[0].entries[1].solutionViewed);const repeat=c.startDeep(state,'practice',1,now+120000);assert.ok(repeat.entries[1].previouslySeen);assert.throws(()=>c.startDeep(state,'exam',1,now+120001));
});
test('corrupt backup histories and invalid session shapes are rejected',()=>{
 const state=c.emptyDeep();c.startDeep(state,'practice',1,now);c.finishDeep(state,bank,'submitted',now+1000);assert.ok(c.validDeep(state));const damaged=structuredClone(state);delete damaged.history[0].entries[1].grade;assert.equal(c.validDeep(damaged),false);const wrongExam=structuredClone(state);wrongExam.session.mode='exam';assert.equal(c.validDeep(wrongExam),false);
});

test('answer-only submission is accepted without written reasoning',()=>{
 const state=c.emptyDeep(),s=c.startDeep(state,'practice',1,now);
 c.setDeepInput(s,1,'a','24',now);c.setDeepInput(s,1,'b','48',now);
 assert.equal(s.entries[1].work,'');assert.ok(c.finishDeep(state,bank,'submitted',now+1000));
 assert.equal(s.entries[1].grade.allCorrect,true);
});
