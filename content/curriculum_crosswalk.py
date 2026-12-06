"""Index curriculum table rows with grade-local candidates and explicit evidence limits."""
import collections
import html
import json
import math
import re
from pathlib import Path

import pymupdf

root = Path(__file__).resolve().parents[3]
out = root/'docs/aicos/audits/2026-12-05-math-1-12'
pdf = pymupdf.open(out/'sources/curriculum-2018.pdf')
site = Path(__file__).resolve().parents[1]/'dist'

def read_bank(name):
    return json.loads((site/name).read_text(encoding='utf8').split('=',1)[1].rstrip(';\n'))

data = read_bank('all-grades-data.js')
four = read_bank('course-data.js')
units = {**data['units'], **four['units']}
questions = {**data['questions'], **four['questions']}
titles = {m['id']:m['title'] for m in data['modules']}

def grams(value):
    words = re.findall(r'[^\W\d_]+',value.casefold())
    return set(zip(words,words[1:]))

def candidates(row):
    g = row['grade']
    query = grams(row['skill']+' '+row['strand'])
    ranked = []
    for uid,unit in units.items():
        if unit.get('grade',4)!=g:
            continue
        lesson = max(unit['lessons'],key=lambda l:weight(query,grams(l['title']+' '+l['body'])))
        question = max((questions[k] for k in unit['practice']),key=lambda q:weight(query,grams(q['prompt'])))
        score = weight(query,grams(titles.get(uid,'')+' '+lesson['body']+' '+question['prompt']))
        ranked.append((score,uid,lesson['title'],question['id']))
    return max(ranked)

freq = collections.Counter()
for uid,u in units.items():
    freq.update(grams(' '.join(l['body'] for l in u['lessons'])))
def weight(query,words):
    return sum(math.log((len(units)+1)/(1+freq[g])) for g in query & words)

rows=[]
grade=None
optional=False
strand=''
active=None
for page in pdf:
    if not 20<=page.number<=113:
        continue
    lines = []
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines',[]):
            x,y,_,_ = line['bbox']
            txt = ' '.join(s['text'].strip() for s in line['spans']).strip()
            if txt and y<545:
                lines.append((round(y),x,txt))
    for y,x,txt in sorted(lines):
        match = re.fullmatch(r'LỚP\s+(\d+)',txt)
        if match:
            grade=int(match[1]);optional=False;active=None;strand='';continue
        if not grade:continue
        if 'NỘI DUNG CHUYÊN ĐỀ' in txt:optional=True;active=None
        if x<360:
            if 180<x<355 and txt not in ('Nội dung','Chủ đề','Lớp'):
                strand=txt
            continue
        if txt.startswith(('– ','–','− ')):
            active=dict(grade=grade,page=page.number+1,optional=optional,strand=strand,skill=txt.lstrip('–− ').strip())
            rows.append(active)
        elif active and x<390 and txt not in ('Yêu cầu cần đạt','Chuyên đề') and not txt.isupper():
            active['skill']+=' '+txt
# Manually match the operation practiced by the workshops to an official objective.
# A single task can only evidence part of a broad objective.
examples = {
 1: [('đo độ dài','G01T11'),('tròn chục','G01T10')],
 2: [('ngày trong tháng','G02T11'),('phép trừ','G02T03')],
 3: [('làm tròn','G03T01'),('La Mã','G03T11')],
 4: [('đo góc','M04'),('so sánh','M17','phân số')],
 5: [('phép chia','G05T05','thập phân'),('đường cao','G05T09')],
 6: [('số nguyên tố','G06T03'),('trục đối xứng','G06T10')],
 7: [('phép chia','G07T06','đa thức'),('trung trực','G07T09')],
 8: [('phép chia','G08T04','phân thức'),('đường phân giác','G08T11')],
 9: [('hình quạt','G09T10'),('không chính xác','G09T13')],
 10:[('elip','G10T09'),('hình cây','G10T10')],
 11:[('tứ phân vị','G11T14'),('tiếp tuyến','G11T09')],
 12:[('nguyên hàm','G12T08'),('toạ độ','G12T05','vectơ')]
}
for row in rows:
    score,uid,title,qid=candidates(row)
    row['candidate']=uid if score>=5 else None
    row['lesson']=title if row['candidate'] else None
    row['exampleId']=qid if row['candidate'] else None
    row['status']='Ứng viên theo từ khóa' if row['candidate'] else 'Chưa tìm thấy minh chứng trực tiếp'
    for term,uid,*more in examples[row['grade']]:
        if all(t.casefold() in row['skill'].casefold() for t in [term,*more]):
            workshop=units[uid]['workshop']
            row.update(candidate=uid,lesson=workshop['title'],exampleId=workshop['exercise'],status='Có bài áp dụng cho một phần yêu cầu')
            break
(out/'SKILL-CROSSWALK.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf8')
parts=['<!doctype html><meta charset=utf-8><title>Đối chiếu kỹ năng Toán Mầm</title><style>body{max-width:1100px;margin:3em auto;font:16px/1.55 system-ui;padding:1em}td,th{padding:.7em;border-bottom:1px solid #ccc;text-align:left}summary{cursor:pointer;padding:1em;background:#eef6ef}</style><h1>Đối chiếu kỹ năng Toán Mầm</h1><p>Các gạch đầu dòng trong cột yêu cầu cần đạt được trích từ bảng chương trình 2018. Liên kết gợi ý dùng cụm từ chung để tìm nội dung có thể đối chiếu. Mỗi liên kết cần được đọc trước khi kết luận kỹ năng đã được dạy và đánh giá đầy đủ. Hoạt động trải nghiệm bố trí ngoài bảng không nằm trong danh sách này.</p>']
for g in range(1,13):
    subset=[r for r in rows if r['grade']==g]
    parts.append(f'<details><summary>Lớp {g} · {len(subset)} mục trích xuất</summary><table><tr><th>Trang</th><th>Yêu cầu</th><th>Bài ứng viên</th></tr>')
    for r in subset:
        link=(f'<a href="http://127.0.0.1:8092/#topic/{r["candidate"]}/theory">{r["candidate"]}</a>' if r['candidate'] else 'Chưa tìm thấy')
        parts.append(f'<tr><td><a href="sources/curriculum-2018.pdf#page={r["page"]}">{r["page"]}</a></td><td>{("Chuyên đề lựa chọn · " if r["optional"] else "")+html.escape(r["skill"])}</td><td>{link}<br>{r["status"]}</td></tr>')
    parts.append('</table></details>')
(out/'SKILL-CROSSWALK.html').write_text(''.join(parts),encoding='utf8')
print(collections.Counter(r['grade'] for r in rows))
