"""Prueba de siglas y símbolos: pasa cada línea por say() y la graba con Camila natural."""
import asyncio, html, json, subprocess, sys
from pathlib import Path
import edge_tts
AQUI=Path(__file__).parent; RAIZ=AQUI.parent.parent
VOZ='es-PE-CamilaNeural'
LINEAS=[
 ('Jerga',"Si estás misio, causa, se quedó en deseo nomás."),
 ('Jerga',"Tienes tus luquitas y lo pides al toque. Bien bacán, pe."),
 ('Jerga',"¡Asu mare! Con pedido por mensaje y pago por Yape."),
 ('Truco P-P-V-M-S',"Para las 5 orientaciones, en orden: P-P-V-M-S: «Produzco, Perfecciono, Vendo, Miro al cliente, Sirvo a la sociedad»."),
 ('Siglas',"El análisis FODA mira fortalezas y debilidades. FODA cruzado: FO, DO, FA y DA."),
 ('Siglas',"Un objetivo SMART se mide con un KPI."),
 ('Siglas',"El modelo AIDA: atención, interés, deseo y acción."),
 ('Siglas',"Vender a familias es B2C; vender a cafeterías y hoteles es B2B."),
 ('Siglas',"CTR = 600 ÷ 20,000 × 100 = 3%."),
 ('Siglas',"CPC = 900 ÷ 600 = S/ 1.50."),
 ('Siglas',"ROAS = S/ 3,600 ÷ S/ 900 = 4."),
 ('Siglas',"CPL, CAC, CTA y CSAT."),
 ('Siglas',"SEO, SEM, CRM, STP, MVP y ROI."),
 ('Siglas',"El análisis PESTEL y el modelo POEM."),
 ('Siglas',"Datos del INEI, un MVP con IA y referencias APA 7."),
 ('Símbolos',"“Tengo S/ 15 y compraré un combo”."),
 ('Símbolos',"Aplica 40% de descuento. La brecha es 4% − 6% = −2 puntos."),
 ('Símbolos',"VALOR PERCIBIDO = beneficios percibidos − costos percibidos"),
 ('Símbolos',"Precio bajo ≠ valor alto."),
 ('Símbolos',"Producto: ficha de 1 página · Equipo: 4–5 · Exposición: 3 minutos"),
]
async def graba(t,f):
    for i in range(4):
        try: return await edge_tts.Communicate(t,VOZ,rate='+0%',pitch='+0Hz').save(str(f))
        except Exception as e:
            if i==3: raise
            await asyncio.sleep(2*(i+1))
async def main():
    js="const w=require(process.argv[1]);process.stdout.write(JSON.stringify(JSON.parse(process.argv[2]).map(w.say)))"
    voz=json.loads(subprocess.run(['node','-e',js,str(RAIZ/'herramientas/cargar.js'),json.dumps([l[1] for l in LINEAS])],capture_output=True,text=True,check=True).stdout)
    sem=asyncio.Semaphore(5)
    async def una(i):
        async with sem: await graba(voz[i],AQUI/f'{i+1:02}.mp3')
    await asyncio.gather(*(una(i) for i in range(len(voz))))
    with open(AQUI/'todo.mp3','wb') as o:
        for i in range(len(voz)): o.write((AQUI/f'{i+1:02}.mp3').read_bytes())
    filas=''.join(f'<li><b>{html.escape(l[1])}</b><small>Se lee: {html.escape(v)}</small><audio controls preload="none" src="{i+1:02}.mp3"></audio></li>' for i,(l,v) in enumerate(zip(LINEAS,voz)))
    (AQUI/'index.html').write_text(f'''<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prueba de siglas</title>
<style>body{{font:18px/1.5 system-ui;max-width:700px;margin:32px auto;padding:0 16px}}li{{margin:0 0 22px}}small{{display:block;color:#666}}audio{{width:100%;margin-top:6px}}</style>
<h1>Prueba de siglas y símbolos</h1><p>Todo seguido:</p><audio controls src="todo.mp3"></audio><p>O línea por línea:</p><ol>{filas}</ol>
<script>document.addEventListener('play',e=>document.querySelectorAll('audio').forEach(a=>a!==e.target&&a.pause()),true)</script></html>''')
    for i,v in enumerate(voz): print(i+1,v)
asyncio.run(main())
