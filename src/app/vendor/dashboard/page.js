'use client';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';
import { Shield, CreditCard, PieChart, CheckCircle, Clock, XCircle, TrendingUp } from 'lucide-react';

export default function VendorDashboard() {
  const [vendorProfile, setVendorProfile] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // 1. Fetch Profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    setVendorProfile(profile);

    // 2. Fetch Products
    const { data: productsData } = await supabase
      .from('products')
      .select('*')
      .eq('owner_id', user.id);
    setProducts(productsData || []);
    setLoading(false);
  }

  const certifiedCount = products.filter(p => p.status === 'certified').length;
  const qualificationProgress = (certifiedCount / 5) * 100;

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <h1 className="text-4xl font-bold text-white uppercase italic">Vendor Command Center</h1>
            <div className="flex gap-4">
              <button className="btn btn-primary px-8 py-4">+ Submit New Product</button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="glass-effect p-10 rounded-[3rem] border border-slate-800">
               <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 bg-primary/10 rounded-2xl text-primary"><TrendingUp size={24} /></div>
                 <h3 className="text-lg font-bold text-white uppercase tracking-widest">Total Earnings</h3>
               </div>
               <div className="text-4xl font-black text-white">${vendorProfile?.total_earnings || '0.00'}<span className="text-sm text-muted font-bold ml-2">USD</span></div>
               <p className="text-xs text-muted mt-4 font-bold">85% Revenue Share Active</p>
            </div>

            <div className="glass-effect p-10 rounded-[3rem] border border-slate-800 relative overflow-hidden">
               <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500"><CheckCircle size={24} /></div>
                 <h3 className="text-lg font-bold text-white uppercase tracking-widest">Certified Assets</h3>
               </div>
               <div className="text-4xl font-black text-white">{certifiedCount}<span className="text-sm text-muted font-bold ml-2">/ 5</span></div>
               <div className="mt-6 h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                 <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${Math.min(qualificationProgress, 100)}%` }}></div>
               </div>
            </div>

            <div className="glass-effect p-10 rounded-[3rem] border border-primary/20 relative overflow-hidden">
               <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 bg-green-500/10 rounded-2xl text-green-500"><Shield size={24} /></div>
                 <h3 className="text-lg font-bold text-white uppercase tracking-widest">Qualification</h3>
               </div>
               <div className="text-xl font-bold text-white">
                 {vendorProfile?.is_qualified ? (
                   <span className="text-green-500 uppercase italic">✅ Qualified for Discounts</span>
                 ) : (
                   <span className="text-muted uppercase italic">❌ Not Eligible</span>
                 )}
               </div>
               <p className="text-xs text-muted mt-4">Unlock $4.99 platform discounts when qualified.</p>
            </div>
          </div>

          {/* Product Management */}
          <div className="glass-effect rounded-[3rem] border border-slate-800 overflow-hidden">
            <h3 className="px-10 py-8 text-2xl font-bold text-white border-b border-slate-800">My Product Fleet</h3>
            <table className="w-full text-left">
              <thead className="bg-slate-900/50 border-b border-slate-800">
                <tr>
                  <th className="px-8 py-6 text-xs font-bold uppercase text-muted">Asset Name</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase text-muted">Certification Status</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase text-muted">Price Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="px-8 py-8">
                       <div className="font-bold text-white">{p.name}</div>
                       <div className="text-xs text-muted">{p.category}</div>
                    </td>
                    <td className="px-8 py-8">
                       <div className="flex items-center gap-2">
                         {p.status === 'certified' && <span className="text-green-500 flex items-center gap-1 text-xs font-bold uppercase"><CheckCircle size={14} /> Certified</span>}
                         {p.status === 'pending' && <span className="text-yellow-500 flex items-center gap-1 text-xs font-bold uppercase"><Clock size={14} /> Awaiting Review</span>}
                         {p.status === 'rejected' && <span className="text-red-500 flex items-center gap-1 text-xs font-bold uppercase"><XCircle size={14} /> Rejected</span>}
                       </div>
                    </td>
                    <td className="px-8 py-8 text-white font-bold">
                       ${p.price}
                    </td>
                  </tr>
                ))}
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
