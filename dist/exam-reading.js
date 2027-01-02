import {primaryScene} from './exam-scenes-primary.js';
import {upperScene} from './exam-scenes-upper.js';
import {englishScene} from './exam-scenes-english.js';

// Only give the introduction writers access to visible information. This
// projection also covers hydrated copies whose IDs change from paper to paper.
export function examScene(q,text){
 if(!text||q.passage)return '';
 const {id,grade=4,subject,englishCourse,englishBankExam,listeningOnly,reasoning,olympiaExam,schoolExam,schoolExam910,officialPastPaper,uniExam,selfCheck}=q;
 const visible={id,grade,subject,englishCourse,englishBankExam,listeningOnly,reasoning,olympiaExam,schoolExam,schoolExam910,officialPastPaper,uniExam,selfCheck};
 if(englishCourse||englishBankExam||subject==='english'||listeningOnly||/^EN-[BNT]\d+$/u.test(id||'')){
  return englishScene(visible,text);
 }
 if(olympiaExam){
  if(/^(?:Hãy )?[Tt]ìm số tự nhiên/iu.test(text))return 'Ở lượt thi này, em cần chọn đúng một số đáp ứng tất cả các quy tắc của ban tổ chức.';
  if(/^Tính tổng/iu.test(text))return 'Em phụ trách tính điểm của cả vòng thi. Đây là các số cần cộng trên bảng.';
  return '';
 }
 if(/viết thêm chữ số 0 vào giữa hai chữ số/u.test(text))return 'Trong trò chơi đổi số, em đặt một thẻ 0 vào giữa hai thẻ số. Em cần tìm lại số ban đầu từ quy luật trên bảng.';
 if(reasoning){
  if(/^LOG-6-3-[14]$/u.test(id))return 'Ở hội chợ, mỗi vé cho em lấy một món. Em phải mua vé trước khi chơi và không được mua thêm.';
  if(id==='LOG-6-3-0')return 'Lớp muốn ghép một đôi bạn cùng tháng sinh. Em chỉ biết sĩ số, chưa biết sinh nhật từng bạn.';
  if(id==='LOG-6-3-2')return 'Em cần chắc rằng trong danh sách có một đôi số thỏa điều kiện, dù bạn khác chọn các số nào.';
  if(id==='LOG-6-3-3')return 'Trên bàn có các thẻ số, mỗi số xuất hiện một lần. Có một đôi đúng tổng thì em thắng.';
  if(id==='LOG-6-0-4')return 'Em đang làm đường đi cho trò săn quà. Phần thưởng nằm ở ô đầu tiên sau ô xuất phát có cả màu và hình giống ô đầu.';
 }
 return Number(grade)<=6?primaryScene(visible,text):upperScene(visible,text);
}

// Keep the final task visually distinct without changing the printed wording.
// A single formula, quoted passage or subquestion list stays intact.
export function problemParts(text){
 const boundary=/(?:[.!?] +|\n+)(?=(?:Em (?:cần|hãy|phải|muốn|sẽ|chọn)|Hỏi|Vậy|Tìm|Tính|Chọn|Hãy|Giải|Xác định|Có bao nhiêu|Cần|Bốc ít nhất|Lấy ít nhất|Chứng minh|Viết|Sau bao lâu|What|Where|How|Who|Why|When|Which|Find|Choose|Calculate|Determine|Complete|Write|Type|Does|Is|Are|Can) )/gu;
 const positions=[...text.matchAll(boundary)];
 if(!positions.length||/\n[abcd][.)]|\n[1-9][.)] /u.test(text))return [text];
 const last=positions.at(-1),i=last.index+last[0].length;
 const context=text.slice(0,i),task=text.slice(i);
 if(context.trim().length<12||task.length>370||/[“”]/u.test(context)&&context.split('“').length!==context.split('”').length)return [text];
 return [context,task];
}

// A solution may have an explicit method or an answer format. Only include a
// lesson that matches this question. Never put this text on the attempt form.
export function reviewLesson(q){
 const s=q.prompt||'';
 if(q.listeningOnly)return 'Nghe lại rồi đối chiếu câu em chọn với đúng câu trong lời thoại. Nếu người nói sửa thông tin, hãy kiểm tra xem đề hỏi lúc nào.';
 if(q.subject==='english'||q.englishCourse||q.englishBankExam){
  if(/stress|syllable/iu.test(s))return 'Đọc từng từ thành tiếng, đánh dấu âm tiết được nhấn rồi so vị trí dấu nhấn.';
  if(/sound|pronounced|pronunciation/iu.test(s))return 'So sánh âm em nghe thấy ở phần được hỏi. Cùng một cách viết vẫn có thể có nhiều cách đọc.';
  if(/rewrite|means the same|transformation/iu.test(s))return 'Đọc lại cả hai câu. Kiểm tra xem ai làm gì, thời điểm và ý nghĩa có còn giống nhau không.';
  if(/_____+/u.test(s))return 'Đọc liền cả câu với từ vừa điền. Kiểm tra nghĩa và dạng từ ở hai bên chỗ trống.';
  return '';
 }
 if(/viết thêm chữ số 0 vào giữa hai chữ số/u.test(s))return 'Khi chèn 0 ở giữa, chữ số hàng chục chuyển sang hàng trăm. Kiểm tra bằng cả cách chèn số và phép nhân.';
 if(/^LOG-6-3-[0-4]$/u.test(q.id)||/chắc chắn có .* cùng màu/u.test(s))return 'Muốn nói “chắc chắn”, em phải xét cả trường hợp bất lợi nhất. Thử bớt một lần để xem kết quả còn được bảo đảm không.';
 if(/^Có \d+ hành khách\./u.test(s))return 'Dù chỉ còn một người chưa có chỗ, em vẫn cần thêm một xe.';
 if(/hai tam giác có chung đáy/i.test(s))return 'Cùng một đáy thì tổng hai diện tích bằng đáy nhân với tổng hai chiều cao rồi chia cho 2.';
 if(/đường tròn.*dây AB/iu.test(s))return 'Đường vuông góc từ tâm tới một dây chia dây thành hai đoạn bằng nhau.';
 if(/tổng số phần|có tỉ số|tỉ số .* là/iu.test(s)&&/tất cả|tổng hai|tổng của|cộng lại/iu.test(s))return 'Sau khi chia theo tỉ số, kiểm tra lại cả tổng lẫn tỉ số của hai phần.';
 if(/(?:đổi chiều viết|từ D sang A)/u.test(s))return 'Đổi chiều viết làm đổi thứ tự các cột. Số ô trong mỗi hàng vẫn giữ nguyên.';
 if(/cực trị|giá trị (?:nhỏ|lớn) nhất/iu.test(s)&&/trên đoạn/iu.test(s))return 'Kiểm tra miền được phép chọn và cả hai đầu đoạn trước khi kết luận.';
 if(/bình phương hai vế|√.*=|= .*√/iu.test(s)&&/nghiệm|giải phương trình/iu.test(s))return 'Thay mỗi nghiệm tìm được vào phương trình gốc để loại những giá trị phát sinh sau khi biến đổi.';
 if(q.selfCheck&&/chứng minh/iu.test(s))return 'Khi tự đối chiếu, kiểm tra xem mỗi kết luận đã có căn cứ và em đã chứng minh đủ từng ý chưa.';
 return '';
}

export const deepScenes=[
 '',
 'Sau khi chia lại bi cho hai đội, em cần khôi phục số bi ghi trên nhãn cũ của từng hộp.',
 'Bản vẽ sân trường bị mờ diện tích một ô. Em cần khôi phục con số đó để đặt đủ gạch.',
 'Người làm vườn đo được hàng rào mới nhưng quên ghi lại độ sâu phần đất đã khoét.',
 'Một tờ lịch bị mất tên tháng. Em thử xem những ngày Chủ nhật còn lại cho biết được gì.',
 'Trong trò chơi ghép số, hai số càng gần nhau thì điểm càng cao.',
 'Các nhãn khối lượng rơi khỏi hộp đồ dùng. Em còn ảnh chụp ba lần cân để tìm lại từng nhãn.',
 'Em phụ trách phát quà theo vé và cần biết những vé nào đủ điều kiện sau khi loại vé.',
 'Em muốn ghi đủ các cách xếp thẻ hợp lệ để mỗi đội có thể thử một cách khác nhau.'
];

export function introScene(q){
 if(q.passage)return '';
 const s=q.prompt;
 if(/^[^ ]+ \+ [^ ]+ bằng/u.test(s))return 'Hai phần giấy được cắt từ cùng một tờ. Em muốn biết ghép lại thì được bao nhiêu phần tờ giấy.';
 if(s.includes('phân số')||s.includes('phần được chọn'))return 'Em đang viết chú thích cho một hình chia thành các phần bằng nhau.';
 if(s.includes('Chu vi'))return 'Em cần cắt dây để viền kín bốn cạnh của tấm bìa.';
 if(s.includes('Diện tích')||s.startsWith('Phủ kín'))return 'Em muốn biết cần bao nhiêu giấy để phủ kín mặt hình.';
 if(s.includes('Move ')||s.includes('nhặt hộp'))return 'Em đang điều khiển robot trên một bảng ô vuông. Hãy đọc lệnh trước khi di chuyển.';
 if(s.includes('First')||s.includes('Finally'))return 'Em cần xếp các bước trong tờ hướng dẫn theo đúng thứ tự.';
 if(s.startsWith('Điền:'))return 'Em đang viết lời mô tả cho một bức tranh trong lớp.';
 return '';
}
