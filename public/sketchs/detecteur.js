import { plan, role } from './aide.js';
export default {
  id: 'detecteur',
  accessoires: ["Une passoire","Des écouteurs ou de la ficelle","Une feuille","Des miettes de gâteau"], titre: 'Le détecteur de mensonges', couleur: '#bfe6e0', themes: ['enquete', 'fou-rire', 'accessoires'],
  description: 'Qui a mangé la dernière part de gâteau ? Une passoire sur la tête, et la vérité va sortir.',
  preparation: 'Une passoire, des écouteurs ou de la ficelle, une feuille, des miettes de gâteau.',
  bonus: '{n0} peut faire le bruit du détecteur à chaque plan, de plus en plus fort.',
  roles: [role('{0:L’enquêtrice|L’enquêteur}', 'regard perçant'), role('{1:La suspecte|Le suspect}', 'des miettes sur le menton')],
  plans: [
    plan('L’interrogatoire', 'Plan large, lumière d’en haut', '{0:L’enquêtrice|L’enquêteur} pose très lentement la passoire sur la tête {1:de la suspecte|du suspect}.',
      [[0, 'Ce détecteur est infaillible.'], [1, 'C’est la passoire à pâtes.'], [0, 'Elle a été formée.', true]], ['lamp'], [[0, 48, 150, 0.95, 'sly', 'point', { hat: 'police' }], [1, 135, 178, 0.9, 'shock', 'rest', { hat: 'head' }]], ['desk']),
    plan('Le test', 'Gros plan sur {1:la suspecte|le suspect}', 'Une question facile pour régler l’appareil. {0:L’enquêtrice|L’enquêteur} fait « Bip » avec la bouche.',
      [[0, 'Comment tu t’appelles ?'], [1, '{n1}.'], [0, 'BIP BIP ! Mensonge !'], [1, 'Mais c’est mon prénom !', true]], ['lamp'], [[1, 90, 170, 1.7, 'shock', 'rest', { hat: 'head' }]]),
    plan('La question', 'Plan à deux, nez à nez', 'Silence. Se rapprocher tout doucement jusqu’à se toucher le front.',
      [[0, 'As-tu mangé le gâteau ?'], [1, 'Quel gâteau ?'], [0, 'Celui que tu as sur le menton.', true]], ['lamp'], [[0, 50, 165, 1.25, 'angry', 'hip'], [1, 132, 165, 1.25, 'sly', 'rest', { hat: 'head' }]]),
    plan('La panique', 'Plan moyen', '{1:La suspecte|Le suspect} accuse tout ce qui passe : le chat, la chaise, la plante.',
      [[1, 'C’est la chaise ! Elle avait un air bizarre !'], [1, 'Et la plante a les feuilles collantes !', true]], ['window'], [[1, 100, 155, 1.15, 'shout', 'point', { hat: 'head' }], [0, 35, 185, 0.75, 'flat', 'hold', { p: 'paper' }]]),
    plan('Le retournement', 'Plan large', '{1:La suspecte|Le suspect} met la passoire sur la tête {0:de l’enquêtrice|de l’enquêteur}.',
      [[1, 'Et toi ? Tu as mangé du gâteau ?'], [0, 'Jamais de la vie.'], [1, 'BIIIIP !', true]], ['lamp'], [[1, 48, 150, 1, 'sly', 'point'], [0, 130, 165, 0.95, 'shock', 'face', { hat: 'head' }]]),
    plan('L’aveu', 'Gros plan', '{0:L’enquêtrice|L’enquêteur} craque et sort de sa poche un paquet de gâteaux.',
      [[0, 'D’accord. C’était un gâteau à quatre mains.'], [1, 'Il en reste ?'], [0, 'BIP.', true]], ['star'], [[0, 55, 160, 1.15, 'sad', 'offer', { p: 'cookie' }], [1, 138, 170, 1, 'happy', 'up']]),
  ],
};
