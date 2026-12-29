import {art,read,names} from './browser.mjs'
import {intent} from './verbs.mjs'
import {rig} from './action.mjs'

export function makePlayer(){
  const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t)
  // A score owns the gesture. Four readings keep its path and change phrasing.
  function pose([accent,tracks],p,gain=1){
    const t=[p,1-(1-p)**2,p*p, p<.55?p/.55:1-(.32*Math.sin(Math.PI*(p-.55)/.45))][accent]
    return tracks.map(([i,x,y,dx=0,dy=0,a=0,sx=0,sy=0,fade=0,lag=0,curve=0])=>{
      const u=Math.min(1,Math.max(0,(t-lag/100)/(1-lag/100)))
      const w=u*Math.PI
      const v=gain*(curve===1?Math.sin(4*w)*(1-u)**1.6*1.23:curve===2?Math.sin(2*w)**2*(1-.46*u):curve===3?Math.sin(8*w)*(1-u)**1.45:Math.sin(w)**2)
      return [i,`translate(${x+dx*v} ${y+dy*v}) rotate(${a*v}) scale(${1+sx*v/100} ${1+sy*v/100}) translate(${-x} ${-y})`,1-fade*Math.abs(v)/100]
    })
  }
  const sized=s=>s.replaceAll('stroke="#000"','stroke="currentColor"').replace('<svg ','<svg width="100%" height="100%" fill="currentColor" style="display:block;overflow:visible" ')
  function rest(el,source){
    el.style.cssText='display:inline-block;position:relative;width:24px;height:24px'
    el.innerHTML=sized(source)
  }
  function activate(el,svgs,plan){
    el.style.isolation='isolate'
    el.innerHTML=svgs.map(sized).join('')
    const layers=[...el.children]
    for(const s of layers)s.style.cssText+=';position:absolute;inset:0;mix-blend-mode:plus-lighter'
    const base=layers[0],parts=[...base.children].slice(1)
    const wrap=(host,els)=>{
      const g=document.createElementNS(host.namespaceURI,'g')
      host.insertBefore(g,els[0]);g.append(...els);return g
    }
    const group=wrap(base,parts)
    const target=plan[1].map(([i])=>i<0?group:wrap(group,[parts[i]]))
    function gesture(p,gain=1){
      pose(plan,p,gain).forEach(([,tr,alpha],i)=>{
        target[i].setAttribute('transform',tr)
        target[i].setAttribute('opacity',alpha)
      })
    }
    function seek(p){
      gesture(Math.min(p/.56,1))
      const d=smooth((p-.56)/.22),f=smooth((p-.78)/.22)
      layers[0].style.opacity=1-d
      layers[1].style.opacity=d-f
      layers[2].style.opacity=f
    }
    seek(0)
    return {seek,gesture}
  }
  return {pose,rest,activate}
}

export async function geometry(page){
  return page.evaluate(rows=>{
    const box=document.createElement('div')
    box.style='position:absolute;visibility:hidden;width:256px'
    box.innerHTML=rows.map(([,s])=>s).join('')
    document.body.append(box)
    const all=[...box.children].map((svg,k)=>{
      if(svg.firstElementChild.outerHTML!=='<rect width="256" height="256" fill="none"></rect>')throw Error(rows[k][0])
      return [...svg.children].slice(1).map((p,i)=>{
        const b=p.getBBox(),matrix=p.transform.baseVal.consolidate()?.matrix
        const points=[0,1].flatMap(dx=>[0,1].map(dy=>new DOMPoint(b.x+dx*b.width,b.y+dy*b.height).matrixTransform(matrix||{})))
        const xs=points.map(p=>p.x),ys=points.map(p=>p.y)
        const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),bot=Math.max(...ys)
        return {key:p.outerHTML,tag:p.tagName,i,l,r,t,b:bot,x:(l+r)/2,y:(t+bot)/2}
      })
    })
    box.remove()
    return all
  },art.map(([n,r])=>[n,r]))
}

// Raster the actual active SVG subtree on transparent film. Tile frames in
// one decode per batch. 3x3 spatial bins retain where the change happened.
export async function films(page,rows,size=24,steps=12,choices=[0,1,2,3],gain=1,artwork=art){
  return page.evaluate(async({art,rows,size:S,steps,choices,gain,src})=>{
    const player=(0,eval)('('+src+')')()
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
    const out=[]
    for(let i=0;i<rows.length;i+=12){
      const sub=rows.slice(i,i+12),sources=[]
      let width
      for(let j=0;j<sub.length;j++){
        const [,r,d,f]=art[i+j],host=document.createElement('span')
        const row=[r]
        for(const a of choices){
          const plan=[a??sub[j][0],sub[j][1]]
          const ic=player.activate(host,[r,d,f],plan)
          for(let k=1;k<steps;k++){
            ic.gesture(k/steps,gain)
            row.push(host.firstElementChild.outerHTML)
          }
        }
        width=row.length
        for(const [k,s]of row.entries()){
          const inner=s.slice(s.indexOf('>')+1,s.lastIndexOf('</svg>'))
          sources.push(`<svg x="${S*k}" y="${S*j}" height="${S}" width="${S}" viewBox="0 0 256 256">${inner}</svg>`)
        }
      }
      canvas.width=width*S;canvas.height=sub.length*S
      const img=new Image()
      img.src=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}">${sources.join('')}</svg>`],{type:'image/svg+xml'}))
      await img.decode();ctx.drawImage(img,0,0);URL.revokeObjectURL(img.src)
      const pix=ctx.getImageData(0,0,canvas.width,canvas.height).data
      for(let j=0;j<sub.length;j++){
        const alpha=(k,p)=>pix[((j*S+Math.floor(p/S))*canvas.width+k*S+p%S)*4+3]
        const mask=Array.from({length:S*S},(_,p)=>alpha(0,p))
        const vectors=choices.map((a,h)=>{
          const trace=[],energy=[]
          for(let k=1;k<steps;k++){
            const bins=Array(9).fill(0)
            for(let p=0;p<S*S;p++){
              const delta=Math.abs(alpha(h*(steps-1)+k,p)-mask[p])
              bins[Math.floor(3*(p%S)/S)+3*Math.floor(3*Math.floor(p/S)/S)]+=delta
            }
            trace.push(...bins);energy.push(bins.reduce((s,v)=>s+v,0)/255)
          }
          const norm=Math.hypot(...trace)
          return {norm,peak:Math.max(...energy),v:trace.map(x=>x/(norm||1))}
        })
        out.push({mask,vectors})
      }
    }
    return out
  },{art:artwork,rows,size,steps,choices,gain,src:makePlayer.toString()})
}
export function graph(samples){
  const cats=Object.fromEntries([...read('vendor/phosphor-core/src/icons.ts').matchAll(/^    name: "([^"]+)",[^]*?figma_category: FigmaCategory\.(\w+)/gm)].map(m=>[m[1],m[2]]))
  const lists=names.map(()=>new Set())
  for(let i=0;i<names.length;i++){
    const cat=cats[names[i]]
    if(!cat)throw Error(names[i])
    const dist=[]
    for(let j=0;j<names.length;j++)if(i!==j&&cat===cats[names[j]]){
      const a=samples[i].mask,b=samples[j].mask
      let common=0,total=0
      for(let k=0;k<a.length;k++){common+=Math.min(a[k],b[k]);total+=Math.max(a[k],b[k])}
      dist.push([j,common/total])
    }
    for(const [j]of dist.sort((a,b)=>b[1]-a[1]).slice(0,4)){
      lists[i].add(j);lists[j].add(i)
    }
  }
  return lists.map(s=>[...s])
}
export function similarity(a,b){let v=0;for(let i=0;i<a.length;i++)v+=a[i]*b[i];return v}
export function choose(samples,neighbors){
  const choice=names.map(()=>0)
  const order=names.map((_,i)=>i).sort((a,b)=>neighbors[b].length-neighbors[a].length)
  const vectors=samples.map(x=>x.vectors.map(y=>y.v))
  // Coordinate descent. Prefer an unaccented reading when it costs little.
  for(let it=0;it<8;it++)for(const i of order){
    const cost=vectors[i].map((v,k)=>{
      let sum=.006*k
      for(const j of neighbors[i])sum+=Math.max(0,similarity(v,vectors[j][choice[j]])-.72)**2
      return sum
    })
    choice[i]=cost.indexOf(Math.min(...cost))
  }
  return choice
}
export async function compile(page){
  const parts=await geometry(page)
  const rows=names.map((n,i)=>[0,rig(n,intent(n),parts[i])])
  const samples=await films(page,rows)
  const neighbors=graph(samples),choice=choose(samples,neighbors)
  const plans=Object.fromEntries(names.map((n,i)=>[n,[choice[i],rows[i][1]]]))
  return {plans,samples,neighbors,choice,parts}
}
