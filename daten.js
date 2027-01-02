/* =====================================================================
   CoreWerkstatt – ALLE PFLEGBAREN INHALTE IN EINER DATEI
   ---------------------------------------------------------------------
   Hier änderst du Kurse, Standorte, Links und Events.
   Die Website liest diese Datei automatisch – am HTML musst du nichts ändern.

   Regeln:
   - Texte in "Anführungszeichen", Einträge mit Komma trennen.
   - Felder mit _en sind die englische Version (leer = deutscher Text wird gezeigt).
   - kategorie: eine ID aus KATEGORIEN · standort: Liste von IDs aus STANDORTE
   - intensitaet: 1 = sanft, 2 = mittel, 3 = intensiv
   - aktiv: false blendet einen Kurs aus, ohne ihn zu löschen.
   - bild: "bilder/datei.jpg" (optional) zeigt ein Foto statt Platzhalter; bildAlt = Bildbeschreibung.
   - Mit Claude: "Nutze den Skill kurse-pflegen und ..." sagen.
   ===================================================================== */

window.STUDIO = {
  name: "Die CoreWerkstatt",
  claim: "The Feelgood Movement",
  hashtag: "#letssweattogether",
  email: "info@corewerkstatt.com",
  instagram: "https://www.instagram.com/corewerkstatt/",
  maxTeilnehmende: 6,
  // Seiten-Adressen (nur für Squarespace nötig, z. B. { kurse: "/kurse", standorte: "/standorte" })
  // Adressen der Squarespace-Seiten (für Links aus den Bausteinen heraus)
  seiten: { kurse: "/kurse", standorte: "/standorte" },
  seiten_en: { kurse: "/en/kurse", standorte: "/en/standorte" },
  // Neuigkeiten-Leiste oben auf jeder Seite (aktiv: false blendet sie aus)
  news: {
    aktiv: true,
    label: "Soft Opening · Mid Jan 2027",
    text: "Studio 2 in Bogenhausen startet Mitte Januar 2027 mit Lagree. Stundenplan coming soon.",
    text_en: "Studio 2 in Bogenhausen starts mid January 2027 with Lagree. Schedule coming soon.",
    link: "standorte.html#standort-bogenhausen",
    linkText: "Studio entdecken",
    linkText_en: "Discover the studio"
  },
  // Eversports – Stundenplan, Buchung und Gutscheine
  links: {
    stundenplan: "https://www.eversports.de/org/widget/ab8431ab-9ef5-4148-bef2-d21676f3bba6?venueId=8989662f-3b1d-41f3-80a3-259c87507593",
    buchen: "https://www.eversports.de/org/widget/overview?companyId=4e23121d-d32e-47cf-963d-8b53a02dbe99",
    // Links aus Eversports → Einstellungen → Widgets → ⋮ → „Link teilen“ (Stand 21.12.2026)
    preise: "https://www.eversports.de/org/widget/a0137fab-5347-4dc3-aad1-7d09365c1f18?venueId=8989662f-3b1d-41f3-80a3-259c87507593",
    gutscheine: "https://www.eversports.de/org/widget/9c66d894-f004-482c-bad7-b9f56baec0a5?venueId=8989662f-3b1d-41f3-80a3-259c87507593",
    neuesWidget: true   // true = modernes Eversports-Widget statt Rahmen (empfohlen von Eversports)
  },
  gutZuWissen: [
    "Maximal 6 Personen pro Kurs – persönliche Korrekturen inklusive.",
    "Ein Stundenplan für beide Studios: Im Kursnamen steht „Studio 1“ (Denning) oder „Studio 2“ (Bogenhausen).",
    "Kurse dauern 60 Minuten, sofern nicht anders angegeben.",
    "Kostenlos stornieren bis 24 Stunden vor Kursbeginn.",
    "Bezahlung nur online über Eversports, keine Barzahlung.",
    "Reformer & Lagree nur mit Rutschsocken – gibt es auch im Studio.",
    "Babys bis ca. 7 Monate sind in vielen Kursen willkommen (bitte vorher kurz mailen)."
  ],
  gutZuWissen_en: [
    "Max. 6 people per class – personal corrections included.",
    "One schedule for both studios: the class name says “Studio 1” (Denning) or “Studio 2” (Bogenhausen).",
    "Classes last 60 minutes unless stated otherwise.",
    "Free cancellation up to 24 hours before class.",
    "Online payment via Eversports only, no cash.",
    "Grip socks required for Reformer & Lagree – available at the studio.",
    "Babies up to approx. 7 months welcome in many classes (please email us first)."
  ]
};

window.STANDORTE = [
  {
    id: "denning",
    studio: "Studio 1", studio_en: "Studio 1",   // so heißt der Standort im Eversports-Stundenplan (im Kursnamen)
    bild: "bilder/denning-studio.jpg", bildAlt: "Reformer-Studio der CoreWerkstatt in Denning",   // Foto: Marina Urban Fotografie
    name: "CoreWerkstatt Denning",
    kurz: "Unser Stammhaus: Reformer, Tower, Barre, Matte und Mama & Baby.",
    kurz_en: "Our home studio: Reformer, Tower, Barre, Mat and Mum & Baby.",
    adresse: "Ostpreußenstraße 9, 81927 München",
    anfahrt: "Bus bis Posener Platz, 2 Minuten zu Fuß. 3 Parkplätze vor dem Studio.",
    anfahrt_en: "Bus to Posener Platz, 2 min walk. 3 parking spots in front of the studio.",
    karte: "https://www.google.com/maps/dir/?api=1&destination=Ostpreu%C3%9Fenstra%C3%9Fe+9%2C+81927+M%C3%BCnchen",   // öffnet Google Maps mit Route (am Handy die Maps-App)
    stundenplan: "https://www.eversports.de/org/widget/ab8431ab-9ef5-4148-bef2-d21676f3bba6?venueId=8989662f-3b1d-41f3-80a3-259c87507593"
  },
  {
    id: "bogenhausen",
    studio: "Studio 2", studio_en: "Studio 2",
    // Platzhalter-Foto (Unsplash-Lizenz, Foto: Abigail Ybarra, unsplash.com/photos/q2DraZKW-qw) bis eigene Bilder da sind.
    // Durch eigenes Foto ersetzen, sobald vorhanden.
    bild: "bilder/lagree-miniformer-pro.jpg",   // Produktfoto Lagree Fitness, bis eigene Studiofotos da sind
    bildAlt: "Lagree Miniformer Pro", bildContain: true,
    name: "CoreWerkstatt Bogenhausen",
    neu: true,
    badge: "Soft Opening · Mid Jan 2027",
    demnaechst: ["mama"],   // Kategorien, die hier bald starten → Tag „… · coming soon“
    kurz: "Soft Opening Mitte Januar 2027: Lagree am Miniformer Pro, dazu Barre und Pilates Mat. Stundenplan und Mama & Baby: coming soon.",
    kurz_en: "Soft opening mid January 2027: Lagree on the Miniformer Pro, plus Barre and Pilates Mat. Schedule and Mum & Baby: coming soon.",
    adresse: "Ismaninger Straße 68, 81675 München",           // TODO: PLZ prüfen
    anfahrt: "Direkt an der Tramhaltestelle Holbeinstraße.",
    anfahrt_en: "Right at the Holbeinstraße tram stop.",
    karte: "https://www.google.com/maps/dir/?api=1&destination=Ismaninger+Stra%C3%9Fe+68%2C+M%C3%BCnchen",
    stundenplan: "https://www.eversports.de/org/widget/ab8431ab-9ef5-4148-bef2-d21676f3bba6?venueId=8989662f-3b1d-41f3-80a3-259c87507593" // ein gemeinsamer Stundenplan für beide Studios
  }
];

window.KATEGORIEN = [
  { id: "lagree",   name: "Lagree",      kurz: "Langsam. Intensiv. Effektiv.", kurz_en: "Slow. Intense. Effective.", neu: true },
  { id: "reformer", name: "Reformer",    kurz: "Pilates am Gerät",             kurz_en: "Pilates on the machine",
    // Kachel neben den Kursen auf /kurse. Neues Format: einfach in beide Listen eintragen. Kachel ausblenden: angebote löschen.
    angebote: {
      titel: "Unsere Reformer Angebote", titel_en: "Our Reformer classes", standort: ["denning"],
      liste: ["All Levels", "Jumpboard", "Legs & Core", "Zirkeltraining"], liste_en: ["All Levels", "Jumpboard", "Legs & Core", "Circuit Training"],
      schluss: "… uvm.", schluss_en: "… and many more."
    } },
  { id: "tower",    name: "Tower",       kurz: "Pilates am Tower",             kurz_en: "Pilates on the Tower" },
  { id: "barre",    name: "Barre",       kurz: "Ballett trifft Workout",       kurz_en: "Ballet meets workout" },
  { id: "mat",      name: "Pilates Mat", kurz: "Klassisch auf der Matte",      kurz_en: "Classic on the mat" },
  { id: "mama",     name: "Mama & Baby", name_en: "Mum & Baby", kurz: "Schwangerschaft & Rückbildung", kurz_en: "Pregnancy & postnatal" }
];

window.KURSE = [
  // ---------------- LAGREE (NEU, Studio 2 Bogenhausen) ----------------
  {
    id: "lagree", name: "Lagree", kategorie: "lagree", standort: ["bogenhausen"], neu: true,
    bild: "bilder/lagree-miniformer-pro.jpg", bildAlt: "Lagree Miniformer Pro", bildContain: true,   // Produktfoto Lagree Fitness (lagreeshop.com)
    kurz: "Langsam, kontrolliert, ohne Pause: das Ganzkörper-Workout am Miniformer Pro.",
    kurz_en: "Slow, controlled, no breaks: the full-body workout on the Miniformer Pro.",
    beschreibung: "Lagree ist das intensive Ganzkörpertraining aus den USA, und wir sind offizielles Lagree Studio. An unseren 6 Miniformer Pro bewegst du dich bewusst langsam und kontrolliert, ohne Pause von Übung zu Übung und ganz ohne Sprünge. So bleiben deine Muskeln die ganze Zeit unter Spannung und kommen schnell an ihre Grenze. In 60 Minuten trainierst du Kraft, Ausdauer, Core und Balance zugleich. Sweat and burn!",
    beschreibung_en: "Lagree is the intense full-body workout from the USA, and we are an official Lagree studio. On our 6 Miniformer Pro machines you move slowly and with control, with no rest between exercises and no jumping. Your muscles stay under tension the whole time and reach their limit fast. In 60 minutes you train strength, endurance, core and balance at once. Sweat and burn!",
    level: "Alle Level", level_en: "All levels", dauer: 60, intensitaet: 3,
    hinweis: "Rutschsocken sind verpflichtend. Im Studio kannst du welche kaufen, solltest du keine haben.", hinweis_en: "Grip socks are required. You can buy them at the studio if you don't have any.",
    fuer: ["kraft", "intensiv"], aktiv: true
  },
  // ---------------- REFORMER ----------------
  {
    id: "reformer-all-levels", name: "Reformer All Levels", kategorie: "reformer", standort: ["denning"],
    bild: "bilder/kurs-reformer.jpg", bildAlt: "Reformer-Geräte im Studio Denning",
    kurz: "Sanfte, kontrollierte Bewegungen am Reformer für Tiefenmuskulatur, Haltung und Flexibilität.",
    kurz_en: "Gentle, controlled movements on the Reformer for deep muscles, posture and flexibility.",
    beschreibung: "Der Reformer Kurs kombiniert sanfte, kontrollierte Bewegungen mit der Stärke des vielseitigen „Reformers“. Der Kurs stärkt die Tiefenmuskulatur, verbessert die Körperhaltung und fördert die Flexibilität – ideal für alle, die ein ausgewogenes, sanftes Training suchen. Wir bieten unterschiedliche Reformer Formate an – jede Trainerin unterrichtet unterschiedlich und hat ihren eigenen Fokus.",
    beschreibung_en: "The Reformer class combines gentle, controlled movements with the strength of the versatile Reformer. It strengthens your deep muscles, improves posture and promotes flexibility – ideal for anyone looking for balanced, gentle training. We offer different Reformer formats – every trainer teaches differently and has her own focus.",
    level: "Alle Level", level_en: "All levels", dauer: 60, intensitaet: 2,
    hinweis: "Rutschsocken sind verpflichtend. Im Studio kannst du welche kaufen, solltest du keine haben.", hinweis_en: "Grip socks are required. You can buy them at the studio if you don't have any.",
    fuer: ["einstieg", "sanft", "kraft"], aktiv: true
  },
  // ---------------- TOWER ----------------
  {
    id: "tower-signature", name: "Tower Signature", kategorie: "tower", standort: ["denning"], neu: true,
    // Bild aus der Eversports-Aktivität „Tower Signature“ (Produktfoto Vela Tower) – gern durch eigenes Studiofoto ersetzen
    bild: "bilder/kurs-tower.jpg", bildAlt: "Pilates Reformer mit Tower", bildContain: true,
    kurz: "Neu ab Januar 2027: Classical Pilates, elevated – Reformer mit Tower für mehr Dimensionen.",
    kurz_en: "New from January 2027: Classical Pilates, elevated – Reformer with Tower for more dimensions.",
    beschreibung: "Erlebe klassisches Pilates auf einem neuen Level. Der Tower erweitert den Reformer um einen vertikalen Rahmen mit einstellbaren Federn, Schlaufen und Stangen. So arbeitest du mit Widerständen aus verschiedenen Höhen und Richtungen – stehend, sitzend, liegend, auf oder neben dem Reformer. Im Mittelpunkt stehen Kraft, Balance, Flexibilität und Körperkontrolle: Du stärkst die Tiefenmuskulatur, förderst die Mobilität und schaffst Länge im ganzen Körper. Unsere Trainer:innen passen die Übungen an dein Level an; beim ersten Besuch erklären wir dir Reformer, Schlitten und Sicherheit in Ruhe. Da wir auch stehend auf dem Reformer trainieren, solltest du schwindelfrei sein. Startet ab Januar 2027 in Denning.",
    beschreibung_en: "Experience classical Pilates on a new level. The Tower extends the Reformer with a vertical frame of adjustable springs, straps and bars, so you work against resistance from different heights and directions – standing, seated, lying, on or next to the Reformer. The focus is on strength, balance, flexibility and body control: you strengthen your deep muscles, improve mobility and create length throughout the body. Our trainers adapt every exercise to your level, and on your first visit we take time to explain the Reformer, carriage and safety. As we also train standing on the Reformer, you should be free from vertigo. Starts January 2027 in Denning.",
    level: "Alle Levels", level_en: "All levels", dauer: 60, intensitaet: 2,
    hinweis: "Rutschsocken sind verpflichtend. Schwindelfreiheit erforderlich.", hinweis_en: "Grip socks are required. You should be free from vertigo.",
    fuer: [], aktiv: true
  },
  // ---------------- BARRE ----------------
  {
    id: "barre-fusion", name: "Barre Fusion", kategorie: "barre", standort: ["denning", "bogenhausen"],
    bild: "bilder/kurs-barre-fusion.jpg", bildAlt: "Barre Fusion an der Ballettstange",
    kurz: "Ballett, Pilates und funktionales Training an der Ballettstange.",
    kurz_en: "Ballet, Pilates and functional training at the barre.",
    beschreibung: "Barre Fusion ist ein dynamisches Ganzkörpertraining, das Elemente aus Ballett, Pilates und funktionalem Training kombiniert. Mit einer Ballettstange als Hilfsmittel konzentriert sich das Training auf präzise und kontrollierte Bewegungen. Ziel ist es, die Muskulatur zu straffen, die Körperhaltung zu verbessern und insbesondere die Core- und Beinmuskulatur zu stärken. Dieses Workout steigert auf elegante Weise Flexibilität und Kraft, und Vorkenntnisse im Ballett sind nicht erforderlich.",
    beschreibung_en: "Barre Fusion is a dynamic full-body workout combining elements of ballet, Pilates and functional training. Using a ballet barre for support, the focus is on precise, controlled movements. The aim is to tone your muscles, improve posture and especially strengthen your core and legs. This workout elegantly builds flexibility and strength – no ballet experience needed.",
    level: "Alle Level", level_en: "All levels", dauer: 60, intensitaet: 2,
    hinweis: "", hinweis_en: "",
    fuer: ["einstieg", "kraft"], aktiv: true
  },
  {
    id: "hiit-barre", name: "HIIT Barre Fusion", kategorie: "barre", standort: ["denning", "bogenhausen"],
    bild: "bilder/kurs-hiit-barre.jpg", bildAlt: "HIIT Barre Fusion im Studio",
    kurz: "Intensives Herz-Kreislauf-Training an der Barre Stange.",
    kurz_en: "Intense cardio training at the barre.",
    beschreibung: "HIIT Barre Fusion ist ein intensives Herz-Kreislauf Training an der Barre Stange. Wir verbinden die klassischen Barre Übungen mit Cardio Varianten.",
    beschreibung_en: "HIIT Barre Fusion is an intense cardio workout at the barre. We combine classic barre exercises with cardio variations.",
    level: "Sportliche Einsteiger:innen & Fortgeschrittene", level_en: "Fit beginners & advanced", dauer: 60, intensitaet: 3,
    hinweis: "", hinweis_en: "",
    fuer: ["intensiv"], aktiv: true
  },
  // ---------------- MAT ----------------
  {
    id: "pilates-mat", name: "Pilates Mat", kategorie: "mat", standort: ["denning", "bogenhausen"],
    bild: "bilder/kurs-pilates-mat.jpg", bildAlt: "Pilates auf der Matte",
    kurz: "Intensives Ganzkörpertraining nach den Prinzipien des klassischen Pilates.",
    kurz_en: "Intense full-body training based on classical Pilates.",
    beschreibung: "Pilates ist ein intensives Ganzkörpertraining, das dynamische und anspruchsvolle Bewegungen mit den Grundprinzipien des klassischen Pilates kombiniert. Es stärkt die Tiefenmuskulatur, verbessert Kraft, Ausdauer und Flexibilität und sorgt für eine definierte Silhouette. Durch schnellere Bewegungen und höhere Intensität wird der Core besonders gefordert, während das Training dennoch schonend für die Gelenke bleibt – ideal für sportliche Einsteiger und Fortgeschrittene.",
    beschreibung_en: "Pilates is an intense full-body workout that combines dynamic, challenging movements with the core principles of classical Pilates. It strengthens your deep muscles, improves strength, endurance and flexibility and gives you a defined silhouette. Faster movements and higher intensity really challenge your core, while the training stays easy on the joints – ideal for fit beginners and advanced.",
    level: "Sportliche Einsteiger:innen & Fortgeschrittene", level_en: "Fit beginners & advanced", dauer: 60, intensitaet: 2,
    hinweis: "", hinweis_en: "",
    fuer: ["kraft", "sanft"], aktiv: true
  },
  // ---------------- MAMA & BABY ----------------
  {
    id: "reforme-pila-baby", name: "ReforMe & PILA BABY", kategorie: "mama", standort: ["denning"],
    bild: "bilder/kurs-reforme-pila-baby.jpg", bildAlt: "Rückbildung am Reformer",
    kurz: "Rückbildung am Reformer – mit oder ohne Baby.",
    kurz_en: "Postnatal training on the Reformer – with or without baby.",
    beschreibung: "Der Reformer Rückbildungskurs ist fordernd, aber für jede machbar – gezieltes Training zur Unterstützung deiner Rückbildung. Dieser Kurs ist ideal für Mamas, die nach der Geburt ein effektives Training suchen, um ihren Körper sicher und stark zurück in Form zu bringen. Dieser Kurs ist mit und ohne Baby.",
    beschreibung_en: "The postnatal Reformer class is challenging but doable for every mum – targeted training to support your recovery after birth. It's ideal for mums looking for effective training to get their body back in shape safely and strong. You can join with or without your baby.",
    level: "Nach der Geburt", level_en: "Postnatal", dauer: 60, intensitaet: 2,
    hinweis: "Rutschsocken sind verpflichtend. Im Studio kannst du welche kaufen, solltest du keine haben.", hinweis_en: "Grip socks are required. You can buy them at the studio if you don't have any.",
    fuer: ["mama"], aktiv: true
  }
];

// Kommende Events (Vergangenes einfach löschen)
window.EVENTS = [
  // Platzhalter-Liste für „Retreats & Events“. datum = Starttag (JJJJ-MM-TT), bis = letzter Tag (Event bleibt bis dahin sichtbar).
  // standort: "denning"/"bogenhausen" ODER ort: freier Text für externe Orte. link/linkText optional, bild optional (bilder/events/).
  { datum: "2027-03-26", bis: "2027-03-28", badge: "Neu", badge_en: "New", titel: "Lagree Level 1 Zertifizierung", titel_en: "Lagree Level 1 certification", zeit: "26.–28.03.2027", zeit_en: "26–28 Mar 2027", standort: "bogenhausen",
    bild: "bilder/team/sarah-reimann.jpg", bildAlt: "Sarah Reimann, Lagree Master Trainer",
    text: "Drei Tage Ausbildung zur/zum zertifizierten Lagree-Trainer:in am Miniformer Pro mit Lagree Master Trainer Sarah Reimann (UK), in Studio 2. Voranmeldung per E-Mail an info@corewerkstatt.com, weitere Details folgen.",
    text_en: "Three-day training to become a certified Lagree trainer on the Miniformer Pro with Lagree Master Trainer Sarah Reimann (UK), at Studio 2. Pre-register by email to info@corewerkstatt.com, more details coming soon.",
    link: "mailto:info@corewerkstatt.com?subject=Voranmeldung%20Lagree%20Level%201%20Zertifizierung", linkText: "Jetzt voranmelden", linkText_en: "Pre-register now" },
  { datum: "2027-05-09", bis: "2027-05-13", titel: "Schwarz Gesundheitstage", titel_en: "Schwarz Health Days", zeit: "09.–13.05.2027 · 4 Nächte", zeit_en: "9–13 May 2027 · 4 nights", ort: "Alpenresort Schwarz, Mieming (Tirol)", ort_en: "Alpenresort Schwarz, Mieming (Tyrol)",
    bild: "bilder/events/selina-gesundheitstage.jpg", bildAlt: "Selina, Gründerin der CoreWerkstatt",
    text: "Selina ist als Gesundheitsexpertin bei den Gesundheitstagen im Alpenresort Schwarz dabei: Bewegung, Erholung und Gesundheitswissen in den Tiroler Bergen. Buchung direkt beim Hotel.",
    text_en: "Selina joins the Health Days at Alpenresort Schwarz as a health expert: movement, recovery and health know-how in the Tyrolean mountains. Book directly with the hotel.",
    link: "https://www.schwarz.at/zimmer-angebote/angebote/schwarz-gesundheitstage-4-uebernachtungen", linkText: "Zum Angebot", linkText_en: "View offer" },
  { datum: "2027-12-02", bis: "2027-12-05", titel: "Pilates Retreat mit Selina", titel_en: "Pilates retreat with Selina", zeit: "02.–05.12.2027 · 3 Nächte", zeit_en: "2–5 Dec 2027 · 3 nights", ort: "Alpenresort Schwarz, Mieming (Tirol)", ort_en: "Alpenresort Schwarz, Mieming (Tyrol)",
    // Bild von der Angebotsseite des Alpenresort Schwarz (schwarz.at), Nutzung mit dem Hotel abklären
    bild: "bilder/events/pilates-retreat-schwarz.jpg", bildAlt: "Selina in der Tür der CoreWerkstatt",
    text: "Drei Tage Pilates in den Bergen: Pilates Mat, Reformer und Aqua Fit mit Selina, dazu Power Walk und viel Zeit zum Durchatmen. Buchung direkt beim Hotel.",
    text_en: "Three days of Pilates in the mountains: Pilates Mat, Reformer and Aqua Fit with Selina, plus a power walk and plenty of time to breathe. Book directly with the hotel.",
    link: "https://www.schwarz.at/zimmer-angebote/angebote/pilates-retreat-mit-selina-schwaabe", linkText: "Zum Angebot", linkText_en: "View offer" }
];

// ---------------- TEAM (Seite „Über uns“) ----------------
// Reihenfolge = Anzeige. bild: Foto in bilder/team/ (Hochformat 4:5). Neue Person: Eintrag kopieren.
window.TEAM = [
  { name: "Selina", rolle: "Gründerin & Inhaberin", rolle_en: "Founder & owner", bild: "bilder/team/selina.jpg", kurse: "Barre Fusion, Barre Cardio, Pilates Mat, Reformer Pilates, Prä und Postnatal, Aqua Fit, ICG Cycling, Officially Lagree Level 1 Certified, Pilates Tower" },
  { name: "Caro", bild: "bilder/team/caro.jpg", kurse: "Dynamic Vinyasa Flow, Ballet Barre, Reformer, Pilates Mat" },
  { name: "Christina", bild: "bilder/team/christina.jpg", kurse: "Pilates Mat, Barre" },
  { name: "Marlena", bild: "bilder/team/marlena.jpg", kurse: "Ballett-Tänzerin, Pilates Mat, Barre" },
  { name: "Anna", bild: "bilder/team/anna.jpg", kurse: "PILA Baby, Pilates Mat, Reformer, Barre" },
  { name: "Bea", bild: "bilder/team/bea.jpg", kurse: "Yoga, Pilates Mat" },
  { name: "Alicia", bild: "bilder/team/alicia.jpg", kurse: "Reformer, Pilates Mat, Barre" },
  { name: "Stephi", bild: "bilder/team/stephi.jpg", kurse: "Barre, Reformer" },
  { name: "Samira", bild: "bilder/team/samira.jpg", kurse: "Functional Training, Studio Management" },
  { name: "Luisa", bild: "bilder/team/luisa.jpg", kurse: "Babymassage, Kindernotfallkurs, Beikostberatung, Trageberatung" },
  { name: "Sarah R.", bild: "bilder/team/sarah-r.jpg", kurse: "Reformer, Barre" },
  { name: "Sarah L.", bild: "bilder/team/sarah-l.jpg", kurse: "Reformer" },
  { name: "Lena", bild: "bilder/team/lena.jpg", kurse: "Reformer, Barre, Pilates Mat" },
  { name: "Jenny", bild: "bilder/team/jenny.jpg", kurse: "Pilates, Barre, Tanz, Reformer" },
  { name: "Chris", bild: "bilder/team/chris.jpg", kurse: "Reformer, Pilates Mat, Barre" },
  { name: "Ines", bild: "bilder/team/ines.jpg", kurse: "Reformer, Pilates Mat" },
  { name: "Naimi", bild: "bilder/team/naimi.jpg", kurse: "Barre Fusion, Pilates Mat" },
  { name: "Katja", bild: "bilder/team/katja.jpg", kurse: "Reformer" },
  { name: "Marie", bild: "bilder/team/marie.jpg", kurse: "Lagree" },
  { name: "Tabea", bild: "bilder/team/tabea.jpg", kurse: "Pilates Mat" },
  { name: "Jacqueline", bild: "bilder/team/jacqueline.jpg", kurse: "Pilates Mat" }
];

// ---------------- JOBS (Seite „Über uns“, Abschnitt #jobs) ----------------
// aktiv: false blendet eine Stelle aus. Bewerbung immer per Mail an STUDIO.email.
window.JOBS = {
  intro: "Du bist motiviert, höflich, hilfsbereit und freundlich? Verfügst über die entsprechenden Zertifizierungen? Dann freue ich mich über deine Bewerbung per Mail.",
  offen: ["Barre", "Pilates Mat", "Reformer/ Tower", "Lagree"],
  offenArt: "Minijob/ Midijob/ Werkstudent",
  stellen: [
    {
      titel: "Studiomanager (m/w/d) gesucht, München", aktiv: false,
      art: "Auf Minijob- oder Werkstudentenbasis | Flexible Arbeitszeiten",
      text: ["Du bist ein Organisationstalent, liebst den Kontakt mit Menschen und hast Lust, deine kreativen Ideen einzubringen? Du möchtest Verantwortung übernehmen und gemeinsam mit uns unsere beiden Studios weiterentwickeln? Dann suchen wir genau dich!",
             "Für die Organisation und das Management unserer beiden Studios suchen wir eine motivierte, zuverlässige und kreative Persönlichkeit, die uns mit Herz, Eigeninitiative und einem Blick fürs Detail im Studioalltag unterstützt."],
      aufgaben: ["Organisation und Koordination beider Studios", "Administrative Aufgaben und vorbereitende Buchhaltung", "Bearbeitung von E-Mails und Kundenanfragen", "Kundenbetreuung und Community Management", "Planung und Organisation von Events und Workshops", "Betreuung unserer Social-Media-Kanäle und Pflege der Website", "Betreuung und Koordination unseres Trainerteams", "Organisation und Planung der Stundenpläne", "Einbringen eigener Ideen zur Weiterentwicklung unserer Studios"],
      profil: ["Eine selbstständige, strukturierte und zuverlässige Arbeitsweise", "Verantwortungsbewusstsein und Vertrauenswürdigkeit", "Kreativität, Motivation und Eigeninitiative", "Freude am Umgang mit Menschen", "Organisationstalent und Kommunikationsstärke", "Affinität zu Social Media und digitalen Tools", "Begeisterung für Bewegung und Wohlbefinden"],
      angebot: ["Flexible Arbeitszeiten, die sich gut mit deinem Studium oder Alltag vereinbaren lassen", "Ein abwechslungsreicher Aufgabenbereich mit Eigenverantwortung", "Ein persönliches und wertschätzendes Arbeitsumfeld", "Raum für deine eigenen Ideen und kreative Entfaltung", "Die Möglichkeit, unsere Studios aktiv mitzugestalten und gemeinsam mit uns zu wachsen"],
      schluss: ["Wir suchen nicht einfach jemanden, der Aufgaben abarbeitet, sondern eine Persönlichkeit, die mitdenkt, mitgestaltet und unsere Vision mit uns lebt.", "Du fühlst dich angesprochen? Dann sende uns eine kurze Bewerbung mit ein paar Worten über dich, deinen bisherigen Erfahrungen und deiner Motivation.", "Wir freuen uns darauf, dich kennenzulernen!"]
    },
    {
      titel: "Trainer (m/w/d) gesucht", aktiv: true,
      art: "Auf Minijob- oder Midijobbasis | Flexible Arbeitszeiten",
      text: ["Du liebst Bewegung, möchtest Menschen begeistern und deine Leidenschaft für Training mit anderen teilen? Du unterrichtest mit Herz, Energie und einem hohen Qualitätsanspruch? Dann suchen wir genau dich!",
             "Für unsere beiden Studios suchen wir motivierte, zertifizierte Trainer, die unser Team bereichern und unseren Kunden ein besonderes Trainingserlebnis bieten. Wir suchen zertifizierte Trainer in folgenden Bereichen: Pilates Mat, Barre, Pilates Reformer & Tower, Lagree."],
      aufgaben: ["Eigenständige Planung und Durchführung hochwertiger Gruppenkurse", "Individuelle Betreuung und Motivation unserer Kunden", "Vermittlung einer korrekten und sicheren Übungsausführung", "Schaffung einer positiven, inspirierenden und wertschätzenden Trainingsatmosphäre", "Aktive Mitgestaltung unserer Studio-Community"],
      profil: ["Eine abgeschlossene, fundierte Trainerausbildung in mindestens einem der genannten Bereiche", "Leidenschaft für Bewegung, Gesundheit und Wohlbefinden", "Ein authentisches, offenes und sympathisches Auftreten", "Verantwortungsbewusstsein, Zuverlässigkeit und Teamgeist", "Ein Gespür für die individuellen Bedürfnisse unserer Kunden", "Motivation, dich persönlich und fachlich weiterzuentwickeln"],
      angebot: ["Flexible Arbeitszeiten auf Minijob- oder Midijobbasis", "Ein modernes und hochwertiges Studioumfeld", "Ein herzliches, motiviertes und wertschätzendes Team", "Raum für deine Persönlichkeit und deinen individuellen Unterrichtsstil", "Die Möglichkeit, gemeinsam mit uns zu wachsen und unsere Studios aktiv mitzugestalten"],
      schluss: ["Wir suchen Persönlichkeiten, die nicht nur unterrichten, sondern inspirieren. Die ihre Leidenschaft leben, Menschen verbinden und jeden Kurs zu einem besonderen Erlebnis machen.", "Du fühlst dich angesprochen? Dann sende uns deine Bewerbung mit ein paar Worten über dich, deinen Qualifikationen, bisherigen Erfahrungen und deiner zeitlichen Verfügbarkeit.", "Wir freuen uns darauf, dich kennenzulernen und gemeinsam mit dir Menschen in Bewegung zu bringen!"]
    }
  ]
};
