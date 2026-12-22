"""Examen (con corrección y simulacro), juegos, tarjetas, portada y movimiento reducido. Uso: resto.py ANCHO light|dark CAPTURAS [reducido]"""
import sys,glob,json
from pathlib import Path
from playwright.sync_api import sync_playwright
w,tema,out=int(sys.argv[1]),sys.argv[2],Path(sys.argv[3]);red=len(sys.argv)>4;out.mkdir(parents=True,exist_ok=True)
ex=sorted(glob.glob(str(Path.home()/'.cache/ms-playwright/chromium-*/chrome-linux*/chrome')))[-1];U='http://127.0.0.1:8123/app/'
RESP='''()=>{const q=APP.EX.qs[APP.EX.i],mal=APP.EX.i%4==3;if(q.t=='m'||q.t=='v'){const r=mal?(q.t=='m'?(q.a+1)%4:1-q.a):q.a;document.querySelector('.opt[data-r="'+r+'"]').click()}else{const e=document.querySelector('#resp');e.value=mal?'zzz':(q.t=='f'?q.a[0]:q.a);e.dispatchEvent(new Event('input'))}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=ex);c=b.new_context(viewport={'width':w,'height':844 if w<600 else 800},color_scheme=tema,reduced_motion='reduce' if red else 'no-preference');pg=c.new_page();err=[];ov=[];R={'config':f'{w} {tema} {"reducido" if red else ""}'}
    pg.on('console',lambda m:m.type in('error','warning') and err.append(m.text+str(m.location.get('url',''))));pg.on('pageerror',lambda e:err.append('EXC '+str(e)))
    def foto(n): 
        pg.wait_for_timeout(450);pg.screenshot(path=str(out/f'{n}.png'));
        if pg.evaluate('document.documentElement.scrollWidth>innerWidth'):ov.append(n)
    pg.goto(U);pg.wait_for_selector('.stall');pg.evaluate("window.ORI=[];{const f=Voice.mp3.bind(Voice);Voice.mp3=(...a)=>{ORI.push('mp3');return f(...a)};const g=Voice.nav.bind(Voice);Voice.nav=t=>{ORI.push('nav '+t);return g(t)}};0");foto('portada')
    if red:
        pg.goto(U+'#s1');pg.wait_for_selector('.vc');pg.wait_for_timeout(400);a=pg.eval_on_selector('.der .paca','e=>e.innerHTML');pg.wait_for_timeout(900);R['Paca quieta']=a==pg.eval_on_selector('.der .paca','e=>e.innerHTML');R['animaciones activas']=pg.evaluate('document.getAnimations().length');foto('reducido')
    else:
        pg.goto(U+'#s1-examen');pg.click('#e2');pg.wait_for_selector('.exam')
        for i in range(20):
            pg.evaluate(RESP);
            if i==0:foto('ex0')
            pg.click('#chk');
            if i in(0,3):foto(f'ex{i}r')
            pg.click('#chk')
        pg.wait_for_timeout(2500);foto('resultado');R['nota práctica']=pg.inner_text('.nota b')
        pg.goto(U+'#s1-examen');pg.click('#e1');pg.wait_for_selector('.exam')
        for i in range(20):
            pg.evaluate(RESP);pg.click('#nx') if i<19 else pg.click('#fin')
        pg.click('#yes');pg.wait_for_timeout(2500);R['nota simulacro']=pg.inner_text('.nota b')
        pg.goto(U+'#s1-laboratorio');pg.wait_for_selector('.lab');foto('lab')
        n=pg.evaluate('''async()=>{const l=[...document.querySelectorAll('.lab')].find(x=>x.querySelector('.prs')),z=ms=>new Promise(r=>setTimeout(r,ms));let vio=0;l.scrollIntoView();for(let v=0;v<30;v++){const t=[...l.querySelectorAll('[data-t]:not(:disabled)')][0];if(!t)break;t.click();const d=[...l.querySelectorAll('[data-d]')].find(x=>x.dataset.d===t.dataset.t);d.click();await z(60);if(document.querySelector('.asoma'))vio++}return vio}''');R['Paca se asomó en el juego (veces)']=n;foto('juego')
        pg.goto(U+'#s1-tarjetas')
        for i in range(13):pg.click('#vl');pg.click('#n1')
        foto('tarjetas')
        for h in('s1-ejercicios','s1-apuntes','general','formulas','buscar','s2','s9','s16'):pg.goto(U+'#'+h);foto(h)
        R['claves']=pg.evaluate('Object.keys(localStorage)');R['voces usadas']=sorted(set(pg.evaluate('ORI')))
    R['desborde']=ov;R['errores']=sorted(set(err));print(json.dumps(R,ensure_ascii=False));b.close()
