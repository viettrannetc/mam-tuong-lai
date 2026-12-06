"""Validate generated English 1-12 bundle for structural, listening-privacy, and asset integrity."""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
raw = (DIST / 'english-data.js').read_text(encoding='utf-8')
data = json.loads(raw.split('export const englishCourse=', 1)[1].rstrip(';\n '))

assert len(data['grades']) == 12, f"Expected 12 grades, got {len(data['grades'])}"
assert len(data['modules']) == 72, f"Expected 72 topics, got {len(data['modules'])}"
assert len(data['questions']) == 432, f"Expected 432 questions, got {len(data['questions'])}"

listening_count = 0
typed_count = 0
for qid, q in data['questions'].items():
    assert q['subject'] == 'english', qid
    assert q['solution'].strip(), f'Missing solution: {qid}'
    assert q['answers'] and all(str(a).strip() for a in q['answers']), f'Missing answer: {qid}'
    if q['options']:
        primary = q['answers'][0].split('|')[0]
        assert primary in q['options'], f'Answer {primary!r} not in options for {qid}'
    else:
        typed_count += 1
    if q['listeningOnly']:
        listening_count += 1
        assert q['listen'].strip(), f'Missing audio script for listeningOnly {qid}'
        # Ensure spoken transcript is NOT leaked verbatim into prompt
        snippet = q['listen'].strip()[:35].lower()
        assert snippet not in q['prompt'].lower(), f'Transcript leaked into prompt for {qid}!'

for uid, u in data['units'].items():
    assert len(u['lessons']) == 3, uid
    assert len(u['practice']) == 4, uid
    assert len(u['reviewPool']) == 2, uid
    img_path = DIST / u['image'].lstrip('./')
    assert img_path.exists(), f'Missing SVG {img_path}'

for r in data['reviews']:
    for tier, ids in r['tests'].items():
        assert len(ids) >= 6, f'{r["id"]}.{tier}'
        for qid in ids:
            assert qid in data['questions'], f'Missing question {qid} in {r["id"]}'

print(f'VALIDATED OK: 12 grades, 72 topics, 432 questions ({listening_count} listening-only hidden-script, {typed_count} typed open-answer), 72 SVGs.')
