export const chapters=[
 {stage:0,x:0,z:4.8,title:'El turno de noche',location:'Control'},
 {stage:7,x:20,z:4.8,title:'El parte de bajas',location:'Bombas'},
 {stage:13,x:40,z:4.8,title:'Nueve minutos',location:'Dormitorio'},
 {stage:9,x:20,z:-4.38,title:'La prueba',location:'Archivo'},
 {stage:19,x:70,z:6,title:'El tren de las seis',location:'Andén 2'},
 {stage:22,x:110,z:5,title:'Bajo la pasarela',location:'Drenaje'},
 {stage:25,x:160,z:5,title:'La última operadora',location:'Planta 0'},
 {stage:29,x:210,z:7,title:'El patio de la lluvia',location:'Depósito'},
 {stage:12,x:0,z:4.8,title:'La llamada',location:'Control'}
]
export const opening=[
 {shot:'prologueMine',title:'9 de abril de 1998',body:'En la galería hay un teléfono para pedir auxilio. Cuando cedió el techo, alguien lo descolgó.\n\nEn la grabación se oye a un hombre pedirle a otro que deje de contar.'},
 {shot:'prologueWard',title:'Seis meses después',body:'Júlia te cose el nombre en el interior del pijama. Le preguntas por qué hace falta, si eres el único paciente.\n\n—Porque ayer te lo quitaste y seguías dentro.'},
 {shot:'prologueCall',title:'Vallfosca   /   03:16',body:'El teléfono rojo lleva seis meses sin cable. En un minuto va a sonar.\n\nEsta vez has dejado una nota junto al auricular. «Pau, cuando te pregunten cuántos bajasteis, mira primero quién está a tu lado».'}
]

// Stage IDs follow save-file history, not story order.
const acts=[[0,1,2,3,4,5,6],[7,8],[13,14,15,16,17,18],[9,10,11],[19,20,21],[22,23,24],[25,26,27,28],[29,30,31,32,33,34,35],[12]]
const byStage=new Map(acts.flatMap((ids,i)=>ids.map(id=>[id,i] as const)))
export function act(stage:number){return byStage.get(stage)!}
