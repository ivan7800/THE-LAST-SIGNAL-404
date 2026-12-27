import * as T from 'three'

// Small repeating maps. A fixed seed keeps each stain in place across reloads.
export function surface(kind:'tread'|'seep'|'water'|'shell'|'wood'|'ceramic'|'slate'){
 const c=document.createElement('canvas')
 c.width=c.height=128
 const g=c.getContext('2d')!
 let seed=814
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
 rect(0,0,128,128,{tread:'#545758',seep:'#58534e',water:'#133236',shell:'#a4836b',wood:'#80543c',ceramic:'#84928b',slate:'#4a3836'}[kind])
 if(kind==='wood'){
  for(let i=0;i<320;i++)rect(rand()*128,rand()*128,rand()*50,rand()*2,i%2?'#39181044':'#dca56644')
  for(let y=0;y<128;y+=32){
   rect(0,y,128,2,'#231c1b');rect(0,y+2,128,1,'#ac7553')
   for(const x of [4,121])rect(x,y+6,3,3,'#211b1b')
  }
 }
 if(kind==='ceramic'){
  for(let x=0;x<128;x+=32)for(let y=0;y<128;y+=32){
   rect(x,y,31,31,rand()>.5?'#26555933':'#ddceaa22')
   rect(x,y,32,1,'#303836');rect(x,y,1,32,'#303836')
   rect(x+1,y+1,30,1,'#d7caa8');rect(x+1,y+1,1,30,'#c7c5ad')
  }
 }
 if(kind==='slate'){
  for(let i=0;i<26;i++){
   let x=0,y=rand()*128
   for(let j=0;j<64;j++){
    rect(x,y,3,3,'#24151677');rect(x,y-1,3,1,'#b17f5866')
    x+=2;y+=Math.sin(i)*.45+rand()*2-1
   }
  }
 }
 if(kind==='tread'){
  for(let y=0;y<128;y+=8)for(let x=0;x<128;x+=8){
   for(let j=0;j<5;j++){
    const u=x+1+(((x+y)/8)%2?j:4-j)
    rect(u,y+j+2,2,2,'#262225');rect(u,y+j+1,2,1,'#96897b')
   }
  }
  for(const x of [0,64]){
   rect(x,0,2,128,'#241e1b');rect(x,0,64,2,'#261e20')
   for(const dx of [5,57])for(const y of [5,120]){
    rect(x+dx-2,y-2,5,5,'#352623');rect(x+dx-1,y-1,3,3,'#ae8662')
   }
  }
 }
 if(kind==='seep'){
  for(let y=0;y<128;y+=16){
   rect(0,y,128,1,'#2e2927');rect(0,y+1,128,1,'#776957')
   for(let x=(y/16%2)*16;x<128;x+=32)rect(x,y,1,16,'#342b26')
  }
  for(let i=0;i<64;i++){
   const x=rand()*128,y=rand()*48
   rect(x,y,rand()*7,rand()*84,'#14231e42');rect(x,y,1,rand()*62,'#19131a52')
  }
  for(let i=0;i<270;i++)rect(rand()*128,128-rand()**3*40,rand()*10,rand()*8,'#16251866')
 }
 if(kind==='shell'){
  for(let i=0;i<24;i++){
   let x=rand()*128,y=rand()*128
   for(let j=0;j<40;j++){rect(x,y,2,2,'#5b172553');x+=rand()*4-2;y+=rand()*2}
  }
 }
 if(kind==='water'){
  for(let i=0;i<330;i++)rect(rand()*128,rand()*128,rand()*15,1,i%3?'#07151b8c':'#44827e6a')
 }else{
  for(let i=0;i<300;i++)rect(rand()*128,rand()*128,rand()*4,rand()*4,i%2?'#9b3b1636':'#2510193b')
 }
 for(let i=0;i<4800;i++)rect(rand()*128,rand()*128,1,1,i%2?'#fff1':'#0002')
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter
 tex.minFilter=T.NearestMipmapLinearFilter;tex.wrapS=tex.wrapT=T.RepeatWrapping
 return tex
}
