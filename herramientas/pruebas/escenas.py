"""Revisa todas las escenas sin reproducir la clase: que cada diapositiva tenga la suya, que no se cuelen
restos de código, que no haya dos iguales y que los contadores suban hasta su valor. Uso: escenas.py"""
import glob
from pathlib import Path
from playwright.sync_api import sync_playwright
ex=sorted(glob.glob(str(Path.home()/'.cache/ms-playwright/chromium-*/chrome-linux*/chrome')))[-1]
JS="""()=>{const o=[],igual={};let n=0,num=0;for(let s=1;s<=16;s++){const M=ESCENAS.MAPA[s]||{};
for(let i=2;i<SLIDES[s].length+2;i++)if(!M[i])o.push(s+'-'+i+' sin escena');for(const k of['intro','q','fin'])if(!M[k])o.push(s+'-'+k+' sin escena');
for(const k in M){const f=M[k];if(typeof f!=='function')continue;n++;let t;try{t=f()}catch(e){o.push(s+'-'+k+' ERROR '+e.message);continue}
const m=t.match(/=>|undefined|NaN|\\[object|function/);if(m)o.push(s+'-'+k+' resto de código: '+t.slice(Math.max(0,m.index-50),m.index+40));
if(!/verdad/.test(f.toString())){if(igual[t])o.push(s+'-'+k+' es idéntica a '+igual[t]);igual[t]=s+'-'+k}
for(const c of t.matchAll(/data-v="([^"]*)" data-de="([^"]*)"/g)){num++;if(+c[2]>Math.max(+c[1],0))o.push(s+'-'+k+' contador que empieza en '+c[2]+' para llegar a '+c[1])}}}
return{escenas:n,contadores:num,problemas:o}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=ex);pg=b.new_page();pg.goto('http://127.0.0.1:8123/app/');pg.wait_for_selector('.stall');print(pg.evaluate(JS));b.close()
