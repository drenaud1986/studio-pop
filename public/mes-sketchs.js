// Les sketchs inventés sur l'appareil, mis à la même forme que ceux de l'application.
import { plan, role } from './sketchs/aide.js';
import { PLACES } from './sketchs/compact.js';
import { SKETCHS } from './sketchs/index.js';

export const LIEUX = { '': 'Sans décor', window: 'Fenêtre', door: 'Porte', table: 'Table', desk: 'Bureau', sofa: 'Canapé', board: 'Tableau de classe', bed: 'Chambre', road: 'Dehors', night: 'La nuit', curt: 'Scène de spectacle' };
export const MAX_PLANS = 12;

const texte = (v, max) => String(v ?? '').trim().slice(0, max);

// Renvoie le sketch nettoyé, ou lève une erreur à montrer telle quelle.
export function valider(m) {
  const titre = texte(m.titre, 60);
  if (!titre) throw new Error('Donne un titre à ton sketch.');
  const roles = m.roles.slice(0, 5).map((r) => texte(r, 30));
  if (!m.plans.length) throw new Error('Ajoute au moins un plan.');
  const plans = m.plans.slice(0, MAX_PLANS).map((p, i) => {
    const action = texte(p.action, 300);
    const repliques = p.repliques.map(([q, t, fort]) => [roles[q] === undefined ? 0 : q, texte(t, 200), Boolean(fort)]).filter((r) => r[1]);
    if (!action && !repliques.length) throw new Error(`Plan ${i + 1} : écris ce qu’on fait ou ce qu’on dit.`);
    return { decor: p.decor in LIEUX ? p.decor : '', action, repliques };
  });
  return { id: m.id, titre, roles, plans };
}

export function construire(m) {
  return {
    id: m.id, mien: true, titre: m.titre, couleur: '#ffeaa6', themes: [], description: 'Un sketch inventé par l’équipe.',
    accessoires: [], preparation: '', bonus: 'Garder les fous rires pour le bêtisier.',
    roles: m.roles.map((nom, i) => role(nom || `Rôle ${i + 1}`, '')),
    plans: m.plans.map((p, i) => {
      // On dessine celles et ceux qui parlent ; personne ne parle : toute l'équipe.
      const parlent = [...new Set(p.repliques.map((r) => r[0]))];
      const la = parlent.length ? parlent : m.roles.map((_, r) => r);
      return plan(`Scène ${i + 1}`, la.length > 1 ? 'Tout le monde dans le cadre.' : 'De près.', p.action, p.repliques,
        p.decor ? [p.decor] : [], la.map((q, j) => [q, ...PLACES[la.length][j], 'happy', 'rest']));
    }),
  };
}

// Un sketch abîmé dans le stockage est ignoré, les autres restent.
export const tousLesSketchs = (miens = []) => [...miens.flatMap((m) => {
  try { return typeof m.id === 'string' && /^mien-\d+$/.test(m.id) ? [construire(valider(m))] : []; } catch { return []; }
}), ...SKETCHS];
