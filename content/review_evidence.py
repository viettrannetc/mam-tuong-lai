"""Publish row-level learning evidence from the editorial assignments, without text matching."""
import json
from collections import Counter, defaultdict
from html import escape
from pathlib import Path

content = Path(__file__).resolve().parent
audit = content.parents[2]/'docs/aicos/audits/2026-12-05-math-1-12'
source = json.loads((audit/'SKILL-CROSSWALK.json').read_text(encoding='utf8'))
units, questions = {}, {}
for filename in ('all-grades-data.js','course-data.js'):
    bundle = (content.parent/'dist'/filename).read_text(encoding='utf8')
    data = json.loads(bundle.split('=',1)[1].strip().rstrip(';'))
    units.update(data['units'])
    questions.update(data['questions'])
assignments = defaultdict(list)
for uid,u in units.items():
    for activity in u.get('skills',[]):
        _,g,n,*_ = activity['id'].split('-')
        for row in activity.get('rows',[int(n)]):
            assignments[int(g),row].append((uid,activity))
corrections = {
    (3,19):'Nhận biết 1/2, 1/3, …, 1/9 qua hình ảnh trực quan.',
    (3,20):'Xác định 1/2, 1/3, …, 1/9 của một nhóm đồ vật bằng cách chia nhóm thành các phần bằng nhau.',
    (10,21):'Giải phương trình có hai vế là căn bậc hai của tam thức bậc hai, hoặc một vế là căn và một vế là biểu thức bậc nhất.',
    (12,12):'Xác định nguyên hàm của x^α (α≠−1), 1/x, sin x, cos x, 1/cos²x, 1/sin²x, a^x và e^x trên các khoảng thích hợp.'
}
sections = defaultdict(list)
ledger = []
counters = Counter()
for source_row in source:
    g = source_row['grade']
    counters[g]+=1
    n = counters[g]
    group = assignments[g,n]
    assert group,(g,n)
    objective = corrections.get((g,n),source_row['skill'])
    entries = []
    for uid,skill in group:
        unit = units[uid]
        baseline = questions[unit['checks'][0][0]]
        path=f'http://127.0.0.1:8092/#topic/{uid}/'
        entries.append(dict(topic=uid,activity=skill['id'],title=skill['title'],theory=path+'theory/'+skill['id'],
                            practice=path+'practice/'+skill['id'],teaching=skill['method'],task=skill['task'],selfCheck=skill['criteria'],
                            relatedLesson=unit['lessons'][0]['body'],relatedIndependentQuestion=dict(id=baseline['id'],prompt=baseline['prompt'])))
    ledger.append(dict(grade=g,row=n,page=source_row['page'],objective=objective,priorStatus=source_row['status'],optional=source_row['optional'],evidence=entries))
    sections[g].append('<article><b>'+str(n)+'. '+escape(objective)+'</b> '+f'<a href="sources/curriculum-2018.pdf#page={source_row["page"]}">Trang {source_row["page"]}</a>'+
                       ''.join('<details><summary>'+escape(e['title'])+'</summary><p><b>Bài đang dạy trong mục</b> · '+escape(e['relatedLesson'])+
                       '</p><p><b>Một câu tự kiểm trong mục</b> · '+escape(e['relatedIndependentQuestion']['prompt'])+
                       '</p><p><b>Cách giải bổ sung</b> · '+escape(e['teaching'])+'</p><p><b>Việc học sinh tự làm</b> · '+escape(e['task'])+
                       '</p><p><b>Tiêu chí tự đối chiếu</b> · '+escape(e['selfCheck'])+'</p><a href="'+e['theory']+'">Mở lý thuyết</a> · <a href="'+e['practice']+'">Mở bài tự làm</a></details>' for e in entries)+'</article>')
assert set(assignments)=={(r['grade'],r['row']) for r in ledger}
out=audit/'SKILL-EVIDENCE.json'
out.write_text(json.dumps(ledger,ensure_ascii=False,indent=2),encoding='utf8')
(audit/'SKILL-EVIDENCE.html').write_text('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Minh chứng từng kỹ năng Toán Mầm</title><style>body{max-width:950px;margin:2em auto;padding:0 1em;font:16px/1.6 system-ui;color:#18382e}article{margin:1em 0;border-bottom:1px solid #ddd;padding-bottom:.7em}summary{cursor:pointer}body>details>summary{font-size:1.35em;padding:.65em;background:#eff7f1}a{color:#17615c}</style><h1>Đối chiếu hoạt động học và tự làm</h1><p>760 dòng trong bảng kiểm ban đầu. Một dòng có thể chứa nhiều thao tác, một nhiệm vụ nhiều bước có thể phục vụ nhiều dòng. Mở bài để xem đề, cách giải và tiêu chí. Với bản trích có ký hiệu công thức hoặc câu bị ngắt, mở trang PDF gốc. Kết quả tự đối chiếu phản ánh hoạt động tự học. Web chưa quan sát thao tác thật hoặc chấm chứng minh.</p>'+''.join(f'<details><summary>Lớp {g} · {len(cards)} dòng</summary>'+''.join(cards)+'</details>' for g,cards in sections.items()),encoding='utf8')
print(len(ledger),'rows;',sum(r['priorStatus']!='Có bài áp dụng cho một phần yêu cầu' for r in ledger),'previously unresolved;',len({e['activity'] for r in ledger for e in r['evidence']}),'activities')
