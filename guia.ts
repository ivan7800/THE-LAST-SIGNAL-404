export const steps=[
 ['Control','Lee el monitor verde','Busca la pantalla verde de la izquierda, junto a la puerta de Clínica. Acércate y pulsa Usar.'],
 ['Clínica','Habla con Júlia','Cruza la puerta 02. La enfermera de la mascarilla está junto a las camas, a la izquierda.'],
 ['Clínica','Activa el panel A B C','Al fondo de Clínica, junto a la entrada de Radio, busca el cuadro rojo. Sigue el orden que te ha dado Júlia.'],
 ['Radio','Recoge la cinta REC 05','Cruza la puerta 03. Mira a la izquierda, donde giran las bobinas del magnetófono.'],
 ['Radio','Reproduce la cinta','Lleva la cinta al monitor ON AIR, al fondo de Radio.'],
 ['Clínica','Examina la cama','Vuelve por la puerta de Radio hacia Clínica. Localiza al paciente junto al monitor cardíaco.'],
 ['Control','Baja en el ascensor','Regresa a Control, atraviesa la sala y busca el cartel B2 en el extremo opuesto del pasillo.'],
 ['Bombas','Habla con Miquel','Busca el casco amarillo junto a las bombas de la derecha. Habla con él sobre su alianza.'],
 ['Archivo','Lee las actas','Cruza la puerta de Archivo. Busca los papeles de la mesa de la izquierda.'],
 ['Archivo','Rebobina la cinta','Usa el monitor de la derecha al fondo de Archivo. Calcula la diferencia entre la bajada de Miquel y el derrumbe.'],
 ['Pozo','Activa el geófono','Cruza la pasarela hasta el panel del fondo. La decisión que tomes aquí afecta al desenlace.'],
 ['Bombas','Vuelve junto a las bombas','Vuelve por Archivo hasta la sala de Bombas. Examina el lugar donde conociste a Miquel.'],
 ['Control','Contesta la llamada','Regresa al primer monitor verde. Escucha la pregunta antes de decidir.'],
 ['Dormitorio','Examina la fotografía','En el recuerdo de abril, busca la litera marcada PAU. Gira la fotografía y guárdala.'],
 ['Comedor','Recoge el recibo','Pasa al comedor y examina la mesa de la derecha. Guarda el recibo para el laboratorio.'],
 ['Laboratorio','Abre la caja de negativos','Ve a la mesa marcada REVELAR. En Bolsa tienes el recibo con las cifras que necesitas.'],
 ['Galería','Busca a Miquel','Sigue las vías hasta el operario con casco. Acepta la llave que te ofrece.'],
 ['Cavidad','Gira la llave','Avanza hacia los círculos rojos. Usa el registrador marcado 06:24.'],
 ['Laboratorio','Regresa al comedor','Da media vuelta y desanda las vías. Examina el muro que ocupa la antigua puerta del comedor.']
]
type Point=[number,number]
type Check=(x:number,z:number)=>boolean
// Search the same collision model used by the player. Keep routes clear of
// the opposite side of doorways, even when a target is close to a partition.
export function route(x:number,z:number,target:number[],valid:Check,stage:number):Point[]{
 const [tx,tz]=target,step=.20
 const walls=stage>=29?[]:stage>=25?[-3,-9,-15]:stage>=22?[]:stage>=19?[-11]:stage>=13?[-2,-10,-18,-26]:[-2,-10]
 const reached=(a,b)=>Math.hypot(a-tx,b-tz)<1.86&&!walls.some(v=>(v-b)*(v-tz)<0)
 const q:Point[]=[[x,z]],parents=[-1],seen=new Set<number>([0])
 const clear=([a,b]:Point,[c,d]:Point)=>{
  const n=Math.ceil(Math.hypot(c-a,d-b)/.07)
  for(let j=1;j<=n;j++)if(!valid(a+(c-a)*j/n,b+(d-b)*j/n))return false
  return true
 }
 // Prefer the actual object when the player can walk directly into range.
 const length=Math.hypot(tx-x,tz-z)
 if(length>1.8){
  const k=1-1.8/length
  const stop:Point=[x+(tx-x)*k,z+(tz-z)*k]
  if(reached(...stop)&&clear([x,z],stop))return [stop]
 }
 const dirs=[[0,-1],[0,1],[1,0],[-1,0]]
 for(let i=0;i<q.length&&i<11000;i++){
  const [a,b]=q[i]
  if(reached(a,b)){
   const raw:Point[]=[]
   for(let j=i;j>=0;j=parents[j])raw.push(q[j])
   const points:Point[]=[]
   let start=raw.pop()!
   while(raw.length){
    let j=0
    while(j<raw.length-1&&!clear(start,raw[j]))j++
    start=raw[j];points.push(start);raw.length=j
   }
   return points
  }
  for(const [u,v] of dirs){
   const c=a+u*step,d=b+v*step,id=Math.round((c-x)/step)*1024+Math.round((d-z)/step)
   if(seen.has(id))continue
   seen.add(id)
   if(valid(c,d)&&valid((a+c)/2,(b+d)/2)){parents.push(i);q.push([c,d])}
  }
 }
 return []
}
steps.push(
 ['Apeadero','Valida el billete','Busca la máquina roja a la izquierda, bajo el letrero del andén 2.'],
 ['Andén 2','Habla con el revisor','Sigue la línea amarilla hasta el hombre de la gorra azul. Quédate en el andén.'],
 ['Salida','Abre el paso','Cruza el arco SORTIDA y usa el torno bajo el cartel de Control.'])
steps.push(
 ['Drenaje','Abre la válvula roja','Avanza por la pasarela y usa la rueda roja de la izquierda.'],
 ['Galería B3','Alcanza el cierre verde','Avanza sin parar. Al llegar al cartel verde, pulsa Usar para cerrar la reja. Puedes cruzar sin persecución si te atrapan.'],
 ['Montacargas','Sube a planta 0','Avanza hasta el pulsador SUBIR del fondo.'])
steps.push(
 ['Central 0','Lee la placa de Teresa','El montacargas se ha parado en una planta clausurada. Busca la placa de madera a la izquierda.'],
 ['Telefonistas','Habla con Teresa','Cruza la puerta de Telefonistas. Teresa lleva auriculares y está junto a la mesa de la derecha.'],
 ['Enlaces','Conecta la línea 0','Usa la mesa de cables de la izquierda. La Bolsa conserva el orden. Puedes pedir una pista o conectar automáticamente.'],
 ['Ascensor','Sube al patio','Cruza la última puerta y usa el botón verde a la derecha del ascensor.'])
steps.push(
 ['Patio','Lee el plano de la izquierda','Sigue la flecha hasta la placa COTA 404. Elige la primera caseta.'],
 ['Pluviómetros','Examina la primera caseta','Rodea el depósito hasta el panel bajo la marquesina que marca la flecha.'],
 ['Pluviómetros','Cruza a la otra caseta','Ve al panel de la otra marquesina. La Bolsa conserva las anotaciones.'],
 ['Patio','Pregunta a Júlia','Busca a Júlia en la esquina sureste, junto a las tuberías.'],
 ['Antena','Ajusta el repetidor','Busca el panel rojo cerca de la antena. Consulta la Bolsa o usa Pista.'],
 ['Depósito','Examina el desagüe','Ponte al norte del depósito. Busca el volante rojo entre las barandillas.'],
 ['Patio','Vuelve a Control','Rodea el agua y usa el botón verde en la puerta de Control.'])
