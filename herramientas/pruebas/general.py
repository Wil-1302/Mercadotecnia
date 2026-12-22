"""Rinde un simulacro general completo (40 preguntas) acertando 30 a propósito, y comprueba nota, historial y errores guardados.
Uso: general.py ANCHO light|dark SIMULACRO(1-5) sim|pra CAPTURAS"""
import sys,glob,json
from pathlib import Path
from playwright.sync_api import sync_playwright
w,tema,k,modo,out=int(sys.argv[1]),sys.argv[2],sys.argv[3],sys.argv[4],Path(sys.argv[5]);out.mkdir(parents=True,exist_ok=True)
ex=sorted(glob.glob(str(Path.home()/'.cache/ms-playwright/chromium-*/chrome-linux*/chrome')))[-1]
RESP='''()=>{const q=APP.EX.qs[APP.EX.i],mal=APP.EX.i%4==3;if(q.t=='m'||q.t=='v'){const r=mal?(q.t=='m'?(q.a+1)%4:1-q.a):q.a;document.querySelector('.opt[data-r="'+r+'"]').click()}else{const e=document.querySelector('#resp');e.value=mal?'zzz':(q.t=='f'?q.a[0]:q.a);e.dispatchEvent(new Event('input'))}return q.t}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=ex);pg=b.new_context(viewport={'width':w,'height':844 if w<600 else 800},color_scheme=tema).new_page();err=[];ov=0;tipos={}
    pg.on('console',lambda m:m.type in('error','warning') and err.append(m.text));pg.on('pageerror',lambda e:err.append('EXC '+str(e)))
    pg.goto('http://127.0.0.1:8123/app/#general');pg.click(f'.sims button[data-k="{k}"][data-m="{modo}"]');pg.wait_for_selector('.exam');n=pg.evaluate('APP.EX.qs.length')
    for i in range(n):
        t=pg.evaluate(RESP);tipos[t]=tipos.get(t,0)+1;ov+=pg.evaluate('document.documentElement.scrollWidth>innerWidth')
        if i in(0,n//2):pg.screenshot(path=str(out/f'gen{i}.png'))
        if modo=='pra':pg.click('#chk');pg.click('#chk')
        else:pg.click('#nx') if i<n-1 else pg.click('#fin')
    if modo=='sim':pg.click('#yes')
    pg.wait_for_selector('.nota b');pg.wait_for_timeout(2500);pg.screenshot(path=str(out/'gen-nota.png'),full_page=True)
    r={'config':f'{w} {tema} simulacro {k} {modo}','preguntas':n,'tipos':tipos,'nota':pg.inner_text('.nota b'),'claves':pg.evaluate('Object.keys(localStorage)')}
    pg.goto('http://127.0.0.1:8123/app/#general');pg.wait_for_selector('.sims');r['portada']=pg.inner_text(f'.sims>div:nth-child({k}) span');r['mis errores']=pg.evaluate("Object.keys(JSON.parse(localStorage['merca.v1']).err).length")
    r['pantallas con desborde']=ov;r['errores']=err;print(json.dumps(r,ensure_ascii=False));b.close()
