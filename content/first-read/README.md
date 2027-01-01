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

Phần mở đầu hiện tại cho sẵn một lần bốc được 3 đỏ, 3 xanh, 3 vàng. Học sinh kiểm tra xem đã có màu nào đủ 4 viên chưa rồi mới so với một lần bốc khác. Bài tự thử có hình riêng cho hộp hai màu. Lời kể trong `confirmation-4` thuộc lượt trước khi đổi cách mở đầu.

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

## Phạm vi kiểm tra ngày 01/01/2027

`qa_first_read.py` thu 15.802 mục ở mỗi chiều rộng 390 và 1.280 px. Hai bản khớp nhau. Các trạng thái khay trứng trước và sau khi chuyển, hai khả năng bốc bi và sáu bộ thẻ được lưu riêng. Có 283 phần mở đầu gồm 173 chủ đề Toán, 72 chủ đề tiếng Anh và 38 kỹ năng tư duy. Trong 1.474 khối ví dụ và lời giải, chương trình tách được 548 đề theo ranh giới câu hỏi hoặc bước giải đầu tiên. Các khối chưa tách rõ được giữ riêng để rà lại. 2.875 đoạn giải thích được đưa vào lượt đọc sau khi tự thử.

`first_read_questions.mjs` ghi 617.617 lượt xuất hiện trong ngân hàng, đề thi, truyện và nhiệm vụ, tương ứng 20.751 đầu vào khác nhau. Hình được mô tả bằng nhãn và chữ trên hình. Câu nghe hiểu được mô phỏng bằng lời thoại. Bản đọc độc lập bỏ các đoạn phát âm đáp án ở câu điền từ và từ vựng. Khi nội dung này thay đổi, phải tạo lại mã nhận diện đầu vào cho từng hồ sơ.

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
