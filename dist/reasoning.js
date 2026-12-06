import {skillsByGrade} from './reasoning-data.js';

const levels = ['Cơ bản', 'Vận dụng', 'Nâng cao', 'Thử thách'];
export const introWeeks = [1, 10, 4, 12, 20, 26, 30];
const courseTitle = 'Rèn luyện tư duy nâng cao';
export const reasoningRoute = grade => 'reasoning/' + grade;
export function installReasoning(bank, methods) {
  for (const [grade, skills] of Object.entries(skillsByGrade)) {
    skills.forEach((skill, slot) => {
      const id = 'LOG-' + grade + '-' + slot;
      skill.id = id;
      methods[id] = {title: skill.name, signal: skill.signal, example: skill.example,
        steps: [skill.signal, 'Thử kết quả trên từng điều kiện của đề.'], limit: 'Có thể dùng một cách khác nếu em kiểm tra được kết quả.'};
      skill.items.forEach(({prompt, answer, solution}, index) => {
        const qid = id + '-' + index;
        bank[qid] = {id:qid, grade:Number(grade), unit:id, method:id, reasoning:true, reasoningKind:skill.kind||'answer', transfer:index >= 4,
          tier:index >= 4 ? (slot >= 5 ? 'T' : 'V') : (['C','V','N','T'][index] || 'V'), level:levels[index] || 'Bài ôn', prompt,
          labels:['Kết quả'], answers:[answer], solution, why:'', hints:[skill.signal, skill.example, 'Thử đáp số của em vào dữ kiện ban đầu.']};
      });
    });
  }
}

export function reviewMix(grade, milestone) {
  const skills = skillsByGrade[grade];
  const schedule = [[[0,4]], [[1,4]], [[0,5]], [[1,5]], []];
  if (skills.length > 2) {
    schedule[0].push([2,4]);
    schedule[1].push([3,4]);
    schedule[grade === 4 ? 4 : 2].push([4,4]);
  }
  if (skills.length >= 7) {
    schedule[2].push([6,4]);
    schedule[3].push([5,4], [6,5]);
    if (grade === 4) schedule[4].push([5,5]);
  }
  return (schedule[milestone] || []).map(([slot,index]) => skills[slot].id + '-' + index);
}

function workedDiagram(grade, slot) {
  if (grade === 4 && slot === 1) return '<figure><svg viewBox="0 0 260 105" width="260" style="max-width:100%" role="img" aria-label="Hai hình vuông cạnh ba ghép thành hình chữ nhật dài sáu"><rect x="30" y="12" width="74" height="74" fill="#c3e6df"/><rect x="104" y="12" width="74" height="74" fill="#f8d59b"/><rect x="30" y="12" width="148" height="74" fill="none" stroke="#174c3c" stroke-width="3"/><path d="M104 12v74" stroke="#174c3c" stroke-dasharray="4 4"/><text x="61" y="103">3</text><text x="138" y="103">3</text><text x="10" y="55">3</text></svg><figcaption>Nét đứt là cạnh chung. Hãy lần theo đường bao bằng ngón tay.</figcaption></figure>';
  if (grade === 4 && slot === 0) return '<p class="course-worked" aria-label="Đi ngược từ 15, cộng 3 được 18 rồi chia 2 được 9">15 → cộng 3 → 18 → chia 2 → 9</p>';
  return '';
}

export function reasoningPage(grade, rawSlot) {
  const skills = skillsByGrade[grade];
  const slot = Number(rawSlot);
  const skill = rawSlot !== undefined && skills[slot];
  const section = '<div class="section-heading"><span class="eyebrow">TOÁN · LỚP ' + grade + '</span>';
  if (!skill) {
    const ordered = skills.map((s, i) => ({s, i, week: introWeeks[i] || 35})).sort((a, b) => a.week - b.week);
    return section + '<h1>' + courseTitle + '</h1><p>Mục tiêu: rèn cách phân tích đề, lập luận ngược, chia trường hợp và tự kiểm tra để giải tốt các bài toán khó và đề thi chuyên.</p></div>' +
      ordered.map(({s, i, week}) => `<article class="year-panel"><span class="eyebrow">TỪ TUẦN ${week}</span><h2>${s.name}</h2><p>${s.signal}</p><a class="button" href="#reasoning/${grade}/${i}">Học và thực hành</a></article>`).join('');
  }
  return section + '<h1>' + skill.name + '</h1></div>' +
    `<article class="year-panel"><h2>Khi nào dùng cách nghĩ này?</h2><p>${skill.signal}</p><div class="course-worked"><b>Ví dụ minh họa từng bước</b><p>${skill.example.replace(/\n/g, '<br>')}</p>${workedDiagram(grade,slot)}</div></article>
    <section class="year-panel"><h2>Em tự làm (4 mức)</h2><div class="test-level-links">${levels.map((name,i)=>`<a class="button secondary" href="#solve/${skill.id}-${i}">${name}</a>`).join('')}</div></section><a href="#reasoning/${grade}">← Các kỹ năng lớp ${grade}</a>`;
}

export function reasoningEvidence(grade, attempts) {
  const skills = skillsByGrade[grade] || [];
  const distinct = xs => new Set(xs.map(x => x.q)).size;
  const rows = skills.map((s, i) => {
    const kind = s.kind === 'cases' ? 'cases' : 'answer';
    const all = attempts.filter(a => a.unit === s.id && a.values.some(v => v.trim()));
    const practice = all.filter(a => a.mode === 'practice');
    const held = all.filter(a => a.mode === 'review');
    const independent = held.filter(a => a.correct && a.fresh && !a.assisted);
    const delayed = independent.some(a => practice.some(p => a.at - p.at >= 7 * 86400000));
    const solvedPractice = practice.some(a => a.correct && !a.assisted);
    const solvedAssisted = all.some(a => a.correct && a.assisted);
    const label = kind === 'cases'
      ? (delayed ? 'Tự xét đủ các cách ở câu mới sau ≥ 7 ngày'
        : independent.length ? 'Đã xét đủ các cách ở câu mới (mốc ôn)'
        : solvedPractice ? 'Đã tự xét đủ các cách khi luyện'
        : solvedAssisted ? 'Xét đủ các cách khi có hỗ trợ'
        : all.length ? 'Chưa xét đủ các cách, cần rà lại trường hợp' : 'Chưa có bài làm')
      : (delayed ? 'Tự tìm được đáp án ở câu mới sau ≥ 7 ngày'
        : independent.length ? 'Đã tìm được đáp án ở câu mới (mốc ôn)'
        : solvedPractice ? 'Đã tự tìm được đáp án khi luyện'
        : solvedAssisted ? 'Tìm được đáp án khi có hỗ trợ'
        : all.length ? 'Chưa tìm ra đáp án đúng, cần luyện thêm' : 'Chưa có bài làm');
    return {s, i, kind, all, practice, held, independent, solvedPractice, solvedAssisted, label};
  });
  const answerRows = rows.filter(r => r.kind === 'answer');
  const caseRows = rows.filter(r => r.kind === 'cases');
  const doneCount = xs => xs.filter(r => r.independent.length || r.solvedPractice).length;
  const reviewCount = xs => xs.filter(r => r.independent.length).length;
  return `<section class="year-panel"><h2>Tiến bộ suy luận · Lớp ${grade}</h2><div class="course-result-strip"><div><b>Tìm được đáp án</b><p>${doneCount(answerRows)}/${answerRows.length} kỹ năng tự tìm đúng (${reviewCount(answerRows)} ở mốc ôn)</p></div><div><b>Đã xét đủ các cách</b><p>${doneCount(caseRows)}/${caseRows.length} kỹ năng tự xét đủ (${reviewCount(caseRows)} ở mốc ôn)</p></div><div><b>Lưu ý cho ba mẹ</b><p>Mục Xét đủ các cách đối chiếu theo tổng số cách đúng, chưa tự chấm lời giải tự luận.</p></div></div>${rows.map(({s, i, kind, practice, held, independent, label}) =>
    `<div class="course-history"><span class="pill">${kind === 'cases' ? 'Xét đủ các cách' : 'Tìm đáp án'}</span> <a href="#reasoning/${grade}/${i}"><b>${s.name}</b></a><p>${label}</p><small>Đã thử ${distinct(practice)}/4 mức · Đúng lần đầu, tự làm ở mốc ôn: ${distinct(independent)}/${distinct(held)} câu đã thử</small></div>`
  ).join('')}<p class="small">Lượt lặp hoặc có mở hỗ trợ được giữ trong lịch sử. Tiến bộ lưu trên trình duyệt này.</p></section>`;
}

