import * as T from 'three'

// Scenery only. Keep the centre of each passage and the objective markers clear.
export function atmosphereProps(scene:T.Scene,box,sign,tube,hoop){
 const enamel=0xd4c59d,ink=0x241d21,rust=0x813722
 const dial=new T.Group()
 dial.position.set(1.66,2.64,-1.78);scene.add(dial)
 const disc=new T.Mesh(new T.CircleGeometry(.435,32),new T.MeshBasicMaterial({color:enamel}))
 dial.add(disc);hoop(0,0,0,.446,ink,dial)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  box(.36*Math.sin(a),.36*Math.cos(a),.012,.025,i%3?.053:.104,.01,ink,dial,true).rotation.z=-a
 }
 function hand(length:number,color:number,z:number){
  const g=new T.Group();dial.add(g)
  box(0,length*.4,z,.026,length,.01,color,g,true);return g
 }
 const hour=hand(.24,ink,.03),minute=hand(.33,ink,.045),second=hand(.406,rust,.06)
 // A transfusion stand and the line that empties back into the bag.
 box(-1.27,1.19,-6.49,.033,2.38,.033,0x899387)
 box(-1.46,2.36,-6.49,.42,.035,.035,0x899387)
 hoop(-1.57,2.28,-6.49,.072,ink)
 box(-1.57,2.02,-6.49,.31,.43,.075,enamel)
 box(-1.57,1.94,-6.445,.27,.25,.02,0x782429)
 sign(-1.57,2.15,-6.435,.26,.098,'O NEG')
 const line=new T.CatmullRomCurve3([[-1.57,1.8,-6.49],[-1.43,1.44,-6.47],[-1.52,1.18,-6.99],[-1.81,1.16,-7.3]].map(([x,y,z])=>new T.Vector3(x,y,z)))
 tube(line.points.map(p=>p.toArray()),0x9b8970,.016)
 const drops=Array.from({length:5},()=>box(0,0,0,.042,.065,.042,0xb32b26,newGroup(),true))
 function newGroup(){const group=new T.Group();scene.add(group);return group}
 // Carbon copies and binders, filed by year.
 for(let i=0;i<3;i++){
  const y=1.52+i*.48
  box(18.5,y,-6.19,1.44,.048,.29,0x473026)
  for(let j=0;j<10;j++){
   const x=17.9+j*.132
   box(x,y+.22,-6.18,.117,.4,.24,[0x58402f,0x333637,0x57342a][(j+i)%3])
   box(x,y+.29,-6.054,.073,.15,.012,enamel)
   box(x,y+.097,-6.054,.047,.045,.012,ink)
  }
 }
 sign(18.52,3.12,-6.06,1.35,.32,'1989 — 1998')
 const papers=Array.from({length:12},(_,i)=>{
  const g=newGroup()
  box(0,0,0,.29,.008,.38,i%3?enamel:0x996453,g)
  for(let j=0;j<4;j++)box(0,.006,-.1+j*.043,.2,.003,.009,ink,g)
  box(.07,.006,.11,.08,.003,.045,rust,g)
  return g
 })
 return (t:number,stage:number,z:number,still:boolean)=>{
  const rewind=stage===12
  const mins=197-(rewind?Math.floor(t):0)
  hour.rotation.z=-mins*Math.PI/360;minute.rotation.z=-mins*Math.PI/30
  second.rotation.z=(rewind?1:-1)*Math.floor(t)*Math.PI/30
  drops.forEach((v,i)=>{
   const phase=(i*.2+t*.34)%1
   v.position.copy(line.getPoint(stage>=5?1-phase:phase))
  })
  const wind=stage===11?Math.max(0,1-Math.abs(z+5.7)/6):0
  papers.forEach((g,i)=>{
   const a=t*.66+i*2.4,r=still?0:wind
   g.position.set(18.24+i%3*.3+r*(.61+.56*Math.sin(a)),.936+i*.01+r*(1.12+.97*Math.sin(a*.81)), -5.56+i%2*.18+r*1.22*Math.cos(a))
   g.rotation.set(r*Math.cos(a),i*.37+r*t,r*Math.sin(a))
  })
  return wind
 }
}
