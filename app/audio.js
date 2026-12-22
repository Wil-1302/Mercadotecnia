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
// Texto en palabras para leerlo en voz alta
window.say=t=>String(t).replace(/<[^>]+>/g,'').replace(/S\/\s?([\d.,]*\d)/g,(m,n)=>n.replace(/,(?=\d{3})/g,'')+' soles').replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/→/g,', ').replace(/≠/g,' no es igual a ').replace(/≈/g,' es similar a ').replace(/≥/g,' mayor o igual a ').replace(/×/g,' por ').replace(/÷/g,' entre ').replace(/−/g,' menos ').replace(/=/g,' es igual a ').replace(/\+/g,' más ').replace(/%/g,' por ciento').replace(/·/g,', ').replace(/\bvs\.?/g,'versus').replace(/(\d)–(\d)/g,'$1 a $2').replace(/(\d)\s?\/\s?(\d)/g,'$1 entre $2').replace(/\s\/\s|\//g,' o ').replace(/\bmin\b/g,'minutos').replace(/ > /g,' mayor que ').replace(/ < /g,' menor que ').replace(/[«»“”|\[\]]/g,'').replace(/\s+/g,' ').trim();
const V=window.Voice={mode:'auto',rate:1,tok:0,tts:null,bad:false,src:'',ready:null,
 init(){this.ready=(async()=>{try{const t=await window.claude?.use?.('tts');if(t){this.tts=t}}catch{}})();try{speechSynthesis.getVoices()}catch{}},
 es(){try{const v=speechSynthesis.getVoices();return v.find(x=>/^es[-_](PE|MX|US|419|CO)/i.test(x.lang))||v.find(x=>/^es/i.test(x.lang))||null}catch{return null}},
 stop(){this.tok++;try{this.tts?.stop()}catch{}try{speechSynthesis.cancel()}catch{}clearTimeout(this.tm);this.res?.(false);this.res=null},
 // lee las líneas en orden; devuelve true si terminó y false si se detuvo
 async read(lines,cb){this.stop();const tok=this.tok;let i=0;const live=()=>tok===this.tok;
  if(this.mode==='auto'&&!this.bad){if(!this.tts)await Promise.race([this.ready,new Promise(r=>setTimeout(r,2500))]);if(!live())return false;
   if(this.tts){this.src='claude';let off;try{off=this.tts.onLine?.(e=>{if(!live())return;const n=+(e.id??e.line);if(n>=0){i=n;cb?.(n)}});await this.tts.speak(lines.map((x,n)=>({text:say(x)||'.',id:String(n),language:'es',rate:this.rate})));if(typeof off==='function')off();return live()}catch(e){if(typeof off==='function')off();if(!live())return false;if(/stop|cancel|abort|replac/i.test((e?.code||'')+''))return false;this.bad=true}}}
  if(this.mode!=='off'&&this.es()){this.src='nav';const v=this.es();for(;i<lines.length;i++){if(!live())return false;cb?.(i);const ok=await new Promise(res=>{const u=new SpeechSynthesisUtterance(say(lines[i])||'.');u.voice=v;u.lang=v.lang;u.rate=this.rate*1.02;let began=false;this.res=()=>res(null);u.onstart=()=>began=true;u.onend=()=>res(true);u.onerror=()=>res(false);speechSynthesis.speak(u);this.tm=setTimeout(()=>{if(!began&&!speechSynthesis.speaking)res(false)},3500)});clearTimeout(this.tm);if(!live())return false;if(!ok)break}if(i>=lines.length)return true}
  this.src='sub';for(;i<lines.length;i++){if(!live())return false;cb?.(i);await new Promise(r=>{this.res=r;this.tm=setTimeout(r,(650+say(lines[i]).split(' ').length*300)/this.rate)})}return live()}};
}
