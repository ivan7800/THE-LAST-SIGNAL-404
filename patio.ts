import * as T from 'three'

// Coordinates relative to the centre of the reservoir.
export const yardTargets=[[-3,5],[-6,-4],[6,-4],[4,4],[-4,-7],[0,-3],[0,8]]
export function yardValid(x:number,z:number){
 const u=x-210
 return Math.abs(u)<8.7&&Math.abs(z)<8.7&&!(Math.abs(u)<2.78&&Math.abs(z)<2.78)
  &&!yardTargets.some(([a,b])=>Math.abs(u-a)<.7&&Math.abs(z-b)<.68)
}
export function courtyard(scene:T.Scene,box,sign,tube,hoop,wall,grate,water){
 const steel=0x30414a,rust=0x833e28
 const b=(u,y,z,w,h,d,c)=>box(210+u,y,z,w,h,d,c)
 for(let i=-8;i<=8;i+=2){
  for(let j=-8;j<=8;j+=2){
   if(Math.abs(i)<3&&Math.abs(j)<3)continue
   b(i,-.09,j,2,.18,2,grate)
  }
  for(const s of [-1,1]){
   b(i,1,s*9,2,2,.25,wall)
   b(s*9,1,i,.25,2,2,wall)
   b(i,2.1,s*9,2,.08,.28,steel)
   b(s*9,2.1,i,.28,.08,2,steel)
  }
 }
 const surface=b(0,-.17,0,6,.12,6,water)
 for(const side of [-1,1]){
  b(side*2.9,-.85,0,.2,1.7,6,wall)
  b(0,-.85,side*2.9,6,1.7,.2,wall)
 }
 for(const s of [-1,1]){
  b(s*2.7,-.08,0,.62,.16,6,grate)
  b(0,-.08,s*2.7,6,.16,.62,grate)
  for(const j of [-2.4,0,2.4]){
   b(s*2.4,.51,j,.085,1.04,.085,rust)
   b(j,.51,s*2.4,.085,1.04,.085,rust)
  }
  for(const y of [.5,1.02]){
   b(s*2.4,y,0,.079,.063,4.9,steel)
   b(0,y,s*2.4,4.9,.063,.079,steel)
  }
  // Mountain silhouettes outside the playable deck.
  for(let i=-5;i<=5;i++){
   const h=3+Math.abs(Math.sin(i*17+s))*6
   const ridge=new T.Mesh(new T.ConeGeometry(5,h,5),new T.MeshBasicMaterial({color:0x151e2b}))
   ridge.position.set(210+i*3,h*.5,s*13);scene.add(ridge)
  }
  // Twin stations with colour and text cues.
  b(6*s,.63,-4,1.05,1.26,.94,steel)
  b(6*s,1.43,-4,1.04,.58,.68,rust)
  b(6*s,2.57,-4,2.68,.17,2.55,steel)
  sign(210+6*s,2.3,-2.91,2,.45,s<0?'OESTE  /  A':'ESTE  /  B',s<0?'#16525e':'#8c341d')
  for(const v of [-1,1]){
   b(6*s+v,1.26,-5,.102,2.53,.1,steel)
   box(210+6*s+v*.27,1.5,-3.641,.17,.1,.041,s<0?0x8eedff:0xff904d,scene,true)
  }
  for(let i=-1;i<2;i++)b(s*7.9,.21,2.8+i*.35,.27,.39,8,steel)
  tube([[210+s*6,2.61,-4],[210+s*4,2.99,-5],[210,4.92,-8]],0x110e13,.045)
 }
 b(-3,1,5,1.24,2,.18,steel)
 sign(207,1.59,5.13,1.16,.41,'COTA  404')
 sign(207,1.04,5.13,1.14,.28,'A   /   B','#b9ac84','#241d18')
 b(-4,.85,-7,1.26,1.7,.76,rust)
 sign(206,1.42,-6.59,1.21,.38,'REPETIDOR')
 for(let j=0;j<3;j++)hoop(205.64+j*.36,.96,-6.6,.128,0xcf984b)
 b(0,.92,-3,1,1.84,.49,steel)
 hoop(210,1.23,-3.28,.315,rust)
 sign(210,1.72,-3.3,.96,.26,'DESAGÜE').rotation.y=Math.PI
 b(0,1.52,8.52,2.7,3.04,.7,wall)
 b(0,1.19,8.1,1.6,2.38,.16,steel)
 sign(210,2.63,8.04,1.69,.45,'CONTROL','#183d33').rotation.y=Math.PI
 sign(210,1.45,7.99,.5,.5,'▲','#1f694f').rotation.y=Math.PI
 for(let j=0;j<9;j++){
  const y=j*.83+.42
  for(const s of [-1,1]){
   b(s*.45,y,-8,.083,.9,.09,rust)
   b(0,y,-8,.065,1.23,.07,steel).rotation.z=s*.82
  }
 }
 const fx=new T.Group();scene.add(fx);fx.position.x=210
 const lamp=box(0,7.7,-8,.32,.4,.32,0xfb3c22,fx,true)
 const rain=new Float32Array(400*6)
 const mesh=new T.BufferGeometry()
 const attr=new T.BufferAttribute(rain,3);mesh.setAttribute('position',attr)
 const shower=new T.LineSegments(mesh,new T.LineBasicMaterial({color:0xa7cfe4,transparent:true,opacity:.38}))
 shower.frustumCulled=false;fx.add(shower)
 const heads=new T.Group();fx.add(heads)
 for(let j=-2;j<=2;j++){
  const face=new T.Mesh(new T.IcosahedronGeometry(.2,1),new T.MeshLambertMaterial({color:0xb8a78d}))
  face.position.set(j*.53,0,.46*Math.sin(j*4));heads.add(face)
  for(const side of [-1,1])box(j*.53+side*.074,.026,face.position.z-.17,.04,.021,.015,0x23171b,heads)
 }
 return (stage,t,drained)=>{
  fx.visible=stage>=29
  if(!fx.visible)return
  lamp.material.color.setHex(Math.sin(t*2)>.4?0xff4928:0x821f19)
  water.offset.y=t*.043
  shower.visible=drained!==false
  surface.position.y=drained?-1.5:drained===false?-.07:-.17
  heads.visible=stage>=34&&!drained
  heads.position.y=.046+.095*Math.sin(t*2)
  for(let i=0;i<400;i++){
   const x=(i*41.637)%18-9,z=(i*73.836)%18-9,y=6-((t*6.8+i*1.738)%6)
   const k=i*6
   rain[k]=x;rain[k+1]=y;rain[k+2]=z
   rain[k+3]=x+.048;rain[k+4]=y-.22;rain[k+5]=z
  }
  attr.needsUpdate=true
 }
}
