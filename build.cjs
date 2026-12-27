const fs=require('node:fs'),crypto=require('node:crypto')
require('esbuild').buildSync({entryPoints:['game.ts'],bundle:true,minify:true,outfile:'game.js'})
const assets=['index.html','game.js','manifest.webmanifest','turno.mp3','eco.mp3','llamada.mp3','ascensor.mp3','derrumbe.mp3','magnetofono.mp3','comprobar.html','icon-192.png','icon-512.png']
const hash=crypto.createHash('sha256')
const template=fs.readFileSync('worker.template','utf8')
hash.update(template)
for(const name of assets)hash.update(name).update(fs.readFileSync(name))
fs.writeFileSync('sw.js',template.replace('__HASH__',hash.digest('hex').slice(0,16)).replace('__FILES__',JSON.stringify(assets)))
