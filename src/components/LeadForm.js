'use client';
import { useState } from 'react';
import { Send } from 'lucide-react';

export default function LeadForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    // Mocking submission to Supabase
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <section className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto glass-effect p-12 rounded-3xl text-center">
          <h2 className="text-3xl font-bold mb-4 text-white">Join the SaaS Elite</h2>
          <p className="text-muted mb-8">
            Get exclusive access to new products, deep-dive articles, and affiliate opportunities before anyone else.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:row gap-3">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required
              className="bg-slate-950 border border-slate-800 rounded-xl px-6 py-4 flex-grow outline-none focus:border-primary transition-colors text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className="btn btn-primary px-8 py-4 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {status === 'submitting' ? 'Joining...' : (
                <>
                  Get Started <Send size={18} />
                </>
              )}
            </button>
          </form>

          {status === 'success' && (
            <p className="text-green-500 mt-4 text-sm font-medium animate-in fade-in duration-500">
              Welcome to the community! Check your inbox soon.
            </p>
          )}
        </div>
      </div>
      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .text-center { text-align: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .max-w-2xl { max-width: 42rem; }
        .glass-effect {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(148, 163, 184, 0.1);
        }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .gap-3 { gap: 0.75rem; }
        .flex-grow { flex-grow: 1; }
        @media (min-width: 640px) {
          .sm\:row { flex-direction: row; }
        }
      `}</style>
    </section>
  );
}
