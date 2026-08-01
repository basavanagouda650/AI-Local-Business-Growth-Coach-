import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend);
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function DashboardPage() {
  const [businesses, setBusinesses] = useState([]);
  const [audits, setAudits] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };
    axios.get(`${API}/business`, { headers }).then((res) => setBusinesses(res.data.businesses || []) );
    axios.get(`${API}/reports`, { headers }).then((res) => setAudits(res.data.reports || []) );
  }, [token]);

  const scoreCards = [
    { label: 'Business Health', value: '91', color: 'from-cyan-500 to-blue-500' },
    { label: 'SEO Score', value: '88', color: 'from-fuchsia-500 to-violet-500' },
    { label: 'Review Score', value: '84', color: 'from-emerald-500 to-lime-500' },
    { label: 'Social Score', value: '79', color: 'from-amber-500 to-orange-500' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Executive overview</p>
            <h2 className="text-3xl font-semibold">Your growth cockpit is ready.</h2>
            <p className="mt-2 text-slate-400">Track your local presence, AI insights, reviews, and campaigns from one place.</p>
          </div>
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">Overall Growth Score: 86/100</div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {scoreCards.map((card) => (
          <div key={card.label} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
            <div className={`h-2 w-20 rounded-full bg-gradient-to-r ${card.color}`} />
            <p className="mt-4 text-slate-400">{card.label}</p>
            <p className="text-3xl font-semibold">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <h3 className="mb-4 text-xl font-semibold">Monthly Growth</h3>
          <Line data={{ labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'Revenue', data: [8, 12, 15, 14, 19, 24], borderColor: '#22d3ee', backgroundColor: 'rgba(34,211,238,0.2)' }] }} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <h3 className="mb-4 text-xl font-semibold">Customer Reviews</h3>
          <Doughnut data={{ labels: ['Positive', 'Neutral', 'Needs Work'], datasets: [{ data: [68, 17, 15], backgroundColor: ['#22d3ee', '#8b5cf6', '#f59e0b'] }] }} options={{ responsive: true }} />
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
        <h3 className="mb-4 text-xl font-semibold">Business Snapshot</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-800/60 p-4">
            <p className="text-slate-400">Registered Businesses</p>
            <p className="text-2xl font-semibold">{businesses.length}</p>
          </div>
          <div className="rounded-2xl bg-slate-800/60 p-4">
            <p className="text-slate-400">AI Audits</p>
            <p className="text-2xl font-semibold">{audits.length}</p>
          </div>
          <div className="rounded-2xl bg-slate-800/60 p-4">
            <p className="text-slate-400">Demo Readiness</p>
            <p className="text-2xl font-semibold">100%</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
