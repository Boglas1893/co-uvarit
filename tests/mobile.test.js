import test from 'node:test'
import assert from 'node:assert/strict'
import {familyURL,inviteURL} from '../mobil.js'
const page='https://boglas1893.github.io/co-uvarit/mobil.html#pripravit'
const id='1234567890abcdef1234567890abcdef'
const apple='https://www.icloud.com/shortcuts/'+id
test('Rodinný odkaz obsahuje jen identifikátor za # a vede do Zkratek na iCloudu',()=>{
 const url=new URL(familyURL(page,apple+'?neco=1'))
 assert.equal(url.href,page.replace('pripravit','minutka='+id))
 assert.equal(inviteURL(url.hash),apple)
})
test('Cizí adresy a neúplné kódy nelze přidat do pozvánky',()=>{
 for(const bad of ['https://example.com/shortcuts/'+id,apple.slice(0,-1),apple+'/extra','javascript:alert(1)','']){
  assert.equal(familyURL(page,bad),'')
 }
 assert.equal(inviteURL('#minutka=https://example.com/'),'')
})
