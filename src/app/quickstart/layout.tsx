export default function QuickStartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
          className="bg-linear-to-r min-h-screen from-blue-50 to-blue-100 text-slate-800 flex flex-col items-center
         justify-center space-y-8 p-6"
        >
          <h1 className="text-4xl text-blue-900 font-extrabold tracking-wide drop-shadow-md">
            Quick Start
          </h1>
          <p className="text-lg text-blue-700 max-w-xl text-center">
            Bienvenue dans le guide de démarrage rapide. Suivez les étapes
            ci-dessous pour explorer les fonctionnalités de notre application.
          </p>
          <div className="w-full flex justify-center max-w-4xl py-16 bg-white rounded-lg shadow-lg p-6">
            {children}
          </div>
        </div>
  );
}
