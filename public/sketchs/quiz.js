import { plan, role } from './aide.js';
export default {
  id: 'quiz',
  accessoires: ["Une table","Trois cuillères (les buzzers)","Une chaussette","Une feuille de scores"], titre: 'Qui veut gagner une chaussette ?', couleur: '#ffe3ef', themes: ['tele', 'impro', 'fou-rire'],
  description: 'Le grand jeu télé où l’on peut tout gagner, à condition que « tout » soit une chaussette.',
  preparation: 'Une table, trois cuillères en guise de buzzers, une chaussette, une feuille de scores.',
  bonus: 'Faire une pause publicité improvisée de dix secondes au milieu du jeu.',
  roles: [role('{0:L’animatrice|L’animateur}', 'voix de présentateur'), role('{1:La championne|Le champion}', '{1:très sûre|très sûr} de gagner'), role('{2:La distraite|Le distrait}', 'buzze pour rien'), role('{3:La tricheuse|Le tricheur}', 'a un papier dans la manche')],
  plans: [
    plan('Le générique', 'Plan large', 'Tout le monde chante un générique inventé, puis applaudit très fort.',
      [[0, 'Bienvenue dans « Qui veut gagner une CHAUSSETTE » !'], [1, 'La paire ?'], [0, 'Ne soyons pas fous.', true]], ['star'], [[0, 90, 125, 0.95, 'happy', 'wide'], [1, 28, 200, 0.65, 'happy', 'up'], [2, 90, 215, 0.6, 'shock', 'rest'], [3, 152, 200, 0.65, 'sly', 'rest']], ['desk']),
    plan('Les candidats', 'Un gros plan chacun', 'Chaque personne se présente en improvisant sa plus grande passion, la plus bizarre possible.',
      [[0, 'Présentez-vous en une phrase !']], ['star'], [[1, 40, 165, 0.9, 'happy', 'one'], [2, 90, 165, 0.9, 'shock', 'face'], [3, 142, 165, 0.9, 'sly', 'hip']]),
    plan('La question', 'Plan à quatre', '{2:La distraite|Le distrait} buzze avant la question.',
      [[0, 'Question : combien de…'], [2, 'TOC ! Bleu !'], [0, '…pattes a une araignée ?'], [2, 'Je maintiens : bleu.', true]], [], [[0, 30, 140, 0.8, 'shock', 'hold', { p: 'paper' }], [1, 78, 185, 0.7, 'flat', 'rest'], [2, 118, 185, 0.7, 'happy', 'point'], [3, 158, 185, 0.7, 'sly', 'rest']], ['desk']),
    plan('La triche', 'Très gros plan sur la manche, puis le visage', '{3:La tricheuse|Le tricheur} lit son antisèche, qui date du contrôle d’histoire.',
      [[0, 'La capitale de l’Italie ?'], [3, 'Vercingétorix !'], [1, '…Elle a la mauvaise antisèche.'.replace('Elle a', '{3:Elle|Il} a'), true]], ['board'], [[3, 90, 170, 1.6, 'sly', 'hold', { p: 'paper' }]]),
    plan('La question finale', 'Plan à deux, musique de suspense', 'Improviser une question impossible. Très longue hésitation avant de répondre.',
      [[0, 'Pour la chaussette : quel est MON plat préféré ?'], [1, 'Les… les épinards ?'], [0, 'C’est incroyable. C’est faux.', true]], ['lamp'], [[0, 48, 155, 1.05, 'sly', 'point'], [1, 132, 160, 1.05, 'shock', 'face']]),
    plan('La remise du prix', 'Plan large', 'Personne n’a gagné, mais la chaussette est volée en plein direct.',
      [[0, 'Et le trophée revient à…'], [2, 'Trop tard, je l’ai mise.'], [1, 'Elle porte MA chaussette !'.replace('Elle porte', '{2:Elle|Il} porte'), true], [3, 'Coupez !']], ['boom'], [[2, 92, 140, 1, 'happy', 'up', { p: 'sock' }], [1, 34, 180, 0.75, 'shout', 'point'], [0, 150, 180, 0.75, 'shock', 'rest'], [3, 92, 235, 0.55, 'sly', 'wide']]),
  ],
};
