export interface PublishedProjectMetric {
  value: string;
  label: string;
}

export interface PublishedProject {
  slug: string;
  name: string;
  sector: string;
  url: string;
  tagline?: string;
  description: string;
  context: string;
  evidence: string;
  tags?: readonly string[];
  metrics?: readonly PublishedProjectMetric[];
  isFlagship?: boolean;
}

export const PUBLISHED_PROJECTS: readonly PublishedProject[] = [
  {
    slug: 'diani-ocean-view-residences',
    name: 'Diani Ocean View Residences',
    sector: 'Luxury Beachfront Hospitality',
    url: 'https://dianioceanviewresidences.com/',
    tagline: 'Autonomous Luxury Hospitality Flagship, Direct-Booking FinTech & 90-Day Social Engine',
    description:
      'Complete end-to-end digital transformation for a premier Kenyan coastal estate: full-funnel market research, 4K master media shoot, 90-day social media strategy, bespoke PesaPal v3 direct booking, Beds24 two-way channel sync, in-villa PWA digital concierge, GA4 telemetry, and multimodal AI tax compliance.',
    context:
      'Prior to our engagement, the property relied completely on third-party OTAs (Airbnb, Booking.com), losing 15%–20% per stay in commissions while managing calendars across manual spreadsheets. Goldfish Marketing engineered an autonomous hospitality ecosystem with full brand identity, verified omnichannel search/social footprint, 4K media vault, and sub-second direct booking.',
    evidence:
      'Live in production at dianioceanviewresidences.com with integrated PesaPal v3 M-Pesa/Card rails, bi-directional Beds24 channel sync, GA4 analytics (G-TQPRDGQKZN), Google Business Profile geo-embed, in-villa QR concierge PWA, and active social media presence.',
    tags: [
      'Market Research',
      '4K Master Shoot',
      '90-Day Social Engine',
      'Direct FinTech',
      'Beds24 2-Way Sync',
      'GA4 Analytics',
      'In-Villa PWA',
      'KRA eTIMS AI',
    ],
    metrics: [
      { value: '15%–20%', label: 'OTA Booking Commission Avoided' },
      { value: '0%', label: 'Calendar Collisions (Beds24 Sync)' },
      { value: '90 Days', label: 'Evergreen 4K Media Runway' },
      { value: 'eTIMS-Ready', label: 'Structured KRA Invoice Workflow' },
    ],
    isFlagship: true,
  },
  {
    slug: 'sizzlers-steakhouse-diani',
    name: 'Sizzlers Steakhouse & Pub Diani',
    sector: 'Restaurant & Nightlife',
    url: 'https://www.sizzlerssteakhousediani.co.ke/',
    tagline: 'High-Converting Dining Flagship, WhatsApp Booking Engine & Local Google Review Flywheel',
    description:
      'Complete digital transformation for Diani Beach’s premier steakhouse and late-night venue: an ultra-fast web flagship, frictionless WhatsApp table booking engine, real-time operating hours sync (9 AM–3 AM), instant-search digital menu, in-venue Google Review acceleration, 90-day short-form video reels engine, and GA4 conversion telemetry.',
    context:
      'Prior to our engagement, Sizzlers relied on an outdated, slow legacy website that produced zero online reservations, had no conversion tracking, and left late-night diners guessing kitchen hours. Goldfish Marketing engineered an autonomous direct-booking ecosystem, eliminated third-party aggregator commissions, and created an in-venue review flywheel that propelled the venue to top search rankings across coastal Kenya.',
    evidence:
      'Live in production at sizzlerssteakhousediani.co.ke with GA4 telemetry (G-FM29F5EBMR). Client-confirmed records show 50+ WhatsApp table reservations over approximately four months; separate GA4 reporting recorded 123 Google organic key events (33.1% reported organic conversion rate over 6 months), 296 direct sessions, 204 total funnel events, and a verified 4.8/5-star rating across 200+ Google reviews.',
    tags: [
      'WhatsApp Booking Engine',
      'In-Venue Review Accelerator',
      '33.1% Organic Conv.',
      '50+ Direct Bookings',
      '90-Day Social Reels',
      'Instant Digital Menu',
      'GEO & Local Schema',
      'GA4 Telemetry',
    ],
    metrics: [
      { value: '50+', label: 'Client-Confirmed WhatsApp Reservations (~4 mo)' },
      { value: '33.1%', label: 'Google Organic Conv. Rate (6-mo GA4)' },
      { value: '4.8 / 5', label: 'Google Rating (200+ Reviews)' },
      { value: 'Sub-1s', label: 'Mobile Menu Load Speed' },
    ],
    isFlagship: true,
  },
  {
    slug: 'beakim-hospitality-group',
    name: 'Beakim Hospitality Group',
    sector: 'Multi-Property Hospitality & Enterprise PMS',
    url: 'https://www.beakimhospitalitygroup.co.ke/',
    tagline: 'Scaling Beakim Hospitality: 2-Column Direct Booking Command Center, 83-Guest Group Authority, Interactive SEO Portal & Next.js 14 Enterprise PMS',
    description:
      'Following the launch of Beakim’s 4-property digital flagship (65+ units across Diani Beach and Ukunda), Goldfish Marketing executed a 32-commit Phase 2 Expansion. We deployed an interactive 2-column reservation command center with real-time coastal breakfast (+KSh 1,000/day) and stay preference add-ons synced silently to their custom Next.js 14 Enterprise PMS. To capture corporate and convoy group travel, we launched "Diani Insights & Guest Stories" featuring the landmark 83-guest Fit Nation Kenya mega-retreat case study, 89+ EXIF geo-tagged WebP architectural photos with a 7-stage arrival arc, an Interactive Executive SEO Telemetry Portal (/seo-matrix), Pesapal IPN payment webhooks, and a 10/10 Clean Code automated unit test suite.',
    context:
      'Managed by Managing Directors Peter Gitahi & Terri Gitahi, Beakim operates 65+ accommodation units across 4 distinct properties (Beakim Beach Darad, Diani Darling Cottages, Tower Cottages, and Beakim Apartments). After unifying their properties, compressing 50MB+ raw media by >90%, and eliminating calendar collisions in Phase 1, Phase 2 transformed the platform into a complete conversion, editorial authority, and verifiable search telemetry ecosystem.',
    evidence:
      'Delivered across Phase 1 and Phase 2 (32 new engineering commits, 8,300+ additions, zero downtime): live production domain launch (www.beakimhospitalitygroup.co.ke) with verified GA4 (G-T5E3SNGQZC) and Google Search Console, 2-Column Reservation Command Center with 3,500ms AbortController CRM sync, 83-guest Fit Nation Kenya case study with 10 master photos, contractual SEO Target Matrix & live /seo-matrix inspector, 89+ EXIF GPS-tagged WebP images, Next.js 14 4-Role PMS with AES-256-CBC encrypted storage and Pesapal IPN webhook, and 10/10 zero-dependency node:assert unit test suites.',
    tags: [
      '4 Properties (65+ Units)',
      '2-Column Booking Command Ctr',
      '83-Guest Fit Nation Study',
      'Interactive SEO Portal (/seo-matrix)',
      '89+ EXIF Geo-Tagged WebP',
      'Next.js 14 4-Role PMS',
      'Pesapal IPN & Live CRM Sync',
      '10/10 Clean Code Tests',
    ],
    metrics: [
      { value: '65+ Units', label: '4 Unified Coastal Properties' },
      { value: '83+ Guests', label: 'Fit Nation Mega-Retreat Hosted' },
      { value: '89+ WebP', label: 'Geo-Tagged Photos (>90% Cut)' },
      { value: '10/10 Pass', label: 'Clean Code & 0% Collisions' },
    ],
    isFlagship: true,
  },
  {
    slug: 'holiday-illumination-las-vegas',
    name: 'Holiday Illumination LLC ("Highlights")',
    sector: 'Luxury Estate Contracting & Geo-Smart Field Dispatch CRM (Las Vegas, USA)',
    url: 'https://holiday-illumination.vercel.app',
    tagline: 'Next.js 16 Luxury Conversion Platform, 4-Quadrant LV Valley Dispatch CRM, Retell AI Voice Receptionist & 107-Test Suite',
    description:
      'For Las Vegas’s premier residential estate and commercial holiday lighting company (serving guard-gated communities in Summerlin and Henderson since 1998), Goldfish Marketing engineered a dual-platform Next.js 16 ecosystem: a luxury public conversion website and a private role-based Operations & Dispatch CRM. By replacing legacy static pages and manual scheduling with a ZIP-code quadrant routing engine, a Retell AI Voice Receptionist desk, 2-person bank deposit custody verification, and automated crew capacity locks, we eliminated 50-mile cross-valley driving bottlenecks and unified every touchpoint from initial estate walkthrough to January climate-vault storage.',
    context:
      'Operating from a permanent headquarters at 3030 Westwood Drive for 28+ seasons, Holiday Illumination LLC suffered from cross-valley routing bottlenecks between Summerlin and Henderson, peak-season October–December call overflow, dated digital perception, and fragmented field-to-office handshakes across estimators, warranty runners, and installation trucks.',
    evidence:
      'Engineered an interconnected Next.js 16 + React 19 + Supabase + Retell AI monorepo ecosystem comprising a Midnight Luxe 60-30-10 public conversion web app (interactive Day/Night slider, Haute Halloween spotlight, 20-question UHNW/Commercial persona FAQ, Geo-Smart 3-step intake wizard, Weibull hesitation concierge) and a private zero-indexed 5-role Operations & Dispatch CRM verified by 107 zero-dependency automated tests. Official domain cutover to www.holidayillumination.com scheduled upon registrar handoff.',
    tags: [
      'Next.js 16 & React 19',
      'Geo-Smart ZIP Routing',
      '5-Role Operations CRM',
      'Retell AI Receptionist',
      'Day/Night Estate Slider',
      '2-Person Bank Custody',
      'Weibull UX Telemetry',
      '107 Automated Tests',
    ],
    metrics: [
      { value: '4 Quadrants', label: 'Automated LV Valley ZIP Clustering' },
      { value: '5 Role Consoles', label: 'Custom Dark-Mode RBAC CRM Workspaces' },
      { value: '24/7 AI Voice', label: 'Retell AI Call Triage & Overflow' },
      { value: '107 Tests', label: 'Automated Code, Math & RBAC Suite' },
    ],
    isFlagship: true,
  },
  {
    slug: 'big-door-villas-diani',
    name: 'Big Door Villas by KJ',
    sector: 'Bespoke Gated Villa & Penthouse Hospitality',
    url: 'https://www.bigdoorvillas.co.ke/',
    tagline: 'Luxury 6-Suite Gated Estate Platform, 3-Step Multi-Room /reserve Engine, Verified Google Business Profile & 4-Channel Social Ecosystem',
    description:
      'Complete digital launch for Big Door Villas by KJ in Diani Beach: a quiet-luxury 6-suite gated estate website (featuring the 120m² Royal Penthouse photographic tour at /penthouse and full 12-guest estate buyouts), a custom 3-step /reserve engine with multi-room smart allocation and live dual-currency rate calculation, a verified Google Business Profile (-4.308, 39.569), 65 color-graded Geo-SEO WebP images, and a 4-channel social media ecosystem (Facebook, Instagram, TikTok, YouTube).',
    context:
      'Situated ~1km inland in Diani Beach, Big Door Villas by KJ needed to launch its flagship 120m² Royal Penthouse and 6-suite gated sanctuary without losing margins to third-party OTAs. Goldfish Marketing positioned the property as Diani’s 100% private gated garden-estate retreat with a 24/7 dedicated private chef, courtyard lap pool, and VIP Ukunda airport/shuttle transfers—solving inland-distance objections upfront.',
    evidence:
      'Delivered live production website (www.bigdoorvillas.co.ke) with Global CDN & 256-bit SSL, 3-step /reserve booking engine (party sizing, dual-month calendar, multi-room allocation, dual-currency sidebar, flight/dietary intake, instant folio reference & WhatsApp dispatch, Pesapal API-ready), verified Google Business Profile, GA4 + Google Search Console + Bing Webmaster + XML Image Sitemap, 65 Geo-SEO curated WebP images, and 4 branded social channels linked into the site footer.',
    tags: [
      '3-Step /reserve Engine',
      '6-Suite Buyout Logic',
      '120m² Royal Penthouse',
      'Dual-Currency Calc',
      'Google Business Profile',
      '4-Channel Social Setup',
      'GA4 + GSC + Image Sitemap',
      '65 Geo-SEO Images',
    ],
    metrics: [
      { value: '6 Suites / 12 Guests', label: 'Individual & Full-Estate Buyout Engine' },
      { value: '3-Step /reserve', label: 'Dual-Currency & Folio Allocation' },
      { value: 'Verified GBP', label: 'Diani Local Maps (-4.308, 39.569)' },
      { value: '4 Socials + 65 WebP', label: 'FB, IG, TikTok, YT & Geo-SEO Assets' },
    ],
    isFlagship: true,
  },
] as const;
