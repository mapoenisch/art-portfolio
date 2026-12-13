# Art-Portfolio – Christiane Pönisch

Portfolio-Website „Malerei und Grafik“. Statisches HTML, CSS und JavaScript ohne Build-Schritt.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `site/` | die Website (`index.html`, `stil.css`, `seite.js`, `werke.js`, `bilder/`) |
| `portfolio.config.json` | alle Antworten, Werkgruppen, offene Punkte und die Zuordnung Bildnummer → Originalfoto |
| `scripts/` | Bildoptimierung für neue Werkfotos |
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
3. Optimieren (mit `--padding 0.0` ohne Außenrand):
   ```bash
   .venv/bin/python scripts/optimize_artworks.py rohfotos/neu /tmp/portfolio-neu
   ```
4. WebP und JPG mit der nächsten freien Nummer nach `site/bilder/` kopieren, Eintrag in `site/werke.js` ergänzen und die Zuordnung in `portfolio.config.json` (`bilder.nummern`) nachtragen.

Titel, Jahr, Maße und Technik stehen in `site/werke.js`.

## Gestaltung

- Schrift: lokale Systemschriften ohne Serifen.
- Werklisten: drei Spalten ab 900 px nutzbarer Breite, zwei ab 540 px, darunter eine. Mobiles Menü bis 760 px.
- Großansicht immer unbeschnitten, bedienbar mit Pfeiltasten und Escape.
- Bei reduzierter Bewegung entfallen die Übergänge.
- Suchmaschinen sind ausgeschlossen (`noindex`), solange Platzhalter enthalten sind.

Offene Inhalte stehen in `portfolio.config.json` unter `offene_punkte`.

Für Arbeiten mit einem KI-Agenten gibt es den global installierten Skill `art-portfolio`.
