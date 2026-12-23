import test from 'node:test'
import assert from 'node:assert/strict'
import {recipes,findFood,match,fits,defaults,qty} from '../core.js'
import {foods} from '../food.js'
import {plate} from '../art.js'
test('Vyhledávání podle názvu i variant',()=>{
 assert.ok(findFood(foods.pasta,'TESTO'))
 assert.ok(findFood(foods.pasta,'spagety'))
})
test('Kombinace filtrů',()=>{
 const filtered=f=>recipes.filter(r=>fits(r,{...defaults,...f}))
 assert.ok(filtered({vegan:true,noSub:true}).every(r=>!r.sub&&!r.allergens.includes('mléko')&&!r.allergens.includes('vejce')))
 assert.ok(filtered({time:20,level:'easy'}).every(r=>r.time<=20&&r.easy))
 assert.ok(!filtered({avoid:['sója','lepek']}).some(r=>r.allergens.some(a=>['lepek','sója'].includes(a))))
 assert.ok(filtered({level:'mid'}).length)
 assert.ok(filtered({level:'mid'}).every(r=>r.level==='mid'))
 assert.ok(filtered({level:'hard',sauce:true}).length>=8)
 assert.ok(filtered({sauce:true}).every(r=>r.sauce))
 assert.ok(recipes.slice(60,75).every(r=>r.sauce&&r.steps.length>=4))
})
test('Výsledky, porce a ilustrace',()=>{
 assert.equal(match(['pot','car'])[0].missing.length,1)
 assert.equal(qty(recipes[0].parts[0],3),'750 g')
 assert.equal(qty(recipes[0].parts[1],1),'0,5 ks')
 recipes.forEach(r=>assert.ok(plate(r).includes('svg')))
})
