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
   if(process.env.CAPTURE)await p.screenshot({path:'../retorno'+name+'.jpg'})
  }
  async function load(stage,x,z,yaw,extra={}){
   await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,x,z,yaw,0,1,false,true,{full:true,entries:{},elapsed:0,...extra}])
   await p.reload();await tap('Continuar');await frame(stage)
  }
  for(const drained of [true,false]){
   await load(12,0,-6.5,.9,{returnPart:1,drained})
   assert.match(await p.locator('header').innerText(),/1\/3/)
   await frame(drained?'mud':'water')
   await tap('Usar')
   assert.match(await p.locator('main p').innerText(),drained?/junco/:/polilla/)
   await tap('Seguir la voz')
   await p.reload();await tap('Continuar');await frame('reload')
   assert.match(await p.locator('header').innerText(),/2\/3/)
  }
  await load(12,0,-10.7,0,{returnPart:2,drained:true})
  await frame('men')
  await load(12,0,4.8,0)
  assert.match(await p.locator('header').innerText(),/Contesta la llamada/)
  assert.deepEqual(errors,[])
  console.log('Retorno, depósito en ambos estados, recarga y partida anterior OK')
 }finally{await b.close()}
})()
