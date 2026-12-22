"""Qué pasa si falta un audio, en modo subtítulos, al cambiar la velocidad, y si se conserva el avance guardado."""
import glob,json
from pathlib import Path
from playwright.sync_api import sync_playwright
ex=sorted(glob.glob(str(Path.home()/'.cache/ms-playwright/chromium-*/chrome-linux*/chrome')))[-1];U='http://127.0.0.1:8123/app/'
VIEJO={"s":{"3":{"v":1,"ex":15.5,"pos":4}},"err":{"1-m-0":2},"g":[],"xp":120,"pref":{"sfx":False,"voz":"auto","vel":1.25,"quiz":True},"up":1}
LEE='''async o=>{Voice.mode=o.m;Voice.rate=o.v;const s=[],t0=performance.now();const L=GUION.lineas(1,GUION.pasos(1)[1]).slice(0,3).map(x=>x.t);const p=Voice.read(L,k=>s.push(k+':'+Voice.src));if(o.para)setTimeout(()=>Voice.stop(),o.para);const r=await p;return{r,s:s.join(' '),ms:Math.round(performance.now()-t0)}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=ex);c=b.new_context(viewport={'width':1280,'height':800});c.add_init_script(f"if(!localStorage.getItem('merca.v1'))localStorage.setItem('merca.v1',{json.dumps(json.dumps(VIEJO))})");pg=c.new_page();err=[];pg.on('pageerror',lambda e:err.append(str(e)))
    pg.goto(U+'#s1');pg.wait_for_selector('.vc');pg.wait_for_timeout(400);pg.click('#b1');pg.wait_for_timeout(300);pg.click('#b1')
    R={'normal 1x':pg.evaluate(LEE,{'m':'auto','v':1}),'1.5x':pg.evaluate(LEE,{'m':'auto','v':1.5}),'detenida':pg.evaluate(LEE,{'m':'auto','v':1,'para':700}),'subtítulos':pg.evaluate(LEE,{'m':'off','v':3}),'tono conservado':pg.evaluate("new Audio().preservesPitch"),'opciones de voz':pg.evaluate("Voice.opciones()")}
    h=pg.evaluate("GUION.clave(GUION.lineas(1,GUION.pasos(1)[1])[1].t)");pg.route(f'**/{h}.mp3',lambda r:r.fulfill(status=404));pg.evaluate("Voice.cache.clear()");R['falta un mp3']=pg.evaluate(LEE,{'m':'auto','v':3})
    s=json.loads(pg.evaluate("localStorage.getItem('merca.v1')"));R['avance previo']={'sesión 3':s['s']['3'],'xp':s['xp'],'errores':s['err'],'vel':s['pref']['vel']}
    pg.unroute(f'**/{h}.mp3');R['excepciones']=err
    for k,v in R.items():print(k,json.dumps(v,ensure_ascii=False))
    b.close()
