"""Reproduce la videoclase de una sesión de principio a fin.
Uso: clase.py SESION ANCHO light|dark VELOCIDAD CARPETA_CAPTURAS [DESDE HASTA]"""
import sys,glob,json,time
from pathlib import Path
from playwright.sync_api import sync_playwright
n,w,tema,vel,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],float(sys.argv[4]),Path(sys.argv[5]); url='http://127.0.0.1:8123/app/'; de,ha=(int(sys.argv[6]),int(sys.argv[7])) if len(sys.argv)>7 else (0,999)
out.mkdir(parents=True,exist_ok=True); ex=sorted(glob.glob(str(Path.home()/'.cache/ms-playwright/chromium-*/chrome-linux*/chrome')))[-1]
HOOK='''()=>{window.LOG={lin:[],boca:[],ov:[],t:[]};const rd=Voice.read.bind(Voice);Voice.read=(L,cb)=>rd(L,k=>{const e={paso:document.querySelector('#seek')?.value,k,src:Voice.src,t:L[k],at:performance.now()};LOG.lin.push(e);cb?.(k)});
setInterval(()=>{const m=document.querySelector('.der .paca [data-p=boca]'),r=ALPACA.de(document.querySelector('.der .paca'));if(r&&Voice.src==='mp3')LOG.boca.push([+Voice.nivel().toFixed(2),+r.c.op.toFixed(2),Voice.hab?1:0]);if(document.documentElement.scrollWidth>innerWidth)LOG.ov.push(document.querySelector('#seek')?.value);
const st=document.querySelector('#stage');if(st)for(const e of st.querySelectorAll('.izq p,.izq h4,.izq li,.izq button,.h'))if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).display!=='inline')LOG.ov.push('corta '+document.querySelector('#seek')?.value+' '+e.className)},120)}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=ex,args=['--autoplay-policy=user-gesture-required'])
    c=b.new_context(viewport={'width':w,'height':844 if w<600 else 800},color_scheme=tema,has_touch=w<600,device_scale_factor=1);pg=c.new_page();err=[]
    pg.on('console',lambda m:m.type in('error','warning') and err.append(m.text+' '+str(m.location.get('url','')))); pg.on('pageerror',lambda e:err.append('EXC '+str(e))); pg.on('requestfailed',lambda r:'blob:' not in r.url and err.append('RED '+r.url+' '+str(r.failure)))
    pg.goto(url+f'#s{n}');pg.wait_for_selector('.vc');pg.evaluate(HOOK);pg.wait_for_timeout(500)
    tot=min(ha,int(pg.get_attribute('#seek','max')));pg.evaluate("i=>{const e=document.querySelector('#seek');e.value=i;e.dispatchEvent(new Event('input'))}",de);pg.wait_for_timeout(1700);pg.evaluate(f'Voice.rate={vel}');pg.click('#b1');t0=time.time();vis={};fin=False;resp=0
    while time.time()-t0<(140 if vel>2 else 700):
        s=pg.evaluate('''()=>{const b=document.querySelector('#seek'),i=+b.value,wt=/Tu turno/.test(document.querySelector('#cc').textContent),now=document.querySelector('.now')?.dataset.l||'';return{i,wt,now,play:document.querySelector('#vc').classList.contains('playing')}}''')
        if s['now']=='p' and s['i'] not in vis or s['now'] in('c1','v1') and (s['i'],'c') not in vis:
            k=s['i'] if s['now']=='p' else (s['i'],'c'); vis[k]=1; pg.screenshot(path=str(out/f"{s['i']:02}{'' if s['now']=='p' else 'c'}.png"))
        if s['wt']:
            resp+=1
            pg.evaluate('''r=>{const o=document.querySelectorAll('#stage .opt'),v=[...document.querySelectorAll('#stage .vq')],a=document.querySelector('#va');if(a)a.click();else if(o.length)o[r%o.length].click();else v.forEach((q,j)=>q.querySelector('button[data-v="'+(j%2)+'"]').click())}''',resp)
            pg.wait_for_timeout(350);pg.screenshot(path=str(out/f"{s['i']:02}r.png"))
            if pg.query_selector('#stage .bub .lnk'):
                pg.wait_for_function('!Voice.hab&&!Voice.res',timeout=60000);pg.click('#stage .bub .lnk')
        if s['i']>tot or s['i']==tot and not s['play'] and not s['wt'] and tot==int(pg.get_attribute('#seek','max')): fin=True;break
        pg.wait_for_timeout(60)
    L=pg.evaluate('LOG');pasos={int(x['paso']) for x in L['lin']};B=L['boca'];hab=[x for x in B if x[2]]
    r={'config':f'{w}px {tema} x{vel}','terminó':fin,'segundos':round(time.time()-t0),'pasos':f'{len([x for x in pasos if de<=x<=tot])} de {tot-de+1}','líneas':len(L['lin']),'sin mp3':[x['t'][:60] for x in L['lin'] if x['src']!='mp3'],'errores':sorted(set(err)),'desborde':sorted(set(map(str,L['ov']))),'boca abierta hablando':round(sum(x[1]>.12 for x in hab)/max(1,len(hab)),2),'boca max':max([x[1] for x in hab] or [0])}
    if vel<=2:
        import statistics as st
        xs,ys=[x[0] for x in hab],[x[1] for x in hab];r['correlación volumen-boca']=round(st.correlation(xs,ys),2);r['volumen máximo']=max(xs)
    print(json.dumps(r,ensure_ascii=False,indent=1));b.close()
