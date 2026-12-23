import {foods} from './food.js'
import {match} from './core.js'
const chosen=new Set()
const main=document.querySelector('main')
function show(){
 main.innerHTML=Object.values(foods).map(f=>`<button data-id="${f.id}">${chosen.has(f.id)?'✓ ':''}${f.name}</button>`).join('')+match(chosen).map(r=>`<p>${r.name} · Chybí ${r.missing.length}</p>`).join('')
}
main.onclick=e=>{let id=e.target.dataset.id;if(id){if(chosen.has(id))chosen.delete(id);else chosen.add(id);show()}}
show()
