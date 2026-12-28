const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
const assert=require('node:assert')
const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
const errors=[];p.on('pageerror',e=>errors.push(String(e)))
await p.addInitScript(()=>{
 window.requestAnimationFrame=f=>window.tick=f
 window.AudioContext=class{constructor(){throw Error('disabled')}}
 window.pad={connected:true,index:0,buttons:Array.from({length:17},()=>({pressed:false})),axes:[0,0,0,0]}
 window.block=true
 navigator.getGamepads=()=>{if(block)throw new DOMException('blocked','SecurityError');return pad.connected?[pad]:[]}
 window.draws=0
 const proto=WebGL2RenderingContext.prototype
 for(const method of ['drawElements','drawArrays'])proto[method]=()=>{draws++}
})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
const tap=t=>p.getByText(t,{exact:true}).tap({timeout:8000})
const title=()=>p.locator('h2').innerText()
await p.evaluate(()=>tick(10))
await tap('Versión breve');await tap('Levantarme')
await p.evaluate(()=>{onkeydown({code:'KeyW'});tick(70);onkeyup({code:'KeyW'});block=false;tick(5200);pad.connected=false;tick(5260)})
assert.equal(await title(),'Pausa')
assert((await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2'))[2]))<4.8)
await tap('Silenciar');await tap('Activar sonido')
const painted=await p.evaluate(()=>{
 let n=0
 for(let i=0;i<60;i++){draws=0;tick(5300+i*1000/60);if(draws)n++}
 return n
})
assert(painted>0&&painted<=15,'paused paints '+painted)
await p.evaluate(()=>{pad.connected=true;tick(6301);pad.buttons[0].pressed=true;tick(6302);pad.buttons[0].pressed=false;tick(6303)})
assert(await p.locator('#use').isVisible())
await p.evaluate(()=>{dispatchEvent(new Event('pagehide'));tick(7000);dispatchEvent(new Event('pageshow'));tick(7010)})
assert.equal(await title(),'Pausa')
await tap('Seguir')
await p.evaluate(()=>{tick(7100);document.querySelector('canvas').dispatchEvent(new Event('webglcontextlost',{cancelable:true}));tick(7200)})
assert.match(await title(),/GPU/)
await p.reload();await tap('Continuar');await p.evaluate(()=>tick(100))
assert(await p.locator('#use').isVisible())
assert.deepEqual(errors,[])
console.log('Audio y Gamepad API bloqueados, desconexión, reconexión, segundo plano, pérdida WebGL y recarga OK')
console.log('Pausa: '+painted+' fotogramas con órdenes de dibujo por 60 ciclos simulados')
}finally{await b.close()}
})()
