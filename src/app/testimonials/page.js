'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Star, Quote, User } from 'lucide-react';

export default function TestimonialsPage() {
  const testimonials = [
    { name: 'Alex Rivera', role: 'SaaS Founder', text: 'SaaSSkul Digital Marketplace saved me at least 3 months of development. The architecture is world-class.', rating: 5 },
    { name: 'Sarah Chen', role: 'Full-stack Developer', text: 'The cleanest boilerplate I have ever used. Highly recommend for anyone serious about launching fast.', rating: 5 },
    { name: 'Michael Smith', role: 'Product Manager', text: 'The support team is incredible. They helped me with a custom integration in less than 24 hours.', rating: 5 },
    { name: 'Elena Rodriguez', role: 'Serial Entrepreneur', text: 'I have bought 3 assets here. Every single one has been profitable. A must-have resource.', rating: 5 },
    { name: 'David Kim', role: 'Indie Hacker', text: 'Affordable, secure, and modern. SaaSSkul Digital Marketplace is the gold standard for digital assets.', rating: 5 },
    { name: 'Jessica Taylor', role: 'CTO', text: 'Our team uses SaaSSkul Digital Marketplace components for all our internal tools. Massive efficiency gain.', rating: 5 }
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <header className="max-w-4xl mx-auto text-center mb-24">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter uppercase leading-tight">
              Loved by <span className="gradient-text">Thousands</span> <br /> of Founders
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Real stories from real entrepreneurs building the future on SaaSSkul Digital Marketplace.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-effect p-10 rounded-[3rem] border border-slate-800 flex flex-col items-start relative group">
                <Quote className="absolute top-8 right-8 text-primary opacity-10 group-hover:opacity-30 transition-opacity" size={48} />
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg text-white mb-8 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-500 overflow-hidden border border-slate-700">
                     <User size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{t.name}</h4>
                    <p className="text-xs text-muted font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <section className="text-center py-24 bg-primary/5 rounded-[4rem] border border-primary/10">
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Join the community today</h2>
             <button className="bg-primary text-white px-12 py-5 rounded-full font-bold hover:scale-105 transition-all shadow-2xl shadow-primary/30 text-lg uppercase tracking-widest">Start Building Now</button>
          </section>
        </div>
      </main>
      <Footer />
      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
      `}</style>
    </div>
  );
}
