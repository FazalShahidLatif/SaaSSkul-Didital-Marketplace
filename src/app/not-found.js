import Link from 'next/link';
import { Bot, Home, Search, HelpCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center p-6 bg-slate-950">
      <div className="max-w-2xl w-full text-center p-12 glass-effect rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden">
        
        {/* Animated Background Element */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary opacity-20 rounded-full blur-[80px] animate-pulse" />
        
        <div className="relative z-10">
          <div className="w-24 h-24 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center text-primary mx-auto mb-10 shadow-lg">
            <Bot size={48} className="animate-bounce" />
          </div>

          <h1 className="text-8xl font-black text-white mb-4 tracking-tighter gradient-text">404</h1>
          <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest italic">Signal Lost in Orbit</h2>
          
          <p className="text-lg text-muted mb-12 max-w-md mx-auto leading-relaxed">
            "I've scanned the entire SaaSSkul-Didital Marketplace.shop sector, but the page you are looking for has vanished. My logic patterns suggest a typo or a broken transmission."
            <br /><span className="text-primary mt-4 block font-bold">- SaaSSkul-Didital Marketplace AI Agent</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Link href="/" className="btn btn-primary px-8 py-4 flex items-center gap-2 w-full sm:w-auto">
               <Home size={18} /> Back to HQ
             </Link>
             <Link href="/products" className="btn btn-secondary px-8 py-4 flex items-center gap-2 w-full sm:w-auto">
               <Search size={18} /> Search Marketplace
             </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-900 flex items-center justify-center gap-6 text-xs text-muted">
            <Link href="/about" className="hover:text-white transition-colors flex items-center gap-1">
              <HelpCircle size={14} /> Need more help?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
