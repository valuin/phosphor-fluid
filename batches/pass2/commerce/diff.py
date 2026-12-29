# python3 batches/pass2/commerce/diff.py <family> : counts and the list of changed motions against before.txt
import sys
fam=sys.argv[1]
def load(p):
    d={}
    for l in open(p):
        l=l.strip()
        if not l or l[0]=='#': continue
        k,v=l.split(':',1); d[k]=[c.strip() for c in v.split(';')]
    return d
a=load('batches/pass2/%s/before.txt'%fam); b=load('src/scores/%s.txt'%fam)
base=[k for k in b if '@' not in k]
mot=lambda c:[x for x in c if not x.startswith('pour')]
pour=[k for k in base if any(x.startswith('pour') for x in b[k])]
had=[k for k in base if any(x.startswith('pour') for x in a.get(k,[]))]
kept=[k for k in base if mot(a.get(k,[]))==mot(b[k])]
print(fam,'icons',len(base),'| pour now',len(pour),'| pour before',len(had),'| motion rewritten',len(base)-len(kept),'| motion kept',len(kept),'| weight lines',len(b)-len(base))
print('no pour:',' '.join(k for k in base if k not in pour))
print('kept:',' '.join(kept))
if len(sys.argv)>2:
    for k in base:
        if k not in kept: print(k,'|',' ; '.join(mot(a.get(k,[]))),'|',' ; '.join(b[k]))
