import {surface} from './superficies'
import * as T from 'three'

// One-dimensional pursuit along the maintenance bridge. Time advances only in play.
export function pursuit(){
 let behind=5
 return {
  reset(z:number){behind=Math.min(6,z+4.5)},
  get position(){return behind},
  advance(dt:number,z:number){
   behind-=Math.max(0,dt)*1.95
   return behind-z<.84
  }
 }
}

// Short filtered pressure bursts in listener coordinates. Reuse the master volume.
export function pressure(ac:AudioContext,master:GainNode,dx:number,dz:number,yaw:number,metal:boolean){
 const pan=ac.createPanner()
 pan.panningModel='HRTF'
 pan.refDistance=2
 pan.positionX.value=dx*Math.cos(yaw)-dz*Math.sin(yaw)
 pan.positionZ.value=dx*Math.sin(yaw)+dz*Math.cos(yaw)
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),env=ac.createGain()
 const buffer=ac.createBuffer(1,Math.floor(ac.sampleRate*.36),ac.sampleRate)
 const samples=buffer.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 src.buffer=buffer
 filter.type='bandpass';filter.frequency.value=metal?1450:260;filter.Q.value=metal?6:1
 const t=ac.currentTime
 env.gain.setValueAtTime(.001,t)
 env.gain.exponentialRampToValueAtTime(3,t+.02)
 env.gain.exponentialRampToValueAtTime(.001,t+.35)
 src.connect(filter).connect(env).connect(pan).connect(master)
 src.onended=()=>pan.disconnect()
 src.start(t)
}

export function drainage(scene:T.Scene,box,sign,hoop,steel){
 const tread=surface('tread'),wall=surface('seep'),water=surface('water'),shell=surface('shell')
 const red=0x9d341f,iron=0x433839,ivory=0xcab69a
 const block=(x,y,z,w,h,d,c)=>box(110+x,y,z,w,h,d,c)
 for(let z=6;z>=-26;z-=2){
  block(0,-.08,z,3.2,.16,2,tread)
  block(0,-.5,z,6,.12,2,water)
  block(0,3.75,z,6,.25,2,steel)
  for(const s of [-1,1]){
   block(s*3,1.58,z,.18,4.2,2,wall)
   block(s*1.52,.46,z,.066,.98,.066,iron)
   block(s*1.52,.94,z,.08,.08,2,0xc58b45)
   block(s*2.7,1.44,z,.31,.31,2,red)
   block(s*1.35,.012,z,.058,.022,2,ivory)
   if(z%4===0){
    block(s*2.41,1.61,z,.24,4,.21,steel)
    block(s*1.92,3.05,z,.2,1.59,.23,iron).rotation.z=-s*.78
    box(110+s*1.5,2.77,z,.2,.39,.2,s===1?0xf9aa57:0x96ebe1,scene,true)
   }
  }
 }
 block(0,1.6,7,6,4,.23,steel)
 block(0,1.6,-27,6,4,.23,steel)
 block(-1.28,1,0,.43,2,.34,steel)
 const wheel=hoop(108.78,1.32,.24,.372,red)
 for(let i=0;i<3;i++)box(0,0,0,.065,.75,.057,red,wheel).rotation.z=i*Math.PI/3
 sign(108.8,2,.18,1.25,.36,'PURGA  04')
 sign(110,2.91,-17.91,2.65,.53,'CIERRE   /   B3','#04443a')
 for(const s of [-1,1]){
  box(110+s*1.03,1.37,-17.74,.092,2.52,.07,0x68ffd1,scene,true)
  for(const z of [-5,-9,-13,-16])for(const a of [-1,1]){
   const arrow=box(110+s*1.13,.027,z,.063,.02,.46,0x88ffce,scene,true)
   arrow.position.x+=a*.12;arrow.rotation.y=a*.58
  }
 }
 for(const s of [-1,1])block(1.95*s,1.53,-18,2.05,3.9,.45,steel)
 const gate=new T.Group();scene.add(gate)
 for(let i=-5;i<=5;i++)box(i*.18,1.36,0,.11,2.78,.11,iron,gate)
 box(0,1.39,.08,1.86,.19,.09,red,gate)
 gate.position.set(110,0,-18)
 block(.89,.99,-17.46,.42,1.98,.44,red)
 sign(110.89,1.47,-17.21,.38,.35,'▼','#b02f14')
 sign(110,1.7,-26.85,2.55,.76,'CONTROL')
 block(0,.84,-25.5,1.33,1.68,.64,steel)
 sign(110,1.38,-25.15,.88,.38,'SUBIR')
 const hunter=new T.Group();scene.add(hunter)
 const limbs=[],spine=[],teeth=[]
 const snag=new T.Group();scene.add(snag)
 snag.position.set(109.72,.69,-18)
 box(0,0,0,.135,.14,1.45,0x7d4639,snag)
 const ring=hoop(0,0,-.36,.119,0xf6bc52,snag)
 for(const s of [-1,1])box(s*.061,0,-.74,.07,.07,.35,ivory,snag).rotation.y=-s*.32
 const leaks=[-2,-8,-14,-21].map((z,i)=>{
  const x=110+(i%2?2:-2)
  const drop=box(x,2,z,.031,.15,.031,0x84b7b2,new T.Group(),true)
  scene.add(drop.parent!)
  const ripple=hoop(x,-.426,z,.15,0x88c8bf)
  ripple.rotation.x=Math.PI/2
  return {drop,ripple}
 })
 function flesh(g,x,y,z,w,h,d,color){
  const m=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color,flatShading:true}))
  m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
 }
 for(let i=0;i<8;i++){
  spine.push(flesh(hunter,0,.89+.18*Math.sin(i*.62),i*.265,.47-i*.036,.48-i*.033,.38,i%2?0x713229:0x462329))
  for(const s of [-1,1]){
   const joint=new T.Group();hunter.add(joint);joint.position.set(0,.84,i*.265)
   box(s*.48,.18,0,.99,.102,.127,ivory,joint).rotation.z=s*.48
   const knee=new T.Group();joint.add(knee);knee.position.set(s*.91,.41,0)
   box(s*.06,-.63,0,.108,1.29,.094,0x8e5142,knee).rotation.z=s*.096
   box(s*.12,-1.23,-.063,.09,.075,.22,ivory,knee)
   const band=hoop(s*.06,-.63,0,.088,0xf6bc52,knee)
   band.rotation.x=Math.PI/2;band.rotation.y=s*.19
   limbs.push({joint,knee,s,i})
  }
 }
 const skull=flesh(hunter,0,1,-.28,.47,.59,.42,0xffeee0)
 skull.material.map=shell
 flesh(hunter,0,.9,-.54,.29,.41,.19,0x210f19)
 // Offset rows of inward-facing enamel over a dark, tapered throat.
 for(let row=0;row<2;row++){
  const count=row?13:19
  for(let j=0;j<count;j++){
   const a=(j+row*.5)*2*Math.PI/count+.044*Math.sin(j*17)
   const len=(row?.063:.115)+.046*Math.sin(1+j*8)
   const tooth=new T.Mesh(new T.ConeGeometry(row?.018:.034,len,4),
    new T.MeshLambertMaterial({color:row?0x9a5142:ivory,flatShading:true}))
   hunter.add(tooth);tooth.rotation.z=a+Math.PI/2+.18*Math.cos(j*2.7)
   teeth.push({tooth,a,row})
  }
 }
 for(const s of [-1,1]){
  flesh(hunter,s*.145,1.26,-.553,.11,.08,.059,0x29121a)
  for(let i=0;i<3;i++){
   const eye=flesh(hunter,s*(.108+.046*i),1.275-.021*i,-.609,.024,.021,.017,0xefa352)
   eye.material.emissive.setHex(0xb35c15)
  }
  for(let j=0;j<3;j++){
   const feeler=new T.Mesh(new T.ConeGeometry(.047,.44-j*.058,5),new T.MeshLambertMaterial({color:0x67312a}))
   hunter.add(feeler);feeler.position.set(s*(.29+.045*j),1.28-j*.119,-.37)
   feeler.rotation.z=-s*(.55+j*.42)
  }
 }
 const larvae=[-1,1].map(s=>{
  const g=new T.Group();scene.add(g)
  for(let i=0;i<6;i++)flesh(g,0,.1*Math.sin(i),i*.17,.14,.13,.16,0xac7460)
  box(0,.065,-.14,.11,.033,.036,0xffdf8d,g,true)
  return g
 })
 const chase=pursuit()
 let struck=false,clock=0,beat=0,side=1,last=-1,owner
 return (run,stage,dt,paused,x,z,yaw,noise,shot,elapsed,still)=>{
  const here=stage>=22&&stage<=24
  const closing=paused&&shot==='shutter',purging=paused&&shot==='purge'
  const filmTime=still?1.55:elapsed
  if(!closing)struck=false
  if(closing&&!struck&&filmTime>=.76){
   struck=true
   noise(0,-1,0,true)
  }
  snag.visible=closing||stage===24
  leaks.forEach(({drop,ripple})=>{drop.visible=ripple.visible=here})
  hunter.visible=here&&stage!==24
  larvae.forEach(g=>g.visible=here)
  if(stage!==last||run!==owner){chase.reset(z);clock=beat=0;last=stage;owner=run}
  if(!here)return false
  if(!paused){clock+=dt;beat-=dt}
  const motion=clock+((closing||purging)&&!still?filmTime:0)
  water.offset.y=motion*.055
  leaks.forEach(({drop,ripple},i)=>{
   const u=(motion*.73+i*.319)%1
   drop.position.y=3.12-3.57*Math.min(1,u/.68)**2
   ripple.scale.setScalar(Math.max(.001,(u-.68)*5))
  })
  wheel.rotation.z=stage===22?(purging?1.55*Math.min(1,filmTime*.85):0):1.55
  gate.position.y=closing?2.96*(1-Math.min(1,filmTime/.76)**2):stage===23?2.96:0
  snag.rotation.x=.07*Math.sin(motion*4)
  ring.rotation.y=.23*Math.sin(motion*5)
  ring.position.z=-.42+.07*Math.sin(motion*3)
  hunter.rotation.y=stage===22?Math.PI:0
  hunter.position.set(110+.19*Math.sin(clock*3),.065*Math.sin(clock*6),stage===22?(purging?-5.3:-5.3+.68*Math.sin(clock)):closing?-16.59:chase.position)
  const cycle=motion*(stage===23?8.2:3.2)
  spine.forEach((v,i)=>v.position.x=.074*Math.sin(cycle-i*.79))
  for(const {joint,knee,s,i} of limbs){
   const phase=cycle-i*.79+(s<0?Math.PI:0)
   joint.position.x=spine[i].position.x
   joint.rotation.y=s*.37*Math.cos(phase)
   joint.rotation.z=s*.13*Math.max(0,Math.sin(phase))
   knee.rotation.x=-.41*Math.max(0,Math.sin(phase))
  }
  for(const {tooth,a,row} of teeth){
   const gap=(row?.55:1)*(.87+.13*Math.sin(motion*4+a*2))
   tooth.position.set(.205*gap*Math.cos(a),.91+.28*gap*Math.sin(a),row?-.733:-.707)
  }
  larvae.forEach((g,i)=>{
   g.position.set(110+(i?1:-1)*1.96,.14+.32*Math.sin(clock*2+i),-3-i*8+2*Math.cos(clock*1.3+i))
   g.children.slice(0,6).forEach((segment,j)=>{
    segment.position.x=.09*Math.sin(motion*5-j*.82)
    segment.position.y=.12*Math.cos(motion*5-j*.82)
   })
   g.children[6].position.copy(g.children[0].position);g.children[6].position.z=-.14
  })
  if(paused)return false
  if(beat<=0){
   side*=-1
   const stalk=stage===23
   noise(stalk?hunter.position.x-x+side*.8:110+side*2.5-x,stalk?chase.position-z:-2, yaw,!stalk)
   beat=stalk?.39:1.4
  }
  return stage===23&&chase.advance(dt,z)
 }
}
