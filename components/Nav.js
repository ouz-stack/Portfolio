'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun, Download } from 'lucide-react';
import { profile } from '../lib/data';
import { useT } from '../lib/i18n';
const links = [['about', 'À propos'], ['skills', 'Compétences'], ['projects', 'Projets'], ['experience', 'Expérience'], ['dakar2026', 'Dakar 2026'], ['certs', 'Certifications'], ['contact', 'Contact']];
export default function Nav() {
  const [light, setLight] = useState(false);
  const { t, lang, setLang } = useT();
    const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const f = () => {
      if (window.scrollY < 200) setActive('');
      else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive('contact');
    };
    window.addEventListener('scroll', f, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', f); };
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = light ? 'light' : 'dark'; }, [light]);
  return (
    <nav className="fixed top-0 inset-x-0 z-40 backdrop-blur border-b border-line" style={{ background: 'color-mix(in srgb, var(--bg) 80%, transparent)' }}>
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <a href="#top" className="font-extrabold text-brand">AA</a>
        <div className="hidden md:flex gap-6 text-sm text-muted">
          {links.map(([id, l]) => (
            <a key={id} href={`#${id}`} className={`relative py-1 transition hover:text-brand ${active === id ? 'text-brand' : ''}`}>
              {t(l)}
              <span className={`absolute left-0 -bottom-1 h-0.5 rounded-full bg-brand transition-all duration-300 ${active === id ? 'w-full' : 'w-0'}`} />
            </a>))}
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Language" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} className="px-2 py-1.5 rounded-lg border border-line hover:border-brand text-xs font-bold">{lang === 'fr' ? 'EN' : 'FR'}</button>
          <button aria-label="Changer de thème" onClick={() => setLight(!light)} className="p-2 rounded-lg border border-line hover:border-brand">{light ? <Moon size={16} /> : <Sun size={16} />}</button>
          <a href={profile.cv} download className="btn btn-p !py-1.5"><Download size={14} /> CV</a>
        </div>
      </div>
    </nav>
  );
}
