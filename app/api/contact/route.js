import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
const hits = new Map(); // limite simple : 5 messages / 10 min / IP
const err = (m, s) => NextResponse.json({ error: m }, { status: s });
export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'x', now = Date.now(), EN = req.headers.get('x-lang') === 'en';
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);
  if (recent.length >= 5) return err(EN ? 'Too many messages. Please try again in a few minutes.' : 'Trop de messages envoyés. Réessayez dans quelques minutes.', 429);
  let b; try { b = await req.json(); } catch { return err(EN ? 'Invalid request.' : 'Requête invalide.', 400); }
  if (b.website) return NextResponse.json({ ok: true }); // champ piège pour les robots
  const [name, email, subject, message] = ['name', 'email', 'subject', 'message'].map((k) => String(b[k] ?? '').trim());
  if (!name || !subject || !message || name.length > 100 || subject.length > 150 || message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
    return err(EN ? 'Please fill in all fields correctly.' : 'Veuillez remplir correctement tous les champs.', 400);
  hits.set(ip, [...recent, now]);
  let saved = false, sent = false;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) { const { error } = await createClient(url, key).from('messages').insert({ name, email, subject, message }); saved = !error; }
  if (process.env.RESEND_API_KEY) {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>', to: [process.env.CONTACT_TO_EMAIL || 'agnealhousseynou@gmail.com'], reply_to: email,
        subject: `[Portfolio] ${subject}`, text: `De : ${name} <${email}>\n\n${message}` }) });
    sent = r.ok;
  }
  if (!saved && !sent) return err(EN ? 'Sending is unavailable right now. Please email me directly.' : 'Envoi indisponible pour le moment. Écrivez-moi directement par email.', 503);
  return NextResponse.json({ ok: true });
}
