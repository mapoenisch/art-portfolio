#!/usr/bin/env python3
"""Erzeugt die JavaScript-unabhängige Galerie aus dem Werkverzeichnis."""

import argparse
import json
import re
from html import escape
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ZIEL = ROOT / 'site' / 'galerie-ohne-js.html'
GRUPPEN = (
    ('Hochdruck', None, 'hochdruck', 'Hochdruck'),
    ('Tiefdruck', None, 'tiefdruck', 'Tiefdruck'),
    ('Malerei', 'Stillleben', 'stillleben', 'Malerei · Stillleben'),
    ('Malerei', 'Portrait', 'portrait', 'Malerei · Portrait'),
)


def werke_laden():
    quelle = (ROOT / 'site' / 'werke.js').read_text(encoding='utf-8')
    return json.loads(quelle.split('=', 1)[1].strip().removesuffix(';'))


def technik_erklaeren(technik):
    technik = re.sub(r'\bEA\b', 'EA (Künstlerabzug)', technik)
    return re.sub(r'\b(\d+)/(\d+)\b', r'\1/\2 (Abzug \1 von \2)', technik)


def werkfigur(werk):
    nummer = werk['id']
    malerei = werk['gruppe'] == 'Malerei'
    titel = werk.get('titel')
    jahr = werk.get('jahr')
    technik = werk.get('technik') or werk['gruppe']
    motiv = werk.get('motiv')
    alt = ', '.join(filter(None, [titel or f'Werk Nr. {nummer}', motiv,
                                   'Christiane Pönisch', technik, jahr]))
    zeile = (f'{nummer} · ohne Titel u. Jahr' if malerei and not titel and not jahr
             else f'{titel or "ohne Titel"}, {jahr or "ohne Jahr"}')
    masse = werk.get('masse') or ('[[Platzhalter Breite x Höhe]]' if malerei else '')
    meta = escape(' · '.join(filter(None, [masse, technik_erklaeren(technik)])))
    if not malerei or titel or jahr:
        meta = f'<span class="werknummer">Nr. {nummer} · </span>{meta}'
    datei = escape(werk.get('dateiname') or str(nummer), quote=True)
    quelle = (f'<source srcset="bilder/vorschau/{datei}.webp" type="image/webp">'
              if werk.get('vorschau_webp') else '')
    endung = 'webp' if werk.get('detail_webp') else 'jpg'
    return (
        '  <figure class="fallback-werk">\n'
        f'    <a href="bilder/{datei}.{endung}" aria-label="{escape(alt, quote=True)} – Bild öffnen">'
        f'<picture>{quelle}<img src="bilder/vorschau/{datei}.jpg" '
        f'width="{werk["vorschau_breite"]}" height="{werk["vorschau_hoehe"]}" '
        f'loading="lazy" decoding="async" alt="{escape(alt, quote=True)}"></picture></a>\n'
        f'    <figcaption><span class="werktitel">{escape(zeile)}</span><small>{meta}</small></figcaption>\n'
        '  </figure>'
    )


def galerie_erzeugen(werke):
    gruppenlinks = '\n'.join(f'<a href="#{kennung}">{escape(name)}</a>'
                              for _, _, kennung, name in GRUPPEN)
    abschnitte = []
    for gruppe, untergruppe, kennung, name in GRUPPEN:
        auswahl = [w for w in werke if w['gruppe'] == gruppe and
                   (untergruppe is None or w.get('untergruppe') == untergruppe)]
        figuren = '\n'.join(werkfigur(w) for w in auswahl)
        abschnitte.append(f'<section class="fallback-abschnitt" id="{kennung}">\n'
                          f'<h2>{escape(name)}</h2>\n<p class="werkzahl">{len(auswahl)} Werke</p>\n'
                          f'<div class="fallback-werke">\n{figuren}\n</div>\n</section>')
    inhalt = '\n'.join(abschnitte)
    return f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Arbeiten – Einfache Galerie von Christiane Pönisch</title>
<link rel="icon" type="image/png" sizes="48x48" href="favicon.png">
<link rel="stylesheet" href="stil.css">
</head>
<body class="einfache-galerie">
<header class="wrap">
<a class="marke" href="index.html">Christiane Pönisch</a>
<a class="recht-link" href="index.html">Startseite</a>
</header>
<main class="wrap block">
<h1>Arbeiten</h1>
<p class="fallback-einleitung">Einfache Galerie ohne JavaScript. Bilder auswählen, um sie in voller Größe zu öffnen.</p>
<div class="fallback-gruppen" role="navigation" aria-label="Werkgruppen">
{gruppenlinks}
</div>
{inhalt}
</main>
<footer class="wrap"><a class="marke" href="index.html">Christiane Pönisch</a><a class="recht-link" href="impressum.html">Impressum</a><a class="recht-link" href="datenschutz.html">Datenschutz</a></footer>
</body>
</html>
'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Prüfen, ob die Galerie aktuell ist')
    args = parser.parse_args()
    inhalt = galerie_erzeugen(werke_laden())
    if args.check:
        if not ZIEL.exists() or ZIEL.read_text(encoding='utf-8') != inhalt:
            parser.exit(1, 'Die Ersatzgalerie ist nicht aktuell. Bitte erneut erzeugen.\n')
    else:
        ZIEL.write_text(inhalt, encoding='utf-8')
        print(f'{ZIEL.name} aktualisiert.')


if __name__ == '__main__':
    main()
