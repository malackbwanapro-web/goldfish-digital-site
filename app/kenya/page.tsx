import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';

export const metadata: Metadata = {
  title: {
    absolute: 'SEO, Web Design & AI Marketing Agency Kenya | Goldfish',
  },
  description:
    'Data-driven SEO, digital marketing audits, custom websites & WhatsApp AI automation for SMEs across Nairobi, Mombasa & Kenya. Book a free audit.',
  alternates: { canonical: 'https://www.goldfishmarketing.co.ke/kenya' },
  openGraph: {
    title: 'SEO, Web Design & AI Marketing Agency Kenya | Goldfish',
    description:
      'Data-driven SEO, digital marketing audits, custom websites & WhatsApp AI automation for SMEs across Nairobi, Mombasa & Kenya.',
    url: 'https://www.goldfishmarketing.co.ke/kenya',
    locale: 'en_KE',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Goldfish Marketing Kenya SEO & AI Agency' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO, Web Design & AI Marketing Agency Kenya | Goldfish',
    description:
      'Data-driven SEO, digital marketing audits, custom websites & WhatsApp AI automation for SMEs across Nairobi, Mombasa & Kenya.',
    images: ['/og-image.png'],
  },
};

const kenyaFaqs = [
  {
    q: 'What does a digital marketing audit in Kenya include?',
    a: 'We audit your website speed on Kenyan 4G networks, Google Search Console indexing and keyword gaps, GA4 conversion tracking, Google Business Profile visibility, and ad spend attribution—giving you a prioritized action plan.',
  },
  {
    q: 'How do Kenyan SMEs rank on Google and AI search engines?',
    a: 'Ranking in Kenya requires fast mobile-first architecture, clean Schema.org entity markup, locally relevant landing pages (Nairobi, Mombasa, Diani), and authoritative content that answers real buyer questions.',
  },
  {
    q: 'What does marketing & WhatsApp AI automation cost in Kenya?',
    a: 'Business websites typically range from KShs 50,000 to 80,000, while WhatsApp AI chatbots and CRM automation workflows are scoped transparently based on conversation volume, Meta Cloud API setup, and integrations.',
  },
  {
    q: 'Do you work with businesses in Nairobi, Nakuru, Kisumu, and across East Africa?',
    a: 'Yes. While our base is in Diani, Kwale County, we serve SMEs, hospitality groups, and enterprises across Nairobi, Mombasa, Nakuru, Kisumu, and East Africa via structured async sprints and video strategy sessions.',
  },
];

const kenyaGuides = [
  {
    href: '/insights/how-to-rank-first-on-google-in-kenya',
    title: 'How to Rank First on Google in Kenya: The Technical Blueprint for Growing Businesses',
    tag: 'Kenya SEO',
  },
  {
    href: '/insights/digital-marketing-audit-small-businesses-kenya',
    title: 'Digital Marketing Audit for Kenyan Small Businesses: Stopping Wasted Spend',
    tag: 'Marketing Audit',
  },
  {
    href: '/insights/website-design-cost-kenya-pricing-guide',
    title: 'Website Design Prices at Goldfish Marketing: Scope and Costs in Kenya',
    tag: 'KES Pricing',
  },
  {
    href: '/insights/whatsapp-ai-chatbot-pricing-kenya',
    title: 'WhatsApp AI Chatbots in Kenya: Setup Costs & Measurable SME ROI',
    tag: 'AI Automation',
  },
];

export default function KenyaPage() {
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.goldfishmarketing.co.ke/kenya/#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.goldfishmarketing.co.ke',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Kenya',
            item: 'https://www.goldfishmarketing.co.ke/kenya',
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': 'https://www.goldfishmarketing.co.ke/kenya/#service',
        name: 'Digital Marketing, SEO Audits & AI Automation in Kenya',
        serviceType: 'SEO, Web Development, Marketing Audits & AI Automation',
        provider: {
          '@id': 'https://www.goldfishmarketing.co.ke/#organization',
        },
        areaServed: [
          { '@type': 'Country', name: 'Kenya' },
          { '@type': 'City', name: 'Nairobi' },
          { '@type': 'City', name: 'Mombasa' },
          { '@type': 'City', name: 'Diani Beach' },
          { '@type': 'City', name: 'Nakuru' },
          { '@type': 'City', name: 'Kisumu' },
          { '@type': 'AdministrativeArea', name: 'East Africa' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.goldfishmarketing.co.ke/kenya/#faq',
        mainEntity: kenyaFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="w-full flex flex-col bg-[var(--bg-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      {/* ═══ 1. HERO ═══ */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-6 lg:px-10 border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--accent-gold)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--text-core)] font-bold">Kenya</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--accent-gold-ink)] text-xs font-medium mb-6">
            <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18" />
            </svg>
            <span>Serving Nairobi, Mombasa, Diani, Nakuru, Kisumu &amp; East Africa</span>
          </div>

          <h1 className="text-h1 font-black tracking-tight leading-tight mb-6 text-[var(--text-core)]">
            SEO, Marketing Audits &amp; AI Automation Agency in <span className="gradient-text-gold">Kenya</span>.
          </h1>

          <p className="text-body-lg text-[var(--text-muted)] max-w-3xl leading-relaxed font-light mb-8">
            Goldfish Marketing engineers custom Next.js websites, technical SEO &amp; AI search visibility (GEO), forensic marketing audits, and WhatsApp AI automation for ambitious SMEs and hospitality brands across Kenya.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/contact" className="btn-primary w-full sm:w-auto shadow-md">
              Request a Free Audit Call
            </Link>
            <Link href="/services" className="btn-outline w-full sm:w-auto">
              View Service Capabilities
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 2. CORE GROWTH CAPABILITIES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Core Growth Infrastructure for Kenyan SMEs
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-2">
              Built for Kenyan buyer behaviour, M-Pesa/Pesapal payments, and measurable revenue attribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-emerald-500 block mb-2">Typically KShs 50,000 – 80,000</span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">Custom Web Development</h3>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                  Sub-second Next.js websites and direct-booking engines engineered to convert mobile traffic without agency template bloat.
                </p>
              </div>
              <Link href="/services/smart-web-app-ecosystems" className="text-xs font-bold text-[var(--accent-gold-ink)] hover:underline">
                Explore Smart Web &amp; App Ecosystems →
              </Link>
            </div>

            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-emerald-500 block mb-2">Google Search &amp; AI Overviews</span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">Technical SEO &amp; GEO</h3>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                  Rank on Google in Kenya and get cited by AI assistants using structured Schema.org entity graphs and local authority content.
                </p>
              </div>
              <Link href="/services/advanced-visibility-engineering" className="text-xs font-bold text-[var(--accent-gold-ink)] hover:underline">
                Explore Visibility Engineering →
              </Link>
            </div>

            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-emerald-500 block mb-2">GA4 &amp; Conversion Telemetry</span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">Digital Marketing Audits</h3>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                  Stop wasted ad spend. We audit your tracking, funnel leaks, and KDPA 2019 compliance so every shilling is accountable.
                </p>
              </div>
              <Link href="/services/strategic-analytics-audits" className="text-xs font-bold text-[var(--accent-gold-ink)] hover:underline">
                Explore Strategic Analytics &amp; Audits →
              </Link>
            </div>

            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-emerald-500 block mb-2">24/7 Lead Triage</span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">WhatsApp &amp; CRM Automation</h3>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                  Deploy conversational WhatsApp AI assistants that answer enquiries in seconds, qualify leads, and sync directly to your CRM.
                </p>
              </div>
              <Link href="/services/ai-automation-sme" className="text-xs font-bold text-[var(--accent-gold-ink)] hover:underline">
                Explore AI Automation for SMEs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. WHY KENYAN SMES PARTNER WITH US ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)] text-center">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-h2 font-black mb-6 text-[var(--text-core)]">Why Kenyan SMEs Partner With Us</h2>
          <p className="text-body text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto mb-10">
            We don&apos;t build generic 5-page brochures or manage vanity social media posts. We build digital ecosystems engineered to drive inbound customer enquiries, streamline operational workflows, and generate clear ROI.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <div className="p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">Ultra-Fast Websites</h3>
              <p className="text-xs text-[var(--text-muted)]">Sub-second load times engineered to rank high and convert mobile users.</p>
            </div>
            <div className="p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">WhatsApp AI Integration</h3>
              <p className="text-xs text-[var(--text-muted)]">Instant lead capture and automated follow-ups directly on WhatsApp.</p>
            </div>
            <div className="p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.64 5.64a7.5 7.5 0 0011.01 11.01z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">Precision SEO &amp; GEO</h3>
              <p className="text-xs text-[var(--text-muted)]">Rank #1 on Google Search and get cited in new AI Search Overviews.</p>
            </div>
            <div className="p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h3 className="font-bold text-[var(--text-core)] mb-1">Local Business Context</h3>
              <p className="text-xs text-[var(--text-muted)]">M-Pesa, Pesapal, and Kenya-market consumer behavior baked into every system.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 4. VERIFIED CLIENT OUTCOMES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                Verified Client Outcomes
              </h2>
              <p className="text-caption text-[var(--text-muted)] mt-2">
                Production web platforms, direct-booking engines, and AI operations built by Goldfish Marketing.
              </p>
            </div>
            <Link href="/portfolio" className="text-xs font-bold text-[var(--accent-gold-ink)] hover:underline whitespace-nowrap">
              Explore full portfolio →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/portfolio/beakim-hospitality-group" className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--accent-gold-ink)] block mb-1">Enterprise PMS &amp; SEO</span>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Beakim Hospitality Group</h3>
                <p className="text-caption text-[var(--text-muted)]">4 properties (65+ units), 83-guest retreat case study &amp; Next.js 14 4-Role PMS.</p>
              </div>
              <span className="text-xs font-bold text-[var(--accent-gold-ink)]">View case study →</span>
            </Link>

            <Link href="/portfolio/big-door-villas-diani" className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--accent-gold-ink)] block mb-1">Direct-Booking Platform</span>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Big Door Villas by KJ</h3>
                <p className="text-caption text-[var(--text-muted)]">6-suite /reserve engine, dual-currency rates, verified GBP &amp; 65 Geo-SEO images.</p>
              </div>
              <span className="text-xs font-bold text-[var(--accent-gold-ink)]">View case study →</span>
            </Link>

            <Link href="/portfolio/diani-ocean-view-residences" className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--accent-gold-ink)] block mb-1">Hospitality FinTech</span>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Diani Ocean View Residences</h3>
                <p className="text-caption text-[var(--text-muted)]">15%–20% margin reclaimed from OTAs with PesaPal v3 &amp; Beds24 2-way sync.</p>
              </div>
              <span className="text-xs font-bold text-[var(--accent-gold-ink)]">View case study →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 5. KENYA SEO & AUTOMATION GUIDES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Kenya SEO, Pricing &amp; Automation Guides
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-2">
              In-depth briefings for Kenyan founders and marketing teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {kenyaGuides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-3"
              >
                <span className="text-xs font-semibold text-[var(--accent-gold-ink)]">{guide.tag}</span>
                <h3 className="text-base font-bold text-[var(--text-core)] leading-snug">{guide.title}</h3>
                <span className="text-xs font-medium text-[var(--text-muted)]">Read briefing →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 6. KENYA FAQs ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Kenya Digital Marketing &amp; SEO FAQs
            </h2>
          </div>

          <div className="space-y-5">
            {kenyaFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">{faq.q}</h3>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterCloser
        closerTitle="Ready to scale your business across Kenya?"
        closerText="Tell us about your customers, current website, and growth targets. We will audit your setup and propose a practical scope."
        primaryBtnText="Request a Free Audit"
        primaryBtnHref="/contact"
        secondaryBtnText="View Our Services"
        secondaryBtnHref="/services"
      />
    </main>
  );
}
