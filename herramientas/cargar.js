// Carga los datos y say() de la página en Node, para usar exactamente el mismo texto que el navegador
const fs=require('fs'),vm=require('vm'),path=require('path'),d=path.join(__dirname,'..','app');
const w={};w.window=w;vm.createContext(w);
for(const f of['slides','c1','c2','c3','c4','paca','audio','guion'])vm.runInContext(fs.readFileSync(path.join(d,f+'.js'),'utf8'),w,{filename:f+'.js'});
module.exports=w;
