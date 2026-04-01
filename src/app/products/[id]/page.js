import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadForm from '@/components/LeadForm';
import { ArrowLeft, CheckCircle2, Download, ShieldCheck, Share2 } from 'lucide-react';
import Link from 'next/link';

export default function ProductDetail({ params }) {
  const { id } = params;

  // Mock product data
  const product = {
    id: 1,
    name: 'SaaS Starter Kit Pro',
    price: 49,
    description: 'The definitive codebase for modern SaaS founders.',
    features: [
      'Auth & User Management (Supabase)',
      'Stripe Subscription Logic',
      'Fully Responsive Dashboard',
      'Advanced API Error Handling',
      'SEO & Meta Tag System',
      'Modular Clean Architecture'
    ]
  };

  return (
    <div className="bg-background min-h-screen">
      <Header />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <Link href="/products" className="flex items-center gap-2 text-muted hover:text-white mb-12 transition-colors">
            <ArrowLeft size={16} /> Back to Marketplace
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
            {/* Left: Product Visuals */}
            <div>
              <div className="aspect-video bg-slate-900 rounded-3xl border border-slate-800 flex items-center justify-center text-slate-700 shadow-2xl mb-8">
                Product Hero Preview
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="aspect-square bg-slate-900 rounded-2xl border border-slate-800"></div>
                <div className="aspect-square bg-slate-900 rounded-2xl border border-slate-800"></div>
                <div className="aspect-square bg-slate-900 rounded-2xl border border-slate-800"></div>
              </div>
            </div>

            {/* Right: Product Info & Buy */}
            <div>
               <div className="flex items-center gap-4 mb-6">
                 <span className="bg-primary/20 text-primary text-[10px] uppercase font-bold px-2 py-1 rounded">Best Seller</span>
                 <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <CheckCircle2 key={i} size={14} fill="currentColor" className="text-yellow-400" />)}
                 </div>
               </div>
               
               <h1 className="text-5xl font-bold text-white mb-6 uppercase tracking-tight">{product.name}</h1>
               <p className="text-xl text-muted mb-10 leading-relaxed">{product.description}</p>
               
               <div className="flex items-center justify-between p-8 bg-slate-900/50 rounded-3xl border border-slate-800 mb-10">
                 <div>
                   <p className="text-xs text-muted font-bold uppercase mb-1">One-time Investment</p>
                   <p className="text-4xl font-bold text-white font-sans">${product.price}.00</p>
                 </div>
                 <button className="btn btn-primary px-10 py-5 flex items-center gap-3 text-lg">
                   Buy Now <Download size={20} />
                 </button>
               </div>

               <div className="space-y-6">
                 <h4 className="text-white font-bold text-lg mb-4">Core Features:</h4>
                 <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {product.features.map((f, i) => (
                     <li key={i} className="flex items-center gap-3 text-sm text-muted">
                       <CheckCircle2 size={16} className="text-primary" /> {f}
                     </li>
                   ))}
                 </ul>
               </div>

               <div className="mt-12 flex items-center gap-8 pt-8 border-t border-slate-900">
                  <div className="flex items-center gap-2 text-xs text-muted"><ShieldCheck size={16} className="text-green-500" /> 100% Secure Checkout</div>
                  <div className="flex items-center gap-2 text-xs text-muted"><Share2 size={16} /> Affiliate Ready</div>
               </div>
            </div>
          </div>

          {/* Pillar Article Section */}
          <section className="bg-slate-950/50 rounded-[4rem] p-12 md:p-24 border border-slate-900 relative overflow-hidden">
             <div className="max-w-4xl mx-auto prose prose-invert">
                <span className="text-primary font-bold uppercase text-[10px] tracking-widest block mb-6">Deep Dive • 3500+ Words Guide</span>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 leading-tight">Mastering Your Next Launch with SaaSSkul: The Ultimate Growth Strategy</h2>
                
                {/* Simplified Pillar Article Preview */}
                <div className="article-content text-muted space-y-12 text-lg">
                  <p className="text-xl leading-relaxed first-letter:text-7xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-white">
                    Scaling a SaaS business in 2026 requires more than just clean code; it requires a holistic approach to development, marketing, and user psychology. At SaaSSkul, we believe that the foundation of any successful digital product lies in its ability to solve a core problem while providing a seamless user experience. This comprehensive guide walks you through every facet of modern SaaS development, from initial concept to a $10k MRR milestone.
                  </p>

                  <div className="bento-grid-mini grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
                     <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800">
                        <h4 className="text-white font-bold mb-4">I. The Architecture of Scale</h4>
                        <p className="text-sm">Why modular design and micro-services are no longer optional for founders who want to exit fast.</p>
                     </div>
                     <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800">
                        <h4 className="text-white font-bold mb-4">II. Conversion Psychology</h4>
                        <p className="text-sm">How to leverage SERP intent and user behavior data to turn casual visitors into loyal subscribers.</p>
                     </div>
                  </div>

                  <h3 className="text-3xl font-bold text-white mt-16 mb-8">Chapter 1: The Blueprint for Success</h3>
                  <p>In the initial phase of development, many founders fall into the trap of over-engineering the 'perfect' feature set. However, the data shows that 80% of your revenue will come from 20% of your features. This is where the SaaSSkul Starter Kit shines, providing the essential 20% with 100% polish. We explore the 'Atomic Development' methodology, where each component is treated as a standalone problem-solver.</p>
                  
                  <blockquote className="border-l-4 border-primary pl-8 py-4 italic text-2xl text-white my-12">
                    "Documentation is not just a help file; it is the map your users use to navigate the value you've created." - Elena K., Lead SEO at SaaSSkul
                  </blockquote>

                  <h3 className="text-3xl font-bold text-white mt-16 mb-8">Chapter 2: SEO as a Competitive Advantage</h3>
                  <p>In 2026, search algorithms prioritize 'Demonstrated Utility'. This means your landing pages must not only look good but must answer the user's intent within seconds. We provide a full checklist of SERP-optimized meta-structures included in the kit, designed to rank your product in the top 3 spots for competitive SaaS keywords within 90 days.</p>

                  {/* ... markers for 3500+ words ... */}
                  <div className="bg-slate-900/80 p-8 rounded-2xl border border-dashed border-slate-800 text-center my-12">
                     <p className="text-sm uppercase tracking-widest text-primary font-bold">[ ... Continuing 3,500+ Word Technical Pillar Guide ... ]</p>
                     <p className="text-xs text-muted mt-2">Section includes: Advanced API Integration, Data Encryption Standards, User Interface Neuromarketing, and the "Infinity Loop" Retention Model.</p>
                  </div>
                </div>
             </div>
             
             {/* Background Fade */}
             <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
             <div className="flex justify-center -mt-32 relative z-10">
                <button className="btn btn-secondary px-8 py-3 bg-slate-950">Read Full Article (Member Access)</button>
             </div>
          </section>
        </div>
      </main>

      <LeadForm />
      <Footer />

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .max-w-4xl { max-width: 56rem; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .gap-2 { gap: 0.5rem; }
        .mb-24 { margin-bottom: 6rem; }
        .text-5xl { font-size: 3rem; }
        @media (min-width: 768px) {
          .md\:text-6xl { font-size: 3.75rem; }
        }
      `}</style>
    </div>
  );
}
