'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';
import { Upload, Info, ShieldCheck, AlertCircle } from 'lucide-react';

export default function ProductSubmit() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    file_path: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // 1. Create the product record
      const { data: product, error: productError } = await supabase
        .from('products')
        .insert({
          ...formData,
          owner_id: user.id,
          status: 'pending',
          certification_fee_paid: false
        })
        .select()
        .single();

      if (productError) throw productError;

      // 2. Trigger Certification Fee Payment
      const res = await fetch('/api/certify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          userId: user.id,
          email: user.email
        })
      });
      const { url } = await res.json();
      if (url) window.location.href = url;

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter italic">Submit for Certification</h1>
            <p className="text-xl text-muted">Join the elite fleet of SaaSSkul-Didital Marketplace vendors. High-quality products only.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 glass-effect p-12 rounded-[3rem] border border-slate-800">
             
             {error && (
               <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-4 text-red-500 text-sm">
                 <AlertCircle size={20} /> {error}
               </div>
             )}

             <div>
                <label className="block text-xs font-bold text-muted uppercase mb-4 tracking-widest">Asset Name</label>
                <input 
                  type="text" 
                  required 
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5 text-white outline-none focus:border-primary transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div>
                  <label className="block text-xs font-bold text-muted uppercase mb-4 tracking-widest">Category</label>
                  <select 
                    required 
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5 text-white outline-none focus:border-primary transition-all appearance-none"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="">Select Category</option>
                    <option value="SaaS Kit">SaaS Kit</option>
                    <option value="AI Tool">AI Tool</option>
                    <option value="Developer Tool">Developer Tool</option>
                  </select>
               </div>
               <div>
                  <label className="block text-xs font-bold text-muted uppercase mb-4 tracking-widest">Asset Source URL</label>
                  <input 
                    type="url" 
                    required 
                    placeholder="e.g. GitHub Private Repo or Drive Link"
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5 text-white outline-none focus:border-primary transition-all"
                    value={formData.file_path}
                    onChange={(e) => setFormData({...formData, file_path: e.target.value})}
                  />
               </div>
             </div>

             <div>
                <label className="block text-xs font-bold text-muted uppercase mb-4 tracking-widest">Detailed Description</label>
                <textarea 
                  required 
                  rows={6}
                  maxLength={500}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5 text-white outline-none focus:border-primary transition-all resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
             </div>

             <div className="bg-slate-950 p-8 rounded-3xl border border-slate-900 space-y-4">
                <div className="flex items-center gap-4 text-primary">
                  <ShieldCheck size={24} />
                  <h4 className="font-bold text-lg uppercase tracking-tight">Certification Fee</h4>
                </div>
                <p className="text-sm text-muted">A mandatory <strong>$4.99 non-refundable fee</strong> is required for each submission. This fee covers human review, security checks, and hosting of your asset in our secure marketplace.</p>
                <div className="text-2xl font-black text-white italic">$4.99 <span className="text-xs text-muted font-bold uppercase not-italic">One-time payment</span></div>
             </div>

             <div className="flex items-center gap-4 text-xs text-muted p-4 italic">
                <Info size={16} className="text-primary shrink-0" />
                By submitting, you agree to our Vendor Terms including the 85/15 revenue split policy.
             </div>

             <button 
               type="submit" 
               disabled={loading}
               className="btn btn-primary w-full py-5 text-xl font-black uppercase tracking-tighter italic flex items-center justify-center gap-3"
             >
               {loading ? 'Processing Transmissions...' : (
                 <>
                   Proceed to Payment & Certification <Upload size={20} />
                 </>
               )}
             </button>
          </form>
        </div>
      </main>
      <Footer />
      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
      `}</style>
    </div>
  );
}
