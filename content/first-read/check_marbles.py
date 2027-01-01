"""Recompute the marble thresholds in the paired reading sample."""
from itertools import product
import json
from pathlib import Path
import re
import subprocess

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def threshold(stock, needed):
    if max(stock) < needed:
        return None
    counts = product(*(range(n + 1) for n in stock))
    return 1 + max(sum(row) for row in counts if max(row) < needed)


def main():
    sample = json.loads((HERE / 'LOG-6-3.json').read_text('utf8'))
    script = """import {REASONING_RICH_ALL as lessons} from './dist/reasoning.js';
    import {skillsByGrade} from './dist/reasoning-data.js';
    console.log(JSON.stringify([skillsByGrade[6][3].signal,lessons['LOG-6-3'].lessons[0].body]));"""
    opening, lesson = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', script], cwd=ROOT))
    records = {item['case']: item for item in sample['records']}
    assert opening == 'Hộp có 5 viên bi đỏ, 5 viên bi xanh và 5 viên bi vàng. Em nhắm mắt bốc từng viên và giữ lại. Em vừa bốc được 3 đỏ, 3 xanh và 3 vàng. Đã có màu nào đủ 4 viên chưa?'
    assert records['confirmation-4']['text'].split('.')[0] == opening.split('.')[0]
    assert lesson.endswith(sample['reading']), 'Reading changed. Repeat the transfer cases.'
    assert threshold([2, 3], 4) is None
    assert threshold([5, 5, 5], 4) == 10
    for i, expected in enumerate([9, 7, 13, 12, 10, 17, 11, 4]):
        item = records[f'final-transfer-{i}']
        *stock, needed = map(int, re.findall(r'\d+', item['question']))
        assert len(stock) >= 2 and threshold(stock, needed) == expected, item['case']
        for name in sample['profiles']:
            response = item[name]
            assert not response['unclear'], (i, name)
            numbers = set(map(int, re.findall(r'\d+', response['retell'])))
            # Presence is a consistency check only. The reasoning is reviewed separately.
            assert {expected - 1, expected} <= numbers, (i, name)
    print('Verified source text, 8 thresholds and 16 paired response fields.')


if __name__ == '__main__':
    main()
