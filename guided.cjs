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
 for(const station of [false,true]){
 if(station){
  await p.evaluate(()=>localStorage.setItem('tls404.2',JSON.stringify([19,70,6,0,0,1,false,true,{full:true,entries:{},elapsed:0}])))
  await p.reload()
 }
 const result=await p.evaluate(station=>{
 const tap=s=>{const el=[...document.querySelectorAll('main button')].find(v=>v.textContent===s);if(!el)throw Error('Missing '+s+' '+document.querySelector('main').innerText);el.click()}
 const qs=s=>document.querySelector(s),step=()=>tick(t+=60)
 if(station)tap('Continuar');else{tap('Versión breve');tap('Levantarme')}step()
 if(qs('#walk'))throw Error('unexpected automatic movement')
 const idle=qs('#direction').textContent; if(!idle.startsWith('Izquierda'))throw Error(idle)
 onkeydown({code:'KeyG'});for(let i=0;i<30;i++)step()
 if(idle!==qs('#direction').textContent)throw Error('automatic movement')
 const memories=new Set()
 const sequence=station?['Picar el billete','A Miquel|Seguir sin responder','Bajar a Drenaje','Abrir y correr','Soltar la palanca','Abrir en planta 0','Seguir el cable','Escuchar con Teresa|Ir a Enlaces','Conectar automáticamente|Mantener a tu padre','Salir al patio','Primero el este','Acercar el micrófono|Buscar la otra caseta','Dar la vuelta a la tira|Buscar a Júlia','Decirle que vuelva a casa|Ir al repetidor','Sintonizar automáticamente|Bajar al depósito','Sellar el depósito','Volver a Control','Seguir la voz','Volver al cuadro','Guardar para Laia']:['Buscar a Júlia','Coger la llave','C|B|A|Cruzar a Radio','Llevar al terminal del fondo','Volver a la cama','Soltar la mano','Bajar a Bombas','Preguntar por la alianza|Buscar el parte','Memorizar las horas|Entrar en el recuerdo','Dar la vuelta|Guardar fotografía','Guardar recibo','517|Recoger negativo','Aceptar la llave','Girar la llave','Volver a octubre','−4 min|Ir al pozo','Emitir el parte original','Subir a Control','Cinco']
 let log=[]
 for(const [idx,labels] of sequence.entries()){
  step()
  if(idx===0){qs('#help').click();tap('Ver flecha')}
  let count=0
  while(!qs('#use').classList.contains('ready')&&count++<430){
   const radians=parseFloat(qs('#bearing').style.transform.split('(')[1])
   if(!Number.isFinite(radians))throw Error('invalid heading')
   const code=qs('#direction').textContent.startsWith('Avanza')?'KeyW':radians>0?'ArrowRight':'ArrowLeft'
   onkeydown({code});step();onkeyup({code})
   if(qs('#whisper').textContent)memories.add(idx)
  }
  log.push(qs('header').textContent)
  if(!qs('#use').classList.contains('ready')||count>430)throw Error('Walk: '+log.at(-1)+' '+qs('#direction').textContent)
  qs('#use').click();labels.split('|').forEach(tap)
 }
 if(station){if(JSON.parse(localStorage.getItem("tls404.2"))[8].airTape!==false)throw Error("tape");if(JSON.parse(localStorage.getItem("tls404.2"))[8].ticket!=="Miquel")throw Error("ticket");return log}
 if(memories.size!==6)throw Error("Echoes: "+[...memories]);return log
 },station)
 assert.equal(result.length,station?20:19);console.log(station?'Flecha del apeadero, Drenaje y planta 0 con conexión automática OK':'19 objetivos con flecha, giros y avance manual + 6 ecos OK')
 }
 }finally{await b.close()}
})()
