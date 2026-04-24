'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, LifeBuoy, Shield, Wrench, Factory, Zap, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, waMsg } from '@/data/site-data';

function MakeInIndiaBadge() {
  return (
    <div className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-md border border-white/20 shadow-xl w-fit" role="img" aria-label="Make In India — Vocal For Local">
      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center"><Zap className="w-4 h-4 text-white" /></div>
      <div className="flex flex-col justify-center border-l border-white/20 pl-3">
        <span className="text-white font-black text-sm leading-none uppercase tracking-widest">Make In India</span>
        <span className="text-white text-[11px] font-extrabold leading-none uppercase tracking-wider mt-1">Vocal For Local</span>
      </div>
    </div>
  );
}

function IndiaMartBadge() {
  return (
    <a href={CONTACT_INFO.indiamart} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-md border border-white/20 shadow-xl hover:bg-white/10 transition-colors cursor-pointer w-fit">
      <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700">
        <CheckCircle2 className="w-4 h-4 text-green-400" />
      </div>
      <div className="flex flex-col justify-center border-l border-white/20 pl-3">
        <span className="text-white font-black text-sm leading-none tracking-widest">IndiaMART Verified</span>
        <span className="text-yellow-400 text-[10px] font-extrabold leading-none uppercase tracking-wider mt-1.5">
          &#9733;&#9733;&#9733;&#9733;&#9733; <span className="text-blue-200 ml-1.5 tracking-widest">4.3/5 RATING</span>
        </span>
      </div>
    </a>
  );
}

export function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t); }, []);

  const cards = [
    { label: 'Proven Experience', Icon: Shield, title: '5 kW – 27 MW', sub: 'Power range for erection, overhauling, and reverse engineering.', ml: '' },
    { label: 'Technical Services', Icon: Wrench, title: 'Zero Downtime', sub: '24x7 emergency support & 10 OEM-compatible turbine brands covered.', ml: 'ml-12' },
    { label: 'Precision Products', Icon: Factory, title: 'OEM-Grade Spares', sub: '3D scanning, CMM & PMI for reverse-engineered ISO/API parts.', ml: 'ml-4' },
  ];

  return (
    <section className="relative bg-[#0A192F] min-h-[92vh] flex items-center pt-24 pb-12 overflow-hidden" aria-labelledby="hero-heading">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image src="/hero-background.png" alt="" fill priority className="object-cover opacity-90" unoptimized />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/40 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/30 rounded-full blur-[128px]" />
        <div className="absolute inset-0 bg-[#0A192F]/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/95 via-[#0A192F]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/95 via-transparent to-transparent z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 w-full flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="w-full lg:w-3/5">
          <div className={`transform transition-all duration-1000 ease-out ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <MakeInIndiaBadge />
              <IndiaMartBadge />
            </div>
            <h1 id="hero-heading" className="text-5xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[1.05] tracking-tighter mb-6 drop-shadow-2xl">
              Precision Engineering for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">Maximum Uptime.</span>
            </h1>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-r-2xl border-l-4 border-l-cyan-400 p-5 mb-10 max-w-xl shadow-xl">
              <p className="text-lg md:text-xl text-slate-200 font-medium leading-relaxed">
                Complete overhauling &amp; maintenance, rapid reverse engineering, and OEM-compatible turbine spares for turbines from 5 kW to 27 MW. Trusted across India&apos;s power generation and process industries.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5">
              <Link href="/contact"
                className="bg-blue-600 text-white px-8 py-4 md:py-5 rounded-xl font-black hover:bg-blue-500 transition-all flex items-center justify-center text-lg md:text-xl shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] group tracking-tight hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
                Request Technical Quote <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" aria-hidden="true" />
              </Link>
              <a href={waMsg('Hi KESHAV ENTERPRISES, we have an emergency breakdown. Please assist immediately.')}
                target="_blank" rel="noopener noreferrer"
                className="bg-white/5 text-white border border-white/20 px-8 py-4 md:py-5 rounded-xl font-bold hover:bg-white/10 transition-all flex items-center justify-center text-lg backdrop-blur-md hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <LifeBuoy className="mr-3 w-6 h-6 text-cyan-400" aria-hidden="true" /> Emergency Breakdown
              </a>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-2/5 hidden lg:flex flex-col gap-6" aria-hidden="true">
          {cards.map(({ label, Icon, title, sub, ml }, i) => (
            <div key={i} className={`bg-gradient-to-br from-[#0A192F]/80 to-slate-900/80 backdrop-blur-xl border border-white/10 p-7 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-1000 hover:border-blue-400/40 hover:-translate-y-2 ${ml} ${loaded ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'}`}>
              <div className="flex justify-between items-start mb-3">
                <div className="text-blue-300 text-xs font-black uppercase tracking-widest">{label}</div>
                <Icon className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-3xl font-black text-white tracking-tighter mb-2">{title}</div>
              <div className="text-sm text-slate-400 font-medium">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
