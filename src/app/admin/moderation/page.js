'use client';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';
import { Check, X, ExternalLink, Shield, AlertTriangle } from 'lucide-react';

export default function AdminModeration() {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPending();
  }, []);

  async function fetchPending() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('status', 'pending')
      .eq('certification_fee_paid', true);
    setPendingProducts(data || []);
    setLoading(false);
  }

  async function handleAction(id, status) {
    const { error } = await supabase
      .from('products')
      .update({ status })
      .eq('id', id);
    
    if (!error) {
      setPendingProducts(prev => prev.filter(p => p.id !== id));
      // If approved, we might want to check if the vendor is now qualified
      if (status === 'certified') {
        const product = pendingProducts.find(p => p.id === id);
        updateVendorQualification(product.owner_id);
      }
    }
  }

  async function updateVendorQualification(vendorId) {
    const { count } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true })
      .eq('owner_id', vendorId)
      .eq('status', 'certified');
    
    if (count >= 5) {
      await supabase
        .from('profiles')
        .update({ is_qualified: true })
        .eq('id', vendorId);
    }
  }

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <Shield className="text-primary" size={40} />
            <h1 className="text-4xl font-bold text-white uppercase italic">Admin Moderation</h1>
          </div>

          <div className="glass-effect rounded-[3rem] border border-slate-800 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-900/50 border-b border-slate-800">
                <tr>
                  <th className="px-8 py-6 text-xs font-bold uppercase text-muted">Product</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase text-muted">Category</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase text-muted">Files</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase text-muted underline">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {pendingProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="px-8 py-8">
                       <div className="font-bold text-white">{p.name}</div>
                       <div className="text-xs text-muted truncate max-w-xs">{p.description}</div>
                    </td>
                    <td className="px-8 py-8">
                       <span className="bg-slate-800 text-xs font-bold px-3 py-1 rounded-full text-slate-300">
                         {p.category}
                       </span>
                    </td>
                    <td className="px-8 py-8">
                       <a href={p.file_path} target="_blank" className="text-primary hover:underline flex items-center gap-2 text-sm">
                         Review Source <ExternalLink size={14} />
                       </a>
                    </td>
                    <td className="px-8 py-8">
                       <div className="flex gap-3">
                          <button 
                            onClick={() => handleAction(p.id, 'certified')}
                            className="p-3 bg-green-500/20 text-green-500 rounded-xl hover:bg-green-500 hover:text-white transition-all"
                          >
                            <Check size={18} />
                          </button>
                          <button 
                            onClick={() => handleAction(p.id, 'rejected')}
                            className="p-3 bg-red-500/20 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                          >
                            <X size={18} />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
                {pendingProducts.length === 0 && !loading && (
                  <tr>
                    <td colSpan="4" className="px-8 py-20 text-center text-muted italic">
                       <div className="flex flex-col items-center gap-4">
                         <AlertTriangle size={32} className="opacity-20" />
                         No products currently awaiting certification.
                       </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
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
