import Link from "next/link";
import React from "react";

export default function QuickStartPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-500 via-indigo-600 to-blue-700 py-8 sm:py-12 md:py-16 lg:py-20 px-4 flex items-center justify-center">
      <div className="text-center p-6 sm:p-8 lg:p-12 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-blue-600 mb-4 sm:mb-6">
          Bienvenue !
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 leading-relaxed">
          Merci de visiter notre application tutoriel React. Nous sommes ravis
          de vous avoir ici. Explorez et apprenez les concepts fondamentaux de
          React etape par etape !
        </p>
        <Link href="/quickstart/step-1" className="inline-block">
          <button className="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white bg-linear-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400">
            Commencer →
          </button>
        </Link>
      </div>
    </div>
  );
}
