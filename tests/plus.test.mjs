import test from 'node:test';
import assert from 'node:assert/strict';
import { construire, valider, tousLesSketchs } from '../public/mes-sketchs.js';
import { SKETCHS } from '../public/sketchs/index.js';
import { repliquesDe, auHasard, cotes } from '../public/regles.js';
import { dessiner } from '../public/dessin.js';

const brouillon = () => ({ id: 'mien-1', titre: ' Le chat <boss> ', roles: ['Le chat', ''], plans: [
  { decor: 'sofa', action: 'Le chat entre.', repliques: [[0, 'Miaou.', true], [1, '', false]] },
  { decor: '', action: '', repliques: [[1, 'Pardon ?', false]] },
] });
const look = { coiffure: 'long', cheveux: '#222222', haut: '#e8417a', lunettes: false };

test('sketch inventé : se dessine comme les autres', () => {
  const k = construire(valider(brouillon()));
  assert.equal(k.titre, 'Le chat <boss>');
  assert.deepEqual(k.roles.map((r) => r.nom), ['Le chat', 'Rôle 2']);
  assert.equal(k.plans.length, 2);
  assert.equal(k.plans[0].repliques.length, 1, 'réplique vide ignorée');
  const ctx = { dist: [0, 1], participants: [{ look }, { look }] };
  for (const p of k.plans) assert.ok(!/undefined|NaN|<boss>/.test(dessiner(p, k, ctx)));
});
test('sketch inventé : refus clairs', () => {
  assert.throws(() => valider({ ...brouillon(), titre: ' ' }), /titre/);
  assert.throws(() => valider({ ...brouillon(), plans: [] }), /plan/);
  assert.throws(() => valider({ ...brouillon(), plans: [{ decor: '', action: ' ', repliques: [] }] }), /Plan 1/);
  assert.equal(valider({ ...brouillon(), roles: ['A'] }).plans[1].repliques[0][0], 0, 'rôle disparu ramené au premier');
});
test('les sketchs inventés passent devant, un brouillon abîmé est ignoré', () => {
  const tous = tousLesSketchs([brouillon(), { id: 'mien-2' }, null]);
  assert.equal(tous.length, SKETCHS.length + 1);
  assert.equal(tous[0].id, 'mien-1');
});
test('antisèche : seulement les répliques du rôle, avec le numéro du plan', () => {
  const k = construire(valider(brouillon()));
  assert.deepEqual(repliquesDe(k, 1, {}).map((r) => [r.plan, r.texte]), [[2, 'Pardon ?']]);
});
test('surprise : d’abord un sketch jamais tourné', () => {
  const l = [{ id: 'a' }, { id: 'b' }];
  assert.equal(auHasard(l, ['a'], () => 0.99).id, 'b');
  assert.equal(auHasard(l, ['a', 'b'], () => 0).id, 'a');
  assert.equal(auHasard([], [], () => 0), undefined);
});

test('les bulles changent de côté quand la parole change', () => {
  const de = (...q) => cotes(q.map((qui) => ({ qui }))).map((c) => c[0]).join('');
  assert.equal(de(0, 1, 0, 1), 'gdgd');
  assert.equal(de(0, 0, 1, 'papa'), 'ggdg');
  assert.equal(de(), '');
});
