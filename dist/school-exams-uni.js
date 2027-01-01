// Official Vietnamese University Entrance & THPT National Math Past Papers Archive (2005 -> 2025).
// Organized by Track -> Year across 3 modular data files (31/31 years, 307 Python-verified questions):
//  - KHOI-A: Đại học Khối A (2005-2014 · Tự luận 180 phút · 10/10 năm · 89 câu) -> school-exams-uni-ka.js
//  - KHOI-B: Đại học Khối B (2005-2014 · Tự luận 180 phút · 10/10 năm · 80 câu) -> school-exams-uni-kb.js
//  - THPT:   THPT Quốc gia & Tốt nghiệp THPT (2015-2025 · 11/11 năm · 138 câu, riêng 2025 đủ 22 câu 3 phần mới) -> school-exams-uni-thpt.js
// STRICT INTEGRITY: Every paper follows full official Bộ GD&ĐT structure.
// Auto-gradable items use Python-verified exact answers; proof/integral/curve-sketching essays use selfCheck + 4-step Rubric.

import {OFFICIAL_PAPERS_UNI_KA} from './school-exams-uni-ka.js';
import {OFFICIAL_PAPERS_UNI_KB} from './school-exams-uni-kb.js';
import {OFFICIAL_PAPERS_UNI_THPT} from './school-exams-uni-thpt.js';

export const UNI_TRACKS_12 = [
 {
  id: 'KHOI-A',
  badge: '2005–2014 · TỰ LUẬN 180 PHÚT · ĐỦ 10/10 NĂM',
  name: 'Đại học Khối A (Toán · 2005–2014)',
  desc: 'Trọn bộ 10 năm đề thi Đại học 3 chung môn Toán Khối A (A, A1) chính thức của Bộ GD&ĐT (8–9 câu đầy đủ cấu trúc mỗi đề: Khảo sát hàm số, Lượng giác, Hệ/PT/BPT, Tích phân, Hình không gian, BĐT, Oxy/Oxyz, Tổ hợp/Số phức). (Ghi chú: Mầm dạy Toán & Anh; Lý–Hóa ngoài phạm vi Mầm.)',
  years: [2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005],
  coverage: [
   {status: 'full', label: '✓ Chấm tự động', topic: 'Tổ hợp – Xác suất, Nhị thức Newton, Diện tích hình phẳng hữu tỉ, Số phức mô-đun, GTNN/GTLN & tham số hữu tỉ', links: [{label: 'Toán 10 · Nhị thức Newton', route: 'topic/G10T11/theory'}, {label: 'Toán 12 · Ứng dụng Tích phân', route: 'topic/G12T10/theory'}]},
   {status: 'partial', label: '◐ Tự luận có 4 bước tự chấm', topic: 'Khảo sát đồ thị, PT lượng giác, Hệ/BPT căn thức, Tích phân, Hình học không gian, Oxy/Oxyz & Bất đẳng thức', links: [{label: 'Toán 11 · PT Lượng giác', route: 'topic/G11T02/theory'}, {label: 'Toán 12 · Tích phân', route: 'topic/G12T09/theory'}]},
   {status: 'gap', label: '○ Ngoài phạm vi Mầm', topic: 'Môn Vật lý và Hóa học của tổ hợp Khối A', links: []},
  ],
 },
 {
  id: 'KHOI-B',
  badge: '2005–2014 · TỰ LUẬN 180 PHÚT · ĐỦ 10/10 NĂM',
  name: 'Đại học Khối B (Toán · 2005–2014)',
  desc: 'Trọn bộ 10 năm đề thi Đại học 3 chung môn Toán Khối B chính thức của Bộ GD&ĐT (đủ cả 2005–2014, mỗi đề 8 câu đầy đủ cấu trúc) — nổi tiếng với các bài Tích phân đổi biến đẹp, Tổ hợp & Xác suất chọn mẫu và Hình học giải tích.',
  years: [2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005],
  coverage: [
   {status: 'full', label: '✓ Chấm tự động', topic: 'Phương trình tổ hợp C(n,k), Xác suất thực tế chọn mẫu, Cực trị & Nhị thức Newton, Số phức', links: [{label: 'Toán 10 · Tổ hợp & Xác suất', route: 'topic/G10T13/theory'}, {label: 'Toán 12 · Cực trị & Max–Min', route: 'topic/G12T02/theory'}]},
   {status: 'partial', label: '◐ Tự luận có 4 bước tự chấm', topic: 'Khảo sát hàm số, PT lượng giác, Tích phân đổi biến/từng phần, Hình học không gian & Oxy/Oxyz', links: [{label: 'Toán 12 · Tích phân', route: 'topic/G12T09/theory'}]},
   {status: 'gap', label: '○ Ngoài phạm vi Mầm', topic: 'Môn Hóa học và Sinh học của tổ hợp Khối B', links: []},
  ],
 },
 {
  id: 'THPT',
  badge: '2015–2025 · BỘ GD&ĐT · ĐỦ 11/11 NĂM',
  name: 'THPT Quốc gia & TN THPT (2015–2025)',
  desc: 'Trọn bộ 11 năm liên tiếp: THPT Quốc gia Tự luận (2015–2016: 10 câu trọn đề), Trắc nghiệm chuẩn Bộ GD&ĐT (2017–2024: 12 câu phủ đủ các chương lớp 12/năm) đến đề cấu trúc mới GDPT 2018 năm 2025 (đủ 22 câu trọn đề: 12 TN + 4 Đúng/Sai + 6 Trả lời ngắn)!',
  years: [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015],
  coverage: [
   {status: 'full', label: '✓ Phủ sát GDPT 2018', topic: 'Nguyên hàm–Tích phân, Oxyz, Mũ–Logarit, Cấp số, Xác suất có điều kiện/Bayes & Thống kê tứ phân vị ghép nhóm (2025)', links: [{label: 'Toán 12 · Oxyz & Đường thẳng', route: 'topic/G12T07/theory'}, {label: 'Toán 11 · Tứ phân vị ghép nhóm', route: 'topic/G11T14/theory'}]},
   {status: 'partial', label: '◐ Tự luận có 4 bước tự chấm', topic: 'Câu Khảo sát đồ thị, Tích phân, Hình không gian & Bất đẳng thức tự luận các năm 2015–2016', links: [{label: 'Toán 12 · Khảo sát hàm số', route: 'topic/G12T04/theory'}]},
   {status: 'gap', label: '○ Lưu ý CT mới 2018', topic: 'Chuyên đề Số phức đã rút khỏi đề TN THPT từ năm 2025 (vẫn giữ đầy đủ trong đề 2009–2024 để tham khảo)', links: []},
  ],
 },
];

export const OFFICIAL_PAPERS_UNI = [
 ...OFFICIAL_PAPERS_UNI_KA,
 ...OFFICIAL_PAPERS_UNI_KB,
 ...OFFICIAL_PAPERS_UNI_THPT,
];

export function installUniExams(bank) {
 for (const paper of OFFICIAL_PAPERS_UNI) {
  const trackObj = UNI_TRACKS_12.find(t => t.id === paper.track);
  for (const item of paper.items) {
   bank[item.id] = {
    ...item,
    grade: 12,
    unit: paper.id,
    subject: paper.subject,
    method: item.method || 'group',
    schoolExam: true,
    uniExam: true,
    officialPastPaper: true,
    why: `Đề chính thức Bộ GD&ĐT (${paper.year}) · ${trackObj?.name || paper.track}.`,
    hints: ['Xác định tập xác định / điều kiện đổi cận và kiểm tra lại dấu trước khi kết luận.'],
   };
  }
 }
}

export function uniExamTarget(id) {
 const paper = OFFICIAL_PAPERS_UNI.find(p => p.id === id);
 if (!paper) return null;
 return {ids: paper.items.map(x => x.id), minutes: paper.minutes, title: paper.title};
}

export function paperForUniTrackYear(trackId, year) {
 return OFFICIAL_PAPERS_UNI.find(p => p.track === trackId && p.year === Number(year)) || null;
}
