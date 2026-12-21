const $ = s => document.querySelector(s);
const wand = $('#wand'), lupe = $('#lupe'), menu = $('#menu');
const werkfilter = $('#werkfilter'), malereiGruppen = $('#malerei-gruppen');
const galerieMenue = $('#galerie-menue'), arbeitsbereich = $('#arbeiten');
const galerieKopfleiste = $('#galerie-kopfleiste');
const gruppen = [...document.querySelectorAll('#werkgruppen button')];
const untergruppen = [...malereiGruppen.querySelectorAll('button')];
const selbstportraitButtons = [...document.querySelectorAll('[data-selbstportrait]')];
const selbstportraits = selbstportraitButtons.map(button => {
  const img = button.querySelector('img');
  const bildquelle = img.getAttribute('src');
  return {
    id: bildquelle.split('/').pop().replace('christiane-poenisch-', '').replace('.jpg', ''),
    dateiname: bildquelle.split('/').pop().replace('.jpg', ''),
    gruppe: 'Selbstportraits',
    titel: img.alt.replace(' von Christiane Pönisch', '').replace(/\.$/, ''),
    beschreibung: img.alt,
    breite: Number(img.getAttribute('width')),
    hoehe: Number(img.getAttribute('height')),
    detail_webp: true
  };
});
let aktiveGruppe = gruppen[0], aktiveUntergruppe = untergruppen[0];
let auswahl = [], dialogAuswahl = [], index = 0, rueckkehr;
const gemesseneHoehen = new WeakMap();
let layoutFrame = null;

const werkname = w => w.gruppe === 'Selbstportraits' ? w.titel :
  (w.titel || `Werk Nr. ${w.id} · ${w.untergruppe || w.gruppe}`);
const beschreibung = w => w.beschreibung || [
  w.titel || `Werk Nr. ${w.id}`,
  w.motiv,
  'Christiane Pönisch',
  w.technik || w.untergruppe || w.gruppe,
  w.jahr
].filter(Boolean).join(', ');

function bild(w, detail = false, neu = false) {
  const datei = w.dateiname || w.id;
  const pfad = detail ? `bilder/${datei}` : `bilder/vorschau/${datei}`;
  const breite = detail ? w.breite : w.vorschau_breite;
  const hoehe = detail ? w.hoehe : w.vorschau_hoehe;
  const webp = detail ? w.detail_webp : w.vorschau_webp;
  const zusatz = neu ? `?erneut=${Date.now()}` : '';
  const picture = document.createElement('picture');
  if(webp) {
    const source = document.createElement('source');
    source.type = 'image/webp';
    source.srcset = `${pfad}.webp${zusatz}`;
    picture.append(source);
  }
  const img = document.createElement('img');
  img.width = breite;
  img.height = hoehe;
  img.alt = beschreibung(w);
  img.loading = detail ? 'eager' : 'lazy';
  img.decoding = 'async';
  img.src = `${pfad}.jpg${zusatz}`;
  picture.append(img);
  return picture;
}

function technikErklaeren(technik) {
  return technik.replace(/\bEA\b/g, 'EA (Künstlerabzug)')
    .replace(/\b(\d+)\/(\d+)\b/g, '$1/$2 (Abzug $1 von $2)');
}

function daten(w, ziel) {
  ziel.replaceChildren();
  const istMalerei = w.gruppe === 'Malerei';
  const istSelbstportrait = w.gruppe === 'Selbstportraits';
  const titelzeile = document.createElement('span');
  titelzeile.className = 'werktitel';
  if(istSelbstportrait) titelzeile.textContent = w.titel;
  else if(istMalerei && !w.titel && !w.jahr) titelzeile.textContent = `${w.id} · ohne Titel u. Jahr`;
  else titelzeile.textContent = [w.titel || 'ohne Titel', w.jahr || 'ohne Jahr'].join(', ');
  ziel.append(titelzeile);
  if(istSelbstportrait) return;

  const details = [w.masse || (istMalerei ? '[[Platzhalter Breite x Höhe]]' : ''),
    w.technik ? technikErklaeren(w.technik) : w.gruppe].filter(Boolean).join(' · ');
  const klein = document.createElement('small');
  klein.textContent = details;
  if(!istMalerei || w.titel || w.jahr) {
    const nummer = document.createElement('span');
    nummer.className = 'werknummer';
    nummer.textContent = `Nr. ${w.id} · `;
    klein.prepend(nummer);
  }
  ziel.append(klein);
}

function verteilen() {
  const breite = wand.clientWidth;
  const n = breite < 540 ? 1 : breite < 900 ? 2 : 3;
  const spalte = breite / n;
  const boden = Array(n).fill(0);
  const figuren = [...wand.querySelectorAll('figure')];
  for(const figur of figuren) figur.style.width = spalte * (n === 1 ? .93 : .84) + 'px';
  const hoehen = figuren.map(figur => {
    const hoehe = figur.offsetHeight;
    gemesseneHoehen.set(figur, hoehe);
    return hoehe;
  });
  figuren.forEach((figur, i) => {
    const x = boden.indexOf(Math.min(...boden));
    const oben = boden[x] + (n === 1 ? 0 : ((i * 37) % 5) * spalte * .065);
    // Der seitliche Versatz lässt ausreichend Platz zwischen Nachbarbildern.
    const versatz = n === 1 ? (i % 2 ? .07 : 0) : (i % 2 ? .10 : .06);
    figur.style.left = spalte * (x + versatz) + 'px';
    figur.style.top = oben + 'px';
    boden[x] = oben + hoehen[i] + (n === 1 ? 42 : 66);
  });
  wand.style.height = figuren.length ? Math.max(...boden) + 'px' : 'auto';
}

function layoutEinplanen() {
  if(layoutFrame !== null) return;
  layoutFrame = requestAnimationFrame(() => {
    layoutFrame = null;
    verteilen();
  });
}
const figurObserver = new ResizeObserver(eintraege => {
  if(eintraege.some(({target}) => target.isConnected && target.offsetHeight !== gemesseneHoehen.get(target))) {
    layoutEinplanen();
  }
});

function vorschauLaden(figur, w, neu = false) {
  const button = figur.querySelector('[data-index]');
  const erneut = figur.querySelector('[data-vorschau-neu]');
  const picture = bild(w, false, neu);
  const img = picture.querySelector('img');
  button.replaceChildren(picture);
  button.classList.remove('bildfehler', 'bildlaedt');
  button.removeAttribute('aria-describedby');
  erneut.hidden = true;
  let ladestatus;
  if(neu) {
    img.loading = 'eager';
    ladestatus = document.createElement('span');
    ladestatus.className = 'vorschau-ladestatus';
    ladestatus.id = `vorschau-status-${w.id}`;
    ladestatus.textContent = 'Vorschau wird geladen …';
    button.classList.add('bildlaedt');
    button.setAttribute('aria-describedby', ladestatus.id);
    button.append(ladestatus);
    $('#galerie-status').textContent = `${werkname(w)}. Vorschau wird geladen.`;
  }
  const geladen = () => {
    if(!picture.isConnected || !neu) return;
    ladestatus.remove();
    button.classList.remove('bildlaedt');
    button.removeAttribute('aria-describedby');
    $('#galerie-status').textContent = `${werkname(w)}. Vorschau geladen.`;
  };
  const fehlgeschlagen = () => {
    if(!picture.isConnected || button.classList.contains('bildfehler')) return;
    ladestatus?.remove();
    button.classList.remove('bildlaedt');
    const meldung = document.createElement('span');
    meldung.className = 'vorschau-fehler';
    meldung.id = `vorschau-fehler-${w.id}`;
    meldung.textContent = 'Vorschau nicht verfügbar. Werk ansehen.';
    button.classList.add('bildfehler');
    button.append(meldung);
    button.setAttribute('aria-describedby', meldung.id);
    erneut.hidden = false;
    if(neu) $('#galerie-status').textContent = `${werkname(w)}. Vorschau konnte nicht geladen werden.`;
    layoutEinplanen();
  };
  img.addEventListener('load', geladen, {once: true});
  img.addEventListener('error', fehlgeschlagen, {once: true});
  if(img.complete) {
    if(img.naturalWidth) geladen();
    else fehlgeschlagen();
  }
}

function werkfigur(w, i) {
  const figur = document.createElement('figure');
  figur.style.setProperty('--i', Math.min(i, 2));
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.index = i;
  button.setAttribute('aria-label', `${beschreibung(w)} – vergrößern`);
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'lupe');
  const beschriftung = document.createElement('figcaption');
  daten(w, beschriftung);
  const erneut = document.createElement('button');
  erneut.type = 'button';
  erneut.dataset.vorschauNeu = i;
  erneut.className = 'vorschau-neu';
  erneut.textContent = 'Vorschau erneut laden';
  erneut.setAttribute('aria-label', `Vorschau erneut laden – Werk Nr. ${w.id}`);
  erneut.hidden = true;
  figur.append(button, beschriftung, erneut);
  return figur;
}

function urlAktualisieren(w = null, zurGalerie = false, neuerEintrag = false) {
  const url = new URL(location.href);
  url.searchParams.set('gruppe', aktiveGruppe.textContent.toLowerCase());
  if(aktiveGruppe.textContent === 'Malerei') url.searchParams.set('untergruppe', aktiveUntergruppe.textContent.toLowerCase());
  else url.searchParams.delete('untergruppe');
  if(w) {
    url.searchParams.set('werk', w.id);
    url.hash = w.gruppe === 'Selbstportraits' ? 'ueber' : 'arbeiten';
  } else {
    url.searchParams.delete('werk');
    if(zurGalerie) url.hash = 'arbeiten';
  }
  if(neuerEintrag) history.pushState({portfolioWerk: true}, '', url);
  else history.replaceState(w ? history.state : null, '', url);
}

function gruppe({animieren = false, speichern = false, zurAuswahl = false} = {}) {
  gruppen.forEach(b => b.setAttribute('aria-pressed', String(b === aktiveGruppe)));
  untergruppen.forEach(b => b.setAttribute('aria-pressed', String(b === aktiveUntergruppe)));
  const istMalerei = aktiveGruppe.textContent === 'Malerei';
  malereiGruppen.hidden = !istMalerei;
  auswahl = werke.filter(w => w.gruppe === aktiveGruppe.textContent && (!istMalerei || w.untergruppe === aktiveUntergruppe.textContent));
  const anzahl = `${auswahl.length} Werke`;
  $('#zahl').textContent = anzahl;
  const verfahren = {
    Hochdruck: 'Beim Hochdruck wird Farbe von den erhabenen Stellen der Druckform auf Papier übertragen.',
    Tiefdruck: 'Beim Tiefdruck gelangt Farbe aus den Vertiefungen der Druckform auf Papier.'
  };
  $('#verfahren-hinweis').textContent = verfahren[aktiveGruppe.textContent] || '';
  $('#verfahren-hinweis').hidden = istMalerei;
  $('#galerie-status').textContent = `${aktiveGruppe.textContent}${istMalerei ? `, ${aktiveUntergruppe.textContent}` : ''}: ${anzahl}`;
  wand.classList.toggle('einblenden', animieren);
  const figuren = auswahl.map(werkfigur);
  figurObserver.disconnect();
  wand.replaceChildren(...figuren);
  figuren.forEach((figur, i) => vorschauLaden(figur, auswahl[i]));
  if(layoutFrame !== null) {
    cancelAnimationFrame(layoutFrame);
    layoutFrame = null;
  }
  verteilen();
  figuren.forEach(figur => figurObserver.observe(figur));
  if(speichern) {
    urlAktualisieren(null, true);
    if(zurAuswahl) $('#arbeiten').scrollIntoView({behavior: 'instant', block: 'start'});
  }
}

let letzterWechsel = -Infinity;
function wechsel(b, e, untergruppe = false) {
  if(b === (untergruppe ? aktiveUntergruppe : aktiveGruppe)) return;
  const zurAuswahl = werkfilter.getBoundingClientRect().top <= 1;
  const jetzt = performance.now();
  const animieren = e.detail > 0 && jetzt - letzterWechsel >= 250;
  letzterWechsel = jetzt;
  if(untergruppe) aktiveUntergruppe = b;
  else aktiveGruppe = b;
  gruppe({animieren, speichern: true, zurAuswahl});
}

gruppen.forEach(b => b.onclick = e => wechsel(b, e));
untergruppen.forEach(b => b.onclick = e => wechsel(b, e, true));

let letzteBreite = wand.clientWidth;
new ResizeObserver(() => {
  if(wand.clientWidth === letzteBreite) return;
  letzteBreite = wand.clientWidth;
  layoutEinplanen();
}).observe(wand);
document.fonts.ready.then(layoutEinplanen);
function filterAnpassen() {
  const gruppenhoehe = werkfilter.offsetHeight;
  const kopfhoehe = galerieKopfleiste.offsetHeight;
  const sichtHoehe = window.visualViewport?.height || window.innerHeight;
  const gesamt = gruppenhoehe + kopfhoehe;
  const genuegendPlatz = hoehe => hoehe <= sichtHoehe * .45 && sichtHoehe - hoehe >= 160;
  const filterKlebend = genuegendPlatz(gesamt);
  const kopfKlebend = filterKlebend || genuegendPlatz(kopfhoehe);
  werkfilter.classList.toggle('nicht-klebend', !filterKlebend);
  galerieKopfleiste.classList.toggle('nicht-klebend', !kopfKlebend);
  arbeitsbereich.style.setProperty('--gruppenhoehe', filterKlebend ? `${gruppenhoehe}px` : '0px');
  arbeitsbereich.style.setProperty('--filterhoehe', `${(filterKlebend ? gruppenhoehe : 0) + (kopfKlebend ? kopfhoehe : 0)}px`);
}
const filterObserver = new ResizeObserver(filterAnpassen);
filterObserver.observe(werkfilter);
filterObserver.observe(galerieKopfleiste);
window.addEventListener('resize', filterAnpassen);
window.visualViewport?.addEventListener('resize', filterAnpassen);

galerieMenue.addEventListener('click', () => {
  requestAnimationFrame(() => {
    if(getComputedStyle(menu).display !== 'none') {
      menu.setAttribute('aria-expanded', 'true');
      menu.focus({preventScroll: true});
    } else $('#nav a').focus({preventScroll: true});
  });
});

const gross = $('#gross'), bildstatus = $('#bildstatus'), bildmeldung = $('#bildmeldung');
const retryButton = $('#bild-neu');
const closeButton = lupe.querySelector('[aria-label="Schließen"]');
const prev = lupe.querySelector('[aria-label="Vorheriges Werk"]');
const next = lupe.querySelector('[aria-label="Nächstes Werk"]');
let ladeTimer;
let schliessAnfrage = false;

function bildstatusSetzen(text = '', fehler = false) {
  bildmeldung.textContent = text;
  bildstatus.hidden = !text;
  retryButton.hidden = !fehler;
  gross.setAttribute('aria-busy', String(text !== '' && !fehler));
}

function detailLaden(w, neu = false) {
  clearTimeout(ladeTimer);
  bildstatusSetzen();
  const picture = bild(w, true, neu);
  const img = picture.querySelector('img');
  gross.replaceChildren(picture);
  gross.setAttribute('aria-busy', 'true');
  const fertig = () => {
    if(!picture.isConnected) return;
    clearTimeout(ladeTimer);
    const hatGewartet = !bildstatus.hidden;
    img.classList.remove('detail-unfertig');
    bildstatusSetzen();
    if(hatGewartet) $('#lupe-status').textContent = `${werkname(w)}. Bild geladen.`;
  };
  const fehler = () => {
    if(!picture.isConnected) return;
    clearTimeout(ladeTimer);
    img.classList.add('detail-unfertig');
    bildstatusSetzen('Das Bild konnte nicht geladen werden.', true);
    $('#lupe-status').textContent = `${werkname(w)}. Das Bild konnte nicht geladen werden.`;
  };
  img.classList.add('detail-unfertig');
  img.addEventListener('load', fertig, {once: true});
  img.addEventListener('error', fehler, {once: true});
  ladeTimer = setTimeout(() => {
    if(picture.isConnected) {
      bildstatusSetzen('Bild wird geladen …');
      $('#lupe-status').textContent = `${werkname(w)}. Bild wird geladen.`;
    }
  }, 150);
  if(img.complete) {
    if(img.naturalWidth) fertig();
    else fehler();
  }
}

function zeigen(i, speichern = true) {
  index = Math.max(0, Math.min(i, dialogAuswahl.length - 1));
  const fokus = document.activeElement;
  prev.disabled = index === 0;
  next.disabled = index === dialogAuswahl.length - 1;
  if(fokus === prev && prev.disabled) (next.disabled ? closeButton : next).focus();
  if(fokus === next && next.disabled) (prev.disabled ? closeButton : prev).focus();
  const w = dialogAuswahl[index];
  const stand = [w.gruppe, w.untergruppe, `${index + 1} / ${dialogAuswahl.length}`].filter(Boolean).join(' · ');
  $('#stand').textContent = stand;
  daten(w, $('#daten'));
  $('#lupe-status').textContent = `${stand}. ${beschreibung(w)}`;
  detailLaden(w);
  if(speichern) urlAktualisieren(w);
}

function oeffnen(liste, i, ausloeser, e, speichern = true) {
  dialogAuswahl = liste;
  rueckkehr = ausloeser;
  lupe.classList.toggle('ohne-motion', !e || e.detail === 0);
  if(!lupe.open) lupe.showModal();
  zeigen(i, false);
  if(speichern) urlAktualisieren(dialogAuswahl[index], false, true);
}

wand.onclick = e => {
  const retry = e.target.closest('[data-vorschau-neu]');
  if(retry) {
    vorschauLaden(retry.closest('figure'), auswahl[Number(retry.dataset.vorschauNeu)], true);
    layoutEinplanen();
    retry.closest('figure').querySelector('[data-index]').focus();
    return;
  }
  const button = e.target.closest('[data-index]');
  if(button) oeffnen(auswahl, Number(button.dataset.index), button, e);
};
closeButton.onclick = () => schliessen();
prev.onclick = () => zeigen(index - 1);
next.onclick = () => zeigen(index + 1);
retryButton.onclick = () => {
  closeButton.focus();
  detailLaden(dialogAuswahl[index], true);
};
function schliessen(speichern = true) {
  if(!lupe.open) return;
  if(speichern && history.state?.portfolioWerk) {
    if(!schliessAnfrage) {
      schliessAnfrage = true;
      history.back();
    }
    return;
  }
  const fokusZurueck = speichern || schliessAnfrage;
  schliessAnfrage = false;
  lupe.close();
  clearTimeout(ladeTimer);
  gross.replaceChildren();
  bildstatusSetzen();
  if(speichern) urlAktualisieren();
  if(fokusZurueck && rueckkehr?.isConnected) {
    const ausloeser = rueckkehr;
    if(speichern) ausloeser.focus({preventScroll: true});
    else requestAnimationFrame(() => {
      if(!lupe.open && ausloeser.isConnected) ausloeser.focus({preventScroll: true});
    });
  }
}
lupe.addEventListener('cancel', e => {
  e.preventDefault();
  schliessen();
});
lupe.onkeydown = e => {
  if(e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    zeigen(index + (e.key === 'ArrowRight' ? 1 : -1));
  }
};

function urlWiederherstellen(beimStart = false) {
  const url = new URL(location.href);
  const werk = [...werke, ...selbstportraits].find(w => String(w.id) === url.searchParams.get('werk'));
  const istSelbstportrait = werk?.gruppe === 'Selbstportraits';
  const gruppenname = werk && !istSelbstportrait ? werk.gruppe : url.searchParams.get('gruppe');
  const untergruppenname = werk?.untergruppe || url.searchParams.get('untergruppe');
  const neueGruppe = gruppen.find(b => b.textContent.toLowerCase() === gruppenname?.toLowerCase()) || gruppen[0];
  const neueUntergruppe = untergruppen.find(b => b.textContent.toLowerCase() === untergruppenname?.toLowerCase()) || untergruppen[0];
  if(beimStart || aktiveGruppe !== neueGruppe || aktiveUntergruppe !== neueUntergruppe) {
    aktiveGruppe = neueGruppe;
    aktiveUntergruppe = neueUntergruppe;
    gruppe();
  }

  const liste = istSelbstportrait ? selbstportraits : auswahl;
  const i = liste.indexOf(werk);
  if(i < 0) {
    if(lupe.open) schliessen(false);
    return;
  }
  if(lupe.open && dialogAuswahl === liste && index === i) return;

  const ausloeser = istSelbstportrait ? selbstportraitButtons[i] : wand.querySelector(`[data-index="${i}"]`);
  if(beimStart) {
    requestAnimationFrame(() => {
      if(location.href !== url.href) return;
      ausloeser.scrollIntoView({behavior: 'instant', block: 'center'});
      oeffnen(liste, i, ausloeser, null, false);
    });
  } else {
    oeffnen(liste, i, ausloeser, null, false);
  }
}
if(typeof werke !== 'undefined' && Array.isArray(werke) && werke.length) {
  try {
    wand.hidden = false;
    urlWiederherstellen(true);
    if(auswahl.length) {
      werkfilter.hidden = false;
      galerieKopfleiste.hidden = false;
      $('#galerie-hinweis').hidden = false;
      $('#galerie-ausfall').hidden = true;
      selbstportraitButtons.forEach((b, i) => {
        b.setAttribute('aria-haspopup', 'dialog');
        b.setAttribute('aria-controls', 'lupe');
        b.onclick = e => {
          e.preventDefault();
          oeffnen(selbstportraits, i, b, e);
        };
      });
      filterAnpassen();
      window.addEventListener('popstate', () => {
        urlWiederherstellen();
        schliessAnfrage = false;
      });
    } else wand.hidden = true;
  } catch(fehler) {
    wand.hidden = true;
    werkfilter.hidden = true;
    galerieKopfleiste.hidden = true;
    $('#galerie-hinweis').hidden = true;
    $('#galerie-ausfall').hidden = false;
    console.error('Die interaktive Galerie konnte nicht gestartet werden.', fehler);
  }
}

menu.onclick = () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
menu.hidden = false;
document.addEventListener('click', e => {
  if(e.target !== menu) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('pointerdown', () => document.documentElement.classList.remove('tastatur-bedienung'));
document.addEventListener('keydown', e => {
  document.documentElement.classList.add('tastatur-bedienung');
  if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
