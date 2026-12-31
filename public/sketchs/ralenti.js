import { plan, role } from './aide.js';
export default {
  id: 'ralenti',
  accessoires: ["Une télécommande","Des foulards","Des lunettes de soleil","Un coussin"], titre: 'Mission au ralenti', couleur: '#ffc9b3', themes: ['peu-texte', 'enquete', 'fou-rire'],
  description: 'Un film d’action à gros budget… où tout est au ralenti, même les bruits. Objectif : récupérer la télécommande.',
  preparation: 'Une télécommande, des foulards, des lunettes de soleil, un coussin. Salon dégagé : on joue lentement, sans courir ni sauter.',
  bonus: 'Ajouter au montage une musique de film très grave.',
  roles: [role('{0:L’héroïne|Le héros}', 'cheveux au vent'), role('{1:La complice|Le complice}', 'bruitages à la bouche'), role('{2:La méchante|Le méchant}', 'rire diabolique'), role('{3:La gardienne|Le gardien}', 'ne voit rien du tout')],
  plans: [
    plan('Le trésor', 'Gros plan', 'La télécommande brille sur un coussin. {2:La méchante|Le méchant} la caresse en riant très lentement.',
      [[2, 'Mou… ha… ha… La télé est à moi.', true]], ['night'], [[2, 90, 160, 1.3, 'sly', 'hold', { p: 'remote', dark: 1 }]]),
    plan('L’entrée', 'Plan large', 'Les deux complices avancent au ralenti, côte à côte, lunettes de soleil, sans se regarder.',
      [[1, 'Poum… poum… poum…']], ['door'], [[0, 55, 150, 0.95, 'flat', 'hip', { gl: 1 }], [1, 128, 150, 0.95, 'flat', 'hip', { gl: 1 }]]),
    plan('La garde', 'Plan moyen', '{3:La gardienne|Le gardien} regarde à gauche quand ils passent à droite, et inversement.',
      [[3, 'Rien… à… si… gna… ler…']], ['window'], [[3, 90, 135, 1, 'flat', 'hip', { hat: 'police' }], [0, 32, 215, 0.65, 'sly', 'wide'], [1, 150, 215, 0.65, 'shock', 'shh']]),
    plan('La bataille de coussins', 'Plan large, tout au ralenti', 'Un coussin vole très lentement. Chacun fait la grimace avant d’être touché.',
      [[0, 'Noooooon…'], [2, 'Siiiiiii…', true]], ['boom'], [[0, 40, 155, 0.95, 'shout', 'up', { r: -14 }], [2, 140, 155, 0.95, 'shock', 'wide', { r: 14 }], [1, 90, 225, 0.6, 'happy', 'up']]),
    plan('La récupération', 'Très gros plan sur la main, puis le visage', 'La main avance, tremble, saisit la télécommande. Souffle de victoire.',
      [[0, 'Enfin… le… dessin… animé…', true]], ['star'], [[0, 90, 165, 1.5, 'happy', 'one', { p: 'remote' }]]),
    plan('La chute', 'Plan large, vitesse normale', 'Tout redevient normal d’un coup. {3:La gardienne|Le gardien} hausse les épaules.',
      [[3, 'Elle n’a pas de piles.'], [0, 'Quoi ?'], [2, 'C’est moi qui les ai. Héhé.', true], [1, 'On recommence tout ?!']], [], [[3, 90, 130, 0.95, 'flat', 'one', { hat: 'police' }], [0, 30, 200, 0.7, 'shock', 'face', { p: 'remote' }], [2, 148, 200, 0.7, 'sly', 'offer'], [1, 90, 230, 0.55, 'sad', 'rest']]),
  ],
};
