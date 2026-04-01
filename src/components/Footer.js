import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-2xl font-bold gradient-text mb-4 inline-block">
              SaaSSkul-Didital Marketplace
            </Link>
            <p className="text-muted text-sm max-w-xs">
              Empowering the next generation of SaaS founders and digital creators with premium tools and knowledge.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Marketplace</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link href="/products" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link href="/products#featured" className="hover:text-primary transition-colors">Featured Apps</Link></li>
              <li><Link href="/products#coming-soon" className="hover:text-primary transition-colors">Coming Soon</Link></li>
              <li><Link href="/products#best-sellers" className="hover:text-primary transition-colors">Best Sellers</Link></li>
            </ul>
          </div>

          {/* Resources & Support */}
          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link href="/blog" className="hover:text-primary transition-colors">SEO Blog</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="/affiliate" className="hover:text-primary transition-colors">Affiliate Program</Link></li>
              <li><Link href="/affiliate#terms" className="hover:text-primary transition-colors">Affiliate Terms</Link></li>
            </ul>
          </div>

          {/* Legal Compliance */}
          <div>
            <h4 className="text-white font-semibold mb-6">Legal & GDPR</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link href="/legal/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/legal/refund" className="hover:text-primary transition-colors">Refund Policy</Link></li>
              <li><Link href="/legal/gdpr" className="hover:text-primary transition-colors">GDPR Compliance</Link></li>
              <li><Link href="/legal/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {currentYear} SaaSSkul-Didital Marketplace-Didital Marketplace. Proudly hosted on https://SaaSSkul-Didital Marketplace.shop. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="https://twitter.com/SaaSSkul-Didital Marketplace" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white transition-colors">Twitter</a>
            <a href="https://linkedin.com/company/SaaSSkul-Didital Marketplace" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white transition-colors">LinkedIn</a>
            <a href="https://discord.gg/SaaSSkul-Didital Marketplace" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white transition-colors">Discord</a>
          </div>
        </div>
      </div>
      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .grid { display: grid; }
        .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
        .gap-12 { gap: 3rem; }
        .mb-12 { margin-bottom: 3rem; }
        .text-muted { color: #64748b; }
        .hover\:text-primary:hover { color: #6366f1; }
        .transition-colors { transition: color 0.2s ease; }
        .space-y-4 > * + * { margin-top: 1rem; }
        ul { list-style: none; padding: 0; }
        @media (min-width: 768px) {
          .md\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        }
      `}</style>
    </footer>
  );
}
