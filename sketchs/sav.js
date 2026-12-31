export default {
 "id": "sav",
 accessoires: ["Deux téléphones","Un casque audio","Une casquette","Une cuillère","Un goûter","Un coussin (sans petit frère)"],
 "titre": "Le SAV des petits frères",
 "couleur": "#a9d6ff",
 "themes": [
  "fou-rire"
 ],
 "description": "Un petit frère est en panne : il fait du bruit et on ne trouve pas le bouton. Heureusement, il existe un numéro à appeler.",
 "preparation": "Deux téléphones, un casque audio, une casquette, une cuillère en guise d’outil, un goûter. Le petit frère, ou un coussin avec une casquette.",
 "bonus": "Avec un coussin à la place du petit frère, c’est encore plus drôle : tout le monde lui parle comme si de rien n’était.",
 "roles": [
  {
   "nom": "{0:La grande sœur|Le grand frère}",
   "desc": "à bout"
  },
  {
   "nom": "{1:L’opératrice|L’opérateur}",
   "desc": "beaucoup trop calme"
  },
  {
   "nom": "{2:La réparatrice|Le réparateur}",
   "desc": "casquette et boîte à outils"
  }
 ],
 "plans": [
  {
   "titre": "La panne",
   "cadrage": "Plan moyen",
   "action": "{nfrere} saute partout en faisant une sirène. {0:La grande sœur|Le grand frère} compose le numéro.",
   "repliques": [
    {
     "qui": "frere",
     "texte": "Pin-pon ! Pin-pon ! Pin-pon !"
    },
    {
     "qui": 0,
     "texte": "Allô ? Mon petit frère est en panne."
    }
   ],
   "dessin": {
    "decor": [
     "window"
    ],
    "persos": [
     {
      "qui": "frere",
      "x": 136,
      "y": 190,
      "s": 0.78,
      "humeur": "shout",
      "pose": "up"
     },
     {
      "qui": 0,
      "x": 62,
      "y": 150,
      "s": 1.05,
      "humeur": "angry",
      "pose": "phone",
      "opts": {
       "p": "phone"
      }
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "Un coussin à casquette est posé là, immobile. {0:La grande sœur|Le grand frère} imite la sirène et compose le numéro.",
    "repliques": [
     {
      "qui": 0,
      "texte": "Pin-pon ! Pin-pon ! Allô ? Mon petit frère est en panne."
     }
    ],
    "dessin": {
     "decor": [
      "window"
     ],
     "persos": [
      {
       "qui": 0,
       "x": 62,
       "y": 150,
       "s": 1.05,
       "humeur": "angry",
       "pose": "phone",
       "opts": {
        "p": "phone"
       }
      }
     ],
     "devant": []
    }
   }
  },
  {
   "titre": "Le diagnostic",
   "cadrage": "Gros plan sur {1:l’opératrice|l’opérateur}",
   "action": "{1:Elle tape|Il tape} sur un clavier invisible, voix de répondeur.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Avez-vous essayé de l’éteindre et de le rallumer ?"
    },
    {
     "qui": 0,
     "texte": "Il n’a pas de bouton !"
    },
    {
     "qui": 1,
     "texte": "Ah. C’est l’ancien modèle.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 1,
      "x": 90,
      "y": 165,
      "s": 1.6,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "hat": "head"
      }
     }
    ],
    "devant": [
     "desk"
    ]
   }
  },
  {
   "titre": "La garantie",
   "cadrage": "Écran partagé : filmer les deux séparément",
   "action": "Chaque personne regarde vers l’autre moitié de l’écran. Je les assemblerai au montage.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Il a quel âge ?"
    },
    {
     "qui": 0,
     "texte": "Sept ans."
    },
    {
     "qui": 1,
     "texte": "La garantie, c’était deux ans. Il fallait garder le ticket.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "split"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 90,
      "y": 82,
      "s": 0.85,
      "humeur": "shock",
      "pose": "phone",
      "opts": {
       "p": "phone"
      }
     },
     {
      "qui": 1,
      "x": 90,
      "y": 242,
      "s": 0.85,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "hat": "head"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "{2:La réparatrice|Le réparateur}",
   "cadrage": "Plan large, porte",
   "action": "{2:Elle entre très sûre d’elle|Il entre très sûr de lui} et ausculte {nfrere} avec une cuillère.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Hum. Je vois. Il est bloqué sur le mode « pourquoi »."
    },
    {
     "qui": "frere",
     "texte": "Pourquoi ?"
    },
    {
     "qui": 2,
     "texte": "Vous voyez.",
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
      "x": 62,
      "y": 146,
      "s": 1,
      "humeur": "flat",
      "pose": "offer",
      "opts": {
       "hat": "cap",
       "p": "spoon"
      }
     },
     {
      "qui": "frere",
      "x": 132,
      "y": 196,
      "s": 0.76,
      "humeur": "happy",
      "pose": "rest"
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "{2:Elle entre très sûre d’elle|Il entre très sûr de lui} et ausculte le coussin avec une cuillère.",
    "repliques": [
     {
      "qui": 2,
      "texte": "Hum. Je vois. Il est bloqué sur le mode « silence »."
     },
     {
      "qui": 0,
      "texte": "Pourquoi ?"
     },
     {
      "qui": 2,
      "texte": "Parce que c’est un coussin.",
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
       "x": 62,
       "y": 146,
       "s": 1,
       "humeur": "flat",
       "pose": "offer",
       "opts": {
        "hat": "cap",
        "p": "spoon"
       }
      }
     ],
     "devant": []
    }
   }
  },
  {
   "titre": "Le miracle",
   "cadrage": "Gros plan",
   "action": "{2:Elle sort|Il sort} un gâteau de sa boîte à outils. {nfrere} s’arrête net et mange en silence.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Réservoir vide. Il manquait juste un goûter."
    },
    {
     "qui": 2,
     "texte": "Ça fera 200 euros."
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": "frere",
      "x": 122,
      "y": 206,
      "s": 1.05,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "p": "cookie"
      }
     },
     {
      "qui": 2,
      "x": 52,
      "y": 150,
      "s": 1.05,
      "humeur": "sly",
      "pose": "offer",
      "opts": {
       "hat": "cap"
      }
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "{2:Elle|Il} sort un gâteau de sa boîte à outils et le pose devant le coussin. Silence. Miracle.",
    "repliques": [
     {
      "qui": 2,
      "texte": "Réservoir vide. Il manquait juste un goûter."
     },
     {
      "qui": 2,
      "texte": "Ça fera 200 euros."
     }
    ],
    "dessin": {
     "decor": [
      "star"
     ],
     "persos": [
      {
       "qui": 2,
       "x": 52,
       "y": 150,
       "s": 1.05,
       "humeur": "sly",
       "pose": "offer",
       "opts": {
        "hat": "cap"
       }
      }
     ],
     "devant": []
    }
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan à trois",
   "action": "Le téléphone {2:de la réparatrice|du réparateur} sonne. {2:Elle regarde|Il regarde} {0:la grande sœur|le grand frère}, puis {nfrere}, qui cache un téléphone dans son dos.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Allô ? {0:Une grande sœur|Un grand frère} en panne ? {0:Elle|Il} commande tout le monde ?"
    },
    {
     "qui": 2,
     "texte": "{2:Désolée|Désolé}, monsieur. Ça, on ne sait pas réparer.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [],
    "persos": [
     {
      "qui": 2,
      "x": 42,
      "y": 150,
      "s": 0.9,
      "humeur": "flat",
      "pose": "phone",
      "opts": {
       "hat": "cap",
       "p": "phone"
      }
     },
     {
      "qui": 0,
      "x": 104,
      "y": 154,
      "s": 0.88,
      "humeur": "angry",
      "pose": "hip"
     },
     {
      "qui": "frere",
      "x": 152,
      "y": 206,
      "s": 0.68,
      "humeur": "sly",
      "pose": "rest",
      "opts": {
       "l": "phone"
      }
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "Le téléphone {2:de la réparatrice|du réparateur} sonne. {2:Elle|Il} regarde {0:la grande sœur|le grand frère}, puis le coussin, qui a un téléphone posé dessus.",
    "repliques": [
     {
      "qui": 2,
      "texte": "Allô ? {0:Une grande sœur|Un grand frère} en panne ? {0:Elle|Il} commande tout le monde ?"
     },
     {
      "qui": 2,
      "texte": "{2:Désolée|Désolé}, monsieur. Ça, on ne sait pas réparer.",
      "fort": true
     }
    ],
    "dessin": {
     "decor": [],
     "persos": [
      {
       "qui": 2,
       "x": 42,
       "y": 150,
       "s": 0.9,
       "humeur": "flat",
       "pose": "phone",
       "opts": {
        "hat": "cap",
        "p": "phone"
       }
      },
      {
       "qui": 0,
       "x": 104,
       "y": 154,
       "s": 0.88,
       "humeur": "angry",
       "pose": "hip"
      }
     ],
     "devant": []
    }
   }
  }
 ]
};
