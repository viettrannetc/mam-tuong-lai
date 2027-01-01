"""Build structured English 1-12 bundle (dist/english-data.js) and SVG illustrations."""
from pathlib import Path
import json
from reading_figures import write_readings
from english_catalog import ENGLISH_CATALOG
from english_lesson_steps import short_lessons
from english_methods import english_method
from deep_english_56 import apply_deep_english_56

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist'
ASSETS = OUT / 'assets' / 'english-grades'
ASSETS.mkdir(parents=True, exist_ok=True)

TIERS = [('C', 'Cơ bản'), ('V', 'Vận dụng'), ('N', 'Nâng cao'), ('T', 'Thử thách')]


def build():
    modules = []
    units = {}
    questions = {}
    reviews = []
    grades = {}

    by_grade = {}
    for row in ENGLISH_CATALOG:
        by_grade.setdefault(row['grade'], []).append(row)

    for grade in sorted(by_grade):
        rows = by_grade[grade]
        g_units = []
        g_reviews = []
        week_starts = [1, 6, 11, 17, 23, 29]
        for idx, row in enumerate(rows):
            uid = f'EN{grade:02d}T{idx+1:02d}'
            g_units.append(uid)
            w_start = week_starts[idx] if idx < len(week_starts) else 1 + idx * 5
            w_end = w_start + 4
            img_rel = f'./assets/english-grades/{uid}.svg'

            practice_ids = []
            review_pool = []
            for q_idx, item in enumerate(row['items']):
                if q_idx < 4:
                    t_code, t_label = TIERS[q_idx]
                    qid = f'{uid}-{t_code}1'
                    practice_ids.append(qid)
                    is_transfer = False
                else:
                    t_code = 'N' if q_idx == 4 else 'T'
                    t_label = 'Bài ôn'
                    qid = f'{uid}-R{q_idx-3}'
                    review_pool.append(qid)
                    is_transfer = True

                label_text = (
                    'Chọn đáp án đúng' if item['options']
                    else 'Nhập đáp án tiếng Anh (hoặc số theo yêu cầu đề)'
                )
                questions[qid] = {
                    'id': qid,
                    'grade': grade,
                    'unit': uid,
                    'subject': 'english',
                    'englishCourse': True,
                    'method': 'EN-METHOD',
                    'tier': t_code,
                    'level': t_label,
                    'kind': item['kind'],
                    'transfer': is_transfer,
                    'prompt': item['prompt'],
                    'viHint': item.get('viHint', ''),
                    'options': item['options'],
                    'labels': [label_text],
                    'answers': item['answers'],
                    'solution': item['solution'],
                    'why': f'Mục tiêu: {row["goal"]} (Chuẩn tham chiếu {row["cefr"]}).',
                    'listen': item.get('listen', ''),
                    'listeningOnly': bool(item.get('listeningOnly', False)),
                    'image': '' if item.get('listeningOnly') else img_rel,
                    'imageAlt': f'Minh họa chủ đề {row["title"]}',
                    'hints': [
                        row['grammar'],
                        f'Lưu ý lỗi dễ nhầm: {row["trap"]}',
                        'Đối chiếu lại từng điều kiện trong câu hỏi (không đoán khi bài không nêu).'
                    ]
                }

            units[uid] = {
                'id': uid,
                'grade': grade,
                'number': idx + 1,
                'cefr': row['cefr'],
                'title': row['title'],
                'goal': row['goal'],
                'opening': row['opening'],
                'image': img_rel,
                'imageAlt': f'Minh họa chủ đề {row["title"]}',
                'lessons': [] if grade in (5, 6) else short_lessons(grade, idx+1, row),
                'practice': practice_ids,
                'reviewPool': review_pool
            }
            if grade not in (5, 6):
                units[uid]['readingMethod'] = english_method(grade, idx+1)
            modules.append({
                'id': uid,
                'grade': grade,
                'number': idx + 1,
                'cefr': row['cefr'],
                'week': f'{w_start}–{w_end}',
                'end': w_end,
                'title': row['title'],
                'goal': row['goal']
            })

        # 2 milestone Tests per grade (after topics 1-3 and topics 4-6)
        for m_idx, (m_week, slice_units, m_title) in enumerate([
            (16, g_units[:3], f'Ôn chặng 1 · Lớp {grade} (Chủ đề 1–3)'),
            (35, g_units[3:], f'Ôn chặng 2 · Lớp {grade} (Chủ đề 4–6)')
        ]):
            rid = f'EN{grade:02d}R{m_idx+1}'
            g_reviews.append(rid)
            basic_ids = [f'{u}-C1' for u in slice_units] + [f'{u}-V1' for u in slice_units]
            adv_ids = [f'{u}-V1' for u in slice_units] + [f'{u}-R1' for u in slice_units]
            chg_ids = [f'{u}-N1' for u in slice_units] + [f'{u}-T1' for u in slice_units] + [f'{u}-R2' for u in slice_units]
            reviews.append({
                'id': rid,
                'grade': grade,
                'week': m_week,
                'title': m_title,
                'units': slice_units,
                'tests': {
                    'basic': basic_ids,
                    'advanced': adv_ids,
                    'challenge': chg_ids
                },
                'testMinutes': {'basic': 15, 'advanced': 20, 'challenge': 25}
            })

        grades[str(grade)] = {
            'cefr': rows[0]['cefr'],
            'units': g_units,
            'reviews': g_reviews
        }

    apply_deep_english_56(units, questions, ASSETS)
    write_readings(units, ASSETS)
    bundle = {
        'grades': grades,
        'modules': modules,
        'units': units,
        'questions': questions,
        'reviews': reviews
    }
    js_path = OUT / 'english-data.js'
    js_path.write_text('export const englishCourse=' + json.dumps(bundle, ensure_ascii=False) + ';\n', encoding='utf-8')
    print(f'Built {len(modules)} English topics, {len(questions)} questions, {len(reviews)} milestone tests -> {js_path}')

if __name__ == '__main__':
    build()
