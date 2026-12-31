import { plan, role } from './aide.js';
export default {
  id: 'youtubeur',
  accessoires: ["Un verre d’eau","Une tartine","Une brosse à dents","Un oreiller","Une chaussette"], titre: 'La routine parfaite', couleur: '#ffd9a8', themes: ['facile', 'tele', 'impro'],
  description: '{0:Une youtubeuse|Un youtubeur} présente sa routine du matin parfaite. Absolument rien ne se passe comme prévu.',
  preparation: 'Un verre d’eau, une tartine, une brosse à dents, un oreiller, une chaussette.',
  bonus: 'Refaire la dernière phrase avec trois voix : timide, surexcitée, puis comme une annonce de supermarché.',
  roles: [role('{0:La youtubeuse|Le youtubeur}', 'sourire de publicité')],
  plans: [
    plan('L’intro', 'Gros plan, face caméra', 'Grand signe de la main, énergie maximale, beaucoup trop près du téléphone.',
      [[0, 'Coucou la team ! Aujourd’hui, MA ROUTINE PARFAITE !'], [0, 'Abonnez-vous avant que je me rendorme.', true]], ['star'], [[0, 90, 165, 1.7, 'happy', 'wide']]),
    plan('Le réveil', 'Plan large, au lit', 'Faire semblant de se réveiller comme dans un film, en s’étirant… puis ronfler d’un coup.',
      [[0, 'Je me réveille toujours fraîche comme une fleur.'.replace('fraîche comme une fleur', '{0:fraîche|frais} comme une fleur')], [0, 'Rrrr… zzz…', true]], ['window'], [[0, 90, 165, 1.1, 'sleep', 'up']], ['bed']),
    plan('Le petit-déjeuner', 'Plan moyen, à table', 'Improviser la présentation d’une simple tartine comme un plat de grand restaurant. La tartine tombe.',
      [[0, 'Une tartine artisanale, cueillie ce matin…'], [0, 'Elle est tombée côté confiture. C’est voulu.', true]], [], [[0, 90, 150, 1.15, 'shock', 'offer']], ['table']),
    plan('Les dents', 'Très gros plan', 'Se brosser les dents en continuant de parler. On ne comprend absolument rien.',
      [[0, 'Arglou bloup le sichret ch’est la régularité bloup.']], ['mirror'], [[0, 90, 170, 1.8, 'happy', 'face']]),
    plan('Le conseil bien-être', 'Plan moyen', 'Improviser un conseil complètement inutile avec une chaussette, très sérieusement, pendant au moins quinze secondes.',
      [], ['window'], [[0, 90, 150, 1.2, 'sly', 'hold', { p: 'sock' }]]),
    plan('La fin', 'Gros plan', 'Regarder l’heure, se figer, puis courir hors de l’image.',
      [[0, 'Et voilà, une routine calme et…'], [0, 'IL EST HUIT HEURES VINGT ?!', true]], ['boom'], [[0, 90, 160, 1.5, 'shout', 'up']]),
  ],
};
