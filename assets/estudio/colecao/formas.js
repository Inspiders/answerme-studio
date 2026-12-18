// SVG originais. Cada função produz também um ficheiro estático utilizável sem JavaScript.
const serie=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const svg=(body,w=360,h=174)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" fill="none">'+body+'</svg>'
const f=n=>Math.round(n*100)/100
const formas={
  fita:svg('<g transform="translate(0 42) scale(1 .76)">'+serie(56,i=>{
    const a=i/55,t=a*6.28,y=f(Math.sin(t)*50)
    return '<path stroke="hsl('+f(218+85*a)+',100%,'+f(73+13*Math.cos(t))+'%)" stroke-width="1.25" d="M-12 '+f(155+y)+' C140 '+f(-170+340*a)+' 210 '+f(455-295*a)+' 352 '+f(146-y)+' S580 '+f(-55+260*a)+' 750 '+f(126+y)+'"/>'
  })+'</g>',720,285),
  pulso:svg(serie(189,i=>{
    const x=i%21,y=Math.floor(i/21),d=Math.hypot(x-10,y-4)
    return '<circle cx="'+(40+x*14)+'" cy="'+(30+y*14)+'" r="'+f(2.9+1.6*Math.cos(d*.96))+'" fill="hsl('+f(256+d*3)+',95%,'+f(78+12*Math.cos(d))+ '%)"/>'
  })),
  voz:svg(serie(47,i=>{
    const h=f(3+Math.pow(Math.sin(i/46*Math.PI),1.2)*(10+43*Math.pow(Math.sin(i*1.71+.1),2)))
    return '<rect x="'+(40+i*6)+'" y="'+(87-h)+'" rx="2" width="4" height="'+2*h+'" fill="hsl('+f(339+i*1.1)%360+',100%,73%)"/>'
  })),
  camadas:svg(serie(4,i=>'<path d="M96 '+(104-i*20)+' l80 -35 q4 -2 8 0 l80 35 q6 3 0 6 l-80 35 q-4 2-8 0 l-80 -35 q-6-3 0-6Z" fill="hsl(160,66%,'+(23+i*17)+'%)" fill-opacity=".72" stroke="#99ffdf" stroke-width="1.6"/>')+'<path d="m161 47 13 6 24-11" stroke="#123b36" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
  curva:svg('<defs><linearGradient id="luz" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#b39bff" stop-opacity=".5"/><stop offset="1" stop-color="#ad99ef" stop-opacity="0"/></linearGradient></defs>'+serie(4,i=>'<path d="M18 '+(35+i*33)+'h324" stroke="#bca9ff" stroke-opacity=".15" stroke-dasharray="4 5"/>')+'<path d="M19 136C80 136 52 85 107 99S143 64 191 76S253 34 281 53S316 30 339 23V155H19Z" fill="url(#luz)"/><path class="line" d="M19 136C80 136 52 85 107 99S143 64 191 76S253 34 281 53S316 30 339 23" stroke="#c8baff" stroke-width="3"/><circle cx="339" cy="23" r="6" stroke="white" fill="#9460ff" stroke-width="2"/>'),
  rota:svg('<path class="line" d="M12 128Q125 163 156 85C186 6 70 35 113 99Q142 143 242 69" stroke="#99d7ff" stroke-width="2.5" stroke-linecap="round"/><g fill="#b9e8ff" stroke="#b9e8ff" stroke-linejoin="round" stroke-width="5"><path d="M217 52 311 23 272 109 256 73 286 43 247 68Z"/><path d="M246 80 239 97 253 87Z"/></g>'),
  orbita:svg(serie(6,i=>'<ellipse cx="180" cy="87" rx="85" ry="29" stroke="#ffc3a0" stroke-width="1.6" transform="rotate('+i*30+' 180 87)"/>')+'<circle cx="180" cy="87" r="13" fill="#ffc48b"/>'+serie(3,i=>'<circle cx="'+f(180+85*Math.cos(i*2.094))+'" cy="'+f(87+85*Math.sin(i*2.094))+'" r="5" fill="#fff"/>'))
}
if(typeof module!=='undefined')module.exports=formas

