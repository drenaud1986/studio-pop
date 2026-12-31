// Casting : qui tourne aujourd'hui, et les invités.
import { lire, sauver, ajouter, retenir } from '../etat.js';
import { ouvrirFiche, nouvelle, apercu } from '../fiche.js';
import { h, $, $$, entete, aller, redessiner } from '../outils.js';
import { son } from '../son.js';

export function casting(zone) {
  const etat = lire();
  const { participants: P, copines, invites } = etat;
  const garder = (maj) => { sauver({ ...lire(), ...maj }); son('clic'); redessiner(zone, () => casting(zone)); };
  const libres = copines.filter((c) => !P.some((p) => p.prenom.toLowerCase() === c.prenom.toLowerCase()));

  zone.innerHTML = `${entete('Le casting', '')}
    <h2>Qui tourne aujourd’hui ?</h2>
    <p class="doux">De 1 à 5 participants.</p>
    <ul class="gens">${P.map((p, i) => `<li class="carte">${apercu(p.look, '', p.photo)}<span><b>${h(p.prenom)}</b><small>${h(p.age)} ans</small></span>
      <button class="rond" data-modifier="${i}" aria-label="Modifier ${h(p.prenom)}">✎</button>
      <button class="rond" data-retirer="${i}" aria-label="Retirer ${h(p.prenom)}">✕</button></li>`).join('')}</ul>
    ${libres.length && P.length < 5 ? `<div class="puces" role="group" aria-label="Copines enregistrées">${libres.map((c) => `<button class="puce" data-copine="${copines.indexOf(c)}">+ ${h(c.prenom)}</button>`).join('')}</div>` : ''}
    <div id="fiche">${P.length < 5 ? '<button class="bouton clair" data-nouveau>+ Ajouter quelqu’un</button>' : ''}</div>
    <h2>Des invités ?</h2>
    <p class="doux">Pour de très courtes apparitions. Sans eux, les sketchs marchent aussi.</p>
    <div class="carte invites">
      <label class="ligne"><input type="checkbox" data-invite="frere" ${invites.frere.present ? 'checked' : ''}> Petit frère</label>
      ${invites.frere.present ? `<label>Son prénom<input data-frere maxlength="20" autocomplete="off" value="${h(invites.frere.prenom)}"></label>` : ''}
      <label class="ligne"><input type="checkbox" data-invite="papa" ${invites.papa ? 'checked' : ''}> Papa</label>
      <label class="ligne"><input type="checkbox" data-invite="maman" ${invites.maman ? 'checked' : ''}> Maman</label>
    </div>
    <button class="bouton gros" data-choisir ${P.length ? '' : 'disabled'}>Choisir un sketch →</button>`;

  const fiche = (i) => ouvrirFiche($('#fiche', zone), i < 0 ? nouvelle(lire().participants.length) : P[i], (f) => {
    const e = lire();
    const liste = ajouter(e.participants, f, 5, i);
    garder({ participants: liste, copines: retenir(e.copines, liste.at(i), e.participants[i]?.prenom ?? liste.at(i).prenom) });
  }, () => casting(zone));

  $('[data-nouveau]', zone)?.addEventListener('click', () => fiche(-1));
  for (const b of $$('[data-modifier]', zone)) b.addEventListener('click', () => fiche(+b.dataset.modifier));
  for (const b of $$('[data-retirer]', zone)) b.addEventListener('click', () => garder({ participants: P.filter((_, i) => i !== +b.dataset.retirer), session: null, castings: {} }));
  for (const b of $$('[data-copine]', zone)) b.addEventListener('click', () => garder({ participants: ajouter(P, copines[+b.dataset.copine]) }));
  for (const c of $$('[data-invite]', zone)) {
    c.addEventListener('change', () => {
      const nom = c.dataset.invite;
      const { invites } = lire(); // le prénom du frère a pu changer depuis l’affichage
      garder({ invites: { ...invites, [nom]: nom === 'frere' ? { ...invites.frere, present: c.checked } : c.checked } });
    });
  }
  $('[data-frere]', zone)?.addEventListener('input', (e) => sauver({ ...lire(), invites: { ...lire().invites, frere: { present: true, prenom: e.target.value.trim() } } }));
  $('[data-choisir]', zone).addEventListener('click', () => aller('liste'));
}
