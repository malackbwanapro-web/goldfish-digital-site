import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';
import { buildBreadcrumbSchema, buildCanonicalUrl, buildPageMetadata, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kenya Hospitality & International Digital Agency | Goldfish',
  description:
    'Direct-booking websites, international SEO/GEO & WhatsApp AI for luxury resorts, villas, safari operators & global clients working with Kenya.',
  path: '/international',
  imageAlt: 'Goldfish Marketing International Hospitality & Export Digital Growth',
});

const internationalCapabilities = [
  {
    title: 'Direct-Booking Web Architecture & OTA Reduction',
    description:
      'Custom Next.js websites built for luxury resorts, villas, safari lodges, and tour operators selling to UK, European, and US travelers. Multi-currency pricing (USD, EUR, GBP, KES), embedded booking flows, and 2-way channel-manager integration help reduce reliance on 15–25% OTA commissions.',
    href: '/services/smart-web-app-ecosystems',
    cta: 'Explore Web Ecosystems',
  },
  {
    title: 'International SEO & AI Search Visibility (GEO)',
    description:
      'Technical SEO, clean Schema.org entity graphs, and Generative Engine Optimization targeting high-intent global travelers and B2B buyers searching via Google AI Overviews, AI Mode, ChatGPT Search, Gemini, Microsoft Copilot, Perplexity, and Claude.',
    href: '/services/advanced-visibility-engineering',
    cta: 'Explore SEO & GEO',
  },
  {
    title: '24/7 Multilingual WhatsApp AI Concierge',
    description:
      'When an international guest in London, Berlin, or New York enquires after East Africa business hours, an official Meta WhatsApp Business Cloud API assistant responds immediately with verified rates, availability paths, and seamless human escalation.',
    href: '/services/ai-automation-sme',
    cta: 'Explore AI Automation',
  },
  {
    title: 'Cross-Border Paid Acquisition & Attribution',
    description:
      'Targeted Google Search and Meta ad funnels focused on high-intent overseas source markets—backed by server-side GA4 tracking, AI referral channel segmentation, and KDPA 2019 / GDPR-compliant measurement.',
    href: '/services/digital-presence-paid-growth-management',
    cta: 'Explore Paid Growth',
  },
];

const featuredProjects = [
  {
    href: '/portfolio/holiday-illumination-las-vegas',
    title: 'Holiday Illumination Las Vegas',
    region: 'United States',
    note: 'Cross-border web architecture and digital growth delivery for a US-based commercial lighting client.',
  },
  {
    href: '/portfolio/diani-ocean-view-residences',
    title: 'Diani Ocean View Residences',
    region: 'Diani Beach, Kenya',
    note: 'Accommodation website engineered around direct guest enquiries for domestic and international visitors.',
  },
  {
    href: '/portfolio/beakim-hospitality-group',
    title: 'Beakim Hospitality Group',
    region: 'Kenya Coast',
    note: 'Hospitality digital positioning built to present properties clearly to overseas travelers and partners.',
  },
  {
    href: '/portfolio/sizzlers-steakhouse-diani',
    title: 'Sizzlers Steakhouse & Pub Diani',
    region: 'Diani Beach, Kenya',
    note: 'Hospitality & dining web presence capturing tourists and local diners.',
  },
];

const internationalGuides = [
  {
    href: '/insights/geo-ai-visibility-kenya-business-guide',
    title: 'GEO & AI Visibility in Kenya: How Brands Get Cited by ChatGPT & Google AI Overviews',
    tag: 'AI Visibility / GEO',
  },
  {
    href: '/insights/direct-bookings-vs-otas-kenya-hospitality-guide',
    title: 'Direct Bookings vs. OTAs in Kenya: Reclaiming Margin Without Losing Reach',
    tag: 'Hospitality Tech',
  },
  {
    href: '/insights/web-design-hotels-diani-beach-kenya',
    title: 'Web Design for Hotels & Villas in Diani Beach: Reclaiming Direct Bookings',
    tag: 'Direct Bookings',
  },
  {
    href: '/insights/rank-google-diani-beach-tourism',
    title: 'How to Rank on Google for Diani Beach Tourism & Safari Inquiries',
    tag: 'Tourism SEO',
  },
];

const internationalFaqs = [
  {
    q: 'Can overseas resorts, safari brands, or US/European businesses work remotely with Goldfish Marketing?',
    a: 'Yes. Headquartered in Diani Beach, Kenya (EAT / UTC+3), we overlap directly with UK and European working hours and collaborate asynchronously across North America. We deliver through structured weekly sprints, shared code repositories, and direct founder-led communication.',
  },
  {
    q: 'Which currencies and payment methods do you support for international engagements?',
    a: 'We work across USD, EUR, GBP, and KES, supporting international bank transfers and credit card billing for overseas clients as well as M-Pesa for Kenyan entities. For client booking websites, we architect dual payment flows combining Stripe/PayPal/Pesapal for international guests with M-Pesa STK Push for domestic Kenyan bookings.',
  },
  {
    q: 'How do you help Kenya hospitality brands reduce 15–25% OTA commissions?',
    a: 'We build fast, mobile-first direct-booking websites paired with 2-way channel manager synchronization (so OTA calendars stay aligned), clear direct-booking value messaging, international SEO/GEO landing pages, and 24/7 WhatsApp enquiry handling—shifting repeatable demand toward commission-free direct bookings over time.',
  },
  {
    q: 'How does international AI search optimization (GEO) differ from local Kenya SEO?',
    a: 'International travelers and B2B buyers frequently plan months ahead using conversational prompts in ChatGPT Search, Google AI Overviews, AI Mode, Perplexity, Gemini, Claude, and Copilot. Winning those citations requires crisp English entity clarity, multi-region areaServed schema, verifiable portfolio proof, consistent international B2B/travel directories, and zero technical crawler blocks.',
  },
];

export default function InternationalPage() {
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'International', path: '/international' },
        ],
        { id: buildCanonicalUrl('/international/#breadcrumb'), includeContext: false }
      ),
      {
        '@type': 'Service',
        '@id': buildCanonicalUrl('/international/#service'),
        name: 'International Hospitality Marketing, Web Engineering & AI Visibility (GEO)',
        serviceType: 'Hospitality Digital Marketing, Direct Booking Web Design, International SEO & GEO',
        provider: {
          '@id': buildCanonicalUrl('/#organization'),
        },
        areaServed: [
          { '@type': 'Place', name: 'International' },
          { '@type': 'Country', name: 'Kenya' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'United States' },
          { '@type': 'AdministrativeArea', name: 'Europe' },
          { '@type': 'AdministrativeArea', name: 'East Africa' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': buildCanonicalUrl('/international/#faq'),
        mainEntity: internationalFaqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageSchema) }}
      />

      {/* ═══ 1. HERO ═══ */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-6 lg:px-10 border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--accent-gold)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--text-core)] font-bold">International</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--accent-gold-ink)] text-xs font-medium mb-6">
            <span>Kenya HQ (EAT / UTC+3) · Serving UK, Europe, USA &amp; East Africa</span>
          </div>

          <h1 className="text-h1 font-black tracking-tight leading-tight mb-6 text-[var(--text-core)]">
            Digital Marketing, Direct Bookings &amp; AI Visibility for{' '}
            <span className="gradient-text-gold">International &amp; Hospitality Brands</span>.
          </h1>

          <p className="text-body-lg text-[var(--text-muted)] max-w-3xl leading-relaxed font-light mb-8">
            Goldfish Marketing partners with Kenya-based luxury resorts, beach villas, safari lodges, tour operators, and overseas businesses targeting international customers. We engineer high-speed Next.js websites, multi-currency booking flows, international SEO &amp; GEO, and 24/7 WhatsApp AI concierge systems—delivered in USD, EUR, GBP, or KES with zero agency bloat.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/contact" className="btn-primary w-full sm:w-auto shadow-md">
              Book an International Strategy Call
            </Link>
            <Link href="/portfolio" className="btn-outline w-full sm:w-auto">
              View Portfolio &amp; Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 2. CORE INTERNATIONAL CAPABILITIES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Built for Cross-Border Acquisition &amp; Direct Revenue
            </h2>
            <p className="text-body text-[var(--text-muted)] mt-3 font-light">
              Whether you welcome overseas guests to the Kenyan Coast or operate an international service brand, our systems prioritize direct enquiries over commission-heavy intermediaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internationalCapabilities.map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between gap-5"
              >
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-core)] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="text-xs font-semibold text-[var(--accent-gold-ink)] hover:underline inline-flex items-center gap-1"
                >
                  <span>{item.cta}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 3. SELECTED HOSPITALITY & CROSS-BORDER WORK ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Selected Hospitality &amp; Cross-Border Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-accent)] transition-colors duration-200 flex flex-col gap-2"
              >
                <span className="text-xs font-mono font-semibold text-[var(--accent-gold-ink)]">
                  {project.region}
                </span>
                <h3 className="text-base font-bold text-[var(--text-core)]">
                  {project.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed font-light">
                  {project.note}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 4. RELATED GUIDES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Guides for Hospitality &amp; International Growth
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internationalGuides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-accent)] transition-colors duration-200 flex flex-col gap-2"
              >
                <span className="text-xs font-mono font-semibold text-[var(--accent-gold-ink)]">
                  {guide.tag}
                </span>
                <h3 className="text-base font-bold text-[var(--text-core)] leading-snug">
                  {guide.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 5. FAQS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {internationalFaqs.map((faq) => (
              <div
                key={faq.q}
                className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed font-light">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center text-xs text-[var(--text-muted)]">
            Looking for local Kenyan market hubs? Visit{' '}
            <Link href="/diani" className="underline hover:text-[var(--accent-gold-ink)]">Diani</Link>,{' '}
            <Link href="/mombasa" className="underline hover:text-[var(--accent-gold-ink)]">Mombasa</Link>, or{' '}
            <Link href="/kenya" className="underline hover:text-[var(--accent-gold-ink)]">Kenya</Link>.
          </div>
        </div>
      </section>

      <FooterCloser
        closerTitle="Ready to win more direct international enquiries?"
        closerText="Tell us about your property, target source markets, and goals. Work directly with Malack on a clear scope in USD, EUR, GBP, or KES."
        primaryBtnText="Book a Strategy Call"
        primaryBtnHref="/contact"
        secondaryBtnText="Explore SEO & GEO"
        secondaryBtnHref="/services/advanced-visibility-engineering"
      />
    </main>
  );
}
