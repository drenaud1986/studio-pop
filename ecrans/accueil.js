// Accueil Studio Pop.
import { lire, reprise } from '../etat.js';
import { tousLesSketchs } from '../mes-sketchs.js';
import { personnage } from '../dessin.js';
import { nouvelle } from '../fiche.js';
import { $ } from '../outils.js';

export function accueil(zone) {
  const etat = lire();
  const enCours = reprise(etat, tousLesSketchs(etat.miens)) === 'plan' && tousLesSketchs(etat.miens).find((k) => k.id === etat.session.sketchId);
  // Les trois visages : l’équipe enregistrée, complétée par des personnages d’exemple.
  const looks = [0, 1, 2].map((i) => (etat.participants[i] ?? etat.copines[i])?.look ?? { ...nouvelle(i).look, lunettes: i === 1 });
  const heros = [[50, 82, 'sly', 'point'], [190, 82, 'happy', 'wide'], [120, 92, 'happy', 'one']]
    .map(([x, y, humeur, pose], i) => personnage(looks[i], x, y, 1.1, humeur, pose)).join('');
  zone.innerHTML = `<div class="affiche">
      <a class="rond reglages" href="#/reglages" aria-label="Réglages">⚙</a>
      <h1 tabindex="-1"><img src="icons/logo.png" alt="Studio Pop !" width="220" height="220"></h1>
      <svg viewBox="0 0 240 150" class="heros" aria-hidden="true"><g class="persos">${heros}</g></svg>
      <p class="slogan">Tes sketchs, ton casting, ton tournage !</p>
      <a class="bouton jaune gros" href="#/casting">▶ Créer un nouveau film</a>
      ${enCours ? `<a class="bouton clair" href="#/plan/${enCours.id}/${etat.session.plan}">🎬 Reprendre le tournage</a>` : ''}
      <nav class="tuiles" aria-label="Mon studio">
        <a href="#/films"><span aria-hidden="true">🎞️</span>Mes tournages</a>
        <a href="#/films/favoris"><span aria-hidden="true">💖</span>Mes sketchs favoris</a>
        <a href="#/reglages"><span aria-hidden="true">👥</span>Mon équipe</a>
      </nav>
    </div>`;
  $('h1', zone).setAttribute('aria-label', 'Studio Pop !');
}
