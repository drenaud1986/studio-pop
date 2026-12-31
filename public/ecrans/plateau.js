// Autour du tournage : clap, antisèche, générique, affiche.
import { lire, casting } from '../etat.js';
import { repliquesDe, distribuer, INVITES, nomInvite, present } from '../regles.js';
import { tousLesSketchs } from '../mes-sketchs.js';
import { apercu } from '../fiche.js';
import { h, dire, $, $$, entete, aller } from '../outils.js';
import { son } from '../son.js';
import { apercuSketch } from './communs.js';

// Le sketch avec l'équipe du jour, ou des personnages d'exemple (le clap marche sur un autre appareil).
function trouver(id) {
  const etat = lire();
  const k = tousLesSketchs(etat.miens).find((s) => s.id === id);
  if (!k) { aller('liste'); return null; }
  const dist = etat.participants.length >= k.roles.length ? casting(etat, k).dist ?? distribuer(k.roles.length, etat.participants.length) : null;
  return { k, etat, equipe: Boolean(dist), ctx: dist ? { dist, participants: etat.participants, invites: etat.invites } : apercuSketch(k) };
}

export function clap(zone, id, numero) {
  const o = trouver(id);
  if (!o) return;
  const n = Math.min(Math.max(Number(numero) || 0, 0), o.k.plans.length - 1);
  zone.innerHTML = `${entete('Clap', 'plan/' + id + '/' + n)}
    <div class="clap"><div class="rayures" aria-hidden="true"></div><p>${dire(o.k.titre, o.ctx)}</p><p class="numero">Plan ${n + 1}</p><p class="decompte" role="status"></p></div>
    <button class="bouton gros" data-action>3, 2, 1… Action !</button>
    <p class="doux">À montrer à la caméra avec un autre téléphone ou une tablette, au début de la prise.</p>`;
  const bouton = $('[data-action]', zone);
  bouton.addEventListener('click', () => {
    bouton.disabled = true;
    const suite = ['3', '2', '1', 'Action !'];
    const dire1 = (i) => {
      if (!zone.isConnected) return;
      $('.decompte', zone).textContent = suite[i];
      son(i < 3 ? 'clic' : 'clap');
      if (i < 3) setTimeout(dire1, 900, i + 1); else bouton.disabled = false;
    };
    dire1(0);
  });
}

export function antiseche(zone, id, qui = '0') {
  const o = trouver(id);
  if (!o) return;
  const { k, ctx, equipe } = o;
  const r = Math.min(Math.max(Number(qui) || 0, 0), k.roles.length - 1);
  const nom = (i) => (equipe ? h(ctx.participants[ctx.dist[i]].prenom) : dire(k.roles[i].nom, ctx));
  const lignes = repliquesDe(k, r, ctx.invites);
  zone.innerHTML = `${entete('Antisèche', 'storyboard/' + id)}
    <nav class="puces" aria-label="Qui répète ?">${k.roles.map((_, i) => `<a class="puce" href="#/antiseche/${id}/${i}" ${i === r ? 'aria-current="page"' : ''}>${nom(i)}</a>`).join('')}</nav>
    <p class="doux">${dire(k.roles[r].nom, ctx)}</p>
    ${lignes.length ? lignes.map((l) => `<p class="replique enorme${l.fort ? ' fort' : ''}"><b>Plan ${l.plan}</b><span>${dire(l.texte, ctx)}</span></p>`).join('') : '<p class="carte">Pas de réplique : tout se joue avec la tête et les gestes !</p>'}`;
}

export function generique(zone, id) {
  const o = trouver(id);
  if (!o) return;
  const { k, etat, ctx, equipe } = o;
  if (!equipe) return aller('casting');
  const P = ctx.participants;
  const ligne = (p, role) => `<li>${apercu(p.look, '', p.photo)}<b>${h(p.prenom)}</b><span>${role}</span></li>`;
  const libres = P.map((_, i) => i).filter((i) => !ctx.dist.includes(i));
  const invites = Object.keys(INVITES).filter((q) => present(q, etat.invites));
  zone.innerHTML = `${entete('Générique', 'storyboard/' + id)}
    <div class="generique"><ul>
      <li class="grand">${dire(k.titre, ctx)}</li>
      ${k.roles.map((r, i) => ligne(P[ctx.dist[i]], dire(r.nom, ctx))).join('')}
      ${libres.map((i) => ligne(P[i], 'Caméra et clap')).join('')}
      ${invites.map((q) => `<li><b>${h(nomInvite(q, etat.invites))}</b><span>Participation exceptionnelle</span></li>`).join('')}
      <li class="grand">FIN</li><li><span>Un film Studio Pop !</span></li>
    </ul></div>
    <button class="bouton" data-rejouer>↻ Rejouer</button>
    <p class="doux">Pour l’ajouter au film : enregistre l’écran du téléphone, ou filme-le avec un autre appareil.</p>`;
  son('victoire');
  $('[data-rejouer]', zone).addEventListener('click', () => generique(zone, id));
}

const charger = (src) => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
const image = (svg, largeur, hauteur) => charger('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${largeur}" height="${hauteur}" `)));

async function dessinerAffiche(toile, { k, ctx }, dessinDuSketch) {
  const g = toile.getContext('2d');
  const simple = (s) => new DOMParser().parseFromString(dire(s, ctx), 'text/html').body.textContent;
  const ecrire = (t, y, taille, couleur) => {
    g.fillStyle = couleur;
    g.textAlign = 'center';
    g.font = `800 ${taille}px Baloo, system-ui, sans-serif`;
    g.fillText(t, 540, y, 1000);
  };
  await document.fonts.load('800 40px Baloo');
  g.fillStyle = '#5b1a9e';
  g.fillRect(0, 0, 1080, 1440);
  ecrire('STUDIO POP ! présente', 90, 42, '#ffd83d');
  // Titre sur deux lignes au plus.
  const mots = simple(k.titre).split(' ');
  const moitie = mots.length > 3 ? Math.ceil(mots.length / 2) : mots.length;
  [mots.slice(0, moitie), mots.slice(moitie)].forEach((l, i) => l.length && ecrire(l.join(' '), 180 + i * 80, 72, '#fff'));
  g.drawImage(await image(dessinDuSketch, 450, 800), 315, 300, 450, 800);
  const gens = ctx.participants; // toute l’équipe, caméra comprise
  const pas = 1040 / gens.length;
  for (const [i, p] of gens.entries()) {
    const x = 20 + pas * (i + 0.5);
    const tete = p.photo ? await charger(p.photo) : await image(apercu(p.look), 168, 208);
    g.drawImage(tete, x - 80, 1130, 160, p.photo ? 160 : 198);
    g.font = '800 40px Baloo, system-ui, sans-serif';
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.fillText(p.prenom, x, 1380, pas - 12);
  }
}

export function affiche(zone, id) {
  const o = trouver(id);
  if (!o) return;
  if (!o.equipe) return aller('casting');
  zone.innerHTML = `${entete('L’affiche', 'storyboard/' + id)}
    <canvas class="affiche-film" width="1080" height="1440" role="img" aria-label="Affiche du film"></canvas>
    <p class="erreur" role="alert"></p>
    <button class="bouton gros" data-garder disabled>Enregistrer ou envoyer</button>`;
  const toile = $('canvas', zone);
  const bouton = $('[data-garder]', zone);
  import('./communs.js').then(async ({ vignetteDessin }) => {
    const dessin = vignetteDessin(o.k, o.ctx).match(/<svg[\s\S]*<\/svg>/)[0];
    await dessinerAffiche(toile, o, dessin);
    bouton.disabled = false;
  }).catch(() => { $('.erreur', zone).textContent = 'L’affiche n’a pas pu être dessinée.'; });
  bouton.addEventListener('click', () => toile.toBlob(async (blob) => {
    const fichier = new File([blob], 'affiche-studio-pop.png', { type: 'image/png' });
    try {
      if (navigator.canShare?.({ files: [fichier] })) return await navigator.share({ files: [fichier] });
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
    const lien = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: fichier.name });
    lien.click();
    setTimeout(() => URL.revokeObjectURL(lien.href), 1000);
  }, 'image/png'));
}
