'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadForm from '@/components/LeadForm';
import { Target, Globe, Lightbulb, Users } from 'lucide-react';
import Link from 'next/link';

export default function AboutUs() {
  const values = [
    { title: 'Innovation', desc: 'We build the tools that we wanted to have when we started our first SaaS.', icon: <Lightbulb size={24} /> },
    { title: 'Transparency', desc: 'No gatekeeping. We share the code, the strategies, and the results.', icon: <Users size={24} /> },
    { title: 'Excellence', desc: 'Every product is polished for performance, security, and scalability.', icon: <Target size={24} /> },
    { title: 'Global Focus', desc: 'Empowering founders from everywhere to dominate the digital market.', icon: <Globe size={24} /> },
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">The Story Behind <br /><span className="gradient-text">SaaSSkul Digital Marketplace</span></h1>
            <p className="text-xl text-muted leading-relaxed">We didn't just build a marketplace. We built an ecosystem for the next generation of SaaS founders who want to build, scale, and exit with confidence on the SaaSSkul Digital Marketplace platform.</p>
          </div>

          <div className="aspect-[21/9] bg-slate-900 rounded-[3rem] border border-slate-800 flex items-center justify-center text-slate-700 shadow-2xl mb-24 overflow-hidden">
             <div className="text-center font-bold text-lg uppercase tracking-[1rem] opacity-20">Our Workspace</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-32">
             <div className="prose prose-invert prose-lg text-muted">
                <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
                <p className="mb-6 leading-relaxed">At SaaSSkul Digital Marketplace, we believe that the complexity of modern development shouldn't be a barrier to entrepreneurship. Our mission is to provide founders with the atomic building blocks of success: battle-tested codebases, deep technical knowledge, and a community that supports growth.</p>
                <p className="leading-relaxed">Whether you're building your first micro-SaaS or scaling an enterprise platform, our tools are designed to save you thousands of hours of development and research time.</p>
             </div>
             <div className="grid grid-cols-2 gap-8">
                {values.map((v, i) => (
                  <div key={i} className="glass-effect p-8 rounded-3xl border border-slate-800">
                     <div className="text-primary mb-4">{v.icon}</div>
                     <h4 className="text-lg font-bold text-white mb-2">{v.title}</h4>
                     <p className="text-xs text-muted leading-relaxed">{v.desc}</p>
                  </div>
                ))}
             </div>
          </div>

          <section className="bg-slate-950 py-24 rounded-[4rem] text-center mb-24 border border-slate-900">
            <div className="max-w-2xl mx-auto px-6">
               <h2 className="text-4xl font-bold text-white mb-6">Hosted on saasskul.shop</h2>
               <p className="text-muted leading-relaxed mb-12">Proudly operating from our digital headquarters. We are fully GDPR compliant and secure, ensuring your data and products are always safe.</p>
               <Link href="/products" className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:opacity-90 transition-all inline-block shadow-lg shadow-primary/20">Explore Our Marketplace</Link>
            </div>
          </section>
        </div>
      </main>

      <LeadForm />
      <Footer />

      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
        .max-w-4xl { max-width: 56rem; }
        .max-w-2xl { max-width: 42rem; }
        .text-center { text-align: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-center { justify-content: center; }
        .gap-6 { gap: 1.5rem; }
        .gap-8 { gap: 2rem; }
        .gap-24 { gap: 6rem; }
      `}</style>
    </div>
  );
}
