// Toutes les applis du portfolio.
// Pour allumer une icône : ajouter son lien, puis passer `statut` à "disponible".

export type App = {
  id: string;
  nom: string;
  icone: string;
  couleur: string; // fond de l'icône allumée
  phrase: string;
  lien: string | null;
  technos?: string[];
  statut: "disponible" | "bientot";
};

// Contenu de la fenêtre « À propos ».
export const aPropos: {
  titre: string;
  presentation: string;
  diplome: string;
  github: string | null;
  linkedin: string | null; // adresse du profil public ; null = lien masqué
} = {
  titre: "Développeuse web fullstack",
  presentation: 
    "Mallaury, développeuse web fullstack. Je crée des outils doux et accessibles pour les cerveaux qui partent dans tous les sens : peu de décisions, pas de pression, et un peu d'aventure.",
  diplome: "Titre professionnel Développeuse web et web mobile",
  github: "https://github.com/rhaza0210002",
  linkedin: "https://www.linkedin.com/in/mallaury-de-oliveira",
};

export const apps: App[] = [
  {
    id: "besace",
    nom: "Besace",
    icone: "🎒",
    couleur: "#ffb86b",
    phrase: "Prépare tes sorties comme des quêtes. Ton kit à cocher, ton heure de départ, et tu pars l'esprit léger.",
    lien: "https://besace.pages.dev/",
    technos: ["Next.js", "React", "TypeScript", "PWA hors connexion"],
    statut: "disponible",
  },
  {
    id: "manaquest",
    nom: "ManaQuest",
    icone: "🧙",
    couleur: "#c3a6ff",
    phrase: "Ta journée devient une aventure. Des quêtes à la hauteur de ton énergie du jour, et le droit de se reposer.",
    lien: null,
    statut: "bientot",
  },
  {
    id: "dopa-game",
    nom: "Dopa Game",
    icone: "🎲",
    couleur: "#7ee0c3",
    phrase: "Un dé virtuel te propose une activité quand tu ne sais pas quoi faire. À ton rythme, sans harcèlement.",
    lien: null,
    statut: "bientot",
  },
  {
    id: "my-piggy-bank",
    nom: "My Piggy Bank",
    icone: "🐷",
    couleur: "#ff9ec4",
    phrase: "Ton budget version jeu, pour suivre tes comptes sans angoisse.",
    lien: null,
    statut: "bientot",
  },
  {
    id: "livre-de-cuisine",
    nom: "Livre de cuisine",
    icone: "📖",
    couleur: "#ffe27a",
    phrase: "Le livre de recettes de ta famille ou de tes amis, privé et partagé, pour ne plus perdre la tarte de mamie.",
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
