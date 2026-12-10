"""Keep the approved story text as the source for in-game dialogue and hints."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
text = (root / 'ADVENTURE-STORY-G5-G6.md').read_text(encoding='utf-8')
stages = {}
for match in re.finditer(r'^#### ([56])\.([123])\.([1-5]) (.+?) — (.+?) — `([^`]+)`\n(.*?)(?=^#### |^\*\*Kết|^### |\Z)', text, re.M | re.S):
    grade, chapter, number, title, topics, sid, body = match.groups()
    speech = re.search(r'\*\*Thoại:\*\* (.+?): “(.+?)”', body)
    hints = re.search(r'\*\*G1/G2:\*\* “(.+?)” / “(.+?)”', body)
    solution = re.search(r'\*\*Đối chiếu:\*\* (.+)', body)
    stages[sid] = dict(id=sid, grade=int(grade), chapter=int(chapter), number=int(number),
        title=title, topics=topics.split(', '), speaker=speech[1], dialogue=speech[2],
        hints=[hints[1], hints[2]], solution=solution[1])
assert len(stages) == 30
(root / 'dist/adventure-story.js').write_text(
    '// Generated from ADVENTURE-STORY-G5-G6.md by content/build_adventure_story.py\n'
    'export const ADVENTURE_STORY = ' + json.dumps(stages, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
print('Generated story text for 30 stages.')
