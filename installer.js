// Installation sur l'écran d'accueil : bouton quand le navigateur le propose, sinon les étapes à suivre.
import { entete, $ } from './outils.js';

let invitation = null; // évènement du navigateur, utilisable une seule fois
let installee = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

const CAPTURES = [['accueil', 'L’accueil'], ['liste', 'Choisir un sketch'], ['storyboard', 'Le storyboard'], ['plan', 'Un écran par plan, avec son dessin']];

function etapes() {
  const agent = navigator.userAgent;
  // Un iPad se présente comme un Mac, mais avec un écran tactile.
  if (/iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) {
    return ['Sur iPhone et iPad', ['Touche « Partager » (le carré avec une flèche vers le haut). Il est parfois rangé dans le menu « … ».', 'Choisis « Sur l’écran d’accueil ».', 'Touche « Ajouter ».']];
  }
  if (/Android/.test(agent)) return ['Sur Android', ['Ouvre le menu ⋮ du navigateur.', 'Choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».', 'Confirme.']];
  return ['Sur ordinateur', ['Dans Chrome ou Edge, clique sur l’icône d’installation, à droite de la barre d’adresse. Dans Safari sur Mac : Fichier, puis « Ajouter au Dock ».', 'Confirme.']];
}

function remplir(zone) {
  if (installee) zone.innerHTML = '<p class="doux">L’application est installée.</p>';
  else if (invitation) {
    zone.innerHTML = '<button class="bouton">Installer sur cet appareil</button>';
    $('button', zone).addEventListener('click', async () => {
      const evenement = invitation;
      invitation = null;
      await evenement.prompt();
      if ((await evenement.userChoice).outcome === 'accepted') installee = true;
      actualiser();
    });
  } else {
    const [ou, liste] = etapes();
    zone.innerHTML = `<h3>${ou}</h3><ol>${liste.map((e) => `<li>${e}</li>`).join('')}</ol>`;
  }
}
const actualiser = () => document.querySelectorAll('.installation').forEach(remplir);

addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invitation = e; actualiser(); });
addEventListener('appinstalled', () => { invitation = null; installee = true; actualiser(); });

export function installer(zone) {
  zone.innerHTML = `${entete('Installer l’application', 'reglages', false)}
    <p class="identite"><img src="icons/icone-192.png" alt="" width="72" height="72"><span><b>Studio Pop !</b><br>par David RENAUD. Gratuite, sans publicité, sans compte.</span></p>
    <div class="captures" role="region" aria-label="Captures d’écran" tabindex="0">${CAPTURES.map(([n, t]) => `<img src="captures/${n}.jpg" alt="${t}" width="375" height="812" loading="lazy">`).join('')}</div>
    <h2>À propos</h2>
    <ul class="carte">
      <li>De 1 à 5 participants, avec petit frère, papa ou maman en invités.</li>
      <li>Des sketchs à filmer chez soi, plan par plan, chaque plan dessiné.</li>
      <li>Fonctionne sans internet une fois ouverte.</li>
    </ul>
    <h2>Comment installer ?</h2>
    <div class="carte installation"></div>`;
  remplir($('.installation', zone));
}
