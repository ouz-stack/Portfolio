'use client';
import { useT } from '../lib/i18n';
export default function Title({ k, flame }) {
  const { t } = useT(); const w = t(k).split(' '), last = w.pop();
  if (flame) return <h2 className="h2 flame-text">{t(k)}</h2>;
  return <h2 className="h2">{w.join(' ')} <span>{last}</span></h2>;
}