import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { isLoggedIn } from './lib/api';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ExercisePage from './components/ExercisePage';
import DietPage from './components/DietPage';
import FoodRecognition from './components/FoodRecognition';
import LoginPage from './components/LoginPage';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const [checking, setChecking] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(isLoggedIn());
    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (!loggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/*"
        element={
          <AuthGuard>
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/exercise" element={<ExercisePage />} />
                <Route path="/diet" element={<DietPage />} />
                <Route path="/recognition" element={<FoodRecognition />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </AuthGuard>
        }
      />
    </Routes>
  );
}
