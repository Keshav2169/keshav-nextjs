import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Calendar, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { BLOG_POSTS, waMsg } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Engineering Blog — Turbine Maintenance & Industrial Insights',
  description: 'Technical articles on steam turbine overhauling, lube oil filtration, reverse engineering, and industrial maintenance best practices from Keshav Enterprises.',
  alternates: { canonical: 'https://keshaventerprises.in/blog' },
  openGraph: { title: 'Engineering Blog | Keshav Enterprises', description: 'Expert technical insights on turbine maintenance, reverse engineering, and industrial best practices.' },
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      {/* Header */}
      <div className="bg-[#0A192F] text-white pt-32 pb-24 mb-16 border-b-8 border-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem]" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center relative z-10">
          <div className="w-16 h-16 bg-blue-600/20 border border-blue-500/30 rounded-2xl flex items-center justify-center mb-6">
            <BookOpen className="w-8 h-8 text-blue-400" aria-hidden="true" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight drop-shadow-lg">Engineering Blog</h1>
          <div className="w-24 h-1.5 bg-blue-500 mb-8 rounded-full" aria-hidden="true" />
          <p className="text-slate-300 font-medium max-w-3xl mx-auto text-xl md:text-2xl leading-relaxed">
            Technical insights on turbine maintenance, lube oil systems, reverse engineering, and industrial best practices — from our engineering team.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Featured post */}
        {featured && (
          <div className="mb-16 group">
            <article className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 hover:border-blue-300 transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-72 lg:h-auto bg-slate-900 flex items-center justify-center relative overflow-hidden min-h-[300px]">
                  <Image src={featured.coverImage} alt={featured.title} fill className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 50vw" priority />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/80 to-blue-900/40 flex items-center justify-center">
                    <BookOpen className="w-24 h-24 text-white/20" aria-hidden="true" />
                  </div>
                  <span className="absolute top-6 left-6 bg-blue-600 text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg z-10">Featured</span>
                </div>
                <div className="p-10 lg:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {featured.tags.map((tag) => (
                      <span key={tag} className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-5 leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
                    <Link href={`/blog/${featured.slug}`} className="focus:outline-none focus-visible:underline">{featured.title}</Link>
                  </h2>
                  <p className="text-slate-600 font-medium text-lg leading-relaxed mb-8">{featured.excerpt}</p>
                  <div className="flex items-center gap-6 text-sm text-slate-500 font-medium mb-8 flex-wrap">
                    <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-blue-500" aria-hidden="true" />{new Date(featured.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-500" aria-hidden="true" />{featured.readTime}</span>
                  </div>
                  <Link href={`/blog/${featured.slug}`}
                    className="self-start bg-slate-900 text-white px-8 py-4 rounded-xl font-black hover:bg-blue-600 transition-all shadow-sm flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">
                    Read Article <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Remaining posts */}
        {rest.length > 0 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">More Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((post) => (
                <article key={post.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 group flex flex-col">
                  <div className="h-52 bg-slate-900 flex items-center justify-center relative overflow-hidden shrink-0">
                    <Image src={post.coverImage} alt={post.title} fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/70 to-blue-900/30 flex items-center justify-center">
                      <BookOpen className="w-16 h-16 text-white/20" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="bg-slate-100 text-slate-600 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider">{tag}</span>
                      ))}
                    </div>
                    <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
                      <Link href={`/blog/${post.slug}`} className="focus:outline-none focus-visible:underline">{post.title}</Link>
                    </h3>
                    <p className="text-slate-600 font-medium text-sm leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between mt-auto pt-5 border-t border-slate-100">
                      <div className="flex items-center gap-4 text-xs text-slate-500 font-medium flex-wrap">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />{new Date(post.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />{post.readTime}</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors shadow-sm">
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-20 bg-slate-900 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-black text-white tracking-tight mb-4">Have a Technical Question?</h2>
          <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto mb-8">Our engineering team is available 24×7. Reach us on WhatsApp for immediate technical assistance or project quotes.</p>
          <a href={waMsg('Hi KESHAV ENTERPRISES, I read your blog and have a technical question.')}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-5 rounded-xl font-black text-lg hover:bg-[#1ebe5d] transition-all shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300">
            <MessageCircle className="w-6 h-6" aria-hidden="true" /> Ask Our Engineers
          </a>
        </div>
      </div>
    </>
  );
}
