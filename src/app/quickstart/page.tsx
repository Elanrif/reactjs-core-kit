import Link from "next/link";
import React from "react";

export default function QuickStartPage() {
  return (
    <div className="bg-linear-to-r from-purple-500 to-indigo-500 py-20 flex items-center justify-center">
      <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Bienvenue !
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Merci de visiter notre application. Nous sommes ravis de vous avoir
          ici. Explorez et profitez !
        </p>
        <Link href={"/quickstart/step-1"}>
          {" "}
          <button
            className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700
         focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
          >
            Commencer
          </button>
        </Link>
      </div>
    </div>
  );
}
