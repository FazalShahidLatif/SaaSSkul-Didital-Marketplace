'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import LeadForm from '@/components/LeadForm';
import { FeaturedProduct, ShopGrid } from '@/components/ProductGrid';
import { ReviewSection, StaffSection } from '@/components/TrustSections';
import { ArrowRight, Sparkles, TrendingUp, Calendar } from 'lucide-react';

export default function Home() {
  const featuredProduct = {
    id: 1,
    name: 'SaaS Starter Kit Pro',
    description: 'The most comprehensive, battle-tested codebase to launch your next SaaS in weeks, not months. Built with Next.js, Supabase, and Stripe integration.',
    price: 49,
    image: null,
    rating: 5
  };

  const shopProducts = [
    { id: 2, name: 'AI Content Architect', description: 'Advanced AI system to generate high-converting marketing copy and blog posts with SERP intent.', price: 29, rating: 4.8 },
    { id: 3, name: 'SEO Pilot Dashboard', description: 'Real-time SEO tracking and optimization tool for digital products.', price: 39, rating: 4.9 },
    { id: 4, name: 'Micro-SaaS Boilerplate', description: 'Ultra-lightweight template for single-feature SaaS products.', price: 19, rating: 4.7 }
  ];

  const comingSoon = [
    { id: 5, name: 'Affiliate Automator', description: 'Automate your affiliate management and payouts seamlessly.', price: '??', isComingSoon: true },
    { id: 6, name: 'Cloud Native CRM', description: 'The first CRM built specifically for digital product stores.', price: '??', isComingSoon: true }
  ];

  return (
    <main className="bg-background">
      <Header />
      
      {/* Hero Section */}
      <Hero />

      {/* Featured Section */}
      <section className="py-24" id="featured">
        <div className="container mx-auto px-6">
          <FeaturedProduct product={featuredProduct} />
        </div>
      </section>

      {/* Shop Grid Section */}
      <section className="py-24 bg-slate-950/50" id="shop">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">The Marketplace</h2>
              <p className="text-muted">Hand-picked, high-quality digital assets.</p>
            </div>
            <button className="flex items-center gap-2 text-primary font-semibold hover:underline">
              View All <ArrowRight size={16} />
            </button>
          </div>
          <ShopGrid products={shopProducts} />
        </div>
      </section>

      {/* Stats/Badges / Social Proof */}
      <section className="py-12 border-y border-slate-900">
        <div className="container mx-auto px-6 flex flex-wrap justify-between gap-8 opacity-60">
          <div className="flex items-center gap-2"><Sparkles size={18} /> <span>AI-Powered Tools</span></div>
          <div className="flex items-center gap-2"><TrendingUp size={18} /> <span>SEO Optimized</span></div>
          <div className="flex items-center gap-2"><Calendar size={18} /> <span>Updated March 2026</span></div>
          <div className="flex items-center gap-2"><span>★ 4.9 Content Rating</span></div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-24" id="coming-soon">
        <div className="container mx-auto px-6">
           <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Coming Soon</h2>
            <p className="text-muted max-w-xl mx-auto">Exciting new tools currently in the laboratory. Stay tuned.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             {comingSoon.map(p => (
               <div key={p.id} className="glass-effect p-8 rounded-3xl opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                 <div className="flex justify-between items-start mb-6">
                   <h4 className="text-xl font-bold text-white">{p.name}</h4>
                   <span className="bg-primary/20 text-primary text-[10px] uppercase px-2 py-1 rounded">Dev Stage</span>
                 </div>
                 <p className="text-sm text-muted mb-4">{p.description}</p>
                 <button className="text-xs text-primary font-bold hover:underline">Get Notified</button>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Trust & Reviews */}
      <ReviewSection />
      
      {/* Staff Section */}
      <StaffSection />

      {/* Lead Capture */}
      <LeadForm />

      <Footer />

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .text-center { text-align: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .flex { display: flex; }
        .flex-wrap { flex-wrap: wrap; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
        .gap-2 { gap: 0.5rem; }
        .gap-4 { gap: 1rem; }
        .gap-8 { gap: 2rem; }
        .max-w-xl { max-width: 36rem; }
        .max-w-4xl { max-width: 56rem; }
        @media (max-width: 768px) {
          .justify-between { justify-content: center; }
        }
      `}</style>
    </main>
  );
}
