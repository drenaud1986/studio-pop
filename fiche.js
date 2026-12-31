// Fiche d'un participant ou d'une copine : prénom, âge, fille ou garçon, apparence du personnage.
import { personnage } from './dessin.js';
import { h, $ } from './outils.js';

const COIFFURES = { long: 'Longs', tail: 'Queue de cheval', bun: 'Chignon', short: 'Courts' };
const CHEVEUX = { '#e0b45c': 'blonds', '#c98b45': 'châtain clair', '#5b3420': 'bruns', '#2a2230': 'noirs', '#b0481f': 'roux' };
const HAUTS = { '#e8417a': 'rose', '#17a398': 'turquoise', '#f58220': 'orange', '#3f7de0': 'bleu', '#8a5fc0': 'violet', '#2f9e44': 'vert' };

export const nouvelle = (i = 0) => ({
  prenom: '', age: 11, genre: 'f',
  look: { coiffure: Object.keys(COIFFURES)[i % 4], cheveux: Object.keys(CHEVEUX)[(i + 1) % 5], haut: Object.keys(HAUTS)[i % 6], lunettes: false },
});

// Seule une image encodée sur place est acceptée : le texte part tel quel dans la page.
const PHOTO = /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/;

export const apercu = (look, label = '', photo) => PHOTO.test(photo) ? `<img class="tete photo" src="${photo}" alt="${h(label)}">` : `<svg viewBox="-42 -72 84 104" class="tete" ${label ? `role="img" aria-label="${h(label)}"` : 'aria-hidden="true"'}>${personnage(look, 0, 0, 1)}</svg>`;

const pastilles = (nom, couleurs, choisie, legende) => `<fieldset class="pastilles"><legend>${legende}</legend>${Object.entries(couleurs)
  .map(([c, t]) => `<label title="${t}"><input type="radio" name="${nom}" value="${c}" ${c === choisie ? 'checked' : ''} aria-label="${legende} ${t}"><span style="background:${c}"></span></label>`).join('')}</fieldset>`;

// Recadre au carré et réduit : une photo de téléphone ne tiendrait pas dans le stockage.
// shortcut: tout vit dans localStorage (environ 5 Mo), passer à IndexedDB au-delà d’une trentaine de photos.
async function reduire(fichier) {
  const image = await createImageBitmap(fichier);
  const cote = Math.min(image.width, image.height);
  const toile = document.createElement('canvas');
  toile.width = toile.height = 256;
  toile.getContext('2d').drawImage(image, (image.width - cote) / 2, (image.height - cote) / 2, cote, cote, 0, 0, 256, 256);
  return toile.toDataURL('image/webp', 0.85);
}

// Ouvre la fiche dans `zone` ; `valider(fiche)` peut lever une erreur, affichée sous le formulaire.
export function ouvrirFiche(zone, fiche, valider, annuler) {
  let photo = fiche.photo;
  zone.innerHTML = `<form class="carte fiche" novalidate>
    <div class="apercu">${apercu(fiche.look, 'Ton personnage', photo)}</div>
    <label class="bouton clair">📷 Choisir une photo<input type="file" accept="image/*" class="cache" data-photo></label>
    <button type="button" class="bouton clair" data-sans-photo ${photo ? '' : 'hidden'}>Retirer la photo</button>
    <label>Prénom<input name="prenom" maxlength="20" autocomplete="off" value="${h(fiche.prenom)}"></label>
    <label>Âge<input name="age" type="number" min="3" max="99" inputmode="numeric" value="${h(fiche.age)}"></label>
    <fieldset class="choix"><legend>Fille ou garçon</legend>
      <label><input type="radio" name="genre" value="f" ${fiche.genre === 'f' ? 'checked' : ''}> Fille</label>
      <label><input type="radio" name="genre" value="m" ${fiche.genre === 'm' ? 'checked' : ''}> Garçon</label></fieldset>
    <label>Cheveux<select name="coiffure">${Object.entries(COIFFURES).map(([v, t]) => `<option value="${v}" ${v === fiche.look.coiffure ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    ${pastilles('cheveux', CHEVEUX, fiche.look.cheveux, 'Cheveux')}
    ${pastilles('haut', HAUTS, fiche.look.haut, 'Pull')}
    <label class="ligne"><input type="checkbox" name="lunettes" ${fiche.look.lunettes ? 'checked' : ''}> Lunettes</label>
    <p class="erreur" role="alert"></p>
    <div class="boutons"><button class="bouton">Valider</button><button type="button" class="bouton clair" data-annuler>Annuler</button></div>
  </form>`;
  const form = $('form', zone);
  const montrer = () => {
    $('.apercu', form).innerHTML = apercu(lireForm().look, 'Ton personnage', photo);
    $('[data-sans-photo]', form).hidden = !photo;
  };
  const lireForm = () => {
    const d = new FormData(form);
    return {
      ...(photo ? { photo } : {}),
      prenom: d.get('prenom'), age: Math.min(99, Math.max(3, Math.round(Number(d.get('age'))) || 11)), genre: d.get('genre'),
      look: { coiffure: d.get('coiffure'), cheveux: d.get('cheveux'), haut: d.get('haut'), lunettes: d.has('lunettes') },
    };
  };
  form.addEventListener('change', (e) => {
    // Choisir « Garçon » propose des cheveux courts, qu’on peut ensuite changer.
    if (e.target.name === 'genre') form.coiffure.value = e.target.value === 'm' ? 'short' : fiche.look.coiffure;
    montrer();
  });
  $('[data-photo]', form).addEventListener('change', async (e) => {
    try {
      photo = await reduire(e.target.files[0]);
      $('.erreur', form).textContent = '';
    } catch {
      $('.erreur', form).textContent = 'Cette image ne peut pas être lue.';
    }
    e.target.value = '';
    montrer();
  });
  $('[data-sans-photo]', form).addEventListener('click', () => { photo = undefined; montrer(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    try { valider(lireForm()); } catch (err) { $('.erreur', form).textContent = err.message; }
  });
  $('[data-annuler]', form).addEventListener('click', annuler);
  $('[name=prenom]', form).focus();
}
