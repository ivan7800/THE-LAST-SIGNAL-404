const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({serviceWorkers:'block',viewport:{width:844,height:390}})
 p.on('pageerror',console.error)
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;window.t=0})
 await p.route('**/game.js',async route=>{
  const res=await route.fetch()
  const js=(await res.text()).replace(/\w+\.render\(\w+,\w+\),requestAnimationFrame/,'requestAnimationFrame')
  await route.fulfill({response:res,body:js})
 })
 await p.goto('http://127.0.0.1:8091/')
 const result=await p.evaluate(()=>{
 const tap=s=>{const el=[...document.querySelectorAll('main button')].find(v=>v.textContent===s);if(!el)throw Error('Missing '+s+' '+document.querySelector('main').innerText);el.click()}
 const qs=s=>document.querySelector(s),step=()=>tick(t+=60)
 tap('Versión breve');tap('Levantarme');step()
 qs('#walk').click();step();onkeydown({code:'KeyS'});step();onkeyup({code:'KeyS'})
 if(qs('#walk').textContent==='Detener')throw Error('manual cancel')
 const sequence=['Buscar a Júlia','Coger la llave','C|B|A|Cruzar a Radio','Llevar al terminal del fondo','Volver a la cama','Soltar la mano','Bajar a Bombas','Preguntar por la alianza|Buscar el parte','Memorizar las horas|Entrar en el recuerdo','Dar la vuelta|Guardar fotografía','Guardar recibo','517|Recoger negativo','Aceptar la llave','Girar la llave','Volver a octubre','−4 min|Ir al pozo','Emitir el parte original','Subir a Control','Cinco']
 let log=[]
 for(const [idx,labels] of sequence.entries()){
  step()
  if(idx===0){qs('#help').click();tap('Llévame')}
  else if(idx%2)onkeydown({code:'KeyG'})
  else qs('#walk').click()
  step()
  let count=0
  while(qs('#walk').textContent==='Detener'&&count++<310)step()
  log.push(qs('header').textContent)
  if(!qs('#use').classList.contains('ready')||count>310)throw Error('Walk: '+log.at(-1)+' '+qs('#direction').textContent)
  qs('#use').click();labels.split('|').forEach(tap)
 }
 return log
 })
 assert.equal(result.length,19);console.log('Guía hasta 19 objetivos + cancelación manual OK')
 }finally{await b.close()}
})()
