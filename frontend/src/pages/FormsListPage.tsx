import { useEffect, useState } from 'react';
import api from '../api/client';

type FormSummary = {
  id: number;
  title: string;
  wardName: string;
};

type QuestionDraft = {
  id: number;
  text: string;
};

export function FormsListPage() {
  const [forms, setForms] = useState<FormSummary[]>([]);
  const [title, setTitle] = useState('');
  const [wardName, setWardName] = useState('');
  const [questions, setQuestions] = useState<QuestionDraft[]>([{ id: 1, text: '' }]);
  const [loading, setLoading] = useState(false);

  async function loadForms() {
    const res = await api.get<FormSummary[]>('/forms');
    setForms(res.data);
  }

  useEffect(() => {
    loadForms();
  }, []);

  function addQuestion() {
    setQuestions((prev) => [...prev, { id: prev.length + 1, text: '' }]);
  }

  function updateQuestion(id: number, text: string) {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, text } : q)));
  }

  async function handleCreateForm(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/forms', {
        title,
        wardName,
        questions: questions.filter((q) => q.text.trim().length > 0).map((q) => ({ text: q.text }))
      });
      setTitle('');
      setWardName('');
      setQuestions([{ id: 1, text: '' }]);
      await loadForms();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold mb-4">Criar novo formulário</h2>
        <form className="space-y-4" onSubmit={handleCreateForm}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Título</label>
              <input
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Posto / Enfermaria</label>
              <input
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm"
                value={wardName}
                onChange={(e) => setWardName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Perguntas</span>
              <button
                type="button"
                onClick={addQuestion}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-100"
              >
                Nova pergunta
              </button>
            </div>
            <div className="space-y-2">
              {questions.map((q, idx) => (
                <div key={q.id} className="flex gap-2 items-center">
                  <span className="text-xs text-slate-500 w-5">{idx + 1}.</span>
                  <input
                    className="flex-1 rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm"
                    value={q.text}
                    onChange={(e) => updateQuestion(q.id, e.target.value)}
                    placeholder="Pergunta aberta curta (ex: Quantos pacientes estão internados neste posto?)"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center px-4 py-2 rounded-md text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? 'Salvando...' : 'Salvar formulário'}
          </button>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Formulários criados</h2>
        {forms.length === 0 ? (
          <p className="text-sm text-slate-500">Nenhum formulário criado ainda.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {forms.map((f) => (
              <div
                key={f.id}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-semibold text-slate-800">{f.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">Posto: {f.wardName}</p>
                </div>
                <div className="mt-4 flex justify-end">
                  <span className="text-xs text-primary-600">Edição de formulário será estendida depois</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

