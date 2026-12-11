'use client';
import { useEffect, useRef } from 'react';
export default function CursorGlow() {
  const r = useRef(null);
  useEffect(() => {
    const m = (e) => { if (r.current) r.current.style.background = `radial-gradient(350px at ${e.clientX}px ${e.clientY}px, rgba(99,102,241,.16), transparent 70%)`; };
    window.addEventListener('mousemove', m); return () => window.removeEventListener('mousemove', m);
  }, []);
  return <div ref={r} className="fixed inset-0 pointer-events-none z-30" />;
}
