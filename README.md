# Art-Portfolio – Christiane Pönisch

Portfolio-Website „Malerei und Grafik“. Statisches HTML, CSS und JavaScript ohne Build-Schritt.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `site/` | die Website (`index.html`, `stil.css`, `seite.js`, `werke.js`, `galerie-ohne-js.html`, `bilder/`) |
| `portfolio.config.json` | alle Antworten, Werkgruppen, offene Punkte und die Zuordnung Bildnummer → Originalfoto |
| `scripts/` | Bildoptimierung und Erzeugen der statischen Ersatzgalerie |
| `rohfotos/` | Originalfotos, nur lokal (nicht in Git, **separat sichern**) |

## Website ansehen

```bash
python3 -m http.server -d site 8000
```

Dann <http://localhost:8000> öffnen.

## Neue Werke ergänzen

1. Fotos in einen neuen Ordner unter `rohfotos/` legen, z. B. `rohfotos/neu/`.
2. Einmalig die Umgebung einrichten:
   ```bash
   python3 -m venv .venv
   .venv/bin/pip install -r scripts/requirements.txt
   ```
3. Detailbilder und Vorschauen mit denselben Einstellungen für Zuschnitt und Weißabgleich optimieren. Mit `--padding 0.0` entfällt der Außenrand.
   ```bash
   .venv/bin/python scripts/optimize_artworks.py rohfotos/neu /tmp/portfolio-neu
   .venv/bin/python scripts/optimize_artworks.py rohfotos/neu /tmp/portfolio-vorschau --max-edge 800 --max-kb 100
   ```
4. Die Detailbilder nach `site/bilder/` und die Vorschauen nach `site/bilder/vorschau/` kopieren. Pro Werk denselben Basisnamen verwenden. Mit Werktitel gilt `christiane-poenisch-werktitel-nummer`, andernfalls genügt die Werknummer.
5. In `site/werke.js` die ID, gegebenenfalls den Basisnamen als `dateiname` und die tatsächlichen Abmessungen von Detailbild und Vorschau eintragen. `detail_webp` bzw. `vorschau_webp` setzen, wenn WebP für die jeweilige Größe ausgeliefert werden soll. Die Zuordnung zum Rohfoto in `portfolio.config.json` unter `bilder.nummern` ergänzen.

6. Die JavaScript-unabhängige Ersatzgalerie nach Änderungen an `werke.js` aktualisieren:
   ```bash
   python3 scripts/galerie_fallback.py
   ```
   `python3 scripts/galerie_fallback.py --check` prüft, ob die Ersatzgalerie aktuell ist. Für das Ausliefern der Website ist kein Build-Schritt notwendig.

Titel, Jahr, Maße, Technik und motivbezogene Alternativtexte stehen in `site/werke.js`.

## Gestaltung

- Schrift: lokal eingebundene Source Serif 4 für Überschriften, serifenlose Systemschrift für die übrigen Texte.
- Werklisten: drei Spalten ab 900 px nutzbarer Breite, zwei ab 540 px, darunter eine. Mobiles Menü bis 760 px.
- Großansicht immer unbeschnitten, bedienbar mit Pfeiltasten und Escape.
- Bei reduzierter Bewegung bleiben kurze Überblendungen und Farbrückmeldungen erhalten.
- Suchmaschinen sind ausgeschlossen (`noindex`), solange Platzhalter enthalten sind.

Offene Inhalte stehen in `portfolio.config.json` unter `offene_punkte`.

Für Arbeiten mit einem KI-Agenten gibt es den global installierten Skill `art-portfolio`.
