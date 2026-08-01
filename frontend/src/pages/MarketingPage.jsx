import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function MarketingPage() {
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState('instagram');
  const [report, setReport] = useState('');
  const token = localStorage.getItem('token');

  const generate = async (e) => {
    e.preventDefault();
    const res = await axios.post(`${API}/marketing`, { prompt, type }, { headers: { Authorization: `Bearer ${token}` } });
    setReport(res.data.report.content);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">AI Marketing Generator</h2>
      <form onSubmit={generate} className="mt-6 space-y-4">
        <select className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="instagram">Instagram Caption</option>
          <option value="facebook">Facebook Post</option>
          <option value="linkedin">LinkedIn Post</option>
          <option value="whatsapp">WhatsApp Promotion</option>
          <option value="festival">Festival Offer</option>
          <option value="google_ads">Google Ads Headline</option>
          <option value="email">Email Campaign</option>
        </select>
        <textarea className="min-h-32 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="Describe your campaign goal" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
        <button className="rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Generate Content</button>
      </form>
      {report && <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-slate-300">{report}</div>}
    </motion.div>
  );
}
