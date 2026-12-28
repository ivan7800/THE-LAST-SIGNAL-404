export function metrics(){
 return {walk:0,scene:0,read:0,order:0,puzzle:0,hints:0,auto:0,backs:0,misses:0}
}
type Metrics=ReturnType<typeof metrics>
export function summary(m:Metrics,elapsed:number,clock:(n:number)=>string){
 const legacy=elapsed-m.walk-m.scene-m.read-m.order-m.puzzle
 return [
  'Exploración   '+clock(m.walk),'Escenas y consultas   '+clock(m.scene),
  'Lectura y decisiones de expediente   '+clock(m.read),
  'Cronologías   '+clock(m.order),'Mecanismos   '+clock(m.puzzle),
  ...(legacy>=1000?['Tiempo previo sin clasificar   '+clock(legacy)]:[]),
  '', 'Pistas de expediente   '+m.hints+'   ·   Retrocesos guiados   '+m.backs,
  'Cronologías fallidas   '+m.misses+'   ·   Orden automático   '+m.auto
 ].join('\n')
}
