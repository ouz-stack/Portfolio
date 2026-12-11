'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
export default function Loader() {
  const [on, setOn] = useState(true);
  useEffect(() => { const t = setTimeout(() => setOn(false), 1100); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {on && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4" style={{ background: 'var(--bg)' }}>
          <div className="w-14 h-14 rounded-full border-2 border-line border-t-brand animate-spin" />
          <p className="text-xs tracking-[.3em] text-brand font-semibold">AA</p>
        </motion.div>)}
    </AnimatePresence>
  );
}
