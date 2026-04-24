import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, MessageCircle, Zap, Factory, Layers, Droplets, Activity, Shield } from 'lucide-react';
import { INDUSTRIES, waMsg } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Industries Served — Power, Sugar, Oil & Gas, Petrochemical',
  description: 'Keshav Enterprises serves power plants, sugar mills, paper mills, oil & gas, petrochemical, and agro industries with specialized turbine engineering and industrial products.',
  alternates: { canonical: 'https://keshaventerprises.in/industries' },
  openGraph: { title: 'Industries Served | Keshav Enterprises', description: '6 industries served across India with specialist turbine engineering.' },
};

const INDUSTRY_ICONS: Record<string, React.ElementType> = {
  ind_1: Zap, ind_2: Factory, ind_3: Layers, ind_4: Droplets, ind_5: Activity, ind_6: Shield,
};

export default function IndustriesPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-[#0A192F] text-white pt-32 pb-24 border-b-8 border-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem]" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight drop-shadow-lg">Industries We Serve</h1>
          <div className="w-24 h-1.5 bg-blue-500 mb-8 rounded-full" aria-hidden="true" />
          <p className="text-slate-300 font-medium max-w-3xl mx-auto text-xl md:text-2xl leading-relaxed">
            Specialized turbine engineering and industrial product solutions across six major industry verticals.
          </p>
        </div>
      </div>

      {/* Industries */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-12">
          {INDUSTRIES.map((ind, index) => {
            const Icon = INDUSTRY_ICONS[ind.id] ?? Factory;
            const isReversed = index % 2 !== 0;
            return (
              <article key={ind.id} className="rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-slate-300/60 transition-all duration-500 group border border-slate-200 bg-white">
                <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>

                  {/* Left panel: image + infographic overlay */}
                  <div className="lg:w-2/5 relative overflow-hidden min-h-[380px] lg:min-h-[440px] flex-shrink-0">
                    {ind.image && (
                      <Image src={ind.image} alt="" fill className="object-cover" style={{ opacity: 0.90 }}
                        sizes="(max-width: 1024px) 100vw, 40vw" aria-hidden="true" />
                    )}
                    <div className={`absolute inset-0 bg-gradient-to-br ${ind.color}`} />
                    <div className="absolute inset-0 bg-[#0A192F]/60" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,25,47,0.5)_100%)]" />

                    {/* Infographic content */}
                    <div className="relative z-10 w-full h-full p-10 flex flex-col items-center justify-center gap-6">
                      <div className="w-24 h-24 bg-white/15 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/25 shadow-2xl group-hover:scale-110 group-hover:bg-white/25 transition-all duration-500">
                        <Icon className="w-12 h-12 text-white drop-shadow-lg" aria-hidden="true" />
                      </div>
                      <div className="text-center">
                        <h2 className="text-3xl font-black text-white tracking-tight drop-shadow-lg leading-tight mb-3">{ind.title}</h2>
                        <div className="h-1 w-16 rounded-full mx-auto mb-4 bg-white/50" />
                        <p className={`text-sm font-black ${ind.accent} bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full uppercase tracking-widest border border-white/10 drop-shadow`}>
                          {ind.turbines}
                        </p>
                      </div>
                      <div className="flex flex-wrap justify-center gap-2 max-w-xs">
                        {ind.useCases.slice(0, 3).map((uc, i) => (
                          <span key={i} className="text-[10px] font-black text-white/90 bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full uppercase tracking-wide">
                            {uc.split(' ').slice(0, 3).join(' ')}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right panel: details */}
                  <div className="lg:w-3/5 p-10 lg:p-14 flex flex-col justify-center bg-white">
                    <div className="inline-flex items-center gap-2 mb-6">
                      <div className={`w-2 h-2 rounded-full ${ind.accentBg}`} />
                      <span className={`text-xs font-black ${ind.accent} uppercase tracking-widest`}>Industry Focus</span>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-5 leading-tight">{ind.title}</h3>
                    <p className="text-slate-600 font-medium text-base leading-relaxed mb-8 border-l-4 border-slate-200 pl-5">{ind.desc}</p>
                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-5">Key Applications &amp; Products</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                      {ind.useCases.map((uc, i) => (
                        <li key={i} className="flex items-start gap-3 bg-slate-50 rounded-xl px-4 py-3 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-colors">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${ind.accent}`} aria-hidden="true" />
                          <span className="text-slate-700 font-medium text-sm leading-snug">{uc}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100">
                      <Link href="/contact" aria-label={`Get a quote for ${ind.title} services`}
                        className="flex-1 bg-slate-900 text-white px-8 py-4 rounded-xl font-black hover:bg-blue-600 transition-all shadow-sm flex items-center justify-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 group/btn">
                        Get a Quote <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
                      </Link>
                      <a href={waMsg(`Hello KESHAV ENTERPRISES, I need engineering services for my ${ind.title} facility.`)}
                        target="_blank" rel="noopener noreferrer"
                        aria-label={`WhatsApp inquiry for ${ind.title}`}
                        className="flex-1 bg-[#25D366] text-white px-8 py-4 rounded-xl font-black hover:bg-[#1ebe5d] transition-all flex items-center justify-center gap-3 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
                        <MessageCircle className="w-5 h-5" aria-hidden="true" /> WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
