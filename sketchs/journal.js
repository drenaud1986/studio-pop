export default {
 "id": "journal",
 accessoires: ["Une table","Des feuilles","Un micro (cuillère ou brosse)","Une chaussette","Le chat, s’il accepte"],
 "titre": "Le journal de l’appartement",
 "couleur": "#d3c3ff",
 "themes": [
  "impro",
  "tele"
 ],
 "description": "Édition spéciale : une chaussette a disparu. Toute la rédaction est mobilisée. L’enquête va faire trembler la famille.",
 "preparation": "Une table, des feuilles à taper sur le bureau, un micro (cuillère ou brosse), une chaussette. Le chat, s’il accepte.",
 "bonus": "Bonus : chacun invente un titre de l’actualité (« Grève des frites à la cantine ») et le dit en gardant son sérieux.",
 "roles": [
  {
   "nom": "{0:La présentatrice|Le présentateur}",
   "desc": "très grave"
  },
  {
   "nom": "{1:L’envoyée spéciale|L’envoyé spécial}",
   "desc": "micro en main"
  },
  {
   "nom": "{2:La témoin|Le témoin}",
   "desc": "puis la météo"
  }
 ],
 "plans": [
  {
   "titre": "Édition spéciale",
   "cadrage": "Plan fixe, derrière un bureau",
   "action": "{0:La présentatrice|Le présentateur} tasse ses feuilles beaucoup trop longtemps. On ne voit que le haut de son corps.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Bonsoir. Drame ce matin dans le couloir : une chaussette a disparu."
    },
    {
     "qui": 0,
     "texte": "Elle s’appelait Gauche.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "news"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 90,
      "y": 158,
      "s": 1.3,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "p": "paper"
      }
     }
    ],
    "devant": [
     "desk"
    ]
   }
  },
  {
   "titre": "En direct",
   "cadrage": "Plan moyen, caméra qui bouge un peu",
   "action": "{1:L’envoyée spéciale|L’envoyé spécial} est dans la salle de bain et lutte contre un vent imaginaire.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Oui, je suis en direct du panier à linge, où l’ambiance est… humide."
    },
    {
     "qui": 0,
     "texte": "Vous êtes en danger ?"
    },
    {
     "qui": 1,
     "texte": "Ça sent les pieds, mais je tiens bon !",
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
      "x": 90,
      "y": 155,
      "s": 1.2,
      "humeur": "shock",
      "pose": "hold",
      "opts": {
       "p": "mic",
       "r": -8
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "{2:La témoin|Le témoin}",
   "cadrage": "Gros plan",
   "action": "{2:La témoin|Le témoin} parle à voix basse et regarde partout.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Je l’ai vue entrer dans la machine à laver. Elle n’est jamais ressortie."
    },
    {
     "qui": 1,
     "texte": "Et sa sœur, Droite ?"
    },
    {
     "qui": 2,
     "texte": "Elle est… dépareillée.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "door"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 78,
      "y": 170,
      "s": 1.5,
      "humeur": "sad",
      "pose": "face"
     },
     {
      "qui": 1,
      "x": 160,
      "y": 190,
      "s": 0.8,
      "humeur": "flat",
      "pose": "one",
      "opts": {
       "p": "mic"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le suspect",
   "cadrage": "Au ras du sol",
   "action": "Le micro se tend vers le chat. S’il s’en va, garder la prise : c’est parfait.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Monsieur, où étiez-vous ce matin à huit heures ?"
    },
    {
     "qui": 1,
     "texte": "Le suspect refuse de répondre et se lèche la patte.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "cat"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 50,
      "y": 160,
      "s": 1,
      "humeur": "flat",
      "pose": "offer",
      "opts": {
       "p": "mic"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La météo",
   "cadrage": "Plan large, devant un mur",
   "action": "{2:La témoin|Le témoin} {2:est devenue présentatrice|est devenu présentateur} météo, avec de grands gestes.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Demain, averses dans la douche, brouillard sur le miroir, et risque de rangement dans les chambres.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "map"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 124,
      "y": 160,
      "s": 0.95,
      "humeur": "happy",
      "pose": "one"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan fixe, puis plan large",
   "action": "{0:La présentatrice|Le présentateur} conclut et se lève pour partir. On découvre le bas : un pantalon de pyjama… et la fameuse chaussette.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Nous retrouverons le coupable. Bonsoir."
    },
    {
     "qui": 1,
     "texte": "Euh… vos pieds."
    },
    {
     "qui": 0,
     "texte": "Coupez. COUPEZ !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "news"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 96,
      "y": 146,
      "s": 1.1,
      "humeur": "shock",
      "pose": "wide"
     },
     {
      "qui": 1,
      "x": 30,
      "y": 196,
      "s": 0.7,
      "humeur": "sly",
      "pose": "point"
     }
    ],
    "devant": [
     "foot"
    ]
   }
  }
 ]
};
