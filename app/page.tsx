import AppIcon from "./_components/AppIcon";
import { apps } from "./apps";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col sm:items-center sm:justify-center sm:p-6">
      {/* Plein écran sur mobile, cadre de téléphone à partir de 640px */}
      <div className="flex w-full flex-1 flex-col bg-ecran px-5 py-10 sm:min-h-[52rem] sm:max-w-[26rem] sm:flex-none sm:rounded-[3rem] sm:border-[0.75rem] sm:border-black sm:shadow-2xl sm:ring-2 sm:ring-[#6b6785]">
        <header className="mb-10 text-center">
          <p className="mb-4 text-xl font-semibold">
            Mallaury, développeuse web fullstack
          </p>
          <h1 className="text-4xl font-bold">Mes applis</h1>
          <p className="mt-3 text-xl text-[#d6d3ea]">
            Des outils pensés pour les cerveaux TDAH, accessibles et sans
            pression.
          </p>
        </header>
        <ul role="list" className="grid grid-cols-2 gap-x-4 gap-y-8">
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
