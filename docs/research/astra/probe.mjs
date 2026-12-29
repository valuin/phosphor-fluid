import {art,browser,names,digest,read} from './browser.mjs'
import {intent,vocabulary,audit} from './verbs.mjs'
import {rig} from './action.mjs'
import {compile,films,makePlayer,similarity,choose} from './score.mjs'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const quant=(xs,q)=>xs.slice().sort((a,b)=>a-b)[Math.ceil(q*xs.length)-1]
const dist=xs=>[Math.min(...xs),quant(xs,.5),quant(xs,.95),Math.max(...xs)].map(x=>+x.toFixed(4))
let seed=43
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function shuffle(a){
  const x=a.slice()
  for(let i=x.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}
  return x
}
function test(samples,neighbors,choice){
  const edges=neighbors.flatMap((js,i)=>js.filter(j=>i<j).map(j=>[i,j]))
  const distances=edges.map(([i,j])=>samples[i].vectors.map(a=>samples[j].vectors.map(b=>similarity(a.v,b.v))))
  const measures=assignment=>edges.map(([i,j],k)=>distances[k][assignment[i]][assignment[j]])
  const count=xs=>xs.filter(x=>x>=.95).length
  const shuffled=Array.from({length:100},()=>count(measures(shuffle(choice))))
  const chosen=measures(choice),straight=measures(choice.map(()=>0))
  console.log('pairs',edges.length,'>=.95 straight, shuffled [min median p95 max], solved',count(straight),dist(shuffled),count(chosen),'straight/solved cosine',dist(straight),dist(chosen))
  console.log('>=.90',straight.filter(x=>x>=.9).length,chosen.filter(x=>x>=.9).length,'nearest collisions',
    chosen.map((d,i)=>[d,...edges[i].map(x=>names[x])]).sort(([a],[b])=>b-a).slice(0,5))
  // Ignore rhythm completely, to expose the ceiling of this particular solve.
  const spatial=samples.map(s=>s.vectors.map(({v})=>{
    const bins=Array(9).fill(0)
    v.forEach((value,k)=>bins[k%9]+=value)
    return bins.map(b=>b/(Math.hypot(...bins)||1))
  }))
  const ignoreTime=a=>count(edges.map(([i,j])=>similarity(spatial[i][a[i]],spatial[j][a[j]])))
  console.log('spatial only',ignoreTime(choice.map(()=>0)),ignoreTime(choice))
  const peak=samples.map((s,i)=>s.vectors[choice[i]].peak)
  console.log('peak alpha px [min median p95 max]',dist(peak),'weakest',names[peak.indexOf(Math.min(...peak))])
}
// A separate, paired RGB screenshot comparison. Keep absolute coordinates
// identical and render official SVG using its own root, in currentColor.
async function endpoints(page){
  const shots=[]
  await page.setViewportSize({width:1152,height:768})
  for(const color of ['black','#234abc'])for(const w of [1,2,3]){
    await page.evaluate(({rows,src,color})=>{
      const player=(0,eval)('('+src+')')()
      document.body.style='margin:0;color:#234abc;background:#f7f0e8;fill:currentColor;display:grid;grid-template-columns:repeat(48,24px);grid-auto-rows:24px'
      document.body.style.color=color
      document.body.replaceChildren(...rows.map(s=>{
        const el=document.createElement('span')
        el.innerHTML=s.replaceAll('stroke="#000"','stroke="'+color+'"').replace('<svg ','<svg style="display:block;overflow:visible" width="24" height="24" ')
        return el
      }))
      window.install=()=>rows.forEach((s,i)=>player.rest(document.body.children[i],s))
    },{color,rows:art.map(x=>x[w]),src:makePlayer.toString()})
    const before=await page.screenshot()
    await page.evaluate(()=>install())
    const after=await page.screenshot()
    shots.push([color,w,digest(before),before.equals(after)])
    assert(before.equals(after),'rest '+w)
  }
  console.log('PNG equality',shots)
}
async function sheet(page,plans){
  const examples=['bell','trash','wifi-high','metronome','paper-plane-tilt','check','clock','lock','acorn','windmill']
  await page.setViewportSize({width:960,height:800})
  await page.evaluate(({art,plans,src})=>{
    const player=(0,eval)('('+src+')')()
    document.body.style='margin:0;color:#172133;background:white;display:grid;grid-template-columns:repeat(12,80px);grid-auto-rows:80px;place-items:center'
    document.body.replaceChildren()
    for(const [name,...svgs]of art)for(const p of [0,.05,.10,.16,.22,.29,.36,.44,.53,.68,.78,1]){
      const el=document.createElement('span');document.body.append(el)
      player.rest(el,svgs[0]);el.style.width=el.style.height='60px'
      player.activate(el,svgs,plans[name]).seek(p)
    }
  },{art:examples.map(n=>art[names.indexOf(n)]),plans,src:makePlayer.toString()})
  await page.screenshot({path:'sheet.png'})
}
await browser(async page=>{
  audit(names)
  const {plans,parts,samples,choice,neighbors}=await compile(page)
  console.log('plans',digest(JSON.stringify(plans)),names.length,'verbs',new Set(names.map(intent)).size,'family words',vocabulary.trim().split('\n').reduce((s,line)=>s+line.split(' ').length-1,0))
  console.log('one part',parts.filter(p=>p.length===1).length,'local tracks',names.filter(n=>plans[n][1].some(([i])=>i>=0)).length,'choices',[0,1,2,3].map(a=>choice.filter(c=>c===a).length))
  for(const n of ['bell','trash','wifi-high','metronome','acorn','check','clock','lock']) console.log(n,JSON.stringify(plans[n]))
  let unstable=[]
  for(const [i,n]of names.entries()){
    const reversed=[...parts[i]].reverse().map((p,i)=>({...p,i}))
    const canonical=(tracks,pp)=>tracks.map(([i,...rest])=>JSON.stringify([i===-1?null:((({i,...p})=>p)(pp[i])),...rest])).sort().join()
    if(canonical(rig(n,intent(n),reversed),reversed)!==canonical(plans[n][1],parts[i]))unstable.push(n)
  }
  console.log('reordering mismatches',unstable.length,unstable.slice(0,15))
  for(const [label,list]of Object.entries({motion:names.map(n=>plans[n]),regular:art.map(x=>x[1]),total:art.map(([n,...s])=>[n,...s,plans[n]])})){
    const bytes=list.map(x=>JSON.stringify(x))
    console.log(label,'raw',dist(bytes.map(x=>Buffer.byteLength(x))),'gzip separately',dist(bytes.map(x=>gzipSync(x).length)),'pack',gzipSync(JSON.stringify(list)).length)
  }
  console.log('shared probe runtime source gz',gzipSync(makePlayer.toString()).length)
  console.log('fit 24px 11 times');test(samples,neighbors,choice)
  console.log('cross-check 16px 16 times')
  const small=await films(page,Object.values(plans),16,17)
  test(small,neighbors,choice)
  const hard=JSON.parse(read('prototype/tools/audit.json'))
  for(const [k,pick]of Object.entries({single:i=>parts[i].length===1,divergent:i=>hard[names[i]]<.6})){
    const peaks=small.map((s,i)=>s.vectors[choice[i]].peak).filter((_,i)=>pick(i))
    console.log(k,peaks.length,dist(peaks))
  }
  console.log('quiet, gain .6 and no echo, refit')
  const quiet=await films(page,Object.values(plans),24,12,[0,1,2],.6)
  const lighter=choose(quiet,neighbors)
  test(quiet,neighbors,lighter)
  console.log('different readings',choice.filter((v,i)=>v!==lighter[i]).length)
  await endpoints(page)
  if(process.argv.includes('--sheet'))await sheet(page,plans)
})
