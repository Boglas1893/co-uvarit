import {shortcutName,shortcutURL} from './timer.js'

// Přijímáme pouze identifikátor sdílené zkratky. Celou adresu sestavíme sami.
export function shortcutID(address){
 return address.trim().match(/^https:\/\/(?:www\.)?icloud\.com\/shortcuts\/([a-f0-9]{32})\/?(?:[?#].*)?$/i)?.[1]||''
}
export function inviteURL(hash){
 const id=hash.match(/^#minutka=([a-f0-9]{32})$/i)?.[1]
 return id?'https://www.icloud.com/shortcuts/'+id:''
}
export function familyURL(page,address){
 const id=shortcutID(address)
 return id?new URL('./mobil.html#minutka='+id,page).href:''
}

function setup(){
 const $=id=>document.getElementById(id)
 if(/Android/i.test(navigator.userAgent))$('iphone').before($('android'))
 const display=()=>{
  const preparing=location.hash==='#pripravit'
  const link=inviteURL(location.hash)
  $('settings').hidden=!preparing
  $('prepare').hidden=preparing||!!link
  $('manual').hidden=!!link
  $('invite').hidden=!link
  if(link)$('icloud').href=link
  else $('icloud').removeAttribute('href')
  if(preparing)$('settings').scrollIntoView()
 }
 window.addEventListener('hashchange',display)
 display()
 $('trial').href=shortcutURL(1)
 async function copy(button,value){
  try{await navigator.clipboard.writeText(value);button.textContent='Zkopírováno ✓'}
  catch{
   if(button===$('copyLink')){$('result').focus();$('result').select()}
   button.textContent='Podrž text a zvol Kopírovat'
  }
 }
 $('copyName').onclick=e=>copy(e.currentTarget,shortcutName)
 $('copyLink').onclick=e=>copy(e.currentTarget,$('result').value)
 $('result').onclick=()=>$('result').select()
 $('share').hidden=!navigator.share
 $('share').onclick=async()=>{
  try{await navigator.share({title:'Co uvařit v telefonu',url:$('result').value})}
  catch(e){if(e.name!=='AbortError')$('message').textContent='Zkus odkaz zkopírovat.'}
 }
 $('address').oninput=()=>{
  const input=$('address').value
  const result=familyURL(location.href,input)
  $('message').textContent=input&&!result?'Vlož celý odkaz z iCloudu na jednu zkratku.':''
  $('result').value=result
  $('generated').hidden=!result
  $('copyLink').textContent='Kopírovat rodinný odkaz'
 }
}
if(typeof document!=='undefined')setup()
