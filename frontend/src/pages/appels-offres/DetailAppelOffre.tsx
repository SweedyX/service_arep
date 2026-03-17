import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  createSociete,
  deleteAppelOffre,
  deleteSociete,
  fetchAppelOffre,
  updateAppelOffre,
  updateSociete,
  type AppelOffre,
  type AppelOffreForm,
  type SocieteForm,
} from '../../lib/api';

export default function DetailAppelOffre() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [ao, setAo] = useState<AppelOffre | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<AppelOffreForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [showAddSociete, setShowAddSociete] = useState(false);
  const [societeForm, setSocieteForm] = useState<SocieteForm>({ nom: '' });
  const [addingSociete, setAddingSociete] = useState(false);
  const [editingSocieteId, setEditingSocieteId] = useState<number | null>(null);
  const [editSocieteForm, setEditSocieteForm] = useState<SocieteForm | null>(null);
  const [deletingSocieteId, setDeletingSocieteId] = useState<number | null>(null);
  const [deleteConfirmAo, setDeleteConfirmAo] = useState(false);

  const load = useCallback(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    fetchAppelOffre(Number(id))
      .then(setAo)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => load(), [load]);

  useEffect(() => {
    if (ao && editing) {
      setForm({
        reference: ao.reference,
        titre: ao.titre,
        date_publication: ao.date_publication.slice(0, 10),
        estimation: ao.estimation != null ? Number(ao.estimation) : '',
      });
    } else {
      setForm(null);
    }
  }, [ao, editing]);

  function handleSaveAo(e: React.FormEvent) {
    e.preventDefault();
    if (!form || !ao) return;
    setSaving(true);
    updateAppelOffre(ao.id, form)
      .then((updated) => {
        setAo(updated);
        setEditing(false);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setSaving(false));
  }

  function handleDeleteAo() {
    if (!ao) return;
    deleteAppelOffre(ao.id)
      .then(() => navigate('/appels-offres', { replace: true }))
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'));
  }

  function handleAddSociete(e: React.FormEvent) {
    e.preventDefault();
    if (!id) return;
    setAddingSociete(true);
    createSociete(Number(id), societeForm)
      .then(() => {
        setSocieteForm({ nom: '' });
        setShowAddSociete(false);
        load();
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setAddingSociete(false));
  }

  function handleUpdateSociete(e: React.FormEvent) {
    e.preventDefault();
    if (editingSocieteId == null || !editSocieteForm) return;
    setSaving(true);
    updateSociete(editingSocieteId, editSocieteForm)
      .then(() => {
        setEditingSocieteId(null);
        setEditSocieteForm(null);
        load();
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setSaving(false));
  }

  function handleDeleteSociete(societeId: number) {
    setDeletingSocieteId(societeId);
    deleteSociete(societeId)
      .then(load)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setDeletingSocieteId(null));
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin h-8 w-8 border-2 border-green-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error && !ao) {
    return (
      <div>
        <p className="text-red-600">{error}</p>
        <Link to="/appels-offres" className="text-green-600 hover:underline mt-2 inline-block">Retour à la liste</Link>
      </div>
    );
  }

  if (!ao) return null;

  const societes = ao.societes ?? [];

  return (
    <div className="max-w-4xl mx-auto">
        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        <div className="flex items-center justify-between mb-6">
          <Link to="/appels-offres" className="text-sm text-slate-500 hover:text-slate-700">← Retour à la liste</Link>
        </div>

        {!editing ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">{ao.reference}</h1>
                <p className="text-slate-600 mt-1">{ao.titre}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="px-3 py-1.5 text-sm font-medium text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                >
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteConfirmAo(true)}
                  className="px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex flex-wrap gap-6 text-sm text-slate-500">
                <span>Date de publication : {new Date(ao.date_publication).toLocaleDateString('fr-FR')}</span>
                {ao.estimation != null && (
                  <span>Estimation : {Number(ao.estimation).toLocaleString('fr-FR')} DH</span>
                )}
              </div>
              <Link
                to={`/appels-offres/${ao.id}/resultat-prix-reference`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculer Prix de Référence
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSaveAo} className="bg-white rounded-xl border border-slate-200 p-6 mb-8 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">Modifier l&apos;appel d&apos;offres</h2>
            {form && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">N° AO</label>
                  <input
                    type="text"
                    required
                    value={form.reference}
                    onChange={(e) => setForm((f) => f ? { ...f, reference: e.target.value } : f)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Objet AO</label>
                  <input
                    type="text"
                    required
                    value={form.titre}
                    onChange={(e) => setForm((f) => f ? { ...f, titre: e.target.value } : f)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date de publication</label>
                  <input
                    type="date"
                    required
                    value={form.date_publication}
                    onChange={(e) => setForm((f) => f ? { ...f, date_publication: e.target.value } : f)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Estimation (DH)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Montant estimé"
                    value={form.estimation ?? ''}
                    onChange={(e) => setForm((f) => f ? { ...f, estimation: e.target.value ? Number(e.target.value) : '' } : f)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={saving} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium disabled:opacity-70">
                    {saving ? 'Enregistrement…' : 'Enregistrer'}
                  </button>
                  <button type="button" onClick={() => setEditing(false)} className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700">
                    Annuler
                  </button>
                </div>
              </>
            )}
          </form>
        )}

        {/* Delete AO confirmation */}
        {deleteConfirmAo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
              <p className="text-slate-700 font-medium">Supprimer cet appel d'offres et toutes les sociétés associées ?</p>
              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmAo(false);
                    handleDeleteAo();
                  }}
                  className="flex-1 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700"
                >
                  Oui, supprimer
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteConfirmAo(false)}
                  className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sociétés */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <h2 className="pl-3 text-lg font-semibold text-slate-800">Sociétés offrantes</h2>
            <button
              type="button"
              onClick={() => setShowAddSociete(true)}
              className="px-3 py-1.5 text-sm font-medium text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            >
              + Ajouter une société
            </button>
          </div>
          {societes.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">Aucune société. Ajoutez-en une.</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="text-left pl-20 text-xs font-semibold text-slate-600 uppercase px-4 py-3">Nom de la société</th>
                  <th className="text-left text-xs font-semibold text-slate-600 uppercase px-4 py-3">Offre réctifiée</th>
                  <th className="text-right pr-15 text-xs font-semibold text-slate-600 uppercase px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {societes.map((s) => (
                  <tr key={s.id} className="border-b border-slate-100">
                    <td className="px-4 py-3 text-sm text-slate-800">{s.nom}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {s.montant_offre != null ? `${Number(s.montant_offre).toLocaleString('fr-FR')} DH` : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {editingSocieteId === s.id ? null : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSocieteId(s.id);
                              setEditSocieteForm({
                                nom: s.nom,
                                montant_offre: s.montant_offre != null ? Number(s.montant_offre) : '',
                              });
                            }}
                            className="text-center text-sm text-green-600 hover:underline mr-2"
                          >
                            Modifier
                          </button>
                          <button
                            type="button"
                            onClick={() => window.confirm('Supprimer cette société ?') && handleDeleteSociete(s.id)}
                            disabled={deletingSocieteId === s.id}
                            className="text-center text-sm text-red-600 hover:underline disabled:opacity-50"
                          >
                            {deletingSocieteId === s.id ? '…' : 'Supprimer'}
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Inline edit société */}
        {editingSocieteId != null && editSocieteForm && (
          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <form onSubmit={handleUpdateSociete} className="grid grid-cols-2 gap-3 max-w-2xl">
              <input
                type="text"
                required
                placeholder="Nom"
                value={editSocieteForm.nom}
                onChange={(e) => setEditSocieteForm((f) => f ? { ...f, nom: e.target.value } : f)}
                className="px-3 py-2 rounded-lg border border-slate-200"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Montant offert"
                value={editSocieteForm.montant_offre ?? ''}
                onChange={(e) => setEditSocieteForm((f) => f ? { ...f, montant_offre: e.target.value ? Number(e.target.value) : undefined } : f)}
                className="px-3 py-2 rounded-lg border border-slate-200"
              />
              <div className="col-span-2 flex gap-2">
                <button type="submit" disabled={saving} className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm disabled:opacity-70">Enregistrer</button>
                <button type="button" onClick={() => { setEditingSocieteId(null); setEditSocieteForm(null); }} className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm">Annuler</button>
              </div>
            </form>
          </div>
        )}

        {/* Modal Add société */}
        {showAddSociete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Ajouter une société</h3>
              <form onSubmit={handleAddSociete} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Nom de la société"
                  value={societeForm.nom}
                  onChange={(e) => setSocieteForm((f) => ({ ...f, nom: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Offre réctifiée"
                  value={societeForm.montant_offre ?? ''}
                  onChange={(e) => setSocieteForm((f) => ({ ...f, montant_offre: e.target.value ? Number(e.target.value) : undefined }))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
                <div className="flex gap-2 pt-2">
                  <button type="submit" disabled={addingSociete} className="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm font-medium disabled:opacity-70">
                    {addingSociete ? 'Ajout…' : 'Ajouter'}
                  </button>
                  <button type="button" onClick={() => setShowAddSociete(false)} className="flex-1 py-2 border border-slate-200 rounded-lg text-sm font-medium">
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
    </div>
  );
}
