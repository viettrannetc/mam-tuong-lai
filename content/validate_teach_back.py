"""Check which displayed lessons have a matching pair of simulated retellings."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path


HERE = Path(__file__).resolve().parent
PROFILES = ('Mai', 'Nam')
ORDER = {
    'Mai': 'body task question method sections example trap start hint worked sample bridge',
    'Nam': 'start example sample body task question method sections trap hint worked bridge',
}


def load(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def require(ok, message):
    if not ok:
        raise ValueError(message)


def reading(row, name):
    # Keep the presentation order used by the two readers. Only include visible content.
    parts = [row['title']]
    for field in ORDER[name].split():
        value = row.get(field) or ''
        text = ('\n'.join(value) if isinstance(value, list) else value).strip()
        if text and text not in '\n'.join(parts):
            parts.append(text)
    if row.get('sketch'):
        parts.append('Hình minh họa: ' + row['sketch'])
    return '\n'.join(parts)


def fingerprint(row, name):
    return sha256(reading(row, name).encode()).hexdigest()


def load_grade(folder, name, grade):
    paths = [folder / f'{name}-{grade}.json', folder / f'AI-{name}-{grade}.json']
    if grade == 4:
        paths.append(folder / f'Deep-{name}-4.json')
    rows = {}
    for path in paths:
        for row in load(path):
            key = row['key']
            require(key not in rows and row['grade'] == grade, f'{path}: {key}')
            rows[key] = row
    return rows


def validate(snapshot, archive=HERE / 'teach-back'):
    require(load(snapshot / 'completed.json') == dict(first=1, last=12, before=False,
            profiles=list(PROFILES)), 'Run the complete learner walkthrough first')
    require(load(snapshot / 'errors.json') == [], 'Browser errors')
    totals = Counter()
    keys, replies = set(), set()
    for grade in range(1, 13):
        lessons = load(archive / f'lop-{grade:02}.json')
        records = {r['key']: r for r in lessons}
        require(records and len(records) == len(lessons) and keys.isdisjoint(records),
                f'Grade {grade}: missing or repeated lesson')
        keys.update(records)
        for name in PROFILES:
            rows = load_grade(snapshot, name, grade)
            require(rows.keys() == records.keys(),
                    f'Grade {grade}, {name}: {rows.keys() ^ records.keys()}')
            for key, row in rows.items():
                record = records[key]
                where = f'{grade} {name} {key}'
                require(all(record[f] == row[f] for f in ('kind', 'route', 'title')),
                        f'{where}: different lesson')
                require(record['sketch'] == bool(row.get('sketch')), f'{where}: picture changed')
                answer = record[name]
                require(answer['source'] == fingerprint(row, name), f'{where}: reading changed')
                require(answer['round'] >= 1 and answer['unresolved'] == '', f'{where}: pending')
                example = answer['application'].strip()
                require(len(example) >= 20 and example not in replies, f'{where}: missing or duplicate reply')
                replies.add(example)
                totals[name] += 1
        totals['sketch'] += sum(r['sketch'] for r in lessons)
        totals['revised'] += sum(r['revised'] for r in lessons)
    # This checks coverage and content identity. It cannot certify an explanation as correct.
    print(f'{len(keys)} items, {len(replies)} retellings, {dict(totals)}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('snapshot', type=Path, help='Output from qa_learner_walkthrough.py')
    validate(parser.parse_args().snapshot)
