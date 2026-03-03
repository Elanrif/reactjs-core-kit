"use client";

import Link from "next/link";

export default function BackHome() {
  return (
    <Link
          href="/"
          className="w-12 h-12 bg-white
         text-black flex items-center justify-center rounded-full
          shadow-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Retour à l'accueil"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </Link>
  )
}
