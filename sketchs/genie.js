import { plan, role } from './aide.js';
export default {
  id: 'genie',
  accessoires: ["Une théière ou une bouilloire froide","Un foulard","Une brosse","Une passoire ou une couronne","Un coussin"], titre: 'Le génie un peu sourd', couleur: '#e6ccff', themes: ['accessoires', 'fou-rire'],
  description: 'Deux amis frottent une vieille théière. Un génie apparaît, prêt à exaucer trois vœux. Dommage qu’il entende de travers.',
  preparation: 'Une théière ou une bouilloire froide, un foulard, une brosse, une passoire ou une couronne, un coussin.',
  bonus: 'Le génie peut apparaître en se relevant de derrière le canapé avec un « Tadaaa » beaucoup trop long.',
  roles: [role('Le génie', 'bras croisés, oreille dure'), role('{1:La rêveuse|Le rêveur}', 'a des idées de luxe'), role('{2:La copine prudente|Le copain prudent}', 'se méfie')],
  plans: [
    plan('La théière', 'Gros plan', 'Frotter la théière. Elle ne fait rien. Frotter plus fort.',
      [[1, 'Frotte, frotte, génie de la…'], [2, 'C’est la bouilloire de ta mère.', true]], ['shelf'], [[1, 55, 165, 1.1, 'happy', 'hold'], [2, 135, 170, 1, 'flat', 'hip']]),
    plan('L’apparition', 'Plan large', 'Le génie surgit d’un bond, puis bâille.',
      [[0, 'Qui me réveille en plein goûter ?'], [1, 'Vous exaucez les vœux ?'], [0, 'Trois. Pas un de plus. Et parlez fort.', true]], ['boom'], [[0, 90, 130, 1.05, 'sly', 'wide', { hat: 'crown' }], [1, 30, 210, 0.65, 'shock', 'up'], [2, 150, 210, 0.65, 'shock', 'face']]),
    plan('Vœu numéro 1', 'Plan à trois', 'Le génie claque des doigts et tend fièrement un objet.',
      [[1, 'Je veux un CHÂTEAU !'], [0, 'Un chapeau ! Voilà.'], [1, 'Un CHÂ-TEAU.'], [0, 'Deuxième chapeau. Cadeau.', true]], [], [[0, 80, 145, 1, 'happy', 'offer', { hat: 'crown' }], [1, 140, 160, 0.95, 'angry', 'rest', { hat: 'chef' }], [2, 30, 200, 0.7, 'happy', 'rest']]),
    plan('Vœu numéro 2', 'Plan moyen', 'Cette fois on crie dans l’oreille du génie.',
      [[2, 'On voudrait un million d’EUROS !'], [0, 'Un million d’ŒUFS. C’est parti.'], [2, 'Non non non !', true]], ['boom'], [[2, 45, 160, 1.05, 'shout', 'point'], [0, 130, 155, 1, 'happy', 'up', { hat: 'crown' }]]),
    plan('Les conséquences', 'Plan large, sol', 'Marcher sur la pointe des pieds au milieu d’œufs imaginaires, avec des bruits de « crac ».',
      [[1, 'Y en a jusque dans la salle de bain !'], [2, 'On mange de l’omelette jusqu’à la retraite.', true]], ['window'], [[1, 50, 150, 0.9, 'shock', 'wide', { r: -8 }], [2, 132, 155, 0.9, 'sad', 'wide', { r: 8 }]]),
    plan('Le dernier vœu', 'Gros plan', 'On articule très lentement. Le génie hoche la tête, sûr d’avoir compris.',
      [[1, 'Que tout redevienne comme AVANT.'], [0, 'Comme un ÉLÉPHANT ?'], [2, 'NOOOON !', true], [0, 'Trop tard. Il arrive.']], ['star'], [[0, 90, 150, 1.25, 'sly', 'face', { hat: 'crown' }], [1, 30, 205, 0.75, 'shock', 'face'], [2, 152, 205, 0.75, 'shout', 'up']]),
  ],
};
