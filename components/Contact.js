'use client';
import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import Title from './Title';
import { useT } from '../lib/i18n';
import { profile } from '../lib/data';
export default function Contact() {
  const { t, lang } = useT();
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [st, setSt] = useState({ s: 'idle', m: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = async (e) => {
    e.preventDefault(); setSt({ s: 'load', m: '' });
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-lang': lang }, body: JSON.stringify(f) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setF({ name: '', email: '', subject: '', message: '', website: '' }); setSt({ s: 'ok', m: t('Message envoyé, merci ! Je vous répondrai rapidement.') });
    } catch (x) { setSt({ s: 'err', m: x.message || 'Une erreur est survenue.' }); }
  };
  const inp = 'w-full p-3 rounded-lg bg-card border border-line focus:border-brand outline-none transition';
  return (
    <section id="contact" className="sec">
      <Reveal><Title k="Me contacter" /></Reveal>
      <div className="grid md:grid-cols-2 gap-10">
        <Reveal x={-40}><div className="space-y-3 text-sm">
          <p className="flex gap-3 items-center"><Mail size={16} className="text-brand" /> <a href={`mailto:${profile.email}`} className="hover:text-brand underline-offset-4 hover:underline transition">{profile.email}</a></p>
          <p className="flex gap-3 items-center"><Phone size={16} className="text-brand" /> <a href="tel:+221778454068" className="hover:text-brand underline-offset-4 hover:underline transition">{profile.phone}</a></p>
          <p className="flex gap-3 items-center"><MapPin size={16} className="text-brand" /> {profile.place}</p>
          <div className="flex flex-wrap gap-3 pt-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-o">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-o">GitHub</a>
            <a href={profile.wa} target="_blank" rel="noreferrer" className="btn btn-o">WhatsApp </a>
          </div></div></Reveal>
        <Reveal x={40}><form onSubmit={send} className="space-y-3">
          <input required maxLength={100} placeholder={t('Nom complet')} className={inp} value={f.name} onChange={set('name')} />
          <input required type="email" placeholder="Email" className={inp} value={f.email} onChange={set('email')} />
          <input required maxLength={150} placeholder={t('Sujet')} className={inp} value={f.subject} onChange={set('subject')} />
          <textarea required rows={5} maxLength={5000} placeholder={t('Votre message')} className={inp} value={f.message} onChange={set('message')} />
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.website} onChange={set('website')} />
          <button disabled={st.s === 'load'} className="btn btn-p w-full justify-center disabled:opacity-60">{st.s === 'load' ? t('Envoi…') : t('Envoyer le message')}</button>
          {st.m && <p role="status" className="text-sm" style={{ color: st.s === 'ok' ? '#22c55e' : '#ef4444' }}>{st.m}</p>}</form></Reveal>
      </div>
    </section>
  );
}
