import test from 'node:test'
import assert from 'node:assert/strict'
import {recipes, defaults, match, fits} from '../core.js'
import {dinners} from '../dinners.js'

const selection = (filter={}, chosen=[]) => match(chosen).filter(r=>fits(r,{...defaults,dinner:true,...filter}))

test('Večeře zachovávají čísla oblíbených a mají dost rychlých i rostlinných jídel',()=>{
 const items=selection()
 assert.equal(recipes[74].name,'Zapečené pórkové palačinky se sýrovou omáčkou')
 assert.equal(items.length,30)
 assert.equal(items.length,dinners.length)
 assert.ok(items.every(r=>r.id>=75&&r.steps.length>=3&&r.time<=40))
 assert.ok(items.filter(r=>r.time<=30).length>=24)
 assert.ok(items.filter(r=>r.sub).length>=10)
 for(const row of dinners)assert.equal(row.split('|').length,6)
})

test('Večeře lze kombinovat s časem, alergeny, omáčkou a stravou',()=>{
 const quick=selection({time:20,vegan:true,noSub:true,avoid:['sezam','sója']})
 assert.ok(quick.length>0)
 assert.ok(quick.every(r=>r.time<=20&&r.vegan&&!r.sub&&!r.allergens.some(a=>['sezam','sója'].includes(a))))
 const sauces=selection({sauce:true})
 assert.ok(sauces.length>0&&sauces.every(r=>r.sauce))
 assert.ok(selection({avoid:['lepek']}).every(r=>!r.allergens.includes('lepek')))
})

test('Každou večeři lze najít se všemi surovinami i při jedné či dvou chybějících',()=>{
 for(const r of selection()){
  const keys=r.parts.map(f=>f.id).filter(k=>!['water','oil','salt','pepper'].includes(k))
  for(const n of [0,1,2]){
   const result=selection({},keys.slice(n)).find(item=>item.id===r.id)
   assert.equal(result.missing.length,n,r.name)
  }
 }
})
