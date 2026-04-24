import Link from 'next/link';
import {
  ChevronRight, Phone, Mail, MapPin, Settings,
  Zap, CheckCircle2, ExternalLink,
} from 'lucide-react';
import { NAV_LINKS, CONTACT_INFO } from '@/data/site-data';

function MakeInIndiaBadge() {
  return (
    <div
      className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-md border border-white/20 shadow-xl w-fit"
      role="img"
      aria-label="Make In India — Vocal For Local"
    >
      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shrink-0">
        <Zap className="w-4 h-4 text-white" aria-hidden="true" />
      </div>
      <div className="flex flex-col justify-center border-l border-white/20 pl-3">
        <span className="text-white font-black text-sm leading-none uppercase tracking-widest">Make In India</span>
        <span className="text-white text-[11px] font-extrabold leading-none uppercase tracking-wider mt-1">Vocal For Local</span>
      </div>
    </div>
  );
}

function IndiaMartBadge() {
  return (
    <a
      href={CONTACT_INFO.indiamart}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View Keshav Enterprises on IndiaMART — Verified Supplier 4.3/5 rating"
      className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-md border border-white/20 shadow-xl hover:bg-white/10 transition-colors cursor-pointer w-fit group"
    >
      <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700 shrink-0">
        <CheckCircle2 className="w-4 h-4 text-green-400" aria-hidden="true" />
      </div>
      <div className="flex flex-col justify-center border-l border-white/20 pl-3">
        <span className="text-white font-black text-sm leading-none tracking-widest">IndiaMART Verified</span>
        <span className="text-yellow-400 text-[10px] font-extrabold leading-none uppercase tracking-wider mt-1.5" aria-label="4.3 out of 5 stars">
          &#9733;&#9733;&#9733;&#9733;&#9733;{' '}
          <span className="text-blue-200 ml-1.5 tracking-widest">4.3/5 RATING</span>
        </span>
      </div>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0A192F] text-slate-300 pt-20 pb-8 border-t-[8px] border-blue-600" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center space-x-3 group mb-6 focus:outline-none focus-visible:underline">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center border border-blue-400/30 shrink-0">
                <Settings className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div className="font-black text-xl tracking-tight text-white flex items-center">
                KESHAV ENTERPRISES<span className="text-blue-500 ml-0.5" aria-hidden="true">.</span>
              </div>
            </Link>
            <p className="text-slate-300 font-medium text-sm leading-relaxed mb-8">
              20+ years of excellence in industrial turbine engineering, reverse engineering,
              and precision manufacturing. Delivering reliability to power, sugar, and process
              industries across India.
            </p>
            <div className="flex flex-col space-y-4">
              <MakeInIndiaBadge />
              <IndiaMartBadge />
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links">
            <h3 className="text-lg font-bold mb-6 text-white tracking-tight">Quick Links</h3>
            <div className="w-12 h-1 bg-blue-600 mb-6" aria-hidden="true" />
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all flex items-center text-sm focus:outline-none focus-visible:underline"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-blue-500" aria-hidden="true" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white tracking-tight">Our Services</h3>
            <div className="w-12 h-1 bg-blue-600 mb-6" aria-hidden="true" />
            <ul className="space-y-4">
              {[
                'Overhauling & Maintenance',
                'Reverse Engineering',
                'Turbine Erection',
                'Spares Manufacturing',
                'Dynamic Balancing',
                'Lube Oil Flushing',
              ].map((s) => (
                <li key={s} className="text-slate-300 font-medium text-sm flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 shrink-0" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white tracking-tight">Contact Us</h3>
            <div className="w-12 h-1 bg-blue-600 mb-6" aria-hidden="true" />
            <address className="not-italic">
              <ul className="space-y-6">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-blue-500 mr-3 mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="text-slate-300 font-medium text-sm leading-relaxed">{CONTACT_INFO.address}</span>
                </li>
                <li className="flex items-start">
                  <Phone className="w-5 h-5 text-blue-500 mr-3 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="text-slate-300 font-medium text-sm space-y-1">
                    {CONTACT_INFO.phones.map((p) => (
                      <div key={p}>
                        <a href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-white transition-colors">{p}</a>
                      </div>
                    ))}
                  </div>
                </li>
                <li className="flex items-start">
                  <Mail className="w-5 h-5 text-blue-500 mr-3 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="text-slate-300 font-medium text-sm space-y-1">
                    <div>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors break-all">{CONTACT_INFO.email}</a>
                    </div>
                    <div>
                      <a href={`mailto:${CONTACT_INFO.marketingEmail}`} className="hover:text-white transition-colors break-all">{CONTACT_INFO.marketingEmail}</a>
                    </div>
                  </div>
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Social + copyright */}
        <div className="border-t border-slate-700/60 pt-10 mb-8">
          <div className="flex flex-col items-center mb-8">
            <p className="text-xs font-black text-slate-500 uppercase tracking-[0.25em] mb-5">Connect With Us</p>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              {/* LinkedIn */}
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Keshav Enterprises on LinkedIn"
                className="relative group flex items-center gap-4 bg-[#0A66C2]/10 hover:bg-[#0A66C2] border border-[#0A66C2]/30 hover:border-[#0A66C2] px-6 py-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(10,102,194,0.5)] min-w-[220px]"
              >
                <div className="w-11 h-11 bg-[#0A66C2] rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-black text-[#4FA3F7] group-hover:text-blue-100 uppercase tracking-[0.2em] leading-none mb-1 transition-colors">LinkedIn</span>
                  <span className="text-base font-black text-white leading-tight">{CONTACT_INFO.linkedinHandle}</span>
                  <span className="text-[10px] text-slate-400 group-hover:text-blue-200 font-medium mt-0.5 transition-colors">View Profile →</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-white/60 ml-auto shrink-0 transition-colors" aria-hidden="true" />
              </a>

              {/* Instagram */}
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Keshav Enterprises on Instagram"
                className="relative group flex items-center gap-4 bg-[#E1306C]/10 hover:bg-gradient-to-br hover:from-[#833ab4] hover:via-[#fd1d1d] hover:to-[#fcb045] border border-[#E1306C]/30 hover:border-transparent px-6 py-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(225,48,108,0.45)] min-w-[220px]"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-lg bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045]">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-black text-[#f472b6] group-hover:text-pink-100 uppercase tracking-[0.2em] leading-none mb-1 transition-colors">Instagram</span>
                  <span className="text-base font-black text-white leading-tight">{CONTACT_INFO.instagramHandle}</span>
                  <span className="text-[10px] text-slate-400 group-hover:text-pink-100 font-medium mt-0.5 transition-colors">View Profile →</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-white/60 ml-auto shrink-0 transition-colors" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6 border-t border-slate-800/60">
            <p className="text-slate-500 font-medium text-sm">
              © {new Date().getFullYear()} KESHAV ENTERPRISES. GST: {CONTACT_INFO.gst}. All rights reserved.
            </p>
            <p className="text-slate-600 font-medium text-xs">
              Shamli, Uttar Pradesh, India — Power · Sugar · Process Industries
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
