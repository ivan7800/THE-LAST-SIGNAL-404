const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
const assert=require('node:assert')
const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
const errors=[];p.on('pageerror',e=>errors.push(String(e)))
await p.addInitScript(()=>{
 window.requestAnimationFrame=f=>window.tick=f;window.t=0
 const pad={connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false}))}
 window.sim=pad;navigator.getGamepads=()=>[pad]
})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
let frames=(n=1)=>p.evaluate(n=>{for(let i=0;i<n;i++)tick(t+=60)},n)
await frames()
await p.getByText('Versión breve',{exact:true}).tap()
await p.getByText('Levantarme',{exact:true}).tap()
await frames()
assert(await p.locator('nav').isVisible())
await p.setViewportSize({width:844,height:390})
const cd=await p.context().newCDPSession(p)
let rect=await p.locator('span').first().boundingBox()
await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+20,y:rect.y+20}]})
await frames(22)
await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
await frames()
await p.locator('#use').tap()
assert.match(await p.locator('h2').innerText(),/Registro/)
console.log('Touch: portrait, rotation, movement and interaction OK')
let press=async i=>p.evaluate(i=>{sim.buttons[i].pressed=true;tick(t+=60);sim.buttons[i].pressed=false;tick(t+=60)},i)
await press(0)
await p.evaluate(()=>sim.axes[1]=-1)
await frames(33);await p.evaluate(()=>sim.axes[1]=0)
await press(0)
assert.match(await p.locator('h2').innerText(),/Júlia/)
await press(0);await press(9);await press(13);await press(13);await press(0)
assert.equal(await p.locator('h2').innerText(),'Controles')
await press(0);await press(0);await press(5);assert.match(await p.locator('h2').innerText(),/Objetivo/);await press(0);await press(4);await frames(1);assert(await p.locator('#compass.ping').isVisible());assert.equal(await p.locator('#walk').count(),0);await p.locator('#help').tap();assert.match(await p.locator('h2').innerText(),/Objetivo/);console.log('Ayuda táctil y LB, RB simulados OK')
assert.deepEqual(errors,[])
console.log('Simulated pad: left stick, A, Start and D-pad OK')
}finally{await b.close()}
})()
