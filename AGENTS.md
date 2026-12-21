# Art-Portfolio – Christiane Pönisch

**Projektweite Regel:** `AGENTS.md` und `CLAUDE.md` müssen immer denselben Inhalt haben. Übernimm jede Änderung im selben Arbeitsschritt in beide Dateien und prüfe vor Abschluss mit `diff -u AGENTS.md CLAUDE.md`, dass sie identisch sind.

Statische Portfolio-Website „Malerei und Grafik“ (HTML, CSS, JavaScript, kein Build-Schritt).
Überblick und Befehle stehen in `README.md`.

```bash
python3 -m http.server -d site 8000
```

**Die Regeln unten (SEO-Checkliste) gelten erst, wenn der Designentwurf fertig ist und die Seite für den Deploy vorbereitet wird.** Vorher nicht umsetzen und Designarbeit nicht daran ausrichten.
Sie betreffen `site/`, `scripts/` und `portfolio.config.json`.
Ziel: Google und andere Suchmaschinen können die Inhalte gut auslesen.

## SEO-Workflow bei der Deploy-Vorbereitung

Ziel ist die Auffindbarkeit für „Christiane Pönisch“/„Christiane Poenisch“, die Werkgruppen und Suchanfragen zu Malerei und Druckgrafik in Google, Google Bilder und KI-Suchmaschinen (ChatGPT Search, Bing/Copilot und Perplexity). Ausgangsmarkt ist der deutschsprachige Suchraum.

- Den Einstieg über `seo:seo` (SEO Optimizer) nutzen, falls der Plugin-Skill verfügbar ist. `seo:seo-audit` prüft das HTML der Startseite und der statischen Galerie; `seo:technical-seo` prüft die Veröffentlichungseinstellungen; `seo:ai-search-seo` die Auffindbarkeit und zitierfähigen Künstlerinnen- und Werkdaten. Bei Bedarf `seo:meta-tags` und `seo:schema-markup` für konkrete Änderungen einsetzen.
- Die Prüfergebnisse, Prioritäten und Freigabeaufgaben in `go-live-checkliste.md` pflegen. Die statische Galerie nach Änderungen an `werke.js` mit `python3 scripts/galerie_fallback.py --check` prüfen. Änderungen an ihrer Ausgabe gehören in den Generator `scripts/galerie_fallback.py`.
- Die Sichtbarkeit der Startseite und der statischen Galerie nach der inhaltlichen Freigabe gemeinsam prüfen: Indexierbarkeit, selbstreferenzierende Canonicals, Sitemap, dauerhaft auffindbarer HTML-Link zur Galerie, aussagekräftige Werkbeschriftungen und Alternativtexte. Die Künstlerin bestätigt Biografie, Werkdaten und offizielle Profile.
- Nach Veröffentlichung Google Search Console und Bing Webmaster Tools verifizieren, Sitemap und URL-Prüfung nutzen und die monatliche Suche nach Name, Werkgruppen und KI-Antworten dokumentieren. Zugriff für Suchcrawler in `robots.txt` und Cloudflare prüfen.

## Feste Grundsätze

- Nichts erfinden: Titel, Jahre, Technik, Biografie, E-Mail, Social-Profile und Domain kommen von Marc bzw. der Künstlerin. Fehlt etwas, bleibt `[[PLATZHALTER: …]]` stehen und wird unter `offene_punkte` in `portfolio.config.json` geführt.
- `<meta name="robots" content="noindex">` bleibt, solange Platzhalter auf der Seite stehen.
- Sichtbarer Text und `<title>`: **Pönisch**. URLs, Dateinamen, E-Mail-Adressen: **poenisch**.
- Die E-Mail-Adresse bleibt verschleiert (Nutzername und Domain getrennt, siehe `site/seite.js`).

## Projektstruktur

- `site/` ist das einzige Web-Root. Alles Öffentliche liegt dort: `index.html`, `stil.css`, `seite.js`, `werke.js`, `galerie-ohne-js.html`, `bilder/`, `robots.txt`, `sitemap.xml`. Die statische Ersatzgalerie nach Werkdatenänderungen mit `python3 scripts/galerie_fallback.py` aktualisieren.
- `portfolio.config.json`, `scripts/` und `rohfotos/` bleiben außerhalb von `site/`.
- `rohfotos/` steht in `.gitignore`.

## `site/index.html`

- `<html lang="de">`.
- `<title>`: Name mit ö plus Tätigkeit, z. B. `Christiane Pönisch – Malerei und Grafik`.
- Meta-Description mit 140–160 Zeichen: wer sie ist und was man auf der Seite sieht.
- `<link rel="canonical">` auf die endgültige Domain.
- Open Graph: `og:title`, `og:description`, `og:image` (repräsentatives Bild aus `bilder/`), `og:url`.
- JSON-LD im `<head>`: `@type: "Person"`, `"name"` mit ö, `"alternateName"` mit oe, `"sameAs"` mit den Social-Profilen.
- `<h1>` „Malerei und Grafik“ und der Name „Christiane Pönisch“ in der Kopfzeile stehen fest im HTML. Die Kontaktadresse wird aus getrennten Angaben im HTML zusammengesetzt.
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
- Anbieterkennzeichnung nach § 18 MStV und ggf. § 5 DDG sowie Datenschutzhinweise zur tatsächlichen Datenverarbeitung vor Veröffentlichung klären und im Footer leicht erreichbar machen.

## Stand der Umsetzung (20.12.2026)

- Die Domain `christiane-poenisch.de` ist in den Metadaten, `robots.txt` und `sitemap.xml` eingetragen. Social-Profile fehlen noch für `sameAs`.
- Alle 30 Druckgrafiken in `site/werke.js` haben Titel, Entstehungsjahr, Maße, Technikangaben und motivbezogene Alternativtexte; alle Detail- und Vorschaubilder unter `site/bilder/` tragen sprechende Namen (`christiane-poenisch-<werktitel>-<id>`).
- Malerei ist mit 14 Stillleben (Nr. 33–44, 52–53) und 9 Portraits (Nr. 45–51, 54–55) samt Vorschau- und Detailbildern eingebunden. Die bestätigte Technik ist Öl auf Papier. Die Werkbeschriftung verwendet „ohne Titel u. Jahr“. Die Maße folgen und werden bis dahin als Platzhalter angezeigt.
- Das Startseiten-Zitat von Andy Warhol ist unter der Hauptüberschrift eingebunden.
- Unter „Über Mich“ sind das Atelierfoto und drei farbige Selbstportraits eingebunden.
- Noch offen sind die konkrete Tiefdruck-Technik für Nr. 4, 14 und 16 sowie einzelne Rückfragen zu den Werkdaten (Nr. 10, 22, 23, 31), außerdem Werkangaben zur Malerei, Biografie, die Rechtstexte und die abschließende Prüfung vor der Veröffentlichung. `noindex` bleibt bis dahin gesetzt.
