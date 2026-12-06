import test from 'node:test';
import assert from 'node:assert/strict';
import {allGrades} from './dist/all-grades-data.js';
import {course} from './dist/course-data.js';
import {answerCorrect,newState,makeDraft,submitDraft,validCourseState,unitEvidence} from './dist/course-core.js';
import {introWeeks,installReasoning,reviewMix,reasoningEvidence} from './dist/reasoning.js';
import {englishCourse} from './dist/english-data.js';
import {installIntlExams,examPacks,intlTarget} from './dist/intl-exams.js';
import {generateMathBankExam,hydrateMathBankId} from './dist/math-exam-gen.js';
import {generateEnglishBankExam,hydrateEnglishBankId} from './dist/english-exam-gen.js';
import {englishTests} from './dist/english-tests.js';
import fs from 'node:fs';
import {skillsByGrade} from './dist/reasoning-data.js';
const bank={...course.questions,...allGrades.questions};
const reasoningBank={...bank};
const reasoningMethods={...course.methods};
installReasoning(reasoningBank,reasoningMethods);
test('twelve grades retain grade4 and add lesson/practice/check/recall material, no empty topic stubs',()=>{
 const grades=[...Object.keys(allGrades.grades).map(Number),4].sort((a,b)=>a-b);assert.deepEqual(grades,Array.from({length:12},(_,i)=>i+1));
 for(const [g,meta] of Object.entries(allGrades.grades)){
  assert.ok(meta.units.length>=12);assert.equal(meta.reviews.length,4);
  for(const id of meta.units){const u=allGrades.units[id];assert.equal(u.grade,Number(g));assert.equal(u.lessons.length,3);assert.ok(u.lessons.every(l=>l.body&&l.example&&l.trap));assert.equal(u.practice.length,12);for(const tier of 'CVNT')assert.equal(u.practice.filter(x=>bank[x].tier===tier).length,3);assert.ok(u.image.endsWith('.svg'));assert.equal(u.checks.length,3);assert.equal(u.recalls.length,3)}
 }
 for(const q of Object.values(allGrades.questions)){assert.equal(q.answers.length,q.labels.length);assert.ok(q.solution);assert.ok(answerCorrect(q,q.answers),q.id);assert.ok(!answerCorrect(q,q.answers.map(()=>'')),q.id)}
});
test('progress is isolated by topic/grade and old grade4 records remain valid',()=>{
 let s=newState();s.read['M02-0']=1;s.draft=makeDraft('practice','M02-C1',['M02-C1'],0);s.draft.answers[0]=bank['M02-C1'].answers;submitDraft(s,bank);
 s.read['G05T01-0']=2;assert.ok(validCourseState(s,bank));assert.equal(unitEvidence(s,'M02').practice.length,1);assert.equal(unitEvidence(s,'G05T01').practice.length,0);assert.equal(unitEvidence(s,'G09T01').read,0);s.read['G99T99-0']=3;assert.ok(!validCourseState(s,bank));
});
test('regular reviews use only topics completed before each milestone',()=>{
 const mods=new Map(allGrades.modules.map(m=>[m.id,m]));for(const r of allGrades.reviews){for(const [tier,ids] of Object.entries(r.tests)){assert.equal(ids.length,6);for(const id of ids){assert.ok(mods.get(bank[id].unit).end<r.week,id);assert.equal(bank[id].grade,r.grade);if(tier==='basic')assert.ok(['C','V'].includes(bank[id].tier))}}}
});
test('only 5,9,12 have transition sets, school links are separated from original questions',()=>{
 assert.deepEqual(Object.keys(allGrades.transitions),['5','9','12']);for(const [g,t] of Object.entries(allGrades.transitions)){assert.ok(t.sources.length);for(const ids of Object.values(t.tests)){assert.equal(ids.length,12);assert.ok(ids.every(id=>bank[id].grade===Number(g)))}}
});
test('THPT rehearsal has complete 12/4/6 layout, 34 fields, and saves/reloads a 90 minute draft',()=>{
 const ids=allGrades.transitions['12'].thpt.ids;assert.equal(ids.length,22);assert.equal(ids.filter(id=>id.includes('-MC-')).length,12);assert.equal(ids.filter(id=>id.includes('-TF-')).length,4);assert.equal(ids.filter(id=>id.includes('-SA-')).length,6);assert.equal(ids.reduce((n,id)=>n+bank[id].answers.length,0),34);
 for(const id of ids.filter(id=>id.includes('-MC-'))){assert.equal(bank[id].options.length,4);assert.equal(new Set(bank[id].options).size,4);assert.ok(bank[id].options.includes(bank[id].answers[0]))}
 let s=newState(),now=1800000000000;s.draft=makeDraft('review','EXIT.12.thpt',ids,90,now);ids.forEach((id,i)=>s.draft.answers[i]=bank[id].answers);let copy=JSON.parse(JSON.stringify(s));assert.ok(validCourseState(copy,bank));submitDraft(copy,bank,now+91*60000);assert.equal(copy.attempts.length,22);assert.ok(copy.attempts.every(a=>a.correct&&a.expired));assert.ok(validCourseState(copy,bank));assert.equal(copy.attempts[0].elapsed,90*60000);
});

test('a task and its numeric variants retain one difficulty within each grade', () => {
 const seen = new Map();
 for (const q of Object.values(bank)) {
  const pattern = q.prompt.normalize('NFC').toLowerCase().replace(/\d+(?:[.,]\d+)?/g, '#').replace(/\s+/g, '');
  const key = (q.grade || 4) + '|' + pattern;
  if (seen.has(key)) assert.equal(q.tier, seen.get(key).tier, q.id + ' / ' + seen.get(key).id);
  seen.set(key, q);
 }
});

test('grade 4 and 5 Ams/Archimedes reasoning skills keep 4 tiers, mix into milestones, and report answer vs cases', () => {
 for (const grade of [4, 5]) {
  const skills = skillsByGrade[grade];
  assert.equal(skills.length, 7);
  assert.ok(introWeeks.length >= skills.length);
  for (let slot = 0; slot < skills.length; slot++) {
   const id = `LOG-${grade}-${slot}`;
   const items = skills[slot].items;
   assert.ok(items.length >= 5, id);
   assert.deepEqual(['C','V','N','T'], [0,1,2,3].map(i => reasoningBank[`${id}-${i}`].tier));
   for (let i = 0; i < items.length; i++) {
    const q = reasoningBank[`${id}-${i}`];
    assert.ok(answerCorrect(q, q.answers), q.id);
    assert.ok(!answerCorrect(q, ['']), q.id);
   }
  }
  const m2 = reviewMix(grade, 2);
  const m3 = reviewMix(grade, 3);
  assert.ok(m2.some(qid => reasoningBank[qid].reasoningKind === 'cases'), `grade ${grade} m2 cases`);
  assert.ok(m3.some(qid => reasoningBank[qid].reasoningKind === 'answer') && m3.some(qid => reasoningBank[qid].reasoningKind === 'cases'), `grade ${grade} m3 mix`);
 }
 const s = newState();
 const now = 1800000000000;
 s.draft = makeDraft('review', 'R4', ['LOG-4-5-4', 'LOG-4-6-4'], 10, now);
 s.draft.answers = [reasoningBank['LOG-4-5-4'].answers, reasoningBank['LOG-4-6-4'].answers];
 submitDraft(s, reasoningBank, now + 60000);
 const html = reasoningEvidence(4, s.attempts);
 assert.ok(html.includes('Tìm được đáp án'));
 assert.ok(html.includes('Đã xét đủ các cách'));
 assert.ok(html.includes('Đã tìm được đáp án ở câu mới (mốc ôn)'));
 assert.ok(html.includes('Đã xét đủ các cách ở câu mới (mốc ôn)'));
});

test('structured English 1-12 course has 72 topics, 3 Vietnamese lessons, 4 practice tiers, hidden-script listening, and grade-scoped tests', () => {
 const enBank = {...bank, ...englishCourse.questions};
 assert.equal(Object.keys(englishCourse.grades).length, 12);
 assert.equal(englishCourse.modules.length, 72);
 assert.equal(Object.keys(englishCourse.questions).length, 432);
 for (const [tier, qs] of Object.entries(englishTests)) {
  assert.equal(qs.length, 6, tier);
  for (const q of qs) {
   assert.ok(q.listen, q.id);
   if (q.image) assert.ok(fs.existsSync(new URL(q.image, new URL('./dist/', import.meta.url))), q.image);
  }
 }
 let listeningCount = 0;
 for (const u of Object.values(englishCourse.units)) {
  assert.equal(u.lessons.length, 3, u.id);
  assert.equal(u.practice.length, 4, u.id);
  assert.equal(u.reviewPool.length, 2, u.id);
  assert.ok(fs.existsSync(new URL(u.image, new URL('./dist/', import.meta.url))), u.image);
  assert.deepEqual(['C','V','N','T'], u.practice.map(id => enBank[id].tier));
  for (const id of [...u.practice, ...u.reviewPool]) {
   const q = enBank[id];
   assert.equal(q.subject, 'english', id);
   assert.ok(answerCorrect(q, [q.answers[0].split('|')[0]]), id);
   assert.ok(!answerCorrect(q, ['']), id);
   if (q.listeningOnly) {
    listeningCount++;
    assert.ok(q.listen && !q.prompt.toLowerCase().includes(q.listen.slice(0, 35).toLowerCase()), id);
   }
  }
 }
 assert.ok(listeningCount >= 150);
 const s = newState();
 s.read['EN03T01-0'] = Date.now();
 assert.ok(validCourseState(s, enBank));
 assert.ok(answerCorrect({answers: ["didn't go|did not go"]}, ['did not go']));
 assert.ok(answerCorrect({answers: ["didn't go|did not go"]}, ["didn't go"]));
});

test('VN specialized and international exam packs have strict grade bounds, valid keys, and hidden listening transcripts', () => {
 const intlBank = {...bank};
 const intlMethods = {...course.methods};
 installIntlExams(intlBank, intlMethods);
 assert.equal(examPacks.length, 10);
 // Grade 3 must NOT see VN6-ENG or VN10-ENG or IELTS/TOEIC
 const g3Spec = examPacks.filter(p => p.group === 'vn' && p.subject === 'english' && 3 >= p.minGrade && 3 <= p.maxGrade);
 assert.equal(g3Spec.length, 0);
 const g3Intl = examPacks.filter(p => p.group === 'intl' && p.subject === 'english' && 3 >= p.minGrade && 3 <= p.maxGrade);
 assert.deepEqual(g3Intl.map(p => p.id), ['CAMBRIDGE-MOVERS']);
 for (const pack of examPacks) {
  assert.ok(pack.minGrade >= 1 && pack.maxGrade <= 12 && pack.minGrade <= pack.maxGrade, pack.id);
  const t = intlTarget(pack.id);
  assert.ok(t && t.ids.length === 6 && t.minutes >= 15, pack.id);
  for (const id of t.ids) {
   const q = intlBank[id];
   assert.ok(q && q.solution, id);
   assert.ok(answerCorrect(q, q.answers.map(x => String(x).split('|')[0])), id);
   assert.ok(!answerCorrect(q, ['']), id);
   if (q.listeningOnly) assert.ok(q.listen && q.listen.length > q.prompt.length * 0.5, id);
   if (q.image) assert.ok(fs.existsSync(new URL(q.image, new URL('./dist/', import.meta.url))), q.image);
  }
 }
});

test('500-exam Math & English banks for Grades 4, 5, 6 generate reproducible, valid, hydrated exams', () => {
 const mBank = {...bank};
 const eBank = {...bank, ...englishCourse.questions};
 for (const grade of [4, 5, 6]) {
  for (const tier of ['basic', 'advanced', 'challenge', 'breakthrough']) {
   for (const no of [1, 25, 137, 500]) {
    const m = generateMathBankExam(grade, tier, no, mBank);
    assert.ok(m && m.ids.length >= 12 && m.minutes >= 40, `math ${grade}.${tier}.${no}`);
    for (const id of m.ids) {
     const q = mBank[id];
     assert.ok(!/NaN|undefined|Infinity/.test(q.prompt + q.answers[0] + q.solution), id);
     assert.ok(answerCorrect(q, q.answers.map(x => String(x).split('|')[0])), id);
     assert.ok(!answerCorrect(q, ['']), id);
    }
    if (tier !== 'breakthrough') {
     const e = generateEnglishBankExam(grade, tier, no, eBank);
     assert.ok(e && e.ids.length === 15 && e.minutes === 35, `eng ${grade}.${tier}.${no}`);
     for (const id of e.ids) {
      const q = eBank[id];
      assert.equal(q.subject, 'english', id);
      assert.ok(answerCorrect(q, [q.answers[0].split('|')[0]]), id);
      if (q.listeningOnly) assert.ok(q.listen && !q.prompt.toLowerCase().includes(q.listen.slice(0, 35).toLowerCase()), id);
     }
    }
   }
  }
 }
 // Hydration after simulated reload
 const freshBank = {...bank, ...englishCourse.questions};
 assert.ok(hydrateMathBankId('MX-6-challenge-321-1', freshBank));
 assert.ok(hydrateMathBankId('MX-5-breakthrough-250-1', freshBank));
 assert.ok(hydrateEnglishBankId('EX-6-advanced-412-1', freshBank));
 // Verify consecutive Grade 5 Advanced exams are genuinely shuffled/diverse and geometry has SVG diagrams
 const g5e1 = generateMathBankExam(5, 'advanced', 1, freshBank);
 const g5e2 = generateMathBankExam(5, 'advanced', 2, freshBank);
 const p1 = g5e1.ids.map(id => freshBank[id].prompt.slice(0, 20));
 const p2 = g5e2.ids.map(id => freshBank[id].prompt.slice(0, 20));
 assert.notDeepEqual(p1, p2);
 const hasGeoSvg = [...Array(20)].some((_, k) => {
  const ex = generateMathBankExam(5, 'advanced', k + 1, freshBank);
  return ex.ids.some(id => freshBank[id].image?.startsWith('data:image/svg+xml'));
 });
 assert.ok(hasGeoSvg);
 const s = newState();
 s.draft = makeDraft('review', 'EN_GEN.6.advanced.412', Array.from({length:15}, (_, i) => `EX-6-advanced-412-${i+1}`), 35);
 assert.ok(validCourseState(s, freshBank));
});
