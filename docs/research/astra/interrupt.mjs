// A scalar transport for seek(). The middle controls of a cubic Bezier are
// bounded, preserving range and first derivative even for an abrupt reversal.
import {strict as assert} from 'node:assert'
import {names} from './browser.mjs'
function retarget([x,v],end){
  const D=Math.min(800*Math.max(.12,Math.abs(end-x)),v>0?2*(1-x)/v:v<0?-2*x/v:Infinity)
  assert(D>0)
  const y=x+v*D/3
  assert(y>=0&&y<=1)
  return ms=>{
    const u=Math.min(ms/D,1),a=1-u
    return [x*a**3+3*y*u*a*a+end*u*u*(3-2*u),
      3*((y-x)*a*a+2*(end-y)*a*u)/D]
  }
}
let calls=0,dx=0,dv=0
for(const from of [0,.78,1])for(const to of [0,.78,1])if(from!==to){
  const run=retarget([from,0],to)
  for(let i=0;i<=1000;i++){
    const prev=run(i*.8)
    for(const next of [0,.78,1]){
      const sample=retarget(prev,next)
      const [x,v]=sample(0)
      dx=Math.max(dx,Math.abs(x-prev[0]));dv=Math.max(dv,Math.abs(v-prev[1]))
      for(let t=0;t<=800;t+=20){
        const [p]=sample(t)
        assert(p>=-1e-12&&p<=1+1e-12)
      }
      assert.equal(sample(800)[0],next)
      calls++
    }
  }
}
console.log({iconsSharingOneTransport:names.length,calls,dx,dv})
