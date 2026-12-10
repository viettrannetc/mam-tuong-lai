# Kịch bản phiêu lưu Toán lớp 5 và lớp 6

Ngày biên soạn: 09/12/2026. **Chủ dự án đã duyệt triển khai ngày 09/12/2026**, yêu cầu đủ 3 chương lớp 5 và lớp 6, kiểm toán, chạy thử đầy đủ và sửa hình chưa hợp lý. Chủ dự án đồng thời cho phép thêm nhân vật, sự cố và nhiệm vụ nối tiếp để câu chuyện vui, lôi cuốn. Bản triển khai và kiểm chứng được ghi tại [Báo cáo phát hành phiêu lưu](content/ADVENTURE-RELEASE-REVIEW.md).

Hai hành trình gồm **30 chặng, 3 chương mỗi lớp, 5 chặng mỗi chương**, có nhiệm vụ cho đủ 14 mã chủ đề/lớp đang có trong Mầm. Trong đó 10 chặng Pilot được biên tập lại, 20 chặng được viết mới, triển khai thành **64 bước tương tác bắt buộc**. Đây là độ phủ theo chủ đề của ứng dụng, không phải xác nhận đã dạy đủ mọi dạng bài của chương trình hoặc học sinh đã thành thạo. Các mục ghi tùy chọn trong bản thiết kế vẫn là gợi ý luyện tiếp, không tính vào 64 bước bắt buộc.

## Kết quả review câu chuyện đang chạy

Đối chiếu trực tiếp `dist/adventure-engine.js` và danh mục trong `content/grades_catalog.py`:

| Điểm cần sửa | Phương án trong kịch bản này |
| --- | --- |
| An phải thanh toán để mở cổng nhà; hàng đã mua ở đầu truyện lại được tính tiền cuối truyện | Chốt đơn giao hàng ở mái hiên nhà, sau đó cất đồ chuẩn bị hội chợ ngày mai. Cổng nhà không khóa bằng tiền. |
| Trẻ sửa cầu thật và chạy đua với mưa | Dùng sa bàn tuyến đường ở nhà văn hóa, có cô hướng dẫn. Mưa là diễn biến truyện, không phải đồng hồ ép trẻ thao tác nhanh. |
| Cùng diện tích được diễn giải thành vừa khít hình dạng | Chặng hình thang đặt mục tiêu chọn tấm phủ đủ diện tích, không suy ra độ khớp đường biên. Khi cần khớp hình phải kiểm cả hình dạng. |
| Thanh tốc độ thay đổi hình nhưng đáp án luôn là 12 phút; giao diện làm tròn phút có thể đổi kết luận sát 17:00 | Chặng chuyển động dùng đúng tốc độ đang chọn, thời gian chính xác; “trước 17:00” dùng dấu nhỏ hơn, không chấp nhận đúng 17:00. |
| Thư viện khóa trẻ trong mật thất; rương kho báu chưa nối sang chương sau | Đổi thành triển lãm giải mã do cô thủ thư tổ chức, luôn có lối ra. Rương chứa bản đồ trạm quan sát và bản thiết kế Vườn Mầm. |
| G06T03 mới kiểm chia hết, chưa có nguyên tố; G06T04 mới có BCNN; G06T07 mới dùng phân số dương | Thêm một thao tác ngắn về nguyên tố, chia vật tư bằng ƯCLN, và mô hình phần tăng/giảm có phân số âm. |
| Gợi ý đầu tiên đưa luôn đáp án | Ba mức mở tự nguyện: chỉ cách nhìn hình → nhắc quan hệ toán → lời giải. Sai trước tiên chỉ hiện độ lệch và nguyên nhân. |
| Chặng cuối lớp 6 được gợi ý tên “Nền Chuyên 10” | Đổi thành nhiệm vụ tổng hợp Toán 6; không gắn nhãn sẵn sàng thi chuyên. |

Giữ các ID Pilot và khóa lưu tiến độ. Các sửa về hình, điều kiện chấm và lời thoại trong bảng này đã được áp dụng vào mã chạy. Thao tác đặt vật dùng bấm trực tiếp hoặc điều khiển tương đương bằng nút/ô số; không bắt buộc dùng chuột kéo.

## Quy ước kể chuyện và tương tác

An thích quan sát và vẽ; Bình thích thử máy và kiểm tra. Hai bạn luân phiên phát hiện lỗi, không cố định một người luôn giỏi hơn. Người chơi là thành viên thứ ba, trực tiếp điều khiển vật thể. Cô Mai phụ trách hội chợ; cô thủ thư phụ trách triển lãm lớp 6.

Bổ sung theo chỉ đạo của chủ dự án khi triển khai: **Nếp**, robot xe kéo ở hội chợ lớp 5, làm lẫn nhãn nguyên liệu và nhờ cả nhóm kiểm lại trước khi tới xưởng vườn; **Rêu**, robot khảo sát lớp 6, tìm bản đồ cũ rồi dẫn nhóm tới buồng tàu ngầm mô phỏng và xưởng quy hoạch. Mỗi chương có một sự cố mở đầu; mỗi chặng hoàn thành có một đoạn hậu quả và lời dẫn tới nhiệm vụ sau. Hội thoại và lời giải dành cho trẻ được biên tập riêng, không hiển thị ghi chú kỹ thuật của tài liệu này. Nội dung triển khai nằm trong `dist/adventure-content.js`; lời thoại gốc được sinh từ tài liệu này qua `content/build_adventure_story.py`.

Mỗi chặng chỉ hiện 1–2 câu thoại mở đầu. Dữ kiện nằm ngay trên đồ vật, không dồn vào hội thoại. Các bước nhỏ hiện nối tiếp trên cùng một cảnh; không biến thành trang trắc nghiệm có nền trang trí. Mỗi thao tác đều đổi hình trước khi bấm kiểm tra. Sai được thử lại tại chỗ, giữ phần đã làm đúng, không trừ mạng hay làm Cây Mầm héo.

Trong các chặng dưới, **G1** là gợi ý quan sát, **G2** là quan hệ toán cần dùng. **Đối chiếu** chứa lời giải, chỉ hiện khi người chơi chủ động mở sau khi thử nộp. Ký hiệu toán và lời giải dành cho biên soạn; trên màn hình ưu tiên hình cùng đơn vị rõ ràng.

Mọi thao tác kéo đều có cách thay bằng bấm chọn vật rồi bấm đích; có nút và bàn phím tương đương. Không dùng màu làm tín hiệu duy nhất, hỗ trợ giảm chuyển động, tắt âm và mô tả văn bản của hình. Phần mở rộng ghi “tùy chọn” không chặn hoàn thành chương.

## Bản đồ chủ đề và chặng

| Chủ đề lớp 5 | Chặng chính | Chủ đề lớp 6 | Chặng chính |
| --- | --- | --- | --- |
| G05T01 | 5.1.1 | G06T01 | 6.2.1 |
| G05T02 | 5.2.1 | G06T02 | 6.2.2 |
| G05T03 | 5.2.2 | G06T03 | 6.1.5 |
| G05T04 | 5.1.2 | G06T04 | 6.1.2 |
| G05T05 | 5.2.3 | G06T05 | 6.2.3 |
| G05T06 | 5.3.1 | G06T06 | 6.1.1 |
| G05T07 | 5.2.4 | G06T07 | 6.1.3 |
| G05T08 | 5.1.5 | G06T08 | 6.2.4 |
| G05T09 | 5.3.2 | G06T09 | 6.3.1 |
| G05T10 | 5.1.3 | G06T10 | 6.3.2 |
| G05T11 | 5.3.3 | G06T11 | 6.3.3 |
| G05T12 | 5.3.4 | G06T12 | 6.1.4 |
| G05T13 | 5.1.4 | G06T13 | 6.3.4 |
| G05T14 | 5.2.5 | G06T14 | 6.2.5 |

5.3.5 ôn G05T06, G05T09, G05T11, G05T12. 6.3.5 ôn G06T04, G06T09, G06T11, G06T13. Các mã có liên kết lý thuyết dạng `topic/<mã>/theory` tương ứng, và cần mở lại đúng chương/chặng khi quay về.

## Lớp 5 Ngày hội gieo mầm

**Mạch truyện:** An và Bình chuẩn bị hội chợ gây quỹ làm góc vườn của trường. Chiều trước hội chợ, hai bạn thử tuyến đường trên sa bàn rồi về nhà cất đồ tránh mưa. Sáng hôm sau các bạn tổ chức quầy bánh, thống kê kết quả và dùng vật tư đã được cô Mai duyệt để dựng mô hình vườn. Mỗi chương tạo ra một thứ dùng thật ở chương sau: giỏ đồ → sổ hội chợ → mô hình Vườn Mầm.

### Chương 1 Chiều trước ngày hội

Giữ nhiệm vụ `ADV-G5-RAIN`, 5 ID cũ và thứ tự chủ đề. Mở truyện: **An:** “Mai là ngày hội gieo mầm! Mình thử tuyến đường trên sa bàn rồi mang đồ về trước cơn mưa nhé.”

#### 5.1.1 Chia bánh mang về — G05T01 — `g5-pizza`

- **Thoại:** Bình: “Một bánh chia thành 8 phần bằng nhau. Cậu giúp tớ lấy 3/4 bánh cho buổi thử món nhé.”
- **Thao tác:** Bấm từng lát bánh, vùng đã chọn sáng lên và hiện n/8; có thể gỡ từng lát. Bước nối tiếp đặt cùng lượng trên thanh chia 4 phần để thấy hai cách chia biểu diễn cùng lượng.
- **Phản hồi:** Chưa đủ thì hộp còn vùng nét đứt; thừa thì phần vượt mức có viền và nhãn “thừa”, không bật đáp án. Đúng thì hộp bánh đóng lại, vào giỏ đồ.
- **G1/G2:** “So lượng bánh, đừng chỉ so số lát.” / “Một phần tư tương ứng mấy phần tám?”
- **Đối chiếu:** 3/4 = 6/8; chọn bất kỳ 6 lát khác nhau. Không chấm trùng ID lát. Tùy chọn ghép 1 bánh và 2/8 bánh để biểu diễn hỗn số 1 1/4.

#### 5.1.2 Ghép cầu trên sa bàn — G05T04 — `g5-bridge`

- **Thoại:** An: “Đoạn cầu mô hình còn thiếu 2,40 m theo thước tỉ lệ. Chọn hai thanh vừa đủ để mình đánh dấu đường đi.”
- **Thao tác:** Ghép đúng 2 thanh trong bộ 0,75; 1,15; 1,25; 0,90; 1,45 m. Đầu thanh nối với vạch đo, khoảng hụt/dư thay đổi theo tổng. Ghi rõ kích thước là số đo quy đổi trên sa bàn.
- **Phản hồi:** Tổng dưới 2,40 thì thấy khoảng hở; trên 2,40 thì đầu thanh vượt vạch. Đúng thì tuyến đi sáng lên; cô Mai xác nhận đường thật đã an toàn.
- **G1/G2:** “Đặt dấu phẩy cùng cột.” / “Thử lấy 2,40 trừ chiều dài một thanh rồi tìm thanh còn lại.”
- **Đối chiếu:** 1,15 + 1,25 = 2,40 m. Với bộ thanh hiện có chỉ có một cặp đạt; không cho dùng lại cùng một thanh. Bước kiểm ngắn: thiếu 1,25 m sau khi đặt 1,15 m.

#### 5.1.3 Tấm phủ cho luống cây — G05T10 — `g5-garden`

- **Thoại:** Bình: “Cô Mai cần một tấm phủ có diện tích 15 m². Mình kiểm tra từng mẫu bằng cách ghép hình nhé.”
- **Thao tác:** Giữ ba mẫu: chữ nhật 5 × 4; thang đáy 4 và 6, cao 3; tam giác đáy 6, cao 4 (m). Bấm mẫu rồi bấm “ghép hai bản sao”; mẫu thang tạo hình bình hành đáy 10, cao 3, cho thấy mỗi bản sao bằng nửa.
- **Phản hồi:** Hiện diện tích mẫu đang chọn so với 15 m² bằng hai thanh lượng; không nói cùng diện tích là vừa khít đường biên. Đúng thì đóng gói mẫu phủ; không mô tả trẻ tự sửa cầu thật.
- **G1/G2:** “Chiều cao vuông góc với hai đáy.” / “Ghép hai hình thang bằng nhau rồi chia đôi diện tích.”
- **Đối chiếu:** A = 20; B = (4 + 6) × 3 / 2 = 15; C = 12 m². Sửa hình SVG C thành đáy đúng 6 ô, cao 4 ô; hình hiện tại có đáy vẽ 5 ô dù nhãn ghi 6 m.

#### 5.1.4 Thử chuyến xe về nhà — G05T13 — `g5-bike`

- **Thoại:** An: “Trên sa bàn, mình xuất phát lúc 16:45 và còn 2,4 km. Cậu chọn vận tốc đều rồi xem có tới trước 17:00 không nhé.”
- **Thao tác:** Chọn 6, 8 hoặc 12 km/giờ; đặt thẻ phút 24, 18 hoặc 12 ứng với chính vận tốc đó, rồi chạy mô phỏng đồng hồ. Không hiển thị thời gian kết quả trước khi nộp.
- **Phản hồi:** Đúng phép tính thì xe và kim phút chạy cùng nhau; sau đó mới xét trước mưa. 6 và 8 vẫn được ghi nhận tính đúng nhưng cần đổi phương án để hoàn thành mục tiêu. Không khuyến khích trẻ tăng tốc ngoài đời; có mái trú và người lớn đi cùng trong truyện.
- **G1/G2:** “Kiểm tra đơn vị giờ và phút.” / “t = s : v; đổi số giờ sang phút bằng nhân 60.”
- **Đối chiếu:** 6 → 24 phút, 17:09; 8 → 18 phút, 17:03; 12 → 12 phút, 16:57. Chọn 12 và ghép 12 phút để hoàn thành. Nếu mở tốc độ khác về sau: đúng 17:00 chưa phải “trước 17:00”, không làm tròn trước khi so.

#### 5.1.5 Đón giỏ đồ dưới mái hiên — G05T08 — `g5-gate`

- **Thoại:** Bình: “Đơn hàng hội chợ vừa giao tới mái hiên rồi! Giá 150.000 đồng được giảm 20%, mình kiểm tiền giúp cô Mai nhé.”
- **Thao tác:** Tô phần giảm trên dải 100 ô, rồi đặt các tờ tiền của bộ hiện có vào khay. Dải giảm và phần còn trả cùng cập nhật; nút kết thúc là “Nhận giỏ đồ”.
- **Phản hồi:** Giữ nguyên giá trước giảm trên hóa đơn; tiền thiếu/dư hiện bằng độ lệch. Đúng thì nhận hàng và cất ở nhà, mưa rơi ngoài hiên. Cổng nhà luôn mở độc lập với thao tác tiền.
- **G1/G2:** “20% là phần bớt đi.” / “Tìm số tiền giảm rồi trừ khỏi giá gốc.”
- **Đối chiếu:** Giảm 30.000, trả 120.000 đồng. Hai tờ 20.000 có ID khác nhau, chọn tờ nào cùng hai tờ 50.000 cũng đúng. Chấp nhận mọi tổ hợp tờ tiền khác ID có tổng đúng; không ép một cách ghép cụ thể.

**Kết chương:** An: “Giỏ đồ đã khô ráo rồi. Mai mình mở quầy bánh, xem có thể góp gì cho khu vườn nhé!” Cây Mầm thêm lá; vật phẩm là giỏ đồ và tờ đăng ký hội chợ.

### Chương 2 Hội chợ và bếp bánh

Nhiệm vụ đề xuất `ADV-G5-FAIR`. Bản đồ: Kho bếp → Bàn cân → Kệ nguyên liệu → Bình nước → Quầy chia bánh → Bảng hội chợ. Kết quả chặng trước được đặt vào cảnh sau, không trộn tiền doanh thu với số lượng phiếu bình chọn.

#### 5.2.1 Những chữ số trên cân — G05T02 — `g5-fair-place`

- **Thoại:** An: “Cân báo 2.350 g bột. Mình cần nhãn theo kilôgam để cô Mai chia mẻ bánh.”
- **Thao tác:** Chuyển 2 khối 1 kg, 3 túi 0,1 kg, 5 túi 0,01 kg vào bàn cân; đặt thẻ 2, 3, 5, 0 vào bảng đơn vị–phần mười–phần trăm–phần nghìn. Nhãn kg thay theo thẻ.
- **Phản hồi:** Túi bột và cân chỉ cùng một lượng khi nhãn đúng; đặt 2,035 làm nhãn lệch với khối lượng và tô hàng bị nhầm. Đúng thì dán nhãn vào túi nguyên liệu.
- **G1/G2:** “Một kilôgam có bao nhiêu gam?” / “Chia số gam cho 1.000; so từng hàng của phần thập phân.”
- **Đối chiếu:** 2.350 g = 2,350 kg = 2,35 kg = 2 + 3/10 + 5/100. Chữ số 5 có giá trị 0,05 kg. Số 0 cuối không đổi lượng.

#### 5.2.2 Xếp túi và in nhãn — G05T03 — `g5-fair-round`

- **Thoại:** Bình: “Ba túi bột đang lẫn thứ tự. Xếp từ nhẹ đến nặng rồi làm tròn nhãn túi được đánh dấu giúp tớ nhé.”
- **Thao tác:** Đặt túi 2,305; 2,35; 2,5 kg lên ba vị trí tăng dần. Phóng to tia số từ 2,30 đến 2,31 cho túi 2,305, chọn nhãn làm tròn đến hàng phần trăm.
- **Phản hồi:** Túi sai vị trí có đường dóng tới vị trí số thật. Làm tròn chọn sai thì hiện khoảng cách tới hai mốc, không tự nhảy tới đáp án.
- **G1/G2:** “Thêm chữ số 0 để so cùng số hàng.” / “2,305 nằm giữa 2,30 và 2,31; chữ số ngay sau phần trăm quyết định.”
- **Đối chiếu:** 2,305 < 2,350 < 2,500; 2,305 làm tròn đến phần trăm là 2,31 kg. Nhãn làm tròn dùng để đọc nhanh, không thay số cân thật khi chia bột.

#### 5.2.3 Chiếc bình chia đều — G05T05 — `g5-fair-pour`

- **Thoại:** An: “Có 3,6 lít nước quả, mỗi chai chứa 0,3 lít. Mình chia thành các chai đủ dung tích cho quầy nhé.”
- **Thao tác:** Bấm rót từng 0,3 lít từ bình vào chai; chọn chạy nhanh theo từng nhóm chai. Sau lượt chia, máy kiểm ngược yêu cầu chọn số chai để nhân dung tích ra 3,6 lít; thấy tổng thể tích thực chứ không chỉ con số.
- **Phản hồi:** Chai thứ 13 làm đồng hồ chỉ thiếu nước; dừng trước 12 còn nước trong bình. Đúng khi 12 chai đủ, bình hết và phép nhân kiểm ngược khớp.
- **G1/G2:** “Mỗi lần rót lấy đi đúng 0,3 lít.” / “Đổi 3,6 : 0,3 thành 36 : 3; kiểm bằng số chai × 0,3.”
- **Đối chiếu:** 3,6 : 0,3 = 12; 12 × 0,3 = 3,6. Tùy chọn máy ngược x × 0,3 = 3,6, x = 12; dùng số nguyên mililít để kiểm trạng thái rót.

#### 5.2.4 Hai quầy cùng chia bánh — G05T07 — `g5-fair-ratio`

- **Thoại:** Bình: “Hai quầy chia 40 chiếc bánh theo tỉ số 2 : 3. Cậu xếp các phần bằng nhau để quầy nào cũng nhận đúng nhé.”
- **Thao tác:** Chia thanh tổng 40 thành 5 phần bằng nhau; phân 2 phần cho quầy An, 3 phần cho quầy Bình. Bước sau đổi phiếu: vẫn tỉ số 2 : 3 nhưng chỉ cho biết quầy Bình nhiều hơn 8 chiếc; chỉnh giá trị một phần trên cùng sơ đồ.
- **Phản hồi:** Vẽ rõ tổng là 5 phần, hiệu là 1 phần. Chia 40 thành 3 phần khiến tổng các quầy vượt số bánh, hiện phần vượt. Khi đúng, chuyển bánh lên quầy.
- **G1/G2:** “Hai số trong tỉ số đếm số phần của mỗi quầy.” / “Tổng dùng 2 + 3 phần; hiệu dùng 3 − 2 phần.”
- **Đối chiếu:** Tổng–tỉ: một phần 40/5 = 8; An 16, Bình 24. Hiệu–tỉ: một phần 8/(3−2) = 8; vẫn 16 và 24. Tùy chọn rút về đơn vị: 5 khay có 40 bánh → 1 khay 8 → 3 khay 24.

#### 5.2.5 Bảng bình chọn món yêu thích — G05T14 — `g5-fair-data`

- **Thoại:** An: “40 bạn vừa bình chọn mỗi bạn một món. Mình dựng biểu đồ để chọn thực đơn cho lần hội chợ sau nhé.”
- **Thao tác:** Bảng phiếu bánh 20, nước quả 12, trái cây 8. Nâng ba cột đúng số, ghép các mảnh quạt ghi 50%, 30%, 20% vào cùng loại. Sau đó xem nhật ký 10 lượt quay thử vòng quay: 6 xanh, 3 vàng, 1 đỏ; tô phần xanh của thanh 10 lượt.
- **Phản hồi:** Cột và quạt phải cùng dữ liệu; thiếu phiếu hiện tổng chưa đủ 40. Nhật ký quay nằm ở bảng riêng, không nhập vào bảng bình chọn. Đúng thì cả lớp chọn bánh làm món chính, vẫn giữ các lựa chọn khác.
- **G1/G2:** “Xem tổng phiếu và chú giải trước.” / “Tỉ lệ = số phần đang xét : tổng số; lượt quay là dữ liệu đã quan sát.”
- **Đối chiếu:** 20/40 = 50%, 12/40 = 30%, 8/40 = 20%; xanh 6/10 = 60% của 10 lượt đã ghi. Không kết luận lượt tới chắc chắn xanh hoặc buộc 10 lượt sau phải có 6 xanh. Nhật ký là dữ liệu mẫu có sẵn, không giả làm lượt ngẫu nhiên vừa sinh.

**Kết chương:** Bình: “Sổ hội chợ đã đủ số liệu! Cô Mai đã chuẩn bị vật tư, ngày mai mình dựng góc vườn theo bản thiết kế.” Vật phẩm: sổ số liệu và bộ vật tư được duyệt; không tự suy doanh thu/lợi nhuận từ phiếu bình chọn.

### Chương 3 Xưởng vườn Mầm

Nhiệm vụ đề xuất `ADV-G5-GARDEN`. Các số đo là thiết kế mô hình hoặc quy mô ghi rõ trên phiếu, không phải hướng dẫn trẻ tự thi công bể thật. Bản đồ: Bàn bản vẽ → Bồn nước → Mái che → Bồn tròn → Xưởng hộp → Vườn Mầm.

#### 5.3.1 Hai thước đo khác nhau — G05T06 — `g5-garden-units`

- **Thoại:** An: “Phiếu đất dùng héc-ta, còn bình tưới dùng lít. Mình chọn đúng thước đo cho từng việc nhé.”
- **Thao tác:** Hai ngăn cảnh liên tiếp: tô vùng 0,025 ha thành 250 ô, mỗi ô 1 m²; sau đó ghép 12 khối nước 1 dm³ thành 12 lít và đổi nhãn sang m³. Thước diện tích và khối thể tích luôn tách nhau.
- **Phản hồi:** Đổi sai hệ số thì vùng tô hoặc nước trong bể chênh lệch với vạch mục tiêu; báo “đang đổi diện tích/thể tích” kèm đơn vị. Nước chỉ là mô hình không có cá sống.
- **G1/G2:** “Đất phủ mặt phẳng; nước chiếm không gian.” / “1 ha = 10.000 m²; 1 m³ = 1.000 dm³; 1 dm³ = 1 lít.”
- **Đối chiếu:** 0,025 ha = 250 m²; 12 dm³ = 12 lít = 0,012 m³. Tùy chọn: 1 km² = 100 ha; 0,02 km² = 2 ha. Không nhân 10 cho mọi đổi đơn vị.

#### 5.3.2 Mái che tam giác nghiêng — G05T09 — `g5-garden-triangle`

- **Thoại:** Bình: “Mái che bị nghiêng nên chiều cao nằm ngoài đáy. Cậu giúp tớ đặt thước vuông góc thay vì đo cạnh xiên nhé.”
- **Thao tác:** Hình tam giác trên lưới có A(0;0), B(6;0), C(−2;4), mỗi ô 1 m. Kéo chân đường cao tới đường chứa AB, có thể kéo dài đáy sang trái. Bấm ghép bản sao để thấy diện tích; bước sau đặt M ở giữa AB và so hai mảnh ACM, BCM.
- **Phản hồi:** Thước đặt theo cạnh xiên không có dấu góc vuông. Chân đúng là H(−2;0); hai tam giác con được tô theo diện tích khi M chia đáy đúng.
- **G1/G2:** “Chiều cao tới đường chứa đáy, không bắt buộc tới bên trong đoạn đáy.” / “S = đáy × cao : 2; cùng chiều cao thì so độ dài hai đáy.”
- **Đối chiếu:** h = 4 m, S = 6 × 4 / 2 = 12 m². M(3;0), AM = MB = 3, mỗi phần 6 m². Tọa độ là thông tin cho người vẽ SVG; trẻ đọc các đoạn và số ô, không cần học tọa độ phẳng.

#### 5.3.3 Bánh xe và bồn hoa tròn — G05T11 — `g5-garden-circle`

- **Thoại:** An: “Bánh xe đo đường kính 1 m sẽ lăn được bao xa sau một vòng? Xong rồi mình đo bồn hoa tròn nhé.”
- **Thao tác:** Lăn bánh đúng một vòng không trượt, dải viền tròn trải ra đường thẳng; chọn mốc chiều dài. Chuyển sang bồn r = 2 m, trải các quạt tròn xen kẽ để thấy diện tích khác với độ dài viền. Ghi π = 3,14 trong cảnh.
- **Phản hồi:** Nhầm bán kính với đường kính làm vạch lăn lệch gấp đôi. Nhầm m với m² thì khu vực cần phủ vẫn chưa được tô; chỉ ra đơn vị đang đo.
- **G1/G2:** “Lăn một vòng là trải chu vi.” / “C = d × 3,14; S = r × r × 3,14.”
- **Đối chiếu:** Bánh d = 1 → C = 3,14 m. Bồn r = 2 → C = 12,56 m và S = 12,56 m²; số bằng nhau ở ví dụ này nhưng đơn vị và đại lượng khác nhau. Tùy chọn vành khăn R = 3, r = 2 → 15,70 m²; bán nguyệt r = 2 → diện tích 6,28 m², chu vi gồm cung và đường kính = 10,28 m.

#### 5.3.4 Chiếc hộp có thể mở phẳng — G05T12 — `g5-garden-box`

- **Thoại:** Bình: “Hộp mô hình dài 4 dm, rộng 3 dm, cao 2 dm. Mở từng mặt rồi xếp khối để biết cần bao nhiêu tấm và bao nhiêu chỗ chứa nhé.”
- **Thao tác:** Thanh gấp/mở chuyển hộp phối cảnh sang một lưới khai triển hợp lệ, vẫn giữ nhãn và cặp mặt đối diện. Bấm bốn mặt bên, rồi thêm đáy và nắp; xếp khối 1 dm³ theo lớp 12 khối, 2 lớp. Không chỉ đổi giữa hai ảnh tĩnh không tương ứng mặt.
- **Phản hồi:** Mặt đã tính có dấu kiểm và không được đếm lại; bỏ nắp thì báo đây là hộp mở. Xếp thiếu lớp thì ô trống hiện rõ; đúng thì hộp thành bể mô hình.
- **G1/G2:** “Diện tích đếm mặt; thể tích đếm khối.” / “Sxq = 2(d + r)h; Stp = Sxq + 2dr; V = drh.”
- **Đối chiếu:** Bốn mặt bên: 8 + 6 + 8 + 6 = 28 dm²; hai đáy 12 + 12, toàn phần 52 dm²; thể tích 24 dm³. Hộp bỏ nắp có diện tích vật liệu 40 dm². Bỏ qua độ dày và mép dán, nêu rõ trên phiếu. Tùy chọn lập phương cạnh 2 dm: Sxq 16, Stp 24 dm², V 8 dm³.

#### 5.3.5 Ghép góc vườn hoàn chỉnh — G05T06, G05T09, G05T11, G05T12 — `g5-garden-finale`

- **Thoại:** An: “Mái che, bồn tròn và bể mô hình đều đã có bản vẽ. Mình kiểm tra lần cuối trước khi bàn giao cho cô Mai nhé!”
- **Thao tác:** Ba trạm nhỏ trên một sa bàn: phủ mái tam giác đáy 4 m, cao 3 m; quấn dây quanh bồn r = 1 m với π = 3,14; rót nước mô phỏng vào bể 4 × 3 dm đến cao 1 dm. Mỗi trạm dùng lại thao tác đã học, không mở cơ chế lạ ở cuối.
- **Phản hồi:** Mái thiếu/thừa tấm phủ, dây hụt/dư, mực nước vượt/chưa tới vạch hiện riêng; chỉ trạm sai cần làm lại. Không bắt tính tổng ba đại lượng khác đơn vị.
- **G1/G2:** “Chọn đúng loại thước cho từng bộ phận.” / “Mái dùng diện tích; dây dùng chu vi; nước dùng thể tích.”
- **Đối chiếu:** Mái 6 m²; dây 6,28 m; nước 12 dm³ = 12 lít, bằng nửa sức chứa bể 24 dm³. Đúng cả ba thì ráp mô hình và Cây Mầm nở hoa.

**Kết truyện lớp 5:** Bình: “Từ một giỏ đồ, cả nhóm đã làm được góc vườn trong mô hình!” An: “Mình giữ bản vẽ và sổ số liệu để lần sau thử thiết kế khác nhé.” Huy hiệu: **Người thiết kế Vườn Mầm**, mô tả “Hoàn thành hành trình”, không ghi thành thạo Toán 5.

## Lớp 6 Bản đồ thành phố Mầm

**Mạch truyện:** Một năm học mới, An và Bình tham gia triển lãm “Thành phố biết quan sát”. Thư viện giữ bản đồ cũ, trạm quan sát thu thập số liệu, xưởng quy hoạch dùng số liệu để thiết kế khu vườn chung. Mỗi chương trả lời một câu hỏi: bản đồ ở đâu → dữ liệu nói gì → thiết kế thế nào. Tàu ngầm là buồng mô phỏng trong triển lãm, không phải chuyến lặn của trẻ ngoài đời.

### Chương 1 Bản đồ trong thư viện

Giữ nhiệm vụ `ADV-G6-LIBRARY` và các ID Pilot. Mở truyện: **Bình:** “Cô thủ thư mời chúng mình giải năm mô hình để tìm bản đồ cũ. Cậu cùng thử nhé!” Lối ra và nút rời chương luôn có sẵn.

#### 6.1.1 Thang máy tìm chìa — G06T06 — `g6-elevator`

- **Thoại:** Bình: “Buồng mô phỏng ở tầng −3. Mình lên 7 tầng lấy chìa ở +4, rồi xuống 9 tầng tới kho bản đồ nhé.”
- **Thao tác:** Giữ mô hình thang máy và nút lên/xuống; vẽ mũi tên phép tính theo mỗi lượt. Sau hai điểm đến, sắp 3 gói pin, mỗi gói ghi biến thiên −2 đơn vị năng lượng, vào máy để thấy phép nhân số nguyên.
- **Phản hồi:** Chưa lấy chìa thì cửa kho chưa nhận; sai tầng thì hiện hướng và số tầng lệch. Gói pin giảm được vẽ trên trục năng lượng, không gọi khối lượng âm.
- **G1/G2:** “Lên là tăng, xuống là giảm.” / “−3 + 7, rồi lấy kết quả trừ 9; ba lần −2 là 3 × (−2).”
- **Đối chiếu:** +4 rồi −5; tổng biến thiên 7 − 9 = −2 tầng. Ba gói pin: 3 × (−2) = −6, chia ngược −6 : 3 = −2. Không yêu cầu một chuỗi nút duy nhất nếu đã ghé đúng mốc và đạt đích.

#### 6.1.2 Hai vòng máy đồng bộ — G06T04 — `g6-gears`

- **Thoại:** An: “Hai vòng máy có chu kỳ 8 và 12 nhịp. Tìm lần đầu cả hai cùng về vạch xuất phát, rồi chia vật tư cho các đội nhé.”
- **Thao tác:** Mỗi nhịp đẩy cả hai vòng một nấc; một vòng đủ 8 nấc, vòng kia đủ 12. Hai dấu xuất phát cố định, bộ đếm nhịp chung tăng từ 0. Sau khi đồng bộ, chia 8 bút và 12 thẻ thành số túi giống nhau nhiều nhất, không dư.
- **Phản hồi:** Về vạch ở nhịp 0 chưa tính là một lần trở lại. Ở 8 hoặc 12 chỉ một vòng về vạch, hình chỉ rõ; túi chia sai còn vật tư lẻ. Tránh diễn giải hai mũi tên trên bánh răng ăn khớp phải “chụm vào nhau”.
- **G1/G2:** “Tìm nhịp cùng lặp đầu tiên lớn hơn 0; còn chia túi thì tìm số chia chung.” / “Chu kỳ dùng BCNN; số túi lớn nhất dùng ƯCLN.”
- **Đối chiếu:** BCNN(8,12) = 24, tương ứng 3 và 2 vòng; ƯCLN(8,12) = 4 túi, mỗi túi 2 bút + 3 thẻ.

#### 6.1.3 Cân cổ và thanh hiệu chỉnh — G06T07 — `g6-scale`

- **Thoại:** Bình: “Cân giúp mình gộp hai lượng pha lê. Thanh bên cạnh ghi phần năng lượng tăng hoặc giảm, nên có cả phân số âm nữa.”
- **Thao tác:** Cân thật dùng khối lượng dương 3/4 và 1/2 kg; đặt quả cân để cân bằng. Sau đó chuyển sang thanh năng lượng có mốc 0, ghép biến thiên −3/4 và +1/2, đọc điểm kết thúc bằng cách đặt thẻ phân số.
- **Phản hồi:** Cân nghiêng theo khối lượng thật; thanh năng lượng đi trái khi giảm, phải khi tăng. Không đặt “quả cân âm” vào cân cơ học. Mẫu số bằng 0 bị chặn với lời giải thích ngắn.
- **G1/G2:** “Chia thanh theo cùng đơn vị phần tư.” / “1/2 = 2/4; cộng số có dấu sau khi quy đồng.”
- **Đối chiếu:** Cân cần 5/4 kg; thanh năng lượng −3/4 + 1/2 = −1/4. Tùy chọn nhân/chia trên thanh: (−3/4) × 2 = −3/2; (−3/4) : (1/2) = −3/2. Không gộp kết quả hai mô hình thành một đại lượng.

#### 6.1.4 Tia sáng và thước góc — G06T12 — `g6-laser`

- **Thoại:** An: “Tấm bản đồ chỉ hiện dưới tia sáng của mô hình. Đặt tâm thước đúng chỗ rồi chỉnh góc kề bù với 50° nhé.”
- **Thao tác:** Đặt tâm thước tại đỉnh O, cạnh chuẩn trùng tia OA; OB tạo 50° và OC đối OA trên cùng đường thẳng. Xoay tia OD vào vị trí OB để đọc góc COD theo thang bắt đầu từ OC. Dùng đèn mô phỏng, không mô tả trẻ dùng pháo laser thật.
- **Phản hồi:** Sai tâm/vạch 0 thì thước không khóa vào khung; sai góc thì tia lệch khỏi cảm biến. Đúng hiện hai miền kề nhau phủ góc bẹt; không chỉ có hai số cộng thành 180 mà thiếu cấu hình kề bù.
- **G1/G2:** “Hai cạnh ngoài phải là hai tia đối nhau.” / “Góc bẹt bằng 180°; phần còn lại là 180° − 50°.”
- **Đối chiếu:** ∠COD = 130°, là góc tù; ∠AOD = 50°. Cần vẽ tia và thang đo nhất quán trước khi tái dùng hướng xoay cũ.

#### 6.1.5 Ngăn bản đồ số học — G06T03 — `g6-vault`

- **Thoại:** Bình: “Mã ngăn là số lớn nhất có ba chữ số khác nhau, bắt đầu bằng 4, chia hết cho 5 và 9. Mở xong mình còn phải tìm các thẻ số nguyên tố nữa.”
- **Thao tác:** Giữ ba vòng số; tô hàng kiểm điều kiện theo số đang chọn. Sau khi mở, sàng bảng từ 1 đến 20: gạch 1 và các hợp số, giữ các nguyên tố để đọc đường viền bản đồ.
- **Phản hồi:** Báo đúng điều kiện bị vi phạm, không đưa luôn mã. Giữ nhầm 1 thì nhắc số lượng ước; bỏ nhầm 2 thì cho xem hai ước dương. Không cho kết thúc chỉ bằng xoay số mà bỏ qua bước nguyên tố.
- **G1/G2:** “Chữ số tận cùng và tổng chữ số cho hai điều kiện khác nhau.” / “Chia hết 5: cuối 0 hoặc 5; chia hết 9: tổng chữ số chia hết 9. Nguyên tố có đúng hai ước dương.”
- **Đối chiếu:** Các mã hợp lệ 405, 450, 495; lớn nhất 495. Nguyên tố 1–20: 2, 3, 5, 7, 11, 13, 17, 19; 1 không phải nguyên tố. 495 = 3² × 5 × 11. Tùy chọn dấu hiệu chia hết 2 và 3 với 450: chẵn và tổng chữ số 9.

**Kết chương:** An: “Trong ngăn là bản đồ tới trạm quan sát, không phải vàng bạc!” Bình: “Có cả bản thiết kế vườn cũ. Mình đến trạm kiểm tra số liệu trước nhé.” Vật phẩm: bản đồ có các ô dữ liệu còn trống.

### Chương 2 Trạm quan sát dưới mặt nước

Nhiệm vụ đề xuất `ADV-G6-STATION`. Bản đồ: Cửa trạm → Bảng phân đội → Máy năng lượng → Buồng độ sâu → Quầy vật tư → Phòng thử nghiệm. Dữ liệu ở đây phục vụ chọn phương án thiết kế, không tạo bằng chứng dự báo thời tiết hay môi trường thật.

#### 6.2.1 Thẻ thành viên hai đội — G06T01 — `g6-station-sets`

- **Thoại:** Bình: “Đội đo nước có An, Bình, Chi; đội vẽ bản đồ có Bình, Dũng. Mỗi bạn chỉ có một thẻ, cậu xếp giúp vào hai vòng nhé.”
- **Thao tác:** Hai vòng Ven giao nhau trong khung tập những người tham gia gồm An, Bình, Chi, Dũng, Hà. Đặt 5 thẻ vào vùng chỉ A, chỉ B, giao, hoặc ngoài cả hai. Bấm vùng giao/hợp để đếm người không lặp; đặt ký hiệu ∈/∉ cho Bình và Hà với A.
- **Phản hồi:** Bình đặt hai lần tạo thẻ bóng “đã có ở vùng giao”, không tăng tổng. Hà ở ngoài hai vòng nhưng vẫn trong khung. Đúng thì in phiếu phân đội.
- **G1/G2:** “Bạn thuộc cả hai đội nằm ở đâu?” / “Phần giao chỉ đếm một lần trong hợp.”
- **Đối chiếu:** A∩B = {Bình}; A∪B = {An, Bình, Chi, Dũng}, 4 người; chỉ A có An, Chi; chỉ B có Dũng; Hà ngoài hợp. Bình ∈ A, Hà ∉ A. Không coi ngoài hai vòng là “không thuộc bất kỳ tập hợp nào”.

#### 6.2.2 Máy nhân đôi năng lượng — G06T02 — `g6-station-powers`

- **Thoại:** An: “Mỗi nhịp máy nhân đôi số ô sáng. Mình chạy ba nhịp rồi mở các lớp ngoặc theo đúng thứ tự nhé.”
- **Thao tác:** Từ một ô ban đầu, 3 nhịp cho 2 → 4 → 8 ô; mỗi nhịp gắn thêm một thừa số 2. Bảng điều khiển hiện `2 × {3 + [2³ − (5 − 3)]}`; người chơi bấm nhóm được tính tiếp, máy chỉ thay nhóm đã chọn bằng giá trị khi thứ tự hợp lệ.
- **Phản hồi:** Chọn 2 × 3 trước khiến dây tín hiệu vẫn bị chặn bởi khung ngoặc; chọn 2³ = 6 thì 6 ô không khớp 8 ô máy tạo ra. Đúng làm máy cấp điện cho buồng mô phỏng.
- **G1/G2:** “Số mũ đếm số thừa số bằng nhau.” / “Tính ngoặc trong, lũy thừa rồi thực hiện nhân chia trước cộng trừ trong từng nhóm.”
- **Đối chiếu:** 2³ = 8; (5−3)=2; [8−2]=6; {3+6}=9; 2×9=18. Chấp nhận tính 2³ trước (5−3) vì hai nhánh độc lập; không ép một trình tự duy nhất không cần thiết.

#### 6.2.3 Cặp tín hiệu qua mực nước — G06T05 — `g6-station-depth`

- **Thoại:** Bình: “Mặt nước là mốc 0; điểm dưới nước mang số âm. Đặt tín hiệu đối của −4 rồi so hai vị trí −12 và −4 nhé.”
- **Thao tác:** Thước thẳng đứng từ −12 đến +12 m; chọn điểm +4 đối xứng với −4 qua mốc nước. Đưa hai thẻ −12, −4 lên trục ngang tăng sang phải để so thứ tự; đo khoảng cách từ −12 tới 0.
- **Phản hồi:** Đặt +12 cho số đối của −4 làm hai dây đến 0 dài khác nhau. Nhầm −12 lớn hơn −4 thì đường dóng cho thấy −12 nằm trái. Có nhãn số và dấu, không chỉ tô màu nước.
- **G1/G2:** “Số đối ở hai phía của 0, cách 0 bằng nhau.” / “Bên phải lớn hơn; khoảng cách đến 0 không âm.”
- **Đối chiếu:** Số đối −4 là +4; −12 < −4; |−12| = 12, khoảng cách tới mốc 0 là 12 m. Không gọi “độ sâu −12 m”; gọi tọa độ cao độ −12 m, sâu 12 m dưới mốc.

#### 6.2.4 Phiếu mua cảm biến — G06T08 — `g6-station-budget`

- **Thoại:** An: “Phiếu cảm biến giá 200.000 đồng, giảm 10% rồi cộng 10% phí trên giá đã giảm. Mình kiểm tra thứ tự để không vượt quỹ nhé.”
- **Thao tác:** Hai dải 100 phần xuất hiện liên tiếp: dải đầu trên 200.000, dải sau trên giá còn lại. Đặt phiếu giảm/phí đúng vị trí, rồi dịch số dư của quỹ 190.000 trên trục tiền tới sau khi mua. Đây là phí giả định của trò chơi, không viện dẫn quy định thuế thật.
- **Phản hồi:** Dùng 200.000 làm gốc tính phí lần hai làm dải phí dài hơn phần tương ứng; triệt tiêu hai tỉ lệ ±10% khiến hóa đơn không khớp. Số dư âm hiện dưới dạng thiếu tiền trong kế hoạch, không tự đặt hàng.
- **G1/G2:** “Mỗi phần trăm đang tính trên số tiền nào?” / “Giảm còn 90%; sau đó nhân 110% của số tiền còn lại.”
- **Đối chiếu:** 200.000×0,9 = 180.000; phí 18.000; tổng 198.000 đồng. Quỹ 190.000 − 198.000 = −8.000 đồng = −8 nghìn đồng. Tỉ số tổng/giá gốc = 99%, không phải 100%. Hoàn thành khi hóa đơn và phần thiếu đúng; cô phụ trách điều chỉnh phương án, trẻ không phải vay tiền.

#### 6.2.5 Nhật ký rút thẻ tín hiệu — G06T14 — `g6-station-chance`

- **Thoại:** Bình: “Máy mô phỏng rút một thẻ rồi bỏ lại hộp trước lượt sau. Mình ghi số lượt xanh đã quan sát, đừng đoán chắc màu lượt tới nhé.”
- **Thao tác:** Có nút “Chạy lượt mới” và bảng ghi tự tăng mẫu số từng lượt; hộp giả định gồm 1 thẻ xanh và 1 thẻ vàng được trộn lại sau mỗi lượt. Mở riêng “Nhật ký mẫu”: 10 lượt gồm 6 xanh, 4 vàng; thêm 10 lượt có 5 xanh, 5 vàng. Ghép phần xanh trên thanh tổng và so hai tần số. Nhật ký mẫu gắn nhãn dữ liệu dựng sẵn.
- **Phản hồi:** Đếm xanh đúng nhưng chia cho số vàng thì thanh phần vượt sai mẫu số. Khi thêm lượt, đồ thị đổi theo số liệu thật; không sửa kết quả để ép hội tụ, không cần đợi xuất hiện đủ một màu để qua chặng.
- **G1/G2:** “Mẫu số là tổng số lần thử.” / “Cộng số lần xanh và tổng số lượt trước khi tính tỉ số mới.”
- **Đối chiếu:** Nhật ký mẫu 6/10 = 0,6 = 60%; sau bổ sung 11/20 = 0,55 = 55%. Lượt ngẫu nhiên dùng tỉ số tính từ nhật ký hiện tại, không so cứng với 55%. 0 lượt hiển thị “chưa có dữ liệu”, không tính 0/0; không khẳng định càng thử nhiều tỉ số luôn gần 1/2 hơn ở mọi bước.

**Kết chương:** An: “Bản đồ đã có số liệu và cả những điều mình chưa thể kết luận.” Bình: “Mang nhật ký lên xưởng, mình thử thiết kế một góc thành phố nhé.” Vật phẩm: nhật ký quan sát, không phải giấy chứng nhận dự đoán.

### Chương 3 Xưởng thành phố đối xứng

Nhiệm vụ đề xuất `ADV-G6-CITY`. Bản đồ: Bàn quy hoạch → Sân chữ L → Cổng gương → Trạm tiếp tế → Bảng vật liệu → Quảng trường Mầm.

#### 6.3.1 Sân chữ L và đường viền — G06T09 — `g6-city-tiles`

- **Thoại:** Bình: “Sân 8 × 6 m khuyết một góc 3 × 2 m. Cậu lát phần còn lại rồi đo riêng đường bao nhé.”
- **Thao tác:** Lưới 8 × 6, bỏ 3 cột × 2 hàng ở góc trên phải; đặt gạch đơn vị phủ phần còn lại hoặc cắt thành hai chữ nhật không chồng. Sau đó đi dọc mọi cạnh đường biên để thả thẻ chiều dài.
- **Phản hồi:** Gạch vào góc khuyết bị đánh dấu ngoài sân; gạch đè nhau không tăng diện tích. Đo chu vi bằng số ô trong hình bị nhắc “đang đo mặt thay vì đường bao”.
- **G1/G2:** “Tách phần phủ và đường bao thành hai việc.” / “Diện tích lấy hình lớn trừ phần khuyết; chu vi cộng các đoạn biên.”
- **Đối chiếu:** S = 8×6 − 3×2 = 42 m²; đường bao theo thứ tự dài 8, 4, 3, 2, 5, 6 m nên P = 28 m. Chu vi bằng hình chữ nhật gốc trong đúng trường hợp khuyết góc này; không khái quát mọi phần khuyết đều giữ chu vi.

#### 6.3.2 Hai kiểu gương của cổng — G06T10 — `g6-city-symmetry`

- **Thoại:** An: “Cổng có một mẫu gấp theo trục và một mẫu quay nửa vòng quanh tâm. Mình thử riêng hai cách nhé.”
- **Thao tác:** Lưới dùng các ô có tâm tọa độ nguyên từ −3 đến 3; bài thứ nhất phản chiếu mẫu {(-2;1), (-1;2), (-2;−1)} qua đường dọc x=0 bằng cách bật ba ô phía đối diện. Bài thứ hai xóa mẫu cũ và đối xứng tâm O cho {(1;1), (2;1), (1;2)}. Trẻ dùng số ô cách trục/tâm; cặp tọa độ chỉ phục vụ đặc tả vẽ.
- **Phản hồi:** Gấp ảo chồng cặp ô để lộ phần lệch; quay 180° chồng hình cho bài tâm. Ô thiếu/thừa có viền và nhãn, không tự vẽ hộ đáp án. Hai bài dùng nhãn rõ “gấp theo trục” và “quay quanh tâm”.
- **G1/G2:** “Gấp gương khác quay nửa vòng.” / “Qua trục dọc giữ hàng, đổi phía cùng khoảng cách; qua tâm đổi cả phía ngang và dọc.”
- **Đối chiếu:** Ảnh qua trục {(2;1), (1;2), (2;−1)}; ảnh qua tâm {(-1;−1), (-2;−1), (-1;−2)}. Hình có trục không tự động có tâm; không chấp nhận chỉ phản chiếu ngang cho bài tâm.

#### 6.3.3 Trạm nằm giữa hai đầu đường — G06T11 — `g6-city-midpoint`

- **Thoại:** Bình: “Trên đường thẳng, A ở mốc 2 km và B ở mốc 10 km. Đặt trạm M nằm giữa và cách đều hai đầu nhé.”
- **Thao tác:** Chọn hai điểm để tô đoạn AB có hai đầu; kéo dài từ A qua B để tô tia AB, còn đường thẳng kéo dài hai phía. Quay về đoạn AB và đặt M; hai thước AM, MB thay theo vị trí. Chỉ dùng một trục số, không yêu cầu công thức tọa độ phẳng.
- **Phản hồi:** M ngoài AB bị nhắc điều kiện “nằm giữa”; M ở mốc 4 làm hai thước 2 và 6 km hiện lệch. Không suy trung điểm chỉ từ hình trông ở giữa.
- **G1/G2:** “Khoảng đường từ 2 tới 10 dài bao nhiêu?” / “Chia AB làm hai phần bằng nhau, rồi tính vị trí tính từ A.”
- **Đối chiếu:** AB = 8 km; AM = MB = 4 km; M ở mốc 6 km. Tia AB bắt đầu A, qua B và tiếp tục sau B; đoạn AB không kéo dài qua hai đầu.

#### 6.3.4 Biểu đồ vật liệu hai ngày — G06T13 — `g6-city-chart`

- **Thoại:** An: “Ba đội ghi số cây trong hai ngày. Mình xem đội nào tăng nhiều nhất để bố trí người hỗ trợ nhé.”
- **Thao tác:** Ngày 1: A=12, B=18, C=9 cây; ngày 2: A=18, B=21, C=18. Dựng cột kép có nhãn ngày và đơn vị cây; ghép thêm biểu đồ tranh ngày 2, mỗi biểu tượng = 3 cây. Kéo thanh nối hai cột để đo độ tăng, rồi gắn cờ đội cần tìm.
- **Phản hồi:** Nhầm cột ngày 2 cao nhất với mức tăng lớn nhất thì hai thanh chênh lệch hiện khác; đọc mỗi biểu tượng là một cây làm tổng bảng tranh không khớp cột. Ô dữ liệu thiếu ghi “chưa ghi”, không coi là 0.
- **G1/G2:** “Đọc chú giải ngày trước khi so.” / “Độ tăng = ngày 2 − ngày 1; biểu tượng có giá trị theo chú giải.”
- **Đối chiếu:** A tăng 6, B tăng 3, C tăng 9; C tăng nhiều nhất dù B có số cây ngày 2 cao nhất. Tổng ngày 1 = 39, ngày 2 = 57, tăng 18. Biểu đồ tranh ngày 2 có 6, 7, 6 biểu tượng.

#### 6.3.5 Bàn giao quảng trường Mầm — G06T04, G06T09, G06T11, G06T13 — `g6-city-finale`

- **Thoại:** Bình: “Bản vẽ cuối có sân, trạm nước và các phần cây giống. Cậu kiểm từng mục để mình bàn giao cả mô hình cùng số liệu nhé!”
- **Thao tác:** Bốn hạng mục trên cùng bảng: lát sân 6×4 m khuyết góc 2×1 m; đặt trạm ở trung điểm hai mốc 2 và 8; chia 18 cây hoa và 24 cây lá thành nhiều khay giống nhau nhất; đối chiếu biểu đồ hai loại cây với số khay. Các hạng mục độc lập để lỗi này không làm đáp án hạng mục khác vô nghiệm.
- **Phản hồi:** Hiện ô chưa lát, hai đoạn không bằng nhau hoặc cây còn dư theo từng mục; sửa đúng mục sai. Bảng bàn giao hiện cả cách kiểm bằng hình, không chỉ một mã khóa cuối.
- **G1/G2:** “Dùng lại bốn công cụ đã quen.” / “Trừ phần khuyết; chia đôi đoạn; chia đều theo ƯCLN; đọc lại tổng trong bảng.”
- **Đối chiếu:** S = 24−2 = 22 m²; M ở mốc 5, cách mỗi đầu 3 đơn vị; ƯCLN(18,24)=6 khay, mỗi khay 3 cây hoa + 4 cây lá; tổng 42 cây, 7 cây/khay. Khi tất cả khớp, sa bàn sáng và Cây Mầm nở hoa.

**Kết truyện lớp 6:** An: “Bản đồ cũ đã thành một phương án mới có số liệu để kiểm tra.” Bình: “Lần sau đổi vật liệu hay kích thước, mình có thể sửa thiết kế bằng những công cụ này.” Huy hiệu: **Người đọc bản đồ và thiết kế**, ghi hoàn thành hành trình, không quy đổi điểm thi hay năng lực chuyên.

## Giới hạn độ phủ và phần luyện tiếp

30 chặng đủ vị trí cho 28 chủ đề, với hai chặng tổng hợp. Các bước chính có cả khái niệm lẫn thao tác, nhưng không thay toàn bộ bài học và ngân hàng luyện. Sau mỗi chặng có liên kết “Học kỹ hơn” tới topic thật, và tùy chọn “Thử trường hợp khác” không cộng thành bằng chứng năng lực mới nếu chỉ lặp dữ kiện.

| Phần cần luyện sâu hơn | Điểm nối tiếp |
| --- | --- |
| Lớp 5 hỗn số, phép tính phân số nhiều bước | 5.1.1 mở rộng và bài học G05T01 |
| Lớp 5 nhân/chia, tìm x nhiều kiểu; tổng–tỉ/hiệu–tỉ thay số | 5.2.3–4 và bài học G05T05, G05T07 |
| Lớp 5 tìm toàn thể từ phần trăm; gặp nhau/đuổi kịp | G05T08, G05T13; chặng chính mới có giảm giá và một chuyển động đều |
| Lớp 5 vành khăn, bán nguyệt, lập phương | 5.3.3–4 tùy chọn rồi bài học G05T11, G05T12 |
| Lớp 6 nhân/chia số nguyên đủ trường hợp dấu, chuyển vế | 6.1.1 và bài học G06T06; chặng chính chưa bao quát hết |
| Lớp 6 nhân/chia phân số, tìm toàn thể từ phần trăm | 6.1.3 tùy chọn, G06T07 và G06T08 |
| Lớp 6 hình phẳng khác, phân loại góc và dữ liệu nhiều kiểu | G06T09, G06T12, G06T13; không suy toàn bộ từ một ví dụ |

## Tiêu chí khi chuyển kịch bản sang game

1. Mỗi lớp có bộ chọn 3 chương và đủ 15 chặng. Giữ route `#adventure/5`, `#adventure/6` làm điểm vào; route chương dự kiến `#adventure/<grade>/<missionId>`, có xử lý mission không thuộc lớp. Mọi chặng mở học kỹ hơn quay về được đúng ngữ cảnh.
2. Giữ ID nhiệm vụ/chặng Pilot, không làm mất huy hiệu cũ. Hoàn thành Pilot cũ không tự suy đã hoàn thành các bước học thêm trong kịch bản mới; khi code cần phân biệt phiên bản nội dung của lượt chơi, giữ bản ghi cũ để tra cứu.
3. Lưu dưới `mam_adventure_pilot_v1`, tách hoàn toàn điểm học thuật và `state.attempts`. Không xóa dữ liệu hỏng âm thầm. Không thay cổng đang dùng 8092/8095 khi QA.
4. HUD dùng `<section class="adv-hud">`, không dùng `<header>`. Thuộc tính dùng `data-adv-action`/`data-adv-val`, không gạch nối trước chữ số.
5. Trạng thái thao tác phải hợp lệ: không đếm trùng vật, không nhận ID lạ, không hoàn thành bằng dữ liệu ngoài miền. Dùng số nguyên nhỏ nhất thích hợp cho tiền, mililít, centimet; phân số kiểm chính xác, không so số thực tùy tiện.
6. Unit test khóa đủ 3×5 chặng/lớp, hợp toàn bộ topic đúng 14 mã/lớp, topic tồn tại, toàn bộ bước bắt buộc mới được hoàn thành. Kiểm đúng/sai, thiếu dữ kiện, ranh giới thời gian, nhiều cách ghép hợp lệ, trạng thái 0 lượt thử, nhánh xác suất ngẫu nhiên và tương thích tiến độ cũ.
7. Chạy đủ 5 bộ test hiện có và Browser QA trên cổng tạm mới: desktop/mobile, đủ 30 chặng, sai rồi sửa, mở gợi ý, điều hướng chương, tải lại, dữ liệu cũ, tắt âm và bàn phím. Chỉ công bố đã lên web khi thực sự code và QA xong; dừng server tạm sau QA.
8. Không gắn “~6 phút” cho chương nhiều bước trước khi thử với người học. Không cộng bộ đếm hoàn thành trò chơi thành chứng nhận chương trình Toán hoặc kết quả tuyển sinh.

## Hồ sơ kiểm tra bản kịch bản

Các phép tính và ánh xạ chủ đề được kiểm bằng `content/validate_adventure_story.py`; kết quả lưu tại `content/adventure-story-audit.json`. Bản game được kiểm thêm qua `adventure-tests.mjs` (được nạp trong `all-grades-tests.mjs`) và `content/qa_adventure.py`. Kết quả trình duyệt nằm tại `content/adventure-qa/report.json`; ảnh chụp riêng từng bước ở cùng thư mục. Phạm vi và kết quả phát hành được ghi ở báo cáo liên kết đầu tài liệu.
