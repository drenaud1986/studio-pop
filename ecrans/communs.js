// Morceaux partagés par les listes de sketchs.
import { lire, sauver, basculer } from '../etat.js';
import { distribuer, planSelonInvites } from '../regles.js';
import { THEMES } from '../themes.js';
import { dessiner } from '../dessin.js';
import { nouvelle } from '../fiche.js';
import { dire, $$, redessiner } from '../outils.js';
import { son } from '../son.js';

// Distribution d’aperçu : l’équipe du jour, complétée par des personnages d’exemple.
export function apercuSketch(k) {
  const { participants: P, invites } = lire();
  const gens = k.roles.map((_, i) => P[i] ?? nouvelle(i));
  return { dist: distribuer(k.roles.length, gens.length), participants: gens, invites };
}
export const vignetteDessin = (k, ctx, n = 0) => `<span class="dessin">${dessiner(planSelonInvites(k.plans[n], ctx.invites), k, ctx)}</span>`;

export const coeur = (id, favoris) => `<button class="coeur" data-favori="${id}" aria-pressed="${favoris.includes(id)}" aria-label="Favori">${favoris.includes(id) ? '♥' : '♡'}</button>`;

export function brancherCoeurs(zone, ecran) {
  for (const b of $$('[data-favori]', zone)) {
    b.addEventListener('click', () => {
      const e = lire();
      sauver({ ...e, favoris: basculer(e.favoris, b.dataset.favori) });
      son('clic');
      redessiner(zone, ecran);
    });
  }
}

export function carte(k, note = '') {
  const ctx = apercuSketch(k);
  const { favoris } = lire();
  return `<li class="vignette" style="background:${k.couleur}"><a href="#/sketch/${k.id}">${vignetteDessin(k, ctx)}
    <span><b>${dire(k.titre, ctx)}</b><small>${k.roles.length} rôle${k.roles.length > 1 ? 's' : ''} · ${k.themes.map((t) => THEMES[t]).join(' · ')}</small>${note}</span></a>${coeur(k.id, favoris)}</li>`;
}
