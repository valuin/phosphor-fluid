// Research-only. Decide if four simultaneous 24px weight transitions in an
// already mounted React grid fit p95 <2ms JS/frame, no idle updates and
// p95 frame gaps <20ms over 3 x 96 frames. No Android, input or GPU inference.
// Compare owner stages only. Choreography differs. Official rest is a hard gate.
import {browser,root,art,read,digest} from './browser.mjs'
import {readFileSync} from 'node:fs'
import {homedir,loadavg} from 'node:os'
const cache=process.env.BUN_CACHE || homedir()+'/.bun/install/cache/'
const libs=['scheduler','react','react-dom','react-dom-client'].map((name,i)=>{
  const dir=(i===0?'scheduler@0.28.0':(i===1?'react':'react-dom')+'@19.3.1')+'@@@1'
  const js=readFileSync(cache+dir+'/cjs/'+name+'.production.js','utf8')
  return `(function(exports,require){${js}\n})(window.libs['${name}']={}, name=>window.libs[name]);`
}).join('\n')
const active=['bell','trash','wifi-high','check']
const pool=active.concat(art.map(x=>x[0]).filter(n=>!active.includes(n))).slice(0,1000)
const fixtures=pool.map(n=>art.find(x=>x[0]===n))
const control=process.argv.includes('--control')
const traces=[]
await browser(async page=>{
  console.log(new Date(),loadavg())
  await page.goto(new URL('prototype/demo.html',root).href)
  await page.evaluate(()=>{document.body.replaceChildren();document.head.replaceChildren()})
  await page.addScriptTag({content:'window.libs={};'+libs})
  if(!control){
    const {compile,makePlayer}=await import('./score.mjs')
    const {plans}=await compile(page)
    await page.evaluate(({src,plans})=>{window.make=(0,eval)('('+src+')')();window.plans=plans},{src:makePlayer.toString(),plans})
  }
  await page.evaluate(rows=>{
    const parts=s=>[...s.matchAll(/<(?:path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*\/>/g)].map(m=>m[0]).filter(e=>!e.includes('width="256" height="256"'))
    window.fixtures=rows.map(([name,r,d,f])=>({name,r,d,f,def:TUNED[name]||AUTO[name]||{motion:'pop',wipe:{kind:'up'},outline:parts(r).map(e=>['',e]),solid:parts(f).map(e=>['',e]),tone:parts(d).filter(e=>e.includes('opacity="0.2"')).map(e=>['',e.replace(' opacity="0.2"','')])}}))
    const {react:R,'react-dom-client':client,'react-dom':dom}=libs
    window.mount=(count,mode)=>{
      const div=document.createElement('div')
      div.style='display:grid;grid-template-columns:repeat(40,24px);grid-auto-rows:24px'
      document.body.append(div)
      const app=client.createRoot(div)
      window.icons=[]
      const start=performance.now()
      dom.flushSync(()=>app.render(fixtures.slice(0,count).map(({name,r,d,f,def},i)=>R.createElement('span',{key:name,ref:el=>{
        if(!el)return
        if(mode==='demo'){const ic=createIcon(def,{size:24});el.append(ic.svg);icons[i]=ic}
        else make.rest(el,r)
      }}))))
      const mount=performance.now()-start
      div.getBoundingClientRect()
      const settled=performance.now()
      const nodes=div.querySelectorAll('*').length
      if(mode==='score')fixtures.slice(0,4).forEach(({name,r,d,f},i)=>{icons[i]=make.activate(div.children[i],[r,d,f],plans[name])})
      const activate=performance.now()-settled
      window.dispose=()=>{app.unmount();div.remove();window.icons=[]}
      return {nodes,mount,activate,activeNodes:div.querySelectorAll('*').length-nodes}
    }
    window.runFrames=async count=>{
      const cpu=[],gaps=[]
      let last
      for(let i=0;i<=count;i++){
        const time=await new Promise(requestAnimationFrame)
        if(i)gaps.push(time-last)
        last=time
        if(i===count)break
        const start=performance.now()
        const p=1-Math.abs((i%96)/48-1)
        for(let j=0;j<4;j++)icons[j].seek(p)
        cpu.push(performance.now()-start)
      }
      return {cpu,gaps}
    }
  },fixtures)
  const session=await page.context().newCDPSession(page)
  await session.send('Performance.enable')
  const sample=async()=>Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]))
  for(const count of [200,1000])for(let pass=0;pass<3;pass++)for(const mode of control?['demo']:pass%2?['score','demo']:['demo','score']){
    const info=await page.evaluate(([c,m])=>mount(c,m),[count,mode])
    await page.evaluate(()=>runFrames(12))
    const before=await sample()
    const {cpu,gaps}=await page.evaluate(()=>runFrames(96))
    const after=await sample()
    await page.evaluate(()=>dispose())
    const perFrame=k=>+(1000*(after[k]-before[k])/96).toFixed(3)
    const sorted=x=>[...x].sort((a,b)=>a-b)[91]
    console.log({count,mode,pass,...info,js95:sorted(cpu),gap95:sorted(gaps),task:perFrame('TaskDuration'),script:perFrame('ScriptDuration'),layout:perFrame('LayoutDuration'),style:perFrame('RecalcStyleDuration')})
    traces.push({count,mode,pass,info,cpu,gaps,before,after})
  }
  console.log('harness',digest(read('docs/research/astra/bench.mjs')),loadavg())
  if(process.argv.includes('--raw'))console.log(JSON.stringify(traces))
})
