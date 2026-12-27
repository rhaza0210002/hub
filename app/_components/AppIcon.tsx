"use client";

import { useId, useRef } from "react";
import { aPropos, type App } from "../apps";

const zone =
  "flex w-full flex-col items-center gap-2 rounded-2xl p-2 text-center focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function AppIcon({ app }: { app: App }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titre = useId();
  const texte = useId();
  const bientot = app.statut === "bientot";

  const contenu = (
    <>
      <span
        aria-hidden="true"
        className={`flex size-24 items-center justify-center rounded-3xl text-5xl ${bientot ? "grayscale" : ""}`}
        style={{ backgroundColor: bientot ? "#4a4860" : app.couleur }}
      >
        {app.icone}
      </span>
      <span className="text-xl font-semibold leading-tight">{app.nom}</span>
      {bientot && (
        <span className="rounded-full border-2 border-[#d6d3ea] px-3 text-base font-semibold text-[#d6d3ea]">
          Bientôt
        </span>
      )}
    </>
  );

  const estAPropos = app.id === "a-propos";

  if (bientot || estAPropos) {
    return (
      <>
        <button
          type="button"
          aria-haspopup="dialog"
          className={`${zone} cursor-pointer`}
          onClick={() => dialog.current?.showModal()}
        >
          {contenu}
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
          <p className="mt-2 text-lg font-semibold text-[#d6d3ea]">
            {estAPropos ? aPropos.titre : "Bientôt"}
          </p>
          <p id={texte} className="mt-4 text-xl">
            {estAPropos ? aPropos.presentation : app.phrase}
          </p>
          {estAPropos && (
            <p className="mt-4 text-xl">
              {aPropos.contact ? (
                <a
                  href={aPropos.contact}
                  className="inline-block font-semibold underline underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Me contacter sur GitHub
                </a>
              ) : (
                "Contact : à compléter."
              )}
            </p>
          )}
          <form method="dialog" className="mt-6">
            <button className="min-h-12 cursor-pointer rounded-full bg-white px-8 text-xl font-semibold text-black focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white">
              Fermer
            </button>
          </form>
        </dialog>
      </>
    );
  }

  if (app.lien) {
    return (
      <a href={app.lien} className={zone}>
        {contenu}
      </a>
    );
  }

  return <div className={zone}>{contenu}</div>;
}
