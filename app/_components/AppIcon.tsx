import type { App } from "../apps";

export default function AppIcon({ app }: { app: App }) {
  const bientot = app.statut === "bientot";

  return (
    <div className="flex flex-col items-center gap-2 text-center">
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
    </div>
  );
}
