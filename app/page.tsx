import AppIcon from "./_components/AppIcon";
import { apps } from "./apps";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-ecran px-5 py-10 lg:px-10">
      {/* 2 colonnes sur téléphone, 3 sur tablette, 6 sur ordinateur */}
      <div className="w-full max-w-6xl">
        <header className="mx-auto mb-10 max-w-3xl text-center lg:mb-16">
          <p className="mb-4 text-xl font-semibold">
            Mallaury, développeuse web fullstack
          </p>
          <h1 className="text-4xl font-bold lg:text-6xl">Mes applis</h1>
          <p className="mt-3 text-xl text-[#d6d3ea] lg:text-2xl">
            Des outils pensés pour les cerveaux TDAH, accessibles et sans
            pression.
          </p>
        </header>
        <ul role="list" className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {apps.map((app) => (
            <li key={app.id}>
              <AppIcon app={app} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
