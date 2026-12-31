export default {
 "id": "casting",
 accessoires: ["Une table","Un micro (cuillère ou brosse)","Un balai","Un LEGO","Trois déguisements rapides"],
 "titre": "Le casting de l’impossible",
 "couleur": "#ffc2d6",
 "themes": [
  "facile",
  "fou-rire",
  "tele"
 ],
 "description": "{0:Une jurée|Un juré} impossible à satisfaire cherche « la star de demain ». Personne ne lui plaît, jusqu’au moment où {2:l’assistante|l’assistant} marche pieds nus sur un LEGO.",
 "preparation": "Une table, un micro (cuillère ou brosse), un balai, un LEGO, trois déguisements rapides.",
 "bonus": "Dernière image : {0:la jurée|le juré} se rassoit, pose le pied par terre… et trouve le deuxième LEGO.",
 "roles": [
  {
   "nom": "{0:La jurée|Le juré}",
   "desc": "lunettes et air blasé"
  },
  {
   "nom": "{1:La candidate|Le candidat}",
   "desc": "qui change de look à chaque passage"
  },
  {
   "nom": "{2:L’assistante|L’assistant}",
   "desc": "avec un balai"
  }
 ],
 "plans": [
  {
   "titre": "Le décor",
   "cadrage": "Plan large",
   "action": "{0:La jurée|Le juré} attend derrière sa table. {2:L’assistante|L’assistant} balaie dans le fond, {2:toute discrète|tout discret}.",
   "repliques": [
    {
     "qui": 0,
     "texte": "{1:Candidate suivante|Candidat suivant} ! Et j’espère {1:qu’elle est meilleure que les 412 premières|qu’il est meilleur que les 412 premiers}."
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 140,
      "y": 150,
      "s": 0.62,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "p": "broom"
      }
     },
     {
      "qui": 0,
      "x": 72,
      "y": 158,
      "s": 1.05,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "p": "paper"
      }
     }
    ],
    "devant": [
     "table"
    ]
   }
  },
  {
   "titre": "{1:La danseuse|Le danseur}",
   "cadrage": "Plan large, de face",
   "action": "{1:La candidate|Le candidat} danse n’importe comment, sans musique, très sérieusement. Au moins dix secondes.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Je vais vous danser… la machine à laver, programme essorage."
    },
    {
     "qui": 0,
     "texte": "On vous rappellera. Enfin non."
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 90,
      "y": 150,
      "s": 1.05,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "r": -9
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "{1:La chanteuse|Le chanteur}",
   "cadrage": "Gros plan",
   "action": "Autre tenue. {1:Elle prend|Il prend} une énorme inspiration… et dit un seul mot tout doucement.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Laaaa. Voilà. C’était mon album.",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "Il est trop long."
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 86,
      "y": 165,
      "s": 1.75,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "p": "mic",
       "hat": "cap"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "{1:La magicienne|Le magicien}",
   "cadrage": "Plan large",
   "action": "{1:Elle pose|Il pose} un tissu sur sa tête et se croit invisible. {0:La jurée|Le juré} {1:la regarde droit|le regarde droit} dans les yeux.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Et maintenant… je disparais !"
    },
    {
     "qui": 0,
     "texte": "Ah, enfin un numéro qui me plaît."
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 60,
      "y": 165,
      "s": 0.95,
      "humeur": "shock",
      "pose": "wide"
     },
     {
      "qui": 0,
      "x": 140,
      "y": 178,
      "s": 0.8,
      "humeur": "flat",
      "pose": "hip"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le LEGO",
   "cadrage": "Gros plan sur le pied, puis le visage",
   "action": "{2:L’assistante|L’assistant} passe avec son balai. Pied nu, LEGO, silence d’une seconde… et hurlement interminable en sautillant.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Aaaaaaaaaaah ! Mon piiiiied !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "boom",
     "lego"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 90,
      "y": 150,
      "s": 1.05,
      "humeur": "shout",
      "pose": "up",
      "opts": {
       "r": 8
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La révélation",
   "cadrage": "Plan large",
   "action": "{0:La jurée|Le juré} se lève, en larmes, et applaudit. {1:La candidate|Le candidat} {1:est furieuse|est furieux}.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Quelle voix ! Quelle émotion ! Quelle chorégraphie !"
    },
    {
     "qui": 2,
     "texte": "Mais… j’ai marché sur un LEGO."
    },
    {
     "qui": 0,
     "texte": "Et modeste, en plus ! Vous avez gagné !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 92,
      "y": 150,
      "s": 0.9,
      "humeur": "shock",
      "pose": "rest",
      "opts": {
       "hat": "crown"
      }
     },
     {
      "qui": 0,
      "x": 38,
      "y": 170,
      "s": 0.85,
      "humeur": "happy",
      "pose": "up"
     },
     {
      "qui": 1,
      "x": 148,
      "y": 172,
      "s": 0.8,
      "humeur": "angry",
      "pose": "hip"
     }
    ],
    "devant": []
   }
  }
 ]
};
