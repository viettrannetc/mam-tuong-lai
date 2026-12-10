# Phiêu lưu Toán lớp 1 đến lớp 12

Ngày 10/12/2026. Chủ dự án yêu cầu mở rộng toàn bộ chế độ Phiêu lưu từ lớp 1 tới lớp 12, kiểm tra toán/hình ảnh/các chặng, sau đó xuất bản lên GitHub Pages hiện có. Phạm vi là Phiêu lưu Toán nối tiếp bản lớp 5–6; không thay thế ứng dụng học tập hoặc dữ liệu người học.

## Các hành trình đã triển khai

| Lớp | Hành trình | Chủ đề thật | Chương | Chặng | Bước bắt buộc |
| --- | --- | --- | --- | --- | --- |
| 1 | Khu vườn của những hạt giống | 12 | 3 | 12 | 12 |
| 2 | Chuyến tàu quà tặng | 14 | 3 | 14 | 14 |
| 3 | Bưu điện bên rừng | 14 | 3 | 14 | 14 |
| 4 | Hải trình bản đồ sao | 22 | 5 | 22 | 22 |
| 5 | Ngày hội gieo mầm | 14 | 3 | 15 | 31 |
| 6 | Bản đồ thành phố Mầm | 14 | 3 | 15 | 33 |
| 7 | Đoàn khảo sát thung lũng | 13 | 3 | 13 | 13 |
| 8 | Xưởng cầu và cánh buồm | 14 | 3 | 14 | 14 |
| 9 | Bến cảng tín hiệu | 13 | 3 | 13 | 13 |
| 10 | Trung tâm bản đồ quỹ đạo | 15 | 3 | 15 | 15 |
| 11 | Đài quan sát thời gian | 16 | 4 | 16 | 16 |
| 12 | Mạng lưới thành phố tương lai | 12 | 3 | 12 | 12 |
| Tổng | 12 hành trình | 173 | 39 | 175 | 209 |

Giữ 30 chặng/64 bước lớp 5–6 đã được duyệt, thêm 145 chặng cho 10 lớp còn lại. Mỗi chủ đề thật của `course-data.js` (lớp 4) và `all-grades-data.js` (các lớp khác) có chặng tương ứng; không tạo link tới mã lớp 4 giả dạng G04T. Hai chặng tổng hợp lớp 5–6 làm tổng chặng lớn hơn tổng chủ đề 2 chặng.

Lớp 1–3 dùng vật đếm, bó chục, thước, đồng hồ và chia nhóm; lớp 4 có hành trình đủ 22 chủ đề; các lớp trên có phân số có dấu, quan hệ hình học, hàm số, vectơ, giới hạn, đạo hàm và tích phân. Nếp, Rêu và hai bạn An/Bình đi qua những sự cố theo từng hành trình. Có mở truyện và đoạn nối sau mỗi chặng, gợi ý tăng dần, lời giải mở tự nguyện sau khi thử nộp, và liên kết học kỹ hơn/quay lại đúng vị trí.

173/173 mã chủ đề có nhiệm vụ không đồng nghĩa đã luyện mọi trường hợp của chương trình, đã chấm được bài chứng minh đầy đủ, hay chứng nhận học sinh thành thạo. Phiêu lưu Tiếng Anh không thuộc lần mở rộng này.

## Kiểm tra toán

- `python -X utf8 content/build_adventure_worlds.py`: **232 kiểm tra chính xác đạt**, gồm 209 đối chiếu các trường đáp số và 23 kiểm tra độc lập bằng đại số/ký hiệu. Dùng phân số hữu tỉ và SymPy để kiểm nghiệm phương trình, nghiệm bất phương trình, đạo hàm, giới hạn, tích phân, cực trị có đầu mút và miền xác định. Chỉ sinh bundle sau khi kiểm toán đạt.
- `python -X utf8 content/validate_adventure_story.py`: **47 kiểm tra đạt** cho bản gốc lớp 5–6.
- Tổng hai bộ: **279 kiểm tra**. Chi tiết: `adventure-world-audit.json`, `adventure-story-audit.json`.
- Các điều kiện quan trọng được giữ: không đếm trùng vật; không chia cho 0; dấu âm của phân số/vận tốc; khoảng mở không lấy biên; mẫu sau khi rút gọn vẫn giữ điều kiện loại; xác suất thực nghiệm khác xác suất cổ điển; Bayes dùng đúng mẫu đã điều kiện hóa.

## Kiểm tra hình ảnh

Đã xem bộ ảnh cảnh của các chặng mới cùng các cảnh đã có. Sau khi xem đã sửa:

- Thước lớp 1 có từng vạch cm thay vì chỉ có vạch chục; nhóm đồ lớp nhỏ có chấm đếm được và phân biệt vật với giá tiền.
- Phân số 3/2 hiển thị một thanh đầy và một nửa thanh tiếp theo; số âm biểu diễn bên trái 0 với đơn vị thống nhất.
- Góc đồng vị có đường cắt thật sự đi qua cả hai đường song song. Hệ số nhị thức gắn đúng các hạng 1, x, x², x³, x⁴.
- Đồ thị cực trị trên đoạn chỉ xét đúng miền đề cho; đồ thị tiệm cận giới hạn khung y để thấy hai nhánh rõ ràng.
- Bài mặt phẳng dùng chính các giao điểm của x+2y+2z−9=0 và chân vuông góc H(1;2;2), không dùng hình hộp không liên quan. Bài đường tham số và vectơ Oxyz có đủ ba thành phần và ghi rõ hình phối cảnh không dùng để đo độ dài thật.
- Bài nguyên hàm dịch đồ thị F=x²+C theo C, có điểm điều kiện (1;3); mô hình tích phân phân biệt các cột xấp xỉ với đáp án nguyên hàm chính xác.

Kiểm tra giới hạn chữ SVG có xét các phép biến đổi, thử chiều rộng trang và hình trên desktop/mobile. Ảnh PNG được tạo lại bởi lệnh QA và giữ ở máy làm việc; không đưa hàng trăm ảnh kiểm thử vào tài nguyên web.

## Kiểm thử và chạy thử

- Lệnh bắt buộc: `node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs` — **60/60 đạt**.
- Bộ Phiêu lưu trong `all-grades-tests.mjs` khóa đủ 12 lớp, 39 chương, 175 chặng, 209 bước và tham chiếu đúng 173 chủ đề. Đi toàn bộ qua hành động hợp lệ; trạng thái khởi tạo chưa làm không được tự đạt.
- `python -X utf8 content/qa_adventure.py`: desktop **175/175 chặng, 209/209 bước**; mobile **175/175 chặng, 209/209 bước**. Có nộp sai rồi sửa, gợi ý, tải lại, bài học đi/về, bàn phím, huy hiệu cũ, dữ liệu hỏng và route sai lớp. **Không lỗi console, lỗi trang hoặc tải tài nguyên.** Báo cáo: `adventure-qa/report.json`.
- Sau các sửa hình, chạy lại 23 chặng liên quan ở cả hai kích thước, đều đạt; báo cáo: `adventure-qa/report-focused.json`. Dùng `--only` để tái kiểm phạm vi cụ thể, không phải bỏ qua kiểm toàn bộ.
- Máy chủ QA dùng cổng trống tự chọn và tự đóng. Không dừng hoặc thay hồ sơ học tập trên cổng 8092/8095.

## Lưu dữ liệu và bảo trì

Giữ `mam_adventure_pilot_v1`, các ID và cấu trúc lưu lớp 5–6. Mỗi chương có nháp riêng; độ dài chương động, không áp giới hạn cố định 5 chặng. Huy hiệu Pilot không tự cho qua các bước mới. Dữ liệu không đọc được được giữ nguyên và báo chưa lưu, không ghi đè. Trò chơi không ghi vào điểm học thuật.

- Nguồn biên soạn mới: `content/build_adventure_worlds.py`; bundle: `dist/adventure-worlds.js`.
- Nguồn lớp 5–6: `ADVENTURE-STORY-G5-G6.md`, `build_adventure_story.py`, `adventure-content.js`.
- Hình mới: `dist/adventure-world-scenes.js`; hình gốc và điều khiển chung: `adventure-scenes.js`.
- Bộ máy chung: `adventure-engine.js`; route/nhập số/đi-về bài học: `course-app.js`.
- `dist/adventure-release.json` định danh phiên bản và SHA-256 tài nguyên chuẩn hóa xuống dòng LF để đối chiếu bản public với bản đã kiểm tra.

## Xuất bản

Đích đã được chủ dự án cho phép: repo `viettrannetc/mam-tuong-lai`, nhánh `main`, GitHub Pages hiện có tại `https://viettrannetc.github.io/mam-tuong-lai/`. Workflow `.github/workflows/pages.yml` kiểm thử trước khi tải đúng thư mục `dist` lên Pages. Không tạo website hoặc repo thay thế.

**Đã xuất bản và kiểm tra thành công ngày 10/12/2026.** Commit triển khai mã ứng dụng: `77990eb581ca3d53e36cfe956a25a386fb774df6`; [workflow Pages đã đạt](https://github.com/viettrannetc/mam-tuong-lai/actions/runs/48442163527).

- Trang thật: [Mầm trên GitHub Pages](https://viettrannetc.github.io/mam-tuong-lai/#adventure/1). Chọn “Đổi lớp” để mở đủ 1–12; từng lớp cũng có điểm vào từ lộ trình.
- `python -X utf8 content/verify_adventure_pages.py`: định danh bản phát hành cùng **7/7 hash tài nguyên chính khớp** bản đã kiểm thử. Báo cáo `adventure-qa/report-public-assets.json`.
- Chạy lại giao diện trên URL public với `--base` và 12 chặng đại diện đủ 12 lớp: desktop **12 chặng/14 bước**, mobile **12 chặng/14 bước**, tất cả đạt; không lỗi console, trang hoặc tải tài nguyên. Có thử sai→sửa, tải lại, bàn phím và bảo toàn dữ liệu trong hồ sơ thử riêng. Báo cáo `adventure-qa/report-public.json`.
- Bản phát hành: `mam-adventure-1-12-2026-12-10`. Các commit ghi bổ sung báo cáo sau triển khai không thay đổi các hash tài nguyên này.

Tiến độ vẫn lưu theo trình duyệt và địa chỉ web. Dữ liệu từ `127.0.0.1` không tự chuyển sang GitHub Pages; bản mới giữ dữ liệu sẵn có trên từng địa chỉ, không tự di chuyển hoặc xóa chúng.
