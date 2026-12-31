import { plan, role } from './aide.js';
export default {
  id: 'remplacant',
  accessoires: ["Deux chaises","Une table","Une feuille d’appel","Des lunettes","Un sac à dos"], titre: 'L’appel impossible', couleur: '#e3f2b3', themes: ['college', 'fou-rire', 'facile'],
  description: 'Nouveau cours, nouveau prof. {0:La remplaçante|Le remplaçant} doit faire l’appel et se trompe sur absolument tous les prénoms.',
  preparation: 'Deux chaises, une table, une feuille d’appel, des lunettes, un sac à dos.',
  bonus: 'Chacun propose le pire prénom déformé. Le plus drôle devient le surnom du bêtisier.',
  roles: [role('{0:La remplaçante|Le remplaçant}', '{0:très sûre d’elle|très sûr de lui}'), role('{1:La première|Le premier} de la classe', 'corrige tout'), role('{2:La dormeuse|Le dormeur}', 'répond à côté')],
  plans: [
    plan('L’arrivée', 'Plan large', '{0:La remplaçante|Le remplaçant} entre avec une pile de feuilles et les fait tomber.',
      [[0, 'Bonjour les CM2 !'], [1, 'On est en sixième.'], [0, 'Bravo pour votre passage.', true]], ['board', 'door'], [[0, 50, 150, 0.95, 'happy', 'wide'], [1, 130, 200, 0.7, 'flat', 'rest']]),
    plan('L’appel', 'Gros plan sur la feuille puis le visage', 'Plisser les yeux et lire avec un immense effort.',
      [[0, 'Alors… « {n1}-ette » ?'], [1, 'C’est {n1}.'], [0, 'C’est ce que j’ai dit, {n1}-ouille.', true]], ['board'], [[0, 90, 165, 1.7, 'flat', 'hold', { p: 'paper', gl: 1 }]]),
    plan('{2:La dormeuse|Le dormeur}', 'Plan moyen', '{2:La dormeuse|Le dormeur} se réveille en sursaut et répond n’importe quoi.',
      [[0, '{n2} ?'], [2, 'Christophe Colomb, 1492 !'], [0, '{2:Présente|Présent}, donc.', true]], ['window'], [[2, 62, 190, 1, 'sleep', 'rest'], [0, 138, 145, 0.95, 'shock', 'hold', { p: 'paper' }]], ['table']),
    plan('La correction', 'Plan à deux', '{1:La première|Le premier} lève le doigt sans s’arrêter, le bras qui tremble.',
      [[1, 'Vous avez écrit « bonjour » avec deux j.'], [0, 'C’est un bonjour très chaleureux.', true]], ['board'], [[1, 55, 180, 0.95, 'sly', 'one'], [0, 135, 148, 0.95, 'angry', 'hip']]),
    plan('L’interro surprise', 'Plan large', '{0:La remplaçante|Le remplaçant} annonce une interrogation. Les deux élèves disparaissent sous la table.',
      [[0, 'Sortez une feuille !'], [2, 'On n’est pas là.'], [1, 'Moi j’en ai préparé douze.', true]], ['board'], [[0, 90, 130, 0.85, 'happy', 'up'], [1, 45, 230, 0.6, 'happy', 'hold', { p: 'paper' }], [2, 135, 232, 0.6, 'shock', 'face']], ['table']),
    plan('La vraie salle', 'Gros plan', 'Regarder le numéro sur la porte, puis la feuille, puis la caméra.',
      [[0, 'Attendez… On est bien en salle 12 ?'], [1, 'En salle 21.'], [0, 'Alors personne ne m’a vue. Ciao !'.replace('vue', '{0:vue|vu}'), true]], ['door'], [[0, 90, 160, 1.3, 'shock', 'wide']]),
  ],
};
