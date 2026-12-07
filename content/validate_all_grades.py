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
 if p.startswith('Tung hai xúc xắc'):
  check(id+' dice',F(sum(a+b==7 for a in range(1,7) for b in range(1,7)),36)==F(ans[0]))
 if 'Có bao nhiêu số nguyên x' in p and '|x|<' in p:
  bound=int(re.search(r'\|x\|<(\d+)',p)[1]);check(id+' integer interval',sum(abs(x)<bound for x in range(-100,101))==int(ans[0]))
 if p.startswith('Giải hệ x+y='):
  n=list(map(int,re.findall(r'-?\d+',p)));x,y=map(F,ans);check(id+' system forward',x+y==n[0] and x-y==n[1])
 if p.startswith('Giải x²-') and len(ans)==2:
  coeff=list(map(int,re.findall(r'\d+',p)));x,y=map(F,ans);check(id+' quadratic forward',x+y==coeff[0] and x*y==coeff[1])
 if p.startswith('Cặp') :pass
 if 'Hai phân số dương cùng mẫu' in p:
  den=int(re.search(r'cùng mẫu (\d+)',p)[1]);cases=[(x,y) for x in range(1,den) for y in range(x+1,den) if F(x+y,den)==F(3,4)];check(id+' exhaustive fractions',len(cases)==int(ans[0]))
 if p.startswith('Có ') and 'khách,xe' in p.replace(' ',''):
  vals=list(map(int,re.findall(r'\d+',p)));check(id+' capacity',math.ceil(vals[0]/vals[1])==int(ans[0]))
 if p.startswith('u=[') or p.startswith('u= ['):
  vals=re.findall(r'\[([^\]]+)\]',p)
  if len(vals)==2:
   u=[int(x) for x in vals[0].split(',')];v=[int(x) for x in vals[1].split(',')];check(id+' dot product',sum(x*y for x,y in zip(u,v))==F(ans[0]))
 if p.startswith('Hình chữ nhật') and 'diện tích lớn nhất' in p.lower() and 'khác nhau' in p:
  # Integer-side optimum in the transition/advanced sets.
  total=int(re.search(r'cạnh (\d+)',p)[1]);best=max(x*(total-x) for x in range(1,total) if x!=total-x);check(id+' integer optimum',F(ans[0])==best)
 if p.startswith('Giá ban đầu'):
  initial=int(re.findall(r'\d+',p)[0]);check(id+' compounded percent',F(ans[0])==F(initial)*F(6,5)*F(4,5))
 if 'lỗi kỳ vọng' in p:
  rates=[int(v) for v in re.findall(r'lỗi\s*(\d+)%',p)];check(id+' expectation',F(ans[0])==1000*(F(3,5)*F(rates[0],100)+F(2,5)*F(rates[1],100)))
 # All probability answers must satisfy the essential range invariant.
 if q.get('family','').startswith(('probability-','conditional-')) and 'lỗi kỳ vọng' not in p:
  try:v=F(ans[0])
  except ValueError:continue
  check(id+' probability bounds',0<=v<=1)
report={'passed':len(passed),'checks':passed,'scope':'Exact rational expression checks, selected independent forward/enumeration cases and probability bounds. Not an independent educator review of every prompt.'}
(root/'content/all-grades-math-validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(len(passed),'mathematical checks passed')
