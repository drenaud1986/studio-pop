export default {
 "id": "resto",
 accessoires: ["Une nappe","Une grande assiette","Une seule coquillette","Un verre d’eau","Un long ticket en papier","Un billet de Monopoly"],
 "titre": "Le restaurant beaucoup trop chic",
 "couleur": "#ffb8a8",
 "themes": [
  "fou-rire"
 ],
 "description": "{1:Une cliente affamée|Un client affamé} entre dans un restaurant si chic qu’on n’y mange presque rien. Même le bonjour est payant.",
 "preparation": "Une nappe, une grande assiette, une seule coquillette, un verre d’eau, un long ticket en papier, un billet de Monopoly.",
 "bonus": "Le service marche mieux sans jamais sourire, même quand les autres rient.",
 "roles": [
  {
   "nom": "{0:La serveuse|Le serveur}",
   "desc": "nez en l’air"
  },
  {
   "nom": "{1:La cliente|Le client}",
   "desc": "{1:affamée|affamé}"
  },
  {
   "nom": "{2:La cheffe|Le chef}",
   "desc": "{2:une artiste incomprise|un artiste incompris}"
  }
 ],
 "plans": [
  {
   "titre": "L’accueil",
   "cadrage": "Plan large",
   "action": "{0:La serveuse|Le serveur}, torchon sur le bras, toise {1:la cliente|le client} de haut en bas.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Bonjour, une table pour une personne."
    },
    {
     "qui": 0,
     "texte": "Vous avez réservé ?"
    },
    {
     "qui": 1,
     "texte": "Non. Mais c’est vide."
    },
    {
     "qui": 0,
     "texte": "C’est vide, mais c’est complet.",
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
      "x": 56,
      "y": 144,
      "s": 1,
      "humeur": "flat",
      "pose": "hip",
      "opts": {
       "tie": 1
      }
     },
     {
      "qui": 1,
      "x": 132,
      "y": 156,
      "s": 0.95,
      "humeur": "happy",
      "pose": "rest"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La carte",
   "cadrage": "Plan moyen, à table",
   "action": "{0:La serveuse|Le serveur} lit la carte comme un poème.",
   "repliques": [
    {
     "qui": 0,
     "texte": "En boisson, une eau du robinet, millésime 2026. Cuvée du lavabo."
    },
    {
     "qui": 1,
     "texte": "Et… à manger ?"
    },
    {
     "qui": 0,
     "texte": "À manger ? Quelle drôle d’idée."
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 0,
      "x": 56,
      "y": 122,
      "s": 1,
      "humeur": "sly",
      "pose": "hold",
      "opts": {
       "tie": 1,
       "p": "menu"
      }
     },
     {
      "qui": 1,
      "x": 130,
      "y": 178,
      "s": 0.95,
      "humeur": "shock",
      "pose": "hold"
     }
    ],
    "devant": [
     "cloth"
    ]
   }
  },
  {
   "titre": "Le plat",
   "cadrage": "Très gros plan sur l’assiette",
   "action": "Une seule coquillette au milieu d’une immense assiette. Approcher le téléphone tout doucement.",
   "repliques": [
    {
     "qui": 0,
     "texte": "La coquillette. Sur son lit… d’assiette.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 0,
      "x": 90,
      "y": 128,
      "s": 1.35,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "tie": 1,
       "p": "plate"
      }
     }
    ],
    "devant": [
     "cloth"
    ]
   }
  },
  {
   "titre": "{2:La cheffe|Le chef}",
   "cadrage": "Plan moyen",
   "action": "{1:La cliente|Le client} demande du sel. Bruit de casserole. {2:La cheffe|Le chef} surgit, {2:bouleversée|bouleversé}.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Je peux avoir du sel ?"
    },
    {
     "qui": 2,
     "texte": "DU SEL ? J’ai mis trois jours à la cuire !"
    },
    {
     "qui": 2,
     "texte": "Elle s’appelait Jacqueline !",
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
      "x": 66,
      "y": 145,
      "s": 1.1,
      "humeur": "shout",
      "pose": "up",
      "opts": {
       "hat": "chef",
       "apron": 1
      }
     },
     {
      "qui": 1,
      "x": 140,
      "y": 196,
      "s": 0.85,
      "humeur": "shock",
      "pose": "face"
     }
    ],
    "devant": [
     "cloth"
    ]
   }
  },
  {
   "titre": "L’addition",
   "cadrage": "Gros plan sur le ticket",
   "action": "Le ticket se déroule jusqu’au sol. {1:La cliente|Le client} lit.",
   "repliques": [
    {
     "qui": 1,
     "texte": "« Coquillette : 90 euros. Assiette : 60 euros. Regard méprisant : 50 euros » ?"
    },
    {
     "qui": 0,
     "texte": "Je vous ai fait un prix. J’ai soupiré gratuitement.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 0,
      "x": 34,
      "y": 150,
      "s": 0.8,
      "humeur": "sly",
      "pose": "hip",
      "opts": {
       "tie": 1
      }
     },
     {
      "qui": 1,
      "x": 96,
      "y": 164,
      "s": 1.25,
      "humeur": "shock",
      "pose": "offer",
      "opts": {
       "p": "bill"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan à trois",
   "action": "{1:La cliente|Le client} fouille ses poches et sort, {1:gênée|gêné}, un billet de Monopoly. Silence. Les deux autres s’inclinent.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Je n’ai que ça…"
    },
    {
     "qui": 0,
     "texte": "{1:Madame est|Monsieur est} propriétaire rue de la Paix ? Mais il fallait le dire !",
     "fort": true
    },
    {
     "qui": 2,
     "texte": "Je vais chercher la sœur de Jacqueline !"
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 92,
      "y": 148,
      "s": 0.95,
      "humeur": "happy",
      "pose": "one",
      "opts": {
       "p": "money"
      }
     },
     {
      "qui": 0,
      "x": 38,
      "y": 178,
      "s": 0.78,
      "humeur": "happy",
      "pose": "wide",
      "opts": {
       "tie": 1,
       "r": 12
      }
     },
     {
      "qui": 2,
      "x": 150,
      "y": 178,
      "s": 0.78,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "hat": "chef",
       "apron": 1
      }
     }
    ],
    "devant": []
   }
  }
 ]
};
