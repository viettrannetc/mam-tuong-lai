// Enumerate generated papers. These checks exercise the presentation and scoring
// contract. They cannot certify the reasoning behind an answer key.
import assert from 'node:assert/strict';
import {generateMathBankExam} from '../dist/math-exam-gen.js';
import {generateEnglishBankExam} from '../dist/english-exam-gen.js';
import {generateTopicQuickCheck, topicQuickCheckCount} from '../dist/topic-quick-checks.js';
import {answerCorrect} from '../dist/course-core.js';
import {solutionText, reviewFields} from '../dist/question-reading.js';
import {course} from '../dist/course-data.js';
import {allGrades} from '../dist/all-grades-data.js';
import {englishCourse} from '../dist/english-data.js';

const totals = {};
function checkPaper(kind, bank, paper) {
  const stats = totals[kind] ??= {papers:0, questions:0};
  stats.papers++;
  assert.ok(paper.ids.length, `${kind} empty paper`);
  for (const id of paper.ids) {
    const q = bank[id];
    const explanation = solutionText(q);
    // Pairing a row with a second copy is different from undoing successive operations.
    if (/^Tính tổng (các số tự nhiên liên tiếp|tất cả các số lẻ) từ 1 đến |^Một tháp gạch xếp /u.test(q.prompt)) {
      assert.equal(q.method, 'group', `${id} pairing`);
    }
    stats.questions++;
    assert.ok(q.prompt.trim() && explanation.trim(), `${id} missing text`);
    assert.doesNotMatch(q.prompt + explanation, /undefined|\bNaN\b|\[object Object\]|\$\{/, id);
    const values = q.answers.map(answer => String(answer).split('|')[0]);
    assert.ok(values.length && answerCorrect(q, values), `${id} rejected key`);
    if (q.listeningOnly) assert.ok(q.listen?.trim(), `${id} audio`);
    if (values.length > 1) assert.equal(reviewFields(q, []).length, values.length, id);
    if (q.options) assert.ok(q.options.some(opt => answerCorrect(q, [opt])), `${id} no valid choice`);
  }
}

for (const units of [allGrades.units, course.units, englishCourse.units]) {
  for (const id of Object.keys(units)) {
    const count = topicQuickCheckCount(id);
    assert.ok(count >= 10, id);
    for (let n = 1; n <= count; n++) {
      const bank = {};
      checkPaper('quick', bank, generateTopicQuickCheck(id, n, bank));
    }
  }
}
const generators = [
  ['math', generateMathBankExam, ['basic', 'advanced', 'challenge', 'breakthrough']],
  ['english', generateEnglishBankExam, ['basic', 'advanced', 'challenge']]
];
for (const [kind, generate, tiers] of generators) {
  for (let grade = 1; grade <= 12; grade++) {
    for (const tier of tiers) {
      for (let n = 1; n <= 500; n++) {
        const bank = {};
        checkPaper(kind, bank, generate(grade, tier, n, bank));
      }
    }
  }
}
assert.ok(totals.quick.papers >= 2450);
assert.equal(totals.math.papers, 24000);
assert.equal(totals.english.papers, 18000);
assert.ok(totals.quick.questions >= 14700 && totals.math.questions >= 336000 && totals.english.questions >= 256500);
console.table(totals);
