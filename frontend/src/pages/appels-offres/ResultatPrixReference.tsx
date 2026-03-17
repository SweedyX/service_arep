import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchAppelOffre, type AppelOffre } from '../../lib/api';

export default function ResultatPrixReference() {
  const { id } = useParams<{ id: string }>();
  const [ao, setAo] = useState<AppelOffre | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !ao) {
    return (
      <div className="max-w-4xl mx-auto">
        <p className="text-red-600">{error || 'Appel d\'offres non trouvé'}</p>
        <Link to={`/appels-offres/${id}`} className="text-blue-600 hover:underline mt-2 inline-block">Retour à l'appel d'offres</Link>
      </div>
    );
  }

  const societes = ao.societes ?? [];
  const estimation = ao.estimation != null ? Number(ao.estimation) : 0;
  
  // Calculate Prix de Référence
  const validSocietes = societes.filter(s => s.montant_offre != null);
  const sumMontants = validSocietes.reduce((sum, s) => sum + Number(s.montant_offre), 0);
  const countSocietes = validSocietes.length;
  
  let PR = 0;
  if (countSocietes > 0) {
    const moyenneOffres = sumMontants / countSocietes;
    PR = (estimation + moyenneOffres) / 2;
  }

  // Calculate variances and sort
  const results = societes.map(societe => {
    let ecartDh: number | null = null;
    let ecartPercent: number | null = null;
    
    if (societe.montant_offre != null && PR > 0) {
      const montant = Number(societe.montant_offre);
      ecartDh = montant - PR;
      ecartPercent = (ecartDh / PR) * 100;
    }
    
    return {
      ...societe,
      ecartDh,
      ecartPercent,
      // For sorting, if no montant_offre, put it at the end
      absEcart: ecartDh !== null ? Math.abs(ecartDh) : Infinity
    };
  });

  // Sort by closest to PR (smallest absolute difference)
  const sortedSocietes = results.sort((a, b) => a.absEcart - b.absEcart);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Link to={`/appels-offres/${id}`} className="text-sm text-slate-500 hover:text-slate-700 border border-slate-200 bg-white px-3 py-1.5 rounded-lg shadow-sm font-medium transition-colors hover:bg-slate-50">
          ← Retour à l'appel d'offres
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl shadow-md">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Classement - Prix de Référence</h1>
            </div>
            <p className="text-slate-600 mt-2 flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium bg-slate-100 text-slate-800">
                {ao.reference}
              </span>
              <span className="text-slate-400">•</span>
              <span>{ao.titre}</span>
            </p>
          </div>
          
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 min-w-[280px]">
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Prix de Référence (PR)</div>
            <div className="text-3xl font-bold text-slate-800 flex items-baseline gap-1">
              {PR > 0 ? PR.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0,00'}
              <span className="text-lg font-medium text-slate-500 shrink-0">DH</span>
            </div>
            <div className="mt-3 text-xs text-slate-500 space-y-1">
              <div className="flex justify-between">
                <span>Estimation:</span>
                <span className="font-medium text-slate-700">{estimation.toLocaleString('fr-FR')} DH</span>
              </div>
              <div className="flex justify-between">
                <span>Moyenne des offres ({countSocietes}):</span>
                <span className="font-medium text-slate-700">{countSocietes > 0 ? (sumMontants / countSocietes).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0'} DH</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-slate-200 bg-white">
          <h2 className="text-lg font-bold text-slate-800">Résultats du classement</h2>
          <p className="text-sm text-slate-500 mt-1">Les sociétés sont classées de la plus proche à la plus éloignée du Prix de Référence.</p>
        </div>
        
        {sortedSocietes.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <p className="text-lg font-medium text-slate-800">Aucune société offrante</p>
            <p className="text-slate-500 mt-1">Ajoutez des sociétés à cet appel d'offres pour voir le classement.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-xs uppercase text-slate-500 font-bold tracking-wider">
                  <th className="px-6 py-4 w-24 text-center">Rang</th>
                  <th className="px-6 py-4">Nom de la société</th>
                  <th className="px-6 py-4 text-right">Offre rectifiée</th>
                  <th className="px-6 py-4 text-right">Écart au PR (DH)</th>
                  <th className="px-6 py-4 text-right w-32">Écart en %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedSocietes.map((societe, index) => {
                  const hasAmount = societe.montant_offre != null;
                  const isPositiveDh = societe.ecartDh != null && societe.ecartDh > 0;
                  const isNegativeDh = societe.ecartDh != null && societe.ecartDh < 0;
                  
                  return (
                    <tr key={societe.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4 text-center">
                        {index === 0 && hasAmount ? (
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-white font-bold shadow-sm ring-4 ring-amber-50">
                            1
                          </div>
                        ) : index === 1 && hasAmount ? (
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 text-white font-bold shadow-sm ring-4 ring-slate-50">
                            2
                          </div>
                        ) : index === 2 && hasAmount ? (
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-orange-300 to-orange-500 text-white font-bold shadow-sm ring-4 ring-orange-50">
                            3
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-medium">
                            {hasAmount ? index + 1 : '-'}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {societe.nom}
                        {index === 0 && hasAmount && (
                          <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 opacity-0 group-hover:opacity-100 transition-opacity">
                            Meilleure offre
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-slate-700">
                        {hasAmount 
                          ? <>{Number(societe.montant_offre).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-slate-400 text-sm ml-1">DH</span></>
                          : <span className="text-slate-400 italic">Non renseigné</span>
                        }
                      </td>
                      <td className="px-6 py-4 text-right font-medium">
                        {societe.ecartDh != null ? (
                          <span className={isPositiveDh ? 'text-rose-600' : isNegativeDh ? 'text-emerald-600' : 'text-slate-600'}>
                            {societe.ecartDh > 0 ? '+' : ''}
                            {societe.ecartDh.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            <span className="text-sm ml-1 opacity-70">DH</span>
                          </span>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right font-medium">
                        {societe.ecartPercent != null ? (
                          <div className="flex items-center justify-end gap-1.5">
                            {isPositiveDh ? (
                              <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                            ) : isNegativeDh ? (
                              <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>
                            ) : null}
                            <span className={isPositiveDh ? 'text-rose-600' : isNegativeDh ? 'text-emerald-600' : 'text-slate-600'}>
                              {societe.ecartPercent > 0 ? '+' : ''}
                              {societe.ecartPercent.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
