import * as T from 'three'

// Position, end of dolly and point of interest, in station coordinates.
type Shot=[number[],number[],number[]]
export const inserts:Record<string,Shot>={
 shore:[[212.74,1.66,5.63],[213.42,1.61,4.87],[214,1.54,4]],
 operator:[[160.44,1.58,-4.41],[160.89,1.62,-5.1],[161.37,1.52,-6]],
 switchboard:[[159.86,1.69,-10.51],[159.17,1.43,-11.01],[158.66,1.38,-12]],
 register:[[-50.26,1.52,1.04],[-49.98,1.12,.56],[-49.83,.04,0]],
 tin:[[-56.48,1.81,1.15],[-56.03,1.3,.81],[-55.94,.13,0]],
 returnTicket:[[-62.41,1.45,1.03],[-62.01,1.14,.59],[-61.94,.05,0]],
 valve:[[109.68,1.57,1.64],[109.24,1.35,1.12],[108.78,1.35,.24]],
 maw:[[109.52,.68,-2.36],[109.92,1.08,-3.22],[110,1,-4.75]],
 shutter:[[110.43,1.14,-20.3],[110.03,.86,-19.58],[109.72,.69,-18.46]],
 incoming:[[-.98,1.67,1.7],[-.44,1.28,1.12],[-.675,1.06,.58]],
 lift:[[.84,1.36,3.04],[.06,1.86,3.88],[0,1.56,5.75]],
 face:[[20.62,1.58,2.1],[21,1.61,1.89],[21.54,1.62,1.1]],
 lock:[[-1.95,1.34,-11.54],[-2.25,1.37,-11.91],[-2.31,1.42,-12.58]],
 ward:[[-1.78,1.37,-8.01],[-1.64,1.63,-8.53],[-1.69,1.71,-9.41]],
 mine:[[40.12,1.28,-19.58],[40.72,1.43,-20.71],[41.47,1.52,-22]],
 collapse:[[40.58,1.2,-26.44],[39.86,1.92,-29.54],[40,1.69,-32.82]],
 pit:[[39.78,1.72,-30.4],[40.32,2.04,-31.26],[40,2.18,-33]],
 record:[[19.91,1.74,-14.5],[20.41,1.31,-15.08],[20,1.4,-16.31]],
 reel:[[-1.34,1.68,-11.1],[-1.7,1.32,-11.74],[-1.95,1.32,-12.5]],
 returnWard:[[-1.15,1.73,-7.42],[-1.4,1.58,-7.68],[-2,1.14,-8.4]],
 disconnected:[[-.36,1.38,1.36],[-.55,1.26,1.09],[-.68,1.04,.59]],
 shaft:[[.48,1.23,3.37],[.02,1.34,4.27],[0,1.43,5.73]],
}
const sequences:Record<string,[string,number,string?]>={
 purge:['valve',2.45,'maw'],lift:['lift',4,'line'],tape:['tape',3.3,'lock'],bed:['bed',4,'ward'],
 worker:['worker',4.2,'face'],line:['incoming',4.3,'line'],
 collapse:['collapse',3.9,'pit'],void:['void',4.5,'record'],reel:['reel',3.2,'bed'],
 returnWard:['returnWard',3.8,'ward'],shaft:['shaft',4.8,'disconnected'],
 disconnected:['disconnected',4,'home']
}
export function shotAt(id:string,t:number,still:boolean){
 const [first,cut,second]=sequences[id]||[id,0]
 if(still)return {name:first,time:1.55}
 return second&&t>=cut?{name:second,time:t-cut}:{name:first,time:t}
}
export function extraShot(title:string){
 if(title.endsWith('/   El libro de guardia'))return 'register'
 if(title.endsWith('/   La fiambrera'))return 'tin'
 if(title.endsWith('/   La vuelta'))return 'returnTicket'
 if(title.startsWith('Teresa   /'))return 'operator'
 if(title.startsWith('Línea 0   /'))return 'switchboard'
 if(title.startsWith('Purga   /'))return 'purge'
 if(title.startsWith('Cierre   /'))return 'shutter'
 if(title.startsWith('II   /   El parte'))return 'lift'
 if(title.startsWith('Galería   /'))return 'mine'
 if(title.startsWith('Cavidad   /'))return 'collapse'
 if(title.startsWith('Transcripción   /'))return 'reel'
 if(title.endsWith('/   Alta médica'))return 'returnWard'
 if(title.endsWith('/   Relevo'))return 'shaft'
 if(title.endsWith('/   Línea muerta'))return 'disconnected'
 return ''
}

export function production(scene:T.Scene,box:any,tube:any){
 const group=(parent:T.Object3D=scene)=>{
  const o=new T.Group();parent.add(o);return o
 }
 const phone=group(),receiver=group(phone)
 phone.position.set(-.68,.928,.56)
 box(0,.055,0,.397,.11,.39,0x621818,phone)
 box(0,.11,-.03,.37,.075,.32,0xad3424,phone)
 const dial=group(phone)
 dial.position.set(0,.155,.037);dial.rotation.x=.15
 function disk(parent:T.Group,x,y,z,r,h,color){
  const m=new T.Mesh(new T.CylinderGeometry(r,r,h,18),new T.MeshLambertMaterial({color}))
  m.position.set(x,y,z);parent.add(m)
 }
 disk(dial,0,0,0,.132,.029,0x1c191a)
 disk(dial,0,.02,0,.052,.008,0xe5cc98)
 for(let i=0;i<10;i++)disk(dial,.096*Math.cos(i*.552),.017,.096*Math.sin(i*.552),.018,.006,0xd4bf87)
 for(const side of [-1,1]){
  box(side*.122,.164,-.113,.048,.095,.074,0x4a1515,phone)
  disk(receiver,side*.174,0,0,.069,.081,0x8c1f19)
  disk(receiver,side*.174,-.049,0,.073,.02,0x24171a)
 }
 tube([[-.17,.026,0],[-.095,.071,0],[.095,.071,0],[.17,.026,0]],0xb43321,.036,receiver)
 const coil=[]
 for(let i=0;i<=72;i++){
  const k=i/72
  coil.push(new T.Vector3(-.2-.038*Math.sin(k*Math.PI)+.016*Math.cos(k*55),.22-.21*Math.sin(k*Math.PI)+.018*Math.sin(k*55),-.12+.27*k))
 }
 phone.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(coil),100,.007,5,false),new T.MeshLambertMaterial({color:0x231318})))
 const doors=[-1,1].map(side=>{
  const door=group()
  box(0,1.22,5.79,.93,2.44,.08,0x464e4e,door)
  for(let i=0;i<7;i++)box(-.39+.13*i,1.24,5.734,.046,2.38,.05,0x272d2d,door)
  for(const y of [.35,1.03,1.91])box(0,y,5.71,.91,.086,.04,0x947143,door)
  return door
 })
 const cage=group()
 box(0,1.26,5.862,1.85,2.52,.012,0x080606,cage)
 for(let i=0;i<5;i++){
  box(-.66+i*.328,.99,5.83,.24,1.91,.033,0x88756a,cage)
  box(-.66+i*.328,1.65,5.802,.15,.25,.02,0xbfb79c,cage)
 }
 const fragments=group()
 const pebbles=Array.from({length:48},(_,i)=>{
  const piece=new T.Mesh(new T.DodecahedronGeometry(.025+.085*(i%9)/9),new T.MeshLambertMaterial({color:i%3===0?0x804332:0x4c3538}))
  fragments.add(piece);return piece
 })
 const fx:Record<string,[string,number]>={
  tape:['magnetofono',.63],reel:['magnetofono',.56],line:['llamada',.74],
  lift:['ascensor',.9],shaft:['ascensor',.9],collapse:['derrumbe',.42],void:['derrumbe',.29]
 }
 let current:HTMLAudioElement|undefined
 function stop(){
  if(current){current.pause();current=undefined}
 }
 function cue(id:string,muted:boolean){
  stop()
  const item=fx[id]
  if(!item||muted)return
  current=new Audio(item[0]+'.mp3')
  current.volume=item[1];current.play().catch(()=>{})
 }
 function animate(id:string,t:number,still:boolean){
  const ringing=id==='line'&&t<4.2&&!still
  receiver.position.set(0,.222+(ringing?.008*Math.abs(Math.sin(t*46)):0),-.117)
  receiver.rotation.z=ringing?.027*Math.sin(t*56):0
  if(id==='disconnected'){
   const k=still?1:Math.min(t*.83,1)
   receiver.position.x=.092*k;receiver.position.z+=k*.34;receiver.rotation.z=.42*k
  }
  cage.visible=id==='shaft'
  const f=Math.min(1,Math.max(0,(t-.4)/2.75)),smooth=f*f*(3-2*f)
  const open=id==='lift'?(still?.45:1-smooth):id==='shaft'?(still?1:smooth):0
  doors.forEach((door,i)=>door.position.x=(i===0?-1:1)*(.473+.88*open))
  fragments.visible=id==='collapse'&&!still&&t<5
  if(fragments.visible)pebbles.forEach((m,i)=>{
   const age=t-.34-(i%13)*.173
   m.visible=age>0&&age<1.6
   if(m.visible){
    m.position.set(40+Math.sin(7*i)*(1+age*.42),3.88-4.9*age*age,-32.42+(i%6)*.37)
    m.rotation.set(i+age*3,i*2,age*5)
   }
  })
 }
 return {cue,animate,stop}
}
