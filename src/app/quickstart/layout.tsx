import BackHome from "@/components/back-home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "React Core Kit - Guide de demarrage rapide",
  description:
    "Bienvenue dans le guide de demarrage rapide de React Core Kit. Suivez les etapes pour decouvrir les fonctionnalites cles de notre application et apprendre a utiliser React efficacement.",
};

export default function QuickStartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-purple-600 to-blue-700 font-sans text-slate-800 flex flex-col items-center justify-center py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <BackHome />
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-2xl sm:text-2xl lg:text-3xl text-white font-extrabold tracking-wide drop-shadow-lg mb-3 sm:mb-4">
          Quick Start Guide
        </h1>
        <p className="text-sm sm:text-lg lg:text-xl text-white/90 max-w-4xl text-center leading-relaxed">
          Bienvenue dans le guide de demarrage rapide de React Core Kit pour apprendre a utiliser React efficacement.
        </p>
      </div>
      <div className="w-full flex justify-center max-w-5xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12">
        {children}
      </div>
    </div>
  );
}
