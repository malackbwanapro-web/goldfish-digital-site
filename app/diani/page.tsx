import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    absolute: 'Digital Marketing in Diani & Ukunda | Goldfish Marketing',
  },
  description:
    'Websites, social media management and business photography in Diani and Ukunda. Work directly with Malack on a practical scope for your business.',
  alternates: { canonical: 'https://www.goldfishmarketing.co.ke/diani' },
  openGraph: {
    title: 'Digital Marketing in Diani & Ukunda | Goldfish Marketing',
    description:
      'Websites, social media management and business photography in Diani and Ukunda. Work directly with Malack on a practical scope for your business.',
    url: 'https://www.goldfishmarketing.co.ke/diani',
    locale: 'en_KE',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Goldfish Marketing Diani & Ukunda' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Marketing in Diani & Ukunda | Goldfish Marketing',
    description:
      'Websites, social media management and business photography in Diani and Ukunda. Work directly with Malack on a practical scope for your business.',
    images: ['/og-image.png'],
  },
};

const dianiFaqs = [
  {
    q: 'Do you only work with hotels?',
    a: 'No. Accommodation and tourism are important parts of our work, alongside restaurants and other service businesses.',
  },
  {
    q: 'Can you visit my business in Ukunda or elsewhere in Kwale County?',
    a: 'We can discuss an on-site visit. Tell us the location and what you need so we can agree availability and any travel or production costs.',
  },
  {
    q: 'Can I book photography separately from social management?',
    a: 'Yes. Production and ongoing social management are separate services and can be scoped individually.',
  },
  {
    q: 'Can you guarantee first place on Google?',
    a: "No. We can agree SEO work and measure progress, but search positions depend on factors outside any agency's control.",
  },
];

export default function DianiPage() {
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.goldfishmarketing.co.ke/diani/#breadcrumb',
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
            name: 'Diani & Ukunda',
            item: 'https://www.goldfishmarketing.co.ke/diani',
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.goldfishmarketing.co.ke/diani/#webpage',
        url: 'https://www.goldfishmarketing.co.ke/diani',
        name: 'Digital Marketing in Diani & Ukunda | Goldfish Marketing',
        description:
          'Websites, social media management and business photography in Diani and Ukunda. Work directly with Malack on a practical scope for your business.',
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
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--accent-gold)] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[var(--text-core)] font-bold">Diani &amp; Ukunda</span>
          </nav>

          <h1 className="text-h1 font-black tracking-tight leading-tight mb-6 text-[var(--text-core)]">
            Digital marketing for businesses in Diani and Ukunda
          </h1>

          <p className="text-body-lg text-[var(--text-muted)] max-w-3xl mx-auto leading-relaxed font-light mb-6">
            Give prospective customers a clear reason to choose your business. Goldfish Marketing creates websites, manages social media and produces photography and video for accommodation businesses, tour operators, restaurants and other service businesses.
          </p>

          <p className="text-sm font-medium text-[var(--text-core)] max-w-2xl mx-auto leading-relaxed mb-10">
            Based in Diani and working across Kenya, we work directly with you to understand your customers, agree the scope and make the next step towards an enquiry easier.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary w-full sm:w-auto shadow-md">
              Discuss your project
            </Link>
            <Link href="/portfolio" className="btn-outline w-full sm:w-auto">
              See our client work
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 2. CHOOSE THE SUPPORT YOU NEED ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Choose the support you need
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-2">
              Transparent planning ranges confirmed in an agreed scope before work begins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1: Websites */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">
                  Website design and development
                </h3>
                <p className="text-xs font-bold text-emerald-500 mb-4">
                  Typically KShs 50,000 to 100,000 per business website
                </p>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  Present your business clearly on mobile and desktop, explain your services and help visitors contact you. Pages, content and technical requirements are agreed before quoting. Custom apps, booking/payment integrations, photography, hosting and ongoing support are scoped separately.
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/contact?service=website" className="btn-primary text-xs py-2.5 px-4 text-center">
                  Discuss my website
                </Link>
                <Link href="/services/smart-web-app-ecosystems" className="text-xs font-medium text-[var(--accent-gold)] hover:underline text-center">
                  Explore our website design service
                </Link>
              </div>
            </div>

            {/* Service 2: Social Media */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">
                  Social media management
                </h3>
                <p className="text-xs font-bold text-emerald-500 mb-4">
                  KShs 15,000 to 25,000 per month
                </p>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  Keep your business presence consistent with an agreed plan for platforms, publishing, responsibilities and reporting. Dedicated photography/video production, advertising management and ad spend are separate.
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/contact?service=social" className="btn-primary text-xs py-2.5 px-4 text-center">
                  Discuss social management
                </Link>
                <Link href="/services/digital-presence-paid-growth-management" className="text-xs font-medium text-[var(--accent-gold)] hover:underline text-center">
                  Explore paid growth &amp; social
                </Link>
              </div>
            </div>

            {/* Service 3: Content Production */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-2">
                  Photography and video
                </h3>
                <p className="text-xs font-bold text-emerald-500 mb-4">
                  KShs 50,000 to 100,000 per package
                </p>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  Plan a collection of images and videos around what your customers need to see. Packages are intended to support approximately 8 to 12 weeks of content, depending on your publishing schedule. Shoot requirements, deliverables and formats are agreed in advance.
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/contact?service=content" className="btn-primary text-xs py-2.5 px-4 text-center">
                  Discuss a content package
                </Link>
                <Link href="/services/brand-identity-content-creation" className="text-xs font-medium text-[var(--accent-gold)] hover:underline text-center">
                  Explore brand identity &amp; content
                </Link>
              </div>
            </div>
          </div>

          {/* Extended scope banner */}
          <div className="mt-12 p-6 rounded-2xl bg-[var(--bg-primary)]/70 border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <p className="text-sm font-bold text-[var(--text-core)]">
                Need specialized SEO, advertising, custom applications, or AI automation?
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                SEO, paid advertising, brand identity, custom applications, automation and analytics are also available through a tailored scope.
              </p>
            </div>
            <Link href="/services" className="btn-outline text-xs py-2.5 px-6 shrink-0">
              Explore all services
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 3. WEBSITE WORK FOR BUSINESSES HERE ON THE COAST ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Website work for businesses here on the coast
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-2">
              Real projects built for coastal accommodation and restaurant operators.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1: Diani Ocean View */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-1">
                  Diani Ocean View Residences
                </h3>
                <p className="text-xs text-[var(--accent-gold)] font-medium mb-3">
                  Hospitality Transformation, Diani Beach
                </p>
                <ul className="flex flex-wrap gap-1.5 mb-4 text-xs font-medium text-emerald-500">
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">Direct FinTech</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">Beds24 Sync</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">4K Shoot</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">90-Day Socials</li>
                </ul>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  An autonomous hospitality ecosystem for beachfront luxury villas: market research, full brand identity, on-site 4K master media shoot, 90-day social media strategy, PesaPal direct booking, and Beds24 channel sync.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/portfolio/diani-ocean-view-residences" className="text-xs font-bold text-[var(--accent-gold)] hover:underline">
                  Explore full case study
                </Link>
                <a
                  href="https://dianioceanviewresidences.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-core)] ml-auto"
                >
                  <span>Visit client site</span>
                  <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Project 2: Sizzlers */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-1">
                  Sizzlers Steakhouse &amp; Pub Diani
                </h3>
                <p className="text-xs text-[var(--accent-gold)] font-medium mb-3">
                  Dining, Diani Bazaar
                </p>
                <ul className="flex flex-wrap gap-1.5 mb-4 text-xs font-medium text-emerald-500">
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">50+ Direct Bookings</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">33.1% Organic Conv.</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">WhatsApp Engine</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">Review Flywheel</li>
                </ul>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  A high-converting digital flagship and in-venue Google Review acceleration engine for Diani&apos;s premier steakhouse: frictionless WhatsApp table booking, dynamic open/closed status (9 AM to 3 AM), instant-search digital menu, and 90-day short-form video reels.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/portfolio/sizzlers-steakhouse-diani" className="text-xs font-bold text-[var(--accent-gold)] hover:underline">
                  Explore full case study
                </Link>
                <a
                  href="https://www.sizzlerssteakhousediani.co.ke/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-core)] ml-auto"
                >
                  <span>Visit client site</span>
                  <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Project 3: Beakim Hospitality Group */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-1">
                  Beakim Hospitality Group
                </h3>
                <p className="text-xs text-[var(--accent-gold)] font-medium mb-3">
                  Multi-Property Hospitality, Diani &amp; Ukunda
                </p>
                <ul className="flex flex-wrap gap-1.5 mb-4 text-xs font-medium text-emerald-500">
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">4 Properties</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">65+ Units</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">Next.js 14 PMS</li>
                  <li className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">Direct FinTech</li>
                </ul>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed mb-6">
                  Unifying 4 coastal properties under a singular digital umbrella: instant WhatsApp direct booking, dynamic pricing engine, Dongo Kundu Bypass SGR logistics guidance, and an enterprise Next.js 14 PMS with fail-closed encrypted storage.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-subtle)]">
                <Link href="/portfolio/beakim-hospitality-group" className="text-xs font-bold text-[var(--accent-gold)] hover:underline">
                  Explore full case study
                </Link>
                <span className="text-xs text-[var(--text-muted)] ml-auto">
                  Staging Prep
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 4. LOCAL MEETINGS & PRACTICAL PROJECT PLANNING ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Local meetings, practical project planning
            </h2>
          </div>

          <div className="p-8 lg:p-10 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-6 text-body text-[var(--text-muted)] leading-relaxed font-light">
            <p>
              <strong className="text-[var(--text-core)] font-semibold">Goldfish Marketing is based in Diani</strong> and works with businesses in Diani, Ukunda and Kwale County. We agree on-site visits and production arrangements according to your location and project needs.
            </p>
            <p>
              <strong className="text-[var(--text-core)] font-semibold">Outside the coast?</strong> We also work with businesses across Kenya through remote collaboration, with travel and on-site production scoped separately.
            </p>
            <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-core)] space-y-2.5">
              <p className="flex items-start gap-2.5">
                <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
                <span><strong className="text-[var(--accent-gold)]">Premises Visits:</strong> Malack can visit your premises when appropriate.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span><strong className="text-[var(--accent-gold)]">Meetings at Sizzlers, Diani Bazaar:</strong> Meetings at Sizzlers, Diani Bazaar, are by prior arrangement. Please contact us before travelling to meet.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>
                  <strong className="text-[var(--accent-gold)]">Direct Contact:</strong>{' '}
                  <a href={`tel:+${SITE_CONFIG.WHATSAPP_NUMBER}`} className="hover:underline text-[var(--accent-gold)] font-mono tabular-nums">{SITE_CONFIG.PHONE_DISPLAY}</a>
                  <span className="mx-1.5 text-[var(--text-muted)]">/</span>
                  <a href={`mailto:${SITE_CONFIG.OFFICIAL_INFO_EMAIL}`} className="hover:underline text-[var(--accent-gold)]">{SITE_CONFIG.OFFICIAL_INFO_EMAIL}</a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5. HOW WE GET STARTED ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              How we get started
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <span className="text-3xl font-black font-mono tabular-nums text-[var(--accent-gold)] mb-3 block">01</span>
              <h3 className="text-base font-bold text-[var(--text-core)] mb-2">Tell us your priority</h3>
              <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                Tell us about your business, customers and immediate priority.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <span className="text-3xl font-black font-mono tabular-nums text-[var(--accent-gold)] mb-3 block">02</span>
              <h3 className="text-base font-bold text-[var(--text-core)] mb-2">Discuss practical scope</h3>
              <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                We discuss the work required, your budget and any existing website or content.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <span className="text-3xl font-black font-mono tabular-nums text-[var(--accent-gold)] mb-3 block">03</span>
              <h3 className="text-base font-bold text-[var(--text-core)] mb-2">Agreed proposal</h3>
              <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                You receive an agreed scope, price and proposed delivery milestones before work begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. QUESTIONS BEFORE YOU ENQUIRE ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Questions before you enquire
            </h2>
          </div>

          <div className="space-y-6">
            {dianiFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  {faq.q}
                </h3>
                <p className="text-caption text-[var(--text-muted)] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 7. FINAL CTA / CLOSER ═══ */}
      <FooterCloser
        closerTitle="Tell us what your business needs next"
        closerText="Share your business name, the service you need and your preferred timing. Malack will help you identify the next step."
        primaryBtnText="Discuss your project"
        primaryBtnHref="/contact"
        secondaryBtnText="See our client work"
        secondaryBtnHref="/portfolio"
      />
    </main>
  );
}
