import * as T from 'three'
export const profiles=['Rendimiento','Clásico','Detalle']
export const sensitivities=[0.7,1,1.4,1.8]
export const deadzones=[0.1,0.16,0.24,0.32]
export const config={profile:1,sensitivity:1,dead:1,inverted:0,still:0}
try{
 const data=JSON.parse(localStorage.getItem('tls404.video')||'{}')
 for(const k of Object.keys(config)){
  const value=data[k],length=k==='profile'?3:(k==='inverted'||k==='still')?2:4
  if(Number.isInteger(value)&&value>=0&&value<length)config[k]=value
 }
}catch{}
export function notice(msg:string){
 const status=document.getElementById('notice')!
 status.textContent=msg
 setTimeout(()=>{if(status.textContent===msg)status.textContent=''},5500)
}
export function change(k:keyof typeof config,count:number){
 config[k]=(config[k]+1)%count
 try{localStorage.setItem('tls404.video',JSON.stringify(config))}catch{notice('No se han podido guardar las preferencias.')}
 window.dispatchEvent(new Event('resize'))
}
export const vertical=()=>config.inverted?-1:1
export const sensitivity=()=>sensitivities[config.sensitivity]
export function axis(pad:Gamepad|undefined,i:number){
 const n=pad?.axes[i]||0
 return Math.abs(n)>deadzones[config.dead]?n:0
}
function fail(reason:string){
 document.exitPointerLock?.()
 document.body.innerHTML='<main><small>VALLFOSCA / DIAGNÓSTICO</small><h2>'+reason+'</h2><p>El juego necesita WebGL 2. Comprueba la aceleración gráfica del navegador y reinícialo. Si persiste, prueba otro navegador compatible. Las partidas locales se conservan en este navegador.</p><div><button>Reintentar</button><a style="color:#ffbfa2" href="./comprobar.html">Diagnóstico</a></div></main>'
 document.querySelector('button')!.onclick=()=>location.reload()
}
export function graphics(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.04,36)
 let r:T.WebGLRenderer
 try{r=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})}
 catch(e){fail('WebGL 2 no está disponible');throw e}
 document.body.prepend(r.domElement)
 r.domElement.addEventListener('webglcontextlost',()=>fail('Se perdió la conexión con la GPU'))
 function resize(){
  const height=[240,320,480][config.profile]
  cam.aspect=innerWidth/Math.max(1,innerHeight)
  cam.updateProjectionMatrix()
  r.setSize(Math.max(1,Math.round(height*cam.aspect)),height,false)
  r.shadowMap.enabled=config.profile!==0
 }
 addEventListener('resize',resize);resize()
 return {scene,cam,r}
}
export async function fullScreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()
  else notice('Pantalla completa no disponible. Prueba Añadir a pantalla de inicio.')
 }catch{notice('El navegador no ha permitido cambiar a pantalla completa.')}
}

// Some embedded browsers expose the API but deny polling.
let retryAt=0
export function controller(ms:number,preferred?:number){
 if(ms<retryAt)return
 try{
  const pads=navigator.getGamepads?.()
  if(!pads)return
  let first:Gamepad|undefined
  for(const pad of pads){
   if(!pad?.connected)continue
   if(pad.index===preferred)return pad
   first??=pad
  }
  return first
 }catch{
  retryAt=ms+5000
  return
 }
}
