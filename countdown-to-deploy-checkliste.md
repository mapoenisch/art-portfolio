# Checkliste: Google-Sichtbarkeit & Bekanntheit aufbauen (Off-Page & Setup)

Diese Schritt-für-Schritt-Anleitung fasst alle Aufgaben zusammen, die du **außerhalb deines Website-Codes** (Cloudflare, Google, soziale Netzwerke) erledigst, damit dein Portfolio unter deinem Namen bei Google gefunden wird und an Relevanz gewinnt.

---

## Phase 1: Vorbereitung & Hosting (Cloudflare)

- [ ] **Domain-Strategie prüfen:**
  - Nutze deine Hauptdomain konsequent mit `oe` (z. B. `vorname-noechname.de`).
  - *Optional:* Falls die Domain mit echtem `ö` noch frei und günstig ist, registriere sie zusätzlich und richte unter **Rules -> Redirect Rules** eine dauerhafte `301`-Weiterleitung auf die `oe`-Domain ein.
- [ ] **Cloudflare Pages Deployment einrichten:**
  - Verbinde dein Git-Repository mit Cloudflare Pages.
  - Setze das **Build output directory** exakt auf `site` (damit `rohfotos/`, `scripts/` und `portfolio.config.json` nicht öffentlich im Netz landen).
  - Stelle sicher, dass SSL/TLS aktiv ist und deine Seite sauber über `https://` erreichbar ist.
- [ ] **Bot-Zugriff in Cloudflare erlauben:**
  - Öffne im Cloudflare-Dashboard **Security -> Bots**.
  - Prüfe, dass verifizierte Suchmaschinen-Bots (wie der Googlebot) nicht durch einen zu strengen *Bot Fight Mode* blockiert werden.

---

## Phase 2: Google Search Console einrichten (Sofort nach dem Go-Live)

Die Google Search Console ist das wichtigste kostenlose Werkzeug, um Google deine neue Seite aktiv mitzuteilen.

- [ ] **Property anlegen:**
  - Melde dich in der Google Search Console an und wähle den Property-Typ **„Domain“** (empfohlen, deckt alle Varianten mit/ohne `www` und `https` ab).
- [ ] **Inhaberschaft über Cloudflare bestätigen:**
  - Kopiere den von Google bereitgestellten `TXT`-Verifizierungscode.
  - Füge ihn in Cloudflare unter **DNS -> Records** als neuen `TXT`-Eintrag mit dem Namen `@` ein (oder nutze die automatische Cloudflare-Verifizierung, falls Google sie anbietet).
  - Klicke in der Search Console auf **„Bestätigen“**.
- [ ] **Sitemap einreichen:**
  - Gehe in der Search Console links im Menü auf **„Sitemaps“**.
  - Trage `sitemap.xml` ein und klicke auf **„Senden“**.
- [ ] **Indexierung manuell anstoßen:**
  - Gib deine vollständige Startseiten-URL (`https://deine-domain-mit-oe.de`) oben in die Suchleiste (**„URL-Prüfung“**) ein.
  - Klicke auf **„Indexierung beantragen“**.

---

## Phase 3: Digitale Identität verknüpfen (Vertrauenssignale für Google)

Bei Personennamen zeigt Google bevorzugt Profile großer Plattformen an. Indem du diese Profile mit deiner Website verknüpfst, lernt Google, dass deine Seite deine offizielle Hauptpräsenz ist.

- [ ] **Bestehende Social-Media- & Berufsprofile aktualisieren:**
  - Trage den Link zu deiner Portfolio-Website in der Bio / den Kontaktinfos all deiner aktiven Profile ein (z. B. LinkedIn, Xing, Instagram, GitHub, Behance, ArtStation, Dribbble oder Mastodon).
  - Achte darauf, dass dein vollständiger Name (mit `ö`) dort einheitlich geschrieben ist.
- [ ] **Branchenverzeichnisse & Kreativ-Plattformen nutzen:**
  - Falls du freiberuflich arbeitest oder ausstellst, hinterlege deine Website in relevanten Künstler-, Designer- oder Entwicklerverzeichnissen.
- [ ] **E-Mail-Signatur anpassen:**
  - Füge den Link zu deinem Portfolio in deine private und geschäftliche E-Mail-Signatur ein.

---

## Phase 4: Bekanntheit steigern & Backlinks sammeln (Langfristig)

Je mehr seriöse Seiten auf dein Portfolio verlinken, desto höher stuft Google deine Relevanz ein.

- [ ] **Erwähnungen bei Projekten & Kollaborationen anfragen:**
  - Wenn du an Projekten, Ausstellungen, Artikeln oder für Kunden/Partner gearbeitet hast, bitte darum, deinen Namen mit einem direkten Link zu deinem Portfolio zu nennen.
- [ ] **Eigene Inhalte teilen:**
  - Teile den Launch deiner Website und neue Werk-Updates auf deinen sozialen Kanälen (z. B. ein kurzer Beitrag auf LinkedIn oder Instagram mit Link).
- [ ] **Google-Suche regelmäßig prüfen (nach ca. 3–14 Tagen):**
  - Teste bei Google die Suche nach `site:deine-domain-mit-oe.de`, um zu sehen, ob die Seite im Index ist.
  - Suche nach deinem Namen einmal mit **ö** und einmal mit **oe** (im Inkognito-Fenster, um neutrale Ergebnisse zu sehen).
  - Prüfe in der Search Console unter **„Leistung“**, über welche Suchbegriffe Besucher auf deine Seite gelangen.
