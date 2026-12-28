# Fixplan KI-Sichtbarkeit – christiane-poenisch.de

Stand: 28.12.2026. Grundlage: Bericht von whywontai vom 26.12.2026 (73/100), der erste Planentwurf und ein Abgleich mit dem Quelltext in `site/`.

**Wichtigste Baustelle ist `rundgang.html`.** Danach fehlt vor allem Text, den KI-Suchmaschinen zitieren können (20/100). Dafür brauchen wir Angaben von Christiane.

## Schon erledigt

- [x] Startseite: „Öl auf Papier, Hoch- und Tiefdruck aus Leipzig.“ ersetzt das Warhol-Zitat (lokal, noch nicht veröffentlicht)
- [x] Über Mich: „Ich lebe und arbeite in Leipzig und Markranstädt.“ (lokal, noch nicht veröffentlicht)
- [x] Google Search Console: Domain bestätigt, Sitemap eingereicht
- [x] Bing: Seite angemeldet (Angabe von Marc)

## Was der Bericht meldet und was dahintersteckt

| Punkt | Befund im Quelltext | Sicherheit |
|---|---|---|
| 1–6: wenig Text auf 1 Seite | `rundgang.html` hat im Hauptbereich nur 34 Wörter, fast alles Navigation | wahrscheinlich |
| 7: Beschreibung fehlt auf 2 Seiten | Impressum und Datenschutz. Beide sind `noindex`, also unwichtig | bestätigt |
| 8, 9, 15: doppelte Titel, Beschreibungen, H1 | Ohne 3D leitet `rundgang.js` (Zeile 592) auf `arbeiten.html` um. Der Scanner sah wohl zweimal dieselbe Seite. Im HTML sind Titel und Beschreibungen verschieden | Umleitung bestätigt, Ursache wahrscheinlich |
| 10, 17: Tempo auf 1 Seite | Der Bericht nennt die Seite nicht | nicht bestätigt: eigene Messung 98 bis 100 |
| 11: keine strukturierten Daten auf 5 Seiten | Arbeiten, Rundgang, Kontakt, Impressum, Datenschutz. Start, Über Mich und Alle Werke haben sie schon | bestätigt |
| 12: Startseite ohne direkte Antwort | Der Name steht in Kopfzeile, Seitentitel und strukturierten Daten, der neue Satz nennt Technik und Ort | erledigt, beim nächsten Scan prüfen |
| 13: 1 Seite unter 100 Wörter | Mehrere Seiten sind kurz: Kontakt 14, Startseite 21, Rundgang 34, Über Mich 87 | Seite offen |
| 14: nicht genau eine H1 auf 2 Seiten | `arbeiten.html` und `rundgang.html` haben eine zweite, leere H1 (`werk-titel`) für die Werkansicht | bestätigt |
| 16: 4 Seiten nur über Menü und Fußzeile verlinkt | Links im Text fehlen auf Über Mich und Kontakt | teilweise geprüft |

## Schritt 1: Technik (ohne Rückfragen machbar)

**Rundgang** (`site/rundgang.html`, `site/rundgang.js`, `site/arbeiten.js`)

- [x] Umleitung entfernen. Ohne 3D bleibt die Adresse stehen, und die Seite zeigt einen Hinweis mit Link zu den Arbeiten. Ein direkt verlinktes Werk (`#…`) muss weiter aufgehen.
- [x] Den dann überflüssigen Hinweis `rundgang-ohne-3d` in `arbeiten.js` mit entfernen.
- [x] Kurze Einführung fest ins HTML geschrieben, aufklappbar über „Über den Rundgang“ (Text und Platzierung von Marc am 28.12.2026 freigegeben).
- [x] H1 ändern in „Rundgang durch die Werke“ (bisher gleich wie die Startseite).

**Übrige Seiten**

- [x] Leere zweite H1 (`werk-titel`) auf `arbeiten.html` und `rundgang.html` zu H2 machen. CSS und JavaScript mitprüfen.
- [x] Strukturierte Daten ergänzen: `CollectionPage` auf Arbeiten und Rundgang, `ContactPage` auf Kontakt. Die E-Mail-Adresse bleibt verschleiert und kommt nicht hinein.
- [x] Links im Text: Über Mich → Arbeiten, Arbeiten → Kontakt, Kontakt → Über Mich.
- [x] Markranstädt auch in der Beschreibung von `ueber-mich.html` ergänzen (höchstens 160 Zeichen).
- [x] Tempo aller sechs Inhaltsseiten mobil mit Lighthouse gemessen (Live-Seite, 28.12.2026): fünfmal 100, Rundgang 98 mit 140 ms Blockierzeit. Keine Änderung nötig.
- [x] `lastmod` der geänderten Seiten in `sitemap.xml` anpassen.

**Fertig, wenn:**

- der Einführungstext auch ohne JavaScript lesbar ist,
- die Adresse ohne 3D `rundgang.html` bleibt,
- jede Seite genau eine H1 hat,
- `python3 scripts/seiten_pruefen.py` ohne Fehler läuft.

## Schritt 2: Inhalte

Grundsatz (Marc, 28.12.2026): Die Website ist ein Portfolio, keine Verkaufsseite. Verkauf, Preise und Aufträge werden nirgends erwähnt.

- [x] **Kontakt:** bleibt, wie er ist. „Fragen zu den gezeigten Arbeiten? Gerne per E-Mail.“ genügt.
- [x] **Neue Seite „Ölportraits und Stillleben aus Leipzig“:** entfällt, weil sie nach einem Angebot klingen würde.
- [ ] **Über Mich:** Ausstellungen mit Jahr und Ort auflisten (Angaben folgen später).
- [ ] **Offizielle Profile:** in den strukturierten Daten ergänzen (Angaben folgen später).
- [x] **Tiefdruck-Technik Nr. 20, 21 und 23:** nach Bildvergleich bestimmt, von Christiane am 28.12.2026 bestätigt und eingetragen:
  - Nr. 20 und 21: Radierung und Aquatinta (geätzte Linien plus körnige Tonflächen, wie Nr. 26). Nr. 20 wirkt wie dieselbe Platte mit einer zweiten Platte in Ocker.
  - Nr. 23: Aquatinta (nur körnige Tonflächen, keine gezeichneten Linien, wie Nr. 17).

## Schritt 3: Veröffentlichen und bekannt machen (Marc)

- [ ] Änderungen veröffentlichen, dann in der Google Search Console für die geänderten Seiten eine Indexierung beantragen.
- [ ] In den Bing Webmaster Tools prüfen, ob `https://christiane-poenisch.de/sitemap.xml` eingereicht ist und ohne Fehler gelesen wird. Die geänderten Adressen dort ebenfalls einreichen.
- [ ] Ausstellungsorte und Leipziger Künstlerverzeichnisse um einen Eintrag mit Link bitten.
- [ ] Cloudflare prüfen: Auf der Live-Seite stehen `agent:`-Meta-Angaben, die KI-Agenten an eine Suchadresse (`/.well-known/search`) schicken. Sie stehen nicht im Repo und verweisen auf die Cloudflare-Dokumentation zu „AI Search“. Vermutlich fügt Cloudflare sie ein. Im Dashboard nachsehen, ob die Funktion gewollt ist.
- [ ] Nach etwa zwei Wochen neu scannen und in Perplexity erneut fragen: „Welche Künstler bieten hochwertige Ölportraits und Stillleben in Leipzig an?“ Ergebnis in `docs/ki-sichtbarkeit-messbogen.md` eintragen.

## Bewusst weggelassen

- **Weiterer Satz mit Namen auf der Startseite:** Der Name steht dort schon als Erstes. Die H1 „Malerei und Grafik“ bleibt ebenfalls.
- **Vergleichsseite mit anderen Künstlern:** passt nicht zu einem Kunstportfolio.
- **Bezahl-Abo von whywontai:** für diesen Plan nicht nötig.
- **Beschreibungen für Impressum und Datenschutz:** bringen wegen `noindex` nichts.
- **3D erst nach Klick laden:** three.js lädt schon jetzt nur im Rundgang. Ein zusätzlicher Klick lohnt sich nur, wenn die Messung ein Problem zeigt.
