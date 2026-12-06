# Toán 1–12 và các chặng chuyển cấp

Ngày 05/12/2026. Chủ sản phẩm đã yêu cầu triển khai, không chỉ lập kế hoạch.

## Kết quả đã có

Giữ menu hai môn dưới bộ chọn lớp1–12; mỗi môn có Lộ trình/Test. Topic mở Lý thuyết/Thực hành; Test xen kẽ mở ba mức. Phần luyện vẫn bốn mức theo quyết định trước. Dữ liệu và nội dung lớp4 cũ không thay thế bằng dữ liệu sinh cho lớp khác.

| Lớp | Topic có nội dung | Chặng chuyển cấp |
|---|---:|---|
|1|12|Không|
|2|14|Không|
|3|14|Không|
|4|22|Không|
|5|14|Vào6: nền tiểu học và Toán khảo sát chọn lọc|
|6|14|Không|
|7|13|Không|
|8|14|Không|
|9|13|Vào10: phổ thông và luyện chuyên|
|10|15|Không|
|11|16|Không|
|12|12|Toán THPT; nền định lượng dùng xét tuyển đại học|

Tổng173topic,519bài nhỏ. Mỗi topic mới có giải thích/ví dụ/lỗi dễ nhầm, hình SVG,12câu luyện, ba bộ tự làm6câu và ba bộ nhớ lại3câu. Có4chặng ôn ở các lớp mới; lớp4giữ5chặng. Số bản ghi câu gồm nhiều biến thể cùng dạng, không chứng minh tính đa dạng hoặc chất lượng bằng số lượng.

Đây là bản nội dung đầu tiên theo các mạch kiến thức cả năm. Chưa đối chiếu từng trang của mọi bộ sách, chưa đảm bảo kiểm hết từng yêu cầu thực hành/chứng minh của chương trình; chưa được giáo viên độc lập hoặc trẻ thật hiệu chuẩn. Bài chấm đáp số/lựa chọn, không tự chấm lập luận viết hay sản phẩm dựng hình. Không dùng nhãn thành thạo từ việc đọc hoặc lặp câu quen.

## Nghiên cứu tuyến tuyển sinh

- [THCS–THPT Trần Đại Nghĩa, kết quả khảo sát vào6năm2026–2027](https://thcsthpttrandainghia.edu.vn/thong-bao-ve-ket-qua-khao-sat-tuyen-sinh-lop-6-nam-hoc-2026-2027): xác nhận đúng tuyến vào6. Bài Mầm chỉ luyện Toán, không đại diện toàn bộ khảo sát.
- [THPT chuyên Lê Hồng Phong, tuyển sinh vào10năm2026–2027](https://www.thpt-lehongphong-tphcm.edu.vn/vi/node/2011): đúng tuyến sau lớp9. Không đưa tên trường THPT vào nhãn đề vào6.
- [Phổ thông Năng khiếu, đề chính thức vào10năm2026](https://ptnk.edu.vn/de-thi-chinh-thuc-ky-thi-tuyen-sinh-vao-lop-10-nam-2026-cua-truong-ptnk/): trang trường dẫn thư mục Drive có Toán thường/chuyên. Đã đọc trang nguồn; chưa phân tích từng câu trong thư mục, không tuyên bố nhập đề gốc.
- [Bộ GDĐT/VQA, định dạng tốt nghiệp THPT từ2025](https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html): mốc Toán90phút và ba dạng câu. Bộ Mầm làm quen22câu/34ý nhập đáp án, không phải đề Bộ, chưa quy đổi điểm chính thức hoặc dự báo độ khó.
- [ĐHQG-HCM, đề minh họa ĐGNL](https://www.cetqa.vnuhcm.edu.vn/bao-dam-chat-luong/de-thi-minh-hoa-danh-gia-nang-luc-dhqghcm-p-319.html), [ĐHBK Hà Nội, giới thiệu ĐGTD](https://ts.hust.edu.vn/vi/tin-tuc/gioi-thieu-ve-ky-thi-danh-gia-tu-duy-tsa): tuyến khác THPT, có nhiều thành phần. Bộ định lượng12câu/60phút Mầm chỉ là luyện nền, không mô phỏng trọn kỳ thi hoặc quy đổi điểm.
- [Phụ lục Toán GDPT2018, bản Bộ do TH Nguyễn Du đăng lại](https://fileth.hcm.shieldix.app/data/hcmedu/thnguyendu/2020_4/file202004251434273_cttoan_264202017.pdf): khung tham chiếu; không tuyên bố kiểm từng sửa đổi sau2018. Trình tự Mầm tự tổ chức, chuyên đề tự chọn không được mô tả là lõi bắt buộc.

Các nguồn theo năm2026 là bằng chứng đã kiểm tại thời điểm làm. Không suy thành quy định chắc chắn của2027 hoặc năm học tương lai của trẻ. Đề gốc và bài mới luôn phân biệt tên/nguồn; không sao chép rồi gắn nhãn Mầm hoặc ngược lại.

## Tự rà trước bàn giao

1. Tách grade selector khỏi navigation, giữ đúng hai môn. Anh ngoài lớp4 ghi chưa có, không dùng bốn bài lớp4 giả làm mười hai lớp.
2. Chọn lại phạm vi từng Test theo topic đã hoàn tất trước mốc; đảo thứ tự hiển thị lớp10/11 để tiền đề đứng trước phần ứng dụng, giữ ID nội dung ổn định.
3. Phân biệt phương pháp tính gọn, điều kiện và kiểm đáp số; có hướng dẫn đại số, giải tích, tọa độ, xác suất ngoài các phương pháp tiểu học.
4. Sửa câu tiểu học vượt phạm vi số, đổi một số câu Cơ bản/Vận dụng trùng thành tình huống khác. Câu sự kiện cố định còn lặp được ghi familiar, không thành bằng chứng mới.
5. Rà lại đồ thị mũ, parabol/tiêu điểm, hình hộp/chóp; không dùng hình thang làm hình chữ nhật hoặc đồ thị bậc hai minh họa mọi chủ đề.
6. Không kéo thêm147+topic vào mảng dùng chung của giao diện cũ; tạo bản sao trước khi mở rộng. Dấu xem bài và đáp án cũ vẫn lưu.
7. Đề chuyển cấp chỉ chấm phần có thể tự kiểm; công khai hạn chế chứng minh/tự luận và thời gian biên tập. Không tạo dự báo đỗ trường từ điểm bài mẫu.

## Kiểm tra

-39kiểm tra Node: đủ lớp/topic, luồng dữ liệu/chấm, phân số, giả lập thời gian, bộ đề22câu và dữ liệu cũ.
-1240kiểm tra toán: biểu thức hữu tỉ chính xác, một số phép thử chạy xuôi/xét trường hợp độc lập và ràng buộc xác suất. Không phải giáo viên duyệt mọi câu.
-431kiểm tra trình duyệt riêng:12lớp,173topic mở bài đầu/hình/thực hành, Test, các mốc chuyển cấp, đề THPT đầy đủ, tải lại/hết giờ, dữ liệu hai lớp độc lập, màn hình390px/1440px.
-151SVG mới kiểm tràn chữ, không phát hiện tràn. Một số hình quan trọng được xem trực tiếp; không gọi kiểm tràn chữ là thẩm định sư phạm.

Xem all-grades-manifest.json, all-grades-math-validation.json, all-grades-ui-validation.json, all-grades-visual-validation.json. Bộ kiểm tra chạy trong hồ sơ tạm, không ghi dữ liệu vào trình duyệt thật của người dùng. Giao diện đang phục vụ tại localhost8092, không có đăng nhập/Sites.
