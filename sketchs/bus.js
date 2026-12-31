import { plan, role } from './aide.js';
export default {
  id: 'bus',
  accessoires: ["Quatre chaises","Une assiette (le volant)","Des sacs à dos","Des bonbons","Un sac en papier vide"], titre: 'Le bus de la sortie scolaire', couleur: '#ffeaa6', themes: ['college', 'peu-texte', 'facile'],
  description: 'Deux heures de car, un sac de bonbons et un virage serré toutes les trois minutes.',
  preparation: 'Quatre chaises en deux rangs, une assiette pour le volant, des sacs à dos, des bonbons, un sac en papier vide.',
  bonus: 'Tout le monde chante la même chanson, chacun à une vitesse différente.',
  roles: [role('{0:La conductrice|Le conducteur}', 'concentration totale'), role('{1:La chanteuse|Le chanteur}', 'ne s’arrête jamais'), role('{2:La malade|Le malade} en car', 'devient {2:verte|vert}'), role('{3:La gourmande|Le gourmand}', 'négocie ses bonbons')],
  plans: [
    plan('Le départ', 'Plan large', 'Tout le monde secoue la tête en même temps au démarrage.',
      [[0, 'Vrrrrr ! Attention au départ !']], ['road'], [[0, 90, 130, 0.9, 'flat', 'hold', { p: 'plate', hat: 'cap' }], [1, 30, 200, 0.65, 'happy', 'up'], [2, 90, 215, 0.6, 'flat', 'rest'], [3, 150, 200, 0.65, 'happy', 'hold']]),
    plan('La chanson', 'Plan moyen', 'La même phrase, en boucle, de plus en plus fort. {0:La conductrice|Le conducteur} ferme les yeux.',
      [[1, 'Un kilomètre à pied, ça use, ça use…'], [1, 'Un kilomètre à pied, ça use, ça use…'], [0, 'STOP.', true]], ['window'], [[1, 58, 155, 1.15, 'happy', 'wide'], [0, 138, 170, 0.95, 'angry', 'face', { hat: 'cap' }]]),
    plan('Les virages', 'Plan large, sans couper', 'Tout le monde penche à gauche, puis à droite, puis très à gauche.',
      [[3, 'Mes bonboooons !', true]], ['road'], [[0, 42, 140, 0.75, 'shock', 'hold', { p: 'plate', r: -18, hat: 'cap' }], [1, 92, 150, 0.75, 'happy', 'up', { r: -18 }], [2, 142, 160, 0.75, 'sad', 'rest', { r: -18 }], [3, 90, 225, 0.65, 'shout', 'wide', { r: -18 }]]),
    plan('Le visage vert', 'Très gros plan', 'Joues gonflées, yeux ronds, sans un mot. Les autres s’écartent très lentement.',
      [[2, 'Je… ne… me… sens… pas…', true]], ['window'], [[2, 90, 170, 1.9, 'shock', 'face']]),
    plan('La négociation', 'Plan à deux', 'Échanger un bonbon comme si c’était un diamant.',
      [[1, 'Un bonbon contre le silence ?'], [3, 'Deux bonbons et tu ne chantes plus jamais.'], [1, 'Jamais jamais ?'], [3, 'Jusqu’à Noël.', true]], ['road'], [[1, 50, 165, 1.05, 'sly', 'offer'], [3, 135, 165, 1.05, 'sly', 'hold', { p: 'cookie' }]]),
    plan('L’arrivée', 'Plan large', 'Le car freine. {0:La conductrice|Le conducteur} regarde dehors, puis le plan, puis la caméra.',
      [[0, 'Terminus ! Le musée !'], [2, 'C’est notre collège.'], [0, '…J’ai fait un grand tour.', true]], ['door'], [[0, 60, 145, 0.95, 'sly', 'hip', { hat: 'cap' }], [2, 140, 165, 0.8, 'shock', 'point'], [1, 30, 215, 0.6, 'happy', 'up'], [3, 105, 215, 0.6, 'sad', 'rest']]),
  ],
};
