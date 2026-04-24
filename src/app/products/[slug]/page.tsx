import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowLeft, Target, Factory, ExternalLink, MessageCircle } from 'lucide-react';
import { PRODUCTS, CONTACT_INFO, waMsg, SITE_URL } from '@/data/site-data';
import { getCategoryIcon } from '@/components/ui/CategoryIcon';
import { ProductGallery } from './ProductGallery';

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.title} | ${product.category}`,
    description: `${product.desc} — Keshav Enterprises, Shamli, UP.`,
    alternates: { canonical: `${SITE_URL}/products/${product.slug}` },
    openGraph: { title: product.title, description: product.desc },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const productSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: product.title,
        description: product.desc,
        category: product.category,
        brand: { '@type': 'Brand', name: 'Keshav Enterprises' },
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
          seller: { '@type': 'Organization', name: 'Keshav Enterprises' },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Products', item: `${SITE_URL}/products` },
          { '@type': 'ListItem', position: 2, name: product.category },
          { '@type': 'ListItem', position: 3, name: product.title, item: `${SITE_URL}/products/${product.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center text-sm font-bold text-slate-500 mb-8 uppercase tracking-widest flex-wrap gap-2 pt-4">
            <Link href="/products" className="hover:text-blue-600 transition-colors flex items-center focus:outline-none focus-visible:underline">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" /> Catalog
            </Link>
            <span aria-hidden="true" className="mx-1">/</span>
            <Link href="/products" className="hover:text-blue-600 transition-colors text-slate-400">{product.category}</Link>
            <span aria-hidden="true" className="mx-1">/</span>
            <span className="text-slate-800 truncate max-w-[200px] md:max-w-full normal-case" aria-current="page">{product.title}</span>
          </nav>

          {/* Main card */}
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-200 mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Gallery */}
              <div className="lg:col-span-5 p-8 lg:p-10 bg-white flex flex-col items-center border-b lg:border-b-0 lg:border-r border-slate-100">
                <ProductGallery images={product.images} title={product.title} category={product.category} />
              </div>

              {/* Details */}
              <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col bg-gradient-to-br from-white to-slate-50/50">
                <div className="mb-5">
                  <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-black px-4 py-2 uppercase tracking-widest rounded-md shadow-sm">{product.category}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-5 leading-[1.1] tracking-tight">{product.title}</h1>
                <p className="text-slate-600 font-medium text-lg mb-8 leading-relaxed">{product.desc}</p>

                {/* Application banner */}
                <div className="mb-8 bg-slate-900 p-6 rounded-2xl shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10" aria-hidden="true">
                    <Factory className="w-32 h-32 text-white" />
                  </div>
                  <div className="relative z-10">
                    <h2 className="font-black text-blue-400 text-sm uppercase tracking-widest mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-3" aria-hidden="true" /> Primary Industrial Application
                    </h2>
                    <p className="text-white font-medium text-base leading-relaxed">{product.usage}</p>
                  </div>
                </div>

                {/* Specs table */}
                {product.specs && (
                  <div className="mb-8">
                    <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-4">Technical Specifications</h2>
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                      <table className="w-full text-left border-collapse">
                        <caption className="sr-only">Technical specifications for {product.title}</caption>
                        <tbody className="divide-y divide-slate-100">
                          {Object.entries(product.specs).map(([k, v], i) => (
                            <tr key={i} className={`transition-colors hover:bg-blue-50/30 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                              <th scope="row" className="p-4 w-2/5 text-slate-500 font-black text-xs uppercase tracking-widest border-r border-slate-100 text-left">{k}</th>
                              <td className="p-4 text-slate-800 font-semibold text-sm leading-relaxed">{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Features */}
                <div className="mb-8">
                  <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-4">Key Features</h2>
                  <ul className="border border-slate-200 rounded-xl overflow-hidden shadow-sm divide-y divide-slate-100">
                    {product.features.map((f, i) => (
                      <li key={i} className="bg-white hover:bg-slate-50 transition-colors p-4 md:p-5 text-slate-800 font-medium text-sm flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 mr-4 shrink-0 mt-0.5" aria-hidden="true" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTAs */}
                <div className="mt-auto pt-8 border-t border-slate-200 flex flex-col sm:flex-row gap-5">
                  <a href={waMsg(`Hello KESHAV ENTERPRISES, I am interested in: *${product.title}*. Please share technical specs and quote.`)}
                    target="_blank" rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] text-white py-5 rounded-xl font-black text-lg hover:bg-[#1ebe5d] transition-all shadow-lg hover:-translate-y-0.5 flex items-center justify-center tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
                    <MessageCircle className="w-6 h-6 mr-3" aria-hidden="true" /> Request Quote via WhatsApp
                  </a>
                  <a href={CONTACT_INFO.indiamart} target="_blank" rel="noopener noreferrer"
                    className="flex-1 bg-white border-2 border-slate-900 text-slate-900 py-5 rounded-xl font-black text-lg hover:bg-slate-900 hover:text-white transition-all shadow-sm hover:-translate-y-0.5 flex items-center justify-center tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">
                    <ExternalLink className="w-6 h-6 mr-3" aria-hidden="true" /> View on IndiaMART
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <section aria-labelledby="related-heading" className="mt-10">
              <h2 id="related-heading" className="text-2xl font-black text-slate-900 mb-6 tracking-tight">Related Products in {product.category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link key={p.id} href={`/products/${p.slug}`}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-300 transition-all group">
                    <div className="h-40 bg-slate-50 border-b border-slate-100 flex items-center justify-center relative overflow-hidden">
                      {p.images?.[0] ? (
                        <Image src={`/${p.images[0]}`} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="33vw" />
                      ) : (
                        <div>{getCategoryIcon(p.category, 'w-12 h-12 text-slate-300')}</div>
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-2">{p.category}</p>
                      <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight leading-tight">{p.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
