import Link from 'next/link';
import { ArrowRight, Cog, Wrench, Hexagon, Activity, Droplets, Target } from 'lucide-react';
import { SERVICES } from '@/data/site-data';

const SERVICE_ICONS: Record<string, React.ElementType> = {
  srv_1: Cog, srv_2: Wrench, srv_3: Hexagon, srv_4: Activity, srv_5: Droplets, srv_6: Target,
};

export function ServicesPreview() {
  return (
    <section className="py-24 md:py-32 bg-white border-t border-slate-200" aria-labelledby="services-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="services-preview-heading" className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Technical Services</h2>
          <div className="w-24 h-1.5 bg-blue-600 rounded-full mx-auto mb-6" aria-hidden="true" />
          <p className="text-slate-600 font-medium text-xl max-w-3xl mx-auto leading-relaxed">End-to-end turbine lifecycle services from erection through overhauling to precision reverse engineering.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Cog;
            return (
              <div key={service.id} className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-300 hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all">
                  <Icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight">{service.title}</h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed mb-6">{service.desc}</p>
                <Link href="/services" aria-label={`Learn more about ${service.title}`}
                  className="text-blue-600 font-bold text-sm flex items-center group-hover:gap-2 transition-all focus:outline-none focus-visible:underline">
                  Learn More <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Link href="/services" className="bg-slate-900 text-white px-10 py-5 rounded-xl font-black text-lg hover:bg-blue-600 transition-all shadow-lg inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            View All Services <ArrowRight className="inline ml-3 w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
