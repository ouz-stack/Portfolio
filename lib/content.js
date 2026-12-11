import { supabase } from './supabase';
import * as fb from './data';
import { en } from './en';
const get = async (t) => { const r = await supabase.from(t).select('*').order('position'); return !r.error && r.data?.length ? r.data : null; };
const arr = (a) => (a?.length ? a : undefined);
export async function getContent() {
  const out = {
    projects: fb.projects.map((p) => ({ ...p, en: en.projects[p.id] })), skills: fb.skills.map((s) => ({ ...s, en: { t: en.skills[s.t] } })),
    experiences: fb.experiences.map((e, i) => ({ ...e, en: en.experiences[i] })), certs: fb.certs.map((c, i) => ({ ...c, en: { t: en.certs[i] } })), gallery: fb.gallery };
  if (!supabase) return out;
  try {
    const [p, s, e, c, g] = await Promise.all(['projects', 'skills', 'experiences', 'certifications', 'gallery'].map(get));
    if (p) out.projects = p.map((r) => ({ id: r.id, n: r.name, c: r.categories || [], s: r.status, d: r.description || '', tech: r.tech || [], imgs: r.images || [],
      feats: arr(r.features), pdf: r.pdf, demo: r.demo, github: r.github, auth: arr(r.auth), en: { n: r.name_en, d: r.description_en, feats: arr(r.features_en) } }));
    if (s) out.skills = s.map((r) => ({ t: r.title, l: r.level, i: r.items || [], en: { t: r.title_en } }));
    if (e) out.experiences = e.map((r) => ({ d: r.period, t: r.title, o: r.org, x: r.description, f: r.file_url, fl: r.file_label, en: { d: r.period_en, t: r.title_en, x: r.description_en, fl: r.file_label_en } }));
    if (c) out.certs = c.map((r) => ({ t: r.title, o: r.org, f: r.file_url, en: { t: r.title_en } }));
    if (g) out.gallery = g.map((r) => ({ src: r.image_url, title: r.title || '', caption: r.caption || '', cat: r.category || '', en: { title: r.title_en, caption: r.caption_en, cat: r.category_en } }));
  } catch (_) { /* on garde le contenu de lib/data.js */ }
  return out;
}
