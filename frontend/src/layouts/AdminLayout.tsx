import { FileText, LogOut, PlusCircle } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen flex bg-transparent">
      <aside className="w-64 bg-white/95 backdrop-blur-sm border-r border-slate-200/80 flex flex-col shrink-0 shadow-sm">
        <div className="p-5 border-b border-slate-100">
          <h1 className="text-lg font-bold text-slate-800 tracking-tight">AREPO</h1>
          <p className="text-xs text-slate-500 mt-0.5">Oriental · Maroc</p>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          <NavLink
            to="/appels-offres"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 py-2.5 pr-3 rounded-xl text-sm font-medium transition-all duration-200 relative overflow-hidden ${
                isActive
                  ? 'pl-4 bg-[#E6F7ED] text-[#008B4B] shadow-sm shadow-green-900/5'
                  : 'pl-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-[#008B4B]"
                    aria-hidden
                  />
                )}
                <FileText className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#008B4B]' : 'text-inherit'}`} />
                Consulter les appels d'offres
              </>
            )}
          </NavLink>
          <NavLink
            to="/appels-offres/nouveau"
            className={({ isActive }) =>
              `flex items-center gap-3 py-2.5 pr-3 rounded-xl text-sm font-medium transition-all duration-200 relative overflow-hidden ${
                isActive
                  ? 'pl-4 bg-[#E6F7ED] text-[#008B4B] shadow-sm shadow-green-900/5'
                  : 'pl-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-[#008B4B]"
                    aria-hidden
                  />
                )}
                <PlusCircle className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#008B4B]' : 'text-inherit'}`} />
                Ajouter un appel d'offres
              </>
            )}
          </NavLink>
        </nav>
        <div className="p-3 border-t border-slate-100">
          <div className="px-3 py-2 text-xs text-slate-500 truncate">{user?.name}</div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-200"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Déconnexion
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto bg-transparent flex flex-col">
        <div className="flex justify-end items-start pt-6 pr-8 pb-0 shrink-0">
          <div className="flex items-center justify-center p-2 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200/60 shadow-md">
            <img
              src="/images/o.png"
              alt="AREPO"
              className="h-14 w-auto object-contain"
            />
          </div>
        </div>
        <div className="p-8 pt-4 min-h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
