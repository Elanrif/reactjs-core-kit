import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-r from-blue-500 to-purple-600 font-sans">
      <main className="flex flex-col items-center justify-center w-full max-w-4xl p-8 bg-white rounded-lg shadow-lg">
        <Image
          className="mb-6"
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={24}
          priority
        />
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          Bienvenue dans notre application React !
        </h1>
        <p className="text-lg text-gray-600 mb-8 text-center">
          Explorez les fonctionnalités de notre application. Ce tutoriel est
          conçu pour vous aider à maîtriser les bases de React et à construire
          des interfaces utilisateur interactives et performantes.
        </p>
        <div className="flex gap-6">
          <a
            href="/quickstart/step-1"
            className="px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded-full shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Démarrer le tutoriel
          </a>
          <a
            href="/think-like-react"
            className="px-6 py-3 text-lg font-medium text-white bg-purple-600 rounded-full shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            Explorer le catalogue
          </a>
        </div>
      </main>
    </div>
  );
}
