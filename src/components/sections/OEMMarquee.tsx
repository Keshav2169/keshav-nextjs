import { Factory } from 'lucide-react';
import { OEMS } from '@/data/site-data';

const doubled = [...OEMS, ...OEMS];

export function OEMMarquee() {
  return (
    <section
      className="bg-white py-12 md:py-16 border-b border-slate-100 overflow-hidden"
      aria-label="OEM brands we are compatible with"
    >
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-center text-sm font-black text-slate-400 uppercase tracking-widest">
          OEM-Compatible &amp; Trusted By Industry Leaders
        </p>
      </div>

      <div className="relative w-full overflow-hidden" aria-hidden="true">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 w-24 md:w-48 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-24 md:w-48 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="ke-marquee gap-8 md:gap-16 px-4 items-center">
          {doubled.map((oem, i) => (
            <div
              key={i}
              className="flex items-center justify-center shrink-0 w-40 md:w-56 h-20 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-colors group"
            >
              <div className="flex items-center gap-3 w-full justify-center">
                <Factory className="w-6 h-6 text-slate-300 group-hover:text-blue-400 transition-colors shrink-0" />
                <span className="text-sm md:text-base font-black text-slate-500 group-hover:text-slate-700 tracking-widest uppercase truncate transition-colors">
                  {oem}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
