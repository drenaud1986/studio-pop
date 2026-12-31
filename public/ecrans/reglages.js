// Copines, sons, installation, avis.
import { lire, sauver, toutEffacer, ajouter } from '../etat.js';
import { ouvrirFiche, nouvelle, apercu } from '../fiche.js';
import { h, $, $$, entete, aller } from '../outils.js';

export function reglages(zone) {
  const etat = lire();
  const C = etat.copines;
  zone.innerHTML = `${entete('Réglages', '', false)}
    <h2>Mon équipe</h2>
    <ul class="gens">${C.map((c, i) => `<li class="carte">${apercu(c.look, '', c.photo)}<span><b>${h(c.prenom)}</b><small>${h(c.age)} ans</small></span>
      <button class="rond" data-modifier="${i}" aria-label="Modifier ${h(c.prenom)}">✎</button>
      <button class="rond" data-retirer="${i}" aria-label="Supprimer ${h(c.prenom)}">✕</button></li>`).join('')}</ul>
    <div id="fiche"><button class="bouton clair" data-nouveau>+ Ajouter</button></div>
    <h2>Sons</h2>
    <label class="carte ligne"><input type="checkbox" data-sons ${etat.sons ? 'checked' : ''}> Activer les sons</label>
    <h2>L’application</h2>
    <a class="bouton clair" href="#/installer">Installer l’application</a>
    <div id="avis"></div>
    <h2>Mes données</h2>
    <p class="doux">Tout reste sur cet appareil.</p>
    <button class="bouton clair" data-effacer>Tout effacer</button>
    <footer><a href="confidentialite.html">Confidentialité</a> · <a href="conditions.html">Conditions d’utilisation</a><br>Application créée par David RENAUD</footer>`;

  const fiche = (i) => ouvrirFiche($('#fiche', zone), i < 0 ? nouvelle(C.length) : C[i], (f) => {
    const copines = ajouter(C, f, 30, i);
    // La fiche modifiée suit aussi dans les participants du jour.
    const participants = lire().participants.map((p) => (i >= 0 && p.prenom === C[i].prenom ? copines[i] : p));
    sauver({ ...lire(), copines, participants });
    reglages(zone);
  }, () => reglages(zone));
  $('[data-nouveau]', zone).addEventListener('click', () => fiche(-1));
  for (const b of $$('[data-modifier]', zone)) b.addEventListener('click', () => fiche(+b.dataset.modifier));
  for (const b of $$('[data-retirer]', zone)) {
    b.addEventListener('click', () => {
      if (!confirm(`Supprimer ${C[+b.dataset.retirer].prenom} ?`)) return;
      sauver({ ...lire(), copines: C.filter((_, i) => i !== +b.dataset.retirer) });
      reglages(zone);
    });
  }
  $('[data-sons]', zone).addEventListener('change', (e) => sauver({ ...lire(), sons: e.target.checked }));
  $('[data-effacer]', zone).addEventListener('click', () => {
    if (!confirm('Effacer les prénoms, la progression et les badges de cet appareil ?')) return;
    toutEffacer();
    aller('');
  });
  avis($('#avis', zone));
}

let brouillon = '';

// « Votre avis compte » : masqué si le serveur n'a pas d'adresse ; le texte reste en cas d'échec.
async function avis(zone) {
  let ouvert = true;
  try {
    const r = await fetch('avis.php', { cache: 'no-store' });
    ouvert = r.ok && (await r.json()).ouvert === true;
  } catch { /* hors connexion ou sans PHP : on montre le formulaire, l'envoi dira pourquoi */ }
  if (!ouvert) return;
  zone.innerHTML = `<h2>Votre avis compte</h2>
    <form class="carte">
      <fieldset class="choix"><legend>C’est</legend><label><input type="radio" name="type" value="idee" checked> Une idée</label><label><input type="radio" name="type" value="bug"> Un bug</label></fieldset>
      <label>Ton message<textarea name="texte" rows="4" maxlength="2000" required></textarea></label>
      <button class="bouton">Envoyer</button>
      <p role="status" class="erreur"></p>
    </form>`;
  const form = $('form', zone);
  form.texte.value = brouillon;
  form.texte.addEventListener('input', () => { brouillon = form.texte.value; });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bouton = $('button', form);
    const statut = $('[role=status]', form);
    bouton.disabled = true;
    try {
      const r = await fetch('avis.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: new FormData(form).get('type'), texte: form.texte.value }) });
      const json = await r.json();
      if (!r.ok || !json.ok) throw new Error(json.erreur ?? 'Envoi impossible. Ton message est gardé.');
      brouillon = form.texte.value = '';
      statut.className = 'merci';
      statut.textContent = 'Merci, c’est parti !';
    } catch (err) {
      statut.className = 'erreur';
      statut.textContent = err instanceof TypeError || err instanceof SyntaxError ? 'Envoi impossible. Ton message est gardé : réessaie avec internet.' : err.message;
    }
    bouton.disabled = false;
  });
}
