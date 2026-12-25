#!/usr/bin/env python3
"""Erzeugt die JavaScript-unabhängige Galerie aus dem Werkverzeichnis."""

import argparse
import json
import re
from html import escape
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ZIEL = ROOT / 'site' / 'alle-werke.html'
BASIS = 'https://christiane-poenisch.de/'
TITEL = 'Alle Werke: Druckgrafik und Malerei von Christiane Pönisch'
BESCHREIBUNG = ('Alle gezeigten Werke von Christiane Pönisch auf einer Seite: Hochdruck, Tiefdruck, '
                'Stillleben und Portraits mit Titel, Jahr, Maßen und Technik.')
GRUPPEN = (
    ('Hochdruck', None, 'hochdruck', 'Hochdruck'),
    ('Tiefdruck', None, 'tiefdruck', 'Tiefdruck'),
    ('Malerei', 'Stillleben', 'stillleben', 'Malerei · Stillleben'),
    ('Malerei', 'Portrait', 'portrait', 'Malerei · Portrait'),
)


def werke_laden():
    quelle = (ROOT / 'site' / 'werke.js').read_text(encoding='utf-8')
    return json.loads(quelle.split('=', 1)[1].strip().removesuffix(';'))


def technik_kurz(technik):
    """Wie technikKurz() in site/werkseite.js."""
    return re.sub(r', Handabzug$', '', re.sub(r'^(Hochdruck|Tiefdruck), ', '', technik))


def werkfigur(werk):
    nummer = werk['id']
    titel = werk.get('titel')
    jahr = werk.get('jahr')
    technik = werk.get('technik') or werk['gruppe']
    motiv = werk.get('motiv')
    alt = ', '.join(filter(None, [titel or f'Werk Nr. {nummer}', motiv,
                                   'Christiane Pönisch', technik, jahr]))
    angaben = (f'{titel or "ohne Titel"}, {jahr or "ohne Jahr"}' if titel or jahr
               else 'ohne Titel u. Jahr')
    zeile = f'{nummer} · {angaben}'
    masse = werk.get('masse') or '[[Platzhalter Breite x Höhe]]'
    meta = escape(f'{masse} · {technik_kurz(technik)}')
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


def strukturierte_daten(werke):
    """Werkliste für Suchmaschinen; geschätzte Maße („ca.“) bleiben bewusst weg."""
    liste = []
    for werk in werke:
        datei = werk.get('dateiname') or str(werk['id'])
        eintrag = {
            '@type': 'VisualArtwork',
            'name': werk.get('titel') or f'Ohne Titel (Werk Nr. {werk["id"]})',
            'creator': {'@id': f'{BASIS}#person'},
            'artform': 'Malerei' if werk['gruppe'] == 'Malerei' else 'Druckgrafik',
            'artMedium': technik_kurz(werk.get('technik') or werk['gruppe']),
            'image': f'{BASIS}bilder/{datei}.jpg',
        }
        if re.fullmatch(r'\d{4}', werk.get('jahr') or ''):
            eintrag['dateCreated'] = werk['jahr']
        liste.append({'@type': 'ListItem', 'position': len(liste) + 1, 'item': eintrag})
    daten = {
        '@context': 'https://schema.org',
        '@graph': [
            {'@type': 'Person', '@id': f'{BASIS}#person', 'name': 'Christiane Pönisch', 'url': BASIS},
            {'@type': 'CollectionPage', '@id': f'{BASIS}{ZIEL.name}', 'url': f'{BASIS}{ZIEL.name}',
             'name': TITEL, 'inLanguage': 'de', 'about': {'@id': f'{BASIS}#person'},
             'mainEntity': {'@type': 'ItemList', 'numberOfItems': len(liste), 'itemListElement': liste}},
        ],
    }
    return json.dumps(daten, ensure_ascii=False, indent=1).replace('</', '<\\/')


def galerie_erzeugen(werke):
    gruppenlinks = '\n'.join(f'<a href="#{kennung}">{escape(name)}</a>'
                              for _, _, kennung, name in GRUPPEN)
    abschnitte = []
    gezeigt = []
    for gruppe, untergruppe, kennung, name in GRUPPEN:
        auswahl = [w for w in werke if w['gruppe'] == gruppe and
                   (untergruppe is None or w.get('untergruppe') == untergruppe)]
        gezeigt += auswahl
        figuren = '\n'.join(werkfigur(w) for w in auswahl)
        abschnitte.append(f'<section class="fallback-abschnitt" id="{kennung}">\n'
                          f'<h2>{escape(name)}</h2>\n<p class="werkzahl">{len(auswahl)} Werke</p>\n'
                          f'<div class="fallback-werke">\n{figuren}\n</div>\n</section>')
    inhalt = '\n'.join(abschnitte)
    return f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#FFF9EC">
<title>{TITEL}</title>
<meta name="description" content="{BESCHREIBUNG}">
<link rel="canonical" href="{BASIS}{ZIEL.name}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Christiane Pönisch">
<meta property="og:locale" content="de_DE">
<meta property="og:title" content="{TITEL}">
<meta property="og:description" content="{BESCHREIBUNG}">
<meta property="og:image" content="{BASIS}bilder/7-Weststrand-2025.jpg">
<meta property="og:image:alt" content="Weststrand (2025), Hochdruck von Christiane Pönisch">
<meta property="og:url" content="{BASIS}{ZIEL.name}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="48x48" href="favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
<link rel="preload" href="schriften/oswald.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="schriften/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stil.css">
<script type="application/ld+json">
{strukturierte_daten(gezeigt)}
</script>
<script defer src="seite.js"></script>
</head>
<body class="einfache-galerie">
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="wrap">
<a class="marke" href="./">Christiane Pönisch</a>
<button id="menu" aria-controls="nav" aria-expanded="false" hidden>Menü</button>
<nav id="nav" aria-label="Hauptmenü">
<a href="rundgang.html">Rundgang</a><a href="arbeiten.html">Arbeiten</a><a href="ueber-mich.html">Über Mich</a><a href="kontakt.html">Kontakt</a>
<form class="suche" role="search" action="arbeiten.html"><input id="suche" name="suche" type="search" placeholder="Werk suchen …" aria-label="Werk suchen" autocomplete="off"><button aria-label="Suchen"><svg class="symbol" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg></button></form>
</nav>
</header>
<main id="inhalt" tabindex="-1" class="wrap block">
<h1 class="seitentitel">Alle Werke</h1>
<p class="fallback-einleitung">Druckgrafik und Malerei von Christiane Pönisch auf einer Seite. Ein Klick auf das Bild öffnet es in voller Größe.</p>
<div class="fallback-gruppen" role="navigation" aria-label="Werkgruppen">
{gruppenlinks}
</div>
{inhalt}
</main>
<footer class="wrap"><a class="marke" href="./">Christiane Pönisch</a><a class="recht-link" href="impressum.html">Impressum</a><a class="recht-link" href="datenschutz.html">Datenschutz</a></footer>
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
