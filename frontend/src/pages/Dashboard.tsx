import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="bg-white/95 backdrop-blur-sm border border-slate-200/70 shadow-xl shadow-slate-300/25 rounded-3xl overflow-hidden">
          <div className="px-8 pt-7 pb-4 border-b border-slate-100 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-green-600 font-semibold">
                {isAdmin ? 'Espace administrateur' : 'Espace utilisateur'}
              </p>
              <h1 className="mt-1 text-xl font-bold text-slate-800">
                Bonjour, {user?.name}
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Connecté avec le rôle&nbsp;
                <span className="font-medium text-slate-700">{user?.role}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors duration-200"
            >
              Déconnexion
            </button>
          </div>
          <div className="px-8 py-7 grid gap-6 md:grid-cols-2">
            {isAdmin ? (
              <>
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
                  <h2 className="text-sm font-semibold text-slate-800 mb-1.5">
                    Vue d&apos;ensemble administrateur
                  </h2>
                  <p className="text-xs text-slate-500 mb-3">
                    Utilisez ce tableau de bord pour accéder rapidement à la
                    gestion des appels d&apos;offres et des sociétés offrantes.
                  </p>
                  <a
                    href="/appels-offres"
                    className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-sm"
                  >
                    Accéder aux appels d&apos;offres
                  </a>
                </div>
                <div className="rounded-2xl border border-emerald-50 bg-emerald-50/60 p-5">
                  <h2 className="text-sm font-semibold text-emerald-800 mb-1.5">
                    Rappel
                  </h2>
                  <p className="text-xs text-emerald-700">
                    Ce compte dispose des droits administrateur. Gérez les
                    appels d&apos;offres avec attention : les modifications
                    impactent tous les utilisateurs de la plateforme.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
                  <h2 className="text-sm font-semibold text-slate-800 mb-1.5">
                    Votre profil
                  </h2>
                  <p className="text-xs text-slate-500">
                    Cet espace sera dédié à votre tableau de bord personnalisé
                    (données, statistiques, documents, etc.) selon votre rôle.
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-50 bg-emerald-50/60 p-5">
                  <h2 className="text-sm font-semibold text-emerald-800 mb-1.5">
                    Informations
                  </h2>
                  <p className="text-xs text-emerald-700">
                    Vous êtes bien connecté à AREPO. Si vous avez besoin d’accès
                    supplémentaires, merci de contacter l’administrateur de la
                    plateforme.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
