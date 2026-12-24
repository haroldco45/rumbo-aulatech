// Google News RSS -> data/noticias.json. Solo noticias del programa; conserva las anteriores.
import fs from 'node:fs';
const Q=['"AulaTech Milagro"','"Tecnologías para Educar" Colombia','"Tecnologías para Educar" colegios','"Computadores para Educar"','dotación tecnológica colegios MinTIC robótica'];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const tema=t=>/aulatech|tecnologias para (educar|aprender)|computadores para educar/.test(t)||(/(dotacion tecnologica|robotica)/.test(t)&&/(colegio|sedes educativas|estudiantes)/.test(t)&&/(mintic|choco|colombia|de la espriella)/.test(t));
const dec=s=>s.replace(/<!\[CDATA\[(.*?)\]\]>/gs,'$1').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').trim();
const tag=(x,t)=>{const m=x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`));return m?dec(m[1]):''};
const P='data/noticias.json',prev=JSON.parse(fs.readFileSync(P,'utf8')),m=new Map(prev.items.map(n=>[norm(n.titulo).slice(0,60),n]));let ok=0;
for(const q of Q)try{const r=await fetch(`https://news.google.com/rss/search?q=${encodeURIComponent(q+' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`,{headers:{'User-Agent':'Mozilla/5.0 VibrasPositivasHM-robot'}});if(!r.ok)throw Error(r.status);ok++;
 for(const it of (await r.text()).split('<item>').slice(1)){let t=tag(it,'title');const f=tag(it,'source'),d=new Date(tag(it,'pubDate')),link=tag(it,'link');if(f&&t.endsWith(' - '+f))t=t.slice(0,-f.length-3);const k=norm(t).slice(0,60);if(t&&!isNaN(d)&&/^https:/.test(link)&&tema(norm(t))&&!m.has(k))m.set(k,{titulo:t,link,fuente:f,fecha:d.toISOString()})}
}catch(e){console.error('fallo',q,e.message)}
if(!ok){console.log('sin respuesta, no se toca el archivo');process.exit(0)}
const items=[...m.values()].sort((a,b)=>new Date(b.fecha)-new Date(a.fecha)).slice(0,80);console.log(items.length,'noticias');
fs.writeFileSync(P,JSON.stringify({actualizado:new Date().toISOString(),items},null,1));
