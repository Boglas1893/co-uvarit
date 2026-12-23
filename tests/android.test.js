import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {phoneURL} from '../timer.js'
test('Android přijímá čas po klepnutí a předává sekundy do Hodin',()=>{
 const activity=read('android/MainActivity.java','utf8')
 const manifest=read('android/AndroidManifest.xml','utf8')
 const pattern=activity.match(/target.matches\("([^"]+)"\)/)[1]
 assert.match(phoneURL(12,true),new RegExp('^'+pattern+'$'))
 assert.ok(activity.includes('request.hasGesture()'))
 assert.ok(activity.includes('AlarmClock.ACTION_SET_TIMER'))
 assert.ok(activity.includes('AlarmClock.EXTRA_LENGTH, minutes * 60'))
 assert.match(manifest,/com.android.alarm.permission.SET_ALARM/)
 assert.doesNotMatch(manifest,/android.permission.INTERNET/)
})
test('Android obsahuje všechny místní moduly a podklady',()=>{
 const build=read('android/build.sh','utf8')
 const files=read('sw.js','utf8').matchAll(/'\.\/([a-z0-9]+\.[a-z]+)'/g)
 for(const [,name] of files)if(!['mobil.html','mobil.js'].includes(name))assert.ok(build.includes(name),name)
})
