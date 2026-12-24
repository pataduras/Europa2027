/* Lógica de la página. El contenido está en lugares.js, viaje.js, rutas.js y mapas.js */
{
const $ = s => document.querySelector(s), V = $("#vista");
const DS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const MS = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const fecha = s => { const [a,m,d] = s.split("-").map(Number); return new Date(a, m-1, d); };
const clave = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const larga = s => { const d = fecha(s); return DS[d.getDay()]+" "+d.getDate()+" de "+MS[d.getMonth()]; };
const corta = s => { const d = fecha(s); return DS[d.getDay()].slice(0,3)+" "+d.getDate()+"/"+(d.getMonth()+1); };
const mayus = s => s[0].toUpperCase()+s.slice(1);
const idDia = f => "d-"+f.slice(5).replace("-","");
const col = c => `--c:${CIUDADES[c].c};--ct:${CIUDADES[c].t}`;
const hoy = () => clave(new Date());
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const guarda = { lee(k){ try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, pon(k,v){ try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } };
const I = {
 pie:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4" r="1.8"/><path d="M9 21l3-6-2-3 1-5 4 3 3 1M11 7l-4 3v3M12 15l4 6"/></svg>',
 tte:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4M9 14h0M15 14h0"/></svg>',
 v:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M12 9L3 14M12 9l9 5M12 18l-4 3M12 18l4 3"/></svg>'
}; I.t = I.tte;
const gm = (l, desde, modo) => "https://www.google.com/maps/dir/?api=1"+(desde ? "&origin="+encodeURIComponent(LUGARES[desde].q) : "")+"&destination="+encodeURIComponent(LUGARES[l].q)+(modo ? "&travelmode="+modo : "");
const ext = 'target="_blank" rel="noopener"';

/* ---------- prepara cada día: números, origen de cada tramo ---------- */
for (const d of DIAS) {
  let prev = null, n = 0; const num = {};
  for (const p of d.p) {
    if (!p.l) continue;
    p.desde = p.de || prev; prev = p.l;
    p.casa = p.l.endsWith("hostel") || p.l === "generator";
    if (p.casa) p.num = "H"; else p.num = num[p.l] ||= ++n;
  }
}

/* ---------- inicio ---------- */
function estado() {
  const h = hoy(), a = DIAS[0].f, z = DIAS[DIAS.length-1].f;
  if (h < a) { const n = Math.round((fecha(a)-fecha(h))/864e5); return { t: n === 1 ? "Falta 1 día" : "Faltan "+n+" días", p: "El viaje empieza el "+larga(a)+".", d: DIAS[0], b: "Ver el primer día" }; }
  if (h > z) return { t: "Fin del viaje", p: "Quedan los recuerdos y el recorrido completo.", d: DIAS[DIAS.length-1], b: "Ver el último día" };
  const d = DIAS.find(x => x.f === h); return { t: d.t, p: "Hoy, "+larga(h)+", en "+CIUDADES[d.c].n+".", d, b: "Ver el plan de hoy" };
}
const chip = d => { const x = fecha(d.f), h = hoy(); return `<a href="#${idDia(d.f)}" class="${d.f===h?"hoy":d.f<h?"paso":""}" aria-label="${larga(d.f)}: ${d.t}"><b>${x.getDate()}</b><span>${DS[x.getDay()].slice(0,3)}</span></a>`; };
function inicio() {
  const e = estado();
  V.innerHTML = `<header class="cartel" style="${col(e.d.c)}"><div class="w"><h1>${e.t}</h1><p>${e.p}</p><a class="boton" href="#${idDia(e.d.f)}">${e.b}</a></div></header>
  <div class="w"><div class="buscar"><label for="q">Buscar un lugar o museo</label><input id="q" type="search" autocomplete="off" placeholder="Louvre, Abbey Road, Orloj…"><div class="res" id="res" aria-live="polite"></div></div>
  <div class="red">${Object.entries(CIUDADES).map(([k,c]) => { const ds = DIAS.filter(d => d.c === k), t = TRASLADOS.find(t => t[0] > ds[0].f && t[2] === c.n && (c.vuelta || t[3] !== "Buenos Aires"));
    return `<section class="est" style="${col(k)}"><h2><a href="#c-${k}">${c.n}${c.vuelta?", la vuelta":""}</a></h2><p class="pais">${c.p}, ${c.f}</p><div class="dias">${ds.map(chip).join("")}</div>${t?`<p class="tramo">${I[t[1]]}<span>${t[1]==="v"?"Vuelo":"Tren"} a ${t[3]}, ${corta(t[0])}, ${t[4]} a ${t[5]}</span></p>`:""}</section>`; }).join("")}
  <section class="est" style="--c:var(--ink)"><h2>Buenos Aires</h2><p class="pais">Argentina</p></section></div></div>`;
  $("#q").oninput = ev => {
    const q = norm(ev.target.value.trim()); if (q.length < 2) { $("#res").innerHTML = ""; return; }
    const r = [];
    for (const d of DIAS) d.p.forEach((p,i) => { const l = LUGARES[p.l], txt = (p.t||"")+" "+(l ? l.n+" "+(l.r||"")+" "+(l.v||[]).join(" ") : "")+" "+(p.n||""); const n = p.t || l.n;
      if (norm(txt).includes(q)) r.push([norm(n+" "+(l?.n||"")).includes(q)?0:1, d, i, n, p]); });
    r.sort((a,b) => a[0]-b[0]);
    $("#res").innerHTML = r.length ? r.slice(0,12).map(([,d,i,n,p]) => `<a href="#${idDia(d.f)}-${i}"><b>${n}</b><small>${mayus(larga(d.f))}${p.h?", "+p.h:""}, ${CIUDADES[d.c].n}</small></a>`).join("") : '<p class="gris" style="padding-block:10px">No aparece en el itinerario. Probá con otra palabra.</p>';
  };
}

/* ---------- ciudad ---------- */
function ciudad(k) {
  const c = CIUDADES[k], h = LUGARES[c.h], ds = DIAS.filter(d => d.c === k), gs = Object.entries(GUIAS).filter(([,g]) => g.c === k);
  V.innerHTML = `<header class="cab" style="${col(k)}"><div class="w"><p class="volver"><a href="#inicio">Todo el viaje</a></p><h1>${c.n}</h1><p>${c.p}, ${c.f}. ${c.noches} noches.</p></div></header>
  <div class="w sec" style="${col(k)}"><div class="filas">${ds.map(d => { const x = fecha(d.f); return `<a class="fila" href="#${idDia(d.f)}"><div class="n">${x.getDate()}<span>${DS[x.getDay()].slice(0,3)}</span></div><div><b>${d.t}</b><small>${[...new Set(d.p.filter(p=>p.l&&!p.casa&&!p.ic).map(p=>LUGARES[p.l].n))].slice(0,5).join(", ")||d.p[0].t}</small></div></a>`; }).join("")}</div>
  <h2>Dónde dormís</h2><p><b>${h.n}</b></p><p>${h.d}</p><div class="enl"><a class="p" ${ext} href="${gm(c.h)}">Ir al hostel desde donde estoy</a></div>
  ${gs.length?`<h2>Guías de museos</h2><ul class="lista">${gs.map(([i,g])=>`<li><a href="#g-${i}"><b>${g.n}</b></a>, ${corta(g.f)}</li>`).join("")}</ul>`:""}
  <h2>Datos útiles</h2><ul class="lista">${c.tips.map(t=>`<li>${t}</li>`).join("")}</ul></div>`;
}

/* ---------- día ---------- */
function tramo(p) {
  if (!p.ir || !p.desde || p.desde === p.l) return "";
  const pie = p.ir[0] === "pie", T = TRAMOS[p.desde+">"+p.l];
  const m = pie ? T[0] : p.ir[1], dist = pie ? (T[1] < 1000 ? Math.round(T[1]/10)*10+" m" : (T[1]/1000).toFixed(1).replace(".",",")+" km") : "";
  const bici = /bici/i.test(p.ir[2]||"");
  return `<div class="ir">${pie?I.pie:I.tte}<div><b>${pie ? m+" min a pie" : m+" min"+(bici?" en bici":" en transporte")}</b><span>${pie ? dist+" desde "+LUGARES[p.desde].n : p.ir[2]+(p.ir[3]?", según tu plan":", estimado")}</span></div><a ${ext} href="${gm(p.l, p.desde, pie?"walking":bici?"bicycling":"transit")}" aria-label="Ver la ruta hasta ${LUGARES[p.l].n} en Google Maps">Ver ruta</a></div>`;
}
function parada(p, i, act) {
  const l = LUGARES[p.l], tit = p.t || l.n, marca = p.ic ? `<span class="marca">${I[p.ic]}</span>` : l ? `<span class="marca ${p.casa?"casa":""}">${p.num}</span>` : '<span class="marca vacia"></span>';
  return `<li id="p${i}">${tramo(p)}${""}<div class="par" style="position:relative"><span style="position:absolute;left:-44px;top:0">${marca}</span>
   <p class="hora">${p.h||"A continuación"}${p.op?' <span class="opt">(opcional)</span>':""}${act?'<span class="ahora">Ahora</span>':""}</p><h3>${tit}</h3>${p.n?`<p class="nota">${p.n}</p>`:""}${p.a?`<p class="pa">${p.a}</p>`:""}
   ${l && (l.d || l.q) ? `<details class="ficha"><summary>${l.d ? (l.r||l.n) : "Cómo llegar"}</summary><div class="in">${l.d?`<p>${l.d}</p>`:""}${l.v?`<h4>Para mirar</h4><ul class="mirar">${l.v.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}<div class="enl">${l.g?`<a class="p" href="#g-${l.g}">Abrir la guía del museo</a>`:""}<a ${ext} href="${gm(p.l)}">Ir desde donde estoy</a><button data-ver="${p.l}">Ver en el mapa</button></div></div></details>` : ""}</div></li>`;
}
function actual(d) {
  if (d.f !== hoy()) return -1;
  const n = new Date(), m = n.getHours()*60+n.getMinutes(); let r = -1;
  d.p.forEach((p,i) => { const x = /(\d{1,2}):(\d{2})/.exec(p.h||""); if (x && !/^Hasta/.test(p.h) && +x[1]*60+ +x[2] <= m) r = i; }); return r;
}
function dia(f, foco) {
  const i = DIAS.findIndex(d => d.f === f), d = DIAS[i], c = CIUDADES[d.c], x = fecha(f), act = actual(d), ant = DIAS[i-1], sig = DIAS[i+1];
  const pie = d.p.reduce((s,p) => s+(p.ir?.[0]==="pie" && !p.op ? TRAMOS[p.desde+">"+p.l][1] : 0), 0);
  V.innerHTML = `<div style="${col(d.c)}"><header class="cab"><div class="w"><p class="volver"><a href="#c-${d.c}">${c.n}, ${c.p}</a><a href="#inicio">Todo el viaje</a></p><div class="fecha"><div class="num">${x.getDate()}</div><div><p>${mayus(DS[x.getDay()])}, ${MS[x.getMonth()]}</p><h1>${d.t}</h1></div></div></div></header>
  <nav class="tira" aria-label="Días en ${c.n}">${DIAS.filter(q=>q.c===d.c).map(q=>{const y=fecha(q.f);return `<a href="#${idDia(q.f)}" ${q===d?'aria-current="page"':""}>${y.getDate()}<span>${DS[y.getDay()].slice(0,3)}</span></a>`}).join("")}</nav>
  <div class="w">${d.a?.length?`<section class="ojo"><h2>Para tener en cuenta</h2><ul>${d.a.map(a=>`<li>${a}</li>`).join("")}</ul></section>`:""}
  <section class="mapa" id="mapa"><div class="cuad" id="cuad"></div><div class="ctl" id="ctl"></div></section>
  <p class="aviso-mapa" id="avisoMapa">${pie?"Línea llena: a pie, "+(pie/1000).toFixed(1).replace(".",",")+" km en total. ":""}Línea punteada: en transporte. El mapa funciona sin internet.</p>
  <ol class="reco" style="list-style:none;padding-left:0;margin-top:0">${d.p.map((p,j)=>parada(p,j,j===act)).join("")}</ol>
  <nav class="sig" aria-label="Otros días">${ant?`<a href="#${idDia(ant.f)}"><small>Anterior, ${corta(ant.f)}</small>${ant.t}</a>`:""}${sig?`<a href="#${idDia(sig.f)}"><small>Siguiente, ${corta(sig.f)}</small>${sig.t}</a>`:""}</nav></div></div>`;
  $(".tira [aria-current]")?.scrollIntoView({inline:"center",block:"nearest"});
  mapa(d);
  if (foco != null && d.p[foco]) { const el = $("#p"+foco); el.querySelector("details")?.setAttribute("open",""); el.scrollIntoView({block:"start"}); }
}

/* ---------- mapa ---------- */
let mp = null;
const descif = s => { let i=0,a=0,o=0; const r=[], f=()=>{ let b,k=0,v=0; do { b=s.charCodeAt(i++)-63; v|=(b&31)<<k; k+=5 } while(b>=32); return v&1?~(v>>1):v>>1 }; while(i<s.length){ a+=f(); o+=f(); r.push([a/1e5,o/1e5]) } return r; };
const cadenas = d => { const r=[]; let c=null; for (const p of d.p) { if (!p.l || p.x) continue; if (p.ir?.[0]==="pie") { if (c && c[c.length-1]===p.desde) c.push(p.l); else r.push(c=[p.desde,p.l]); } else c=null; } return r; };
const dentro = (m, ll) => { const [a,b] = MAPAS[m]; return ll[0]>a[0] && ll[0]<b[0] && ll[1]>a[1] && ll[1]<b[1]; };
function mapa(d) {
  const ps = d.p.filter(p => p.l), base = d.m || CIUDADES[d.c].mapa;
  const ms = Object.keys(MAPAS).filter(m => ps.some(p => dentro(m, LUGARES[p.l].ll))).sort((a,b) => (b===base)-(a===base));
  if (!ms.length || typeof L === "undefined") { $("#mapa").remove(); $("#avisoMapa").remove(); return; }
  const chico = matchMedia("(pointer:coarse)").matches;
  mp = L.map("cuad", { dragging: !chico, scrollWheelZoom: false, zoomSnap: .25, minZoom: 11, maxZoom: 18, attributionControl: true });
  mp.attributionControl.setPrefix(false);
  const marcas = {}, vistos = {};
  const nombre = m => mayus(m).replace("Paris","París").replace("Amsterdam","Ámsterdam").replace("Berlin","Berlín");
  for (const m of ms) L.imageOverlay("mapas/"+m+".webp", MAPAS[m], { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(mp);
  /* con internet se suma el detalle en vivo; sin internet queda el mapa guardado */
  if (navigator.onLine && location.protocol === "https:" && !/claude/.test(location.hostname))
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, errorTileUrl: "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" }).addTo(mp);
  const c = CIUDADES[d.c], tinta = d.c === "ber" ? "#16181d" : c.c;
  const linea = (pts, op) => { L.polyline(pts, { color:"#fff", weight:op.weight+4, opacity:.9 }).addTo(mp); L.polyline(pts, op).addTo(mp); };
  for (const k of cadenas(d)) { const s = TRAZOS[k.join(">")]; linea(s ? descif(s) : k.map(q => LUGARES[q].ll), { color: tinta, weight: 5 }); }
  for (const p of ps) if (p.ir?.[0]==="tte" && ms.some(m => dentro(m,LUGARES[p.l].ll) && dentro(m,LUGARES[p.desde].ll))) L.polyline([LUGARES[p.desde].ll, LUGARES[p.l].ll], { color:"#16181d", weight:3, dashArray:"2 9", opacity:.75 }).addTo(mp);
  for (const p of ps) { if (vistos[p.l]) continue; vistos[p.l] = 1; const l = LUGARES[p.l]; if (!ms.some(m => dentro(m,l.ll))) continue;
    marcas[p.l] = L.marker(l.ll, { title:l.n, alt:l.n, zIndexOffset:p.casa?-500:0, icon:L.divIcon({ className:"pin"+(p.casa?" casa":""), html:p.num }) }).bindPopup(l.n+(p.h?"<br>"+p.h:"")).addTo(mp);
  }
  const encuadra = m => { const pts = ps.filter(p => dentro(m,LUGARES[p.l].ll)).map(p => LUGARES[p.l].ll); if (pts.length > 1) mp.fitBounds(pts, { padding:[34,34], maxZoom:16.5, animate:false }); else mp.setView(pts[0], 15); };
  let sel = ms[0]; encuadra(sel);
  const ctl = $("#ctl"), caja = $("#mapa");
  const pinta = () => { const g = caja.classList.contains("grande"); ctl.innerHTML = (ms.length>1 ? ms.map(m=>`<button data-m="${m}" aria-pressed="${m===sel}">${nombre(m)}</button>`).join("") : "")+`<button data-g>${g?"Cerrar mapa":"Agrandar mapa"}</button><button data-yo>Dónde estoy</button>`; };
  const tam = g => { caja.classList.toggle("grande", g); document.body.style.overflow = g ? "hidden" : ""; if (chico) mp.dragging[g?"enable":"disable"](); mp.scrollWheelZoom[g?"enable":"disable"](); mp.invalidateSize({animate:false}); pinta(); };
  pinta();
  let yo = null;
  ctl.onclick = e => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.m) { sel = b.dataset.m; encuadra(sel); pinta(); }
    else if ("g" in b.dataset) { tam(!caja.classList.contains("grande")); encuadra(sel); }
    else { b.textContent = "Buscando…"; if (!navigator.geolocation) { b.textContent = "GPS no disponible"; return; }
      navigator.geolocation.getCurrentPosition(g => { const ll=[g.coords.latitude,g.coords.longitude]; yo?.remove(); yo = L.marker(ll,{icon:L.divIcon({className:"pin yo",html:""})}).addTo(mp); if (ms.some(m=>dentro(m,ll))) { mp.setView(ll, Math.max(mp.getZoom(),15)); b.textContent = "Dónde estoy"; } else b.textContent = "Estás fuera de este mapa"; }, () => b.textContent = "Activá el permiso de ubicación", { enableHighAccuracy:true, timeout:15000 }); } };
  V.onclick = e => { const b = e.target.closest("[data-ver]"); if (!b) return; const m = marcas[b.dataset.ver];
    if (!m) { b.textContent = "Queda fuera del mapa guardado"; return; }
    if (chico) tam(true); else caja.scrollIntoView({block:"center"}); mp.setView(m.getLatLng(), 16, {animate:false}); m.openPopup(); };
  mp.cierra = () => tam(false);
}
addEventListener("keydown", e => { if (e.key === "Escape" && $(".mapa.grande")) mp.cierra(); });

/* ---------- museos y datos ---------- */
function museos() {
  V.innerHTML = `<div class="w sec"><h1>Guías de museos</h1><p>Tus recorridos, con qué mirar en cada obra y los planos oficiales.</p><div class="filas">${Object.entries(GUIAS).map(([k,g])=>{const x=fecha(g.f);return `<a class="fila" style="${col(g.c)}" href="#g-${k}"><div class="n">${x.getDate()}<span>${MS[x.getMonth()].slice(0,3)}</span></div><div><b>${g.n}</b><small>${CIUDADES[g.c].n}, ${g.h}</small></div></a>`}).join("")}</div></div>`;
}
const TIT = f => f.startsWith("guia") ? "Tu guía de bolsillo" : "Plano, hoja "+(f.match(/\d$/)?.[0]||1);
function guia(k) {
  const g = GUIAS[k];
  V.innerHTML = `<div style="${col(g.c)}"><header class="cab"><div class="w"><p class="volver"><a href="#museos">Museos</a><a href="#${idDia(g.f)}">Ver el día</a></p><h1>${g.n}</h1><p>${mayus(larga(g.f))}, ${g.h}</p></div></header>
  <div class="w" style="padding-top:18px"><section class="ojo"><ul>${g.i.map(a=>`<li>${a}</li>`).join("")}</ul></section><h2>Planos y guía</h2><div class="laminas">${g.img.map(f=>`<button data-img="${f}" aria-label="Ampliar: ${TIT(f)}"><img loading="lazy" src="guias/${f}.webp" alt="${TIT(f)}"></button>`).join("")}</div>
  ${g.s.map(s=>`<section class="paso-m"><p class="hora">${s.h}</p><h2>${s.t}</h2>${s.o.map(o=>`<div class="obra"><b>${o[0]}</b><i>${o[1]}</i>${o[2]?`<p>${o[2]}</p>`:""}</div>`).join("")}</section>`).join("")}</div></div>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-img]"); if (!b) return; $("#visorI").src = "guias/"+b.dataset.img+".webp"; $("#visorI").alt = TIT(b.dataset.img); $("#visorI").className = ""; $("#visorT").textContent = TIT(b.dataset.img); $("#visor").showModal(); });
$("#visorX").onclick = () => $("#visor").close();
$("#visorI").onclick = e => { const i = e.target, L0 = i.parentNode, fx = e.offsetX/i.clientWidth, fy = e.offsetY/i.clientHeight; i.classList.toggle("z"); if (i.classList.contains("z")) { L0.scrollLeft = fx*i.clientWidth-L0.clientWidth/2; L0.scrollTop = fy*i.clientHeight-L0.clientHeight/2; } };

function datos() {
  V.innerHTML = `<div class="w sec"><h1>Datos del viaje</h1>
  <h2>Uso sin internet</h2><p id="sw">Comprobando…</p>
  <h2>Emergencias</h2><p><span class="tel"><a href="tel:112">112</a></span> en todos los países del viaje, también en el Reino Unido (donde además funciona el <a href="tel:999">999</a>).</p>
  <h2>Traslados entre ciudades</h2><ul class="lista">${TRASLADOS.map(t=>`<li><b>${t[2]} a ${t[3]}</b><br>${mayus(corta(t[0]))}, ${t[4]} a ${t[5]}. ${t[1]==="v"?"Vuelo":"Tren"}, ${t[6]}.</li>`).join("")}</ul>
  <h2>Hostels</h2><ul class="lista">${Object.values(CIUDADES).map(c=>`<li><b>${LUGARES[c.h].n}</b><br>${c.n}, ${c.f}, ${c.noches} noches.<br><a ${ext} href="${gm(c.h)}">Cómo llegar</a></li>`).join("")}</ul>
  <h2>Documentos para entrar</h2><ul class="lista"><li>Reino Unido: con pasaporte argentino hace falta la ETA. Cuesta £20 y se tramita en <a ${ext} href="https://www.gov.uk/eta/apply">gov.uk</a>.</li><li>Unión Europea: la ETIAS todavía no está en funcionamiento y no tenía fecha de inicio confirmada en la última consulta. Revisalo antes de salir en <a ${ext} href="https://travel-europe.europa.eu/etias_es">el sitio oficial</a>.</li><li>Si viajan con pasaporte de un país de la UE, estas reglas cambian.</li></ul>
  <h2>De dónde sale esta información</h2><p>Los horarios y precios son los de tus itinerarios. Los avisos en amarillo sobre horarios y cierres se consultaron en internet el 24 de diciembre de 2026: reconfirmalos unos días antes de cada visita. Los minutos a pie se calcularon con OpenStreetMap; los de transporte dicen si salen de tu plan o si son una estimación.</p><p class="gris" style="margin-top:12px">Mapas © colaboradores de OpenStreetMap, licencia ODbL. Mapa interactivo: Leaflet. Tipografía: Overpass.</p></div>`;
  estadoSW();
}
async function estadoSW() {
  const e = $("#sw"); if (!e) return;
  if (!("serviceWorker" in navigator) || !/^http/.test(location.protocol) || /claude/.test(location.hostname)) { e.textContent = location.protocol === "file:" ? "Estás abriendo los archivos guardados en tu dispositivo: funciona sin internet, salvo los enlaces a Google Maps y a sitios oficiales." : "En esta vista previa hace falta internet. Al publicarla en GitHub Pages se guarda sola en el celular."; return; }
  try { const r = await navigator.serviceWorker.getRegistration(), n = await caches.keys(), c = n.find(x=>x.startsWith("europa-"));
    e.textContent = r?.active && c ? "Lista: la página, los mapas y las guías ya están guardados en este dispositivo. Los enlaces a Google Maps y a sitios oficiales sí necesitan conexión." : "Se está guardando. Dejá la página abierta con wifi un minuto y volvé a entrar acá."; } catch { e.textContent = "Este navegador no permite guardar la página. Probá con Chrome o Safari, sin modo incógnito."; }
}

/* ---------- navegación ---------- */
function ir() {
  mp?.remove(); mp = null; V.onclick = V.onchange = null; document.body.style.overflow = "";
  const h = location.hash.slice(1); let m, s = "inicio", foco = null;
  if (m = /^d-(\d\d)(\d\d)(?:-(\d+))?$/.exec(h)) { const f = "2027-"+m[1]+"-"+m[2]; if (DIAS.some(d=>d.f===f)) { foco = m[3]; dia(f, foco); s = f === hoy() ? "hoy" : "inicio"; } else inicio(); }
  else if ((m = /^c-(\w+)$/.exec(h)) && CIUDADES[m[1]]) ciudad(m[1]);
  else if ((m = /^g-(\w+)$/.exec(h)) && GUIAS[m[1]]) { guia(m[1]); s = "museos"; }
  else if (h === "museos") { museos(); s = h; } else if (h === "datos") { datos(); s = h; }
  else if (h === "hoy") { const e = estado().d; dia(e.f); s = h; const a = $("#p"+actual(e)); if (a) { a.scrollIntoView({block:"center"}); foco = 1; } }
  else inicio();
  document.querySelectorAll("#menu a").forEach(a => a.dataset.s === s ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  if (foco == null) scrollTo(0,0);
}
addEventListener("hashchange", ir); ir();
if ("serviceWorker" in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register("sw.js").then(() => { navigator.storage?.persist?.(); return navigator.serviceWorker.ready; }).then(estadoSW).catch(() => {});
}
