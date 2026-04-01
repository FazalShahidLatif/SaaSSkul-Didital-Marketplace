'use client';
import Link from 'next/link';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link href="/" className="text-2xl font-black text-white hover:text-primary transition-all tracking-tighter italic">
          SaaSSkul-Didital Marketplace-Didital Marketplace
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/products" className="hover:text-primary">Products</Link>
          <Link href="/blog" className="hover:text-primary">Blog</Link>
          <Link href="/about" className="hover:text-primary">About</Link>
          <Link href="/affiliate" className="btn btn-secondary py-2 px-4 text-xs">Affiliates</Link>
          <button className="relative p-2 hover:bg-slate-800 rounded-full transition-colors">
            <ShoppingCart size={20} />
            <span className="absolute top-0 right-0 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button className="p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-effect p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link href="/products" onClick={() => setMobileMenuOpen(false)}>Products</Link>
          <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
          <Link href="/affiliate" onClick={() => setMobileMenuOpen(false)}>Affiliate System</Link>
          <Link href="/legal/terms" onClick={() => setMobileMenuOpen(false)}>Terms & Conditions</Link>
        </div>
      )}

      <style jsx>{`
        .glass-effect {
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        }
        .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .gap-4 { gap: 1rem; }
        .gap-8 { gap: 2rem; }
        .hidden { display: none; }
        @media (min-width: 768px) {
          .md\:flex { display: flex; }
          .md\:hidden { display: none; }
        }
      `}</style>
    </header>
  );
}
