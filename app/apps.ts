// Toutes les applis du portfolio.
// Pour allumer une icône : ajouter son lien, puis passer `statut` à "disponible".

export type App = {
  id: string;
  nom: string;
  icone: string;
  couleur: string; // fond de l'icône allumée
  phrase: string;
  lien: string | null;
  statut: "disponible" | "bientot";
};

// Contenu de la fenêtre « À propos ».
export const aPropos: {
  titre: string;
  presentation: string;
  contact: string | null; // ex. "mailto:…" ou l'adresse d'un profil public
} = {
  titre: "Développeuse web fullstack",
  presentation: "À compléter : qui je suis.",
  contact: null,
};

export const apps: App[] = [
  {
    id: "besace",
    nom: "Besace",
    icone: "🎒",
    couleur: "#ffb86b",
    phrase: "À compléter : présentation de Besace.",
    lien: "https://besace.pages.dev/",
    statut: "disponible",
  },
  {
    id: "manaquest",
    nom: "ManaQuest",
    icone: "🧙",
    couleur: "#c3a6ff",
    phrase: "À compléter : présentation de ManaQuest.",
    lien: null,
    statut: "bientot",
  },
  {
    id: "dopa-game",
    nom: "Dopa Game",
    icone: "🎲",
    couleur: "#7ee0c3",
    phrase: "À compléter : présentation de Dopa Game.",
    lien: null,
    statut: "bientot",
  },
  {
    id: "my-piggy-bank",
    nom: "My Piggy Bank",
    icone: "🐷",
    couleur: "#ff9ec4",
    phrase: "À compléter : présentation de My Piggy Bank.",
    lien: null,
    statut: "bientot",
  },
  {
    id: "livre-de-cuisine",
    nom: "Livre de cuisine",
    icone: "📖",
    couleur: "#ffe27a",
    phrase: "À compléter : présentation du Livre de cuisine.",
    lien: null,
    statut: "bientot",
  },
  {
    id: "a-propos",
    nom: "À propos",
    icone: "👋",
    couleur: "#9fd0ff",
    phrase: "Qui je suis et comment me contacter.",
    lien: null,
    statut: "disponible",
  },
];
