"use client";

import { useMemo, useState } from "react";

type Tache = {
  titre: string;
  montant: number;
  statut: "A faire" | "En attente" | "Validée";
};

const statutOptions: Tache["statut"][] = ["A faire", "En attente", "Validée"];

export default function Suivi() {
  const enfant = "Alice";
  const [periode, setPeriode] = useState<"Semaine" | "Mois">("Semaine");

  const [taches, setTaches] = useState<{
    Semaine: Tache[];
    Mois: Tache[];
  }>({
    Semaine: [
      { titre: "Faire ses devoirs", montant: 5, statut: "Validée" },
      { titre: "Ranger sa chambre", montant: 3, statut: "En attente" },
      { titre: "Aider aux courses", montant: 2, statut: "A faire" },
    ],
    Mois: [
      { titre: "Lire un livre", montant: 4, statut: "Validée" },
      { titre: "Sortir le chien", montant: 1, statut: "A faire" },
      { titre: "Jardinage en famille", montant: 6, statut: "En attente" },
    ],
  });

  const selectedTaches = periode === "Semaine" ? taches.Semaine : [...taches.Semaine, ...taches.Mois];

  const montantTotal = useMemo(
    () => selectedTaches.reduce((total, tache) => total + tache.montant, 0),
    [selectedTaches]
  );

  const montantGagne = useMemo(
    () => selectedTaches.filter((tache) => tache.statut === "Validée").reduce((total, tache) => total + tache.montant, 0),
    [selectedTaches]
  );

  const progression = montantTotal ? (montantGagne / montantTotal) * 100 : 0;

  const getStatutClasses = (statut: Tache["statut"]) => {
    switch (statut) {
      case "Validée":
        return "text-emerald-700 bg-emerald-100 border-emerald-200";
      case "En attente":
        return "text-amber-700 bg-amber-100 border-amber-200";
      case "A faire":
      default:
        return "text-slate-700 bg-slate-100 border-slate-200";
    }
  };

  const handleStatutChange = (index: number, statut: Tache["statut"]) => {
    setTaches((prev) => ({
      ...prev,
      [periode]: prev[periode].map((tache, i) => (i === index ? { ...tache, statut } : tache)),
    }));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-sky-50 to-indigo-50 p-4">
      <div className="mx-auto max-w-5xl space-y-5">
        <header className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-sky-600">Application familiale</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Suivi des tâches de {enfant}</h1>
              <p className="mt-2 text-slate-600">
                Choisis la période et valide les tâches pour faire monter le montant gagné.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-900 px-5 py-4 text-white shadow-lg">
              <p className="text-sm text-slate-300">Montant gagné</p>
              <p className="mt-2 text-3xl font-semibold">{montantGagne} €</p>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Période</p>
            <div className="mt-3 flex gap-3">
              {(["Semaine", "Mois"] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setPeriode(option)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    periode === option
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Progression</p>
            <div className="mt-3">
              <div className="w-full bg-slate-200 rounded-full h-4">
                <div
                  className="bg-slate-900 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${progression}%` }}
                ></div>
              </div>
              <p className="mt-2 text-center text-sm font-semibold text-slate-900">{progression.toFixed(0)}%</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Tâches {periode.toLowerCase()}</h2>
              <p className="text-sm text-slate-600">Affiche uniquement les tâches de la période sélectionnée.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
              <span className="font-semibold">{progression.toFixed(0)}%</span>
              complété
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {selectedTaches.map((tache, index) => (
              <article key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="mb-3">
                  <p className="text-sm font-semibold text-slate-900">{tache.montant} €</p>
                  <p className="mt-1 text-sm text-slate-600">{tache.titre}</p>
                </div>
                <div className="rounded-3xl bg-white p-3 shadow-sm">
                  <select
                    value={tache.statut}
                    onChange={(event) => handleStatutChange(index, event.target.value as Tache["statut"])}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  >
                    {statutOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}