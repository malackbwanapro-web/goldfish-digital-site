import Link from 'next/link';
import FooterCloser from '../../../components/FooterCloser';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export default function SizzlersSteakhouseCaseStudy() {
  const sizzlersSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': 'Sizzlers Steakhouse & Pub Diani: High-Converting Dining Flagship & Review Flywheel Case Study',
    'description':
      'How Goldfish Marketing transformed Sizzlers Steakhouse & Pub into a high-converting digital powerhouse: WhatsApp booking engine, dynamic hours (9 AM–3 AM), instant digital menu, in-venue Google Review flywheel, 90-day short-form video reels, and 33% organic search conversion rate.',
    'author': {
      '@type': 'Person',
      'name': 'Malack Bwana',
      'jobTitle': 'Company Director & Head Strategist',
      'url': 'https://www.goldfishmarketing.co.ke/about',
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Goldfish Marketing',
      'url': 'https://www.goldfishmarketing.co.ke',
    },
    'about': {
      '@type': 'Restaurant',
      'name': 'Sizzlers Steakhouse & Pub',
      'url': 'https://www.sizzlerssteakhousediani.co.ke/',
      'telephone': '+254718690195',
      'priceRange': 'KSh 250 - KSh 3,500',
      'servesCuisine': ['Steakhouse', 'Nyama Choma', 'Seafood', 'Craft Cocktails'],
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Diani Bazaar, Diani Beach Road',
        'addressLocality': 'Diani Beach',
        'addressRegion': 'Kwale County',
        'addressCountry': 'KE',
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': -4.296366,
        'longitude': 39.5825372,
      },
      'openingHoursSpecification': [
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          'opens': '09:00',
          'closes': '03:00',
        },
      ],
      'sameAs': [
        'https://share.google/Cgo4Oi5aYRHJUhrUy',
        'https://www.instagram.com/sizzlerssteakhouseandpub/',
        'https://www.facebook.com/sizzlersteakhousediani',
        'https://www.tiktok.com/@sizzlerssteakhousediani',
        'https://www.youtube.com/@sizzlerssteakhousediani',
        'https://www.tripadvisor.com/Restaurant_Review-g775870-d10129219-Reviews-Sizzlers_Steak_House_Pub-Diani_Beach_Coast_Province.html',
      ],
    },
  };

  return (
    <main className="w-full flex flex-col min-h-screen">
      {/* Inject Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sizzlersSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Work', path: '/portfolio' }, { name: 'Sizzlers Steakhouse & Pub Diani', path: '/portfolio/' + 'sizzlers-steakhouse-diani' }])) }}
      />

      {/* ═══ 1. HERO & EXECUTIVE METADATA ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
            <Link href="/" className="hover:text-[var(--accent-gold)] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/portfolio" className="hover:text-[var(--accent-gold)] transition-colors">Work</Link>
            <span>/</span>
            <span className="text-[var(--accent-gold)] font-bold">Sizzlers Steakhouse &amp; Pub Diani</span>
          </nav>

          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-[var(--accent-gold)]">
              FLAGSHIP DINING &amp; NIGHTLIFE CASE STUDY &bull; DIANI BEACH, KENYA
            </span>
          </div>

          <h1 className="text-h1 font-black tracking-tight mb-6 max-w-5xl">
            Sizzlers Steakhouse &amp; Pub: Turning Diani&apos;s Premier Grill into a High-Converting Digital Powerhouse
          </h1>

          <p className="max-w-4xl text-body-lg text-[var(--text-muted)] font-light leading-relaxed mb-8">
            How Goldfish Marketing engineered an ultra-fast web flagship, frictionless WhatsApp booking engine, interactive searchable digital menu, in-venue Google Review flywheel, and an omnichannel short-form video reels engine&mdash;generating over 50+ direct table reservations and a 33% organic search conversion rate.
          </p>

          {/* Executive Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-8">
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Client</span>
              <span className="text-xs font-bold text-[var(--text-core)]">Sizzlers Steakhouse</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Location</span>
              <span className="text-xs font-bold text-[var(--text-core)]">Diani Bazaar, Kenya</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Operating Hours</span>
              <span className="text-xs font-bold text-emerald-500">9:00 AM &ndash; 3:00 AM Daily</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Google Rating</span>
              <span className="text-xs font-bold text-[var(--accent-gold)]">4.8 &bull; 200+ Reviews</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">GA4 Pipeline</span>
              <span className="text-xs font-bold text-[var(--text-core)]">G-FM29F5EBMR</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Production Status</span>
              <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live &amp; Converting
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.sizzlerssteakhousediani.co.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-3 px-6 shadow-sm inline-flex items-center gap-2"
            >
              <span>Visit Live Platform (sizzlerssteakhousediani.co.ke)</span>
              <span>↗</span>
            </a>
            <a
              href="https://share.google/Cgo4Oi5aYRHJUhrUy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-3 px-6 inline-flex items-center gap-2"
            >
              <span>View Google Business Profile &amp; Reviews</span>
              <span>↗</span>
            </a>
            <Link href="/contact?service=website" className="text-xs text-[var(--accent-gold-ink)] hover:underline ml-auto inline-flex items-center gap-1.5"><span>Request a hospitality growth consultation</span><svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg></Link>
          </div>
        </div>
      </section>

      {/* ═══ 2. EMPIRICAL GA4 PERFORMANCE DASHBOARD ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                The Hard Data: 100% Pre-Arrival Acquisition &amp; High Conversion
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] max-w-md">
              Verified Google Analytics 4 performance report (May 10 &ndash; Oct 12, 2026). Zero paid ad spend.
            </p>
          </div>

          {/* 4 Hero KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Direct Online Bookings
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-emerald-500 block mb-2">
                50+
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Confirmed table reservations captured via WhatsApp engine directly to management (+254 718 690 195)&mdash;up from 0 on the previous site.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Google Organic Conversion
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--accent-gold)] block mb-2">
                33.1%
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                123 Key Events captured across 372 Google Organic sessions. 1 in 3 visitors took high-intent booking or enquiry actions.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Total Funnel Key Events
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--accent-gold)] block mb-2">
                204
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                High-intent user actions across the funnel including table bookings, digital menu interactions, direct phone calls, and WhatsApp chats.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Google Maps Rating
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--text-core)] block mb-2">
                4.8 / 5
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Over 200+ verified customer reviews accelerated by the in-venue QR review flywheel, ranking Sizzlers top-tier in coastal dining.
              </p>
            </div>
          </div>

          {/* Acquisition Channel Breakdown Table */}
          <div className="p-6 lg:p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] mb-8">
            <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">
              Acquisition Channel &amp; Conversion Performance Matrix
            </h3>
            <p className="text-xs text-[var(--text-muted)] mb-6">
              Data extracted directly from Sizzlers GA4 Property (May 10 &ndash; Oct 12, 2026).
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--accent-gold)]">
                    <th className="p-3">Session Source / Medium</th>
                    <th className="p-3">Sessions</th>
                    <th className="p-3">Key Events</th>
                    <th className="p-3">Conversion Rate</th>
                    <th className="p-3">Strategic Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-muted)]">
                  <tr>
                    <td className="p-3 font-bold text-[var(--text-core)]">google / organic</td>
                    <td className="p-3">372</td>
                    <td className="p-3 font-bold text-emerald-500">123</td>
                    <td className="p-3 font-bold text-emerald-500">33.06%</td>
                    <td className="p-3 font-sans text-xs">Primary discovery engine. Captures high-intent diners searching &ldquo;steakhouse in Diani&rdquo; or &ldquo;where to eat Diani Beach&rdquo;.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-[var(--text-core)]">(direct) / (none)</td>
                    <td className="p-3">296</td>
                    <td className="p-3 font-bold text-[var(--accent-gold)]">72</td>
                    <td className="p-3 font-bold text-[var(--accent-gold)]">24.32%</td>
                    <td className="p-3 font-sans text-xs">100% pre-arrival brand recall. Tourists, concierges, and locals typing URL directly or sharing via WhatsApp.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-[var(--text-core)]">ig / social</td>
                    <td className="p-3">17</td>
                    <td className="p-3">4</td>
                    <td className="p-3 font-bold text-emerald-500">23.53%</td>
                    <td className="p-3 font-sans text-xs">Short-form video reels converting viewers into reservations for Salsa Thursdays and weekend events.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-[var(--text-core)]">tripadvisor.com / referral</td>
                    <td className="p-3">13</td>
                    <td className="p-3">2</td>
                    <td className="p-3 font-bold text-emerald-500">15.38%</td>
                    <td className="p-3 font-sans text-xs">Qualified international tourists checking top Diani restaurant recommendations (Ranked #18 of 83).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-[var(--text-core)]">chatgpt.com / ai-assistant</td>
                    <td className="p-3">8</td>
                    <td className="p-3 font-bold text-emerald-500">1</td>
                    <td className="p-3 font-bold text-emerald-500">12.50%</td>
                    <td className="p-3 font-sans text-xs">Empirical proof of Generative Engine Optimization (GEO). AI search engines recommending Sizzlers via schema markup.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-[var(--text-core)]">bing / organic</td>
                    <td className="p-3">8</td>
                    <td className="p-3">2</td>
                    <td className="p-3 font-bold text-emerald-500">25.00%</td>
                    <td className="p-3 font-sans text-xs">Secondary search engine traffic from European desktop users planning coastal holidays.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Critical Insight Box: Why 100% Pre-Arrival Traffic Matters */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--accent-gold)]/30 ring-1 ring-[var(--accent-gold)]/20">
            <div className="flex items-start gap-4">
              <svg aria-hidden="true" className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>
              <div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">
                  The Strategic Reality: Why 100% Pre-Arrival Traffic is an Unfair Competitive Advantage
                </h4>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  Many agencies place website QR codes on dining tables to artificially inflate their web analytics with guests who are already seated eating. <strong>Goldfish intentionally did not place website QR codes on dining tables.</strong> The physical table QR code was reserved exclusively for Google Reviews. This means 100% of the 554 active users, 764 sessions, and 50+ reservations represent <strong>pure pre-arrival customer acquisition</strong>&mdash;prospective diners researching from their hotel rooms, villas, or offices before deciding where to dine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. THE VIRTUOUS HOSPITALITY FLYWHEEL ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
              The Virtuous Hospitality Flywheel
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
              How Goldfish connected in-venue customer satisfaction with global search algorithms to create an autonomous customer acquisition cycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-[var(--accent-gold)] block mb-3">
                  STAGE 01
                </span>
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  In-Venue Review Accelerator
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  Physical table menus feature a 1-click Google Review QR code (share.google/Cgo4Oi5aYRHJUhrUy). Captures 5-star reviews while diners are actively savoring their meals.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--accent-gold)] font-bold">
                200+ Verified Reviews &bull; 4.8 rating
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-[var(--accent-gold)] block mb-3">
                  STAGE 02
                </span>
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  Local SEO &amp; Map Dominance
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  Google&apos;s algorithm heavily rewards review velocity and rating recency. Sizzlers rocketed to #1 on Google Maps and Local Pack for coastal steakhouse intent.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--accent-gold)] font-bold">
                #1 Local Pack Visibility
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-[var(--accent-gold)] block mb-3">
                  STAGE 03
                </span>
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  100% Pre-Arrival Traffic
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  High-intent tourists and expats land on the ultra-fast web flagship. Dynamic opening hours (9 AM &ndash; 3 AM) eliminate hesitation; instant search lets them explore menus.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--accent-gold)] font-bold">
                372 Organic + 296 Direct Sessions
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-[var(--accent-gold)] block mb-3">
                  STAGE 04
                </span>
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  Zero-Commission WhatsApp Bookings
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  Diners configure party size, segmented time slots, and steak cuts in under 60 seconds. Formatted confirmation fires directly to management WhatsApp.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] text-xs text-emerald-500 font-bold">
                50+ Confirmed Table Bookings
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 4. PRE-INTERVENTION CHALLENGES & BUSINESS CONTEXT ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-6">
                Great Food, But Digital Friction Was Leaking Revenue
              </h2>
              <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed mb-6">
                Sizzlers Steakhouse &amp; Pub had built an exceptional reputation on the ground: 28-day aged Angus beef, coastal seafood, vibrant Salsa Thursdays, and warm hospitality. However, their digital infrastructure was failing to capture high-value diners:
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Zero Online Leads from Legacy Site
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    The previous website was outdated, slow, and lacked lead capture mechanisms, producing zero online reservations per month.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Late-Night Kitchen Confusion
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Diani tourists and night-owls were hesitant to travel late, unsure if the kitchen was open past 11:00 PM despite operating daily until 3:00 AM.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Uncaptured In-Venue Customer Goodwill
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Happy diners ate extraordinary meals but rarely searched Google Maps later to leave reviews, leaving their Google ranking underpowered.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    No Structured Social Video Content
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Social media postings were sporadic and static, failing to capture the energy of Salsa Thursdays, Karaoke Saturdays, and sizzling steaks.
                  </p>
                </div>
              </div>
            </div>

            {/* Strategy Spotlight Card */}
            <div className="p-8 lg:p-10 rounded-3xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] ring-1 ring-[var(--accent-gold)]/20">
              <span className="text-xs text-[var(--accent-gold)] block mb-2 font-bold">
                THE GOLDFISH INTERVENTION ARCHITECTURE
              </span>
              <h3 className="text-2xl font-black text-[var(--text-core)] mb-4">
                From Passive Dining to Full-Funnel Digital Velocity
              </h3>
              <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed mb-6">
                We engineered an interconnected dining ecosystem designed specifically for coastal Kenya&apos;s tourism dynamics and local night-economy:
              </p>

              <ul className="space-y-3 text-xs text-[var(--text-muted)] mb-8">
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Sub-second mobile website with East Africa Time real-time clock</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Interactive WhatsApp booking engine with cut pre-ordering</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Client-side instant-search digital menu across 8 categories</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Physical table menus with dedicated Google Review QR flywheel</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>90-Day multi-platform short-form video reels engine</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Local SEO, GEO, and multi-lingual schema indexing</span>
                </li>
              </ul>

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[var(--text-muted)] block">Resulting Outcome</span>
                  <span className="text-sm font-bold text-emerald-500">50+ Direct Table Bookings</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[var(--text-muted)] block">Commission Leakage</span>
                  <span className="text-sm font-bold text-[var(--text-core)]">0% (All Direct)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5. 90-DAY SOCIAL REELS & AUDIENCE PSYCHOLOGY ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-eyebrow mb-2 block text-[var(--accent-gold)]">
                CONTENT ENGINE &bull; 90-DAY 360° STRATEGY
              </span>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                Short-Form Video Engine &amp; Dining Psychology
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] max-w-md">
              Ongoing production of Reels, TikToks, YouTube Shorts, and GBP Posts calibrated against 5 distinct audience segments.
            </p>
          </div>

          {/* The 5 Target Dining Archetypes */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs text-[var(--accent-gold)] font-bold block mb-2">
                  Segment A
                </span>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-2">Beach Tourists</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  International &amp; domestic visitors in beach resorts searching &ldquo;best steak near me&rdquo;. Captured via geo-tagged reels and multi-lingual menu search.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                Multi-Lingual (EN/DE/FR/IT)
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs text-[var(--accent-gold)] font-bold block mb-2">
                  Segment B
                </span>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-2">Expats &amp; Long-Stays</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  European retirees and remote workers seeking consistent quality. Converted via 28-day dry-aging story, Salsa Thursdays, and staff spotlights (Purity).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                28-Day Dry-Aged Cuts
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs text-[var(--accent-gold)] font-bold block mb-2">
                  Segment C
                </span>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-2">Kenyan Families</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Diani and Ukunda professionals and families. Motivated by authentic slow-roasted Nyama Choma, Sunday family dinners, and transparent KES pricing.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                Authentic Nyama Choma
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs text-[var(--accent-gold)] font-bold block mb-2">
                  Segment D
                </span>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-2">Nightlife Crowd</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Young professionals, dancers, and late diners. Converted via event hype (Salsa with Rutah, Karaoke with Kowa, DJ Ruzz) and 3 AM kitchen status.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs text-emerald-500 font-bold">
                Open Until 3:00 AM
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <span className="text-xs text-[var(--accent-gold)] font-bold block mb-2">
                  Segment E
                </span>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-2">Corporate &amp; Groups</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Diving schools, Nairobi corporate retreats, and tour groups. Built around group platters, seating coordinators, and zero-friction WhatsApp booking.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                Large Group Platters
              </div>
            </div>
          </div>

          {/* Video Content Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                CONTENT PILLAR 01
              </span>
              <h4 className="text-base font-bold text-[var(--text-core)] mb-2">
                Sizzle &amp; Sear: Food Porn Quality
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                High-definition reels of 28-day aged Angus T-Bones hitting the grill, caramelized char, garlic butter prawns, coastal fish, and hand-shaken Kenyan Dawa cocktails.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                CONTENT PILLAR 02
              </span>
              <h4 className="text-base font-bold text-[var(--text-core)] mb-2">
                Weekly Signature Event IP
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Dedicated hype and recap sequences for weekly events: Salsa Thursdays with dance instructor Rutah, Old School Fridays with DJ Ruzz, and Karaoke Saturdays with Kowa The Great.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                CONTENT PILLAR 03
              </span>
              <h4 className="text-base font-bold text-[var(--text-core)] mb-2">
                Hospitality Trust &amp; Staff Spotlights
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Spotlighting beloved front-of-house staff (Purity) and master grill chefs, turning transactions into emotional connections that drive returning tourist diners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. VERIFIED OMNICHANNEL FOOTPRINT MATRIX ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                Live Production Channels &amp; Client Assets
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] max-w-md">
              Direct public links to Sizzlers&apos; active digital channels established and managed by Goldfish Marketing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="https://www.sizzlerssteakhousediani.co.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">Web Flagship</span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">↗</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">sizzlerssteakhousediani.co.ke</h4>
                <p className="text-xs text-[var(--text-muted)]">Sub-1s mobile speed, dynamic hours sync, digital menu &amp; WhatsApp engine.</p>
              </div>
              <span className="text-xs text-[var(--accent-gold)] mt-4 block">Visit Live Website &rarr;</span>
            </a>

            <a
              href="https://share.google/Cgo4Oi5aYRHJUhrUy"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">Google Reviews</span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">↗</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">Google Maps CID &amp; Reviews</h4>
                <p className="text-xs text-[var(--text-muted)]">4.8 rating across 200+ verified customer reviews driven by in-venue QR accelerator.</p>
              </div>
              <span className="text-xs text-[var(--accent-gold)] mt-4 block">View Review Modal &rarr;</span>
            </a>

            <a
              href="https://www.instagram.com/sizzlerssteakhouseandpub/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-pink-500">Instagram</span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">↗</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">@sizzlerssteakhouseandpub</h4>
                <p className="text-xs text-[var(--text-muted)]">High-definition reels of steaks, seafood, cocktails, and Salsa night energy.</p>
              </div>
              <span className="text-xs text-[var(--accent-gold)] mt-4 block">Visit Instagram &rarr;</span>
            </a>

            <a
              href="https://www.tiktok.com/@sizzlerssteakhousediani"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--text-core)]">TikTok</span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">↗</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">@sizzlerssteakhousediani</h4>
                <p className="text-xs text-[var(--text-muted)]">Short-form video clips of grill sears, dance crowds, and coastal vibes.</p>
              </div>
              <span className="text-xs text-[var(--accent-gold)] mt-4 block">Visit TikTok &rarr;</span>
            </a>

            <a
              href="https://www.facebook.com/sizzlersteakhousediani"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-blue-500">Facebook</span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">↗</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">Sizzlers Steakhouse Diani</h4>
                <p className="text-xs text-[var(--text-muted)]">Weekly event announcements, DJ schedules, and expat community engagement.</p>
              </div>
              <span className="text-xs text-[var(--accent-gold)] mt-4 block">Visit Facebook &rarr;</span>
            </a>

            <a
              href="https://www.youtube.com/@sizzlerssteakhousediani"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-red-500">YouTube Shorts</span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">↗</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">@sizzlerssteakhousediani</h4>
                <p className="text-xs text-[var(--text-muted)]">YouTube Shorts indexing restaurant ambiance and culinary craftsmanship.</p>
              </div>
              <span className="text-xs text-[var(--accent-gold)] mt-4 block">Visit YouTube Channel &rarr;</span>
            </a>

            <a
              href="https://www.tripadvisor.com/Restaurant_Review-g775870-d10129219-Reviews-Sizzlers_Steak_House_Pub-Diani_Beach_Coast_Province.html"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">TripAdvisor</span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-gold)] transition-colors">↗</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">Ranked #18 of 83 Restaurants</h4>
                <p className="text-xs text-[var(--text-muted)]">4.8 rating rating attracting high-net-worth foreign holidaymakers.</p>
              </div>
              <span className="text-xs text-[var(--accent-gold)] mt-4 block">View TripAdvisor &rarr;</span>
            </a>

            <div className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">DevOps Pipeline</span>
                </div>
                <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">deploy.py Differential Deployer</h4>
                <p className="text-xs text-[var(--text-muted)]">Autonomous Python FTP deployer with size-hash verification for zero-downtime updates.</p>
              </div>
              <span className="text-xs text-emerald-500 font-bold mt-4 block">● Autonomous CI/CD</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 7. THE 6 ENGINEERING & TECHNICAL PILLARS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
              The 6 Engineering &amp; Growth Pillars
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
              How we engineered a lightweight, ultra-performant digital powerhouse capable of converting mobile tourists in under 60 seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Pillar 01 &bull; Direct FinTech
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  WhatsApp Booking Engine
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  In East Africa, clunky booking forms cause high drop-offs. We engineered an interactive 1&ndash;10 party selector, custom dynamic inputs for groups, segmented time picker (Morning 9&ndash;11 AM through After Midnight 12&ndash;2 AM), and dietary/steak-cut pre-order options.
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li>&bull; Auto-formats branded WhatsApp message</li>
                  <li>&bull; Fires directly to management (+254 718 690 195)</li>
                  <li>&bull; 100% direct booking with zero commission leakage</li>
                </ul>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Pillar 02 &bull; Timezone Logic
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Real-Time Status Engine
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  JavaScript engine synced to East Africa Time (UTC+3) calculating live operating status against their unique 9:00 AM &ndash; 3:00 AM hours. Dynamically toggles between a pulsing green &ldquo;Open Now &bull; Until 3:00 AM&rdquo; badge and an amber badge, eliminating diner hesitation.
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li>&bull; Eliminates late-night diner hesitation</li>
                  <li>&bull; Accurately handles midnight date transitions</li>
                  <li>&bull; Informs guests reservations remain open 24/7</li>
                </ul>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Pillar 03 &bull; Menu Architecture
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Instant Search Digital Menu
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Zero-lag, client-side searchable menu across 8 culinary categories (Sizzling Specials, Nyama Choma, Coastal Seafood, Bitings, Cocktails, Beers, Spirits, Desserts). Diners filter by typing; jump-scroll navigation bar enables instant category switching, with high-res offline PDF backup.
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li>&bull; Client-side instant filtering as diner types</li>
                  <li>&bull; Sticky category jump-scroll navigation</li>
                  <li>&bull; Dual delivery: Web app + offline PDF backup</li>
                </ul>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Pillar 04 &bull; Visual Identity
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Dark-Luxury Steakhouse System
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Engineered an upscale steakhouse aesthetic using deep charcoal foundations (#141414), rich ember crimson accents (#9C2A2A), warm gold highlights (#D4A017), and lush emerald conversion elements. Editorial typography pairing Playfair Display with modern Montserrat.
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li>&bull; High-contrast mobile readability</li>
                  <li>&bull; Event showcase hub for weekly nights</li>
                  <li>&bull; Prominent 4.8 rating Google Review trust badge</li>
                </ul>
              </div>
            </div>

            {/* Pillar 5 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Pillar 05 &bull; GEO &amp; Schema
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Local SEO &amp; Multi-Lingual GEO
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Rich JSON-LD structured data indexing Restaurant schema with exact geo-coordinates (-4.296366, 39.5825372), MenuItem schemas with KES pricing, Event schema for weekly Salsa/Karaoke nights, and multi-lingual hreflang (en, de, fr, it) targeting European tourists.
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li>&bull; Verified entity in ChatGPT &amp; Gemini AI</li>
                  <li>&bull; Tourist FAQ schema answering tuk-tuk landmarks</li>
                  <li>&bull; Clean Apache .htaccess canonicalization</li>
                </ul>
              </div>
            </div>

            {/* Pillar 6 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Pillar 06 &bull; DevOps &amp; Analytics
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  GA4 Pipeline &amp; Python Deployer
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Integrated GA4 event telemetry (G-FM29F5EBMR) measuring phone calls, WhatsApp bookings, form submits, and menu views. Engineered deploy.py, a custom Python FTP deployer performing size-hash checks on binary media to push code updates to production in seconds.
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                  <li>&bull; Granular event conversion instrumentation</li>
                  <li>&bull; Differential asset hashing for rapid deploys</li>
                  <li>&bull; Automated WebP conversion &amp; fetchpriority</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 8. BEFORE & AFTER TRANSFORMATION MATRIX ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
              Before Goldfish vs. Delivered Reality
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
              Empirical transformation across client operations, customer acquisition, and dining revenue.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--accent-gold)]">
                  <th className="p-4">Operational Domain</th>
                  <th className="p-4">Legacy Pre-Intervention State</th>
                  <th className="p-4">Goldfish Engineered Solution</th>
                  <th className="p-4">Verified Business Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-muted)]">
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Table Reservations</td>
                  <td className="p-4">0 online reservations/month from outdated site.</td>
                  <td className="p-4">Frictionless WhatsApp booking engine with party size, time slot, and cut selector.</td>
                  <td className="p-4 font-bold text-emerald-500">50+ confirmed direct table bookings.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Google Search Ranking</td>
                  <td className="p-4">Invisible on Google Local Pack; stagnant reviews.</td>
                  <td className="p-4">In-venue QR review accelerator + local SEO &amp; GEO schema architecture.</td>
                  <td className="p-4 font-bold text-emerald-500">#1 Local Pack rank &bull; 123 organic key events.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Menu Exploration</td>
                  <td className="p-4">Static, non-searchable, heavy mobile load.</td>
                  <td className="p-4">Client-side instant-search digital menu across 8 culinary categories.</td>
                  <td className="p-4 font-bold text-[var(--accent-gold)]">Sub-1s search speed &bull; 1m 12s avg session.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">In-Venue Dining Bridge</td>
                  <td className="p-4">No digital interaction; reviews rarely left.</td>
                  <td className="p-4">Physical table menus with 1-click Google Review QR code.</td>
                  <td className="p-4 font-bold text-emerald-500">4.8 rating rating across 200+ verified reviews.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Social Media Growth</td>
                  <td className="p-4">Irregular static photos, low engagement.</td>
                  <td className="p-4">90-Day multi-channel short-form video reels (Instagram, TikTok, YouTube Shorts, GBP).</td>
                  <td className="p-4 font-bold text-[var(--accent-gold)]">Packed weekly Salsa &amp; Karaoke event nights.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">AI Discoverability (GEO)</td>
                  <td className="p-4">Zero citations in AI engines.</td>
                  <td className="p-4">Restaurant, Menu, GeoCoordinates, and Event JSON-LD schema markup.</td>
                  <td className="p-4 font-bold text-emerald-500">Empirical ChatGPT AI-assistant sessions &amp; lead.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══ 9. EXECUTIVE CTA FOR RESTAURANT & HOSPITALITY BRANDS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
            Ready to turn your dining venue into a direct-booking powerhouse?
          </h2>
          <p className="text-sm text-[var(--text-muted)] font-light max-w-2xl mx-auto mb-8 leading-relaxed">
            Whether you manage an upscale coastal steakhouse, busy pub, boutique beachfront bistro, or resort restaurant in Kenya, Goldfish Marketing engineers zero-commission booking engines and review flywheels that drive real table revenue.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact?service=website" className="btn-primary text-xs py-3.5 px-8 shadow-sm w-full sm:w-auto text-center inline-flex items-center justify-center gap-2"><span>Discuss a custom restaurant ecosystem</span><svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg></Link>
            <a
              href={buildWhatsAppUrl("Hi Malack, I read the Sizzlers Steakhouse case study and would like to discuss our restaurant's digital booking and review ecosystem")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-3.5 px-8 w-full sm:w-auto text-center inline-flex items-center justify-center gap-2"
            >
              <span>Direct WhatsApp Advisory</span>
              <span>↗</span>
            </a>
          </div>

          <p className="text-xs text-[var(--text-muted)] mt-6">
            Based in Diani, Kwale County, serving hospitality brands across coastal Kenya with direct founder access.
          </p>
        </div>
      </section>

      <FooterCloser />
    </main>
  );
}

