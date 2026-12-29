// Evaluate the frozen choices using the real player and Astra's 11 samples, bins, cosine and graph.
// Invoke one preset and one transition per run. Each tile needs its own clip IDs.
import {run, choice, edges} from './corpus.mjs'
import {choose, similarity, films} from '../astra/score.mjs'
import {loadavg} from 'node:os'
const [preset='plain',transition='hover',mode='body',count='4']=process.argv.slice(2)
const four=count==='4'
await run(async(page,data)=>{
  const start=Date.now()
  const neighbors=data.map(()=>[])
  for(const [i,j] of edges){neighbors[i].push(j);neighbors[j].push(i)}
  const samples=[]
  if(preset==='control')samples.push(...await films(page,data.map(d=>[0,d.tracks])))
  else for(let j=0;j<data.length;j+=84){
    const result=await page.evaluate(async({rows,jOffset,preset,mode,transition,four})=>{
      const S=24, steps=12, out=[], canvas=document.createElement('canvas')
      const ctx=canvas.getContext('2d',{willReadFrequently:true})
      const from=+(transition==='reverse'||transition==='mirror'||transition==='filled'),to=+(transition==='forward'||transition==='filled')
      // Fixture-only repair of the stage.mjs crash. The heel has group tracks only.
      for(const d of rows)if(mode==='body'&&d.name==='high-heel')d.svg[0]=d.svg[0].replace('<rect width="256" height="256" fill="#a0a0a0" opacity="0"/>','')
      // Simulate the resolved values directly. There is no CSS reader yet.
      for(let i=0;i<rows.length;i+=12){
        const tiles=[], batch=rows.slice(i,i+12)
        const width=(four?4:1)*(steps-1)+1
        for(const [y,d] of batch.entries()){
          let col=0
          const push=svg=>tiles.push('<svg x="'+S*col+++'" y="'+S*y+'" height="24" width="24" viewBox="0 0 256 256">'+svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>')).replace(/g[0-9]+[tsk]\b/g,s=>s+'f'+tiles.length)+'</svg>')
          push(d.svg[from*2])
          for(const reading of four?[0,1,2,3]:[d.reading]){
            const h=document.createElement('span'), g=new Glyph(h,{...d,reading},preset)
            g.mode=mode;g.from=transition==='mirror'?0:from;g.fill=transition==='mirror'?1:to;g.mount()
            for(let k=1;k<steps;k++){
              // At the same wall times across a toolbar, every other name overrides tempo.
              const tempo=transition==='mixed'&&(jOffset+i+y)%2===1?1.4:1
              g.paint(transition==='mirror'?1-k/steps:Math.min(1,tempo*k/steps))
              push(h.firstElementChild.outerHTML)
            }
          }
        }
        canvas.width=width*S;canvas.height=batch.length*S
        const img=new Image()
        img.src=URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="'+canvas.width+'" height="'+canvas.height+'">'+tiles.join('')+'</svg>'],{type:'image/svg+xml'}))
        await img.decode();ctx.drawImage(img,0,0);URL.revokeObjectURL(img.src)
        const px=ctx.getImageData(0,0,canvas.width,canvas.height).data
        for(const [y,d] of batch.entries()){
          const vectors=[]
          for(let a=0;a<(four?4:1);a++){
            const trace=[], energy=[]
            for(let k=1;k<steps;k++){
              const bins=Array(9).fill(0)
              for(let h=0;h<S;h++)for(let w=0;w<S;w++){
                const start=((y*S+h)*canvas.width+w)*4+3
                bins[3*(h>>3)+(w>>3)]+=Math.abs(px[start]-px[start+4*S*(a*(steps-1)+k)])
              }
              trace.push(...bins);energy.push(bins.reduce((n,x)=>n+x,0)/255)
            }
            const norm=Math.hypot(...trace)
            vectors.push({v:trace.map(x=>x/(norm||1)),peak:Math.max(...energy)})
          }
          out.push({vectors})
        }
      }
      return out
    },{rows:data.slice(j,j+84),jOffset:j,mode,preset,transition,four})
    samples.push(...result)
  }
  function tally(c){
    const V=samples.map((s,i)=>s.vectors[c[i]])
    const near=edges.filter(([i,j])=>similarity(V[i].v,V[j].v)>=.95)
    return {near:near.length,zero:V.filter(v=>v.peak===0).length,under1:V.filter(v=>v.peak<1).length,example:near.slice(0,3).map(e=>e.map(i=>data[i].name).join('/'))}
  }
  const zeros=choice.map(()=>0), recast=four?choose(samples,neighbors):null
  console.log({preset,transition,mode,samples:samples.length,single:four?tally(zeros):null,frozen:tally(four?choice:zeros),recast:four?tally(recast):null,changed:recast?.filter((a,i)=>a!==choice[i]).length,seconds:(Date.now()-start)/1000,load:loadavg()})
})
