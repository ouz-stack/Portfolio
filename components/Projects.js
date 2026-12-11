'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download } from 'lucide-react';
import Reveal from './Reveal';
import Title from './Title';
import { useT } from '../lib/i18n';
import { filters } from '../lib/data';

export default function Projects({ projects }) {
  const { t, pick } = useT();
  const [f, setF] = useState('all'), [open, setOpen] = useState(null);
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  const list = projects.filter((p) => f === 'all' || p.c.includes(f));
  return (
    <section id="projects" className="sec">
      <Reveal><Title k="Mes projets" /></Reveal>
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map(([k, l]) => (
          <button key={k} onClick={() => setF(k)} className="btn !py-1.5 text-xs border border-line"
            style={f === k ? { background: '#6366f1', color: '#fff', borderColor: '#6366f1' } : {}}>{t(l)}</button>))}
      </div>
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence>
          {list.map((p) => (
            <motion.div layout key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="card overflow-hidden flex flex-col">
              <div className="h-40 overflow-hidden bg-bg flex items-center justify-center">
                {p.imgs[0] ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.imgs[0]} alt={p.n} className="w-full h-full object-cover hover:scale-110 transition duration-500" />
                  : <span className="text-4xl font-extrabold text-brand">{p.n[0]}</span>}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="tag self-start mb-2" style={p.s === 'En cours' ? { color: '#f59e0b', borderColor: '#f59e0b' } : { color: '#22c55e', borderColor: '#22c55e' }}>{t(p.s)}</span>
                <h3 className="font-bold text-lg">{pick(p, 'n')}</h3>
                <p className="text-sm text-muted mt-1 line-clamp-3 flex-1">{pick(p, 'd')}</p>
                <button onClick={() => setOpen(p)} className="btn btn-p mt-4 justify-center">{t('Voir le projet')}</button>
              </div>
            </motion.div>))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{open && <Modal p={open} close={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function Modal({ p, close }) {
  const { t, pick } = useT();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-50 bg-black/80 backdrop-blur flex items-center justify-center p-4">
      <motion.div initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30 }} onClick={(e) => e.stopPropagation()}
        className="card !transform-none w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button onClick={close} aria-label="Fermer" className="absolute top-4 right-4 p-2 rounded-full border border-line hover:border-brand"><X size={16} /></button>
        <h3 className="text-2xl font-extrabold pr-10">{pick(p, 'n')}</h3>
        <span className="tag inline-block mt-2">{t(p.s)}</span>
        {p.imgs.length > 0 && <div className="flex gap-3 overflow-x-auto mt-5 pb-2">{p.imgs.map((s) => /* eslint-disable-next-line @next/next/no-img-element */ <img key={s} src={s} alt={p.n} className="h-48 rounded-lg border border-line" />)}</div>}
        <p className="text-muted mt-4 leading-relaxed">{pick(p, 'd')}</p>
        {pick(p, 'feats') && <ul className="mt-4 space-y-1 text-sm">{pick(p, 'feats').map((x) => <li key={x}>✓ {x}</li>)}</ul>}
        {p.tech.length > 0 && <div className="flex flex-wrap gap-2 mt-4">{p.tech.map((x) => <span key={x} className="tag">{x}</span>)}</div>}
        {p.auth && <p className="mt-4 text-sm p-3 rounded-lg border border-line"><u>{t('Authentification')}</u> : {p.auth[0]} · <u>{t('Mot de passe')}</u> : {p.auth[1]}</p>}
        <div className="flex flex-wrap gap-3 mt-5">
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-p"><ExternalLink size={14} /> {t('Explorer')}</a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-o">{t('Code source')}</a>}
          {p.pdf && <a href={p.pdf} download className="btn btn-o"><Download size={14} /> {t('Rapport PDF')}</a>}
        </div>
      </motion.div>
    </motion.div>
  );
}
