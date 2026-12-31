// Mes tournages et mes favoris.
import { lire, suivi } from '../etat.js';
import { tousLesSketchs } from '../mes-sketchs.js';
import { entete } from '../outils.js';
import { carte, brancherCoeurs } from './communs.js';

export function films(zone, onglet) {
  const { faits, termines, favoris, dates, miens } = lire();
  const SKETCHS = tousLesSketchs(miens);
  const favori = onglet === 'favoris';
  const liste = favori
    ? SKETCHS.filter((k) => favoris.includes(k.id))
    : SKETCHS.filter((k) => faits[k.id]?.some(Boolean) || termines.includes(k.id)).sort((a, b) => (dates[b.id] ?? 0) - (dates[a.id] ?? 0));
  const note = (k) => {
    if (favori) return '';
    const s = suivi(faits[k.id], k.plans.length);
    const quand = dates[k.id] ? new Date(dates[k.id]).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ' · ' : '';
    return `<em>${quand}${termines.includes(k.id) && (!s.faits || s.faits === s.total) ? '✔ Tourné' : `${s.faits}/${s.total} plans`}</em>`;
  };
  zone.innerHTML = `${entete(favori ? 'Mes favoris' : 'Mes tournages', '')}
    <nav class="onglets" aria-label="Affichage">
      <a href="#/films" ${favori ? '' : 'aria-current="page"'}>Mes tournages</a>
      <a href="#/films/favoris" ${favori ? 'aria-current="page"' : ''}>♥ Favoris</a></nav>
    ${liste.length ? `<ul class="vignettes">${liste.map((k) => carte(k, note(k))).join('')}</ul>`
    : `<div class="carte"><p>${favori ? 'Touche le cœur d’un sketch pour le retrouver ici.' : 'Aucun tournage pour l’instant.'}</p><a class="bouton" href="#/casting">Créer un nouveau film</a></div>`}`;
  brancherCoeurs(zone, () => films(zone, onglet));
}
