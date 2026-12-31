export default {
 "id": "inspectrice",
 accessoires: ["Une table","Un cahier","Un carnet","Une veste trop grande"],
 "titre": "{1:L’inspectrice|L’inspecteur} est là",
 "couleur": "#a9e5c0",
 "themes": [
  "facile",
  "college"
 ],
 "description": "{0:Madame Tais-toi|Monsieur Tais-toi} hurle sur son élève. Mais {1:l’inspectrice|l’inspecteur} arrive : à chaque fois {1:qu’elle regarde|qu’il regarde}, {0:la maîtresse|le maître} devient un ange.",
 "preparation": "Une table, un cahier, un carnet, une veste trop grande pour {1:l’inspectrice|l’inspecteur}.",
 "bonus": "Ne pas bouger pendant trois secondes après le « Tais-toi ! ». Le silence fait la moitié du gag.",
 "roles": [
  {
   "nom": "{0:Madame Tais-toi|Monsieur Tais-toi}",
   "desc": ""
  },
  {
   "nom": "{1:L’inspectrice|L’inspecteur}",
   "desc": "carnet et voix pincée"
  },
  {
   "nom": "L’élève",
   "desc": "qui a tout compris"
  }
 ],
 "plans": [
  {
   "titre": "{0:La vraie Madame|Le vrai Monsieur}",
   "cadrage": "Plan moyen",
   "action": "{0:La maîtresse|Le maître} tourne autour de l’élève, les mains sur les hanches.",
   "repliques": [
    {
     "qui": 2,
     "texte": "{0:Madame, |Monsieur, }je peux…"
    },
    {
     "qui": 0,
     "texte": "Tais-toi !"
    },
    {
     "qui": 2,
     "texte": "Mais j’ai rien dit !"
    },
    {
     "qui": 0,
     "texte": "Tais-toi plus fort !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "board"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 60,
      "y": 140,
      "s": 0.95,
      "humeur": "shout",
      "pose": "hip"
     },
     {
      "qui": 2,
      "x": 128,
      "y": 190,
      "s": 0.8,
      "humeur": "sad",
      "pose": "hold"
     }
    ],
    "devant": [
     "table"
    ]
   }
  },
  {
   "titre": "Toc toc toc",
   "cadrage": "Plan large, porte visible",
   "action": "{1:L’inspectrice|L’inspecteur} passe la tête. {0:La maîtresse|Le maître} se fige, puis fond en un immense sourire.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Bonjour. Inspection surprise."
    },
    {
     "qui": 0,
     "texte": "Oh, quelle joie ! Nous étions en plein câlin collectif."
    }
   ],
   "dessin": {
    "decor": [
     "door"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 138,
      "y": 142,
      "s": 0.78,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "p": "paper",
       "tie": 1
      }
     },
     {
      "qui": 0,
      "x": 58,
      "y": 155,
      "s": 1,
      "humeur": "happy",
      "pose": "wide"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "L’ange",
   "cadrage": "Gros plan sur {0:la maîtresse|le maître}",
   "action": "Voix toute douce, main sur l’épaule de l’élève, qui a l’air {2:terrorisée|terrorisé}.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Alors, mon petit sucre d’orge, combien font deux plus deux ?"
    },
    {
     "qui": 2,
     "texte": "Cinq ?"
    },
    {
     "qui": 0,
     "texte": "Bravo ! Quelle imagination !",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "board"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 66,
      "y": 150,
      "s": 1.35,
      "humeur": "happy",
      "pose": "offer"
     },
     {
      "qui": 2,
      "x": 142,
      "y": 205,
      "s": 0.95,
      "humeur": "shock",
      "pose": "rest"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le bouton marche-arrêt",
   "cadrage": "Plan large, sans couper",
   "action": "{1:L’inspectrice|L’inspecteur} se tourne pour écrire : {0:la maîtresse|le maître} grimace. {1:Elle se retourne|Il se retourne} : sourire. À refaire trois fois, de plus en plus vite.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Tu vas voir… {2:MA CHÉRIE|MON CHÉRI}, tu vas voir comme c’est joli, les fractions !"
    }
   ],
   "dessin": {
    "decor": [
     "board"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 140,
      "y": 150,
      "s": 0.8,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "p": "paper",
       "tie": 1
      }
     },
     {
      "qui": 0,
      "x": 54,
      "y": 150,
      "s": 0.95,
      "humeur": "angry",
      "pose": "point"
     },
     {
      "qui": 2,
      "x": 96,
      "y": 215,
      "s": 0.7,
      "humeur": "sad",
      "pose": "rest"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La vengeance",
   "cadrage": "Gros plan sur l’élève",
   "action": "L’élève comprend {2:qu’elle|qu’il} peut tout demander. Petit sourire vers la caméra.",
   "repliques": [
    {
     "qui": 2,
     "texte": "{0:Madame, |Monsieur, }on peut avoir trois récréations ?"
    },
    {
     "qui": 0,
     "texte": "Mais… bien sûr… mon trésor."
    },
    {
     "qui": 2,
     "texte": "Et zéro devoir jusqu’en juin ?",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "board"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 96,
      "y": 170,
      "s": 1.7,
      "humeur": "sly",
      "pose": "hold"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan à trois, puis silence",
   "action": "{1:L’inspectrice|L’inspecteur} referme son carnet. Tout s’est bien passé. Ou presque.",
   "repliques": [
    {
     "qui": 1,
     "texte": "{0:Vous êtes parfaite|Vous êtes parfait}. Juste une petite remarque…"
    },
    {
     "qui": 0,
     "texte": "TAIS-TOI !",
     "fort": true
    },
    {
     "qui": 1,
     "texte": "…"
    },
    {
     "qui": 2,
     "texte": "Je peux avoir {1:l’inspectrice|l’inspecteur} {1:comme maîtresse|comme maître} ?"
    }
   ],
   "dessin": {
    "decor": [
     "boom"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 142,
      "y": 150,
      "s": 0.82,
      "humeur": "shock",
      "pose": "face",
      "opts": {
       "tie": 1
      }
     },
     {
      "qui": 0,
      "x": 64,
      "y": 150,
      "s": 1.05,
      "humeur": "shout",
      "pose": "point"
     },
     {
      "qui": 2,
      "x": 104,
      "y": 220,
      "s": 0.7,
      "humeur": "happy",
      "pose": "up"
     }
    ],
    "devant": []
   }
  }
 ]
};
