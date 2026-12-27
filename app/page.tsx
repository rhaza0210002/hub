import AppIcon from "./_components/AppIcon";
import Horloge from "./_components/Horloge";
import { apps } from "./apps";

// Un seul contenu, deux habits : téléphone par défaut, bureau à partir de `lg` (1024px).
export default function Home() {
  return (
    <main className="fond flex flex-1 flex-col px-5 py-10 lg:px-10 lg:pb-32">
      {/* En haut sur mobile, barre du bas sur ordinateur */}
      <div className="mb-4 flex items-center justify-center gap-6 text-center lg:fixed lg:inset-x-6 lg:bottom-4 lg:z-10 lg:mb-0 lg:justify-between lg:rounded-full lg:border-2 lg:border-[#d6d3ea] lg:bg-[#0d0c18] lg:py-2 lg:pl-8 lg:pr-3">
        <p className="text-xl font-semibold">
          Mallaury, développeuse web fullstack
        </p>
        <Horloge />
      </div>

      <header className="mx-auto mb-10 max-w-3xl text-center lg:mx-0 lg:text-left">
        <h1 className="text-4xl font-bold lg:text-5xl">Mes applis</h1>
        <p className="mt-3 text-xl text-[#d6d3ea]">
          Des outils pensés pour les cerveaux TDAH, accessibles et sans
          pression.
        </p>
      </header>

      <ul
        role="list"
        className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:mx-0 lg:max-w-5xl lg:grid-cols-6"
      >
        {apps.map((app) => (
          <li key={app.id}>
            <AppIcon app={app} />
          </li>
        ))}
      </ul>
    </main>
  );
}
