import {stories,storyOpening,moreExamples} from './story-opening.js';
import {lessonPicture,conceptPicture} from './question-pictures.js';
import {visualGuide} from './visual-guide.js';
import {skillsByGrade} from './reasoning-data.js';
import {REASONING_RICH_G56} from './reasoning-rich-g56.js';
import {REASONING_RICH_OTHER} from './reasoning-rich-all.js';
export const REASONING_RICH_ALL = {...REASONING_RICH_G56, ...REASONING_RICH_OTHER};

const levels = ['Cơ bản', 'Vận dụng', 'Nâng cao', 'Thử thách'];
export const introWeeks = [1, 10, 4, 12, 20, 26, 30];
const courseTitle = 'Rèn luyện tư duy nâng cao';
export const reasoningRoute = grade => 'reasoning/' + grade;
const reasoningCurriculumRefs = {
  'LOG-5-0': {route: 'learn/G05T01/2', note: 'Vận dụng tách đoạn và đếm chữ số trong bài toán tự nhiên'},
  'LOG-5-1': {route: 'learn/G05T14/2', note: 'Đọc đúng dữ kiện ràng buộc và loại trừ trường hợp không khớp'},
  'LOG-5-2': {route: 'learn/G05T01/2', note: 'Tính ngược từ kết quả cuối với phân số và phần trăm'},
  'LOG-5-3': {route: 'learn/G05T12/2', note: 'Đếm mặt lộ ra và diện tích toàn phần khi ghép hình hộp/lập phương'},
  'LOG-5-4': {route: 'learn/G05T09/1', note: 'Quan hệ thay đổi kích thước và diện tích hình phẳng'},
  'LOG-5-5': {route: 'learn/G05T08/1', note: 'Bài toán tỉ số phần trăm và tìm toàn thể (giá gốc)'},
  'LOG-5-6': {route: 'learn/G05T07/2', note: 'Chia trường hợp và đếm đủ cấu hình không sót, không lặp'},
  'LOG-6-0': {route: 'learn/G06T04/1', note: 'Tìm BCNN và bài toán chu kỳ gặp lại nhỏ nhất (Toán 6)'},
  'LOG-6-1': {route: 'learn/G06T01/2', note: 'Phủ định mệnh đề “với mọi” bằng phản ví dụ (Toán 6)'},
  'LOG-6-2': {route: 'learn/G06T03/2', note: 'Phân tích thừa số nguyên tố & ước số (Toán 6 · nền Chuyên 10)'},
  'LOG-6-3': {route: 'learn/G06T01/2', note: 'Chia nhóm để tìm khi nào kết quả chắc chắn xảy ra'},
  'LOG-6-4': {route: 'learn/G06T06/1', note: 'Tính chẵn–lẻ, bất biến & quy luật số nguyên (nền Chuyên 10)'},
  'LOG-6-5': {route: 'learn/G06T02/2', note: 'Lũy thừa không âm & đánh giá cực trị rời rạc (nền Chuyên 10)'}
};
function formatReasoningSolution(grade, solution, answer) {
  const s = String(solution || '').trim();
  if ((grade !== 5 && grade !== 6) || !s || s.includes('Bước 1:')) return s;
  const parts = s.split(/\.\s+(?=[A-ZĐÂĂÊÔƠƯ0-9])/).map(x => x.trim().replace(/\.+$/, '')).filter(Boolean);
  if (parts.length <= 1) return `Bước 1: ${s.replace(/\.+$/, '')}.\nĐáp số: ${answer}.`;
  return parts.map((p, i) => `Bước ${i + 1}: ${p}.`).join('\n') + `\nĐáp số: ${answer}.`;
}
export function installReasoning(bank, methods) {
  for (const [grade, skills] of Object.entries(skillsByGrade)) {
    const g = Number(grade);
    skills.forEach((skill, slot) => {
      const id = 'LOG-' + grade + '-' + slot;
      skill.id = id;
      methods[id] = {title: skill.name, signal: skill.signal, example: skill.example,
        steps: [skill.signal, 'Thử kết quả trên từng điều kiện của đề.'], limit: 'Có thể dùng một cách khác nếu em kiểm tra được kết quả.'};
      if (id === 'LOG-6-3') {
        methods[id].steps = [
          'Ở hội chợ, mỗi vé cho em bốc một viên bi. Em phải mua vé trước và cần 4 viên cùng màu để thắng gấu bông.',
          'Thử tìm một lượt chơi chưa thắng. Mỗi màu mới có 3 viên thì chưa đủ 4. Màu nào có ít hơn 3 viên thì chỉ tính số bi có thật.',
          'Cộng số bi vừa tính. Nếu hộp còn bi, bốc thêm 1 viên thì màu vừa bốc sẽ đủ 4.'
        ];
        methods[id].limit = 'Nếu hộp chỉ có 3 viên mỗi màu thì lấy hết cũng không đủ 4 viên cùng màu.';
      }
      const baseRefs = [{route: `reasoning/${g}/${slot}`, note: `Xem lại dấu hiệu nhận biết và 3 ví dụ mẫu của kỹ năng “${skill.name}”`}];
      if (reasoningCurriculumRefs[id]) baseRefs.push(reasoningCurriculumRefs[id]);
      skill.items.forEach(({prompt, answer, solution}, index) => {
        const qid = id + '-' + index;
        bank[qid] = {id:qid, grade:g, unit:id, method:id, reasoning:true, reasoningKind:skill.kind||'answer', transfer:index >= 4,
          tier:index >= 4 ? (slot >= 5 ? 'T' : 'V') : (['C','V','N','T'][index] || 'V'), level:levels[index] || 'Bài ôn', prompt,
          labels:['Kết quả'], answers:[answer], solution:formatReasoningSolution(g, solution, answer), refs:baseRefs, why:'', hints:[skill.signal, skill.example, 'Thử đáp số của em vào dữ kiện ban đầu.']};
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
  if (skills.length === 6) {
    schedule[3].push([5,4]);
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

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fmtProse(s) {
  const lines = String(s || '').split('\n').filter(x => x.trim());
  let out = '', inList = false;
  const closeList = () => { if (inList) { out += '</ul>'; inList = false; } };
  for (const raw of lines) {
    const line = raw.trim();
    if (/^[•\-–]\s+/.test(line)) {
      if (!inList) { out += '<ul class="prose-list">'; inList = true; }
      const item = esc(line.replace(/^[•\-–]\s+/, '')).replace(/^([^:]{2,42}:)/, '<b>$1</b>');
      out += `<li>${item}</li>`;
      continue;
    }
    closeList();
    const safe = esc(line).replace(/^([^:]{2,42}:)/, '<b>$1</b>');
    const isKey = /^(Công thức|Ghi nhớ|Quy tắc vàng|Mẹo|Bước \d|Ví dụ \d)/i.test(line);
    out += `<p class="${isKey ? 'prose-callout' : ''}">${safe}</p>`;
  }
  closeList();
  return out;
}

export function reasoningPage(grade, rawSlot, attempts = []) {
  const skills = skillsByGrade[grade];
  const slot = Number(rawSlot);
  const skill = rawSlot !== undefined && skills[slot];
  const backLink = '<a class="back-link" href="#year">← Lộ trình Toán</a>';
  const section = '<div class="section-heading"><span class="eyebrow">TƯ DUY · LỚP ' + grade + '</span>';
  if (!skill) {
    const ordered = skills.map((s, i) => ({s, i, week: introWeeks[i] || 35})).sort((a, b) => a.week - b.week);
    return backLink + section + '<h1>' + courseTitle + '</h1><p>Chọn một cách nghĩ em muốn thử. Đọc ví dụ rồi giải thích bằng lời của em trước khi làm bài.</p></div>' +
      ordered.map(({s, i, week}) => `<article class="year-panel"><span class="eyebrow">TỪ TUẦN ${week}</span><h2>${esc(stories[s.id]?.title||s.name)}</h2><p>${esc(stories[s.id]?.scene||s.signal)}</p><a class="button" href="#reasoning/${grade}/${i}">Học và thực hành</a></article>`).join('');
  }
  const rich = REASONING_RICH_ALL[skill.id];
  if (rich) {
    const tierCodes = ['c', 'v', 'n', 't'];
    const tierDescs = [
      'Làm quen với một bước đầu tiên',
      'Kết hợp 2–3 bước biến đổi hoặc ràng buộc thực tế',
      'Tự chọn cách giải và kiểm tra từng điều kiện',
      'Thử thêm một bài khó khi em đã sẵn sàng',
    ];
    const valueSection = `<section class="year-panel pilot-value-section">
      <div class="pilot-section-head"><div><span class="eyebrow">TỔNG QUAN KỸ NĂNG TƯ DUY</span><h2>Thử một ví dụ</h2></div><span class="logic-sub-pill">Mở rộng tự chọn</span></div>
      <div class="pilot-core-idea"><h3>Ý chính</h3><p>${esc(rich.coreIdea)}</p></div>
   ${visualGuide(skill.id,rich)}
      <div class="pilot-apply-wrap"><h3>🚀 Áp dụng vào đâu?</h3><div class="pilot-apply-grid"><article class="pilot-apply-card pilot-apply-math"><h4>📐 Trong Toán học</h4><ul>${rich.applications.math.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article><article class="pilot-apply-card pilot-apply-real"><h4>🌍 Ứng dụng thực tế</h4><ul>${rich.applications.realWorld.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article></div></div>
    </section>`;
    const lessonsSection = `<section class="pilot-lessons-section"><div class="pilot-section-head"><div><span class="eyebrow">HƯỚNG DẪN CHI TIẾT (${rich.lessons.length} PHẦN)</span><h2>Từng bước và ví dụ</h2></div><p class="small">Chọn tên một phần để đọc.</p></div><div class="lesson-accordion-list">${rich.lessons.map((l, i) => `<details class="lesson-accordion"><summary class="lesson-accordion-bar"><span class="lesson-num-pill">PHẦN ${i + 1}</span><div class="lesson-bar-main"><h3>${esc(l.title)}</h3></div><span class="lesson-bar-status"><span class="lesson-open-lbl">Mở xem ⌄</span><span class="lesson-close-lbl">Thu gọn ⌃</span></span></summary><div class="lesson-accordion-body"><div class="lesson-body-block"><h4>1. Nguyên tắc &amp; Cách hiểu</h4>${conceptPicture(skill.id,i)}<div class="theory-prose">${fmtProse(l.body)}</div></div><div class="lesson-body-block"><h4>2. Ví dụ mẫu từng bước</h4><div class="course-worked">${fmtProse(l.example)}</div>${lessonPicture(skill.id,i)}</div><div class="theory-trap"><h4>Chỗ dễ nhầm</h4>${fmtProse(l.trap)}</div></div></details>`).join('')}</div></section>`;
    const groups = [['home', '🏠 Trong nhà'], ['road', '🚶 Trên đường đi học'], ['school', '🏫 Ở trường']].map(([key, label]) => ({key, label, items: rich.lifeQuestions.filter(x => x.place === key)})).filter(g => g.items.length);
    let qIdx = 0;
    const lifeSection = `<section class="year-panel pilot-life-section"><span class="eyebrow">VẬN DỤNG THỰC TẾ MỖI NGÀY</span><h2>Thử ở nhà và ở trường</h2><p class="small" style="margin:-4px 0 14px">Chọn một câu. Nói cách làm của em và kiểm tra lại bằng một ví dụ.</p><div class="life-groups-grid">${groups.map(g => `<article class="life-group-card life-${g.key}"><h3>${g.label}</h3><ol class="life-q-list" start="${qIdx + 1}">${g.items.map(it => { qIdx++; return `<li>${esc(it.q)}</li>`; }).join('')}</ol></article>`).join('')}</div></section>`;
    const practiceSection = `<section class="pilot-practice-section"><div class="pilot-section-head"><div><span class="eyebrow">THỰC HÀNH 4 MỨC · CÓ GỢI Ý &amp; LỜI GIẢI CHI TIẾT</span><h2>Em tự làm (${levels.length} mức)</h2></div></div><div class="tier-accordion-list">${levels.map((lv, i) => {
      const qid = `${skill.id}-${i}`;
      const item = skill.items[i];
      const last = attempts.filter(a => a.q === qid).at(-1);
      const status = last ? (last.correct ? '✓ Đã làm đúng' : 'Cần xem lại') : 'Chưa làm';
      return `<details class="tier-accordion tier-${tierCodes[i]}" ><summary class="tier-accordion-bar"><span class="pill tier-pill-${tierCodes[i]}">${lv}</span><div class="tier-bar-main"><h3>Mức ${lv}</h3><p>${tierDescs[i]}</p></div><span class="tier-bar-stat">${status}</span></summary><div class="tier-accordion-body"><a class="year-question-link" href="#solve/${qid}"><b>${lv[0]}</b><span>${esc(item?.prompt || '')}<small class="course-last">${status}${last?.assisted ? ' · Có hỗ trợ' : ''}</small></span><span>Làm bài →</span></a></div></details>`;
    }).join('')}</div></section>`;
    const subject = `Tư duy lớp ${grade}` + (skill.id==='LOG-6-3'?'':` · ${skill.name}`);
    return backLink + storyOpening(skill.id,subject) + moreExamples(skill.id,valueSection) + lessonsSection + practiceSection + `<details class="story-more"><summary>Thử thêm ở nhà và ở trường</summary>${lifeSection}</details>`;
  }
  return backLink + section + '<h1>' + esc(skill.name) + '</h1></div>' +
    `<article class="year-panel"><h2>Khi nào dùng cách nghĩ này?</h2><p>${esc(skill.signal)}</p><div class="course-worked"><b>Ví dụ minh họa từng bước</b><p>${esc(skill.example).replace(/\n/g, '<br>')}</p>${workedDiagram(grade,slot)}</div></article>
    <section class="year-panel"><h2>Em tự làm (4 mức)</h2><div class="test-level-links">${levels.map((name,i)=>`<a class="button secondary" href="#solve/${skill.id}-${i}">${name}</a>`).join('')}</div></section>`;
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

