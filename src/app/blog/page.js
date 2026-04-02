'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

export default function BlogIndex() {
  const posts = [
    {
      title: 'Top 10 SaaS Growth Hacks for 2026',
      slug: 'saas-growth-hacks-2026',
      excerpt: 'Struggling to scale your MRR? These 10 battle-tested strategies from SaaSSkul-Didital Marketplace experts will help you dominate the market.',
      author: 'Elena K.',
      date: 'March 25, 2026',
      category: 'Growth'
    },
    {
      title: 'Why Supabase is the Best Backend for Modern Apps',
      slug: 'why-supabase-is-the-best-backend',
      excerpt: 'Speed, security, and scalability. Explore why we chose Supabase as the core of our digital product ecosystem.',
      author: 'Alex Rivet',
      date: 'March 18, 2026',
      category: 'Development'
    },
    {
      title: 'The Art of the High-Conversion SaaS Landing Page',
      slug: 'high-conversion-saas-landing-page',
      excerpt: 'Visual convergence is the key to turning visitors into customers. Learn the science behind our UI/UX design.',
      author: 'Aria G.',
      date: 'March 10, 2026',
      category: 'Design'
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-primary font-bold uppercase text-xs tracking-widest block mb-4">SaaSSkul-Didital Marketplace Knowledge Hub</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Expert Insights for <br /><span className="gradient-text">Founders & Creators</span></h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">Deep dives into SaaS development, SEO, design, and growth logic. Updated weekly by our technical staff.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, i) => (
              <Link key={i} href={`/blog/${post.slug}`} className="group glass-effect rounded-3xl p-8 hover:border-primary/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-8">
                  <span className="bg-slate-900 text-xs px-3 py-1 rounded-full border border-slate-800 text-muted">{post.category}</span>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Calendar size={14} /> {post.date}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                <p className="text-muted text-sm mb-8 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-900/50">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <User size={14} className="text-primary" /> {post.author}
                  </div>
                  <span className="text-primary flex items-center gap-1 text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                    Read More <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .max-w-2xl { max-width: 42rem; }
        .text-center { text-align: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .gap-2 { gap: 0.5rem; }
        .gap-12 { gap: 3rem; }
      `}</style>
    </div>
  );
}

