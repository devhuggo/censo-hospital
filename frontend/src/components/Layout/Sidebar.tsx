import { NavLink } from 'react-router-dom';

const navLinkClasses =
  'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-100';

export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
      <div className="px-4 py-4 border-b border-slate-200">
        <h1 className="text-lg font-semibold text-primary-700">Censo Hospitalar</h1>
        <p className="text-xs text-slate-500">Monitoramento diário de pacientes</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        <NavLink
          to="/forms"
          className={({ isActive }) =>
            `${navLinkClasses} ${isActive ? 'bg-primary-100 text-primary-700' : 'text-slate-700'}`
          }
        >
          Formulários criados
        </NavLink>
        <NavLink
          to="/answer"
          className={({ isActive }) =>
            `${navLinkClasses} ${isActive ? 'bg-primary-100 text-primary-700' : 'text-slate-700'}`
          }
        >
          Responder formulários
        </NavLink>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${navLinkClasses} ${isActive ? 'bg-primary-100 text-primary-700' : 'text-slate-700'}`
          }
        >
          Dashboard
        </NavLink>
      </nav>
    </aside>
  );
}

