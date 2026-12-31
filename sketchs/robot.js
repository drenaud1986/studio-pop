export default {
 "id": "robot",
 accessoires: ["Du carton ou du papier aluminium","Du sel","Un verre en plastique","Un coussin","Une télécommande"],
 "titre": "Le robot trop obéissant",
 "couleur": "#c3dcff",
 "themes": [
  "peu-texte",
  "fou-rire"
 ],
 "description": "Voici un robot qui fait tout ce qu’on lui dit. Exactement tout ce qu’on lui dit. C’est bien le problème.",
 "preparation": "Un carton ou du papier aluminium pour le costume, du sel, un verre en plastique, un coussin, une télécommande.",
 "bonus": "Le robot ne rit jamais et tourne toujours la tête avant le corps. Compter une seconde d’arrêt entre chaque geste.",
 "roles": [
  {
   "nom": "Le robot",
   "desc": "voix monotone et gestes saccadés"
  },
  {
   "nom": "{1:La propriétaire|Le propriétaire}",
   "desc": "{1:ravie puis désespérée|ravi puis désespéré}"
  },
  {
   "nom": "{2:La copine|Le copain}",
   "desc": "qui empire tout"
  }
 ],
 "plans": [
  {
   "titre": "La livraison",
   "cadrage": "Plan large",
   "action": "Le robot est livré droit comme un piquet. {1:La propriétaire|Le propriétaire} appuie sur son nez.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Bip. Bonjour. Je fais tout ce que vous dites."
    },
    {
     "qui": 1,
     "texte": "Tout ?"
    },
    {
     "qui": 0,
     "texte": "Tout. Malheureusement.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "door"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 116,
      "y": 140,
      "s": 1,
      "humeur": "flat",
      "pose": "rest",
      "opts": {
       "hat": "robot"
      }
     },
     {
      "qui": 1,
      "x": 48,
      "y": 166,
      "s": 0.9,
      "humeur": "happy",
      "pose": "point"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le sel",
   "cadrage": "Plan moyen, à table",
   "action": "Le robot prend le sel, le fait passer lentement devant le nez {1:de la propriétaire|du propriétaire}… et continue jusqu’à l’autre bout.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Passe-moi le sel."
    },
    {
     "qui": 0,
     "texte": "Le sel est passé.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 0,
      "x": 58,
      "y": 130,
      "s": 1,
      "humeur": "flat",
      "pose": "offer",
      "opts": {
       "hat": "robot",
       "p": "salt"
      }
     },
     {
      "qui": 1,
      "x": 136,
      "y": 176,
      "s": 0.9,
      "humeur": "shock",
      "pose": "hold"
     }
    ],
    "devant": [
     "table"
    ]
   }
  },
  {
   "titre": "Mets la table",
   "cadrage": "Plan large",
   "action": "Le robot regarde la table, puis se colle une nappe sur les épaules comme un vêtement.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Mets la table !"
    },
    {
     "qui": 0,
     "texte": "Je mets la table. Elle me serre un peu.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "window"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 92,
      "y": 140,
      "s": 1.1,
      "humeur": "flat",
      "pose": "wide",
      "opts": {
       "hat": "robot",
       "apron": 1
      }
     },
     {
      "qui": 2,
      "x": 150,
      "y": 196,
      "s": 0.7,
      "humeur": "happy",
      "pose": "up"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Les expressions",
   "cadrage": "Trois plans très courts",
   "action": "« Tiens-toi à carreau » : il se colle à la fenêtre. « Donne ta langue au chat » : il tire la langue au chat. « Va voir ailleurs » : il sort et regarde.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Va voir ailleurs si j’y suis !"
    },
    {
     "qui": 0,
     "texte": "J’ai vérifié. Vous n’y êtes pas.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "cat"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 54,
      "y": 150,
      "s": 1.1,
      "humeur": "happy",
      "pose": "hip",
      "opts": {
       "hat": "robot"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "{2:Le mode copine|Le mode copain}",
   "cadrage": "Gros plan",
   "action": "{2:La copine|Le copain} tourne son bras comme une manivelle. Le robot accélère : il danse, salue, éternue, chante, tout en même temps.",
   "repliques": [
    {
     "qui": 2,
     "texte": "J’ai trouvé le mode fête !"
    },
    {
     "qui": 1,
     "texte": "Éteins-le !"
    },
    {
     "qui": 0,
     "texte": "Bip-bip-bip, joyeux anniversaire, attention à la marche !",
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
      "x": 96,
      "y": 145,
      "s": 1.05,
      "humeur": "shout",
      "pose": "up",
      "opts": {
       "hat": "robot",
       "r": 12
      }
     },
     {
      "qui": 2,
      "x": 36,
      "y": 190,
      "s": 0.8,
      "humeur": "happy",
      "pose": "one"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan large sur le canapé",
   "action": "{1:La propriétaire|Le propriétaire} craque et dit la phrase de trop. Le robot s’affale dans le canapé, télécommande en main.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Oh, fais comme chez toi !"
    },
    {
     "qui": 0,
     "texte": "Bip. Ramène-moi un goûter.",
     "fort": true
    },
    {
     "qui": 2,
     "texte": "Tout de suite !"
    },
    {
     "qui": 1,
     "texte": "Mais… c’est qui, le robot ?"
    }
   ],
   "dessin": {
    "decor": [
     "window",
     "sofa2"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 68,
      "y": 178,
      "s": 0.85,
      "humeur": "happy",
      "pose": "one",
      "opts": {
       "hat": "robot",
       "p": "remote"
      }
     },
     {
      "qui": 1,
      "x": 146,
      "y": 168,
      "s": 0.75,
      "humeur": "shock",
      "pose": "face"
     }
    ],
    "devant": []
   }
  }
 ]
};
