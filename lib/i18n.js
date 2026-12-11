'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { UI } from './ui';
const Ctx = createContext({ lang: 'fr', setLang: () => {} });
export function LangProvider({ children }) {
  const [lang, set] = useState('fr');
  useEffect(() => { if (localStorage.getItem('lang') === 'en') { set('en'); document.documentElement.lang = 'en'; } }, []);
  const setLang = (l) => { set(l); localStorage.setItem('lang', l); document.documentElement.lang = l; };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}
export function useT() {
  const { lang, setLang } = useContext(Ctx);
  const t = (k) => (lang === 'en' ? UI[k] ?? k : k);
  const pick = (o, k) => (lang === 'en' && o?.en?.[k]) || o?.[k]; // champ anglais s'il existe, sinon français
  return { lang, setLang, t, pick };
}
