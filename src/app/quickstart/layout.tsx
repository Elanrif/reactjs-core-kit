import BackHome from "@/components/back-home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "React Core Kit - Guide de démarrage rapide",
  description:
    "Bienvenue dans le guide de démarrage rapide de React Core Kit. Suivez les étapes pour découvrir les fonctionnalités clés de notre application et apprendre à utiliser React efficacement.",
};

export default function QuickStartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="bg-linear-to-br from-blue-500 to-purple-600 font-sans
     text-slate-800 flex flex-col items-center justify-center min-h-screen space-y-8 p-8"
    >
      <BackHome />
      <h1 className="text-5xl text-orange-300 font-extrabold tracking-wide drop-shadow-lg">
        🚀 Quick Start Guide
      </h1>
      <p className="text-xl text-white max-w-2xl text-center leading-relaxed">
        Bienvenue dans le guide de démarrage rapide. Suivez les étapes
        ci-dessous pour explorer les fonctionnalités de notre application et
        apprendre à utiliser React efficacement.
      </p>
      <div className="w-full flex justify-center max-w-5xl py-12 bg-white rounded-xl shadow-2xl p-8">
        {children}
      </div>
    </div>
  );
}
