"use client";

export default function MyButtonClick() {
  function handleClick() {
    alert("Vous avez cliqué !");
  }

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 bg-green-500 text-white font-semibold
       rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400
       focus:ring-opacity-75"
    >
      Cliquez ici
    </button>
  );
}
