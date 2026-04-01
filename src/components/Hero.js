'use client';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      <div className="container mx-auto relative z-10 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-6 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full w-fit mx-auto"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-semibold tracking-wider uppercase">Welcome to the future of SaaS</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight text-white"
          >
            Empower Your Next <br /> 
            <span className="gradient-text">Big SaaS Idea</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Discover premium digital products, apps, and expert knowledge designed to accelerate your growth and dominate the marketplace.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="btn btn-primary px-8 py-4 text-base flex items-center gap-2 group w-full sm:w-auto">
              Explore Products <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn btn-secondary px-8 py-4 text-base w-full sm:w-auto">
              Join Affiliate Program
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative Circles */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary opacity-10 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-secondary opacity-10 rounded-full blur-[120px]" />

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .text-center { text-align: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-center { justify-content: center; }
        .gap-2 { gap: 0.5rem; }
        .gap-4 { gap: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-10 { margin-bottom: 2.5rem; }
        .max-w-4xl { max-width: 56rem; }
        .max-w-2xl { max-width: 42rem; }
        .text-xs { font-size: 0.75rem; }
        .text-xl { font-size: 1.25rem; }
        .text-5xl { font-size: 3rem; }
        @media (min-width: 768px) {
          .md\:text-7xl { font-size: 4.5rem; }
        }
      `}</style>
    </section>
  );
}
