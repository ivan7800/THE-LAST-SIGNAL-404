const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:800,height:450}})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  await p.addInitScript(()=>{
   window.requestAnimationFrame=f=>window.tick=f;window.t=100
   WebGL2RenderingContext.prototype.drawElements=()=>{}
   window.sources=[]
   const make=AudioContext.prototype.createPanner
   AudioContext.prototype.createPanner=function(){const source=make.call(this);sources.push(source);return source}
  })
  await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
  const click=label=>p.getByText(label,{exact:true}).click({timeout:8000})
  const frames=n=>p.evaluate(n=>{for(let i=0;i<n;i++)tick(t+=60)},n)
  const seed=async yaw=>{
   await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[22,110,1.35,yaw,0,1,false,true,{full:true,ticket:'Pau',entries:{},elapsed:0}])
   await p.reload();await click('Continuar');await frames(1)
   return p.evaluate(()=>sources[0].positionX.value)
  }
  assert((await seed(Math.PI))>0)
  assert((await seed(0))<0)
  await p.evaluate(()=>onkeydown({code:'KeyE'}))
  await click('Abrir y correr');await frames(3)
  await p.evaluate(()=>onkeydown({code:'KeyP'}))
  await frames(50);await click('Seguir');await frames(1)
  assert.equal(await p.locator('#hud').evaluate(el=>el.hidden),false)
  await frames(36);await click('Reintentar');await frames(2)
  assert.equal(await p.locator('#hud').evaluate(el=>el.hidden),false)
  await frames(38);await click('Cruzar sin persecución')
  const s=await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2')))
  assert.equal(s[0],24);assert.equal(s[8].ticket,'Pau')
  await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[23,110,-16,0,0,1,false,true,{full:true,ticket:'Pau',entries:{},elapsed:0}])
  await p.reload()
  await click('Continuar')
  const counts=await p.evaluate(()=>{
   let time=0
   performance.now=()=>time
   onkeydown({code:'KeyE'})
   return [0,750,780,1500].map(ms=>{time=ms;tick(t+=60);return sources.length})
  })
  assert.deepEqual(counts,[0,0,1,1])
  console.log('Golpe único al cerrar la reja OK')
  assert.deepEqual(errors,[])
  console.log('Drenaje, orientación del audio HRTF, pausa, captura, reintento y cruce asistido OK')
 }finally{await b.close()}
})()
