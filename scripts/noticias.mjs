// Google News RSS -> data/noticias.json. Solo noticias del programa; conserva las anteriores.
import fs from 'node:fs';
const Q=['"AulaTech Milagro"','"Tecnologías para Educar" Colombia','"Tecnologías para Educar" colegios','"Computadores para Educar"','dotación tecnológica colegios MinTIC robótica'];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const tema=t=>/aulatech|tecnologias para (educar|aprender)|computadores para educar/.test(t)||(/(dotacion tecnologica|robotica)/.test(t)&&/(colegio|sedes educativas|estudiantes)/.test(t)&&/(mintic|choco|colombia|de la espriella)/.test(t));
const dec=s=>s.replace(/<!\[CDATA\[(.*?)\]\]>/gs,'$1').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').trim();
const tag=(x,t)=>{const m=x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`));return m?dec(m[1]):''};
const P='data/noticias.json',prev=JSON.parse(fs.readFileSync(P,'utf8')),m=new Map(prev.items.map(n=>[norm(n.titulo).slice(0,60),n]));let ok=0;
const UA={headers:{'User-Agent':'Mozilla/5.0 (compatible; news-reader)'}},espera=ms=>new Promise(r=>setTimeout(r,ms));
async function trae(u){for(let k=0;k<3;k++){const r=await fetch(u,{...UA,signal:AbortSignal.timeout(15000)});if(r.ok)return r.text();if(k===2)throw Error(r.status);await espera(3000*(k+1))}}
// Bing envuelve el enlace: se saca la dirección real del medio
const real=l=>{try{return new URL(l).searchParams.get('url')||l}catch(e){return l}};
const LIMITE=Date.now()-60*864e5;
const FUENTES=[['Google',q=>`https://news.google.com/rss/search?q=${encodeURIComponent(q+' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`],['Bing',q=>`https://www.bing.com/news/search?q=${encodeURIComponent(q)}&format=rss&cc=CO&setlang=es`]];
for(const [nombre,url] of FUENTES){let n=0;for(const q of Q)try{const xml=await trae(url(q));if(!xml.includes('<rss'))throw Error('respuesta sin RSS');ok++;
 for(const it of xml.split('<item>').slice(1)){let t=tag(it,'title');const link=real(tag(it,'link')),d=new Date(tag(it,'pubDate'));let f=tag(it,'source')||tag(it,'News:Source');if(f&&t.endsWith(' - '+f))t=t.slice(0,-f.length-3);if(!f)try{f=new URL(link).hostname.replace('www.','')}catch(e){}
  const k=norm(t).slice(0,60);if(t&&!isNaN(d)&&d>LIMITE&&/^https?:/.test(link)&&tema(norm(t))&&!m.has(k)){m.set(k,{titulo:t,link,fuente:f,fecha:d.toISOString()});n++}}
}catch(e){console.error('fallo',nombre,q,e.message)}console.log(nombre,'nuevas:',n)}
if(!ok){console.log('sin respuesta, no se toca el archivo');process.exit(0)}
const items=[...m.values()].sort((a,b)=>new Date(b.fecha)-new Date(a.fecha)).slice(0,80);console.log(items.length,'noticias');
fs.writeFileSync(P,JSON.stringify({actualizado:new Date().toISOString(),items},null,1));
