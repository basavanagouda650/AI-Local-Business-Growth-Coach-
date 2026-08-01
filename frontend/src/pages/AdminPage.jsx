import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API}/admin`, { headers: { Authorization: `Bearer ${token}` } }).then((res) => setStats(res.data)).catch(() => setStats(null));
  }, [token]);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">Admin Dashboard</h2>
      {stats ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-slate-400">Registered Users</p><p className="text-2xl font-semibold">{stats.users}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-slate-400">Businesses</p><p className="text-2xl font-semibold">{stats.businesses}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-slate-400">Reports Generated</p><p className="text-2xl font-semibold">{stats.reports_generated}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-slate-400">AI Requests</p><p className="text-2xl font-semibold">{stats.ai_requests}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-slate-400">Competitors Tracked</p><p className="text-2xl font-semibold">{stats.analytics.competitors}</p></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"><p className="text-slate-400">Reviews Input</p><p className="text-2xl font-semibold">{stats.analytics.reviews}</p></div>
        </div>
      ) : <p className="mt-4 text-slate-400">Admin access requires the demo admin account.</p>}
    </motion.div>
  );
}
