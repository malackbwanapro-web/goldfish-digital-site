import ServiceOffers from '../components/ServiceOffers';
import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';
import CapabilityVisual from '../components/CapabilityVisual';
import ServiceRecommender from './components/ServiceRecommender';
import { servicesData } from './data/servicesData';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: {
    absolute: 'Our Services: Web Systems, SEO/GEO, Paid Growth & AI Automation | Goldfish Marketing',
  },
  description:
    'Explore our six core capability engines engineered for growing SMEs, boutique hospitality, and regional market leaders across Kenya and East Africa.',
  alternates: {
    canonical: 'https://www.goldfishmarketing.co.ke/services',
  },
  openGraph: {
    title: 'Our Services: Web Systems, SEO/GEO, Paid Growth & AI Automation | Goldfish Marketing',
    description:
      'Explore our six core capability engines engineered for growing SMEs, boutique hospitality, and regional market leaders across Kenya and East Africa.',
    url: 'https://www.goldfishmarketing.co.ke/services',
    locale: 'en_KE',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Goldfish Marketing Capabilities & Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Services: Web Systems, SEO/GEO, Paid Growth & AI Automation | Goldfish Marketing',
    description:
      'Explore our six core capability engines engineered for growing SMEs, boutique hospitality, and regional market leaders across Kenya and East Africa.',
    images: ['/og-image.png'],
  },
};

export default function ServicesHub() {
  const servicesList = Object.values(servicesData);

  const servicesHubSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.goldfishmarketing.co.ke/services/#breadcrumb',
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
            name: 'Services',
            item: 'https://www.goldfishmarketing.co.ke/services',
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': 'https://www.goldfishmarketing.co.ke/services/#itemlist',
        name: 'Goldfish Marketing Core Engineering & Growth Services',
        description:
          'Six specialized web architecture, generative engine optimization, paid advertising, and AI automation practices for Kenyan businesses.',
        itemListElement: servicesList.map((service, idx) => {
          const imageMap: Record<string, string> = {
            'smart-web-app-ecosystems': '/images/services/web-conversion.png',
            'advanced-visibility-engineering': '/images/services/technical-seo.png',
            'brand-identity-content-creation': '/images/services/brand-identity.png',
            'digital-presence-paid-growth-management': '/images/services/social-media-management.png',
            'ai-automation-sme': '/images/services/whatsapp-ai-assistant.png',
            'strategic-analytics-audits': '/images/services/strategic-analytics.png',
          };
          return {
            '@type': 'ListItem',
            position: idx + 1,
            name: service.title,
            url: `https://www.goldfishmarketing.co.ke/services/${service.slug}`,
            image: {
              '@type': 'ImageObject',
              url: `https://www.goldfishmarketing.co.ke${imageMap[service.slug] || '/og-image.png'}`,
              caption: `${service.title} — Goldfish Marketing`,
              creator: { '@type': 'Organization', name: 'Goldfish Marketing' },
              copyrightNotice: '© 2026 Goldfish Marketing',
            },
          };
        }),
      },
    ],
  };

  const sprintPhases = [
    {
      num: '01',
      title: 'Diagnostic & Architecture (Days 1–14)',
      text: 'Forensic extraction of your technical bottlenecks, OTA commission leaks, and local search visibility. You receive an actionable architecture blueprint before any code is deployed.',
    },
    {
      num: '02',
      title: 'Rapid Agile Sprints (Weeks 3–6)',
      text: 'Bi-weekly async demo sprints via private walkthrough videos and live staging environments. High-velocity builds with zero endless corporate meeting marathons.',
    },
    {
      num: '03',
      title: 'Multi-System Integration & Launch',
      text: 'Rigorous Core Web Vitals audit (Lighthouse 95+), M-Pesa STK push & payment testing, WhatsApp AI assistant calibration, and server-side tracking validation.',
    },
    {
      num: '04',
      title: 'Compounding Scale & Optimization',
      text: 'Weekly micro-experiments, continuous AI search citation monitoring, and monthly attribution reporting directly tied to revenue and hours saved.',
    },
  ];

  const comparisonMatrix = [
    {
      dimension: 'Web Architecture',
      commodity: 'Bloated WordPress/Elementor themes, 5s load times, vulnerable plugins, breaks on mobile',
      goldfish: 'Custom Next.js 15 & React full-stack engines, sub-800ms load times, zero plugins, 98/100 Core Web Vitals',
    },
    {
      dimension: 'Search & Visibility',
      commodity: 'Generic keyword stuffing and directory links ignored by modern search engines',
      goldfish: 'Schema.org entity graphs & Generative Engine Optimization (GEO) cited by Google AI, Perplexity & ChatGPT',
    },
    {
      dimension: 'Paid Advertising',
      commodity: '"Boosted posts", vanity follower counts, broken pixel tracking, untracked spend',
      goldfish: 'Full-funnel Meta & Google Ads, Server-Side CAPI tracking, ruthless focus on CAC and verified booking yield',
    },
    {
      dimension: 'Customer Intake',
      commodity: 'Manual typing on WhatsApp, missed evening/weekend inquiries, leads going cold',
      goldfish: '24/7 WhatsApp AI conversational assistant answering FAQs, checking availability, and capturing orders instantly',
    },
    {
      dimension: 'Contract Terms',
      commodity: '12-month lock-in contracts with hidden termination fees and proprietary code hostage',
      goldfish: 'Quarterly milestone sprints, month-to-month retainers, 100% IP ownership on Day 1 with zero lock-in',
    },
  ];

  return (
    <main className="w-full flex flex-col bg-[var(--bg-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesHubSchema) }}
      />
      
      {/* SECTION 1: CONTEXT HERO */}
      <section className="section-padding px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--accent-gold-ink)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--text-core)] font-semibold">Services</span>
          </nav>

          <h1 className="text-h1 font-black tracking-tight text-[var(--text-core)] mb-6 leading-tight">
            High-Velocity Digital Ecosystems &amp; AI Infrastructure Built to Scale.
          </h1>
          <p className="text-body-lg text-[var(--text-muted)] leading-relaxed max-w-3xl mx-auto font-light mb-8">
            From Diani to Nairobi and beyond: We build high-converting web applications, establish search &amp; AI authority (GEO), run high-ROAS ad campaigns, and deploy autonomous WhatsApp workflows for Kenya&apos;s growing SMEs and hospitality brands.
          </p>

          {/* Jump Navigation Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
            {servicesList.map((s, idx) => (
              <a
                key={idx}
                href={`#${s.slug}`}
                className="text-xs font-medium px-3.5 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)] transition-colors whitespace-nowrap"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: THE INTERACTIVE GROWTH VECTOR RECOMMENDER */}
      <section className="py-12 px-6 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <ServiceRecommender />
      </section>

      {/* SECTION 3: THE 6 CORE SERVICE ENGINES (WITH CAPABILITY VISUALS) */}
      <section className="py-16 px-6 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="text-center max-w-2xl mx-auto mb-4">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Six Specialized Capability Practices
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-2">
              Each discipline operates as a dedicated engineering unit, standalone or integrated into a full commercial growth engine.
            </p>
          </div>

          {servicesList.map((service, idx) => (
            <div
              key={idx}
              id={service.slug}
              className="card-brand bg-[var(--bg-surface)] p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24 shadow-md border-t-4 border-t-[var(--brand-tangerine)]"
            >
              {/* Left Column: Details & Capabilities (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-[var(--accent-gold-ink)] font-bold px-2.5 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                      Engine 0{idx + 1}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      Production tier
                    </span>
                  </div>

                  <h3 className="text-h2 font-black tracking-tight text-[var(--text-core)] leading-snug mb-3">
                    <Link href={`/services/${service.slug}`} className="hover:text-[var(--accent-gold-ink)] transition-colors">
                      {service.title}
                    </Link>
                  </h3>

                  <p className="text-body text-[var(--text-muted)] leading-relaxed mb-6 font-light">
                    {service.hookLine}
                  </p>

                  <div className="pt-4 border-t border-[var(--border-subtle)] mb-8">
                    <h4 className="text-sm font-bold text-[var(--text-core)] mb-4">
                      Core deliverables and infrastructure
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
                      {service.capabilities.map((capability, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2.5 text-caption leading-relaxed text-[var(--text-core)]">
                          <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold-ink)] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-primary text-xs py-3 px-6 whitespace-nowrap"
                  >
                    Explore {service.title}
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-outline text-xs py-3 px-5 whitespace-nowrap"
                  >
                    Request Audit
                  </Link>
                </div>
              </div>

              {/* Right Column: Visual Capability Render (5 cols) */}
              <div className="lg:col-span-5 w-full flex items-center justify-center bg-[var(--bg-primary)]/40 border border-[var(--border-subtle)] rounded-2xl p-4 lg:p-6 overflow-hidden">
                <div className="w-full">
                  <CapabilityVisual slug={service.slug} index={0} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: THE DELIVERABLE TRANSPARENCY MATRIX */}
      <section className="section-padding px-6 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
              The Commodity Agency Way vs. The Goldfish Standard
            </h2>
            <p className="text-body text-[var(--text-muted)] leading-relaxed">
              We hold our code, design, and growth systems to empirical benchmarks. Here is how our engineering compares to standard agency offerings.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-md bg-[var(--bg-surface)]">
            <div className="grid grid-cols-1 md:grid-cols-12 bg-[var(--bg-primary)]/60 border-b border-[var(--border-subtle)] text-xs font-bold py-4 px-6 text-[var(--text-core)]">
              <div className="md:col-span-3">Capability area</div>
              <div className="md:col-span-4 text-red-700">The commodity way</div>
              <div className="md:col-span-5 text-[var(--accent-gold-ink)]">The Goldfish standard</div>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {comparisonMatrix.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-6 text-caption items-start">
                  <div className="md:col-span-3 font-bold text-[var(--text-core)] text-xs">
                    {item.dimension}
                  </div>
                  <div className="md:col-span-4 text-[var(--text-muted)] flex items-start gap-2">
                    <svg aria-hidden="true" className="w-4 h-4 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>{item.commodity}</span>
                  </div>
                  <div className="md:col-span-5 text-[var(--text-core)] font-medium flex items-start gap-2">
                    <svg aria-hidden="true" className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item.goldfish}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceOffers />

      {/* SECTION 6: SPRINT & SCALE PROCESS */}
      <section className="section-padding px-6 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              The Sprint &amp; Scale Framework
            </h2>
            <p className="text-caption text-[var(--text-muted)] max-w-md mx-auto mt-2">
              How we take projects from diagnostic to high-yield production with zero operational drag.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sprintPhases.map((phase, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-3xl font-black font-mono text-[var(--accent-gold-ink)] mb-3 block">
                    {phase.num}
                  </span>
                  <h3 className="text-sm font-bold tracking-tight mb-2 text-[var(--text-core)]">
                    {phase.title}
                  </h3>
                  <p className="text-caption text-[var(--text-muted)] leading-relaxed font-light">
                    {phase.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: DUAL-TRACK FRICTIONLESS CONVERSION CLOSER */}
      <section className="py-20 px-6 bg-[#111318] text-white border-t border-[#F4EAD9]/15 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-h2 font-black tracking-tight mb-4 text-white">
            Ready to Turn Your Digital Presence into a High-Yield Revenue Asset?
          </h2>
          <p className="text-sm text-[#D8CEBE] max-w-lg mx-auto mb-10 leading-relaxed">
            Whether you need a 14-day direct booking sprint or an ongoing growth partner, we operate with complete commercial transparency.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <a
              href={buildWhatsAppUrl("Hi Goldfish! I'd like to discuss our growth requirements.")}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl border border-emerald-500/40 bg-[#1B1E26] hover:bg-emerald-500/15 transition-colors flex flex-col items-center justify-center text-center group"
            >
              <svg aria-hidden="true" className="w-7 h-7 text-emerald-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                Direct WhatsApp Channel
              </span>
              <span className="text-xs text-[#D8CEBE] mt-1">
                Instant chat with Lead Strategist. No form required.
              </span>
            </a>

            <Link
              href="/contact"
              className="p-6 rounded-2xl border border-[#F9A825]/45 bg-[#1B1E26] hover:bg-[#F25C19]/15 transition-colors flex flex-col items-center justify-center text-center group"
            >
              <svg aria-hidden="true" className="w-7 h-7 text-[#F9A825] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="font-bold text-sm text-white group-hover:text-[#F9A825] transition-colors">
                Request a Growth &amp; SEO Audit
              </span>
              <span className="text-xs text-[#D8CEBE] mt-1">
                12-point diagnostic of your site speed, SEO &amp; booking funnel.
              </span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-[#D8CEBE]">
            <span>Strict mutual NDA</span>
            <span>Response within 24 hours</span>
            <span>Diani HQ, Coast and Nairobi</span>
          </div>
        </div>
      </section>

      {/* GLOBAL FOOTER CLOSER */}
      <FooterCloser />
    </main>
  );
}

