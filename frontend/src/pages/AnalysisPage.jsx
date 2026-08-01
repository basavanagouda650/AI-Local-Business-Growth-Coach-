import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AnalysisPage() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const analyze = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/analyze`, { business_name: 'Demo Cafe', category: 'Restaurant', description: 'Family owned cafe with local delivery' }, { headers: { Authorization: `Bearer ${token}` } });
      setResult(res.data.audit);
    } catch (err) {
      setResult({ summary: 'Analysis unavailable. Ensure the backend is running and the Gemini key is configured.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">AI Business Analysis</h2>
      <p className="mt-2 text-slate-400">Send your business profile to the AI coach to receive structured growth recommendations.</p>
      <button onClick={analyze} className="mt-6 rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Analyze Business</button>
      {loading && <p className="mt-4 text-cyan-300">Generating insights...</p>}
      {result && (
        <div className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          {Object.entries(result).map(([key, value]) => (
            <div key={key}>
              <h3 className="capitalize text-lg font-semibold">{key.replace(/_/g, ' ')}</h3>
              <p className="mt-1 text-slate-400">{value}</p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
