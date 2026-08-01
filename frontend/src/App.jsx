import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import BusinessProfilePage from './pages/BusinessProfilePage';
import AnalysisPage from './pages/AnalysisPage';
import CompetitorsPage from './pages/CompetitorsPage';
import ReviewsPage from './pages/ReviewsPage';
import MarketingPage from './pages/MarketingPage';
import ChatPage from './pages/ChatPage';
import ReportsPage from './pages/ReportsPage';
import AdminPage from './pages/AdminPage';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.get(`${API}/profile`, { headers: { Authorization: `Bearer ${token}` } }).then((res) => setUser(res.data.user)).catch(() => localStorage.removeItem('token'));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <div className={theme === 'dark' ? 'min-h-screen bg-slate-950 text-slate-100' : 'min-h-screen bg-slate-50 text-slate-900'}>
      <div className="flex min-h-screen flex-col md:flex-row">
        <aside className="w-full md:w-72 border-b md:border-b-0 md:border-r border-slate-800/80 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">AI Growth Coach</h1>
            <p className="text-sm text-slate-400">Local business growth, simplified</p>
          </div>
          <nav className="space-y-2">
            {['Dashboard', 'Business Profile', 'AI Analysis', 'Competitors', 'Reviews', 'Marketing', 'Chat Coach', 'Reports', 'Admin'].map((item) => {
              const routes = {
                Dashboard: '/dashboard',
                'Business Profile': '/business-profile',
                'AI Analysis': '/analysis',
                Competitors: '/competitors',
                Reviews: '/reviews',
                Marketing: '/marketing',
                'Chat Coach': '/chat',
                Reports: '/reports',
                Admin: '/admin',
              };
              return (
                <Link key={item} to={routes[item]} className="block rounded-xl border border-slate-800 bg-slate-800/60 px-4 py-3 text-sm transition hover:bg-slate-700">
                  {item}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4">
            <p className="text-sm font-medium">Premium launch-ready demo</p>
            <p className="mt-2 text-xs text-slate-400">Built for Google Student Ambassador showcase and live coaching sessions.</p>
          </div>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="mt-6 w-full rounded-xl border border-slate-700 px-4 py-2 text-sm">Toggle {theme === 'dark' ? 'Light' : 'Dark'} Mode</button>
          {user && <button onClick={logout} className="mt-3 w-full rounded-xl bg-rose-500 px-4 py-2 text-sm">Logout</button>}
        </aside>
        <main className="flex-1 p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage setUser={setUser} />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/business-profile" element={<ProtectedRoute><BusinessProfilePage /></ProtectedRoute>} />
            <Route path="/analysis" element={<ProtectedRoute><AnalysisPage /></ProtectedRoute>} />
            <Route path="/competitors" element={<ProtectedRoute><CompetitorsPage /></ProtectedRoute>} />
            <Route path="/reviews" element={<ProtectedRoute><ReviewsPage /></ProtectedRoute>} />
            <Route path="/marketing" element={<ProtectedRoute><MarketingPage /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
