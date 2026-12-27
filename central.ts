import * as T from 'three'

// The old exchange sits beyond the far clipping plane of B3.
export function exchange(scene:T.Scene,box,sign,tube,wood,wall,ceramic){
 const walnut=0x5b3427,coal=0x211c21,brass=0xb48c51
 const block=(x,y,z,w,h,d,c)=>box(160+x,y,z,w,h,d,c)
 for(let z=6;z>=-20;z-=2){
  block(0,-.08,z,6,.16,2,z<-9?ceramic:wood)
  block(0,3.54,z,6,.14,2,coal)
  for(const s of [-1,1]){
   block(s*3,1.77,z,.14,3.54,2,wall)
   block(s*2.88,.64,z,.12,1.28,2,wood)
   block(s*2.76,1.31,z,.14,.08,2,brass)
   block(s*2.73,2.8,z,.16,.13,2,walnut)
  }
  if(z%6===0){
   block(0,3.21,z,.03,.64,.03,coal)
   block(0,2.94,z,.74,.15,.46,walnut)
   box(160,2.84,z,.58,.06,.33,0xffd691,scene,true)
  }
 }
 for(const z of [7,-3,-9,-15,-21]){
  for(const s of [-1,1]){
   block(s*2,1.74,z,2,3.5,.18,wood)
   block(s,1.4,z,.1,2.8,.22,brass)
  }
  block(0,3.03,z,2.1,1,.21,walnut)
  if(z===7||z===-21)block(0,1.3,z,2,2.6,.19,coal)
  else sign(160,2.87,z+.13,1.82,.45,z===-3?'TELEFONISTAS':z===-9?'ENLACES':'ASCENSOR','#153331')
 }
 // Memorial board, blank key hooks and the enamel notice.
 block(-1.48,1.25,-.17,1.36,2.5,.31,walnut)
 sign(158.52,1.97,.018,1.13,.37,'T. VIDAL','#251f1e')
 sign(158.52,1.52,.018,1.13,.39,'1929 – 1972','#ddd1ab','#261f1d')
 for(let i=0;i<5;i++)block(-1.91+.215*i,1.08,.04,.055,.064,.13,brass)
 block(-1.46,.92,.19,1.31,.064,.47,walnut)
 const glass=new T.Mesh(new T.CylinderGeometry(.098,.063,.18,12),new T.MeshLambertMaterial({color:0xbba68a}))
 glass.position.set(158.93,1.039,.23);scene.add(glass)
 const coffee=new T.Mesh(new T.CircleGeometry(.084,12),new T.MeshBasicMaterial({color:0x492519}))
 coffee.position.set(158.93,1.13,.23);coffee.rotation.x=-Math.PI/2;scene.add(coffee)
 tube([[158.59,1.09,.065],[158.53,.76,.53],[158.66,.036,.75],[159.28,.031,.66],[159.48,.028,-.22],[159.94,.027,-1.62],[160.05,.025,-3.3],[160.89,.025,-4.36],[161.45,.025,-5.75],[162.12,.032,-6.14],[162.31,1.27,-6.49]],0xb13c21,.028)
 for(let i=0;i<4;i++){
  const z=-4.05-i*1.28
  block(-2.31,.45,z,.88,.88,1.1,walnut)
  block(-2.31,1.31,z,.72,.86,1.08,steelBlue)
  for(let j=0;j<4;j++)block(-1.93,1.13+j*.15,z,.05,.083,.9,coal)
  tube([[-1.95,1.72,z],[-1.69,2.27,z+.27],[-2.63,2.82,z+.4]].map(([u,y,v])=>[160+u,y,v]),coal,.026)
 }
 block(2.33,.5,-6,1,1,3.7,wood)
 block(2.31,1.23,-6.49,.62,.48,.62,coal)
 const seat=new T.Group();scene.add(seat)
 seat.position.set(161.37,0,-6)
 for(const x of [-.21,.21])for(const z of [-.21,.21])box(x,.24,z,.038,.48,.038,walnut,seat)
 box(0,.49,0,.56,.091,.55,0x6a2a3c,seat)
 box(0,.83,-.25,.53,.67,.07,wood,seat)
 for(const s of [-1,1])box(s*.12,.59,0,.09,.13,.16,coal,seat)
 tube([[-.12,.62,0],[0,.65,-.18],[.12,.62,0]],coal,.022,seat)
 // Patch bay. Only the connected lamps stay on.
 block(-1.34,.94,-12.33,1.66,1.89,.5,walnut)
 block(-1.34,.86,-11.98,1.77,.13,.82,wood)
 sign(158.66,2.11,-12.11,1.34,.37,'LÍNEA  0')
 const lamps=new T.Group();scene.add(lamps)
 const bulbs=[]
 for(let i=0;i<8;i++){
  const x=158.04+i*.177
  for(let j=0;j<4;j++)box(x,1.11+j*.15,-12.034,.105,.093,.08,brass)
  bulbs.push(box(x,1.74,-12.025,.084,.085,.064,0xffb348,lamps,true))
  tube([[x,1.14,-11.96],[x,.79,-11.43],[x+.09,.49-(i%3)*.1,-11.5],[x+.11,1.46,-11.96]],i%2?0x913a28:coal,.022)
 }
 for(let i=0;i<7;i++){
  block(2.1,.26+i*.47,-12.13,1.15,.078,4.36,walnut)
  for(let j=0;j<8;j++)block(2.09,.49+i*.47,-10.3-j*.51,1.04,.34,.45,(i+j)%3?0x897152:0x5d503e)
 }
 for(let j=0;j<2;j++)block(j-.5,1.3,-20.71,.97,2.6,.11,steelBlue)
 sign(160,2.89,-20.55,1.8,.44,'CONTROL')
 block(.9,1.26,-19.35,.43,1.96,.29,walnut)
 sign(160.9,1.5,-19.16,.33,.32,'▲','#164332')
 return (stage:number,t:number,count:number)=>{
  seat.visible=stage===28||(stage===27&&count>0)
  lamps.visible=stage>=25
  if(!lamps.visible)return
  bulbs.forEach((v,i)=>v.visible=stage===28||i<count*2||i===Math.floor(t*3)%8)
 }
}
const steelBlue=0x375050
