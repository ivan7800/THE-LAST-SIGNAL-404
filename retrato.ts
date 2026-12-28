import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Only fuse rigid pieces sharing one bone. Eyelids, brows and lips move independently.
export function bindCostume(bones:T.Bone[],moving:Set<T.Object3D>){
 for(const bone of bones){
  const pieces=bone.children.filter((m:any)=>m.isMesh&&m.material.isMeshLambertMaterial&&!m.material.map&&!moving.has(m)) as T.Mesh<T.BufferGeometry,T.MeshLambertMaterial>[]
  if(pieces.length<2)continue
  const parts=pieces.map(m=>{
   m.updateMatrix()
   const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
   g.applyMatrix4(m.matrix)
   if(m.material.flatShading)g.computeVertexNormals()
   const n=g.attributes.position.count,colors=new Float32Array(n*3)
   for(let i=0;i<n;i++)m.material.color.toArray(colors,3*i)
   g.setAttribute('color',new T.BufferAttribute(colors,3))
   g.deleteAttribute('uv')
   return g
  })
  const geometry=mergeGeometries(parts)
  if(geometry){
   bone.remove(...pieces)
   bone.add(new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true})))
  }
  parts.forEach(p=>p.dispose())
 }
}

export function acting(seconds:number,role:string){
 const smooth=(x:number)=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)}
 const beat=(start:number,end:number)=>smooth((seconds-start)/.65)*smooth((end-seconds)/.85)
 const accent=beat(.22,2.85),after=beat(3.2,5.6)
 const nod=beat(1,2.15)-.34*beat(2,2.8)
 switch(role){
  case 'operator':return [accent*1.04+after*.32,1.76,.03,-.21*accent,.12*nod]
  case 'miner':return [accent*.68+after*.44,.65,-.33,.26*after,.28*nod]
  case 'rail':return [accent*.5+after*.71,1.12,.32,-.34*after,.16*nod]
  case 'shore':return [after*.57,.58,-.16,.54*accent,.19*accent]
  default:return [accent*.74+after*.23,1.29,.35,.15*after,.11*nod]
 }
}
