// Écriture courte des sketchs des séries 2 à 4 : les personnages sont placés tout seuls.
// Plan : [titre, cadrage, action, répliques, décor, personnages, variante sans invité].
// Réplique : « 0 Texte » (« * » devant : dite très fort). Personnage : « 0 happy point mic cap r-18 ».
import { plan, role } from './aide.js';
import { OBJETS, CHAPEAUX } from '../dessin.js';

export const PLACES = {
  1: [[90, 160, 1.25]],
  2: [[50, 165, 1.05], [132, 165, 1.05]],
  3: [[34, 155, 0.8], [92, 172, 0.85], [148, 155, 0.8]],
  4: [[46, 140, 0.75], [134, 140, 0.75], [52, 225, 0.62], [132, 225, 0.62]],
  5: [[34, 142, 0.7], [92, 148, 0.7], [148, 142, 0.7], [55, 228, 0.6], [130, 228, 0.6]],
  6: [[32, 140, 0.62], [90, 146, 0.62], [148, 140, 0.62], [32, 232, 0.55], [90, 232, 0.55], [148, 232, 0.55]],
};
const COULEURS = ['#ffc2d6', '#b8e8f5', '#ffeaa6', '#c9efc4', '#e0d0ff', '#ffd3b0', '#bfe3ff', '#f7c6f0'];
const mots = (t) => t.split(' ').filter(Boolean);
const quiEst = (q) => (/^\d$/.test(q) ? +q : q);

function replique(t) {
  const fort = t.startsWith('*');
  const [q, ...reste] = t.slice(fort ? 1 : 0).split(' ');
  return [quiEst(q), reste.join(' '), fort];
}

function personnages(texte, cadrage) {
  const gens = texte.split(';').filter((g) => g.trim());
  const places = gens.length === 1 && /gros plan/i.test(cadrage) ? [[90, 172, 1.85]] : PLACES[gens.length];
  return gens.map((g, i) => {
    const [q, humeur, pose, ...plus] = mots(g);
    const opts = {};
    for (const m of plus) {
      if (CHAPEAUX.includes(m)) opts.hat = m;
      else if (OBJETS.includes(m)) opts[opts.p ? 'l' : 'p'] = m;
      else if (/^r-?\d+$/.test(m)) opts.r = +m.slice(1);
      else throw new Error(`mot de dessin inconnu : ${m}`);
    }
    return [quiEst(q), ...places[i], humeur, pose, ...(plus.length ? [opts] : [])];
  });
}

function scene([titre, cadrage, action, lignes, decor, persos, sans]) {
  return plan(titre, cadrage, action, lignes.map(replique), mots(decor), personnages(persos, cadrage), [],
    sans && { action: sans[0], repliques: sans[1].map(replique) });
}

let rang = 0;
export const sketch = (id, titre, themes, description, accessoires, preparation, bonus, roles, plans) => ({
  id, titre, couleur: COULEURS[rang++ % COULEURS.length], themes: mots(themes), description,
  accessoires: accessoires.split(';').map((a) => a.trim()), preparation, bonus,
  roles: roles.map((r) => { const [nom, ...desc] = r.split(';'); return role(nom, desc.join(';').trim()); }),
  plans: plans.map(scene),
});
