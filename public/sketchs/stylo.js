import { plan, role } from './aide.js';
export default {
  id: 'stylo',
  accessoires: ["Un stylo ordinaire","Un cahier","Une pile de livres","Une feuille « 99,99 »"], titre: 'Le stylo qui fait les devoirs', couleur: '#d6e4ff', themes: ['pub', 'college', 'facile'],
  description: 'Fausse pub : le Turbo-Stylo 3000 fait tes devoirs tout seul. Enfin, presque. Enfin, pas du tout.',
  preparation: 'Un stylo ordinaire, un cahier, une pile de livres, une feuille avec le prix « 99,99 ».',
  bonus: 'Inventer le numéro de téléphone le plus long du monde et le chanter.',
  roles: [role('{0:La vendeuse|Le vendeur}', 'sourire indestructible'), role('L’élève', 'au bord du désespoir')],
  plans: [
    plan('Avant', 'Plan moyen, très exagéré', 'L’élève est {1:écrasée|écrasé} sur son cahier et pleure sur une multiplication.',
      [[1, 'Sept fois huit… Sept fois huit… POURQUOI ?', true]], ['board'], [[1, 90, 180, 1.2, 'sad', 'face']], ['table']),
    plan('La solution', 'Plan large', '{0:La vendeuse|Le vendeur} surgit avec le stylo levé comme une épée.',
      [[0, 'Stop ! Voici le TURBO-STYLO 3000 !'], [1, 'C’est un stylo.'], [0, 'Un TURBO stylo.', true]], ['boom'], [[0, 70, 145, 1.15, 'happy', 'one'], [1, 140, 190, 0.8, 'shock', 'rest']]),
    plan('La démonstration', 'Gros plan sur les mains, puis le visage', '{0:La vendeuse|Le vendeur} lâche le stylo sur le cahier et attend. Il ne se passe rien. Sourire.',
      [[0, 'Regardez comme il travaille !'], [1, 'Il dort.'], [0, 'Il réfléchit. C’est un intellectuel.', true]], [], [[0, 55, 140, 1, 'happy', 'point'], [1, 135, 180, 0.9, 'flat', 'rest']], ['table']),
    plan('Le témoignage', 'Face caméra', 'L’élève récite comme un robot, en lisant une feuille très visible.',
      [[1, 'Depuis que j’ai ce stylo, j’ai des notes… avec des chiffres.', true]], ['window'], [[1, 90, 170, 1.7, 'flat', 'hold', { p: 'paper' }]]),
    plan('Le prix', 'Plan moyen, de plus en plus vite', 'Ajouter des cadeaux : une gomme, un livre, une chaussette, la pile entière.',
      [[0, 'Pour seulement 99 euros et 99 centimes !'], [0, 'Et en cadeau : LES DEVOIRS DE MON COUSIN !', true]], ['price'], [[0, 55, 165, 1.05, 'shout', 'offer'], [1, 135, 180, 0.9, 'shock', 'hold']]),
    plan('Les petites lignes', 'Gros plan', 'Lire sans respirer, tout bas et très vite.',
      [[0, 'Le stylo n’écrit pas, ne calcule pas et n’a pas d’encre.'], [1, 'IL N’A PAS D’ENCRE ?!', true]], ['price'], [[1, 62, 165, 1.3, 'angry', 'up'], [0, 148, 175, 0.85, 'sly', 'rest']]),
  ],
};
