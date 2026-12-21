# Go-Live-Checkliste – Art-Portfolio Christiane Pönisch

Stand: 20.12.2026
Grundlage: `AGENTS.md`, `portfolio.config.json`, alle Dateien unter `site/` und `scripts/`, das ausgefüllte Formular (`formular-mit-technik-ausgefuellt.pdf`), Git-Status und Bildmetadaten. Enthält die frühere Off-Page-Checkliste für Google-Sichtbarkeit und Bekanntheit.

Kurzfassung: Die Seite ist technisch lauffähig, `site/werke.js` ist für alle 30 Druckgrafiken mit Titel, Jahr, Maßen, Technik und sprechenden Dateinamen vollständig befüllt. Die 23 Malerei-Werke sind mit bestätigter Technik (Öl auf Papier), dem Hinweis „ohne Titel u. Jahr“ und dem Maße-Platzhalter eingebunden. `noindex` bleibt jedoch gesetzt, weil in der Malerei-Galerie und unter „Über Mich“ noch Angaben fehlen sowie Social-Profile offen sind und der Hosting-Abgleich sowie die Klärung einzelner Werkdetails ausstehen. Impressum und Datenschutzerklärung sind erstellt und verlinkt.

---

## 1. Inhaltliche Blocker (muss entschieden/geliefert werden)

### Werke und Werktitel

- [x] **Werkdaten aus dem Formular übernommen.** Alle 30 Arbeiten in `site/werke.js` haben jetzt Titel, Entstehungsjahr, Maße (`cm`) und Technikangaben; bei den Druckgrafiken stehen keine `[[PLATZHALTER: …]]` mehr.
- [ ] **Offene Werk-Details und Widersprüche klären:**
  - **Konkrete Tiefdruck-Technik fehlt bei 3 Werken** (bisher nur „Tiefdruck“): Nr. 4 (*Beobachterin*, 2012), Nr. 14 & Nr. 16 (*Dorf bleibt Dorf von Ina Müller*, 2022).
  - **Nr. 10 (`o.T.`):** Entscheiden, ob `o.T.` bleiben oder ein eigener Titel vergeben werden soll.
  - **Nr. 22 (*Karl-Heine-Kanal*):** Auf dem Druck steht `Am Kanal` / `7/2000`, auf dem Notizzettel `Karl-Heine-Kanal` / `2004`. Aktuell: `Karl-Heine-Kanal`, Jahr `2000` – Jahreszahl bestätigen.
  - **Nr. 23 (*Vejer por la tarde*):** Auf dem Druck steht `Vejer` / `2024`, auf dem Notizzettel `Vejer por la tarde` / `2025`. Aktuell: `Vejer por la tarde`, Jahr `2024` – Jahreszahl bestätigen.
  - **Nr. 31 (*Freunde - 2 Schafe*):** Druck/Motiv zeigen `2 Schafe`, Notizzettel sagt `drei Schafe`. Aktuell: `Freunde - 2 Schafe` – kurz abnicken.
  - **Doppelte Titel bei Varianten:** Nr. 3 & 7 (`Nice, 7:51`), Nr. 5 & 6 (`Siebeneichen`), Nr. 14 & 16 (`Dorf bleibt Dorf von Ina Müller`) – prüfen, ob unterscheidende Zusätze (z. B. `I`/`II` oder Farbvariante) gewünscht sind.
  - **Auflagen/Abzüge (optional):** Bei Nr. 12 (`3/6`), 15 (`3/11`), 17 (`EA`), 21 (`5/10, Handabzug`), 22 (`9/12, Handabzug`), 27 (`9/10, Handabzug`), 28 (`1/12, Handabzug`), 29 (`11/12`) und 30 (`5/10, Handabzug`) erfasst; bei den übrigen Werken bei Bedarf ergänzen.
- [x] **Malerei ergänzt.** 14 Stillleben (Nr. 33–44, 52–53) und 9 Portraits (Nr. 45–51, 54–55) sind eingebunden.
- [ ] **Werkangaben zur Malerei ergänzen.** Die Maße für alle 23 Werke folgen; „ohne Titel u. Jahr“ und Öl auf Papier sind bestätigt.
- [x] **Doppelte Werkansicht bereinigt.** Bei „Gasse in Vejer II“ bleibt Nr. 13 in der Galerie. Nr. 32 liegt als Original weiterhin in `rohfotos/`. Nr. 18 bleibt unbelegt und Foto `14.10.38` außerhalb der Auswahl.
- [x] **Bildzuordnung abgeglichen.** `bilder.nummern` entspricht den 53 Bildern der Galerie. Die zusätzliche Freigabeliste ist entfernt.

### Startseite und Über Mich

- [x] **Startseiten-Zitat ergänzt.** Das von Marc gelieferte Andy-Warhol-Zitat steht unter dem H1.
- [x] **Atelierfoto und Selbstportraits eingebunden.** Vier aufbereitete Fotos ersetzen den Porträt-Platzhalter unter „Über Mich“.
- [ ] **Biografie und künstlerischer Werdegang fehlen** (`[[PLATZHALTER: Biografie …]]`, `ueber.tonfall`/`eckdaten` offen).
- [x] **Hauptüberschrift festgelegt.** „Malerei und Grafik“ bleibt die H1. „Christiane Pönisch“ steht sichtbar im Kopf und zusammen mit dem Thema im Seitentitel.

### Kontakt und Recht

- [x] **Kontaktadressen eingebunden.** Beide bestätigten E-Mail-Adressen werden als Links aus getrennten HTML-Angaben erzeugt. Die Domain-Adresse wird nach Einrichtung von Cloudflare Email Routing an Gmail weitergeleitet.
- [ ] **Social-Media-Profile fehlen** (`kontakt.social: offen`).
- [x] **Impressum und Datenschutzerklärung erstellt.** Separate Unterseiten sind im Footer verlinkt. Die bestätigten Angaben zum nicht geschäftlichen Portfolio, Cloudflare Pages, Cloudflare Email Routing und Gmail sind berücksichtigt.
- [ ] **Datenschutz vor Veröffentlichung abgleichen.** Cloudflare-Auftragsverarbeitung, Aufbewahrung von Protokolldaten, tatsächlich eingesetzte Sicherheits- und Analysefunktionen sowie die Erreichbarkeit beider E-Mail-Adressen prüfen. Der Website-Code enthält keine Tracking- oder Analysedienste und keine extern eingebetteten Dienste.

---

## 2. SEO- und technische Deploy-Vorbereitung

- [x] **Domain festgelegt:** `christiane-poenisch.de`. DNS, Erreichbarkeit und E-Mail-Empfang werden separat beim Hosting geprüft.
- [x] **Meta-Beschreibung hinterlegt.** Sie fasst die Seite für Suchergebnisse zusammen; Google wählt das angezeigte Snippet.
- [x] **Canonical gesetzt:** `https://christiane-poenisch.de/` ist die bevorzugte absolute HTTPS-Adresse der Startseite.
- [x] **Open Graph gesetzt.** „Weststrand“ ist das Vorschaubild für geteilte Links.
- [x] **JSON-LD `Person`** mit `name`, `alternateName` und Website-Adresse hinterlegt. `sameAs` ergänzen, sobald Social-Profile vorliegen.
- [ ] **`noindex` erst ganz am Ende entfernen** (`<meta name="robots" content="noindex">` in `index.html`), wenn keine Platzhalter mehr existieren.
- [x] **`site/robots.txt` und `site/sitemap.xml`** angelegt. Die Startseite behält bis zur Freigabe `noindex`.
- [x] **Favicon und Touch-Icon** mit den Initialen CP eingebunden.
- [ ] **Umlaut-Regel prüfen:** sichtbar „Pönisch“, in URLs/Dateinamen/E-Mail „poenisch“.

### SEO-Optimizer-Prüfung (21.12.2026)

Der SEO Optimizer 2.4.1 ist für das Projekt einsatzbereit. Die einmalige HTML-Prüfung des lokalen Stands `550085f` dient als Ausgangswert für die spätere Freigabe. Die Werte hängen vom übergebenen Quelltext ab; Lighthouse, Live-Indexierung, Rankings und tatsächliche KI-Erwähnungen werden separat geprüft.

| Seite | Gesamt | SEO | Inhalt | Conversion | Barrierefreiheit | Technik |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `index.html` – Christiane Pönisch | 75 | 50 | 85 | 70 | 100 | 100 |
| `galerie-ohne-js.html` – Malerei und Grafik | 63 | 0 | 100 | 70 | 100 | 100 |

- [x] Startseitentitel (39 Zeichen), Meta-Beschreibung (152 Zeichen), Person-JSON-LD, Canonical und Open Graph geprüft. Das angegebene Vorschaubild existiert.
- [x] Statische Galerie mit 53 Werken geprüft. Alle 53 Bilder besitzen Alt-Text und Abmessungen. Die generierte Galerie ist aktuell (`python3 scripts/galerie_fallback.py --check`). Die lokale HTML-Link- und Dateiprüfung aller vier HTML-Seiten ergab keine fehlenden Ziele oder doppelten IDs.
- [ ] **Höchste Priorität:** Biografie und Werkdaten entsprechend den offenen Punkten in `portfolio.config.json` bestätigen. Erst nach inhaltlicher Freigabe `noindex` für Startseite und indexierbare Galerie entfernen. Der Generator setzt das Galerie-`noindex` derzeit fest.
- [ ] **Statische Galerie als Such-Landingpage:** Im Generator einen eindeutigen Titel (z. B. „Druckgrafik und Malerei von Christiane Pönisch“), eine individuelle Meta-Beschreibung, Canonical auf `https://christiane-poenisch.de/galerie-ohne-js.html` und passende Open-Graph-Daten ergänzen. Nach Freigabe die Galerie in die Sitemap aufnehmen. Der Link zur Galerie soll auch bei funktionierendem JavaScript zugänglich sein.
- [ ] **Künstlerinnenprofil:** Verifizierte Kurzbiografie mit künstlerischem Werdegang, Arbeitsweise, Techniken und belegten Stationen unter „Über Mich“ ergänzen. Name, Tätigkeit und Werkgruppen in natürlicher Sprache im initialen HTML darstellen. Offizielle Profile bei Verfügbarkeit über `Person.sameAs` verknüpfen, gegebenenfalls Porträt und Beschreibung in das Person-Markup aufnehmen.
- [ ] **Bildersuche:** Motivbezogene Alt-Texte, Werktitel, Technik und Werkdaten auch in der indexierbaren Galerie bereitstellen. Optional eine Bilder-Sitemap für die Werkbilder ergänzen. [Google-Bilder-Leitfaden](https://developers.google.com/search/docs/appearance/google-images/)
- [ ] **Freigabeprüfung wiederholen:** `seo:seo-audit` für Startseite und Galerie, `seo:technical-seo` für Canonicals, Robots, Sitemap und Links, `seo:ai-search-seo` für Quellenzugriff und Künstlerinnenprofil. Prüfergebnis anhand des Portfolio-Ziels bewerten (der generische Checker erwartet u. a. Verkaufs-CTAs, Bewertungen und Kontaktformulare).

---

## 3. Bilder und Performance

- [x] **Alle 30 Bilddateien sprechend benannt.** Alle Detailbilder in `site/bilder/` und Vorschauen in `site/bilder/vorschau/` tragen das Schema `christiane-poenisch-<werktitel>-<id>` (`.jpg` und `.webp`); `dateiname` in `site/werke.js` ist vollständig gepflegt.
- [x] **Vorschaubilder eingebunden.** Die Galerie lädt Bilder bis 800 px Kantenlänge. Die Großansicht lädt das Detailbild beim Öffnen.
- [x] **Detailbilder auf maximal 2000 px begrenzt.** Der Standard von `--max-edge` ist ebenfalls 2000 px.
- [x] **WebP überprüft.** Die Galerie bevorzugt in allen 30 Fällen das jeweils kleinere WebP. Die Summe aller WebP-Vorschauen liegt bei rund 2 MB. JPG bleibt als Ersatzformat verfügbar.
- [x] **Hero-Bild** vorerst in der vorhandenen Fassung mit 1328 × 747 px belassen.
- [x] **Herkunft des Hero-Fotos dokumentiert.** `startseite.foto` verweist auf das umbenannte Original `rohfotos/christiane-poenisch-startseite.jpeg`. `startseite.webbilder` nennt die beiden Website-Dateien.
- [x] **Bildattribute geprüft.** Vorschau und Detailansicht verwenden ihre jeweiligen Abmessungen sowie Alternativtexte mit Werktitel oder Werknummer. Die Galeriebilder laden verzögert.

---

## 4. Hosting, Google und Sichtbarkeit (Off-Page)

Diese Aufgaben erledigst du **außerhalb des Website-Codes** (Cloudflare, Google, soziale Netzwerke), damit das Portfolio unter dem Namen gefunden wird und an Relevanz gewinnt.

### Phase 1: Vorbereitung und Hosting (Cloudflare)

- [x] **Hauptdomain festgelegt:** `christiane-poenisch.de`.
  - *Optional:* Falls die Domain mit echtem `ö` noch frei und günstig ist, zusätzlich registrieren und unter **Rules → Redirect Rules** eine dauerhafte `301`-Weiterleitung auf die `oe`-Domain einrichten.
- [ ] **Cloudflare Pages Deployment einrichten:**
  - Git-Repository mit Cloudflare Pages verbinden.
  - **Build output directory** exakt auf `site` setzen (damit `rohfotos/`, `scripts/` und `portfolio.config.json` nicht öffentlich erreichbar sind).
  - SSL/TLS aktivieren und prüfen, dass die Seite sauber über `https://` erreichbar ist.
- [ ] **Bot-Zugriff in Cloudflare erlauben:** Unter **Security → Bots** prüfen, dass verifizierte Suchmaschinen-Bots (z. B. Googlebot) nicht durch einen zu strengen *Bot Fight Mode* blockiert werden.

### Phase 2: Google Search Console (sofort nach Go-Live)

- [ ] **Property anlegen:** Property-Typ **„Domain“** wählen (deckt alle Varianten mit/ohne `www` und `https` ab).
- [ ] **Inhaberschaft über Cloudflare bestätigen:** `TXT`-Verifizierungscode in Cloudflare unter **DNS → Records** als `TXT`-Eintrag mit Namen `@` anlegen (oder automatische Cloudflare-Verifizierung nutzen), dann in der Search Console bestätigen.
- [ ] **Sitemap einreichen:** Unter **„Sitemaps“** `sitemap.xml` eintragen und senden.
- [ ] **Indexierung anstoßen:** Startseiten-URL in der **„URL-Prüfung“** eingeben und **„Indexierung beantragen“**.

### Bing und KI-Suchmaschinen (zusätzlich zu Google)

- [ ] **Bing Webmaster Tools:** Domain verifizieren (bei vorhandener Google-Property optional aus Search Console importieren), die Sitemap einreichen und die Indexierung der Startseite und Galerie prüfen. [Bing-Verifizierung](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
- [ ] **Suchcrawler in Cloudflare prüfen:** Googlebot, Bingbot, OAI-SearchBot für ChatGPT Search und PerplexityBot dürfen öffentliche Suchseiten und zugehörige Medien abrufen. `robots.txt` erlaubt derzeit bereits alle Crawler. [OpenAI-Crawler](https://developers.openai.com/api/docs/bots) · [Perplexity-Crawler](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)
- [ ] **Training-Crawler gesondert klären:** Die Künstlerin entscheidet über den Zugriff für GPTBot und andere Trainingscrawler. OpenAI erlaubt eine getrennte Steuerung von Such- und Trainingszugriff. [OpenAI-Crawler](https://developers.openai.com/api/docs/bots)
- [ ] **Zitierfähige Quellen:** Bestätigte biografische Angaben, Werktitel, Werkgruppen, Materialien und Techniken direkt in HTML anbieten. Vorhandene glaubwürdige Ausstellungs-, Kultur- oder Künstlerprofile mit dem Portfolio verlinken. [Google-Leitfaden für generative KI-Suche](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [ ] **Monatliche Erfolgskontrolle:** In Search Console und Bing Impressionen, Klicks, Suchanfragen, indexierte Seiten und Bildersuche prüfen. KI-Suchanfragen jeweils mehrmals in frischen Chats mit Websuche durchführen (ChatGPT, Copilot, Perplexity). Je Durchlauf Datum, Anfrage, Erwähnung, Quellenlink und Richtigkeit festhalten. Suchmaschinen und KI-Antworten entscheiden über die tatsächliche Aufnahme.

Erste Suchanfragen für den Start (als Hypothesen, ohne Suchvolumendaten):

| Suchanfrage | Ziel |
| --- | --- |
| Christiane Pönisch / Christiane Poenisch | Startseite, Identität |
| Christiane Pönisch Malerei und Grafik | Startseite, Tätigkeit |
| Christiane Pönisch Druckgrafik | Galerie, Hochdruck/Tiefdruck |
| Christiane Pönisch Stillleben / Portraits | Galerie, Malerei |
| Wer ist Christiane Pönisch und wo kann ich ihre Werke ansehen? | KI-Antwort mit Quellenlink und korrekter Kurzbeschreibung |
| Welche Mal- und Drucktechniken nutzt Christiane Pönisch? | KI-Antwort mit belegten Informationen |

### Phase 3: Digitale Identität verknüpfen (Vertrauenssignale für Google)

- [ ] **Social-Media- und Berufsprofile aktualisieren:** Website-Link in der Bio/Kontaktinfo aller aktiven Profile (LinkedIn, Xing, Instagram, GitHub, Behance, ArtStation, Dribbble, Mastodon …) und vollständigen Namen mit `ö` einheitlich schreiben.
- [ ] **Branchenverzeichnisse und Kreativ-Plattformen:** Website in relevanten Künstler-, Designer- oder Entwicklerverzeichnissen hinterlegen, falls freiberuflich gearbeitet oder ausgestellt wird.
- [ ] **E-Mail-Signatur anpassen:** Portfolio-Link in private und geschäftliche Signatur aufnehmen.

### Phase 4: Bekanntheit steigern und Backlinks sammeln (langfristig)

- [ ] **Erwähnungen bei Projekten und Kollaborationen anfragen:** Bei Ausstellungen, Artikeln, Kunden/Partnern um Namensnennung mit direktem Link bitten.
- [ ] **Eigene Inhalte teilen:** Launch und neue Werk-Updates auf sozialen Kanälen posten.
- [ ] **Google-Suche regelmäßig prüfen (nach ca. 3–14 Tagen):** `site:deine-domain-mit-oe.de` testen, Namen einmal mit `ö` und einmal mit `oe` im Inkognito-Fenster suchen, in der Search Console unter **„Leistung“** die Suchbegriffe beobachten.

---

## 5. Qualitätssicherung und Aufräumen

- [ ] **Lighthouse-Lauf** (Performance, Accessibility, Best Practices, SEO) nach Fertigstellung; Ziel 90–100.
- [ ] **Mobile/Desktop testen:** Menü, Werkgruppen-Umschaltung, Lightbox mit Pfeiltasten/Escape, reduzierte Bewegung. Die Streuliste wird per JS absolut positioniert; ein ResizeObserver setzt dabei die Höhe – auf echten Geräten gegenprüfen.
- [ ] **`.DS_Store` und Arbeitsdateien prüfen/aufräumen:** `.DS_Store` (bereits in `.gitignore`) im Projektwurzelverzeichnis löschen und entscheiden, ob `formular-mit-technik-ausgefuellt.pdf` archiviert, committet oder entfernt wird (liegt außerhalb von `site/` und wird nicht mitdeployt).
- [ ] **`AGENTS.md` „Stand der Umsetzung“ vor Go-Live finalisieren** und **`CLAUDE.md` inhaltsgleich halten** (beide Dateien sind am 19.12.2026 aktualisiert und identisch).
- [ ] **`portfolio.config.json` `offene_punkte`** vollständig abarbeiten und danach leeren.
- [ ] **`rohfotos/` separat sichern:** 28 MB Originale sind nur lokal und bewusst nicht in Git (README weist darauf hin). Ohne Backup droht Datenverlust.

---

## 6. Was schon gut ist

- Struktur, Registrierung und Navigation funktionieren; `lang="de"`, Titel mit „ö“, `noindex` ist korrekt gesetzt.
- Alle 30 Druckgrafiken in `site/werke.js` haben vollständige Titel, Jahre, Maße und Technikangaben sowie sprechende Dateinamen (`christiane-poenisch-…`); für die 23 Malerei-Werke folgen die Maße. Die Beschriftung „ohne Titel u. Jahr“ und die Technik Öl auf Papier sind bestätigt.
- Semantisches HTML (`figure`/`figcaption`), Lightbox, Tastaturbedienung und `prefers-reduced-motion` sind umgesetzt.
- Git ist sauber: keine `rohfotos`, keine `.venv`, kein `.DS_Store` getrackt; die letzten Commits dokumentieren die Design- und Doku-Schritte.

---

## 7. Empfohlene Reihenfolge

1. Offene Werk-Details klären (konkrete Tiefdruck-Technik für Nr. 4, 14, 16 sowie Rückfragen zu Nr. 10, 22, 23, 31) und die Werkangaben der Malerei ergänzen.
2. Biografie und Social-Profile einpflegen. Die erstellten Rechtstexte mit der tatsächlichen Hosting- und E-Mail-Konfiguration abgleichen.
3. Finale Umlaut- und Link-Prüfung, `noindex` entfernen und Lighthouse prüfen.
4. Cloudflare Pages deployen, Search Console einrichten.
5. Social-Profile verknüpfen und Sitemap einreichen.
