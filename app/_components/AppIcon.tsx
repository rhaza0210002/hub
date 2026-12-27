"use client";

import { useId, useRef } from "react";
import { aPropos, type App } from "../apps";

const contour =
  "focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white";
const grosBouton = `flex min-h-14 w-full cursor-pointer items-center justify-center rounded-full px-6 text-xl font-semibold ${contour}`;
const lienTexte = `inline-block font-semibold underline underline-offset-4 ${contour}`;

export default function AppIcon({ app }: { app: App }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titre = useId();
  const texte = useId();
  const bientot = app.statut === "bientot";
  const estAPropos = app.id === "a-propos";
  const ouvrable = !bientot && app.lien;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={`flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl p-2 text-center hover:bg-white/10 ${contour}`}
        onClick={() => dialog.current?.showModal()}
      >
        <span
          aria-hidden="true"
          className={`flex size-24 items-center justify-center rounded-3xl text-5xl lg:size-32 lg:text-6xl ${bientot ? "grayscale" : ""}`}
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

      {/* <dialog> natif : Échap ferme, et le focus revient sur l'icône */}
      <dialog
        ref={dialog}
        aria-labelledby={titre}
        aria-describedby={texte}
        className="m-auto w-[min(22rem,calc(100%-2rem))] rounded-3xl border-2 border-[#d6d3ea] bg-ecran p-6 text-center text-white backdrop:bg-black/75"
      >
        <h2 id={titre} className="text-3xl font-bold">
          {app.nom}
        </h2>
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

        <div className="mt-6 flex flex-col gap-4">
          {ouvrable && (
            <a href={ouvrable} className={`${grosBouton} bg-white text-black`}>
              Ouvrir {app.nom}
            </a>
          )}
          <form method="dialog">
            <button
              className={`${grosBouton} ${ouvrable ? "border-2 border-[#d6d3ea]" : "bg-white text-black"}`}
            >
              Fermer
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
