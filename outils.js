// Petits outils partagés par les écrans.
import { echapper, texte } from './regles.js';

export const h = echapper;
export const typo = (s) => s.replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
// Texte d'un sketch : accords et prénoms, puis échappement.
export const dire = (chaine, ctx) => h(typo(texte(chaine, ctx)));

export const $ = (sel, dans = document) => dans.querySelector(sel);
export const $$ = (sel, dans = document) => [...dans.querySelectorAll(sel)];
export const aller = (chemin) => { location.hash = '#/' + chemin; };

// Reconstruit un écran en laissant le focus sur le même bouton (clavier et lecteur d’écran).
export function redessiner(zone, ecran) {
  const actif = document.activeElement;
  const repere = zone.contains(actif) && [...actif.attributes].find((a) => a.name.startsWith('data-'));
  ecran();
  if (repere) $(`[${repere.name}="${repere.value}"]`, zone)?.focus({ preventScroll: true });
}

export const entete = (titre, retour, reglages = true) => `<header class="haut">
  ${retour === null ? '<span></span>' : `<a class="rond" href="#/${retour}" aria-label="Retour">←</a>`}
  <h1 tabindex="-1">${titre}</h1>
  ${reglages ? '<a class="rond" href="#/reglages" aria-label="Réglages">⚙</a>' : '<span></span>'}
</header>`;
