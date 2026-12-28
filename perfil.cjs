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
   for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
    const proto=WebGL2RenderingContext.prototype,draw=proto[name]
    proto[name]=function(...args){window.draws++;return draw.apply(this,args)}
   }
  })
  await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
  for(const [stage,x,z,a] of [[0,0,4.8,0],[1,0,-3.3,.5],[7,20,3.8,-.4],[13,40,4,0],[20,70,-5,-.35],[22,110,3,0],[26,160,-4.5,-.4]]){
   await p.evaluate(s=>localStorage.setItem('tls404.2',JSON.stringify(s)),[stage,x,z,a,0,1,false,true,{full:true,entries:{},elapsed:0}])
   await p.reload();await p.getByText('Continuar',{exact:true}).click()
   const count=await p.evaluate(()=>{window.draws=0;tick(1000);return draws})
   assert(count>0)
   console.log(stage,count)
   if(process.env.CAPTURE)await p.screenshot({path:'../'+process.env.CAPTURE+stage+'.png'})
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
