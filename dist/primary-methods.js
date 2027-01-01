// Short worked examples for the expandable methods in primary lessons.
// Keep method IDs and links to the full reference unchanged.
const primaryMethods = {
 diagram: {
  title:'Vẽ một chấm cho mỗi vật',
  signal:'Có hai nhóm đồ vật. Em muốn biết tất cả có bao nhiêu hoặc nhóm nào nhiều hơn.',
  steps:['Vẽ một hàng chấm cho mỗi nhóm. Mỗi vật ứng với một chấm.', 'Muốn đếm tất cả, em đếm hết cả hai hàng. Muốn so sánh, em ghép từng chấm ở hàng trên với một chấm ở hàng dưới.'],
  example:'Mai có 3 quả cam. Nam có 2 quả. Em vẽ 3 chấm ở trên và 2 chấm ở dưới. Hai hàng có 5 chấm. Ghép từng đôi thì hàng trên thừa 1 chấm. Mai nhiều hơn Nam 1 quả.',
  limit:'Em kiểm tra xem mỗi vật đã có đúng một chấm chưa.'
 },
 table: {
  title:'Xếp thành hàng để đếm cho đủ',
  signal:'Khi có nhiều đồ vật, em có thể xếp mỗi loại thành một hàng.',
  steps:['Đặt các vật cùng loại cạnh nhau. Đếm từng hàng.', 'Chỉ vào từng vật để xem có vật nào bị bỏ quên hoặc bị đếm hai lần không.'],
  example:'Trên bàn có một bút đỏ, một bút xanh và một bút đỏ nữa. Em xếp hai bút đỏ thành một hàng. Bút xanh đứng một hàng riêng. Cả hai hàng có 3 bút.',
  limit:'Một chiếc bút chỉ nằm ở một hàng. Xếp lại bút không làm thay đổi số bút.'
 },
 place: {
  title:'Đếm bó chục và que rời',
  signal:'Nếu có nhiều que, cứ đủ 10 que em bó lại thành một bó.',
  steps:['Đếm số bó chục trước. Đếm số que rời sau.', 'Với số có hai chữ số, em viết số bó bên trái và số que rời bên phải.'],
  example:'Có 1 bó chục và 3 que rời. Em có 10 + 3 = 13 que. Trong số 13, chữ số 1 chỉ một chục, chữ số 3 chỉ ba que rời.',
  limit:'Nếu có 1 bó chục và không có que rời, em viết 10. Chữ số 0 cho biết không còn que rời.'
 },
 group: {
  title:'Tách một nhóm rồi gộp lại',
  signal:'Em muốn biết một nhóm có thể chia thành hai phần như thế nào.',
  steps:['Chia đồ vật vào hai đĩa. Đếm số vật trên từng đĩa.', 'Gộp lại rồi đếm xem có đủ số vật lúc đầu không.'],
  example:'Có 7 quả dâu. Em đặt 5 quả lên đĩa thứ nhất và 2 quả lên đĩa thứ hai. Gộp hai đĩa lại được 5 + 2 = 7 quả.',
  limit:'Nếu chuyển một quả sang đĩa bên kia thì phải bớt một quả ở đĩa cũ.'
 },
 reverse: {
  title:'Làm ngược lại để kiểm tra',
  signal:'Em đã thêm hoặc bớt một số đồ vật và muốn biết mình đếm có đúng không.',
  steps:['Nếu đã cho đi thì lấy lại đúng số vừa cho. Nếu vừa nhận thêm thì cất riêng số vừa nhận.', 'Đếm lại xem có đúng bằng số lúc đầu không.'],
  example:'Em có 8 chiếc bút. Cho bạn 3 chiếc thì còn 5 chiếc. Bạn trả lại 3 chiếc, em có 5 + 3 = 8 chiếc, đúng bằng lúc đầu.',
  limit:'Em phải làm ngược đúng việc vừa làm. Cho 3 chiếc thì lấy lại đúng 3 chiếc.'
 },
 measure: {
  title:'Đo từ đầu này đến đầu kia',
  signal:'Em muốn biết một vật dài bao nhiêu.',
  steps:['Đặt vạch số 0 của thước trùng với một đầu của vật. Đặt thước thẳng dọc theo vật.', 'Nhìn đầu kia của vật xem nó trùng với vạch số nào. Đọc cả tên đơn vị trên thước.'],
  example:'Đặt đầu bút chì ở vạch 0 trên thước đo theo xăng-ti-mét. Đầu kia ở vạch 8. Bút chì dài 8 cm.',
  limit:'Vạch số 0 có thể cách mép thước một chút. Hãy tìm đúng vạch số 0.'
 },
 common: {
  title:'Dùng cùng một đơn vị đo',
  signal:'Em muốn so sánh độ dài của hai vật.',
  steps:['Đo cả hai vật bằng cùng một đơn vị, chẳng hạn xăng-ti-mét (cm).', 'So sánh hai số đo. Số đo lớn hơn cho biết vật dài hơn.'],
  example:'Dải giấy đỏ dài 8 cm. Dải giấy xanh dài 6 cm. Cả hai đều đo bằng cm. Vì 8 lớn hơn 6 nên dải đỏ dài hơn dải xanh.',
  limit:'Nếu một bạn đo bằng gang tay, một bạn đo bằng cm, hãy đo lại cùng bằng cm rồi so sánh.'
 },
 pattern: {
  title:'Tìm phần lặp lại',
  signal:'Em thấy các màu hoặc động tác lặp lại theo cùng một thứ tự.',
  steps:['Đọc từ đầu đến khi thấy một nhóm lặp lại. Chỉ vào nhóm tiếp theo để kiểm tra.', 'Đọc lại nhóm ấy từ đầu để biết tiếp theo là gì.'],
  example:'Cô dặn cứ vỗ tay hai lần rồi giậm chân một lần. Em làm hai lượt. Lượt tiếp theo em lại vỗ tay, vỗ tay rồi giậm chân.',
  limit:'Một nhóm phải có đủ cả hai lần vỗ tay và một lần giậm chân.'
 },
 data: {
  title:'Xem mỗi hình thay cho bao nhiêu vật',
  signal:'Em thấy một bảng dùng các hình nhỏ để cho biết số lượng.',
  steps:['Tìm dòng ghi mỗi hình thay cho bao nhiêu vật.', 'Đọc đúng tên hàng cần tìm. Đếm số hình trong hàng ấy và tính số vật.'],
  example:'Trong bảng, mỗi ngôi sao thay cho 2 quyển sách. Hàng của tổ Một có 3 ngôi sao. Em đếm thêm từng đôi, được 2, 4, 6. Tổ Một có 6 quyển sách.',
  limit:'Đừng đếm cả ngôi sao ở dòng giải thích.'
 },
 unit: {
  title:'Tìm số vật trong một phần',
  signal:'Các phần có số vật bằng nhau và em biết tổng số vật.',
  steps:['Chia tổng số vật cho số phần để biết một phần có bao nhiêu vật.', 'Nhân số vật của một phần với số phần em cần tìm.'],
  example:'Chia đều 12 cái bánh vào 3 hộp. Một hộp có 12 : 3 = 4 cái bánh. Hai hộp có 4 × 2 = 8 cái bánh.',
  limit:'Chỉ làm như vậy khi mỗi hộp có số bánh bằng nhau.'
 }
};

export function topicMethod(unit,key,reference){
 if(unit.grade>3 || !unit.grade)return reference;
 if(unit.id==='G01T02' && key==='place')return {
  title:'Ghép từng đôi để so sánh',signal:'Em muốn biết bên nào nhiều hơn.',
  steps:['Đặt mỗi chiếc thìa cạnh một chiếc cốc.', 'Nhìn xem bên nào còn thừa.'],
  example:'Có 4 chiếc thìa và 3 chiếc cốc. Ghép xong còn thừa 1 chiếc thìa. Vậy số thìa nhiều hơn số cốc.',
  limit:'Nếu ghép vừa hết cả hai bên thì số thìa và số cốc bằng nhau.'
 };
 if(unit.id==='G01T05' && key==='measure')return {
  title:'Lần theo cạnh của hình',signal:'Em muốn biết một hình có mấy cạnh.',
  steps:['Đặt ngón tay lên một góc. Đi dọc từng cạnh đến góc tiếp theo.', 'Mỗi lần đi hết một cạnh, em đếm thêm một. Về đến góc đầu tiên thì dừng.'],
  example:'Với một hình tam giác, em đi hết 3 cạnh thì về đúng góc ban đầu.',
  limit:'Em có thể đánh dấu góc đầu tiên bằng một chấm nhỏ để biết lúc nào cần dừng.'
 };
 return primaryMethods[key] || reference;
}
