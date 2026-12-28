// Each station is a deterministic state machine. Hints search from the
// current position, including after a mistake or a reload.
type Board={name:string,rule:string,start:string,win:(s:string)=>boolean,view:(s:string)=>string,moves:(s:string)=>[string,string][]}
const pairs=(s:string)=>Array.from(s,Number)
function swap(s:string,i:number,j:number){
 const a=s.split('');[a[i],a[j]]=[a[j],a[i]];return a.join('')
}
const names=['Pau','Júlia','Miquel','Esteve']
const travel=[1,2,5,8]
const nodes=['Control','Enfermería','Taller','Radio','Comedor','Bombas','Línea 3']
const edges=[[0,1],[0,2],[0,3],[1,3],[2,4],[3,4],[3,5],[5,6]]
const lamps='ABCDEFGHI'
export const boards:Board[]=[
{name:'La centralita',rule:'Lleva la llamada de Control a Línea 3 usando una sola vez cada cable. Los números indican los cables libres en cada sala. Si te quedas sin salida, deshaz el último empalme.',start:'0',win:s=>s.length===edges.length+1&&s.endsWith('6'),
 view:s=>{const es=free(s);return 'Ruta   '+pairs(s).map(i=>nodes[i]).join(' › ')+'\n\n'+nodes.map((n,i)=>n+' '+es.filter(e=>e.includes(i)).length).join('   ·   ')},
 moves:s=>{const u=Number(s.slice(-1));return free(s).filter(e=>e.includes(u)).map(([a,b])=>[nodes[a+b-u],s+(a+b-u)])}},
{name:'El reloj de guardia',rule:'El reloj se paró. Mide exactamente siete minutos con dos relojes de arena de cuatro y nueve minutos. Puedes darles la vuelta o dejar correr el tiempo hasta que uno se vacíe. Pulsa «Marcar inicio» para empezar a medir cuando quieras.',start:'0,0,-1',
 win:s=>s.split(',')[2]==='7',
 view:s=>{let [a,b,n]=s.split(',').map(Number);return 'Arena arriba   '+a+' / 4 min     '+b+' / 9 min\nCronómetro   '+(n<0?'sin iniciar':n+' min')},
 moves:s=>{let [a,b,n]=s.split(',').map(Number),t=Math.min(a||99,b||99);let m:[string,string][]=[['Voltear 4',[4-a,b,n].join()],['Voltear 9',[a,9-b,n].join()],['Marcar inicio',[a,b,0].join()]]
 if(t<99&&n+t<=7||t<99&&n===-1)m.push(['Dejar correr',[a? a-t:0,b?b-t:0,n<0?-1:n+t].join()]);return m}},
{name:'La cinta cortada',rule:'Coloca las seis secciones de cinta en orden del 1 al 6. El empalmador invierte el tramo que va desde el inicio hasta la marca que pulses, incluida esa marca.',start:'425163',win:s=>s==='123456',view:s=>'Inicio    '+s.split('').join('  │  ')+'    Fin',moves:s=>[2,3,4,5,6].map(i=>['Invertir '+i,s.slice(0,i).split('').reverse().join('')+s.slice(i)])},
{name:'El último puente',rule:'Cruza a los cuatro trabajadores en 15 minutos. La pasarela admite una o dos personas con una única lámpara. El más lento marca el tiempo. Alguien debe regresar con la lámpara hasta que todos estén a salvo.',start:'00000,0',win:s=>s.startsWith('11111'),
 view:s=>{const [w,n]=s.split(',');return ['Mina','Salida'].map((a,i)=>a+(Number(w[4])===i?' ◉   ':'   ')+names.map((v,j)=>Number(w[j])===i?v+' ('+travel[j]+')':'').filter(Boolean).join(' · ')).join('\n')+'\nTiempo   '+n+' / 15 min'},
 moves:s=>{const [w,n]=s.split(',');let m:[string,string][]=[];for(let i=0;i<4;i++)for(let j=i;j<4;j++)if(w[i]===w[4]&&w[j]===w[4]&&+n+travel[j]<=15){
 let a=pairs(w);for(let k of new Set([i,j,4]))a[k]=1-a[k];m.push([i===j?names[i]:names[i]+' + '+names[j],a.join('')+','+(+n+travel[j])])}return m}},
{name:'La receta de Mercè',rule:'Reparte ocho litros de caldo en dos porciones de cuatro. Tienes recipientes de ocho, cinco y tres litros. Cada trasvase acaba cuando se llena el destino o se vacía el origen.',start:'800',win:s=>s==='440',view:s=>['Olla','Jarra','Cazo'].map((v,i)=>v+'   '+s[i]+' / '+[8,5,3][i]+' L').join('\n'),
 moves:s=>{const cap=[8,5,3],title=['Olla','Jarra','Cazo'];let m:[string,string][]=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const a=pairs(s),q=Math.min(a[i],cap[j]-a[j]);if(i!==j&&q){a[i]-=q;a[j]+=q;m.push([title[i]+' → '+title[j],a.join('')])}}return m}},
{name:'Los raíles',rule:'Intercambia los tres vagones rojos y los tres blancos. R solo avanza hacia la derecha y B hacia la izquierda. Cada vagón puede avanzar una plaza o saltar sobre un solo vagón hasta el hueco.',start:'RRR_BBB',win:s=>s==='BBB_RRR',view:s=>'Vía    '+s.split('').join('   ')+'\nPlaza  1   2   3   4   5   6   7',
 moves:s=>{let m:[string,string][]=[];let h=s.indexOf('_');for(let i=0;i<7;i++)if(Math.abs(i-h)<=2&&s[i]===(i<h?'R':'B'))m.push(['Plaza '+(i+1),swap(s,h,i)]);return m}},
{name:'Los fusibles del pozo',rule:'Apaga las nueve luces. Cada pulsación cambia la luz elegida y las contiguas en horizontal y vertical. Las diagonales quedan igual.',start:'101011101',win:s=>s==='000000000',
 view:s=>[0,3,6].map(i=>[i,i+1,i+2].map(j=>lamps[j]+(s[j]==='1'?' ●':' ○')).join('     ')).join('\n'),
 moves:s=>Array.from(lamps,(l,i)=>[l,pairs(s).map((v,j)=>Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))<=1?1-v:v).join('')])},
{name:'La última bobina',rule:'Pasa los cuatro discos de la columna A a C. Solo puedes mover el disco superior de cada columna y nunca poner uno grande sobre otro más pequeño. El 1 es el menor. La izquierda de cada fila es la parte superior.',start:'0000',win:s=>s==='2222',
 view:s=>[0,1,2].map(i=>'ABC'[i]+'   '+(pairs(s).map((v,j)=>v===i?j+1:0).filter(Boolean).join('  ·  ')||'—')).join('\n'),
 moves:s=>{let m:[string,string][]=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const a=pairs(s),u=a.indexOf(i),v=a.indexOf(j);if(u>=0&&(v<0||u<v)){a[u]=j;m.push(['ABC'[i]+' → '+'ABC'[j],a.join('')])}}return m}}
]
function free(s:string){return edges.filter(([a,b])=>!s.includes(''+a+b)&&!s.includes(''+b+a))}
export function guide(b:Board,start:string){
 let seen=new Set([start]),q=[{s:start,steps:[] as string[]}]
 for(let i=0;i<q.length;i++){
  const {s,steps}=q[i];if(b.win(s))return steps
  for(const [label,next] of b.moves(s))if(!seen.has(next)){seen.add(next);q.push({s:next,steps:[...steps,label]})}
 }
 return null
}

boards.push(
 {name:'La ampliadora',rule:'Deja los tres tiempos en 4, 2 y 3. Cada pulsación suma un segundo a los canales indicados. Después del 5 vuelve el 0.',start:'000',win:s=>s==='423',
 view:s=>'Rojo   '+s[0]+'     Verde   '+s[1]+'     Azul   '+s[2],
 moves:s=>['Rojo y verde','Verde y azul','Solo azul'].map((l,i)=>[l,pairs(s).map((v,j)=>j===i||j===i+1?(v+1)%6:v).join('')])},
 {name:'La consigna',rule:'Forma 418. Girar una rueda suma 1 y resta 1 a la de su derecha. La última solo gira ella misma. Las cifras van de 0 a 9.',start:'396',win:s=>s==='418',
 view:s=>'Cierre   '+s.split('').join('  ·  '),
 moves:s=>['Izquierda','Centro','Derecha'].map((l,i)=>[l,pairs(s).map((v,j)=>(v+10+Number(i===j)-Number(j===i+1))%10).join('')])},
 {name:'Vía muerta',rule:'Lleva la locomotora al extremo derecho con los coches en orden 1, 2, 3, 4. Puedes intercambiar la locomotora con un vecino o pasar el primer vehículo al final por la vía auxiliar o permutar los dos primeros.',start:'314L2',win:s=>s==='1234L',
 view:s=>'Andén    '+s.split('').join(' — ')+'    Salida\nL = locomotora',
 moves:s=>{const i=s.indexOf('L'),m:[string,string][]=[['Permutar',swap(s,0,1)],['Vía auxiliar',s.slice(1)+s[0]]]
 if(i)m.push(['Retroceder',swap(s,i,i-1)])
 if(i<4)m.push(['Avanzar',swap(s,i,i+1)])
 return m}})

// A hint may look back, but only the player can discard moves.
export function recovery(b:Board,history:string[]){
 const checked=new Set<string>()
 for(let i=history.length-1;i>=0;i--){
  const state=history[i]
  if(checked.has(state))continue
  checked.add(state)
  const path=guide(b,state)
  if(path)return {keep:i+1,path}
 }
 return null
}
