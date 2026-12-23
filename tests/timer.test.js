import test from 'node:test'
import assert from 'node:assert/strict'
import {duration,remaining,ring,shortcutURL,shortcutName,validMinutes} from '../timer.js'
test('Odpočet po návratu podle uloženého cílového času',()=>{
 const end=1000+60_000
 assert.equal(duration(remaining(end,1000)),'1:00')
 assert.equal(duration(remaining(end,54560)),'0:07')
 assert.equal(duration(remaining(end,60999)),'0:01')
 assert.equal(duration(remaining(end,61000)),'0:00')
 assert.equal(remaining(end,90000),0)
})
test('Odkaz pro iPhone předává jen platný počet minut',()=>{
 for(const bad of [0,1.5,241,Infinity,NaN])assert.equal(shortcutURL(bad),'')
 assert.equal(validMinutes(240),true)
 const link=new URL(shortcutURL(12))
 assert.equal(link.protocol,'shortcuts:')
 assert.equal(link.searchParams.get('name'),shortcutName)
 assert.equal(link.searchParams.get('text'),'12')
})
test('Zvukový signál naplánuje čtyři série po třech tónech',()=>{
 const starts=[],stops=[]
 ring({currentTime:3,createOscillator:()=>({frequency:{},connect:x=>x,start:t=>starts.push(t),stop:t=>stops.push(t)}),
 createGain:()=>({connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){}}})})
 assert.equal(starts.length,12)
 assert.ok(starts.every((t,i)=>t>=3&&t<stops[i]&&(!i||stops[i-1]<t)))
})
import {phoneURL,stepMinutes} from '../timer.js'
test('Časy u kroků a přímý odkaz do Hodin',()=>{
 assert.deepEqual(stepMinutes('Peč na 180 °C 20 minut, pak ještě 5 minut.'),[20,5])
 assert.deepEqual(stepMinutes('Vař 3 až 5 minut. Zchlaď 2 minuty.'),[3,2])
 assert.deepEqual(stepMinutes('Po 30 sekundách čekej 15 minut.'),[15])
 assert.equal(phoneURL(8,true),'couvarit://timer/8')
 assert.equal(phoneURL(8,false),shortcutURL(8))
 assert.equal(phoneURL(250,true),'')
})
