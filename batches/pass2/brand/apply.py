import re,sys
p='src/scores/brand.txt';s=open(p).read()
for l in sys.stdin.read().strip().split('\n'):
    n=l.split(':')[0]
    s,c=re.subn(r'(?m)^'+re.escape(n)+r':.*$',lambda m:l,s);assert c==1,n
open(p,'w').write(s)
