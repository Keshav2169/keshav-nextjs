import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, waMsg } from '@/data/site-data';

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <a href={`tel:${CONTACT_INFO.phones[0].replace(/\s/g, '')}`}
        className="flex items-center gap-2 bg-white border border-slate-200 text-slate-900 px-4 py-3 rounded-full shadow-lg hover:bg-slate-50 hover:scale-105 transition-all group font-bold text-sm"
        aria-label={`Call Keshav Enterprises: ${CONTACT_INFO.phones[0]}`}>
        <Phone className="w-4 h-4 text-blue-600" aria-hidden="true" />
        <span className="hidden group-hover:block">{CONTACT_INFO.phones[0]}</span>
      </a>
      <a href={waMsg('Hi KESHAV ENTERPRISES, I would like to request a technical quote.')}
        target="_blank" rel="noopener noreferrer"
        aria-label="Chat with Keshav Enterprises on WhatsApp"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:bg-[#1ebe5d] hover:scale-110 transition-all duration-300 group relative">
        <MessageCircle className="w-7 h-7" aria-hidden="true" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-sm font-bold px-4 py-2 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Chat with an Engineer</span>
      </a>
    </div>
  );
}
