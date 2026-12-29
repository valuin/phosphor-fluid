# python3 batches/pass2/finance/set.py <family> <<< "name: clauses" lines : replaces (or adds after its base) those lines in src/scores/<family>.txt
import re,sys
fam=sys.argv[1]; p='src/scores/%s.txt'%fam; s=open(p).read().rstrip('\n').split('\n')
for l in sys.stdin.read().split('\n'):
    l=l.strip()
    if not l or l[0]=='#': continue
    k=l.split(':')[0]
    if l.endswith(': -'):
        s=[x for x in s if not x.startswith(k+':')]; continue
    hit=[i for i,x in enumerate(s) if x.startswith(k+':')]
    if hit: s[hit[0]]=l
    else:
        base=[i for i,x in enumerate(s) if x.startswith(k.split('@')[0]+':')]; assert base,k; s.insert(base[0]+1,l)
open(p,'w').write('\n'.join(s)+'\n')
