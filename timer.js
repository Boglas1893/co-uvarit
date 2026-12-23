export const shortcutName='Co uvařit minutka'
export const validMinutes=n=>Number.isInteger(n)&&n>=1&&n<=240
export function shortcutURL(n){
 if(!validMinutes(n))return ''
 return 'shortcuts://run-shortcut?name='+encodeURIComponent(shortcutName)+'&input=text&text='+n
}
export function remaining(end,now){
 return Math.max(0,Math.ceil((end-now)/1000))
}
export function duration(seconds){
 return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
export function ring(ctx){
 // Krátké tóny naplánované na hodinách zvukového výstupu.
 for(let i=0;i<12;i++){
  const start=ctx.currentTime+Math.floor(i/3)*1.5+(i%3)*.31
  const tone=ctx.createOscillator(),level=ctx.createGain()
  tone.frequency.value=i%3===2?988:784
  level.gain.setValueAtTime(0,start)
  level.gain.linearRampToValueAtTime(.22,start+.02)
  level.gain.linearRampToValueAtTime(0,start+.25)
  tone.connect(level).connect(ctx.destination)
  tone.start(start);tone.stop(start+.26)
 }
}
