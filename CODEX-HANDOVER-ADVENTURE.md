# Handover & Spec viết kịch bản Phiêu lưu tương tác cho App Mầm (ChatGPT / Codex)

> **Tiếp nối 10/12/2026:** Chủ dự án đã yêu cầu làm đủ Phiêu lưu Toán 1–12 và xuất bản GitHub Pages. Đã mở rộng thành 39 chương, 175 chặng/209 bước, phủ đúng 173 chủ đề thật; giữ các chương và tiến độ lớp 5–6. Xem [báo cáo mới nhất](content/ADVENTURE-1-12-RELEASE.md) và phần cuối README. Các mô tả chỉ có Pilot hoặc chỉ lớp 5–6 bên dưới là lịch sử. Không ghi tiến độ trò chơi vào điểm học thuật. **Pages đã triển khai và kiểm tra public thành công ngày 10/12/2026**: 7 hash khớp, 12 chặng đại diện/14 bước mỗi bản desktop và mobile đều đạt. Bản phát hành `mam-adventure-1-12-2026-12-10`.

> **Đã triển khai ngày 09/12/2026 theo duyệt của chủ dự án:** Web cục bộ có đủ 3 chương × 5 chặng/lớp, tổng 30 chặng và 64 bước bắt buộc, đủ 14/14 mã chủ đề mỗi lớp. Đã biên tập Pilot, thêm Nếp/Rêu cùng các tình huống nối truyện, sửa hình và điều kiện chấm. Xem [kịch bản cập nhật](ADVENTURE-STORY-G5-G6.md) và [báo cáo triển khai, kiểm toán, chạy thử](content/ADVENTURE-RELEASE-REVIEW.md). Kiểm tra: 47 kiểm toán số học/cấu trúc; 60/60 unit tests; desktop và mobile mỗi bản 30/30 chặng, 64/64 bước, không lỗi console/trang/tải tài nguyên. Tiến độ cũ giữ nguyên; chưa push hoặc xuất bản public. Các phần mô tả Pilot và prompt trước khi duyệt dưới đây là bối cảnh lịch sử, được cập nhật bởi bản triển khai này.

Tài liệu này giúp **ChatGPT / Codex** nắm ngay toàn bộ hiện trạng App Mầm tính đến ngày **2026-12-09** và có thể bắt tay ngay vào việc **viết kịch bản + mở rộng Chế độ Phiêu lưu tương tác** phủ đủ 100% chương trình (trước mắt là trọn bộ 14 topic Lớp 5 và 14 topic Lớp 6, sau đó mở rộng sang các khối lớp khác).

---

## 1. Hiện trạng App Mầm (tính đến 2026-12-09)

- **Repo & Deploy:** `sites/mam-tuong-lai` → đẩy lên `https://github.com/viettrannetc/mam-tuong-lai` (GitHub Pages: `https://viettrannetc.github.io/mam-tuong-lai/`).
- **Công nghệ:** Web tĩnh thuần (Vanilla ES Modules + CSS + SVG động + Web Audio API offline), **không cần build step / không cần npm install**.
- **Kiểm thử hiện tại:** **56/56 unit tests PASS** bằng lệnh:
  ```powershell
  node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs
  ```
- **Nội dung học thuật đã hoàn thiện 100% 12 lớp:**
  - **245/245 chủ đề** (173 Toán Lớp 1–12 + 72 Tiếng Anh Lớp 1–12) có đầy đủ `pilotLayout` Overview, 10 câu hỏi đời sống/chủ đề, hình minh họa SVG riêng, 10 đề Quick-Check/chủ đề (2.450 đề), Kho 500 đề Toán & Tiếng Anh cho cả 12 lớp, 38 kỹ năng Tư duy suy luận có SVG riêng.
  - **858 câu đề thi chính thức bên thứ 3** (đã khóa chuẩn trong `AGENTS.md` & `all-grades-tests.mjs`): Đại học Khối A/B/THPT 2005–2025 (31/31 năm · 307 câu, riêng 2025 đủ 22 câu 3 phần mới), Tuyển sinh 9→10 (11 đề · 91 câu), Lớp 6 Giữa kỳ/Học kỳ (7 đề · 63 câu), Tuyển sinh 5→6 (48 đề · 367 câu), Đấu trường Olympia (3 gói · 30 câu).
- **Chế độ Phiêu lưu tương tác (Pilot — mới dựng xong cho Lớp 5 & Lớp 6):**
  - Tệp chính: `dist/adventure-engine.js`, `dist/adventure.css`, gắn route `#adventure/5` & `#adventure/6` trong `dist/course-app.js` và link CSS trong `dist/index.html`.
  - **Độ phủ hiện tại (nói thẳng):** Mới là bản Pilot gồm **1 nhiệm vụ × 5 chặng/lớp**, tức mới phủ **5/14 topic (~35%)** Toán Lớp 5 và **5/14 topic (~35%)** Toán Lớp 6 — **CHƯA phủ hết toàn bộ nội dung bài học** mà Mầm muốn truyền đạt.

---

## 2. Bản đồ độ phủ & Khoảng trống cần viết kịch bản (Lớp 5 & Lớp 6)

### A. Toán Lớp 5 — 14 topic (`G05T01` → `G05T14`): Đã phủ 5/14, còn thiếu **9 topic**

| Mã topic | Nội dung cốt lõi | Trạng thái Phiêu lưu | Gợi ý cơ chế tương tác cho Codex |
|---|---|---|---|
| `G05T01` | Phân số, rút gọn, quy đồng, hỗn số | **✓ Đã có** (`g5-pizza`: chọn lát bánh `3/4 = 6/8`) | Có thể thêm chặng nâng cao về hỗn số / phép tính phân số |
| `G05T02` | Cấu tạo số thập phân & Đổi đơn vị sang số thập phân | **○ Chưa có** | Bảng kéo thẻ chữ số vào hàng (chục, đơn vị, phần mười, phần trăm) hoặc cân hành lý đổi `g → kg` |
| `G05T03` | So sánh & Làm tròn số thập phân | **○ Chưa có** | Sắp xếp thứ tự về đích vận động viên / kéo mũi tên trên tia số để làm tròn đúng mốc |
| `G05T04` | Cộng, trừ số thập phân | **✓ Đã có** (`g5-bridge`: ghép 2 thanh gỗ `1,15 + 1,25 = 2,40 m`) | Đã ổn |
| `G05T05` | Nhân, chia số thập phân & Tìm x đi ngược | **○ Chưa có** | Chia đều bình nước / nhân đơn giá giỏ hàng siêu thị / máy nhân–chia ngược |
| `G05T06` | Đơn vị diện tích (ha, km²) & Thể tích (m³, dm³, lít) | **○ Chưa có** | Rót nước từ bình lít sang bể `dm³` thấy mực nước dâng thật |
| `G05T07` | Tỉ số, Tổng–Tỉ, Hiệu–Tỉ, Rút về đơn vị | **○ Chưa có** | Bấm chia đoạn thẳng sơ đồ phần bằng nhau cho 2 nhóm An & Bình |
| `G05T08` | Tỉ số phần trăm, tăng/giảm giá, lãi suất | **✓ Đã có** (`g5-gate`: chọn tờ tiền trả hóa đơn giảm `20%`) | Đã ổn |
| `G05T09` | Diện tích tam giác & tỉ số diện tích | **○ Chưa có** | Kéo đỉnh / chọn đường cao đúng của tam giác tù trên lưới ô vuông |
| `G05T10` | Diện tích hình thang | **✓ Đã có** (`g5-garden`: chọn mảnh ván hình thang `15 m²`) | Đã ổn |
| `G05T11` | Chu vi & Diện tích hình tròn, hình bán nguyệt/vành khăn | **○ Chưa có** | Đo lăn bánh xe 1 vòng (`C = d × 3,14`) để xem bánh xe lăn tới đúng vạch đích |
| `G05T12` | Hình hộp chữ nhật, Hình lập phương (Sxq, Stp, Thể tích, bể nước) | **○ Chưa có** | **Tương tác 3D/Trải phẳng hộp (Net folding)** hoặc bấm xếp các khối lập phương `1 dm³` vào thùng! |
| `G05T13` | Chuyển động đều (`v, s, t`, gặp nhau, đuổi kịp) | **✓ Đã có** (`g5-bike`: kéo thanh tốc độ chạy mưa) | Có thể thêm chặng 2 bạn đi ngược chiều gặp nhau trên bản đồ |
| `G05T14` | Biểu đồ cột/quạt tròn & Xác suất lặp lại | **○ Chưa có** | Bấm quay vòng quay may mắn / đọc biểu đồ cột tìm món bán chạy nhất |

👉 **Đề xuất cấu trúc Lớp 5 đủ 100% (3 Chương × 5 chặng = 15 chặng):**
- **Chương 1 (Đã có):** *Chuyến về nhà trước cơn mưa cùng An* (`G05T01, T04, T10, T13, T08`)
- **Chương 2 (Cần viết):** *Hội chợ Trường Học & Bếp Bánh* (`G05T02, T03, T05, T07, T14`)
- **Chương 3 (Cần viết):** *Xưởng Kiến Trúc Nhí & Bể Cá 3D* (`G05T06, T09, T11, T12` + 1 chặng Tổng ôn nâng cao)

---

### B. Toán Lớp 6 — 14 topic (`G06T01` → `G06T14`): Đã phủ 5/14, còn thiếu **9 topic**

| Mã topic | Nội dung cốt lõi | Trạng thái Phiêu lưu | Gợi ý cơ chế tương tác cho Codex |
|---|---|---|---|
| `G06T01` | Tập hợp, phần tử, Biểu đồ Ven | **○ Chưa có** | Bấm phân loại thẻ đồ vật vào 2 vòng tròn Ven giao nhau (CLB Bóng đá ∩ CLB Cờ vua) |
| `G06T02` | Lũy thừa & Thứ tự phép tính có 3 loại ngoặc | **○ Chưa có** | Bấm kích hoạt "Máy nhân bản tế bào/năng lượng" (`2¹ → 2² → 2³ → ...`) để phá cổng năng lượng |
| `G06T03` | Dấu hiệu chia hết 2, 3, 5, 9 & Số nguyên tố | **✓ Đã có** (`g6-vault`: ổ khóa 3 số `495` chia hết 5 & 9) | Có thể thêm chặng sàng số nguyên tố Eratosthenes |
| `G06T04` | ƯCLN & BCNN trong bài toán thực tế | **✓ Đã có** (`g6-gears`: bánh răng `8` & `12` khớp tại `24`) | Đã ổn |
| `G06T05` | Tập số nguyên Z, số đối, khoảng cách trên trục số | **○ Chưa có** | Tàu ngầm đo độ sâu nhiệt độ (`-12°C` vs `-4°C`), tìm điểm đối xứng qua mốc 0 |
| `G06T06` | Cộng, trừ, nhân, chia số nguyên & chuyển vế | **✓ Đã có** (`g6-elevator`: thang máy `-3 → +4 → -5`) | Đã ổn |
| `G06T07` | Phân số có dấu âm & phép tính phân số | **✓ Đã có** (`g6-scale`: cân thăng bằng `3/4 + 1/2 = 5/4`) | Đã ổn |
| `G06T08` | Số thập phân âm, Tỉ số %, VAT, Lãi suất | **○ Chưa có** | Quản lý ngân sách chuyến thám hiểm (thuế VAT 10%, tăng–giảm liên tiếp) |
| `G06T09` | Chu vi, Diện tích hình phẳng & Hình chữ L lát gạch | **○ Chưa có** | Bấm cắt/ghép hình chữ L trên lưới ô vuông để tính diện tích lát gạch sân đền |
| `G06T10` | Trục đối xứng & Tâm đối xứng trên lưới ô vuông | **○ Chưa có** | Bấm bật các ô vuông trên lưới để hoàn thiện nửa hình đối xứng qua trục/tâm O! |
| `G06T11` | Điểm, tia, đoạn thẳng & Trung điểm trên trục số | **○ Chưa có** | Đặt trạm tiếp tế đúng vị trí **trung điểm M** giữa 2 trạm trên bản đồ tọa độ |
| `G06T12` | Góc, thước đo góc, hai góc kề bù | **✓ Đã có** (`g6-laser`: xoay pháo laser trúng góc kề bù `130°`) | Đã ổn |
| `G06T13` | Đọc biểu đồ tranh, cột, cột kép | **○ Chưa có** | So sánh biểu đồ cột kép tìm năm/nhóm tăng mạnh nhất để giải mã hồ sơ |
| `G06T14` | Xác suất thực nghiệm (tần số tương đối) | **○ Chưa có** | Bấm tung xúc xắc / rút bi nhiều lần xem tần số thực nghiệm hội tụ rồi dự đoán tỉ lệ |

👉 **Đề xuất cấu trúc Lớp 6 đủ 100% (3 Chương × 5 chặng = 15 chặng):**
- **Chương 1 (Đã có):** *Giải mã Thư viện Cổ cùng Bình & An* (`G06T06, T04, T07, T12, T03`)
- **Chương 2 (Cần viết):** *Trạm Tàu Ngầm & Phòng Thí Nghiệm Số Học* (`G06T01, T02, T05, T08, T14`)
- **Chương 3 (Cần viết):** *Kiến Trúc Sư Thành Phố Đối Xứng* (`G06T09, T10, T11, T13` + 1 chặng Đấu trí Nền Chuyên 10)

---

## 3. Hướng dẫn kỹ thuật & Schema cho Codex khi code mở rộng

### Cấu trúc file hiện có
- `dist/adventure-engine.js`: Toàn bộ dữ liệu nhiệm vụ (`ADVENTURE_MISSIONS`), khởi tạo trạng thái (`createInitialStageState`), hàm chấm thuần (`evaluateAdventureStage`), render cảnh SVG (`renderStageScene`), Cây Mầm (`renderMamPlantSvg`), bản đồ (`renderMapSvg`), xử lý hành động (`handleAdventureAction`), Web Audio (`playAdventureSfx`), lưu tiến độ riêng (`mam_adventure_pilot_v1`).
- `dist/adventure.css`: Toàn bộ style cho banner, HUD, bản đồ, sân khấu SVG, ổ khóa, cân, màn chiến thắng.
- `dist/course-app.js`: Route `#adventure/<grade>` (nên mở rộng hỗ trợ `#adventure/<grade>/<missionId>` khi mỗi lớp có 3 chương!).

### Quy tắc kỹ thuật BẮT BUỘC (tránh lỗi đã từng gặp)
1. **Không dùng thẻ `<header>` cho HUD bên trong trang**: `learning.css` có style toàn cục cho `<header>` → luôn dùng `<section class="adv-hud">` để không bị chồng lấp nút âm thanh / Cây Mầm.
2. **Không dùng gạch nối trước chữ số trong `data-*`** (DOM `dataset` không camelCase `-5` hay `-910`). Dùng `data-adv-action` và `data-adv-val`.
3. **Mọi `lessonRef` phải trỏ tới topic thật** trong `dist/all-grades-data.js` (dạng `topic/G05T01/theory` .. `topic/G06T14/theory`) và được kiểm tra bằng unit test trong `all-grades-tests.mjs`.
4. **Giữ tách biệt hoàn toàn khỏi điểm học thuật (`course-core.js`)**: Game lưu ở `mam_adventure_pilot_v1`, không ghi vào `state.attempts`.
5. **Tránh bẫy "bông cải bọc đường"**: Mỗi chặng chỉ tối đa 1–2 câu thoại ngắn của An/Bình + **thao tác trực tiếp lên hình SVG có phản hồi nguyên nhân–kết quả** (sai thì hình cho thấy sai ở đâu: cân nghiêng, cầu hụt, tia sáng chệch, ô đối xứng lệch).
6. **Kiểm toán toán học + Unit test + Browser QA**: Mọi đáp án phải xác minh toán học 100%, viết test trong `all-grades-tests.mjs` và chạy đủ 5 bộ test:
   ```powershell
   node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs
   ```

---

## 4. Prompt mẫu để bạn dán thẳng cho ChatGPT / Codex

> *"Hãy đọc `sites/mam-tuong-lai/AGENTS.md`, `sites/mam-tuong-lai/CODEX-HANDOVER-ADVENTURE.md` và `sites/mam-tuong-lai/dist/adventure-engine.js`. Hiện Mầm mới có 1 Chương Pilot (5 chặng) cho Lớp 5 và 1 Chương Pilot (5 chặng) cho Lớp 6. Hãy giúp mình viết kịch bản chi tiết (cốt truyện An & Bình, lời thoại ngắn 1–2 câu/chặng, cơ chế thao tác trực tiếp trên hình SVG, phản hồi trực quan khi đúng/sai, gợi ý và toán học kiểm chứng 100%) cho **Chương 2 & Chương 3 của Lớp 5** (phủ đủ 9 topic còn thiếu `G05T02, T03, T05, T06, T07, T09, T11, T12, T14`) và **Chương 2 & Chương 3 của Lớp 6** (phủ đủ 9 topic còn thiếu `G06T01, T02, T05, T08, T09, T10, T11, T13, T14`). Trình bày kịch bản trước để mình duyệt rồi mới code vào `adventure-engine.js`."*
