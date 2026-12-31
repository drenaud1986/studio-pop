import { plan, role } from './aide.js';
export default {
  id: 'ile',
  accessoires: ["Un tapis","Un balai","Un drap","Une brosse","Un paquet de biscuits","Des coussins"], titre: 'Naufragés sur le tapis', couleur: '#b8e8f5', themes: ['impro', 'enquete', 'fou-rire'],
  description: 'Le tapis est une île déserte, le parquet est plein de requins. Il reste un paquet de biscuits pour cinq.',
  preparation: 'Un tapis, un balai, un drap, une brosse, un paquet de biscuits, des coussins.',
  bonus: 'Chacun improvise son « journal de survie » face caméra, en chuchotant.',
  roles: [role('{0:La capitaine|Le capitaine}', 'prend les décisions'), role('{1:L’exploratrice|L’explorateur}', 'voit des choses'), role('{2:La cuisinière|Le cuisinier}', 'compte les biscuits'), role('{3:La peureuse|Le peureux}', 'peur de tout'), role('{4:La mouette|La mouette}', 'ne dit que « Coua »')],
  plans: [
    plan('Le naufrage', 'Plan large, secouer le téléphone', 'Tout le monde tombe doucement sur le tapis en tournant sur soi-même.',
      [[0, 'Tout le monde sur l’île !'], [3, 'C’est le tapis.'], [0, 'L’ÎLE.', true]], ['window'], [[0, 34, 140, 0.7, 'shout', 'point', { hat: 'pilot' }], [1, 92, 150, 0.7, 'shock', 'up', { r: -12 }], [2, 148, 140, 0.7, 'shock', 'wide', { r: 12 }], [3, 55, 225, 0.6, 'sad', 'face'], [4, 130, 225, 0.6, 'happy', 'wide']]),
    plan('L’exploration', 'Plan moyen', '{1:L’exploratrice|L’explorateur} regarde avec des jumelles (les deux mains) et invente ce qu’{1:elle|il} voit.',
      [[1, 'Terre ! Je vois… un animal gigantesque !'], [0, 'C’est le chat.', true]], ['cat'], [[1, 60, 155, 1.15, 'shock', 'face'], [0, 125, 140, 0.8, 'flat', 'hip', { hat: 'pilot' }]]),
    plan('Le partage', 'Plan à cinq, en cercle', 'Compter les biscuits très solennellement. La mouette en vole un.',
      [[2, 'Quatre biscuits pour cinq. Quelqu’un doit renoncer.'], [4, 'COUA !'], [2, 'Trois biscuits pour cinq.', true]], [], [[2, 90, 150, 0.9, 'flat', 'hold', { p: 'cookie' }], [0, 28, 160, 0.7, 'sad', 'rest', { hat: 'pilot' }], [1, 152, 160, 0.7, 'shock', 'rest'], [3, 45, 230, 0.55, 'sad', 'face'], [4, 135, 230, 0.55, 'sly', 'offer', { p: 'cookie' }]]),
    plan('Le procès', 'Gros plan sur la mouette, puis les autres', 'Improviser le procès de la mouette. Elle se défend avec différents « coua ».',
      [[0, 'Accusée, qu’avez-vous à dire ?'], [4, 'Coua ? Coua-coua. COUAAA !'], [3, 'Elle pleure. Libérez-la.', true]], ['lamp'], [[4, 90, 170, 1.4, 'sad', 'face'], [0, 30, 200, 0.7, 'angry', 'point', { hat: 'pilot' }], [3, 150, 200, 0.7, 'sad', 'hold']]),
    plan('Le bateau', 'Plan large', 'Tout le monde fait de grands signes à un bateau imaginaire, chacun avec sa méthode.',
      [[1, 'Un bateau !'], [0, 'Criez tous ensemble !'], [3, 'Et s’ils sont méchants ?', true], [4, 'Coua.']], ['star'], [[0, 34, 145, 0.75, 'shout', 'up', { hat: 'pilot' }], [1, 92, 140, 0.75, 'shout', 'one'], [2, 148, 145, 0.75, 'shout', 'wide'], [3, 55, 225, 0.6, 'shock', 'face'], [4, 130, 225, 0.6, 'happy', 'wide']]),
    plan('Le sauvetage', 'Plan large', 'Une voix appelle « À table ! ». Tout le monde traverse la mer en marchant, sans aucun requin.',
      [[3, 'Les requins ?'], [0, 'Les requins aussi vont goûter.'], [4, 'COUA !', true]], ['door'], [[0, 45, 150, 0.8, 'happy', 'wide', { hat: 'pilot' }], [1, 95, 160, 0.8, 'happy', 'up'], [2, 145, 150, 0.8, 'happy', 'rest'], [3, 65, 228, 0.6, 'shock', 'point'], [4, 135, 228, 0.6, 'happy', 'wide']]),
  ],
};
