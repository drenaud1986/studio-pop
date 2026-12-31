export default {
 "id": "musee",
 accessoires: ["Deux tabourets bas ou deux coussins","Une lampe","Une banane","Un chapeau","Un plumeau, si possible"],
 "titre": "Le musée des statues",
 "couleur": "#c5edb4",
 "themes": [
  "peu-texte",
  "facile"
 ],
 "description": "{0:La gardienne|Le gardien} du musée trouve que les statues sont bizarres aujourd’hui. {0:Dès qu’elle a le dos|Dès qu’il a le dos} tourné, elles font n’importe quoi.",
 "preparation": "Deux tabourets bas bien stables ou deux coussins au sol, une lampe, une banane, un chapeau. Un plumeau si possible.",
 "bonus": "Garder le téléphone parfaitement immobile : je pourrai accélérer les changements de pose et leur donner un air de vieux film muet.",
 "roles": [
  {
   "nom": "{0:La gardienne|Le gardien}",
   "desc": "lampe et sourcil levé"
  },
  {
   "nom": "La statue danseuse",
   "desc": ""
  },
  {
   "nom": "La statue du penseur",
   "desc": "qui a la bougeotte"
  }
 ],
 "plans": [
  {
   "titre": "La ronde",
   "cadrage": "Plan large, sans couper",
   "action": "{0:La gardienne|Le gardien} passe devant les deux statues et sifflote. {0:Elle s’arrête|Il s’arrête}, recule, regarde. Rien ne bouge.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Tiens. Elle avait pas le bras en bas, hier ?",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "frames"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 50,
      "y": 140,
      "s": 0.95,
      "humeur": "flat",
      "pose": "one"
     },
     {
      "qui": 0,
      "x": 136,
      "y": 162,
      "s": 0.92,
      "humeur": "flat",
      "pose": "hip",
      "opts": {
       "hat": "police"
      }
     }
    ],
    "devant": [
     "socle"
    ]
   }
  },
  {
   "titre": "Un, deux, trois",
   "cadrage": "Plan large",
   "action": "{0:Dès qu’elle se tourne|Dès qu’il se tourne}, les statues changent de pose, se grattent le nez, s’échangent un chapeau. À refaire quatre fois, de plus en plus fou.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Je DÉTESTE le service de nuit.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "frames"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 44,
      "y": 146,
      "s": 0.9,
      "humeur": "sly",
      "pose": "face"
     },
     {
      "qui": 2,
      "x": 92,
      "y": 154,
      "s": 0.85,
      "humeur": "happy",
      "pose": "up"
     },
     {
      "qui": 0,
      "x": 148,
      "y": 168,
      "s": 0.78,
      "humeur": "shock",
      "pose": "rest",
      "opts": {
       "hat": "police"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Le plumeau",
   "cadrage": "Très gros plan",
   "action": "{0:La gardienne|Le gardien} époussette le nez d’une statue. La statue lutte contre l’éternuement : le visage tremble, les yeux pleurent.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Belle matière. On dirait de la vraie peau."
    },
    {
     "qui": 2,
     "texte": "Aa… aaa… aaaa…",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "frames"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 96,
      "y": 170,
      "s": 1.85,
      "humeur": "shock",
      "pose": "rest"
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La visite",
   "cadrage": "Plan large",
   "action": "{nfrere} visite le musée. Il fixe une statue très longtemps, puis lui met une banane dans la main.",
   "repliques": [
    {
     "qui": "frere",
     "texte": "Celle-là, elle a pété.",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "Voyons, les statues ne… Oh. Ah oui, quand même."
    }
   ],
   "dessin": {
    "decor": [
     "frames"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 52,
      "y": 142,
      "s": 0.95,
      "humeur": "shock",
      "pose": "offer"
     },
     {
      "qui": "frere",
      "x": 128,
      "y": 206,
      "s": 0.78,
      "humeur": "happy",
      "pose": "point"
     }
    ],
    "devant": [
     "socle"
    ]
   },
   "sansInvite": {
    "action": "{0:La gardienne|Le gardien} trouve une banane dans la main d’une statue.",
    "repliques": [
     {
      "qui": 0,
      "texte": "Qui a donné une banane à cette statue ?",
      "fort": true
     },
     {
      "qui": 2,
      "texte": "…"
     },
     {
      "qui": 0,
      "texte": "Voyons, les statues ne… Oh. Ah oui, quand même."
     }
    ],
    "dessin": {
     "decor": [
      "frames"
     ],
     "persos": [
      {
       "qui": 2,
       "x": 52,
       "y": 142,
       "s": 0.95,
       "humeur": "shock",
       "pose": "offer"
      }
     ],
     "devant": [
      "socle"
     ]
    }
   }
  },
  {
   "titre": "Le piège",
   "cadrage": "Plan moyen",
   "action": "{0:La gardienne|Le gardien} fait semblant de partir, puis se retourne d’un coup. Les statues sont figées en plein milieu d’une danse, banane à la bouche.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Au revoir, les statues ! …AH-HA !"
    },
    {
     "qui": 1,
     "texte": "…"
    },
    {
     "qui": 2,
     "texte": "…on est du bronze.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "frames"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 40,
      "y": 154,
      "s": 0.9,
      "humeur": "shock",
      "pose": "up",
      "opts": {
       "r": -12
      }
     },
     {
      "qui": 2,
      "x": 92,
      "y": 150,
      "s": 0.9,
      "humeur": "shock",
      "pose": "one",
      "opts": {
       "r": 10
      }
     },
     {
      "qui": 0,
      "x": 150,
      "y": 166,
      "s": 0.8,
      "humeur": "angry",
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
   "titre": "La chute",
   "cadrage": "Plan large, puis changement de place",
   "action": "On entend le directeur arriver (voix de papa, derrière la porte). Panique : {0:la gardienne|le gardien} monte vite sur le socle et prend la pose. Une statue met sa casquette.",
   "repliques": [
    {
     "qui": "papa",
     "texte": "Tout va bien, là-dedans ?"
    },
    {
     "qui": 1,
     "texte": "Rien à signaler, chef ! Trois statues, comme d’habitude.",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "…aide-moi, j’ai une crampe."
    }
   ],
   "dessin": {
    "decor": [
     "frames"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 52,
      "y": 140,
      "s": 0.95,
      "humeur": "shock",
      "pose": "one"
     },
     {
      "qui": 1,
      "x": 136,
      "y": 160,
      "s": 0.95,
      "humeur": "happy",
      "pose": "hip",
      "opts": {
       "hat": "police"
      }
     }
    ],
    "devant": [
     "socle"
    ]
   },
   "sansInvite": {
    "action": "On entend des pas. Panique : {0:la gardienne|le gardien} monte vite sur le socle et prend la pose. Une statue met sa casquette.",
    "repliques": [
     {
      "qui": 1,
      "texte": "Rien à signaler, chef ! Trois statues, comme d’habitude.",
      "fort": true
     },
     {
      "qui": 0,
      "texte": "…aide-moi, j’ai une crampe."
     }
    ],
    "dessin": {
     "decor": [
      "frames"
     ],
     "persos": [
      {
       "qui": 0,
       "x": 52,
       "y": 140,
       "s": 0.95,
       "humeur": "shock",
       "pose": "one"
      },
      {
       "qui": 1,
       "x": 136,
       "y": 160,
       "s": 0.95,
       "humeur": "happy",
       "pose": "hip",
       "opts": {
        "hat": "police"
       }
      }
     ],
     "devant": [
      "socle"
     ]
    }
   }
  }
 ]
};
