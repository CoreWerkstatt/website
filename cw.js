/* CoreWerkstatt – Darstellungslogik. Für Inhaltsänderungen NICHT anfassen: Inhalte stehen in daten.js. */
(function () {
  // Basis-Adresse dieser Datei: Bilder in daten.js ("bilder/reformer.jpg") werden relativ dazu geladen
  const BASIS = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  // Sprache: <html lang="en"> oder ein Element mit data-cw-lang="en" (z. B. englische Squarespace-Seite)
  const EN = (document.documentElement.lang || "de").startsWith("en") || !!document.querySelector('[data-cw-lang="en"]');
  const S = window.STUDIO, K = window.KATEGORIEN, ST = window.STANDORTE || [];
  const KURSE = (window.KURSE || []).filter(k => k.aktiv !== false);
  const t = (o, f) => (EN && o[f + "_en"]) ? o[f + "_en"] : o[f];
  const UI = EN ? { alle: "All", mehr: "Learn more", termine: "See times", min: "min", neu: "New", kurs: "class", kurse: "classes", sanft: "gentle", mittel: "moderate", intensiv: "intense", passt: "Perfect for you:", folgen: "New dates coming soon.", intens: "Intensity", route: "Directions", plan: "Schedule", alleOrte: "All locations",
      ziele: [["einstieg", "I'm new and want a gentle start"], ["kraft", "I want strength & a strong core"], ["intensiv", "I want a real workout"], ["sanft", "I need balance & mobility"], ["mama", "I'm pregnant or a new mum"]] }
    : { alle: "Alle", mehr: "Mehr erfahren", termine: "Termine ansehen", min: "Min.", neu: "Neu", kurs: "Kurs", kurse: "Kurse", sanft: "sanft", mittel: "mittel", intensiv: "intensiv", passt: "Das passt zu dir:", folgen: "Neue Termine folgen bald.", intens: "Intensität", route: "Route planen", plan: "Stundenplan", alleOrte: "Alle Standorte",
      ziele: [["einstieg", "Ich bin neu und will sanft starten"], ["kraft", "Ich will Kraft & eine starke Mitte"], ["intensiv", "Ich will mich richtig auspowern"], ["sanft", "Ich brauche Ausgleich & Beweglichkeit"], ["mama", "Ich bin schwanger oder frisch Mama"]] };
  // Seiten-Adressen: statische Seite = "kurse.html", Squarespace = "/kurse" (in daten.js unter STUDIO.seiten)
  const SEITE = Object.assign({ kurse: "kurse.html", standorte: "standorte.html" }, (window.STUDIO || {}).seiten || {}, (EN && (window.STUDIO || {}).seiten_en) || {});
  const bildUrl = b => /^(https?:|\/|data:)/.test(b) ? b : BASIS + b;
  const bild = (o, cls, label) => o.bild
    ? '<div class="' + cls + ' cw-hasimg' + (o.bildContain ? ' cw-contain' : '') + '"><img src="' + esc(bildUrl(o.bild)) + '" alt="' + esc(o.bildAlt || label) + '" loading="lazy"></div>'
    : '<div class="' + cls + ' ph" data-label="' + (o.bildHinweis ? esc(t(o, "bildHinweis")) : "Bild: " + esc(label)) + '"></div>';
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kat = id => K.find(k => k.id === id) || { name: id };
  const ort = id => ST.find(s => s.id === id) || { name: id };
  const ortKurz = id => ort(id).name.replace(/^CoreWerkstatt\s*/, "");
  const intens = n => [UI.sanft, UI.mittel, UI.intensiv][n - 1] || "";
  const dots = n => '<span class="cw-dots" aria-label="' + UI.intens + ": " + intens(n) + '">' + [1, 2, 3].map(i => '<i class="' + (i <= n ? "on" : "") + '"></i>').join("") + "</span>";
  const neu = '<span class="cw-neu">' + UI.neu + "</span>";
  const planLink = k => { const o = ort((k.standort || [])[0]); return o.stundenplan || S.links.stundenplan; };

  function karte(k) {
    const orte = (k.standort || []).map(ortKurz).join(" & ");
    return '<article class="cw-kurs" data-kat="' + esc(k.kategorie) + '" data-ort="' + esc((k.standort || []).join(" ")) + '" id="kurs-' + esc(k.id) + '">' +
      bild(k, "cw-kurs-bild", k.name) +
      '<div class="cw-kurs-body">' +
      '<p class="cw-kurs-kat">' + esc(t(kat(k.kategorie), "name")) + (orte ? ' · <span class="cw-ort">📍 ' + esc(orte) + "</span>" : "") + (k.neu ? " " + neu : "") + "</p>" +
      "<h3>" + esc(t(k, "name")) + "</h3>" +
      '<p class="cw-kurs-kurz">' + esc(t(k, "kurz")) + "</p>" +
      "<details><summary>" + UI.mehr + "</summary><p>" + esc(t(k, "beschreibung")) + "</p>" + (t(k, "hinweis") ? '<p class="cw-hinweis">' + esc(t(k, "hinweis")) + "</p>" : "") + "</details>" +
      '<ul class="cw-meta"><li>' + esc(k.dauer) + " " + UI.min + "</li><li>" + esc(t(k, "level")) + "</li><li>" + dots(k.intensitaet) + " " + intens(k.intensitaet) + "</li></ul>" +
      '<a class="cw-btn cw-btn-sm" href="' + esc(planLink(k)) + '" target="_blank" rel="noopener">' + UI.termine + "</a>" +
      "</div></article>";
  }

  // Zusatz-Kachel je Kategorie: Liste der Formate (KATEGORIEN → angebote in daten.js)
  function angeboteKarte(c) {
    const a = c.angebote;
    if (!a) return "";
    const orte = a.standort || [];
    return '<article class="cw-kurs cw-angebote" data-kat="' + esc(c.id) + '" data-ort="' + esc(orte.join(" ")) + '"><div class="cw-kurs-body">' +
      '<p class="cw-kurs-kat">' + esc(t(c, "name")) + (orte.length ? ' · <span class="cw-ort">📍 ' + esc(orte.map(ortKurz).join(" & ")) + "</span>" : "") + "</p>" +
      "<h3>" + esc(t(a, "titel")) + "</h3><ul>" + t(a, "liste").map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" +
      (a.schluss ? '<p class="cw-angebote-schluss">' + esc(t(a, "schluss")) + "</p>" : "") +
      '<a class="cw-btn cw-btn-sm" href="' + esc(planLink(a)) + '" target="_blank" rel="noopener">' + UI.termine + "</a></div></article>";
  }

  function ortFilter(el, scope) {
    if (ST.length < 2) return "";
    return '<div class="cw-filter cw-ortfilter"><button class="on" data-o="">' + UI.alleOrte + "</button>" + ST.map(o => '<button data-o="' + o.id + '">📍 ' + esc(ortKurz(o.id)) + "</button>").join("") + "</div>";
  }
  function bindOrt(el) {
    el.querySelectorAll(".cw-ortfilter button").forEach(b => b.addEventListener("click", () => {
      el.querySelectorAll(".cw-ortfilter button").forEach(x => x.classList.toggle("on", x === b));
      el.querySelectorAll(".cw-kurs").forEach(c => c.classList.toggle("ort-aus", !!b.dataset.o && !c.dataset.ort.split(" ").includes(b.dataset.o)));
      el.querySelectorAll(".cw-gruppe").forEach(g => g.hidden = !g.querySelector(".cw-kurs:not(.ort-aus)"));
    }));
  }

  function kursListe(el) {
    const only = el.dataset.kat, nurOrt = el.dataset.ort;
    let list = only ? KURSE.filter(k => k.kategorie === only) : KURSE;
    if (nurOrt) list = list.filter(k => (k.standort || []).includes(nurOrt));
    let html = "";
    if (el.hasAttribute("data-filter")) {
      html += '<div class="cw-filter cw-katfilter"><button class="on" data-f="">' + UI.alle + "</button>" +
        K.filter(c => KURSE.some(k => k.kategorie === c.id)).map(c => '<button data-f="' + c.id + '">' + esc(t(c, "name")) + (c.neu ? " ✦" : "") + "</button>").join("") + "</div>";
    }
    el.innerHTML = html + '<div class="cw-grid">' + list.map(karte).join("") + "</div>";
    el.querySelectorAll(".cw-katfilter button").forEach(b => b.addEventListener("click", () => {
      el.querySelectorAll(".cw-katfilter button").forEach(x => x.classList.toggle("on", x === b));
      el.querySelectorAll(".cw-kurs").forEach(c => c.hidden = !!b.dataset.f && c.dataset.kat !== b.dataset.f);
    }));
  }

  function kategorien(el) {
    el.innerHTML = K.map(c => {
      const list = KURSE.filter(k => k.kategorie === c.id);
      if (!list.length) return "";
      const orte = [...new Set(list.flatMap(k => k.standort || []))].map(ortKurz).join(" & ");
      return '<a class="cw-kat" href="' + SEITE.kurse + '#kat-' + c.id + '">' +
        bild(c, "cw-kat-bild", c.name) +
        '<span class="cw-kat-name">' + esc(t(c, "name")) + (c.neu ? " " + neu : "") + "</span>" +
        '<span class="cw-kat-kurz">' + esc(t(c, "kurz")) + "</span>" +
        '<span class="cw-kat-n">' + list.length + " " + (list.length === 1 ? UI.kurs : UI.kurse) + (orte ? " · " + esc(orte) : "") + "</span></a>";
    }).join("");
  }

  function kursGruppen(el) {
    el.innerHTML = ortFilter(el) + K.map(c => {
      const list = KURSE.filter(k => k.kategorie === c.id);
      if (!list.length) return "";
      return '<section class="cw-gruppe" id="kat-' + c.id + '"><header><h2>' + esc(t(c, "name")) + (c.neu ? " " + neu : "") + "</h2><p>" + esc(t(c, "kurz")) + '</p></header><div class="cw-grid">' + list.map(karte).join("") + angeboteKarte(c) + "</div></section>";
    }).join("");
    bindOrt(el);
  }

  function standorte(el) {
    el.innerHTML = ST.map(o => {
      const kats = K.filter(c => KURSE.some(k => k.kategorie === c.id && (k.standort || []).includes(o.id))).map(c => t(c, "name"));
      return '<article class="cw-standort" id="standort-' + o.id + '">' +
        bild(o, "cw-standort-bild", o.name) +
        '<div class="cw-standort-body">' + (o.studio ? '<span class="eyebrow cw-standort-nr">' + esc(t(o, "studio")) + "</span>" : "") + '<h3>' + esc(o.name) + (o.badge ? ' <span class="cw-neu">' + esc(o.badge) + "</span>" : (o.neu ? " " + neu : "")) + "</h3>" +
        "<p>" + esc(t(o, "kurz")) + "</p>" +
        '<p class="cw-standort-kats">' + kats.map(n => "<span>" + esc(n) + "</span>").join("") + (o.demnaechst || []).map(id => '<span class="cw-bald">' + esc(t(kat(id), "name")) + " · coming soon</span>").join("") + "</p>" +
        '<p class="cw-standort-adr"><strong>' + esc(o.adresse) + "</strong><br>" + esc(t(o, "anfahrt")) + "</p>" +
        '<p><a class="cw-btn cw-btn-sm" href="' + esc(o.stundenplan || S.links.stundenplan) + '" target="_blank" rel="noopener">' + UI.plan + "</a> " +
        (o.karte ? '<a class="cw-btn cw-btn-sm ghost" href="' + esc(o.karte) + '" target="_blank" rel="noopener">' + UI.route + "</a>" : "") + "</p></div></article>";
    }).join("");
  }
  function standorteMini(el) {
    el.innerHTML = ST.map(o => "<p><strong>" + esc(o.name) + "</strong><br>" + esc(o.adresse) + "</p>").join("");
  }

  function events(el) {
    const heute = new Date().toISOString().slice(0, 10);
    const list = (window.EVENTS || []).filter(e => (e.bis || e.datum) >= heute).sort((a, b) => a.datum.localeCompare(b.datum));
    const fmt = d => new Date(d + "T12:00").toLocaleDateString(EN ? "en-GB" : "de-DE", { day: "2-digit", month: "short", year: "numeric" });
    el.classList.add("cw-events");
    el.innerHTML = list.length ? list.map(e => {
      const wo = e.ort ? t(e, "ort") : ortKurz(e.standort);
      const link = e.link ? '<p><a class="cw-btn cw-btn-sm" href="' + esc(e.link) + '"' + (/^https?:/.test(e.link) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(t(e, "linkText") || UI.mehr) + " →</a></p>" : "";
      return '<li class="cw-event' + (e.bild ? " cw-event-mitbild" : "") + '"><time datetime="' + e.datum + '">' + fmt(e.datum) + "</time>" +
        (e.bild ? bild(e, "cw-event-bild", t(e, "titel")) : "") +
        "<div>" + (e.badge ? '<span class="cw-neu">' + esc(t(e, "badge")) + "</span> " : "") + "<strong>" + esc(t(e, "titel")) + "</strong><span>" + esc(t(e, "zeit")) + " · " + esc(wo) + "</span><p>" + esc(t(e, "text")) + "</p>" + link + "</div></li>";
    }).join("") : "<li>" + UI.folgen + "</li>";
  }

  function finder(el) {
    el.innerHTML = '<div class="cw-finder-q">' + UI.ziele.map(z => '<button data-z="' + z[0] + '">' + esc(z[1]) + "</button>").join("") + '</div><div class="cw-finder-a" aria-live="polite"></div>';
    const out = el.querySelector(".cw-finder-a");
    el.querySelectorAll(".cw-finder-q button").forEach(b => b.addEventListener("click", () => {
      el.querySelectorAll(".cw-finder-q button").forEach(x => x.classList.toggle("on", x === b));
      out.innerHTML = '<p class="cw-finder-intro">' + UI.passt + '</p><div class="cw-grid">' + KURSE.filter(k => (k.fuer || []).includes(b.dataset.z)).map(karte).join("") + "</div>";
    }));
  }

  function news() {
    const n = S.news;
    if (!n || !n.aktiv || document.querySelector(".cw-news")) return;
    let link = n.link || "";
    if (link.startsWith("standorte")) link = SEITE.standorte + link.slice("standorte.html".length);
    else if (EN && link && !/^(https?:|\/|#)/.test(link) && !S.seiten) link = "../" + link;
    const bar = document.createElement("div");
    bar.className = "cw-news cw-root";
    bar.innerHTML = '<span class="cw-news-label">' + esc(n.label) + "</span><span>" + esc(t(n, "text")) + "</span>" +
      (link ? '<a href="' + esc(link) + '">' + esc(t(n, "linkText")) + " →</a>" : "");
    const head = document.querySelector(".site-head");
    const seite = document.querySelector("[data-cw-seite]");          // Squarespace: direkt über dem Seiteninhalt (unter dem Header)
    const sqsMain = document.querySelector("main#page, #page, main");
    if (head) head.insertAdjacentElement("afterend", bar);
    else if (seite) seite.insertAdjacentElement("beforebegin", bar);
    else if (sqsMain) sqsMain.prepend(bar);
    else document.body.prepend(bar);
  }


  // Kacheln mit „Popup-Seite“ (z. B. Über uns: Team, Jobs, Studios): <section class="cw-pop" id="team" hidden> wird
  // über einen Link auf #team als eigene Vollbild-Seite geöffnet. Zurück-Button, Esc und Browser-Zurück schließen sie.
  function popups() {
    const pops = [...document.querySelectorAll(".cw-pop")];
    if (!pops.length) return;
    const layer = document.createElement("div");
    layer.className = "cw-root cw-layer"; layer.hidden = true;
    layer.setAttribute("role", "dialog"); layer.setAttribute("aria-modal", "true");
    layer.innerHTML = '<div class="cw-layer-bar"><button type="button" class="cw-layer-zu">← ' + (EN ? "Back" : "Zurück") + '</button></div><div class="cw-layer-inhalt"></div>' +
      '<p class="cw-layer-ig"><a href="' + esc(S.instagram) + '" target="_blank" rel="noopener">Instagram @corewerkstatt</a></p>';
    const inhalt = layer.querySelector(".cw-layer-inhalt");
    pops.forEach(p => inhalt.appendChild(p));
    document.body.appendChild(layer);
    let perKlick = false;
    const zeigen = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      let ziel = null;
      try { ziel = id ? layer.querySelector("#" + CSS.escape(id)) : null; } catch (e) {}
      const pop = ziel && ziel.closest(".cw-pop");
      pops.forEach(p => p.hidden = p !== pop);
      layer.hidden = !pop;
      document.documentElement.classList.toggle("cw-layer-offen", !!pop);
      if (!pop) { perKlick = false; return; }
      layer.scrollTop = 0;
      if (ziel !== pop) setTimeout(() => { layer.scrollTop = ziel.offsetTop - 70; }, 60);
      layer.querySelector(".cw-layer-zu").focus({ preventScroll: true });
    };
    const zu = () => {
      if (perKlick) history.back();
      else { history.replaceState(null, "", location.pathname + location.search); zeigen(); }
    };
    layer.querySelector(".cw-layer-zu").addEventListener("click", zu);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !layer.hidden) zu(); });
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      const id = a.getAttribute("href").slice(1);
      if (!id || !layer.querySelector("#" + CSS.escape(id))) return;
      a.addEventListener("click", e => { e.preventDefault(); perKlick = true; history.pushState(null, "", "#" + id); zeigen(); });
    });
    window.addEventListener("popstate", zeigen);
    window.addEventListener("hashchange", zeigen);
    zeigen();
    return true;
  }

  function fill() {
    // Ganze Seiten aus seiten.js: <div class="cw-root" data-cw-seite="kurse"></div>
    // Seitenadresse gewinnt: /neu-kurse, /kurse, /en/kurse … → passende Seite. So reicht auf jeder
    // Squarespace-Seite derselbe Code-Block; data-cw-seite gilt nur, wenn die Adresse unbekannt ist.
    const SLUG = {"":"start","start":"start","home":"start","kurse":"kurse","stundenplan":"stundenplan",
      "stundenplan-und-buchung":"stundenplan","standorte":"standorte","mama-baby":"mama-baby","ausbildung":"ausbildung",
      "events":"events","retreats-and-events":"events","about":"about","ueber-uns":"about","team":"team","jobs":"jobs",
      "faq":"faq","faqs":"faq","preise":"preise","kontakt":"kontakt","contact":"kontakt"};
    const pfad = location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
    const en = /^en\//.test(pfad);
    const slug = pfad.replace(/^en\//, "").replace(/^neu-/, "");
    const ausAdresse = (/^(https?|file):$/.test(location.protocol) && !/\.html?$/.test(pfad) && slug in SLUG)
      ? ((en && window.CW_SEITEN && CW_SEITEN["en-" + SLUG[slug]]) ? "en-" + SLUG[slug] : SLUG[slug]) : null;
    document.querySelectorAll("[data-cw-seite]").forEach(el => {
      const html = (window.CW_SEITEN || {})[ausAdresse || el.dataset.cwSeite];
      if (html) el.innerHTML = html; else el.innerHTML = "<p style=\"padding:24px\">Seite „" + esc(el.dataset.cwSeite) + "“ nicht gefunden (seiten.js).</p>";
    });
    news();
    document.querySelectorAll("[data-s]").forEach(e => { const v = e.dataset.s.split(".").reduce((o, k) => o && o[k], S); if (v != null) e.textContent = v; });
    document.querySelectorAll("img[data-cw-src]").forEach(i => { i.src = bildUrl(i.dataset.cwSrc); });   // Bilder aus dem GitHub-Ordner
    document.querySelectorAll("a[data-href]").forEach(e => { if (S.links[e.dataset.href.replace("links.", "")]) e.href = S.links[e.dataset.href.replace("links.", "")]; });
    // Team
    document.querySelectorAll("[data-team]").forEach(el => {
      el.classList.add("cw-team");
      el.innerHTML = (window.TEAM || []).map(p =>
        '<figure class="cw-person">' + bild(p, "cw-person-bild", p.name) +
        "<figcaption><strong>" + esc(p.name) + "</strong>" + (p.rolle ? "<em>" + esc(t(p, "rolle")) + "</em>" : "") +
        "<span>" + esc(t(p, "kurse")) + "</span></figcaption></figure>").join("");
    });
    // Jobs
    document.querySelectorAll("[data-jobs]").forEach(el => {
      const J = window.JOBS; if (!J) return;
      const li = a => "<ul>" + (a || []).map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>";
      const mail = '<a class="cw-btn" href="mailto:' + esc(S.email) + '?subject=Bewerbung">Bewerbung per Mail an ' + esc(S.email) + "</a>";
      el.classList.add("cw-jobs");
      el.innerHTML = '<div class="cw-jobs-intro"><p class="lead">' + esc(J.intro) + "</p>" +
        "<h3>Offene Stellen (" + esc(J.offenArt) + ")</h3><p class=\"cw-jobs-tags\">" + J.offen.map(x => "<span>" + esc(x) + "</span>").join("") + "</p>" + mail + "</div>" +
        J.stellen.filter(s => s.aktiv !== false).map(s =>
          '<details class="cw-job"><summary><strong>' + esc(s.titel) + "</strong><span>" + esc(s.art) + "</span></summary>" +
          (s.text || []).map(p => "<p>" + esc(p) + "</p>").join("") +
          "<h4>Deine Aufgaben</h4>" + li(s.aufgaben) + "<h4>Das bringst du mit</h4>" + li(s.profil) + "<h4>Das erwartet dich</h4>" + li(s.angebot) +
          "<h4>Werde Teil unseres Teams!</h4>" + (s.schluss || []).map(p => "<p>" + esc(p) + "</p>").join("") + "<p>" + mail + "</p></details>").join("");
    });
    document.querySelectorAll("a[data-mail]").forEach(e => { e.href = "mailto:" + S.email; if (!e.textContent.trim()) e.textContent = S.email; });
    // Newsletter-Link: springt zum Squarespace-Newsletter-Feld im Footer und setzt den Cursor hinein
    document.querySelectorAll("a[data-newsletter]").forEach(e => e.addEventListener("click", ev => {
      const feld = document.querySelector('#footer-sections input[type="email"], .newsletter-form input[type="email"]');
      if (!feld) return;
      ev.preventDefault();
      feld.scrollIntoView({ block: "center" });
      feld.focus({ preventScroll: true });
    }));
    document.querySelectorAll("a[data-ig]").forEach(e => e.href = S.instagram);
    document.querySelectorAll("[data-gzw]").forEach(e => e.innerHTML = t(S, "gutZuWissen").map(x => "<li>" + esc(x) + "</li>").join(""));
    // Eversports einbetten: <iframe data-eversports> = Stundenplan, data-eversports="preise" / "gutscheine" = andere Widgets.
    // Das neue Eversports-Widget wird aus der ID im Link erzeugt (kein iframe). Lädt es nicht, wird nach 8 s der Link im Rahmen gezeigt.
    document.querySelectorAll("iframe[data-eversports]").forEach(f => {
      const link = S.links[f.getAttribute("data-eversports") || "stundenplan"] || S.links.stundenplan;
      const m = /\/org\/widget\/([0-9a-f-]{36})/.exec(link);
      if (S.links.neuesWidget === false || !m) { f.src = link; return; }
      const d = document.createElement("div");
      d.className = "eversports-widget mt";
      d.setAttribute("data-eversports-widget-id", m[1]);
      f.replaceWith(d);
      // Vorschau-Umgebungen (z. B. Claude-Artefakt, lokale Datei) blockieren Eversports – dort stattdessen einen Hinweis mit Link zeigen.
      const vorschau = location.protocol === "file:" || /claude|claudeusercontent/.test(location.hostname);
      setTimeout(() => {
        if (d.childElementCount) return;
        if (vorschau) {
          d.className = "cw-hinweisbox mt"; d.style.textAlign = "center"; d.style.padding = "48px 24px";
          d.innerHTML = "<p><strong>" + (EN ? "The live Eversports schedule appears here on the real website." : "Hier erscheint auf der echten Website der Live-Stundenplan von Eversports.") + "</strong><br>" +
            (EN ? "This preview blocks external widgets." : "Diese Vorschau blockiert externe Widgets.") + "</p>" +
            '<p><a class="cw-btn" href="' + esc(link) + '" target="_blank" rel="noopener">' + (EN ? "Open schedule on Eversports" : "Stundenplan bei Eversports öffnen") + "</a></p>";
        } else { f.src = link; d.replaceWith(f); }
      }, vorschau ? 2500 : 8000);
      if (!document.querySelector('script[src*="widget-static.eversports.io/loader.js"]')) {
        const sc = document.createElement("script");
        sc.type = "module"; sc.src = "https://widget-static.eversports.io/loader.js";
        document.body.appendChild(sc);
      }
    });
    document.querySelectorAll("[data-kurse]").forEach(kursListe);
    document.querySelectorAll("[data-kategorien]").forEach(kategorien);
    document.querySelectorAll("[data-gruppen]").forEach(kursGruppen);
    document.querySelectorAll("[data-standorte]").forEach(standorte);
    document.querySelectorAll("[data-standorte-mini]").forEach(standorteMini);
    document.querySelectorAll("[data-events]").forEach(events);
    document.querySelectorAll("[data-finder]").forEach(finder);
    const tg = document.querySelector(".cw-navtoggle");
    if (tg) { tg.addEventListener("click", () => document.body.classList.toggle("nav-open")); document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open"))); }
    document.querySelectorAll("[data-jahr]").forEach(e => e.textContent = new Date().getFullYear());
    const mitPopups = popups();
    if (location.hash && !(mitPopups && document.querySelector(".cw-layer:not([hidden])"))) { let target = null; try { target = document.querySelector(location.hash); } catch (e) {} if (target) setTimeout(() => target.scrollIntoView(), 50); }
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fill) : fill();
})();
