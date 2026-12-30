/* Lógica de la página. El contenido está en lugares.js, viaje.js, rutas.js, mapas.js y ayuda.js */
{
const $ = s => document.querySelector(s), V = $("#vista");
const DS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const fecha = s => { const [a,m,d] = s.split("-").map(Number); return new Date(a, m-1, d); };
/* siempre la hora de Nueva York, aunque el celular siga con la de Argentina */
const ahoraNY = () => { const p = {}; new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(x => p[x.type]=x.value); return { f:p.year+"-"+p.month+"-"+p.day, m:+p.hour*60+ +p.minute }; };
const hoy = () => ahoraNY().f;
const num = f => fecha(f).getDate(), sem = f => DS[fecha(f).getDay()];
const larga = f => sem(f)+" "+num(f)+" de enero";
const mayus = s => s[0].toUpperCase()+s.slice(1);
const idDia = f => "d-"+f.slice(8);
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const guarda = { lee(k){ try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, pon(k,v){ try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } };
const hotel = LUGARES.hotel.q;
const ext = 'target="_blank" rel="noopener"';
const gmq = (dest, orig, modo) => "https://www.google.com/maps/dir/?api=1"+(orig ? "&origin="+encodeURIComponent(orig) : "")+"&destination="+encodeURIComponent(dest)+(modo ? "&travelmode="+modo : "");
const Q = l => LUGARES[l].q;
const PIE = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4" r="1.8"/><path d="M9 21l3-6-2-3 1-5 4 3 3 1M11 7l-4 3v3M12 15l4 6"/></svg>';
const BARCO = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14h18l-3 5H6zM6 14V9h12v5M10 9V5h4v4M3 22c2 0 2-1 4-1s3 1 5 1 3-1 5-1 2 1 4 1"/></svg>';
const bala = l => `<span class="bala${"NQRW".includes(l)?" osc":""}" style="--l:${LINEAS[l]}">${l}</span>`;
const balas = ls => `<span class="balas" role="img" aria-label="Línea ${ls.join(" o ")}">${ls.map(bala).join("")}</span>`;

/* ---------- prepara cada día ---------- */
for (const d of DIAS) {
  let prev = null, n = 0; const nu = {};
  for (const p of d.p) { if (!p.l) continue; p.desde = p.de || prev; prev = p.l; p.num = p.l === "hotel" ? "H" : nu[p.l] ||= ++n; }
}

/* ---------- plano de la isla, girado para que el norte de Manhattan quede arriba ---------- */
const G = 29*Math.PI/180, xy = ([a,o]) => { const y = a-40.75, x = (o+73.98)*.7576; return [ (x*Math.cos(G)-y*Math.sin(G))*3400+118, 176-(y*Math.cos(G)+x*Math.sin(G))*3400 ]; };
const poli = ps => "M"+ps.map(p => xy(p).map(v => v.toFixed(1)).join(" ")).join("L")+"Z";
const ISLA = [[40.8056,-73.9705],[40.7965,-73.977],[40.7857,-73.985],[40.7805,-73.9885],[40.7722,-73.9945],[40.7612,-74.0015],[40.7565,-74.0055],[40.748,-74.0085],[40.7425,-74.0095],[40.729,-74.0115],[40.7195,-74.013],[40.7175,-74.0165],[40.7065,-74.0185],[40.7015,-74.0155],[40.7008,-74.0115],[40.7035,-74.0055],[40.706,-74.001],[40.7085,-73.9985],[40.71,-73.9895],[40.7105,-73.9775],[40.715,-73.975],[40.727,-73.9715],[40.7355,-73.9745],[40.7435,-73.971],[40.7485,-73.9675],[40.7585,-73.9585],[40.7665,-73.9515],[40.7745,-73.943],[40.784,-73.943],[40.7925,-73.936]];
const PARQUE = [[40.7681,-73.9819],[40.7644,-73.973],[40.7969,-73.9493],[40.8003,-73.958]];
const BROOK = [[40.7391,-73.9612],[40.7215,-73.9635],[40.7125,-73.969],[40.705,-73.974],[40.7048,-73.987],[40.704,-73.993],[40.7025,-73.9975],[40.697,-74.001],[40.6885,-74.004],[40.676,-73.995],[40.66,-73.93],[40.80,-73.87],[40.779,-73.927],[40.77,-73.936],[40.757,-73.95],[40.7475,-73.9575]];
const linea = (a,b,c) => { const p=xy(a), q=xy(b); return `<line class="${c}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`; };
const base = `<path class="tierra" d="${poli(ISLA)}"/><path class="tierra" d="${poli(BROOK)}"/><path class="verde" d="${poli(PARQUE)}"/>${linea([40.7127,-74.0046],[40.7,-73.9895],"puente")}`;
function planoGrande() {
  const t = (p,s,c="") => { const [x,y]=xy(p); return `<text x="${x}" y="${y}" class="${c}">${s}</text>`; };
  const calle = (a,s) => { const [,y]=xy(a); return `<text x="4" y="${y}" class="calle">${s}</text>`; };
  return `<svg class="plano" viewBox="0 0 236 384" role="group" aria-label="Plano de Manhattan con la zona de cada día. El norte de la isla está arriba."><g aria-hidden="true">${base}
   ${calle([40.7857,-73.985],"Calle 79")}${calle([40.7722,-73.9945],"Calle 59")}${calle([40.7612,-74.0015],"Calle 42")}${calle([40.748,-74.0085],"Calle 23")}${calle([40.729,-74.0115],"Houston St")}
   ${t([40.7765,-73.9612],"Central Park","enpar")}${t([40.7005,-73.9745],"Brooklyn","zona")}</g>
   ${DIAS.filter(d => d.an).map(d => { const [x,y]=xy(d.an); return `<a href="#${idDia(d.f)}" aria-label="${larga(d.f)}: ${d.t}" class="${d.f===hoy()?"hoy":""}"><rect class="toque" x="${x-20}" y="${y-19}" width="40" height="38"/><rect class="cuadro" x="${x-13}" y="${y-13}" width="26" height="26"/><text x="${x}" y="${y+6}">${num(d.f)}</text></a>`; }).join("")}${(() => { const [x,y]=xy(LUGARES.hotel.ll); return `<g class="h"><circle cx="${x}" cy="${y}" r="8"/><text x="${x}" y="${y+3.7}">H</text></g>`; })()}</svg>`;
}
const planoChico = d => { const v = {}; return `<svg class="mini" viewBox="34 0 170 384" aria-hidden="true">${base}${d.p.filter(p => p.l && LUGARES[p.l].ll && !v[p.l] && (v[p.l]=1) && p.l !== "estatua").map(p => { const [x,y]=xy(LUGARES[p.l].ll); return `<circle cx="${x}" cy="${y}" r="7"/>`; }).join("")}</svg>`; };

/* ---------- inicio ---------- */
function estado() {
  const h = hoy(), a = DIAS[0].f, z = DIAS[DIAS.length-1].f;
  if (h < a) { const n = Math.round((fecha(a)-fecha(h))/864e5); return { t: n === 1 ? "Falta 1 día" : "Faltan "+n+" días", d: DIAS[0], b: "Ver el primer día" }; }
  if (h > z) return { t: "Fin del viaje", d: DIAS[DIAS.length-1], b: "Ver el último día" };
  const d = DIAS.find(x => x.f === h); return { t: "Hoy: "+d.t, d, b: "Ver el plan de hoy", hoy: 1 };
}
function inicio() {
  const e = estado();
  V.innerHTML = `<header class="cartel"><div class="w"><h1>Nueva York</h1><p>${e.hoy ? mayus(larga(e.d.f))+". "+e.t.slice(5)+"." : "2 al 9 de enero de 2027. "+e.t+"."}</p><a class="boton" href="#${idDia(e.d.f)}">${e.b}</a></div></header>
  <div class="w"><div class="portada"><div><h2>Dónde van cada día</h2><p class="gris">Toquen un número. La H es el hotel. Arriba es el norte de la isla, «Uptown».</p>${planoGrande()}</div>
  <div class="filas">${DIAS.map(d => `<a class="fila ${d.f===hoy()?"hoy":d.f<hoy()?"paso":""}" href="#${idDia(d.f)}"><div class="n">${num(d.f)}<span>${sem(d.f).slice(0,3)}</span></div><div><b>${d.t}</b><small>${d.zona}</small></div></a>`).join("")}</div></div>
  <div class="buscar"><label for="q">Buscar un lugar</label><input id="q" type="search" autocomplete="off" placeholder="MoMA, árbol, pizza…"><div class="res" id="res" aria-live="polite"></div></div>
  </div>`;
  $("#q").oninput = ev => {
    const q = norm(ev.target.value.trim()), r = []; if (q.length < 2) { $("#res").innerHTML = ""; return; }
    for (const d of DIAS) d.p.forEach((p,i) => { const l = LUGARES[p.l], n = p.t || l.n; const todo = [n, p.n||"", l ? [l.n,l.r,l.d,l.dir,...(l.v||[])].join(" ") : ""].join(" "); if (norm(todo).includes(q)) r.push([norm(n+" "+(l?.n||"")).includes(q)?0:1, d, i, n, p]); });
    r.sort((a,b) => a[0]-b[0]);
    $("#res").innerHTML = r.length ? r.slice(0,10).map(([,d,i,n,p]) => `<a href="#${idDia(d.f)}-${i}"><b>${n}</b><small>${mayus(larga(d.f))}, ${p.h}</small></a>`).join("") : '<p class="gris">No está en el itinerario. Prueben con otra palabra.</p>';
  };
}

/* ---------- cómo llegar ---------- */
const metros = m => m < 1000 ? Math.round(m/10)*10+" m" : (m/1000).toFixed(1).replace(".",",")+" km";
function boleto(v) {
  return `<div class="viaje ${v.o?"otra":""}">${v.o?'<p class="o">O si no</p>':""}<div class="lin">${balas(v.l)}<div>${v.s?`<p>Suben en <b>${v.s}</b>${v.w?`, a ${v.w} min a pie del hotel`:""}</p>`:""}${v.dir||v.c?`<p>${v.dir?`Sentido <b>${v.dir}</b>`:""}${v.c?`${v.dir?". El":"El"} tren dice <b>${v.c}</b>`:""}</p>`:""}<p>Bajan en <b>${v.b}</b>${v.n?`, ${v.n===1?"1 parada":v.n+" paradas"}`:""}</p></div></div>${v.p?`<p class="sal">${v.p}</p>`:""}</div>`;
}
function tramo(p) {
  if (!p.ir) return "";
  const [k, m, x] = p.ir, dest = p.l === "estatua" ? "St. George Terminal, Staten Island" : Q(p.l);
  if (k === "pie") { const T = TRAMOS[p.desde+">"+p.l]; return `<div class="ir">${PIE}<div><b>${T[0]} min a pie</b><span>${metros(T[1])} desde ${LUGARES[p.desde].n}</span></div><a ${ext} href="${gmq(dest, Q(p.desde), "walking")}" aria-label="Ver en Google Maps la ruta a pie hasta ${LUGARES[p.l].n}">Ver ruta</a></div>`; }
  if (k === "tte") return `<div class="ir">${BARCO}<div><b>${m} min en ferry</b><span>${x}</span></div><a ${ext} href="${gmq(dest, Q(p.desde), "transit")}" aria-label="Ver en Google Maps la ruta hasta ${LUGARES[p.l].n}">Ver ruta</a></div>`;
  const desdeHotel = !p.desde, alt = x.filter(v => v.o), pri = x.filter(v => !v.o);
  return `<div class="subte"><div class="tit"><b>${desdeHotel ? "Salgan del hotel "+m : "En subte, unos "+m+" min"}</b><a ${ext} href="${gmq(dest, desdeHotel ? hotel : Q(p.desde), "transit")}" aria-label="Ver en Google Maps la ruta en transporte hasta ${LUGARES[p.l].n}">Ver ruta</a></div>${pri.map(boleto).join("")}${alt.length ? `<details><summary>${alt.length===1?"Otra opción":"Otras opciones"}</summary>${alt.map(boleto).join("")}</details>` : ""}</div>`;
}
function parada(p, i, act) {
  const l = LUGARES[p.l], tit = p.t || l.n;
  return `<li id="p${i}" class="${p.add?"add":""}">${tramo(p)}<div class="par"><span class="marca ${l?"":"vacia"}">${l?p.num:""}</span>
   <p class="hora">${p.h}${p.add?' <span class="opt">Sumado</span>':""}${p.op?' <span class="opt">Opcional</span>':""}${act?'<span class="ahora">Ahora</span>':""}</p><h3>${tit}</h3>${l?.dir?`<p class="dir">${l.dir}</p>`:""}${p.n?`<p class="nota">${p.n}</p>`:""}${p.a?`<p class="pa">${p.a}</p>`:""}
   ${l?.d ? `<details class="ficha"><summary>${l.r}</summary><div class="in"><p>${l.d}</p>${l.v?`<h4>Para mirar</h4><ul class="mirar">${l.v.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</div></details>` : ""}
   ${l ? `<div class="enl"><a ${ext} href="${gmq(l.q)}">Llegar desde acá</a><button data-ver="${p.l}">En el mapa</button></div>` : ""}</div></li>`;
}
function actual(d) {
  const { f, m } = ahoraNY(); if (d.f !== f) return -1; let r = -1;
  d.p.forEach((p,i) => { const [a,b] = p.h.split(":"); if (+a*60+ +b <= m) r = i; }); return r;
}

/* ---------- día ---------- */
function dia(d, foco) {
  const i = DIAS.indexOf(d), act = actual(d), ant = DIAS[i-1], sig = DIAS[i+1];
  const pie = d.p.reduce((s,p) => s+(p.ir?.[0]==="pie" && !p.op ? TRAMOS[p.desde+">"+p.l][1] : 0), 0);
  V.innerHTML = `<header class="cab"><div class="w"><div><p class="volver"><a href="#inicio">Todo el viaje</a></p><div class="fecha"><div class="num">${num(d.f)}</div><div><p>${mayus(sem(d.f))}, enero</p><h1>${d.t}</h1><p>${d.zona}</p></div></div></div>${planoChico(d)}</div></header>
  <nav class="tira" aria-label="Días del viaje">${DIAS.map(q=>`<a href="#${idDia(q.f)}" ${q===d?'aria-current="page"':""}>${num(q.f)}<span>${sem(q.f).slice(0,3)}</span></a>`).join("")}</nav>
  <div class="w"><p class="resumen">${d.res}</p>
  <details class="ojo" ${act<1?"open":""}><summary>Para tener en cuenta</summary><ul>${d.a.map(a=>`<li>${a}</li>`).join("")}</ul></details>
  <section class="mapa" id="mapa" aria-label="Mapa del día"><div class="cuad" id="cuad"></div><div class="ctl" id="ctl"></div></section>
  <p class="aviso-mapa"><span class="ley"><i></i>Lo que ustedes pidieron</span> <span class="ley"><i class="b"></i>Lo que sumé</span> <span class="ley"><i class="c"></i>Hotel</span> ${pie?"Caminan "+metros(pie)+" entre paradas. ":""}El mapa funciona sin internet.</p>
  <ol class="reco">${d.p.map((p,j) => parada(p,j,j===act)).join("")}</ol>
  ${d.v ? `<section class="subte vuelta"><div class="tit"><h2>Volver al hotel</h2><a ${ext} href="${gmq(hotel, Q(d.p[d.p.length-1].l), "transit")}" aria-label="Ver en Google Maps la ruta al hotel">Ver ruta</a></div>${d.v.t?`<p>${d.v.t}</p>`:""}${(d.v.ir||[]).map(boleto).join("")}</section>` : ""}
  <div class="volver-h"><a ${ext} href="${gmq(hotel)}"><b>Ir al hotel desde donde estoy</b><span>${LUGARES.hotel.dir}</span></a></div>
  <nav class="sig" aria-label="Otros días">${ant?`<a href="#${idDia(ant.f)}"><small>Anterior, ${sem(ant.f)} ${num(ant.f)}</small>${ant.t}</a>`:""}${sig?`<a href="#${idDia(sig.f)}"><small>Siguiente, ${sem(sig.f)} ${num(sig.f)}</small>${sig.t}</a>`:""}</nav></div>`;
  $(".tira [aria-current]")?.scrollIntoView({inline:"center",block:"nearest"});
  mapa(d);
  if (foco != null && d.p[foco]) { const el = $("#p"+foco); el.querySelector(".ficha")?.setAttribute("open",""); el.scrollIntoView({block:"start"}); }
}

/* ---------- mapa ---------- */
let mp = null;
const descif = s => { let i=0,a=0,o=0; const r=[], f=()=>{ let b,k=0,v=0; do { b=s.charCodeAt(i++)-63; v|=(b&31)<<k; k+=5 } while(b>=32); return v&1?~(v>>1):v>>1 }; while(i<s.length){ a+=f(); o+=f(); r.push([a/1e5,o/1e5]) } return r; };
const cadenas = d => { const r=[]; let c=null; for (const p of d.p) { if (!p.l || p.x) continue; if (p.ir?.[0]==="pie") { if (c && c[c.length-1]===p.desde) c.push(p.l); else r.push(c=[p.desde,p.l]); } else c=null; } return r; };
const dentro = ll => Object.values(MAPAS).some(([a,b]) => ll[0]>a[0] && ll[0]<b[0] && ll[1]>a[1] && ll[1]<b[1]);
function mapa(d) {
  if (typeof L === "undefined") { $("#mapa").remove(); return; }
  const chico = matchMedia("(pointer:coarse)").matches, ps = d.p.filter(p => p.l), LL = k => LUGARES[k].ll;
  mp = L.map("cuad", { dragging: !chico, scrollWheelZoom: false, zoomSnap: .25, minZoom: 11, maxZoom: 18 });
  mp.attributionControl.setPrefix(false);
  for (const m in MAPAS) L.imageOverlay("mapas/"+m+".webp", MAPAS[m], { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', zIndex: m==="manhattan"?2:1 }).addTo(mp);
  /* con internet se suma el detalle en vivo; sin internet queda el mapa guardado */
  if (navigator.onLine && location.protocol === "https:" && !/claude/.test(location.hostname))
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, errorTileUrl: "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" }).addTo(mp);
  for (const k of cadenas(d)) { const s = TRAZOS[k.join(">")], pts = s ? descif(s) : k.map(LL); L.polyline(pts, { color:"#fff", weight:10, opacity:.95 }).addTo(mp); L.polyline(pts, { color:"#111", weight:5 }).addTo(mp); }
  for (const p of ps) if (p.ir && p.ir[0] !== "pie" && p.desde) L.polyline([LL(p.desde), LL(p.l)], { color: p.ir[0]==="sub" ? LINEAS[p.ir[2][0].l[0]] : "#0062CF", weight:5, dashArray:"1 10" }).addTo(mp);
  const marcas = {};
  for (const p of ps) if (!marcas[p.l]) marcas[p.l] = L.marker(LL(p.l), { title:LUGARES[p.l].n, alt:LUGARES[p.l].n, icon:L.divIcon({ className:"pin"+(p.add?" add":""), html:p.num }) }).bindPopup("<b>"+LUGARES[p.l].n+"</b><br>"+p.h).addTo(mp);
  marcas.hotel?.remove(); marcas.hotel = L.marker(LL("hotel"), { title:"El hotel", alt:"El hotel", zIndexOffset:-500, icon:L.divIcon({ className:"pin hot", html:"H" }) }).bindPopup("<b>El hotel</b><br>22 East 38th Street").addTo(mp);
  let sel = 0, yo = null; const ctl = $("#ctl"), caja = $("#mapa");
  const encuadra = () => mp.fitBounds(d.z[sel].l.map(LL), { padding:[36,36], maxZoom:16.25, animate:false });
  encuadra();
  const pinta = () => { const g = caja.classList.contains("grande"); ctl.innerHTML = (d.z.length>1 ? d.z.map((z,j)=>`<button data-z="${j}" aria-pressed="${j===sel}">${z.n}</button>`).join("") : "")+`<button data-g>${g?"Cerrar mapa":"Agrandar mapa"}</button><button data-yo>Dónde estoy</button>`; };
  const tam = g => { caja.classList.toggle("grande", g); document.body.style.overflow = g ? "hidden" : ""; if (chico) mp.dragging[g?"enable":"disable"](); mp.scrollWheelZoom[g?"enable":"disable"](); mp.invalidateSize({animate:false}); pinta(); };
  pinta();
  ctl.onclick = e => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.z) { sel = +b.dataset.z; encuadra(); pinta(); }
    else if ("g" in b.dataset) { tam(!caja.classList.contains("grande")); encuadra(); }
    else { if (!navigator.geolocation) { b.textContent = "GPS no disponible"; return; } b.textContent = "Buscando…";
      navigator.geolocation.getCurrentPosition(g => { const ll=[g.coords.latitude,g.coords.longitude]; yo?.remove(); yo = L.marker(ll,{icon:L.divIcon({className:"pin yo",html:""})}).addTo(mp); if (dentro(ll)) { mp.setView(ll, Math.max(mp.getZoom(),15)); b.textContent = "Dónde estoy"; } else b.textContent = "Están fuera del mapa"; }, () => b.textContent = "Activen la ubicación", { enableHighAccuracy:true, timeout:15000 }); } };
  V.onclick = e => { const b = e.target.closest("[data-ver]"); if (!b) return; const m = marcas[b.dataset.ver];
    if (chico) tam(true); else caja.scrollIntoView({block:"center"}); mp.setView(m.getLatLng(), 16, {animate:false}); m.openPopup(); };
  mp.cierra = () => tam(false);
}
addEventListener("keydown", e => { if (e.key === "Escape" && $(".mapa.grande")) mp.cierra(); });

/* ---------- moverse y datos ---------- */
function ayuda(k) { V.innerHTML = `<div class="w sec">${AYUDA[k].replace(/\{\{([A-Z0-9 ]+)\}\}/g, (_,l) => balas(l.split(" ")))}</div>`; estadoSW(); }
async function estadoSW() {
  const e = $("#sw"); if (!e) return;
  if (!("serviceWorker" in navigator) || !/^http/.test(location.protocol) || /claude/.test(location.hostname)) { $("#sinred")?.remove(); return; }
  try { const r = await navigator.serviceWorker.getRegistration(), n = await caches.keys();
    e.textContent = r?.active && n.some(x=>x.startsWith("nyc-")) ? "Lista: la página y los mapas ya están guardados en este celular. Google Maps y los sitios oficiales sí necesitan conexión." : "Se está guardando. Dejen la página abierta con wifi un minuto y vuelvan a entrar acá."; } catch { e.textContent = "Este navegador no permite guardar la página. Prueben con Chrome o Safari, sin modo incógnito."; }
}

/* ---------- navegación ---------- */
function ir() {
  mp?.remove(); mp = null; V.onclick = null; document.body.style.overflow = "";
  const h = location.hash.slice(1), m = /^d-(\d\d)(?:-(\d+))?$/.exec(h); let s = "inicio", foco = null, d;
  if (m && (d = DIAS.find(d => d.f.endsWith("-"+m[1])))) { foco = m[2]; dia(d, foco); if (d.f === hoy()) s = "hoy"; }
  else if (h === "hoy") { d = estado().d; dia(d); s = h; const a = $("#p"+actual(d)); if (a) { a.scrollIntoView({block:"center"}); foco = 1; } }
  else if (h === "moverse" || h === "datos") { ayuda(h); s = h; }
  else inicio();
  document.querySelectorAll("#menu a").forEach(a => a.dataset.s === s ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  if (foco == null) scrollTo(0,0);
}
addEventListener("hashchange", ir); ir();
if ("serviceWorker" in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register("sw.js").then(() => { navigator.storage?.persist?.(); return navigator.serviceWorker.ready; }).then(estadoSW).catch(() => {});
}
