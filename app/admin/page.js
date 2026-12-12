'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { filters } from '../../lib/data';

const CATS = filters.filter((f) => f[0] !== 'all');
const OPT = { status: ['Terminé', 'En cours'], level: ['Avancé', 'Intermédiaire', 'Notions'] };
const T = {
  projects: { label: 'Projets', title: 'name', f: [['id', 'Identifiant (lettres et tirets, sans espace)', 'text'], ['name', 'Nom', 'text'], ['name_en', 'Nom (anglais, facultatif)', 'text'], ['position', 'Ordre d’affichage', 'number'],
    ['categories', 'Catégories', 'cats'], ['status', 'Statut', 'select'], ['description', 'Description', 'area'], ['description_en', 'Description (anglais)', 'area'], ['tech', 'Technologies (une par ligne)', 'list'],
    ['images', 'Images (une adresse par ligne)', 'files'], ['features', 'Fonctionnalités (une par ligne)', 'list'], ['features_en', 'Fonctionnalités en anglais (une par ligne)', 'list'], ['pdf', 'Rapport PDF', 'file'],
    ['demo', 'Lien démo', 'text'], ['github', 'Lien code source', 'text'], ['auth', 'Identifiants de démo (ligne 1 : login, ligne 2 : mot de passe)', 'list']] },
  skills: { label: 'Compétences', title: 'title', f: [['title', 'Titre', 'text'], ['title_en', 'Titre (anglais)', 'text'], ['position', 'Ordre', 'number'], ['level', 'Niveau', 'select'], ['items', 'Éléments (un par ligne)', 'list']] },
  experiences: { label: 'Expériences', title: 'title', f: [['title', 'Poste', 'text'], ['title_en', 'Poste (anglais)', 'text'], ['position', 'Ordre', 'number'], ['period', 'Période', 'text'], ['period_en', 'Période (anglais)', 'text'], ['org', 'Organisation', 'text'],
    ['description', 'Description', 'area'], ['description_en', 'Description (anglais)', 'area'], ['file_url', 'Document', 'file'], ['file_label', 'Texte du bouton du document', 'text'], ['file_label_en', 'Texte du bouton (anglais)', 'text']] },
  certifications: { label: 'Certifications', title: 'title', f: [['title', 'Titre', 'text'], ['title_en', 'Titre (anglais)', 'text'], ['position', 'Ordre', 'number'], ['org', 'Organisme', 'text'], ['file_url', 'Fichier', 'file']] },
  gallery: { label: 'Galerie Dakar 2026', title: 'title', f: [['title', 'Titre', 'text'], ['title_en', 'Titre (anglais)', 'text'], ['position', 'Ordre', 'number'], ['category', 'Catégorie (ex. : Cérémonie, Coulisses…)', 'text'], ['caption', 'Légende', 'area'], ['caption_en', 'Légende (anglais)', 'area'], ['category_en', 'Catégorie (anglais)', 'text'], ['image_url', 'Photo', 'file']] },
  messages: { label: 'Messages', title: 'subject', ro: true },
};
const isList = (t) => t === 'list' || t === 'files';
const toForm = (row, fs) => Object.fromEntries(fs.map(([k, , t]) => [k, isList(t) ? (row?.[k] || []).join('\n') : t === 'cats' ? row?.[k] || [] : row?.[k] ?? (t === 'number' ? 0 : t === 'select' ? OPT[k][0] : '')]));
const fromForm = (form, fs) => Object.fromEntries(fs.map(([k, , t]) => {
  const v = form[k];
  if (isList(t)) { const a = v.split('\n').map((x) => x.trim()).filter(Boolean); return [k, k === 'auth' && !a.length ? null : a]; }
  if (t === 'cats') return [k, v];
  if (t === 'number') return [k, Number(v) || 0];
  return [k, String(v).trim() || null];
}));
const inp = 'w-full p-2.5 rounded-lg bg-bg border border-line focus:border-brand outline-none text-sm';

async function shrink(file) { // réduit les grandes photos (max 1920 px) avant l'envoi
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const b = await createImageBitmap(file), s = Math.min(1, 1920 / Math.max(b.width, b.height));
  if (s === 1 && file.size < 1.5e6) return file;
  const c = document.createElement('canvas'); c.width = Math.round(b.width * s); c.height = Math.round(b.height * s);
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85));
  return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
}
async function upload(raw) {
  const file = await shrink(raw);
  const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
  const { error } = await supabase.storage.from('media').upload(path, file);
  if (error) throw error;
  return supabase.storage.from('media').getPublicUrl(path).data.publicUrl;
}

function Field({ def: [k, label, type], form, set, setMsg }) {
  const up = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try { setMsg('Envoi du fichier…'); const u = await upload(file); set(k, type === 'files' ? `${form[k]}${form[k] ? '\n' : ''}${u}` : u); setMsg('Fichier envoyé. N’oublie pas d’enregistrer.'); }
    catch (x) { setMsg(x.message); } e.target.value = '';
  };
  return (
    <label className="block text-sm"><span className="text-muted">{label}</span>
      {type === 'area' || isList(type) ? <textarea rows={type === 'area' ? 5 : 3} className={inp} value={form[k]} onChange={(e) => set(k, e.target.value)} />
        : type === 'select' ? <select className={inp} value={form[k]} onChange={(e) => set(k, e.target.value)}>{OPT[k].map((o) => <option key={o}>{o}</option>)}</select>
        : type === 'cats' ? <div className="flex flex-wrap gap-3 mt-1">{CATS.map(([c, l]) => (
          <span key={c} className="flex items-center gap-1.5"><input type="checkbox" checked={form[k].includes(c)} onChange={(e) => set(k, e.target.checked ? [...form[k], c] : form[k].filter((x) => x !== c))} />{l}</span>))}</div>
        : <input type={type === 'number' ? 'number' : 'text'} className={inp} value={form[k]} onChange={(e) => set(k, e.target.value)} />}
      {(type === 'file' || type === 'files') && <input type="file" onChange={up} className="mt-1 text-xs" />}
    </label>
  );
}

function Editor({ k }) {
  const cfg = T[k];
  const [rows, setRows] = useState([]), [form, setForm] = useState(null), [msg, setMsg] = useState('');
  const load = useCallback(async () => {
    const { data, error } = await supabase.from(k).select('*').order(k === 'messages' ? 'created_at' : 'position', { ascending: k !== 'messages' });
    if (error) setMsg(error.message); else setRows(data);
  }, [k]);
  useEffect(() => { setForm(null); setMsg(''); load(); }, [load]);
  const save = async (e) => {
    e.preventDefault(); const payload = fromForm(form, cfg.f);
        const q = supabase.from(k);
    const { error } = form._id != null && k !== 'projects' ? await q.update(payload).eq('id', form._id) : await q.upsert(payload);
    if (error) return setMsg(error.message);
    setForm(null); setMsg('Enregistré. Le site se met à jour sous une minute.'); load();
  };
  const bulk = async (e) => {
    const files = [...e.target.files]; let n = 0;
    for (const f of files) {
      try {
        setMsg(`Envoi ${n + 1}/${files.length}…`); const u = await upload(f);
        const { error } = await supabase.from('gallery').insert({ title: f.name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' '), image_url: u, position: rows.length + n + 1 });
        if (error) throw error; n++;
      } catch (x) { setMsg(x.message); break; }
    }
    if (n) setMsg(`${n} photo(s) ajoutée(s). Ajoute un titre et une catégorie à chacune avec « Modifier ».`); e.target.value = ''; load();
  };
  const del = async (r) => { if (!confirm('Supprimer définitivement ?')) return; const { error } = await supabase.from(k).delete().eq('id', r.id); if (error) setMsg(error.message); else load(); };
  const set = (key, v) => setForm((f) => ({ ...f, [key]: v }));
  return (
    <div>
      {msg && <p className="mb-4 text-sm p-3 rounded-lg border border-line">{msg}</p>}
      {form ? (
        <form onSubmit={save} className="card !transform-none p-5 space-y-3">
          {cfg.f.map((d) => <Field key={d[0]} def={d} form={form} set={set} setMsg={setMsg} />)}
          <div className="flex gap-3"><button className="btn btn-p">Enregistrer</button><button type="button" onClick={() => setForm(null)} className="btn btn-o">Annuler</button></div>
        </form>
      ) : (
        <>
          {!cfg.ro && <button onClick={() => setForm({ ...toForm(null, cfg.f), position: rows.length + 1 })} className="btn btn-p mb-4">+ Ajouter</button>}
          {k === 'gallery' && <label className="btn btn-o mb-4 ml-2 cursor-pointer">Ajouter plusieurs photos<input type="file" multiple accept="image/*" className="hidden" onChange={bulk} /></label>}
          {!rows.length && <p className="text-muted text-sm">Aucun élément.</p>}
          <div className="space-y-2">{rows.map((r) => (
            <div key={r.id} className="card !transform-none p-4 flex justify-between gap-4 items-start">
              {cfg.ro ? <div className="text-sm min-w-0"><p className="font-semibold">{r.subject}</p><p className="text-muted">{r.name} · <a className="text-brand" href={`mailto:${r.email}`}>{r.email}</a> · {new Date(r.created_at).toLocaleString('fr-FR')}</p><p className="mt-2 whitespace-pre-wrap break-words">{r.message}</p></div>
                : <p className="font-semibold">{r[cfg.title]}</p>}
              <div className="flex gap-2 shrink-0">
                {!cfg.ro && <button onClick={() => setForm({ ...toForm(r, cfg.f), _id: k === 'projects' ? null : r.id })} className="btn btn-o !py-1 text-xs">Modifier</button>}
                <button onClick={() => del(r)} className="btn btn-o !py-1 text-xs">Supprimer</button>
              </div>
            </div>))}</div>
        </>)}
    </div>
  );
}

export default function Admin() {
  const [session, setSession] = useState(undefined), [tab, setTab] = useState('projects'), [c, setC] = useState({ email: '', password: '' }), [err, setErr] = useState('');
  useEffect(() => {
    if (!supabase) return setSession(null);
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  const login = async (e) => { e.preventDefault(); setErr(''); const { error } = await supabase.auth.signInWithPassword(c); if (error) setErr('Email ou mot de passe incorrect.'); };
  const wrap = 'min-h-screen max-w-3xl mx-auto px-6 py-10';
  if (!supabase) return <main className={wrap}><p>Supabase n’est pas configuré : renseigne les variables dans <code>.env.local</code> (voir GUIDE-LOT2.md).</p></main>;
  if (session === undefined) return <main className={wrap}>Chargement…</main>;
  if (!session) return (
    <main className={wrap}><h1 className="text-2xl font-extrabold mb-6">Administration</h1>
      <form onSubmit={login} className="space-y-3 max-w-sm">
        <input required type="email" placeholder="Email" className={inp} value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} />
        <input required type="password" placeholder="Mot de passe" className={inp} value={c.password} onChange={(e) => setC({ ...c, password: e.target.value })} />
        {err && <p className="text-sm" style={{ color: '#ef4444' }}>{err}</p>}
        <button className="btn btn-p w-full justify-center">Connexion</button></form></main>);
  return (
    <main className={wrap}>
      <div className="flex justify-between items-center mb-6"><h1 className="text-2xl font-extrabold">Administration</h1>
        <div className="flex gap-2"><a href="/" className="btn btn-o !py-1.5 text-xs">Voir le site</a><button onClick={() => supabase.auth.signOut()} className="btn btn-o !py-1.5 text-xs">Déconnexion</button></div></div>
      <div className="flex flex-wrap gap-2 mb-6">{Object.entries(T).map(([k, v]) => (
        <button key={k} onClick={() => setTab(k)} className="btn !py-1.5 text-xs border border-line" style={tab === k ? { background: '#6366f1', color: '#fff', borderColor: '#6366f1' } : {}}>{v.label}</button>))}</div>
      <Editor key={tab} k={tab} />
    </main>
  );
}
