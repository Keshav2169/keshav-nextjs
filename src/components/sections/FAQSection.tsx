'use client';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const FAQS = [
  {
    q: 'What turbine makes does Keshav Enterprises service?',
    a: 'We service all major turbine makes including Triveni, Siemens, BHEL, Belliss & Morcom, Maxwatt, Man Turbo, Chola Turbo, DLF-Skoda, KKK, and ABB — covering turbines from 5 kW to 27 MW.',
  },
  {
    q: 'Do you offer emergency turbine breakdown support?',
    a: 'Yes. We provide 24×7 emergency turbine breakdown support with engineers stationed at multiple locations across India. Contact us on WhatsApp at +91 6397363268 for immediate assistance.',
  },
  {
    q: 'What is the power range of turbines you can overhaul?',
    a: 'We handle steam turbines from 5 kW to 27 MW — both back-pressure and condensing types, horizontal and vertical, single and multi-stage.',
  },
  {
    q: 'Can you reverse engineer obsolete turbine parts?',
    a: 'Yes. Using 3D laser scanners, CMM coordinate measuring machines, and PMI material testing, we reverse engineer obsolete turbine components to exact OEM dimensional and material standards.',
  },
  {
    q: 'What standards do your products comply with?',
    a: 'Our products comply with ISO 16889, API 614, API 670, ASME VIII Div.1, ASME B31.1/B31.3, EN 14917, EJMA, PED 2014/68/EC, and ISO 4406:99 depending on product type.',
  },
  {
    q: 'Where is Keshav Enterprises located?',
    a: 'We are located at Dayanand Nagar Gali No.2, Near Subash Ki Chakki, Shamli – 247776, Uttar Pradesh, India. We serve clients nationwide.',
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white border-t border-slate-200" aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="faq-heading" className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1.5 bg-blue-600 rounded-full mx-auto mb-6" aria-hidden="true" />
          <p className="text-slate-600 font-medium text-xl max-w-2xl mx-auto leading-relaxed">
            Common questions from plant engineers and purchase managers across India.
          </p>
        </div>

        <dl className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open === i ? 'border-blue-300 shadow-lg shadow-blue-900/5' : 'border-slate-200 hover:border-blue-200'}`}>
              <dt>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset"
                >
                  <span className="text-slate-900 font-black text-base md:text-lg tracking-tight pr-4">{faq.q}</span>
                  <ChevronRight
                    className={`w-5 h-5 text-blue-500 shrink-0 transition-transform duration-300 ${open === i ? 'rotate-90' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </dt>
              {open === i && (
                <dd className="px-6 pb-6 pt-1 bg-blue-50/30 border-t border-blue-100">
                  <p className="text-slate-700 font-medium leading-relaxed">{faq.a}</p>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
