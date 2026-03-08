import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { AppelOffre } from '../../lib/api';
import { fetchAppelsOffres } from '../../lib/api';

export default function ListeAppelsOffres() {
  const [appels, setAppels] = useState<AppelOffre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAppelsOffres()
      .then(setAppels)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin h-8 w-8 border-2 border-green-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Etude d'Offres Financières</h1>
        {appels.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
            Aucun appel d&apos;offres. Ajoutez-en un depuis le menu.
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="text-center text-xs font-semibold text-slate-600 uppercase tracking-wider px-4 py-3">N° AO</th>
                  <th className="text-center text-xs font-semibold text-slate-600 uppercase tracking-wider px-4 py-3">Objet AO</th>
                  <th className="text-center text-xs font-semibold text-slate-600 uppercase tracking-wider px-4 py-3">Date de publication</th>
                  <th className="text-center text-xs font-semibold text-slate-600 uppercase tracking-wider px-4 py-3">Estimation</th>
                  <th className="text-center text-xs font-semibold text-slate-600 uppercase tracking-wider px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appels.map((ao) => (
                  <tr key={ao.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-slate-800">{ao.reference}</td>
                    <td className="px-4 py-3 text-sm text-slate-700">{ao.titre}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{new Date(ao.date_publication).toLocaleDateString('fr-FR')}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 text-right">
                      {ao.estimation != null ? `${Number(ao.estimation).toLocaleString('fr-FR')} DH` : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/appels-offres/${ao.id}`}
                        className="text-sm font-medium text-green-600 hover:text-green-700"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
  );
}
