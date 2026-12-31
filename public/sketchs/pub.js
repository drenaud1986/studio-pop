export default {
 "id": "pub",
 accessoires: ["Un coussin","Un verre en plastique","Un pull difficile à enfiler","Une tartine","Une feuille avec le prix"],
 "titre": "Le Coussinator 3000",
 "couleur": "#ffc4ea",
 "themes": [
  "pub",
  "fou-rire"
 ],
 "description": "Vous ratez tout dans la vie ? C’est normal, vous n’avez pas encore acheté cet objet totalement inutile à 99,99 euros.",
 "preparation": "Un coussin banal, un verre en plastique, un pull difficile à enfiler, une tartine, un prix écrit sur une feuille.",
 "bonus": "Le bruit du prout sera ajouté au montage. On s’assoit sur le coussin très lentement, l’air innocent.",
 "roles": [
  {
   "nom": "{0:La vendeuse|Le vendeur}",
   "desc": "bien trop enthousiaste"
  },
  {
   "nom": "{1:La cliente|Le client} « avant »",
   "desc": "{1:nulle en tout|nul en tout}"
  },
  {
   "nom": "La voix off",
   "desc": "{2:aussi cliente|aussi client} « après »"
  }
 ],
 "plans": [
  {
   "titre": "Avant",
   "cadrage": "Plan moyen, très exagéré",
   "action": "{1:La cliente|Le client} essaie de mettre son pull : {1:elle passe|il passe} la tête par la manche et abandonne. Je mettrai le plan en noir et blanc.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Vous aussi, vous en avez assez… des pulls ?"
    },
    {
     "qui": 1,
     "texte": "Il doit bien y avoir une solution !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 1,
      "x": 90,
      "y": 150,
      "s": 1.2,
      "humeur": "sad",
      "pose": "up",
      "opts": {
       "r": -8
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La révélation",
   "cadrage": "Plan large",
   "action": "{0:La vendeuse|Le vendeur} surgit de derrière le canapé avec le coussin, comme un trésor.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Arrêtez tout ! Voici le Coussinator 3000 !"
    },
    {
     "qui": 1,
     "texte": "C’est un coussin."
    },
    {
     "qui": 0,
     "texte": "C’est un coussin… TROIS MILLE.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "boom"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 88,
      "y": 148,
      "s": 1.2,
      "humeur": "happy",
      "pose": "one",
      "opts": {
       "p": "cushion"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La démonstration",
   "cadrage": "Trois plans très courts",
   "action": "Il sert de chapeau, puis de téléphone, puis de parapluie. Toujours avec le même sourire {0:de vendeuse|de vendeur}.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Il coupe ! Il chante ! Il fait vos devoirs !"
    },
    {
     "qui": 1,
     "texte": "Il ne fait rien."
    },
    {
     "qui": 0,
     "texte": "Et il fait rien, aussi !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 58,
      "y": 146,
      "s": 1,
      "humeur": "happy",
      "pose": "phone",
      "opts": {
       "p": "cushion"
      }
     },
     {
      "qui": 1,
      "x": 140,
      "y": 170,
      "s": 0.9,
      "humeur": "flat",
      "pose": "hip"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le témoignage",
   "cadrage": "Gros plan, face caméra",
   "action": "{2:La cliente « après » parle comme une otage. Elle lit|Le client « après » parle comme un otage. Il lit} clairement un papier hors champ.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Depuis que je l’ai… ma vie est… tourner la page… formidable.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "window"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 90,
      "y": 168,
      "s": 1.75,
      "humeur": "flat",
      "pose": "hold"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le prix",
   "cadrage": "Plan moyen, de plus en plus vite",
   "action": "{0:La vendeuse|Le vendeur} ajoute des cadeaux dans les bras {1:de la cliente|du client} jusqu’à ce {1:qu’on ne la voie plus|qu’on ne le voie plus}.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Et ce n’est pas tout ! En cadeau : un deuxième coussin, une chaussette et cette tartine !"
    },
    {
     "qui": 1,
     "texte": "Elle est entamée."
    },
    {
     "qui": 0,
     "texte": "Elle est TESTÉE.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "price"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 52,
      "y": 164,
      "s": 1,
      "humeur": "shout",
      "pose": "offer",
      "opts": {
       "p": "cushion"
      }
     },
     {
      "qui": 1,
      "x": 134,
      "y": 178,
      "s": 0.9,
      "humeur": "shock",
      "pose": "hold"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan moyen",
   "action": "La voix off lit les petites lignes à toute allure, sans respirer. {nfrere} s’assoit sur le coussin : énorme prout.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Peut provoquer bosses, bâillements, disparition de chaussettes et petits frères."
    },
    {
     "qui": "frere",
     "texte": "Il marche super bien !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "price"
    ],
    "persos": [
     {
      "qui": "frere",
      "x": 60,
      "y": 200,
      "s": 0.85,
      "humeur": "happy",
      "pose": "up"
     },
     {
      "qui": 0,
      "x": 136,
      "y": 160,
      "s": 0.92,
      "humeur": "shock",
      "pose": "face"
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "La voix off lit les petites lignes à toute allure, sans respirer. {1:La cliente|Le client} s’assoit sur le coussin : énorme prout.",
    "repliques": [
     {
      "qui": 2,
      "texte": "Peut provoquer bosses, bâillements, disparition de chaussettes et petits frères."
     },
     {
      "qui": 1,
      "texte": "Il marche super bien !",
      "fort": true
     }
    ],
    "dessin": {
     "decor": [
      "price"
     ],
     "persos": [
      {
       "qui": 0,
       "x": 136,
       "y": 160,
       "s": 0.92,
       "humeur": "shock",
       "pose": "face"
      }
     ],
     "devant": []
    }
   }
  }
 ]
};
