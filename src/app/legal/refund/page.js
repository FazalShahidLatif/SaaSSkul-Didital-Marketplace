'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HelpCircle, AlertCircle, RefreshCcw } from 'lucide-react';

export default function RefundPolicy() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary"><RefreshCcw size={32} /></div>
            <h1 className="text-4xl md:text-6xl font-bold text-white">Refund Policy</h1>
          </div>
          
          <p className="text-xl text-muted mb-12 leading-relaxed">
            At SaaSSkul-Didital Marketplace, we strive to provide high-quality digital products and tools. Because our products are digital and delivered via instant download or access, we have a specific refund policy in place.
          </p>

          <div className="prose prose-invert prose-lg text-muted space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">1. No-Refund Policy for Digital Goods</h2>
              <p>Due to the irrevocable nature of digital software, kits, and articles, <strong>all sales are final</strong> once the product has been downloaded or accessed. We do not offer refunds or exchanges for "change of mind" or "incorrect purchase."</p>
            </section>

            <section className="bg-slate-900/50 p-10 rounded-3xl border border-slate-800">
               <div className="flex items-center gap-4 mb-6">
                 <AlertCircle size={24} className="text-primary" />
                 <h3 className="text-2xl font-bold text-white">Exceptions</h3>
               </div>
               <p className="mb-4">We may consider refund requests in the following exceptional circumstances:</p>
               <ul className="list-disc pl-6 space-y-2 mt-4 text-sm">
                 <li><strong>Technical Issues:</strong> If a product is fundamentally broken or does not match the description, and our technical staff cannot resolve the issue within 7 business days.</li>
                 <li><strong>Double Purchase:</strong> If you accidentally purchased the same product twice using the same account.</li>
               </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">2. Requesting a Refund</h2>
              <p>To request a refund under the exceptions listed above, please email <span className="text-primary">support@SaaSSkul-Didital Marketplace.shop</span> within 14 days of your purchase. Your request must include:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Your Order ID</li>
                <li>The email address used for purchase</li>
                <li>Detailed reason for the refund request (including screenshots of any technical issues)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">3. Processing Time</h2>
              <p>Refund requests are reviewed by our billing department within 3-5 business days. If approved, the refund will be processed back to your original payment method (Stripe/PayPal) and may take 5-10 days to appear in your account.</p>
            </section>

            <section className="pt-12 border-t border-slate-900 flex items-center gap-4">
              <HelpCircle size={20} className="text-muted" />
              <p className="text-sm">Have questions about your purchase? Visit our <Link href="/about" className="text-primary hover:underline">Support Page</Link> for assistance.</p>
            </section>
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

import Link from 'next/link';

