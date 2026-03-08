import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AppelOffreForm } from '../../lib/api';
import { createAppelOffre } from '../../lib/api';

export default function NouveauAppelOffre() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<AppelOffreForm>({
    reference: '',
    titre: '',
    date_publication: new Date().toISOString().slice(0, 10),
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    createAppelOffre(form)
      .then((ao) => navigate(`/appels-offres/${ao.id}`, { replace: true }))
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setSubmitting(false));
  }

  return (
    <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Nouvel appel d&apos;offres</h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">N° AO :</label>
            <input
              type="text"
              required
              value={form.reference}
              onChange={(e) => setForm((f) => ({ ...f, reference: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Objet AO :</label>
            <input
              type="text"
              required
              value={form.titre}
              onChange={(e) => setForm((f) => ({ ...f, titre: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Date d&apos;ouverture des plis :</label>
            <input
              type="date"
              required
              value={form.date_publication}
              onChange={(e) => setForm((f) => ({ ...f, date_publication: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2.5 rounded-lg bg-green-600 text-white font-medium text-sm hover:bg-green-700 disabled:opacity-70 transition-colors"
            >
              {submitting ? 'Création…' : 'Créer l\'appel d\'offres'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/appels-offres')}
              className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
    </div>
  );
}
