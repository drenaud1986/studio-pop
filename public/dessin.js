// Dessin d'un plan (SVG 180×320) à partir des données du sketch.
import { man, OBJ, PROP, HAT, POSE, MOUTH } from './dessin-moteur.js';
import { echapper } from './regles.js';

export const DECORS = Object.keys(OBJ);
export const POSES = Object.keys(POSE);
export const HUMEURS = [...Object.keys(MOUTH), 'sly'];
export const OBJETS = Object.keys(PROP);
export const CHAPEAUX = Object.keys(HAT);

export const INVITES_LOOK = {
  frere: { coiffure: 'short', cheveux: '#8a5a2e', haut: '#3f7de0', lunettes: false },
  papa: { coiffure: 'short', cheveux: '#3a2a1c', haut: '#5a6b4a', lunettes: false },
  maman: { coiffure: 'long', cheveux: '#6b3a1e', haut: '#8a5fc0', lunettes: false },
};

const apparence = (l) => ({ hair: l.cheveux, top: l.haut, leg: '#3b4a8c', k: l.coiffure, gl: l.lunettes });

export const personnage = (look, x, y, s, humeur = 'happy', pose = 'rest', opts = {}) => man(apparence(look), x, y, s, humeur, pose, opts);

// Décor « pop » : rayons et petites étoiles derrière les personnages.
const RAYONS = Array.from({ length: 12 }, (_, i) => {
  const p = (a) => `${(90 + 300 * Math.cos(a)).toFixed(0)} ${(110 + 300 * Math.sin(a)).toFixed(0)}`;
  return `M90 110L${p((i * Math.PI) / 6)}L${p((i * Math.PI) / 6 + Math.PI / 12)}z`;
}).join('');
const etoile = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-12l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z" fill="#ffd83d" stroke="#2b0a45" stroke-width="2"/>`;

export function dessiner(plan, sketch, { dist, participants }) {
  const look = (qui) => (typeof qui === 'string' ? INVITES_LOOK[qui] : participants[dist[qui]].look);
  const objets = (l = []) => l.map((o) => OBJ[o]).join('');
  const { decor, persos, devant } = plan.dessin;
  return `<svg viewBox="0 0 180 320" role="img" aria-label="Dessin du plan : ${echapper(plan.titre.replace(/\{\d:([^|]*)\|[^}]*\}/g, '$1'))}">`
    + `<path d="M0 0h180v320H0z" fill="${sketch.couleur}"/><path d="${RAYONS}" fill="#fff" opacity=".28"/><path d="M0 250h180v70H0z" fill="#24101a" opacity=".16"/>`
    + objets(decor)
    + etoile(18, 24, 0.8) + etoile(163, 70, 0.55)
    + `<g class="persos">${persos.map((p) => personnage(look(p.qui), p.x, p.y, p.s, p.humeur, p.pose, p.opts)).join('')}</g>`
    + objets(devant) + '</svg>';
}
