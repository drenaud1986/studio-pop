export default {
 "id": "operation",
 accessoires: ["Une peluche","Un drap","Des gants de ménage","Une cuillère","Une chaussette","Une télécommande","Des frites ou des gâteaux"],
 "titre": "L’hôpital des doudous",
 "couleur": "#b8efdc",
 "themes": [
  "fou-rire"
 ],
 "description": "Opération à cœur ouvert sur un ours en peluche. {0:La chirurgienne|Le chirurgien} est une star. Le problème, c’est {0:tout ce qu’elle trouve|tout ce qu’il trouve} dedans.",
 "preparation": "Une peluche, un drap, des gants de ménage, une cuillère, une chaussette, une télécommande, des frites ou des gâteaux. Cacher les objets derrière la peluche avant de filmer.",
 "bonus": "Le rythme fait tout : les objets doivent arriver dans la main de plus en plus vite, jusqu’à un objet absurde trouvé dans la cuisine.",
 "roles": [
  {
   "nom": "{0:La chirurgienne|Le chirurgien}",
   "desc": "{0:géniale et affamée|génial et affamé}"
  },
  {
   "nom": "{1:L’infirmière|L’infirmier}",
   "desc": "qui obéit à tout"
  },
  {
   "nom": "{2:La maman|Le papa} du doudou",
   "desc": "au bord de l’évanouissement"
  }
 ],
 "plans": [
  {
   "titre": "L’urgence",
   "cadrage": "Plan large, porte",
   "action": "{2:La maman|Le papa} entre en courant au ralenti, l’ours dans les bras, en criant très grave et très lentement.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Poussez-vous ! Il a avalé quelque chooose !"
    },
    {
     "qui": 1,
     "texte": "Quel âge ?"
    },
    {
     "qui": 2,
     "texte": "Trois ans. En années de peluche."
    }
   ],
   "dessin": {
    "decor": [
     "door"
    ],
    "persos": [
     {
      "qui": 2,
      "x": 58,
      "y": 150,
      "s": 1,
      "humeur": "shout",
      "pose": "hold",
      "opts": {
       "p": "teddy"
      }
     },
     {
      "qui": 1,
      "x": 140,
      "y": 168,
      "s": 0.78,
      "humeur": "shock",
      "pose": "up",
      "opts": {
       "hat": "doc"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Les outils",
   "cadrage": "Plan moyen, au-dessus du lit",
   "action": "{0:La chirurgienne|Le chirurgien} tend la main sans regarder. {1:L’infirmière|L’infirmier} claque chaque objet dans sa paume.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Cuillère."
    },
    {
     "qui": 1,
     "texte": "Cuillère."
    },
    {
     "qui": 0,
     "texte": "Frites."
    },
    {
     "qui": 1,
     "texte": "Frites… Pourquoi des frites ?"
    },
    {
     "qui": 0,
     "texte": "J’ai pas déjeuné.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "lamp"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 56,
      "y": 128,
      "s": 1,
      "humeur": "flat",
      "pose": "offer",
      "opts": {
       "hat": "doc",
       "p": "fries"
      }
     },
     {
      "qui": 1,
      "x": 134,
      "y": 140,
      "s": 0.9,
      "humeur": "shock",
      "pose": "hold",
      "opts": {
       "hat": "doc"
      }
     }
    ],
    "devant": [
     "bed"
    ]
   }
  },
  {
   "titre": "L’extraction",
   "cadrage": "Gros plan sur les mains",
   "action": "{0:Elle plonge|Il plonge} la main derrière l’ours et sort une chaussette, puis une télécommande, puis une deuxième chaussette. De plus en plus vite.",
   "repliques": [
    {
     "qui": 1,
     "texte": "La télécommande ! On la cherche depuis mars !",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "Normal. Il regardait les dessins animés tout seul."
    }
   ],
   "dessin": {
    "decor": [
     "lamp"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 54,
      "y": 128,
      "s": 1.05,
      "humeur": "shock",
      "pose": "one",
      "opts": {
       "hat": "doc",
       "p": "remote"
      }
     },
     {
      "qui": 1,
      "x": 136,
      "y": 142,
      "s": 0.88,
      "humeur": "shock",
      "pose": "face",
      "opts": {
       "hat": "doc"
      }
     }
    ],
    "devant": [
     "bed"
    ]
   }
  },
  {
   "titre": "Le bip",
   "cadrage": "Gros plan sur les visages",
   "action": "{1:L’infirmière|L’infirmier} fait la machine avec sa bouche : « Bip… bip… bip… » Puis « Biiiiiiip ». Tout le monde panique.",
   "repliques": [
    {
     "qui": 0,
     "texte": "On le perd !"
    },
    {
     "qui": 1,
     "texte": "Non, pardon. J’avais plus d’air.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "lamp"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 90,
      "y": 166,
      "s": 1.65,
      "humeur": "shock",
      "pose": "hold",
      "opts": {
       "hat": "doc"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "On l’a perdu",
   "cadrage": "Plan large",
   "action": "Coupure. L’ours n’est plus sur le lit. {0:La chirurgienne|Le chirurgien} enlève ses gants très lentement.",
   "repliques": [
    {
     "qui": 0,
     "texte": "{2:Madame|Monsieur}… on l’a perdu."
    },
    {
     "qui": 2,
     "texte": "NOOOON !"
    },
    {
     "qui": 0,
     "texte": "Non mais vraiment perdu. Il était là il y a deux minutes.",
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
      "x": 48,
      "y": 148,
      "s": 0.95,
      "humeur": "sad",
      "pose": "hip",
      "opts": {
       "hat": "doc"
      }
     },
     {
      "qui": 2,
      "x": 128,
      "y": 170,
      "s": 0.95,
      "humeur": "shout",
      "pose": "up",
      "opts": {
       "r": 10
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chute",
   "cadrage": "Plan large, porte",
   "action": "{nfrere} traverse l’image en mangeant les frites, l’ours sous le bras, sans regarder personne.",
   "repliques": [
    {
     "qui": "frere",
     "texte": "Il dit que vous opérez mal.",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "{1:Infirmière|Infirmier}… appelez mon avocat."
    }
   ],
   "dessin": {
    "decor": [
     "door"
    ],
    "persos": [
     {
      "qui": "frere",
      "x": 56,
      "y": 196,
      "s": 0.8,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "l": "fries",
       "p": "teddy"
      }
     },
     {
      "qui": 0,
      "x": 112,
      "y": 150,
      "s": 0.8,
      "humeur": "shock",
      "pose": "face",
      "opts": {
       "hat": "doc"
      }
     },
     {
      "qui": 1,
      "x": 154,
      "y": 158,
      "s": 0.7,
      "humeur": "shock",
      "pose": "rest",
      "opts": {
       "hat": "doc"
      }
     }
    ],
    "devant": []
   },
   "sansInvite": {
    "action": "{0:La chirurgienne|Le chirurgien} cherche encore. {2:La maman|Le papa} brandit un petit mot trouvé sur le lit.",
    "repliques": [
     {
      "qui": 2,
      "texte": "Il a laissé un mot : « Vous opérez mal. »",
      "fort": true
     },
     {
      "qui": 0,
      "texte": "{1:Infirmière|Infirmier}… appelez mon avocat."
     }
    ],
    "dessin": {
     "decor": [
      "door"
     ],
     "persos": [
      {
       "qui": 0,
       "x": 112,
       "y": 150,
       "s": 0.8,
       "humeur": "shock",
       "pose": "face",
       "opts": {
        "hat": "doc"
       }
      },
      {
       "qui": 1,
       "x": 154,
       "y": 158,
       "s": 0.7,
       "humeur": "shock",
       "pose": "rest",
       "opts": {
        "hat": "doc"
       }
      }
     ],
     "devant": []
    }
   }
  }
 ]
};
