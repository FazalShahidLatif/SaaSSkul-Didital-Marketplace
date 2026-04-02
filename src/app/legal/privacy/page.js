'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-10">Privacy Policy</h1>
          <p className="text-muted mb-12">Last Updated: March 2026</p>

          <div className="prose prose-invert prose-lg text-muted space-y-8">
            <h2 className="text-2xl font-bold text-white mt-12">1. Data Collection</h2>
            <p>At SaaSSkul-Didital Marketplace, we collect minimal data required to provide our services. This includes email addresses for account creation, payment information processed securely by our third-party provider, and usage data to improve our products.</p>

            <h2 className="text-2xl font-bold text-white mt-12">2. How We Use Your Data</h2>
            <p>Your data is used specifically for:
              <ul className="list-disc pl-6 mt-4">
                <li>Processing transactions and delivering digital products.</li>
                <li>Communications regarding your account or product updates.</li>
                <li>Improving our platform analytics and security.</li>
                <li>Affiliate tracking and commission calculations.</li>
              </ul>
            </p>

            <h2 className="text-2xl font-bold text-white mt-12">3. GDPR Rights</h2>
            <p>Under the GDPR, you have the right to access, rectify, or erase your personal data. You may also object to processing or request data portability. To exercise these rights, please contact our data protection officer at support@SaaSSkul-Didital Marketplace.shop.</p>

            <h2 className="text-2xl font-bold text-white mt-12">4. Data Security</h2>
            <p>We implement strict technical and organizational measures to protect your data. All sensitive communications are encrypted using SSL, and our databases are hosted on secure infrastructure provided by Supabase.</p>

            <h2 className="text-2xl font-bold text-white mt-12">5. Third-Party Sharing</h2>
            <p>We do not sell your personal data. We share only necessary information with service providers like payment processors and cloud hosting partners to fulfill our services.</p>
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

