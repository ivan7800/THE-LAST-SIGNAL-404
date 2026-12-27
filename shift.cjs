const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:800,height:450}})
p.on('pageerror',console.error)
p.on('console',m=>{if(m.type()==='error')console.error(m.text())})
await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
for(const [stage,x,z,a] of [[13,40,4.7,0],[16,40,-19.8,0],[17,40,-28.3,0],[18,40,-13.6,Math.PI]]){
 await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,x,z,a,0,0,true,true]);await p.reload()
 await p.getByText('Continuar',{exact:true}).click()
 await p.evaluate(()=>{tick(1000)})
 await p.waitForTimeout(1400)
 await p.evaluate(()=>tick(2400))
 await p.screenshot({path:'../shift'+stage+'.jpg'})
}
}finally{await b.close()}
})()
