// Guion de la videoclase: qué se narra, en qué orden y con qué audio.
// Lo usan la página y el generador de audios; así la voz, el globo y los subtítulos siempre dicen lo mismo.
{
const KEEP=/^(KPI|B2B|B2C|C2C|D2C|FODA|PESTEL|SMART|CTA|4P|SEO|SEM|CRM|AIDA|P\/E|S\/T|E\/L|FO|DO|FA|DA|S:|T:|P:|FAQ|[A-Z0-9])$/;
const cap=h=>{if(!h||h!==h.toUpperCase())return h;const w=h.split(' ').map((x,i,a)=>KEEP.test(x)&&!(/^[YOEAU]$/.test(x)&&i>0&&i<a.length-1)?x:x.toLowerCase());let r=w.join(' ').replace(/mercado libre/,'Mercado Libre').replace(/netflix/,'Netflix');return r.replace(/[a-záéíóúñ]/i,x=>x.toUpperCase())};
// hash del texto hablado: da nombre al MP3
const hash=t=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of t){const k=c.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return (b>>>0).toString(16).padStart(8,'0')+(a>>>0).toString(16).padStart(8,'0')};
const pasos=n=>{const s=S[n],L=SLIDES[n],q=[{k:'intro'}];s.ch.forEach((c,ci)=>{const to=s.ch[ci+1]?.[0]??999;L.filter(x=>x.n>=c[0]&&x.n<to).forEach(x=>q.push({k:'s',x,ci}));q.push({k:'q',ci,id:`${n}-m-${Math.min(s.mc.length-1,Math.floor((ci+.5)/s.ch.length*s.mc.length))}`})});q.push({k:'fin'});return q};
// lo que dice Paca en una diapositiva: [frase, gesto]; si falta, el tip original
const paca=(n,d)=>PACA[n]?.d?.[d]||(S[n].tip[d]?[S[n].tip[d],'senalar']:null);
const punto=t=>t.replace(/[.:]$/,'')+(/[?!]$/.test(t)?'':'.');
const ficha=t=>t.replace(/ \((sesión \d+|precio)\)/,'');
// líneas de un paso: r es el papel del elemento en pantalla (h título, k entrada, c0… tarjetas, b idea clave, p Paca)
const lineas=(n,q,fr)=>{const s=S[n],P=PACA[n]||{},gist=s.gist.map((t,i)=>({r:'g'+i,t}));
 if(q.k==='intro')return[{r:'h',t:`Sesión ${n}. ${punto(s.t)}`},{r:'p',t:P.inicio?.[0]||'Hola, soy Paca. Te cuento lo esencial antes de empezar.',g:P.inicio?.[1]||'saludar'},...gist];
 if(q.k==='fin')return[{r:'m',t:'Para recordar. '+s.mn},...gist,...(P.cierre?[{r:'p',t:P.cierre[0],g:P.cierre[1]}]:[])];
 if(q.k==='q')return[{r:'p',t:fr[0],g:fr[1]},{r:'q',t:s.mc[+q.id.split('-')[2]][0],g:'pensar'}];
 const x=q.x,p=paca(n,x.n),h={r:'h',t:punto(x.t)},pl=p?[{r:'p',t:p[0],g:p[1]}]:[];
 if(x.vf)return[h,...pl,...s.vf[x.n].map((z,i)=>({r:'v'+i,t:z[0]}))];
 return[h,...(x.k?[{r:'k',t:x.k}]:[]),...x.c.map(([a,b],i)=>({r:'c'+i,t:(a&&!/^\d$/.test(a)?cap(a)+(b?': ':''):'')+b})),...(x.b?[{r:'b',t:x.b}]:[]),...pl]};
const RM='Respuesta modelo.',nota=(k,n)=>`Acertaste ${k} de ${n}.`;
// todos los textos que puede narrar una sesión; la 0 son las reacciones, comunes a todas
const todas=n=>{if(!+n)return[...Object.values(PACA.frases).flat().map(x=>x[0]),RM];const s=S[n],o=[];
 for(const q of pasos(n)){lineas(n,q,PACA.frases.pausa[0]).forEach(l=>l.r==='p'&&q.k==='q'||o.push(l.t));if(q.k==='q')o.push(s.mc[+q.id.split('-')[2]][2]);const d=q.x?.n;if(d&&s.ans?.[d])o.push(s.ans[d]);if(q.x?.vf){const v=s.vf[d].length;for(let k=0;k<=v;k++)o.push(nota(k,v))}if(d&&PACA[n]?.despues?.[d])o.push(PACA[n].despues[d][0])}
 s.fc.forEach(c=>o.push(ficha(c[0]),c[1]));return o};
const ult={};const frase=k=>{const a=PACA.frases[k];let i;do i=Math.random()*a.length|0;while(a.length>1&&i===ult[k]);ult[k]=i;return a[i]};
window.GUION={cap,hash,pasos,lineas,todas,frase,ficha,RM,nota,clave:t=>hash(say(t)||'.')};
}
