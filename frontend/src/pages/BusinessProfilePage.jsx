import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const initialState = {
  business_name: '', category: '', description: '', phone: '', email: '', website: '', address: '', city: '', state: '', country: '', google_business_link: '', facebook: '', instagram: '', working_hours: ''
};

export default function BusinessProfilePage() {
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  const save = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/business`, form, { headers: { Authorization: `Bearer ${token}` } });
      setMessage('Business profile saved successfully.');
      setForm(initialState);
    } catch (err) {
      setMessage('Unable to save profile.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">Business Profile</h2>
      <p className="mt-2 text-slate-400">Capture your core business information for AI analysis and local growth planning.</p>
      {message && <p className="mt-4 text-sm text-emerald-400">{message}</p>}
      <form onSubmit={save} className="mt-6 grid gap-4 md:grid-cols-2">
        {Object.entries(form).map(([key, value]) => (
          <input key={key} className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder={key.replace(/_/g, ' ')} value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        ))}
        <div className="md:col-span-2">
          <button className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Save Business Profile</button>
        </div>
      </form>
    </motion.div>
  );
}
