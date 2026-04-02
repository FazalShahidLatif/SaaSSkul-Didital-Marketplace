'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BookOpen, Video, Code, Terminal, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CoursesPage() {
  const courses = [
    { title: 'SaaS Architecture 101', desc: 'Learn how to design scalable, multi-tenant applications from scratch.', level: 'Beginner', duration: '12 Hours', icon: <BookOpen size={24} /> },
    { title: 'Next.js & Supabase Masterclass', desc: 'Build a full-featured marketplace with real-time updates and secure payments.', level: 'Intermediate', duration: '20 Hours', icon: <Code size={24} /> },
    { title: 'Advanced DevOps for SaaS', desc: 'Master CI/CD, Docker, and Kubernetes for high-availability deployments.', level: 'Advanced', duration: '15 Hours', icon: <Terminal size={24} /> },
    { title: 'Marketing for Indie Hackers', desc: 'The non-technical guide to getting your first 100 paying customers.', level: 'All Levels', duration: '8 Hours', icon: <Video size={24} /> },
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <header className="max-w-4xl mx-auto text-center mb-24">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-10 leading-tight uppercase tracking-tighter">
              Master the <br /><span className="gradient-text">SaaS Ecosystem</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed">
              Deep-dive technical training and business strategies for founders building on SaaSSkul Digital Marketplace.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
            {courses.map((c, i) => (
              <div key={i} className="group glass-effect p-10 rounded-[3rem] border border-slate-800 hover:border-primary/30 transition-all flex flex-col h-full">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    {c.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                    {c.level}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{c.title}</h3>
                <p className="text-muted leading-relaxed mb-8 flex-grow">{c.desc}</p>
                <div className="flex items-center justify-between pt-8 border-t border-slate-800">
                  <span className="text-sm font-medium text-slate-400">{c.duration}</span>
                  <button className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Enroll Now <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <section className="bg-slate-950 py-24 rounded-[4rem] text-center border border-slate-900 mb-24">
             <h2 className="text-4xl font-bold text-white mb-6">Need a custom roadmap?</h2>
             <p className="text-muted mb-10 max-w-xl mx-auto">We offer 1-on-1 coaching for founders building high-stakes applications on the SaaSSkul Digital Marketplace stack.</p>
             <Link href="/contact" className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-slate-200 transition-colors inline-block">Book a Strategy Session</Link>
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
