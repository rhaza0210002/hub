"use client";

import { useSyncExternalStore } from "react";

const lire = () =>
  new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

const suivre = (actualiser: () => void) => {
  const minuterie = setInterval(actualiser, 10_000);
  return () => clearInterval(minuterie);
};

export default function Horloge() {
  // Vide à la génération du site : l'heure est celle de la personne qui visite
  const heure = useSyncExternalStore(suivre, lire, () => "");

  return (
    <time className="hidden rounded-full bg-white px-4 py-1 text-xl font-bold text-black lg:block">
      {heure || "--:--"}
    </time>
  );
}
