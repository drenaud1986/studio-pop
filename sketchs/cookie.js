export default {
 "id": "cookie",
 accessoires: ["Des habits foncés","Une boîte à biscuits en métal","Du fil et des ciseaux à bouts ronds","Une feuille pour le plan","Un cookie"],
 "titre": "La mission cookie",
 "couleur": "#ffd98a",
 "themes": [
  "peu-texte",
  "enquete"
 ],
 "description": "Une équipe de trois agents secrets doit voler le dernier cookie sans réveiller le gardien. Surentraînée, l’équipe est aussi très bruyante.",
 "preparation": "Habits foncés, une boîte à biscuits en métal, fils et ciseaux à bouts ronds, une feuille pour le plan, un cookie.",
 "bonus": "Dernière image : le canapé est vide. Le gardien, debout dans la cuisine, mange le cookie en fixant la caméra. « Des plantes vertes, hein ? » (Sans papa, c’est un agent qui trahit l’équipe.)",
 "roles": [
  {
   "nom": "{0:La cheffe|Le chef}",
   "desc": "qui a toujours un plan"
  },
  {
   "nom": "L’acrobate",
   "desc": "qui fait des roulades pour rien"
  },
  {
   "nom": "{2:La spécialiste|Le spécialiste} du silence",
   "desc": "qui fait tout tomber"
  }
 ],
 "plans": [
  {
   "titre": "Le briefing",
   "cadrage": "Plan serré, lampe de poche",
   "action": "Tout le monde accroupi autour d’un plan dessiné au feutre. On chuchote.",
   "repliques": [
    {
     "qui": 0,
     "texte": "La cible : le dernier cookie. Le gardien : le ronfleur du canapé. Des questions ?"
    },
    {
     "qui": 1,
     "texte": "Oui. On peut pas juste demander ?"
    },
    {
     "qui": 0,
     "texte": "Non.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "window"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 40,
      "y": 176,
      "s": 0.8,
      "humeur": "happy",
      "pose": "rest",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     },
     {
      "qui": 2,
      "x": 142,
      "y": 176,
      "s": 0.8,
      "humeur": "happy",
      "pose": "rest",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     },
     {
      "qui": 0,
      "x": 90,
      "y": 168,
      "s": 1,
      "humeur": "sly",
      "pose": "hold",
      "opts": {
       "dark": 1,
       "hat": "spy",
       "p": "paper"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "L’infiltration",
   "cadrage": "Plan large dans le couloir",
   "action": "{0:La cheffe|Le chef} marche dos au mur. L’acrobate fait une roulade… et arrive moins loin qu’en marchant.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Personne ne m’a {1:vue|vu}."
    },
    {
     "qui": 0,
     "texte": "Tout le monde t’a {1:vue|vu}."
    }
   ],
   "dessin": {
    "decor": [
     "door"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 48,
      "y": 150,
      "s": 0.8,
      "humeur": "sly",
      "pose": "wide",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     },
     {
      "qui": 1,
      "x": 118,
      "y": 206,
      "s": 0.75,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "dark": 1,
       "hat": "spy",
       "r": 62
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le silence absolu",
   "cadrage": "Gros plan, puis bruit hors champ",
   "action": "{2:La spécialiste|Le spécialiste} pose un doigt sur la bouche. {2:Elle recule|Il recule} d’un pas : énorme fracas de casseroles hors de l’image.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Je suis une ombre. Je suis le vent. Je suis…"
    },
    {
     "qui": 2,
     "texte": "…{2:désolée|désolé}.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "boom"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 90,
      "y": 165,
      "s": 1.6,
      "humeur": "shock",
      "pose": "shh",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le gardien",
   "cadrage": "Plan large",
   "action": "Le gardien ronfle dans le canapé. Les trois agents se figent en statues à chaque ronflement.",
   "repliques": [
    {
     "qui": 0,
     "texte": "S’il ouvre un œil, on est des plantes vertes."
    },
    {
     "qui": "papa",
     "texte": "Rrrr… pschhh… mon cookie…"
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 0,
      "x": 30,
      "y": 120,
      "s": 0.6,
      "humeur": "shock",
      "pose": "up",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     },
     {
      "qui": 1,
      "x": 90,
      "y": 112,
      "s": 0.6,
      "humeur": "shock",
      "pose": "wide",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     },
     {
      "qui": 2,
      "x": 150,
      "y": 120,
      "s": 0.6,
      "humeur": "shock",
      "pose": "up",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     }
    ],
    "devant": [
     "sofa"
    ]
   },
   "sansInvite": {
    "action": "Le gardien ronfle dans le canapé. Les trois agents se figent en statues à chaque ronflement. Un gros coussin avec un bonnet fait le gardien.",
    "repliques": [
     {
      "qui": 0,
      "texte": "S’il ouvre un œil, on est des plantes vertes."
     }
    ],
    "dessin": {
     "decor": [],
     "persos": [
      {
       "qui": 0,
       "x": 30,
       "y": 120,
       "s": 0.6,
       "humeur": "shock",
       "pose": "up",
       "opts": {
        "dark": 1,
        "hat": "spy"
       }
      },
      {
       "qui": 1,
       "x": 90,
       "y": 112,
       "s": 0.6,
       "humeur": "shock",
       "pose": "wide",
       "opts": {
        "dark": 1,
        "hat": "spy"
       }
      },
      {
       "qui": 2,
       "x": 150,
       "y": 120,
       "s": 0.6,
       "humeur": "shock",
       "pose": "up",
       "opts": {
        "dark": 1,
        "hat": "spy"
       }
      }
     ],
     "devant": [
      "sofa"
     ]
    }
   }
  },
  {
   "titre": "La boîte",
   "cadrage": "Gros plan sur la boîte",
   "action": "La boîte en métal descend de l’étagère. Musique de triomphe. On ouvre très, très lentement.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Chers agents… c’est historique."
    }
   ],
   "dessin": {
    "decor": [
     "shelf"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 90,
      "y": 196,
      "s": 1.25,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La trahison",
   "cadrage": "Vue de dessus, puis trois visages",
   "action": "Dans la boîte : du fil, des aiguilles, des boutons. Comme dans toutes les boîtes à biscuits du monde.",
   "repliques": [
    {
     "qui": 1,
     "texte": "C’est… une boîte à couture."
    },
    {
     "qui": 0,
     "texte": "ON S’EST FAIT AVOIR !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "tinbig"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 90,
      "y": 86,
      "s": 0.85,
      "humeur": "shout",
      "pose": "face",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     },
     {
      "qui": 1,
      "x": 34,
      "y": 112,
      "s": 0.7,
      "humeur": "sad",
      "pose": "rest",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     },
     {
      "qui": 2,
      "x": 148,
      "y": 112,
      "s": 0.7,
      "humeur": "shock",
      "pose": "rest",
      "opts": {
       "dark": 1,
       "hat": "spy"
      }
     }
    ],
    "devant": [
     "tinbig"
    ]
   }
  }
 ]
};
