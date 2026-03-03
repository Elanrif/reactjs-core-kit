import MyButtonState from "@/components/quick-start/my-button-state";

/*
 * Les composants React sont des fonctions qui retournent du JSX.
 * JSX (une syntaxe qui ressemble à du HTML mais qui est en réalité du JavaScript).
 * Les composants React doivent obligatoirement commencer par une majuscule.
 * Ils peuvent être imbriqués les uns dans les autres pour créer des interfaces complexes.
 */
export default function Step5() {

  return (
    <>
      <div
        className="bg-slate-100 w-full max-w-2xl p-8 space-y-6 border-2
       border-gray-300 rounded-lg"
      >
        <h1 className="text-2xl font-bold text-green-600">
          ✅ Bienvenue à l&apos;étape 5 de votre parcours !
        </h1>
        <div className="space-x-4 space-y-2.5">
          <h1>❌ État non partagé asynchrone</h1>
          {/* les buttons partagent le même état, donc ils sont synchronisés */}
          <MyButtonState />
          <MyButtonState />
        </div>
        <div className="mt-4 flex justify-between">
          <a
            href="/quickstart/step-4"
            className="text-blue-500 hover:underline"
          >
            ← Précédent
          </a>
          <a
            href="/quickstart/step-6"
            className="text-blue-500 hover:underline"
          >
            Suivant →
          </a>
        </div>
      </div>
    </>
  );
}
