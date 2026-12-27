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

export function drainage(scene:T.Scene,box,sign,hoop,tile,steel){
 const red=0x9d341f,iron=0x433839,ivory=0xcab69a
 const block=(x,y,z,w,h,d,c)=>box(110+x,y,z,w,h,d,c)
 for(let z=6;z>=-26;z-=2){
  block(0,-.08,z,3.2,.16,2,tile)
  block(0,-.5,z,6,.12,2,0x123438)
  block(0,3.75,z,6,.25,2,steel)
  for(const s of [-1,1]){
   block(s*3,1.58,z,.18,4.2,2,tile)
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
 const limbs=[]
 function flesh(g,x,y,z,w,h,d,color){
  const m=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color,flatShading:true}))
  m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
 }
 for(let i=0;i<8;i++){
  flesh(hunter,0,.89+.18*Math.sin(i*.62),i*.265,.47-i*.036,.48-i*.033,.38,i%2?0x713229:0x462329)
  for(const s of [-1,1]){
   const joint=new T.Group();hunter.add(joint);joint.position.set(0,.84,i*.265)
   box(s*.48,.18,0,.99,.102,.127,ivory,joint).rotation.z=s*.48
   box(s*.97,-.23,0,.108,1.38,.094,0x8e5142,joint).rotation.z=s*.19
   const band=hoop(s*.97,-.23,0,.088,0xf6bc52,joint)
   band.rotation.x=Math.PI/2;band.rotation.y=s*.19
   limbs.push({joint,s,i})
  }
 }
 flesh(hunter,0,1,-.28,.47,.59,.42,0xddd0ac)
 flesh(hunter,0,.9,-.54,.29,.41,.19,0x210f19)
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6
  box(.205*Math.cos(a),.91+.28*Math.sin(a),-.685,.049,.12,.038,ivory,hunter).rotation.z=a-Math.PI/2
 }
 for(const s of [-1,1])box(s*.145,1.26,-.58,.079,.049,.044,0xffac59,hunter,true)
 const larvae=[-1,1].map(s=>{
  const g=new T.Group();scene.add(g)
  for(let i=0;i<6;i++)flesh(g,0,.1*Math.sin(i),i*.17,.14,.13,.16,0xac7460)
  box(0,.065,-.14,.11,.033,.036,0xffdf8d,g,true)
  return g
 })
 const chase=pursuit()
 let clock=0,beat=0,side=1,last=-1,owner
 return (run,stage,dt,paused,x,z,yaw,noise)=>{
  const here=stage>=22
  hunter.visible=here&&stage!==24
  larvae.forEach(g=>g.visible=here)
  if(stage!==last||run!==owner){chase.reset(z);clock=beat=0;last=stage;owner=run}
  if(!here)return false
  if(!paused){clock+=dt;beat-=dt}
  wheel.rotation.z=stage===22?0:1.55
  gate.position.y=stage===24?3:0
  hunter.rotation.y=stage===22?Math.PI:0
  hunter.position.set(110+.19*Math.sin(clock*3),.065*Math.sin(clock*6),stage===22?-5.3+.68*Math.sin(clock):chase.position)
  for(const {joint,s,i} of limbs)joint.rotation.x=s*.51*Math.sin(clock*7+i*.79)
  larvae.forEach((g,i)=>{
   g.position.set(110+(i?1:-1)*1.96,.14+.32*Math.sin(clock*2+i),-3-i*8+2*Math.cos(clock*1.3+i))
   g.rotation.z=clock*2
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
