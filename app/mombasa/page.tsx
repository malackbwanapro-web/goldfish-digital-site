import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: {
    absolute: 'Mombasa SEO & Web Design Agency | Goldfish Marketing',
  },
  description:
    'Professional web design, affordable SEO services & WhatsApp AI automation in Mombasa, Nyali, Bamburi & South Coast. Websites from KShs 50,000.',
  alternates: { canonical: 'https://www.goldfishmarketing.co.ke/mombasa' },
  openGraph: {
    title: 'Mombasa SEO & Web Design Agency | Goldfish Marketing',
    description:
      'Professional web design, affordable SEO services & WhatsApp AI automation in Mombasa, Nyali, Bamburi & South Coast.',
    url: 'https://www.goldfishmarketing.co.ke/mombasa',
    locale: 'en_KE',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Goldfish Marketing Mombasa SEO & Web Design' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mombasa SEO & Web Design Agency | Goldfish Marketing',
    description:
      'Professional web design, affordable SEO services & WhatsApp AI automation in Mombasa, Nyali, Bamburi & South Coast.',
    images: ['/og-image.png'],
  },
};

const mombasaFaqs = [
  {
    q: 'Do you offer affordable SEO services in Mombasa for growing SMEs?',
    a: 'Yes. We scope SEO work around practical commercial priorities—Google Business Profile optimization, local Mombasa & Nyali keyword targeting, technical speed fixes, and schema markup—so you pay for measurable deliverables rather than bloated retainers.',
  },
  {
    q: 'How much does professional web design cost in Mombasa?',
    a: 'Typical business websites range from KShs 50,000 to 100,000 depending on page count and scope. Custom booking engines, M-Pesa/Pesapal integrations, and AI automation workflows are scoped transparently before work begins.',
  },
  {
    q: 'Can you meet in person in Mombasa, Nyali, or Bamburi?',
    a: 'Yes. We are based on the Kenyan Coast (Diani/Kwale) and regularly work with businesses across Mombasa Island, Nyali, Bamburi, Shanzu, and South Coast. On-site meetings and media shoots are arranged by prior appointment.',
  },
  {
    q: 'How long does it take to rank on Google in Mombasa?',
    a: 'Technical fixes and Google Business Profile improvements can lift local visibility within 4–8 weeks, while competitive Mombasa search terms typically compound over 3–6 months of consistent content and authority building.',
  },
];

const mombasaGuides = [
  {
    href: '/insights/web-design-company-mombasa-south-coast-kenya',
    title: 'Web Design for Mombasa & South Coast Businesses: What to Look for in a Local Agency',
    tag: 'Web Architecture',
  },
  {
    href: '/insights/seo-services-kenyan-coast-businesses',
    title: 'SEO for Kenyan Coast Businesses: Why Coastal Search Strategy Is Different from Nairobi',
    tag: 'Coastal SEO',
  },
  {
    href: '/insights/social-media-management-mombasa-south-coast',
    title: 'Social Media Management for Mombasa & South Coast: What Actually Drives ROI',
    tag: 'Paid & Social',
  },
  {
    href: '/insights/digital-marketing-roi-tracking-mombasa-coast-kenya',
    title: 'Digital Marketing ROI Tracking for Coastal Kenya: Solving Attribution',
    tag: 'GA4 & Attribution',
  },
];

export default function MombasaPage() {
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.goldfishmarketing.co.ke/mombasa/#breadcrumb',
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
            name: 'Mombasa',
            item: 'https://www.goldfishmarketing.co.ke/mombasa',
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': 'https://www.goldfishmarketing.co.ke/mombasa/#service',
        name: 'SEO & Web Design Services in Mombasa',
        serviceType: 'Web Development, Local SEO & AI Automation',
        provider: {
          '@id': 'https://www.goldfishmarketing.co.ke/#organization',
        },
        areaServed: [
          { '@type': 'City', name: 'Mombasa' },
          { '@type': 'Place', name: 'Nyali' },
          { '@type': 'Place', name: 'Bamburi' },
          { '@type': 'Place', name: 'Shanzu' },
          { '@type': 'AdministrativeArea', name: 'Kilifi County' },
          { '@type': 'AdministrativeArea', name: 'Kwale County' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.goldfishmarketing.co.ke/mombasa/#faq',
        mainEntity: mombasaFaqs.map((faq) => ({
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
            <span className="text-[var(--text-core)] font-bold">Mombasa</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--accent-gold-ink)] text-xs font-medium mb-6">
            <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>Serving Mombasa City, Nyali, Bamburi, Shanzu &amp; South Coast</span>
          </div>

          <h1 className="text-h1 font-black tracking-tight leading-tight mb-6 text-[var(--text-core)]">
            SEO &amp; Web Design Agency in <span className="gradient-text-gold">Mombasa, Kenya</span>.
          </h1>

          <p className="text-body-lg text-[var(--text-muted)] max-w-3xl leading-relaxed font-light mb-8">
            Supporting Mombasa logistics firms, real estate developers, hospitality brands, and commercial SMEs with sub-second websites, local Google Maps &amp; organic SEO dominance, and 24/7 WhatsApp AI lead systems.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/contact" className="btn-primary w-full sm:w-auto shadow-md">
              Request a Free Performance Audit
            </Link>
            <a
              href={buildWhatsAppUrl('Hi Goldfish Marketing, I am a business owner in Mombasa')}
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

      {/* ═══ 2. CORE MOMBASA SERVICES & KES RANGES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Web Design &amp; SEO Services for Mombasa Businesses
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-2">
              Engineered for Safaricom 4G mobile speed, M-Pesa/Pesapal readiness, and measurable local search visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">
                  Website Design &amp; Development
                </h3>
                <p className="text-xs font-bold text-emerald-500 mb-4">
                  Typically KShs 50,000 to 100,000
                </p>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  Custom Next.js websites built for fast mobile loading across Mombasa and the Coast—no bloated WordPress templates. Clear service positioning, WhatsApp intake, and conversion-focused architecture.
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/contact?service=website" className="btn-primary text-xs py-2.5 px-4 text-center">
                  Discuss my Mombasa website
                </Link>
                <Link href="/services/smart-web-app-ecosystems" className="text-xs font-medium text-[var(--accent-gold-ink)] hover:underline text-center">
                  Explore web ecosystems →
                </Link>
              </div>
            </div>

            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">
                  Local SEO &amp; Google Maps 3-Pack
                </h3>
                <p className="text-xs font-bold text-emerald-500 mb-4">
                  Affordable, milestone-scoped SEO
                </p>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  Rank for high-intent Mombasa &amp; Nyali searches with technical SEO, Schema.org entity graphs, Google Business Profile optimization, and AI search citation readiness (GEO).
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/contact?service=seo" className="btn-primary text-xs py-2.5 px-4 text-center">
                  Request a Mombasa SEO audit
                </Link>
                <Link href="/services/advanced-visibility-engineering" className="text-xs font-medium text-[var(--accent-gold-ink)] hover:underline text-center">
                  Explore SEO &amp; GEO →
                </Link>
              </div>
            </div>

            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">
                  Paid Growth &amp; WhatsApp AI
                </h3>
                <p className="text-xs font-bold text-emerald-500 mb-4">
                  24/7 automated lead capture
                </p>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  Turn Google &amp; Meta ad clicks into qualified WhatsApp conversations. Automated assistants answer FAQs, qualify budgets, and route warm enquiries straight to your sales team.
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/contact?service=ai" className="btn-primary text-xs py-2.5 px-4 text-center">
                  Discuss WhatsApp automation
                </Link>
                <Link href="/services/ai-automation-sme" className="text-xs font-medium text-[var(--accent-gold-ink)] hover:underline text-center">
                  Explore AI automation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. MOMBASA SECTORS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Mombasa Sectors We Engineer For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18a2 2 0 100 4 2 2 0 000-4zm-7 9h3m8 0h3m-12 0a7 7 0 0014 0" />
              </svg>
              <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">Logistics &amp; B2B Port Services</h3>
              <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                Custom websites and SEO for clearing &amp; forwarding, freight, and shipping agencies looking to capture regional and global B2B contracts.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
              </svg>
              <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">Commercial &amp; Real Estate</h3>
              <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                High-converting landing pages and Meta ad funnels for Mombasa property developers, law firms, and corporate service providers.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">Nyali &amp; North Coast Hospitality</h3>
              <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                Direct booking engine optimization, local Google Maps ranking, and automated WhatsApp booking assistants for Nyali &amp; Bamburi hotels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 4. VERIFIED COASTAL PROOF ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                Verified Coastal Client Outcomes
              </h2>
              <p className="text-caption text-[var(--text-muted)] mt-2">
                Live production platforms engineered for hospitality and service leaders on the Kenyan Coast.
              </p>
            </div>
            <Link href="/portfolio" className="text-xs font-bold text-[var(--accent-gold-ink)] hover:underline whitespace-nowrap">
              View all case studies →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/portfolio/beakim-hospitality-group" className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--accent-gold-ink)] block mb-1">Multi-Property Hospitality</span>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Beakim Hospitality Group</h3>
                <p className="text-caption text-[var(--text-muted)]">4 properties (65+ units), 2-column booking command center &amp; interactive SEO telemetry portal.</p>
              </div>
              <span className="text-xs font-bold text-[var(--accent-gold-ink)]">Explore case study →</span>
            </Link>

            <Link href="/portfolio/diani-ocean-view-residences" className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--accent-gold-ink)] block mb-1">Luxury Villas</span>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Diani Ocean View Residences</h3>
                <p className="text-caption text-[var(--text-muted)]">15%–20% OTA booking commission avoided from OTAs via PesaPal v3 direct booking &amp; Beds24 2-way sync.</p>
              </div>
              <span className="text-xs font-bold text-[var(--accent-gold-ink)]">Explore case study →</span>
            </Link>

            <Link href="/portfolio/sizzlers-steakhouse-diani" className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[var(--accent-gold-ink)] block mb-1">Dining &amp; Nightlife</span>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Sizzlers Steakhouse &amp; Pub</h3>
                <p className="text-caption text-[var(--text-muted)]">50+ direct WhatsApp table bookings, 33.1% organic conversion rate &amp; 4.8/5 Google rating.</p>
              </div>
              <span className="text-xs font-bold text-[var(--accent-gold-ink)]">Explore case study →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 5. MOMBASA & COASTAL GROWTH GUIDES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Mombasa &amp; Coastal Growth Guides
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-2">
              Practical playbooks for ranking, converting, and measuring ROI on the Kenyan Coast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {mombasaGuides.map((guide) => (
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

      {/* ═══ 6. MOMBASA FAQs ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Mombasa SEO &amp; Web Design FAQs
            </h2>
          </div>

          <div className="space-y-5">
            {mombasaFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">{faq.q}</h3>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterCloser
        closerTitle="Ready to grow your Mombasa business online?"
        closerText="Share your website URL, target customers, and priorities. We will audit your current visibility and agree a practical scope."
        primaryBtnText="Request a Free Audit"
        primaryBtnHref="/contact"
        secondaryBtnText="Explore All Services"
        secondaryBtnHref="/services"
      />
    </main>
  );
}
