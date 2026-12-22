// Escenas animadas: muestran el concepto mientras Paca lo explica.
// Marcas, personas y anuncios son inventados. Todo es SVG dibujado aquí.
// En cada pieza, data-c = paso desde el que aparece (0, 1, 2… es la tarjeta que se narra) y data-h = paso en que se va.
{
const K='#221433',R='#d7263d',B='#1b5fd0',Y='#ffc61a',V='#0b7f84',O='#f28c1d',P='#7b3fa0',CR='#fff6e3',W='#fff',GR='#c9bfd3',VE='#3f9d5a',M='#8a4b1f';
const g=(x,y,i,s=1,r=0)=>`<g transform="translate(${x} ${y})${s!==1?` scale(${s})`:''}${r?` rotate(${r})`:''}">${i}</g>`;
const an=(c,i,d=0)=>`<g class="${c}"${d?` style="animation-delay:${d}s"`:''}>${i}</g>`;
const en=(c,i,h)=>`<g data-c="${c}"${h!=null?` data-h="${h}"`:''}>${i}</g>`;
const T=(x,y,t,z=18,c=K,a='middle',f='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" class="${f}">${t}</text>`;
const L=(x,y,t,z=26,c=K,a='middle')=>T(x,y,t,z,c,a,'li');
const re=(x,y,w,h,f,r=6,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const ci=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const pa=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const NS='stroke="none"';
// ---------- piezas ----------
const boca={feliz:'M-6 0q6 7 12 0',triste:'M-6 4q6-7 12 0',neutro:'M-5 2h10',sorpresa:'M-3 2a3 4 0 1 0 6 0a3 4 0 1 0-6 0',hambre:'M-6 3q3-4 6 0t6 0'};
// persona de pie; el origen está entre los pies. al/ar: hacia dónde va cada mano
const per=(x,y,o={})=>{const {c=B,p='#3b2a55',s='#d99b6c',h='#2b1a12',m='feliz',t='corto',al=[-24,-34],ar=[24,-34],z=1,cl='',d=0,ex=''}=o;const pelo={corto:`<path d="M-17-86q0-20 17-20t17 20q-4-10-17-10t-17 10z" fill="${h}"/>`,largo:`<path d="M-18-68v-18q0-20 18-20t18 20v18h-7v-18q-4-8-11-8t-11 8v18z" fill="${h}"/>`,mono:`<circle cx="0" cy="-110" r="8" fill="${h}"/><path d="M-17-84q0-22 17-22t17 22q-6-11-17-11t-17 11z" fill="${h}"/>`,gorro:`<path d="M-18-88q2-20 18-20t18 20z" fill="${O}"/>`,calvo:'',canas:`<path d="M-17-84q-2-10 4-14M17-84q2-10-4-14" fill="none" stroke="${GR}" stroke-width="5"/>`}[t];
 return g(x,y,an(cl,`<path d="M-8-32V-3M8-32V-3" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M-8-32V-3M8-32V-3" stroke="${p}" stroke-width="7" stroke-linecap="round"/><path d="M-13-58Q${(-13+al[0])/2-5} ${(-58+al[1])/2+6} ${al[0]} ${al[1]}M13-58Q${(13+ar[0])/2+5} ${(-58+ar[1])/2+6} ${ar[0]} ${ar[1]}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M-13-58Q${(-13+al[0])/2-5} ${(-58+al[1])/2+6} ${al[0]} ${al[1]}M13-58Q${(13+ar[0])/2+5} ${(-58+ar[1])/2+6} ${ar[0]} ${ar[1]}" fill="none" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/><path d="M-17-30v-22q0-13 17-13t17 13v22z" fill="${c}"/><circle cx="0" cy="-84" r="17" fill="${s}"/>${pelo}<g ${NS} fill="${K}"><circle cx="-6" cy="-84" r="2.3"/><circle cx="6" cy="-84" r="2.3"/></g><path transform="translate(0 -78)" d="${boca[m]}" fill="none" stroke-width="2.4" stroke-linecap="round"/>${ex}`,d),z)};
const burger=`<path d="M-24-4q0-20 24-20t24 20z" fill="${O}"/><path d="M-26-4h52l-6 7-7-5-7 5-6-5-7 5-6-5-7 5z" fill="${VE}"/>${re(-24,3,48,7,M,3)}<path d="M-24 11h48q0 9-9 9h-30q-9 0-9-9z" fill="${O}"/><g ${NS} fill="${CR}"><circle cx="-9" cy="-14" r="1.8"/><circle cx="1" cy="-18" r="1.8"/><circle cx="10" cy="-13" r="1.8"/></g>`;
const sushi=`${g(-14,2,`<ellipse cx="0" cy="8" rx="13" ry="6" fill="${K}"/>${re(-13,-8,26,16,K,4)}<ellipse cx="0" cy="-8" rx="13" ry="7" fill="${W}"/><circle cx="0" cy="-8" r="4" fill="${R}" ${NS}/>`)}${g(15,4,`${re(-14,-4,28,12,W,6)}<path d="M-16-4q16-14 32 0l-3 5h-26z" fill="${O}"/>`)}`;
const cel=(i,z=1)=>`<g transform="scale(${z})">${re(-24,-42,48,84,K,9)}${re(-19,-33,38,64,W,3,NS)}<circle cx="0" cy="36.500" r="2.600" fill="${W}" ${NS}/>${i}</g>`;
const moneda=(t='S/')=>`${ci(0,0,13,Y)}${T(0,5,t,13)}`;
const billetera=`${re(-24,-15,48,32,M,6)}${re(6,-5,20,12,Y,4)}<circle cx="14" cy="1" r="2" fill="${K}" ${NS}/>`;
const nube=(w,h,i)=>`<path d="M${-w/2+14} ${h/2}q-22 0-20-18-14-12 2-24 0-20 22-18Q${-w/8} ${-h/2-14} ${w/8} ${-h/2}q22-8 28 10 22 4 14 24 8 20-18 22-4 0-8 0z" fill="${W}"/>${i}`;
const caja=(c=M,t='')=>`${re(-20,-18,40,36,c,3)}<path d="M-20-6h40M0-18v12" fill="none"/>${t?T(0,12,t,12,W):''}`;
const polo=(c=B,t='')=>`<path d="M-11-20l-17 9 7 14 7-3v24h28V0l7 3 7-14-17-9q-11 9-22 0z" fill="${c}"/>${t?T(0,8,t,13,W):''}`;
const lupa=`<path d="M10 10l14 14" stroke-width="8" stroke-linecap="round"/>${ci(0,0,14,'#d9efff')}`;
const hoja=(n=3,c=W)=>`${re(-18,-24,36,48,c,3)}<path d="${Array.from({length:n},(_,i)=>`M-11 ${-13+i*11}h${i%2?15:22}`).join('')}" stroke-width="3" fill="none"/>`;
const foco=`<path d="M-7 12q0-6-6-11a16 16 0 1 1 26 0q-6 5-6 11z" fill="${Y}"/>${re(-7,12,14,8,GR,2)}`;
const cora=(c=R)=>pa('M0 14Q-22-2-16-13T0-8Q10-24 16-13T0 14z',c);
const estre=(c=Y)=>pa('M0-16l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z',c);
const engr=(r,c)=>`<path d="${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,q=.2,k=r*1.28,f=(z,l)=>`${(Math.cos(a+z)*l).toFixed(1)} ${(Math.sin(a+z)*l).toFixed(1)}`;return `${i?'L':'M'}${f(-q-.08,r)}L${f(-q+.06,k)}L${f(q-.06,k)}L${f(q+.08,r)}`}).join('')}z" fill="${c}"/>${ci(0,0,r*.38,W)}`;
const chk=(c=VE)=>`${ci(0,0,13,c)}<path d="M-6 0l4 5 8-9" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
const eq=(c=R)=>`${ci(0,0,13,c)}<path d="M-5-5l10 10M5-5l-10 10" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`;
const arbol=(z=1)=>`<g transform="scale(${z})">${re(-5,-22,10,24,M,2)}<path d="M0-74q26 4 24 26 6 24-24 26-30-2-24-26-2-22 24-26z" fill="${VE}"/></g>`;
const toldo=(w,c,h=22)=>{const n=Math.round(w/18),k=w/n;return Array.from({length:n},(_,i)=>`<path d="M${i*k} 0h${k}v${h-6}q${-k/2} 14 ${-k} 0z" fill="${i%2?W:c}"/>`).join('')};
const tienda=(w,h,c,t,i='')=>`${re(0,0,w,h,CR,3)}${i}${g(-6,-8,toldo(w+12,c))}${t?`${re(w/2-t.length*5.5-10,-36,t.length*11+20,25,c,5)}${T(w/2,-18,t,16,W)}`:''}`;
const edif=(w,h,c)=>`${re(0,-h,w,h,c,2)}${Array.from({length:Math.floor((h-12)/22)},(_,j)=>Array.from({length:Math.floor((w-6)/18)},(_,i)=>re(8+i*18,-h+10+j*22,9,12,'#ffe9a8',1,'stroke-width="2"')).join('')).join('')}`;
const flecha=(x1,y1,x2,y2,c=R,q=0)=>{const mx=(x1+x2)/2,my=(y1+y2)/2+q,a=Math.atan2(y2-my,x2-mx),f=z=>`${(x2-11*Math.cos(a+z)).toFixed(1)} ${(y2-11*Math.sin(a+z)).toFixed(1)}`;return `<path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" class="flu"/><path d="M${f(.55)}L${x2} ${y2}L${f(-.55)}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`};
const cart=(x,y,t,c=K,z=16)=>{const w=t.length*z*.56+20;x=Math.max(w/2+5,Math.min(395-w/2,x));return `${re(x-w/2,y-z*.95,w,z*1.6,c,z*.8,NS)}${T(x,y+z*.32,t,z,c===Y||c===W?K:W)}`};
const suelo=(y=252,c='#e9c98f')=>`<path d="M-10 ${y}h420v${320-y}h-420z" fill="${c}" ${NS}/><path d="M-10 ${y}h420"/>`;
const cielo=(c='#dcefff')=>`<rect x="-10" y="-10" width="420" height="320" fill="${c}" ${NS}/>`;
const nubes=an('nubes',g(60,44,`<path d="M-26 8q-12-2-8-12 8-8 14-2 6-14 20-6 14-4 16 8 12 2 6 12z" fill="${W}" ${NS}/>`)+g(300,30,`<path d="M-26 8q-12-2-8-12 8-8 14-2 6-14 20-6 14-4 16 8 12 2 6 12z" fill="${W}" ${NS}/>`));
const mesa=(x,y,w,c=M)=>`${re(x,y,w,12,c,3)}<path d="M${x+10} ${y+12}v${252-y-12}M${x+w-10} ${y+12}v${252-y-12}" stroke-width="7"/>`;
const signo=(x,y,z=34,c=R)=>L(x,y,'?',z,c);
const chispas=(x,y)=>an('chis',[0,60,120,180,240,300].map(a=>`<path d="M${x+24*Math.cos(a*Math.PI/180)} ${y+24*Math.sin(a*Math.PI/180)}L${x+34*Math.cos(a*Math.PI/180)} ${y+34*Math.sin(a*Math.PI/180)}" stroke="${Y}" stroke-width="5" stroke-linecap="round"/>`).join(''));
// anuncio de una marca inventada: jugos «Yaku»
const anuncio=(w,h)=>`<svg x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" viewBox="0 0 120 70" preserveAspectRatio="xMidYMid slice">${re(0,0,120,70,Y,0,NS)}<g class="an1">${ci(92,34,40,O,NS)}${g(92,38,`<path d="M-12-20h24l-4 38h-16z" fill="${W}"/><path d="M-10-6h20l-2 22h-16z" fill="${R}" ${NS}/><path d="M2-20l6-14" stroke="${K}" stroke-width="4"/>`)}${L(40,32,'Yaku',25,R)}${T(39,50,'jugo de fruta',11)}</g><g class="an2">${re(0,0,120,70,R,0,NS)}${L(60,32,'¡Prueba',21,W)}${L(60,56,'Yaku!',24,Y)}</g></svg>`;

// ---------- más piezas (sesiones 2 a 16) ----------
const fo=(c='#dcefff',s='#e9c98f',y=252)=>cielo(c)+suelo(y,s);
// busto pequeño para multitudes
const bu=(c=B,s='#d99b6c',h='#2b1a12')=>`<path d="M-12 12q0-15 12-15t12 15z" fill="${c}"/>${ci(0,-11,8.5,s)}<path d="M-8.500-13q0-8 8.500-8t8.500 8q-4-4-8.500-4t-8.500 4z" fill="${h}" ${NS}/>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const reja=(n,col,x,y,dx,dy,f)=>rep(n,i=>g(x+(i%col)*dx,y+Math.floor(i/col)*dy,f(i)));
// llega volando desde (dx,dy) en el paso c
const ll=(c,dx,dy,i,h)=>`<g data-c="${c}"${h!=null?` data-h="${h}"`:''} class="ll" style="--dx:${dx}px;--dy:${dy}px">${i}</g>`;
// siempre visible; en el paso k se mueve a (dx,dy) y cambia de tamaño
const mu=(k,dx,dy,i,z=1)=>`<g data-m="${k}" style="--mx:${dx}px;--my:${dy}px;--mz:${z}">${i}</g>`;
// crece desde abajo en el paso c
const cr=(c,x,y,w,h,f,e='')=>`<g data-c="${c}" class="cr">${re(x,y-h,w,h,f,4,e)}</g>`;
const fmt=(v,d=0)=>{const [a,b]=v.toFixed(d).split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b?'.'+b:'')};
// número que cuenta hasta v cuando aparece su paso
const N=(x,y,v,{z=26,c=K,pre='',suf='',d=0,de=0,tr=0,a='middle'}={})=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" class="li" data-v="${v}" data-de="${de}" data-tr="${tr}" data-d="${d}" data-pre="${pre}" data-suf="${suf}">${pre}${fmt(v,d)}${suf}</text>`;
const fr=(x,y,a,b,z=26,ca=K,cb=K)=>{const w=Math.max(String(a).length,String(b).length)*z*.56+14;return L(x,y-9,a,z,ca)+`<path d="M${x-w/2} ${y}h${w}" stroke-width="4" stroke-linecap="round"/>`+L(x,y+z,b,z,cb)};
const taza=(c=W)=>`<path d="M16-8q14 0 12 10t-15 8" fill="none" stroke-width="5"/><path d="M-18-14h36l-5 32h-26z" fill="${c}"/><path d="M-18-14h36l-1 6h-34z" fill="${M}"/>`;
const vapor=an('humo',`<path d="M-7-22q-6-8 0-14t0-13M7-22q-6-8 0-14t0-13" fill="none" stroke="${GR}" stroke-width="4" stroke-linecap="round"/>`);
const lap=(i='',z=1)=>`<g transform="scale(${z})">${re(-40,-50,80,52,K,5)}${re(-35,-45,70,42,'#d9efff',2,NS)}${i}<path d="M-50 6h100" stroke-width="8" stroke-linecap="round"/></g>`;
const reloj=(r=22,c=W)=>`${ci(0,0,r,c)}<path d="M0 0V${-r*.65}" stroke-width="4" stroke-linecap="round" class="gira"/><path d="M0 0h${r*.45}" stroke-width="4" stroke-linecap="round"/>`;
const cal=(t,c=R)=>`${re(-24,-22,48,46,W,5)}${re(-24,-22,48,14,c,5)}<path d="M-12-27v9M12-27v9" stroke-width="4" stroke-linecap="round"/>${L(0,16,t,String(t).length>3?13:20)}`;
const camion=(c=R,t='')=>`${re(-52,-46,66,42,c,4)}${t?T(-19,-20,t,14,W):''}<path d="M14-34h20l14 16v14h-34z" fill="${Y}"/><path d="M20-28h12l8 10h-20z" fill="#d9efff"/>${[-34,-2,34].map(x=>ci(x,-2,9,K)+ci(x,-2,3.500,W,NS)).join('')}`;
const auto=(c=B)=>`<path d="M-44-6v-14l14-3 12-15h26l14 15 20 4v13z" fill="${c}"/><path d="M-22-23l8-10h9v10zM1-33h8l9 10H1z" fill="#d9efff"/>${ci(-24,-5,9,K)}${ci(24,-5,9,K)}`;
const moto=(c=R)=>`${ci(-26,-10,12,W)}${ci(28,-10,12,W)}<path d="M-26-10l14-18h24l16 18M12-28l4-16h-9" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20-32h28l6 12h-28z" fill="${c}"/>`;
const bici=(c=VE)=>`${ci(-24,-12,13,'none')}${ci(24,-12,13,'none')}<path d="M-24-12L-8-34H14L24-12M-8-34L4-12 14-34M-24-12H4M14-34l-3-10h9M-8-34l-2-7h-7" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const sobre=(c=W)=>`${re(-24,-16,48,32,c,4)}<path d="M-24-13L0 5l24-18" fill="none"/>`;
const play=(c=R)=>`${re(-28,-20,56,40,c,8)}<path d="M-7-10l18 10-18 10z" fill="${W}"/>`;
const dedo=`<path d="M0 0l22 10-9 4 7 12-6 3-7-12-7 7z" fill="${W}"/>`;
const megaf=(c=Y)=>`<path d="M-8-8l34-16v48l-34-16z" fill="${c}"/>${re(-20,-9,14,18,W,3)}<path d="M-14 9l4 15h8l-4-15" fill="${W}"/>`;
const candado=(c=Y)=>`<path d="M-10-4v-8q0-11 10-11t10 11v8" fill="none" stroke-width="6"/>${re(-16,-5,32,26,c,5)}${ci(0,6,4,K,NS)}`;
const escudo=(c=VE)=>`<path d="M0-24q12 9 24 7 0 30-24 42-24-12-24-42 12 2 24-7z" fill="${c}"/>`;
const diana=(r=34)=>`${ci(0,0,r,R)}${ci(0,0,r*.7,W)}${ci(0,0,r*.38,R)}`;
const dardo=`<path d="M0 0l34-26" stroke-width="5" stroke-linecap="round"/><path d="M34-26l12-2-6 10z" fill="${Y}"/>`;
const casa=(c=O)=>`${re(-24,-26,48,38,CR,2)}<path d="M-31-24L0-50l31 26z" fill="${c}"/>${re(-7,-8,14,20,M,2)}`;
const bolsa=(c=R,t='')=>`<path d="M-20-14h40l4 38h-48z" fill="${c}"/><path d="M-9-14q0-14 9-14t9 14" fill="none"/>${t?T(0,12,t,12,W):''}`;
const carro=(c=B)=>`<path d="M-32-24h10l7 28h32l8-21h-42" fill="${c}" stroke-linejoin="round"/>${ci(-10,14,5.500,K)}${ci(12,14,5.500,K)}`;
const zapa=(c=R)=>`<path d="M-26-10q10 5 16-6l24 14q14 1 14 12h-54z" fill="${c}"/><path d="M-26 10h54" stroke="${W}" stroke-width="5"/><path d="M-6-8l6-5M2-3l6-5" stroke="${W}" stroke-width="3"/>`;
const pan=`<path d="M-24 6q-4-22 24-22t24 22q-24 8-48 0z" fill="${O}"/><path d="M-10-10l5 10M2-13l5 11M13-9l3 8" stroke="${M}"/>`;
const copa=(c=Y)=>`<path d="M-18-26h36q0 32-18 36-18-4-18-36z" fill="${c}"/><path d="M-18-21q-14 0-8 14 4 6 13 6M18-21q14 0 8 14-4 6-13 6" fill="none" stroke-width="4"/><path d="M0 10v11" stroke-width="7"/>${re(-14,20,28,9,M,3)}`;
const pieza=(c)=>`<path d="M-22-22h15q-5-13 7-13t7 13h15v15q13-5 13 7t-13 7v15h-44z" fill="${c}"/>`;
const botella=(c='#d9efff')=>`${re(-10,-14,20,38,c,5)}${re(-6,-24,12,11,B,2)}${re(-10,-2,20,12,W,0)}`;
const frasco=(c=P)=>`${re(-12,-10,24,28,c,4)}${re(-9,-19,18,10,W,2)}<path d="M-5 4h10M0-1v10" stroke="${W}" stroke-width="4"/>`;
const mundo=(r=30)=>`${ci(0,0,r,'#8fd0ff')}<path d="M${-r*.7}-${r*.3}q${r*.4}-${r*.5} ${r*.7} 0t-${r*.3} ${r*.6}q-${r*.5} 0-${r*.4}-${r*.6}zM${r*.2} ${r*.1}q${r*.5}-${r*.3} ${r*.55} ${r*.1}t-${r*.4} ${r*.5}z" fill="${VE}"/>`;
const pc=(t,c=B,w=92)=>`${re(-w/2,-17,w,34,c,9)}${T(0,6,t,14,c===Y||c===W||c===CR?K:W)}`;
// bocadillo con una o dos líneas, con el pico hacia (px)
const glo=(x,y,t,u='',px=0,z=14,c=W)=>{const w=Math.max(t.length,u.length)*z*.55+22,h=u?z*2.6+8:z+16;return `${pa(`M${x+px*.5-7} ${y+h/2-3}l${px*.5+7} 17 ${-px*.5+7}-17z`,c)}${re(x-w/2,y-h/2,w,h,c,11)}<path d="M${x+px*.5-5} ${y+h/2-1}h10" stroke="${c}" stroke-width="5"/>${u?T(x,y-z*.25,t,z)+T(x,y+z*1.05,u,z):T(x,y+z*.35,t,z)}`};
// cabeza de perfil: lo que va dentro ocupa la mente
const mente=(i='',c='#ffd9a8')=>`<path d="M-62 118V74Q-104 44-98-12-88-92 0-94 88-92 92-20l18 34q4 9-8 10l-8 1v22q0 20-22 19l-24-2v54z" fill="${c}"/><path d="M-78-18Q-72-76-4-78 66-76 70-18 66 26 0 28-72 26-78-18z" fill="${W}"/>${i}`;
// embudo de n niveles con sus colores
const embudo=(x,y,w,h,cs)=>cs.map((c,i)=>{const n=cs.length,a=w*(1-i/(n+.6)),b=w*(1-(i+1)/(n+.6)),k=h/n;return `<g data-c="${i}"><path d="M${x-a/2} ${y+i*k}h${a}l${(b-a)/2} ${k-4}h${-b}z" fill="${c}"/></g>`}).join('');
const curva=(d,c=R,w=6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ejes=(x,y,w,h)=>`<path d="M${x} ${y-h}V${y}H${x+w}" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const panel=(x,y,w,h,c=W,t='',ct=K)=>`${re(x,y,w,h,c,10)}${t?`${re(x,y,w,24,ct,10)}${re(x+1.500,y+14,w-3,10,ct,0,NS)}${T(x+w/2,y+17,t,14,ct===Y?K:W)}`:''}`;
// nube de pensamiento que conserva su forma a cualquier tamaño
const nub=(w,h,i='')=>`<path transform="scale(${w/100} ${h/60})" vector-effect="non-scaling-stroke" d="M-30 26q-20 0-19-16-1-12 10-14-2-18 18-18 8-10 22-5 16-6 24 8 20 0 20 16 8 8 0 18-6 13-22 11z" fill="${W}"/>${i}`;
const cara=(m='feliz',c=Y)=>`${ci(0,0,11,c)}${ci(-4,-2,1.800,K,NS)}${ci(4,-2,1.800,K,NS)}<path d="${{feliz:'M-5 3q5 6 10 0',triste:'M-5 6q5-6 10 0',neutro:'M-4 5h8'}[m]}" fill="none" stroke-width="2.200" stroke-linecap="round"/>`;
const RQ=matchMedia?.('(prefers-reduced-motion:reduce)');

const E={};
// ---------- sesión 1 ----------
E.mercado=({t='Tu puesto de saber'}={})=>cielo()+nubes+suelo()+`${g(26,142,tienda(104,110,B,'',`${re(0,58,104,52,'#a85d25',0)}${[18,40,62,84].map((x,i)=>ci(x,50,11,[R,O,VE,Y][i])).join('')}`))}${g(148,142,tienda(104,110,R,'',`${re(0,58,104,52,'#a85d25',0)}${[22,52,82].map((x,i)=>`<path d="M${x-10} 38h20l-3 20h-14z" fill="${[Y,B,V][i]}"/>`).join('')}`))}${g(270,142,tienda(104,110,V,'',`${re(0,58,104,52,'#a85d25',0)}${[20,44,68,90].map((x,i)=>re(x-8,38,16,20,[R,Y,W,O][i],2)).join('')}`))}`+per(86,286,{c:Y,t:'largo',cl:'bob',ar:[26,-50]})+per(210,290,{c:VE,cl:'bob',d:.4,s:'#a86b42'})+per(322,286,{c:P,t:'mono',cl:'bob',d:.8,al:[-26,-52]})+`${re(76,58,248,42,K,10)}${L(200,87,t,23,Y)}`;
// entra información → decisiones → resultado
E.proceso=()=>cielo('#eaf4ee')+suelo(252,'#d9e8d2')+`${re(20,206,360,16,K,8)}<path d="M30 214h340" stroke="${Y}" stroke-width="4" stroke-dasharray="12 12" class="cinta"/>${[50,130,200,270,350].map(x=>`<path d="M${x} 222v30" stroke-width="7"/>`).join('')}`
+en(0,g(66,176,an('flo',hoja(4)))+g(98,184,lupa,.8)+per(40,292,{c:B,t:'largo',z:.8,m:'neutro'})+cart(76,120,'Información',B)+an('viaja',g(120,184,hoja(3,CR),.7)))
+en(1,`${re(146,112,108,96,P,12)}${re(158,124,84,52,'#e9dcf4',6)}${g(182,150,an('gira',engr(15,Y)))}${g(217,150,an('giraR',engr(13,O)))}${ci(166,192,5,VE)}${ci(184,192,5,Y)}<path d="M200 112V92" stroke-width="6"/>${g(200,78,an('lat',foco),.9)}`+cart(200,46,'Decisiones',P))
+en(2,per(330,292,{c:VE,cl:'salta',al:[-26,-74],ar:[26,-74],t:'mono'})+g(292,186,caja(R,''))+g(292,162,an('lat',estre()),.8)+cart(326,120,'Satisfacción',VE,15)+g(372,158,an('flo',cora()),.7));
// marketing es el paraguas; ventas y publicidad están debajo
E.publicidad=()=>cielo()+nubes+suelo()
+`<g data-c="0"><path d="M24 104Q40 22 200 22t176 82q-22-16-44 0-22-16-44 0-22-16-44 0-22-16-44 0-22-16-44 0-22-16-44 0-22-16-44 0-22-16-44 0z" fill="${R}"/><path d="M200 22V10M200 100v44" stroke-width="7"/>${L(200,74,'MARKETING',30,W)}</g>`
+en(1,g(22,170,tienda(118,82,V,'',re(0,46,118,36,'#a85d25',0)))+per(58,262,{c:W,t:'gorro',z:.82,ar:[34,-48]})+per(124,286,{c:Y,t:'largo',al:[-26,-52],z:.9})+an('viaja2',g(92,214,caja(R),.55))+g(90,188,an('flo',moneda()),.8)+cart(82,140,'Ventas',V))
+en(2,`${re(196,150,124,76,K,5)}<path d="M216 226v30M300 226v30" stroke-width="7"/>${g(258,188,anuncio(114,66))}${g(352,204,cel(`${re(-19,-33,38,64,Y,3,NS)}${L(0,-15,'Yaku',16,R)}${g(0,10,`<path d="M-9-14h18l-3 28h-12z" fill="${W}"/><path d="M-7-3h14l-2 15h-10z" fill="${R}" ${NS}/>`)}`,.86))}${g(196,266,`${re(-26,-20,52,36,K,5)}${anuncio(44,28)}<path d="M-10 16l-6 10M10 16l6 10" stroke-width="4"/>`)}`+cart(280,134,'Publicidad',O)+per(256,298,{c:P,z:.72,m:'sorpresa',cl:'bob'})+per(300,298,{c:VE,z:.72,t:'largo',cl:'bob',d:.5}));
// comprador, puesto y los cinco conceptos
E.intercambio=()=>cielo('#fdeecb')+suelo()+g(236,150,tienda(140,102,R,'',`${re(0,58,140,44,'#a85d25',0)}`))
+per(96,286,{c:B,m:'hambre',z:1.15,ar:[34,-52]})
+en(0,`${ci(96,232,17,W)}${T(96,239,'!',20,R)}<path d="M70 222q-8 10 0 20M122 222q8 10 0 20" fill="none" stroke="${R}" stroke-width="4" class="lat"/>`+cart(60,130,'Necesidad',R,14))
+en(1,g(116,70,an('flo',nube(120,64,g(0,2,burger))))+ci(108,134,6,W)+ci(112,118,8,W)+cart(196,42,'Deseo',P,14))
+en(2,g(152,222,an('lat',billetera),.95)+g(168,196,an('flo',moneda()),.8)+cart(176,258,'Demanda',V,14))
+en(3,per(334,250,{c:W,t:'gorro',s:'#a86b42',z:.95,al:[-30,-52]})+g(286,192,burger,.95)+cart(306,100,'Oferta',R,14))
+en(4,flecha(196,186,256,186,VE,-26)+flecha(256,226,196,226,O,26)+cart(226,150,'Intercambio',K,13));
// hambre → antojo → billetera → compra
E.hambre=({comida='burger',precio='S/ 15',combo='Combo',quien='',cc=B,pt='corto'}={})=>{const f=comida==='sushi'?sushi:burger;return cielo('#ffe9d6')+suelo()
+g(262,132,tienda(118,120,comida==='sushi'?V:R,comida==='sushi'?'Sushi Killa':'Doña Brasa',re(0,66,118,54,'#a85d25',0)))+per(332,250,{c:W,t:'gorro',s:'#a86b42',z:.95})
+`<g class="cam">${per(96,286,{c:cc,t:pt,z:1.25,m:'hambre',ar:[20,-46],al:[-20,-46]})}</g>`+(quien?cart(96,140,quien,K,14):'')
+en(0,an('lat',`<path d="M56 226q-10 12 0 26M136 226q10 12 0 26M48 220q-14 18 0 38M144 220q14 18 0 38" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`)+T(46,204,'¡Grrr!',18,R)+cart(72,30,'1. Necesidad',R,15))
+en(1,g(170,86,an('flo',nube(136,76,g(0,4,f,1.25))))+ci(122,150,6,W)+ci(134,134,8,W)+cart(196,30,'2. Deseo',P,15))
+en(2,g(162,218,an('lat',billetera),1.1)+g(196,204,an('flo',moneda()),.9)+g(212,226,an('flo',moneda(),.4),.9)+g(284,190,f,1)+cart(322,30,'3. Demanda',V,15)+cart(214,166,precio,VE,17)+g(150,262,chk(),1))};
// balanza de beneficios y costos
E.balanza=({a=['Calidad','Rapidez','Confianza'],b=['Dinero','Tiempo','Esfuerzo'],mejora='',ia=0,ib=1,im=2}={})=>{const bolsa=(t,c,x,y)=>g(x,y,`<path d="M-31 18q-6-34 12-42h38q18 8 12 42z" fill="${c}"/><path d="M-10-24q10-10 20 0" fill="none"/>${T(0,8,t,12.500,W)}`);
 return cielo('#eaf0ff')+suelo(262,'#cfd9f2')+`<path d="M200 262V84" stroke-width="11"/><path d="M160 262h80l-14-14h-52z" fill="${M}"/>${ci(200,80,10,Y)}<g class="bra ${mejora?'mej':''}"><path d="M76 84h248" stroke-width="10" stroke-linecap="round"/>
<g class="pla"><path d="M82 88L36 190M82 88l46 102" stroke-width="3"/>${en(ia,bolsa(a[0],V,54,172)+bolsa(a[1],VE,110,172)+(a[2]?bolsa(a[2],B,82,132):''))}<path d="M24 190h116q-10 26-58 26t-58-26z" fill="${Y}"/></g>
<g class="pla2"><path d="M318 88l-46 102M318 88l46 102" stroke-width="3"/>${en(ib,bolsa(b[0],R,290,172)+bolsa(b[1],O,346,172)+(b[2]?bolsa(b[2],P,318,132):''))}<path d="M260 190h116q-10 26-58 26t-58-26z" fill="${Y}"/></g></g>`
 +cart(82,244,'Beneficios',V,16)+cart(318,244,'Costos',R,16)+(mejora?en(im,g(200,34,an('lat',`${re(-mejora.length*4.8-14,-17,mejora.length*9.600+28,34,VE,17)}${T(0,6,mejora,17,W)}`))):en(2,cart(200,38,'¿Vale la pena?',K,18)))};
// tres que ganan
E.tres=()=>cielo()+nubes+suelo(252,'#bfe0b4')
+en(0,`${ci(72,150,58,'#fff6e3')}`+per(72,206,{c:Y,t:'largo',cl:'bob',ar:[26,-70]})+g(108,120,an('lat',cora()),.9)+cart(72,232,'Cliente',R))
+en(1,`${ci(200,150,58,'#fff6e3')}${g(168,200,edif(64,86,B))}${g(200,96,an('flo',`<path d="M-22 12L-8 0 2 8 20-12M20-12h-11M20-12v11" fill="none" stroke="${VE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`))}`+cart(200,232,'Empresa',B))
+en(2,`${ci(328,150,58,'#fff6e3')}${g(300,204,arbol(1))}${g(356,204,arbol(.8))}`+per(328,208,{c:P,z:.72,cl:'bob'})+cart(328,232,'Sociedad',VE))
+en(2,`<path d="M72 276q128 26 256 0" fill="none" stroke="${Y}" stroke-width="6" stroke-dasharray="4 12" stroke-linecap="round" class="flu"/>`);
// cafetería universitaria
E.cafeteria=()=>cielo('#fff0d9')+suelo()+g(246,130,tienda(134,122,V,'Cafetería',re(0,64,134,58,'#a85d25',0)))+per(320,250,{c:W,t:'gorro',z:.95,s:'#a86b42'})
+`<g data-c="-1" data-h="3">${[0,1,2,3].map(i=>per(222-i*46,288,{c:[B,Y,P,VE][i],t:['corto','largo','mono','corto'][i],m:i>1?'triste':'neutro',z:.95,cl:'bob',d:i*.3})).join('')}</g>`
+en(0,g(60,94,`${ci(0,0,28,W)}<path d="M0 0V-17" stroke-width="5" stroke-linecap="round" class="gira"/><path d="M0 0h12" stroke-width="5" stroke-linecap="round"/>`)+cart(60,142,'¡Qué cola!',R,15),3)
+en(1,g(146,70,an('flo',nube(150,66,T(0,-2,'Rápido y',16)+T(0,18,'precio claro',16)))),3)
+en(2,g(210,190,an('lat',cel(`${re(-15,-28,30,18,V,3,NS)}${T(0,-15,'Pide',12,W)}${g(0,4,burger,.52)}${re(-15,18,30,11,VE,3,NS)}`,1))))
+en(3,per(70,288,{c:P,t:'mono',cl:'salta',ar:[28,-66]})+per(146,288,{c:Y,t:'largo',cl:'bob',ar:[30,-52]})+g(104,214,burger,.7)+g(182,230,`<path d="M-8-12h16l-3 24h-10z" fill="${W}"/><path d="M-9-4h18l-1 8h-16z" fill="${M}"/>`)+cart(108,116,'Sin espera',VE,17)+g(108,84,an('lat',estre())));
// polos en oferta frente a escuchar al cliente
E.polos=()=>cielo('#ffe3e6')+suelo()+`<g data-c="-1">${g(18,112,tienda(170,140,R,'Polos Pepe'))}<path d="M34 158h138" stroke-width="5"/>${[0,1,2,3].map(i=>g(52+i*35,184,an('sway',polo([B,Y,VE,P][i]),i*.2),.78)).join('')}${[0,1,2,3].map(i=>g(46+i*38,234,caja(M),.8)).join('')}</div></g>`.replace('</div>','')
+en(0,g(104,40,an('lat',`<path d="M-44-22h70l22 22-22 22h-70z" fill="${Y}"/>${L(-6,10,'−40%',27,R)}`)))
+per(246,288,{c:O,t:'mono',m:'neutro',ar:[24,-40]})+en(1,signo(246,166,40)+cart(300,140,'¿Lo necesito?',K,15),3)+en(2,g(286,236,polo(GR),.7)+g(302,216,eq(),.8),3)
+en(3,g(330,190,an('flo',`${re(-30,-40,60,80,W,5)}${re(-14,-46,28,12,GR,4)}${[0,1,2].map(i=>g(-16,-18+i*22,chk(),.55)+`<path d="M-4 ${-18+i*22}h24" stroke-width="4"/>`).join('')}`))+cart(306,122,'Primero pregunta',VE,16)+g(284,232,polo(R),.7));
// cinco estaciones en el camino
E.linea=()=>{const I=[['Producción',O,g(0,2,an('gira',engr(13,W)))],['Producto',P,g(0,2,estre(W),.95)],['Ventas',R,g(0,0,moneda('S/'))],['Marketing',B,`${ci(0,-7,7,'#d99b6c')}<path d="M-12 14q0-14 12-14t12 14z" fill="${W}"/>`],['M. social',VE,g(0,16,arbol(.42))]],X=[46,124,200,278,352],Yy=[206,150,206,150,206];
 return cielo('#e4f3f3')+nubes+`<path d="M-10 236Q80 236 86 190t80-20 76 34 72-36 96 40V310H-10z" fill="#cfe6c4" ${NS}/><path d="M46 206C86 206 84 150 124 150S160 206 200 206 238 150 278 150 312 206 352 206" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M46 206C86 206 84 150 124 150S160 206 200 206 238 150 278 150 312 206 352 206" fill="none" stroke="${Y}" stroke-width="4" stroke-dasharray="10 10" class="flu"/>`+I.map(([t,c,i],k)=>`<g data-c="${k}">${g(X[k],Yy[k],`${ci(0,0,28,c)}${i}`)}${cart(X[k],Yy[k]+(k%2?-44:46),t,c,14)}</g>`).join('')+L(200,42,'¿Dónde está el centro?',24)+T(200,286,'Cambia el foco, no se borra lo anterior',15)};
E.fabrica=()=>cielo('#f1ede4')+suelo(252,'#d8cdb8')+`<path d="M20 252V120l46 28v-28l46 28v-28l46 28v104z" fill="${O}"/>${re(30,86,18,40,M,2)}${an('humo',ci(40,70,10,GR,NS)+ci(52,54,13,GR,NS)+ci(44,36,9,GR,NS))}${[36,80,124].map(x=>re(x,176,24,22,'#ffe9a8',2)).join('')}${re(150,208,236,14,K,7)}<path d="M160 215h216" stroke="${Y}" stroke-width="4" stroke-dasharray="12 12" class="cinta"/><path d="M180 222v30M280 222v30M366 222v30" stroke-width="7"/>`
+`<g class="desf">${[0,1,2,3,4].map(i=>g(150+i*58,190,caja(R,'=') )).join('')}</g>`+re(140,150,20,72,O,0,NS)
+en(0,g(230,96,an('gira',engr(24,Y)))+g(272,122,an('giraR',engr(16,B)))+cart(248,54,'Más y más barato',O,16))
+en(1,cart(330,150,'S/ bajo',VE,16)+g(362,112,an('flo',moneda())))
+en(2,`${[0,1,2].map(i=>g(290+(i%3)*36,276,caja(R),.82)).join('')}`+per(212,296,{c:P,m:'triste',z:.85,ar:[26,-54]})+signo(250,270,28)+cart(100,284,'¿Y si ya nadie lo quiere?',R,14));
// producto que acumula funciones; con simple, además muestra la versión sencilla
E.aparato=({simple=0,app=0}={})=>cielo('#efe6fb')+suelo(252,'#d9c9ee')
+(app?g(120,164,cel(Array.from({length:15},(_,i)=>`<g data-c="${i<4?-1:0}">${re(-16+(i%3)*11,-29+Math.floor(i/3)*12,9,9,[R,B,Y,VE,P,O][i%6],2,'stroke-width="1.5"')}</g>`).join(''),1.7))
:g(120,176,`${re(-66,-52,132,104,B,14)}${re(-50,-40,62,44,'#d9efff',5)}${ci(38,-20,13,Y)}${[0,1,2,3].map(i=>ci(-40+i*20,26,7,[R,Y,VE,O][i])).join('')}<g data-c="0">${[0,1,2,3,4].map(i=>ci(-48+i*24,42,5,[W,R,O,Y,VE][i])).join('')}<path d="M-40-52l-16-34M34-52l20-40M0-52v-30" stroke-width="5"/>${ci(-56,-90,8,R)}${ci(54,-96,8,Y)}${ci(0,-86,8,VE)}</g><g data-c="1">${g(84,-8,an('gira',engr(17,O)))}${g(-84,10,an('giraR',engr(14,P)))}<path d="M66 32h24v-14" fill="none" stroke-width="5"/>${ci(90,12,7,R)}${chispas(0,-86)}</g>`))
+(app?`<g data-c="0" >${[[50,96,'+99'],[196,120,'!'],[44,190,'9'],[198,214,'+12']].map(([x,y,t],i)=>g(x,y,an('flo',`${ci(0,0,17,R)}${T(0,5,t,13,W)}`,i*.3))).join('')}</g>`:en(1,cart(120,46,'¡Más funciones!',P,16)))
+(simple?per(284,288,{c:Y,t:'largo',m:'triste',z:1.1,al:[-22,-72],ar:[22,-72]}).replace('<g ','<g data-c="0" data-h="2" ')+en(1,cart(290,132,'Muy complicada',R,15)+signo(326,176,34),2)+en(2,per(284,288,{c:Y,t:'largo',z:1.1,cl:'bob',ar:[30,-60]})+g(344,186,an('lat',cel(`${re(-14,-24,28,16,VE,3,'stroke-width="2"')}${re(-14,-2,28,16,B,3,'stroke-width="2"')}`,1)))+cart(290,118,'Simple y útil',VE,16))
:per(296,288,{c:Y,t:'corto',m:'neutro',z:1.15,ar:[30,-52]})+en(2,g(296,112,an('flo',nube(150,62,T(0,-4,'Yo solo quería',15)+T(0,16,'llegar a tiempo',15))))+cart(120,284,'Miopía de marketing',R,15)));
E.vendedor=()=>cielo('#ffe9d6')+suelo()+`${[0,1,2,3,4,5,6,7,8].map(i=>g(42+(i%3)*44,234-Math.floor(i/3)*38,caja([M,'#a85d25'][i%2]))).join('')}`+per(192,288,{c:R,t:'corto',m:'sorpresa',z:1.1,ar:[34,-70]})
+en(0,g(238,188,an('sway',`<path d="M-8-6l34-16v44l-34-16z" fill="${Y}"/>${re(-18,-7,12,14,W,2)}`))+cart(236,92,'¡Lleva, lleva!',R,17)+an('ondas',`<path d="M276 172q12 16 0 32M288 164q18 24 0 48" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`))
+per(336,288,{c:O,t:'mono',m:'triste',z:1.05,ex:''})+g(336,236,`<path d="M-20-24l-20 12 6 16 9-3v42h50v-42l9 3 6-16-20-12q-20 12-40 0z" fill="${B}"/>`)+en(1,cart(86,112,'Stock de sobra',M,15))+en(2,cart(322,130,'¿Volverá?',K,16)+g(370,160,an('flo',`${cora(GR)}<path d="M2-10l-6 8 8 4-5 9" fill="none" stroke-width="3"/>`)));
E.escucha=()=>cielo()+nubes+suelo()+g(236,136,tienda(142,116,B,'Bodega Rosita',re(0,64,142,52,'#a85d25',0)+[20,46,72,98,122].map((x,i)=>re(x-9,40,18,24,[R,Y,VE,O,P][i],2)).join('')))+per(210,288,{c:B,t:'mono',s:'#a86b42',z:1.05,al:[-26,-52]})+g(176,234,hoja(3),.62)
+en(0,per(44,288,{c:Y,cl:'bob',z:.98})+per(104,288,{c:P,t:'largo',cl:'bob',d:.4,z:.98})+g(66,136,an('flo',`${nube(116,50,T(0,5,'¿Tiene avena?',14))}`)))
+en(1,cart(150,76,'1. Escucha',V,15)+flecha(130,232,164,234,V))
+en(2,`${g(308,168,an('lat',chk()),1)}`+cart(300,284,'2. Recién ofrece',VE,16)+g(132,218,re(-10,-14,20,26,O,3)));
E.social=()=>{const c=(x,y,f)=>ci(x,y,68,f,'fill-opacity=".72"');return cielo('#e9f6ea')+suelo(270,'#bfe0b4')+en(0,c(148,104,R)+g(118,120,per(0,0,{c:W,t:'largo',z:.62}))+T(120,142,'Cliente',13,W)+c(252,104,B)+g(262,118,edif(38,56,CR),1)+T(280,142,'Empresa',13,W)+c(200,184,VE)+g(200,222,arbol(.6))+T(200,238,'Sociedad',13,W)+g(200,132,an('lat',estre()),1.15))
+en(1,g(44,236,an('flo',`${re(-14,-30,28,46,'#d9efff',6)}${re(-7,-40,14,10,V,2)}<path d="M-6-6a8 8 0 1 1 3 9M-6-6l-3-7M-6-6l7-2" fill="none" stroke="${VE}" stroke-width="3.500"/>`))+cart(58,286,'Largo plazo',VE,14))+en(2,g(346,236,`${hoja(2)}${g(12,16,eq(),.7)}`)+cart(330,286,'No es un acto suelto',K,13))};
E.focos=()=>{const D=[['Producción','Eficiencia',O,g(0,0,an('gira',engr(13,W)))],['Producto','Características',P,estre(W)],['Ventas','Inventario',R,g(0,0,caja(M),.75)],['Marketing','Cliente',B,`${ci(0,-7,7,'#d99b6c')}<path d="M-12 14q0-14 12-14t12 14z" fill="${W}"/>`],['Marketing social','Cliente y sociedad',VE,g(0,16,arbol(.42))]];return cielo('#2f2145')+D.map(([a,b,c,i],k)=>`<g data-c="${k}">${re(16,14+k*55,368,48,c,12)}${g(46,38+k*55,i,.95)}${L(78,45+k*55,a,20,W,'start')}${T(372,44+k*55,b,16,W,'end')}</g>`).join('')};
// tarjetas que caen en su caja; sin caja asignada, quedan en duda para que respondas
E.clasifica=({it,duda=0}={})=>{const C=[['Producción',O],['Producto',P],['Ventas',R],['Marketing',B],['M. social',VE]];return cielo('#fff3d6')+suelo(268)+C.map(([t,c],k)=>`${g(42+k*79,232,`<path d="M-37-18h74l-5 48h-64z" fill="${c}"/>`)}${T(42+k*79,252,t,11,W)}`).join('')+it.map(([ic],k)=>`<g data-c="${k}">${g(42+k*79,duda?120+(k%2)*34:176,an(duda?'flo':'cae',`${re(-29,-29,58,58,W,8)}${ic}${duda?g(24,-26,`${ci(0,0,12,Y)}${L(0,6,'?',17,K)}`):''}`,k*.2))}</g>`).join('')+L(200,46,duda?'¿A qué caja va cada caso?':'¿En qué se fija la empresa?',23)+(duda?en(5,cart(200,284,'Tu razón: máximo 15 palabras',K,15)):'')};
E.cohete=()=>cielo('#1f1740')+[[40,40],[96,90],[330,50],[366,120],[280,30],[60,150]].map(([x,y])=>ci(x,y,2.500,Y,NS)).join('')+suelo(256,'#5a4a7d')+`<g class="cae2">${g(200,150,`<path d="M0-74q30 26 26 78h-52q-4-52 26-78z" fill="${W}"/>${ci(0,-22,11,'#9fd6ff')}<path d="M-26-10l-20 30 20-8M26-10l20 30-20-8" fill="${R}"/><path d="M-14 6q14 42 28 0z" fill="${O}" class="lat"/>`)}</g>`+cart(200,40,'¡Lo último en innovación!',P,17)
+en(0,g(70,196,`${cora(GR)}<path d="M2-10l-6 8 8 4-5 9" fill="none" stroke-width="3"/>`,1.3)+cart(74,238,'Nadie lo necesita',R,13.500))+en(1,g(326,190,an('sway',`<path d="M-22-12h30l16 14-16 14h-30z" fill="${Y}"/>${T(-3,8,'S/S/',14)}`),1.2)+cart(326,238,'Caro y poco útil',O,13.500))+en(2,g(200,214,an('gira',engr(17,GR)))+an('humo',ci(214,190,8,GR,NS)+ci(224,176,10,GR,NS))+cart(200,284,'Tecnología cruda o mal hecha',K,14));
const vasito=`<path d="M-15-12h30l-5 34h-20z" fill="#fbd3da"/><path d="M-13 0h26l-1 8h-24z" fill="${M}"/><path d="M-17-12q0-16 17-18 17 2 17 18z" fill="${W}"/>${ci(0,-31,5,R)}`;
E.postres=()=>cielo('#ffe9ef')+suelo()+`<g data-c="0" data-h="1">${g(130,176,cel(`${re(-16,-29,32,34,'#fbd3da',3,NS)}${g(0,-8,vasito,.6)}<path d="M-14 16h20M-14 23h12" stroke-width="3"/>`,1.7))}${per(262,288,{c:P,t:'largo',m:'triste',z:1.15})}${cart(262,136,'¿Y los pedidos?',R,16)}<g class="lat">${T(130,276,'0 pedidos',17,R)}</g></g>`
+en(1,g(22,150,tienda(112,102,R,'Dulce Yara',re(0,56,112,46,'#a85d25',0)+[24,56,88].map(x=>g(x,40,vasito,.62)).join('')))+per(172,288,{c:P,t:'largo',ar:[32,-52]})+per(262,288,{c:Y,cl:'bob',al:[-30,-52]})+per(330,288,{c:VE,t:'mono',cl:'bob',d:.5})+g(217,226,vasito,.85)+g(318,132,an('lat',cel(`${T(0,-10,'Pagado',10.500)}${g(0,10,chk(),.9)}`,.95)))+cart(150,40,'Para estudiantes, entre clases',B,16)+cart(160,78,'Tu antojo sin salir',R,16));
E.libreria=()=>cielo()+suelo()+g(18,132,tienda(150,120,V,'Librería Lápiz',`${[0,1,2,3,4,5].map(i=>re(14+i*21,42,14,34,[R,B,Y,VE,P,O][i],1)).join('')}<path d="M10 78h130" stroke-width="5"/>${re(10,90,130,30,'#a85d25',0)}`))
+en(0,cart(92,284,'¿Por qué no entran?',R,14)+signo(196,176,40))+en(1,per(264,288,{c:Y,t:'mono',z:1.08,ar:[24,-60]})+g(238,62,an('flo',nube(146,56,T(0,-3,'Rápido, claro',15)+T(0,16,'y sin cola',15)))))+en(2,g(328,190,an('lat',cel(`${re(-15,-28,30,14,V,3,NS)}${T(0,-17,'Pedir',10,W)}${g(-7,2,re(-6,-9,12,18,R,1),.9)}${g(9,2,re(-6,-9,12,18,B,1),.9)}${re(-15,18,30,10,VE,3,NS)}`,1.15)))+cart(340,122,'Propuesta',V,14))+en(3,g(196,232,`${caja(M)}<path d="M-12-18v-14M0-18v-20M12-18v-12" stroke="${Y}" stroke-width="5"/>`)+cart(268,284,'2 acciones concretas',VE,14));
E.verdad=({n=5}={})=>cielo('#e3ecff')+suelo(262,'#c5d3f3')+g(116,150,an('sway',`<path d="M0 60v52" stroke-width="10"/>${re(-62,-62,124,124,VE,18)}${L(0,30,'V',88,W)}`))+g(284,150,an('sway',`<path d="M0 60v52" stroke-width="10"/>${re(-62,-62,124,124,R,18)}${L(0,30,'F',88,W)}`,.6))+Array.from({length:n},(_,k)=>`<g data-c="${k}">${g(200+(k-(n-1)/2)*46,40,`${ci(0,0,18,Y)}${L(0,8,k+1,21)}`)}</g>`).join('');
E.tarea=()=>cielo('#e9e2f5')+suelo(252,'#cbbbe0')+mesa(40,206,320)+en(0,g(104,184,hoja(4),1)+g(92,176,hoja(4,CR),1)+cart(92,134,'4 a 6 páginas',B,15))+g(206,176,`${re(-46,-32,92,58,K,5)}${re(-40,-27,80,46,'#d9efff',2,NS)}<path d="M-54 28h108" stroke-width="7" stroke-linecap="round"/>`)+en(1,g(206,170,`<path d="M-28 12v-8M-14 12v-16M0 12v-12M14 12v-22M28 12v-28" stroke="${VE}" stroke-width="7" stroke-linecap="round"/>`)+cart(200,84,'Evidencias y mejoras',P,14))
+en(2,[0,1,2,3].map(i=>g(312,196-i*14,re(-30,-7,60,14,[R,Y,B,VE][i],2))).join('')+g(312,132,an('lat',estre()),.8)+cart(322,108,'4 fuentes',R,15))+g(60,60,`${re(-32,-30,64,60,W,5)}${re(-32,-30,64,17,R,5)}${L(0,22,'¡Hoy!',21,K)}`)+g(346,48,`${ci(0,0,24,W)}<path d="M0 0V-14" stroke-width="4" stroke-linecap="round" class="gira"/><path d="M0 0h10" stroke-width="4" stroke-linecap="round"/>`);
E.pausa=()=>cielo('#fff0c2')+suelo()+`${re(96,52,208,136,'#1f5f4a',8)}${re(96,52,208,136,'none',8,`stroke="${M}" stroke-width="9"`)}${an('lat',L(200,152,'?',92,Y))}${T(136,84,'A',20,W)}${T(268,90,'B',20,W)}${T(134,172,'C',20,W)}${T(268,172,'D',20,W)}<path d="M120 188l-20 64M280 188l20 64" stroke-width="7"/>`+per(52,288,{c:B,t:'mono',m:'neutro',ar:[16,-66]})+per(350,288,{c:R,cl:'bob',al:[-26,-104]})+per(200,294,{c:P,t:'largo',m:'neutro',z:.85});
E.meta=()=>cielo()+nubes+suelo()+`<path d="M70 252V92M330 252V92" stroke-width="9"/>${re(58,64,284,40,R,8)}${L(200,93,'¡META!',28,W)}${Array.from({length:12},(_,i)=>ci(40+i*29,40+(i%3)*8,5,[R,B,Y,VE][i%4],'stroke-width="2"')).join('')}`+g(200,186,an('lat',`<path d="M-24-34h48q0 42-24 48-24-6-24-48z" fill="${Y}"/><path d="M-24-28q-20 0-12 20 6 8 18 8M24-28q20 0 12 20-6 8-18 8" fill="none" stroke-width="5"/><path d="M0 14v16" stroke-width="8"/>${re(-20,30,40,12,M,3)}`),1.2)+per(108,290,{c:B,cl:'salta',al:[-24,-104],ar:[24,-104]})+per(292,290,{c:VE,t:'largo',cl:'salta',d:.3,al:[-24,-104],ar:[24,-104]});

const ic1=[g(0,0,engr(14,O)),`${re(-17,-13,34,26,B,4)}${[0,1,2,3,4,5].map(i=>ci(-10+(i%3)*10,-5+Math.floor(i/3)*10,3,Y,'stroke-width="1.5"')).join('')}`,g(0,2,caja(M),.8),`${ci(-6,-6,8,'#d99b6c')}<path d="M-19 15q0-14 13-14t13 14z" fill="${B}"/><path d="M8-14h12v12h-7l-5 5z" fill="${W}"/>`,`${re(-9,-12,18,28,'#d9efff',4)}${re(-5,-19,10,7,V,1)}<path d="M-4 6q8-2 8-12-9 0-8 12z" fill="${VE}" stroke-width="2"/>`];
// ---------- mapa sesión + diapositiva → escena ----------
const MAPA={1:{intro:['mercado',{t:'Sesión 1: ¡empezamos!'}],q:['pausa'],fin:['meta'],
 2:['proceso'],3:['publicidad'],4:['intercambio'],5:['hambre'],6:['balanza'],7:['tres'],8:['cafeteria'],9:['polos'],10:['linea'],11:['fabrica'],12:['aparato'],13:['vendedor'],14:['escucha'],15:['social'],16:['focos'],17:['clasifica',{it:ic1.map(x=>[x])}],18:['hambre',{comida:'sushi',precio:'S/ 35',quien:'Ana',cc:P,pt:'largo'}],19:['aparato',{app:1,simple:1}],20:['cohete'],21:['postres'],22:['libreria'],23:['clasifica',{it:ic1.map(x=>[x]),duda:1}],24:['balanza',{a:['Imagen','Trato'],b:['Precio','Espera'],mejora:'Mejora: reserva por mensaje',ia:1,ib:2,im:3}],25:['verdad'],26:['tarea']}};
const de=(n,q)=>MAPA[n]?.[q.k==='s'?q.x.n:q.k];
// html de la escena de un paso, o vacío si esa sesión todavía no tiene
const html=(n,q)=>{const m=de(n,q);if(!m)return'';return `<svg class="esc" viewBox="0 0 400 300" role="img" aria-label="Escena: ${(q.x?.t||'').replace(/"/g,'')}" stroke="${K}" stroke-width="3" stroke-linejoin="round">${typeof m==='function'?m():E[m[0]](m[1])}</svg>`};
// muestra lo que toca en el paso k; Infinity enseña el estado final
const pon=(t,v)=>{t.textContent=t.dataset.pre+fmt(v,+t.dataset.d)+t.dataset.suf};
const cuenta=t=>{const id=t._id=(t._id||0)+1,v=+t.dataset.v,a=+t.dataset.de,t0=performance.now()+250+(+t.dataset.tr||0),f=n=>{if(t._id!==id)return;const p=Math.min(1,Math.max(0,(n-t0)/1100)),q=1-(1-p)**3;pon(t,p<1?a+(v-a)*q:v);if(p<1)requestAnimationFrame(f)};pon(t,a);requestAnimationFrame(f)};
const paso=(el,k)=>{if(!el)return;el.querySelectorAll('[data-m]').forEach(e=>e.classList.toggle('mo',k>=+e.dataset.m));el.querySelectorAll('[data-c]').forEach(e=>{const c=+e.dataset.c,h=e.dataset.h,ve=c<=k&&(h==null||k<+h),antes=e.classList.contains('ve');e.classList.toggle('ve',ve);e.classList.toggle('ya',c===k);
 if(ve&&(!antes||k===1/0))e.querySelectorAll('[data-v]').forEach(t=>{if(t.closest('[data-c]')!==e)return;if(c===k&&!RQ?.matches)cuenta(t);else{t._id=(t._id||0)+1;pon(t,+t.dataset.v)}})})};
// caja de piezas para los archivos de app/esc
const Z={K,R,B,Y,V,O,P,CR,W,GR,VE,M,NS,g,an,en,T,L,re,ci,pa,per,burger,sushi,cel,moneda,billetera,nube:nub,cara,caja,polo,lupa,hoja,foco,cora,estre,engr,chk,eq,arbol,toldo,tienda,edif,flecha,cart,suelo,cielo,nubes,mesa,signo,chispas,anuncio,vasito,fo,bu,rep,reja,ll,mu,cr,fmt,N,fr,taza,vapor,lap,reloj,cal,camion,auto,moto,bici,sobre,play,dedo,megaf,candado,escudo,diana,dardo,casa,bolsa,carro,zapa,pan,copa,pieza,botella,frasco,mundo,pc,glo,mente,embudo,curva,ejes,panel};
window.ESCENAS={html,paso,de,E,MAPA,Z};
}
