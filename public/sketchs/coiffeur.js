export default {
 "id": "coiffeur",
 accessoires: ["Une serviette","Une brosse","Une mèche de laine ou une perruque","Des barrettes"],
 "titre": "Le salon de l’horreur",
 "couleur": "#ffb3c4",
 "themes": [
  "accessoires",
  "facile"
 ],
 "description": "« Juste les pointes », demande {1:la cliente|le client}. {0:La coiffeuse|Le coiffeur} a compris autre chose. Son {2:apprentie|apprenti} aussi.",
 "preparation": "Une serviette, une brosse, une mèche de laine ou une perruque, beaucoup de barrettes. Les ciseaux sont mimés avec deux doigts : aucun vrai ciseau près des cheveux.",
 "bonus": "Pour le « clac », {0:la coiffeuse|le coiffeur} claque la langue. On ne coupe évidemment rien du tout.",
 "roles": [
  {
   "nom": "{0:La coiffeuse|Le coiffeur}",
   "desc": "{0:artiste incomprise|artiste incompris}"
  },
  {
   "nom": "{1:La cliente|Le client}",
   "desc": "{1:trop polie|trop poli}"
  },
  {
   "nom": "{2:L’apprentie|L’apprenti}",
   "desc": "qui cache les preuves"
  }
 ],
 "plans": [
  {
   "titre": "La demande",
   "cadrage": "Plan moyen, face au miroir",
   "action": "{0:La coiffeuse|Le coiffeur} tourne autour {1:de la cliente|du client} en observant ses cheveux comme un tableau.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Juste les pointes, s’il vous plaît."
    },
    {
     "qui": 0,
     "texte": "Je vois. On garde donc une oreille sur deux.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "mirror"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 46,
      "y": 142,
      "s": 0.95,
      "humeur": "sly",
      "pose": "hip"
     },
     {
      "qui": 1,
      "x": 122,
      "y": 186,
      "s": 1.05,
      "humeur": "happy",
      "pose": "rest",
      "opts": {
       "apron": 1
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le shampooing",
   "cadrage": "Gros plan",
   "action": "{2:L’apprentie|L’apprenti} frotte avec bien trop d’énergie. La tête {1:de la cliente|du client} part dans tous les sens.",
   "repliques": [
    {
     "qui": 2,
     "texte": "La température vous convient ?"
    },
    {
     "qui": 1,
     "texte": "Il n’y a pas d’eau."
    },
    {
     "qui": 2,
     "texte": "C’est la formule économique.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "mirror"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 96,
      "y": 190,
      "s": 1.2,
      "humeur": "shock",
      "pose": "rest",
      "opts": {
       "apron": 1,
       "r": 10
      }
     },
     {
      "qui": 2,
      "x": 46,
      "y": 128,
      "s": 0.88,
      "humeur": "happy",
      "pose": "offer"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Oups",
   "cadrage": "Très gros plan",
   "action": "Bruit de « clac ». Silence. {0:La coiffeuse|Le coiffeur} remonte lentement une énorme mèche de laine devant l’objectif.",
   "repliques": [
    {
     "qui": 0,
     "texte": "…"
    },
    {
     "qui": 2,
     "texte": "C’est grave ?"
    },
    {
     "qui": 0,
     "texte": "Ça dépend. {1:Elle y tenait|Il y tenait} ?",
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
      "x": 78,
      "y": 150,
      "s": 1.35,
      "humeur": "shock",
      "pose": "one",
      "opts": {
       "p": "lock"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le camouflage",
   "cadrage": "Plan large",
   "action": "Pendant qu’une personne fait la conversation, l’autre recolle la mèche avec des barrettes, un nœud, puis une chaussette.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Tout va bien, derrière ?"
    },
    {
     "qui": 0,
     "texte": "Magnifique ! Surtout, ne touchez pas. Et ne bougez pas. Et évitez le vent.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "mirror"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 92,
      "y": 186,
      "s": 1,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "apron": 1
      }
     },
     {
      "qui": 0,
      "x": 36,
      "y": 144,
      "s": 0.85,
      "humeur": "happy",
      "pose": "wide"
     },
     {
      "qui": 2,
      "x": 150,
      "y": 144,
      "s": 0.8,
      "humeur": "shock",
      "pose": "up"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le miroir",
   "cadrage": "Plan serré, puis réaction",
   "action": "{2:L’apprentie|L’apprenti} tend le miroir du mauvais côté : {1:la cliente|le client} voit le mur.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Je ne vois rien."
    },
    {
     "qui": 2,
     "texte": "Ah oui, c’est très naturel comme coupe.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "mirror"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 110,
      "y": 176,
      "s": 1.2,
      "humeur": "shock",
      "pose": "face",
      "opts": {
       "apron": 1
      }
     },
     {
      "qui": 2,
      "x": 40,
      "y": 150,
      "s": 0.88,
      "humeur": "happy",
      "pose": "offer"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan à trois",
   "action": "{1:La cliente|Le client} se regarde enfin. Coiffure délirante, dix barrettes et une chaussette. Long silence. Les deux autres se cachent.",
   "repliques": [
    {
     "qui": 1,
     "texte": "J’ADORE. C’est combien ?",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "Pour vous… c’est nous qui payons."
    },
    {
     "qui": "frere",
     "texte": "Je veux la même !"
    }
   ],
   "dessin": {
    "decor": [
     "mirror"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 92,
      "y": 156,
      "s": 1.1,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "hat": "crown"
      }
     },
     {
      "qui": 0,
      "x": 30,
      "y": 190,
      "s": 0.68,
      "humeur": "shock",
      "pose": "face"
     },
     {
      "qui": "frere",
      "x": 152,
      "y": 200,
      "s": 0.7,
      "humeur": "happy",
      "pose": "point"
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "{1:La cliente|Le client} se regarde enfin. Coiffure délirante, dix barrettes et une chaussette. Long silence. Les deux autres se cachent.",
    "repliques": [
     {
      "qui": 1,
      "texte": "J’ADORE. C’est combien ?",
      "fort": true
     },
     {
      "qui": 0,
      "texte": "Pour vous… c’est nous qui payons."
     }
    ],
    "dessin": {
     "decor": [
      "mirror"
     ],
     "persos": [
      {
       "qui": 1,
       "x": 92,
       "y": 156,
       "s": 1.1,
       "humeur": "happy",
       "pose": "up",
       "opts": {
        "hat": "crown"
       }
      },
      {
       "qui": 0,
       "x": 30,
       "y": 190,
       "s": 0.68,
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
