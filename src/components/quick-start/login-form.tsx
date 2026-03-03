import React from "react";

export default function LoginForm() {
  return (
    <div className="p-6 bg-red-50 border border-red-300 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-red-800">Connexion</h2>
      <p className="mt-2 text-red-700">
        Veuillez entrer vos identifiants pour accéder à votre compte.
      </p>
      <form className="mt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-red-800">
            Email
          </label>
          <input
            type="email"
            className="mt-1 block w-full px-3 py-2 border border-red-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
            placeholder="Votre email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-red-800">
            Mot de passe
          </label>
          <input
            type="password"
            className="mt-1 block w-full px-3 py-2 border border-red-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
            placeholder="Votre mot de passe"
          />
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          Se connecter
        </button>
      </form>
    </div>
  );
}
