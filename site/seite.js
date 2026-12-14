const $ = s => document.querySelector(s);
const wand = $('#wand'), lupe = $('#lupe'), menu = $('#menu');
const gruppen = [...document.querySelectorAll('.gruppen button')];
let auswahl, index, ersteAnsicht = true;
const bild = (w, detail=false) => {
  const datei = w.dateiname || w.id;
  const pfad = detail ? `bilder/${datei}` : `bilder/vorschau/${datei}`;
  const breite = detail ? w.breite : w.vorschau_breite;
  const hoehe = detail ? w.hoehe : w.vorschau_hoehe;
  const webp = detail ? w.detail_webp : w.vorschau_webp;
  const quelle = webp ? `<source srcset="${pfad}.webp" type="image/webp">` : '';
  const alt = [w.titel || `Werk ${w.id}`, 'Christiane Pönisch', w.technik || w.gruppe, w.jahr].filter(Boolean).join(', ');
  return `<picture>${quelle}<img src="${pfad}.jpg" width="${breite}" height="${hoehe}" alt="${alt}" loading="${detail?'eager':'lazy'}"></picture>`;
};
const daten = w => `${w.id}. ${w.titel || '[[PLATZHALTER: Titel]]'}, ${w.jahr || '[[PLATZHALTER: Jahr]]'}<small>${w.masse || '[[PLATZHALTER: Maße]]'} · ${w.technik || w.gruppe}</small>`;
function verteilen(){
  const breite = wand.clientWidth;
  const n = breite<540 ? 1 : breite<900 ? 2 : 3;
  const spalte = breite/n;
  const boden = Array(n).fill(0);
  wand.querySelectorAll('figure').forEach((el,i)=>{
    const x = boden.indexOf(Math.min(...boden));
    const oben = boden[x]+(n===1?0:((i*37)%5)*spalte*.065);
    el.style.width = spalte*(n===1?.93:.84)+'px';
    // Den seitlichen Versatz begrenzen, damit zwischen Nachbarbildern Platz bleibt.
    const versatz = n === 1 ? (i % 2 ? .07 : 0) : (i % 2 ? .10 : .06);
    el.style.left = spalte * (x + versatz) + 'px';
    el.style.top = oben+'px';
    boden[x] = oben+el.offsetHeight+(n===1?42:66);
  });
  wand.style.height = auswahl.length?Math.max(...boden)+'px':'auto';
}
function gruppe(button){
  gruppen.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  auswahl = werke.filter(w=>w.gruppe===button.textContent);
  $('#zahl').textContent = auswahl.length ? auswahl.length+' Werke':'';
  wand.innerHTML = auswahl.map((w,i)=>`<figure style="--i:${Math.min(i,8)}"><button data-index="${i}">${bild(w)}</button><figcaption>${daten(w)}</figcaption></figure>`).join('');
  if(!ersteAnsicht) wand.classList.add('einblenden');
  ersteAnsicht = false;
  verteilen();
}
gruppen.forEach(b=>b.onclick=()=>gruppe(b));
gruppe(gruppen[0]);
new ResizeObserver(verteilen).observe(wand);
function zeigen(i){
  index = (i+auswahl.length)%auswahl.length;
  const w = auswahl[index];
  $('#gross').innerHTML = bild(w,true);
  $('#stand').textContent = w.gruppe+' · '+(index+1)+' / '+auswahl.length;
  $('#daten').innerHTML = daten(w);
  if(!lupe.open) lupe.showModal();
}
wand.onclick=e=>{
  const button=e.target.closest('button');
  if(button) zeigen(Number(button.dataset.index));
};
const [closeButton,prev,next] = lupe.querySelectorAll('button');
closeButton.onclick=()=>lupe.close();
prev.onclick=()=>zeigen(index-1);
next.onclick=()=>zeigen(index+1);
lupe.onkeydown=e=>{
  if(e.key==='ArrowRight') next.click();
  if(e.key==='ArrowLeft') prev.click();
};
menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',e=>{if(e.target!==menu)menu.setAttribute('aria-expanded','false')});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    menu.setAttribute('aria-expanded','false');menu.focus();
  }
});
document.querySelectorAll('[data-recht]').forEach(b=>b.onclick=()=>{
  $('#thema').textContent=b.textContent;
  $('#recht p').textContent='[[PLATZHALTER: '+(b.textContent==='Datenschutz'?'Datenschutzerklärung':'Impressum')+']]';
  $('#recht').showModal();
});
const mail = $('#mail');
const { name, domain } = mail.dataset;
if (name && domain) {
  const link = document.createElement('a');
  link.textContent = `${name}@${domain}`;
  link.href = `mailto:${link.textContent}`;
  mail.replaceChildren(link);
}
