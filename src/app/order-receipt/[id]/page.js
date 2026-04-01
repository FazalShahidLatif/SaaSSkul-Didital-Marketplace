'use client';
import { useEffect, useState } from 'react';
import { Printer, Download, ArrowLeft, Mail } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function OrderReceiptPage({ params }) {
  const { id } = params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      const { data, error } = await supabase
        .from('orders')
        .select(`*, products(name, category)`)
        .eq('id', id)
        .single();
      
      if (data) setOrder(data);
      setLoading(false);
    }
    fetchOrder();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="bg-background min-h-screen pt-40 text-center text-white">Generating PDF...</div>;
  if (!order) return <div className="bg-background min-h-screen pt-40 text-center text-white">Order Not Found</div>;

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Navigation Bar (Hidden on Print) */}
        <div className="flex items-center justify-between mb-12 print:hidden">
          <Link href={`/order-success/${order.id}`} className="flex items-center gap-2 text-muted hover:text-white transition-colors">
            <ArrowLeft size={16} /> Back to Success
          </Link>
          <div className="flex gap-4">
            <button onClick={handlePrint} className="btn btn-secondary px-6 py-2 flex items-center gap-2">
              Print Receipt <Printer size={16} />
            </button>
            <button className="btn btn-primary px-6 py-2 flex items-center gap-2">
              Download PDF <Download size={16} />
            </button>
          </div>
        </div>

        {/* receipt Body */}
        <div className="bg-white text-slate-900 p-12 md:p-16 rounded-3xl shadow-2xl relative overflow-hidden print:shadow-none print:bg-transparent">
          
          <div className="flex justify-between items-start mb-16">
            <div>
              <h1 className="text-3xl font-black mb-1 uppercase tracking-tighter italic">SaaSSkul</h1>
              <p className="text-xs font-bold text-muted uppercase tracking-widest">Digital Market Place</p>
              <div className="mt-6 space-y-1 text-sm text-slate-500">
                <p>https://saasskul.shop</p>
                <p>support@saasskul.shop</p>
                <p>VAT: {order.vat_number || 'EU123456789'}</p>
                <p>TaxID: {order.tax_id || '987-654-321'}</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-bold uppercase mb-4 italic text-slate-300">Invoice</h2>
              <div className="space-y-1 text-sm">
                <p className="font-bold">Order ID</p>
                <p className="font-mono text-xs mb-4">{order.id}</p>
                <p className="font-bold">Date Issued</p>
                <p>{new Date(order.created_at).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 px-8 py-10 bg-slate-50 rounded-2xl border border-slate-100">
             <div>
               <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Billed To</p>
               <h4 className="font-bold text-lg mb-1">{order.customer_name}</h4>
               <p className="text-sm text-slate-500 italic"><Mail size={12} className="inline mr-2" />{order.customer_email}</p>
             </div>
             <div>
               <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Payment Status</p>
               <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
                 order.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
               }`}>
                 {order.status}
               </span>
             </div>
          </div>

          <table className="w-full mb-16">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-4 text-xs font-bold uppercase tracking-widest text-slate-400">Description</th>
                <th className="text-left py-4 text-xs font-bold uppercase tracking-widest text-slate-400">Category</th>
                <th className="text-right py-4 text-xs font-bold uppercase tracking-widest text-slate-400">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="py-8">
                  <p className="font-bold text-lg mb-1">{order.products.name}</p>
                  <p className="text-xs text-slate-400">SaaSSkul Tool Access License</p>
                </td>
                <td className="py-8">
                  <span className="text-xs font-bold bg-slate-100 px-3 py-1 rounded-full uppercase tracking-widest text-slate-500">
                    {order.products.category}
                  </span>
                </td>
                <td className="py-8 text-right font-bold text-lg">
                  ${order.amount}.00
                </td>
              </tr>
            </tbody>
          </table>

          <div className="flex justify-end pr-8">
            <div className="w-full md:w-64 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Subtotal</span>
                <span className="font-bold">${order.amount}.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Tax</span>
                <span className="font-bold">$0.00</span>
              </div>
              <div className="flex justify-between text-2xl font-black pt-6 border-t border-slate-200">
                <span className="uppercase tracking-tighter">Total</span>
                <span>${order.amount}.00</span>
              </div>
            </div>
          </div>

          <div className="mt-24 pt-12 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 italic">"Thank you for your purchase. Please keep this for your records."</p>
            <p className="text-[10px] text-slate-300 font-bold uppercase mt-4 tracking-[0.5rem]">SaaSSkul.shop</p>
          </div>
        </div>
      </div>
    </div>
  );
}
