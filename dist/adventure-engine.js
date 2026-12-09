// Interactive Story-Adventure Pilot Engine for Mầm (Grade 5 & Grade 6)
// Pure validators & SVG scene generators + lightweight Web Audio chime synthesizer.
// Completely isolated from academic mastery stats (saved under its own localStorage key).

export const ADVENTURE_STORAGE_KEY = 'mam_adventure_pilot_v1';

export const ADVENTURE_MISSIONS = {
 5: {
  id: 'ADV-G5-RAIN',
  grade: 5,
  badge: 'PHIÊU LƯU LỚP 5 · 5 CHẶNG · ~6 PHÚT',
  title: 'Chuyến về nhà trước cơn mưa cùng An',
  heroLine: '16:00 tan học rồi, mây đen đang kéo tới! Giúp An vượt 5 trạm từ Trường về Nhà trước 17:00 để Cây Mầm nở hoa nhé!',
  characters: 'An & Bình',
  rewardBadge: '🏅 Nhà thám hiểm Lớp 5',
  theme: 'rain',
  stops: ['Trường', 'Tiệm bánh', 'Cầu gỗ', 'Khu vườn', 'Đường về', 'Nhà An'],
  stages: [
   {
    id: 'g5-pizza',
    stopIndex: 1,
    title: 'Chặng 1 · Tiệm bánh của Bình',
    speaker: 'An',
    dialogue: 'Mẹ dặn mua đúng 3/4 ổ bánh pizza mang về! Cậu bấm chọn giúp mình đủ số lát bánh trên khay nhé.',
    skillTitle: 'Phân số bằng nhau (3/4 = 6/8)',
    lessonRef: 'topic/G05T01/theory',
    lessonLabel: 'Toán 5 · Phân số & Hỗn số',
    hint: 'Ổ bánh được cắt thành 8 lát bằng nhau. Vì 3/4 = 6/8 nên em hãy chọn đúng 6 lát bánh nhé!',
   },
   {
    id: 'g5-bridge',
    stopIndex: 2,
    title: 'Chặng 2 · Sửa cây cầu gỗ qua suối',
    speaker: 'Bình',
    dialogue: 'Ôi, cầu gỗ bị hụt đúng 2,4 m! Em hãy chọn đúng 2 thanh gỗ dưới bãi ghép vào cho vừa khít nhé.',
    skillTitle: 'Cộng số thập phân thực tế',
    lessonRef: 'topic/G05T04/theory',
    lessonLabel: 'Toán 5 · Cộng, trừ số thập phân',
    hint: 'Đặt tính cộng thử từng cặp: 1,15 + 1,25 = 2,40 m (vừa khít luôn!).',
   },
   {
    id: 'g5-garden',
    stopIndex: 3,
    title: 'Chặng 3 · Tấm ván lót qua khu vườn lầy',
    speaker: 'An',
    dialogue: 'Bác thợ mộc cho đúng 1 khung ván diện tích 15 m². Em bấm kiểm tra 3 mảnh gỗ trên lưới ô vuông xem mảnh nào đúng 15 m²!',
    skillTitle: 'Diện tích hình thang, chữ nhật, tam giác',
    lessonRef: 'topic/G05T10/theory',
    lessonLabel: 'Toán 5 · Diện tích hình thang',
    hint: 'Hình thang có đáy nhỏ 4 m, đáy lớn 6 m, chiều cao 3 m ⇒ S = (4 + 6) × 3 : 2 = 15 m²!',
   },
   {
    id: 'g5-bike',
    stopIndex: 4,
    title: 'Chặng 4 · Đạp xe chạy mưa về nhà',
    speaker: 'Bình',
    dialogue: 'Bây giờ là 16:45, mưa đổ lúc 17:00! Còn 2,4 km nữa. Em thử kéo thanh tốc độ rồi chốt xem đạp 12 km/giờ sẽ mất mấy phút nhé!',
    skillTitle: 'Chuyển động đều (t = s : v)',
    lessonRef: 'topic/G05T13/theory',
    lessonLabel: 'Toán 5 · Chuyển động đều',
    hint: 'Thời gian t = 2,4 : 12 = 0,2 giờ. Đổi sang phút: 0,2 × 60 = 12 phút (về lúc 16:57, kịp trước mưa!).',
   },
   {
    id: 'g5-gate',
    stopIndex: 5,
    title: 'Chặng 5 · Hóa đơn giảm giá trước cổng nhà',
    speaker: 'An',
    dialogue: 'Tới cổng rồi! Giỏ đồ hết 150.000đ nhưng hôm nay được giảm giá 20%. Em bấm chọn đúng các tờ tiền cần trả để mở cổng vào nhà nhé!',
    skillTitle: 'Tỉ số phần trăm & Giảm giá',
    lessonRef: 'topic/G05T08/theory',
    lessonLabel: 'Toán 5 · Tỉ số phần trăm',
    hint: 'Giảm 20% của 150.000đ là 30.000đ ⇒ số tiền cần trả là 150.000 − 30.000 = 120.000đ (gồm 50k + 50k + 20k)!',
   },
  ],
 },
 6: {
  id: 'ADV-G6-LIBRARY',
  grade: 6,
  badge: 'PHIÊU LƯU LỚP 6 · 5 MẬT THẤT · ~6 PHÚT',
  title: 'Giải mã Thư viện Cổ cùng Bình & An',
  heroLine: 'Bình và An bị khóa trong Thư viện Cổ gồm 5 mật thất cơ học! Dùng tư duy Toán 6 điều khiển thang máy, bánh răng, cân cổ và tia laser để mở rương kho báu!',
  characters: 'Bình & An',
  rewardBadge: '🏆 Thám tử Toán Lớp 6',
  theme: 'library',
  stops: ['Sảnh cổ', 'Thang máy', 'Bánh răng', 'Cân cổ', 'Tia Laser', 'Kho báu'],
  stages: [
   {
    id: 'g6-elevator',
    stopIndex: 1,
    title: 'Mật thất 1 · Thang máy Hầm Ngầm',
    speaker: 'Bình',
    dialogue: 'Tớ đang ở tầng −3. Giúp tớ điều khiển thang máy LÊN 7 tầng để lấy Chìa Khóa Vàng, rồi XUỐNG 9 tầng để tới Cửa Hầm Bí Mật!',
    skillTitle: 'Cộng, trừ số nguyên âm – dương trên trục số',
    lessonRef: 'topic/G06T06/theory',
    lessonLabel: 'Toán 6 · Cộng, trừ số nguyên',
    hint: 'Bước 1: −3 + 7 = +4 (nhặt Chìa Khóa Vàng ở tầng +4). Bước 2: +4 − 9 = −5 (xuống tầng −5 rồi bấm Mở cửa hầm!).',
   },
   {
    id: 'g6-gears',
    stopIndex: 2,
    title: 'Mật thất 2 · Khóa Bánh Răng Đồng Bộ',
    speaker: 'An',
    dialogue: 'Bánh răng nhỏ có 8 răng, bánh răng lớn có 12 răng. Bấm “Quay thử” để nhìn hai mũi tên đỏ trượt nhau rồi chốt số răng nhỏ nhất để cả hai khớp khít trở lại!',
    skillTitle: 'Bội chung nhỏ nhất (BCNN) trong chuyển động chu kỳ',
    lessonRef: 'topic/G06T04/theory',
    lessonLabel: 'Toán 6 · ƯCLN & BCNN',
    hint: '8 = 2³ và 12 = 2² × 3 ⇒ BCNN(8, 12) = 2³ × 3 = 24 răng! Quay đúng 24 răng cả hai mũi tên đỏ sẽ chụm vào nhau!',
   },
   {
    id: 'g6-scale',
    stopIndex: 3,
    title: 'Mật thất 3 · Chiếc Cân Pha Chế Cổ',
    speaker: 'Bình',
    dialogue: 'Đĩa cân trái đang đặt hai viên pha lê nặng 3/4 kg và 1/2 kg. Em bấm đặt các quả cân đồng lên đĩa phải sao cho thanh cân thăng bằng tuyệt đối!',
    skillTitle: 'Quy đồng & Cộng phân số',
    lessonRef: 'topic/G06T07/theory',
    lessonLabel: 'Toán 6 · Phép tính phân số',
    hint: '3/4 + 1/2 = 3/4 + 2/4 = 5/4 kg (= 1 kg + 1/4 kg, hoặc 3/4 kg + 1/2 kg). Bấm đặt quả cân sao cho tổng đĩa phải đúng 5/4 kg!',
   },
   {
    id: 'g6-laser',
    stopIndex: 4,
    title: 'Mật thất 4 · Tia Laser & Góc Kề Bù',
    speaker: 'An',
    dialogue: 'Cột đá chắn góc 50° so với mặt đất. Viên pha lê nằm đúng ở góc kề bù bên kia! Em xoay pháo laser trên thước đo góc cho tia sáng bắn trúng pha lê nhé.',
    skillTitle: 'Hai góc kề bù (tổng bằng 180°)',
    lessonRef: 'topic/G06T12/theory',
    lessonLabel: 'Toán 6 · Góc & Góc kề bù',
    hint: 'Hai góc kề bù có tổng bằng 180°. Vì góc cột đá là 50° nên góc của tia laser là 180° − 50° = 130°!',
   },
   {
    id: 'g6-vault',
    stopIndex: 5,
    title: 'Mật thất 5 · Ổ Khóa Mật Mã Rương Kho Báu',
    speaker: 'Bình',
    dialogue: 'Mật mã là số LỚN NHẤT có 3 chữ số KHÁC NHAU, bắt đầu bằng chữ số 4 và chia hết cho cả 5 và 9! Xoay 3 bánh số rồi bấm Mở Rương nhé!',
    skillTitle: 'Dấu hiệu chia hết cho 5 và 9',
    lessonRef: 'topic/G06T03/theory',
    lessonLabel: 'Toán 6 · Dấu hiệu chia hết',
    hint: 'Chia hết cho 5 ⇒ tận cùng là 0 hoặc 5. Thử tận cùng 5: 4 + ? + 5 = 9 + ? chia hết cho 9 ⇒ ? = 9 (vì lớn nhất và khác 4, 5) ⇒ 495!',
   },
  ],
 },
};

export const G5_PLANKS = [
 {id: 0, m: 0.75, cm: 75, label: '0,75 m'},
 {id: 1, m: 1.15, cm: 115, label: '1,15 m'},
 {id: 2, m: 1.25, cm: 125, label: '1,25 m'},
 {id: 3, m: 0.9, cm: 90, label: '0,90 m'},
 {id: 4, m: 1.45, cm: 145, label: '1,45 m'},
];

export const G5_DECKS = [
 {id: 'A', name: 'Mảnh A · Hình chữ nhật', dims: 'Dài 5 m · Rộng 4 m', area: 20, formula: '5 × 4 = 20 m²'},
 {id: 'B', name: 'Mảnh B · Hình thang', dims: 'Đáy nhỏ 4 m · Đáy lớn 6 m · Cao 3 m', area: 15, formula: '(4 + 6) × 3 : 2 = 15 m²'},
 {id: 'C', name: 'Mảnh C · Hình tam giác', dims: 'Đáy 6 m · Cao 4 m', area: 12, formula: '6 × 4 : 2 = 12 m²'},
];

export const G5_BILLS = [
 {id: 0, val: 50000, label: '50.000đ', color: '#e66c8a'},
 {id: 1, val: 50000, label: '50.000đ', color: '#e66c8a'},
 {id: 2, val: 20000, label: '20.000đ', color: '#3b82c4'},
 {id: 3, val: 20000, label: '20.000đ', color: '#3b82c4'},
 {id: 4, val: 10000, label: '10.000đ', color: '#c48b28'},
];

export const G6_WEIGHTS = [
 {id: 0, eighths: 8, label: '1 kg'},
 {id: 1, eighths: 6, label: '3/4 kg'},
 {id: 2, eighths: 4, label: '1/2 kg'},
 {id: 3, eighths: 2, label: '1/4 kg'},
 {id: 4, eighths: 1, label: '1/8 kg'},
];

export function createInitialStageState(stageId) {
 switch (stageId) {
  case 'g5-pizza': return {slices: []};
  case 'g5-bridge': return {selected: []};
  case 'g5-garden': return {picked: null};
  case 'g5-bike': return {speed: 12, pickedMin: null};
  case 'g5-gate': return {bills: []};
  case 'g6-elevator': return {floor: -3, hasKey: false, steps: 0};
  case 'g6-gears': return {teeth: 0, picked: null};
  case 'g6-scale': return {placed: []};
  case 'g6-laser': return {angle: 75};
  case 'g6-vault': return {d1: 4, d2: 0, d3: 0};
  default: return {};
 }
}

export function evaluateAdventureStage(stageId, st) {
 switch (stageId) {
  case 'g5-pizza': {
   const n = (st.slices || []).length;
   if (n === 6) return {ok: true, msg: 'Chuẩn không cần chỉnh! 6/8 = 3/4 ổ bánh pizza thơm lừng đã vào hộp!'};
   if (n === 0) return {ok: false, msg: 'Em hãy bấm chọn trực tiếp các lát bánh trên khay nhé!'};
   return {ok: false, msg: n < 6 ? `Mới có ${n}/8 ổ bánh — hơi ít so với 3/4 rồi, chọn thêm nhé!` : `Đã chọn ${n}/8 ổ bánh — nhiều hơn 3/4 rồi, bấm bỏ bớt lát thừa nhé!`};
  }
  case 'g5-bridge': {
   const sel = (st.selected || []).map(i => G5_PLANKS[i]).filter(Boolean);
   if (sel.length < 2) return {ok: false, msg: 'Hãy chọn đủ 2 thanh gỗ để ghép qua khoảng hở 2,4 m nhé!'};
   const totalCm = sel.reduce((s, p) => s + p.cm, 0);
   const fmt = (totalCm / 100).toFixed(2).replace('.', ',');
   if (totalCm === 240) return {ok: true, msg: `Tuyệt vời! ${sel[0].label} + ${sel[1].label} = 2,40 m — cây cầu vừa khít để An chạy qua suối!`};
   return {ok: false, msg: totalCm < 240 ? `Tổng mới là ${fmt} m — cầu vẫn bị hụt một khúc! Bấm bỏ thanh cũ rồi thử cặp khác nhé.` : `Tổng là ${fmt} m — hơi dài quá 2,40 m nên bị kênh rồi! Thử cặp ngắn hơn chút nhé.`};
  }
  case 'g5-garden': {
   if (!st.picked) return {ok: false, msg: 'Em hãy bấm chọn 1 trong 3 mảnh ván trên lưới ô vuông nhé!'};
   if (st.picked === 'B') return {ok: true, msg: 'Chính xác! Mảnh hình thang B có diện tích (4 + 6) × 3 : 2 = 15 m² — đặt phát vừa khít lối đi!'};
   const d = G5_DECKS.find(x => x.id === st.picked);
   return {ok: false, msg: `Mảnh ${d.id} có diện tích ${d.formula} (${d.area > 15 ? 'lớn hơn 15 m² nên thiếu ván' : 'chỉ 12 m² nên chưa vừa khung 15 m²'})! Thử kiểm tra mảnh khác nhé.`};
  }
  case 'g5-bike': {
   if (st.pickedMin === null || st.pickedMin === undefined) return {ok: false, msg: 'Kéo thử thanh tốc độ rồi bấm chọn số phút đúng khi An đạp 12 km/giờ nhé!'};
   if (Number(st.pickedMin) === 12) return {ok: true, msg: 'Chuẩn xác! 2,4 : 12 = 0,2 giờ = 12 phút — An về tới cổng lúc 16:57, kịp trước cơn mưa đúng 3 phút!'};
   return {ok: false, msg: `Chưa đúng lắm (${st.pickedMin} phút)! Mẹo: chia 2,4 cho 12 được 0,2 giờ, rồi nhân 60 phút nhé.`};
  }
  case 'g5-gate': {
   const sum = (st.bills || []).reduce((s, i) => s + (G5_BILLS[i]?.val || 0), 0);
   if (sum === 120000) return {ok: true, msg: 'Cổng nhà bật mở! Giảm 20% của 150.000đ là 30.000đ ⇒ chỉ phải trả 120.000đ. An về nhà an toàn ngay lúc mưa rơi!'};
   if (sum === 0) return {ok: false, msg: 'Em hãy bấm chọn các tờ tiền bên dưới để đặt vào khay thanh toán nhé!'};
   if (sum === 150000) return {ok: false, msg: '150.000đ là giá CHƯA giảm! Quên trừ 20% (30.000đ) rồi kìa — bỏ bớt tiền thừa nhé!'};
   return {ok: false, msg: `Khay đang có ${sum.toLocaleString('vi-VN')}đ — ${sum < 120000 ? 'còn thiếu một chút' : 'hơi dư rồi'}, tính lại 150.000 − 20% nhé!`};
  }
  case 'g6-elevator': {
   if (!st.hasKey) return {ok: false, msg: `Khoan đã! Bình chưa lấy Chìa Khóa Vàng! Từ tầng −3, lên thêm 7 tầng là tầng +4 (hiện đang ở tầng ${st.floor > 0 ? '+' + st.floor : st.floor}).`};
   if (st.floor === -5) return {ok: true, msg: 'Cạch! Cửa Hầm Bí Mật tầng −5 đã mở! (−3 + 7 = +4; +4 − 9 = −5 — siêu chuẩn trục số nguyên!)'};
   return {ok: false, msg: `Đã có Chìa Khóa Vàng rồi! Từ tầng +4 xuống 9 tầng sẽ tới tầng −5 (hiện thang đang ở tầng ${st.floor > 0 ? '+' + st.floor : st.floor}).`};
  }
  case 'g6-gears': {
   if (st.picked === null || st.picked === undefined) return {ok: false, msg: 'Bấm “Quay thử” quan sát hai mũi tên đỏ rồi chọn số răng nhỏ nhất để chúng khớp lại nhé!'};
   if (Number(st.picked) === 24) return {ok: true, msg: 'Cơ chế bánh răng mở khóa! BCNN(8, 12) = 24 — quay đúng 24 răng thì bánh nhỏ quay 3 vòng, bánh lớn quay 2 vòng và khớp khít!'};
   return {ok: false, msg: `Ở ${st.picked} răng, hai mũi tên đỏ chưa cùng quay về đỉnh đâu! Bấm nút “Quay thử +4 răng” nhìn tận mắt xem mốc nào khớp nhé.`};
  }
  case 'g6-scale': {
   const sum8 = (st.placed || []).reduce((s, i) => s + (G6_WEIGHTS[i]?.eighths || 0), 0);
   if (sum8 === 10) return {ok: true, msg: 'Thanh cân thăng bằng hoàn hảo! 3/4 + 1/2 = 5/4 kg (đúng bằng 1,25 kg trên đĩa phải) — cánh cửa đá trượt mở!'};
   if (sum8 === 0) return {ok: false, msg: 'Đĩa phải đang trống! Bấm vào các quả cân đồng bên dưới để đặt lên đĩa cân nhé.'};
   return {ok: false, msg: sum8 < 10 ? `Đĩa phải mới nặng ${fmtEighths(sum8)} kg — nhẹ hơn đĩa trái (3/4 + 1/2 = 5/4 kg)! Đặt thêm quả cân nhé.` : `Đĩa phải đang nặng ${fmtEighths(sum8)} kg — nặng hơn đĩa trái (5/4 kg) rồi! Bấm gỡ bớt quả cân nhé.`};
  }
  case 'g6-laser': {
   const ang = Number(st.angle);
   if (ang === 130) return {ok: true, msg: 'BÙM! Tia laser 130° bắn trúng tâm viên pha lê! (Vì hai góc kề bù có tổng 180°: 180° − 50° = 130°!)'};
   return {ok: false, msg: ang < 130 ? `Tia laser ở ${ang}° bị lệch sang phải viên pha lê rồi! Góc kề bù với 50° phải lớn hơn nữa (180° − 50° = ?).` : `Tia laser ở ${ang}° bị lệch sang trái rồi! Giảm góc lại một chút sao cho cộng 50° bằng đúng 180° nhé.`};
  }
  case 'g6-vault': {
   const d1 = Number(st.d1), d2 = Number(st.d2), d3 = Number(st.d3);
   const val = d1 * 100 + d2 * 10 + d3;
   if (val === 495) return {ok: true, msg: 'Rương Kho Báu bật mở rực rỡ! 495 bắt đầu bằng 4, có 3 chữ số khác nhau, tận cùng 5 (chia hết cho 5), tổng 4+9+5=18 (chia hết cho 9) và là số LỚN NHẤT!'};
   if (d1 !== 4) return {ok: false, msg: 'Gợi ý của Bình nói chữ số đầu tiên phải là 4 nhé!'};
   if (d1 === d2 || d2 === d3 || d1 === d3) return {ok: false, msg: `Số ${val} bị lặp chữ số mất rồi! Cả 3 chữ số phải KHÁC NHAU nhé.`};
   if (val % 5 !== 0) return {ok: false, msg: `Số ${val} chưa chia hết cho 5 (chữ số cuối phải là 0 hoặc 5).`};
   if (val % 9 !== 0) return {ok: false, msg: `Số ${val} có tổng chữ số là ${d1 + d2 + d3}, chưa chia hết cho 9!`};
   return {ok: false, msg: `Hay lắm, ${val} chia hết cho cả 5 và 9 rồi — nhưng Bình dặn tìm số LỚN NHẤT cơ! Thử tăng hàng chục lên xem sao nhé!`};
  }
  default:
   return {ok: false, msg: 'Chặng chưa sẵn sàng.'};
 }
}

function fmtEighths(n) {
 if (n === 0) return '0';
 const gcd = (a, b) => (b ? gcd(b, a % b) : a);
 const g = gcd(n, 8);
 const num = n / g, den = 8 / g;
 return den === 1 ? String(num) : `${num}/${den}`;
}

export function loadAdventureProgress() {
 try {
  const raw = localStorage.getItem(ADVENTURE_STORAGE_KEY);
  if (raw) {
   const p = JSON.parse(raw);
   if (p && typeof p === 'object') return {completed: p.completed || {}, muted: Boolean(p.muted)};
  }
 } catch {}
 return {completed: {}, muted: false};
}

export function saveAdventureProgress(prog) {
 try { localStorage.setItem(ADVENTURE_STORAGE_KEY, JSON.stringify(prog)); } catch {}
}

let audioCtx = null;
export function playAdventureSfx(kind, muted = false) {
 if (muted || typeof window === 'undefined') return;
 const Ctx = window.AudioContext || window.webkitAudioContext;
 if (!Ctx) return;
 try {
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const now = audioCtx.currentTime;
  const playTone = (freq, start, dur, type = 'sine', vol = 0.08) => {
   const osc = audioCtx.createOscillator();
   const gain = audioCtx.createGain();
   osc.type = type;
   osc.frequency.setValueAtTime(freq, now + start);
   gain.gain.setValueAtTime(vol, now + start);
   gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
   osc.connect(gain);
   gain.connect(audioCtx.destination);
   osc.start(now + start);
   osc.stop(now + start + dur);
  };
  if (kind === 'tap') playTone(520, 0, 0.07, 'triangle', 0.05);
  else if (kind === 'key') { playTone(660, 0, 0.1, 'triangle', 0.08); playTone(880, 0.08, 0.16, 'sine', 0.08); }
  else if (kind === 'wrong') { playTone(240, 0, 0.12, 'sawtooth', 0.04); playTone(190, 0.1, 0.16, 'sawtooth', 0.04); }
  else if (kind === 'clear') { playTone(523.25, 0, 0.11, 'triangle', 0.08); playTone(659.25, 0.09, 0.11, 'triangle', 0.08); playTone(783.99, 0.18, 0.22, 'sine', 0.09); }
  else if (kind === 'win') { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.1, 0.28, 'triangle', 0.09)); }
 } catch {}
}

export function renderMamPlantSvg(clearedCount) {
 const n = Math.max(0, Math.min(5, Number(clearedCount) || 0));
 const labels = ['Hạt giống', 'Nảy mầm', 'Ra 2 lá', 'Vươn cao', 'Kết nụ', 'Nở hoa vàng!'];
 return `<div class="adv-plant-card" aria-label="Cây Mầm phát triển bậc ${n}/5">
  <svg viewBox="0 0 110 118" class="adv-plant-svg" role="img" aria-hidden="true">
   <defs>
    <linearGradient id="potGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d97b48"/><stop offset="100%" stop-color="#a85327"/></linearGradient>
    <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5cc86f"/><stop offset="100%" stop-color="#22854d"/></linearGradient>
   </defs>
   <ellipse cx="55" cy="108" rx="34" ry="6" fill="rgba(22,60,50,0.12)"/>
   <path d="M30 78 L80 78 L73 106 L37 106 Z" fill="url(#potGrad)"/>
   <rect x="26" y="72" width="58" height="9" rx="4" fill="#e58d58"/>
   <ellipse cx="55" cy="74" rx="22" ry="4" fill="#5e3c23"/>
   ${n === 0 ? '<ellipse cx="55" cy="70" rx="7" ry="4.5" fill="#9c6f3b"/>' : ''}
   ${n >= 1 ? `<path d="M55 73 Q55 ${73 - n * 9} 55 ${71 - n * 10}" stroke="#2f8f53" stroke-width="4.5" stroke-linecap="round" fill="none"/>` : ''}
   ${n >= 1 ? `<path d="M55 62 C44 58 38 50 42 46 C47 44 53 52 55 60 Z" fill="url(#leafGrad)"/>` : ''}
   ${n >= 2 ? `<path d="M55 58 C66 54 73 45 68 41 C63 39 57 48 55 56 Z" fill="url(#leafGrad)"/>` : ''}
   ${n >= 3 ? `<path d="M55 46 C42 40 36 31 41 27 C47 26 53 35 55 44 Z" fill="url(#leafGrad)"/><path d="M55 44 C68 38 74 29 69 25 C63 24 57 33 55 42 Z" fill="url(#leafGrad)"/>` : ''}
   ${n === 4 ? `<circle cx="55" cy="24" r="8" fill="#f7c948" stroke="#e09a14" stroke-width="2"/>` : ''}
   ${n >= 5 ? `<g class="adv-bloom">
     <circle cx="55" cy="12" r="7" fill="#ffd84d"/><circle cx="65" cy="19" r="7" fill="#ffd84d"/><circle cx="61" cy="30" r="7" fill="#ffd84d"/><circle cx="49" cy="30" r="7" fill="#ffd84d"/><circle cx="45" cy="19" r="7" fill="#ffd84d"/>
     <circle cx="55" cy="22" r="7" fill="#e67e22"/>
     <text x="16" y="22" font-size="12">✨</text><text x="82" y="26" font-size="12">✨</text>
   </g>` : ''}
  </svg>
  <div class="adv-plant-meta"><small>CÂY MẦM · ${n}/5</small><strong>${labels[n]}</strong></div>
 </div>`;
}

export function renderMapSvg(mission, clearedCount, activeIdx) {
 const isRain = mission.theme === 'rain';
 const stops = mission.stops;
 const pos = Math.min(stops.length - 1, Math.max(0, clearedCount));
 const xs = [52, 162, 272, 382, 492, 602];
 const ys = isRain ? [86, 56, 86, 54, 82, 58] : [78, 52, 84, 52, 82, 56];
 const pathD = xs.map((x, i) => `${i === 0 ? 'M' : 'L'} ${x} ${ys[i]}`).join(' ');
 const bg = isRain ? 'linear-gradient(180deg,#d8eefc 0%,#eef7ec 100%)' : 'linear-gradient(180deg,#251f3c 0%,#3a2e5c 100%)';
 const textColor = isRain ? '#1b3c31' : '#f4ecd8';
 const doneStroke = isRain ? '#2e9e60' : '#f4c150';
 const baseStroke = isRain ? '#b7d4c6' : '#5e4f88';
 const heroX = xs[pos], heroY = ys[pos] - 22;
 return `<div class="adv-map-wrap" style="background:${bg}">
  <svg viewBox="0 0 656 124" class="adv-map-svg" role="img" aria-label="Bản đồ hành trình 5 chặng">
   ${isRain
    ? `<g opacity="0.72"><ellipse cx="120" cy="22" rx="28" ry="10" fill="#fff"/><ellipse cx="140" cy="24" rx="20" ry="8" fill="#fff"/><ellipse cx="480" cy="20" rx="34" ry="11" fill="#c7d8e8"/><ellipse cx="505" cy="24" rx="22" ry="9" fill="#b4c8dc"/></g>`
    : `<g opacity="0.65"><circle cx="95" cy="18" r="2" fill="#ffe694"/><circle cx="220" cy="22" r="2.5" fill="#ffe694"/><circle cx="340" cy="14" r="2" fill="#ffe694"/><circle cx="465" cy="20" r="2.5" fill="#ffe694"/><circle cx="570" cy="16" r="2" fill="#ffe694"/></g>`}
   <path d="${pathD}" fill="none" stroke="${baseStroke}" stroke-width="6" stroke-dasharray="10 7" stroke-linecap="round"/>
   ${pos > 0 ? `<path d="${xs.slice(0, pos + 1).map((x, i) => `${i === 0 ? 'M' : 'L'} ${x} ${ys[i]}`).join(' ')}" fill="none" stroke="${doneStroke}" stroke-width="6" stroke-linecap="round"/>` : ''}
   ${stops.map((lbl, i) => {
    const done = i <= clearedCount && i > 0;
    const isCur = i === activeIdx + 1 && clearedCount < 5;
    const fill = i === 0 ? '#2b7a57' : done ? doneStroke : isCur ? '#f59e0b' : (isRain ? '#ffffff' : '#4a3d72');
    return `<g>
     <circle cx="${xs[i]}" cy="${ys[i]}" r="${isCur ? 14 : 11}" fill="${fill}" stroke="${isRain ? '#1d4d3a' : '#ffe694'}" stroke-width="2.5"/>
     <text x="${xs[i]}" y="${ys[i] + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${done || i === 0 || isCur ? '#fff' : textColor}">${i === 0 ? '⚑' : done ? '✓' : i}</text>
     <text x="${xs[i]}" y="${ys[i] + 27}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${textColor}">${lbl}</text>
    </g>`;
   }).join('')}
   <g class="adv-hero-pin" transform="translate(${heroX},${heroY})">
    <circle cx="0" cy="0" r="13" fill="#ff7b54" stroke="#fff" stroke-width="2.5"/>
    <text x="0" y="4.5" text-anchor="middle" font-size="13">${isRain ? '🚲' : '🧭'}</text>
   </g>
  </svg>
 </div>`;
}

function renderStageScene(stageId, st, cleared) {
 if (stageId === 'g5-pizza') {
  const chosen = new Set(st.slices || []);
  const cx = 150, cy = 122, r = 92;
  const slicesSvg = Array.from({length: 8}, (_, i) => {
   const a0 = (i * 45 - 90) * Math.PI / 180;
   const a1 = ((i + 1) * 45 - 90) * Math.PI / 180;
   const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0);
   const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1);
   const mid = ((i + 0.5) * 45 - 90) * Math.PI / 180;
   const px = cx + r * 0.58 * Math.cos(mid), py = cy + r * 0.58 * Math.sin(mid);
   const active = chosen.has(i);
   const fill = active ? '#f6b83b' : '#f4ead8';
   const crust = active ? '#cf7b27' : '#d6c3a5';
   return `<g class="adv-click-svg" data-adv-action="pizza-slice" data-adv-val="${i}" role="button" tabindex="0" aria-label="Lát bánh số ${i + 1}">
    <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="${crust}" stroke-width="4"/>
    ${active ? `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="#d94e34"/><circle cx="${(cx + r * 0.34 * Math.cos(mid)).toFixed(1)}" cy="${(cy + r * 0.34 * Math.sin(mid)).toFixed(1)}" r="4" fill="#3a9d5d"/>` : `<text x="${px.toFixed(1)}" y="${(py + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#8b775b">1/8</text>`}
   </g>`;
  }).join('');
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 300 245" class="adv-scene-svg" aria-label="Khay bánh pizza 8 lát">
    <circle cx="150" cy="122" r="106" fill="#fffaf0" stroke="#e2d2b7" stroke-width="4"/>
    ${slicesSvg}
    <text x="150" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="#1e4637">Bấm trực tiếp lên từng lát bánh để chọn hoặc bỏ</text>
   </svg>
   <div class="adv-controls-panel">
    <div class="adv-readout"><span>Đang chọn trong hộp:</span><strong>${chosen.size} / 8 ổ bánh</strong><small>Mục tiêu mẹ dặn: <b>3/4 ổ bánh</b></small></div>
    <div class="adv-btn-row">
     <button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>📦 Đóng hộp &amp; kiểm tra</button>
     <button type="button" class="button secondary" data-adv-action="reset-stage" ${cleared ? 'disabled' : ''}>↺ Chọn lại</button>
    </div>
   </div>
  </div>`;
 }

 if (stageId === 'g5-bridge') {
  const sel = st.selected || [];
  const totalCm = sel.reduce((s, i) => s + (G5_PLANKS[i]?.cm || 0), 0);
  const gapPx = 220;
  const filledPx = Math.min(265, Math.round((totalCm / 240) * gapPx));
  const exact = totalCm === 240 && sel.length === 2;
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 420 200" class="adv-scene-svg" aria-label="Cây cầu gỗ bắc qua suối rộng 2,4m">
    <rect x="0" y="0" width="420" height="200" rx="14" fill="#dff3ff"/>
    <rect x="0" y="138" width="420" height="62" fill="#4aa7e0"/>
    <path d="M0 156 Q45 148 90 156 T180 156 T270 156 T360 156 T420 156" stroke="#89d0fa" stroke-width="3" fill="none"/>
    <rect x="0" y="108" width="100" height="92" fill="#5aa864"/><rect x="320" y="108" width="100" height="92" fill="#5aa864"/>
    <rect x="0" y="102" width="100" height="12" fill="#8b5a2b"/><rect x="320" y="102" width="100" height="12" fill="#8b5a2b"/>
    <line x1="100" y1="76" x2="320" y2="76" stroke="#1e4637" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="210" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#1e4637">Khoảng hở cầu: 2,40 m</text>
    ${sel.length > 0 ? `<rect x="100" y="101" width="${filledPx}" height="14" rx="3" fill="${exact ? '#2f9e5b' : totalCm > 240 ? '#d9534f' : '#d68a38'}" stroke="#5b3414" stroke-width="2"/>` : ''}
    <text x="${exact ? 348 : 54}" y="94" text-anchor="middle" font-size="28">${exact ? '🏃‍♂️✨' : '🧍‍♂️'}</text>
    <rect x="102" y="117" width="216" height="22" rx="11" fill="rgba(18,54,43,0.88)"/>
    <text x="210" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">Độ dài đã ghép: ${(totalCm / 100).toFixed(2).replace('.', ',')} m ${exact ? '✓ Vừa khít!' : ''}</text>
   </svg>
   <div class="adv-controls-panel">
    <div class="adv-readout"><span>Chọn đúng 2 thanh gỗ (${sel.length}/2):</span><strong>${(totalCm / 100).toFixed(2).replace('.', ',')} m / 2,40 m</strong></div>
    <div class="adv-plank-grid">${G5_PLANKS.map(p => {
     const on = sel.includes(p.id);
     return `<button type="button" class="adv-tile-btn ${on ? 'is-on' : ''}" data-adv-action="bridge-plank" data-adv-val="${p.id}" ${cleared ? 'disabled' : ''}>🪵 ${p.label}</button>`;
    }).join('')}</div>
    <div class="adv-btn-row"><button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>🌉 Thử đi qua cầu</button></div>
   </div>
  </div>`;
 }

 if (stageId === 'g5-garden') {
  const p = st.picked;
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 430 215" class="adv-scene-svg" aria-label="Ba mảnh ván trên lưới ô vuông 1m x 1m">
    <rect x="0" y="0" width="430" height="215" rx="14" fill="#f3f9ef"/>
    <g stroke="#d8e7d3" stroke-width="1">${Array.from({length: 21}, (_, i) => `<line x1="${i * 21}" y1="0" x2="${i * 21}" y2="215"/>`).join('')}${Array.from({length: 11}, (_, i) => `<line x1="0" y1="${i * 21}" x2="430" y2="${i * 21}"/>`).join('')}</g>
    <g class="adv-click-svg" data-adv-action="garden-pick" data-adv-val="A">
     <rect x="21" y="42" width="105" height="84" rx="4" fill="${p === 'A' ? '#f59e0b' : '#b7d8b0'}" stroke="#21553f" stroke-width="3"/>
     <text x="73" y="80" text-anchor="middle" font-size="14" font-weight="800" fill="#173a2c">Mảnh A</text>
     <text x="73" y="98" text-anchor="middle" font-size="11.5" fill="#173a2c">5 m × 4 m</text>
    </g>
    <g class="adv-click-svg" data-adv-action="garden-pick" data-adv-val="B">
     <polygon points="189,42 273,42 294,105 168,105" fill="${p === 'B' ? '#2e9e60' : '#b7d8b0'}" stroke="#21553f" stroke-width="3"/>
     <text x="231" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="${p === 'B' ? '#fff' : '#173a2c'}">Mảnh B</text>
     <text x="231" y="93" text-anchor="middle" font-size="11" fill="${p === 'B' ? '#fff' : '#173a2c'}">Đáy 4m &amp; 6m · Cao 3m</text>
    </g>
    <g class="adv-click-svg" data-adv-action="garden-pick" data-adv-val="C">
     <polygon points="315,126 420,126 367,42" fill="${p === 'C' ? '#f59e0b' : '#b7d8b0'}" stroke="#21553f" stroke-width="3"/>
     <text x="367" y="102" text-anchor="middle" font-size="14" font-weight="800" fill="#173a2c">Mảnh C</text>
     <text x="367" y="118" text-anchor="middle" font-size="11" fill="#173a2c">Đáy 6m · Cao 4m</text>
    </g>
    <text x="215" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="#1e4637">Mục tiêu: Chọn mảnh có diện tích đúng bằng 15 m²</text>
   </svg>
   <div class="adv-controls-panel">
    <div class="adv-plank-grid">${G5_DECKS.map(d => `<button type="button" class="adv-tile-btn ${p === d.id ? 'is-on' : ''}" data-adv-action="garden-pick" data-adv-val="${d.id}" ${cleared ? 'disabled' : ''}><b>${d.name}</b><small>${d.dims}</small></button>`).join('')}</div>
    <div class="adv-btn-row"><button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>🪵 Đặt mảnh ván này</button></div>
   </div>
  </div>`;
 }

 if (stageId === 'g5-bike') {
  const v = Number(st.speed || 12);
  const mins = Math.round((2.4 / v) * 60);
  const arriveM = 45 + mins;
  const arrStr = arriveM < 60 ? `16:${String(arriveM).padStart(2, '0')}` : `17:${String(arriveM - 60).padStart(2, '0')}`;
  const safe = arriveM <= 60;
  const bikeX = Math.min(345, Math.max(55, Math.round(55 + ((v - 6) / 12) * 280)));
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 420 190" class="adv-scene-svg" aria-label="Mô phỏng tốc độ xe đạp An chạy mưa">
    <rect x="0" y="0" width="420" height="190" rx="14" fill="${safe ? '#e2f4ff' : '#dce2ec'}"/>
    <rect x="0" y="132" width="420" height="58" fill="#6d7873"/>
    <line x1="15" y1="160" x2="405" y2="160" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
    <text x="380" y="120" text-anchor="middle" font-size="34">🏠</text>
    <text x="${bikeX}" y="128" text-anchor="middle" font-size="32">🚲</text>
    <rect x="12" y="12" width="228" height="48" rx="10" fill="#fff" stroke="#21553f" stroke-width="2"/>
    <text x="126" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="#1e4637">Thử nghiệm tốc độ: ${v} km/giờ</text>
    <text x="126" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="${safe ? '#1f844c' : '#c0392b'}">Dự kiến về lúc ${arrStr} (${safe ? 'Kịp!' : 'Bị ướt mưa!'})</text>
    <text x="210" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Quãng đường còn lại: 2,4 km · Xuất phát 16:45 · Mưa lúc 17:00</text>
   </svg>
   <div class="adv-controls-panel">
    <label class="adv-slider-box"><span>🎚 Kéo thử tốc độ xe đạp: <b>${v} km/giờ</b></span><input type="range" min="6" max="18" step="2" value="${v}" data-adv-slider="bike-speed"></label>
    <div class="adv-readout"><span>Chốt câu trả lời: Nếu An đạp đều <b>12 km/giờ</b> trên <b>2,4 km</b> thì mất bao nhiêu phút?</span></div>
    <div class="adv-choice-row">${[10, 12, 15, 20].map(m => `<button type="button" class="adv-tile-btn ${Number(st.pickedMin) === m ? 'is-on' : ''}" data-adv-action="bike-min" data-adv-val="${m}" ${cleared ? 'disabled' : ''}>${m} phút</button>`).join('')}</div>
    <div class="adv-btn-row"><button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>🚴 Xuất phát về nhà!</button></div>
   </div>
  </div>`;
 }

 if (stageId === 'g5-gate') {
  const chosen = new Set(st.bills || []);
  const total = [...chosen].reduce((s, i) => s + (G5_BILLS[i]?.val || 0), 0);
  return `<div class="adv-stage-grid">
   <div class="adv-receipt-card">
    <div class="adv-receipt-head">🧾 HÓA ĐƠN SIÊU THỊ MINI</div>
    <div class="adv-receipt-row"><span>Giỏ bánh &amp; sữa:</span><b>150.000đ</b></div>
    <div class="adv-receipt-row is-discount"><span>Giảm giá hôm nay:</span><b>− 20%</b></div>
    <div class="adv-receipt-row is-total"><span>Khay tiền em chọn:</span><strong>${total.toLocaleString('vi-VN')}đ</strong></div>
    <p class="small" style="margin:8px 0 0">Bấm chọn các tờ tiền bên phải để đặt đúng số tiền sau giảm giá vào khay!</p>
   </div>
   <div class="adv-controls-panel">
    <div class="adv-bill-grid">${G5_BILLS.map(b => {
     const on = chosen.has(b.id);
     return `<button type="button" class="adv-bill-btn ${on ? 'is-on' : ''}" style="--bill-c:${b.color}" data-adv-action="gate-bill" data-adv-val="${b.id}" ${cleared ? 'disabled' : ''}>💵 ${b.label}${on ? ' ✓' : ''}</button>`;
    }).join('')}</div>
    <div class="adv-btn-row">
     <button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>🏡 Thanh toán &amp; Mở cổng nhà</button>
     <button type="button" class="button secondary" data-adv-action="reset-stage" ${cleared ? 'disabled' : ''}>↺ Bỏ tiền ra</button>
    </div>
   </div>
  </div>`;
 }

 if (stageId === 'g6-elevator') {
  const fl = Number(st.floor);
  const floors = [6, 5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5, -6];
  const yFor = f => 20 + (6 - f) * 16;
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 360 236" class="adv-scene-svg" aria-label="Trục số thang máy hầm ngầm từ tầng +6 đến -6">
    <rect x="0" y="0" width="360" height="236" rx="14" fill="#1e1b33"/>
    <rect x="78" y="12" width="88" height="212" rx="8" fill="#2f2a4c" stroke="#625794" stroke-width="2"/>
    ${floors.map(f => {
     const y = yFor(f);
     return `<line x1="56" y1="${y}" x2="184" y2="${y}" stroke="${f === 0 ? '#f4c150' : '#4a4173'}" stroke-width="${f === 0 ? 2 : 1}"/>
      <text x="48" y="${y + 4}" text-anchor="end" font-size="11" font-weight="${f === fl ? 800 : 600}" fill="${f === fl ? '#ffd84d' : '#c9c2e8'}">${f > 0 ? '+' + f : f}</text>`;
    }).join('')}
    <text x="196" y="${yFor(4) + 5}" font-size="12" font-weight="700" fill="${st.hasKey ? '#6be09a' : '#ffd84d'}">${st.hasKey ? '✓ Đã lấy chìa (+4)' : '🔑 Chìa khóa (+4)'}</text>
    <text x="196" y="${yFor(-5) + 5}" font-size="12" font-weight="700" fill="#9bd5ff">🚪 Cửa hầm (?)</text>
    <g transform="translate(94,${yFor(fl) - 10})">
     <rect x="0" y="0" width="56" height="18" rx="4" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
     <text x="28" y="13" text-anchor="middle" font-size="11" font-weight="800" fill="#1e1b33">Bình ${st.hasKey ? '🔑' : ''}</text>
    </g>
   </svg>
   <div class="adv-controls-panel">
    <div class="adv-readout"><span>Vị trí thang máy:</span><strong>Tầng ${fl > 0 ? '+' + fl : fl}</strong><small>Trạng thái: ${st.hasKey ? '🔑 Đã có Chìa Khóa Vàng! Giờ xuống 9 tầng nhé.' : 'Đang tìm Chìa Khóa Vàng (từ −3 lên 7 tầng).'}</small></div>
    <div class="adv-choice-row">
     <button type="button" class="adv-tile-btn" data-adv-action="elev-move" data-adv-val="1" ${cleared ? 'disabled' : ''}>▲ Lên 1</button>
     <button type="button" class="adv-tile-btn" data-adv-action="elev-move" data-adv-val="3" ${cleared ? 'disabled' : ''}>▲ Lên 3</button>
     <button type="button" class="adv-tile-btn" data-adv-action="elev-move" data-adv-val="-1" ${cleared ? 'disabled' : ''}>▼ Xuống 1</button>
     <button type="button" class="adv-tile-btn" data-adv-action="elev-move" data-adv-val="-3" ${cleared ? 'disabled' : ''}>▼ Xuống 3</button>
    </div>
    <div class="adv-btn-row">
     <button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>🚪 Mở Cửa Hầm tại tầng này</button>
     <button type="button" class="button secondary" data-adv-action="reset-stage" ${cleared ? 'disabled' : ''}>↺ Về tầng −3</button>
    </div>
   </div>
  </div>`;
 }

 if (stageId === 'g6-gears') {
  const teeth = Number(st.teeth || 0);
  const rotA = (teeth * 360) / 8;
  const rotB = -(teeth * 360) / 12;
  const aligned = teeth > 0 && teeth % 24 === 0;
  const gearPath = (n, rOut, rIn) => {
   let d = '';
   for (let i = 0; i < n; i++) {
    const a0 = (i * 2 * Math.PI) / n, a1 = ((i + 0.35) * 2 * Math.PI) / n, a2 = ((i + 0.5) * 2 * Math.PI) / n, a3 = ((i + 0.85) * 2 * Math.PI) / n;
    d += `${i === 0 ? 'M' : 'L'} ${(rIn * Math.cos(a0)).toFixed(1)} ${(rIn * Math.sin(a0)).toFixed(1)} L ${(rOut * Math.cos(a1)).toFixed(1)} ${(rOut * Math.sin(a1)).toFixed(1)} L ${(rOut * Math.cos(a2)).toFixed(1)} ${(rOut * Math.sin(a2)).toFixed(1)} L ${(rIn * Math.cos(a3)).toFixed(1)} ${(rIn * Math.sin(a3)).toFixed(1)} `;
   }
   return d + 'Z';
  };
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 400 215" class="adv-scene-svg" aria-label="Hai bánh răng 8 răng và 12 răng khớp nhau">
    <rect x="0" y="0" width="400" height="215" rx="14" fill="#231f3b"/>
    <g transform="translate(132,108) rotate(${rotA})">
     <path d="${gearPath(8, 56, 44)}" fill="#e5a93c" stroke="#fff3cf" stroke-width="2"/>
     <circle cx="0" cy="0" r="14" fill="#231f3b"/>
     <polygon points="48,-6 62,0 48,6" fill="#ff4d4d"/>
    </g>
    <g transform="translate(262,108) rotate(${rotB})">
     <path d="${gearPath(12, 76, 63)}" fill="#5ea3d6" stroke="#dff2ff" stroke-width="2"/>
     <circle cx="0" cy="0" r="18" fill="#231f3b"/>
     <polygon points="-66,-6 -80,0 -66,6" fill="#ff4d4d"/>
    </g>
    <text x="132" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#ffd84d">Bánh nhỏ: 8 răng</text>
    <text x="262" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#9bd5ff">Bánh lớn: 12 răng</text>
    <text x="200" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="${aligned ? '#6be09a' : '#fff'}">Đã quay: ${teeth} răng ${aligned ? '— ✨ KHỚP KHÍT!' : ''}</text>
   </svg>
   <div class="adv-controls-panel">
    <div class="adv-btn-row" style="margin-bottom:10px">
     <button type="button" class="button secondary" data-adv-action="gear-spin" data-adv-val="4">⚙ Quay thử +4 răng</button>
     <button type="button" class="button secondary" data-adv-action="gear-reset">↺ Đặt lại 0</button>
    </div>
    <div class="adv-readout"><span>Chốt mật mã: Quay ít nhất bao nhiêu răng để hai mũi tên đỏ gặp nhau lại?</span></div>
    <div class="adv-choice-row">${[16, 20, 24, 36].map(v => `<button type="button" class="adv-tile-btn ${Number(st.picked) === v ? 'is-on' : ''}" data-adv-action="gear-pick" data-adv-val="${v}" ${cleared ? 'disabled' : ''}>${v} răng</button>`).join('')}</div>
    <div class="adv-btn-row"><button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>🔓 Mở khóa Bánh Răng</button></div>
   </div>
  </div>`;
 }

 if (stageId === 'g6-scale') {
  const placed = new Set(st.placed || []);
  const right8 = [...placed].reduce((s, i) => s + (G6_WEIGHTS[i]?.eighths || 0), 0);
  const diff = right8 - 10; // left is 3/4 + 1/2 = 10/8
  const tilt = Math.max(-14, Math.min(14, diff * 2.2));
  const balanced = diff === 0;
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 400 215" class="adv-scene-svg" aria-label="Chiếc cân cổ cân bằng phân số">
    <rect x="0" y="0" width="400" height="215" rx="14" fill="#241e38"/>
    <polygon points="180,190 220,190 206,86 194,86" fill="#9c7c48"/>
    <rect x="148" y="188" width="104" height="12" rx="4" fill="#c7a161"/>
    <g transform="translate(200,88) rotate(${tilt.toFixed(1)})">
     <rect x="-135" y="-5" width="270" height="10" rx="5" fill="${balanced ? '#4ad288' : '#e6bd6b'}"/>
     <line x1="-115" y1="5" x2="-115" y2="52" stroke="#d8c39b" stroke-width="2.5"/>
     <line x1="115" y1="5" x2="115" y2="52" stroke="#d8c39b" stroke-width="2.5"/>
     <path d="M -155 52 Q -115 72 -75 52 Z" fill="#c7a161"/>
     <path d="M 75 52 Q 115 72 155 52 Z" fill="#c7a161"/>
     <rect x="-143" y="24" width="28" height="28" rx="6" fill="#9b72f2" stroke="#fff" stroke-width="1.5"/>
     <text x="-129" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">3/4</text>
     <rect x="-110" y="28" width="26" height="24" rx="6" fill="#5cc3f2" stroke="#fff" stroke-width="1.5"/>
     <text x="-97" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e1b33">1/2</text>
     <text x="115" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="${balanced ? '#6be09a' : '#ffe694'}">${fmtEighths(right8)} kg</text>
    </g>
    <circle cx="200" cy="88" r="8" fill="#fff"/>
    <text x="200" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="${balanced ? '#6be09a' : '#f4ecd8'}">${balanced ? '✨ THĂNG BẰNG HOÀN HẢO!' : diff < 0 ? '⬅ Đĩa trái đang nặng hơn' : 'Đĩa phải đang nặng hơn ➡'}</text>
   </svg>
   <div class="adv-controls-panel">
    <div class="adv-readout"><span>Đĩa trái: <b>3/4 + 1/2 kg</b></span><strong>Đĩa phải: ${fmtEighths(right8)} kg</strong></div>
    <div class="adv-plank-grid">${G6_WEIGHTS.map(w => {
     const on = placed.has(w.id);
     return `<button type="button" class="adv-tile-btn ${on ? 'is-on' : ''}" data-adv-action="scale-weight" data-adv-val="${w.id}" ${cleared ? 'disabled' : ''}>⚖ ${w.label}${on ? ' ✓' : ''}</button>`;
    }).join('')}</div>
    <div class="adv-btn-row"><button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>⚖ Kiểm tra thăng bằng</button></div>
   </div>
  </div>`;
 }

 if (stageId === 'g6-laser') {
  const ang = Number(st.angle || 75);
  const cx = 200, cy = 175, rad = 130;
  const toXY = deg => {
   const r = (deg * Math.PI) / 180;
   return [cx + rad * Math.cos(r), cy - rad * Math.sin(r)];
  };
  const [px, py] = toXY(50);
  const [tx, ty] = toXY(130);
  const [lx, ly] = toXY(ang);
  const hit = ang === 130;
  return `<div class="adv-stage-grid">
   <svg viewBox="0 0 400 205" class="adv-scene-svg" aria-label="Thước đo góc chiếu tia laser 0 đến 180 độ">
    <rect x="0" y="0" width="400" height="205" rx="14" fill="#18152b"/>
    <path d="M 70 175 A 130 130 0 0 1 330 175 Z" fill="rgba(255,255,255,0.06)" stroke="#7c71b0" stroke-width="2"/>
    <line x1="40" y1="175" x2="360" y2="175" stroke="#c9c2e8" stroke-width="3"/>
    <path d="M 248 175 A 48 48 0 0 0 ${(cx + 48 * Math.cos(50 * Math.PI / 180)).toFixed(1)} ${(cy - 48 * Math.sin(50 * Math.PI / 180)).toFixed(1)}" fill="none" stroke="#f59e0b" stroke-width="4"/>
    <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#f59e0b" stroke-width="4" stroke-dasharray="7 5"/>
    <text x="268" y="152" font-size="12" font-weight="800" fill="#ffd84d">50°</text>
    <text x="${(px + 10).toFixed(1)}" y="${(py - 4).toFixed(1)}" font-size="11.5" font-weight="700" fill="#ffd84d">Cột đá</text>
    <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="15" fill="${hit ? '#6be09a' : '#a855f7'}" stroke="#fff" stroke-width="2.5"/>
    <text x="${tx.toFixed(1)}" y="${(ty + 5).toFixed(1)}" text-anchor="middle" font-size="14">💎</text>
    <line x1="${cx}" y1="${cy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="${hit ? '#6be09a' : '#ff4d6d'}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="9" fill="#fff"/>
    <text x="200" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="${hit ? '#6be09a' : '#ff8fa3'}">Góc tia laser hiện tại: ${ang}° ${hit ? '— 💎 TRÚNG TÂM!' : ''}</text>
   </svg>
   <div class="adv-controls-panel">
    <div class="adv-readout"><span>Xoay tia laser đến góc kề bù với 50°:</span><strong>${ang}°</strong></div>
    <div class="adv-choice-row">
     <button type="button" class="adv-tile-btn" data-adv-action="laser-turn" data-adv-val="-15" ${cleared ? 'disabled' : ''}>↺ −15°</button>
     <button type="button" class="adv-tile-btn" data-adv-action="laser-turn" data-adv-val="-5" ${cleared ? 'disabled' : ''}>↺ −5°</button>
     <button type="button" class="adv-tile-btn" data-adv-action="laser-turn" data-adv-val="5" ${cleared ? 'disabled' : ''}>↻ +5°</button>
     <button type="button" class="adv-tile-btn" data-adv-action="laser-turn" data-adv-val="15" ${cleared ? 'disabled' : ''}>↻ +15°</button>
    </div>
    <div class="adv-btn-row"><button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>⚡ Bắn tia kích hoạt pha lê</button></div>
   </div>
  </div>`;
 }

 if (stageId === 'g6-vault') {
  const {d1, d2, d3} = st;
  const val = d1 * 100 + d2 * 10 + d3;
  const rStart = d1 === 4;
  const rDistinct = d1 !== d2 && d2 !== d3 && d1 !== d3;
  const rDiv5 = val % 5 === 0;
  const rDiv9 = (d1 + d2 + d3) % 9 === 0;
  return `<div class="adv-stage-grid">
   <div class="adv-vault-box">
    <div class="adv-vault-title">🔐 Ổ KHÓA RƯƠNG KHO BÁU</div>
    <div class="adv-dials">
     ${[['d1', d1, 'Hàng trăm'], ['d2', d2, 'Hàng chục'], ['d3', d3, 'Đơn vị']].map(([k, v, lbl]) => `<div class="adv-dial">
      <small>${lbl}</small>
      <button type="button" class="adv-dial-btn" data-adv-action="vault-dial" data-adv-val="${k}:1" ${cleared ? 'disabled' : ''} aria-label="Tăng ${lbl}">▲</button>
      <strong>${v}</strong>
      <button type="button" class="adv-dial-btn" data-adv-action="vault-dial" data-adv-val="${k}:-1" ${cleared ? 'disabled' : ''} aria-label="Giảm ${lbl}">▼</button>
     </div>`).join('')}
    </div>
    <div class="adv-rule-pills">
     <span class="adv-rule-pill ${rStart ? 'is-pass' : ''}">${rStart ? '✓' : '○'} Bắt đầu bằng 4</span>
     <span class="adv-rule-pill ${rDistinct ? 'is-pass' : ''}">${rDistinct ? '✓' : '○'} 3 chữ số khác nhau</span>
     <span class="adv-rule-pill ${rDiv5 ? 'is-pass' : ''}">${rDiv5 ? '✓' : '○'} Chia hết cho 5</span>
     <span class="adv-rule-pill ${rDiv9 ? 'is-pass' : ''}">${rDiv9 ? '✓' : '○'} Chia hết cho 9 (tổng = ${d1 + d2 + d3})</span>
    </div>
   </div>
   <div class="adv-controls-panel">
    <div class="adv-readout"><span>Mật mã đang xoay:</span><strong>${d1}${d2}${d3}</strong><small>Nhớ tìm số <b>LỚN NHẤT</b> thỏa cả 4 đèn xanh nhé!</small></div>
    <div class="adv-btn-row"><button type="button" class="button" data-adv-action="check" ${cleared ? 'disabled' : ''}>🗝 Mở Rương Kho Báu!</button></div>
   </div>
  </div>`;
 }
 return '';
}

export function renderAdventureBanner(grade) {
 const m = ADVENTURE_MISSIONS[grade];
 if (!m) return '';
 const prog = loadAdventureProgress();
 const done = prog.completed?.[m.id];
 return `<article class="adv-entry-banner adv-theme-${m.theme}">
  <div class="adv-entry-body">
   <span class="adv-entry-pill">✨ MỚI · CHẾ ĐỘ PHIÊU LƯU TƯƠNG TÁC</span>
   <h2>${m.theme === 'rain' ? '🚲' : '🧭'} ${m.title}</h2>
   <p>${m.heroLine}</p>
   <div class="adv-entry-actions">
    <a class="button adv-play-btn" href="#adventure/${grade}">${done ? '▶ Chơi lại nhiệm vụ này' : '▶ Bắt đầu Phiêu lưu ngay (5 phút)'}</a>
    ${done ? `<span class="adv-done-tag">✓ Đã hoàn thành · ${done.stars || 5}/5 ⭐</span>` : '<span class="adv-entry-meta">🌱 Thao tác trực tiếp trên hình động · Nuôi Cây Mầm nở hoa</span>'}
   </div>
  </div>
  ${renderMamPlantSvg(done ? 5 : 1)}
 </article>`;
}

export function renderAdventureSession(grade, session) {
 const m = ADVENTURE_MISSIONS[grade];
 if (!m) return `<p class="warning">Chế độ Phiêu lưu Pilot hiện có sẵn cho Lớp 5 và Lớp 6.</p><p><a href="#adventure/5">Mở Phiêu lưu Lớp 5 →</a> · <a href="#adventure/6">Mở Phiêu lưu Lớp 6 →</a></p>`;
 const clearedCount = session.cleared.filter(Boolean).length;
 const allDone = clearedCount === m.stages.length;
 const idx = session.stageIndex;
 const stage = m.stages[idx];
 const stageState = session.states[stage.id];
 const isCleared = Boolean(session.cleared[idx]);
 const otherGrade = grade === 5 ? 6 : 5;

 if (allDone && session.showVictory) {
  return `<div class="adv-shell adv-theme-${m.theme}">
   <div class="adv-topbar">
    <a class="back-link" href="#grade/${grade}">← Về Lộ trình Toán Lớp ${grade}</a>
    <div class="adv-topbar-right">
     <a class="button secondary" href="#adventure/${otherGrade}">Thử màn Lớp ${otherGrade} →</a>
     <button type="button" class="adv-mute-btn" data-adv-action="toggle-mute">${session.muted ? '🔇 Đang tắt tiếng' : '🔊 Âm thanh bật'}</button>
    </div>
   </div>
   <section class="adv-victory-card">
    <div class="adv-victory-head">
     ${renderMamPlantSvg(5)}
     <div>
      <span class="adv-entry-pill">🎉 HOÀN THÀNH NHIỆM VỤ · ${m.rewardBadge}</span>
      <h1>Xuất sắc! Em đã giúp ${m.characters} vượt qua cả 5 chặng!</h1>
      <p><b>Cây Mầm đã nở hoa vàng rực rỡ!</b> Chuỗi giải chuẩn ngay lần đầu (Combo): <b>${session.firstTryCount}/5 chặng</b> · Không ảnh hưởng điểm bài kiểm tra chính khóa.</p>
      <div class="adv-btn-row">
       <button type="button" class="button" data-adv-action="replay-mission">↻ Chơi lại từ đầu</button>
       <a class="button secondary" href="#adventure/${otherGrade}">Chơi thử Phiêu lưu Lớp ${otherGrade} →</a>
       <a class="button secondary" href="#grade/${grade}">Về Lộ trình Toán Lớp ${grade}</a>
      </div>
     </div>
    </div>
    ${renderMapSvg(m, 5, 5)}
    <div class="adv-recap-box">
     <h2>📚 Em vừa dùng 5 bí kíp Toán Lớp ${grade} nào để phá đảo?</h2>
     <div class="adv-recap-grid">${m.stages.map((st, i) => `<a class="adv-recap-item" href="#${st.lessonRef}">
      <span class="adv-recap-no">Chặng ${i + 1}</span>
      <strong>${st.skillTitle}</strong>
      <small>Ôn lại: ${st.lessonLabel} →</small>
     </a>`).join('')}</div>
    </div>
   </section>
  </div>`;
 }

 return `<div class="adv-shell adv-theme-${m.theme}">
  <div class="adv-topbar">
   <a class="back-link" href="#grade/${grade}">← Về Lộ trình Toán Lớp ${grade}</a>
   <div class="adv-topbar-right">
    <span class="adv-combo-pill">🔥 Combo: ${session.combo}</span>
    <a class="button secondary" href="#adventure/${otherGrade}">Đổi sang Lớp ${otherGrade}</a>
    <button type="button" class="adv-mute-btn" data-adv-action="toggle-mute">${session.muted ? '🔇 Tắt tiếng' : '🔊 Tiếng bật'}</button>
   </div>
  </div>
  <section class="adv-hud">
   <div class="adv-hud-text">
    <span class="adv-entry-pill">${m.badge}</span>
    <h1>${m.title}</h1>
    <div class="adv-stage-tabs" role="tablist" aria-label="Các chặng phiêu lưu">${m.stages.map((st, i) => `<button type="button" class="adv-stage-tab ${i === idx ? 'is-active' : ''} ${session.cleared[i] ? 'is-done' : ''}" data-adv-action="goto-stage" data-adv-val="${i}">${session.cleared[i] ? '✓ ' : ''}Chặng ${i + 1}</button>`).join('')}</div>
   </div>
   ${renderMamPlantSvg(clearedCount)}
  </section>
  ${renderMapSvg(m, clearedCount, idx)}
  <section class="adv-stage-card">
   <div class="adv-dialogue-bar">
    <span class="adv-avatar">${stage.speaker === 'An' ? '🧒' : '🧑'}</span>
    <div>
     <small class="adv-stage-kicker">${stage.title}</small>
     <p class="adv-dialogue-text"><b>${stage.speaker}:</b> “${stage.dialogue}”</p>
    </div>
   </div>
   ${renderStageScene(stage.id, stageState, isCleared)}
   ${session.feedback ? `<div class="adv-feedback ${session.feedback.ok ? 'is-ok' : 'is-try'}" role="status" aria-live="polite">
    <p>${session.feedback.msg}</p>
    ${isCleared ? `<div class="adv-btn-row">${idx < m.stages.length - 1 ? `<button type="button" class="button" data-adv-action="next-stage">➡ Sang Chặng ${idx + 2}</button>` : `<button type="button" class="button" data-adv-action="show-victory">🎉 Nhận Huy hiệu &amp; Xem Cây Mầm nở hoa!</button>`}</div>` : ''}
   </div>` : ''}
   ${!isCleared ? `<details class="adv-hint-box"><summary>💡 Cần ${stage.speaker} gợi ý nhẹ một chút?</summary><p>${stage.hint}</p></details>` : ''}
  </section>
 </div>`;
}

export function createAdventureSession(grade) {
 const m = ADVENTURE_MISSIONS[grade];
 const prog = loadAdventureProgress();
 const states = {};
 if (m) m.stages.forEach(s => { states[s.id] = createInitialStageState(s.id); });
 return {
  grade,
  stageIndex: 0,
  states,
  cleared: m ? m.stages.map(() => false) : [],
  triedWrong: m ? m.stages.map(() => false) : [],
  combo: 0,
  firstTryCount: 0,
  feedback: null,
  showVictory: false,
  muted: prog.muted,
 };
}

export function handleAdventureAction(session, action, val) {
 const m = ADVENTURE_MISSIONS[session.grade];
 if (!m) return;
 const stage = m.stages[session.stageIndex];
 const st = session.states[stage.id];

 if (action === 'toggle-mute') {
  session.muted = !session.muted;
  const prog = loadAdventureProgress();
  prog.muted = session.muted;
  saveAdventureProgress(prog);
  return;
 }
 if (action === 'replay-mission') {
  const fresh = createAdventureSession(session.grade);
  Object.assign(session, fresh);
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'goto-stage') {
  const next = Number(val);
  if (next >= 0 && next < m.stages.length) {
   session.stageIndex = next;
   session.feedback = null;
   playAdventureSfx('tap', session.muted);
  }
  return;
 }
 if (action === 'next-stage') {
  if (session.stageIndex < m.stages.length - 1) {
   session.stageIndex++;
   session.feedback = null;
   playAdventureSfx('tap', session.muted);
  }
  return;
 }
 if (action === 'show-victory') {
  session.showVictory = true;
  playAdventureSfx('win', session.muted);
  return;
 }
 if (action === 'reset-stage') {
  session.states[stage.id] = createInitialStageState(stage.id);
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'pizza-slice') {
  const i = Number(val);
  const idx = st.slices.indexOf(i);
  if (idx >= 0) st.slices.splice(idx, 1); else st.slices.push(i);
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'bridge-plank') {
  const i = Number(val);
  const idx = st.selected.indexOf(i);
  if (idx >= 0) st.selected.splice(idx, 1);
  else if (st.selected.length < 2) st.selected.push(i);
  else { st.selected.shift(); st.selected.push(i); }
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'garden-pick') {
  st.picked = String(val);
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'bike-speed') {
  st.speed = Math.max(6, Math.min(18, Number(val) || 12));
  return;
 }
 if (action === 'bike-min') {
  st.pickedMin = Number(val);
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'gate-bill') {
  const i = Number(val);
  const idx = st.bills.indexOf(i);
  if (idx >= 0) st.bills.splice(idx, 1); else st.bills.push(i);
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'elev-move') {
  const delta = Number(val) || 0;
  st.floor = Math.max(-6, Math.min(6, st.floor + delta));
  st.steps++;
  if (st.floor === 4 && !st.hasKey) {
   st.hasKey = true;
   session.feedback = {ok: true, msg: '🔑 Tuyệt quá! Bình vừa nhặt được Chìa Khóa Vàng ở tầng +4! Giờ đi xuống 9 tầng để mở cửa hầm nhé.'};
   playAdventureSfx('key', session.muted);
  } else {
   session.feedback = null;
   playAdventureSfx('tap', session.muted);
  }
  return;
 }
 if (action === 'gear-spin') {
  st.teeth = (st.teeth || 0) + (Number(val) || 4);
  if (st.teeth > 48) st.teeth = 4;
  playAdventureSfx(st.teeth % 24 === 0 ? 'key' : 'tap', session.muted);
  return;
 }
 if (action === 'gear-reset') {
  st.teeth = 0;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'gear-pick') {
  st.picked = Number(val);
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'scale-weight') {
  const i = Number(val);
  const idx = st.placed.indexOf(i);
  if (idx >= 0) st.placed.splice(idx, 1); else st.placed.push(i);
  session.feedback = null;
  playAdventureSfx('tap', session.muted);
  return;
 }
 if (action === 'laser-turn') {
  st.angle = Math.max(5, Math.min(175, (st.angle || 75) + (Number(val) || 0)));
  session.feedback = null;
  playAdventureSfx(st.angle === 130 ? 'key' : 'tap', session.muted);
  return;
 }
 if (action === 'vault-dial') {
  const [key, dir] = String(val).split(':');
  if (['d1', 'd2', 'd3'].includes(key)) {
   st[key] = (st[key] + Number(dir) + 10) % 10;
   session.feedback = null;
   playAdventureSfx('tap', session.muted);
  }
  return;
 }
 if (action === 'check') {
  const res = evaluateAdventureStage(stage.id, st);
  session.feedback = res;
  if (res.ok) {
   if (!session.cleared[session.stageIndex]) {
    session.cleared[session.stageIndex] = true;
    session.combo++;
    if (!session.triedWrong[session.stageIndex]) session.firstTryCount++;
   }
   const doneAll = session.cleared.every(Boolean);
   if (doneAll) {
    const prog = loadAdventureProgress();
    prog.completed[m.id] = {at: Date.now(), stars: Math.max(3, session.firstTryCount)};
    saveAdventureProgress(prog);
    playAdventureSfx('win', session.muted);
   } else {
    playAdventureSfx('clear', session.muted);
   }
  } else {
   session.triedWrong[session.stageIndex] = true;
   session.combo = 0;
   playAdventureSfx('wrong', session.muted);
  }
 }
}
