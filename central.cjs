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
  const click=s=>p.getByText(s,{exact:true}).tap({timeout:8000})
  async function frame(id){
   await p.evaluate(()=>{timer+=1600;tick(timer)})
   if(process.env.CAPTURE)await p.screenshot({path:'../central-'+id+'.jpg'})
  }
  async function enter(stage,z){
   await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,160,z,0,0,1,false,true,{full:true,entries:{},elapsed:0}])
   await p.reload();await click('Continuar');await frame(stage)
   await p.evaluate(()=>onkeydown({code:'KeyE'}))
  }
  await enter(25,1.56)
  await click('Seguir el cable')
  await enter(26,-4.53)
  await frame('operator')
  assert.equal(await p.locator('main').getAttribute('data-camera'),'operator')
  await click('Escuchar con Teresa');await click('Ir a Enlaces')
  for(const [j,label] of ['Cortar la conferencia','Mantener a tu padre'].entries()){
   await enter(27,-10.65)
   await click('Conectar automáticamente');await frame('board')
   assert.equal(await p.locator('main').getAttribute('data-camera'),'switchboard')
   await click(label)
   const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2')))
   assert.equal(saved[8].rescue,j+1);assert.equal(saved[0],28)
   await p.reload();await click('Continuar');await frame('saved')
   assert.match(await p.locator('header').innerText(),/Ascensor/i)
  }
  assert.deepEqual(errors,[])
  console.log('Planta 0, cámaras, ambas llamadas, táctil y guardado OK')
 }finally{await b.close()}
})()
