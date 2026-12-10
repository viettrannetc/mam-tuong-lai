# Mầm — Grade 4 pilot

Local website, matching the ALP planner workflow. Double-click **Start Mam.bat** to open http://127.0.0.1:8092; **Stop Mam.bat** stops the background server. No login or Sites connection is required. Python is already available on this machine; no package installation is required. `npm test` runs the learning checks. Keep this folder together. Closing the browser does not stop the server.

## Scope

- Grade4 is the default experience, with four Math and four English mini-lessons.
- 40 original questions across practice, diagnostic and initial checkpoints, plus generated checkpoint variations. All are authored pilot material, not school/Cambridge exam papers or validated full-year curriculum.
- Math: fractions, same-denominator operations, rectangle perimeter/area, two-step word problems.
- English: directions, simple descriptions, short reading and sequence. Optional device English TTS is listening practice only; no speaking or independent listening assessment.
- Distinct assisted practice and unassisted checkpoint flows; cautious skill evidence, weak-skill recommendations, pause/resume, local notes, backup export and confirmed import.
- Robot grid: one/two-package modes, command queue, obstacles, wrong destination behavior, replay and alternate map. Game activity never awards Math/English competence.
- Legacy AI literacy pages are retained at `ai-journey.html`; prior storage key remains untouched.

## Data and claims

One local profile per browser, key `mam.grade4.learning.v1`. No server-side learner database or true child/parent permissions; shared-browser users can see local material. Corrupt data is not overwritten silently. Backup may contain learner notes; export is explicit. No direct model API or live AI tutoring; the UI states this. Current sharing audience is inherited from the existing private Site.

Reading lessons does not equal mastery. Two latest unseen checkpoint items correct without hints permit only “Tự làm được trong bài mẫu”; repeated prompt/options/passage signatures cannot award new-item evidence. This is a heuristic, not psychometric validation. Different item difficulty and transfer are not calibrated. Scores are not CEFR, school rankings or predicted admissions outcomes.

## Validation

Native tests cover question bank structure, cautious evidence, recommendation, invalid data rejection and delivery state invariants. Browser QA covered diagnostic completion, pause/reload/resume, wrong and right practice feedback, English8-item checkpoint and persisted skill view, local desktop/mobile layout, robot8-step win and parent view. No real-child usability or independent educator validation has occurred.

## Deep Math paper 0002 (2026-12-05)

Implemented at `dist/deep-0002.html`, linked from home, Math, assessments and the navigation. Eight original questions (four Advanced, four Challenge), five original diagrams with zoom and equivalent text, three sequential opt-in hints per question in practice, and opt-in answer/solution/difficulty explanations only after submission. The result never opens solutions automatically. Typed final answers are checked; written reasoning is not automatically graded and the paper's 40-point rubric is not claimed as an automatic score.

Exam mode: 90 minutes, no hints, persisted wall-clock deadline, saves and submits at expiry (or on returning after the page was closed). Practice: one question, 12 minutes for Advanced / 18 for Challenge; expiry locks answers, with an explicit submit or recorded five-minute extension. Durations and difficulty are provisional editorial choices, not child-tested norms. Time attributed to an opened question is not evidence of attention. Earlier short diagnostic/checkpoint pages retain their prior behavior.

State key `mam.grade4.deep0002.v1` is separate from existing learning/AI storage. Topic evidence distinguishes assisted work, repeated items and viewed solutions; it does not certify mastery. Dedicated confirmed import/export is on the 0002 progress page. Keep both backups if preserving both the introductory lessons and 0002.

Validation for this addition: 22 Node tests pass (13 prior + 9 new); module syntax and local HTTP response checked. New UI browser QA could not be completed in the resumed session: browser connector unavailable and native Chrome window inaccessible while minimized. Prior browser validation above applies to the earlier pilot only.

Publication of this addition is **pending**. The existing project ID returned `project_not_found` when renewing repository access, and the connected Sites account listed zero owned/editable Sites. Do not create a replacement Site or change audience. Source remains local until the original Site is accessible again.

Owner update: 90-minute exam duration accepted. Written reasoning is optional, collapsed by default, and does not affect final-answer checks. Answer-only submission has a regression test.


## Current delivery: ordinary local web (2026-12-05)

Owner explicitly replaced the Sites delivery request with local web like the existing ALP planner. `server.py` serves only dist on loopback8092, `launch.py` opens/reuses it or stops it, and the two batch launchers provide the same start/stop workflow. Existing browser origin8092 and learner storage keys retained. Sites identity and old publication are historical only; the application does not use them. Earlier pending-Sites notes above are superseded for the current delivery, not a claim that the old hosted Site was changed or deleted.

Completed UI checks in the native app browser: original active exam survives reload with clock continuing; updated reasoning area collapsed; isolated practice starts12:00; area diagram readable;60and3/8 save; one hint opens without the others; result-only submission succeeds, answers remain closed; progress records assisted answer correctly; fresh exam starts90:00 without hint controls;24and48 survive reload with89:48 remaining. Large-text/compact breakpoint inspected with browser zoom, then original zoom restored. No real phone/device test. Expiry/auto-submission/extension behavior validated with deterministic clock tests, not a90-minute manual wait. QA ran on separate localhost8093 to preserve the user's active8092 attempt; QA server stopped afterwards. Ordinary server checked200 without cookies/login on home, exam, modules and diagrams; source files excluded; duplicate start reuses server. Main local application left running for owner review.


## Annual Math view (2026-12-05)
Default home is now `#year`:22modules/35weeks,5cumulative review checkpoints with click-through scope and readiness labels. `#year-progress` separates viewed lessons and task evidence; each module opens detail. Only M06b total/difference is fully authored here:16practice questions/4tiers,6independent questions/20min,3recall questions/8min, diagrams, progressive hints and explicit answer reveal after submission. Remaining modules and mixed review papers are marked planned. Practice untimed. Independent timers persist and submit at expiry on the active assessment or when reopened. State key `mam.grade4.year.v1` is separate; JSON export available from progress, no import or multi-device sync in this addition. Legacy mini-lessons,0002and their state retained.

27Node tests and18isolated Playwright browser checks passed; desktop and narrow390px screenshots inspected. Reading and repeated familiar tests do not certify mastery. No real-child calibration. Current local URL remains http://127.0.0.1:8092/.


## Current course and navigation (2026-12-05, supersedes sample-only notes)
Sidebar is exactly **Lớp4→Toán/Anh**. Toán opens annual schedule; progress and solving methods are inside the subject.66smalllessons/22modules,264practicequestions/4tiers,3rotating6-itemchecks and3rotating3-itemrecalls pertopic,5interleavedreviews including2topicadaptive review.972questionrecords include deterministic variants, not972distinctvalidatedforms. English remains4introductorylessons.

Build authored course: `python content/build_course.py`. Mathematical enumeration checks: `python content/validate_math.py`. `npm test`:33tests.146browser checks recorded in content/ui-validation.json. Detailed acceptance/limits: content/RELEASE-REVIEW.md. Course state mam.grade4.course.v2 is separate, old states/URLs preserved. New course tracks viewedlessons, assistance, repeats and recall after7days; not a mastery certificate. Localhost8092/no login unchanged.


## Subject hierarchy update (owner request)
Eachsubject now uses **Lộtrình/Test** tabs. Expandtimeline topic→Lýthuyết/Thựchành; expandnumberedtest→Cơbản/Nângcao/Thửthách. Math22topics/5tests,English4introtopics/1test. Practice stillfourtiers. Test routes share contexts between tabs/timeline. NewEnglish18questions usecourse-state/timer, oldpracticeusesexistingstate. Progress/contextualmethodlinks retained. Latestchecks:34Node,215selectedmath,41browserstructurechecks. CurrentMathbank1242records,notdistinctvalidatedforms.


## Current Math1–12 and transitions (2026-12-05)
Grade selector1–12, same two subjectlinks and Lộtrình/Testtabs. Math173topics/519smalllessons including retainedgrade4; first-authored coverage, not audited textbook equivalence. Newgrade content in content/grades_catalog.py, grade_families.py, grade_visuals.py; build with `python content/build_all_grades.py`, validate with `python content/validate_all_grades.py`. Rendering/data/state support grade-scoped progress without migrating or replacing old grade4 records. English remains grade4introonly.

Transition stages at5→6,9→10,12→university include originalMathpractice packs; grade12has22item/34field90minuteTHPTformatrehearsal and a separate12itemquantitativepack. Schoolsource portals distinguished from authoredMath; no officialscoreconversion, proofgrading or admissionsprediction. See content/MATH-1-12-REVIEW.md for sources/limits/acceptance.39Nodechecks,1240mathchecks,431isolated-browserchecks;151SVGtextboundschecked. MainlocalURL8092unchanged,noSites/login.


## Cập nhật 2026-12-06 · Kiểm thử mù 6 lớp và sửa đồng bộ
- Đã thực hiện kiểm thử mù (blind testing) bằng trình duyệt trên các cổng QA cô lập cho 6 lớp trọng điểm (`1, 4, 5, 6, 9, 12`) theo ma trận `Device (Mobile 390×844 / Tablet 768×1024 / Laptop 1366×768) × Học lực × Tính cách`.
- Đã sửa đồng bộ: đồng hồ đếm giờ dạng pill cố định không che đề trên mobile, breakpoint tablet `<= 820px` (bỏ sticky sidebar), sửa lỗi console `learning-app.js:30`, bỏ ô text thừa dưới câu trắc nghiệm, thêm nút bấm `<, >, =` (Lớp 1) và `Đúng`/`Sai` 4 ý (Lớp 12), chấp nhận đơn vị đo quen thuộc khi chấm đáp số (`6 cm`, `5,4 nghìn đồng`), tách phương pháp `VN-MATH-EXAMS` khỏi Tiếng Anh, phân loại `method` tự động trong `math-exam-gen.js`, lọc đúng lớp cho `english-exam-gen.js` và `VN6-*`, chấp nhận `have|need` ở `CAM-6`, sửa `clean()` không tách biến đại số (`2x`), chuẩn hóa ký hiệu tập hợp `{...}`, sửa tia số `0..10` cho `G01T02.svg`, hình `M01.svg` Lớp 4 và lỗi toán học ở `G12T01`.
- Chạy lại toàn bộ `build_course.py`, `build_all_grades.py`, `review_evidence.py` và bộ kiểm tra Node: **44/44 test đạt**.

## Cập nhật 2026-12-07 → 2026-12-09 · Hoàn thiện 12 lớp, Kho đề bên thứ 3 & Phiêu lưu Pilot Lớp 5–6
- **Chuẩn flagship trọn bộ 12 lớp (1→12):** 245/245 chủ đề (173 Toán + 72 Tiếng Anh) đều có `pilotLayout` Overview (`overviews-g14.js`, `overviews-g79.js`, `overviews-g1012.js`), 10 câu hỏi đời sống/chủ đề, 10 đề Quick-Check/chủ đề (2.450 đề trong `topic-quick-checks.js`), Kho 500 đề Toán & Tiếng Anh cho cả 12 lớp (`math-exam-gen.js`, `english-exam-gen.js`) và 38/38 kỹ năng Tư duy suy luận có SVG riêng (`reasoning-rich-all.js`).
- **Kho đề chính thức bên thứ 3 (858 câu thật kiểm toán Python 100%, khóa chuẩn bằng unit test):**
  - Đại học 2005–2025 (`school-exams-uni.js`, `-ka.js`, `-kb.js`, `-thpt.js`): **31/31 năm** (10 Khối A · 89 câu, 10 Khối B đủ 2007 & 2009 · 80 câu, 11 THPT · 138 câu gồm trọn 22 câu 3 phần mới năm 2025) = **307 câu**.
  - Tuyển sinh 9→10 (`school-exams-9to10.js`): **11 đề · 91 câu** (7–10 câu/đề, 51 câu gắn nhãn 🌱 Lớp 6 giải thử được).
  - Lớp 6 Giữa kỳ & Học kỳ (`school-exams-g6-term.js`): **7 đề · 63 câu** (7–16 câu/đề).
  - Tuyển sinh 5→6 (`school-exams-5to6.js`, `school-exams-5to6-more.js`): **48 đề · 367 câu** (100% đề ≥ 6 câu).
  - Đấu trường Đường lên đỉnh Olympia (`olympia-arena.js`): **3 gói · 30 câu thật** + Bản đồ 4 hạng mục cải tiến chương trình.
- **Chế độ Phiêu lưu tương tác Pilot Lớp 5 & Lớp 6 (`dist/adventure-engine.js`, `dist/adventure.css`):**
  - 2 nhiệm vụ tương tác trực tiếp trên hình động SVG (`#adventure/5` & `#adventure/6`), 5 chặng/lớp + bản đồ di chuyển + Cây Mầm lớn dần nở hoa + âm thanh Web Audio offline + lưu tách biệt tại `mam_adventure_pilot_v1`.
  - Hiện mới phủ 5/14 topic Lớp 5 và 5/14 topic Lớp 6. Xem bản đồ khoảng trống và spec viết kịch bản tiếp cho ChatGPT/Codex tại `CODEX-HANDOVER-ADVENTURE.md` và quy tắc phát triển tại `AGENTS.md`.
- **Kiểm thử hiện tại:** **56/56 unit tests PASS** (`node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs`) + Browser QA độc lập PASS 100%.

## Cập nhật 2026-12-09 · Review và bổ sung kịch bản phiêu lưu lớp 5–6

- Bản [Kịch bản phiêu lưu Toán lớp 5 và lớp 6](ADVENTURE-STORY-G5-G6.md) gồm 3 chương × 5 chặng/lớp: biên tập 10 chặng cũ, bổ sung 20 chặng mới, ánh xạ đủ 14/14 chủ đề mỗi lớp trong danh mục hiện hành. Mỗi chặng có lời thoại, thao tác trên hình, phản hồi đúng/sai, gợi ý và lời giải đối chiếu.
- Đã chỉnh ở cấp kịch bản các điểm chưa hợp lý: trả tiền mới mở cổng nhà, dùng diện tích để kết luận vừa hình, tốc độ không gắn đáp án, thiếu phân số âm/nguyên tố/ƯCLN; thêm mạch truyện nối cả ba chương và giới hạn phát biểu về xác suất.
- Trạng thái: **kịch bản chờ chủ dự án duyệt trước khi code**, game vẫn là Pilot 5 chặng/lớp. Phủ mã chủ đề chưa có nghĩa đủ mọi dạng bài hay thành thạo chương trình.
- Kiểm tra riêng kịch bản: `python content/validate_adventure_story.py` — **47 kiểm tra số học/cấu trúc đạt**, báo cáo `content/adventure-story-audit.json`. Mã chạy, giao diện và dữ liệu người học không đổi trong lần biên tập này.

## Cập nhật 2026-12-09 · Đã triển khai đủ phiêu lưu lớp 5–6

Chủ dự án đã duyệt đưa kịch bản vào web và cho phép thêm tình huống/nhân vật nối truyện. Bản cục bộ hiện có **6 chương, 30 chặng, 64 bước tương tác bắt buộc**, đủ 14/14 chủ đề Toán mỗi lớp. Đây là độ phủ chủ đề của ứng dụng, không phải chứng nhận học sinh thành thạo hoặc đã luyện hết mọi dạng bài.

- Lớp 5: Chiều trước ngày hội → Hội chợ và bếp bánh → Xưởng vườn Mầm; có robot xe kéo Nếp.
- Lớp 6: Bản đồ trong thư viện → Trạm quan sát dưới mặt nước → Xưởng thành phố đối xứng; có robot khảo sát Rêu.
- Mỗi chương có mở truyện, mỗi chặng có kết quả dẫn tới nhiệm vụ tiếp theo; lời thoại ngắn, thao tác trên hình, gợi ý tăng dần và lời giải mở chủ động sau khi thử nộp. Đã sửa hình thang/tam giác, khai triển hộp, ghép quạt tròn, cấu hình kề bù, lưới đối xứng và chú giải biểu đồ.
- Route `#adventure/5` và `#adventure/6` có bộ chọn ba chương; route trực tiếp `#adventure/<grade>/<missionId>`. Học lý thuyết rồi quay về đúng chặng; nháp được lưu qua tải lại.
- Giữ khóa `mam_adventure_pilot_v1`, huy hiệu Pilot cũ và các ID cũ. Bản ghi mới dùng phiên bản 2 theo chương, không tự cho qua nội dung mới từ huy hiệu cũ; không ghi vào điểm học thuật.
- **Kiểm tra toán:** 47 kiểm toán số học/cấu trúc đạt; **kiểm thử:** 60/60 đạt; **trình duyệt:** desktop và mobile mỗi bản đủ 30 chặng/64 bước, không lỗi console, trang hay tải tài nguyên. Có thử sai→sửa, bàn phím, lưu nháp/tải lại, quay từ bài học và giữ dữ liệu cũ/hỏng.
- Xem [báo cáo triển khai](content/ADVENTURE-RELEASE-REVIEW.md), [kịch bản](ADVENTURE-STORY-G5-G6.md), [báo cáo browser QA](content/adventure-qa/report.json). Mã chính: `adventure-content.js`, `adventure-scenes.js`, `adventure-engine.js`; lời thoại sinh từ kịch bản bằng `python content/build_adventure_story.py`. Lần này chưa commit/push hoặc cập nhật GitHub Pages.

## Cập nhật 2026-12-10 · Phiêu lưu Toán đủ lớp 1–12

Theo yêu cầu chủ dự án, đã mở rộng Phiêu lưu thành **12 hành trình, 39 chương, 175 chặng, 209 bước**, có nhiệm vụ cho đúng **173/173 chủ đề Toán** hiện hành. Giữ tiến độ và các chương lớp 5–6, thêm 145 chặng cho 10 lớp còn lại. Lớp 4 có 5 chương để đủ 22 chủ đề, lớp 11 có 4 chương để đủ 16 chủ đề; không ép thiếu vào 15 chặng/lớp.

Có bộ chọn đủ 12 lớp trong game và điểm vào từ lộ trình từng lớp: `#adventure/1` … `#adventure/12`. Nguồn mới ở `content/build_adventure_worlds.py`, hình ở `dist/adventure-world-scenes.js`; mô hình phù hợp độ tuổi, từ nhặt hạt/bó chục/đồng hồ đến đồ thị, Oxyz và tích phân. Mỗi chương có bối cảnh và các tình huống nối nhiệm vụ.

**Kiểm tra:** 279 kiểm toán số học/đại số đạt; 60/60 unit tests; desktop và mobile mỗi bản đi đủ 175 chặng/209 bước, không lỗi console/trang/tải tài nguyên. Sau sửa hình, 23 chặng liên quan được thử lại cả hai kích thước. Phủ mã chủ đề không đồng nghĩa luyện hết mọi dạng bài hoặc chứng nhận thành thạo; Phiêu lưu Tiếng Anh chưa thuộc phạm vi này.

Chủ dự án đã yêu cầu xuất bản lên GitHub Pages hiện có. Xem [báo cáo triển khai và trạng thái public](content/ADVENTURE-1-12-RELEASE.md). Workflow Pages đã có kiểm thử chặn lỗi trước khi xuất bản; `adventure-release.json` dùng đối chiếu đúng phiên bản public.

**Đã lên GitHub Pages ngày 10/12/2026:** [Mở Phiêu lưu lớp 1–12](https://viettrannetc.github.io/mam-tuong-lai/#adventure/1). Workflow triển khai thành công, 7/7 hash tài nguyên public khớp bản đã kiểm; đi thử trực tiếp 12 chặng đại diện đủ 12 lớp trên desktop/mobile (14 bước mỗi bản), không lỗi trang/console/tải tài nguyên. Chi tiết và báo cáo public ở tài liệu phát hành liên kết phía trên.
