// Each skill has a worked example, four practice levels and a held-out review.
export const skillsByGrade = {};
function skill(grade, name, signal, example, lines, kind = 'answer') {
  const items = lines.trim().split('\n').map(line => {
    const [prompt, answer, solution] = line.split('|');
    return {prompt, answer, solution:solution.replaceAll('\\n','\n')};
  });
  (skillsByGrade[grade] ??= []).push({name, signal, example, items, kind});
}

skill(1,'Tìm nhóm lặp','Chỉ tay vào từng vật. Tìm nhóm ngắn nhất xuất hiện lại rồi đọc thêm một vòng.','Đỏ, xanh, đỏ, xanh gồm những cặp đỏ – xanh. Vật thứ năm bắt đầu cặp mới.',`
● ▲ ● ▲ … Hình tiếp theo có mấy góc? (Hình tròn có 0 góc.)|0|Sau mỗi tam giác lại đến hình tròn.
Lan vỗ tay 2 lần rồi giậm chân 1 lần. Lan làm lại y như thế một lần nữa. Lan vỗ tay tất cả mấy lần?|4|Mỗi vòng có 2 tiếng vỗ nên hai vòng có 4.
Mai xâu 2 hạt đỏ rồi 1 hạt xanh. Mai cứ lặp lại như thế. Trong 8 hạt đầu có mấy hạt đỏ?|6|Hai nhóm đủ có 4 hạt đỏ. Hai hạt tiếp đều đỏ.
Mai treo 1 ngôi sao rồi 2 mặt trăng. Mai cứ treo như thế từ trái sang phải. Sau hình thứ 6, mặt trăng tiếp theo là hình thứ mấy?|8|Vị trí 7 bắt đầu vòng mới bằng sao. Vị trí 8 mới là trăng.
Đèn chớp một lần ngắn, rồi hai lần dài. Đèn cứ chớp như thế. Trong 7 lần đầu có mấy lần chớp dài?|4|Hai vòng có 4 lần dài. Lần thứ 7 ngắn.`)
skill(1,'Tìm phần bị che','Nhìn tổng số rồi lấy đi phần nhìn thấy. Đếm gộp lại để kiểm tra.','Có 7 hạt, thấy 5. Đếm tiếp 6, 7 nên có 2 hạt bị che.',`
Có 5 quả cam. Em thấy 3 quả ở ngoài giỏ. Trong giỏ còn mấy quả cam?|2|3 thêm 2 bằng 5.
Hai tay có tất cả 9 viên sỏi. Tay trái có 4 viên. Tay phải có mấy viên?|5|9 trừ 4 bằng 5.
Tủ có 10 ngăn, mỗi ngăn một món đồ. Em thấy 3 ô tô và 2 quả bóng, các ngăn khác đóng. Mấy món bị che?|5|Thấy 5 món, còn 5 món.
Hộp đỏ và hộp xanh có tất cả 8 chiếc bút. Lấy 1 chiếc ra khỏi hộp đỏ thì hộp đỏ còn 3 chiếc. Hộp xanh có mấy chiếc bút?|4|Hộp đỏ lúc đầu có 4 nên hộp xanh cũng có 4.
Đoàn tàu đồ chơi có 8 toa. Có 2 toa trước hầm, 3 toa sau hầm. Mấy toa đang trong hầm?|3|Có 5 toa ngoài hầm nên còn 3 toa trong hầm.`)
skill(2,'Lần ngược hành động','Bắt đầu ở số cuối. Đọc các việc từ cuối lên và đổi thêm thành bớt, bớt thành thêm.','Cho đi 3 rồi còn 8. Trước khi cho có 8 + 3 = 11.',`
Mai được tặng thêm 4 nhãn vở thì có 10 nhãn. Trước đó Mai có mấy nhãn vở?|6|10 − 4 = 6.
Bình cho bạn 5 viên bi rồi được tặng thêm 2 viên. Bây giờ Bình có 12 viên. Lúc đầu Bình có mấy viên bi?|15|12 − 2 + 5 = 15.
Từ một số, An cộng 6 rồi bớt một chục được 18. Số đầu là bao nhiêu?|22|Một chục là 10. Đi ngược từ 18 được 28 rồi 22.
Các ô được đánh số từ trái sang phải. Mai đi sang phải 4 ô, Hà đi sang trái 3 ô. Cả hai dừng ở ô 15. Hai ô xuất phát cách nhau mấy bước?|7|Mai ở 11, Hà ở 18. Hai ô cách 7 bước.
Sau khi 3 bạn ra về và 7 bạn đến, sân có 20 bạn. Lúc đầu có mấy bạn?|16|Trước khi 7 bạn đến có 13 bạn, trước khi 3 bạn về có 16.`)
skill(2,'Ghép đủ các cặp','Giữ một lựa chọn ở nhóm đầu. Ghép lần lượt với mọi lựa chọn được phép ở nhóm sau.','Có áo đỏ và xanh, mỗi áo phối với quần đen hoặc trắng. Đếm từng áo được 2 + 2 = 4 bộ.',`
Gấu bông có 3 chiếc mũ khác nhau. Em có mấy cách chọn một chiếc mũ cho gấu?|3|Mỗi mũ cho một cách.
Quầy có 2 loại bánh và 3 loại nước uống. Em chọn một loại bánh và một loại nước uống. Có mấy cách chọn?|6|Mỗi bánh có 3 cách ghép.
Có 3 xe màu đỏ, trắng, đen và 2 lá cờ màu vàng, xanh. Em chọn 1 xe và 1 cờ. Xe đỏ chỉ được mang cờ vàng. Hai xe kia có thể mang một trong hai lá cờ. Có mấy cách chọn?|5|Theo từng xe có 1 + 2 + 2 cặp.
Có áo đỏ, xanh, vàng và mũ đỏ, xanh. Áo và mũ phải khác màu. Có mấy bộ?|4|Áo đỏ có 1 lựa chọn, xanh có 1, vàng có 2.
Phòng có 3 cửa. Em đi vào bằng một cửa rồi đi ra bằng một cửa khác. Có mấy cách chọn cửa vào và cửa ra?|6|Mỗi cửa vào còn đúng 2 cửa ra.`, 'cases')
skill(3,'Tách hình để đếm','Chia hình thành các hàng hoặc mảnh không chồng nhau rồi cộng. Có thể đếm hình bao ngoài rồi trừ lỗ.','Bảng 3 hàng, mỗi hàng 4 ô, khuyết 2 ô thì còn 12 − 2 = 10 ô.',`
Có 2 hàng gạch, mỗi hàng 5 viên. Cả hai hàng có bao nhiêu viên gạch?|10|5 + 5 = 10.
Sân được chia thành 4 hàng, mỗi hàng 6 ô. Người ta lát gạch tất cả các ô trừ 3 ô để trồng cây. Có bao nhiêu ô được lát gạch?|21|24 − 3 = 21.
Một bảng có 5 hàng và 5 cột. Em tô màu các ô nằm sát mép bảng. Có tất cả bao nhiêu ô được tô màu?|16|Bỏ vùng giữa 3 × 3 khỏi 25 ô.
Trong bảng 4 hàng 7 cột, tô hàng đầu, hàng cuối và cột đầu. Mấy ô khác nhau được tô?|16|Hai hàng có 14 ô. Cột đầu chỉ thêm 2 ô giữa.
Vườn có 6 hàng, mỗi hàng 5 cây. Các cây thẳng hàng, thẳng cột. Bỏ qua hàng đầu, hàng cuối và hai cột ngoài cùng. Còn mấy cây ở phía trong?|12|Bỏ hai hàng mép và hai cột mép. Còn 4 × 3 cây.`, 'cases')
skill(3,'Xét các khả năng','Chọn một đại lượng để thử theo thứ tự. Kiểm từng khả năng bằng điều kiện còn lại.','Túi có 3 đồng, mỗi đồng trị giá 1 hoặc 2 điểm. Muốn được 5 điểm phải có hai đồng 2 điểm.',`
Một con xúc xắc có 6 mặt, ghi các số từ 1 đến 6. Có mấy mặt ghi số lớn hơn 4?|2|Có 5 và 6.
Từ 1 đến 12 có mấy số vừa chẵn vừa lớn hơn 5?|4|6, 8, 10, 12.
Hai thẻ khác nhau lấy từ 1, 2, 3, 4 có tổng 5. Có mấy cặp nếu đổi thứ tự vẫn là cùng cặp?|2|1 ghép 4, 2 ghép 3.
Có 4 đồng, mỗi đồng được 2 hoặc 5 điểm. Muốn đúng 14 điểm cần mấy đồng 5 điểm?|2|Nếu cả bốn là 2 thì có 8. Mỗi lần thay thêm 3 điểm nên thay 2 lần.
Chuồng có 5 con gồm gà và thỏ, đếm được 14 chân. Có mấy con thỏ?|2|Nếu toàn gà thì 10 chân. Mỗi thỏ thêm 2 chân nên có 2 thỏ.`, 'cases')

skill(4, "Lần ngược từ kết quả", "Dùng khi đề cho biết số còn lại ở CUỐI CÙNG sau nhiều lần thêm, bớt hoặc chia, rồi hỏi số BAN ĐẦU. Ta vẽ sơ đồ từng bước và làm ngược phép tính từ cuối về đầu (bớt thành cộng, gấp đôi thành chia 2), sau đó thử chạy xuôi để kiểm tra.", "Ví dụ 1 (Phép tính xuôi–ngược): Một số gấp đôi rồi bớt 3 thì được 15. Tìm số ban đầu.\n• Đảo bớt 3 → cộng 3: 15 + 3 = 18.\n• Đảo gấp đôi → chia 2: 18 : 2 = 9. Thử lại: 9 × 2 − 3 = 15.\n\nVí dụ 2 (Bán hàng nhiều lượt): Quầy bánh bán 1/3 số bánh buổi sáng, buổi chiều bán thêm 5 chiếc thì còn 11 chiếc.\n• Trước buổi chiều có 11 + 5 = 16 chiếc (ứng với 2/3 ban đầu).\n• Ban đầu có 16 : 2 × 3 = 24 chiếc.\n\nVí dụ 3 (Di chuyển trên trục số): Robot tiến 6 bước, lùi 4 bước rồi đứng ở ô 15 → ban đầu ở ô 15 + 4 − 6 = 13.", `
Cho đi 7 thẻ còn 18. Lúc đầu có mấy thẻ?|25|18 + 7 = 25.
An được thêm một số kẹo bằng đúng số kẹo đang có. Sau khi cho bạn 6 chiếc, An còn 20 chiếc. Ban đầu An có mấy chiếc kẹo?|13|(20 + 6) : 2 = 13.
Cho đi một phần ba số bi, rồi nhận 5 thì có 21. Ban đầu có mấy viên?|24|16 viên là hai phần ba số đầu, mỗi phần là 8.
Một máy thực hiện hai việc theo thứ tự chưa biết, nhân đôi và cộng 4. Kết quả là 24. Hai số đầu có thể có chênh nhau bao nhiêu?|2|Nếu cộng cuối thì bắt đầu ở 10. Nếu nhân cuối thì bắt đầu ở 8.
Một rạp bán một nửa số vé còn lại rồi dành 9 vé cho khách mời. Lúc đó còn 17 vé. Trước hai việc có mấy vé?|52|Trước khi dành vé có 26. Đây là một nửa của 52.
`)
skill(4, "Đọc quan hệ trong hình", "Dùng khi các hình vuông hoặc hình chữ nhật ghép sát nhau. Ta tìm cạnh chung (cạnh bị che vào bên trong không còn nằm ở đường bao ngoài) rồi mới đếm chu vi hoặc tính diện tích.", "Đề: Ghép 2 hình vuông cạnh 3 cm thành một hình chữ nhật. Tính chu vi mới.\n• Hình mới có chiều dài 3 + 3 = 6 cm, chiều rộng 3 cm.\n• Đường ghép ở giữa nằm bên trong nên không tính vào chu vi.\n• Chu vi mới: (6 + 3) × 2 = 18 cm.", `
Hình vuông cạnh 4 cm có chu vi mấy cm?|16|Có bốn cạnh dài 4.
Ghép sát 3 hình vuông cạnh 2 cm thành một hàng. Chu vi hình chữ nhật mới là mấy cm?|16|Hình mới dài 6 và rộng 2.
Hai hình vuông bằng nhau ghép trọn một cạnh thành hình chữ nhật chu vi 30 cm. Một hình vuông có diện tích mấy cm²?|25|Chu vi mới gồm 6 cạnh nhỏ. Cạnh nhỏ là 5.
Một tấm bìa vuông chia thành 6 hàng, mỗi hàng 6 ô vuông. Cắt bỏ ô thứ 3 từ trái sang ở hàng trên cùng. Đường bao quanh tấm bìa dài thêm bằng mấy cạnh ô vuông?|2|Mất một cạnh ngoài, lộ thêm ba cạnh.
Hai vườn vuông cạnh 5 m chung trọn một cạnh. Rào quanh cả hai và chừa một cổng rộng 2 m. Cần mấy mét rào?|28|Bao ngoài dài 30 m, trừ 2 m cổng.
`)
skill(5, "Đếm theo điểm đổi quy luật", "Dùng khi đếm số lượng mà quy tắc tính BỊ THAY ĐỔI giữa chừng (ví dụ: đánh số trang 1–9 chỉ cần 1 chữ số mỗi trang, nhưng từ trang 10 trở đi cần 2 chữ số mỗi trang). Ta tách riêng từng đoạn có cùng quy tắc, tính từng đoạn rồi cộng lại.", "Ví dụ 1 (Đánh số trang sách): Từ trang 1 đến trang 12 cần bao nhiêu chữ số?\n• Đoạn 1 (trang 1–9): 9 trang × 1 chữ số = 9 chữ số.\n• Đoạn 2 (trang 10–12): (12 − 10 + 1) = 3 trang × 2 chữ số = 6 chữ số.\n• Tổng cộng: 9 + 6 = 15 chữ số.\n\nVí dụ 2 (Cước taxi bậc thang): 2 km đầu giá 15 nghìn/km, từ km thứ 3 giá 10 nghìn/km. Đi 5 km hết bao nhiêu?\n• Đoạn 1 (2 km đầu): 2 × 15 = 30 nghìn.\n• Đoạn 2 (3 km sau): 3 × 10 = 30 nghìn.\n• Tổng cộng: 30 + 30 = 60 nghìn.\n\nVí dụ 3 (Gắn đèn cầu): 3 nhịp đầu mỗi nhịp 2 đèn, 4 nhịp sau mỗi nhịp 3 đèn → 3×2 + 4×3 = 18 đèn.", `
Từ trang 10 đến trang 15, tính cả hai đầu, có mấy trang?|6|15 − 10 + 1 = 6.
Để đánh số các trang sách từ trang 1 đến hết trang 24, cần in tất cả bao nhiêu chữ số?|39|9 + 15 × 2 = 39.
Chỉ in số chẵn từ 2 đến 40. Cần mấy chữ số?|36|4 số chẵn một chữ số và 16 số chẵn hai chữ số.
Đánh các ngăn liên tiếp từ 1. Dùng đúng 105 chữ số. Ngăn cuối mang số mấy?|57|Sau 9 chữ số đầu còn 96, đủ cho 48 ngăn. Ngăn cuối là 57.
Một cây cầu có 12 nhịp. 3 nhịp đầu gắn mỗi nhịp 2 đèn, mỗi nhịp tiếp theo gắn 3 đèn. Thêm một đèn ở mỗi đầu cầu. Tổng có mấy đèn?|35|6 + 27 + 2 = 35.
`, 'cases')
skill(5, "Loại trừ bằng ràng buộc", "Dùng khi có nhiều manh mối cùng lúc (ví dụ: số chẵn, lớn hơn 3, các chữ số khác nhau). Ta viết tất cả khả năng ra trước, rồi dùng từng manh mối gạch bỏ các khả năng sai cho đến khi chỉ còn đúng đáp án thỏa MỌI điều kiện.", "Ví dụ 1 (Lọc số): Trong 3 số 2, 4, 7, tìm số vừa chẵn vừa lớn hơn 3.\n• Chẵn → loại 7, còn 2 và 4. Lớn hơn 3 → loại 2, chốt số 4.\n\nVí dụ 2 (Xếp hạng đội thi): 3 đội Sen, Trúc, Mai đạt giải 1, 2, 3. Sen đứng trước Trúc, Trúc đứng trước Mai → thứ tự bắt buộc: Sen (1), Trúc (2), Mai (3).\n\nVí dụ 3 (Mã khóa 2 chữ số từ 10–39): Tổng chữ số bằng 6 và hàng đơn vị chẵn.\n• Các số tổng 6: 15, 24, 33 → chỉ 24 có đơn vị chẵn và hai chữ số khác nhau.", `
Mã là một số trong 3, 5, 8. Mã chẵn. Mã là số mấy?|8|Chỉ 8 chẵn.
Ba cửa số 1, 2, 3 dùng đúng một lần. An chọn cửa lẻ, Bình chọn cửa 1. An chọn cửa mấy?|3|Cửa 1 đã có Bình nên An còn cửa 3.
A, B, C là ba chữ số khác nhau lấy từ 1, 2, 3. A lớn hơn B, C lẻ, A chẵn. C bằng mấy?|3|A là 2, B phải là 1. C là 3.
Một khoá là số từ 10 đến 39. Hai chữ số khác nhau, tổng là 6 và hàng đơn vị chẵn. Mã là bao nhiêu?|24|Các số có tổng 6 là 15, 24, 33. Chỉ 24 đạt đủ điều kiện.
Ba đội nhận ba giải 1, 2, 3. Đội Sen đứng trước Trúc, Trúc đứng trước Mai. Tổng số thứ hạng của Sen và Mai là bao nhiêu?|4|Thứ tự bắt buộc là Sen, Trúc, Mai. Cộng 1 và 3.
`)
skill(6, "Tìm chu kỳ chung", "Khi hai việc cứ lặp đi lặp lại, em hãy ghi riêng những lúc mỗi việc xảy ra. Tìm số đầu tiên có ở cả hai hàng mà đề cho phép tính.", "Hai chuông vừa cùng reo. Chuông A reo lại sau 4, 8, 12 phút. Chuông B reo lại sau 6, 12 phút. Số 12 xuất hiện ở cả hai hàng lần đầu, nên sau 12 phút hai chuông lại cùng reo.", `
Một đèn chớp sáng ở giây 0. Cứ sau 3 giây, đèn lại chớp một lần. Đèn vừa chớp ở giây thứ 9. Lần chớp tiếp theo là ở giây thứ mấy?|12|Đèn chớp ở các giây 0, 3, 6, 9. Đợi thêm 3 giây kể từ giây thứ 9, ta đến giây thứ 9 + 3 = 12.
Hai máy vừa cùng phát tín hiệu. Cứ sau 6 phút, máy A lại phát một lần. Cứ sau 8 phút, máy B lại phát một lần. Phải chờ ít nhất bao nhiêu phút để cả hai cùng phát tiếp?|24|Máy A phát lại sau 6, 12, 18, 24 phút. Máy B phát lại sau 8, 16, 24 phút. Số đầu tiên ở cả hai hàng là 24, nên phải chờ 24 phút.
Hai chuông vừa cùng reo. Chuông A cứ 4 phút reo một lần. Chuông B cứ 10 phút reo một lần. Trong 60 phút tới, hai chuông sẽ cùng reo mấy lần? Bỏ qua lúc bắt đầu và tính cả phút thứ 60.|3|Chuông B reo vào các phút 10, 20, 30, 40, 50, 60. Muốn A cũng reo thì số phút chờ phải chia hết cho 4. Chỉ có 20, 40 và 60 thỏa mãn, nên có 3 lần.
Ở cùng một bến, xe tuyến A đến lần đầu vào phút thứ 2, rồi cứ 6 phút lại có một chuyến. Xe tuyến B đến lần đầu vào phút thứ 5, rồi cứ 9 phút lại có một chuyến. Lần đầu hai tuyến có xe đến cùng lúc là phút thứ mấy?|14|Bắt đầu ở 2 rồi cộng 6, ta được các phút 2, 8, 14 của tuyến A. Bắt đầu ở 5 rồi cộng 9, ta được các phút 5, 14 của tuyến B. Phút thứ 5 chưa có xe A đến, nên phút thứ 14 là lần đầu cả hai cùng đến.
Mai in một hình màu vào mỗi ô trên dải giấy, từ trái sang phải. Màu lần lượt là đỏ, xanh dương, vàng, rồi lặp lại từ màu đỏ. Hình lần lượt là ngôi sao, hình tròn, tam giác, hình vuông, trái tim, rồi lặp lại từ ngôi sao. Ô số 1 có ngôi sao đỏ. Sau ô số 1, ô đầu tiên có ngôi sao đỏ là ô số mấy?|16|Bước 1: Ô 4 là hình vuông đỏ. Ô 6 là ngôi sao vàng. Cả hai đều chỉ đúng một phần.\\nBước 2: Sau ô 1, màu đỏ xuất hiện ở ô 4, 7, 10, 13, 16… Ngôi sao xuất hiện ở ô 6, 11, 16…\\nBước 3: Số đầu tiên có trong cả hai hàng là 16. Từ ô 1 đi thêm 15 bước thì tới ô 1 + 15 = 16.\\nĐáp số: Ô 16.
`)
skill(6, "Kiểm tra mệnh đề bằng phản ví dụ", "Với lời khẳng định về mọi trường hợp, hãy tìm một trường hợp đúng điều kiện nhưng sai kết luận. Hãy kiểm tra điều kiện trước khi xét kết luận.", "Số 2 chỉ có hai ước dương là 1 và 2 nên là số nguyên tố. Vì 2 chẵn, câu “Mọi số nguyên tố đều lẻ” sai.", `
Số chẵn dương nhỏ nhất là bao nhiêu?|2|0 chẵn nhưng không dương. Số 1 lẻ. Số tiếp theo là 2, vừa dương vừa chia hết cho 2.
Trong các số nguyên dương lẻ, số nhỏ nhất không phải là số nguyên tố là số nào?|1|Số 1 là số lẻ dương nhỏ nhất. Nó chỉ có một ước dương là 1, trong khi số nguyên tố phải có đúng hai ước dương.
Tìm số nguyên dương nhỏ nhất chia hết cho 2 và 4 nhưng không chia hết cho 8.|4|Bội dương nhỏ nhất của 4 là 4. Ta có 4 = 2 × 2, còn 4 chia cho 8 dư 4. Vậy 4 thỏa cả ba điều kiện.
Một bạn nói tổng hai số nguyên tố luôn chẵn. Tổng lẻ nhỏ nhất bác bỏ câu này bằng bao nhiêu?|5|Để có tổng lẻ, ta cần một số chẵn và một số lẻ. Số nguyên tố chẵn duy nhất là 2. Số nguyên tố lẻ nhỏ nhất là 3. Tổng nhỏ nhất cần tìm là 2 + 3 = 5.
Minh nói bình phương của mọi số nguyên đều lớn hơn chính số đó. Có bao nhiêu số nguyên khiến lời Minh sai?|2|0 và 1 bằng bình phương của chúng. Số âm nhỏ hơn mọi bình phương, số từ 2 trở lên tăng khi bình phương.
`)
skill(7, "Kiểm tra tỉ lệ", "Xác định đại lượng cố định. So sánh thương nếu tỉ lệ thuận, tích nếu tỉ lệ nghịch. Kiểm thêm một cặp số.", "Mua cùng loại gạo, 3 kg giá 45 nghìn thì mỗi kg 15 nghìn. Một khoản phí cố định làm thay đổi quan hệ này.", `
Mua 4 chai nước cùng giá hết 28 nghìn đồng. Mỗi chai giá bao nhiêu nghìn đồng?|7|28 : 4 = 7.
Một xe đi đều hết quãng đường trong 6 giờ. Nếu vận tốc tăng gấp 3 lần, xe đi hết quãng đường đó trong bao nhiêu giờ?|2|Tích vận tốc và thời gian giữ nguyên.
Phí giao hàng gồm 12 nghìn đồng cố định và 5 nghìn đồng cho mỗi ki-lô-mét. Giao hàng cách 6 km hết bao nhiêu nghìn đồng?|42|12 + 5 × 6 = 42.
Nếu chỉ có 3 người thợ, họ cần 8 giờ để làm xong việc. Thực tế, sau khi 3 người làm được 2 giờ thì có thêm 3 người cùng làm. Mọi người làm nhanh như nhau. Tính từ lúc bắt đầu, mất mấy giờ để xong việc?|5|Nếu giữ nguyên 3 thợ, họ còn phải làm 8 − 2 = 6 giờ. Nay số người tăng gấp đôi nên cùng phần việc đó chỉ cần 6 : 2 = 3 giờ. Tính cả 2 giờ đầu, tổng thời gian là 2 + 3 = 5 giờ.
Một ảnh rộng 12 cm, cao 8 cm. Phóng đều đến khi chiều cao tăng thêm 4 cm. Chiều rộng tăng mấy cm?|6|Tỉ số mới/cũ là 12/8. Chiều rộng mới 18.
`)
skill(7, "Cân bằng tổng để suy giá trị thiếu", "Đổi trung bình thành tổng. Khi thay một số, tính phần tổng tăng hoặc giảm.", "Ba số trung bình 7 có tổng 21. Biết hai số là 6 và 8 thì số còn lại là 7.", `
Trung bình của 4 và 10 là bao nhiêu?|7|(4 + 10) : 2 = 7.
Thời gian trung bình của 5 lượt chạy là 8 phút mỗi lượt. Bốn lượt đầu hết 31 phút. Lượt cuối mất bao nhiêu phút?|9|Trung bình mỗi lượt mất 8 phút nên cả 5 lượt mất 8 × 5 = 40 phút. Trừ đi 31 phút của bốn lượt đầu, lượt cuối mất 40 − 31 = 9 phút.
Nhóm 3 bạn trung bình 8 điểm và nhóm 2 bạn trung bình 6 điểm. Cả nhóm trung bình bao nhiêu?|7,2|(24 + 12) : 5 = 7,2.
Một dãy 6 số trung bình 10. Bỏ một số rồi thêm số 4 thì trung bình mới là 9. Số bị bỏ là bao nhiêu?|10|Tổng giảm 6 nên số cũ hơn 4 đúng 6.
Bốn ngày mỗi ngày cần đóng 25 gói để đạt kế hoạch. Ba ngày đầu đóng 20, 28, 24. Ngày cuối phải đóng mấy gói?|28|Tổng mục tiêu 100, đã đóng 72.
`)
skill(8, "Biến tình huống thành phương trình", "Chọn một ẩn kèm đơn vị. Viết hai biểu thức cho cùng một lượng, giải rồi thử lại.", "Ba túi bằng nhau thêm 2 viên bằng 17 viên. Gọi x là số viên mỗi túi, 3x + 2 = 17 cho x = 5.", `
Hai hộp có tất cả 18 chiếc bút. Nếu số bút trong hai hộp bằng nhau thì mỗi hộp có mấy chiếc?|9|2x = 18.
Ba vé cùng giá có tổng tiền thanh toán là 51 nghìn đồng, đã bao gồm 6 nghìn đồng phí chung. Mỗi vé giá bao nhiêu nghìn đồng?|15|3x + 6 = 51.
Đi x km thì tiền thuê xe theo gói A là 20 + 4x, theo gói B là 8 + 6x, cùng tính bằng nghìn đồng. Đi bao nhiêu ki-lô-mét thì hai gói có cùng giá?|6|12 = 2x.
Một xe đi nửa quãng đường với vận tốc 30 km/h, nửa sau 60 km/h, tổng thời gian 3 giờ. Quãng đường dài mấy km?|120|Gọi mỗi nửa là x. x/30 + x/60 = 3 nên x = 60.
Chiều ngang của bức ảnh dài hơn chiều cao 4 cm. Người ta ghép thêm một dải viền rộng 1 cm bên ngoài mỗi cạnh. Chu vi cả khung là 48 cm. Bức ảnh chưa có viền cao bao nhiêu cm?|8|Cạnh ngoài là x + 2 và x + 6. Hai cạnh cộng được 24 nên x = 8.
`)
skill(8, "So sánh bằng hiệu", "Lấy biểu thức thứ nhất trừ biểu thức thứ hai, thu gọn. Dấu của hiệu cho biết thứ tự.", "(x + 1)² − x² = 2x + 1, nên với x dương bình phương mới lớn hơn.", `
Hiệu của 3x + 7 và 3x khi x = 5 bằng bao nhiêu?|7|Hai phần 3x triệt tiêu.
(x + 2)² − x² khi x = 10 bằng bao nhiêu?|44|Hiệu là 4x + 4.
Với x nguyên không âm, giá trị nhỏ nhất của (x + 3)² − 6x là bao nhiêu?|9|Biểu thức bằng x² + 9, đạt 9 tại 0.
Hai số dương có tổng 20. Tích lớn nhất có thể là bao nhiêu?|100|Viết hai số là 10 + t và 10 − t. Tích 100 − t² đạt 100.
Một vườn vuông cạnh 12 m đổi thành hình chữ nhật bằng cách tăng một cạnh 3 m, giảm cạnh kia 3 m. Diện tích giảm mấy m²?|9|Hiệu 12² − (12 + 3)(12 − 3) = 3².
`)
skill(9, "Giao hai điều kiện", "Biểu diễn mỗi điều kiện bằng một phương trình hoặc một tập giá trị. Giữ các cặp thỏa cả hai rồi kiểm tra đơn vị.", "Hai số có tổng 10 và hiệu 2. Cộng hai phương trình được hai lần số lớn bằng 12.", `
Hai số có tổng 12 và hiệu 4. Số lớn bằng bao nhiêu?|8|(12 + 4)/2 = 8.
Quầy bán 10 vé gồm hai loại giá 20 nghìn đồng và 30 nghìn đồng, thu được 240 nghìn đồng. Có bao nhiêu vé loại 30 nghìn đồng?|4|So với toàn vé rẻ, chênh 40 nghìn, tức 4 vé đắt.
Tổng hai chữ số của một số có hai chữ số bằng 9. Đổi chỗ hai chữ số thì được số lớn hơn số ban đầu 27 đơn vị. Tìm số ban đầu.|36|Hiệu chữ số là 3. Chữ số hàng chục là 3, đơn vị là 6.
Có 14 món giá 3, 5 hoặc 7 nghìn, tổng 70 nghìn. Số món 3 nghìn bằng 2. Có mấy món 5 nghìn?|10|So với mức 5, mỗi món 3 phải đi cùng một món 7. Còn 14 − 4 = 10.
Hai đường biểu diễn mực nước theo giờ là 12 + 2t và 30 − t (cm). Khi hai mức bằng nhau, mức nước là mấy cm?|24|Giải t = 6 rồi thay vào 12 + 2t.
`)
skill(9, "Kiểm tra nghiệm sau biến đổi", "Ghi điều kiện để mỗi vế có nghĩa. Sau khi bình phương hay bỏ mẫu, thử nghiệm vào đề gốc.", "Với √x = x − 2, vế phải phải không âm. Nghiệm 1 của phương trình sau bình phương bị loại.", `
Giá trị nguyên nhỏ nhất để √(x − 3) có nghĩa là bao nhiêu?|3|x − 3 phải không âm.
Phương trình √x = 4 có nghiệm bằng bao nhiêu?|16|Bình phương rồi thử √16 = 4.
Phương trình √(x + 2) = x có bao nhiêu nghiệm thực?|1|Sau bình phương có 2 và −1. Vế phải không âm nên chỉ 2.
Giải √(2x + 3) = x. Nhập nghiệm thỏa đề gốc.|3|Bình phương cho 3 hoặc −1. Chỉ 3 có vế phải không âm.
Một hình vuông cạnh x mét có diện tích bằng 2x + 8 mét vuông. Cạnh dài mấy mét?|4|x² − 2x − 8 = 0 cho 4 và −2, loại chiều dài âm.
`)
skill(10, "Đếm qua biến cố đối", "Đếm toàn bộ kết quả rồi trừ nhóm vi phạm. Trước tiên xác định thứ tự có phân biệt không.", "Xâu 3 bit có 8 cách. Chỉ 000 không có số 1 nên có 7 xâu chứa ít nhất một số 1.", `
Em viết vào mỗi ô một chữ số 0 hoặc 1. Có hai ô xếp từ trái sang phải. Có bao nhiêu dãy khác nhau nếu được dùng lại chữ số và được viết 0 ở ô đầu?|4|2 × 2 = 4.
Có bao nhiêu dãy gồm 4 kí tự, mỗi kí tự là 0 hoặc 1, trong đó có ít nhất một kí tự 0?|15|16 trừ xâu 1111.
Từ 4 nữ và 3 nam chọn nhóm 3 người. Có bao nhiêu nhóm có ít nhất một nữ?|34|C(7,3) − C(3,3) = 34.
Mã gồm 3 chữ số từ 0 đến 9, được bắt đầu bằng 0. Có mấy mã lặp ít nhất một chữ số?|280|1000 − 10 × 9 × 8 = 280.
Gieo hai xúc xắc đều, độc lập. Xác suất ít nhất một mặt 6 là bao nhiêu? Nhập phân số.|11/36|Có 25 trong 36 kết quả không có mặt 6.
`)
skill(10, "Tìm cực trị trên miền cho phép", "Đưa biểu thức bậc hai về dạng bình phương. Kiểm tra đỉnh có nằm trong đoạn và so các đầu mút khi cần.", "Chi phí (x − 4)² + 3 nhỏ nhất là 3 nếu chọn được x = 4.", `
Giá trị nhỏ nhất của (x − 2)² + 5 trên tập số thực là bao nhiêu?|5|Bình phương nhỏ nhất bằng 0.
Tìm giá trị nhỏ nhất của (x − 5)² khi x thuộc đoạn [0; 3].|4|Điểm gần 5 nhất là 3.
Vườn chữ nhật rào ba cạnh bằng 20 m dây, cạnh kia dựa tường. Diện tích lớn nhất bằng mấy m²?|50|Với chiều rộng x, diện tích x(20 − 2x) = 50 − 2(x − 5)².
Với x nguyên từ 0 đến 5, giá trị lớn nhất của 7x − x² là bao nhiêu?|12|Đỉnh ở 3,5 nên thử 3 và 4, cùng cho 12.
Lợi nhuận P = 36 − (n − 6)² triệu đồng, với n nguyên từ 8 đến 12. Lợi nhuận cao nhất là mấy triệu?|32|Chọn số gần 6 nhất trong miền là 8.
`)
skill(11, "Nhìn sự thay đổi qua từng bước", "Xác định phần thay đổi là hiệu cố định, tỉ số cố định hay phụ thuộc bước. Ghi rõ chỉ số của trạng thái đầu.", "Ngày 1 có 5 chồi. Mỗi ngày gấp đôi, ngày 4 có 5 × 2³ = 40 chồi.", `
Số hạng đầu tiên là 7. Từ số hạng thứ hai, mỗi số bằng số ngay trước cộng 3. Số hạng thứ 4 là bao nhiêu?|16|Viết lần lượt 7, 10, 13, 16. Để đi từ số thứ nhất đến số thứ tư, ta cộng 3 đúng ba lần.
Ban đầu có 80 g một chất. Cứ sau mỗi giờ, khối lượng còn lại bằng một nửa khối lượng ở đầu giờ đó. Sau 3 giờ còn bao nhiêu gam?|10|80 × (1/2)³ = 10.
Đầu tháng thứ nhất, vườn có 100 cây. Cuối mỗi tháng, người ta trồng thêm số cây bằng 10% số cây đang có trong vườn. Sau đó họ trồng thêm 10 cây nữa. Sau hai tháng có mấy cây?|142|Tháng đầu thêm 10% của 100 là 10 cây rồi trồng thêm 10 cây nữa, được 120 cây. Tháng sau tính 10% của 120, được 12 cây. Tổng mới là 120 + 12 + 10 = 142 cây.
Một trò chơi cho em 0 điểm lúc bắt đầu. Cuối mỗi tháng, máy nhân đôi số điểm hiện có rồi cộng thêm 3 điểm. Sau 4 tháng, em có bao nhiêu điểm?|45|Tháng đầu được 0 × 2 + 3 = 3 điểm. Tháng thứ hai được 3 × 2 + 3 = 9 điểm. Hai tháng sau lần lượt được 9 × 2 + 3 = 21 và 21 × 2 + 3 = 45 điểm.
Trên giấy đã có 2 chấm. Lượt đầu em vẽ thêm 3 chấm. Từ lượt thứ hai, số chấm vẽ thêm trong mỗi lượt gấp đôi số chấm vẽ thêm ở lượt ngay trước. Sau 4 lượt có mấy chấm?|47|2 + 3 + 6 + 12 + 24 = 47.
`)
skill(11, "Tách các nhánh xác suất", "Vẽ nhánh theo thứ tự xảy ra. Nhân xác suất dọc một nhánh độc lập và cộng các nhánh loại trừ nhau.", "Hai lượt độc lập có xác suất thành công 1/2 mỗi lượt. Đúng một lần thành công gồm hai nhánh, tổng 1/2.", `
Hai đồng xu cân đối tung độc lập. Xác suất cả hai ngửa bằng bao nhiêu?|1/4|Nhân 1/2 với 1/2.
Hai máy hoạt động độc lập, có xác suất hỏng lần lượt là 1/5 và 1/4. Xác suất để cả hai máy đều hoạt động bình thường là bao nhiêu?|3/5|4/5 × 3/4 = 3/5.
Hai lượt độc lập có xác suất trúng 1/3 và 1/2. Xác suất trúng đúng một lượt là bao nhiêu?|1/2|1/3 × 1/2 + 2/3 × 1/2 = 1/2.
Ba cảm biến độc lập cùng xác suất báo 1/2. Hệ thống bật nếu ít nhất hai cảm biến báo. Xác suất bật là bao nhiêu?|1/2|8 kết quả đồng khả năng, 3 có đúng hai báo và 1 có ba báo.
Hai đường truyền độc lập có xác suất mất kết nối 1/10 và 1/5. Một gói đến nếu có ít nhất một đường tốt. Xác suất đến là bao nhiêu?|49/50|Chỉ thất bại khi cả hai cùng mất, xác suất 1/50.
`)
skill(12, "Tối ưu với ràng buộc thực tế", "Chọn biến và miền khả thi trước khi đạo hàm. So giá trị ở điểm dừng với các biên, rồi thử số nguyên lân cận nếu cần.", "Với P = 8x − x² trên [0,3], đỉnh ở 4 ngoài miền. P tăng trong đoạn nên chọn x = 3.", `
Trên đoạn [0; 5], f(x) = 6x − x² đạt lớn nhất tại x bằng bao nhiêu?|3|f′ = 6 − 2x đổi từ dương sang âm tại 3.
Tìm giá trị lớn nhất của 6x − x² khi x thuộc đoạn [4; 8].|8|Hàm giảm trên đoạn. Tại 4 giá trị là 8.
Từ tấm bìa vuông cạnh 12 cm, em cắt ở mỗi góc một hình vuông cạnh x cm. Gấp bốn mép lên để được một hộp không nắp. Cần chọn x bằng bao nhiêu cm để hộp có thể tích lớn nhất?|2|V = x(12 − 2x)². Đạo hàm bằng (12 − 2x)(12 − 6x). Hai biên cho thể tích 0.
Chi phí C(n) = n + 50/n, với n nguyên từ 1 đến 12. Chọn n để chi phí thấp nhất.|7|Hàm giảm rồi tăng qua √50. So 7 + 50/7 với 8 + 50/8, chọn 7.
Sản lượng theo thời gian t là S(t) = 12t² − t³, với 0 ≤ t ≤ 10. Sản lượng tăng nhanh nhất ở thời điểm t nào?|4|Cần tối đa tốc độ S′ = 24t − 3t², có đỉnh tại t = 4.
`)
skill(12, "Đổi góc nhìn khi có thông tin mới", "Lập bảng số lượng hoặc cây. Khi biết một điều kiện, thu hẹp mẫu số xuống đúng nhóm thỏa điều kiện.", "100 món có 20 món đỏ, trong đó 5 món lỗi. Trong nhóm đỏ, tỉ lệ lỗi là 5/20.", `
Trong 30 bạn học nhạc có 12 bạn chơi đàn. Chọn ngẫu nhiên một bạn trong nhóm học nhạc. Xác suất bạn ấy chơi đàn là bao nhiêu?|2/5|12/30 = 2/5.
Trong 60 vé mua trực tuyến có 6 vé đổi ngày. Trong 40 vé mua tại quầy có 4 vé đổi ngày. Chọn ngẫu nhiên một vé trong số vé đã đổi ngày. Xác suất vé đó được mua trực tuyến là bao nhiêu?|3/5|Trong 10 vé đổi có 6 vé online.
Xưởng A làm 80% sản phẩm, lỗi 1%. Xưởng B làm phần còn lại, lỗi 4%. Biết một món bị lỗi, xác suất từ B là bao nhiêu?|1/2|Hai phần lỗi là 0,008 và 0,008 nên chia đều.
Trong 1000 tin nhắn có 20 tin rác. Bộ lọc đánh dấu 18 tin rác và 49 tin thường. Chọn ngẫu nhiên một tin chưa được đánh dấu. Xác suất đó là tin rác bằng bao nhiêu?|2/933|Còn 2 tin rác trong 1000 − 67 = 933 tin.
Túi A có 2 bi đỏ, 1 xanh. Túi B có 1 đỏ, 3 xanh. Chọn ngẫu nhiên một túi rồi rút ngẫu nhiên một bi trong túi ấy. Bi rút ra đỏ. Xác suất đã chọn túi A là bao nhiêu?|8/11|Nhánh A và đỏ là 1/3, B và đỏ là 1/8. Chuẩn hóa được 8/11.
`)
// A second unseen context per skill keeps later checkpoints independent.
const laterContexts = [
  ['Dọc lối đi, bác thợ lát 2 viên gạch vàng rồi 1 viên gạch xanh. Bác cứ lát như thế. Trong 10 viên đầu có mấy viên màu vàng?|7|Ba nhóm đủ có 6 ô vàng. Ô thứ 10 là vàng.', 'Có 9 bạn trong hai đội. Đội Mây có 2 bạn đứng và 3 bạn ngồi. Đội Nắng có mấy bạn?|4|Đội Mây có 5, còn 4 bạn.'],
  ['Trên cân có vài quả cam. Thêm 6 quả rồi lấy 2 quả thì có 17 quả. Lúc đầu có mấy quả?|13|17 + 2 − 6 = 13.', 'Có ba chữ A, B, C. Viết mã hai chữ khác nhau, chữ đầu phải là A hoặc B. Có mấy mã?|4|A ghép B hoặc C, B ghép A hoặc C.'],
  ['Bảng 8 hàng 4 cột. Dán nhãn lên tất cả các ô ở cột đầu hoặc hàng cuối. Cần mấy nhãn?|11|Cột đầu 8 ô, hàng cuối thêm 3 ô.', 'Một cửa hàng chỉ bán hộp 3 hoặc 4 bánh. Mua đúng 3 hộp được 11 bánh. Có mấy hộp loại 4?|2|Ba hộp nhỏ có 9 bánh. Đổi hai hộp thành loại lớn.'],
  ['An cắt bỏ 8 cm ở một đầu sợi dây. An chia đều phần còn lại thành 3 đoạn, mỗi đoạn dài 11 cm. Lúc đầu sợi dây dài bao nhiêu xăng-ti-mét?|41|Ba đoạn còn lại dài 11 × 3 = 33 cm. Ghép lại đoạn đã cắt ở đầu dây, ta được 33 + 8 = 41 cm.', 'Xếp 4 bàn vuông cạnh 1 m thành khối 2 hàng, 2 cột. Nếu chuyển thành một hàng thẳng sát nhau thì mép ngoài dài thêm mấy mét?|2|Khối vuông có chu vi 8, dãy bàn có chu vi 10.'],
  ['Mỗi xe chở 12 hộp. Chỉ 5 xe đầu được chở thêm 2 hộp mỗi xe. Để chở đúng 106 hộp nếu xe nào cũng đầy, cần mấy xe?|8|5 xe đầu chở 70. Còn 36 hộp vừa 3 xe.', 'Ba thẻ ghi 12, 15, 18. An giữ thẻ chia hết cho 5, Vy giữ thẻ nhỏ hơn thẻ An. Thẻ còn lại ghi số mấy?|18|An giữ 15. Vy giữ 12.'],
  ['An trực lần đầu vào ngày 1, sau đó cứ 4 ngày lại trực. Bình trực lần đầu vào ngày 3, sau đó cứ 6 ngày lại trực. Ngày đầu tiên hai bạn cùng trực là ngày mấy?|9|Từ ngày 1, cộng thêm 4 ngày mỗi lần, An trực các ngày 1, 5, 9. Từ ngày 3, cộng thêm 6 ngày, Bình trực các ngày 3, 9. An không trực ngày 3, nên ngày 9 là lần đầu hai bạn cùng trực.', 'Một bạn nói mọi hình chữ nhật có chu vi 12 cm và cạnh nguyên dương đều có diện tích bằng nhau. Có bao nhiêu diện tích khác nhau?|3|Nửa chu vi là 12 : 2 = 6 cm. Chiều rộng không lớn hơn chiều dài nên chỉ có thể là 1, 2 hoặc 3 cm. Ba diện tích là 1 × 5 = 5 cm², 2 × 4 = 8 cm² và 3 × 3 = 9 cm². Đổi vị trí hai cạnh vẫn cho cùng diện tích.'],
  ['Một vòi chảy đều. Sau 3 phút trong thùng có 17 lít, sau 5 phút có 25 lít. Thùng có sẵn mấy lít lúc mở vòi?|5|Hai phút tăng 8 lít nên 3 phút tăng 12 lít.', 'Hai lớp trung bình lần lượt 7 và 9 điểm. Lớp đầu 30 bạn, lớp sau 10 bạn. Điểm trung bình chung bằng bao nhiêu?|7,5|Tổng điểm 210 + 90, chia 40.'],
  ['Hai bồn có 50 và 14 lít. Mỗi phút chuyển 3 lít từ bồn đầu sang bồn sau. Sau mấy phút lượng nước bằng nhau?|6|50 − 3t = 14 + 3t, nên t = 6.', 'Tăng cả hai kích thước của hình chữ nhật thêm 1 cm làm diện tích tăng 14 cm². Chu vi ban đầu là mấy cm?|26|Phần tăng bằng dài + rộng + 1. Tổng dài và rộng là 13.'],
  ['Bán 20 hộp gồm loại 4 bút và 7 bút được 101 bút. Có mấy hộp loại 4 bút?|13|So với 80 bút, phần thêm 21 ứng với 7 hộp lớn. Còn 13 hộp nhỏ.', 'Quãng đường dương s thỏa s² = 5s. Có mấy giá trị s phù hợp?|1|Hai nghiệm 0 và 5, chỉ 5 là dương.'],
  ['Chọn hai người từ 5 người trong đó có Lan. Có mấy cặp chứa Lan?|4|Tổng 10 cặp trừ 6 cặp từ bốn người kia.', 'Chi phí là (t − 4,5)² + 2. Chỉ đặt được t là số nguyên từ 1 đến 4. Chi phí nhỏ nhất bằng bao nhiêu?|2,25|Số nguyên khả thi gần 4,5 nhất là 4.'],
  ['Một máy lưu dữ liệu theo từng lượt. Lượt đầu máy lưu 5 byte. Mỗi lượt sau, lượng dữ liệu mới lưu nhiều hơn lượt trước 2 byte. Sau 5 lượt đã ghi tổng cộng mấy byte?|45|5 + 7 + 9 + 11 + 13 = 45.', 'Hai cầu thủ sút độc lập, xác suất ghi bàn lần lượt 3/4 và 2/3. Xác suất đúng một người ghi bàn là bao nhiêu?|5/12|3/4 × 1/3 + 1/4 × 2/3 = 5/12.'],
  ['Độ cao h(t) = 30t − 5t² mét trong 4 giây đầu. Trong khoảng từ giây 1 đến giây 2 kể cả hai đầu, độ cao lớn nhất là mấy mét?|40|h tăng trên đoạn vì đạo hàm dương. h(2) = 40.', 'Một lớp có 12 bạn đi xe buýt, 8 bạn đi bộ. Hôm nay 3 bạn đi xe buýt và 1 bạn đi bộ đến muộn. Chọn ngẫu nhiên một bạn đến đúng giờ. Xác suất bạn đó đi bộ là bao nhiêu?|7/16|Có 7 bạn đi bộ đúng giờ trên tổng số 16 bạn đúng giờ.']
];
laterContexts.forEach((pair, index) => pair.forEach((line, slot) => {
  const [prompt, answer, solution] = line.split('|');
  skillsByGrade[index + 1][slot].items.push({prompt, answer, solution});
}));
skill(4, "Đếm phần mới trong hình lặp", "Đánh dấu phần đã có rồi chỉ đếm những gì hình kế tiếp thêm vào. Thử quy tắc trên hai bước liên tiếp.", "Một hình vuông cần 4 que. Ghép hình vuông thứ hai chung một cạnh chỉ cần thêm 3 que, nên hai hình dùng 7 que.", `
Ba bậc thang có lần lượt 1, 2, 3 ô. Cả ba bậc có mấy ô?|6|1 + 2 + 3 = 6.
Em dùng que để xếp 5 tam giác liền nhau thành một dải. Mỗi cạnh cần 1 que. Mỗi tam giác mới dùng chung đúng 1 cạnh với phần đã xếp. Cần tất cả mấy que?|11|Tam giác đầu 3 que, sau đó thêm 2 que bốn lần.
Xếp những hình vuông bằng nhau thành một hàng, mỗi cạnh dùng 1 que. Hai hình liền nhau dùng chung 1 que. Xếp hết 31 que thì được mấy hình vuông nhỏ?|10|Sau 4 que đầu còn 27 que, đủ thêm 9 hình.
Sáu bàn vuông kê liền thành hàng. Mỗi cạnh ngoài đặt một ghế. Tách dãy thành hai hàng ba bàn, cách xa nhau. Số ghế tăng bao nhiêu?|2|Một chỗ ghép bị tách làm lộ hai cạnh mới.
Trên một hàng rào thẳng, đoạn giữa hai trụ liền nhau gọi là một khoang. Hàng rào có 9 khoang. Thêm 4 khoang vào một đầu hàng rào thì tổng cộng có mấy trụ?|14|13 khoang cần 14 trụ.
`, 'cases')
skill(4, "Chia trường hợp để đếm đủ", "Giữ một lựa chọn cố định rồi xét hết các lựa chọn còn lại.", "Chọn hai số từ 1, 2, 3. Viết số nhỏ trước được ba cặp 12, 13, 23.", `
Chọn một trong 3 bút và một trong 2 vở có mấy cách?|6|Mỗi bút ghép hai vở.
Dùng các chữ số 2, 4 và 6, em lập được bao nhiêu số có hai chữ số khác nhau?|6|Có 3 cách chọn hàng chục rồi 2 cách chọn đơn vị.
Có mấy số chẵn hai chữ số khác nhau lập từ 1, 2, 3, 4?|6|Tận cùng 2 hoặc 4, mỗi nhóm có 3 số.
Có mấy số chẵn hai chữ số khác nhau lập từ 0, 1, 2, 3?|5|Tận cùng 0 có 3 số. Tận cùng 2 chỉ có 12 và 32.
Bốn bạn bắt tay nhau, mỗi cặp bắt tay đúng một lần. Có mấy cái bắt tay?|6|Lần lượt đếm 3, 2, 1 cặp mới.
`, 'cases')
skill(4, "Loại trừ bằng manh mối", "Gạch những khả năng trái với từng manh mối. Thử lại mọi điều kiện.", "Trong 1, 3, 6 chỉ có 3 vừa lẻ vừa lớn hơn 2.", `
Một thẻ trong 4, 5, 6 mang số lẻ. Đó là số nào?|5|Chỉ 5 lẻ.
Số lớn hơn 10, nhỏ hơn 20 và chia hết cho cả 3 và 4. Đó là số nào?|12|Trong 12, 15, 18 chỉ 12 chia hết cho 4.
Ba bạn mỗi người giữ một thẻ khác nhau từ 2, 4, 6. Mai có thẻ lớn nhất. Thẻ An lớn hơn thẻ Vy. Thẻ An ghi mấy?|4|Mai giữ 6 nên An giữ 4.
Số có hai chữ số tổng bằng 8. Hàng chục gấp ba hàng đơn vị. Số ấy bằng bao nhiêu?|62|Tổng gồm bốn phần, mỗi phần bằng 2.
Ba hộp nặng 3, 5, 7 kg. Hộp A nhẹ hơn B và nặng hơn C. A và C nặng tổng cộng mấy kg?|8|C nhẹ nhất nên nặng 3, A ở giữa nặng 5.
`)
skill(5, "Lần ngược qua nhiều thời điểm", "Ghi phần còn lại sau từng lượt, rồi đi từ lượng cuối về lượng đầu.", "Cho đi một phần tư rồi còn 15. Ba phần còn lại bằng 15 nên ban đầu có 20.", `
Nhận thêm 11 vé rồi có 32. Ban đầu có mấy vé?|21|32 − 11 = 21.
Sau khi đem tặng một phần tư số táo, Mai còn 18 quả. Ban đầu Mai có bao nhiêu quả táo?|24|Ba phần bằng 18 nên bốn phần bằng 24.
Bán một phần ba số sách rồi bán nửa số còn lại, còn 12. Ban đầu có mấy cuốn?|36|Trước lượt hai có 24, trước lượt đầu có 36.
Bể vơi một nửa lượng nước rồi thêm 6 lít. Lặp lại hai việc ấy một lượt nữa thì có 16 lít. Ban đầu có mấy lít?|28|Trước lượt hai có (16 − 6) × 2 = 20. Trước lượt đầu có 28.
Một ảnh thu chiều rộng còn 75% rồi cắt đi 3 cm thì rộng 15 cm. Ảnh gốc rộng mấy cm?|24|18 cm bằng ba phần tư của 24 cm.
`)
skill(5, "Đọc cạnh và mặt khuất", "Phân biệt hình nhìn thấy với toàn bộ vật. Đếm phần chung ở mỗi chỗ ghép.", "Hai khối lập phương dán trọn một mặt có 12 mặt nhỏ ban đầu. Hai mặt bị che nên còn 10 mặt ngoài.", `
Một khối lập phương đứng trên bàn. Mấy mặt không chạm bàn?|5|Trong 6 mặt chỉ 1 mặt chạm bàn.
Ba khối lập phương đơn vị dán thẳng hàng. Tính cả đáy thì có mấy mặt đơn vị ở ngoài?|14|18 mặt trừ 4 mặt tại hai chỗ ghép.
Khối hộp dài 3, rộng 2, cao 1 đơn vị. Sơn cả sáu phía. Diện tích sơn bằng mấy đơn vị vuông?|22|Hai mặt mỗi loại 6, 3, 2.
Khối lập phương cạnh 4 ghép từ 64 khối đơn vị rồi sơn cả sáu phía. Mấy khối nhỏ được sơn đúng hai mặt?|24|Mỗi cạnh lớn có 2 khối ngoài góc, tổng 12 × 2.
Hai hộp kín cùng kích thước 2 × 3 × 4 cm. Dán hai mặt 3 × 4 vào nhau. Diện tích bao ngoài giảm mấy cm²?|24|Hai mặt diện tích 12 bị che.
`)
skill(5, "Tìm phần tăng trong hình lặp", "So hai hình liên tiếp. Chia lớp mới thành những phần dễ đếm rồi thử quy tắc ở bước xa.", "Mở rộng hình vuông từ cạnh 3 lên cạnh 4 cần thêm 4 + 3 ô, gồm một hàng và một cột ngắn.", `
Hình vuông cạnh 3 ô có mấy ô vuông đơn vị?|9|3 × 3 = 9.
Mở rộng một hình vuông gồm 4 hàng, mỗi hàng 4 ô, thành hình vuông gồm 5 hàng, mỗi hàng 5 ô. Cần thêm mấy ô vuông?|9|25 − 16 = 9.
Tam giác có các hàng 1, 2, 3 ô rồi tiếp tục mỗi hàng thêm 1 ô. Hình 8 hàng có mấy ô?|36|Ghép hàng đầu với hàng cuối được 9, có 4 cặp.
Mở rộng hình vuông thêm một đơn vị ở cả hai chiều cần thêm 31 ô. Cạnh cũ dài mấy ô?|15|Phần tăng gồm hai dải bằng cạnh cũ và một ô góc.
Một hội có 7 bạn. Mỗi cặp đã có một tấm thiệp chung. Có thêm 2 bạn. Cần thêm mấy thiệp để mọi cặp có thiệp?|15|Bạn thứ tám tạo 7 cặp mới, bạn thứ chín tạo 8.
`, 'cases')

skill(4, "Suy ngược nhiều bước (kiểu Ams & Archimedes)", "Ghi lượng còn lại sau từng lượt. Đi từ kết quả cuối, đảo ngược phép tính rồi chạy xuôi để kiểm tra.", "An tặng bạn một phần ba số nhãn dán của mình, rồi tặng tiếp 4 nhãn. An còn 12 nhãn. Trước lần tặng thứ hai, An có 12 + 4 = 16 nhãn. Đây là hai trong ba phần bằng nhau lúc đầu. Ban đầu An có 16 : 2 × 3 = 24 nhãn. Thử lại từ 24, An tặng 8 nhãn còn 16, tặng tiếp 4 thì còn 12.", `
Một hộp bi lấy ra một nửa số bi rồi thêm 5 viên vào hộp thì có 17 viên. Lúc đầu hộp có mấy viên bi?|24|Trước khi thêm 5 viên có 12 viên. Đây là một nửa số bi ban đầu nên lúc đầu có 24 viên.
Lan đọc 1/4 số trang sách trong ngày thứ nhất, ngày thứ hai đọc thêm 12 trang thì còn lại 30 trang chưa đọc. Quyển sách có bao nhiêu trang?|56|Trước ngày thứ hai còn 30 + 12 = 42 trang, ứng với 3/4 quyển sách. Vậy quyển sách có 42 : 3 × 4 = 56 trang.
Minh cho Tuấn một nửa số thẻ rồi cho thêm 2 thẻ. Sau đó Minh cho Hùng một nửa số thẻ còn lại và thêm 1 thẻ thì Minh còn 5 thẻ. Lúc đầu Minh có mấy thẻ?|28|Trước khi cho Hùng thêm 1 thẻ còn 6 thẻ, nên trước khi cho Hùng có 12 thẻ. Trước khi cho Tuấn thêm 2 thẻ có 14 thẻ, nên lúc đầu có 28 thẻ.
Ba bạn An, Bình, Chi có tổng cộng 48 viên bi. An cho Bình một số bi bằng đúng số bi Bình đang có; sau đó Bình cho Chi một số bi bằng đúng số bi Chi đang có thì cả ba bạn có số bi bằng nhau. Lúc đầu An có mấy viên bi?|28|Cuối cùng mỗi bạn có 16 viên. Trước khi Bình cho Chi (Chi gấp đôi), Chi có 8 và Bình có 24. Trước khi An cho Bình (Bình gấp đôi), Bình có 12 và An có 16 + 12 = 28 viên.
Một cửa hàng buổi sáng bán 1/3 số gạo, buổi chiều bán thêm 10 kg thì còn lại 26 kg. Lúc đầu cửa hàng có mấy kg gạo?|54|Trước buổi chiều còn 36 kg, ứng với 2/3 số gạo ban đầu, nên lúc đầu có 54 kg.
Hai bình có tổng 40 lít nước. Rót từ bình A sang bình B một lượng nước bằng đúng lượng nước bình B đang có, rồi lại rót từ bình B sang bình A một lượng bằng đúng lượng nước bình A còn lại thì hai bình bằng nhau. Lúc đầu bình A có mấy lít?|25|Cuối cùng mỗi bình có 20 lít. Trước lượt hai, bình A có 10 lít và bình B có 30 lít. Trước lượt đầu, bình B có 15 lít nên bình A có 25 lít.
`, 'answer')

skill(4, "Chia trường hợp có điều kiện (kiểu Ams & Archimedes)", "Cố định lựa chọn có ràng buộc chặt nhất trước (chữ số đầu khác 0, tận cùng chẵn/chia hết 5, hoặc phần lớn nhất). Liệt kê từng trường hợp rồi cộng không trùng.", "Lập số chẵn 2 chữ số khác nhau từ 0, 2, 5, 7: tận cùng 0 có 3 số; tận cùng 2 có 2 số vì hàng chục khác 0. Tổng 5 số.", `
Từ các chữ số 0, 3, 5, 8 lập được bao nhiêu số có 2 chữ số khác nhau và chia hết cho 5?|5|Tận cùng 0 có 3 số (30, 50, 80); tận cùng 5 có 2 số (35, 85). Tổng 5 số.
Có bao nhiêu số có 2 chữ số mà tổng hai chữ số của nó bằng 6?|6|Xét chữ số hàng chục từ 1 đến 6: 15, 24, 33, 42, 51, 60. Có 6 số.
Có bao nhiêu cách đổi 20 nghìn đồng chỉ dùng hai loại tờ 2 nghìn và 5 nghìn đồng (có thể chỉ dùng một loại)?|3|Xét số tờ 5 nghìn: 0 tờ (10 tờ 2 nghìn), 2 tờ (5 tờ 2 nghìn), 4 tờ (0 tờ 2 nghìn). Tổng 3 cách.
Cho các chữ số 0, 1, 2, 3, 4. Hỏi lập được bao nhiêu số chẵn có 3 chữ số khác nhau?|30|Tận cùng 0 có 4 × 3 = 12 số. Tận cùng 2 hoặc 4 có 2 × 3 × 3 = 18 số vì hàng trăm khác 0. Tổng 30 số.
Từ các chữ số 0, 1, 4, 5 lập được bao nhiêu số có 3 chữ số khác nhau và chia hết cho 5?|10|Tận cùng 0 có 3 × 2 = 6 số. Tận cùng 5 có 2 × 2 = 4 số. Tổng 10 số.
Ba bạn An, Bình, Chi chia 7 chiếc kẹo giống nhau sao cho mỗi bạn có ít nhất 1 chiếc và số kẹo của An lớn hơn hẳn mỗi bạn còn lại. Có mấy cách chia?|4|Xét số kẹo của An: 5 kẹo có 1 cách (1, 1); 4 kẹo có 2 cách (1, 2 và 2, 1); 3 kẹo có 1 cách (2, 2). Tổng 4 cách.
`, 'cases')

skill(5, "Suy ngược với tỉ số và phần trăm (kiểu Ams & Archimedes)", "Xác định lượng còn lại sau mỗi lượt ứng với phân số hay phần trăm nào của lượng ngay trước đó. Lần ngược từ cuối về đầu rồi thử xuôi lại.", "Còn 50% sau khi rót ra, rồi thêm 6 lít thành 24 lít. Trước khi thêm có 18 lít (ứng 50%), nên lúc đầu có 36 lít.", `
Một người bán 40% số cam thì còn lại 24 quả cam. Lúc đầu người đó có mấy quả cam?|40|24 quả ứng với 60% số cam, nên ban đầu có 24 : 60 × 100 = 40 quả.
Ngày đầu An đọc 1/3 số trang sách. Ngày thứ hai An đọc 1/2 số trang còn lại thì còn 18 trang chưa đọc. Quyển sách có bao nhiêu trang?|54|18 trang là 1/2 phần sau ngày đầu, nên sau ngày đầu còn 36 trang. Đây là 2/3 quyển sách nên sách có 54 trang.
Một cửa hàng ngày đầu bán 1/4 số vải và 3 m. Ngày thứ hai bán 1/3 số vải còn lại và 4 m thì cuối cùng còn 14 m. Lúc đầu cửa hàng có mấy mét vải?|40|Trước khi bán thêm 4 m có 18 m, ứng 2/3 lượng sau ngày đầu (27 m). Trước khi bán thêm 3 m có 30 m, ứng 3/4 ban đầu, nên lúc đầu có 40 m.
Ba lớp 5A, 5B, 5C trồng tất cả 108 cây. Lớp 5A chuyển 1/4 số cây của mình cho 5B, rồi 5B chuyển 1/3 số cây hiện có của mình cho 5C, cuối cùng 5C chuyển 1/5 số cây hiện có của mình cho 5A thì ba lớp có số cây bằng nhau. Lúc đầu lớp 5A trồng mấy cây?|36|Cuối cùng mỗi lớp 36 cây. Trước lượt ba, 5C có 45 cây (chuyển 9) nên 5A có 27. Trước lượt hai, 5B có 54 cây (chuyển 18) nên 5C có 27. Trước lượt đầu, 5A có 36 cây (ứng 3/4 là 27).
Một kho gạo xuất đi 25% số gạo rồi nhập thêm 15 tấn thì trong kho có 60 tấn. Lúc đầu kho có mấy tấn gạo?|60|Trước khi nhập 15 tấn có 45 tấn, ứng với 75% số gạo ban đầu, nên lúc đầu có 60 tấn.
Một giỏ táo, lần đầu lấy 1/2 số táo và 1 quả, lần hai lấy 1/2 số còn lại và 2 quả thì trong giỏ còn 3 quả. Lúc đầu giỏ có mấy quả táo?|22|Trước lần hai có (3 + 2) × 2 = 10 quả. Trước lần đầu có (10 + 1) × 2 = 22 quả.
`, 'answer')

skill(5, "Chia trường hợp & đếm đủ cấu hình (kiểu Ams & Archimedes)", "Phân loại theo một dấu hiệu rõ ràng (chữ số đầu/cuối, tính chẵn lẻ, hoặc màu cố định) để mọi cách rơi vào đúng một trường hợp. Đếm từng trường hợp rồi cộng lại.", "Ví dụ 1 (Lập số có số 0): Số 3 chữ số khác nhau chia hết 5 từ {0, 2, 3, 5}.\n• TH1 (tận cùng 0): hàng trăm 3 cách, chục 2 cách → 6 số.\n• TH2 (tận cùng 5): hàng trăm khác 0 nên 2 cách, chục 2 cách → 4 số.\n• Tổng: 6 + 4 = 10 số.\n\nVí dụ 2 (Chọn bộ có tổng chẵn): Chọn 3 số từ {1..6} có tổng chẵn.\n• TH1 (3 số chẵn): 1 cách {2, 4, 6}.\n• TH2 (1 chẵn + 2 lẻ): 3 × 3 = 9 cách.\n• Tổng: 1 + 9 = 10 cách.", `
Có mấy hình tam giác trong một hình chữ nhật được vẽ cả hai đường chéo?|8|Có 4 tam giác đơn nhỏ và 4 tam giác ghép đôi. Tổng 8 tam giác.
Từ các chữ số 0, 2, 4, 5, 7 lập được bao nhiêu số lẻ có 3 chữ số khác nhau?|18|Hàng đơn vị là 5 hoặc 7 (2 cách). Hàng trăm khác 0 và khác hàng đơn vị (3 cách), hàng chục còn 3 cách. Tổng 2 × 3 × 3 = 18 số.
Có bao nhiêu số có 3 chữ số khác nhau lập từ 1, 2, 3, 4 và chia hết cho 3?|12|Chỉ có hai bộ ba chữ số tổng chia hết cho 3 là {1, 2, 3} và {2, 3, 4}. Mỗi bộ lập được 6 số nên có 12 số.
Có bao nhiêu cách chọn 3 số khác nhau từ 1, 2, 3, 4, 5, 6 sao cho tổng của ba số đó là số chẵn (không phân biệt thứ tự)?|10|Trường hợp 3 số chẵn có 1 cách {2, 4, 6}. Trường hợp 1 chẵn và 2 lẻ có 3 × 3 = 9 cách. Tổng 10 cách.
Từ các chữ số 0, 1, 2, 3, 5 lập được bao nhiêu số có 3 chữ số khác nhau lớn hơn 300 và chia hết cho 5?|9|Hàng trăm là 3 có 2 × 3 = 6 số (tận cùng 0 hoặc 5). Hàng trăm là 5 chỉ có tận cùng 0 nên có 3 số. Tổng 9 số.
Bốn ghế đặt quanh một bàn tròn, đánh số lần lượt 1, 2, 3, 4. Ghế 4 cũng cạnh ghế 1. Chọn màu đỏ, xanh hoặc vàng cho từng ghế. Có thể dùng lại màu, nhưng hai ghế cạnh nhau phải khác màu. Có mấy cách tô?|18|Chọn màu ghế 1 có 3 cách. Nếu ghế 3 cùng màu với ghế 1, mỗi ghế 2 và 4 đều còn 2 màu để chọn. Có 3 × 2 × 2 = 12 cách. Nếu ghế 3 khác màu với ghế 1, có 2 cách chọn màu ghế 3. Ghế 2 và ghế 4 đều phải dùng màu thứ ba. Có 3 × 2 = 6 cách. Tổng cộng 12 + 6 = 18 cách.
`, 'cases')

skill(6, "Số học nền Chuyên 10: Số chính phương & Nghiệm nguyên sơ cấp", "Dùng phân tích thừa số nguyên tố (số mũ chẵn), chữ số tận cùng / số dư chia 3, 4 và kỹ thuật tách ước số để giải phương trình nghiệm nguyên cơ bản.", "Muốn 72 × k là số chính phương: phân tích 72 = 2³ × 3². Thừa số 2 có số mũ lẻ (3), nên cần nhân tối thiểu k = 2 để thành 2⁴ × 3² = 12².", `
Trong các số 2022, 2023, 2024, 2025, số nào là số chính phương?|2025|Số chính phương không thể tận cùng bằng 2 hoặc 3 (loại 2022, 2023). Thử 45² = 2025 nên 2025 là số chính phương (2024 nằm giữa 44² = 1936 và 45² = 2025).
Tìm số tự nhiên k nhỏ nhất lớn hơn 0 sao cho 72 × k là một số chính phương.|2|Phân tích 72 = 2³ × 3². Để mọi thừa số nguyên tố có số mũ chẵn, cần bổ sung ít nhất một thừa số 2 ⇒ k = 2 (khi đó 72 × 2 = 144 = 12²).
Tính tổng tất cả các số nguyên dương n sao cho (n + 9) chia hết cho (n + 1).|11|Tách n + 9 = (n + 1) + 8. Để (n + 9) chia hết cho (n + 1) thì 8 phải chia hết cho (n + 1). Vì n ≥ 1 nên n + 1 ≥ 2, suy ra n + 1 ∈ {2, 4, 8} ⇒ n ∈ {1, 3, 7}. Tổng = 1 + 3 + 7 = 11.
Có bao nhiêu cặp số tự nhiên (x, y) (với x ≥ 0, y ≥ 0) thỏa mãn (x + 1)(y + 2) = 12?|5|Các ước dương của 12 là 1, 2, 3, 4, 6, 12. Vì y ≥ 0 nên y + 2 ≥ 2, suy ra y + 2 ∈ {2, 3, 4, 6, 12}. Tương ứng có 5 cặp (x, y): (5, 0), (3, 1), (2, 2), (1, 4), (0, 10).
Tìm số tự nhiên k nhỏ nhất lớn hơn 0 để 180 × k là một số chính phương.|5|Phân tích 180 = 2² × 3² × 5¹. Chỉ có thừa số 5 mang số mũ lẻ, nên k nhỏ nhất bằng 5 (khi đó 180 × 5 = 900 = 30²).
Có bao nhiêu số nguyên dương n sao cho (2n + 10) chia hết cho (n + 1)?|3|Tách 2n + 10 = 2(n + 1) + 8 ⇒ 8 phải chia hết cho (n + 1). Với n ≥ 1 thì n + 1 ≥ 2, nên n + 1 ∈ {2, 4, 8} ⇒ n ∈ {1, 3, 7}. Có 3 số.
`, 'answer')

skill(6, "Bốc bao nhiêu viên bi thì chắc chắn có 4 viên cùng màu?", "Hộp có 5 viên bi đỏ, 5 viên bi xanh và 5 viên bi vàng. Em nhắm mắt bốc từng viên và giữ lại. Em vừa bốc được 3 đỏ, 3 xanh và 3 vàng. Đã có màu nào đủ 4 viên chưa?", "Bốc 9 viên vẫn có thể được 3 đỏ, 3 xanh và 3 vàng. Chưa màu nào đủ 4 viên. Nếu trước đó chưa có màu nào đủ 4 viên thì viên thứ 10, dù màu gì, cũng làm cho một nhóm có 4 viên. Vậy phải bốc ít nhất 10 viên mới chắc chắn có 4 viên cùng màu.", `
Một năm có 12 tháng. Cần ít nhất bao nhiêu bạn để chắc chắn có hai bạn sinh cùng tháng, dù khác năm sinh?|13|Với 12 bạn, mỗi bạn có thể sinh vào một tháng khác nhau. Bạn thứ 13 sinh vào một trong 12 tháng ấy. Nếu chưa có hai bạn trùng tháng thì tháng nào cũng đã có một bạn, nên bạn thứ 13 sẽ trùng tháng với một bạn trước đó.
Hộp có 8 viên bi đỏ, 6 viên bi xanh và 5 viên bi vàng. Em bốc từng viên mà không nhìn và không bỏ lại vào hộp. Cần bốc ít nhất bao nhiêu viên để chắc chắn có 4 viên cùng màu?|10|Nếu chưa có màu nào đủ 4 viên, mỗi màu chỉ có thể có nhiều nhất 3 viên. Em có thể bốc 3 đỏ, 3 xanh và 3 vàng, tức 9 viên. Khi ấy viên thứ 10 thuộc màu nào thì màu đó đủ 4 viên. Nếu một màu đã đủ 4 viên từ trước, em cũng đạt yêu cầu.
Chọn các số tự nhiên khác nhau. Cần chọn ít nhất bao nhiêu số để chắc chắn có hai số mà khi lấy số lớn trừ số bé, hiệu chia hết cho 7?|8|Chọn 0, 1, 2, 3, 4, 5, 6 thì chưa có hiệu nào chia hết cho 7. Khi chia một số tự nhiên cho 7, số dư chỉ có thể là 0, 1, 2, 3, 4, 5 hoặc 6. Có 8 số mà chỉ có 7 số dư nên ít nhất hai số cùng dư. Khi trừ hai số ấy, phần dư bị trừ hết, chỉ còn một bội của 7.
Từ các số 1 đến 20, cần chọn ít nhất bao nhiêu số khác nhau để chắc chắn có hai số cộng lại bằng 21?|11|Ghép số bé nhất với số lớn nhất, rồi tiếp tục ghép vào trong. Ta có 10 cặp từ (1, 20), (2, 19) đến (10, 11). Chọn 1 đến 10 thì chưa có cặp nào đủ hai số. Muốn tránh chọn cả cặp, mỗi cặp chỉ được chọn một số, nên không thể chọn quá 10 số. Chọn 11 số thì chắc chắn có một cặp đủ hai số.
Hộp có 7 bút đỏ, 9 bút xanh và 4 bút tím. Em lấy từng chiếc, không nhìn và không bỏ lại. Cần lấy ít nhất bao nhiêu chiếc để chắc chắn có 5 chiếc cùng màu?|13|Em có thể lấy 4 bút đỏ, 4 bút xanh và 4 bút tím mà chưa đủ 5 chiếc cùng màu. Đó là 12 chiếc và cũng là nhiều nhất có thể lấy mà chưa đạt yêu cầu. Khi ấy bút tím đã hết. Chiếc thứ 13 là đỏ hoặc xanh nên sẽ có 5 chiếc cùng màu.
Lớp 6A có 37 bạn. Xếp mỗi bạn vào nhóm ứng với tháng sinh của mình. Dù các bạn sinh vào những tháng nào, nhóm đông nhất cũng có ít nhất mấy bạn?|4|Nếu mỗi tháng có nhiều nhất 3 bạn thì cả lớp chỉ có tối đa 12 × 3 = 36 bạn. Lớp có 37 bạn nên phải có tháng có ít nhất 4 bạn. Một tháng có 4 bạn và 11 tháng còn lại mỗi tháng 3 bạn là vừa đủ 37 bạn. Vì thế không thể chắc chắn có tới 5 bạn cùng tháng.
`, 'cases')

skill(6, "Bất biến, Chẵn–lẻ & Chiến lược trò chơi (Nền Chuyên 10)", "Khi quá trình biến đổi qua rất nhiều bước, hãy tìm đại lượng KHÔNG ĐỔI (tính chẵn–lẻ, tổng cộng thêm hằng số, hoặc màu ô bàn cờ). Trong trò chơi bốc sỏi 2 người, hãy giữ tổng mỗi cặp lượt bằng (1 + tối đa) để luôn làm chủ cuộc chơi.", "Bốc 1, 2 hoặc 3 viên từ 21 viên (ai bốc viên cuối thắng): mỗi cặp lượt giữ tổng 1 + 3 = 4. Vì 21 = 4×5 + 1, người đi trước bốc 1 viên để đưa về bội của 4 (20), sau đó luôn bốc bù (4 − k).", `
Trên bàn có 15 đồng xu đang ngửa. Mỗi lượt ta phải lật đồng thời đúng 2 đồng xu bất kỳ. Hỏi sau nhiều lượt lật, số đồng xu đang sấp LỚN NHẤT có thể đạt được là bao nhiêu?|14|Mỗi lần lật 2 đồng xu, số đồng xu sấp chỉ thay đổi +2, 0 hoặc −2, nên số đồng xu sấp LUÔN LÀ SỐ CHẴN (bất biến chẵn–lẻ). Số chẵn lớn nhất không vượt quá 15 là 14 (đạt được sau 7 lượt lật các cặp riêng biệt).
Trên bàn có 21 viên kẹo. An lấy trước, rồi đến Bình. Hai bạn cứ thay nhau lấy, mỗi lượt lấy 1, 2 hoặc 3 viên. Ai lấy viên cuối thì thắng. Lượt đầu An cần lấy mấy viên để luôn có cách thắng dù Bình lấy thế nào?|1|An lấy 1 viên, còn 20 viên. Sau đó Bình lấy 1, 2 hoặc 3 viên thì An lần lượt lấy 3, 2 hoặc 1 viên. Mỗi lần như vậy hai bạn lấy đúng 4 viên. Vì 20 = 5 × 4, sau 5 lần ghép hai lượt như thế, An lấy viên cuối. Nếu An lấy 2 hoặc 3 viên ngay đầu, Bình có thể lấy bù cho còn 16 và dùng chính cách này để thắng.
Trên bảng viết 10 số 1, 2, 3, ..., 10. Mỗi bước xóa 2 số a, b bất kỳ rồi viết thay bằng số (a + b − 1). Sau 9 bước chỉ còn đúng 1 số trên bảng. Số cuối cùng đó bằng bao nhiêu?|46|Tổng ban đầu của 10 số là 1 + 2 + ... + 10 = 55. Mỗi bước thay a, b bằng a + b − 1 làm tổng các số trên bảng giảm đi đúng 1 (bất biến thay đổi đều). Sau 9 bước, số cuối cùng là 55 − 9 = 46.
Trên bàn cờ có 4 hàng, mỗi hàng 4 ô. Bỏ ô ở góc trên bên trái và ô ở góc dưới bên phải. Mỗi quân domino che kín hai ô chung một cạnh, nằm ngang hoặc dọc. Không được đặt chồng lên nhau hay che ô đã bỏ. Có thể đặt nhiều nhất bao nhiêu quân?|6|Một bàn cờ có 8 ô xanh và 8 ô trắng xen kẽ. Hai ô đã bỏ đều màu trắng, nên chỉ còn 6 ô trắng. Mỗi quân phải che một ô trắng và một ô xanh. Vì thế không thể đặt quân thứ 7. Đặt ngang 1 quân ở hàng đầu, 2 quân ở mỗi hàng giữa và 1 quân ở hàng cuối như hình. Vậy đặt được 1 + 2 + 2 + 1 = 6 quân.
Trên bảng viết 8 số 2, 4, 6, 8, 10, 12, 14, 16. Mỗi bước xóa 2 số a, b rồi viết thay bằng (a + b + 2). Sau 7 bước chỉ còn 1 số trên bảng. Số cuối cùng là bao nhiêu?|86|Tổng 8 số ban đầu là (2 + 16) × 8 : 2 = 72. Mỗi bước làm tổng tăng thêm đúng 2. Sau 7 bước, số cuối cùng là 72 + 7 × 2 = 86.
An và Bình có 27 viên sỏi. Hai bạn thay nhau lấy sỏi. Mỗi lượt được lấy 1, 2, 3 hoặc 4 viên. Ai lấy viên cuối thì thắng. An đi trước. An phải lấy mấy viên ở lượt đầu để sau đó luôn có cách thắng?|2|An lấy 2 viên, còn 25. Từ đây nếu Bình lấy 1, 2, 3 hoặc 4 viên thì An lấy tương ứng 4, 3, 2 hoặc 1 viên. Cứ hết lượt An lại bớt được 5 viên so với hai lượt trước. Sau 5 cặp lượt như vậy, An lấy viên cuối. Nếu An lấy 1, 3 hoặc 4 viên ngay đầu, Bình có thể để lại 25 hoặc 20 viên rồi làm tương tự.
`, 'answer')

skill(6, "Cực trị rời rạc & Đánh giá chặn (Nền Chuyên 10)", "Muốn tìm Giá trị lớn nhất (GTLN) hay nhỏ nhất (GTNN), luôn thực hiện đủ 2 bước: (1) Đánh giá chặn bằng tính chất bình phương không âm, trị tuyệt đối không âm hoặc phân bổ cực hạn; (2) Chỉ ra cụ thể giá trị biến đạt dấu bằng.", "Với A = (x − 4)² + 7: vì (x − 4)² ≥ 0 với mọi x nên A ≥ 7. Dấu bằng xảy ra khi x = 4 ⇒ GTNN của A bằng 7.", `
Hai số tự nhiên có tổng bằng 15. Tích LỚN NHẤT có thể của hai số đó bằng bao nhiêu?|56|Hai số càng gần nhau thì tích càng lớn. Với tổng 15, cặp gần nhau nhất là 7 và 8, cho tích lớn nhất là 7 × 8 = 56.
Với x là số nguyên, giá trị NHỎ NHẤT của biểu thức A = (x − 4)² + 7 bằng bao nhiêu?|7|Vì bình phương luôn không âm nên (x − 4)² ≥ 0 với mọi x ⇒ A ≥ 0 + 7 = 7. Dấu bằng đạt được khi x = 4.
Với x là số nguyên, giá trị LỚN NHẤT của phân số B = 12 / (|x − 3| + 2) bằng bao nhiêu?|6|Phân số có tử dương 12 không đổi nên lớn nhất khi mẫu dương nhỏ nhất. Vì |x − 3| ≥ 0 nên mẫu |x − 3| + 2 ≥ 2 (đạt khi x = 3). Vậy GTLN của B là 12 : 2 = 6.
Dùng đủ 4 chữ số 1, 2, 3, 4 (mỗi chữ số đúng 1 lần) để lập hai số có 2 chữ số sao cho TÍCH của chúng là LỚN NHẤT. Tích lớn nhất đó bằng bao nhiêu?|1312|Chữ số hàng chục phải là 4 và 3 để lớn nhất. So hai cách ghép: 42 × 31 = 1302 và 41 × 32 = 1312. Vì 41 và 32 gần nhau hơn nên tích lớn nhất là 1312.
Với n là số nguyên, giá trị LỚN NHẤT của biểu thức P = 20 − (n + 2)² bằng bao nhiêu?|20|Vì (n + 2)² ≥ 0 nên P = 20 − (n + 2)² ≤ 20. Dấu bằng xảy ra khi n = −2.
Có 5 số nguyên dương khác nhau có tổng bằng 25. Giá trị LỚN NHẤT có thể của số lớn nhất trong 5 số đó là bao nhiêu?|15|Để số lớn nhất đạt cực đại, 4 số nguyên dương khác nhau còn lại phải nhận các giá trị nhỏ nhất có thể là 1, 2, 3, 4 (tổng 10). Vậy số lớn nhất tối đa là 25 − 10 = 15.
`, 'cases')
