const el = id => document.getElementById(id)
const screenDemo = el('screen')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const controls = ['font','scale','wash','motion']
const answer = 'A entrega em Luanda custa 1.500 Kz.'
let timer, paused=false, stage=0
function settings(){
  const title = getComputedStyle(document.querySelector('h2'))
  return {
    ...Object.fromEntries(controls.map(id=>[id,el(id).selectedOptions[0].text])),
    larguraDaPrevia:screenDemo.clientWidth,
    titulo: title.fontSize,
    escalaFluida:getComputedStyle(screenDemo).getPropertyValue('--title').trim(),
    corpo:getComputedStyle(el('reply')).fontSize,
    movimentoReduzido:reduced.matches
  }
}
function info(){
  const v=settings()
  el('spec').textContent='Título de '+Math.round(parseFloat(v.titulo))+' px · Texto de '+v.corpo+(v.movimentoReduzido?' · Movimento reduzido pelo sistema':'')
}
function step(){
  clearTimeout(timer)
  const still = screenDemo.dataset.motion==='none'
  el('pause').hidden=still
  el('restart').disabled=still
  el('reply').textContent=still||stage===1?answer:'A escrever…'
  el('pause').textContent=paused?'Continuar':'Pausar'
  if(!still&&!paused&&!document.hidden)timer=setTimeout(()=>{stage=1-stage;step()},stage===0?2400:10000)
}
function restart(){stage=0;paused=false;step()}
function apply(){
  screenDemo.dataset.font=el('font').value
  screenDemo.style.setProperty('--font',el('font').value)
  for(const id of controls.slice(1))screenDemo.dataset[id]=el(id).value
  if(reduced.matches)screenDemo.dataset.motion='none'
  screenDemo.classList.remove('play')
  void screenDemo.offsetWidth
  screenDemo.classList.add('play')
  el('replay').disabled=screenDemo.dataset.motion==='none'
  info();document.fonts.ready.then(info);restart()
}
el('pause').onclick=()=>{paused=!paused;step()}
el('restart').onclick=restart
el('replay').onclick=apply
el('save').onclick=()=>{
  const link=document.createElement('a')
  link.download='preferencias-visuais.json'
  link.href=URL.createObjectURL(new Blob([JSON.stringify(settings(),null,2)],{type:'application/json'}))
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
document.querySelector('form').onchange=apply
document.addEventListener('visibilitychange',step)
reduced.addEventListener('change',apply)
window.addEventListener('resize',info)
apply()
document.fonts.ready.then(info)

