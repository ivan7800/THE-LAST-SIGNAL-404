const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 await checkDoubt()
 const b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:800,height:450}})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;window.t=100})
  await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
  const click=label=>p.getByText(label,{exact:true}).click({timeout:8000})
  const resume=async()=>{await p.reload();await click('Continuar');await p.evaluate(()=>tick(t))}
  const snapshot=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2'))[8])
  for(const [stage,x,z,yaw,look] of [[5,0,-8,Math.PI,true],[9,20,-5.8,0,false],[21,70,-12,0,true]]){
   await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,x,z,yaw,0,1,false,true,{full:true,ticket:'Pau',entries:{},elapsed:0}])
   await resume()
   const event=()=>p.locator('#hud').getAttribute('data-memory')
   assert.equal(await event(),'periferia')
   if(process.env.CAPTURE)await p.screenshot({path:'../memory'+stage+'.jpg'})
   await p.evaluate(look=>{
    const code=look?'ArrowLeft':'ArrowRight'
    onkeydown({code});for(let i=0;i<5;i++)tick(t+=60);onkeyup({code})
   },look)
   assert.equal(await event(),'')
   assert.equal((await snapshot()).seen[stage],look?'look':'pass')
   await p.evaluate(()=>onkeydown({code:'KeyI'}))
   await click('Recuerdos de Pau');await p.locator('main button').first().click()
   assert.match(await p.locator('main p').innerText(),/iniciales|fotógrafo|Ferran/)
   await click(look?'Lo recuerdo así':'No pudo ocurrir')
   await resume()
   assert.equal((await snapshot()).trust[stage],look)
   assert.equal(await event(),'')
   assert.equal(await p.locator('#bag.unread').count(),0)
   console.log('Recuerdo',stage,look?'mirar':'pasar','y recarga OK')
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()

// Advance the apparition clock without drawing frames.
async function checkDoubt(){
 const T=await import('three')
 const code=require('esbuild').buildSync({entryPoints:['recuerdos.ts'],platform:'node',format:'cjs',write:false}).outputFiles[0].text
 const m={exports:{}}
 new Function('module','require',code)(m,name=>name==='three'?T:require(name))
 const cam=new T.PerspectiveCamera(68,16/9,.04,36)
 cam.position.set(20,1.54,-5.8)
 const update=m.exports.haunting(new T.Scene(),cam,()=>new T.Group(),()=>{},()=>{})
 for(const belief of [true,false]){
  const run={trust:{5:belief}}
  assert.equal(update(run,9,false,.05),'periferia')
  assert.equal(update(run,9,true,10),'')
  assert.equal(update(run,9,false,.05),'periferia')
  assert.equal(update(run,9,false,2.4),belief?'periferia':'')
  assert.equal(update(run,9,false,.6),'')
  assert.equal(run.seen[9],'pass')
 }
 console.log('Duración según decisión y pausa OK')
}
