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
- Die festen Werklisten nach Änderungen an `werke.js` mit `python3 scripts/galerie_fallback.py --check` und `python3 scripts/arbeiten_karten.py --check` prüfen. Änderungen an ihrer Ausgabe gehören in diese Generatoren. Vor jedem Pull Request `python3 scripts/seiten_pruefen.py` ausführen (`noindex`, Canonicals, Sitemap, interne Links).
- Die Sichtbarkeit der Startseite und der statischen Galerie nach der inhaltlichen Freigabe gemeinsam prüfen: Indexierbarkeit, selbstreferenzierende Canonicals, Sitemap, dauerhaft auffindbarer HTML-Link zur Galerie, aussagekräftige Werkbeschriftungen und Alternativtexte. Die Künstlerin bestätigt Biografie, Werkdaten und offizielle Profile.
- Nach Veröffentlichung Google Search Console und Bing Webmaster Tools verifizieren, Sitemap und URL-Prüfung nutzen und die monatliche Suche nach Name, Werkgruppen und KI-Antworten dokumentieren. Zugriff für Suchcrawler in `robots.txt` und Cloudflare prüfen.

## Feste Grundsätze

- Nichts erfinden: Titel, Jahre, Technik, Biografie, E-Mail, Social-Profile und Domain kommen von Marc bzw. der Künstlerin. Fehlt etwas, bleibt `[[PLATZHALTER: …]]` stehen und wird unter `offene_punkte` in `portfolio.config.json` geführt.
- `<meta name="robots" content="noindex">` bleibt, solange Platzhalter auf der Seite stehen.
- Sichtbarer Text und `<title>`: **Pönisch**. URLs, Dateinamen, E-Mail-Adressen: **poenisch**.
- Die E-Mail-Adresse bleibt verschleiert (Nutzername und Domain getrennt, siehe `site/kontakt.js`).

## Projektstruktur

- `site/` ist das einzige Web-Root. Alles Öffentliche liegt dort: die Seiten `index.html` (nicht scrollbar), `rundgang.html`, `arbeiten.html`, `ueber-mich.html`, `kontakt.html`, `alle-werke.html`, die Skripte `seite.js`, `werkseite.js`, `arbeiten.js`, `rundgang.js`, `ueber-mich.js`, `kontakt.js`, dazu `werke.js`, `stil.css`, `werke.css`, `three/`, `schriften/`, `bilder/`, `robots.txt`, `sitemap.xml`, `llms.txt`. Nach Werkdatenänderungen `python3 scripts/galerie_fallback.py` und `python3 scripts/arbeiten_karten.py` ausführen.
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

- Alle Skripte mit `defer` laden, `werke.js` und `seite.js` vor dem Seitenskript (bzw. dem `type="module"`-Skript). `rundgang.html` lädt three.js als Modul und braucht einen Server.
- Galerie mit semantischem HTML rendern (`<figure>`, `<img>`, `<figcaption>`, bei Bedarf `<article>`), keine verschachtelten `<div>`-Konstrukte.
- Werktitel, Jahre und Kurzbeschreibungen stehen als lesbarer Text im DOM, nicht nur in Grafiken oder hinter mehreren Klicks.

## Bilder und `scripts/`

- Dateinamen (Vorgabe von Marc, 23.12.2026): `Nummer-Titel-Jahr`, z. B. `1-Paar-1999.webp`, ohne Angaben `5-ohne-Titel-u-Jahr.webp`. Gleicher Name in `site/bilder/`, `site/bilder/vorschau/` und `rohfotos/`.
- Nummern lückenlos und spaltenweise nach Position (dreispaltige Ansicht): Hochdruck, Tiefdruck, Stillleben, Portrait, Selbstportraits.
- Beschriftung überall: „Nummer · Titel, Jahr“ und „Breite x Höhe · Technik“, ohne „Hochdruck“/„Tiefdruck“ und „Handabzug“.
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

## Stand der Umsetzung (25.12.2026)

- Die Website besteht aus einer nicht scrollbaren Startseite und den Unterseiten „Rundgang“, „Arbeiten“, „Alle Werke“, „Über Mich“ und „Kontakt“. Sie wurde am 25.12.2026 aus `art-portfolio-playground` übernommen; der Stand davor ist als Tag `live-vor-relaunch-2026-12-25` gesichert.
- Die Domain `christiane-poenisch.de` ist in den Metadaten, `robots.txt` und `sitemap.xml` eingetragen. Social-Profile fehlen noch für `sameAs`.
- 58 Werke sind durchnummeriert: Hochdruck 1–15, Tiefdruck 16–32, Stillleben 33–46, Portrait 47–55, Selbstportraits 56–58.
- Nr. 5 und 15 (Hochdruck, ohne Titel u. Jahr) sind neu; ihre Maße sind geschätzt (ca. 60 x 90 cm).
- Die bestätigte Technik der Malerei ist Öl auf Papier. Die Werkbeschriftung verwendet „ohne Titel u. Jahr“. Die Maße sind geschätzt und mit „ca.“ eingetragen (Quelle: `docs/Geschätzte Maße - Malerei B x H.md`); die Bestätigung durch die Künstlerin steht aus.
- Unter der Hauptüberschrift der Startseite steht „Öl auf Papier, Hoch- und Tiefdruck aus Leipzig.“ (von Marc am 28.12.2026 gewählt, ersetzt das Warhol-Zitat).
- „Über Mich“ enthält den Text in der Ich-Form (von Marc am 25.12.2026 freigegeben), das Atelierfoto und drei Selbstportraits (Hochdruck, 2021, geschätzt ca. 35 x 50 cm; Rohfotos in `rohfotos/Druck/Hochdruck/Selbstportrait/`). Die Selbstportraits stehen in den Werklisten unter Hochdruck.
- Das Impressum nennt Marc Pönisch als Urheber der Website (Gestaltung und Umsetzung).
- Die geschätzten Maße („ca.“) und die übrigen Werkangaben bleiben nach Entscheidung von Marc (25.12.2026) so stehen. Die Tiefdruck-Technik von Nr. 20 und 21 (Radierung und Aquatinta) und Nr. 23 (Aquatinta) hat die Künstlerin am 28.12.2026 bestätigt.
- Die Website ist ein Portfolio, keine Verkaufsseite: Verkauf, Preise und Aufträge werden nirgends erwähnt (Marc, 28.12.2026).
- `noindex` ist seit der Freigabe durch Marc (23.12.2026) auf den Inhaltsseiten entfernt; Impressum, Datenschutz und `404.html` behalten es.
- Veröffentlichung: Cloudflare Workers mit `wrangler.jsonc` (nur `site/`, `html_handling: "none"`, deshalb Canonicals und Links immer mit `.html`). Regeln für Weiterleitungen und Header stehen in `site/_redirects` und `site/_headers`.
- `alle-werke.html` ist die einfache Übersicht aller 58 Werke, unter der Werkliste in „Arbeiten“ verlinkt und von `scripts/galerie_fallback.py` erzeugt.
