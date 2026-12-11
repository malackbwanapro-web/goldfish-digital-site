import type { Metadata } from 'next';
import Link from 'next/link';
import FooterCloser from '../components/FooterCloser';
import { SITE_CONFIG } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: {
    absolute: 'Malack Bwana & Goldfish Marketing | Web, SEO & AI Kenya',
  },
  description:
    'Meet Malack Bwana, founder of Goldfish Marketing in Diani Beach. We build high-converting websites, local SEO & WhatsApp AI systems for Kenyan SMEs.',
  alternates: { canonical: 'https://www.goldfishmarketing.co.ke/about' },
  openGraph: {
    title: 'Malack Bwana & Goldfish Marketing | Web, SEO & AI Kenya',
    description:
      'Meet Malack Bwana, founder of Goldfish Marketing in Diani Beach. We build high-converting websites, local SEO & WhatsApp AI systems for Kenyan SMEs.',
    url: 'https://www.goldfishmarketing.co.ke/about',
    locale: 'en_KE',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Malack Bwana - Goldfish Marketing Diani Beach' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Malack Bwana & Goldfish Marketing | Web, SEO & AI Kenya',
    description:
      'Meet Malack Bwana, founder of Goldfish Marketing in Diani Beach. We build high-converting websites, local SEO & WhatsApp AI systems for Kenyan SMEs.',
    images: ['/og-image.png'],
  },
};

const values = [
  {
    icon: (
      <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Results Over Promises',
    desc: 'We measure ourselves by what actually moves for your business: direct bookings, qualified leads, and operational hours saved, not vanity impressions.',
  },
  {
    icon: (
      <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    title: 'Radical Transparency',
    desc: 'You always know what we are doing, why we are doing it, and what it costs. Full access to code repositories, ad dashboards, and analytics.',
  },
  {
    icon: (
      <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Sub-Second Speed to Value',
    desc: 'We move fast. Most SME clients see measurable performance gains and operational time reclaimed within the first 30 days of deployment.',
  },
  {
    icon: (
      <svg aria-hidden="true" className="w-6 h-6 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Local Soul, Global Engineering',
    desc: 'Engineered in Diani Beach. Built on global cloud standards that rival tech firms in London, Berlin, or Silicon Valley, with deep Kenyan market fluency.',
  },
];

interface TeamMember {
  name: string;
  role: string;
  discipline: string;
  tag: string;
  initials: string;
  bio: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Astram Singh',
    role: 'Cyber Security Specialist',
    discipline: 'Threat Defense & System Integrity',
    tag: 'SECURITY',
    initials: 'AS',
    bio: 'Specializes in application security, encrypted API gateways, vulnerability assessments, and proactive defense to safeguard client infrastructure.',
  },
  {
    name: 'Saul Chamberlain',
    role: 'Senior Developer',
    discipline: 'Full-Stack Architecture & APIs',
    tag: 'ENGINEERING',
    initials: 'SC',
    bio: 'Engineers custom Next.js web applications, complex booking engines, and robust API integrations designed for sub-second speed and uptime.',
  },
  {
    name: 'Gregory Bwire',
    role: 'Junior Developer',
    discipline: 'Frontend & UI Performance',
    tag: 'INTERFACE',
    initials: 'GB',
    bio: 'Specializes in responsive mobile-first UI components, cross-browser compatibility, and optimizing assets for smooth experiences across devices.',
  },
  {
    name: 'Marvin Tairara',
    role: 'Creative Content Director',
    discipline: 'Visual Media & Creative Strategy',
    tag: 'CREATIVE',
    initials: 'MT',
    bio: 'Directs photography and video production packages, visual storytelling, and brand aesthetics that resonate with high-value audiences.',
  },
  {
    name: 'Brian Arome',
    role: 'Advanced Visibility Specialist',
    discipline: 'Technical SEO & Generative Engine Optimization',
    tag: 'VISIBILITY',
    initials: 'BA',
    bio: 'Architects structured Schema.org entity graphs, technical SEO frameworks, and AI-search citation maps (GEO) to drive organic discovery.',
  },
  {
    name: 'Lucy Lodderstedt',
    role: 'Lead Researcher / Accounts Manager',
    discipline: 'Market Research & Client Success',
    tag: 'ACCOUNTS',
    initials: 'LL',
    bio: 'Leads market research, customer journey analysis, and client milestone coordination to ensure projects run smoothly from brief to launch.',
  },
];

const slas = [
  {
    code: 'SLA-01',
    title: 'Zero Tech Hostage Guarantee',
    detail: 'You own 100% of your code, domains, ad accounts, and databases from Day 1. No proprietary lock-in, no hostage code.',
  },
  {
    code: 'SLA-02',
    title: 'Direct Engineering Access',
    detail: 'Work directly with technical strategists who build your systems, not junior account managers or sales intermediaries.',
  },
  {
    code: 'SLA-03',
    title: 'KDPA 2019 & GDPR Compliance',
    detail: 'Every funnel, database, and client data workflow adheres strictly to statutory Kenyan and international data protection standards.',
  },
  {
    code: 'SLA-04',
    title: 'The Vanity Metric Ban',
    detail: 'We never report surface impressions or hollow clicks as success. We report confirmed revenue, qualified inquiries, and hours saved.',
  },
];

const notFor = [
  {
    title: 'The "KES 5,000 Quick Website" Seeker',
    desc: 'We do not build flimsy, insecure template pages that break on mobile and leak customer data. We engineer robust digital assets.',
  },
  {
    title: 'Vanity Metric Chasers',
    desc: 'If you want millions of bot followers or fake likes to look popular on Instagram, we are the wrong agency. We care about bank deposits.',
  },
  {
    title: 'Passive "Set and Forget" Operators',
    desc: 'Real growth requires alignment. We partner closely with owners who value speed, transparency, and operational excellence.',
  },
];

const forWho = [
  {
    title: 'Boutique Hotels & Luxury Villas',
    desc: 'Properties bleeding 18–25% in OTA commissions that want high-speed direct booking engines and 24/7 WhatsApp AI reservation desks.',
  },
  {
    title: 'Growing Kenyan SMEs & Service Providers',
    desc: 'Law firms, clinics, logistics companies, and trade suppliers needing predictable inbound lead flow and automated customer response.',
  },
  {
    title: 'Real Estate & Off-Plan Developers',
    desc: 'Developers needing high-status visual identity, verified investor trust collateral, and targeted international diaspora buyer funnels.',
  },
];

const stats = [
  { value: '40+', label: 'Active SME Systems' },
  { value: '12,000+', label: 'Staff Hours Reclaimed' },
  { value: '0.7s', label: 'Average Mobile Latency' },
  { value: '100%', label: 'KDPA 2019 Compliant' },
];

export default function AboutPage() {
  const baseUrl = SITE_CONFIG.SITE_URL;

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${baseUrl}/about/#webpage`,
        'url': `${baseUrl}/about`,
        'name': 'About Malack Bwana & Goldfish Marketing | Diani Beach, Kenya',
        'description': 'Meet Malack Bwana, founder of Goldfish Marketing — Diani Beach\'s premier digital marketing, web engineering, SEO, and AI automation consultancy for growing Kenyan SMEs.',
        'isPartOf': {
          '@id': `${baseUrl}/#website`
        },
        'about': [
          { '@id': `${baseUrl}/#organization` },
          { '@id': `${baseUrl}/about/#founder` }
        ],
        'breadcrumb': {
          '@id': `${baseUrl}/about/#breadcrumb`
        },
        'inLanguage': 'en-KE'
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${baseUrl}/about/#breadcrumb`,
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': baseUrl
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'About',
            'item': `${baseUrl}/about`
          }
        ]
      },
      {
        '@type': 'Person',
        '@id': `${baseUrl}/about/#founder`,
        'name': 'Malack Bwana',
        'jobTitle': 'Company Director & Head Strategist',
        'worksFor': {
          '@id': `${baseUrl}/#organization`
        },
        'url': `${baseUrl}/about`,
        'telephone': `+${SITE_CONFIG.WHATSAPP_NUMBER}`,
        'sameAs': [
          'https://www.linkedin.com/in/malack-bwana',
          'https://github.com/malackbwanapro-web'
        ],
        'knowsAbout': [
          'AI Automation for SMEs',
          'Full-Stack Web Engineering',
          'Conversion Rate Optimization',
          'Generative Engine Optimization (GEO)',
          'KDPA 2019 & GDPR Compliance',
          'Hospitality Booking Engine Architecture'
        ]
      }
    ]
  };

  return (
    <main className="w-full flex flex-col min-h-screen">
      {/* JSON-LD Schema for E-E-A-T and Knowledge Graph */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* ═══ HERO SECTION ═══ */}
      <section className="relative overflow-hidden py-24 px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-4">
            <Link href="/" className="hover:text-[var(--accent-gold-ink)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--accent-gold-ink)] font-semibold">About</span>
          </nav>

          <p className="text-xs font-semibold text-[var(--accent-gold-ink)] mb-4">
            Solving problems. Delivering outcomes.
          </p>

          <h1 className="text-h1 font-black tracking-tight leading-tight mb-6">
            Website Development, Branding &amp; AI Systems.<br />
            <span className="text-[var(--accent-gold-ink)]">Delivering real outcomes in Diani &amp; across Kenya.</span>
          </h1>

          <p className="text-body-lg text-[var(--text-muted)] max-w-2xl leading-relaxed font-light mb-8">
            Goldfish Marketing is based in <Link href="/diani" className="underline hover:text-[var(--accent-gold-ink)] transition-colors">Diani, Kwale County</Link>, working with businesses across <Link href="/kenya" className="underline hover:text-[var(--accent-gold-ink)] transition-colors">Kenya</Link>. We build high-speed <Link href="/services/smart-web-app-ecosystems" className="underline hover:text-[var(--accent-gold-ink)] transition-colors">websites</Link>, manage <Link href="/services/brand-identity-content-creation" className="underline hover:text-[var(--accent-gold-ink)] transition-colors">social media and content</Link>, and deliver tailored <Link href="/services" className="underline hover:text-[var(--accent-gold-ink)] transition-colors">digital growth services</Link> with client meetings arranged by appointment.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary text-xs py-3 px-6 whitespace-nowrap">
              Explore Our Capabilities
            </Link>
            <Link href="/contact" className="btn-outline text-xs py-3 px-6 whitespace-nowrap">
              Request a Confidential Audit
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ FOUNDER SECTION ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Founder Profile Card */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative mb-6">
              <div className="w-48 h-48 rounded-2xl bg-[var(--surface-code)] border-2 border-[var(--border-accent)] p-3 shadow-lg flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-24 h-24 rounded-full bg-[var(--accent-tint-soft)] border border-[var(--border-accent)] flex items-center justify-center mb-3">
                  <span className="text-3xl font-black font-mono text-[var(--accent-gold)]">MB</span>
                </div>
                <span className="text-xs font-bold text-[var(--text-inverse)]">
                  Malack Bwana
                </span>
                <span className="text-xs text-[var(--accent-gold)] text-center mt-0.5">
                  Company Director &amp; Head Strategist
                </span>
              </div>
              <div className="mt-3 text-xs font-semibold text-[var(--accent-gold-ink)]">
                Based in Diani, Kwale County
              </div>
            </div>

            <div className="space-y-1 mb-6">
              <h2 className="text-2xl font-black text-[var(--text-core)]">Malack Bwana</h2>
              <p className="text-xs text-[var(--accent-gold-ink)] font-semibold">
                Company Director &amp; Head Strategist
              </p>
              <p className="text-xs text-[var(--text-muted)] font-light">
                Based in Diani, working across Kenya
              </p>
              <a
                href="https://www.linkedin.com/in/malack-bwana"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--accent-gold-ink)] hover:underline inline-flex items-center gap-1 mt-1 font-semibold whitespace-nowrap"
              >
                <span>LinkedIn Verified Profile</span>
              </a>
            </div>

            <div className="w-full space-y-3">
              <a
                href={buildWhatsAppUrl("Hi Malack, I read your about page and I'd like to discuss our business systems")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-3 px-6 w-full text-center flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Direct Executive Advisory Line</span>
              </a>
              <span className="text-xs text-[var(--text-muted)] text-center block">
                Strict 24h response SLA, direct founder communication
              </span>
            </div>
          </div>

          {/* Founder Narrative */}
          <div className="lg:col-span-7 space-y-5 text-body text-[var(--text-muted)] leading-relaxed font-light">
            <h2 className="text-sm font-semibold text-[var(--accent-gold-ink)]">
              The Goldfish Thesis
            </h2>
            <blockquote className="text-2xl lg:text-3xl font-black text-[var(--text-core)] tracking-tight border-l-2 border-[var(--accent-gold)] pl-4 italic">
              &ldquo;Kenyan SMEs deserve software that prints profit, not pretty digital paperweights.&rdquo;
            </blockquote>
            <p>
              I founded Goldfish Marketing because I watched Kenyan entrepreneurs (boutique hotel owners, doctors, lawyers, logistics operators, and retail founders) suffer from the exact same digital dilemma:
            </p>
            <p>
              Either they were quoted millions by monolithic Nairobi agencies for enterprise bloat they didn’t need, or they paid freelance hobbyists for sluggish WordPress templates that took 8 seconds to load on Safaricom 4G and lost 60% of their mobile visitors before checkout.
            </p>
            <p>
              We built Goldfish as the antidote: <strong>using technology to solve problems and deliver desired outcomes for SMEs</strong>. A high-discipline, coastal engineering studio that pairs <strong>European architectural speed</strong> with <strong>deep Kenyan market ground truth</strong>. We build with modern stacks (Next.js, edge caching, M-Pesa Daraja APIs, WhatsApp Cloud automation) calibrated specifically for SME economics.
            </p>
            <p className="text-sm font-semibold text-[var(--text-core)] pt-2 border-t border-[var(--border-subtle)]">
              If your current digital presence is an expense rather than your hardest-working revenue channel, let’s sit down and re-engineer it.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ SPECIALIST DELIVERY TEAM ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Specialized Talent Working Hand-in-Hand with Malack
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light mt-3 leading-relaxed">
              While Malack directs client strategy and technical architecture, our specialized delivery partners work in the background to ensure every system is fortified, lightning-fast, visually compelling, and built to rank. A multidisciplinary bench without the agency bloat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]/50 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-gold)]/15 border border-[var(--accent-gold)]/30 flex items-center justify-center">
                      <span className="text-sm font-black text-[var(--accent-gold-ink)]">
                        {member.initials}
                      </span>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      {member.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[var(--text-core)]">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[var(--accent-gold-ink)] font-semibold mb-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mb-3">
                    {member.discipline}
                  </p>

                  <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Single Point of Accountability Reassurance */}
          <div className="mt-10 p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-[var(--accent-gold)]/15 border border-[var(--accent-gold)]/40 flex items-center justify-center shrink-0">
              <svg aria-hidden="true" className="w-5 h-5 text-[var(--accent-gold-ink)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-[var(--text-core)]">
                Single Point of Accountability
              </p>
              <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mt-0.5">
                You always speak directly with Malack for project strategy and scoping, backed by specialized execution from senior practitioners at every stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ "WHY DIANI?" CONTRARIAN THESIS ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Why Diani Beach Over Nairobi?
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light mt-3">
              Most tech firms cluster in Westlands or Kilimani. We deliberately anchored our operations on the South Coast of Kenya. Here is why:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold-ink)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  Zero Nairobi Agency Bloat
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  We don’t maintain flashy commercial office suites in Upper Hill or pass bloated executive overhead onto your project invoices. Our investment goes 100% into technical talent and infrastructure.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold-ink)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  Uninterrupted Focus &amp; Deep Work
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  Away from city traffic and endless corporate posturing, our engineers operate in uninterrupted focus cycles. This allows us to ship production-grade Next.js systems in weeks rather than quarters.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] flex flex-col justify-between">
              <div>
                <svg aria-hidden="true" className="w-7 h-7 text-[var(--accent-gold-ink)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                  Frontline Tourism &amp; SME Ground Truth
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                  Living and working alongside established resorts, safari operators, and regional exporters gives us firsthand intuition for cross-border guest psychology and local payment dynamics that city agencies only read about in slide decks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ STATS STRIP ═══ */}
      <section className="py-16 px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-3xl lg:text-4xl font-black font-mono text-[var(--accent-gold-ink)]">
                  {s.value}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AGENCY SLA MANIFESTO ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Our Enforced Operating Standards (SLAs)
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light mt-3">
              We treat agency commitments as contractual engineering covenants. Here is what every Goldfish client is guaranteed:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {slas.map((s, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent-gold)]/50 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono text-[var(--accent-gold-ink)] font-bold block mb-2">
                    {s.code}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-core)] mb-2">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ "WHO WE ARE NOT FOR" RADICAL TRANSPARENCY ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 font-black tracking-tight text-[var(--text-core)]">
              Are We the Right Fit for Your Brand?
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light mt-3">
              We do not accept every project that lands on our desk. Protecting our standard of execution requires working only with businesses where we can generate clear ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Not For */}
            <div className="p-8 rounded-2xl border border-red-600/20 bg-red-500/5">
              <div className="flex items-center gap-2 mb-6">
                <h3 className="text-sm font-bold text-red-700">
                  Who We Are Not For:
                </h3>
              </div>
              <div className="space-y-5">
                {notFor.map((item, idx) => (
                  <div key={idx} className="border-b border-red-500/10 pb-4 last:border-0 last:pb-0">
                    <h4 className="text-xs font-bold text-[var(--text-core)] mb-1 flex items-center gap-2">
                      <svg aria-hidden="true" className="w-3.5 h-3.5 text-red-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* For Who */}
            <div className="p-8 rounded-2xl border border-emerald-600/30 bg-emerald-500/5">
              <div className="flex items-center gap-2 mb-6">
                <h3 className="text-sm font-bold text-emerald-700">
                  Who We Produce Strong Results For:
                </h3>
              </div>
              <div className="space-y-5">
                {forWho.map((item, idx) => (
                  <div key={idx} className="border-b border-emerald-500/10 pb-4 last:border-0 last:pb-0">
                    <h4 className="text-xs font-bold text-[var(--text-core)] mb-1 flex items-center gap-2">
                      <svg aria-hidden="true" className="w-3.5 h-3.5 text-emerald-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CORE VALUES ═══ */}
      <section className="section-padding px-6 lg:px-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-black tracking-tight">How We Think &amp; Operate</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50 transition-colors duration-300 flex gap-5"
              >
                <span className="shrink-0 mt-0.5">{v.icon}</span>
                <div>
                  <h3 className="font-bold text-[var(--text-core)] mb-2">{v.title}</h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed font-light">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CLIENT EVIDENCE & SOCIAL PROOF ═══ */}


      <FooterCloser />
    </main>
  );
}
