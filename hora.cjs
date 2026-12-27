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
  for(const [i,stage,x,z,actions,id,answer] of [
   [0,1,0,-3.6,['Coger la llave'],'register','Pedirle que conteste'],
   [1,7,20,2.4,['Preguntar por la alianza','Buscar el parte'],'tin','Dejarla con Miquel'],
   [2,20,70,-6.9,['A Miquel'],'returnTicket','Picar el billete']
  ]){
   const entries={3:{answer:0,order:[],read:[],history:['0']}}
   await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,x,z,0,0,1,false,true,{full:true,entries,elapsed:0}])
   await p.setViewportSize({width:844,height:390})
   await p.reload();await click('Continuar')
   await p.evaluate(()=>onkeydown({code:'KeyE'}))
   for(const action of actions)await click(action)
   for(const portrait of [false,true]){
    if(portrait)await p.setViewportSize({width:390,height:844})
    await p.evaluate(()=>{dispatchEvent(new Event("resize"));timer+=1600;tick(timer)})
    assert.equal(await p.locator('main').getAttribute('data-camera'),id)
    assert.equal(await p.locator('main button').count(),3)
    if(process.env.CAPTURE)await p.evaluate(()=>tick(timer));if(process.env.CAPTURE)await p.screenshot({path:'../'+id+Number(portrait)+'.jpg'})
   }
   await click(answer)
   const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2')))
   assert.equal(saved[8].stories[i],i===1?1:0)
   assert.equal(saved[0],stage+1)
   console.log(id,'orientación, respuesta táctil y guardado OK')
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
