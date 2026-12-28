import * as T from 'three'

// Visual memories are separate from walkable geometry and cannot block doors.
export function createEchoes(scene:T.Scene,caption:HTMLElement){
 const memory=new T.Group()
 scene.add(memory)
 function piece(parent:T.Group,u:number,v:number,w:number,geometry:T.BufferGeometry,color:number,lit=false){
  const mat=lit?new T.MeshBasicMaterial({color}):new T.MeshLambertMaterial({color})
  const m=new T.Mesh(geometry,mat)
  m.position.set(u,v,w);parent.add(m);return m
 }
 const ball=new T.Group();memory.add(ball)
 piece(ball,0,0,0,new T.SphereGeometry(.154,10,7),0xb93320)
 for(const tilt of [-.8,.8]){
  const band=piece(ball,0,0,0,new T.TorusGeometry(.154,.009,5,16),0xf1d3a1)
  band.rotation.y=tilt
 }
 const family=[-1,0,1].map((s,i)=>{
  const g=new T.Group();memory.add(g)
  g.position.set(s*.55,0,0);g.scale.setScalar(i===1?.62:1)
  piece(g,0,1,0,new T.CylinderGeometry(.235,.15,.91,8),0x111016)
  piece(g,0,1.66,0,new T.IcosahedronGeometry(.22,0),0x241919)
  for(const sign of [-1,1]){
   piece(g,sign*.096,.33,0,new T.BoxGeometry(.145,.75,.19),0x100f16)
   piece(g,sign*.28,1.05,0,new T.CylinderGeometry(.062,.04,.86,6),0x191318).rotation.z=sign*.16
   piece(g,sign*.075,1.68,-.182,new T.BoxGeometry(.042,.015,.022),0xffceb3,true)
  }
  return g
 })
 const trace=new T.Group();memory.add(trace)
 for(let i=0;i<14;i++){
  const side=i%2?1:-1
  const p=piece(trace,side*.13,.05,i*.56,new T.CircleGeometry(.11,9),0x8c3324,true)
  p.rotation.x=-Math.PI/2;p.scale.set(.65,1.38,1)
  piece(trace,side*.13,.051,i*.56-.2,new T.CircleGeometry(.062,7),0x812823,true).rotation.x=-Math.PI/2
 }
 let since=0,current=-1,fired=false,turned=false,beat=-1
 function reset(){current=-1;caption.textContent='';memory.visible=false}
 function update(dt:number,stage:number,z:number,yaw:number,paused:boolean,run:any,choice:number,knock:(hz:number)=>void){
  if(current!==stage){reset();current=stage;fired=turned=false;since=0;beat=-1}
  memory.visible=!paused;caption.hidden=paused
  if(paused)return
  ball.visible=trace.visible=false
  for(const item of family)item.visible=false
  const goingBack=Math.cos(yaw)<-.52
  const phone=run.entries[0]?.answer
  const voices:Record<number,string>={
   3:'[Por la rejilla]  «Pau, devuélveme la pelota».',
   6:phone===0?'[Línea 3]  Laia sigue respirando. Ahora está a tu lado.':phone===1?'[Línea 3]  «¿Por qué has colgado, Pau?»':'[Línea 3]  Una niña pregunta por su padre.',
   15:'[Cocina]  «¿Quién ha vuelto a poner cinco platos?»',
   18:'[Bajo las vías]  Los pasos se detienen cuando tú avanzas.',
   11:choice?'[Radio]  «Se ha recibido el parte. Hay alguien más en la línea».':'[Radio]  «Aquí nunca ha trabajado ningún Miquel».',
   12:run.rescue===1?'[Auricular]  Oyes al niño tomar aire. Tu pecho se hincha al mismo tiempo.':run.rescue===2?'[Auricular]  La cinta arranca. Tu padre susurra «Eso no lo pongas».':phone===0?'[Auricular]  «Gracias por no colgar».':'[Auricular]  El teléfono suena antes de que entre la llamada.'
  }
  if(!fired&&((stage===3&&z<-8)||(stage===6&&goingBack&&z>-8)||(stage===15&&z<-9)||(stage===18&&goingBack)||(stage===11&&z>-10)||(stage===12&&z<4.2))){
   fired=true;knock(93)
  }
  if(!fired)return
  since+=dt
  caption.textContent=since<4.6?voices[stage]||'':''
  if(stage===3&&since<3.2){
   ball.visible=true
   const cycle=since*1.65,hop=Math.floor(cycle)
   if(hop!==beat){beat=hop;knock(124-hop*8)}
   ball.position.set(.32*Math.sin(since*1.3),.17+Math.abs(Math.sin(cycle*Math.PI))*.73*Math.exp(-since*.45),-14.8+since*2.35)
   ball.rotation.x=since*5
  }
  if(stage===6||stage===11){
   const center=stage===6?0:20
   if(!goingBack&&since>.7)turned=true
   family.forEach((g,i)=>{
    g.visible=goingBack&&z<1.6&&since<9&&(!turned||i===1)&&!(stage===11&&!choice&&i===2)
    g.position.set(center+(i-1)*.52,0,turned?2.45:3.85)
    g.rotation.z=.055*Math.sin(since*1.4+i)
   })
  }
  if(stage===18){
   trace.visible=true;trace.position.set(40,0,-25.5)
   trace.children.forEach((p,i)=>p.visible=i<since*9&&p.position.z-25.5>z+.3)
  }
 }
 return {reset,update}
}
