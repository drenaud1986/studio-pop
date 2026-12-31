export default {
 "id": "fantome",
 accessoires: ["Un vieux drap clair","Une lampe de poche","Deux oreillers","Une feuille de notes"],
 "titre": "Le fantôme débutant",
 "couleur": "#c9c2ff",
 "themes": [
  "accessoires",
  "peu-texte"
 ],
 "description": "Un fantôme passe son examen pour hanter une chambre. Il se cogne partout, et ses deux victimes lui donnent des conseils.",
 "preparation": "Un vieux drap clair (visage dégagé pour marcher), une lampe de poche, deux oreillers, une feuille de notes. Sol bien dégagé.",
 "bonus": "Dernière image : une petite voix hors champ demande « Et le goûter, il est où ? »",
 "roles": [
  {
   "nom": "Le fantôme",
   "desc": "plein de bonne volonté"
  },
  {
   "nom": "La victime pas du tout impressionnée",
   "desc": ""
  },
  {
   "nom": "La victime qui met des notes",
   "desc": ""
  }
 ],
 "plans": [
  {
   "titre": "L’apparition",
   "cadrage": "Plan large, pénombre",
   "action": "Les deux victimes lisent. La porte grince : la voix du fantôme fait elle-même le bruit de la porte.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Criiiic… Houuuu… je suis le fantôôôme…"
    },
    {
     "qui": 1,
     "texte": "Tu peux fermer ? Il y a un courant d’air.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "night"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 130,
      "y": 150,
      "s": 1,
      "humeur": "shock",
      "pose": "up",
      "opts": {
       "sheet": 1
      }
     },
     {
      "qui": 1,
      "x": 40,
      "y": 190,
      "s": 0.82,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "p": "paper"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Bonk",
   "cadrage": "Plan large",
   "action": "Le fantôme avance bras tendus et se cogne tout doucement dans le mur. Il s’excuse auprès du mur.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Aïe. Pardon, madame."
    },
    {
     "qui": 2,
     "texte": "C’est l’armoire.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "night"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 70,
      "y": 150,
      "s": 1.15,
      "humeur": "shock",
      "pose": "up",
      "opts": {
       "sheet": 1,
       "r": -10
      }
     },
     {
      "qui": 2,
      "x": 146,
      "y": 196,
      "s": 0.75,
      "humeur": "happy",
      "pose": "point"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La note",
   "cadrage": "Gros plan",
   "action": "La deuxième victime sort une feuille comme un jury de patinage.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Le « hou », trois sur dix. Le drap, il y a des petits canards dessus."
    },
    {
     "qui": 0,
     "texte": "C’était le seul propre !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "night"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 90,
      "y": 166,
      "s": 1.65,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "p": "paper"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La leçon",
   "cadrage": "Plan à trois",
   "action": "Les deux victimes montrent comment faire peur. Leur cri est terrifiant. Le fantôme se cache sous la couette.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Regarde. Un, deux, trois… BOUH !"
    },
    {
     "qui": 0,
     "texte": "MAMAAAAN !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "night"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 46,
      "y": 150,
      "s": 1,
      "humeur": "shout",
      "pose": "up"
     },
     {
      "qui": 2,
      "x": 96,
      "y": 160,
      "s": 0.88,
      "humeur": "shout",
      "pose": "wide"
     },
     {
      "qui": 0,
      "x": 150,
      "y": 204,
      "s": 0.7,
      "humeur": "shock",
      "pose": "up",
      "opts": {
       "sheet": 1
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le diplôme",
   "cadrage": "Plan moyen",
   "action": "Les victimes lui remettent un diplôme : « Fantôme, niveau débutant ». Il est très ému et se mouche dans son drap.",
   "repliques": [
    {
     "qui": 0,
     "texte": "C’est le plus beau jour de ma mort.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "night"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 94,
      "y": 150,
      "s": 1.15,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "sheet": 1
      }
     },
     {
      "qui": 2,
      "x": 38,
      "y": 184,
      "s": 0.8,
      "humeur": "happy",
      "pose": "offer",
      "opts": {
       "p": "paper"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan large, puis téléphone qui court",
   "action": "Un deuxième drap, tout petit, apparaît derrière les victimes. Les victimes comptent les fantômes, puis sortent en marchant très vite, en hurlant, lumière allumée.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Un fantôme… deux fantômes…"
    },
    {
     "qui": 2,
     "texte": "On était combien, au départ ?"
    },
    {
     "qui": "frere",
     "texte": "Bouh.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "night"
    ],
    "persos": [
     {
      "qui": "frere",
      "x": 146,
      "y": 186,
      "s": 0.75,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "sheet": 1
      }
     },
     {
      "qui": 1,
      "x": 38,
      "y": 154,
      "s": 0.9,
      "humeur": "shout",
      "pose": "up"
     },
     {
      "qui": 2,
      "x": 88,
      "y": 162,
      "s": 0.85,
      "humeur": "shout",
      "pose": "face"
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "On entend un tout petit « Bouh » derrière la porte. Les victimes comptent les fantômes, puis sortent en marchant très vite, en hurlant, lumière allumée.",
    "repliques": [
     {
      "qui": 1,
      "texte": "Un fantôme… deux fantômes…"
     },
     {
      "qui": 2,
      "texte": "On était combien, au départ ?"
     },
     {
      "qui": 0,
      "texte": "C’était pas moi.",
      "fort": true
     }
    ],
    "dessin": {
     "decor": [
      "night"
     ],
     "persos": [
      {
       "qui": 1,
       "x": 38,
       "y": 154,
       "s": 0.9,
       "humeur": "shout",
       "pose": "up"
      },
      {
       "qui": 2,
       "x": 88,
       "y": 162,
       "s": 0.85,
       "humeur": "shout",
       "pose": "face"
      }
     ],
     "devant": []
    }
   }
  }
 ]
};
