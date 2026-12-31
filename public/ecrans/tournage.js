// Catalogue, présentation, rôles, conseils, storyboard, plans, fin.
import { lire, sauver, casting, badgesGagnes, suivi } from '../etat.js';
import { filtrer, distribuer, echanger, planSelonInvites, auHasard, cotes, INVITES, nomInvite } from '../regles.js';
import { tousLesSketchs } from '../mes-sketchs.js';
import { THEMES } from '../themes.js';
import { dessiner } from '../dessin.js';
import { apercu } from '../fiche.js';
import { h, dire, typo, $, $$, entete, aller, redessiner } from '../outils.js';
import { son } from '../son.js';
import { carte, coeur, brancherCoeurs, vignetteDessin } from './communs.js';

const EMOJIS = { facile: '⚡', 'fou-rire': '😂', 'peu-texte': '🤫', impro: '🎭', pub: '📢', accessoires: '🎩', college: '🏫', enquete: '🔍', tele: '📺' };
const REGLES = [
  ['📱', 'Téléphone à la verticale, calé sur une étagère ou une pile de livres.'],
  ['🎞️', 'Filmer en 1080p, pas en 4K.'],
  ['⏺️', 'Un plan, une vidéo : appuyer sur rec, compter deux secondes, jouer, compter encore deux secondes.'],
  ['🗣️', 'Chacun son tour pour parler, à moins de deux mètres du téléphone.'],
  ['🪟', 'La fenêtre derrière le téléphone, jamais derrière les acteurs. Tourner avant la tombée du jour.'],
  ['🎭', 'Deux prises par plan, la seconde en exagérant tout.'],
  ['😂', 'Garder les fous rires : ils feront le bêtisier.'],
  ['🤝', 'Demander l’accord des parents de chacun avant d’envoyer les vidéos à d’autres personnes.'],
];

let filtre = { theme: null, moins: false };

export function liste(zone) {
  const { participants: P, faits, termines, miens } = lire();
  if (!P.length) return aller('casting');
  const trouves = filtrer(tousLesSketchs(miens), P.length, filtre.theme, filtre.moins);
  const note = (k) => {
    const vus = faits[k.id]?.filter(Boolean).length;
    return termines.includes(k.id) ? '<em>✔ Tourné</em>' : vus ? `<em>${vus}/${k.plans.length} plans</em>` : '';
  };
  zone.innerHTML = `${entete('Choisir un sketch', 'casting')}
    <div class="puces" role="group" aria-label="Thèmes">
      <button class="puce" data-theme="" aria-pressed="${!filtre.theme}">🌟 Tous</button>
      ${Object.entries(THEMES).map(([id, nom]) => `<button class="puce" data-theme="${id}" aria-pressed="${filtre.theme === id}">${EMOJIS[id]} ${nom}</button>`).join('')}
    </div>
    ${P.length > 1 ? `<label class="ligne"><input type="checkbox" data-moins ${filtre.moins ? 'checked' : ''}> Voir aussi les sketchs à moins de rôles (les autres filment)</label>` : ''}
    <p class="doux" role="status">${trouves.length} sketch${trouves.length > 1 ? 's' : ''} pour ${P.length}</p>
    ${trouves.length ? '<button class="bouton jaune" data-surprise>🎲 Surprends-nous !</button>' : ''}
    <a class="bouton clair" href="#/inventer">✏️ Inventer un sketch</a>
    ${trouves.length ? `<ul class="vignettes">${trouves.map((k) => carte(k, note(k))).join('')}</ul>`
    : `<div class="carte"><p>Rien avec ces choix.</p>${!filtre.moins && P.length > 1 ? '<button class="bouton" data-elargir>Voir les sketchs à moins de rôles</button>' : '<button class="bouton" data-theme="">Voir tous les thèmes</button>'}</div>`}`;
  const changer = (maj) => { filtre = { ...filtre, ...maj }; redessiner(zone, () => liste(zone)); };
  for (const b of $$('[data-theme]', zone)) b.addEventListener('click', () => changer({ theme: b.dataset.theme || null }));
  $('[data-moins]', zone)?.addEventListener('change', (e) => changer({ moins: e.target.checked }));
  $('[data-elargir]', zone)?.addEventListener('click', () => changer({ moins: true }));
  $('[data-surprise]', zone)?.addEventListener('click', () => { son('clap'); aller('sketch/' + auHasard(trouves, termines).id); });
  brancherCoeurs(zone, () => liste(zone));
}

// Sketch demandé, avec une distribution valable pour l’équipe du jour (null : on repart au casting).
function ouvrir(id) {
  const etat = lire();
  const k = tousLesSketchs(etat.miens).find((s) => s.id === id);
  if (!k) { aller('liste'); return null; }
  if (k.roles.length > etat.participants.length) { aller('casting'); return null; }
  let c = casting(etat, k);
  if (!c.dist) c = { dist: distribuer(k.roles.length, etat.participants.length), reglesVues: false };
  etat.castings[id] = c;
  sauver(etat);
  return { k, etat, c, ctx: { dist: c.dist, participants: etat.participants, invites: etat.invites } };
}

const prochain = (k, faits) => Math.max(0, k.plans.findIndex((_, i) => !faits?.[i]));
const fiche = (k, ctx) => `<div class="carte titre">${vignetteDessin(k, ctx)}<span><b>${dire(k.titre, ctx)}</b><small>${k.plans.length} plans · ${k.roles.length} rôle${k.roles.length > 1 ? 's' : ''}</small></span></div>`;

export function sketch(zone, id) {
  const o = ouvrir(id);
  if (!o) return;
  const { k, etat, ctx } = o;
  zone.innerHTML = `${entete('Le sketch', 'liste')}
    <div class="couverture" style="background:${k.couleur}">${vignetteDessin(k, ctx)}${coeur(id, etat.favoris)}</div>
    <h2 class="ruban">${dire(k.titre, ctx)}</h2>
    <ul class="infos"><li>👥 ${k.roles.length} rôle${k.roles.length > 1 ? 's' : ''}</li><li>🎬 ${k.plans.length} plans</li>${k.themes.map((t) => `<li>${EMOJIS[t]} ${THEMES[t]}</li>`).join('')}</ul>
    <h3>📖 Résumé</h3><p class="carte">${dire(k.description, ctx)}</p>
    <h3>⭐ Le petit plus</h3><p class="carte plus">${dire(k.bonus, ctx)}</p>
    <a class="bouton gros" href="#/roles/${id}">Préparer le tournage →</a>
    ${k.mien ? `<a class="bouton clair" href="#/inventer/${id}">✏️ Modifier mon sketch</a>` : ''}`;
  brancherCoeurs(zone, () => sketch(zone, id));
}

export function roles(zone, id, choisi = null) {
  const o = ouvrir(id);
  if (!o) return;
  const { k, etat, c, ctx } = o;
  const P = etat.participants;
  const libres = P.map((_, i) => i).filter((i) => !ctx.dist.includes(i));
  const coches = etat.coches[id] ?? [];
  zone.innerHTML = `${entete('Les rôles', 'sketch/' + id)}
    <p class="doux" role="status">${choisi === null ? 'Touche un rôle, puis un autre, pour les échanger.' : 'Maintenant, touche l’autre rôle.'}</p>
    <ul class="gens">${k.roles.map((r, i) => `<li><button class="carte role" data-role="${i}" aria-pressed="${choisi === i}">${apercu(P[ctx.dist[i]].look, '', P[ctx.dist[i]].photo)}
      <span><b>${h(P[ctx.dist[i]].prenom)}</b><small>${dire(r.nom, ctx)}${r.desc ? ', ' + dire(r.desc, ctx) : ''}</small></span><i aria-hidden="true">›</i></button></li>`).join('')}
      ${libres.map((p) => `<li><button class="carte role" data-libre="${p}">${apercu(P[p].look, '', P[p].photo)}<span><b>${h(P[p].prenom)}</b><small>Caméra et clap 🎬</small></span></button></li>`).join('')}</ul>
    ${k.roles.length > 1 ? '<button class="bouton clair" data-tourner>⇄ Intervertir les rôles</button>' : ''}
    ${k.accessoires.length ? `<h2>Accessoires à prévoir</h2>
    <ul class="carte coches">${k.accessoires.map((a, i) => `<li><label class="ligne"><input type="checkbox" data-coche="${i}" ${coches[i] ? 'checked' : ''}> ${h(typo(a))}</label></li>`).join('')}</ul>` : ''}
    <p class="doux">${dire(k.preparation, ctx)}</p>
    <button class="bouton gros" data-suite>Suivant →</button>`;
  const distribution = (dist) => { const e = lire(); sauver({ ...e, castings: { ...e.castings, [id]: { ...c, dist } } }); son('clic'); redessiner(zone, () => roles(zone, id)); };
  for (const b of $$('[data-role]', zone)) {
    b.addEventListener('click', () => {
      const i = +b.dataset.role;
      if (choisi === null) redessiner(zone, () => roles(zone, id, i));
      else distribution(echanger(ctx.dist, choisi, i));
    });
  }
  // La personne sans rôle prend le rôle choisi (ou le dernier).
  for (const b of $$('[data-libre]', zone)) b.addEventListener('click', () => distribution(ctx.dist.map((p, i) => (i === (choisi ?? ctx.dist.length - 1) ? +b.dataset.libre : p))));
  $('[data-tourner]', zone)?.addEventListener('click', () => distribution(ctx.dist.map((_, i) => ctx.dist[(i + 1) % ctx.dist.length])));
  for (const x of $$('[data-coche]', zone)) {
    x.addEventListener('change', () => {
      const e = lire();
      const liste = k.accessoires.map((_, i) => (i === +x.dataset.coche ? x.checked : Boolean(e.coches[id]?.[i])));
      sauver({ ...e, coches: { ...e.coches, [id]: liste } });
    });
  }
  $('[data-suite]', zone).addEventListener('click', () => aller(`${c.reglesVues ? 'storyboard' : 'regles'}/${id}`));
}

export function regles(zone, id) {
  const o = ouvrir(id);
  if (!o) return;
  zone.innerHTML = `${entete('Avant de crier « Action ! »', 'roles/' + id)}
    <ul class="regles">${REGLES.map(([icone, t]) => `<li class="carte"><span aria-hidden="true">${icone}</span>${h(typo(t))}</li>`).join('')}</ul>
    <div class="pied"><button class="bouton gros" data-ok>Voir le storyboard →</button></div>`;
  $('[data-ok]', zone).addEventListener('click', () => {
    sauver({ ...o.etat, castings: { ...o.etat.castings, [id]: { ...o.c, reglesVues: true } } });
    son('clap');
    aller(`storyboard/${id}`);
  });
}

export function storyboard(zone, id) {
  const o = ouvrir(id);
  if (!o) return;
  const { k, etat, c, ctx } = o;
  if (!c.reglesVues) return aller('regles/' + id);
  const faits = etat.faits[id] ?? [];
  const s = suivi(faits, k.plans.length);
  const suite = prochain(k, faits);
  zone.innerHTML = `${entete('Storyboard', 'roles/' + id)}
    ${fiche(k, ctx)}
    <p class="compte"><b>${s.faits} / ${s.total} plans filmés</b><span>${s.pourcent} %</span></p>
    <progress max="${s.total}" value="${s.faits}" aria-label="Plans filmés"></progress>
    <ol class="scenes">${k.plans.map((p, i) => {
    const v = planSelonInvites(p, ctx.invites);
    return `<li><a class="${faits[i] ? 'fait' : ''}${i === suite && s.faits < s.total ? ' ici' : ''}" href="#/plan/${id}/${i}">${vignetteDessin(k, ctx, i)}<span><b>Plan ${i + 1}</b><small>${dire(v.titre, ctx)}</small></span><i role="img" aria-label="${faits[i] ? 'Filmé' : 'À filmer'}">${faits[i] ? '✔' : ''}</i></a></li>`;
  }).join('')}</ol>
    ${s.faits === s.total ? `<a class="bouton gros" href="#/fin/${id}">🏆 Film terminé !</a>`
    : `<a class="bouton gros" href="#/plan/${id}/${suite}">🎬 ${s.faits ? 'Continuer' : 'Commencer'} le tournage</a>`}
    <a class="bouton clair" href="#/antiseche/${id}">📖 Antisèche</a>
    <a class="bouton clair" href="#/affiche/${id}">🖼️ Affiche du film</a>
    <a class="bouton clair" href="#/generique/${id}">🎞️ Générique de fin</a>
    ${s.faits ? '<button class="bouton clair" data-zero>Recommencer à zéro</button>' : ''}`;
  $('[data-zero]', zone)?.addEventListener('click', () => {
    if (!confirm('Effacer les plans déjà filmés de ce sketch ?')) return;
    sauver({ ...etat, faits: { ...etat.faits, [id]: [] } });
    storyboard(zone, id);
  });
}

export function plan(zone, id, numero) {
  const o = ouvrir(id);
  if (!o) return;
  const { k, etat, c, ctx } = o;
  if (!c.reglesVues) return aller('regles/' + id);
  const n = Math.min(Math.max(Number(numero) || 0, 0), k.plans.length - 1);
  sauver({ ...etat, session: { sketchId: id, plan: n } });
  const p = planSelonInvites(k.plans[n], ctx.invites);
  const faits = etat.faits[id] ?? [];
  // Qui parle : prénom, rôle joué (sauf s'il répète le nom), photo si le profil en a une.
  const bulle = (r, cote) => {
    const invite = typeof r.qui === 'string';
    const p = invite ? null : ctx.participants[ctx.dist[r.qui]];
    const nom = h(invite ? nomInvite(r.qui, ctx.invites) : p.prenom);
    const role = invite ? h(INVITES[r.qui]) : dire(k.roles[r.qui].nom, ctx);
    return `<p class="replique dit ${cote}${r.fort ? ' fort' : ''}">${p?.photo ? apercu(p.look, '', p.photo) : ''}<span><b>${nom}${role === nom ? '' : ` <i>${role}</i>`}</b>${dire(r.texte, ctx)}</span></p>`;
  };
  const places = cotes(p.repliques);
  const fleche = (i, sens, signe) => (k.plans[i] ? `<a class="rond ${sens}" href="#/plan/${id}/${i}" aria-label="Plan ${i + 1}">${signe}</a>` : '');
  zone.innerHTML = `${entete(`Plan ${n + 1} / ${k.plans.length}`, 'storyboard/' + id)}
    <div class="scene"><div class="dessin grand">${dessiner(p, k, ctx)}</div>${fleche(n - 1, 'avant', '‹')}${fleche(n + 1, 'apres', '›')}</div>
    <h2>🎬 ${dire(p.titre, ctx)}</h2>
    <p class="cadrage">🎥 ${dire(p.cadrage, ctx)}</p>
    <p>${dire(p.action, ctx)}</p>
    ${p.repliques.length ? `<h3>💬 ${p.repliques.length > 1 ? 'Répliques' : 'Réplique'}</h3>` : ''}
    ${p.repliques.map((r, i) => bulle(r, places[i])).join('')}
    <button class="bouton gros" data-filme>${faits[n] ? 'Plan suivant →' : '✔ Plan filmé'}</button>
    ${faits[n] ? '<button class="bouton clair" data-refaire>À refaire</button>' : ''}
    <a class="bouton clair" href="#/clap/${id}/${n}">🎬 Écran clap</a>`;
  const noter = (valeur) => {
    const liste = k.plans.map((_, i) => (i === n ? valeur : Boolean(faits[i])));
    const frais = lire();
    sauver({ ...frais, faits: { ...frais.faits, [id]: liste }, dates: { ...frais.dates, [id]: Date.now() } });
    return liste;
  };
  $('[data-filme]', zone).addEventListener('click', () => {
    if (faits[n]) return aller(n + 1 < k.plans.length ? `plan/${id}/${n + 1}` : `storyboard/${id}`);
    const liste = noter(true);
    son('clap');
    // Le prochain plan à filmer, en commençant après celui-ci.
    const reste = [...liste.keys()].map((i) => (n + 1 + i) % liste.length).find((i) => !liste[i]);
    aller(reste === undefined ? `fin/${id}` : `plan/${id}/${reste}`);
  });
  $('[data-refaire]', zone)?.addEventListener('click', () => { noter(false); plan(zone, id, n); $('[data-filme]', zone).focus(); });
}

export function fin(zone, id) {
  const o = ouvrir(id);
  if (!o) return;
  const { k, etat, ctx } = o;
  if (suivi(etat.faits[id], k.plans.length).faits < k.plans.length) return aller('storyboard/' + id);
  const termines = etat.termines.includes(id) ? etat.termines : [...etat.termines, id];
  const avant = badgesGagnes(etat.faits, etat.termines);
  const badges = badgesGagnes(etat.faits, termines);
  sauver({ ...etat, termines, session: null });
  son('victoire');
  zone.innerHTML = `${entete('C’est dans la boîte !', '')}
    <div class="confettis" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <p class="trophee" aria-hidden="true">🏆</p>
    <h2 class="ruban">Film terminé !</h2>
    ${fiche(k, ctx)}
    <p class="carte plus"><b>Le petit plus :</b> ${dire(k.bonus, ctx)}</p>
    <ul class="badges">${badges.map((b) => `<li class="${avant.includes(b) ? '' : 'neuf'}">🏅 ${b}</li>`).join('')}</ul>
    <a class="bouton jaune gros" href="#/generique/${id}">🎞️ Générique de fin</a>
    <a class="bouton" href="#/affiche/${id}">🖼️ Affiche du film</a>
    <a class="bouton gros" href="#/liste">Tourner un autre sketch</a>
    <a class="bouton clair" href="#/storyboard/${id}">Revoir le storyboard</a>`;
}
