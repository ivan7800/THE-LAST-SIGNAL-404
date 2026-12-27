const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:800,height:450}})
p.on('pageerror',console.error)
const assert=require('node:assert')
await p.addInitScript(()=>{
 window.requestAnimationFrame=f=>window.tick=f
 window.clips=[]
 const original=HTMLMediaElement.prototype.play
 HTMLMediaElement.prototype.play=function(){if(!clips.includes(this))clips.push(this);return original.call(this)}
})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
await p.evaluate(()=>localStorage.setItem('tls404.2',JSON.stringify([8,20,-4.38,0,0,0])))
await p.reload()
const click=s=>p.getByText(s,{exact:true}).click()
await click('Continuar')
await p.evaluate(()=>onkeydown({code:'KeyE'}))
await click('Memorizar las horas')
await click('Entrar en el recuerdo')
await p.waitForTimeout(1700)
let clips=await p.evaluate(()=>window.clips.map(m=>[m.src.split('/').pop(),m.duration,m.currentTime,m.error?.code]))
console.log(clips)
assert(clips.length===2&&clips.every(c=>c[2]>0&&!c[3]))
await p.locator('#pause').click()
await click('Silenciar')
assert(await p.evaluate(()=>clips.every(m=>m.muted)))
console.log('Audio local y silencio OK')
}finally{await b.close()}
})()
