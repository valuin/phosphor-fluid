# usage: python3 apply.py <family> <patch.txt> : replace lines of src/scores/<family>.txt by name
import sys
fam, patch = sys.argv[1], sys.argv[2]
p = f'src/scores/{fam}.txt'
new = {}
for l in open(patch).read().split('\n'):
    if l.strip() and not l.startswith('#'):
        n, _, rest = l.partition(':'); new[n.strip()] = rest.strip()
L = open(p).read().rstrip('\n').split('\n'); seen = set(); out = []
for l in L:
    n = l.split(':')[0]
    if n in new:
        seen.add(n)
        if new[n] == 'DELETE': continue
        out.append(f'{n}: {new[n]}')
    else: out.append(l)
miss = set(new) - seen
if miss: print('NOT FOUND', miss)
open(p, 'w').write('\n'.join(out) + '\n')
print(' '.join(n for n in new if '@' not in n))
