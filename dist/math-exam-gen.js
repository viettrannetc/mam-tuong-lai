/**
 * Deterministic 500-exam generator for Math Grades 1-12 (Basic / Advanced / Challenge / Breakthrough).
 * Grades 4, 5, 6 use specialized procedural generators; Grades 1-3 and 7-12 assemble stratified
 * reproducible exams across every grade topic and difficulty tier from verified question banks.
 */
import {allGrades} from './all-grades-data.js';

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

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}
function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
function fracStr(n, d) {
  const g = gcd(n, d);
  n /= g; d /= g;
  if (d < 0) { n = -n; d = -d; }
  return d === 1 ? String(n) : `${n}/${d}`;
}

function makeRng(grade, tier, examNo) {
  const tCode = tier === 'basic' ? 1 : tier === 'advanced' ? 2 : tier === 'challenge' ? 3 : 4;
  const seed = (grade * 100003 + tCode * 10007 + examNo * 7919) >>> 0;
  const r = mulberry32(seed);
  return {
    int: (min, max) => min + Math.floor(r() * (max - min + 1)),
    pick: arr => arr[Math.floor(r() * arr.length)],
    shuffle: arr => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
  };
}

const svgUri = body => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">${body}</svg>`);
const svgSquareDMN = side => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="85" y="28" width="140" height="140" fill="#edf4e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<polygon points="85,168 155,28 225,98" fill="#f8d59b" fill-opacity="0.85" stroke="#b56c2a" stroke-width="2.5"/>` +
  `<circle cx="155" cy="28" r="4" fill="#173e34"/><circle cx="225" cy="98" r="4" fill="#173e34"/>` +
  `<text x="72" y="24" font-family="sans-serif" font-size="13" font-weight="700" fill="#173e34">A</text>` +
  `<text x="230" y="24" font-family="sans-serif" font-size="13" font-weight="700" fill="#173e34">B</text>` +
  `<text x="230" y="178" font-family="sans-serif" font-size="13" font-weight="700" fill="#173e34">C</text>` +
  `<text x="70" y="178" font-family="sans-serif" font-size="13" font-weight="700" fill="#173e34">D</text>` +
  `<text x="150" y="19" font-family="sans-serif" font-size="13" font-weight="700" fill="#b56c2a">M</text>` +
  `<text x="233" y="102" font-family="sans-serif" font-size="13" font-weight="700" fill="#b56c2a">N</text>` +
  `<text x="16" y="102" font-family="sans-serif" font-size="12" fill="#173e34">${side} cm</text>` +
  `<text x="135" y="120" font-family="sans-serif" font-size="12" font-weight="700" fill="#7a4b1f">DMN</text>`
);
const svgTriangleBMNC = (k1, k2) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="155,24 55,168 265,168" fill="#edf4e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<polygon points="${155-100/k1},${24+144/k1} ${155+110/k2},${24+144/k2} 265,168 55,168" fill="#c3e6df" fill-opacity="0.75" stroke="#174c3c" stroke-width="2"/>` +
  `<text x="151" y="18" font-family="sans-serif" font-size="13" font-weight="700" fill="#173e34">A</text>` +
  `<text x="42" y="175" font-family="sans-serif" font-size="13" font-weight="700" fill="#173e34">B</text>` +
  `<text x="270" y="175" font-family="sans-serif" font-size="13" font-weight="700" fill="#173e34">C</text>` +
  `<text x="${135-100/k1}" y="${29+144/k1}" font-family="sans-serif" font-size="13" font-weight="700" fill="#174c3c">M</text>` +
  `<text x="${165+110/k2}" y="${29+144/k2}" font-family="sans-serif" font-size="13" font-weight="700" fill="#174c3c">N</text>` +
  `<text x="14" y="45" font-family="sans-serif" font-size="11" fill="#4f6359">AM = 1/${k1} AB</text>` +
  `<text x="225" y="45" font-family="sans-serif" font-size="11" fill="#4f6359">AN = 1/${k2} AC</text>`
);
const svgRhombus = (d1, d2) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="160,26 265,100 160,174 55,100" fill="#edf4e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<line x1="55" y1="100" x2="265" y2="100" stroke="#b56c2a" stroke-dasharray="5 4" stroke-width="2"/>` +
  `<line x1="160" y1="26" x2="160" y2="174" stroke="#2e6f5b" stroke-dasharray="5 4" stroke-width="2"/>` +
  `<text x="180" y="94" font-family="sans-serif" font-size="12" fill="#b56c2a">d₁ = ${d1} cm</text>` +
  `<text x="166" y="152" font-family="sans-serif" font-size="12" fill="#2e6f5b">d₂ = ${d2} cm</text>`
);
const svgRect3Squares = p => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="40" y="60" width="80" height="80" fill="#edf4e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="120" y="60" width="80" height="80" fill="#dcead0" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="200" y="60" width="80" height="80" fill="#edf4e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<text x="160" y="42" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#173e34">Chu vi hình chữ nhật = ${p} cm</text>` +
  `<text x="160" y="168" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">Gồm 3 hình vuông bằng nhau ghép liền</text>`
);
const svgCutSquare = s => {
  const size=144/s;
  const cells=Array.from({length:s*s},(_,i)=>`<rect x="${88+(i%s)*size}" y="${30+Math.floor(i/s)*size}" width="${size}" height="${size}" ${i===1?'fill="#ffe1a8" stroke="#a54619" stroke-dasharray="3 2"':'fill="#edf4e3" stroke="#245448"'}/>`);
  return svgUri(cells.join('')+`<g font-size="13" font-family="sans-serif" text-anchor="middle" fill="#173e34"><text x="160" y="20">Bỏ ô màu vàng ở hàng đầu</text><text x="52" y="108">${s} cm</text><text x="160" y="193">Mỗi ô nhỏ có cạnh 1 cm</text></g>`);
};
const svgTwoSquares = side => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="60" y="48" width="100" height="100" fill="#c3e6df" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="160" y="48" width="100" height="100" fill="#f8d59b" stroke="#173e34" stroke-width="2.5"/>` +
  `<line x1="160" y1="48" x2="160" y2="148" stroke="#173e34" stroke-dasharray="4 4" stroke-width="2"/>` +
  `<text x="105" y="170" font-family="sans-serif" font-size="12" fill="#173e34">${side} cm</text>` +
  `<text x="205" y="170" font-family="sans-serif" font-size="12" fill="#173e34">${side} cm</text>` +
  `<text x="20" y="102" font-family="sans-serif" font-size="12" fill="#173e34">${side} cm</text>`
);
const svgSegmentMidpoint = (ab, ac) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<text x="160" y="34" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Đoạn thẳng AB = ${ab} cm (M là trung điểm CB)</text>` +
  `<line x1="28" y1="100" x2="292" y2="100" stroke="#173e34" stroke-width="3"/>` +
  `<circle cx="28" cy="100" r="5" fill="#173e34"/><circle cx="110" cy="100" r="5" fill="#173e34"/>` +
  `<circle cx="201" cy="100" r="6" fill="#c85a32"/><circle cx="292" cy="100" r="5" fill="#173e34"/>` +
  `<line x1="152" y1="92" x2="158" y2="108" stroke="#c85a32" stroke-width="2.5"/>` +
  `<line x1="244" y1="92" x2="250" y2="108" stroke="#c85a32" stroke-width="2.5"/>` +
  `<text x="28" y="82" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#173e34">A</text>` +
  `<text x="110" y="82" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#173e34">C</text>` +
  `<text x="201" y="82" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#c85a32">M</text>` +
  `<text x="292" y="82" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#173e34">B</text>` +
  `<text x="69" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#2f664b">${ac} cm</text>` +
  `<text x="155" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#c85a32">CM = ?</text>` +
  `<text x="247" y="128" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">MB = CM</text>` +
  `<line x1="28" y1="154" x2="292" y2="154" stroke="#4f6359" stroke-width="1.5" stroke-dasharray="5 4"/>` +
  `<text x="160" y="176" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">Cả đoạn AB = ${ab} cm · Hai gạch đỏ biểu thị CM = MB</text>`
);
const svgYardFlowerbed = (a, b) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="48" y="40" width="212" height="118" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="124" y="69" width="60" height="60" fill="#f7e3b5" stroke="#b37422" stroke-width="2.5"/>` +
  `<text x="154" y="28" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Dài ${a} m</text>` +
  `<text x="270" y="102" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">${b} m</text>` +
  `<text x="154" y="96" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7a4c11">Bồn hoa</text>` +
  `<text x="154" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#7a4c11">2 m × 2 m</text>` +
  `<text x="160" y="182" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">Tính diện tích phần sân màu xanh còn lại</text>`
);
const svgRect = (l, w, unit = 'cm', caption = 'Hình chữ nhật') => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="64" y="48" width="176" height="104" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<text x="152" y="36" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Chiều dài = ${l} ${unit}</text>` +
  `<text x="252" y="104" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">${w} ${unit}</text>` +
  `<text x="160" y="178" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">${caption}</text>`
);
const svgRectExtend = (l, add, inc) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="44" y="52" width="156" height="96" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="200" y="52" width="76" height="96" fill="#f7e3b5" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="5 3"/>` +
  `<text x="122" y="40" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Dài ban đầu = ${l} cm</text>` +
  `<text x="238" y="40" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#c85a32">+${add} cm</text>` +
  `<text x="238" y="104" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#8a4715">+${inc} cm²</text>` +
  `<text x="122" y="104" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#173e34">S ban đầu = ?</text>` +
  `<text x="160" y="176" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">Giữ nguyên chiều rộng, tăng dài thêm ${add} cm</text>`
);
const svgParallelogram = (base, h) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="88,46 268,46 232,148 52,148" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<line x1="114" y1="46" x2="114" y2="148" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="5 4"/>` +
  `<polyline points="114,136 126,136 126,148" fill="none" stroke="#c85a32" stroke-width="2"/>` +
  `<text x="122" y="102" font-family="sans-serif" font-size="13" font-weight="bold" fill="#c85a32">h = ${h} cm</text>` +
  `<text x="145" y="172" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Đáy = ${base} cm</text>`
);
const svgTwoSquaresGate = (side, gate) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="64" y="44" width="96" height="96" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="160" y="44" width="96" height="96" fill="#d8ebcf" stroke="#173e34" stroke-width="2.5"/>` +
  `<line x1="160" y1="44" x2="160" y2="140" stroke="#4f6359" stroke-dasharray="4 4" stroke-width="2"/>` +
  `<line x1="116" y1="140" x2="152" y2="140" stroke="#f7faf7" stroke-width="5"/>` +
  `<line x1="116" y1="140" x2="152" y2="140" stroke="#c85a32" stroke-width="3" stroke-dasharray="4 3"/>` +
  `<text x="134" y="158" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#c85a32">Cổng ${gate} m</text>` +
  `<text x="112" y="34" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#173e34">${side} m</text>` +
  `<text x="208" y="34" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#173e34">${side} m</text>` +
  `<text x="266" y="96" font-family="sans-serif" font-size="12" font-weight="bold" fill="#173e34">${side} m</text>` +
  `<text x="160" y="182" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4f6359">Chỉ rào đường bao ngoài, trừ phần cổng ${gate} m</text>`
);
const svgTriangleBasic = (base, h) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="150,36 266,150 54,150" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<line x1="150" y1="36" x2="150" y2="150" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="5 4"/>` +
  `<polyline points="150,138 162,138 162,150" fill="none" stroke="#c85a32" stroke-width="2"/>` +
  `<text x="160" y="102" font-family="sans-serif" font-size="13" font-weight="bold" fill="#c85a32">h = ${h} cm</text>` +
  `<text x="160" y="174" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Đáy = ${base} cm</text>`
);
const svgTrapezoidBasic = (a, b, h) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="104,46 216,46 264,148 56,148" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<line x1="104" y1="46" x2="104" y2="148" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="5 4"/>` +
  `<polyline points="104,136 116,136 116,148" fill="none" stroke="#c85a32" stroke-width="2"/>` +
  `<text x="160" y="34" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Đáy bé = ${a} m</text>` +
  `<text x="114" y="102" font-family="sans-serif" font-size="13" font-weight="bold" fill="#c85a32">h = ${h} m</text>` +
  `<text x="160" y="172" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Đáy lớn = ${b} m</text>`
);
const svgCuboid = (l, w, h, unit = 'cm', caption = 'Hình hộp chữ nhật') => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="74,72 204,72 246,42 116,42" fill="#d8ebcf" stroke="#173e34" stroke-width="2"/>` +
  `<polygon points="204,72 246,42 246,124 204,154" fill="#c3dec0" stroke="#173e34" stroke-width="2"/>` +
  `<rect x="74" y="72" width="130" height="82" fill="#edf5e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<text x="139" y="172" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#173e34">Dài ${l} ${unit}</text>` +
  `<text x="234" y="152" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2f664b">Rộng ${w} ${unit}</text>` +
  `<text x="254" y="88" font-family="sans-serif" font-size="12" font-weight="bold" fill="#c85a32">Cao ${h} ${unit}</text>` +
  `<text x="160" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">${caption}</text>`
);
const svgCircleBasic = r => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<circle cx="160" cy="96" r="64" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<circle cx="160" cy="96" r="4" fill="#c85a32"/>` +
  `<line x1="160" y1="96" x2="224" y2="96" stroke="#c85a32" stroke-width="2.5"/>` +
  `<text x="192" y="86" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#c85a32">r = ${r} cm</text>` +
  `<text x="160" y="182" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">Hình tròn tâm O, bán kính r = ${r} cm (π = 3,14)</text>`
);
function cubeLines(n){
  if(!Number.isInteger(n)||n<2||n>10)return '';
  return Array.from({length:n-1},(_,i)=>{
    const t=(i+1)/n;
    return `<path d="M${104+84*t} 154V70l34-28 M104 ${70+84*t}h84l34-28 M${104+34*t} ${70-28*t}h84v84" fill="none" stroke="#8a5a1e" stroke-width="1"/>`;
  }).join('');
}
const svgCubeBasic = (s, caption = 'Hình lập phương') => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="104,70 188,70 222,42 138,42" fill="#f7e3b5" stroke="#8a5a1e" stroke-width="2"/>` +
  `<polygon points="188,70 222,42 222,126 188,154" fill="#ecd092" stroke="#8a5a1e" stroke-width="2"/>` +
  `<rect x="104" y="70" width="84" height="84" fill="#fbf0d5" stroke="#8a5a1e" stroke-width="2.5"/>` +
  (s.endsWith(' khối')?cubeLines(parseInt(s,10)):'') +
  `<text x="146" y="172" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#6f4b18">Cạnh = ${s}</text>` +
  `<text x="160" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">${caption}</text>`
);
const svgCubeRow = (a,s) => {
  const u=Math.min(64,268/(a+0.4)), x=160-(a+0.4)*u/2, y=103-0.3*u;
  const faces=Array.from({length:a},(_,i)=>{
    const left=x+i*u;
    return `<rect x="${left}" y="${y}" width="${u}" height="${u}" fill="#e2efd4"/><path d="M${left} ${y}h${u}l${0.4*u} ${-0.4*u}h${-u}Z" fill="#c3dec0"/>`;
  });
  return svgUri(`<g stroke="#173e34" stroke-width="1.8">${faces.join('')}<path d="M${x+a*u} ${y}l${0.4*u} ${-0.4*u}v${u}l${-0.4*u} ${0.4*u}Z" fill="#a8cca4"/></g>`+
    `<g font-family="sans-serif" font-size="13" fill="#173e34" text-anchor="middle"><text x="160" y="32">${a} khối lập phương, mỗi cạnh dài ${s} cm</text><text x="160" y="182">Hai mặt áp vào nhau bị che khuất.</text></g>`);
};
const svgExpandSquare = added => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="86" y="42" width="110" height="110" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="196" y="42" width="26" height="110" fill="#f7e3b5" stroke="#c85a32" stroke-width="2"/>` +
  `<rect x="86" y="152" width="110" height="26" fill="#f7e3b5" stroke="#c85a32" stroke-width="2"/>` +
  `<rect x="196" y="152" width="26" height="26" fill="#f2b880" stroke="#c85a32" stroke-width="2"/>` +
  `<text x="141" y="102" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Sân cũ (? × ?)</text>` +
  `<text x="160" y="26" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#c85a32">Phần viền màu cam thêm đúng ${added} ô</text>`
);
const svgMidpointSimple = ab => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<line x1="40" y1="98" x2="280" y2="98" stroke="#173e34" stroke-width="3"/>` +
  `<circle cx="40" cy="98" r="5" fill="#173e34"/><circle cx="160" cy="98" r="6" fill="#c85a32"/><circle cx="280" cy="98" r="5" fill="#173e34"/>` +
  `<line x1="97" y1="90" x2="103" y2="106" stroke="#c85a32" stroke-width="2.5"/>` +
  `<line x1="217" y1="90" x2="223" y2="106" stroke="#c85a32" stroke-width="2.5"/>` +
  `<text x="40" y="78" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#173e34">A</text>` +
  `<text x="160" y="78" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#c85a32">M</text>` +
  `<text x="280" y="78" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#173e34">B</text>` +
  `<text x="100" y="128" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#c85a32">AM = ?</text>` +
  `<text x="160" y="168" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#4f6359">Cả đoạn AB = ${ab} cm · M là trung điểm (AM = MB)</text>`
);
const svgSuppAngles = ang => {
  const at = (radius, degrees) => {
    const a=degrees*Math.PI/180;
    return [(160+radius*Math.cos(a)).toFixed(2), (146-radius*Math.sin(a)).toFixed(2)];
  };
  const [x,y]=at(118,ang), cut=at(36,ang).join(' ');
  const note=(value,deg,color)=>{
    const [tx,ty]=at(86,deg);
    return `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="${color}">${value}°</text>`;
  };
  return svgUri(
    `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
    `<line x1="36" y1="146" x2="284" y2="146" stroke="#173e34" stroke-width="3"/>` +
    `<line x1="160" y1="146" x2="${x}" y2="${y}" stroke="#c85a32" stroke-width="3"/>` +
    `<circle cx="160" cy="146" r="4.5" fill="#173e34"/>` +
    `<path d="M196 146A36 36 0 0 0 ${cut}" fill="none" stroke="#2f664b" stroke-width="2.5"/>` +
    `<path d="M${cut}A36 36 0 0 0 124 146" fill="none" stroke="#c85a32" stroke-width="2.5"/>` +
    note(ang,ang/2,'#2f664b')+note('?',(ang+180)/2,'#a33e17')+
    `<text x="160" y="176" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">Hai góc ghép thành một góc bẹt (180°).</text>`
  );
};
const svgCollinearPoints = n => svgUri(
  `<path d="M18 100H302" stroke="#173e34" stroke-width="2.5"/>`+
  Array.from({length:n},(_,i)=>`<circle cx="${30+i*260/(n-1)}" cy="100" r="5" fill="#ad4513"/>`).join('')+
  `<text x="160" y="60" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#173e34">${n} điểm trên cùng một đường thẳng</text>`+
  `<text x="160" y="152" text-anchor="middle" font-size="13" font-family="sans-serif" fill="#173e34">Thử nối điểm đầu với lần lượt từng điểm còn lại.</text>`
);
const svgGridSquares = n => {
  const size = 120, x0 = 100, y0 = 32, step = size / n;
  let lines = '';
  for (let i = 0; i <= n; i++) {
    lines += `<line x1="${x0 + i * step}" y1="${y0}" x2="${x0 + i * step}" y2="${y0 + size}" stroke="#173e34" stroke-width="1.8"/>`;
    lines += `<line x1="${x0}" y1="${y0 + i * step}" x2="${x0 + size}" y2="${y0 + i * step}" stroke="#173e34" stroke-width="1.8"/>`;
  }
  return svgUri(
    `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
    `<rect x="${x0}" y="${y0}" width="${size}" height="${size}" fill="#e2efd4"/>` + lines +
    `<text x="160" y="178" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Lưới ô vuông ${n} × ${n} — đếm mọi cỡ hình vuông</text>`
  );
};
const svgTriangleRays = rays => {
  let raySvg = '';
  const segs = rays + 1;
  for (let i = 1; i <= rays; i++) {
    const bx = 56 + (208 * i) / segs;
    raySvg += `<line x1="160" y1="34" x2="${bx.toFixed(1)}" y2="148" stroke="#c85a32" stroke-width="2"/>`;
  }
  return svgUri(
    `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
    `<polygon points="160,34 264,148 56,148" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
    raySvg +
    `<text x="160" y="176" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#173e34">Kẻ ${rays} đoạn từ đỉnh xuống đáy (tạo ${segs} đoạn đáy)</text>`
  );
};
const svgCircleInSquare = r => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="96" y="34" width="128" height="128" fill="#f7e3b5" stroke="#173e34" stroke-width="2.5"/>` +
  `<circle cx="160" cy="98" r="64" fill="#e2efd4" stroke="#2f664b" stroke-width="2.5"/>` +
  `<line x1="160" y1="98" x2="224" y2="98" stroke="#c85a32" stroke-width="2.5"/>` +
  `<text x="192" y="90" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#c85a32">r=${r}</text>` +
  `<text x="234" y="102" font-family="sans-serif" font-size="12" font-weight="bold" fill="#173e34">${2 * r} cm</text>` +
  `<text x="160" y="184" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#8a4715">Tính diện tích 4 góc màu vàng ngoài hình tròn</text>`
);
const svgRectShrink = (p1, p2) => svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="58" y="36" width="204" height="122" fill="#f7e3b5" stroke="#c85a32" stroke-width="2" stroke-dasharray="5 3"/>` +
  `<rect x="58" y="36" width="174" height="92" fill="#e2efd4" stroke="#173e34" stroke-width="2.5"/>` +
  `<rect x="232" y="128" width="30" height="30" fill="#f2b880" stroke="#c85a32" stroke-width="1.8"/>` +
  `<text x="145" y="86" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">Hình mới: P = ${p2} cm</text>` +
  `<text x="160" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#8a4715">Hình cũ: P = ${p1} cm (phần cam bị cắt bớt)</text>` +
  `<text x="160" y="182" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4f6359">Hai dải bị cắt giao nhau tại 1 hình vuông góc</text>`
);
const svgRectDiagAEGD = k => {
  const ex=56+208/k, gx=56+208*k/(2*k-1), gy=158-124*k/(2*k-1);
  return svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<rect x="56" y="34" width="208" height="124" fill="#edf4e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<polygon points="56,34 ${ex},34 ${gx},${gy} 56,158" fill="#f8d59b" fill-opacity="0.85" stroke="#b56c2a" stroke-width="2.2"/>` +
  `<line x1="56" y1="158" x2="264" y2="34" stroke="#173e34" stroke-width="2"/>` +
  `<line x1="${ex}" y1="34" x2="264" y2="158" stroke="#2e6f5b" stroke-width="2"/>` +
  `<circle cx="${ex}" cy="34" r="4" fill="#b56c2a"/><circle cx="${gx}" cy="${gy}" r="4.5" fill="#c85a32"/>` +
  `<text x="44" y="30" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">A</text>` +
  `<text x="268" y="30" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">B</text>` +
  `<text x="268" y="168" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">C</text>` +
  `<text x="42" y="168" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">D</text>` +
  `<text x="${ex-5}" y="24" font-family="sans-serif" font-size="13" font-weight="bold" fill="#b56c2a">E</text>` +
  `<text x="${gx+12}" y="${gy+4}" font-family="sans-serif" font-size="13" font-weight="bold" fill="#c85a32">G</text>` +
  `<text x="160" y="185" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">AE = 1/${k} AB · G là giao điểm của DB và EC</text>`
  );
};
const svgTrapezoidRatio = k => {
  const bx=104+216/k, px=52+(bx-52)*k/(2*k+1), py=156-122*k/(2*k+1);
  return svgUri(
  `<rect width="320" height="200" rx="12" fill="#f7faf7"/>` +
  `<polygon points="104,34 ${bx},34 268,156 52,156" fill="#edf4e3" stroke="#173e34" stroke-width="2.5"/>` +
  `<polygon points="78,95 ${px},${py} 52,156" fill="#c3e6df" fill-opacity="0.9" stroke="#174c3c" stroke-width="2"/>` +
  `<line x1="104" y1="34" x2="268" y2="156" stroke="#173e34" stroke-width="1.8" stroke-dasharray="4 3"/>` +
  `<line x1="78" y1="95" x2="268" y2="156" stroke="#2e6f5b" stroke-width="1.8"/>` +
  `<line x1="${bx}" y1="34" x2="52" y2="156" stroke="#c85a32" stroke-width="1.8" stroke-dasharray="4 3"/>` +
  `<circle cx="78" cy="95" r="4" fill="#174c3c"/>` +
  `<text x="94" y="28" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">A</text>` +
  `<text x="${bx+5}" y="28" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">B</text>` +
  `<text x="272" y="164" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">C</text>` +
  `<text x="38" y="164" font-family="sans-serif" font-size="13" font-weight="bold" fill="#173e34">D</text>` +
  `<text x="55" y="94" font-family="sans-serif" font-size="13" font-weight="bold" fill="#174c3c">N</text>` +
  `<circle cx="${px}" cy="${py}" r="3" fill="#173e34"/><text x="${px+6}" y="${py+23}" font-size="14" font-family="sans-serif" fill="#173e34">P</text>` +
  `<text x="160" y="184" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4f6359">CD = ${k} × AB. Điểm N ở chính giữa AD.</text>`
  );
};

function inferMathMethod(prompt, solution, image) {
  // Match the task before scanning incidental vocabulary in a worked answer.
  if (/viết thêm chữ số 0 vào giữa hai chữ số|^Một số có 6 chữ số được viết/u.test(prompt)) return 'place';
  if (/^(Vòi 1 cần|Mở cả hai vòi|Đội 1 cần|Máy in A cần|Hai người cùng làm một công việc)/u.test(prompt)) return 'unit';
  if (/^(Hai xe đi cùng chiều|Xe B đi sau xe A|Hai xe xuất phát cùng lúc từ A và B|Lúc 8 giờ, một ô tô xuất phát)/u.test(prompt)) return 'diagram';
  if (/^Cửa hàng giảm giá .*so với giá gốc/u.test(prompt)) return 'reverse';
  if (/^Tính tổng 1\/2 \+ 1\/6|^Mỗi mẫu số là tích của ba số|^Tính tổng S = 1\/2 \+ 1\/4|^Tính S = \(2²/u.test(prompt)) return 'group';
  if (/^Cho n là số nguyên dương\. Gọi d là ước chung/u.test(prompt)) return 'pattern';
  const txt = `${prompt} ${solution}`.toLowerCase();
  if (image || /diện tích|chu vi|tam giác|hình vuông|hình chữ nhật|hình tròn|hình thang|lập phương|góc/.test(txt)) return 'measure';
  if (/ngược|ban đầu|trước khi|lúc đầu/.test(txt)) return 'reverse';
  if (/tỉ số|phần trăm|tuổi|sơ đồ|lớn hơn|bé hơn|hiệu/.test(txt)) return 'diagram';
  if (/quy luật|dãy số|chia hết|số dư|tận cùng|mod|lũy thừa/.test(txt)) return 'pattern';
  if (/có bao nhiêu cách|tổ hợp|bắt tay|tô màu|dirichlet|lập số|ước|bội|tối đa|nhỏ nhất|lớn nhất/.test(txt)) return 'table';
  return 'group';
}
function formatMathBankSolution(solution, answer) {
  const displayAnswer = String(answer).replace(/^(\d+)\.(\d+)$/, '$1,$2');
  const s = String(solution || '').trim();
  if (!s || s.includes('Bước 1:')) return s;
  const rawSteps = s
    .split(/\s*⇒\s*|\.\s+(?=[A-ZĐÂĂÊÔƠƯ0-9])/)
    .map(x => x.trim().replace(/\.+$/, ''))
    .filter(Boolean);
  if (rawSteps.length <= 1) {
    return `Bước 1: ${s.replace(/\.+$/, '')}.\nĐáp số: ${displayAnswer}.`;
  }
  const lines = rawSteps.map((step, i) => `Bước ${i + 1}: ${step}.`);
  if (!/đáp số/i.test(lines.at(-1))) lines.push(`Đáp số: ${displayAnswer}.`);
  return lines.join('\n');
}

function primeFactorStr(n) {
  let m = Math.abs(Math.floor(n)), d = 2;
  const parts = [];
  while (d * d <= m) {
    let c = 0;
    while (m % d === 0) { m = Math.floor(m / d); c++; }
    if (c) parts.push(c > 1 ? `${d}^${c}` : String(d));
    d++;
  }
  if (m > 1) parts.push(String(m));
  return parts.join(' × ') || String(n);
}
function listPrimesInRange(lo, hi) {
  const res = [];
  for (let x = Math.max(2, lo); x <= hi; x++) {
    let ok = true;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) { ok = false; break; }
    if (ok) res.push(x);
  }
  return res;
}
function inferMathBankRefs(grade, prompt, solution) {
  const txt = `${prompt} ${solution}`.toLowerCase();
  const refs = [];
  const add = (route, note) => {
    if (!refs.some(r => r.route === route)) refs.push({ route, note });
  };
  if (grade === 5) {
    if (/viết thêm chữ số 0 vào giữa hai chữ số/u.test(prompt)) {
      add('reasoning/5/6', 'Thử các chữ số hàng chục rồi kiểm tra chữ số hàng đơn vị');
      return refs;
    }
    if (/^(Vòi 1 cần|Mở cả hai vòi|Đội 1 cần|Máy in A cần|Hai người cùng làm một công việc)/u.test(prompt)) {
      add('learn/G05T07/2', 'Tính phần việc mỗi bên làm trong một giờ');
    }
    if (/hình tròn|bán kính|đường kính|3,14|π/.test(txt)) {
      add(/chu vi/.test(txt) ? 'learn/G05T11/0' : /vành khăn|góc nằm ngoài|góc hình vuông nằm ngoài|bán nguyệt/.test(txt) ? 'learn/G05T11/2' : 'learn/G05T11/1', 'Chu vi, diện tích hình tròn và phần hình ghép');
    }
    if (/hình thang/.test(txt)) add(/tăng|kéo dài|đáy bé/.test(txt) ? 'learn/G05T10/2' : 'learn/G05T10/0', 'Diện tích hình thang và tìm đáy/chiều cao');
    if (/tam giác|dmn|bmnc/.test(txt)) add('learn/G05T09/2', 'Diện tích tam giác, tỉ số diện tích và trừ hình bao quanh');
    if (/lập phương|hình hộp|mặt lộ ra|không nắp|thể tích/.test(txt)) {
      if (/không nắp|diện tích toàn phần|diện tích xung quanh/.test(txt)) add('learn/G05T12/0', 'Diện tích xung quanh, toàn phần hình hộp và hộp không nắp');
      else if (/xếp|sơn|mặt lộ|mực nước|thả/.test(txt)) add('learn/G05T12/2', 'Mực nước và xếp khối lập phương đếm mặt sơn lộ ra');
      else add('learn/G05T12/1', 'Thể tích hình hộp chữ nhật, hình lập phương và tìm chiều cao');
    }
    if (/vận tốc|quãng đường|đoàn tàu|ngược chiều|cùng chiều|km\/h|m\/giây|rời bến|nghỉ.*phút|xuôi dòng|ngược dòng/.test(txt)) {
      if (/xuôi dòng|ngược dòng|dòng nước/.test(txt)) add('learn/G05T13/2', 'Chuyển động trên dòng nước và vận tốc trung bình');
      else if (/đoàn tàu|ngược chiều|cùng chiều|gặp nhau|đuổi kịp/.test(txt)) add('learn/G05T13/1', 'Chuyển động ngược chiều, cùng chiều và đoàn tàu qua cầu');
      else add('learn/G05T13/0', 'Đổi giờ–phút, tách giờ nghỉ và công thức s = v × t');
    }
    if (/%|phần trăm|nồng độ|giảm giá|giá gốc|dung dịch/.test(txt)) {
      add(/nồng độ|dung dịch|nước lọc|liên tiếp/.test(txt) ? 'learn/G05T08/2' : 'learn/G05T08/1', 'Bài toán tỉ số phần trăm, tìm giá gốc và nồng độ');
      if (/giá gốc|ngược|nước lọc/.test(txt)) add('reasoning/5/5', 'Kỹ năng suy ngược với tỉ số và phần trăm');
    }
    if (/tỉ số|tỉ lệ|gấp .* lần|tuổi|năng suất|ngày công|vòi nước|giả thiết tạm|gà.*chó|chân/.test(txt)) {
      add(/ngày công|năng suất|vòi nước/.test(txt) ? 'learn/G05T07/2' : 'learn/G05T07/0', 'Bài toán tỉ số, chia phần bằng nhau và tổng ngày công');
    }
    if (/số thập phân|dấu phẩy/.test(txt) && !/3,14|π|%/.test(txt)) add('learn/G05T05/0', 'Phép tính với số thập phân và quy tắc dấu phẩy');
    if (/phân số|1\/|tử số|mẫu số|hỗn số|tổng.*1\/\(/.test(txt)) add('learn/G05T01/0', 'Quy đồng, rút gọn và tính nhanh với phân số');
    if (/héc-ta|ha\b|dm³|cm³|m².*đổi|đổi đơn vị/.test(txt)) add('learn/G05T06/0', 'Đổi đơn vị đo diện tích và thể tích');
    if (/bcnn|cùng reo|chu kỳ/.test(txt)) add('learn/G06T04/1', 'Tìm BCNN và bài toán chu kỳ gặp lại nhỏ nhất');
    if (/chữ số|trang sách|đếm số|có bao nhiêu số|tô màu|bắt tay|cách chọn|chia hết|số dư|tận cùng/.test(txt)) {
      add('reasoning/5/6', 'Kỹ năng chia trường hợp và đếm đủ cấu hình');
      if (/trang|chữ số/.test(txt)) add('reasoning/5/0', 'Đếm theo điểm đổi quy luật');
    }
    if (/trung bình cộng/.test(txt)) add('learn/G05T14/0', 'Đọc bảng số liệu, tính tổng và trung bình cộng');
    if (/hình vuông|hình chữ nhật|chu vi|diện tích/.test(txt) && !refs.length) add('learn/G05T09/0', 'Tách ghép hình phẳng và công thức diện tích');
    if (!refs.length) add('learn/G05T01/2', 'Thứ tự phép tính và vận dụng tổng hợp Toán 5');
  } else if (grade === 6) {
    if (/trung điểm|đoạn thẳng|điểm phân biệt|tia/.test(txt)) {
      add(/trung điểm/.test(txt) ? 'learn/G06T11/2' : /nằm giữa|cộng đoạn/.test(txt) ? 'learn/G06T11/1' : 'learn/G06T11/0', 'Đoạn thẳng, điểm nằm giữa và trung điểm');
    }
    if (/góc|kề bù|180°|90°|đồng vị/.test(txt)) add(/kề bù|180°|đồng vị|tỉ lệ/.test(txt) ? 'learn/G06T12/2' : 'learn/G06T12/0', 'Phân loại góc và hai góc kề bù (tổng 180°)');
    if (/đối xứng/.test(txt)) add(/tâm đối xứng/.test(txt) ? 'learn/G06T10/1' : 'learn/G06T10/0', 'Trục đối xứng và tâm đối xứng của hình phẳng');
    if (/ước chung|ưcln|chia đều.*phần thưởng|chia đều.*nhóm/.test(txt)) add(/phần thưởng|nhóm|chia đều/.test(txt) ? 'learn/G06T04/2' : 'learn/G06T04/0', 'Tìm ƯCLN và bài toán chia đều không dư');
    if (/bội chung|bcnn|cùng chớp|cùng gặp|chu kỳ|chia 3 dư 2/.test(txt)) {
      add(/cùng chớp|cùng gặp|chu kỳ/.test(txt) ? 'learn/G06T04/2' : 'learn/G06T04/1', 'Tìm BCNN và bài toán chu kỳ gặp lại nhỏ nhất');
      add('reasoning/6/0', 'Kỹ năng tìm chu kỳ chung');
    }
    if (/số ước|nguyên tố|chia hết|số dư|giai thừa|!|chữ số tận cùng/.test(txt)) {
      add(/số ước|phân tích/.test(txt) ? 'learn/G06T03/2' : /nguyên tố/.test(txt) ? 'learn/G06T03/1' : 'learn/G06T03/0', 'Chia hết, số nguyên tố và phân tích thừa số nguyên tố');
    }
    if (/lũy thừa|2\^|3\^|7\^|²|³|số mũ/.test(txt)) add('learn/G06T02/0', 'Lũy thừa với số mũ tự nhiên và quy luật số mũ');
    if (/giá trị tuyệt đối|\|x|trục số/.test(txt)) add('learn/G06T05/1', 'Số nguyên, trục số và giá trị tuyệt đối |x|');
    else if (/tìm số nguyên x|tìm x|chuyển vế|ngoặc/.test(txt)) add('learn/G06T06/1', 'Quy tắc dấu ngoặc và tìm số nguyên x bằng chuyển vế');
    else if (/tích.*âm|nhân.*âm|chia.*âm/.test(txt)) add('learn/G06T06/2', 'Nhân, chia số nguyên và quy tắc dấu');
    else if (/số nguyên|nhiệt độ/.test(txt)) add('learn/G06T06/0', 'Cộng và trừ hai số nguyên');
    if (/phân số|tối giản|1\/\(/.test(txt)) add('learn/G06T07/1', 'Phép tính phân số và kỹ thuật biến đổi phân số');
    if (/%|phần trăm|giảm giá|lãi/.test(txt)) add(/giá gốc|lãi|vat/.test(txt) ? 'learn/G06T08/2' : 'learn/G06T08/1', 'Tỉ số phần trăm và bài toán giảm giá/lãi suất');
    if (/tập hợp|giao|hợp|dirichlet|biểu đồ ven|ít nhất.*hai số|3 môn/.test(txt)) add('learn/G06T01/2', 'Tập hợp, biểu đồ Ven và suy luận logic');
    if (/xác suất|tần số/.test(txt)) add('learn/G06T14/1', 'Công thức tính xác suất thực nghiệm (tần số tương đối)');
    if (/biểu đồ|bảng thống kê/.test(txt)) add('learn/G06T13/1', 'Đọc biểu đồ tranh, cột và bảng thống kê');
    if (/hình chữ nhật|hình vuông|hình thoi|bình hành|diện tích|chu vi|lưới ô vuông/.test(txt)) add('learn/G06T09/1', 'Hình phẳng, tách–ghép và diện tích thực tế');
    if (!refs.length) add('learn/G06T02/1', 'Thứ tự phép tính và biến đổi biểu thức Toán 6');
  }
  return refs.slice(0, 2);
}

function qItem(id, grade, tier, prompt, answer, solution, label = 'Kết quả', hint = 'Đọc kỹ dữ kiện, viết phép tính rõ ràng rồi thử lại kết quả.', image = '', imageAlt = '') {
  const tierCode = tier === 'basic' ? 'C' : tier === 'advanced' ? 'V' : tier === 'challenge' ? 'N' : 'T';
  const tierLabel = tier === 'basic' ? 'Cơ bản' : tier === 'advanced' ? 'Nâng cao' : tier === 'challenge' ? 'Thử thách - Trường chuyên' : 'Đột phá';
  const refs = (grade === 5 || grade === 6) ? inferMathBankRefs(grade, prompt, solution) : [];
  return {
    id,
    grade,
    unit: `MX${grade}`,
    subject: 'math',
    mathBankExam: true,
    method: inferMathMethod(prompt, solution, image),
    tier: tierCode,
    level: tierLabel,
    prompt,
    image,
    imageAlt,
    labels: [label],
    answers: [String(answer)],
    solution: (grade === 5 || grade === 6) ? formatMathBankSolution(solution, answer) : solution,
    refs,
    why: `Đề luyện Toán lớp ${grade} (${tierLabel}) — sinh từ ngân hàng dạng bài chuẩn.`,
    hints: [hint, 'Kiểm tra lại đơn vị và thứ tự phép tính.', 'Thử thay đáp số ngược lại vào đề để kiểm chứng.']
  };
}

// ==================== GRADE 4 GENERATORS ====================
const G4_BASIC = [
  (rng, id) => {
    const a = rng.int(12500, 48900), b = rng.int(11400, 39800);
    return qItem(id, 4, 'basic', `Tính tổng: ${a} + ${b} = ?`, a + b, `Đặt tính cộng thẳng hàng: ${a} + ${b} = ${a + b}.`);
  },
  (rng, id) => {
    const a = rng.int(45000, 95000), b = rng.int(12000, 44000);
    return qItem(id, 4, 'basic', `Tính hiệu: ${a} − ${b} = ?`, a - b, `Đặt tính trừ thẳng hàng: ${a} − ${b} = ${a - b}.`);
  },
  (rng, id) => {
    const a = rng.int(112, 485), b = rng.int(12, 39);
    return qItem(id, 4, 'basic', `Tính tích: ${a} × ${b} = ?`, a * b, `Nhân từng chữ số rồi cộng các tích riêng: ${a} × ${b} = ${a * b}.`);
  },
  (rng, id) => {
    const b = rng.int(12, 36), q = rng.int(24, 95), a = b * q;
    return qItem(id, 4, 'basic', `Tính thương: ${a} : ${b} = ?`, q, `Vì ${b} × ${q} = ${a} nên ${a} : ${b} = ${q}.`);
  },
  (rng, id) => {
    const d = rng.pick([5, 6, 7, 8, 9, 12]), a = rng.int(1, d - 1), b = rng.int(1, d - 1);
    return qItem(id, 4, 'basic', `Tính tổng hai phân số cùng mẫu (rút gọn nếu cần): ${a}/${d} + ${b}/${d}`, fracStr(a + b, d), `Cộng tử giữ nguyên mẫu: (${a} + ${b})/${d} = ${a + b}/${d} = ${fracStr(a + b, d)}.`);
  },
  (rng, id) => {
    const d1 = rng.pick([2, 3, 4, 5]), k = rng.int(2, 4), d2 = d1 * k;
    const a = rng.int(1, d1 - 1), b = rng.int(1, d2 - 1);
    const num = a * k + b;
    return qItem(id, 4, 'basic', `Tính ${a}/${d1} + ${b}/${d2}. Viết kết quả dưới dạng phân số tối giản.`, fracStr(num, d2), `Quy đồng mẫu chung ${d2}: ${a * k}/${d2} + ${b}/${d2} = ${num}/${d2} = ${fracStr(num, d2)}.`);
  },
  (rng, id) => {
    const w = rng.int(6, 18), l = w + rng.int(4, 15);
    return qItem(id, 4, 'basic', `Một hình chữ nhật có chiều dài ${l} cm và chiều rộng ${w} cm. Tính chu vi hình chữ nhật (cm).`, 2 * (l + w), `Chu vi = (${l} + ${w}) × 2 = ${2 * (l + w)} cm.`, 'Chu vi (cm)', 'Chu vi hình chữ nhật = (dài + rộng) × 2.', svgRect(l, w, 'cm', 'Tính chu vi (đường bao xung quanh)'), `Hình chữ nhật dài ${l} cm rộng ${w} cm`);
  },
  (rng, id) => {
    const w = rng.int(5, 16), l = w + rng.int(3, 14);
    return qItem(id, 4, 'basic', `Một mảnh vườn hình chữ nhật dài ${l} m, rộng ${w} m. Tính diện tích mảnh vườn (m²).`, l * w, `Diện tích = ${l} × ${w} = ${l * w} m².`, 'Diện tích (m²)', 'Diện tích hình chữ nhật = dài × rộng.', svgRect(l, w, 'm', 'Tính diện tích mảnh vườn'), `Mảnh vườn chữ nhật dài ${l} m rộng ${w} m`);
  },
  (rng, id) => {
    const avg = rng.int(18, 45), d1 = rng.int(2, 9), d2 = rng.int(1, 7);
    const x1 = avg - d1, x2 = avg + d2, x3 = avg + d1 - d2;
    return qItem(id, 4, 'basic', `Tìm trung bình cộng của ba số: ${x1}, ${x2} và ${x3}.`, avg, `Tổng ba số là ${x1 + x2 + x3}. Trung bình cộng = ${x1 + x2 + x3} : 3 = ${avg}.`);
  },
  (rng, id) => {
    const small = rng.int(14, 48), diff = rng.int(6, 28), big = small + diff, sum = small + big;
    return qItem(id, 4, 'basic', `Tổng của hai số là ${sum}, hiệu của hai số là ${diff}. Tìm số lớn.`, big, `Số lớn = (Tổng + Hiệu) : 2 = (${sum} + ${diff}) : 2 = ${big}.`);
  },
  (rng, id) => {
    const h = rng.int(2, 6), m = rng.int(10, 50);
    return qItem(id, 4, 'basic', `${h} giờ ${m} phút bằng bao nhiêu phút?`, h * 60 + m, `1 giờ = 60 phút ⇒ ${h} × 60 + ${m} = ${h * 60 + m} phút.`, 'Số phút');
  },
  (rng, id) => {
    const t = rng.int(2, 8), kg = rng.int(15, 95);
    return qItem(id, 4, 'basic', `${t} tạ ${kg} kg bằng bao nhiêu ki-lô-gam?`, t * 100 + kg, `1 tạ = 100 kg ⇒ ${t} × 100 + ${kg} = ${t * 100 + kg} kg.`, 'Số kg');
  }
];

const G4_ADV = [
  (rng, id) => {
    const d = rng.pick([3, 4, 5, 6, 8]), n = rng.int(2, d - 1), unit = rng.int(6, 18), total = d * unit;
    return qItem(id, 4, 'advanced', `Một thùng có ${total} lít dầu. Người ta lấy ra ${n}/${d} số dầu đó. Hỏi trong thùng còn lại bao nhiêu lít dầu?`, total - n * unit, `Chia đều ${total} lít thành ${d} phần, mỗi phần có ${total} : ${d} = ${unit} lít. Lấy ${n} phần tức là lấy ${unit} × ${n} = ${n * unit} lít. Trong thùng còn ${total} − ${n * unit} = ${total - n * unit} lít.`, 'Số lít còn lại');
  },
  (rng, id) => {
    const p1 = rng.int(2, 5), p2 = p1 + rng.int(1, 4), part = rng.int(5, 16), sum = (p1 + p2) * part;
    return qItem(id, 4, 'advanced', `Hai kho chứa tất cả ${sum} tấn thóc. Nếu chia lượng thóc thành những phần bằng nhau thì kho thứ nhất có ${p1} phần, kho thứ hai có ${p2} phần. Kho thứ nhất có bao nhiêu tấn thóc?`, p1 * part, `Tỉ số lượng thóc ở hai kho là ${p1} : ${p2}. Cả hai kho có ${p1} + ${p2} = ${p1 + p2} phần bằng nhau. Mỗi phần nặng ${sum} : ${p1 + p2} = ${part} tấn. Kho thứ nhất có ${p1} phần, tức ${p1} × ${part} = ${p1 * part} tấn.`, 'Số tấn');
  },
  (rng, id) => {
    const p1 = rng.int(2, 4), p2 = p1 + rng.int(2, 4), part = rng.int(4, 15), diff = (p2 - p1) * part;
    return qItem(id, 4, 'advanced', `Số lớn hơn số bé ${diff} đơn vị. Số bé bằng ${p1}/${p2} số lớn. Số lớn là bao nhiêu?`, p2 * part, `Vẽ số bé bằng ${p1} phần, số lớn bằng ${p2} phần, mỗi phần dài như nhau. Hiệu hai số là ${diff}, ứng với ${p2} − ${p1} = ${p2 - p1} phần. Mỗi phần là ${diff} : ${p2 - p1} = ${part}. Số lớn là ${p2} × ${part} = ${p2 * part}.`);
  },
  (rng, id) => {
    const d1 = rng.int(6, 16) * 2, d2 = rng.int(5, 14) * 2;
    return qItem(id, 4, 'advanced', `Một hình thoi có độ dài hai đường chéo lần lượt là ${d1} cm và ${d2} cm. Tính diện tích hình thoi (cm²).`, (d1 * d2) / 2, `Diện tích hình thoi bằng một nửa tích độ dài hai đường chéo. Nhân hai độ dài được ${d1} × ${d2} = ${d1*d2}. Chia đôi kết quả, em được ${d1*d2} : 2 = ${(d1 * d2) / 2} cm².`, 'Diện tích (cm²)', 'Diện tích hình thoi bằng nửa tích hai đường chéo.', svgRhombus(d1, d2), `Hình thoi có hai đường chéo ${d1} cm và ${d2} cm`);
  },
  (rng, id) => {
    const n1 = rng.int(3, 7), price = rng.int(7, 19), n2 = n1 + rng.int(2, 6);
    return qItem(id, 4, 'advanced', `Mỗi quyển vở có cùng một giá. Lan mua ${n1} quyển hết ${n1 * price} nghìn đồng. Minh mua ${n2} quyển. Minh phải trả bao nhiêu nghìn đồng?`, n2 * price, `Lan trả ${n1 * price} nghìn đồng cho ${n1} quyển. Chia đều số tiền đó cho ${n1}, em tìm được giá một quyển là ${n1 * price} : ${n1} = ${price} nghìn đồng. Minh mua ${n2} quyển nên trả ${n2} × ${price} = ${n2 * price} nghìn đồng.`, 'Số nghìn đồng');
  },
  (rng, id) => {
    const start = rng.int(2, 9), step = rng.int(3, 7), n = rng.int(12, 25);
    const nth = start + (n - 1) * step;
    return qItem(id, 4, 'advanced', `Ba số đầu của một dãy số là ${start}, ${start + step}, ${start + 2 * step}. Từ số này sang số tiếp theo, em luôn cộng thêm cùng một số. Số thứ ${n} của dãy là số nào?`, nth, `Mỗi lần em cộng thêm ${start + step} − ${start} = ${step}. Từ số đầu đến số thứ ${n} cần ${n} − 1 = ${n - 1} lần cộng. Vậy số cần tìm là ${start} + ${n - 1} × ${step} = ${nth}.`);
  },
  (rng, id) => {
    const init = rng.int(12, 36) * 2, give = Math.min(rng.int(4, 15), init / 2 - 1), left = init / 2 - give;
    return qItem(id, 4, 'advanced', `Lan có một số nhãn vở. Lần đầu Lan cho em một nửa số nhãn. Lần sau Lan cho em thêm ${give} nhãn. Sau cả hai lần, Lan còn ${left} nhãn. Hỏi lúc đầu Lan có bao nhiêu nhãn vở?`, init, `Ngay trước lần cho thứ hai, Lan có ${left} + ${give} = ${init / 2} nhãn vở. Đây là nửa số nhãn mà Lan giữ lại sau lần cho thứ nhất. Vậy lúc đầu Lan có ${init / 2} × 2 = ${init} nhãn vở.`);
  },
  (rng, id) => {
    const side = rng.int(4, 11);
    return qItem(id, 4, 'advanced', `Ghép sát 2 hình vuông bằng nhau cạnh ${side} cm thành một hình chữ nhật. Tính chu vi hình chữ nhật mới (cm).`, 6 * side, `Hai cạnh nối tiếp nhau tạo thành chiều dài ${side} + ${side} = ${2 * side} cm. Chiều rộng vẫn là ${side} cm. Đi quanh mép ngoài có hai chiều dài và hai chiều rộng nên chu vi bằng (${2 * side} + ${side}) × 2 = ${6 * side} cm.`, 'Chu vi (cm)', 'Cạnh ghép ở giữa không nằm ngoài đường bao.', svgTwoSquares(side), `Hai hình vuông cạnh ${side} cm ghép thành hình chữ nhật`);
  },
  (rng, id) => {
    const a = rng.int(15, 45), b = rng.int(3, 9), c = rng.int(11, 29);
    const val = a * (b + c);
    return qItem(id, 4, 'advanced', `Tính nhanh ${a} × ${b} + ${a} × ${c}.`, val, `Cả hai tích đều có thừa số ${a}. Gộp ${b} nhóm và ${c} nhóm, mỗi nhóm có ${a}, em được ${a} × (${b} + ${c}) = ${a} × ${b + c} = ${val}.`);
  },
  (rng, id) => {
    const n = rng.int(6, 15);
    const sum = (n * (n + 1)) / 2;
    return qItem(id, 4, 'advanced', `Tính tổng các số tự nhiên liên tiếp từ 1 đến ${n}.`, sum, `Viết hai hàng số thẳng cột. Hàng trên đếm từ 1 đến ${n}, hàng dưới đếm từ ${n} về 1. Mỗi cột có tổng bằng nhau vì 1 + ${n} = 2 + ${n-1} = ${n+1}. Cả ${n} cột có tổng ${n} × ${n+1} = ${2*sum}. Dãy đã được tính hai lần nên tổng cần tìm là ${2*sum} : 2 = ${sum}.`);
  },
  (rng, id) => {
    const base = rng.int(8, 22), h = rng.int(5, 14);
    return qItem(id, 4, 'advanced', `Một hình bình hành có độ dài đáy ${base} cm và chiều cao ${h} cm. Tính diện tích hình bình hành (cm²).`, base * h, `Chọn chiều cao vuông góc với đáy. Cắt và ghép phần tam giác ở một đầu sang đầu kia, em được hình chữ nhật có cùng đáy và chiều cao. Diện tích là ${base} × ${h} = ${base * h} cm².`, 'Diện tích (cm²)', 'Diện tích hình bình hành = đáy × chiều cao.', svgParallelogram(base, h), `Hình bình hành đáy ${base} cm cao ${h} cm`);
  },
  (rng, id) => {
    const d = rng.pick([3, 4, 5]), x = rng.int(5, 15), rem = (d - 1) * x;
    return qItem(id, 4, 'advanced', `An đã đọc 1/${d} số trang của một quyển sách. An còn ${rem} trang chưa đọc. Quyển sách có tất cả bao nhiêu trang?`, d * x, `Chia số trang sách thành ${d} phần bằng nhau. An đã đọc 1 phần nên còn ${d} − 1 = ${d - 1} phần. Mỗi phần có ${rem} : ${d - 1} = ${x} trang. Cả quyển có ${x} × ${d} = ${d * x} trang.`);
  }
];

const G4_CHG = [
  (rng, id) => {
    // Classic 3-friend doubling backward problem (Ams/Archimedes)
    const end = rng.int(4, 12) * 4; // divisible by 4
    const chi0 = end / 2, binh1 = end + chi0, binh0 = binh1 / 2, an0 = end + binh0;
    const total = end * 3;
    return qItem(id, 4, 'challenge', `An, Bình và Chi có tất cả ${total} viên bi. An cho Bình thêm đúng bằng số bi Bình đang có. Sau đó, Bình cho Chi thêm đúng bằng số bi Chi đang có. Bây giờ ba bạn có số bi bằng nhau. Lúc đầu An có bao nhiêu viên bi?`, an0, `Tổng số bi không đổi nên cuối cùng mỗi bạn có ${total} : 3 = ${end} viên.\nLần thứ hai, số bi của Chi tăng gấp đôi. Trước đó Chi có ${end} : 2 = ${chi0} viên. Bình đã cho Chi ${chi0} viên nên ngay trước khi cho, Bình có ${end} + ${chi0} = ${binh1} viên.\nLần thứ nhất, số bi của Bình cũng tăng gấp đôi. Lúc đầu Bình có ${binh1} : 2 = ${binh0} viên. An đã cho Bình ${binh0} viên và còn ${end} viên. Vậy lúc đầu An có ${end} + ${binh0} = ${an0} viên.`);
  },
  (rng, id) => {
    // 2-round half + extra backward
    const left = rng.int(3, 9), e2 = rng.int(1, 5), e1 = rng.int(1, 5);
    const mid = (left + e2) * 2, init = (mid + e1) * 2;
    return qItem(id, 4, 'challenge', `Minh cho Tuấn một nửa số thẻ của mình rồi cho Tuấn thêm ${e1} thẻ. Minh tiếp tục cho Hùng một nửa số thẻ còn lại rồi cho Hùng thêm ${e2} thẻ. Cuối cùng Minh còn ${left} thẻ. Lúc đầu Minh có bao nhiêu thẻ?`, init, `Làm ngược từ lượt cho Hùng. Cộng lại ${e2} thẻ vừa cho thêm, Minh có ${left} + ${e2} = ${left + e2} thẻ. Đây là một nửa số thẻ trước lượt cho Hùng, nên khi ấy Minh có ${left + e2} × 2 = ${mid} thẻ.\nCộng lại ${e1} thẻ đã cho thêm Tuấn, Minh có ${mid} + ${e1} = ${mid + e1} thẻ. Đây là một nửa số thẻ ban đầu, nên lúc đầu Minh có ${mid + e1} × 2 = ${init} thẻ.`);
  },
  (rng, id) => {
    // Chicken & rabbit / assumption method
    const chickens = rng.int(4, 14), rabbits = rng.int(3, 12), total = chickens + rabbits, legs = 2 * chickens + 4 * rabbits;
    return qItem(id, 4, 'challenge', `Trong chuồng có tất cả ${total} con gà và thỏ. Đếm được ${legs} chân. Mỗi con gà có 2 chân, mỗi con thỏ có 4 chân. Có bao nhiêu con thỏ?`, rabbits, `Nếu cả ${total} con đều là gà thì có ${total} × 2 = ${2 * total} chân, thiếu ${legs} − ${2 * total} = ${legs - 2 * total} chân. Mỗi lần thay một con gà bằng một con thỏ, số chân tăng 4 − 2 = 2. Vậy có ${legs - 2 * total} : 2 = ${rabbits} con thỏ.`);
  },
  (rng, id) => {
    // Case counting: 3-digit numbers divisible by 5 with 0
    const digits = rng.pick([[0, 1, 2, 5], [0, 1, 3, 5], [0, 2, 4, 5], [0, 1, 2, 3, 5]]);
    const n = digits.length;
    const end0 = (n - 1) * (n - 2);
    const end5 = (n - 2) * (n - 2);
    return qItem(id, 4, 'challenge', `Dùng các chữ số ${digits.join(', ')} để viết số có ba chữ số. Mỗi chữ số chỉ được dùng một lần trong mỗi số. Em viết được bao nhiêu số chia hết cho 5?`, end0 + end5, `Số chia hết cho 5 phải tận cùng bằng 0 hoặc 5. Chữ số hàng trăm phải khác 0.\nNếu tận cùng bằng 0, có ${n - 1} cách chọn hàng trăm rồi còn ${n - 2} cách chọn hàng chục. Có ${n - 1} × ${n - 2} = ${end0} số.\nNếu tận cùng bằng 5, hàng trăm phải khác cả 0 và 5 nên có ${n - 2} cách chọn. Hàng chục được dùng 0, có ${n - 2} cách chọn. Có ${n - 2} × ${n - 2} = ${end5} số.\nTổng cộng có ${end0} + ${end5} = ${end0 + end5} số.`);
  },
  (rng, id) => {
    // Age problem
    const diff = rng.int(22, 32), k = rng.pick([3, 4, 5]);
    // Ensure diff divisible by (k-1)
    const adjDiff = Math.ceil(diff / (k - 1)) * (k - 1);
    const childNow = adjDiff / (k - 1) - rng.int(1, 3);
    const years = adjDiff / (k - 1) - childNow;
    const momNow = childNow + adjDiff;
    return qItem(id, 4, 'challenge', `Hiện nay mẹ ${momNow} tuổi và con ${childNow} tuổi. Hỏi sau mấy năm nữa thì tuổi mẹ gấp ${k} lần tuổi con?`, years, `Mỗi năm mẹ và con cùng tăng một tuổi nên mẹ luôn hơn con ${momNow} − ${childNow} = ${adjDiff} tuổi. Khi tuổi mẹ gấp ${k} lần tuổi con, hiệu số tuổi ứng với ${k} − 1 = ${k - 1} lần tuổi con. Khi đó con ${adjDiff} : ${k - 1} = ${adjDiff / (k - 1)} tuổi. Từ bây giờ cần thêm ${adjDiff / (k - 1)} − ${childNow} = ${years} năm.`);
  },
  (rng, id) => {
    // Cut square perimeter increase
    const s = rng.int(5, 12);
    return qItem(id, 4, 'challenge', `Một hình vuông cạnh ${s} cm được ghép từ các ô vuông nhỏ cạnh 1 cm. Em bỏ một ô ở hàng trên cùng, ngay bên phải ô đầu tiên. Chu vi phần còn lại là bao nhiêu xăng-ti-mét?`, 4 * s + 2, `Chu vi ban đầu là ${s} × 4 = ${4 * s} cm. Khi bỏ ô màu vàng, mép trên mất một đoạn dài 1 cm. Chỗ lõm mới có ba cạnh, mỗi cạnh dài 1 cm. Đi một vòng quanh phần còn lại, em đi ${4 * s} − 1 + 3 = ${4 * s + 2} cm.`, 'Chu vi mới (cm)', 'Đếm số đoạn bị mất và số đoạn mới lộ ra.', svgCutSquare(s), `Hình vuông cạnh ${s} cm, bỏ ô thứ hai từ trái sang ở hàng trên cùng.`);
  },
  (rng, id) => {
    // Book page digits
    const pages = rng.int(25, 85);
    const digits = 9 + (pages - 9) * 2;
    return qItem(id, 4, 'challenge', `Để đánh số trang một cuốn sách dày ${pages} trang (từ trang 1 đến trang ${pages}), cần dùng tất cả bao nhiêu chữ số?`, digits, `Các trang từ 1 đến 9 dùng 9 chữ số. Từ trang 10 đến trang ${pages} có ${pages} − 9 = ${pages - 9} trang. Mỗi trang này dùng 2 chữ số. Cả cuốn cần 9 + ${pages - 9} × 2 = ${digits} chữ số.`);
  },
  (rng, id) => {
    // Handshakes
    const n = rng.int(5, 12);
    return qItem(id, 4, 'challenge', `Trong một buổi gặp mặt có ${n} bạn. Mỗi cặp bạn bắt tay nhau đúng một lần. Hỏi có tất cả bao nhiêu cái bắt tay?`, (n * (n - 1)) / 2, `Mỗi bạn bắt tay với ${n} − 1 = ${n - 1} bạn khác. Nếu đếm lần lượt theo từng bạn, ta được ${n} × ${n - 1} = ${n * (n - 1)} lượt. Một cái bắt tay của An và Bình được tính ở cả An lẫn Bình. Mỗi cái bắt tay bị tính hai lần, nên có ${n * (n - 1)} : 2 = ${(n * (n - 1)) / 2} cái bắt tay.`);
  },
  (rng, id) => {
    // Fencing with gate
    const side = rng.int(4, 10), gate = rng.int(1, 3);
    return qItem(id, 4, 'challenge', `Hai mảnh vườn hình vuông cùng có cạnh dài ${side} m. Chúng nằm sát nhau và chung trọn một cạnh. Người ta rào xung quanh cả hai mảnh vườn và chừa một cổng rộng ${gate} m. Cần bao nhiêu mét rào?`, 6 * side - gate, `Mỗi mảnh vườn có một cạnh chung ở bên trong, nên chỉ cần rào ba cạnh còn lại. Cả hai mảnh có đường bao dài (3 + 3) × ${side} = ${6 * side} m. Chừa cổng, số mét rào cần dùng là ${6 * side} − ${gate} = ${6 * side - gate} m.`, 'Số mét rào', 'Đếm các đoạn bằng cạnh hình vuông nằm ở mép ngoài rồi trừ phần chừa làm cổng.', svgTwoSquaresGate(side, gate), `Hai mảnh vườn hình vuông cạnh ${side} m ghép sát nhau có cổng ${gate} m`);
  },
  (rng, id) => {
    // Change making with 2k and 5k
    const total = rng.pick([20, 30, 40, 50]);
    const ways = Math.floor(total / 10) + 1;
    return qItem(id, 4, 'challenge', `Em đổi ${total} nghìn đồng lấy các tờ 2 nghìn đồng và 5 nghìn đồng. Em được phép chỉ lấy một loại tiền. Có bao nhiêu cách chọn số tờ mỗi loại để vừa đủ số tiền?`, ways, `Tính theo nghìn đồng, tổng tiền là số chẵn. Các tờ 2 nghìn luôn góp một số chẵn, nên số tờ 5 nghìn cũng phải chẵn. Nhiều nhất có ${total} : 5 = ${total / 5} tờ 5 nghìn. Có thể chọn ${Array.from({length:ways},(_,i)=>2*i).join(', ')} tờ 5 nghìn. Với mỗi lựa chọn, phần tiền còn lại đổi vừa đủ thành các tờ 2 nghìn. Vậy có ${ways} cách.`);
  },
  (rng, id) => {
    // Fraction work backward
    const d = rng.pick([3, 4, 5]), requested = rng.int(5, 15), part = rng.int(6, 16);
    const add = Math.min(requested, (d - 1) * part - 1);
    const rem = (d - 1) * part - add;
    return qItem(id, 4, 'challenge', `Buổi sáng cửa hàng bán 1/${d} số gạo ban đầu. Buổi chiều cửa hàng bán thêm ${add} kg. Cuối ngày còn ${rem} kg. Lúc đầu cửa hàng có bao nhiêu ki-lô-gam gạo?`, d * part, `Trước khi bán buổi chiều, cửa hàng còn ${rem} + ${add} = ${(d - 1) * part} kg. Chia số gạo ban đầu thành ${d} phần bằng nhau. Buổi sáng bán 1 phần nên ${(d - 1) * part} kg ứng với ${d - 1} phần. Mỗi phần nặng ${(d - 1) * part} : ${d - 1} = ${part} kg. Lúc đầu có ${part} × ${d} = ${d * part} kg.`, 'Số kg');
  },
  (rng, id) => {
    // Rectangle area change
    const w = rng.int(5, 14), add = rng.int(3, 8), inc = w * add, l = w + rng.int(4, 10);
    return qItem(id, 4, 'challenge', `Một hình chữ nhật có chiều dài ${l} cm. Nếu tăng chiều dài thêm ${add} cm (giữ nguyên chiều rộng) thì diện tích tăng thêm ${inc} cm². Tính diện tích hình chữ nhật ban đầu (cm²).`, l * w, `Phần mới thêm là dải hình chữ nhật dài ${add} cm và rộng bằng hình cũ. Lấy diện tích dải chia cho ${add} để tìm chiều rộng là ${inc} : ${add} = ${w} cm. Dùng chiều dài ban đầu, ta được diện tích ${l} × ${w} = ${l * w} cm².`, 'Diện tích (cm²)', 'Phần diện tích tăng thêm là 1 hình chữ nhật nhỏ rộng bằng chiều rộng ban đầu.', svgRectExtend(l, add, inc), `Hình chữ nhật dài ${l} cm mở rộng thêm ${add} cm`);
  }
];

// ==================== GRADE 5 GENERATORS ====================
const G5_BASIC = [
  (rng, id) => {
    const a = rng.int(12, 85), b = rng.int(15, 75), c = rng.int(1, 9), d = rng.int(1, 9);
    const ans = ((a * 10 + c) + (b * 10 + d)) / 10;
    return qItem(id, 5, 'basic', `Tính: ${a},${c} + ${b},${d} = ?`, ans, `Đặt dấu phẩy thẳng cột: ${a},${c} + ${b},${d} = ${String(ans).replace('.', ',')}.`);
  },
  (rng, id) => {
    const b = rng.int(12, 45), a = b + rng.int(5, 35), c = rng.int(1, 9), d = rng.int(1, 9);
    const ans = ((a * 10 + c) - (b * 10 + d)) / 10;
    return qItem(id, 5, 'basic', `Tính: ${a},${c} − ${b},${d} = ?`, ans, `Đặt dấu phẩy thẳng cột: ${a},${c} − ${b},${d} = ${String(ans).replace('.', ',')}.`);
  },
  (rng, id) => {
    const a = rng.int(12, 48), b = rng.pick([2, 4, 5, 8]);
    const ans = (a * b) / 10;
    return qItem(id, 5, 'basic', `Tính: ${(a / 10).toFixed(1).replace('.', ',')} × ${b} = ?`, ans, `Nhân như số tự nhiên rồi tách 1 chữ số phần thập phân: ${a} × ${b} = ${a * b} ⇒ ${String(ans).replace('.', ',')}.`);
  },
  (rng, id) => {
    const p = rng.pick([10, 20, 25, 30, 40, 50, 75]), base = rng.int(4, 24) * 20;
    return qItem(id, 5, 'basic', `Tìm ${p}% của ${base}.`, (base * p) / 100, `${base} × ${p} : 100 = ${(base * p) / 100}.`);
  },
  (rng, id) => {
    const base = rng.int(6, 22), h = rng.int(4, 15) * 2;
    return qItem(id, 5, 'basic', `Tính diện tích hình tam giác có độ dài đáy ${base} cm và chiều cao ${h} cm (cm²).`, (base * h) / 2, `S = (${base} × ${h}) : 2 = ${(base * h) / 2} cm².`, 'Diện tích (cm²)', 'Diện tích tam giác = (đáy × chiều cao) : 2.', svgTriangleBasic(base, h), `Tam giác đáy ${base} cm cao ${h} cm`);
  },
  (rng, id) => {
    const a = rng.int(6, 16), b = a + rng.int(4, 12), h = rng.int(3, 10) * 2;
    return qItem(id, 5, 'basic', `Một hình thang có hai đáy dài ${a} m và ${b} m, chiều cao ${h} m. Tính diện tích hình thang (m²).`, ((a + b) * h) / 2, `S = (${a} + ${b}) × ${h} : 2 = ${((a + b) * h) / 2} m².`, 'Diện tích (m²)', 'Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2.', svgTrapezoidBasic(a, b, h), `Hình thang hai đáy ${a} m, ${b} m cao ${h} m`);
  },
  (rng, id) => {
    const l = rng.int(4, 12), w = rng.int(3, 9), h = rng.int(2, 8);
    return qItem(id, 5, 'basic', `Tính thể tích hình hộp chữ nhật dài ${l} cm, rộng ${w} cm, cao ${h} cm (cm³).`, l * w * h, `V = ${l} × ${w} × ${h} = ${l * w * h} cm³.`, 'Thể tích (cm³)', 'Thể tích hình hộp chữ nhật = dài × rộng × cao.', svgCuboid(l, w, h, 'cm', 'Tính thể tích V = dài × rộng × cao'), `Hình hộp chữ nhật ${l}×${w}×${h} cm`);
  },
  (rng, id) => {
    const v = rng.int(32, 68), t = rng.pick([2, 3, 4, 5]);
    return qItem(id, 5, 'basic', `Một ô tô đi đều với vận tốc ${v} km/giờ trong ${t} giờ. Tính quãng đường ô tô đi được (km).`, v * t, `s = v × t = ${v} × ${t} = ${v * t} km.`, 'Quãng đường (km)');
  },
  (rng, id) => {
    const r = rng.int(2, 10);
    const c = Number((2 * r * 3.14).toFixed(2));
    return qItem(id, 5, 'basic', `Tính chu vi hình tròn có bán kính ${r} cm (lấy π = 3,14).`, c, `C = 2 × ${r} × 3,14 = ${String(c).replace('.', ',')} cm.`, 'Chu vi (cm)', 'Chu vi hình tròn = bán kính × 2 × 3,14.', svgCircleBasic(r), `Hình tròn bán kính ${r} cm`);
  },
  (rng, id) => {
    const ha = rng.int(2, 9), dec = rng.int(1, 9);
    const m2 = ha * 10000 + dec * 1000;
    return qItem(id, 5, 'basic', `Đổi sang mét vuông: ${ha},${dec} ha = ? m².`, m2, `1 ha = 10 000 m² ⇒ ${ha},${dec} × 10 000 = ${m2} m².`, 'Số m²');
  },
  (rng, id) => {
    const s = rng.int(2, 7);
    return qItem(id, 5, 'basic', `Tính diện tích toàn phần của hình lập phương cạnh ${s} cm (cm²).`, 6 * s * s, `Diện tích 1 mặt = ${s} × ${s} = ${s * s} cm². Toàn phần 6 mặt = ${6 * s * s} cm².`, 'Diện tích (cm²)', 'Hình lập phương có 6 mặt vuông bằng nhau.', svgCubeBasic(`${s} cm`, 'Tính diện tích toàn phần (6 mặt)'), `Hình lập phương cạnh ${s} cm`);
  },
  (rng, id) => {
    const a = rng.int(2, 9), b = rng.int(10, 25) * 4;
    const pct = (a * 100) / (a * 4);
    const part = rng.pick([1, 2, 3, 4]), whole = rng.pick([5, 10, 20, 25]);
    const val = (part * 100) / whole;
    return qItem(id, 5, 'basic', `Tìm tỉ số phần trăm của ${part} và ${whole} (chỉ nhập số, không nhập ký hiệu %).`, val, `${part} : ${whole} × 100% = ${val}%.`, 'Số phần trăm');
  }
];

const G5_ADV = [
  (rng, id) => {
    const mode = rng.int(0, 3);
    const item = rng.pick(['chiếc ba lô', 'chiếc xe đạp', 'bộ sách tham khảo', 'chiếc đồng hồ']);
    if (mode === 0) {
      const orig = rng.int(6, 25) * 20, disc = rng.pick([15, 20, 25, 30]), after = (orig * (100 - disc)) / 100;
      return qItem(id, 5, 'advanced', `Cửa hàng giảm giá một ${item} đi ${disc}% so với giá gốc. Sau khi giảm, món hàng có giá ${after} nghìn đồng. Giá gốc của món hàng là bao nhiêu nghìn đồng?`, orig, `Giá gốc ứng với 100%. Sau khi giảm, người mua trả 100% − ${disc}% = ${100-disc}% giá gốc. Vì ${100-disc}% giá gốc là ${after} nghìn đồng, giá gốc là ${after} : ${100-disc} × 100 = ${orig} nghìn đồng.`, 'Giá gốc (nghìn)');
    }
    if (mode === 1) {
      const cost = rng.int(5, 20) * 20, profit = rng.pick([15, 20, 25, 30]), sell = (cost * (100 + profit)) / 100;
      return qItem(id, 5, 'advanced', `Cửa hàng nhập một ${item} với giá ${cost} nghìn đồng. Muốn lãi ${profit}% so với giá nhập thì cửa hàng phải bán với giá bao nhiêu nghìn đồng?`, sell, `Lãi tính theo giá nhập nên tiền lãi là ${cost} × ${profit} : 100 = ${sell-cost} nghìn đồng. Cộng tiền lãi vào giá nhập được giá bán ${cost} + ${sell-cost} = ${sell} nghìn đồng.`, 'Giá bán (nghìn)');
    }
    if (mode === 2) {
      const pop = rng.int(20, 80) * 100, rate = rng.pick([2, 4, 5, 10]);
      const inc = (pop * rate) / 100;
      return qItem(id, 5, 'advanced', `Đầu năm một thị trấn có ${pop} người. Sau một năm số dân tăng thêm ${rate}%. Hỏi cuối năm thị trấn đó có tất cả bao nhiêu người?`, pop + inc, `Số dân tăng thêm bằng ${rate}% số dân đầu năm, tức ${pop} × ${rate} : 100 = ${inc} người. Cuối năm thị trấn có ${pop} + ${inc} = ${pop + inc} người.`, 'Số dân');
    }
    const cost = rng.int(4, 15) * 25, profit = rng.pick([20, 25, 40]), sell = (cost * (100 + profit)) / 100;
    return qItem(id, 5, 'advanced', `Cửa hàng mua một ${item} với giá ${cost} nghìn đồng rồi bán với giá ${sell} nghìn đồng. Tiền lãi bằng bao nhiêu phần trăm giá mua? Chỉ nhập số.`, profit, `Tiền lãi là ${sell} − ${cost} = ${sell - cost} nghìn đồng. Đề hỏi so với giá mua nên lấy tiền lãi chia cho giá mua. Tỉ số phần trăm là ${sell - cost} : ${cost} × 100% = ${profit}%.`, 'Số phần trăm');
  },
  (rng, id) => {
    const mode = rng.int(0, 3);
    const v1 = rng.int(32, 54), v2 = rng.int(38, 60), t = rng.int(2, 5), s = (v1 + v2) * t;
    if (mode === 0) {
      return qItem(id, 5, 'advanced', `Hai xe khởi hành cùng lúc từ A và B, đi về phía nhau. Hai điểm cách nhau ${s} km. Xe từ A đi ${v1} km/h, xe từ B đi ${v2} km/h. Hỏi sau mấy giờ hai xe gặp nhau?`, t, `Hai xe đi về phía nhau nên mỗi giờ khoảng cách giữa chúng giảm ${v1} + ${v2} = ${v1 + v2} km. Hai xe gặp nhau sau ${s} : ${v1 + v2} = ${t} giờ.`, 'Số giờ');
    }
    if (mode === 1) {
      return qItem(id, 5, 'advanced', `Xe máy đi từ A về B với vận tốc ${v1} km/h. Cùng lúc, ô tô đi từ B về A với vận tốc ${v2} km/h. Hai xe đi ngược chiều trên cùng một con đường dài ${s} km. Chỗ hai xe gặp nhau cách A bao nhiêu ki-lô-mét?`, v1 * t, `Mỗi giờ hai xe đi được tổng cộng ${v1} + ${v2} = ${v1+v2} km. Hai xe gặp nhau sau ${s} : ${v1 + v2} = ${t} giờ. Khoảng cách từ A đến chỗ gặp chính là quãng đường xe máy đi được, bằng ${v1} × ${t} = ${v1 * t} km.`, 'Khoảng cách (km)');
    }
    if (mode === 2) {
      return qItem(id, 5, 'advanced', `Hai xe khởi hành cùng lúc từ A và B, đi về phía nhau. Hai điểm cách nhau ${s} km. Sau ${t} giờ, hai xe gặp nhau. Biết xe đi từ A có vận tốc ${v1} km/h, tính vận tốc xe đi từ B (km/h).`, v2, `Tới lúc gặp nhau, hai xe đi được tổng cộng ${s} km. Mỗi giờ hai xe đi được ${s} : ${t} = ${v1+v2} km. Mỗi giờ xe từ A đi được ${v1} km, nên vận tốc xe từ B là ${v1+v2} − ${v1} = ${v2} km/h.`, 'Vận tốc xe B (km/h)');
    }
    const dist = v1 + (v1 + v2) * t;
    return qItem(id, 5, 'advanced', `Quãng đường AB dài ${dist} km. Xe A chạy từ A về B với vận tốc ${v1} km/h. Xe A đi trước 1 giờ, rồi xe B mới xuất phát từ B về A với vận tốc ${v2} km/h. Hỏi sau mấy giờ kể từ lúc xe B xuất phát thì hai xe gặp nhau?`, t, `Sau 1 giờ, xe A đi được ${v1} km. Khi xe B xuất phát, hai xe cách nhau ${dist} − ${v1} = ${s} km. Từ lúc đó, mỗi giờ hai xe tiến lại gần nhau thêm ${v1} + ${v2} = ${v1+v2} km. Thời gian tính từ lúc xe B xuất phát đến lúc hai xe gặp nhau là ${s} : ${v1+v2} = ${t} giờ.`, 'Số giờ');
  },
  (rng, id) => {
    const mode = rng.int(0, 2);
    const v1 = rng.int(30, 45), diff = rng.int(8, 20), v2 = v1 + diff, t = rng.int(2, 5), gap = diff * t;
    if (mode === 0) {
      return qItem(id, 5, 'advanced', `Xe B đi sau xe A ${gap} km và đuổi theo cùng chiều. Vận tốc xe A là ${v1} km/h, xe B là ${v2} km/h. Sau mấy giờ xe B đuổi kịp xe A?`, t, `Hai xe đi cùng chiều nên mỗi giờ xe B rút ngắn khoảng cách được ${v2} − ${v1} = ${diff} km. Để rút ngắn hết ${gap} km, xe B cần ${gap} : ${diff} = ${t} giờ.`, 'Số giờ');
    }
    if (mode === 1) {
      return qItem(id, 5, 'advanced', `Lúc 7 giờ, xe đạp chạy với vận tốc ${v1} km/h đã đi trước xe máy một đoạn ${gap} km. Từ lúc này, xe máy chạy cùng chiều với vận tốc ${v2} km/h để đuổi theo. Hai xe giữ nguyên vận tốc. Từ 7 giờ đến khi đuổi kịp xe đạp, xe máy đi được bao nhiêu ki-lô-mét?`, v2 * t, `Mỗi giờ xe máy tiến gần xe đạp thêm ${v2} − ${v1} = ${diff} km. Xe máy đuổi kịp sau ${gap} : ${diff} = ${t} giờ. Trong ${t} giờ này, xe máy đi được ${v2} × ${t} = ${v2 * t} km.`, 'Quãng đường (km)');
    }
    return qItem(id, 5, 'advanced', `Hai xe đi cùng chiều, xe sau xuất phát cách xe trước ${gap} km và đuổi kịp sau ${t} giờ. Biết vận tốc xe đi trước là ${v1} km/h, tính vận tốc xe đi sau (km/h).`, v2, `Mỗi giờ xe sau đi nhiều hơn xe trước ${gap} : ${t} = ${diff} km. Xe trước đi được ${v1} km mỗi giờ nên vận tốc xe sau là ${v1} + ${diff} = ${v2} km/h.`, 'Vận tốc xe sau (km/h)');
  },
  (rng, id) => {
    const mode = rng.int(0, 2);
    const side = rng.int(2, 6) * 4;
    const ans = (side * side * 3) / 8;
    const ratio = 'Hãy nhìn ba tam giác ở ngoài DMN. DAM và NCD có hai cạnh góc vuông dài bằng một cạnh và nửa cạnh hình vuông, nên mỗi tam giác chiếm 1/4 hình vuông. MBN có cả hai cạnh góc vuông bằng nửa cạnh hình vuông nên chiếm 1/8. Phần DMN còn lại chiếm 1 − 1/4 − 1/4 − 1/8 = 3/8 hình vuông.';
    if (mode === 0) {
      return qItem(id, 5, 'advanced', `Cho hình vuông ABCD cạnh ${side} cm. Lấy M là trung điểm AB, N là trung điểm BC. Tính diện tích tam giác DMN (cm²).`, ans, `${ratio} Diện tích DMN bằng 3/8 × (${side} × ${side}) = ${ans} cm².`, 'Diện tích (cm²)', 'Lấy diện tích hình vuông trừ 3 tam giác vuông xung quanh.', svgSquareDMN(side), `Hình vuông ABCD cạnh ${side} cm với trung điểm M, N và tam giác DMN`);
    }
    if (mode === 1) {
      return qItem(id, 5, 'advanced', `Cho hình vuông ABCD, lấy M là trung điểm AB, N là trung điểm BC. Biết diện tích tam giác DMN bằng ${ans} cm², tính diện tích hình vuông ABCD (cm²).`, side * side, `${ratio} Diện tích hình vuông bằng ${ans} : 3 × 8 = ${side * side} cm².`, 'Diện tích ABCD (cm²)', 'Tính tỉ số giữa S(DMN) và S(ABCD).', svgSquareDMN('?'), 'Hình vuông ABCD với trung điểm M, N và tam giác DMN');
    }
    return qItem(id, 5, 'advanced', `Cho hình vuông ABCD cạnh ${side} cm, M là trung điểm AB và N là trung điểm BC. Hỏi diện tích tam giác DMN chiếm bao nhiêu phần trăm diện tích hình vuông ABCD (nhập số thập phân, ví dụ 12,5)?`, 37.5, `${ratio} Đổi ra phần trăm, ta có 3 : 8 × 100% = 37,5%.`, 'Số phần trăm', 'Tính tỉ số diện tích rồi đổi sang phần trăm.', svgSquareDMN(side), `Hình vuông ABCD cạnh ${side} cm với tam giác DMN`);
  },
  (rng, id) => {
    const mode = rng.int(0, 3);
    const n = rng.int(3, 7);
    if (mode === 0) {
      const twoFaces = 12 * (n - 2);
      return qItem(id, 5, 'advanced', `Ghép ${n*n*n} khối lập phương nhỏ bằng nhau thành một khối lập phương lớn. Mỗi cạnh khối lớn có ${n} khối nhỏ. Sơn cả 6 mặt ngoài của khối lớn. Có bao nhiêu khối nhỏ được sơn đúng 2 mặt?`, twoFaces, `Các khối ở góc được sơn 3 mặt nên phải loại ra. Trên mỗi cạnh, các khối nằm giữa hai góc được sơn đúng 2 mặt. Mỗi cạnh có ${n} − 2 = ${n-2} khối như vậy. Có 12 cạnh, nên có 12 × ${n-2} = ${twoFaces} khối.`, 'Số khối nhỏ', 'Khối sơn 2 mặt nằm dọc 12 cạnh, trừ 8 khối ở góc.', svgCubeBasic(`${n} khối`, `Khối lập phương lớn ${n}×${n}×${n} sơn 6 mặt ngoài`), `Khối lập phương lớn cạnh ${n}`);
    }
    if (mode === 1) {
      const zeroFaces = Math.pow(n - 2, 3);
      return qItem(id, 5, 'advanced', `Ghép ${n*n*n} khối lập phương nhỏ bằng nhau thành một khối lập phương lớn. Mỗi cạnh khối lớn có ${n} khối nhỏ. Sơn cả 6 mặt ngoài của khối lớn. Có bao nhiêu khối nhỏ không dính sơn ở mặt nào?`, zeroFaces, `Các khối không dính sơn nằm hoàn toàn bên trong. Bỏ lớp ngoài cùng ở cả hai phía của mỗi chiều, còn ${n} − 2 = ${n-2} khối theo mỗi chiều. Số khối bên trong là ${n-2} × ${n-2} × ${n-2} = ${zeroFaces} khối.`, 'Số khối nhỏ', 'Các khối không dính sơn tạo thành lõi lập phương nhỏ bên trong.', svgCubeBasic(`${n} khối`, `Khối lập phương lớn ${n}×${n}×${n} sơn 6 mặt ngoài`), `Khối lập phương lớn cạnh ${n}`);
    }
    if (mode === 2) {
      const atLeast2 = 12 * (n - 2) + 8;
      return qItem(id, 5, 'advanced', `Ghép các khối lập phương nhỏ bằng nhau thành một khối lập phương lớn, mỗi cạnh gồm ${n} khối nhỏ. Sơn cả 6 mặt ngoài của khối lớn. Có bao nhiêu khối nhỏ được sơn ít nhất 2 mặt?`, atLeast2, `Ít nhất 2 mặt nghĩa là 2 mặt hoặc 3 mặt. Tại 8 góc có 8 khối được sơn 3 mặt. Bỏ hai góc ở mỗi cạnh, có 12 × (${n} − 2) = ${12*(n-2)} khối được sơn đúng 2 mặt. Tổng cộng có ${12*(n-2)} + 8 = ${atLeast2} khối.`, 'Số khối nhỏ', 'Cộng số khối ở 8 góc (sơn 3 mặt) với số khối dọc 12 cạnh (sơn 2 mặt).', svgCubeBasic(`${n} khối`, `Khối lập phương lớn ${n}×${n}×${n} sơn 6 mặt ngoài`), `Khối lập phương lớn cạnh ${n}`);
    }
    const oneFace = 6 * (n - 2) * (n - 2);
    return qItem(id, 5, 'advanced', `Ghép một khối lập phương lớn, mỗi cạnh gồm ${n} khối lập phương nhỏ bằng nhau. Sơn cả 6 mặt ngoài của khối lớn. Có bao nhiêu khối nhỏ được sơn đúng 1 mặt?`, oneFace, `Trên mỗi mặt, bỏ hàng ngoài cùng ở cả bốn mép vì các khối ở đó còn được sơn mặt khác. Phần giữa còn ${n-2} hàng, mỗi hàng có ${n-2} khối. Cả 6 mặt có 6 × ${n-2} × ${n-2} = ${oneFace} khối được sơn đúng 1 mặt.`, 'Số khối nhỏ', 'Khối sơn 1 mặt nằm ở giữa 6 mặt, không chạm cạnh ngoài.', svgCubeBasic(`${n} khối`, `Khối lập phương lớn ${n}×${n}×${n} sơn 6 mặt ngoài`), `Khối lập phương lớn cạnh ${n}`);
  },
  (rng, id) => {
    const mode = rng.int(0, 2);
    const a = rng.int(4, 10), b = rng.int(3, 8), c = rng.int(2, 6);
    if (mode === 0) {
      const surf = 2 * (a * b + b * c + c * a);
      return qItem(id, 5, 'advanced', `Một thùng tôn có nắp, dạng hình hộp chữ nhật, dài ${a} dm, rộng ${b} dm và cao ${c} dm. Bỏ qua phần tôn dùng để nối các mép. Diện tích toàn phần của thùng, tính cả nắp, là bao nhiêu đề-xi-mét vuông?`, surf, `Thùng có cả nắp và đáy. Diện tích hai mặt này là 2 × ${a} × ${b} = ${2*a*b} dm². Diện tích bốn mặt xung quanh là 2 × (${a} + ${b}) × ${c} = ${2*(a+b)*c} dm². Cần tất cả ${2*a*b} + ${2*(a+b)*c} = ${surf} dm² tôn.`, 'Diện tích (dm²)', 'Thùng CÓ NẮP gồm diện tích xung quanh cộng 2 mặt đáy.', svgCuboid(a, b, c, 'dm', 'Thùng tôn CÓ NẮP (đủ 6 mặt)'), `Thùng tôn có nắp ${a}×${b}×${c} dm`);
    }
    if (mode === 1) {
      const glass = a * b + 2 * (a + b) * c;
      return qItem(id, 5, 'advanced', `Một bể cá bằng kính có dạng hình hộp chữ nhật dài ${a} dm, rộng ${b} dm và cao ${c} dm. Bể không nắp. Bỏ qua độ dày của kính. Làm chiếc bể này cần bao nhiêu đề-xi-mét vuông kính?`, glass, `Bể không nắp nên chỉ cần kính cho đáy và bốn mặt bên. Đáy có diện tích ${a} × ${b} = ${a*b} dm². Bốn mặt bên có tổng diện tích 2 × (${a} + ${b}) × ${c} = ${2*(a+b)*c} dm². Cần tất cả ${a*b} + ${2*(a+b)*c} = ${glass} dm² kính.`, 'Diện tích kính (dm²)', 'Bể KHÔNG NẮP chỉ có 1 mặt đáy (5 mặt tất cả).', svgCuboid(a, b, c, 'dm', 'Bể cá KHÔNG NẮP (chỉ 1 đáy)'), `Bể cá không nắp ${a}×${b}×${c} dm`);
    }
    const hWater = rng.int(2, 5), liters = a * b * hWater;
    return qItem(id, 5, 'advanced', `Một bể hình hộp chữ nhật đang trống. Đáy bên trong dài ${a} dm, rộng ${b} dm. Người ta đổ ${liters} lít nước vào bể, nước không tràn ra ngoài. Biết 1 lít bằng 1 dm³. Mực nước trong bể cao bao nhiêu đề-xi-mét?`, hWater, `Thể tích nước là ${liters} dm³. Diện tích đáy bể là ${a} × ${b} = ${a*b} dm². Lấy thể tích nước chia cho diện tích đáy, em được chiều cao mực nước là ${liters} : ${a*b} = ${hWater} dm.`, 'Chiều cao (dm)', 'Chiều cao mực nước = Thể tích nước : Diện tích đáy.', svgCuboid(a, b, '?', 'dm', `Đổ ${liters} lít nước (1 lít = 1 dm³)`), `Bể nước đáy ${a}×${b} dm`);
  },
  (rng, id) => {
    const mode = rng.int(0, 2);
    const a = rng.pick([6, 9, 12]), b = a * 2, together = (2 * a) / 3;
    const [one,two,goal,unit,start,stop] = rng.pick([
      ['vòi 1', 'vòi 2', 'chảy đầy một bể đang trống', 'bể', 'Mở cả hai vòi', 'khóa vòi 1'],
      ['đội 1', 'đội 2', 'làm xong một đoạn đường', 'đoạn đường', 'Hai đội cùng làm', 'đội 1 nghỉ'],
      ['máy in A', 'máy in B', 'in xong một lô sách', 'lô sách', 'Hai máy cùng in', 'máy in A dừng']
    ]);
    const first=one[0].toUpperCase()+one.slice(1), second=two[0].toUpperCase()+two.slice(1);
    const rate=one==='vòi 1'?'Mỗi vòi chảy đều, bể không bị rò nước.':'Năng suất của mỗi '+(one==='đội 1'?'đội':'máy')+' không đổi.';
    const tap=one==='vòi 1';
    const finish=tap?'đầy bể':one==='đội 1'?'làm xong đoạn đường':'in xong lô sách';
    const action=tap?'chảy được':one==='đội 1'?'làm được':'in được';
    const solo=`${first} cần ${a} giờ để ${goal}. ${second} cần ${b} giờ nếu ${tap?'chảy':'làm'} riêng. ${rate}`;
    const perHour=`Mỗi giờ, ${one} ${action} 1/${a} ${unit}, còn ${two} ${action} 1/${b} ${unit}. Trong 1 giờ, cả hai ${action} 1/${a} + 1/${b} = 2/${b} + 1/${b} = 3/${b} ${unit}.`;
    if (mode === 0) {
      return qItem(id, 5, 'advanced', `${solo} ${start} ngay từ đầu thì mất bao nhiêu giờ để ${finish}?`, together, `${perHour} Coi cả ${unit} là ${b} phần bằng nhau. Mỗi giờ cả hai ${action} 3 phần nên cần ${b} : 3 = ${together} giờ.`, 'Số giờ');
    }
    if (mode === 1) {
      return qItem(id, 5, 'advanced', `${start} thì mất ${together} giờ để ${goal}. Nếu chỉ dùng ${one} thì cần ${a} giờ. ${rate} Nếu chỉ dùng ${two} thì cần bao nhiêu giờ?`, b, `Mỗi giờ, cả hai ${action} 1/${together} ${unit}, còn riêng ${one} ${action} 1/${a} ${unit}. Mỗi giờ, ${two} ${action} 1/${together} − 1/${a} = 3/${b} − 2/${b} = 1/${b} ${unit}. Vậy ${two} cần ${b} giờ nếu ${tap?'chảy':'làm'} riêng.`, 'Số giờ');
    }
    const remB = b - 6;
    return qItem(id, 5, 'advanced', `${solo} ${start} trong 2 giờ, sau đó ${stop}. Chỉ còn ${two} tiếp tục. Tính từ lúc đó, cần thêm bao nhiêu giờ để ${finish}?`, remB, `${perHour} Sau 2 giờ, cả hai ${action} 2 × 3 = 6 phần trong ${b} phần bằng nhau. Còn lại ${b} − 6 = ${remB} phần. Mỗi giờ ${two} ${action} 1 phần, nên cần thêm ${remB} giờ.`, 'Số giờ thêm');
  },
  (rng, id) => {
    const init = rng.int(12, 35) * 4, add = rng.int(8, 25);
    const left = (init * 3) / 4 + add;
    const item = rng.pick(['kho gạo', 'thư viện', 'kho vải']);
    const unit = item === 'kho gạo' ? 'tấn gạo' : item === 'thư viện' ? 'cuốn sách' : 'mét vải';
    return qItem(id, 5, 'advanced', `Một ${item} ${item === 'thư viện' ? 'cho mượn 25% số sách' : item === 'kho gạo' ? 'bán 25% lượng gạo' : 'bán 25% số vải'}. Sau đó, ${item} nhập thêm ${add} ${unit} và hiện có ${left} ${unit}. Lúc đầu ${item} có bao nhiêu ${unit}?`, init, `Trước khi nhập thêm, ${item} còn ${left} − ${add} = ${left-add} ${unit}. Số này ứng với 100% − 25% = 75%, tức 3/4 số lượng ban đầu. Lúc đầu ${item} có ${left-add} : 3 × 4 = ${init} ${unit}.`);
  },
  (rng, id) => {
    const a = rng.int(2, 6), s = rng.int(3, 9);
    const totalFaces = 6 * a - 2 * (a - 1);
    return qItem(id, 5, 'advanced', `Xếp ${a} khối lập phương cạnh ${s} cm thành một hàng thẳng sát mặt nhau. Tính diện tích toàn phần của khối hộp tạo thành (cm²).`, totalFaces * s * s, `Để rời thì ${a} khối có ${a} × 6 = ${6*a} mặt vuông. Ghép thành một hàng tạo ${a} − 1 = ${a-1} chỗ nối, mỗi chỗ che 2 mặt. Còn ${6*a} − 2 × ${a-1} = ${totalFaces} mặt ở ngoài. Diện tích mỗi mặt là ${s} × ${s} = ${s*s} cm² nên diện tích toàn phần bằng ${totalFaces} × ${s*s} = ${totalFaces*s*s} cm².`, 'Diện tích (cm²)', 'Mỗi chỗ ghép sát che mất 2 mặt vuông.', svgCubeRow(a, s), `Xếp ${a} khối lập phương cạnh ${s} cm thành một hàng`);
  },
  (rng, id) => {
    const p1 = rng.pick([10, 20, 25]), orig = rng.int(5, 20) * 20;
    const afterUp = (orig * (100 + p1)) / 100;
    const afterDown = (afterUp * (100 - p1)) / 100;
    return qItem(id, 5, 'advanced', `Giá một món hàng là ${orig} nghìn đồng. Tháng trước tăng ${p1}%, tháng này lại giảm ${p1}% so với giá đã tăng. Hỏi giá hiện tại là bao nhiêu nghìn đồng?`, afterDown, `Sau khi tăng, giá bằng ${100+p1}% giá cũ, tức ${orig} × ${100+p1} : 100 = ${afterUp} nghìn đồng. Lần giảm tính trên giá vừa tăng. Giá hiện tại bằng ${100-p1}% của ${afterUp} nghìn đồng, tức ${afterUp} × ${100-p1} : 100 = ${String(afterDown).replace('.', ',')} nghìn đồng.`, 'Giá hiện tại (nghìn)');
  },
  (rng, id) => {
    const k = rng.int(2, 5), small = rng.int(6, 18), big = k * small;
    return qItem(id, 5, 'advanced', `Hai số có tỉ số là 1 : ${k} và tổng bằng ${small + big}. Tìm hiệu của hai số đó.`, big - small, `Coi số bé là 1 phần thì số lớn là ${k} phần như thế. Tổng hai số ứng với 1 + ${k} = ${k+1} phần. Mỗi phần là ${small+big} : ${k+1} = ${small}. Hai số hơn kém nhau ${k} − 1 = ${k-1} phần, nên hiệu là ${k-1} × ${small} = ${big-small}.`);
  },
  (rng, id) => {
    const mode = rng.int(0, 2);
    const trainLen = rng.int(80, 160), bridgeLen = rng.int(120, 280), speed = rng.pick([10, 12, 15, 20]);
    const total = Math.ceil((trainLen + bridgeLen) / speed) * speed;
    const adjBridge = total - trainLen, time = total / speed;
    if (mode === 0) {
      return qItem(id, 5, 'advanced', `Một đoàn tàu dài ${trainLen} m chạy với vận tốc ${speed} m/giây đi qua một cây cầu dài ${adjBridge} m. Hỏi từ lúc đầu tàu lên cầu đến lúc toa cuối rời hẳn cầu mất bao nhiêu giây?`, time, `Khi đầu tàu tới đầu cầu bên kia, đuôi tàu vẫn còn cách đó một đoạn bằng chiều dài tàu. Để đuôi tàu ra khỏi cầu, đầu tàu phải đi tổng cộng ${adjBridge} + ${trainLen} = ${total} m. Thời gian là ${total} : ${speed} = ${total / speed} giây.`, 'Số giây');
    }
    if (mode === 1) {
      return qItem(id, 5, 'advanced', `Một đoàn tàu dài ${trainLen} m chạy với vận tốc ${speed} m/giây qua một cây cầu. Từ lúc đầu tàu vừa tới cầu đến lúc đuôi tàu vừa ra khỏi cầu là ${time} giây. Tính chiều dài cây cầu (m).`, adjBridge, `Trong ${time} giây, đầu tàu đi được ${speed} × ${time} = ${total} m. Đầu tàu đi hết cầu rồi còn đi thêm một đoạn bằng chiều dài tàu để đuôi tàu ra khỏi cầu. Chiều dài cầu là ${total} − ${trainLen} = ${adjBridge} m.`, 'Chiều dài cầu (m)');
    }
    return qItem(id, 5, 'advanced', `Một đoàn tàu chạy với vận tốc ${speed} m/giây qua một cây cầu dài ${adjBridge} m. Từ lúc đầu tàu vừa tới cầu đến lúc đuôi tàu vừa ra khỏi cầu là ${time} giây. Tính chiều dài đoàn tàu (m).`, trainLen, `Trong ${time} giây, đầu tàu đi được ${speed} × ${time} = ${total} m. Sau khi qua hết cầu, đầu tàu đi thêm đúng một chiều dài đoàn tàu thì đuôi tàu mới ra khỏi cầu. Đoàn tàu dài ${total} − ${adjBridge} = ${trainLen} m.`, 'Chiều dài tàu (m)');
  }
];

const G5_CHG = [
  (rng, id) => {
    // Round-trip average speed / distance
    const v1 = rng.pick([30, 36, 40, 45]), v2 = rng.pick([45, 50, 60]);
    const s = lcm(v1, v2) * rng.int(1, 2);
    const tTotal = s / v1 + s / v2; // exact rational!
    const tStr = fracStr(s * (v1 + v2), v1 * v2);
    // Keep tTotal clean half-hour or integer by picking pairs
    const pairs = [[36, 45, 90, '4 giờ 30 phút'], [30, 60, 60, '3 giờ'], [40, 60, 120, '5 giờ'], [20, 30, 60, '5 giờ'], [24, 40, 120, '8 giờ']];
    const [a, b, dist, timeTxt] = rng.pick(pairs);
    const mult = rng.int(1, 2);
    const realDist = dist * mult;
    const hrs = (realDist / a + realDist / b);
    const hrsTxt = Number.isInteger(hrs) ? `${hrs} giờ` : `${Math.floor(hrs)} giờ 30 phút`;
    const gAB = gcd(a, b), p1 = a / gAB, p2 = b / gAB, tGo = realDist / a;
    return qItem(id, 5, 'challenge', `Một xe đi từ A đến B với vận tốc ${a} km/h rồi quay về A ngay với vận tốc ${b} km/h trên cùng con đường. Cả đi và về hết ${hrsTxt}. Quãng đường AB dài bao nhiêu ki-lô-mét?`, realDist, `Cùng đi ${a*p2} km, lúc đi cần ${p2} giờ còn lúc về cần ${p1} giờ. Vì hai lượt dài bằng nhau nên tỉ số thời gian đi và về là ${p2} : ${p1}. Chia ${String(hrs).replace('.', ',')} giờ thành ${p1+p2} phần bằng nhau. Thời gian đi là ${String(hrs).replace('.', ',')} : ${p1 + p2} × ${p2} = ${String(tGo).replace('.', ',')} giờ. Vậy AB dài ${a} × ${String(tGo).replace('.', ',')} = ${realDist} km.`, 'Quãng đường (km)');
  },
  (rng, id) => {
    // Digit insertion: 100a + b = k(10a + b)
    const cases = [[15, 7], [18, 6], [45, 9]];
    const [num, k] = rng.pick(cases);
    const da = Math.floor(num / 10), db = num % 10;
    const relation = k === 9
      ? '10a = 8b, tức 5a = 4b. Vì 4b chia hết cho 4 nên 5a cũng phải chia hết cho 4. Thử a từ 1 đến 9, ta có các tích 5, 10, 15, 20, 25, 30, 35, 40, 45. Chỉ 20 và 40 chia hết cho 4. Nếu 5a = 40 thì b = 40 : 4 = 10, không phải chữ số. Do đó 5a = 20, suy ra a = 4 và b = 5'
      : `${100-10*k}a = ${k-1}b, tức b = ${db} × a. Nếu a từ 2 trở lên, b ít nhất là ${2*db}, vượt quá 9. Vậy a = ${da} và b = ${db}`;
    return qItem(id, 5, 'challenge', `Tìm số tự nhiên có 2 chữ số, biết rằng nếu viết thêm chữ số 0 vào giữa hai chữ số của số đó thì được số mới gấp ${k} lần số ban đầu.`, num, `Gọi a là chữ số hàng chục và b là chữ số hàng đơn vị. Số ban đầu là 10a + b, với a từ 1 đến 9. Chèn 0 vào giữa thì a chuyển sang hàng trăm, còn b vẫn ở hàng đơn vị. Số mới là 100a + b. Theo đề, 100a + b = ${k} × (10a + b) = ${10*k}a + ${k}b. Bớt ${10*k}a và b ở cả hai vế, ta được ${relation}. Thử lại, ${num} × ${k} = ${da}0${db}.`);
  },
  (rng, id) => {
    // 3-class cyclic fraction transfer (Ams/Archimedes)
    const mult = rng.int(1, 3);
    const total = 108 * mult, ans = 36 * mult;
    return qItem(id, 5, 'challenge', `Ba lớp 5A, 5B và 5C có tất cả ${total} cây giống. Lớp 5A chuyển 1/4 số cây của mình cho 5B. Lúc này, 5B chuyển 1/3 số cây đang có cho 5C. Cuối cùng, 5C chuyển 1/5 số cây đang có cho 5A. Sau đó ba lớp có số cây bằng nhau. Lúc đầu lớp 5A có bao nhiêu cây?`, ans, `Tổng số cây không đổi nên cuối cùng mỗi lớp có ${total} : 3 = ${36*mult} cây. Lớp 5C giữ lại 4/5 số cây sau lần chuyển cuối. Một phần là ${36*mult} : 4 = ${9*mult} cây, đúng bằng số cây chuyển cho 5A. Trước khi nhận, 5A có ${36*mult} − ${9*mult} = ${27*mult} cây. Lần chuyển giữa 5B và 5C không làm số cây ở 5A thay đổi. Vậy ${27*mult} cây là 3/4 số cây ban đầu của 5A. Lúc đầu 5A có ${27*mult} : 3 × 4 = ${ans} cây.`);
  },
  (rng, id) => {
    // Circular colouring
    const colors = rng.pick([3, 4]);
    const ways = colors * (colors - 1) * (colors - 1) + colors * (colors - 1) * (colors - 2) * (colors - 2);
    // For 4 chairs in a circle with c colors: same (1,3): c*(c-1)*(c-1); diff (1,3): c*(c-1)*(c-2)*(c-2)
    return qItem(id, 5, 'challenge', `Bốn ghế đặt quanh một bàn tròn, đánh số lần lượt 1, 2, 3, 4. Ghế 4 cũng cạnh ghế 1. Có ${colors} màu để chọn. Tô mỗi ghế một màu sao cho hai ghế cạnh nhau khác màu. Có thể dùng lại màu và không cần dùng hết các màu. Có mấy cách tô?`, ways, `Ghế 1 và 3 không cạnh nhau. Nếu hai ghế này cùng màu thì có ${colors} cách chọn màu chung. Ghế 2 và 4 đều chỉ cần tránh màu đó, mỗi ghế có ${colors-1} cách. Trường hợp này có ${colors} × ${colors-1} × ${colors-1} = ${colors*(colors-1)*(colors-1)} cách. Nếu ghế 1 và 3 khác màu thì có ${colors} × ${colors-1} cách tô hai ghế ấy. Ghế 2 và 4 cùng phải tránh cả hai màu, mỗi ghế còn ${colors-2} cách. Trường hợp này có ${colors} × ${colors-1} × ${colors-2} × ${colors-2} = ${colors*(colors-1)*(colors-2)*(colors-2)} cách. Cộng hai trường hợp được ${ways} cách.`);
  },
  (rng, id) => {
    // Parity case-counting: choose 3 from 1..6 with even sum (or 1..8)
    const n = rng.pick([6, 8]);
    const half = n / 2;
    const c3 = (half * (half - 1) * (half - 2)) / 6;
    const c1_2 = half * ((half * (half - 1)) / 2);
    return qItem(id, 5, 'challenge', `Chọn 3 số khác nhau trong các số từ 1 đến ${n}. Có bao nhiêu cách chọn để tổng ba số là số chẵn? Đổi thứ tự ba số vẫn tính là cùng một cách.`, c3 + c1_2, `Có ${half} số chẵn và ${half} số lẻ. Muốn tổng chẵn thì chọn ba số chẵn hoặc một số chẵn và hai số lẻ. Với ba số chẵn, ${half === 3 ? 'phải lấy cả ba, chỉ có 1 cách' : 'chỉ cần bỏ ra một trong bốn số, có 4 cách'}. Với hai số lẻ, có ${half} × ${half-1} : 2 = ${half*(half-1)/2} cặp vì đổi chỗ hai số vẫn được cùng một cặp. Mỗi cặp ghép với một trong ${half} số chẵn, được ${half*(half-1)/2} × ${half} = ${c1_2} cách. Tổng cộng có ${c3} + ${c1_2} = ${c3+c1_2} cách.`);
  },
  (rng, id) => {
    // Remainder of 2^k mod 3 or 3^k mod 4
    const exp = rng.int(10, 40) * 2;
    const odd = rng.pick([0, 1]);
    const realExp = exp + odd;
    const ans = odd === 0 ? 1 : 2;
    return qItem(id, 5, 'challenge', `Nhân ${realExp} thừa số 2 với nhau, ta được 2^${realExp}. Chia tích này cho 3 thì dư bao nhiêu?`, ans, `Bắt đầu với 2, chia cho 3 dư 2. Nhân đôi thì được 4, chia cho 3 dư 1. Mỗi lần nhân thêm 2, phần chia hết cho 3 vẫn chia hết cho 3. Số dư 2 chuyển thành 1 rồi 1 lại chuyển thành 2. Vậy số mũ lẻ thì dư 2, số mũ chẵn thì dư 1. Vì ${realExp} là số ${odd === 0 ? 'chẵn' : 'lẻ'}, số dư là ${ans}.`, 'Số dư');
  },
  (rng, id) => {
    // Two-day fraction + extra backward
    const left = rng.int(8, 20), e2 = rng.int(2, 6);
    // (left + e2) divisible by 2
    const adjLeft = (left + e2) % 2 === 0 ? left : left + 1;
    const after1 = ((adjLeft + e2) / 2) * 3;
    // (after1 + e1) divisible by 3
    const e1 = 3 - (after1 % 3);
    const init = ((after1 + e1) / 3) * 4;
    return qItem(id, 5, 'challenge', `Ngày đầu, cửa hàng bán 1/4 số vải đang có rồi bán thêm ${e1} m. Ngày thứ hai, cửa hàng bán 1/3 số vải còn lại sau ngày đầu rồi bán thêm ${e2} m. Cuối ngày thứ hai còn ${adjLeft} m vải. Lúc đầu cửa hàng có bao nhiêu mét vải?`, init, `Trước khi bán thêm ${e2} m, cửa hàng còn ${adjLeft} + ${e2} = ${adjLeft+e2} m. Đây là 2 phần trong 3 phần vải đầu ngày thứ hai, nên đầu ngày thứ hai có ${adjLeft+e2} : 2 × 3 = ${after1} m. Cộng lại ${e1} m đã bán thêm ngày đầu, được ${after1} + ${e1} = ${after1+e1} m. Đây là 3 phần trong 4 phần ban đầu. Lúc đầu có ${after1+e1} : 3 × 4 = ${init} m.`, 'Số mét vải');
  },
  (rng, id) => {
    // 3-digit numbers > 300 div by 5 from {0,1,2,3,5}
    return qItem(id, 5, 'challenge', `Từ các chữ số {0, 1, 2, 3, 5} lập được bao nhiêu số có 3 chữ số khác nhau lớn hơn 300 và chia hết cho 5?`, 9, `Muốn lớn hơn 300, chữ số hàng trăm chỉ có thể là 3 hoặc 5. Muốn chia hết cho 5, chữ số cuối phải là 0 hoặc 5. Nếu hàng trăm là 3, có 2 cách chọn hàng đơn vị, mỗi cách còn 3 chữ số để chọn hàng chục, được 2 × 3 = 6 số. Nếu hàng trăm là 5 thì hàng đơn vị phải là 0 vì các chữ số khác nhau. Hàng chục còn 3 cách chọn. Tổng cộng có 6 + 3 = 9 số.`);
  },
  (rng, id) => {
    // Triangular sum extension
    const n = rng.int(7, 15);
    return qItem(id, 5, 'challenge', `Một tháp gạch xếp ${n} hàng: hàng trên cùng 1 viên, mỗi hàng dưới nhiều hơn hàng ngay trên 1 viên. Hỏi cả tháp có bao nhiêu viên gạch?`, (n * (n + 1)) / 2, `Em xoay một tháp giống hệt nửa vòng rồi ghép hai tháp lại. Hàng 1 viên ghép với hàng ${n} viên, hàng 2 viên ghép với hàng ${n-1} viên. Mỗi hàng ghép có ${n+1} viên, cả ${n} hàng có ${n*(n+1)} viên. Chia đôi để tính một tháp được ${n*(n+1)} : 2 = ${(n * (n + 1)) / 2} viên.`);
  },
  (rng, id) => {
    // Square expansion
    const oldSide = rng.int(8, 25);
    const added = 2 * oldSide + 1;
    return qItem(id, 5, 'challenge', `Một sân hình vuông đã được lát kín bằng các viên gạch vuông bằng nhau. Em lát thêm một hàng và một cột để mỗi cạnh sân dài thêm đúng một viên gạch. Em dùng thêm ${added} viên. Mỗi cạnh sân cũ dài bằng bao nhiêu cạnh viên gạch?`, oldSide, `Hàng mới và cột mới chung một viên ở góc. Bỏ riêng viên ở góc, còn ${added} − 1 = ${added-1} viên chia đều thành hai dải dài bằng cạnh sân cũ. Mỗi dải có ${added-1} : 2 = ${oldSide} viên, nên cạnh sân cũ dài ${oldSide} ô.`, 'Cạnh sân cũ (ô)', 'Bỏ 1 ô ở góc ra rồi chia đôi số ô còn lại.', svgExpandSquare(added), `Mở rộng sân vuông thêm ${added} ô`);
  },
  (rng, id) => {
    // Ratio change when adding to one group
    const unit = rng.int(4, 12), a0 = 2 * unit, b0 = 3 * unit, add = unit; // becomes 3:3 = 1:1
    return qItem(id, 5, 'challenge', `Tỉ số giữa số sách ở ngăn trên và số sách ở ngăn dưới là 2 : 3. Nếu xếp thêm ${add} quyển vào ngăn trên thì hai ngăn có số sách bằng nhau. Ban đầu ngăn dưới có bao nhiêu quyển sách?`, b0, `Vẽ số sách ngăn trên bằng 2 phần, ngăn dưới bằng 3 phần bằng nhau. Ngăn dưới nhiều hơn ngăn trên 3 − 2 = 1 phần. Phải thêm ${add} quyển vào ngăn trên để hai ngăn bằng nhau, nên một phần có ${add} quyển. Ngăn dưới có ${add} × 3 = ${b0} quyển.`);
  },
  (rng, id) => {
    // Counting digits '3' in odd numbers 1..99
    const d = rng.pick([1, 3, 5, 7, 9]);
    return qItem(id, 5, 'challenge', `Các tủ được đánh số lần lượt là 1, 3, 5, …, 99. Khi viết tất cả các số lẻ đó, em viết chữ số ${d} bao nhiêu lần?`, 15, `Ở hàng đơn vị, chữ số ${d} xuất hiện 10 lần, trong các số ${d}, 1${d}, …, 9${d}. Ở hàng chục, chữ số ${d} xuất hiện 5 lần, trong các số ${d}1, ${d}3, ${d}5, ${d}7, ${d}9. Riêng số ${d}${d} có hai chữ số ${d} nên được tính ở cả hai hàng. Tổng cộng có 10 + 5 = 15 lần.`);
  },
  // --- 8 NEW SPECIALIZED-EXAM ARCHETYPES FOR G5_CHG (total 20) ---
  (rng, id) => {
    // 1. 3-stage uphill/downhill/flat road (Cau Giay style)
    const mult = rng.int(1, 3);
    const vUp = 4, vDown = 6, vFlat = 5;
    const flatKm = 5 * mult; // 1*mult hours on flat
    // Choose x so x/4 + x/6 = 5x/12 is integer or 0.5h -> pick x = 2.4 * k
    const k = rng.int(1, 3);
    const xKm = Number((2.4 * k).toFixed(1));
    const tTotalH = mult + k; // exact integer hours!
    const totalAD = Number((2 * xKm + flatKm).toFixed(1));
    return qItem(id, 5, 'challenge', `Một người đi bộ từ A lên đỉnh dốc B, xuống dốc đến C rồi đi trên đường bằng đến D. Hai đoạn dốc AB và BC dài bằng nhau. Đoạn CD dài ${flatKm} km. Người đó đi lên với vận tốc ${vUp} km/h, đi xuống ${vDown} km/h và đi trên đường bằng ${vFlat} km/h. Cả chuyến đi hết ${tTotalH} giờ, không nghỉ. Người đó đã đi bao nhiêu ki-lô-mét?`, totalAD, `Thời gian đi đoạn đường bằng CD là ${flatKm} : ${vFlat} = ${mult} giờ ⇒ Thời gian đi cả AB và BC là ${tTotalH} − ${mult} = ${k} giờ. Hai dốc dài bằng nhau. Đi lên chậm hơn nên mất nhiều thời gian hơn. Cứ 3 giờ lên dốc đi được 4 × 3 = 12 km, bằng 2 giờ xuống dốc (6 × 2 = 12 km). Chia thời gian đi hai dốc thành 3 + 2 = 5 phần bằng nhau. Thời gian lên dốc là ${k} : 5 × 3 = ${String(6 * k / 10).replace('.', ',')} giờ ⇒ AB = BC = 4 × ${String(6 * k / 10).replace('.', ',')} = ${String(xKm).replace('.', ',')} km ⇒ AD = 2 × ${String(xKm).replace('.', ',')} + ${flatKm} = ${String(totalAD).replace('.', ',')} km.`, 'Độ dài AD (km)');
  },
  (rng, id) => {
    // 2. Symmetric triple sums of 4 people (Archimedes style)
    const a = rng.int(8, 16), b = a + rng.int(3, 8), c = b + rng.int(5, 14), d = c + rng.int(4, 12);
    const S = a + b + c + d;
    const sums = [S - d, S - c, S - b, S - a];
    const askOldest = rng.pick([true, false]);
    const ans = askOldest ? d : a;
    return qItem(id, 5, 'challenge', `Có 4 người. Mỗi người cộng tuổi của ba người kia, bỏ qua tuổi của chính mình. Bốn tổng thu được là ${sums.join(', ')}. Người ${askOldest ? 'lớn tuổi nhất' : 'nhỏ tuổi nhất'} bao nhiêu tuổi?`, ans, `Tuổi mỗi người được ba người kia cộng vào, nên cộng bốn kết quả thì tuổi mỗi người được tính đúng 3 lần. Tổng tuổi của cả nhóm là (${sums.join(' + ')}) : 3 = ${S} tuổi. Bỏ tuổi của người ${askOldest ? 'lớn tuổi nhất thì tổng còn lại nhỏ nhất' : 'nhỏ tuổi nhất thì tổng còn lại lớn nhất'}, tức ${askOldest ? sums[0] : sums[3]}. Tuổi cần tìm là ${S} − ${askOldest ? sums[0] : sums[3]} = ${ans} tuổi.`, 'Số tuổi');
  },
  (rng, id) => {
    // 3. Cuboid percentage chain change (Ams style)
    const cases = [
      [10, 20, 32, 50],
      [25, 20, 20, 20],
      [20, 25, 35, 50],
      [25, 20, 50, 50],
      [20, 20, 20, 25]
    ];
    const [incL, decW, incV, incH] = rng.pick(cases);
    const prod = ((100 + incL) * (100 - decW)) / 10000;
    return qItem(id, 5, 'challenge', `Người ta tăng chiều dài một hình hộp chữ nhật thêm ${incL}% và giảm chiều rộng đi ${decW}%. Muốn thể tích mới lớn hơn thể tích cũ ${incV}%, phải tăng chiều cao thêm bao nhiêu phần trăm so với chiều cao cũ? Chỉ nhập số.`, incH, `Chiều dài mới bằng ${100 + incL}% chiều dài cũ. Chiều rộng mới bằng ${100 - decW}% chiều rộng cũ. Diện tích đáy mới gấp ${String((100 + incL) / 100).replace('.', ',')} × ${String((100 - decW) / 100).replace('.', ',')} = ${String(prod).replace('.', ',')} lần diện tích đáy cũ. Thể tích bằng diện tích đáy nhân chiều cao. Muốn thể tích gấp ${String((100+incV)/100).replace('.', ',')} lần thì chiều cao phải gấp ${String((100+incV)/100).replace('.', ',')} : ${String(prod).replace('.', ',')} = ${String((100+incH)/100).replace('.', ',')} lần. Tức là chiều cao mới bằng ${100+incH}% chiều cao cũ, nên cần tăng thêm ${incH}%.`, 'Tăng thêm (%)');
  },
  (rng, id) => {
    // 4. Max 6-digit number a_mid_b divisible by 45 (NTT style)
    const d1 = rng.int(1, 4), d2 = rng.int(0, 5), d3 = rng.int(1, 6), d4 = rng.int(2, 7);
    const mid = `${d1}${d2}${d3}${d4}`;
    const midSum = d1 + d2 + d3 + d4;
    let best = 0;
    const choices = [];
    for (const b of [0, 5]) {
      for (let a = 1; a <= 9; a++) {
        if ((a + midSum + b) % 9 === 0) {
          const val = Number(`${a}${mid}${b}`);
          choices.push(`Nếu b = ${b} thì chọn a = ${a}, vì ${a} + ${midSum} + ${b} = ${a + midSum + b} chia hết cho 9. Ta được số ${val}.`);
          if (val > best) best = val;
        }
      }
    }
    return qItem(id, 5, 'challenge', `Một số có 6 chữ số được viết dưới dạng a${mid}b. Chữ a là chữ số đầu tiên, b là chữ số cuối cùng. Thay a và b bằng chữ số nào để được số lớn nhất chia hết cho 45? Nhập cả số có 6 chữ số.`, best, `Vì 45 = 5 × 9 và 5, 9 không có ước chung nào lớn hơn 1, số cần tìm phải chia hết cho cả 5 và 9. Chữ số cuối b là 0 hoặc 5. Tổng bốn chữ số ở giữa là ${d1} + ${d2} + ${d3} + ${d4} = ${midSum}. Với mỗi b, chỉ một chữ số a từ 1 đến 9 làm tổng sáu chữ số chia hết cho 9. ${choices.join(' ')} So sánh hai số, số lớn nhất là ${best}.`, 'Số lớn nhất');
  },
  (rng, id) => {
    // 5. Rectangle perimeter shrink area loss without knowing L, W (Ams style)
    const halfP = rng.int(25, 60) * 2;
    const p1 = halfP * 2;
    const cut = rng.int(4, 12);
    const p2 = p1 - 4 * cut;
    const lost = cut * halfP - cut * cut;
    return qItem(id, 5, 'challenge', `Một hình chữ nhật có chu vi ${p1} cm. Người ta bớt ở chiều dài và chiều rộng cùng một số xăng-ti-mét. Chu vi hình mới là ${p2} cm. Diện tích hình chữ nhật giảm bao nhiêu xăng-ti-mét vuông?`, lost, `Cả bốn cạnh cùng ngắn đi một đoạn bằng nhau. Mỗi cạnh ngắn đi (${p1} − ${p2}) : 4 = ${cut} cm. Hình dung cắt một dải ngang và một dải dọc, mỗi dải rộng ${cut} cm. Tổng chiều dài hai dải bằng nửa chu vi cũ, tức ${p1} : 2 = ${halfP} cm. Khi cộng diện tích hai dải, ô vuông ở góc được tính hai lần. Phần diện tích giảm là ${cut} × ${halfP} − ${cut} × ${cut} = ${lost} cm².`, 'Diện tích giảm (cm²)', 'Tìm độ dài bị giảm ở mỗi chiều từ hiệu nửa chu vi rồi trừ ô góc trùng lặp.', svgRectShrink(p1, p2), `Hình chữ nhật chu vi ${p1} cm giảm còn ${p2} cm`);
  },
  (rng, id) => {
    // 6. Couples handshake with forbidden pairs (Ams style)
    const couples = rng.int(6, 14);
    const hh = (couples * (couples - 1)) / 2;
    const hw = couples * (couples - 1);
    const total = hh + hw;
    return qItem(id, 5, 'challenge', `Có ${couples} cặp vợ chồng dự buổi gặp mặt. Mỗi người chồng bắt tay một lần với từng người khác, trừ vợ mình. Những người vợ không bắt tay nhau. Cả buổi có bao nhiêu cái bắt tay?`, total, `Đếm riêng các cái bắt tay giữa hai người chồng. Mỗi người bắt tay với ${couples-1} người chồng khác. Đếm theo từng người thì mỗi cái bắt tay bị tính hai lần, nên có ${couples} × ${couples-1} : 2 = ${hh} cái. Mỗi người chồng còn bắt tay với ${couples-1} người vợ khác, thêm ${couples} × ${couples-1} = ${hw} cái. Tổng cộng có ${hh} + ${hw} = ${total} cái bắt tay.`, 'Số cái bắt tay');
  },
  (rng, id) => {
    // 7. Work with mid-way crew reinforcement (UMS style)
    const g = rng.int(3, 8);
    const w1 = 6 * g, addW = 3 * g, w2 = w1 + addW; // ratio w1/w2 = 2/3 -> remaining days divisible by 3
    const remOld = rng.int(4, 10) * 3;
    const doneDays = rng.int(5, 18);
    const totalPlan = doneDays + remOld;
    const remNew = (w1 * remOld) / w2;
    return qItem(id, 5, 'challenge', `Theo kế hoạch, ${w1} công nhân sẽ hoàn thành một công trình trong ${totalPlan} ngày. Sau khi làm được ${doneDays} ngày, đội có thêm ${addW} công nhân. Mỗi người làm được cùng một lượng việc mỗi ngày. Kể từ khi có thêm người, đội cần làm bao nhiêu ngày nữa để xong công trình?`, remNew, `Theo kế hoạch, ${w1} người còn phải làm ${totalPlan} − ${doneDays} = ${remOld} ngày. Coi phần việc của một người trong một ngày là một ngày công. Phần việc còn lại cần ${w1} × ${remOld} = ${w1*remOld} ngày công. Đội mới có ${w1} + ${addW} = ${w2} người, nên cần thêm ${w1*remOld} : ${w2} = ${remNew} ngày.`, 'Số ngày thêm');
  },
  (rng, id) => {
    // 8. Zigzag 4-column odd-number table row finder (Tran Dai Nghia style)
    const row = rng.int(45, 260);
    const posInRow = rng.int(1, 4);
    const idx = (row - 1) * 4 + posInRow;
    const num = 2 * idx - 1;
    return qItem(id, 5, 'challenge', `Lan viết các số lẻ từ 1 vào bảng, mỗi hàng 4 số. Hàng 1, Lan viết từ trái sang phải. Hàng 2, Lan bắt đầu ở ô ngoài cùng bên phải và viết từ phải sang trái. Cứ xuống một hàng, Lan lại đổi chiều viết. Số ${num} nằm ở hàng thứ mấy?`, row, `Số ${num} là số lẻ thứ (${num} − 1) : 2 + 1 = ${idx} trong dãy. Đổi chiều viết chỉ làm đổi cột. Mỗi hàng vẫn có 4 số. Viết ${idx} = ${row - 1} × 4 + ${posInRow}. Sau ${row - 1} hàng đầy, Lan viết thêm ${posInRow} số ở hàng tiếp theo để tới ${num}. Đó là hàng ${row}.`, 'Số thứ tự hàng');
  }
];

// ==================== GRADE 6 GENERATORS ====================
const G6_BASIC = [
  (rng, id) => {
    const a = rng.int(2, 5), p = rng.int(2, 3), b = rng.int(3, 12), c = rng.int(2, 8);
    const ans = Math.pow(a, p) + b * c;
    return qItem(id, 6, 'basic', `Tính giá trị của biểu thức ${a}^${p} + ${b} × ${c}.`, ans, `Tính lũy thừa và nhân trước: ${Math.pow(a, p)} + ${b * c} = ${ans}.`);
  },
  (rng, id) => {
    const a = rng.int(6, 25), b = rng.int(6, 25);
    return qItem(id, 6, 'basic', `Tính tổng hai số nguyên: (−${a}) + ${b}`, b - a, `(−${a}) + ${b} = ${b - a}.`);
  },
  (rng, id) => {
    const a = rng.int(5, 20), b = rng.int(5, 20);
    return qItem(id, 6, 'basic', `Tính hiệu: (−${a}) − (−${b})`, b - a, `Trừ số âm là cộng số đối: (−${a}) + ${b} = ${b - a}.`);
  },
  (rng, id) => {
    const a = rng.int(3, 12), b = rng.int(2, 9);
    return qItem(id, 6, 'basic', `Tính tích: (−${a}) × (−${b})`, a * b, `Tích hai số nguyên âm là số dương: ${a} × ${b} = ${a * b}.`);
  },
  (rng, id) => {
    const g = rng.int(3, 9), m1 = rng.pick([2, 3, 5]), m2 = rng.pick([4, 7]);
    const a = g * m1, b = g * m2;
    return qItem(id, 6, 'basic', `Tìm ƯCLN(${a}, ${b}).`, gcd(a, b), `Phân tích thừa số nguyên tố: ${a} = ${primeFactorStr(a)} và ${b} = ${primeFactorStr(b)} ⇒ Chọn thừa số chung với số mũ nhỏ nhất được ƯCLN(${a}, ${b}) = ${gcd(a, b)}.`);
  },
  (rng, id) => {
    const a = rng.pick([6, 8, 9, 10, 12, 14]), b = rng.pick([8, 12, 15, 16, 18, 20]);
    return qItem(id, 6, 'basic', `Tìm BCNN(${a}, ${b}).`, lcm(a, b), `BCNN(${a}, ${b}) = (${a} × ${b}) : ƯCLN = ${lcm(a, b)}.`);
  },
  (rng, id) => {
    const x = rng.int(-12, 15), a = rng.int(2, 6), b = rng.int(3, 18), rhs = a * x + b;
    return qItem(id, 6, 'basic', `Tìm số nguyên x biết: ${a}x + ${b} = ${rhs}`, x, `${a}x = ${rhs} − ${b} = ${rhs - b} ⇒ x = ${x}.`, 'Giá trị x');
  },
  (rng, id) => {
    const d1 = rng.pick([2, 3, 4, 5]), d2 = rng.pick([3, 4, 5, 6]);
    const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
    const ans = fracStr(n1 * d2 - n2 * d1, d1 * d2);
    return qItem(id, 6, 'basic', `Tính ${n1}/${d1} − ${n2}/${d2}. Viết kết quả dưới dạng phân số tối giản.`, ans, `Quy đồng mẫu: (${n1 * d2} − ${n2 * d1})/${d1 * d2} = ${ans}.`);
  },
  (rng, id) => {
    const ab = rng.int(4, 15) * 2;
    return qItem(id, 6, 'basic', `Điểm M là trung điểm của đoạn thẳng AB dài ${ab} cm. Tính độ dài đoạn thẳng AM (cm).`, ab / 2, `M là trung điểm AB nên AM = AB : 2 = ${ab / 2} cm.`, 'Độ dài AM (cm)', 'Trung điểm chia đoạn thẳng thành hai phần bằng nhau.', svgMidpointSimple(ab), `Trung điểm M của đoạn AB dài ${ab} cm`);
  },
  (rng, id) => {
    const ang = rng.int(25, 145);
    return qItem(id, 6, 'basic', `Hai góc có chung một cạnh. Hai cạnh còn lại tạo thành một đường thẳng như hình. Đây là hai góc kề bù, có tổng bằng 180°. Một góc bằng ${ang}°. Góc còn lại bằng bao nhiêu độ?`, 180 - ang, `Góc còn lại = 180° − ${ang}° = ${180 - ang}°.`, 'Số đo (độ)', 'Lấy 180° trừ đi góc đã biết.', svgSuppAngles(ang), `Hai góc kề bù với một góc ${ang} độ`);
  },
  (rng, id) => {
    const n = rng.int(10, 40), a = rng.int(2, 8);
    return qItem(id, 6, 'basic', `Trong một tập hợp có ${n} phần tử, người ta lấy ra ${a} phần tử khác nhau. Còn lại bao nhiêu phần tử?`, n - a, `${n} − ${a} = ${n - a} phần tử.`);
  },
  (rng, id) => {
    const d = rng.pick([3, 4, 5]), n = rng.int(1, d - 1), m = rng.int(3, 12) * d;
    return qItem(id, 6, 'basic', `Tính ${n}/${d} của ${m}.`, (m * n) / d, `${m} × ${n}/${d} = ${(m * n) / d}.`);
  },
  (rng, id) => {
    const a = rng.int(12, 35), b = rng.int(15, 45);
    return qItem(id, 6, 'basic', `Tính nhanh: (−${a}) × 25 + (−${a}) × 75`, -a * 100, `Đặt (−${a}) chung: (−${a}) × (25 + 75) = (−${a}) × 100 = ${-a * 100}.`);
  },
  (rng, id) => {
    const a = rng.int(10, 29), b = rng.int(1, 9);
    const num = a * 100 + b * 10;
    const rem = (num) % 9;
    const digit = (9 - rem) % 9;
    return qItem(id, 6, 'basic', `Tìm chữ số tận cùng x (0 ≤ x ≤ 9) sao cho số ${a}${b}x chia hết cho 9 (nếu có 2 chữ số thỏa, nhập chữ số nhỏ hơn).`, digit, `Tổng các chữ số đầu là ${String(a * 10 + b).split('').reduce((s, c) => s + Number(c), 0)}. Để chia hết cho 9, chữ số nhỏ nhất là ${digit}.`);
  },
  (rng, id) => {
    const total = rng.int(20, 50), hit = rng.int(5, total - 5);
    return qItem(id, 6, 'basic', `Tung đồng xu ${total} lần, thấy mặt ngửa xuất hiện ${hit} lần. Tính xác suất thực nghiệm xuất hiện mặt ngửa (nhập phân số tối giản).`, fracStr(hit, total), `Xác suất thực nghiệm = ${hit}/${total} = ${fracStr(hit, total)}.`);
  }
];

const G6_ADV = [
  (rng, id) => {
    const g = rng.int(4, 12), a = g * rng.pick([2, 3, 5]), b = g * rng.pick([4, 7]);
    const count = gcd(a,b);
    return qItem(id, 6, 'advanced', `Cô có ${a} quyển vở và ${b} chiếc bút. Cô muốn chia hết số vở và bút thành các phần thưởng. Phần nào cũng có số vở bằng nhau và số bút bằng nhau. Cô chia được nhiều nhất bao nhiêu phần thưởng?`, count, `Chia hết vở thì ${a} phải chia hết cho số phần. Chia hết bút thì ${b} cũng phải chia hết cho số phần. Số phần lớn nhất là ước chung lớn nhất của ${a} và ${b}, bằng ${count}. Mỗi phần có ${a} : ${count} = ${a/count} quyển vở và ${b} : ${count} = ${b/count} chiếc bút.`, 'Số phần thưởng');
  },
  (rng, id) => {
    const a = rng.pick([6, 8, 10, 12]), b = rng.pick([9, 12, 15, 16]);
    return qItem(id, 6, 'advanced', `Hai đèn vừa cùng chớp. Đèn A cứ ${a} giây chớp một lần. Đèn B cứ ${b} giây chớp một lần. Sau ít nhất bao nhiêu giây hai đèn lại cùng chớp?`, lcm(a, b), `Số giây chờ phải chia hết cho cả ${a} và ${b}. Thử lần lượt các thời điểm đèn B chớp lại, tính bằng giây, là ${Array.from({length:lcm(a,b)/b},(_,i)=>(i+1)*b).join(', ')}. Số đầu tiên chia hết cho ${a} là ${lcm(a,b)}. Đây là bội chung nhỏ nhất của ${a} và ${b}. Trong ${lcm(a,b)} giây, đèn A chớp thêm ${lcm(a,b)/a} lần và đèn B chớp thêm ${lcm(a,b)/b} lần.`);
  },
  (rng, id) => {
    const a = rng.int(2, 4), k = rng.int(2, 4), c = rng.int(1, 5);
    const val = Math.pow(a, k);
    return qItem(id, 6, 'advanced', `Tìm số tự nhiên x biết: ${a}^(x − ${c}) = ${val}`, k + c, `Viết hai vế theo cùng cơ số ${a}. Vì ${val} = ${a}^${k} nên hai số mũ phải bằng nhau, tức x − ${c} = ${k}. Cộng ${c} vào hai vế được x = ${k} + ${c} = ${k+c}.`, 'Giá trị x');
  },
  (rng, id) => {
    const d1 = rng.pick([2, 3, 4]), d2 = rng.pick([3, 5, 6]), n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
    // x + n1/d1 = n2/d2
    const ans = fracStr(n2 * d1 - n1 * d2, d1 * d2);
    return qItem(id, 6, 'advanced', `Tìm x biết x + ${n1}/${d1} = ${n2}/${d2}. Viết kết quả dưới dạng phân số tối giản.`, ans, `Trừ ${n1}/${d1} ở cả hai vế để còn x = ${n2}/${d2} − ${n1}/${d1}. Quy đồng về mẫu ${d2*d1} được ${n2*d1}/${d2*d1} − ${n1*d2}/${d2*d1}. Giữ mẫu và trừ hai tử số, ta có x = ${n2*d1-n1*d2}/${d2*d1}${String(ans) === `${n2*d1-n1*d2}/${d2*d1}` ? "" : ` = ${ans}`}.`, 'Giá trị x');
  },
  (rng, id) => {
    const n = rng.int(5, 14);
    const ans = fracStr(n - 1, n);
    return qItem(id, 6, 'advanced', `Cộng các phân số có tử số 1. Mẫu số là tích của hai số tự nhiên liên tiếp, từ 1 × 2 đến ${n-1} × ${n}. Tính 1/(1 × 2) + 1/(2 × 3) + … + 1/(${n-1} × ${n}). Viết kết quả dưới dạng phân số tối giản.`, ans, `Quy đồng 1/k − 1/(k + 1) thì tử số là (k + 1) − k = 1. Vậy 1/(k × (k + 1)) = 1/k − 1/(k + 1). Áp dụng lần lượt, ta có (1 − 1/2) + (1/2 − 1/3) + … + (1/${n-1} − 1/${n}). Trong hai hiệu đầu, 1/2 có dấu trái nhau nên triệt tiêu. Các phân số tiếp theo cũng vậy, chỉ còn 1 − 1/${n} = ${ans}.`);
  },
  (rng, id) => {
    const a = rng.int(2, 8), b = rng.int(4, 15);
    const divisors = [];
    for (let i = 1; i <= b; i++) if (b % i === 0) divisors.push(i);
    return qItem(id, 6, 'advanced', `Có bao nhiêu số nguyên dương d sao cho ${b} chia hết cho d?`, divisors.length, `Thử chia ${b} lần lượt cho các số từ 1 đến ${b}. Giữ lại những số cho phép chia không dư, gồm ${divisors.join(', ')}. Có ${divisors.length} số như vậy.`);
  },
  (rng, id) => {
    const p1 = rng.int(2, 5), p2 = rng.int(2, 4);
    const val = Math.pow(2, p1) * Math.pow(3, p2);
    return qItem(id, 6, 'advanced', `Số ${val} có tất cả bao nhiêu ước nguyên dương?`, (p1 + 1) * (p2 + 1), `Phân tích ra thừa số nguyên tố, ta có ${val} = 2^${p1} × 3^${p2}. Mỗi ước dương chỉ gồm các thừa số 2 và 3 lấy từ tích này. Số thừa số 2 có thể chọn từ 0 đến ${p1}, tức ${p1+1} cách. Tương tự, có ${p2+1} cách chọn số thừa số 3. Mỗi cách ghép cho một ước khác nhau, kể cả ước 1 khi không lấy thừa số nào. Có ${p1+1} × ${p2+1} = ${(p1+1)*(p2+1)} ước dương.`);
  },
  (rng, id) => {
    const a = rng.int(2, 5), b = rng.int(3, 9), c = rng.int(-5, 5);
    // 2*(x - a) + b = c*2 + b
    const x = a + c;
    return qItem(id, 6, 'advanced', `Tìm số nguyên x biết: 2(x − ${a}) + ${b} = ${2 * c + b}`, x, `Trừ ${b} ở hai vế được 2(x − ${a}) = ${2 * c + b} − ${b} = ${2 * c}. Chia hai vế cho 2 được x − ${a} = ${c}. Cộng ${a} vào hai vế được x = ${c} + ${a} = ${x}.`, 'Giá trị x');
  },
  (rng, id) => {
    const a = rng.int(20, 60), b = rng.int(15, 50), both = rng.int(5, Math.min(a, b) - 2);
    return qItem(id, 6, 'advanced', `Một khối có ${a} bạn thích Toán, ${b} bạn thích Tiếng Anh, trong đó có ${both} bạn thích cả hai môn và mỗi bạn thích ít nhất một trong hai môn. Hỏi khối đó có bao nhiêu học sinh?`, a + b - both, `Cộng hai nhóm được ${a} + ${b} = ${a+b} lượt. Mỗi bạn thích cả hai môn đã được tính hai lần. Bớt một lượt cho mỗi bạn đó, còn ${a+b} − ${both} = ${a+b-both} học sinh.`);
  },
  (rng, id) => {
    const x = rng.int(3, 12);
    return qItem(id, 6, 'advanced', `Tính tổng tất cả các số nguyên x thỏa mãn −${x} < x ≤ ${x}.`, x, `Ở đầu trái, dấu < loại số −${x}. Ở đầu phải, dấu ≤ cho phép lấy ${x}. Các số từ −${x-1} đến ${x-1} ghép thành từng cặp số đối nhau như −1 và 1, mỗi cặp có tổng 0. Số 0 không làm thay đổi tổng. Chỉ còn ${x}, nên tổng là ${x}.`);
  },
  (rng, id) => {
    const a = rng.int(4, 10), b = rng.int(3, 8);
    return qItem(id, 6, 'advanced', `Một sân hình chữ nhật có hai kích thước ${a} m và ${b} m. Ở chính giữa sân có bồn hoa hình vuông cạnh 2 m. Tính diện tích phần sân còn lại (m²).`, a * b - 4, `Cả sân có diện tích ${a} × ${b} = ${a*b} m². Bồn hoa hình vuông chiếm 2 × 2 = 4 m². Trừ phần bồn hoa, sân còn ${a*b} − 4 = ${a * b - 4} m².`, 'Diện tích (m²)', 'Lấy diện tích cả sân trừ diện tích bồn hoa ở giữa.', svgYardFlowerbed(a, b), `Sân hình chữ nhật ${a} m × ${b} m có bồn hoa vuông cạnh 2 m ở giữa`);
  },
  (rng, id) => {
    const m = rng.int(2, 6), n = rng.int(3, 8);
    const val = (2 * m + 1) * (2 * n + 1);
    return qItem(id, 6, 'advanced', `Tìm số nguyên dương x nhỏ nhất lớn hơn 1 sao cho x chia cho ${m+2} và chia cho ${n+2} đều dư 1.`, lcm(m + 2, n + 2) + 1, `Bớt 1 ở x thì không còn dư. Số x − 1 chia hết cho cả ${m+2} và ${n+2}. Vì x lớn hơn 1 nên x − 1 là một bội chung dương. Bội chung nhỏ nhất của ${m+2} và ${n+2} là ${lcm(m+2,n+2)}. Cộng lại 1, số cần tìm là ${lcm(m+2,n+2)} + 1 = ${lcm(m+2,n+2)+1}.`);
  },
  (rng, id) => {
    const pct = rng.pick([20, 25, 40]), rem = rng.int(6, 20) * 3;
    const total = (rem * 100) / (100 - pct);
    if (!Number.isInteger(total)) {
      const t2 = rng.int(5, 20) * 20;
      const r2 = (t2 * (100 - pct)) / 100;
      return qItem(id, 6, 'advanced', `Trong số học sinh một trường, ${pct}% đi học bằng xe buýt. Còn lại ${r2} bạn đi học bằng cách khác. Trường có tất cả bao nhiêu học sinh?`, t2, `Số bạn không đi xe buýt chiếm 100% − ${pct}% = ${100-pct}% số học sinh. Vậy ${r2} bạn ứng với ${100-pct}%. Tìm số học sinh ứng với 100%, ta tính ${r2} : ${100-pct} × 100 = ${t2} bạn.`);
    }
    return qItem(id, 6, 'advanced', `Trong số học sinh một trường, ${pct}% đi học bằng xe buýt. Còn lại ${rem} bạn đi học bằng cách khác. Trường có tất cả bao nhiêu học sinh?`, total, `Số bạn không đi xe buýt chiếm 100% − ${pct}% = ${100-pct}% số học sinh. Vậy ${rem} bạn ứng với ${100-pct}%. Tìm số học sinh ứng với 100%, ta tính ${rem} : ${100-pct} × 100 = ${total} bạn.`);
  },
  (rng, id) => {
    const a = rng.int(3, 9), b = rng.int(2, 6);
    const ans = -a * b + a * (b + 2);
    return qItem(id, 6, 'advanced', `Tính hợp lý: (−${a}) × ${b} + ${a} × ${b + 2}`, ans, `Tích đầu là số đối của ${a} × ${b}, nên viết tổng thành ${a} × ${b+2} − ${a} × ${b}. Đặt ${a} làm thừa số chung, ta có ${a} × (${b+2} − ${b}) = ${a} × 2 = ${ans}.`);
  },
  (rng, id) => {
    const n = rng.int(10, 30), ac = Math.floor(n / 3);
    return qItem(id, 6, 'advanced', `Cho đoạn thẳng AB = ${n} cm. Điểm C nằm giữa A và B sao cho AC = ${ac} cm. Gọi M là trung điểm CB. Tính độ dài CM (cm, nhập số thập phân hoặc phân số).`, fracStr(n - ac, 2), `Vì C nằm giữa A và B nên AB = AC + CB. Suy ra CB = ${n} − ${ac} = ${n - ac} cm. M là trung điểm CB nên CM bằng nửa CB, tức ${n-ac} : 2 = ${fracStr(n - ac, 2)} cm.`, 'Độ dài CM', 'Tính độ dài đoạn CB trước, rồi chia đôi vì M là trung điểm CB.', svgSegmentMidpoint(n, ac), `Đoạn thẳng AB = ${n} cm, điểm C nằm giữa với AC = ${ac} cm, M là trung điểm CB`);
  }
];

const G6_CHG = [
  (rng, id) => {
    // (n + a) | (n + b) -> (n + a) | (b - a)
    const a = rng.int(1, 4), k = rng.pick([6, 8, 10, 12, 15, 18]), b = a + k;
    const valid = [];
    for (let d = a + 1; d <= k; d++) if (k % d === 0) valid.push(d);
    const cnt = valid.length;
    return qItem(id, 6, 'challenge', `Có bao nhiêu số nguyên dương n sao cho (n + ${b}) chia hết cho (n + ${a})?`, cnt, `Vì n + ${b} = (n + ${a}) + ${k}, muốn n + ${b} chia hết cho n + ${a} thì ${k} phải chia hết cho n + ${a}. Số n dương nên n + ${a} ít nhất là ${a+1}. Các ước của ${k} từ ${a+1} trở lên là ${valid.join(', ')}. Trừ ${a} ở từng ước, ta được các giá trị của n là ${valid.map(d=>d-a).join(', ')}. Có ${cnt} giá trị.`);
  },
  (rng, id) => {
    // Prime-product integer equation (x - a)(y - b) = p
    const p = rng.pick([5, 7, 11, 13]), a = rng.int(2, 5), b = rng.int(2, 5);
    const c = p - a * b;
    // xy - bx - ay = c -> (x - a)(y - b) = p -> positive integer pairs: (a+1, b+p) and (a+p, b+1)
    // Check if (a-1, b-p) or (a-p, b-1) can be positive: b-p < 0 since b<=5 and p>=5 (if b=5,p=5 -> 0 not positive)
    const pairs = 2;
    return qItem(id, 6, 'challenge', `Có bao nhiêu cặp (x, y) thỏa mãn (x − ${a})(y − ${b}) = ${p}, biết x và y đều là số nguyên dương?`, pairs, `Vì ${p} là số nguyên tố nên hai thừa số chỉ có thể là 1 và ${p} hoặc −1 và −${p}, theo một trong hai thứ tự. Nếu một thừa số bằng −${p}, ta có x = ${a} − ${p} hoặc y = ${b} − ${p}. Cả hai kết quả đều không dương nên loại. Với hai thừa số dương, ta có (x − ${a}, y − ${b}) bằng (1, ${p}) hoặc (${p}, 1). Cộng lại ${a} và ${b} vào từng vị trí, được (${a+1}, ${b+p}) và (${a+p}, ${b+1}). Có 2 cặp.`);
  },
  (rng, id) => {
    // 2^k mod 7 or 3^k mod 5
    const exp = rng.int(10, 40) * 4 + rng.pick([1, 2, 3]);
    const rem = [1, 3, 4, 2][exp % 4];
    return qItem(id, 6, 'challenge', `Tìm số dư khi chia 3^${exp} cho 5.`, rem, `Các lũy thừa đầu tiên 3, 9, 27, 81 khi chia cho 5 lần lượt dư 3, 4, 2, 1. Nhân thêm 3 vào số dư 1 thì lại được 3, nên chu kỳ số dư lặp lại sau 4 lần. Vì ${exp} = 4 × ${Math.floor(exp/4)} + ${exp%4}, ta cần số dư ở vị trí thứ ${exp%4} trong dãy 3, 4, 2, 1. Đó là ${rem}.`, 'Số dư');
  },
  (rng, id) => {
    // Telescoping sum with step 2: 2/(1*3) + 2/(3*5) + ... + 2/((2n-1)(2n+1))
    const n = rng.int(5, 14);
    const ans = fracStr(2 * n, 2 * n + 1);
    return qItem(id, 6, 'challenge', `Cộng các phân số có tử số 2. Mẫu số là tích của hai số lẻ liên tiếp, từ 1 × 3 đến ${2*n-1} × ${2*n+1}. Tính 2/(1 × 3) + 2/(3 × 5) + … + 2/(${2*n-1} × ${2*n+1}). Viết kết quả dưới dạng phân số tối giản.`, ans, `Hai số lẻ liên tiếp hơn kém nhau 2 nên 1/k − 1/(k + 2) = 2/(k × (k + 2)). Viết lại tổng thành (1 − 1/3) + (1/3 − 1/5) + … + (1/${2*n-1} − 1/${2*n+1}). Mỗi phân số ở giữa được trừ đi rồi lại được cộng vào. Vậy tổng bằng 1 − 1/${2*n+1} = ${ans}.`);
  },
  (rng, id) => {
    // Inclusion-exclusion 1..N divisible by 3 or 5
    const N = rng.pick([60, 90, 120, 150]);
    const ans = Math.floor(N / 3) + Math.floor(N / 5) - Math.floor(N / 15);
    return qItem(id, 6, 'challenge', `Trong các số nguyên từ 1 đến ${N}, có bao nhiêu số chia hết cho 3 hoặc cho 5? Số chia hết cho cả hai chỉ tính một lần.`, ans, `Có ${N} : 3 = ${N/3} số chia hết cho 3 và ${N} : 5 = ${N/5} số chia hết cho 5. Những số chia hết cho cả 3 và 5 là các bội của 15. Cộng hai kết quả sẽ đếm hai lần ${N} : 15 = ${N/15} số này. Bớt đi một lần đếm, còn ${N/3} + ${N/5} − ${N/15} = ${ans} số.`);
  },
  (rng, id) => {
    // Min value of |x - a| + b
    const a = rng.int(3, 19), b = rng.int(2, 15);
    return qItem(id, 6, 'challenge', `Tìm giá trị nhỏ nhất của biểu thức P = |x − ${a}| + ${b} với x là số nguyên.`, b, `Giá trị tuyệt đối |x − ${a}| là khoảng cách từ x đến ${a} trên trục số. Khoảng cách không âm nên P không thể nhỏ hơn ${b}. Chọn x = ${a} thì khoảng cách bằng 0, khi đó P = 0 + ${b} = ${b}. Vậy giá trị nhỏ nhất của P là ${b}.`);
  },
  (rng, id) => {
    // Max value of A = c - (x - a)^2
    const a = rng.int(2, 12), c = rng.int(15, 50);
    return qItem(id, 6, 'challenge', `Tìm giá trị lớn nhất của biểu thức A = ${c} − (x − ${a})² với x là số nguyên.`, c, `Từ ${c}, ta trừ đi (x − ${a})². Nếu x khác ${a}, bình phương này dương nên A < ${c}. Nếu x = ${a}, bình phương bằng 0 nên A = ${c} − 0 = ${c}. Vậy giá trị lớn nhất của A là ${c}, đạt được khi x = ${a}.`);
  },
  (rng, id) => {
    // Last digit of 7^n
    const exp = rng.int(10, 50) * 4 + rng.pick([1, 2, 3]);
    const last = [1, 7, 9, 3][exp % 4];
    return qItem(id, 6, 'challenge', `Tìm chữ số tận cùng của lũy thừa 7^${exp}.`, last, `Bắt đầu từ 7. Mỗi lần nhân thêm 7, chỉ cần nhìn chữ số tận cùng. Ta có 7 × 7 = 49, 9 × 7 = 63, 3 × 7 = 21 rồi 1 × 7 = 7. Chu kỳ chữ số tận cùng là 7, 9, 3, 1. Vì ${exp} = 4 × ${Math.floor(exp/4)} + ${exp%4}, lấy chữ số thứ ${exp%4} trong nhóm, được ${last}.`, 'Chữ số tận cùng');
  },
  (rng, id) => {
    // Count primes in interval
    const intervals = [[10, 30, 6], [20, 40, 4], [1, 20, 8], [30, 50, 5], [1, 30, 10]];
    const [lo, hi, cnt] = rng.pick(intervals);
    const primesList = listPrimesInRange(lo, hi);
    return qItem(id, 6, 'challenge', `Từ ${lo} đến ${hi} có bao nhiêu số nguyên tố? Tính cả hai đầu nếu chúng là số nguyên tố.`, cnt, `Chỉ xét các số lớn hơn 1. Với mỗi số trong khoảng này, thử chia cho 2, 3, 5 và 7. Loại số chia hết cho một trong bốn số đó, trừ khi số đang xét chính là số chia. Cách này đủ vì nếu một số có hai thừa số đều lớn hơn 7 thì tích của chúng ít nhất là 8 × 8 = 64, lớn hơn ${hi}. Các số nguyên tố còn lại là ${primesList.join(', ')}. Có ${cnt} số.`);
  },
  (rng, id) => {
    // Sum of geometric power of 2: 1 + 2 + 4 + ... + 2^n
    const n = rng.int(4, 9);
    const ans = Math.pow(2, n + 1) - 1;
    return qItem(id, 6, 'challenge', `Tính tổng: S = 1 + 2 + 2² + … + 2^${n}`, ans, `Nhân mỗi số hạng với 2 được 2S = 2 + 2² + … + 2^${n+1}. Lấy 2S trừ S, các số hạng từ 2 đến 2^${n} đều bị trừ hết. Chỉ còn S = 2^${n+1} − 1 = ${ans}.`);
  },
  (rng, id) => {
    // Remainder problem: chia 4 dư 3, chia 5 dư 4 -> x + 1 chia hết 20
    const a = rng.pick([3, 4, 5]), b = rng.pick([5, 6, 7]);
    const L = lcm(a, b);
    const ans = L - 1;
    return qItem(id, 6, 'challenge', `Tìm số tự nhiên nhỏ nhất khác 0 biết rằng số đó chia cho ${a} dư ${a - 1} và chia cho ${b} dư ${b - 1}.`, ans, `Hai phép chia đều có số dư kém số chia đúng 1. Cộng thêm 1 thì số mới chia hết cho cả ${a} và ${b}. Số mới nhỏ nhất là bội chung nhỏ nhất của ${a} và ${b}, tức ${L}. Bớt 1 để trở về số cần tìm, được ${L} − 1 = ${ans}.`);
  },
  (rng, id) => {
    // Number of subsets of size 2
    const n = rng.int(6, 14);
    return qItem(id, 6, 'challenge', `Cho ${n} điểm trên đường thẳng, không có hai điểm nào trùng nhau. Có tất cả bao nhiêu đoạn thẳng nối hai điểm bất kỳ trong ${n} điểm đó?`, (n * (n - 1)) / 2, `Chọn hai điểm khác nhau làm hai đầu mút thì được một đoạn thẳng. Có ${n} cách chọn điểm đầu và ${n-1} cách chọn điểm còn lại. Đoạn AB và đoạn BA là cùng một đoạn nên mỗi đoạn đã được đếm hai lần. Có ${n} × ${n-1} : 2 = ${(n*(n-1))/2} đoạn thẳng.`, 'Số đoạn thẳng', 'Mỗi điểm nối với (n − 1) điểm còn lại rồi chia 2 vì mỗi đoạn được đếm 2 lần.', svgCollinearPoints(n), `${n} điểm thẳng hàng`);
  },
  (rng, id) => {
    // Fraction comparison / integer x between
    const a = rng.int(2, 6), b = a + rng.int(3, 6);
    // Count integers strictly between -a and b
    return qItem(id, 6, 'challenge', `Có bao nhiêu số nguyên x thỏa mãn −${a} < x < ${b}?`, a + b - 1, `Hai dấu < loại cả −${a} và ${b}. Số đầu tiên là −${a-1}, số cuối cùng là ${b-1}. Lấy số cuối trừ số đầu rồi cộng 1 để đếm cả hai đầu, được ${b-1} − (−${a-1}) + 1 = ${a+b-1} số nguyên.`);
  },
  (rng, id) => {
    // Divisibility n^2 + k by n + 1
    const k = rng.pick([5, 7, 11, 13]); // k+1 = 6, 8, 12, 14
    const m = k + 1;
    const valid = [];
    for (let d = 2; d <= m; d++) if (m % d === 0) valid.push(d);
    const cnt = valid.length;
    return qItem(id, 6, 'challenge', `Có bao nhiêu số nguyên dương n sao cho n² + ${k} chia hết cho n + 1?`, cnt, `Vì (n + 1)(n − 1) = n² − 1 nên n² + ${k} = (n + 1)(n − 1) + ${m}. Phần tích chia hết cho n + 1. Vậy ${m} cũng phải chia hết cho n + 1. Vì n dương nên n + 1 ít nhất là 2. Các ước của ${m} từ 2 trở lên là ${valid.join(', ')}. Trừ 1 ở từng ước được các giá trị của n là ${valid.map(d=>d-1).join(', ')}. Có ${cnt} giá trị.`);
  },
  (rng, id) => {
    // LCM word problem with offset
    const a = rng.pick([4, 6, 8]), b = rng.pick([6, 9, 10]);
    const L = lcm(a, b);
    const mult = rng.int(2, 4);
    const target = L * mult;
    return qItem(id, 6, 'challenge', `Số học sinh khối 6 nằm trong khoảng từ ${target - L + 5} đến ${target + L - 5}. Nếu mỗi hàng có ${a} bạn thì không thừa bạn nào. Nếu mỗi hàng có ${b} bạn thì cũng vừa đủ. Hỏi khối 6 có bao nhiêu học sinh?`, target, `Xếp hàng theo cách nào cũng vừa đủ nên số học sinh phải chia hết cho cả ${a} và ${b}. Bội chung nhỏ nhất của hai số này là ${L}. Ba bội liên tiếp của ${L} gần khoảng đã cho là ${target-L}, ${target} và ${target+L}. Chỉ có ${target} nằm từ ${target-L+5} đến ${target+L-5}. Vậy khối 6 có ${target} học sinh.`);
  }
];

// ==================== BREAKTHROUGH (ĐỘT PHÁ) GENERATORS ====================
const G4_BRK = [
  (rng, id) => {
    // Pigeonhole principle (worst case)
    const r = rng.int(5, 10), b = rng.int(5, 10), y = rng.int(5, 10), need = rng.int(3, 5);
    const worst = 3 * (need - 1) + 1;
    return qItem(id, 4, 'breakthrough', `Hộp có ${r} viên bi đỏ, ${b} viên bi xanh và ${y} viên bi vàng. Em nhắm mắt bốc từng viên và giữ lại những viên đã bốc. Chỉ cần một màu đạt yêu cầu, màu nào cũng được.\nCần bốc ít nhất mấy viên để dù bốc theo thứ tự nào em cũng có ${need} viên cùng màu?`, worst, `Em thử bốc ${need - 1} viên đỏ, ${need - 1} viên xanh và ${need - 1} viên vàng. Đã bốc ${3 * (need - 1)} viên mà chưa màu nào đủ ${need} viên.\nNếu chưa có ${need} viên cùng màu thì mỗi màu có nhiều nhất ${need - 1} viên. Cả ba màu cộng lại có nhiều nhất 3 × ${need - 1} = ${worst - 1} viên.\nBốc thêm 1 viên, dù đỏ, xanh hay vàng thì màu đó cũng đủ ${need} viên. Vậy cần bốc ít nhất ${worst} viên.`);
  },
  (rng, id) => {
    // Nim / subtraction game: take 1..3 stones, last wins
    const k = rng.pick([3, 4]), mult = rng.int(4, 9), rem = rng.int(1, k);
    const total = mult * (k + 1) + rem;
    return qItem(id, 4, 'breakthrough', `Trên bàn có ${total} viên sỏi. Em và bạn thay phiên nhau lấy sỏi. Mỗi lượt phải lấy ít nhất 1 viên và nhiều nhất ${k} viên. Ai lấy viên cuối cùng thì thắng. Em đi trước và có thể chọn cách lấy ở từng lượt. Lượt đầu em cần lấy bao nhiêu viên để có thể thắng dù bạn chơi thế nào?`, rem, `Sau lượt đầu, em muốn số sỏi còn lại chia hết cho ${k + 1}. Vì ${total} = ${mult} × ${k + 1} + ${rem}, em lấy ${rem} viên, còn ${total - rem} viên.\nTừ đó, mỗi lần bạn lấy x viên, em lấy ${k + 1} − x viên. Chẳng hạn, bạn lấy 1 thì em lấy ${k}, bạn lấy ${k} thì em lấy 1. Hai lượt luôn lấy hết ${k + 1} viên và em là người lấy sau. Như vậy em sẽ lấy được viên cuối cùng.`);
  },
  (rng, id) => {
    // 3-step reverse with fraction + add + double
    const end = rng.int(10, 22) * 2;
    const step2 = end / 2;
    const add = rng.int(3, 8);
    const step1 = step2 + add;
    // Ensure step1 divisible by 2 so it's 2/3 of initial
    const adjEnd = step1 % 2 === 0 ? end : end + 2;
    const s2 = adjEnd / 2, s1 = s2 + add, init = (s1 / 2) * 3;
    return qItem(id, 4, 'breakthrough', `Cô Lan bán 1/3 số táo trong cửa hàng, sau đó bán thêm ${add} quả. Cô nhập thêm đúng bằng số táo còn trong cửa hàng. Sau khi nhập, cô có ${adjEnd} quả táo. Trước khi bán, cô có bao nhiêu quả?`, init, `Vì cô nhập thêm đúng bằng số táo còn lại nên số táo tăng gấp đôi. Trước khi nhập, cô có ${adjEnd} : 2 = ${s2} quả. Trước khi bán thêm ${add} quả, cô còn ${s2} + ${add} = ${s1} quả. Số này ứng với 2/3 số táo ban đầu. Cả 3 phần có ${s1} : 2 × 3 = ${init} quả.`);
  },
  (rng, id) => {
    // 3-digit numbers divisible by 3 and 5 (ends in 0 or 5)
    // From {0, 1, 2, 3, 5}: sum of 3 digits div by 3 and ends in 0 or 5
    // Subsets of size 3 with sum div by 3: {0,1,2}(3), {0,1,5}(6), {0,3,5}?8, {1,2,3}(6), {1,3,5}(9), {2,3,5}?10
    // {0,1,2} ends in 0: 2 numbers (120, 210)
    // {0,1,5} ends in 0: 2 (150,510); ends in 5: 1 (105) -> 3
    // {1,2,3} no 0 or 5 -> 0
    // {1,3,5} ends in 5: 2 (135, 315)
    // Total = 2 + 3 + 2 = 7
    return qItem(id, 4, 'breakthrough', `Dùng các chữ số 0, 1, 2, 3, 5 để viết số có ba chữ số khác nhau. Có bao nhiêu số vừa chia hết cho 3 vừa chia hết cho 5?`, 7, `Số chia hết cho 5 phải tận cùng bằng 0 hoặc 5. Muốn chia hết cho 3 thì tổng ba chữ số phải chia hết cho 3.\nNếu tận cùng bằng 0, hai chữ số còn lại có thể là 1 và 2 hoặc 1 và 5. Ta viết được 120, 210, 150, 510.\nNếu tận cùng bằng 5, hai chữ số còn lại có thể là 0 và 1 hoặc 1 và 3. Hàng trăm phải khác 0 nên ta viết được 105, 135, 315.\nCó tất cả 4 + 3 = 7 số.`);
  },
  (rng, id) => {
    // Sum of consecutive odd numbers = n^2
    const n = rng.int(12, 25);
    return qItem(id, 4, 'breakthrough', `Tính tổng tất cả các số lẻ từ 1 đến ${2 * n - 1}: S = 1 + 3 + 5 + … + ${2 * n - 1}`, n * n, `Các số lẻ cách nhau 2 đơn vị nên có (${2*n-1} − 1) : 2 + 1 = ${n} số. Ở hàng dưới, em viết các số lẻ từ ${2*n-1} về 1, thẳng cột với hàng trên. Mỗi cột có tổng bằng 1 + ${2*n-1} = ${2*n}. Hai hàng có ${n} cột, nên tổng một hàng là ${n} × ${2*n} : 2 = ${n*n}.`);
  },
  (rng, id) => {
    // Rectangle cut into 3 equal squares -> perimeter
    const s = rng.int(4, 12);
    const p = 8 * s;
    return qItem(id, 4, 'breakthrough', `Một hình chữ nhật gồm 3 hình vuông bằng nhau ghép sát thành một hàng. Chu vi hình chữ nhật là ${p} cm. Diện tích hình chữ nhật là bao nhiêu xăng-ti-mét vuông?`, 3 * s * s, `Chiều dài bằng 3 cạnh hình vuông, chiều rộng bằng 1 cạnh hình vuông. Đi quanh mép ngoài hết (3 + 1) × 2 = 8 cạnh nhỏ. Mỗi cạnh nhỏ dài ${p} : 8 = ${s} cm. Ba hình vuông có tổng diện tích 3 × ${s} × ${s} = ${3 * s * s} cm².`, 'Diện tích (cm²)', 'Đếm số cạnh hình vuông nhỏ tạo nên chu vi hình chữ nhật.', svgRect3Squares(p), `Hình chữ nhật chu vi ${p} cm gồm 3 hình vuông bằng nhau`);
  },
  (rng, id) => {
    // 4-friend transfer backward keeping total invariant
    const end = rng.int(5, 12) * 2;
    const x1 = rng.int(2, 6), x2 = rng.int(2, 6), x3 = rng.int(2, 6);
    // A gives x1 to B, B gives x2 to C, C gives x3 to A -> all equal end
    // Initial: A - x1 + x3 = end -> A = end + x1 - x3
    const a0 = end + x1 - x3;
    return qItem(id, 4, 'breakthrough', `Ba bạn An, Bình, Chi có tổng cộng ${3 * end} nhãn vở. An cho Bình ${x1} nhãn, Bình cho Chi ${x2} nhãn, rồi Chi cho An ${x3} nhãn thì cả ba bạn có số nhãn bằng nhau. Hỏi lúc đầu An có bao nhiêu nhãn vở?`, a0, `Tổng số nhãn không đổi. Cuối cùng mỗi bạn có ${3 * end} : 3 = ${end} nhãn. Chỉ nhìn những lần số nhãn của An thay đổi. An nhận ${x3} nhãn từ Chi sau khi đã cho Bình ${x1} nhãn. Lúc đầu An có ${end} − ${x3} + ${x1} = ${a0} nhãn.`);
  },
  (rng, id) => {
    const position = rng.int(30, 100);
    const pos = ((position - 1) % 5) + 1;
    const groups = Math.floor(position / 5);
    const rest = position % 5;
    return qItem(id, 4, 'breakthrough', `Mỗi hạt trên dây được ghi một số. Năm hạt đầu lần lượt ghi 1, 2, 3, 4, 5. Năm hạt tiếp theo cũng ghi 1, 2, 3, 4, 5 theo đúng thứ tự đó. Cứ tiếp tục như vậy, hạt thứ ${position} ghi số mấy?`, pos, `Mỗi nhóm có 5 hạt. Ta có ${position} = ${groups} × 5 + ${rest}. ${rest ? `Sau ${groups} nhóm đủ, ta đếm thêm ${rest} hạt trong nhóm kế tiếp. Hạt đó ghi số ${pos}.` : `Đếm vừa hết ${groups} nhóm. Hạt cuối mỗi nhóm ghi số 5 nên hạt thứ ${position} ghi số 5.`}`);
  },
  (rng, id) => {
    // Number of squares in an n x n grid
    const n = rng.pick([3, 4, 5]);
    const ans = (n * (n + 1) * (2 * n + 1)) / 6;
    return qItem(id, 4, 'breakthrough', `Trên lưới ô vuông kích thước ${n} × ${n}, có bao nhiêu hình vuông có cạnh nằm trên các đường kẻ của lưới? Tính cả các cỡ từ 1×1 đến ${n}×${n}.`, ans, `Đếm theo vị trí góc trên bên trái của mỗi hình. Với hình 1×1 có ${n} hàng và ${n} cột để chọn. Mỗi lần tăng cạnh thêm 1 ô, số hàng và số cột có thể chọn đều giảm 1. Cộng các cỡ hình được ${Array.from({length:n}, (_,i) => `${n-i} × ${n-i}`).join(' + ')} = ${ans} hình vuông.`, 'Số hình vuông', 'Đếm riêng từng cỡ 1×1, 2×2, ... rồi cộng lại.', svgGridSquares(n), `Lưới ô vuông ${n}×${n}`);
  },
  (rng, id) => {
    // Two-tier scoring with penalty
    const total = 20, right = rng.int(12, 18), wrong = total - right;
    const score = right * 5 - wrong * 2;
    return qItem(id, 4, 'breakthrough', `An làm đủ 20 câu trong một bài thi. Mỗi câu đúng được cộng 5 điểm, mỗi câu sai bị trừ 2 điểm. An đạt ${score} điểm. An làm đúng bao nhiêu câu?`, right, `Nếu đúng cả 20 câu, An được 20 × 5 = 100 điểm. An được ít hơn mức đó 100 − ${score} = ${100 - score} điểm. Mỗi câu sai vừa mất 5 điểm đáng lẽ được cộng, vừa bị trừ 2 điểm, nên hụt 7 điểm. An làm sai ${100 - score} : 7 = ${wrong} câu và làm đúng 20 − ${wrong} = ${right} câu.`);
  },
  (rng, id) => {
    // Plant trees on closed perimeter
    const l = rng.int(10, 20) * 2, w = rng.int(6, 12) * 2, step = 2;
    const trees = (2 * (l + w)) / step;
    return qItem(id, 4, 'breakthrough', `Xung quanh một hồ hình chữ nhật dài ${l} m, rộng ${w} m, người ta trồng cây cách đều nhau ${step} m (mỗi góc đều có 1 cây). Hỏi cần tất cả bao nhiêu cây?`, trees, `Một vòng quanh hồ dài (${l} + ${w}) × 2 = ${2 * (l + w)} m. Có ${2 * (l + w)} : ${step} = ${trees} khoảng giữa hai cây liên tiếp. Đi hết vòng, em trở về cây đầu tiên nên không đếm cây đó thêm lần nữa. Số cây bằng số khoảng, tức ${trees} cây.`, 'Số cây', 'Đường bao khép kín: Số cây = Chu vi : khoảng cách.', svgRect(l, w, 'm', `Trồng cây cách đều ${step} m quanh hồ`), `Hồ chữ nhật dài ${l} m rộng ${w} m`);
  },
  (rng, id) => {
    // Sum of 2-digit numbers with fixed digit sum
    const a = rng.int(3, 6), b = rng.int(7, 9);
    return qItem(id, 4, 'breakthrough', `Một số tự nhiên có hai chữ số. Tổng hai chữ số bằng ${a + b}. Đổi chỗ hai chữ số thì được số mới lớn hơn số cũ ${(b - a) * 9} đơn vị. Tìm số ban đầu.`, a * 10 + b, `Số mới lớn hơn nên chữ số hàng đơn vị cũ lớn hơn chữ số hàng chục. Khi đổi chỗ, cứ tăng một chục thì lại bớt một đơn vị. Vì thế số mới tăng 10 − 1 = 9 đơn vị cho mỗi đơn vị chênh lệch giữa hai chữ số. Hiệu hai chữ số là ${(b - a) * 9} : 9 = ${b - a}. Chữ số hàng chục là (${a + b} − ${b - a}) : 2 = ${a}. Chữ số hàng đơn vị là ${a} + ${b - a} = ${b}. Vậy số cần tìm là ${a * 10 + b}. Thử lại, ${b * 10 + a} − ${a * 10 + b} = ${(b - a) * 9}.`);
  }
];

const G5_BRK = [
  (rng, id) => {
    // Second meeting on AB: total distance = 3*AB!
    const d1 = rng.int(25, 55), d2 = rng.int(15, 45);
    // Meeting 1 at d1 from A, Meeting 2 at d2 from B -> AB = 3*d1 - d2 (ensure > d1 and > d2)
    const dist1 = rng.int(30, 55), dist2 = rng.int(15, dist1 - 5);
    const AB = 3 * dist1 - dist2;
    return qItem(id, 5, 'breakthrough', `Hai xe xuất phát cùng lúc từ A và B, đi về phía nhau. Mỗi xe luôn giữ nguyên tốc độ. Lần gặp nhau thứ nhất cách A ${dist1} km. Sau đó hai xe tiếp tục đi đến đầu bên kia rồi quay ngay lại và gặp nhau lần thứ hai cách B ${dist2} km. Tính quãng đường AB (km).`, AB, `Gọi xe xuất phát từ A là xe thứ nhất. Tới lần gặp đầu, hai xe đi tổng cộng đúng một đoạn AB. Đến lần gặp thứ hai, mỗi xe đã đi hết một đoạn AB rồi quay lại. Hai đoạn đường quay lại cộng lại vừa bằng AB. Như vậy tổng quãng đường hai xe đi gấp 3 lần so với lần đầu. Vì vận tốc mỗi xe không đổi, thời gian tính từ lúc xuất phát cũng gấp 3 lần. Xe thứ nhất đi được 3 × ${dist1} = ${3*dist1} km, gồm AB và ${dist2} km quay lại từ B. Vậy AB dài ${3*dist1} − ${dist2} = ${AB} km.`, 'Quãng đường AB (km)');
  },
  (rng, id) => {
    // Triangle area ratio: M on AB (AM = 1/3 AB), N on AC (AN = 1/2 AC) -> S(AMN) = 1/6 S(ABC)
    const k1 = rng.pick([2, 3, 4]), k2 = rng.pick([2, 3]);
    const unit = rng.int(4, 15);
    const S_ABC = k1 * k2 * unit;
    return qItem(id, 5, 'breakthrough', `Cho tam giác ABC có diện tích ${S_ABC} cm². Trên cạnh AB lấy điểm M sao cho AM = 1/${k1} AB; trên cạnh AC lấy điểm N sao cho AN = 1/${k2} AC. Tính diện tích tứ giác BMNC (cm²).`, S_ABC - unit, `Nối M với C. Tam giác AMC và ABC có cùng chiều cao từ C. Đáy AM bằng 1/${k1} đáy AB, nên diện tích AMC là ${S_ABC} : ${k1} = ${unit*k2} cm². Tam giác AMN và AMC lại có cùng chiều cao từ M. Đáy AN bằng 1/${k2} đáy AC, nên diện tích AMN là ${unit*k2} : ${k2} = ${unit} cm². Bỏ tam giác AMN khỏi ABC, phần BMNC còn ${S_ABC} − ${unit} = ${S_ABC - unit} cm².`, 'Diện tích (cm²)', 'Tính tỉ số diện tích tam giác AMN so với tam giác ABC trước.', svgTriangleBMNC(k1, k2), `Tam giác ABC với điểm M trên AB, N trên AC và phần tứ giác BMNC`);
  },
  (rng, id) => {
    // Pigeonhole worst case with 4 colours
    const need = rng.int(3, 5);
    const ans = 4 * (need - 1) + 1;
    return qItem(id, 5, 'breakthrough', `Túi có 10 viên bi đỏ, 10 viên bi xanh, 10 viên bi vàng và 10 viên bi trắng. Em lấy từng viên mà không nhìn và không bỏ lại vào túi. Chỉ cần một màu đạt yêu cầu, màu nào cũng được.\nCần lấy ít nhất mấy viên để chắc chắn có ${need} viên cùng màu, dù em lấy được màu nào trước?`, ans, `Em có thể lấy mỗi màu ${need - 1} viên. Bốn màu có 4 × ${need - 1} = ${ans - 1} viên mà vẫn chưa màu nào đủ ${need} viên.\nMuốn chưa đủ ${need} viên cùng màu, em chỉ có thể lấy nhiều nhất ${need - 1} viên mỗi màu. Khi đã lấy như trên, viên tiếp theo phải thuộc một trong bốn màu, nên màu đó đủ ${need} viên.\nCần lấy ít nhất ${ans - 1} + 1 = ${ans} viên.`);
  },
  (rng, id) => {
    // Work with one person leaving early
    const tA = rng.pick([6, 8, 10, 12]), tB = tA * 2;
    // Both work together for k hours, then B finishes alone? Better: A works 2 hours, then both finish -> clean integer
    const a = rng.pick([6, 9, 12]), b = a * 2; // 1/a + 1/b = 3/b -> together takes b/3 hours
    // A works 1/3 of job alone (a/3 hours), remaining 2/3 done together -> (2/3)*(2a/3)? Keep clean:
    // Both work 2 hours -> done 2*(3/b) = 6/b. Remaining (b-6)/b done by B alone in b-6 hours!
    const remB = b - 6;
    return qItem(id, 5, 'breakthrough', `Hai người cùng làm một công việc. Nếu làm riêng, người thứ nhất cần ${a} giờ, người thứ hai cần ${b} giờ. Mỗi người làm đều với năng suất không đổi. Hai người làm chung 2 giờ rồi người thứ nhất nghỉ. Người thứ hai cần làm thêm bao nhiêu giờ để xong việc?`, remB, `Chia công việc thành ${b} phần bằng nhau. Người thứ hai làm được 1 phần mỗi giờ. Người thứ nhất làm được ${b} : ${a} = 2 phần mỗi giờ. Trong 2 giờ, cả hai làm được (2 + 1) × 2 = 6 phần. Còn ${b} − 6 = ${remB} phần nên người thứ hai cần làm thêm ${remB} giờ.`, 'Số giờ thêm');
  },
  (rng, id) => {
    // Invariant: adding same amount to both numbers preserves difference
    const d = rng.int(12, 36);
    // Ratio changes from 1:3 (diff 2 parts) to 2:3 (diff 1 part) -> ensure d even
    const diff = d % 2 === 0 ? d : d + 1;
    const a0 = diff / 2, b0 = (3 * diff) / 2;
    // After adding x: ratio becomes 2:3 -> a0 + x = 2*diff -> x = 1.5*diff -> ensure diff div by 4
    const df = Math.ceil(diff / 4) * 4;
    const small0 = df / 2, big0 = (3 * df) / 2, add = (3 * df) / 2;
    return qItem(id, 5, 'breakthrough', `Số bé bằng 1/3 số lớn. Cộng thêm ${add} vào cả hai số thì số bé mới bằng 2/3 số lớn mới. Tìm số bé lúc đầu.`, small0, `Cộng cùng một số vào hai số thì hiệu không đổi. Lúc đầu, số bé là 1 phần và số lớn là 3 phần, nên hiệu bằng 2 phần. Sau khi cộng, tỉ số mới là 2 : 3. Lúc này hiệu ứng với 3 − 2 = 1 phần mới. Vậy mỗi phần mới bằng 2 phần cũ. Số bé mới gồm 2 × 2 = 4 phần cũ. Số bé tăng từ 1 phần lên 4 phần, tức tăng 3 phần cũ. Vậy số bé lúc đầu là ${add} : 3 = ${small0}.`);
  },
  (rng, id) => {
    // 3-step reverse with 25% and 50%
    const left = rng.int(5, 14), add2 = rng.int(2, 7), add1 = rng.int(3, 9);
    const after1 = (left + add2) * 2;
    // Ensure (after1 + add1) divisible by 3
    const fixAdd1 = add1 + ((3 - ((after1 + add1) % 3)) % 3);
    const init = ((after1 + fixAdd1) / 3) * 4;
    return qItem(id, 5, 'breakthrough', `Lần đầu, người ta rút 25% lượng nước trong bể rồi rút thêm ${fixAdd1} lít. Lần thứ hai, người ta rút một nửa lượng nước còn lại rồi rút thêm ${add2} lít. Sau hai lần, bể còn ${left} lít. Lúc đầu bể có bao nhiêu lít nước?`, init, `Cộng lại ${add2} lít rút thêm ở lần thứ hai, được ${left} + ${add2} = ${left+add2} lít. Số đó là nửa lượng nước trước lần thứ hai, nên khi ấy bể có ${left+add2} × 2 = ${after1} lít. Cộng lại ${fixAdd1} lít rút thêm ở lần đầu, được ${after1} + ${fixAdd1} = ${after1+fixAdd1} lít. Số này ứng với 100% − 25% = 75%, tức 3/4 lượng nước ban đầu. Vậy lúc đầu có ${after1+fixAdd1} : 3 × 4 = ${init} lít.`, 'Số lít');
  },
  (rng, id) => {
    // Game invariant: 2 players take 1..4 coins
    const total = rng.int(5, 10) * 5 + rng.int(1, 4);
    const rem = total % 5;
    return qItem(id, 5, 'breakthrough', `Em và bạn thay phiên nhau lấy đồng xu từ một đống có ${total} đồng. Mỗi lượt phải lấy từ 1 đến 4 đồng. Ai lấy được đồng cuối cùng thì thắng. Em đi trước. Lượt đầu em cần lấy mấy đồng để có thể thắng dù bạn chơi thế nào?`, rem, `Nếu còn 5 đồng khi tới lượt bạn, em sẽ lấy được đồng cuối. Bạn lấy 1, 2, 3 hoặc 4 đồng thì em lấy tương ứng 4, 3, 2 hoặc 1 đồng. Hai lượt cộng lại vừa đủ 5 đồng. Muốn để lại số xu chia hết cho 5, ta viết ${total} = ${Math.floor(total/5)} × 5 + ${rem}. Lượt đầu em lấy ${rem} đồng, để lại ${total-rem} đồng. Sau đó em luôn lấy sao cho lượt của bạn và của em cộng lại bằng 5. Em sẽ lấy hết nhóm cuối cùng.`);
  },
  (rng, id) => {
    // Count trailing zeros of n!
    const n = rng.pick([20, 25, 30, 35, 40, 50]);
    const zeros = Math.floor(n / 5) + Math.floor(n / 25);
    return qItem(id, 5, 'breakthrough', `Tích của tất cả các số tự nhiên liên tiếp từ 1 đến ${n} (tức 1 × 2 × 3 × … × ${n}) tận cùng bằng bao nhiêu chữ số 0?`, zeros, `Mỗi cặp thừa số (2 × 5) tạo ra 1 chữ số 0 tận cùng (số thừa số 2 luôn dư nên chỉ cần đếm số thừa số 5) ⇒ Từ 1 đến ${n} có ${Math.floor(n / 5)} bội của 5 (góp 1 thừa số 5) và ${Math.floor(n / 25)} bội của 25 (góp thêm 1 thừa số 5 nữa) ⇒ Tổng cộng ${Math.floor(n / 5)} + ${Math.floor(n / 25)} = ${zeros} chữ số 0.`);
  },
  (rng, id) => {
    // River boat upstream/downstream
    const vBoat = rng.int(18, 28), vWater = rng.int(2, 5);
    const vDown = vBoat + vWater, vUp = vBoat - vWater;
    const tDown = rng.int(2, 4), dist = vDown * tDown;
    // Ask for upstream time? Keep integer: pick dist = lcm(vDown, vUp)? Better: give tDown and tUp, find vWater!
    const pairs = [[24, 16, 48, 2, 3, 4], [30, 20, 60, 2, 3, 5], [20, 12, 60, 3, 5, 4], [28, 20, 140, 5, 7, 4]];
    const [vd, vu, s, td, tu, vw] = rng.pick(pairs);
    return qItem(id, 5, 'breakthrough', `Một ca nô đi xuôi dòng một đoạn sông dài ${s} km hết ${td} giờ. Khi đi ngược dòng trên chính đoạn sông đó, ca nô mất ${tu} giờ. Ca nô chạy đều, vận tốc của ca nô so với nước và vận tốc dòng nước đều không đổi. Dòng nước chảy với vận tốc bao nhiêu ki-lô-mét mỗi giờ?`, vw, `Xuôi dòng, ca nô đi được ${s} : ${td} = ${vd} km mỗi giờ. Ngược dòng, ca nô đi được ${s} : ${tu} = ${vu} km mỗi giờ. Xuôi dòng thì cộng vận tốc dòng nước, còn ngược dòng thì trừ đi vận tốc ấy. Vì vậy hiệu hai vận tốc bằng hai lần vận tốc dòng nước. Dòng nước chảy với vận tốc (${vd} − ${vu}) : 2 = ${vw} km/h.`, 'Vận tốc nước (km/h)');
  },
  (rng, id) => {
    // Sum of unit fractions 1/2 + 1/6 + 1/12 + ... + 1/(n*(n+1))
    const n = rng.int(8, 19);
    return qItem(id, 5, 'breakthrough', `Tính tổng 1/2 + 1/6 + 1/12 + 1/20 + … + 1/${n*(n+1)}. Các mẫu số là tích của hai số liên tiếp, từ 1 × 2, 2 × 3, 3 × 4 đến ${n} × ${n+1}. Viết kết quả dưới dạng phân số tối giản.`, fracStr(n, n + 1), `Ta có 1 − 1/2 = 1/2 và 1/2 − 1/3 = 1/6. Tiếp tục như vậy, vì hai số liên tiếp hơn kém nhau 1, mỗi phân số có thể viết thành hiệu hai phân số. Số hạng cuối bằng 1/${n} − 1/${n+1}. Khi cộng các hiệu, mỗi phân số từ 1/2 đến 1/${n} xuất hiện một lần với dấu trừ và một lần với dấu cộng. Chỉ còn 1 − 1/${n+1} = ${fracStr(n,n+1)}.`);
  },
  (rng, id) => {
    // 3-digit palindrome / digit sum divisible by 9
    const k = rng.int(2, 5);
    // Count 3-digit numbers with sum of digits = 3? Better: count triangles in a divided triangle with n rays from top vertex
    const rays = rng.int(3, 7);
    const segs = rays + 1;
    const tris = (segs * (segs + 1)) / 2;
    return qItem(id, 5, 'breakthrough', `Từ đỉnh trên của một tam giác, em kẻ ${rays} đoạn thẳng đến ${rays} điểm khác nhau ở giữa hai đầu mút của cạnh đáy. Hình vẽ có tất cả bao nhiêu tam giác? Tính cả những tam giác ghép từ nhiều tam giác nhỏ.`, tris, `Trên đáy có ${rays} điểm mới và hai đầu mút, tổng cộng ${rays+2} điểm. Mỗi lần chọn hai điểm khác nhau trên đáy, nối với đỉnh trên, em được đúng một tam giác. Có ${rays+2} cách chọn điểm đầu, còn ${rays+1} cách chọn điểm thứ hai. Đổi thứ tự hai điểm vẫn được cùng một tam giác, nên có ${rays+2} × ${rays+1} : 2 = ${tris} tam giác.`, 'Số hình tam giác', 'Mỗi đoạn nhỏ hoặc đoạn ghép trên cạnh đáy tạo thành đúng 1 tam giác.', svgTriangleRays(rays), `Tam giác có ${rays} đoạn kẻ từ đỉnh xuống đáy`);
  },
  (rng, id) => {
    // Clock / overlapping chimes with 3 bells
    const a = rng.pick([4, 6]), b = rng.pick([6, 8, 9]), c = rng.pick([10, 12]);
    const L = lcm(lcm(a, b), c);
    return qItem(id, 5, 'breakthrough', `Ba chuông cùng reo lúc 7 giờ sáng. Chuông 1 reo mỗi ${a} phút, chuông 2 mỗi ${b} phút, chuông 3 mỗi ${c} phút. Hỏi sau ít nhất bao nhiêu phút cả ba chuông lại cùng reo lần tiếp theo?`, L, `Số phút chờ phải chia hết cho cả ${a}, ${b} và ${c}. Thử các mốc chuông 3 reo lại bằng cách cộng thêm ${c} phút mỗi lần. Mốc đầu tiên cũng chia hết cho ${a} và ${b} là ${L} phút. Khi đó ba chuông đã reo thêm lần lượt ${L} : ${a} = ${L/a} lần, ${L} : ${b} = ${L/b} lần và ${L} : ${c} = ${L/c} lần.`, 'Số phút');
  },
  // --- 8 NEW SPECIALIZED-EXAM ARCHETYPES FOR G5_BRK (total 20) ---
  (rng, id) => {
    // 1. Rectangle ABCD with E on AB (AE = 1/k AB), DB intersects EC at G -> area of AEGD (NTT 2023 Q10b style)
    const k = rng.pick([3, 4]); // 2k-1 = 5 or 7
    const unit = rng.int(2, 6);
    const S = 2 * k * (2 * k - 1) * unit; // guarantees clean integer S(AED) and S(EGD)!
    const sAED = S / (2 * k);
    const sECD = S / 2;
    const sEGD = (sECD * (k - 1)) / (2 * k - 1);
    const sAEGD = sAED + sEGD;
    return qItem(id, 5, 'breakthrough', `Cho hình chữ nhật ABCD có diện tích ${S} cm². Trên cạnh AB lấy điểm E sao cho AE = 1/${k} AB. Đường chéo DB cắt đoạn EC tại G. Tính diện tích tứ giác AEGD (cm²).`, sAEGD, `Nối E với D để chia tứ giác AEGD thành hai tam giác AED và EGD. Tam giác AED có đáy AE bằng 1/${k} cạnh AB và có chiều cao AD. Diện tích AED bằng ${S} : ${k} : 2 = ${sAED} cm². Hai cạnh AB và CD song song. Hai tam giác EBD và CBD có chung số đo chiều cao khi chọn đáy EB và CD. Tỉ số diện tích bằng EB : CD = ${k-1} : ${k}. Nếu chọn BD làm đáy chung thì tỉ số này cũng là tỉ số hai chiều cao từ E và C. Hai tam giác EGD và CGD có chung đáy GD nằm trên BD nên diện tích cũng theo tỉ số ${k-1} : ${k}. Hai phần đó ghép thành tam giác ECD có diện tích ${S} : 2 = ${sECD} cm². Vậy EGD có diện tích ${sECD} : ${2*k-1} × ${k-1} = ${sEGD} cm². Cộng hai tam giác được ${sAED} + ${sEGD} = ${sAEGD} cm².`, 'Diện tích AEGD (cm²)', 'Tính S(AED) trước, rồi dùng tỉ số diện tích S(EGD)/S(CGD) = EB/CD.', svgRectDiagAEGD(k), `Hình chữ nhật ABCD với AE = 1/${k} AB và giao điểm G của DB, EC`);
  },
  (rng, id) => {
    // 2. Trapezoid ABCD (CD = k * AB), N midpoint of AD -> find S(DNC) or S(ABN) (NTT 2024 Q12 style)
    const k = rng.pick([2, 3, 4]);
    const unit = rng.int(4, 15);
    // S(ABD) = unit * 2, S(BCD) = k * unit * 2 -> total S = 2*(k+1)*unit
    const sABD = 2 * unit, sBCD = 2 * k * unit, sTotal = sABD + sBCD;
    // N is midpoint of AD -> S(AND) = 1/2 S(ACD)? Wait: S(ACD) = S(BCD) = 2*k*unit, so S(NDC) = 1/2 S(ACD) = k*unit!
    // Even better: AC intersects BN at P -> S(ABN) = 1/2 S(ABD) = unit; S(BCN) = S(ABCD) - S(ABN) - S(NDC) = (2k+2 - 1 - k)*unit = (k+1)*unit!
    // Wait: let's ask for S(NDC) or S(BNC): S(BNC) = 1/2 S(ABCD) ALWAYS for trapezoid! Let's verify: S(ABN)=1/2 S(ABD), S(NDC)=1/2 S(ACD), and S(ABD)+S(ACD) = S(ABCD) (wait: S(ABD)+S(BCD)=S(ABCD) and S(ACD)=S(BCD) because same base CD & same height!). YES!!
    // Even sharper: ask for S(DNP) where P = AC ∩ BN? No, let's check NTT 2024 Q12b exact structure:
    // N midpoint of AD, M midpoint of BC? No: S(AND) with P = AN? Wait: in NTT 2024, M on BC (BM=MC), N midpoint AD? No, N on AB or AD:
    // Let's use the exact verified NTT 2024 triangle ratio inside trapezoid: CD = k * AB, N midpoint of AD, BD intersects CN at P ->
    // S(ADN) = 0, wait: S(CDN) = k*unit, S(BDN) = 1/2 S(ABD) = unit -> ratios on CN: P = BD ∩ CN ->
    // S(BND)/S(CND) = (1/2 S(ABD)) / (1/2 S(ACD)) = AB/CD = 1/k! Wait: let's check with coordinates!
    // A(0,h), B(1,h), C(k,0), D(0,0), N(0, h/2).
    // Line BD: from (1,h) to (0,0) -> y = h*x.
    // Line CN: from (k,0) to (0,h/2) -> x/k + 2y/h = 1.
    // Intersect P: x/k + 2x = 1 -> x = k/(2k+1), y = h*k/(2k+1).
    // Area(DNP) = 1/2 * DN * x_P = 1/2 * (h/2) * k/(2k+1) = k*h / (4*(2k+1)).
    // Area(ABCD) = (k+1)*h/2 -> S(DNP) / S(ABCD) = k / (2*(k+1)*(2k+1))!
    // Pick unit so S(ABCD) = 2*(k+1)*(2k+1)*u -> S(DNP) = k*u!
    const u = rng.int(2, 6);
    const sTrap = 2 * (k + 1) * (2 * k + 1) * u;
    const sACD = (sTrap * k) / (k + 1);
    const sCND = sACD / 2;
    const sDNP = k * u;
    // Also verify: S(BND) = S(ABD)/2 = sTrap / (2*(k+1)) = (2k+1)*u; S(CND) = k*(2k+1)*u;
    // Wait: S(BND)/S(CND) = 1/k? NO! Wait: S(BNC) vs S(BND) share BN; S(BCD) = k * S(ABD) = 2*k*(2k+1)*u;
    // Ratio NP/PC = S(BND)/S(BCD) = ((2k+1)*u) / (2*k*(2k+1)*u) = 1/(2k)!!
    // YES! NP/PC = 1/(2k) ⇒ NP/NC = 1/(2k+1) ⇒ S(DNP) = 1/(2k+1) × S(DNC) = k*u!
    return qItem(id, 5, 'breakthrough', `Cho hình thang ABCD có đáy lớn CD gấp ${k} lần đáy bé AB và diện tích bằng ${sTrap} cm². Gọi N là trung điểm cạnh bên AD. Đoạn CN cắt đường chéo BD tại điểm P. Tính diện tích tam giác DNP (cm²).`, sDNP, `Hai tam giác ABD và BCD có chung chiều cao của hình thang khi lấy đáy AB và CD. Diện tích của chúng theo tỉ số 1 : ${k}. Tam giác ABD có diện tích ${sTrap} : ${k+1} = ${sTrap/(k+1)} cm². Hai tam giác BCD và ACD có cùng đáy CD và cùng chiều cao nên mỗi tam giác có diện tích ${sACD} cm². Vì N là trung điểm AD, tam giác BND bằng nửa ABD về diện tích, tức ${(2*k+1)*u} cm². Tương tự, DNC có diện tích ${sACD} : 2 = ${sCND} cm². Lấy BD làm đáy chung của BND và BCD. Tỉ số chiều cao từ N và C bằng tỉ số diện tích ${(2*k+1)*u} : ${sACD} = 1 : ${2*k}. Chuyển đáy chung sang DP nằm trên BD, hai tam giác DNP và DCP vẫn có hai chiều cao ấy. Vậy diện tích DNP là 1 phần trong ${2*k+1} phần của DNC, bằng ${sCND} : ${2*k+1} = ${sDNP} cm².`, 'Diện tích DNP (cm²)', 'Tìm tỉ số S(BND)/S(BCD) để suy ra tỉ số đoạn NP/PC.', svgTrapezoidRatio(k), `Hình thang ABCD có CD = ${k}×AB và trung điểm N trên AD`);
  },
  (rng, id) => {
    // 3. Breakdown & speed-up arriving on time -> distance at intermediate time (UMS 2024 style)
    // Planned speed v1, new speed v2, breakdown tStop (hours), distance after repair x2 = tStop / (1/v1 - 1/v2)
    const cases = [
      // [v1, v2, stopMin, d1, d2, t1h, checkAfterH, distAtCheck]
      [35, 50, 36, 35, 70, 1, 2, 55],    // start 8h, 8->9 (35km), 9->9:36 stop, 9:36->10 (0.4h*50=20) -> 55km at 10h
      [40, 60, 30, 40, 60, 1, 2, 70],    // start 8h, 8->9 (40km), 9->9:30 stop, 9:30->10 (0.5h*60=30) -> 70km at 10h
      [30, 45, 40, 30, 60, 1, 2, 45],    // start 8h, 8->9 (30km), 9->9:40 stop, 9:40->10 (1/3h*45=15) -> 45km at 10h
      [45, 60, 30, 45, 90, 1, 2, 75]     // start 8h, 8->9 (45km), 9->9:30 stop, 9:30->10 (0.5h*60=30) -> 75km at 10h
    ];
    const [v1, v2, stopMin, d1, d2, t1h, checkAfterH, distAtCheck] = rng.pick(cases);
    const totalD = d1 + d2;
    const t2Min = Math.round((d2 / v2) * 60);
    return qItem(id, 5, 'breakthrough', `Lúc 8 giờ, một ô tô xuất phát và dự định chạy đều với vận tốc ${v1} km/h trên cả quãng đường ${totalD} km. Sau khi chạy một đoạn với vận tốc đó, xe dừng sửa ${stopMin} phút. Xe chạy nốt quãng đường còn lại với vận tốc ${v2} km/h và đến nơi đúng giờ dự định. Đến 10 giờ, xe đã đi được bao nhiêu ki-lô-mét?`, distAtCheck, `Trong ${stopMin} phút dừng sửa, nếu vẫn chạy ${v1} km/h như dự định thì xe đi được ${v1} × ${stopMin} : 60 = ${v1*stopMin/60} km. Đây là quãng đường xe phải bù. Mỗi giờ xe đi nhanh hơn dự định ${v2} − ${v1} = ${v2-v1} km. Để bù đủ, xe chạy nhanh trong ${v1*stopMin/60} × 60 : ${v2-v1} = ${t2Min} phút, đi được ${v2} × ${t2Min} : 60 = ${d2} km. Trước khi dừng, xe đã đi ${totalD} − ${d2} = ${d1} km trong ${d1} : ${v1} = ${t1h} giờ, tức đến 9 giờ. Từ lúc sửa xong đến 10 giờ còn 60 − ${stopMin} = ${60-stopMin} phút. Xe đi thêm ${v2} × ${60-stopMin} : 60 = ${distAtCheck-d1} km. Đến 10 giờ xe đã đi ${d1} + ${distAtCheck-d1} = ${distAtCheck} km.`, 'Quãng đường lúc 10h (km)');
  },
  (rng, id) => {
    // 4. Catch-up & simultaneous return to A (Tran Dai Nghia 2022 B4b style)
    const cases = [
      // [v1, v2, headMin, ac, cd] -> tCatch = v1*(headMin/60)/(v2-v1), ac = v2*tCatch, tRet = ac/v1, cd = (v2*tRet - ac)/2
      [36, 54, 15, 27, 6.75],
      [30, 45, 20, 30, 7.5],
      [40, 60, 15, 30, 7.5],
      [32, 48, 30, 48, 12],
      [40, 60, 30, 60, 15]
    ];
    const [v1, v2, headMin, ac, cd] = rng.pick(cases);
    const catchMinutes = v1 * headMin / (v2 - v1);
    const backMinutes = 60 * ac / v1;
    const carDistance = v2 * backMinutes / 60;
    const vi = n => String(n).replace('.', ',');
    return qItem(id, 5, 'breakthrough', `Một xe máy đi từ A với vận tốc ${v1} km/h. Sau ${headMin} phút, một ô tô xuất phát từ A, đi cùng đường với vận tốc ${v2} km/h. Ô tô đuổi kịp xe máy ở C. Xe máy quay về A ngay. Ô tô đi tiếp đến D rồi quay lại, qua C và về đến A cùng lúc với xe máy. Hai xe luôn giữ vận tốc ban đầu và không dừng nghỉ. Đoạn CD dài bao nhiêu ki-lô-mét?`, cd, `Xe máy đi trước ${v1} × ${headMin} : 60 = ${v1*headMin/60} km. Mỗi giờ ô tô rút ngắn ${v2} − ${v1} = ${v2-v1} km. Ô tô đuổi kịp sau ${v1*headMin/60} × 60 : ${v2-v1} = ${catchMinutes} phút. Vậy AC dài ${v2} × ${catchMinutes} : 60 = ${ac} km. Xe máy đi từ C về A mất ${ac} × 60 : ${v1} = ${backMinutes} phút. Trong thời gian đó ô tô đi ${v2} × ${backMinutes} : 60 = ${vi(carDistance)} km. Cả hai cùng đi đoạn CA, riêng ô tô đi thêm CD và DC. Do đó CD dài (${vi(carDistance)} − ${ac}) : 2 = ${vi(cd)} km.`, 'Độ dài CD (km)');
  },
  (rng, id) => {
    // 5. Boys/girls seating table invariant (Ams 2023 TL2 style)
    const x = rng.int(5, 14); // 1-boy-1-girl tables -> x boys, x girls
    // 2-boy tables: k*x/2 -> pick x even so boy2Tables = x/2 -> boys = 2*x, girls = 5*x/2 (since girls = 5/4 boys!)
    const pairs = rng.int(4, 10) * 2; // even
    const boys = 2 * pairs;
    const girls = (5 * pairs) / 2;
    const total = boys + girls;
    const girl2Tables = (girls - pairs) / 2; // = 3*pairs/4 -> pick pairs div by 4!
    const p4 = rng.int(2, 6) * 4;
    const bCnt = 2 * p4, gCnt = (5 * p4) / 2, tot = bCnt + gCnt, g2 = (gCnt - p4) / 2;
    return qItem(id, 5, 'breakthrough', `Lớp có ${tot} học sinh. Bàn nào cũng đủ hai bạn. Số bạn nam bằng 4/5 số bạn nữ. Một nửa số bạn nam ngồi cùng một bạn nữ ở mỗi bàn. Những bạn nam còn lại ngồi hai bạn nam một bàn. Có bao nhiêu bàn có hai bạn nữ?`, g2, `Số bạn nam ứng với 4 phần, số bạn nữ ứng với 5 phần. Mỗi phần có ${tot} : (4 + 5) = ${tot/9} bạn. Có ${tot/9} × 4 = ${bCnt} bạn nam và ${tot} − ${bCnt} = ${gCnt} bạn nữ. Có ${bCnt} : 2 = ${p4} bạn nam ngồi với bạn nữ. Vậy cũng có ${p4} bạn nữ ngồi với bạn nam. Còn lại ${gCnt} − ${p4} = ${gCnt-p4} bạn nữ ngồi thành từng đôi, cần ${gCnt-p4} : 2 = ${g2} bàn.`, 'Số bàn 2 nữ');
  },
  (rng, id) => {
    // 6. Book page digit-counting reverse (classic specialized entrance)
    const pages = rng.int(120, 380);
    const digits = 9 + 90 * 2 + (pages - 99) * 3;
    return qItem(id, 5, 'breakthrough', `Để đánh số trang một cuốn sách (từ trang 1 đến hết) người ta cần dùng tất cả ${digits} chữ số. Hỏi cuốn sách đó dày bao nhiêu trang?`, pages, `Từ trang 1 đến trang 9 cần 9 chữ số. Từ trang 10 đến trang 99 cần 90 × 2 = 180 chữ số. Như vậy 99 trang đầu dùng 9 + 180 = 189 chữ số. Còn ${digits} − 189 = ${digits-189} chữ số. Số này chưa đủ để đánh hết 900 trang từ 100 đến 999, nên mỗi trang còn lại dùng đúng 3 chữ số. Có thêm ${digits-189} : 3 = ${pages-99} trang. Cả cuốn có 99 + ${pages-99} = ${pages} trang.`, 'Số trang');
  },
  (rng, id) => {
    // 7. Non-attacking white & black kings on 3x3 or 4x4 grid (AMC 8 2024 #17 style)
    const mode = rng.pick([3, 4]);
    if (mode === 3) {
      return qItem(id, 5, 'breakthrough', `Trên bàn cờ ô vuông 3 × 3, hai quân vua có thể ăn nhau nếu hai ô chúng đứng chung một cạnh hoặc một góc. Có bao nhiêu cách đặt một vua trắng và một vua đen vào hai ô khác nhau để chúng không ăn nhau?`, 32, `Đặt vua trắng trước. Vua đen phải tránh cả ô vua trắng đứng và tất cả các ô kề nó. Nếu vua trắng ở giữa, vua đen không còn ô nào. Nếu vua trắng ở góc, vua đen phải tránh 1 + 3 = 4 ô nên có 9 − 4 = 5 ô để chọn. Bốn góc cho 4 × 5 = 20 cách. Nếu vua trắng ở giữa một cạnh, vua đen phải tránh 1 + 5 = 6 ô nên còn 3 ô. Bốn vị trí đó cho 4 × 3 = 12 cách. Có tất cả 20 + 12 = 32 cách.`, 'Số cách đặt');
    }
    // On 4x4 (16 squares): 4 corners attack 4 squares -> 12 left (4*12=48); 8 edges attack 6 -> 10 left (8*10=80); 4 inner attack 9 -> 7 left (4*7=28). Total = 48+80+28 = 156!
    return qItem(id, 5, 'breakthrough', `Trên bàn cờ ô vuông 4 × 4, hai quân vua có thể ăn nhau nếu hai ô chúng đứng chung một cạnh hoặc một góc. Có bao nhiêu cách đặt một vua trắng và một vua đen vào hai ô khác nhau để chúng không ăn nhau?`, 156, `Đặt vua trắng trước. Vua đen phải tránh ô vua trắng đứng và các ô kề nó. Ở mỗi góc, vua trắng có 3 ô kề nên vua đen còn 16 − 1 − 3 = 12 ô. Bốn góc cho 4 × 12 = 48 cách. Ở cạnh nhưng không ở góc, vua trắng có 5 ô kề. Có 8 × (16 − 1 − 5) = 80 cách. Ở bốn ô giữa, mỗi ô có 8 ô kề. Có 4 × (16 − 1 − 8) = 28 cách. Cộng cả ba trường hợp được 48 + 80 + 28 = 156 cách.`, 'Số cách đặt');
  },
  (rng, id) => {
    // 8. Two trains passing each other in opposite directions (classic Grade 5 specialized)
    const v1 = rng.pick([12, 15, 18, 20]), v2 = rng.pick([10, 12, 15, 25]);
    const t = rng.int(8, 16);
    const totalLen = (v1 + v2) * t;
    const len1 = rng.int(100, Math.min(220, totalLen - 80));
    const len2 = totalLen - len1;
    return qItem(id, 5, 'breakthrough', `Hai đoàn tàu chạy ngược chiều nhau trên hai đường ray song song với vận tốc lần lượt là ${v1} m/giây và ${v2} m/giây. Biết tàu thứ nhất dài ${len1} m và từ lúc hai đầu tàu gặp nhau đến lúc hai toa cuối rời hẳn nhau mất ${t} giây. Tính chiều dài đoàn tàu thứ hai (m).`, len2, `Mỗi giây hai đoàn tàu đi được tổng cộng ${v1} + ${v2} = ${v1+v2} m. Từ khi hai đầu tàu ngang nhau đến khi hai đuôi tàu ngang nhau, hai đoàn tàu đi được tổng cộng đúng bằng tổng chiều dài của chúng. Tổng đó là ${v1+v2} × ${t} = ${totalLen} m. Đoàn tàu thứ hai dài ${totalLen} − ${len1} = ${len2} m.`, 'Chiều dài tàu hai (m)');
  }
];

const G6_BRK = [
  (rng, id) => {
    // Sum of 2 powers mod 5: 2^(4k) + 3^(4k) mod 5 = 1 + 1 = 2, or odd powers
    const k = rng.int(10, 40);
    const exp = 4 * k + 2; // 2^2 = 4, 3^2 = 9 -> 4 + 9 = 13 ≡ 3 (mod 5)
    return qItem(id, 6, 'breakthrough', `Tìm số dư khi chia tổng A = 2^${exp} + 3^${exp} cho 5.`, 3, `Số dư khi chia 2^k và 3^k cho 5 đều lặp theo chu kỳ 4 (vì 2⁴ = 16 và 3⁴ = 81 đều chia 5 dư 1) ⇒ Vì ${exp} = 4 × ${k} + 2 nên 2^${exp} chia 5 dư như 2² = 4 và 3^${exp} chia 5 dư như 3² = 9 (tức dư 4) ⇒ Tổng hai số dư là 4 + 4 = 8, chia 5 dư 3.`, 'Số dư');
  },
  (rng, id) => {
    // Minimum of |x - a| + |x - b| + |x - c| -> attained at median b, value = c - a!
    const a = rng.int(1, 8), b = a + rng.int(2, 7), c = b + rng.int(3, 9);
    return qItem(id, 6, 'breakthrough', `Cho x là số nguyên. Tìm giá trị nhỏ nhất của P = |x − ${a}| + |x − ${b}| + |x − ${c}|.`, c - a, `Trên trục số, P là tổng khoảng cách từ x đến ba điểm ${a}, ${b} và ${c}. Đi từ ${a} qua x tới ${c} không thể ngắn hơn đi thẳng từ ${a} tới ${c}. Vậy chỉ riêng hai khoảng cách ngoài cùng đã có tổng ít nhất là ${c} − ${a} = ${c-a}. Khoảng cách tới ${b} không âm. Chọn x = ${b} thì P = ${b-a} + 0 + ${c-b} = ${c-a}. Đây là giá trị nhỏ nhất.`);
  },
  (rng, id) => {
    // Product telescoping: (1 - 1/2^2)(1 - 1/3^2)...(1 - 1/n^2) = (n+1)/(2n)
    const n = rng.int(6, 15);
    return qItem(id, 6, 'breakthrough', `Tính tích (1 − 1/2²) × (1 − 1/3²) × … × (1 − 1/${n}²). Mẫu số lần lượt là bình phương của các số tự nhiên từ 2 đến ${n}. Viết kết quả dưới dạng phân số tối giản.`, fracStr(n + 1, 2 * n), `Với mỗi k từ 2 đến ${n}, ta có 1 − 1/k² = (k − 1)/k × (k + 1)/k. Gom các phân số dạng thứ nhất, được 1/2 × 2/3 × … × ${n-1}/${n} = 1/${n}. Gom các phân số dạng thứ hai, được 3/2 × 4/3 × … × ${n+1}/${n} = ${n+1}/2. Nhân hai kết quả, ta được 1/${n} × ${n+1}/2 = ${fracStr(n+1,2*n)}.`);
  },
  (rng, id) => {
    // Chinese Remainder Theorem (3 moduli: div 3 rem 2, div 4 rem 3, div 5 rem 4 -> x + 1 = 60 -> 59)
    const mult = rng.int(1, 3);
    const ans = 60 * mult - 1;
    return qItem(id, 6, 'breakthrough', `Tìm số tự nhiên nhỏ nhất lớn hơn ${60 * (mult - 1)} biết số đó chia 3 dư 2, chia 4 dư 3 và chia 5 dư 4.`, ans, `Mỗi số dư đều kém số chia 1 đơn vị. Thêm 1 vào số cần tìm thì được một số chia hết cho cả 3, 4 và 5. Bội chung nhỏ nhất của chúng là 60. Bội của 60 ngay sau ${60*(mult-1)} là ${60*mult}. Bớt 1, ta được ${60*mult} − 1 = ${ans}, vẫn lớn hơn ${60*(mult-1)}.`);
  },
  (rng, id) => {
    // Integer solutions of (2x + 1)(y - a) = 2k + 1 (odd target -> every divisor works!)
    const target = rng.pick([9, 15, 21, 25]);
    const divisors = [];
    for (let d = 1; d <= target; d++) if (target % d === 0) divisors.push(d);
    const divCnt = divisors.length;
    // Both positive and negative odd divisors work for (2x+1) in Z! So 2 * divCnt integer pairs (x, y)
    const a = rng.int(2, 7);
    return qItem(id, 6, 'breakthrough', `Tìm số cặp (x, y) thỏa mãn (2x + 1)(y − ${a}) = ${target}. Cả x và y đều là số nguyên, có thể âm, dương hoặc bằng 0.`, 2 * divCnt, `Gọi d = 2x + 1. Số d là ước của ${target}, vì tích của d và y − ${a} bằng ${target}. Vì ${target} là số lẻ nên mọi ước d đều lẻ. Mỗi ước cho một cặp duy nhất là x = (d − 1) : 2 và y = ${a} + ${target} : d. Các ước dương là ${divisors.join(', ')}. Có ${divCnt} ước dương và ${divCnt} ước âm tương ứng. Vậy có ${2*divCnt} cặp.`);
  },
  (rng, id) => {
    // Count integers n so (2n + b)/(n + a) is integer -> 2(n+a) + (b - 2a) -> (n+a) | (b - 2a)
    const a = rng.int(1, 3), k = rng.pick([6, 8, 10, 12]), b = 2 * a + k;
    const divisors = [];
    for (let d = 1; d <= k; d++) if (k % d === 0) divisors.push(d);
    const cnt = divisors.length;
    // For all integers n: both +d and -d work -> 2 * cnt integer values of n!
    return qItem(id, 6, 'breakthrough', `Có bao nhiêu số nguyên n để phân số (2n + ${b}) / (n + ${a}) có giá trị nguyên? Xét cả số âm, số dương và số 0. Mẫu số phải khác 0.`, 2 * cnt, `Viết 2n + ${b} = 2(n + ${a}) + ${k}. Chia cho n + ${a}, ta được 2 + ${k}/(n + ${a}). Muốn kết quả là số nguyên thì n + ${a} phải là ước của ${k}. Có ${cnt} ước dương là ${divisors.join(', ')} cùng ${cnt} ước âm tương ứng. Từ mỗi ước, trừ đi ${a} sẽ tìm được đúng một giá trị của n. Có tất cả ${2*cnt} giá trị.`);
  },
  (rng, id) => {
    // 3-set inclusion-exclusion (clean)
    const A = 20, B = 20, C = 20, ab = rng.int(5, 8), bc = rng.int(5, 8), ca = rng.int(5, 8), abc = rng.int(2, 4);
    const total = A + B + C - ab - bc - ca + abc;
    return qItem(id, 6, 'breakthrough', `Câu lạc bộ có 3 môn là Toán, Vật lý và Tiếng Anh. Mỗi môn có 20 học sinh. Có ${ab} bạn học cả Toán và Vật lý, ${bc} bạn học cả Vật lý và Tiếng Anh, ${ca} bạn học cả Tiếng Anh và Toán. Trong mỗi số đếm theo cặp đó đã tính cả ${abc} bạn học đủ ba môn. Mỗi bạn trong câu lạc bộ học ít nhất một môn. Câu lạc bộ có bao nhiêu học sinh?`, total, `Cộng số bạn ở ba môn được 20 + 20 + 20 = 60 lượt. Mỗi bạn học đúng hai môn bị đếm hai lần, nên trừ số học sinh có tên trong từng cặp nhóm. Còn 60 − ${ab} − ${bc} − ${ca} = ${60-ab-bc-ca} lượt. Riêng mỗi bạn học đủ ba môn đã được cộng 3 lần rồi cũng bị trừ 3 lần. Cần cộng lại ${abc} bạn này một lần. Câu lạc bộ có ${60-ab-bc-ca} + ${abc} = ${total} học sinh.`);
  },
  (rng, id) => {
    // Trailing zeros of n! for large n
    const n = rng.pick([60, 75, 100, 125]);
    const zeros = Math.floor(n / 5) + Math.floor(n / 25) + Math.floor(n / 125);
    return qItem(id, 6, 'breakthrough', `Tích 1 × 2 × 3 × … × ${n} tận cùng bằng bao nhiêu chữ số 0?`, zeros, `Mỗi cặp thừa số 2 và 5 tạo ra 10, tức thêm một chữ số 0 ở tận cùng. Trong tích này có nhiều thừa số 2 hơn 5 nên chỉ cần đếm số thừa số 5. Có ${Math.floor(n/5)} bội của 5, mỗi bội cho một thừa số 5. Có ${Math.floor(n/25)} bội của 25, mỗi bội góp thêm một thừa số 5 nữa. Số bội của 125 là ${Math.floor(n/125)}, mỗi bội góp thêm một thừa số 5 thứ ba. Vậy có ${Math.floor(n/5)} + ${Math.floor(n/25)} + ${Math.floor(n/125)} = ${zeros} chữ số 0 tận cùng.`);
  },
  (rng, id) => {
    // Sum 1/(1*2*3) + 1/(2*3*4) + ... + 1/(n(n+1)(n+2)) = 1/4 - 1/(2(n+1)(n+2))
    const n = rng.int(4, 9);
    const num = (n + 1) * (n + 2) - 2;
    const den = 4 * (n + 1) * (n + 2);
    return qItem(id, 6, 'breakthrough', `Mỗi mẫu số là tích của ba số tự nhiên liên tiếp. Tính tổng 1/(1 × 2 × 3) + 1/(2 × 3 × 4) + … + 1/(${n} × ${n+1} × ${n+2}). Viết kết quả dưới dạng phân số tối giản.`, fracStr(num, den), `Gọi tổng cần tìm là S. Nhân đôi số hạng đầu, được 2/(1 × 2 × 3) = 1/(1 × 2) − 1/(2 × 3). Tương tự, 2/(2 × 3 × 4) = 1/(2 × 3) − 1/(3 × 4). Cách tách này luôn đúng vì khi quy đồng, tử số là số cuối trừ số đầu trong ba số liên tiếp, bằng 2. Cộng các hiệu thì các phần ở giữa triệt tiêu. Còn 2S = 1/2 − 1/(${n+1} × ${n+2}) = ${fracStr(num,den/2)}. Chia cho 2, ta được S = ${fracStr(num,den)}.`);
  },
  (rng, id) => {
    // Number of positive divisors of 2^a * 3^b * 5^c
    const a = rng.int(2, 4), b = rng.int(1, 3), c = rng.int(1, 2);
    const val = Math.pow(2, a) * Math.pow(3, b) * Math.pow(5, c);
    const ans = (a + 1) * (b + 1) * (c + 1);
    return qItem(id, 6, 'breakthrough', `Số ${val} có tất cả bao nhiêu ước nguyên dương?`, ans, `Phân tích ra thừa số nguyên tố, ta có ${val} = 2^${a} × 3^${b} × 5^${c}. Mỗi ước dương của ${val} được tạo bằng cách chọn số mũ cho từng thừa số nguyên tố. Với 2, số mũ từ 0 đến ${a} nên có ${a+1} cách. Tương tự, với 3 có ${b+1} cách và với 5 có ${c+1} cách. Tính cả ước 1 khi cả ba số mũ bằng 0, ta được ${a+1} × ${b+1} × ${c+1} = ${ans} ước dương.`);
  },
  (rng, id) => {
    // Pigeonhole on remainders mod m
    const m = rng.int(5, 11);
    return qItem(id, 6, 'breakthrough', `Em chọn các số nguyên khác nhau. Trong những số đã chọn, em muốn có hai số mà khi lấy số lớn trừ số bé, hiệu chia hết cho ${m}. Cần chọn ít nhất bao nhiêu số để dù chọn cách nào, em cũng có một cặp như vậy?`, m + 1, `Chia cho ${m} có ${m} số dư có thể gặp, từ 0 đến ${m-1}. Thử chọn ${m} số 0, 1, …, ${m-1}. Chúng có các số dư khác nhau. Hiệu của hai số bất kỳ trong nhóm này đều từ 1 đến ${m-1}, nên chưa có hiệu chia hết cho ${m}. Bây giờ xét ${m+1} số bất kỳ. Chỉ có ${m} số dư, nên phải có hai số cùng số dư. Khi lấy số lớn trừ số bé, hai phần dư bằng nhau trừ hết, còn một bội của ${m}. Vậy cần ít nhất ${m+1} số.`);
  },
  (rng, id) => {
    // Sum of alternating squares: 2^2 - 1^2 + 4^2 - 3^2 + ... + (2n)^2 - (2n-1)^2 = n(2n+1)
    const n = rng.int(6, 15);
    const ans = n * (2 * n + 1);
    return qItem(id, 6, 'breakthrough', `Tính S = (2² − 1²) + (4² − 3²) + … + (${2*n}² − ${2*n-1}²). Trong mỗi ngoặc, em lấy bình phương của một số chẵn trừ bình phương của số liền trước nó.`, ans, `Dùng công thức a² − b² = (a − b)(a + b). Trong mỗi ngoặc, hai số liền nhau nên hiệu của chúng là 1. Chẳng hạn 2² − 1² = 1 × (2 + 1) và 4² − 3² = 1 × (4 + 3). Do đó S = 1 + 2 + 3 + … + ${2*n}. Ghép số đầu với số cuối, ta có ${n} cặp, mỗi cặp có tổng ${2*n+1}. Vậy S = ${n} × ${2*n+1} = ${ans}.`);
  },
  (rng, id) => {
    // GCD of 2n+1 and 3n+1 is always 1 -> ask for max possible GCD of (2n+5) and (3n+1) -> 3(2n+5)-2(3n+1)=13
    const k = rng.pick([7, 11, 13]);
    // d | (n+1) and d | (2n + 2 + k) -> d | k
    return qItem(id, 6, 'breakthrough', `Cho n là số nguyên dương. Gọi d là ước chung lớn nhất của n + 1 và 2n + ${2+k}. Khi n thay đổi, d có thể đạt giá trị lớn nhất là bao nhiêu?`, k, `Cả n + 1 và 2n + ${2+k} đều chia hết cho d. Vì thế hiệu (2n + ${2+k}) − 2 × (n + 1) = ${k} cũng chia hết cho d. Vậy d là ước dương của ${k} nên d không vượt quá ${k}. Chọn n = ${k-1} thì hai số là ${k} và ${3*k}. Ước chung lớn nhất của chúng bằng ${k}, đúng bằng giới hạn vừa tìm.`);
  },
  (rng, id) => {
    // Last two digits / remainder mod 4 of 1! + 2! + ... + n!
    const n = rng.int(10, 50);
    // 1! + 2! + 3! = 9; from 4! onward all divisible by 4 -> mod 4 is 1!
    return qItem(id, 6, 'breakthrough', `Tìm số dư khi chia tổng S = 1! + 2! + 3! + … + ${n}! cho 4 (với k! = 1 × 2 × … × k).`, 1, `Từ 4! trở đi mọi số hạng đều chia hết cho 4. Chỉ cần xét 1! + 2! + 3! = 1 + 2 + 6 = 9, chia 4 dư 1.`, 'Số dư');
  },
  (rng, id) => {
    // Sum of 1/(2^1) + 1/(2^2) + ... + 1/(2^n) = (2^n - 1)/2^n
    const n = rng.int(4, 8);
    const den = Math.pow(2, n);
    return qItem(id, 6, 'breakthrough', `Tính tổng S = 1/2 + 1/4 + 1/8 + … + 1/${den}. Mỗi mẫu số sau gấp đôi mẫu số trước. Viết kết quả dưới dạng phân số tối giản.`, fracStr(den - 1, den), `Nhân từng số hạng với 2, ta được 2S = 1 + 1/2 + 1/4 + … + 1/${den/2}. Lấy 2S trừ S, các phân số từ 1/2 đến 1/${den/2} có ở cả hai tổng nên triệt tiêu. Còn S = 1 − 1/${den} = ${fracStr(den-1,den)}.`);
  }
];

// Extra diverse Grade 5 & 6 archetypes so consecutive exams (#1, #2, #3...) vary strongly in problem types
const G5_EXTRA_ADV = [
  (rng, id) => {
    const trainLen = rng.int(80, 160), bridgeLen = rng.int(120, 280), speed = rng.pick([10, 12, 15, 20]);
    const total = Math.ceil((trainLen + bridgeLen) / speed) * speed;
    const adjBridge = total - trainLen;
    return qItem(id, 5, 'advanced', `Một đoàn tàu dài ${trainLen} m chạy với vận tốc ${speed} m/giây đi qua một cây cầu dài ${adjBridge} m. Hỏi từ lúc đầu tàu lên cầu đến lúc toa cuối rời hẳn cầu mất bao nhiêu giây?`, total / speed, `Khi đầu tàu tới đầu cầu bên kia, đuôi tàu vẫn còn cách đó một đoạn bằng chiều dài tàu. Để đuôi tàu ra khỏi cầu, đầu tàu phải đi tổng cộng ${adjBridge} + ${trainLen} = ${total} m. Thời gian là ${total} : ${speed} = ${total / speed} giây.`, 'Số giây');
  },
  (rng, id) => {
    const mode = rng.int(0, 2);
    if (mode === 0) {
      const salt = rng.int(10, 30), water = salt * rng.pick([3, 4, 9]);
      const pct = (salt * 100) / (salt + water);
      return qItem(id, 5, 'advanced', `Hòa tan ${salt} g muối vào ${water} g nước tinh khiết. Khối lượng muối chiếm bao nhiêu phần trăm khối lượng nước muối thu được? Chỉ nhập số.`, pct, `Khối lượng nước muối gồm cả muối và nước, bằng ${salt} + ${water} = ${salt+water} g. Lấy khối lượng muối chia cho khối lượng dung dịch rồi đổi ra phần trăm. Ta được ${salt} : ${salt+water} × 100% = ${pct}%.`, 'Số phần trăm');
    }
    if (mode === 1) {
      const total = rng.int(2, 8) * 100, pct = rng.pick([5, 10, 15, 20]);
      return qItem(id, 5, 'advanced', `Một bình chứa ${total} g nước đường. Đường chiếm ${pct}% khối lượng nước đường. Trong bình có bao nhiêu gam đường?`, (total * pct) / 100, `Nồng độ ${pct}% nghĩa là cứ 100 g nước đường có ${pct} g đường. Với ${total} g nước đường, khối lượng đường là ${total} × ${pct} : 100 = ${(total * pct) / 100} g.`, 'Số gam đường');
    }
    const total = rng.int(2, 8) * 100;
    return qItem(id, 5, 'advanced', `Có ${total} g nước muối. Muối chiếm 10% khối lượng nước muối. Cần thêm bao nhiêu gam nước lọc để muối chỉ còn chiếm 5% khối lượng hỗn hợp mới?`, total, `Lúc đầu có ${total} × 10 : 100 = ${total/10} g muối. Thêm nước lọc thì khối lượng muối vẫn giữ nguyên. Muốn ${total/10} g muối chiếm 5% khối lượng dung dịch mới, cả dung dịch phải nặng ${total/10} : 5 × 100 = ${2*total} g. Cần thêm ${2*total} − ${total} = ${total} g nước lọc.`, 'Số gam nước lọc');
  },
  (rng, id) => {
    const workers1 = rng.pick([4, 6, 8]), days1 = rng.pick([6, 9, 12]), workers2 = workers1 * 3 / 2;
    const totalWork = workers1 * days1;
    const days2 = totalWork / workers2;
    return qItem(id, 5, 'advanced', `Một nhóm ${workers1} người thợ làm xong một công việc trong ${days1} ngày. Mỗi người làm được cùng một lượng việc mỗi ngày. Nếu ngay từ đầu có ${workers2} người cùng làm thì họ làm xong công việc đó trong bao nhiêu ngày?`, days2, `Coi lượng việc một người làm trong một ngày là một phần. Mỗi ngày ${workers1} người làm được ${workers1} phần. Cả công việc có ${workers1} × ${days1} = ${totalWork} phần. Nhóm ${workers2} người làm được ${workers2} phần mỗi ngày nên cần ${totalWork} : ${workers2} = ${days2} ngày.`, 'Số ngày');
  },
  (rng, id) => {
    const mode = rng.int(0, 1);
    if (mode === 0) {
      const avg5 = rng.int(14, 28), avg4 = avg5 - rng.int(1, 4);
      const fifth = 5 * avg5 - 4 * avg4;
      return qItem(id, 5, 'advanced', `Trung bình cộng của 5 số là ${avg5}. Nếu bỏ bớt số thứ năm thì trung bình cộng của 4 số còn lại là ${avg4}. Tìm số thứ năm.`, fifth, `Tổng cả 5 số là ${avg5} × 5 = ${5*avg5}. Tổng 4 số còn lại là ${avg4} × 4 = ${4*avg4}. Lấy tổng cả 5 số trừ tổng 4 số còn lại, ta tìm được số thứ năm là ${5*avg5} − ${4*avg4} = ${fifth}.`);
    }
    const avg4 = rng.int(12, 24), inc = rng.int(2, 5), added = 5 * (avg4 + inc) - 4 * avg4;
    return qItem(id, 5, 'advanced', `Trung bình cộng của 4 số là ${avg4}. Khi thêm một số thứ năm vào thì trung bình cộng của 5 số tăng thêm ${inc}. Tìm số thứ năm.`, added, `Trung bình cộng mới là ${avg4} + ${inc} = ${avg4+inc}. Tổng cả 5 số là ${avg4+inc} × 5 = ${5*(avg4+inc)}. Tổng 4 số cũ là ${avg4} × 4 = ${4*avg4}. Vậy số thêm vào là ${5*(avg4+inc)} − ${4*avg4} = ${added}.`);
  },
  (rng, id) => {
    const r = rng.pick([4, 5, 6, 8, 10]);
    const squareArea = 4 * r * r;
    const circleArea = Number((3.14 * r * r).toFixed(2));
    const diff = Number((squareArea - circleArea).toFixed(2));
    return qItem(id, 5, 'advanced', `Một hình tròn bán kính ${r} cm nằm vừa khít bên trong một hình vuông cạnh ${2 * r} cm. Tính tổng diện tích bốn phần ở các góc hình vuông nằm ngoài hình tròn (cm², lấy π = 3,14).`, diff, `Diện tích hình vuông = ${2 * r} × ${2 * r} = ${squareArea} cm², diện tích hình tròn = ${r} × ${r} × 3,14 = ${String(circleArea).replace('.', ',')} cm² ⇒ Diện tích 4 góc còn lại = ${squareArea} − ${String(circleArea).replace('.', ',')} = ${String(diff).replace('.', ',')} cm².`, 'Diện tích (cm²)', 'Lấy diện tích hình vuông trừ đi diện tích hình tròn.', svgCircleInSquare(r), `Hình tròn bán kính ${r} cm nội tiếp hình vuông cạnh ${2 * r} cm`);
  },
  (rng, id) => {
    const t1 = rng.int(7, 9), m1 = rng.pick([15, 30, 45]), dur = rng.pick([75, 90, 105, 135]);
    const totalM = t1 * 60 + m1 + dur, h2 = Math.floor(totalM / 60), m2 = totalM % 60;
    const rest = rng.pick([15, 20, 25]);
    return qItem(id, 5, 'advanced', `Xe rời bến lúc ${t1} giờ ${m1} phút và đến nơi lúc ${h2} giờ ${String(m2).padStart(2, '0')} phút. Dọc đường xe nghỉ ${rest} phút. Nếu trừ thời gian nghỉ, xe đã chạy bao nhiêu phút?`, dur - rest, `Tính từ 0 giờ, lúc khởi hành là phút thứ ${t1} × 60 + ${m1} = ${t1*60+m1}. Lúc đến là phút thứ ${h2} × 60 + ${m2} = ${totalM}. Từ khi đi đến khi đến hết ${totalM} − ${t1*60+m1} = ${dur} phút. Bớt thời gian nghỉ, xe chạy ${dur} − ${rest} = ${dur-rest} phút.`, 'Số phút');
  }
];

// Promoted difficulty + shuffled sampling from expanded pools so consecutive exams (#1, #2, #3...) are genuinely diverse
const POOLS = {
  4: { basic: G4_ADV, advanced: [...G4_ADV, ...G4_CHG.slice(0, 8)], challenge: [...G4_CHG, ...G4_BRK.slice(0, 6)], breakthrough: G4_BRK },
  5: { basic: [...G5_ADV, ...G5_EXTRA_ADV], advanced: [...G5_ADV, ...G5_EXTRA_ADV, ...G5_CHG], challenge: [...G5_CHG, ...G5_BRK.slice(0, 6)], breakthrough: G5_BRK },
  6: { basic: G6_ADV, advanced: [...G6_ADV, ...G6_CHG], challenge: [...G6_CHG, ...G6_BRK.slice(0, 6)], breakthrough: G6_BRK }
};

function generateGradeBankFromCurriculum(g, tier, n, bank) {
  const meta = allGrades.grades[g];
  if (!meta) return null;
  const rng = makeRng(g, tier, n);
  const count = g <= 3 ? 10 : g <= 9 ? 15 : 18;
  const allIds = [];
  for (const uid of meta.units) {
    const u = allGrades.units[uid];
    if (!u) continue;
    allIds.push(...u.practice, ...u.checks.flat(), ...u.recalls.flat());
  }
  const uniqueQs = [...new Set(allIds)].map(id => allGrades.questions[id]).filter(Boolean);
  const byTier = {
    C: rng.shuffle(uniqueQs.filter(q => q.tier === 'C')),
    V: rng.shuffle(uniqueQs.filter(q => q.tier === 'V')),
    N: rng.shuffle(uniqueQs.filter(q => q.tier === 'N')),
    T: rng.shuffle(uniqueQs.filter(q => q.tier === 'T')),
  };
  const plan = tier === 'basic'
    ? [['C', Math.ceil(count * 0.6)], ['V', Math.floor(count * 0.4)]]
    : tier === 'advanced'
      ? [['C', Math.floor(count * 0.2)], ['V', Math.ceil(count * 0.5)], ['N', Math.ceil(count * 0.3)]]
      : tier === 'challenge'
        ? [['V', Math.floor(count * 0.25)], ['N', Math.ceil(count * 0.45)], ['T', Math.ceil(count * 0.3)]]
        : [['N', Math.ceil(count * 0.45)], ['T', Math.ceil(count * 0.55)]];
  const chosen = [];
  const seenPrompt = new Set();
  const seenUnits = new Map();
  const take = (list, quota, capPerUnit = 2) => {
    for (const q of list) {
      if (chosen.length >= count || quota <= 0) break;
      if (seenPrompt.has(q.prompt)) continue;
      if ((seenUnits.get(q.unit) || 0) >= capPerUnit) continue;
      seenPrompt.add(q.prompt);
      seenUnits.set(q.unit, (seenUnits.get(q.unit) || 0) + 1);
      chosen.push(q);
      quota--;
    }
  };
  for (const [tc, qn] of plan) take(byTier[tc], qn, 2);
  if (chosen.length < count) take(rng.shuffle(uniqueQs), count - chosen.length, 4);
  const tierCode = tier === 'basic' ? 'C' : tier === 'advanced' ? 'V' : tier === 'challenge' ? 'N' : 'T';
  const tierName = tier === 'basic' ? 'Cơ bản' : tier === 'advanced' ? 'Nâng cao' : tier === 'challenge' ? 'Thử thách - Trường chuyên' : 'Đột phá';
  const ids = [];
  chosen.slice(0, count).forEach((src, idx) => {
    const qid = `MX-${g}-${tier}-${n}-${idx + 1}`;
    const item = {
      ...src,
      id: qid,
      grade: g,
      unit: `MX${g}`,
      mathBankExam: true,
      tier: src.tier || tierCode,
      level: `${tierName} · Câu ${idx + 1}`,
    };
    if (bank) bank[qid] = item;
    ids.push(qid);
  });
  return {
    ids,
    minutes: tier === 'breakthrough' ? 60 : (g <= 3 ? 25 : g <= 9 ? 45 : 50),
    title: `Toán Lớp ${g} · Đề #${n} (${tierName})`
  };
}

export function generateMathBankExam(grade, tier, examNo, bank) {
  const g = Number(grade), n = Math.max(1, Math.min(500, Math.floor(Number(examNo) || 1)));
  if (!['basic', 'advanced', 'challenge', 'breakthrough'].includes(tier)) return null;
  const pool = POOLS[g]?.[tier];
  if (!pool) return g >= 1 && g <= 12 ? generateGradeBankFromCurriculum(g, tier, n, bank) : null;
  const rng = makeRng(g, tier, n);
  const count = g === 6 ? 15 : 12;
  const selected = rng.shuffle(pool).slice(0, count);
  const ids = [];
  selected.forEach((fn, idx) => {
    const qid = `MX-${g}-${tier}-${n}-${idx + 1}`;
    const item = fn(rng, qid);
    if (bank) bank[qid] = item;
    ids.push(qid);
  });
  const tierName = tier === 'basic' ? 'Cơ bản' : tier === 'advanced' ? 'Nâng cao' : tier === 'challenge' ? 'Thử thách - Trường chuyên' : 'Đột phá';
  return {
    ids,
    minutes: tier === 'breakthrough' ? 60 : (g === 6 ? 45 : 40),
    title: `Toán Lớp ${g} · Đề #${n} (${tierName})`
  };
}

export function hydrateMathBankId(qid, bank) {
  const m = String(qid).match(/^MX-(\d+)-(basic|advanced|challenge|breakthrough)-(\d+)-(\d+)$/);
  if (!m) return false;
  generateMathBankExam(Number(m[1]), m[2], Number(m[3]), bank);
  return !!bank[qid];
}
