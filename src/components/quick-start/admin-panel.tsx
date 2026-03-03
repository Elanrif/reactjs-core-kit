import React from "react";

export default function AdminPanel() {
  return (
    <div className="p-6 bg-green-50 border border-green-300 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-green-800">
        Panneau d&apos;administration
      </h2>
      <p className="mt-2 text-green-700">
        Bienvenue dans le panneau d&apos;administration. Gérez vos paramètres et vos
        données ici.
      </p>
      <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400">
        Accéder aux paramètres
      </button>
    </div>
  );
}
