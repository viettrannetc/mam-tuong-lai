"""Compare the published Pages release with the exact tested local assets."""
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1]
base = 'https://viettrannetc.github.io/mam-tuong-lai'
expected = json.loads((root/'dist/adventure-release.json').read_text(encoding='utf-8'))


def get(name):
    request = Request(f'{base}/{name}?release={expected["id"]}', headers={'Cache-Control':'no-cache','User-Agent':'Mam-Release-Verification'})
    with urlopen(request, timeout=30) as response:
        assert response.status == 200
        return response.read()


actual = json.loads(get('adventure-release.json'))
assert actual == expected, 'Published release metadata differs from the tested release'
checks = []
for name, digest in expected['assets'].items():
    data = get(name).decode('utf-8').replace('\r\n','\n').replace('\r','\n').encode('utf-8')
    observed = hashlib.sha256(data).hexdigest()
    assert observed == digest, f'Published asset mismatch: {name}'
    checks.append({'asset':name,'sha256':observed,'passed':True})
report = {'url':base+'/','release':actual['id'],'checked_at_utc':datetime.now(timezone.utc).isoformat(),'assets':checks,'passed':True}
(root/'content/adventure-qa/report-public-assets.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Published release and {len(checks)} asset hashes match: {base}/')
