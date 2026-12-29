# python3 batches/pass2/commerce/gen.py <family> [why.txt] : counts, and a markdown table of changed motions against before.txt. why.txt holds "icon | reason" overrides.
import re,sys
fam=sys.argv[1]
def load(p):
    d={}
    for l in open(p):
        l=l.strip()
        if not l or l[0]=='#': continue
        k,v=l.split(':',1); d[k]=[c.strip() for c in v.split(';')]
    return d
a=load('batches/pass2/%s/before.txt'%fam); b=load('src/scores/%s.txt'%fam)
why={}
if len(sys.argv)>2:
    for l in open(sys.argv[2]):
        if '|' in l:
            k,v=l.split('|',1)
            for n in k.split(','): why[n.strip()]=v.strip()
base=[k for k in b if '@' not in k]
mot=lambda c:[x for x in c if not x.startswith('pour')]
shape=lambda c:[re.sub(r'^((line|fill) )?(\S+) (\w+).*',r'\2 \3 \4',x) for x in mot(c)]
def auto(c):
    r=[]; t=' ; '.join(c); L=[x for x in c if not x.startswith('fill')]; F=[x for x in c if not x.startswith('line')]
    if len(L)>3 or len(F)>3: r.append('%d clauses'%max(len(L),len(F)))
    if re.search(r'all turn 360',t): r.append('whole icon spun 360')
    for m in re.finditer(r'all (slide|jab) (-?\d+),(-?\d+)',t):
        if max(abs(int(m[2])),abs(int(m[3])))>26: r.append('whole-icon %s over 26'%m[1]); break
    m=re.search(r'all (tilt|strike) (-?\d+)',t)
    if m and abs(int(m[2]))>18: r.append('whole-icon %s %s, cap 18'%(m[1],m[2].lstrip('-')))
    m=re.search(r'all (pop|squash) (-?\d+)',t)
    if m and abs(int(m[2]))>14: r.append('whole-icon pop over 14')
    m=[int(x) for x in re.findall(r'(?:dip|pinch) (\d+)',t)]
    if m and max(m)>=40: r.append('collapsed (%d)'%max(m))
    if 'blink' in t: r.append('blinked')
    e=[int(x) for x in re.findall(r'\d+-(\d+)(?= ;|$)',t)]
    if any(x==c2 for x in [1] for c2 in [0]) : pass
    if (e and max(e)>90) or any(not re.search(r'\d+-\d+$',x) for x in c): r.append('ran past 90%')
    if any(x.startswith('fill') for x in c) and any(x.startswith('line') for x in c): r.append('separate line and fill sets')
    return ', '.join(r) or 'amounts and times brought to the caps'
kept=[];amt=[];rew=[]
for k in base:
    A=a.get(k,[]); B=b[k]
    (kept if mot(A)==mot(B) else amt if shape(A)==shape(B) else rew).append(k)
pour=[k for k in base if any(x.startswith('pour') for x in b[k])]
print('icons %d | pour %d | rewritten %d | amounts or times only %d | kept %d'%(len(base),len(pour),len(rew),len(amt),len(kept)))
print('no pour: '+', '.join(k for k in base if k not in pour))
print('amounts only: '+', '.join(amt)); print('kept: '+', '.join(kept)); print()
print('| Icon | Now | Why |\n|---|---|---|')
for k in rew: print('| %s | `%s` | %s |'%(k,' ; '.join(b[k]),why.get(k) or auto(a.get(k,[]))))
