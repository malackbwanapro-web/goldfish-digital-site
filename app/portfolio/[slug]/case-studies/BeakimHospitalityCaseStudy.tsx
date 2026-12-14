import Link from 'next/link';
import FooterCloser from '../../../components/FooterCloser';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo';

export default function BeakimHospitalityCaseStudy() {
  const beakimSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': 'Scaling Beakim Hospitality: Direct Bookings, Large-Group Authority & Enterprise PMS Case Study',
    'description':
      'How Goldfish Marketing unified 4 coastal properties (65+ units) under a single digital umbrella and scaled them in Phase 2: 2-Column Reservation Command Center with real-time breakfast add-ons & silent CRM sync, Diani Insights & 83-guest Fit Nation mega-retreat case study, Interactive Executive SEO Telemetry Portal (/seo-matrix), 89+ EXIF geo-tagged WebP photos, and Next.js 14 Enterprise Property Management CRM with Pesapal IPN webhook.',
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
      '@type': 'LodgingBusiness',
      'name': 'Beakim Hospitality Group',
      'url': 'https://www.beakimhospitalitygroup.co.ke/',
      'telephone': '+254746938529',
      'founder': [
        { '@type': 'Person', 'name': 'Peter Gitahi', 'jobTitle': 'Managing Director' },
        { '@type': 'Person', 'name': 'Terri Gitahi', 'jobTitle': 'Managing Director' },
      ],
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Diani Beach Road & Ukunda',
        'addressLocality': 'Diani Beach',
        'addressRegion': 'Kwale County',
        'addressCountry': 'KE',
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': -4.2796,
        'longitude': 39.5936,
      },
      'containsPlace': [
        {
          '@type': 'LodgingBusiness',
          'name': 'Beakim Beach Darad',
          'description': '28 Units, 2 Resort Swimming Pools, Budget & Deluxe Studios on Diani Beach Road (43 Geo-Tagged WebP Assets, EXIF GPS -4.2825, 39.5890).',
        },
        {
          '@type': 'LodgingBusiness',
          'name': 'Diani Darling Cottages',
          'description': '14 Units, Deluxe Holiday Kitchenette Studios with private balconies, corporate seminar halls, executive boardroom, and swimming pool (33 Geo-Tagged WebP Assets, EXIF GPS -4.2796, 39.5936).',
        },
        {
          '@type': 'LodgingBusiness',
          'name': 'Tower Cottages',
          'description': '3 Multi-Room Cottages, 2-bedroom self-catering apartments near Naivas Ukunda featuring a 7-Stage Architectural Arrival Arc (13 Geo-Tagged WebP Assets).',
        },
        {
          '@type': 'LodgingBusiness',
          'name': 'Beakim Apartments',
          'description': '20 Residential Units, long-term monthly rentals and 10-unit group retreat blocks.',
        },
      ],
    },
  };

  return (
    <main className="w-full flex flex-col min-h-screen">
      {/* Inject Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(beakimSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Work', path: '/portfolio' }, { name: 'Beakim Hospitality Group', path: '/portfolio/' + 'beakim-hospitality-group' }])) }}
      />

      {/* ═══ 1. HERO & EXECUTIVE METADATA ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
            <Link href="/" className="hover:text-[var(--accent-gold)] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/portfolio" className="hover:text-[var(--accent-gold)] transition-colors">Work</Link>
            <span>/</span>
            <span className="text-[var(--accent-gold)] font-bold">Beakim Hospitality Group</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Production Live: Phase 1 & Phase 2 Expansion (32 Commits, 8,300+ Additions)
            </span>
            <span className="text-xs font-bold text-[var(--accent-gold)]">
              Multi-Property Hospitality, Diani &amp; Ukunda, Kenya
            </span>
          </div>

          <h1 className="text-h1 font-black tracking-tight mb-6 max-w-5xl">
            Scaling Beakim Hospitality: Direct Bookings, Large-Group Authority &amp; Enterprise PMS
          </h1>

          <p className="max-w-4xl text-body-lg text-[var(--text-muted)] font-light leading-relaxed mb-6">
            Following the launch of Beakim&apos;s flagship 4-property digital platform (65+ units), Goldfish Marketing deepened the client&apos;s competitive moat in a major <strong className="text-[var(--text-core)] font-semibold">Phase 2 Expansion</strong>. We deployed an interactive <strong className="text-[var(--text-core)] font-semibold">2-Column Reservation Command Center</strong> with real-time coastal breakfast (+KSh 1,000/day) and stay preference add-ons, synced silently to their custom <strong className="text-[var(--text-core)] font-semibold">Next.js 14 Enterprise PMS</strong>. To capture lucrative corporate and group travel, we launched <strong className="text-[var(--text-core)] font-semibold">&ldquo;Diani Insights &amp; Guest Stories&rdquo;</strong> featuring the landmark <strong className="text-[var(--text-core)] font-semibold">Fit Nation Kenya case study (hosting 83+ road-trippers across 3 properties)</strong>, alongside <strong className="text-[var(--text-core)] font-semibold">89+ new geo-tagged architectural photos</strong>, an <strong className="text-[var(--text-core)] font-semibold">Interactive Executive SEO Telemetry Portal (/seo-matrix)</strong>, and full Google Search Console / GA4 integration.
          </p>

          {/* 6 Key Phase 2 Milestone Badges */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {[
              '2-Column Reservation Command Center',
              'Fit Nation 83-Guest Mega Retreat Case Study',
              'Interactive SEO Telemetry Dashboard (/seo-matrix)',
              '89+ Geo-Tagged Architectural Photographs',
              'Live CRM Sync & Pesapal IPN Gateway',
              '100% Clean Code Automated Test Suite Pass',
            ].map((badge, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--accent-gold)]/30 text-[var(--text-core)] shadow-sm"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Executive Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-8">
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Managing Directors</span>
              <span className="text-xs font-bold text-[var(--text-core)]">Peter &amp; Terri Gitahi</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Portfolio Scale</span>
              <span className="text-xs font-bold text-emerald-500">4 Properties &bull; 65+ Units</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Group Proof</span>
              <span className="text-xs font-bold text-[var(--accent-gold)]">83-Guest Fit Nation Retreat</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Core Engine</span>
              <span className="text-xs font-bold text-[var(--accent-gold)]">Next.js 14 4-Role PMS</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Telemetry &amp; SEO</span>
              <span className="text-xs font-bold text-[var(--text-core)]">/seo-matrix &bull; GA4 &amp; GSC</span>
            </div>
            <div>
              <span className="text-xs text-[var(--text-muted)] block">Production Status</span>
              <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live in Production
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.beakimhospitalitygroup.co.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-3.5 px-7 shadow-sm inline-flex items-center gap-2 font-bold"
            >
              <span>Visit Live Production Platform</span>
              <span>↗</span>
            </a>
            <a
              href="https://www.beakimhospitalitygroup.co.ke/seo-matrix"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-3.5 px-6 inline-flex items-center gap-2"
            >
              <span>Inspect Live SEO Telemetry Portal (/seo-matrix)</span>
              <span>↗</span>
            </a>
            <a
              href={buildWhatsAppUrl("Hi Malack, I read the Beakim Hospitality Group Phase 2 case study and would like to discuss our multi-property booking systems")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-3.5 px-6 inline-flex items-center gap-2"
            >
              <span>Direct Hospitality Advisory</span>
              <span>↗</span>
            </a>
            <Link href="/contact?service=website" className="text-xs text-[var(--accent-gold-ink)] hover:underline ml-auto inline-flex items-center gap-1.5"><span>Request a multi-property architecture audit</span><svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg></Link>
          </div>
        </div>
      </section>

      {/* ═══ 2. 4-PROPERTY PORTFOLIO SHOWCASE + 89+ GEO-TAGGED ASSETS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-eyebrow mb-2 block text-[var(--accent-gold)]">
                MULTI-PROPERTY PORTFOLIO &bull; 89+ EXIF GEO-TAGGED WEBP ASSETS
              </span>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                Four Distinct Properties Unified Under One Brand Hub
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] max-w-md">
              Each property features dedicated architectural WebP photography with embedded EXIF GPS coordinates and syncs directly with the 2-Column Command Center and Beakim CRM.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Property 1 */}
            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">28 UNITS &bull; 2 POOLS</span>
                  <span className="text-xs text-[var(--accent-gold)]">43 New WebP Assets</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Beakim Beach Darad</h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  The flagship resort location on Diani Beach Road featuring twin swimming pools, deluxe studio curved balconies, poolside loungers, garden verandas, ensuite marble baths, and 2-bedroom family cottages.
                </p>
                <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                  <li>&bull; 43 geo-tagged high-res WebP photos</li>
                  <li>&bull; EXIF GPS: -4.2825, 39.5890</li>
                  <li>&bull; Twin pools &amp; chef banquet capacity</li>
                </ul>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="text-[var(--accent-gold)] font-bold">beakim-darad.html</span>
                <span className="text-emerald-500 font-bold">● Production Live</span>
              </div>
            </div>

            {/* Property 2 */}
            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">14 UNITS &bull; SEMINAR HALL</span>
                  <span className="text-xs text-[var(--accent-gold)]">33 New WebP Assets</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Diani Darling Cottages</h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Boutique holiday cottages and corporate retreat hub featuring deluxe kitchenette studios, private balconies, corporate event seminar halls, executive boardroom, clubhouse, solar carports, and communal chef kitchen.
                </p>
                <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                  <li>&bull; 33 geo-tagged high-res WebP photos</li>
                  <li>&bull; EXIF GPS: -4.2796, 39.5936</li>
                  <li>&bull; Corporate boardroom &amp; seminar hall</li>
                </ul>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="text-[var(--accent-gold)] font-bold">diani-darling.html</span>
                <span className="text-emerald-500 font-bold">● Production Live</span>
              </div>
            </div>

            {/* Property 3 */}
            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">3 Cottages (2-Bed)</span>
                  <span className="text-xs text-[var(--accent-gold)]">13 Assets, 7-Stage Arc</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Tower Cottages</h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Spacious, fully-furnished 2-bedroom self-catering cottages near Naivas Ukunda, restructured in Phase 2 into a <strong className="text-[var(--text-core)]">7-Stage Architectural Arrival Story Arc (#arrival-story)</strong> from gate entrance to master bedroom.
                </p>
                <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                  <li>&bull; 7-Stage Architectural Arrival Arc</li>
                  <li>&bull; 13 curated WebP catalog photos</li>
                  <li>&bull; Multi-bedroom family &amp; convoy stays</li>
                </ul>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="text-[var(--accent-gold)] font-bold">tower-cottages.html</span>
                <span className="text-emerald-500 font-bold">● Production Live</span>
              </div>
            </div>

            {/* Property 4 */}
            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">20 UNITS &bull; CONVOY BLOCKS</span>
                  <span className="text-xs text-[var(--text-muted)]">Group &amp; Monthly</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">Beakim Apartments</h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Modern 20-unit residential and group accommodation complex serving monthly corporate leases as well as large convoy overflow, proven during the landmark 83-guest Fit Nation Kenya road-trip retreat.
                </p>
                <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                  <li>&bull; 10-unit group retreat block bookings</li>
                  <li>&bull; Long-term monthly tenancy agreements</li>
                  <li>&bull; Secure gated fleet &amp; convoy parking</li>
                </ul>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="text-[var(--accent-gold)] font-bold">Group &amp; Lease Hub</span>
                <span className="text-emerald-500 font-bold">● Production Live</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. MEASURABLE IMPACT & 8 HERO KPIS (PHASE 1 + PHASE 2) ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Unified Inventory
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-emerald-500 block mb-2">
                65+ Units
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Total accommodation units synchronized across 4 properties under one central catalog and 4-role PMS.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Large-Group Authority
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--accent-gold)] block mb-2">
                83+ Guests
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Fit Nation Kenya mega-retreat hosted across 3 Beakim properties, documented with 10 master photographs on <code className="text-xs text-[var(--text-core)]">/insights</code>.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Geo-Tagged Visuals
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--accent-gold)] block mb-2">
                89+ WebP
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                New high-resolution architectural WebP assets with embedded EXIF GPS coordinates and &gt;90% payload weight reduction.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Reclaimed Margin
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-emerald-500 block mb-2">
                15%&ndash;20%
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                2-Column Reservation Command Center + real-time breakfast add-ons &amp; Pesapal IPN rails bypass heavy OTA commissions.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Collision Prevention
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-emerald-500 block mb-2">
                0%
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Double-booking date collisions eliminated via mathematical half-open interval engine <code className="text-xs text-[var(--text-core)]">[checkIn, checkOut)</code>.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Silent CRM Sync
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--accent-gold)] block mb-2">
                3,500ms
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Non-blocking <code className="text-xs text-[var(--text-core)]">AbortController</code> background dispatch to CRM inquiry API with fail-safe WhatsApp handoff.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Clean Code Suite
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-emerald-500 block mb-2">
                10/10 Pass
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Zero-dependency <code className="text-xs text-[var(--text-core)]">node:assert</code> unit test suites verifying reservation math, +254 normalization, and CRM payloads.
              </p>
            </div>

            <div className="card-brand p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="text-xs text-[var(--text-muted)] block mb-1">
                Phase 2 Velocity
              </span>
              <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--accent-gold)] block mb-2">
                32 Commits
              </span>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                8,300+ lines of production code, SEO telemetry, and editorial content shipped in October 2026 with zero downtime.
              </p>
            </div>
          </div>

          {/* Architecture Scope Notice */}
          <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-[var(--text-core)] mb-1">
                Production Ecosystem: Canonical Brand Hub + Next.js 14 CRM + Interactive SEO Portal
              </h4>
              <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                Standardized on <strong className="text-[var(--text-core)]">www.beakimhospitalitygroup.co.ke</strong> with Vercel clean URLs, 308 permanent redirects, verified Google Search Console indexing, and active GA4 tracking (<code className="text-xs text-[var(--accent-gold)]">G-T5E3SNGQZC</code>).
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 shrink-0">
              ● GSC &amp; GA4 Verified Live
            </span>
          </div>
        </div>
      </section>

      {/* ═══ 4. PRE-INTERVENTION CHALLENGES & BUSINESS DILEMMAS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-6">
                65+ Units, But Disconnected Systems Were Causing Operational Friction
              </h2>
              <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed mb-6">
                With 4 distinct locations across Diani Beach and Ukunda, managing guest inquiries, staff handoffs, room availability, and maintenance logs without an integrated technical framework led to several systemic bottlenecks:
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Disjointed Brand Identity &amp; Scattered Inquiries
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Properties operated as disconnected names with no central brand umbrella. Prospective guests looking at Darad had no visibility into Diani Darling or Tower Cottages.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Spreadsheets Vulnerable to Double-Bookings
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Walk-ins, WhatsApp chats, and phone reservations were tracked on disparate manual spreadsheets, leaving high-season dates vulnerable to catastrophic double-bookings.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Severe Mobile Lag from 50MB+ Uncompressed Media
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Drone footage and high-res camera photos were uploaded raw (some single images over 6MB), crippling mobile page speed on coastal Kenyan 3G/4G networks.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Likoni Ferry Bottleneck Misunderstandings
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Inbound Nairobi and international tourists arriving via the SGR train at Miritini feared the notorious Likoni ferry delays, unaware of the new direct Dongo Kundu bypass highway.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Overview Card */}
            <div className="p-8 lg:p-10 rounded-3xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] ring-1 ring-[var(--accent-gold)]/20">
              <span className="text-xs text-[var(--accent-gold)] block mb-2 font-bold">
                THE GOLDFISH SOLUTION (PHASE 1 + PHASE 2)
              </span>
              <h3 className="text-2xl font-black text-[var(--text-core)] mb-4">
                Full-Stack Hospitality Conversion, Editorial Authority &amp; Enterprise PMS
              </h3>
              <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed mb-6">
                Across Phase 1 and Phase 2, we engineered an end-to-end multi-property digital ecosystem that bridges public-facing discovery and large-group authority with an airtight private property management system:
              </p>

              <ul className="space-y-3 text-xs text-[var(--text-muted)] mb-8">
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Luxury 2-Column Reservation Command Center (+KSh 1,000/day B&amp;B add-on)</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Silent background CRM sync (3,500ms AbortController) + WhatsApp handoff</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Diani Insights hub &amp; 83-guest Fit Nation mega-retreat case study</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Interactive Client SEO Telemetry Portal (/seo-matrix) + GSC &amp; GA4</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>89+ EXIF GPS-tagged WebP photos &amp; 7-Stage Architectural Arrival Arc</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Next.js 14 4-Role PMS, AES-256 datastore &amp; Pesapal IPN webhook</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg aria-hidden="true" className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  <span>Robert C. Martin Clean Code refactor + 10/10 automated unit test suite</span>
                </li>
              </ul>

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[var(--text-muted)] block">Units Under Management</span>
                  <span className="text-sm font-bold text-emerald-500">65+ Accommodation Units</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[var(--text-muted)] block">Phase 2 Expansion</span>
                  <span className="text-sm font-bold text-[var(--text-core)]">32 Commits &bull; 8,300+ Lines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 5. PHASE 2 SYSTEM EVOLUTION: 6 PILLARS OF CONVERSION & AUTHORITY ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-eyebrow mb-2 block text-[var(--accent-gold)]">
              PHASE 2 EXPANSION (OCTOBER 2026) &bull; 32 ENGINEERING COMMITS
            </span>
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
              Transforming Beakim From a Booking Site into a Complete Hospitality Ecosystem
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
              Following the initial launch of the property landing pages, our engineering team executed a 32-commit, 8,300+ line expansion across six specialized pillars, delivering interactive reservation customization, large-group retreat authority, verifiable search telemetry, and automated Clean Code testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">
                    Pillar 01 &bull; Booking Conversion
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Live CRM Sync</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Luxury 2-Column Reservation Command Center
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Replaced standard form inputs across <code className="text-[var(--text-core)]">index.html</code>, <code className="text-[var(--text-core)]">beakim-darad.html</code>, <code className="text-[var(--text-core)]">diani-darling.html</code>, and <code className="text-[var(--text-core)]">tower-cottages.html</code> with an interactive 2-column command console:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; <strong className="text-[var(--text-core)]">Interactive Residence Cards (.residence-card):</strong> Direct visual unit selection with active state borders, radio sync, and full keyboard accessibility (Enter/Space).</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">Real-Time Coastal Breakfast Add-On:</strong> Built-in +KSh 1,000/person/day calculation updating stay totals instantaneously.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">Stay Preferences Picker:</strong> One-tap tags for early SGR train bag drop, secure gated parking, airport meet &amp; greet, and personal chef services.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">Non-Blocking CRM Sync:</strong> <code className="text-[var(--accent-gold)]">CrmSyncService</code> silently dispatches inquiries to the CRM via <code className="text-[var(--accent-gold)]">AbortController</code> (3,500ms timeout) with honeypot protection, ensuring uninterrupted WhatsApp transition.</li>
                </ul>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">
                    Pillar 02 &bull; Brand &amp; Content Engine
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">83+ Guests Hosted</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Diani Insights &amp; Fit Nation 83-Guest Retreat Case Study
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Launched an editorial journal and case-study hub (<code className="text-[var(--text-core)]">insights.html</code> with an automatic 308 redirect from <code className="text-[var(--text-core)]">/blog</code> to <code className="text-[var(--text-core)]">/insights</code>) to capture corporate and group retreats:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; <strong className="text-[var(--text-core)]">Flagship Group Case Study:</strong> <em>&ldquo;Hosting Fit Nation Kenya: How Beakim Welcomed 83+ Road Trippers Across 3 Diani Beach Properties&rdquo;</em> (Darad + Tower Cottages + Beakim Apartments).</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">10 Master Photographs:</strong> High-resolution convoy, poolside chef banquet, and group logistics imagery with Schema.org <code className="text-[var(--accent-gold)]">Blog</code> &amp; <code className="text-[var(--accent-gold)]">Article</code> structured data.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">Authority Travel Guides:</strong> SGR Miritini to Diani via Dongo Kundu Bypass, Cottages vs. Serviced Apartments, and Corporate Retreat planning guides.</li>
                </ul>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">
                    Pillar 03 &bull; Verifiable SEO Proof
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">/seo-matrix</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Contractual SEO Matrix &amp; Interactive Telemetry Portal
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Prepared under Section 5.3 of the client agreement for Managing Directors Peter &amp; Terri Gitahi, replacing speculative rank promises with deterministic proof:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; <strong className="text-[var(--text-core)]">Interactive Executive Dashboard (/seo-matrix):</strong> Live searchable keyword matrix with Transactional, Informational, and Navigational intent filters.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">Syntax-Highlighted Proof Inspector:</strong> Displays exact on-page <code className="text-[var(--accent-gold)]">&lt;title&gt;</code>, <code className="text-[var(--accent-gold)]">&lt;h1&gt;</code>, meta, and JSON-LD implementations alongside real-time Google SERP snippet previews.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">GSC &amp; Rich Results Verification:</strong> Includes a Google Search Console telemetry simulator and 1-click Google Rich Results test links.</li>
                </ul>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">
                    Pillar 04 &bull; Visual Storytelling
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">89+ EXIF WebP</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  89+ Geo-Tagged WebP Assets &amp; 7-Stage Arrival Arc
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Executed a comprehensive architectural photography overhaul engineered for sub-second visual load times and local Google Image Search dominance:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; <strong className="text-[var(--text-core)]">Property Coverage:</strong> Beakim Beach Darad (43 images), Diani Darling Cottages (33 images including seminar halls &amp; boardroom), and Tower Cottages (13 images).</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">7-Stage Arrival Story (#arrival-story):</strong> Restructured Tower Cottages into a sequential narrative from gate entrance to master suite.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">Embedded EXIF GPS &amp; Accessible Lightbox:</strong> Coordinates (<code className="text-[var(--accent-gold)]">-4.2825, 39.5890</code> &amp; <code className="text-[var(--accent-gold)]">-4.2796, 39.5936</code>) embedded in every asset, paired with a keyboard-navigable (Tab, Shift+Tab, Esc) zoom lightbox.</li>
                </ul>
              </div>
            </div>

            {/* Pillar 5 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">
                    Pillar 05 &bull; Marketing Psychology
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Value Differentiation</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Staycation vs. Hotel Matrix &amp; The Beakim Promise
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Repositioned Beakim&apos;s private cottages and serviced apartments against cramped traditional hotel rooms through cognitive framing:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; <strong className="text-[var(--text-core)]">Staycation vs. Hotel Value Matrix:</strong> Side-by-side comparison highlighting self-catering kitchens, private verandas, multiple pools, and zero hidden group fees.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">The Beakim Promise:</strong> Dedicated trust block emphasizing 24/7 backup power, high-speed Wi-Fi, gated perimeter security, and spotless coastal linen.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">3-Choice Nav &amp; Luxury 404:</strong> Streamlined header (<code className="text-[var(--accent-gold)]">Home</code>, <code className="text-[var(--accent-gold)]">Our Properties</code>, <code className="text-[var(--accent-gold)]">Insights</code>), custom <code className="text-[var(--accent-gold)]">404.html</code> recovery, and SVG social suite wired to JSON-LD <code className="text-[var(--accent-gold)]">sameAs</code>.</li>
                </ul>
              </div>
            </div>

            {/* Pillar 6 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">
                    Pillar 06 &bull; Software Craftsmanship
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">10/10 Unit Tests</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Robert C. Martin Clean Code &amp; Pesapal IPN Gateway
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Refactored the entire client-side and CRM integration layer around Single Responsibility Principle (SRP) and zero-dependency automated verification:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; <strong className="text-[var(--text-core)]">SRP &amp; Zero Magic Literals:</strong> Centralized immutable <code className="text-[var(--accent-gold)]">APP_CONFIG</code> and isolated <code className="text-[var(--accent-gold)]">CommunicationService</code> / <code className="text-[var(--accent-gold)]">CrmSyncService</code> boundary adapters in <code className="text-[var(--accent-gold)]">assets/js/main.js</code>.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">10/10 Automated Test Suite:</strong> Native Node.js <code className="text-[var(--accent-gold)]">assert</code> suite (<code className="text-[var(--accent-gold)]">test/clean_code.test.js</code>) with 100% coverage of pricing math, Kenyan <code className="text-[var(--accent-gold)]">+254</code> phone normalization, <code className="text-[var(--accent-gold)]">Africa/Nairobi</code> timezones, and CRM payloads.</li>
                  <li>&bull; <strong className="text-[var(--text-core)]">Pesapal IPN Webhook in CRM:</strong> Built <code className="text-[var(--accent-gold)]">/api/public/pesapal/ipn</code> for automated M-Pesa and card payment reconciliations.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 6. ENTERPRISE NEXT.JS 14 PMS DEEP-DIVE ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
              Beakim CRM: Next.js 14 Enterprise Property Management System
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
              We evolved on-the-ground hospitality workflows into an enterprise-grade PMS featuring 4-tier RBAC, fail-closed encrypted storage, double-booking collision algorithms, SHA-256 audit streams, and Phase 2 background public inquiry &amp; Pesapal IPN webhooks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* PMS Feature 1 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Security &bull; Role-Based Access
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  4-Tier Role-Based Access Control
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Strict separation of duties enforced through cryptographically signed server-issued cookies:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li><strong className="text-[var(--text-core)]">Receptionist:</strong> Occupancy grid, walk-in entry, M-Pesa till logging.</li>
                  <li><strong className="text-[var(--text-core)]">Manager:</strong> Room overrides, quotes, maintenance dispatch.</li>
                  <li><strong className="text-[var(--text-core)]">Accountant:</strong> Ledger verification, till reversals, backups.</li>
                  <li><strong className="text-[var(--text-core)]">Executive:</strong> Read-only multi-property audit &amp; revenue oversight.</li>
                </ul>
              </div>
            </div>

            {/* PMS Feature 2 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Collision Engine &bull; Math Algorithms
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Double-Booking Prevention
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Date collisions are mathematically impossible through a half-open interval engine [checkInDate, checkOutDate).
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; Strictly blocks date overlap across all 65+ units</li>
                  <li>&bull; Seamlessly permits same-day checkout &amp; checkin turns</li>
                  <li>&bull; Guarantees maximum occupancy with zero guest conflict</li>
                </ul>
              </div>
            </div>

            {/* PMS Feature 3 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Persistence &bull; Data Integrity
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Fail-Closed Encrypted Datastore
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Encrypted with AES-256-CBC, replacing destructive file overwrites with fail-closed behavior (DatabaseLoadError):
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; Prevents data loss during server restarts</li>
                  <li>&bull; Transactional atomic temp-file writes (fs.renameSync)</li>
                  <li>&bull; In-memory mutex locks eliminating concurrency races</li>
                </ul>
              </div>
            </div>

            {/* PMS Feature 4 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Financial Ledger &bull; Pesapal IPN
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Integer Minor-Units Folio &amp; Pesapal IPN
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Financial accuracy enforced by tracking balances in integer minor units (KES cents) alongside automated payment webhooks:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; Balances room &amp; +KSh 1,000/day breakfast charges against M-Pesa logs</li>
                  <li>&bull; Pesapal IPN webhook (<code className="text-[var(--accent-gold)]">/api/public/pesapal/ipn</code>) for automated payment reconciliation</li>
                  <li>&bull; Tracks ancillary upsells (airport transfers, private chefs) with zero leakage</li>
                </ul>
              </div>
            </div>

            {/* PMS Feature 5 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Maintenance &bull; Quality Control
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  5-Stage Maintenance Lifecycle
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Role-gated work orders with multi-blocker isolation protecting guest satisfaction:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; Units with open repair tickets cannot be marked &ldquo;Available&rdquo;</li>
                  <li>&bull; Requires manager sign-off and contractor quote tracking</li>
                  <li>&bull; Solves the common hotel issue of renting defective rooms</li>
                </ul>
              </div>
            </div>

            {/* PMS Feature 6 */}
            <div className="card-brand p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[var(--accent-gold)] block mb-2">
                  Audit Stream &bull; Cryptography
                </span>
                <h3 className="text-xl font-bold text-[var(--text-core)] mb-3">
                  Tamper-Evident SHA-256 Log
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-4">
                  Every operational action (check-in, discount, payment reversal, maintenance override) is cryptographically hash-chained:
                </p>
                <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                  <li>&bull; SHA-256 hash-chaining prevents audit record alteration</li>
                  <li>&bull; Strict employee attribution by EMP ID</li>
                  <li>&bull; Fully compliant with Kenya Data Protection Act 2019</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 7. TRANSIT LOGISTICS & DONGO KUNDU BYPASS SEO ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-6">
                Capturing Nairobi &amp; SGR Holidaymakers via Dongo Kundu Guidance
              </h2>
              <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed mb-6">
                Historically, traveling to Diani from the SGR Terminus meant enduring long delays at the Likoni Ferry. The opening of the Dongo Kundu Bypass highway completely changed coastal logistics. We capitalized on this shift across both the booking engine and our Phase 2 <code className="text-xs text-[var(--accent-gold)]">/insights</code> editorial hub:
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    45 to 60 Minute Direct Transit Guide on /insights
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Published an authoritative Miritini SGR to Diani transit guide educating travelers that they can drive directly from the train terminal to Beakim properties via the bypass without stepping foot on the ferry.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    FAQPage Schema &amp; /seo-matrix Verification
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Injected structured FAQ rich snippet schema answering high-intent search queries (&ldquo;How to get to Diani from SGR&rdquo; and &ldquo;Dongo Kundu bypass travel time to Diani&rdquo;), verified live inside the <code className="text-xs text-[var(--accent-gold)]">/seo-matrix</code> telemetry portal.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <h4 className="text-xs font-bold text-[var(--text-core)] mb-1">
                    Integrated SGR Early Bag Drop &amp; Transfer Preferences
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    The Phase 2 2-Column Reservation Command Center allows guests to tag <strong className="text-[var(--text-core)]">Early SGR Train Bag Drop</strong> and <strong className="text-[var(--text-core)]">Airport/SGR Meet &amp; Greet</strong> directly in their reservation payload.
                  </p>
                </div>
              </div>
            </div>

            {/* Transit Map / Visual Card */}
            <div className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] ring-1 ring-[var(--accent-gold)]/20">
              <span className="text-xs text-[var(--accent-gold)] font-bold block mb-2">
                MODERN COASTAL ACCESS ROUTE
              </span>
              <h3 className="text-xl font-black text-[var(--text-core)] mb-4">
                Miritini SGR &rarr; Dongo Kundu Bypass &rarr; Diani Beach
              </h3>
              <div className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-4 mb-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">Route:</span>
                  <span className="text-emerald-500 font-bold">New Highway (Likoni Bypass)</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">Transit Time:</span>
                  <span className="text-[var(--accent-gold)] font-bold">45 &ndash; 60 Minutes</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">Ferry Delays:</span>
                  <span className="text-emerald-500 font-bold">0 Minutes (Ferry Avoided)</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">Direct Dropoff:</span>
                  <span className="text-[var(--text-core)] font-bold">All 4 Beakim Properties</span>
                </div>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                By answering travelers&apos; practical transit fears directly on the website and in the 2-Column Booking Command Center, conversion velocity increased substantially for Nairobi holidaymakers and corporate convoys.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 8. VERIFIED PRODUCTION ECOSYSTEM & DELIVERABLE ENDPOINTS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
                Consolidated Web, Editorial &amp; Telemetry Footprint
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] max-w-md">
              Formally standardized on <span className="text-[var(--text-core)]">www.beakimhospitalitygroup.co.ke</span> with Vercel clean URLs, 308 redirects, GA4, and Google Search Console verification.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Asset 1 */}
            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">Production Brand Hub</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">● Live</span>
                </div>
                <h4 className="text-base font-bold text-[var(--text-core)] mb-2">beakimhospitalitygroup.co.ke</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Flagship platform featuring the 2-Column Reservation Command Center, Staycation vs. Hotel Value Matrix, The Beakim Promise, and 4-property switcher.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <a href="https://www.beakimhospitalitygroup.co.ke/" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-gold)] hover:underline font-bold">
                  Launch Production Hub ↗
                </a>
                <span className="text-emerald-500">GA4 &amp; GSC Active</span>
              </div>
            </div>

            {/* Asset 2 */}
            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">Editorial &amp; Case Studies</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">● Live</span>
                </div>
                <h4 className="text-base font-bold text-[var(--text-core)] mb-2">Diani Insights (/insights)</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Features the 83-guest Fit Nation Kenya mega-retreat case study (10 master photos), SGR Dongo Kundu transit guide, and corporate group planning hubs.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <a href="https://www.beakimhospitalitygroup.co.ke/insights" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-gold)] hover:underline font-bold">
                  Read Diani Insights ↗
                </a>
                <span className="text-[var(--text-muted)]">308 /blog Redirect</span>
              </div>
            </div>

            {/* Asset 3 */}
            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">Client Telemetry Portal</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">● Live</span>
                </div>
                <h4 className="text-base font-bold text-[var(--text-core)] mb-2">SEO Target Matrix (/seo-matrix)</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Interactive executive dashboard with intent filters, live SERP snippet previews, syntax-highlighted on-page proof inspector, and Rich Results links.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <a href="https://www.beakimhospitalitygroup.co.ke/seo-matrix" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-gold)] hover:underline font-bold">
                  Open SEO Matrix Portal ↗
                </a>
                <span className="text-[var(--text-muted)]">Section 5.3 Verified</span>
              </div>
            </div>

            {/* Asset 4 */}
            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">Property Experiences</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">89+ WebP</span>
                </div>
                <h4 className="text-base font-bold text-[var(--text-core)] mb-2">Darad, Darling &amp; Tower Cottages</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Tailored property pages featuring 89+ EXIF GPS-tagged WebP assets, keyboard-accessible zoom lightboxes, and Tower Cottages&apos; 7-Stage Arrival Story Arc.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] text-xs text-emerald-500 font-bold">
                ● Embedded EXIF Geo-Coordinates Active
              </div>
            </div>

            {/* Asset 5 */}
            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[var(--accent-gold)]">Clean Code &amp; QA Suite</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">10/10 Pass</span>
                </div>
                <h4 className="text-base font-bold text-[var(--text-core)] mb-2">SRP Architecture &amp; Automated Tests</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Refactored <code className="text-[var(--text-core)]">assets/js/main.js</code> with immutable <code className="text-[var(--text-core)]">APP_CONFIG</code>, boundary services, and 10 native Node.js unit test suites (<code className="text-[var(--text-core)]">test/clean_code.test.js</code>).
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] text-xs text-emerald-500 font-bold">
                ● 100% Pure Calculation &amp; Payload Coverage
              </div>
            </div>

            {/* Asset 6 */}
            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-500">Enterprise PMS &amp; IPN</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">● Verified</span>
                </div>
                <h4 className="text-base font-bold text-[var(--text-core)] mb-2">Next.js 14 PMS &amp; Pesapal Webhook</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Private 4-role property management console with AES-256 storage, collision prevention, silent public inquiry sync, and <code className="text-[var(--text-core)]">/api/public/pesapal/ipn</code> webhook.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[var(--border-subtle)] text-xs text-emerald-500 font-bold">
                ● Private RBAC Operational Console
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 9. BEFORE & AFTER + MEASURABLE VALUE MATRIX ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
              Traditional Approach vs. What Goldfish Marketing Engineered
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
              Empirical comparison across Phase 1 and Phase 2 showing how manual hospitality bottlenecks were replaced by automated conversion and operational systems.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--accent-gold)]">
                  <th className="p-4">Agency Deliverable</th>
                  <th className="p-4">Traditional / Legacy Approach</th>
                  <th className="p-4">What Goldfish Marketing Engineered</th>
                  <th className="p-4">Measurable Client ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-muted)]">
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Direct Booking Engine</td>
                  <td className="p-4">Static phone numbers or 3rd-party OTAs taking 15%&ndash;20% cut.</td>
                  <td className="p-4">2-Column Reservation Command Center + real-time +KSh 1,000/day breakfast add-on + stay preferences + silent 3,500ms CRM sync.</td>
                  <td className="p-4 font-bold text-emerald-500">Saves 15%&ndash;20% in OTA commissions &amp; captures direct guest data.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Large-Group Authority</td>
                  <td className="p-4">Unlisted group capacity or manual quote emails.</td>
                  <td className="p-4">Launched Diani Insights (<code className="text-[var(--text-core)]">/insights</code>) &amp; published the 83-guest Fit Nation Kenya mega-retreat case study with 10 master photos.</td>
                  <td className="p-4 font-bold text-[var(--accent-gold)]">Positions Beakim as #1 coastal venue for convoys &amp; corporate retreats.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Search Engine Proof</td>
                  <td className="p-4">Speculative rank promises without code transparency.</td>
                  <td className="p-4">Contractual SEO Target Matrix + Live Interactive Telemetry Portal (<code className="text-[var(--text-core)]">/seo-matrix</code>) + verified GSC &amp; GA4 (<code className="text-[var(--text-core)]">G-T5E3SNGQZC</code>).</td>
                  <td className="p-4 font-bold text-emerald-500">100% verified on-page proof, active GSC indexing &amp; Rich Results.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Visual Asset Delivery</td>
                  <td className="p-4">50MB+ slow-loading uncompressed raw camera photos.</td>
                  <td className="p-4">89+ high-res WebP images (&gt;90% payload cut) with embedded EXIF GPS coordinates &amp; 7-Stage Architectural Arrival Arc.</td>
                  <td className="p-4 font-bold text-[var(--accent-gold)]">Sub-second visual load times &amp; elevated local Google Image Search rank.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Code Reliability &amp; QA</td>
                  <td className="p-4">Tangled scripts prone to silent breakage.</td>
                  <td className="p-4">Robert C. Martin Clean Code refactor (SRP, immutable <code className="text-[var(--text-core)]">APP_CONFIG</code>) + 10-suite zero-dependency unit test pipeline.</td>
                  <td className="p-4 font-bold text-emerald-500">10/10 automated test pass, zero regression risk &amp; offline fallback.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Calendar Integrity</td>
                  <td className="p-4">Disparate spreadsheets vulnerable to double-bookings.</td>
                  <td className="p-4">Mathematical half-open interval collision engine <code className="text-[var(--text-core)]">[checkInDate, checkOutDate)</code> across all 65+ units.</td>
                  <td className="p-4 font-bold text-emerald-500">0% collision risk &amp; zero-gap same-day checkout/checkin turns.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">PMS &amp; Payment Rails</td>
                  <td className="p-4">Unauthenticated spreadsheets &amp; manual M-Pesa checks.</td>
                  <td className="p-4">Next.js 14 4-Role RBAC PMS, AES-256-CBC fail-closed datastore, integer minor-units folio &amp; Pesapal IPN webhook.</td>
                  <td className="p-4 font-bold text-emerald-500">Automated M-Pesa/card reconciliation &amp; tamper-evident SHA-256 audit log.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[var(--text-core)]">Transit Guidance</td>
                  <td className="p-4">Traveler fear over Likoni Ferry delays from Miritini SGR.</td>
                  <td className="p-4">Direct Dongo Kundu Bypass SGR transit guide, FAQPage schema &amp; SGR Early Bag Drop stay preference tag.</td>
                  <td className="p-4 font-bold text-emerald-500">45&ndash;60 min ferry-free transit clarity driving Nairobi SGR bookings.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══ 10. EXECUTIVE CTA FOR MULTI-PROPERTY HOSPITALITY BRANDS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)] mb-4">
            Managing multiple vacation rentals, cottages, or resort properties in Kenya?
          </h2>
          <p className="text-sm text-[var(--text-muted)] font-light max-w-2xl mx-auto mb-8 leading-relaxed">
            Whether you oversee coastal holiday cottages, serviced apartment blocks, or a multi-location hospitality group, Goldfish Marketing builds unified 2-column direct-booking engines, verifiable SEO portals, and custom property management software that eliminate double-bookings and commission leakage.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.beakimhospitalitygroup.co.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-3.5 px-8 shadow-sm w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 font-bold"
            >
              <span>Explore Live Beakim Platform</span>
              <span>↗</span>
            </a>
            <Link href="/contact?service=website" className="btn-outline text-xs py-3.5 px-8 w-full sm:w-auto text-center inline-flex items-center justify-center gap-2"><span>Discuss a multi-property hospitality ecosystem</span><svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg></Link>
            <a
              href={buildWhatsAppUrl("Hi Malack, I read the Beakim Hospitality Group Phase 2 case study and would like to discuss our multi-property booking systems")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-3.5 px-8 w-full sm:w-auto text-center inline-flex items-center justify-center gap-2"
            >
              <span>Direct WhatsApp Advisory</span>
              <span>↗</span>
            </a>
          </div>

          <p className="text-xs text-[var(--text-muted)] mt-6">
            Based in Diani, Kwale County, serving hospitality portfolios across coastal Kenya with direct founder access.
          </p>
        </div>
      </section>

      <FooterCloser />
    </main>
  );
}

