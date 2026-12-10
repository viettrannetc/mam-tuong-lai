# Bản triển khai phiêu lưu lớp 5 và lớp 6

Ngày: 09/12/2026. Chủ dự án đã duyệt đưa kịch bản vào web, yêu cầu kiểm toán, chạy thử toàn bộ và chỉnh hình; đồng thời cho phép thêm tình huống và nhân vật để nối nhiệm vụ tự nhiên.

## Phạm vi đã triển khai

| Lớp | Chương | Chặng | Bước bắt buộc |
| --- | --- | --- | --- |
| 5 | Chiều trước ngày hội | 5 | 7 |
| 5 | Hội chợ và bếp bánh | 5 | 10 |
| 5 | Xưởng vườn Mầm | 5 | 14 |
| 6 | Bản đồ trong thư viện | 5 | 10 |
| 6 | Trạm quan sát dưới mặt nước | 5 | 11 |
| 6 | Xưởng thành phố đối xứng | 5 | 12 |
| Tổng | 6 chương | 30 | 64 |

Hợp chủ đề của từng lớp đúng bằng 14 mã đang có trong bundle. Hai chặng cuối là tổng hợp; các bài tùy chọn ghi trong kịch bản chưa được tính thành bước bắt buộc hoặc tuyên bố đã triển khai. Hoàn thành game không cấp năng lực học thuật.

Mỗi chương có mở truyện riêng; Nếp là robot xe kéo cùng nhóm hội chợ lớp 5, Rêu là robot khảo sát đi theo bản đồ lớp 6. Mỗi chặng tạo một kết quả hoặc vật phẩm trong truyện và dẫn tới nhiệm vụ tiếp theo. Tình huống sửa cầu, đi xe và tàu ngầm được xác định là mô hình/mô phỏng.

## Kiểm tra toán

- `python content/validate_adventure_story.py`: **47 kiểm tra đạt** về số học, số chặng và mã chủ đề thật. Báo cáo: [adventure-story-audit.json](adventure-story-audit.json).
- `node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs`: **60/60 đạt**. Bộ `all-grades-tests.mjs` nạp thêm `adventure-tests.mjs`, khóa 3 × 5 chặng/lớp, đủ chủ đề và hoàn thành đủ bước trước khi nhận huy hiệu.
- Kịch bản thao tác kiểm thử được viết riêng tại `adventure-qa-cases.json`; bộ test không lấy đáp án từ cấu hình game để tự điền. Có kiểm tra tổ hợp tiền/quả cân khác nhau, không đếm vật trùng, trạng thái ngoài miền, vận tốc khớp thời gian nhưng chưa đạt mục tiêu, nguyên tố và phép tính có dấu.
- Xác suất thật sinh từng lượt bằng nguồn ngẫu nhiên của trình duyệt, có hoàn lại; chấm theo nhật ký thực tế, không ép một tần số định sẵn. Nhật ký mẫu 11/20 là dữ liệu riêng có nhãn. Không chia cho 0 ở trạng thái chưa thử.

## Kiểm tra hình ảnh

Đã xem ảnh của toàn bộ 64 cảnh bước, đối chiếu hình với số liệu. Các chỉnh đáng kể:

- Tam giác đáy 6 m vẽ đúng 6 ô; tam giác tù có chân đường cao ngoài đoạn đáy và các đỉnh khớp lưới. Hai bản sao ghép thành hình bình hành không chồng diện tích.
- Hai bản sao hình thang được tách khỏi các mẫu khác khi ghép, không chồng mẫu chữ nhật. Không kết luận “vừa hình” chỉ vì cùng diện tích.
- Hộp có khai triển đúng sáu mặt với bốn mặt bên 8, 6, 8, 6 dm² và hai mặt 12 dm²; chọn mặt không đếm lặp. Các khối 1 dm³ xếp khít thành hai lớp, mỗi lớp 12 khối.
- Quạt tròn chuyển từ hình tròn sang dải ghép; ghi rõ mép vẫn cong và chỉ gần hình chữ nhật khi chia nhiều quạt. Không biến một hình xấp xỉ thành đẳng thức hình học sai.
- Hai góc kề bù có chung cạnh OB, hai cạnh ngoài OA/OC đối nhau. Thước đo đọc từ OC và tia 130° trùng OB, thay cách vẽ cũ tạo hai tia riêng không đúng cấu hình.
- Đối xứng trục/tâm có lưới lớn để bấm trên điện thoại. Biểu đồ có nhãn/chú giải, không chỉ dựa vào màu. Trục số dài được giảm mật độ nhãn; đường bao chữ L có đủ sáu đoạn chọn được.
- Kiểm tra tự động giới hạn chữ trong SVG có tính cả phép biến đổi, cùng chiều rộng trang trên điện thoại; không có chữ vượt khung hoặc tràn ngang toàn trang.

## Chạy thử đầy đủ các chặng

Lệnh: `python content/qa_adventure.py`. Báo cáo: [adventure-qa/report.json](adventure-qa/report.json).

- Chromium desktop 1440 × 1000: **30/30 chặng, 64/64 bước đạt**.
- Chromium mobile 390 × 844: **30/30 chặng, 64/64 bước đạt**.
- Thực hiện thao tác qua giao diện: nộp sai ban đầu, sửa đúng, gợi ý, chuyển bước/chặng/chương và nhận đủ 6 huy hiệu chương; chụp từng bước ở cả hai kích thước.
- Tải lại sau mỗi chặng vẫn giữ trạng thái; tải lại giữa lúc chọn lát bánh vẫn giữ nháp. Vào lý thuyết rồi quay lại đúng chương/chặng. Route chương sai lớp được từ chối.
- Thử Enter trên vật thể SVG; nhập số rồi bấm kiểm tra một lần; kiểm tra focus không bị đưa về liên kết đầu trang. Không thay toàn bộ ô nhập khi gõ để tránh nuốt click hoặc mất vị trí bàn phím.
- Giữ huy hiệu Pilot cũ nhưng không tự cho qua nội dung mới. Giữ nguyên dữ liệu hỏng và hiển thị trạng thái chưa lưu, không ghi đè âm thầm.
- Không có lỗi console, lỗi trang hoặc tải tài nguyên trong hai lượt đi toàn bộ. Kiểm tra đặc biệt bổ sung dùng một hồ sơ thử riêng.

Máy chủ thử tự chọn cổng trống, chỉ phục vụ `dist`, luôn đóng trong khối dọn dẹp kể cả khi kiểm thử thất bại. Không dừng, khởi động lại hoặc dùng hồ sơ học tập thật trên cổng 8092/8095.

## Tiến độ và cách mở

Giữ khóa `mam_adventure_pilot_v1` và các ID Pilot. Bản ghi cũ `completed` được giữ; bản mới lưu riêng `chapterRecords` với phiên bản 2 cùng nháp `sessions` theo từng nhiệm vụ. Không ghi vào `state.attempts` hoặc khóa điểm học thuật.

- Điểm vào lớp 5: `#adventure/5`; lớp 6: `#adventure/6`.
- Mỗi điểm vào có ba thẻ chương. Route trực tiếp: `#adventure/<grade>/<missionId>`.
- Bản triển khai là nguồn web cục bộ hiện hành trong `dist`. Lần này không tạo commit, push hoặc công bố lên GitHub Pages.

Các kết quả trên là kiểm tra kỹ thuật và số học, chưa thay việc thử trải nghiệm/độ khó với trẻ thật. 14/14 chủ đề có nhiệm vụ không có nghĩa luyện hết mọi dạng bài trong chương trình.
