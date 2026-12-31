/* Carnet de voyage : rendu des pages à partir de data.js */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const T = window.TRIP || TRIP;
  const root = document.documentElement;

  // ---------- Utilitaires ----------
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const parseDate = (s) => {
    const [y, m, d] = String(s).slice(0, 10).split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayISO = () => iso(new Date());
  const addDays = (s, n) => { const d = parseDate(s); d.setDate(d.getDate() + n); return iso(d); };
  const dayDiff = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000);
  const fmtDate = (s, opts = { weekday: "long", day: "numeric", month: "long" }) =>
    parseDate(s).toLocaleDateString("fr-FR", opts);
  const fmtShort = (s) => fmtDate(s, { day: "numeric", month: "short" });
  const nuits = (n) => `${n} nuit${n > 1 ? "s" : ""}`;
  const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  // Logements : lien vers l'app Plans de l'iPhone, à l'adresse exacte (champ « plans » dans data.js)
  const plansUrl = (h) => `https://maps.apple.com/?address=${encodeURIComponent(h.plans.adresse)}&ll=${h.plans.gps.join(",")}&q=${encodeURIComponent(h.titre)}`;
  const store = {
    get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* navigation privée */ } },
  };

  const PAYS = {
    japon: { label: "Japon", flag: "🇯🇵", tz: "Asia/Tokyo", devise: "JPY" },
    thailande: { label: "Thaïlande", flag: "🇹🇭", tz: "Asia/Bangkok", devise: "THB" },
  };
  const TYPE_ICON = {
    transport: "🚕", train: "🚆", vol: "✈️", hotel: "🏨", visite: "📷", repas: "🍜",
    temple: "🛕", sanctuaire: "⛩️", onsen: "♨️", spa: "💆", bateau: "🛥️", the: "🍵",
    velo: "🚲", bagages: "🧳", fete: "🎍", shopping: "🛍️", nature: "🌿", plage: "🌊",
    soiree: "🌙", autre: "📍",
  };

  // ---------- Données dérivées ----------
  const jours = [...(T.jours || [])].sort((a, b) => a.date.localeCompare(b.date));
  const etapes = [...(T.etapes || [])].sort((a, b) => a.du.localeCompare(b.du));
  const debut = T.debut || etapes[0]?.du;
  const fin = T.fin || etapes[etapes.length - 1]?.au;
  const debutThai = etapes.find((e) => e.pays === "thailande")?.du || fin;

  // Pays d'une date : Japon jusqu'à la veille de la première étape thaïlandaise
  const paysDe = (date) => (date < debutThai ? "japon" : "thailande");
  const RANGE = {
    japon: { du: debut, au: addDays(debutThai, -1) },
    thailande: { du: debutThai, au: fin },
  };
  // Étape (ville) d'une date : celle qui couvre la date, sinon celle qu'on quitte ce jour-là
  const etapeDe = (date) =>
    etapes.find((e) => date >= e.du && date < e.au) ||
    [...etapes].reverse().find((e) => e.au === date && e.pays === paysDe(date)) ||
    null;
  const photoDe = (date) => etapeDe(date)?.photo || T.infos?.[paysDe(date)]?.photo;
  // Un séjour appartient au pays de sa dernière nuit (ex. hôtel de Bangkok réservé dès le 2 janv.)
  const derniereNuit = (h) => addDays(h.au, -1);
  const hebergementDe = (e) => (T.reservations?.hebergements || []).find((h) => h.du <= e.du && e.du < h.au);


  // ---------- Pays affiché ----------
  // Pendant le voyage : le pays du jour. Avant : le Japon. Un choix manuel est gardé pour la session.
  const paysParDefaut = () => {
    const t = todayISO();
    return t >= debut && t <= fin ? paysDe(t) : t > fin ? "thailande" : "japon";
  };
  let pays = store.get("pays") || paysParDefaut();
  if (!PAYS[pays]) pays = "japon";

  function setPays(p, { remember = true } = {}) {
    pays = p;
    if (remember) store.set("pays", p);
    root.dataset.pays = p;
    document.querySelectorAll(".switch button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.pays === p)));
    document.querySelector('meta[name="theme-color"]').setAttribute("content", p === "japon" ? "#2a0f14" : "#062c33");
    // Pastille de l'onglet "À faire" : points ouverts du pays affiché
    const n = openCount(T.aVerifier) + openCount(T.aFaire);
    const badge = document.getElementById("tab-count");
    if (badge) { badge.textContent = n; badge.hidden = !n; }
  }

  // ---------- Morceaux réutilisables ----------
  const mapLink = (q, label = "Itinéraire") =>
    q ? `<a class="chip" href="${mapsUrl(q)}" target="_blank" rel="noopener">📍 ${esc(label)}</a>` : "";
  const plansLink = (h) => `<a class="chip" href="${esc(plansUrl(h))}" target="_blank" rel="noopener">📍 Ouvrir dans Plans</a>`;
  // Lieu à visiter : repère à la position exacte (gps), avec l'adresse postale quand il y en a une.
  // "nom" = nom affiché dans Plans (sinon "lieu"), "bouton" = texte du bouton.
  const lieuUrl = (a) => `https://maps.apple.com/?${a.adresse ? `address=${encodeURIComponent(a.adresse)}&` : ""}ll=${a.gps.join(",")}&q=${encodeURIComponent(a.nom || a.lieu)}`;
  const lieuLink = (a) => a.lieu && Array.isArray(a.gps)
    ? `<a class="chip" href="${esc(lieuUrl(a))}" target="_blank" rel="noopener">📍 ${esc(a.bouton || "Ouvrir dans Plans")}</a>` : "";
  const logementDe = (a) => a.logement && (T.reservations?.hebergements || []).find((h) => h.titre === a.logement && h.plans);
  const telLink = (t) => (t ? `<a class="chip" href="tel:${esc(t)}">📞 Appeler</a>` : "");
  const waLink = (t) =>
    t ? `<a class="chip" href="https://wa.me/${esc(String(t).replace(/\D/g, ""))}" target="_blank" rel="noopener">💬 WhatsApp</a>` : "";
  const notice = () => (T.bandeau ? `<div class="notice">${esc(T.bandeau)}</div>` : "");

  const activite = (a) => `
    <li class="tl-item">
      <div class="tl-time">${esc(a.heure || "")}</div>
      <div class="tl-dot" aria-hidden="true">${TYPE_ICON[a.type] || TYPE_ICON.autre}</div>
      <div class="tl-body">
        <div class="tl-title">${esc(a.titre)}</div>
        ${a.note ? `<div class="tl-note">${esc(a.note)}</div>` : ""}
        ${logementDe(a) || lieuLink(a) ? `<div class="chips">${logementDe(a) ? plansLink(logementDe(a)) : lieuLink(a)}</div>` : ""}
      </div>
    </li>`;

  const segHTML = (s) => {
    const [dd, dh] = s.depart.split(" "), [ad, ah] = s.arrivee.split(" ");
    const plus = dayDiff(dd, ad);
    return `
      <div class="flight">
        <div class="fl-end"><b>${esc(dh)}</b><span>${esc(s.de)}${s.deTerm ? ` · ${esc(s.deTerm)}` : ""}</span></div>
        <div class="fl-mid"><span class="fl-line"></span><span class="fl-no">✈ ${esc(s.vol || "")} · ${fmtShort(dd)}</span><span class="fl-line"></span></div>
        <div class="fl-end"><b>${esc(ah)}${plus > 0 ? `<sup>+${plus}</sup>` : ""}</b><span>${esc(s.a)}${s.aTerm ? ` · ${esc(s.aTerm)}` : ""}</span></div>
      </div>`;
  };

  const statut = (s) => (s ? `<span class="badge ${/prévu|à /i.test(s) ? "todo" : "ok"}">${esc(s)}</span>` : "");
  const extras = (x) => `
    ${x.alerte ? `<div class="alert">⚠️ ${esc(x.alerte)}</div>` : ""}
    ${x.note ? `<div class="info-line">ℹ️ ${esc(x.note)}</div>` : ""}
    ${x.ref ? `<div class="info-line">Réf. <code>${esc(x.ref)}</code></div>` : ""}`;

  // ---------- Carnet photo ----------
  // Une entrée par jour : { date, texte, photos: [{ src, legende }] }. Miniature carrée = même nom + "-mini".
  const journal = [...(T.journal || [])]
    .filter((j) => j.texte || j.photos?.length)
    .sort((a, b) => a.date.localeCompare(b.date));
  const journalDe = (date) => journal.find((j) => j.date === date);
  const photosDe = (j) => (j?.photos || []).map((p) => (typeof p === "string" ? { src: p } : p));
  const mini = (src) => src.replace(/\.jpe?g$/i, "-mini.jpg");

  const galerie = (j, max) => {
    const ps = photosDe(j);
    if (!ps.length) return "";
    const shown = max ? ps.slice(0, max) : ps;
    const reste = ps.length - shown.length;
    return `<div class="gallery n${Math.min(shown.length, 3)}">${shown.map((p, i) => `
      <button class="ph" data-lb="${esc(j.date)}" data-i="${i}" aria-label="Agrandir la photo ${i + 1}">
        <img src="${esc(ps.length === 1 ? p.src : mini(p.src))}" alt="${esc(p.legende || "")}" loading="lazy">
        ${reste > 0 && i === shown.length - 1 ? `<span class="ph-more">+${reste}</span>` : ""}
      </button>`).join("")}</div>`;
  };

  const carnet = (j, { entete = true, max } = {}) => `
    <article class="journal">
      ${entete ? `<a class="journal-head" href="#/programme/${esc(j.date)}">
        <b>${fmtDate(j.date)}</b><span class="muted small">${esc((etapeDe(j.date)?.ville || "").split(" · ").pop())}</span></a>` : ""}
      ${j.texte ? `<p class="journal-text">${esc(j.texte)}</p>` : ""}
      ${galerie(j, max)}
    </article>`;

  // ---------- Carte du voyage (Leaflet, chargé seulement quand une carte est affichée) ----------
  const lieuxCarte = jours.flatMap((j) =>
    (j.activites || []).map((a, i) => ({ ...a, date: j.date, i })).filter((a) => Array.isArray(a.gps)));
  const memeLieu = (a, b) => a && b && Math.abs(a[0] - b[0]) < 1e-4 && Math.abs(a[1] - b[1]) < 1e-4;
  const dist2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  let leafletP = null, carte = null;

  const loadCSS = (href) => {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    document.head.appendChild(l);
  };
  const loadJS = (src) => new Promise((ok, ko) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = ok;
    s.onerror = () => { s.remove(); ko(new Error(src)); };
    document.head.appendChild(s);
  });
  const loadLeaflet = () => leafletP || (leafletP = (async () => {
    loadCSS("https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css");
    await loadJS("https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js");
    return window.L;
  })().catch((e) => { leafletP = null; throw e; }));

  // Fond de carte vectoriel OpenFreeMap, avec les noms en français (sinon en alphabet latin)
  let fondP = null;
  const STYLE_FOND = "liberty"; // le style sombre rend les îles peu lisibles : fond clair dans les deux modes
  const loadFondFR = () => fondP || (fondP = (async () => {
    loadCSS("https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.css");
    await loadJS("https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.js");
    await loadJS("https://cdn.jsdelivr.net/npm/@maplibre/maplibre-gl-leaflet@0.0.22/leaflet-maplibre-gl.js");
    const style = await (await fetch(`https://tiles.openfreemap.org/styles/${STYLE_FOND}`)).json();
    const nom = ["coalesce", ["get", "name:fr"], ["get", "name:latin"], ["get", "name_en"], ["get", "name"]];
    style.layers.forEach((l) => {
      const tf = l.layout?.["text-field"];
      if (tf && JSON.stringify(tf).includes("name")) l.layout["text-field"] = nom;
    });
    return style;
  })().catch((e) => { fondP = null; throw e; }));
  const webgl = (() => { try { return !!document.createElement("canvas").getContext("webgl"); } catch { return false; } })();

  const carteHTML = ({ plein = false } = {}) => `
    <div class="map-wrap ${plein ? "full" : ""}">
      <div class="map" id="map"><div class="map-msg">🗺️ Chargement de la carte…</div></div>
      <div class="map-hint" id="map-hint" hidden></div>
      <button class="map-jour" id="map-jour" type="button" hidden></button>
      ${plein ? "" : `<a class="map-full" href="#/carte" aria-label="Carte en plein écran">⤢</a>`}
    </div>`;

  async function initCarte({ focusDate, focusIdx, plein = false } = {}) {
    const el = document.getElementById("map");
    if (!el) return;
    let L;
    try { L = await loadLeaflet(); } catch {
      el.querySelector(".map-msg").textContent = "🗺️ Carte indisponible sans connexion";
      return;
    }
    if (!el.isConnected) return; // on a changé de page entre-temps
    el.innerHTML = "";
    const hint = document.getElementById("map-hint");
    const t = todayISO();
    const map = (carte = L.map(el, { zoomControl: plein, scrollWheelZoom: plein, zoomSnap: 0.5 }));
    const osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
    // Fond en français ; si impossible (vieux téléphone, réseau), fond OpenStreetMap classique
    const fondClassique = () => {
      el.classList.add("raster");
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: osm }).addTo(map);
    };
    if (webgl) {
      loadFondFR().then((style) => {
        if (carte !== map) return;
        L.maplibreGL({ style, attribution: `<a href="https://openfreemap.org">OpenFreeMap</a> ${osm}` }).addTo(map);
      }).catch(() => { if (carte === map) fondClassique(); });
    } else fondClassique();

    const mesEtapes = etapes.filter((e) => e.pays === pays && e.gps);
    const etapeProche = (gps) => mesEtapes.reduce((b, e) => (!b || dist2(e.gps, gps) < dist2(b.gps, gps) ? e : b), null);
    // Lieux du pays affiché, sans ceux qui sont déjà l'hébergement d'une étape ; regroupés par endroit
    const groupes = [];
    lieuxCarte
      .filter((a) => paysDe(a.date) === pays && !mesEtapes.some((e) => memeLieu(e.gps, a.gps)))
      .forEach((a) => {
        const g = groupes.find((x) => memeLieu(x.gps, a.gps));
        g ? g.items.push(a) : groupes.push({ gps: a.gps, items: [a] });
      });

    const quand = (a) => `${fmtDate(a.date, { weekday: "short", day: "numeric", month: "short" })}${a.heure ? ` · ${esc(a.heure)}` : ""}`;
    const lieuxLayer = L.layerGroup();
    const markers = new Map();
    groupes.forEach((g) => {
      const a0 = g.items[0];
      const aujourdhui = g.items.some((a) => a.date === (focusDate || t)); // lieux du jour mis en avant
      const icon = L.divIcon({
        className: "", iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14],
        html: `<span class="pin ${aujourdhui ? "today" : ""}">${TYPE_ICON[a0.type] || "📍"}</span>`,
      });
      const m = L.marker(g.gps, { icon, title: a0.titre }).bindPopup(`
        <div class="pop">
          ${g.items.map((a) => `<b>${esc(a.titre)}</b><span class="pop-when">${quand(a)}</span>
            <span class="pop-links"><a href="#/programme/${a.date}">Voir la journée</a><a href="${esc(logementDe(a) ? plansUrl(logementDe(a)) : lieuUrl(a))}" target="_blank" rel="noopener">Plans ↗</a></span>`).join("")}
        </div>`, { maxWidth: 240 });
      lieuxLayer.addLayer(m);
      g.items.forEach((a) => markers.set(`${a.date}/${a.i}`, m));
    });

    // Parcours entre les étapes
    const accent = getComputedStyle(root).getPropertyValue("--accent").trim() || "#c8323c";
    if (mesEtapes.length > 1) {
      L.polyline(mesEtapes.map((e) => e.gps), { color: accent, weight: 3, opacity: 0.8, dashArray: "6 8" }).addTo(map);
    }
    // Lieux autour d'une étape (rayon d'environ 25 km : on laisse de côté aéroports et ports lointains)
    const lieuxDe = (e) => groupes.filter((g) => etapeProche(g.gps) === e && dist2(g.gps, e.gps) < 0.25 ** 2).map((g) => g.gps);
    // Marqueur d'étape(s). Vu de loin, les étapes très proches (les 2 séjours à Tokyo) n'en font qu'un.
    const marqueurEtapes = (liste, avecNom) => {
      const nums = liste.map((e) => mesEtapes.indexOf(e) + 1);
      const ici = liste.some((e) => t >= e.du && t < e.au);
      const large = nums.length > 1;
      const icon = L.divIcon({
        className: "", iconSize: [large ? 46 : 34, 34], iconAnchor: [large ? 23 : 17, 17], popupAnchor: [0, -16],
        html: `<span class="pin-etape ${ici ? "now" : ""}">${nums.join("·")}</span>${avecNom ? `<span class="pin-nom">${esc(liste[0].ville.split(" · ")[0])}</span>` : ""}`,
      });
      // Popup ouvert sur la carte (pas sur le marqueur, qui peut être remplacé pendant le zoom)
      const html = `<div class="pop">${liste.map((e, k) => {
          const h = hebergementDe(e);
          return `
            <b>${nums[k]}. ${esc(e.ville)}</b>
            <span class="pop-when">${fmtShort(e.du)} → ${fmtShort(e.au)} · ${nuits(dayDiff(e.du, e.au))}</span>
            ${h ? `<span class="pop-when">🏨 ${esc(h.titre)}</span>` : ""}
            <span class="pop-links"><a href="#/programme/${e.du}">Le programme</a>${h ? `<a href="${esc(h.plans ? plansUrl(h) : mapsUrl(h.maps || h.adresse))}" target="_blank" rel="noopener">${h.plans ? "Plans" : "Maps"} ↗</a>` : ""}</span>`;
        }).join("")}</div>`;
      const ouvrir = () => L.popup({ maxWidth: 240, offset: [0, -14] }).setLatLng(liste[0].gps).setContent(html).openOn(map);
      return L.marker(liste[0].gps, { icon, title: liste.map((e) => e.ville).join(" / "), zIndexOffset: 1000 })
        .on("click", () => {
          const pts = [...liste.map((e) => e.gps), ...liste.flatMap(lieuxDe)];
          if (pts.length < 2) return ouvrir();
          map.once("moveend", ouvrir);
          map.flyToBounds(pts, { padding: [44, 44], maxZoom: 15, duration: 0.8 });
        });
    };
    const PROCHE = 0.04 ** 2; // environ 4 km
    const amas = [];
    mesEtapes.forEach((e) => {
      const a = amas.find((x) => dist2(x[0].gps, e.gps) < PROCHE);
      a ? a.push(e) : amas.push([e]);
    });
    const etapesLoin = L.layerGroup(amas.map((a) => marqueurEtapes(a, true)));
    const etapesPres = L.layerGroup(mesEtapes.map((e) => marqueurEtapes([e])));

    // Les lieux n'apparaissent qu'en zoomant (sinon ils se superposent)
    const SEUIL = 10.5;
    const majLieux = () => {
      const voir = map.getZoom() >= SEUIL;
      if (voir && !map.hasLayer(lieuxLayer)) lieuxLayer.addTo(map);
      if (!voir && map.hasLayer(lieuxLayer)) map.removeLayer(lieuxLayer);
      const [on, off] = map.getZoom() >= 12 ? [etapesPres, etapesLoin] : [etapesLoin, etapesPres];
      if (map.hasLayer(off)) map.removeLayer(off);
      if (!map.hasLayer(on)) on.addTo(map);
      if (hint) {
        hint.hidden = false;
        hint.textContent = voir ? `📍 ${groupes.length} lieux du programme` : "Touchez une étape pour voir ses lieux";
      }
    };
    map.on("zoomend", majLieux);

    // Vue de départ : le jour demandé, sinon tout le parcours (un bouton permet de voir la journée en cours)
    const R = RANGE[pays];
    const jourVu = focusDate || (t >= R.du && t <= R.au ? t : null);
    const ptsJour = jourVu ? lieuxCarte.filter((a) => a.date === jourVu).map((a) => a.gps) : [];
    const etapeJour = jourVu && etapeDe(jourVu);
    if (etapeJour?.gps && !focusDate) ptsJour.push(etapeJour.gps);
    const vueJour = { paddingTopLeft: [40, 50], paddingBottomRight: [40, 50], maxZoom: 15 };
    const vueParcours = { paddingTopLeft: [44, 50], paddingBottomRight: [44, 72], maxZoom: 12 };
    const btnJour = document.getElementById("map-jour");
    if (focusDate && ptsJour.length) map.fitBounds(ptsJour, vueJour);
    else if (mesEtapes.length) {
      map.fitBounds(mesEtapes.map((e) => e.gps), vueParcours);
      if (btnJour && ptsJour.length) {
        let surJour = false;
        const libelle = () => { btnJour.textContent = surJour ? "🗺️ Tout le parcours" : "📍 Aujourd'hui"; };
        btnJour.hidden = false;
        libelle();
        btnJour.addEventListener("click", () => {
          surJour = !surJour;
          libelle();
          map.closePopup();
          map.flyToBounds(surJour ? ptsJour : mesEtapes.map((e) => e.gps), { ...(surJour ? vueJour : vueParcours), duration: 0.8 });
        });
      }
    }
    else map.setView(pays === "japon" ? [35.5, 139.4] : [12.5, 101.5], 8);
    majLieux();
    if (focusIdx != null) markers.get(`${focusDate}/${focusIdx}`)?.openPopup();
  }

  // Points encore ouverts pour le pays affiché, dans l'ordre des dates (sans date à la fin)
  const openList = (l) => (l || [])
    .filter((t) => !t.fait && (t.pays || pays) === pays)
    .sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
  const openCount = (l) => openList(l).length;

  // ---------- Météo ----------
  // Open-Meteo : gratuit, sans clé (le site est public). Son choix automatique prend le modèle de la
  // météo japonaise (JMA, 5 km) au Japon et le modèle européen ECMWF (9 km) en Thaïlande.
  // Chaque jour, la météo de l'étape où l'on sera, d'après le programme.
  const METEO_JOURS = 4;          // aujourd'hui + 3 jours
  const METEO_HORIZON = 7;        // au-delà, les prévisions ne sont pas assez fiables
  const METEO_FRAIS = 20 * 60000; // on redemande au bout de 20 min
  const METEO_OFFICIELLE = {
    japon: "https://www.data.jma.go.jp/multi/yoho/index.html?lang=fr",
    thailande: "https://www.tmd.go.th/en",
  };
  const WMO = {
    0: ["☀️", "Ciel dégagé"], 1: ["🌤️", "Plutôt ensoleillé"], 2: ["⛅", "Éclaircies"], 3: ["☁️", "Couvert"],
    45: ["🌫️", "Brouillard"], 48: ["🌫️", "Brouillard givrant"],
    51: ["🌦️", "Bruine légère"], 53: ["🌦️", "Bruine"], 55: ["🌧️", "Bruine forte"],
    56: ["🌧️", "Bruine verglaçante"], 57: ["🌧️", "Bruine verglaçante"],
    61: ["🌧️", "Pluie faible"], 63: ["🌧️", "Pluie"], 65: ["🌧️", "Forte pluie"],
    66: ["🌧️", "Pluie verglaçante"], 67: ["🌧️", "Pluie verglaçante"],
    71: ["🌨️", "Neige faible"], 73: ["🌨️", "Neige"], 75: ["❄️", "Forte neige"], 77: ["🌨️", "Grésil"],
    80: ["🌦️", "Averses"], 81: ["🌧️", "Averses"], 82: ["⛈️", "Fortes averses"],
    85: ["🌨️", "Averses de neige"], 86: ["❄️", "Averses de neige"],
    95: ["⛈️", "Orages"], 96: ["⛈️", "Orages et grêle"], 99: ["⛈️", "Orages et grêle"],
  };
  const wmo = (code, jour = 1) => {
    const [icone, label] = WMO[code] || ["🌡️", "—"];
    if (jour) return [icone, label];
    return [code <= 1 ? "🌙" : code === 2 ? "☁️" : icone, code <= 1 ? "Ciel dégagé" : label];
  };
  const deg = (x) => (x == null ? "–" : `${Math.round(x)}°`);
  const nbFR = (x, d = 0) => Number(x).toLocaleString("fr-FR", { maximumFractionDigits: d });
  const pluieTxt = (p, mm) => {
    const bouts = [];
    if (p != null) bouts.push(`${p} %`);
    if (mm != null && mm >= 0.1) bouts.push(`${nbFR(mm, 1)} mm`);
    return `☔ ${bouts.join(" · ") || "–"}`;
  };
  const uvTxt = (u) => (u < 3 ? "faible" : u < 6 ? "modéré" : u < 8 ? "élevé" : u < 11 ? "très élevé" : "extrême");
  const gpsKey = (g) => g.join(",");

  // Résumé d'un moment de la journée à partir des heures : température au milieu, plus fort risque de pluie,
  // et icône la plus fréquente (celle de la pluie dès qu'il pleut au moins un tiers du temps, la plus forte à égalité)
  const METEO_MOMENTS = [["Matin", 7, 12, 9], ["Après-midi", 12, 18, 14], ["Soir", 18, 24, 19]];
  const plusFrequent = (l) => l.reduce((b, x) => (l.filter((y) => y === x).length > l.filter((y) => y === b).length ? x : b), l[0]);
  function meteoMoment(H, date, [nom, de, a, milieu]) {
    const idx = (h) => H?.time?.indexOf(`${date}T${String(h).padStart(2, "0")}:00`) ?? -1;
    const m = idx(milieu);
    if (m < 0) return null;
    const ks = [];
    for (let h = de; h < a; h++) { const k = idx(h); if (k >= 0) ks.push(k); }
    const codes = ks.map((k) => H.weather_code[k]).filter((x) => x != null);
    const pluie = codes.filter((x) => x >= 51).sort((x, y) => y - x), sec = codes.filter((x) => x < 51);
    const code = pluie.length && pluie.length * 3 >= codes.length ? plusFrequent(pluie) : sec.length ? plusFrequent(sec) : H.weather_code[m];
    const risques = ks.map((k) => H.precipitation_probability?.[k]).filter((x) => x != null);
    const [icone, label] = wmo(code, H.is_day?.[m] ?? 1);
    return { nom, icone, label, temp: H.temperature_2m[m], risque: risques.length ? Math.max(...risques) : null };
  }

  // Jours affichés pour le pays de la page : null si le séjour dans ce pays est terminé
  function meteoPlan() {
    const t = todayISO();
    const premier = etapes.find((e) => e.pays === pays)?.du;
    if (!premier || t > fin || (t >= premier && paysDe(t) !== pays)) return null;
    const start = t >= premier ? t : premier;
    const dates = [];
    for (let i = 0; i < METEO_JOURS; i++) {
      const d = addDays(start, i), e = etapeDe(d);
      if (e?.gps) dates.push({ date: d, ville: e.ville, gps: e.gps });
    }
    if (!dates.length) return null;
    return {
      t, start, dates,
      lieux: [...new Map(dates.map((d) => [gpsKey(d.gps), d.gps])).values()],
      attente: dayDiff(t, start) > METEO_HORIZON,
      key: dates.map((d) => `${d.date}@${gpsKey(d.gps)}`).join("|"),
    };
  }

  function meteoSection() {
    const plan = meteoPlan();
    if (!plan) return "";
    const d0 = plan.dates[0];
    const lien = `<a class="muted small" href="${METEO_OFFICIELLE[paysDe(d0.date)]}" target="_blank" rel="noopener">Détail officiel →</a>`;
    const body = plan.attente
      ? `<div class="meteo-msg">🌤️ La météo de nos premiers jours ${pays === "japon" ? "au Japon" : "en Thaïlande"} apparaîtra ici à partir du ${fmtDate(addDays(plan.start, -METEO_HORIZON), { day: "numeric", month: "long" })}, quand les prévisions seront fiables.</div>`
      : `<div class="meteo-msg">🌤️ Chargement de la météo…</div>`;
    return `
        <section class="meteo">
          <div class="section-head"><h2>🌤️ Météo</h2>${plan.attente ? "" : lien}</div>
          <div id="meteo-body" data-key="${esc(plan.key)}">${body}</div>
        </section>`;
  }

  const meteoLire = () => { try { return JSON.parse(localStorage.getItem(`meteo-${pays}`)); } catch { return null; } };
  const meteoGarder = (c) => { try { localStorage.setItem(`meteo-${pays}`, JSON.stringify(c)); } catch { /* plein ou privé */ } };

  async function meteoCharger(plan) {
    const q = new URLSearchParams({
      latitude: plan.lieux.map((g) => g[0]).join(","),
      longitude: plan.lieux.map((g) => g[1]).join(","),
      current: "temperature_2m,apparent_temperature,weather_code,is_day",
      hourly: "temperature_2m,weather_code,precipitation_probability,is_day",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max,uv_index_max",
      timezone: "auto",
      start_date: addDays(plan.start, -1),
      end_date: addDays(plan.start, METEO_JOURS + 1), // 2 jours de plus : utile le lendemain sans réseau
    });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?${q}`, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
      const json = await res.json();
      const liste = Array.isArray(json) ? json : [json];
      const lieux = {};
      plan.lieux.forEach((g, i) => { if (liste[i]?.daily) lieux[gpsKey(g)] = liste[i]; });
      return { at: Date.now(), lieux };
    } finally { clearTimeout(timer); }
  }

  function meteoHTML(plan, c, { horsLigne = false } = {}) {
    const jourDe = (d) => {
      const r = c.lieux?.[gpsKey(d.gps)];
      const i = r?.daily?.time?.indexOf(d.date) ?? -1;
      return i < 0 ? null : { r, i, D: r.daily };
    };
    const [d0, ...suite] = plan.dates;
    const j0 = jourDe(d0);
    if (!j0) return `<div class="meteo-msg">🌤️ Pas encore de prévisions pour ces jours-là.</div>`;
    const { r, i, D } = j0;
    const auj = d0.date === plan.t;
    const cur = auj && !horsLigne && Date.now() - c.at < 3 * 3600000 ? r.current : null;
    const [icone, label] = cur ? wmo(cur.weather_code, cur.is_day) : wmo(D.weather_code[i]);
    const thai = paysDe(d0.date) === "thailande";
    const moments = METEO_MOMENTS.map((mo) => {
      const m = meteoMoment(r.hourly, d0.date, mo);
      return m ? `<div class="mt-moment"><span class="muted small">${m.nom}</span><span class="mt-mic">${m.icone}</span><b>${deg(m.temp)}</b><span class="muted small">☔ ${m.risque ?? "–"} %</span></div>` : "";
    }).join("");
    const maj = new Date(c.at);
    const heure = maj.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const majTxt = iso(maj) === todayISO() ? `à ${heure}` : `le ${maj.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })} à ${heure}`;

    const lignes = suite.map((d) => {
      const j = jourDe(d);
      const dl = fmtDate(d.date, { weekday: "short", day: "numeric" }).replace(".", "");
      const court = d.ville.split(" · ").pop();
      if (!j) return `
            <li><span class="md-day"><b>${dl}</b><span class="muted small">${esc(court)}</span></span><span class="md-vide muted">Pas de données</span></li>`;
      const cases = METEO_MOMENTS.map((mo) => {
        const m = meteoMoment(j.r.hourly, d.date, mo);
        return m
          ? `<span class="md-moment" role="img" aria-label="${m.nom} : ${m.label}, ${deg(m.temp)}, pluie ${m.risque ?? "–"} %"><span class="md-haut"><span class="md-icon">${m.icone}</span><b>${deg(m.temp)}</b></span><span class="muted small">☔ ${m.risque ?? "–"} %</span></span>`
          : `<span class="md-moment muted">–</span>`;
      }).join("");
      return `
            <li>
              <span class="md-day"><b>${dl}</b><span class="muted small">${esc(court)}</span></span>
              ${cases}
            </li>`;
    }).join("");

    return `
          <div class="meteo-today">
            <div class="mt-head"><b>${auj ? "Aujourd'hui" : fmtDate(d0.date, { weekday: "long", day: "numeric", month: "long" })}</b><span class="muted small">📍 ${esc(d0.ville)}</span></div>
            <div class="mt-main">
              <span class="mt-icon">${icone}</span>
              <div class="mt-now">
                <div class="mt-temp">${cur ? deg(cur.temperature_2m) : deg(D.temperature_2m_max[i])}</div>
                <div class="small">${cur ? `Maintenant · ${label} · ressenti ${deg(cur.apparent_temperature)}` : label}</div>
              </div>
              <div class="mt-minmax"><span>↑ <b>${deg(D.temperature_2m_max[i])}</b></span><span class="muted">↓ ${deg(D.temperature_2m_min[i])}</span></div>
            </div>
            ${moments ? `<div class="mt-moments">${moments}</div>` : ""}
            <div class="mt-facts small">
              <span>${pluieTxt(D.precipitation_probability_max[i], D.precipitation_sum[i])}</span>
              ${D.wind_speed_10m_max[i] != null ? `<span>💨 ${nbFR(D.wind_speed_10m_max[i])} km/h</span>` : ""}
              ${thai && D.uv_index_max?.[i] != null ? `<span>🧴 UV ${nbFR(D.uv_index_max[i])} · ${uvTxt(D.uv_index_max[i])}</span>` : ""}
            </div>
          </div>
          ${lignes ? `<ul class="meteo-days">
            <li class="md-titres muted" aria-hidden="true"><span></span>${METEO_MOMENTS.map(([nom]) => `<span>${nom}</span>`).join("")}</li>${lignes}
          </ul>` : ""}
          ${horsLigne ? `<p class="meteo-src muted small">Hors ligne · prévisions reçues ${majTxt}</p>` : ""}`;
  }

  async function initMeteo({ force = false } = {}) {
    const plan = meteoPlan();
    const el = () => {
      const b = document.getElementById("meteo-body");
      return b && plan && b.dataset.key === plan.key ? b : null;
    };
    if (!el() || plan.attente) return;
    const a = (c, d) => c?.lieux?.[gpsKey(d.gps)]?.daily?.time?.includes(d.date);
    let c = meteoLire();
    const complet = c && plan.dates.every((d) => a(c, d));
    if (!a(c, plan.dates[0])) c = null;
    if (c) el().innerHTML = meteoHTML(plan, c);
    if (c && complet && !force && Date.now() - c.at < METEO_FRAIS) return;
    try {
      const n = await meteoCharger(plan);
      meteoGarder(n);
      if (el()) el().innerHTML = meteoHTML(plan, n);
    } catch {
      if (!el()) return;
      el().innerHTML = c
        ? meteoHTML(plan, c, { horsLigne: true })
        : `<div class="meteo-msg">🌤️ Météo indisponible pour l'instant (pas de réseau ?) <button class="chip" data-meteo-retry>Réessayer</button></div>`;
    }
  }

  // ---------- Accueil ----------
  function pageAccueil() {
    const P = T.infos[pays], R = RANGE[pays], t = todayISO();
    const nbJours = dayDiff(R.du, R.au) + 1;
    const mesEtapes = etapes.filter((e) => e.pays === pays);

    let countdown;
    if (t < debut) {
      const n = dayDiff(t, pays === "japon" ? debut : R.du);
      countdown = `<b>J-${n}</b><span>${pays === "japon" ? "avant le départ" : "avant la Thaïlande"}</span>`;
    } else if (t >= R.du && t <= R.au) {
      countdown = `<b>Jour ${dayDiff(R.du, t) + 1}</b><span>sur ${nbJours} en ${P.nom}</span>`;
    } else if (t < R.du) {
      countdown = `<b>J-${dayDiff(t, R.du)}</b><span>avant la Thaïlande</span>`;
    } else {
      countdown = `<b>${pays === "japon" ? "Arigatō" : "Khop khun"}</b><span>c'était magnifique</span>`;
    }

    // Journée mise en avant
    const focusDate = t >= R.du && t <= R.au ? t : R.du;
    const focus = jours.find((j) => j.date === focusDate);
    const focusLabel = focusDate === t ? "Aujourd'hui" : pays === "japon" ? "Le grand départ" : "Arrivée en Thaïlande";

    const v = openCount(T.aVerifier), f = openCount(T.aFaire);

    // Dernières nouvelles du carnet photo (pays affiché)
    const mesNouvelles = journal.filter((j) => paysDe(j.date) === pays);
    const derniere = mesNouvelles[mesNouvelles.length - 1];
    const nouvelles = derniere ? `
        <section>
          <div class="section-head"><h2>📸 Dernières nouvelles</h2><a class="muted small" href="#/journal">Tout le carnet →</a></div>
          ${carnet(derniere, { max: 6 })}
        </section>`
      : !journal.length ? `
        <a class="journal-teaser" href="#/journal">
          <span aria-hidden="true">📸</span>
          <span><b>Le carnet photo</b><br><span class="muted small">Pendant le voyage, nos photos de chaque jour apparaîtront ici.</span></span>
        </a>` : "";

    return `
      <section class="hero" style="--photo:url('${esc(P.photo)}')">
        <div class="hero-content">
          <div class="hero-kicker">${esc(P.nomLocal || "")}</div>
          <h1>${esc(P.nom)}</h1>
          <p class="hero-dates">${fmtDate(R.du, { day: "numeric", month: "long" })} → ${fmtDate(R.au, { day: "numeric", month: "long" })} · ${nbJours} jours</p>
          <div class="hero-count">${countdown}</div>
          ${T.voyageurs?.length ? `<p class="hero-who">${T.voyageurs.map(esc).join(" & ")}</p>` : ""}
        </div>
      </section>

      <div class="page-pad">
        ${v + f ? `
        <a class="pending" href="#/afaire">
          ${v ? `<span class="pill warn">❓ ${v} à vérifier</span>` : ""}
          ${f ? `<span class="pill">⬜ ${f} à faire</span>` : ""}
          <span class="pending-go">Voir →</span>
        </a>` : ""}

        ${meteoSection()}

        ${nouvelles}

        ${focus ? `
        <section>
          <div class="section-head"><h2>${focusLabel}</h2><span class="muted">${fmtDate(focus.date, { weekday: "short", day: "numeric", month: "short" })}</span></div>
          <a class="day-card" href="#/programme/${focus.date}">
            <div class="day-card-photo" style="--photo:url('${esc(photoDe(focus.date))}')">
              <span class="day-card-title">${esc(focus.titre)}</span>
            </div>
            <ul class="mini-list">
              ${(focus.activites || []).slice(0, 4).map((a) => `<li><span>${TYPE_ICON[a.type] || "📍"}</span><span class="mini-time">${esc(a.heure || "")}</span><span class="mini-title">${esc(a.titre)}</span></li>`).join("")}
            </ul>
            <span class="more">Voir la journée →</span>
          </a>
        </section>` : ""}

        <section>
          <div class="section-head"><h2>🗺️ Notre parcours</h2><a class="muted small" href="#/carte">Plein écran →</a></div>
          ${carteHTML()}
        </section>

        <section>
          <div class="section-head"><h2>Les étapes</h2><span class="muted">${mesEtapes.length} étape${mesEtapes.length > 1 ? "s" : ""}</span></div>
          <div class="stops">
            ${mesEtapes.map((e) => {
              const h = hebergementDe(e);
              const now = t >= e.du && t < e.au;
              return `
              <a class="stop ${now ? "now" : ""}" href="#/programme/${e.du}" style="--photo:url('${esc(e.photo || P.photo)}')">
                <span class="stop-nights">${nuits(dayDiff(e.du, e.au))}</span>
                <span class="stop-info">
                  <b>${esc(e.ville)}</b>
                  <span>${fmtShort(e.du)} → ${fmtShort(e.au)}</span>
                  ${h ? `<span class="stop-hotel">🏨 ${esc(h.titre)}</span>` : ""}
                </span>
              </a>`;
            }).join("")}
          </div>
        </section>

        ${notice()}
      </div>`;
  }

  // ---------- Programme ----------
  function pageProgramme(dateParam) {
    const R = RANGE[pays], t = todayISO();
    const dates = [];
    for (let d = R.du; d <= R.au; d = addDays(d, 1)) dates.push(d);
    let sel = dates.includes(dateParam) ? dateParam : dates.includes(t) ? t : dates[0];
    const idx = dates.indexOf(sel);
    const jour = jours.find((j) => j.date === sel);
    const e = etapeDe(sel);
    const n = dayDiff(debut, sel) + 1;

    const strip = dates.map((d) => {
      const has = jours.some((j) => j.date === d);
      return `
        <a class="strip-day ${d === sel ? "sel" : ""} ${d === t ? "today" : ""} ${has ? "" : "empty"} ${journalDe(d) ? "has-photos" : ""}" href="#/programme/${d}" data-date="${d}">
          <span class="sd-wd">${fmtDate(d, { weekday: "short" }).replace(".", "")}</span>
          <span class="sd-num">${parseDate(d).getDate()}</span>
          <span class="sd-city">${esc((etapeDe(d)?.ville || "").split(" · ").pop() || jours.find((j) => j.date === d)?.ville || "Vol")}</span>
        </a>`;
    }).join("");

    const titre = jour?.titre || (e ? `Journée libre à ${e.ville.split(" · ").pop()}` : "Journée libre");
    const body = jour?.activites?.length
      ? `<p class="tz-note">🕐 Toutes les heures sont en heure locale${jour.activites.some((a) => a.type === "vol") ? ", celle de l'aéroport concerné" : ""}</p>
         <ol class="timeline">${jour.activites.map(activite).join("")}</ol>`
      : `<div class="empty-day">🌴<p>Rien de prévu pour l'instant.<br>Profitez !</p></div>`;
    const jj = journalDe(sel);
    const notreJournee = jj ? `
      <section class="day-journal">
        <div class="section-head"><h2>📸 Notre journée</h2>${photosDe(jj).length ? `<span class="muted">${photosDe(jj).length} photo${photosDe(jj).length > 1 ? "s" : ""}</span>` : ""}</div>
        ${carnet(jj, { entete: false })}
        <div class="section-head"><h2>🗓️ Le programme</h2></div>
      </section>` : "";

    return `
      <div class="strip" id="strip">${strip}</div>
      <section class="day-hero" style="--photo:url('${esc(photoDe(sel))}')">
        <div class="day-hero-content">
          <span class="day-hero-kicker">Jour ${n} · ${fmtDate(sel)}${sel === t ? " · aujourd'hui" : ""}</span>
          <h1>${esc(titre)}</h1>
          ${jour?.ville || e ? `<span class="day-hero-city">📍 ${esc(jour?.ville || e.ville)}</span>` : ""}
          ${lieuxCarte.some((a) => a.date === sel) ? `<a class="day-hero-map" href="#/carte/${sel}">🗺️ Carte du jour</a>` : ""}
        </div>
      </section>
      <div class="page-pad" id="day-body">
        ${notreJournee}
        ${body}
        <nav class="day-nav">
          ${idx > 0 ? `<a data-dir="prev" href="#/programme/${dates[idx - 1]}">← ${fmtDate(dates[idx - 1], { weekday: "short", day: "numeric" })}</a>` : "<span></span>"}
          ${idx < dates.length - 1 ? `<a data-dir="next" href="#/programme/${dates[idx + 1]}">${fmtDate(dates[idx + 1], { weekday: "short", day: "numeric" })} →</a>`
            : pays === "japon" ? `<button class="link" data-goto="thailande">Suite en Thaïlande 🇹🇭 →</button>` : "<span></span>"}
        </nav>
      </div>`;
  }

  // ---------- Réservations ----------
  function pageReservations() {
    const R = T.reservations || {};
    const inPays = (d) => d && paysDe(d) === pays;
    const section = (titre, items, render) =>
      items?.length ? `<div class="section-head"><h2>${titre}</h2><span class="muted">${items.length}</span></div>${items.map(render).join("")}` : "";

    const vol = (v) => `
      <div class="card">
        <div class="card-head"><b>${esc(v.titre)}</b><span class="muted small">${esc([v.compagnie, v.agence].filter(Boolean).join(" · "))}</span></div>
        ${(v.segments || []).map(segHTML).join("")}
        <div class="tz-note">🕐 Heures locales de chaque aéroport</div>
        ${v.bagages ? `<div class="info-line">🧳 ${esc(v.bagages)}</div>` : ""}
        ${extras(v)}
      </div>`;

    const heb = (h) => {
      const e = etapeDe(derniereNuit(h));
      return `
      <div class="card hotel">
        <div class="hotel-photo" style="--photo:url('${esc(e?.photo || T.infos[pays].photo)}')">
          <span class="hotel-nights">${nuits(dayDiff(h.du, h.au))}</span>
          ${statut(h.statut)}
        </div>
        <div class="hotel-body">
          <b class="hotel-name">${esc(h.titre)}</b>
          ${h.sousTitre ? `<div class="muted small">${esc(h.sousTitre)}</div>` : ""}
          <div class="hotel-dates">${fmtDate(h.du, { weekday: "short", day: "numeric", month: "short" })} → ${fmtDate(h.au, { weekday: "short", day: "numeric", month: "short" })}</div>
          ${h.detail ? `<div class="muted small">${esc(h.detail)}</div>` : ""}
          ${h.adresse ? `<div class="muted small">${esc(h.adresse)}</div>` : ""}
          ${h.adresse || h.tel || h.whatsapp ? `<div class="chips">${h.plans ? plansLink(h) : h.adresse ? mapLink(h.maps || h.adresse, "Carte") : ""}${telLink(h.tel)}${waLink(h.whatsapp)}</div>` : ""}
          ${extras(h)}
        </div>
      </div>`;
    };

    const generic = (x) => `
      <div class="card">
        <div class="card-head"><b>${esc(x.titre)}</b>${statut(x.statut)}</div>
        ${x.date ? `<div>${fmtDate(x.date)}${x.heure ? ` · <b>${esc(x.heure)}</b>` : ""}</div>` : ""}
        ${x.detail ? `<div class="muted small">${esc(x.detail)}</div>` : ""}
        ${x.lieu ? `<div class="chips">${lieuLink(x) || mapLink(x.lieu, "Carte")}</div>` : ""}
        ${extras(x)}
      </div>`;

    const body =
      section("🏨 Hébergements", (R.hebergements || []).filter((h) => inPays(derniereNuit(h))), heb) +
      section("✈️ Vols", (R.vols || []).filter((v) => (v.pays || []).includes(pays)), vol) +
      section("🚄 Transports", (R.transports || []).filter((x) => (x.pays ? x.pays === pays : inPays(x.date))), generic) +
      section("🎟️ Activités", (R.activites || []).filter((x) => inPays(x.date)), generic);

    return `<div class="page-pad top">
      <h1 class="page-title">Réservations <span>${PAYS[pays].flag}</span></h1>
      ${body || `<p class="muted">Aucune réservation pour l'instant.</p>`}
    </div>`;
  }

  // ---------- À faire ----------
  function pageAFaire() {
    const P = T.infos[pays];
    const verif = openList(T.aVerifier), faire = openList(T.aFaire);
    const task = (t, kind) => `
      <li class="task ${kind}">
        <span class="task-icon" aria-hidden="true">${esc(t.icone || (kind === "warn" ? "❓" : "📌"))}</span>
        <div class="task-body">
          <div class="task-top">
            <b>${esc(t.titre || t.texte)}</b>
            ${t.date ? `<span class="task-date">${fmtDate(t.date, { day: "numeric", month: "short" })}</span>` : ""}
          </div>
          ${t.detail ? `<p>${esc(t.detail)}</p>` : ""}
        </div>
      </li>`;
    const group = (titre, sous, list, kind) => list.length ? `
      <section>
        <div class="section-head"><h2>${titre}</h2><span class="count-pill ${kind}">${list.length}</span></div>
        <p class="muted small group-sub">${sous}</p>
        <ul class="tasks">${list.map((t) => task(t, kind)).join("")}</ul>
      </section>` : "";

    return `
      <section class="hero small todo-hero" style="--photo:url('${esc(P.photo)}')">
        <div class="hero-content">
          <div class="hero-kicker">À préparer ${PAYS[pays].flag}</div>
          <h1>${esc(P.nom)}</h1>
          <div class="todo-stats">
            <div class="stat warn"><b>${verif.length}</b><span>à vérifier</span></div>
            <div class="stat"><b>${faire.length}</b><span>à faire</span></div>
          </div>
        </div>
      </section>
      <div class="page-pad">
        ${checklistLien()}
        ${verif.length + faire.length ? `
          ${group("À vérifier", "Questions à trancher et points à confirmer", verif, "warn")}
          ${group("À faire", "À réserver, acheter ou préparer", faire, "do")}
          <p class="credits">Chaque point disparaît de la liste une fois réglé.</p>`
        : `<div class="all-done">🎉<h2>Tout est prêt pour ${pays === "japon" ? "le Japon" : "la Thaïlande"} !</h2><p class="muted">Plus rien à vérifier ni à faire.</p></div>`}
      </div>`;
  }

  // ---------- Checklist du départ ----------
  // Les coches sont gardées sur le téléphone : { id: true | false }
  const ckItems = (T.checklist || []).flatMap((g) => g.items);
  let ckEtat = {};
  try { ckEtat = JSON.parse(localStorage.getItem("checklist")) || {}; } catch { /* navigation privée */ }
  const ckFait = (i) => ckEtat[i.id] ?? !!i.fait;
  const ckReste = () => ckItems.filter((i) => !ckFait(i)).length;
  let ckDernier = null, ckTimer = null;

  // Bouton en haut de "À faire", jusqu'au jour du départ
  const checklistLien = () => {
    if (!ckItems.length || pays !== "japon" || todayISO() > debut) return "";
    const n = ckReste();
    return `<a class="pending ck-lien" href="#/checklist">
      <b>🧳 Checklist du départ</b>
      <span class="pill">${n ? `⬜ ${n} à cocher` : "✅ Tout est coché"}</span>
      <span class="pending-go">Ouvrir →</span>
    </a>`;
  };

  const ckLigne = (i) => `
    <li><button class="ck-row" role="checkbox" aria-checked="${ckFait(i)}" data-ck="${esc(i.id)}">
      <span class="ck-box" aria-hidden="true">✓</span><span>${esc(i.texte)}</span>
    </button></li>`;

  function checklistHTML() {
    const total = ckItems.length, reste = ckReste(), faits = ckItems.filter(ckFait);
    return `
      <p class="muted ck-count" aria-live="polite">${reste ? `${reste} à cocher` : "Tout est coché"}, ${faits.length} sur ${total} faits</p>
      <div class="ck-bar" aria-hidden="true"><span style="width:${(100 * faits.length) / total}%"></span></div>
      ${reste ? T.checklist.map((g) => {
        const l = g.items.filter((i) => !ckFait(i));
        return l.length ? `
        <section>
          <div class="section-head"><h2>${esc(g.icone)} ${esc(g.titre)}</h2><span class="count-pill do">${l.length}</span></div>
          <ul class="ck">${l.map(ckLigne).join("")}</ul>
        </section>` : "";
      }).join("") : `<div class="all-done">🎉<h2>Tout est prêt, bonne route !</h2><p class="muted">Plus rien à cocher.</p></div>`}
      ${faits.length ? `
      <details class="ck-faits">
        <summary>Déjà cochés (${faits.length}) : toucher pour remettre</summary>
        <ul class="ck">${faits.map(ckLigne).join("")}</ul>
      </details>` : ""}`;
  }

  function pageChecklist() {
    return `<div class="page-pad top">
      <a class="muted small ck-retour" href="#/afaire">← À faire</a>
      <h1 class="page-title">Checklist du départ</h1>
      <div id="ck">${checklistHTML()}</div>
      <div class="ck-toast" id="ck-toast" hidden><span></span><button data-ck-undo>Annuler</button></div>
    </div>`;
  }

  function ckRedessine() {
    const el = document.getElementById("ck");
    if (!el) return;
    const ouvert = el.querySelector(".ck-faits")?.open;
    el.innerHTML = checklistHTML();
    const d = el.querySelector(".ck-faits");
    if (d && ouvert) d.open = true;
  }

  function ckCoche(id, valeur) {
    ckEtat[id] = valeur;
    try { localStorage.setItem("checklist", JSON.stringify(ckEtat)); } catch { /* plein ou privé */ }
    const toast = document.getElementById("ck-toast");
    clearTimeout(ckTimer);
    if (!valeur) { if (toast) toast.hidden = true; ckRedessine(); return; }
    // On montre la coche un instant, puis la ligne disparaît
    ckDernier = id;
    app.querySelector(`[data-ck="${id}"]`)?.setAttribute("aria-checked", "true");
    setTimeout(ckRedessine, 350);
    if (toast) {
      toast.firstElementChild.textContent = `Coché : ${ckItems.find((i) => i.id === id)?.texte || ""}`;
      toast.hidden = false;
      ckTimer = setTimeout(() => { toast.hidden = true; }, 6000);
    }
  }

  // ---------- Taux de change ----------
  // Frankfurter (taux de la Banque centrale européenne) : gratuit, sans clé, un nouveau taux chaque jour ouvré.
  // Le dernier taux reçu est gardé sur le téléphone ; sinon on prend celui de data.js.
  const TAUX_BORNES = { JPY: [80, 400], THB: [15, 90] }; // une valeur absurde est ignorée
  const tauxValide = (c) => /^\d{4}-\d\d-\d\d$/.test(c?.date) &&
    Object.entries(TAUX_BORNES).every(([k, [min, max]]) => c.rates?.[k] > min && c.rates[k] < max);
  let tauxMem = null;
  try { tauxMem = JSON.parse(localStorage.getItem("taux")); } catch { /* navigation privée */ }
  if (!tauxValide(tauxMem)) tauxMem = null;
  let tauxEnCours = null;

  const tauxDe = (code) => tauxMem?.rates[code] ?? T.taux?.[code];
  const tauxTexte = (code) => `1 € ≈ ${tauxDe(code).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} ${code}`;
  const tauxNote = () => `Taux du ${fmtShort(tauxMem?.date ?? T.tauxDate)}, mis à jour automatiquement`;

  function tauxCharger() {
    if (tauxMem && Date.now() - tauxMem.at < 3 * 3600000) return Promise.resolve(false);
    return tauxEnCours ??= (async () => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      try {
        const res = await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=JPY,THB", { cache: "no-store", signal: ctrl.signal });
        if (!res.ok) return false;
        const { date, rates } = await res.json();
        const c = { at: Date.now(), date, rates };
        if (!tauxValide(c)) return false;
        tauxMem = c;
        try { localStorage.setItem("taux", JSON.stringify(c)); } catch { /* plein ou privé */ }
        return true;
      } catch { return false; } // pas de réseau : on garde le dernier taux connu
      finally { clearTimeout(timer); tauxEnCours = null; }
    })();
  }

  // ---------- Infos ----------
  function pageInfos() {
    const P = T.infos[pays];
    const code = PAYS[pays].devise;
    const taux = tauxDe(code);
    return `
      <section class="hero small" style="--photo:url('${esc(P.photo)}')">
        <div class="hero-content">
          <div class="hero-kicker">${esc(P.nomLocal || "")}</div>
          <h1>Infos ${esc(P.nom)}</h1>
        </div>
      </section>
      <div class="page-pad">
        <div class="card time-card">
          <div><span class="muted small">Heure locale</span><b data-tz="${esc(P.fuseau)}"></b></div>
          <div><span class="muted small">En France</span><b data-tz="Europe/Paris"></b></div>
        </div>

        ${taux ? `
        <div class="card">
          <div class="card-head"><b>💱 Convertisseur</b><span class="muted small" id="conv-taux">${tauxTexte(code)}</span></div>
          <div class="conv">
            <label><span>${code}</span><input type="number" inputmode="decimal" id="conv-local" placeholder="0"></label>
            <span aria-hidden="true">⇄</span>
            <label><span>EUR</span><input type="number" inputmode="decimal" id="conv-eur" placeholder="0"></label>
          </div>
          <p class="muted small conv-note" id="conv-note">${tauxNote()}</p>
        </div>` : ""}

        <div class="fiches">
          ${(P.fiches || []).map((f) => `
            <div class="card fiche">
              <b>${esc(f.titre)}</b>
              <ul class="plain">${f.lignes.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>

        ${P.phrases?.length ? `
        <div class="section-head"><h2>💬 Phrases utiles</h2></div>
        <div class="card">
          <dl class="phrases">${P.phrases.map((p) => `<div><dt>${esc(p.fr)}</dt><dd>${esc(p.local)}</dd></div>`).join("")}</dl>
        </div>` : ""}

        <p class="credits">Photos : Unsplash · Météo : Open-Meteo · Taux : BCE, via Frankfurter</p>
      </div>`;
  }

  // ---------- Carnet complet ----------
  function pageJournal() {
    const P = T.infos[pays];
    const mes = journal.filter((j) => paysDe(j.date) === pays).reverse();
    const nbPhotos = mes.reduce((n, j) => n + photosDe(j).length, 0);
    return `
      <section class="hero small" style="--photo:url('${esc(P.photo)}')">
        <div class="hero-content">
          <div class="hero-kicker">Notre carnet ${PAYS[pays].flag}</div>
          <h1>${esc(P.nom)} en photos</h1>
          ${nbPhotos ? `<p class="hero-dates">${mes.length} jour${mes.length > 1 ? "s" : ""} · ${nbPhotos} photo${nbPhotos > 1 ? "s" : ""}</p>` : ""}
        </div>
      </section>
      <div class="page-pad">
        ${mes.length ? mes.map((j) => carnet(j)).join("")
          : `<div class="empty-day">📸<p>Pas encore de photos ${pays === "japon" ? "du Japon" : "de Thaïlande"}.<br>Elles arriveront pendant le voyage !</p></div>`}
      </div>`;
  }

  // ---------- Carte plein écran ----------
  function pageCarte(date) {
    const jour = /^\d{4}-\d{2}-\d{2}$/.test(date || "") ? date : null;
    return `
      <div class="map-page">
        <div class="map-bar">
          <b>🗺️ ${jour ? `Carte du ${fmtDate(jour, { weekday: "short", day: "numeric", month: "short" })}` : `${esc(T.infos[pays].nom)} : notre parcours`}</b>
          ${jour ? `<a class="chip" href="#/programme/${jour}">← La journée</a>` : `<a class="chip" href="#/accueil">← Accueil</a>`}
        </div>
        ${carteHTML({ plein: true })}
      </div>`;
  }

  // ---------- Visionneuse photo ----------
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-label", "Photo");
  lb.innerHTML = `
    <span class="lb-count"></span>
    <button class="lb-close" aria-label="Fermer">✕</button>
    <button class="lb-prev" aria-label="Photo précédente">‹</button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="lb-next" aria-label="Photo suivante">›</button>`;
  document.body.appendChild(lb);
  let lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("figcaption"), lbCount = lb.querySelector(".lb-count");
  let lbList = [], lbI = 0, lbTour = 0;
  const lbPretes = new Map(); // photos chargées d'avance : src -> { img, prete }

  // Charge et décode la photo hors écran. Affichée avant la fin, l'iPhone la laissait floue et mal cadrée.
  function lbCharger(p) {
    let c = lbPretes.get(p.src);
    if (!c) {
      const img = new Image();
      img.alt = p.legende || "";
      const prete = new Promise((ok) => {
        img.onload = () => {
          setTimeout(ok, 1500); // si le décodage ne répond pas, on affiche quand même
          (img.decode ? img.decode() : Promise.resolve()).then(ok, ok);
        };
        img.onerror = () => { lbPretes.delete(p.src); ok(); }; // hors ligne : on réessaiera la prochaine fois
      });
      img.src = p.src;
      lbPretes.set(p.src, c = { img, prete });
    }
    return c;
  }

  function lbShow(i) {
    lbI = (i + lbList.length) % lbList.length;
    const p = lbList[lbI], tour = ++lbTour, { img, prete } = lbCharger(p);
    lb.classList.add("charge");
    lb.classList.toggle("single", lbList.length < 2);
    prete.then(() => {
      if (tour !== lbTour) return; // fermée, ou déjà passé à une autre photo
      zReset();
      if (img !== lbImg) { lbImg.replaceWith(img); lbImg = img; }
      zReset();
      lbCap.textContent = p.legende || "";
      lbCap.hidden = !p.legende;
      lbCount.textContent = lbList.length > 1 ? `${lbI + 1} / ${lbList.length}` : "";
      lb.classList.remove("charge");
      if (lbList.length > 1) [1, -1].forEach((d) => lbCharger(lbList[(lbI + d + lbList.length) % lbList.length])); // les voisines
    });
  }
  function lbOpen(date, i) {
    lbList = photosDe(journalDe(date));
    if (!lbList.length) return;
    lb.hidden = false;
    document.body.classList.add("lb-open");
    history.pushState({ lb: 1 }, ""); // le bouton retour du téléphone ferme la photo
    lbShow(i);
    lb.querySelector(".lb-close").focus();
  }
  function lbHide() {
    lb.hidden = true;
    document.body.classList.remove("lb-open");
    zReset();
    lbTour++;
    lbPretes.clear();
    const vide = new Image();
    lbImg.replaceWith(vide);
    lbImg = vide;
    lbCap.textContent = lbCount.textContent = "";
    lb.classList.remove("charge");
  }
  const lbClose = () => (history.state?.lb ? history.back() : lbHide());
  window.addEventListener("popstate", () => { if (!lb.hidden) lbHide(); });
  lb.querySelector(".lb-close").addEventListener("click", lbClose);
  lb.querySelector(".lb-prev").addEventListener("click", () => lbShow(lbI - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => lbShow(lbI + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") lbClose(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === "ArrowLeft") lbShow(lbI - 1);
    else if (e.key === "ArrowRight") lbShow(lbI + 1);
  });

  // Zoom : écarter deux doigts, ou toucher deux fois. Une fois zoomé, un doigt déplace la photo.
  const ZMAX = 4;
  let z = 1, zx = 0, zy = 0;   // échelle et décalage de la photo
  let geste = null;            // geste en cours : { type: "glisse" | "pince" | "deplace" | "fini", ... }
  let tapT = 0, tapX = 0, tapY = 0;

  function zAppliquer(doux) {
    lbImg.style.transition = doux ? "transform .2s ease-out" : "none";
    lbImg.style.willChange = geste ? "transform" : ""; // seulement pendant le geste, sinon le zoom reste flou
    lbImg.style.transform = z > 1 ? `translate(${zx}px, ${zy}px) scale(${z})` : "";
    lb.classList.toggle("zoomed", z > 1);
  }
  function zReset() { z = 1; zx = zy = 0; geste = null; zAppliquer(false); }
  // Centre de la photo à l'écran, sans le zoom
  const zCentre = () => ({ x: lbImg.offsetLeft + lbImg.offsetWidth / 2, y: lbImg.offsetTop + lbImg.offsetHeight / 2 });
  // Garde la photo dans l'écran : on ne peut pas la perdre en la déplaçant
  function zBorner(c) {
    const borne = (v, taille, centre, ecran) => {
      const a = taille * z / 2 - centre, b = ecran - centre - taille * z / 2;
      return Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
    };
    zx = borne(zx, lbImg.offsetWidth, c.x, lb.clientWidth);
    zy = borne(zy, lbImg.offsetHeight, c.y, lb.clientHeight);
  }
  // Zoome à l'échelle voulue en gardant le point (x, y) sous le doigt
  function zVers(echelle, x, y) {
    const c = zCentre(), ux = (x - c.x - zx) / z, uy = (y - c.y - zy) / z;
    z = echelle; zx = x - c.x - ux * z; zy = y - c.y - uy * z;
    if (z > 1) zBorner(c); else zx = zy = 0;
    zAppliquer(true);
  }
  const zBascule = (x, y) => zVers(z > 1 ? 1 : 2.5, x, y);
  const zPince = (t) => ({
    d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1,
    x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2,
  });
  function zDebut(t) {
    if (t.length >= 2) {
      const p = zPince(t), c = zCentre();
      geste = { type: "pince", d: p.d, z0: z, c, ux: (p.x - c.x - zx) / z, uy: (p.y - c.y - zy) / z };
    } else {
      const x = t[0].clientX, y = t[0].clientY;
      geste = z > 1 ? { type: "deplace", x, y, zx, zy, c: zCentre() } : { type: "glisse", x, y };
    }
  }
  lb.addEventListener("touchstart", (e) => zDebut(e.touches), { passive: true });
  lb.addEventListener("touchmove", (e) => {
    if (e.cancelable) e.preventDefault(); // sinon le téléphone zoome toute la page
    if (!geste) return;
    if (geste.type === "pince" && e.touches.length >= 2) {
      const p = zPince(e.touches);
      z = Math.min(ZMAX, Math.max(1, geste.z0 * p.d / geste.d));
      zx = p.x - geste.c.x - geste.ux * z; zy = p.y - geste.c.y - geste.uy * z;
    } else if (geste.type === "deplace") {
      const x = e.touches[0].clientX, y = e.touches[0].clientY;
      if (Math.hypot(x - geste.x, y - geste.y) > 10) geste.bouge = true;
      zx = geste.zx + x - geste.x; zy = geste.zy + y - geste.y;
    } else return;
    zBorner(geste.c);
    zAppliquer(false);
  }, { passive: false });
  lb.addEventListener("touchend", (e) => {
    const g = geste;
    if (!g) return;
    if (e.touches.length) { // il reste un doigt après un pincement : il déplace la photo, il ne la change pas
      if (z > 1) zDebut(e.touches); else geste = { type: "fini" };
      if (z > 1) geste.bouge = true;
      return;
    }
    geste = null;
    lbImg.style.willChange = "";
    if (z > 1 && z < 1.05) zReset();
    if (g.type !== "glisse" && g.type !== "deplace") return;
    const x = e.changedTouches[0].clientX, y = e.changedTouches[0].clientY, dx = x - g.x, dy = y - g.y;
    if (!g.bouge && Math.hypot(dx, dy) < 10 && e.target === lbImg) { // toucher deux fois : zoomer / dézoomer
      const double = e.timeStamp - tapT < 300 && Math.hypot(x - tapX, y - tapY) < 40;
      tapT = double ? 0 : e.timeStamp; tapX = x; tapY = y;
      if (double) { if (e.cancelable) e.preventDefault(); zBascule(x, y); }
      return;
    }
    if (g.type === "deplace") return;
    if (Math.abs(dy) > 100 && Math.abs(dy) > Math.abs(dx)) lbClose(); // glisser vers le bas : fermer
    else if (Math.abs(dx) > 50 && lbList.length > 1) lbShow(lbI + (dx < 0 ? 1 : -1));
  });
  lb.addEventListener("touchcancel", () => { geste = null; });
  lb.addEventListener("gesturestart", (e) => e.preventDefault()); // iPhone : pas de zoom de la page
  lb.addEventListener("dblclick", (e) => { if (e.target === lbImg) zBascule(e.clientX, e.clientY); }); // ordinateur
  window.addEventListener("resize", () => { if (!lb.hidden) zReset(); });

  tauxCharger(); // dès l'ouverture, pour avoir le taux du jour même sans réseau plus tard

  // ---------- Routeur ----------
  const ROUTES = { accueil: pageAccueil, programme: pageProgramme, reservations: pageReservations, afaire: pageAFaire, checklist: pageChecklist, infos: pageInfos, journal: pageJournal, carte: pageCarte };

  function render({ keepScroll = false } = {}) {
    const [route, param, param2] = location.hash.replace(/^#\/?/, "").split("/");
    const page = ROUTES[route] ? route : route === "itineraire" ? "programme" : "accueil";

    // Un jour d'un autre pays dans l'URL : on bascule sur ce pays
    if ((page === "programme" || page === "carte") && param && /^\d{4}-\d{2}-\d{2}$/.test(param) && paysDe(param) !== pays) setPays(paysDe(param));

    // Quitter la page pendant que le fond de carte charge encore fait lever une AbortError sans conséquence
    if (carte) { try { carte.stop(); carte.remove(); } catch (e) {} carte = null; }
    app.innerHTML = ROUTES[page](param);
    if (page === "accueil") { initCarte(); initMeteo(); }
    if (page === "carte") initCarte({ plein: true, focusDate: /^\d{4}-\d{2}-\d{2}$/.test(param || "") ? param : null, focusIdx: param2 != null && param2 !== "" ? Number(param2) : null });
    app.dataset.page = page;
    document.querySelectorAll(".tabbar a").forEach((a) =>
      a.setAttribute("aria-current", a.dataset.tab === (page === "checklist" ? "afaire" : page) ? "page" : "false"));
    if (!keepScroll) window.scrollTo(0, 0);
    if (page === "infos") bindInfos();
    if (page === "programme") bindProgramme();
    tick();
  }

  function bindProgramme() {
    const strip = document.getElementById("strip");
    strip?.querySelector(".sel")?.scrollIntoView({ inline: "center", block: "nearest" });
    // Balayer à gauche / à droite pour changer de jour
    const body = document.getElementById("day-body");
    let x0 = null, y0 = null;
    body?.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    body?.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      const target = body.querySelector(dx < 0 ? ".day-nav [data-dir='next']" : ".day-nav [data-dir='prev']");
      if (target?.getAttribute("href")) location.hash = target.getAttribute("href");
    });
  }

  function bindInfos() {
    const loc = document.getElementById("conv-local"), eur = document.getElementById("conv-eur");
    if (!loc) return;
    const code = PAYS[pays].devise;
    const versEur = () => { eur.value = loc.value ? (loc.value / tauxDe(code)).toFixed(2) : ""; };
    const versLocal = () => { loc.value = eur.value ? Math.round(eur.value * tauxDe(code)) : ""; };
    let refaire = versEur; // si le taux arrive pendant la saisie, on recalcule l'autre case
    loc.addEventListener("input", () => { refaire = versEur; versEur(); });
    eur.addEventListener("input", () => { refaire = versLocal; versLocal(); });
    tauxCharger().then((nouveau) => {
      if (!nouveau || !loc.isConnected) return;
      document.getElementById("conv-taux").textContent = tauxTexte(code);
      document.getElementById("conv-note").textContent = tauxNote();
      refaire();
    });
  }

  // Sélecteur de pays (barre du haut + boutons dans les pages)
  document.querySelectorAll(".switch button").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.pays === pays) return;
      setPays(b.dataset.pays);
      const route = location.hash.replace(/^#\/?/, "").split("/")[0];
      if (route === "programme" || route === "itineraire") location.hash = "#/programme";
      else if (route === "carte") location.hash = "#/carte";
      else render();
    }));
  app.addEventListener("click", (e) => {
    if (e.target.closest("[data-meteo-retry]")) { initMeteo({ force: true }); return; }
    const ck = e.target.closest("[data-ck]");
    if (ck) { ckCoche(ck.dataset.ck, ck.getAttribute("aria-checked") !== "true"); return; }
    if (e.target.closest("[data-ck-undo]")) { if (ckDernier) ckCoche(ckDernier, false); return; }
    const ph = e.target.closest("[data-lb]");
    if (ph) { lbOpen(ph.dataset.lb, Number(ph.dataset.i)); return; }
    const b = e.target.closest("[data-goto]");
    if (!b) return;
    setPays(b.dataset.goto);
    location.hash = "#/programme";
  });

  // Horloge du pays affiché
  const timeIn = (tz) => new Date().toLocaleTimeString("fr-FR", { timeZone: tz, hour: "2-digit", minute: "2-digit" });
  function tick() {
    document.getElementById("clock").textContent = `🕐 ${timeIn(PAYS[pays].tz)}`;
    document.querySelectorAll("[data-tz]").forEach((el) => (el.textContent = timeIn(el.dataset.tz)));
  }
  setInterval(tick, 30000);

  // Pastille du nombre de points ouverts

  setPays(pays, { remember: false });
  window.addEventListener("hashchange", () => render());
  // Retour dans l'app : nouveau jour → on redessine l'accueil, sinon on rafraîchit la météo si elle date
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible" || app.dataset.page !== "accueil") return;
    const b = document.getElementById("meteo-body");
    if ((b?.dataset.key || null) !== (meteoPlan()?.key || null)) render({ keepScroll: true });
    else initMeteo();
  });
  render();

  // Mode hors-ligne
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    // Quand une nouvelle version s'installe, on recharge une fois pour l'afficher tout de suite
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloading) return;
      reloading = true;
      location.reload();
    });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
      // L'app installée reste souvent ouverte en arrière-plan : on vérifie les mises à jour au retour
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") reg.update().catch(() => {});
      });
    }).catch(() => {});
  }
})();
