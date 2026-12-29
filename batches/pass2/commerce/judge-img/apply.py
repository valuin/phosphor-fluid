import sys
src, fx = sys.argv[1:3]
new = {l.split(': ')[0]: l for l in open(fx).read().split('\n') if ': ' in l}
out = []
for l in open(src).read().split('\n'):
    k = l.split(': ')[0]
    out.append(new.pop(k) if k in new and not l.startswith('#') else l)
assert not new, new
open(src, 'w').write('\n'.join(out))
