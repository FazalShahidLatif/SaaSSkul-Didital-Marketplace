'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "What is SaaSSkul Digital Marketplace?", a: "SaaSSkul Digital Marketplace is a curated ecosystem for SaaS founders, providing high-quality digital assets, boilerplate code, and educational resources to accelerate software development." },
    { q: "Are the products yours or from other sellers?", a: "We curate both internal high-quality assets and strictly vetted products from world-class developers. Every asset on SaaSSkul Digital Marketplace undergoes a rigorous quality check." },
    { q: "Do I get lifetime updates?", a: "Most products on our platform include lifetime updates. Please check the specific product page for licensing and update details." },
    { q: "What is your refund policy?", a: "Due to the nature of digital assets, we generally don't offer refunds once a product is downloaded. However, if a product is defective, contact us within 14 days." },
    { q: "Can I use these assets for client work?", a: "Yes, our Standard and Extended licenses generally cover client projects. Please refer to the license file included with your purchase." }
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <header className="max-w-3xl mx-auto text-center mb-24">
            <h1 className="text-5xl font-bold text-white mb-8 uppercase tracking-tighter">Frequently Asked <span className="gradient-text">Questions</span></h1>
            <p className="text-xl text-muted">Everything you need to know about SaaSSkul Digital Marketplace and our community.</p>
          </header>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="glass-effect rounded-3xl border border-slate-800 overflow-hidden">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-bold text-white">{f.q}</span>
                  <ChevronDown size={20} className={`text-muted transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
                </button>
                {openIndex === i && (
                  <div className="px-8 pb-8 text-muted leading-relaxed border-t border-slate-800/50 pt-4">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 bg-primary/5 rounded-[3rem] border border-primary/10 text-center max-w-4xl mx-auto">
             <HelpCircle className="mx-auto text-primary mb-6" size={48} />
             <h3 className="text-2xl font-bold text-white mb-4">Still have questions?</h3>
             <p className="text-muted mb-8">Can't find the answer you're looking for? Please chat to our friendly team.</p>
             <button className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:opacity-90 transition-all">Contact Support</button>
          </div>
        </div>
      </main>
      <Footer />
      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
      `}</style>
    </div>
  );
}
