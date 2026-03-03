"use client";

import { useState } from "react";

export default function MyButtonState() {
  /*
   * count est une variable d'état, qui contient le nombre de fois que le bouton a été cliqué
   * setCount est une fonction, qui permet de mettre à jour la variable d'état count
   * useState(0) initialise la variable d'état count à 0
   */
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 bg-purple-500 text-white font-semibold rounded-lg shadow-md
       hover:bg-purple-600 focus:outline-none focus:ring-2
       focus:ring-purple-400 focus:ring-opacity-75"
    >
      Cliqué {count} fois
    </button>
  );
}
