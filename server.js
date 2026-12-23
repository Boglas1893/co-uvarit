import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'}
http.createServer(async(req,res)=>{
  let path=new URL(req.url,'http://localhost').pathname.replace(/^\/co-uvarit\//,'/').slice(1)||'index.html'
  try{
    if(!/^[a-z0-9][a-z0-9.-]*$/.test(path)||!types[extname(path)])throw Error()
    let data=await readFile(path)
    res.writeHead(200,{'Content-Type':types[extname(path)]+ '; charset=utf-8','Cache-Control':'no-cache'})
    res.end(data)
  }catch{res.writeHead(404).end()}
}).listen(Number(process.argv[2])||4786,'127.0.0.1')
