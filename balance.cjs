const assert=require('node:assert/strict')
function read(file){
 const m={}
 new Function('module',require('esbuild').buildSync({entryPoints:[file],platform:'node',bundle:true,write:false}).outputFiles[0].text)(m)
 return m.exports
}
const {boards,guide,recovery}=read('mesas.ts')
const {cases}=read('casos.ts')
const {chapters,act}=read('capitulos.ts')
const {metrics,summary}=read('balance.ts')
assert.equal(boards.length,11)
assert.equal(cases.length,boards.length)
const count=Array(9).fill(0)
for(let i=0;i<36;i++)count[act(i)]++
assert(count.every(n=>n>0))
assert.deepEqual(chapters.map(c=>act(c.stage)),count.map((_,i)=>i))
let total=0
for(const [i,b] of boards.entries()){
 const path=guide(b,b.start)
 assert(path?.length)
 let state=b.start
 for(const label of path){
  const next=b.moves(state).filter(([l])=>l===label)
  assert.equal(next.length,1)
  state=next[0][1]
 }
 assert(b.win(state))
 total+=path.length
 console.log(act(cases[i].at)+1,b.name,path.length)
}
const route=['0','03','035','0356']
const b=boards[0]
assert.equal(guide(b,route.at(-1)),null)
const plan=recovery(b,route)
assert(plan.keep>0&&plan.keep<route.length)
assert.equal(route.length,4)
assert.deepEqual(guide(b,route[plan.keep-1]),plan.path)
const m=metrics()
m.read=1500
assert.match(summary(m,61500,String),/clasificar   60000/)
const words=cases.flatMap(c=>c.records.map(r=>r[1])).join(' ').match(/[\p{L}\p{N}]+/gu).length
console.log('Objetivos por capítulo',count.join(' · '))
console.log('Palabras de los 44 fragmentos',words,'· Movimientos mínimos de los 11 mecanismos',total)
console.log('Retroceso desde 0356 hasta',route[plan.keep-1])
