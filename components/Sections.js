'use client';
import { Download } from 'lucide-react';
import Reveal from './Reveal';
import Title from './Title';
import { useT } from '../lib/i18n';
import { en } from '../lib/en';
import { about, formation } from '../lib/data';

export function About() {
  const { lang, t } = useT(); const A = lang === 'en' ? en.about : about; const F = lang === 'en' ? formation.map((f, i) => ({ ...f, ...en.formation[i] })) : formation;
  return (
    <section id="about" className="sec">
      <Reveal><Title k="À propos" /></Reveal>
      <div className="grid md:grid-cols-2 gap-12">
        <Reveal x={-40}><div className="space-y-4 text-muted leading-relaxed">{A.map((p, k) => <p key={k}>{p}</p>)}</div></Reveal>
        <Reveal x={40}><h3 className="font-bold mb-4">{t('Formation')}</h3>
          <div className="border-l-2 border-brand pl-5 space-y-5">
            {F.map((f) => (<div key={f.t}><p className="text-xs font-semibold text-brand">{f.d}</p><p className="font-semibold">{f.t}</p><p className="text-sm text-muted">{f.s}</p></div>))}
          </div></Reveal>
      </div>
    </section>
  );
}

function Meter({ l }) {
  if (l === 'Avancé') return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-label="Avancé"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--line)" strokeWidth="6" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${0.88 * 163.4} 163.4`} transform="rotate(-90 32 32)" />
      <text x="32" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">88%</text></svg>);
  if (l === 'Intermédiaire') return (<div className="w-16"><p className="text-xs font-bold text-brand mb-1">60%</p><div className="h-2 rounded-full bg-line"><div className="h-2 rounded-full bg-brand" style={{ width: '60%' }} /></div></div>);
  return (<div className="flex gap-1" aria-label="Notions">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="w-2.5 h-6 rounded-sm" style={{ background: k < 2 ? '#f59e0b' : 'var(--line)' }} />)}</div>);
}

export function Skills({ skills }) {
  const { t, pick } = useT();
  return (
    <section id="skills" className="sec">
      <Reveal><Title k="Mes compétences" /></Reveal>
      <div className="grid md:grid-cols-2 gap-5">
        {skills.map((s, k) => (
          <Reveal key={s.t} delay={(k % 2) * 0.1}>
            <div className="card p-6 h-full">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div><h3 className="font-bold">{pick(s, 't')}</h3><span className="tag mt-2 inline-block">{t(s.l)}</span></div>
                <Meter l={s.l} />
              </div>
              <div className="flex flex-wrap gap-2">{s.i.map((x) => <span key={x} className="tag">{x}</span>)}</div>
            </div>
          </Reveal>))}
      </div>
    </section>
  );
}

export function Experience({ experiences }) {
  const { pick } = useT();
  return (
    <section id="experience" className="sec">
      <Reveal><Title k="Mon expérience" /></Reveal>
      <div className="border-l-2 border-brand pl-6 space-y-6">
        {experiences.map((e) => (
          <Reveal key={e.t}><div className="card p-5">
            <p className="text-xs font-semibold text-brand">{pick(e, 'd')}</p>
            <h3 className="font-bold text-lg">{pick(e, 't')}</h3><p className="text-sm text-accent">{e.o}</p>
            <p className="text-sm text-muted mt-2">{pick(e, 'x')}</p>
            {e.f && <a href={e.f} download className="btn btn-o mt-3 !py-1.5 text-xs"><Download size={13} /> {pick(e, 'fl')}</a>}
          </div></Reveal>))}
      </div>
    </section>
  );
}

export function Certifications({ certs }) {
  const { t, pick } = useT();
  return (
    <section id="certs" className="sec">
      <Reveal><Title k="Mes certifications" /></Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certs.map((c) => (
          <Reveal key={c.t}><div className="card p-5 h-full flex flex-col">
            <h3 className="font-bold">{pick(c, 't')}</h3><p className="text-sm text-muted mb-4 flex-1">{c.o}</p>
            <a href={c.f} download className="btn btn-o !py-1.5 text-xs self-start"><Download size={13} /> {t('Télécharger')}</a>
          </div></Reveal>))}
      </div>
    </section>
  );
}
