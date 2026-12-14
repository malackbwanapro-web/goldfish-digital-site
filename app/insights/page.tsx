import type { Metadata } from 'next';
import InsightsClient from './InsightsClient';
import FooterCloser from '../components/FooterCloser';
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Digital Growth, SEO & AI Guides Kenya | Goldfish Marketing',
  description:
    'High-substance technical analysis and architectural playbooks written directly for enterprise technology operators and business leadership.',
  path: '/insights',
  imageAlt: 'Goldfish Marketing Insights & Guides',
});

export default function InsightsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
  ]);

  return (
    <main className="w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {/* SECTION 1: HERO */}
      <section className="section-padding px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-h1 font-black tracking-tight text-[var(--text-core)] mb-6 leading-tight">
            Practical Guides, Pricing &amp; Diagnostics for Kenyan Businesses.
          </h1>
          <p className="text-body-lg text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto font-light">
            Clear breakdowns on website costs, SEO, paid ads, hospitality bookings, content production, and tracking—written to help you make confident decisions.
          </p>
        </div>
      </section>

      {/* Dynamic Insights filtering */}
      <InsightsClient />

      {/* Global footer closer */}
      <FooterCloser />
    </main>
  );
}
