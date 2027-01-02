# Handbuch: Website der CoreWerkstatt

Stand 21.12.2026. Dieses Handbuch ist die **eine** Quelle für alles rund um die Website. Selinas Claude liest es (über CLAUDE.md) und kann damit ohne frühere Gespräche weiterarbeiten. Ältere Anleitungen (ANLEITUNG.md, Block-Dateien in `squarespace/bloecke/`) beschreiben einen früheren Bauweg und sind nur noch Referenz.

## 1. So ist die Website gebaut

| Teil | Wo | Wer ändert es |
|---|---|---|
| Domain, Menü, Kopf/Fuß, Impressum, Datenschutz, AGB, Newsletter, Gutscheine-Seite | Squarespace (corewerkstatt.com, Version 7.1, Business-Tarif) | Selina in Squarespace |
| Design + Inhalte der neuen Seiten (Start, Kurse, Stundenplan, Standorte, Mama & Baby, Ausbildung, Events, Über uns, Team, Jobs, FAQ, Preise, Kontakt) | GitHub-Repo `corewerkstatt/website`, ausgeliefert über https://corewerkstatt.github.io/website/ | Selina per Chat mit Claude (claude.ai/code, Repo corewerkstatt/website) |
| Stundenplan, Buchung, Preise, Karten, Gutscheine | Eversports (Widgets sind eingebettet) | Selina in Eversports |

**Wie das zusammenspielt:** Jede neue Squarespace-Seite enthält nur einen Code-Block mit
`<div class="cw-root" data-cw-seite="start"></div>`.
In Squarespace unter **Website → Benutzerdefinierter Code → Code einfügen → Footer** steht ein kleiner Lader (`squarespace/code-injection-footer.html`). Er lädt `cw.css`, `daten.js`, `seiten.js` und `cw.js` von GitHub Pages, aber **nur auf Seiten mit `.cw-root`**. Alte Seiten bleiben unberührt.
`cw.js` erkennt an der Adresse, welche Seite gezeigt wird (`/kurse`, `/neu-kurse`, `/stundenplan-und-buchung`, `/faqs`, `/contact` …, Liste `SLUG` in cw.js). Deshalb ist der Code-Block auf allen Seiten identisch.

**Dateien im Repo**
- `daten.js`: Kurse, Kategorien, Standorte, Team, Jobs, Events, New-Opening-Leiste, Eversports-Links. Hier passieren fast alle Änderungen.
- `seiten.js`: Aufbau und feste Texte der Seiten (`window.CW_SEITEN`, ein Eintrag je Seite: start, kurse, stundenplan, standorte, mama-baby, ausbildung, events, about, team, jobs, faq, preise, kontakt, en-kurse, en-standorte).
- `cw.js`: Logik (nur bei Fehlern/neuen Funktionen anfassen). `cw.css`: Design, wirkt nur in `.cw-root`.
- `bilder/`: alle Fotos. Neue Bilder hierher, Pfad in daten.js eintragen.
- `kurs-vorschau.html`: lokale Kontrolle aller Kurse.

**Änderung → live:** Claude ändert die Datei, pusht direkt auf `main`, GitHub Pages ist nach 1–2 Minuten aktuell. Squarespace lädt die Dateien mit einem Zeitstempel, der sich alle 5 Minuten ändert: spätestens nach ca. 5–7 Minuten sehen alle Besucher die Änderung (Selina: Seite mit Cmd+Shift+R neu laden).

## 2. Stand am 21.12.2026: live

- **Die neue Website ist live** (umgeschaltet am 21.12.2026 um 18:35). Besucher von corewerkstatt.com sehen die neuen Seiten.
- **Hauptmenü:** Kurse · Stundenplan · Standorte · Mama & Baby · Ausbildung · Events · Über uns · Kontakt.
- Die neuen Seiten haben die echten Adressen (ohne „neu-“, z. B. `/kurse`, `/stundenplan-und-buchung`, `/standorte`, `/mama-baby`, `/ausbildung`, `/retreats-and-events`, `/about`, `/contact`). Die neue Startseite ist als Startseite eingerichtet.
- **Alte Seiten** liegen unverlinkt mit Endung „-alt“ (z. B. `/kurse-alt`, `/about-alt`, „Home alt“). Nicht löschen, sie sind die Rückfallebene (Abschnitt 4, Rollback).
- Der Lader im Footer-Code ist aktiv. Header-Code enthält nur den alten kleinen `<style>`-Block (unverändert lassen).

## 3. Sicherungen

1. Squarespace-Kopie „Die CoreWerkstatt (Kopie)“ (onion-coral-9b5l.squarespace.com). Achtung: Testsite, läuft am **04.01.2027** ab.
2. Sicherungsordner `1-sicherung-alte-website` im Übergabe-Paket (41 Seiten als HTML/Text, 123 Bilder).
3. Beim Umschalten bleiben alle alten Seiten erhalten (Endung `-alt`, unverlinkt). Nichts löschen.

## 4. Umschalten auf die neue Website (einmalig, ca. 30–45 Min.)

> **Erledigt am 21.12.2026, 18:35.** Dieser Abschnitt ist nur noch Referenz: Er zeigt, welche Seite wohin umbenannt wurde, und wird für einen **Rollback** gebraucht (siehe unten). Nicht erneut ausführen.

Ruhige Zeit wählen (abends). Squarespace: **Website → Seiten**. Seiten-Einstellungen = Zahnrad neben dem Seitennamen → „URL-Slug“.

**Schritt A: alte Seiten umbenennen** (Slug + Titel mit „alt“):
| Alte Seite | neuer Slug |
|---|---|
| Kurse | `kurse-alt` |
| Stundenplan und Buchung | `stundenplan-und-buchung-alt` |
| Preise | `preise-alt` |
| About | `about-alt` |
| Team | `team-alt` |
| Jobs | `jobs-alt` |
| Ausbildung | `ausbildung-alt` |
| FAQs | `faqs-alt` |
| Contact | `contact-alt` |
| Retreats & Events (alte Event-Sammlung) | `retreats-and-events-alt` |
(Gibt es schon eine Seite `/standorte` oder `/mama-baby`, ebenso mit `-alt`.)

**Schritt B: neue Seiten bekommen die echten Adressen** (Slug ohne „neu-“, Titel ohne „NEU“):
`neu-kurse → kurse`, `neu-stundenplan → stundenplan-und-buchung`, `neu-preise → preise`, `neu-about → about`, `neu-team → team`, `neu-jobs → jobs`, `neu-ausbildung → ausbildung`, `neu-faqs → faqs`, `neu-kontakt → contact`, `neu-standorte → standorte`, `neu-mama-baby → mama-baby`, `neu-events → retreats-and-events`.
Die alten Event-Unterseiten (Kindernotfallkurs, Mamazirkel …) liegen danach unter `/retreats-and-events-alt/…` und bleiben erhalten.

**Schritt C: Startseite:** „NEU Start“ → Zahnrad → **Als Startseite einrichten**, Titel „Home“. Die alte Home-Seite bleibt unverlinkt (Titel „Home alt“).

**Schritt D: Menü** (Hauptnavigation, per Ziehen): Kurse · Stundenplan (stundenplan-und-buchung) · Standorte · Mama & Baby · Ausbildung · Events (retreats-and-events) · Über uns (about). Team, Jobs, FAQ, Preise, Kontakt in den Footer oder als Unterpunkte von „Über uns“. Alle `-alt`-Seiten und alten Ordner nach „Nicht verlinkt“ ziehen (nicht löschen).

**Schritt E: Kopfzeile** (Seite bearbeiten → Header bearbeiten): Button „Jetzt buchen“ → `/stundenplan-und-buchung`. Instagram-Icon einschalten (Pflicht, @corewerkstatt). Die schwarze Ankündigungsleiste „Herzlich Willkommen…“ ausschalten (die New-Opening-Leiste übernimmt).

**Schritt F: Footer:** Instagram-Link (Pflicht), Impressum, Datenschutz, AGB, Newsletter-Block „Newsletter anmelden“ mit Datenschutz-Häkchen.

**Schritt G: prüfen:** corewerkstatt.com am Handy und Computer durchklicken: Start, Kurse, Stundenplan (Eversports lädt), Standorte („Route planen“ öffnet Google Maps), Jetzt buchen, Instagram.

**Rollback (falls etwas schiefgeht):** Slugs zurücktauschen (neue wieder `neu-…`, alte ohne `-alt`), alte Home wieder als Startseite, Menü zurückziehen. Notfalls Footer-Code leeren: dann verschwinden alle neuen Inhalte sofort.

Claude kann diese Schritte nur selbst klicken, wenn es Zugriff auf Selinas Browser hat (z. B. Claude-App mit „Claude in Chrome“ auf dem Mac). Claude in claude.ai/code (Cloud) kann Squarespace **nicht** bedienen, dort Selina Schritt für Schritt anleiten.

## 5. Typische Aufgaben (für Claude)

- Kurs ändern/neu/pausieren → `daten.js` (Skill `kurse-pflegen`). Termine/Preise nie hier, immer Eversports.
- Kachel „Unsere Reformer Angebote“ auf `/kurse` → `daten.js`, `KATEGORIEN` → Reformer → `angebote` (Listen `liste` und `liste_en`). Geht auch bei anderen Kategorien.
- Startseite (`seiten.js`, Eintrag `start`): Kopf mit Foto (`start-hero`), Lagree-Bereich (`lagree-neu`), Studio-2-Band (`studio2-band`, Soft Opening + Newsletter). Sobald der Stundenplan für Studio 2 online ist: „coming soon“ im Band, in `STUDIO.news` und bei `STANDORTE` → bogenhausen ersetzen.
- Link zum Newsletter: `<a data-newsletter href="#footer-sections">` springt zum Newsletter-Feld im Squarespace-Footer.
- New-Opening-Leiste → `daten.js` `STUDIO.news` (`aktiv: false` blendet aus).
- Team/Jobs/Events → `daten.js` (`TEAM`, `JOBS`, `EVENTS`).
- „Über uns“ (`/about`) zeigt oben drei Kacheln Team · Jobs · Studios. Ein Klick öffnet die jeweilige Unterseite als Vollbild-Popup im selben Code-Block (`<section class="cw-pop" id="team">` in seiten.js, Logik `popups()` in cw.js). Direktlinks gehen weiter: `/about#team`, `/about#jobs`, `/about#studios`, `/about#mieten`.
- „Ausbildung“ (`/ausbildung`) zeigt fünf Kacheln, die je ein Vollbild-Popup öffnen (gleiche Technik wie „Über uns“). Alles in seiten.js, Eintrag `ausbildung`. Termine und Preise stehen an bis zu drei Stellen: Kachel (`cw-kachel-chip`), Eckdaten (`cw-fakten`) und Aufklappfelder (`details`), immer alle zusammen ändern. Direktlinks: `/ausbildung#lagree`, `#reformer`, `#matte`, `#barre`, `#prae-postnatal`.
- Texte auf Seiten (Überschriften, FAQ, Kontakt) → `seiten.js`, Eintrag der Seite. HTML-Struktur und Klassen beibehalten.
- Neue Seite: in `seiten.js` neuen Schlüssel anlegen + in cw.js `SLUG` ergänzen; Selina legt in Squarespace eine Seite mit dem gleichen Code-Block an (Seite duplizieren und Slug ändern geht am schnellsten).
- Nach jeder Änderung: `node -e "global.window={};require('./daten.js');require('./seiten.js')"` o. ä. prüfen, committen, direkt auf `main` pushen, Selina kurz sagen, was sich ändert und dass es in ca. 5 Min. sichtbar ist.

## 6. Offene Punkte

- Bildrechte klären: Lagree-Miniformer-Foto, Vela-Tower-Foto (velareformer.com), Retreat-Bild von schwarz.at.
- Eigene Fotos von Studio 2 (Bogenhausen) und vom Tower, dann in `bilder/` tauschen.
- Eversports: Bei „Tower Signature“ „Studio 1“ im Kursnamen ergänzen (Standortkennung im gemeinsamen Stundenplan).
- Datenschutzerklärung ergänzen: GitHub Pages, Eversports-Widget, Google-Maps-Links. Cookie-Banner prüfen.
- Squarespace-Kopie läuft am 04.01.2027 ab (bei Bedarf vorher verlängern oder egal, Sicherungsordner existiert).

## 7. Eckdaten

Studio 1 Denning: Ostpreußenstraße 9, 81927 München (Reformer, Tower, Barre, Mat, Mama & Baby). Studio 2 Bogenhausen: Ismaninger Straße 68, 81675 München (Lagree am Miniformer Pro, Barre, Pilates Mat; Mama & Baby coming soon), Tram Holbeinstraße. info@corewerkstatt.com · Instagram @corewerkstatt · max. 6 Personen pro Kurs · Storno 24 h · keine Barzahlung.
