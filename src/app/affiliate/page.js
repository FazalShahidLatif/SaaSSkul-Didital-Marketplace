'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadForm from '@/components/LeadForm';
import { BadgePercent, Rocket, Globe, ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AffiliatePage() {
  const benefits = [
    { title: '30% Lifetime Commission', desc: 'Get paid for every successful referral, forever.', icon: <BadgePercent size={24} /> },
    { title: 'Marketing Kits', desc: 'Ready-to-use banners, copy, and creative assets.', icon: <Rocket size={24} /> },
    { title: 'Global Payouts', desc: 'Receive your earnings via Stripe, PayPal, or Crypto.', icon: <Globe size={24} /> },
    { title: 'Trusted Tracking', desc: 'Advanced cookie tracking and transparent reporting.', icon: <ShieldCheck size={24} /> },
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <header className="max-w-4xl mx-auto text-center mb-24">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-10 leading-tight uppercase tracking-tighter">
              Partner with <br /><span className="gradient-text">SaaSSkul Digital Marketplace</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed">
              Join the SaaSSkul Digital Marketplace ecosystem and earn while helping others launch their SaaS dreams. Up to 30% commission on every sale.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {benefits.map((b, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-slate-900 border border-slate-800 hover:border-primary/30 transition-colors group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                  {b.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-4 uppercase">{b.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>

          <section className="glass-effect rounded-[4rem] p-12 md:p-24 border border-primary/10 relative overflow-hidden mb-32">
             <div className="max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to start earning?</h2>
                <p className="text-lg text-muted mb-12">Our affiliate dashboard provides real-time tracking, custom referral links, and all the tools you need to succeed as a partner.</p>
                <div className="flex flex-wrap gap-6">
                   <button className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20">Apply to Program</button>
                   <Link href="/faq" className="px-10 py-4 border border-slate-800 text-white rounded-full font-bold hover:bg-slate-900 transition-colors">Read FAQ</Link>
                </div>
             </div>
             <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-primary opacity-10 rounded-full blur-[100px] hidden lg:block"></div>
          </section>

          {/* Affiliate Terms Preview - SEO Content */}
          <article id="terms" className="prose prose-invert prose-lg max-w-4xl mx-auto text-muted">
             <h2 className="text-3xl font-bold text-white mb-8">Affiliate Terms & Conditions</h2>
             <p>The SaaSSkul Digital Marketplace Affiliate Program is designed for creators, developers, and influencers who want to promote high-quality digital assets. By joining, you agree to our fair-use policy, ensuring all promotions are transparent and non-spammy.</p>
             <p>Our tracking cookies last for 60 days, giving you ample time to convert your traffic. Payouts are processed on the 1st of every month for balances exceeding $50.</p>
          </article>
        </div>
      </main>

      <LeadForm />
      <Footer />

      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
      `}</style>
    </div>
  );
}
