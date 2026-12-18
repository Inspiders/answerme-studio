// O mesmo ciclo é renderizado no primeiro e no último fotograma.
const twoPi=2*Math.PI
function motion(root,key){
 const nodes=selector=>Array.from(root.querySelectorAll(selector))
 const transform=(n,value)=>n.style.transform=value
 const wave=x=>(1-Math.cos(x))/2
 const frames={
 fita:()=>{const lines=nodes('path');return t=>lines.forEach((p,i)=>{
   transform(p,'translateY('+f(10*Math.sin(t+i*.082))+'px)')
   p.style.opacity=f(.28+.7*wave(t-i*.105))
 })},
 pulso:()=>{const dots=nodes('circle').map((p,i)=>[p,Math.hypot(i%21-10,Math.floor(i/21)-4)])
 return t=>dots.forEach(([p,d])=>{const k=wave(t-d*.92);transform(p,'scale('+f(.62+k*.7)+')');p.style.opacity=f(.42+k*.58)})},
 voz:()=>{const bars=nodes('rect');return t=>bars.forEach((p,i)=>transform(p,'scaleY('+f(.24+.76*wave(t*2+i*.42)*(.8+.2*Math.cos(t-i)))+')'))},
 camadas:()=>{const layers=nodes('path');return t=>layers.forEach((p,i)=>transform(p,'translateY('+f(7*Math.sin(t-Math.min(i,3)*.65))+'px)'))},
 curva:()=>{const line=root.querySelector('.line'),dot=root.querySelector('circle'),l=line.getTotalLength();line.style.strokeDasharray=l;return t=>{const k=.12+.88*wave(t),point=line.getPointAtLength(l*k);line.style.strokeDashoffset=l*(1-k);dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y)}},
 rota:()=>{const line=root.querySelector('.line'),plane=root.querySelector('g');line.style.strokeDasharray='5 9';return t=>{line.style.strokeDashoffset=-t/twoPi*98;transform(plane,'translate('+f(9*Math.sin(t))+'px,'+f(6*Math.cos(t))+'px)')}},
 orbita:()=>{const svg=root.querySelector('svg');return t=>transform(svg,'rotate('+t+'rad) scale(.93)')}
 }
 return frames[key]()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),play=document.querySelector('#play'),speed=document.querySelector('#speed')
let paused=false,preview=false
const scenes=[]
function sync(){
 const still=reduced.matches&&!preview
 speed.disabled=still
 play.textContent=still?'Ver animações':paused?'Continuar tudo':'Pausar tudo'
 for(const scene of scenes){
  if(scene.button){scene.button.disabled=still||paused;scene.button.textContent=scene.hold?'Continuar':'Pausar'}
  if(still){scene.animation?.cancel();scene.animation=null;scene.draw(Math.PI);continue}
  if(!scene.animation){
   const state={progress:0}
   scene.animation=anime.animate(state,{progress:1,loop:true,autoplay:false,duration:scene.ms,ease:'linear',onUpdate:()=>scene.draw(twoPi*state.progress)})
  }
  scene.animation.speed=Number(speed.value)
  if(scene.visible&&!scene.hold&&!paused&&!document.hidden)scene.animation.play()
  else scene.animation.pause()
 }
}
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)scenes.find(s=>s.root===entry.target).visible=entry.isIntersecting
 sync()
})
for(const root of document.querySelectorAll('.hero,article[data-shape]')){
 const key=root.dataset.shape||'fita',art=root.querySelector('.art')
 art.innerHTML=formas[key];art.setAttribute('aria-hidden','true')
 const scene={root,draw:motion(art,key),ms:({fita:11000,pulso:4400,voz:3300,camadas:5200,curva:7900,rota:6100,orbita:24000})[key]}
 if(key!=='fita'){
  const footer=document.createElement('footer')
  footer.innerHTML='<a href="svg/'+key+'.svg" download>Baixar SVG</a><button type="button">Pausar</button>'
  root.appendChild(footer);scene.button=footer.querySelector('button')
  scene.button.onclick=()=>{scene.hold=!scene.hold;sync()}
 }
 scenes.push(scene);observer.observe(root)
}
speed.onchange=sync
play.onclick=()=>{if(reduced.matches&&!preview){preview=true;paused=false}else{paused=!paused}sync()}
document.addEventListener('visibilitychange',sync)
reduced.addEventListener('change',()=>{preview=false;sync()})
sync()
const sample=document.querySelector('#sample')
sample.oninput=()=>document.querySelectorAll('output').forEach(o=>o.textContent=sample.value||'Answerme')
sample.oninput()

