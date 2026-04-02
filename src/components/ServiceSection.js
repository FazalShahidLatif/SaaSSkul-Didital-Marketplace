'use client';
import { Layout, Shield, Zap, Globe } from 'lucide-react';

export default function ServiceSection() {
  const services = [
    { title: "Premium UI Kits", desc: "Expertly crafted React & Tailwind components for stunning interfaces.", icon: <Layout size={24} /> },
    { title: "SaaS Boilerplates", desc: "Production-ready start kits with Auth, Stripe, and Database pre-configured.", icon: <Zap size={24} /> },
    { title: "Secure Transactions", desc: "Every transaction on SaaSSkul Digital Marketplace is encrypted and vetted.", icon: <Shield size={24} /> },
    { title: "Global Licensing", desc: "Flexible licenses for personal projects or enterprise-scale deployments.", icon: <Globe size={24} /> }
  ];

  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-6 text-center mb-20">
        <h2 className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-4">Our Services</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter">Tools for <span className="gradient-text">Success</span></h3>
      </div>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group p-10 rounded-[3rem] bg-slate-900 border border-slate-800 hover:border-primary/30 transition-all">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                {s.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{s.title}</h4>
              <p className="text-muted leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
