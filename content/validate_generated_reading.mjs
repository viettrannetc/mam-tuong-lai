// Enumerate generated papers. These checks exercise the presentation and scoring
// contract. They cannot certify the reasoning behind an answer key.
import assert from 'node:assert/strict';
import {generateMathBankExam} from '../dist/math-exam-gen.js';
import {generateEnglishBankExam} from '../dist/english-exam-gen.js';
import {generateTopicQuickCheck, topicQuickCheckCount} from '../dist/topic-quick-checks.js';
import {answerCorrect} from '../dist/course-core.js';
import {solutionText, reviewFields} from '../dist/question-reading.js';
import {questionPicture} from '../dist/question-pictures.js';
import {course} from '../dist/course-data.js';
import {allGrades} from '../dist/all-grades-data.js';
import {englishCourse} from '../dist/english-data.js';

const totals = {};
const covered = new Set();
const illustrated = [
  [/^Hộp có \d+ viên bi đỏ, \d+ viên bi xanh và \d+ viên bi vàng\. Em nhắm mắt/, 'groups'],
  [/^Túi có 10 viên bi đỏ, 10 viên bi xanh, 10 viên bi vàng và 10 viên bi trắng\./, 'groups'],
  [/^Mỗi quyển vở có cùng một giá\./, 'notebooks'],
  [/^Cô có \d+ quyển vở và \d+ chiếc bút\. Cô muốn chia hết/, 'groups'],
  [/^Một nhóm \d+ người thợ làm xong một công việc trong/, 'groups'],
  [/^Lan viết các số lẻ từ 1 vào bảng/, 'zigzag'],
  [/viết thêm chữ số 0 vào giữa hai chữ số/, 'insert-zero'],
  [/^Bốn ghế đặt quanh/, 'seats'],
  [/^Một người đi bộ từ A lên đỉnh dốc B/, 'hill'],
  [/^Một xe máy đi từ A với vận tốc .*một ô tô xuất phát/, 'groups'],
  [/^Trên bàn cờ ô vuông [34] × /, 'kings'],
  [/^Mỗi hạt trên dây được ghi một số/, 'groups'],
  [/^Một tháp gạch xếp /, 'stairs'],
  [/^Một đoàn tàu .*cây cầu/, 'bridge'],
  [/^Ba chuông cùng reo/, 'clock'],
  [/^Hai đèn vừa cùng chớp/, 'clock'],
  [/^Lan có một số nhãn vở\. Lần đầu/, 'flow'],
  [/^Buổi sáng cửa hàng bán 1\//, 'grid'],
  [/^Một khối có \d+ bạn thích Toán/, 'sets'],
];
function inspectIllustration(q,stats){
  const html=questionPicture(q),worked=questionPicture(q,true);
  if(q.listen || q.listeningOnly)assert.equal(html,'',q.id);
  if(html)stats.sketches++;
  if(q.image&&!q.image.includes('assets/english-grades/')){
    stats.images++;
    assert.equal(html,'',q.id);
  }
  assert.doesNotMatch(html+worked,/undefined|\bNaN\b|\[object Object\]|\$\{/,q.id);
  if(!q.mathBankExam)return;
  for(const [pattern,kind] of illustrated){
    if(!pattern.test(q.prompt))continue;
    covered.add(pattern);
    assert.ok(html.includes(`data-sketch="${kind}"`),q.id+' '+q.prompt);
  }
  const s=q.prompt;
  assert.doesNotMatch(s+q.solution,/\d+[.,]\d{7,}/,q.id);
  if(q.grade<=5)assert.doesNotMatch(s,/(?:^|[\s(])[-−]\d+/u,q.id);
  if(/^(?:Hộp có \d+ viên bi đỏ, \d+ viên bi xanh và \d+ viên bi vàng\. Em nhắm mắt|Túi có 10 viên bi đỏ, 10 viên bi xanh, 10 viên bi vàng và 10 viên bi trắng\.)/u.test(s)){
    const nums=s.match(/\d+/g).map(Number), target=nums.pop();
    // Enumerate all possible draws up to the first guaranteed success.
    let lastFailure=0;
    function take(i,total){
      if(i===nums.length){lastFailure=Math.max(lastFailure,total);return;}
      for(let n=0;n<=nums[i] && n<target;n++)take(i+1,total+n);
    }
    take(0,0);
    assert.ok(nums.some(n=>n>=target)&&answerCorrect(q,[String(lastFailure+1)]),q.id);
    assert.equal(html.match(/<circle /gu).length,nums.reduce((a,b)=>a+b),q.id);
    assert.equal(worked.match(/<circle /gu).length,lastFailure,q.id);
    assert.ok(!html.includes('Nếu lấy thêm')&&worked.includes('Nếu lấy thêm'),q.id);
  }
  let m;
  if(s.includes('viết thêm chữ số 0 vào giữa hai chữ số')){
    const factor=Number(s.match(/gấp (\d+) lần/u)[1]);
    const [key]=q.answers.map(Number);
    assert.equal(q.method,'place',q.id);
    assert.ok(q.refs.some(r=>r.route==='reasoning/5/6'),q.id);
    assert.equal(Number(String(key)[0]+'0'+String(key)[1]),factor*key,q.id);
    assert.equal((html.match(/<rect /gu)||[]).length,5,q.id);
  }
  if(/^(Vòi 1 cần|Mở cả hai vòi|Đội 1 cần|Máy in A cần|Hai người cùng làm một công việc)/u.test(s)){
    assert.equal(q.method,'unit',q.id);
    if(q.grade===5)assert.equal(q.refs[0]?.route,'learn/G05T07/2',q.id);
  }
  if(s.startsWith('Mỗi quyển vở có cùng một giá.')){
    const [a,cost,b]=s.match(/\d+/g).map(Number);
    const unit=s.includes('nghìn đồng')?'nghìn đồng':'đồng';
    const total=Number(q.answers[0]);
    assert.ok(Number.isInteger(cost/a)&&a*total===cost*b&&answerCorrect(q,[String(total)]),q.id);
    assert.equal(html.match(/<rect /gu)?.length,a+b,q.id);
    assert.ok(html.includes(`${b} quyển hết ? ${unit}`)&&!html.includes(`giá ${cost/a} ${unit}`),q.id);
    assert.equal(html.includes('nghìn đồng'),unit==='nghìn đồng',q.id);
    assert.ok(worked.includes(`${b} quyển hết ${total} ${unit}`),q.id);
  }
  if(s.startsWith('Cô có ')&&s.includes('chiếc bút. Cô muốn chia hết')){
    const [a,b]=s.match(/\d+/g).map(Number);
    const possible=Array.from({length:Math.min(a,b)},(_,i)=>i+1).filter(k=>!(a%k||b%k));
    assert.ok(answerCorrect(q,[String(possible.at(-1))]),q.id);
    assert.ok(html.includes(`${a} quyển`)&&html.includes(`${b} chiếc`),q.id);
  }
  if(/^Một nhóm \d+ người thợ làm xong một công việc trong/u.test(s)){
    const [a,days,b]=s.match(/\d+/g).map(Number);
    const result=Number(q.answers[0]);
    assert.ok(result>0&&result<days&&Number.isInteger(result)&&a*days===b*result,q.id);
    assert.ok(html.includes(`${a} người`)&&html.includes(`${b} người`)&&html.includes(`${days} ngày`)&&html.includes('? ngày'),q.id);
  }
  if((m=s.match(/^Lan có một số nhãn vở.*thêm (\d+) nhãn.*còn (\d+) nhãn/))){
    assert.ok(+m[2]>0&&answerCorrect(q,[String(2*(+m[1]+ +m[2]))]),q.id);
  }
  if((m=s.match(/^Buổi sáng cửa hàng bán 1\/(\d+).*thêm (\d+) kg.*còn (\d+) kg/))){
    const original=(+m[2]+ +m[3])*m[1]/(m[1]-1);
    assert.ok(+m[3]>0&&Number.isInteger(original)&&answerCorrect(q,[String(original)]),q.id);
  }
  if((m=s.match(/^Một xe máy đi từ A với vận tốc (\d+) km\/h\. Sau (\d+) phút, một ô tô .*vận tốc (\d+) km\/h/))){
    const [,v1,min,v2]=m.map(Number), ac=v1*min*v2/(60*(v2-v1));
    const cd=+q.answers[0];
    assert.ok(Math.abs(ac/v1-(ac+2*cd)/v2)<1e-9,q.id);
  }
  if((m=s.match(/^Lan viết các số lẻ .*Số (\d+) nằm ở hàng/)))assert.ok(answerCorrect(q,[String(Math.ceil((+m[1]+1)/8))]),q.id);
  if(!q.image?.startsWith('data:image/svg+xml'))return;
  const svg=decodeURIComponent(q.image.slice(q.image.indexOf(',')+1));
  assert.doesNotMatch(svg,/undefined|\bNaN\b|\$\{/,q.id);
  if((m=s.match(/hai góc kề bù.*Một góc bằng (\d+)°/u))){
    const ray=svg.match(/<line x1="160" y1="146" x2="([\d.]+)" y2="([\d.]+)"/);
    assert.ok(ray,q.id);
    const degrees=Math.atan2(146-ray[2],ray[1]-160)*180/Math.PI;
    assert.ok(Math.abs(degrees-m[1])<0.01&&answerCorrect(q,[String(180-m[1])]),q.id);
  }
  if((m=s.match(/^Xếp (\d+) khối lập phương cạnh .*thành một hàng/)))assert.equal((svg.match(/<rect /g)||[]).length,+m[1],q.id);
  if((m=s.match(/^Cho (\d+) điểm trên đường thẳng/)))assert.equal((svg.match(/<circle /g)||[]).length,+m[1],q.id);
  if((m=s.match(/^Một hình vuông cạnh (\d+) cm .*bỏ một ô ở hàng trên/)))assert.equal((svg.match(/<rect /g)||[]).length,m[1]**2,q.id);
  if(/tứ giác (?:BMNC|AEGD)|tam giác DNP/.test(s)){
    const areas=[...svg.matchAll(/<polygon points="([^"]+)"/g)].map(([,list])=>{
      const pts=list.split(' ').map(p=>p.split(',').map(Number));
      return Math.abs(pts.reduce((a,[x,y],i)=>{const [u,v]=pts[(i+1)%pts.length];return a+x*v-y*u;},0))/2;
    });
    const total=Number(s.match(/diện tích (?:bằng )?(\d+) cm²/)[1]);
    const fraction=areas.at(-1)/(areas.length===1?208*124:areas[0]);
    assert.ok(Math.abs(fraction*total-Number(q.answers[0]))<1e-8,`${q.id} shaded area ${s}`);
  }
}
function checkPaper(kind, bank, paper) {
  const stats = totals[kind] ??= {papers:0, questions:0, sketches:0, images:0};
  stats.papers++;
  assert.ok(paper.ids.length, `${kind} empty paper`);
  for (const id of paper.ids) {
    const q = bank[id];
    inspectIllustration(q,stats);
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
for(const [rx] of illustrated)assert.ok(covered.has(rx),'Missing generated family '+rx);
console.table(totals);
