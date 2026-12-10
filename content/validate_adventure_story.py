"""Audit authored story arithmetic and topic references; does not test game UI."""
import json
import re
from datetime import datetime, timezone
from fractions import Fraction as F
from itertools import combinations
from math import gcd, lcm
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
story = (ROOT / 'ADVENTURE-STORY-G5-G6.md').read_text(encoding='utf-8')
bundle = (ROOT / 'dist/all-grades-data.js').read_text(encoding='utf-8')
bank = json.loads(bundle.split('=', 1)[1].strip().removesuffix(';'))
checks = []


def check(label, actual, expected):
    assert actual == expected, f'{label}: {actual!r} != {expected!r}'
    checks.append({'check': label, 'passed': True})


stages = re.findall(r'^#### ([56])\.([123])\.([1-5]) .+? — (G0[56]T\d{2}(?:, G0[56]T\d{2})*) — `([^`]+)`$', story, re.M)
check('30 stage headings', len(stages), 30)
check('unique stage IDs', len({s[4] for s in stages}), 30)
for grade in (5, 6):
    selected = [s for s in stages if int(s[0]) == grade]
    expected = set(bank['grades'][str(grade)]['units'])
    actual = {t for s in selected for t in s[3].split(', ')}
    check(f'grade {grade} exact topic coverage', actual, expected)
    check(f'grade {grade} all 14 topics exist', all(t in bank['units'] for t in actual), True)
    for chapter in (1, 2, 3):
        check(f'grade {grade} chapter {chapter} stages',
              sorted(int(s[2]) for s in selected if int(s[1]) == chapter), list(range(1, 6)))

# Grade 5 chapter 1: exact units, including alternate physical note IDs.
check('5.1.1 fraction and mixed number', (F(3, 4), 1 + F(2, 8)), (F(6, 8), F(5, 4)))
planks = [75, 115, 125, 90, 145]
check('5.1.2 all valid plank pairs (cm)', [p for p in combinations(planks, 2) if sum(p) == 240], [(115, 125)])
check('5.1.2 missing plank', 240 - 115, 125)
check('5.1.3 all deck areas', (5*4, F((4+6)*3, 2), F(6*4, 2)), (20, 15, 12))
check('5.1.4 exact travel minutes', [F(24, 10) / v * 60 for v in (6, 8, 12)], [24, 18, 12])
check('5.1.4 arrival times and strict boundary',
      ([16*60+45+m for m in (24, 18, 12)], [m < 17*60 for m in (17*60+9, 17*60+3, 16*60+57, 17*60)]),
      ([17*60+9, 17*60+3, 16*60+57], [False, False, True, False]))
notes = [50, 50, 20, 20, 10]
valid_notes = [ids for n in range(6) for ids in combinations(range(5), n) if sum(notes[i] for i in ids) == 120]
check('5.1.5 discount and all banknote combinations',
      (150000 * F(20, 100), 150000 * F(80, 100), valid_notes), (30000, 120000, [(0, 1, 2), (0, 1, 3)]))

check('5.2.1 place value and mass conversion',
      (F(2350, 1000), 2 + F(3, 10) + F(5, 100), F(5, 100)), (F(235, 100), F(235, 100), F(50, 1000)))
check('5.2.2 decimal order', sorted([F('2.5'), F('2.305'), F('2.35')]), [F('2.305'), F('2.35'), F('2.5')])
# Positive decimal half-up rounding, computed as integer thousandths.
check('5.2.2 hundredths rounding', (2305 + 5) // 10, 231)
check('5.2.3 volume division and inverse', (F('3.6') / F('0.3'), 12 * F('0.3')), (12, F('3.6')))
check('5.2.4 total ratio, difference ratio, unit rate',
      (40 // 5, (2*8, 3*8), 8 // (3-2), 40 // 5 * 3), (8, (16, 24), 8, 24))
check('5.2.5 vote percentages and sample frequency',
      ([F(n, 40)*100 for n in (20, 12, 8)], F(6, 10)*100), ([50, 30, 20], 60))

check('5.3.1 area and volume conversions',
      (F('0.025')*10000, F(12, 1000), F('0.02')*100, F(1000000, 10000)), (250, F('0.012'), 2, 100))
# Shoelace area verifies the obtuse triangle and its split from coordinates.
def polygon_area(points):
    return abs(sum(x*points[(i+1) % len(points)][1] - y*points[(i+1) % len(points)][0]
                   for i, (x, y) in enumerate(points))) / F(2)

check('5.3.2 obtuse triangle and equal bases',
      [polygon_area(p) for p in ([(0, 0), (6, 0), (-2, 4)], [(0, 0), (3, 0), (-2, 4)], [(3, 0), (6, 0), (-2, 4)])], [12, 6, 6])
pi = F('3.14')
check('5.3.3 circumference, circle, annulus, semicircle',
      (pi, 2*2*pi, 2*2*pi, (3**2-2**2)*pi, 2**2*pi/2, 2*pi+4),
      tuple(F(n) for n in ('3.14', '12.56', '12.56', '15.70', '6.28', '10.28')))
check('5.3.4 box faces, open box, volume and cube',
      (2*(4+3)*2, 2*(4+3)*2 + 2*4*3, 2*(4+3)*2+4*3, 4*3*2, 4*2**2, 6*2**2, 2**3),
      (28, 52, 40, 24, 16, 24, 8))
check('5.3.5 garden finale', (F(4*3, 2), 2*pi, 4*3*1, F(4*3*1, 4*3*2)), (6, F('6.28'), 12, F(1, 2)))

check('6.1.1 signed arithmetic', (-3+7, -3+7-9, 7-9, 3*(-2), F(-6, 3)), (4, -5, -2, -6, -2))
check('6.1.2 cycles and partition', (lcm(8, 12), 24//8, 24//12, gcd(8, 12), 8//4, 12//4), (24, 3, 2, 4, 2, 3))
check('6.1.3 positive weights and signed changes',
      (F(3, 4)+F(1, 2), -F(3, 4)+F(1, 2), -F(3, 4)*2, -F(3, 4)/F(1, 2)), (F(5, 4), -F(1, 4), -F(3, 2), -F(3, 2)))
check('6.1.4 supplementary angle', (180-50, 90 < 180-50 < 180), (130, True))
codes = [n for n in range(400, 500) if len(set(str(n))) == 3 and n % 5 == 0 and n % 9 == 0]
primes = [n for n in range(1, 21) if n > 1 and all(n % d for d in range(2, n))]
check('6.1.5 enumerate valid codes, primes and factorization',
      (codes, max(codes), primes, 3**2*5*11), ([405, 450, 495], 495, [2, 3, 5, 7, 11, 13, 17, 19], 495))

a, b = {'An', 'Bình', 'Chi'}, {'Bình', 'Dũng'}
check('6.2.1 Venn regions', (a & b, a-b, b-a, len(a | b), 'Hà' not in a | b), ({'Bình'}, {'An', 'Chi'}, {'Dũng'}, 4, True))
check('6.2.2 powers and nested expression', (2**3, 5-3, 2**3-(5-3), 3+(2**3-(5-3)), 2*(3+(2**3-(5-3)))), (8, 2, 6, 9, 18))
check('6.2.3 opposites and order', (-(-4), -12 < -4, abs(-12)), (4, True, 12))
discounted = 200000 * F(9, 10)
total = discounted * F(11, 10)
check('6.2.4 successive percentage bases and deficit', (discounted, discounted/10, total, 190000-total, total/200000), (180000, 18000, 198000, -8000, F(99, 100)))
check('6.2.5 empirical frequency with added observations', (F(6, 10), F(6+5, 10+10)), (F('0.6'), F('0.55')))

check('6.3.1 L shape area and boundary', (8*6-3*2, sum([8, 4, 3, 2, 5, 6])), (42, 28))
check('6.3.1 polygon agrees with grid dimensions', polygon_area([(0, 0), (8, 0), (8, 4), (5, 4), (5, 6), (0, 6)]), 42)
check('6.3.2 axis reflection', {(-x, y) for x, y in [(-2, 1), (-1, 2), (-2, -1)]}, {(2, 1), (1, 2), (2, -1)})
check('6.3.2 central reflection', {(-x, -y) for x, y in [(1, 1), (2, 1), (1, 2)]}, {(-1, -1), (-2, -1), (-1, -2)})
check('6.3.3 midpoint and distances', (10-2, F(2+10, 2), 6-2, 10-6), (8, 6, 4, 4))
d1, d2 = [12, 18, 9], [18, 21, 18]
check('6.3.4 double bars and pictogram', ([y-x for x, y in zip(d1, d2)], sum(d1), sum(d2), sum(d2)-sum(d1), [F(n, 3) for n in d2]), ([6, 3, 9], 39, 57, 18, [6, 7, 6]))
check('6.3.5 city finale', (6*4-2*1, F(2+8, 2), 5-2, 8-5, gcd(18, 24), 18//6, 24//6, 18+24, (18+24)//6), (22, 5, 3, 3, 6, 3, 4, 42, 7))

report = {
    'checked_at': datetime.now(timezone.utc).isoformat(),
    'scope': 'Story specification arithmetic and topic coverage only; runtime unchanged',
    'story': 'ADVENTURE-STORY-G5-G6.md',
    'stages': len(stages),
    'checks_passed': len(checks),
    'checks': checks,
}
(ROOT / 'content/adventure-story-audit.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'{len(checks)} checks passed; 30 stages; 14/14 existing topics for each grade.')
