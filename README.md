# Art-Portfolio – Christiane Pönisch

Portfolio-Website „Malerei und Grafik“. Statisches HTML, CSS und JavaScript ohne Build-Schritt.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `site/` | die Website: Seiten `index.html`, `rundgang.html` (begehbare 3D-Galerie mit three.js aus `three/`), `arbeiten.html`, `ueber-mich.html`, `kontakt.html`, `alle-werke.html` (alle Werke auf einer Seite, ohne JavaScript); Skripte `seite.js` (Menü, Suche), `werkseite.js` (Werkansicht und Großansicht), `arbeiten.js`, `rundgang.js`, `ueber-mich.js`, `kontakt.js`; Werkdaten in `werke.js`; `stil.css`, `werke.css`, `bilder/`, `schriften/` |
| `portfolio.config.json` | alle Antworten, Werkgruppen, offene Punkte und die Zuordnung Bildnummer → Originalfoto |
| `scripts/` | Bildoptimierung, Erzeugen der festen Werklisten und Prüfung vor der Veröffentlichung |
| `rohfotos/` | Originalfotos, nur lokal (nicht in Git, **separat sichern**) |

## Website ansehen

```bash
python3 -m http.server -d site 8000
```

Dann <http://localhost:8000> öffnen. Der Rundgang braucht diesen Server, per Doppelklick geöffnet bleibt er leer.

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
4. Die Detailbilder nach `site/bilder/` und die Vorschauen nach `site/bilder/vorschau/` kopieren. Pro Werk denselben Basisnamen verwenden. Es gilt `Nummer-Titel-Jahr`, z. B. `1-Paar-1999`, ohne Angaben `5-ohne-Titel-u-Jahr` (Umlaute als ae, oe, ue). Das Rohfoto trägt denselben Namen. Neue Werke brauchen die nächste freie Nummer ihrer Position; dahinter liegende Werke werden neu nummeriert.
5. In `site/werke.js` die Nummer als `id`, die Spalte der dreispaltigen Ansicht als `spalte` (1–3), den Basisnamen als `dateiname` und die tatsächlichen Abmessungen von Detailbild und Vorschau eintragen. `detail_webp` bzw. `vorschau_webp` setzen, wenn WebP für die jeweilige Größe ausgeliefert werden soll. Die Zuordnung zum Rohfoto in `portfolio.config.json` unter `bilder.nummern` ergänzen.

6. Beide festen Werklisten (`alle-werke.html` und `arbeiten.html`) nach Änderungen an `werke.js` aktualisieren. Fehlende kleine Vorschaubilder in `bilder/klein/` entstehen dabei automatisch, dafür braucht es `cwebp` (`brew install webp`).
   ```bash
   python3 scripts/galerie_fallback.py && python3 scripts/arbeiten_karten.py
   ```
   Mit `--check` prüfen beide nur, ob die Listen aktuell sind. `python3 scripts/seiten_pruefen.py` kontrolliert `noindex`, Canonicals, Sitemap und interne Links; alle drei Prüfungen laufen auch in GitHub. Für das Ausliefern der Website ist kein Build-Schritt notwendig.

Titel, Jahr, Maße, Technik und motivbezogene Alternativtexte stehen in `site/werke.js`.

## Gestaltung

- Schriften, alle lokal in `site/schriften/`: Oswald für Überschriften und Schaltflächen, Newsreader für Texte, DM Mono für Werkangaben, Bodoni Moda für das Zitat auf der Startseite.
- Die Startseite füllt genau eine Bildschirmhöhe und scrollt nicht (Ausnahme: weniger als 620 px Höhe).
- Nummern laufen je Gruppe spaltenweise von oben nach unten, bezogen auf die dreispaltige Ansicht.
- Beschriftung: „Nummer · Titel, Jahr“, darunter „Breite x Höhe · Technik“.
- „Arbeiten“ zeigt die Werke in Reihen gleicher Höhe, auf schmalen Bildschirmen (bis 819 px) in zwei Spalten. Mobiles Menü bis 940 px.
- Großansicht immer unbeschnitten, bedienbar mit Pfeiltasten und Escape.
- Bei reduzierter Bewegung bleiben kurze Überblendungen und Farbrückmeldungen erhalten.
- Suchmaschinen sind zugelassen. Nur Impressum, Datenschutz und die Fehlerseite tragen `noindex`.
- Veröffentlicht wird über Cloudflare Workers (`wrangler.jsonc`), ausschließlich der Ordner `site/`. Adressen behalten die Endung `.html`.

Offene Inhalte stehen in `portfolio.config.json` unter `offene_punkte`.

Für Arbeiten mit einem KI-Agenten gibt es den global installierten Skill `art-portfolio`.
