import * as T from 'three'

const sites=[
 {stage:5,x:1.13,z:-6.51,title:'El impermeable'},
 {stage:9,x:18.91,z:-7.28,title:'El retrato'},
 {stage:21,x:68.96,z:-13.38,title:'El andén vacío'}
]
export type Notebook={seen?:Record<number,'look'|'pass'>,trust?:Record<number,boolean>}
export function notes(run:any){
 return sites.flatMap(({stage,title},i)=>{
  const mode=run.seen?.[stage]
  if(mode!=='look'&&mode!=='pass')return []
  const detail=!run.full?[
   'Yo era el único niño en aquella planta. Sin embargo, había dos pares de botas bajo la cama.',
   'Mi padre nunca me dejaba salir en las fotos del turno. Decía que luego había que explicar mi edad.'
  ][i]:[
   run.entries[0]?.answer===1?'Colgué el teléfono. La niña se quedó con el auricular pegado a la oreja hasta que le dejó una marca.':'Dejé el teléfono descolgado para que la niña pudiera oír cómo me acercaba.',
   run.entries[8]?.answer===1?'Miré detrás del cristal. Alguien había dejado un taburete de mi altura en el lado de los que miran.':'Al sacar la foto del bolsillo se me cayó un diente de leche. En el reverso aparecía la fecha de mañana.',
   run.ticket==='Pau'?'Le di el asiento al niño. Recuerdo haberme sentado y notar que los pies ya no me llegaban al suelo.':'Le di el asiento a Miquel. Se quitó el casco para dormir y lo puso en mis rodillas.'
  ][i]
  const ending=(mode==='look'?[
   'Al volver la cabeza vi mis iniciales cosidas al cuello del impermeable. Mi madre siempre hacía la S del revés.',
   'Me volví justo a tiempo de ver el fogonazo. El hombre detrás de la cámara tenía mis manos.',
   'Miré al niño a los ojos. Me pidió el billete con la voz de Ferran.'
  ]:[
   'Seguí andando. Durante tres pasos me acompañó el roce de unas botas de agua que se me quedaron pequeñas en 1972.',
   'Seguí hacia la bobina. A mi espalda, el fotógrafo pidió que el del centro dejara de llorar.',
   'Pasé sin mirar. Desde el tren, alguien me llamó por el nombre que solo usaba mi madre.'
  ])[i]
  return [{stage,title,body:detail+'\n\n'+ending,trust:run.trust?.[stage]}]
 })
}

export function haunting(scene:T.Scene,cam:T.PerspectiveCamera,box,save,knock){
 const boy=new T.Group();scene.add(boy)
 const black=0x16131d,coat=0xa63824
 function solid(g,x,y,z,w,h,d,c,lit=false){return box(x,y,z,w,h,d,c,g,lit)}
 const hood=new T.Mesh(new T.IcosahedronGeometry(.255,1),new T.MeshLambertMaterial({color:coat}))
 hood.position.y=1.27;boy.add(hood)
 solid(boy,0,1.26,.211,.31,.31,.101,black)
 solid(boy,0,1.19,.265,.069,.009,.009,0x684039)
 for(let i=0;i<4;i++)solid(boy,0,1.02-i*.14,.192+i*.031,.028,.028,.02,0xc0a276)
 const cape=new T.Mesh(new T.CylinderGeometry(.166,.32,.69,8),new T.MeshLambertMaterial({color:coat,flatShading:true}))
 cape.position.y=.79;boy.add(cape)
 for(const s of [-1,1]){
  solid(boy,.072*s,1.28,.268,.036,.014,.014,0xffddb5,true)
  solid(boy,.109*s,.266,0,.117,.52,.143,black)
  solid(boy,.109*s,.093,.041,.163,.18,.27,0xd18c27)
  solid(boy,.245*s,.83,.03,.118,.5,.16,coat).rotation.z=s*.21
 }
 const relics=sites.map(({x,z},i)=>{
  const g=new T.Group();scene.add(g);g.position.set(x,0,z)
  if(i===0){
   for(const s of [-1,1]){
    solid(g,s*.12,.16,0,.16,.32,.18,0xd18c27)
    solid(g,s*.12,.07,-.09,.16,.135,.29,0xd18c27)
    solid(g,s*.12,.32,0,.13,.01,.14,black)
   }
  }else if(i===1){
   for(let j=0;j<5;j++){
    const u=(j-2)*.24
    solid(g,u,1.92,-.1,.207,.28,.018,0xe3ccac)
    solid(g,u,1.942,-.083,.177,.196,.012,0x211c24)
    if(j!==2)solid(g,u,1.95,-.073,.074,.11,.015,0xba8667)
    solid(g,u,2.54,-.1,.008,1.12,.008,0x927c61)
   }
  }else{
   for(let j=0;j<10;j++)solid(g,.54+Math.sin(j)*.19,.023,-j*.33,.235,.009,.129,0xffdba8).rotation.y=j*1.6
  }
  return g
 })
 const focus=new T.Vector3()
 let active=false,age=0,lastRun,previous=-1
 return (run:any,stage:number,paused:boolean,dt:number)=>{
  if(run!==lastRun||stage!==previous){active=false;age=0;lastRun=run;previous=stage}
  boy.visible=false
  relics.forEach((g,i)=>g.visible=stage===sites[i].stage&&!!run.seen?.[stage])
  const site=sites.find(s=>s.stage===stage)
  if(!site||paused||run.seen?.[stage])return ''
  const {x,z}=site
  const distance=Math.hypot(cam.position.x-x,cam.position.z-z)
  cam.updateMatrixWorld()
  focus.set(x,1.26,z).project(cam)
  const edge=Math.abs(focus.x)
  const visible=focus.z<1&&focus.z>0&&Math.abs(focus.y)<.96
  // Earlier doubts shorten later encounters without changing the route.
  const doubt=Object.values(run.trust||{}).filter(v=>v===false).length
  if(!active&&visible&&distance<4.2&&edge>.48&&edge<.96){
   active=true;knock(116)
  }
  if(!active)return ''
  age+=dt
  const look=visible&&edge<.3
  if(look||!visible||edge>1.17||age>3-.65*doubt||distance<.92){
   active=false
   ;(run.seen??={})[stage]=look?'look':'pass'
   save();knock(look?181:74)
   return ''
  }
  boy.position.set(x,0,z)
  boy.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z)
  boy.visible=true
  return 'periferia'
 }
}
