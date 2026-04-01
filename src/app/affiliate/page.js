import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadForm from '@/components/LeadForm';
import { BadgePercent, Users, Wallet, ChartBar, CheckCircle2 } from 'lucide-react';

export default function AffiliateProgram() {
  const benefits = [
    { title: '30% Lifetime Commission', desc: 'Earn a massive 30% commission on every successful referral, for life.', icon: <BadgePercent size={20} /> },
    { title: '90-Day Cookie Window', desc: 'Our long-lasting cookies ensure you get credit even if the customer returns months later.', icon: <Users size={20} /> },
    { title: 'Monthly Payouts', desc: 'Reliable, on-time payments processed monthly via PayPal or Stripe.', icon: <Wallet size={20} /> },
    { title: 'Real-Time Analytics', desc: 'Track your clicks, conversions, and earnings in real-time through your dashboard.', icon: <ChartBar size={20} /> },
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-24">
            <span className="text-primary font-bold uppercase text-xs tracking-widest block mb-4">Partner with SaaSSkul-Didital Marketplace</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Scale Your Earnings with <br /><span className="gradient-text">Our Affiliate Program</span></h1>
            <p className="text-xl text-muted leading-relaxed">Join a community of thousands of creators and developers who are earning passive income by recommending SaaSSkul-Didital Marketplace tools.</p>
            
            <div className="flex flex-col sm:row items-center justify-center gap-4 mt-12">
               <button className="btn btn-primary px-10 py-5 text-lg">Apply to Join</button>
               <button className="btn btn-secondary px-10 py-5 text-lg">Affiliate Login</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
             {benefits.map((b, i) => (
               <div key={i} className="glass-effect p-8 rounded-3xl border border-slate-800 hover:border-primary/30 transition-colors">
                 <div className="text-primary mb-6">{b.icon}</div>
                 <h4 className="text-xl font-bold text-white mb-4">{b.title}</h4>
                 <p className="text-sm text-muted leading-relaxed">{b.desc}</p>
               </div>
             ))}
          </div>

          <section className="py-24 border-y border-slate-900">
             <div className="max-w-4xl mx-auto">
               <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center uppercase italic">How it works</h2>
               <div className="space-y-12">
                 <div className="flex flex-col md:row items-start gap-12 group">
                    <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center text-primary font-bold text-2xl group-hover:bg-primary/20 transition-colors">1</div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Sign Up & Get Approved</h4>
                      <p className="text-muted leading-relaxed">Complete our simple application form. We review all applications within 48 hours to ensure a high-quality partnership network.</p>
                    </div>
                 </div>
                 <div className="flex flex-col md:row items-start gap-12 group">
                    <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center text-primary font-bold text-2xl group-hover:bg-primary/20 transition-colors">2</div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Promote Our Tools</h4>
                      <p className="text-muted leading-relaxed">Access your unique referral links and pre-made marketing assets (banners, copy, social posts) directly from your dashboard.</p>
                    </div>
                 </div>
                 <div className="flex flex-col md:row items-start gap-12 group">
                    <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center text-primary font-bold text-2xl group-hover:bg-primary/20 transition-colors">3</div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Earn Commissions</h4>
                      <p className="text-muted leading-relaxed">Every purchase made through your link earns you 30%. Track your performance and watch your commissions grow.</p>
                    </div>
                 </div>
               </div>
             </div>
          </section>

          <section className="py-24" id="terms">
            <div className="max-w-3xl mx-auto glass-effect p-12 rounded-3xl border border-slate-800">
              <h3 className="text-2xl font-bold text-white mb-8">Affiliate Terms Snippet</h3>
              <ul className="space-y-4 text-sm text-muted mb-12">
                <li className="flex gap-3"><CheckCircle2 size={16} className="text-primary flex-shrink-0" /> Minimum payout threshold: $50.00</li>
                <li className="flex gap-3"><CheckCircle2 size={16} className="text-primary flex-shrink-0" /> Pay-per-click OR self-referral is strictly prohibited.</li>
                <li className="flex gap-3"><CheckCircle2 size={16} className="text-primary flex-shrink-0" /> Commissions are released after a 30-day review period.</li>
                <li className="flex gap-3"><CheckCircle2 size={16} className="text-primary flex-shrink-0" /> We reserve the right to terminate accounts for fraudulent activities.</li>
              </ul>
              <Link href="/legal/terms" className="text-primary text-sm font-bold uppercase hover:underline">Read Full Affiliate Agreement &rarr;</Link>
            </div>
          </section>
        </div>
      </main>

      <LeadForm />
      <Footer />

      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
        .max-w-4xl { max-width: 56rem; }
        .max-w-3xl { max-width: 42rem; }
        .text-center { text-align: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-center { justify-content: center; }
        .gap-4 { gap: 1rem; }
        .gap-8 { gap: 2rem; }
        .gap-12 { gap: 3rem; }
        .space-y-4 > * + * { margin-top: 1rem; }
        .space-y-12 > * + * { margin-top: 3rem; }
        @media (min-width: 640px) { .sm\:row { flex-direction: row; } }
      `}</style>
    </div>
  );
}
