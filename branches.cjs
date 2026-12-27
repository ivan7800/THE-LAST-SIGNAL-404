const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:800,height:450}})
p.on('pageerror',console.error)
await p.addInitScript(()=>{const draw=WebGL2RenderingContext.prototype.drawElements;WebGL2RenderingContext.prototype.drawElements=function(...args){if(window.t<100)draw.apply(this,args)};window.requestAnimationFrame=f=>window.tick=f;window.t=0})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
let click=s=>p.getByText(s,{exact:true}).first().click({timeout:8000})
for(const [stage,x,z,yaw,action] of [[10,20,-14.5,0,'Borrar a Miquel del turno'],[11,20,0,Math.PI,'Subir a Control'],[12,0,1.4,0,'Colgar']]){
 await p.evaluate(state=>localStorage.setItem('tls404.2',JSON.stringify(state)),[stage,x,z,yaw,0,0])
 await p.reload();await click('Continuar');await p.evaluate(()=>{tick(t+=60);onkeydown({code:'KeyE'})})
 await click(action)
 if(stage<12)require('node:assert').equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2'))[0]),stage+1)
 else require('node:assert').match(await p.locator('main p').innerText(),/nunca trabajó/)
 console.log(action,'OK')
}
}finally{await b.close()}
})()
