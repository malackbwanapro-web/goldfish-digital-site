import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Digital Marketing & Web Design Agency Mombasa',
  description:
    'Leading digital marketing agency in Mombasa. Web development, SEO, Meta/Google ads, and AI automation for Mombasa companies and coastal enterprises.',
  alternates: { canonical: 'https://www.goldfishmarketing.co.ke/mombasa' },
  openGraph: {
    title: 'Digital Marketing & Web Design Agency Mombasa',
    description: 'Premier digital growth & web development services serving Mombasa City & Coast Region.',
    url: 'https://www.goldfishmarketing.co.ke/mombasa',
  },
};

export default function MombasaPage() {
  return (
    <main className="w-full flex flex-col">
      <section className="relative overflow-hidden py-24 px-6 bg-[var(--bg-primary)]">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--accent-gold)] text-xs font-medium mb-6">
            <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>Serving Mombasa City, Nyali, Bamburi &amp; Shanzu</span>
          </div>
          <h1 className="text-h1 font-black tracking-tight leading-tight mb-6">
            Digital Marketing &amp; Web Design Agency in <span className="gradient-text-gold">Mombasa</span>.
          </h1>
          <p className="text-body-lg text-[var(--text-muted)] max-w-2xl leading-relaxed mb-8">
            Supporting Mombasa logistics firms, real estate developers, law practices, and commercial businesses with high-converting web platforms, local SEO dominance, and automated lead systems.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Request a Free Performance Audit
            </Link>
            <a
              href={buildWhatsAppUrl("Hi Goldfish Marketing, I am a business owner in Mombasa")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full sm:w-auto"
            >
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding px-6 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
            <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18a2 2 0 100 4 2 2 0 000-4zm-7 9h3m8 0h3m-12 0a7 7 0 0014 0" />
            </svg>
            <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">Logistics &amp; B2B Port Services</h3>
            <p className="text-caption text-[var(--text-muted)] leading-relaxed">
              Custom websites and SEO for clearing &amp; forwarding, freight, and shipping agencies looking to capture regional and global B2B contracts.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
            <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
            </svg>
            <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">Commercial &amp; Real Estate</h3>
            <p className="text-caption text-[var(--text-muted)] leading-relaxed">
              High-converting landing pages and Meta ad funnels for Mombasa property developers, law firms, and corporate service providers.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
            <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">Nyali &amp; North Coast Hospitality</h3>
            <p className="text-caption text-[var(--text-muted)] leading-relaxed">
              Direct booking engine optimization, local Google Maps ranking, and automated WhatsApp booking assistants for Nyali &amp; Bamburi hotels.
            </p>
          </div>
        </div>
      </section>

      <FooterCloser />
    </main>
  );
}
