const $ = s => document.querySelector(s);
const menu = $('#menu');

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
