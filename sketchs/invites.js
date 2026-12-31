// Apparitions d'invités : un plan existant change quand l'invité est là ; sans lui, le plan reste tel quel.
// id : [numéro du plan, invité, humeur, pose, action, répliques (« * » devant : dite très fort)].
const APPARITIONS = {
  reveil: [5, 'maman', 'flat', 'hip', '{0:Prête|Prêt} en trois secondes, sac sur le dos. Maman passe la tête, très contente de trouver quelqu’un debout.',
    ['0 On est dimanche.', 'maman Parfait. Tu as toute la journée pour ranger ta chambre.', '*0 Bonne nuit.']],
  vendeur: [5, 'papa', 'happy', 'wide', 'Sortir le verre caché. Papa arrive et commande sans la moindre difficulté.',
    ['1 J’en ai. Mais personne ne doit le savoir. De la vanille.', 'papa Salut ! Trois boules vanille, comme d’habitude.', '*0 COMME D’HABITUDE ?!']],
  museeguide: [2, 'frere', 'happy', 'rest', 'Ouvrir le frigo comme un coffre au trésor. Le petit frère passe, la bouche pleine.',
    ['0 Voici un yaourt datant du règne de la mamie.', 'frere Ah non, lui, je l’ai mangé. J’ai gardé le pot.', '1 Un pot d’époque !']],
  pizza: [5, 'frere', 'sly', 'hip', 'Tendre le billet imaginaire. Le petit frère arrive en se frottant le ventre.',
    ['1 Ça fait vingt euros.', 'frere Elle était délicieuse, la pizza invisible.', '*0 TU AS MANGÉ MA PIZZA ?!']],
  agents: [5, 'papa', 'happy', 'offer', 'Attraper la télécommande et triompher. Papa traverse la pièce et la récupère sans s’arrêter.',
    ['0 Mission accomplie !', 'papa Ah, ma télécommande. Merci les enfants.', '*1 Tout ça pour RIEN.']],
  meteo: [5, 'maman', 'angry', 'hip', 'La tornade tourne encore quand maman apparaît, les mains sur les hanches. Tout s’arrête.',
    ['maman Qui a fait neiger dans mon salon ?', '0 Une dépression arrive par la droite. Elle n’est pas contente.', 'maman L’aspirateur aussi arrive.']],
  anniversaire: [2, 'papa', 'shock', 'up', 'Bondir beaucoup trop tôt. C’est papa qui entre, avec une tasse.',
    ['*1 SURPRIIIISE !', 'papa AAAH ! Mon café !', '0 Ce n’est pas la bonne personne.']],
  orchestre: [4, 'maman', 'shock', 'wide', 'Tous les musiciens tapent de toutes leurs forces. Maman surgit en se bouchant les oreilles.',
    ['*1 BADABOUM !', '*maman QUI A PRIS MES CASSEROLES ?', '0 Madame, vous êtes en plein solo.']],
  cantine: [5, 'papa', 'happy', 'up', 'Roulement de tambour, puis une note qui attire un juré surprise.',
    ['1 Note finale : des frites.', 'papa Des frites ? Qui a dit des frites ? Je suis juré aussi !', '*0 Vous n’avez aucun cœur.']],
  camping: [4, 'maman', 'sleep', 'hip', 'Avancer en file. Au bout de la file : maman, en pyjama, les cheveux en bataille.',
    ['1 Je vois une forme…', '*4 Je vois ma vie défiler.', 'maman La forme aimerait que tout le monde dorme.']],
  dictee: [4, 'frere', 'happy', 'one', '{0:La prof|Le prof} répète encore. Le petit frère passe et répond sans même s’arrêter.',
    ['0 Hi… ron… delles…', 'frere Les hirondelles. Trop facile.', '*1 C’est de la triche, il a des oreilles neuves !']],
  magicienne: [4, 'frere', 'angry', 'point', 'Essayer avec la peluche. Le petit frère reconnaît son doudou et accourt.',
    ['*0 Disparais !', '*frere C’EST MON DOUDOU !', '1 Tour réussi : il a fait apparaître quelqu’un.']],
  sport: [4, 'papa', 'sleep', 'rest', 'Ramper discrètement vers le canapé. La place est déjà prise par papa.',
    ['0 On respire… on ferme les yeux…', '2 Il y a déjà quelqu’un !', 'papa Ici, c’est le cours niveau expert.']],
  radio: [4, 'maman', 'shout', 'hip', '{3:L’auditrice|L’auditeur} parle toujours. Maman crie depuis la cuisine, en plein direct.',
    ['3 …et là, ma chaussette…', '*maman À TAAABLE !', '0 C’était un message de notre partenaire.']],
  libraire: [5, 'frere', 'happy', 'wide', '{0:La bibliothécaire|Le bibliothécaire} croque à son tour. Le petit frère débarque en chantant à tue-tête.',
    ['0 Confisquées. Crac, crac, crac.', '*frere LA LA LA, JE PEUX AVOIR DES CHIPS ?', '*1 Lui, confisquez-le aussi.']],
  bebe: [5, 'papa', 'sad', 'rest', '{0:La baby-sitter dort la première|Le baby-sitter dort le premier}. Papa arrive avec son oreiller et se couche au milieu des bébés.',
    ['0 Rrrron…', 'papa Et moi, personne ne me borde ?', '1 Un très gros bébé.']],
  comedie: [5, 'maman', 'happy', 'offer', 'Tout cacher sous les coussins et poser, à bout de souffle. Maman entre avec son téléphone.',
    ['*0 Souriez !', 'maman Mamie vient finalement demain.', '*3 On a chanté pour RIEN ?']],
  colis: [5, 'papa', 'shock', 'point', '{0:La livreuse revient, suivie|Le livreur revient, suivi} de papa qui cherche son colis partout.',
    ['0 Pardon, mauvaise adresse.', 'papa Mon colis ! Mes chaussettes de pêche !', '2 Elles sont très confortables.']],
  casserole: [3, 'frere', 'happy', 'face', '{1:La serveuse|Le serveur} dévoile le secret. Le petit frère arrive, de la compote jusqu’aux oreilles.',
    ['*1 {0:Cheffe|Chef}, j’ai plus de compote !', 'frere C’est pas moi.', '2 Je crois que je sais qui c’est, même les yeux fermés.']],
  princesse: [5, 'maman', 'angry', 'point', '{1:La chevalière|Le chevalier} goûte et ne veut plus partir. Maman arrive et compte les cookies.',
    ['1 Ils sont incroyables. Je reste.', 'maman Les cookies, c’était pour ce soir !', '*2 C’est {0:la princesse|le prince}.']],
};

const replique = (t) => {
  const fort = t.startsWith('*');
  const [q, ...reste] = t.slice(fort ? 1 : 0).split(' ');
  return { qui: /^\d$/.test(q) ? +q : q, texte: reste.join(' '), ...(fort ? { fort: true } : {}) };
};

export function avecInvite(k) {
  const a = APPARITIONS[k.id];
  if (!a) return k;
  const [numero, qui, humeur, pose, action, lignes] = a;
  const plans = k.plans.map((p, i) => {
    if (i !== numero - 1) return p;
    // L'invité se glisse dans le coin le plus libre, sans déplacer les autres.
    const [x, y] = [[158, 228], [22, 228], [90, 232]].find(([x, y]) => p.dessin.persos.every((o) => Math.abs(o.x - x) > 35 || Math.abs(o.y - y) > 40)) ?? [158, 228];
    return {
      ...p, action, repliques: lignes.map(replique),
      dessin: { ...p.dessin, persos: [...p.dessin.persos, { qui, x, y, s: 0.62, humeur, pose }] },
      sansInvite: { action: p.action, repliques: p.repliques, dessin: p.dessin },
    };
  });
  return { ...k, plans };
}
