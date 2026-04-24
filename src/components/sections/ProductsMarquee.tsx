import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/site-data';
import { getCategoryIcon } from '@/components/ui/CategoryIcon';

const featured = PRODUCTS.slice(0, 16);
const doubled = [...featured, ...featured];

export function ProductsMarquee() {
  return (
    <section className="bg-slate-50 py-20 border-b border-slate-200 overflow-hidden" aria-labelledby="featured-products-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row justify-between items-end gap-6">
        <div>
          <h2 id="featured-products-heading" className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">Featured Engineering Products</h2>
          <div className="w-20 h-1.5 bg-blue-600 rounded-full shadow-md" aria-hidden="true" />
        </div>
        <Link href="/products" className="hidden sm:flex items-center font-black text-blue-600 hover:text-blue-800 transition-colors text-lg tracking-tight group focus:outline-none focus-visible:underline">
          View Complete Catalog <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </div>

      <div className="relative w-full overflow-hidden flex items-center" aria-hidden="true">
        <div className="absolute left-0 top-0 w-16 md:w-32 h-full bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-16 md:w-32 h-full bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="ke-marquee-slow gap-6 px-4 py-4">
          {doubled.map((product, i) => (
            <div key={`${product.id}-${i}`}
              className="group flex flex-col shrink-0 w-72 md:w-80 bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-400 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 bg-slate-50 border-b border-slate-100 flex items-center justify-center relative overflow-hidden shrink-0">
                <span className="absolute top-4 left-4 bg-white/95 text-slate-900 border border-slate-200 text-[10px] font-black px-3 py-1.5 uppercase tracking-widest rounded z-20 shadow-sm">
                  {product.category}
                </span>
                {product.images?.[0] ? (
                  <Image src={`/${product.images[0]}`} alt={product.title} fill
                    className="object-cover z-0 transition-transform duration-700 group-hover:scale-110"
                    sizes="320px" />
                ) : (
                  <div className="z-0">{getCategoryIcon(product.category)}</div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col bg-gradient-to-b from-white to-slate-50/50">
                <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors tracking-tight line-clamp-2">{product.title}</h3>
                <p className="text-slate-600 font-medium text-sm mb-4 leading-relaxed line-clamp-2">{product.desc}</p>
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors">Explore Details</span>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors shadow-sm">
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center sm:hidden px-4">
        <Link href="/products" className="w-full bg-slate-900 text-white px-6 py-4 rounded-xl font-black hover:bg-blue-600 transition-all shadow-md flex items-center justify-center text-base">
          View Complete Catalog <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
