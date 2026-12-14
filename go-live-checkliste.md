# Go-Live-Checkliste – Art-Portfolio Christiane Pönisch

Stand: 14.12.2026
Grundlage: `AGENTS.md`, `portfolio.config.json`, alle Dateien unter `site/` und `scripts/`, Git-Status und Bildmetadaten. Enthält die frühere Off-Page-Checkliste für Google-Sichtbarkeit und Bekanntheit.

Kurzfassung: Die Seite ist technisch lauffähig, aber noch voller Platzhalter und mit `noindex` ausgestattet. Die Domain `christiane-poenisch.de` ist festgelegt und die lokalen SEO-Dateien sind vorbereitet. Vor der Veröffentlichung fehlen Inhalte, die Rechtstexte und der Hosting-Abgleich.

---

## 1. Inhaltliche Blocker (muss entschieden/geliefert werden)

### Werke und Werktitel

- [ ] **Werkdaten vervollständigen.** In `site/werke.js` stehen 16 Werktitel, 21 Entstehungsjahre und 5 genaue Holzschnittangaben. Offen sind 14 Titel, 9 Jahre, sämtliche Maße und genauere Technikangaben für 25 Werke. Nr. 29 ist nach der Beschriftung auf dem Druck erfasst. Der Titel von Nr. 30 ist offen. Bei Werk 12 steht „3/6“ im Titelfeld. Die Angabe wirkt wie eine Auflagennummer und ist noch zu bestätigen.
- [ ] **Malerei ergänzen.** Der Filter ist ausgeblendet, bis Werke für diese Gruppe vorliegen.
- [x] **Doppelte Werkansicht bereinigt.** Bei „Gasse in Vejer II“ bleibt Nr. 13 in der Galerie. Nr. 32 liegt als Original weiterhin in `rohfotos/`. Nr. 18 bleibt unbelegt und Foto `14.10.38` außerhalb der Auswahl.
- [x] **Bildzuordnung abgeglichen.** `bilder.nummern` entspricht den 30 Bildern der Galerie. Die zusätzliche Freigabeliste ist entfernt.

### Startseite und Über

- [ ] **Zitat fehlt** (`[[PLATZHALTER: Zitat]]` unter dem H1); `startseite.text_inhalt` steht auf „offen“.
- [ ] **Porträt fehlt** (`[[PLATZHALTER: Porträt]]`, `ueber.portraet_datei: offen`).
- [ ] **Biografie und künstlerischer Werdegang fehlen** (`[[PLATZHALTER: Biografie …]]`, `ueber.tonfall`/`eckdaten` offen).
- [x] **Hauptüberschrift festgelegt.** „Malerei und Grafik“ bleibt die H1. „Christiane Pönisch“ steht sichtbar im Kopf und zusammen mit dem Thema im Seitentitel.

### Kontakt und Recht

- [x] **Kontaktadresse eingebunden.** Der Link zu `kontakt@christiane-poenisch.de` wird aus zwei getrennten HTML-Angaben erzeugt.
- [ ] **Social-Media-Profile fehlen** (`kontakt.social: offen`).
- [ ] **Impressum und Datenschutzerklärung fehlen.** Die Dialoge zeigen nur `[[PLATZHALTER: Impressum]]` / `[[PLATZHALTER: Datenschutzerklärung]]`; `kontakt.impressum_quelle` ist offen. Das Portfolio ist als nicht geschäftlich vorgesehen. Für eine öffentliche Seite sind die Anbieterkennzeichnung nach § 18 MStV und Datenschutzinformationen passend zur tatsächlichen Datenverarbeitung zu klären.
- [ ] **Analytics für den Start entscheiden.** Empfehlung: ohne Analytics, Tracking-Cookies und extern eingebundene Dienste starten. Datenschutzinformationen zu Hosting und Kontakt bleiben zu klären.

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

---

## 3. Bilder und Performance

- [ ] **Verbleibende Dateien benennen.** Für die 16 Werke mit Titel sind die Namen hinterlegt. Für 14 Werke ohne belegten Titel bleiben die Bildnummern.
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
- [ ] **`.DS_Store`** im Projektwurzelverzeichnis löschen (ist bereits in `.gitignore`).
- [ ] **`AGENTS.md` „Stand der Umsetzung“ aktualisieren**, sobald Punkte erledigt sind, und **`CLAUDE.md` inhaltsgleich halten** (beide Dateien sind aktuell identisch).
- [ ] **`portfolio.config.json` `offene_punkte`** abarbeiten und danach leeren.
- [ ] **`rohfotos/` separat sichern:** 28 MB Originale sind nur lokal und bewusst nicht in Git (README weist darauf hin). Ohne Backup droht Datenverlust.

---

## 6. Was schon gut ist

- Struktur, Registrierung und Navigation funktionieren; `lang="de"`, Titel mit „ö“, `noindex` ist korrekt gesetzt.
- Semantisches HTML (`figure`/`figcaption`), Lightbox, Tastaturbedienung und `prefers-reduced-motion` sind umgesetzt.
- Git ist sauber: keine `rohfotos`, keine `.venv`, kein `.DS_Store` getrackt; die letzten Commits dokumentieren die Design- und Doku-Schritte.

---

## 7. Empfohlene Reihenfolge

1. Werktitel/Jahr/Technik, Biografie, Kontakt, Impressum/Datenschutz und Domain beschaffen bzw. entscheiden.
2. Bildoptimierung und sprechende Dateinamen.
3. SEO-Metadaten, `robots.txt` und `sitemap.xml`.
4. `noindex` entfernen und Lighthouse prüfen.
5. Cloudflare Pages deployen, Search Console einrichten.
6. Social-Profile verknüpfen und Sitemap einreichen.
