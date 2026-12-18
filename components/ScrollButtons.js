'use client';
import { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
export default function ScrollButtons() {
  const [pos, setPos] = useState({ up: false, down: true });
  useEffect(() => {
    const f = () => { const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight; setPos({ up: y > 300, down: y < max - 300 }); };
    f(); window.addEventListener('scroll', f, { passive: true }); window.addEventListener('resize', f);
    return () => { window.removeEventListener('scroll', f); window.removeEventListener('resize', f); };
  }, []);
  const go = (top) => window.scrollTo({ top, behavior: 'smooth' });
  const cls = 'w-8 h-8 rounded-full bg-accent text-[#052e16] flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,.5)] hover:scale-110 transition';
  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-2">
      {pos.up && <button aria-label="Remonter" onClick={() => go(0)} className={cls}><ArrowUp size={20} /></button>}
      {pos.down && <button aria-label="Descendre" onClick={() => go(document.documentElement.scrollHeight)} className={cls}><ArrowDown size={20} /></button>}
    </div>
  );
}