const {chromium}=require('playwright');
(async()=>{
let b=await chromium.launch({executablePath:await (await import('@sparticuz/chromium')).default.executablePath(),args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({serviceWorkers:"block",viewport:{width:800,height:450}})
p.on('pageerror',console.error)
await p.addInitScript(()=>{const draw=WebGL2RenderingContext.prototype.drawElements;WebGL2RenderingContext.prototype.drawElements=function(...args){if(window.t<100)draw.apply(this,args)};window.requestAnimationFrame=f=>window.tick=f;window.t=0})
// Skip GPU submissions for the deterministic route only.
await p.route('**/game.js',async route=>{
 const res=await route.fetch()
 const js=(await res.text()).replace(/\w+\.render\(\w+,\w+\),requestAnimationFrame/,'requestAnimationFrame')
 await route.fulfill({response:res,body:js})
})
await p.goto('http://127.0.0.1:8091/')
let key=async(k,n=0)=>{await p.evaluate(([k,n])=>{onkeydown({code:k});for(let i=0;i<n;i++)tick(t+=60);onkeyup({code:k})},[k,n])}
let click=s=>p.getByText(s,{exact:true}).first().click({timeout:30000})
await click('Nueva partida');await click('Saltar introducción');await click('Levantarme');await key('KeyW',1)

const readModule=file=>{const code=require('esbuild').buildSync({entryPoints:[file],platform:'node',bundle:true,write:false}).outputFiles[0].text;let m={exports:{}};new Function('module',code)(m);return m.exports}
const {cases}=readModule('casos.ts'),{boards,guide}=readModule('mesas.ts')
let ci=0
async function solve(){
 if(!await p.locator('main.case:visible').count())return
 const documentTitle=await p.locator('main h2').innerText()
 const id=cases.findIndex(c=>c.title.toLowerCase()===documentTitle.toLowerCase())
 require('assert').equal(id,[0,1,2,3,8,4,9,5,6,10,7][ci])
 let c=cases[id],b=boards[id]
 await p.evaluate(({c,path,index})=>{
 const tap=label=>{const a=[...document.querySelectorAll('main button')].find(e=>e.textContent===label);if(!a)throw Error(label+' '+document.querySelector('main').innerText);a.click()}
 for(const [label] of c.records){tap(label);tap('Expediente')}
 tap('Ordenar fragmentos')
 for(const [label] of c.records)tap(label)
 tap('Pista')
 for(const label of path)tap(label)
 tap(c.decision[index%2]);tap('Volver al turno')
 },{c,path:guide(b,b.start),index:ci})
 console.log('Resuelto',c.title,b.name);ci++
}

let use=async()=>{console.log(await p.locator('header').innerText(),await p.locator('footer').innerText());await key('KeyE');await solve()}
await key('KeyW',21);await use();await click('Buscar a Júlia')
await p.reload();await click('Continuar')
await key('KeyW',33);await use();await click('Coger la llave');await click('Pedirle que descanse')
await key('KeyW',28);await use();await click('A');await click('Reintentar')
for(let s of ['C','B','A','Cruzar a Radio'])await click(s)
await key('KeyW',25);await use();await click('Llevar al terminal del fondo')
await key('KeyW',17);await use();await click('Volver a la cama')
await key('ArrowRight',22);await key('KeyW',38);await use();await click('Soltar la mano')
await key('KeyW',82);await use()
await click('Bajar a Bombas')
for(const [n,label] of [[16,'Preguntar por la alianza'],[44,'Memorizar las horas'],[22,'−9 min'],[45,'Emitir el parte original']]){
 await key('KeyW',n);await use();await click(label)
 if(n===16){await click('Buscar el parte');await click('Guardarla para Laia')}
 if(n===44){
  await click('Entrar en el recuerdo')
  await key('KeyW',15);await use();await click('Dar la vuelta');await click('Guardar fotografía')
  await key('KeyW',46);await use();await click('Guardar recibo')
  await key('KeyI');await click('Cerrar');await key('KeyF');await key('KeyF')
  await p.reload();await click('Continuar')
  await key('KeyW',52);await use();await click('715');await click('Probar otra vez');await click('517');await click('Recoger negativo')
  await key('KeyW',52);await use();await click('Aceptar la llave')
  await key('KeyW',63);await use();await click('Girar la llave')
  await p.evaluate(()=>{onkeydown({code:'ArrowRight'});for(let i=0;i<23;i++)tick(t+=Math.PI*1000/2.35/23);onkeyup({code:'ArrowRight'})})
  await key('KeyW',119);await use();await click('Volver a octubre')
 }
 if(n===22){await click('Rebobinar');await click('−4 min');await click('Ir al pozo')}
}
await p.evaluate(()=>{onkeydown({code:'ArrowRight'});for(let i=0;i<23;i++)tick(t+=Math.PI*1000/2.35/23);onkeyup({code:'ArrowRight'})});await key('KeyW',94);await key('KeyP');require('assert').equal(await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('tls404.2'))[8].entries).length),9);await click('Seguir');await key('KeyW',1);await use();await click('Abrir el ascensor')
await key('KeyW',32);await use();await click('Picar el billete')
await p.reload();await click('Continuar')
await key('KeyW',52);await use();await click('Al niño');await click('Dejar dormir al pasajero')
await key('KeyW',54);await use();await click('Bajar a Drenaje')
await key('KeyW',27);await use();await click('Abrir y correr')
await key('KeyW',112);await use();await click('Soltar la palanca')
await key('KeyW',32);await use();await click('Abrir en planta 0')
await key('KeyW',26);await use();await click('Seguir el cable')
await key('KeyW',39);await use();await click('Escuchar con Teresa');await click('Ir a Enlaces')
await key('KeyW',39);await use();await click('Auxilio');await click('Pista');await click('Casa')
await p.reload();await click('Continuar');await use();await click('Garita');await click('Auxilio');await click('Cortar la conferencia')
await key('KeyW',48);await use();await click('Salir al patio')
async function follow(){
 await p.evaluate(()=>{
  const draw=()=>tick(t+=60)
  draw()
  for(let i=0;i<500;i++){
   if(document.querySelector('#use').classList.contains('ready'))return
   const radians=parseFloat(document.querySelector('#bearing').style.transform.split('(')[1])
   const code=document.querySelector('#direction').textContent.startsWith('Avanza')?'KeyW':radians>0?'ArrowRight':'ArrowLeft'
   onkeydown({code});draw();onkeyup({code})
  }
  throw Error(document.querySelector('header').textContent)
 })
 await use()
}
await follow();await click('Primero el oeste')
await follow();await click('Dar la vuelta a la tira');await click('Buscar la otra caseta')
await p.reload();await click('Continuar')
await follow();await click('Acercar el micrófono');await click('Buscar a Júlia')
await follow();await click('Preguntar por la foto');await click('Aceptar el guardapelo')
await follow();await click('Voz');await click('Pista');await click('Lluvia')
await p.reload();await click('Continuar');await use();await click('Campana');await click('Voz');await click('Bajar al depósito')
await follow();await click('Abrir al río')
await follow();await click('Volver a Control')
await follow();await click('Seguir la voz')
await p.reload();await click('Continuar')
await follow();await click('Volver al cuadro')
await follow();await click('Emitir la voz')
await follow()
for(let s of ['Cuatro','Cinco','Colgar']){await click(s);console.log(await p.locator('h2').innerText());await click('Después del turno');require('assert').match(await p.locator('main').innerText(),/Ferran encuentra/);for(const phrase of ['Júlia duerme','Laia dobla','Ferran lee','placa de Teresa','pescador','quejas por ruido'])require('assert').ok((await p.locator('main').innerText()).includes(phrase));await click('Repetir decisión')}
require('assert').equal(ci,11)
const assert=require('node:assert/strict')
const checkpoints=await p.evaluate(()=>[0,7,13,9,19,22,25,29,12].map(id=>JSON.parse(localStorage.getItem('tls404.2.chapter.'+id))))
assert.deepEqual(checkpoints.map(s=>s[0]),[0,7,13,9,19,22,25,29,12])
assert.deepEqual(checkpoints.map(s=>Object.keys(s[8].entries).length),[0,3,5,8,10,10,10,10,10])
assert.deepEqual(checkpoints[7][8].stories,{'0':1,'1':0,'2':1})
assert.equal(checkpoints[7][8].rescue,1)
assert.equal(checkpoints[5][8].ticket,'Pau')
assert.equal(checkpoints[6][8].links,0)
assert.equal(checkpoints[7][8].finished,false)
console.log('Nueve puntos de entrada con expedientes y decisiones de campaña OK')
await p.evaluate(()=>localStorage.setItem('tls404.2',JSON.stringify([11,20,1.1,-Math.PI/2,0,1,false,false,{full:true,elapsed:60000,finished:false,entries:{6:{answer:1,history:['0'],read:[],order:[]}}}])))
await p.reload()
await p.evaluate(()=>{window.clock=0;performance.now=()=>clock})
await click('Continuar')
await p.evaluate(()=>{clock=1000;tick(50);onkeydown({code:'KeyE'});clock=2500;tick(100)})
await click('La salida')
const run=await p.evaluate(()=>JSON.parse(localStorage.getItem('tls404.2'))[8])
assert.equal(run.entries[6].answer,1)
assert.equal(run.caseMs,1500)
assert.equal(run.otherMs,1000)
assert.equal(run.elapsed,62500)
assert.deepEqual(run.byAct,{'3':2500})
await click('Expediente');await click('Guardar y salir')
await key('KeyP')
await p.evaluate(()=>{clock=5000;tick(150)})
assert.match(await p.locator('main').innerText(),/Sin desglose 1 min 00 s/i)
await click('Tiempos')
assert.match(await p.locator('main p').innerText(),/La prueba.*0 min 02/)
assert.match(await p.locator('main p').innerText(),/Anterior sin desglose.*1 min 00/)
await click('Volver')
console.log('Guardado anterior, tiempos por capítulo, pausa y expediente OK')
}finally{await b.close()}
})()
