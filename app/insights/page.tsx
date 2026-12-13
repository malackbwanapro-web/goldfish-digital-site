import type { Metadata } from 'next';
import InsightsClient from './InsightsClient';
import FooterCloser from '../components/FooterCloser';

export const metadata: Metadata = {
  title: {
    absolute: 'Technical Briefings, AI Architecture, & Automation Strategy | Goldfish Marketing',
  },
  description:
    'High-substance technical analysis and architectural playbooks written directly for enterprise technology operators and business leadership.',
  alternates: {
    canonical: 'https://www.goldfishmarketing.co.ke/insights',
  },
  openGraph: {
    title: 'Technical Briefings & Strategic Architecture | Goldfish Marketing',
    description:
      'High-substance technical analysis and architectural playbooks for growing Kenyan businesses.',
    url: 'https://www.goldfishmarketing.co.ke/insights',
    locale: 'en_KE',
  },
};

export default function InsightsPage() {
  return (
    <main className="w-full flex flex-col">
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
