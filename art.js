const paths={
home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z',heart:'M12 21 3 12C-3 4 7 0 12 7c5-7 15-3 9 5Z',bag:'M4 8h16l1 13H3ZM8 10V7a4 4 0 0 1 8 0v3',moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM8 8h.4M16 16h.4M12 12h.4M8 16h.4M16 8h.4',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',down:'m6 9 6 6 6-6',filter:'M3 7h3m4 0h11m-18 10h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',level:'M5 19v-5m7 5V9m7 10V4',x:'M5 5l14 14m0-14L5 19',check:'m4 12 5 5L20 6',leaf:'M5 18C-2 4 14 7 20 3c1 18-8 19-15 15Zm-2 3 11-11',arrow:'M3 12h17m-6-6 6 6-6 6'}
export const icon=k=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='dice'?2.4:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const palette={pancake:['#f9dfab','#e9a43c'],pasta:['#f9ccba','#ed8130'],rice:['#cde4cf','#f4e3b2'],egg:['#e4e6b9','#ffca45'],soup:['#ffe6b7','#ee792e'],toast:['#f3d9bd','#b5632f'],stew:['#f3d1ba','#bb4d26'],salad:['#e3edc6','#7aaa44'],sweet:['#fadacc','#edbc7a']}
export function plate({style,id}){
 const [bg,c]=palette[style]
 let seed=id+13
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const oval=(x,y,w,h,fill,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${a} ${x} ${y})" fill="${fill}"/>`
 let s=oval(53,54,43,43,'#5b40262b')+oval(50,49,43,43,'#fffdf3')+oval(50,49,36,36,'#eee4cd')+oval(50,49,34,34,c)
 if(['pancake','toast','sweet'].includes(style)){
  s+=oval(38,40,22,22,'#ac5621')+oval(38,39,20,20,c)+oval(61,56,24,24,'#98441e')+oval(61,55,22,22,c)
 }
 for(let i=0;i<65;i++){
  const a=rand()*6.28,d=Math.sqrt(rand())*30,x=Math.round(50+d*Math.cos(a)),y=Math.round(49+d*Math.sin(a))
  if(style==='pasta'&&i<37)s+=`<path d="M${x} ${y}q12 -10 5 3t-10 0" fill="none" stroke="${i%3?'#ffd36a':'#d34a1c'}" stroke-width="3"/>`
  else if(style==='soup'&&i<45)s+=oval(x,y,1,1,'#ffb341')
  else {
   const colors=['pancake','toast','sweet'].includes(style)?['#b95f21','#ffde72','#98441e','#ffe6ab']:['#fff3bf','#e34223','#fda72b','#42823b','#fff7db']
   const size=i%4?2:4
   s+=oval(x,y,size,style==='rice'?1.5:size*.8,colors[Math.floor(rand()*colors.length)],i*31)
  }
 }
 if(style==='soup')s+='<path d="M48 51c18-14-20-17-12 1s37 7 29-8q-5-13-24-11" stroke="#ffe8be" stroke-width="3" fill="none"/>'
 s+=oval(50,43,5,10,'#206734',-35)+oval(59,47,5,10,'#4e983b',55)+oval(45,52,4,8,'#33813c',70)
 return `<svg aria-hidden="true" class="dish" viewBox="0 0 100 100" style="background:${bg}">${s}</svg>`
}
