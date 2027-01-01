"""Check the actual trial inputs and arithmetic. Read explanations separately."""
import json
import re
from pathlib import Path

trials = json.loads(Path(__file__).with_name('take-cards.json').read_text('utf8'))
records = {r['key']: r['responses'] for r in trials}
assert len(trials) == len(records) == 26
for key, pair in records.items():
    assert [r['name'] for r in pair] == ['Mai', 'Nam']
    assert len({r['seed'] for r in pair}) == len({r['prompt'] for r in pair}) == 2
    assert all(r['ke'].strip() and isinstance(r['vuong'], str) for r in pair)
    text = pair[0]['text']
    assert pair[1]['text'] == text
    if key.startswith('either'):
        target, red, blue, draw = map(int, re.findall(r'\d+', text))
        assert red + draw == blue + draw == target and draw == 1
        for r in pair:
            assert all(colour in r['ke'] for colour in ('đỏ', 'xanh'))
            assert f'{red} + 1 = {target}' in r['ke']
    if not text.startswith('Trong tay em có các thẻ'):
        continue
    first, rest = text.split('.', 1)
    cards = list(map(int, re.findall(r'\d+', first)))
    assert len(cards) == len(set(cards))
    if key.startswith('count'):
        for r in pair:
            assert f'{len(cards)} thẻ' in r['ke']
    elif 'Trên bàn đã hết thẻ' in rest:
        target = int(re.search(r'\d+', rest)[0])
        assert sum(sorted(cards)[-2:]) < target
    else:
        new, repeated, target = map(int, re.findall(r'\d+', rest))
        assert new == repeated and new not in cards and target - new in cards
        assert all(a+b != target for i,a in enumerate(cards) for b in cards[:i])
        for r in pair:
            additions = re.findall(r'(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)', r['ke'])
            assert any({int(a), int(b)} == {new, target-new} and int(c) == target
                       for a, b, c in additions), (key, r['name'])
print('Checked 26 pairs of trial records. Correct sums alone do not establish understanding.')
