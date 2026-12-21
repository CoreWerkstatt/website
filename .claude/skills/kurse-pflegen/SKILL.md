---
name: kurse-pflegen
description: Kurse, Standorte, News-Leiste, Eversports-Links und Hinweise der CoreWerkstatt-Website (Squarespace) ändern. Nutzen, wenn Selina einen Kurs hinzufügen, ändern, ausblenden, übersetzen, ein Bild tauschen oder einen Link aktualisieren möchte.
---

# Kurse & Inhalte der CoreWerkstatt-Website pflegen (Squarespace)

Die Website läuft auf Squarespace. Kursliste, Kursfinder, Kurs-Kategorien, Standorte und die „New Opening“-Leiste
werden aber aus **einer Datei in diesem Ordner gelesen: `daten.js`**. Dieser Ordner liegt auf GitHub und wird über
GitHub Pages ausgeliefert. Squarespace lädt die Datei bei jedem Seitenaufruf. **Eine Änderung hier ist nach dem Push
in wenigen Minuten auf corewerkstatt.com sichtbar**, ohne dass jemand Squarespace öffnen muss.

`cw.js` und `cw.css` werden für Inhaltsänderungen **nicht** angefasst.

## Was wo gepflegt wird

| Inhalt | Wo |
|---|---|
| Kurse, Kategorien, Standorte, Team, Jobs, News-Leiste, Eversports-Links, „Gut zu wissen“ | `daten.js` (diese Skill) |
| Uhrzeiten, Buchungen, Preise, Karten, Abos | **Eversports** (nicht auf der Website) |
| Events & Retreats | Squarespace, Seite „Retreats & Events“ (nativ, wie bisher) |
| Fließtexte, Fotos von Seiten, Team, Über uns, Rechtliches | Squarespace-Editor |

## Ablauf

1. **Verstehen, was Selina will.** Fehlt Wichtiges (Kursname, Standort, Dauer), einmal gebündelt nachfragen.
2. **`daten.js` lesen** und den Abschnitt finden: `window.KURSE`, `window.KATEGORIEN`, `window.STANDORTE`, `window.TEAM` (Fotos in `bilder/team/`, Hochformat 4:5), `window.JOBS` (Stelle ausblenden mit `aktiv: false`), `window.STUDIO` (E-Mail, Instagram, Eversports-Links, `news`, „Gut zu wissen“).
3. **Ändern**, im Stil der vorhandenen Einträge:
   - Neuer Kurs: Eintrag kopieren. `id` klein, ohne Leerzeichen/Umlaute (z. B. `lagree-core`).
   - `kategorie` = ID aus `KATEGORIEN`, `standort` = Liste aus `STANDORTE`-IDs (z. B. `["bogenhausen"]`).
   - `intensitaet` 1 sanft, 2 mittel, 3 intensiv. `dauer` in Minuten. `fuer` (Kursfinder): `einstieg`, `kraft`, `intensiv`, `sanft`, `mama`.
   - `neu: true` zeigt „Neu“. Pausieren mit `aktiv: false` statt löschen.
   - **Immer auch Englisch pflegen** (`…_en`-Felder), natürlich übersetzt.
   - Tonalität: herzlich, Du-Ansprache, kurze Sätze, gern ein Hauch Englisch („Feelgood“). Keine Superlative ohne Grund.
   - News-Leiste: `STUDIO.news.aktiv: false` blendet sie aus.
   - Bild: Datei in `bilder/` legen (JPG, max. ca. 1600 px breit, unter 400 KB) und beim Kurs/Standort/Kategorie `bild: "bilder/name.jpg"` und `bildAlt: "…"` setzen.
4. **Prüfen**: `node -e "global.window={};require('./daten.js');console.log(window.KURSE.length+' Kurse ok')"`. Ohne Node: Selina `kurs-vorschau.html` öffnen lassen.
5. **Veröffentlichen**: committen („Kurse: Lagree Express ergänzt“) und pushen. Nach 1–10 Minuten live (Browser-Cache: ggf. neu laden).
6. **Kurz zusammenfassen**, was geändert wurde (2–4 Zeilen), inkl. Annahmen.

## Wichtig

- Termine immer in Eversports. Sagt Selina „Kurs X dienstags 18 Uhr“: Kurs hier anlegen/prüfen **und** an Eversports erinnern.
- Eversports-Links nie raten. Nur Links, die Selina gibt oder die schon in `daten.js` stehen.
- Der Instagram-Link (https://www.instagram.com/corewerkstatt/) muss auf jeder Seite bleiben.
- „Lagree“ ist eine geschützte Marke von Lagree Fitness; Bezeichnungen wie im Lizenzvertrag verwenden.
- Squarespace selbst ändert Claude nicht über diese Dateien. Für Änderungen im Squarespace-Editor beschreibt Claude Selina die Klicks.
