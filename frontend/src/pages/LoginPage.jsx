import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function LoginPage({ setUser }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post(`${API}/login`, form);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-5xl flex-col gap-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-950/30">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">AI Local Business Growth Coach</p>
          <h2 className="mt-4 text-4xl font-semibold">Turn local insight into revenue growth.</h2>
          <p className="mt-4 text-slate-300">Bring your business profile, reviews, competitors, and marketing into one intelligent coaching workspace.</p>
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/70 p-8">
          <h3 className="text-2xl font-semibold">Welcome back</h3>
          <input className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="password" className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <button className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Login</button>
          <p className="text-sm text-slate-400">New here? <Link to="/register" className="text-cyan-400">Create an account</Link></p>
        </form>
      </div>
    </motion.div>
  );
}
