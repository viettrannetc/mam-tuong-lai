# Hướng dẫn đóng góp (Contributing)

Cảm ơn bạn đã quan tâm đóng góp cho **Mầm** — web tĩnh tự học Toán 1–12, Tiếng Anh, Suy luận và Kho đề luyện tập.

## 1. Yêu cầu môi trường
- **Python 3.10+** (dùng thư viện chuẩn, không cần `pip install`)
- **Node.js 20+** (dùng `node:test` có sẵn, không cần `npm install`)

## 2. Chạy web cục bộ
```powershell
cd sites/mam-tuong-lai   # hoặc thư mục gốc repo nếu clone trực tiếp
python launch.py
```
Mở trình duyệt tại `http://127.0.0.1:8092/`. Dừng server bằng `python launch.py --stop`.

## 3. Quy tắc sửa mã nguồn & nội dung
- **Giao diện & logic chạy trên trình duyệt:** Sửa trực tiếp trong `dist/` (`course-app.js`, `course-core.js`, `learning-app.js`, `year.css`, `math-exam-gen.js`, `english-exam-gen.js`, `intl-exams.js`, `reasoning.js`, `reasoning-data.js`).
- **Nội dung Toán 1–12 sinh tự động:** Sửa trong `content/` (`grades_catalog.py`, `grade_families.py`, `grade_visuals.py`, `deep_math_*.py`, `build_course.py`, `course_visuals.py`, `build_all_grades.py`), **không** sửa tay vào `dist/course-data.js` hoặc `dist/all-grades-data.js` vì sẽ bị ghi đè khi build lại.

Sau khi sửa `content/`, tái sinh bundle theo đúng thứ tự:
```powershell
python content/build_course.py
python content/build_all_grades.py
```
*(Lưu ý: `content/review_evidence.py` dùng tệp crosswalk nội bộ ngoài repo này nếu bạn chạy đối chiếu bảng kiểm riêng.)*

## 4. Kiểm tra trước khi tạo Pull Request
Chạy toàn bộ 46 unit tests:
```powershell
node --test learning-tests.mjs deep-tests.mjs year-tests.mjs course-tests.mjs all-grades-tests.mjs
```
Đảm bảo tất cả các test đều đạt (**46/46 pass**) và không đưa dữ liệu cá nhân hay tệp sao lưu người học vào commit.
