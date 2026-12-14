import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PUBLISHED_PROJECTS } from '../data/publishedProjects';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import FooterCloser from '../../components/FooterCloser';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  serializeJsonLd,
  type PageMetadataOptions,
} from '@/lib/seo';
import DianiOceanViewCaseStudy from './case-studies/DianiOceanViewCaseStudy';
import SizzlersSteakhouseCaseStudy from './case-studies/SizzlersSteakhouseCaseStudy';
import BeakimHospitalityCaseStudy from './case-studies/BeakimHospitalityCaseStudy';
import HolidayIlluminationCaseStudy from './case-studies/HolidayIlluminationCaseStudy';

type Props = { params: { slug: string } };

const FLAGSHIP_METADATA: Record<string, PageMetadataOptions> = {
  'diani-ocean-view-residences': {
    title: 'Diani Ocean View Residences Case Study | Goldfish',
    description:
      'How we built a direct-booking luxury hospitality system for Diani Ocean View Residences with PesaPal v3, Beds24 sync, 4K media, and AI ops.',
    path: '/portfolio/diani-ocean-view-residences',
    type: 'article',
  },
  'sizzlers-steakhouse-diani': {
    title: 'Sizzlers Steakhouse Diani Case Study | Goldfish',
    description:
      'How we drove 50+ direct WhatsApp table bookings and a 33% organic conversion rate for Sizzlers Steakhouse & Pub Diani with digital menus and reels.',
    path: '/portfolio/sizzlers-steakhouse-diani',
    type: 'article',
  },
  'beakim-hospitality-group': {
    title: 'Beakim Hospitality Group Case Study | Goldfish',
    description:
      'Scaling 4 Diani & Ukunda properties (65+ units) with a 2-column booking engine, 83-guest retreat showcase, SEO telemetry portal, and Next.js PMS.',
    path: '/portfolio/beakim-hospitality-group',
    type: 'article',
  },
  'holiday-illumination-las-vegas': {
    title: 'Holiday Illumination Las Vegas Case Study | Goldfish',
    description:
      'Re-engineering a Las Vegas luxury lighting leader with a Next.js conversion platform, 4-quadrant ZIP routing, 24/7 Retell AI voice, and custom CRM.',
    path: '/portfolio/holiday-illumination-las-vegas',
    type: 'article',
  },
  'big-door-villas-diani': {
    title: 'Big Door Villas Diani: Direct Booking & SEO Case Study',
    description:
      'How we launched Big Door Villas by KJ in Diani: 6-suite /reserve engine, dual-currency rates, verified Google Business Profile & 65 Geo-SEO WebP images.',
    path: '/portfolio/big-door-villas-diani',
    type: 'article',
  },
};

const FLAGSHIP_COMPONENTS: Record<string, () => JSX.Element> = {
  'diani-ocean-view-residences': DianiOceanViewCaseStudy,
  'sizzlers-steakhouse-diani': SizzlersSteakhouseCaseStudy,
  'beakim-hospitality-group': BeakimHospitalityCaseStudy,
  'holiday-illumination-las-vegas': HolidayIlluminationCaseStudy,
};

export function generateStaticParams() {
  return [...PUBLISHED_PROJECTS, ...PORTFOLIO_PROJECTS].map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const flagship = FLAGSHIP_METADATA[params.slug];
  if (flagship) return buildPageMetadata(flagship);

  const publishedProject = PUBLISHED_PROJECTS.find((p) => p.slug === params.slug);
  if (publishedProject) {
    return buildPageMetadata({
      title: `${publishedProject.name} Case Study | Goldfish Marketing`,
      description: publishedProject.description,
      path: `/portfolio/${publishedProject.slug}`,
      type: 'article',
      fit: true,
    });
  }

  const portfolioProject = PORTFOLIO_PROJECTS.find((p) => p.slug === params.slug);
  if (portfolioProject) {
    return buildPageMetadata({
      title: `${portfolioProject.title} | Goldfish Marketing`,
      description: portfolioProject.description,
      path: `/portfolio/${portfolioProject.slug}`,
      type: 'article',
      fit: true,
    });
  }

  return {
    title: { absolute: 'Explore Client Case Studies | Goldfish Marketing' },
    description: 'Explore empirical client website projects and digital growth ecosystems.',
    robots: { index: false, follow: true },
  };
}

export default function ProjectPage({ params }: Props) {
  const publishedProject = PUBLISHED_PROJECTS.find((p) => p.slug === params.slug);
  const portfolioProject = PORTFOLIO_PROJECTS.find((p) => p.slug === params.slug);

  if (!publishedProject && !portfolioProject) {
    notFound();
  }

  const FlagshipComponent = FLAGSHIP_COMPONENTS[params.slug];
  if (FlagshipComponent) {
    return <FlagshipComponent />;
  }

  const project = publishedProject;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/portfolio' },
    { name: project ? project.name : params.slug, path: `/portfolio/${params.slug}` },
  ]);

  return (
    <main className="w-full flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
            <Link href="/" className="hover:text-[var(--accent-gold)] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/portfolio" className="hover:text-[var(--accent-gold)] transition-colors">Work</Link>
            <span>/</span>
            <span className="text-[var(--accent-gold)] font-bold">{project ? project.name : params.slug}</span>
          </nav>

          {project ? (
            <>
              <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                {project.sector} &bull; DIANI BASE
              </span>
              <h1 className="text-h1 font-black tracking-tight mb-4">{project.name}</h1>
              {project.tagline && (
                <p className="text-sm text-[var(--text-muted)] mb-6 font-semibold">
                  {project.tagline}
                </p>
              )}
              <p className="text-body-lg text-[var(--text-muted)] font-light leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-6 mb-8">
                <div>
                  <h2 className="text-h3 font-bold text-[var(--text-core)] mb-2">The Project Context</h2>
                  <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">{project.context}</p>
                </div>

                <div className="pt-6 border-t border-[var(--border-subtle)]">
                  <h2 className="text-h3 font-bold text-[var(--text-core)] mb-2">Delivered Value &amp; Evidence</h2>
                  <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">{project.evidence}</p>
                </div>

                {project.metrics && (
                  <div className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-4">
                    {project.metrics.map((m, i) => (
                      <div key={i} className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                        <span className="text-xl font-black font-mono text-[var(--accent-gold)] block">
                          {m.value}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  className="btn-primary text-xs py-3 px-6 shadow-sm inline-flex items-center gap-2"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Visit Client Website</span>
                  <span>↗</span>
                </a>
                <Link className="btn-outline text-xs py-3 px-6 inline-flex items-center gap-2" href="/contact?service=website">
                  <span>Discuss a Similar Project</span>
                  <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-h1 font-black mb-6">Explore Our Client Work</h1>
              <p className="text-body-lg text-[var(--text-muted)] mb-8">
                This case study is currently being compiled. Visit our main portfolio to explore current live platforms.
              </p>
              <Link className="btn-primary text-xs py-3 px-6 inline-flex items-center gap-2" href="/portfolio">
                <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                <span>View all client work</span>
              </Link>
            </>
          )}
        </div>
      </section>
      <FooterCloser />
    </main>
  );
}
