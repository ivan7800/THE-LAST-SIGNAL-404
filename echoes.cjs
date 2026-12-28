const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:800,height:450}})
p.on('pageerror',console.error)
await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
const assert=require('node:assert/strict')
for(const [stage,z,yaw,answer,expect] of [[6,-5,Math.PI,0,'respirando'],[6,-5,Math.PI,1,'colgado'],[11,-6,Math.PI,1,'trabajado'],[12,2.4,.62,1,'tomar aire'],[12,2.4,.62,2,'La cinta arranca']]){
 await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,stage===11?20:0,z,yaw,0,0,false,false,{full:true,rescue:stage===12?answer:0,entries:{0:{answer,read:[],order:[],history:['0']}},finished:false,elapsed:0}])
 await p.reload()
 await p.getByText('Continuar',{exact:true}).click()
 await p.evaluate(()=>tick(17))
 assert((await p.locator('#whisper').innerText()).includes(expect))
 await p.screenshot({path:'../echo-'+stage+answer+'.jpg'})
 await p.locator('#pause').click()
 assert(!await p.locator('#whisper').isVisible())
}
console.log('Variantes de la llamada, el pozo y pausa OK')
}finally{await b.close()}
})()
