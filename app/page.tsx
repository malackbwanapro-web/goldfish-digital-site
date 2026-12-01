import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ServiceOffers from './components/ServiceOffers';
import FooterCloser from './components/FooterCloser';
import ScrollReveal from './components/ScrollReveal';
import { servicesData } from './services/data/servicesData';

export const metadata: Metadata = {
  title: { absolute: 'Website Development, AI Automation & Branding Kenya | Goldfish Marketing' },
  description:
    'Website development, AI systems & automation, branding, content creation, and SEO in Kenya—solving problems and delivering outcomes for SMEs.',
  alternates: {
    canonical: 'https://www.goldfishmarketing.co.ke',
  },
};

export default function Home() {
  const serviceIcons: Record<string, React.ReactNode> = {
    'smart-web-app-ecosystems': (
      <svg aria-hidden="true" className="w-8 h-8 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    'advanced-visibility-engineering': (
      <svg aria-hidden="true" className="w-8 h-8 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11l5-5m0 0l5 5m-5-5v12" />
      </svg>
    ),
    'brand-identity-content-creation': (
      <svg aria-hidden="true" className="w-8 h-8 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    'digital-presence-paid-growth-management': (
      <svg aria-hidden="true" className="w-8 h-8 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    'ai-automation-sme': (
      <svg aria-hidden="true" className="w-8 h-8 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    'strategic-analytics-audits': (
      <svg aria-hidden="true" className="w-8 h-8 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
  };

  const servicesList = Object.values(servicesData);

  const clientLogos = [
    'LUXURY RESORTS & VILLAS',
    'GASTRONOMY GROUPS',
    'CORPORATE LEGAL',
    'COASTAL RETREATS',
    'E-COMMERCE BRANDS',
    'NGO INFRASTRUCTURE',
    'REAL ESTATE DEVELOPERS',
    'CREATIVE ECONOMIES',
  ];

  return (
    <main className="w-full flex flex-col relative overflow-x-clip">
      {/* ═══════════════════════════════════════════════════════
          SECTION 1: HERO
      ═══════════════════════════════════════════════════════ */}
      <section className="home-hero relative flex items-center py-12 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          {/* Left Column (7 cols) */}
          <ScrollReveal immediate className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--accent-gold-ink)] text-xs font-medium mb-6 shadow-sm">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center" aria-hidden="true">
                <span className="radar-ping-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600" />
              </span>
              <span>Solving problems. Delivering outcomes. Diani &amp; Kenya.</span>
            </div>

            <h1 className="text-h1 font-black leading-[1.12] tracking-tight mb-6">
              Technology that solves problems and delivers real business outcomes.
            </h1>

            <p className="text-body-lg text-[var(--text-muted)] mb-4 leading-relaxed font-light max-w-2xl">
              Website development, AI systems and automation, branding, content creation, and SEO for accommodation groups, tour operators, and growing SMEs across Kenya.
            </p>
            <p className="text-body text-[var(--text-muted)] mb-6 leading-relaxed max-w-2xl">
              Typical business website projects: <strong>KShs 50,000 to 80,000</strong>, depending on scope. Content, social management and ads are available separately.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-3">
              <Link href="/contact?service=website" className="btn-primary w-full sm:w-auto">
                Discuss My Website
              </Link>
              <Link href="/portfolio" className="btn-outline w-full sm:w-auto">
                See Our Work
              </Link>
            </div>
            <p className="text-sm text-[var(--text-muted)]">
              Speak directly with Malack about your business, scope and next steps.
            </p>
          </ScrollReveal>

          <ScrollReveal immediate className="lg:col-span-5 w-full">
            <aside className="w-full card-brand p-6 lg:p-8">
              <h2 className="text-2xl font-bold mb-4">
                A website for your accommodation business.
              </h2>
              <p className="text-[var(--text-muted)] mb-5">
                Help prospective guests explore your properties and take the next step towards a booking. We start by understanding how enquiries and reservations work in your business.
              </p>
              <p className="font-bold mb-2">Diani Ocean View Residences</p>
              <p className="text-sm text-[var(--text-muted)] mb-5">
                An accommodation website built by Goldfish Marketing.
              </p>
              <a
                href="https://dianioceanviewresidences.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline whitespace-nowrap"
              >
                View client website
              </a>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          TRUST STRIP
      ═══════════════════════════════════════════════════════ */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-primary)] py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            {
              icon: (
                <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
                </svg>
              ),
              label: 'Local Soul. Global Code.',
              sub: 'Diani roots, international standards',
            },
            {
              icon: (
                <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
              label: 'Mobile usability',
              sub: 'Readable pages and clear enquiry paths',
            },
            {
              icon: (
                <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
              label: 'Clear project scope',
              sub: 'Agree deliverables before work begins',
            },
            {
              icon: (
                <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              ),
              label: 'Measurable Commercial ROI',
              sub: 'Delivering outcomes that move your business forward',
            },
          ].map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.05} className="flex flex-col items-center gap-1.5">
              <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center">
                {item.icon}
              </div>
              <p className="text-sm font-bold text-[var(--text-core)]">{item.label}</p>
              <p className="text-xs text-[var(--text-muted)]">{item.sub}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 2: SOCIAL PROOF MARQUEE TICKER
      ═══════════════════════════════════════════════════════ */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-medium text-[var(--text-muted)] mb-6 text-center">
            Specialized growth and automation solutions for high-value sectors
          </p>

          <div className="marquee-container py-2">
            <div className="marquee-track">
              {[...clientLogos, ...clientLogos].map((logo, i) => (
                <div key={i} className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity duration-300">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="font-semibold text-xs text-[var(--text-core)]">
                    {logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 3: THE CORE THESIS
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding px-6 relative">
        <ScrollReveal className="max-w-2xl mx-auto text-center">
          <div className="inline-block w-12 h-1 bg-[var(--accent-gold)] rounded mb-8" aria-hidden="true" />
          <h2 className="text-h2 font-black tracking-tight mb-8 leading-snug">
            Legacy Digital Infrastructure Cannot Keep Pace With Modern Market Demands.
          </h2>
          <div className="space-y-6 text-body text-[var(--text-muted)] text-left leading-relaxed">
            <p>
              Most businesses are leaking visibility and profitability through fragmented digital platforms, manual bottlenecks, and underperforming marketing campaigns. Teams waste critical hours building fragile solutions or managing inefficient ad spends, scaling overhead instead of throughput.
            </p>
            <p>
              We engineer the antidote. By deploying custom, high-performance web systems, advanced visibility (SEO/GEO/CRO) protocols, and deterministic AI automation pipelines, we eliminate friction at the source. We don&apos;t offer generic software wrappers or abstract consulting templates; we deliver high-fidelity digital infrastructure that converts operational bottlenecks into absolute competitive advantages.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 4: CORE ENGINE — BENTO GRID LAYOUT
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-xl mx-auto">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Our Six Foundational Pillars
            </h2>
            <p className="text-caption text-[var(--text-muted)] mt-4">
              Integrated service capability matrices engineered to scale your digital presence and operations.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05} className="flex">
                <div className="group relative rounded-2xl p-8 bg-[var(--bg-primary)]/40 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 flex flex-col justify-between w-full">
                  {/* Top accent glow line */}
                  <div className="absolute top-0 left-8 right-8 h-0.5 bg-[var(--accent-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" aria-hidden="true" />

                  <div>
                    <div className="p-3 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] w-fit mb-6 group-hover:scale-105 transition-transform duration-300">
                      {serviceIcons[service.slug]}
                    </div>

                    <p className="text-xs font-semibold text-[var(--accent-gold-ink)] mb-2">
                      Pillar 0{idx + 1}
                    </p>

                    <h3 className="text-h3 font-bold tracking-tight text-[var(--text-core)] mb-4 leading-snug group-hover:text-[var(--accent-gold-ink)] transition-colors duration-200">
                      {service.title}
                    </h3>

                    <p className="text-caption leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[var(--border-subtle)]/50">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-gold-ink)] group-hover:translate-x-1 transition-transform duration-200 whitespace-nowrap"
                    >
                      <span>Explore Capability</span>
                      <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/services" className="btn-secondary">
              View All Capability Hubs
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SERVICE OFFERS
      ═══════════════════════════════════════════════════════ */}
      <ServiceOffers />

      {/* ═══════════════════════════════════════════════════════
          SECTION 6: INSIGHTS TEASER
      ═══════════════════════════════════════════════════════ */}
      <section className="section-padding bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-h2 font-black tracking-tight">
              Technical Briefings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { tag: 'Websites and hospitality', title: 'Web Design for Hotels and Villas in Diani Beach', excerpt: 'Explore how a hospitality website can support direct enquiries and bookings.', slug: 'web-design-hotels-diani-beach-kenya' },
              { tag: 'Website planning and pricing', title: 'Website Design Costs in Kenya', excerpt: 'Understand scope, integrations and ongoing costs before commissioning your website.', slug: 'website-design-cost-kenya-pricing-guide' },
              { tag: 'Content and tourism', title: 'Content Creation for Kenya Coast Tourism Businesses', excerpt: 'Plan photography, video and useful content around the questions your guests ask.', slug: 'content-creation-tourism-businesses-kenya-coast' },
            ].map((insight, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05} className="flex">
                <article className="flex flex-col justify-between p-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/20 hover:border-[var(--accent-gold)] transition-colors duration-300 w-full">
                  <div>
                    <p className="text-xs font-medium text-[var(--accent-gold-ink)] mb-4">
                      {insight.tag}
                    </p>
                    <h3 className="text-[18px] font-bold text-[var(--text-core)] tracking-tight mb-4 leading-snug">
                      {insight.title}
                    </h3>
                    <p className="text-caption leading-relaxed">
                      {insight.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/insights/${insight.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-core)] hover:text-[var(--accent-gold-ink)] transition-colors duration-200 mt-6 whitespace-nowrap"
                  >
                    Read Briefing
                  </Link>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 7: GLOBAL FOOTER CLOSER
      ═══════════════════════════════════════════════════════ */}
      <FooterCloser />
    </main>
  );
}
