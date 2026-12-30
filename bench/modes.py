"""Natural vibration modes of every Phosphor icon, compressed to polynomial fields.
run: uv run --with numpy --with scipy --with svgelements --with pillow --with matplotlib python modes.py [limit]
Body = regular silhouette (holes kept) on a grid; plane-stress quads; free-free generalized eigenproblem.
"""
import sys, glob, os, json, time
from concurrent.futures import ProcessPoolExecutor
os.environ.setdefault("OMP_NUM_THREADS","1"); os.environ.setdefault("OPENBLAS_NUM_THREADS","1"); os.environ.setdefault("VECLIB_MAXIMUM_THREADS","1")
import numpy as np, scipy.sparse as sp
from scipy.sparse.linalg import eigsh
from scipy import ndimage
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","vendor/phosphor-core")
def quad(nu=.3):
    k=[1/2-nu/6,1/8+nu/8,-1/4-nu/12,-1/8+3*nu/8,-1/4+nu/12,-1/8-nu/8,nu/6,1/8-3*nu/8]
    i=[[0,1,2,3,4,5,6,7],[1,0,7,6,5,4,3,2],[2,7,0,5,6,3,4,1],[3,6,5,0,7,2,1,4],[4,5,6,7,0,1,2,3],[5,4,3,2,1,0,7,6],[6,3,4,1,2,7,0,5],[7,2,1,4,3,6,5,0]]
    return np.array(k)[np.array(i)]/(1-nu**2)
KE=quad(); ME=np.kron(np.array([[4,2,1,2],[2,4,2,1],[1,2,4,2],[2,1,2,4]])/36,np.eye(2))
def raster(name):
    from svgelements import SVG, Path, Shape
    from PIL import Image, ImageDraw
    S=256; ink=Image.new("L",(S,S)); d=ImageDraw.Draw(ink)
    for e in SVG.parse(f"{ROOT}/raw/regular/{name}.svg").elements():
        if not isinstance(e,Shape): continue
        if e.values.get("width")=="256" and e.values.get("height")=="256": continue
        w=float(e.values.get("stroke-width") or 0) if e.values.get("stroke") not in (None,"none") else 0
        fill=e.values.get("fill")!="none"
        for sub in Path(e).as_subpaths():
            p=Path(sub); n=max(12,int(p.length(error=1e-2)/3)); pts=[(q[0],q[1]) for q in p.npoint(np.linspace(0,1,n))]
            if fill: d.polygon(pts,fill=255)
            if w: 
                d.line(pts,fill=255,width=int(w),joint="curve")
                for x,y in (pts[0],pts[-1]): d.ellipse([x-w/2,y-w/2,x+w/2,y+w/2],fill=255)
    return np.array(ink)>127

def silhouette(ink):
    cell = ndimage.binary_fill_holes(ink).reshape(32,8,32,8).mean((1,3)) > .35
    return cell, np.zeros_like(cell), None

def solve(name, body=silhouette):
    try:
        cell, soft, fixed = body(raster(name))
        G = len(cell)
        _, n = ndimage.label(cell)
        if n > 1:  # 48 icon units of soft tissue between detached parts
            soft |= ~cell & ndimage.binary_dilation(cell, iterations=48*G//256)
        ys,xs = np.nonzero(cell | soft)
        density = np.where(cell[ys,xs], 1, .02)
        nid=lambda y,x:y*(G+1)+x
        nodes=np.stack([nid(ys,xs),nid(ys,xs+1),nid(ys+1,xs+1),nid(ys+1,xs)],1)
        dof=np.stack([nodes*2,nodes*2+1],2).reshape(len(xs),8)
        I=np.repeat(dof,8,1).ravel(); J=np.tile(dof,(1,8)).ravel(); N=2*(G+1)**2
        K=sp.csc_matrix(((density[:,None]*KE.ravel()).ravel(),(I,J)),(N,N)); M=sp.csc_matrix(((density[:,None]*ME.ravel()).ravel(),(I,J)),(N,N))
        use = np.unique(dof)
        if fixed is not None and fixed.size:
            use = np.setdiff1d(use, fixed)
        K=K[use][:,use]; M=M[use][:,use]
        w,V=eigsh(K,k=9,M=M,sigma=-1e-3,which="LM"); o=np.argsort(w); w=w[o]; V=V[:,o]
        el=np.nonzero(w>1e-5)[0][:4]
        full=np.zeros((N,len(el))); full[use]=V[:,el]
        gy,gx=np.divmod(np.arange((G+1)**2),G+1); x=(gx-G/2)/(G/2); y=(gy-G/2)/(G/2)
        solid=np.unique(nodes[density==1]); out=[]
        for deg in (2,3):
            B=np.stack([x**i*y**j for i in range(deg+1) for j in range(deg+1-i)],1)[solid]; errs=[]; cs=[]
            for m in range(len(el)):
                U=np.stack([full[solid*2,m],full[solid*2+1,m]],1); U=U/np.abs(U).max()
                c,*_=np.linalg.lstsq(B,U,rcond=None); errs.append(float(np.sqrt(((B@c-U)**2).sum()/(U**2).sum()))); cs.append(np.round(c,3).tolist())
            out.append((errs,cs))
        result = dict(freq=np.sqrt(np.maximum(w[el],0)).round(4).tolist(),err2=out[0][0],err3=out[1][0],c3=out[1][1])
        if fixed is not None:
            result["stands"] = bool(fixed.size)
        return name, dict(result, parts=int(n), cells=int(cell.sum()))
    except Exception as e: return name,dict(error=f"{type(e).__name__}: {e}")

def run(solve, output):
    names=sorted(os.path.basename(f)[:-4] for f in glob.glob(f"{ROOT}/raw/regular/*.svg")); 
    if len(sys.argv)>1: names=names[::max(1,len(names)//int(sys.argv[1]))]
    t=time.time()
    with ProcessPoolExecutor(8) as p: R=dict(p.map(solve,names,chunksize=8))
    ok={k:v for k,v in R.items() if "error" not in v}; bad={k:v["error"] for k,v in R.items() if "error" in v}
    print(f"{len(ok)}/{len(R)} solved in {time.time()-t:.1f}s; failures: {list(bad.items())[:5]}")
    for d in ("err2","err3"):
        for m in range(2): e=np.array([v[d][m] for v in ok.values() if len(v[d])>m]); print(d,"mode",m+1,"median rel. error",np.median(e).round(3),"p90",np.quantile(e,.9).round(3))
    if ok and "stands" in next(iter(ok.values())):
        print("stand on a base:",sum(v["stands"] for v in ok.values()))
    if len(names)>1000: json.dump(R,open(output,"w"),separators=(",",":"))

if __name__ == "__main__":
    run(solve, "modes.json")
