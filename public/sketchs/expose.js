import { plan, role } from './aide.js';
export default {
  id: 'expose',
  accessoires: ["Une affiche avec un dessin raté","Une règle","Une table","Une casserole"], titre: 'L’exposé que personne n’a préparé', couleur: '#c9ecc3', themes: ['college', 'impro', 'facile'],
  description: 'C’est leur tour de passer. Le sujet : les volcans. Le nombre de personnes qui ont travaillé : zéro.',
  preparation: 'Une grande feuille avec un dessin raté, une règle, une table, une casserole.',
  bonus: 'Le professeur peut noter à voix haute : « 2 sur 20, pour le courage ».',
  roles: [role('{0:La cheffe|Le chef} de groupe', 'improvise avec aplomb'), role('{1:La savante|Le savant}', 'invente des chiffres'), role('{2:La muette|Le muet}', 'tient l’affiche'), role('{3:La prof|Le prof}', 'patience à bout')],
  plans: [
    plan('Le passage', 'Plan large', 'Le groupe se lève lentement, comme s’il allait à l’échafaud.',
      [[3, 'Les volcans. On vous écoute.'], [0, 'Les quoi ?', true]], ['board'], [[0, 38, 150, 0.8, 'shock', 'rest'], [1, 82, 150, 0.8, 'shock', 'rest'], [2, 124, 150, 0.8, 'sad', 'hold', { p: 'paper' }], [3, 158, 210, 0.7, 'flat', 'hip', { gl: 1 }]]),
    plan('L’introduction', 'Plan moyen', 'Parler avec de grands gestes d’expert. Improviser la suite pendant dix secondes.',
      [[0, 'Depuis la nuit des temps, le volcan est… un volcan.', true]], ['board'], [[0, 70, 150, 1.15, 'happy', 'wide'], [2, 146, 165, 0.85, 'flat', 'hold', { p: 'paper' }]]),
    plan('Les chiffres', 'Gros plan', 'Donner des chiffres de plus en plus absurdes, sans ciller.',
      [[1, 'Il existe exactement douze mille et quatre volcans.'], [3, 'Vraiment ?'], [1, 'Cinq. Un vient d’arriver.', true]], ['board'], [[1, 90, 165, 1.7, 'sly', 'one', { gl: 1 }]]),
    plan('L’expérience', 'Plan à trois autour de la casserole', 'Faire l’éruption avec la bouche : « PCHHHHH ! » en levant les bras.',
      [[0, 'Et maintenant, l’éruption !'], [2, 'PCHHHHH !', true], [1, 'C’est sa première phrase de l’année.']], ['boom'], [[2, 90, 140, 1.05, 'shout', 'up'], [0, 34, 180, 0.75, 'happy', 'point'], [1, 148, 180, 0.75, 'shock', 'face']], ['table']),
    plan('Les questions', 'Plan moyen', 'Chaque membre du groupe désigne un autre pour répondre, en boucle.',
      [[3, 'Qu’est-ce que la lave ?'], [0, 'C’est {n1} qui sait.'], [1, 'C’est {n2}.'], [2, 'PCHHHHH.', true]], ['board'], [[0, 36, 160, 0.85, 'sly', 'point'], [1, 90, 160, 0.85, 'sly', 'point'], [2, 144, 160, 0.85, 'shock', 'face']]),
    plan('La note', 'Gros plan sur {3:la prof|le prof}', 'Long soupir, puis sourire inattendu.',
      [[3, 'C’était le pire exposé de ma carrière.'], [3, 'Et aussi mon préféré. Quinze sur vingt.'], [0, 'On recommence demain ?!', true]], ['star'], [[3, 70, 155, 1.3, 'happy', 'hold', { gl: 1, p: 'paper' }], [0, 148, 200, 0.75, 'happy', 'up']]),
  ],
};
