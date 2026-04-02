'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ShieldCheck, UserCheck, Trash2, Lock, FileSearch } from 'lucide-react';

export default function GDPRCompliance() {
  const principles = [
    { title: 'Data Minimization', desc: 'We only collect what is strictly necessary for your account and purchases.', icon: <Lock size={20} /> },
    { title: 'Transparency', desc: 'Complete clarity on how your data is processed, stored, and protected.', icon: <FileSearch size={20} /> },
    { title: 'User Control', desc: 'You have full control over your data, including access and deletion rights.', icon: <UserCheck size={20} /> },
    { title: 'Security First', desc: 'Advanced encryption and secure infrastructure for all data handling.', icon: <ShieldCheck size={20} /> },
  ];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary"><ShieldCheck size={32} /></div>
            <h1 className="text-4xl md:text-6xl font-bold text-white">GDPR Compliance</h1>
          </div>
          
          <p className="text-xl text-muted mb-16 leading-relaxed">
            SaaSSkul-Didital Marketplace is fully committed to protecting your privacy and complying with the General Data Protection Regulation (GDPR). Our platform is designed with "Privacy by Design" at its core.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
             {principles.map((p, i) => (
               <div key={i} className="glass-effect p-8 rounded-3xl border border-slate-800">
                 <div className="text-primary mb-4">{p.icon}</div>
                 <h4 className="text-xl font-bold text-white mb-2">{p.title}</h4>
                 <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
               </div>
             ))}
          </div>

          <div className="prose prose-invert prose-lg text-muted space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-6">Your Rights Under GDPR</h2>
              <p>As a user of SaaSSkul-Didital Marketplace, you have specific rights regarding your personal data:</p>
              <ul className="list-disc pl-6 space-y-4 mt-6">
                <li><strong>Right of Access:</strong> Request a copy of the personal data we hold about you.</li>
                <li><strong>Right to Rectification:</strong> Request correction of inaccurate OR incomplete data.</li>
                <li><strong>Right to Erasure:</strong> Request the deletion of your personal data ("Right to be Forgotten").</li>
                <li><strong>Right to Portability:</strong> Request the transfer of your data to another service provider.</li>
                <li><strong>Right to Withdraw Consent:</strong> Withdraw your consent for data processing at any time.</li>
              </ul>
            </section>

            <section className="bg-slate-900/50 p-10 rounded-3xl border border-slate-800">
               <div className="flex items-center gap-4 mb-6">
                 <Trash2 size={24} className="text-accent" />
                 <h3 className="text-2xl font-bold text-white">Data Deletion Request</h3>
               </div>
               <p className="mb-6">If you wish to delete your account and all associated data, please use our automated tool in your account settings or contact us directly.</p>
               <button className="btn btn-secondary border-accent text-accent hover:bg-accent/10">Request Data Deletion</button>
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

