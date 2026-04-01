import Link from 'next/link';
import { ArrowRight, ShoppingCart, Star } from 'lucide-react';

export function ProductCard({ id, name, price, description, image, rating, isComingSoon }) {
  return (
    <div className="glass-effect rounded-2xl overflow-hidden group hover:border-primary/50 transition-all duration-300">
      <div className="relative h-48 bg-slate-900 overflow-hidden">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-800">No Image</div>
        )}
        {isComingSoon && (
          <div className="absolute top-4 right-4 bg-accent text-white text-[10px] uppercase font-bold py-1 px-2 rounded">
            Coming Soon
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          {rating && (
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill={i < Math.floor(rating) ? 'currentColor' : 'none'} />
              ))}
            </div>
          )}
          <span className="text-xs text-muted">4.9 (128 reviews)</span>
        </div>
        
        <h3 className="text-lg font-bold mb-2 text-white group-hover:text-primary transition-colors">{name}</h3>
        <p className="text-sm text-muted mb-6 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold font-sans">${price}</span>
          <button className="p-3 bg-slate-800 hover:bg-primary rounded-xl text-white transition-colors">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ShopGrid({ products }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}

export function FeaturedProduct({ product }) {
  return (
    <div className="glass-effect rounded-3xl p-8 md:p-12 mb-20 overflow-hidden relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-4 inline-block">Featured Tool</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">{product.name}</h2>
          <p className="text-lg text-muted mb-8 leading-relaxed">{product.description}</p>
          <div className="flex flex-col sm:row gap-4">
            <button className="btn btn-primary px-8 py-4 flex items-center gap-2">
              View Product <ArrowRight size={18} />
            </button>
            <div className="flex items-center gap-4 text-sm font-medium">
              <span className="text-white">$49.00</span>
              <span className="text-muted line-through">$99.00</span>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-800 ring-1 ring-slate-700/50">
             <div className="w-full h-full flex items-center justify-center text-slate-700">Preview Image</div>
          </div>
          <div className="absolute -bottom-6 -right-6 glass-effect p-6 rounded-2xl hidden lg:block animate-bounce-slow">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                <Star fill="currentColor" size={20} />
              </div>
              <div>
                <p className="text-xs text-muted">Customer Favorite</p>
                <p className="text-sm font-bold text-white">4.9/5 Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary opacity-20 rounded-full blur-[100px]" />
    </div>
  );
}
