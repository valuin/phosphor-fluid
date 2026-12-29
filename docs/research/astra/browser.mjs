import {homedir} from 'node:os'
import {readFileSync, readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const core = process.env.PW_CORE || homedir()+'/.bun/install/cache/playwright-core@1.66.1@@@1/index.mjs'
const {chromium} = await import(core)
export const root = new URL('../../../', import.meta.url)
export const read = f=>readFileSync(new URL(f,root),'utf8')
export const raw = (name,w)=>read('vendor/phosphor-core/raw/'+w+'/'+name+(w==='regular'?'':'-'+w)+'.svg').trim()
export const names = readdirSync(new URL('vendor/phosphor-core/raw/regular/',root)).filter(x=>x.endsWith('.svg')).map(x=>x.slice(0,-4)).sort()
export const art = names.map(n=>[n,...['regular','duotone','fill'].map(w=>raw(n,w))])
export const digest = x=>createHash('sha256').update(x).digest('hex')
export async function browser(fn){
  const executablePath=process.env.AGENT_BROWSER_EXECUTABLE_PATH
  if(!executablePath) throw Error('AGENT_BROWSER_EXECUTABLE_PATH required')
  const b=await chromium.launch({executablePath,headless:true})
  try {
    console.log('Control artifact:',digest(read('prototype/demo.html')), 'art',digest(JSON.stringify(art)),b.version(),process.version,process.arch)
    const p=await b.newPage({viewport:{width:1080,height:840}})
    p.on('pageerror',e=>console.error(e))
    await fn(p)
  } finally { await b.close() }
}
