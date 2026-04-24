import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '@/data/site-data';

export function BlogPreview() {
  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-24 bg-white border-t border-slate-200" aria-labelledby="blog-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <h2 id="blog-preview-heading" className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Engineering Insights
            </h2>
            <div className="w-24 h-1.5 bg-blue-600 rounded-full" aria-hidden="true" />
            <p className="text-slate-600 font-medium text-xl mt-5 max-w-xl leading-relaxed">
              Practical guides on turbine maintenance, lube oil systems, and reverse engineering from our engineering team.
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center font-black text-blue-600 hover:text-blue-800 transition-colors text-lg tracking-tight group focus:outline-none focus-visible:underline shrink-0"
          >
            All Articles <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article
              key={post.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 group flex flex-col"
            >
              {/* Cover */}
              <div className="h-52 bg-slate-900 flex items-center justify-center relative overflow-hidden shrink-0">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  loading={i === 0 ? 'eager' : 'lazy'}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/70 to-blue-900/30 flex items-center justify-center">
                  <BookOpen className="w-14 h-14 text-white/20" aria-hidden="true" />
                </div>
                <span className="absolute top-4 left-4 z-10 bg-blue-600/90 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider">
                  {post.tags[0]}
                </span>
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-lg font-black text-slate-900 mb-3 leading-tight tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                  <Link href={`/blog/${post.slug}`} className="focus:outline-none focus-visible:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed mb-5 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-5 border-t border-slate-100 mt-auto">
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                      {new Date(post.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors shadow-sm">
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/blog"
            className="w-full max-w-sm bg-slate-900 text-white px-6 py-4 rounded-xl font-black hover:bg-blue-600 transition-all shadow-md flex items-center justify-center text-base"
          >
            All Articles <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
