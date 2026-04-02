'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsOfService() {
  return (
    <nav className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-10">Terms of Service</h1>
          <p className="text-muted mb-12">Last Updated: March 2026</p>

          <div className="prose prose-invert prose-lg text-muted space-y-8">
            <h2 className="text-2xl font-bold text-white mt-12">1. Acceptance of Terms</h2>
            <p>By accessing and using SaaSSkul-Didital Marketplace, you agree to comply with and be bound by these Terms of Service. If you do not agree, please refrain from using our services.</p>

            <h2 className="text-2xl font-bold text-white mt-12">2. Digital Product Licensing</h2>
            <p>All digital products and apps purchased from SaaSSkul-Didital Marketplace are sold under a single-user license unless otherwise specified. Re-selling, re-distribution, or unauthorized sharing of our digital products is strictly prohibited and will result in license termination.</p>

            <h2 className="text-2xl font-bold text-white mt-12">3. Refund Policy</h2>
            <p>Due to the nature of digital products, all sales are final. We do not offer refunds once the products have been downloaded or accessed. Please review product details and previews carefully before purchasing.</p>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">4. Vendor Ecosystem & Gated Economy</h2>
              <p className="mb-4">SaaSSkul-Didital Marketplace operates a gated vendor ecosystem to ensure the highest quality of digital assets. By participating as a vendor, you agree to the following:</p>
              <ul className="list-disc pl-6 space-y-4">
                <li><strong>Product Certification:</strong> All products must be certified by our admin team before listing. A non-refundable <strong>$4.99 certification fee</strong> applies to each submission.</li>
                <li><strong>Dynamic Pricing:</strong> The system calculates prices dynamically. The base price for all assets is $19.99. Discounts are applied based on vendor status.</li>
                <li><strong>Vendor Qualification:</strong> Vendors achieve "Qualified" status after their first 5 products are certified. This status unlocks $9.99 pricing for other vendor products and $4.99 for platform-owned products.</li>
                <li><strong>Revenue Split:</strong> The default revenue split is 85% to the Vendor and 15% to the Platform. Assets marked as "Platform-Owned" award 100% revenue to SaaSSkul-Didital Marketplace.</li>
                <li><strong>Auto-Payouts:</strong> Earnings are calculated automatically and tracked in your Vendor Dashboard. Payouts are processed to verified accounts only.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">5. Moderation & Bans</h2>
              <p>SaaSSkul-Didital Marketplace reserves the right to reject any product or ban any vendor who submits low-quality, malicious, or plagiarized content. Certification fees are non-refundable even if a product is rejected.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-6">6. Digital Delivery & Security</h2>
              <p>Vendors must provide valid, working links or files. All downloads are secured via time-limited signed URLs to prevent unauthorized distribution.</p>
            </section>

            <h2 className="text-2xl font-bold text-white mt-12">7. User Account Security</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials. Any unauthorized access to your account must be reported to support@SaaSSkul-Didital Marketplace.shop immediately.</p>

            <h2 className="text-20 font-bold text-white mt-12">5. Affiliate Program</h2>
            <p>Participation in our affiliate program is subject to separate Affiliate Terms and Conditions. Commissions are paid based on successful, non-refunded transactions attributed to your unique referral code.</p>
          </div>
        </div>
      </main>
      <Footer />
      <style jsx>{`
        .container { max-width: 1200px; margin: 0 auto; }
        .max-w-4xl { max-width: 56rem; }
      `}</style>
    </nav>
  );
}

