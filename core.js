import {foods,basics} from './food.js'
import {rows} from './recipes.js'
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim()
export const recipes=rows.map((row,id)=>{
 const [name,time,style,items,steps,swap]=row.split('|')
 const parts=items.split(' ').map(item=>{
  const [key,n]=item.split(':')
  if(!foods[key])throw Error(name+' '+key)
  return {...foods[key],amount:Number(n)}
 })
 return {name,id,style,time:parseInt(time),easy:!time.includes('*'),parts,steps:steps.split(' / '),swap,
  vegan:parts.every(f=>f.group!==2&&!['sal','ham'].includes(f.id)),sub:parts.some(f=>f.group===3),
  allergens:[...new Set(parts.flatMap(f=>f.allergens))]}
})
export function match(chosen,base=true){
 const have=new Set([...chosen,...(base?basics:[])])
 return recipes.map(r=>({...r,missing:r.parts.filter(f=>!have.has(f.id))})).sort((a,b)=>a.missing.length-b.missing.length)
}
export const defaults={time:0,level:'',vegan:false,noSub:false,avoid:[]}
export function fits(r,f){
 return (!f.time||r.time<=f.time)&&(!f.level||r.easy===(f.level==='easy'))&&(!f.vegan||r.vegan)&&(!f.noSub||!r.sub)&&!r.allergens.some(a=>f.avoid.includes(a))
}
export const qty=(f,n)=>Number((f.amount*n/2).toFixed(2)).toLocaleString('cs-CZ')+' '+f.unit
export const findFood=(f,q)=>norm(f.name+' '+f.aliases).includes(norm(q))
