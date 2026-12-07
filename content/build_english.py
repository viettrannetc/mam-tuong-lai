"""Build structured English 1-12 bundle (dist/english-data.js) and SVG illustrations."""
from pathlib import Path
import html, json
from english_catalog import ENGLISH_CATALOG
from deep_english_56 import apply_deep_english_56

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist'
ASSETS = OUT / 'assets' / 'english-grades'
ASSETS.mkdir(parents=True, exist_ok=True)

VISUAL_PALETTES = {
    'classroom': ('#edf4e3', '#477659', 'Vocab & Grammar · Read & Listen'),
    'numbers':   ('#fff0df', '#b56c2a', 'Count · Compare · Check'),
    'family':    ('#ede9fb', '#5b4b99', 'People · Context · Pronouns'),
    'animals':   ('#e3f2ec', '#2e6f5b', 'Nature · Actions · Compare'),
    'food':      ('#fff4e1', '#b25d27', 'Daily Life · Quantities'),
    'positions': ('#e8f1f8', '#34668c', 'In · On · Under · Next to'),
    'schedule':  ('#fff0df', '#7a4b1f', 'Timeline · Days · Hours'),
    'weather':   ('#e6f2fa', '#2e6487', 'Weather · Conditions'),
    'house':     ('#f3efe6', '#6e583b', 'Rooms · There is / There are'),
    'clock':     ('#fdf2e9', '#8a5022', 'Time · Prepositions (at / on)'),
    'grid':      ('#e6f3ea', '#2b6748', 'Map · Directions · Shortest Paths'),
    'boxes':     ('#fbeee6', '#8d482b', 'Clues · Boxes · Notices'),
    'logic':     ('#ece8fa', '#4d3f8a', 'Elimination · Conditions · Cases'),
    'science':   ('#e4f3ef', '#1f6b5a', 'Science · Academic Reading'),
}

def make_svg(uid, grade, cefr, title, visual):
    bg, stroke, subtitle = VISUAL_PALETTES.get(visual, ('#edf4e3', '#477659', 'English Study Visual'))
    t_esc = html.escape(title[:58])
    sub_esc = html.escape(f'Lớp {grade} · Chuẩn {cefr} · {subtitle}')
    icon = ''
    if visual in ('boxes', 'positions', 'classroom'):
        icon = (
            '<rect x="70" y="135" width="120" height="90" rx="12" fill="#e96b5c" stroke="#173e34" stroke-width="2.5"/>'
            '<rect x="230" y="135" width="120" height="90" rx="12" fill="#5a9bd4" stroke="#173e34" stroke-width="2.5"/>'
            '<rect x="390" y="135" width="120" height="90" rx="12" fill="#63a36f" stroke="#173e34" stroke-width="2.5"/>'
            '<text x="130" y="187" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#fff">Clue A</text>'
            '<text x="290" y="187" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#fff">Clue B</text>'
            '<text x="450" y="187" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#fff">Clue C</text>'
        )
    elif visual in ('grid', 'schedule', 'clock'):
        icon = (
            '<rect x="70" y="125" width="135" height="105" rx="12" fill="#ffffff" stroke="' + stroke + '" stroke-width="2.5"/>'
            '<rect x="225" y="125" width="135" height="105" rx="12" fill="#ffffff" stroke="' + stroke + '" stroke-width="2.5"/>'
            '<rect x="380" y="125" width="135" height="105" rx="12" fill="#ffffff" stroke="' + stroke + '" stroke-width="2.5"/>'
            '<text x="137" y="183" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#173e34">Step 1</text>'
            '<text x="292" y="183" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#173e34">Step 2</text>'
            '<text x="447" y="183" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#173e34">Step 3</text>'
        )
    else:
        icon = (
            '<circle cx="150" cy="180" r="52" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>'
            '<circle cx="300" cy="180" r="52" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>'
            '<circle cx="450" cy="180" r="52" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>'
            '<text x="150" y="186" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#173e34">Listen</text>'
            '<text x="300" y="186" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#173e34">Read</text>'
            '<text x="450" y="186" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#173e34">Check</text>'
        )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" role="img" aria-label="{t_esc}">'
        f'<rect width="600" height="280" rx="18" fill="{bg}"/>'
        f'<text x="36" y="48" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#173e34">{t_esc}</text>'
        f'<text x="36" y="80" font-family="Arial,sans-serif" font-size="15" fill="#4f6359">{sub_esc}</text>'
        f'{icon}'
        f'</svg>'
    )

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
            svg_file = ASSETS / f'{uid}.svg'
            svg_file.write_text(make_svg(uid, grade, row['cefr'], row['title'], row['visual']), encoding='utf-8')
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
                'image': img_rel,
                'imageAlt': f'Minh họa chủ đề {row["title"]}',
                'lessons': [
                    {
                        'title': 'Từ vựng & Ngữ cảnh',
                        'body': row['vocab'],
                        'example': row['example'],
                        'listen': row['listen_ex'],
                        'trap': row['trap']
                    },
                    {
                        'title': 'Ngữ pháp & Cách nhận diện',
                        'body': row['grammar'],
                        'example': row['example'],
                        'listen': row['listen_ex'],
                        'trap': row['trap']
                    },
                    {
                        'title': 'Lỗi dễ nhầm & Tự kiểm tra',
                        'body': f'Trước khi chốt đáp án: kiểm tra thì, dạng từ, số ít/số nhiều và phân biệt điều bài nói rõ với điều không nêu (not stated). {row["trap"]}',
                        'example': row['example'],
                        'listen': row['listen_ex'],
                        'trap': 'Không tự dịch từng từ rời rạc; luôn đọc cả câu hoặc nghe hết câu trước khi chọn.'
                    }
                ],
                'practice': practice_ids,
                'reviewPool': review_pool
            }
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
