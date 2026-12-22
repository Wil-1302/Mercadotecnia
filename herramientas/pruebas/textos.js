// Revisa paca.js: que no falte ninguna diapositiva, que los números coincidan con la diapositiva y que no se repita jerga ni bromas
const w=require('../cargar.js'),{S,SLIDES,PACA}=w,J=/(?<![\p{L}])(causa|pata|al toque|bacán|chévere|chamba|jama|misi[oa]|luquitas?|luca|palta|piña|yapa|caserit[oa]|tranqui|asu mare|pe(?=[.!,?]))(?![\p{L}])/giu;
let m=0;const av=(...a)=>{m++;console.log(...a)},gr=new Map();
for(const n of Object.keys(PACA).filter(x=>+x)){const P=PACA[n];let ant=[];if(!P.inicio||!P.cierre)av(n,'sin inicio o cierre');
 for(const x of SLIDES[n]){const t=P.d[x.n]?.[0];if(!t){av(n,x.n,'FALTA');continue}
  const j=[...new Set((t.match(J)||[]).map(z=>z.toLowerCase()))],r=j.filter(z=>ant.includes(z));if(r.length)av(n,x.n,'jerga seguida:',r.join());ant=j;
  const src=JSON.stringify(x)+(x.vf?JSON.stringify(S[n].vf[x.n]):'')+(S[n].tip[x.n]||'');for(const q of t.match(/\d[\d.,]*\d|\d/g)||[])if(!src.replace(/,(?=\d{3})/g,'').includes(q.replace(/,(?=\d{3})/g,'')))av(n,x.n,'número que no está en la diapositiva:',q);
  const a=S[n].ans?.[x.n];if(a){const A=a.toLowerCase().match(/[\p{L}\d]+/gu)||[],Tn=' '+(t.toLowerCase().match(/[\p{L}\d]+/gu)||[]).join(' ')+' ',X=' '+(src.toLowerCase().match(/[\p{L}\d]+/gu)||[]).join(' ')+' ';for(let i=0;i<A.length-3;i++){const f=' '+A.slice(i,i+4).join(' ')+' ';if(Tn.includes(f)&&!X.includes(f)){av(n,x.n,'¿sopla la respuesta?',f);break}}}
  if(t.split(' ').length>75)av(n,x.n,'muy largo');
  const W=(t.toLowerCase().match(/[\p{L}\d]+/gu)||[]);for(let i=0;i<W.length-4;i++){const f=W.slice(i,i+5).join(' ');const o=gr.get(f);if(o&&o!==`${n}-${x.n}`&&o.split('-')[0]!==n)av(`repite «${f}»`,o,`${n}-${x.n}`);gr.set(f,`${n}-${x.n}`)}}}
console.log('avisos:',m);
