'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun, Download } from 'lucide-react';
import { profile } from '../lib/data';
import { useT } from '../lib/i18n';
const links = [['about', 'À propos'], ['skills', 'Compétences'], ['projects', 'Projets'], ['experience', 'Expérience'], ['dakar2026', 'Dakar 2026'], ['certs', 'Certifications'], ['contact', 'Contact']];
export default function Nav() {
  const [light, setLight] = useState(false);
  const { t, lang, setLang } = useT();
  useEffect(() => { document.documentElement.dataset.theme = light ? 'light' : 'dark'; }, [light]);
  return (
    <nav className="fixed top-0 inset-x-0 z-40 backdrop-blur border-b border-line" style={{ background: 'color-mix(in srgb, var(--bg) 80%, transparent)' }}>
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <a href="#top" className="font-extrabold text-brand">AA</a>
        <div className="hidden md:flex gap-6 text-sm text-muted">
          {links.map(([id, l]) => <a key={id} href={`#${id}`} className="hover:text-brand transition">{t(l)}</a>)}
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
