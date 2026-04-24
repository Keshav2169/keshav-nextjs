import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { waMsg } from '@/data/site-data';

export function CTASection() {
  return (
    <section className="bg-blue-600 py-20" aria-labelledby="cta-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="cta-heading" className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">Ready to Get Started?</h2>
        <p className="text-blue-100 font-medium text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Talk to our engineering team about your specific turbine or plant requirements.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link href="/contact"
            className="bg-white text-blue-600 px-10 py-5 rounded-xl font-black text-lg hover:bg-blue-50 transition-all shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            Request a Technical Quote
          </Link>
          <a href={waMsg('Hi KESHAV ENTERPRISES, I would like to discuss a project requirement.')}
            target="_blank" rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-10 py-5 rounded-xl font-black text-lg hover:bg-[#1ebe5d] transition-all flex items-center justify-center gap-3 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300">
            <MessageCircle className="w-6 h-6" aria-hidden="true" /> WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
}
