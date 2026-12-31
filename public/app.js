// Aiguillage : l'adresse (#/…) choisit l'écran, le bouton retour du téléphone marche.
import { $ } from './outils.js';
import { accueil } from './ecrans/accueil.js';
import { casting } from './ecrans/participants.js';
import { films } from './ecrans/films.js';
import { liste, sketch, roles, regles, storyboard, plan, fin } from './ecrans/tournage.js';
import { reglages } from './ecrans/reglages.js';
import { installer } from './installer.js';
import { clap, antiseche, generique, affiche } from './ecrans/plateau.js';
import { inventer } from './ecrans/inventer.js';

const ECRANS = { '': accueil, casting, liste, sketch, roles, regles, storyboard, plan, fin, films, reglages, installer, clap, antiseche, generique, affiche, inventer };

// Où on en était dans la liste en ouvrant un sketch, pour y revenir au retour.
history.scrollRestoration = 'manual';
let ici = location.hash;
let depart = null;

function afficher(focus = true) {
  const avant = ici;
  ici = location.hash;
  if (/^#\/(liste|films)/.test(avant)) depart = ici.startsWith('#/sketch/') ? { hash: avant, y: scrollY } : null;
  const [nom = '', ...params] = location.hash.replace(/^#\/?/, '').split('/');
  const zone = document.createElement('main');
  zone.className = 'ecran';
  $('main').replaceWith(zone);
  (ECRANS[nom] ?? accueil)(zone, ...params);
  scrollTo(0, avant.startsWith('#/sketch/') && depart?.hash === ici ? depart.y : 0);
  if (focus) $('h1', zone)?.focus({ preventScroll: true });
}

addEventListener('hashchange', () => afficher());
afficher(false);

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
