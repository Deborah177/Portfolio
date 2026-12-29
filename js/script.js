// Menu mobile
const menu = document.querySelector('.menu');
const burger = document.querySelector('.burger');
function basculerMenu(ouvert) {
  menu.classList.toggle('ouvert', ouvert);
  burger.setAttribute('aria-expanded', ouvert);
}
burger.addEventListener('click', () => basculerMenu(!menu.classList.contains('ouvert')));
menu.querySelectorAll('a').forEach(lien => lien.addEventListener('click', () => basculerMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') basculerMenu(false); });

// Bibliothèque de projets : un clic sur une tranche ouvre le livre et sa fiche
const livres = [...document.querySelectorAll('.livre')];
function ouvrir(livre) {
  livres.forEach(l => {
    const actif = l === livre;
    l.setAttribute('aria-selected', actif);
    l.tabIndex = actif ? 0 : -1;
    document.getElementById(l.getAttribute('aria-controls')).hidden = !actif;
  });
}
livres.forEach((livre, i) => {
  livre.addEventListener('click', () => ouvrir(livre));
  livre.addEventListener('keydown', e => {
    const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!pas) return;
    e.preventDefault();
    const suivant = livres[(i + pas + livres.length) % livres.length];
    ouvrir(suivant);
    suivant.focus();
  });
});

// Visionneuse : agrandit les images des liens data-zoom
const zooms = [...document.querySelectorAll('[data-zoom]')];
if (zooms.length) {
  const boite = document.createElement('dialog');
  boite.className = 'visionneuse';
  boite.setAttribute('aria-label', 'Image agrandie');
  boite.innerHTML = '<img alt=""><button class="fermer" type="button">Fermer</button><button class="avant" type="button">Précédente</button><button class="apres" type="button">Suivante</button>';
  document.body.append(boite);
  const grande = boite.querySelector('img');
  let position = 0;
  const montrer = i => {
    position = (i + zooms.length) % zooms.length;
    grande.src = zooms[position].href;
    grande.alt = zooms[position].querySelector('img').alt;
  };
  zooms.forEach((lien, i) => lien.addEventListener('click', e => {
    e.preventDefault();
    montrer(i);
    boite.showModal();
  }));
  boite.querySelector('.avant').addEventListener('click', () => montrer(position - 1));
  boite.querySelector('.apres').addEventListener('click', () => montrer(position + 1));
  boite.querySelector('.fermer').addEventListener('click', () => boite.close());
  boite.addEventListener('click', e => { if (e.target === boite) boite.close(); });
  boite.addEventListener('keydown', e => {
    if (zooms.length < 2) return;
    if (e.key === 'ArrowLeft') montrer(position - 1);
    if (e.key === 'ArrowRight') montrer(position + 1);
  });
  boite.querySelectorAll('.avant,.apres').forEach(b => { b.hidden = zooms.length < 2; });
}

// Pas de lecture automatique si l'appareil demande moins d'animations
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video').forEach(v => { v.autoplay = false; v.pause(); });
}
