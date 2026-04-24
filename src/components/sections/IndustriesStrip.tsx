import Link from 'next/link';
import { ArrowRight, Zap, Factory, Layers, Droplets, Activity, Shield } from 'lucide-react';
import { INDUSTRIES } from '@/data/site-data';

const ICONS: Record<string, React.ElementType> = {
  ind_1: Zap, ind_2: Factory, ind_3: Layers,
  ind_4: Droplets, ind_5: Activity, ind_6: Shield,
};

export function IndustriesStrip() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200" aria-labelledby="industries-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <h2 id="industries-heading" className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Industries We Serve
            </h2>
            <div className="w-24 h-1.5 bg-blue-600 rounded-full" aria-hidden="true" />
          </div>
          <Link
            href="/industries"
            className="hidden sm:flex items-center font-black text-blue-600 hover:text-blue-800 transition-colors text-lg tracking-tight group focus:outline-none focus-visible:underline"
          >
            All Industries <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind) => {
            const Icon = ICONS[ind.id] ?? Factory;
            return (
              <Link
                key={ind.id}
                href="/industries"
                className={`group relative rounded-2xl overflow-hidden border bg-gradient-to-br ${ind.color} ${ind.border} p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-5 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                  <Icon className={`w-7 h-7 ${ind.accent}`} aria-hidden="true" />
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">{ind.title}</h3>

                <p className={`text-xs font-black ${ind.accent} uppercase tracking-widest mb-4`}>{ind.turbines}</p>

                <p className="text-slate-600 font-medium text-sm leading-relaxed line-clamp-3 mb-5">
                  {ind.desc}
                </p>

                <div className="flex items-center text-sm font-black text-blue-600 group-hover:gap-2 transition-all">
                  View Applications
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/industries"
            className="w-full max-w-sm bg-slate-900 text-white px-6 py-4 rounded-xl font-black hover:bg-blue-600 transition-all shadow-md flex items-center justify-center text-base"
          >
            All Industries <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
