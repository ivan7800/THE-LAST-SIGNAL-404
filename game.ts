import {metrics,summary} from './balance'
import {errands,returnWard} from './retorno'
import {acting,bindCostume} from './retrato'
import {courtyard,yardTargets,yardValid} from './patio'
import {act,chapters,opening} from './capitulos'
import {readSide,writeSide,slotVersion} from './guardado'
import {exchange} from './central'
import {surface} from './superficies'
import {keepsakes,moments} from './hora'
import {drainage,pressure} from './drenaje'
import {haunting,notes,type Notebook} from './recuerdos'
import {atmosphereProps} from './atmosfera'
import {station} from './apeadero'
import {production,inserts,shotAt,extraShot} from './cine'
import {createEchoes} from './ecos'
import {route,steps} from './guia'
import {controller,graphics,config,profiles,change,sensitivity,vertical,deadzones,axis as stick,fullScreen,notice} from './motor'
import {read,write,restore,key} from './guardado'
import {cases} from './casos'
import {boards,recovery} from './mesas'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
const $=(s:string)=>document.querySelector(s) as HTMLElement
const {scene,cam,r}=graphics()
scene.fog=new T.FogExp2(0x140e14,.083)
scene.background=new T.Color(0x140e14)
scene.add(new T.HemisphereLight(0xffead5,0x765762,.85))
function light(x,y,z,color,i,d){
 const l=new T.PointLight(color,i,d,1.5);l.position.set(x,y,z);scene.add(l);return l
}
const lamp=light(0,1,0,0xffddb4,2,4)
function texture(label='',bg='#666860',ink='#f9ebce',floor=false){
 const c=document.createElement('canvas');c.width=128;c.height=128
 const g=c.getContext('2d')!;g.fillStyle=bg;g.fillRect(0,0,128,128)
 g.fillStyle='#14141688';g.fillRect(0,0,128,3);g.fillRect(0,0,2,128)
 if(floor){
 for(let q=0;q<128;q+=8){g.fillStyle='#100c0c44';g.fillRect(q,0,1,128);g.fillStyle='#f8c89222';g.fillRect(q+1,0,1,128)}
}
 if(!label){
 const border=g.createLinearGradient(0,0,0,128)
 border.addColorStop(0,'#09070599');border.addColorStop(.15,'#09070500');border.addColorStop(.78,'#13080500');border.addColorStop(1,'#130805bb')
 g.fillStyle=border;g.fillRect(0,0,128,128)
 for(const x of [6,121])for(const y of [6,121]){
  for(let n=0;n<65;n++){
   g.fillStyle=n%4?'#6c2b1280':'#da864055'
   g.fillRect(x+Math.random()*9-4,y+Math.random()*10-4,1,Math.random()*5)
  }
 }
 if(!floor){g.fillStyle='#160c0866';g.fillRect(0,108,128,12);g.fillStyle='#bfaa8277';g.fillRect(0,108,128,1)}

 g.fillStyle=floor?'#181c1d55':'#162c30aa';g.fillRect(0,74,128,54)
 g.fillStyle='#ce522b';if(!floor)g.fillRect(0,70,128,3)
 for(let x of [6,121])for(let y of [6,121]){g.fillStyle='#191919';g.fillRect(x,y,3,3)}
 for(let i=0;i<80;i++){g.fillStyle='#310d041a';g.fillRect(Math.random()*128,Math.random()*128,1,Math.random()*40)}
 }
 for(let i=0;i<7000;i++){g.fillStyle=Math.random()>.5?'#0002':'#fff1';g.fillRect(Math.random()*128,Math.random()*128,1,1)}
 g.fillStyle=ink;g.textAlign='center';g.font='bold 30px monospace';g.fillText(label,64,78,116)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;return t
}
const ceramic=surface('ceramic'),grate=surface('tread'),wood=surface('wood'),masonry=surface('seep')
const wall=texture(),tile=texture('','#424344','',true),steel=0x323234
function box(x,y,z,w,h,d,c:any=steel,parent:any=scene,lit=false){
 const opt=c.isTexture?{map:c}:{color:c}
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),lit?new T.MeshBasicMaterial(opt):new T.MeshLambertMaterial(opt))
 m.position.set(x,y,z);parent.add(m);return m
}
function sign(x,y,z,w,h,label,bg='#182022',ink='#ffdfab'){
 return box(x,y,z,w,h,.03,texture(label,bg,ink),scene,true)
}
for(let z=5;z>=-17;z-=2){
 for(let x of [-2,0,2]){box(x,-.06,z,2,.12,2,z<-2&&z>-10?ceramic:grate);box(x,3.27,z,2,.12,2,tile)}
 for(let s of [-1,1]){
 box(3.1*s,1.6,z,.2,3.2,2,wall)
 box(2.91*s,1.6,z-1,.17,3.2,.15)
 for(let i=0;i<3;i++)box(s*(2.1+i*.27),2.95,z,.19,.19,2,i===1?0x973b20:steel)
 box(.83*s,.006,z,.055,.01,1.85,0xc89037)
 }
}
let lights=[]
for(let z of [3,-1,-5,-9,-13,-17]){
 const red=z===-5||z===-17
 box(0,3.13,z,2,.15,.55);box(0,3.04,z,1.8,.04,.32,red?0xff4923:0xc2ffff,scene,true)
 lights.push(light(0,2.7,z,red?0xff3215:0x9fffff,red?10:6,6))
}
for(let z of [6,-18,-2,-10]){
 for(let s of [-1,1])box(s*1.95,1.6,z,2.1,3.2,.25,wall)
 box(0,2.84,z,1.8,.75,.3)
 if(z===6||z===-18)box(0,1.3,z,2,2.6,.2,tile)
 else sign(0,2.83,z+.17,1.58,.51,z===-2?'02  CLÍNICA':'03  RADIO')
}
let solids=[]
function desk(x,z,w,d,h=.88){
 box(x,h/2,z,w,h,d,tile);box(x,h,z,w+.06,.07,d+.06,0x99978c)
 solids.push([x,z,w/2+.24,d/2+.24])
}
function crt(x,z,label){
 desk(x,z,2.4,1)
 box(x,1.34,z,1.33,.88,.72,0x858477)
 const screen=sign(x,1.36,z+.38,1.15,.66,label,'#062421','#78ffba')
 const glow=light(x,1.4,z+.65,0x42ffb2,1.6,2)
 for(let i=0;i<8;i++)box(x-.5+i*.14,.95,z+.45,.1,.04,.14)
 return {screen,glow,base:screen.material.map}
}
const terminal=crt(-1.6,.4,'▶ 03:17');crt(0,-16.7,'ON AIR')
const signalColor=new T.Color()
const warnings=[texture('NO CUELGUES','#301110','#ffc4a0'),texture('RESPIRA','#082526','#bde8cc'),texture('TE GRABA','#301110','#ffc4a0')]
sign(-1.6,1.35,0,1,.45,'03:17','#092520','#87ffc4').rotation.y=Math.PI
for(let z of [1,-7,-13]){
 desk(2.37,z,1,2,2.38)
 for(let i=0;i<10;i++){
 box(1.84,.22+i*.21,z,.05,.16,1.78)
 for(let j=0;j<4;j++)box(1.8,.22+i*.21,z+.68-j*.17,.03,.05,.09,j===i%4?0xff5726:0x69716b,scene,true)
 }
}
desk(-2,-7.7,1.65,3,.6);box(-2,.77,-7.7,1.54,.29,2.9,0xc6bda8)
box(-2,1,-7.5,1.23,.38,2.1,0x566961)
for(let i=0;i<6;i++)box(-2,1.11,-8.6+i*.07,.51,.44,.073,i%2?0xa2987d:0xeee0be)
sign(-1.85,2,-9.84,1.25,1,'+','#86342a')
desk(1.86,-9.3,1.8,.74,1.85);sign(1.86,1.46,-8.9,1.5,.57,'A  B  C','#92331a')
desk(-2,-13,1.4,1.1);sign(-2,1.18,-12.49,1.1,.54,'REC 05')
// Rigid low-poly segments attached to an articulated bone hierarchy.
function actor(X,Z,miner=false,rail=false,operator=false){
 const root=new T.Group();scene.add(root);root.position.set(X,0,Z)
 const bones:T.Bone[]=[]
 function joint(parent,x,y,z){
  const bone=new T.Bone();parent.add(bone);bone.position.set(x,y,z);bones.push(bone);return bone
 }
 function shape(parent,x,y,z,w,h,d,c,top=1,n=8){
  const mesh=new T.Mesh(new T.CylinderGeometry(.5*top,.5,1,n),new T.MeshLambertMaterial({color:c,flatShading:true}))
  mesh.scale.set(w,h,d);mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 const uniform=operator?0x743952:rail?0x243658:miner?0xb65320:0x397b74,skin=operator?0xd4b89c:miner?0xa66948:0xe1a27f,hair=operator?0x3c2923:rail?0x938776:miner?0x372928:0x281a1c
 const hip=joint(root,0,.88,0),body=joint(hip,0,.07,0),neck=joint(body,0,.49,0)
 shape(hip,0,.02,0,.42,.24,.31,uniform,.88)
 shape(body,0,.19,0,.35,.42,.26,uniform,1.39)
 shape(body,0,.04,0,.39,.066,.31,0x231e21)
 box(.12,.29,.175,.128,.09,.014,0xeee3c5,body)
 box(.11,.29,.185,.07,.015,.01,0x523e36,body)
 if(operator){
  box(0,.35,.177,.14,.08,.019,0xf4d9b3,body)
  for(let i=0;i<4;i++)box(0,.09+i*.06,.182,.018,.018,.012,0xf5c686,body)
 }else if(rail){
  for(let i=0;i<3;i++)box(.125,.218-i*.036,.182,.093,.014,.013,0xc99446,body)
  hoop(-.11,.314,.184,.044,0xe5bd59,body)
 }else if(miner){
  box(0,.35,.184,.33,.041,.019,0xe3b459,body)
  for(let i=0;i<6;i++)box(-.09+i*.021,.312-i*.025,.188,.041,.035,.01,0x462e23,body)
 }else{
  box(.154,.297,.197,.013,.055,.008,0xb7382d,body)
  box(.154,.297,.198,.046,.014,.008,0xb7382d,body)
  box(-.126,.277,.189,.021,.134,.021,0x233d64,body).rotation.z=.14
 }
 shape(body,0,.46,0,.16,.17,.15,skin)
 shape(neck,0,.12,0,.232,.31,.255,skin,1.3)
 shape(neck,0,.265,-.026,.317,.14,.319,hair,.81)
 shape(neck,0,.136,-.087,.31,.24,.197,hair)
 shape(neck,0,.106,.143,.042,.075,.05,skin,.3,5)
 const mouth=box(0,.044,.145,.081,.013,.018,0x481e21,neck)
 if(operator){
  shape(neck,0,.24,-.19,.25,.23,.22,hair)
  for(const s of [-1,1]){
   shape(neck,s*.129,.185,-.081,.138,.294,.206,hair,.81)
   shape(neck,s*.092,.255,.087,.162,.116,.141,hair).rotation.z=s*.48
   shape(neck,s*.161,.025,.035,.038,.045,.04,0xd4ad63)
   box(s*.125,.039,.096,.008,.063,.008,0x966659,neck).rotation.z=s*.2
  }
  tube([[-.18,.15,0],[-.14,.36,0],[0,.4,0],[.14,.36,0],[.18,.15,0]],0x26202a,.02,neck)
  for(const s of [-1,1]){
   shape(neck,s*.18,.14,0,.184,.073,.18,0x211c22).rotation.z=1.57
   hoop(s*.062,.144,.158,.049,0xb5804c,neck)
  }
  tube([[-.18,.13,0],[-.195,.021,.135],[-.116,.012,.208]],0x211c22,.011,neck)
  box(-.11,.012,.205,.05,.039,.042,0x231e21,neck)
 }else if(rail){
  shape(neck,0,.32,0,.4,.14,.4,uniform,1.15)
  shape(neck,0,.269,0,.392,.035,.395,0xd1a357)
  box(0,.25,.16,.34,.026,.18,0x151723,neck)
  box(0,.322,.216,.075,.05,.014,0xf2bc60,neck)
  box(0,.072,.16,.136,.036,.03,hair,neck)
  for(const s of [-1,1])hoop(.059*s,.144,.157,.052,0xb58a55,neck)
  box(-.066,.15,.185,.054,.31,.05,0x8c2934,body).rotation.z=-.22
 }else if(miner){
 shape(neck,0,.31,0,.37,.14,.38,0xe29d25,.58)
 shape(neck,0,.25,.033,.39,.032,.44,0xfcb539)
 box(0,.3,.172,.12,.08,.05,0xffedb5,neck,true)
 shape(neck,0,.001,0,.26,.09,.28,hair,1.08)
 }else{
 shape(neck,0,.24,-.2,.19,.16,.18,hair)
 shape(neck,-.112,.21,.091,.077,.19,.103,hair,1.45).rotation.z=-.29
 box(0,.054,.14,.226,.103,.057,0x99bebb,neck)
 }
 const role=operator?'operator':rail?'rail':miner?'miner':X===214?'shore':'ward'
 // Personal details visible in the close shots
 for(const sign of [-1,1]){
  box(sign*.062,.158,.15,.062,.006,.009,hair,neck).rotation.z=sign*.08
  shape(neck,sign*.118,.18,.046,.039,.096,.054,hair,.76,5)
  if(operator||rail)box(sign*.099,.146,.11,.015,.009,.106,0xba9459,neck).rotation.y=sign*.35
  if(!miner&&!operator&&!rail){
   tube([[sign*.105,.078,.154],[sign*.15,.124,.022],[sign*.145,.085,-.04]],0xc8d7ce,.004,neck)
   shape(neck,sign*.134,.073,.02,.018,.021,.018,0xd7b571)
  }
 }
 if(operator||rail)box(0,.15,.172,.03,.008,.01,0xc0a067,neck)
 if(miner){
  for(let i=0;i<7;i++)box(.046+i*.011,.091+i*.005,.143-i*.002,.014,.025-(i%3)*.006,.009,0x603829,neck).rotation.z=-.42
  for(const sign of [-1,1])box(sign*.13,.291,.105,.052,.044,.031,0xecc570,neck).rotation.y=sign*.76
 }else if(rail){
  for(let j=0;j<3;j++)box(.013,.113+j*.062,.174,.017,.017,.014,0xd59f58,body)
 }else if(operator){
  for(let j=0;j<4;j++)box(-.15+j*.012,.243+j*.009,.091,.012,.05,.024,0xb78870,neck).rotation.z=-.54
 }else{
  for(const y of [.034,.058,.082])box(0,y,.169,.192,.005,.006,0x739c98,neck)
  if(role==='shore')for(let j=0;j<6;j++)box(-.118+j*.043,.21,.115,.014,.096-(j%3)*.021,.067,hair,neck).rotation.z=-.22
 }
 const arms=[],eyes=[],legs=[],brows=[],hands=[]
 for(const side of [-1,1]){
  shape(body,side*.213,.325,0,.159,.178,.226,uniform,.85)
  shape(neck,side*.086,.096,.09,.078,.079,.065,skin,.93)
  box(side*.062,.143,.138,.059,.022,.012,0xc3ac91,neck)
  box(side*.087,.104,.129,.038,.007,.011,0x88564c,neck).rotation.z=side*.19
 }
 if(!miner&&!rail&&!operator){
  for(const yy of [.27,.38])tube([[-.064,yy,.172],[-.018,yy+.012,.19],[.04,yy-.02,.178]],0x235851,.006,body)
 }
 for(const side of [-1,1]){
  box(.098*side,.125,.124,.055,.015,.012,0x985446,neck).rotation.z=side*.16
  box(.11*side,.398,.145,.16,.061,.041,miner?0x733522:0x9eaead,body).rotation.z=side*.49
  box(side*.122,.19,.16,.134,.128,.031,miner?0x863a21:0x32655f,body)
  if(miner){
   box(.174*side,.225,.165,.044,.364,.023,0xd7ac61,body).rotation.z=-side*.15
   hoop(.059*side,.144,.157,.052,0x302620,neck)
  }else if(!rail&&!operator){
   tube([[side*.106,.414,.145],[side*.096,.203,.193],[0,.112,.201]],0x191925,.009,body)

  }
 }
 if(!miner)shape(body,0,.117,.211,.059,.054,.03,0xbeb9af).rotation.x=1.57
 else box(0,.144,.159,.04,.01,.01,0x33231e,neck)

 for(const s of [-1,1]){
  const thigh=joint(hip,.11*s,0,0),knee=joint(thigh,0,-.415,0)
  shape(thigh,0,-.2,0,.17,.43,.185,miner?uniform:0x2d353d,1.27)
  shape(knee,0,-.18,0,.143,.39,.157,0x292831,1.19)
  box(0,-.399,.036,.172,.13,.259,0x171519,knee)
  legs.push([thigh,knee,s]);thigh.rotation.x=s*.081;knee.rotation.x=.06
  let upper=joint(body,.239*s,.34,0),elbow=joint(upper,0,-.306,0),hand=joint(elbow,0,-.24,0)
  shape(upper,0,-.122,0,.135,.354,.152,uniform,1.18)
  shape(upper,0,-.194,0,.155,.05,.164,miner?0xffdb77:0xd3ddd8)
  shape(elbow,0,-.122,0,.087,.26,.099,miner?uniform:skin,1.42)
  shape(hand,0,-.064,0,.083,.15,.105,miner?0x33211b:skin)
  upper.rotation.z=s*.13;arms.push([upper,elbow]);hands.push(hand)
  if(miner&&s===1){
   shape(hand,0,-.013,0,.11,.022,.118,0xf5c777)
   hoop(0,-.08,.068,.027,0xffcb58,hand)
  }
  for(let f=0;f<4;f++)shape(hand,0,-.139,(f-1.5)*.021,.034,.057,.019,miner?0x463027:skin)

  shape(neck,s*.135,.103,0,.045,.085,.057,skin)
  const lid=new T.Group();neck.add(lid);lid.position.set(s*.061,.144,.147)
  box(0,0,0,.056,.025,.009,0xcdbca2,lid)
  const pupil=box(0,0,.008,.024,.024,.01,0x211c1a,lid)
  box(-.004,.005,.015,.006,.006,.003,0xe5ccab,pupil,true)
  eyes.push({lid,pupil})
  box(.067*s,.118,.145,.049,.006,.006,miner?0x572f2c:0x9a5641,neck).rotation.z=s*.13
  if(rail)box(.089*s,.159,.143,.04,.004,.005,0x915743,neck).rotation.z=s*.28
  brows.push([box(s*.062,.172,.137,.072,.013,.018,hair,neck),s])
 }
 root.updateMatrixWorld(true)
 const key=role==='ward'?new T.Group():null
 if(key){
  hands[0].add(key)
  key.position.set(0,-.116,.051)
  const brass=0xe6b45e
  hoop(0,0,.035,.034,brass,key).rotation.x=Math.PI/2
  box(0,0,.121,.016,.018,.115,brass,key)
  for(const z of [.148,.173])box(.017,0,z,.037,.018,.014,brass,key)
 }
 bindCostume(bones,new Set([mouth,...brows.map(([b])=>b)]))
 const rig=new T.Skeleton(bones)
 return (t,visible,walking=false)=>{
  root.visible=visible;if(!visible)return
  if(key)key.visible=stage===1&&(!paused||shot==='nurse')
  const angle=Math.atan2(cam.position.x-X,cam.position.z-Z),close=Math.hypot(cam.position.x-X,cam.position.z-Z)<2.7
  const stride=walking?Math.sin(t*5.2)*Math.abs(Math.cos(t*1.3)):0
  root.position.z=walking?Z+.63*Math.sin(t*1.3):Z
  root.position.y=walking?.036*Math.abs(stride):0
  for(const [a,b,s] of legs){
   a.rotation.x=s*.081+s*stride*.44
   b.rotation.x=.06+Math.max(0,-s*stride)*.49
  }
  for(const [b,s] of brows)b.rotation.z=s*(close?.32+.08*Math.sin(t*3):.065)
  root.rotation.y=walking?Math.cos(t*1.3)*1.44:angle*.84
  body.rotation.x=(close?.044*Math.sin(t*.92):0)+.055+Math.sin(t*2)*.025
  body.rotation.z=Math.sin(t*.92)*.031
  neck.rotation.y=angle*.16+.17*Math.sin(t*.81)
  neck.rotation.x=.08*Math.sin(t*1.6)+(close?.042*Math.sin(t*4.4):0)
  const talking=paused&&(operator?shot==='operator':rail?shot==='inspector':miner?['worker','mine'].includes(shot):shot===(role==='shore'?'shore':'nurse'))
  const phase=(t+(rail?.89:miner?1.77:0))%(rail?5.1:miner?3.7:4.3)
  const blink=Math.min(1,Math.abs(phase-.104)*10)
  const glance=Math.sin(t*.95+Z)>.67?(rail?-.012:.012):0
  for(const {lid,pupil} of eyes){
   lid.scale.y=.06+blink*(talking&&miner?.64:.94)
   pupil.position.x=glance
  }
  for(const [b,s] of brows)b.position.y=.177+(talking&&s===1?.011*Math.sin(t*2.7):0)
  mouth.scale.y=talking&&Math.sin(t*3)>.1?1.3+.74*Math.sin(t*11):.78
  if(rail&&talking)neck.rotation.x+=.12*Math.sin(t*1.72)
  arms.forEach(([a,b],i)=>{
   const gesture=close&&i===Number(miner)?(.5+.5*Math.sin(t*1.75)):0
   a.rotation.x=(i===0?1:-1)*stride*.43-.13-.56*gesture+.045*Math.cos(t+i)
   b.rotation.x=-.2-gesture*.98
  })
  const seconds=Math.max(0,(performance.now()-cutStart)/1000)
  const side=miner||operator?1:0
  const [arm,forearm]=arms[side]
  arm.rotation.z=side?.13:-.13
  hands[side].rotation.z=neck.rotation.z=0
  if(talking){
   const [lift,reach,inward,turn,dip]=acting(seconds,role)
   arm.rotation.x=-.19-lift*reach
   arm.rotation.z+=inward*lift
   forearm.rotation.x=-.36-lift*(operator?1.87:1.55)
   hands[side].rotation.z=lift*(side?.54:-.52)
   neck.rotation.x+=dip
   neck.rotation.z=(miner?-.08:.085)*lift
   neck.rotation.y+=turn
   body.rotation.y=turn*.29
   mouth.scale.y=seconds<6&&Math.sin(seconds*3)>.1?1.3+.74*Math.sin(seconds*11):.78
  }else body.rotation.y=0
  root.updateMatrixWorld();rig.update()
 }
}
const nurse=actor(-1.52,-4.75),worker=actor(21.54,1.1,true)
solids.push([21.54,1.1,.56,.52])
function shade(X,Z,w,d){
 const g=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({transparent:true,opacity:.46,color:0x080508}))
 g.rotation.x=-Math.PI/2;g.position.set(X,.016,Z);g.scale.set(w,d,1);scene.add(g);return g
}
for(const [u,v,w] of [[-1.6,.4,1.56],[0,-16.7,1.58],[-2,-7.7,1.22],[20,-16.3,1.5],[21.54,-8.92,1.58]]){
 for(let layer=1;layer<4;layer++){
  const ao=shade(u,v,w+.14*layer,.64+.15*layer)
  ao.material.opacity=.13
 }
}
const footprint=shade(-1.52,-4.75,.42,.32)
shade(21.54,1.1,.45,.32)
for(const [u,v,w,d] of solids)shade(u,v,w*1.18,d*1.13)
for(let i=0;i<8;i++){
 const wire=new T.CatmullRomCurve3([new T.Vector3(-2.8,3,5-i*3),new T.Vector3(-1.65,2.52-.26*Math.sin(i),4-i*3),new T.Vector3(.58,3.19,3-i*3)])
 scene.add(new T.Mesh(new T.TubeGeometry(wire,12,.031,5,false),new T.MeshLambertMaterial({color:0x181416})))
}
for(let i=0;i<12;i++){
 let u=-2.77,v=2.7-i*1.64
 box(u,1.55,v,.31,3.1,.12,0x494447)
 box(u+.16,1.55,v,.04,.48,.13,0xcd602a)
}
for(let i=0;i<5;i++){
 let u=-2.54+i*.12
 box(u,.93,.73,.33,.012,.27,0xd4c59d).rotation.y=i*.4
}
for(let i=0;i<7;i++)box(-2.84,.85,-7.3+i*.2,.04,1.66,.19,i%2?0x506969:0x778784)
sign(-1.88,1.9,-1.85,1.32,.82,'VALL  98','#762719')
sign(1.94,1.86,-1.85,1.17,1.19,'01','#243339')
sign(0,2.7,5.65,1.48,.44,'↓  B2','#842912').rotation.y=Math.PI
light(0,2.1,5.35,0xff531e,3,3)
// Lower level: pump hall, records office and seismic shaft
const rock=surface('slate')
for(let j=5;j>=-17;j-=2){
 for(let u of [17,19,21,23]){
 box(u,-.09,j,2,.18,2,j<-10?rock:grate)
 box(u,3.9,j,2,.18,2,tile)
 }
 for(let s of [-1,1]){
 box(20+s*4,1.93,j,.17,3.86,2,j<-10?rock:masonry)
 box(20+s*3.4,1.93,j,.21,3.86,.22,0x612c20)
 box(20+s*.94,.012,j,.083,.017,1.76,0xe5a34d)
 if(j>0){
 const pump=new T.Mesh(new T.CylinderGeometry(.78,.78,3.4,12),new T.MeshLambertMaterial({color:0x3e635d}))
 pump.position.set(20+s*2.88,1.7,j);scene.add(pump)
 for(let y of [.24,1.44,2.88])box(20+s*2.88,y,j,1.64,.1,1.65,steel)
 }else if(j<-10){
 for(let h=0;h<4;h++){
 const stone=new T.Mesh(new T.DodecahedronGeometry(1.31),new T.MeshLambertMaterial({color:0x512321,flatShading:true}))
 stone.position.set(20+s*3.45,h*1.25,j);stone.rotation.x=j*h;scene.add(stone)
 }
 }else{
 for(let y=0;y<6;y++){
 box(20+s*3.06,.53*y,j,1.7,.075,2,steel)
 for(let i=0;i<4;i++)box(20+s*3.05,.53*y+.25,j-.73+i*.49,1.55,.42,.46,[0x875941,0x664337,0x897960][(i+y)%3])
 }
 }
 }
 box(20,3.67,j,8,.21,.25,steel)
 if((j+3)%4===0){
 box(20,3.51,j,.32,.11,1.5,j<-10?0xff6633:0xffe6a3,scene,true)
 light(20,2.86,j,j<-10?0xff2914:j<0?0xffb646:0x65caff,12,6)
 }
}
for(let v of [6,-2,-10,-18]){
 for(let s of [-1,1])box(20+2.55*s,1.9,v,2.9,3.8,.24,rock)
 box(20,3.17,v,2.2,1.32,.27)
 if(v===6||v===-18)box(20,1.26,v,2.2,2.54,.21,tile)
 else sign(20,2.99,v+.16,1.87,.77,v===-2?'ARCHIVO':'POZO  4','#902c19')
}
desk(18.47,-5.7,1.59,1.34)
sign(18.47,1.1,-5.18,1.28,.49,'ACTAS','#754927')
crt(21.54,-8.92,'REBOBINAR')
desk(20,-16.3,2,1.12)
for(let i=0;i<5;i++)box(19.32+.34*i,1.23,-16.3,.14,.72,.14,0xeec477)
sign(20,1.91,-16.4,1.93,.67,'GEÓFONO','#500a09')
const echo=light(20,1.6,-15.4,0xff160b,6,5)
const dust=new T.BufferGeometry()
dust.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:1200},(_,i)=>i%3===0?Math.random()*5-2.5:i%3===1?Math.random()*3:Math.random()*24-18),3))
const motes=new T.Points(dust,new T.PointsMaterial({size:.018,color:0xffdca3,transparent:true,opacity:.47}))
scene.add(motes)
// Built-in props: granular film, live traces and a mechanical reel transport.
function tube(points,color,radius=.014,parent=scene){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 const mesh=new T.Mesh(new T.TubeGeometry(curve,16,radius,6,false),new T.MeshLambertMaterial({color}))
 parent.add(mesh);return mesh
}
function hoop(u,y,v,size,c,parent=scene){
 const mesh=new T.Mesh(new T.TorusGeometry(size,size*.125,6,24),new T.MeshLambertMaterial({color:c}))
 mesh.position.set(u,y,v);parent.add(mesh);return mesh
}
function scope(u,y,v){
 box(u,y,v,1.04,.69,.22,0x211d1e)
 const c=document.createElement('canvas');c.width=128;c.height=64
 const g=c.getContext('2d')!,map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.magFilter=T.NearestFilter
 box(u,y,v+.12,.93,.56,.018,map,scene,true)
 return (t,flat)=>{
 g.fillStyle='#061d1b';g.fillRect(0,0,128,64)
 g.fillStyle='#153531';for(let i=0;i<128;i+=8){g.fillRect(i,0,1,64);g.fillRect(0,i,128,1)}
 g.fillStyle=flat?'#ff8760':'#81f1a3';g.fillText(flat?'P. SERRA   00':'ECG   076',5,11)
 for(let i=0;i<128;i++){const a=(i+t*46)%38;g.fillRect(i,flat?36:36+Math.sin(i*.32)*1.3+(a>12&&a<17?-18*Math.sin((a-12)*1.3):0),2,2)}
 map.needsUpdate=true
 }
}
const pulse=scope(-1.69,1.75,-9.6)
box(-2.66,1.22,-8.32,.05,2.44,.05,0xb7b9ac)
box(-2.51,2.4,-8.32,.34,.046,.048,0xcac0ad)
box(-2.39,2.13,-8.32,.19,.41,.13,0xa7bab2)
box(-2.39,2,-8.24,.15,.13,.02,0x781a15)
tube([[-2.39,1.96,-8.32],[-2.52,1.35,-8.1],[-2.42,.97,-7.95],[-2.14,1.2,-7.7]],0x550d0f)
for(let i=0;i<6;i++)box(-2,.99,-8+i*.24,1.245,.36,.078,0x475550).rotation.y=Math.sin(i)*.055
for(let i=0;i<3;i++)box(1.38+i*.48,1.05,-8.902,.29,.26,.12,0x2a2924)
const relays=[0,1,2].map(i=>{
 const node=new T.Group();scene.add(node);node.position.set(1.38+i*.48,1.05,-8.82)
 box(0,.075,.05,.17,.12,.17,0xf06127,node);return node
})
// Four portraits on the missing-shift board, with one vacant space.
box(1.84,1.53,-1.69,1.94,1.31,.1,0x50342a)
for(let i=0;i<5;i++){
 let u=1.12+i*.36
 box(u,1.54,-1.625,.3,.49,.022,i===4?0x271a14:0xd9c298)
 if(i<4){
 box(u,1.59,-1.6,.142,.19,.016,0x513f36)
 box(u,1.43,-1.6,.24,.13,.016,0x352e30)
 }
 box(u,1.78,-1.598,.038,.038,.02,0xd03117)
}
sign(1.84,2,-1.61,1.72,.24,'TORN   04','#2d2726')
const fifth=sign(2.56,1.53,-1.59,.31,.48,'TÚ','#802713')
box(-2,1.29,-13,1.24,.76,.83,0x302a29)
const reels=[-2.31,-1.69].map(u=>{
 const node=new T.Group();node.position.set(u,1.43,-12.535);scene.add(node)
 hoop(0,0,0,.197,0xbcae9c,node)
 for(let i=0;i<3;i++)box(0,0,0,.36,.036,.025,0xb7a891,node).rotation.z=i*Math.PI/3
 return node
})
tube([[-2.5,1.44,-12.54],[-2.38,1.08,-12.54],[-1.62,1.08,-12.54],[-1.5,1.44,-12.54]],0x100b09)
for(let j of [-1,1]){
 for(let i=0;i<4;i++){
 let u=j*2.39
 box(u,1.19+i*.29,-17.67,.88,.19,.29,steel)
 for(let n=0;n<6;n++)box(u-.34+.134*n,1.19+i*.29,-17.51,.059,.046,.03,n===i?0xff5731:0x758986,scene,n===i)
 }
 for(let i=0;i<6;i++){
 let u=20+j*1.54,v=-10.64-i*1.22
 box(u,.44,v,.072,.91,.072,0xb27b39)
 box(u,.89,v,.067,.067,1.27,0xd79c42)
 box(u,.41,v,.04,.04,1.27,0x7d522a)
 }
 tube([[20+j*1.53,.1,-10],[20+j*.98,.09,-12],[20+j*1.26,.07,-14],[20+j*.79,.09,-16]],0x111016,.044)
}
for(let i=0;i<9;i++){
 const u=18.04+i*.089
 box(u,.93+i*.012,-5.7,.58,.013,.72,0xc7ae82).rotation.y=.3*Math.sin(i)
}
const ring=hoop(21.54,.8,1.1,.051,0xffce52)
const cord=tube([[21.54,.85,1.1],[21.5,1.05,1.1],[21.6,1.22,1.1]],0xdab878,.007)
const revenant=new T.Group();scene.add(revenant)
for(let i=0;i<5;i++)box((i-2)*.18,1.06,0,.13,1.91,.16,0x100c10,revenant).rotation.z=(i-2)*.091
box(0,2.16,0,.31,.4,.32,0x170e11,revenant)
for(let i of [-1,1])box(i*.066,2.18,-.171,.038,.017,.024,0xffb079,revenant,true)
const ribs=[]
for(const side of [-1,1]){
 for(let i=0;i<6;i++){
  const bone=tube([[0,1.33+i*.094,-.12],[side*.21,1.28+i*.1,-.17],[side*(.29+i*.028),1.37+i*.091,0]],0x68423a,.016,revenant)
  ribs.push(bone)
 }
 tube([[side*.19,1.89,0],[side*.61,1.41,.03],[side*.51,.8,-.25],[side*.69,.28,-.35]],0x321920,.056,revenant)
}
const faceLight=light(0,0,0,0xffce9e,0,2.9)

// The April shift occupies its own connected set. The dining room is
// sealed behind the player after the evidence is developed.
const memory=actor(41.47,-22,true)
const oldPaper=texture('','#907e62','',true), rust=texture('','#673525','',true)
const bulk=new T.Group();scene.add(bulk)
const photo=new T.Group();scene.add(photo)
const lampBeam=new T.SpotLight(0xffe6ae,0,13,.4,.57,1.3)
scene.add(lampBeam,lampBeam.target)
lampBeam.castShadow=true;lampBeam.shadow.mapSize.set(512,512)
lampBeam.shadow.bias=-.0006;lampBeam.shadow.normalBias=.02
r.shadowMap.type=T.PCFShadowMap
for(let j=5;j>=-33;j-=2){
 const cave=j<-25,tunnel=j<-17,lab=j<-9
 const radius=cave?5:tunnel?2:3.6
 for(let side of [-1,1]){
  const u=40+side*radius
  box(u,2,j,.18,4,2,tunnel?rock:wall)
  box(40+side*radius*.5,-.09,j,radius,.18,2,cave?rock:tunnel?rust:lab?ceramic:wood)
  box(40+side*radius*.5,4,j,radius,.18,2,tunnel?rock:tile)
  if(cave){
   for(let h=0;h<4;h++){
    let piece=new T.Mesh(new T.IcosahedronGeometry(1.69,0),new T.MeshLambertMaterial({color:h%2?0x4c2638:0x372338,flatShading:true}))
    piece.position.set(u-side*.7,h*1.17,j);piece.rotation.set(h,j,j*h);scene.add(piece)
   }
  }else if(tunnel){
   box(40+side*1.8,1.53,j,.17,3.1,.22,0x71412c)
   box(40+side*1.42,3.31,j,.23,1.28,.24,0x78462a).rotation.z=side*.71
   box(40+side*.61,.04,j,.085,.075,2,0xa18d79)
   for(let n=0;n<3;n++)box(40,.018,j-.7+n*.66,1.89,.034,.185,0x472e26)
  }else{
   box(u-side*.16,1.9,j,.25,3.8,.14,steel)
   box(u-side*.31,3.24,j,.15,.21,2,0x885136)
  }
 }
 if(!tunnel&&j%4!==1&&j%4!==-3)box(40,3.72,j,1.67,.08,.19,lab?0x9fe5ef:0xffc28a,scene,true)
}
for(const [v,title] of [[6,''],[-2,'COMEDOR'],[-10,'LAB 03'],[-18,'GALERÍA'],[-26,'COTA 0'],[-34,'']] as const){
 for(let side of [-1,1])box(40+side*3,2,v,4,4,.2,v<-18?rock:wall)
 box(40,3.35,v,2,1.3,.25)
 if(title)sign(40,3.12,v+.16,1.78,.53,title)
 else box(40,1.5,v,2,3,.25,tile)
}
box(40,1.43,-10,2.1,2.84,.34,rust,bulk)
for(let i=0;i<5;i++)box(40, .37+i*.48,-10.21,2,.095,.13,steel,bulk)
for(let side of [-1,1]){
 for(let v of [3.7,-.26]){
  let u=40+side*2.39
  for(let dy of [-1,1])for(let dx of [-1,1])box(u+dx*.61,1.13,v+dy*1.17,.085,2.26,.085)
  for(let y of [.44,1.62]){
   box(u,y,v,1.37,.15,2.48);box(u,y+.137,v,1.29,.19,2.31,0xb3a081)
   box(u,y+.23,v+.34,1.31,.23,1.52,side===1?0x466056:0x82483d)
   box(u,y+.28,v-.84,.94,.18,.41,0xe6d4ad)
  }
 }
 let u=40+side*2.19
 box(u,.89,-6,1.51,.1,4.14,oldPaper)
 for(let v of [-7.6,-6,-4.4]){
  box(u,.45,v,.17,.89,.17)
  box(u,.976,v,.64,.04,.45,0xa5afa9)
  box(u+.18,1.091,v,.135,.21,.135,0xe0d4b8)
  box(u-side*.99,.47,v,.36,.91,.58,0x5c4235)
 }
 desk(u,-14,1.76,5.87)
 for(let i=0;i<7;i++){
  const y=1.09+(i%3)*.07
  box(u,1.11,-16+i*.65,.22,.38,.22,0x48746c)
  box(u,y+.22,-16+i*.65,.11,.14,.12,0x987555)
 }
}
sign(38.56,1.49,1,.87,.49,'PAU')
box(38.56,1.07,1,.61,.41,.035,0xeee1bc,photo)
for(let j=0;j<5;j++)box(38.35+j*.102,1.06,1.035,.068,.18,.021,0x362b25,photo)
sign(41.57,1.3,-6,1.04,.43,'TURNO')
sign(38.46,1.37,-14,.98,.46,'REVELAR','#73191a')
sign(40,2.8,-22,1.31,.38,'M. SERRA')
box(40,.61,-32,1.63,1.22,1.31,rust)
sign(40,1.61,-31.85,1.63,.67,'06:24','#490d16')
const iris=new T.Group();scene.add(iris);iris.position.set(40,2.07,-33)
for(let j=0;j<12;j++){
 const h=hoop(0,0,j*.06,1.76-j*.111,j%2?0x572a44:0x982e26,iris)
 h.scale.y=.74
}
const recallLight=light(40,2.64,1,0xffad6b,8,7)
const heartbeat=light(40,2.12,-31.1,0xff2511,6,6)
const lostMark=sign(40,1.73,-10.26,1.84,.58,'MURO  1972','#37352f')

const glimpse=haunting(scene,cam,box,save,beep)
const haunt=atmosphereProps(scene,box,sign,tube,hoop)
const drain=drainage(scene,box,sign,hoop,steel)
const insert=keepsakes(scene,box,sign,hoop,wood)
const platform=station(scene,box,sign,ceramic,steel,masonry)
const oldFloor=exchange(scene,box,sign,tube,wood,masonry,ceramic)
const teresa=actor(161.37,-6,false,false,true)
const yard=courtyard(scene,box,sign,tube,hoop,masonry,grate,surface('water'))
const shoreNurse=actor(214,4)
const inspector=actor(71.3,-8,false,true)
// Batch stationary architecture by material and room for mobile GPUs.
const wardEcho=returnWard(scene,box,texture)
const batches=new Map()
for(const m of [...scene.children]){
 if(m===terminal.screen||m===lostMark||m===fifth||!(m instanceof T.Mesh)||!m.geometry.isBufferGeometry||m.geometry.type!=='BoxGeometry'||m.position.y<0&&m.position.y<-1)continue
 const mat=m.material,k=[mat.type,mat.map?.uuid,Math.floor(m.position.z/8),Math.floor((m.position.x+5)/20)].join('/')
 if(!batches.has(k))batches.set(k,[])
 batches.get(k).push(m)
}
for(const group of batches.values()){
 if(group.length<2)continue
 // Preserve linear colour per vertex so different paint colours share a draw.
 const material=group[0].material.clone()
 const meshes=group.map(m=>{
  m.updateMatrix();scene.remove(m)
  const geometry=m.geometry.applyMatrix4(m.matrix)
  if(!material.map){
   const count=geometry.getAttribute('position').count
   const colors=new Float32Array(count*3)
   for(let i=0;i<count;i++)m.material.color.toArray(colors,3*i)
   geometry.setAttribute('color',new T.BufferAttribute(colors,3))
  }
  return geometry
 })
 if(!material.map){material.vertexColors=true;material.color.setHex(0xffffff)}
 scene.add(new T.Mesh(mergeGeometries(meshes),material))
 meshes.forEach(g=>g.dispose())
}
// Mild subpixel vertex snapping on lit surfaces. Preserve close-up labels.
scene.traverse(node=>{
 if(!(node instanceof T.Mesh)||!node.material.isMeshLambertMaterial)return
 node.castShadow=node.receiveShadow=true
 node.material.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',[
   '#include <project_vertex>',
   'if(gl_Position.w>0.18){',
   ' vec2 scale=vec2(320.,180.);',
   ' vec2 p=gl_Position.xy/gl_Position.w*scale;',
   ' gl_Position.xy=mix(p,floor(p+0.5),0.38)/scale*gl_Position.w;',
   '}'
  ].join('\n'))
 }
})
let x=0,z=4.8,yaw=0,pitch=0,stage=0,paused=true,keys={},ac,gain,muted=false,choice=0
const main=$('main'),hud=$('#hud')
let torch=false,turned=false,april=false
const score=new Audio('turno.mp3'),breath=new Audio('eco.mp3')
score.loop=true
function mix(){
 if(muted)film.stop()
 score.muted=breath.muted=muted
 score.volume=stage>=13?.34:paused?.095:.18;breath.volume=.37
}
function chill(){
 breath.currentTime=0;breath.play().catch(()=>{})
}
function total(){return run.full?36:19}
function number(){return stage===12?total():stage>=19?stage:stage>=13?stage-3:stage>=9?stage+7:stage+1}
function jump(n){
 stage=n;save(false,true);play();mix()
}
function memoryStart(){
 x=40;z=4.8;yaw=pitch=0;torch=true;april=true;turned=false
 jump(13);chill()
}
function backToFile(){
 x=20;z=-4.38;yaw=pitch=0
 jump(9)
}
function recollections(){
 const items=notes(run)
 panel('Recuerdos de Pau','Lo que creo recordar no siempre coincide con las cintas. Puedo cambiar de opinión.',[
  ...items.map(n=>[n.title+(n.trust===undefined?'  ·  Nuevo':n.trust?'  ·  Lo creo':'  ·  Lo dudo'),()=>{
   const decide=(answer:boolean)=>{
    ;(run.trust??={})[n.stage]=answer
    save();recollections()
   }
   panel(n.title,n.body,[['Lo recuerdo así',()=>decide(true)],['No pudo ocurrir',()=>decide(false)],['Volver',recollections]])
  }]),['Volver a la bolsa',journal]])
}
function journal(){
 let list=['Linterna de servicio   /   '+(torch?'encendida':'apagada')]
 if(stage>=2)list.push('Llave del cuadro de Clínica')
 if(stage>=4)list.push('Casete 05   /   «Para cuando vuelva a preguntar por mí»')
 if(stage>=9)list.push('Acta del 9 de abril   /   Relevo 06:15 · Bajada 06:20 · Derrumbe 06:24')
 if(april&&stage!==13)list.push('Foto   /   Detrás, una letra infantil dice «Papá con sus cuatro amigos».')
 if(april&&(stage>=15||stage<13))list.push('Recibo de cocina   /   5 bandejas · 1 sin sal · mesa 7.')
 if(april&&(stage>=16||stage<13))list.push('Negativo   /   La cámara del comedor muestra un muro sin puerta.')
 if(april&&(stage>=17||stage<13))list.push('Llave del doce   /   Encontrada junto a Miquel.')
 if(stage===27)list.push('En la mano   /   Casa → Garita → Auxilio')
 if(stage>=30&&stage<=34){
  if(stage>=32||stage===31&&!run.eastFirst)list.push('Caseta A   /   Primero la lluvia')
  if(stage>=32||stage===31&&run.eastFirst)list.push('Caseta B   /   La voz al final')
  if(stage>=33)list.push('Júlia   /   La campana va en medio')
 }
 panel('Bolsillos de Pau',list.join('\n\n'),[['Cerrar',play],...(notes(run).length?[['Recuerdos de Pau',recollections]]:[]),['Linterna',()=>{torch=!torch;journal()}]])
}
function flip(){
 turned=!turned
 panel(turned?'Reverso   /   Abril':'Fotografía   /   Dormitorio',turned?'«Papá con sus cuatro amigos». Una niña ha dibujado un círculo alrededor del hombre que lleva gafas.\n\nDonde estaba tu pulgar queda una mancha blanca. La mancha crece.':'Tu litera aún está caliente. Cinco hombres brindan en el comedor de la foto. Miquel lleva unas gafas redondas sujetas con esparadrapo.',[['Dar la vuelta',flip],...(turned?[['Guardar fotografía',()=>{chill();jump(14)}]]:[])])
}
function locker(){
 panel('Laboratorio   /   Caja de negativos','Usa el recibo del comedor. Hay 5 bandejas, 1 dieta sin sal y una mesa marcada con el 7.\n\nBandejas · Dietas especiales · Mesa', ['715','517','571'].map(n=>[n,()=>n==='517'?panel('Baño de revelado','El comedor desaparece de la foto antes de que consigas sacar el papel de la cubeta.\n\nDetrás de ti, alguien arrastra un mueble muy pesado.',[['Recoger negativo',()=>{chill();jump(16)}]]):panel('Cerradura','La rueda regresa a cero. En el recibo pone «5 bandejas · 1 sin sal · mesa 7».',[['Probar otra vez',locker],['Volver',play]])]))
}
function aprilAction(){
 switch(stage){
 case 13:turned=true;flip();break
 case 14:panel('Cocina   /   06:11','La radio del comedor transmite un partido de fútbol. Cada vez que el público grita, las cucharas vibran.\n\nRECIBO  ·  5 bandejas  ·  1 sin sal  ·  mesa 7\n\nAl pie del papel hay una nota. «Pau, revela las fotos antes de que llegue tu padre».',[['Guardar recibo',()=>jump(15)]]);break
 case 15:locker();break
 case 16:panel('Galería   /   06:20','—Dile a mi hija que deje de dibujarme con gafas. Ya me he operado.\n\nMiquel te ofrece la llave. Tiene una tira de esparadrapo en el puente de las gafas. La voz de tu padre llega por el tubo de ventilación.\n\n—Pau. Cuatro firmas. ¿Lo has entendido?', [['Aceptar la llave',()=>{chill();jump(17)}]]);break
 case 17:panel('Cavidad   /   06:24','La llave encaja en el eje del registrador. Bajo el ruido de la piedra suena el gol que acabas de escuchar en el comedor. Esta vez lo oyes desde dentro de la montaña.\n\nEn el breve silencio que sigue al gol, cuatro hombres gritan tu nombre. El quinto te pide que le devuelvas la llave.',[['Girar la llave',()=>{jump(18);chill()}]]);break
 case 18:panel('Una pared de 1972','Al otro lado del muro aún retransmiten el partido. Apoyas la oreja. Un comentarista lee uno por uno los nombres de los espectadores.\n\nCuando llega al tuyo, despiertas con la cara pegada al archivador.',[['Volver a octubre',backToFile]]);break
 }
}
function atmosphere(t){
 const inside=stage>=13&&stage<19&&!paused,mem=cam.position.x>30&&cam.position.x<55
 bulk.visible=lostMark.visible=stage>=16
 photo.visible=stage===13
 memory(t,mem&&stage<17,!paused)
 recallLight.position.z=cam.position.z-1
 recallLight.intensity=mem?(cam.position.z<-18?1.1:6):0
 heartbeat.intensity=mem?6+Math.sin(t*5)*3:0
 iris.rotation.z=.12*Math.sin(t*.8);iris.scale.y=1+.1*Math.sin(t*4)
 lampBeam.intensity=torch&&!paused?19:0
 lampBeam.position.copy(cam.position)
 lampBeam.target.position.set(.03,-.05,-1).applyQuaternion(cam.quaternion).add(cam.position)
 lampBeam.shadow.autoUpdate=!!lampBeam.intensity&&config.profile!==0
 if(mem){motes.position.x=40;motes.position.z=cam.position.z+4}
 if(inside)lamp.intensity=torch?.72:.36
 else lamp.intensity=2
 $('#flash').textContent=torch?'F ●':'F ○'
}

let noSynth=false
function sound(){
 mix();if(score.paused)score.play().catch(()=>{})
 if(noSynth)return
 try{
 if(!ac){
 ac=new AudioContext();gain=ac.createGain();gain.connect(ac.destination);gain.gain.value=.045
 for(let f of [49,50.2,98]){let o=ac.createOscillator();o.frequency.value=f;o.connect(gain);o.start()}
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{})
 }catch{
  noSynth=true;ac=undefined;gain=undefined
  notice('Audio de ambiente limitado. Puedes seguir jugando.')
 }
}
function beep(f=460){
 if(!ac)return
 let o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;o.connect(v);v.connect(gain);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.32);o.start();o.stop(ac.currentTime+.33)
}
let replaying=false
let savedVersion:string|null=null
function save(restart=false,arrival=false){
 const snapshot=[stage,x,z,yaw,pitch,choice,torch,april,run]
 if(replaying)writeSide(snapshot)
 else write(snapshot,restart)
 savedVersion=slotVersion(replaying)
 if(replaying)return
 if((restart||arrival)&&run.full&&chapters.some(c=>c.stage===stage))writeSide(snapshot,stage)
}
// Each shot stores the camera dolly path and its focal point.
let shot='',cutStart=0,lastCue=-1
const film=production(scene,box,tube)
const cuts={...inserts,
 prologueMine:[[40.36,1.02,-20.3],[39.86,1.42,-27.1],[40,1.72,-32.8]],
 prologueWard:[[-.67,1.41,-5.58],[-1.29,1.76,-7.41],[-1.96,1.15,-8.4]],
 prologueCall:[[-.98,1.67,1.7],[-.44,1.28,1.12],[-.675,1.06,.58]],
 inspector:[[70.53,1.56,-6.65],[70.88,1.66,-7.16],[71.3,1.51,-8]],
 home:[[-1.48,1.65,3.54],[-.8,1.45,3.1],[-1.55,1.37,.55]],
 nurse:[[-.63,1.61,-3.22],[-.98,1.63,-3.92],[-1.52,1.53,-4.75]],
 worker:[[20.52,1.61,2.58],[21.1,1.52,2.06],[21.54,1.52,1.1]],
 tape:[[-1.31,1.61,-11.08],[-2.2,1.37,-11.56],[-2,1.34,-12.55]],
 bed:[[-.62,1.76,-6.76],[-1.11,1.54,-7.92],[-2,1.1,-8.43]],
 void:[[20,1.76,-11.15],[20,1.46,-14.5],[20,1.5,-16.43]],
 lost:[[20.4,1.2,2.44],[21.25,.87,1.68],[21.54,.82,1.1]],
 line:[[-.2,1.61,2.14],[-1.4,1.45,1.73],[-1.59,1.38,.8]]
}
function setShot(title,home){
 shot=home?'home':title.startsWith('Júlia')?'nurse':title.startsWith('Miquel')?'worker':title.startsWith('Bombas')?(choice?'worker':'lost'):title.startsWith('Casete')?'tape':title.startsWith('Pulsera')?'bed':title.startsWith('III   /   La prueba')?'void':title.startsWith('03:17')?'line':''
 shot=stage===32&&title.startsWith('Júlia   /')?'shore':opening.find(p=>p.title===title)?.shot||extraShot(title)||(title.startsWith('Ferran   /')?'inspector':shot)
 film.cue(shot==='prologueMine'?'collapse':shot==='prologueCall'?'tape':shot,muted)
 main.dataset.scene=shot
 cutStart=performance.now();main.classList.toggle('cut',!!shot)
}
function direct(t){
 const id=paused?shot:'',clock=Math.max(0,(performance.now()-cutStart)/1000)
 const {name:s,time:elapsed}=shotAt(id,clock,!!config.still)
 const a=cuts[s]
 film.animate(id,clock,!!config.still)
 insert(s,elapsed,!!config.still)
 if(paused&&main.dataset.camera!==s)main.dataset.camera=s
 const wind=haunt(t,stage,z,!!config.still)
 faceLight.color.set(s==='inspector'?0xffbe80:s==='shore'?0xb1ceff:s==='nurse'?0xb4e3e1:0xffce9e)
 faceLight.intensity=0
 if(errand()&&!a){
  faceLight.color.set(run.drained?0xff4422:0x47e6ff)
  faceLight.position.set(-.6,2.1,z-1)
  faceLight.distance=5
  faceLight.intensity=config.still?6:6+1.6*Math.sin(t*1.6)
 }else if(stage>=29&&!a){
  faceLight.color.set(run.drained?0xefa34f:0x84b9ef)
  faceLight.position.set(210,3.8,0);faceLight.distance=14
  faceLight.intensity=25+3*Math.sin(t*.92)
 }else faceLight.distance=2.9
 if(stage>=25&&stage<=28&&!a){
  faceLight.color.set(stage===27?0x72cfbb:0xffc683)
  faceLight.position.set(160,2.52,Math.round(z/6)*6)
  faceLight.intensity=6+Math.sin(t*1.7)
 }
 if(stage>=22&&stage<25&&!a){
  faceLight.color.set(stage===22?0xff8448:0x61ffdc)
  faceLight.position.set(110,2.26,stage===22?-3:stage===23?-16.6:-24.2)
  faceLight.intensity=7+Math.sin(t*2)
 }
 if(wind&&!a){
  faceLight.position.set(18.9,1.87,-5.45)
  faceLight.color.set(choice?0x66bfff:0xff4721)
  faceLight.intensity=wind*(3.7+Math.sin(t*2.2))
 }
 if(a){
 const k=s==='home'?.5-.5*Math.cos(elapsed*.39):1-Math.exp(-elapsed*.59)
 cam.position.set(...a[0]).lerp(new T.Vector3(...a[1]),k)
 if(cam.aspect<=1.18&&cam.position.x < -35){
  const center=s==='register'?-49.79:s==='tin'?-55.91:-62.02
  cam.position.set(center,2.38-.27*k,1.04)
  cam.lookAt(center,.14,0)
 }else cam.lookAt(...a[2])
 cam.rotateY(cam.aspect>1.18?Math.atan(.33*cam.aspect):0)
 if(cam.aspect<=1.18)cam.rotateX(-.32)
 faceLight.position.copy(cam.position);faceLight.position.y+=.23
 if(['shore','worker','mine','operator','inspector','nurse'].includes(s))faceLight.position.x+=s==='operator'?-.36:.32
 faceLight.intensity=cam.position.x < -35?.54:s==='void'?1:s==='home'?1.1+.36*Math.sin(t*1.32):1.55
 }
 platform(t,stage,z,beep)
 wardEcho(errand()?run.returnPart:0,!!run.drained,z,t,!!config.still)
 yard(stage,t,run.drained)
 shoreNurse(t,stage>=29&&stage<=32)
 oldFloor(stage,t,run.links||0)
 teresa(t,stage===25||stage===26||(stage===27&&!run.links))
 inspector(t,stage===19||stage===20)
 const lower=cam.position.x>10&&cam.position.x<30
 nurse(t,stage<5&&!lower);worker(t,lower&&(stage!==11||!!choice))
 footprint.visible=stage<5
 ring.visible=cord.visible=stage===11&&!choice
 // A slow change of phosphor colour follows the final approach.
 const signal=stage===12&&(!paused||shot==='line')?Math.max(0,Math.min(1,(4.2-z)/1.4)):0
 const channel=run.rescue===1?1:run.rescue===2?2:0
 terminal.screen.material.map=signal>.6?warnings[channel]:terminal.base
 terminal.glow.color.setHex(0x42ffb2).lerp(signalColor.setHex(channel===1?0x75baff:0xff5333),signal)
 terminal.glow.intensity=1.6+signal*(1.4+.54*Math.sin(t*2))
 fifth.visible=stage===12
 for(const reel of reels)reel.rotation.z=t*(stage>=3?2.45:.16)
 relays.forEach((v,i)=>v.rotation.x=stage>2||seq.includes('ABC'[i])?2.38:.32)
 pulse(t,stage>=5)
 revenant.visible=!paused&&((stage===5&&z<-10.6&&z>-15.8)||(stage===11&&!choice&&z<-9.4))
 revenant.position.set(lower?20:0,0,lower?-8:-8.5)
 ribs.forEach((v,i)=>v.scale.x=1+.22*Math.sin(t*2.7+i*.36));revenant.scale.x=1+.22*Math.sin(t*3);revenant.rotation.z=.08*Math.sin(t*1.7);revenant.scale.y=.98+Math.sin(t*3)*.035
 if(revenant.visible&&lastCue!==stage){
 lastCue=stage
 for(let i=0;i<3;i++)setTimeout(()=>{if(!paused&&stage===lastCue)beep(105-i*12)},i*355)
 }
}

type Entry={read:number[],order:number[],history:string[],solved:boolean,answer?:number,skipped?:boolean}
function fresh(full=true){return {...({} as Notebook),full,stats:metrics(),returnPart:0,airTape:undefined as boolean|undefined,eastFirst:false,rainTalk:0,tuned:0,drained:undefined as boolean|undefined,yardVersion:1,byAct:{} as Record<number,number>,links:0,rescue:0,stories:{} as Record<number,number>,ticket:"",caseMs:0,otherMs:0,elapsed:0,entries:{} as Record<number,Entry>,finished:false}}
let run=fresh(),active=false,previous=performance.now()
function keepTime(){
 const now=performance.now()
 if(active&&document.hasFocus()&&!document.hidden&&!run.finished){
  const dt=Math.max(0,Math.min(now-previous,2000))
  const activity=!paused?'walk':!main.classList.contains('case')?'scene':main.dataset.task==='order'?'order':main.dataset.task==='puzzle'?'puzzle':'read'
  run.stats[activity]+=dt
  run.elapsed+=dt
  const i=act(stage)
  run.byAct??={}
  run.byAct[i]=(run.byAct[i]||0)+dt
  const bucket=paused&&main.classList.contains('case')?'caseMs':'otherMs'
  run[bucket]=(run[bucket]||0)+dt
 }
 previous=now
}
function duration(ms=run.elapsed){
 const n=Math.floor(ms/1000)
 return Math.floor(n/60)+' min '+String(n%60).padStart(2,'0')+' s'
}
function start(full){
 replaying=false
 echoes.reset();run=fresh(full);active=true;previous=performance.now();seq='';torch=april=false;lastCue=-1
 choice=stage=x=yaw=pitch=0;z=4.8;save(true)
 panel('Día 183   /   02:51','El reloj acaba de retroceder veinticinco minutos. En la pared, las agujas siguen en las tres y diecisiete.\n\nLlevas seis meses anotando temblores. Esta noche la aguja del sismógrafo ha escrito tu nombre.\n\nEl monitor verde de la izquierda se ha encendido solo.\n\nGira hasta que la flecha apunte hacia arriba. Avanza con W, el stick izquierdo o ▲. Al llegar, usa E, A o el botón Usar. Para ver el siguiente paso, pulsa Ayuda (H / RB).'+(full?'\n\nCuando abras un expediente, sigue el paso resaltado. Puedes pedir pistas y saltar el puzle.':''),[['Levantarme',play]])
}
const chronology=[0,1,2,3,8,4,9,5,6,10,7]
function times(back:()=>void){
 let sum=0
 const rows=chapters.flatMap((c,i)=>{
  const ms=run.byAct?.[i]
  if(ms===undefined)return []
  sum+=ms
  return [String(i+1).padStart(2,'0')+'   '+c.title+'   ·   '+duration(ms)]
 })
 if(run.elapsed-sum>=1000)rows.push('Anterior sin desglose   ·   '+duration(run.elapsed-sum))
 const solved=Object.values(run.entries).filter(e=>e.solved)
 const skipped=solved.filter(e=>e.skipped).length
 const mode=replaying?'Repetición':run.full?'Campaña':'Versión breve'
 function detail(){
  const body=summary(run.stats,run.elapsed,duration)
  const report=['THE LAST SIGNAL 404 · GOLD 1.0',mode+' · '+(run.finished?'Finalizada':'En curso'),duration(),...rows,body,'Mecanismos saltados en la partida   '+skipped,'Tiempo en primer plano, incluye esperas.'].join('\n')
  panel('Ritmo de partida',mode+'   /   '+duration()+'\n\n'+body+'\n\nIncluye esperas en primer plano. El informe se descarga en este dispositivo.',[
   ['Descargar TXT',()=>{
    const url=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}))
    const a=document.createElement('a')
    a.href=url;a.download='turno-404.txt';document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
   }],['Volver',()=>times(back)]])
 }
 panel('Tiempo por capítulo',mode+'   /   '+duration()+'\n\n'+rows.join('\n')+(run.full?'\n\nExpedientes en la partida   '+solved.length+' de 11   ·   Mecanismos saltados   '+skipped:'')+'\n\nIncluye lectura y espera con la ventana activa. No cuenta el prólogo ni la pausa.',[['Volver',back],['Ver desglose',detail]])
}
function timing(){
 const a=run.caseMs||0,b=run.otherMs||0,old=run.elapsed-a-b
 return duration()+'   ·   Expedientes '+duration(a)+'   ·   Recorrido y escenas '+duration(b)+(old>=1000?'   ·   Sin desglose '+duration(old):'')
}
function trace(i:number,a:string,b:string){
 const answer=run.entries[i]?.answer
 return answer===undefined?'':'\n\n'+(answer===0?a:b)
}
function interlude(i:number,finish:()=>void){
 if(!run.full||run.stories?.[i]!==undefined)return finish()
 const m=moments[i]
 panel(m.title,m.question,[...m.labels.map((label,j)=>[label,()=>{
  ;(run.stories??={})[i]=j
  finish()
 }]),['Seguir sin responder',finish]])
}
function report(){
 const rows=chronology.flatMap(i=>{const c=cases[i],a=run.entries[i]?.answer;return a===undefined?[]:[c.echo[a]]})
 if(run.ticket)rows.push(run.ticket==='Pau'?'Ferran encuentra un diente bajo el asiento. Esta vez lo guarda para su dueño.':'En la estación de llegada, Laia reconoce a su padre antes de que se quite el casco.')
 moments.forEach((m,i)=>{
  const reply=run.stories?.[i]
  if(reply===0||reply===1)rows.push(m.after[reply])
 })
 if(run.rescue)rows.push(run.rescue===1?'En la placa de Teresa solo queda la fecha de nacimiento. Hoy, por primera vez, le han dado cuerda a su reloj.':'El sindicato recibe una cinta con la voz del director. En el reverso, Teresa ha escrito los nombres de todas las telefonistas.')
 if(run.airTape!==undefined)rows.push(run.airTape?'El ayuntamiento recibe dieciséis quejas por ruido. En la decimoséptima llamada, una mujer pide que vuelvan a poner la voz de su hijo.':'Laia guarda la cinta en la caja de los dientes de leche. Años después descubre que el niño ha seguido grabando por la otra cara.')
 if(run.drained!==undefined)rows.push(run.drained?'A nueve kilómetros de la estación, un pescador oye a su hermano muerto pedirle que afloje el sedal.':'En la revisión de diciembre, el agua del depósito pesa exactamente lo mismo que cinco hombres.')
 if(run.rainTalk)rows.push(['','Dentro del guardapelo, Júlia abre los ojos.','Júlia le devuelve el guardapelo a tu madre. En la foto ya salen las dos.','El primer autobús recoge a una mujer descalza. Pide un billete hasta el mar.'][run.rainTalk])
 const marked=notes(run).filter(n=>n.trust!==undefined)
 if(marked.length)rows.push(marked.every(n=>n.trust)?'Júlia lee el cuaderno y se detiene en tu firma. «Yo te enseñé a escribir así. Tenías seis años».':marked.some(n=>n.trust)?'Dos tintas en el cuaderno. Bajo cada frase de Pau, alguien ha escrito a lápiz la fecha en que va a suceder.':'Las páginas que tachaste han quedado en blanco. Al trasluz se lee la presión de una mano diminuta. «Yo sí me acuerdo de ti».')
 panel('Después del turno',rows.join('\n\n')+'\n\nTiempo de partida   '+timing(),[['Repetir decisión',useAgain],['Tiempos',()=>times(report)],['Menú',menu]])
}
const layout=[[2,0,3,1],[1,3,2,0],[3,1,0,2],[2,3,1,0]]
function investigate(i:number){
 const c=cases[i],b=boards[i],e=run.entries[i]??={read:[],order:[],history:[b.start],solved:false}
 const show=(title,body,options,task='',primary='',activity='read')=>{
  panel(title,body,options)
  main.dataset.task=activity
  main.classList.add('case')
  main.querySelector('small')!.textContent='VALLFOSCA   /   '+String(chronology.indexOf(i)+1).padStart(2,'0')+' DE '+cases.length+'    ·    '+duration()
  if(task){
   const guideText=document.createElement('div')
   guideText.className='guidance';guideText.textContent=task
   main.querySelector('h2')!.after(guideText)
  }
  if(primary){
   const item=Array.from(main.querySelectorAll('button')).find(b=>b.textContent===primary)
   item?.classList.add('suggest');item?.focus({preventScroll:true})
  }
  save()
 }
 const title=j=>c.records[j][0]
 const order=layout[i%4]
 const resumeTask=()=>e.solved?'Tomar decisión':e.order.length===4?'Abrir mecanismo':'Ordenar fragmentos'
 const proceed=()=>e.solved?decide():e.order.length===4?board():sort()
 function hub(){
  show(c.title,c.intro+(i===9?trace(8,'La foto del bolsillo cruje. En ella, el viejo ya lleva puesto el zapato.','En el cristal de la puerta, el niño descalzo te hace sitio en el taburete.'):i===10?trace(9,'La llave se engancha en la rejilla. Dos orejas de conejo asoman entre los barrotes.','Algo cojea por el andén. Cada dos pasos oyes el golpe de un pie desnudo.'):i===7?trace(10,'Laia te pregunta si has visto bajar a su padre. Dice que lleva media hora esperando en el andén.','En el segundo billete aparece un nombre escrito a lápiz. Laia Serra.'): '')+'\n\n'+e.read.length+' de 4 fragmentos leídos. '+(e.read.length===4?c.prompt:'Abre los fragmentos en el orden que prefieras.'),[
  ...order.map(j=>[(e.read.includes(j)?'✓  ':'')+title(j),()=>page(j)]),
  ...(e.read.length===4?[[resumeTask(),proceed]]:[]),
  ['Guardar y salir',play]],e.read.length<4?'1 / 4 · Lee los fragmentos sin marcar.':(e.solved?'4':e.order.length===4?'3':'2')+' / 4 · Pulsa '+resumeTask()+' para continuar.',e.read.length<4?title(order.find(j=>!e.read.includes(j))):resumeTask())
 }
 function page(j){
  if(!e.read.includes(j))e.read.push(j)
  const onward=e.order.length===4?resumeTask():'Ir a la cronología'
  const next=order.find(k=>!e.read.includes(k))
  show(title(j),c.records[j][1],[...(next===undefined?[]:[['Leer otro',()=>page(next)]]),['Expediente',hub],...(e.read.length===4?[[onward,proceed]]:[])],e.read.length===4?'Ya has leído todo. Pulsa '+onward+'.':'1 / 4 · '+e.read.length+' de 4 leídos. Pulsa Leer otro.',e.read.length===4?onward:'Leer otro')
 }
 function sort(note=''){
  show('Cronología',c.prompt+'\n\n'+(e.order.map((v,k)=>(k+1)+'   '+title(v)).join('\n')||'Elige el primer fragmento.')+'\n\n'+note,[
  ...order.filter(j=>!e.order.includes(j)).map(j=>[title(j),()=>{
   e.order.push(j)
   if(e.order.length<4)return sort()
   if(e.order.every((v,k)=>v===k))return board()
   run.stats.misses++;e.order=e.order.slice(0,e.order.findIndex((v,k)=>v!==k));sort('Hay un salto en la historia. He conservado el inicio que encaja.')
  }]),['Deshacer',()=>{e.order.pop();sort()}],['Pista',()=>{run.stats.hints++;sort(c.hint)}],['Ordenar por mí',()=>{run.stats.auto++;e.order=[0,1,2,3];board()}],['Expediente',hub]],'2 / 4 · Elige los títulos del primero al último. Puedes usar Ordenar por mí.','','order')
 }
 function board(note='',restore=0,highlight=''){
  const pos=e.history[e.history.length-1]
  if(b.win(pos)){e.solved=true;beep(680);return decide()}
  const choices=b.moves(pos)
  show(b.name,b.rule+'\n\n'+b.view(pos)+'\n\n'+(note||(!choices.length?'Sin salida. Deshaz el último movimiento.':'Movimientos   '+(e.history.length-1))),[
   ...choices.map(([label,state])=>[label,()=>{e.history.push(state);board()}]),
   ['Deshacer',()=>{if(e.history.length>1)e.history.pop();board()}],
   ['Reiniciar',()=>{e.history=[b.start];board()}],
   ['Pista',()=>{
    run.stats.hints++
    const plan=recovery(b,e.history)
    if(!plan)return board('Reinicia el mecanismo para recuperar la posición inicial.')
    const n=e.history.length-plan.keep
    if(n)return board('Desde aquí no hay solución. Puedes retroceder '+n+(n===1?' movimiento.':' movimientos.'),plan.keep,'Recuperar ruta')
    board('Prueba con «'+plan.path[0]+'». Quedan '+plan.path.length+' pasos en esta ruta.',0,plan.path[0])
   }],
   ...(restore?[['Recuperar ruta',()=>{run.stats.backs++;e.history.length=restore;board('Ruta recuperada. Puedes pedir otra pista.')}]]:[]),
   ['Saltar',()=>show('Saltar mecanismo','Conservarás los fragmentos y podrás decidir qué hacer con ellos.',[['Confirmar salto',()=>{e.solved=e.skipped=true;decide()}],['Volver',()=>board()]])],['Expediente',hub]],'3 / 4 · Resuelve el mecanismo. Pista te indica el siguiente movimiento. Saltar conserva la decisión.',highlight,'puzzle')
 }
 function decide(){
  show(c.title,e.skipped?'La señal llega entrecortada. Aún puedes elegir.':'La señal se estabiliza. El piloto de grabación se enciende.',c.decision.map((label,j)=>[label,()=>{
   e.answer=j;show('En la cinta',c.reply[j],[['Volver al turno',()=>{play();use()}]])
  }]),'4 / 4 · Elige una respuesta. Después pulsa Volver al turno.')
 }
 if(e.solved)decide();else if(e.order.length===4)board();else hub()
}
function archive(){
 const found=cases.flatMap((c,i)=>run.entries[i]?.read.length?[[c.title,()=>panel(c.title,'Elige un fragmento.',[...run.entries[i].read.map(j=>[c.records[j][0],()=>panel(c.records[j][0],c.records[j][1],[['Expedientes',archive]])]),['Volver',archive]])]]:[])
 panel('Expedientes',found.length?'Tiempo de partida   '+timing():'No has abierto ningún expediente.',[...found,['Cerrar',play]])
}

function play(){
 returnRoute()
 film.stop()
 routeStage=-1;
 active=true;previous=performance.now();
 mix();
 paused=false;main.style.display='none';hud.hidden=false;sound()
}
function panel(title,body,options:any[],home=false){
 panelVersion++
 main.classList.remove('chapters')
 main.classList.toggle('home',home);mix();setShot(title,home);paused=true;keys={};hud.hidden=true;document.exitPointerLock?.();main.classList.remove("case");main.style.display='flex'
 main.innerHTML='<small>ESTACIÓ VALLFOSCA　 /　 −1400 M</small>'+(home?'<h1>THE LAST<br>SIGNAL<b>.</b></h1><em>404　/　GOLD 1.0</em>':'<h2>'+title+'</h2>')+'<p>'+body+'</p><div></div>'
 for(let [label,action] of options){
 let btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>{sound();beep();action()};main.lastElementChild!.append(btn)
 }
 main.querySelector('button')!.focus();main.scrollTop=0
}
function settings(back){
 const pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected)
 function rotate(field,count){change(field,count);settings(back)}
 panel('Opciones',(pad?'Mando conectado · '+(pad.mapping==='standard'?'estándar':'asignación propia'):'No se detecta mando. Pulsa un botón para conectarlo.')+'\nResolución interna   '+r.domElement.width+' × '+r.domElement.height,[
 ['Gráficos · '+profiles[config.profile],()=>rotate('profile',3)],
 ['Sensibilidad · '+sensitivity()+'×',()=>rotate('sensitivity',4)],
 ['Zona muerta · '+Math.round(deadzones[config.dead]*100)+'%',()=>rotate('dead',4)],
 ['Eje Y · '+(config.inverted?'invertido':'normal'),()=>rotate('inverted',2)],
 ['Cámara en escenas · '+(config.still?'Fija':'Cine'),()=>rotate('still',2)],['Pantalla completa',fullScreen],['Controles',()=>help(()=>settings(back))],['Volver',back]])
}
function resume(data,replay=false){
 replaying=replay
 savedVersion=slotVersion(replaying)
 if(!data)return menu()
 echoes.reset()
 ;[stage,x,z,yaw,pitch,choice,torch=false,april=false,run=fresh(false)]=data
 run.stats??=metrics()
 if(!run.yardVersion){
  if(run.byAct?.[7]!==undefined){run.byAct[8]=run.byAct[7];delete run.byAct[7]}
  run.yardVersion=1
 }
 if(stage>=29)yardRoute()
 active=true;previous=performance.now();seq='';play()
}

function intro(i=0){
 const page=opening[i]
 if(!page)return start(true)
 panel(page.title,page.body,[
  [i===2?'Empezar turno':'Siguiente',()=>intro(i+1)],
  ...(i<2?[['Saltar introducción',()=>start(true)]]:[]),['Menú',menu]])
 main.querySelector('small')!.textContent='PRÓLOGO    /    0'+(i+1)+'   DE   03'
}
function selectChapter(){
 const prior=readSide()
 panel('Capítulos','Las repeticiones tienen un guardado independiente. Puedes avanzar desde cualquier capítulo. Los títulos anticipan lugares de la historia.',[
  ...(prior?[['Retomar repetición',()=>resume(prior,true)]]:[]),
  ...chapters.map(({stage,title,location,x,z},i)=>[String(i+1).padStart(2,'0')+'   '+title,()=>{
   const checkpoint=readSide(stage)
   const initial=fresh()
   if(i>=5)initial.ticket='Pau'
   if(i>=7)initial.rescue=1
   const data=checkpoint||[stage,x,z,0,0,i>=4?1:0,i===2,i>=2,initial]
   if(checkpoint?.[8])Object.assign(data[8],{stats:metrics(),elapsed:0,caseMs:0,otherMs:0,byAct:{},finished:false})
   if(stage===12){data[8].returnPart=1;data[8].drained??=false}
   const origin=checkpoint?'Conservas tus decisiones. El tiempo de la repetición empieza en cero.':i===0?'Comenzarás desde el primer objetivo.':'Este capítulo aún no tiene un punto de entrada guardado. Usarás decisiones predefinidas.'
   panel(title,location+'   /   '+String(i+1).padStart(2,'0')+' de 09\n\n'+origin+'\n\n'+(prior?'Sustituirá la repetición anterior. ':'')+'Tu campaña principal se conserva.',[
    ['Jugar capítulo',()=>{resume(data,true);save()}],['Volver',selectChapter]])
  }]),
  ['Menú',menu]])
 main.classList.add('chapters')
 main.querySelector('small')!.textContent='ARCHIVO   /   404'
}
function menu(){
 active=false;replaying=false;stage=0;torch=false
 const data=read()
 const status=data?(data[8]?.full?'Campaña':'Versión breve')+'   /   '+steps[data[0]][0]+'   /   '+duration(data[8]?.elapsed||0):'Pirineo catalán   /   Octubre de 1998'
 panel('',status,[
 ...(data?[['Continuar',()=>resume(data)]]:[]),
 ['Nueva partida',()=>intro()],['Capítulos',selectChapter],['Versión breve',()=>start(false)],
 ['Opciones',()=>settings(menu)],['Controles',()=>help(menu)],
 ...(read(true)?[['Partida anterior',()=>panel('Recuperar copia','Se intercambiarán la partida actual y el último punto de control guardado.',[['Recuperar',()=>resume(restore())],['Cancelar',menu]])]]:[])],true)
 main.querySelector('small')!.textContent='VALLFOSCA    /    −1400 M'
}
function help(back){
 panel('Controles','WASD o flechas para caminar y girar. Pulsa en la escena para mirar con el ratón. E para usar. G o LB resalta la flecha. H o RB abre Ayuda. P para pausar. F para linterna e I para inventario.\n\nEn móvil, arrastra para mirar. Mando estándar con dos sticks, A para usar y Start para pausa. X para luz e Y para inventario. En menús usa la cruceta y A.\n\nAutoguardado al avanzar. Hay luces fluctuantes.',[['Volver',back]])
}
function pause(automatic=false){
 if(paused)return
 active=false;if(!automatic||savedVersion===slotVersion(replaying))save();options()
}
function options(){panel('Pausa',(replaying?'REPETICIÓN   /   ':'')+goals[stage]+' / '+timing(),[['Seguir',play],['Inventario',journal],['Controles',()=>help(options)],['Tiempos',()=>times(options)],['Expedientes',archive],[muted?'Activar sonido':'Silenciar',()=>{muted=!muted;if(gain)gain.gain.value=muted?0:.045;mix();options()}],['Pantalla completa',fullScreen],['Opciones',()=>settings(options)],['Ayuda de ruta',explain],['Menú',menu]])}
const goals=['Lee el monitor verde de Control','Habla con Júlia en Clínica','Restablece la corriente en el panel A B C','Busca REC 05 en Radio','Escucha la cinta en ON AIR','Vuelve a la cama de Clínica','Ve al ascensor al fondo de Control','Habla con Miquel a la derecha','Lee las actas a la izquierda en Archivo','Rebobina en el monitor de la derecha','Activa el geófono al final del Pozo','Da media vuelta y vuelve a Bombas','Regresa al monitor de Control']
const targets=[[-1.6,.4],[-1.52,-4.75],[1.86,-9.3],[-2,-13],[0,-16.7],[-2,-7.7],[0,5.86],[21.54,1.1],[18.47,-5.7],[21.54,-8.92],[20,-16.3],[21.54,1.1],[-1.6,.4]]
goals.push('Abril · Examina la foto de la litera izquierda','Lee el recibo de la derecha en Comedor','Abre la caja de la izquierda en Laboratorio','Encuentra a Miquel en la galería','Usa la llave en la cavidad','Da media vuelta y vuelve al muro del comedor')
targets.push([38.56,1],[41.57,-6],[38.46,-14],[41.47,-22],[40,-31.85],[40,-10.26])
targets.push([68.52,0],[71.3,-8],[70,-17.35])
targets.push([108.78,0],[110.89,-17.35],[110,-25.5])
targets.push([158.52,0],[161.37,-6],[158.66,-12],[160.9,-19.35])
targets.push(...yardTargets.map(([u,z])=>[210+u,z]))
goals.push(...steps.slice(19).map(row=>row[1]))
const heading=$('header'),bearing=$('#bearing'),direction=$('#direction'),prompt=$('footer')
const compass=$('#compass'),echoes=createEchoes(scene,$('#whisper'))
let waypoints:[number,number][]=[],routeStage=-1,fromX=0,fromZ=0,lastText=''
function refreshPath(){
 waypoints=route(x,z,targets[stage],valid,stage);routeStage=stage;fromX=x;fromZ=z
}
function highlight(){
 compass.classList.remove('ping')
 void compass.offsetWidth
 compass.classList.add('ping')
}
const finalStep=steps[12],finalTarget=targets[12],finalGoal=goals[12]
function errand(){
 return stage===12&&run.full?errands[run.returnPart-1]:undefined
}
function returnRoute(){
 const e=errand()
 steps[12]=e?.hint||finalStep
 targets[12]=e?.point||finalTarget
 goals[12]=e?.hint[1]||finalGoal
}
function returnPanel(){
 const advance=()=>{run.returnPart++;save();play();chill()}
 if(run.returnPart===1)return panel('Clínica   /   La sábana',
  (run.drained?'Las huellas de barro llegan hasta la cama. Por debajo de la sábana asoma un junco. Lo coges entre dos dedos y tiras. Al otro extremo, a kilómetros de aquí, un perro empieza a ladrar.':'Has sellado el depósito. El agua te cubre los zapatos. Hay un vaso boca abajo sobre la almohada y, dentro, una polilla seca.')+
  '\n\nLa cama está vacía. Al levantar la sábana descubres el molde de un niño en el colchón. En el hueco de la oreja alguien ha cosido un altavoz diminuto.\n\n—Papá dice que si grabo la frase entera ya puedo irme a casa. ¿Me la lees otra vez?\n\nEn Radio se pone en marcha una bobina.',[['Seguir la voz',advance]])
 if(run.returnPart===2)return panel('Radio   /   Toma diecisiete',
  'La cinta se desenrolla encima de tus zapatos. Reconoces a tu padre por la forma de carraspear antes de pedir un favor.\n\n—Otra vez, Pau. Despacio. «Mi padre hizo todo lo que pudo».\n—¿Puedo decir lo de la puerta?\n—Eso lo cuento yo.\n\nDieciséis intentos. En el último, el niño espera a que su padre salga a fumar. Acerca la boca al micrófono.\n\n—Yo estaba allí. Me dejó sujetar la linterna.'+
  (run.ticket==='Pau'?'\n\nUn billete infantil cae de la bobina. Al dorso, con tu letra de entonces, pone «No me hagáis volver».':'\n\nOyes a Miquel al otro lado de la puerta. Le pide al niño que apunte la luz por debajo, para saber si aún es de día.')+
  '\n\nEn Clínica salta un relé.',[['Volver al cuadro',advance]])
 const decide=(air:boolean)=>{run.airTape=air;advance()}
 panel('Clínica   /   Canal de guardia',
  'Detrás de la tapa del cuadro hay un sobre con un diente de leche. Tu madre escribió la fecha a lápiz. Es el día del derrumbe.\n\n'+
  (run.rescue===1?'Teresa baja la voz.\n—Tu madre sigue al teléfono, Pau. Si abro el canal se va a enterar con todo el pueblo.':'Teresa tapa el micrófono con la mano.\n—Tu padre está escuchando. Lleva un rato pidiéndome que corte.')+
  '\n\nPuedes emitir la última toma por los altavoces del valle o guardar el original para Laia. La luz verde de Control parpadea.',[
   ['Emitir la voz',()=>decide(true)],['Guardar para Laia',()=>decide(false)]])
}

function clue(){
 if(errand())return ''
 const i=cases.findIndex(c=>c.at===stage),entry=run.entries[i]
 if(!run.full||i<0||entry?.answer!==undefined)return ''
 if(!entry)return 'Al usarlo abrirás una investigación. Lee las cuatro pistas, ordénalas y resuelve el mecanismo.'
 if(entry.solved)return 'El mecanismo está resuelto. Vuelve a interactuar y toma tu decisión.'
 if(entry.order.length===4)return 'Vuelve a interactuar para retomar el mecanismo. Puedes pedir una pista o saltarlo.'
 return entry.read.length===4?'Vuelve al expediente y pulsa Ordenar fragmentos.':'Vuelve al expediente. Te quedan '+(4-entry.read.length)+' fragmentos por leer.'
}
function explain(){
 panel('Objetivo '+number()+' de '+total()+' · '+steps[stage][0],
 (stage===11&&!choice?'Vuelve por Archivo y busca la alianza que ha dejado Miquel en Bombas.':steps[stage][2])+'\n\n'+(clue()||'Cuando se ilumine Usar, pulsa E, el botón A del mando o toca Usar.')+'\n\nGira hasta que la flecha apunte hacia arriba y avanza. En móvil arrastra para girar. Pulsa G o LB para destacar la flecha.',
 [[near()?'Interactuar':'Ver flecha',()=>{play();if(near())use();else highlight()}],['Bolsa',journal]])
}
function assist(dt,pad){
 const ready=near(),[tx,tz]=targets[stage]
 if(!ready&&(routeStage!==stage||Math.hypot(x-fromX,z-fromZ)>.32))refreshPath()
 while(waypoints.length&&Math.hypot(waypoints[0][0]-x,waypoints[0][1]-z)<.21)waypoints.shift()
 const [wx,wz]=!ready&&waypoints[0]||[tx,tz]
 const delta=Math.atan2(x-wx,z-wz)-yaw
 const angle=Math.atan2(Math.sin(delta),Math.cos(delta))
 let distance=0,u=x,v=z
 for(const [a,b] of [...waypoints,[tx,tz]]){distance+=Math.hypot(a-u,b-v);u=a;v=b}
 const zone=steps[stage][0],action=steps[stage][1]
 const text=(replaying?'↺ ':'')+number()+' / '+total()+'   ·   '+zone+'     '+(stage===11&&!choice?'Encuentra la alianza':action)
 if(text!==lastText){lastText=text;heading.textContent=text;highlight()}
 const turn=Math.abs(angle)>2.46?'Media vuelta':angle>.14?'Izquierda':angle<-.14?'Derecha':'Avanza'
 const input=pad?'A':matchMedia('(pointer:coarse)').matches?'Toca Usar':'E · Usar'
 direction.textContent=ready?input:turn+' · '+Math.max(1,Math.round(distance))+' m'
 bearing.style.transform='rotate('+(-angle)+'rad)'
 compass.classList.toggle('arrived',ready)
 prompt.textContent=ready?(clue()?'Abrir investigación':'Interactuar')+'  ·  '+input:''
 $('#use').classList.toggle('ready',ready)
}
$('#help').onclick=explain

function near(){
 const [a,b]=targets[stage],dx=a-x,dz=b-z,d=Math.hypot(dx,dz)
 return d<2.55&&(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)>.22*d&& !(stage>=29?[]:stage>=25?[-3,-9,-15]:stage>=22?[]:stage>=19?[-11]:stage>=13?[-2,-18,-26]:[-2,-10]).some(v=>(v-b)*(v-z)<0)
}
function next(){stage++;save(false,true);play()}
let seq=''
function power(){
 panel('Cuadro auxiliar','A   Pozo      B   Radio      C   Clínica\n\n'+(seq.length?'Relés cerrados   '+seq:'Júlia dijo: primero Clínica, después Radio y al final el Pozo.'),['A','B','C'].map(l=>[l,()=>{
 seq+=l
 if(!'CBA'.startsWith(seq)){seq='';beep(78);panel('Sobrecarga','Júlia golpea el cristal.\n—Primero los enfermos, luego la radio. El pozo al final.',[['Reintentar',power]])}
 else if(seq==='CBA'){seq='';panel('Línea abierta','Por el interfono oyes a Júlia.\n—La cinta está a la izquierda, al entrar en Radio.\n\nLa mujer junto a la cama tiene la boca tapada y las manos a la vista.',[['Cruzar a Radio',next]])}
 else power()
 }]).concat([['Salir',play]] as any))
}
function crossDrain(){
 x=110;z=-19.2;yaw=pitch=0;jump(24)
}
function escape(){
 x=110;z=1.35;yaw=pitch=0
 jump(23)
}
function underground(){
 if(stage===22)return panel('Purga   /   El ciempiés','La válvula cede. Algo se despliega entre los raíles. Cada una de sus patas lleva un anillo de boda.\n\nLa criatura trepa por la pared y cae detrás de ti.\n\nAvanza recto hasta el cartel verde y pulsa Usar. Si prefieres explorar sin prisa, puedes cruzar sin persecución.',[['Abrir y correr',escape],['Cruzar sin persecución',crossDrain]])
 if(stage===23)return panel('Cierre   /   04','Te deslizas bajo la reja y tiras de la palanca. Una pata queda atrapada entre los barrotes. La alianza gira alrededor del hueso.'+(run.ticket==='Pau'?'\n\nDesde el túnel llega la voz del niño. «Esa es la que perdió mamá».':'\n\nEn la cara interior del anillo encuentras la fecha de la boda de Miquel. Miras las otras alianzas. Todas llevan la misma fecha.'),[['Soltar la palanca',crossDrain]])
 panel('Montacargas   /   03:16','Los gusanos del desagüe se enroscan alrededor del cable de subida. Durante un instante, el indicador del piso marca tu edad.\n\nEn el altavoz, Júlia cuenta hacia atrás. La oyes tragar saliva antes de decir uno.',[['Abrir en planta 0',()=>{x=160;z=5;yaw=pitch=0;jump(25)}]])
}
function oldExchange(){
 if(stage===25)return panel('Planta 0   /   Clausurada','En la junta de las puertas del montacargas asoma un cable de tela. Tiras de él. Al otro extremo, en una sala sin luz, alguien arrastra una silla.\n\n«A Teresa Vidal, telefonista. 1929 – 1972. Sus compañeras de noche».\n\nEn la repisa hay un vaso de café. La leche acaba de formar una piel tan fina que se rompe cuando soplas.',[['Seguir el cable',next]])
 if(stage===26)return panel('Teresa   /   Turno de noche','—De pequeño te dormías debajo de mi mesa. Cada vez que sonaba el timbre me dabas una patada en la espinilla.\n\nSe sube la media. En la piel queda la marca de una suela diminuta.\n\n—He visto tu placa.\n—Ya. A las otras les dieron un reloj.\n\nSe aparta un auricular para que escuches. Una mujer está pidiendo una ambulancia para su hijo.',[['Escuchar con Teresa',()=>panel('Teresa   /   El enlace','—En el setenta y dos le dije a tu madre que no quedaban líneas. Mentí. Tu padre tenía una conferencia con Barcelona y yo no me atreví a cortarla.\n\nLa mujer del auricular dice tu dirección.\n\n—Hoy te toca a ti, Pau. Primero llama a Casa. De allí pasa a la Garita. Que te abran la línea de Auxilio.\n\nTe escribe las tres palabras en el dorso de la mano.',[['Ir a Enlaces',next]])]])
 if(stage===27)return patchLine()
 panel('Planta 0   /   Salida',run.rescue===1?'Antes de que se cierren las puertas, oyes a tu madre dar las gracias. De fondo, un niño protesta porque le han cortado la manga del pijama.\n\nEn el espejo del ascensor, la manga izquierda de tu uniforme se abre desde la muñeca hasta el hombro.':'Del auricular cuelga un hilo de saliva. Teresa ha dejado de respirar para que puedas oír mejor.\n\nTu padre, en Barcelona, pregunta si todavía sigue ahí la chica de la centralita. Es la primera vez que le oyes llorar.',[['Salir al patio',()=>{x=210;z=7;yaw=pitch=0;yardRoute();jump(29)}]])
}
function patchLine(note=''){
 const sequence=['Casa','Garita','Auxilio']
 const n=run.links||0
 if(n===3){
  const decide=(answer:number)=>{run.rescue=answer;chill();next()}
  return panel('Línea 0   /   Dos llamadas','El piloto verde se enciende. Por un oído escuchas a tu padre negociar el despido de Teresa. Por el otro, tu madre le cuenta a un médico que el niño se ha tragado una moneda.\n\nEn mitad de la frase el médico empieza a repetir la última sílaba. El cable no da para las dos voces.\n\nTeresa te acerca las tijeras.\n—Esta vez me quedo contigo.',[['Cortar la conferencia',()=>decide(1)],['Mantener a tu padre',()=>decide(2)]])
 }
 function join(j:number){
  if(j!==n){beep(75);return patchLine('Esa clavija comunica. Conservas los enlaces correctos.')}
  run.links=n+1;beep(338+n*65);save();patchLine()
 }
 panel('Enlaces   /   Mesa 0','Conecta tres destinos en el orden que te dio Teresa.\n\n'+(n?sequence.slice(0,n).join(' → '):'Ningún cable conectado')+'   ·   '+n+' de 3\n\n'+note,[
  ...[2,0,1].filter(j=>j>=n).map(j=>[sequence[j],()=>join(j)]),
  ['Pista',()=>patchLine('Conecta ahora «'+sequence[n]+'».')],['Conectar automáticamente',()=>{run.links=3;save();patchLine()}],['Volver a la sala',play]])
}
function yardPanel(){
 const east=run.eastFirst
 if(stage===29){
  const first=(right:boolean)=>{run.eastFirst=right;yardRoute();next()}
  return panel('IV   /   El patio de la lluvia','Al salir del ascensor te mojas los zapatos. Hace seis meses que no ves el cielo.\n\nEn la pared, un plano del antiguo depósito. Dos casetas recogían la lluvia para medir la contaminación de la mina. Al pie del plano, tu firma y una instrucción.\n\n«Si los dos registros coinciden, no abra la compuerta».\n\nAlguien ha tachado el «no» con una moneda.',[['Primero el oeste',()=>first(false)],['Primero el este',()=>first(true)]])
 }
 if(stage===30||stage===31){
  const west=(stage===30)!==east
  const exit=stage===30?'Buscar la otra caseta':'Buscar a Júlia'
  const note=stage===30?'En la caseta de enfrente se enciende una luz. Una mano empaña el cristal desde dentro.':'Vuelves a mirar el registro. Las dos casetas cuentan lo mismo. Cinco personas sobre el agua. Solo cuatro en la pasarela.'
  if(west)return panel('Caseta A   /   La tira de papel','El pluviómetro escupe una cinta de papel cuadriculado. Empieza el nueve de abril y termina esta madrugada. Una línea recta atraviesa los seis meses.\n\nEn el margen hay una huella de pie descalzo. Apoyas tu mano. Del papel sube el calor de una baldosa al sol.\n\nEn el reverso, la letra de Miquel. «Para escuchar el depósito, empieza por la lluvia».',[['Dar la vuelta a la tira',()=>panel('Caseta A   /   06:24','La cuadrícula se vuelve transparente. Ves cinco sombras cruzar la superficie del depósito. Contienes el aliento. La del centro se para a esperarte.\n\n'+note,[[exit,next]])]])
  return panel('Caseta B   /   El parte de voz','La caja contiene un micrófono envuelto en un calcetín de lana. Lo reconoces por el hilo verde con que tu madre te zurcía los talones.\n\nMIQUEL   Pau, voy a poner el micro al borde del agua. Quiero que le digas a mi mujer lo que oyes.\n\nCuatro pares de botas. Un niño contando con la boca llena de agua.\n\nMIQUEL   Y al final, cuando te lo pida, le das la voz.',[['Acercar el micrófono',()=>panel('Caseta B   /   La quinta voz','Te pones el calcetín en la oreja. Las cuatro personas del puente acaban de llegar al otro lado. El niño sigue contando. Al llegar a tu edad, vuelve a empezar.\n\n'+note,[[exit,next]])]])
 }
 if(stage===32){
  const tell=(answer:number)=>{run.rainTalk=answer;next()}
  return panel('Júlia   /   La orilla','—Cuando te sacaron del agua se te había deshecho el carnet en el bolsillo. Me pasé toda la noche juntando trocitos encima de una bandeja de acero.\n\nTe enseña las yemas de los dedos, teñidas de azul.\n\n—En la foto salías con el uniforme de Radio. En la fecha de nacimiento ponía el lunes pasado.\n\nLe preguntas cómo se escucha el depósito.\n—Primero lo de la caseta A, después la campana y al final lo de la B.',[
   ['Preguntar por la foto',()=>panel('Júlia   /   El carnet','—¿Todavía la tienes?\n\n—Me la pidió tu madre. Le recortó los bordes para meterla en un guardapelo.\n\nSe toca el cuello. Acaba de darse cuenta de que lo lleva puesto.\n\n—Si te lo doy, ¿me dejas ir a casa?',[
    ['Aceptar el guardapelo',()=>tell(1)],['Que lo conserve',()=>tell(2)]])],
   ['Decirle que vuelva a casa',()=>panel('Júlia   /   El relevo','—¿Y quién va a quedarse contigo?\n\nLa respuesta llega desde el agua con tu voz de niño.\n\n—Yo.\n\nJúlia se quita los zapatos y los ata por los cordones. Se marcha con ellos al hombro, sin volver la cabeza.',[['Ir al repetidor',()=>tell(3)]])]])
 }
 if(stage===33)return tuneRain()
 if(stage===34){
  const decide=(open:boolean)=>{run.drained=open;chill();next()}
  return panel('Depósito   /   Cota 404','Cinco caras asoman al ras del agua. Todas tienen la pequeña cicatriz que te hiciste al aprender a afeitarte.\n\n'+(run.rescue===1?'Una de ellas escupe una moneda contra la rejilla.':'La de en medio repite palabra por palabra la llamada de tu padre.')+'\n\nDebajo del volante, una inscripción. «Vaciado al cauce del pueblo».\n\nEl niño deja de contar.\n—Pau, aquí abajo ya no cabemos.',[['Abrir al río',()=>decide(true)],['Sellar el depósito',()=>decide(false)]])
 }
 panel('Patio   /   El umbral',(run.drained?'Al otro lado del muro, el río empieza a bajar con la voz de cinco hombres. Un perro ladra en el pueblo. Los cinco le contestan por su nombre.':'La lluvia cesa. El depósito queda lleno hasta el borde. Al pasar junto a la barandilla, algo golpea el metal desde dentro. Dos golpes, una pausa, otro golpe.')+'\n\n'+(run.rainTalk===1?'El guardapelo se abre en tu bolsillo. Detrás de la foto hay otra, de Júlia durmiendo en el banco del andén.':'Sobre el botón de llamada, una huella azul.')+'\n\nAl fin se enciende el letrero de Control.',[['Volver a Control',control]])
}
function yardRoute(){
 for(const i of [0,1]){
  const j=run.eastFirst?1-i:i
  targets[30+i]=[210+yardTargets[1+j][0],-4]
  steps[30+i][1]=j?'Ve a la caseta B · Este':'Ve a la caseta A · Oeste'
  goals[30+i]=steps[30+i][1]
 }
 routeStage=-1
}
function tuneRain(note=''){
 const values=['Lluvia','Campana','Voz'],n=run.tuned||0
 if(n===3)return panel('Antena   /   Canal abierto','Entre la lluvia y la voz del niño, la campana de la iglesia da las tres. A cada golpe, una ventana del pueblo se ilumina bajo el agua.\n\nLa última es la de tu cocina. Tu madre está de espaldas, esperando a que hierva la leche.',[['Bajar al depósito',next]])
 function connect(i:number){
  if(i!==n){beep(78);return tuneRain('La aguja cae. Se mantienen los canales correctos.')}
  run.tuned=i+1;beep(265+90*i);save();tuneRain()
 }
 panel('Antena   /   Repetidor','Reconstruye el sonido del depósito. La caseta A indicaba el primer canal y la B, el último. Júlia te dio el del medio.\n\n'+(values.slice(0,n).join(' → ')||'Sin señal')+'   ·   '+n+' de 3\n\n'+note,[...[2,0,1].filter(i=>i>=n).map(i=>[values[i],()=>connect(i)]),['Pista',()=>tuneRain('Prueba con «'+values[n]+'».')],['Sintonizar automáticamente',()=>{run.tuned=3;save();tuneRain()}],['Volver al patio',play]])
}
function control(){run.returnPart=run.full?1:0;x=0;z=4.8;yaw=pitch=0;jump(12)}
function railway(){
 if(stage===19)return panel('Andén 2   /   Sin parada','El ascensor se abre al aire libre. Te llega el olor de la lana mojada. La máquina te devuelve un billete todavía caliente.'+trace(10,'En el canto se lee «Freno de emergencia». Te han cobrado el retraso en años.','Los dos billetes están grapados. Al separarlos queda un agujero justo donde debería ir el apellido.')+'\n\nEn la vía alguien silba la canción que tu padre tarareaba antes del derrumbe.',[['Picar el billete',()=>{chill();next()}]])
 if(stage===20){
  const stamp=(name:string)=>{run.ticket=name;interlude(2,()=>{next();chill()})}
  return panel('Ferran   /   Interventor','—Conozco esa mano. Tu padre me la pasó por la ventanilla para que te subiera al tren. Tú te agarraste tan fuerte que tuve que hacer el trayecto entero de pie.\n\nSe quita el guante. Lleva cuatro pequeñas medias lunas blancas en la palma.\n\n—Cada noche bajo aquí a buscar al niño. Y cada noche me bajas tú, un poco más viejo. ¿A quién le doy el asiento?',[
   ['A Miquel',()=>stamp('Miquel')],['Al niño',()=>stamp('Pau')]])
 }
 panel('Salida   /   Un viajero',run.ticket==='Pau'?'El revisor ha desaparecido. A través de los barrotes, un niño te enseña la palma abierta. Acaba de perder un diente.\n\nCuando el torno gira, notas que te cabe la lengua en el hueco.':'En el asiento junto a la ventanilla hay un casco amarillo. Una mano limpia el vaho desde dentro y escribe LAIA al revés para que puedas leerlo.\n\nPor la megafonía se oye a Ferran pedirte que sueltes ya la mano.',[['Bajar a Drenaje',()=>{x=110;z=5;yaw=pitch=0;jump(22)}]])
}
function use(){
 if(paused)return
 if(!near()){explain();return}
 if(errand())return returnPanel()
 const chapter=cases.findIndex(c=>c.at===stage)
 if(run.full&&chapter>=0&&run.entries[chapter]?.answer===undefined){investigate(chapter);return}
 beep(195);if(stage>=29){yardPanel();return}if(stage>=25){oldExchange();return}if(stage>=22){underground();return}if(stage>=19){railway();return}if(stage>=13){aprilAction();return}
 switch(stage){
 case 0:panel('Registro automático   /   03:17','VOZ 1   ¿Cuántos bajasteis?\nTÚ   Cuatro.\nVOZ 1   Vuelve a contar.\n\nLa hora del sistema marca las 02:51. Faltan veintiséis minutos para que digas eso.',[['Buscar a Júlia',next]]);break
 case 1:panel('Júlia   /   Enfermería','—Me dijiste que lo desenchufara si volvía a hablar.\n—¿Al director?\n—Al altavoz, Pau.\n\nTe pone una llave en la mano. Sigue sujetándote los dedos.\n—Ayer me llamaste mamá, Pau. ¿Te acuerdas de eso?\n—El cuadro está al fondo a la derecha. Primero Clínica, después Radio y al final el Pozo.',[['Coger la llave',()=>interlude(0,next)]]);break
 case 2:power();break
 case 3:panel('Casete 05','En la etiqueta reconoces tu letra.\n\n«Para cuando vuelva a preguntar por mí.»\n\nHay un pelo atrapado entre las dos mitades de la carcasa. Todavía está húmedo.',[['Llevar al terminal del fondo',next]]);break
 case 4:panel('Transcripción   /   Cara B','JÚLIA   Pau, si puedes oírme, mueve un dedo.\n\nSe oyen tres golpes en metal.\n\nJÚLIA   Bien. Ahora intenta abrir los ojos. Voy a quitarte las vendas.\n\nSe oye tu voz, muy cerca del micro. «Júlia, si abre los ojos, ¿qué hacemos conmigo?»',[['Volver a la cama',next]]);break
 case 5:panel('Pulsera de ingreso','PAU SERRA   /   TÉCNICO DE RADIO\n\nEl hombre de la cama te sujeta por la muñeca. Sientes tus propios dedos apretando desde el otro lado.\n\nJúlia ha dejado una nota en la mesilla. «Si vuelves a oírte en la cinta, no contestes. La última vez os despertasteis los dos».',[['Soltar la mano',next]]);break
 case 6:panel('II   /   El parte de bajas','El ascensor está abierto. Alguien ha pegado una foto al botón de la planta inferior.\n\nEn la foto, Júlia y tú sopláis las velas de una tarta. Llevas el uniforme de un hombre al que enterraste en abril.\n\nAl dorso, la fecha de mañana. Al cerrarse las puertas descubres una segunda foto pegada a la primera. En esa, Júlia sopla sola.',[['Bajar a Bombas',()=>{x=20;z=4.8;yaw=pitch=0;next()}]]);break
 case 7:panel('Miquel   /   Bombas','—¿Todavía te hace eso de los dedos?\n\nAl levantar la mano, Miquel descubre una alianza atada a la muñeca con un cordel.\n\n—Cada vez que te pregunta cuántos somos, le enseñas cuatro. Entonces me toca bajar. Hoy me gustaría cenar con vosotros.',[['Preguntar por la alianza',()=>panel('Miquel','—Mi mujer me la mandó por el montacargas. Aquí abajo se me hinchan las manos.\n\n»Busca el parte del día del derrumbe en el archivo. Tengo que enseñarle a la mutua que estaba fichado. Si no, a ella no le queda nada.',[['Buscar el parte',()=>interlude(1,next)]])]]);break
 case 8:panel('Archivo   /   9 de abril','Dos hojas unidas por un clip oxidado.\n\n06:15   Entra el relevo. Cuatro firmas.\n06:20   Miquel baja a recoger una llave.\n06:24   Se hunde la galería.\n\nEn el margen, de tu puño y letra, «Borrar los nueve minutos. Que parezca que llegó tarde».', [['Memorizar las horas',()=>panel('9 de abril   /   06:09','Una fotografía cae de la carpeta. En la imagen duermes sobre una litera, con el uniforme de Miquel. El papel está tibio.',[['Entrar en el recuerdo',memoryStart]])]]);break
 case 9:rewind();break
 case 10:panel('III   /   La prueba','El geófono repite la voz de tu padre, el director.\n\n—Pau, si reconocemos que lo mandé bajar, nos cierran esto. Firma tú por mí.\n\nLa aguja abre una línea en el papel. Del altavoz sale el ruido de una cuchara golpeando un plato. Miquel sigue esperando la cena.',[['Emitir el parte original',()=>record(true)],['Borrar a Miquel del turno',()=>record(false)]]);break
 case 11:panel('Bombas   /   03:16',choice?'Miquel sostiene el resguardo de la transmisión. Lo pliega en cuatro y te lo guarda en el bolsillo.\n\n—Guárdalo tú. Yo siempre me dejo los papeles en el mono y luego van a la lavadora.':'En el suelo hay una alianza. El cordel sigue tenso, suspendido en el aire a la altura de una muñeca.\n\nUna voz al otro lado de la puerta pregunta quién se queda a cenar.',[[run.full?'Abrir el ascensor':'Subir a Control',()=>{if(!run.full)return control();x=70;z=6;yaw=pitch=0;jump(19)}]]);break
 case 12:panel('03:17   /   Llamada entrante','—¿Cuántos bajasteis?\n\nJúlia te mira desde el reflejo del monitor. Levanta cuatro dedos. En la cama, al fondo, un hombre levanta uno más.\n\nEn el auricular, Laia coge aire. Te espera.'+(run.airTape===true?'\n\n—Te he oído por la ventana, Pau. Ahora dímelo tú.':run.airTape===false?'\n\n—Trae la cinta. La escucharemos en el coche, como antes.':'')+(run.rescue===1?'\n\nEn la palma de tu mano hay una moneda húmeda. Al fondo de la línea Teresa le dice a tu madre que ya puedes respirar.':run.rescue===2?'\n\nTu padre sigue en la otra línea. De pronto se oye un clic. «Ahora, Pau», susurra Teresa. «Esta parte también queda grabada».':''),[['Cuatro',()=>end(0)],['Cinco',()=>end(1)],['Colgar',()=>end(2)]])
 }
}
function record(emit){choice=+emit;beep(emit?720:80);next()}
function rewind(){
 panel('Magnetófono   /   Recuperación','La cinta se detuvo al derrumbarse la galería. Retrocede hasta el instante en que Miquel bajó por la llave.',[2,4,9].map(n=>['−'+n+' min',()=>n===4?panel('06:20   /   Canal restaurado','—Miquel, baja a por la del doce.\n—Ya voy, señor Serra.\n\nTu padre tararea mientras espera. La grabación sigue en el geófono del pozo.',[['Ir al pozo',next]]):panel('06:'+String(24-n),'Solo se oye el motor. La cinta termina a las 06:24. Miquel bajó a las 06:20.',[['Rebobinar',rewind]])]))
}
function end(n){
 keepTime();run.finished=true;save()
 beep(54)
 panel(['I   /   Alta médica','II   /   Relevo','III   /   Línea muerta'][n],['Abres los ojos. Júlia te retira la venda.\n—Esta vez has vuelto entero.\n\nEn Control alguien sigue pulsando las teclas con tus dedos.','El ascensor baja por primera vez en seis meses. Dentro hay cinco camillas. En todas las pulseras pone Pau Serra.','El teléfono deja de sonar. Durante un minuto solo oyes la respiración de Júlia.\n\nEntonces empieza a sonar dentro de tu pecho.'][n]+(choice?['\n\nEn la mesilla tienes una citación judicial. Tu padre ha pedido que declares primero.','\n\nEn el bolsillo de la quinta camilla encuentras un resguardo doblado en cuatro. Esta vez figura su nombre.','\n\nEn la superficie, una impresora despierta en una oficina vacía. La viuda de Miquel tendrá su copia.'][n]:'\n\nEn abril del año siguiente, la viuda recibe una carta. Según la empresa, Miquel nunca trabajó aquí.')+'\n\nFIN   /   '+duration(),[...(run.full?[['Después del turno',report]]:[]),['Repetir decisión',useAgain],['Menú',menu]])
}
function useAgain(){play();use()}
$('#flash').onclick=()=>torch=!torch;$('#bag').onclick=journal;$('#pause').onclick=()=>pause();$('#use').onclick=use
onkeydown=e=>{if(e.repeat)return;if(paused)return;keys[e.code]=1;if(e.code==='KeyG')highlight();if(e.code==='KeyH')explain();if(e.code==='KeyE')use();if(e.code==='KeyF')torch=!torch;if(e.code==='KeyI')journal();if(['KeyP','Escape'].includes(e.code))pause()}
onkeyup=e=>keys[e.code]=0
function releaseInput(){
 keys={};drag=null
 if(!paused)pause(true)
}
onblur=releaseInput
let hidden=false
function background(){
 if(hidden)return
 hidden=true
 releaseInput()
 if(active&&!run.finished&&savedVersion===slotVersion(replaying))save()
 score.pause();breath.pause();film.stop()
 ac?.suspend().catch(()=>{})
}
function foreground(){
 if(!hidden||document.hidden)return
 hidden=false;previous=performance.now();last=previous
 if(active)sound()
}
document.addEventListener('visibilitychange',()=>document.hidden?background():foreground())
addEventListener('pagehide',background)
addEventListener('pageshow',foreground)
let gpuLost=false
r.domElement.addEventListener('webglcontextlost',()=>{
 gpuLost=true;active=false
 // The diagnostics page has already replaced the HUD.
 if(!paused&&savedVersion===slotVersion(replaying))save()
 score.pause();breath.pause();film.stop();ac?.suspend().catch(()=>{})
})
document.querySelectorAll('span').forEach((el,i)=>{
 const k=['KeyW','KeyA','KeyS','KeyD'][i]
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);keys[k]=1}
 el.onpointercancel=el.onlostpointercapture=()=>keys[k]=0
})
let drag
r.domElement.onpointerdown=e=>{
 if(e.pointerType==='mouse'){r.domElement.requestPointerLock?.()?.catch(()=>{});return}
 if(drag)return
 r.domElement.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId]
}
r.domElement.onpointercancel=r.domElement.onlostpointercapture=e=>{if(drag?.[2]===e.pointerId)drag=null}
onpointermove=e=>{
 if(paused)return
 if(document.pointerLockElement){yaw-=e.movementX*.003*sensitivity();pitch-=e.movementY*.003*sensitivity()*vertical()}
 else if(drag?.[2]===e.pointerId&&r.domElement.hasPointerCapture(e.pointerId)){yaw-=(e.clientX-drag[0])*.007*sensitivity();pitch-=(e.clientY-drag[1])*.005*sensitivity()*vertical();drag=[e.clientX,e.clientY,e.pointerId]}
}
function valid(a,b){
 if(stage>=29)return yardValid(a,b)
 if(stage>=25){
  const u=a-160
  return Math.abs(u)<1.76&&b<6.45&&b>-20.2&&![-3,-9,-15].some(v=>Math.abs(v-b)<.47&&Math.abs(u)>.66)
   &&!(u<-.52&&Math.abs(b)<.62)&&!(u>1.45&&Math.abs(b+6)<2.13)
   &&!(stage<=27&&Math.hypot(u-1.37,b+6)<.62)&&!(u<-.17&&Math.abs(b+12)<1.03)
   &&!(u>1.22&&Math.abs(b+12)<2.64)&&!(Math.abs(u-.9)<.52&&Math.abs(b+19.35)<.52)
 }
 if(stage>=22){
  const u=a-110
  return Math.abs(u)<1.22&&(stage===24?b<-18.65&&b>-24.86:b<5.6&&b>-16.8&&!(u<-.8&&Math.abs(b)<.65))
 }
 if(stage>=19){
  const u=a-70
  return Math.abs(u)<2&&b<6.45&&b>-18.35&&!(Math.abs(b+11)<.52&&Math.abs(u)>.83)
   &&!(u<-1.02&&[0,-5,-16].some(v=>Math.abs(b-v)<1.55))
   &&!(stage!==21&&Math.hypot(u-1.3,b+8)<.58)&&!(Math.abs(u)<.94&&b<-16.66)
 }
 if(stage>=13){
  const max=stage===13?-1.5:stage===14?-9.5:stage===15?-17.5:stage===16?-25.5:-30.98
  const limit=b<-26?2.16:b<-18?1.32:b<-10?.98:b<-2?.76:1.32
  return b>max&&b<(stage>=16?-10.54:5.54)&&Math.abs(a-40)<limit&&![-2,-10,-18,-26].some(v=>Math.abs(v-b)<.42&&Math.abs(a-40)>.69)
 }

 const lower=stage>=7&&stage<=11,offset=Math.abs(a-(lower?20:0))
 return offset<(lower?1.88:2.65)&&b<5.6&&b>-17.6&&![-2,-10].some(v=>Math.abs(v-b)<.42&&offset>(lower?.84:.63))&&!(stage<5&&Math.abs(a+1.52)<.54&&Math.abs(b+4.75)<.5)&&!solids.some(([u,v,w,d])=>!(stage===11&&!choice&&u===21.54&&v===1.1)&&Math.abs(u-a)<w&&Math.abs(v-b)<d)
}
let last=0,pressed=[],step=0,lastPaint=-Infinity
let padIndex:number|undefined,hadPad=false
let panelVersion=0,painted=-1
addEventListener('resize',()=>panelVersion++)
function frame(ms){
 if(gpuLost)return
 if(hidden||document.hidden){requestAnimationFrame(frame);return}
 keepTime()
 const dt=Math.min(.06,(ms-last)/1000),t=ms*.001;last=ms
 const pad=controller(ms,padIndex),buttons=pad?.buttons.map(b=>b.pressed)||[]
 if(hadPad&&(!pad||pad.index!==padIndex)){
  pressed=buttons
  if(!paused){releaseInput();notice('Mando desconectado. Puedes continuar con teclado o pantalla táctil.')}
 }
 hadPad=!!pad;padIndex=pad?.index
 const hit=i=>buttons[i]&&!pressed[i],axis=i=>stick(pad,i)
 if(paused){
 let dir=hit(13)||hit(15)?1:hit(12)||hit(14)?-1:0
 if(dir||hit(0)){
 const all=Array.from(main.querySelectorAll('button'))
 if(dir)all[(all.indexOf(document.activeElement as HTMLButtonElement)+dir+all.length)%all.length]?.focus()
 if(hit(0))((document.activeElement as HTMLElement)?.matches('main button')?document.activeElement as HTMLElement:all[0])?.click()
 }
 }else if(hit(4))highlight();else if(hit(5))explain();else if(hit(9))pause();else if(hit(2))torch=!torch;else if(hit(3))journal();else if(hit(0))use()
 pressed=buttons
 // Keep polling inputs at display rate even when the 3D view is obscured.
 if(paused&&!shot&&painted===panelVersion&&ms>=lastPaint&&ms-lastPaint<1000/15){
  requestAnimationFrame(frame);return
 }
 painted=panelVersion;lastPaint=ms
 if(!paused){
 const k=s=>keys[s]?1:0
 yaw+=dt*2.35*(k('ArrowLeft')-k('ArrowRight')-axis(2)*sensitivity());pitch=T.MathUtils.clamp(pitch-dt*axis(3)*1.6*vertical()*sensitivity(),-1.23,1.23)
 const f=k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown')-axis(1),a=k('KeyD')-k('KeyA')+axis(0),v=dt*2.55/Math.max(1,Math.hypot(f,a))
 const nx=x+(Math.cos(yaw)*a-Math.sin(yaw)*f)*v,nz=z-(Math.cos(yaw)*f+Math.sin(yaw)*a)*v
 if(valid(nx,z))x=nx;if(valid(x,nz))z=nz
 if(f||a){step+=dt*10;if(step>6.28){step=0;beep(73)}}
 assist(dt,pad)
 $('#use').style.opacity=near()?'1':'.35'
 }
 echo.intensity=6+3*Math.sin(t*4);motes.position.set(x>10?20:0,.16*Math.sin(.53*t),0)
 lights[2].color.set(stage===5?0x71d9ce:0xff3215);lights[2].intensity=stage===5?5+1.6*Math.sin(t*2.3):9+Math.sin(t*7);lights[4].intensity=stage>=3?7:0
 cam.position.set(x,1.54+.022*Math.sin(step),z);cam.rotation.set(pitch,yaw,0,'YXZ')
 const caught=drain(run,stage,dt,paused,x,z,yaw,(dx,dz,angle,metal)=>{
  if(ac&&!muted)pressure(ac,gain,dx,dz,angle,metal)
 },shot,Math.max(0,(performance.now()-cutStart)/1000),!!config.still)
 if(caught){
  chill()
  panel('Bajo la pasarela','Una pata te rodea el tobillo. Al abrir los ojos vuelves a tener la mano sobre la válvula. Conservas tus decisiones y tus objetos.',[['Reintentar',()=>{run={...run};escape()}],['Cruzar sin persecución',crossDrain]])
 }
 direct(t);atmosphere(t);echoes.update(dt,stage,z,yaw,paused,run,choice,beep);const event=glimpse(run,stage,paused,dt)
 if(hud.dataset.memory!==event)hud.dataset.memory=event
 $('#bag').classList.toggle('unread',!!run.seen&&Object.keys(run.seen).some(k=>run.trust?.[k]===undefined))
 lamp.position.copy(cam.position);r.render(scene,cam);requestAnimationFrame(frame)
}
menu();requestAnimationFrame(frame)
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready)
 .then(()=>{if(!navigator.onLine)notice('Modo sin conexión')})
 .catch(()=>notice('Modo sin conexión no disponible en este navegador.'))
}
