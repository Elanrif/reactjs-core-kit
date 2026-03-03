import React from "react";

/*
 * MyButton est un composant React qui affiche un bouton stylisé
 * il utilise des classes Tailwind CSS pour le style
 * ce composant est utilisé dans MyApp pour être affiché à l'écran
 */
export default function MyButton() {
  return (
    <button
      className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg
        shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2
        focus:ring-blue-400 focus:ring-opacity-75"
    >
      Cliqué ici
    </button>
  );
}
