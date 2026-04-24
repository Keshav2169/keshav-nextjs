import { Shield } from 'lucide-react';

const CAPABILITIES = [
  'Reduced lead times vs. OEM sourcing (Triveni, Siemens, BHEL)',
  'Material upgrades: Duplex, Incoloy, Inconel, Titanium, Hastelloy',
  'ISO/API standard dynamic balancing (50–2,000 kg capacity)',
  'Custom expansion bellows (DN 15–12,000, up to 150 barg)',
  'Filter elements per ISO 16889, API 614, ASME & EN standards',
  'Lube oil systems per ISO 4406:99 cleanliness classification',
];

export function CapabilitiesSection() {
  return (
    <section className="py-24 md:py-32 bg-slate-50 border-t border-slate-200" aria-labelledby="capabilities-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <h2 id="capabilities-heading" className="text-slate-900 text-4xl md:text-5xl font-black mb-6 tracking-tight">Precision Manufacturing.</h2>
          <div className="w-24 h-1.5 bg-blue-600 mb-8 rounded-full mx-auto md:mx-0" aria-hidden="true" />
          <p className="text-slate-600 font-medium text-xl mb-12 leading-relaxed">
            We manufacture high-tolerance turbine spares, industrial strainers, and metallic expansion bellows (DN 15 to DN 12,000). Using 3D laser scanning, CMM, and PMI testing, we recreate obsolete components to exact specifications, drastically reducing plant downtime.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left" aria-label="Manufacturing capabilities">
            {CAPABILITIES.map((item, i) => (
              <li key={i} className="flex items-start bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all">
                <Shield className="w-7 h-7 text-blue-500 mr-4 shrink-0" aria-hidden="true" />
                <span className="text-slate-800 font-bold text-base leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
