import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const token = localStorage.getItem('token');

  const load = async () => {
    const res = await axios.get(`${API}/chat`, { headers: { Authorization: `Bearer ${token}` } });
    setMessages(res.data.history || []);
  };

  useEffect(() => { load(); }, [token]);

  const send = async (e) => {
    e.preventDefault();
    const res = await axios.post(`${API}/chat`, { message: input }, { headers: { Authorization: `Bearer ${token}` } });
    setMessages((prev) => [...prev, { role: 'user', content: input }, { role: 'assistant', content: res.data.reply }]);
    setInput('');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <h2 className="text-3xl font-semibold">AI Chat Coach</h2>
      <p className="mt-2 text-slate-400">Ask for sales ideas, local SEO help, or growth strategies.</p>
      <div className="mt-6 space-y-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
        {messages.map((msg, index) => (
          <div key={index} className={`rounded-xl p-3 ${msg.role === 'assistant' ? 'bg-cyan-500/10' : 'bg-slate-800'}`}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">{msg.role}</p>
            <p className="mt-1 text-slate-300">{msg.content}</p>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="mt-6 flex gap-3">
        <input className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="How can I attract more customers?" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Send</button>
      </form>
    </motion.div>
  );
}
