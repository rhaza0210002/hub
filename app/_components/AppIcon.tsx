"use client";

import { useEffect, useId, useRef } from "react";
import { aPropos, type App } from "../apps";

const contour =
  "focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white";
const grosBouton = `flex min-h-14 w-full cursor-pointer items-center justify-center rounded-full px-6 text-xl font-semibold ${contour}`;
const lienTexte = `inline-block font-semibold underline underline-offset-4 ${contour}`;

export default function AppIcon({ app }: { app: App }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const titre = useId();
  const texte = useId();
  const bientot = app.statut === "bientot";
  const estAPropos = app.id === "a-propos";
  const ouvrable = !bientot && app.lien;

  // Ouvrir une fiche ajoute une étape à l'historique : le bouton retour la ferme
  useEffect(() => {
    const suivreHistorique = () => {
      const fenetre = dialog.current;
      if (!fenetre) return;
      const voulue = window.history.state?.fiche === app.id;
      if (voulue && !fenetre.open) fenetre.showModal();
      if (!voulue && fenetre.open) fenetre.close();
    };
    suivreHistorique();
    window.addEventListener("popstate", suivreHistorique);
    return () => window.removeEventListener("popstate", suivreHistorique);
  }, [app.id]);

  const ouvrir = () => {
    dialog.current?.showModal();
    window.history.pushState({ fiche: app.id }, "");
  };

  const apresFermeture = () => {
    if (window.history.state?.fiche === app.id) window.history.back();
    bouton.current?.focus();
  };

  // Le fond sombre appartient au <dialog> : on ferme si le clic tombe hors de son cadre
  const fermerSiDehors = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget) return;
    const cadre = e.currentTarget.getBoundingClientRect();
    const dehors =
      e.clientX < cadre.left ||
      e.clientX > cadre.right ||
      e.clientY < cadre.top ||
      e.clientY > cadre.bottom;
    if (dehors) e.currentTarget.close();
  };

  return (
    <>
      <button
        ref={bouton}
        type="button"
        aria-haspopup="dialog"
        className={`flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl p-2 text-center hover:bg-white/10 ${contour}`}
        onClick={ouvrir}
      >
        <span
          aria-hidden="true"
          className={`flex size-28 items-center justify-center rounded-3xl text-6xl ${bientot ? "grayscale" : ""}`}
          style={{ backgroundColor: bientot ? "#4a4860" : app.couleur }}
        >
          {app.icone}
        </span>
        <span className="text-xl font-semibold leading-tight">
          {app.nom}
          {/* Virgule invisible : les lecteurs d'écran marquent une pause */}
          {bientot && <span className="sr-only">, </span>}
        </span>
        {bientot && (
          <span className="rounded-full border-2 border-[#d6d3ea] px-3 text-base font-semibold text-[#d6d3ea]">
            Bientôt
          </span>
        )}
      </button>

      {/* <dialog> natif : pleine page sur mobile, fenêtre centrée sur ordinateur */}
      <dialog
        ref={dialog}
        onClose={apresFermeture}
        onClick={fermerSiDehors}
        aria-labelledby={titre}
        aria-describedby={texte}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ecran text-center text-white backdrop:bg-black/75 lg:m-auto lg:h-fit lg:max-h-[85dvh] lg:w-[36rem] lg:rounded-3xl lg:border-4 lg:border-[#d6d3ea]"
      >
        <div
          className="sticky top-0 flex items-center justify-between gap-4 px-5 py-3 text-left text-[#14122b]"
          style={{ backgroundColor: bientot ? "#d6d3ea" : app.couleur }}
        >
          <h2 id={titre} className="text-2xl font-bold">
            {app.nom}
          </h2>
          <form method="dialog">
            <button
              aria-label="Fermer"
              className="flex size-14 cursor-pointer items-center justify-center rounded-full bg-[#14122b] text-white focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#14122b]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7">
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </form>
        </div>

        <div className="mx-auto max-w-md p-6">
        {(bientot || estAPropos) && (
          <p className="mt-2 text-lg font-semibold text-[#d6d3ea]">
            {estAPropos ? aPropos.titre : "Bientôt"}
          </p>
        )}
        <p id={texte} className="mt-4 text-xl">
          {estAPropos ? aPropos.presentation : app.phrase}
        </p>

        {estAPropos && (
          <>
            <p className="mt-4 text-lg text-[#d6d3ea]">{aPropos.diplome}</p>
            <ul role="list" className="mt-4 flex flex-col gap-4 text-xl">
              {aPropos.github && (
                <li>
                  <a href={aPropos.github} className={lienTexte}>
                    Voir mon code sur GitHub
                  </a>
                </li>
              )}
              {aPropos.linkedin && (
                <li>
                  <a href={aPropos.linkedin} className={lienTexte}>
                    Me contacter sur LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </>
        )}

        {app.technos && (
          <>
            <h3 className="mt-5 text-lg font-semibold text-[#d6d3ea]">
              Technos utilisées
            </h3>
            <ul role="list" className="mt-2 flex flex-wrap justify-center gap-2">
              {app.technos.map((techno) => (
                <li
                  key={techno}
                  className="rounded-full border-2 border-[#d6d3ea] px-3 text-lg"
                >
                  {techno}
                </li>
              ))}
            </ul>
          </>
        )}

          {ouvrable && (
            <a href={ouvrable} className={`${grosBouton} mt-6 bg-white text-black`}>
              Ouvrir {app.nom}
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
