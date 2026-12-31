export default {
 "id": "interprete",
 accessoires: ["Des lunettes de soleil","Un foulard","Un micro (brosse ou cuillère)","Trois chaises"],
 "titre": "L’interprète",
 "couleur": "#e0ceff",
 "themes": [
  "impro",
  "fou-rire",
  "tele"
 ],
 "description": "Une star mondiale répond aux questions dans une langue inventée. Son interprète traduit, mais on se demande {1:si elle a|s’il a} tout compris.",
 "preparation": "Des lunettes de soleil, un foulard, un micro (brosse ou cuillère), trois chaises.",
 "bonus": "Interdiction de rire pour l’interprète. Si quelqu’un craque, garder la prise : ce sera le meilleur moment du bêtisier.",
 "roles": [
  {
   "nom": "La star",
   "desc": "qui parle le chouboudou"
  },
  {
   "nom": "L’interprète",
   "desc": "{1:très sûre d’elle|très sûr de lui}"
  },
  {
   "nom": "{2:La journaliste|Le journaliste}",
   "desc": "{2:perdue|perdu}"
  }
 ],
 "plans": [
  {
   "titre": "L’arrivée",
   "cadrage": "Plan large",
   "action": "La star entre au ralenti et salue des fans qui n’existent pas. Elle signe un autographe sur le front {2:de la journaliste|du journaliste}, sans feutre.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Nous recevons la plus grande star du monde !"
    },
    {
     "qui": 0,
     "texte": "Chouboudou !"
    },
    {
     "qui": 1,
     "texte": "{0:Elle dit|Il dit} bonjour."
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 64,
      "y": 146,
      "s": 1.05,
      "humeur": "happy",
      "pose": "one"
     },
     {
      "qui": 2,
      "x": 142,
      "y": 168,
      "s": 0.88,
      "humeur": "happy",
      "pose": "hold",
      "opts": {
       "p": "mic"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Trop long",
   "cadrage": "Plan à trois",
   "action": "La star parle quinze secondes, pleure, rit, imite une poule, se rassoit épuisée.",
   "repliques": [
    {
     "qui": 2,
     "texte": "Vous aimez la France ?"
    },
    {
     "qui": 0,
     "texte": "Chabada flop, mirlidou ! Cot-cot ! Gnagnagna… patapouf…"
    },
    {
     "qui": 1,
     "texte": "{0:Elle dit|Il dit} : oui.",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "curt"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 48,
      "y": 162,
      "s": 0.95,
      "humeur": "shout",
      "pose": "up"
     },
     {
      "qui": 1,
      "x": 102,
      "y": 152,
      "s": 0.85,
      "humeur": "flat",
      "pose": "hip",
      "opts": {
       "tie": 1
      }
     },
     {
      "qui": 2,
      "x": 150,
      "y": 172,
      "s": 0.75,
      "humeur": "shock",
      "pose": "offer",
      "opts": {}
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "Trop court",
   "cadrage": "Plan à trois",
   "action": "La star répond un seul mot. L’interprète prend une grande inspiration.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Plif."
    },
    {
     "qui": 1,
     "texte": "{0:Elle dit que, petite,|Il dit que, petit,} dans un village sans wifi, {0:elle élevait|il élevait} des escargots de course avec sa grand-mère Gisèle…",
     "fort": true
    },
    {
     "qui": 0,
     "texte": "Plif."
    },
    {
     "qui": 1,
     "texte": "…Paix à son âme."
    }
   ],
   "dessin": {
    "decor": [
     "curt"
    ],
    "persos": [
     {
      "qui": 1,
      "x": 90,
      "y": 152,
      "s": 1.15,
      "humeur": "sad",
      "pose": "face",
      "opts": {
       "tie": 1
      }
     },
     {
      "qui": 0,
      "x": 32,
      "y": 178,
      "s": 0.72,
      "humeur": "flat",
      "pose": "rest"
     },
     {
      "qui": 2,
      "x": 150,
      "y": 180,
      "s": 0.72,
      "humeur": "sad",
      "pose": "hold",
      "opts": {
       "p": "mic"
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La dispute",
   "cadrage": "Gros plans alternés",
   "action": "La star et l’interprète se disputent en chouboudou, nez contre nez. {2:La journaliste|Le journaliste} tourne la tête comme au tennis.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Zdoum-zdoum tralala ?!"
    },
    {
     "qui": 1,
     "texte": "Tralala TOI-MÊME !",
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
      "x": 50,
      "y": 160,
      "s": 1.1,
      "humeur": "shout",
      "pose": "point"
     },
     {
      "qui": 1,
      "x": 136,
      "y": 160,
      "s": 1.1,
      "humeur": "shout",
      "pose": "hip",
      "opts": {
       "tie": 1
      }
     }
    ],
    "devant": []
   }
  },
  {
   "titre": "La chanson",
   "cadrage": "Plan large",
   "action": "La star chante sa chanson la plus triste. L’interprète traduit en chantant faux, avec une demi-seconde de retard.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Ouh la la, spaghettiiii…"
    },
    {
     "qui": 1,
     "texte": "Mon cœur est une nouille… trop cuiiiite…",
     "fort": true
    }
   ],
   "dessin": {
    "decor": [
     "star"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 60,
      "y": 154,
      "s": 1.05,
      "humeur": "sad",
      "pose": "one"
     },
     {
      "qui": 1,
      "x": 130,
      "y": 160,
      "s": 0.98,
      "humeur": "shout",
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
   "titre": "La chute",
   "cadrage": "Plan à trois",
   "action": "{2:La journaliste|Le journaliste} remercie. La star enlève ses lunettes et parle normalement.",
   "repliques": [
    {
     "qui": 0,
     "texte": "Merci beaucoup, c’était très sympa."
    },
    {
     "qui": 2,
     "texte": "Vous… vous parlez français ?!"
    },
    {
     "qui": 0,
     "texte": "Bien sûr, je suis d’Antibes. Et {1:cette dame|ce monsieur}, c’est qui ?",
     "fort": true
    },
    {
     "qui": 1,
     "texte": "Plif."
    }
   ],
   "dessin": {
    "decor": [
     "curt"
    ],
    "persos": [
     {
      "qui": 0,
      "x": 48,
      "y": 152,
      "s": 0.98,
      "humeur": "happy",
      "pose": "rest"
     },
     {
      "qui": 2,
      "x": 102,
      "y": 166,
      "s": 0.85,
      "humeur": "shock",
      "pose": "face"
     },
     {
      "qui": 1,
      "x": 152,
      "y": 158,
      "s": 0.78,
      "humeur": "sly",
      "pose": "rest",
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
