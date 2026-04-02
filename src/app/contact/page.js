'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Mail, MessageSquare, Globe, Send, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
              {/* Left Side: Info */}
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tighter uppercase">
                  Let's Build the <br /><span className="gradient-text">Future Together</span>
                </h1>
                <p className="text-xl text-muted mb-12 leading-relaxed">
                  Have a question about a digital asset? Need technical support? Or just want to talk SaaS? Our team at SaaSSkul Digital Marketplace is here to help.
                </p>

                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Email Us</h4>
                      <p className="text-muted">support@saasskul.shop</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Live Chat</h4>
                      <p className="text-muted">Available Mon-Fri, 9am - 6pm GMT</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Digital HQ</h4>
                      <p className="text-muted">Global Operations, Hosted on SaaSSkul Digital Marketplace</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="glass-effect p-8 md:p-12 rounded-[3rem] border border-slate-800">
                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Name</label>
                      <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:border-primary transition-colors outline-none" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Email</label>
                      <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:border-primary transition-colors outline-none" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Subject</label>
                    <select className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:border-primary transition-colors outline-none appearance-none">
                      <option>General Inquiry</option>
                      <option>Product Support</option>
                      <option>Affiliate Program</option>
                      <option>Custom Development</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Message</label>
                    <textarea className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:border-primary transition-colors outline-none h-40 resize-none" placeholder="How can we help?"></textarea>
                  </div>
                  <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20">
                    <Send size={20} />
                    Send Message
                  </button>
                </form>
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
