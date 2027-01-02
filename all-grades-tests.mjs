import test from 'node:test';
import {questionPicture,lessonPicture} from './dist/question-pictures.js';
import assert from 'node:assert/strict';
import {questionAudio,checkSubmission,reviewFields,solutionText,answerInstruction,answerPlaceholder,essayMethod,paperBreakdown,promptParts} from './dist/question-reading.js';
import {allGrades} from './dist/all-grades-data.js';
import {course} from './dist/course-data.js';
import {answerCorrect,newState,makeDraft,submitDraft,validCourseState,unitEvidence} from './dist/course-core.js';
import {introWeeks,installReasoning,reviewMix,reasoningEvidence,REASONING_RICH_ALL} from './dist/reasoning.js';
import {englishCourse} from './dist/english-data.js';
import {installIntlExams,examPacks,intlTarget} from './dist/intl-exams.js';
import {generateMathBankExam,hydrateMathBankId} from './dist/math-exam-gen.js';
import {generateEnglishBankExam,hydrateEnglishBankId} from './dist/english-exam-gen.js';
import {generateTopicQuickCheck,hydrateTopicQuickCheckId,topicQuickCheckCount} from './dist/topic-quick-checks.js';
import {EXAM_COUNTRIES_56,OFFICIAL_SCHOOLS_56,OFFICIAL_PAPERS_56,installSchoolExams,schoolExamTarget,paperForSchoolYear,hydrateLegacySchoolExamId} from './dist/school-exams-5to6.js';
import {EXAM_COUNTRIES_910,OFFICIAL_SCHOOLS_910,OFFICIAL_PAPERS_910,installSchoolExams910,schoolExam910Target,paperForSchool910Year} from './dist/school-exams-9to10.js';
import {G6_TERM_PERIODS,G6_TERM_SCHOOLS,G6_TERM_PAPERS,installG6TermExams,g6TermTarget,g6TermPapersFor} from './dist/school-exams-g6-term.js';
import {UNI_TRACKS_12,OFFICIAL_PAPERS_UNI,installUniExams,uniExamTarget,paperForUniTrackYear} from './dist/school-exams-uni.js';
import {OLYMPIA_CURRICULUM_UPGRADES,OLYMPIA_PACKS,installOlympiaPacks,olympiaTarget} from './dist/olympia-arena.js';
import {REASONING_RICH_G56} from './dist/reasoning-rich-g56.js';
import {OVERVIEWS_G14} from './dist/overviews-g14.js';
import {OVERVIEWS_G79} from './dist/overviews-g79.js';
import {OVERVIEWS_G1012} from './dist/overviews-g1012.js';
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

test('grades 5 and 6 have structured self-study theory and 100% valid lesson references across all question banks', () => {
 const validRoute = (route) => {
  const mLearn = route.match(/^learn\/([^/]+)\/(\d+)$/);
  if (mLearn) return !!allGrades.units[mLearn[1]]?.lessons?.[Number(mLearn[2])];
  const mEn = route.match(/^english-lesson\/([^/]+)\/(\d+)$/);
  if (mEn) return !!englishCourse.units[mEn[1]]?.lessons?.[Number(mEn[2])];
  const mReason = route.match(/^reasoning\/(\d+)\/(\d+)$/);
  if (mReason) return !!skillsByGrade[Number(mReason[1])]?.[Number(mReason[2])];
  return false;
 };
 // 1. Rich structured theory for all Grade 5 & 6 Math (28 topics × 3) and English (12 topics × 3)
 for (const g of [5, 6]) {
  for (const uid of allGrades.grades[String(g)].units) {
   for (const [idx, l] of allGrades.units[uid].lessons.entries()) {
    assert.ok(l.body.includes('Hiểu trực quan:') && l.body.includes('Vận dụng:'), `${uid}/${idx} missing intuitive structure`);
    assert.ok(l.trap.includes('Sai:') && l.trap.includes('Đúng:'), `${uid}/${idx} missing Sai/Đúng contrast`);
   }
  }
  for (const uid of englishCourse.grades[String(g)].units) {
   for (const [idx, l] of englishCourse.units[uid].lessons.entries()) {
    assert.ok(l.body.includes('Vận dụng:') && l.body.length >= 200, `${uid}/${idx} English theory too brief`);
    assert.ok(l.trap.includes('Sai:') && l.trap.includes('Đúng:'), `${uid}/${idx} missing Sai/Đúng contrast`);
    assert.ok(l.listen && l.listen.length > 10, `${uid}/${idx} missing listen sample`);
   }
  }
 }
 // 2. Every Grade 5 & 6 Math question (practice, check, recall, review, exit5, workshop) has valid refs
 for (const q of Object.values(allGrades.questions)) {
  if (q.grade !== 5 && q.grade !== 6) continue;
  assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, `Missing refs on ${q.id}`);
  for (const r of q.refs) assert.ok(validRoute(r.route), `Invalid ref ${r.route} on ${q.id}`);
 }
 // 3. Every Grade 5 & 6 English course question has valid refs
 for (const q of Object.values(englishCourse.questions)) {
  if (q.grade !== 5 && q.grade !== 6) continue;
  assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, `Missing refs on ${q.id}`);
  for (const r of q.refs) assert.ok(validRoute(r.route), `Invalid ref ${r.route} on ${q.id}`);
 }
 // 4. Grade 5 & 6 Reasoning questions have valid refs
 for (const g of [5, 6]) {
  for (let slot = 0; slot < skillsByGrade[g].length; slot++) {
   for (let i = 0; i < skillsByGrade[g][slot].items.length; i++) {
    const q = reasoningBank[`LOG-${g}-${slot}-${i}`];
    assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, `Missing refs on ${q.id}`);
    for (const r of q.refs) assert.ok(validRoute(r.route), `Invalid ref ${r.route} on ${q.id}`);
   }
  }
 }
 // 5. Grade 5 & 6 Math/English 500-exam banks and VN6/CAM/AEIS packs have valid refs
 const testBank = {...bank, ...englishCourse.questions};
 installIntlExams(testBank, {...course.methods});
 for (const packId of ['VN6-MATH', 'VN6-ENG', 'CAMBRIDGE-EN', 'AEIS-SG']) {
  for (const id of intlTarget(packId).ids) {
   const q = testBank[id];
   assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, `Missing refs on ${id}`);
   for (const r of q.refs) assert.ok(validRoute(r.route), `Invalid ref ${r.route} on ${id}`);
  }
 }
 for (const g of [5, 6]) {
  for (const tier of ['basic', 'advanced', 'challenge', 'breakthrough']) {
   const ex = generateMathBankExam(g, tier, 7, testBank);
   for (const id of ex.ids) {
    const q = testBank[id];
    assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, `Missing refs on ${id}`);
    for (const r of q.refs) assert.ok(validRoute(r.route), `Invalid ref ${r.route} on ${id}`);
   }
  }
  for (const tier of ['basic', 'advanced', 'challenge']) {
   const ex = generateEnglishBankExam(g, tier, 7, testBank);
   for (const id of ex.ids) {
    const q = testBank[id];
    if (q.refs?.length) {
     for (const r of q.refs) assert.ok(validRoute(r.route), `Invalid ref ${r.route} on ${id}`);
    }
   }
  }
 }
});

test('all 40 Grade 5 & 6 Math and English topics have custom SVGs, full overviews with 10 life prompts, and 10 valid quick-check papers', () => {
 const mathIds = [...allGrades.grades[5].units, ...allGrades.grades[6].units];
 const enIds = [...englishCourse.grades['5'].units, ...englishCourse.grades['6'].units];
 assert.equal(mathIds.length, 28);
 assert.equal(enIds.length, 12);

 for (const uid of mathIds) {
  const u = allGrades.units[uid];
  assert.equal(u.overview?.pilotLayout, true, uid);
  assert.ok(u.overview.coreIdea.length > 40, uid);
  assert.ok(u.overview.imageWhy.length > 40, uid);
  assert.ok(u.overview.applications.math.length >= 3, uid);
  assert.ok(u.overview.applications.realWorld.length >= 3, uid);
  assert.ok(u.overview.takeaways.length >= 3, uid);
  assert.equal(u.overview.lifeQuestions.length, 10, uid);
  assert.equal(u.overview.lifeQuestions.filter(x => x.place === 'home').length, 4, uid);
  assert.equal(u.overview.lifeQuestions.filter(x => x.place === 'road').length, 3, uid);
  assert.equal(u.overview.lifeQuestions.filter(x => x.place === 'school').length, 3, uid);
  const svg = fs.readFileSync(new URL(`./dist/assets/math-grades/${uid}.svg`, import.meta.url), 'utf8');
  assert.ok(svg.includes('viewBox="0 0 800 470"'), uid);
  assert.ok(!svg.includes('y = x²') && !svg.includes('parabol'), uid);

  assert.equal(topicQuickCheckCount(uid), 10, uid);
  const qcBank = {...bank};
  for (let no = 1; no <= 10; no++) {
   const ex = generateTopicQuickCheck(uid, no, qcBank);
   assert.equal(ex.ids.length, 6, `${uid}#${no}`);
   assert.equal(ex.minutes, 15, `${uid}#${no}`);
   for (const id of ex.ids) {
    const q = qcBank[id];
    assert.ok(q, id);
    assert.equal(q.unit, uid, id);
    assert.ok(answerCorrect(q, q.answers), id);
    assert.ok(!answerCorrect(q, ['']), id);
    assert.ok(q.solution && q.solution.length > 15, id);
    assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, id);
    for (const r of q.refs) assert.match(r.route, /^learn\/G0[56]T\d{2}\/[012]$/, `${id}:${r.route}`);
   }
  }
 }

 for (const uid of enIds) {
  const u = englishCourse.units[uid];
  assert.equal(u.overview?.pilotLayout, true, uid);
  assert.ok(u.overview.coreIdea.length > 40, uid);
  assert.ok(u.overview.imageWhy.length > 40, uid);
  assert.ok(u.overview.applications.math.length >= 3, uid);
  assert.ok(u.overview.applications.realWorld.length >= 3, uid);
  assert.ok(u.overview.takeaways.length >= 3, uid);
  assert.ok(u.overview.methods.length >= 2, uid);
  assert.equal(u.overview.lifeQuestions.length, 10, uid);
  assert.equal(u.overview.lifeQuestions.filter(x => x.place === 'home').length, 4, uid);
  assert.equal(u.overview.lifeQuestions.filter(x => x.place === 'road').length, 3, uid);
  assert.equal(u.overview.lifeQuestions.filter(x => x.place === 'school').length, 3, uid);
  const svg = fs.readFileSync(new URL(`./dist/assets/english-grades/${uid}.svg`, import.meta.url), 'utf8');
  assert.ok(svg.includes('viewBox="0 0 800 470"'), uid);
  assert.ok(!svg.includes('>Listen</text><text') && !svg.includes('>Step 1</text>'), uid);

  assert.equal(topicQuickCheckCount(uid), 10, uid);
  const qcBank = {...bank, ...englishCourse.questions};
  for (let no = 1; no <= 10; no++) {
   const ex = generateTopicQuickCheck(uid, no, qcBank);
   assert.equal(ex.ids.length, 6, `${uid}#${no}`);
   assert.equal(ex.minutes, 12, `${uid}#${no}`);
   for (const id of ex.ids) {
    const q = qcBank[id];
    assert.ok(q, id);
    assert.equal(q.unit, uid, id);
    assert.equal(q.subject, 'english', id);
    assert.ok(answerCorrect(q, [q.answers[0].split('|')[0]]), id);
    assert.ok(!answerCorrect(q, ['']), id);
    assert.ok(q.solution && q.solution.length > 15, id);
    assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, id);
    for (const r of q.refs) assert.match(r.route, /^(?:english-lesson\/EN0[56]T0[1-6]|learn\/G0[56]T\d{2})\/[012]$/, `${id}:${r.route}`);
   }
  }
 }

 // Verify hydration & persistence across reload for both Math and English quick checks
 for (const [uid, setNo] of [['G06T02', 4], ['G05T12', 7], ['EN05T01', 3], ['EN06T05', 8]]) {
  const freshBank = {...bank, ...englishCourse.questions};
  const s = newState();
  const ex = generateTopicQuickCheck(uid, setNo, freshBank);
  s.draft = makeDraft('check', `QUICK.${uid}.${setNo}`, ex.ids, ex.minutes, 1800000000000);
  ex.ids.forEach((id, i) => { s.draft.answers[i] = [freshBank[id].answers[0].split('|')[0]]; });
  submitDraft(s, freshBank, 1800000060000);
  const reloadedBank = {...bank, ...englishCourse.questions};
  s.attempts.forEach(a => assert.ok(hydrateTopicQuickCheckId(a.q, reloadedBank), a.q));
  assert.ok(validCourseState(s, reloadedBank), uid);
 }
});

test('Grade 5->6 Official Past Papers Archive (Country -> School -> Year) has 5 countries, 12 schools, 48 official papers (>= 6q each), and 367 verified official questions', () => {
 assert.equal(EXAM_COUNTRIES_56.length, 5);
 assert.equal(OFFICIAL_SCHOOLS_56.length, 12);
 assert.equal(OFFICIAL_PAPERS_56.length, 48);
 // Every single one of the 5 countries has verified official past papers ready
 for (const c of EXAM_COUNTRIES_56) {
  const cSchoolIds = new Set(OFFICIAL_SCHOOLS_56.filter(s => s.country === c.id).map(s => s.id));
  assert.ok(OFFICIAL_PAPERS_56.some(p => cSchoolIds.has(p.schoolId)), `Country ${c.id} should have at least 1 official paper`);
 }
 // All 6 Vietnamese prestigious schools have at least 1 verified official past paper ready
 for (const s of OFFICIAL_SCHOOLS_56.filter(x => x.country === 'VN')) {
  assert.ok(OFFICIAL_PAPERS_56.some(p => p.schoolId === s.id), `${s.id} should have at least 1 official paper`);
 }
 const schoolBank = {...bank, ...englishCourse.questions};
 installSchoolExams(schoolBank);
 const validRef = route => {
  if (/^learn\/G0[56]T\d{2}\/[012]$/.test(route)) {
   const [, uid, idx] = route.split('/');
   return Boolean(allGrades.units[uid]?.lessons?.[Number(idx)]);
  }
  if (/^english-lesson\/EN0[56]T0[1-6]\/[012]$/.test(route)) {
   const [, uid, idx] = route.split('/');
   return Boolean(englishCourse.units[uid]?.lessons?.[Number(idx)]);
  }
  if (/^reasoning\/[56]\/\d+$/.test(route)) {
   const [, g, slot] = route.split('/');
   return Boolean(skillsByGrade[Number(g)]?.[Number(slot)]);
  }
  return false;
 };
 for (const s of OFFICIAL_SCHOOLS_56) {
  assert.ok(EXAM_COUNTRIES_56.some(c => c.id === s.country), s.id);
  assert.ok(s.years.length >= 4, s.id);
  assert.ok(s.coverage.length >= 2 && s.coverage.some(c => c.status === 'gap'), s.id);
 }
 let totalQs = 0;
 for (const p of OFFICIAL_PAPERS_56) {
  const schoolObj = OFFICIAL_SCHOOLS_56.find(s => s.id === p.schoolId);
  assert.ok(schoolObj && schoolObj.years.includes(p.year), `Paper year ${p.year} missing from ${p.schoolId}.years`);
  assert.ok(paperForSchoolYear(p.schoolId, p.year)?.id === p.id, p.id);
  assert.ok(p.source && p.source.length > 30, p.id);
  const t = schoolExamTarget(p.id);
  assert.equal(t.ids.length, p.items.length, p.id);
  assert.ok(p.items.length >= 6, `${p.id} must have >= 6 items (got ${p.items.length})`);
  totalQs += t.ids.length;
  for (const id of t.ids) {
   const q = schoolBank[id];
   assert.ok(q && q.officialPastPaper, id);
   assert.ok(answerCorrect(q, [q.answers[0].split('|')[0]]), id);
   assert.ok(!answerCorrect(q, ['']), id);
   assert.ok(q.solution.includes('Bước 1'), id);
   assert.ok(Array.isArray(q.refs) && q.refs.length >= 1, id);
   for (const r of q.refs) assert.ok(validRef(r.route), `${id}:${r.route}`);
  }
  const s = newState();
  s.draft = makeDraft('review', 'SCHOOL.' + p.id, t.ids, t.minutes, 1800000000000);
  t.ids.forEach((id, i) => { s.draft.answers[i] = [schoolBank[id].answers[0].split('|')[0]]; });
  submitDraft(s, schoolBank, 1800000120000);
  assert.ok(validCourseState(s, schoolBank), p.id);
 }
 assert.equal(totalQs, 367);
 // Backwards-compatibility check for earlier localStorage attempts referencing legacy mock IDs
 assert.ok(hydrateLegacySchoolExamId('AMS56-1', schoolBank));
 assert.ok(hydrateLegacySchoolExamId('TDN56-2', schoolBank));
 const legacyState = newState();
 legacyState.draft = makeDraft('review', 'SCHOOL.SCHOOL-AMS-56', ['AMS56-1', 'TDN56-2'], 30, 1800000000000);
 submitDraft(legacyState, schoolBank, 1800000120000);
 assert.ok(validCourseState(legacyState, schoolBank));
});

test('Grade 6 has 6 rich reasoning skills including 4 Early Specialized-10 skills with SVGs, 6 verified items each, and milestone mixing', () => {
 const g6Skills = skillsByGrade[6];
 assert.equal(g6Skills.length, 6);
 for (let slot = 0; slot < 6; slot++) {
  const id = `LOG-6-${slot}`;
  assert.ok(REASONING_RICH_G56[id]?.svg?.includes('<svg'), `${id} svg`);
  assert.ok(REASONING_RICH_G56[id]?.lessons?.length >= 3, `${id} lessons`);
  assert.ok(REASONING_RICH_G56[id]?.lifeQuestions?.length >= 6, `${id} lifeQuestions`);
  assert.equal(g6Skills[slot].items.length, 6, `${id} items`);
  for (let i = 0; i < 6; i++) {
   const q = reasoningBank[`${id}-${i}`];
   assert.ok(q && answerCorrect(q, q.answers), `${id}-${i}`);
  }
 }
 for (let m = 0; m < 4; m++) {
  const ids = reviewMix(6, m);
  assert.ok(ids.length >= 2, `grade 6 milestone ${m}`);
  for (const qid of ids) assert.ok(reasoningBank[qid], qid);
 }
});

test('Grade 9->10 Official Archive (4 countries, 8 schools, 11 papers) supports auto-graded + selfCheck Rubric essays + g6Ready items', () => {
 assert.equal(EXAM_COUNTRIES_910.length, 4);
 assert.equal(OFFICIAL_SCHOOLS_910.length, 8);
 assert.equal(OFFICIAL_PAPERS_910.length, 11);
 const b910 = {...bank, ...englishCourse.questions};
 installSchoolExams910(b910);
 const validRef = route => {
  if (/^learn\/G0[5-9]T\d{2}\/[012]$/.test(route)) {
   const [, uid, idx] = route.split('/');
   return Boolean(allGrades.units[uid]?.lessons?.[Number(idx)]);
  }
  if (/^reasoning\/[56]\/\d+$/.test(route)) {
   const [, g, slot] = route.split('/');
   return Boolean(skillsByGrade[Number(g)]?.[Number(slot)]);
  }
  return false;
 };
 let autoCount = 0, essayCount = 0, g6ReadyCount = 0;
 for (const c of EXAM_COUNTRIES_910) {
  const cIds = new Set(OFFICIAL_SCHOOLS_910.filter(s => s.country === c.id).map(s => s.id));
  assert.ok(OFFICIAL_PAPERS_910.some(p => cIds.has(p.schoolId)), `Country ${c.id} has paper`);
 }
 for (const p of OFFICIAL_PAPERS_910) {
  const sch = OFFICIAL_SCHOOLS_910.find(s => s.id === p.schoolId);
  assert.ok(sch && sch.years.includes(p.year), `${p.id} year in school.years`);
  assert.equal(paperForSchool910Year(p.schoolId, p.year)?.id, p.id);
  const t = schoolExam910Target(p.id);
  assert.equal(t.ids.length, p.items.length);
  assert.ok(p.items.length >= 7, `${p.id} must have >= 7 items (got ${p.items.length})`);
  for (const id of t.ids) {
   const q = b910[id];
   assert.ok(q && q.officialPastPaper && q.schoolExam910, id);
   if (q.g6Ready) g6ReadyCount++;
   if (q.selfCheck) {
    essayCount++;
    assert.ok(Array.isArray(q.rubric) && q.rubric.length >= 3, `${id} rubric`);
    assert.equal(answerCorrect(q, ['__SELF_CHECK__']), false, `${id} must never auto-pass`);
    assert.equal(answerCorrect(q, ['Tự giải ra giấy']), false, `${id} must never auto-pass`);
   } else {
    autoCount++;
    assert.ok(answerCorrect(q, [q.answers[0].split('|')[0]]), id);
    assert.ok(!answerCorrect(q, ['']), id);
   }
   assert.ok(q.solution.includes('Bước 1'), id);
   for (const r of q.refs) assert.ok(validRef(r.route), `${id}:${r.route}`);
  }
  const s = newState();
  s.draft = makeDraft('review', 'SCHOOL.' + p.id, t.ids, t.minutes, 1800000000000);
  t.ids.forEach((id, i) => {
   s.draft.answers[i] = [b910[id].selfCheck ? 'Em đã tự chứng minh ra giấy theo 3 bước: đặt d = UCLN, xét mod 4, và kiểm tra trường hợp biên.'.repeat(4) : b910[id].answers[0].split('|')[0]];
  });
  assert.ok(validCourseState(s, b910), `${p.id} draft valid`);
  submitDraft(s, b910, 1800000120000);
  assert.ok(validCourseState(s, b910), `${p.id} submitted valid`);
 }
 assert.ok(autoCount >= 75 && essayCount >= 10 && g6ReadyCount >= 35, `auto=${autoCount}, essay=${essayCount}, g6=${g6ReadyCount}`);
});

test('Grade 6 Term Exams Archive (GK1..HK2, 5 schools, 7 papers) verifies all auto-graded & Rubric essay items', () => {
 assert.equal(G6_TERM_PERIODS.length, 4);
 assert.equal(G6_TERM_SCHOOLS.length, 5);
 assert.equal(G6_TERM_PAPERS.length, 7);
 for (const term of G6_TERM_PERIODS) {
  assert.ok(g6TermPapersFor(term.id).length >= 1, `Term ${term.id} has paper`);
 }
 for (const sch of G6_TERM_SCHOOLS) {
  assert.ok(G6_TERM_PAPERS.some(p => p.schoolId === sch.id), `School ${sch.id} has paper`);
 }
 const bG6 = {...bank, ...englishCourse.questions};
 installG6TermExams(bG6);
 const validRef = route => {
  if (/^learn\/G06T\d{2}\/[012]$/.test(route)) {
   const [, uid, idx] = route.split('/');
   return Boolean(allGrades.units[uid]?.lessons?.[Number(idx)]);
  }
  if (/^reasoning\/[56]\/\d+$/.test(route)) {
   const [, g, slot] = route.split('/');
   return Boolean(skillsByGrade[Number(g)]?.[Number(slot)]);
  }
  return false;
 };
 let totalQs = 0, essayQs = 0;
 for (const p of G6_TERM_PAPERS) {
  const t = g6TermTarget(p.id);
  assert.equal(t.ids.length, p.items.length);
  assert.ok(p.items.length >= 7, `${p.id} must have >= 7 items (got ${p.items.length})`);
  totalQs += t.ids.length;
  for (const id of t.ids) {
   const q = bG6[id];
   assert.ok(q && q.g6TermExam && q.grade === 6, id);
   if (q.selfCheck) {
    essayQs++;
    assert.ok(Array.isArray(q.rubric) && q.rubric.length >= 3, id);
    assert.equal(answerCorrect(q, ['__SELF_CHECK__']), false, id);
   } else {
    assert.ok(answerCorrect(q, [q.answers[0].split('|')[0]]), id);
    assert.ok(!answerCorrect(q, ['']), id);
   }
   assert.ok(q.solution.includes('Bước 1'), id);
   for (const r of q.refs) assert.ok(validRef(r.route), `${id}:${r.route}`);
  }
  const s = newState();
  s.draft = makeDraft('review', 'SCHOOL.' + p.id, t.ids, t.minutes, 1800000000000);
  t.ids.forEach((id, i) => { s.draft.answers[i] = [bG6[id].selfCheck ? 'Đã giải ra giấy' : bG6[id].answers[0].split('|')[0]]; });
  submitDraft(s, bG6, 1800000120000);
  assert.ok(validCourseState(s, bG6), p.id);
 }
 assert.equal(totalQs, 63);
 assert.equal(essayQs, 5);
});

test('University Entrance Archive 2005-2025 (31/31 full years: Khoi A, Khoi B, THPT) and Olympia Arena (3 packs / 30q) enforce full-paper standards', () => {
 assert.equal(UNI_TRACKS_12.length, 3);
 assert.equal(OFFICIAL_PAPERS_UNI.length, 31);
 // Hard gate: EVERY declared year in EVERY track must have an actual official paper (0 missing years!)
 for (const tr of UNI_TRACKS_12) {
  for (const y of tr.years) {
   assert.ok(paperForUniTrackYear(tr.id, y), `Missing official paper for ${tr.id} year ${y}`);
  }
 }
 const bUni = {...bank, ...englishCourse.questions};
 installUniExams(bUni);
 installOlympiaPacks(bUni);
 const validRef = route => {
  if (/^learn\/G\d{2}T\d{2}\/[012]$/.test(route)) {
   const [, uid, idx] = route.split('/');
   return Boolean(allGrades.units[uid]?.lessons?.[Number(idx)]);
  }
  if (/^reasoning\/\d+\/\d+$/.test(route)) {
   const [, g, slot] = route.split('/');
   return Boolean(skillsByGrade[Number(g)]?.[Number(slot)]);
  }
  return false;
 };
 let uniAuto = 0, uniEssay = 0;
 const seenGlobalIds = new Set();
 for (const p of [...OFFICIAL_PAPERS_56, ...OFFICIAL_PAPERS_910, ...G6_TERM_PAPERS, ...OFFICIAL_PAPERS_UNI, ...OLYMPIA_PACKS]) {
  for (const item of p.items) {
   assert.ok(!seenGlobalIds.has(item.id), `Duplicate third-party exam item ID: ${item.id}`);
   seenGlobalIds.add(item.id);
  }
 }
 for (const p of OFFICIAL_PAPERS_UNI) {
  const tr = UNI_TRACKS_12.find(x => x.id === p.track);
  assert.ok(tr && tr.years.includes(p.year), `${p.id} year in track`);
  assert.equal(paperForUniTrackYear(p.track, p.year)?.id, p.id);
  const t = uniExamTarget(p.id);
  assert.equal(t.ids.length, p.items.length);
  // Hard minimum question-count gate per track & year
  if (p.track === 'KHOI-A') assert.ok(p.items.length >= 8, `${p.id} Khoi A must have >= 8 items (got ${p.items.length})`);
  else if (p.track === 'KHOI-B') assert.ok(p.items.length >= 7, `${p.id} Khoi B must have >= 7 items (got ${p.items.length})`);
  else if (p.year === 2025) assert.equal(p.items.length, 22, `${p.id} THPT 2025 must have exact 22 items`);
  else if (p.year <= 2016) assert.ok(p.items.length >= 9, `${p.id} THPT essay must have >= 9 items`);
  else assert.ok(p.items.length >= 12, `${p.id} THPT MCQ must have >= 12 items`);
  for (const id of t.ids) {
   const q = bUni[id];
   assert.ok(q && q.uniExam && q.officialPastPaper, id);
   if (q.selfCheck) {
    uniEssay++;
    assert.ok(Array.isArray(q.rubric) && q.rubric.length >= 4, `${id} rubric >= 4 steps`);
    assert.equal(answerCorrect(q, ['__SELF_CHECK__']), false, id);
   } else {
    uniAuto++;
    assert.ok(answerCorrect(q, [q.answers[0].split('|')[0]]), id);
    assert.ok(!answerCorrect(q, ['']), id);
   }
   assert.ok(q.solution.includes('Bước 1'), id);
   for (const r of q.refs) assert.ok(validRef(r.route), `${id}:${r.route}`);
  }
  const s = newState();
  s.draft = makeDraft('review', 'SCHOOL.' + p.id, t.ids, t.minutes, 1800000000000);
  t.ids.forEach((id, i) => { s.draft.answers[i] = [bUni[id].selfCheck ? 'Đã giải ra giấy' : bUni[id].answers[0].split('|')[0]]; });
  submitDraft(s, bUni, 1800000120000);
  assert.ok(validCourseState(s, bUni), p.id);
 }
 assert.equal(uniAuto + uniEssay, 307);
 assert.ok(uniAuto >= 180 && uniEssay >= 110, `uniAuto=${uniAuto}, uniEssay=${uniEssay}`);
 assert.equal(OLYMPIA_CURRICULUM_UPGRADES.length, 4);
 assert.ok(OLYMPIA_PACKS.length >= 3, 'Olympia must have >= 3 packs');
 let olyTotal = 0;
 for (const pack of OLYMPIA_PACKS) {
  const t = olympiaTarget(pack.id);
  assert.equal(t.ids.length, pack.items.length);
  assert.ok(pack.items.length >= 10, `${pack.id} must have >= 10 items`);
  olyTotal += pack.items.length;
  for (const id of t.ids) {
   const q = bUni[id];
   assert.ok(q && q.olympiaExam && answerCorrect(q, [q.answers[0].split('|')[0]]), id);
   for (const r of q.refs) assert.ok(validRef(r.route), `${id}:${r.route}`);
  }
 }
 assert.equal(olyTotal, 30);
});

test('all 12 grades (1..12) meet full flagship standard: 245 overviews, 2450 quick-checks, 500-exam banks, and 38 SVG reasoning guides', () => {
 const allOverviews = {...OVERVIEWS_G14, ...OVERVIEWS_G79, ...OVERVIEWS_G1012};
 const mathUnits = {...course.units, ...allGrades.units};
 const mathIds = Object.keys(mathUnits);
 const enIds = Object.keys(englishCourse.units);
 assert.equal(mathIds.length, 173);
 assert.equal(enIds.length, 72);

 const qcBank = {...bank, ...englishCourse.questions};
 for (const uid of [...mathIds, ...enIds]) {
  const u = mathUnits[uid] || englishCourse.units[uid];
  const ov = u.overview?.pilotLayout ? u.overview : allOverviews[uid];
  assert.equal(ov?.pilotLayout, true, `${uid} missing pilotLayout overview`);
  assert.ok(ov.coreIdea?.length >= 20, `${uid} short coreIdea`);
  assert.ok(ov.imageWhy?.length >= 15, `${uid} short imageWhy`);
  assert.ok(Array.isArray(ov.applications?.math) && ov.applications.math.length >= 2, `${uid} math apps`);
  assert.ok(Array.isArray(ov.applications?.realWorld) && ov.applications.realWorld.length >= 2, `${uid} realWorld apps`);
  assert.ok(Array.isArray(ov.takeaways) && ov.takeaways.length >= 3, `${uid} takeaways`);
  assert.equal(ov.lifeQuestions?.length, 10, `${uid} lifeQuestions`);
  assert.equal(ov.lifeQuestions.filter(x => x.place === 'home').length, 4, `${uid} home`);
  assert.equal(ov.lifeQuestions.filter(x => x.place === 'road').length, 3, `${uid} road`);
  assert.equal(ov.lifeQuestions.filter(x => x.place === 'school').length, 3, `${uid} school`);
  assert.ok(u.image && fs.existsSync(new URL(`./dist/${u.image}`, import.meta.url)), `${uid} svg missing`);

  assert.equal(topicQuickCheckCount(uid), 10, `${uid} qc count`);
  const ex = generateTopicQuickCheck(uid, 1, qcBank);
  assert.equal(ex.ids.length, 6, `${uid} qc len`);
  for (const qid of ex.ids) {
   const q = qcBank[qid];
   assert.ok(q && answerCorrect(q, q.answers.map(a => String(a).split('|')[0])), `${qid} answer`);
  }
  const fresh = {};
  assert.ok(hydrateTopicQuickCheckId(ex.ids[0], fresh), `${ex.ids[0]} hydrate`);
 }

 const bank500 = {...bank, ...englishCourse.questions};
 for (let g = 1; g <= 12; g++) {
  for (const tier of ['basic', 'advanced', 'challenge', 'breakthrough']) {
   const ex = generateMathBankExam(g, tier, 17, bank500);
   assert.ok(ex.ids.length >= 10, `Math G${g} ${tier}`);
   for (const qid of ex.ids) assert.ok(answerCorrect(bank500[qid], bank500[qid].answers.map(a => String(a).split('|')[0])), qid);
   const h = {};
   assert.ok(hydrateMathBankId(ex.ids[0], h), `hydrate ${ex.ids[0]}`);
  }
  for (const tier of ['basic', 'advanced', 'challenge']) {
   const ex = generateEnglishBankExam(g, tier, 17, bank500);
   assert.ok(ex.ids.length >= 12, `EN G${g} ${tier}`);
   for (const qid of ex.ids) assert.ok(answerCorrect(bank500[qid], bank500[qid].answers.map(a => String(a).split('|')[0])), qid);
   const h = {};
   assert.ok(hydrateEnglishBankId(ex.ids[0], h), `hydrate ${ex.ids[0]}`);
  }
 }

 let totalSkills = 0;
 for (let g = 1; g <= 12; g++) {
  for (let slot = 0; slot < skillsByGrade[g].length; slot++) {
   totalSkills++;
   const key = `LOG-${g}-${slot}`;
   const rich = REASONING_RICH_ALL[key];
   assert.ok(rich, `${key} missing rich guide`);
   assert.ok(rich.svg?.includes('<svg') && rich.svg.includes('</svg>'), `${key} svg`);
   assert.equal(rich.lessons?.length, 3, `${key} 3 lessons`);
   assert.ok(Array.isArray(rich.lifeQuestions) && rich.lifeQuestions.length >= 6, `${key} lifeQuestions`);
  }
 }
 assert.equal(totalSkills, 38);
});

test('reading: archive attribution and editorial hints stay separate from the timed problem', () => {
 const archive={};
 for (const install of [installSchoolExams,installSchoolExams910,installG6TermExams,installUniExams,installOlympiaPacks]) install(archive,{});
 const papers=[...OFFICIAL_PAPERS_56,...OFFICIAL_PAPERS_910,...G6_TERM_PAPERS,...OFFICIAL_PAPERS_UNI,...OLYMPIA_PACKS];
 const normalize=s=>s.replace(/\s+/g,' ').trim();
 assert.ok(papers.length>=100);
 assert.ok(Object.keys(archive).length>=858);
 for (const paper of papers) {
  const summary=paperBreakdown(paper);
  const essays=paper.items.filter(q=>q.selfCheck).length;
  assert.ok(summary.startsWith(`${paper.items.length} câu`),paper.id);
  if (essays) assert.ok(summary.includes(`${essays} câu tự luận`),paper.id);
  if (essays && essays<paper.items.length) assert.ok(summary.includes(`${paper.items.length-essays} câu chấm tự động`),paper.id);
  for (const item of paper.items) {
   const q=archive[item.id];
   const {source,text,note}=promptParts(q);
   assert.ok(source && text.trim() && answerInstruction(q), q.id);
   assert.equal(normalize(`[${source}] ${text} ${note?`(${note})`:''}`),normalize(item.prompt),q.id);
   if (note) {
    assert.ok(q.selfCheck && !text.includes(note),q.id);
    assert.ok(essayMethod(q) || /^(Tự giải|Em hãy tự trình bày|Em hãy vẽ hình)/.test(note),q.id);
   }
  }
 }
 assert.match(essayMethod(archive['KA08-4A']),/I \+ J/);
 assert.doesNotMatch(promptParts(archive['KA08-4A']).text,/I \+ J/);
 assert.match(promptParts(archive['PTNK25-3']).text,/b\) Với k = 2/);
 assert.match(promptParts(archive['KA05-3']).text,/phân số tối giản/);
 assert.match(answerInstruction(archive['THPT25-13']),/dãy/);
 assert.match(answerPlaceholder(archive['UKSPGS-1B1'],0),/phút/);
 assert.doesNotMatch(answerInstruction(archive['TDN24-TL1A']),/tiếng Anh/);
});

test('reading: keep completed sentences and vocabulary keys out of the first attempt', () => {
 const courseItems=englishCourse.questions, audio=id=>questionAudio(courseItems[id]);
 assert.equal(audio('EN01T01-C1'),'');
 assert.equal(audio('EN01T01-N1'),'');
 assert.equal(audio('EN01T01-R2'),'');
 assert.equal(audio('EN03T01-C1'),'');
 assert.equal(audio('EN03T03-R2'),'');
 assert.equal(questionAudio({prompt:'Pick one: yellow or red.',answers:['blue|red'],listen:'red'}),'');
 assert.equal(audio('EN01T02-C1'),'seven');
 assert.equal(audio('EN01T01-V1'),courseItems['EN01T01-V1'].listen);
 const fresh={};
 generateEnglishBankExam(1,'basic',1,fresh);
 generateTopicQuickCheck('EN01T01',1,fresh);
 const norm=s=>s.normalize('NFC').replace(/\s+/gu,' ').trim();
 for(const q of [...Object.values(courseItems),...Object.values(fresh)]){
  const a=questionAudio(q);
  if(q.listeningOnly)assert.equal(a,q.listen.trim(),q.id);
  else if(a)assert.ok([q.passage,promptParts(q).text].some(s=>s&&norm(s).includes(norm(a))),q.id);
 }
});

test('reading: formatting preserves mathematical notation and response instructions follow the actual control', () => {
 const interval={id:'interval',prompt:'[0; 1] là một đoạn. Với mọi x thuộc đoạn này, ta có 0 ≤ x ≤ 1.',answers:['1']};
 assert.equal(promptParts(interval).text,interval.prompt);
 const extra={...interval,schoolExam:true,selfCheck:true,prompt:'[Trường A] Cho x < 2.\n(Em hãy chứng minh cả hai ý.)'};
 assert.equal(promptParts(extra).text,'Cho x < 2.\n(Em hãy chứng minh cả hai ý.)');
 for (const q of [...Object.values(bank),...Object.values(englishCourse.questions)]) {
  const {text,source}=promptParts(q);
  assert.ok(text.trim() && answerInstruction(q),q.id);
  assert.doesNotMatch(text,/xycó|hệ sốxy|undefined|\bNaN\b/,q.id);
  if (!source) assert.equal(text.replace(/\s+/g,' '),q.prompt.trim().replace(/\s+/g,' '),q.id);
  if (q.listeningOnly) assert.match(answerInstruction(q),/nghe/i,q.id);
 }
 assert.match(answerInstruction(bank['G01T02-C1']),/dấu/);
 assert.match(answerInstruction(bank['G01T02-V1']),/từng ô|Mỗi ô/);
 assert.match(answerInstruction(bank['EXIT12-TF-1-v2']),/từ a đến d/);
});

test('reading: rewording keeps lesson links for grade 5 and 6 exercise families', () => {
 const all=Object.values(allGrades.questions);
 for (const [unit,family,expected,minimum] of [
  ['G05T09','triangle-N-',1,9],['G05T12','box-T-',0,4],
  ['G06T02','powers-N-',2,9],['G06T09','rectangle-V-',1,13]
 ]) {
  const examples=all.filter(q=>q.unit===unit && q.family?.startsWith(family));
  assert.ok(examples.length>=minimum,family);
  for (const q of examples) assert.equal(q.refs[0].route,`learn/${unit}/${expected}`,q.id);
 }
 assert.equal(bank['EXIT5-v2-challenge-7'].refs[0].route,'learn/G05T07/2');
});

test('reading: reversed bounds remain distinct and the smallest number of portions handles exact division', () => {
 const all=Object.values(allGrades.questions);
 const reversed=all.filter(q=>q.unit==='G12T09' && q.family?.startsWith('integral-V-'));
 assert.ok(reversed.length>=13);
 for (const q of reversed) {
  const bounds=q.prompt.match(/cận dưới là (\d+) và cận trên là (\d+)/);
  assert.ok(bounds && Number(bounds[1])>Number(bounds[2]),q.id);
  assert.equal(Number(q.answers[0]),Number(bounds[2])**2-Number(bounds[1])**2,q.id);
 }
 const portions=all.filter(q=>q.prompt.includes('mỗi phần tối đa'));
 const remainders=new Set();
 for (const q of portions) {
  const [amount,capacity]=q.prompt.match(/\d+/g).map(Number);
  remainders.add(amount%capacity===0);
  assert.equal(Number(q.answers[0]),Math.ceil(amount/capacity),q.id);
  if (amount%capacity===0) assert.match(q.solution,/không cần thêm phần/i,q.id);
 }
 assert.equal(remainders.size,2);
});

// Complete adventure tests are part of the required all-grades suite.
import './adventure-tests.mjs';

import {readingParts,skillStarter,starter} from './dist/lesson-reader.js';
import {firstMoves,englishFocus,listening,listening56,thinking,tryFirst,skillHints} from './dist/lesson-hints.js';
import {lessons as introLessons} from './dist/learning-data.js';

test('reader: a complete first question, clue and worked step for every lesson and skill',()=>{
 const math={...course.units,...allGrades.units};
 const grades=new Set(), hints=new Set(), skills=new Set();
 assert.deepEqual(Object.keys(firstMoves).sort(),Object.keys(math).sort());
 assert.deepEqual(Object.keys(thinking).sort(),Object.keys(REASONING_RICH_ALL).map(id=>id.slice(4)).sort());
 assert.deepEqual(Object.keys(englishFocus).sort(),Object.keys(listening).sort());
 assert.deepEqual([...Object.keys(listening),...Object.keys(listening56)].sort(),Object.keys(englishCourse.units).sort());
 function check(key,parts){
  assert.equal(parts.length,3,key);
  for(const part of parts)assert.ok(typeof part==='string'&&part.trim()&&!/undefined|\[object Object\]/.test(part),key);
  assert.equal(new Set(parts).size,3,key);
  assert.ok(!hints.has(parts[1]),'reused clue '+key);hints.add(parts[1]);
  assert.doesNotMatch(parts[0],/[,;:]$|(?:như|ví dụ|bài toán) ở trên/i,key);
  assert.doesNotMatch(parts[2],/[,;:]$/,key);
 }
 for(const [id,u] of Object.entries({...math,...englishCourse.units,...REASONING_RICH_ALL})){
  if(math[id])grades.add(u.grade??4);
  u.lessons.forEach((l,i)=>check(`${id}-${i}`,starter(`${id}-${i}`,l)));
  if(u.workshop)check(id+'-workshop',tryFirst[id+'-workshop']);
  for(const skill of u.skills||[]){
   skills.add(skill.id.slice(6));check(skill.id,skillStarter(skill,u.grade??4));
  }
 }
 assert.deepEqual(skills,new Set(Object.keys(skillHints)));
 assert.equal(grades.size,12);
 for (const l of introLessons)check(l.id,tryFirst[l.id]);
 check('year-lesson',tryFirst['year-lesson']);
 assert.equal(hints.size,1061);
});

test('reader: the audio and the example change between English lessons and leave a new question to try',()=>{
 for(const [id,u] of Object.entries(englishCourse.units)){
  assert.equal(new Set(u.lessons.map(l=>l.listen)).size,3,id);
  assert.equal(new Set(u.lessons.map(l=>l.example)).size,3,id);
  for(const [i,lesson] of u.lessons.entries()){
   const [prompt,hint,worked]=starter(`${id}-${i}`,lesson);
   if(i<2||listening56[id])assert.equal(prompt,lesson.listen,id);
   else {assert.equal(prompt,lesson.body);assert.ok(worked.includes(lesson.listen));}
   if(i===1)assert.notEqual(hint,lesson.body,id);
  }
 }
 assert.match(englishFocus.EN10T02,/mẫu/);
 assert.match(englishCourse.units.EN01T02.lessons[0].trap,/\/z\//);
 assert.match(englishCourse.units.EN11T06.lessons[0].listen,/independent/);
 assert.match(englishCourse.units.EN12T06.lessons[0].trap,/có thể khác/);
});

test('reader: numbers, equations and complete original paragraphs survive splitting',()=>{
 const flat=text=>text.replace(/\s+/gu,'');
 const notation='1. Đổi 3,14 m.\n2. Tính √(x² + 1) với x = −2.\n3. P(A | B) = 1/2.';
 for(const grade of [1,4,12]){
  assert.deepEqual(readingParts(notation,grade),notation.split('\n'));
  const sentence='Muốn biết tất cả có mấy chiếc, em tính tổng số cúc áo của cả ba hàng rồi kiểm tra lại bằng cách đếm.';
  assert.deepEqual(readingParts(sentence,grade),[sentence]);
 }
 for(const [id,u] of Object.entries({...course.units,...allGrades.units,...englishCourse.units,...REASONING_RICH_ALL})){
  const grade=u.grade??4;
  for(const l of [...u.lessons,...(u.workshop?[u.workshop]:[]),...(u.skills||[])]){
   for(const key of ['body','example','trap','task','method','criteria'])if(l[key]){
    const parts=readingParts(l[key],grade);
    assert.equal(flat(parts.join('')),flat(l[key]),`${id} ${key}`);
    assert.ok(parts.every(p=>p.trim()&&!/^\d+\.$/.test(p)),`${id} ${key}`);
   }
  }
 }
});

test('reader: the opening task contains the data its first step uses',()=>{
 const math={...course.units,...allGrades.units};
 const first=(id,i)=>starter(`${id}-${i}`,math[id].lessons[i])[0];
 assert.equal([...first('G01T01',0)].filter(c=>c==='🍬').length,7);
 assert.match(first('G02T13',1),/mấy quả táo thật/);
 assert.match(first('G03T11',0),/mấy phút/);
 assert.match(first('M21',2),/45.*1\/5.*2\/5/);
 assert.match(first('G05T01',1),/\(1 \+ 2\/3\)/);
 assert.match(first('G06T04',2),/24.*36/);
 assert.match(first('G07T05',2),/Mỗi máy/);
 assert.match(first('G08T04',0),/điều kiện xác định/i);
 assert.match(first('G08T14',0),/so sánh hai nhóm.*gộp cả 40 lượt.*tỉ lệ/);
 assert.match(first('G09T03',0),/độc lập/);
 assert.match(first('G09T03',2),/mẫu số không còn dấu căn/);
 assert.match(first('G10T14',1),/tập giá trị/);
 assert.match(first('G11T14',1),/giây/);
 assert.match(first('G12T12',2),/60%.*40%.*2%.*3%/);
 const factors=REASONING_RICH_ALL['LOG-6-2'].lessons[2].example;
 for(let x=0;x<=10;x++)for(let y=0;y<=10;y++)if(x*y+2*x+y===10)assert.ok(factors.includes(`(${x}, ${y})`));
 const skills=Object.fromEntries(Object.values(math).flatMap(u=>(u.skills||[]).map(s=>[s.id,skillStarter(s,u.grade??4)])));
 assert.match(skills['skill-11-128'][1],/từ A.*qua Oy.*qua O /);
 assert.match(skills['skill-4-16'][0],/a \+ 3/);
 assert.match(skills['skill-5-1'][0],/795 000.*800 000.*759 000/);
 assert.match(skills['skill-7-24'][2],/2x \+ 1/);
});

import {runInNewContext} from 'node:vm';
test('reader: each AI project has its own trial, self-check and answer',()=>{
 const grades=runInNewContext(fs.readFileSync(new URL('./dist/curriculum.js',import.meta.url),'utf8')+'\ncurriculum');
 assert.equal(grades.length,12);
 const unique=new Set();
 for(const [i,g] of grades.entries()){
  assert.equal(g.grade,i+1);
  assert.equal(g.lessons.length,3);
  assert.equal(g.projectCheck.length,3);
  for(const part of g.projectCheck){
   assert.ok(part.trim() && !part.includes('|') && !unique.has(part),g.project);
   unique.add(part);
  }
  assert.ok(g.projectCheck[1].endsWith('?'));
 }
});


test('all 283 diagrams pair a reading example with a distinct question and explanation',()=>{
 const guides={...OVERVIEWS_G14,...OVERVIEWS_G79,...OVERVIEWS_G1012,...REASONING_RICH_ALL};
 for(const u of [...Object.values(allGrades.units),...Object.values(englishCourse.units),...Object.values(course.units)])if(u.overview?.pilotLayout)guides[u.id]=u.overview;
 assert.equal(Object.keys(guides).length,283);
 for(const [id,g] of Object.entries(guides)){
  assert.equal(g.check?.length,2,id);
  const [question,reply]=g.check;
  assert.ok(question.trim()&&reply.trim()&&g.imageWhy.trim(),id);
  assert.notEqual(question,reply,id);assert.notEqual(g.imageWhy,reply,id);
  assert.doesNotMatch(JSON.stringify(g),/ứng viên phản ví dụ vàng|90% các mệnh đề|hình biên/i,id);
 }
 const lesson=guides['LOG-6-1'];
 assert.match(lesson.imageWhy,/bỏ qua 0/);assert.match(lesson.check[1],/1, 2 và 4/);
 assert.deepEqual(lesson.comparisons.map(row=>row[1]),['Thử số 0','Thử số 1','Thử −2 và −3','Vẽ hai hình trên giấy ô vuông']);
 const rectangles=lesson.comparisons[3][2];
 for(const [width,height] of [[1,5],[2,4]]){
  assert.ok(rectangles.includes(`${2*(width+height)} cm`));
  assert.ok(rectangles.includes(`${width*height} cm²`));
 }
});

test('all practice and review copies of the two simultaneous integer bounds retain both conditions',()=>{
 const questions=Object.values(bank).filter(q=>q.family==='skill-G07T03-T');
 assert.equal(questions.length,8);
 const candidates=Array.from({length:15},(_,i)=>i-7).filter(x=>Math.abs(x-2)<=3&&Math.abs(x)<4);
 assert.deepEqual(candidates,[-1,0,1,2,3]);
 for(const q of questions){
  assert.ok(q.prompt.includes('|x − 2| ≤ 3')&&q.prompt.includes('|x| < 4'),q.id);
  assert.deepEqual(q.answers,[String(candidates.length)],q.id);
  assert.ok(q.solution.includes('−1, 0, 1, 2, 3'),q.id);
 }
});

test('review separates four statements without splitting decimal numbers, absolute values or altering marks',()=>{
 const q=bank['EXIT12-TF-1'];const answers=q.answers.slice();
 assert.equal(solutionText(q).split('\n').filter(line=>/^[abcd]\) /.test(line)).length,4);
 const paper=OFFICIAL_PAPERS_UNI.find(x=>x.id==='UNI-THPT-2025');
 const choice=paper.items[12],responses=[choice.options.find(option=>option!==choice.answers[0])];
 const rows=reviewFields(choice,responses);
 assert.equal(rows.length,4);assert.equal(rows[3].label,'Ý d');
 assert.deepEqual(rows.map(r=>r.answer),['Đúng','Sai','Đúng','Đúng']);
 assert.equal(answerCorrect(choice,responses),false);
 assert.deepEqual(reviewFields(q,[]).map(row=>row.value),['','','','']);
 assert.deepEqual(q.answers,answers);
 assert.deepEqual(reviewFields({selfCheck:true},[]),[]);
 const text='Với |x − 1| < 3.5, xét 2 | 4. '+ 'Ta kiểm tra lại bằng cách thay số. '.repeat(6);
 const result=solutionText({id:'decimal',solution:text});
 assert.ok(result.includes('|x − 1| < 3.5, xét 2 | 4.'));assert.equal(result.replaceAll('\n',' '),text);
 assert.equal(reviewFields(bank['G01T02-V1'],['0','9'])[2].label,'Số lớn');
});

test('English 4 counts only paths that avoid (1,1) at every step',()=>{
 const item=englishCourse.questions['EN04T06-T1'];
 assert.match(item.prompt,/reach \(3,1\).*blocked square \(1,1\)/);
 const validPaths=[];
 function visit(x,y,steps){
  if(x===1&&y===1)return;
  if(x===3&&y===1)validPaths.push(steps);
  if(x<3)visit(x+1,y,steps+'R');
  if(y<1)visit(x,y+1,steps+'U');
 }
 visit(0,0,'');
 assert.deepEqual(validPaths,['RRRU','RRUR']);
 assert.ok(answerCorrect(item,[String(validPaths.length)]));
 assert.equal(answerCorrect(item,['3']),false);
 assert.match(item.solution,/bước 1 hoặc 2/);
});


test('a learner can trace the two independent patterns without seeing the answer',()=>{
 const q=reasoningBank['LOG-6-0-4'];
 const lines=promptParts(q).text.split('\n');
 assert.equal(lines.length,5);
 assert.match(lines[1],/đỏ, xanh dương, vàng/);
 assert.match(lines[2],/ngôi sao, hình tròn, tam giác, hình vuông, trái tim/);
 assert.match(lines[4],/Sau ô số 1, ô đầu tiên/);
 const colors=['đỏ','xanh dương','vàng'],shapes=['ngôi sao','hình tròn','tam giác','hình vuông','trái tim'];
 function check(html,steps,ns,nc){
  const cells=[...html.matchAll(/aria-label="Ô (\d+), (.*?) màu ([^"]+)"/g)];
  assert.equal(cells.length,steps);
  for(const [i,cell] of cells.entries())assert.deepEqual(cell.slice(1),[String(i+1),shapes[i%ns],colors[i%nc]]);
  return cells.filter(([,n,shape,color])=>color==='đỏ'&&shape==='ngôi sao').map(m=>Number(m[1]));
 }
 const prompt=questionPicture(q),solution=questionPicture(q,true);
 assert.deepEqual(check(prompt,7,5,3),[1]);
 assert.match(prompt,/Ô màu đỏ.*1 → 4 → 7 → ….*Cộng 3/);
 assert.match(prompt,/Ô có sao.*1 → 6 → ….*Cộng 5/);
 assert.doesNotMatch(solution,/stamp-guide/);
 assert.deepEqual(check(solution,16,5,3),[1,16]);
 assert.deepEqual(check(lessonPicture('LOG-6-0',1),7,3,2),[1,7]);
 assert.doesNotMatch(prompt.replace(/<[^>]+>/g,' ')+lines.join(' '),/\b16\b|BCNN|vòng riêng/);
 assert.equal(questionPicture({...q,solution:'',answers:['15']}),prompt);
 assert.match(solutionText(q),/1 \+ 15 = 16/);
 assert.ok(answerCorrect(q,['16'])&&!answerCorrect(q,['15']));
});

test('question illustrations follow the problem, keep listening private and show a feasible tiling',()=>{
 const audio=englishCourse.questions['EN06T06-R1'];
 assert.ok(audio.listen&&audio.listeningOnly);
 assert.equal(questionPicture(audio),'');
 assert.match(questionPicture(audio,true),/tick-both/);
 assert.equal(questionPicture({prompt:'Một đoàn tàu qua cây cầu',image:'original.png'}),'');
 const grades=new Set();
 for(const q of Object.values({...reasoningBank,...englishCourse.questions})){
  const html=questionPicture(q);
  if(q.listen||q.listeningOnly)assert.equal(html,'',q.id);
  if(!html)continue;
  grades.add(q.grade||4);
  assert.match(html,/<figcaption>[^<]+<\/figcaption>/u,q.id);
  assert.doesNotMatch(html,/undefined|NaN|\[object Object\]|\$\{/u,q.id);
  assert.equal(html,questionPicture({...q,answers:null,solution:''}),q.id);
 }
 assert.equal(grades.size,12);
 const domino=reasoningBank['LOG-6-4-3'];
 assert.doesNotMatch(questionPicture(domino),/width="80"/);
 const occupied=new Set([0,15]);
 const tiles=[...questionPicture(domino,true).matchAll(/<rect x="(\d+)" y="(\d+)" width="80" height="36"/g)];
 for(const [,x,y] of tiles){
  const c=(x-71)/44,r=(y-9)/44;
  assert.ok(Number.isInteger(c)&&Number.isInteger(r)&&c>=0&&c<3&&r>=0&&r<4);
  for(const i of [4*r+c,4*r+c+1]){assert.ok(!occupied.has(i));occupied.add(i);}
 }
 assert.equal(tiles.length,6);
 assert.ok(answerCorrect(domino,[String(tiles.length)]));
});


test('worked pictures keep the stated measurements, sequence and symbols',()=>{
 const units={...allGrades.units,...course.units,...REASONING_RICH_ALL,...englishCourse.units};
 const pictures=[];
 for(const [id,unit] of Object.entries(units))for(const [i,lesson] of unit.lessons.entries()){
  const html=lessonPicture(id,i);if(!html)continue;
  assert.match(html,/<figcaption>[^<]+<\/figcaption>/,id);
  assert.doesNotMatch(html,/undefined|NaN|\[object Object\]|\$\{/,id);
  pictures.push(`${id}-${i}`);
 }
 assert.ok(pictures.length>=77);
 const placeValue=lessonPicture('G03T04',1);
 assert.equal((placeValue.match(/<path /g)||[]).length,36);
 assert.match(placeValue,/1 bó 10 que.*8 que rời.*18 que.*3 nhóm.*6 que/);
 assert.match(placeValue,/1 : 3 được 0, dư 1 chục.*4 : 3 được 1, dư 1 chục/s);
 const buses=lessonPicture('G03T04',2);
 assert.equal((buses.match(/<rect /g)||[]).length,8);
 assert.equal((buses.match(/fill="#ebbc56"/g)||[]).length,29);
 assert.equal((lessonPicture('G01T01',2).match(/<circle /g)||[]).length,9);
 assert.match(lessonPicture('G02T03',1),/10 chục.*9 chục · 14 đơn vị/);
 assert.equal((lessonPicture('M20',2).match(/<rect /g)||[]).length,7);
 assert.match(lessonPicture('LOG-4-2',2),/1, 2, 3, 4 ô.*1, 3, 6, 10/);
 assert.match(lessonPicture('G10T06',0),/C → D → B/);
 const schedule=lessonPicture('LOG-6-0',2);
 assert.match(schedule,/Xe A 2, 8, 14, 20, 26, 32/);
 assert.match(schedule,/Xe B 5, 14, 23, 32/);
 assert.deepEqual([...schedule.matchAll(/<span class="together">(.*?)<\/span>/g)].map(x=>x[1]),['14','32','●','●','●','●']);
 assert.match(lessonPicture('G11T04',2),/4 m.*2 m.*1 m/);
 assert.match(units.G12T07.lessons[1].example,/0z − 2.*hằng số/);
 assert.match(lessonPicture('G03T04',1),/618 : 3.*10 \+ 8 = 18.*642 : 3.*10 \+ 2 = 12.*12 : 3/s);
 assert.equal((lessonPicture('G02T06',0).match(/<circle /g)||[]).length,14);
 assert.equal((lessonPicture('G07T04',1).match(/<rect /g)||[]).length,10);
 assert.match(lessonPicture('G09T09',2),/d = 9.*d = 8.*d = 6.*d = 2.*d = 1/);
 assert.match(lessonPicture('G12T07',1),/30°.*60°/);
 assert.equal((lessonPicture('G03T07',1).match(/<circle /g)||[]).length,24);
 assert.equal((lessonPicture('LOG-3-0',1).match(/fill="#ebbc56"/g)||[]).length,16);
 assert.equal((lessonPicture('LOG-3-0',0).match(/fill="#fff"/g)||[]).length,3);
 assert.match(lessonPicture('G08T08',2),/AD và BC gặp nhau tại M/);
 const altitude=lessonPicture('G08T12',1);
 assert.match(altitude,/4 cm.*9 cm/);
 assert.match(units.G08T12.lessons[1].example,/AH = 6/);
 assert.equal(Math.sqrt(4*9),6);
 assert.match(lessonPicture('G08T11',1),/14 cm/);
 const clocks=lessonPicture('EN02T05',1);
 assert.match(clocks,/6:30.*thirty.*6:40.*forty.*6:45.*forty-five.*half past six.*six forty-five/);
 assert.match(lessonPicture('EN06T06',1),/A2 · A4.*I2 · I4.*O2 · O4/);
 assert.equal((lessonPicture('G10T13',0).match(/>7<\/text>/g)||[]).length,6);
 assert.equal((lessonPicture('G12T11',0).match(/<circle /g)||[]).length,20);
 const low=15+(5-4)*5/6,high=20+(15-10)*5/6;
 const difference=(high-low).toFixed(2).replace('.',',');
 assert.ok(units.G12T11.lessons[0].example.includes(`≈ ${difference} phút`));
 assert.doesNotMatch(units.G12T11.lessons[0].example,/8,34/);
 const profit=x=>500-(10*x-126)**2;
 const sales=Array.from({length:21},(_,x)=>profit(x));
 assert.equal(sales.indexOf(Math.max(...sales)),13);
 assert.match(units['LOG-12-0'].lessons[2].example,/P\(12\) = 464.*P\(13\) = 484/);
});


test('reading: moving one egg at a time preserves the stock and never overfills the tray', async () => {
 const {eggTray}=await import('./dist/question-pictures.js');
 for(const n of [7,8,9]){
  for(let m=0;m<=10-n;m++){
   const picture=eggTray(n,m);
   assert.equal((picture.match(/<ellipse /g)||[]).length,10+5-m);
   assert.equal((picture.match(/stroke-dasharray/g)||[]).length,10-n-m);
   assert.equal((picture.match(/fill="#ffcf60"/g)||[]).length,5);
   assert.ok(picture.includes(`Trong khay có ${n+m} quả trứng. Trên bàn có ${5-m} quả.`));
  }
  assert.throws(()=>eggTray(n,11-n),RangeError);
  assert.throws(()=>eggTray(n,-1),RangeError);
 }
});

test('self-checks include the data needed to solve a new problem without the previous example',()=>{
 const guides={...OVERVIEWS_G14,...OVERVIEWS_G79,...OVERVIEWS_G1012,...REASONING_RICH_ALL};
 for(const u of [...Object.values(allGrades.units),...Object.values(englishCourse.units),...Object.values(course.units)])if(u.overview?.pilotLayout)guides[u.id]=u.overview;
 for(const [id,terms] of Object.entries({
  G01T07:['10 ô','9 ô'],G02T05:['4 túi','5 viên'],G03T07:['12 viên','4 cốc','2 cốc'],
  M19:['12 ô','3/4','1/3'],G05T08:['50 ô','25 ô'],'LOG-6-1':['hai ước dương','mỗi số chia đúng một lần'],
  G07T05:['Ba người','4 giờ','Sáu người'],G08T05:['3x + 2 = 17','x = 5'],G09T07:['10 xe','28 bánh'],
  G10T13:['xúc xắc','1 đến 6'],G11T04:['bắt đầu bằng 1','gấp đôi'],G12T12:['12 chiếc lỗi','20 chiếc lỗi'],
  EN04T05:['red bag','The books are red'],EN12T04:['survey','interviews','Agreed']
 }))for(const term of terms)assert.ok(guides[id].check[0].includes(term),id+' '+term);
 const example=guides['LOG-6-0'].lessons[1].example.split('\n')[0];
 assert.match(example,/đỏ, xanh dương/);assert.match(example,/ngôi sao, hình tròn, tam giác/);
});

test('new check pictures show only givens and tray stock is conserved for all three exercises',async()=>{
 const {checkPicture,eggTray}=await import('./dist/question-pictures.js');
 for(const [id,pattern,count] of [['G02T05',/<circle /g,20],['G03T07',/<circle /g,12],['M19',/fill="#9ed0b0"/g,9],['G05T08',/fill="#9ed0b0"/g,25],['LOG-6-1',/ = \?/g,4],['G07T13',/>Đỏ</g,2],['G10T13',/<rect /g,6]]){
  assert.equal((checkPicture(id).match(pattern)||[]).length,count,id);
  assert.doesNotMatch(checkPicture(id),/đáp án|kết quả|50%|1\/3|2\/5/i,id);
 }
 for(const [inside,stock] of [[9,5],[7,6],[8,4]])for(let m=0;m<=10-inside;m++){
  const art=eggTray(inside,m,stock);
  assert.equal(art.match(/<ellipse /g).length-(art.match(/stroke-dasharray/g)||[]).length,inside+stock);
  assert.ok(art.includes(`Trên bàn có ${stock-m} quả.`));
 }
 for(const n of [0,2,4.5,7])assert.throws(()=>eggTray(7,0,n),RangeError);
});

test('two possible next colours each add one marble to the same six',async()=>{
 const {marbleDraw}=await import('./dist/question-pictures.js');
 for(const colour of ['','đỏ','xanh']){
  const art=marbleDraw(colour);
  assert.equal(art.match(/fill="#c3363c"/g).length,3+Number(colour==='đỏ'));
  assert.equal(art.match(/fill="#2567b1"/g).length,3+Number(colour==='xanh'));
  assert.equal(art.match(/stroke-dasharray/g).length,colour?1:2);
 }
 assert.throws(()=>marbleDraw('vàng'),RangeError);
});

test('TĐN 2023 shows the odd-number table in each question without solving it',()=>{
 const bank={};installSchoolExams(bank);
 const a=bank['TDN23-B3A'], b=bank['TDN23-B3B'];
 const rows=[];
 for(let i=1;i<=2023;i+=2){
  if(!rows.length||rows.at(-1).length===4)rows.push([]);
  const row=rows.at(-1);
  if(rows.length%2)row.push(i);else row.unshift(i);
 }
 assert.ok(answerCorrect(a,[String(rows.length)]));
 assert.ok(answerCorrect(b,['Cột '+'ABCD'[rows.at(-1).indexOf(2023)]]));
 for(const item of [a,b]){
  const html=questionPicture(item);
  assert.doesNotMatch(item.prompt,/như trên|ziczac/iu);
  assert.match(item.prompt,/Hàng lẻ viết từ A sang D. Hàng chẵn viết từ D sang A/u);
  assert.doesNotMatch(html,/2023|253|1012/);
  const cells=[...html.matchAll(/<text [^>]*>([^<]+)<\/text>/gu)].map(m=>m[1]);
  assert.deepEqual(cells.slice(0,4),Array.from('ABCD'));
  assert.deepEqual(cells.filter(x=>/^\d+$/u.test(x)).map(Number),rows.slice(0,3).flat());
  assert.equal(html,questionPicture({...item,answers:[],solution:''}));
 }
});

test('pictures use the actual objects, empty seats and equal steps before revealing the calculation',()=>{
 const seen={};
 for(const q of Object.values(allGrades.questions)){
  const s=q.prompt, numbers=(s.match(/\d+/gu)||[]).map(Number);
  const [a,b,c,d]=numbers;
  let kind;
  if(/^Có \d+ hành khách\. Mỗi xe|^Có \d+ viên bi\. Mỗi túi đầy/u.test(s))kind='packing';
  else if(/^Tính \d+ : \d+\. Viết thương vào ô đầu/u.test(s))kind='division';
  else if(s.startsWith('Em có ba thẻ ghi số'))kind='three-cards';
  else if(s.startsWith('Một chiếc thang dài'))kind='ladder';
  else if(/^Đường tròn tâm O có bán kính \d+ cm\. Dây AB/u.test(s))kind='chord';
  else if(/^Một cấp số cộng có số hạng đầu là \d+\. Số hạng thứ/u.test(s))kind='sequence';
  else if(s.startsWith('Xưởng A làm 60%'))kind='factories';
  else if(s.includes('Các viên bi chỉ khác nhau về màu.'))kind='groups';
  else continue;
  seen[kind]=(seen[kind]||0)+1;
  const before=questionPicture(q),after=questionPicture(q,true);
  assert.ok(before.includes(`data-sketch="${kind}"`),q.id);
  assert.equal(before,questionPicture({...q,answers:null,solution:''}),q.id);
  const count=(html,rx)=>Array.from(html.matchAll(rx)).length;
  const answer=Number(q.answers[0]);
  const fraction=(num,den)=>{const [x,y=1]=q.answers[0].split('/').map(Number);assert.equal(x*den,num*y,q.id)};
  if(kind==='packing'||kind==='division'){
   assert.equal(count(before,/<circle [^>]+fill="#1b6250"/gu),a,q.id);
   assert.equal(count(before,/<circle [^>]+fill="#fff"/gu),b,q.id);
   assert.equal(count(after,/<circle [^>]+fill="#1b6250"/gu),a,q.id);
   if(s.includes('hành khách')){
    assert.ok(answer*b>=a&&(answer-1)*b<a,q.id);
    assert.equal(count(after,/<circle [^>]+fill="#fff"/gu),answer*b-a,q.id);
   }else{
    assert.deepEqual(q.answers.map(Number),[Math.floor(a/b),a%b],q.id);
    assert.equal(count(after,/<rect /gu),answer,q.id);
   }
  }else if(kind==='three-cards'){
   assert.equal(count(before,/>\?<\/text>/gu),3,q.id);
   assert.equal(answer,Math.max(a+b*c,b+a*c,c+a*b),q.id);
  }else if(kind==='groups'){
   const twice=s.includes('giữ viên đó ở ngoài hộp');
   assert.equal(count(before,/<circle /gu),a+b,q.id);
   assert.equal(count(after,/<circle /gu),a+b-Number(twice),q.id);
   if(twice)fraction(a*(a-1),(a+b)*(a+b-1));else fraction(a,a+b);
  }else if(kind==='ladder'||kind==='chord'){
   assert.equal(a*a,b*b+(kind==='chord'?answer/2:answer)**2,q.id);
   assert.ok(before.includes('?')&&!after.includes('?'),q.id);
  }else if(kind==='sequence'){
   assert.equal(count(before,/<circle /gu),b,q.id);
   assert.equal(count(before,/>\?<\/text>/gu),b-2,q.id);
   assert.equal(a+answer*(b-1),c,q.id);
  }else if(kind==='factories'){
   const fromA=a*c/10,fromB=b*d/10;
   assert.ok(!before.includes('lỗi /')&&after.includes(`${fromA} lỗi / 600`)&&after.includes(`${fromB} lỗi / 400`),q.id);
   if(s.includes('kì vọng'))assert.equal(answer,fromA+fromB,q.id);
   else if(s.includes('kiểm tra thấy'))fraction(fromA,fromA+fromB);
   else fraction(fromA+fromB,1000);
  }
 }
 for(const k of ['packing','division','three-cards','groups','ladder','chord','sequence','factories'])assert.ok(seen[k]>0,k);
});

test('English puzzles spell out order and keep solved diagrams out of the attempt',()=>{
 const b=englishCourse.questions;
 const check=(id,n)=>assert.ok(answerCorrect(b[id],[String(n)]),id);
 const cases=[['EN03T06-R2','flag'],['EN05T05-R2','boxes'],['EN07T06-T1','groups'],['EN08T06-T1','dice'],['EN09T06-V1','chairs']];
 for(const [id,kind] of cases){
  const q=b[id],html=questionPicture(q);
  assert.ok(html.includes(`data-sketch="${kind}"`),id);
  assert.equal(html,questionPicture({...q,answers:[],solution:''}),id);
 }
 assert.doesNotMatch(questionPicture(b['EN05T05-R2']),/>coin<|>key<|>ring</u);
 assert.match(questionPicture(b['EN05T05-R2'],true),/>ring<.*>key<.*>coin</u);
 assert.doesNotMatch(questionPicture(b['EN09T06-V1']),/#ffd17c/u);
 assert.equal((questionPicture(b['EN09T06-V1'],true).match(/#ffd17c/gu)||[]).length,3);
 const ways=(values,predicate)=>values.flatMap(x=>values.map(y=>[x,y])).filter(([x,y])=>predicate(x,y)).length;
 check('EN03T06-R2',ways(['red','blue','green'],(x,y)=>x!==y));
 check('EN07T06-T1',ways(['H','T'],(x,y)=>x==='H'||y==='H'));
 check('EN08T06-T1',ways([1,2,3,4,5,6],(x,y)=>x+y===7));
 const pos=[1,2,3,4,5];
 check('EN09T06-V1',pos.reduce((n,z)=>n+ways(pos,(x,y)=>Math.min(Math.abs(x-y),Math.abs(x-z),Math.abs(y-z))>1),0));
 check('EN12T06-R1',pos.reduce((n,z)=>n+ways(pos,(x,y)=>z!==1&&new Set([x,y,z]).size===3),0));
});

test('all English units show a method tied to their topic, with the deep lessons kept for grades 5 and 6',()=>{
 const examples=new Set();
 for(const [id,unit] of Object.entries(englishCourse.units)){
  if([5,6].includes(unit.grade)){
   assert.equal(unit.overview.methods.length,3,id);
   assert.equal(unit.readingMethod,undefined,id);
   continue;
  }
  const m=unit.readingMethod;
  assert.equal(m.steps.length,2,id);
  for(const text of [m.title,m.signal,...m.steps,m.example,m.limit])assert.ok(text.trim()&&!text.includes('maximum 12 people'),id);
  assert.ok(!examples.has(m.example),id);
  examples.add(m.example);
 }
 assert.equal(examples.size,60);
 assert.match(englishCourse.units.EN01T01.readingMethod.example,/purple bag/);
 assert.match(englishCourse.units.EN12T06.readingMethod.example,/3\/12 = 1\/4/);
});

test('insert a zero in a two-digit number and check every factor against all 90 inputs',()=>{
 const visits=new Map([[6,0],[7,0],[9,0]]);
 for(const tier of ['basic','advanced','challenge','breakthrough'])for(let n=1;n<=500;n++){
  const bank={};generateMathBankExam(5,tier,n,bank);
  for(const q of Object.values(bank)){
   if(!q.prompt.includes('viết thêm chữ số 0 vào giữa hai chữ số'))continue;
   const k=Number(q.prompt.match(/gấp (\d+) lần/u)[1]);
   assert.ok(visits.has(k),q.id);
   visits.set(k,visits.get(k)+1);
   const valid=[];
   for(let x=10;x<=99;x++){
    const [a,b]=String(x);
    if(Number(`${a}0${b}`)===x*k)valid.push(x);
   }
   assert.equal(valid.length,1,q.id);
   const x=valid[0];
   assert.ok(answerCorrect(q,[String(x)]),q.id);
   assert.ok(q.solution.includes(`${x} × ${k} = ${x*k}`),q.id);
   if(k===9)assert.ok(x===45&&!answerCorrect(q,['12']),q.id);
   const before=questionPicture(q),after=questionPicture(q,true);
   assert.ok(before.includes('data-sketch="insert-zero"')&&before.includes('>a<')&&before.includes('>b<'),q.id);
   assert.ok(!before.includes(`Số ban đầu ${x}`)&&after.includes(`${x} × ${k} = ${x*k}`),q.id);
  }
 }
 assert.deepEqual([...visits],[[6,153],[7,139],[9,123]]);
});

test('geometry labels, tree shares and experimental frequencies match the givens',()=>{
 const seen=new Set();
 for(const q of Object.values(allGrades.questions)){
  const text=q.prompt;
  if(!/^(Một tấm bìa hình tròn có bán kính|Hai tam giác có chung đáy AB|Hai lớp A và B trồng tất cả|An ném bóng vào rổ)/u.test(text))continue;
  const [a,b,c]=text.match(/\d+/gu).map(Number);
  const sketch=questionPicture(q),kind=sketch.match(/data-sketch="([a-z-]+)"/u)?.[1];
  assert.ok(kind,q.id);seen.add(kind);
  if(kind==='annulus'){
   const [top,bottom=1]=q.answers[0].split('/').map(Number);
   assert.equal(100*top,bottom*314*(a*a-b*b),q.id);
   const radii=[...sketch.matchAll(/<circle [^>]* r="([.\d]+)"/gu)].map(m=>+m[1]);
   assert.ok(Math.abs(radii[0]*b-radii[1]*a)<1e-6,q.id);
  }else if(kind==='base-heights'){
   assert.equal(Number(q.answers[0])*(a+b),2*c,q.id);
   assert.ok(sketch.includes(`${a} cm`)&&sketch.includes(`${b} cm`),q.id);
  }else if(kind==='trees'){
   const [left,right]=q.answers.map(Number);
   assert.equal(left+right,a,q.id);assert.equal(left*c,right*b,q.id);
   assert.equal([...sketch.matchAll(/<rect /gu)].length,b+c,q.id);
  }else if(kind==='grid'){
   assert.equal([...sketch.matchAll(/<rect /gu)].length,a,q.id);
   assert.equal([...sketch.matchAll(/fill="#ebbc56"/gu)].length,b,q.id);
   if(text.includes('tiếp theo'))assert.ok(answerCorrect(q,['không']),q.id);
   else {const [num,den=1]=q.answers[0].split('/').map(Number);assert.equal(num*a,b*den,q.id);}
  }else assert.fail(q.id);
 }
 assert.deepEqual([...seen].sort(),['annulus','base-heights','grid','trees']);
});

test('review checks the proposed value against the givens without altering the answer or the saved input',()=>{
 const bank={};generateMathBankExam(5,'advanced',31,bank);
 const q=bank['MX-5-advanced-31-3'];
 const before=JSON.stringify(q),values=Object.freeze(['12']);
 assert.match(checkSubmission(q,values),/được 102.*12 × 9 = 108.*102 khác 108/u);
 assert.match(checkSubmission(q,['45']),/45 × 9 = 405.*đều cho 405/u);
 assert.match(checkSubmission(q,['405']),/hai chữ số/u);
 for(const value of ['','   ','<img>','12x','-12','12.50','1/2'])assert.equal(checkSubmission(q,[value]),'');
 assert.equal(JSON.stringify(q),before);
 const labels=[...questionPicture(q,true).matchAll(/<text [^>]+>([^<]+)<\/text>/gu)].map(m=>m[1]);
 assert.deepEqual(labels.slice(-3),['4','0','5']);
 const t=allGrades.questions['G05T09-T1'];
 assert.match(checkSubmission(t,['16']),/24 cm².*40 cm².*64 cm².*32 cm²/u);
 assert.match(checkSubmission(t,['8']),/32 cm², đúng/u);
 const passengers=allGrades.questions['G02T06-V1'];
 assert.match(checkSubmission(passengers,['4']),/1 hành khách chưa có chỗ/u);
 assert.match(checkSubmission(passengers,['5']),/ít nhất 5 xe/u);
 assert.match(checkSubmission(passengers,['6']),/5 xe vẫn có 10 chỗ/u);
 assert.equal(checkSubmission({...q,selfCheck:true},values),'');
});

test('grading, entry instructions and numerical review agree about the unit of a submitted answer',()=>{
 const b={};generateMathBankExam(5,'advanced',31,b);
 const digits=b['MX-5-advanced-31-3'],length=allGrades.questions['G05T09-T1'],vehicles=allGrades.questions['G02T06-V1'];
 assert.match(answerInstruction(length),/xăng-ti-mét/);
 assert.match(answerInstruction(vehicles),/số xe/);
 assert.match(answerInstruction(digits),/trước khi chèn/);
 for(const v of ['8','8cm','8 cm','8 CM','8 xăng-ti-mét','8,0 cm','16 / 2 cm']){
  assert.equal(answerCorrect(length,[v]),true,v);
  assert.match(checkSubmission(length,[v]),/32 cm², đúng/u,v);
 }
 for(const v of ['8 kg','8 cm2','8 cm²','8%','8 m','8 xe']){
  assert.equal(answerCorrect(length,[v]),false,v);
  assert.match(checkSubmission(length,[v]),/đơn vị cm/u,v);
 }
 assert.match(checkSubmission(length,['16 cm']),/64 cm².*32 cm²/u);
 for(const v of ['5','5 xe','5 chiếc xe','5 xe ô tô','5,0 xe']){
  assert.equal(answerCorrect(vehicles,[v]),true,v);
  assert.match(checkSubmission(vehicles,[v]),/ít nhất 5 xe/u,v);
 }
 for(const v of ['5 kg','5 người','5 xe tải <b>','5 cm'])assert.equal(answerCorrect(vehicles,[v]),false,v);
 assert.equal(answerCorrect(digits,['45 kg']),false);
 assert.match(checkSubmission(digits,['90/2']),/45 × 9 = 405/u);
 assert.equal(answerCorrect({answers:['8']},['8 kg']),true);
 assert.equal(answerCorrect({answers:['8','9']},['8 cm','9 m']),true);
 assert.equal(answerCorrect({...length,selfCheck:true},['8 cm']),false);
});

import {stories,storyOpening,drawTickets} from './dist/story-opening.js';
import {storyPicture} from './dist/story-pictures.js';
import {examScene,problemParts,reviewLesson} from './dist/exam-reading.js';

test('every subject starts with its own situation, purpose and unsolved question',()=>{
 const expected=[...Object.keys(allGrades.units),...Object.keys(course.units),...Object.keys(englishCourse.units),...Object.keys(REASONING_RICH_ALL)];
 assert.deepEqual(Object.keys(stories).sort(),[...new Set(expected)].sort());
 assert.equal(Object.keys(stories).length,283);
 assert.equal(new Set(Object.values(stories).map(x=>x.title)).size,283);
 for(const [key,s] of Object.entries(stories)){
  for(const field of [s.title,s.scene,s.goal,s.question,...s.steps,s.takeaway]){
   assert.ok(typeof field==='string'&&field.trim().length>0,key);
   assert.doesNotMatch(field,/undefined|NaN|\[object Object\]|\$\{/u,key);
  }
  assert.ok(s.steps.length>=2&&s.steps.length<=3&&s.question.includes('?'),key);
  const html=storyOpening(key,'Chủ đề');
  assert.ok(html.indexOf('data-scene')<html.indexOf('data-goal')&&html.indexOf('data-goal')<html.indexOf('data-story-question'),key);
  assert.match(html,/id="story-discovery" hidden/u,key);
  assert.ok(!html.includes('class="story-takeaway"')&&!html.includes('class="story-step"'),key);
  if(/^G0[123]T|^EN0[12]T/u.test(key))assert.ok(storyPicture(key).includes('aria-label='),key);
 }
});

test('ticket game deals without replacement, including the last possible losing draw',()=>{
 const fair=storyOpening('LOG-6-3','Lớp 6');
 assert.equal([...fair.matchAll(/class="fair-ball ball-/gu)].length,15);
 assert.match(fair,/hội chợ.*15 viên bi/u);
 assert.match(fair,/mua vé trước khi chơi/u);
 assert.doesNotMatch(fair,/10 vé|3 đỏ|9 vé|Dirichlet/u);
 assert.deepEqual(drawTickets(9,()=>0),{counts:[3,3,3],won:false});
 assert.deepEqual(drawTickets(10,()=>0),{counts:[4,3,3],won:true});
 for(const v of [-1,0,1.5,16,NaN,Infinity])assert.throws(()=>drawTickets(v),RangeError);
 // All subsets of the 15 physical balls, regardless of draw order.
 const outcomes=Array.from({length:16},()=>new Set());
 for(let mask=1;mask<32768;mask++){
  const counts=[0,0,0];
  for(let i=0;i<15;i++)if(mask&(1<<i))counts[i%3]++;
  const n=counts.reduce((a,b)=>a+b);outcomes[n].add(Math.max(...counts)>=4);
 }
 for(let n=1;n<=15;n++){
  assert.equal(outcomes[n].has(false),n<=9);assert.equal(outcomes[n].has(true),n>=4);
  for(const value of [0.01,0.24,0.61,0.99]){
   const {counts,won}=drawTickets(n,()=>value);
   assert.equal(counts.reduce((a,b)=>a+b),n);assert.ok(counts.every(n=>n>=0&&n<=5));
   assert.equal(won,Math.max(...counts)>=4);
  }
 }
});

test('exam context depends on visible givens and never replaces source questions',()=>{
 const archived={};for(const add of [installSchoolExams,installSchoolExams910,installG6TermExams,installUniExams,installOlympiaPacks,installIntlExams])add(archived,{});
 const all=[...Object.values(allGrades.questions),...Object.values(course.questions),...Object.values(englishCourse.questions),...Object.values(archived),...Object.values(reasoningBank)];
 const grades=new Set();let listening=0;
 for(const q of all){
  const {text}=promptParts(q),original=JSON.stringify(q);
  assert.equal(problemParts(text).join(''),text,q.id);
  const scene=examScene(q,text);
  assert.equal(JSON.stringify(q),original,q.id);
  const blind={...q,answers:['PRIVATE'],solution:'PRIVATE',listen:'PRIVATE',hints:['PRIVATE'],rubric:['PRIVATE']};
  assert.equal(examScene(blind,text),scene,q.id);
  assert.doesNotMatch(scene,/undefined|NaN|PRIVATE|\$\{|\[object Object\]/u,q.id);
  if(scene)grades.add(q.grade??4);
  if(q.listeningOnly&&q.englishCourse){assert.ok(scene,q.id);listening++;assert.ok(!scene.includes(q.listen),q.id);}
  if(q.passage)assert.equal(scene,'',q.id);
 }
 assert.equal(grades.size,12);assert.ok(listening>=177);
 assert.equal(examScene({id:'unknown',grade:8},'Một câu hỏi chưa thuộc mẫu nào.'),'');
});

test('exam scenes respect the task and the number of requested words',()=>{
 const b={};installIntlExams(b,{});const q=b['VN6E-6'];
 assert.ok(q&&q.prompt.includes('(1 word)')&&q.prompt.includes('Nhập 1 từ'));
 assert.ok(answerCorrect(q,['so'])&&!answerCorrect(q,['so that']));
 assert.ok(examScene(q,promptParts(q).text));
 const m=allGrades.questions['G02T06-V1'];assert.match(reviewLesson(m),/thêm một xe/);
 const v=englishCourse.questions['EN01T01-V1'];assert.match(reviewLesson(v),/Nghe lại/);
 assert.ok(!examScene(v,promptParts(v).text).includes(v.listen));
});

test('wording of the two illustrated reasoning problems matches the data on their diagrams',()=>{
 const r=stories['LOG-6-0'];assert.ok(r.scene.includes('đỏ, xanh, vàng')&&r.scene.includes('sao, tròn, tam giác, vuông, tim'));
 const common=Array.from({length:15},(_,i)=>i+1).find(n=>n%3===0&&n%5===0);
 assert.ok(r.steps.at(-1).includes(`ô ${common+1}`));
 const fair=stories['LOG-6-3'];assert.ok(fair.steps[1].includes('3 + 3 + 3 = 9')&&fair.steps[2].includes('10 vé'));
 assert.match(fair.takeaway,/chắc thắng.*9 lượt.*10 lượt/u);
 assert.match(REASONING_RICH_ALL['LOG-6-3'].lessons[1].trap,/Hai thẻ khác nhau.*chung một hàng/u);
});
