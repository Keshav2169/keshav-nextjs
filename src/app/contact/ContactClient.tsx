'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, CheckCircle2, Paperclip, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, waMsg } from '@/data/site-data';

export default function ContactClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [iType, setIType] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Company name is required';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Valid email is required';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) e.phone = 'Valid phone number required (10+ digits)';
    if (!iType) e.iType = 'Please select an inquiry type';
    if (!details.trim() || details.length < 20) e.details = 'Please provide details (min 20 characters)';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});
    setStatus('loading');
    const msg = `*New RFQ from Keshav Enterprises Website*\n\n*Company:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n*Inquiry Type:* ${iType}\n\n*Details:*\n${details}`;
    setTimeout(() => { window.open(waMsg(msg), '_blank', 'noopener'); setStatus('success'); }, 800);
  };

  const inp = (err?: string) =>
    `w-full px-5 py-4 bg-slate-50 border rounded-xl font-medium text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${err ? 'border-red-400 bg-red-50' : 'border-slate-200'}`;

  return (
    <>
      {/* Header */}
      <div className="bg-[#0A192F] text-white pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem]" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Contact Engineering</h1>
          <div className="w-24 h-1.5 bg-blue-600 mb-6 rounded-full mx-auto" aria-hidden="true" />
          <p className="text-lg font-medium text-slate-300 max-w-2xl mx-auto">Reach our engineering team for technical specifications, reverse engineering quotes, or 24×7 emergency overhauling support.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Contact cards */}
          <div className="lg:col-span-1 space-y-6">
            {[
              {
                Icon: Phone, title: 'Direct Lines',
                content: <div className="space-y-2">{CONTACT_INFO.phones.map((p) => (<a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block text-slate-600 font-bold text-base hover:text-blue-600 transition-colors">{p}</a>))}</div>
              },
              {
                Icon: Mail, title: 'Email (RFQs)',
                content: <div className="space-y-2">{[CONTACT_INFO.email, CONTACT_INFO.marketingEmail].map((e) => (<a key={e} href={`mailto:${e}`} className="block text-slate-600 font-bold text-sm hover:text-blue-600 transition-colors break-all">{e}</a>))}</div>
              },
              {
                Icon: MapPin, title: 'Facility Address',
                content: <p className="text-slate-600 font-bold text-sm leading-relaxed">{CONTACT_INFO.address}</p>
              },
            ].map(({ Icon, title, content }, i) => (
              <div key={i} className="bg-white p-8 border border-slate-200 rounded-3xl shadow-sm flex items-start space-x-5 hover:border-blue-200 transition-colors">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100"><Icon className="w-7 h-7 text-blue-600" aria-hidden="true" /></div>
                <div><h3 className="font-black text-slate-900 text-lg mb-2">{title}</h3>{content}</div>
              </div>
            ))}

            {/* IndiaMART card */}
            <a href={CONTACT_INFO.indiamart} target="_blank" rel="noopener noreferrer"
              className="bg-slate-900 p-8 border border-slate-800 rounded-3xl shadow-lg flex items-start space-x-5 hover:border-blue-500 transition-colors group block w-full">
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center shrink-0 border border-slate-700 group-hover:border-blue-500/50 transition-colors">
                <CheckCircle2 className="w-7 h-7 text-green-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-black text-white text-lg mb-1">IndiaMART Verified</h3>
                <p className="text-yellow-400 font-bold text-sm mb-1.5" aria-label="4.3 out of 5 stars">★★★★★ <span className="text-slate-300 ml-1">4.3/5 Rating</span></p>
                <p className="text-blue-400 font-black text-xs uppercase tracking-widest">TrustSeal Supplier</p>
              </div>
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50">
              <div className="flex flex-col mb-8 border-b border-slate-100 pb-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Request a Technical Quote</h2>
                <p className="text-slate-500 font-medium text-sm mt-2">Your inquiry will be sent to our engineering team via WhatsApp.</p>
              </div>

              {status === 'success' && (
                <div role="status" aria-live="polite" className="mb-8 p-6 bg-green-50 border border-green-200 text-green-800 font-black rounded-xl flex items-center shadow-sm text-lg">
                  <CheckCircle2 className="w-8 h-8 mr-4 text-green-500 shrink-0" aria-hidden="true" />
                  Your inquiry has been sent to our engineers via WhatsApp. We will respond within 24 hours.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-black text-slate-500 mb-3 uppercase tracking-widest">Company Name *</label>
                  <input id="c-name" type="text" value={name} onChange={(e) => setName(e.target.value)}
                    aria-required="true" aria-invalid={!!errors.name} className={inp(errors.name)} />
                  {errors.name && <p role="alert" className="text-red-600 text-xs font-bold mt-2">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-black text-slate-500 mb-3 uppercase tracking-widest">Email Address *</label>
                  <input id="c-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    aria-required="true" aria-invalid={!!errors.email} className={inp(errors.email)} />
                  {errors.email && <p role="alert" className="text-red-600 text-xs font-bold mt-2">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-black text-slate-500 mb-3 uppercase tracking-widest">Phone Number *</label>
                  <input id="c-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX" aria-required="true" aria-invalid={!!errors.phone} className={inp(errors.phone)} />
                  {errors.phone && <p role="alert" className="text-red-600 text-xs font-bold mt-2">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="c-type" className="block text-xs font-black text-slate-500 mb-3 uppercase tracking-widest">Inquiry Type *</label>
                  <select id="c-type" value={iType} onChange={(e) => setIType(e.target.value)}
                    aria-required="true" aria-invalid={!!errors.iType}
                    className={inp(errors.iType) + ' appearance-none cursor-pointer'}>
                    <option value="" disabled>Select an option...</option>
                    <option value="Filter Element RFQ">Filter Element RFQ (specify OEM)</option>
                    <option value="Expansion Joint RFQ">Expansion Joint / Bellows RFQ</option>
                    <option value="Turbine Spares RFQ">Turbine Spares (Triveni/Siemens/BHEL)</option>
                    <option value="Turbine Overhauling Service">Turbine Overhauling Service</option>
                    <option value="Reverse Engineering">Reverse Engineering / 3D Scanning</option>
                    <option value="Lube Oil Flushing">Lube Oil Flushing Service</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                  {errors.iType && <p role="alert" className="text-red-600 text-xs font-bold mt-2">{errors.iType}</p>}
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="c-details" className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">Requirements / RFQ Details *</label>
                <textarea id="c-details" rows={6} value={details} onChange={(e) => setDetails(e.target.value)}
                  aria-required="true" aria-invalid={!!errors.details}
                  className={inp(errors.details) + ' resize-none'}
                  placeholder="Include: OEM/turbine make, model number, quantity, drawing number, or any technical specifications..." />
                {errors.details && <p role="alert" className="text-red-600 text-xs font-bold mt-2">{errors.details}</p>}
              </div>

              <div className="mb-10 p-6 bg-slate-50 border-2 border-slate-200 border-dashed rounded-2xl hover:border-blue-400 transition-colors">
                <label htmlFor="c-files" className="flex items-center text-sm font-black text-slate-700 mb-3 uppercase tracking-widest cursor-pointer">
                  <Paperclip className="w-5 h-5 mr-3" aria-hidden="true" /> Attach Technical Drawings / Datasheet (Optional)
                </label>
                <input id="c-files" type="file" multiple aria-label="Attach technical drawings or datasheets (optional)"
                  className="w-full text-slate-700 file:cursor-pointer file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-black file:bg-slate-900 file:text-white hover:file:bg-blue-600 transition-all cursor-pointer outline-none" />
              </div>

              <button type="button" onClick={handleSubmit} disabled={status === 'loading'}
                aria-live="polite"
                className="w-full bg-blue-600 text-white py-5 rounded-xl font-black text-xl hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
                {status === 'loading' ? (
                  <><span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" /> Submitting...</>
                ) : (
                  <><MessageCircle className="w-6 h-6" aria-hidden="true" /> Submit via WhatsApp</>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-12 bg-white p-4 md:p-6 border border-slate-200 rounded-3xl shadow-xl">
          <div className="flex items-center mb-6 px-4 pt-4">
            <MapPin className="w-6 h-6 text-blue-600 mr-3" aria-hidden="true" />
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Our Manufacturing Facility — Shamli, U.P.</h2>
          </div>
          <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <iframe
              title="Keshav Enterprises location map — Shamli, Uttar Pradesh"
              src="https://maps.google.com/maps?q=Keshav%20Enterprises,%20Shamli,%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 rounded-2xl" />
          </div>
        </div>
      </div>
    </>
  );
}
