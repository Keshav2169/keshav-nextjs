import { Clock, Settings, TrendingUp, Users } from 'lucide-react';

const STATS = [
  { Icon: Clock, stat: '20+', label: 'Years Experience', sub: 'In turbine engineering' },
  { Icon: Settings, stat: '10+', label: 'OEM Brands', sub: 'Triveni, Siemens, BHEL & more' },
  { Icon: TrendingUp, stat: '27 MW', label: 'Max Turbine', sub: '5 kW to 27 MW range' },
  { Icon: Users, stat: '24×7', label: 'Emergency Support', sub: 'Multi-location response' },
];

export function StatsSection() {
  return (
    <section className="bg-slate-900 py-12 md:py-14 border-b border-slate-800" aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">Company statistics</h2>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map(({ Icon, stat, label, sub }, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
                <Icon className="w-6 h-6 text-blue-400" aria-hidden="true" />
              </div>
              <div className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-1">{stat}</div>
              <div className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-1">{label}</div>
              <div className="text-xs text-slate-500 font-medium">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
