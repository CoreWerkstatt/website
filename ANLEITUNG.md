# CoreWerkstatt: Vorschlag 5 „Kursfinder“ in Squarespace einbauen

Gilt für corewerkstatt.com (Squarespace 7.1, Business-Tarif: Code-Injektion und Code-Blöcke sind enthalten).
Zeitaufwand einmalig ca. 2–3 Stunden. Danach pflegt Selina Kurse über Claude, ohne Squarespace zu öffnen.

**Tipp:** Erst auf einer versteckten Testseite ausprobieren (Seite anlegen, nicht in die Navigation, Passwort setzen), dann übernehmen.

## Prinzip

| Teil | Wo | Wer pflegt |
|---|---|---|
| Kurse, Kursfinder, Kategorien, Standorte, „New Opening“-Leiste | `daten.js` auf GitHub → Code-Blöcke in Squarespace | Selina mit Claude (Skill „kurse-pflegen“), live nach 1–10 Min. |
| Stundenplan, Buchung, Preise, Karten, Gutscheine | Eversports-Widgets (Links stehen in `daten.js`) | Selina in Eversports |
| Events & Retreats | Squarespace-Seite /retreats-and-events (wie bisher) | Selina in Squarespace |
| Texte, Fotos, Über uns, Team, Rechtliches | Squarespace-Editor | Selina in Squarespace |

## Schritt 1: GitHub einrichten (einmalig, ca. 15 Min.)

1. GitHub-Konto für die CoreWerkstatt anlegen (z. B. `corewerkstatt`), am besten mit info@ oder Selinas Adresse.
2. Neues **öffentliches** Repository `website` anlegen und den **Inhalt dieses Ordners** hochladen (alles außer `squarespace/` ist für die Website nötig; `squarespace/` darf als Referenz mit rein).
3. Repository → Settings → Pages → „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save.
4. Nach 1–2 Minuten ist die Adresse aktiv: `https://corewerkstatt.github.io/website/`. Test: `…/website/daten.js` im Browser öffnen, es muss Text erscheinen.
5. Selinas Claude mit diesem Repository verbinden. Dann gilt: Änderung → Push → live.

(Alternative ohne öffentliches Repo: Cloudflare Pages mit privatem Repo. Gleicher Ablauf, andere Adresse.)

## Schritt 2: Code-Injektion (einmalig)

Squarespace → **Website → Seiten → Benutzerdefinierter Code → Code-Injektion** (in älteren Menüs: Einstellungen → Erweitert → Code-Injektion).
Inhalt aus `squarespace/code-injection.html` einfügen, `BASIS` 3× durch die GitHub-Pages-Adresse ersetzen (ohne Schrägstrich am Ende).
Ab jetzt erscheint auf allen Seiten oben die „New Opening“-Leiste (abschaltbar in `daten.js`: `news.aktiv: false`).

## Schritt 3: Design-Grundlagen (Website-Stile)

- Farben: Olivgrau `#757263`, Blush `#E1CCBE`, Off-White `#FBF9F6` / `#ECEAE3`, Text `#2A2925`.
- Schriften: Die Bausteine übernehmen automatisch die Squarespace-Schriften für Überschriften und Fließtext. Für den Look aus dem Entwurf: Überschriften **Fraunces**, Text **Figtree** (beide in Squarespace wählbar). Wer die Wortmarke beibehalten will: Logo als Bild, Überschriften trotzdem Fraunces.
- Header: Menü Kurse · Stundenplan · Standorte · Mama & Baby · Ausbildung · Über uns, Sprachumschalter, **Instagram-Icon (Pflicht)**, Button „Jetzt buchen“ → `/stundenplan-und-buchung` (dort lädt der Eversports-Stundenplan, Kurs anklicken = buchen).
- Footer: Adressen beider Studios, E-Mail, **Instagram @corewerkstatt (Pflicht)**, Impressum, Datenschutz, AGB.

## Schritt 4: Seiten bauen

Code-Block einfügen: Bearbeiten → Block hinzufügen → **Code** → Inhalt der Datei aus `squarespace/bloecke/` einfügen → „Code-Snippet anzeigen“ AUS.
Jeder Block steht in einer eigenen Squarespace-Sektion (Hintergrund und Abstände über die Sektion einstellen).

### Startseite (/home)
1. Sektion: **Block 01** Begrüßung (Überschrift, Text, Buttons Stundenplan + Kurse). Optional rechts/hinter ein großes Foto (nativ).
2. Sektion: **Block 02** Schnellzugriff.
3. Sektion: **Block 03** Lagree-Teaser (oder nativ nachbauen: olive Sektion, Text, Button, Bild).
4. Sektion: **Block 04** Alle Kurse mit Filter.
5. Sektion (Hintergrund `#ECEAE3`): native Überschrift „Wo möchtest du trainieren?“ + kurzer Text + **Block 05** Standorte.
6. Sektion: **Block 09** Deine erste Stunde (oder nativer Akkordeon-Block).
7. Sektion: native Überschrift „Events & Retreats“ + nativer Block **Zusammenfassung** (Quelle: Retreats & Events, 3 Einträge).

### /kurse (bestehende Seite umbauen)
Native Sektion oben: „Welcher Kurs passt zu dir?“ + Text + Buttons „Zum Stundenplan“ (→ /stundenplan-und-buchung) und „Kurse ansehen“ (→ #kurse). Darunter **Block 07** (Kurse nach Kategorie, mit Sprungmarken `#kat-lagree`, `#kat-reformer` …).

### /stundenplan-und-buchung (bestehende Seite)
Bisherigen Eversports-Code ersetzen durch **Block 08** (Buttons, „Gut zu wissen“, Stundenplan-Widget).
Der Stundenplan erscheint als modernes Eversports-Widget (ohne iframe, gut am Handy). Lädt es einmal nicht, zeigt die Seite automatisch den Stundenplan-Link im Rahmen.

### /preise und /gutscheine (bestehende Seiten)
Bisherigen Eversports-Code ersetzen durch **Block 11** (Preise) bzw. **Block 12** (Gutscheine). Preise und Gutscheine pflegt Selina nur in Eversports.

### /team und /jobs (bestehende Seiten)
Inhalt ersetzen durch **Block 13** (Team mit Fotos) bzw. **Block 14** (Jobangebote). Beides wird ab dann in `daten.js` gepflegt.

### /retreats-and-events (bestehende Seite)
Alten Inhalt durch Code-Block `06-events.html` ersetzen (EN: `en/06-events.html`). Die Termine (Lagree Level 1 Zertifizierung, Schwarz Gesundheitstage, Pilates Retreat) stehen in `daten.js` unter `EVENTS`, mit Bild, Ort und Link zum Hotelangebot. Neue Events trägt Selinas Claude dort ein.

### /standorte (NEU)
Native Überschrift „Zwei Studios, ein Gefühl“ + Text, darunter **Block 05**. In die Navigation aufnehmen.

### Inhaltsseiten (Über uns, Studio mieten, FAQ, Preise, Mama & Baby, Kontakt, Ausbildung)
Fertige Vorlagen liegen in `squarespace/seiten/`. Texte stammen von der aktuellen Website und wurden ergänzt (zwei Studios, Lagree, Studio mieten). Am einfachsten: als Code-Block einfügen (CSS ist in cw.css) oder Texte nativ übernehmen. Bilder: bilder/studio/ (Marina Urban Fotografie, aus der aktuellen Website).

### Footer: Newsletter
Den nativen Squarespace-Block „Newsletter“ im Footer behalten bzw. einfügen, Button-Text „Newsletter anmelden“, Einwilligungs-Häkchen für die Datenschutzerklärung aktivieren.

### Impressum, Datenschutz, AGB
Bleiben als bestehende Squarespace-Seiten (/impressum, /datenschutz, /agbs) unverändert. Die Vorschau zeigt sie 1:1 kopiert (Stand 21.12.2026).

### Alle anderen Seiten
Bleiben nativ (FAQs, Ausbildung, Über uns, Team, Events, Rechtliches). Nur Farben/Schriften greifen automatisch.

## Schritt 5: Englisch

Squarespace hat keine echte Mehrsprachigkeit. Empfehlung: englische Seiten unter `/en/…` anlegen (`/en`, `/en/kurse`, `/en/standorte`, `/en/stundenplan-und-buchung`), in der Navigation ausblenden und über einen „EN“-Link im Header erreichbar machen. Dort die Blöcke aus `squarespace/bloecke/en/` verwenden: sie enthalten `data-cw-lang="en"` und zeigen automatisch die englischen Texte aus `daten.js`.

## Schritt 6: Prüfen vor dem Livegang

- Handy-Ansicht jeder Seite (Squarespace-Vorschau).
- Kursfinder klicken, Filter klicken, „Termine ansehen“ öffnet Eversports.
- Instagram-Link im Header und Footer.
- **Rechtliches:** Impressum gibt es schon (/impressum). Cookie-Banner aktivieren (Einstellungen → Cookies & Visitor Data) und die Datenschutzerklärung ergänzen um: GitHub Pages (Auslieferung der Website-Bausteine), Eversports-Widget, ggf. Google Fonts, Google Maps-Links.

## Was Claude für Selina danach übernimmt

„Füg den Kurs Lagree Core in Bogenhausen hinzu“, „Pausier HIIT Barre Fusion“, „Tausch das Bild vom Reformer-Kurs“, „Schalte die New-Opening-Leiste aus“ → Claude ändert `daten.js`, pusht, fertig. Termine immer in Eversports.

## Noch offen (Stand 21.12.2026)
- PLZ Bogenhausen (angenommen 81675).
- Eigene Fotos von Studio 2 und vom Tower (bis dahin Produktfotos von Lagree und Vela, Nutzung kurz bestätigen lassen).
- Eversports: ein gemeinsamer Stundenplan, Studio steht im Kursnamen („Studio 1“ Denning, „Studio 2“ Bogenhausen). Bei neuen Kursen wie „Tower Signature“ noch ergänzen.

## Text für die Squarespace-Seite /ausbildung (nativ einfügen)

**Neu: Lagree Level 1 Zertifizierung**
26.–28. März 2027 · Studio 2, Bogenhausen (Ismaninger Straße 68)
Werde zertifizierte:r Lagree-Trainer:in: drei Tage Ausbildung am Miniformer Pro mit Sarah Reimann, Lagree Master Trainer aus Großbritannien, direkt in unserem neuen Lagree-Studio. Weitere Details folgen. (Foto: bilder/team/sarah-reimann.jpg)
Voranmeldung per E-Mail an info@corewerkstatt.com (Button „Jetzt voranmelden“ → mailto:info@corewerkstatt.com?subject=Voranmeldung%20Lagree%20Level%201%20Zertifizierung)

**Barre Fusion Ausbildung** (Texte aus Eversports)
Frühjahr: Ausbildung 17./18.04.2027, Prüfung 24.04.2027 – https://www.eversports.de/org/activity/3bb878d2-8de5-419b-b433-6113b2f8a3a3
Herbst: Ausbildung 13./14.11.2027, Prüfung 20.11.2027 – https://www.eversports.de/org/activity/23d296dc-d040-460e-ad48-9c6ff34e6cf8
Max. 6 Teilnehmer:innen · Ausbilderinnen Caro und Selina · 850 € inkl. MwSt. · Anmeldung per Mail an info@corewerkstatt.com
