'use client';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle, Download, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function OrderSuccessPage({ params }) {
  const { id } = params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      const { data, error } = await supabase
        .from('orders')
        .select(`*, products(name, category, file_path)`)
        .eq('id', id)
        .single();
      
      if (data) setOrder(data);
      setLoading(false);
    }
    fetchOrder();
  }, [id]);

  if (loading) return <div className="bg-background min-h-screen pt-40 text-center text-white">Verifying Transmission...</div>;
  if (!order) return <div className="bg-background min-h-screen pt-40 text-center text-white">Order Not Found</div>;

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-green-500/20 border border-green-500/50 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8 animate-in zoom-in duration-500">
               <CheckCircle size={40} />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter italic">Payment Successful</h1>
            <p className="text-xl text-muted">Your order <span className="text-primary font-mono text-sm">{order.id}</span> has been confirmed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Left: Product Delivery */}
            <div className="glass-effect p-10 rounded-[2.5rem] border border-slate-800">
               <h3 className="text-2xl font-bold text-white mb-8 border-b border-slate-900 pb-4">Secure Access</h3>
               <div className="bg-slate-950 p-6 rounded-2xl border border-slate-900 mb-8 flex items-center justify-between">
                 <div>
                   <h4 className="font-bold text-white mb-1">{order.products.name}</h4>
                   <p className="text-xs text-muted font-bold uppercase">{order.products.category}</p>
                 </div>
                 <button className="btn btn-primary p-3 rounded-xl">
                   <Download size={20} />
                 </button>
               </div>
               
               <p className="text-xs text-muted mb-8 italic">
                 "I've generated a unique download link for your kit. It will expire in 24 hours for security."
                 <br /><span className="text-primary mt-2 block font-bold">- SaaSSkul AI Agent</span>
               </p>

               <button className="btn btn-primary w-full py-4 flex items-center justify-center gap-3">
                 Start Secure Download <Download size={18} />
               </button>
            </div>

            {/* Right: Order Details */}
            <div className="glass-effect p-10 rounded-[2.5rem] border border-slate-800 flex flex-col">
               <h3 className="text-2xl font-bold text-white mb-8 border-b border-slate-900 pb-4">Summary</h3>
               <div className="space-y-4 text-sm mb-auto">
                 <div className="flex justify-between">
                   <span className="text-muted">Order Date</span>
                   <span className="text-white">{new Date(order.created_at).toLocaleDateString()}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-muted">Total Paid</span>
                   <span className="text-white">${order.amount}.00</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-muted">Payment Method</span>
                   <span className="text-white">Stripe Checkout</span>
                 </div>
               </div>

               <div className="mt-8 pt-8 border-t border-slate-900">
                 <Link href={`/order-receipt/${order.id}`} className="btn btn-secondary w-full py-4 flex items-center justify-center gap-3">
                   View Receipt / Invoice <FileText size={18} />
                 </Link>
               </div>
            </div>
          </div>

          <div className="text-center">
             <Link href="/products" className="text-primary font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:underline">
               Explore More Marketplace Treasures <ArrowRight size={16} />
             </Link>
          </div>
        </div>
      </main>
      <Footer />
      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
        .max-w-4xl { max-width: 56rem; }
      `}</style>
    </div>
  );
}
