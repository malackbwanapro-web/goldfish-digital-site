import type { Metadata } from 'next';
import Link from 'next/link';
import { ACTUAL_CLIENTS } from './data/actualClientsData';
import { PUBLISHED_PROJECTS } from './data/publishedProjects';
import FooterCloser from '../components/FooterCloser';
import ScrollReveal from '../components/ScrollReveal';
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Client Work & Hospitality Case Studies | Goldfish Marketing',
  description:
    'Explore verified client work and ROI case studies across luxury hospitality, tourism, dining, and SME digital growth in Kenya.',
  path: '/portfolio',
  imageAlt: 'Goldfish Marketing Client Work & Case Studies',
});

export default function PortfolioPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/portfolio' },
  ]);

  return (
    <main className="w-full flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {/* ═══ HERO SECTION ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-4">
            <Link href="/" className="hover:text-[var(--accent-gold-ink)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--accent-gold-ink)] font-semibold">Work</span>
          </nav>

          <p className="text-xs font-semibold text-[var(--accent-gold-ink)] mb-4">
            Goldfish Marketing portfolio and case studies
          </p>

          <h1 className="text-h1 font-black tracking-tight mb-5 max-w-4xl">
            See the work. Verified systems that drive real revenue.
          </h1>

          <p className="max-w-3xl text-body-lg text-[var(--text-muted)] font-light leading-relaxed mb-10">
            Explore empirical case studies and client platforms across luxury accommodation, tourism, restaurants, and professional services. From market research and 4K media production to bespoke direct-booking engines and AI automation, explore how we build for Kenyan business economics.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link className="btn-primary text-xs py-3 px-6 whitespace-nowrap" href="/contact?service=website">
              Discuss your project with Malack
            </Link>
            <Link className="btn-outline text-xs py-3 px-6 whitespace-nowrap" href="/services">
              Explore all 6 service capabilities
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED CASE STUDIES & PROJECTS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                In-Depth Client Case Studies
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] max-w-md">
              Every project is backed by verified client delivery, live production URLs, and empirical operational architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {PUBLISHED_PROJECTS.map((project, idx) => (
              <ScrollReveal
                key={project.slug}
                delay={idx * 0.05}
                className={project.isFlagship ? 'md:col-span-2 flex' : 'flex'}
              >
                <article
                  className={`card-brand p-8 bg-[var(--bg-surface)] shadow-md flex flex-col justify-between w-full ${
                    project.isFlagship ? 'border-t-4 border-t-[var(--brand-tangerine)]' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="text-xs text-[var(--accent-gold-ink)] font-semibold">
                        {project.sector}
                      </span>
                      {project.isFlagship && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-gold)]/15 border border-[var(--accent-gold)]/40 text-[var(--accent-gold-ink)]">
                          Flagship{' '}
                          {project.slug === 'holiday-illumination-las-vegas'
                            ? 'International Enterprise & AI CRM'
                            : project.sector.includes('Multi-Property')
                              ? 'Multi-Property Hospitality'
                              : project.sector.includes('Dining') || project.sector.includes('Restaurant') || project.sector.includes('Nightlife')
                                ? 'Dining & Nightlife'
                                : 'Hospitality'}{' '}
                          Case Study
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-black text-[var(--text-core)] mb-2">
                      {project.name}
                    </h3>

                    {project.tagline && (
                      <p className="text-sm font-semibold text-[var(--text-muted)] mb-4">
                        {project.tagline}
                      </p>
                    )}

                    <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Metrics strip for flagship */}
                    {project.metrics && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-[#111318] text-white mb-6">
                        {project.metrics.map((metric, metricIndex) => (
                          <div key={metricIndex} className="flex flex-col">
                            <span className="text-lg lg:text-xl font-black font-mono text-[#F9A825]">
                              {metric.value}
                            </span>
                            <span className="text-xs text-[#D8CEBE] mt-0.5">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tags */}
                    {project.tags && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2.5 py-1 rounded-md text-xs bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-core)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--border-subtle)]">
                    <Link
                      className="btn-primary text-xs py-2.5 px-5 whitespace-nowrap"
                      href={`/portfolio/${project.slug}`}
                    >
                      Explore Deep-Dive Case Study
                    </Link>
                    <a
                      className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-gold-ink)] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>
                        {project.slug === 'holiday-illumination-las-vegas'
                          ? 'Preview Public Staging (www.holidayillumination.com)'
                          : 'Visit Live Platform'}
                      </span>
                      <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MORE LIVE CLIENT PLATFORMS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div>
            <div className="mb-8">
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                More Live Client Platforms
              </h2>
              <p className="text-sm text-[var(--text-muted)] font-light mt-2 max-w-2xl">
                Active web builds and growth ecosystems engineered across coastal hospitality, high-end safaris, U.S. estate contracting, and regional SMEs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ACTUAL_CLIENTS.map((client) => (
                <article
                  key={client.id}
                  className="card-brand p-6 bg-[var(--bg-primary)] shadow-sm flex flex-col justify-between hover:border-[var(--accent-gold)]/50 transition-colors duration-300"
                >
                  <div>
                    <span className="text-xs text-[var(--accent-gold-ink)] block mb-2 font-semibold">
                      {client.sector}
                    </span>
                    <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">
                      {client.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                      {client.tagline}
                    </p>
                    <div className="pt-3 border-t border-[var(--border-subtle)] mb-4">
                      <span className="text-sm font-bold font-mono text-[var(--accent-gold-ink)] block">
                        {client.metrics.value}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {client.metrics.label}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <span className="text-xs text-[var(--text-muted)]">
                      {client.domain}
                    </span>
                    <a
                      href={client.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[var(--accent-gold-ink)] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Visit Site</span>
                      <svg aria-hidden="true" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CLOSING CTA ═══ */}
      <section className="section-padding-sm px-6 lg:px-10 bg-[#111318] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h2 font-black tracking-tight text-white mb-4">
            Planning a custom digital ecosystem for your brand?
          </h2>
          <p className="text-sm text-[#D8CEBE] font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Whether you run a luxury resort looking to slash OTA commissions or an established Kenyan SME needing measurable search dominance, work directly with Malack to agree on a practical scope.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link className="btn-primary text-xs py-3 px-8 w-full sm:w-auto whitespace-nowrap" href="/contact?service=website">
              Discuss your project
            </Link>
            <Link className="btn-outline !text-[#F9A825] !border-[#F9A825] hover:!bg-[#F9A825] hover:!text-[#111318] text-xs py-3 px-8 w-full sm:w-auto whitespace-nowrap" href="/diani">
              Explore Diani local hub
            </Link>
          </div>
        </div>
      </section>

      <FooterCloser />
    </main>
  );
}
