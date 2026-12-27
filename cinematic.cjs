const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:800,height:450}})
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 await p.addInitScript(()=>{
 window.requestAnimationFrame=f=>window.tick=f
 window.timer=0;performance.now=()=>window.timer
 window.fx=[];const play=HTMLMediaElement.prototype.play
 HTMLMediaElement.prototype.play=function(){if(!fx.includes(this))fx.push(this);return play.call(this)}
 })
 await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
 const check=async(stage,x,z,yaw,first,next,file,still=false)=>{
 await p.evaluate(({s,still})=>{localStorage.setItem('tls404.2',JSON.stringify(s));localStorage.setItem('tls404.video',JSON.stringify({still:+still}))},{s:[stage,x,z,yaw,0,1,false,true],still})
 await p.reload()
 await p.getByText('Continuar',{exact:true}).click()
 await p.evaluate(()=>{onkeydown({code:'KeyE'});timer=1200;tick(timer)})
 const shot=()=>p.locator('main').getAttribute('data-camera')
 assert.equal(await shot(),first)
 if(file)await p.waitForFunction(f=>fx.some(a=>a.src.endsWith(f)&&a.currentTime>0&&!a.error),file,{polling:100})
 if(process.env.CAPTURE)await p.screenshot({path:'../cine-'+first+'.jpg'})
 await p.evaluate(()=>{timer=6000;tick(timer)})
 assert.equal(await shot(),still?first:next)
 console.log(stage,first,await shot(),file||'',still?'fixed':'OK')
 }
 await check(12,0,1.4,0,'incoming','line','llamada.mp3')
 for(const [index,name] of ['returnWard','shaft','disconnected'].entries()){
 await p.getByText(['Cuatro','Cinco','Colgar'][index],{exact:true}).click()
 await p.evaluate(()=>tick(timer+=500))
 assert.equal(await p.locator('main').getAttribute('data-camera'),name)
 if(process.env.CAPTURE)await p.screenshot({path:'../cine-'+name+'.jpg'})
 await p.getByText('Repetir decisión',{exact:true}).click()
 }
 await check(6,0,4.2,Math.PI,'lift','line','ascensor.mp3')
 await check(3,0,-12,0,'tape','lock','magnetofono.mp3')
 await check(17,40,-30.6,0,'collapse','pit','derrumbe.mp3')
 await check(16,40,-20.4,0,'mine','mine')
 await check(1,0,-3.6,0,'nurse','nurse')
 await check(20,70,-6.9,0,'inspector','inspector')
 await check(7,20,2.4,0,'worker','face')
 await check(5,0,-6.8,0,'bed','ward',null,true)
 await check(22,110,1.35,0,'valve','maw')
 if(process.env.CAPTURE)await p.screenshot({path:'../cine-maw.jpg'})
 await check(23,110,-16,0,'shutter','shutter')
 await check(22,110,1.35,0,'valve','valve',null,true)
 assert.deepEqual(errors,[])
 console.log('Finales, cámara fija y reproducción de cuatro efectos OK')
 }finally{await b.close()}
})()
