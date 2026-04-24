import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, waMsg } from '@/data/site-data';

export function MobileWhatsAppBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex">
      <a
        href={`tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}`}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-slate-900 font-black text-sm border-r border-slate-200 hover:bg-slate-50 active:bg-slate-100 transition-colors"
        aria-label={`Call ${CONTACT_INFO.phones[0]}`}
      >
        <Phone className="w-4 h-4 text-blue-600" aria-hidden="true" />
        Call Now
      </a>
      <a
        href={waMsg('Hi KESHAV ENTERPRISES, I would like to request a technical quote.')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#25D366] text-white font-black text-sm hover:bg-[#1ebe5d] active:bg-[#17a84f] transition-colors"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
