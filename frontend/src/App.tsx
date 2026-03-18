import { Route, Routes, Navigate } from 'react-router-dom';
import { AppLayout } from './components/Layout/AppLayout';
import { FormsListPage } from './pages/FormsListPage';
import { AnswerFormsPage } from './pages/AnswerFormsPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { useAuth } from './auth/AuthContext';

function PrivateRoute({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-sm text-slate-600">Verificando sessão...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/*"
        element={
          <PrivateRoute>
            <AppLayout>
              <Routes>
                <Route path="/" element={<Navigate to="/forms" />} />
                <Route path="/forms" element={<FormsListPage />} />
                <Route path="/answer" element={<AnswerFormsPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
              </Routes>
            </AppLayout>
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;

