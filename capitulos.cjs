const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:960,height:540},hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;window.timer=0;performance.now=()=>window.timer})
  await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
  const tap=s=>p.getByText(s,{exact:true}).tap({timeout:7000})
  async function frame(name){
   await p.evaluate(()=>{timer+=1800;tick(timer)})
   if(process.env.CAPTURE)await p.screenshot({path:'../intro-'+name+'.jpg'})
  }
  await frame('home');await tap('Nueva partida')
  for(const name of ['prologueMine','prologueWard','prologueCall']){
   await frame(name)
   assert.equal(await p.locator('main').getAttribute('data-camera'),name)
   await tap(name==='prologueCall'?'Empezar turno':'Siguiente')
  }
  await tap('Levantarme')
  const original=await p.evaluate(()=>{
   localStorage.setItem('tls404.2.previous',localStorage.getItem('tls404.2'))
   return localStorage.getItem('tls404.2')
  })
  await p.reload()
  for(const [width,height] of [[390,844],[844,390],[1280,720]]){
   await p.setViewportSize({width,height})
   await p.evaluate(()=>dispatchEvent(new Event('resize')))
   await frame(width)
   assert(await p.locator('main').evaluate(el=>el.scrollHeight<=el.clientHeight+1))
  }
  await tap('Capítulos');await frame('chapters')
  for(const [i,stage] of [0,7,13,9,19,22,25,12].entries()){
   await p.locator('main button').filter({hasText:new RegExp('^0'+(i+1))}).tap()
   await tap('Jugar capítulo');await frame('chapter'+stage)
   const saved=await p.evaluate(()=>['tls404.2','tls404.2.previous','tls404.2.replay'].map(k=>localStorage.getItem(k)))
   assert.equal(saved[0],original);assert.equal(saved[1],original)
   assert.equal(JSON.parse(saved[2])[0],stage)
   await p.locator('#pause').tap();await tap('Menú');await tap('Capítulos')
  }
  await p.reload();await tap('Capítulos');await tap('Retomar repetición');await frame('resume')
  assert.match(await p.locator('header').innerText(),/29 \/ 29/)
  await p.reload();await tap('Continuar');await frame('primary')
  assert.match(await p.locator('header').innerText(),/^1 \/ 29/)
  assert.deepEqual(errors,[])
  console.log('Prólogo, menú adaptable, 8 capítulos, reanudación, campaña y copia intactas OK')
 }finally{await b.close()}
})()
