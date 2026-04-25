import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Bienvenue sur Suivi de Tâches pour Enfants</h1>
        <p className="text-gray-600 mb-8">Une application simple et intuitive pour aider les enfants à organiser et suivre leurs tâches quotidiennes de manière ludique.</p>
        <div className="space-y-4">
          <Link href="/suivi" className="block w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
            Accéder au Suivi des Tâches
          </Link>
          <Link href="/configuration" className="block w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
            Configuration
          </Link>
        </div>
      </div>
    </div>
  );
}
