# CoreWerkstatt – Website-Daten (Squarespace)

**Zuerst HANDBUCH.md lesen**: Aufbau, aktueller Stand, Umschalten/Rollback, typische Aufgaben, offene Punkte. ANLEITUNG.md ist veraltet (früherer Bauweg).

Dieser Ordner (GitHub-Repository, ausgeliefert über GitHub Pages) liefert die dynamischen Bausteine für corewerkstatt.com (Squarespace 7.1, Business-Tarif).

- `seiten.js`: Texte/Aufbau der ganzen Seiten (Start, Kurse, Standorte, Über uns …) als `window.CW_SEITEN`. Jede neue Squarespace-Seite enthält nur `<div class="cw-root" data-cw-seite="start">`; welche Seite erscheint, ergibt sich aus der Adresse (/kurse, /neu-kurse, /stundenplan-und-buchung, /faqs, /contact …, siehe `SLUG` in cw.js).
- `daten.js`: alle Inhalte (Kurse, Kategorien, Standorte, News-Leiste, Links). **Nur diese Datei für Inhalte ändern.** Skill: `kurse-pflegen`.
- `cw.js`: Darstellung (liest daten.js und füllt die Code-Blöcke in Squarespace). Nicht für Inhalte anfassen.
- `cw.css`: Design der Bausteine (wirkt nur in `.cw-root`).
- `bilder/`: Fotos für Kurse/Standorte/Kategorien.
- `squarespace/`: Code-Injektion und Code-Blöcke, die einmalig in Squarespace eingefügt wurden (Referenz, siehe ANLEITUNG.md).
- `kurs-vorschau.html`: lokale Kontrolle aller Kurse mit Fehlerwarnungen.

Regeln:
- Ansprache Selina: Deutsch, Du, freundlich, kurz.
- Stundenplan/Buchung/Preise laufen über Eversports; Events nativ in Squarespace.
- Instagram-Link muss auf jeder Seite bleiben (Header-Icon + Footer).
- Nach jeder Änderung: prüfen (`node -e "require('./daten.js')"` o. ä.), committen und **direkt auf `main` pushen** (kein Pull Request, kein neuer Branch), kurz zusammenfassen. GitHub Pages ist nach 1–2 Minuten aktuell; Selina soll danach die Seite neu laden.
- Squarespace lädt die Dateien über einen Lader in Einstellungen → Code einfügen → Footer (nur auf Seiten mit `.cw-root`). Adresse: https://corewerkstatt.github.io/website/
- Wenn sich am Stand etwas ändert (z. B. Umschalten erledigt, offener Punkt geklärt): HANDBUCH.md Abschnitt 2/6 aktualisieren und mitpushen. So bleibt das Wissen im Repo.
- Squarespace kann Claude aus claude.ai/code nicht bedienen: Selina dort Schritt für Schritt anleiten (Handbuch Abschnitt 4).
