'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Check, Zap, Rocket, Crown } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '$49',
      desc: 'Perfect for exploring new SaaS ideas and small projects.',
      features: ['Single License', 'Standard Support', 'Lifetime Updates', 'Community Access'],
      icon: <Zap size={24} />,
      color: 'blue'
    },
    {
      name: 'Professional',
      price: '$149',
      desc: 'Everything you need to launch and scale a professional SaaS.',
      features: ['Unlimited Projects', 'Priority Support', 'Extended License', 'Source Files Included', 'Future Assets Discount'],
      icon: <Rocket size={24} />,
      color: 'indigo',
      featured: true
    },
    {
      name: 'Enterprise',
      price: '$499',
      desc: 'Custom solutions and dedicated support for high-growth teams.',
      features: ['White-label Rights', '1-on-1 Consulting', 'Custom Feature Dev', 'SLA Support', 'Beta Access'],
      icon: <Crown size={24} />,
      color: 'purple'
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <header className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter uppercase leading-tight">
              Simple, Transparent <br /><span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Choose the plan that best fits your building speed on the SaaSSkul Digital Marketplace.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {plans.map((p, i) => (
              <div key={i} className={`relative flex flex-col p-10 rounded-[3rem] border transition-all ${p.featured ? 'bg-slate-900 border-primary shadow-2xl shadow-primary/20 scale-105 z-10' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}>
                {p.featured && (
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-6 py-2 rounded-full">
                    Most Popular
                  </span>
                )}
                <div className={`text-white mb-8 p-3 rounded-2xl bg-opacity-10 inline-block w-fit`}>
                   {p.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-bold text-white">{p.price}</span>
                  <span className="text-muted">/one-time</span>
                </div>
                <p className="text-sm text-muted leading-relaxed mb-10 flex-grow">{p.desc}</p>
                
                <ul className="space-y-4 mb-12">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-slate-300">
                       <Check size={16} className="text-primary" />
                       {f}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-5 rounded-2xl font-bold transition-all ${p.featured ? 'bg-primary text-white hover:opacity-90' : 'bg-white text-black hover:bg-slate-200'}`}>
                   Get Started
                </button>
              </div>
            ))}
          </div>

          <section className="text-center py-24 border-t border-slate-900">
             <h4 className="text-2xl font-bold text-white mb-4">All plans include a 14-day quality guarantee.</h4>
             <p className="text-muted mb-0">Need a custom license? <Link href="/contact" className="text-primary hover:underline">Contact our sales team</Link>.</p>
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
