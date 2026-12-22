#!/usr/bin/env bash
# Muestras de voz: mismo párrafo, tres voces, dos ajustes cada una
cd "$(dirname "$0")"
T='¡Hola! Soy Paca, y hoy vamos a conversar sobre el valor. Imagina que tienes hambre: esa es la necesidad. Se te antoja una hamburguesa: ese es el deseo. Y si tienes 15 soles y decides comprarla, ¡ya hay demanda! ¿Ves la diferencia? Ojo con esto: precio bajo no es lo mismo que valor alto. Más adelante usaremos el análisis foda, los objetivos smart y el modelo aida, y mediremos resultados con un ka pe i, como el ce te erre, que puede subir 20 por ciento.'
g(){ for i in 1 2 3; do ../.venv/bin/edge-tts --voice "$2" --rate="$3" --pitch="$4" --text "$T" --write-media "$1.mp3" 2>/tmp/null-$$ && break; sleep 3; done; rm -f /tmp/null-$$; }
g camila-natural es-PE-CamilaNeural +0% +0Hz
g camila-calida  es-PE-CamilaNeural -4% +6Hz
g alex-natural   es-PE-AlexNeural   +0% +0Hz
g alex-calida    es-PE-AlexNeural   -4% +4Hz
g dalia-natural  es-MX-DaliaNeural  +0% +0Hz
g dalia-calida   es-MX-DaliaNeural  -4% +4Hz
