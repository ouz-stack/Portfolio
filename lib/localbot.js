// Réponses de secours (sans IA) : utilisées si aucune clé d'IA n'est configurée ou si le service est indisponible.
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function localAnswer(question, c, lang) {
  const q = norm(question), E = lang === 'en', T = (fr, en) => (E ? en : fr), has = (...w) => w.some((x) => q.includes(x));
  const pk = (o, k) => (E && o.en?.[k]) || o[k], P = c.profile, tr = (s) => (E ? { 'Terminé': 'Completed', 'En cours': 'In progress' }[s] || s : s);
  const proj = c.projects.find((p) => norm(p.n).split(/[^a-z0-9]+/).some((w) => w.length > 3 && q.includes(w)));
  const list = (a) => a.join(', ');
  if (has('salam', 'aleykoum')) return T('Wa Aleykoum Salam ! 🤝 Je suis l’assistant du portfolio d’Alhousseynou. Que voulez-vous savoir ?', 'Wa Aleykoum Salam! 🤝 I’m Alhousseynou’s portfolio assistant. What would you like to know?');
  if (has('bonjour', 'bonsoir', 'salut', 'hello', 'hey', 'good morning', 'good evening') || /\bhi\b/.test(q)) return T('Bonjour et bienvenue ! 😊 Je peux vous parler de son parcours, ses projets, ses compétences ou comment le contacter.', 'Hello and welcome! 😊 I can tell you about his background, projects, skills or how to contact him.');
  if (has('ca va', 'comment vas', 'how are you')) return T('Très bien, merci ! Que voulez-vous savoir sur Alhousseynou ?', 'Very well, thank you! What would you like to know about Alhousseynou?');
  if (has('merci', 'thank')) return T('Avec plaisir ! N’hésitez pas si vous avez d’autres questions.', 'You’re welcome! Feel free to ask anything else.');
  if (has('contact', 'email', 'mail', 'whatsapp', 'telephone', 'phone', 'joindre', 'reach', 'linkedin', 'github'))
    return T(`Vous pouvez le joindre : ${P.email} · ${P.phone} · LinkedIn : ${P.linkedin} · ${P.place}. Le formulaire de contact du site fonctionne aussi.`, `You can reach him at ${P.email} · ${P.phone} · LinkedIn: ${P.linkedin} · ${P.place}. The contact form on this site works too.`);
  if (proj) return `${pk(proj, 'n')} (${tr(proj.s)}) : ${pk(proj, 'd')}${proj.tech.length ? ` — ${list(proj.tech)}` : ''}${proj.demo ? ` — Demo: ${proj.demo}` : ''}`;
  if (has('projet', 'project', 'realisation')) return T('Ses projets : ', 'His projects: ') + list(c.projects.map((p) => pk(p, 'n'))) + T('. Demandez-moi des détails sur l’un d’eux !', '. Ask me for details on any of them!');
  if (has('competence', 'skill', 'techno', 'stack', 'langage')) return T('Ses compétences : ', 'His skills: ') + c.skills.map((s) => `${pk(s, 't')} (${tr(s.l) === s.l && E ? { 'Avancé': 'Advanced', 'Intermédiaire': 'Intermediate', 'Notions': 'Basics' }[s.l] : s.l})`).join(' · ');
  if (has('experience', 'stage', 'intern', 'travail', 'job', 'poste', 'work')) return T('Son parcours professionnel : ', 'His professional background: ') + c.experiences.map((e) => `${pk(e, 't')} (${pk(e, 'd')})`).join(' · ');
  if (has('formation', 'etude', 'diplome', 'ecole', 'education', 'degree', 'esp ', 'study')) return T('Formation : ', 'Education: ') + c.formation.map((f) => `${f.d} — ${f.t}`).join(' · ');
  if (has('certif')) return T('Certifications : ', 'Certifications: ') + list(c.certs.map((x) => pk(x, 't'))) + '.';
  if (has('dakar', 'joj', 'jambar', 'olymp', 'volontaire', 'volunteer')) return c.dakar;
  if (has('disponible', 'available', 'recrut', 'hire', 'opportun')) return T(`Oui, il est ouvert aux opportunités. Contactez-le : ${P.email} · ${P.phone}.`, `Yes, he is open to opportunities. Contact him: ${P.email} · ${P.phone}.`);
  if (has('qui', 'who', 'presente', 'about', 'parle')) return `${P.name} — ${P.title}`;
  return T('Je peux vous renseigner sur son parcours, ses projets, ses compétences, ses certifications, Dakar 2026 ou comment le contacter. Que souhaitez-vous savoir ?', 'I can tell you about his background, projects, skills, certifications, Dakar 2026 or how to contact him. What would you like to know?');
}
