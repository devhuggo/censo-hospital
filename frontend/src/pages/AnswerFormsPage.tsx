import { useEffect, useState } from 'react';
import api from '../api/client';

type Question = {
  id: number;
  text: string;
};

type FormDetail = {
  id: number;
  title: string;
  wardName: string;
  questions: Question[];
};

export function AnswerFormsPage() {
  const [forms, setForms] = useState<FormDetail[]>([]);
  const [selectedForm, setSelectedForm] = useState<FormDetail | null>(null);
  const [patientsCount, setPatientsCount] = useState<number | ''>('');
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function loadForms() {
    const res = await api.get<FormDetail[]>('/forms');
    const detailed = await Promise.all(res.data.map((f) => api.get<FormDetail>(`/forms/${f.id}`)));
    setForms(detailed.map((r) => r.data));
  }

  useEffect(() => {
    loadForms();
  }, []);

  function openForm(form: FormDetail) {
    setSelectedForm(form);
    setPatientsCount('');
    setAnswers({});
  }

  function setAnswer(questionId: number, value: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedForm || patientsCount === '') return;
    setSubmitting(true);
    try {
      await api.post('/forms/responses', {
        formId: selectedForm.id,
        patientsCount: Number(patientsCount),
        answers: selectedForm.questions.map((q) => ({
          questionId: q.id,
          answerText: answers[q.id] ?? ''
        }))
      });
      setSelectedForm(null);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {!selectedForm ? (
        <>
          <h2 className="text-lg font-semibold">Formulários para responder</h2>
          {forms.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhum formulário disponível.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {forms.map((f) => (
                <button
                  key={f.id}
                  onClick={() => openForm(f)}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm text-left hover:border-primary-300 hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-slate-800">{f.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">Posto: {f.wardName}</p>
                  <p className="text-xs text-slate-400 mt-2">
                    {f.questions.length} perguntas • resposta diária
                  </p>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">{selectedForm.title}</h2>
              <p className="text-xs text-slate-500">Posto: {selectedForm.wardName}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedForm(null)}
              className="text-xs text-slate-500 hover:text-slate-700"
            >
              Voltar
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Quantidade de pacientes internados hoje
              </label>
              <input
                type="number"
                min={0}
                className="mt-1 block w-40 rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm"
                value={patientsCount}
                onChange={(e) => setPatientsCount(e.target.value === '' ? '' : Number(e.target.value))}
                required
              />
            </div>

            <div className="space-y-3">
              {selectedForm.questions.map((q, idx) => (
                <div key={q.id}>
                  <label className="block text-sm font-medium text-slate-700">
                    {idx + 1}. {q.text}
                  </label>
                  <textarea
                    className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm"
                    rows={2}
                    value={answers[q.id] ?? ''}
                    onChange={(e) => setAnswer(q.id, e.target.value)}
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center px-4 py-2 rounded-md text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
            >
              {submitting ? 'Enviando...' : 'Enviar resposta diária'}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

