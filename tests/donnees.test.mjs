import test from 'node:test';
import assert from 'node:assert/strict';
import { SKETCHS } from '../public/sketchs/index.js';
import { dessiner, DECORS, POSES, HUMEURS, OBJETS, CHAPEAUX, INVITES_LOOK } from '../public/dessin.js';
import { distribuer, invitesCites } from '../public/regles.js';
import { THEMES } from '../public/themes.js';

const look = { coiffure: 'long', cheveux: '#222222', haut: '#e8417a', lunettes: true };
const marques = (o) => [...JSON.stringify(o).matchAll(/\{n?(\d)[:}]/g)].map((m) => +m[1]);

test('identifiants uniques', () => assert.equal(new Set(SKETCHS.map((k) => k.id)).size, SKETCHS.length));

for (const k of SKETCHS) {
  test(k.id, () => {
    const n = k.roles.length;
    assert.ok(n >= 1 && n <= 5, 'rôles');
    for (const c of ['titre', 'couleur', 'description', 'preparation', 'bonus']) assert.ok(k[c], c);
    assert.ok(k.accessoires?.length >= 2 && k.accessoires.every((a) => a.length < 60), 'accessoires');
    assert.ok(k.themes.length && k.themes.every((t) => t in THEMES), 'thèmes');
    assert.ok(k.plans.length >= 4, 'plans');
    assert.ok(marques(k).every((r) => r < n), 'marque vers un rôle absent');
    const ctx = { dist: distribuer(n, n), participants: Array(n).fill({ look, genre: 'f', prenom: 'A' }) };
    for (const [i, p] of k.plans.entries()) {
      const variantes = [p, ...(p.sansInvite ? [{ ...p, ...p.sansInvite }] : [])];
      if (invitesCites(p).length) assert.ok(p.sansInvite, `plan ${i + 1} : sansInvite`);
      if (p.sansInvite) assert.deepEqual(invitesCites(variantes[1]), [], `plan ${i + 1} : invité dans sansInvite`);
      for (const v of variantes) {
        for (const c of ['titre', 'cadrage', 'action']) assert.ok(v[c], `plan ${i + 1} : ${c}`);
        assert.ok(v.repliques.length || v.action.length > 30, `plan ${i + 1} : rien à jouer`);
        const d = v.dessin;
        assert.ok(d.decor.length + d.persos.length > 0, `plan ${i + 1} : dessin vide`);
        for (const o of [...d.decor, ...(d.devant ?? [])]) assert.ok(DECORS.includes(o), `décor ${o}`);
        for (const q of [...v.repliques, ...d.persos].map((x) => x.qui)) assert.ok(typeof q === 'string' ? q in INVITES_LOOK : q >= 0 && q < n, `qui ${q}`);
        for (const x of d.persos) {
          assert.ok(POSES.includes(x.pose), `pose ${x.pose}`);
          assert.ok(HUMEURS.includes(x.humeur), `humeur ${x.humeur}`);
          for (const c of ['p', 'l']) if (x.opts?.[c]) assert.ok(OBJETS.includes(x.opts[c]), `objet ${x.opts[c]}`);
          if (x.opts?.hat) assert.ok(CHAPEAUX.includes(x.opts.hat), `chapeau ${x.opts.hat}`);
        }
        assert.ok(!/undefined|NaN/.test(dessiner(v, k, ctx)), `plan ${i + 1} : dessin abîmé`);
      }
    }
  });
}

test('hors connexion : tout fichier utile est dans sw.js', async () => {
  const { readdirSync } = await import('node:fs');
  const vm = await import('node:vm');
  const { readFileSync } = await import('node:fs');
  const racine = new URL('../public/', import.meta.url);
  const listes = vm.runInNewContext(readFileSync(new URL('sw.js', racine), 'utf8') + ';FICHIERS', { self: { addEventListener() {} } });
  const utiles = readdirSync(racine, { recursive: true }).map((f) => f.replaceAll('\\', '/'))
    .filter((f) => /\.(js|css|html|json|woff2|png)$/.test(f) && !/^(captures\/|sw\.js$|index\.html$)/.test(f));
  assert.deepEqual(utiles.filter((f) => !listes.includes(f)), []);
});

test('aucun code {…} ne reste à l’écran, fille comme garçon', async () => {
  const { texte } = await import('../public/regles.js');
  const chaines = (o) => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(chaines) : []);
  for (const genre of ['f', 'm']) {
    const ctx = { dist: [0, 1, 2, 3, 4], participants: Array(5).fill({ genre, prenom: 'A' }), invites: { frere: { present: false, prenom: '' } } };
    for (const k of SKETCHS) for (const c of chaines(k)) assert.ok(!/[{}]/.test(texte(c, ctx)), `${k.id} : ${c}`);
  }
});
test('le petit plus ne cite aucun invité', () => {
  for (const k of SKETCHS) assert.ok(!/\{nfrere\}|\bpapa\b|\bmaman\b/i.test(k.id === 'cookie' || k.id === 'musee' ? '' : k.bonus), k.id);
});
test('100 sketchs : 5 solos, 15 duos, 45 trios, 30 quatuors, 5 quintettes', () => {
  const c = {};
  for (const k of SKETCHS) c[k.roles.length] = (c[k.roles.length] ?? 0) + 1;
  assert.deepEqual(c, { 1: 5, 2: 15, 3: 45, 4: 30, 5: 5 });
  assert.equal(new Set(SKETCHS.map((k) => k.titre)).size, 100, 'titres en double');
});
test('chaque rôle joue ou parle', () => {
  for (const k of SKETCHS) {
    const vus = new Set(k.plans.flatMap((p) => [...p.repliques, ...p.dessin.persos].map((x) => x.qui)));
    k.roles.forEach((_, i) => assert.ok(vus.has(i), `${k.id} : rôle ${i} absent`));
  }
});
test('20 des nouveaux sketchs ont une apparition d’invité, et se jouent aussi sans', () => {
  const avec = SKETCHS.slice(26).filter((k) => k.plans.some((p) => invitesCites(p).length));
  assert.equal(avec.length, 20);
});
