'use client';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile as P0 } from '../lib/data';
import { en } from '../lib/en';
import { useT } from '../lib/i18n';
export default function Hero() {
  const reduce = useReducedMotion();
  const { lang, t: tr } = useT(); const profile = lang === 'en' ? { ...P0, ...en.profile } : P0;
  const [i, setI] = useState(0), [t, setT] = useState(''), [del, setDel] = useState(false);
  useEffect(() => {
    const p = profile.phrases[i]; let to;
    if (!del && t === p) to = setTimeout(() => setDel(true), 1800);
    else if (del && t === '') { setDel(false); setI((i + 1) % profile.phrases.length); }
    else to = setTimeout(() => setT(del ? p.slice(0, t.length - 1) : p.slice(0, t.length + 1)), del ? 30 : 60);
    return () => clearTimeout(to);
  }, [t, del, i]);
  return (
    <section id="top" className="min-h-screen flex items-center relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 75% 30%, rgba(99,102,241,.22), transparent 60%), radial-gradient(ellipse at 15% 80%, rgba(34,197,94,.08), transparent 55%)' }}>
      <div className="max-w-6xl mx-auto px-6 pt-20 grid md:grid-cols-[1fr_320px] gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="tag !text-accent !border-accent">{profile.badge}</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mt-5">{profile.name}</h1>
          <p className="h-8 mt-4 text-lg md:text-xl font-semibold text-brand">{t}<span className="animate-pulse">|</span></p>
          <p className="mt-4 text-muted max-w-xl">{profile.title}</p>
          <p className="mt-3 font-medium max-w-xl">{profile.tagline}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#projects" className="btn btn-p">{tr('Voir mes projets')}</a>
            <a href="#dakar2026" className="btn btn-o">{tr('Découvrir Dakar 2026')}</a>
            <a href="#certs" className="btn btn-o">{tr('Voir mes certificats')}</a>
            <a href="#contact" className="btn btn-o">{tr('Me contacter')}</a>
          </div>
        </motion.div>
                  <motion.div animate={reduce ? {} : { x: [0, 16, 0, -16, 0], y: [-16, 0, 16, 0, -16] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/moi.jpg" alt={profile.name} className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover object-top border-4 border-brand shadow-[0_0_60px_rgba(99,102,241,.4)]" />
          </motion.div>
      </div>
    </section>
  );
}
