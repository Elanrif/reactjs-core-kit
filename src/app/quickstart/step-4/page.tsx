"use client";
import ConditionalRendering from "@/components/quick-start/conditional-rendering";
import { useState } from "react";
import Link from "next/link";

/*
 * Les composants React sont des fonctions qui retournent du JSX.
 * JSX (une syntaxe qui ressemble à du HTML mais qui est en réalité du JavaScript).
 * Les composants React doivent obligatoirement commencer par une majuscule.
 * Ils peuvent être imbriqués les uns dans les autres pour créer des interfaces complexes.
 */
export default function Step4() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <>
      <div className="bg-linear-to-br from-blue-50 via-white to-blue-100 w-full max-w-3xl p-10 space-y-8 border-2 border-blue-300 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-extrabold text-blue-700 text-center">
          ✅ Bienvenue à l&apos;étape 4 de votre parcours React !
        </h1>
        <button
          onClick={toggleLogin}
          className="px-4 py-2 bg-blue-500 text-white rounded-full shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {isLoggedIn ? "Se déconnecter" : "Se connecter"}
        </button>

        <ConditionalRendering isLoggedIn={isLoggedIn} />
        <div className="mt-6 flex justify-between">
          <Link href="/quickstart/step-3">
            <button className="px-4 py-2 text-white bg-red-500 rounded-full shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400">
              ← Précédent
            </button>
          </Link>
          <Link href="/quickstart/step-5">
            <button className="px-4 py-2 text-white bg-blue-500 rounded-full shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400">
              Suivant →
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
