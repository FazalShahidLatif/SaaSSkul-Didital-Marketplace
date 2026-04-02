'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Star, MessageSquare, ShieldCheck, Send } from 'lucide-react';
import { useState } from 'react';

export default function FeedbackPage() {
  const [rating, setRating] = useState(5);

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Your Influence on <br /><span className="gradient-text">SaaSSkul Digital Marketplace</span></h1>
            <p className="text-xl text-muted leading-relaxed">Help us shape the future of the SaaS ecosystem. Your feedback directly impacts our product roadmap and asset quality.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
             <div>
                <h2 className="text-3xl font-bold text-white mb-8">Why your feedback matters</h2>
                <div className="space-y-8">
                   <div className="flex gap-6">
                      <div className="text-primary"><Star size={24} /></div>
                      <div>
                         <h4 className="text-white font-bold mb-2">Quality Control</h4>
                         <p className="text-muted text-sm">We use your reviews to keep only the highest performing assets on SaaSSkul Digital Marketplace.</p>
                      </div>
                   </div>
                   <div className="flex gap-6">
                      <div className="text-primary"><MessageSquare size={24} /></div>
                      <div>
                         <h4 className="text-white font-bold mb-2">Feature Requests</h4>
                         <p className="text-muted text-sm">Tell us what tools you need next. We build based on founder demand.</p>
                      </div>
                   </div>
                   <div className="flex gap-6">
                      <div className="text-primary"><ShieldCheck size={24} /></div>
                      <div>
                         <h4 className="text-white font-bold mb-2">Platform Integrity</h4>
                         <p className="text-muted text-sm">Report any issues and help us maintain a secure environment for all users.</p>
                      </div>
                   </div>
                </div>
             </div>

             <div className="glass-effect p-12 rounded-[3.5rem] border border-slate-800">
                <h3 className="text-2xl font-bold text-white mb-10">Share Your Experience</h3>
                <form className="space-y-8">
                   <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">Rating</label>
                      <div className="flex gap-3">
                         {[1, 2, 3, 4, 5].map((star) => (
                           <button 
                             key={star} 
                             type="button"
                             onClick={() => setRating(star)}
                             className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${rating >= star ? 'bg-primary/20 border-primary text-primary' : 'bg-slate-950 border-slate-800 text-slate-600'}`}
                           >
                             <Star size={20} fill={rating >= star ? 'currentColor' : 'none'} />
                           </button>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Feedback Type</label>
                      <select className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:border-primary transition-colors outline-none appearance-none">
                         <option>General Experience</option>
                         <option>Bug Report</option>
                         <option>Feature Request</option>
                         <option>Product Review</option>
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Your Thoughts</label>
                      <textarea className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:border-primary transition-colors outline-none h-40 resize-none" placeholder="What's on your mind?"></textarea>
                   </div>

                   <button className="w-full bg-white text-black py-5 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-3">
                      Submit Feedback
                   </button>
                </form>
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
