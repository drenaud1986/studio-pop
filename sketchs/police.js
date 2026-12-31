export default {
 "id": "police",
 accessoires: ["Un rouleau de papier toilette","Un ballon de baudruche","Un sèche-cheveux débranché","Un carnet","Une assiette (le volant)"],
 "titre": "Police du couloir",
 "couleur": "#ffe08a",
 "themes": [
  "facile",
  "enquete"
 ],
 "description": "La police a installé un radar entre la cuisine et la salle de bain. Personne n’échappe à la loi, même en pyjama.",
 "preparation": "Un rouleau de papier toilette, un ballon de baudruche, un sèche-cheveux débranché en guise de radar, un carnet, une assiette pour le volant.",
 "bonus": "Pour le flash : {1:la stagiaire|le stagiaire} allume et éteint la lampe du téléphone en disant « Clic » d’un air très sérieux.",
 "roles": [
  {
   "nom": "{0:La cheffe|Le chef}",
   "desc": "sifflet et moustache imaginaire"
  },
  {
   "nom": "{1:La stagiaire|Le stagiaire}",
   "desc": "qui prend tout au pied de la lettre"
  },
  {
   "nom": "{2:La conductrice|Le conducteur}",
   "desc": "volant invisible"
  }
 ],
 "plans": [
  {
   "titre": "Le flash",
   "cadrage": "Plan large dans le couloir",
   "action": "{2:La conductrice|Le conducteur} arrive en glissant sur ses chaussettes et fait le moteur avec la bouche. Couloir dégagé, petite vitesse.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Vrrrrrrrr… iiiiiiiii !"
    },
    {
     "qui": 0,
     "texte": "Bonsoir. Vous rouliez à douze. En chaussettes.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "road"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 56,
      "y": 196,
      "s": 0.78,
      "humeur": "shock",
      "pose": "hold",
      "opts": {
       "p": "plate",
       "r": -8
      }
     },
     {
      "qui": 0,
      "x": 132,
      "y": 148,
      "s": 0.92,
      "humeur": "angry",
      "pose": "up",
      "opts": {
       "hat": "police"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Les papiers",
   "cadrage": "Plan moyen",
   "action": "{2:La conductrice|Le conducteur} fouille ses poches et sort très dignement un rouleau de papier toilette. {0:La cheffe|Le chef} le déroule en entier.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Vos papiers."
    },
    {
     "qui": 2,
     "texte": "Double ou triple épaisseur ?",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "Hum. Ils sont en règle."
    }
   ],
   "dessin": {
    "decor": [
     "road"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 44,
      "y": 160,
      "s": 1,
      "humeur": "happy",
      "pose": "offer",
      "opts": {
       "p": "roll"
      }
     },
     {
      "qui": 0,
      "x": 138,
      "y": 150,
      "s": 0.95,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "hat": "police"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le ballon",
   "cadrage": "Gros plan",
   "action": "{2:La conductrice|Le conducteur} souffle, {2:devient toute rouge|devient tout rouge}, puis lâche le ballon qui s’envole en faisant un bruit de prout. Les trois le suivent des yeux.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Soufflez dans le ballon."
    },
    {
     "qui": 1,
     "texte": "{0:Cheffe|Chef}… il est en fuite !",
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
      "x": 56,
      "y": 166,
      "s": 1.15,
      "humeur": "shock",
      "pose": "one",
      "opts": {
       "p": "balloon"
      }
     },
     {
      "qui": 1,
      "x": 142,
      "y": 180,
      "s": 0.85,
      "humeur": "shock",
      "pose": "point",
      "opts": {
       "hat": "police"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La fouille",
   "cadrage": "Plan moyen",
   "action": "{1:La stagiaire|Le stagiaire} sort des poches {2:de la conductrice|du conducteur} : une cuillère, une chaussette, un cookie entamé, une deuxième cuillère.",
   "repliques": [
    {
     "qui": 1,
     "texte": "{0:Cheffe|Chef}, {2:elle transporte|il transporte} un cookie."
    },
    {
     "qui": 0,
     "texte": "Pièce à conviction."
    },
    {
     "qui": 1,
     "texte": "Elle est… croustillante, la pièce.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "road"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 96,
      "y": 150,
      "s": 1,
      "humeur": "happy",
      "pose": "one",
      "opts": {
       "hat": "police",
       "p": "cookie"
      }
     },
     {
      "qui": 0,
      "x": 152,
      "y": 164,
      "s": 0.8,
      "humeur": "angry",
      "pose": "hip",
      "opts": {
       "hat": "police"
      }
     },
     {
      "qui": 2,
      "x": 38,
      "y": 170,
      "s": 0.85,
      "humeur": "sad",
      "pose": "up"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La sanction",
   "cadrage": "Gros plan sur {0:la cheffe|le chef}",
   "action": "{0:Elle écrit|Il écrit} très longtemps dans son carnet, sans regarder. {2:La conductrice|Le conducteur} transpire.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Excès de vitesse, pyjama non réglementaire, une chaussette de chaque couleur."
    },
    {
     "qui": 2,
     "texte": "Je risque quoi ?"
    },
    {
     "qui": 0,
     "texte": "De ranger le lave-vaisselle.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "road"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 92,
      "y": 164,
      "s": 1.6,
      "humeur": "flat",
      "pose": "hold",
      "opts": {
       "hat": "police",
       "p": "paper"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan large, sans couper",
   "action": "{nfrere} passe en marchant très vite derrière la police en hurlant, une cape au vent. Une seconde de silence. La police n’a pas bougé.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Et lui, on l’arrête ?"
    },
    {
     "qui": 0,
     "texte": "Lui ? On a déjà essayé.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "road"
    ],
    "persos": [
     {
      "qui": "frere",
      "x": 38,
      "y": 212,
      "s": 0.72,
      "humeur": "shout",
      "pose": "up",
      "opts": {
       "r": 14
      }
     },
     {
      "qui": 0,
      "x": 98,
      "y": 150,
      "s": 0.9,
      "humeur": "flat",
      "pose": "hip",
      "opts": {
       "hat": "police"
      }
     },
     {
      "qui": 1,
      "x": 150,
      "y": 158,
      "s": 0.8,
      "humeur": "shock",
      "pose": "point",
      "opts": {
       "hat": "police"
      }
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "Un énorme bruit de moteur passe derrière la caméra. Les têtes suivent. Une seconde de silence.",
    "repliques": [
     {
      "qui": 1,
      "texte": "Et lui, on l’arrête ?"
     },
     {
      "qui": 0,
      "texte": "Lui ? On a déjà essayé.",
      "fort": true
     }
    ],
    "dessin": {
     "decor": [
      "road"
     ],
     "persos": [
      {
       "qui": 0,
       "x": 98,
       "y": 150,
       "s": 0.9,
       "humeur": "flat",
       "pose": "hip",
       "opts": {
        "hat": "police"
       }
      },
      {
       "qui": 1,
       "x": 150,
       "y": 158,
       "s": 0.8,
       "humeur": "shock",
       "pose": "point",
       "opts": {
        "hat": "police"
       }
      }
     ],
     "devant": []
    }
   }
  }
 ]
};
