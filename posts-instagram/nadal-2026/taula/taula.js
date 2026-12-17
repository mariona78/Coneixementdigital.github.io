// Dibuixa una taula rodona vista des de dalt amb 8 seients.
// El seient 4 (a baix) és el "plat de més": cadira apartada i tovalló daurat.
const NS = 'http://www.w3.org/2000/svg';
const COLORS = ['--c3','--c1','--c4','--c5','--or','--c7','--c6','--c2'];
const BUIDA = 4;

function el(tag, attrs, parent){
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function color(v){ return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
function angle(i){ return -90 + i*45; }

function defs(svg){
  const d = el('defs', {}, svg);
  const g = el('radialGradient', {id:'llum', cx:'50%', cy:'50%', r:'50%'}, d);
  el('stop', {offset:'0%', 'stop-color':'#E9B35F', 'stop-opacity':'.34'}, g);
  el('stop', {offset:'45%', 'stop-color':'#E9B35F', 'stop-opacity':'.10'}, g);
  el('stop', {offset:'100%', 'stop-color':'#E9B35F', 'stop-opacity':'0'}, g);
  const t = el('radialGradient', {id:'estovalles', cx:'50%', cy:'50%', r:'50%'}, d);
  el('stop', {offset:'0%', 'stop-color':'#3A6A57'}, t);
  el('stop', {offset:'70%', 'stop-color':'#24493D'}, t);
  el('stop', {offset:'100%', 'stop-color':'#18342C'}, t);
  const f = el('filter', {id:'ombra', x:'-50%', y:'-50%', width:'200%', height:'200%'}, d);
  el('feDropShadow', {dx:'0', dy:'4', stdDeviation:'6', 'flood-color':'#000', 'flood-opacity':'.45'}, f);
  const fl = el('radialGradient', {id:'flama', cx:'50%', cy:'60%', r:'50%'}, d);
  el('stop', {offset:'0%', 'stop-color':'#FFF4D6'}, fl);
  el('stop', {offset:'60%', 'stop-color':'#F2C46B'}, fl);
  el('stop', {offset:'100%', 'stop-color':'#E08A3A'}, fl);
}

function cadira(svg, cx, cy, s, a, buida){
  const r = (buida ? 452 : 398) * s;
  const extra = buida ? 14 : 0;
  const rad = (a) * Math.PI/180;
  const x = cx + r*Math.cos(rad), y = cy + r*Math.sin(rad);
  const g = el('g', {transform:`translate(${x} ${y}) rotate(${a+90+extra})`}, svg);
  const w = 150*s, h = 92*s;
  el('rect', {x:-w/2, y:-h/2, width:w, height:h, rx:22*s, fill:'#22304F', stroke:'rgba(233,179,95,.28)', 'stroke-width':2*s}, g);
  el('rect', {x:-w/2-6*s, y:h/2-4*s, width:w+12*s, height:20*s, rx:9*s, fill:'#2A3A5E', stroke:'rgba(233,179,95,.28)', 'stroke-width':2*s}, g);
}

function cobert(svg, cx, cy, s, i){
  const a = angle(i), buida = i === BUIDA;
  const r = 248*s;
  const rad = a*Math.PI/180;
  const x = cx + r*Math.cos(rad), y = cy + r*Math.sin(rad);
  const g = el('g', {transform:`translate(${x} ${y}) rotate(${a+90})`}, svg);
  // tovalló (a l'esquerra del comensal)
  el('rect', {x:-112*s, y:-34*s, width:34*s, height:68*s, rx:4*s, fill:color(COLORS[i]), filter:'url(#ombra)'}, g);
  // forquilla i ganivet
  el('line', {x1:-95*s, y1:-28*s, x2:-95*s, y2:30*s, stroke:'#E8D9B8', 'stroke-width':4*s, 'stroke-linecap':'round'}, g);
  el('line', {x1:88*s, y1:-32*s, x2:88*s, y2:32*s, stroke:'#E8D9B8', 'stroke-width':4.5*s, 'stroke-linecap':'round'}, g);
  // got (cap al centre de la taula, a la dreta)
  el('circle', {cx:70*s, cy:-70*s, r:15*s, fill:'rgba(233,179,95,.35)', stroke:'#F3E6CC', 'stroke-opacity':.7, 'stroke-width':2*s}, g);
  // plat
  el('circle', {cx:0, cy:0, r:62*s, fill:'#F6EDDC', filter:'url(#ombra)'}, g);
  el('circle', {cx:0, cy:0, r:43*s, fill:'#FBF5E9', stroke:'rgba(80,60,30,.12)', 'stroke-width':2*s}, g);
  if (buida){
    estrella(g, 0, 0, 17*s, color('--or'));
  } else {
    el('circle', {cx:0, cy:0, r:9*s, fill:color(COLORS[i]), opacity:.9}, g);
  }
}

function estrella(parent, x, y, R, fill){
  const pts = [];
  for (let k=0;k<10;k++){
    const rr = k%2 ? R*0.45 : R;
    const a = -Math.PI/2 + k*Math.PI/5;
    pts.push((x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1));
  }
  return el('polygon', {points:pts.join(' '), fill}, parent);
}

function centre(svg, cx, cy, s){
  // branquetes d'avet en anell
  for (let k=0;k<14;k++){
    const a = k*(360/14)*Math.PI/180;
    const x = cx + 72*s*Math.cos(a), y = cy + 72*s*Math.sin(a);
    el('ellipse', {cx:x, cy:y, rx:26*s, ry:9*s, fill: k%2 ? '#4F8A6C' : '#3F7A5C', transform:`rotate(${k*(360/14)+60} ${x} ${y})`}, svg);
  }
  // mandarines
  [[30,0],[150,0],[270,0]].forEach(([d])=>{
    const a = d*Math.PI/180;
    const x = cx + 92*s*Math.cos(a), y = cy + 92*s*Math.sin(a);
    el('circle', {cx:x, cy:y, r:19*s, fill:'#E58A3C', filter:'url(#ombra)'}, svg);
    el('circle', {cx:x+3*s, cy:y-4*s, r:3*s, fill:'#4F8A6C'}, svg);
  });
  // grans vermells
  [80,200,320].forEach(d=>{
    const a = d*Math.PI/180;
    el('circle', {cx:cx+60*s*Math.cos(a), cy:cy+60*s*Math.sin(a), r:6*s, fill:'#D2553F'}, svg);
    el('circle', {cx:cx+66*s*Math.cos(a+.12), cy:cy+66*s*Math.sin(a+.12), r:5*s, fill:'#D2553F'}, svg);
  });
  // espelma
  el('circle', {cx, cy, r:30*s, fill:'#F3E6CC', filter:'url(#ombra)'}, svg);
  el('circle', {cx, cy, r:22*s, fill:'#FBF5E9'}, svg);
  el('circle', {cx, cy, r:10*s, fill:'url(#flama)'}, svg);
}

function taula(svg, {cx, cy, s=1}){
  if (!svg.querySelector('defs')) defs(svg);
  el('circle', {cx, cy, r:620*s, fill:'url(#llum)'}, svg);
  for (let i=0;i<8;i++) cadira(svg, cx, cy, s, angle(i), i===BUIDA);
  el('circle', {cx, cy, r:334*s, fill:'#0A1120', opacity:.5, transform:`translate(0 ${10*s})`}, svg);
  el('circle', {cx, cy, r:330*s, fill:'url(#estovalles)'}, svg);
  el('circle', {cx, cy, r:318*s, fill:'none', stroke:'rgba(233,179,95,.35)', 'stroke-width':1.5*s, 'stroke-dasharray':`${4*s} ${7*s}`}, svg);
  for (let i=0;i<8;i++) cobert(svg, cx, cy, s, i);
  centre(svg, cx, cy, s);
}

function gra(){
  document.body.insertAdjacentHTML('beforeend',
    '<svg class="gra" width="1080" height="1350"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .95 0 0 0 0 .85 0 0 0 .35 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>');
}
