# Go-Live-Checkliste – Art-Portfolio Christiane Pönisch

Stand: 13.12.2026
Grundlage: `AGENTS.md`, `countdown-to-deploy-checkliste.md`, `portfolio.config.json`, alle Dateien unter `site/` und `scripts/`, Git-Status und Bildmetadaten.

Kurzfassung: Die Seite ist technisch lauffähig, aber noch voller Platzhalter und mit `noindex` ausgestattet. Für ein Go-Live fehlen vor allem Inhalte von der Künstlerin, die Domain und die SEO-/Hosting-Vorbereitung.

---

## A. Inhaltliche Blocker (muss entschieden/geliefert werden)

### Werke und Werktitel

- [ ] **Alle 31 Werke haben weder Titel noch Jahr noch Technik.** In `site/werke.js` sind `titel`, `jahr` und `technik` bei jedem Eintrag leer. Dadurch zeigen alle Bildunterschriften und die Großansicht `[[PLATZHALTER: Titel]]` / `[[PLATZHALTER: Jahr]]`.
- [ ] **Die `motiv`-Beschreibungen prüfen.** Texte wie „Dunkle Blüte mit langen Blättern“ wirken automatisch erzeugt. Sie landen als `alt`-Text und sollten von der Künstlerin bestätigt werden, sonst stimmen Bildbeschreibungen womöglich nicht.
- [ ] **Werkgruppe „Malerei“ ist leer.** Der Button existiert in `site/index.html`, aber es gibt kein Malerei-Werk; beim Klick erscheint `[[PLATZHALTER: Werke der Malerei]]`. Entweder Werke ergänzen oder den Button vorerst entfernen (Entscheidung).
- [ ] **Zuordnung und Ausschlüsse bestätigen:** Bild 18 fehlt absichtlich, `14.10.38` ist unter `nicht_verwendet`, `14.10.37 (1)` ist bei „warp“ übersprungen. Das sollte einmal freigegeben sein.
- [ ] **Daten inkonsistent:** `freigegebene_druckansichten` in `portfolio.config.json` enthält u. a. die Nummern 1, 9, 13, 25 und 26 nicht, obwohl sie live sind. Klären, was dieses Feld bedeuten soll.

### Startseite und Über

- [ ] **Zitat fehlt** (`[[PLATZHALTER: Zitat]]` unter dem H1); `startseite.text_inhalt` steht auf „offen“.
- [ ] **Porträt fehlt** (`[[PLATZHALTER: Porträt]]`, `ueber.portraet_datei: offen`).
- [ ] **Biografie und künstlerischer Werdegang fehlen** (`[[PLATZHALTER: Biografie …]]`, `ueber.tonfall`/`eckdaten` offen).
- [ ] **Entscheidung H1:** Laut `AGENTS.md` soll das `<h1>` der Name „Christiane Pönisch“ sein, aktuell steht dort „Malerei und Grafik“. Das widerspricht `startseite.ueberschrift` in der Config. Das muss entschieden werden (SEO-relevant).

### Kontakt und Recht

- [ ] **E-Mail-Adresse fehlt.** `adresse = ['', '']` in `site/seite.js`; deshalb bleibt der Platzhalter und es gibt keinen Mailto-Link.
- [ ] **Social-Media-Profile fehlen** (`kontakt.social: offen`).
- [ ] **Impressum und Datenschutzerklärung fehlen.** Die Dialoge zeigen nur `[[PLATZHALTER: Impressum]]` / `[[PLATZHALTER: Datenschutzerklärung]]`; `kontakt.impressum_quelle` ist offen. Für eine öffentliche, geschäftlich nutzbare Seite sind beides Pflichtangaben.
- [ ] **Entscheiden:** Analytics/Cookies ja oder nein? Das beeinflusst Datenschutzerklärung und ggf. Consent-Banner.

---

## B. SEO- und Deploy-Vorbereitung (aus AGENTS.md, noch komplett offen)

- [ ] **Domain festlegen.** Ohne sie können Canonical, Open Graph, `robots.txt` und `sitemap.xml` nicht final eingetragen werden. Auch die E-Mail-Domain hängt daran.
- [ ] **`<meta name="description">`** mit 140–160 Zeichen ergänzen.
- [ ] **`<link rel="canonical">`** auf die endgültige Domain.
- [ ] **Open Graph:** `og:title`, `og:description`, `og:image` (repräsentatives Werk), `og:url`.
- [ ] **JSON-LD `Person`** mit `name` (ö), `alternateName` (oe) und `sameAs` für die Social-Profile.
- [ ] **`noindex` erst ganz am Ende entfernen** (`<meta name="robots" content="noindex">` in `index.html`), wenn keine Platzhalter mehr existieren.
- [ ] **`site/robots.txt`** und **`site/sitemap.xml`** anlegen (fehlen beide noch).
- [ ] **Favicon / Touch-Icon** fehlt (nicht in AGENTS.md, aber für ein Go-Live sinnvoll; Entscheidung).
- [ ] **Umlaut-Regel prüfen:** sichtbar „Pönisch“, in URLs/Dateinamen/E-Mail „poenisch“.

---

## C. Bilder und Performance

- [ ] **Bilddateien heißen nur `1.webp` … `32.webp`.** Laut AGENTS.md sind sprechende Namen gewünscht (`christiane-poenisch-werktitel-01.webp`). Das braucht die Werktitel und Änderungen in `werke.js`/`seite.js`.
- [ ] **Keine Vorschaubilder.** Die Übersicht lädt dieselben großen Dateien wie die Detailansicht – bei 31 Werken ein erhebliches Ladegewicht.
- [ ] **Detailgröße zu groß:** bis 2400 px Kantenlänge (z. B. `26.webp` = 2400×1806), AGENTS.md will 1600–2000 px. `scripts/optimize_artworks.py` nutzt `--max-edge` standardmäßig 2400.
- [ ] **WebP oft größer als JPG** (z. B. `13.webp` 575 KB > `13.jpg` 571 KB, ebenso 19–21, 24–26, 29, 31). Encoding prüfen; insgesamt ~25 MB unter `site/`.
- [ ] **Hero-Bild:** `christiane.jpg/webp` ist 1328×747 – auf großen Retina-Displays eventuell unscharf. Prüfen, ob eine höhere Auflösung verfügbar ist.
- [ ] **Herkunft des Hero-Fotos dokumentieren:** `startseite.foto` verweist auf `rohfotos/…15.21.30.jpeg`, aber die Zuordnung zu `christiane.jpg` steht nicht in `bilder.nummern`.
- [ ] **`alt`, `width`, `height`, `loading`** sind im JS grundsätzlich vorhanden – nach dem Titel-Update final gegenprüfen.

---

## D. Hosting, Google und Sichtbarkeit (aus `countdown-to-deploy-checkliste.md`)

- [ ] **Domain-Strategie entscheiden:** Hauptdomain mit `oe`, optional `ö`-Domain mit 301-Redirect. In der Checkliste steht noch der Platzhalter `vorname-noechname.de` (Tippfehler).
- [ ] **Cloudflare Pages einrichten:** Repo verbinden, Build-Output exakt `site`, SSL/TLS aktiv.
- [ ] **Bot-Zugriff in Cloudflare prüfen** (Bot Fight Mode darf Googlebot nicht blocken).
- [ ] **Google Search Console:** Domain-Property anlegen, TXT-Verifizierung über Cloudflare, Sitemap einreichen, Indexierung beantragen.
- [ ] **Digitale Identität:** Website-Link in LinkedIn, Xing, Instagram o. ä., einheitliche Namensschreibung, E-Mail-Signatur.
- [ ] **Backlinks und Verzeichnisse** (langfristig).
- [ ] **`rohfotos/` separat sichern:** 28 MB Originale sind nur lokal und bewusst nicht in Git (README weist darauf hin). Ohne Backup droht Datenverlust.

---

## E. Qualitätssicherung und Aufräumen

- [ ] **Lighthouse-Lauf** (Performance, Accessibility, Best Practices, SEO) nach Fertigstellung; Ziel 90–100.
- [ ] **Mobile/Desktop testen:** Menü, Werkgruppen-Umschaltung, Lightbox mit Pfeiltasten/Escape, reduzierte Bewegung. Die Streuliste wird per JS absolut positioniert; ein ResizeObserver setzt dabei die Höhe – auf echten Geräten gegenprüfen.
- [ ] **`.DS_Store`** im Projektwurzelverzeichnis löschen (ist bereits in `.gitignore`).
- [ ] **`AGENTS.md` „Stand der Umsetzung“ aktualisieren**, sobald Punkte erledigt sind, und **`CLAUDE.md` inhaltsgleich halten** (beide Dateien sind aktuell identisch).
- [ ] **`portfolio.config.json` `offene_punkte`** abarbeiten und danach leeren.

---

## F. Was schon gut ist

- Struktur, Registrierung und Navigation funktionieren; `lang="de"`, Titel mit „ö“, `noindex` ist korrekt gesetzt.
- Semantisches HTML (`figure`/`figcaption`), Lightbox, Tastaturbedienung und `prefers-reduced-motion` sind umgesetzt.
- Git ist sauber: keine `rohfotos`, keine `.venv`, kein `.DS_Store` getrackt; die letzten Commits dokumentieren die Design- und Doku-Schritte.

---

## Empfohlene Reihenfolge vor Go-Live

1. Werktitel/Jahr/Technik, Biografie, Kontakt, Impressum/Datenschutz und Domain beschaffen bzw. entscheiden.
2. Bildoptimierung und sprechende Dateinamen.
3. SEO-Metadaten, `robots.txt` und `sitemap.xml`.
4. `noindex` entfernen und Lighthouse prüfen.
5. Cloudflare Pages deployen, Search Console einrichten.
