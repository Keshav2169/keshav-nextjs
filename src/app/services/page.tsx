import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, MessageCircle, Cog, Wrench, Hexagon, Activity, Droplets, Target } from 'lucide-react';
import { SERVICES, FAQ_SCHEMA, waMsg } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Turbine Services — Overhauling, Erection & Reverse Engineering',
  description: 'Complete turbine overhauling, reverse engineering, erection & commissioning, dynamic balancing, lube oil flushing, and machine alignment for steam turbines 5 kW to 27 MW.',
  alternates: { canonical: 'https://keshaventerprises.in/services' },
  openGraph: { title: 'Turbine Services | Keshav Enterprises', description: '6 specialist turbine engineering services across India.' },
};

const SERVICE_ICONS: Record<string, React.ElementType> = {
  srv_1: Cog, srv_2: Wrench, srv_3: Hexagon, srv_4: Activity, srv_5: Droplets, srv_6: Target,
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      {/* Page header */}
      <div className="bg-[#0A192F] text-white pt-32 pb-24 border-b-8 border-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem]" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight drop-shadow-lg">Technical Services</h1>
          <div className="w-24 h-1.5 bg-blue-500 mb-8 rounded-full" aria-hidden="true" />
          <p className="text-slate-300 font-medium max-w-3xl mx-auto text-xl md:text-2xl leading-relaxed">
            Specialized mechanical solutions for industrial rotating equipment from 5 kW to 27 MW — ensuring peak reliability across power generation, sugar mills, paper mills, refineries, and petrochemical industries.
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="space-y-32">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Cog;
            const isReversed = index % 2 !== 0;
            return (
              <div key={service.id} className={`flex flex-col md:flex-row gap-16 items-start group ${isReversed ? 'md:flex-row-reverse' : ''}`}>
                {/* Image panel */}
                <div className="md:w-2/5 w-full shrink-0">
                  <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500 sticky top-28 relative bg-[#0A192F]">
                    {service.image && (
                      <Image src={service.image} alt={service.title} fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 40vw" />
                    )}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px]" aria-hidden="true" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/95 via-[#0A192F]/20 to-transparent z-10" />

                    {/* Badge */}
                    <div className="absolute top-5 left-5 z-20">
                      <div className="flex items-center gap-3 bg-[#0A192F]/70 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-xl shadow-lg">
                        <div className="w-9 h-9 bg-blue-600/20 rounded-lg flex items-center justify-center border border-blue-500/30 shrink-0">
                          <Icon className="w-5 h-5 text-blue-400" aria-hidden="true" />
                        </div>
                        <span className="text-white font-black text-xs uppercase tracking-widest leading-tight">{service.title}</span>
                      </div>
                    </div>

                    {/* OEM chips */}
                    {service.oems && (
                      <div className="absolute bottom-0 left-0 right-0 z-20 p-5">
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">OEM Expertise</p>
                        <div className="flex flex-wrap gap-1.5">
                          {service.oems.slice(0, 6).map((oem) => (
                            <span key={oem} className="text-[10px] font-black text-slate-200 bg-slate-800/80 backdrop-blur-sm px-2.5 py-1 rounded-full uppercase tracking-wide border border-white/10">{oem}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content panel */}
                <div className="md:w-3/5 w-full">
                  <div className="text-blue-600 font-black tracking-widest text-sm uppercase mb-5 flex items-center" aria-hidden="true">
                    <span className="w-10 h-0.5 bg-blue-600 mr-4" /> Service {String(index + 1).padStart(2, '0')}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">{service.title}</h2>
                  <p className="text-slate-600 font-medium text-lg mb-8 leading-relaxed">{service.desc}</p>

                  <div className="mb-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="bg-slate-900 px-6 py-4">
                      <h3 className="font-black text-white text-sm uppercase tracking-widest">What We Deliver</h3>
                    </div>
                    <ul className="divide-y divide-slate-100">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-start px-6 py-4 hover:bg-blue-50/30 transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-blue-500 mr-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="text-slate-700 font-medium text-sm leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact"
                    className="inline-flex items-center border-2 border-slate-900 text-slate-900 px-8 py-4 rounded-xl font-black text-lg hover:bg-slate-900 hover:text-white transition-colors shadow-sm hover:shadow-lg group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">
                    Inquire About This Service <ArrowRight className="ml-3 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black text-white tracking-tight mb-6">24×7 Emergency Breakdown Support</h2>
          <p className="text-blue-100 font-medium text-xl max-w-2xl mx-auto mb-10">Our engineers are stationed at multiple locations across India. Call or WhatsApp for immediate assistance.</p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link href="/contact" className="bg-white text-blue-600 px-10 py-5 rounded-xl font-black text-lg hover:bg-blue-50 transition-all shadow-lg">
              Request Service Quote
            </Link>
            <a href={waMsg('Hi KESHAV ENTERPRISES, we have an emergency breakdown. Please assist immediately.')}
              target="_blank" rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-10 py-5 rounded-xl font-black text-lg hover:bg-[#1ebe5d] transition-all flex items-center justify-center gap-3 shadow-lg">
              <MessageCircle className="w-6 h-6" aria-hidden="true" /> Emergency WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
