import { Award, CheckCircle2, MapPin, Clock } from 'lucide-react';

const TRUST_ITEMS = [
  {
    Icon: Award,
    title: 'IndiaMART TrustSeal',
    value: '4.3 / 5',
    sub: 'Verified supplier · Consistent buyer feedback',
    accent: 'text-yellow-500',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
  },
  {
    Icon: CheckCircle2,
    title: 'Standards Compliance',
    value: 'ISO · API · ASME',
    sub: 'EN 14917 · EJMA · PED 2014/68/EC',
    accent: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    Icon: MapPin,
    title: 'Service Coverage',
    value: 'Pan-India',
    sub: 'UP · Punjab · Haryana · Maharashtra & beyond',
    accent: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
  {
    Icon: Clock,
    title: 'Emergency Response',
    value: '24 × 7',
    sub: 'Engineers at multiple locations nationwide',
    accent: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
];

const USPs = [
  'Ex-OEM engineers — Triveni, Siemens, BHEL, Belliss, Man Turbo, KKK, ABB',
  '3D laser scanning + CMM + PMI material testing for reverse engineering',
  'Dynamic balancing 50–2,000 kg to ISO 1940 / API 670',
  'Metallic expansion bellows DN 15 to DN 12,000 — up to 150 barg',
  'ISO 4406:99 lube oil flushing to cleanliness class 16/14/11',
  'Make In India manufacturer — shorter lead times vs. imported OEM spares',
];

export function TrustSection() {
  return (
    <section className="py-24 bg-[#0A192F] border-t border-slate-800" aria-labelledby="trust-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="trust-heading" className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
            Why Engineers Choose Us
          </h2>
          <div className="w-24 h-1.5 bg-blue-500 rounded-full mx-auto mb-6" aria-hidden="true" />
          <p className="text-slate-400 font-medium text-xl max-w-2xl mx-auto leading-relaxed">
            20+ years of precision engineering — backed by standards compliance, ex-OEM expertise, and verified buyer trust.
          </p>
        </div>

        {/* Trust cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {TRUST_ITEMS.map(({ Icon, title, value, sub, accent, bg, border }, i) => (
            <div key={i} className={`${bg} border ${border} rounded-2xl p-8 text-center hover:-translate-y-1 transition-all duration-300 shadow-sm`}>
              <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm border ${border}`}>
                <Icon className={`w-7 h-7 ${accent}`} aria-hidden="true" />
              </div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">{title}</p>
              <p className={`text-2xl font-black tracking-tight mb-1 ${accent}`}>{value}</p>
              <p className="text-xs text-slate-500 font-medium leading-snug">{sub}</p>
            </div>
          ))}
        </div>

        {/* USPs */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 md:p-14">
          <h3 className="text-2xl font-black text-white tracking-tight mb-8 text-center">
            Unique Capabilities — No Other Vendor Matches
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {USPs.map((usp, i) => (
              <li key={i} className="flex items-start gap-4 bg-white/5 rounded-xl px-5 py-4 border border-white/10 hover:border-blue-500/40 hover:bg-white/8 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-slate-300 font-medium text-sm leading-relaxed">{usp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
