import test from 'node:test';
import assert from 'node:assert/strict';
import { filtrer, distribuer, echanger, texte, planSelonInvites, echapper } from '../public/regles.js';

const s = (id, n, themes = []) => ({ id, roles: Array(n).fill({}), themes });
const P = [{ prenom: 'Zoé', genre: 'f' }, { prenom: 'Tom', genre: 'm' }];
const sans = { frere: { present: false, prenom: '' }, papa: false, maman: false };

test('nombre exact', () => {
  const l = [s('a', 2), s('b', 3, ['pub']), s('c', 3)];
  assert.deepEqual(filtrer(l, 3).map((x) => x.id), ['b', 'c']);
  assert.deepEqual(filtrer(l, 3, null, true).map((x) => x.id), ['b', 'c', 'a']);
  assert.deepEqual(filtrer(l, 3, 'pub', true).map((x) => x.id), ['b']);
});
test('trop de rôles', () => assert.throws(() => distribuer(3, 2)));
test('accord et échange', () => {
  const ctx = { dist: [1, 0], participants: P, invites: sans };
  assert.equal(texte('{0:La jurée|Le juré} {n0}', ctx), 'Le juré Tom');
  ctx.dist = echanger(ctx.dist, 0, 1);
  assert.equal(texte('{0:La jurée|Le juré} {n0}', ctx), 'La jurée Zoé');
});
test('prénom du frère, avec repli', () => {
  const ctx = { dist: [], participants: P, invites: { ...sans, frere: { present: true, prenom: 'Léo' } } };
  assert.equal(texte('{nfrere}', ctx), 'Léo');
  ctx.invites.frere.prenom = '';
  assert.equal(texte('{nfrere}', ctx), 'Petit frère');
});
test('invité absent', () => {
  const plan = { titre: 't', repliques: [{ qui: 'frere', texte: 'a' }], dessin: { persos: [{ qui: 'frere' }] }, sansInvite: { repliques: [], dessin: { persos: [] } } };
  assert.deepEqual(planSelonInvites(plan, sans).repliques, []);
  assert.equal(planSelonInvites(plan, sans).titre, 't');
  assert.equal(planSelonInvites(plan, { ...sans, frere: { present: true } }), plan);
});
test('échappement', () => assert.equal(echapper('<b>&"'), '&lt;b&gt;&amp;&quot;'));
