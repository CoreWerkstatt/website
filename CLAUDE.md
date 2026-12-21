# CoreWerkstatt – Website-Daten (Squarespace)

Dieser Ordner (GitHub-Repository, ausgeliefert über GitHub Pages) liefert die dynamischen Bausteine für corewerkstatt.com (Squarespace 7.1, Business-Tarif).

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
- Nach jeder Änderung: prüfen (node), committen, pushen, kurz zusammenfassen.
