"""Genera los MP3 de Paca con edge-tts (necesita internet).

  .venv/bin/python herramientas/generar_audios.py            todas las sesiones con textos
  .venv/bin/python herramientas/generar_audios.py 1 2        solo esas sesiones (las reacciones van siempre)
  .venv/bin/python herramientas/generar_audios.py --revisar  no genera: comprueba que todo esté bien

Se puede cortar y volver a lanzar: solo pide los audios que faltan o están dañados.
"""
import asyncio, json, os, re, subprocess, sys
from pathlib import Path
RAIZ=Path(__file__).resolve().parent.parent; SAL=RAIZ/'app/audio'; MAN=SAL/'manifest.json'
VOZ,RATE,PITCH='es-PE-CamilaNeural','+0%','+0Hz'; A_LA_VEZ=8; INTENTOS=5

def lineas(ses):
    return json.loads(subprocess.run(['node',str(RAIZ/'herramientas/lineas.js'),*map(str,ses)],capture_output=True,text=True,check=True).stdout)
def mide(f):
    """Duración total y momento en que termina la voz (sin el silencio final)."""
    e=subprocess.run(['ffmpeg','-hide_banner','-i',str(f),'-af','silencedetect=n=-45dB:d=0.12,volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    t=re.findall(r'time=(\d+):(\d+):([\d.]+)',e); d=int(t[-1][0])*3600+int(t[-1][1])*60+float(t[-1][2]) if t else 0
    ini=[float(x) for x in re.findall(r'silence_start: (-?[\d.]+)',e)]; fin=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',e)]
    f_=ini[-1] if ini and (len(fin)<len(ini) or fin[-1]>=d-.06) and ini[-1]>.1 else d
    m=re.search(r'max_volume: (-?[\d.]+)',e)
    return {'d':round(d,2),'f':round(f_,2)},float(m[1]) if m else -99
def problema(v,m,vol):
    if m['d']<.3 or vol<-30: return 'vacío o mudo'
    r=len(v)/max(m['f'],.1)
    if len(v)>25 and not 8<=r<=24: return f'duración rara: {r:.1f} letras por segundo'
    if m['f']>6+len(v)/8: return 'demasiado largo'
def guarda(man):
    t=MAN.with_suffix('.tmp'); t.write_text(json.dumps(man,ensure_ascii=False,separators=(',',':'),sort_keys=True).replace('},"','},\n"')); os.replace(t,MAN)
async def main():
    a=sys.argv[1:]; rev='--revisar' in a; ses=[int(x) for x in a if x.isdigit()]
    if not ses: ses=[int(n) for n in json.loads(subprocess.run(['node','-e','const w=require(process.argv[1]);console.log(JSON.stringify(Object.keys(w.PACA).filter(n=>+n)))',str(RAIZ/'herramientas/cargar.js')],capture_output=True,text=True,check=True).stdout)]
    L=lineas([0,*ses]); SAL.mkdir(exist_ok=True)
    man=json.loads(MAN.read_text()) if MAN.exists() else {'voz':VOZ,'lineas':{}}
    falta=[h for h in L if rev or h not in man['lineas'] or not (SAL/f'{h}.mp3').exists() or (SAL/f'{h}.mp3').stat().st_size<1000]
    print(f'{len(L)} líneas; {len(falta)} por {"revisar" if rev else "generar"}',flush=True)
    sem=asyncio.Semaphore(A_LA_VEZ); mal=[]; hechas=0
    async def una(h):
        nonlocal hechas
        v=L[h]['v']; f=SAL/f'{h}.mp3'
        async with sem:
            for i in range(1 if rev else INTENTOS):
                try:
                    if not rev:
                        import edge_tts
                        t=f.with_suffix('.part'); await edge_tts.Communicate(v,VOZ,rate=RATE,pitch=PITCH).save(str(t)); os.replace(t,f)
                    m,vol=await asyncio.to_thread(mide,f); p=problema(v,m,vol)
                    if p: raise ValueError(p)
                    if not rev: man['lineas'][h]={**m,'t':v}
                    break
                except Exception as e:
                    err=str(e) or type(e).__name__
                    if rev or i==INTENTOS-1: mal.append((h,err,v)); f.with_suffix('.part').unlink(missing_ok=True)
                    else: await asyncio.sleep(2**i)
            hechas+=1
            if not rev and hechas%25==0: guarda(man); print(hechas,'/',len(falta),flush=True)
    await asyncio.gather(*map(una,falta))
    if not rev: guarda(man)
    sin=[h for h in L if h not in man['lineas']]
    T=sum(man['lineas'][h]['f'] for h in L if h in man['lineas'])
    print(f'Listo. Con audio: {len(L)-len(sin)} de {len(L)}. Voz: {T/60:.1f} min. Problemas: {len(mal)}')
    for h,e,v in mal: print(' ',h,e,'|',v[:90])
    sys.exit(1 if mal or sin else 0)
asyncio.run(main())
