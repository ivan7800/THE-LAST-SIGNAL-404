import * as T from 'three'

// Local platform coordinates. The train and its passengers move as one.
export function station(scene:T.Scene,box,sign,tile,steel,masonry){
 const deck=(u,y,z,w,h,d,c)=>box(70+u,y,z,w,h,d,c)
 const brass=0xb28249,red=0x8e3024,wood=0x64372a
 for(let i=6;i>=-18;i-=2)deck(0,-.12,i,5,.24,2,tile)
 deck(0,2,7,5,4,.2,steel)
 for(let i=6;i>=-18;i-=2)deck(-2.54,2,i,.2,4,2,masonry)
 deck(0,2,-19,5,4,.2,steel)
 deck(2.15,.011,-6,.16,.022,26,0xe5ae42)
 deck(4,-.92,-6,3,.18,60,steel)
 for(const x of [3.3,4.7])deck(x,-.62,-6,.095,.15,60,steel)
 for(let z=6;z>=-18;z-=2){
  deck(0,3.8,z,5,.15,2,steel)
  deck(0,3.6,z,5,.24,.14,wood)
  deck(-2.38,1,z,.1,.36,2,red)
  for(const dz of [0,1])deck(4,-.77,z+dz,2.6,.12,.19,wood)
  if(z%4===0){
   deck(2.33,1.8,z,.16,3.6,.16,steel)
   box(70,3.42,z,1.5,.07,.17,0xffd798,scene,true)
   sign(67.59,2.21,z,2.7,.64,'VALLFOSCA','#193539','#ffebb2').rotation.y=Math.PI/2
  }
 }
 for(const z of [-5,-16]){
  for(let i=0;i<5;i++)deck(-1.85+i*.11,.48,z,.09,.08,2.4,wood)
  for(let i=0;i<4;i++)deck(-1.96,.68+i*.126,z,.08,.102,2.4,wood)
  for(const s of [-1,1])deck(-1.65,.23,z+s,.49,.46,.08,steel)
 }
 deck(-1.48,.78,0,.62,1.56,.54,red)
 deck(-1.48,1.33,.285,.44,.066,.04,0x151017)
 deck(-1.48,1.31,.37,.28,.01,.22,0xffe6bd)
 sign(68.52,1.05,.29,.56,.18,'VALIDAR')
 sign(70,2.83,0,3.7,.66,'ANDANA  2   /   06.24')
 for(const s of [-1,1]){
  deck(s*1.82,1.7,-11,1.36,3.4,.28,steel)
  deck(s*1.14,1.7,-10.84,.045,3.4,.07,brass)
 }
 sign(70,2.85,-10.81,2.54,.56,'SORTIDA')
 deck(0,1.24,-18.81,2.6,2.48,.2,wood)
 for(let i=-3;i<=3;i++)deck(i*.31,1.64,-18.68,.22,.93,.04,0x241d21)
 sign(70,2.83,-18.8,2.6,.54,'CONTROL  /  03.17')
 deck(0,.98,-17.35,1.25,1.96,.62,steel)
 sign(70,1.65,-17.02,1.04,.34,'PASO')
 const train=new T.Group();train.position.x=70;scene.add(train)
 const part=(x,y,z,w,h,d,c,lit=false)=>box(x,y,z,w,h,d,c,train,lit)
 part(4,.3,0,2.7,1.24,29,red)
 part(4,2.47,0,2.7,.86,29,steel)
 part(4,.85,0,2.76,.08,29,brass)
 for(let i=-7;i<=7;i++){
  const z=i*1.91
  part(2.72,1.49,z,.08,1.12,1.7,0xf5b471,true)
  part(2.7,1.46,z+.89,.21,1.24,.23,wood)
  part(2.61,1.03,z,.06,.36,.66,0x151218,true)
  part(2.61,1.42,z,.06,.49,.34,0x151218,true)
  part(2.55,1.5,z+.07,.04,.04,.05,0xffdf8d,true)
 }
 const glow=new T.PointLight(0xff9a50,0,8,1.6);scene.add(glow)
 let start=-1
 return (t,stage,z,beep)=>{
  if(stage!==20)start=-1
  if(stage===20&&z<0&&start<0){start=t;beep(87)}
  train.visible=start>=0&&t-start<7
  train.position.z=16-(t-start)*7.8
  glow.position.set(71.6,2,z)
  glow.intensity=train.visible?6+3*Math.sin((t-start)*25):0
 }
}
