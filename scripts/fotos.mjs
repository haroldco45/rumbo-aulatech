// Robot de fotos reales: Wikimedia Commons (licencias libres) -> img/*.jpg + img/credits.json
import fs from 'node:fs';
const UA = {'User-Agent':'VibrasPositivasHM-app/1.0 (https://rumbo-aulatech.netlify.app)'};
const WANT = {
  hero: ['students robotics classroom', 'educational robotics students workshop', 'students Arduino workshop'],
  aula: ['Arduino workshop hands', 'electronics workshop students breadboard', 'Arduino breadboard LED'],
  robot: ['Arduino robot car', 'educational robot kit', 'line follower robot Arduino'],
  choco: ['Quibdó Atrato', 'Quibdó', 'río Atrato', 'Atrato River', 'Catedral San Francisco de Asís Quibdó']
};
fs.mkdirSync('img', {recursive:true});
const credits = fs.existsSync('img/credits.json') ? JSON.parse(fs.readFileSync('img/credits.json','utf8')) : {};
const strip = s => (s||'').replace(/<[^>]+>/g,'').trim();
for (const [key, queries] of Object.entries(WANT)) {
  if (fs.existsSync(`img/${key}.jpg`) && process.env.FORCE !== '1') continue;
  let done = false;
  for (const q of queries) {
    if (done) break;
    const u = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({action:'query',format:'json',generator:'search',gsrsearch:q+' filetype:bitmap',gsrnamespace:'6',gsrlimit:'40',prop:'imageinfo',iiprop:'url|mime|size|extmetadata',iiurlwidth:'1400'});
    try {
      const j = await (await fetch(u,{headers:UA})).json();
      const pages = Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index);
      for (const p of pages) {
        const ii = p.imageinfo?.[0]; if (key === 'choco' && !/quibd|atrato/i.test(p.title)) continue; if (/bandera|escudo|flag|locator|postal|postcard|mapa|map|plano|dibujo|grabado/i.test(p.title)) continue;
        if (!ii || ii.mime !== 'image/jpeg' || ii.width < ii.height * 1.2 || ii.width < (key === 'choco' ? 800 : 1000)) continue;
        const r = await fetch(ii.thumburl, {headers:UA}); if (!r.ok) continue;
        fs.writeFileSync(`img/${key}.jpg`, Buffer.from(await r.arrayBuffer()));
        const m = ii.extmetadata || {};
        credits[key] = { title: p.title.replace('File:',''), page: ii.descriptionurl, author: strip(m.Artist?.value), license: strip(m.LicenseShortName?.value) };
        console.log(key, '<-', p.title); done = true; break;
      }
    } catch (e) { console.error('fallo', q, e.message); }
  }
}
fs.writeFileSync('img/credits.json', JSON.stringify(credits, null, 1));
