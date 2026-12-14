import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  INSIGHT_ARTICLES,
  getArticleBySlug,
  getArticlesByCategory,
  getCategoryBySlug,
} from '../data/insightsData';
import { ARTICLE_CONTENT } from '../data/articleContent';
import { buildBreadcrumbSchema, buildCanonicalUrl, buildPageMetadata, serializeJsonLd } from '@/lib/seo';
import FooterCloser from '../../components/FooterCloser';
import ReadingProgressBar from '../components/ReadingProgressBar';
import ExecutiveSummary from '../components/ExecutiveSummary';

interface PageProps {
  params: { slug: string };
}

const CATEGORY_TO_SERVICE_PATH: Record<string, { href: string; label: string }> = {
  'smart-web-app-ecosystems': {
    href: '/services/smart-web-app-ecosystems',
    label: 'Smart Web & App Ecosystems',
  },
  'advanced-visibility-engineering': {
    href: '/services/advanced-visibility-engineering',
    label: 'Advanced Visibility Engineering (SEO & GEO)',
  },
  'brand-identity-content-creation': {
    href: '/services/brand-identity-content-creation',
    label: 'Brand Identity & Content Creation',
  },
  'digital-presence-paid-growth': {
    href: '/services/digital-presence-paid-growth-management',
    label: 'Digital Presence & Paid Growth',
  },
  'ai-automation-sme': {
    href: '/services/ai-automation-sme',
    label: 'AI Automation for SMEs',
  },
  'strategic-analytics-audits': {
    href: '/services/strategic-analytics-audits',
    label: 'Strategic Analytics & Audits',
  },
};

function getGeoHubForArticle(slug: string): { href: string; label: string } {
  if (slug.includes('mombasa') || slug.includes('coast')) {
    return { href: '/mombasa', label: 'Mombasa SEO & Web Design' };
  }
  if (slug.includes('diani')) {
    return { href: '/diani', label: 'Diani & Ukunda Hub' };
  }
  return { href: '/kenya', label: 'Kenya SEO & AI Growth Hub' };
}

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    return {
      title: 'Article Not Found | Goldfish Marketing',
      robots: { index: false, follow: false },
    };
  }
  return buildPageMetadata({
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.excerpt,
    path: `/insights/${params.slug}`,
    type: 'article',
    image: article.coverImage || '/og-image.png',
    fit: true,
  });
}

export default function InsightArticlePage({ params }: PageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const category = getCategoryBySlug(article.categorySlug);
  const articleHtml = ARTICLE_CONTENT[params.slug]?.replace(/<table>/g,
    '<div class="article-table-scroll" role="region" aria-label="Comparison table: scroll horizontally for more columns" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');
  const relatedArticles = getArticlesByCategory(article.categorySlug)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);
  const matchingService = CATEGORY_TO_SERVICE_PATH[article.categorySlug] ?? {
    href: '/services',
    label: 'Our Services',
  };
  const geoHub = getGeoHubForArticle(article.slug);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        datePublished: '2026-09-12',
        dateModified: '2026-12-14',
        mainEntityOfPage: buildCanonicalUrl(`/insights/${article.slug}`),
        author: { '@type': 'Organization', name: 'Goldfish Marketing', url: buildCanonicalUrl('/about') },
        publisher: { '@id': buildCanonicalUrl('/#organization') },
        ...(article.coverImage ? { image: new URL(article.coverImage, buildCanonicalUrl('/')).href } : {}),
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: article.title, path: `/insights/${article.slug}` },
        ],
        { includeContext: false }
      ),
    ],
  };

  return (
    <main className="w-full flex flex-col min-h-screen relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      {/* ═══ READING PROGRESS BAR ═══ */}
      <ReadingProgressBar />

      {/* ═══ HERO / ARTICLE HEADER ═══ */}
      <section className="section-padding px-6 lg:px-10 relative overflow-hidden border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8">
            <Link
              href="/insights"
              className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-gold)] transition-colors duration-200"
            >
              Insights
            </Link>
            <span className="text-[var(--text-muted)]/40 text-xs" aria-hidden="true">
              /
            </span>
            <span className="text-xs font-medium text-[var(--accent-gold)]">
              {article.category}
            </span>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs text-[var(--accent-gold)] px-3 py-1 rounded-full border border-[var(--accent-gold)]/30 bg-[var(--accent-gold)]/5 font-semibold">
              {article.readTime}
            </span>
            {article.isFeatured && (
              <span className="text-xs text-[var(--ink-on-gold)] px-3 py-1 rounded-full bg-[var(--accent-gold)] font-semibold">
                Featured Strategic Briefing
              </span>
            )}
            <span className="text-xs text-[var(--text-muted)]">
              Kenya &amp; Regional SME Intelligence
            </span>
          </div>

          {/* Title */}
          <h1 className="text-h2 lg:text-h1 font-black tracking-tight text-[var(--text-core)] mb-6 leading-tight max-w-4xl">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-body-lg text-[var(--text-muted)] leading-relaxed max-w-3xl font-light mb-8">
            {article.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] bg-[var(--bg-surface)]/50"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Article Hero Banner Graphic */}
          {article.coverImage && (
            <div className="w-full aspect-video relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-code)]">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-black/20" />
            </div>
          )}
        </div>
      </section>

      {/* ═══ ARTICLE BODY SECTION ═══ */}
      <section id="article-body" className="py-16 px-6 lg:px-10 bg-[var(--bg-surface)]/20">
        <div className="max-w-3xl mx-auto">
          {/* 30-Second Executive Summary */}
          <ExecutiveSummary
            category={article.category}
            readTime={article.readTime}
          />

          {/* Article Prose Content */}
          {articleHtml ? (
            <div
              className="prose prose-invert max-w-none text-[var(--text-core)]
                prose-headings:font-black prose-headings:text-[var(--text-core)] prose-headings:tracking-tight
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b prose-h2:border-[var(--border-subtle)] prose-h2:pb-3
                prose-h3:text-lg prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-[var(--accent-gold)]
                prose-p:text-sm prose-p:leading-relaxed prose-p:text-[var(--text-muted)] prose-p:font-light prose-p:mb-4
                prose-ul:text-sm prose-ul:text-[var(--text-muted)] prose-ul:font-light prose-ul:my-4 prose-ul:list-disc prose-ul:pl-5 prose-li:mb-2
                prose-strong:text-[var(--text-core)] prose-strong:font-bold
                prose-table:block prose-table:w-full prose-table:overflow-x-auto prose-table:my-6 prose-table:border-collapse prose-table:text-xs prose-table:font-mono
                prose-th:bg-[var(--bg-surface)] prose-th:p-3 prose-th:text-left prose-th:border prose-th:border-[var(--border-subtle)] prose-th:text-[var(--accent-gold)]
                prose-td:p-3 prose-td:border prose-td:border-[var(--border-subtle)] prose-td:text-[var(--text-core)]
                prose-a:text-[var(--accent-gold)] prose-a:underline hover:prose-a:text-[var(--accent-gold-hover)]"
              dangerouslySetInnerHTML={{ __html: articleHtml }}
            />
          ) : (
            <div className="card-brand p-12 text-center border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--accent-gold)] font-semibold block mb-2">
                In Final Editorial Review
              </span>
              <p className="text-sm text-[var(--text-muted)]">
                This briefing is currently being synchronized with our latest performance data. Check back shortly.
              </p>
            </div>
          )}

          {/* 60-Second Interactive Self-Test Diagnostic */}


          {/* Contextual Micro-Bridge to Services */}
          <div className="card-brand p-8 rounded-2xl border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] mt-12 flex flex-col gap-6 shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-black text-[var(--text-core)] mb-2">
                  Want This Implemented for Your Brand?
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light max-w-lg leading-relaxed">
                  Skip the trial-and-error. Goldfish designs, builds, and deploys high-converting web engines, local SEO authority, and 24/7 WhatsApp AI systems for businesses across Kenya.
                </p>
              </div>
              <Link
                href="/contact"
                className="btn-primary text-xs py-3 px-6 whitespace-nowrap shadow-md flex-shrink-0"
              >
                Request Free Growth Audit
              </Link>
            </div>
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <span className="text-[var(--text-muted)] font-medium">Related capabilities &amp; proof:</span>
              <Link
                href={matchingService.href}
                className="font-semibold text-[var(--accent-gold-ink)] hover:underline"
              >
                {matchingService.label} →
              </Link>
              <Link
                href={geoHub.href}
                className="font-semibold text-[var(--text-core)] hover:text-[var(--accent-gold-ink)] hover:underline"
              >
                {geoHub.label} →
              </Link>
              <Link
                href="/portfolio"
                className="font-semibold text-[var(--text-core)] hover:text-[var(--accent-gold-ink)] hover:underline"
              >
                Client Case Studies →
              </Link>
              {(article.categorySlug === 'smart-web-app-ecosystems' ||
                article.categorySlug === 'advanced-visibility-engineering') && (
                <Link
                  href="/portfolio/beakim-hospitality-group"
                  className="font-semibold text-[var(--text-core)] hover:text-[var(--accent-gold-ink)] hover:underline"
                >
                  Beakim Hospitality Case Study →
                </Link>
              )}
            </div>
          </div>

          {/* Related Briefings */}
          {relatedArticles.length > 0 && (
            <div className="mt-12">
              <h3 className="text-base font-black tracking-tight text-[var(--text-core)] mb-4">
                Related {article.category} Briefings
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/insights/${rel.slug}`}
                    className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors flex flex-col justify-between gap-2"
                  >
                    <span className="text-xs font-bold text-[var(--text-core)] leading-snug line-clamp-3">
                      {rel.title}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--accent-gold-ink)]">
                      {rel.readTime} →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ═══ BACK TO INSIGHTS / MORE BRIEFINGS ═══ */}
      <section className="py-16 px-6 lg:px-10 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-black tracking-tight text-[var(--text-core)] mb-1">
              Explore More Strategic Briefings
            </h3>
            <p className="text-sm text-[var(--text-muted)] font-light">
              {INSIGHT_ARTICLES.length} in-depth guides covering web speed, AI search, WhatsApp bots, and local SEO in Kenya.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/insights"
              className="btn-outline text-xs py-2.5 px-6"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              <span>All {INSIGHT_ARTICLES.length} Briefings</span>
            </Link>
            <Link
              href="/contact"
              className="btn-primary text-xs py-2.5 px-6 shadow-sm"
            >
              Book 15-Min Strategy Slot
            </Link>
          </div>
        </div>
      </section>

      {/* Global footer closer */}
      <FooterCloser />
    </main>
  );
}
