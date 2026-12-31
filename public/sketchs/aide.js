// Écriture compacte d'un plan. Réplique : [qui, texte, fort]. Personnage : [qui, x, y, taille, humeur, pose, options].
// `sans` (obligatoire avec un invité) : { action, repliques }. Son dessin retire les invités.
const dites = (l) => l.map(([qui, texte, fort]) => ({ qui, texte, ...(fort ? { fort: true } : {}) }));
const dessins = (l) => l.map(([qui, x, y, s, humeur, pose, opts]) => ({ qui, x, y, s, humeur, pose, ...(opts ? { opts } : {}) }));

export function plan(titre, cadrage, action, repliques, decor, persos, devant = [], sans) {
  const dessin = { decor, persos: dessins(persos), devant };
  return {
    titre, cadrage, action, repliques: dites(repliques), dessin,
    ...(sans ? { sansInvite: { action: sans.action ?? action, repliques: dites(sans.repliques), dessin: { ...dessin, persos: dessin.persos.filter((p) => typeof p.qui !== 'string') } } } : {}),
  };
}
export const role = (nom, desc) => ({ nom, desc });
