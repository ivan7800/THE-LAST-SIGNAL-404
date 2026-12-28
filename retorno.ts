import * as T from 'three'

export const errands=[
 {point:[-2,-7.7],hint:['Clínica · 1/3','Busca la cama mojada','Atraviesa Control y entra en Clínica. Mira a la izquierda, junto al monitor cardíaco.']},
 {point:[-2,-13],hint:['Radio · 2/3','Rebobina la voz de Pau','Cruza la puerta 03. Usa el magnetófono de la izquierda.']},
 {point:[1.86,-9.3],hint:['Clínica · 3/3','Decide en el panel rojo','Vuelve a Clínica. Gira a la izquierda justo al cruzar el umbral y busca el cuadro A B C.']}
]

export function returnWard(scene:T.Scene,box,texture){
 const hall=new T.Group()
 scene.add(hall)
 const floods=new T.Group(),warnings=new T.Group()
 hall.add(floods,warnings)
 const water=new T.Mesh(new T.PlaneGeometry(4.9,19),new T.MeshBasicMaterial({color:0x328c96,transparent:true,opacity:.32,depthWrite:false}))
 water.rotation.x=-Math.PI/2
 water.position.set(0,.105,-6)
 floods.add(water)
 const marks=[]
 for(let i=0;i<5;i++){
  const side=i%2?1:-1,z=-3.6-i*1.41
  const mark=box(side*.29,.12,z,.128,.012,.32,0x151214,hall)
  mark.rotation.y=side*.18
  marks.push(mark)
  const band=box(0,2.25,z,1.18,.26,.025,texture('PAU  0'+(i+1),'#4a0b0c','#ffe1b4'),warnings,true)
  band.rotation.y=side*.15
 }
 const figures=[]
 for(let i=-2;i<=2;i++){
  const g=new T.Group()
  hall.add(g);figures.push(g)
  g.position.set(i*.65,0,-16.2+Math.abs(i)*.27)
  box(0,.72,0,.45,1.48,.29,0x09080a,g)
  box(0,1.58,0,.29,.35,.28,0x131014,g)
  box(0,1.74,0,.38,.07,.37,0x8a5d27,g)
  box(0,1.74,.19,.09,.065,.03,0xffdb9d,g,true)
 }
 return (part:number,drained:boolean,z:number,t:number,still:boolean)=>{
  hall.visible=part>=1&&part<=3
  if(!hall.visible)return
  floods.visible=!drained
  warnings.visible=drained
  water.material.opacity=still?.46:.46+.06*Math.sin(t*2)
  marks.forEach((m,i)=>{m.visible=part>1||z<3-i*1.54})
  figures.forEach((g,i)=>{
   g.visible=part===2&&z>-12.2+Math.abs(i-2)*.44
   g.position.y=still?0:.026*Math.sin(t*1.3+i)
  })
 }
}
