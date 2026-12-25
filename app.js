const $=s=>document.querySelector(s),RAW='https://raw.githubusercontent.com/haroldco45/rumbo-aulatech/main/',WEB='https://rumbo-aulatech.netlify.app/';
const mem={g(k,d){try{return JSON.parse(localStorage.getItem('rumbo-'+k))??d}catch(e){return d}},s(k,v){try{localStorage.setItem('rumbo-'+k,JSON.stringify(v))}catch(e){}}};
let lang=mem.g('lang','es'),tab='rumbo',rol='est',reto=null,hechos=mem.g('retos',[]),news=[],upd=null,cargando=false,fotos={};
const F=mem.g('form',{p:'rio',col:'',eq:'',nom:'',mun:'',col2:''});
const L=(es,en)=>lang==='en'?en:es,T=a=>a[lang==='en'?1:0],esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const wa=t=>window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener');
async function copia(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast(L('Copiado','Copied'))}
const foto=(k,es,en)=>fotos[k]?`<figure class="foto"><div class="im" role="img" aria-label="${L(es,en)}" style="background-image:url('${RAW}img/${k}.jpg'),url('img/${k}.jpg')"></div><figcaption>${L(es,en)}. ${L('Foto','Photo')}: ${esc(fotos[k].author||'Wikimedia Commons')}, ${esc(fotos[k].license||'')}, <a href="${esc(fotos[k].page)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>`:'';
const hoyCO=(d=new Date(),o={weekday:'long',day:'numeric',month:'long',year:'numeric'})=>new Intl.DateTimeFormat(L('es-CO','en-US'),{timeZone:'America/Bogota',...o}).format(d);

const V={
rumbo:()=>`<section class="hero">${fotos.hero?`<div class="f" style="background-image:url('${RAW}img/hero.jpg'),url('img/hero.jpg')"></div>`:''}<div class="in"><h1>${L('Ya no es <s>el aparato</s>. Es el estudiante.','It is not <s>the device</s>. It is the student.')}</h1><p>${L('Ese es el rumbo que anunció el Gobierno para Tecnologías para Educar en Quibdó el 23 de diciembre de 2026. Aquí ve a dónde quieren llegar y empieza a practicar hoy, aunque a su colegio no haya llegado nada.','That is the direction the Government announced for Tecnologías para Educar in Quibdó on December 23, 2026. See where it is heading and start practicing today, even if nothing has reached your school yet.')}</p><div class="btns"><button class="b c" data-ir="retos">${L('Empezar los retos','Start the challenges')}</button><button class="b s" data-share>${L('Compartir','Share')}</button></div></div></section>
<div class="nums">${NUMS.map(n=>`<div><b>${n[0]}</b><span>${T(n[1])}</span></div>`).join('')}</div>
<section class="wrap"><h2>${L('Lo que quieren cambiar','What they want to change')}</h2><div style="margin-top:18px">${GIROS.map(g=>`<div class="giro"><del>${T(g[0])}</del><ins>${T(g[1])}</ins></div>`).join('')}</div><p class="nota">${L('Lo tachado es nuestra manera de explicar el cambio, no una cita del Gobierno.','The crossed-out text is our way of explaining the change, not a Government quote.')}</p>${foto('aula','Una tarjeta Arduino soldada a mano: se aprende armando','A hand-soldered Arduino board: you learn by building')}</section>
<section class="wrap"><h2>${L('La ruta de AulaTech Milagro','The AulaTech Milagro path')}</h2><ol class="pista">${RUTA.map(r=>`<li><h3>${T(r[0])}</h3><p>${T(r[1])}</p></li>`).join('')}</ol><p class="nota">${L('Es el modelo anunciado para las 55 sedes del Chocó. No encontramos fechas publicadas para otros departamentos.','This is the model announced for the 55 sites in Chocó. We found no published dates for other departments.')}</p></section>
<section class="wrap"><h2>${L('¿A dónde lo llevan a usted?','Where does it take you?')}</h2><div class="chips">${Object.entries(ROLES).map(([k,r])=>`<button data-rol="${k}" aria-pressed="${k===rol}">${T(r.n)}</button>`).join('')}</div><div class="panel"><h3>${L('A dónde apunta el proyecto','Where the project points')}</h3><p>${T(ROLES[rol].a)}</p><h3>${L('Lo que le sugerimos desde ya','What we suggest right now')}</h3><ul>${ROLES[rol].h.map(h=>`<li>${T(h)}</li>`).join('')}</ul></div>${foto('choco','Imagen de Quibdó o del río Atrato, en el Chocó','View of Quibdó or the Atrato River, in Chocó')}</section>`,
retos:()=>reto?`<section class="wrap"><button class="b s" data-volver>${L('Volver a los retos','Back to challenges')}</button><h2 style="margin:22px 0 14px">${T(RETOS[reto].n)}</h2><div class="panel" id="caja"></div></section>`:
`<section class="wrap"><h2>${L('Cinco retos para empezar hoy','Five challenges to start today')}</h2><p>${L('Son los temas en que se formaron 200 maestros y estudiantes en el campamento de Quibdó. Se hacen en el celular, sin equipos.','These are topics 200 teachers and students trained in at the Quibdó camp. You can do them on a phone, with no equipment.')}</p><p><b>${hechos.length} ${L('de','of')} 5 ${L('logrados','completed')}</b></p><div class="lista">${Object.entries(RETOS).map(([k,r])=>`<button class="reto ${hechos.includes(k)?'ok':''}" data-reto="${k}"><div><h3>${T(r.n)}</h3><span>${T(r.d)}</span></div>${hechos.includes(k)?`<em>${L('Logrado','Done')}</em>`:''}</button>`).join('')}</div>${hechos.length===5?`<div class="res ok">${L('Completó los cinco. El paso que sigue es un proyecto propio.','You finished all five. Next step: your own project.')}</div><div class="btns"><button class="b c" data-ir="proyecto">${L('Armar mi proyecto','Plan my project')}</button><button class="b s" data-logro>${L('Contar mi logro','Share my achievement')}</button></div>`:''}${foto('robot','Una tarjeta programable conectada, el corazón de muchos proyectos','A wired programmable board, the heart of many projects')}</section>`,
proyecto:()=>`<section class="wrap"><h2>${L('Su proyecto, listo para mostrar','Your project, ready to present')}</h2><p>${L('En el modelo, el semestre cierra con los trabajos de los estudiantes. Escoja un problema real y la app le arma el plan. El plan es una sugerencia de Vibras Positivas HM.','In the model, the semester closes with student work. Pick a real problem and the app drafts the plan. The plan is a suggestion by Vibras Positivas HM.')}</p><div class="chips">${Object.entries(PROY).map(([k,p])=>`<button data-p="${k}" aria-pressed="${k===F.p}">${T(p.n)}</button>`).join('')}</div>${campo('eq',L('Nombre del equipo','Team name'))}${campo('col',L('Colegio','School'))}<label for="plan">${L('Plan del proyecto (lo puede editar)','Project plan (you can edit it)')}</label><textarea id="plan">${esc(plan())}</textarea><div class="btns"><button class="b" data-wa="plan">${L('Enviar por WhatsApp','Send by WhatsApp')}</button><button class="b s" data-cp="plan">${L('Copiar','Copy')}</button></div></section>`,
hoy:()=>`<section class="wrap"><h2>${L('Hoy','Today')}</h2><p>${esc(hoyCO())}</p><div class="btns"><button class="b" data-act ${cargando?'disabled':''}>${cargando?L('Buscando...','Searching...'):L('Actualizar','Refresh')}</button></div><p class="nota">${upd?L('Última búsqueda del robot: ','Last robot search: ')+esc(hoyCO(new Date(upd),{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}))+L(', hora de Colombia',', Colombia time'):''}</p><div class="lista">${news.map(n=>`<a class="nov" href="${esc(n.link)}" target="_blank" rel="noopener"><b>${esc(n.titulo)}</b><span>${esc(n.fuente)} · ${esc(hoyCO(new Date(n.fecha),{day:'numeric',month:'short',year:'numeric'}))}${Date.now()-new Date(n.fecha)<864e5?` · <em>${L('Nuevo','New')}</em>`:''}</span></a>`).join('')||`<p>${L('No se pudieron cargar noticias. Toque Actualizar.','News could not be loaded. Tap Refresh.')}</p>`}</div>${lang==='en'?'<p class="nota">Headlines are shown in their original Spanish.</p>':''}</section>`,
colegio:()=>`<section class="wrap"><h2>${L('Que el rumbo llegue a su colegio','Bring it to your school')}</h2><p>${L('Escriba sus datos y salga con la carta lista para preguntar si su sede está en los planes. Por ser derecho de petición, la entidad debe responder: el plazo general es de 15 días hábiles y, si solo se piden documentos o información, de 10.','Fill in your details and get a letter asking whether your school is in the plans. As a right-of-petition request, the agency must answer: generally within 15 business days, or 10 for information or documents. The letter is in Spanish, as required for local agencies.')}</p>${campo('nom',L('Su nombre completo','Your full name'))}${campo('col2',L('Colegio o sede','School or site'))}${campo('mun',L('Municipio y departamento','Municipality and department'))}<label for="carta">${L('Carta (la puede editar)','Letter (you can edit it)')}</label><textarea id="carta">${esc(carta())}</textarea><div class="btns"><button class="b" data-cp="carta">${L('Copiar la carta','Copy the letter')}</button><button class="b s" data-wa="carta">${L('Enviar por WhatsApp','Send by WhatsApp')}</button></div><p class="nota">${L('Radíquela por los canales oficiales de cada entidad y guarde el número de radicado. Sus datos se quedan en este celular.','File it through each agency\u2019s official channels and keep the filing number. Your data stays on this phone.')}</p></section>`};
const campo=(k,l)=>`<label for="i-${k}">${l}</label><input type="text" id="i-${k}" data-f="${k}" value="${esc(F[k])}" autocomplete="off">`;
function plan(){const p=PROY[F.p];return L(
`PROYECTO: ${T(p.n)}
Equipo: ${F.eq||'________'}
Colegio: ${F.col||'________'}

PREGUNTA
${T(p.q)}

QUÉ VAMOS A MEDIR
${T(p.m)}

QUÉ NECESITAMOS
${T(p.k)}

CUATRO SEMANAS
1. Hablar con 5 personas que vivan el problema y tomar las primeras medidas a mano.
2. Armar la primera versión, aunque quede fea.
3. Probarla varios días y anotar qué falla.
4. Corregir y preparar la muestra.

QUÉ MOSTRAMOS AL FINAL
- El problema, contado por quien lo vive
- El aparato o la app funcionando
- Los datos: antes y después
- Qué falló y qué aprendimos

Hecho con Rumbo AulaTech: ${WEB}`,
`PROJECT: ${T(p.n)}
Team: ${F.eq||'________'}
School: ${F.col||'________'}

QUESTION
${T(p.q)}

WHAT WE WILL MEASURE
${T(p.m)}

WHAT WE NEED
${T(p.k)}

FOUR WEEKS
1. Talk to 5 people who live with the problem and take first measurements by hand.
2. Build the first version, even if it is ugly.
3. Test it for several days and write down what fails.
4. Fix it and prepare the showcase.

WHAT WE SHOW AT THE END
- The problem, told by someone who lives it
- The device or app working
- The data: before and after
- What failed and what we learned

Made with Rumbo AulaTech: ${WEB}`)}
const carta=()=>`Señores
Tecnologías para Educar
Ministerio de Tecnologías de la Información y las Comunicaciones
Secretaría de Educación
E. S. D.

Asunto: derecho de petición sobre AulaTech Milagro

Yo, ${F.nom||'________'}, en ejercicio del artículo 23 de la Constitución y de la Ley 1755 de 2015, pregunto sobre ${F.col2||'________'}, de ${F.mun||'________'}:

1. ¿Está la sede incluida en AulaTech Milagro o en otra dotación de Tecnologías para Educar? ¿Para qué fecha?
2. Si no está incluida, ¿con qué criterios se escogen las sedes y cómo se postula la nuestra?
3. ¿Cómo se escogen y se forman los tres docentes por sede?
4. ¿Qué condiciones de energía, internet y seguridad debe tener el colegio?
5. ¿Dónde se publicarán los resultados y los trabajos de los estudiantes?

Recibiré la respuesta en este correo o dirección: ________

Atentamente,
${F.nom||'________'}
Documento: ________
Teléfono: ________`;
const pie=()=>`<footer><div class="wrap"><p>${L('App ciudadana e independiente de Vibras Positivas HM. No es un canal oficial del Gobierno.','Independent citizen app by Vibras Positivas HM. Not an official Government channel.')}</p><p>${L('Fuentes','Sources')}: ${FUENTES.map(f=>`<a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a>`).join(' · ')}</p>${fotos.hero?`<p>${L('Foto principal: estudiantes prueban un prototipo de robot en Estados Unidos; no es del Chocó','Main photo: students test a robot prototype in the United States; not taken in Chocó')}. ${esc(fotos.hero.author)}, ${esc(fotos.hero.license)}, <a href="${esc(fotos.hero.page)}" target="_blank" rel="noopener">Wikimedia Commons</a></p>`:''}<p>${L('¿Quiere una app para su colegio o negocio?','Want an app for your school or business?')} <a href="https://wa.me/573117700431" target="_blank" rel="noopener">WhatsApp 311 770 0431</a></p></div></footer>`;
function pinta(arriba){document.documentElement.lang=lang;$('#lang').textContent=L('English','Español');$('#app').innerHTML=V[tab]()+pie();
 $('#tabs').innerHTML=[['rumbo',L('Rumbo','Path')],['retos',L('Retos','Practice')],['proyecto',L('Proyecto','Project')],['hoy',L('Hoy','Today')],['colegio',L('Mi colegio','School')]].map(([k,n])=>`<button data-ir="${k}" ${k===tab?'aria-current="page"':''}>${n}</button>`).join('');
 if(tab==='retos'&&reto)RETOS[reto].f($('#caja'),L,()=>{if(!hechos.includes(reto)){hechos.push(reto);mem.s('retos',hechos);toast(L('Reto logrado','Challenge completed'))}});
 if(arriba)scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.ir){tab=d.ir;reto=null;pinta(1);if(tab==='hoy')cargar()}
 else if(b.id==='lang'){lang=lang==='es'?'en':'es';mem.s('lang',lang);pinta()}
 else if(d.rol){rol=d.rol;pinta()}else if(d.reto){reto=d.reto;pinta(1)}else if('volver'in d){reto=null;pinta(1)}
 else if(d.p){F.p=d.p;mem.s('form',F);pinta()}
 else if(d.wa)wa($('#'+d.wa).value)
 else if(d.cp)copia($('#'+d.cp).value)
 else if('act'in d)cargar()
 else if('logro'in d)wa(L('Completé los cinco retos de Rumbo AulaTech: programación, sensores, IA, electrónica y residuos electrónicos. Inténtelo: ','I completed the five Rumbo AulaTech challenges: coding, sensors, AI, electronics and e-waste. Try it: ')+WEB)
 else if('share'in d){const t=L('Mire hacia dónde va la tecnología en los colegios y haga los cinco retos: ','See where technology in schools is heading and try the five challenges: ');navigator.share?navigator.share({title:'Rumbo AulaTech',text:t,url:WEB}).catch(()=>{}):wa(t+WEB)}});
document.addEventListener('input',e=>{const k=e.target.dataset.f;if(!k)return;F[k]=e.target.value;mem.s('form',F);const p=$('#plan'),c=$('#carta');if(p)p.value=plan();if(c)c.value=carta()});
const jget=async p=>{for(const b of[RAW,''])try{const r=await fetch(b+p+'?v='+Date.now(),{cache:'no-store'});if(r.ok)return await r.json()}catch(e){}return null};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const tema=t=>/aulatech|tecnologias para (educar|aprender)|computadores para educar/.test(norm(t));
async function vivo(){const u='https://news.google.com/rss/search?q='+encodeURIComponent('"AulaTech Milagro" OR "Tecnologías para Educar" when:14d')+'&hl=es-419&gl=CO&ceid=CO:es-419';
 for(const p of['https://api.allorigins.win/raw?url=','https://corsproxy.io/?url='])try{const c=new AbortController(),t=setTimeout(()=>c.abort(),8000),r=await fetch(p+encodeURIComponent(u),{signal:c.signal});clearTimeout(t);if(!r.ok)continue;
  const x=new DOMParser().parseFromString(await r.text(),'text/xml'),g=(i,k)=>i.querySelector(k)?.textContent||'';
  const a=[...x.querySelectorAll('item')].map(i=>{const f=g(i,'source');return{titulo:g(i,'title').replace(' - '+f,''),fuente:f,link:g(i,'link'),fecha:new Date(g(i,'pubDate'))}}).filter(n=>n.titulo&&!isNaN(n.fecha)&&/^https:/.test(n.link)&&tema(n.titulo)).map(n=>({...n,fecha:n.fecha.toISOString()}));if(a.length)return a}catch(e){}return[]}
function une(a){const m=new Map(news.map(n=>[norm(n.titulo).slice(0,60),n]));a.forEach(n=>{const k=norm(n.titulo).slice(0,60);if(!m.has(k)&&/^https?:/.test(n.link))m.set(k,n)});news=[...m.values()].sort((x,y)=>new Date(y.fecha)-new Date(x.fecha)).slice(0,60)}
async function cargar(){if(cargando)return;cargando=true;const r=()=>tab==='hoy'&&pinta();r();const j=await jget('data/noticias.json');if(j){une(j.items||[]);upd=j.actualizado}r();une(await vivo());cargando=false;r()}
pinta();cargar();
jget('img/credits.json').then(j=>{if(j&&Object.keys(j).length){fotos=j;if(tab==='rumbo'||tab==='hoy'||(tab==='retos'&&!reto))pinta()}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
