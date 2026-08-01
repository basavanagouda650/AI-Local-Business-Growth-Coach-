import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [content, setContent] = useState('');
  const token = localStorage.getItem('token');

  const load = async () => {
    const res = await axios.get(`${API}/reviews`, { headers: { Authorization: `Bearer ${token}` } });
    setReviews(res.data.reviews || []);
  };

  useEffect(() => { load(); }, [token]);

  const save = async (e) => {
    e.preventDefault();
    await axios.post(`${API}/reviews`, { content }, { headers: { Authorization: `Bearer ${token}` } });
    setContent('');
    load();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">AI Review Manager</h2>
      <form onSubmit={save} className="mt-6 space-y-4">
        <textarea className="min-h-32 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="Paste customer review here" value={content} onChange={(e) => setContent(e.target.value)} />
        <button className="rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Analyze Review</button>
      </form>
      <div className="mt-8 space-y-3">
        {reviews.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">{item.content}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
