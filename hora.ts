import * as T from 'three'

// Inserts are built at a separate scale, outside the playable station.
export function keepsakes(scene:T.Scene,box,sign,hoop,wood){
 const paper=0xe6cc96,ink=0x291e1a,steel=0x587574
 const props=new T.Group();scene.add(props)
 for(const x of [-50,-56,-62]){
  box(x,-.11,0,5,.2,4,wood)
  box(x,1,-1.7,5,2,.1,0x231e21)
 }
 function card(x,z,w,h,text,bg,fg){
  const m=sign(x,.053,z,w,h,text,bg,fg)
  const c=m.material.map.image as HTMLCanvasElement,g=c.getContext('2d')!
  g.fillStyle=bg;g.fillRect(0,0,128,128)
  if(text==='03:16'){
   g.strokeStyle=fg;g.lineWidth=3.5;g.lineCap='round'
   g.beginPath()
   g.ellipse(20,66,8,28,.04,0,2*Math.PI)
   g.moveTo(35,44);g.quadraticCurveTo(58,18,41,63);g.quadraticCurveTo(58,58,39,94);g.lineTo(34,90)
   g.moveTo(60,55);g.lineTo(60,58);g.moveTo(59,79);g.lineTo(59,82)
   g.moveTo(71,56);g.lineTo(82,36);g.lineTo(78,93)
   g.moveTo(111,35);g.quadraticCurveTo(94,42,96,80);g.bezierCurveTo(96,107,117,90,110,66);g.quadraticCurveTo(105,54,96,75)
   g.stroke()
  }else{
   g.fillStyle=fg;g.font='bold 77px monospace';g.textAlign='center'
   g.fillText(text,64,90,120)
  }
  m.material.map.needsUpdate=true
  m.rotation.x=-Math.PI/2
  return m
 }
 // A ward register with a torn page and a red pencil.
 box(-50,.01,0,1.56,.055,1.04,0x254648)
 box(-50,.032,0,1.48,.018,.96,paper)
 for(let i=0;i<11;i++)box(-50.37,.043,-.39+i*.078,.65,.002,.006,0x997d60)
 box(-50,.044,0,.022,.005,.96,0x796450)
 card(-49.64,-.25,.62,.18,'SERRA, P.','#e6cc96','#453128')
 card(-49.64,.01,.58,.29,'03:16','#e6cc96','#8b281c')
 for(const s of [-1,1])hoop(-50,.074,.28*s,.09,steel).rotation.y=Math.PI/2
 const pen=box(-50.3,.085,0,.056,.055,.83,0xa52b19,props)
 pen.rotation.y=-.36
 // A dented mess tin, a portion of peas and a folded paper napkin.
 box(-56,.08,0,1.46,.16,.9,steel)
 box(-56,.167,0,1.37,.02,.81,ink)
 box(-56,.181,0,1.31,.023,.75,0x9b663a)
 for(let i=0;i<5;i++){
  const pea=new T.Mesh(new T.IcosahedronGeometry(.049,0),new T.MeshLambertMaterial({color:i%2?0x72743a:0x566024}))
  pea.position.set(-56.58+i%3*.156,.217,-.14+Math.floor(i/3)*.204+.051*Math.sin(i));props.add(pea)
 }
 box(-55.72,.224,0,.61,.05,.69,paper)
 const napkin=card(-55.72,0,.54,.26,'03:16','#e6cc96','#402520')
 napkin.position.y=.257
 // Return ticket and the jaws of the inspector's punch.
 box(-62,.011,0,1.49,.044,.76,paper)
 card(-62.19,-.18,.88,.17,'VALLFOSCA','#e6cc96','#302420')
 card(-62.19,.075,.65,.31,'03:16','#e6cc96','#8b271c')
 for(let i=0;i<10;i++)box(-61.65,.04,-.35+i*.077,.01,.008,.039,ink)
 for(let i=0;i<4;i++){
  const punch=new T.Mesh(new T.CircleGeometry(.051,10),new T.MeshBasicMaterial({color:ink}))
  punch.rotation.x=-Math.PI/2;punch.position.set(-61.48,.041,-.23+.15*i);props.add(punch)
 }
 const jaw=new T.Group();props.add(jaw);jaw.position.set(-60.98,.086,.165)
 box(-.23,0,0,.55,.09,.11,steel,jaw)
 box(-.48,-.045,0,.065,.09,.078,ink,jaw)
 box(.14,0,0,.37,.11,.14,0x702714,jaw)
 return (shot:string,t:number,still:boolean)=>{
  props.visible=['register','tin','returnTicket'].includes(shot)
  if(!props.visible)return
  const time=still?1.55:t
  pen.position.x=-50.35+.18*Math.min(1,time/3)
  jaw.rotation.z=-.42*(1-Math.min(1,time/1.6))
 }
}

export const moments=[
 {title:'Júlia   /   El libro de guardia',question:'Júlia abre el libro por la página de tu ingreso.\n\n—Tu madre me llamó para saber si habías sufrido. Tenía la olla al fuego. Oía la tapa dando saltos mientras yo buscaba una manera de decirle que sí.\n\nPasa el dedo por una hora escrita a lápiz rojo.\n\n—Le regalé un minuto, Pau. Le dije que a las tres y dieciséis ya estabas dormido. Desde entonces me llama cada noche para que le cuente ese minuto.',labels:['Pedirle que conteste','Pedirle que descanse'],after:['Júlia se lleva el teléfono a casa. La primera noche tu madre le pregunta qué ha cenado.','Júlia duerme ocho horas seguidas. Al despertar encuentra una receta de caldo en el contestador.']},
 {title:'Miquel   /   La fiambrera',question:'Miquel levanta la tapa. Debajo del puré quedan cinco guisantes. En la servilleta, una hora escrita con lápiz rojo.\n\n—Laia me preguntó una vez qué hacía yo cuando se quedaba dormida. Le dije que le calentaba el lado frío de la cama con la mano. Desde entonces me deja un hueco.\n\nTe ofrece la servilleta. El papel está caliente.\n\n—Si subes antes que yo, ¿puedes llevársela?',labels:['Guardarla para Laia','Dejarla con Miquel'],after:['Laia dobla la servilleta y la mete bajo la almohada. Esa noche duerme atravesada, como antes.','Miquel envuelve en la servilleta los cinco guisantes. Por la mañana han echado raíces.']},
 {title:'Ferran   /   La vuelta',question:'Ferran busca el billete de vuelta en el forro de su gorra.\n\n—Mi mujer me arreglaba los bolsillos. Cuando murió, tardé tres meses en darme cuenta de que llevaba los dos cosidos por dentro.\n\nLas cuatro perforaciones tienen el tamaño de las marcas de su mano. En el anverso lees las tres y dieciséis. Al dorso, con la letra de tu madre, «Déjelo dormir hasta la siguiente».\n\n—Ya hemos dado toda la vuelta, Pau. ¿Qué hago?',labels:['Picar el billete','Dejar dormir al pasajero'],after:['Ferran abre la mano. Esta vez caen cinco círculos de papel.','En el último coche hay una luz encendida. Ferran lee junto al niño hasta que amanece.']}
]
