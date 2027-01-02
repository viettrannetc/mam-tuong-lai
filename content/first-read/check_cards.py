"""Verify the worked card rules and every diagram in the paired reading log."""
from itertools import combinations, product
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def has_pair(picked, target):
    return any(a + b == target for a, b in combinations(picked, 2))


def check(case):
    count, target = case['cards'], case['sum']
    numbers = set(range(1, count + 1))
    lines = case['question'].splitlines()
    rows = [[int(t) for t in re.findall(r'\[(\d+)\]', line)] for line in lines[1:-1]]
    assert sorted(v for row in rows for v in row) == sorted(numbers)
    for row in rows:
        assert len(row) in (1, 2)
        if len(row) == 1:
            assert target - row[0] not in numbers - set(row)
        else:
            assert sum(row) == target
    maximum = max(k for k in range(count + 1)
                  if any(not has_pair(subset, target) for subset in combinations(numbers, k)))
    assert maximum == len(rows)
    for choice in product(*rows):
        assert not has_pair(choice, target)
        for extra in numbers - set(choice):
            assert has_pair((*choice, extra), target)
    return maximum, maximum + 1 if maximum < count else None


def main():
    record = json.loads((HERE / 'cards.json').read_text('utf8'))
    query = """import {REASONING_RICH_ALL as lessons} from './dist/reasoning.js';
    console.log(JSON.stringify(lessons['LOG-6-3'].lessons[1].trap));"""
    rule = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', query], cwd=ROOT))
    fair = json.loads((HERE / 'fair-reading.json').read_text('utf8'))
    assert sha256(record['reading'].encode()).hexdigest() == '715b5b60d850faf2434e44aff30813f4e2fa8d84e9d499251a3586bcc514ab67'
    assert rule == fair['publishedCardRule']
    assert 'Hai thẻ khác nhau' in rule and 'đứng riêng một hàng' in rule
    for i, case in enumerate(record['cases']):
        maximum, guaranteed = check(case)
        for name in ('Mai', 'Nam'):
            held, rest = fair[name]['held'][i], fair[name]['rest'][i]
            assert sorted(held + rest) == list(range(1, case['cards'] + 1))
            assert len(held) == maximum and not has_pair(held, case['sum'])
            assert all(has_pair([*held, n], case['sum']) for n in rest)
            assert fair[name]['guaranteed'][i] == guaranteed
    assert [check(case) for case in record['cases']] == [
        (6, 7), (4, 5), (5, 6), (4, 5), (5, None), (5, 6)]
    print('Verified six card diagrams, all selections and thresholds. Read the responses separately.')


if __name__ == '__main__':
    main()
