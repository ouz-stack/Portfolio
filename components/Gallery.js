'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Reveal from './Reveal';
import { dakar } from '../lib/data';
import { en } from '../lib/en';
import Title from './Title';
import { useT } from '../lib/i18n';

export default function Gallery({ items }) {
  const { t, lang, pick } = useT();
  const [cat, setCat] = useState('Toutes'), [idx, setIdx] = useState(0), [lb, setLb] = useState(false);
  const cats = ['Toutes', ...new Set(items.map((i) => i.cat).filter(Boolean))];
  const list = items.filter((i) => cat === 'Toutes' || i.cat === cat);
  const n = list.length, cur = list[Math.min(idx, n - 1)];
  const go = (d) => setIdx((i) => (i + d + n) % n);
  useEffect(() => {
    if (!lb) return;
    const k = (e) => { if (e.key === 'Escape') setLb(false); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  const arrow = 'absolute top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/50 text-white hover:bg-brand transition';
  return (
    <section id="dakar2026" className="sec">
      <Reveal><Title k="Dakar 2026" flame /><p className="text-muted max-w-2xl -mt-6 mb-8">{lang === 'en' ? en.dakar.intro : dakar.intro}</p></Reveal>
      {!n && !items.length ? <p className="text-muted">{t('Les photos arrivent bientôt.')}</p> : (
        <div className="max-w-5xl mx-auto">
          {cats.length > 2 && <div className="flex flex-wrap gap-2 mb-5">{cats.map((c) => (
            <button key={c} onClick={() => { setCat(c); setIdx(0); }} className="btn !py-1.5 text-xs border border-line" style={cat === c ? { background: '#6366f1', color: '#fff', borderColor: '#6366f1' } : {}}>{c === 'Toutes' ? t(c) : pick(items.find((i) => i.cat === c), 'cat')}</button>))}</div>}
          <div className="relative rounded-2xl overflow-hidden border border-line h-[70vh] min-h-[320px] bg-card">
            <AnimatePresence mode="wait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img key={cur.src} src={cur.src} alt={cur.title || dakar.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                onClick={() => setLb(true)} className="absolute inset-0 w-full h-full object-contain cursor-zoom-in" />
            </AnimatePresence>
            {n > 1 && <><button aria-label="Précédente" onClick={() => go(-1)} className={`${arrow} left-3`}><ChevronLeft size={20} /></button>
              <button aria-label="Suivante" onClick={() => go(1)} className={`${arrow} right-3`}><ChevronRight size={20} /></button></>}
          </div>
          <div className="card !transform-none mt-3 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0"><p className="font-bold">{pick(cur, 'title') || 'Dakar 2026'}</p>{cur.caption && <p className="text-sm text-muted">{pick(cur, 'caption')}</p>}</div>
            <div className="flex items-center gap-2 text-sm">{cur.cat && <span className="tag">{pick(cur, 'cat')}</span>}<span className="text-muted">{Math.min(idx, n - 1) + 1} / {n}</span></div>
          </div>
          <div className="flex gap-2 overflow-x-auto mt-3 pb-2">{list.map((it, k) => (
            <button key={it.src} onClick={() => setIdx(k)} aria-label={it.title || `Photo ${k + 1}`} className="shrink-0 rounded-lg overflow-hidden border-2 transition" style={{ borderColor: k === Math.min(idx, n - 1) ? '#6366f1' : 'transparent', opacity: k === Math.min(idx, n - 1) ? 1 : 0.6 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt="" loading="lazy" className="h-16 w-24 object-cover" /></button>))}</div>
        </div>)}
      <AnimatePresence>
        {lb && cur && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLb(false)} className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4">
            <button aria-label="Fermer" onClick={() => setLb(false)} className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-brand"><X size={20} /></button>
            {n > 1 && <><button aria-label="Précédente" onClick={(e) => { e.stopPropagation(); go(-1); }} className={`${arrow} left-4`}><ChevronLeft size={24} /></button>
              <button aria-label="Suivante" onClick={(e) => { e.stopPropagation(); go(1); }} className={`${arrow} right-4`}><ChevronRight size={24} /></button></>}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.src} alt={cur.title} onClick={(e) => e.stopPropagation()} className="max-h-[80vh] max-w-full object-contain rounded-lg" />
            <p className="text-white mt-3 text-sm text-center">{pick(cur, 'title')}{cur.caption ? ` — ${pick(cur, 'caption')}` : ''}</p>
          </motion.div>)}
      </AnimatePresence>
    </section>
  );
}
