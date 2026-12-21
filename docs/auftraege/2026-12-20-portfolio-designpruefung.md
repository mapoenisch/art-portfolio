# Auftrag vom 20.12.2026 – Portfolio-Designprüfung und Überarbeitung

Die Ergebnisse aus Impeccable Audit, Impeccable Critique und der Überprüfung nach Emil Design Engineering umsetzen. Die Biografie bleibt offen. Als einzige öffentlich angezeigte Kontaktadresse dient kontakt@christiane-poenisch.de.

## Umsetzung

- Werkgruppen beim Scrollen erreichbar halten, auf schmalen Ansichten umbrechen lassen und die Auswahl einschließlich aktueller Werkansicht in der URL speichern.
- Bilddetailzugang kenntlich machen, Selbstportraits in die Großansicht einbinden und Lade-, Fehler- und Wiederholzustände für Bilder ergänzen.
- Sichtbare Werkreferenzen für Malerei, motivbezogene Alternativtexte und Erläuterungen zu Druckauflagen ergänzen. Fehlende Werkdaten bleiben offen.
- Kontrast auf schmalen Geräten erhöhen, Inhaltsüberlauf bei Schriftvergrößerung beheben, Statusansagen ergänzen und Layoutberechnungen bündeln.
- Galeriewechsel verkürzen, Tastaturaktionen sofort ausführen und erneute Auswahl der aktiven Werkgruppe ohne Neudarstellung behandeln. Den einmaligen Graustufen-zu-Farbe-Effekt des Startbildes erhalten.
- Nur die bestätigte Kontaktadresse in Startseite und Rechtstexten anzeigen. Den sichtbaren Social-Media-Platzhalter ausblenden, solange keine bestätigten Profile vorliegen.

## Prüfung

- Browserprüfung bei 320, 390, 768 und 1440 Pixeln, einschließlich 200 % Basisschrift bei 320 Pixeln.
- Alle vier Werkgruppen, dauerhafte Filternavigation, teilbare Werklinks, Fokus-Rückgabe, Großansicht, Selbstportraits, Tastatur- und reduzierte Bewegung geprüft.
- Simulierte langsame und fehlerhafte Bildanfragen einschließlich Wiederholversuch geprüft. Im getesteten Zustand wurden keine JavaScript- oder HTTP-Fehler beobachtet, abgesehen von absichtlich unterbrochenen Anfragen.
- Gemessener Mindestkontrast des Zitats bei 320 Pixeln von 3,73:1 auf 9,33:1 verbessert. Impeccable-Quellcode-Detektor: keine Funde.
- Physischer Smartphone- und Screenreader-Test stehen noch aus. Die Biografie, offene Werkdaten und die Freigabe zur Veröffentlichung stehen weiterhin aus.

## Review-Nachbesserung (PR #7)

- Den Galeriezustand bei Vorwärts- und Rückwärtsnavigation aus den URL-Parametern wiederherstellen, einschließlich Werkgruppen, Untergruppen sowie Werk- und Selbstportrait-Großansichten. Beim Wiederherstellen wird der bestehende History-Eintrag nicht umgeschrieben.
- Den gemeldeten Ablauf, Vorwärtsnavigation, Dialogschließung, Fokus-Rückgabe, Direktlinks und Rückkehr zur Standardgruppe bei 1440 und 390 Pixeln geprüft. Die ursprüngliche Browser-Regressionsprüfung bei allen vier Auflösungen und simulierten Bildfehlern erneut bestanden.

## Zweite Designprüfung – Nachbesserung und bestätigte Werkangaben

- T9/F1/F7: Werkgruppenleiste bleibt bei ausreichender Viewport-Höhe erreichbar und enthält die Werkanzahl. Bei kurzen Ansichten oder großer Schrift scrollt sie regulär mit. Ein kompakter Rücksprung zum Hauptmenü erscheint während langer Galerierundgänge.
- T10: Fehlgeschlagene Vorschauen haben werkbezogene Wiederholbutton-Namen und zugänglich zugeordnete Fehlermeldungen.
- F2: Regulär geöffnete Werkansichten erhalten einen eigenen History-Eintrag; Pfeilwechsel ersetzen diesen Eintrag. Direktlinks, Schließen, Neuladen und Vor-/Zurücknavigation bleiben funktionsfähig.
- F5/F9/F12: Druckverfahren knapp erklären, Metadaten auf 14 px und Werktitel auf 16 px (relative Schriftgrößen) anheben, Nummern benannter Druckgrafiken als sekundäre Werkreferenz zeigen. Die Verfahrensbeschreibungen stützen sich auf das [Druckkunst-Museum Leipzig](https://www.druckkunst-museum.de/de/tiefdruck.html) und die [Vermittlungsunterlage des Städel Museums](https://www.staedelmuseum.de/files/downloads/Sonstiges/radierung-sommerferien-st-3.pdf).
- Marc bestätigt für alle 23 Malereien die Technik „Öl auf Papier“. Beschriftung beispielsweise „33 · ohne Titel u. Jahr“ und „[[Platzhalter Breite x Höhe]] · Öl auf Papier“. Maße folgen; keine Bildpixelwerte als Werkmaße verwenden.
- Schnelle aufeinanderfolgende Gruppenwechsel ohne erneute Einblendung; bei reduzierter Bewegung dezente farbliche beziehungsweise konturbezogene Druckrückmeldung.
- Browserprüfung bei 1440, 768, 390 und 320 px sowie kurzen Viewports mit 200 % Basis-Schrift bestanden. Bei 320×256 px war das fokussierte Werk zuvor völlig verdeckt; jetzt ist die Filterleiste nicht sticky und der Werkbutton sichtbar. 23 Beschriftungen, Detail- und Vorschau-Fehler, erneutes Laden, History-Einträge und Fokus-Rückgabe geprüft. Impeccable-Quellcode-Detektor: 0 Funde; in der Desktop- und Mobilansicht nur der bekannte, bewusst gewählte Papierfarbton.

## Abschluss der übrigen konkreten Befunde

- F10: Die Kontaktadresse erhält den kurzen Hinweis „Fragen zu den gezeigten Arbeiten? Gerne per E-Mail.“ Die einzige Kontaktadresse bleibt unverändert.
- Prüfung im Chromium-Accessibility-Tree bei 1440, 390 und 320 px: Hauptbereiche, zugänglicher Name der Kontaktadresse, gedrückter Werkgruppenfilter, Werkbutton mit Motivbeschreibung und Dialogbezug, modale Werkansicht, Statusregion, Navigation und Fokus-Rückgabe geprüft. Bei absichtlich blockierten Vorschaubildern sind die zugänglichen Wiederholbutton-Namen je Werk eindeutig und der Fehler wird dem Bildbutton als Beschreibung zugeordnet.
- Mobile Kontaktansicht visuell und bei 320 px mit 200 % Basis-Schrift auf Überlauf und Erreichbarkeit geprüft. Die echten Werkmaße und der ausdrücklich offene Biografietext benötigen noch bestätigte Inhalte. Physische Smartphone- und Screenreader-Tests stehen weiterhin aus.

## Dritter Befunddurchlauf – weitere Korrekturen

- T11: Die Galerie beobachtet auch Änderungen der Figurhöhe. Eine gebündelte Neuberechnung im nächsten Animationsframe erhält Auswahl und Fokus bei dynamischer Schriftvergrößerung, ohne das Raster neu zu erstellen.
- C1: Kein schwebender Menübutton über der Kunst. Die Werkzahl und der Menü-Rücksprung befinden sich in einer kompakten, eigenen Kopfzeile. Bei kurzer Viewporthöhe scrollen die Filter regulär; nur die ausreichend kleine Kopfzeile bleibt sichtbar.
- C2: Zu allen 30 Druckgrafiken bildbezogene Motivbeschreibungen anhand der vorhandenen Detail-/Vorschaubilder ergänzt. Damit besitzen alle 53 Werke begründete Motivtexte. Werkdaten wurden aus visuellen Beschreibungen nicht abgeleitet.
- C3: Werkgruppen erscheinen erst nach erfolgreicher Initialisierung. Bei fehlendem oder fehlerhaftem Skript ist eine einfache statische Galerie mit sämtlichen 53 Werken und direkten Detailbild-Links erreichbar. Selbstportraits besitzen auch ohne JavaScript einen direkten Bildlink. Die Seite `site/galerie-ohne-js.html` wird aus `site/werke.js` mit `python3 scripts/galerie_fallback.py` erzeugt; `--check` prüft ihre Aktualität. Das Ausliefern der Website bleibt buildfrei.
- C4/C5: Datenschutzüberschrift responsiv dimensioniert und natürliche Trennstelle zwischen „Datenschutz“ und „erklärung“ ergänzt; Werkgruppen und Werkzahl erhalten relative 13 px.
- Regression: Alle vier Werkgruppen bei 1440, 768, 390 und 320 px jeweils nach Aufbau 100 → 200 → 100 % Schriftgröße geprüft, keine Überschneidungen, Fokus und Auswahl erhalten. Kurze Ansichten 320×256, 320×568, 390×320 (200 %) und 568×320 (normal) geprüft; Menüzeile erreichbar, Fokus sichtbar, kein horizontaler Überlauf. JavaScript deaktiviert sowie beide Skripte einzeln blockiert, statische Galerie mit 53 Vorschauen/Detail-Links und keine fehlenden Bilddateien. Rechtstextumbruch bei 320, 390, 768 px, 13-px-Filter und 44-px-Mindestflächen geprüft. Bisherige History-, Dialog-, Bildfehler-, Bewegungs- und Accessibility-Tree-Tests erneut bestanden.
- Zusätzlich einen absichtlich fehlerhaften Werkdatensatz geprüft: kein unbehandelter Seitenfehler, Ersatzgalerie erreichbar, Filter und leere Werkfläche bleiben ausgeblendet. No-JS-Hinweis nennt deaktiviertes JavaScript ausdrücklich. Die Datenschutzüberschrift passt bei 390 px in eine Zeile (29,4 px); die Desktop-Größe bleibt bei 1440 px unverändert (76 px).

## Vierter Befunddurchlauf

- T1/T2: Die Basisschrift folgt der Browser-Voreinstellung. Der Verlauf hinter dem Starttext berücksichtigt die Schriftgröße und das Zitat erhält volle Textdeckkraft. Die Pixelprüfung bei 320, 390, 768, 1024, 1440 und 1920 px mit 16 und 32 px Standardschrift ergab für die sichtbaren Schriftflächen mindestens 6,45:1 für die Überschrift und 5,33:1 für das Zitat.
- F1/F2: Der Galerie-Rücksprung heißt „Zur Hauptnavigation“. Die Rechtslinks erhalten 13 px relative Schrift und mindestens 44 px Klickhöhe.
- F3: An den Enden der Werkfolge sind die jeweiligen Pfeile deaktiviert. Pfeiltasten halten an den Grenzen, der Fokus bleibt bei den verfügbaren Dialogaktionen.
- F4: Bei der Vorschau-Wiederholung erscheint bis zum Abschluss ein sichtbarer und zugänglich zugeordneter Ladestatus. Die Anfrage wird unmittelbar gestartet.
- Chromium mit 32 px Browser-Standardschrift bei 320×256 bis 1920×1080 geprüft. Galerie, Rücksprung, Dialoggrenzen und simulierte langsame Vorschau-Wiederholung bestanden. Quellcode-Detektor und Syntaxprüfung ohne Befunde.
