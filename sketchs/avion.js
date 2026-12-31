export default {
 "id": "avion",
 accessoires: ["Un canapé ou trois chaises","Une ceinture de peignoir","Un foulard","Une assiette (le volant)","Un verre d’eau presque vide"],
 "titre": "Air Canapé",
 "couleur": "#b5e6ff",
 "themes": [
  "accessoires",
  "fou-rire"
 ],
 "description": "Bienvenue à bord de la compagnie la moins chère du monde. Tout est en option : la ceinture, le sourire et l’atterrissage.",
 "preparation": "Le canapé ou trois chaises en file, une ceinture de peignoir, un foulard, une assiette pour le volant, un verre d’eau presque vide.",
 "bonus": "Au montage, j’ajouterai le bruit de l’avion et les secousses. Filmer aussi dix secondes de mains accrochées aux coussins.",
 "roles": [
  {
   "nom": "{0:L’hôtesse|Le steward}",
   "desc": "sourire figé"
  },
  {
   "nom": "{1:La passagère|Le passager}",
   "desc": "{1:inquiète|inquiet}"
  },
  {
   "nom": "{2:La pilote|Le pilote}",
   "desc": "dont c’est le premier jour"
  }
 ],
 "plans": [
  {
   "titre": "Les consignes",
   "cadrage": "Plan moyen, face à la caméra",
   "action": "{0:L’hôtesse|Le steward} fait de grands gestes qui n’ont aucun rapport avec {0:ce qu’elle dit|ce qu’il dit}.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Les issues de secours sont ici, là, et chez la voisine."
    },
    {
     "qui": 0,
     "texte": "En cas de problème, paniquez dans le calme.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "hublots"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 90,
      "y": 150,
      "s": 1.2,
      "humeur": "happy",
      "pose": "wide",
      "opts": {
       "tie": 1
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Les options",
   "cadrage": "Plan moyen",
   "action": "À chaque demande, {0:l’hôtesse|le steward} tend la main pour être {0:payée|payé}.",
   "repliques": [
    {
     "qui": 1,
     "texte": "Je peux avoir une ceinture ?"
    },
    {
     "qui": 0,
     "texte": "Dix euros."
    },
    {
     "qui": 1,
     "texte": "Et… un siège ?"
    },
    {
     "qui": 0,
     "texte": "Ah, vous vouliez voyager {1:ASSISE|ASSIS}.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "hublots"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 52,
      "y": 140,
      "s": 1,
      "humeur": "sly",
      "pose": "offer",
      "opts": {
       "tie": 1
      }
     },
     {
      "qui": 1,
      "x": 132,
      "y": 172,
      "s": 0.95,
      "humeur": "shock",
      "pose": "hold"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "L’annonce",
   "cadrage": "Gros plan sur {2:la pilote|le pilote}",
   "action": "{2:Elle tient|Il tient} son volant à l’envers et lit un mode d’emploi.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Bonjour, ici votre pilote. Quelqu’un sait où est le frein ?",
     "fort": true
    },
    {
     "qui": 2,
     "texte": "Je demande pour une amie."
    }
   ],
   "dessin": {
    "decor": [
     "hublots"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 90,
      "y": 164,
      "s": 1.55,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "hat": "pilot",
       "p": "plate"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Les turbulences",
   "cadrage": "Plan large, tout le monde penche",
   "action": "Les trois se penchent ensemble : gauche, droite, avant. Pencher aussi le téléphone, dans l’autre sens. {0:L’hôtesse|Le steward} continue de servir.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Un petit jus ? Dans le verre ou sur le pantalon ?",
     "fort": true
    },
    {
     "qui": 1,
     "texte": "AAAAH !"
    }
   ],
   "dessin": {
    "decor": [
     "hublots"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 48,
      "y": 150,
      "s": 0.95,
      "humeur": "happy",
      "pose": "offer",
      "opts": {
       "tie": 1,
       "p": "glass",
       "r": 18
      }
     },
     {
      "qui": 1,
      "x": 126,
      "y": 176,
      "s": 0.95,
      "humeur": "shout",
      "pose": "up",
      "opts": {
       "r": 18
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le voisin de derrière",
   "cadrage": "Plan de profil",
   "action": "La tête {1:de la passagère|du passager} fait boum, boum, boum : {nfrere} tape dans le siège. Il s’arrête {1:quand elle se retourne|quand il se retourne} et fait l’ange.",
   "repliques": [
    {
     "qui": 1,
     "texte": "C’est toi qui donnes des coups ?"
    },
    {
     "qui": "frere",
     "texte": "Non. C’est les nuages.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "hublots",
     "seat"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 52,
      "y": 166,
      "s": 1.05,
      "humeur": "angry",
      "pose": "hold"
     },
     {
      "qui": "frere",
      "x": 106,
      "y": 160,
      "s": 0.75,
      "humeur": "happy",
      "pose": "up"
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "La tête {1:de la passagère|du passager} fait boum, boum, boum : quelqu’un tape dans le siège. {1:Elle|Il} se retourne : personne.",
    "repliques": [
     {
      "qui": 1,
      "texte": "Qui donne des coups ?"
     },
     {
      "qui": 0,
      "texte": "Personne. C’est les nuages.",
      "fort": true
     }
    ],
    "dessin": {
     "decor": [
      "hublots",
      "seat"
     ],
     "persos": [
      {
       "qui": 1,
       "x": 52,
       "y": 166,
       "s": 1.05,
       "humeur": "angry",
       "pose": "hold"
      }
     ],
     "devant": []
    }
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan large",
   "action": "Grosse secousse, puis plus rien. {0:L’hôtesse|Le steward} ouvre la porte du salon.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Mesdames et messieurs, nous sommes arrivés !"
    },
    {
     "qui": 1,
     "texte": "Mais… c’est le même canapé."
    },
    {
     "qui": 2,
     "texte": "Oui. J’ai trouvé la marche arrière.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "hublots"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 38,
      "y": 152,
      "s": 0.88,
      "humeur": "happy",
      "pose": "up",
      "opts": {
       "hat": "pilot"
      }
     },
     {
      "qui": 1,
      "x": 98,
      "y": 162,
      "s": 0.9,
      "humeur": "flat",
      "pose": "hip"
     },
     {
      "qui": 0,
      "x": 150,
      "y": 154,
      "s": 0.85,
      "humeur": "happy",
      "pose": "wide",
      "opts": {
       "tie": 1
      }
     }
    ],
    "devant": []
   }
  }
 ]
};
