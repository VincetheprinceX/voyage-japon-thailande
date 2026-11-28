/* App carnet de voyage: rendu des pages à partir de data.js */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const T = window.TRIP || TRIP;

  // ---------- Utilitaires ----------
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const parseDate = (s) => {
    const [y, m, d] = String(s).slice(0, 10).split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const todayISO = () => {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  };
  const dayDiff = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000);

  const fmtDate = (s, opts = { weekday: "long", day: "numeric", month: "long" }) =>
    parseDate(s).toLocaleDateString("fr-FR", opts);
  const fmtShort = (s) => fmtDate(s, { day: "numeric", month: "short" });

  const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

  const PAYS = {
    japon: { label: "Japon", flag: "🇯🇵", cls: "jp" },
    thailande: { label: "Thaïlande", flag: "🇹🇭", cls: "th" },
  };
  const TYPE_ICON = {
    transport: "🚕", train: "🚆", vol: "✈️", hotel: "🏨", visite: "📷", repas: "🍜",
    temple: "🛕", sanctuaire: "⛩️", onsen: "♨️", spa: "💆", bateau: "🛥️", the: "🍵",
    velo: "🚲", bagages: "🧳", fete: "🎍",
    shopping: "🛍️", nature: "🌿", plage: "🌊", soiree: "🌙", autre: "📍",
  };

  const jours = [...(T.jours || [])].sort((a, b) => a.date.localeCompare(b.date));
  const etapes = [...(T.etapes || [])].sort((a, b) => a.du.localeCompare(b.du));
  const debut = T.debut || etapes[0]?.du || jours[0]?.date;
  const fin = T.fin || etapes[etapes.length - 1]?.au || jours[jours.length - 1]?.date;
  const paysDe = (date) => etapes.find((e) => date >= e.du && date < e.au)?.pays || null;

  // Tous les segments de vol, triés, pour "Prochain vol"
  const segments = (T.reservations?.vols || [])
    .flatMap((v) => (v.segments || []).map((s) => ({ ...s, resa: v })))
    .sort((a, b) => a.depart.localeCompare(b.depart));
  const nowLocal = () => {
    const n = new Date();
    return `${todayISO()} ${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`;
  };

  // ---------- Morceaux réutilisables ----------
  const mapLink = (q, label = "Itinéraire") =>
    q ? `<a class="chip" href="${mapsUrl(q)}" target="_blank" rel="noopener">📍 ${esc(label)}</a>` : "";

  const activite = (a) => `
    <li class="act">
      <span class="act-time">${esc(a.heure || "")}</span>
      <span class="act-dot" aria-hidden="true">${TYPE_ICON[a.type] || TYPE_ICON.autre}</span>
      <div class="act-body">
        <div class="act-title">${esc(a.titre)}</div>
        ${a.note ? `<div class="act-note">${esc(a.note)}</div>` : ""}
        ${a.lieu ? `<div class="act-links">${mapLink(a.lieu, a.lieu)}</div>` : ""}
      </div>
    </li>`;

  const badgePays = (p) => (PAYS[p] ? `<span class="badge ${PAYS[p].cls}">${PAYS[p].flag} ${PAYS[p].label}</span>` : "");

  const banniereExemple = () => (T.bandeau ? `<div class="notice">${esc(T.bandeau)}</div>` : "");

  // Un segment de vol : heure + aéroport au départ et à l'arrivée
  const segHTML = (s) => {
    const [dd, dh] = s.depart.split(" "), [ad, ah] = s.arrivee.split(" ");
    const plus = dayDiff(dd, ad);
    return `
      <div class="flight">
        <div class="fl-row"><b class="fl-time">${esc(dh)}</b><span>${esc(s.de)}${s.deTerm ? ` · ${esc(s.deTerm)}` : ""}</span></div>
        <div class="fl-mid"><span class="fl-no">${esc(s.vol || "")}</span><span class="muted small">${fmtShort(dd)}</span></div>
        <div class="fl-row"><b class="fl-time">${esc(ah)}${plus > 0 ? `<sup>+${plus}</sup>` : ""}</b><span>${esc(s.a)}${s.aTerm ? ` · ${esc(s.aTerm)}` : ""}</span></div>
      </div>`;
  };

  // ---------- Pages ----------
  function pageAccueil() {
    const t = todayISO();
    let hero = "";
    if (debut && t < debut) {
      const n = dayDiff(t, debut);
      hero = `<div class="countdown"><span class="big">J-${n}</span><span>avant le départ</span></div>`;
    } else if (debut && fin && t <= fin) {
      const n = dayDiff(debut, t) + 1, tot = dayDiff(debut, fin) + 1;
      hero = `<div class="countdown"><span class="big">Jour ${n}</span><span>sur ${tot}</span></div>`;
    } else if (fin) {
      hero = `<div class="countdown"><span class="big">Arigatō !</span><span>Voyage terminé, place aux souvenirs</span></div>`;
    }

    const duree = debut && fin ? dayDiff(debut, fin) + 1 : 0;
    const villes = new Set(etapes.map((e) => e.ville)).size;

    // Jour mis en avant : aujourd'hui pendant le voyage, sinon le premier jour
    const focus = jours.find((j) => j.date === t) || (t < debut ? jours[0] : null);
    const focusLabel = focus && focus.date === t ? "Aujourd'hui" : "Premier jour";

    const now = nowLocal();
    const next = segments.find((s) => s.depart > now);
    const nextCard = next ? `
      <section>
        <h2>Prochain vol · <span class="muted">${fmtDate(next.depart.slice(0, 10))}</span></h2>
        <div class="card">
          <div class="card-head"><b>${esc(next.resa.titre)}</b><span class="muted small">${esc(next.resa.compagnie || next.resa.agence || "")}</span></div>
          ${segHTML(next)}
          <a class="more" href="#/reservations">Toutes les réservations →</a>
        </div>
      </section>` : "";

    return `
      ${banniereExemple()}
      <section class="hero">
        <h1>${esc(T.titre)}</h1>
        <p class="muted">${debut ? `Du ${fmtDate(debut, { day: "numeric", month: "long", ...(debut.slice(0, 4) !== fin.slice(0, 4) ? { year: "numeric" } : {}) })} au ${fmtDate(fin, { day: "numeric", month: "long", year: "numeric" })}` : esc(T.sousTitre)}</p>
        ${hero}
        ${T.voyageurs?.length ? `<p class="travellers">${T.voyageurs.map(esc).join(" & ")}</p>` : ""}
        <div class="stats">
          <div><b>${duree}</b><span>jours</span></div>
          <div><b>${villes}</b><span>villes</span></div>
          <div><b>${new Set(etapes.map((e) => e.pays)).size}</b><span>pays</span></div>
        </div>
      </section>

      ${(() => {
        const open = (l) => (l || []).filter((t) => !t.fait).length;
        const v = open(T.aVerifier), f = open(T.aFaire);
        return v + f ? `
      <a class="card pending" href="#/afaire">
        ${v ? `<span><b>❓ ${v}</b> point${v > 1 ? "s" : ""} à vérifier</span>` : ""}
        ${f ? `<span><b>⬜ ${f}</b> chose${f > 1 ? "s" : ""} à faire</span>` : ""}
        <span class="more">Voir →</span>
      </a>` : "";
      })()}

      ${nextCard}

      ${focus ? `
      <section>
        <h2>${focusLabel} · <span class="muted">${fmtDate(focus.date)}</span></h2>
        <div class="card">
          <div class="card-head"><b>${esc(focus.titre)}</b>${badgePays(paysDe(focus.date))}</div>
          <ul class="acts">${(focus.activites || []).map(activite).join("")}</ul>
          <a class="more" href="#/itineraire">Tout le programme →</a>
        </div>
      </section>` : ""}

      <section>
        <h2>Le parcours</h2>
        <ol class="route">
          ${etapes.map((e) => `
            <li class="${PAYS[e.pays]?.cls || ""} ${t >= e.du && t < e.au ? "now" : ""}">
              <div class="route-city">${PAYS[e.pays]?.flag || ""} ${esc(e.ville)}</div>
              <div class="muted small">${fmtShort(e.du)} → ${fmtShort(e.au)} · ${dayDiff(e.du, e.au)} nuit${dayDiff(e.du, e.au) > 1 ? "s" : ""}${e.note ? ` · ${esc(e.note)}` : ""}</div>
            </li>`).join("")}
        </ol>
      </section>`;
  }

  function pageItineraire() {
    const t = todayISO();
    if (!jours.length) return `<h1>Programme</h1><p class="muted">Le programme arrive bientôt.</p>`;
    let html = `${banniereExemple()}<h1>Programme</h1>`;
    let paysCourant = null;
    jours.forEach((j) => {
      const p = paysDe(j.date);
      if (p && p !== paysCourant) {
        paysCourant = p;
        html += `<h2 class="sep ${PAYS[p].cls}">${PAYS[p].flag} ${PAYS[p].label}</h2>`;
      }
      const n = debut ? dayDiff(debut, j.date) + 1 : "";
      const isToday = j.date === t;
      html += `
        <details class="day ${isToday ? "today" : ""}" ${isToday ? "open id=\"today\"" : ""}>
          <summary>
            <span class="day-num">J${n}</span>
            <span class="day-main">
              <span class="day-date">${fmtDate(j.date)}${isToday ? ` <span class="badge now">Aujourd'hui</span>` : ""}</span>
              <span class="day-title">${esc(j.titre)}</span>
              <span class="muted small">${esc(j.ville || "")}${j.activites?.length ? ` · ${j.activites.length} étape${j.activites.length > 1 ? "s" : ""}` : ""}</span>
            </span>
          </summary>
          <ul class="acts">${(j.activites || []).map(activite).join("")}</ul>
        </details>`;
    });
    return html;
  }

  function pageReservations() {
    const R = T.reservations || {};
    const section = (titre, icon, items, render) =>
      items?.length ? `<h2>${icon} ${titre}</h2>${items.map(render).join("")}` : "";

    const refLine = (ref) => ref ? `<div class="ref">Réf. <code>${esc(ref)}</code>${ref.includes("•") ? "" : ` <button class="copy" data-copy="${esc(ref)}">Copier</button>`}</div>` : "";

    const vol = (v) => `
      <div class="card">
        <div class="card-head"><b>${esc(v.titre)}</b><span class="muted small">${esc([v.compagnie, v.agence].filter(Boolean).join(" · "))}</span></div>
        ${(v.segments || []).map(segHTML).join("")}
        ${v.alerte ? `<div class="alert">⚠️ ${esc(v.alerte)}</div>` : ""}
        ${v.bagages ? `<div class="info-line">🧳 ${esc(v.bagages)}</div>` : ""}
        ${v.note ? `<div class="info-line">ℹ️ ${esc(v.note)}</div>` : ""}
        ${refLine(v.ref)}
      </div>`;

    const statut = (s) => (s ? `<span class="badge ${/prévu|à /i.test(s) ? "todo" : "ok"}">${esc(s)}</span>` : "");
    const extras = (x) => `
        ${x.alerte ? `<div class="alert">⚠️ ${esc(x.alerte)}</div>` : ""}
        ${x.note ? `<div class="info-line">ℹ️ ${esc(x.note)}</div>` : ""}
        ${refLine(x.ref)}`;

    const heb = (h) => `
      <div class="card">
        <div class="card-head"><b>${esc(h.titre)}</b>${statut(h.statut) || badgePays(paysDe(h.du))}</div>
        ${h.sousTitre ? `<div class="muted small">${esc(h.sousTitre)}</div>` : ""}
        <div>${fmtShort(h.du)} → ${fmtShort(h.au)} · ${dayDiff(h.du, h.au)} nuit${dayDiff(h.du, h.au) > 1 ? "s" : ""}</div>
        ${h.detail ? `<div class="muted small">${esc(h.detail)}</div>` : ""}
        ${h.adresse ? `<div class="muted small">${esc(h.adresse)}</div>` : ""}
        ${h.adresse || h.tel ? `<div class="act-links">${h.adresse ? mapLink(h.maps || h.adresse, "Voir sur la carte") : ""}${h.tel ? `<a class="chip" href="tel:${esc(h.tel)}">📞 Appeler</a>` : ""}</div>` : ""}
        ${extras(h)}
      </div>`;

    const generic = (x) => `
      <div class="card">
        <div class="card-head"><b>${esc(x.titre)}</b>${statut(x.statut)}</div>
        ${x.date ? `<div>${fmtDate(x.date)}${x.heure ? ` · ${esc(x.heure)}` : ""}</div>` : ""}
        ${x.detail ? `<div class="muted small">${esc(x.detail)}</div>` : ""}
        ${x.lieu ? `<div class="act-links">${mapLink(x.lieu, "Voir sur la carte")}</div>` : ""}
        ${extras(x)}
      </div>`;

    const body =
      section("Vols", "✈️", R.vols, vol) +
      section("Hébergements", "🏨", R.hebergements, heb) +
      section("Transports", "🚄", R.transports, generic) +
      section("Activités", "🎟️", R.activites, generic);

    return `${banniereExemple()}<h1>Réservations</h1>${body || `<p class="muted">Aucune réservation pour l'instant.</p>`}`;
  }

  function pageAFaire() {
    const checklist = (titre, items, mark) => {
      const list = (items || []).slice().sort((a, b) => a.fait - b.fait);
      return list.length ? `
      <h2>${titre} <span class="muted small">${list.filter((t) => t.fait).length} / ${list.length} réglés</span></h2>
      <div class="card">
        <ul class="todo">${list.map((t) => `<li class="${t.fait ? "done" : ""}"><span aria-hidden="true">${t.fait ? "✅" : mark}</span><span><span class="txt">${esc(t.texte)}</span>${t.reponse ? `<span class="answer">→ ${esc(t.reponse)}</span>` : ""}</span></li>`).join("")}</ul>
      </div>` : "";
    };
    const body = checklist("❓ À vérifier", T.aVerifier, "❓") + checklist("⬜ À faire", T.aFaire, "⬜");
    return `<h1>À faire</h1>${body || `<p class="muted">Rien à faire pour l'instant 🎉</p>`}`;
  }

  let infosPays = null;
  function pageInfos() {
    const I = T.infos || {};
    const keys = Object.keys(I);
    if (!infosPays) infosPays = paysDe(todayISO()) || keys[0];
    const P = I[infosPays];
    const code = infosPays === "japon" ? "JPY" : "THB";
    const taux = T.taux?.[code];

    return `
      <h1>Infos pratiques</h1>
      <div class="seg" role="tablist">
        ${keys.map((k) => `<button role="tab" data-pays="${k}" aria-selected="${k === infosPays}">${I[k].drapeau} ${esc(I[k].nom)}</button>`).join("")}
      </div>

      <div class="card time-card">
        <div><span class="muted small">Heure locale</span><b data-tz="${esc(P.fuseau)}"></b></div>
        <div><span class="muted small">En France</span><b data-tz="Europe/Paris"></b></div>
      </div>

      ${taux ? `
      <div class="card">
        <div class="card-head"><b>Convertisseur</b><span class="muted small">1 € ≈ ${taux} ${code}</span></div>
        <div class="conv">
          <label><span>${code}</span><input type="number" inputmode="decimal" id="conv-local" placeholder="0"></label>
          <span aria-hidden="true">⇄</span>
          <label><span>EUR</span><input type="number" inputmode="decimal" id="conv-eur" placeholder="0"></label>
        </div>
      </div>` : ""}

      ${(P.fiches || []).map((f) => `
        <div class="card">
          <div class="card-head"><b>${esc(f.titre)}</b></div>
          <ul class="plain">${f.lignes.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
        </div>`).join("")}

      ${P.phrases?.length ? `
      <h2>Phrases utiles</h2>
      <div class="card">
        <dl class="phrases">${P.phrases.map((p) => `<dt>${esc(p.fr)}</dt><dd>${esc(p.local)}</dd>`).join("")}</dl>
      </div>` : ""}`;
  }

  // ---------- Routeur ----------
  const ROUTES = { accueil: pageAccueil, itineraire: pageItineraire, reservations: pageReservations, afaire: pageAFaire, infos: pageInfos };

  function render() {
    const route = (location.hash.replace(/^#\/?/, "") || "accueil").split("/")[0];
    const page = ROUTES[route] ? route : "accueil";
    app.innerHTML = ROUTES[page]();
    document.querySelectorAll(".tabbar a").forEach((a) =>
      a.setAttribute("aria-current", a.dataset.tab === page ? "page" : "false"));
    window.scrollTo(0, 0);
    if (page === "itineraire") document.getElementById("today")?.scrollIntoView({ block: "start" });
    if (page === "infos") bindInfos();
    tick();
  }

  function bindInfos() {
    app.querySelectorAll(".seg button").forEach((b) =>
      b.addEventListener("click", () => { infosPays = b.dataset.pays; render(); }));
    const loc = document.getElementById("conv-local"), eur = document.getElementById("conv-eur");
    if (!loc) return;
    const taux = T.taux[infosPays === "japon" ? "JPY" : "THB"];
    loc.addEventListener("input", () => { eur.value = loc.value ? (loc.value / taux).toFixed(2) : ""; });
    eur.addEventListener("input", () => { loc.value = eur.value ? Math.round(eur.value * taux) : ""; });
  }

  // Bouton "Copier" pour les références
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => {
      b.textContent = "Copié ✓";
      setTimeout(() => (b.textContent = "Copier"), 1500);
    });
  });

  // Horloges (barre du haut + page infos)
  const timeIn = (tz) => new Date().toLocaleTimeString("fr-FR", { timeZone: tz, hour: "2-digit", minute: "2-digit" });
  function tick() {
    document.getElementById("clocks").textContent = `🇯🇵 ${timeIn("Asia/Tokyo")}  🇹🇭 ${timeIn("Asia/Bangkok")}`;
    document.querySelectorAll("[data-tz]").forEach((el) => (el.textContent = timeIn(el.dataset.tz)));
  }
  setInterval(tick, 30000);

  document.getElementById("brand").textContent = T.titre;
  const ouverts = [...(T.aVerifier || []), ...(T.aFaire || [])].filter((t) => !t.fait).length;
  const badge = document.getElementById("tab-count");
  if (badge && ouverts) { badge.textContent = ouverts; badge.hidden = false; }
  window.addEventListener("hashchange", render);
  render();

  // Mode hors-ligne
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
