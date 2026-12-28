import {notice} from './motor'
export const key='tls404.2'
const backup=key+'.previous'
function valid(a:any){
 if(!Array.isArray(a)||a.length<6||!a.slice(0,5).every(Number.isFinite)||!Number.isInteger(a[0])||a[0]<0||a[0]>35)return false
 const r=a[8]
 if(!r)return a.length<9
 if(typeof r.full!=='boolean'||!Number.isFinite(r.elapsed)||!r.entries||typeof r.entries!=='object')return false
 return Object.values(r.entries).every((e:any)=>e&&Array.isArray(e.history)&&e.history.length>0&&e.history.every(s=>typeof s==='string')&&[e.read,e.order].every(list=>Array.isArray(list)&&list.every(n=>Number.isInteger(n)&&n>=0&&n<4)))
}
function decode(s:string|null){
 try{const a=JSON.parse(s||'null');return valid(a)?a:null}catch{return null}
}
export function read(previous=false){
 try{return (!previous&&decode(localStorage.getItem(key)))||decode(localStorage.getItem(backup))}catch{return null}
}
export function write(snapshot:any[],restart=false){
 try{
  const old=localStorage.getItem(key),data=decode(old)
  if(data&&(restart||data[0]!==snapshot[0]))localStorage.setItem(backup,old!)
  localStorage.setItem(key,JSON.stringify(snapshot))
 }catch{notice('No se pudo guardar. Comprueba el espacio y los permisos del navegador.')}
}
export function restore(){
 const previous=read(true)
 if(previous)write(previous,true)
 return previous
}

// Chapter starts and replay progress never rotate the campaign backup.
const replayKey=key+'.replay'
function slot(id?:number){return id===undefined?replayKey:key+'.chapter.'+id}
export function readSide(id?:number){
 try{return decode(localStorage.getItem(slot(id)))}catch{return null}
}
export function writeSide(snapshot:any[],id?:number){
 try{localStorage.setItem(slot(id),JSON.stringify(snapshot))}
 catch{notice('No hay espacio para guardar el capítulo. La partida principal está intacta.')}
}

// Compare the exact slot contents before an automatic save on focus loss.
export function slotVersion(replay:boolean){
 try{return localStorage.getItem(replay?replayKey:key)}catch{return null}
}
