// Efectos de sonido, música de fondo y narración
{
let ac,mu=null;const on=k=>window.PREF?.[k]!==false;
const ctx=()=>{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};
const tone=(f,t,d,ty='sine',v=.16,to)=>{const c=ctx(),o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.05)};
const wrap=f=>()=>{if(!on('sfx'))return;try{f()}catch{}};
window.SFX={pop:wrap(()=>tone(520,0,.09,'triangle',.14,760)),ok:wrap(()=>{tone(659,0,.13,'triangle');tone(880,.09,.13,'triangle');tone(1319,.18,.25,'triangle')}),no:wrap(()=>{tone(240,0,.18,'square',.06,170);tone(170,.14,.26,'square',.06,110)}),whoosh:wrap(()=>tone(180,0,.22,'sine',.12,620)),card:wrap(()=>tone(740,0,.06,'sine',.05)),win:wrap(()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,i*.11,.3,'triangle',.15))),tick:wrap(()=>tone(1000,0,.04,'square',.03)),flip:wrap(()=>tone(380,0,.1,'triangle',.1,560))};
// melodía suave en escala pentatónica
const N=[220,261.6,293.7,329.6,392,440,523.3];let st=3,k=0;
window.Music={get on(){return !!mu},toggle(){if(mu){clearInterval(mu);mu=null;return false}ctx();mu=setInterval(()=>{try{if(document.hidden)return;k++;if(k%8===1)tone(N[[0,1,2,0][(k>>3)%4]]/2,0,2.6,'sine',.05);if(Math.random()<.68){st=Math.max(0,Math.min(6,st+[-2,-1,-1,1,1,2][Math.random()*6|0]));tone(N[st],0,.7,'triangle',.028)}}catch{}},330);return true}};
// Texto en palabras para leerlo en voz alta. Los MP3 se generan con esta misma función: si cambia, hay que regenerarlos.
const LET={A:'a',B:'be',C:'ce',D:'de',E:'e',F:'efe',G:'ge',H:'hache',I:'i',J:'jota',K:'ka',L:'ele',M:'eme',N:'ene',O:'o',P:'pe',Q:'cu',R:'erre',S:'ese',T:'te',U:'u',V:'uve',W:'doble uve',X:'equis',Y:'ye',Z:'zeta'};
const SIG={KPI:'ka pe i',CTR:'ce te erre',ROAS:'róas',CPC:'ce pe ce',CPL:'ce pe ele',CAC:'ce a ce',CTA:'ce te a',CSAT:'ce sat',CRM:'ce erre eme',STP:'ese te pe',MVP:'eme uve pe',ERP:'e erre pe',EPP:'e pe pe',UX:'u equis',ROI:'roi',SEO:'seo',SEM:'sem',B2B:'bi tu bi',B2C:'bi tu ci',C2C:'ci tu ci',D2C:'di tu ci',FODA:'foda',SMART:'esmart',AIDA:'aída',PESTEL:'pestél',POEM:'póem',CIM:'cim',INEI:'inéi',APA:'apa',PUCP:'pucp',CAPECE:'capece'};
const W='[\\p{L}\\d]',word=(x,f='gu')=>new RegExp(`(?<!${W})(?:${x})(?!${W})`,f);
const reSig=word(Object.keys(SIG).join('|'),'giu'),reCap=word('\\p{Lu}{2,}');
const soles=(m,n,mill)=>{n=n.replace(/,(?=\d{3})/g,'');if(mill)return `${n} ${mill} de soles`;let [a,b='']=n.split(/[.,]/);b=b?+b.padEnd(2,'0').slice(0,2):0;const c=b?`${b} céntimos`:'';if(+a===0&&b)return c;return `${+a===1?'un sol':a+' soles'}${b?' con '+c:''}`};
// números en palabras: 1200 → mil doscientos, 3.85 → tres punto ochenta y cinco
const U='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '),DZ=',,,treinta,cuarenta,cincuenta,sesenta,setenta,ochenta,noventa'.split(','),CT=',ciento,doscientos,trescientos,cuatrocientos,quinientos,seiscientos,setecientos,ochocientos,novecientos'.split(',');
const apo=x=>x.replace(/veintiuno$/,'veintiún').replace(/uno$/,'un');
const ent=n=>n<30?U[n]:n<100?DZ[n/10|0]+(n%10?' y '+U[n%10]:''):n===100?'cien':n<1e3?CT[n/100|0]+(n%100?' '+ent(n%100):''):n<1e6?(n<2e3?'mil':apo(ent(n/1e3|0))+' mil')+(n%1e3?' '+ent(n%1e3):''):(n<2e6?'un millón':apo(ent(n/1e6|0))+' millones')+(n%1e6?' '+ent(n%1e6):'');
const NOSUS=/^(entre|para|como|con|por|del|más|menos|hasta|cada|que|hay|son|punto)$/,MASC=/^(días?|problemas?|programas?|sistemas?|temas?|idiomas?|mapas?)$/;
const cifras=t=>t.replace(/(?<![\p{L}\d.,])(\d+)(?:([.,])(\d+))?(?![\d\p{L}])(?=( \p{Ll}+)?)/gu,(m,a,p,d,w='')=>{w=w.trim();let x=ent(+a);if(d)return `${x} ${p==='.'?'punto':'coma'} ${d.match(/^0*/)[0].split('').map(()=>'cero ').join('')}${+d?ent(+d.replace(/^0+/,'')):''}`.replace(/cero $/,'cero').trim();
 if(w.length>2&&!NOSUS.test(w)){const f=/(as|a|iones|ión|dades|dad)$/.test(w)&&!MASC.test(w);if(f)x=x.replace(/cientos/g,'cientas').replace(/quinientos/g,'quinientas').replace(/uno$/,'una');else x=apo(x)}return x});
window.say=t=>cifras(String(t).replace(/<[^>]+>/g,'')
 .replace(/S\/\s?(\d[\d.,]*\d|\d)(?:\s(mill(?:ón|ones)|mil)(?![\p{L}]))?/gu,(m,n,x)=>x==='mil'?`${n} mil soles`:soles(m,n,x)).replace(/S\/(?=[\s).,]|$)/g,'soles')
 .replace(/(\d),(?=\d{3}(?!\d))/g,'$1').replace(/(\d) M (?=\p{L})/gu,'$1 millones de ').replace(/(^|[^\d.])\.(?=\d)/g,'$10.')
 .replace(/\bRR\. ?PP\.?/g,'relaciones públicas').replace(/\b4P\b/g,'cuatro pes').replace(/24\/7/g,'veinticuatro siete').replace(/N\.º/g,'número').replace(/(\d+)\/(\d+)\/(\d+)/g,'$1, $2 y $3').replace(/\bA\/B\b/g,'a be').replace(/(\d+):00 p\. m\./g,(m,h)=>h+' de la tarde').replace(/(\d+):(\d\d) p\. m\./g,'$1 y $2 de la tarde').replace(/(\d+):00/g,'$1').replace(/(\d) h(?!\p{L})/gu,'$1 horas').replace(/(\d) s(?!\p{L})/gu,'$1 segundos').replace(/(\d) ml(?!\p{L})/gu,'$1 mililitros').replace(/\((\d),(\d)\)/g,'($1, $2)').replace(/(\d+ \p{L}+)\s\/\s(?=\d)/gu,'$1 entre ').replace(/(\d)\s?\/\s?\(/g,'$1 entre (').replace(/(^|[:;,.·(] ?|justificadas |Calificar )(\d+–\d+)(?! ?:)/g,'$1de $2')
 .replace(word('FO|DO|FA|DA'),m=>[...m].map(c=>LET[c]).join(' ')).replace(word('IA'),'i a').replace(reSig,m=>SIG[m.toUpperCase()])
 .replace(word('\\p{Lu}(?:-\\p{Lu})+'),m=>m.split('-').map(c=>LET[c]||c).join(', ')).replace(word('([A-Z])\\/([A-Z])'),(m,a,b)=>`${LET[a]} y ${LET[b]}`)
 .replace(reCap,m=>m.toLowerCase())
 .replace(/\/(semana|mes|año|día|hora|cliente|unidad)(?!\p{L})/gu,' por $1').replace(/y\/o/g,'y o').replace(/(\d)\/5(?!\d|\s*[=×])/g,'$1 de 5')
 .replace(/(?<![\d.,])\d(?:,\d){2,}(?![\d.])/g,m=>m.replace(/,/g,', '))
 .replace(/→/g,', ').replace(/↔/g,' y ').replace(/•/g,', ').replace(/≠/g,' no es igual a ').replace(/≈/g,' es similar a ').replace(/≥/g,' mayor o igual a ').replace(/×/g,' por ').replace(/÷/g,' entre ').replace(/−/g,' menos ').replace(/=/g,' es igual a ').replace(/\+/g,' más ').replace(/%/g,' por ciento').replace(/·/g,', ').replace(/\bvs\.?/g,'versus').replace(/(\d)–(\d)/g,'$1 a $2').replace(/(\d)\s?\/\s?(\d)/g,'$1 entre $2').replace(/\)\s?\/\s?(?=[\d(])/g,') entre ').replace(/(es igual a [^.;]*?)\s?\/\s?/g,'$1 entre ').replace(/\s?\/\s?/g,' o ').replace(/ o (?=h?o)/gi,' u ').replace(/–/g,' ').replace(word('min'),'minutos').replace(/ > /g,' mayor que ').replace(/ < /g,' menor que ').replace(/[«»“”|\[\]]/g,'')
 .replace(/\s+/g,' ').replace(/ ([,.;:])/g,'$1').replace(/([:;,.¿¡]),/g,'$1').replace(/^[,\s]+/,'').trim());
// ---------- narración ----------
// Orden: MP3 de Paca → voz de Claude (solo dentro de claude.ai) → voz del navegador → subtítulos
let an,buf,els=[];
const salida=()=>{const c=ctx();if(!an){an=c.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.35;buf=new Float32Array(an.fftSize);an.connect(c.destination)}return c};
const nuevoAudio=()=>{const a=new Audio();a.preservesPitch=a.webkitPreservesPitch=true;try{salida().createMediaElementSource(a).connect(an)}catch{}return a};
const V=window.Voice={mode:'auto',rate:1,tok:0,tts:null,bad:false,src:'',ready:null,man:null,cache:new Map(),faltan:0,
 init(){this.ready=(async()=>{try{const r=await fetch('audio/manifest.json');if(r.ok)this.man=await r.json()}catch{}if(!this.man)try{const t=await window.claude?.use?.('tts');if(t)this.tts=t}catch{}})();try{speechSynthesis.getVoices()}catch{}},
 es(){try{const v=speechSynthesis.getVoices();return v.find(x=>/^es[-_](PE|MX|US|419|CO)/i.test(x.lang))||v.find(x=>/^es/i.test(x.lang))||null}catch{return null}},
 // opciones que de verdad funcionan en este equipo
 opciones(){return[...(this.man?[['auto','Camila']]:this.tts?[['auto','Voz de Claude']]:this.es()?[]:[['auto','Automática']]),...(this.es()?[['nav','Voz del navegador']]:[]),['off','Solo subtítulos']]},
 // volumen de 0 a 1 en este instante: mueve la boca de Paca
 nivel(){if(!this.hab)return 0;if(this.src==='mp3'&&an){an.getFloatTimeDomainData(buf);let s=0;for(const x of buf)s+=x*x;return Math.min(1,Math.sqrt(s/buf.length)*6.5)}if(this.src==='sub')return 0;const t=performance.now()/1e3;return Math.max(0,.45*Math.sin(t*17)+.3*Math.sin(t*7.3)+.15)},
 stop(){this.tok++;this.hab=false;els.forEach(a=>a.pause());try{this.tts?.stop()}catch{}try{speechSynthesis.cancel()}catch{}clearTimeout(this.tm);clearInterval(this.iv);this.res?.(false);this.res=null},
 pide(t){const h=GUION.clave(t),m=this.man?.lineas[h];if(!m)return null;if(this.cache.has(h)){const v=this.cache.get(h);this.cache.delete(h);this.cache.set(h,v)}else{this.cache.set(h,fetch(`audio/${h}.mp3`).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>({url:URL.createObjectURL(b),m})).catch(()=>{this.cache.delete(h);return null}));if(this.cache.size>14){const k=this.cache.keys().next().value,v=this.cache.get(k);this.cache.delete(k);v.then(x=>x&&URL.revokeObjectURL(x.url))}}return this.cache.get(h)},
 // true si sonó entera, false si falló, null si se detuvo
 async mp3(p,tok){const x=await p;if(tok!==this.tok)return null;if(!x)return false;try{salida()}catch{}
  const a=els[0]??=nuevoAudio();a.src=x.url;a.defaultPlaybackRate=a.playbackRate=this.rate;return new Promise(res=>{const fin=v=>{clearInterval(this.iv);this.hab=false;a.onended=a.onerror=null;this.res=null;res(v)};this.res=()=>fin(null);a.onended=()=>fin(true);a.onerror=()=>fin(false);
   a.play().then(()=>{if(tok!==this.tok)return;this.hab=true;this.iv=setInterval(()=>{if(a.currentTime>=x.m.f+.1){a.pause();fin(true)}},25)}).catch(()=>tok===this.tok?fin(false):0)})},
 nav(t){const v=this.es();return new Promise(res=>{const u=new SpeechSynthesisUtterance(say(t)||'.');u.voice=v;u.lang=v.lang;u.rate=this.rate*1.02;let began=false;const fin=x=>{clearTimeout(this.tm);this.hab=false;this.res=null;res(x)};this.res=()=>fin(null);u.onstart=()=>{began=true;this.hab=true};u.onend=()=>fin(true);u.onerror=()=>fin(false);speechSynthesis.speak(u);this.tm=setTimeout(()=>{if(!began&&!speechSynthesis.speaking)fin(false)},3500)})},
 espera(ms){return new Promise(r=>{this.res=r;this.tm=setTimeout(()=>{this.res=null;r(true)},ms)})},
 // lee las líneas en orden y llama a cb(n) al empezar cada una; devuelve true si terminó y false si se detuvo
 async read(lines,cb){this.stop();const tok=this.tok,live=()=>tok===this.tok;let i=0,navMal=false;this.faltan=0;
  if(this.mode==='auto')await Promise.race([this.ready,new Promise(r=>setTimeout(r,2500))]);if(!live())return false;
  if(this.mode==='auto'&&!this.man&&this.tts&&!this.bad){this.src='claude';let off;try{off=this.tts.onLine?.(e=>{if(!live())return;const n=+(e.id??e.line);if(n>=0){i=n;this.hab=true;cb?.(n)}});await this.tts.speak(lines.map((x,n)=>({text:say(x)||'.',id:String(n),language:'es',rate:this.rate})));if(typeof off==='function')off();if(live())this.hab=false;return live()}catch(e){if(typeof off==='function')off();if(!live())return false;if(/stop|cancel|abort|replac/i.test((e?.code||'')+''))return false;this.bad=true}}
  for(;i<lines.length;i++){if(!live())return false;let ok=false;
   const p=this.mode==='auto'?this.pide(lines[i]):null;if(this.mode==='auto'&&lines[i+1]!=null)this.pide(lines[i+1]);
   if(p){this.src='mp3';cb?.(i);ok=await this.mp3(p,tok);if(!live())return false}
   if(!ok){if(this.mode==='auto')this.faltan++;if(this.mode!=='off'&&!navMal&&this.es()){this.src='nav';cb?.(i);ok=await this.nav(lines[i]);if(!live())return false;navMal=!ok}}
   if(!ok){this.src='sub';cb?.(i);await this.espera((650+say(lines[i]).split(' ').length*300)/this.rate);if(!live())return false}
   if(i<lines.length-1){await this.espera(230/this.rate);if(!live())return false}}
  return live()}};
}
