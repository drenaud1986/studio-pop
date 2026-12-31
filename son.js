// Sons synthétisés (aucun fichier). Rien n'est joué avant le premier geste.
// Une note : [début en s, fréquence en Hz, durée en s, forme, volume].
import { lire } from './etat.js';

const SONS = {
  clic: [[0, 620, 0.05, 'triangle', 0.12]],
  clap: [[0, 180, 0.07, 'square', 0.25], [0.11, 130, 0.12, 'square', 0.3]],
  victoire: [[0, 523, 0.12, 'square', 0.09], [0.13, 523, 0.12, 'square', 0.09], [0.26, 659, 0.12, 'square', 0.09], [0.39, 784, 0.3, 'square', 0.1], [0.7, 1047, 0.5, 'square', 0.1], [0.39, 392, 0.8, 'triangle', 0.25]],
};

let contexte;
export function son(nom) {
  if (!lire().sons || navigator.userActivation?.hasBeenActive === false) return;
  try {
    contexte ??= new AudioContext();
    contexte.resume();
    const depart = contexte.currentTime + 0.01;
    for (const [debut, frequence, duree, forme, volume] of SONS[nom]) {
      const source = contexte.createOscillator();
      const gain = contexte.createGain();
      source.type = forme;
      source.frequency.value = frequence;
      gain.gain.setValueAtTime(volume, depart + debut);
      gain.gain.exponentialRampToValueAtTime(0.001, depart + debut + duree);
      source.connect(gain).connect(contexte.destination);
      source.start(depart + debut);
      source.stop(depart + debut + duree);
    }
  } catch { /* appareil sans audio : l'application marche en silence */ }
}
