// Ablation: can family differences improve WHERE motion happens?
// Keep the base verb. Limit it to the strokes that distinguish a sibling.
// This experiment deliberately excludes hand-constrained mechanisms.
import {art,browser,names} from './browser.mjs'
import {intent} from './verbs.mjs'
import {compile,films,similarity} from './score.mjs'

const eligible=new Set('stamp press speak buzz nod fold type float flash focus open deal aim drop hang'.split(' '))
function option(i,parts,tracks){
  const n=names[i]
  if(tracks.length!==1||tracks[0][0]!==-1||!eligible.has(intent(n)))return
  const family=n.split('-')[0],p=parts[i]
  let best
  for(let j=0;j<parts.length;j++){
    if(i===j||names[j].split('-')[0]!==family)continue
    const keys=new Set(parts[j].map(q=>q.key))
    const mark=p.filter(q=>!keys.has(q.key))
    if(mark.length===p.length||mark.length===0)continue
    if(!best||mark.length<best.length)best=mark
  }
  if(!best) return
  // Conservative closure: a shared shaft intersecting a new arrowhead
  // travels with it. Abstain if this swallows the whole drawing.
  const near=(a,b)=>a.r+2>=b.l&&a.l-2<=b.r&&a.b+2>=b.t&&a.t-2<=b.b
  for(let last=0;last!==best.length;){
    last=best.length
    best=p.filter(a=>best.some(b=>near(a,b)))
  }
  if(best.length===p.length)return
  const l=Math.min(...best.map(p=>p.l)),r=Math.max(...best.map(p=>p.r))
  const t=Math.min(...best.map(p=>p.t)),b=Math.max(...best.map(p=>p.b))
  if(Math.max(r-l,b-t)>150)return
  return best.map(p=>[p.i,Math.round((l+r)/2),Math.round((t+b)/2),...tracks[0].slice(3)])
}
const spatial=v=>{
  const bins=Array(9).fill(0)
  v.forEach((x,i)=>bins[i%9]+=x)
  return bins.map(x=>x/(Math.hypot(...bins)||1))
}
function compare(a,b,choice,neighbors,take){
  const who=take.map((yes,i)=>(yes?b:a)[i].vectors[choice[i]].v)
  const where=who.map(spatial)
  let timed=0,space=0
  for(let i=0;i<names.length;i++)for(const j of neighbors[i])if(j>i){
    timed+=similarity(who[i],who[j])>=.95
    space+=similarity(where[i],where[j])>=.95
  }
  return {timed,space}
}
await browser(async page=>{
  const {plans,samples,neighbors,choice,parts}=await compile(page)
  const alt=names.map((n,i)=>option(i,parts,plans[n][1]))
  const subset=alt.flatMap((x,i)=>x?[i]:[])
  const rows=subset.map(i=>[choice[i],alt[i]])
  const other=samples.slice()
  const read=await films(page,rows,24,12,[null],1,subset.map(i=>art[i]))
  subset.forEach((i,k)=>other[i]={vectors:{[choice[i]]:read[k].vectors[0]}})
  const take=names.map(()=>false)
  const who=i=>(take[i]?other:samples)[i].vectors[choice[i]]
  function cost(i,value){
    take[i]=value
    const a=who(i)
    if(value&&a.peak<5)return 1e6
    return neighbors[i].reduce((s,j)=>{
      const b=who(j)
      return s+Math.max(0,similarity(a.v,b.v)-.9)**2*5+Math.max(0,similarity(spatial(a.v),spatial(b.v))-.9)**2
    },value ? .001 : 0)
  }
  const before=compare(samples,other,choice,neighbors,take)
  for(let pass=0;pass<5;pass++)for(const i of subset){
    const yes=cost(i,true),no=cost(i,false)
    take[i]=yes<no
  }
  console.log({eligible:subset.length,before,after:compare(samples,other,choice,neighbors,take),selected:names.filter((_,i)=>take[i]).length})
  console.log(names.filter((_,i)=>take[i]).join(' '))
  for(const n of ['phone-incoming','phone-plus','user-circle-check','user-minus','cloud-arrow-down'])console.log(n,take[names.indexOf(n)],alt[names.indexOf(n)])
})
