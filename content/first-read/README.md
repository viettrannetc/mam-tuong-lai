# Đọc lần đầu trên Mầm

## Bốc bi và nguyên lý Dirichlet trong bài LOG-6-3

Mai và Nam là hai hồ sơ mô phỏng dùng cùng mô hình cục bộ `gemma4:12b`. Mỗi lượt có một đề và lời nhắc riêng. Hai hồ sơ không nhận câu trả lời của nhau. Mỗi hồ sơ tự kể cách làm và ghi điều còn vướng. Việc cả hai cùng trả lời giống nhau hoặc cùng không báo vướng vẫn cần được kiểm tra lại.

File `LOG-6-3.json` lưu những lượt đối chiếu dưới đây. Nội dung học sinh nhận nằm trong `text` và `question`. Tám bài cuối dùng chung đoạn `reading`. Mỗi lời kể được giữ nguyên, kể cả câu sai. Tệp này chỉ ghi một số lượt cụ thể của bài bốc bi, chưa chứng nhận toàn bộ chương trình.

- `initial-0` – Cả hai nhắc được định nghĩa rồi cùng nói lấy 4 con chim vẫn chưa chắc có 1 con. Cả hai để trống ô báo vướng.
- `initial-1` – Khi chỉ đọc câu về 4 viên cùng màu, cả hai nhận ra chưa biết hộp có bao nhiêu màu. Nam còn nhớ phải cộng thêm một viên.
- `confirmation-4` – Ở bản trung gian, đề có đủ ba màu và số viên ban đầu. Cả hai đưa ra trường hợp 3 đỏ, 3 xanh, 3 vàng và giải thích viên thứ 10 làm một màu đủ 4.
- `confirmation-7` – Đổi sang bốn màu và yêu cầu ba viên cùng màu. Mai trả lời 13, Nam trả lời 10. Đúng ra có thể bốc 2 viên mỗi màu, tức 8 viên, và phải lấy 9 để chắc chắn.
- `final-transfer-0` đến `final-transfer-7` – Cho đọc bốn đoạn dạy cách vẽ lại theo số màu, số viên cần có và lượng bi thật trong hộp. Sau đó từng bạn tự làm một câu, không nhận gợi ý riêng, đáp án hoặc lời giải của câu đó. Hai bạn cùng tìm đúng số cần bốc, đồng thời nêu được cách bốc ít hơn một viên mà chưa đạt. Câu đầu dùng lại đề đã sai. Bộ này có cả trường hợp quen thuộc và biến thể đổi dữ kiện.

| Số bi từng màu | Cần cùng màu | Có thể chưa đủ | Chắc chắn đủ | Mai | Nam |
|---|---:|---:|---:|---:|---:|
| 6, 5, 7, 8 | 3 | 8 | 9 | 9 | 9 |
| 5, 5 | 4 | 6 | 7 | 7 | 7 |
| 6, 7, 8 | 5 | 12 | 13 | 13 | 13 |
| 5, 8, 2, 6 | 4 | 11 | 12 | 12 | 12 |
| 5, 5, 5 | 4 | 9 | 10 | 10 | 10 |
| 7, 7, 7, 7 | 5 | 16 | 17 | 17 | 17 |
| 6, 5, 4, 8, 7 | 3 | 10 | 11 | 11 | 11 |
| 5, 4, 7 | 2 | 3 | 4 | 4 | 4 |

Có thể kiểm tra các ngưỡng bằng `python content/first-read/check_marbles.py`. Chương trình liệt kê số bi có thể lấy từ mỗi màu rồi tìm lần bốc nhiều nhất vẫn chưa đạt. Phần nhận xét về cách hiểu dựa trên việc đọc từng lời kể.

### Lượt hội chợ ngày 02/01/2027

Bản cũ cho sẵn 3 đỏ, 3 xanh và 3 vàng. Bản hội chợ bắt đầu bằng một quyết định. Em muốn trúng gấu bông và chỉ được mua vé một lần. Em biết mỗi màu có 5 viên và được tự thử số vé trước khi mở từng bước. Hình 9 viên chỉ hiện trong lời giải hoặc khi một lượt thử cho ra đúng kết quả đó.

`fair-reading.json` ghi tóm tắt hai lượt mô phỏng độc lập của Mai và Nam bằng hai sub-agent trong phiên Codex. Hai bạn chỉ đọc tình huống, luật chơi và câu hỏi trước khi trả lời. Cả hai chọn 10 vé, giải thích được vì sao 9 vé vẫn có thể thua và tìm đúng ngưỡng của 8 biến thể. Mai phân biệt được may mắn với chắc thắng. Nam ban đầu nghĩ phải đoán trước màu rồi hiểu nhờ câu “Màu nào cũng được!”. Hai bạn còn làm đúng 6 bộ thẻ. Sau khi Nam nhắc rằng cách xếp hàng chưa rõ, phần hướng dẫn đã nói rõ mỗi đôi ở một hàng và mỗi thẻ không ghép được ở một hàng riêng. `cardRuleRead` và `publishedCardRule` lưu hai bản khác nhau. Chưa dùng học sinh thật để xác nhận.

Các tệp JSON của những lượt trước được giữ nguyên để tra lại câu chữ và cả những lần hiểu nhầm. Hai chương trình kiểm tra đối chiếu tách biệt bản lưu và nội dung đang chạy. Chúng kiểm tra phép tính, từng lần bốc có thể xảy ra và cách lấy thẻ của từng hồ sơ.

## Ghép hai thẻ thành một đôi

`cards.json` lưu cả sáu lượt với hai hồ sơ trên `gemma4:12b`. Mỗi lượt gồm phần quy tắc và một hình xếp hàng được chép lại bằng chữ số trong ngoặc vuông. Học sinh không thấy lời giải hay lời kể của nhau. Đây là bài đọc hình đã xếp, chưa kiểm tra được khả năng tự xếp từ một bộ thẻ chưa chia hàng.

- Với các thẻ từ 1 tới 8 và tổng bằng 8, cả hai lấy được 5 thẻ mà chưa có đôi và nói được lý do thẻ thứ 6 tạo thành đôi.
- Khi đổi sang 9 thẻ, Mai nêu đúng các thẻ đã lấy nhưng giải thích mâu thuẫn. Ở bộ 6 thẻ, Nam chưa trả lời hết. Khi không có đôi nào, Nam nói chưa hiểu câu hỏi dù để trống mục báo vướng. Ba lượt này cần kiểm tra tiếp.
- `python content/first-read/check_cards.py` kiểm tra từng sơ đồ, mọi cách lấy đúng một thẻ mỗi hàng và mọi khả năng lấy thêm một thẻ. Việc đánh giá lời kể là bước riêng.

## Thử từng bước với khay trứng, bi và thẻ

`practice.json` giữ nguyên 19 cặp lời kể được chọn từ các lượt 21–25, gồm cả câu trả lời sai. Mỗi lượt có đề bằng chữ trong `text`. Với `stage0` và `stage1`, từng bạn chỉ được xem lại phần tự xếp thẻ của chính mình. Đây là các bài thử nhỏ trong quá trình biên tập. Thao tác trên giao diện được kiểm tra riêng bằng `qa_visual_reading.py`.

- `tray0` đến `tray2` và `left0` đến `left2` kiểm tra hai việc khác nhau. Cả hai đếm đúng số ô trống rồi tính đúng số trứng còn trên bàn sau khi chuyển. Ba khay cần thêm lần lượt 1, 3 và 2 quả. Trên bàn còn 4, 3 và 2 quả.
- `groups0`, `groups1` và `prime` cho thấy cả hai nhận ra 12 ô không đủ cho 13 tên nếu mỗi ô chỉ ghi một tên. Cả hai cũng loại 4 khỏi nhóm số nguyên tố vì 4 có ba ước dương.
- `before0`, `color00`, `color01` và `total0` tách việc đếm 6 viên, thử từng màu và đếm tổng sau khi bốc đúng một viên. Hai bạn đều làm được từng bước. Khi câu `both0` bỏ số bi ban đầu, Mai lại cho rằng đã có đủ 4 viên từ trước. Ở `both1`, Nam tự thay đổi số bi ban đầu. Chưa có đủ bằng chứng rằng các em tự khái quát được.
- `cards4` cho thấy Nam ghép đúng nhưng viết ngược phép trừ. Ở `stage0`, cả hai lẫn giữa những thẻ còn trên bàn và những thẻ đã cầm. Trong `stage1`, Nam lấy cả hai thẻ ở một hàng dù đề yêu cầu lấy một thẻ. Cần thử tiếp bước này.
- `example0` có hai đáp số đúng là ô 7. Mai viết thêm phép cộng số màu với số hình, còn Nam tự sửa màu ô thứ 3. Cần kiểm tra lý do và thử lại với số màu, số hình khác.

## Khi chỉ cần một màu và khi phải lấy thêm một thẻ

Trong `take-cards.json`, mỗi lượt gồm câu hỏi bằng chữ và hai câu trả lời độc lập. `run` là số đợt thử. Câu hỏi của đợt thử có thể là bản cũ hoặc biến thể đổi dữ kiện. Đọc phần `text` để biết chính xác đề từng bạn nhận.

- `both0` ở đợt 28 cho thấy cả hai tính đúng từng màu mà cùng kết luận sai. Mai tưởng cần cả hai màu đủ 4 viên. Nam tưởng phải biết trước màu nào sẽ đủ 4. Khi nhắc ngay trong đề rằng màu nào đạt trước cũng được, cả hai giải thích được hai khả năng ở `either0`, `either1` và `either2` cho mục tiêu 4, 3 và 5 viên.
- `held0` và `held2` cho thấy việc vừa đếm vừa tự chọn thẻ khiến các bạn lẫn thẻ trên bàn và thẻ trong tay. Trên web, em lấy đúng một thẻ mỗi hàng rồi tự đếm. Khi em chọn thêm một thẻ, câu hỏi mới nêu rõ số trên thẻ vừa lấy. Chỉ khi em mở phần kiểm tra thì cả đôi mới được tô đậm.
- Trong `count0` đến `count5`, cả hai ghi đúng số thẻ. Ở `count4`, Mai lại viết một dãy phép cộng không giải thích được số thẻ. Không tính đó là lời giải đúng. Ở năm câu `extra` có thẻ để lấy thêm, hai bạn đã chỉ được thẻ ghép cùng và viết đúng phép cộng. Đổi thẻ ở `variant4` thì Nam ghi đáp số 5, là tổng, dù phép cộng cho thấy thẻ ghép là 4.
- Ở `extra4`, cả hai tính được 5 + 4 = 9 nhưng quên so với 15. Khi hỏi thẳng tổng lớn nhất có đạt 15 không, cả hai so sánh đúng ở `empty0`. Đổi dữ kiện ở `empty1` thì Nam chưa kết luận rõ. Vì vậy các lượt này vẫn cần được xem lại theo từng ý.

`python content/first-read/check_take_cards.py` kiểm tra dữ kiện, các phép cộng ghép thẻ và cấu trúc của 26 cặp lời kể. Kiểm thử trình duyệt trong `qa_visual_reading.py` còn kiểm tra cả hai thứ tự lấy, từng thẻ lấy thêm, số thẻ hai bên và thời điểm mở lời giải.

## Chọn đúng tiêu đề cho hoạt động ghép thẻ

`card-headings.json` lưu hai lần chạy bằng `qwen3.5:4b` cho 12 câu của sáu bộ thẻ, mỗi câu có hai hồ sơ. Từng lượt giữ nguyên câu hỏi, hồ sơ và hạt giống ngẫu nhiên. Lần đầu chương trình gửi kèm câu hỏi về bốc bi ở đầu trang. Lần sau chương trình dùng đúng tên hoạt động đang mở là “Thử ghép thẻ số”.

Trong 24 lời kể ban đầu, 8 lời nhắc sang bi hoặc màu. Sau khi đổi tiêu đề, cả 24 lời đều bám vào thẻ. Ở lượt 24, Mai chuyển từ đòi bốc thêm bi sang ghép thẻ 3 với 5 để được 8. Tuy vậy, ở lượt 23 Nam đếm sáu thẻ thành năm và tự thêm một thẻ số 10. Ở lượt 47, cả hai tìm được tổng lớn nhất là 9 nhưng vẫn cho rằng thiếu dữ kiện. Đây là những điểm cần xem lại, dù hai bạn đều để trống ô báo vướng.

## Đọc truyện theo thứ tự

`first_read_questions.mjs` giữ riêng lời thoại, đoạn chuyển cảnh và câu hỏi. Mỗi lượt đọc lời thoại được xem phần mở đầu chương và đoạn chuyển cảnh ngay trước đó nếu có. Ví dụ, ở chặng đầu lớp 1, phần mở đầu cho biết Mướp là mèo và Nếp là robot. Khi chỉ đọc câu An gọi Mướp, Nam từng không biết đó là ai. Khi có đoạn mở đầu, cả hai đều kể lại được việc An và Nếp nhặt bảy hạt giống vào giỏ để mang đi gieo. Hai lời kể này chưa nói rõ Mướp là ai, nên cần hỏi riêng nếu muốn kiểm tra việc nhận diện nhân vật.

Trong 428 đoạn truyện, 39 đoạn mở đầu không nhận ngữ cảnh trước đó. 389 đoạn còn lại được nối với văn bản đã hiện. Lượt tự làm nhiệm vụ vẫn giữ riêng dữ kiện và các lựa chọn của đề. Phần chấm lưu đáp án và lời giải ở tệp khác.

## Thử lại bài tam giác chung đáy và chèn chữ số 0

`triangles-and-digits.json` lưu hai kiểu yêu cầu cho hai hồ sơ độc lập. Khi được yêu cầu kể lại đề và nêu bước đầu, Nam tìm đúng tổng chiều cao 3 + 5 nhưng ghi đáy 16 cm, dù phép tính kiểm tra của bạn dùng 8 cm. Đề cho tổng diện tích 32 cm². Đáy phải dài 32 × 2 : (3 + 5) = 8 cm.

Khi được yêu cầu tự giải trọn bài, hai bạn đều tính đúng 8, 10 và 12 cm ở ba đề trong kho. Đổi chiều cao thành 4 và 7 cm, tổng diện tích 33 cm², hai bạn tìm được đáy 6 cm. Đổi chiều cao thành 3 và 6 cm, tổng diện tích 45 cm², cả hai tìm được 10 cm. Yêu cầu giữa hai lượt khác nhau nên chỉ dựa vào lượt sau để kết luận về bài tự giải.

Với bài chèn 0, cả hai tìm đúng 18, 15 và 45 ứng với số mới gấp 6, 7 và 9 lần. Kiểm thử trong `all-grades-tests.mjs` thử đủ các số từ 10 tới 99. Trong 415 lượt câu này, 123 lượt nhân 9 trước đây chấm 12. Đã sửa thành 45 vì 405 = 9 × 45. Mã đề và vị trí câu vẫn giữ nguyên. Phần đọc mô phỏng dùng nhãn của sơ đồ để đọc đúng thứ tự a, 0, b.

## Thử lại với số vừa nhập

Sau khi nộp và mở phần giải thích, học sinh có thể so trực tiếp số mình nhập với dữ kiện của ba dạng bài. Bài chèn số 0 đối chiếu số mới với phép nhân. Bài hai tam giác chung đáy tính lại tổng diện tích. Bài xếp khách lên xe kiểm tra xem đã đủ chỗ chưa và bớt một xe có còn đủ không. Để trống hoặc nhập dạng khác số nguyên thì vẫn có lời giải mẫu. Các bước đối chiếu không ghi lại điểm hay sửa câu trả lời cũ.

`all-grades-tests.mjs` kiểm tra các ví dụ đúng, sai, trống và ngoài phạm vi. `qa_question_pictures.py` còn kiểm tra trực tiếp thời điểm hiển thị và nội dung sau khi nộp. Thử đề `MX-5-advanced-31-3` với 12 cho hai số khác nhau là 102 và 108. Thử 45 cho cùng kết quả 405. Ở bài `G05T09-T1`, nếu nhập 16, hai diện tích là 24 và 40 cm², cộng lại gấp đôi tổng 32 cm² trong đề. Ở bài `G02T06-V1`, bốn xe hai chỗ chỉ chở được tám trong chín người.

`answer-checks.json` lưu sáu tình huống với hai số nhập sai cho mỗi dạng. Sau khi đọc phần thử lại, cả Mai và Nam đều nêu được sự chênh lệch giữa số mới và tích, giữa tổng hai diện tích và tổng đề cho, hoặc giữa số chỗ và số hành khách. Đây là lượt đọc sau khi nộp, có cung cấp phép kiểm tra. Kết quả đó không cho biết hai bạn có tự làm đúng trước khi mở lời giải hay không.

## Phạm vi kiểm tra ngày 02/01/2027

Có 173 chủ đề Toán, 72 chủ đề tiếng Anh và 38 chủ đề tư duy. Mỗi trang mở bằng một tình huống, lý do cần giải quyết và câu hỏi. Có 79 mở bài có hình ngay trong tình huống. Cả 283 trang đều có phần minh họa chi tiết mở riêng. Bài tập mở đầu cho phép tự so sánh với lời giải, không ghi điểm. Nháp chỉ tồn tại trong lần xem hiện tại.

Trình duyệt đã mở lần lượt 664 bước và 283 kết luận. `qa_first_read.py` ghi riêng `opening`, `discovery` và `storyTakeaway` để không trộn câu hỏi với đáp án. Lượt kiểm tra trên 1.280 và 390 px thu 16.772 mục mỗi chiều rộng. Các bài tập đã có bối cảnh có thể đi thẳng vào câu hỏi. Phần dẫn do Mầm viết cho đề thi có nguồn được đặt trước nhãn đề. Lời thoại nghe, gợi ý, lời giải và đáp án không được dùng làm dữ kiện sinh lời dẫn.

Đối chiếu với dữ liệu trước đợt này trên 617.617 lượt xuất hiện cho thấy 405.278 lượt có thêm phần dẫn trước phần đề giữ nguyên. Các lượt này có thể dùng lại cùng một dạng bài. Ba bản ghi khác còn có sửa câu chữ ở chính phần đề, gồm hai bài tư duy và một câu tiếng Anh của gói làm quen `VN6E-6`. Không thay đổi thứ tự câu, đáp án, yêu cầu chấm hoặc tiêu chí tự luận. Các bài tự soạn vẫn cần đánh giá độc lập về khả năng hiểu và vận dụng của học sinh.

## Phạm vi kiểm tra ngày 01/01/2027

`qa_first_read.py` thu 15.844 mục ở mỗi chiều rộng 390 và 1.280 px. Hai bản khớp nhau. Các trạng thái khay trứng trước và sau khi chuyển, hai khả năng bốc bi và sáu bộ thẻ được lưu riêng. Có 283 phần mở đầu gồm 173 chủ đề Toán, 72 chủ đề tiếng Anh và 38 kỹ năng tư duy. Trong 1.474 khối ví dụ và lời giải, chương trình tách được 548 đề theo ranh giới câu hỏi hoặc bước giải đầu tiên. Các khối chưa tách rõ được giữ riêng để rà lại. 2.875 đoạn giải thích được đưa vào lượt đọc sau khi tự thử.

`first_read_questions.mjs` ghi 617.617 lượt xuất hiện trong ngân hàng, đề thi, truyện và nhiệm vụ, tương ứng 20.785 đầu vào khác nhau. Hình được mô tả bằng nhãn và chữ trên hình. Năm bài chuyên sâu có hình nhận thêm phần mô tả, gồm cả ba cân thăng bằng ở bài 6. Câu nghe hiểu được mô phỏng bằng lời thoại. Bản đọc độc lập bỏ các đoạn phát âm đáp án ở câu điền từ và từ vựng. Khi nội dung này thay đổi, phải tạo lại mã nhận diện đầu vào cho từng hồ sơ.

| Nội dung | Lượt xuất hiện |
|---|---:|
| Ngân hàng câu hỏi và đề đã lưu | 9.716 |
| Nhập môn, năm học và bài chuyên sâu | 64 |
| Đoạn truyện qua 39 chương và 175 chặng | 428 |
| Nhiệm vụ trong các chặng | 209 |
| Kiểm tra nhanh | 14.700 |
| Đề Toán sinh tự động | 336.000 |
| Đề tiếng Anh sinh tự động | 256.500 |

Các con số trên mô tả phạm vi thu thập. Lượt chấm độc lập cho toàn bộ các mục còn đang thực hiện. Một câu được ghi nhận có đủ hai lời kể vẫn có thể bị cả hai hiểu sai. Cần đối chiếu dữ kiện, phép tính, lý do, câu bỏ sót và phần tự nhận chưa hiểu, sau đó thử lại trên dữ kiện khác. Hai hồ sơ mô phỏng không thay thế thử nghiệm với học sinh thật.
