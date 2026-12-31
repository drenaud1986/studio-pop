import test from 'node:test';
import assert from 'node:assert/strict';

let boite = {};
let panne = false;
globalThis.localStorage = {
  getItem: (k) => { if (panne) throw new Error('refusé'); return boite[k] ?? null; },
  setItem: (k, v) => { if (panne) throw new Error('refusé'); boite[k] = v; },
  removeItem: (k) => { delete boite[k]; },
};
const { lire, sauver, ajouter, reprise, casting, badgesGagnes } = await import('../public/etat.js');

test('JSON abîmé ou stockage refusé : état par défaut', () => {
  boite = { carnet: '{oups' };
  assert.deepEqual(lire().participants, []);
  boite = { carnet: 'null' };
  assert.equal(lire().sons, true);
  panne = true;
  assert.deepEqual(lire().copines, []);
  assert.doesNotThrow(() => sauver(lire()));
  panne = false;
  sauver(lire()); // le stockage remarche
});
test('stockage plein : la mémoire fait foi', () => {
  boite = {};
  panne = false;
  const ecrire = globalThis.localStorage.setItem;
  globalThis.localStorage.setItem = () => { throw new Error('plein'); };
  sauver({ ...lire(), sons: false });
  assert.equal(lire().sons, false);
  globalThis.localStorage.setItem = ecrire;
  sauver({ ...lire(), sons: true });
});
test('prénom vide et sixième participant refusés', () => {
  assert.throws(() => ajouter([], { prenom: '  ' }));
  assert.throws(() => ajouter(Array(5).fill({ prenom: 'A' }), { prenom: 'F' }));
  assert.throws(() => ajouter([{ prenom: 'Zoé' }], { prenom: ' zoé' }));
  assert.equal(ajouter([], { prenom: ' Zoé ' })[0].prenom, 'Zoé');
});
test('reprise', () => {
  const sk = [{ id: 'a', roles: [{}, {}], plans: [{}, {}] }];
  const e = { participants: [{}, {}], session: { sketchId: 'a', plan: 1 }, castings: { a: { dist: [0, 1] } } };
  assert.equal(reprise(e, sk), 'plan');
  assert.equal(reprise({ ...e, participants: [{}] }, sk), 'roles');
  assert.equal(reprise({ ...e, session: { ...e.session, sketchId: 'x' } }, sk), 'liste');
  assert.equal(reprise({ ...e, session: null }, sk), 'liste');
});
test('regarder un autre sketch ne change pas la distribution du premier', () => {
  const a = { id: 'a', roles: [{}, {}] }, b = { id: 'b', roles: [{}] };
  const e = { participants: [{}, {}], castings: {} };
  e.castings.a = { ...casting(e, a), dist: [1, 0] };
  e.castings.b = casting(e, b);
  assert.deepEqual(casting(e, a).dist, [1, 0]);
  assert.deepEqual(casting({ ...e, participants: [{}] }, a).dist, null);
});
test('badges', () => {
  assert.deepEqual(badgesGagnes({}, []), []);
  assert.deepEqual(badgesGagnes({ a: [true, false] }, []), ['Premier clap']);
  assert.deepEqual(badgesGagnes({ a: [true] }, ['a']), ['Premier clap', 'Premier film']);
  assert.ok(badgesGagnes({ a: [true] }, Array.from({ length: 5 }, (_, i) => 's' + i)).includes('Équipe de choc'));
});
test('copine retenue puis renommée', async () => {
  const { retenir } = await import('../public/etat.js');
  const l = retenir([], { prenom: 'Zoé' }, 'Zoé');
  assert.deepEqual(retenir(l, { prenom: 'Zoë' }, 'Zoé'), [{ prenom: 'Zoë' }]);
});
test('objet de mauvaise forme : on garde ce qui est lisible', () => {
  const look = { coiffure: 'long' };
  boite = { carnet: JSON.stringify({ participants: null, copines: [{ prenom: 'A', look }, { prenom: 'B' }, null], invites: {}, faits: 3, termines: 'x', castings: null }) };
  const e = lire();
  assert.deepEqual(e.participants, []);
  assert.deepEqual(e.copines.map((c) => c.prenom), ['A']);
  assert.equal(e.invites.frere.present, false);
  assert.deepEqual([e.faits, e.termines, e.castings], [{}, [], {}]);
});
test('favoris : bascule et forme abîmée', async () => {
  const { basculer } = await import('../public/etat.js');
  assert.deepEqual(basculer([], 'a'), ['a']);
  assert.deepEqual(basculer(['a', 'b'], 'a'), ['b']);
  boite = { carnet: JSON.stringify({ favoris: 'x', coches: [], dates: null }) };
  panne = false;
  sauver(lire());
  assert.deepEqual([lire().favoris, lire().coches, lire().dates], [[], {}, {}]);
});
test('suivi des plans', async () => {
  const { suivi } = await import('../public/etat.js');
  assert.deepEqual(suivi([true, false, true], 6), { faits: 2, total: 6, pourcent: 33 });
  assert.deepEqual(suivi(undefined, 4), { faits: 0, total: 4, pourcent: 0 });
});
test('photo de profil : une image s’affiche, tout le reste retombe sur l’avatar', async () => {
  const { apercu, nouvelle } = await import('../public/fiche.js');
  const { look } = nouvelle();
  assert.match(apercu(look, '', 'data:image/png;base64,AAAA'), /^<img class="tete photo" src="data:image\/png;base64,AAAA" alt="">$/);
  for (const x of [undefined, 'https://exemple.test/a.png', 'data:image/svg+xml;base64,AAAA', 'data:image/png;base64,AA" onerror="x']) assert.match(apercu(look, '', x), /^<svg /);
});
