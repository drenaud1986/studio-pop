// Logique pure : aucun accès au DOM ni au stockage.
export const INVITES = { frere: 'Petit frère', papa: 'Papa', maman: 'Maman' };

export const filtrer = (sketchs, nb, theme = null, inclureMoins = false) => sketchs
  .filter((k) => (inclureMoins ? k.roles.length <= nb : k.roles.length === nb) && (!theme || k.themes.includes(theme)))
  .sort((a, b) => b.roles.length - a.roles.length);

// Indice = rôle, valeur = participant.
export function distribuer(nbRoles, nbParticipants) {
  if (nbRoles > nbParticipants) throw new Error('Pas assez de participants');
  return Array.from({ length: nbRoles }, (_, i) => i);
}

export function echanger(dist, i, j) {
  const copie = [...dist];
  [copie[i], copie[j]] = [copie[j], copie[i]];
  return copie;
}

export const nomInvite = (id, invites) => (id === 'frere' && invites.frere.prenom) || INVITES[id];

export const texte = (chaine, { dist, participants, invites }) => chaine
  .replace(/\{(\d):([^|{}]*)\|([^{}]*)\}/g, (_, r, f, m) => (participants[dist[r]]?.genre === 'm' ? m : f))
  .replace(/\{n(\d)\}/g, (_, r) => participants[dist[r]]?.prenom ?? '')
  .replace(/\{nfrere\}/g, () => nomInvite('frere', invites));

export const present = (id, invites) => (id === 'frere' ? invites.frere.present : invites[id]);

export function invitesCites(plan) {
  const cites = [...(plan.repliques ?? []), ...(plan.dessin?.persos ?? [])].map((x) => x.qui);
  return [...new Set(cites.filter((q) => typeof q === 'string'))];
}

export const planSelonInvites = (plan, invites) =>
  invitesCites(plan).every((q) => present(q, invites)) ? plan : { ...plan, ...plan.sansInvite };

// Les répliques d'un rôle, numéro du plan compris.
export const repliquesDe = (k, role, invites) => k.plans.flatMap((p, i) => planSelonInvites(p, invites).repliques
  .filter((r) => r.qui === role).map((r) => ({ ...r, plan: i + 1 })));

// Côté de chaque bulle, comme dans une discussion : on change de côté quand la parole change.
export const cotes = (repliques) => {
  let droite = true;
  return repliques.map((r, i) => {
    if (r.qui !== repliques[i - 1]?.qui) droite = !droite;
    return droite ? 'droite' : 'gauche';
  });
};

// Un sketch au hasard, jamais tourné de préférence.
export function auHasard(liste, termines, alea = Math.random) {
  const neufs = liste.filter((k) => !termines.includes(k.id));
  const choix = neufs.length ? neufs : liste;
  return choix[Math.floor(alea() * choix.length)];
}

export const echapper = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
