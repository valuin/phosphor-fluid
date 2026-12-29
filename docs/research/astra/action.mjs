// Compile geometry to [element (-1 = group), pivot, delta X/Y, degrees,
// scale deltas in %, fade %, lag %, waveform]. World-space transforms
// are applied outside any native SVG transform.
export function rig(n,v,parts){
  const P=[...parts].sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0),m=P.length
  const bounds = pp=>{
    const l=Math.min(...pp.map(p=>p.l)),r=Math.max(...pp.map(p=>p.r)),t=Math.min(...pp.map(p=>p.t)),b=Math.max(...pp.map(p=>p.b))
    return {l,r,t,b,x:(l+r)/2,y:(t+b)/2}
  }
  const B=bounds(P),{x,y,l,r,t,b}=B, tracks=[]
  function add(i,ox,oy,dx=0,dy=0,a=0,sx=0,sy=0,fade=0,lag=0,curve=0){
    const row=[i,ox,oy,dx,dy,a,sx,sy,fade,lag,curve].map(Math.round)
    while(!row.at(-1)&&row.length>3)row.pop()
    tracks.push(row)
  }
  const body=(...args)=>add(-1,...args)
  const all=(sort,fn)=>[...P].sort(sort).forEach((p,k)=>fn(p,k/Math.max(1,m-1)))
  const byX=(a,b)=>a.x-b.x||a.y-b.y,byY=(a,b)=>a.y-b.y||a.x-b.x
  const radial=p=>Math.hypot(x-p.x,y-p.y)
  const assert=part=>{if(!part)throw Error('failed selector '+n);return part}
  // Keep a structural carrier fixed. Apply the verb to the mark it carries.
  if(/^(file|calendar|shield|folder|arrow-circle|arrow-square|caret-circle|number-circle|number-square|letter-circle|chat)-/.test(n)){
    const badge=P.filter(p=>p.r-p.l<147&&p.b-p.t<147&&(
      n.startsWith('file-')?p.t>=96:n.startsWith('calendar-')?p.t>=100:
      n.startsWith('folder-')?p.t>=80:true))
    if(badge.length&&badge.length<m){
      const g=bounds(badge),end=n.split('-').at(-1)
      const dx=end==='left'?-1:end==='right'?1:0
      const dy=end==='down'?1:end==='up'?-1:0
      const letters=/^file-/.test(n)&&g.l<48
      for(const p of badge){
        if(dx||dy)add(p.i,g.x,g.y,dx*15,dy*15)
        else if(letters)add(p.i,p.x,g.b,0,8,0,0,-18,60,(p.x-g.l)/(g.r-g.l||1)*40)
        else add(p.i,g.x,g.y,0,0,-6,-28,-28,25)
      }
      return tracks
    }
  }
  switch(v){
    case 'ring':{
      const c=assert(P.find(p=>p.t>=190&&p.l<x&&p.r>x))
      const shell=assert(P.find(p=>p.r-p.l>140))
      body(x,shell.t,0,0,16,0,0,0,0,1)
      add(c.i,x,c.t,-15,0,0,0,0,0,8,1)
      break
    }
    case 'lid':{
      const lip=assert(P.find(p=>p.b===p.t&&p.r-p.l>150))
      const lid=P.filter(p=>p.b<=lip.t)
      assert(lid.length===2)
      for(const p of lid)add(p.i,lip.r,lip.t,0,0,15)
      break
    }
    case 'emit':{
      const dot=assert(P.find(p=>p.tag==='circle'))
      all((a,b)=>b.y-a.y,(p,k)=>p===dot?add(p.i,x,p.y,0,0,0,55,55):add(p.i,x,dot.y,0,0,0,9,9,80,k*48))
      break
    }
    case 'tick':{
      const p=assert(P.find(p=>p.tag==='line'&&p.r>p.l&&p.t<p.b))
      const foot=assert(P.find(q=>q.t===q.b&&q.t===p.b&&q.l<p.l&&q.r>p.l))
      add(p.i,p.l,foot.t,0,0,-(360/Math.PI)*Math.atan2(p.r-p.l,p.b-p.t))
      break
    }
    case 'unlock':{
      const shackle=P.find(p=>p.b<=90&&p.t<50&&p.r-p.l>=70)
      if(shackle)add(shackle.i,x,shackle.b,0,n.endsWith('open')?16:-18)
      else body(x,y,0,0,18)
      break
    }
    case 'sweep':{
      const hand=assert(P.find(p=>p.tag==='polyline'&&p.l<=128&&p.r>=128&&p.t<=128&&p.b>=128||p.tag==='line'&&p.t!==p.b&&p.l!==p.r))
      if(hand.tag==='line')add(hand.i,hand.l,hand.b,0,0,-42)
      else add(hand.i,128,128,0,0,n.includes('counter')?-50:50)
      break
    }
    case 'blink':body(x,y,0,0,0,2,-83);break
    case 'beat':body(x,y,0,0,0,12,12,0,0,2);break
    case 'aim':{
      const last=n.split('-').at(-1),diag=/(up|down)-(left|right)$/.test(n)&&!/(bend|elbow|-u-)/.test(n)
      const dx=last==='left'||/backspace|rewind|skip-back|key-return/.test(n)?-1:last==='right'||/play|forward|sign|export/.test(n)?1:0
      const dy=last==='down'||n.startsWith('download')||diag&&n.includes('down')?1:last==='up'||diag||/upload|eject|navigation/.test(n)?-1:0
      body(x,y,dx*21,dy*21,0,dx||dy?0:-20);break
    }
    case 'turn':{
      const rotor=P.filter(p=>p.b<b-25&&p.r-p.l>120&&p.b-p.t>120)
      if(rotor.length>=2&&P.some(p=>p.t===b)) {
        const hub=bounds(rotor)
        for(const p of rotor)add(p.i,hub.x,hub.y,0,0,48)
      } else body(x,y,0,0,n.includes('counter')?-48:48)
      break
    }
    case 'spread':{
      const d=/-in\b|merge|intersect|unite|magnet/.test(n)?-1:1
      if(m===1)body(x,y,0,0,0,17*d,-9*d)
      else all(byX,(p,k)=>add(p.i,x,y,(p.x-x)*.27*d,(p.y-y)*.27*d,0,8*d,8*d,0,k*15))
      break
    }
    case 'fold':body(l,y,0,0,-3,-21,0);break
    case 'scan':all(byY,(p,k)=>add(p.i,p.x,p.y,13,0,0,-8,0,40,42*k));break
    case 'type':all(byX,(p,k)=>add(p.i,p.x,p.b,0,9,0,0,-12,42,k*39));break
    case 'balance':body(x,y,0,0,13,0,0,0,0,1);break
    case 'stamp':body(x,y,0,9,-6,-16,-16);break
    case 'flash':all((a,b)=>radial(a)-radial(b),(p,k)=>add(p.i,x,y,0,0,0,10,10,56,k*30));break
    case 'focus':body(x,y,0,0,-4,17,17);break
    case 'charge':all(n.includes('vertical')||n.includes('thermo')?(a,b)=>byY(b,a):byX,(p,k)=>add(p.i,p.x,p.b,0,0,0,0,-23,56,k*48));break
    case 'broadcast':all((a,b)=>radial(a)-radial(b),(p,k)=>add(p.i,x,y,0,0,0,14,14,54,k*50));break
    case 'speak':all(byX,(p,k)=>add(p.i,p.x,p.y,0,-14,0,0,7,0,k*45,2));break
    case 'buzz':body(x,y,13,0,6,0,0,0,0,3);break
    case 'press':body(x,y,0,6,0,-13,-15);break
    case 'float':body(x,b,7,-18,6);break
    case 'launch':body(x,y,/tilt|in-flight|takeoff|landing|taxiing|right|launch/.test(n)?23:0,n.includes('landing')?12:/right|in-flight|taxiing/.test(n)?0:-25);break
    case 'roll':body(x,b,22,-4,-3);break
    case 'bounce':body(x,b,0,-26,23,-4,5,0,0,2);break
    case 'sail':body(x,b,12,-8,9,0,0,0,0,1);break
    case 'drop':body(x,b,0,14,0,9,-12);break
    case 'hang':body(x,t,0,0,-12,0,0,0,0,1);break
    case 'nod':body(x,b,0,0,5,2,-13);break
    case 'stride':body(l,b,18,-10,9);break
    case 'strike':body(r,b,0,-5,21);break
    case 'pour':body(l,b,0,0,-17);break
    case 'rise':body(x,b,0,0,3,6,15);break
    case 'draw':body(x,y,16,-11,-8);break
    case 'build':all((a,b)=>byY(b,a),(p,k)=>add(p.i,x,b,0,0,0,0,-13,20,k*29));break
    case 'open':body(x,b,0,-8,0,0,-26);break
    case 'deal':all(byX,(p,k)=>add(p.i,x,b,8,0,12-k*23,0,0,0,k*35));break
    case 'orbit':body(x,y,11,-8,22);break
    case 'still':body(x,y,0,0,0,0,0,50);break
    case 'mark':all(byX,(p,k)=>add(p.i,x,y,0,0,0,0,0,56,k*36));break
    default:throw Error(v)
  }
  if(!tracks.length||!tracks.flat().every(Number.isFinite))throw Error(n)
  return tracks
}
