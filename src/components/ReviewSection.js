'use client';
import { Star, User } from 'lucide-react';

export default function ReviewSection() {
  const reviews = [
    { name: "John D.", text: "Best decision for my startup. The code is top-notch.", rating: 5 },
    { name: "Sarah K.", text: "SaaSSkul Digital Marketplace assets are incredibly well-documented.", rating: 5 },
    { name: "Mike R.", text: "Saved me months of work. Worth every penny.", rating: 5 }
  ];

  return (
    <section className="py-24 bg-slate-950 border-y border-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12 text-center uppercase tracking-tighter">Founder Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="glass-effect p-8 rounded-3xl border border-slate-800">
              <div className="flex gap-1 mb-4 text-yellow-500">
                {[...Array(r.rating)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
              </div>
              <p className="text-slate-300 mb-6 italic">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-slate-500">
                  <User size={16} />
                </div>
                <span className="text-sm font-bold text-white">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
