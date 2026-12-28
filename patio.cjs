const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;window.timer=0;performance.now=()=>window.timer})
  await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
  const tap=s=>p.getByText(s,{exact:true}).tap({timeout:8000})
  async function frame(name){
   await p.evaluate(()=>{timer+=950;tick(timer)})
   if(process.env.CAPTURE)await p.screenshot({path:'../patio'+name+'.jpg'})
  }
  async function load(stage,x,z,yaw,extra={}){
   await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,x,z,yaw,0,1,false,true,{full:true,entries:{},elapsed:0,...extra}])
   await p.reload();await tap('Continuar');await frame(stage)
  }
  await load(29,210,7,0)
  await load(31,204,-2,0,{eastFirst:true})
  assert.match(await p.locator('header').innerText(),/Oeste/)
  await load(32,214,5.9,0);await tap('Usar');await frame('shore')
  assert.equal(await p.locator('main').getAttribute('data-camera'),'shore')
  await tap('Preguntar por la foto');await tap('Que lo conserve')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2'))[8].rainTalk),2)
  await load(34,210,-5.1,Math.PI);await tap('Usar');await tap('Sellar el depósito')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2'))[8].drained),false)
  await load(35,214,-5,2.52,{drained:true})
  await load(12,0,4.8,0,{elapsed:65000,byAct:{7:65000}})
  await tap('II');await tap('Tiempos')
  const text=await p.locator('main p').innerText()
  assert.match(text,/La llamada.*1 min/);assert.doesNotMatch(text,/patio de la lluvia/i)
  assert.deepEqual(errors,[])
  console.log('Patio, visita este primero, diálogo, depósito y migración del último capítulo OK')
 }finally{await b.close()}
})()
