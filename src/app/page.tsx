import Image from "next/image";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: "🚀",
    title: "Tutoriel interactif",
    description: "Apprenez React etape par etape avec des exemples pratiques.",
  },
  {
    icon: "⚛️",
    title: "Pensez comme React",
    description: "Decouvrez les principes fondamentaux de la pensee reactive.",
  },
  {
    icon: "💡",
    title: "Concepts avances",
    description: "Maitrisez les hooks, l'etat et les patterns avances.",
  },
  {
    icon: "🎨",
    title: "Interface moderne",
    description: "Construisez des interfaces elegantes avec Tailwind CSS.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-blue-400 to-purple-600 rounded-lg flex items-center justify-center font-bold text-lg sm:text-xl">
            ⚛️
          </div>
          <h1 className="text-xl sm:text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            React Core Kit
          </h1>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-16 sm:mb-20 lg:mb-24">
          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                Decouvrez la puissance de
                <span className="block bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  React
                </span>
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-lg">
                Un tutoriel interactif complet pour maitriser React. Apprenez
                les concepts fondamentaux et avances a travers des exemples
                pratiques et des explications claires.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 sm:pt-6">
              <a
                href="/quickstart/step-1"
                className="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white bg-linear-to-r from-blue-500 to-blue-600 rounded-lg hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 text-center"
              >
                Demarrer le tutoriel →
              </a>
              <a
                href="/think-like-react"
                className="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-purple-500 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
              >
                Explorer le catalogue
              </a>
            </div>
          </div>

          {/* Right Column - Illustration */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-linear-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 flex items-center justify-center h-full min-h-96">
                <Image
                  src="/next.svg"
                  alt="React"
                  width={200}
                  height={200}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <section className="mt-16 sm:mt-20 lg:mt-24">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">
            Pourquoi choisir notre tutoriel ?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 sm:p-8 hover:border-purple-500/50 transition-all duration-300 hover:bg-gray-700/50"
              >
                <div className="relative space-y-3 sm:space-y-4">
                  <div className="text-3xl sm:text-4xl">{feature.icon}</div>
                  <h4 className="text-base sm:text-lg font-bold text-white">
                    {feature.title}
                  </h4>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="mt-16 sm:mt-20 lg:mt-24 grid sm:grid-cols-3 gap-6 sm:gap-8">
          {[
            { value: "6+", label: "Etapes du tutoriel" },
            { value: "50+", label: "Exemples de code" },
            { value: "100%", label: "Tutoriel gratuit" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </p>
              <p className="text-sm sm:text-base text-gray-400">{stat.label}</p>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 sm:mt-20 lg:mt-24 pt-12 sm:pt-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto pb-8 sm:pb-12 text-center">
          <p className="text-sm sm:text-base text-gray-400">
            © 2024 React Core Kit. Construire des applications React modernes et
            performantes.
          </p>
        </div>
      </footer>
    </div>
  );
}
