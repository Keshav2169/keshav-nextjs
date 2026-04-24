'use client';
import { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ChevronLeft, ChevronRight, Target, MessageCircle, ArrowRight } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, waMsg } from '@/data/site-data';
import { getCategoryIcon } from '@/components/ui/CategoryIcon';

function ProductCard({ product }: { product: typeof PRODUCTS[0] }) {
  const [imgErr, setImgErr] = useState(false);
  const pImg = product.images?.[0];
  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 group flex flex-col h-full">
      <div className="h-48 bg-slate-50 border-b border-slate-100 flex items-center justify-center relative overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/5 to-transparent z-10 group-hover:opacity-0 transition-opacity" aria-hidden="true" />
        <span className="absolute top-4 left-4 bg-white/95 text-slate-900 border border-slate-200 text-[10px] font-black px-3 py-1.5 uppercase tracking-widest rounded z-20 shadow-sm">{product.category}</span>
        {pImg && !imgErr ? (
          <Image src={`/${pImg}`} alt={product.title} fill
            className="object-cover z-0 transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImgErr(true)} />
        ) : (
          <div className="z-0" aria-hidden="true">{getCategoryIcon(product.category)}</div>
        )}
      </div>
      <div className="p-6 md:p-8 flex-1 flex flex-col bg-gradient-to-b from-white to-slate-50/50">
        <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors tracking-tight">
          <Link href={`/products/${product.slug}`} className="focus:outline-none focus-visible:underline">{product.title}</Link>
        </h3>
        <p className="text-slate-600 font-medium text-sm md:text-base mb-6 leading-relaxed line-clamp-2">{product.desc}</p>
        <div className="mb-6 flex items-start bg-blue-50/50 p-4 rounded-lg border border-blue-100/50 group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors">
          <Target className="w-5 h-5 text-blue-600 mr-3 mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-sm text-slate-700 font-medium leading-relaxed line-clamp-2"><strong className="text-slate-900 font-bold">Application: </strong>{product.usage}</p>
        </div>
        <div className="flex flex-col xl:flex-row gap-3 mt-auto pt-5 border-t border-slate-100">
          <a href={waMsg(`Hello KESHAV ENTERPRISES, I need a quotation for: ${product.title}.`)}
            target="_blank" rel="noopener noreferrer"
            aria-label={`Request quote for ${product.title} via WhatsApp`}
            className="flex-1 bg-[#25D366] text-white flex items-center justify-center py-3.5 text-sm font-bold rounded-lg hover:bg-[#1ebe5d] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
            <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" /> RFQ / WhatsApp
          </a>
          <Link href={`/products/${product.slug}`}
            className="flex-1 bg-slate-900 text-white flex items-center justify-center py-3.5 text-sm font-bold rounded-lg hover:bg-blue-600 transition-all">
            Technical Specs <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProductsPageClient() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = useCallback(() => {
    if (!categoryScrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = categoryScrollRef.current;
    setShowLeft(scrollLeft > 5);
    setShowRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth - 5);
  }, []);

  useEffect(() => {
    handleScroll();
    const t = setTimeout(handleScroll, 250);
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('resize', handleScroll); };
  }, [activeCategory, handleScroll]);

  const scrollCats = useCallback((dir: 'left' | 'right') => {
    categoryScrollRef.current?.scrollBy({ left: dir === 'left' ? -350 : 350, behavior: 'smooth' });
  }, []);

  const filtered = useMemo(() => PRODUCTS.filter((p) => {
    if (activeCategory !== 'All' && p.category !== activeCategory) return false;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) ||
      (p.usage && p.usage.toLowerCase().includes(q)) || p.features.some((f) => f.toLowerCase().includes(q));
  }), [activeCategory, searchQuery]);

  const counts = useMemo(() => PRODUCT_CATEGORIES.reduce((a, c) => {
    a[c] = c === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c).length;
    return a;
  }, {} as Record<string, number>), []);

  return (
    <>
      {/* Header */}
      <div className="bg-[#0A192F] text-white pt-32 pb-20 relative overflow-hidden border-b-8 border-blue-600">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem]" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight drop-shadow-md">Industrial Products</h1>
          <div className="w-20 h-1.5 bg-blue-500 mb-6 rounded-full" aria-hidden="true" />
          <p className="text-slate-300 font-medium max-w-3xl mx-auto text-xl leading-relaxed">
            {PRODUCTS.length} precision-engineered products across {PRODUCT_CATEGORIES.length - 1} categories. ISO/API/ASME compliant with full technical specifications.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="relative w-full max-w-2xl mx-auto md:mx-0 mb-8">
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <input id="product-search" type="search" placeholder="Search products, specs, applications..."
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-6 py-5 bg-white border-2 border-slate-200 rounded-2xl text-lg font-bold text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-md" />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-7 h-7 text-slate-400 pointer-events-none" aria-hidden="true" />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} aria-label="Clear search"
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors focus:outline-none rounded">
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category pills */}
        <div className="relative w-full flex items-center mt-2 mb-6" role="group" aria-label="Filter by category">
          <div className={`absolute left-0 top-0 bottom-6 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none transition-opacity ${showLeft ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
          <button onClick={() => scrollCats('left')} aria-label="Scroll categories left"
            className={`absolute left-0 z-20 w-10 h-10 flex items-center justify-center bg-white border border-slate-200 shadow-md rounded-full text-slate-600 hover:text-blue-600 hover:border-blue-400 transition-all focus:outline-none ${showLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div ref={categoryScrollRef} onScroll={handleScroll}
            className="flex gap-3 overflow-x-auto w-full pb-6 pt-2 px-12 snap-x snap-mandatory scroll-smooth relative z-0 scrollbar-hide">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)} aria-pressed={activeCategory === cat}
                className={`snap-start shrink-0 px-5 py-3 rounded-full text-sm font-black whitespace-nowrap transition-all duration-300 border-2 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${activeCategory === cat ? 'bg-slate-900 text-white border-slate-900 shadow-lg scale-105' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-500 hover:text-blue-600 shadow-sm'}`}>
                {cat}
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-black ${activeCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{counts[cat]}</span>
              </button>
            ))}
          </div>
          <div className={`absolute right-0 top-0 bottom-6 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none transition-opacity ${showRight ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
          <button onClick={() => scrollCats('right')} aria-label="Scroll categories right"
            className={`absolute right-0 z-20 w-10 h-10 flex items-center justify-center bg-white border border-slate-200 shadow-md rounded-full text-slate-600 hover:text-blue-600 hover:border-blue-400 transition-all focus:outline-none ${showRight ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {(searchQuery || activeCategory !== 'All') && (
          <div className="flex items-center gap-3 mb-6" role="status" aria-live="polite">
            <span className="text-sm font-bold text-slate-500">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</span>
            <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors focus:outline-none focus-visible:underline">
              <X className="w-4 h-4" aria-hidden="true" /> Clear filters
            </button>
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8" role="list" aria-label={`${filtered.length} products`}>
            {filtered.map((p) => (
              <div key={p.id} role="listitem"><ProductCard product={p} /></div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-slate-300 shadow-sm" role="status">
            <Search className="w-20 h-20 text-slate-200 mx-auto mb-6" aria-hidden="true" />
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">No products found</h2>
            <p className="text-slate-500 font-medium text-lg">Try adjusting your search or category filter.</p>
            <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl font-black hover:bg-blue-700 transition-colors shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
