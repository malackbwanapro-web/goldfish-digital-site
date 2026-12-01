import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';

export const metadata: Metadata = {
  title: 'Digital Marketing & AI Automation Agency Kenya',
  description:
    'Premier digital agency in Kenya offering custom web development, SEO, paid ads management, and AI automation for SMEs and growing brands across Kenya.',
  alternates: { canonical: 'https://www.goldfishmarketing.co.ke/kenya' },
  openGraph: {
    title: 'Digital Marketing & AI Automation Agency Kenya',
    description: 'High-performance digital growth infrastructure for Kenyan SMEs, hospitality, and corporate enterprises.',
    url: 'https://www.goldfishmarketing.co.ke/kenya',
  },
};

export default function KenyaPage() {
  return (
    <main className="w-full flex flex-col">
      <section className="relative overflow-hidden py-24 px-6 bg-[var(--bg-primary)]">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--accent-gold)] text-xs font-medium mb-6">
            <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18" />
            </svg>
            <span>Serving Nairobi, Mombasa, Diani, Nakuru, Kisumu &amp; Nationwide</span>
          </div>
          <h1 className="text-h1 font-black tracking-tight leading-tight mb-6">
            High-Performance Digital Growth &amp; AI Automation for <span className="gradient-text-gold">Kenyan Enterprises</span>.
          </h1>
          <p className="text-body-lg text-[var(--text-muted)] max-w-2xl leading-relaxed mb-8">
            Goldfish Marketing delivers custom web development, precision search visibility, paid ad management, and custom WhatsApp AI workflows for ambitious SMEs and brands in Kenya.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Request a Free Audit Call
            </Link>
            <Link href="/services" className="btn-outline w-full sm:w-auto">
              View Service Capabilities
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding px-6 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-h2 font-black mb-6">Why Kenyan SMEs Partner With Us</h2>
          <p className="text-body text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto mb-10">
            We don&apos;t build generic 5-page brochures or manage vanity social media posts. We build digital ecosystems engineered to drive inbound customer enquiries, streamline operational workflows, and generate clear ROI.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <div className="p-6 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">Ultra-Fast Websites</h3>
              <p className="text-xs text-[var(--text-muted)]">Sub-second load times engineered to rank high and convert mobile users.</p>
            </div>
            <div className="p-6 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">WhatsApp AI Integration</h3>
              <p className="text-xs text-[var(--text-muted)]">Instant lead capture and automated follow-ups directly on WhatsApp.</p>
            </div>
            <div className="p-6 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.64 5.64a7.5 7.5 0 0011.01 11.01z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">Precision SEO &amp; GEO</h3>
              <p className="text-xs text-[var(--text-muted)]">Rank #1 on Google Search and get cited in new AI Search Overviews.</p>
            </div>
            <div className="p-6 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">Local Business Context</h3>
              <p className="text-xs text-[var(--text-muted)]">M-Pesa, Pesapal, and Kenya-market consumer behavior baked into every system.</p>
            </div>
          </div>
        </div>
      </section>

      <FooterCloser />
    </main>
  );
}
