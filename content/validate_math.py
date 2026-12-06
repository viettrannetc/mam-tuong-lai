"""Independent enumeration/forward checks of nonroutine families, not self-key checks."""
import json,re,itertools
from fractions import Fraction as F
from pathlib import Path
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'dist/course-data.js').read_text(encoding='utf-8').split('=',1)[1].strip().rstrip(';'))
checks=[]
def verify(id,condition):
 assert condition,id
 checks.append(id)
for item in data['questions'].values():
 if item['tier'] not in ['N','T']:continue
 id=item['id'];n=int(item['unit'][1:]);tier=item['tier'];p=item['prompt'];ans=[F(x) if re.match(r'^-?\d+(?:/\d+)?$',x) else x for x in item['answers']];nums=list(map(int,re.findall(r'\d+',p)))
 if n==1 and tier=='N':verify(id,ans[0]*4-nums[1]==nums[2])
 if n==1 and tier=='T':
  total=nums[0];opts=[(w,total-w) for w in range(1,total) if w<total-w];best=max(w*l for w,l in opts);verify(id,ans[0]+ans[1]==total and ans[0]>ans[1] and ans[0]*ans[1]==ans[2]==best)
 if n==2 and tier=='T':
  bound=nums[-1];valid=[]
  for v in range(1000,10000):
   s=str(v)
   if sorted(s)==['0','2','4','7'] and v%2==0 and v>bound:valid.append(v)
  verify(id,ans==[len(valid),min(valid)])
 if n==3 and tier=='T':
  values=nums[:3];verify(id,ans[0]==min(x+y*z for x,y,z in itertools.permutations(values)))
 if n==4 and tier=='N':verify(id,sum(ans)==90 and ans[0]==ans[2] and ans[1]-ans[0]==nums[0])
 if n==4 and tier=='T':
  target=nums[1];opts=[(x,y) for x in range(1,90) for y in range(x+1,90) if x%10==0 and y%10==0 and x+y==target];verify(id,len(opts)==ans[0])
 if n==5 and tier=='T':
  weight=nums[2];count=sum(1 for x in range(weight+1) for y in range(weight+1) if 30*x+20*y==weight);verify(id,count==ans[0])
 if n==6 and tier=='N':verify(id,ans[0]+ans[1]==nums[0] and (ans[1]+nums[1])-(ans[0]-nums[1])==4)
 if n==6 and tier=='T':
  x,y,z=ans;x-=12;y+=12;y-=18;z+=18;z-=6;x+=6;verify(id,x==y==z and sum(ans)==nums[0])
 if n==7 and tier=='T':verify(id,ans[0]==max((10*a+b)*(10*c+d) for a,b,c,d in itertools.permutations(nums[:4])))
 if n==8 and tier=='T':
  bound,divisor=nums[0],nums[1];verify(id,ans[0]==max(i for i in range(bound) if i%divisor==3))
 if n==9 and tier=='N':verify(id,(3*nums[0]+ans[0])/4==nums[1])
 if n==9 and tier=='T':verify(id,sum(ans)/3==nums[0] and ans[2]-ans[0]==12 and ans[1]-ans[0]==ans[2]-ans[1])
 if n==10 and tier=='T':
  count=nums[-1];opts=[18*x+7*y for x in range(count+1) for y in range(count+1) if 3*x+y==count];verify(id,ans==[len(opts),min(opts)])
 if n==11 and tier=='T':verify(id,2*(ans[0]+ans[1])==nums[0] and ans[0]*ans[1]==nums[1] and ans[0]>ans[1]>0)
 if n==12 and tier=='T':
  v,h=nums[0],nums[1];rectangles={(x1,x2,y1,y2) for x1 in range(v) for x2 in range(x1+1,v) for y1 in range(h) for y2 in range(y1+1,h)};verify(id,len(rectangles)==ans[0])
 if n==13 and tier=='T':
  l,w=nums[:2];cells={(x,y,0) for x in range(l) for y in range(w)};faces=0
  for x,y,z in cells:
   for dx,dy,dz in [(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]:faces+=(x+dx,y+dy,z+dz) not in cells
  verify(id,faces==ans[0])
 if n==15 and tier=='T':
  d=nums[0];verify(id,ans[0]==sum(F(1,2)<F(t,d)<F(3,4) for t in range(d+1)))
 if n==16 and tier=='N':verify(id,F(ans[0],ans[1])==F(3,5) and sum(ans)==nums[-1])
 if n==16 and tier=='T':
  limit=nums[-1];opts=[(x,d) for d in range(1,limit+1) for x in range(1,d) if x%2==0 and F(x,d)==F(3,4)];verify(id,len(opts)==ans[0])
 if n==17 and tier=='T':
  num=nums[0];valid=[d for d in range(1,31) if F(1,2)<F(num,d)<F(3,4)];verify(id,ans==[len(valid),min(valid),max(valid)])
 if n==18 and tier=='T':
  d=nums[0];opts=[(x,y) for x in range(1,d) for y in range(x+1,d) if F(x,d)+F(y,d)==F(3,4)];verify(id,len(opts)==ans[0])
 if n==19 and tier=='T':
  start=nums[0];a=start*F(1,3);b=(start-a)*F(1,4);c=(start-a-b)*F(1,2);verify(id,ans==[a,b,c,start-a-b-c])
 if n==20 and tier=='T':
  quantity=F(nums[0],nums[1]) if '/' in p.split('lít')[0] else F(nums[0]);count=sum(1 for x in range(1,100) for y in range(1,100) if F(x,4)+F(3*y,8)==quantity);verify(id,count==ans[0])
 if n==21 and tier=='N':
  initial=ans[0];after1=initial*F(2,3);after2=after1*F(3,4);verify(id,after2==nums[-1])
 if n==21 and tier=='T':
  length=nums[0];count=min(x+y for x in range(1,50) for y in range(1,50) if F(x,4)+F(3*y,8)==length);verify(id,count==ans[0])
 if n==22 and tier=='T':verify(id,sum(ans)==nums[0] and ans[0]==2*ans[1] and ans[2]==ans[1]+nums[1])
report={'passed':len(checks),'questions':checks,'scope':'Independent exhaustive cases and forward reconstruction for selected advanced/challenge families; not child or teacher calibration.'}
(root/'content/math-validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(len(checks),'independent mathematical checks passed')
