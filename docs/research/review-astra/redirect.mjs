import {run} from './corpus.mjs'
await run(async(page,data)=>{
  console.log(await page.evaluate(rows=>{
    const host=document.createElement('span')
    host.style='display:block;width:24px;height:24px;--ag-force:0'
    document.body.append(host)
    function make(name,mode='act',preset='plain'){
      const g=new Glyph(host,rows.find(d=>d.name===name),preset)
      g.mode=mode
      return g
    }
    const g=make('trash')
    const angle=()=>parseFloat(g.stage.tracks[0].getAttribute('transform').split('rotate(')[1])
    const take=g.d.reading
    const peak=.64*[.5,1-Math.sqrt(.5),Math.sqrt(.5),.275][take]
    g.still(peak,1)
    const before=angle()
    g.play(true)
    const after=angle()
    cancelAnimationFrame(g.raf)
    const m=make('trash')
    m.still(.8,1)
    const wave=()=>m.stage.clips[1].getAttribute('d').split('L').slice(0,41).map(x=>+x.split(' ')[1])
    const a=wave(),level=m.level
    m.play(true)
    const b=wave()
    cancelAnimationFrame(m.raf)
    const bell=make('bell')
    bell.d={...bell.d,reading:0}
    bell.still(0,1)
    const clapper=p=>{
      bell.paint(p)
      return parseFloat(bell.stage.tracks[1].getAttribute('transform').slice(10))*24/256
    }
    const t=.08*.64,h=1e-7
    const slope=p=>(clapper(p+h)-clapper(p))*1000/(800*h)
    const kink=[slope(t-h),slope(t)]
    const body=make('sword','body','arcade')
    body.still(.33,1)
    const path=p=>{body.paint(p);return host.querySelector('[data-out]').innerHTML.replaceAll(/transform="[^"]+"/g,'')}
    const reference=path(.33)
    body.c={...body.c,gain:0}
    body.mount()
    const zeroSame=reference===path(.33)
    body.d={...body.d,reading:(body.d.reading+1)%4}
    body.mount()
    const takeSame=reference===path(.33)
    const step=path(.33166666)!==path(.33166667)
    // Feasibility: keep the DOM and forward map, traverse it in either direction.
    // Compare one-sided actual transformed point derivatives on redirect.
    const lid=make('trash')
    lid.still(0,1)
    const point=p=>{
      lid.paint(p)
      const mat=lid.stage.tracks[0].transform.baseVal.consolidate().matrix
      return new DOMPoint(40,56).matrixTransform(mat).y*24/256
    }
    const D=800, dt=.1
    let maxVelocityError=0,maxJump=0
    for(let i=1;i<100;i++){
      const t=i/100, x=t*t*(3-2*t),v=6*t*(1-t)/D
      const duration=Math.min(D,2*(1-x)/v), c=x+duration*v/3
      const next=ms=>{const u=ms/duration;return x*(1-u)**3+3*c*u*(1-u)**2}
      const old=ms=>{const u=t+ms/D;return u*u*(3-2*u)}
      const derivative=(p,h)=>(-3*point(p(0))+4*point(p(h))-point(p(2*h)))*1000/(2*h)
      maxJump=Math.max(maxJump,Math.abs(point(old(0))-point(next(0))))
      maxVelocityError=Math.max(maxVelocityError,Math.abs(derivative(old,-dt)-derivative(next,dt)))
    }
    const eyes=make('eyes','act','arcade')
    let minScale=Infinity
    eyes.still(0,0)
    for(let k=0;k<=100;k++){
      eyes.paint(k/100)
      minScale=Math.min(minScale,eyes.stage.all[0].transform.baseVal.consolidate().matrix.d)
    }
    return {minScale,before,after,level,afterLevel:m.level,clipShiftPx:Math.max(...a.map((y,i)=>Math.abs(y-b[i])))*24/256,kink,zeroSame,takeSame,step,maxJump,maxVelocityError}
  },data.filter(d=>['trash','bell','sword','eyes'].includes(d.name))))
})
