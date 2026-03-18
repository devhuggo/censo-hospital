import { useEffect, useState } from 'react';
import api from '../api/client';

type FormSummary = {
  id: number;
  title: string;
};

type DailyPoint = {
  date: string;
  totalPatients: number;
};

export function DashboardPage() {
  const [forms, setForms] = useState<FormSummary[]>([]);
  const [selectedFormId, setSelectedFormId] = useState<number | null>(null);
  const [points, setPoints] = useState<DailyPoint[]>([]);

  useEffect(() => {
    api.get<FormSummary[]>('/forms').then((res) => {
      setForms(res.data);
      if (res.data.length > 0) {
        setSelectedFormId(res.data[0].id);
      }
    });
  }, []);

  useEffect(() => {
    if (!selectedFormId) return;
    api
      .get<DailyPoint[]>(`/forms/${selectedFormId}/dashboard/daily-patients`)
      .then((res) => setPoints(res.data));
  }, [selectedFormId]);

  const maxPatients = points.reduce((max, p) => Math.max(max, p.totalPatients), 0) || 1;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Dashboard de pacientes</h2>
        <select
          className="border border-slate-300 rounded-md text-sm px-2 py-1"
          value={selectedFormId ?? ''}
          onChange={(e) => setSelectedFormId(e.target.value ? Number(e.target.value) : null)}
        >
          {forms.map((f) => (
            <option key={f.id} value={f.id}>
              {f.title}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        {points.length === 0 ? (
          <p className="text-sm text-slate-500">
            Ainda não há respostas para este formulário no período padrão (últimos 30 dias).
          </p>
        ) : (
          <div className="space-y-4">
            <div className="flex items-end gap-2 h-56 border-b border-slate-100 pb-4">
              {points.map((p) => (
                <div key={p.date} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-6 rounded-t-md bg-primary-500"
                    style={{ height: `${(p.totalPatients / maxPatients) * 100}%` }}
                    title={`${p.totalPatients} pacientes em ${p.date}`}
                  />
                  <span className="mt-2 text-[10px] text-slate-500">
                    {new Date(p.date).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit'
                    })}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>Pontos diários de pacientes internados</span>
              <span>Máximo no período: {maxPatients}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

