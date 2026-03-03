import BackHome from "@/components/back-home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "React Core Kit - Penser en React",
  description:
    "Apprenez à penser en React avec notre guide interactif. Découvrez les concepts clés de React, tels que les composants, les props, et l'état, à travers des exemples pratiques et des explications claires.",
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
      <h1 className="text-3xl uppercase text-white font-extrabold tracking-wide drop-shadow-lg">
        🧠Penser en React
      </h1>
      <div className="w-full flex justify-center max-w-5xl py-12 bg-white rounded-xl shadow-2xl p-8">
        {children}
      </div>
    </div>
  );
}
