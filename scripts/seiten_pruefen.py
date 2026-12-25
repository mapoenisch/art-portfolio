#!/usr/bin/env python3
"""Prüft die Website in site/ vor der Veröffentlichung.

Kontrolliert noindex, Titel, Beschreibung, Canonical, Sitemap sowie interne Links, Bilder und Anker.
"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

SITE = Path(__file__).resolve().parents[1] / "site"
BASIS = "https://christiane-poenisch.de/"
OHNE_INDEX = {"404.html", "datenschutz.html", "impressum.html"}


class Seite(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.robots, self.beschreibung, self.canonical, self.og_url = "", "", None, None
        self.titel, self.im_titel, self.ids, self.ziele = "", False, set(), []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = {k: v or "" for k, v in attrs}
        self.ids.add(a.get("id"))
        if tag == "title":
            self.im_titel = True
        elif tag == "meta":
            if a.get("name", "").lower() in ("robots", "googlebot"):
                self.robots += a.get("content", "").lower()
            elif a.get("name") == "description":
                self.beschreibung = a.get("content", "")
            elif a.get("property") == "og:url":
                self.og_url = a.get("content")
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
            return
        self.ziele += [a[k] for k in ("href", "src") if a.get(k)]
        self.ziele += [teil.split()[0] for teil in a.get("srcset", "").split(",") if teil.strip()]

    def handle_endtag(self, tag):
        if tag == "title":
            self.im_titel = False

    def handle_data(self, daten):
        if self.im_titel:
            self.titel += daten


def adresse(name):
    return BASIS + ("" if name == "index.html" else name)


def main():
    seiten = {p.name: Seite(p.read_text(encoding="utf-8")) for p in sorted(SITE.glob("*.html"))}
    fehler = []
    titel, beschreibungen = {}, {}
    for name, s in seiten.items():
        gesperrt = "noindex" in s.robots or "none" in s.robots
        if name in OHNE_INDEX:
            if not gesperrt:
                fehler.append(f"{name}: noindex fehlt")
        else:
            if gesperrt:
                fehler.append(f"{name}: noindex darf hier nicht stehen")
            if not s.titel.strip() or not s.beschreibung.strip():
                fehler.append(f"{name}: Titel oder Beschreibung fehlt")
            if s.canonical != adresse(name) or s.og_url != adresse(name):
                fehler.append(f"{name}: Canonical oder og:url ist nicht {adresse(name)}")
            for art, wert, bekannt in (("Titel", s.titel, titel), ("Beschreibung", s.beschreibung, beschreibungen)):
                if wert in bekannt:
                    fehler.append(f"{name}: {art} wie in {bekannt[wert]}")
                bekannt[wert] = name
        for ziel in s.ziele:
            if re.match(r"[a-z][a-z0-9+.-]*:|//", ziel, re.I):
                continue
            pfad, _, anker = ziel.partition("#")
            pfad = pfad.split("?")[0]
            datei = name if not pfad else pfad.removeprefix("/").removeprefix("./") or "index.html"
            if not (SITE / datei).is_file():
                fehler.append(f"{name}: Ziel fehlt: {ziel}")
            elif anker and datei in seiten and anker not in seiten[datei].ids:
                fehler.append(f"{name}: Anker fehlt: {ziel}")
    sitemap = set(re.findall(r"<loc>(.*?)</loc>", (SITE / "sitemap.xml").read_text(encoding="utf-8")))
    soll = {adresse(n) for n in seiten if n not in OHNE_INDEX}
    fehler += [f"sitemap.xml: fehlt {u}" for u in sorted(soll - sitemap)]
    fehler += [f"sitemap.xml: gehört nicht hinein {u}" for u in sorted(sitemap - soll)]
    if "noindex" in (SITE / "_headers").read_text(encoding="utf-8").lower():
        fehler.append("_headers: enthält noindex")
    if fehler:
        sys.exit("\n".join(fehler))
    print(f"{len(seiten)} Seiten geprüft, alles in Ordnung")


if __name__ == "__main__":
    main()
