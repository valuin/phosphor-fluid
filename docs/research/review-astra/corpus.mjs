import { browser, names, art, read, digest } from '../astra/browser.mjs'
import { geometry } from '../astra/score.mjs'
import { vocabulary, intent } from '../astra/verbs.mjs'
import { rig } from '../astra/action.mjs'
import { cubics, elements } from '../../../prototype2/cubics.mjs'
import { gzipSync } from 'node:zlib'
import { loadavg } from 'node:os'
import { pathToFileURL } from 'node:url'

export const {choice,edges}=JSON.parse(read('bench/body-none.json'))
const M=JSON.parse(read('bench/modes2.json'))
const player=read('prototype2/player.js')
export async function run(fn){
  console.log('Control artifact: prototype2/player.js',digest(player),'cast',digest(read('bench/body-none.json')),'load',loadavg())
  await browser(async page=>{
    await page.addScriptTag({content:player+';window.Glyph=Glyph;window.presets=CHARACTER'})
    const parts=await geometry(page)
    const data=names.map((n,i)=>({
      name:n,verb:intent(n),svg:art[i].slice(1).map(s=>s.replace('<svg ','<svg fill="currentColor" ')),
      geo:[2,1,3].flatMap(w=>elements(art[i][w]).map(cubics)),
      tracks:rig(n,intent(n),parts[i]), reading:choice[i],
      body:{freq:M[n].freq.slice(0,3),c3:M[n].c3.slice(0,3)}
    }))
    await fn(page,data,parts)
  })
}
export function draw(data) {
  let x=20261229
  const pool=data.slice()
  return Array.from({length:60},()=>pool.splice(Math.floor(pool.length*(x=x*16807%2147483647)/2147483647),1)[0])
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)await run(async(page,data,parts)=>{
  const roots=vocabulary.trim().split('\n').flatMap(r=>r.split(' ').slice(1))
  const family=n=>intent(n)==='mark'?'*logo':roots.filter(s=>n===s||n.startsWith(s+'-')).sort((a,b)=>b.length-a.length)[0]
  const counts=Object.groupBy(names,family)
  const redundant=roots.filter(s=>roots.some(t=>s.startsWith(t+'-'))&&intent(s)===intent(s.split('-').slice(0,-1).join('-')))
  // These names return tracks before the verb switch even for a nonexistent verb.
  const bypass=names.filter((n,i)=>{
    try{rig(n,'__unassigned__',parts[i]);return true}
    catch(e){if(e.message!=='__unassigned__')throw e;return false}
  })
  const byVerb=Object.groupBy(data,d=>d.verb)
  const identical=Object.values(Object.groupBy(data,d=>JSON.stringify([d.reading,d.tracks]))).filter(g=>g.length>1).sort((a,b)=>b.length-a.length)
  const same=(a,b)=>JSON.stringify([a.reading,a.tracks])===JSON.stringify([b.reading,b.tracks])
  const hidden=d=>d.tracks.every(([i])=>i>=0)
  const still=d=>d.tracks.every(t=>t[0]<0&&!t.slice(3,8).some(Boolean))
  console.log({bypass:bypass.length,roots:roots.length,single:roots.filter(r=>counts[r]?.length===1).length,unused:roots.filter(r=>!counts[r]),redundant,
    logos:counts['*logo'].length,verbs:Object.keys(byVerb).length,whole:data.filter(d=>d.tracks.every(([i])=>i<0)).length,
    hidden:data.filter(hidden).length,still:data.filter(still).map(d=>d.name),identical:identical.flat().length,
    identicalEdges:edges.filter(([i,j])=>same(data[i],data[j])).length,example:identical[0].map(d=>d.name),
    transformed:data.filter(d=>d.svg.some(s=>s.includes('transform='))).length})
  for(const key of ['body','geo','tracks'])console.log(key,'gzip bytes per icon',gzipSync(JSON.stringify(data.map(d=>d[key]))).length/data.length)
  console.log(Object.entries(byVerb).map(([v,a])=>v+' '+a.length).join(', '))
  // One reviewer's judgments of the seven plain gesture frames. Renaming a
  // verb to a smaller vocabulary alone does not count as a wrong intention.
  const replace={
    'chart-line':'draw the series, leave the axes',
    racquet:'strike around grip',
    'hand-soap':'press pump',
    'sliders-horizontal':'slide knobs on rails',
    'flag-pennant':'flow from fixed pole',
    pizza:'lift slice as one, keep toppings attached (rise)',
    'tea-bag':'dip from string (drop)',
    'cell-signal-none':'fade remaining dot',
    sliders:'slide knobs on rails',
    'cell-signal-slash':'fade signal behind fixed slash',
    'not-member-of':'draw exclusion slash',
    'text-outdent':'slide indented lines left',
    'article-ny-times':'scan rows',
    'presentation-chart':'charge chart bars',
    'identification-card':'scan card',
    'link-simple-horizontal':'join at center',
    pipe:'flow around elbow'
  }
  const binding={
    'lock-open':'avoid closing on unlock',
    'arrow-line-up':'keep stop fixed',
    'folder-star':'effective stamp is right, declare it',
    'caret-line-down':'keep stop fixed',
    'number-circle-seven':'effective stamp is right, declare it',
    pinwheel:'fix stick',
    archive:'hinge lid',
    'file-html':'declare effective type',
    footprints:'alternate soles',
    'folder-simple-star':'declare effective stamp',
    'person-simple-run':'oppose limbs',
    'battery-full':'fix case, sequence cells'
  }
  for(const n of [...Object.keys(replace),...Object.keys(binding)])if(!draw(data).some(d=>d.name===n))throw Error('sample drift: '+n)
  const sample=draw(data)
  console.log({replace:Object.keys(replace).length,binding:Object.keys(binding).length})
  for(const [i,d] of sample.entries())console.log(i+1,d.name,d.verb,replace[d.name]?'change '+replace[d.name]:binding[d.name]?'rig '+binding[d.name]:'accept',d.reading,JSON.stringify(d.tracks))
  if(process.argv.includes('--sheet')){
    await page.setViewportSize({width:1100,height:1900})
    await page.evaluate(sample=>{
      document.body.style='display:grid;grid-template-columns:1fr 1fr;font:14px system-ui'
      for(const d of sample){
        const row=document.createElement('div')
        row.style='height:62px;display:flex;align-items:center;gap:6px'
        row.innerHTML='<div style="width:180px">'+d.name+'<br>'+d.verb+'</div>'
        document.body.append(row)
        for(const t of [0,.12,.24,.38,.5,.67,.85]){
          const h=document.createElement('span');row.append(h);h.style='width:42px;height:42px'
          const g=new Glyph(h,d,'plain');g.mode='act'
          g.still(t*(d.tracks.some(([i])=>i>=0)?.64:1),0)
        }
      }
    },draw(data))
    console.log('IMAGE='+ (await page.screenshot()).toString('base64'))
  }
})
