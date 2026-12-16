'use client';
import { useEffect, useRef, useState } from 'react';
import { X, Send } from 'lucide-react';
import { useT } from '../lib/i18n';
const SUG = ['Qui est Alhousseynou ?', 'Quels sont ses projets ?', 'Quelles sont ses compétences ?', 'Comment le contacter ?'];
export default function Chatbot() {
  const { t, lang } = useT();
  const [open, setOpen] = useState(false), [msgs, setMsgs] = useState([]), [input, setInput] = useState(''), [busy, setBusy] = useState(false), [time, setTime] = useState('');
  const end = useRef(null);
  useEffect(() => {
    const f = () => setTime(new Date().toLocaleTimeString(lang === 'en' ? 'en-GB' : 'fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, [lang]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy, open]);
  const send = async (text) => {
    const q = (text ?? input).trim(); if (!q || busy) return;
    const next = [...msgs, { role: 'user', content: q }]; setMsgs(next); setInput(''); setBusy(true);
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next, lang }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error);
      setMsgs([...next, { role: 'assistant', content: j.reply }]);
    } catch (e) { setMsgs([...next, { role: 'assistant', content: e.message?.length > 12 ? e.message : t('Service indisponible pour le moment. Écrivez-moi : agnealhousseynou@gmail.com') }]); }
    setBusy(false);
  };
  const bubble = (role) => `max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap break-words ${role === 'user' ? 'ml-auto bg-brand text-white' : 'bg-bg border border-line'}`;
  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-40 w-[22rem] max-w-[calc(100vw-2rem)] h-[30rem] max-h-[70vh] card !transform-none flex flex-col overflow-hidden shadow-2xl">
          <div className="p-3 border-b border-line flex items-center justify-between">
            <div><p className="font-bold text-sm">{t('Assistant du portfolio')}</p><p className="text-xs text-accent">● {t('En ligne')} — {time}</p></div>
            <button aria-label="Fermer" onClick={() => setOpen(false)} className="p-1.5 rounded-full border border-line hover:border-brand"><X size={14} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            <p className={bubble('assistant')}>{t('Salam ! Bienvenue sur le portfolio d’Alhousseynou. Posez-moi vos questions sur son parcours, ses projets ou ses compétences.')}</p>
            {!msgs.length && <div className="flex flex-wrap gap-2">{SUG.map((s) => <button key={s} onClick={() => send(t(s))} className="tag hover:border-brand">{t(s)}</button>)}</div>}
            {msgs.map((m, i) => <p key={i} className={bubble(m.role)}>{m.content}</p>)}
            {busy && <p className={bubble('assistant')}><span className="animate-pulse">●●●</span></p>}
            <div ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="p-3 border-t border-line flex gap-2">
            <input maxLength={500} value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('Posez votre question…')} className="flex-1 min-w-0 p-2 rounded-lg bg-bg border border-line focus:border-brand outline-none text-sm" />
            <button aria-label="Envoyer" disabled={busy} className="btn btn-p !px-3 disabled:opacity-60"><Send size={16} /></button>
          </form>
        </div>)}
      <button aria-label="Chatbot" onClick={() => setOpen(!open)} style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)' }}
        className="fixed bottom-5 right-4 z-40 w-[60px] h-[60px] rounded-full text-white flex items-center justify-center shadow-[0_8px_30px_rgba(99,102,241,.5)] hover:scale-110 transition">
        {open ? <X size={22} /> : <span className="text-[26px] leading-none">🤖</span>}
        {!open && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent border-2 border-bg animate-pulse" />}
      </button>
    </>
  );
}
