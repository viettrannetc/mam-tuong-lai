"""Attach individually authored skill activities to the corresponding topic."""
import json
from pathlib import Path

def attach(units):
    groups = json.loads(Path(__file__).with_name('reviewed_skill_activities.json').read_text(encoding='utf8'))
    for grade, rows in groups.items():
        for number, (topic, title, method, task, criteria) in enumerate(rows, 1):
            uid = f'M{int(topic):02}' if grade=='4' else f'G{int(grade):02}T{int(topic):02}'
            if uid in units:
                units[uid].setdefault('skills', []).append(dict(id=f'skill-{grade}-{number}',title=title,method=method,task=task,criteria=criteria))

def sequences():
    base = Path(__file__).parent
    for name in ('reviewed_skill_sequences.json','reviewed_secondary_sequences.json','reviewed_skill_extensions.json'):
        yield from json.loads((base/name).read_text(encoding='utf8'))

def attach_sequences(units):
    for grade,topic,numbers,title,method,task,criteria in sequences():
        uid = f'M{int(topic):02}' if grade=='4' else f'G{int(grade):02}T{int(topic):02}'
        if uid not in units:
            continue
        ids = list(map(int,numbers.split(',')))
        skills = units[uid].setdefault('skills',[])
        key = f'skill-{grade}-{ids[0]}'
        if any(v['id']==key for v in skills):
            key += '-suite'
        skills.append(dict(id=key,title=title,method=method,task=task,criteria=criteria,rows=ids,optional=(title.startswith('Chuyên đề') or (grade=='11' and min(ids)>=128))))
