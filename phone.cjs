const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',console.error)
await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
for(const [stage,x,z,a] of [[1,0,-3.6,0]]){
 await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,x,z,a,0,0]);await p.reload()
 await p.getByText('Continuar',{exact:true}).click()
 await p.evaluate(()=>{onkeydown({code:'KeyE'});tick(1000)})
 await p.waitForTimeout(1400)
 await p.evaluate(()=>tick(2400))
 await p.screenshot({path:'../phone'+stage+'.jpg'})
}
}finally{await b.close()}
})()
