# Art-Portfolio – Christiane Pönisch

Statische Portfolio-Website „Malerei und Grafik“ (HTML, CSS, JavaScript, kein Build-Schritt).
Überblick und Befehle stehen in `README.md`.

```bash
python3 -m http.server -d site 8000
```

**Die Regeln unten (SEO-Checkliste) gelten erst, wenn der Designentwurf fertig ist und die Seite für den Deploy vorbereitet wird.** Vorher nicht umsetzen und Designarbeit nicht daran ausrichten.
Sie betreffen `site/`, `scripts/` und `portfolio.config.json`.
Ziel: Google und andere Suchmaschinen können die Inhalte gut auslesen.

## Feste Grundsätze

- Nichts erfinden: Titel, Jahre, Technik, Biografie, E-Mail, Social-Profile und Domain kommen von Marc bzw. der Künstlerin. Fehlt etwas, bleibt `[[PLATZHALTER: …]]` stehen und wird unter `offene_punkte` in `portfolio.config.json` geführt.
- `<meta name="robots" content="noindex">` bleibt, solange Platzhalter auf der Seite stehen.
- Sichtbarer Text und `<title>`: **Pönisch**. URLs, Dateinamen, E-Mail-Adressen: **poenisch**.
- Die E-Mail-Adresse bleibt verschleiert (Nutzername und Domain getrennt, siehe `site/seite.js`).

## Projektstruktur

- `site/` ist das einzige Web-Root. Alles Öffentliche liegt dort: `index.html`, `stil.css`, `seite.js`, `werke.js`, `bilder/`, `robots.txt`, `sitemap.xml`.
- `portfolio.config.json`, `scripts/` und `rohfotos/` bleiben außerhalb von `site/`.
- `rohfotos/` steht in `.gitignore`.

## `site/index.html`

- `<html lang="de">`.
- `<title>`: Name mit ö plus Tätigkeit, z. B. `Christiane Pönisch – Malerei und Grafik`.
- Meta-Description mit 140–160 Zeichen: wer sie ist und was man auf der Seite sieht.
- `<link rel="canonical">` auf die endgültige Domain.
- Open Graph: `og:title`, `og:description`, `og:image` (repräsentatives Bild aus `bilder/`), `og:url`.
- JSON-LD im `<head>`: `@type: "Person"`, `"name"` mit ö, `"alternateName"` mit oe, `"sameAs"` mit den Social-Profilen.
- `<h1>` mit dem Namen, eine kurze Vorstellung und die Kontaktmöglichkeit stehen fest im HTML und werden nicht erst durch JavaScript erzeugt.
- Canonical, `og:url` und `og:image` erst eintragen, wenn die Domain feststeht.

## JavaScript

- `werke.js` und `seite.js` mit `defer` laden.
- Galerie mit semantischem HTML rendern (`<figure>`, `<img>`, `<figcaption>`, bei Bedarf `<article>`), keine verschachtelten `<div>`-Konstrukte.
- Werktitel, Jahre und Kurzbeschreibungen stehen als lesbarer Text im DOM, nicht nur in Grafiken oder hinter mehreren Klicks.

## Bilder und `scripts/`

- Sprechende Dateinamen: `christiane-poenisch-werktitel-01.webp`, keine Namen wie `IMG_4829.jpg` oder `01.webp`.
- Format WebP (oder AVIF), Detailansicht maximal ca. 1600–2000 px, dazu kleinere Vorschaubilder für die Übersicht.
- Jedes `<img>` hat:
  - `alt` mit kurzer Beschreibung, möglichst mit Werktitel und Name,
  - `width` und `height`,
  - `loading="lazy"` unterhalb des Startbereichs, **nicht** beim ersten Hauptbild.

## Pflichtdateien in `site/`

Anlegen, sobald die Domain feststeht (`DOMAIN` ersetzen, `lastmod` auf das Änderungsdatum setzen).

`site/robots.txt`:

```text
User-agent: *
Allow: /
Sitemap: https://DOMAIN/sitemap.xml
```

`site/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://DOMAIN/</loc>
    <lastmod>JJJJ-MM-TT</lastmod>
  </url>
</urlset>
```

## Prüfung vor dem Upload

- Umlaute: ö im sichtbaren Text und `<title>`, oe in URLs, Dateinamen, E-Mail.
- Lighthouse (Chrome/Edge, `F12` → „Lighthouse“): Performance, Accessibility, Best Practices, SEO jeweils 90–100.
- Keine Platzhalter mehr, dann `noindex` entfernen.
- Impressum und Datenschutzerklärung leicht erreichbar im Footer (nötig bei geschäftlicher Nutzung, z. B. Aufträge, Verkäufe, Werbung).

## Stand der Umsetzung (13.12.2026)

Noch offen; erst in der Deploy-Vorbereitung und auf Auftrag umsetzen:

- `<h1>` lautet „Malerei und Grafik“ statt des Namens.
- Meta-Description, Canonical, Open Graph, JSON-LD, `robots.txt` und `sitemap.xml` fehlen.
- Bilder heißen nach Nummern (`1.webp`), Vorschaubilder fehlen. Sprechende Namen brauchen die Werktitel; `werke.js` und `seite.js` bauen die Pfade aus der `id` und müssen mitgeändert werden.
- `scripts/optimize_artworks.py` nutzt als maximale Kantenlänge 2400 px (Option `--max-edge`).

Beim Erledigen den Punkt hier streichen und `AGENTS.md` gleich mitändern: beide Dateien sind inhaltsgleich.
