'use client';
import { useT } from '../lib/i18n';
export default function Title({ k }) {
  const { t } = useT(); const w = t(k).split(' '), last = w.pop();
  return <h2 className="h2">{w.join(' ')} <span>{last}</span></h2>;
}
