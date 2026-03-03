import MyButtonState from "@/components/quick-start/my-button-state";
import Link from "next/link";

export default function Step5() {
  return (
    <>
      <div className="bg-linear-to-br from-blue-50 via-white to-blue-100 w-full max-w-3xl p-10 space-y-8 border-2 border-blue-300 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-extrabold text-blue-700 text-center">
          ✅ Bienvenue à l&apos;étape 5 de votre parcours React !
        </h1>
        <div className="space-x-4 space-y-2.5">
          <h1>❌ État non partagé asynchrone</h1>
          <MyButtonState />
          <MyButtonState />
        </div>
        <div className="mt-6 flex justify-between">
          <Link href="/quickstart/step-4">
            <button className="px-4 py-2 text-white bg-red-500 rounded-full shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400">
              ← Précédent
            </button>
          </Link>
          <Link href="/quickstart/step-6">
            <button className="px-4 py-2 text-white bg-blue-500 rounded-full shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400">
              Suivant →
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
