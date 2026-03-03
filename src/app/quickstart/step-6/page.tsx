"use client";
import MyButtonSharedState from "@/components/quick-start/my-button-shared-state";
import { useState } from "react";
import Link from "next/link";

/*
 * Les composants React sont des fonctions qui retournent du JSX.
 * JSX (une syntaxe qui ressemble à du HTML mais qui est en réalité du JavaScript).
 * Les composants React doivent obligatoirement commencer par une majuscule.
 * Ils peuvent être imbriqués les uns dans les autres pour créer des interfaces complexes.
 */
export default function Step6() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <>
      <div className="bg-linear-to-br from-blue-50 via-white to-blue-100 w-full max-w-3xl p-10 space-y-8 border-2 border-blue-300 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-extrabold text-blue-700 text-center">
          ✅ Bienvenue à l&apos;étape 6 de votre parcours React !
        </h1>
        <div className="space-x-4 space-y-2.5">
          <h1>😉 État partagé synchronisés</h1>
          <MyButtonSharedState count={count} handleClick={handleClick} />
          <MyButtonSharedState count={count} handleClick={handleClick} />
        </div>
        <div className="mt-6 flex justify-between">
          <Link href="/quickstart/step-5">
            <button className="px-4 py-2 text-white bg-red-500 rounded-full shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400">
              ← Précédent
            </button>
          </Link>
          <Link href="/quickstart/step-1">
            <button className="px-4 py-2 text-white bg-blue-500 rounded-full shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400">
              Retour au début
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
