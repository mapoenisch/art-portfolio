const wand = $('#wand'), arbeitsbereich = $('#arbeiten');
const werkfilter = $('#werkfilter'), malereiGruppen = $('#malerei-gruppen');
const gruppen = [...document.querySelectorAll('#werkgruppen button')];
const untergruppen = [...malereiGruppen.querySelectorAll('button')];
let aktiveGruppe = gruppen[0], aktiveUntergruppe = untergruppen[0];
let auswahl = [];
const gemesseneHoehen = new WeakMap();
let layoutFrame = null;

adresseErgaenzen = url => {
  url.searchParams.set('gruppe', aktiveGruppe.textContent.toLowerCase());
  if(aktiveGruppe.textContent === 'Malerei') url.searchParams.set('untergruppe', aktiveUntergruppe.textContent.toLowerCase());
  else url.searchParams.delete('untergruppe');
};

// Drei Spalten: feste Zuordnung aus werke.js, damit die Nummern spaltenweise von oben nach unten laufen.
// Zwei Spalten: dieselbe Reihenfolge, an der Stelle geteilt, an der beide Spalten etwa gleich lang sind.
function spaltenZuordnen(n, hoehen) {
  if(n === 3) return auswahl.map(w => w.spalte - 1);
  if(n === 1) return auswahl.map(() => 0);
  const gesamt = hoehen.reduce((a, b) => a + b, 0);
  let links = 0;
  return hoehen.map(hoehe => {
    const spalte = links + hoehe / 2 <= gesamt / 2 ? 0 : 1;
    links += hoehe;
    return spalte;
  });
}

function verteilen() {
  const breite = wand.clientWidth;
  const n = breite < 540 ? 1 : breite < 900 ? 2 : 3;
  const spalte = breite / n;
  const boden = Array(n).fill(0), reihe = Array(n).fill(0);
  const figuren = [...wand.querySelectorAll('figure')];
  for(const figur of figuren) figur.style.width = spalte * (n === 1 ? .93 : .84) + 'px';
  const hoehen = figuren.map(figur => {
    const hoehe = figur.offsetHeight;
    gemesseneHoehen.set(figur, hoehe);
    return hoehe;
  });
  const spalten = spaltenZuordnen(n, hoehen);
  figuren.forEach((figur, i) => {
    const x = spalten[i];
    const platz = x + n * reihe[x]++;
    const oben = boden[x] + (n === 1 ? 0 : ((platz * 37) % 5) * spalte * .065);
    // Der seitliche Versatz lässt ausreichend Platz zwischen Nachbarbildern.
    const versatz = n === 1 ? (platz % 2 ? .07 : 0) : (platz % 2 ? .10 : .06);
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
  // Das oberste Werk jeder Spalte ist sofort sichtbar und wird deshalb nicht verzögert geladen.
  if(auswahl.find(x => x.spalte === w.spalte) === w) img.loading = 'eager';
  if(auswahl[0] === w) img.fetchPriority = 'high';
  button.replaceChildren(picture, lupeSymbol());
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

function gruppe({animieren = false, speichern = false, zurAuswahl = false} = {}) {
  gruppen.forEach(b => b.setAttribute('aria-pressed', String(b === aktiveGruppe)));
  untergruppen.forEach(b => b.setAttribute('aria-pressed', String(b === aktiveUntergruppe)));
  const istMalerei = aktiveGruppe.textContent === 'Malerei';
  malereiGruppen.hidden = !istMalerei;
  auswahl = werke.filter(w => w.gruppe === aktiveGruppe.textContent && (!istMalerei || w.untergruppe === aktiveUntergruppe.textContent));
  const anzahl = `${auswahl.length} Werke`;
  $('#zahl').textContent = anzahl;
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
    urlAktualisieren();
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
  const hoehe = werkfilter.offsetHeight;
  const sichtHoehe = window.visualViewport?.height || window.innerHeight;
  const klebend = hoehe <= sichtHoehe * .45 && sichtHoehe - hoehe >= 160;
  werkfilter.classList.toggle('nicht-klebend', !klebend);
  arbeitsbereich.style.setProperty('--filterhoehe', klebend ? `${hoehe}px` : '0px');
}
new ResizeObserver(filterAnpassen).observe(werkfilter);
window.addEventListener('resize', filterAnpassen);
window.visualViewport?.addEventListener('resize', filterAnpassen);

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
function urlWiederherstellen(beimStart = false) {
  const url = new URL(location.href);
  const nummer = url.searchParams.get('werk');
  const werk = werke.find(w => String(w.id) === nummer && gruppen.some(b => b.textContent === w.gruppe));
  const finden = (buttons, name) => buttons.find(b => b.textContent.toLowerCase() === name?.toLowerCase()) || buttons[0];
  const neueGruppe = finden(gruppen, werk?.gruppe || url.searchParams.get('gruppe'));
  const neueUntergruppe = finden(untergruppen, werk?.untergruppe || url.searchParams.get('untergruppe'));
  if(beimStart || aktiveGruppe !== neueGruppe || aktiveUntergruppe !== neueUntergruppe) {
    aktiveGruppe = neueGruppe;
    aktiveUntergruppe = neueUntergruppe;
    gruppe();
  }
  const i = auswahl.indexOf(werk);
  if(i < 0) {
    if(lupe.open) schliessen(false);
    return;
  }
  if(lupe.open && index === i) return;
  const ausloeser = wand.querySelector(`[data-index="${i}"]`);
  if(beimStart) {
    requestAnimationFrame(() => {
      if(location.href !== url.href) return;
      ausloeser.scrollIntoView({behavior: 'instant', block: 'center'});
      oeffnen(auswahl, i, ausloeser, null, false);
    });
  } else oeffnen(auswahl, i, ausloeser, null, false);
}

if(typeof werke !== 'undefined' && Array.isArray(werke) && werke.length) {
  try {
    wand.hidden = false;
    werkfilter.hidden = false;
    $('#galerie-ausfall').hidden = true;
    urlWiederherstellen(true);
    filterAnpassen();
    window.addEventListener('popstate', () => {
      urlWiederherstellen();
      schliessAnfrage = false;
    });
  } catch(fehler) {
    wand.hidden = true;
    werkfilter.hidden = true;
    $('#zahl').textContent = '';
    $('#galerie-ausfall').classList.add('sofort');
    $('#galerie-ausfall').hidden = false;
    console.error('Die interaktive Galerie konnte nicht gestartet werden.', fehler);
  }
}
