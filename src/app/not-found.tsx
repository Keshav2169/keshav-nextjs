import Link from 'next/link';
import { Settings, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen flex items-center justify-center">
      <div className="text-center px-4">
        <div className="w-24 h-24 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-blue-100">
          <Settings className="w-12 h-12 text-blue-400" aria-hidden="true" />
        </div>
        <h1 className="text-6xl font-black text-slate-900 tracking-tight mb-4">404</h1>
        <h2 className="text-2xl font-black text-slate-700 tracking-tight mb-4">Page Not Found</h2>
        <p className="text-slate-500 font-medium text-lg max-w-md mx-auto mb-10 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl font-black text-lg hover:bg-blue-500 transition-all shadow-lg inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
            Return Home <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
          <Link href="/products"
            className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-xl font-black text-lg hover:border-blue-400 hover:text-blue-600 transition-all inline-flex items-center gap-3">
            Browse Products <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
