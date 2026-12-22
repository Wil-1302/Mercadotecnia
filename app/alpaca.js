// Paca: dibujo SVG por partes articuladas y el motor que la mueve
{
const K='#221433',LANA='#fff6e3',PATA='#8a5a3a';
const svg=(c='',g='')=>`<svg class="paca ${c}" ${g?`data-g="${g}"`:''} viewBox="0 0 240 330" role="img" aria-label="Paca, la alpaca profesora"><g class="rig">${partes}</g></svg>`;
const brazo=l=>`<g data-p="br${l}"><path data-p="b${l}1" fill="none" stroke="${K}" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"/><path data-p="b${l}2" fill="none" stroke="${LANA}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><g data-p="m${l}"><path data-p="v${l}" d="M8 0H62" stroke="${K}" stroke-width="5" stroke-linecap="round" opacity="0"/><circle data-p="w${l}" cx="65" cy="0" r="6" fill="#d7263d" stroke="${K}" stroke-width="3" opacity="0"/><circle r="12.5" fill="${PATA}" stroke="${K}" stroke-width="5"/><path d="M4 -1h8" stroke="${K}" stroke-width="3" stroke-linecap="round"/></g></g>`;
const pie=(l,x)=>`<g data-p="p${l}"><path d="M${x} 262V300" stroke="${K}" stroke-width="31" stroke-linecap="round"/><path d="M${x} 262V300" stroke="${LANA}" stroke-width="21" stroke-linecap="round"/><path d="M${x-15} 306q0-12 15-12t15 12v8h-30z" fill="${PATA}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`;
const partes=`<ellipse data-p="sombra" cx="120" cy="318" rx="58" ry="8" fill="${K}" opacity=".16"/><g data-p="todo">${pie('L',99)}${pie('R',141)}
<g data-p="cuerpo"><path d="M74 210c-14 6-18 26-8 38-4 18 12 32 28 30 14 12 38 12 52 0 16 2 32-12 28-30 10-12 6-32-8-38 0-24-20-36-46-36s-46 12-46 36z" fill="${LANA}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M96 236q8 8 16 0M128 236q8 8 16 0M112 256q8 8 16 0" fill="none" stroke="#e3cfa4" stroke-width="4" stroke-linecap="round"/></g>
<path data-p="cu1" fill="none" stroke="${K}" stroke-width="58" stroke-linecap="round"/><path data-p="cu2" fill="none" stroke="${LANA}" stroke-width="48" stroke-linecap="round"/>
<g data-p="cabeza"><g transform="translate(20 34)">
<g fill="${LANA}" stroke="${K}" stroke-width="5" stroke-linejoin="round"><g data-p="oL"><path d="M62 52Q48 14 66 14q12 2 14 32z"/><path d="M66 42q-4-14 1-19" fill="none" stroke="#f0a7a0" stroke-width="5" stroke-linecap="round"/></g><g data-p="oR"><path d="M138 52q14-38-4-38-12 2-14 32z"/><path d="M134 42q4-14-1-19" fill="none" stroke="#f0a7a0" stroke-width="5" stroke-linecap="round"/></g>
<path d="M56 78q-4-36 44-36t44 36q10 20-2 36-12 18-42 18t-42-18q-12-16-2-36z"/></g>
<path d="M52 68q-6 26 4 34 10-6 8-34zM148 68q6 26-4 34-10-6-8-34z" fill="#d7263d" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M52 66q4-40 48-42 44 2 48 42-20-12-48-12t-48 12z" fill="#d7263d" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M60 52l8-8 9 7 9-10 9 8 10-8 9 10 9-7 9 8" fill="none" stroke="#ffc61a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<g data-p="pompon"><circle cx="100" cy="20" r="10" fill="#ffc61a" stroke="${K}" stroke-width="5"/></g>
<g fill="#fff" stroke="${K}" stroke-width="5"><circle cx="78" cy="83" r="16"/><circle cx="122" cy="83" r="16"/><path d="M94 82q6-4 12 0"/></g>
<g data-p="ojL"><ellipse cx="79" cy="84" rx="6" ry="7" fill="${K}"/><circle cx="81" cy="81" r="2" fill="#fff"/></g><g data-p="ojR"><ellipse cx="121" cy="84" rx="6" ry="7" fill="${K}"/><circle cx="123" cy="81" r="2" fill="#fff"/></g>
<g data-p="feL" opacity="0"><path d="M70 87q9-11 18 0" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g><g data-p="feR" opacity="0"><path d="M112 87q9-11 18 0" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>
<g data-p="ceL"><path d="M69 64q9-5 18-1" fill="none" stroke="${K}" stroke-width="5.5" stroke-linecap="round"/></g><g data-p="ceR"><path d="M113 63q9-4 18 1" fill="none" stroke="${K}" stroke-width="5.5" stroke-linecap="round"/></g>
<g data-p="mej" opacity=".55" fill="#f59a8f"><ellipse cx="62" cy="106" rx="7" ry="4.5"/><ellipse cx="138" cy="106" rx="7" ry="4.5"/></g>
<ellipse data-p="hocico" cx="100" cy="112" rx="23" ry="17" fill="#f3d9b1" stroke="${K}" stroke-width="4"/><path d="M93 101h14q-2 7-7 7t-7-7z" fill="${K}"/><path data-p="boca" fill="#8c1325" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/></g></g>
<g data-p="panuelo"><path d="M86 184q34 20 68 0l6 14q-18 13-32 15l-8 18-9-18q-14-3-31-15z" fill="#1b5fd0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><g fill="#ffc61a"><circle cx="102" cy="201" r="3"/><circle cx="120" cy="206" r="3"/><circle cx="138" cy="201" r="3"/></g></g>
${brazo('L')}${brazo('R')}</g>`;
// Postura: ángulos en grados (0 = derecha, 90 = abajo). l1/l2 brazo y antebrazo izquierdo; r1/r2 derecho
const BASE={l1:112,l2:80,r1:68,r2:100,hr:0,hx:0,hy:0,y:0,x:0,rot:0,cL:0,cR:0,cg:0,ex:0,ey:0,fL:0,fR:0,op:0,sm:1,ear:0,pL:0,pR:0,vL:0,vR:0,ojo:1,len:31};
const S=Math.sin,G={
 reposo:()=>({}),
 hablar:t=>({r1:52+7*S(t*2.1),r2:-18+22*S(t*2.7),l1:120+5*S(t*1.7),l2:96+10*S(t*2.3),hr:3*S(t*1.6),cL:-2+2*S(t*1.9),cR:-2+2*S(t*2.3)}),
 saludar:t=>({r1:-28,r2:-88+26*S(t*9),hr:5*S(t*4.5),cL:-4,cR:-4,sm:1.6,ear:6*S(t*9)}),
 pensar:t=>({r1:-78+2*S(t*2),r2:-160,l1:84,l2:14,hr:-7+2*S(t*1.4),ex:3,ey:-5,cL:-6,cR:2,cg:5,sm:-.1}),
 reir:t=>({fL:1,fR:1,op:.55+.3*S(t*17),sm:2,y:-3*Math.abs(S(t*11)),hr:-6+4*S(t*5.5),r1:62,r2:148+6*S(t*11),l1:118,l2:32-6*S(t*11),cL:-5,cR:-5,ear:8*S(t*11)}),
 guino:t=>({fR:1,sm:1.8,hr:8,cL:-6,cR:2,r1:40,r2:-62+5*S(t*6),ear:4*S(t*8)}),
 cabeza:t=>({l1:-112,l2:-80,r1:-68,r2:-100,len:41,hr:7*S(t*5),cL:-3,cR:-3,cg:-13,ey:3,sm:-1.2,ear:-10}),
 sorpresa:t=>({l1:-160+4*S(t*14),l2:-112,r1:-20-4*S(t*14),r2:-68,cL:-8,cR:-8,op:.8,sm:.2,y:-16*Math.max(0,S(Math.min(t,.45)*7)),ojo:1.22,ear:12}),
 celebrar:t=>({l1:-132+14*S(t*10),l2:-100+18*S(t*10),r1:-48+14*S(t*10),r2:-80+18*S(t*10),y:-20*Math.abs(S(t*6.5)),fL:1,fR:1,op:.6,sm:2,rot:3*S(t*6.5),ear:12*S(t*13)}),
 animar:t=>({r1:24-16*Math.max(0,S(t*7)),r2:-84,l1:116,l2:62,cL:-4,cR:-4,sm:1.6,hr:4*S(t*3.5),y:-4*Math.max(0,S(t*7))}),
 caminar:t=>({pL:26*S(t*11),pR:-26*S(t*11),l1:100-22*S(t*11),l2:84-26*S(t*11),r1:80-22*S(t*11),r2:96-26*S(t*11),y:-5*Math.abs(S(t*11)),rot:3*S(t*11),sm:1.5,ear:6*S(t*22)})
};
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const FK=(x,y,a,b,L)=>{const r=Math.PI/180,ex=x+L*Math.cos(a*r),ey=y+L*Math.sin(a*r);return[ex,ey,ex+L*Math.cos(b*r),ey+L*Math.sin(b*r)]};
const vivas=new Set(),map=new WeakMap();
class Rig{
 constructor(el){this.el=el;this.p={};el.querySelectorAll('[data-p]').forEach(e=>this.p[e.dataset.p]=e);this.c={...BASE};this.base='reposo';this.g=null;this.t0=0;this.habla=el.classList.contains('talk');this.par=2+Math.random()*2;this.mira=null;this.n=0;this.boca=0;if(el.dataset.g)this.gesto(el.dataset.g,+el.dataset.ms||4200);this.paso(performance.now(),1)}
 // gesto pasajero; al terminar vuelve a lo que estaba haciendo
 gesto(k,ms=2600){if(!G[k]&&k!=='senalar')return;this.g={k,t0:performance.now(),fin:performance.now()+ms}}
 senala(e){this.mira=e||null;this.an=null}
 estado(){return this.g?.k||(this.camina?'caminar':this.mira?'senalar':this.habla?'hablar':'reposo')}
 angulo(){const e=this.mira;if(!e?.isConnected)return this.mira=null;const m=this.el.getBoundingClientRect(),r=e.getBoundingClientRect();if(!m.width)return null;const k=m.width/240,cx=m.left+120*k,cy=m.top+190*k,x=Math.max(r.left+8,Math.min(r.right-8,cx+(r.left+r.width/2<cx?-90:90)*k)),tx=r.width>400?r.left+r.width/2:x,ty=r.top+Math.min(r.height/2,60);return{a:Math.atan2(ty-cy,tx-cx)*180/Math.PI,izq:tx<cx}}
 paso(now,dt){const q=quieto(),t=now/1e3,P=this.p;let d={...BASE};
  if(this.g&&now>this.g.fin)this.g=null;
  const k=this.estado(),tg=q?.2:this.g?(now-this.g.t0)/1e3:t;
  if(G[k])Object.assign(d,G[k](tg));
  if(k==='senalar'){if(!this.an||this.n%12===0)this.an=this.angulo();const A=this.an;if(A){const z=q?0:3*S(t*3.2);let a=A.a;
    if(A.izq){a=a<0?a+360:a;a=Math.max(118,Math.min(244,a));Object.assign(d,{l1:a+z,l2:a+z,vL:1,r1:70,r2:60+(q?0:8*S(t*2)),hr:-5,ex:-5,ey:a>200?-4:a<160?2:-1,hx:-2})}
    else{a=Math.max(-64,Math.min(62,a));Object.assign(d,{r1:a+z,r2:a+z,vR:1,l1:110,l2:120-(q?0:8*S(t*2)),hr:5,ex:5,ey:a<-20?-4:a>20?2:-1,hx:2})}d.cL=d.cR=-3}}
  if(!q){d.y+=0;this.resp=S(t*2.1);if(k==='reposo'||k==='pensar'){d.hr+=1.6*S(t*.7);d.ex+=2*Math.round(S(t*.37)*1.2);d.ear+=t%5.3<.35?14*S(t*40):0}}else this.resp=0;
  // la boca sigue el volumen real del audio
  if(this.habla){const v=Voice.nivel();this.boca+=(v-this.boca)*(v>this.boca?.65:.35);d.op=Math.max(this.boca,k==='reir'||k==='celebrar'?d.op*.45:0);d.sm=Math.max(d.sm,.4);if(!q){d.hy-=this.boca*3;d.hr+=this.boca*2*S(t*5)}}else this.boca=0;
  const c=this.c,f=q||dt===1?1:1-Math.exp(-dt*(k==='caminar'||k==='saludar'||k==='celebrar'||k==='reir'?22:11));
  for(const z in BASE){if(z==='l1'||z==='l2'){while(d[z]-c[z]>180)d[z]-=360;while(d[z]-c[z]<-180)d[z]+=360}c[z]+=(d[z]-c[z])*(z==='op'?Math.max(f,.6):f)}
  if(!q&&!d.fL&&!d.fR&&t>this.par){this.bk=t;this.par=t+2.2+Math.random()*3}
  const pb=this.bk?Math.max(0,1-Math.abs((t-this.bk)/.09-1)):0,set=(n,a)=>P[n]?.setAttribute('transform',a),R=n=>n.toFixed(2);
  const rs=this.resp||0;
  set('todo',`translate(${R(c.x)} ${R(c.y)}) rotate(${R(c.rot)} 120 310)`);P.sombra?.setAttribute('rx',R(58+c.y*.7));
  set('pL',`rotate(${R(c.pL)} 99 258)`);set('pR',`rotate(${R(c.pR)} 141 258)`);
  set('cuerpo',`translate(120 280) scale(${R(1+rs*.012)} ${(1+rs*.02).toFixed(3)}) translate(-120 -280)`);
  const hx=c.hx,hy=c.hy-rs*1.6;const cu=`M120 196Q${R(120+hx*.4)} 170 ${R(120+hx)} ${R(150+hy)}`;P.cu1?.setAttribute('d',cu);P.cu2?.setAttribute('d',cu);
  set('cabeza',`translate(${R(hx)} ${R(hy)}) rotate(${R(c.hr)} 120 158)`);set('panuelo',`translate(0 ${R(-rs*1.2)})`);
  set('oL',`rotate(${R(-c.ear)} 70 48)`);set('oR',`rotate(${R(c.ear)} 130 48)`);set('pompon',`rotate(${R(-c.hr*1.4-c.rot*2)} 100 34)`);
  const ojo=(l,x,fe)=>{const s=Math.max(.08,(1-pb)*c.ojo);P['oj'+l]?.setAttribute('opacity',fe>.5?0:1);P['fe'+l]?.setAttribute('opacity',fe>.5?1:0);set('oj'+l,`translate(${R(c.ex)} ${R(c.ey*.8)}) translate(${x} 84) scale(${R(Math.min(c.ojo,1.2))} ${R(s)}) translate(${-x} -84)`)};ojo('L',79,c.fL);ojo('R',121,c.fR);
  set('ceL',`translate(0 ${R(c.cL)}) rotate(${R(c.cg)} 78 63)`);set('ceR',`translate(0 ${R(c.cR)}) rotate(${R(-c.cg)} 122 63)`);
  const w=9-c.op*1.5,y=115,m=c.sm*2.6,o=c.op*15;P.boca?.setAttribute('d',`M${R(100-w)} ${y}Q100 ${R(y+m)} ${R(100+w)} ${y}Q${R(100+w*.7)} ${R(y+m+o)} 100 ${R(y+m+o)}Q${R(100-w*.7)} ${R(y+m+o)} ${R(100-w)} ${y}Z`);
  P.hocico?.setAttribute('ry',R(17+c.op*4));P.hocico?.setAttribute('cy',R(112+c.op*3));
  for(const [l,x,a,b,v] of[['L',80,c.l1,c.l2,c.vL],['R',160,c.r1,c.r2,c.vR]]){const [ex,ey,mx,my]=FK(x,206,a,b,c.len),dd=`M${x} 206Q${R(ex)} ${R(ey)} ${R(mx)} ${R(my)}`;P['b'+l+'1']?.setAttribute('d',dd);P['b'+l+'2']?.setAttribute('d',dd);set('m'+l,`translate(${R(mx)} ${R(my)}) rotate(${R(b)})`);P['v'+l]?.setAttribute('opacity',R(v));P['w'+l]?.setAttribute('opacity',R(v))}
  this.n++}
}
let prev=0;const tic=now=>{const dt=Math.min(.05,(now-prev)/1e3);prev=now;for(const r of vivas){if(!r.el.isConnected){vivas.delete(r);continue}if(r.visible!==false)r.paso(now,dt||.016)}requestAnimationFrame(tic)};
const io=window.IntersectionObserver&&new IntersectionObserver(es=>es.forEach(e=>{const r=map.get(e.target);if(r)r.visible=e.isIntersecting}));
const monta=el=>{let r=map.get(el);if(!r){r=new Rig(el);map.set(el,r);vivas.add(r);if(el.tagName==='svg')io?.observe(el)}return r};
const busca=()=>document.querySelectorAll('.paca').forEach(monta);
new MutationObserver(busca).observe(document.documentElement,{childList:true,subtree:true});requestAnimationFrame(tic);
// entra caminando desde dx píxeles
const camina=(el,dx,ms=1100)=>{const r=monta(el);if(quieto()||!dx)return Promise.resolve();r.camina=true;const a=el.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:ms,easing:'cubic-bezier(.3,.1,.4,1)'});const f=()=>{r.camina=false};return a.finished.then(f,f)};
// Paca se asoma un momento por la esquina (juegos)
let tm;const asoma=(g,txt,ms=1700)=>{let b=document.querySelector('.asoma');if(b&&!txt&&b.dataset.t)return;b?.remove();b=document.createElement('div');b.className='asoma';if(txt)b.dataset.t=1;b.innerHTML=`${txt?'<div class="bub" role="status"></div>':''}${svg('',g)}`;if(txt)b.querySelector('.bub').textContent=txt;document.body.append(b);clearTimeout(tm);tm=setTimeout(()=>b.remove(),ms);return monta(b.querySelector('.paca'))};
window.ALPACA={svg,partes,de:el=>el&&monta(el),camina,asoma,GESTOS:Object.keys(G)};
}
