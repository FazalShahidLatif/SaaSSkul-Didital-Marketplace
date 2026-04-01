'use client';
import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ShieldCheck, CreditCard, ArrowRight, Lock } from 'lucide-react';

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    vatNumber: '',
    taxId: '',
    affiliateCode: ''
  });
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Mock fetching product from URL or state
    setProduct({
      id: '1',
      name: 'SaaS Starter Kit Pro',
      category: 'Development',
      price: 49
    });
  }, []);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // logic to call our /api/checkout and redirect to Stripe
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productId: product.id,
          productName: product.name,
          amount: product.price
        })
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch (err) {
      console.error('Checkout failed', err);
    } finally {
      setLoading(false);
    }
  };

  if (!product) return null;

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left: Checkout Form */}
            <div>
              <h1 className="text-4xl font-bold text-white mb-8 italic uppercase">Checkout</h1>
              <form onSubmit={handleCheckout} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-muted uppercase mb-2">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-6 py-4 text-white outline-none focus:border-primary"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted uppercase mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-6 py-4 text-white outline-none focus:border-primary"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-muted uppercase mb-2">VAT Number (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-6 py-4 text-white outline-none focus:border-primary"
                      placeholder="e.g. EU123456789"
                      value={formData.vatNumber}
                      onChange={(e) => setFormData({...formData, vatNumber: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted uppercase mb-2">Tax ID (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-6 py-4 text-white outline-none focus:border-primary"
                      value={formData.taxId}
                      onChange={(e) => setFormData({...formData, taxId: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-xs font-bold text-muted uppercase mb-2">Affiliate / Promo Code</label>
                   <input 
                      type="text" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-6 py-4 text-white outline-none focus:border-primary"
                      value={formData.affiliateCode}
                      onChange={(e) => setFormData({...formData, affiliateCode: e.target.value})}
                    />
                </div>

                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 flex items-center gap-4 text-sm text-muted">
                   <Lock size={18} className="text-primary" />
                   Your transaction is secure and encrypted. Order IDs are generated using secure UUIDs.
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn btn-primary w-full py-5 text-lg font-bold flex items-center justify-center gap-3"
                >
                  {loading ? 'Processing...' : (
                    <>
                      Proceed to Secure Payment <CreditCard size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right: Order Summary */}
            <div className="glass-effect p-10 rounded-[2.5rem] border border-slate-800 sticky top-32">
               <h3 className="text-2xl font-bold text-white mb-8">Order Summary</h3>
               <div className="space-y-6 mb-8 pb-8 border-b border-slate-900">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white mb-1">{product.name}</h4>
                      <p className="text-xs text-muted font-bold uppercase">{product.category}</p>
                    </div>
                    <span className="font-bold text-white">${product.price}.00</span>
                  </div>
               </div>

               <div className="space-y-4">
                 <div className="flex justify-between text-sm">
                   <span className="text-muted">Subtotal</span>
                   <span className="text-white">${product.price}.00</span>
                 </div>
                 <div className="flex justify-between text-sm">
                   <span className="text-muted">Processing Fee</span>
                   <span className="text-white">$0.00</span>
                 </div>
                 <div className="flex justify-between text-xl font-bold pt-4 border-t border-slate-900">
                   <span className="text-white">Total</span>
                   <span className="text-primary">${product.price}.00</span>
                 </div>
               </div>

               <div className="mt-12 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-muted">
                    <ShieldCheck size={16} className="text-green-500" /> Instant Digital Delivery
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted">
                    <ArrowRight size={16} className="text-primary" /> Lifetime Updates Included
                  </div>
               </div>
            </div>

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
