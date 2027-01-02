"""Recompute the marble thresholds in the paired reading sample."""
from itertools import product
from hashlib import sha256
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
    import {reasoningStories} from './dist/story-reasoning.js';
    import {skillsByGrade} from './dist/reasoning-data.js';
    const {scene,goal,question}=reasoningStories['LOG-6-3'];
    console.log(JSON.stringify([[scene,goal,question],skillsByGrade[6][3].signal,lessons['LOG-6-3'].lessons[0].body]));"""
    fair = json.loads((HERE / 'fair-reading.json').read_text('utf8'))
    story, opening, lesson = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', script], cwd=ROOT))
    records = {item['case']: item for item in sample['records']}
    # The archived retellings used earlier wording. Keep both baselines explicit.
    assert sha256(sample['reading'].encode()).hexdigest() == 'de2180ed824c0472750b6c6e33aa475a44248c717262d73c80afa2db4f80e419'
    assert records['confirmation-4']['text'].split('.')[0] == opening.split('.')[0]
    assert story == fair['question'] and lesson == fair['publishedLesson']
    assert all(fair[name]['tickets'] == threshold([5, 5, 5], 4) for name in sample['profiles'])
    assert threshold([2, 3], 4) is None
    assert threshold([5, 5, 5], 4) == 10
    for i, expected in enumerate([9, 7, 13, 12, 10, 17, 11, 4]):
        item = records[f'final-transfer-{i}']
        *stock, needed = map(int, re.findall(r'\d+', item['question']))
        assert len(stock) >= 2 and threshold(stock, needed) == expected, item['case']
        for name in sample['profiles']:
            draw = fair[name]['draws'][i]
            assert len(draw) == len(stock) and max(draw) < needed
            assert all(0 <= n <= limit for n, limit in zip(draw, stock))
            assert sum(draw) + 1 == fair[name]['thresholds'][i] == expected
            response = item[name]
            assert not response['unclear'], (i, name)
            numbers = set(map(int, re.findall(r'\d+', response['retell'])))
            # Presence is a consistency check only. The reasoning is reviewed separately.
            assert {expected - 1, expected} <= numbers, (i, name)
    print('Verified the fair prompt, 8 thresholds and both readers on each variant.')


if __name__ == '__main__':
    main()
