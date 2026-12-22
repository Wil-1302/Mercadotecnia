// Imprime en JSON las líneas únicas que narra la página. Uso: node lineas.js 0 1 2   (0 = reacciones de Paca)
const w=require('./cargar.js');const o={};
for(const n of process.argv.slice(2))for(const t of w.GUION.todas(n)){const v=w.say(t)||'.';(o[w.GUION.hash(v)]??={v,s:+n})}
process.stdout.write(JSON.stringify(o));
