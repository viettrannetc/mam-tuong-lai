import {submissionKind,submittedNumber} from './course-core.js';

// Some vocabulary recordings pronounce the completed answer. During an
// attempt only play a listening task or a passage printed in the question.
export function questionAudio(q) {
  const audio=q.listen?.trim();
  if (!audio) return '';
  if (q.listeningOnly) return audio;
  const normal=s=>s.normalize('NFC').replace(/\s+/gu,' ').trim();
  const passage=normal(audio);
  // A missing word may also appear in a list of suggested choices.
  const key=s=>normal(s).toLowerCase().replace(/[.!?]+$/u,'');
  if(q.answers?.some(a=>String(a).split('|').some(v=>key(v)===key(passage))))return '';
  return [q.passage,promptParts(q).text].some(s=>s && normal(s).includes(passage)) ? audio : '';
}

// Keep the source wording and order intact. Editorial notes on a handful of
// archived essays belong with the worked solution, never in the timed task.
export function promptParts(q) {
  let text = q.prompt.trim();
  const heading = text.match(/^\[([^\]\n]+)\]\s+/u);
  const source = heading && (q.schoolExam || /^(?:Đề |Khảo sát )/.test(heading[1])) ? heading[1] : '';
  if (source) text = text.slice(heading[0].length);
  let note = '';
  if (q.schoolExam && q.selfCheck) {
    const end = text.match(/\n\(((?:Gợi ý|Mẹo kinh điển)[^\n]+|(?:Tự |Em hãy |Trình bày đủ bước )[^\n]+Rubric[^\n]*)\)$/u);
    if (end) {
      note = end[1];
      text = text.slice(0, end.index);
    }
  }
  // Split at a sentence boundary only. Decimal points, abbreviations, quoted
  // passages, formulae and original multi-part line breaks stay in place.
  if (q.id === 'LOG-6-0-4') text = text.replace(/\. (?=Màu lần |Hình lần |Ô số 1 |Sau ô số 1)/g, '.\n');
  if (text.length > 88 && !text.includes('\n')) {
    const parts = text.split(/(?<=\.) +(?=(?:Hỏi|Tính|Tìm|Hãy|Chứng minh|Giải phương trình|Xác định|Viết|Cần|Có bao nhiêu|Sau bao lâu|What|Which|Find|How|Calculate|Determine) )/u);
    if (parts.length > 1) {
      const request = parts.pop();
      text = parts.join(' ') + '\n' + request;
    }
  }
  return {source, text, note};
}

// A few papers mix Vietnamese and English problems. Use the response format
// required by each field, including clock times, regardless of the paper language.
function fieldKind(value) {
  const first = String(value).split('|')[0];
  if (/^\d{1,2}(?::| giờ )\d{1,2}/.test(first)) return 'time';
  if (/^[−-]?\d+(?:[.,/]\d+)?$/.test(first)) return 'number';
  return 'text';
}

export function answerPlaceholder(q, index) {
  const kind = fieldKind(q.answers[index]);
  if (kind === 'time') return 'Giờ và phút';
  if (kind === 'number') return 'Nhập số';
  return 'Nhập câu trả lời';
}

export function paperBreakdown(paper) {
  const total = paper.items.length;
  const essays = paper.items.filter(item => item.selfCheck).length;
  if (!essays) return `${total} câu · Chấm tự động`;
  if (essays === total) return `${total} câu tự luận · Tự đối chiếu`;
  return `${total} câu · ${total - essays} câu chấm tự động, ${essays} câu tự luận`;
}

export function answerInstruction(q) {
  const format=submissionKind(q);
  if(format==='centimetres')return 'Nhập độ dài đáy theo xăng-ti-mét. Em có thể ghi số hoặc thêm cm sau số.';
  if(format==='vehicles')return 'Nhập số xe ít nhất. Em có thể ghi thêm chữ “xe” sau số.';
  if(format==='digits')return 'Nhập số có hai chữ số trước khi chèn số 0.';
  if (q.id === 'LOG-6-0-4') return 'Điền số thứ tự của ô em tìm được.';
  if (q.selfCheck) return 'Làm bài trên giấy. Em có thể ghi lại ý chính vào ô bên dưới.';
  if (q.id.startsWith('EXIT12-TF-')) return 'Với mỗi ý từ a đến d, hãy chọn Đúng hoặc Sai.';
  if (q.options) {
    if (q.options.every(v => /^[ĐS](?:\s*-\s*[ĐS]){3}$/.test(v))) return 'Xét từng ý a, b, c, d rồi chọn dãy tương ứng. Đ là đúng, S là sai.';
    return q.listeningOnly ? 'Bấm nghe rồi chọn một đáp án.' : 'Chọn một đáp án.';
  }
  if (q.answers.length === 1 && ['<', '>', '='].includes(q.answers[0])) return 'Chọn dấu thích hợp.';
  if (q.listeningOnly) return 'Bấm nghe rồi nhập câu trả lời theo yêu cầu.';
  if (q.answers.length > 1) return 'Mỗi ô ứng với một kết quả. Điền theo thứ tự ghi trên các ô.';
  const kind = fieldKind(q.answers[0]);
  if (kind === 'time') return 'Nhập giờ và phút theo đồng hồ 24 giờ, chẳng hạn 14:30.';
  if (kind === 'number') {
    if (q.grade <= 2) return 'Điền số vào ô trả lời.';
    if (/phân số tối giản/iu.test(q.prompt)) return 'Viết phân số tối giản theo dạng a/b.';
    if (/thập phân|làm tròn/iu.test(q.prompt)) return 'Khi nhập số thập phân, em có thể dùng dấu phẩy hoặc dấu chấm.';
    return 'Nhập kết quả bằng số. Nếu cần viết phân số, dùng dạng a/b.';
  }
  if (q.subject === 'english' || q.englishCourse) return 'Nhập câu trả lời bằng tiếng Anh theo yêu cầu.';
  if (/^(có|không)$/iu.test(q.answers[0])) return 'Nhập “có” hoặc “không”.';
  return 'Nhập câu trả lời theo yêu cầu của đề.';
}

// Keep method hints with the worked answer. The old notes also mention controls
// that have since been renamed. The current form provides those instructions.
const essayMethods = {
  'KA07-4A': 'Tìm hoành độ hai giao điểm trước khi lập tích phân tính diện tích. Sau đó dùng phương pháp tích phân từng phần.',
  'KA08-4A': 'Đặt J là tích phân có cùng hai cận và cùng mẫu với I, nhưng thay tử số bằng cos x. Tính I + J và J − I.',
  'THPT15-1': 'Lập bảng biến thiên rồi dùng các điểm đặc biệt để phác họa đồ thị.',
  'THPT15-4': 'Viết rõ cách chọn u và dv, rồi áp dụng công thức tích phân từng phần.',
  'PTNK25-3': 'Tô xen kẽ hai màu trên bảng 2 × 9 như bàn cờ. Sau mỗi lần di chuyển, tàu ngầm đổi màu ô.',
  'HN10-25-2A': 'Xét các số dư có thể có khi chia cho 4.',
  'HSGS24-1': 'Viết mỗi tam thức bậc hai dưới dấu căn thành tổng của một bình phương và một hằng số.',
  'G6AMS-HK1-5': 'Nhóm các hạng tử để đưa phương trình về dạng tích bằng 65, rồi xét từng cặp ước của 65.',
  'G6CG-HK1-TL5A': 'Viết biểu thức của 9A rồi cộng với A. Tìm các số hạng triệt tiêu nhau.',
  'G6AMS-HK2-5': 'Để chứng minh 0 < A < 1, hãy so sánh 1/k² với 1/[(k − 1)k] khi k ≥ 2.',
  'G6TDN-HK2-5B': 'Nhân hai vế với 2 rồi tách từng phân số thành một hiệu. Xem các số hạng nào triệt tiêu nhau.'
};

export function essayMethod(q) {
  return q.schoolExam && q.selfCheck ? essayMethods[q.id] || '' : '';
}

// Preserve equations, including decimal points, absolute values and divisibility bars.
export function solutionText(q) {
  const text = String(q.solution || '');
  if (q.id.startsWith('EXIT12-TF-')) return text.replace(/ \| (?=[bcd]\) )/gu, '\n');
  return text.split('\n').map(line => {
    if (line.length < 145 || /^[•–-] /u.test(line)) return line;
    return line.replace(/([.!?]) +(?=(?:Bước \d+|Vậy|Suy ra|Thay|Vì|Khi|Nếu|Ta có|Do đó|Từ đó|Sau đó|Đáp án|Kết luận|Cuối cùng|Áp dụng|Mặt khác|Trường hợp)\s|(?:Đáp án|Kết luận):)/gu, '$1\n');
  }).join('\n');
}

// Recreate the proposed result directly from the submitted number. This is
// only for review. Scoring and the saved response remain in course-core.
export function checkSubmission(q,values){
  const kind=submissionKind(q);
  if(!kind)return '';
  const input=String(values?.[0]??'').trim();
  const {value,wrongUnit}=submittedNumber(kind,input);
  if(wrongUnit){
    if(kind==='centimetres')return 'Đề hỏi độ dài đáy AB. Em dùng đơn vị cm cho độ dài, còn cm² là đơn vị diện tích.';
    if(kind==='vehicles')return 'Đề hỏi số xe. Em nhập số xe, có thể thêm chữ “xe” ngay sau số.';
    return '';
  }
  if(!value||value[0]%value[1]!==0n)return '';
  const n=Number(value[0]/value[1]),s=q.prompt||'';
  if(n<0||n>9999)return '';
  let match;
  if(q.mathBankExam&&(match=s.match(/viết thêm chữ số 0 vào giữa hai chữ số.*gấp ([679]) lần/u))){
    if(n<10||n>99)return 'Đề yêu cầu số ban đầu có hai chữ số, từ 10 đến 99. Em kiểm tra lại xem mình đã nhập số trước hay sau khi chèn 0 nhé.';
    const factor=Number(match[1]),inserted=100*Math.floor(n/10)+n%10;
    const product=n*factor;
    return `Chèn 0 vào giữa hai chữ số của ${n}, em được ${inserted}. Nhân số ban đầu với ${factor}, em được ${n} × ${factor} = ${product}. `+
      (inserted===product?`Hai cách đều cho ${product}, đúng như đề yêu cầu.`:`Vì ${inserted} khác ${product}, số ${n} chưa thỏa mãn đề bài.`);
  }
  if((match=s.match(/^Hai tam giác có chung đáy AB\. Chiều cao ứng với AB của tam giác thứ nhất là (\d+) cm, của tam giác thứ hai là (\d+) cm\. Tổng diện tích hai tam giác bằng (\d+) cm²/u))){
    const [h,k,total]=match.slice(1).map(Number),area=n*(h+k)/2;
    const show=value=>String(value).replace('.',',');
    return `Nếu đáy AB dài ${n} cm, diện tích hai tam giác lần lượt là ${n} × ${h} : 2 = ${show(n*h/2)} cm² và ${n} × ${k} : 2 = ${show(n*k/2)} cm². `+
      (area===total?`Cộng lại được ${total} cm², đúng bằng tổng đề cho.`:`Cộng lại được ${show(area)} cm², trong khi đề cho ${total} cm². Em kiểm tra lại độ dài đáy nhé.`);
  }
  if((match=s.match(/^Có (\d+) hành khách\. Mỗi xe chở được nhiều nhất (\d+) hành khách\./u))){
    const people=Number(match[1]),seats=Number(match[2]);
    if(n*seats<people)return `${n} xe chỉ có ${n} × ${seats} = ${n*seats} chỗ. Vẫn còn ${people-n*seats} hành khách chưa có chỗ ngồi.`;
    if((n-1)*seats>=people)return `Bớt một xe, ${n-1} xe vẫn có ${(n-1)*seats} chỗ, đủ cho ${people} hành khách. Em thử tìm số xe ít nhất nhé.`;
    return `${n} xe có ${n*seats} chỗ. Bớt một xe thì chỉ còn ${(n-1)*seats} chỗ, không đủ cho ${people} hành khách. Vậy cần ít nhất ${n} xe.`;
  }
  return '';
}

// A four-part paper can store one choice (a sequence) or four separate answers.
// These rows explain a submitted response only. Scoring is still per question.
export function reviewFields(q, values) {
  if (q.selfCheck) return [];
  if (q.answers.length > 1) return q.answers.map((answer, i) => ({
    label:q.labels?.[i] || `Ô ${i+1}`, answer, value:values[i] ?? ''
  }));
  const pattern = /^[ĐS](?:\s*-\s*[ĐS]){3}$/u;
  if (!pattern.test(q.answers[0]) || !q.options?.every(option => pattern.test(option))) return [];
  const selected = pattern.test(values[0]) ? values[0].split(/\s*-\s*/u) : [];
  const word = code => code === 'Đ' ? 'Đúng' : code === 'S' ? 'Sai' : '';
  return q.answers[0].split(/\s*-\s*/u).map((code,i) => ({
    label:`Ý ${'abcd'[i]}`, answer:word(code), value:word(selected[i])
  }));
}
