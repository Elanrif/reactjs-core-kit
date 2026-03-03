import Profile from "@/components/quick-start/profile";

/*
 * Les composants React sont des fonctions qui retournent du JSX.
 * JSX (une syntaxe qui ressemble à du HTML mais qui est en réalité du JavaScript).
 * Les composants React doivent obligatoirement commencer par une majuscule.
 * Ils peuvent être imbriqués les uns dans les autres pour créer des interfaces complexes.
 */
export default function Step2() {
  return (
    <>
      <div className="bg-slate-100 w-full max-w-2xl p-8 space-y-6 border-2 border-gray-300 rounded-lg">
        <h1 className="text-2xl font-bold text-green-600">
          ✅ Bienvenue à l&apos;étape 2 de votre parcours !
        </h1>
        <Profile />
        <div className="mt-4 flex justify-between">
          <a
            href="/quickstart/step-1"
            className="text-blue-500 hover:underline"
          >
            ← Précédent
          </a>
          <a
            href="/quickstart/step-3"
            className="text-blue-500 hover:underline"
          >
            Suivant →
          </a>
        </div>
      </div>
    </>
  );
}
