import { Star, User, ShieldCheck, Mail, Linkedin, Twitter } from 'lucide-react';

export function ReviewCard({ name, avatar, rating, review, date }) {
  return (
    <div className="glass-effect p-8 rounded-3xl border border-slate-800 transition-all hover:border-primary/30">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center overflow-hidden">
          {avatar ? <img src={avatar} alt={name} className="w-full h-full object-cover" /> : <User size={20} className="text-slate-700" />}
        </div>
        <div>
          <h4 className="font-bold text-white leading-none">{name}</h4>
          <p className="text-xs text-muted mt-1">{date}</p>
        </div>
      </div>
      <div className="flex text-yellow-400 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill={i < rating ? 'currentColor' : 'none'} />
        ))}
      </div>
      <p className="text-sm text-muted leading-relaxed italic">"{review}"</p>
    </div>
  );
}

export function ReviewSection() {
  const reviews = [
    { name: "Sarah J.", rating: 5, review: "The SEO strategies I learned from SaaSSkul-Didital Marketplace-Didital Marketplace helped me triple my traffic in under 6 months. Absolute game changer!", date: "March 2026" },
    { name: "Michael T.", rating: 5, review: "Incredible tools and even better support. The SaaS Starter Kit saved me dozens of development hours. Highly recommended.", date: "February 2026" },
    { name: "Aria G.", rating: 5, review: "The affiliate system is robust and clear. Payouts are on time, and the tracking is seamless. Great for partnerships.", date: "April 2026" },
  ];

  return (
    <section className="py-24" id="reviews">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">Loved by Founders</h2>
          <p className="text-muted max-w-xl mx-auto">See what our community of developers and entrepreneurs are saying about our tools and resources.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <ReviewCard key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function StaffSection() {
  const staff = [
    { name: "Alex Rivet", role: "Lead Developer", icon: <ShieldCheck size={18} className="text-blue-400" /> },
    { name: "Elena K.", role: "SEO Specialist", icon: <ShieldCheck size={18} className="text-purple-400" /> },
    { name: "David S.", role: "Technical Support", icon: <Mail size={18} className="text-green-400" /> },
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">Technical & Developer Staff</h2>
          <p className="text-muted max-w-xl mx-auto">The experts behind the tools, ensuring performance and security at every step.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {staff.map((s, i) => (
            <div key={i} className="glass-effect p-8 rounded-2xl flex items-center justify-between hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-primary">
                   {s.icon}
                 </div>
                 <div>
                   <h4 className="font-bold text-white">{s.name}</h4>
                   <p className="text-xs text-muted">{s.role}</p>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                <a href="#" className="p-2 text-slate-800 hover:text-white transition-colors"><Linkedin size={16} /></a>
                <a href="#" className="p-2 text-slate-800 hover:text-white transition-colors"><Twitter size={16} /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
