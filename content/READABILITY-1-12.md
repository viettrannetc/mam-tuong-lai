# Rà soát câu chuyện và đề bài lớp 1–12

Ngày 01/01/2027. Mốc đối chiếu là `177d0ec` trên nhánh `main` của Mầm.

## Phạm vi đã sửa

- Phiêu lưu có 39 chương. Cả 175 chặng đều có lời thoại riêng. Đã viết lại yêu cầu của 209 bước, giữ nguyên dữ kiện chấm, thao tác và mã chặng. Với các lớp nhỏ, nhân vật nói về đồ vật hoặc việc cần làm trước khi gợi ý phép tính. Khi chọn bánh, chú thích ghi rõ số lát đã chọn trên tổng số lát.
- Đã rà bằng chương trình 8.126 bản ghi Toán và 432 bản ghi Tiếng Anh. Có 5.310 đề bài Toán và 203 đề bài Tiếng Anh thay đổi, trải trên 173 chủ đề Toán và 72 chủ đề Tiếng Anh. Các bản ghi bao gồm biến thể ở phần luyện, kiểm tra, ôn tập và chuyển cấp. Đã chỉnh thêm 473 lời giải Toán, các câu hỏi liên hệ thực tế, phần tư duy, hướng dẫn nghe và mẫu sinh đề.
- Trong kho đề tuyển sinh, đề học kỳ, đề đại học, THPT và Olympia, giữ nguyên câu chữ trong dữ liệu nguồn. Giao diện tách nhãn nguồn, nội dung, hướng dẫn trả lời và tiêu chí tự chấm. Thẻ đề phân biệt số câu chấm tự động với số câu tự luận. Gợi ý cách giải trong các chú thích cũ được chuyển sang phần xem lại sau khi nộp.

## Những chỗ dễ sai khi sửa câu chữ

- Liên kết bài học về chiều cao tam giác, hộp không nắp, lũy thừa và diện tích hình khuyết được xác định theo mã dạng bài khi có thể. Cần kiểm tra cả phần ôn tập và đề chuyển cấp vì cùng một dạng xuất hiện ở nhiều lượt học.
- Cận dưới và cận trên của tích phân phải được nêu rõ. Trình tạo đề so sánh văn bản sau khi thay số bằng ký hiệu. Hai mẫu cùng cách viết nhưng ngược cận có thể bị gộp. Kiểm thử giữ lại đủ 13 câu đổi cận và kiểm tra dấu của kết quả.
- Khi chia thành các phần có giới hạn, chỉ cần thêm một phần nếu còn dư. Kiểm thử bao gồm cả trường hợp chia hết.
- Hướng dẫn nhập liệu phụ thuộc vào cách trả lời của từng câu. Một số đề song ngữ có cả câu nhập giờ và bài toán chỉ cần đáp số.

## Kết quả kiểm tra

| Phép kiểm tra | Kết quả |
| --- | --- |
| Tạo lại các tệp từ mã nguồn Python | Các tệp JavaScript sinh lại khớp với bản đã kiểm tra |
| Bộ kiểm thử Node bắt buộc | 65/65 đạt |
| Kiểm tra Toán bằng Python | 215 lượt lớp 4, 1.186 lượt các lớp còn lại, 279 lượt Phiêu lưu |
| Tiếng Anh | 432 câu, 177 câu nghe ẩn lời thoại, 72 hình minh họa |
| So sánh với mốc Git | 24.000 đề Toán, 18.000 đề Tiếng Anh và 2.450 bài kiểm tra nhanh. Mã câu, thứ tự, đáp án, lựa chọn, lời đọc, chế độ tự chấm, chủ đề, mức độ và liên kết bài học đều khớp |
| Chromium trên máy tính và điện thoại | Mỗi cỡ màn hình hoàn thành 175 chặng, 209 bước. Đã thử phím Enter, tải lại bài dở và giữ dữ liệu cũ |
| Kho đề trên hai cỡ màn hình | Mỗi cỡ mở đủ 100 đề và gói với 858 câu, thêm 48 lượt mở đề tự sinh và bài kiểm tra nhanh. Không ghi nhận lỗi JavaScript, lỗi mạng hoặc tràn ngang ở phần đề |

Bộ so sánh phát hiện thay đổi so với đáp án đã lưu. Các phép kiểm toán học độc lập chỉ bao phủ những dạng được nêu trong các báo cáo kiểm thử. Chưa có đánh giá độc lập của giáo viên cho từng biến thể hoặc đối chiếu lại từng câu lưu trữ với bản in của đơn vị ra đề.

## Chạy lại kiểm thử

Từ thư mục gốc của Mầm, chạy các lệnh sau. Khi kiểm tra trình duyệt, dùng hồ sơ tạm và để hệ điều hành cấp cổng trống.

```powershell
python -X utf8 content/build_course.py
python -X utf8 content/build_all_grades.py
python -X utf8 content/build_english.py
python -X utf8 content/build_adventure_story.py
python -X utf8 content/build_adventure_worlds.py
python -X utf8 content/validate_adventure_story.py
python -X utf8 content/validate_math.py
python -X utf8 content/validate_all_grades.py
python -X utf8 content/validate_english.py
node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs
```
