import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import vm from 'node:vm'
test('Instalace na plochu a rozměry ikon',()=>{
 const manifest=JSON.parse(read('manifest.webmanifest'))
 assert.equal(manifest.display,'standalone')
 assert.equal(manifest.start_url,'./')
 for(const icon of [...manifest.icons,{src:'apple.png',sizes:'180x180'}]){
 const buf=read(icon.src)
 assert.equal(buf.readUInt32BE(16)+'x'+buf.readUInt32BE(20),icon.sizes)
 }
})
test('Offline načtení stránek a všech závislostí ze složky GitHub Pages',async()=>{
 const handlers={},store=new Map(),scope='https://example.org/co-uvarit/'
 const cache={
 addAll:files=>files.forEach(req=>{
  assert.equal(req.cache,'reload')
  const url=new URL(req.url)
  assert.ok(url.searchParams.has('build'))
  store.set(url.pathname,read(url.pathname.slice('/co-uvarit/'.length)||'index.html'))
 }),
 match:(req,opts)=>{assert.ok(opts.ignoreSearch);return store.get(new URL(req.url).pathname)}
 }
 const self={registration:{scope},skipWaiting(){},clients:{claim(){}},addEventListener:(k,fn)=>handlers[k]=fn}
 vm.runInNewContext(read('sw.js','utf8'),{self,URL,Request,caches:{open:async()=>cache,keys:async()=>[]},fetch:()=>assert.fail('Pokus o síťové spojení')})
 for(const step of ['install','activate']){
 let p;handlers[step]({waitUntil:value=>p=value});await p
 }
 for(const path of ['','app.js','core.js','food.js','recipes.js','dinners.js','art.js','hero.svg','style.css','manifest.webmanifest','apple.png','icon192.png','icon512.png','timer.js','mobil.png','mobil.html','mobil.js']){
 let p
 handlers.fetch({request:{method:'GET',url:scope+path},respondWith:value=>p=value})
 assert.ok((await p).length>0,path)
 }
})
