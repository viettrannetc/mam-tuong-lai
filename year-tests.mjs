import test from 'node:test';
import assert from 'node:assert/strict';
import {modules,practice} from './dist/year-data.js';
import {emptyYear,validYear,markAnswer,yearEvidence} from './dist/year-core.js';
test('annual data has ordered 22 modules, four tiers and complete keyed results',()=>{assert.equal(modules.length,22);assert.equal(new Set(modules.map(m=>m.id)).size,22);for(const k of 'CVNT')assert.equal(practice.filter(q=>q.id[0]===k).length,4);for(const q of practice){assert.equal(q.labels.length,q.answers.length);assert.equal(q.hints.length,3);assert.equal(markAnswer(q,q.answers.map(String)),true);assert.equal(markAnswer(q,q.answers.map(()=>'')),false)}});
test('challenge requires all distinct digit-reversal pairs but permits ordering of pairs',()=>{let q=practice.find(q=>q.id==='T2');assert.ok(markAnswer(q,['95','59','73','37','84','48']));assert.ok(!markAnswer(q,['73','37','73','37','95','59']));assert.ok(!markAnswer(q,['84','48']))});
test('reading and assisted practice never become independent mastery evidence',()=>{let s=emptyYear();s.read=true;s.attempts.push({q:'C1',at:1,correct:true,assisted:true,mode:'practice',values:['38','26']});assert.ok(validYear(s));assert.equal(yearEvidence(s).label,'Chưa đủ bằng chứng');assert.equal(yearEvidence(s).total,0)});
test('damaged persisted answers and deadlines are rejected',()=>{let s=emptyYear();s.draft={mode:'check',ids:['K1'],answers:[[]],hints:[0],deadline:123};assert.ok(validYear(s));s.draft.answers=[null];assert.ok(!validYear(s));s.draft.answers=[[]];s.draft.deadline=null;assert.ok(!validYear(s))});
