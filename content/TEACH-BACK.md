# Mầm · Hai học sinh tự giảng lại sau khi học

Đợt rà soát ngày 01/01/2027 lấy bản `02d08bb` làm mốc. Mỗi hồ sơ đọc 1.117 bài và hoạt động cùng 55 thẻ phương pháp, rồi tự giải thích và áp dụng. Có 2.344 lượt kể lại được giữ cho phiên bản cuối. Trong 114 mục có thay đổi, 78 mục đổi lời và 77 mục có thêm hình hoặc sơ đồ. Có 41 mục được sửa cả hai phần. Bảng này chỉ đếm mục học. Hình ở câu luyện, câu thi và màn hình xem lời giải được kiểm riêng.

| Lớp và lời kể | Mục mỗi bạn đọc | Đổi lời hoặc hình | Có hình mới | Ít nhất một bạn thử lại |
|---|---:|---:|---:|---:|
| [1](teach-back/lop-01.json) | 89 | 11 | 6 | 42 |
| [2](teach-back/lop-02.json) | 112 | 13 | 6 | 50 |
| [3](teach-back/lop-03.json) | 87 | 9 | 8 | 43 |
| [4](teach-back/lop-04.json) | 164 | 14 | 11 | 88 |
| [5](teach-back/lop-05.json) | 105 | 9 | 5 | 60 |
| [6](teach-back/lop-06.json) | 100 | 10 | 7 | 53 |
| [7](teach-back/lop-07.json) | 80 | 4 | 4 | 50 |
| [8](teach-back/lop-08.json) | 84 | 7 | 7 | 50 |
| [9](teach-back/lop-09.json) | 83 | 9 | 8 | 48 |
| [10](teach-back/lop-10.json) | 91 | 9 | 5 | 58 |
| [11](teach-back/lop-11.json) | 97 | 10 | 5 | 61 |
| [12](teach-back/lop-12.json) | 80 | 9 | 5 | 42 |
| **Tổng** | **1.172** | **114** | **77** | **645** |

## Cách đọc kết quả

Mai hay quên dữ kiện đầu nên đọc phần giảng trước rồi tự đặt ví dụ. Nam hay làm theo mẫu nên xem câu hỏi và ví dụ trước, sau đó tìm lỗi, đổi dữ kiện hoặc kiểm tra ngược. Hai hồ sơ dùng chung một mô hình cục bộ `gemma4:12b` với các yêu cầu và lượt sinh riêng. Chromium mở bài bằng hai cấu hình. Mô hình nhận chữ, mô tả hình, ví dụ, gợi ý và lời giải có trong bài. Đây là mô phỏng có hỗ trợ. Chưa đo được khả năng ghi nhớ lâu dài, khả năng tự làm khi không có gợi ý hoặc trải nghiệm của học sinh thật.

Cùng mô hình được dùng ở lượt đối chiếu riêng để phát hiện chỗ bỏ qua điều kiện, lặp lại lời mẫu, sai phép tính hoặc thiếu bước. Sau đó kiểm tra thêm các phản hồi bị đánh dấu, sửa bài hoặc hỏi lại bằng ví dụ cụ thể. Có trường hợp cả hai trả lời đúng số cuối nhưng giải thích sai nên phải thử lại. Khi đổi bài, đối chiếu lại phần đã hiển thị cho từng hồ sơ. Phần đã đọc không đổi có thể giữ kết quả trước. Số lần thử lại khác nhau theo từng bài.

Các tệp theo lớp ghi mã bài, đường dẫn, nội dung thay đổi hay không, mã kiểm tra phần đã đọc (`source`), đợt lấy lời kể (`round`), phần giảng (`retelling`) và phần vận dụng (`application`). Ở đợt 5, lời kể và ví dụ cùng nằm trong `application`. Bỏ phần giới thiệu vai và chuẩn hóa khoảng trắng, ký hiệu xuống dòng bị lỗi. `unresolved` là chỗ học sinh tự báo còn vướng. Ở lượt lưu cuối, cả hai đều để trống trường này ở mọi mục. Đây là phản hồi của mô hình, có thể có sai sót. Không dùng các bản ghi để chấm điểm, làm đáp án mẫu hay cập nhật tiến bộ của học sinh.

## Các tình huống cần kiểm tra lại

- **Lớp 1, nhẩm trừ.** Nam từng kể rằng bỏ qua số 6 mà vẫn đếm được 5. Khi thử lại, cả hai đọc lần lượt 7, 6, 5 khi bớt 3 từ 8 và cộng ngược 5 + 3 = 8.
- **Lớp 2, đọc giờ.** Mai ghép 6 giờ 30 với “half past six” và đọc 6 giờ 45 là “six forty-five”. Nam phân biệt 7 giờ 40 và 7 giờ 45 với mốc rưỡi. Bài có ba mặt đồng hồ để đối chiếu kim phút.
- **Lớp 3, chia có chữ số 0 ở thương.** Hai bạn có lúc chia riêng từng chữ số rồi quên số dư. Hình ở bài `G03T04-1` cho thấy 1 bó 10 que và 8 que rời trở thành 3 nhóm, mỗi nhóm 6 que. Khi tự chia 824 cho 4, Mai giải thích vì sao hàng chục phải ghi 0. Nam tháo 2 bó chục thành 20 que, thêm 4 que rồi chia 24 cho 4. Cả hai nhân ngược 206 × 4. Khi đổi thành 525 que cho 5 bạn, cả hai dùng 25 que ở bước cuối và kiểm tra 105 × 5 = 525. Câu hỏi phụ về 211 que từng khiến Nam nhầm 11 que với 11 bó. Nam đã so sánh 311 × 4 = 1.244 với 211 × 4 = 844 và chọn 21 bó chục cùng 1 que rời.
- **Lớp 4, cầu thang.** Mai tách 5 ô mới khỏi 10 ô đã có. Nam cộng 6 ô vào tổng 15. Hai bạn phân biệt số ô của một hàng với tổng của cả hình.
- **Lớp 5, tính nhanh.** Mai nhóm hai số trừ trong 5,4 − 1,2 − 0,8 rồi kiểm tra bằng cách trừ từng lần. Nam tính 5,2 + 3,8 − 1,5 − 0,5 bằng 9 − 2.
- **Lớp 6, hình in.** Bài học dùng 2 màu và 3 hình, từ ô 1 đi 6 bước đến ô 7. Câu `LOG-6-0-4` đổi thành 3 màu và 5 hình. Lúc đầu cả hai ghi ô 6 dù ô ấy có sao vàng. Bản sửa cho xem 7 ô, hai hàng vị trí bắt đầu ở 1 và cách so sánh ô 4, ô 6. Cả hai tự điền tiếp hai hàng, giải thích ô 4 chỉ trùng màu, ô 6 chỉ trùng hình, rồi tìm được ô 16 sau 15 bước. Lượt này không kèm đáp án. Khi đổi thành 4 màu và 3 hình, Nam từng tính từ 0. Đọc lại hướng dẫn bắt đầu từ ô 1, cả hai xác định 12 là số bước và 13 là vị trí.
- **Lớp 6, xe buýt.** Cả hai từng bỏ qua phút 7 khi hai tuyến trùng ở phút 3, 7, 11. Sơ đồ mới đặt hai chuyến cùng lúc vào một cột. Khi thay lịch, cả hai liệt kê 5, 11, 17 và chọn phút 11 cho lần thứ hai. Tuyến A có 6 chuyến và 5 khoảng chờ.
- **Lớp 7, tam giác.** Mai giải thích hai góc đối đỉnh nằm giữa hai cặp cạnh bằng nhau. Nam thay số đo và kiểm tra thứ tự đỉnh tương ứng.
- **Lớp 8, Thalès.** Mai cộng 2 và 3 để có cạnh dài 5 trước khi lập tỉ số. Nam kiểm tra ngược 4/10 = 2/5.
- **Lớp 9, đo chiều cao.** Với góc 45°, Mai cộng chiều cao mắt 1 m với 3 m trên tầm mắt. Nam thử tình huống cách tháp 10 m và được 11 m.
- **Lớp 10, cộng vectơ.** Mai giải thích đường đi từ A đến B qua D. Nam đổi thứ tự để ghép đường đi từ C qua D đến B.
- **Lớp 11, bóng nảy.** Cả hai tính riêng lần rơi đầu từ 4 m rồi mới cộng các lượt lên và xuống. Nếu độ cao mỗi lần bằng một nửa lần trước thì tổng là 12 m. Nếu bằng một phần ba thì tổng là 8 m.
- **Lớp 12, góc trong không gian.** Mai nhận ra phương trình x + y − 2 = 0 có hệ số z bằng 0. Nam viết lại thành x + y + 0z − 2 = 0 để lấy pháp tuyến (1, 1, 0). Cả hai tính được góc 30° với đường có vectơ chỉ phương (1, 0, 1).

[Xem các câu tự thử bổ sung và phản hồi của hai bạn](teach-back/thu-lai.json).

## Kiểm tra lại khi cập nhật nội dung

Từ thư mục dự án, chạy hai lệnh trong PowerShell với cùng một thư mục đầu ra mới.

```powershell
$snapshot = Join-Path $env:TEMP (New-Guid).Guid
python content/qa_learner_walkthrough.py $snapshot
python content/validate_teach_back.py $snapshot
```

Bộ đối chiếu kiểm tra cả hai danh sách, tiêu đề, đường dẫn và dấu kiểm SHA-256 của phần mỗi bạn đọc. Nếu thay bài hoặc hình, cần xem lại nội dung đã đổi và ghi nhận lời giảng lại mới. Phép đối chiếu này kiểm tra độ phủ và phiên bản, không tự đánh giá tính đúng của từng lập luận.

Kiểm tra bổ sung bằng `content/qa_question_pictures.py` trên màn hình rộng 390 và 1.280 px, mỗi cỡ mở và xem lại 137 câu. `content/qa_exam_reading.py` làm và xem lại 858 câu mỗi cỡ. `content/validate_generated_reading.mjs` duyệt 607.200 lượt câu sinh theo đề, trong đó 26.900 lượt có sơ đồ mới. Một câu có thể xuất hiện nhiều lần. Bộ kiểm thử Node có 78 bài đạt. Không ghi nhận lỗi trình duyệt hoặc tràn ngang ở các luồng đã đo.
