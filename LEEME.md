# Mercadotecnia, puesto por puesto

Página para estudiar las 16 sesiones del curso: videoclases narradas por Paca, laboratorio, ejercicios, tarjetas, apuntes y exámenes.

## Abrir la página

La página necesita un servidor local; si abres `index.html` con doble clic, los audios y el avance pueden fallar.

1. Abre una terminal en esta carpeta (la que tiene este archivo).
2. Ejecuta:

   ```
   python3 -m http.server 8123 --bind 127.0.0.1
   ```

3. Entra en el navegador a <http://127.0.0.1:8123/app/>.
4. Deja la terminal abierta mientras estudias. Para cerrar, presiona `Ctrl + C`.

No necesita internet: la voz, las letras y los dibujos ya están en `app/`.

Tu avance se guarda en el navegador que uses. Si cambias de navegador, de puerto o borras sus datos, empieza de cero.

## La voz de Paca

- Es la voz peruana `es-PE-CamilaNeural`, ya grabada en `app/audio` (3681 frases, unas 5 horas y 24 minutos).
- Si falta algún audio, esa frase usa la voz en español del navegador; si no hay ninguna, salen los subtítulos.
- En la barra de la videoclase puedes cambiar la velocidad o dejar solo subtítulos.

## Regenerar los audios

Solo hace falta si cambias los textos. Necesita internet, Node y ffmpeg.

La primera vez:

```
python3 -m venv .venv
.venv/bin/pip install edge-tts
```

Después:

```
.venv/bin/python herramientas/generar_audios.py            # todas las sesiones
.venv/bin/python herramientas/generar_audios.py 3 4        # solo la 3 y la 4
.venv/bin/python herramientas/generar_audios.py --revisar  # solo comprueba, no genera
```

Puedes cortarlo y volver a lanzarlo: solo pide los audios que faltan o están dañados.

## Qué hay en cada archivo

| Archivo | Qué contiene |
|---|---|
| `app/slides.js`, `app/c1.js` a `app/c4.js`, `app/gen.js`, `app/labs.js` | Contenido del curso: diapositivas, preguntas y ejercicios |
| `app/paca.js` | Lo que dice Paca (la jerga va solo aquí) |
| `app/guion.js` | Orden de la narración y cómo se pronuncian las siglas |
| `app/scenes.js` | Piezas de dibujo y escenas de la sesión 1 |
| `app/esc/s02.js` a `app/esc/s16.js` | Escenas de las demás sesiones |
| `app/audio` | Audios y su lista (`manifest.json`) |
| `herramientas` | Generador de audios y pruebas |
| `muestras` | Voces de prueba del inicio; la página no las usa |

## Pruebas

Con el servidor abierto. La primera vez: `.venv/bin/pip install playwright` y `.venv/bin/playwright install chromium`.

```
.venv/bin/python herramientas/pruebas/escenas.py                               # todas las escenas, en segundos
.venv/bin/python herramientas/pruebas/clase.py 3 390 dark 16 /tmp/capturas     # reproduce la clase 3 en celular
.venv/bin/python herramientas/pruebas/general.py 390 dark 1 sim /tmp/capturas  # rinde el simulacro general 1
.venv/bin/python herramientas/pruebas/resto.py 1280 light /tmp/capturas        # examen, juegos y tarjetas
.venv/bin/python herramientas/pruebas/respaldo.py                              # qué pasa si falta un audio
```
