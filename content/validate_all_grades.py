import ast,json,re,itertools,math
from fractions import Fraction as F
from pathlib import Path
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'dist/all-grades-data.js').read_text(encoding='utf-8').split('=',1)[1].strip().rstrip(';'))
passed=[]
def check(id,value):
 assert value,id
 passed.append(id)
def calc(s):
 def go(n):
  if isinstance(n,ast.Expression):return go(n.body)
  if isinstance(n,ast.Constant) and isinstance(n.value,int):return F(n.value)
  if isinstance(n,ast.UnaryOp):return -go(n.operand) if isinstance(n.op,ast.USub) else go(n.operand)
  if isinstance(n,ast.BinOp):
   a,b=go(n.left),go(n.right)
   if isinstance(n.op,ast.Add):return a+b
   if isinstance(n.op,ast.Sub):return a-b
   if isinstance(n.op,ast.Mult):return a*b
   if isinstance(n.op,ast.Div):return a/b
   if isinstance(n.op,ast.Pow) and b.denominator==1:return a**int(b)
  raise ValueError('Unexpected authored expression')
 return go(ast.parse(s,mode='eval'))
for id,q in data['questions'].items():
 if q.get('formula'):check(id+' expression',len(q['answers'])==1 and calc(q['formula'])==F(q['answers'][0]))
 # Independent enumerations of the nonroutine cases using only the prompt's data.
 p=q['prompt'];nums=[F(v) for v in re.findall(r'(?<![\w])[-−]?\d+(?:/\d+)?',p.replace('−','-'))];ans=q['answers']
 if q.get('family')=='skill-G07T03-T':
  shift,limit,bound=map(int,re.search(r'\|x − (\d+)\| ≤ (\d+).*\|x\| < (\d+)',p).groups())
  eligible=[x for x in range(1-bound,bound) if abs(x-shift)<=limit]
  check(id+' simultaneous bounds',len(eligible)==int(ans[0]))
 if p.startswith('Tung hai con xúc xắc'):
  check(id+' dice',F(sum(a+b==7 for a in range(1,7) for b in range(1,7)),36)==F(ans[0]))
 if 'Có bao nhiêu số nguyên x' in p and '|x|<' in p:
  bound=int(re.search(r'\|x\|<(\d+)',p)[1]);check(id+' integer interval',sum(abs(x)<bound for x in range(-100,101))==int(ans[0]))
 if p.startswith('Giải hệ phương trình x + y ='):
  n=list(map(int,re.findall(r'-?\d+',p)));x,y=map(F,ans);check(id+' system forward',x+y==n[0] and x-y==n[1])
 if p.startswith('Giải phương trình x² −') and len(ans)==2:
  coeff=list(map(int,re.findall(r'\d+',p)));x,y=map(F,ans);check(id+' quadratic forward',x+y==coeff[0] and x*y==coeff[1])
 if 'với cận dưới là' in p and 'tích phân của 2x' in p:
  lower=int(re.search(r'cận dưới là (\d+)',p)[1]);check(id+' reversed limits',F(ans[0])==-lower**2)
 if p.startswith('Chia ') and 'mỗi phần tối đa' in p:
  amount,capacity=map(int,re.findall(r'\d+',p));check(id+' minimum portions',F(ans[0])==math.ceil(amount/capacity))
 if 'Hai phân số dương cùng mẫu' in p:
  den=int(re.search(r'cùng mẫu (\d+)',p)[1]);cases=[(x,y) for x in range(1,den) for y in range(x+1,den) if F(x+y,den)==F(3,4)];check(id+' exhaustive fractions',len(cases)==int(ans[0]))
 if p.startswith('Có ') and 'hành khách. Mỗi xe' in p:
  vals=list(map(int,re.findall(r'\d+',p)));check(id+' capacity',math.ceil(vals[0]/vals[1])==int(ans[0]))
 if p.startswith('Cho hai vectơ u = ['):
  vals=re.findall(r'\[([^\]]+)\]',p)
  if len(vals)==2:
   u=[int(x) for x in vals[0].split(',')];v=[int(x) for x in vals[1].split(',')];check(id+' dot product',sum(x*y for x,y in zip(u,v))==F(ans[0]))
 if p.startswith('Một hình chữ nhật') and 'diện tích lớn nhất' in p.lower() and 'khác nhau' in p:
  # Integer-side optimum in the transition/advanced sets.
  total=int(re.search(r'tổng bằng (\d+)',p)[1]);best=max(x*(total-x) for x in range(1,total) if x!=total-x);check(id+' integer optimum',F(ans[0])==best)
 if p.startswith('Món hàng có giá') and 'tăng 20% rồi giảm 20%' in p:
  initial=int(re.findall(r'\d+',p)[0]);check(id+' compounded percent',F(ans[0])==F(initial)*F(6,5)*F(4,5))
 if 'lỗi kì vọng' in p:
  rates=[int(v) for v in re.findall(r'(\d+)%',p.split('tương ứng là')[-1])];check(id+' expectation',F(ans[0])==1000*(F(3,5)*F(rates[0],100)+F(2,5)*F(rates[1],100)))
 # All probability answers must satisfy the essential range invariant.
 if q.get('family','').startswith(('probability-','conditional-')) and 'lỗi kì vọng' not in p:
  try:v=F(ans[0])
  except ValueError:continue
  check(id+' probability bounds',0<=v<=1)
report={'passed':len(passed),'checks':passed,'scope':'Exact rational expression checks, selected independent forward/enumeration cases and probability bounds. Not an independent educator review of every prompt.'}
(root/'content/all-grades-math-validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(len(passed),'mathematical checks passed')
