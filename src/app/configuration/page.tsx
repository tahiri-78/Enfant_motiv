export default function Configuration() {
  // Données fictives
  const enfant = "Alice";
  const periode = "Semaine";

  const taches = [
    { nom: "Faire ses devoirs", montant: 5 },
    { nom: "Ranger sa chambre", montant: 3 },
    { nom: "Aider aux courses", montant: 2 },
    { nom: "Lire un livre", montant: 4 },
    { nom: "Sortir le chien", montant: 1 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Configuration des Tâches - {enfant}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg">
            <label className="block text-sm font-medium text-blue-800 mb-2">Prénom de l’enfant</label>
            <input
              type="text"
              value={enfant}
              className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              readOnly
            />
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <label className="block text-sm font-medium text-green-800 mb-2">Type de période</label>
            <select
              value={periode}
              className="w-full px-3 py-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled
            >
              <option value="Semaine">Semaine</option>
              <option value="Mois">Mois</option>
            </select>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Liste des Tâches</h2>
          <div className="space-y-4">
            {taches.map((tache, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la tâche</label>
                    <input
                      type="text"
                      value={tache.nom}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Montant (€)</label>
                    <input
                      type="number"
                      value={tache.montant}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                  </div>
                </div>
                <button className="ml-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-300">
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-300">
            Ajouter une Tâche
          </button>
        </div>
      </div>
    </div>
  );
}