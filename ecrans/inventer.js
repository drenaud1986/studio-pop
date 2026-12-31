// Inventer son sketch, plan par plan. Le brouillon est gardé à chaque frappe.
import { lire, sauver } from '../etat.js';
import { valider, LIEUX, MAX_PLANS } from '../mes-sketchs.js';
import { h, $, $$, entete, aller, redessiner } from '../outils.js';

const planVide = () => ({ decor: '', action: '', repliques: [[0, '', false]] });
const vide = () => ({ id: '', titre: '', roles: ['', ''], plans: [planVide()] });

export function inventer(zone, id = '') {
  const etat = lire();
  const existant = etat.miens.find((m) => m.id === id);
  const b = structuredClone(etat.brouillon?.id === id ? etat.brouillon : existant ?? vide());
  const nomRole = (i) => b.roles[i]?.trim() || `Rôle ${i + 1}`;
  const garder = () => sauver({ ...lire(), brouillon: b });
  const refaire = () => { garder(); redessiner(zone, () => inventer(zone, id)); };

  zone.innerHTML = `${entete(existant ? 'Modifier mon sketch' : 'Inventer un sketch', 'liste')}
    <form class="inventer" novalidate>
    <label>Titre<input data-champ="titre" maxlength="60" value="${h(b.titre)}"></label>
    <label>Combien de rôles ?<select data-champ="nombre">${[1, 2, 3, 4, 5].map((n) => `<option ${n === b.roles.length ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    ${b.roles.map((r, i) => `<label>Nom du rôle ${i + 1}<input data-champ="role" data-r="${i}" maxlength="30" placeholder="La prof, le robot…" value="${h(r)}"></label>`).join('')}
    ${b.plans.map((p, i) => `<fieldset class="carte"><legend>Plan ${i + 1}</legend>
      <label>Décor<select data-champ="decor" data-p="${i}">${Object.entries(LIEUX).map(([v, t]) => `<option value="${v}" ${v === p.decor ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label>Ce qu’on fait<textarea data-champ="action" data-p="${i}" rows="2" maxlength="300">${h(p.action)}</textarea></label>
      ${p.repliques.map(([q, t, fort], j) => `<div class="ligne-replique">
        <select data-champ="qui" data-p="${i}" data-j="${j}" aria-label="Qui parle, plan ${i + 1}">${b.roles.map((_, r) => `<option value="${r}" ${r === q ? 'selected' : ''}>${h(nomRole(r))}</option>`).join('')}</select>
        <textarea data-champ="texte" data-p="${i}" data-j="${j}" rows="2" maxlength="200" aria-label="Réplique, plan ${i + 1}" placeholder="Ce qu’on dit…">${h(t)}</textarea>
        <label class="ligne"><input type="checkbox" data-champ="fort" data-p="${i}" data-j="${j}" ${fort ? 'checked' : ''}> Très fort !</label></div>`).join('')}
      <button type="button" class="bouton clair" data-replique="${i}">+ Une réplique</button>
      ${b.plans.length > 1 ? `<button type="button" class="bouton clair" data-oter="${i}">Supprimer ce plan</button>` : ''}
    </fieldset>`).join('')}
    ${b.plans.length < MAX_PLANS ? '<button type="button" class="bouton clair" data-plan>+ Un plan</button>' : ''}
    <p class="erreur" role="alert"></p>
    <button class="bouton gros">Enregistrer mon sketch</button>
    ${existant ? '<button type="button" class="bouton clair" data-effacer>Effacer ce sketch</button>' : ''}
    </form>`;

  const form = $('form', zone);
  form.addEventListener('input', (e) => {
    const { champ, p, j, r } = e.target.dataset;
    const v = e.target.value;
    if (champ === 'titre') b.titre = v;
    else if (champ === 'role') { b.roles[r] = v; for (const o of $$(`[data-champ=qui] option[value="${r}"]`, form)) o.textContent = nomRole(+r); }
    else if (champ === 'decor' || champ === 'action') b.plans[p][champ] = v;
    else if (champ === 'qui') b.plans[p].repliques[j][0] = +v;
    else if (champ === 'texte') b.plans[p].repliques[j][1] = v;
    else if (champ === 'fort') b.plans[p].repliques[j][2] = e.target.checked;
    else return;
    garder();
  });
  $('[data-champ=nombre]', form).addEventListener('change', (e) => { b.roles = Array.from({ length: +e.target.value }, (_, i) => b.roles[i] ?? ''); refaire(); });
  for (const x of $$('[data-replique]', form)) x.addEventListener('click', () => { b.plans[x.dataset.replique].repliques.push([0, '', false]); refaire(); });
  for (const x of $$('[data-oter]', form)) {
    x.addEventListener('click', () => { if (confirm('Supprimer ce plan ?')) { b.plans.splice(+x.dataset.oter, 1); refaire(); } });
  }
  $('[data-plan]', form)?.addEventListener('click', () => { b.plans.push(planVide()); refaire(); });

  // Un sketch modifié repart de zéro : ses plans ont pu changer.
  const ranger = (sketchId, miens) => {
    const e = lire();
    const sans = (o) => { const { [sketchId]: _, ...reste } = o; return reste; };
    sauver({ ...e, miens, brouillon: null, faits: sans(e.faits), castings: sans(e.castings), coches: sans(e.coches), dates: sans(e.dates), termines: e.termines.filter((x) => x !== sketchId), session: e.session?.sketchId === sketchId ? null : e.session });
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
      const nouveau = valider({ ...b, id: existant?.id ?? `mien-${Date.now()}` });
      const miens = lire().miens;
      ranger(nouveau.id, existant ? miens.map((m) => (m.id === nouveau.id ? nouveau : m)) : [nouveau, ...miens]);
      aller('sketch/' + nouveau.id);
    } catch (err) { $('.erreur', form).textContent = err.message; }
  });
  $('[data-effacer]', form)?.addEventListener('click', () => {
    if (!confirm('Effacer ce sketch pour de bon ?')) return;
    ranger(id, lire().miens.filter((m) => m.id !== id));
    sauver({ ...lire(), favoris: lire().favoris.filter((x) => x !== id) });
    aller('liste');
  });
}
