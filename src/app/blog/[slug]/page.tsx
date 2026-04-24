import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowLeft, Calendar, Clock, User, BookOpen, MessageCircle, ArrowRight } from 'lucide-react';
import { BLOG_POSTS, waMsg, SITE_URL } from '@/data/site-data';

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.coverImage }],
    },
  };
}

type ContentBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'cta'; text: string };

function renderBlock(block: ContentBlock, i: number, postTitle: string) {
  switch (block.type) {
    case 'h2':
      return <h2 key={i} className="text-2xl md:text-3xl font-black text-slate-900 mt-12 mb-5 tracking-tight">{block.text}</h2>;
    case 'p':
      return <p key={i} className="text-slate-700 font-medium text-lg leading-relaxed mb-6">{block.text}</p>;
    case 'list':
      return (
        <ul key={i} className="mb-8 space-y-3">
          {block.items.map((item, j) => (
            <li key={j} className="flex items-start gap-3 text-slate-700 font-medium text-base leading-relaxed">
              <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" aria-hidden="true" /> {item}
            </li>
          ))}
        </ul>
      );
    case 'cta':
      return (
        <div key={i} className="my-10 bg-blue-600 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
          <p className="text-white font-bold text-lg leading-relaxed flex-1">{block.text}</p>
          <a href={waMsg(`Hi KESHAV ENTERPRISES, I read your article "${postTitle}" and would like to know more.`)}
            target="_blank" rel="noopener noreferrer"
            className="shrink-0 bg-white text-blue-600 px-8 py-4 rounded-xl font-black hover:bg-blue-50 transition-all flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> WhatsApp Us
          </a>
        </div>
      );
    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const others = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'Keshav Enterprises', url: SITE_URL },
    image: `${SITE_URL}${post.coverImage}`,
    url: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center text-sm font-bold text-slate-500 mb-8 uppercase tracking-widest flex-wrap gap-2 pt-4">
            <Link href="/blog" className="hover:text-blue-600 transition-colors flex items-center focus:outline-none focus-visible:underline">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" /> Blog
            </Link>
            <span aria-hidden="true" className="mx-1">/</span>
            <span className="text-slate-800 truncate max-w-[250px] md:max-w-full normal-case" aria-current="page">{post.title}</span>
          </nav>

          {/* Cover hero */}
          <div className="h-72 md:h-96 bg-slate-900 rounded-3xl overflow-hidden mb-10 flex items-center justify-center relative">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover opacity-60"
              sizes="(max-width: 768px) 100vw, 896px" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span key={tag} className="bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">{tag}</span>
                ))}
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight">{post.title}</h1>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 font-medium mb-10 pb-10 border-b border-slate-200">
            <span className="flex items-center gap-2"><User className="w-4 h-4 text-blue-500" aria-hidden="true" />{post.author}</span>
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-blue-500" aria-hidden="true" />{new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-500" aria-hidden="true" />{post.readTime}</span>
          </div>

          {/* Content */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 mb-12">
            {(post.content as ContentBlock[]).map((block, i) => renderBlock(block, i, post.title))}
          </div>

          {/* Share CTA */}
          <div className="bg-slate-900 rounded-2xl p-8 mb-12 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-black text-white mb-2">Found this article useful?</h3>
              <p className="text-slate-400 font-medium text-sm">Share with your maintenance team or contact us for a technical consultation.</p>
            </div>
            <a href={waMsg(`Hi KESHAV ENTERPRISES, I read "${post.title}" on your website and would like to discuss.`)}
              target="_blank" rel="noopener noreferrer"
              className="shrink-0 bg-[#25D366] text-white px-8 py-4 rounded-xl font-black hover:bg-[#1ebe5d] transition-all flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
              <MessageCircle className="w-5 h-5" aria-hidden="true" /> Discuss on WhatsApp
            </a>
          </div>

          {/* Related posts */}
          {others.length > 0 && (
            <section aria-labelledby="related-posts-heading">
              <h2 id="related-posts-heading" className="text-2xl font-black text-slate-900 mb-6 tracking-tight">More Articles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {others.map((op) => (
                  <article key={op.id} className="bg-white border border-slate-200 rounded-2xl p-7 hover:border-blue-300 hover:shadow-lg hover:-translate-y-0.5 transition-all group">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {op.tags.slice(0, 2).map((t) => (
                        <span key={t} className="bg-slate-100 text-slate-600 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider">{t}</span>
                      ))}
                    </div>
                    <h3 className="text-lg font-black text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                      <Link href={`/blog/${op.slug}`} className="focus:outline-none focus-visible:underline">{op.title}</Link>
                    </h3>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed line-clamp-2 mb-4">{op.excerpt}</p>
                    <Link href={`/blog/${op.slug}`} className="text-blue-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all focus:outline-none focus-visible:underline">
                      Read Article <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
