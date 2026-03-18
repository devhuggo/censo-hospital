import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <header className="h-14 border-b border-slate-200 bg-white flex items-center px-6 justify-between">
          <div className="text-sm text-slate-600">Rotina diária de censo hospitalar</div>
        </header>
        <div className="flex-1 p-6">{children}</div>
      </main>
    </div>
  );
}

