import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CompetitorsPage() {
  const [competitors, setCompetitors] = useState([]);
  const [form, setForm] = useState({ name: '', rating: '', reviews: '', services: '', marketing: '' });
  const token = localStorage.getItem('token');

  const load = async () => {
    const res = await axios.get(`${API}/competitors`, { headers: { Authorization: `Bearer ${token}` } });
    setCompetitors(res.data.competitors || []);
  };

  useEffect(() => { load(); }, [token]);

  const save = async (e) => {
    e.preventDefault();
    await axios.post(`${API}/competitors`, form, { headers: { Authorization: `Bearer ${token}` } });
    setForm({ name: '', rating: '', reviews: '', services: '', marketing: '' });
    load();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">Competitor Analysis</h2>
      <form onSubmit={save} className="mt-6 grid gap-4 md:grid-cols-2">
        <input className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="Competitor Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="Rating" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
        <input className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="Reviews" value={form.reviews} onChange={(e) => setForm({ ...form, reviews: e.target.value })} />
        <input className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="Services" value={form.services} onChange={(e) => setForm({ ...form, services: e.target.value })} />
        <input className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 md:col-span-2" placeholder="Marketing" value={form.marketing} onChange={(e) => setForm({ ...form, marketing: e.target.value })} />
        <button className="md:col-span-2 rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Add Competitor</button>
      </form>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {competitors.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="mt-2 text-sm text-slate-400">Rating: {item.rating} • Reviews: {item.reviews}</p>
            <p className="mt-2 text-sm">Services: {item.services}</p>
            <p className="mt-1 text-sm">Marketing: {item.marketing}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
