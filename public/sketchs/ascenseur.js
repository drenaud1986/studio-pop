export default {
 "id": "ascenseur",
 accessoires: ["Un placard vide ou un coin de mur","Un paquet de gâteaux","Un rouge à lèvres ou un feutre lavable"],
 "titre": "Panne d’ascenseur",
 "couleur": "#ffcaa6",
 "themes": [
  "impro",
  "facile"
 ],
 "description": "Trois inconnus, un ascenseur en panne. Au bout de huit secondes, c’est déjà la survie en milieu hostile.",
 "preparation": "Un coin de mur ou un placard vide avec la porte ouverte (jamais verrouillée), un paquet de gâteaux, un rouge à lèvres ou un feutre lavable.",
 "bonus": "Ne jamais bouger le téléphone de sa place : c’est le changement brutal de leur tenue entre deux plans qui fait rire.",
 "roles": [
  {
   "nom": "{0:Celle qui panique|Celui qui panique} tout de suite",
   "desc": ""
  },
  {
   "nom": "{1:Celle qui prend|Celui qui prend} le pouvoir",
   "desc": ""
  },
  {
   "nom": "{2:Celle qui mange|Celui qui mange}",
   "desc": ""
  }
 ],
 "plans": [
  {
   "titre": "La montée",
   "cadrage": "Plan fixe, tout le monde serré",
   "action": "Les trois regardent le plafond et font la musique d’ascenseur à voix basse. Personne ne se regarde.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Tou-dou-dou… tou-dou…"
    },
    {
     "qui": 1,
     "texte": "Vous allez à quel étage ?"
    },
    {
     "qui": 0,
     "texte": "Le premier. J’évite l’escalier, c’est dangereux."
    }
   ],
   "dessin": {
    "decor": [
     "lift"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 38,
      "y": 160,
      "s": 0.85,
      "humeur": "flat",
      "pose": "rest"
     },
     {
      "qui": 1,
      "x": 90,
      "y": 150,
      "s": 0.88,
      "humeur": "flat",
      "pose": "rest"
     },
     {
      "qui": 2,
      "x": 142,
      "y": 160,
      "s": 0.85,
      "humeur": "happy",
      "pose": "rest"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La panne",
   "cadrage": "Plan fixe, secouer le téléphone",
   "action": "Tout le monde sursaute en même temps, à gauche puis à droite. Silence total.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Ne paniquons p…"
    },
    {
     "qui": 0,
     "texte": "ON EST PERDUS !",
     "fort": true
    },
    {
     "qui": 2,
     "texte": "Ça fait deux secondes."
    }
   ],
   "dessin": {
    "decor": [
     "lift"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 42,
      "y": 156,
      "s": 0.9,
      "humeur": "shout",
      "pose": "up",
      "opts": {
       "r": -10
      }
     },
     {
      "qui": 1,
      "x": 92,
      "y": 150,
      "s": 0.85,
      "humeur": "shock",
      "pose": "wide",
      "opts": {
       "r": -10
      }
     },
     {
      "qui": 2,
      "x": 146,
      "y": 166,
      "s": 0.8,
      "humeur": "shock",
      "pose": "rest",
      "opts": {
       "r": -10
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Les règles",
   "cadrage": "Gros plan",
   "action": "{1:La cheffe s’est déjà fait des traits de guerrière|Le chef s’est déjà fait des traits de guerrier} sur les joues. Son pull est noué sur la tête.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Désormais, je suis {1:la reine|le roi} de l’ascenseur. Ce coin est la cuisine."
    },
    {
     "qui": 2,
     "texte": "Et les toilettes ?"
    },
    {
     "qui": 1,
     "texte": "On n’en parle pas.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "lift"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 90,
      "y": 164,
      "s": 1.65,
      "humeur": "angry",
      "pose": "point",
      "opts": {
       "hat": "crown"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le journal intime",
   "cadrage": "Très gros plan, on chuchote",
   "action": "{0:Celle qui panique|Celui qui panique} se filme comme {0:une aventurière|un aventurier}, visage tout près du téléphone.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Jour 47. Les autres ont changé."
    },
    {
     "qui": 2,
     "texte": "Ça fait une minute trente."
    },
    {
     "qui": 0,
     "texte": "Jour 48. {2:Elle ment|Il ment}.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "lift"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 90,
      "y": 176,
      "s": 2,
      "humeur": "sad",
      "pose": "rest"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le trésor",
   "cadrage": "Plan à trois",
   "action": "Bruit de paquet. Deux têtes se tournent très lentement vers {2:celle qui mange|celui qui mange}, la bouche pleine.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Tu avais des gâteaux… depuis le début ?"
    },
    {
     "qui": 2,
     "texte": "Non."
    },
    {
     "qui": 2,
     "texte": "…Tu en veux la moitié d’un ?",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "lift"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 90,
      "y": 162,
      "s": 1.05,
      "humeur": "shock",
      "pose": "hold",
      "opts": {
       "p": "cookie"
      }
     },
     {
      "qui": 0,
      "x": 32,
      "y": 154,
      "s": 0.85,
      "humeur": "angry",
      "pose": "hip"
     },
     {
      "qui": 1,
      "x": 150,
      "y": 154,
      "s": 0.85,
      "humeur": "angry",
      "pose": "hip"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan large, porte ouverte",
   "action": "{nfrere} ouvre la porte. La lumière entre. Tout le monde se protège les yeux, comme au sortir d’une grotte.",
   "repliques": [
    {
     "qui": "frere",
     "texte": "Pourquoi vous êtes dans le placard ?",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "Un humain ! Quelle année sommes-nous ?"
    },
    {
     "qui": "frere",
     "texte": "C’est l’heure du goûter."
    }
   ],
   "dessin": {
    "decor": [
     "door"
    ],
    "persos": [
     {
      "qui": "frere",
      "x": 140,
      "y": 190,
      "s": 0.8,
      "humeur": "flat",
      "pose": "one"
     },
     {
      "qui": 0,
      "x": 34,
      "y": 158,
      "s": 0.8,
      "humeur": "shock",
      "pose": "up"
     },
     {
      "qui": 1,
      "x": 76,
      "y": 150,
      "s": 0.72,
      "humeur": "shock",
      "pose": "face",
      "opts": {
       "hat": "crown"
      }
     },
     {
      "qui": 2,
      "x": 102,
      "y": 176,
      "s": 0.62,
      "humeur": "happy",
      "pose": "rest"
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "La porte s’ouvre toute seule. La lumière entre. Tout le monde se protège les yeux.",
    "repliques": [
     {
      "qui": 1,
      "texte": "Un instant… elle était ouverte depuis le début ?",
      "fort": true
     },
     {
      "qui": 0,
      "texte": "Quelle année sommes-nous ?"
     },
     {
      "qui": 2,
      "texte": "C’est l’heure du goûter."
     }
    ],
    "dessin": {
     "decor": [
      "door"
     ],
     "persos": [
      {
       "qui": 0,
       "x": 34,
       "y": 158,
       "s": 0.8,
       "humeur": "shock",
       "pose": "up"
      },
      {
       "qui": 1,
       "x": 76,
       "y": 150,
       "s": 0.72,
       "humeur": "shock",
       "pose": "face",
       "opts": {
        "hat": "crown"
       }
      },
      {
       "qui": 2,
       "x": 102,
       "y": 176,
       "s": 0.62,
       "humeur": "happy",
       "pose": "rest"
      }
     ],
     "devant": []
    }
   }
  }
 ]
};
