'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
export default function Loader() {
  const [on, setOn] = useState(true), [p, setP] = useState(0);
  useEffect(() => {
    const start = performance.now(), D = 1800; let raf, loaded = document.readyState === 'complete';
    const onLoad = () => { loaded = true; };
    window.addEventListener('load', onLoad);
    const tick = (now) => {
      const x = Math.min((now - start) / D, 1), v = Math.round((1 - Math.pow(1 - x, 2.2)) * 100);
      setP(x < 1 || loaded ? v : 99); // reste à 99 % tant que la page n'est pas vraiment chargée
      if (x >= 1 && loaded) setTimeout(() => setOn(false), 350); else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('load', onLoad); };
  }, []);
  return (
    <AnimatePresence>
      {on && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 px-6" style={{ background: '#121212' }}>
          <p className="text-xl font-extrabold tracking-wide text-white">Loading...</p>
          <p className="text-base font-bold tabular-nums" style={{ color: '#c084fc' }}>{p}%</p>
          <div className="mt-2 w-full max-w-sm h-9 rounded-full p-[4px]" style={{ border: '2px solid #9333ea', background: '#0e0e10' }}>
            <div className="w-full h-full rounded-full overflow-hidden" style={{ background: '#231c33' }}>
              <div className="relative h-full rounded-full" style={{ width: `${p}%`, background: 'linear-gradient(100deg,#b469ff 0%,#a855f7 18%,#8b1cf6 45%,#8b1cf6 100%)',
                boxShadow: '0 0 18px rgba(147,51,234,.8), inset 0 -4px 6px rgba(76,5,200,.6)' }}>
                <span className="absolute top-[3px] left-3 right-3 h-[3px] rounded-full" style={{ background: 'rgba(255,255,255,.55)', filter: 'blur(1px)' }} />
              </div>
            </div>
          </div>
        </motion.div>)}
    </AnimatePresence>
  );
}