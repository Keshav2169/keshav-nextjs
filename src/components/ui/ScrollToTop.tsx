'use client';
import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-32 right-6 z-40 w-11 h-11 bg-slate-800/80 backdrop-blur-sm text-white rounded-full shadow-lg hover:bg-blue-600 hover:scale-110 transition-all duration-300 flex items-center justify-center border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
