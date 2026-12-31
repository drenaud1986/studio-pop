import { distribuer } from './regles.js';

// État gardé sur l'appareil. Si le stockage est refusé ou abîmé, l'application marche en mémoire.
const CLE = 'carnet';
const defaut = () => ({
  copines: [], participants: [], invites: { frere: { present: false, prenom: '' }, papa: false, maman: false },
  sons: true, session: null, castings: {}, faits: {}, termines: [], favoris: [], coches: {}, dates: {}, miens: [], brouillon: null,
});

const objet = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
const gens = (l) => (Array.isArray(l) ? l.filter((p) => typeof p?.prenom === 'string' && p.look) : []);

const sketchSain = (m) => typeof m?.id === 'string' && typeof m.titre === 'string' && Array.isArray(m.roles)
  && Array.isArray(m.plans) && m.plans.every((p) => Array.isArray(p?.repliques) && p.repliques.every(Array.isArray));

// Ne garde que ce qui a la bonne forme : un stockage abîmé ne doit pas bloquer l’application.
function sain(lu) {
  const d = defaut();
  const i = objet(lu.invites);
  return {
    ...d, ...lu,
    copines: gens(lu.copines), participants: gens(lu.participants),
    invites: { ...d.invites, ...i, frere: { ...d.invites.frere, ...objet(i.frere) } },
    faits: objet(lu.faits), castings: objet(lu.castings),
    termines: Array.isArray(lu.termines) ? lu.termines : [],
    favoris: Array.isArray(lu.favoris) ? lu.favoris : [], coches: objet(lu.coches), dates: objet(lu.dates),
    miens: (Array.isArray(lu.miens) ? lu.miens : []).filter(sketchSain), brouillon: sketchSain(lu.brouillon) ? lu.brouillon : null,
  };
}
let memoire = null;
let ecritureRefusee = false; // stockage plein : la mémoire fait alors foi

export function lire() {
  if (ecritureRefusee && memoire) return memoire;
  try {
    const lu = JSON.parse(localStorage.getItem(CLE));
    if (lu && typeof lu === 'object') return sain(lu);
  } catch { /* stockage refusé ou JSON abîmé */ }
  return memoire ?? defaut();
}

export function sauver(etat) {
  memoire = etat;
  try { localStorage.setItem(CLE, JSON.stringify(etat)); ecritureRefusee = false; } catch { ecritureRefusee = true; }
}

export function toutEffacer() {
  memoire = null;
  try { localStorage.removeItem(CLE); } catch { /* rien à effacer */ }
}

// Renvoie une nouvelle liste, ou lève une erreur à montrer telle quelle.
export function ajouter(liste, personne, max = 5, sauf = -1) {
  const prenom = String(personne.prenom ?? '').trim();
  if (!prenom) throw new Error('Écris un prénom.');
  if (liste.some((p, i) => i !== sauf && p.prenom.toLowerCase() === prenom.toLowerCase())) throw new Error(`Il y a déjà ${prenom}.`);
  if (sauf < 0 && liste.length >= max) throw new Error(`${max} au maximum.`);
  const fiche = { ...personne, prenom };
  return sauf < 0 ? [...liste, fiche] : liste.map((p, i) => (i === sauf ? fiche : p));
}

// Distribution gardée pour ce sketch ; dist vaut null si elle ne colle plus aux participants.
export function casting({ participants, castings }, k) {
  const garde = castings?.[k.id];
  if (!garde) return { dist: k.roles.length <= participants.length ? distribuer(k.roles.length, participants.length) : null, reglesVues: false };
  const bon = garde.dist?.length === k.roles.length && garde.dist.every((p) => participants[p]);
  return bon ? garde : { ...garde, dist: null };
}

export function reprise(etat, sketchs) {
  const { session } = etat;
  const k = session && sketchs.find((s) => s.id === session.sketchId);
  if (!k) return 'liste';
  const bon = etat.castings?.[k.id] && casting(etat, k).dist && session.plan < k.plans.length;
  return bon ? 'plan' : 'roles';
}

export function badgesGagnes(faits, termines) {
  const plans = Object.values(faits).some((l) => l.some(Boolean));
  return [plans && 'Premier clap', termines.length >= 1 && 'Premier film', termines.length >= 5 && 'Équipe de choc', termines.length >= 20 && 'Studio'].filter(Boolean);
}

// Toute personne saisie est gardée dans les copines ; une fiche modifiée remplace l'ancienne.
export function retenir(copines, fiche, ancienPrenom) {
  const i = copines.findIndex((c) => c.prenom.toLowerCase() === ancienPrenom.toLowerCase());
  const liste = i < 0 ? [...copines, fiche] : copines.map((c, j) => (j === i ? fiche : c));
  return liste.filter((c) => c === fiche || c.prenom.toLowerCase() !== fiche.prenom.toLowerCase());
}

export const basculer = (liste, x) => (liste.includes(x) ? liste.filter((y) => y !== x) : [...liste, x]);

export function suivi(faits, total) {
  const n = (faits ?? []).slice(0, total).filter(Boolean).length;
  return { faits: n, total, pourcent: Math.round((100 * n) / total) };
}
