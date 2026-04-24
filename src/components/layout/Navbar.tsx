'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Settings, MessageCircle, ChevronDown } from 'lucide-react';
import { NAV_LINKS, CONTACT_INFO, waMsg } from '@/data/site-data';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLElement>(null);

  // Scroll detection
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    h(); // run once on mount
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  // Click outside close
  useEffect(() => {
    if (!isOpen) return;
    const h = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [isOpen]);

  // Escape key close
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, []);

  // Close on route change
  useEffect(() => { setIsOpen(false); }, [pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isActive = useCallback((path: string) => {
    if (path === '/') return pathname === '/';
    if (pathname.startsWith('/product') && path === '/products') return true;
    if (pathname.startsWith('/blog/') && path === '/blog') return true;
    return pathname.startsWith(path);
  }, [pathname]);

  const navBg = scrolled ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm py-3' : 'bg-[#0A192F] border-transparent py-5';
  const logoText = scrolled ? 'text-slate-900' : 'text-white';
  const linkBase = scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-slate-300 hover:text-white';
  const linkActive = scrolled ? 'text-blue-600' : 'text-blue-400';
  const toggleColor = scrolled ? 'text-slate-900' : 'text-white';

  return (
    <nav
      ref={menuRef}
      role="navigation"
      aria-label="Main navigation"
      className={`fixed w-full z-50 transition-all duration-300 border-b ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link
            href="/"
            aria-label="Keshav Enterprises — Home"
            className="flex items-center space-x-3 group outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center border border-blue-400/30 group-hover:scale-105 transition-transform duration-500 shrink-0">
              <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
            </div>
            <div className={`font-black text-xl sm:text-2xl tracking-tight ${logoText} transition-colors duration-300 flex items-center`}>
              KESHAV ENTERPRISES
              <span className="text-blue-500 ml-0.5" aria-hidden="true">.</span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center space-x-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`text-sm font-bold uppercase tracking-widest transition-colors focus:outline-none focus-visible:underline ${
                  isActive(link.path) ? linkActive : linkBase
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-7 py-2.5 rounded font-bold hover:bg-blue-500 transition-all shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 whitespace-nowrap"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className={`lg:hidden p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${toggleColor}`}
          >
            {isOpen
              ? <X className="h-7 w-7" aria-hidden="true" />
              : <Menu className="h-7 w-7" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl border-t border-slate-100 max-h-[calc(100vh-70px)] overflow-y-auto"
          role="menu"
        >
          <div className="px-4 py-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                role="menuitem"
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`flex items-center justify-between w-full px-5 py-4 rounded-xl text-lg font-black tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive(link.path)
                    ? 'text-blue-600 bg-blue-50 border border-blue-100'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
                <ChevronDown className="w-4 h-4 -rotate-90 text-slate-400" aria-hidden="true" />
              </Link>
            ))}

            <div className="pt-4 space-y-3">
              <Link
                href="/contact"
                className="block w-full text-center bg-blue-600 text-white px-5 py-4 rounded-xl text-lg font-black hover:bg-blue-500 transition-colors"
              >
                Request Technical Quote
              </Link>
              <a
                href={waMsg('Hi KESHAV ENTERPRISES, I would like to get a technical quote.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white px-5 py-4 rounded-xl text-lg font-black hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* Bottom contact strip */}
          <div className="border-t border-slate-100 px-4 py-4 bg-slate-50 flex flex-col gap-1">
            {CONTACT_INFO.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">
                &#128222; {p}
              </a>
            ))}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors break-all">
              &#9993; {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
