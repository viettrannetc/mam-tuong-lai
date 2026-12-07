# Quy tắc phát triển App Mầm (`sites/mam-tuong-lai`)

Tài liệu này là quy tắc bắt buộc cho mọi agent và cộng tác viên khi làm việc trên App Mầm.

## 1. Chuẩn "Làm tới nơi tới chốn" khi nhập đề thi bên thứ 3

Tuyệt đối **KHÔNG** tạo đề kiểu trích 1–4 câu minh họa/tượng trưng khi mang đề thi chính thức của Bộ GD&ĐT, Sở GD&ĐT, trường chuyên, kỳ thi quốc tế hay Olympia vào App Mầm.

| Kho đề | Yêu cầu tối thiểu bắt buộc |
|---|---|
| **Đại học Khối A & Khối B (2005–2014)** | Đủ **10/10 năm** mỗi khối (không bỏ sót bất kỳ năm nào), mỗi đề **≥ 7 câu/ý** đúng cấu trúc đề tự luận Bộ GD&ĐT (Khảo sát hàm số, Lượng giác, Hệ/PT/BPT, Tích phân, Hình không gian, BĐT, Oxy/Oxyz, Tổ hợp/Số phức). |
| **THPT Quốc gia (2015–2016)** | Đủ **8–10 câu tự luận** gốc Bộ GD&ĐT mỗi năm. |
| **THPT Trắc nghiệm (2017–2024)** | Đủ **≥ 12 câu thật/năm** phủ đều các chương lớp 12 và các mức độ từ Nhận biết đến Vận dụng cao. |
| **TN THPT cấu trúc mới (2025+)** | Đủ **22 câu trọn đề** (12 câu Phần I Trắc nghiệm + 4 câu Phần II Đúng/Sai + 6 câu Phần III Trả lời ngắn). |
| **Tuyển sinh lớp 9→10** | Mỗi đề **≥ 6 câu/ý** đúng trọn cấu trúc đề trường/Sở (đủ Đại số, Giải bài toán lập PT/thực tế, Hình học, BĐT/Chuyên; với AMC 10/SMOJ đủ ≥ 8 câu). |
| **Tuyển sinh lớp 5→6 & Giữa kỳ/Học kỳ lớp 6** | Mỗi đề **≥ 6 câu/ý** đầy đủ, không có đề mỏng dưới 6 câu. |
| **Đấu trường Olympia** | Tối thiểu **≥ 25 câu thật** chia theo các gói/vòng rõ ràng kèm bản đồ cải tiến chương trình. |

### Quy tắc xử lý câu tự luận & kiểm chứng
- **Không loại bỏ câu tự luận** vì khó chấm máy: dùng `selfCheck: true` + `rubric` (tối thiểu 3–4 ý đối chiếu từng bước chuẩn biểu điểm) + `solution` chi tiết.
- **Không bịa đề hoặc đoán đáp số**: mọi câu chấm tự động bắt buộc chạy kiểm toán toán học bằng Python/Node trước khi ghi vào repo.
- **Hiển thị rõ trên giao diện**: thẻ đề phải hiển thị rõ tổng số câu (và tách số câu chấm tự động vs Tự luận Rubric).
- **Khóa chuẩn bằng unit test**: mọi ngưỡng tối thiểu ở bảng trên phải được kiểm tra tự động trong `all-grades-tests.mjs`; nếu bất kỳ đề nào tụt xuống dưới ngưỡng hoặc thiếu năm khai báo, test phải **FAIL**.

## 2. Quy tắc kỹ thuật & QA bắt buộc
- **Không dùng gạch nối trước chữ số trong `data-*`** (vd không viết `data-country-910` mà viết `data-country910`) để tránh lỗi DOM `dataset`.
- **Không phá dữ liệu người học**: không đụng các cổng người dùng đang mở (`8092`, `8095`); mọi lần Browser QA phải chạy trên **cổng tạm mới** để tránh cache Chromium cũ và tắt server tạm ngay sau khi QA xong.
- **Chạy kiểm thử đầy đủ trước khi commit**:
  ```powershell
  node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs
  ```
- **Kiểm tra trình duyệt thực tế** (Browser QA) sau mỗi thay đổi UI/dữ liệu lớn với 0 lỗi console, 0 lỗi mạng, 0 lỗi trang.
