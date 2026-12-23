import test from 'node:test'
import assert from 'node:assert/strict'
import {recipes,norm,match} from '../core.js'
import {foods} from '../food.js'
test('Úplnost a jedinečnost receptů',()=>{
 assert.equal(recipes.length,105)
 assert.ok(recipes.filter(r=>r.sub).length>=recipes.length/3)
 for(const f of Object.values(foods))assert.ok(recipes.some(r=>r.parts.some(p=>p.id===f.id)),f.name)
 const titles=new Set(), sets=new Set()
 for(const r of recipes){
  assert.ok(r.name&&r.time>0&&r.style&&r.parts.length>=2&&r.steps.length>=2&&r.steps.every(s=>s.length>8)&&r.swap,r.name)
  const ids=r.parts.map(f=>f.id)
  assert.equal(new Set(ids).size,ids.length,r.name)
  for(const f of r.parts)assert.ok(f.name&&f.amount>0&&f.unit,r.name)
  titles.add(norm(r.name));sets.add(ids.sort().join())
 }
 assert.equal(titles.size,recipes.length);assert.equal(sets.size,recipes.length)
 assert.ok(recipes.filter(r=>r.time<=40).length>recipes.length/2)
})
test('Vegetariánské suroviny',()=>{
 for(const item of [...Object.values(foods).map(f=>f.name),...recipes.flatMap(r=>[...r.steps,r.swap])]){
 const s=norm(item).replace(/sojove maso|rostlinne „kureci“|rostlinne klobas\w*|vegetariansky salam|vegetarianska sunka/g,'')
 assert.doesNotMatch(s,/\b(maso|masov\w*|ryb\w*|kure\w*|hovez\w*|vepr\w*|zelatin\w*|slanina|spek|losos\w*|tunak\w*|sardel\w*|parmazan\w*|sadlo|krevety|an[cč]ovic\w*)\b/)
 }
})
test('Hledání a základní potraviny',()=>{
 assert.equal(norm(' ČESNEK '),'cesnek')
 assert.equal(match(['pasta','tom','gar'])[0].missing.length,0)
 assert.equal(match(['pasta','tom','gar'],false).find(r=>r.id===1).missing.length,3)
})
