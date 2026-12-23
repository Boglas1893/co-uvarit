import {foods,groups,basics} from './food.js'
import {match,recipes,norm,levels,defaults,qty,findFood,fits} from './core.js'
import {plate,icon} from './art.js'
import {duration,remaining,ring,shortcutName,phoneURL,validMinutes,stepMinutes} from './timer.js'
const native=location.origin==='https://appassets.androidplatform.net'
const iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const apk='https://github.com/Boglas1893/co-uvarit/releases/latest/download/Co-uvarit.apk'
const $=id=>document.getElementById(id)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const state={chosen:[],custom:[],fav:[],list:[],base:true,theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
try{Object.assign(state,JSON.parse(localStorage.getItem('kitchen1')))}catch{}
const s=state
let page='home',group=-1,filter={...defaults},current,servings=2,toastId
let timer=s.timer||null,audio,wakeLock,interval
const modal=$('modal')
function toast(msg){
 clearTimeout(toastId)
 const el=$('toast')
 ;(modal.open?modal:document.body).append(el)
 el.textContent=msg
 toastId=setTimeout(()=>el.textContent='',2600)
}
function save(){
 try{localStorage.setItem('kitchen1',JSON.stringify(s))}catch{toast('Prohlížeč nepovolil ukládání.')}
}
function toggle(arr,id){const i=arr.indexOf(id);if(i<0)arr.push(id);else arr.splice(i,1)}
const all=()=>[...Object.values(foods),...s.custom]
const matches=()=>match(s.chosen.map(id=>s.custom.find(f=>f.id===id)?.mapsTo||id),s.base)
const available=()=>matches().filter(r=>fits(r,filter))
const picked=()=>s.chosen.length>0
const btn=(act,label,cls='',attrs='')=>`<button data-act="${act}" class="${cls}" ${attrs}>${label}</button>`
const empty=t=>`<p class="empty">${t}</p>`
const heart=id=>btn('fav:'+id,icon('heart'),'icon heart '+(s.fav.includes(id)?'loved':''),`aria-label="Oblíbené" aria-pressed="${s.fav.includes(id)}"`)
const card=r=>`<article>${btn('recipe:'+r.id,plate(r)+`<span><strong>${r.name}</strong><span class="meta">${icon('time')}${r.time} min <i></i>${icon('level')}${levels[r.level]}${r.vegan?'<b title="Veganské" aria-label="Veganské">'+icon('leaf')+'</b>':''}</span>${picked()&&r.missing.length?'<em>Chybí '+r.missing.map(f=>f.name.toLowerCase()).join(', ')+'</em>':''}</span>`,'card')}${heart(r.id)}</article>`
function nav(){
 $('nav').innerHTML=[['home','Vaření'],['heart','Oblíbené'],['bag','Nákup']].map(([key,title])=>btn(key,icon(key)+title+(key==='bag'&&s.list.some(x=>!x.done)?'<sup>'+s.list.filter(x=>!x.done).length+'</sup>':''),page===key?'active':'')).join('')
 document.documentElement.dataset.theme=s.theme
 $('theme').innerHTML=icon(s.theme==='dark'?'sun':'moon')
 document.querySelector('meta[name=theme-color]').content=s.theme==='dark'?'#17251f':'#fcfaf5'
}
function pantry(){
 $('count').textContent=s.chosen.length
 $('clear').hidden=!picked()
 $('base').checked=s.base
 $('groups').innerHTML=['Vše',...groups,'Vlastní'].map((g,i)=>btn('group:'+(i-1),g,'chip '+(i-1===group?'selected':''))).join('')
 $('chosen').innerHTML=all().filter(f=>s.chosen.includes(f.id)).map(f=>btn('pick:'+f.id,esc(f.name)+icon('x'),'tag')).join('')
 grid()
}
function grid(){
 const q=$('query').value.trim()
 const list=all().filter(f=>(q?findFood(f,q):group===-1||f.group===group)&&!(s.base&&basics.includes(f.id)))
 $('grid').innerHTML=list.map(f=>btn('pick:'+f.id,`<span>${f.icon}</span>${esc(f.name)}${f.mapsTo?' ('+foods[f.mapsTo].name+')':''}`,'food',`aria-pressed="${s.chosen.includes(f.id)}"`)).join('')+
 (q&&!all().some(f=>norm(f.name)===norm(q))?btn('custom','+ Přidat „'+esc(q)+'“','wide outline'):'')+
 (!list.length?empty(q?'Vlastní název můžeš přiřadit k surovině v receptech.':'Zadej vlastní surovinu do hledání.'):'')
}
function results(){
 const rs=available(),now=rs.filter(r=>!r.missing.length),near=rs.filter(r=>[1,2].includes(r.missing.length))
 const n=+!!filter.time+ +!!filter.level+ +filter.sauce+ +filter.noSub+ +filter.vegan+ +filter.dinner+filter.avoid.length
 const section=(title,items)=>`<h3>${title} <small>${items.length}</small></h3>${items.map(card).join('')}`
 const dinner=btn('dinner',icon('moon')+'Večeře',filter.dinner?'selected outline':'outline','aria-pressed="'+filter.dinner+'"')
 $('results').innerHTML=`<div class="row resultHead"><h2>Recepty</h2>${dinner}${btn('filters',icon('filter')+'Filtry'+(n?' ('+n+')':''),n?'selected outline':'outline')}</div>`+
 (picked()?section('Můžeš vařit hned',now)+(!now.length?empty('Zatím žádná shoda. Přidej další suroviny nebo uprav filtry.'):'')+section('Chybí 1 až 2 věci',near):
 section(filter.dinner?'Tipy na večeři':'Inspirace pro tebe',filter.dinner?rs.sort((a,b)=>a.time-b.time):rs))+
 (!rs.length?empty('Zkus upravit filtry.'):'')+
 (n?btn('reset','Zrušit filtry','link'):'')
 $('jump').hidden=!picked()
 $('jump').innerHTML='Zobrazit recepty ('+(now.length+near.length)+') '+icon('arrow')
}
function render(){
 nav()
 $('home').hidden=page!=='home'
 $('extra').hidden=page==='home'
 if(page==='home'){pantry();results();return}
 if(page==='heart'){
 $('extra').innerHTML='<h2>Oblíbené recepty</h2>'+ (s.fav.length?matches().filter(r=>s.fav.includes(r.id)).map(card).join(''):empty('Klepni u receptu na srdíčko a uloží se sem.'))
 }else{
 $('extra').innerHTML='<h2>Nákupní seznam</h2><form id="shop"><input required maxlength="80" placeholder="Co koupit?" aria-label="Co koupit?"><button class="primary">Přidat</button></form>'+
 (s.list.map(({text,done},i)=>`<div class="row item"><label><input type="checkbox" data-index="${i}" ${done?'checked':''}><span>${esc(text)}</span></label>${btn('del:'+i,icon('x'),'icon','aria-label="Odstranit"')}</div>`).join('')||empty('Přidej položku ručně nebo přímo z receptu.'))+
 (s.list.some(x=>x.done)?btn('clean','Odstranit koupené','link'):'')
 $('shop').onsubmit=e=>{e.preventDefault();add([e.target.elements[0].value.trim()]);render();$('shop').elements[0].focus()}
 }
}
function add(items){
 for(const text of items.filter(Boolean)){
 const old=s.list.find(x=>norm(x.text)===norm(text))
 if(old)old.done=false
 else s.list.push({text,done:false})
 }
 save();nav()
}
function openModal(title,body){
 document.body.append($('toast'))
 modal.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('close',icon('x'),'icon','aria-label="Zavřít"')+'</div>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclose=()=>document.body.append($('toast'))
function filters(){
 const check=(id,label,val)=>`<label><input type="checkbox" name="${id}" ${val?'checked':''}>${label}</label>`
 const select=(key,label,options)=>`<label>${label}<select name="${key}">${Object.entries(options).map(([v,t])=>`<option value="${v}" ${filter[key]==v?'selected':''}>${t}</option>`).join('')}</select></label>`
 openModal('Filtry',`<form id="filters">${select('time','Čas',{0:'Bez omezení',15:'Do 15 min',20:'Do 20 min',30:'Do 30 min',40:'Do 40 min',60:'Do 60 min',90:'Do 90 min'})}
 ${select('level','Obtížnost',{'':'Všechny',...levels})}
 ${check('dinner','Tipy na večeři',filter.dinner)}${check('vegan','Pouze veganské',filter.vegan)}${check('noSub','Bez náhražek',filter.noSub)}${check('sauce','Jídla s omáčkou',filter.sauce)}
 <h3>Vyloučit alergeny</h3><div class="checks">${[...new Set(recipes.flatMap(r=>r.allergens))].sort().map(a=>check(a,a,filter.avoid.includes(a))).join('')}</div>
 <p class="notice">Alergeny jsou orientační. Ověř složení na obalu i u záměn.</p><div class="row">${btn('reset','Zrušit filtry','link','type="button"')}<button class="primary">Použít filtry</button></div></form>`)
 $('filters').onsubmit=e=>{
  e.preventDefault()
  const d=new FormData(e.target)
  filter={time:+d.get('time'),level:d.get('level'),dinner:d.has('dinner'),vegan:d.has('vegan'),sauce:d.has('sauce'),noSub:d.has('noSub'),avoid:[...d.keys()].filter(k=>!Object.hasOwn(defaults,k))}
  modal.close();results()
 }
}
function portions(){
 $('portions').textContent=servings
 $('ingredients').innerHTML=current.parts.map(f=>`<li class="${current.missing.includes(f)?'lack':''}">${f.name}<strong>${qty(f,servings)}</strong></li>`).join('')
}
const useClock=()=>native||(iphone&&s.shortcutReady===true)
function stepText(t){
 const links=stepMinutes(t).map(n=>{
  const label=icon('time')+n+' min'
  if(useClock())return `<a class="stepTime" href="${phoneURL(n,native)}" aria-label="Spustit v Hodinách na ${n} min">${label}</a>`
  return btn('step:'+n,label,'stepTime','aria-label="Spustit tady na '+n+' min"')
 })
 return '<li>'+t+(links.length?'<div class="times">'+links.join('')+'</div>':'')+'</li>'
}
function detail(r){
 current=r;servings=2
 openModal(r.name,`<div class="row"><p>${r.time} min · ${levels[r.level]}${r.vegan?' · Veganské':''}</p><div id="fav">${heart(r.id)}</div></div>
 <div class="row"><h3>Porce</h3><div class="stepper">${btn('minus','−','icon','aria-label="Ubrat porci"')}<b id="portions"></b>${btn('plus','+','icon','aria-label="Přidat porci"')}</div></div>
 <ul id="ingredients"></ul>
 ${r.missing.length?btn('add',icon('bag')+'Na nákup přidat chybějící ('+r.missing.length+')','outline wide'):'Vše máš doma.'}
 <h3>Postup</h3>
 ${iphone?`<div class="setup">
 <label><input id="shortcutReady" type="checkbox" ${useClock()?'checked':''}> Mám zkratku „${shortcutName}“</label>
 <details><summary>Jak připojit Hodiny</summary>
 <p>Pokud už máš zkratku, zaškrtni políčko výše. Jinak ho nech prázdné a používej minutku přímo v receptu.</p>
 <a class="tools" href="./mobil.html#pripravit">Nastavit minutku a sdílet s rodinou</a>
 </details></div>`:''}
 <p class="notice" id="stepHint"></p>
 <ol id="stepList"></ol>
 <section class="clock"><h3>Časovač</h3>
 <div class="timer"><label>Minuty <input id="minutes" inputmode="numeric" type="number" min="1" max="240" value="${timer?.minutes||stepMinutes(r.steps.join(' '))[0]||5}"></label>${btn('timer','Spustit tady','outline')}</div>
 ${native||iphone?'<a id="shortcut" class="phoneBtn primary">Spustit v Hodinách</a>':''}
 <p id="clockInfo" class="notice"></p>
 <details><summary>Chci zamknout telefon</summary>
 ${native||iphone?'<p>Pokud máš aktivní propojení, použij „Spustit v Hodinách“. Jinak postupuj ručně.</p>':'<p>Na Androidu umí <a href="'+apk+'">verze APK</a> spustit Hodiny klepnutím na čas. Na iPhonu nejdřív nastav zkratku v receptu.</p>'}
 <p>Otevři v telefonu <b>Hodiny</b>, nastav časovač na <b id="phoneTime"></b>, vyber zvuk a spusť ho. Před zamčením ověř, že běží.</p>
 <p class="notice">Odpočet v Hodinách musíš spustit zvlášť. Tlačítko „Spustit tady“ ho nezapíná.</p>
 </details></section>
 <h3>Čím nahradit</h3><p>${r.swap}</p>
 <p class="notice">Orientační alergeny – ${r.allergens.join(', ')||'žádné uvedené'}. Zkontroluj složení na obalu i u záměn. ${r.sub?'U rostlinných náhražek dodrž návod výrobce. ':''}${r.parts.some(f=>['che','feta','moz'].includes(f.id))?'Vyber sýr s mikrobiálním nebo rostlinným syřidlem.':''}</p>`)
 $('minutes').oninput=phoneTime
 if($('shortcutReady'))$('shortcutReady').onchange=e=>{
  s.shortcutReady=e.target.checked;save();renderSteps()
 }
 portions();renderSteps();tick()
}
function renderSteps(){
 $('stepHint').textContent=useClock()?'Klepni na čas u kroku pro spuštění v Hodinách. Před zamčením ověř, že odpočet běží.':'Klepnutím na čas spustíš minutku tady. Nech obrazovku rozsvícenou.'
 $('stepList').innerHTML=current.steps.map(stepText).join('')
 phoneTime()
}
function phoneTime(){
 const n=+$('minutes').value
 $('phoneTime').textContent=validMinutes(n)?n+' min':'1 až 240 minut'
 const link=$('shortcut')
 if(!link)return
 link.hidden=!useClock()||!validMinutes(n)
 if(!link.hidden)link.href=phoneURL(n,native)
}
function setTimer(value){
 timer=value
 s.timer=value
 save()
 clearInterval(interval)
 if(value)interval=setInterval(tick,500)
 else if(wakeLock)wakeLock.release().catch(()=>{})
}
async function keepAwake(){
 if(!timer||document.hidden||!navigator.wakeLock||wakeLock&&!wakeLock.released)return
 try{
  const lock=await navigator.wakeLock.request('screen')
  if(!timer)await lock.release()
  else wakeLock=lock
 }catch{/* Úsporný režim může požadavek odmítnout. */}
}
function tick(){
 const secs=timer?remaining(timer.end,Date.now()):0
 if(timer&&!secs){
  const title=recipes[timer.recipe].name
  setTimer(null)
  $('running').textContent='Čas vypršel · '+title+' ×'
  $('running').hidden=false
  toast('Čas vypršel! '+title)
  if(audio?.state==='running')ring(audio)
 }else if(timer){
  $('running').hidden=false
  $('running').textContent='⏱ '+duration(secs)+' · '+(audio?.state==='running'?recipes[timer.recipe].name:'Klepni pro zapnutí zvuku')
 }
 if($('minutes')){
 $('minutes').disabled=!!secs
 document.querySelector('[data-act=timer]').textContent=secs?'Stop '+duration(secs):'Spustit tady'
 $('clockInfo').textContent=(secs?recipes[timer.recipe].name+' · '+(audio?.state==='running'?'':'Zvuk není aktivní. '):'')+
 (secs&&wakeLock&&!wakeLock.released?'Displej držím rozsvícený. ':'')+
 'Zvuk funguje jen v otevřené aplikaci. Po zamčení se může opozdit nebo nezaznít.'
 }
}
function enableAudio(){
 try{
  audio??=new AudioContext()
  audio.resume().catch(()=>toast('Zvuk se nepodařilo zapnout.'))
 }catch{toast('Zvuk není dostupný.')}
}
if(timer){setTimer(timer);tick();keepAwake()}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){tick();keepAwake()}
})
document.addEventListener('click',e=>{
 if(timer&&audio?.state!=='running')enableAudio()
 const action=e.target.closest('button')?.dataset.act
 if(!action)return
 const [a,k]=action.split(':')
 switch(a){
 case 'home':case 'bag':case 'heart':page=a;render();window.scrollTo(0,0);break
 case 'theme':s.theme=s.theme==='dark'?'light':'dark';nav();break
 case 'groups':$('groups').classList.toggle('expanded');break
 case 'group':group=+k;$('query').value='';pantry();break
 case 'pick':toggle(s.chosen,k);pantry();results();break
 case 'clear':s.chosen=[];pantry();results();break
 case 'custom':{
  const name=$('query').value.trim()
 openModal('Vlastní surovina','<p>'+esc(name)+'</p><p>Jako co ji mám počítat v receptech?</p><select id="alias" aria-label="Přiřazení"><option value="">Jen uložit pro přehled</option>'+Object.values(foods).sort((a,b)=>a.name.localeCompare(b.name,'cs')).map(f=>'<option value="'+f.id+'">'+f.name+'</option>').join('')+'</select><p><button id="keep" class="primary">Uložit</button></p>')
 $('keep').onclick=()=>{
 const id='u'+Date.now(),mapsTo=$('alias').value
 s.custom.push({id,name,mapsTo,aliases:'',group:groups.length,icon:foods[mapsTo]?.icon||'🌱'})
 s.chosen.push(id);$('query').value='';group=groups.length;pantry();results();save();modal.close()
 }
 break
 }
 case 'jump':$('results').scrollIntoView();break
 case 'dinner':filter.dinner=!filter.dinner;results();break
 case 'filters':filters();break
 case 'reset':filter={...defaults};modal.close();results();break
 case 'random':{
  const rs=available(),choices=picked()?rs.filter(r=>r.missing.length===rs[0].missing.length):rs
  if(!choices.length)toast('Zkus upravit filtry.')
  else detail(choices[Math.floor(Math.random()*choices.length)])
  break
 }
 case 'recipe':detail(matches().find(r=>r.id===+k));break
 case 'close':modal.close();break
 case 'fav':toggle(s.fav,+k);render();if(modal.open)$('fav').innerHTML=heart(+k);break
 case 'minus':case 'plus':servings=Math.max(1,Math.min(20,servings+(a==='plus'?1:-1)));portions();break
 case 'add':add(current.missing.map(f=>f.name+' – '+qty(f,servings)));toast('Přidáno na nákupní seznam');if(page==='bag')render();break
 case 'running':
  if(timer)detail(matches().find(r=>r.id===timer.recipe))
  else $('running').hidden=true
  break
 case 'step':
  if(timer)return toast('Jeden odpočet už běží. Nejdřív ho zastav.')
  $('minutes').value=k;phoneTime()
  document.querySelector('[data-act=timer]').click()
  toast('Odpočet spuštěn na '+k+' min')
  break
 case 'timer':
  if(timer){setTimer(null);$('running').hidden=true}
  else{
   const n=+$('minutes').value
   if(!validMinutes(n))return toast('Zadej 1 až 240 minut.')
   setTimer({end:Date.now()+n*60000,minutes:n,recipe:current.id})
   keepAwake()
   enableAudio()
  }
  tick();break
 case 'del':s.list.splice(+k,1);render();break
 case 'clean':s.list=s.list.filter(i=>!i.done);render();break
 case 'help':openModal('Přidání na plochu','<img class="qr" src="./mobil.png" alt="QR kód pro otevření Co uvařit v telefonu"><a class="phoneBtn primary" href="./mobil.html">Přidat do telefonu</a><p><b>iPhone</b> – V Safari klepni na Sdílet → Přidat na plochu. Pokud vidíš volbu Otevřít jako webovou aplikaci, zapni ji a klepni na Přidat.</p><p><b>Android</b> – V Chromu otevři ⋮ → Přidat na plochu → Instalovat.</p><p>Otevři novou ikonu a počkej na zprávu „Připraveno offline“. Data zůstávají v tomto zařízení. Vymazáním dat webu o ně přijdeš.</p>');break
 }
 save()
})
$('query').maxLength=48
$('query').oninput=()=>{grid();$('grid').scrollTop=0}
$('base').onchange=e=>{s.base=e.target.checked;if(s.base)s.chosen=s.chosen.filter(id=>!basics.includes(id));save();render()}
$('extra').onchange=e=>{s.list[e.target.dataset.index].done=e.target.checked;save();render()}
$('lens').innerHTML=icon('search')
$('expand').innerHTML=icon('down')
$('random').insertAdjacentHTML('afterbegin',icon('dice'))
render()
function jump(){
 $('jump').classList.toggle('hide',$('results').getBoundingClientRect().top<innerHeight*.66)
}
window.addEventListener('scroll',jump,{passive:true})
new ResizeObserver(jump).observe($('home'))
if(native){
 $('offline').textContent='Android · Recepty dostupné offline'
 document.querySelector('footer [data-act=help]').hidden=true
}else if('serviceWorker' in navigator){
 $('offline').textContent='Příprava offline…'
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready)
 .then(()=>$('offline').textContent='Připraveno offline')
 .catch(()=>$('offline').textContent='Offline režim není dostupný')
}else $('offline').textContent='Offline režim není dostupný'
