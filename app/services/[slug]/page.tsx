import { SITE_CONFIG } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FooterCloser from '../../components/FooterCloser';
import NodeSchema from '../../components/NodeSchema';
import CapabilityVisual from '../../components/CapabilityVisual';
import { servicesData } from '../data/servicesData';
import FaqAccordion from './FaqAccordion';

interface Props {
  params: {
    slug: string;
  };
}

// Generate static params for all 6 service pages for static optimization
export async function generateStaticParams() {
  return Object.keys(servicesData).map(slug => ({ slug }));
}

// Dynamic Metadata generation
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = servicesData[params.slug];
  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  const baseUrl = SITE_CONFIG.SITE_URL;
  const pageUrl = `${baseUrl}/services/${service.slug}`;

  return {
    title: service.metaTitle
      ? {
          absolute: service.metaTitle.includes('Goldfish Marketing')
            ? service.metaTitle
            : `${service.metaTitle} | Goldfish Marketing`,
        }
      : `${service.title} | Kenya Digital Systems`,
    description: service.metaDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title: service.metaTitle || `${service.title} | Goldfish Marketing`,
      description: service.metaDescription,
      siteName: 'Goldfish Marketing',
      locale: 'en_KE',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${service.title} - Goldfish Marketing Kenya`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle || `${service.title} | Goldfish Marketing`,
      description: service.metaDescription,
      images: ['/og-image.png'],
    },
  };
}

export default function ServicePage({ params }: Props) {
  const service = servicesData[params.slug];

  if (!service) {
    notFound();
  }

  const baseUrl = SITE_CONFIG.SITE_URL;
  const pageUrl = `${baseUrl}/services/${service.slug}`;

  // Structured Data 1: Service Schema
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': service.title,
    'serviceType': service.title,
    'description': service.geoSummary || service.description,
    'provider': {
      '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
      '@id': `${baseUrl}/#organization`,
      'name': 'Goldfish Marketing',
      'url': baseUrl,
    },
    'areaServed': [
      { '@type': 'Country', 'name': 'Kenya' },
      { '@type': 'AdministrativeArea', 'name': 'Coast Province, Kenya' },
      { '@type': 'City', 'name': 'Diani Beach' },
      { '@type': 'City', 'name': 'Mombasa' },
      { '@type': 'City', 'name': 'Nairobi' },
      { '@type': 'AdministrativeArea', 'name': 'East Africa' }
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Core Capabilities',
      'itemListElement': service.capabilitiesBreakout.map((c) => ({
        '@type': 'Offer',
        'itemOffered': {
          '@type': 'Service',
          'name': c.title,
          'description': c.deepDive,
        },
      })),
    },
  };

  // Structured Data 2: FAQPage Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': service.faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };

  // Structured Data 3: BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': baseUrl,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Services',
        'item': `${baseUrl}/services`,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': service.title,
        'item': pageUrl,
      },
    ],
  };

  return (
    <main className="w-full flex flex-col">
      {/* JSON-LD Schemas for Search Engines & AI Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ═══════════════════════════════════════════════════════
          SECTION 1: HERO — Full-width editorial impact
      ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left Column — Copy */}
          <div className="flex flex-col items-start text-left">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
              <Link href="/" className="hover:text-[var(--accent-gold)] transition-colors">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-[var(--accent-gold)] transition-colors">Services</Link>
              <span>/</span>
              <span className="text-[var(--accent-gold)] font-bold">{service.title}</span>
            </nav>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs text-[var(--accent-gold)] hover:underline mb-6 font-semibold"
            >
              <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to all services</span>
            </Link>

            <h1 className="text-h1 font-black leading-tight tracking-tight text-[var(--text-core)] mb-6">
              {service.titleH1}
            </h1>

            <p className="text-body-lg text-[var(--text-muted)] mb-10 leading-relaxed font-light max-w-xl">
              {service.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                href={service.slug === 'smart-web-app-ecosystems' ? '/contact?service=website' : '/contact'}
                className="btn-primary w-full sm:w-auto shadow-md"
              >
                {service.footerCtaButton || 'Book a Free Consultation'}
              </Link>
              <Link
                href={service.slug === 'smart-web-app-ecosystems' ? '/portfolio' : '/contact'}
                className="btn-outline w-full sm:w-auto"
              >
                {service.heroAuditCta || 'Request a Free Audit'}
              </Link>
            </div>
          </div>

          {/* Right Column — Node Schema Visual */}
          <div className="w-full max-w-md mx-auto aspect-square">
            <NodeSchema slug={service.slug} />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 1.5: GEO & AI EXECUTIVE OVERVIEW
          Optimized for AI Search Engine Citations (Perplexity, SearchGPT, Claude, Gemini)
      ═══════════════════════════════════════════════════════ */}
      {service.geoSummary && (
        <section className="px-6 lg:px-10 py-8 bg-[var(--bg-primary)] border-y border-[var(--border-subtle)]">
          <div className="max-w-7xl mx-auto">
            <div className="p-6 lg:p-8 rounded-xl border border-[var(--border-accent)]/30 bg-[var(--bg-surface)]/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)]" />
                  <span className="text-xs text-[var(--accent-gold)] font-semibold">
                    Entity Specification &amp; AI Citation Summary
                  </span>
                </div>
                <p className="text-sm lg:text-base text-[var(--text-core)] font-medium leading-relaxed">
                  {service.geoSummary}
                </p>
              </div>

              <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 shrink-0">
                <div className="px-3 py-1.5 rounded-md bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                  Provider: <strong className="text-[var(--text-core)]">Goldfish Marketing</strong>
                </div>
                <div className="px-3 py-1.5 rounded-md bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                  Base: <strong className="text-[var(--text-core)]">Diani, Kwale County</strong>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          SECTION 2: THE HOOK — Urgency & Pain Point Callout
          (Only renders for services with hookTitle/hookText)
      ═══════════════════════════════════════════════════════ */}
      {service.hookTitle && service.hookText && (
        <section className="relative px-6 lg:px-10 py-16 lg:py-20 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
          <div className="max-w-5xl mx-auto relative">
            <div className="relative rounded-2xl overflow-hidden bg-[var(--accent-tint-subtle)] border border-[var(--border-accent)]">
              {/* Left accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[var(--accent-gold)] rounded-l-2xl" />

              <div className="p-8 lg:p-12 pl-10 lg:pl-16">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-tint-soft)] border border-[var(--border-accent)] flex items-center justify-center mb-5">
                  <svg aria-hidden="true" className="w-5 h-5 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>

                <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-6">
                  {service.hookTitle}
                </h2>
                <p className="text-body-lg text-[var(--text-muted)] leading-relaxed font-light max-w-3xl">
                  {service.hookText}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          SECTION 3: WHO THIS IS FOR — Target Audience Cards
          (Only renders for services with whoIsThisFor)
      ═══════════════════════════════════════════════════════ */}
      {service.whoIsThisFor && service.whoIsThisFor.length > 0 && (
        <section className="section-padding px-6 lg:px-10">
          <div className="max-w-7xl mx-auto">
            {/* Section header */}
            <div className="text-center max-w-xl mx-auto mb-16">
              <h2 className="text-h2 font-black tracking-tight">
                Is This You?
              </h2>
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {service.whoIsThisFor.map((profile, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-2xl p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Top accent line */}
                    <div className="w-12 h-0.5 rounded-full bg-[var(--accent-gold)] mb-6 transition-transform duration-300 origin-left group-hover:scale-x-125" />

                    {/* Icon */}
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent-tint-subtle)] border border-[var(--border-subtle)] flex items-center justify-center mb-5 text-[var(--accent-gold)]">
                      {idx % 3 === 0 ? (
                        <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />
                        </svg>
                      ) : idx % 3 === 1 ? (
                        <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                        </svg>
                      ) : (
                        <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      )}
                    </div>

                    <h3 className="text-h3 font-bold tracking-tight text-[var(--text-core)] mb-4">
                      {profile.title}
                    </h3>
                    <p className="text-caption leading-relaxed">
                      {profile.description}
                    </p>
                  </div>

                  {/* Bottom CTA button */}
                  <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[var(--accent-gold-ink)] border border-[var(--border-accent)] bg-[var(--accent-tint-subtle)] hover:bg-[var(--accent-gold)] hover:text-[var(--ink-on-gold)] transition-colors duration-200"
                    >
                      <span>Get Started</span>
                      <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          SECTION 4: TECHNICAL SUPERIORITY — The Bridge
          (Only renders for services with technicalSuperiority)
      ═══════════════════════════════════════════════════════ */}
      {service.technicalSuperiority && (
        <section className="px-6 lg:px-10 py-16 lg:py-24 bg-[var(--surface-code)] text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            {/* Left — Copy */}
            <div>
              <h2 className="text-h2 font-black tracking-tight text-white mb-6">
                Technical Superiority
              </h2>
              <p className="text-body-lg text-[var(--white-muted)] leading-relaxed font-light mb-8">
                {service.technicalSuperiority}
              </p>

              {/* Core Features */}
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-6 h-6 rounded-md bg-[var(--accent-tint-soft)] border border-[var(--border-accent)] flex items-center justify-center flex-shrink-0">
                    <svg aria-hidden="true" className="w-3.5 h-3.5 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-[var(--white-muted)] font-medium">Custom-Engineered Stack: No bloated page builders or templates.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-6 h-6 rounded-md bg-[var(--accent-tint-soft)] border border-[var(--border-accent)] flex items-center justify-center flex-shrink-0">
                    <svg aria-hidden="true" className="w-3.5 h-3.5 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-[var(--white-muted)] font-medium">Core Web Vitals: Prioritizing site speed, crawlability, and ranking power.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-6 h-6 rounded-md bg-[var(--accent-tint-soft)] border border-[var(--border-accent)] flex items-center justify-center flex-shrink-0">
                    <svg aria-hidden="true" className="w-3.5 h-3.5 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-[var(--white-muted)] font-medium">Conversion-Psychology UX: Dynamic layouts designed to capture and convert.</span>
                </div>
              </div>
            </div>

            {/* Right — Tech stack visual */}
            <div className="relative">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-night)] p-8 lg:p-10">
                <span className="text-xs font-medium text-[var(--white-muted)] mb-6 block">Technology Stack</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {service.techStack.map((tech, idx) => (
                    <div
                      key={idx}
                      className="py-4 px-5 bg-[var(--surface-code)] border border-[var(--border-subtle)] rounded-xl font-bold text-xs text-[var(--white-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors duration-300 flex items-center justify-center group cursor-default"
                    >
                      <span className="group-hover:scale-105 transition-transform duration-300">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          SECTION 4b: THE PROOF — By the Numbers
          (Only renders for services with proofSection)
      ═══════════════════════════════════════════════════════ */}
      {service.proofSection && (
        <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Heading */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
                {service.proofSection.title}
              </h2>
              <p className="text-body-lg text-[var(--text-muted)] leading-relaxed font-light">
                {service.proofSection.subheading}
              </p>
            </div>

            {/* Right side: Elegant cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {service.proofSection.points.map((point, pIdx) => (
                <div
                  key={pIdx}
                  className="relative rounded-2xl overflow-hidden p-6 lg:p-8 bg-[var(--accent-tint-subtle)] border border-[var(--border-subtle)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    {/* Stat/Indicator Icon */}
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-tint-soft)] border border-[var(--border-accent)] flex items-center justify-center flex-shrink-0">
                      {pIdx === 0 ? (
                        <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      ) : (
                        <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">
                        {point.title}
                      </h3>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {point.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          SECTION 5: CORE CAPABILITIES — Technical Deep-Dive
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-24">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-h2 font-black tracking-tight">Technical Deep-Dive</h2>
            <p className="text-caption text-[var(--text-muted)] mt-4">We don&apos;t deal in fluff. We deal in measurable impact.</p>
          </div>

          {service.capabilitiesBreakout.map((row, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={idx}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Side */}
                <div className="flex-1 flex flex-col items-start">
                  <div className="text-4xl font-black font-mono tabular-nums text-[var(--accent-gold)]/20 mb-4">
                    {`0${idx + 1}`}
                  </div>
                  <h3 className="text-h2 font-bold tracking-tight text-[var(--text-core)] mb-6">
                    {row.title}
                  </h3>
                  <p className="text-caption leading-relaxed mb-6">
                    {row.deepDive}
                  </p>
                  <p className="text-caption font-bold text-[var(--text-core)] border-l-2 border-[var(--accent-gold)] pl-4">
                    <span className="text-xs font-semibold text-[var(--accent-gold)] block mb-1">Bottom-Line Impact:</span>
                    {row.impact}
                  </p>
                </div>

                {/* Visual Side */}
                <CapabilityVisual slug={service.slug} index={idx} />
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 5b: TECH STACK MATRIX
          (Only shows for services WITHOUT the technicalSuperiority
          section, since that section already includes the tech stack)
      ═══════════════════════════════════════════════════════ */}
      {!service.technicalSuperiority && (
        <section className="section-padding px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-h2 font-black tracking-tight mb-4">
              Direct Infrastructure Integration
            </h2>
            <p className="text-caption text-[var(--text-muted)] mb-12 max-w-lg mx-auto">
              Our automation systems interface directly with your existing core data networks, developer clouds, and database architectures.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 justify-center">
              {service.techStack.map((tech, idx) => (
                <div
                  key={idx}
                  className="py-4 px-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg font-bold text-xs text-[var(--text-core)] hover:border-[var(--accent-gold)] transition-colors duration-200 shadow-sm flex items-center justify-center"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding px-6 border-t border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-h2 mb-4">Start with a real project conversation.</h2>
          <p className="mb-6 text-[var(--text-muted)]">
            Explore our client websites and tell us what success should look like for your business. We will agree the scope and how to measure progress.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/portfolio" className="btn-outline">
              Explore client work
            </Link>
            {service.slug === 'smart-web-app-ecosystems' && (
              <div className="flex flex-col gap-1.5">
                <Link href="/contact?service=smart-web-app-ecosystems" className="text-xs font-medium text-[var(--accent-gold)] hover:underline flex items-center gap-1.5">
                  <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Request a custom web platform &amp; booking architecture diagnostic</span>
                </Link>
                <Link href="/diani" className="text-xs text-[var(--text-muted)] hover:underline">
                  Working with us in Diani, Ukunda and Kwale
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 7: FAQs — Split Layout
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-10 gap-16">
          {/* Title column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Straight Answers to the 5 Hard Buying Questions
            </h2>
            <p className="text-caption mt-4 leading-relaxed text-[var(--text-muted)]">
              We don&apos;t hide behind agency jargon or evasive answers. Every serious business operator has legitimate questions about capital returns, delivery timelines, past agency risks, and technical sovereignty. Here is the unvarnished commercial reality before our first conversation.
            </p>

            <div className="mt-8 p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 w-full flex flex-col gap-3 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-2 text-[var(--text-core)] font-bold">
                <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>100% Client Code &amp; Data Sovereignty</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-core)] font-bold">
                <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>Fixed 14-Day Delivery Sprints</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-core)] font-bold">
                <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent-gold)] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>SLA-Backed Commercial Deliverables</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full mt-6">
              <Link href="/contact" className="btn-primary w-full sm:w-auto text-sm text-center">
                Book a Strategy Session
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hi Malack, I'm reviewing the ${service.title} service page and have a specific question about your scope and pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full sm:w-auto text-sm text-center"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Accordion column */}
          <div className="lg:col-span-6">
            <FaqAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 8: DUAL CTA — The Offer
      ═══════════════════════════════════════════════════════ */}
      <FooterCloser
        closerTitle={service.footerCtaHeadline}
        closerText={service.footerCtaSubtext}
        primaryBtnText={service.footerCtaButton}
        primaryBtnHref="/contact"
        secondaryBtnText={service.heroAuditCta || 'Request a Free Audit'}
        secondaryBtnHref="/contact"
      />
    </main>
  );
}
