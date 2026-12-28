const assert=require('node:assert/strict')
const {buildSync}=require('esbuild')
const library={}
const code=buildSync({entryPoints:['retrato.ts'],bundle:true,platform:'node',packages:'external',write:false}).outputFiles[0].text
new Function('module','require',code)(library,require)
const {acting,bindCostume}=library.exports
const T=require('three')
const poses=new Set()
for(const role of ['operator','miner','rail','shore','ward']){
 const pose=acting(1.3,role)
 poses.add(JSON.stringify(pose))
 assert.equal(acting(7,role)[0],0)
 for(let i=0;i<600;i++){
  const a=acting(i/100,role),b=acting((i+1)/100,role)
  assert(a.every((v,k)=>Number.isFinite(v)&&Math.abs(v-b[k])<.05))
 }
}
assert.equal(poses.size,5)
const bone=new T.Bone()
const parts=[0,1,2].map(x=>{
 const m=new T.Mesh(new T.BoxGeometry(),new T.MeshLambertMaterial())
 m.position.x=x
 bone.add(m)
 return m
})
bindCostume([bone],new Set([parts[0]]))
assert.equal(bone.children.length,2)
assert.equal(parts[0].parent,bone)
const g=bone.children[1].geometry
g.computeBoundingBox()
assert.equal(g.boundingBox.max.x,2.5)
assert.equal(g.attributes.color.count,72)
console.log('Cinco gestos, continuidad, reposo y piezas móviles OK')
