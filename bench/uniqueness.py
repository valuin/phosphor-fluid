"""Do two icons ever move alike? Compares the whole struck motion (space x time), all pairs. uv run --with numpy python uniqueness.py modes2.json"""
import json,sys,numpy as np
R={k:v for k,v in json.load(open(sys.argv[1])).items() if 'c3' in v and len(v['c3'])==4}
idx=[(i,j) for i in range(4) for j in range(4-i)]; g=np.linspace(-.8,.8,9); X,Y=np.meshgrid(g,g); X=X.ravel();Y=Y.ravel()
B=np.stack([X**i*Y**j for i,j in idx],1); T=np.linspace(0,.6,24); names=sorted(R)
def motion(v,k):
    c=np.array(v['c3'][:k]); f=np.array(v['freq'][:k]); f=np.maximum(f,1e-3); U=np.einsum('pb,mbd->mpd',B,c)
    s=np.array([-.7,-.7]); b=np.array([s[0]**i*s[1]**j for i,j in idx]); a=np.einsum('b,mbd,d->m',b,c,np.array([1,.3]))/np.sqrt(f/f[0])
    q=a[:,None]*np.sin(2*np.pi*2.2*np.minimum(3,f/f[0])[:,None]*T)*np.exp(-3.2*np.sqrt(f/f[0])[:,None]*T)
    m=np.einsum('mpd,mt->pdt',U,q).ravel(); return m/np.linalg.norm(m)
for k in (1,2,4):
    V=np.stack([motion(R[n],k) for n in names]); S=V@V.T; np.fill_diagonal(S,-1); nn=S.max(1)
    print(f"{len(names)} icons, {k} mode(s): nearest twin median {np.median(nn):.3f}; have a twin above .95: {(nn>.95).mean():.1%}; random pair |similarity| {np.abs(S[np.triu_indices(len(names),1)]).mean():.2f}")
# are twins just drawings that already look alike? (shared first word in the name = same family)
i=np.argsort(-nn)[:0]; tw=[(names[a],names[int(S[a].argmax())]) for a in np.nonzero(nn>.95)[0]]
fam=lambda a,b: bool(set(a.split('-'))&set(b.split('-')))
print("twins that are the same family:",f"{np.mean([fam(*t) for t in tw]):.0%}","| cross-family sample:",[t for t in tw if not fam(*t)][::max(1,len(tw)//25)])
