import { run } from './corpus.mjs'
await run(async(page,data)=>{
  const errors=[],misaligned=[]
  for(let k=0;k<data.length;k+=100){
    const r=await page.evaluate(rows=>{
      const errors=[],misaligned=[]
      for(const d of rows){
        const h=document.createElement('span'),g=new Glyph(h,d,'plain')
        try{g.still(.32,1)}catch(e){errors.push([d.name,e.message])}
        const shapes=[1,0,2].map(i=>(d.svg[i].replace(/<rect width="256" height="256" fill="none"\/>/g,'').match(/<(?:path|circle|rect|line|polyline|polygon|ellipse)\b/g)||[]).length)
        if(shapes.reduce((a,b)=>a+b,0)!==d.geo.length)misaligned.push([d.name,shapes,d.geo.length])
      }
      return {errors,misaligned}
    },data.slice(k,k+100))
    errors.push(...r.errors);misaligned.push(...r.misaligned)
  }
  console.log(JSON.stringify({errors,misaligned}))
})
