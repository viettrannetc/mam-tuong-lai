// Deterministic 10-set quick-check generator for ALL 12 grades: Math (173 topics) and English (72 topics).
import {allGrades} from './all-grades-data.js';
import {course} from './course-data.js';
import {englishCourse} from './english-data.js';
import {ENGLISH_QUICK_POOL} from './english-quick-pool.js';

const SUP = s => String(s).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);

function mulberry32(seed) {
 let a = seed >>> 0;
 return function () {
  a |= 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
 };
}

function hashStr(s) {
 let h = 2166136261;
 for (let i = 0; i < s.length; i++) {
  h ^= s.charCodeAt(i);
  h = Math.imul(h, 16777619);
 }
 return h >>> 0;
}

function shuffle(arr, rng) {
 const copy = [...arr];
 for (let i = copy.length - 1; i > 0; i--) {
  const j = Math.floor(rng() * (i + 1));
  [copy[i], copy[j]] = [copy[j], copy[i]];
 }
 return copy;
}

function makeG06T02Items(setNo) {
 const n = Math.max(1, Math.min(10, Number(setNo) || 1));
 const idx = n - 1;
 const base = `QC-G06T02-${n}`;

 // Q1 (Cơ bản · Bài 1): Tính giá trị biểu thức lũy thừa cơ bản + quy ước a^0 = 1
 const q1Specs = [
  [2, 3, 3, 2, '+'],
  [2, 4, 3, 2, '−'],
  [5, 2, 2, 3, '+'],
  [3, 3, 4, 2, '−'],
  [4, 2, 2, 4, '+'],
  [2, 5, 5, 2, '−'],
  [3, 3, 2, 3, '+'],
  [6, 2, 2, 4, '−'],
  [2, 4, 5, 0, '+'],
  [3, 3, 7, 0, '−'],
 ];
 const [a1, e1, b1, f1, op1] = q1Specs[idx];
 const v1a = a1 ** e1, v1b = b1 ** f1;
 const ans1 = op1 === '+' ? v1a + v1b : v1a - v1b;
 const q1 = {
  id: `${base}-1`,
  unit: 'G06T02',
  grade: 6,
  tier: 'C',
  level: 'Cơ bản',
  method: 'group',
  topicQuickCheck: true,
  prompt: `Tính giá trị của biểu thức ${a1}${SUP(e1)} ${op1} ${b1}${SUP(f1)}.`,
  labels: ['Kết quả'],
  answers: [String(ans1)],
  hints: [
   `Tính riêng từng lũy thừa trước: ${a1}${SUP(e1)} và ${b1}${SUP(f1)}.`,
   `Nhớ bản chất lũy thừa: aⁿ là nhân n thừa số a (và a⁰ = 1 với a ≠ 0).`,
   `Ta có ${a1}${SUP(e1)} = ${v1a} và ${b1}${SUP(f1)} = ${v1b}.`,
  ],
  solution: [
   `Bước 1: Tính từng lũy thừa: ${a1}${SUP(e1)} = ${v1a}; ${b1}${SUP(f1)} = ${v1b}${f1 === 0 ? ' (vì mọi số khác 0 mũ 0 đều bằng 1)' : ''}.`,
   `Bước 2: Thực hiện phép ${op1 === '+' ? 'cộng' : 'trừ'}: ${v1a} ${op1} ${v1b} = ${ans1}.`,
  ].join('\n'),
  why: 'Kiểm tra hiểu đúng định nghĩa lũy thừa và tránh nhầm aⁿ thành a × n.',
  refs: [
   {route: 'learn/G06T02/0', note: 'Ôn định nghĩa lũy thừa aⁿ và quy ước a⁰ = 1'},
  ],
 };

 // Q2 (Cơ bản · Bài 1): Nhân/chia cùng cơ số rồi tính giá trị
 const q2Specs = [
  [2, 5, 2, 4],
  [3, 4, 2, 3],
  [2, 6, 3, 5],
  [5, 3, 2, 3],
  [2, 4, 4, 5],
  [3, 5, 1, 4],
  [4, 3, 2, 3],
  [2, 7, 2, 5],
  [5, 4, 1, 3],
  [3, 4, 3, 4],
 ];
 const [b2, m2, k2, p2] = q2Specs[idx];
 const exp2 = m2 + k2 - p2;
 const ans2 = b2 ** exp2;
 const q2 = {
  id: `${base}-2`,
  unit: 'G06T02',
  grade: 6,
  tier: 'C',
  level: 'Cơ bản',
  method: 'group',
  topicQuickCheck: true,
  prompt: `Viết ${b2}${SUP(m2)} × ${b2}${SUP(k2)} : ${b2}${SUP(p2)} thành một lũy thừa cơ số ${b2} rồi tính giá trị.`,
  labels: ['Giá trị'],
  answers: [String(ans2)],
  hints: [
   `Các lũy thừa đều có cùng cơ số ${b2}.`,
   `Nhân cùng cơ số → CỘNG số mũ; chia cùng cơ số → TRỪ số mũ.`,
   `Số mũ sau khi rút gọn là ${m2} + ${k2} − ${p2} = ${exp2}.`,
  ],
  solution: [
   `Bước 1: Giữ nguyên cơ số ${b2}, áp dụng quy tắc nhân/chia cùng cơ số:`,
   `${b2}${SUP(m2)} × ${b2}${SUP(k2)} : ${b2}${SUP(p2)} = ${b2}${SUP(m2 + k2)} : ${b2}${SUP(p2)} = ${b2}${SUP(exp2)}.`,
   `Bước 2: Tính giá trị: ${b2}${SUP(exp2)} = ${ans2}.`,
  ].join('\n'),
  why: 'Luyện thành thạo quy tắc aᵐ × aⁿ = aᵐ⁺ⁿ và aᵐ : aⁿ = aᵐ⁻ⁿ mà không tính số lớn.',
  refs: [
   {route: 'learn/G06T02/0', note: 'Ôn quy tắc nhân/chia hai lũy thừa cùng cơ số'},
  ],
 };

 // Q3 (Cơ bản · Bài 2): Thứ tự phép tính không ngoặc (Lũy thừa -> Nhân/Chia -> Cộng/Trừ)
 const q3Specs = [
  [5, '+', 3, 2, 2],
  [40, '−', 2, 3, 2],
  [12, '+', 4, 2, 3],
  [60, '−', 3, 2, 4],
  [7, '+', 2, 5, 2],
  [55, '−', 4, 3, 2],
  [18, '+', 5, 2, 2],
  [75, '−', 2, 5, 2],
  [9, '+', 3, 3, 2],
  [90, '−', 5, 2, 4],
 ];
 const [c3, op3, k3, b3, e3] = q3Specs[idx];
 const pow3 = b3 ** e3;
 const prod3 = k3 * pow3;
 const ans3 = op3 === '+' ? c3 + prod3 : c3 - prod3;
 const q3 = {
  id: `${base}-3`,
  unit: 'G06T02',
  grade: 6,
  tier: 'C',
  level: 'Cơ bản',
  method: 'group',
  topicQuickCheck: true,
  prompt: `Tính giá trị của biểu thức ${c3} ${op3} ${k3} × ${b3}${SUP(e3)}.`,
  labels: ['Kết quả'],
  answers: [String(ans3)],
  hints: [
   'Biểu thức không có ngoặc: ưu tiên Lũy thừa trước, rồi Nhân/Chia, cuối cùng Cộng/Trừ.',
   `Tính ${b3}${SUP(e3)} = ${pow3} trước, tuyệt đối không ${op3 === '+' ? 'cộng' : 'trừ'} ${c3} với ${k3} trước!`,
   `Tiếp theo tính ${k3} × ${pow3} = ${prod3}.`,
  ],
  solution: [
   `Bước 1 (Lũy thừa trước): ${b3}${SUP(e3)} = ${pow3}.`,
   `Bước 2 (Nhân trước ${op3 === '+' ? 'cộng' : 'trừ'}): ${k3} × ${pow3} = ${prod3}.`,
   `Bước 3 (Cộng/trừ cuối cùng): ${c3} ${op3} ${prod3} = ${ans3}.`,
  ].join('\n'),
  why: 'Chống lỗi kinh điển cộng/trừ trước khi tính lũy thừa và phép nhân.',
  refs: [
   {route: 'learn/G06T02/1', note: 'Ôn thứ tự ưu tiên: Lũy thừa → Nhân/Chia → Cộng/Trừ'},
   {route: 'learn/G06T02/0', note: 'Ôn tính giá trị lũy thừa cơ bản'},
  ],
 };

 // Q4 (Vận dụng · Bài 2): Thứ tự phép tính có ngoặc tròn và ngoặc vuông
 const q4Specs = [
  [100, 40, 7, 4, 2, 2],
  [120, 50, 8, 4, 2, 2],
  [90, 35, 6, 3, 2, 3],
  [150, 60, 9, 5, 2, 3],
  [85, 45, 7, 5, 3, 4],
  [110, 55, 10, 7, 2, 5],
  [130, 70, 8, 3, 2, 2],
  [95, 50, 9, 6, 2, 4],
  [140, 80, 11, 6, 2, 3],
  [160, 90, 10, 5, 2, 3],
 ];
 const [A4, B4, x4, y4, e4, m4] = q4Specs[idx];
 const diff4 = x4 - y4;
 const pow4 = diff4 ** e4;
 const prod4 = pow4 * m4;
 const br4 = B4 - prod4;
 const ans4 = A4 - br4;
 const q4 = {
  id: `${base}-4`,
  unit: 'G06T02',
  grade: 6,
  tier: 'V',
  level: 'Vận dụng',
  method: 'group',
  topicQuickCheck: true,
  prompt: `Tính giá trị của biểu thức ${A4} − [${B4} − (${x4} − ${y4})${SUP(e4)} × ${m4}].`,
  labels: ['Kết quả'],
  answers: [String(ans4)],
  hints: [
   'Bóc ngoặc từ trong ra ngoài: ngoặc tròn ( ) trước, rồi ngoặc vuông [ ].',
   `Trong ngoặc tròn: ${x4} − ${y4} = ${diff4}, sau đó tính lũy thừa ${diff4}${SUP(e4)} = ${pow4}.`,
   `Nhân ${pow4} × ${m4} = ${prod4} trước khi lấy ${B4} trừ đi.`,
  ],
  solution: [
   `Bước 1 (Ngoặc tròn): ${x4} − ${y4} = ${diff4}.`,
   `Bước 2 (Lũy thừa): ${diff4}${SUP(e4)} = ${pow4}.`,
   `Bước 3 (Nhân trước trừ trong ngoặc vuông): ${pow4} × ${m4} = ${prod4}.`,
   `Bước 4 (Ngoặc vuông): ${B4} − ${prod4} = ${br4}.`,
   `Bước 5 (Ngoài ngoặc): ${A4} − ${br4} = ${ans4}.`,
  ].join('\n'),
  why: 'Rèn thói quen tách từng dòng, bóc ngoặc ( ) → [ ] và giữ đúng thứ tự lũy thừa → nhân → trừ.',
  refs: [
   {route: 'learn/G06T02/1', note: 'Ôn quy tắc bóc 3 lớp ngoặc ( ) → [ ] → { } và ví dụ mẫu'},
  ],
 };

 // Q5 (Vận dụng · Bài 3): Tìm số tự nhiên n hoặc x từ phương trình lũy thừa
 const q5Specs = [
  {kind: 'exp', k: 1, base: 2, target: 32, ans: 5},
  {kind: 'exp', k: 3, base: 2, target: 48, ans: 4},
  {kind: 'base', shift: 1, exp: 3, target: 27, ans: 4},
  {kind: 'exp', k: 2, base: 3, target: 54, ans: 3},
  {kind: 'exp', k: 1, base: 5, target: 125, ans: 3},
  {kind: 'base', shift: 2, exp: 2, target: 49, ans: 9},
  {kind: 'exp', k: 5, base: 2, target: 80, ans: 4},
  {kind: 'base', shift: 3, exp: 3, target: 64, ans: 7},
  {kind: 'exp', k: 4, base: 3, target: 36, ans: 2},
  {kind: 'exp', k: 3, base: 2, target: 96, ans: 5},
 ];
 const s5 = q5Specs[idx];
 let q5;
 if (s5.kind === 'exp') {
  const rhs = s5.target / s5.k;
  q5 = {
   id: `${base}-5`,
   unit: 'G06T02',
   grade: 6,
   tier: 'V',
   level: 'Vận dụng',
   method: 'pattern',
   topicQuickCheck: true,
   prompt: s5.k === 1
    ? `Tìm số tự nhiên n biết: ${s5.base}ⁿ = ${s5.target}.`
    : `Tìm số tự nhiên n biết: ${s5.k} × ${s5.base}ⁿ = ${s5.target}.`,
   labels: ['n'],
   answers: [String(s5.ans)],
   hints: [
    s5.k === 1 ? `Đưa ${s5.target} về lũy thừa có cơ số ${s5.base}.` : `Chia cả hai vế cho ${s5.k} trước để cô lập ${s5.base}ⁿ (không nhân ${s5.k} vào cơ số ${s5.base}!).`,
    `Ta có ${s5.base}ⁿ = ${rhs}.`,
    `Thử bảng lũy thừa cơ số ${s5.base}: ${s5.base}${SUP(s5.ans)} = ${rhs}.`,
   ],
   solution: [
    s5.k === 1
     ? `Bước 1: Viết vế phải thành lũy thừa cùng cơ số ${s5.base}: ${s5.target} = ${s5.base}${SUP(s5.ans)}.`
     : `Bước 1: Chia hai vế cho ${s5.k}: ${s5.base}ⁿ = ${s5.target} : ${s5.k} = ${rhs}.`,
    s5.k === 1
     ? `Bước 2: Từ ${s5.base}ⁿ = ${s5.base}${SUP(s5.ans)} suy ra n = ${s5.ans}.`
     : `Bước 2: Viết ${rhs} = ${s5.base}${SUP(s5.ans)} ⇒ ${s5.base}ⁿ = ${s5.base}${SUP(s5.ans)} ⇒ n = ${s5.ans}.`,
   ].join('\n'),
   why: 'Luyện đưa hai vế về cùng cơ số và tránh sai lầm nhân hệ số vào cơ số lũy thừa.',
   refs: [
    {route: 'learn/G06T02/2', note: 'Ôn cách tìm số mũ bằng cách đưa về cùng cơ số'},
    {route: 'learn/G06T02/0', note: 'Ôn bảng lũy thừa nhỏ của 2, 3, 5'},
   ],
  };
 } else {
  const root = Math.round(s5.target ** (1 / s5.exp));
  q5 = {
   id: `${base}-5`,
   unit: 'G06T02',
   grade: 6,
   tier: 'V',
   level: 'Vận dụng',
   method: 'pattern',
   topicQuickCheck: true,
   prompt: `Tìm số tự nhiên x biết: (x − ${s5.shift})${SUP(s5.exp)} = ${s5.target}.`,
   labels: ['x'],
   answers: [String(s5.ans)],
   hints: [
    `Đưa ${s5.target} về lũy thừa có cùng số mũ ${s5.exp}.`,
    `Ta có ${s5.target} = ${root}${SUP(s5.exp)}.`,
    `Suy ra x − ${s5.shift} = ${root}.`,
   ],
   solution: [
    `Bước 1: Đưa hai vế về cùng số mũ ${s5.exp}: ${s5.target} = ${root}${SUP(s5.exp)}.`,
    `Bước 2: Suy ra x − ${s5.shift} = ${root}.`,
    `Bước 3: Tìm x: x = ${root} + ${s5.shift} = ${s5.ans}.`,
   ].join('\n'),
   why: 'Luyện phương pháp đưa về cùng số mũ để tìm ẩn nằm ở cơ số.',
   refs: [
    {route: 'learn/G06T02/2', note: 'Ôn cách tìm cơ số bằng cách đưa hai vế về cùng số mũ'},
   ],
  };
 }

 // Q6 (Nâng cao · Bài 3 + Ứng dụng thực tế)
 const q6Specs = [
  {kind: 'count', base: 2, bound: 20, ans: 5, list: '0; 1; 2; 3; 4'},
  {kind: 'bacteria', start: 1, hours: 4, ans: 16},
  {kind: 'count', base: 2, bound: 40, ans: 6, list: '0; 1; 2; 3; 4; 5'},
  {kind: 'cube', side: 4, ans: 64},
  {kind: 'count', base: 3, bound: 30, ans: 4, list: '0; 1; 2; 3'},
  {kind: 'bacteria', start: 3, hours: 3, ans: 24},
  {kind: 'count', base: 2, bound: 70, ans: 7, list: '0; 1; 2; 3; 4; 5; 6'},
  {kind: 'memory', exp: 5, ans: 32},
  {kind: 'count', base: 3, bound: 85, ans: 5, list: '0; 1; 2; 3; 4'},
  {kind: 'bacteria', start: 2, hours: 4, ans: 32},
 ];
 const s6 = q6Specs[idx];
 let q6;
 if (s6.kind === 'count') {
  const vals = Array.from({length: s6.ans + 1}, (_, k) => `${s6.base}${SUP(k)} = ${s6.base ** k}`).join(', ');
  q6 = {
   id: `${base}-6`,
   unit: 'G06T02',
   grade: 6,
   tier: 'N',
   level: 'Nâng cao',
   method: 'table',
   topicQuickCheck: true,
   prompt: `Có bao nhiêu số tự nhiên n (kể cả n = 0) thỏa mãn ${s6.base}ⁿ < ${s6.bound}?`,
   labels: ['Số giá trị n'],
   answers: [String(s6.ans)],
   hints: [
    `Lập bảng giá trị ${s6.base}ⁿ bắt đầu từ n = 0 (đừng quên ${s6.base}⁰ = 1!).`,
    `Dừng ngay khi ${s6.base}ⁿ chạm hoặc vượt quá ${s6.bound}.`,
    `Các giá trị n thỏa mãn là {${s6.list}}.`,
   ],
   solution: [
    `Bước 1: Lập bảng từ n = 0: ${vals}.`,
    `Bước 2: Chọn các số n có ${s6.base}ⁿ < ${s6.bound}: n ∈ {${s6.list}}.`,
    `Bước 3: Đếm đủ cả n = 0, ta có ${s6.ans} giá trị thỏa mãn.`,
   ].join('\n'),
   why: 'Kiểm tra kỹ năng lập bảng lũy thừa và bẫy hay quên n = 0 (a⁰ = 1).',
   refs: [
    {route: 'learn/G06T02/2', note: 'Ôn cách lập bảng đếm n thỏa bất đẳng thức lũy thừa (nhớ n = 0)'},
    {route: 'learn/G06T02/0', note: 'Ôn quy ước a⁰ = 1 với a ≠ 0'},
   ],
  };
 } else if (s6.kind === 'bacteria') {
  q6 = {
   id: `${base}-6`,
   unit: 'G06T02',
   grade: 6,
   tier: 'N',
   level: 'Nâng cao',
   method: 'table',
   topicQuickCheck: true,
   prompt: `Ứng dụng thực tế: Ban đầu trong đĩa thí nghiệm có ${s6.start} tế bào. Cứ sau mỗi giờ, mỗi tế bào lại tách đôi thành 2 tế bào. Hỏi sau ${s6.hours} giờ có bao nhiêu tế bào?`,
   labels: ['Số tế bào'],
   answers: [String(s6.ans)],
   hints: [
    `Sau mỗi giờ số tế bào tăng gấp 2 lần (nhân thêm 2).`,
    `Sau ${s6.hours} giờ, số tế bào gấp ban đầu 2${SUP(s6.hours)} lần.`,
    `Tính ${s6.start === 1 ? '' : s6.start + ' × '}2${SUP(s6.hours)}.`,
   ],
   solution: [
    `Bước 1: Mỗi giờ số tế bào nhân 2, nên sau ${s6.hours} giờ số tế bào tăng gấp 2${SUP(s6.hours)} = ${2 ** s6.hours} lần.`,
    `Bước 2: Tổng số tế bào sau ${s6.hours} giờ là: ${s6.start} × 2${SUP(s6.hours)} = ${s6.start} × ${2 ** s6.hours} = ${s6.ans} (tế bào).`,
   ].join('\n'),
   why: 'Kết nối lũy thừa cơ số 2 với hiện tượng tăng trưởng nhân đôi ngoài thực tế.',
   refs: [
    {route: 'learn/G06T02/0', note: 'Ôn bản chất lũy thừa là phép nhân lặp'},
    {route: 'learn/G06T02/2', note: 'Ôn lập bảng giá trị lũy thừa cơ số 2'},
   ],
  };
 } else if (s6.kind === 'cube') {
  q6 = {
   id: `${base}-6`,
   unit: 'G06T02',
   grade: 6,
   tier: 'N',
   level: 'Nâng cao',
   method: 'group',
   topicQuickCheck: true,
   prompt: `Lòng bể là một hình lập phương cạnh ${s6.side} dm. Biết 1 dm³ bằng 1 lít và thể tích hình lập phương cạnh a là a³. Bể chứa được tối đa bao nhiêu lít nước?`,
   labels: ['Số lít nước'],
   answers: [String(s6.ans)],
   hints: [
    `Áp dụng công thức lũy thừa bậc ba: V = ${s6.side}³.`,
    `Nhớ ${s6.side}³ = ${s6.side} × ${s6.side} × ${s6.side} (không phải ${s6.side} × 3!).`,
    `Đổi dm³ sang lít theo tỉ lệ 1 dm³ = 1 lít.`,
   ],
   solution: [
    `Bước 1: Thể tích bể nước là: V = ${s6.side}³ = ${s6.side} × ${s6.side} × ${s6.side} = ${s6.ans} (dm³).`,
    `Bước 2: Vì 1 dm³ = 1 lít nên bể chứa được tối đa ${s6.ans} lít nước.`,
   ].join('\n'),
   why: 'Thấy rõ ý nghĩa hình học và ứng dụng đo thể tích của lũy thừa bậc ba a³.',
   refs: [
    {route: 'learn/G06T02/0', note: 'Ôn định nghĩa lũy thừa bậc hai và bậc ba (a², a³)'},
   ],
  };
 } else {
  q6 = {
   id: `${base}-6`,
   unit: 'G06T02',
   grade: 6,
   tier: 'N',
   level: 'Nâng cao',
   method: 'pattern',
   topicQuickCheck: true,
   prompt: `Trên thẻ nhớ ghi dung lượng 2${SUP(s6.exp)} GB. Tính dung lượng thẻ theo GB bằng cách viết lũy thừa thành số tự nhiên.`,
   labels: ['Dung lượng (GB)'],
   answers: [String(s6.ans)],
   hints: [
    `Viết 2${SUP(s6.exp)} thành tích của ${s6.exp} thừa số 2.`,
    `Nhân lần lượt: 2 → 4 → 8 → 16 → ...`,
    `2${SUP(s6.exp)} = ${s6.ans}.`,
   ],
   solution: [
    `Bước 1: Viết 2${SUP(s6.exp)} = 2 × 2 × 2 × 2 × 2.`,
    `Bước 2: Tính nhanh: (2 × 2 × 2) × (2 × 2) = 8 × 4 = ${s6.ans} (GB).`,
   ].join('\n'),
   why: 'Hiểu ứng dụng thực tế của lũy thừa cơ số 2 trong máy tính và thiết bị số.',
   refs: [
    {route: 'learn/G06T02/0', note: 'Ôn lũy thừa cơ số 2 và cách tính nhanh bằng nhóm thừa số'},
   ],
  };
 }

 return [q1, q2, q3, q4, q5, q6];
}

function makeMathUnitQuickItems(uid, setNo) {
 const u = allGrades.units[uid] || course.units[uid];
 if (!u) return null;
 const qSource = allGrades.units[uid] ? allGrades.questions : course.questions;
 const n = Math.max(1, Math.min(10, Number(setNo) || 1));
 const rng = mulberry32(hashStr(`${uid}#QC#${n}`));
 const allIds = [...new Set([...u.checks.flat(), ...u.recalls.flat(), ...u.practice])];
 const pool = allIds.map(id => qSource[id]).filter(Boolean);
 const byTier = {
  C: shuffle(pool.filter(q => q.tier === 'C'), rng),
  V: shuffle(pool.filter(q => q.tier === 'V'), rng),
  N: shuffle(pool.filter(q => q.tier === 'N' || q.tier === 'T'), rng),
 };
 const chosen = [];
 const seenPrompt = new Set();
 const take = (list, count, keyFn = q => q.prompt) => {
  for (const q of list) {
   if (count <= 0) break;
   const k = keyFn(q);
   if (seenPrompt.has(k)) continue;
   seenPrompt.add(k);
   chosen.push(q);
   count--;
  }
 };
 take(byTier.C, 3);
 take(byTier.V, 2);
 take(byTier.N, 1);
 if (chosen.length < 6) take(shuffle(pool, rng), 6 - chosen.length);
 if (chosen.length < 6) take(shuffle(pool, rng), 6 - chosen.length, q => q.id);
 return chosen.slice(0, 6).map((q, i) => ({
  ...q,
  id: `QC-${uid}-${n}-${i + 1}`,
  topicQuickCheck: true,
  transfer: false,
 }));
}

// A typed response needs a label that matches its format. The cue on each
// quick-pool item is kept out of the question until a learner asks for help.
function englishQuickLabel(item){
 if(item.options)return 'Chọn đáp án đúng';
 if(item.prompt.includes('Type the year'))return 'Năm gồm 4 chữ số';
 if(item.prompt.includes('Type the letter'))return 'Mã cổng, viết liền chữ và số';
 if(item.prompt.includes('Type one name'))return 'Tên một bạn';
 if(item.prompt.includes('Type the number of dong'))return 'Số tiền (đồng)';
 if(item.prompt.includes('Type the number of minutes'))return 'Số phút';
 if(item.prompt.includes('Type the number of seconds'))return 'Số giây';
 if(item.prompt.includes('Type a number'))return 'Nhập một số';
 if(item.prompt.includes('type two words'))return 'Hai từ còn thiếu';
 return 'Một từ tiếng Anh';
}

function englishQuickHints(item){
 const cue=item.refs[0].note;
 if(item.listeningOnly)return [
  'Đọc câu hỏi trước khi bấm nghe để biết mình cần tìm thông tin gì.',cue,
  'Nghe lại phần có thông tin em vừa chọn. Kiểm tra xem em đã trả lời đúng điều được hỏi chưa.'
 ];
 if(item.kind==='cases')return [
  'Ghi từng dữ kiện ra nháp. Đánh dấu chỗ có điều kiện bắt buộc hoặc điều bị loại.',cue,
  'Đối chiếu với từng điều kiện rồi kiểm tra xem có trường hợp nào bị sót hoặc đếm hai lần không.'
 ];
 if(item.kind==='reading')return [
  'Đọc câu hỏi rồi tìm câu liên quan nhất trong đoạn văn.',cue,
  'Thử chỉ ra chi tiết trong bài giúp em chọn câu trả lời này.'
 ];
 return ['Đọc trọn câu trước để biết người nói muốn diễn đạt điều gì.',cue,
  item.options?'Thử từng lựa chọn rồi đọc lại xem câu có đúng nghĩa và đúng ngữ pháp không.':'Điền thử, đọc lại cả câu rồi kiểm tra chính tả.'
 ];
}

function makeEnglishUnitQuickItems(uid, setNo) {
 const u = englishCourse.units[uid];
 if (!u) return null;
 const n = Math.max(1, Math.min(10, Number(setNo) || 1));
 const rng = mulberry32(hashStr(`${uid}#ENQC#${n}`));
 const coreQs = [...u.practice, ...u.reviewPool].map(id => englishCourse.questions[id]).filter(Boolean);
 const extraQs = (ENGLISH_QUICK_POOL[uid] || []).map((item, idx) => ({
  ...item,
  id: `${uid}-QX${idx + 1}`,
  grade: u.grade,
  unit: uid,
  subject: 'english',
  englishCourse: true,
  method: 'EN-METHOD',
  labels: [englishQuickLabel(item)],
  why: `Bài kiểm tra nhanh chủ đề ${u.title} (Chuẩn ${u.cefr}).`,
  image: '',
  imageAlt: '',
  hints: englishQuickHints(item),
 }));
 const all = [...extraQs, ...coreQs];
 const byTier = {
  C: shuffle(all.filter(q => q.tier === 'C'), rng),
  V: shuffle(all.filter(q => q.tier === 'V'), rng),
  N: shuffle(all.filter(q => q.tier === 'N' || q.tier === 'T'), rng),
 };
 const chosen = [];
 const seenPrompt = new Set();
 const take = (list, count) => {
  for (const q of list) {
   if (count <= 0) break;
   if (seenPrompt.has(q.prompt)) continue;
   seenPrompt.add(q.prompt);
   chosen.push(q);
   count--;
  }
 };
 take(byTier.C, 2);
 take(byTier.V, 2);
 take(byTier.N, 2);
 if (chosen.length < 6) take(shuffle(all, rng), 6 - chosen.length);
 return chosen.slice(0, 6).map((q, i) => ({
  ...q,
  id: `QC-${uid}-${n}-${i + 1}`,
  topicQuickCheck: true,
  transfer: false,
 }));
}

export function topicQuickCheckCount(uid) {
 if (/^G(?:0[1-9]|1[0-2])T\d{2}$/.test(uid) && allGrades.units[uid]) return 10;
 if (/^M\d{2}$/.test(uid) && course.units[uid]) return 10;
 if (/^EN(?:0[1-9]|1[0-2])T\d{2}$/.test(uid) && englishCourse.units[uid]) return 10;
 return 0;
}

export function generateTopicQuickCheck(uid, setNo, bank) {
 const count = topicQuickCheckCount(uid);
 if (!count) return null;
 const no = Math.max(1, Math.min(count, Number(setNo) || 1));
 const isEn = uid.startsWith('EN');
 const items = uid === 'G06T02'
  ? makeG06T02Items(no)
  : isEn
   ? makeEnglishUnitQuickItems(uid, no)
   : makeMathUnitQuickItems(uid, no);
 if (!items || !items.length) return null;
 if (bank) {
  for (const q of items) bank[q.id] = q;
 }
 return {
  ids: items.map(q => q.id),
  minutes: isEn ? 12 : 15,
  title: `Bài kiểm tra nhanh · Đề ${no}/${count}`,
 };
}

export function hydrateTopicQuickCheckId(id, bank) {
 const m = String(id || '').match(/^QC-((?:G|EN)(?:0[1-9]|1[0-2])T\d{2}|M\d{2})-(\d+)-(\d+)$/);
 if (!m) return false;
 const [, uid, setNo] = m;
 if (!topicQuickCheckCount(uid)) return false;
 generateTopicQuickCheck(uid, Number(setNo), bank);
 return Boolean(bank && bank[id]);
}
