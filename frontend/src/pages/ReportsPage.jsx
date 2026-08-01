import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API}/reports`, { headers: { Authorization: `Bearer ${token}` } }).then((res) => setReports(res.data.reports || []));
  }, [token]);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">Reports</h2>
      <div className="mt-6 space-y-4">
        {reports.map((report) => (
          <div key={report.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">AI Audit</p>
            <p className="mt-2 text-slate-300">{report.summary}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
